// The player counter (v13.69.0; David, Nov 24, 2026: "is our counter working to show installs etc", "yes let's do both"; src/011b_count.js).
// A test browser never counts and never loads a counter's script; a chapter start and a finale still run with the counter's calls in them;
// every request the page makes goes nowhere near goatcounter.com or cloudflareinsights.com.
import { server, browser, openGame } from './page.mjs';
const srv = await server(); const br = await browser(); let fail = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fail = 1; };
const { page, errors } = await openGame(br, srv.url, { fast:true, width:412, height:915 });
const hits = []; page.on('request', q => { if (/goatcounter|cloudflareinsights|zgo\.at/.test(q.url())) hits.push(q.url()); });
const r = await page.evaluate(async () => { const wait = ms => new Promise(r => setTimeout(r, ms));
  const o = { on: countOn, fn: typeof ftrCount, cf: !!document.querySelector('script[data-cf-beacon]') };
  setBook('gotm'); S = newState('Hask'); S.picksDue = []; migrate(S); save(); startChapter(1); await wait(300); o.intro = view;
  showFinale(0); await wait(300); o.fin = view; o.book = countBook(); return o; });
ok(r.fn === 'function' && r.on === false, 'the counter exists and is off in a test browser');
ok(!r.cf, 'no Cloudflare beacon in a test browser');
ok(r.intro === 'intro' && r.fin === 'finale' && r.book === 'gotm', 'a chapter start and a finale run with the counter in them ' + JSON.stringify(r));
ok(!hits.length, 'nothing sent to a counter ' + hits.join(' '));
ok(!errors.length, 'no page errors ' + errors.join(' | '));
/* v13.102.2: the prologue's steps, each once for a sergeant, in order, and none once Chapter One has begun or in another book */
const pr = await page.evaluate(async () => { const wait = ms => new Promise(r => setTimeout(r, ms)), got = []; const real = ftrCount; ftrCount = (p, t) => { got.push(p + '|' + t); };
  setBook('gotm'); S = newState('Pro'); S.picksDue = []; migrate(S); save();
  const run = () => { talk('intro_tat'); $('#sheet').hidden = true; startExplore(); talk('approach'); startBattle('deserters'); startBattle('deserters', {stage:2}); lose(); talk('deep1'); startBattle('stone'); lose(); talk('journal'); talk('final'); };
  run(); const one = got.slice(); run(); const again = got.length - one.length; B = null;
  S.chapter = 1; proSeen.clear(); talk('final'); startExplore('pale'); const later = got.length - one.length - again;
  S = newStateDG('Two'); S.chapter = 0; proSeen.clear(); proMark('talk:final'); const other = got.length - one.length - again - later; ftrCount = real; await wait(50); return { one, again, later, other }; });
ok(pr.one.map(x => x.split('|')[0].replace('/book/gotm/', '')).join() === 'p1-tattersail,p2-camp,p3-tunnel,p4-first-fight,p5-second-ground,p-lost-first-fight,p6-past-the-deserters,p7-stonebound,p-lost-stonebound,p8-journal,p9-back-to-her', 'the prologue counts its steps in order ' + pr.one.join('  '));
ok(!pr.again && !pr.later && !pr.other, 'each step once for a sergeant, never after the prologue or in another book ' + JSON.stringify([pr.again, pr.later, pr.other]));
ok(!pr.one.some(x => /Pro\b.*Pro\b|Sergeant/.test(x)), 'nothing from the save in them');
/* v13.103.1: munitions, once a fight: used or none, each kind once; a second ground is the same fight; a skipped fight sends nothing */
const mu = await page.evaluate(async () => { const got = []; const real = ftrCount; ftrCount = p => got.push(p);
  setBook('gotm'); S = newState('Mun'); migrate(S); const keepB = B; B = null;
  munStart(); munThrown('cusser'); munThrown('cusser'); munThrown('sharper'); munEnd();
  munStart(); munEnd();
  munStart(0); munThrown('smoker'); munStart(2); munEnd();
  B = {skipped:true}; munStart(); munEnd(); B = keepB; munEnd();
  ftrCount = real; return got; });
ok(mu.join() === '/munitions/gotm/used,/munitions/gotm/cusser,/munitions/gotm/sharper,/munitions/gotm/none,/munitions/gotm/used,/munitions/gotm/smoker', 'munitions counted once a fight, with their kinds ' + mu.join(' '));
/* v13.80.2: the About page counts too (a visit, Play now, Copy link), and the same rules hold there */
const ap = await br.newPage(); const aerr = []; const ahits = [];
ap.on('pageerror', e => aerr.push(e.message)); ap.on('request', q => { if (/goatcounter|cloudflareinsights|zgo\.at/.test(q.url())) ahits.push(q.url()); });
await ap.goto(`http://127.0.0.1:${srv.port}/about/`, { waitUntil: 'load' }); await ap.waitForTimeout(400);
const ar = await ap.evaluate(() => ({ has: !!window.ftrAboutCount, on: window.ftrAboutCount && window.ftrAboutCount.on }));
await ap.click('#copy').catch(() => {}); await ap.waitForTimeout(200);
ok(ar.has && ar.on === false, 'the About page has its counter, off in a test browser');
ok(!ahits.length, 'the About page sends nothing to a counter ' + ahits.join(' '));
ok(!aerr.length, 'no About page errors ' + aerr.join(' | '));
await br.close(); srv.kill(); process.exit(fail);
