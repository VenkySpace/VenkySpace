/* VenkySpace service worker
   Bade update ke baad sirf neeche wali line mein v1 ko v2, v3... kar do.
   Isse purana cache saaf ho jayega aur students ko naya version milega. */
const CACHE = 'venkyspace-v1';

const CORE = [
  './',
  './index.html',
  './style.css',
  './common.js',
  './manifest.webmanifest',
  './assets/venkyspace-icon-192.png',
  './assets/venkyspace-icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(CORE).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  /* Doosri website ki cheezein (Drive PDF, WhatsApp, fonts) cache NAHI karni.
     PDF hamesha online khulenge, jaise abhi khulte hain. */
  if (url.origin !== self.location.origin) return;

  const isPage = req.mode === 'navigate' || url.pathname.endsWith('.html') || url.pathname.endsWith('/');
  const isData = /-(data)\.js$/.test(url.pathname) || url.pathname.endsWith('sitemap.xml');

  if (isPage || isData) {
    /* NETWORK-FIRST: pehle internet se naya wala (timetable/syllabus purana nahi dikhega),
       net na ho toh cache wala dikha do. */
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  /* CACHE-FIRST: CSS, icons, images — ye kam badalte hain, turant khulenge. */
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
