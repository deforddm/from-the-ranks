// v13.101.29: the page ships without its comments (build.py, tools/jsstrip.py strip_page_comments): the browser reads every rule
// of its style sheets exactly as it reads them from src/, the inline scripts still run (the title opens, the official address
// still picks its own icon and manifest), and nothing in the page is a comment.
// Usage: node tools/pagestrip_test.mjs   (build first; exit 1 on a failure)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { browser as launch, root } from './page.mjs';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
const srv = http.createServer((req, res) => { let p = new URL(req.url, 'http://x').pathname; if (p === '/') p = '/index.html';
  const f = path.join(root, p); if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res); });
await new Promise(r => srv.listen(0, '127.0.0.1', r)); const URL0 = `http://127.0.0.1:${srv.address().port}/`;
const bad = [], ok = m => console.log('  ok  ' + m), no = m => { bad.push(m); console.log('  FAIL ' + m); };
const rd = n => fs.readFileSync(path.join(root, 'src', n), 'utf8');
const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
// the style sheets as src/ writes them, in the page's order: the head's own <style> blocks, then 001_style.css, then build.py's one line
const want = [...rd('000_head.html').matchAll(/<style>([\s\S]*?)<\/style>/g)].map(m => m[1]).concat([rd('001_style.css'), '[hidden]{display:none!important}body{margin:0}']);
const blocks = (s, tag) => [...s.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'g'))].map(m => m[1]);
!/<!--/.test(page) ? ok('no HTML comment in the page') : no('an HTML comment is left in the page');
blocks(page, 'style').every(b => !b.includes('/*')) ? ok('no comment in its style sheets') : no('a comment is left in a style sheet');
const sc = blocks(page, 'script'); sc.every(b => !/\/\*|(^|[^:'"\\])\/\/[^\n]*$/m.test(b.replace(/(['"`])(?:\\.|(?!\1)[^\\\n])*\1/g, '""'))) ? ok(`no comment in its ${sc.length} inline scripts`) : no('a comment is left in an inline script');
const br = await launch(); const ctx = await br.newContext({ serviceWorkers: 'block' }); const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push(String(e))); await p.addInitScript(() => { window.FTR_HOST = 'playfromtheranks.com'; });
await p.goto(URL0); const up = await p.waitForFunction(() => !!document.querySelector('#tName'), null, { timeout: 60000 }).then(() => true, () => false);
up ? ok('the title opens') : no('the title never opened');
const r = await p.evaluate(([want, have]) => {
  const rules = sh => [...sh.cssRules].map(x => x.cssText);
  const live = have.map(h => [...document.styleSheets].find(s => s.ownerNode && s.ownerNode.tagName === 'STYLE' && s.ownerNode.textContent === h)).map(s => s ? rules(s) : ['(not found)']); // the page's own, not those the game adds as it runs
  const src = want.map(t => { const s = new CSSStyleSheet(); s.replaceSync(t); return rules(s); });
  const diff = []; live.forEach((l, i) => { const w = src[i] || []; if (l.length !== w.length) diff.push(`sheet ${i}: ${l.length} rules, src ${w.length}`); else l.forEach((x, k) => { if (x !== w[k]) diff.push(`sheet ${i} rule ${k}: ${x.slice(0, 80)} | ${w[k].slice(0, 80)}`); }); });
  return { n: live.length, m: src.length, rules: live.reduce((a, l) => a + l.length, 0), diff: diff.slice(0, 5),
    man: document.querySelector('link[rel="manifest"]').getAttribute('href'), icon: document.querySelector('link[rel="icon"]').getAttribute('href') };
}, [want, blocks(page, 'style')]);
r.n === r.m && !r.diff.length ? ok(`the browser reads all ${r.n} style sheets (${r.rules} rules) exactly as from src/`) : no(`style sheets differ (${r.n} live, ${r.m} src): ${r.diff.join(' / ')}`);
r.man === 'manifest-official.webmanifest' && r.icon === 'icon-official-192.png' ? ok('the head\'s script still gives the official address its own manifest and icon') : no(`manifest ${r.man}, icon ${r.icon}`);
!errs.length ? ok('no page errors') : no('page errors: ' + errs.join(' | '));
await br.close(); srv.close();
console.log(bad.length ? `\n${bad.length} FAIL` : '\nall passed'); process.exit(bad.length ? 1 : 0);
