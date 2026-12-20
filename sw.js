/* Hunt book service worker: keeps the app, the areas you save for offline use, and the map tiles you've viewed available without reception. */
const V = 'hb-v2';
const TILES = 'hb-tiles-v1';   // areas you save under Offline maps: kept until you delete them
const BROWSE = 'hb-browse-v1'; // LINZ map, terrain and bush tiles you've viewed: oldest cleared first
const DOCC = 'hb-doc-v1';      // DOC layer tiles you've viewed: oldest cleared first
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
  if (u.hostname === 'basemaps.linz.govt.nz' && u.pathname.startsWith('/v1/tiles/')) {
    if (u.pathname.endsWith('.json')) { e.respondWith(netFirst(r, BROWSE, tileKey(r.url))); return; }
    e.respondWith(tile(r, BROWSE, tileKey(r.url), 4000)); return;
  }
  if (u.hostname === 'mapserver.doc.govt.nz' && u.pathname.endsWith('/export')) { e.respondWith(docTile(r)); return; }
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

let puts = 0;
async function tile(req, name, key, cap) {
  /* the offline-area downloader stores tiles itself, so its requests go straight to the network */
  if (req.cache === 'no-store') return fetch(req);
  /* a CORS request can't use an opaque stored copy, so skip those */
  const usable = m => m && !(m.type === 'opaque' && req.mode === 'cors');
  const saved = await (await caches.open(TILES)).match(key);
  if (usable(saved)) return saved;
  const c = await caches.open(name);
  const hit = await c.match(key);
  if (usable(hit)) return hit;
  try {
    const res = await fetch(req);
    if (res.ok) { await c.put(key, res.clone()); if (cap && ++puts % 50 === 0) trim(c, cap); }
    return res;
  } catch (err) { return Response.error(); }
}
/* DOC layer pictures: ask for them with CORS so they can be stored without the large size penalty browsers put on opaque responses.
   If DOC's server refuses, fall back to the plain request and don't store it. */
async function docTile(req) {
  if (req.cache === 'no-store') return fetch(req);
  const key = req.url;
  const saved = await (await caches.open(TILES)).match(key);
  if (saved) return saved;
  const c = await caches.open(DOCC);
  const hit = await c.match(key);
  if (hit) return hit;
  try {
    const res = await fetch(key, { mode: 'cors', credentials: 'omit' });
    if (res.ok) { await c.put(key, res.clone()); if (++puts % 50 === 0) trim(c, 1500); }
    return res;
  } catch (err) {
    try { return await fetch(req); } catch (err2) { return Response.error(); }
  }
}
async function netFirst(req, name, key) {
  const c = await caches.open(name);
  try { const res = await fetch(req); if (res.ok) await c.put(key, res.clone()); return res; }
  catch (err) { return (await c.match(key)) || Response.error(); }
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
