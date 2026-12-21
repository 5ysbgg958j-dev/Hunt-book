/* Hunt Mate service worker: keeps the app, the areas you save for offline use, and the map tiles you've viewed available without reception. */
const V = 'hb-v10';
const TILES = 'hb-tiles-v1';   // areas you save under Offline maps: kept until you delete them
const BROWSE = 'hb-browse-v1'; // LINZ map, terrain and bush tiles you've viewed: oldest cleared first
const FONTS = 'hb-fonts-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './leaflet.js', './leaflet-rotate.js', './leaflet.css',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png', './maplibre-gl.js', './maplibre-gl.css'];

self.addEventListener('install', e => {
  /* each file is cached on its own, so one missing file doesn't stop the update */
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  /* old copies of the app are only cleared once the new one has its page saved */
  const clear = ok => caches.keys().then(ks => Promise.all(ks
    .filter(k => (ok && k.startsWith('hb-v') && k !== V) || k === 'hb-doc-v1')
    .map(k => caches.delete(k))));
  e.waitUntil(caches.open(V).then(c => c.match('./index.html')).then(clear).then(() => self.clients.claim()));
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
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) { e.respondWith(swr(r, FONTS)); return; }
  if (u.origin === location.origin) {
    if (r.mode === 'navigate') {
      /* only a real copy of Hunt Mate is saved, never an error page or a Wi-Fi sign-in page;
         if the site returns an error (say index.html went missing), the saved copy is used */
      e.respondWith(fetch(r).then(res => {
        if (res.ok) {
          const cp = res.clone();
          e.waitUntil(cp.text().then(t => {
            if (t.includes('const APP_VERSION=')) return caches.open(V).then(c => c.put('./index.html', new Response(t, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
          }).catch(() => {}));
          return res;
        }
        return caches.match('./index.html').then(m => m || res);
      }).catch(() => caches.match('./index.html')));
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
