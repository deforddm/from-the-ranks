const VERSION = '13.101.17';
/* v13.84.0: the game's code is its own file, game.js, which the page asks for by version (game.js?v=…). The two are built
   together, but the page and the code are fetched a moment apart: a new version that lands (or takes over from another tab)
   in that moment could hand this code to the last version's page. Then this code stops here and the page loads again, once. */
if ((() => { try {
  const s = document.currentScript, m = s && /[?&]v=([^&#]+)/.exec(s.src || ''), k = 'ftr-pagecode';
  if (!m || decodeURIComponent(m[1]) === VERSION) { sessionStorage.removeItem(k); return false; }
  if (sessionStorage.getItem(k) === VERSION) return false; // tried once already: play on rather than loop
  sessionStorage.setItem(k, VERSION); location.reload(); return true;
} catch(e) { return false; } })()) throw new Error('From the Ranks: this page belongs to another version; loading it again');
