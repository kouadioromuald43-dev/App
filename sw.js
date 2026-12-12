// Gabarit 3D — service worker : fonctionnement hors ligne après la première ouverture
const CACHE = 'gabarit3d-v1';
const FILES = ['./', './index.html', './app.js', './worker.js', './replicad_single.wasm', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k))))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
    const u = new URL(e.request.url);
    if ((res.ok && u.origin === location.origin) || /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); }
    return res;
  })));
});
