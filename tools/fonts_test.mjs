// v13.101.25: the game's typefaces come from fonts/ on its own site. The page asks nothing of Google, the faces load, the service
// worker keeps the latin pieces so an offline launch has its typography, and a piece a page used (Greek) is carried into the next
// version's cache. v13.101.26: the title's six faces are preloaded, each fetched once and each one the title uses.
// Usage: node tools/fonts_test.mjs   (build first; exit 1 on a failure)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { browser as launch, root } from './page.mjs';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
const real = fs.readFileSync(path.join(root, 'sw.js'), 'utf8'), NOW = (real.match(/ftr-v[\w.]+/) || [])[0];
let swBody = real; const served = [];
const srv = http.createServer((req, res) => { const u = new URL(req.url, 'http://x'); let p = u.pathname; if (p === '/') p = '/index.html'; served.push(p);
  if (p === '/sw.js') { res.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-store' }); return res.end(swBody); }
  const f = path.join(root, p); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const URL0 = `http://127.0.0.1:${srv.address().port}/`;
const br = await launch(); const bad = [], ok = m => console.log('  ok  ' + m), no = m => { bad.push(m); console.log('  FAIL ' + m); };
const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const named = [...new Set([...page.matchAll(/url\((fonts\/[^)]+\.woff2)\)/g)].map(m => m[1]))], latin = named.filter(f => /-latin\.woff2$/.test(f));
named.length === 45 && latin.length === 9 ? ok(`the page names 45 font files, 9 of them latin`) : no(`the page names ${named.length} font files, ${latin.length} latin`);
const missing = named.filter(f => !fs.existsSync(path.join(root, f))); !missing.length ? ok('every font file the page names is in fonts/') : no('missing: ' + missing.join(', '));
/googleapis|gstatic/.test(page) ? no('index.html still names Google Fonts') : ok('index.html names no Google Fonts address');
const ctx = await br.newContext(); const p = await ctx.newPage(); const away = [];
await ctx.route(u => !String(u).startsWith(URL0), r => { away.push(r.request().url()); return r.abort(); });
const up = async () => { try { await p.waitForFunction(() => !!document.querySelector('#tName'), null, { timeout: 20000 }); return true; } catch (e) { return false; } };
const faces = () => p.evaluate(async () => { await document.fonts.ready; await new Promise(r => setTimeout(r, 300)); await document.fonts.ready;
  return [...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family.replace(/"/g, '')} ${f.style} ${f.weight}`).sort(); });
const pageFonts = [], said = []; p.on('request', r => { if (r.resourceType() === 'font') pageFonts.push(new URL(r.url()).pathname.slice(1)); }); p.on('console', m => said.push(m.text()));
await p.goto(URL0); (await up()) ? ok('first visit opens') : no('first visit did not open');
const f1 = await faces();
['IM Fell English SC normal 400', 'Alegreya Sans normal 400'].every(x => f1.some(y => y === x)) ? ok(`the title's faces load from the site (${f1.length} loaded: ${[...new Set(f1)].join('; ')})`) : no('faces loaded on the title: ' + f1.join('; '));
const fontsAsked = served.filter(s => s.startsWith('/fonts/')); fontsAsked.length ? ok(`the page asked the site for ${fontsAsked.length} font file(s)`) : no('the page asked the site for no font files');
const g1 = away.filter(u => /fonts\.(googleapis|gstatic)\.com/.test(u)); !g1.length ? ok('nothing was asked of Google Fonts') : no('asked Google: ' + g1.join(' '));
{ // v13.101.26: the preloads
  const pre = [...page.matchAll(/<link rel="preload" href="(fonts\/[^"]+)" as="font" type="font\/woff2" crossorigin>/g)].map(m => m[1]), anyPre = (page.match(/rel="preload"/g) || []).length;
  pre.length === 6 && anyPre === 6 && pre.every(f => latin.includes(f)) ? ok('index.html preloads six latin font files, each as a font with crossorigin') : no(`preloads: ${pre.join(', ')} (${anyPre} preload links)`);
  const face = {}; for (const m of page.matchAll(/@font-face\{font-family:'([^']+)';font-style:(\w+);font-weight:(\d+);[^}]*url\((fonts\/[^)]+\.woff2)\)/g)) face[m[4]] = `${m[1]} ${m[2]} ${m[3]}`;
  const unused = pre.filter(f => !face[f] || !f1.includes(face[f])); !unused.length ? ok('every preloaded file is a face the title uses') : no('preloaded, not used on the title: ' + unused.join(', '));
  const twice = pre.filter(f => pageFonts.filter(x => x === f).length !== 1); !twice.length ? ok('each preloaded file was fetched once') : no('fetched other than once: ' + twice.map(f => `${f} x${pageFonts.filter(x => x === f).length}`).join(', '));
  await p.waitForTimeout(4000); const warn = said.filter(t => /preload/i.test(t)); !warn.length ? ok('no warning about a preload') : no('preload warnings: ' + warn.join(' | ')); }
await p.evaluate(async () => { await navigator.serviceWorker.ready; for (let i = 0; i < 80 && !navigator.serviceWorker.controller; i++) await new Promise(x => setTimeout(x, 250)); });
const inCache = (name, list) => p.evaluate(async ([name, list]) => { const c = await caches.open(name); const out = []; for (const f of list) if (await c.match('./' + f)) out.push(f); return out; }, [name, list]);
const kept = await inCache(NOW, named); const keptLatin = kept.filter(f => latin.includes(f));
keptLatin.length === 9 ? ok('the worker precached the 9 latin pieces') : no(`the worker precached ${keptLatin.length} latin pieces`);
kept.length === 9 ? ok('and nothing else (no Greek, Cyrillic or Vietnamese piece unasked)') : no('also precached: ' + kept.filter(f => !latin.includes(f)).join(', '));
// a Greek piece, as a foe's mark (the Seerdomin's sigma) would ask for: kept when used
await p.evaluate(() => { const d = document.createElement('div'); d.id = 'greekprobe'; d.style.cssText = "position:fixed;left:0;top:0;font:500 20px 'Alegreya Sans';opacity:.01"; d.textContent = 'Σ σ Ω'; document.body.appendChild(d); });
await p.waitForTimeout(800); await p.evaluate(() => document.fonts.ready);
const greek = 'fonts/alegreya-sans-500-greek.woff2';
for (let i = 0; i < 20 && !(await inCache(NOW, [greek])).length; i++) await p.waitForTimeout(250);
(await inCache(NOW, [greek])).length ? ok('a Greek piece the page used is kept for offline play') : no('the Greek piece was not kept');
// offline: the second launch has its typography
await ctx.setOffline(true); served.length = 0;
const r2 = await p.goto(URL0).then(() => true, e => String(e)); r2 === true && (await up()) ? ok('offline launch opens from the worker\'s cache') : no('offline launch: ' + r2);
const f2 = await faces(); ['IM Fell English SC normal 400', 'Alegreya Sans normal 400'].every(x => f2.includes(x)) ? ok(`offline, the title's faces still load (${f2.length})`) : no('offline faces: ' + f2.join('; '));
!served.length ? ok('offline, nothing reached the site') : no('offline requests reached the site: ' + served.join(' '));
await ctx.setOffline(false);
// the next version copies the pieces this one holds (latin and the Greek one), downloading none of them again
const NEXT = 'ftr-v99.0.0-fontstest'; swBody = real.replace(/ftr-v[\d.]+\w*/, NEXT); served.length = 0;
const waiting = await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); await r.update(); for (let i = 0; i < 160 && !r.waiting; i++) await new Promise(x => setTimeout(x, 250)); return !!r.waiting; });
waiting ? ok('the next version installed and waits') : no('the next version never installed');
const next = await inCache(NEXT, named);
next.length === 10 && next.includes(greek) ? ok('the next version holds the 9 latin pieces and the Greek one') : no(`the next version holds ${next.length}: ${next.join(', ')}`);
const again = served.filter(s => s.startsWith('/fonts/')); !again.length ? ok('and downloaded none of them again') : no('the update downloaded: ' + again.join(' '));
// the About page: the same faces, from the site
{ const about = fs.readFileSync(path.join(root, 'about/index.html'), 'utf8'); /googleapis|gstatic/.test(about) ? no('about/index.html still names Google Fonts') : ok('about/index.html names no Google Fonts address');
  const an = [...new Set([...about.matchAll(/url\((\.\.\/fonts\/[^)]+\.woff2)\)/g)].map(m => m[1].slice(3)))]; an.length === 45 && an.every(f => named.includes(f)) ? ok('the About page names the same 45 font files') : no(`the About page names ${an.length}`);
  const c2 = await br.newContext(); const q = await c2.newPage(); const away2 = []; await c2.route(u => !String(u).startsWith(URL0), r => { away2.push(r.request().url()); return r.abort(); });
  await q.goto(URL0 + 'about/index.html'); const fa = await q.evaluate(async () => { await document.fonts.ready; await new Promise(r => setTimeout(r, 300)); await document.fonts.ready; return [...document.fonts].filter(f => f.status === 'loaded').map(f => `${f.family.replace(/"/g, '')} ${f.style} ${f.weight}`); });
  fa.includes('IM Fell English SC normal 400') && fa.includes('Alegreya Sans normal 400') ? ok(`the About page's faces load from the site (${fa.length})`) : no('About faces: ' + fa.join('; '));
  const g2 = away2.filter(u => /fonts\.(googleapis|gstatic)\.com/.test(u)); !g2.length ? ok('the About page asked nothing of Google Fonts') : no('About asked Google: ' + g2.join(' '));
  await c2.close(); }
await ctx.close(); await br.close(); srv.close();
console.log(bad.length ? `\n${bad.length} FAIL` : '\nall passed'); process.exit(bad.length ? 1 : 0);
