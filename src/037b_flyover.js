/* ============ v13.71.0: flyovers (the pilot: Darujhistan in Book One, Chapter 3) ============
   A chapter's intro may carry fly:{src, go}: the intro then shows a second button that opens a 3D flight over the city in a
   frame over the game (#fly). It is never in the way: the chapter's own button still goes on, and the flight closes with its
   Back button, the phone's Back or Esc, and the intro is where it was. The page and its 3D library live in ./flyover/, on the
   game's own address, so the service worker keeps them once they have loaded (offline after the first look). The frame is
   removed on close, so nothing keeps drawing behind the game. */
const flyOpen = () => !!$('#fly') && !$('#fly').hidden;
let flyFrom = null;
function openFly(src, from){
  const f = $('#fly'); if (!f || !src) return;
  flyFrom = from || null; AUDIO.play('click');
  f.innerHTML = `<iframe src="${esc(src)}" title="A flight over the city" allow="fullscreen"></iframe><button class="btn flyx" id="flyX" type="button">Back to the squad</button>`;
  f.hidden = false; $('#flyX').onclick = () => { AUDIO.play('click'); closeFly(); };
  try { const fr = f.querySelector('iframe'); fr.addEventListener('load', () => { try { fr.contentWindow.focus(); } catch(e) {}
    // v13.73.1: a touch inside the flight tops up the Back guards as a touch on the game does (990); same address, so this reaches in
    try { if (typeof touchedGame === 'function') ['pointerdown', 'keydown', 'touchstart'].forEach(ev => fr.contentWindow.addEventListener(ev, touchedGame, {capture:true, passive:true})); } catch(e) {} }); } catch(e) {}
  ftrCount('/flyover/' + String(src).replace(/^.*\//, '').replace(/\.html$/, ''), 'Flyover', true); // 011b: off in tests and at any host but the two real ones
}
function closeFly(){
  const f = $('#fly'); if (!f || f.hidden) return false;
  f.hidden = true; f.innerHTML = ''; // the frame goes, and its drawing with it
  const back = flyFrom && document.body.contains(flyFrom) ? flyFrom : null; flyFrom = null;
  if (back) try { back.focus({preventScroll:true}); } catch(e) {}
  return true;
}
/* the intro's second button (037's showChapterIntro calls this after its own buttons are bound) */
function bindFlyIntro(I){
  if (!I || !I.fly || !I.fly.src) return;
  const row = $('#bGo') && $('#bGo').parentNode; if (!row || $('#bFly')) return;
  const b = document.createElement('button'); b.className = 'btn'; b.id = 'bFly'; b.type = 'button'; b.textContent = I.fly.go || 'Look over the city';
  row.insertBefore(b, $('#bSq')); b.onclick = () => openFly(I.fly.src, b);
}
