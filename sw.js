const scope = self.registration.scope;
const prefix = `markdown-viewer:${scope}:`;
const cacheName = `${prefix}v5`;
const url = path => new URL(path, scope).href;
const viewer = url('index.html');
const assets = [viewer, url('manifest.webmanifest'), url('icon-192.png'), url('icon-512.png')];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(asset => new Request(asset, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const page = new URL(request.url);
  page.search = '';
  if (request.mode === 'navigate' && [scope, viewer].includes(page.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      try {
        const response = await fetch(request, { cache: 'no-cache' });
        if (response.ok && !response.redirected) await cache.put(viewer, response.clone());
        return response;
      } catch {
        return await cache.match(viewer) || Response.error();
      }
    })());
  } else if (assets.includes(request.url)) {
    event.respondWith(caches.open(cacheName).then(async cache => await cache.match(request) || fetch(request)));
  }
});
