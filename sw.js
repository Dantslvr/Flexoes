// Guarda o app no aparelho: usa a internet quando há, e a cópia salva quando não há.
const C = 'flexoes-v1';
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone();
    e.waitUntil(caches.open(C).then(c => c.put(e.request, copy)));
    return r;
  }).catch(() => caches.match(e.request).then(r => r || Response.error())));
});
