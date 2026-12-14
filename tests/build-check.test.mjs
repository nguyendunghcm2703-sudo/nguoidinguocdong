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
  return spawnSync(process.execPath, ['build.mjs', '--plain'], { cwd: dir, encoding: 'utf8' });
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
