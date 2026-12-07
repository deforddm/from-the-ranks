 
function shade(hex, amt){ const n = parseInt(hex.slice(1),16); let r=n>>16, g=(n>>8)&255, b=n&255;
  const f = v => Math.max(0, Math.min(255, Math.round(v + (amt < 0 ? v*amt : (255-v)*amt)))); return `rgb(${f(r)},${f(g)},${f(b)})`; }
function rgba(hex, a){ const n = parseInt(hex.slice(1),16); return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`; }
function glow(ctx, x, y, r, col, a){ const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, a)); g.addColorStop(1, rgba(col, 0)); ctx.fillStyle = g; if (!glowKept(ctx, x, y, r, col, a)) ctx.fillRect(x - r, y - r, r*2, r*2); }







const GLOWK = new Map(), GLOWSEEN = new Map(); let GLOWPX = 0, GLOWF = 0;





let KEEPOFF = false;
function glowKept(ctx, x, y, r, col, a){
  if (KEEPOFF || !(a > 0) || !(r > 0) || !ctx.getTransform || ctx.shadowBlur || ctx.shadowOffsetX || ctx.shadowOffsetY || (ctx.filter && ctx.filter !== 'none')) return false;
  const op = ctx.globalCompositeOperation; if (op === 'copy' || op === 'source-in' || op === 'source-out' || op === 'destination-in' || op === 'destination-atop') return false;

  const m = ctx.getTransform(), s2 = m.a*m.a + m.b*m.b; if (!(s2 > 0) || Math.abs(m.c*m.c + m.d*m.d - s2) > s2*1e-9 || Math.abs(m.a*m.c + m.b*m.d) > s2*1e-9) return false;
  const aa = a > 1 ? 1 : a, rs = r*Math.sqrt(s2); if (rs < 24 || rs < 128*aa || rs > 640) return false;
  const key = col + ' ' + rs; let k = GLOWK.get(key);
  if (!k) { const f0 = GLOWSEEN.get(key);
    if (f0 === undefined) { if (GLOWSEEN.size > 400) GLOWSEEN.clear(); GLOWSEEN.set(key, GLOWF); return false; }
    if (ctx.canvas && ctx.canvas.isConnected && (f0 === GLOWF || GLOWF - f0 > 4)) { GLOWSEEN.set(key, GLOWF); return false; }
    GLOWSEEN.delete(key);
    const R = Math.ceil(rs) + 1; k = document.createElement('canvas'); k.width = k.height = 2*R; k.R = R;
    const kc = k.getContext('2d'); if (!kc) return false; const g = kc.createRadialGradient(R, R, 0, R, R, rs); g.addColorStop(0, rgba(col, 1)); g.addColorStop(1, rgba(col, 0)); kc.fillStyle = g; kc.fillRect(0, 0, 2*R, 2*R);
    GLOWK.set(key, k); GLOWPX += 4*R*R;
    while (GLOWPX > 3e6 && GLOWK.size > 1) { const [ok, ov] = GLOWK.entries().next().value; GLOWK.delete(ok); GLOWPX -= ov.width*ov.height; } }
  else { GLOWK.delete(key); GLOWK.set(key, k); }
  const ga = ctx.globalAlpha; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = ga*aa;
  ctx.drawImage(k, Math.round(m.a*x + m.c*y + m.e) - k.R, Math.round(m.b*x + m.d*y + m.f) - k.R); ctx.restore(); return true;
}
function poly(ctx, pts, fill, stroke){ ctx.beginPath(); pts.forEach((p,i) => i ? ctx.lineTo(p[0],p[1]) : ctx.moveTo(p[0],p[1])); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); } }
function ell(ctx, x, y, rx, ry, fill, rot = 0){ ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, 7); ctx.fillStyle = fill; ctx.fill(); }


function drawHound(ctx, o = {}){
  const body = o.body || '#1c1916', rim = o.rim || '#9a86e0', g = o.gait || 0, dark = shade(body.length === 7 ? body : '#1c1916', -.45);
  const leg = (x0, y0, x1, y1, x2, y2, w, c) => { ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.lineWidth = w*.8; ctx.beginPath(); ctx.moveTo(x2 - 1, y2 - .3); ctx.lineTo(x2 + 1.6, y2 - .3); ctx.stroke(); };
  leg(10, -9, 12 - g*2, -4.5, 13 + g*3, -.6, 3, dark); leg(-15, -10, -19 + g*2, -4.5, -15 - g*3, -.6, 3.4, dark);
  const g2 = ctx.createLinearGradient(0, -19, 0, -5); g2.addColorStop(0, shade(body.length === 7 ? body : '#1c1916', .18)); g2.addColorStop(1, dark); ctx.fillStyle = g2;
  ctx.beginPath(); [[-27,-5.5],[-23,-10.6],[-15,-14],[-6,-14.6],[3,-18.6],[9,-18.2],[13,-15.6],[16,-13.2],[19.5,-13.6],[24,-11.8],[28,-10],[28.4,-8.4],[24.6,-7],[20,-6.2],[15,-7.2],[11,-6],[6,-7.6],[-3,-9.2],[-9,-9.8],[-15,-9.2],[-19.5,-9.6],[-23,-8.6]].forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill();
  ctx.fillStyle = body; for (let i=0;i<5;i++){ const x = 1 + i*2.4; ctx.beginPath(); ctx.moveTo(x - 1.4, -17 - i*.3); ctx.lineTo(x + .2, -20.4 - (i%2)*.8); ctx.lineTo(x + 1.2, -17.2 - i*.2); ctx.fill(); }
  poly(ctx, [[17.2,-13.4],[18,-17.8],[19.8,-13.6]], body);
  leg(8, -10, 8.6 + g*1.5, -4.8, 9 - g*3, -.6, 3.4, body); leg(-13, -11, -17.5 - g*1.5, -5, -13.5 + g*3, -.6, 3.8, body);
  ctx.strokeStyle = rgba(rim, .35); ctx.lineWidth = .8; ctx.beginPath(); ctx.moveTo(-15, -14); ctx.lineTo(-6, -14.6); ctx.lineTo(3, -18.6); ctx.lineTo(9, -18.2); ctx.lineTo(13, -15.6); ctx.lineTo(19.5, -13.6); ctx.lineTo(28, -10); ctx.stroke();
  ctx.fillStyle = '#0a0606'; ctx.beginPath(); ctx.moveTo(21, -7.4); ctx.lineTo(28.2, -8.6); ctx.lineTo(27.6, -7.6); ctx.lineTo(22, -6.4); ctx.fill(); ctx.fillStyle = '#e8dcc4'; for (let i=0;i<4;i++) ctx.fillRect(22.4 + i*1.4, -8 + i*-.15, .6, 1.1);
  const ea = o.eyeA ?? 1; ctx.fillStyle = rgba(o.eye || '#ffb040', .95*ea); ctx.fillRect(21.6, -12.4, 2, 1.3); glow(ctx, 22.6, -11.8, 5, o.eye || '#ffb040', .45*ea);
}

