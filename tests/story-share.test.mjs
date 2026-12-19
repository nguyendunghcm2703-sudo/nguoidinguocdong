import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../worker.js';
import { fakeKV } from './fake-kv.mjs';

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
class TestHTMLRewriter {
  constructor() { this.handlers = []; }
  on(selector, handlers) { this.handlers.push({ selector, handlers }); return this; }
  transform(response) {
    return response.text().then((source) => {
      let html = source;
      const title = this.handlers.find((x) => x.selector === 'title');
      if (title) html = html.replace(/<title[^>]*>[\s\S]*?<\/title>/i, () => {
        let value = '';
        title.handlers.element({ setInnerContent(v) { value = escapeText(v); } });
        return '<title>' + value + '</title>';
      });
      const removals = [
        /<meta\b[^>]*name=["']description["'][^>]*>/gi,
        /<meta\b[^>]*property=["']og:[^"']+["'][^>]*>/gi,
        /<meta\b[^>]*name=["']twitter:[^"']+["'][^>]*>/gi,
        /<meta\b[^>]*name=["']robots["'][^>]*>/gi,
        /<link\b[^>]*rel=["']canonical["'][^>]*>/gi
      ];
      removals.forEach((re) => { html = html.replace(re, ''); });
      let appended = '';
      const head = this.handlers.find((x) => x.selector === 'head');
      if (head) head.handlers.element({ append(v) { appended += v; } });
      html = html.replace(/<\/head>/i, appended + '</head>');
      return new Response(html, { status: response.status, headers: response.headers });
    });
  }
}
globalThis.HTMLRewriter = TestHTMLRewriter;

const baseStories = [{
  id: 's01',
  title: 'Hẹn ngày mai',
  description: 'Bố tôi có một nghề phụ: hẹn ngày mai. Vòi nước rỉ, mai sửa.',
  paras: ['Bố tôi có một nghề phụ: hẹn ngày mai. Vòi nước rỉ, mai sửa.'],
  proverb: { text: 'Đừng để những người luôn chờ ta phải quen với việc không còn mong đợi.' }
}];
const staticMeta = { version: 15, stories: baseStories.map(({ id, title, description }) => ({ id, title, description })) };
const htmlShell = '<!doctype html><html><head><title>Từng Khoảnh Khắc</title><meta name="description" content="default"><meta property="og:title" content="default"><meta name="twitter:card" content="summary"></head><body>APP SHELL</body></html>';

function makeEnv(kv = fakeKV(), options = {}) {
  return {
    STORE: kv,
    ASSETS: {
      async fetch(request) {
        const url = new URL(request.url);
        if (url.pathname === '/stories-meta.json') return new Response(JSON.stringify(staticMeta), { headers: { 'content-type': 'application/json' } });
        if (url.pathname === '/') return new Response(htmlShell, { headers: { 'content-type': 'text/html' } });
        return new Response('asset:' + url.pathname);
      }
    },
    ...options
  };
}
async function request(path, env, method = 'GET', headers = {}) {
  return worker.fetch(new Request('https://ddkit.id.vn' + path, { method, headers }), env, {});
}
test('static story route returns its own Open Graph and Twitter metadata', async () => {
  const response = await request('/truyen/s01/hen-ngay-mai', makeEnv());
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<title>Hẹn ngày mai<\/title>/);
  assert.match(html, /property="og:title" content="Hẹn ngày mai"/);
  assert.match(html, /property="og:description" content="Bố tôi có một nghề phụ: hẹn ngày mai\./);
  assert.match(html, /property="og:type" content="article"/);
  assert.match(html, /property="og:url" content="https:\/\/ddkit\.id\.vn\/truyen\/s01\/hen-ngay-mai"/);
  assert.match(html, /property="og:image" content="https:\/\/ddkit\.id\.vn\/og\.png"/);
  assert.match(html, /property="og:image:width" content="1200"/);
  assert.match(html, /property="og:image:height" content="630"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  assert.match(html, /name="twitter:title" content="Hẹn ngày mai"/);
  assert.match(html, /name="twitter:description"/);
  assert.match(html, /name="twitter:image" content="https:\/\/ddkit\.id\.vn\/og\.png"/);
  assert.match(html, /rel="canonical" href="https:\/\/ddkit\.id\.vn\/truyen\/s01\/hen-ngay-mai"/);
});

test('id alone determines story; missing and incorrect slugs still resolve', async () => {
  for (const path of ['/truyen/s01', '/truyen/s01/slug-sai']) {
    const response = await request(path, makeEnv());
    assert.equal(response.status, 200);
    assert.match(await response.text(), /og:title" content="Hẹn ngày mai"/);
  }
});

test('valid admin KV overrides static metadata; wrong version, empty or failed KV falls back', async () => {
  const kv = fakeKV();
  await kv.put('data:stories', JSON.stringify({ version: 15, stories: [{ id: 's01', title: 'Tiêu đề từ KV', paras: ['Mở đầu từ KV.'] }, { id: 'admin-1', title: 'Truyện quản trị', paras: ['Một câu mở đầu riêng.'] }] }));
  let response = await request('/truyen/admin-1', makeEnv(kv));
  assert.equal(response.status, 200);
  assert.match(await response.text(), /og:title" content="Truyện quản trị"/);

  const stale = fakeKV();
  await stale.put('data:stories', JSON.stringify({ version: 14, stories: [{ id: 's01', title: 'Bản cũ', paras: ['Sai phiên bản'] }] }));
  response = await request('/truyen/s01', makeEnv(stale));
  assert.match(await response.text(), /og:title" content="Hẹn ngày mai"/);

  response = await request('/truyen/s01', makeEnv(fakeKV()));
  assert.match(await response.text(), /og:title" content="Hẹn ngày mai"/);

  const broken = { async get() { throw new Error('KV unavailable'); } };
  response = await request('/truyen/s01', makeEnv(broken));
  assert.match(await response.text(), /og:title" content="Hẹn ngày mai"/);
});

test('long opening paragraphs are shortened near 150 characters at a word boundary', async () => {
  const kv = fakeKV();
  const paragraph = Array.from({ length: 60 }, (_, i) => 'Từ' + i).join(' ');
  await kv.put('data:stories', JSON.stringify({ version: 15, stories: [{ id: 'long-story', title: 'Truyện dài', paras: [paragraph] }] }));
  const response = await request('/truyen/long-story', makeEnv(kv));
  const html = await response.text();
  const match = html.match(/property="og:description" content="([^"]+)"/);
  assert.ok(match);
  assert.ok(match[1].length >= 140 && match[1].length <= 161);
  assert.ok(match[1].endsWith('…'));
  assert.ok(!match[1].slice(0, -1).endsWith('Từ'));
});

test('conditional and range headers never reach ASSETS and story HTML has no shell validators', async () => {
  const received = {};
  const assets = {
    async fetch(req) {
      const url = new URL(req.url);
      if (url.pathname === '/stories-meta.json') return new Response(JSON.stringify(staticMeta), { headers: { 'content-type': 'application/json' } });
      Object.assign(received, Object.fromEntries(req.headers.entries()));
      return new Response(htmlShell, { headers: {
        'content-type': 'text/html; charset=utf-8',
        etag: '"shell-etag"',
        'last-modified': 'Wed, 01 Jan 2025 00:00:00 GMT',
        'content-length': String(htmlShell.length),
        'content-encoding': 'identity'
      } });
    }
  };
  const conditional = {
    'if-none-match': '"story-s01"',
    'if-modified-since': 'Wed, 01 Jan 2025 00:00:00 GMT',
    'if-match': '"match-me"',
    'if-unmodified-since': 'Tue, 31 Dec 2024 00:00:00 GMT',
    'if-range': '"range-tag"',
    range: 'bytes=0-20'
  };
  for (const method of ['GET', 'HEAD']) {
    Object.keys(received).forEach((key) => delete received[key]);
    const response = await request('/truyen/s01', makeEnv(fakeKV(), { ASSETS: assets }), method, conditional);
    assert.equal(response.status, 200);
    for (const name of Object.keys(conditional)) assert.equal(received[name], undefined, name + ' was forwarded to ASSETS');
    for (const name of ['etag', 'last-modified', 'content-length', 'content-encoding']) assert.equal(response.headers.get(name), null, name);
    assert.match(response.headers.get('content-type'), new RegExp('text/html'));
    assert.equal(response.headers.get('cache-control'), 'public, max-age=0, must-revalidate');
    assert.equal(response.headers.get('x-content-type-options'), 'nosniff');
  }
});

test('short KV opening joins following paragraphs while long opening stays unchanged', async () => {
  const kv = fakeKV();
  const short = 'Mở đầu ngắn.';
  const continuation = 'Đoạn thứ hai bổ sung thêm ngữ cảnh để phần xem trước đủ thông tin cho người nhận liên kết.';
  const long = 'Đây là đoạn mở đầu đã đủ dài hơn tám mươi ký tự nên phần xem trước phải giữ nguyên đoạn này.';
  await kv.put('data:stories', JSON.stringify({ version: 15, stories: [
    { id: 'short-story', title: 'Truyện ngắn', paras: [short, continuation, 'Đoạn thứ ba không cần thiết.'] },
    { id: 'long-story', title: 'Truyện dài', paras: [long, 'Không được nối đoạn này.'] }
  ] }));
  const shortHtml = await (await request('/truyen/short-story', makeEnv(kv))).text();
  const shortDescription = shortHtml.match(/property="og:description" content="([^"]+)"/)[1];
  assert.ok(shortDescription.startsWith(short));
  assert.ok(shortDescription.includes(continuation));
  const longHtml = await (await request('/truyen/long-story', makeEnv(kv))).text();
  const longDescription = longHtml.match(/property="og:description" content="([^"]+)"/)[1];
  assert.equal(longDescription, long);
});

test('old slug remains valid after admin title changes', async () => {
  const kv = fakeKV();
  await kv.put('data:stories', JSON.stringify({ version: 15, stories: [{ id: 's01', title: 'Tiêu đề mới', paras: ['Đoạn mở đầu mới.'] }] }));
  const response = await request('/truyen/s01/hen-ngay-mai', makeEnv(kv));
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /og:title" content="Tiêu đề mới"/);
  assert.match(html, /og:description" content="Đoạn mở đầu mới\."/);
});

test('unknown or invalid IDs return 404, default metadata and noindex', async () => {
  for (const path of ['/truyen/khong-co', '/truyen/S01', '/truyen/invalid%20id']) {
    const response = await request(path, makeEnv());
    assert.equal(response.status, 404);
    const html = await response.text();
    assert.match(html, /og:title" content="Từng Khoảnh Khắc"/);
    assert.match(html, /name="robots" content="noindex, nofollow"/);
  }
});

test('hostile title characters are escaped in title and metadata attributes', async () => {
  const kv = fakeKV();
  await kv.put('data:stories', JSON.stringify({ version: 15, stories: [{ id: 'admin-2', title: '<Tiêu đề "đẹp" & vui>', paras: ['Mở đầu & tiếp.'] }] }));
  const response = await request('/truyen/admin-2', makeEnv(kv));
  const html = await response.text();
  assert.match(html, /&lt;Tiêu đề &quot;đẹp&quot; &amp; vui&gt;/);
  assert.doesNotMatch(html, /<meta[^>]*content="<Tiêu đề/);
});

test('HEAD returns metadata headers without a body; API and admin paths remain unchanged', async () => {
  const env = makeEnv();
  const head = await request('/truyen/s01/hen-ngay-mai', env, 'HEAD');
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  assert.match(head.headers.get('cache-control'), /must-revalidate/);
  assert.equal(head.headers.get('x-content-type-options'), 'nosniff');
  assert.equal((await request('/api/me', env)).status, 503);
  assert.equal(await (await request('/admin', env)).text(), 'asset:/admin');
});

test('shared-entry loading and refresh update navigation without remounting the reader', () => {
  const app = fs.readFileSync('public/js/app.js', 'utf8');
  assert.ok(app.includes('function showStoryLoading()'));
  assert.ok(app.includes('role="status"'));
  assert.ok(app.includes('Đang mở truyện…'));
  assert.ok(app.includes('function showStoryLoadError()'));
  assert.ok(app.includes('Không tải được truyện'));
  assert.ok(app.includes('data-act="retryStories"'));
  assert.ok(app.includes('function updateSharedStoryNavigation(story)'));
  assert.ok(app.includes('drawStrip(index)'));
  assert.ok(app.includes("curStory && curStory.id === shareId && shareEntryState === 'story'"));
  assert.ok(app.includes('function loadJson(u, cb, onError)'));
  assert.ok(app.includes("else if (a === 'retryStories') loadStories()"));
});

test('deep links use root-relative app resources and Worker routing is scoped', () => {
  const index = fs.readFileSync('public/index.html', 'utf8');
  const manifest = fs.readFileSync('public/manifest.webmanifest', 'utf8');
  const app = fs.readFileSync('public/js/app.js', 'utf8');
  const wrangler = fs.readFileSync('wrangler.jsonc', 'utf8');
  assert.match(index, /href="\/css\/style\.css"/);
  assert.match(index, /src="\/js\/app\.js"/);
  assert.match(index, /href="\/manifest\.webmanifest"/);
  assert.match(manifest, /"start_url": "\/"/);
  assert.match(manifest, /"scope": "\/"/);
  assert.ok(manifest.includes('"src": "/icons/icon-512.png"'));
  assert.ok(manifest.includes('"src": "/icons/icon-maskable-512.png"'));
  assert.match(app, /register\('\/sw\.js', \{ scope: '\/', updateViaCache: 'none' \}\)/);
  assert.ok(app.includes("loadJson('/api/"));
  assert.ok(app.includes('navigator.share'));
  assert.ok(app.includes('navigator.clipboard.writeText'));
  assert.ok(app.includes("execCommand('copy')"));
  assert.ok(app.includes('history.replaceState'));
  assert.ok(app.includes('if (preserveEntryPosition) shareEntryActive = true'));
  assert.ok(app.includes('!curStory || shareEntryActive'));
  assert.ok(app.includes('location.origin'));
  assert.doesNotMatch(index, /(?:href|src)=["'](?:css|js|icons|manifest\\.webmanifest)/);
  assert.ok(!app.includes("fetch('api/") && !app.includes("loadJson('api/"));
  const sw = fs.readFileSync('public/sw.js', 'utf8');
  assert.ok(sw.includes('cache.put(req,res.clone())'));
  assert.ok(sw.includes("req.mode==='navigate'?cache.match"));
  assert.match(wrangler, /"run_worker_first": \["\/api\/\*", "\/truyen\/\*"\]/);
});
