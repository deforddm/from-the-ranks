/* v13.69.0: counting players (David, Tue Nov 24, 2026, 11:23 PM PST: "is our counter working to show installs etc"; 11:26 PM: "yes let's do both").
   Two counters. Neither sets a cookie or keeps anything about the player; both run only at the game's real addresses, never in a
   test browser (navigator.webdriver), and send nothing offline.
   - Cloudflare Web Analytics (playfromtheranks.com only): the beacon is loaded by the page itself. The zone's automatic setup never
     reached the game, because a launch is answered from the service worker's cache and Cloudflare's edge never sees the page.
   - GoatCounter (fromtheranks.goatcounter.com): a hit for each launch, split by how the game was opened (/launch/app for the
     installed app, /launch/browser for a tab); an event when it is installed (/installed: Chrome's appinstalled, or the first launch
     as an app on a device, which is how an iPhone's Add to Home Screen shows); an event for each chapter started
     (/book/<key>/ch<n>) and each finale reached (/book/<key>/finale). The old github.io address counts under /old/....
   One device stops counting when the game is opened once with ?nocount=1 (David's own plays); ?nocount=0 turns it back on. */
const COUNT = { gc:'https://fromtheranks.goatcounter.com/count', cf:'f8ac4028f56848d8b7bb6f47d2d3099a', off:'from-the-ranks-nocount', app:'from-the-ranks-counted-app' };
const countHost = (() => { try { return location.hostname.replace(/^www\./, ''); } catch(e) { return ''; } })();
const countOn = (() => { try {
  const q = /[?&]nocount=([01])\b/.exec(location.search);
  if (q) { if (q[1] === '1') localStorage.setItem(COUNT.off, '1'); else localStorage.removeItem(COUNT.off); }
  if (localStorage.getItem(COUNT.off) === '1' || navigator.webdriver) return false;
  return countHost === 'playfromtheranks.com' || countHost === 'deforddm.github.io';
} catch(e) { return false; } })();
function ftrCount(path, title, ev){
  if (!countOn) return;
  try {
    const p = (countHost === 'deforddm.github.io' ? '/old' : '') + path;
    const u = COUNT.gc + '?p=' + encodeURIComponent(p) + '&t=' + encodeURIComponent(title || path) + (ev ? '&e=true' : '')
      + '&s=' + encodeURIComponent((screen.width || 0) + ',' + (screen.height || 0) + ',' + (window.devicePixelRatio || 1)) + '&rnd=' + Date.now().toString(36);
    if (navigator.sendBeacon && navigator.sendBeacon(u)) return;
    fetch(u, {mode:'no-cors', keepalive:true, credentials:'omit'}).catch(() => {});
  } catch(e) {}
}
const countAsApp = () => { try { return window.matchMedia('(display-mode: standalone), (display-mode: window-controls-overlay), (display-mode: minimal-ui)').matches || navigator.standalone === true; } catch(e) { return false; } };
const countInstalled = how => { try { if (localStorage.getItem(COUNT.app)) return; localStorage.setItem(COUNT.app, how); } catch(e) {} ftrCount('/installed', 'Installed (' + how + ')', true); };
if (countOn) {
  window.addEventListener('load', () => {
    if (countHost === 'playfromtheranks.com') { try { const s = document.createElement('script'); s.defer = true; s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
      s.setAttribute('data-cf-beacon', JSON.stringify({token: COUNT.cf})); document.head.appendChild(s); } catch(e) {} }
    const app = countAsApp();
    ftrCount(app ? '/launch/app' : '/launch/browser', app ? 'Launch: installed app' : 'Launch: browser');
    if (app) countInstalled('first launch as an app');
  });
  window.addEventListener('appinstalled', () => countInstalled('install prompt'));
}
/* v13.102.2: where new players stop in the prologue (David, Wed Dec 16, 2026, 8:43 PM PST: "Anything to do here?", of nothing being
   counted between a new Book One game and Chapter One; of 60 new games since Dec 2 about a dozen had reached it). An event for each step, in order, as
   /book/gotm/p1-tattersail … p9-back-to-her, and one for losing either fight. Book One's prologue only (chapter 0), once a step for a
   sergeant in a sitting; the same rules as the rest: no cookie, no id, nothing from the save, off in tests and under ?nocount=1. */
const PROMARK = {'talk:intro_tat':'p1-tattersail', 'map:pale':'p2-camp', 'talk:approach':'p3-tunnel', 'fight:deserters':'p4-first-fight', 'fight:deserters2':'p5-second-ground',
  'talk:deep1':'p6-past-the-deserters', 'fight:stone':'p7-stonebound', 'talk:journal':'p8-journal', 'talk:final':'p9-back-to-her', 'lost:deserters':'p-lost-first-fight', 'lost:stone':'p-lost-stonebound'};
const proSeen = new Set();
function proMark(k){ try { const p = PROMARK[k]; if (!p || !S || S.chapter || countBook() !== 'gotm') return; const id = S.sid + '|' + p; if (proSeen.has(id)) return; proSeen.add(id);
  ftrCount('/book/gotm/' + p, 'Book gotm, prologue: ' + p.replace(/^p\d?-/, '').replace(/-/g, ' '), true); } catch(e) {} }
/* v13.103.1: how often munitions are used (David, Sat Dec 19, 2026, 5:31 PM PST: "Can we tell the percentage of people using munitions?";
   his pick: once a fight, with the kinds). At the end of each fight attempt (a second ground is the same fight), one event,
   /munitions/<book>/used or /munitions/<book>/none, and /munitions/<book>/<kind> once for each kind thrown in it. A skipped fight
   (Story) sends nothing. The same rules as the rest: no cookie, no id, nothing from the save, off in tests and under ?nocount=1. */
let munFight = null;
function munStart(stage){ if (!stage || !munFight) munFight = {}; }
function munThrown(k){ try { if (munFight) munFight[k] = 1; } catch(e) {} }
function munEnd(){ try { const m = munFight; munFight = null; if (!m || (B && B.skipped)) return; const b = countBook(), ks = Object.keys(m);
  ftrCount('/munitions/' + b + '/' + (ks.length ? 'used' : 'none'), 'Munitions, book ' + b + ': ' + (ks.length ? 'used in a fight' : 'none in a fight'), true);
  ks.forEach(k => ftrCount('/munitions/' + b + '/' + k, 'Munitions, book ' + b + ': ' + k + ' thrown in a fight', true)); } catch(e) {} }
const countBook = () => { try { return (S && S.book) || 'gotm'; } catch(e) { return 'gotm'; } };
