 



const rosterHud = () => { if (typeof rosterCampList !== 'function' || !S || !S.squad || (typeof view !== 'undefined' && view === 'battle')) return '';
  const n = rosterCampList().length; if (!n && !S.squad.some(id => rosterBenchable(id))) return '';
  return `<button class="btn mini" id="bRoster" aria-label="Roster${n ? `: ${n} waiting at camp` : ''}">Roster${n ? ` <span class="rbadge">${n}</span>` : ''}</button>`; };
function rosterBtnSync(){ const row = document.querySelector('#app .maprow'), old = $('#bRoster'); if (old) old.remove(); if (!row) return;
  const h = rosterHud(); if (!h) return; const mb = $('#bMap'); if (mb) mb.insertAdjacentHTML('beforebegin', h); else row.insertAdjacentHTML('beforeend', h);
  $('#bRoster').onclick = () => { AUDIO.play('click'); openRoster(null); }; }


function hudButtons(){ return `<button class="btn" id="bSquad">Squad</button><button class="btn" id="bTitle" aria-label="Back to the title screen">Title</button>${fullBtn('bFull')}<button class="btn icon" id="bSet" aria-label="Settings">${GEAR}</button>`; }
function bindHud(){ const a = $('#bSquad'), b = $('#bSet'), f = $('#bFull'); if (a) a.onclick = () => { AUDIO.play('click'); openChars(0); }; if (b) b.onclick = () => { AUDIO.play('click'); openSettings(); }; if (f) f.onclick = () => { AUDIO.play('click'); toggleFull(); };
  const t = $('#bTitle'); if (t) t.onclick = () => { AUDIO.play('click'); const fight = typeof view !== 'undefined' && view === 'battle';
    if (fight && !t.dataset.arm) { t.dataset.arm = '1'; t.textContent = 'Leave?'; t.setAttribute('aria-label', 'Tap again to leave the fight for the title screen. The fight starts again from the last save.');
      setTimeout(() => { if (t.isConnected) { delete t.dataset.arm; t.textContent = 'Title'; t.setAttribute('aria-label', 'Back to the title screen'); } }, 3000); return; }
    if (!fight && S) save(); const m = $('#modal'); if (m) { m.hidden = true; m.innerHTML = ''; } showTitle(); }; }
 
const fullSync = () => document.querySelectorAll('[data-full]').forEach(b => { const on = isFull(); b.innerHTML = on ? FULL_OUT : FULL_IN; b.setAttribute('aria-label', on ? 'Leave full screen' : 'Full screen'); b.title = (on ? 'Leave full screen' : 'Full screen') + ' (F)'; });
document.addEventListener('fullscreenchange', fullSync); document.addEventListener('webkitfullscreenchange', fullSync);
 
let fullTried = false;
['pointerdown', 'keydown'].forEach(ev => window.addEventListener(ev, e => { if (fullTried || !SET.full || !fullOK() || isFull()) return;
  if (ev === 'keydown' && (e.key === 'Escape' || /^f$/i.test(e.key) || e.ctrlKey || e.metaKey || e.altKey)) return; if (ev === 'pointerdown' && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
  fullTried = true; toggleFull(true); }, {capture:true}));

