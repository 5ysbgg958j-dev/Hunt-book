/* Hunt book service worker: keeps the app and the map tiles you've viewed or saved available offline. */
const V = 'hb-v1';
const TILES = 'hb-tiles-v1';
const DOCC = 'hb-doc-v1';
const FONTS = 'hb-fonts-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './leaflet.js', './leaflet.css',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('hb-v') && k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* LINZ tile URLs carry your API key; the cache key drops it so a new key still finds saved tiles. */
const tileKey = u => { const x = new URL(u); x.searchParams.delete('api'); return x.href; };

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname === 'basemaps.linz.govt.nz' && u.pathname.startsWith('/v1/tiles/')) { e.respondWith(tile(r, TILES, tileKey(r.url), 0)); return; }
  if (u.hostname === 'mapserver.doc.govt.nz' && u.pathname.endsWith('/export')) { e.respondWith(tile(r, DOCC, r.url, 1500)); return; }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) { e.respondWith(swr(r, FONTS)); return; }
  if (u.origin === location.origin) {
    if (r.mode === 'navigate') {
      e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(V).then(c => c.put('./index.html', cp)); return res; })
        .catch(() => caches.match('./index.html')));
      return;
    }
    e.respondWith(caches.match(r).then(m => m || fetch(r)));
  }
});

async function tile(req, name, key, cap) {
  const c = await caches.open(name);
  const hit = await c.match(key);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok || res.type === 'opaque') { await c.put(key, res.clone()); if (cap) trim(c, cap); }
    return res;
  } catch (err) { return Response.error(); }
}
async function trim(c, cap) {
  const keys = await c.keys();
  for (let i = 0; i < keys.length - cap; i++) await c.delete(keys[i]);
}
async function swr(req, name) {
  const c = await caches.open(name);
  const hit = await c.match(req);
  const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
  return hit || net;
}
