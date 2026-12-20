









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




const PROMARK = {'talk:intro_tat':'p1-tattersail', 'map:pale':'p2-camp', 'talk:approach':'p3-tunnel', 'fight:deserters':'p4-first-fight', 'fight:deserters2':'p5-second-ground',
  'talk:deep1':'p6-past-the-deserters', 'fight:stone':'p7-stonebound', 'talk:journal':'p8-journal', 'talk:final':'p9-back-to-her', 'lost:deserters':'p-lost-first-fight', 'lost:stone':'p-lost-stonebound'};
const proSeen = new Set();
function proMark(k){ try { const p = PROMARK[k]; if (!p || !S || S.chapter || countBook() !== 'gotm') return; const id = S.sid + '|' + p; if (proSeen.has(id)) return; proSeen.add(id);
  ftrCount('/book/gotm/' + p, 'Book gotm, prologue: ' + p.replace(/^p\d?-/, '').replace(/-/g, ' '), true); } catch(e) {} }




let munFight = null;
function munStart(stage){ if (!stage || !munFight) munFight = {}; }
function munThrown(k){ try { if (munFight) munFight[k] = 1; } catch(e) {} }
function munEnd(){ try { const m = munFight; munFight = null; if (!m || (B && B.skipped)) return; const b = countBook(), ks = Object.keys(m);
  ftrCount('/munitions/' + b + '/' + (ks.length ? 'used' : 'none'), 'Munitions, book ' + b + ': ' + (ks.length ? 'used in a fight' : 'none in a fight'), true);
  ks.forEach(k => ftrCount('/munitions/' + b + '/' + k, 'Munitions, book ' + b + ': ' + k + ' thrown in a fight', true)); } catch(e) {} }
const countBook = () => { try { return (S && S.book) || 'gotm'; } catch(e) { return 'gotm'; } };
