






const MOVE = {on:true, to:'https://playfromtheranks.com/', from:['https://deforddm.github.io']};
const MOVEDKEY = 'from-the-ranks-moved';
const moveTry = (() => { try { return /[?&]move=1(&|$)/.test(location.search); } catch(e) { return false; } })();
const moveCfg = () => Object.assign({}, MOVE, moveTry ? {on:true} : {}, (typeof window !== 'undefined' && window.FTR_MOVE) || {});
const moveOrigin = u => { try { return new URL(u).origin; } catch(e) { return ''; } };
const moveIsOld = () => { const c = moveCfg(); return !!c.on && c.from.includes(location.origin); };
const moveHost = () => { try { return new URL(moveCfg().to).host; } catch(e) { return 'the new address'; } };
function moveMark(){ let m = null; try { m = JSON.parse(localStorage.getItem(MOVEDKEY)); } catch(e) {} return m && m.at ? m : null; }
 
const moveFar = s => (s && s.chapters ? Object.keys(s.chapters).length : 0) * 10000 + ((s && s.chapter) || 0) * 100 + ((s && s.lvl) || 1);
 
function moveTake(text){ const b = parseBackup(text); if (!b) return null; const list = roster().list; let kept = 0;
  const take = b.sergeants.filter(s => { const ex = list.find(e => sameSgt(e, s)); if (!ex) return true;
    const here = loadSlot(ex.id); if (here && moveFar(s) > moveFar(here)) return true; kept++; return false; });
  const had = list.length; const n = restoreBackup({sergeants:take, settings:had ? null : b.settings, seen:b.seen, at:b.at});
  return {n, kept}; }
let moveNote = '', moveWin = null, moveTimer = null, moveDone = false;





function moveFresh(){ try { if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller || typeof window.swUpdateNow !== 'function') return Promise.resolve(false);
    return navigator.serviceWorker.getRegistration().then(reg => { if (!reg) return false;
      const settled = () => new Promise(res => { const w = reg.installing; if (!w) return res(); const t = setTimeout(res, 45000);
        w.addEventListener('statechange', () => { if (w.state !== 'installing') { clearTimeout(t); res(); } }); });
      const check = Promise.race([reg.update().catch(() => {}), new Promise(res => setTimeout(res, 20000))]);
      return check.then(settled).then(() => { if (reg.waiting) { window.swUpdateNow(reg); return true; } return false; }); }).catch(() => false);
  } catch(e) { return Promise.resolve(false); } }
function moveSay(html){ const el = document.getElementById('mvMsg'); if (el) el.innerHTML = html; }
function moveFallback(why){ moveSay(`${why} Save a backup file here, then open <a href="${moveCfg().to}" rel="noopener">${moveHost()}</a> and choose <b>Load a backup or save code</b>. <button class="btn sm" id="mvDown">Save a backup file</button>`);
  const d = document.getElementById('mvDown'); if (d) d.onclick = () => { AUDIO.play('click'); downloadBackup(); }; }
function moveCarry(){ const c = moveCfg(), n = roster().list.length;
  if (!n) { location.href = c.to; return; }
  if (S) save();
  try { moveWin = window.open(c.to + '#carry', '_blank'); } catch(e) { moveWin = null; }
  if (!moveWin) { moveFallback('The browser would not open the new address from here.'); return; }
  moveSay('Opening the new address and handing your sergeants over\u2026');
  moveDone = false; moveArm(12000); }
function moveArm(ms){ clearTimeout(moveTimer); moveTimer = setTimeout(() => { if (!moveDone) moveFallback('The two addresses could not reach each other.'); }, ms); }
function moveLineHTML(){ const c = moveCfg(), n = roster().list.length, m = moveMark(), host = moveHost();
  if (moveIsOld()) return `<div class="bkline due mvline" role="status"><span class="fine" id="mvMsg">${m
      ? `Your sergeants were carried to <b>${host}</b> ${agoText(m.at) || 'today'}. Play there from now on: this address will close.`
      : n ? `From the Ranks has moved to <b>${host}</b>. Saves stay with an address, so carry your sergeant${n === 1 ? '' : 's'} across before this address closes.`
          : `From the Ranks has moved to <b>${host}</b>. This address will close.`}</span><button class="btn sm" id="mvGo">${m || !n ? 'Go there' : `Carry ${n === 1 ? 'my sergeant' : 'my sergeants'} across`}</button>${m && n ? '<button class="btn sm" id="mvAgain">Carry again</button>' : ''}</div>`;
  if (moveNote) { const t = moveNote; moveNote = ''; return `<div class="bkline mvline" role="status"><span class="fine">${t}</span></div>`; }
  return ''; }
function moveMount(){ if (typeof document === 'undefined') return; const old = document.querySelector('.mvline'); if (old) old.remove();
  const h = moveLineHTML(); if (!h) return; const tag = document.querySelector('#app #tTag'), at = document.querySelector('#app .bkline') || document.querySelector('#app .tbtns'), slot = document.querySelector('#app #mvSlot');
  if (slot) slot.innerHTML = h;
  else if (tag) tag.insertAdjacentHTML('afterend', h); else if (at) at.insertAdjacentHTML('beforebegin', h); else return;
  const go = document.getElementById('mvGo'), again = document.getElementById('mvAgain');
  if (go) go.onclick = () => { AUDIO.play('click'); if (moveMark() || !roster().list.length) location.href = moveCfg().to; else moveCarry(); };
  if (again) again.onclick = () => { AUDIO.play('click'); moveCarry(); }; }
 
if (typeof window !== 'undefined') {
  window.addEventListener('message', ev => { const d = ev.data, c = moveCfg(); if (!d || typeof d !== 'object' || !d.ftrMove) return;
    if (moveIsOld()) { if (ev.origin !== moveOrigin(c.to) || !moveWin || ev.source !== moveWin) return;
      if (d.ftrMove === 'wait') { if (!moveDone) { moveSay('The new address is checking it is up to date, then your sergeants go across\u2026'); moveArm(75000); } }
      else if (d.ftrMove === 'ready') { try { moveWin.postMessage({ftrMove:'carry', text:backupText()}, moveOrigin(c.to)); } catch(e) { moveFallback('The hand-over failed.'); } }
      else if (d.ftrMove === 'carried') { moveDone = true; clearTimeout(moveTimer); try { localStorage.setItem(MOVEDKEY, JSON.stringify({at:Date.now(), n:d.n | 0})); } catch(e) {}
        moveMount(); }
      return; }
    if (d.ftrMove === 'carry' && c.from.includes(ev.origin) && typeof d.text === 'string' && d.text.length < 2e7) { const r = moveTake(d.text);
      if (!r) return; try { ev.source.postMessage({ftrMove:'carried', n:r.n, kept:r.kept}, ev.origin); } catch(e) {}
      moveNote = r.n ? `${r.n === 1 ? 'One sergeant' : rdUpT(r.n) + ' sergeants'} carried across from the old address${r.kept ? `; ${r.kept === 1 ? 'one' : rdUpT(r.kept).toLowerCase()} already here ${r.kept === 1 ? 'was' : 'were'} further along and left alone` : ''}. Play here from now on.`
        : `Nothing new to carry: your sergeant${r.kept === 1 ? ' is' : 's are'} already here.`;
      try { history.replaceState(null, '', location.pathname + location.search); } catch(e) {}
      if (!S && typeof showTitle === 'function') showTitle(); } });
 
  window.addEventListener('load', () => { if (location.hash !== '#carry' || !window.opener || moveIsOld()) return; const c = moveCfg(); let k = 0;
    const tell = what => { for (const o of c.from) { try { window.opener.postMessage({ftrMove:what}, o); } catch(e) {} } };
    const ping = () => { if (location.hash !== '#carry' || k++ > 24) return; tell('ready'); setTimeout(ping, 400); };
    tell('wait'); moveFresh().then(reloading => { if (!reloading) ping(); }); });
}
 
{ const _showTitle = showTitle; showTitle = function(){ const r = _showTitle.apply(this, arguments); try { moveMount(); } catch(e) {} return r; }; }
