/* ============ canvas setup ============ */
/* The battle grid always fits the width. The explore map has two modes (Settings · Map, or the button under it):
   whole: the entire area fits the width, as it always did; close: bigger tiles filling the height the screen has,
   with a camera that follows the sergeant and can be dragged to look around. G.vw/G.vh are the canvas (viewport)
   size in CSS px, G.cam the camera's top-left in map px; in a battle the viewport is the whole map and the camera 0. */
const mapClose = () => SET.map !== 'whole';
function exploreRoom(wrap){ // the height left for the map once the HUD, the hint row and a few log lines have theirs
  const app = $('#app'), hint = $('.maprow'), keys = $('.hint.keys'), ways = $('#ways'), top = wrap.getBoundingClientRect().top + window.scrollY;
  const pb = parseFloat(getComputedStyle(app).paddingBottom) || 24, logMin = 3 * 1.45 * .9 * 16 * (SET.fs || 1);
  return Math.floor(window.innerHeight - top - (hint ? hint.offsetHeight : 20) - (ways && !ways.hidden ? ways.offsetHeight + 6 : 0) - (keys && keys.offsetHeight ? keys.offsetHeight + 10 : 0) - logMin - 20 - pb - 2);
}
/* v13.91.0 (David, Dec 3, 2026: players report stuttering): a walk-around map is painted once and kept. Every talk ends by
   building the map's screen anew, and every fight hands back to it, and each time the whole sheet was painted again: the
   longest pause left in ordinary play. Now the sheet just painted is kept, and used again when the same map comes back at
   the same size, light and sharpness. Painting it reads the save here and there (a flag that opens a gate, a fire that has
   gone out, the book): while it paints, every value it reads through S is noted, and the kept sheet is used only while each
   one still reads the same; one that changed paints it afresh, as before. A painting that writes to the save is not kept.
   One map is kept, never more. Looks only: the same sheet, the same pixels. */
const KEPT = {key:'', deps:null, bgc:null, bctx:null};
/* v13.97.0 (David, Dec 3, 2026: "please continue to optimize the game until I say otherwise"): the map just left is kept too.
   Walking back through the way you came painted the whole map again (about a sixth of a second as it opened, on a slow
   phone), and going back and forth between two maps is most of a walk. So when a new map is painted, the one before it
   moves here, and coming back to it takes it from here, under the same test as above (every value its painting read still
   reads the same). Two at most, and only while the two sheets together are under KEPT2PX canvas pixels (about 24 MB): a
   phone's close view at three pixels to the point keeps one, as before. A fight lets it go when the two are big together.
   Looks only: the same sheet, the same pixels. */
const KEPT2 = {key:'', deps:null, bgc:null, bctx:null}, KEPT2PX = 6e6;
const keptPx = c => c ? c.width * c.height : 0;
function keptDrop2(){ KEPT2.key = ''; KEPT2.deps = KEPT2.bgc = KEPT2.bctx = null; }
const keptFresh2 = key => { try { return !!KEPT2.bgc && KEPT2.key === key && !!S && keptSame(S, KEPT2.deps); } catch (e) { return false; } };
/* about to paint the map with this key: the sheet kept now, if it is another map's and there is room, becomes the one before */
function keptPark(key){
  if (KEPT2.key === key) keptDrop2(); // an older painting of this same map: it is being painted afresh
  if (KEPT.bgc && KEPT.key !== key && KEPT.bgc !== G.bgc && !window.FTR_NOKEEP && keptPx(KEPT.bgc) + keptPx(G.bgc) <= KEPT2PX) { KEPT2.key = KEPT.key; KEPT2.deps = KEPT.deps; KEPT2.bgc = KEPT.bgc; KEPT2.bctx = KEPT.bctx; }
  else if (window.FTR_NOKEEP || keptPx(KEPT2.bgc) + keptPx(G.bgc) > KEPT2PX) keptDrop2();
}
/* coming back to the map before: it becomes the one kept, and the one kept becomes the one before */
function keptSwap(){ const k = {...KEPT}; Object.assign(KEPT, KEPT2); Object.assign(KEPT2, k); }
const keptKey = (a, cols, rows, T, dpr, dark) => [a.map.join('\n'), cols, rows, T, dpr, dark, a.decor || '', !!window.FTR_NOTILEART, !!window.FTR_NOTOWNART].join('\u0001');
function keptDrop(){ KEPT.key = ''; KEPT.deps = KEPT.bgc = KEPT.bctx = null; }
/* S as the painters see it while a sheet is painted: the same values, each one noted as it is read */
function keptWatch(root, deps){
  const seen = new Set(), made = new WeakMap(), note = (path, kind, v) => { if (!deps.live) return; const id = kind + path.join('\u0002'); if (seen.has(id)) return; seen.add(id); deps.push([path, kind, v]); };
  const wrap = (o, path) => { let p = made.get(o); if (p) return p;
    p = new Proxy(o, {
      get(t, k){ const v = Reflect.get(t, k); if (typeof k === 'symbol' || typeof v === 'function') return v;
        if (v !== null && typeof v === 'object') { note(path.concat(k), 'o', Array.isArray(v)); if (!deps.live) return v;
          const d = Reflect.getOwnPropertyDescriptor(t, k); return d && !d.configurable && !d.writable ? v : wrap(v, path.concat(k)); } // a frozen part is handed back as it is (it can't change, and a proxy may not stand in for it)
        note(path.concat(k), 'v', v); return v; },
      has(t, k){ const v = Reflect.has(t, k); if (typeof k !== 'symbol') note(path.concat(k), 'h', v); return v; },
      ownKeys(t){ const v = Reflect.ownKeys(t); note(path, 'k', v.filter(x => typeof x === 'string').join('\u0001')); return v; },
      set(t, k, v){ deps.bad = true; t[k] = v; return true; },
      defineProperty(t, k, d){ deps.bad = true; return Reflect.defineProperty(t, k, d); },
      deleteProperty(t, k){ deps.bad = true; return Reflect.deleteProperty(t, k); } });
    made.set(o, p); return p; };
  return wrap(root, []);
}
/* does every value the kept sheet read still read the same? */
function keptSame(root, deps){
  return deps.every(([path, kind, v]) => { let o = root; const n = kind === 'k' ? path.length : path.length - 1;
    for (let i = 0; i < n; i++) { if (o === null || typeof o !== 'object') return false; o = o[path[i]]; }
    if (o === null || typeof o !== 'object') return false;
    if (kind === 'k') return Reflect.ownKeys(o).filter(x => typeof x === 'string').join('\u0001') === v;
    const k = path[path.length - 1]; if (kind === 'h') return (k in o) === v;
    const x = o[k]; if (kind === 'o') return x !== null && typeof x === 'object' && Array.isArray(x) === v;
    return typeof x !== 'function' && Object.is(x, v); });
}
const keptFresh = key => { try { return !!KEPT.bgc && KEPT.key === key && !!S && keptSame(S, KEPT.deps); } catch (e) { return false; } };
/* paint the sheet with S watched, and keep it if nothing was written */
function keptPaint(key, paint){
  keptPark(key); keptDrop(); const deps = []; deps.live = true; let ok = false;
  if (!S || window.FTR_NOKEEP) { paint(); return; } // FTR_NOKEEP: paint unwatched and keep nothing (a test's switch, like FTR_NOTILEART)
  const real = S; S = keptWatch(real, deps);
  try { paint(); ok = true; } finally { S = real; deps.live = false; }
  if (ok && !deps.bad) { KEPT.key = key; KEPT.deps = deps; KEPT.bgc = G.bgc; KEPT.bctx = G.bctx; }
}
function fitCanvas(cols, rows){
  const cv = $('#cv'); if (!cv) return;
  const ex = view === 'explore', wrap = cv.parentElement; if (ex) { wrap.style.width = ''; wrap.style.marginInline = ''; }
  const w = wrap.clientWidth, hud = ex ? $('.hud') : null;
  let T = Math.max(16, Math.floor(w / cols)), vw = cols*T, vh = rows*T;
  if (ex && WIDE()) { // a wide screen: the whole map, as big as the left-hand column and the window's height allow, and the frame fitted to it
    const top = wrap.getBoundingClientRect().top + window.scrollY, pb = parseFloat(getComputedStyle($('#app')).paddingBottom) || 24;
    T = Math.max(16, Math.min(Math.floor((w - 2) / cols), Math.floor((window.innerHeight - top - pb - 4) / rows))); vw = cols*T; vh = rows*T;
    if (vw + 2 < w) { wrap.style.width = (vw + 2) + 'px'; wrap.style.marginInline = 'auto'; }
  } else if (ex && mapClose()) { // as tall as the room allows, at least as big as the whole view, and never so big that fewer than 8 columns show
    const room = exploreRoom(cv.parentElement), Tc = clamp(Math.floor(room / rows), T, Math.max(T, Math.min(46, Math.floor(w / 8))));
    if (Tc > T) { T = Tc; vw = Math.min(cols*T, w); vh = Math.min(rows*T, Math.max(room, T*8)); }
  }
  const dpr = DPR(), pan = ex && (vw < cols*T || vh < rows*T);
  const sized = () => { cv.width = vw * dpr; cv.height = vh * dpr; cv.style.width = vw + 'px'; cv.style.height = vh + 'px'; cv.classList.toggle('pan', pan); const ctx = cv.getContext('2d'); ctx.setTransform(dpr,0,0,dpr,0,0); return ctx; };
  const a = ex ? AREA() : null, dark = !!a && (!!a.dark || a.decor === 'camp_night' || a.decor === 'plain_night' || a.decor === 'city_night' || a.decor === 'cellar' || a.decor === 'roof_night' || a.decor === 'hills_night' || a.decor === 'estate_night' || a.decor === 'estate_terrace' || a.decor === 'estate_storm');
  const key = ex ? keptKey(a, cols, rows, T, dpr, dark) : '';
  /* v13.91.0: a map whose painting was watched is kept while everything it read still reads the same (a window resized, the quest
     line wrapping anew); one that wasn't watched keeps the old rule. That rule never held on a map that isn't the estate (no
     sapling there to compare), so it painted the whole map again on every resize */
  const fresh = ex && KEPT.bgc && KEPT.bgc === G.bgc ? keptFresh(key) : !(ex && G.azath !== !!(S && S.f && S.f.c6_azath));
  if (G.cv === cv && G.T === T && G.cols === cols && G.rows === rows && G.dpr === dpr && fresh) {
    G.hudH = hud ? hud.offsetHeight : null;
    if (G.vw !== vw || G.vh !== vh) { G.ctx = sized(); G.vw = vw; G.vh = vh; G.pannable = pan; } // only the view changed: keep the prerendered map
    return;
  }
  const ctx = sized();
  const bgc = document.createElement('canvas'); bgc.width = cols*T*dpr; bgc.height = rows*T*dpr; const bctx = bgc.getContext('2d'); bctx.setTransform(dpr,0,0,dpr,0,0);
  const dec = document.createElement('canvas'); dec.width = cols*T*dpr; dec.height = rows*T*dpr; const dctx = dec.getContext('2d'); dctx.setTransform(dpr,0,0,dpr,0,0);
  G = {ctx, T, cv, cols, rows, bgc, bctx, dec, dctx, dpr, vw, vh, cam:{x:0, y:0, pan:false, snap:true}, pannable:pan, hudH:hud ? hud.offsetHeight : null, disp:G.disp || {}, heard:G.heard || {}, heardFor:G.heardFor, heardCh:G.heardCh, sceneKind:G.sceneKind}; // v13.71.0: heardFor and heardCh with it (016's talk)
  const tile = e => { const r = cv.getBoundingClientRect(); return {x:Math.floor((e.clientX - r.left + G.cam.x) / T), y:Math.floor((e.clientY - r.top + G.cam.y) / T)}; };
  const tap = e => { const {x, y} = tile(e); if (x < 0 || y < 0 || x >= cols || y >= rows) return; if (view === 'explore') exploreTap(x, y); else if (view === 'battle') battleTap(x, y); };
  cv.onpointermove = cv.onpointerup = cv.onpointercancel = null;
  if (!ex) { cv.onpointerdown = tap; } // the battle: taps land at once, as before
  else { // explore: a tap walks, a drag looks around (the camera stays put until the next walk)
    let d = null;
    cv.onpointerdown = e => { d = {x:e.clientX, y:e.clientY, cx:G.cam.x, cy:G.cam.y, moved:false}; if (G.pannable) try { cv.setPointerCapture(e.pointerId); } catch(err) {} };
    cv.onpointerleave = () => { G.hover = null; };
    cv.onpointermove = e => { if (e.pointerType === 'mouse' && !d) { const p = tile(e); G.hover = p; const c = npcAt(p.x, p.y) || folkAt(p.x, p.y) ? 'pointer' : ''; if (cv.style.cursor !== c) cv.style.cursor = c; }
      if (!d || !G.pannable) return; const dx = e.clientX - d.x, dy = e.clientY - d.y;
      if (!d.moved && Math.hypot(dx, dy) < 10) return; d.moved = true; G.cam.pan = true;
      G.cam.x = clamp(d.cx - dx, 0, cols*T - G.vw); G.cam.y = clamp(d.cy - dy, 0, rows*T - G.vh); };
    cv.onpointerup = e => { const t = d; d = null; if (t && !t.moved) tap(e); };
    cv.onpointercancel = () => { d = null; };
  }
  if (ex) {
    if (!keptFresh(key) && keptFresh2(key)) keptSwap(); // the map just left (v13.97.0)
    if (keptFresh(key)) { G.bgc = KEPT.bgc; G.bctx = KEPT.bctx; G.decBox = null; if (a.decor && a.decor.startsWith('estate')) G.azath = !!(S && S.f && S.f.c6_azath); } // painted before, and nothing it read has changed
    else keptPaint(key, () => prerender(a.map, cols, rows, dark, false, a.decor));
    exploreParticles(); }
  else { if (KEPT.bgc && KEPT.bgc.width * KEPT.bgc.height > 4e6) keptDrop(); if (keptPx(KEPT.bgc) + keptPx(KEPT2.bgc) > 4e6) keptDrop2(); // v13.97.0: the map before too, when the two are big together // a fight: a big kept map (a phone's close view) is let go, so two sheets that size are never held at once
    if (view === 'battle' && B) repaintBattle(); }
}
/* v7.2.1: paint the battle board from B.def.map (also after a sharper changes tiles: fitCanvas keeps a same-size board, so it can't be relied on) */
function repaintBattle(){ if (G.bgc && G.bgc === KEPT.bgc) keptDrop(); if (G.bgc && G.bgc === KEPT2.bgc) keptDrop2(); if (B && G.bctx) prerender(B.def.map, 8, 10, B.def.dark, !B.def.open && !B.def.style, B.def.style || (B.def.open ? 'plain' : ''), true); }
/* the camera: follow the sergeant (his interpolated position from the last frame), eased; a drag holds it */
function camStep(t){
  const c = G.cam; if (!c || !G.pannable) { if (c) c.x = c.y = 0; return; }
  const T = G.T, d = G.disp.sgt || S.pos, mx = G.cols*T - G.vw, my = G.rows*T - G.vh;
  const tx = clamp(d.x*T + T/2 - G.vw/2, 0, mx), ty = clamp(d.y*T + T*.6 - G.vh/2, 0, my), dt = Math.min(100, t - (c.t || t)); c.t = t;
  if (c.pan) { c.x = clamp(c.x, 0, mx); c.y = clamp(c.y, 0, my); return; }
  if (c.snap || REDUCE()) { c.x = tx; c.y = ty; c.snap = false; return; }
  const k = 1 - Math.pow(.88, dt / 16.7); c.x = lerp(c.x, tx, k); c.y = lerp(c.y, ty, k); if (Math.abs(c.x - tx) < .3) c.x = tx; if (Math.abs(c.y - ty) < .3) c.y = ty;
}
window.addEventListener('resize', () => { if (view === 'explore') { fitCanvas(ACOLS(),AROWS()); if (typeof mapBtn === 'function') mapBtn(); } }); // the battle has its own resize handling in 031_battle.js
function shakeMap(){ if (!SET.shake || REDUCE()) return; const w = $('.cvwrap'); if (!w) return; w.classList.remove('shake'); void w.offsetWidth; w.classList.add('shake'); }
function redFlash(){ const r = $('#red'); r.classList.add('hurt'); setTimeout(() => r.classList.remove('hurt'), 250); }
