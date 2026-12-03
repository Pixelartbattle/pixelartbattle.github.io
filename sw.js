// The app version was removed. Anyone who installed it gets this one last time: it deletes the saved copy,
// switches itself off and reloads the page, so the site works like a normal website again.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({type: 'window'})) c.navigate(c.url);
})()));
