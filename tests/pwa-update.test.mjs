import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

test('service worker waits for explicit SKIP_WAITING and keeps its offline shell', async () => {
  const source = fs.readFileSync('public/sw.js', 'utf8');
  const listeners = {};
  const stores = new Map();
  const added = [];
  let skipped = 0;
  let claimed = 0;
  const caches = {
    async open(name) {
      if (!stores.has(name)) {
        const entries = new Map();
        stores.set(name, {
          async addAll(requests) {
            for (const request of requests) {
              const key = typeof request === 'string' ? new URL(request, 'https://app.test/').href : request.url;
              entries.set(key, new Response('offline:' + key));
              added.push(key);
            }
          },
          async match(request) {
            const key = typeof request === 'string' ? new URL(request, 'https://app.test/').href : request.url;
            return entries.get(key);
          },
          async put(request, response) {
            entries.set(typeof request === 'string' ? new URL(request, 'https://app.test/').href : request.url, response);
          }
        });
      }
      return stores.get(name);
    },
    async keys() { return Array.from(stores.keys()); },
    async delete(name) { return stores.delete(name); }
  };
  stores.set('tkk-old', {});
  stores.set('tkk-fonts-v1', {});
  const self = {
    location: { origin: 'https://app.test' },
    registration: { scope: 'https://app.test/' },
    clients: { async claim() { claimed++; } },
    addEventListener(type, fn) { listeners[type] = fn; },
    skipWaiting() { skipped++; }
  };
  vm.runInNewContext(source, {
    self, caches, URL, Request, Response, Promise, Map, setTimeout, clearTimeout,
    fetch: async () => { throw new Error('offline'); }
  });

  let installPromise;
  listeners.install({ waitUntil(p) { installPromise = p; } });
  await installPromise;
  assert.equal(skipped, 0, 'install must not activate itself');
  assert.ok(added.some((key) => key.includes('/js/app.js?__tkk_shell=')), 'JS shell is pre-cached with an isolated key');
  assert.ok(added.some((key) => key.includes('/css/style.css?__tkk_shell=')), 'CSS shell is pre-cached with an isolated key');
  const versionCache = stores.get('tkk-dev');
  assert.equal(await versionCache.match(new Request('https://app.test/js/app.js')), undefined, 'active worker cache keys cannot see the waiting shell');
  assert.ok(await versionCache.match(new Request('https://app.test/js/app.js?__tkk_shell=tkk-dev')));

  listeners.message({ data: { type: 'SKIP_WAITING' } });
  assert.equal(skipped, 1, 'only the explicit message activates the waiting worker');

  let offlineResponse;
  listeners.fetch({
    request: new Request('https://app.test/js/app.js'),
    respondWith(p) { offlineResponse = p; }
  });
  assert.match(await (await offlineResponse).text(), /^offline:/, 'pre-cached JS is served while offline');

  let activatePromise;
  listeners.activate({ waitUntil(p) { activatePromise = p; } });
  await activatePromise;
  assert.equal(claimed, 1);
  assert.equal(stores.has('tkk-old'), false, 'old cache is removed only after activation');
  assert.equal(stores.has('tkk-fonts-v1'), true, 'font cache is preserved');
});

test('app checks for updates periodically and on foreground return, without automatic reload', () => {
  const app = fs.readFileSync('public/js/app.js', 'utf8');
  assert.match(app, /register\('\/sw\.js', \{ scope: '\/', updateViaCache: 'none' \}\)/);
  assert.match(app, /5 \* 60 \* 1000/);
  assert.match(app, /addEventListener\('visibilitychange'/);
  assert.match(app, /addEventListener\('pageshow'/);
  assert.match(app, /type: 'SKIP_WAITING'/);
  assert.match(app, /if \(reloadAfterUpdate && !swReloading\)/);
  assert.doesNotMatch(app, /controllerchange[\s\S]{0,180}location\.reload\(\);[\s\S]{0,30}updateBanner\.hidden = false/);
});
