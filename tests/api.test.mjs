import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequest } from '../functions/api/[[path]].js';
import worker from '../worker.js';
import { fakeKV } from './fake-kv.mjs';

const env = { STORE: fakeKV(), ADMIN_PASSWORD: 'mat-khau-thu', ASSETS: { fetch: async () => new Response('tinh') } };
const call = (p, o = {}) => {
  const { omitOrigin, ...init } = o;
  const headers = new Headers(init.headers || {});
  if (!omitOrigin && !['GET', 'HEAD'].includes(String(init.method || 'GET').toUpperCase()) && !headers.has('origin')) {
    headers.set('origin', 'https://x.test');
  }
  return onRequest({ request: new Request('https://x.test/api/' + p, { ...init, headers }), env });
};
let cookie = '';

test('thiếu cấu hình thì 503', async () => {
  assert.equal((await onRequest({ request: new Request('https://x.test/api/me'), env: {} })).status, 503);
});
test('sai mật khẩu 401, đúng mật khẩu cấp cookie an toàn', async () => {
  assert.equal((await call('login', { method: 'POST', body: JSON.stringify({ password: 'sai' }) })).status, 401);
  const r = await call('login', { method: 'POST', body: JSON.stringify({ password: 'mat-khau-thu' }) });
  assert.equal(r.status, 200);
  const set = r.headers.get('set-cookie');
  assert.match(set, /HttpOnly/); assert.match(set, /Secure/); assert.match(set, /SameSite=Strict/);
  cookie = set.split(';')[0];
});
test('cookie giả bị từ chối, cookie thật được nhận', async () => {
  assert.equal((await (await call('me', { headers: { cookie: 'tkk_admin=9999999999.abc' } })).json()).admin, false);
  assert.equal((await (await call('me', { headers: { cookie } })).json()).admin, true);
});
test('ghi cần đăng nhập và đúng origin', async () => {
  assert.equal((await call('audio/s01', { method: 'PUT', headers: { 'content-type': 'audio/webm' }, body: new Uint8Array([1]) })).status, 401);
  assert.equal((await call('audio/s01', { method: 'PUT', headers: { cookie, origin: 'https://evil.test', 'content-type': 'audio/webm' }, body: new Uint8Array([1]) })).status, 403);
  assert.equal((await call('audio/s01', { method: 'PUT', omitOrigin: true, headers: { cookie, 'content-type': 'audio/webm' }, body: new Uint8Array([1]) })).status, 403);
  assert.equal((await call('audio/s02', { method: 'PUT', headers: { cookie, 'content-type': 'text/html' }, body: 'x' })).status, 415);
  assert.equal((await call('settings', { method: 'PUT', omitOrigin: true, headers: { cookie }, body: JSON.stringify({ settings: { volume: 20 } }) })).status, 403);
});
test('thu âm: lưu, liệt kê, đọc, tua, xóa', async () => {
  const put = await call('audio/s01', { method: 'PUT', headers: { cookie, 'content-type': 'audio/webm;codecs=opus' }, body: new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) });
  assert.equal(put.status, 200);
  assert.equal(typeof (await (await call('audio-list')).json()).items.s01, 'number');
  assert.equal((await (await call('audio/s01')).arrayBuffer()).byteLength, 10);
  const r = await call('audio/s01', { headers: { range: 'bytes=2-5' } });
  assert.equal(r.status, 206); assert.equal(r.headers.get('content-range'), 'bytes 2-5/10');
  assert.deepEqual([...new Uint8Array(await r.arrayBuffer())], [3, 4, 5, 6]);
  const tail = await call('audio/s01', { headers: { range: 'bytes=-3' } });
  assert.equal(tail.status, 206); assert.equal(tail.headers.get('content-range'), 'bytes 7-9/10');
  assert.equal((await call('audio/s01', { headers: { range: 'bytes=50-60' } })).status, 416);
  assert.equal((await call('audio/zz')).status, 404);
  assert.equal((await call('audio/s01', { method: 'DELETE', headers: { cookie } })).status, 200);
  assert.equal((await call('audio/s01')).status, 404);
  assert.equal((await (await call('audio-list?fresh=1')).json()).items.s01, undefined);
});
test('chiêm nghiệm chung: lưu, làm sạch, từ chối dữ liệu sai', async () => {
  const ok = await call('chiem-nghiem', { method: 'PUT', headers: { cookie }, body: JSON.stringify({ sections: [{ id: 'a-1', title: 'Điều mới', paras: ['Đoạn một', ' ', 'Đoạn hai'] }] }) });
  assert.equal(ok.status, 200);
  assert.equal((await (await call('chiem-nghiem')).json()).sections[0].paras.length, 2);
  assert.equal((await call('chiem-nghiem', { method: 'PUT', headers: { cookie }, body: JSON.stringify({ sections: [{ id: 'Sai Id', title: 't', paras: ['x'] }] }) })).status, 400);
  assert.equal((await call('chiem-nghiem', { method: 'PUT', body: '{}' })).status, 401);
});
test('truyện: chưa sửa thì null, lưu và làm sạch, từ chối dữ liệu sai', async () => {
  assert.equal((await (await call('stories')).json()).stories, null);
  assert.equal((await call('stories', { method: 'PUT', headers: { cookie }, body: JSON.stringify({ version: 6, stories: [{ id: 'old', title: 'Cũ', paras: ['x'], proverb: { text: 'y' } }] }) })).status, 409);
  const st = { id: 's21', title: 'Truyện <b>mới</b>', paras: ['Đoạn một', ' '], proverb: { text: 'Câu', by: 'Ai' }, task: '', kind: 'real', source: { name: 'Báo', url: 'https://bao.test/x' } };
  assert.equal((await call('stories', { method: 'PUT', headers: { cookie }, body: JSON.stringify({ version: 15, stories: [st] }) })).status, 200);
  const got = (await (await call('stories?fresh=1')).json()).stories[0];
  const bad = (x) => call('stories', { method: 'PUT', headers: { cookie }, body: JSON.stringify({ version: 15, stories: [x] }) });
  assert.equal(got.title, 'Truyện bmới/b'); assert.equal(got.paras.length, 1); assert.equal(got.source.url, 'https://bao.test/x');
  const hostile = { ...st, source: { name: 'Nguồn " onclick="alert(1)', url: 'https://bao.test/" onmouseover="alert(1)' } };
  assert.equal((await bad(hostile)).status, 200);
  const normalized = (await (await call('stories?fresh=1')).json()).stories[0].source.url;
  assert.equal(normalized, 'https://bao.test/%22%20onmouseover=%22alert(1)');
  const credentialUrl = await bad({ ...st, source: { name: 'Nguồn', url: 'https://user:pass@bao.test/x' } });
  assert.equal(credentialUrl.status, 200);
  const credentialSaved = (await (await call('stories?fresh=1')).json()).stories[0];
  assert.equal(credentialSaved.kind, undefined);
  assert.equal(credentialSaved.source, undefined);

  assert.equal((await bad({ ...st, id: 'Sai Id' })).status, 400);
  assert.equal((await bad({ ...st, proverb: {} })).status, 400);
  const nosrc = await call('stories', { method: 'PUT', headers: { cookie }, body: JSON.stringify({ version: 15, stories: [{ ...st, source: { name: 'x', url: 'javascript:alert(1)' } }] }) });
  assert.equal(nosrc.status, 200);
  assert.equal((await (await call('stories?fresh=1')).json()).stories[0].kind, undefined);
  assert.equal((await call('stories', { method: 'PUT', body: '{}' })).status, 401);
});
test('cài đặt nhạc nền: mặc định null, lưu được, từ chối sai', async () => {
  assert.equal((await (await call('settings')).json()).settings, null);
  const put = (x, h = { cookie }) => call('settings', { method: 'PUT', headers: h, body: JSON.stringify({ settings: x }) });
  assert.equal((await put({ music: true, userControl: false, volume: 40 })).status, 200);
  assert.deepEqual((await (await call('settings?fresh=1')).json()).settings, { music: true, userControl: false, volume: 40 });
  assert.equal((await put({ music: true, userControl: true, volume: 400 })).status, 400);
  assert.equal((await put({ music: true, userControl: true, volume: 30 }, {})).status, 401);
});
test('worker: /api đi vào API, còn lại trả file tĩnh', async () => {
  assert.equal((await worker.fetch(new Request('https://x.test/api/me'), env, {})).status, 200);
  assert.equal(await (await worker.fetch(new Request('https://x.test/admin'), env, {})).text(), 'tinh');
});

test('bản gốc chưa trộn: chỉ admin đọc/ghi và bị xóa cùng bản trộn', async () => {
  assert.equal((await call('audio/s05?raw=1')).status, 401);
  assert.equal((await call('audio/s05?raw=1', { method: 'PUT', headers: { 'content-type': 'audio/webm' }, body: new Uint8Array([1]) })).status, 401);
  assert.equal((await call('audio/s05?raw=1', { method: 'PUT', headers: { cookie, 'content-type': 'audio/webm' }, body: new Uint8Array([7, 8, 9]) })).status, 200);
  assert.equal((await (await call('audio/s05?raw=1', { headers: { cookie } })).arrayBuffer()).byteLength, 3);
  assert.equal((await call('audio/s05')).status, 404);
  await call('audio/s05', { method: 'PUT', headers: { cookie, 'content-type': 'audio/wav' }, body: new Uint8Array([1, 2]) });
  assert.equal((await call('audio/s05', { method: 'DELETE', headers: { cookie } })).status, 200);
  assert.equal((await call('audio/s05?raw=1', { headers: { cookie } })).status, 404);
});

test('nội dung quá dài bị báo rõ, không cắt im lặng', async () => {
  const put = (path, body) => call(path, { method: 'PUT', headers: { cookie }, body: JSON.stringify(path === 'stories' ? { version: 15, ...body } : body) });
  const st = { id: 's31', title: 'Dài', paras: ['a'.repeat(7000), 'b'], proverb: { text: 'Câu' }, task: '' };
  assert.equal((await put('stories', { stories: [st] })).status, 200);
  assert.equal((await (await call('stories?fresh=1')).json()).stories[0].paras[0].length, 7000);
  const r = await put('stories', { stories: [{ ...st, paras: ['a'.repeat(8001)] }] });
  assert.equal(r.status, 400);
  const d = await r.json(); assert.equal(d.error, 'too-long'); assert.match(d.detail, /đoạn 1 dài 8001/);
  assert.equal((await put('stories', { stories: [{ ...st, paras: Array.from({ length: 61 }, () => 'x') }] })).status, 400);
  assert.equal((await put('chiem-nghiem', { sections: [{ id: 'a', title: 'T', paras: ['z'.repeat(8001)] }] })).status, 400);
});
test('bài nhạc nền trong cài đặt và nhạc dùng cho từng bản thu', async () => {
  const put = (x) => call('settings', { method: 'PUT', headers: { cookie }, body: JSON.stringify({ settings: x }) });
  assert.equal((await put({ volume: 30, track: 'Nhạc nền 2.mp3' })).status, 200);
  assert.equal((await (await call('settings?fresh=1')).json()).settings.track, 'Nhạc nền 2.mp3');
  assert.equal((await put({ volume: 30, track: '' })).status, 200);
  assert.equal((await put({ volume: 30, track: '../x.mp3' })).status, 400);
  assert.equal((await put({ volume: 30, track: 'x.exe' })).status, 400);
  const meta = (id, b, h = { cookie }) => call('audio-meta/' + id, { method: 'PUT', headers: h, body: JSON.stringify(b) });
  assert.equal((await meta('s31', { track: 'a.mp3', level: 20 }, {})).status, 401);
  assert.equal((await meta('s31', { track: 'a.mp3', level: 200 })).status, 400);
  assert.equal((await meta('s31', { track: 'a.mp3', level: 20 })).status, 200);
  assert.equal((await call('audio-meta')).status, 401);
  assert.deepEqual((await (await call('audio-meta', { headers: { cookie } })).json()).meta.s31, { track: 'a.mp3', level: 20 });
  await call('audio/s31', { method: 'PUT', headers: { cookie, 'content-type': 'audio/wav' }, body: new Uint8Array([1]) });
  await call('audio/s31', { method: 'DELETE', headers: { cookie } });
  assert.equal((await (await call('audio-meta', { headers: { cookie } })).json()).meta.s31, undefined);
});
test('thứ tự chiêm nghiệm được lưu và làm sạch', async () => {
  const put = (b) => call('chiem-nghiem', { method: 'PUT', headers: { cookie }, body: JSON.stringify(b) });
  assert.equal((await put({ sections: [{ id: 'b', title: 'B', paras: ['x'] }], order: ['b', 'a', 'a', '<x>', 5] })).status, 200);
  assert.deepEqual((await (await call('chiem-nghiem?fresh=1')).json()).order, ['b', 'a', '5']);
});
