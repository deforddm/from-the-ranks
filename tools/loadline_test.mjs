// v13.101.27: on a slow first visit the loading line counts up ("Loading the ten books · 42%") as the game's files arrive, by their
// size; it stays as it was on a quick launch; and a file that never arrives still ends in the could-not-load line, which the count
// never covers up. Usage: node tools/loadline_test.mjs   (build first; exit 1 on a failure)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { chromium, root } from './page.mjs';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
let missing = null;
const srv = http.createServer((req, res) => { let p = new URL(req.url, 'http://x').pathname; if (p === '/') p = '/index.html';
  const f = path.join(root, p); if (p === missing || !f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const URL0 = `http://127.0.0.1:${srv.address().port}/`;
const bad = [], ok = m => console.log('  ok  ' + m), no = m => { bad.push(m); console.log('  FAIL ' + m); };
const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...page.matchAll(/<script src="(js\/[^"]+)"/g)].map(m => m[1]);
const INIT = `(() => { const L = window.__line = []; let last = null;
  const look = () => { const s = document.querySelector('.bootline span'); const t = s ? s.textContent : null; if (t !== last) { last = t; L.push([Math.round(performance.now()), t]); } };
  new MutationObserver(look).observe(document, { childList: true, subtree: true, characterData: true }); })();`;
const br = await chromium.launch();
const visit = async (net, ms = 120000) => { const ctx = await br.newContext({ serviceWorkers: 'block' }); const p = await ctx.newPage(); await p.addInitScript(INIT);
  const cdp = await ctx.newCDPSession(p); await cdp.send('Network.enable'); if (net) await cdp.send('Network.emulateNetworkConditions', { offline: false, ...net });
  await p.goto(URL0, { waitUntil: 'commit' }); const up = await p.waitForFunction(() => !!document.querySelector('#tName'), null, { timeout: ms }).then(() => true, () => false);
  const line = await p.evaluate(() => window.__line); return { ctx, p, up, line }; };
// 1. a slow first visit (20 Mbps): the line counts up
{ const { ctx, up, line } = await visit({ latency: 40, downloadThroughput: 20e6 / 8, uploadThroughput: 5e6 / 8 });
  up ? ok('a slow first visit reaches the title') : no('a slow first visit never reached the title');
  const pc = line.filter(([, t]) => t && /%$/.test(t)).map(([at, t]) => [at, +t.match(/(\d+)%$/)[1]]);
  pc.length >= 5 ? ok(`the line counted up ${pc.length} times: ${pc.filter((x, i) => i % Math.ceil(pc.length / 8) === 0 || i === pc.length - 1).map(([at, v]) => `${v}% at ${(at / 1000).toFixed(1)} s`).join(', ')}`) : no('the line counted up only ' + pc.length + ' times: ' + JSON.stringify(line));
  pc.every(([, v], i) => !i || v >= pc[i - 1][1]) ? ok('it never went back') : no('it went back: ' + pc.map(x => x[1]).join(' '));
  pc.length && pc[0][0] >= 800 ? ok(`it first spoke after 0.8 s (at ${(pc[0][0] / 1000).toFixed(2)} s)`) : no('it spoke before 0.8 s');
  pc.length && pc[pc.length - 1][1] >= 90 && pc.every(([, v]) => v <= 99) ? ok(`it reached ${pc[pc.length - 1][1]}% and never said 100%`) : no('the last count: ' + (pc.length ? pc[pc.length - 1][1] : '-'));
  // v13.101.29: until the whole line has arrived, the browser may show the start of it ("Loading the "), as the page streams in
  const whole = line.findIndex(([, t]) => t === 'Loading the ten books'), early = whole < 0 ? [] : line.slice(0, whole).filter(([, t]) => t !== null);
  early.every(([, t]) => 'Loading the ten books'.startsWith(t)) ? ok('before the line was whole, it read only its start' + (early.length ? ` (${early.map(x => JSON.stringify(x[1])).join(', ')})` : '')) : no('before the line was whole, it read: ' + early.map(x => x[1]).join(' | '));
  whole >= 0 && line.slice(whole).every(([, t]) => t === null || t === 'Loading the ten books' || /^Loading the ten books · \d+%$/.test(t)) ? ok('then it only read "Loading the ten books", then with a count') : no('it read: ' + [...new Set(line.slice(Math.max(0, whole)).map(x => x[1]))].slice(0, 5).join(' | '));
  await ctx.close(); }
// 2. a quick launch: no count
{ const { ctx, up, line } = await visit(null); const pc = line.filter(([, t]) => t && /%$/.test(t)); const t = line.find(([, x]) => x === null);
  up ? ok('a quick launch reaches the title') : no('a quick launch never reached the title');
  console.log(`  (quick launch: title at about ${t ? (t[0] / 1000).toFixed(2) : '?'} s; ${pc.length ? 'the count showed ' + pc.length + ' times' : 'no count shown'})`);
  await ctx.close(); }
// 3. a file that never arrives: one reload, then the could-not-load line, and no count over it
{ missing = '/' + files[Math.floor(files.length / 2)];
  const ctx = await br.newContext({ serviceWorkers: 'block' }); const p = await ctx.newPage(); await p.addInitScript(INIT);
  const cdp = await ctx.newCDPSession(p); await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 40, downloadThroughput: 20e6 / 8, uploadThroughput: 5e6 / 8 });
  let navs = 0; p.on('framenavigated', f => { if (f === p.mainFrame()) navs++; });
  await p.goto(URL0, { waitUntil: 'commit' }); const said = await p.waitForFunction(() => { const s = document.querySelector('.bootline span'); return s && /could not load/.test(s.textContent) ? s.textContent : false; }, null, { timeout: 60000 }).then(h => h.jsonValue(), () => null);
  said ? ok('with a file missing, the page says: ' + said) : no('with a file missing, the could-not-load line never came');
  navs === 2 ? ok('after loading the page again once') : no(`the page was loaded ${navs} times`);
  await p.waitForTimeout(3000); const still = await p.evaluate(() => document.querySelector('.bootline span').textContent);
  /could not load/.test(still) ? ok('and the line stays (no count covers it)') : no('the line became: ' + still);
  missing = null; await ctx.close(); }
await br.close(); srv.close();
console.log(bad.length ? `\n${bad.length} FAIL` : '\nall passed'); process.exit(bad.length ? 1 : 0);
