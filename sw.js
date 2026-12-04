// Network-first: playtest updates land on refresh; cached copy when offline.
const C = 'paperflip-v33.4.2';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => caches.open(C))
    .then((c) => c.keys().then((reqs) => Promise.all(reqs
      .filter((r) => { try { return new URL(r.url).pathname.endsWith('api-base.json'); } catch (e) { return false; } })
      .map((r) => c.delete(r)))))
));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  // Never cache the tunnel pointer — it changes whenever the quick tunnel restarts.
  if (url.pathname.endsWith('api-base.json')) {
    e.respondWith(fetch(e.request, { cache: 'no-store' }));
    return;
  }
  e.respondWith(
    fetch(e.request).then((r) => {
      if (r.ok) caches.open(C).then((c) => c.put(e.request, r.clone()));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
