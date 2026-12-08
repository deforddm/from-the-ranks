const CACHE = 'ftr-v13.101.23'; // an update checks the icons instead of downloading them again
const FONTS = 'ftr-fonts'; // Google Fonts, kept across versions so the typography survives offline play
const PAGE = './index.html'; // the page. Precached once; './' and every navigation are answered from it. The game's files (js/) are read from it at install.
const OFFICIAL = /(^|\.)playfromtheranks\.com$/.test(self.location.hostname) && !/^trygalle\./.test(self.location.hostname); // the official address has its own icon set (v13.65.2)
const ASSETS = [PAGE].concat(OFFICIAL ? ['./manifest-official.webmanifest', './icon-official-192.png', './icon-official-512.png', './icon-official-maskable-512.png', './apple-touch-icon-official.png']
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
/* v13.95.0: the game is one file per source file, in js/, each named for its contents (build.py), and which files make this
   version is read from its page. A file that an earlier version already holds (the same name is the same contents) is copied from
   that version's cache, not downloaded: an update downloads only the files that changed. The rest come through the HTTP cache: on
   a first visit the page has just downloaded them, so nothing is sent twice. The page comes past it, as before.
   v13.101.23: the icons and the manifest keep their names from version to version, so they are asked "changed since?" (no-cache)
   rather than downloaded whole (reload): unchanged, the host answers in about 300 bytes in place of 163 KB (310 KB on the other
   address), and a changed one still arrives whole. */
const FILES = /<script src="(js\/[^"]+\.js)"/g;
const got = u => res => { if (!res.ok) throw new Error('precache ' + u + ' ' + res.status); return plain(res); };
const precache = c => fetch(new Request(PAGE, {cache:'reload'})).then(got(PAGE)).then(page => page.clone().text().then(html => {
  const files = [...html.matchAll(FILES)].map(m => './' + m[1]);
  if (!files.length) throw new Error('precache: the page names no game files');
  return Promise.all([c.put(PAGE, page)]
    .concat(ASSETS.filter(u => u !== PAGE).map(u => fetch(new Request(u, {cache:'no-cache'})).then(got(u)).then(r => c.put(u, r))))
    .concat(files.map(u => caches.match(u).then(hit => hit || fetch(u).then(got(u))).then(r => c.put(u, r)))));
}));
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
  /* v13.101.3: the exact address is looked up first. Chrome answers a lookup that ignores the query by reading through the whole
     cache, once for each of the game's 285 files at every launch; an exact lookup goes straight to the file. Only a miss (a page
     under the scope asked for with a query, like a flyover's ?era=) is looked up again ignoring the query, as before. */
  e.respondWith(caches.open(CACHE).then(c => (nav ? c.match(PAGE) : c.match(e.request).then(hit => hit || c.match(e.request, {ignoreSearch:true}))).then(hit => hit ||
    fetch(e.request).then(res => { if (res.ok && !nav) c.put(e.request, res.clone()).catch(() => {}); return res; })
      .catch(() => nav ? c.match(PAGE).then(x => x || new Response('', {status:504})) : new Response('', {status:504})))));
});
