/* retired: this host no longer serves the store. Unregister and clear old caches. */
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const ks = await caches.keys();
    await Promise.all(ks.map(k => caches.delete(k)));
    await self.registration.unregister();
    const cs = await self.clients.matchAll({type: 'window'});
    cs.forEach(c => c.navigate(c.url).catch(() => {}));
  })());
});
self.addEventListener('fetch', e => { /* no caching: always network */ });
