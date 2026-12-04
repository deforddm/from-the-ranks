/* ============ smooth frames (v13.82.0) ============
   Players noticed stutter (David, Dec 3, 2026). The game redraws its canvases on every screen refresh; three things here keep
   that even, and none of them changes what is drawn on a phone that keeps up.
   1. Pace. A 120 Hz (or faster) screen refreshes twice as often as the game was made for: the game now draws every other
      refresh there (every third on a 165 Hz one), so it draws about 60 frames a second, as on any other phone. Sparks, fog,
      ash and fire move a step per drawn frame, so on a fast screen they had been running at double speed.
   2. Cover. Nothing under a flyover, a table game, the picture viewer or a card reading is redrawn while it is open (they
      cover the screen); under the squad sheets, settings and dialogs (which leave 12% of it showing) the map, the fight and
      the backdrops are redrawn at a quarter of the rate. What is on top keeps its full rate.
   3. Quality. On the map, in a fight or on a backdrop, a device that stays under about 40 frames a second for a few seconds
      steps down once: the film grain stops blending (a full-screen effect, the heaviest on a phone's graphics chip) and the
      canvases draw at 1.5 pixels per screen point, not 2; then, if that helped and it is still slow, at 1. A step that made
      no difference (a phone on battery saver holds every page at 30 frames a second) is undone, and the steps stop there.
      Nothing is kept between sittings: every launch starts at full quality. */
let DPR_CAP = 2;
const DPR = () => Math.min(DPR_CAP, window.devicePixelRatio || 1); // every canvas in the game sizes itself by this
const PERF = (() => {
  const ticks = [], drawn = [], med = a => { const s = a.slice().sort((x, y) => x - y); return s[s.length >> 1]; };
  const TIERS = [{cap:2, fx:false}, {cap:1.5, fx:true}, {cap:1, fx:true}];
  const P = {skip:1, tier:0, settled:false, trial:null, refit:false};
  let lastTick = 0, lastDraw = 0, k = 0, dimK = 0, cardIn = 0, quietUntil = 0, wasLive = false;
  const shown = s => { const e = document.querySelector(s); return !!e && !e.hidden; };
  /* 2: something covers the whole screen; 1: a dimmed layer leaves the game showing faintly; 0: nothing over the game */
  P.cover = now => {
    if (shown('#fly') || shown('#mg') || shown('#artview')) return 2;
    const cf = document.querySelector('#cardfx'), cin = !!cf && !cf.hidden && cf.classList.contains('in');
    if (!cin) cardIn = 0; else if (!cardIn) cardIn = now; // the reading fades in over .55s: until then the game still shows through it
    if (cin && now - cardIn > 650) return 2;
    if (shown('#chars') || shown('#settings') || shown('#modal') || (cf && !cf.hidden)) return 1;
    return 0;
  };
  const apply = () => {
    const c = TIERS[P.tier]; DPR_CAP = c.cap; document.body.classList.toggle('lowfx', c.fx);
    P.refit = true; quietUntil = lastTick + 700; drawn.length = 0; // the first frames after a refit are slow by nature
  };
  /* resize the map or the fight to the new pixel density; a fight waits for a quiet moment (no move or blow under way) */
  const refit = () => {
    if (view === 'explore' && G.cv) { fitCanvas(ACOLS(), AROWS()); P.refit = false; }
    else if (view === 'battle' && B && G.cv) { if (B.busy) return; fitCanvas(8, 10); battleHeadroom(); P.refit = false; }
    else P.refit = false; // a backdrop or a table game picks the new density up on its next frame (sceneFit, sceneLayer, MG.fit)
  };
  const judge = m => { // m: the median time between drawn frames, in ms, over the last 90 drawn frames
    if (P.trial) { const t = P.trial; P.trial = null;
      if (m < t.m0 * .9) { if (P.tier >= TIERS.length - 1) P.settled = true; return; } // it helped: keep it
      P.tier = t.from; P.settled = true; apply(); return; // it made no difference: back as it was, and no more steps
    }
    const nx = TIERS[P.tier + 1]; // the next step: the first changes the grain at any density; the others only where the screen is sharper than their cap
    if (m > 25 && nx && (P.tier === 0 || (window.devicePixelRatio || 1) > nx.cap)) { P.trial = {from:P.tier, m0:m}; P.tier++; apply(); }
  };
  /* v13.96.1: the bookshelf title (David, Dec 4, 2026: "Grain on slow phones"). The same test, on the title alone: a device that
     stays under about 40 frames a second there for a few seconds stops the film grain blending and moving on the title, as step 1
     does on the map and in a fight, and nothing else: no density, no other screen, the title's pictures and their movement as
     they were. A change that made no difference is undone and the title is not judged again. Nothing is kept between sittings.
     v13.97.1 (David, Dec 4, 2026, asked "Should I hold that picture still on slow phones only, the way the grain steps down now?": "yes"):
     the same step also holds the top picture still (its stars, lights and drifting smoke), as "reduce motion" shows it (001_style.css).
     And it waits for two slow stretches of 90 frames in a row, not one: a device that keeps up but was busy for a moment (a page
     loading behind, the phone doing something else) had the title stepped down for the rest of the sitting. */
  const T = {low:false, done:false, trial:0, slow:0, since:0, last:0, gaps:[]};
  const titleTest = (t, cover) => {
    const on = view === 'title' && cover === 0 && !document.hidden && !document.body.classList.contains('lowfx');
    if (!on) { T.since = T.last = T.slow = 0; T.gaps.length = 0; }
    else if (!T.done) {
      if (!T.since) T.since = t;
      if (t - T.since > 1500) { if (T.last) { const d = t - T.last; if (d > 0 && d < 250) T.gaps.push(d); } T.last = t; } // the title's first moments (its fade, its fonts) are slow by nature
      if (T.gaps.length >= 90) { const m = med(T.gaps); T.gaps.length = 0;
        if (T.trial) { if (!(m < T.trial * .9)) T.low = false; T.trial = 0; T.done = true; } // it helped: keep it; it made no difference: back as it was
        else if (m > 25 && T.slow) { T.low = true; T.trial = m; T.since = t; T.last = 0; T.slow = 0; }
        else T.slow = m > 25 ? 1 : 0; } } // one slow stretch is noted; the second in a row steps
    document.body.classList.toggle('lowtitle', T.low && view === 'title');
  };
  P.title = T;
  /* called once per screen refresh; returns whether this refresh draws */
  P.tick = (t, cover) => {
    const dt = t - lastTick; lastTick = t;
    if (dt > 0 && dt < 100) { ticks.push(dt); if (ticks.length > 40) ticks.shift(); }
    if (ticks.length >= 20 && !(k % 20)) P.skip = Math.max(1, Math.floor(1000 / med(ticks) / 55)); // 120 and 144 Hz: 2; 165: 3; 240: 4; 60 and 90: 1
    const draw = (k++ % P.skip) === 0; if (!draw) return false;
    if (P.refit) refit();
    titleTest(t, cover);
    // the time between drawn frames, measured only where the game draws the most and nothing is over it
    const live = !P.settled && !P.refit && cover === 0 && !document.hidden && ['explore', 'battle', 'scene', 'intro'].includes(view) && t > quietUntil;
    if (live && wasLive) { const d = t - lastDraw; if (d > 0 && d < 250) drawn.push(d); }
    wasLive = live; lastDraw = t;
    if (drawn.length >= 90) { const m = med(drawn); drawn.length = 0; judge(m); }
    return true;
  };
  /* under a dimmed layer, the game behind it is redrawn on one drawn frame in four */
  P.dim = () => (dimK++ % 4) === 0;
  return P;
})();
