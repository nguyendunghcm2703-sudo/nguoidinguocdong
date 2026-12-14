import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

test('two consecutive builds produce distinct service-worker versions', (t) => {
  const backupRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'tkk-build-test-'));
  const hadDist = fs.existsSync('dist');
  if (hadDist) fs.renameSync('dist', path.join(backupRoot, 'dist'));
  t.after(() => {
    fs.rmSync('dist', { recursive: true, force: true });
    if (hadDist) fs.renameSync(path.join(backupRoot, 'dist'), 'dist');
    fs.rmSync(backupRoot, { recursive: true, force: true });
  });

  const build = () => {
    execFileSync(process.execPath, ['build.mjs', '--plain'], { stdio: 'pipe' });
    const output = fs.readFileSync('dist/sw.js', 'utf8');
    const match = output.match(/var VERSION = '(tkk-[^']+)';/);
    assert.ok(match, 'built service worker contains a stamped cache version');
    return match[1];
  };

  const first = build();
  const second = build();
  assert.notEqual(first, second, 'consecutive builds must never share a service-worker version');
});
