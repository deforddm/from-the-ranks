













let DPR_CAP = 2;
const DPR = () => Math.min(DPR_CAP, window.devicePixelRatio || 1);
const PERF = (() => {
  const ticks = [], drawn = [], med = a => { const s = a.slice().sort((x, y) => x - y); return s[s.length >> 1]; };
  const TIERS = [{cap:2, fx:false}, {cap:1.5, fx:true}, {cap:1, fx:true}];
  const P = {skip:1, tier:0, settled:false, trial:null, refit:false};
  let lastTick = 0, lastDraw = 0, k = 0, dimK = 0, cardIn = 0, quietUntil = 0, wasLive = false;
  const shown = s => { const e = document.querySelector(s); return !!e && !e.hidden; };
 
  P.cover = now => {
    if (shown('#fly') || shown('#mg') || shown('#artview')) return 2;
    const cf = document.querySelector('#cardfx'), cin = !!cf && !cf.hidden && cf.classList.contains('in');
    if (!cin) cardIn = 0; else if (!cardIn) cardIn = now;
    if (cin && now - cardIn > 650) return 2;
    if (shown('#chars') || shown('#settings') || shown('#modal') || (cf && !cf.hidden)) return 1;
    return 0;
  };
  const apply = () => {
    const c = TIERS[P.tier]; DPR_CAP = c.cap; document.body.classList.toggle('lowfx', c.fx);
    P.refit = true; quietUntil = lastTick + 700; drawn.length = 0;
  };
 
  const refit = () => {
    if (view === 'explore' && G.cv) { fitCanvas(ACOLS(), AROWS()); P.refit = false; }
    else if (view === 'battle' && B && G.cv) { if (B.busy) return; fitCanvas(8, 10); battleHeadroom(); P.refit = false; }
    else P.refit = false;
  };
  const judge = m => {
    if (P.trial) { const t = P.trial; P.trial = null;
      if (m < t.m0 * .9) { if (P.tier >= TIERS.length - 1) P.settled = true; return; }
      P.tier = t.from; P.settled = true; apply(); return;
    }
    const nx = TIERS[P.tier + 1];
    if (m > 25 && nx && (P.tier === 0 || (window.devicePixelRatio || 1) > nx.cap)) { P.trial = {from:P.tier, m0:m}; P.tier++; apply(); }
  };








  const T = {low:false, done:false, trial:0, slow:0, since:0, last:0, gaps:[]};
  const titleTest = (t, cover) => {
    const on = view === 'title' && cover === 0 && !document.hidden && !document.body.classList.contains('lowfx');
    if (!on) { T.since = T.last = T.slow = 0; T.gaps.length = 0; }
    else if (!T.done) {
      if (!T.since) T.since = t;
      if (t - T.since > 1500) { if (T.last) { const d = t - T.last; if (d > 0 && d < 250) T.gaps.push(d); } T.last = t; }
      if (T.gaps.length >= 90) { const m = med(T.gaps); T.gaps.length = 0;
        if (T.trial) { if (!(m < T.trial * .9)) T.low = false; T.trial = 0; T.done = true; }
        else if (m > 25 && T.slow) { T.low = true; T.trial = m; T.since = t; T.last = 0; T.slow = 0; }
        else T.slow = m > 25 ? 1 : 0; } }
    document.body.classList.toggle('lowtitle', T.low && view === 'title');
  };
  P.title = T;
 
  P.tick = (t, cover) => {
    const dt = t - lastTick; lastTick = t;
    if (dt > 0 && dt < 100) { ticks.push(dt); if (ticks.length > 40) ticks.shift(); }
    if (ticks.length >= 20 && !(k % 20)) P.skip = Math.max(1, Math.floor(1000 / med(ticks) / 55));
    const draw = (k++ % P.skip) === 0; if (!draw) return false;
    if (P.refit) refit();
    titleTest(t, cover);

    const live = !P.settled && !P.refit && cover === 0 && !document.hidden && ['explore', 'battle', 'scene', 'intro'].includes(view) && t > quietUntil;
    if (live && wasLive) { const d = t - lastDraw; if (d > 0 && d < 250) drawn.push(d); }
    wasLive = live; lastDraw = t;
    if (drawn.length >= 90) { const m = med(drawn); drawn.length = 0; judge(m); }
    return true;
  };
 
  P.dim = () => (dimK++ % 4) === 0;
  return P;
})();
