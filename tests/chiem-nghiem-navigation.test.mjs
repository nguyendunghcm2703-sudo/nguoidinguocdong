import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('Chiêm nghiệm detail has an accessible return path and browser history restoration', () => {
  const app = fs.readFileSync('public/js/app.js', 'utf8');
  const css = fs.readFileSync('public/css/style.css', 'utf8');
  assert.match(app, /data-act="reflBack"/);
  assert.match(app, /history\.pushState\(nextState/);
  assert.match(app, /window\.addEventListener\('popstate'/);
  assert.match(app, /reflListScrollY = window\.scrollY/);
  assert.match(app, /window\.scrollTo\(0, reflListScrollY\)/);
  assert.match(app, /penKey: 'refl-list', keepPath: true/);
  assert.doesNotMatch(app, /\?chiem-nghiem=/);
  assert.match(css, /\.page\.refl > \.refl-back/);
  assert.match(css, /@media \(max-width: 480px\)/);
});
