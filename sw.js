const CACHE_NAME = 'magic-notebook-v1.9.3';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/bg_golden_vortex.jpg',
  './assets/bg_golden_editor.jpg',
  './assets/ic_ankh_gold.png',
  './assets/apple-touch-icon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/sfx/tap.mp3',
  './assets/sfx/open.mp3',
  './assets/sfx/close.mp3',
  './assets/sfx/complete.mp3',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
