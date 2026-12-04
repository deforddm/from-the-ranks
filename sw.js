const CACHE = 'ftr-v13.94.1'; // a first visit downloads the game's code once, not twice; no file added
const FONTS = 'ftr-fonts'; // Google Fonts, kept across versions so the typography survives offline play
const PAGE = './index.html'; // the page (since v13.84.0 a small one). Precached once; './' and every navigation are answered from it.
const CODE = './game.js'; // the game itself (about 18 MB, 5 MB as sent). The page asks for game.js?v=…; the match below ignores the ?v=.
const OFFICIAL = /(^|\.)playfromtheranks\.com$/.test(self.location.hostname) && !/^trygalle\./.test(self.location.hostname); // the official address has its own icon set (v13.65.2)
const ASSETS = [PAGE, CODE].concat(OFFICIAL ? ['./manifest-official.webmanifest', './icon-official-192.png', './icon-official-512.png', './icon-official-maskable-512.png', './apple-touch-icon-official.png']
  : ['./manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png']);
/* A new version installs and then WAITS. The page shows "Update ready"; tapping it posts 'skip', and only then
   does the new version take over (the page reloads itself on controllerchange). Never skipWaiting on install. */
/* the typography, fetched at install so the first offline launch already has it: the stylesheet the page asks for (same URL,
   so it matches), and the Latin font files it lists. Best effort: offline or blocked, the install still succeeds. */
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=IM+Fell+English+SC&family=IM+Fell+English:ital@0;1&family=Alegreya+Sans:ital,wght@0,400;0,500;0,700;1,400&family=Alegreya+Sans+SC:wght@500;700&display=swap';
const warmFonts = () => caches.open(FONTS).then(c => fetch(FONT_CSS).then(r => { if (!r.ok) return ''; c.put(FONT_CSS, r.clone()); return r.text(); })
  .then(css => { const urls = []; String(css || '').replace(/\/\* latin \*\/[^}]*?url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g, (_, u) => urls.push(u));
    return Promise.all(urls.map(u => c.match(u).then(hit => hit || fetch(u).then(res => res.ok ? c.put(u, res) : null)))); })).catch(() => {});
/* v13.64.1: a host that answers './index.html' with a redirect to './' (Cloudflare Pages does) hands back a response marked
   "redirected", and a browser refuses to show one of those for a page load (the game then fails to open at all once this worker
   is in charge). So what is precached is always a plain copy. And if the version before this one cached a redirected page, it
   cannot show the "Update ready" button to let this one in, so this one takes over at once. */
const plain = res => !res.redirected ? Promise.resolve(res) : res.blob().then(b => new Response(b, {status:res.status, statusText:res.statusText, headers:res.headers}));
/* v13.94.1: the code is fetched at the very address the page loads it from (game.js?v=…, the version this worker belongs to), and
   checked with the server rather than taken past the HTTP cache. On a first visit the page has just downloaded it, so the server
   answers "unchanged" and the copy comes from the browser's own cache: about 5 MB not sent a second time. A new version's
   address is new, so an update still downloads its code, once. If the server holds a different file, it sends that one, as before. */
const CODE_AT = CODE + '?v=' + CACHE.slice('ftr-v'.length);
const precache = c => Promise.all(ASSETS.map(u => fetch(u === CODE ? new Request(CODE_AT, {cache:'no-cache'}) : new Request(u, {cache:'reload'})).then(res => { if (!res.ok) throw new Error('precache ' + u + ' ' + res.status); return plain(res).then(p => c.put(u, p)); })));
const oldBroken = () => caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ftr-v') && k !== CACHE).map(k => caches.open(k).then(c => c.match(PAGE)).then(r => !!(r && r.redirected))))).then(a => a.some(Boolean)).catch(() => false);
self.addEventListener('install', e => {
  e.waitUntil(Promise.all([caches.open(CACHE).then(precache), warmFonts()]) // past the HTTP cache: a new version must not precache the old page
    .then(() => oldBroken()).then(bad => { if (bad) return self.skipWaiting(); }));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ftr-v') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const css = url.hostname === 'fonts.googleapis.com', woff = url.hostname === 'fonts.gstatic.com';
  if (css || woff) { // the font files never change at a URL: cache first. The stylesheet (opaque, no-cors): stale-while-revalidate.
    e.respondWith(caches.open(FONTS).then(c => c.match(e.request).then(hit => {
      if (hit && woff) return hit;
      const net = fetch(e.request).then(res => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); c.put(e.request, cp).catch(() => {}); } return res; });
      if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
      return net.catch(() => new Response('', {status:504}));
    })));
    return;
  }
  if (url.origin !== location.origin) return; // nothing else leaves the origin; let the browser handle it
  /* the game itself: cache only. The page and its files never change under a version; a new version is a new sw.js, which the
     browser notices on its own, installs (precaching the new page past the HTTP cache) and leaves waiting for "Update ready".
     So a launch downloads nothing. './' and './index.html' (with any query) get the cached page. Anything not precached goes to the
     network, and is kept for offline play if it loads. */
  const home = new URL('./', location).pathname, nav = url.pathname === home || url.pathname === home + 'index.html'; // the game's own page, not other pages under the scope
  e.respondWith(caches.open(CACHE).then(c => c.match(nav ? PAGE : e.request, {ignoreSearch:true}).then(hit => hit ||
    fetch(e.request).then(res => { if (res.ok && !nav) c.put(e.request, res.clone()).catch(() => {}); return res; })
      .catch(() => nav ? c.match(PAGE).then(x => x || new Response('', {status:504})) : new Response('', {status:504})))));
});
