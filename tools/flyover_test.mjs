// Flyovers (v13.71.0; David, Nov 28, 2026: "let's pilot the flyovers as an addition"; src/037b_flyover.js).
// The pilot: Book One, Chapter 3's intro offers "Look over the city", a 3D flight over Darujhistan in a frame over the game.
// Held here: only a chapter with a flyover shows the button; it opens the frame on the game's own address; Back closes it and
// gives focus back to the button; the chapter's own button still goes on; the flyover page and its 3D library are all on the
// game's own address (offline once seen); the page names no one Book One has not named yet by Chapter 3 (Rake: Chapter 5).
import fs from 'fs'; import path from 'path';
import { server, browser, openGame, root } from './page.mjs';
let fail = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fail = 1; };

/* the files */
const fly = path.join(root, 'flyover', 'darujhistan.html'), html = fs.existsSync(fly) ? fs.readFileSync(fly, 'utf8') : '';
ok(!!html, 'flyover/darujhistan.html exists');
const map = (html.match(/<script type="importmap">([\s\S]*?)<\/script>/) || [])[1] || '{}';
const imports = JSON.parse(map).imports || {};
ok(Object.values(imports).length >= 2 && Object.values(imports).every(u => u.startsWith('./')), 'the 3D library comes from the game\'s own address ' + JSON.stringify(imports));
ok(!/cdn\.jsdelivr|unpkg\.com|cdnjs/.test(html), 'no script from a CDN');
const need = ['three.module.min.js', 'addons/controls/OrbitControls.js', 'addons/postprocessing/EffectComposer.js', 'addons/postprocessing/RenderPass.js',
  'addons/postprocessing/UnrealBloomPass.js', 'addons/postprocessing/OutputPass.js', 'addons/postprocessing/Pass.js', 'addons/postprocessing/ShaderPass.js',
  'addons/postprocessing/MaskPass.js', 'addons/shaders/CopyShader.js', 'addons/shaders/LuminosityHighPassShader.js', 'addons/shaders/OutputShader.js', 'LICENSE'];
const missing = need.filter(f => !fs.existsSync(path.join(root, 'flyover', 'three', f)));
ok(!missing.length, 'every file the flyover imports is in flyover/three ' + missing.join(' '));
/* every relative import inside the vendored addons resolves to a vendored file */
const bad = [];
for (const f of need.filter(f => f.startsWith('addons/'))) { const p = path.join(root, 'flyover', 'three', f), s = fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : '';
  for (const m of s.matchAll(/from\s+'(\.[^']+)'/g)) if (!fs.existsSync(path.resolve(path.dirname(p), m[1]))) bad.push(f + ' -> ' + m[1]); }
ok(!bad.length, 'the addons\' own imports resolve ' + bad.join(' '));
ok(!/Rake|Anomander|Tiste Andii|Son of Darkness/.test(html), 'the flyover names no one Book One holds back at Chapter 3 (Rake is first named in Chapter 5)');
ok(!/!\s*<|!['"]/.test((html.match(/const CAPTIONS = \{[\s\S]*?\};/) || [''])[0]), 'no exclamation marks in the captions');

/* v13.101.30: no flyover page asks another address for its typefaces, and every font file it names is in fonts/ */
{ const dir = path.join(root, 'flyover'), pages = fs.readdirSync(dir).filter(f => f.endsWith('.html')), off = [], lost = [];
  for (const f of pages) { const s = fs.readFileSync(path.join(dir, f), 'utf8'); if (/fonts\.googleapis|fonts\.gstatic/.test(s)) off.push(f);
    const urls = [...s.matchAll(/url\(\.\.\/fonts\/([^)]+)\)/g)].map(m => m[1]); if (!urls.length) lost.push(f + ' (no faces)');
    for (const u of urls) if (!fs.existsSync(path.join(root, 'fonts', u))) lost.push(f + ' -> ' + u); }
  ok(pages.length >= 10 && !off.length, `none of the ${pages.length} flyover pages links Google Fonts ${off.join(' ')}`);
  ok(!lost.length, 'every font file a flyover names is in fonts/ ' + lost.slice(0, 5).join(' ')); }

/* the game */
const srv = await server(); const br = await browser();
const { page, errors } = await openGame(br, srv.url, { fast:true, width:412, height:915 });
const r = await page.evaluate(async () => { const wait = ms => new Promise(r => setTimeout(r, ms)); const o = {};
  setBook('gotm'); S = newState('Hask'); S.picksDue = []; migrate(S); save();
  startChapter(1); await wait(200); o.ch1 = (document.querySelector('#bFly') || {}).id ? (document.querySelector('#bFly').click(), await wait(300), (document.querySelector('#fly iframe') || {getAttribute:() => ''}).getAttribute('src')) : ''; closeFly();
  startChapter(3); await wait(200); const b = document.querySelector('#bFly'); o.ch3 = !!b; o.label = b && b.textContent;
  o.order = [...document.querySelectorAll('.row .btn')].map(x => x.id);
  b.click(); await wait(400); const f = document.querySelector('#fly'), fr = f && f.querySelector('iframe');
  o.open = !!f && !f.hidden && flyOpen(); o.src = fr && fr.getAttribute('src'); o.closeBtn = !!document.querySelector('#flyX');
  o.esc = ovOpen();
  o.back = backTop(); await wait(100); o.closed = f.hidden && !f.querySelector('iframe'); o.focus = document.activeElement && document.activeElement.id;
  o.view = view; b.click(); await wait(200); document.querySelector('#flyX').click(); await wait(100); o.closed2 = document.querySelector('#fly').hidden;
  document.querySelector('#bGo').click(); await wait(300); o.after = view; o.flyStill = flyOpen();
  return o; });
ok(r.ch1 === 'flyover/pale.html', 'Chapter 1 offers Pale ' + r.ch1);
/* v13.77.0: Pale, days after the fall: no Moon's Spawn, and the captions name no one */
const pale = fs.readFileSync(path.join(root, 'flyover', 'pale.html'), 'utf8');
const paleCaps = (pale.match(/const CAPTIONS = \{[\s\S]*?\};/) || [''])[0];
ok(/cadre row/.test(paleCaps) && /tent lines/.test(paleCaps) && /siege works/.test(paleCaps), 'Pale: the camp, the cadre row and the works are on the tour');
ok(!/Moon's Spawn|Rake|Tattersail|Tayschrenn|Whiskeyjack|Dujek|Bridgeburner|Darujhistan|Andii/i.test(paleCaps), 'Pale\'s captions name no one and nothing ahead');
ok(/const noSpawn = true/.test(pale) && /spawn\.visible = false/.test(pale), 'Pale has no Moon\'s Spawn over it');
ok(r.ch3 && r.label === 'Look over the city', 'Chapter 3\'s intro offers "Look over the city"');
ok(r.order[0] === 'bGo', 'the chapter\'s own button still comes first ' + r.order.join(','));
ok(r.open && r.closeBtn && r.src === 'flyover/darujhistan.html', 'the flyover opens in a frame on the game\'s own address ' + r.src);
ok(r.esc, 'an open flyover counts as an overlay (Esc closes it)');
ok(r.back && r.closed, 'Back closes the flyover and removes the frame');
ok(r.focus === 'bFly' && r.view === 'intro', 'focus goes back to the button, on the same intro');
ok(r.closed2, 'its own button closes it too');
ok(r.after !== 'intro' && !r.flyStill, 'the chapter goes on as before ' + r.after);
/* v13.74.0: Book Eight's Darujhistan, years on (?era=tth): no Moon's Spawn, no toggle for it, K'rul's a bar; offered on Book Eight Ch 1's intro */
ok(/era'\) === 'tth'/.test(html) && /noSpawn && l\.spawn/.test(html) && /if \(noSpawn\) spawn\.visible = false/.test(html) && /ERA === 'tth'\) bSpawn\.hidden = true/.test(html), 'the Book Eight era hides the Spawn, its label and its toggle');
const tthCaps = (html.match(/if \(ERA === 'tth'\) Object\.assign\(CAPTIONS, \{[\s\S]*?\}\);/) || [''])[0];
ok(/K’rul’s Bar/.test(tthCaps) && !/Moon’s Spawn|Rake/.test(tthCaps), 'Book Eight\'s captions: K\'rul\'s Bar, and nothing names the Spawn or its lord');
const r8 = await page.evaluate(async () => { const wait = ms => new Promise(r => setTimeout(r, ms)); $('#fly').hidden = true;
  setBook('tth'); S = newStateTTH('Fresh'); S.picksDue = []; save(); startChapter(1); await wait(250);
  const b = document.querySelector('#bFly'); if (!b) return {btn:false}; b.click(); await wait(300);
  const src = (document.querySelector('#fly iframe') || {getAttribute:() => ''}).getAttribute('src'); closeFly(); return {btn:true, src}; });
ok(r8.btn && r8.src === 'flyover/darujhistan.html?era=tth', 'Book Eight Ch 1 offers Darujhistan years on ' + r8.src);
/* v13.75.0: Letheras, offered on Book Five Ch 1's intro; its captions keep Book Five's opening (no Edur rule, no fall, no one named) */
const leth = fs.readFileSync(path.join(root, 'flyover', 'letheras.html'), 'utf8');
const lethCaps = (leth.match(/const CAPTIONS = \{[\s\S]*?\};/) || [''])[0];
ok(/Quillas Canal/.test(lethCaps) && /Eternal Domicile/.test(lethCaps) && /The Azath/.test(lethCaps), 'Letheras: the canal, the Domicile and the Azath are on the tour');
ok(!/Edur|Rhulad|Emperor|Tehol|Bugg|Kettle|Silchas|Ruin|dies|dying|fall/i.test(lethCaps), 'Letheras\' captions hold back what Book Five has not reached');
ok(!/cdn\.jsdelivr|unpkg\.com|cdnjs/.test(leth) && /"three": "\.\/three\/three\.module\.min\.js"/.test(leth), 'Letheras loads the 3D library from the game\'s own address');
const r5 = await page.evaluate(async () => { const wait = ms => new Promise(r => setTimeout(r, ms)); $('#fly').hidden = true;
  setBook('mt'); S = newStateMT('Fresh'); S.picksDue = []; save(); startChapter(1); await wait(250);
  const b = document.querySelector('#bFly'); if (!b) return {btn:false}; b.click(); await wait(300);
  const src = (document.querySelector('#fly iframe') || {getAttribute:() => ''}).getAttribute('src'); closeFly(); return {btn:true, src}; });
ok(r5.btn && r5.src === 'flyover/letheras.html', 'Book Five Ch 1 offers Letheras ' + r5.src);
/* v13.76.0: Aren, offered on Book Four Ch 1's intro; its captions keep Book Four's opening (no one named, nothing ahead told) */
const aren = fs.readFileSync(path.join(root, 'flyover', 'aren.html'), 'utf8');
const arenCaps = (aren.match(/const CAPTIONS = \{[\s\S]*?\};/) || [''])[0];
ok(/The Aren Way/.test(arenCaps) && /marshaling ground/.test(arenCaps) && /The Keep/.test(arenCaps), 'Aren: the Way, the marshaling ground and the Keep are on the tour');
ok(!/Tavore|Adjunct|Coltaine|Pormqual|Blistig|Keneb|Y'Ghatan|Raraku|Sha'ik|Whirlwind|Leoman|crucif/i.test(arenCaps), 'Aren\'s captions hold back names and what Book Four has not reached');
ok(!/cdn\.jsdelivr|unpkg\.com|cdnjs/.test(aren) && /"three": "\.\/three\/three\.module\.min\.js"/.test(aren), 'Aren loads the 3D library from the game\'s own address');
const r4 = await page.evaluate(async () => { const wait = ms => new Promise(r => setTimeout(r, ms)); $('#fly').hidden = true;
  setBook('hoc'); S = newStateHOC('Fresh'); S.picksDue = []; S.f.b4_musterDue = 0; save(); startChapter(1); await wait(250);
  const b = document.querySelector('#bFly'); if (!b) return {btn:false}; b.click(); await wait(300);
  const src = (document.querySelector('#fly iframe') || {getAttribute:() => ''}).getAttribute('src'); closeFly(); return {btn:true, src}; });
ok(r4.btn && r4.src === 'flyover/aren.html', 'Book Four Ch 1 offers Aren ' + r4.src);
/* v13.78.0: Y'Ghatan, the evening before the assault: Book Six Ch 3 offers it, and nothing of the fire is told */
const ygh = fs.readFileSync(path.join(root, 'flyover', 'yghatan.html'), 'utf8');
const yghCaps = (ygh.match(/const CAPTIONS = \{[\s\S]*?\};/) || [''])[0];
ok(/siege lines/.test(yghCaps) && /barrows/.test(yghCaps) && /palace/.test(yghCaps), 'Y\'Ghatan: the lines, the barrows and the palace are on the tour');
ok(!/fire|burn|oil|flame|Leoman|Dassem|Keneb|Blistig|Adjunct|Tavore|Sinn|tunnel|trap/i.test(yghCaps), 'Y\'Ghatan\'s captions hold back the fire and every name');
const r6 = await page.evaluate(async () => { const wait = ms => new Promise(r => setTimeout(r, ms)); $('#fly').hidden = true;
  setBook('bh'); S = newStateBH('Fresh', 'Other'); S.picksDue = []; save(); startChapter(3); await wait(250);
  const b = document.querySelector('#bFly'); if (!b) return {btn:false}; b.click(); await wait(300);
  const src = (document.querySelector('#fly iframe') || {getAttribute:() => ''}).getAttribute('src'); closeFly(); return {btn:true, src}; });
ok(r6.btn && r6.src === 'flyover/yghatan.html', 'Book Six Ch 3 offers Y\'Ghatan ' + r6.src);
/* v13.79.0: Coral, the night before the battle: Book Three Ch 7 offers it; nothing in its sky, no one named */
const coral = fs.readFileSync(path.join(root, 'flyover', 'coral.html'), 'utf8');
const coralCaps = (coral.match(/const CAPTIONS = \{[\s\S]*?\};/) || [''])[0];
ok(/The keep/.test(coralCaps) && /Rings of fires/.test(coralCaps) && /long hill/.test(coralCaps), 'Coral: the keep, the fires and the hill are on the tour');
ok(!/Seer|Moon's Spawn|Rake|Whiskeyjack|Itkovian|Tenescowri|Kallor|Dujek|Brood|Outlook|Black Coral|dies|fall/i.test(coralCaps), 'Coral\'s captions hold back every name and what is coming');
ok(/spawn\.visible = false/.test(coral), 'nothing hangs over Coral on the tour');
const r3 = await page.evaluate(async () => { const wait = ms => new Promise(r => setTimeout(r, ms)); $('#fly').hidden = true;
  setBook('moi'); S = newStateMOI('Fresh'); S.picksDue = []; save(); startChapter(7); await wait(250);
  const b = document.querySelector('#bFly'); if (!b) return {btn:false}; b.click(); await wait(300);
  const src = (document.querySelector('#fly iframe') || {getAttribute:() => ''}).getAttribute('src'); closeFly(); return {btn:true, src}; });
ok(r3.btn && r3.src === 'flyover/coral.html', 'Book Three Ch 7 offers Coral ' + r3.src);
/* v13.80.0: a flyover for every book: the four new ones are offered on their chapters and hold back what is ahead */
for (const [file, bad, must] of [
  ['chain', /Coltaine|Duiker|Korbolo|Dom\b|Reloe|Bult|Lull|Aren|crucif|Vathar Crossing|Day of Pure Blood/i, /The rearguard/],
  ['kravos', /Tehol|Rhulad|Hanradi|Preda|Malazan|Bonehunters|Adjunct|Tavore|Keneb/i, /The Edur fires|The shoulder/],
  ['wastes', /Nah'ruk|short-tail|K'Chain|Tavore|Adjunct|Fiddler|Blistig|Pores|Brys|thirst|blood/i, /The files/],
  ['glass', /Crippled|Fallen One|Assail|Forkrul|Icarias|Snake|blood|urine|lake|Bugg|Tavore|Adjunct|days/i, /Underfoot/],
]) {
  const html = fs.readFileSync(path.join(root, 'flyover', file + '.html'), 'utf8');
  const caps = (html.match(/const CAPTIONS = \{[\s\S]*?\};/) || [''])[0];
  ok(must.test(caps), file + ': its tour is there');
  ok(!bad.test(caps), file + '\'s captions hold back names and what is ahead');
  ok(!/cdn\.jsdelivr|unpkg\.com|cdnjs/.test(html), file + ' loads nothing from outside');
}
const r10 = await page.evaluate(async () => { const wait = ms => new Promise(r => setTimeout(r, ms)); const out = {};
  for (const [book, mk, ch] of [['dg', () => newStateDG('Fresh'), 4], ['rg', () => newStateRG('Fresh', 'Other'), 4], ['dod', () => newStateDOD('Fresh', 'Other'), 5], ['tcg', () => newStateTCG('Fresh', 'Other'), 3]]) {
    $('#fly').hidden = true; setBook(book); S = mk(); S.picksDue = []; save(); startChapter(ch); await wait(250);
    const b = document.querySelector('#bFly'); if (!b) { out[book] = ''; continue; }
    b.click(); await wait(300); out[book] = (document.querySelector('#fly iframe') || {getAttribute:() => ''}).getAttribute('src'); closeFly();
  }
  return out; });
ok(r10.dg === 'flyover/chain.html' && r10.rg === 'flyover/kravos.html' && r10.dod === 'flyover/wastes.html' && r10.tcg === 'flyover/glass.html', 'every book offers its own flyover ' + JSON.stringify(r10));
/* the frame's page loads from the test server */
const resp = await page.request.get(new URL('flyover/darujhistan.html', srv.url).href); ok(resp.status() === 200, 'the flyover page is served');
const lib = await page.request.get(new URL('flyover/three/three.module.min.js', srv.url).href); ok(lib.status() === 200, 'the 3D library is served');
ok(!errors.length, 'no page errors ' + errors.join(' | '));
await br.close(); srv.kill(); process.exit(fail);
