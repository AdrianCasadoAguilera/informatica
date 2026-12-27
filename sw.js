// Si cambias iconos o fuentes, sube el número. Los cambios de index.html llegan solos.
const CACHE = 'informatica-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'fuentes/sofia-sans.woff2', 'fuentes/sofia-sans-semi-condensed.woff2',
  'iconos/icono-180.png', 'iconos/icono-192.png', 'iconos/icono-512.png'];

self.addEventListener('install', e =>
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));

self.addEventListener('activate', e =>
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('informatica-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    // Página: primero la red, para recibir versiones nuevas; sin conexión, la copia guardada
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put('./', copy))); }
      return r;
    }).catch(() => caches.open(CACHE).then(c => c.match('./'))));
  } else {
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request)).then(r => r || fetch(e.request)));
  }
});
