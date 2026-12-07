





const flyOpen = () => !!$('#fly') && !$('#fly').hidden;
let flyFrom = null;
function openFly(src, from){
  const f = $('#fly'); if (!f || !src) return;
  flyFrom = from || null; AUDIO.play('click');
  f.innerHTML = `<iframe src="${esc(src)}" title="A flight over the city" allow="fullscreen"></iframe><button class="btn flyx" id="flyX" type="button">Back to the squad</button>`;
  f.hidden = false; $('#flyX').onclick = () => { AUDIO.play('click'); closeFly(); };
  try { const fr = f.querySelector('iframe'); fr.addEventListener('load', () => { try { fr.contentWindow.focus(); } catch(e) {}

    try { if (typeof touchedGame === 'function') ['pointerdown', 'keydown', 'touchstart'].forEach(ev => fr.contentWindow.addEventListener(ev, touchedGame, {capture:true, passive:true})); } catch(e) {} }); } catch(e) {}
  ftrCount('/flyover/' + String(src).replace(/^.*\//, '').replace(/\.html$/, ''), 'Flyover', true);
}
function closeFly(){
  const f = $('#fly'); if (!f || f.hidden) return false;
  f.hidden = true; f.innerHTML = '';
  const back = flyFrom && document.body.contains(flyFrom) ? flyFrom : null; flyFrom = null;
  if (back) try { back.focus({preventScroll:true}); } catch(e) {}
  return true;
}
 
function bindFlyIntro(I){
  if (!I || !I.fly || !I.fly.src) return;
  const row = $('#bGo') && $('#bGo').parentNode; if (!row || $('#bFly')) return;
  const b = document.createElement('button'); b.className = 'btn'; b.id = 'bFly'; b.type = 'button'; b.textContent = I.fly.go || 'Look over the city';
  row.insertBefore(b, $('#bSq')); b.onclick = () => openFly(I.fly.src, b);
}
