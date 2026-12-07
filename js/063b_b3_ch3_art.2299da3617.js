




 
const B3C3 = {
 
  cutlass(ctx, x, y, a, len = 10.5){ ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(0, -.9); ctx.quadraticCurveTo(len*.6, -1.6, len, -.2); ctx.lineTo(len - 1.4, .9); ctx.quadraticCurveTo(len*.5, .9, 0, .9); ctx.closePath(); ctx.fillStyle = '#c8c4b8'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,250,.5)'; ctx.lineWidth = .4; ctx.beginPath(); ctx.moveTo(.6, -.6); ctx.quadraticCurveTo(len*.6, -1.3, len - .4, -.2); ctx.stroke();
    ctx.strokeStyle = '#8a7a4a'; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(-.2, -1.6); ctx.quadraticCurveTo(-2.6, 0, -.2, 1.8); ctx.stroke();
    ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-2.8, -.6, 2.6, 1.2); ctx.restore(); },
 
  stripes(ctx, x0, y0, w, hh, n, seed = 0){ ctx.strokeStyle = 'rgba(26,14,6,.85)'; ctx.lineWidth = .55; ctx.lineCap = 'round';
    for (let i=0;i<n;i++){ const y = y0 + (i + .5)*hh/n + (hash(i, seed) - .5)*.5, l = w*(.55 + hash(seed, i)*.4), s = x0 + (hash(i, seed + 1) > .5 ? 0 : w - l); ctx.beginPath(); ctx.moveTo(s, y); ctx.quadraticCurveTo(s + l/2, y + .6, s + l, y - .2); ctx.stroke(); } ctx.lineCap = 'butt'; },
};
Object.assign(FIGX, {
 
  b3_c3_gruntle(ctx, h, t, o){ ctx.save(); B2F.grow(ctx, 1.16, 1.14);
    const skin = '#b48654', skinD = '#7a5634';
    h.legs('#3a3026'); ctx.fillStyle = '#4a3624'; ctx.fillRect(-4.6, 9.2, 3.6, 3.8); ctx.fillRect(1, 9.2, 3.6, 3.8);
    ctx.fillStyle = skinD; ctx.fillRect(-9.4, -5.6, 3, 9.6); B3C3.stripes(ctx, -9.4, -5, 3, 9, 5, 3);
    poly(ctx, [[-7,-6.4],[7,-6.4],[6.6,7.4],[-6.6,7.4]], h.armor('#7a5e3e', '#2a1e12'));
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(-.3, -6, .6, 13); ctx.fillStyle = 'rgba(230,210,170,.18)'; for (let i=0;i<4;i++) ctx.fillRect(-.9, -4.6 + i*2.6, 1.8, .5);
    poly(ctx, [[-1.6,-6.4],[1.6,-6.4],[0,-3.6]], skin); B3C3.stripes(ctx, -1.2, -6.2, 2.4, 2.4, 2, 9);
    ctx.fillStyle = '#2a1c10'; ctx.fillRect(-6.8, 3, 13.6, 1.5); ctx.fillStyle = '#9a8a5a'; ctx.fillRect(-1, 3, 2, 1.5);
    ctx.fillStyle = '#2a1c10'; ctx.fillRect(-6, 4.4, 1.4, 3.6); ctx.fillRect(4.6, 4.4, 1.4, 3.6);
    ctx.fillStyle = skin; ctx.fillRect(6.4, -5.6, 3.2, 9.6); B3C3.stripes(ctx, 6.4, -5, 3.2, 9, 5, 5);
    ell(ctx, 8, 4.4, 1.7, 1.6, skin); ell(ctx, -7.9, 4.4, 1.6, 1.5, skinD);
    B3C3.cutlass(ctx, 8, 4.4, 1.12, 8.4); B3C3.cutlass(ctx, -7.9, 4.4, 2.1, 7.8);
    h.head(skin, 4.7, -11.4); h.look('rgba(30,18,6,.92)', -11.8); ctx.fillStyle = 'rgba(214,170,60,.9)'; ctx.fillRect(-.7, -11.8, .7, .6); ctx.fillRect(2.2, -11.8, .7, .6);
    ctx.strokeStyle = 'rgba(26,14,6,.8)'; ctx.lineWidth = .55; ctx.beginPath(); ctx.moveTo(-4.4, -12.6); ctx.lineTo(-2.4, -12); ctx.moveTo(-4.6, -10.4); ctx.lineTo(-2.6, -10); ctx.moveTo(4.2, -13); ctx.lineTo(3.2, -12.2); ctx.moveTo(4.6, -10.6); ctx.lineTo(3.6, -10.2); ctx.stroke();
    poly(ctx, [[-3.6,-9.4],[4.2,-9.4],[3.8,-7.2],[1.4,-6],[-1.4,-6.2],[-3.2,-7.4]], '#2a1c10');
    B2F.cap(ctx, '#1e140c', 4.8, -12.6, 1.02, 1.98); ctx.fillStyle = 'rgba(30,20,12,.7)'; ctx.fillRect(-4.7, -12.6, 1.2, 2.2);
    ctx.restore(); },



  b3_c3_itkovian(ctx, h, t, o){ ctx.save(); B2F.grow(ctx, 1.02, 1.12);
    h.legs('#4a4a4c'); ctx.fillStyle = '#6a6a6a'; ctx.fillRect(-4.6, 5.4, 3.6, 5); ctx.fillRect(1, 5.4, 3.6, 5); ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(-4.6, 5.4, 1, 5); ctx.fillRect(1, 5.4, 1, 5);
    poly(ctx, [[-6.4,-6.4],[6.4,-6.4],[6,6],[-6,6]], h.armor('#a2a4a6', '#3c3e42'));
    ctx.fillStyle = 'rgba(0,0,0,.3)'; for (let i=0;i<3;i++) ctx.fillRect(-6, -1 + i*2.4, 12, .45); ctx.fillStyle = 'rgba(20,18,16,.45)'; [[-3.4, -3.6, 1.6], [2.6, 1, 1.2], [-1, 3.4, 1]].forEach(([x, y, r]) => ell(ctx, x, y, r, r*.7, 'rgba(20,18,16,.4)'));
    poly(ctx, [[-4.4,-2],[4.4,-2],[5.4,11],[1.4,10.2],[0,11.6],[-1.6,10],[-5.4,11]], h.armor('#8e9092', '#3a3c3e')); ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.fillRect(-.3, -1, .6, 11);
    ctx.fillStyle = 'rgba(60,40,30,.35)'; ctx.fillRect(-4, 6.6, 3, 1.2); ctx.fillRect(1.6, 8.4, 2.4, 1);
    ell(ctx, -6.6, -5.6, 2.8, 2.2, '#8a8c8e'); ell(ctx, 6.6, -5.6, 2.8, 2.2, '#5a5c60'); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(-8.4, -6.6, 2.4, .7);

    B2F.line(ctx, '#2a2420', 2.2, [[0, 1], [0, 12.6]]); B2F.line(ctx, '#c4c2ba', 1.4, [[0, 1], [0, 12.6]]); B2F.line(ctx, 'rgba(255,255,250,.45)', .4, [[-.3, 1.4], [-.3, 12.2]]);
    ctx.fillStyle = '#5a5248'; ctx.fillRect(-3.4, .2, 6.8, 1.1); ctx.fillStyle = '#3a2a1c'; ctx.fillRect(-.7, -3.2, 1.4, 3.4);
    B2F.line(ctx, '#7a7c80', 2.4, [[-6.4, -4.6], [-2, -3.4]]); B2F.line(ctx, '#55575a', 2.4, [[6.4, -4.6], [2, -3.4]]); ell(ctx, 0, -3.6, 2.6, 1.6, '#6e7074'); ell(ctx, -.6, -4, 1.2, .6, 'rgba(255,255,255,.25)');
    h.head('#b8a08e', 4.1, -11.6); h.look('rgba(18,12,10,.9)', -11.9); ctx.fillStyle = 'rgba(40,30,40,.35)'; ctx.fillRect(-1.2, -10.8, 1.8, .6); ctx.fillRect(1.8, -10.8, 1.8, .6);
    ctx.fillStyle = 'rgba(60,40,30,.3)'; ctx.fillRect(-3.4, -9.6, 1, 2.2); ctx.fillRect(3.2, -9.6, 1, 2.2);
    B2F.cap(ctx, '#4a3a2c', 4.3, -12.7, 1.04, 1.96); ctx.fillStyle = 'rgba(74,58,44,.6)'; ctx.fillRect(-4.2, -12.7, 1.2, 2);
    ctx.restore(); },

 
  b3_c3_capan(ctx, h, t, o){ ctx.save(); const k = Math.abs(Math.round((o.phase || 0)*7));
    const coat = [['#8a6a3e', '#3a2a16'], ['#5a6a6e', '#20282a'], ['#8a4a34', '#3a1a10'], ['#7a7a5a', '#2e2e1e']][k % 4], sash = ['#b8402a', '#c8a24a', '#3a5a7a', '#6a2a4a'][(k + 1) % 4], skin = ['#a8805a', '#b88c64', '#946c4a'][k % 3];
    B2F.grow(ctx, .96, .98);
    h.legs('#3a3026'); ctx.fillStyle = '#5a4630'; ctx.fillRect(-4.4, 11, 3.2, 2); ctx.fillRect(1.2, 11, 3.2, 2);
    poly(ctx, [[-5.8,-6],[5.8,-6],[6.8,9.6],[-6.8,9.6]], h.armor(coat[0], coat[1])); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(-6.4, 8.2, 12.8, 1.4);
    ctx.fillStyle = sash; ctx.fillRect(-5.8, 1.6, 11.6, 1.6); poly(ctx, [[-4.4, 3], [-3, 3], [-3.6, 7], [-5, 6.6]], sash);
    ctx.fillStyle = 'rgba(0,0,0,.14)'; ctx.fillRect(-5.8, -6, 11.6, 1); ctx.fillStyle = 'rgba(40,30,20,.3)'; ctx.fillRect(-2, 5, 3, 1.4); ctx.fillRect(2, -1, 1.6, 1.6);
    h.head(skin, 4.2, -11.4); h.look('rgba(22,14,8,.85)', -11.6);
    if (k % 3 === 0) B2F.cloth(ctx, '#d8ccb0', 'rgba(120,100,70,.6)'); else { B2F.cap(ctx, '#1a120c', 4.4, -12.6, 1, 2); if (k % 3 === 2) poly(ctx, [[-3.4,-9.2],[4,-9.2],[3.4,-6.6],[.6,-5.6],[-2.6,-6.8]], '#2a1c12'); }
    if (k % 2 === 0) { B2F.line(ctx, '#6a5a44', .6, [[5.6, -1], [8.6, 3.6], [11.6, -1]]); poly(ctx, [[7, 2.6], [10.4, 2.6], [9.8, 8], [7.6, 8]], h.armor('#7a6046', '#3a2a1a')); ctx.fillStyle = 'rgba(160,190,210,.6)'; ctx.fillRect(7.2, 2.6, 3, .6); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(7.4, 5, 2.8, .5); }
    else { B2F.line(ctx, '#5a3e24', 1.4, [[6.6, 4], [10.4, -7]]); ell(ctx, 10.6, -7.6, 1.2, 1.6, '#4a3220', .3); }
    ell(ctx, 6.6, 3.2, 1.3, 1.3, skin);
    ctx.restore(); },



  b3_c3_gidrath(ctx, h, t, o){ ctx.save(); B2F.grow(ctx, 1.02, 1.06);
    B2F.line(ctx, '#5a3e24', 1.3, [[8.2, 13], [8.2, -21]]); poly(ctx, [[8.2, -26], [6.8, -20], [9.6, -20]], '#cfcac0'); ctx.fillStyle = '#7a1e1a'; ctx.fillRect(7.4, -20, 1.6, 1.4);
    h.legs('#2e2622'); ctx.fillStyle = '#7a6a48'; ctx.fillRect(-4.6, 6, 3.6, 4.4); ctx.fillRect(1, 6, 3.6, 4.4);
    poly(ctx, [[-6,-6],[6,-6],[6.4,8.6],[-6.4,8.6]], h.armor('#8a2a22', '#341010'));
    poly(ctx, [[-6,-6],[6,-6],[5.6,3],[-5.6,3]], h.armor('#9a8a62', '#3a3020')); ctx.fillStyle = 'rgba(0,0,0,.28)'; for (let r=0;r<6;r++) for (let c=0;c<7;c++) ctx.fillRect(-5.4 + c*1.6 + (r%2)*.8, -5.2 + r*1.4, .9, .5);
    ctx.fillStyle = '#2a1a12'; ctx.fillRect(-6, 2.8, 12, 1.3);
    ell(ctx, 7, 2.4, 1.3, 1.3, '#a07c5c');
    h.head('#a07c5c', 4.2, -11.2); h.look('rgba(20,12,8,.9)', -11.6);
    ctx.beginPath(); ctx.arc(0, -12.2, 5.1, Math.PI, 0); ctx.fillStyle = h.armor('#b8a46e', '#5a4a2a'); ctx.fill(); ctx.fillRect(-5.3, -12.6, 10.6, 1.4);
    poly(ctx, [[-5.2,-11.4],[-3.2,-11.4],[-3,-7.4],[-4.8,-7.8]], '#8a7a4c'); poly(ctx, [[3.2,-11.4],[5.2,-11.4],[4.8,-7.8],[3,-7.4]], '#6a5a34');
    ctx.fillStyle = '#d8cfa0'; ctx.fillRect(-.5, -18.4, 1, 1.4); for (let i=0;i<7;i++) B2F.line(ctx, i%2 ? '#5a1410' : '#8a2420', .8, [[0, -17.4], [-1.6 - i*.5, -18 + i*.3], [-4.6 - i*.4, -15.6 + i*.7]]);
    ctx.fillStyle = 'rgba(255,250,220,.3)'; ctx.fillRect(-3.4, -16, 2.6, .7);
    ctx.save(); ctx.translate(-6.8, .6); ell(ctx, 0, 0, 4.8, 7.6, h.armor('#7a2420', '#2a0c0a')); ctx.strokeStyle = '#a89058'; ctx.lineWidth = .9; ctx.beginPath(); ctx.ellipse(0, 0, 4.8, 7.6, 0, 0, 7); ctx.stroke();
    ctx.fillStyle = '#c8a850'; ctx.beginPath(); ctx.arc(.2, .8, 2.2, Math.PI, 0); ctx.fill(); ctx.fillRect(-2, .8, 4.4, 1.6); ctx.fillRect(-.1, -2.8, .6, 1.4); ctx.restore();
    ctx.restore(); },
});

 




function b3c3Field(ctx, ch, x, y, T, N){
  const px = x*T, py = y*T, h = hash(x, y), fill = c => { ctx.fillStyle = c; ctx.fillRect(px, py, T, T); };
  const P = N ? {earth:'#26231f', earthL:'#34302a', grass:'#1e261c', blade:'rgba(70,84,64,.6)', bank:'#1e1b18', bankF:'#16130f', bankD:'#080706', post:'#1a140e', postL:'#3a2e22', lit:'190,200,220', rut:'rgba(0,0,0,.32)', ash:'rgba(10,10,12,.5)', metal:'#5a5c62', metalL:'#8a8c94'}
                  : {earth:'#6e604c', earthL:'#8a7a62', grass:'#5e6a3e', blade:'rgba(120,132,74,.75)', bank:'#5e5040', bankF:'#4a3e30', bankD:'#221a12', post:'#4a3624', postL:'#7a5e40', lit:'255,244,222', rut:'rgba(50,38,24,.32)', ash:'rgba(40,34,30,.35)', metal:'#8a8c90', metalL:'#d0d2d6'};
  const earth = () => { fill(shade(P.earth, (h - .5)*.05)); b2Mottle(ctx, x, y, T, N ? .03 : .07, N ? .22 : .16, P.lit, 1.2);
    ctx.strokeStyle = P.rut; ctx.lineWidth = Math.max(1, T*.025); for (let i=0;i<4;i++){ const sx = px + hash(x,y,i+3)*T, sy = py + hash(y,x,i+4)*T, a = hash(x,y,i+5)*6.28, l = T*(.08 + hash(x,y,i+6)*.1); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + Math.cos(a)*l, sy + Math.sin(a)*l*.6 + T*.03, sx + Math.cos(a)*l*2, sy + Math.sin(a)*l); ctx.stroke(); }
    if (h > .55) b2Prints(ctx, x, y, T, 2 + Math.floor(hash(x,y,9)*3), N);
    if (hash(x,y,11) > .78) { ell(ctx, px + T*(.3 + hash(x,y,12)*.4), py + T*(.4 + hash(x,y,13)*.3), T*.2, T*.07, N ? '#101216' : '#3e3a34'); ctx.fillStyle = N ? 'rgba(150,170,200,.14)' : 'rgba(200,210,220,.3)'; ctx.fillRect(px + T*(.22 + hash(x,y,12)*.4), py + T*(.38 + hash(x,y,13)*.3), T*.12, 1); }
    if (hash(x,y,14) > .82) b2Soft(ctx, px + T*(.3 + hash(x,y,15)*.4), py + T*(.3 + hash(x,y,16)*.4), T*.3, .7, N ? '0,0,0' : '30,26,22', .35);
    ctx.fillStyle = N ? '#14120f' : '#4a3e30'; for (let i=0;i<4;i++) ctx.fillRect(px + hash(x,y,i+20)*T, py + hash(y,x,i+21)*T, Math.max(1, T*.035), Math.max(1, T*.03)); };
  const grass = () => { earth(); b2Soft(ctx, px + T*.5, py + T*.5, T*.62, .8, N ? '30,38,28' : '94,106,62', .45);
    ctx.strokeStyle = P.blade; ctx.lineWidth = Math.max(1, T*.022); for (let i=0;i<10;i++){ const gx = px + hash(x,y,i+30)*T, gy = py + T*(.15 + hash(y,x,i+31)*.8), l = T*(.04 + hash(x,y,i+32)*.06), lean = (hash(x,y,i+33) - .5)*T*.12; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + lean, gy - l); ctx.stroke(); } };
  if (ch === '#') {
    const face = b2Tile(x, y + 1) !== '#', fy = py + (face ? T*.5 : T);
    fill(shade(P.bank, (h - .5)*.05)); b2Mottle(ctx, x, y, T, N ? .02 : .06, .18, P.lit, 1);
    ctx.strokeStyle = N ? 'rgba(0,0,0,.25)' : 'rgba(70,50,30,.3)'; ctx.lineWidth = 1; for (let i=0;i<4;i++){ const sx = px + hash(x,y,i+60)*T, sy = py + hash(y,x,i+61)*(fy - py); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + T*.14, sy + T*.01); ctx.stroke(); }
    if (b2Tile(x, y - 1) !== '#') { ctx.fillStyle = N ? 'rgba(150,160,200,.08)' : 'rgba(255,246,220,.2)'; ctx.fillRect(px, py, T, T*.06); }
    if (b2Tile(x - 1, y) !== '#') { ctx.fillStyle = N ? 'rgba(150,160,200,.05)' : 'rgba(255,246,220,.12)'; ctx.fillRect(px, py, T*.05, fy - py); } if (b2Tile(x + 1, y) !== '#') { ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(px + T*.95, py, T*.05, fy - py); }
    if (face) { ctx.fillStyle = vgrad(ctx, fy, py + T, [[0, P.bankF], [1, P.bankD]]); ctx.fillRect(px, fy, T, py + T - fy);
      for (let i=0;i<3;i++){ ctx.fillStyle = N ? 'rgba(0,0,0,.25)' : `rgba(${i%2 ? '40,26,14' : '150,120,84'},.25)`; ctx.fillRect(px, fy + T*(.08 + i*.13), T, Math.max(1, T*.03)); }
      ctx.strokeStyle = N ? 'rgba(150,160,200,.12)' : 'rgba(255,240,200,.28)'; ctx.lineWidth = Math.max(1, T*.025); ctx.beginPath(); ctx.moveTo(px, fy); ctx.lineTo(px + T, fy); ctx.stroke();
      for (let i=0;i<2;i++){ const sx = px + T*(.22 + i*.46 + hash(x,y,i+68)*.1); B2F.line(ctx, P.post, Math.max(1.2, T*.035), [[sx, fy + T*.16], [sx + T*.1, fy - T*.04]]); poly(ctx, [[sx + T*.08, fy - T*.02],[sx + T*.14, fy - T*.1],[sx + T*.12, fy]], N ? '#4a4038' : '#a08a62'); } }
    return; }
  if (ch === ',') grass(); else earth();
  if (ch === 'x') {
    for (let i=0;i<3;i++){ const sx = px + T*(.18 + i*.3 + hash(x,y,i+40)*.06), by = py + T*(.7 + hash(x,y,i+41)*.12), lean = (i === 1 ? -.1 : 1) * (.5 + hash(x,y,i+42)*.6), l = T*(.3 + (i === 1 ? .2 : 0)); const ex = sx + Math.sin(lean)*l, ey = by - Math.cos(lean)*l;
      ell(ctx, (sx + ex)/2 + T*.06, by + T*.04, l*.5, T*.04, 'rgba(0,0,0,.35)'); B2F.line(ctx, P.post, Math.max(1.6, T*.06), [[sx, by], [ex, ey]]); B2F.line(ctx, P.postL, Math.max(1, T*.02), [[sx - T*.015, by], [ex - T*.015, ey]]); poly(ctx, [[ex - T*.03, ey], [ex + Math.sin(lean)*T*.08, ey - Math.cos(lean)*T*.08], [ex + T*.03, ey]], N ? '#4a4038' : '#a08a62'); }
    B2F.line(ctx, N ? 'rgba(90,80,60,.4)' : 'rgba(120,100,70,.6)', 1, [[px, py + T*.55], [px + T*.4, py + T*.62], [px + T, py + T*.5]]); }
  else if (ch === 'd') {
    const cx = px + T*(.36 + hash(x,y,50)*.1), cy = py + T*(.46 + hash(x,y,51)*.1); ell(ctx, cx + T*.04, cy + T*.05, T*.2, T*.08, 'rgba(0,0,0,.35)'); ell(ctx, cx, cy, T*.19, T*.12, N ? '#2e2a24' : '#6a5a44'); ell(ctx, cx, cy, T*.16, T*.095, N ? '#3a342c' : '#8a7458'); ell(ctx, cx, cy - T*.01, T*.04, T*.025, P.metal);
    B2F.line(ctx, P.post, Math.max(1.2, T*.03), [[px + T*.08, py + T*.82], [px + T*.9, py + T*.66]]); poly(ctx, [[px + T*.9, py + T*.62], [px + T*.98, py + T*.64], [px + T*.9, py + T*.7]], P.metalL);
    if (h > .4) { const hx = px + T*.72, hy = py + T*.36; ell(ctx, hx + T*.03, hy + T*.05, T*.1, T*.04, 'rgba(0,0,0,.35)'); ctx.beginPath(); ctx.arc(hx, hy + T*.04, T*.085, Math.PI, 0); ctx.fillStyle = P.metal; ctx.fill(); ctx.fillStyle = P.metalL; ctx.fillRect(hx - T*.06, hy - T*.02, T*.03, T*.02); } }
  else if (ch === 's') { const cx = px + T*.44; ell(ctx, cx, py + T*.9, T*.16, T*.05, 'rgba(0,0,0,.4)'); ctx.fillStyle = P.post; ctx.fillRect(cx - T*.025, py + T*.02, T*.05, T*.88); ell(ctx, cx, py + T*.03, T*.04, T*.04, '#8d8a86');
    poly(ctx, [[cx + T*.025, py + T*.08], [cx + T*.46, py + T*.1], [cx + T*.38, py + T*.24], [cx + T*.46, py + T*.38], [cx + T*.025, py + T*.36]], N ? '#1e1e24' : '#3e3a36'); ell(ctx, cx + T*.2, py + T*.22, T*.06, T*.06, N ? 'rgba(200,180,140,.25)' : 'rgba(200,186,150,.6)'); }
  else if (ch === 'F') b2Flames(ctx, px + T*.5, py + T*.62, T, 1.05);
  else if (ch === '=') b2Tent(ctx, px, py, T, N, x, y);
  else if (ch === 'c') b2Wagon(ctx, px, py, T, N);
  else if (ch === 'r') { for (let i=0;i<5;i++){ const bx = px + T*(.1 + hash(x,y,i+40)*.7), by = py + T*(.2 + hash(x,y,i+41)*.6), w = T*(.12 + hash(x,y,i+42)*.18), hh = w*.6; ell(ctx, bx + w*.5, by + hh + T*.02, w*.6, hh*.3, 'rgba(0,0,0,.35)'); ctx.fillStyle = N ? '#3e3a34' : '#a89a80'; ctx.fillRect(bx, by, w, hh); ctx.fillStyle = N ? '#4e4a42' : '#c8baa0'; ctx.fillRect(bx, by, w, hh*.3); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 1; ctx.strokeRect(bx, by, w, hh); } }
  else if (ch === 'w') b3c3Well(ctx, px, py, T, N);
  else if (ch !== '.' && ch !== ',') exitArrow(ctx, ch, px, py, T);
  b2Firelit(ctx, x, y, T, N ? .3 : .12, N ? 3.4 : 2.4);
}
 
function b3c3Well(ctx, px, py, T, N){ const cx = px + T*.5, cy = py + T*.58;
  ell(ctx, cx + T*.05, cy + T*.1, T*.34, T*.14, 'rgba(0,0,0,.4)'); ell(ctx, cx, cy, T*.3, T*.18, N ? '#3a3732' : '#9a9080'); ell(ctx, cx, cy - T*.02, T*.2, T*.11, N ? '#06080a' : '#141a1c'); ell(ctx, cx - T*.04, cy - T*.03, T*.07, T*.03, N ? 'rgba(140,160,200,.2)' : 'rgba(180,200,210,.35)');
  ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 1; for (let i=0;i<8;i++){ const a = i/8*6.28; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a)*T*.2, cy + Math.sin(a)*T*.11); ctx.lineTo(cx + Math.cos(a)*T*.3, cy + Math.sin(a)*T*.18); ctx.stroke(); }
  const post = N ? '#2a2018' : '#5a4028'; ctx.fillStyle = post; ctx.fillRect(cx - T*.3, cy - T*.42, T*.05, T*.42); ctx.fillRect(cx + T*.25, cy - T*.42, T*.05, T*.42); ctx.fillRect(cx - T*.32, cy - T*.44, T*.64, T*.05);
  B2F.line(ctx, N ? 'rgba(120,110,90,.5)' : '#8a7a5a', 1, [[cx + T*.04, cy - T*.4], [cx + T*.04, cy - T*.16]]); ctx.fillStyle = N ? '#3a2e22' : '#7a5a3a'; ctx.fillRect(cx - T*.02, cy - T*.18, T*.12, T*.1); }



function b3c3City(ctx, ch, x, y, T, N){
  const px = x*T, py = y*T, h = hash(x, y), fill = c => { ctx.fillStyle = c; ctx.fillRect(px, py, T, T); };
  const P = N ? {pave:'#2e2c2a', paveL:'#3a3834', joint:'rgba(0,0,0,.45)', wall:'#3a3632', wallL:'#4a4640', wallD:'#1a1816', roof:'#3a2420', roofL:'#4a3028', door:'#1e140e', doorL:'#3a2a1c', awn:['#3a2422', '#2a3236', '#3a3420'], lit:'190,200,220', soot:'rgba(0,0,0,.55)', stone:'#3e3a34', stoneL:'#4e4a42', step:'#3e3c38', stepL:'#54524c'}
                  : {pave:'#aa9c84', paveL:'#c8baa2', joint:'rgba(60,50,40,.4)', wall:'#cfc4ae', wallL:'#e6dcc6', wallD:'#8a7e68', roof:'#9a5a3a', roofL:'#b87050', door:'#4a3220', doorL:'#7a5a3a', awn:['#a8402a', '#3a6a7a', '#c8a24a'], lit:'255,246,226', soot:'rgba(30,24,20,.5)', stone:'#a89a80', stoneL:'#c8baa0', step:'#b8b0a0', stepL:'#d8d0c0'};
  const pave = () => { fill(shade(P.pave, (h - .5)*.05)); const rows = 3, off = (y % 2)*.5; ctx.strokeStyle = P.joint; ctx.lineWidth = Math.max(1, T*.02);
    for (let r=0;r<rows;r++){ const yy = py + r*T/rows; ctx.beginPath(); ctx.moveTo(px, yy); ctx.lineTo(px + T, yy); ctx.stroke(); const n = 2; for (let c=0;c<=n;c++){ const xx = px + ((c + off + (r%2)*.5) % n)/n*T; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy + T/rows); ctx.stroke(); } }
    for (let i=0;i<3;i++){ const fx = px + hash(x,y,i+3)*T*.8, fy = py + hash(y,x,i+4)*T*.8; ctx.fillStyle = hash(x,y,i+5) > .5 ? `rgba(${P.lit},${N ? .04 : .12})` : 'rgba(0,0,0,.08)'; ctx.fillRect(fx, fy, T*.3, T/rows - 2); }
    b2Mottle(ctx, x, y, T, N ? .02 : .06, N ? .2 : .12, P.lit, 1);
    if (hash(x,y,8) > .8) b2Soft(ctx, px + T*(.3 + hash(x,y,9)*.4), py + T*(.3 + hash(x,y,10)*.4), T*.34, .7, N ? '0,0,0' : '30,26,22', .4);
    if (hash(x,y,12) > .7) for (let i=0;i<3;i++) ell(ctx, px + T*(.2 + hash(x,y,i+13)*.6), py + T*(.2 + hash(y,x,i+14)*.6), T*.03, T*.022, N ? '#4a4640' : '#8a8070'); };
  if (ch === '#') {
    const face = b2Tile(x, y + 1) !== '#' && b2Tile(x, y + 1) !== 'D', fy = py + (face ? T*.42 : T);
    fill(shade(P.roof, (h - .5)*.06));
    ctx.strokeStyle = N ? 'rgba(0,0,0,.35)' : 'rgba(80,40,24,.4)'; ctx.lineWidth = Math.max(1, T*.025); for (let i=1;i<5;i++){ ctx.beginPath(); ctx.moveTo(px, py + i*T/5); ctx.lineTo(px + T, py + i*T/5); ctx.stroke(); }
    for (let r=0;r<5;r++) for (let c=0;c<4;c++) { const tx = px + (c + (r%2)*.5)*T/4, ty = py + r*T/5; ctx.fillStyle = (hash(x*7 + c, y*5 + r) > .5) ? P.roofL : 'rgba(0,0,0,.1)'; ctx.fillRect(tx + 1, ty + 1, T/4 - 3, T/5 - 3); }
    if (h > .93 && !N) { ctx.fillStyle = 'rgba(20,14,10,.6)'; ell(ctx, px + T*.5, py + T*.3, T*.22, T*.14, 'rgba(20,14,10,.55)'); }
    if (b2Tile(x, y - 1) !== '#') { ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(px, py, T, T*.05); }
    if (face) { ctx.fillStyle = vgrad(ctx, fy, py + T, [[0, P.wallL], [.5, P.wall], [1, P.wallD]]); ctx.fillRect(px, fy, T, py + T - fy);
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(px, fy, T, Math.max(1, T*.04));
      ctx.strokeStyle = N ? 'rgba(0,0,0,.2)' : 'rgba(120,100,80,.25)'; ctx.lineWidth = 1; for (let i=0;i<3;i++){ ctx.beginPath(); ctx.moveTo(px, fy + T*(.14 + i*.14)); ctx.lineTo(px + T, fy + T*(.14 + i*.14)); ctx.stroke(); }
      if (hash(x,y,20) > .5) { const wx = px + T*(.3 + hash(x,y,21)*.3); ctx.fillStyle = N ? '#0a0806' : '#2a2018'; ctx.fillRect(wx, fy + T*.12, T*.16, T*.2); ctx.fillStyle = N ? '#3a2a1c' : '#6a4a2c'; ctx.fillRect(wx - T*.03, fy + T*.12, T*.03, T*.2); ctx.fillRect(wx + T*.16, fy + T*.12, T*.03, T*.2); }
      if (hash(x,y,22) > .55) { const g = ctx.createLinearGradient(0, py + T, 0, fy); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, P.soot); ctx.fillStyle = g; ctx.beginPath(); const sx = px + T*hash(x,y,23)*.6; ctx.moveTo(sx, py + T); ctx.quadraticCurveTo(sx + T*.1, fy + T*.2, sx + T*.2, fy); ctx.lineTo(sx + T*.5, fy); ctx.quadraticCurveTo(sx + T*.4, fy + T*.3, sx + T*.3, py + T); ctx.fill(); }
      ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(px, py + T - Math.max(1, T*.03), T, Math.max(1, T*.03)); }
    if (b2Tile(x - 1, y) !== '#' && b2Tile(x - 1, y) !== 'D') { ctx.fillStyle = N ? 'rgba(150,160,200,.06)' : 'rgba(255,246,220,.15)'; ctx.fillRect(px, py, T*.05, T); } if (b2Tile(x + 1, y) !== '#' && b2Tile(x + 1, y) !== 'D') { ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(px + T*.95, py, T*.05, T); }
    return; }
  if (ch === 'D') {
    const above = b2Tile(x, y - 1) === '#';
    if (above) { pave(); ctx.fillStyle = vgrad(ctx, py, py + T, [[0, P.wallL], [.5, P.wall], [1, P.wallD]]); ctx.fillRect(px, py, T, T*.82); } else pave();
    const dx = px + T*.24, dw = T*.52, dt = py + T*.12; ctx.fillStyle = N ? '#0c0806' : '#2a1c12'; ctx.fillRect(dx - T*.04, dt - T*.04, dw + T*.08, T*.76); ctx.beginPath(); ctx.arc(dx + dw/2, dt + T*.04, dw/2 + T*.04, Math.PI, 0); ctx.fill();
    ctx.fillStyle = vgrad(ctx, dt, dt + T*.7, [[0, P.doorL], [1, P.door]]); ctx.fillRect(dx, dt + T*.04, dw, T*.66); ctx.beginPath(); ctx.arc(dx + dw/2, dt + T*.04, dw/2, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 1; for (let i=1;i<4;i++){ ctx.beginPath(); ctx.moveTo(dx + i*dw/4, dt - T*.1); ctx.lineTo(dx + i*dw/4, dt + T*.7); ctx.stroke(); }
    ctx.fillStyle = N ? '#5a5650' : '#2a2620'; for (let r=0;r<3;r++) for (let c=0;c<3;c++) ctx.fillRect(dx + T*(.08 + c*.16), dt + T*(.12 + r*.2), Math.max(1, T*.03), Math.max(1, T*.03));
    ctx.fillStyle = N ? '#3a3834' : '#a89e8c'; ctx.fillRect(dx - T*.08, py + T*.82, dw + T*.16, T*.08); return; }
  if (ch === 'F') {
    pave(); b2Firelit(ctx, x, y, T, N ? .32 : .14, N ? 3.4 : 2.6); b2Soft(ctx, px + T*.5, py + T*.56, T*.46, .8, N ? '6,4,3' : '24,18,14', .9); ell(ctx, px + T*.5, py + T*.6, T*.36, T*.28, N ? '#0a0706' : '#1e1612');
    for (let i=0;i<4;i++){ const bx = px + T*(.1 + hash(x,y,i+30)*.6), by = py + T*(.3 + hash(x,y,i+31)*.5); B2F.line(ctx, '#140a06', Math.max(2, T*.07), [[bx, by], [bx + T*(.2 + hash(x,y,i+32)*.2), by - T*(.1 + hash(x,y,i+33)*.2)]]); }
    b2Flames(ctx, px + T*.5, py + T*.68, T, 1.0); b2Flames(ctx, px + T*.3, py + T*.5, T, .62); return; }
  if (ch === ',') { pave();
    for (let i=0;i<6;i++){ const bx = px + T*(.08 + hash(x,y,i+40)*.7), by = py + T*(.12 + hash(x,y,i+41)*.7), w = T*(.1 + hash(x,y,i+42)*.18), hh = w*.62; ell(ctx, bx + w*.5, by + hh + T*.02, w*.6, hh*.3, 'rgba(0,0,0,.35)'); ctx.fillStyle = i%3 === 2 ? P.roof : P.stone; ctx.fillRect(bx, by, w, hh); ctx.fillStyle = i%3 === 2 ? P.roofL : P.stoneL; ctx.fillRect(bx, by, w, hh*.3); ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 1; ctx.strokeRect(bx, by, w, hh); }
    if (h > .5) B2F.line(ctx, N ? '#1a120c' : '#3a2a1c', Math.max(1.6, T*.06), [[px + T*.1, py + T*.8], [px + T*.8, py + T*.6]]);
    b2Firelit(ctx, x, y, T, N ? .32 : .14, 3); return; }
  pave();
  if (ch === '=') {
    const col = P.awn[Math.floor(h*3) % 3]; ell(ctx, px + T*.55, py + T*.82, T*.48, T*.1, 'rgba(0,0,0,.3)');
    ctx.fillStyle = N ? '#2a2018' : '#5a4028'; ctx.fillRect(px + T*.06, py + T*.18, T*.05, T*.66); ctx.fillRect(px + T*.89, py + T*.18, T*.05, T*.66);
    poly(ctx, [[px + T*.02, py + T*.2], [px + T*.98, py + T*.16], [px + T*.98, py + T*.5], [px + T*.6, py + T*.56], [px + T*.5, py + T*.46], [px + T*.4, py + T*.58], [px + T*.02, py + T*.54]], col);
    ctx.fillStyle = N ? 'rgba(160,160,170,.12)' : 'rgba(240,230,210,.6)'; for (let i=0;i<4;i++) ctx.fillRect(px + T*(.08 + i*.24), py + T*.18, T*.1, T*.34);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(px + T*.02, py + T*.46, T*.96, T*.06); }
  else if (ch === 'w') b3c3Well(ctx, px, py, T, N);
  else if (ch === 'c') b2Wagon(ctx, px, py, T, N);
  else if (ch === 't') {
    for (let i=0;i<3;i++){ const ty = py + T*(.68 - i*.26); ctx.fillStyle = shade(P.step, -i*.03); ctx.fillRect(px, ty, T, T*.24); ctx.fillStyle = P.stepL; ctx.fillRect(px, ty, T, Math.max(1, T*.04)); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(px, ty + T*.2, T, Math.max(1, T*.04)); }
    ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(px + T*.4, py, T*.2, T);
    if (h > .5) { const lx = px + T*.86; ctx.fillStyle = N ? '#4a3e28' : '#8a6a32'; ctx.fillRect(lx - T*.015, py + T*.3, T*.03, T*.6); ell(ctx, lx, py + T*.3, T*.06, T*.025, N ? '#6a5a3a' : '#b8903e'); if (N) glow(ctx, lx, py + T*.26, T*.3, '#ffb060', .35); } }
  else if (ch !== '.') exitArrow(ctx, ch, px, py, T);
  b2Firelit(ctx, x, y, T, N ? .32 : .14, N ? 3.4 : 2.6);
}
TILEX.b3_c3_field = (ctx, ch, x, y, T, dark) => b2Clip(ctx, x, y, T, () => b3c3Field(ctx, ch, x, y, T, !!dark));
TILEX.b3_c3_field_night = (ctx, ch, x, y, T, dark) => b2Clip(ctx, x, y, T, () => b3c3Field(ctx, ch, x, y, T, true));
TILEX.b3_c3_city = (ctx, ch, x, y, T, dark) => b2Clip(ctx, x, y, T, () => b3c3City(ctx, ch, x, y, T, !!dark));
TILEX.b3_c3_city_night = (ctx, ch, x, y, T, dark) => b2Clip(ctx, x, y, T, () => b3c3City(ctx, ch, x, y, T, true));

 


function b3c3Skyline(x, W, base, s, seed, cols, opt = {}){ const fires = [], wallH = 16*s, dome = (cx, by, r, c, rib) => {
    x.fillStyle = c[1]; x.fillRect(cx - r*.92, by - r*.5, r*1.84, r*.5 + 1);
    x.beginPath(); x.ellipse(cx, by - r*.5, r, r*1.08, 0, Math.PI, 0); x.fillStyle = c[0]; x.fill();
    const g = x.createLinearGradient(cx - r, 0, cx + r, 0); g.addColorStop(0, 'rgba(255,240,210,' + (.22*(opt.light ?? 1)) + ')'); g.addColorStop(.45, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.35)'); x.fillStyle = g; x.beginPath(); x.ellipse(cx, by - r*.5, r, r*1.08, 0, Math.PI, 0); x.fill();
    if (rib && r > 5) { x.strokeStyle = 'rgba(0,0,0,.25)'; x.lineWidth = .6; for (let k=-2;k<=2;k++){ x.beginPath(); x.moveTo(cx + k*r*.36, by - r*.5); x.quadraticCurveTo(cx + k*r*.2, by - r*1.3, cx, by - r*1.58); x.stroke(); } }
    x.fillStyle = c[0]; x.fillRect(cx - .5*s, by - r*1.58 - 4*s, 1*s, 4*s); };

  for (let row=0; row<2; row++){ let px = -20; let i = 0; while (px < W + 20) { const k = hash(i, seed + row*7), w = (18 + k*30)*s, bh = (10 + hash(seed, i + row*13)*22)*s*(row ? .8 : 1.15), by = base - wallH*.6 - (row ? 0 : 6*s);
      x.fillStyle = cols.mass[row]; x.fillRect(px, by - bh, w, bh + wallH);
      if (k > .5) dome(px + w/2, by - bh, w*.36, cols.dome[Math.floor(hash(i, seed + 3)*cols.dome.length)], true);
      else if (k < .12) { x.fillStyle = cols.mass[row]; x.fillRect(px + w*.4, by - bh - 30*s, w*.2, 30*s); x.beginPath(); x.moveTo(px + w*.38, by - bh - 30*s); x.lineTo(px + w*.5, by - bh - 42*s); x.lineTo(px + w*.62, by - bh - 30*s); x.fill(); }
      if (opt.windows && hash(i, seed, row + 9) > .55) { x.fillStyle = rgba('#ffa050', .4 + hash(i, seed, 5)*.4); x.fillRect(px + w*(.3 + hash(i, seed, 6)*.3), by - bh*(.3 + hash(i, seed, 7)*.4), 1.4*s, 2*s); }
      if (hash(i, seed, row + 20) > .8) fires.push([px + w/2, by - bh*.6, s]);
      px += w - 3*s; i++; } }

  if (opt.thrall != null) { const tx = opt.thrall, tw = 70*s, th = 46*s; x.fillStyle = cols.mass[1]; x.fillRect(tx - tw/2, base - wallH - th, tw, th + wallH); [[-1], [1]].forEach(([d]) => x.fillRect(tx + d*tw/2 - (d > 0 ? 12*s : 0), base - wallH - th - 14*s, 12*s, th + 14*s));
    dome(tx, base - wallH - th, 22*s, cols.dome[0], true); }

  x.fillStyle = cols.wall; x.fillRect(-10, base - wallH, W + 20, wallH + 2);
  for (let px=-10; px<W + 10; px+=3.4*s) x.fillRect(px, base - wallH - 2.4*s, 2*s, 2.4*s);
  for (let i=0, px=-8; px<W + 10; i++, px+=(60 + hash(i, seed + 40)*50)*s){ x.fillStyle = cols.tower || cols.wall; x.fillRect(px, base - wallH - 9*s, 13*s, wallH + 9*s); for (let j=0;j<4;j++) x.fillRect(px + j*3.6*s, base - wallH - 11.4*s, 2.2*s, 2.4*s);
    x.fillStyle = cols.wallLit; x.fillRect(px, base - wallH - 9*s, 3.4*s, wallH + 9*s); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(px + 10*s, base - wallH - 9*s, 3*s, wallH + 9*s); x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(px + 5.6*s, base - wallH - 4*s, 1.4*s, 3*s); }
  x.fillStyle = cols.wallLit; x.fillRect(-10, base - wallH, W + 20, 1.2*s);
  if (opt.gate != null) { const gx = opt.gate; x.fillStyle = cols.wall; x.fillRect(gx - 16*s, base - wallH - 14*s, 32*s, wallH + 14*s); x.fillStyle = '#0a0806'; x.beginPath(); x.moveTo(gx - 6*s, base); x.lineTo(gx - 6*s, base - 8*s); x.arc(gx, base - 8*s, 6*s, Math.PI, 0); x.lineTo(gx + 6*s, base); x.fill(); }
  return fires; }
 
function b3c3Smoke(ctx, sx, sy, s, t, mo, i, col, a, lean = 1){ for (let j=0;j<14;j++){ const k = ((j/14 + t*mo/26000 + hash(i, 5)*.7) % 1), y = sy - k*150*s, xx = sx + lean*Math.pow(k, 1.6)*110*s + Math.sin(k*6 + i)*6*s, r = (6 + k*34)*s; glow(ctx, xx, y, r, col, a*(1 - k)*Math.min(1, k*6)); } }




function b3c3Walls(dawn){ return (cv, t) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.62, s = Math.max(.75, Math.min(1.25, W/700));
  let fires = [];
  ctx.drawImage(sceneLayer('b3c3:walls' + (dawn ? '-dawn' : ''), W, H, (x, W, H) => {
    if (dawn) { x.fillStyle = vgrad(x, 0, hz, [[0, '#2e3656'], [.35, '#6a6a8a'], [.7, '#d0948a'], [.9, '#f0b88a'], [1, '#f8d8a4']]); x.fillRect(0, 0, W, hz + 2);
      glow(x, W*.09, hz - H*.24, W*.55, '#ffc890', .45); glow(x, W*.09, hz - H*.24, W*.14, '#fff0d0', .6); ell(x, W*.09, hz - H*.24, 9, 9, 'rgba(255,246,220,.95)');
      for (let i=0;i<4;i++) cloud(x, W*(.1 + i*.27), H*(.1 + hash(i, 4)*.12), W*.34, 6, '#4a3a44', .12);
      for (let i=0;i<5;i++){ x.fillStyle = `rgba(255,200,170,${(.16 + hash(i, 6)*.12).toFixed(2)})`; x.beginPath(); x.ellipse(W*(.1 + hash(i, 7)*.8), H*(.08 + i*.05), 30 + hash(i, 8)*60, 1.4, 0, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(220,170,150,.22)'; x.fillRect(0, hz - H*.2, W, H*.2); }
    else {
    x.fillStyle = vgrad(x, 0, hz, [[0, '#4a4a52'], [.4, '#7a6e64'], [.8, '#b89a76'], [1, '#c8a880']]); x.fillRect(0, 0, W, hz + 2);
    glow(x, W*.82, hz - H*.16, W*.4, '#ffd8a0', .4); ell(x, W*.82, hz - H*.16, 8, 8, 'rgba(255,236,200,.85)');
    for (let i=0;i<4;i++) cloud(x, W*(.1 + i*.27), H*(.1 + hash(i, 4)*.12), W*.34, 6, '#2a2624', .14);
    x.fillStyle = 'rgba(160,140,120,.35)'; x.fillRect(0, hz - H*.2, W, H*.2); }
    b3c3Skyline(x, W, hz - H*.06, s*.62, 31, dawn ? {mass:['#7a6a78', '#86768a'], dome:[['#a88a88', '#7a6676']], wall:'#84727e', wallLit:'#c8a49a'} : {mass:['#7e6e60', '#8c7c6c'], dome:[['#a49070', '#7e6e5c']], wall:'#8a7a68', wallLit:'#a8987e'}, {light:.4});
    fires = b3c3Skyline(x, W, hz, s, 7, {mass:dawn ? ['#3e3440', '#4a3e48'] : ['#4a3e36', '#5a4c40'], dome:[['#9a8452', '#5e5034'], ['#587a70', '#36504a'], ['#55667a', '#323e50'], ['#7e665a', '#544238']], wall:dawn ? '#5a4c54' : '#6a5c4c', wallLit:dawn ? 'rgba(255,200,150,.42)' : 'rgba(255,226,180,.22)', tower:dawn ? '#40363e' : '#4a4036'}, {thrall: W*.62, gate: W*.3});
    x.fillStyle = dawn ? vgrad(x, hz - 90*s, hz, [[0, 'rgba(220,170,170,.0)'], [.6, 'rgba(220,170,160,.14)'], [1, 'rgba(240,200,170,.26)']]) : vgrad(x, hz - 90*s, hz, [[0, 'rgba(180,150,116,.0)'], [.6, 'rgba(180,150,116,.16)'], [1, 'rgba(200,170,130,.3)']]); x.fillRect(0, hz - 90*s, W, 90*s);

    x.fillStyle = dawn ? vgrad(x, hz, H, [[0, '#8a6e60'], [.3, '#5a4840'], [1, '#221a18']]) : vgrad(x, hz, H, [[0, '#7a6a54'], [.3, '#5e5040'], [1, '#2a2218']]); x.fillRect(0, hz, W, H - hz);
    if (dawn) { for (let i=0;i<26;i++){ const k = Math.pow(hash(i, 101), 1.2), tx = W*(.06 + hash(i, 102)*.9), ty = hz + 5 + k*H*.16, ts = (.7 + k*1.6)*s; if (Math.abs(tx - W*.47) < 26*s) continue;
        x.fillStyle = hash(i, 103) > .35 ? '#7a7270' : '#5e5654'; if (hash(i, 104) > .3) { x.beginPath(); x.moveTo(tx - 5*ts, ty); x.lineTo(tx, ty - 5*ts); x.lineTo(tx + 5*ts, ty); x.fill(); x.fillStyle = 'rgba(30,20,24,.45)'; x.beginPath(); x.moveTo(tx, ty - 5*ts); x.lineTo(tx + 5*ts, ty); x.lineTo(tx + 1*ts, ty); x.fill(); x.fillStyle = 'rgba(255,200,160,.35)'; x.beginPath(); x.moveTo(tx, ty - 5*ts); x.lineTo(tx - 5*ts, ty); x.lineTo(tx - 3.6*ts, ty); x.fill(); }
          else { x.beginPath(); x.moveTo(tx - 6*ts, ty); x.quadraticCurveTo(tx - 1*ts, ty - 2.4*ts, tx + 5*ts, ty - .6*ts); x.lineTo(tx + 6*ts, ty); x.fill(); }
          x.fillStyle = 'rgba(16,10,12,.35)'; x.beginPath(); x.moveTo(tx + 5*ts, ty); x.lineTo(tx + 16*ts, ty + 1.2*ts); x.lineTo(tx + 1*ts, ty + .6*ts); x.fill(); }
      for (let i=0;i<10;i++){ const cx = W*(.08 + hash(i, 105)*.84), cy = hz + 8 + hash(i, 106)*H*.18; ell(x, cx, cy, (5 + hash(i, 107)*4)*s, (1.4 + hash(i, 107))*s, 'rgba(20,14,14,.5)'); ell(x, cx, cy, (2.4 + hash(i, 107)*2)*s, (.7 + hash(i, 107)*.5)*s, 'rgba(120,110,108,.45)'); } }
    for (let i=0;i<6;i++){ const y = hz + H*(.04 + i*.06), w = W*(.3 + hash(i, 61)*.5); x.fillStyle = 'rgba(30,22,14,.35)'; x.fillRect(hash(i, 62)*W - w*.3, y, w, 1.4 + i*.5); x.fillStyle = 'rgba(220,190,150,.12)'; x.fillRect(hash(i, 62)*W - w*.3, y - 1, w, 1); }
    for (let i=0;i<5;i++){ const lx = W*(.08 + i*.2 + hash(i, 63)*.06); x.strokeStyle = 'rgba(40,30,20,.7)'; x.lineWidth = 1; x.beginPath(); x.moveTo(lx, hz + 2); x.lineTo(lx + 5*s, hz - 15*s); x.moveTo(lx + 3*s, hz + 2); x.lineTo(lx + 8*s, hz - 15*s); x.stroke(); }
    { const sx = W*.47, sy = hz + H*.08; x.fillStyle = '#1e1610'; poly(x, [[sx - 10*s, sy], [sx - 6*s, sy - 44*s], [sx + 9*s, sy - 38*s], [sx + 13*s, sy]], '#1e1610'); x.strokeStyle = '#1e1610'; x.lineWidth = 1.4; for (let j=0;j<4;j++){ x.beginPath(); x.moveTo(sx + 9*s - j*2, sy - 38*s + j*9*s); x.lineTo(sx + 22*s - j*2, sy - 30*s + j*9*s); x.stroke(); } }
    for (let i=0;i<160;i++){ const d = Math.pow(hash(i, 71), .8), y = hz + 4 + d*(H - hz)*.9, px = hash(i, 72)*W; x.fillStyle = `rgba(30,22,16,${.25 + d*.3})`; x.fillRect(px, y, 1 + d*3, .8 + d*1.2); }

    x.fillStyle = '#1a140e'; x.beginPath(); x.moveTo(0, H); x.lineTo(0, H*.9); x.quadraticCurveTo(W*.4, H*.86, W, H*.9); x.lineTo(W, H); x.fill();
    for (let i=0;i<14;i++){ const px = W*(.02 + i*.072 + hash(i, 81)*.02), py = H*(.89 - Math.sin(i)*.005), a = (hash(i, 82) - .5)*.9; x.strokeStyle = '#120c08'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(px, py + 6); x.lineTo(px + Math.sin(a)*18, py - Math.cos(a)*18); x.stroke(); }
    if (dawn) { x.fillStyle = 'rgba(255,190,140,.16)'; x.beginPath(); x.moveTo(0, H*.9); x.quadraticCurveTo(W*.4, H*.86, W, H*.9); x.lineTo(W, H*.905); x.quadraticCurveTo(W*.4, H*.868, 0, H*.908); x.fill();
      for (let i=0;i<7;i++){ const sx = W*(.36 + i*.09), sy = H*(.885 - Math.sin(i*.7)*.004); x.fillStyle = '#100a08'; x.fillRect(sx, sy - 22*s, 1.2*s, 22*s); x.fillStyle = i%3 === 1 ? '#6a2a22' : i%3 === 2 ? '#2a2830' : '#3a3a42'; x.fillRect(sx + 1.2*s, sy - 22*s, 6*s, 3.6*s); } }
    vign(x, W, H, .45, .5); }), 0, 0, W, H);

  const cityFires = [[.18, .66], [.4, .7], [.55, .62], [.74, .68], [.9, .64]];
  cityFires.forEach(([fx, fh], i) => { const sx = W*fx, sy = hz - 24*s - hash(i, 3)*10*s; glow(ctx, sx, sy, 16*s, '#ff7a30', (.35 + Math.sin(t*mo/(160 + i*30) + i)*.08)*(dawn ? .7 : 1)); b3c3Smoke(ctx, sx, sy, s*(.8 + hash(i, 9)*.5), t, mo, i, dawn ? '#3a2a30' : '#1e1a18', .5, .9); if (dawn) b3c3Smoke(ctx, sx - 3*s, sy, s*(.7 + hash(i, 9)*.4), t, mo, i, '#ffb090', .14, .9); });
  for (let i=0;i<9;i++){ const a = t*mo/(2600 + i*170) + i*.7, cx = W*(.36 + hash(i, 91)*.3) + Math.cos(a)*30*s, cy = hz - 60*s - hash(i, 92)*30*s + Math.sin(a*1.3)*10*s, f = Math.sin(t*mo/120 + i)*1.4; ctx.strokeStyle = 'rgba(16,12,10,.8)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - 3, cy + f); ctx.lineTo(cx, cy); ctx.lineTo(cx + 3, cy + f); ctx.stroke(); }
  { const sq = sceneSquad(); ctx.save(); ctx.filter = dawn ? 'brightness(.42) saturate(.55)' : 'brightness(.3) saturate(.5)'; squadLine(sq, 1, (id, i) => drawFigure(ctx, id, W*.05 + i*Math.min(22, W*.34/Math.max(1, sq.length)), H*.905 - 19 - (i%2)*1.5, 1.45, t, {phase:i, dir:1})); ctx.restore(); }
  vign(ctx, W, H, .25, .5); }; }
SCENEX.b3_c3_walls = b3c3Walls(false);
SCENEX.b3_c3_walls_dawn = b3c3Walls(true);



function b3c3Dragon(x, cx, cy, sx, sy, beat, t, mo){
  const P = (px, py) => { const k = 1 + py*.3; return [cx + px*sx*k, cy + py*sy]; };
  const Q = p => P(p[0], p[1]), INK = '#050507';
  const wing = d => { const b = beat, sh = [d*.06, -.02], ec = [d*.2, -.2 + b*.04], el = [d*.35, -.22 + b*.08], wr = [d*.6, -.1 + b*.17],
      tips = [[d*1.04, -.24 + b*.32], [d*1.0, .16 + b*.27], [d*.84, .44 + b*.19], [d*.58, .55 + b*.11]], hip = [d*.09, .36];
    const edge = () => { x.beginPath(); x.moveTo(...Q(sh)); x.quadraticCurveTo(...Q(ec), ...Q(el)); x.lineTo(...Q(wr)); x.lineTo(...Q(tips[0])); let prev = tips[0];
      [...tips.slice(1), hip].forEach(tp => { const m = [(prev[0] + tp[0])/2, (prev[1] + tp[1])/2], c = [m[0] + (wr[0] - m[0])*.34, m[1] + (wr[1] - m[1])*.34]; x.quadraticCurveTo(...Q(c), ...Q(tp)); prev = tp; }); x.closePath(); };
    edge(); const [wx, wy] = Q(wr), g = x.createRadialGradient(wx, wy, 0, wx, wy, sx*.6); g.addColorStop(0, 'rgba(6,6,9,.99)'); g.addColorStop(.55, 'rgba(12,11,15,.97)'); g.addColorStop(.85, 'rgba(34,28,32,.9)'); g.addColorStop(1, 'rgba(70,56,52,.8)'); x.fillStyle = g; x.fill();
    x.save(); edge(); x.clip(); tips.slice(1).forEach((tp, i) => { const [ax, ay] = Q(wr), [bx, by] = Q(tp), [ox, oy] = Q(tips[i]); x.fillStyle = 'rgba(90,70,60,.08)'; x.beginPath(); x.moveTo(ax, ay); x.lineTo(ox, oy); x.lineTo(bx, by); x.fill(); }); x.restore();
    x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = INK; x.lineWidth = Math.max(2.4, sx*.03); x.beginPath(); x.moveTo(...Q(sh)); x.quadraticCurveTo(...Q(ec), ...Q(el)); x.lineTo(...Q(wr)); x.stroke();
    x.lineWidth = Math.max(1.6, sx*.016); x.beginPath(); x.moveTo(...Q(wr)); x.lineTo(...Q(tips[0])); x.stroke();
    x.lineWidth = Math.max(1, sx*.009); tips.slice(1).forEach(tp => { const m = [(wr[0] + tp[0])/2 + d*.03, (wr[1] + tp[1])/2 - .03]; x.beginPath(); x.moveTo(...Q(wr)); x.quadraticCurveTo(...Q(m), ...Q(tp)); x.stroke(); });
    x.strokeStyle = 'rgba(200,180,170,.2)'; x.lineWidth = Math.max(.7, sx*.004); x.beginPath(); x.moveTo(...Q([sh[0], sh[1] - .018])); x.quadraticCurveTo(...Q([ec[0], ec[1] - .018]), ...Q([el[0], el[1] - .018])); x.lineTo(...Q([wr[0], wr[1] - .018])); x.lineTo(...Q([tips[0][0], tips[0][1] - .01])); x.stroke();
    [tips[0]].forEach(tp => { const [tx, ty] = Q(tp); x.strokeStyle = INK; x.lineWidth = Math.max(1, sx*.006); x.beginPath(); x.moveTo(tx, ty); x.lineTo(tx + d*sx*.025, ty - sy*.03); x.stroke(); });
    const [kx, ky] = Q(wr); ell(x, kx, ky, sx*.016, sx*.012, INK); x.lineCap = 'butt'; x.lineJoin = 'miter'; };
  wing(-1); wing(1);

  const sway = Math.sin(t*mo/2600)*.04, N = 48, C = u => { const y = lerp(-.46, .9, u), tk = Math.max(0, (u - .58)/.42); return [Math.sin(u*2.2)*.006 + tk*tk*(.15 + sway) + Math.sin(tk*5 + t*mo/2600)*.02*tk, y]; },
    Wd = u => u < .08 ? .022 : u < .3 ? lerp(.022, .03, (u - .08)/.22) : u < .4 ? lerp(.03, .068, (u - .3)/.1) : u < .52 ? .068 - (u - .4)*.05 : u < .62 ? lerp(.07, .045, (u - .52)/.1) : lerp(.045, .002, Math.pow((u - .62)/.38, .8));
  const L = [], R = []; for (let i=0;i<=N;i++){ const u = i/N, [a, y] = C(u), [a2, y2] = C(Math.min(1, u + .01)), [a0, y0] = C(Math.max(0, u - .01)), dx = a2 - a0, dy = y2 - y0, l = Math.hypot(dx, dy*sy/sx) || 1, nx = -dy*sy/sx/l, w = Wd(u); L.push(Q([a + nx*w, y + dx/l*w*sx/sy])); R.push(Q([a - nx*w, y - dx/l*w*sx/sy])); }
  x.beginPath(); L.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); for (let i=R.length - 1;i>=0;i--) x.lineTo(...R[i]); x.closePath(); x.fillStyle = INK; x.fill();
  { const [bx, by] = Q([0, .1]), g = x.createRadialGradient(bx - sx*.02, by, 0, bx, by, sx*.12); g.addColorStop(0, 'rgba(90,70,60,.22)'); g.addColorStop(1, 'rgba(90,70,60,0)'); x.fillStyle = g; x.fill(); }
  for (let i=0;i<13;i++){ const u = .33 + i*.022, [a, y] = C(u), w = Wd(u)*.8, [lx, ly] = Q([a - w, y]), [rx, ry] = Q([a + w, y]); x.strokeStyle = 'rgba(150,130,130,.13)'; x.lineWidth = .8; x.beginPath(); x.moveTo(lx, ly); x.quadraticCurveTo((lx + rx)/2, (ly + ry)/2 + sy*.012, rx, ry); x.stroke(); }
  for (let i=0;i<10;i++){ const u = .66 + i*.03, [a, y] = C(u), [px, py] = Q([a, y]); x.fillStyle = INK; x.beginPath(); x.moveTo(px - sx*.006, py); x.lineTo(px + sx*.016*(i%2 ? 1 : -1), py + sy*.006); x.lineTo(px + sx*.006, py + sy*.012); x.fill(); }
  { const [a, y] = C(1), [tx, ty] = Q([a, y]); x.fillStyle = INK; x.beginPath(); x.moveTo(tx, ty); x.lineTo(tx + sx*.03, ty - sy*.03); x.lineTo(tx + sx*.012, ty + sy*.03); x.closePath(); x.fill(); }

  { const [hx, hy] = Q([0, -.47]); x.fillStyle = INK; x.beginPath(); x.moveTo(hx - sx*.026, hy + sy*.02); x.quadraticCurveTo(hx - sx*.02, hy - sy*.06, hx, hy - sy*.1); x.quadraticCurveTo(hx + sx*.02, hy - sy*.06, hx + sx*.026, hy + sy*.02); x.closePath(); x.fill();
    x.strokeStyle = INK; x.lineWidth = Math.max(1.2, sx*.008); x.lineCap = 'round'; x.beginPath(); x.moveTo(hx - sx*.016, hy - sy*.01); x.quadraticCurveTo(hx - sx*.032, hy + sy*.01, hx - sx*.034, hy + sy*.07); x.moveTo(hx + sx*.016, hy - sy*.01); x.quadraticCurveTo(hx + sx*.032, hy + sy*.01, hx + sx*.034, hy + sy*.07); x.stroke(); }

  [-1, 1].forEach(d => { const [ax, ay] = Q([d*.05, .3]), [kx, ky] = Q([d*.12, .34]), [bx, by] = Q([d*.11, .43]); x.strokeStyle = INK; x.lineWidth = Math.max(2.4, sx*.026); x.beginPath(); x.moveTo(ax, ay); x.lineTo(kx, ky); x.lineWidth = Math.max(1.6, sx*.014); x.lineTo(bx, by); x.stroke();
    x.lineWidth = Math.max(.8, sx*.005); for (let k=-1;k<=1;k++){ x.beginPath(); x.moveTo(bx, by); x.quadraticCurveTo(bx + k*sx*.012, by + sy*.03, bx + k*sx*.016 + d*sx*.006, by + sy*.05); x.stroke(); }
    const [fx, fy] = Q([d*.07, .02]), [gx, gy] = Q([d*.11, .08]), [hx2, hy2] = Q([d*.08, .13]); x.lineWidth = Math.max(1.6, sx*.014); x.beginPath(); x.moveTo(fx, fy); x.lineTo(gx, gy); x.lineTo(hx2, hy2); x.stroke(); x.lineCap = 'butt'; }); }

SCENEX.b3_c3_dragon = (cv, t) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.82, fh = H - hz;
  const sx = Math.max(H*1.3, W*.56), sy = H*.56, cx = W*.5 + Math.sin(t*mo/9000)*W*.012, cy = H*.33 + Math.sin(t*mo/5200)*2, beat = Math.sin(t*mo/1700);
  const mass = (a) => .55 + .45*(.5 + .5*Math.sin(a*3 + 1.3))*(.6 + .4*Math.sin(a*7 + .4));
  ctx.drawImage(sceneLayer('b3c3:dragon', W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, hz, [[0, '#2e3038'], [.3, '#5a5862'], [.68, '#a09284'], [1, '#d4b896']]); x.fillRect(0, 0, W, hz + 2);
    for (let i=0;i<7;i++) cloud(x, W*hash(i, 3), H*(.04 + hash(i, 4)*.42), W*(.34 + hash(i, 5)*.3), 18, i%2 ? '#e8dccc' : '#3a3842', .13);
    glow(x, W*.5, H*.55, W*.6, '#f0d8b4', .16);
    for (let i=0;i<3;i++){ const sx0 = W*(.08 + i*.06), g = x.createLinearGradient(0, hz, 0, H*.1); g.addColorStop(0, 'rgba(40,34,32,.5)'); g.addColorStop(1, 'rgba(40,34,32,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(sx0 - 3, hz); x.quadraticCurveTo(sx0 + 10, H*.5, sx0 + 60 + i*20, H*.1); x.lineTo(sx0 + 100 + i*20, H*.1); x.quadraticCurveTo(sx0 + 20, H*.5, sx0 + 5, hz); x.fill(); }
    x.fillStyle = '#6a5e58'; x.beginPath(); x.moveTo(0, hz); for (let px=0;px<=W;px+=10) x.lineTo(px, hz - 3 - Math.sin(px*.013)*2.4 - hash(Math.round(px), 2)*1.6); x.lineTo(W, hz + 2); x.lineTo(0, hz + 2); x.fill();
    b3c3Skyline(x, W*.22, hz - 1, .3, 5, {mass:['#5a504a', '#605650'], dome:[['#6a6056', '#5a504a']], wall:'#585048', wallLit:'#6a6058'}, {light:.2});

    x.fillStyle = vgrad(x, hz, H, [[0, '#8a7a64'], [1, '#463a2c']]); x.fillRect(0, hz, W, fh);
    glow(x, W*.48, hz + fh*.45, W*.36, '#2a221c', .55);
    for (let i=0;i<1400;i++){ const a = hash(i, 12)*6.283, r = Math.pow(hash(i, 11), .55)*mass(a)*(hash(i, 13) > .9 ? 1.5 : 1), px = W*.46 + Math.cos(a)*r*W*.3, py = hz + 2 + (.5 + .5*Math.sin(a))*r*fh*.85 + fh*.06; if (py > H - 1 || py < hz + 1 || px < 0 || px > W) continue; const d = (py - hz)/fh; x.fillStyle = `rgba(14,10,8,${.45 + (1 - Math.min(1, r))*.45})`; x.fillRect(px, py - 1 - d*1.6, .8 + d*.7, 1 + d*1.6); }
    for (let i=0;i<3;i++){ const bx = W*(.83 + i*.04), by = hz + fh*(.25 + i*.24); x.fillStyle = 'rgba(14,12,10,.85)'; x.fillRect(bx, by - 2, W*.14, 2.4 + i*.6); for (let j=0;j<10;j++) x.fillRect(bx + j*W*.014, by - 6 - i, .6, 4 + i); }
    vign(x, W, H, .4, .45); }), 0, 0, W, H);

  ctx.save(); ctx.globalCompositeOperation = 'multiply';
  for (let j=0;j<12;j++){ const k = j/11, y = lerp(cy + sy*.3, hz + fh*.4, k); glow(ctx, cx + (j%2 ? 1 : -1)*sx*.01, y, sx*(.07 + k*.16), '#46444c', .26); }
  for (let i=0;i<18;i++){ const k = ((t*mo/3400 + hash(i, 41)) % 1), px = cx + (hash(i, 42) - .5)*sx*.3*(.3 + k), py = lerp(cy + sy*.3, hz + fh*.3, k); glow(ctx, px, py, sx*(.02 + k*.05), '#3a3840', .5*Math.sin(k*Math.PI)); }
  ctx.restore();

  for (let i=0;i<60;i++){ const a = hash(i, 51)*6.283, k = ((t*mo/16000 + hash(i, 52)) % 1), r = mass(a)*(.8 + k*.9), px = W*.46 + Math.cos(a)*r*W*.3, py = hz + 2 + (.5 + .5*Math.sin(a))*r*fh*.85 + fh*.06; if (py > H - 1 || py < hz + 1) continue; const d = (py - hz)/fh, step = Math.sin(t*mo/90 + i)*.4; ctx.fillStyle = `rgba(14,10,8,${.9*Math.min(1, (1 - k)*3)})`; ctx.fillRect(px, py - 1.4 - d*1.6, .9 + d*.6, 1.4 + d*1.6 + step); }
  b3c3Dragon(ctx, cx, cy, sx, sy, beat, t, mo);
  for (let i=0;i<3;i++){ const k = ((t*mo/40000 + i/3) % 1); cloud(ctx, W*(1.2 - k*1.4), H*(.46 + i*.08), W*.3, 12, '#d8ccbc', .1); }
  vign(ctx, W, H, .3, .4); };

 
SCENEX.b3_c3_thrall = (cv, t) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, base = H*.8, s = Math.max(.8, Math.min(1.3, W/650)), tx = W*.55, tw = Math.min(W*.62, 300*s), th = H*.38;
  ctx.drawImage(sceneLayer('b3c3:thrall', W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, base, [[0, '#14141e'], [.35, '#3a2a34'], [.7, '#8a4a34'], [1, '#c87a44']]); x.fillRect(0, 0, W, base + 2);
    x.fillStyle = 'rgba(230,220,240,.5)'; for (let i=0;i<30;i++){ const y = Math.pow(hash(i, 3), 1.8)*H*.3; x.fillRect(hash(i, 2)*W, y, 1, 1); }
    for (let i=0;i<4;i++) cloud(x, W*(.1 + i*.28), H*(.18 + hash(i, 4)*.14), W*.36, 7, '#1a1416', .22);
    b3c3Skyline(x, W, base - 4, s*.72, 13, {mass:['#2a1e20', '#24191a'], dome:[['#3e2c28', '#2a1e1c'], ['#2e3432', '#1e2422']], wall:'#2a1e1e', wallLit:'#3a2a26'}, {windows:true, light:.3});

    const L = tx - tw/2, R = tx + tw/2, top = base - th;
    x.fillStyle = '#16100f'; x.fillRect(L, top, tw, th + 2);
    [[L - 8*s, 22*s, 30*s], [R - 14*s, 22*s, 30*s], [L + tw*.3, 18*s, 16*s], [R - tw*.3 - 18*s, 18*s, 16*s]].forEach(([px, w, extra]) => { x.fillStyle = '#130e0d'; x.fillRect(px, top - extra, w, th + extra + 2); for (let j=0;j<w/(4*s) - 1;j++) x.fillRect(px + j*4*s, top - extra - 3*s, 2.4*s, 3*s); x.fillStyle = 'rgba(200,110,60,.14)'; x.fillRect(px, top - extra, 2*s, th + extra); });
    x.fillStyle = '#16100f'; x.beginPath(); x.ellipse(tx, top, tw*.26, th*.5, 0, Math.PI, 0); x.fill(); x.fillRect(tx - tw*.27, top - 6*s, tw*.54, 8*s);
    { const g = x.createLinearGradient(tx - tw*.26, 0, tx + tw*.26, 0); g.addColorStop(0, 'rgba(220,120,60,.3)'); g.addColorStop(.5, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.ellipse(tx, top, tw*.26, th*.5, 0, Math.PI, 0); x.fill();
      x.strokeStyle = 'rgba(220,130,80,.18)'; x.lineWidth = 1; for (let k=-3;k<=3;k++){ x.beginPath(); x.moveTo(tx + k*tw*.07, top - 6*s); x.quadraticCurveTo(tx + k*tw*.04, top - th*.36, tx, top - th*.5); x.stroke(); } }
    for (let r=0;r<2;r++) for (let i=0;i<14;i++){ const wx = L + tw*(.06 + i*.064), wy = top + th*(.2 + r*.26), k = .7 + hash(i, r + 40)*.3; glow(x, wx + s, wy + 2.5*s, 7*s, '#ff9a4a', .22*k); x.fillStyle = `rgba(255,${150 + Math.round(k*40)},80,${.55 + k*.35})`; x.fillRect(wx, wy, 2*s, 5*s); x.fillStyle = 'rgba(40,20,10,.6)'; x.fillRect(wx, wy + 2.2*s, 2*s, .6*s); }
    for (let px=L; px<R; px+=4*s) x.fillRect(px, top - 3*s, 2.4*s, 3*s);
    for (let i=1;i<8;i++){ const bx = L + tw*i/8; x.fillStyle = 'rgba(200,110,60,.09)'; x.fillRect(bx - 3*s, top, 1.4*s, th); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(bx - 1.6*s, top, 3*s, th); }
    [.42, .7].forEach(k => { x.fillStyle = 'rgba(200,110,60,.12)'; x.fillRect(L, top + th*k, tw, 1.2*s); });
    { const gw = 46*s, gh = th*.62; x.fillStyle = '#1c1412'; x.fillRect(tx - gw/2, base - gh, gw, gh); [[-1], [1]].forEach(([d]) => { const ox = tx + d*gw/2 - (d > 0 ? 9*s : 0); x.fillRect(ox, base - gh - 10*s, 9*s, gh + 10*s); for (let j=0;j<2;j++) x.fillRect(ox + j*5*s, base - gh - 13*s, 3*s, 3*s); });
      x.fillStyle = 'rgba(200,110,60,.16)'; x.fillRect(tx - gw/2, base - gh, 2*s, gh); x.fillStyle = 'rgba(0,0,0,.35)'; for (let j=0;j<3;j++) x.fillRect(tx - 12*s + j*10*s, base - gh + 6*s, 3*s, 6*s); }
    x.fillStyle = '#060404'; x.beginPath(); x.moveTo(tx - 10*s, base); x.lineTo(tx - 10*s, base - 16*s); x.arc(tx, base - 16*s, 10*s, Math.PI, 0); x.lineTo(tx + 10*s, base); x.fill();

    x.fillStyle = vgrad(x, base, H, [[0, '#3a2a24'], [1, '#120c0a']]); x.fillRect(0, base, W, H - base);
    x.strokeStyle = 'rgba(200,120,80,.1)'; x.lineWidth = 1; for (let i=1;i<6;i++){ const y = base + (H - base)*Math.pow(i/6, 1.4); x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); } for (let i=-12;i<=12;i++){ x.beginPath(); x.moveTo(tx + i*14*s, base); x.lineTo(tx + i*46*s, H); x.stroke(); }
    { const fx = W*.22, fy = base + (H - base)*.5; ell(x, fx, fy, 22*s, 6*s, '#1a1210'); ell(x, fx, fy - 2*s, 18*s, 4.4*s, '#0a0606'); x.fillStyle = '#1a1210'; x.fillRect(fx - 2*s, fy - 16*s, 4*s, 14*s); x.fillRect(fx - 7*s, fy - 18*s, 9*s, 2.4*s); }
    vign(x, W, H, .5, .5); }), 0, 0, W, H);

  const torch = (px, py, i) => { const f = .8 + (Math.sin(t*mo/(110 + i*13) + i)*.12 + Math.sin(t*mo/47 + i*3)*.08); glow(ctx, px, py, 26*s, '#ff8a3a', .45*f); glow(ctx, px, py, 6*s, '#ffe0a0', .8*f); ctx.fillStyle = '#100a08'; ctx.fillRect(px - .8*s, py, 1.6*s, 10*s); };
  [[tx - 18*s, base - 18*s], [tx + 18*s, base - 18*s], [W*.12, base + (H - base)*.3], [W*.9, base + (H - base)*.4]].forEach(([px, py], i) => torch(px, py, i));
  [-30, -24, 24, 30].forEach((dx, i) => { const gx = tx + dx*s, gy = base; ctx.fillStyle = '#0a0606'; ctx.fillRect(gx - 1.6*s, gy - 9*s, 3.2*s, 9*s); ctx.beginPath(); ctx.arc(gx, gy - 10.4*s, 1.8*s, 0, 7); ctx.fill(); ctx.fillRect(gx + 2*s, gy - 20*s, .7*s, 20*s); });
  for (let i=0;i<5;i++){ const a = .5 + .5*Math.sin(t*mo/(1800 + i*400) + i*2); ctx.fillStyle = `rgba(255,170,90,${.35 + a*.4})`; ctx.fillRect(tx - tw/2 + tw*(.1 + hash(i, 31)*.8), base - th*(.5 + hash(i, 32)*.25), 2*s, 4*s); }
  b3c3Smoke(ctx, tx + tw*.6, base - th*.7, s*.9, t, mo, 3, '#0e0a0a', .45, .8);
  vign(ctx, W, H, .3, .5); };




const B3C3_ART = {
 
  shield: ['A Capan round shield', 'a', '<ellipse cx="102" cy="78" rx="58" ry="60" fill="#140c0a" opacity=".5"/><circle cx="98" cy="74" r="58" fill="#6e221c"/><circle cx="98" cy="74" r="58" fill="none" stroke="#a88a50" stroke-width="6"/>'
    + '<circle cx="98" cy="74" r="52" fill="none" stroke="#3a120e" stroke-width="2"/><path d="M58 40 Q80 22 112 20" stroke="#e8c88a" stroke-width="2" fill="none" opacity=".55"/>'
    + '<path d="M70 92 Q70 62 98 60 Q126 62 126 92 Z" fill="#c8a24a"/><rect x="66" y="92" width="64" height="8" fill="#c8a24a"/><rect x="96" y="48" width="4" height="12" fill="#c8a24a"/><path d="M78 88 Q80 68 98 66" stroke="#f0d890" stroke-width="2" fill="none" opacity=".6"/>'
    + '<circle cx="98" cy="74" r="9" fill="#a88a50"/><circle cx="95" cy="71" r="3" fill="#e8d4a0" opacity=".7"/>'
    + '<path d="M128 40 L146 30 M60 108 L72 118 M120 112 L132 104" stroke="#1e0a08" stroke-width="2.4"/><path d="M134 50 L156 42" stroke="#6a5030" stroke-width="2"/><path d="M152 40 L162 36 L158 46 Z" fill="#c8c4b8"/>'],
 
  surcoat: ["A Grey Sword's surcoat", 'a', '<path d="M66 20 L134 20 L150 44 L138 52 L144 132 L118 128 L104 136 L92 126 L70 134 L56 132 L62 52 L50 44 Z" fill="#8a8c8e"/>'
    + '<path d="M66 20 L134 20 L150 44 L138 52 L144 132 L118 128 L104 136 L92 126 L70 134 L56 132 L62 52 L50 44 Z" fill="none" stroke="#3a3c3e" stroke-width="2"/>'
    + '<path d="M86 20 Q100 34 114 20" fill="#1a1a1c"/><path d="M100 36 L100 132" stroke="#5a5c5e" stroke-width="2"/><path d="M62 52 Q100 60 138 52" stroke="#a8aaac" stroke-width="1.5" fill="none"/>'
    + '<path d="M80 70 L90 60 L96 48 L102 58 L112 56 L122 64 L124 76 L114 84 L100 86 L88 82 Z" fill="#242426" opacity=".9"/><circle cx="110" cy="68" r="2.4" fill="#8a8c8e"/><path d="M88 78 Q80 80 78 72 M100 84 Q96 92 90 90" stroke="#e8e4da" stroke-width="2.4" fill="none"/><path d="M124 76 Q132 84 128 94" stroke="#242426" stroke-width="1.2" fill="none"/>'
    + '<path d="M70 120 L64 132 M120 126 L126 136 M132 118 L140 128" stroke="#5a5c5e" stroke-width="1.5"/><path d="M74 104 Q82 100 86 108" stroke="#4a3a34" stroke-width="3" fill="none" opacity=".5"/>'],
 
  spear: ["A Beklite's spear", 'w', '<path d="M24 138 L150 36" stroke="#7a5a36" stroke-width="5" stroke-linecap="round"/><path d="M24 138 L150 36" stroke="#a8875a" stroke-width="1.2" opacity=".6"/>'
    + '<path d="M146 40 Q158 18 182 10 Q176 34 156 48 Z" fill="#4a4c52"/><path d="M150 40 L178 14" stroke="#c8ccd4" stroke-width="1.4"/><rect x="138" y="40" width="14" height="7" rx="2" fill="#2a2a2e" transform="rotate(-39 145 43)"/>'
    + '<path d="M138 50 Q126 58 120 74 Q130 66 140 62 Z" fill="#8a8a86"/><path d="M134 54 Q124 66 126 80" stroke="#6a6a66" stroke-width="3" fill="none"/><path d="M24 138 L30 132" stroke="#2a2a2e" stroke-width="7"/>'],
 
  stripe: ["Treach's stripe", 't', '<path d="M60 44 Q120 22 180 44" stroke="#3a2a1a" stroke-width="2" fill="none"/><circle cx="120" cy="30" r="5" fill="#e0d4b8"/>'
    + '<path d="M104 34 Q120 30 136 34 L142 108 Q120 120 98 108 Z" fill="#c8862e"/><path d="M104 34 Q120 30 136 34 L142 108 Q120 120 98 108 Z" fill="none" stroke="#6a3a10" stroke-width="2"/>'
    + '<path d="M102 48 Q114 52 126 46 M108 62 Q122 68 138 60 M100 76 Q112 80 122 76 M114 90 Q126 96 140 88 M102 100 Q114 106 124 102" stroke="#140a04" stroke-width="5" stroke-linecap="round" fill="none"/>'
    + '<path d="M106 40 L104 104" stroke="#f0c070" stroke-width="1.4" opacity=".5"/><circle cx="120" cy="66" r="44" fill="none" stroke="#ffc060" stroke-width="1" opacity=".18"/>'],
};
const b3c3Card = ([label, kind, body]) => { const tk = kind === 't', w = tk ? 240 : 200, h = tk ? 130 : 150, id = tk ? 'c3-tbg' : kind === 'a' ? 'c3-abg' : 'c3-wbg';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}"><defs><radialGradient id="${id}" cx="0.5" cy="0.5" r="${tk ? .65 : .62}"><stop offset="0" stop-color="#2c3340"></stop><stop offset="1" stop-color="#0a0c10"></stop></radialGradient></defs><rect width="${w}" height="${h}" rx="3" fill="url(#${id})"></rect>\n${body}</svg>`; };
 
Object.entries({b3_c3_shield:'shield', b3_c3_surcoat:'surcoat', b3_c3_spear:'spear', b3_c3_stripe:'stripe'}).forEach(([k, d]) => { ART['item/' + k] = b3c3Card(B3C3_ART[d]); });

 


SCENEX.b3_c3_field = (cv, t) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.5, s = Math.max(.75, Math.min(1.25, W/700));
  ctx.drawImage(sceneLayer('b3c3:field', W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, hz, [[0, '#3a4048'], [.35, '#6e6c72'], [.75, '#aa9a88'], [1, '#d2bc9a']]); x.fillRect(0, 0, W, hz + 2);
    for (let i=0;i<6;i++) cloud(x, W*hash(i, 13), H*(.06 + hash(i, 14)*.3), W*(.3 + hash(i, 15)*.3), 14, i%2 ? '#e8dccc' : '#4a4650', .12);
    glow(x, W*.6, hz*.4, W*.5, '#f4e4c4', .18);
    for (let i=0;i<3;i++){ const sx0 = W*(.06 + i*.07), g = x.createLinearGradient(0, hz, 0, H*.05); g.addColorStop(0, 'rgba(40,34,32,.5)'); g.addColorStop(1, 'rgba(40,34,32,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(sx0 - 3, hz - 4); x.quadraticCurveTo(sx0 + 10, H*.3, sx0 + 50 + i*20, H*.05); x.lineTo(sx0 + 90 + i*20, H*.05); x.quadraticCurveTo(sx0 + 20, H*.3, sx0 + 5, hz - 4); x.fill(); }
    x.fillStyle = '#6a5e58'; x.beginPath(); x.moveTo(0, hz); for (let px=0;px<=W;px+=10) x.lineTo(px, hz - 3 - Math.sin(px*.013)*2.4 - hash(Math.round(px), 2)*1.6); x.lineTo(W, hz + 2); x.lineTo(0, hz + 2); x.fill();
    b3c3Skyline(x, W*.3, hz - 1, .34, 5, {mass:['#5a504a', '#605650'], dome:[['#6a6056', '#5a504a'], ['#5a6662', '#4a5652']], wall:'#585048', wallLit:'#7a6e60'}, {light:.3});

    x.fillStyle = vgrad(x, hz, H, [[0, '#8a7c64'], [.4, '#6a604a'], [1, '#2e281e']]); x.fillRect(0, hz, W, H - hz);
    for (let i=0;i<5;i++){ const y = hz + H*(.03 + i*.05), w = W*(.2 + hash(i, 21)*.4); x.fillStyle = 'rgba(30,22,14,.3)'; x.fillRect(hash(i, 22)*W - w*.3, y, w, 1 + i*.4); }
    for (let i=0;i<12;i++) ell(x, hash(i, 23)*W, hz + H*(.04 + hash(i, 24)*.2), 4 + hash(i, 25)*8, 1.4, 'rgba(20,16,12,.45)');

    for (let i=0;i<1600;i++){ const d = Math.pow(hash(i, 31), 1.4), py = hz + 2 + d*H*.24, px = W*(.42 + hash(i, 32)*.62) - d*W*.1, sc = .4 + d*1.4; if (px > W + 4) continue; const c = 30 + Math.round(hash(i, 33)*24); b3c4Folk(x, px, py, sc, `rgba(${c + 6},${c},${c - 4},${(.5 + d*.4).toFixed(2)})`, hash(i, 34) < .22 ? .3 : .9); }

    x.fillStyle = '#2a2218'; x.beginPath(); x.moveTo(0, H); x.lineTo(0, H*.84); x.quadraticCurveTo(W*.4, H*.8, W, H*.84); x.lineTo(W, H); x.fill();
    for (let i=0;i<10;i++){ const px = W*(.04 + i*.1 + hash(i, 41)*.03), py = H*(.83 - Math.sin(i)*.004), a = (hash(i, 42) - .5)*(i === 4 ? 2 : .5); x.strokeStyle = '#140e08'; x.lineWidth = 2; x.beginPath(); x.moveTo(px, py + 5); x.lineTo(px + Math.sin(a)*14, py - Math.cos(a)*14); x.stroke(); }
    ell(x, W*.5, H*.86, 7, 3, '#4a3a2a'); ell(x, W*.5, H*.857, 4, 1.6, '#6a5a44');
    for (let i=0;i<14;i++){ const fx = W*(.56 + i*.032) + hash(i, 43)*3, fy = H*(.8 + hash(i, 44)*.02), sc = 1.1 + hash(i, 45)*.2; x.fillStyle = '#1a1612'; x.fillRect(fx - 1*sc, fy - 6*sc, 2*sc, 6*sc); x.beginPath(); x.arc(fx, fy - 7*sc, 1*sc, 0, 7); x.fill(); if (hash(i, 46) > .4) x.fillRect(fx + 1.2*sc, fy - 13*sc, .5*sc, 12*sc); }
    vign(x, W, H, .4, .45); }), 0, 0, W, H);

  for (let i=0;i<9;i++){ const k = ((t*mo/(60000 + i*7000) + hash(i, 51)) % 1), px = W*(.4 + k*.5 + hash(i, 52)*.1), py = hz + H*(.04 + hash(i, 53)*.16), sc = .5 + (py - hz)/H*2.4; b2Rider(ctx, px, py, sc, 'rgba(36,26,18,.88)', 1, mo ? Math.floor(t/500 + i)%2 : i%2, false); }
  for (let i=0;i<3;i++) b3c3Smoke(ctx, W*(.08 + i*.08), hz - 10, s*.8, t, mo, i, '#2a2420', .35, .9);
  for (let i=0;i<6;i++){ const a = t*mo/(2600 + i*170) + i*.7, cx = W*(.7 + hash(i, 61)*.2) + Math.cos(a)*24*s, cy = hz - H*.12 - hash(i, 62)*H*.08 + Math.sin(a*1.3)*8*s, f = Math.sin(t*mo/120 + i)*1.4; ctx.strokeStyle = 'rgba(16,12,10,.75)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - 3, cy + f); ctx.lineTo(cx, cy); ctx.lineTo(cx + 3, cy + f); ctx.stroke(); }
  const sq = marchOrder(sceneSquad()); sq.forEach((id, i) => drawFigure(ctx, id, W*.06 + i*Math.min(30, W*.4/sq.length), H*.97 - (i%2)*3, 2.1, t, {phase:i, dir:1}));
  vign(ctx, W, H, .3, .45); };



SCENEX.b3_c3_court = (cv, t) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, base = H*.62, s = Math.max(.85, Math.min(1.3, W/420));
  ctx.drawImage(sceneLayer('b3c3:court', W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, base, [[0, '#6a7a90'], [.6, '#aab0b4'], [1, '#cfc4b0']]); x.fillRect(0, 0, W, base);
    cloud(x, W*.3, H*.12, W*.5, 10, '#3a3634', .14);

    const tx = W*.5, tw = W*.5, top = base - H*.34;
    b3c3Skyline(x, W, base - H*.2, s*.5, 41, {mass:['#9a8a74', '#a8987e'], dome:[['#b09a6a', '#8a7a58'], ['#7a948a', '#5a7066']], wall:'#a8987e', wallLit:'#c8b898'}, {light:.6});
    x.fillStyle = '#c4b49a'; x.fillRect(tx - tw*.5, top + H*.06, tw, base - top - H*.06); x.beginPath(); x.ellipse(tx, top + H*.06, tw*.2, H*.09, 0, Math.PI, 0); x.fillStyle = '#9aa898'; x.fill();
    poly(x, [[tx - tw*.54, top + H*.07], [tx, top - H*.02], [tx + tw*.54, top + H*.07]], '#d4c4a8'); poly(x, [[tx - tw*.46, top + H*.06], [tx, top + H*.005], [tx + tw*.46, top + H*.06]], '#a89878');
    for (let i=0;i<8;i++){ const cx = tx - tw*.44 + i*tw*.125; x.fillStyle = '#e2d6bc'; x.fillRect(cx - 2.4*s, top + H*.08, 4.8*s, base - top - H*.14); x.fillStyle = 'rgba(80,64,46,.35)'; x.fillRect(cx + 1*s, top + H*.08, 1.4*s, base - top - H*.14); }
    x.fillStyle = '#3a2e22'; x.fillRect(tx - tw*.36, top + H*.1, tw*.72, base - top - H*.16); for (let i=0;i<8;i++){ const cx = tx - tw*.44 + i*tw*.125; x.fillStyle = '#e2d6bc'; x.fillRect(cx - 2.4*s, top + H*.08, 4.8*s, base - top - H*.14); x.fillStyle = 'rgba(80,64,46,.35)'; x.fillRect(cx + 1*s, top + H*.08, 1.4*s, base - top - H*.14); }
    for (let i=0;i<4;i++){ x.fillStyle = i%2 ? '#cbbca0' : '#d8caae'; x.fillRect(tx - tw*(.5 + i*.04), base - H*.06 + i*H*.018, tw*(1 + i*.08), H*.02); }

    poly(x, [[0, H*.2], [W*.16, base - H*.28], [W*.16, base + H*.02], [0, H*.8]], '#b8a888'); poly(x, [[W, H*.2], [W*.84, base - H*.28], [W*.84, base + H*.02], [W, H*.8]], '#7a6a56');
    x.fillStyle = 'rgba(255,240,200,.18)'; x.fillRect(W*.16 - 1, base - H*.28, 2, H*.3);

    x.fillStyle = vgrad(x, base, H, [[0, '#c8b898'], [1, '#8a7a60']]); x.beginPath(); x.moveTo(W*.16, base + H*.02); x.lineTo(W*.84, base + H*.02); x.lineTo(W, H*.8); x.lineTo(W, H); x.lineTo(0, H); x.lineTo(0, H*.8); x.fill();
    x.strokeStyle = 'rgba(90,74,54,.25)'; x.lineWidth = 1; for (let i=1;i<6;i++){ const y = base + H*.02 + (H - base)*Math.pow(i/6, 1.4); x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); } for (let i=-8;i<=8;i++){ x.beginPath(); x.moveTo(W*.5 + i*W*.04, base + H*.02); x.lineTo(W*.5 + i*W*.14, H); x.stroke(); }
    x.fillStyle = 'rgba(40,30,30,.28)'; x.beginPath(); x.moveTo(W*.84, base + H*.02); x.lineTo(W, H*.8); x.lineTo(W, H*.92); x.lineTo(W*.66, base + H*.06); x.fill();

    for (let i=0;i<90;i++){ const side = i%2, k = hash(i, 71), px = side ? lerp(W*.82, W*.98, k) : lerp(W*.18, W*.02, k), py = lerp(base + H*.04, H*.9, k) + (hash(i, 72) - .5)*H*.03, sc = (2.4 + k*5)*s, c = 46 + Math.round(hash(i, 73)*30); b3c4Folk(x, px, py, sc, `rgb(${c + 14},${c + 4},${c - 4})`, hash(i, 74)*.7); }
    for (let i=0;i<30;i++){ const k = hash(i, 75), px = W*(.3 + hash(i, 76)*.4), py = base + H*.03 + Math.pow(k, 1.4)*H*.1, sc = (2 + k*1.6)*s, c = 56 + Math.round(hash(i, 77)*26); b3c4Folk(x, px, py, sc, `rgb(${c + 14},${c + 4},${c - 4})`, hash(i, 78)*.6); }
  }), 0, 0, W, H);

  for (let i=0;i<4;i++){ const k = ((t*mo/(26000 + i*4000) + hash(i, 81)) % 1), side = i%2, px = side ? lerp(W*.66, W*.8, k) : lerp(W*.34, W*.2, k), py = lerp(base + H*.08, H*.82, (i + 1)/5), sc = (2.2 + (py - base)/H*5)*s, sw = mo ? Math.sin(t/260 + i)*.5 : 0;
    ctx.fillStyle = '#8a8e94'; ctx.fillRect(px - 1.4*sc, py - 7*sc, 2.8*sc, 7*sc); ctx.fillStyle = '#6a6e74'; ctx.fillRect(px + .4*sc, py - 7*sc, 1*sc, 7*sc); ctx.fillStyle = '#c8a888'; ctx.beginPath(); ctx.arc(px, py - 8.2*sc, 1.2*sc, 0, 7); ctx.fill();
    ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = .7*sc; ctx.beginPath(); ctx.moveTo(px - 4*sc, py - 6.4*sc); ctx.lineTo(px + 4*sc, py - 6.4*sc); ctx.stroke(); [-1, 1].forEach(d => { ctx.fillStyle = '#4a3a28'; ctx.fillRect(px + d*4*sc - 1*sc + sw*d, py - 5.6*sc, 2*sc, 2.2*sc); }); }
  drawFigure(ctx, 'greysword', W*.72, H*.88, 1.6*s, t, {still:true, dir:-1}); b3c4Folk(ctx, W*.77, H*.89, 3*s, '#5a4a40', .3);
  for (let i=0;i<10;i++){ const k = ((t*mo/14000 + i/10) % 1); ctx.fillStyle = `rgba(255,246,220,${(.25*Math.sin(k*Math.PI)).toFixed(2)})`; ctx.fillRect(W*(.3 + hash(i, 91)*.4) + k*8, H*(.2 + hash(i, 92)*.4) - k*20, 1, 1); }
  const sq = marchOrder(sceneSquad()); sq.forEach((id, i) => drawFigure(ctx, id, W*.06 + i*Math.min(28, W*.36/sq.length), H*.97 - (i%2)*3, 2, t, {phase:i, dir:1}));
  vign(ctx, W, H, .35, .5); };



SCENEX.b3_c3_walls_night = (cv, t) => { SCENEX.b3_c3_walls(cv, t); const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.62, s = Math.max(.75, Math.min(1.25, W/700));
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = vgrad(ctx, 0, H, [[0, '#141a34'], [.55, '#3a3046'], [.7, '#4a3a44'], [1, '#2a2a3a']]); ctx.fillRect(0, 0, W, H); ctx.restore();
  for (let i=0;i<60;i++){ const y = Math.pow(hash(i, 201), 1.6)*H*.32, tw = mo ? (Math.sin(t/(800 + hash(i, 202)*900) + i) + 1)/2 : .6; ctx.fillStyle = `rgba(220,226,250,${((.2 + hash(i, 203)*.5)*(.5 + tw*.5)).toFixed(2)})`; ctx.fillRect(hash(i, 204)*W, y, .9, .9); }
  ctx.save(); ctx.globalCompositeOperation = 'lighter';
  const br = mo ? .8 + Math.sin(t/1700)*.12 + Math.sin(t/610)*.06 : .85; glow(ctx, W*.55, hz - H*.12, W*.55, '#a03a1a', .22*br); glow(ctx, W*.5, hz - H*.06, W*.3, '#ff6a2a', .14*br);
  [[.18, .66], [.4, .7], [.55, .62], [.74, .68], [.9, .64]].forEach(([fx], i) => { const f = mo ? .8 + Math.sin(t/(160 + i*30) + i)*.15 : .9; glow(ctx, W*fx, hz - 28*s, 30*s, '#ff7a30', .12*f); });
  for (let i=0;i<22;i++){ const px = W*(.04 + hash(i, 211)*.92), py = hz + H*(.06 + Math.pow(hash(i, 212), 1.2)*.18), f = mo ? .8 + Math.sin(t/(110 + i*9) + i)*.15 : .9; glow(ctx, px, py, 6*s, '#e07a30', .3*f); ctx.fillStyle = `rgba(255,190,110,${(.8*f).toFixed(2)})`; ctx.fillRect(px - .6, py - .6, 1.2, 1.1); }
  ctx.restore();
  vign(ctx, W, H, .4, .5); };
