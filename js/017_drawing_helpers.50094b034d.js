/* ============ drawing helpers ============ */
function shade(hex, amt){ const n = parseInt(hex.slice(1),16); let r=n>>16, g=(n>>8)&255, b=n&255;
  const f = v => Math.max(0, Math.min(255, Math.round(v + (amt < 0 ? v*amt : (255-v)*amt)))); return `rgb(${f(r)},${f(g)},${f(b)})`; }
function rgba(hex, a){ const n = parseInt(hex.slice(1),16); return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`; }
function glow(ctx, x, y, r, col, a){ const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; if (!glowKept(ctx, x, y, r, col, a)) ctx.fillRect(x - r, y - r, r*2, r*2); }
/* v13.86.0: a glow that is wide on the screen and drawn again and again (a lamp, a fire's light, the squad's lantern) is copied from a kept
   picture of it: the same soft disc at full strength, kept for its colour and its size on the screen, put down at the nearest whole screen
   pixel with the glow's own strength as its opacity. On a phone that draws the game with its processor a copy costs a fraction of drawing
   the gradient. Only where it cannot show: not stretched one way more than the other (v13.87.0: turned or mirrored is fine, since a
   round glow looks the same turned, so a paper lantern swinging on its string is copied too), wide enough that half a pixel's shift moves no pixel by more than
   about 1/255 (strength x 128 screen pixels of radius), plain blending, no shadow or filter, and only once the same glow has come round
   twice (one that grows and shrinks is drawn as before). Up to 3 million pixels of kept glows, the least used let go first. */
const GLOWK = new Map(), GLOWSEEN = new Map(); let GLOWPX = 0, GLOWF = 0; // GLOWF: which frame is being drawn (990 drawScreen counts them)
/* v13.99.1: on the screen's own canvas the second sighting has to come in a later frame, at most four frames on. A flickering fire or a
   puff of smoke can hit the very size of another one in the same frame (two rows of fires on one clock, three fires' smoke a step apart),
   or again a second later, and each such meeting made a kept picture that was never used again: on Book Ten's last evening and Capustan's
   morning, two to four new canvases a frame, the least used kept ones thrown out for them. A steady glow comes round every frame and is
   kept on its second, as before; on a canvas off the screen (a backdrop layer, a map painted once) nothing changes. */
let KEEPOFF = false; // v13.99.0: on while a figure is drawn whole for a colour filter (018 figFiltered): no kept pictures then, as under the filter itself
function glowKept(ctx, x, y, r, col, a){
  if (KEEPOFF || !(a > 0) || !(r > 0) || !ctx.getTransform || ctx.shadowBlur || ctx.shadowOffsetX || ctx.shadowOffsetY || (ctx.filter && ctx.filter !== 'none')) return false;
  const op = ctx.globalCompositeOperation; if (op === 'copy' || op === 'source-in' || op === 'source-out' || op === 'destination-in' || op === 'destination-atop') return false;
  // any transform that keeps a circle a circle (a scale the same both ways, turned or mirrored: a lantern swinging on its string, a figure facing left)
  const m = ctx.getTransform(), s2 = m.a*m.a + m.b*m.b; if (!(s2 > 0) || Math.abs(m.c*m.c + m.d*m.d - s2) > s2*1e-9 || Math.abs(m.a*m.c + m.b*m.d) > s2*1e-9) return false;
  const aa = a > 1 ? 1 : a, rs = r*Math.sqrt(s2); if (rs < 24 || rs < 128*aa || rs > 640) return false;
  const key = col + ' ' + rs; let k = GLOWK.get(key);
  if (!k) { const f0 = GLOWSEEN.get(key);
    if (f0 === undefined) { if (GLOWSEEN.size > 400) GLOWSEEN.clear(); GLOWSEEN.set(key, GLOWF); return false; }
    if (ctx.canvas && ctx.canvas.isConnected && (f0 === GLOWF || GLOWF - f0 > 4)) { GLOWSEEN.set(key, GLOWF); return false; } // met again in the same frame, or long after
    GLOWSEEN.delete(key);
    const R = Math.ceil(rs) + 1; k = document.createElement('canvas'); k.width = k.height = 2*R; k.R = R;
    const kc = k.getContext('2d'); if (!kc) return false; const g = kc.createRadialGradient(R, R, 0, R, R, rs); g.addColorStop(0, rgba(col, 1)); g.addColorStop(1, rgba(col, 0)); kc.fillStyle = g; kc.fillRect(0, 0, 2*R, 2*R);
    GLOWK.set(key, k); GLOWPX += 4*R*R;
    while (GLOWPX > 3e6 && GLOWK.size > 1) { const [ok, ov] = GLOWK.entries().next().value; GLOWK.delete(ok); GLOWPX -= ov.width*ov.height; } }
  else { GLOWK.delete(key); GLOWK.set(key, k); } // the most recently used last
  const ga = ctx.globalAlpha; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = ga*aa;
  ctx.drawImage(k, Math.round(m.a*x + m.c*y + m.e) - k.R, Math.round(m.b*x + m.d*y + m.f) - k.R); ctx.restore(); return true;
}
function poly(ctx, pts, fill, stroke){ ctx.beginPath(); pts.forEach((p,i) => i ? ctx.lineTo(p[0],p[1]) : ctx.moveTo(p[0],p[1])); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); } }
function ell(ctx, x, y, rx, ry, fill, rot = 0){ ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, 7); ctx.fillStyle = fill; ctx.fill(); }
/* a Hound of Shadow, side on, facing +x, feet on y = 0, about 56 units nose to tail and 19 at the shoulder.
   o: {body, rim (hex), eye (hex), gait (-1..1 stride), eyeA (glow strength)} */
function drawHound(ctx, o = {}){
  const body = o.body || '#1c1916', rim = o.rim || '#9a86e0', g = o.gait || 0, dark = shade(body.length === 7 ? body : '#1c1916', -.45);
  const leg = (x0, y0, x1, y1, x2, y2, w, c) => { ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.lineWidth = w*.8; ctx.beginPath(); ctx.moveTo(x2 - 1, y2 - .3); ctx.lineTo(x2 + 1.6, y2 - .3); ctx.stroke(); };
  leg(10, -9, 12 - g*2, -4.5, 13 + g*3, -.6, 3, dark); leg(-15, -10, -19 + g*2, -4.5, -15 - g*3, -.6, 3.4, dark); // the far legs
  const g2 = ctx.createLinearGradient(0, -19, 0, -5); g2.addColorStop(0, shade(body.length === 7 ? body : '#1c1916', .18)); g2.addColorStop(1, dark); ctx.fillStyle = g2;
  ctx.beginPath(); [[-27,-5.5],[-23,-10.6],[-15,-14],[-6,-14.6],[3,-18.6],[9,-18.2],[13,-15.6],[16,-13.2],[19.5,-13.6],[24,-11.8],[28,-10],[28.4,-8.4],[24.6,-7],[20,-6.2],[15,-7.2],[11,-6],[6,-7.6],[-3,-9.2],[-9,-9.8],[-15,-9.2],[-19.5,-9.6],[-23,-8.6]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill();
  ctx.fillStyle = body; for (let i=0;i<5;i++){ const x = 1 + i*2.4; ctx.beginPath(); ctx.moveTo(x - 1.4, -17 - i*.3); ctx.lineTo(x + .2, -20.4 - (i%2)*.8); ctx.lineTo(x + 1.2, -17.2 - i*.2); ctx.fill(); } // hackles
  poly(ctx, [[17.2,-13.4],[18,-17.8],[19.8,-13.6]], body); // an ear, flat back
  leg(8, -10, 8.6 + g*1.5, -4.8, 9 - g*3, -.6, 3.4, body); leg(-13, -11, -17.5 - g*1.5, -5, -13.5 + g*3, -.6, 3.8, body); // the near legs
  ctx.strokeStyle = rgba(rim, .35); ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-15, -14); ctx.lineTo(-6, -14.6); ctx.lineTo(3, -18.6); ctx.lineTo(9, -18.2); ctx.lineTo(13, -15.6); ctx.lineTo(19.5, -13.6); ctx.lineTo(28, -10); ctx.stroke(); // shadow-light along the back
  ctx.fillStyle = '#0a0606'; ctx.beginPath(); ctx.moveTo(21, -7.4); ctx.lineTo(28.2, -8.6); ctx.lineTo(27.6, -7.6); ctx.lineTo(22, -6.4); ctx.fill(); ctx.fillStyle = '#e8dcc4'; for (let i=0;i<4;i++) ctx.fillRect(22.4 + i*1.4, -8 + i*-.15, .6, 1.1); // the jaw, the teeth
  const ea = o.eyeA ?? 1; ctx.fillStyle = rgba(o.eye || '#ffb040', .95*ea); ctx.fillRect(21.6, -12.4, 2, 1.3); glow(ctx, 22.6, -11.8, 5, o.eye || '#ffb040', .45*ea);
}

