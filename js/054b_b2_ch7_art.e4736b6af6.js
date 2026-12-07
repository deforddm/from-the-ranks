 





 
 
const b7Mail = (ctx, x0, x1, y0, y1, c) => { ctx.fillStyle = c; for (let y=y0; y<y1; y+=1.2) for (let x=x0 + ((y - y0)/1.2 % 2)*.6; x<x1; x+=1.2) ctx.fillRect(x, y, .6, .5); };
const b7Helm = (ctx, h, c, cl) => { ctx.fillStyle = h.armor(c, shade(c, -.6)); ctx.beginPath(); ctx.moveTo(-5.2, -12.2); ctx.quadraticCurveTo(-4.4, -17, 0, -18.6); ctx.quadraticCurveTo(4.4, -17, 5.2, -12.2); ctx.closePath(); ctx.fill(); ctx.fillRect(-5.6, -12.8, 11.2, 1.3);
  ctx.fillStyle = 'rgba(255,250,236,.32)'; ctx.fillRect(-3.4, -16.4, .8, 3.6); ctx.fillStyle = shade(c, -.5); ctx.fillRect(2.6, -12.2, 1, 3.6);
  if (cl) poly(ctx, [[-5.6,-12.4],[-3.2,-12.4],[-3.8,-5.4],[-7,-6.6]], cl); };
Object.assign(FIGX, {
 
  aren_guard(ctx, h, t, o){ const sk = b2Pick(o, ['#a8826a', '#94704e', '#b08c70', '#8a6448']), sur = b2Pick(o, [['#3e4c5e','#141a24'], ['#36445a','#10161e'], ['#44505e','#161c24']]);
    B2F.line(ctx, '#5a4430', 1.3, [[8.4, 12.8], [8.8, -22]], 'butt'); poly(ctx, [[8.9,-27],[7.8,-21.6],[9.9,-21.6]], '#cfc8b8'); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(8.6, -26, .4, 3.6);
    h.legs('#2a2a2e'); ctx.fillStyle = '#3a2e22'; ctx.fillRect(-4.6, 9.6, 3.6, 3.4); ctx.fillRect(1, 9.6, 3.6, 3.4);
    poly(ctx, [[-6.4,-6],[6.4,-6],[7,7.4],[-7,7.4]], h.armor('#8a8a88', '#2e2e30')); b7Mail(ctx, -6.2, 6.4, -5.6, 7.2, 'rgba(20,20,24,.45)');
    poly(ctx, [[-4.8,-6],[4.8,-6],[5.4,8.6],[-5.4,8.6]], h.armor(sur[0], sur[1])); ctx.fillStyle = '#c8b890'; ctx.fillRect(-5.4, 7.8, 10.8, .8); ctx.fillRect(-.4, -6, .8, 14.6);
    ctx.fillStyle = '#2a1e14'; ctx.fillRect(-6, 2.6, 12, 1.3); ctx.fillStyle = '#a89060'; ctx.fillRect(-.8, 2.6, 1.6, 1.3);
    h.shield('#4e5c6e', '#141a22', 5.6, -7.4, .6); ctx.strokeStyle = '#c8b890'; ctx.lineWidth = .7; ctx.beginPath(); ctx.arc(-7.4, .6, 3.6, 0, 7); ctx.stroke();
    ell(ctx, 8.4, 1.4, 1.2, 1.2, sk); B2F.line(ctx, sur[0], 2, [[5.4, -4.6], [8.2, 1]]);
    h.head(sk, 4.4, -11.2); h.look(); ctx.fillStyle = 'rgba(40,28,20,.35)'; ctx.fillRect(-2.6, -8.6, 6.6, 1.6);
    b7Helm(ctx, h, '#6a6a6c', '#d8ccb0'); },



  blistig(ctx, h, t, o){ ctx.save(); B2F.grow(ctx, 1.1, 1.06); const sk = '#a07c62';
    poly(ctx, [[-6.6,-6.6],[6,-6.6],[7.4,12.4],[-8.6,12.6]], h.armor('#2a2a30', '#0c0c10'));
    h.legs('#26262a'); ctx.fillStyle = '#2e241a'; ctx.fillRect(-4.6, 8.8, 3.6, 4.2); ctx.fillRect(1, 8.8, 3.6, 4.2); ctx.fillStyle = 'rgba(255,236,200,.18)'; ctx.fillRect(-4.6, 8.8, 1, 4.2);
    poly(ctx, [[-6.8,-6.2],[6.8,-6.2],[7.2,7.6],[-7.2,7.6]], h.armor('#8c8c8a', '#2a2a2c')); b7Mail(ctx, -6.6, 6.8, -5.8, 7.4, 'rgba(20,20,24,.42)');
    poly(ctx, [[-5.2,-6.2],[5.2,-6.2],[5.8,8.6],[-5.8,8.6]], h.armor('#3a4a5e', '#0e141c')); ctx.fillStyle = '#c8b890'; ctx.fillRect(-5.8, 7.8, 11.6, .8); ctx.fillRect(-.4, -6.2, .8, 14.6);
    ctx.fillStyle = '#c9a44a'; poly(ctx, [[-5.2,-6.2],[-2.2,-6.2],[-3,-3.4],[-5.6,-3.6]], '#c9a44a'); ctx.fillStyle = 'rgba(80,60,20,.6)'; ctx.fillRect(-4.6, -5.2, 1.8, .4);
    ctx.fillStyle = '#20160e'; ctx.fillRect(-7, 2.2, 14, 2); ctx.fillStyle = '#b89a58'; ell(ctx, 0, 3.2, 1.3, 1, '#b89a58');
    ctx.fillStyle = '#1e1610'; ctx.fillRect(-8.4, 2.6, 1.8, 8); ctx.fillStyle = '#8a7a5a'; ctx.fillRect(-8.8, 2, 2.6, 1);
    B2F.line(ctx, '#3a4a5e', 2.4, [[-5.4, -4.4], [-2, 1], [4.4, -.2]]); B2F.line(ctx, '#34445a', 2.4, [[5.6, -4.4], [6.8, 0], [-1.6, .4]]); ell(ctx, 4.8, -.4, 1.4, 1.2, sk); ell(ctx, -2, .6, 1.4, 1.2, shade(sk, -.15));
    h.head(sk, 4.8, -11.2); ctx.fillStyle = shade(sk, -.18); poly(ctx, [[-3.8,-9],[4.8,-9],[4.4,-6.4],[1.6,-5.4],[-2.4,-6]], ctx.fillStyle);
    ctx.fillStyle = 'rgba(60,48,40,.5)'; ctx.fillRect(-3, -8.2, 7.4, 2.4);
    ctx.fillStyle = 'rgba(24,14,10,.88)'; ctx.fillRect(-.6, -11.6, 1.3, .9); ctx.fillRect(2.4, -11.6, 1.3, .9); ctx.fillStyle = '#4a3a2e'; ctx.fillRect(-1.2, -12.8, 2.4, .7); ctx.fillRect(1.8, -12.6, 2.4, .7);
    ctx.fillStyle = '#4a2a20'; ctx.fillRect(.6, -7.6, 3, .6); ctx.fillRect(.4, -7.4, .5, .9); ctx.fillRect(3.4, -7.4, .5, .9);
    ctx.fillStyle = '#4a4440'; ctx.beginPath(); ctx.arc(0, -12.6, 5, Math.PI*1.04, Math.PI*1.96); ctx.fill(); ctx.fillRect(-5, -13, 1.6, 3); ctx.fillStyle = 'rgba(200,196,186,.5)'; ctx.fillRect(-4.6, -13.6, 1.4, 3.4); ctx.fillRect(-1, -16.6, 3, .6);
    ctx.restore(); },



  keneb(ctx, h, t, o){ ctx.save(); B2F.grow(ctx, .96, 1.04); const sk = '#b08c70', sw = o.still ? 0 : Math.sin(t/700 + (o.phase||0));
    poly(ctx, [[-6.2,-6.4],[5.4,-6.4],[6.4,11.6 + sw*.3],[-8.4 - sw*.4,12]], h.armor('#5e5a52', '#1e1c1a')); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(-8, 10.6, 14, 1.4);
    h.legs('#2e2a24'); ctx.fillStyle = '#3a2e22'; ctx.fillRect(-4.6, 9.2, 3.6, 3.8); ctx.fillRect(1, 9.2, 3.6, 3.8);
    h.torso('#7a4a2e', '#2a160c', 6); ctx.fillStyle = 'rgba(0,0,0,.25)'; for (let i=0;i<4;i++) ctx.fillRect(-5.2, -3.6 + i*2.4, 10.4, .4);
    ctx.fillStyle = '#c9a44a'; ctx.fillRect(3, -5.6, 2, 1.2); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(3.4, -5.2, 1.2, .4);
    ctx.fillStyle = '#2a1c12'; ctx.fillRect(-6, 3, 12, 1.2); B2F.line(ctx, '#2a1c12', 1, [[-5.4, -6], [5, 3]]);
    ctx.fillStyle = '#1e1610'; ctx.fillRect(5.4, 2.4, 1.6, 8.6); ctx.fillStyle = '#8a7a5a'; ctx.fillRect(4.8, 1.6, 2.8, .9); B2F.line(ctx, '#7a4a2e', 2, [[5, -4.6], [6.6, .8]]); ell(ctx, 6.4, 1.4, 1.2, 1.2, sk);
    ctx.fillStyle = 'rgba(160,150,190,.22)'; ctx.fillRect(-6, 5.6, 4, .8); ctx.fillRect(1.4, -2, 3, .6);
    h.head(sk, 4.2, -11.2); ctx.fillStyle = 'rgba(80,50,36,.35)'; ctx.fillRect(-2.4, -9.6, 1.2, 2.6); ctx.fillRect(2.8, -9.6, 1.2, 2.6);
    ctx.fillStyle = 'rgba(80,56,40,.4)'; ctx.fillRect(-1, -10.6, 1.6, .5); ctx.fillRect(2, -10.6, 1.6, .5); h.look('rgba(24,14,10,.85)', -11.8);
    ctx.fillStyle = '#4a3420'; ctx.fillRect(.8, -8.2, 2.4, .5);
    ctx.fillStyle = '#5a3e26'; ctx.beginPath(); ctx.arc(0, -12.6, 4.6, Math.PI*1.02, Math.PI*1.98); ctx.fill(); ctx.fillRect(-4.6, -13, 1.8, 4); poly(ctx, [[-1.6,-16.6],[3.4,-16.2],[4.4,-13.6],[1,-15]], '#5a3e26');
    ctx.restore(); },



  squint(ctx, h, t, o){ ctx.save(); B2F.grow(ctx, .94, .96); const sk = '#a07a5e';
    ctx.strokeStyle = '#7a5430'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(9.2, -22); ctx.quadraticCurveTo(13.8, -5, 9.2, 12); ctx.stroke(); ctx.strokeStyle = 'rgba(255,220,170,.35)'; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(9.6, -20); ctx.quadraticCurveTo(13.4, -5, 9.8, 10); ctx.stroke();
    ctx.strokeStyle = 'rgba(220,210,190,.7)'; ctx.lineWidth = .45; ctx.beginPath(); ctx.moveTo(9.2, -22); ctx.lineTo(9.2, 12); ctx.stroke(); ctx.fillStyle = '#c8b088'; ctx.fillRect(11.6, -6, 1.4, 2.4);
    h.legs('#2a2a2e'); ctx.fillStyle = '#3a2e22'; ctx.fillRect(-4.6, 9.4, 3.6, 3.6); ctx.fillRect(1, 9.4, 3.6, 3.6);
    ctx.save(); ctx.translate(0, -5); ctx.rotate(.1); ctx.translate(0, 5);
    poly(ctx, [[-6,-6],[6,-6],[6.6,7.6],[-6.6,7.6]], h.armor('#4e5866', '#1a1e26')); ctx.fillStyle = 'rgba(200,190,160,.28)'; ctx.fillRect(-6, -2, 12, 4);
    ctx.fillStyle = '#c8b890'; ctx.fillRect(-6.6, 6.8, 13.2, .7); ctx.fillStyle = '#2a1e14'; ctx.fillRect(-6, 2.4, 12, 1.2);
    ctx.fillStyle = '#4a3220'; ctx.fillRect(-8.4, 1, 2.6, 8); ctx.fillStyle = '#9a9a9e'; for (let i=0;i<4;i++){ ctx.fillRect(-8.2 + i*.6, -.8 + (i%2)*.4, .5, 2.2); }
    ctx.fillStyle = '#e8e0cc'; ctx.fillRect(4, -.6, 3, .8); ctx.fillRect(4.4, .8, 2.6, .8);
    B2F.line(ctx, '#4e5866', 2, [[5, -4.6], [9.6, -5.2]]); ell(ctx, 10.6, -5.2, 1.2, 1.2, sk);
    h.head(sk, 4.2, -11.2); ctx.fillStyle = 'rgba(70,40,30,.42)'; ctx.lineWidth = .4; ctx.strokeStyle = 'rgba(70,40,30,.42)'; ctx.beginPath(); ctx.moveTo(-1.6, -14.2); ctx.lineTo(2.8, -14.4); ctx.moveTo(3.6, -10.4); ctx.lineTo(4.2, -9.6); ctx.stroke();
    ctx.fillStyle = 'rgba(24,14,10,.85)'; ctx.fillRect(-.8, -11.4, 1.2, 1); ctx.fillRect(1.8, -11.2, 1.8, .4); ctx.fillStyle = 'rgba(70,40,30,.5)'; ctx.fillRect(1.4, -12, 2.6, .5); ctx.fillRect(1.6, -10.6, 2.2, .4);
    ctx.fillStyle = 'rgba(226,222,212,.75)'; ctx.fillRect(-2.6, -8.8, 6.6, 2); ctx.fillStyle = '#5a3a2a'; ctx.fillRect(.6, -8.6, 2.4, .5);
    ctx.fillStyle = '#5a4430'; ctx.beginPath(); ctx.arc(0, -12.8, 4.7, Math.PI, 0); ctx.fill(); ctx.fillRect(-5, -13, 10, 1.1); ctx.fillStyle = 'rgba(255,230,190,.2)'; ctx.fillRect(-3.4, -16, 2.4, .6);
    ctx.fillStyle = '#d8d4c8'; ctx.fillRect(-4.6, -12, 1.2, 2.6);
    ctx.restore(); ctx.restore(); },



  pormqual(ctx, h, t, o){ ctx.save(); B2F.grow(ctx, 1.12, 1.02); const sk = '#d0a888', sw = o.still ? 0 : Math.sin(t/650 + (o.phase||0));
    poly(ctx, [[-6.4,-6.6],[6,-6.6],[7.8,12.4],[-8.8,12.6]], h.armor('#5a2a6a', '#1a0a22')); ctx.fillStyle = '#c9a44a'; ctx.fillRect(-8.8, 11.6, 16.6, .9);
    h.legs('#3a2a3a'); ctx.fillStyle = '#5a3a24'; ctx.fillRect(-4.6, 8.6, 3.6, 4.4); ctx.fillRect(1, 8.6, 3.6, 4.4); ctx.fillStyle = '#c9a44a'; ctx.fillRect(-4.6, 8.6, 3.6, .6); ctx.fillRect(1, 8.6, 3.6, .6);
    poly(ctx, [[-6.4,-6.2],[6.4,-6.2],[7.6,7.8],[-7.6,7.8]], h.armor('#e8c870', '#6a4a14')); ell(ctx, 1, 2.8, 6.6, 4.2, h.armor('#e8c870', '#7a5418'));
    b2Scales(ctx, -6, 6.6, -5.6, 8, 1.7, '#f0d488', '#8a6420'); ctx.fillStyle = 'rgba(255,250,220,.35)'; ctx.fillRect(-5.8, -5.6, 1.4, 11);
    ctx.fillStyle = '#5a2a6a'; ctx.fillRect(-7.6, 3.2, 15.2, 2); ctx.fillStyle = '#e8c870'; ctx.fillRect(-7.6, 3.2, 15.2, .5); ell(ctx, 0, 4.2, 1.6, 1.3, '#4a8ad6');
    poly(ctx, [[-7.6,-7.4],[-2.6,-7.4],[-3.4,-3.6],[-8.4,-3.2]], h.armor('#f0d488', '#7a5418')); poly(ctx, [[2.6,-7.4],[7.6,-7.4],[8.4,-3.2],[3.4,-3.6]], h.armor('#e8c870', '#6a4a14'));
    ctx.strokeStyle = '#e8e0d8'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(7.6, 4); ctx.lineTo(9.6, 12); ctx.stroke(); ctx.fillStyle = '#c9a44a'; ctx.fillRect(5.6, 2.8, 4.2, 1.1); ell(ctx, 7.6, 1.8, .9, .9, '#c8302a'); B2F.line(ctx, '#5a2a6a', 2.2, [[5.6, -4.6], [7.4, 1.6]]); ell(ctx, 7.6, 2.6, 1.4, 1.3, sk); ctx.fillStyle = '#e8c870'; ctx.fillRect(7, 2.2, 1.4, .5);
    h.head(sk, 4.9, -11.2); ell(ctx, 1.2, -7.4, 4, 1.8, shade(sk, -.06)); ell(ctx, -2.4, -9.6, 1.2, .9, 'rgba(220,120,110,.35)');
    ctx.fillStyle = 'rgba(24,14,10,.85)'; ctx.fillRect(-.6, -11.4, 1.2, .8); ctx.fillRect(2.4, -11.4, 1.2, .8); ctx.fillStyle = '#5a3a2a'; ctx.fillRect(-1, -12.6, 2, .5); ctx.fillRect(2.2, -12.8, 2, .5);
    ctx.fillStyle = '#8a4a3a'; ctx.fillRect(.6, -8.6, 2.6, .6); ctx.fillRect(3, -9, .6, .5);
    ctx.fillStyle = h.armor('#d8b04a', '#5a3a0c'); ctx.beginPath(); ctx.arc(0, -12.4, 5.3, Math.PI, 0); ctx.fill(); ctx.fillRect(-5.8, -12.8, 11.6, 1.4); ctx.fillStyle = '#5a2a6a'; ctx.fillRect(-5.8, -11.6, 11.6, .5); ctx.fillStyle = 'rgba(255,250,220,.5)'; ctx.fillRect(-3.6, -16.4, 2.4, .8); ell(ctx, 0, -17.6, 1.2, .9, '#c9a44a');
    for (let i=0;i<6;i++){ const k = i/5; B2F.line(ctx, i%2 ? '#f4f0e8' : '#dcd6cc', 1.1, [[0, -18], [-2 - k*2 + sw*.4, -22 + k*1.4], [-5.6 - k*2.6 + sw*1.1, -20 + k*3.6]]); }
    ctx.restore(); },



  reloe(ctx, h, t, o){ ctx.save(); B2F.grow(ctx, 1.06, 1.04); const sk = '#9a7656', p = o.still ? .6 : (Math.sin(t/260) + 1)/2;
    B2F.line(ctx, '#d8ccb0', 1.3, [[8.6, 12.6], [8.6, -16]], 'butt'); ctx.fillStyle = '#b87a3a'; for (let i=0;i<3;i++) ctx.fillRect(7.8, -14 + i*4, 1.6, .8); ell(ctx, 8.6, -17.4, 1.8, 1.6, '#d8ccb0'); ell(ctx, 8.2, -17.8, .5, .5, '#1a120c'); ell(ctx, 9.2, -17.8, .5, .5, '#1a120c');
    B2F.robe(ctx, h, '#7a6a4a', '#241c10', 6.6, 8.8); ctx.fillStyle = '#3e6a34'; ctx.fillRect(-8.6, 9.6, 17.2, 1.4); ctx.fillRect(-.7, -6, 1.4, 16); ctx.fillStyle = 'rgba(160,220,140,.2)'; ctx.fillRect(-.7, -6, .5, 16);
    ctx.fillStyle = '#3a2a18'; ctx.fillRect(-6.6, 1.6, 13.2, 1.6); ctx.fillStyle = '#d8ccb0'; [[-4, 3.2], [-1.6, 3.4], [2.6, 3.2]].forEach(([x, y]) => { ctx.fillRect(x, y, .8, 2.4); });
    B2F.line(ctx, '#7a6a4a', 2.2, [[5.6, -4.4], [8, -.4]]); ell(ctx, 8.4, 0, 1.3, 1.3, sk);
    B2F.line(ctx, '#6a5a3e', 2.2, [[-5.4, -4.6], [-8.4, -9.4], [-8.6, -13.6]]); ell(ctx, -8.6, -14.4, 1.5, 1.4, sk);
    ctx.globalCompositeOperation = 'lighter'; glow(ctx, -8.6, -15.4, 6 + p*2, '#9ac85a', .3 + p*.2); ctx.globalCompositeOperation = 'source-over'; for (let i=0;i<3;i++){ const k = ((t/900 + i/3) % 1); ell(ctx, -8.6 + Math.sin(t/300 + i*2)*1.2, -16 - k*6, .8 + k*1.6, .6 + k*1.2, `rgba(40,50,30,${(.5*(1 - k)).toFixed(2)})`); }
    h.head(sk, 4.8, -11.2); ctx.fillStyle = 'rgba(255,236,200,.22)'; ell(ctx, -1.6, -14, 2.2, 1.4, ctx.fillStyle);
    ctx.fillStyle = 'rgba(70,46,30,.3)'; ctx.fillRect(-1, -13.4, 4.4, .35);
    ctx.fillStyle = 'rgba(160,210,110,.9)'; ctx.fillRect(-.6, -11.6, 1.2, .9); ctx.fillRect(2.4, -11.6, 1.2, .9);
    poly(ctx, [[-3.6,-9.6],[4.8,-9.6],[4.4,-5.6],[2,-1.8],[-.6,-2.6],[-3,-6]], '#a8a49a'); ctx.strokeStyle = 'rgba(80,76,70,.6)'; ctx.lineWidth = .4; ctx.beginPath(); for (let i=0;i<3;i++){ ctx.moveTo(-1.8 + i*1.8, -9); ctx.lineTo(-.6 + i*1.2, -3); } ctx.stroke();
    ctx.fillStyle = '#7a7670'; ctx.fillRect(-4.8, -12.6, 1.6, 3);
    ctx.fillStyle = '#c08a48'; ctx.fillRect(4.2, -10.8, .9, 1.4);
    ctx.restore(); },



  temul(ctx, h, t, o){ ctx.save(); B2F.grow(ctx, .9, .92); const sk = '#8a6448', sw = o.still ? 0 : Math.sin(t/480 + (o.phase||0));
    B2F.line(ctx, '#4a3420', 1.2, [[8.6, 13], [9.8, -26]], 'butt'); poly(ctx, [[9.9,-31.6],[9.1,-25.6],[10.8,-25.6]], '#d0c8b4'); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fillRect(9.7, -30.6, .35, 4.2);
    for (let k=0;k<3;k++) B2F.line(ctx, '#0a0808', 1, [[9.8, -25 + k*.8], [11.4 + k*.6 + sw*.6, -22.6 + k], [11.8 + k*.8 + sw*1.2, -19.6 + k*1.2]]); ctx.fillStyle = '#b87a3a'; ctx.fillRect(9.2, -25.4, 1.4, .8);
    h.legs('#2e2418'); ctx.fillStyle = '#4a3a26'; ctx.fillRect(-4.5, 9, 3.4, 4); ctx.fillRect(1.1, 9, 3.4, 4); ctx.fillStyle = 'rgba(214,190,140,.5)'; for (let i=0;i<3;i++){ ctx.fillRect(-4.4 + i*1.1, 12.4, .4, 1.1); ctx.fillRect(1.2 + i*1.1, 12.4, .4, 1.1); }
    h.torso('#6a4e34', '#22160c', 5.8); ctx.fillStyle = 'rgba(230,220,200,.2)'; [[-3,-2.6],[2.4,0],[-1.4,3.2]].forEach(([x, y]) => ell(ctx, x, y, 1.2, .8, ctx.fillStyle));
    ctx.fillStyle = 'rgba(200,180,140,.5)'; for (let i=0;i<6;i++) ctx.fillRect(-4.8 + i*1.9, 6, .5, 1.8);
    ctx.fillStyle = '#2a1a0e'; ctx.fillRect(-5.6, 2.8, 11.2, 1.1); ctx.fillStyle = '#2a2018'; ctx.fillRect(-7.4, -1, 1.6, 6); ctx.fillStyle = '#b8b0a0'; ctx.fillRect(-7.2, 4.6, 1.2, 2.2);
    B2F.line(ctx, '#6a4e34', 1.9, [[5, -4.4], [8.6, -1.6]]); ell(ctx, 8.8, -1.4, 1.1, 1.1, sk);
    h.head(sk, 4.2, -11.4); h.look('rgba(20,12,8,.9)', -11.8); ctx.fillStyle = '#3a2418'; ctx.fillRect(.6, -8.4, 2.4, .5);
    ctx.fillStyle = 'rgba(30,20,20,.55)'; ctx.fillRect(-1.2, -10.2, 5, .5);
    B2F.cap(ctx, '#0e0a08', 4.5, -12.8); B2F.braids(ctx, '#120e0c', 10, -12.6); ctx.fillStyle = '#b87a3a'; ctx.fillRect(-5.5, -3.4, 1.6, .8); ctx.fillRect(3.9, -3.4, 1.6, .8);
    B2F.line(ctx, '#0a0808', .9, [[-3.6, -15.6], [-5.4, -18.6], [-7, -19.4]]);
    ctx.restore(); },



  bent(ctx, h, t, o){ ctx.save(); B2F.grow(ctx, 1.22, 1.14); const g = o.still ? 0 : Math.sin(t/260 + (o.phase||0)*2)*.5, br = o.still ? 0 : Math.sin(t/900 + (o.phase||0))*.3;
    const coat = '#3a3430', dk = '#1a1614', lt = '#6a625a', scar = 'rgba(214,200,180,.6)';
    ctx.fillStyle = dk; ctx.fillRect(-7 + g, 5.4, 2.2, 7.4); ctx.fillRect(4.6 - g, 5.4, 2.2, 7.4);
    B2F.line(ctx, coat, 2.4, [[-9, 2.6], [-11.4, 6], [-11.6, 9.4]]);
    ell(ctx, -1.2, 3.6, 9.2, 4.2 + br, h.armor(lt, dk));
    ctx.strokeStyle = 'rgba(12,10,8,.4)'; ctx.lineWidth = .6; for (let i=0;i<14;i++){ const bx = -8.6 + hash(i, 5)*15, by = .4 + hash(i, 6)*5.4, l = .8 + hash(i, 7)*1.6; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + .5, by + l); ctx.stroke(); } ell(ctx, -2, 1.2, 6, 1.4, 'rgba(10,8,6,.3)');
    ctx.strokeStyle = scar; ctx.lineWidth = .5; ctx.beginPath(); ctx.moveTo(-5.4, 2.2); ctx.quadraticCurveTo(-3.6, 2.6, -1.8, 4.6); ctx.stroke();
    poly(ctx, [[3.4,.4],[7.6,-2.6],[11,-.6],[9.6,6.4],[4.6,7.4]], h.armor(lt, coat)); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(5, 4.4, 4, 1);
    ctx.fillStyle = coat; ctx.fillRect(-5.6 - g, 5.6, 2.6, 7.2); ctx.fillRect(6 + g, 5.6, 2.6, 7.2); ctx.fillStyle = dk; ctx.fillRect(-5.6 - g, 12, 2.6, 1); ctx.fillRect(6 + g, 12, 2.6, 1); ctx.fillStyle = '#8a8076'; ctx.fillRect(6.2 + g, 11.4, 1, .6);
    ell(ctx, 10.4, -.6, 3.6, 3.1, coat); poly(ctx, [[12,-2.2],[16.2,-.8],[16,1.6],[12,2]], coat); ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(12.2, 1.2, 3.8, .6); ell(ctx, 16, -.2, 1, .8, '#0a0806');
    ctx.fillStyle = '#7a7068'; ctx.fillRect(13.6, -1.4, 2.4, .9);
    ctx.strokeStyle = scar; ctx.lineWidth = .55; ctx.beginPath(); ctx.moveTo(11.4, -3.4); ctx.lineTo(14.6, .6); ctx.stroke();
    poly(ctx, [[8.4,-2.8],[8.6,-5.2],[10.4,-3.4]], dk); poly(ctx, [[10.2,-3.2],[11,-5.6],[12.2,-3.2]], coat);
    ctx.fillStyle = '#0e0806'; ctx.fillRect(12.4, -1.8, 1.2, .9); ctx.fillStyle = 'rgba(255,220,170,.5)'; ctx.fillRect(12.7, -1.7, .4, .4);
    ctx.fillStyle = '#5a3a2a'; ctx.fillRect(4.4, -1.6, 4.6, 1); ctx.fillStyle = '#b89a58'; ctx.fillRect(6.2, -1.6, 1, 1);
    ctx.restore(); },
});
 




const b7AW = c => c === '#' || c === 't';
const b7AP = N => N ? {pave:'#25272e', paveL:'#3a3e48', paveD:'#14161c', joint:'rgba(0,0,0,.45)', dust:'14,14,18', top:'#3c404c', topL:'#555a68', face:'#1c1e26', faceL:'#2a2e38', merl:'#3a3e4a', sh:'0,0,8', lit:'150,165,210', wood:'#2a2018', woodL:'#3e3024', iron:'#4a4c56', day:0}
                     : {pave:'#968666', paveL:'#c8b896', paveD:'#7a6a50', joint:'rgba(60,44,28,.42)', dust:'200,178,136', top:'#d6c8a4', topL:'#efe4c6', face:'#8a7a5e', faceL:'#a89878', merl:'#c4b494', sh:'40,26,30', lit:'255,236,200', wood:'#5a3e24', woodL:'#7a5a36', iron:'#3a3a3e', day:1};
 
function b7Flags(ctx, x, y, T, P, bw = .75, bh = .5){ const px = x*T, py = y*T, r0 = Math.floor(y/bh) - 1, r1 = Math.ceil((y + 1)/bh);
  for (let r=r0; r<=r1; r++){ const yy = r*bh*T, off = (((r % 2) + 2) % 2)*bw*.5, c0 = Math.floor(x/bw - off/bw) - 1, c1 = Math.ceil((x + 1)/bw);
    for (let c=c0; c<=c1; c++){ const xx = (c*bw + off)*T, k = hash(c, r, 7); if (xx > px + T || xx + bw*T < px || yy > py + T || yy + bh*T < py) continue;
      ctx.fillStyle = shade(P.pave, (k - .5)*.12); ctx.fillRect(xx, yy, bw*T, bh*T);
      ctx.fillStyle = P.day ? 'rgba(255,244,220,.16)' : 'rgba(150,165,210,.06)'; ctx.fillRect(xx, yy, bw*T, Math.max(1, T*.03)); ctx.fillRect(xx, yy, Math.max(1, T*.03), bh*T);
      ctx.fillStyle = P.joint; ctx.fillRect(xx, yy + bh*T - Math.max(1, T*.025), bw*T, Math.max(1, T*.025)); ctx.fillRect(xx + bw*T - Math.max(1, T*.025), yy, Math.max(1, T*.025), bh*T);
      if (k > .82) { ctx.strokeStyle = P.joint; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(xx + bw*T*hash(c, r, 8), yy); ctx.lineTo(xx + bw*T*hash(c, r, 9), yy + bh*T*.6); ctx.lineTo(xx + bw*T*hash(c, r, 10), yy + bh*T); ctx.stroke(); }
      if (k < .12) b2Soft(ctx, xx + bw*T*.5, yy + bh*T*.5, T*.2, .5, '0,0,0', .12); } } }
function b7Aren(ctx, ch, x, y, T, N){
  const px = x*T, py = y*T, h = hash(x, y), P = b7AP(N), W = (dx, dy) => b7AW(b2Tile(x + dx, y + dy));
  const shadeIn = () => {
    if (W(0, -1)) { const g = ctx.createLinearGradient(0, py, 0, py + T*.55); g.addColorStop(0, `rgba(${P.sh},${N ? .55 : .45})`); g.addColorStop(1, `rgba(${P.sh},0)`); ctx.fillStyle = g; ctx.fillRect(px, py, T, T); }
    if (W(-1, 0)) { const g = ctx.createLinearGradient(px, 0, px + T*.4, 0); g.addColorStop(0, `rgba(${P.sh},${N ? .45 : .34})`); g.addColorStop(1, `rgba(${P.sh},0)`); ctx.fillStyle = g; ctx.fillRect(px, py, T, T); }
    if (!W(0, -1) && !W(-1, 0) && W(-1, -1)) b2Soft(ctx, px, py, T*.45, 1, P.sh, N ? .4 : .3); };
  const street = () => { b7Flags(ctx, x, y, T, P); b2Mottle(ctx, x, y, T, N ? .02 : .06, N ? .2 : .12, P.lit, 1.4);
    for (let i=0;i<4;i++){ ctx.fillStyle = N ? 'rgba(10,12,18,.5)' : 'rgba(90,70,50,.4)'; ctx.fillRect(px + hash(x, y, i + 20)*T, py + hash(y, x, i + 21)*T, Math.max(1, T*.04), Math.max(1, T*.03)); } };
  const dust = () => { street(); for (let i=0;i<3;i++) b2Soft(ctx, px + T*(.15 + hash(x, y, i + 30)*.7), py + T*(.2 + hash(y, x, i + 31)*.6), T*(.26 + hash(x, y, i + 32)*.2), .55, P.dust, N ? .22 : .55);
    ctx.strokeStyle = N ? 'rgba(120,120,110,.3)' : 'rgba(214,180,100,.75)'; ctx.lineWidth = Math.max(1, T*.015); for (let i=0;i<5;i++){ const sx = px + hash(x, y, i + 40)*T, sy = py + hash(y, x, i + 41)*T, a = hash(x, y, i + 42)*3; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + Math.cos(a)*T*.12, sy + Math.sin(a)*T*.05); ctx.stroke(); }
    if (h > .7) { ell(ctx, px + T*.7, py + T*.7, T*.05, T*.03, N ? '#1a1a20' : '#6a5a44'); ell(ctx, px + T*.3, py + T*.4, T*.04, T*.025, N ? '#1a1a20' : '#7a6a50'); } };
  const parapet = (open) => { const m = T*.16, [u, r, d, l] = open;
    const run = (horiz, x0, y0, len, lit) => { const n = 4, step = len/n; for (let i=0;i<n;i++){ const mx = horiz ? x0 + i*step : x0, my = horiz ? y0 : y0 + i*step, w = horiz ? step*.62 : m, hh = horiz ? m : step*.62;
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(mx + T*.03, my + T*.03, w, hh); ctx.fillStyle = P.merl; ctx.fillRect(mx, my, w, hh); ctx.fillStyle = lit ? (N ? 'rgba(150,165,210,.14)' : 'rgba(255,248,226,.45)') : 'rgba(0,0,0,.2)'; ctx.fillRect(mx, my, w, Math.max(1, T*.03)); }
      ctx.fillStyle = P.merl; horiz ? ctx.fillRect(x0, y0 + m*.62, len, m*.38) : ctx.fillRect(x0 + m*.62*(x0 > px + T*.5 ? 0 : 1), y0, m*.38, len); };
    if (u) run(true, px, py, T, true); if (l) run(false, px, py, T, true); if (r) run(false, px + T - m, py, T, false); if (d) run(true, px, py + T*.48, T, false); };
  const face = (fy) => {
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(px, fy - T*.03, T, T*.04);
    const g = ctx.createLinearGradient(0, fy, 0, py + T); g.addColorStop(0, P.faceL); g.addColorStop(1, P.face); ctx.fillStyle = g; ctx.fillRect(px, fy, T, py + T - fy);
    ctx.strokeStyle = N ? 'rgba(0,0,0,.5)' : 'rgba(60,44,30,.45)'; ctx.lineWidth = 1; const ch_ = (py + T - fy)/3; for (let r=0;r<3;r++){ const yy = fy + r*ch_; ctx.beginPath(); ctx.moveTo(px, yy); ctx.lineTo(px + T, yy); ctx.stroke(); for (let c=0;c<3;c++){ const xx = px + ((c + (r + x)%2*.5)/2)*T; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy + ch_); ctx.stroke(); } }
    if (hash(x, y, 3) > .4) { const sx = px + T*(.42 + hash(x, y, 4)*.16); ctx.fillStyle = '#050406'; ctx.fillRect(sx, fy + T*.08, T*.06, T*.2); ctx.fillStyle = N ? 'rgba(150,165,210,.1)' : 'rgba(255,240,210,.3)'; ctx.fillRect(sx - T*.02, fy + T*.08, T*.02, T*.2); }
    ctx.fillStyle = N ? 'rgba(30,40,40,.3)' : 'rgba(80,90,50,.3)'; for (let i=0;i<4;i++) ell(ctx, px + T*hash(x, y, i + 60), py + T*.96, T*.08, T*.03, ctx.fillStyle); };
  if (b7AW(ch) && ch === '#') {
    const op = [!W(0, -1), !W(1, 0), !W(0, 1), !W(-1, 0)], fr = op[2], top = fr ? py + T*.52 : py + T;
    ctx.save(); ctx.beginPath(); ctx.rect(px, py, T, top - py); ctx.clip(); ctx.fillStyle = P.top; ctx.fillRect(px, py, T, T); b7Flags(ctx, x, y, T, Object.assign({}, P, {pave:P.top, joint:N ? 'rgba(0,0,0,.35)' : 'rgba(90,70,44,.3)'}), 1, .5); b2Mottle(ctx, x, y, T, N ? .02 : .05, .1, P.lit, 1.2);
    { const g = ctx.createLinearGradient(px, py, px + T, py + T); g.addColorStop(0, N ? 'rgba(150,165,210,.06)' : 'rgba(255,250,230,.16)'); g.addColorStop(1, 'rgba(0,0,0,.06)'); ctx.fillStyle = g; ctx.fillRect(px, py, T, T); }  parapet([op[0], op[1], false, op[3]]); if (fr) { ctx.restore(); ctx.save(); ctx.beginPath(); ctx.rect(px, py, T, T); ctx.clip(); const m = T*.16; for (let i=0;i<4;i++){ const mx = px + i*T/4; ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(mx + T*.03, top - m + T*.03, T*.155, m); ctx.fillStyle = P.merl; ctx.fillRect(mx, top - m, T*.155, m); ctx.fillStyle = N ? 'rgba(150,165,210,.12)' : 'rgba(255,248,226,.4)'; ctx.fillRect(mx, top - m, T*.155, Math.max(1, T*.03)); } face(top); }
    ctx.restore(); return; }
  if (ch === 't') {
    const fr = !W(0, 1), cx = px + T*.5, cy = py + T*.42, r = T*.46;
    ctx.fillStyle = P.top; ctx.fillRect(px, py, T, T); b2Mottle(ctx, x, y, T, .04, .14, P.lit, 1);
    if (fr) face(py + T*.72);
    ell(ctx, cx + T*.1, cy + T*.12, r, r*.9, `rgba(${P.sh},.5)`);
    const gr = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r); gr.addColorStop(0, P.topL); gr.addColorStop(.5, P.top); gr.addColorStop(1, shade(P.top, -.35)); ell(ctx, cx, cy, r, r*.86, gr);
    for (let i=0;i<12;i++){ const a = i/12*6.283, a2 = a + .3; ctx.fillStyle = (Math.cos(a) + Math.sin(a) < 0) ? P.topL : shade(P.merl, -.25); ctx.beginPath(); ctx.moveTo(cx + Math.cos(a)*r, cy + Math.sin(a)*r*.86); ctx.lineTo(cx + Math.cos(a2)*r, cy + Math.sin(a2)*r*.86); ctx.lineTo(cx + Math.cos(a2)*r*.8, cy + Math.sin(a2)*r*.7); ctx.lineTo(cx + Math.cos(a)*r*.8, cy + Math.sin(a)*r*.7); ctx.fill(); }
    ell(ctx, cx, cy, r*.78, r*.67, shade(P.top, -.1)); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1; for (let i=0;i<6;i++){ const a = i/6*3.14; ctx.beginPath(); ctx.moveTo(cx - Math.cos(a)*r*.76, cy - Math.sin(a)*r*.64); ctx.lineTo(cx + Math.cos(a)*r*.76, cy + Math.sin(a)*r*.64); ctx.stroke(); }
    ctx.fillStyle = N ? '#0a0a10' : '#3a2e22'; ctx.fillRect(cx + T*.06, cy - T*.04, T*.14, T*.14); ctx.fillStyle = P.wood; ctx.fillRect(cx + T*.06, cy - T*.04, T*.14, T*.03);
    if (!N) { ctx.strokeStyle = '#3a2a1e'; ctx.lineWidth = Math.max(1, T*.025); ctx.beginPath(); ctx.moveTo(cx - T*.18, cy + T*.04); ctx.lineTo(cx - T*.18, cy - T*.36); ctx.stroke(); ctx.fillStyle = '#3e4c66'; poly(ctx, [[cx - T*.18, cy - T*.36],[cx + T*.02, cy - T*.3],[cx - T*.18, cy - T*.22]], '#3e4c66'); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(cx - T*.18, cy - T*.36, T*.08, T*.02); }
    return; }
  if (ch === 's') { street(); shadeIn();
    const n = 5; for (let i=0;i<n;i++){ const y0 = py + i*T/n, k = i/n; ctx.fillStyle = shade(P.top, .06 - k*.16); ctx.fillRect(px + T*.08, y0, T*.84, T/n); ctx.fillStyle = N ? 'rgba(150,165,210,.12)' : 'rgba(255,246,224,.5)'; ctx.fillRect(px + T*.08, y0, T*.84, Math.max(1, T*.025)); ctx.fillStyle = 'rgba(0,0,0,.3)'; ctx.fillRect(px + T*.08, y0 + T/n - Math.max(1, T*.05), T*.84, Math.max(1, T*.05)); if (hash(x, y, i) > .7) { ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(px + T*(.3 + hash(x, y, i + 9)*.4), y0 + T*.04, T*.1, T*.06); } }
    const sd = (dx, sx) => { if (b2Tile(x + dx, y) === 's' || W(dx, 0)) return; ctx.fillStyle = P.face; ctx.fillRect(sx, py, T*.1, T); ctx.fillStyle = dx < 0 ? (N ? 'rgba(150,165,210,.1)' : 'rgba(255,246,224,.35)') : 'rgba(0,0,0,.3)'; ctx.fillRect(sx, py, Math.max(1, T*.03), T); }; sd(-1, px); sd(1, px + T*.9); return; }
  if (ch === 'g') {
    ctx.fillStyle = shade(P.pave, -.1); ctx.fillRect(px, py, T, T); b7Flags(ctx, x, y, T, Object.assign({}, P, {pave:shade(P.pave, -.08)}), 1, .5); b2Mottle(ctx, x, y, T, .03, .2, P.lit, 1);
    const g = ctx.createLinearGradient(0, py, 0, py + T); g.addColorStop(0, `rgba(${P.sh},${N ? .6 : .5})`); g.addColorStop(.5, `rgba(${P.sh},${N ? .4 : .25})`); g.addColorStop(1, `rgba(${P.sh},${N ? .5 : .35})`); ctx.fillStyle = g; ctx.fillRect(px, py, T, T);
    ctx.strokeStyle = N ? 'rgba(0,0,0,.45)' : 'rgba(50,36,24,.45)'; ctx.lineWidth = Math.max(1.5, T*.06); [.3, .7].forEach(k => { const rx = px + T*(k + (b2Tile(x - 1, y) === 'g' ? -.2 : b2Tile(x + 1, y) === 'g' ? .2 : 0)); ctx.beginPath(); ctx.moveTo(rx, py); ctx.lineTo(rx, py + T); ctx.stroke(); });
    ctx.fillStyle = '#0a0808'; ctx.fillRect(px, py + T*.08, T, T*.05); ctx.fillStyle = N ? 'rgba(150,165,210,.08)' : 'rgba(255,240,210,.2)'; ctx.fillRect(px, py + T*.13, T, Math.max(1, T*.02));
    [[-1, px], [1, px + T]].forEach(([dx, ex]) => { if (!W(dx, 0)) return; const w = T*.13, lx = dx < 0 ? ex : ex - w; ctx.fillStyle = P.face; ctx.fillRect(dx < 0 ? ex : ex - T*.06, py, T*.06, T);
      ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.fillRect(lx + (dx < 0 ? w : -T*.04), py + T*.2, T*.04, T*.7); const lg = ctx.createLinearGradient(lx, 0, lx + w, 0); lg.addColorStop(0, P.woodL); lg.addColorStop(1, P.wood); ctx.fillStyle = lg; ctx.fillRect(lx + (dx < 0 ? T*.06 : -T*.06), py + T*.18, w, T*.74);
      ctx.fillStyle = P.iron; for (let i=0;i<3;i++) ctx.fillRect(lx + (dx < 0 ? T*.06 : -T*.06), py + T*(.24 + i*.24), w, Math.max(1, T*.035)); ctx.fillStyle = N ? 'rgba(150,165,210,.2)' : 'rgba(220,210,190,.6)'; for (let i=0;i<6;i++) ctx.fillRect(lx + (dx < 0 ? T*.08 : -T*.04) + (i%2)*w*.5, py + T*(.3 + Math.floor(i/2)*.24), Math.max(1, T*.025), Math.max(1, T*.025)); });
    return; }
  if (ch === ',') dust(); else street();
  shadeIn();
  if (ch === '=') {
    const top = py + T*.1, bot = py + T*.6; ctx.fillStyle = `rgba(${P.sh},.4)`; ctx.fillRect(px + T*.1, bot, T*.88, T*.3);
    ell(ctx, px + T*.32, py + T*.84, T*.08, T*.06, N ? '#2a2420' : '#8a5a36'); ell(ctx, px + T*.54, py + T*.86, T*.07, T*.05, N ? '#222' : '#6a4a2e'); ctx.fillStyle = N ? '#2e2a28' : '#b8a888'; ctx.fillRect(px + T*.62, py + T*.76, T*.18, T*.12);
    for (let i=0;i<5;i++){ ctx.fillStyle = N ? (i%2 ? '#1e2236' : '#3a3a40') : (i%2 ? '#34407a' : '#e0d6c0'); ctx.fillRect(px + i*T*.2, top, T*.2, bot - top); ctx.beginPath(); ctx.arc(px + T*(.1 + i*.2), bot, T*.1, 0, Math.PI); ctx.fill(); }
    ctx.fillStyle = N ? 'rgba(150,165,210,.08)' : 'rgba(255,252,236,.3)'; ctx.fillRect(px, top, T, T*.07); ctx.fillStyle = 'rgba(0,0,0,.18)'; ctx.fillRect(px, bot - T*.08, T, T*.08);
    ctx.fillStyle = P.wood; ctx.fillRect(px + T*.04, top, T*.05, T*.82); ctx.fillRect(px + T*.91, top, T*.05, T*.82);
    if (N && h > .35) { glow(ctx, px + T*.5, bot + T*.1, T*.6, '#ffa050', .3); ell(ctx, px + T*.5, bot + T*.06, T*.04, T*.05, '#ffd08a'); } }
  else if (ch === 'w') { const cx = px + T*.5, cy = py + T*.56, r = T*.3;
    ctx.fillStyle = `rgba(${P.sh},.4)`; ctx.fillRect(px + T*.14, py + T*.26, T*.8, T*.7); ctx.fillStyle = shade(P.top, -.12); ctx.fillRect(px + T*.08, py + T*.2, T*.8, T*.7); ctx.fillStyle = N ? 'rgba(150,165,210,.08)' : 'rgba(255,248,226,.3)'; ctx.fillRect(px + T*.08, py + T*.2, T*.8, Math.max(1, T*.025));
    ell(ctx, cx + T*.05, cy + T*.06, r*1.04, r*.84, `rgba(${P.sh},.5)`); const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r); g.addColorStop(0, P.topL); g.addColorStop(1, shade(P.top, -.35)); ell(ctx, cx, cy, r, r*.8, g);
    ell(ctx, cx, cy - T*.01, r*.66, r*.5, '#050608'); ell(ctx, cx - r*.15, cy - r*.12, r*.3, r*.07, N ? 'rgba(150,165,210,.22)' : 'rgba(150,190,210,.4)');
    ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 1; for (let i=0;i<8;i++){ const a = i/8*6.28; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a)*r*.68, cy + Math.sin(a)*r*.52); ctx.lineTo(cx + Math.cos(a)*r, cy + Math.sin(a)*r*.8); ctx.stroke(); }
    ctx.fillStyle = P.wood; ctx.fillRect(cx - r - T*.02, py + T*.12, T*.05, cy - py - T*.1); ctx.fillRect(cx + r - T*.03, py + T*.12, T*.05, cy - py - T*.1); ctx.fillRect(cx - r - T*.02, py + T*.1, r*2 + T*.04, T*.05); ctx.fillStyle = P.woodL; ctx.fillRect(cx - r - T*.02, py + T*.1, r*2 + T*.04, Math.max(1, T*.015)); ell(ctx, cx, py + T*.13, T*.07, T*.07, P.wood); ctx.strokeStyle = N ? '#5a5a60' : '#b8a882'; ctx.beginPath(); ctx.moveTo(cx, py + T*.17); ctx.lineTo(cx, cy - T*.02); ctx.stroke();
    ctx.fillStyle = N ? '#2a2420' : '#6a4a2e'; ctx.fillRect(cx - T*.04, cy - T*.04, T*.08, T*.07); }
  else exitArrow(ctx, ch, px, py, T);
}
TILEX.aren = (ctx, ch, x, y, T, dark) => b2Clip(ctx, x, y, T, () => b7Aren(ctx, ch, x, y, T, !!dark));

 




const b7BM = c => c === 'm', b7BR = c => c === '#';
const b7OnM = (x, y) => { const c = b2Tile(x, y); if (c === 'm') return true; if (c !== 't' && c !== 'o') return false; return [[0,-1],[1,0],[0,1],[-1,0]].filter(([dx, dy]) => b2Tile(x + dx, y + dy) === 'm').length >= 2; };
const b7BP = N => N ? {g:'#22242a', gD:'#121418', gL:'#3a3c46', tip:'rgba(150,165,210,.14)', road:'#28282e', roadL:'#3e3e48', rut:'rgba(0,0,0,.45)', turf:'#262a2a', turfL:'#3c4246', turfD:'#0e1012', rock:'#2e3036', rockL:'#4a4e5a', rockD:'#101114', lit:'150,165,210', sh:'0,0,8', shA:.4, kerb:'#3e4048', day:0}
                     : {g:'#8a7646', gD:'#5a4a2a', gL:'#d0b878', tip:'rgba(255,214,140,.6)', road:'#9a8460', roadL:'#c8b088', rut:'rgba(70,50,30,.42)', turf:'#7a7240', turfL:'#c4b470', turfD:'#3a3418', rock:'#7a7064', rockL:'#c4b496', rockD:'#2e2824', lit:'255,206,140', sh:'40,22,34', shA:.34, kerb:'#9a9282', day:1};
function b7Barrow(ctx, ch, x, y, T, N){
  const px = x*T, py = y*T, h = hash(x, y), P = b7BP(N), fill = c => { ctx.fillStyle = c; ctx.fillRect(px, py, T, T); };
  const ground = (grass) => { fill(shade(grass ? P.g : P.road, (h - .5)*.05)); b2Mottle(ctx, x, y, T, N ? .03 : .1, N ? .2 : .12, P.lit, 1.4);
    { const g = ctx.createLinearGradient(px, 0, px + T, 0), wx = x/16; g.addColorStop(0, `rgba(${P.lit},${N ? 0 : (.07*(1 - wx)).toFixed(3)})`); g.addColorStop(1, `rgba(${P.lit},${N ? 0 : (.07*(1 - wx - 1/16)).toFixed(3)})`); ctx.fillStyle = g; ctx.fillRect(px, py, T, T); }
    for (let dy=-1; dy<=1; dy++) for (let dx=-2; dx<=0; dx++){ const c = b7OnM(x + dx, y + dy) ? 'm' : b2Tile(x + dx, y + dy); if (b7BM(c) || b7BR(c)) b2Soft(ctx, (x + dx + 1.1)*T, (y + dy + .7)*T, T*(b7BM(c) ? 1.1 : 1.3), .45, P.sh, N ? .26 : (b7BM(c) ? .2 : .26)); } };
  const tuft = (bx, by, sz, k) => { b2Long(ctx, bx + sz*.1, by, sz*.2, sz*(N ? .8 : 1.8), P, .45);
    for (let i=0;i<8;i++){ const a = -Math.PI/2 + (i/7 - .5)*1.4 + .22 + (hash(x, y, k*10 + i + 103) - .5)*.25, l = sz*(.6 + hash(x, y, k*10 + i + 104)*.5), ex = bx + Math.cos(a)*l, ey = by + Math.sin(a)*l;
      ctx.strokeStyle = i%3 === 0 ? P.gL : i%3 === 1 ? P.gD : shade(P.g, .14); ctx.lineWidth = Math.max(1, T*.015); ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + Math.cos(a - .2)*l*.5, by + Math.sin(a - .2)*l*.55, ex, ey); ctx.stroke(); } };
  const stone = (cx, cy, r) => { b2Long(ctx, cx + r*.4, cy + r*.3, r*.6, r*(N ? 1.6 : 3.2), P); ell(ctx, cx, cy, r, r*.72, P.rock); ell(ctx, cx - r*.28, cy - r*.24, r*.55, r*.32, P.rockL); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(cx - r*.6, cy + r*.18, r*1.2, Math.max(1, r*.1)); };
  if (ch !== '#' && b7OnM(x, y)) ch = 'm';
  if (ch === 'm') {
    ground(true); const S = b2WaterShape(x, y, T, (() => { let k = 0; const off = [[0,-1],[1,0],[0,1],[-1,0]]; return () => { const [dx, dy] = off[k++ % 4]; return b7OnM(x + dx, y + dy); }; })(), 1.8);
    ctx.save(); ctx.translate(T*.14, T*.1); S.path(ctx); ctx.fillStyle = `rgba(${P.sh},${N ? .5 : .32})`; ctx.fill(); ctx.restore();
    S.path(ctx); ctx.fillStyle = P.turf; ctx.fill();
    ctx.save(); S.path(ctx); ctx.clip();
      b2Mottle(ctx, x, y, T, N ? .03 : .1, .18, P.lit, .9);
      b2EdgeShade(ctx, S, T, N ? 'rgba(150,165,210,.14)' : 'rgba(255,214,150,.42)', N ? 'rgba(0,0,0,.5)' : 'rgba(40,20,30,.4)', .8);
      b2Blades(ctx, x, y, T, Object.assign({}, P, {g:P.turf, gL:P.turfL, gD:P.turfD}), 30, .09, 70, false);
      if (h > .86 && b2Tile(x, y) === 'm' && [[0,-1],[1,0],[0,1],[-1,0]].every(([dx, dy]) => b7OnM(x + dx, y + dy))) { const cx = px + T*.42, cy = py + T*.5; b2Long(ctx, cx + T*.1, cy + T*.04, T*.1, T*(N ? .4 : .6), P, 1); poly(ctx, [[cx - T*.22, cy + T*.06],[cx - T*.18, cy - T*.08],[cx + T*.2, cy - T*.1],[cx + T*.24, cy + T*.06]], P.rock); poly(ctx, [[cx - T*.18, cy - T*.08],[cx + T*.2, cy - T*.1],[cx + T*.16, cy - T*.04],[cx - T*.16, cy - T*.02]], P.rockL); }
    ctx.restore();
    b2Lip(ctx, S, T, N ? 'rgba(0,0,0,.4)' : 'rgba(40,24,14,.38)', N ? 'rgba(160,170,200,.1)' : 'rgba(255,214,150,.32)');
    S.E.forEach((pts, k) => { if (!S.L[k]) return; pts.forEach((p, i) => { if (i % 2 || hash(x*9 + k, y*9 + i, 5) < .3) return; const r = T*(.045 + hash(x, y, k*20 + i)*.03); ell(ctx, p[0] + r*.3, p[1] + r*.3, r*1.1, r*.7, 'rgba(0,0,0,.35)'); ell(ctx, p[0], p[1], r, r*.75, P.kerb); ell(ctx, p[0] - r*.3, p[1] - r*.3, r*.5, r*.3, N ? 'rgba(150,165,210,.15)' : 'rgba(255,240,210,.5)'); }); });
    return; }
  if (ch === '#') {
    ground(true); const S = b2WaterShape(x, y, T, b7BR, 1.6);
    ctx.save(); ctx.translate(T*.16, T*.12); S.path(ctx); ctx.fillStyle = `rgba(${P.sh},${N ? .55 : .4})`; ctx.fill(); ctx.restore();
    S.path(ctx); ctx.fillStyle = P.rock; ctx.fill(); ctx.save(); S.path(ctx); ctx.clip(); b2Mottle(ctx, x, y, T, N ? .02 : .08, .25, P.lit, .8);
      b2EdgeShade(ctx, S, T, N ? 'rgba(150,165,210,.2)' : 'rgba(255,226,170,.6)', N ? 'rgba(0,0,0,.7)' : 'rgba(30,16,24,.6)', .6);
      for (let i=0;i<2;i++){ const sx = px + T*(.2 + hash(x, y, i + 58)*.5), sy = py + T*(.2 + hash(y, x, i + 59)*.5), r = T*(.12 + hash(x, y, i + 60)*.1); poly(ctx, [[sx - r, sy + r*.4],[sx - r*.6, sy - r*.5],[sx + r*.5, sy - r*.6],[sx + r, sy + r*.2],[sx + r*.2, sy + r*.6]], shade(P.rock, .08)); poly(ctx, [[sx - r, sy + r*.4],[sx - r*.6, sy - r*.5],[sx + r*.5, sy - r*.6],[sx, sy - r*.2]], P.rockL); }
      ctx.strokeStyle = 'rgba(0,0,0,.32)'; ctx.lineWidth = Math.max(1, T*.02); for (let i=0;i<3;i++){ const sx = px + T*hash(x, y, i + 50), sy = py + T*hash(y, x, i + 51); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + T*(hash(x, y, i + 52) - .3)*.4, sy + T*hash(x, y, i + 53)*.4); ctx.stroke(); }
      ctx.fillStyle = N ? 'rgba(80,100,90,.2)' : 'rgba(170,170,100,.4)'; for (let i=0;i<3;i++) ell(ctx, px + T*hash(x, y, i + 56), py + T*hash(y, x, i + 57), T*.07, T*.04, ctx.fillStyle); ctx.restore();
    b2Lip(ctx, S, T, N ? 'rgba(0,0,0,.45)' : 'rgba(40,24,14,.45)', N ? 'rgba(160,170,200,.12)' : 'rgba(255,226,170,.38)'); return; }
  const grass = ch !== '.'; ground(grass);
  { const rd = c => c === '.', mine = grass ? P.g : P.road, mid = b2Mix(P.g, P.road, .5), clear = b2Mix(mine, mine, 0).replace('rgb', 'rgba').replace(')', ',0)');
    [[0,-1],[1,0],[0,1],[-1,0]].forEach(([dx, dy]) => { const c = b2Tile(x + dx, y + dy); if (c === null || c === undefined || rd(c) === !grass || !(c === '.' || c === ',' || c === 'r' || c === 'x')) return; const g = dx ? ctx.createLinearGradient(dx > 0 ? px + T : px, 0, dx > 0 ? px + T*.5 : px + T*.5, 0) : ctx.createLinearGradient(0, dy > 0 ? py + T : py, 0, py + T*.5); g.addColorStop(0, mid); g.addColorStop(1, clear); ctx.fillStyle = g; ctx.fillRect(px, py, T, T); });
    b2Mottle(ctx, x, y, T, N ? .02 : .06, N ? .14 : .08, P.lit, 1.6); }
  if (!grass) {
    const R_ = (dx, dy) => b2Tile(x + dx, y + dy) === '.', run = (dx, dy) => { let n = 0; for (let k=-3;k<=3;k++) n += R_(dx*k, dy*k); return n; }, hr = run(1, 0), vr = run(0, 1), H_ = hr >= 6 && vr <= 3 ? 1 : vr >= 6 && hr <= 3 ? 0 : -1, ks = H_ === 1 ? (R_(0, -1) ? [.3] : R_(0, 1) ? [.7] : [.32, .68]) : (R_(-1, 0) ? [.3] : R_(1, 0) ? [.7] : [.32, .68]);
    for (let i=0;i<2;i++) if (H_ >= 0 && hash(x, y, i + 60) > .6) { const sx = px + T*(.15 + hash(x, y, i + 61)*.6), sy = py + T*(.2 + hash(y, x, i + 62)*.6), w = T*(.16 + hash(x, y, i + 63)*.12); ctx.fillStyle = shade(P.road, .05 + (hash(x, y, i + 64) - .5)*.06); ctx.fillRect(sx, sy, w, w*.6); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(sx, sy + w*.6 - 1, w, 1); ctx.fillRect(sx + w - 1, sy, 1, w*.6); }
    if (H_ >= 0) { ctx.strokeStyle = P.rut; ctx.lineWidth = Math.max(1.2, T*.05); ks.forEach(k => { ctx.beginPath(); if (H_) { ctx.moveTo(px, py + T*k + Math.sin(x*1.3)*T*.02); ctx.lineTo(px + T, py + T*k + Math.sin((x + 1)*1.3)*T*.02); } else { ctx.moveTo(px + T*k + Math.sin(y*1.3)*T*.02, py); ctx.lineTo(px + T*k + Math.sin((y + 1)*1.3)*T*.02, py + T); } ctx.stroke(); });
    ctx.strokeStyle = N ? 'rgba(150,165,210,.08)' : 'rgba(255,236,200,.3)'; ctx.lineWidth = Math.max(1, T*.015); ks.forEach(k => { ctx.beginPath(); if (H_) { ctx.moveTo(px, py + T*k + T*.03); ctx.lineTo(px + T, py + T*k + T*.03); } else { ctx.moveTo(px + T*k + T*.03, py); ctx.lineTo(px + T*k + T*.03, py + T); } ctx.stroke(); }); }
    for (let i=0;i<5;i++){ const sx = px + hash(x, y, i + 70)*T, sy = py + hash(y, x, i + 71)*T; ctx.fillStyle = N ? 'rgba(0,0,0,.4)' : 'rgba(80,60,40,.5)'; ctx.fillRect(sx, sy, Math.max(1, T*.03), Math.max(1, T*.025)); }
    [[0,-1],[1,0],[0,1],[-1,0]].forEach(([dx, dy], k) => { if (b2Tile(x + dx, y + dy) !== ',' || hash(x, y, k + 170) < .4) return; const u = .2 + hash(x, y, k + 171)*.6; tuft(px + T*(dx ? (dx > 0 ? .92 : .08) : u), py + T*(dy ? (dy > 0 ? .96 : .2) : u), T*(.12 + hash(x, y, k + 172)*.06), k + 5); }); }
  else { b2Blades(ctx, x, y, T, P, 22, .1, 40, false); const n = 3 + (h > .5 ? 1 : 0); for (let c=0;c<n;c++) tuft(px + T*(.06 + hash(x, y, c + 100)*.88), py + T*(.3 + hash(y, x, c + 101)*.66), T*(.18 + hash(x, y, c + 102)*.14), c); }
  if (ch === 'r') { stone(px + T*.24, py + T*.74, T*.1); stone(px + T*.78, py + T*.78, T*.07); if (h > .4) { const cx = px + T*.52, by = py + T*.72, w = T*.13, hh = T*.38; b2Long(ctx, cx + w*.6, by, w*.5, T*(N ? .7 : 1.6), P, 1.1); ctx.fillStyle = P.rock; ctx.beginPath(); ctx.moveTo(cx - w, by); ctx.lineTo(cx - w, by - hh + w); ctx.quadraticCurveTo(cx - w, by - hh, cx, by - hh); ctx.quadraticCurveTo(cx + w, by - hh, cx + w, by - hh + w); ctx.lineTo(cx + w, by); ctx.closePath(); ctx.fill(); ctx.fillStyle = P.rockL; ctx.fillRect(cx - w, by - hh + w*.8, w*.5, hh - w*.8); ctx.fillStyle = 'rgba(0,0,0,.35)'; for (let i=0;i<3;i++) ctx.fillRect(cx - w*.5, by - hh + w*1.3 + i*T*.06, w*1.1, Math.max(1, T*.018)); ell(ctx, cx, by, w*1.1, T*.03, 'rgba(0,0,0,.3)'); }
    else { const cx = px + T*.58, cy = py + T*.34; b2Long(ctx, cx + T*.1, cy + T*.04, T*.07, T*(N ? .6 : 1.4), P, 1); poly(ctx, [[cx - T*.24, cy + T*.04],[cx - T*.2, cy - T*.06],[cx + T*.22, cy - T*.08],[cx + T*.26, cy + T*.04]], P.rock); ctx.fillStyle = P.rockL; ctx.fillRect(cx - T*.2, cy - T*.07, T*.4, Math.max(1, T*.03)); } }
  else if (ch === 'x') { const bx = px + T*.46, by = py + T*.82;
    b2Long(ctx, bx + T*.2, by, T*.14, T*(N ? 1.2 : 2.6), P, 1.1); ell(ctx, bx, by, T*.12, T*.05, 'rgba(0,0,0,.4)');
    const br = (x0, y0, a, l, w, d) => { const x1 = x0 + Math.cos(a)*l, y1 = y0 + Math.sin(a)*l; ctx.strokeStyle = N ? '#3a3c44' : '#4a4038'; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1)/2 + Math.sin(a)*l*.15, (y0 + y1)/2, x1, y1); ctx.stroke();
      if (w > 1.4) { ctx.strokeStyle = N ? 'rgba(150,165,210,.15)' : 'rgba(230,214,190,.45)'; ctx.lineWidth = w*.3; ctx.beginPath(); ctx.moveTo(x0 - w*.25, y0); ctx.lineTo(x1 - w*.25, y1); ctx.stroke(); }
      if (d > 0) { br(x1, y1, a - .5 - hash(x, y, d)*.3, l*.66, w*.62, d - 1); br(x1, y1, a + .45 + hash(y, x, d)*.3, l*.6, w*.58, d - 1); } };
    br(bx, by, -Math.PI/2 - .1, T*.38, Math.max(2.4, T*.11), 3); ctx.lineCap = 'butt';
    if (!N && h > .3) { const cx = bx - T*.04 + Math.cos(-Math.PI/2 - .6)*T*.2, cy = by - T*.3 - T*.12; ell(ctx, cx, cy, T*.04, T*.028, '#120e10'); ell(ctx, cx + T*.04, cy - T*.02, T*.02, T*.02, '#120e10'); poly(ctx, [[cx + T*.055, cy - T*.025],[cx + T*.085, cy - T*.015],[cx + T*.055, cy - T*.005]], '#120e10'); ctx.fillRect(cx - T*.07, cy, T*.04, Math.max(1, T*.015)); } }
  else exitArrow(ctx, ch, px, py, T);
}
TILEX.barrow = (ctx, ch, x, y, T, dark) => b2Clip(ctx, x, y, T, () => b7Barrow(ctx, ch, x, y, T, !!dark));

 


function b7Walls(x, x0, x1, base, hh, col, lit, seed, gx){ const tw = hh*.9, tower = (cx, w, th) => { x.fillStyle = col; x.fillRect(cx - w/2, base - th, w, th); for (let i=0;i<4;i++) x.fillRect(cx - w/2 + i*w/3.4, base - th - hh*.12, w/6.4, hh*.12); x.fillStyle = lit; x.fillRect(cx - w/2, base - th - hh*.12, w*.18, th + hh*.12); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(cx + w*.3, base - th, w*.2, th); x.fillStyle = '#0a0808'; x.fillRect(cx - .6, base - th*.7, 1.2, th*.14); };
  x.fillStyle = col; x.fillRect(x0, base - hh, x1 - x0, hh); for (let px=x0; px<x1; px+=hh*.32) x.fillRect(px, base - hh - hh*.1, hh*.18, hh*.1);
  { const g = x.createLinearGradient(0, base - hh, 0, base); g.addColorStop(0, 'rgba(255,240,210,.12)'); g.addColorStop(1, 'rgba(0,0,0,.25)'); x.fillStyle = g; x.fillRect(x0, base - hh, x1 - x0, hh); }
  for (let i=0, px=x0 + hh*.6; px<x1; i++, px += hh*(2.6 + hash(i, seed)*1.4)) if (!gx || Math.abs(px - gx) > hh*1.6) tower(px, tw, hh*(1.3 + hash(i, seed + 1)*.3));
  if (gx) { tower(gx - hh*.9, tw*1.2, hh*1.7); tower(gx + hh*.9, tw*1.2, hh*1.7); x.fillStyle = col; x.fillRect(gx - hh*.9, base - hh*1.36, hh*1.8, hh*1.36); x.fillStyle = '#0c0a0a'; x.beginPath(); x.moveTo(gx - hh*.42, base); x.lineTo(gx - hh*.42, base - hh*.62); x.arc(gx, base - hh*.62, hh*.42, Math.PI, 0); x.lineTo(gx + hh*.42, base); x.fill(); } }
 
function b7Mound(x, cx, by, w, hh, col, lit, seed, grass){ const top = k => by - hh*Math.pow(Math.sin(k*Math.PI), .7)*(1 + (hash(Math.round(k*12), seed) - .5)*.06), path = () => { x.beginPath(); x.moveTo(cx - w, by); for (let i=1;i<=24;i++){ const k = i/24; x.lineTo(cx - w + k*w*2, top(k)); } x.closePath(); };
  path(); x.fillStyle = vgrad(x, by - hh, by, [[0, shade(col, .08)], [1, shade(col, -.25)]]); x.fill();
  if (lit) { x.save(); path(); x.clip(); const g = x.createLinearGradient(cx - w, 0, cx + w*.2, 0); g.addColorStop(0, lit); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx - w, by - hh*1.1, w*1.2, hh*1.1); x.restore();
    x.strokeStyle = lit; x.lineWidth = Math.max(.8, hh*.05); x.beginPath(); for (let i=1;i<=12;i++){ const k = i/24; i === 1 ? x.moveTo(cx - w + k*w*2, top(k)) : x.lineTo(cx - w + k*w*2, top(k)); } x.stroke(); }
  if (grass) { x.strokeStyle = grass; x.lineWidth = Math.max(.6, hh*.03); for (let i=0;i<Math.round(w/2); i++){ const k = hash(i, seed + 1), px = cx - w + k*w*2, py = top(k) + 1, l = hh*(.06 + hash(i, seed + 2)*.1); x.beginPath(); x.moveTo(px, py); x.lineTo(px + l*.4, py - l); x.stroke(); } }
  x.fillStyle = 'rgba(0,0,0,.25)'; for (let i=0;i<9;i++){ const k = (i + .5)/9, px = cx - w*.92 + k*w*1.84; if (hash(i, seed + 3) < .35) continue; x.beginPath(); x.ellipse(px, by - .5, w*.025, hh*.06, 0, Math.PI, 0); x.fill(); } }
 
function b7Runner(ctx, cx, cy, s, col, ph, d = 1, load){ ctx.fillStyle = col; ctx.save(); ctx.translate(cx, cy); ctx.scale(d, 1); ctx.beginPath(); ctx.moveTo(-1*s, -6.6*s); ctx.lineTo(1.2*s, -6.6*s); ctx.lineTo(.6*s, -2.6*s); ctx.lineTo(-1.2*s, -2.6*s); ctx.closePath(); ctx.fill(); ctx.translate(.6*s, 0); ctx.beginPath(); ctx.arc(1*s, -7.6*s, .85*s, 0, 7); ctx.fill(); ctx.translate(-.6*s, 0);
  ctx.strokeStyle = col; ctx.lineWidth = .8*s; ctx.lineCap = 'round'; const a = Math.sin(ph)*2.2*s; ctx.beginPath(); ctx.moveTo(0, -2.8*s); ctx.lineTo(a, 0); ctx.moveTo(0, -2.8*s); ctx.lineTo(-a, 0); ctx.stroke(); ctx.lineCap = 'butt';
  if (load) { ctx.beginPath(); ctx.ellipse(-1.2*s, -6*s, 1.4*s, 1.2*s, 0, 0, 7); ctx.fill(); } ctx.restore(); }

SCENEX.b2_aren_walls = (cv, t) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.5, base = hz + H*.07, gx = W*.66;
  const R = u => [lerp(-W*.08, gx, Math.pow(u, .8)), lerp(H*1.04, base + 1, Math.pow(u, .55))], SC = py => .3 + (py - hz)/(H - hz)*1.9;
  ctx.drawImage(sceneLayer('b2:aren_walls', W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, hz, [[0,'#5a6a84'],[.5,'#b4a898'],[.85,'#e8c896'],[1,'#f0d4a0']]); x.fillRect(0, 0, W, hz + 2);
    glow(x, W*.08, hz*.62, W*.5, '#ffd8a0', .5); glow(x, W*.08, hz*.62, 18, '#fff4dc', .8);
    for (let i=0;i<4;i++) cloud(x, W*(.2 + hash(i, 4)*.7), hz*(.2 + i*.14), W*(.24 + hash(i, 5)*.2), 2 + i*.6, '#fff0dc', .12);

    b2Skyline(x, W, base - H*.11, 'rgba(176,160,140,.55)', 71, H*.08, false); b2Skyline(x, W, base - H*.08, 'rgba(150,134,116,.8)', 72, H*.06, false);
    x.fillStyle = 'rgba(120,150,170,.6)'; x.fillRect(W*.86, hz - 2, W*.14, 3); glow(x, W*.95, hz, W*.12, '#d8e8f0', .3);
    x.fillStyle = vgrad(x, hz, H, [[0,'#a89270'],[.3,'#8a7450'],[1,'#3a2e1c']]); x.fillRect(0, hz, W, H - hz);
    b7Walls(x, W*.24, W*1.04, base, H*.1, '#b8a888', 'rgba(255,240,206,.4)', 73, gx);
    x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(W*.24, base, W*.8, 3);
    for (let i=0;i<5;i++){ const bx = W*(.04 + i*.08) + hash(i, 81)*W*.03, by = hz + H*(.03 + hash(i, 82)*.05), s = .6 + (by - hz)/H*3; b7Mound(x, bx, by, 16*s, 5*s, '#7a6a48', 'rgba(255,226,170,.35)', 40 + i, 'rgba(90,70,40,.7)'); }
    for (let i=0;i<140;i++){ const yy = hz + 3 + Math.pow(hash(i, 21), 1.3)*(H - hz), px = hash(i, 22)*W, d = (yy - hz)/(H - hz); ell(x, px, yy, 1 + d*5, .5 + d*1.5, `rgba(60,46,28,${(.18 + d*.3).toFixed(2)})`); }
    x.lineCap = 'round'; for (let i=0;i<=60;i++){ const [px, py] = R(i/60), [qx, qy] = R((i + 1)/60), d = (py - hz)/(H - hz); x.strokeStyle = `rgba(196,176,136,${(.4 + d*.4).toFixed(2)})`; x.lineWidth = 2 + d*40; x.beginPath(); x.moveTo(px, py); x.lineTo(qx, qy); x.stroke(); } x.lineCap = 'butt';

    for (let i=0;i<8;i++) glow(x, W*(.0 + i*.035), hz - 2 - i*.6, 20 + i*4, '#a08a6a', .22); x.fillStyle = 'rgba(60,48,40,.55)'; for (let i=0;i<120;i++){ const px = hash(i, 31)*W*.24, py = hz + hash(i, 32)*3; x.fillRect(px, py - 2, 1, 2); if (hash(i, 33) > .8) x.fillRect(px, py - 5, .4, 3); }
  }), 0, 0, W, H);

  for (let i=0;i<12;i++){ const k = ((t*mo/7000 + hash(i, 41)) % 1), [px, py] = R(.2 + hash(i, 42)*.75); ell(ctx, px - 6 + k*10, py - 6 - k*14*SC(py), 14 + k*26*SC(py), 3 + k*6*SC(py), `rgba(236,208,160,${(.22*Math.sin(k*Math.PI)).toFixed(3)})`); }

  const N = 170; for (let i=0;i<N;i++){ const u = ((hash(i, 51) + t*mo/26000*(.8 + hash(i, 52)*.4)) % 1), [px0, py0] = R(u), s = SC(py0), w = 4 + (1 - u)*W*.12, px = px0 + (hash(i, 53) - .5)*w, py = py0 + (hash(i, 54) - .5)*w*.18, fade = clamp((1 - u)*14, 0, 1)*clamp(u*20, 0, 1);
    ctx.globalAlpha = fade; b7Runner(ctx, px, py, s, `rgb(${40 + Math.round(hash(i, 55)*30)},${32 + Math.round(hash(i, 56)*20)},${24 + Math.round(hash(i, 57)*14)})`, t*mo/(90 + hash(i, 58)*40) + i, 1, hash(i, 59) > .7);
    if (hash(i, 60) > .93 && u < .6) { ctx.fillStyle = `rgba(${60 + Math.round(hash(i, 61)*40)},40,30,${fade.toFixed(2)})`; ctx.fillRect(px - 4*s, py - 5*s, 6*s, 4*s); ctx.beginPath(); ctx.arc(px - 3*s, py - .6*s, 1.2*s, 0, 7); ctx.arc(px + 1*s, py - .6*s, 1.2*s, 0, 7); ctx.fill(); } }
  ctx.globalAlpha = 1;
  { ctx.fillStyle = 'rgba(30,20,14,.5)'; for (let i=0;i<10;i++){ const px = gx + (hash(i, 63) - .5)*W*.04, py = base - 1 - hash(i, 64)*2; ctx.fillRect(px, py - 3, 1, 3); } }
  b2Wheel(ctx, t*mo, W*.14, hz - H*.16, W*.1, 10, 9, .55, 'rgba(20,16,18,.8)', 23);
  const sq = marchOrder(sceneSquad()); sq.forEach((id, i) => drawFigure(ctx, id, W*.06 + i*Math.min(28, W*.36/sq.length), H*.97 - (i%2)*3, 2, t, {phase:i*1.2, dir:1}));
  ctx.globalCompositeOperation = 'lighter'; glow(ctx, W*.05, H*.4, W*.5, '#ffb070', .08); ctx.globalCompositeOperation = 'source-over';
  vign(ctx, W, H, .5, .5); };



SCENEX.b2_barrow = (cv, t) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.5, bx = W*.5, by = hz + H*.075;
  ctx.drawImage(sceneLayer('b2:barrow', W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, hz, [[0,'#3a2e36'],[.45,'#7a5444'],[.8,'#c08458'],[1,'#d89a62']]); x.fillRect(0, 0, W, hz + 2);
    glow(x, W*.12, hz*.82, W*.4, '#ffb070', .4); glow(x, W*.12, hz*.82, 12, '#ffe0b0', .7);
    for (let i=0;i<5;i++) cloud(x, W*(.1 + hash(i, 6)*.8), hz*(.15 + i*.12), W*(.22 + hash(i, 7)*.2), 2 + i*.6, i%2 ? '#2a1e24' : '#8a5a48', .14);
    for (let i=0;i<3;i++){ const sx = W*(.2 + i*.3 + hash(i, 8)*.1); for (let k=0;k<14;k++){ const kk = k/14; glow(x, sx + kk*kk*W*.12, hz - kk*hz*.9, 6 + kk*22, '#3a2a28', .2*(1 - kk*.6)); } }
    x.fillStyle = vgrad(x, hz, H, [[0,'#5a4434'],[.4,'#3a2c22'],[1,'#120e0a']]); x.fillRect(0, hz, W, H - hz);
    x.fillStyle = 'rgba(40,30,26,.9)'; x.fillRect(0, hz - 1, W, 2);
    for (let i=0;i<4;i++){ const ox = W*(.08 + i*.26 + hash(i, 11)*.06), oy = hz + 3 + hash(i, 12)*6; if (Math.abs(ox - bx) < W*.16) continue; b7Mound(x, ox, oy, 12 + i*2, 3 + i*.6, '#3a2c22', 'rgba(255,170,110,.18)', 34 + i); }
    { const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(255,160,90,.12)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, hz, W, H - hz); }

    x.save(); x.beginPath(); x.rect(0, hz + .5, W, H); x.clip(); for (let i=0;i<26;i++){ const a = i/26*6.283, rx = W*(.14 + hash(i, 28)*.14), ry = H*(.02 + hash(i, 29)*.02); glow(x, bx + Math.cos(a)*rx, by + Math.sin(a)*ry*.8 + H*.008, W*.06, '#140e0c', .4); } x.restore();
    { x.fillStyle = 'rgba(22,15,12,.78)'; x.beginPath(); for (let i=0;i<=40;i++){ const a = i/40*6.283, r = 1 + Math.sin(a*3 + 1)*.12 + (hash(i % 40, 30) - .5)*.2, px = bx + Math.cos(a)*W*.2*r, py = by + H*.006 + Math.sin(a)*H*.045*r; i ? x.lineTo(px, Math.max(hz + .5, py)) : x.moveTo(px, Math.max(hz + .5, py)); } x.closePath(); x.fill(); }
    b7Mound(x, bx, by, W*.11, H*.09, '#3a2c22', 'rgba(255,170,110,.3)', 33, 'rgba(30,20,16,.9)');
    for (let i=0;i<1100;i++){ const a = hash(i, 21)*6.283, rr = .85 + Math.pow(hash(i, 22), 2.2)*3.6 + Math.sin(a*5 + 1)*.25, px = bx + Math.cos(a)*W*.085*rr, py = by - H*.004 + Math.sin(a)*H*.026*rr + (hash(i, 27) - .5)*H*.01, s = .5 + (py - hz)/(H - hz)*1.2; if (py < hz + 1.5 || (Math.abs(px - bx) < W*.08 && py < by - H*.006)) continue; x.fillStyle = `rgba(${18 + Math.round(hash(i, 23)*20)},${14 + Math.round(hash(i, 24)*10)},12,${(.75 + hash(i, 25)*.25).toFixed(2)})`; x.fillRect(px, py - 2.4*s, 1.1*s, 2.4*s); if (hash(i, 26) > .74) x.fillRect(px + .3*s, py - 6*s, .35*s, 4*s); }
    for (let i=0;i<9;i++){ const a = (i/9)*6.283 + .4, px = bx + Math.cos(a)*W*.17, py = by + Math.sin(a)*H*.05; if (py < hz + 2) continue; x.fillStyle = '#140e0c'; x.fillRect(px, py - 12, .8, 12); x.fillStyle = i%2 ? '#4a2418' : '#2e3a22'; x.fillRect(px + .8, py - 12, 4, 2.6); }

    for (let i=0;i<30;i++){ const u = hash(i, 31) - .5, px = bx + u*W*.06, py = by - H*.093 + u*u*H*.12 + hash(i, 32)*1.2; x.fillStyle = 'rgba(10,8,8,.95)'; x.fillRect(px, py - 3, 1.2, 3); x.beginPath(); x.arc(px + .6, py - 3.6, .7, 0, 7); x.fill(); }
    { const sy = by - H*.095; x.fillStyle = '#0a0808'; x.fillRect(bx, sy - 16, .9, 16); x.lineWidth = .8; x.strokeStyle = '#0a0808'; for (let k=0;k<4;k++){ x.beginPath(); x.moveTo(bx + .9, sy - 15 + k*1.4); x.quadraticCurveTo(bx + 3 + k, sy - 14 + k*1.6, bx + 4.6 + k*.8, sy - 11 + k*1.6); x.stroke(); } }

    x.fillStyle = '#1a1410'; x.fillRect(0, H*.9, W, H*.1); [[-.02, .1], [.86, .16]].forEach(([u, w]) => { x.fillStyle = '#1a1410'; x.fillRect(W*u, H*.68, W*w, H*.24); x.fillStyle = 'rgba(255,170,110,.16)'; x.fillRect(W*u, H*.68, W*.012, H*.24); x.fillRect(W*u, H*.68, W*w, 1.2); }); x.fillStyle = 'rgba(255,170,110,.12)'; x.fillRect(0, H*.9, W, 1.4);
  }), 0, 0, W, H);

  b2Wheel(ctx, t*mo, bx, by - H*.2, W*.12, H*.1, 70, .55, 'rgba(10,8,10,.88)', 31); b2Wheel(ctx, t*mo*.8, bx + W*.02, by - H*.28, W*.2, H*.12, 50, .45, 'rgba(14,10,14,.7)', 37);
  for (let i=0;i<14;i++){ const k = ((t*mo/(9000 + hash(i, 41)*5000) + hash(i, 42)) % 1), sx = hash(i, 43) > .5 ? -W*.05 : W*1.05, sy = H*(.08 + hash(i, 44)*.3), px = lerp(sx, bx, k), py = lerp(sy, by - H*.22, k) - Math.sin(k*Math.PI)*H*.06; b2Bird(ctx, px, py, .6 + (1 - k)*.4, Math.sin(t*mo/150 + i), 'rgba(10,8,10,.85)'); }
  ctx.globalCompositeOperation = 'lighter'; glow(ctx, bx, by - H*.06, W*.06, '#ff9a50', mo ? .06 + Math.sin(t/700)*.03 : .06); ctx.globalCompositeOperation = 'source-over';
  const sq = marchOrder(sceneSquad()); sq.forEach((id, i) => drawFigure(ctx, id, W*.14 + i*Math.min(30, W*.5/sq.length), H*.975 + (i%2)*2, 2.1, t, {still:true, dir:1}));
  ctx.fillStyle = '#1a1410'; ctx.fillRect(0, H*.955, W, H*.05); ctx.fillStyle = 'rgba(255,170,110,.1)'; ctx.fillRect(0, H*.955, W, 1);
  vign(ctx, W, H, .62, .48); };






SCENEX.b2_aren_way = (cv, t, dusk) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.6, vx = W*.56;
  const P = (side, k) => { const z = 1/(.12 + k*1.6), sp = W*.07*z; return [vx + side*sp, hz + H*.032*z*.5, z]; };
  ctx.drawImage(sceneLayer(dusk ? 'b2:aren_way:dusk' : 'b2:aren_way', W, H, (x, W, H) => {
    if (dusk) { x.fillStyle = vgrad(x, 0, hz, [[0,'#1c1e34'],[.4,'#4a3c58'],[.7,'#a0605a'],[.88,'#d0805a'],[1,'#e09a6a']]); x.fillRect(0, 0, W, hz + 2);
      glow(x, W*.02, hz, W*.55, '#ff9a5a', .42); glow(x, W*.02, hz, W*.14, '#ffc890', .45);
      for (let i=0;i<3;i++) cloud(x, W*(.15 + i*.32), hz*(.3 + i*.12), W*.3, 2, '#d0786a', .12); }
    else { x.fillStyle = vgrad(x, 0, hz, [[0,'#1a2236'],[.4,'#4a5068'],[.7,'#b08a80'],[.88,'#e8b888'],[1,'#f4d8a8']]); x.fillRect(0, 0, W, hz + 2);
      const sx = W*.9; glow(x, sx, hz, W*.5, '#ffd8a0', .4); glow(x, sx, hz, W*.12, '#fff0d0', .5); x.fillStyle = '#fff4dc'; x.beginPath(); x.ellipse(sx, hz, 7, 2.4, 0, Math.PI, 0); x.fill();
      for (let i=0;i<30;i++){ x.fillStyle = `rgba(220,226,255,${(.1 + hash(i, 3)*.4).toFixed(2)})`; x.fillRect(hash(i, 4)*W*.7, hash(i, 5)*hz*.4, 1, 1); }
      for (let i=0;i<3;i++) cloud(x, W*(.15 + i*.32), hz*(.3 + i*.12), W*.3, 2, '#e8a890', .1); }
    x.fillStyle = vgrad(x, hz, H, [[0,'#5a4a46'],[.3,'#3a302c'],[1,'#141012']]); x.fillRect(0, hz, W, H - hz);
    x.fillStyle = 'rgba(30,24,26,.9)'; x.fillRect(0, hz - .6, W, 1.6);
    x.beginPath(); x.moveTo(vx - 1, hz); x.lineTo(vx + 1, hz); x.lineTo(vx + W*.32, H); x.lineTo(vx - W*.42, H); x.closePath(); x.fillStyle = vgrad(x, hz, H, [[0,'rgba(220,180,140,.5)'],[1,'rgba(110,90,74,.55)']]); x.fill();
    for (let i=0;i<50;i++){ const yy = hz + 2 + Math.pow(hash(i, 11), 1.4)*(H - hz), px = hash(i, 12)*W, d = (yy - hz)/(H - hz); ell(x, px, yy, 1 + d*5, .4 + d, `rgba(20,16,18,${(.2 + d*.3).toFixed(2)})`); }

    for (let side of [-1, 1]) for (let i=40; i>=0; i--){ const k = i/40, [px0, py, z] = P(side, k), px = px0 + side*hash(i, side + 20)*W*.008*z, hh = H*.03*z, w = hh*.42, a = clamp(.2 + (1 - k)*.8, 0, 1); if (px < -W*.1 || px > W*1.1) continue;
      x.fillStyle = `rgba(16,12,16,${a.toFixed(2)})`; x.fillRect(px - hh*.03, py - hh, Math.max(.6, hh*.06), hh); x.fillRect(px - w, py - hh*.97, w*2, Math.max(.5, hh*.045));
      if (hash(i, side + 30) > .08) { x.fillRect(px - w*.85, py - hh*.97, w*1.7, Math.max(.6, hh*.07)); x.beginPath(); x.moveTo(px - hh*.075, py - hh*.9); x.lineTo(px + hh*.075, py - hh*.9); x.lineTo(px + hh*.05, py - hh*.5); x.lineTo(px - hh*.05, py - hh*.5); x.closePath(); x.fill(); x.beginPath(); x.arc(px + hh*.035, py - hh*.86, hh*.05, 0, 7); x.fill(); }
      x.fillStyle = `rgba(200,170,150,${(.12*(1 - k)).toFixed(2)})`; x.fillRect(dusk ? px - hh*.03 : px + hh*.015, py - hh, Math.max(.4, hh*.015), hh); }
    for (let i=0;i<6;i++) glow(x, W*(i/5), hz + H*.02, W*.3, '#c8b0a8', .14);
  }), 0, 0, W, H);
  for (let i=0;i<5;i++){ const k = ((t*mo/40000 + i/5) % 1); ctx.globalAlpha = Math.sin(k*Math.PI)*.8; glow(ctx, lerp(-W*.2, W*1.2, k), hz + H*(.03 + i*.012), W*.22, '#d8c0b4', .14); } ctx.globalAlpha = 1;
  b2Wheel(ctx, t*mo, vx - W*.1, hz - H*.2, W*.18, H*.08, 12, .55, 'rgba(14,10,16,.85)', 41); b2Wheel(ctx, t*mo, vx + W*.3, hz - H*.3, W*.1, H*.05, 6, .7, 'rgba(14,10,16,.8)', 43);
  for (let i=0;i<5;i++){ const side = i%2 ? 1 : -1, k = .05 + i*.05, [px0, py, z] = P(side, k), px = px0 + side*hash(Math.round(k*40), side + 20)*W*.008*z, hh = H*.03*z, w = hh*.42, sx = px + (hash(i, 51) > .5 ? .7 : -.7)*w, bob = mo ? Math.sin(t/(500 + i*90) + i) : 0; ell(ctx, sx, py - hh*.97 - 1.4 - bob*.2, 1.6, 1.1, 'rgba(12,8,12,.9)'); ell(ctx, sx + .9, py - hh*.97 - 2.6 - bob*.4, .7, .7, 'rgba(12,8,12,.9)'); }
  vign(ctx, W, H, .55, .5); };



function b7Ship(x, cx, wy, s, col, sail, oars){ x.fillStyle = col; x.beginPath(); x.moveTo(cx - 20*s, wy - 4*s); x.quadraticCurveTo(cx - 14*s, wy + 2*s, cx, wy + 2*s); x.quadraticCurveTo(cx + 16*s, wy + 2*s, cx + 22*s, wy - 6*s); x.lineTo(cx + 18*s, wy - 3*s); x.lineTo(cx - 17*s, wy - 2.6*s); x.closePath(); x.fill();
  x.fillRect(cx - .5*s, wy - 34*s, 1*s, 32*s); x.fillRect(cx - 12*s, wy - 30*s, 24*s, .9*s); if (sail) { x.fillStyle = sail; x.fillRect(cx - 11*s, wy - 30*s, 22*s, 2*s); x.fillStyle = col; }
  x.fillRect(cx + 10*s, wy - 22*s, .7*s, 18*s); x.fillRect(cx + 6*s, wy - 19*s, 9*s, .6*s);
  x.strokeStyle = col; x.lineWidth = .4*s; x.beginPath(); x.moveTo(cx, wy - 34*s); x.lineTo(cx - 20*s, wy - 4*s); x.moveTo(cx, wy - 34*s); x.lineTo(cx + 22*s, wy - 6*s); x.stroke();
  if (oars) { x.lineWidth = .5*s; for (let i=0;i<9;i++){ x.beginPath(); x.moveTo(cx - 12*s + i*2.8*s, wy - 1*s); x.lineTo(cx - 13*s + i*2.8*s, wy + 3*s); x.stroke(); } } }
const B2HARB = [[.42, .02, .9, 1, 0], [.58, .0, .7, 0, 1], [.72, .03, 1.1, 1, 0], [.86, .01, .8, 0, 0], [.3, .06, 1.3, 0, 1], [.95, .05, 1.2, 1, 0]];
SCENEX.b2_harbour = (cv, t, m) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.44, wl = H*.56, ships = B2HARB;
  ctx.drawImage(sceneLayer('b2:harbour', W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, hz, [[0,'#4a6a8e'],[.6,'#a8b8c0'],[1,'#e8dcc0']]); x.fillRect(0, 0, W, wl);
    glow(x, W*.1, hz*.5, W*.45, '#ffe8c0', .45); for (let i=0;i<4;i++) cloud(x, W*(.3 + hash(i, 5)*.6), hz*(.2 + i*.14), W*(.2 + hash(i, 6)*.2), 2, '#ffffff', .14);
    x.fillStyle = 'rgba(110,130,150,.7)'; x.fillRect(0, hz - 1, W, 2);
    x.fillStyle = vgrad(x, hz, H, [[0,'#6a8ca0'],[.3,'#3a5a70'],[1,'#142430']]); x.fillRect(0, hz, W, H - hz);
    { const g = x.createLinearGradient(0, 0, W*.5, 0); g.addColorStop(0, 'rgba(255,230,190,.25)'); g.addColorStop(1, 'rgba(255,230,190,0)'); x.fillStyle = g; x.fillRect(0, hz, W, H - hz); }

    x.fillStyle = '#8a7a62'; x.fillRect(W*.62, wl - H*.02, W*.4, H*.025); x.fillStyle = 'rgba(255,236,200,.4)'; x.fillRect(W*.62, wl - H*.02, W*.4, 1); x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(W*.62, wl + H*.005, W*.4, 2);
    { const lx = W*.66, ly = wl - H*.02; x.fillStyle = '#a8987a'; x.fillRect(lx - 5, ly - H*.2, 10, H*.2); x.fillRect(lx - 7, ly - H*.21, 14, 3); x.fillStyle = '#7a6a52'; x.fillRect(lx - 3.6, ly - H*.26, 7.2, H*.05); x.fillStyle = 'rgba(255,240,206,.45)'; x.fillRect(lx - 5, ly - H*.2, 2, H*.2); glow(x, lx, ly - H*.24, 14, '#ffd890', .5); }

    for (let r=3;r>=0;r--){ const base = wl - H*.02 - r*H*.05, x1 = W*(.46 - r*.08); for (let px=-6; px<x1; ){ const w = 12 + hash(Math.round(px), r + 60)*20, hh = H*(.05 + hash(r + 61, Math.round(px))*.04), c = 176 + r*8 + Math.round(hash(Math.round(px), r + 62)*20), hz_ = r*.06; x.fillStyle = b2Mix(`#${[c, c - 16, c - 40].map(v => clamp(v, 0, 255).toString(16).padStart(2, '0')).join('')}`, '#b8c0c4', hz_*2); x.fillRect(px, base - hh, w, hh); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(px + w*.7, base - hh, w*.3, hh); x.fillStyle = 'rgba(40,30,24,.8)'; for (let k=0;k<2;k++) if (hash(Math.round(px), r + k + 63) > .4) x.fillRect(px + w*(.2 + k*.3), base - hh*.6, 1.6, 2.4);
      if (hash(Math.round(px), r + 64) > .78) { x.fillStyle = `rgb(${c + 10},${c - 2},${c - 24})`; x.beginPath(); x.ellipse(px + w/2, base - hh, w*.34, w*.36, 0, Math.PI, 0); x.fill(); } px += w - 1; } }
    x.fillStyle = '#7a6a54'; x.fillRect(0, wl - H*.03, W*.5, H*.04); x.fillStyle = 'rgba(255,236,200,.35)'; x.fillRect(0, wl - H*.03, W*.5, 1.2);

    ships.forEach(([u, dy, s, sail, oars]) => { const cx = W*u, wy = wl + H*dy; x.save(); x.globalAlpha = .25; x.translate(0, wy*2 + 2); x.scale(1, -1); b7Ship(x, cx, wy, s, '#1a2a34', null, false); x.restore(); });
  }), 0, 0, W, H);

  for (let i=0;i<70;i++){ const yy = wl + 4 + Math.pow(hash(i, 21), 1.2)*(H - wl - 4), px = (hash(i, 22)*W + t*mo/(60 + hash(i, 23)*40)) % (W + 40) - 20, d = (yy - wl)/(H - wl), tw = mo ? (Math.sin(t/300 + i*1.7) + 1)/2 : .5; ctx.fillStyle = `rgba(255,240,210,${((.15 + tw*.35)*(1 - px/W*.6)).toFixed(2)})`; ctx.fillRect(px, yy, 4 + d*16, .8 + d); }
  ships.forEach(([u, dy, s, sail, oars], i) => { const bob = mo ? Math.sin(t/900 + i*1.3)*.6 : 0, cx = W*u, wy = wl + H*dy + bob; ctx.save(); ctx.translate(cx, wy); ctx.rotate(mo ? Math.sin(t/1100 + i)*.012 : 0); ctx.translate(-cx, -wy); b7Ship(ctx, cx, wy, s, i === 4 ? '#2a221c' : '#3a3028', sail ? '#d8ccb0' : '#b8a888', oars); ctx.fillStyle = 'rgba(255,236,200,.3)'; ctx.fillRect(cx - 18*s, wy - 3*s, 16*s, .7*s); ctx.restore(); });
  if (!m) for (let i=0;i<3;i++){ const k = ((t*mo/(30000 + i*9000) + i*.3) % 1), px = lerp(W*.1, W*.8, i%2 ? 1 - k : k), py = wl + H*(.12 + i*.06); ctx.fillStyle = '#2a221c'; ctx.beginPath(); ctx.ellipse(px, py, 6, 1.6, 0, 0, Math.PI); ctx.fill(); ctx.fillRect(px - 1, py - 4, 1.4, 4); ctx.fillStyle = '#b8a888'; ctx.fillRect(px - 3, py - 3, 3, 1.6); }
  if (m !== 'night') b2Wheel(ctx, t*mo, W*.6, hz - H*.12, W*.2, H*.06, 7, .6, 'rgba(240,236,228,.85)', 51);
  if (m === 'night') b2HarbourNight(ctx, W, H, t, mo, hz, wl); else if (m === 'fog') b2HarbourFog(ctx, W, H, t, mo, hz, wl);
  ctx.fillStyle = '#5a4a3a'; ctx.fillRect(0, H*.9, W*.42, H*.1); ctx.fillStyle = 'rgba(255,236,200,.35)'; ctx.fillRect(0, H*.9, W*.42, 1.2); ctx.fillStyle = 'rgba(0,0,0,.3)'; for (let i=0;i<6;i++) ctx.fillRect(i*W*.07, H*.9, 1, H*.1); ell(ctx, W*.38, H*.92, 3, 2, '#2a2018'); ctx.fillRect(W*.38 - 1.2, H*.9 - 6, 2.4, 6);
  const sq = marchOrder(sceneSquad()); sq.forEach((id, i) => drawFigure(ctx, id, W*.05 + i*Math.min(26, W*.32/sq.length), H*.96 - (i%2)*2, 1.9, t, {phase:i, dir:1}));
  if (m === 'night') { ctx.fillStyle = 'rgba(4,8,20,.45)'; ctx.fillRect(0, H*.86, W, H*.14); }
  vign(ctx, W, H, m === 'night' ? .8 : m === 'fog' ? .55 : .45, .5); };


function b2HarbourNight(ctx, W, H, t, mo, hz, wl){ ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = vgrad(ctx, 0, H, [[0,'#141a34'],[.45,'#2a3450'],[1,'#141c2c']]); ctx.fillRect(0, 0, W, H); ctx.restore();
  for (let i=0;i<90;i++){ ctx.fillStyle = `rgba(220,226,250,${(.15 + hash(i, 501)*.5).toFixed(2)})`; ctx.fillRect(hash(i, 502)*W, hash(i, 503)*hz*.9, hash(i, 504) > .93 ? 1.5 : 1, 1); }
  ctx.globalCompositeOperation = 'lighter';
  for (let i=0;i<40;i++){ const px = hash(i, 505)*W*.44, py = wl - H*(.03 + hash(i, 506)*.2); if (hash(i, 507) > .45) { ctx.fillStyle = `rgba(255,190,110,${(.5 + hash(i, 508)*.4).toFixed(2)})`; ctx.fillRect(px, py, 1.4, 1.8); } }
  { const lx = W*.66, ly = wl - H*.02 - H*.24, f = mo ? .8 + .2*Math.sin(t/400) : 1; glow(ctx, lx, ly, 40, '#ffc870', .45*f); glow(ctx, lx, ly, 10, '#fff0c0', .8*f); ctx.fillStyle = 'rgba(255,200,120,.25)'; for (let k=0;k<8;k++) ctx.fillRect(lx - 3 - k*.6, wl + 4 + k*5, 6 + k*1.2, 1); }
  B2HARB.forEach(([u, dy, s], i) => { const cx = W*u, wy = wl + H*dy + (mo ? Math.sin(t/900 + i*1.3)*.6 : 0), f = mo ? .8 + .2*Math.sin(t/(200 + i*30) + i) : 1; [[-14, -6], [16, -8]].forEach(([dx, dh]) => { glow(ctx, cx + dx*s, wy + dh*s, 9*s, '#ffb060', .4*f); ctx.fillStyle = `rgba(255,220,150,${(.9*f).toFixed(2)})`; ctx.fillRect(cx + dx*s - .8, wy + dh*s - 1, 1.6, 1.8); ctx.fillStyle = 'rgba(255,180,100,.18)'; for (let k=0;k<5;k++) ctx.fillRect(cx + dx*s - 2 - k*.4, wy + 4 + k*4*s, 4 + k, .9); }); });
  ctx.globalCompositeOperation = 'source-over'; }


function b2HarbourFog(ctx, W, H, t, mo, hz, wl){ ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = 'rgb(176,180,184)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.fillStyle = vgrad(ctx, 0, H, [[0,'rgba(196,198,200,.75)'],[.5,'rgba(186,190,194,.6)'],[.8,'rgba(160,166,172,.35)'],[1,'rgba(140,146,150,.1)']]); ctx.fillRect(0, 0, W, H);
  for (let i=0;i<7;i++){ const k = ((t*mo/40000 + i/7) % 1); ell(ctx, lerp(-W*.3, W*1.3, k), wl + 4 + (i%4)*H*.06, W*.3, 6 + (i%3)*4, `rgba(210,212,214,${(.3*Math.sin(k*Math.PI) + (mo ? 0 : .12)).toFixed(3)})`); }
  const sx = W*(.84 - (mo ? (t/90000) % 1 : .3)*.3), sy = H*.74, L = W*.24, hh = H*.03, row = mo ? t/1400 : 0;
  for (let i=0;i<8;i++){ const a = (mo ? t/3400 : 0) + i*.8; glow(ctx, sx + Math.cos(a)*L*.5, sy - hh + Math.sin(a*1.3)*hh*2, H*.16, '#d8dcd4', .3); }
  ctx.save(); ctx.translate(sx, sy); ctx.fillStyle = '#0c0a0a'; ctx.beginPath(); ctx.moveTo(-L*.52, -hh*1.2); ctx.quadraticCurveTo(-L*.44, hh*.5, -L*.3, hh*.55); ctx.lineTo(L*.34, hh*.55); ctx.quadraticCurveTo(L*.5, hh*.3, L*.56, -hh*1.6); ctx.lineTo(L*.48, -hh*.9); ctx.lineTo(-L*.44, -hh*.8); ctx.closePath(); ctx.fill();
  for (let i=0;i<16;i++){ const px = -L*.42 + i*L*.055; if (hash(i, 8) > .3) ctx.fillRect(px, -hh*.95 - (1 + hash(i, 9)*2), 1, 1 + hash(i, 9)*2); }
  poly(ctx, [[-L*.06, -hh*.9], [-L*.06 + 2, -hh*.9], [-L*.06 + 3, -hh*.9 - H*.07], [-L*.06 + 1.6, -hh*.9 - H*.085], [-L*.06 + .8, -hh*.9 - H*.065]], '#0c0a0a');
  ctx.strokeStyle = '#0c0a0a'; ctx.lineWidth = 1; for (let i=0;i<10;i++){ const ox = -L*.34 + i*L*.07, sw = Math.sin(row + i*.5)*2.4; ctx.beginPath(); ctx.moveTo(ox, hh*.1); ctx.lineTo(ox - 6 + sw, hh*1.5); ctx.stroke(); }
  ctx.fillStyle = 'rgba(8,8,8,.3)'; ctx.beginPath(); ctx.ellipse(0, hh*1.4, L*.55, hh*.8, 0, 0, 7); ctx.fill(); ctx.restore();
  glow(ctx, sx, sy - H*.04, L*.8, '#c8ccc4', .16); }
SCENEX.b2_harbour_night = (cv, t) => SCENEX.b2_harbour(cv, t, 'night');
SCENEX.b2_harbour_fog = (cv, t) => SCENEX.b2_harbour(cv, t, 'fog');



SCENEX.b2_finale = (cv, t) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.62, bx = W*.38, by = H*.8;
  ctx.drawImage(sceneLayer('b2:finale', W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, hz, [[0,'#141a2e'],[.45,'#3a3a54'],[.78,'#9a6a64'],[1,'#d8a07a']]); x.fillRect(0, 0, W, hz + 2);
    glow(x, W*.1, hz, W*.42, '#ffb878', .34); glow(x, W*.1, hz, W*.08, '#ffe0b0', .3); for (let i=0;i<3;i++) cloud(x, W*(.3 + i*.25), hz*(.4 + i*.14), W*.3, 1.6, '#d89a84', .1);
    for (let i=0;i<40;i++){ x.fillStyle = `rgba(226,230,255,${(.12 + hash(i, 7)*.5).toFixed(2)})`; x.fillRect(W*.3 + hash(i, 8)*W*.7, hash(i, 9)*hz*.5, 1, 1); } x.fillStyle = '#f4f0e0'; x.fillRect(W*.74, hz*.16, 1.6, 1.6); glow(x, W*.74 + .8, hz*.16 + .8, 5, '#f4f0e0', .4);

    for (let px=W*.6, i=0; px<W*.97; i++){ const w = 3 + hash(i, 96)*6, hh = H*(.01 + hash(i, 97)*.025); x.fillStyle = '#2a2632'; x.fillRect(px, hz - H*.03 - hh, w, hh + 1); if (hash(i, 98) > .7) { x.beginPath(); x.ellipse(px + w/2, hz - H*.03 - hh, w*.4, w*.45, 0, Math.PI, 0); x.fill(); } if (hash(i, 99) > .93) x.fillRect(px + w/2 - .7, hz - H*.03 - hh - H*.04, 1.4, H*.04); px += w; }
    { const ax0 = W*.6, ax1 = W*.98, base = hz; x.fillStyle = '#26222c'; x.fillRect(ax0, base - H*.03, ax1 - ax0, H*.03); for (let px=ax0; px<ax1; px+=3) x.fillRect(px, base - H*.034, 1.6, H*.005); for (let i=0;i<6;i++){ const tx = ax0 + (i + .5)*(ax1 - ax0)/6; x.fillRect(tx - 2.4, base - H*.045, 4.8, H*.045); } for (let i=0;i<9;i++){ x.fillStyle = rgba('#ffb060', .5 + hash(i, 93)*.4); x.fillRect(ax0 + hash(i, 94)*(ax1 - ax0), base - H*(.01 + hash(i, 95)*.04), 1, 1.4); } glow(x, (ax0 + ax1)/2, base - H*.03, W*.2, '#ff9a50', .06); }
    x.fillStyle = 'rgba(200,180,170,.4)'; x.fillRect(W*.98, hz - 1, W*.02, 1.4); x.fillStyle = 'rgba(255,190,140,.3)'; x.fillRect(0, hz - .5, W*.4, 1);
    x.fillStyle = vgrad(x, hz, H, [[0,'#3a3236'],[.4,'#26201e'],[1,'#0e0c0c']]); x.fillRect(0, hz, W, H - hz);
    { const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(255,170,110,.14)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, hz, W, H - hz); }
    x.fillStyle = 'rgba(200,170,140,.14)'; x.beginPath(); x.moveTo(W*.78, hz); x.lineTo(W*.8, hz); x.lineTo(W*1.04, H); x.lineTo(W*.9, H); x.closePath(); x.fill();
    for (let i=0;i<3;i++){ const ox = W*(.1 + i*.22), oy = hz + 3 + i*2; b2Barrow(x, ox, oy, 10 + i*3, 2.6 + i*.6, '#2a2426', 'rgba(110,100,96,.5)', 'rgba(255,190,140,.12)'); }

    b7Mound(x, bx, by, W*.3, H*.14, '#2e2628', 'rgba(255,190,140,.3)', 61, 'rgba(120,100,90,.55)');
    for (let i=0;i<40;i++){ const k = hash(i, 71), px = bx - W*.27 + k*W*.54, py = by - Math.pow(Math.sin(k*Math.PI*.98 + .03), .7)*H*.13 + hash(i, 72)*H*.03; x.strokeStyle = 'rgba(150,130,110,.35)'; x.lineWidth = .7; x.beginPath(); x.moveTo(px, py); x.lineTo(px + 2, py - 4 - hash(i, 73)*4); x.stroke(); }
    for (let i=0;i<4;i++){ const px = bx + (hash(i, 75) - .5)*W*.24, py = by - H*.1 + Math.abs(hash(i, 75) - .5)*H*.12 - hash(i, 76)*H*.02; x.fillStyle = '#1a1414'; x.fillRect(px, py, 2.6 + hash(i, 77)*2, .8); }

    { const cx = bx + W*.02, cy = by - H*.13, ch = H*.24, cw = H*.15; x.fillStyle = '#141012'; x.fillRect(cx - 2.2, cy - ch, 4.4, ch + 2); x.fillRect(cx - cw/2, cy - ch*.8, cw, 3.6); x.fillStyle = 'rgba(255,180,130,.35)'; x.fillRect(cx - 2.2, cy - ch, 1, ch); x.fillRect(cx - cw/2, cy - ch*.8, cw, .9); ell(x, cx, cy + 1, 7, 1.6, 'rgba(0,0,0,.4)'); }
    x.fillStyle = vgrad(x, H*.86, H, [[0,'rgba(10,8,8,0)'],[1,'rgba(10,8,8,.7)']]); x.fillRect(0, H*.86, W, H*.14);
  }), 0, 0, W, H);

  for (let i=0;i<60;i++){ const gx = hash(i, 61)*W, gy = H*(.9 + hash(i, 62)*.12), l = 6 + hash(i, 63)*12, sw = mo ? Math.sin(t/1100 + gx*.03)*2.4 : 0; ctx.strokeStyle = 'rgba(20,16,16,.9)'; ctx.lineWidth = 1 + hash(i, 64); ctx.beginPath(); ctx.moveTo(gx, gy); ctx.quadraticCurveTo(gx + sw*.4 + 1, gy - l*.6, gx + sw + 2, gy - l); ctx.stroke(); }

  for (let i=0;i<1;i++){ const px = bx + (hash(i, 111) - .5)*W*.2, py = by - H*.12 + hash(i, 112)*H*.02, pk = mo ? (Math.sin(t/(700 + i*130) + i) > .7 ? 1 : 0) : 0; ell(ctx, px, py, 2.2, 1.4, '#0c0a0c'); ell(ctx, px + 1.8, py - 1.2 + pk, .9, .8, '#0c0a0c'); ctx.fillStyle = '#0c0a0c'; ctx.fillRect(px - 3.4, py - .2, 1.6, .7); }
  vign(ctx, W, H, .6, .5); };





SCENEX.b2_fin_guard = (cv, t) => { SCENEX.b2_harbour(cv, t, 'fleet'); const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.44, wl = H*.56;
  for (let i=0;i<46;i++){ const px = W*(.04 + hash(i, 701)*.96), py = hz - .5 - hash(i, 702)*1.2, s = .18 + hash(i, 703)*.16; ctx.fillStyle = 'rgba(70,78,90,.8)'; ctx.fillRect(px - 3*s*4, py, 6*s*4, 1.2); ctx.fillStyle = `rgba(236,230,214,${(.6 + hash(i, 704)*.3).toFixed(2)})`; ctx.beginPath(); ctx.moveTo(px, py - 1); ctx.lineTo(px, py - 14*s*2.4); ctx.lineTo(px + 7*s*2.4, py - 1); ctx.fill(); }
  [[.5, .1, .7], [.62, .16, .85], [.78, .12, .75], [.2, .14, .8], [.12, .2, 1], [.9, .18, .9], [.36, .2, .95]].forEach(([u, dy, s], i) => { const cx = W*u, wy = wl + H*dy*.55 + (mo ? Math.sin(t/900 + i*2.1)*.6 : 0); b7Ship(ctx, cx, wy, s, '#2e2620', '#d8ccb0', i%2); ctx.fillStyle = 'rgba(232,224,204,.85)'; ctx.fillRect(cx - 10*s, wy - 30*s, 20*s, 14*s); ctx.fillStyle = 'rgba(160,40,30,.55)'; ctx.fillRect(cx - 10*s, wy - 24*s, 20*s, 2*s); });
  ctx.fillStyle = 'rgba(255,240,214,.08)'; ctx.fillRect(0, 0, W, hz); };
SCENEX.b2_fin_wickans = (cv, t) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.52;
  ctx.drawImage(sceneLayer('b2:fin_wickans', W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, hz, [[0,'#6a84a0'],[.6,'#b8c0c0'],[1,'#e8dcc0']]); x.fillRect(0, 0, W, hz + 2); glow(x, W*.3, hz*.3, W*.5, '#fff4dc', .4); for (let i=0;i<3;i++) cloud(x, W*(.2 + i*.28), hz*(.25 + i*.12), W*.28, 3, '#ffffff', .1);
    x.fillStyle = '#9a9488'; x.beginPath(); x.moveTo(0, hz); for (let px=0;px<=W + 10;px+=10) x.lineTo(px, hz - 3 - Math.max(0, Math.sin(px/70 + 2))*10); x.lineTo(W, hz + 2); x.lineTo(0, hz + 2); x.fill();
    x.fillStyle = vgrad(x, hz, H, [[0,'#c8b48a'],[.4,'#a88e64'],[1,'#5a4a32']]); x.fillRect(0, hz, W, H - hz);
    for (let i=0;i<70;i++){ const yy = hz + 4 + Math.pow(hash(i, 711), 1.3)*(H - hz), px = hash(i, 712)*W, d = (yy - hz)/(H - hz); ell(x, px, yy, 1 + d*4, .5 + d*1.3, `rgba(90,74,48,${(.2 + d*.3).toFixed(2)})`); }

    const w0 = W*.7, wt = hz - H*.2; x.fillStyle = vgrad(x, wt, hz + H*.06, [[0,'#d8ccb0'],[1,'#a8987a']]); x.fillRect(w0, wt, W - w0, hz + H*.06 - wt); for (let px=w0; px<W; px+=8) x.fillRect(px, wt - 4, 5, 4); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(w0, wt, 3, hz + H*.06 - wt);
    x.fillStyle = '#c8b898'; x.fillRect(W*.78, wt - H*.08, W*.08, H*.08 + 2); for (let px=W*.78; px<W*.86; px+=6) x.fillRect(px, wt - H*.08 - 3, 4, 3);
    x.fillStyle = '#2a2016'; x.beginPath(); x.moveTo(W*.795, hz + H*.06); x.lineTo(W*.795, hz - H*.07); x.arc(W*.82, hz - H*.07, W*.025, Math.PI, 0); x.lineTo(W*.845, hz + H*.06); x.fill();
    x.fillStyle = 'rgba(200,180,140,.35)'; x.beginPath(); x.moveTo(W*.8, hz + H*.06); x.lineTo(W*.84, hz + H*.06); x.lineTo(W*.5, H); x.lineTo(W*.2, H); x.closePath(); x.fill();
  }), 0, 0, W, H);

  for (let i=0;i<5;i++){ const k = ((t*mo/30000 + i*.2) % 1); ell(ctx, W*(.6 - k*.4), hz + H*.1 - k*H*.02, 20 + k*24, 4 + k*3, `rgba(220,200,160,${(.18*Math.sin(k*Math.PI)).toFixed(3)})`); }
  for (let i=0;i<16;i++){ const k = i/16, cx = lerp(W*.78, W*.34, k) + (hash(i, 721) - .5)*W*.04, cy = hz + H*(.2 - k*.06) + hash(i, 722)*H*.06, child = hash(i, 723) > .55 && i > 1, s = (child ? .62 : .8)*(1.2 - k*.4); b2Rider(ctx, cx, cy, s*1.6, i === 0 ? '#1a120c' : '#2a1e14', -1, Math.floor(t*mo/140 + i) % 2, i === 0); }
  for (let i=0;i<22;i++){ const k = hash(i, 731), cx = lerp(W*.72, W*.3, k) + (hash(i, 732) - .5)*W*.06, cy = hz + H*(.36 - k*.1) + hash(i, 733)*H*.05, s = 1.1 - k*.4; b2Cattle(ctx, cx, cy, s*1.3, i%3 ? '#4a3626' : '#6a5038', hash(i, 734) > .7, -1); }
  const sq = sceneSquad(); squadLine(sq, -1, (id, i) => drawFigure(ctx, id, W*.06 + i*Math.min(30, W*.36/sq.length), H*.96 - (i%2)*3, 2.1, t, {phase:i, dir:-1}));
  vign(ctx, W, H, .45, .5); };
SCENEX.b2_fin_desert = (cv, t) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.5;
  const road = k => [lerp(W*.86, W*.34, Math.pow(k, .7)) + Math.sin(k*7)*W*.04*(1 - k), lerp(H*1.02, hz + 2, Math.pow(k, .5))];
  ctx.drawImage(sceneLayer('b2:fin_desert', W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, hz, [[0,'#7a96b0'],[.6,'#c8ccc8'],[1,'#ece2c8']]); x.fillRect(0, 0, W, hz + 2); glow(x, W*.5, -H*.05, W*.7, '#fffcf0', .5);
    for (let r=0;r<3;r++){ x.fillStyle = ['#a89880', '#8e7a5e', '#76634a'][r]; x.beginPath(); x.moveTo(0, hz + r*H*.03); for (let px=0;px<=W + 8;px+=8) x.lineTo(px, hz + r*H*.03 - 4 - Math.max(0, Math.sin(px/(50 + r*14) + r*2.1))*(16 + r*8) - Math.max(0, Math.sin(px/23 + r))*4); x.lineTo(W, hz + H*.2); x.lineTo(0, hz + H*.2); x.fill(); }
    x.fillStyle = vgrad(x, hz + H*.08, H, [[0,'#b89c70'],[.5,'#a08458'],[1,'#5a4830']]); x.fillRect(0, hz + H*.08, W, H - hz - H*.08);
    for (let i=0;i<80;i++){ const yy = hz + H*.1 + Math.pow(hash(i, 741), 1.3)*(H - hz - H*.1), px = hash(i, 742)*W, d = (yy - hz)/(H - hz); ell(x, px, yy, 1 + d*4, .5 + d*1.3, `rgba(80,64,40,${(.2 + d*.3).toFixed(2)})`); }
    x.strokeStyle = 'rgba(226,206,164,.55)'; x.lineCap = 'round'; for (let i=0;i<30;i++){ const [px, py] = road(i/30), [qx, qy] = road((i + 1)/30); x.lineWidth = lerp(26, 2, i/30); x.beginPath(); x.moveTo(px, py); x.lineTo(qx, qy); x.stroke(); } x.lineCap = 'butt';

    const w0 = W*.82, wt = H*.3; x.fillStyle = vgrad(x, wt, H*.74, [[0,'#e0d4b8'],[1,'#b4a482']]); x.fillRect(w0, wt, W - w0, H*.74 - wt); for (let px=w0; px<W; px+=8) x.fillRect(px, wt - 5, 5, 5); x.fillStyle = 'rgba(0,0,0,.16)'; x.fillRect(w0, wt, 3, H*.74 - wt);
    x.fillStyle = '#3a2e20'; x.beginPath(); x.moveTo(W*.88, H*.74); x.lineTo(W*.88, H*.56); x.arc(W*.91, H*.56, W*.03, Math.PI, 0); x.lineTo(W*.94, H*.74); x.fill();
  }), 0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter'; glow(ctx, W*.5, 0, W*.7, '#fff8e0', .12); ctx.globalCompositeOperation = 'source-over';

  const sq = sceneSquad(), n = sq.length; squadLine(sq, -1, (id, i) => { const [px, py] = road(.42 + (n - 1 - i)*.03); drawFigure(ctx, id, px, py, 1 - (n - 1 - i)*.04, t, {phase:i, dir:-1}); });
  vign(ctx, W, H, .4, .5); };

 


SCENEX.b2_balahn = (cv, t) => { const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.5, vx = W*.74, fl = b2Fl(t);
  const R = u => [lerp(W*.36, vx, Math.pow(u, .7)), lerp(H*.86, hz + 1, Math.pow(u, .5))];
  ctx.drawImage(sceneLayer('b2:balahn', W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, hz, [[0,'#1c1a2c'],[.4,'#4a3046'],[.75,'#c06a48'],[1,'#f0b070']]); x.fillRect(0, 0, W, hz + 2);
    glow(x, vx + W*.02, hz, W*.45, '#ffb070', .45); glow(x, vx + W*.02, hz, W*.1, '#fff0c8', .5);
    for (let i=0;i<5;i++) cloud(x, W*(.08 + i*.2), hz*(.22 + (i%3)*.14), W*.3, 3, i%2 ? '#8a4a4a' : '#3a2a3a', .18);
    x.fillStyle = 'rgba(200,214,224,.5)'; x.fillRect(vx - W*.02, hz - 1.4, W*.3, 1.6); glow(x, vx + W*.12, hz, W*.14, '#e8eef0', .25);
    for (let i=0;i<9;i++){ const dx = vx - W*.06 + i*W*.017, dh = H*(.012 + hash(i, 92)*.018); x.fillStyle = 'rgba(150,118,110,.7)'; x.fillRect(dx, hz - H*.02 - dh, W*.014, dh); if (hash(i, 93) > .5) { x.beginPath(); x.ellipse(dx + W*.007, hz - H*.02 - dh, W*.007, W*.007, 0, Math.PI, 0); x.fill(); } }
    b7Walls(x, vx - W*.07, vx + W*.08, hz, H*.022, '#a89080', 'rgba(255,220,180,.5)', 91, vx);
    x.fillStyle = vgrad(x, hz, H, [[0,'#5a3e34'],[.3,'#3a2a24'],[1,'#120c0a']]); x.fillRect(0, hz, W, H - hz);
    for (let i=0;i<8;i++){ const u = .2 + i*.1, [px, py] = R(u), s = .4 + (py - hz)/(H - hz)*2.6, side = i%2 ? 1 : -1; b7Mound(x, px + side*(18 + hash(i, 3)*14)*s, py + 1, 14*s, 4*s, '#3a2a22', 'rgba(255,170,110,.3)', 60 + i, 'rgba(40,28,20,.8)'); }
    x.lineCap = 'round'; for (let i=0;i<=40;i++){ const [px, py] = R(i/40), [qx, qy] = R((i + 1)/40), d = (py - hz)/(H - hz); x.strokeStyle = `rgba(190,140,110,${(.3 + d*.3).toFixed(2)})`; x.lineWidth = 1.4 + d*26; x.beginPath(); x.moveTo(px, py); x.lineTo(qx, qy); x.stroke(); } x.lineCap = 'butt';
    for (let i=0;i<80;i++){ const yy = hz + 3 + Math.pow(hash(i, 21), 1.3)*(H - hz), px = hash(i, 22)*W, d = (yy - hz)/(H - hz); ell(x, px, yy, 1 + d*4, .5 + d*1.2, `rgba(20,12,10,${(.2 + d*.3).toFixed(2)})`); }

    const vb = H*.74; x.fillStyle = '#22160f'; x.beginPath(); x.moveTo(0, vb + 8); x.quadraticCurveTo(W*.2, vb - 10, W*.44, vb + 6); x.lineTo(W*.44, H); x.lineTo(0, H); x.fill();
    for (let i=0;i<14;i++){ const bx = W*(-.02 + i*.032 + hash(i, 31)*.02), bw = W*(.03 + hash(i, 32)*.03), bh = H*(.05 + hash(i, 33)*.07), by = vb - 4 + Math.abs(i - 6)*1.4; x.fillStyle = i%2 ? '#3a2618' : '#30200f'; x.fillRect(bx, by - bh, bw, bh + 8); x.fillStyle = 'rgba(255,170,110,.22)'; x.fillRect(bx, by - bh, bw, 1.2); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(bx + bw*.7, by - bh, bw*.3, bh + 8);
      if (hash(i, 34) > .55) { x.fillStyle = '#ffb060'; x.fillRect(bx + bw*.3, by - bh*.45, bw*.18, bh*.3); glow(x, bx + bw*.39, by - bh*.3, 9, '#ff9040', .35); } }
    x.fillStyle = '#2a1a10'; x.fillRect(0, vb + 2, W*.44, H*.04); for (let px=0; px<W*.44; px+=7) x.fillRect(px, vb - 1, 4, 3);

    for (let i=0;i<46;i++){ const cx = W*(hash(i, 41)*1.02), cy = hz + H*.06 + Math.pow(hash(i, 42), .8)*H*.38, s = .4 + (cy - hz)/H*2.2; if (cx < W*.44 && cy < vb + 8 && cy > vb - H*.14) continue; x.fillStyle = 'rgba(20,12,10,.92)'; x.fillRect(cx - 6*s, cy - 6*s, 12*s, 4*s); x.beginPath(); x.ellipse(cx, cy - 6*s, 6*s, 4.4*s, 0, Math.PI, 0); x.fill(); x.fillRect(cx - 5*s, cy - 2*s, 1.6*s, 2*s); x.fillRect(cx + 3.4*s, cy - 2*s, 1.6*s, 2*s); }
    b2Crowd(x, 220, i => { const cx = W*hash(i, 51), cy = hz + H*.05 + Math.pow(hash(i, 52), .9)*H*.4; return [cx, cy, .4 + (cy - hz)/H*2.4]; }, 'rgba(18,12,10,.9)', 53);
    for (let i=0;i<16;i++){ const fx = W*hash(i, 61), fy = hz + H*.06 + Math.pow(hash(i, 62), .8)*H*.34; glow(x, fx, fy, 6 + (fy - hz)/H*16, '#ff8a40', .4); x.fillStyle = '#ffc070'; x.fillRect(fx - .6, fy - 1, 1.3, 1.3); }
    b2Column(x, W, H, k => R(.05 + k*.2), 30, 'rgba(20,12,10,.85)', null);
  }), 0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter'; for (let i=0;i<16;i++){ const fx = W*hash(i, 61), fy = hz + H*.06 + Math.pow(hash(i, 62), .8)*H*.34; glow(ctx, fx, fy - 2, 4 + (fy - hz)/H*10, '#ffa050', .16*(mo ? .8 + .2*Math.sin(t/140 + i*2.1) : 1)); } ctx.globalCompositeOperation = 'source-over';
  for (let i=0;i<10;i++) b2Smoke(ctx, t*mo, W*hash(i, 61), hz + H*.06 + Math.pow(hash(i, 62), .8)*H*.34 - 2, H*.2, 5, '#2a1a1a', .12, i + 40, .6);
  b2Wheel(ctx, t*mo, W*.5, H*.18, W*.16, H*.04, 6, .7, 'rgba(20,12,16,.7)', 29);
  const sq = marchOrder(sceneSquad()); sq.forEach((id, i) => drawFigure(ctx, id, W*.06 + i*Math.min(30, W*.42/sq.length), H*.96 - (i%2)*3, 2.1, t, {phase:i, dir:1}));
  ctx.fillStyle = 'rgba(30,12,14,.25)'; ctx.fillRect(0, H*.76, W, H*.24); ctx.globalCompositeOperation = 'lighter'; glow(ctx, W*.3, H*.9, W*.3, '#ff8a40', .05*fl); ctx.globalCompositeOperation = 'source-over';
  vign(ctx, W, H, .7, .5); };





function b2ArenNorth(cv, t, m){ const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, hz = H*.46, vx = W*.56, bx = W*.42, by = hz + H*.08, sortie = m === 'sortie';
  const R = u => [lerp(W*.5, vx, Math.pow(u, .55)), lerp(H*.98, hz + 1, Math.pow(u, .42))], RW = u => lerp(W*.13, 1.2, Math.pow(u, .45)), SC = py => .25 + (py - hz)/(H - hz)*2.2;
  ctx.drawImage(sceneLayer('b2:arennorth:' + m, W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, hz, sortie ? [[0,'#4a5a7a'],[.5,'#b8a490'],[.85,'#ecc890'],[1,'#f4d8a4']] : [[0,'#9aa8b4'],[.5,'#d8d8cc'],[1,'#f4ecd8']]); x.fillRect(0, 0, W, hz + 2);
    if (sortie) { glow(x, W*.96, hz*.8, W*.5, '#ffd8a0', .5); glow(x, W*.96, hz*.8, 16, '#fff4dc', .8); for (let i=0;i<4;i++) cloud(x, W*(.1 + i*.24), hz*(.2 + (i%2)*.2), W*.3, 2, '#fff0dc', .12); }
    else { glow(x, W*.5, -H*.05, W*.7, '#ffffff', .6); for (let i=0;i<3;i++) cloud(x, W*(.2 + i*.3), hz*(.3 + i*.12), W*.3, 3, '#ffffff', .1); }
    x.fillStyle = sortie ? '#8a7466' : '#b4aa98'; x.beginPath(); x.moveTo(0, hz); for (let px=0;px<=W + 8;px+=8) x.lineTo(px, hz - 1 - Math.max(0, Math.sin(px/40 + 1) - .3)*6 - Math.max(0, Math.sin(px/90 + 4))*5); x.lineTo(W, hz + 2); x.lineTo(0, hz + 2); x.fill();
    x.fillStyle = vgrad(x, hz, H, sortie ? [[0,'#a08868'],[.35,'#7a6448'],[1,'#3a2c1c']] : [[0,'#d0c0a0'],[.35,'#b09a74'],[1,'#6a5838']]); x.fillRect(0, hz, W, H - hz);
    for (let i=0;i<110;i++){ const yy = hz + 3 + Math.pow(hash(i, 21), 1.3)*(H - hz), px = hash(i, 22)*W, d = (yy - hz)/(H - hz); ell(x, px, yy, 1 + d*4, .4 + d*1.3, `rgba(60,46,28,${(.16 + d*.26).toFixed(2)})`); }
    for (let i=0;i<12;i++){ const u = .12 + i*.07, [px, py] = R(u), s = SC(py), side = i%2 ? 1 : -1; if (Math.abs(px + side*(26 + hash(i, 3)*30)*s - bx) < W*.08 && Math.abs(py - by) < H*.05) continue; b7Mound(x, px + side*(26 + hash(i, 3)*30)*s, py, 13*s, 4*s, sortie ? '#6a5a40' : '#9a8a64', sortie ? 'rgba(255,220,160,.35)' : 'rgba(255,250,230,.3)', 70 + i, sortie ? 'rgba(70,56,36,.7)' : 'rgba(110,96,64,.6)'); }
    b7Mound(x, bx, by, W*.06, H*.05, sortie ? '#6a5a40' : '#9a8a64', sortie ? 'rgba(255,220,160,.4)' : 'rgba(255,250,230,.35)', 33, sortie ? 'rgba(70,56,36,.8)' : 'rgba(110,96,64,.7)');
    x.fillStyle = vgrad(x, hz, H, sortie ? [[0,'rgba(220,196,150,.3)'],[1,'rgba(150,126,92,.45)']] : [[0,'rgba(240,230,206,.3)'],[1,'rgba(196,180,146,.45)']]); x.beginPath(); for (let i=0;i<=30;i++){ const [px, py] = R(i/30); i ? x.lineTo(px - RW(i/30)/2, py) : x.moveTo(px - RW(i/30)/2, py); } for (let i=30;i>=0;i--){ const [px, py] = R(i/30); x.lineTo(px + RW(i/30)/2, py); } x.closePath(); x.fill();
    if (!sortie) { for (let i=0;i<70;i++){ const a = hash(i, 41)*6.283, px = W*.86 + Math.cos(a)*W*.06, py = hz - 2 + Math.sin(a)*1.6 - Math.max(0, -Math.sin(a))*3; x.fillStyle = 'rgba(80,66,56,.7)'; x.fillRect(px, py - 1, .8, 1.2); } x.fillStyle = 'rgba(110,96,84,.5)'; x.fillRect(W*.83, hz - 1.4, W*.06, 1.2); }
    else for (let i=0;i<160;i++){ const px = vx - W*.14 + hash(i, 43)*W*.34, py = hz + 1 + hash(i, 44)*H*.03; x.fillStyle = 'rgba(40,30,26,.7)'; x.fillRect(px, py - 1.6, .9, 1.6); }

    const lit = sortie ? 'rgba(255,220,170,.2)' : 'rgba(255,250,236,.22)', st = sortie ? '#4a3a2c' : '#8a7c66';
    x.fillStyle = st; x.fillRect(0, H*.9, W, H*.1); [[-.02, .12], [.84, .18]].forEach(([u, w]) => { x.fillStyle = st; x.fillRect(W*u, H*.66, W*w, H*.26); x.fillStyle = lit; x.fillRect(W*u, H*.66, W*w, 1.4); x.fillStyle = 'rgba(0,0,0,.18)'; x.fillRect(W*(u + w) - W*.012, H*.66, W*.012, H*.26); });
    x.fillStyle = lit; x.fillRect(0, H*.9, W, 1.4); x.fillStyle = 'rgba(0,0,0,.2)'; for (let i=0;i<9;i++) x.fillRect(W*(i*.12), H*.9, 1, H*.1);
  }), 0, 0, W, H);
  if (sortie) {
    const N = 150; for (let i=0;i<N;i++){ const u = ((hash(i, 51)*.55 + t*mo/60000) % .55) + .02, [px0, py] = R(u), s = SC(py), px = px0 + (hash(i, 52) - .5)*RW(u)*.6, horse = u > .3;
      if (horse) b2Rider(ctx, px, py, s*.55, 'rgba(40,32,28,.95)', 1, Math.floor(t*mo/120 + i) % 2, hash(i, 53) > .6); else { ctx.fillStyle = 'rgba(46,38,34,.95)'; ctx.fillRect(px - s, py - 5*s, 2*s, 5*s); ctx.beginPath(); ctx.arc(px, py - 5.8*s, s*.9, 0, 7); ctx.fill(); ctx.fillRect(px + .8*s, py - 10*s, .4*s, 6*s); }
      ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,230,170,.5)'; ctx.fillRect(px - .4*s, py - (horse ? 9 : 6.4)*s*(horse ? .55 : 1) - .6*s, s*.8, s*.6); ctx.globalCompositeOperation = 'source-over'; }
    for (let i=0;i<8;i++){ const u = ((i/8*.55 + t*mo/60000) % .55) + .02, [px, py] = R(u), s = SC(py); ctx.fillStyle = '#2a2018'; ctx.fillRect(px + 3*s, py - 14*s, .6*s, 14*s); ctx.fillStyle = i%2 ? '#b03a24' : '#d8b860'; ctx.fillRect(px + 3.6*s, py - 14*s, 4*s, 2.6*s); }
    for (let i=0;i<14;i++){ const k = ((t*mo/8000 + hash(i, 61)) % 1), [px, py] = R(.05 + hash(i, 62)*.6), s = SC(py); ell(ctx, px + 4 + k*8, py - 4 - k*16*s, 10 + k*24*s, 3 + k*6*s, `rgba(240,210,150,${(.2*Math.sin(k*Math.PI)).toFixed(3)})`); } }
  else { const L = sceneLayer('b2:arennorth:' + m, W, H, () => {}), dpr = L.width / W; if (mo) for (let y=Math.floor(hz - 10); y<hz + 20; y+=2){ const off = Math.sin(t/170 + y*.7)*1.6*Math.sin((y - hz + 10)/30*Math.PI); ctx.drawImage(L, 0, y*dpr, L.width, 2*dpr, off, y, W, 2); }
    b2Wheel(ctx, t*mo, W*.86, hz - H*.1, W*.06, H*.03, 7, .5, 'rgba(60,50,46,.6)', 47); }
  const sq = marchOrder(sceneSquad()); sq.forEach((id, i) => drawFigure(ctx, id, W*.16 + i*Math.min(28, W*.46/sq.length), H*.975 + (i%2)*2, 2.1, t, {still:true, dir:1}));
  ctx.fillStyle = sortie ? '#4a3a2c' : '#8a7c66'; ctx.fillRect(0, H*.955, W, H*.05); ctx.fillStyle = sortie ? 'rgba(255,220,170,.14)' : 'rgba(255,250,236,.18)'; ctx.fillRect(0, H*.955, W, 1);
  if (!sortie) { ctx.globalCompositeOperation = 'lighter'; glow(ctx, W*.5, 0, W*.8, '#fffbe8', .12); ctx.globalCompositeOperation = 'source-over'; }
  vign(ctx, W, H, sortie ? .5 : .4, .48); }
SCENEX.b2_aren_sortie = (cv, t) => b2ArenNorth(cv, t, 'sortie');
SCENEX.b2_aren_noon = (cv, t) => b2ArenNorth(cv, t, 'noon');





function b2ArenCity(cv, t, m){ const {ctx, W, H} = sceneFit(cv), mo = REDUCE() ? 0 : 1, fl = b2Fl(t), wb = H*.5, gy = H*.6, fx = W*.5, fy = H*.74;
  const P = {day:{sky:[[0,'#5a7ea4'],[1,'#c8d8e0']], wall:'#c8b89a', wallD:'#8a7a62', house:['#d8c8aa','#c8b694','#e0d2b4'], shade:'rgba(60,50,40,.3)', ground:[[0,'#b8a684'],[1,'#7a6a50']], fig:'rgba(40,32,26,.92)'},
             dusk:{sky:[[0,'#0e1428'],[.7,'#2a2a4a'],[1,'#5a3a4a']], wall:'#4a4250', wallD:'#2a2430', house:['#4a4048','#3e3640','#544a50'], shade:'rgba(0,0,0,.35)', ground:[[0,'#3a3236'],[1,'#141012']], fig:'rgba(14,10,12,.95)'},
             dawn:{sky:[[0,'#3a4460'],[.6,'#a89aa0'],[1,'#e8c8a0']], wall:'#a89a8a', wallD:'#6a5e54', house:['#b8a898','#a89888','#c4b4a2'], shade:'rgba(40,30,30,.3)', ground:[[0,'#8a7a6a'],[1,'#3a3028']], fig:'rgba(34,28,26,.94)'}}[m];
  ctx.drawImage(sceneLayer('b2:arencity:' + m, W, H, (x, W, H) => {
    x.fillStyle = vgrad(x, 0, wb, P.sky); x.fillRect(0, 0, W, wb + 2);
    if (m === 'dusk') for (let i=0;i<50;i++){ x.fillStyle = `rgba(220,226,250,${(.15 + hash(i, 1)*.4).toFixed(2)})`; x.fillRect(hash(i, 2)*W, hash(i, 3)*wb*.6, 1, 1); }
    else glow(x, W*.86, wb*.4, W*.4, m === 'dawn' ? '#ffd8a0' : '#fffaf0', .4);

    x.fillStyle = P.wall; x.fillRect(0, H*.3, W, wb - H*.3 + H*.12); for (let px=0; px<W; px+=9) x.fillRect(px, H*.27, 5, H*.04); x.fillStyle = 'rgba(0,0,0,.12)'; for (let i=0;i<8;i++) x.fillRect(0, H*.34 + i*H*.03, W, .8);
    { const g = x.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(0,0,0,.28)'); g.addColorStop(.6, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(255,240,210,.08)'); x.fillStyle = g; x.fillRect(0, H*.27, W, gy - H*.27); x.fillStyle = vgrad(x, H*.3, gy, [[0,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.22)']]); x.fillRect(0, H*.3, W, gy - H*.3); }
    for (let i=0;i<14;i++){ const px = W*(.3 + hash(i, 4)*.42), py = H*.27; x.fillStyle = m === 'dusk' ? 'rgba(10,8,12,.9)' : 'rgba(50,40,34,.8)'; x.fillRect(px, py - 4, 1.4, 4); x.beginPath(); x.arc(px + .7, py - 4.6, .8, 0, 7); x.fill(); }
    const tx = W*.78; x.fillStyle = P.wall; x.fillRect(tx - W*.05, H*.08, W*.1, H*.4); for (let i=0;i<4;i++) x.fillRect(tx - W*.05 + i*W*.03, H*.05, W*.018, H*.04); x.fillStyle = P.wallD; x.fillRect(tx + W*.025, H*.08, W*.025, H*.4); x.fillStyle = '#1a1414'; x.fillRect(tx - 2, H*.16, 4, 8); x.fillRect(tx - 2, H*.28, 4, 8);
    x.fillStyle = '#100c0c'; x.beginPath(); x.moveTo(W*.14, gy); x.lineTo(W*.14, H*.42); x.arc(W*.2, H*.42, W*.06, Math.PI, 0); x.lineTo(W*.26, gy); x.fill();
    if (m === 'day') { glow(x, W*.2, H*.5, W*.06, '#e8d8b0', .3); }

    [[-.04, .22, 1], [.78, 1.04, -1]].forEach(([u0, u1, side], j) => { for (let i=0;i<4;i++){ const hx = W*(u0 + i*(u1 - u0)/4), hw = W*(u1 - u0)/4 + 2, hh = H*(.24 + hash(i, j + 5)*.12), base = gy + H*.06 + i*H*.02*side; x.fillStyle = P.house[(i + j)%3]; x.fillRect(hx, base - hh, hw, hh + H*.2); x.fillStyle = P.shade; x.fillRect(side > 0 ? hx + hw*.75 : hx, base - hh, hw*.25, hh + H*.2);
      for (let k=0;k<2;k++){ const wx = hx + hw*(.2 + k*.4), wy = base - hh*(.7 - k*.0); x.fillStyle = m === 'dusk' && hash(i, j + k + 9) > .4 ? '#ffb060' : '#3a2a20'; x.fillRect(wx, wy, hw*.16, hh*.18); if (m === 'dusk' && hash(i, j + k + 9) > .4) glow(x, wx + hw*.08, wy + hh*.09, 8, '#ff9a40', .3); } } });

    x.fillStyle = vgrad(x, gy, H, P.ground); x.fillRect(0, gy, W, H - gy); x.strokeStyle = 'rgba(0,0,0,.12)'; x.lineWidth = .8; for (let i=0;i<8;i++){ const yy = gy + Math.pow(i/8, 1.6)*(H - gy); x.beginPath(); x.moveTo(0, yy); x.lineTo(W, yy); x.stroke(); }
    x.fillStyle = 'rgba(0,0,0,.14)'; x.beginPath(); x.moveTo(0, gy); x.lineTo(W*.22, gy); x.lineTo(W*.36, H); x.lineTo(0, H); x.fill();
    ell(x, fx, fy, W*.07, H*.025, 'rgba(0,0,0,.25)'); x.fillStyle = P.wallD; x.fillRect(fx - W*.065, fy - H*.03, W*.13, H*.03); ell(x, fx, fy - H*.03, W*.065, H*.016, P.wall); ell(x, fx, fy - H*.03, W*.054, H*.011, m === 'dusk' ? '#2a3440' : '#7a98a8'); x.fillStyle = P.wallD; x.fillRect(fx - 1.6, fy - H*.1, 3.2, H*.07); ell(x, fx, fy - H*.1, 5, 2, P.wall);
    if (m === 'day') {
      for (let r=0;r<6;r++) for (let i=0;i<14;i++){ const px = W*(.56 + i*.026) + r*2, py = gy + H*.03 + r*H*.035, s = .8 + r*.12; x.fillStyle = '#5a4a3e'; x.fillRect(px - s, py - 6*s, 2*s, 6*s); x.fillStyle = '#c8c0b0'; x.beginPath(); x.arc(px, py - 6.8*s, s, Math.PI, 0); x.fill(); x.fillStyle = '#8a2a1e'; x.fillRect(px - s, py - 4*s, 2*s, .8*s); x.fillStyle = '#2a2018'; x.fillRect(px + 1.2*s, py - 11*s, .4*s, 9*s); }
      b2Crowd(x, 160, i => { const k = hash(i, 71), cx = lerp(W*.2, W*.42, k) + (hash(i, 72) - .5)*W*.12*k, cy = lerp(gy, H*.96, k*k); return [cx, cy, .6 + k*1.6]; }, P.fig, 73, ['#5a4a3a', '#4a3a30', '#6a5a44', '#4a4048']); }
    if (m === 'dusk') {
      for (let r=0;r<4;r++) for (let i=0;i<10;i++){ const px = W*(.38 + i*.026) + r*3, py = gy + H*.06 + r*H*.04, s = .9 + r*.12; x.fillStyle = '#5a1a14'; x.fillRect(px - s, py - 6*s, 2*s, 6*s); x.fillStyle = 'rgba(220,90,60,.6)'; x.fillRect(px - s, py - 6*s, .8*s, 5*s); x.fillStyle = '#1a1210'; x.beginPath(); x.arc(px, py - 6.8*s, s, 0, 7); x.fill(); }
      for (let i=0;i<22;i++){ const a = i/22*6.283, px = W*.5 + Math.cos(a)*W*.2, py = gy + H*.12 + Math.sin(a)*H*.08, s = .9 + (py - gy)/H*1.6; x.fillStyle = '#121014'; x.fillRect(px - s, py - 6*s, 2*s, 6*s); x.beginPath(); x.arc(px, py - 6.8*s, s, 0, 7); x.fill(); x.fillRect(px + 1.2*s, py - 11*s, .4*s, 10*s); }
      for (let i=0;i<9;i++){ const px = W*(.42 + hash(i, 81)*.22), py = gy + H*(.2 + hash(i, 82)*.04); x.strokeStyle = 'rgba(200,190,170,.7)'; x.lineWidth = .8; x.beginPath(); x.moveTo(px, py); x.lineTo(px + 6, py - 1); x.stroke(); } }
    if (m === 'dawn') {
      for (let r=0;r<7;r++) for (let i=0;i<20;i++){ const px = W*(.3 + i*.034) + (r%2)*3, py = gy + H*.02 + r*H*.045, s = .7 + r*.16; x.fillStyle = '#4a3e36'; x.fillRect(px - s, py - 6*s, 2*s, 6*s); x.fillStyle = '#b8b0a4'; x.beginPath(); x.arc(px, py - 6.8*s, s, Math.PI, 0); x.fill(); x.fillStyle = '#2a2018'; x.fillRect(px + 1.2*s, py - 12*s, .4*s, 10*s); }
      for (let i=0;i<9;i++) b2Rider(x, W*(.2 + i*.035), gy + H*.02, .55, '#3a2e26', -1, 0, true);
      b2Rider(x, W*.47, gy + H*.1, .9, '#e8e4dc', -1, 0, false); x.fillStyle = '#d8b050'; x.fillRect(W*.47 - 1.4, gy + H*.1 - 13, 2.8, 4);
      for (let i=0;i<6;i++){ const px = W*(.6 + i*.06), py = gy + H*.04; x.fillStyle = '#2a2018'; x.fillRect(px, py - 22, .8, 22); x.fillStyle = i%2 ? '#d8b860' : '#8a2a1e'; x.fillRect(px + .8, py - 22, 5, 3); } }
  }), 0, 0, W, H);
  if (m === 'dusk') { ctx.globalCompositeOperation = 'lighter'; [[.3, .62], [.7, .62], [.5, .56]].forEach(([u, v], i) => { const f = mo ? .85 + .15*Math.sin(t/150 + i*2) : 1; glow(ctx, W*u, H*v, W*.18, '#ffa050', .22*f); glow(ctx, W*u, H*v, 6, '#ffe0a0', .8*f); }); ctx.globalCompositeOperation = 'source-over'; [[.3, .62], [.7, .62], [.5, .56]].forEach(([u, v]) => { ctx.fillStyle = '#100c0c'; ctx.fillRect(W*u - .6, H*v, 1.2, gy + H*.1 - H*v); }); }
  if (m === 'day') for (let i=0;i<5;i++){ const k = ((t*mo/2400 + i/5) % 1); ctx.fillStyle = `rgba(230,240,250,${(.4*Math.sin(k*Math.PI)).toFixed(2)})`; ctx.fillRect(fx - 3 + hash(i, 91)*6, fy - H*.1 + k*H*.06, 1, 2); }
  const sq = marchOrder(sceneSquad()); sq.forEach((id, i) => drawFigure(ctx, id, W*.06 + i*Math.min(30, W*.42/sq.length), H*.96 - (i%2)*3, 2.1, t, {phase:i, dir:1}));
  if (m === 'dusk') { ctx.fillStyle = 'rgba(6,6,16,.35)'; ctx.fillRect(0, H*.78, W, H*.22); ctx.globalCompositeOperation = 'lighter'; glow(ctx, W*.3, H*.9, W*.3, '#ff9a40', .05*fl); ctx.globalCompositeOperation = 'source-over'; }
  vign(ctx, W, H, m === 'dusk' ? .75 : .45, .5); }
['day', 'dusk', 'dawn'].forEach(m => { SCENEX['b2_aren_city_' + m] = (cv, t) => b2ArenCity(cv, t, m); });

 
SCENEX.b2_aren_way_dusk = (cv, t) => SCENEX.b2_aren_way(cv, t, true);
