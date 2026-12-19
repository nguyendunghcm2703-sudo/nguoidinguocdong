import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

// Chạy trên bản sao để không đụng tới public/ và dist/ thật.
function buildWith(t, edit) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tkk-check-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.cpSync('public', path.join(dir, 'public'), { recursive: true });
  fs.copyFileSync('build.mjs', path.join(dir, 'build.mjs'));
  const file = path.join(dir, 'public/js/content.js');
  fs.writeFileSync(file, edit(fs.readFileSync(file, 'utf8')));
  const result = spawnSync(process.execPath, ['build.mjs', '--plain'], { cwd: dir, encoding: 'utf8' });
  if (result.status === 0) result.metadata = JSON.parse(fs.readFileSync(path.join(dir, 'dist/stories-meta.json'), 'utf8'));
  return result;
}

test('build accepts the current content', (t) => {
  assert.equal(buildWith(t, (s) => s).status, 0);
});

test('build stops on a syntax error in content.js', (t) => {
  const r = buildWith(t, (s) => s + '\n}');
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /content\.js/);
});

test('build stops when a story lacks its proverb', (t) => {
  const r = buildWith(t, (s) => s + '\nwindow.BOOK.stories[0].proverb = null;');
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /proverb/);
});


test('static metadata joins short openings and leaves long openings unchanged', (t) => {
  const short = 'Mở đầu ngắn.';
  const continuation = 'Đoạn thứ hai được nối vào phần xem trước để người đọc hiểu thêm câu chuyện trước khi mở liên kết.';
  const shortBuild = buildWith(t, (source) => source.slice(0, source.lastIndexOf('};') + 2) + String.fromCharCode(10) + 'window.BOOK.stories[0].paras = ' + JSON.stringify([short, continuation, 'Đoạn thứ ba.']) + ';');
  assert.equal(shortBuild.status, 0, shortBuild.stderr);
  const shortMeta = shortBuild.metadata.stories.find((story) => story.id === 's01');
  assert.ok(shortMeta.description.startsWith(short));
  assert.ok(shortMeta.description.includes(continuation));

  const long = 'Đây là đoạn mở đầu đã đủ dài hơn tám mươi ký tự nên phần xem trước phải giữ nguyên đoạn này.';
  const longBuild = buildWith(t, (source) => source.slice(0, source.lastIndexOf('};') + 2) + String.fromCharCode(10) + 'window.BOOK.stories[0].paras = ' + JSON.stringify([long, 'Đoạn sau không được nối.']) + ';');
  assert.equal(longBuild.status, 0, longBuild.stderr);
  const longMeta = longBuild.metadata.stories.find((story) => story.id === 's01');
  assert.equal(longMeta.description, long);
});

test('plain build emits compact metadata for every bundled story', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tkk-meta-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.cpSync('public', path.join(dir, 'public'), { recursive: true });
  fs.copyFileSync('build.mjs', path.join(dir, 'build.mjs'));
  const result = spawnSync(process.execPath, ['build.mjs', '--plain'], { cwd: dir, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  const meta = JSON.parse(fs.readFileSync(path.join(dir, 'dist/stories-meta.json'), 'utf8'));
  assert.equal(meta.version, 15);
  assert.ok(meta.stories.some((story) => story.id === 's01' && story.title === 'Hẹn ngày mai' && story.description.startsWith('Bố tôi có một nghề phụ')));
  assert.ok(meta.stories.every((story) => story.id && story.title && story.description));
});
