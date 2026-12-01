/* API của sách, chạy trên Cloudflare Pages Functions.
   Cần: một KV namespace gắn với tên STORE, và một secret tên ADMIN_PASSWORD.
   Công khai (ai cũng đọc được):
     GET  /api/audio-list        danh sách bài đã có thu âm
     GET  /api/audio/<id>        file thu âm (hỗ trợ tua)
     GET  /api/chiem-nghiem      các điều chiêm nghiệm chung do admin thêm
     GET  /api/settings          cài đặt chung (nhạc nền): bật/tắt, người đọc có được chỉnh không, âm lượng mặc định
     GET  /api/stories           danh sách truyện do admin sửa (null nếu chưa sửa lần nào, khi đó dùng bản trong sách)
   Chỉ admin (cần đăng nhập bằng mật khẩu):
     POST /api/login, POST /api/logout, GET /api/me
     PUT/DELETE /api/audio/<id>, PUT /api/chiem-nghiem, PUT /api/stories, PUT /api/settings */

var MAX_AUDIO = 24 * 1024 * 1024;     /* KV cho tối đa 25 MiB mỗi giá trị */
var SESSION_SECONDS = 8 * 3600;
var ID_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;
var enc = new TextEncoder();

function json(data, status, extra) {
  var h = new Headers({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  if (extra) for (var k in extra) h.set(k, extra[k]);
  return new Response(JSON.stringify(data), { status: status || 200, headers: h });
}

function hex(buf) {
  return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
}
async function sha256(text) { return new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(text))); }
function same(a, b) {            /* so sánh không phụ thuộc thời gian */
  if (a.length !== b.length) return false;
  var d = 0;
  for (var i = 0; i < a.length; i++) d |= a[i] ^ b[i];
  return d === 0;
}
async function sign(secret, msg) {
  var key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(msg)));
}
function getCookie(req, name) {
  var m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : '';
}
async function makeToken(secret) {
  var exp = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  return exp + '.' + (await sign(secret, 'tkk-admin.' + exp));
}
async function isAdmin(req, env) {
  if (!env.ADMIN_PASSWORD) return false;
  var t = getCookie(req, 'tkk_admin').split('.');
  if (t.length !== 2 || !/^\d+$/.test(t[0]) || +t[0] < Date.now() / 1000) return false;
  var want = await sign(env.ADMIN_PASSWORD, 'tkk-admin.' + t[0]);
  return same(enc.encode(want), enc.encode(t[1]));
}
function cookie(value, maxAge) {
  return 'tkk_admin=' + value + '; Path=/; Max-Age=' + maxAge + '; HttpOnly; Secure; SameSite=Strict';
}
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

function cleanSections(list) {
  if (!Array.isArray(list) || list.length > 200) return null;
  var out = [];
  for (var i = 0; i < list.length; i++) {
    var s = list[i];
    if (!s || typeof s.title !== 'string' || !Array.isArray(s.paras)) return null;
    var id = String(s.id || '');
    var title = s.title.trim().slice(0, 200);
    var paras = s.paras.map(function (p) { return String(p).trim().slice(0, 4000); }).filter(Boolean).slice(0, 30);
    if (!ID_RE.test(id) || !title || !paras.length) return null;
    out.push({ id: id, title: title, paras: paras });
  }
  return out;
}

var PARTS_OK = ['dawn', 'morning', 'noon', 'dusk', 'night'];
function txt(v, max) { return String(v == null ? '' : v).replace(/[<>]/g, '').trim().slice(0, max); }
function cleanStories(list) {
  if (!Array.isArray(list) || list.length < 1 || list.length > 300) return null;
  var out = [], seen = {};
  for (var i = 0; i < list.length; i++) {
    var s = list[i];
    if (!s || typeof s !== 'object' || !Array.isArray(s.paras)) return null;
    var id = String(s.id || '');
    var title = txt(s.title, 200);
    var paras = s.paras.map(function (p) { return txt(p, 4000); }).filter(Boolean).slice(0, 30);
    var pv = s.proverb && typeof s.proverb === 'object' ? s.proverb : {};
    var ptext = txt(pv.text, 400);
    if (!ID_RE.test(id) || seen[id] || PARTS_OK.indexOf(s.part) < 0 || !title || !paras.length || !ptext) return null;
    seen[id] = 1;
    var o = { id: id, part: s.part, title: title };
    if (s.kind === 'real' || s.kind === 'idea') o.kind = s.kind;
    o.paras = paras;
    o.proverb = { text: ptext };
    var by = txt(pv.by, 200); if (by) o.proverb.by = by;
    o.task = txt(s.task, 600);
    if (o.kind && s.source && typeof s.source === 'object') {
      var url = txt(s.source.url, 500), name = txt(s.source.name, 200), idea = txt(s.source.idea, 400);
      if (/^https?:\/\/[^\s]+$/i.test(url) && name) { o.source = { name: name, url: url }; if (idea) o.source.idea = idea; }
    }
    if (o.kind && !o.source) delete o.kind;
    out.push(o);
  }
  return out;
}

function cleanSettings(o) {
  if (!o || typeof o !== 'object') return null;
  var v = Math.round(Number(o.volume));
  if (!(v >= 0 && v <= 100)) return null;
  return { music: o.music !== false, userControl: o.userControl !== false, volume: v };
}

export async function onRequest(context) {
  var req = context.request, env = context.env;
  var url = new URL(req.url);
  var path = url.pathname.replace(/^\/api\/?/, '').replace(/\/+$/, '');
  var method = req.method;

  if (!env.STORE || !env.ADMIN_PASSWORD) {
    return json({ error: 'not-configured' }, 503);
  }

  /* chặn gọi chéo trang với các thao tác ghi */
  if (method !== 'GET' && method !== 'HEAD') {
    var origin = req.headers.get('origin');
    if (origin && origin !== url.origin) return json({ error: 'forbidden' }, 403);
  }

  if (path === 'login' && method === 'POST') {
    var body;
    try { body = await req.json(); } catch (e) { return json({ error: 'bad-request' }, 400); }
    var ok = same(await sha256(String(body.password || '')), await sha256(env.ADMIN_PASSWORD));
    if (!ok) { await sleep(600); return json({ error: 'wrong-password' }, 401); }
    return json({ ok: true }, 200, { 'set-cookie': cookie(await makeToken(env.ADMIN_PASSWORD), SESSION_SECONDS) });
  }
  if (path === 'logout' && method === 'POST') {
    return json({ ok: true }, 200, { 'set-cookie': cookie('', 0) });
  }
  if (path === 'me' && method === 'GET') {
    return json({ admin: await isAdmin(req, env) });
  }

  /* ?fresh=1 bỏ qua bộ nhớ đệm 60 giây của KV, dùng cho trang quản trị */
  var cacheOpt = url.searchParams.get('fresh') ? {} : { cacheTtl: 60 };

  /* chỉ mục các bài đã thu: { id: mốc thời gian }. Một lần đọc thay vì liệt kê (gói Free chỉ cho 1.000 lần liệt kê mỗi ngày). */
  async function readIndex(opt) {
    var raw = await env.STORE.get('audio-index', Object.assign({ type: 'json' }, opt || {}));
    return raw && typeof raw === 'object' ? raw : {};
  }

  if (path === 'audio-list' && method === 'GET') {
    return json({ items: await readIndex(cacheOpt) }, 200, { 'cache-control': 'no-cache' });
  }

  var am = path.match(/^audio\/([^/]+)$/);
  if (am) {
    var id = am[1];
    if (!ID_RE.test(id)) return json({ error: 'bad-id' }, 400);
    var key = 'audio:' + id;
    /* ?raw=1: bản thu gốc chưa trộn nhạc, chỉ admin đọc/ghi, để trộn lại khi đổi mức nhạc */
    if (url.searchParams.get('raw')) {
      if (!(await isAdmin(req, env))) return json({ error: 'unauthorized' }, 401);
      var rkey = 'audioraw:' + id;
      if (method === 'GET') {
        var rg = await env.STORE.getWithMetadata(rkey, { type: 'arrayBuffer' });
        if (!rg || !rg.value) return json({ error: 'not-found' }, 404);
        return new Response(rg.value, { headers: { 'content-type': (rg.metadata && rg.metadata.type) || 'audio/webm', 'cache-control': 'no-store' } });
      }
      if (method === 'PUT') {
        var rtype = (req.headers.get('content-type') || '').split(';')[0];
        if (!/^audio\//.test(rtype) && rtype !== 'video/webm' && rtype !== 'video/mp4') return json({ error: 'bad-type' }, 415);
        var rbuf = await req.arrayBuffer();
        if (!rbuf.byteLength) return json({ error: 'empty' }, 400);
        if (rbuf.byteLength > MAX_AUDIO) return json({ error: 'too-large' }, 413);
        await env.STORE.put(rkey, rbuf, { metadata: { type: req.headers.get('content-type') || rtype } });
        return json({ ok: true, size: rbuf.byteLength });
      }
      return json({ error: 'method' }, 405);
    }
    if (method === 'GET' || method === 'HEAD') {
      var got = await env.STORE.getWithMetadata(key, { type: 'arrayBuffer', cacheTtl: 60 });
      if (!got || !got.value) return json({ error: 'not-found' }, 404);
      var data = got.value, size = data.byteLength;
      var h = new Headers();
      h.set('content-type', (got.metadata && got.metadata.type) || 'audio/webm');
      h.set('accept-ranges', 'bytes');
      h.set('cache-control', 'public, max-age=31536000, immutable');
      var rm = (req.headers.get('range') || '').match(/^bytes=(\d*)-(\d*)$/);
      var status = 200, body = data;
      if (rm && (rm[1] || rm[2])) {
        var start, end;
        if (rm[1]) { start = +rm[1]; end = rm[2] ? Math.min(+rm[2], size - 1) : size - 1; }
        else { start = Math.max(0, size - +rm[2]); end = size - 1; }
        if (start > end || start >= size) {
          return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + size } });
        }
        status = 206; body = data.slice(start, end + 1);
        h.set('content-range', 'bytes ' + start + '-' + end + '/' + size);
      }
      h.set('content-length', String(body.byteLength));
      return new Response(method === 'HEAD' ? null : body, { status: status, headers: h });
    }
    if (!(await isAdmin(req, env))) return json({ error: 'unauthorized' }, 401);
    if (method === 'PUT') {
      var type = (req.headers.get('content-type') || '').split(';')[0];
      if (!/^audio\//.test(type) && type !== 'video/webm' && type !== 'video/mp4') return json({ error: 'bad-type' }, 415);
      var buf = await req.arrayBuffer();
      if (!buf.byteLength) return json({ error: 'empty' }, 400);
      if (buf.byteLength > MAX_AUDIO) return json({ error: 'too-large' }, 413);
      var v = Date.now();
      await env.STORE.put(key, buf, { metadata: { type: req.headers.get('content-type') || type, v: v } });
      var idx = await readIndex();
      idx[id] = v;
      await env.STORE.put('audio-index', JSON.stringify(idx));
      return json({ ok: true, v: v, size: buf.byteLength });
    }
    if (method === 'DELETE') {
      await env.STORE.delete(key);
      await env.STORE.delete('audioraw:' + id);
      var idx2 = await readIndex();
      delete idx2[id];
      await env.STORE.put('audio-index', JSON.stringify(idx2));
      return json({ ok: true });
    }
    return json({ error: 'method' }, 405);
  }

  if (path === 'chiem-nghiem') {
    var dkey = 'data:chiem-nghiem';
    if (method === 'GET') {
      var text = await env.STORE.get(dkey, Object.assign({ type: 'text' }, cacheOpt));
      return new Response(text || '{"sections":[]}', { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-cache' } });
    }
    if (method === 'PUT') {
      if (!(await isAdmin(req, env))) return json({ error: 'unauthorized' }, 401);
      var payload;
      try { payload = await req.json(); } catch (e) { return json({ error: 'bad-request' }, 400); }
      var clean = cleanSections(payload && payload.sections);
      if (!clean) return json({ error: 'bad-data' }, 400);
      await env.STORE.put(dkey, JSON.stringify({ sections: clean }));
      return json({ ok: true, count: clean.length });
    }
    return json({ error: 'method' }, 405);
  }

  if (path === 'settings') {
    var setKey = 'data:settings';
    if (method === 'GET') {
      var setText = await env.STORE.get(setKey, Object.assign({ type: 'text' }, cacheOpt));
      return new Response(setText || '{"settings":null}', { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-cache' } });
    }
    if (method === 'PUT') {
      if (!(await isAdmin(req, env))) return json({ error: 'unauthorized' }, 401);
      var setBody;
      try { setBody = await req.json(); } catch (e) { return json({ error: 'bad-request' }, 400); }
      var setClean = cleanSettings(setBody && setBody.settings);
      if (!setClean) return json({ error: 'bad-data' }, 400);
      await env.STORE.put(setKey, JSON.stringify({ settings: setClean }));
      return json({ ok: true });
    }
    return json({ error: 'method' }, 405);
  }

  if (path === 'stories') {
    var skey = 'data:stories';
    if (method === 'GET') {
      var stext = await env.STORE.get(skey, Object.assign({ type: 'text' }, cacheOpt));
      return new Response(stext || '{"stories":null}', { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-cache' } });
    }
    if (method === 'PUT') {
      if (!(await isAdmin(req, env))) return json({ error: 'unauthorized' }, 401);
      var sp;
      try { sp = await req.json(); } catch (e) { return json({ error: 'bad-request' }, 400); }
      var sc = cleanStories(sp && sp.stories);
      if (!sc) return json({ error: 'bad-data' }, 400);
      await env.STORE.put(skey, JSON.stringify({ stories: sc }));
      return json({ ok: true, count: sc.length });
    }
    return json({ error: 'method' }, 405);
  }

  return json({ error: 'not-found' }, 404);
}
