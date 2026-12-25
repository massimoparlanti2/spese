// Cambia versione solo se modifichi l'elenco ASSETS: la pagina si aggiorna comunque dalla rete
const PREFIX = 'spese-';
const CACHE = PREFIX + 'v2';
const ASSETS = ['./', './index.html', './manifest.json', './logo_192.png', './logo_512.png'];
const TIMEOUT = 3000;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // Solo le cache di Spese: le altre app su github.io condividono lo stesso spazio
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Prima la rete (così arrivano gli aggiornamenti), poi la cache se offline o troppo lenta
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  const isPage = e.request.mode === 'navigate';

  const network = fetch(e.request.url, { cache: 'no-cache' }).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(isPage ? './index.html' : e.request, res.clone());
    return res;
  });
  const cached = () => caches.open(CACHE).then(c => c.match(isPage ? './index.html' : e.request));
  const slow = new Promise(r => setTimeout(r, TIMEOUT)).then(cached);

  e.waitUntil(network.catch(() => {}));
  e.respondWith(
    Promise.race([network, slow.then(r => r || network)])
      .catch(() => cached().then(r => r || Response.error()))
  );
});
