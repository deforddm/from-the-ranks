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
