// The bookshelf title (v13.95.0 on; before it the title showed the books as covers, v6.3). On a new device: ten spines on the
// shelf, Book One chosen, its way in above, no name field. A tap on a spine chooses that book (picture, words, way in); the
// way in opens that book's page (its own sergeants, a new sergeant, Begin Book N). Returning: the shelf opens on the book
// played last with "Continue as Sergeant …"; spines carry a mark for each saved sergeant; a book's other sergeants have a
// line of their own. Nothing moves and nothing is cut as the books are picked (v13.99.6). The book page is as it was: the
// book row flips in place, a held × erases, All books goes back to the shelf.
// Pictures in /tmp/claude-0/shots/shelf-*.png.   Usage: node tools/shelf_test.mjs   (exit 1 on a failure)
import fs from 'fs';
import { server, browser, openGame } from './page.mjs';
fs.mkdirSync('/tmp/claude-0/shots', { recursive: true });
const srv = await server(); const br = await browser();
let fail = 0; const ok = (c, m) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); if (!c) fail = 1; };
const shot = (page, n) => page.screenshot({ path: `/tmp/claude-0/shots/shelf-${n}.png`, fullPage: true });
const wait = (page, ms = 150) => page.waitForTimeout(ms);
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
// what the shelf shows now
const look = page => page.evaluate(() => { const q = s => document.querySelector(s), t = e => e ? e.textContent.trim() : '', box = e => e ? e.getBoundingClientRect() : null;
  const sp = [...document.querySelectorAll('#shelfT .bs-spine')], cont = q('#shelfT #bCont'), tag = q('#tTag'), on = q('#tTag .bs-on'), row = q('#shelfT .bs-row'), acts = q('#shelfT .bs-acts'), more = q('#shelfT .bs-more');
  const cutIn = e => !!e && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1);
  return { shelf: !!q('#shelfT'), nm: !!q('#nm'), ids: sp.map(s => s.dataset.id).join(','), nums: sp.map(s => t(s.querySelector('.bs-num'))).join(','),
    sel: sp.filter(s => s.classList.contains('bs-sel')).map(s => s.dataset.id).join(','), pressed: sp.filter(s => s.getAttribute('aria-pressed') === 'true').map(s => s.dataset.id).join(','),
    marks: sp.filter(s => s.querySelector('.bs-mk')).map(s => s.dataset.id + ':' + s.querySelectorAll('.bs-mk').length).join(','), labels: sp.map(s => s.getAttribute('aria-label')).join(' / '),
    cw: t(q('#tCw')), name: t(q('#tName')), bes: t(q('#tBes')), tagOn: on ? on.dataset.b : '', tagShown: [...document.querySelectorAll('#tTag span')].filter(s => getComputedStyle(s).visibility !== 'hidden' && getComputedStyle(s).display !== 'none').map(s => s.dataset.b).join(','),
    tagLen: on ? on.textContent.trim().length : 0, pic: (q('#shelfT .titleart') || q('#titlecv') || {dataset:{}}).dataset.book || '',
    go: cont ? cont.dataset.go : '', contB: cont ? t(cont.querySelector('b')) : '', contSmall: cont ? t(cont.querySelector('small')) : '', alt: t(q('#shelfT .bs-alt [data-go="new"]')), more: t(more),
    want: Object.keys(BOOKS).filter(k => !BOOKS[k].coming).sort((a, b) => BOOKS[a].n - BOOKS[b].n).join(','),
    wide: document.documentElement.scrollWidth <= document.documentElement.clientWidth, spinesIn: sp.every(s => { const b = s.getBoundingClientRect(); return b.left >= 0 && b.right <= innerWidth + 1 && b.height > 40 && b.width > 8; }),
    contTop: cont ? Math.round(box(cont).top) : -1, contBottom: cont ? Math.round(box(cont).bottom) : -1, actsTop: acts ? box(acts).top + scrollY : -1, rowTop: row ? box(row).top + scrollY : -1, /* on the page, not the window: a tap may scroll a long page */ rowBottom: row ? Math.round(box(row).bottom) : -1, vh: innerHeight,
    cut: [cutIn(on) && 'the story', cont && cutIn(cont.querySelector('b')) && 'the way in', cont && cutIn(cont.querySelector('small')) && "the way in's second line", cutIn(more) && 'the other sergeants', on && tag && box(on).bottom > box(tag).bottom + 1 && 'the story runs past its room'].filter(Boolean).join(', ') }; });
const pickBook = async (page, id) => { await page.click(`#shelfT .bs-spine[data-id="${id}"]`); await wait(page, 120); };
const toTitle = (page, book) => page.evaluate(book => { if (typeof VIS !== 'undefined' && VIS) visEnd(); document.querySelectorAll('#modal,#chars,#settings,#sheet,#cardfx').forEach(e => e.hidden = true); S = null; book ? showTitle(false, book) : showTitle(); document.querySelectorAll('#modal').forEach(e => e.hidden = true); }, book || '');
// every book in turn: nothing cut, nothing moving (under half a pixel: a book with an "also has a save" line stands 0.08 px lower on a laptop, which nobody can see)
const sweep = async (page, ids) => { const at = [], rt = [], cuts = []; for (const id of ids) { await pickBook(page, id); const r = await look(page); at.push(r.actsTop); rt.push(r.rowTop); if (r.cut) cuts.push(`${id}: ${r.cut}`); if (r.sel !== id || r.tagOn !== id || r.tagShown !== id) cuts.push(`${id}: chosen ${r.sel}, words ${r.tagShown}`); }
  const spread = a => Math.max(...a) - Math.min(...a);
  return { still: spread(at) <= .5 && spread(rt) <= .5, tops: `${Math.round(Math.min(...at))}/${Math.round(Math.min(...rt))}, moving ${spread(at).toFixed(2)}/${spread(rt).toFixed(2)} px`, cuts: cuts.join('; ') }; };

for (const [w, h, mobile] of [[360, 780, true], [1280, 800, false]]) {
  const { page, errors } = await openGame(br, srv.url, { fast: true, mobile, touch: mobile, width: w, height: h });
  const tag = `${w}px`;
  // a new device: the shelf, ten spines, Book One chosen, no name field yet
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem('from-the-ranks-seen', '9.9.9'); S = null; showTitle(); document.querySelectorAll('#modal').forEach(e => e.hidden = true); });
  await wait(page, 500);
  let r = await look(page); const ids = r.want.split(',');
  ok(r.shelf && r.ids === r.want && ids.length >= 10, `${tag} new device: a spine for every book (${r.ids})`);
  ok(r.nums === ids.map((_, i) => ROMAN[i + 1]).join(','), `${tag} the spines are numbered (${r.nums})`);
  ok(!r.nm && r.sel === 'gotm' && r.pressed === 'gotm' && r.cw === 'Book One' && r.tagOn === 'gotm' && r.tagShown === 'gotm' && r.tagLen > 40, `${tag} new device: Book One chosen, its story under its name, no name field (${r.cw}; ${r.tagShown})`);
  ok(r.go === 'new' && r.contB === 'Begin Book One' && /new sergeant/.test(r.contSmall) && !r.alt && !r.more && !r.marks, `${tag} new device: the way in is Begin Book One, no saved sergeants marked (${r.contB})`);
  ok(r.wide && r.spinesIn && r.contBottom <= r.rowTop + 1, `${tag} the shelf fits the screen's width, the way in above it`);
  ok(r.rowBottom <= r.vh + 1 && r.contTop >= 0, `${tag} the way in and the books are on the first screen (books end at ${r.rowBottom} of ${r.vh})`);
  await shot(page, `${w}-new`);
  // a tap chooses a book: its picture, its words, its way in
  await pickBook(page, 'dg'); r = await look(page);
  ok(r.sel === 'dg' && r.pressed === 'dg' && /Chain/.test(r.name) && r.cw === 'Book Two' && /Deadhouse Gates/.test(r.bes) && r.tagOn === 'dg' && r.tagShown === 'dg' && r.contB === 'Begin Book Two', `${tag} a tap on Book Two's spine chooses it (${r.name}; ${r.contB})`);
  ok(r.pic === 'dg', `${tag} the picture is Book Two's (${r.pic})`);
  let s = await sweep(page, ids);
  ok(!s.cuts, `${tag} new device: nothing cut on any book${s.cuts ? ' (' + s.cuts + ')' : ''}`);
  ok(s.still, `${tag} new device: nothing moves from book to book (way in/shelf at ${s.tops})`);
  // the way in opens that book's page
  await pickBook(page, 'dg'); await page.click('#shelfT #bCont'); await wait(page);
  r = await page.evaluate(() => ({ h1: document.querySelector('#tName').textContent, on: document.querySelector('.bseg .on').dataset.book, begin: document.querySelector('#bNew').textContent, back: !!document.querySelector('#bBack'), rows: document.querySelectorAll('#bookRows .sgtrow').length, nm: !!document.querySelector('#nm'), shelf: !!document.querySelector('#shelfT') }));
  ok(/Chain/.test(r.h1) && r.on === 'dg' && r.begin === 'Begin Book Two' && r.back && !r.rows && r.nm && !r.shelf, `${tag} Begin Book Two opens its page, with the name field (${r.h1}; ${r.begin})`);
  await shot(page, `${w}-dg`);
  // begin from the book page
  await page.evaluate(() => { document.querySelector('#nm').value = 'Vesh'; document.querySelector('#bNew').click(); }); await wait(page, 500);
  r = await page.evaluate(() => ({ book: S && S.book, name: S && S.name }));
  ok(r.book === 'dg' && r.name === 'Vesh', `${tag} Begin Book Two starts a Book Two sergeant (${r.book} ${r.name})`);
  // returning: the shelf opens on the book played last, with its sergeant's Continue; the spines mark each book's sergeants
  await page.evaluate(() => { save(); S = null; if (typeof VIS !== 'undefined' && VIS) visEnd(); document.querySelectorAll('#modal,#chars,#settings,#sheet,#cardfx').forEach(e => e.hidden = true); S = newState('Hask'); save(); S = null; showTitle(); document.querySelectorAll('#modal').forEach(e => e.hidden = true); });
  await wait(page, 400);
  r = await look(page);
  ok(r.shelf && !r.nm && r.sel === 'gotm' && r.go === 'cont' && r.contB === 'Continue as Sergeant Hask' && r.contSmall.length > 3, `${tag} returning: the book played last, Continue as its sergeant (${r.sel}; ${r.contB}; ${r.contSmall})`);
  ok(r.alt === 'A new sergeant in Book One' && !r.more, `${tag} a new sergeant in this book is offered beside it (${r.alt})`);
  ok(r.marks === 'gotm:1,dg:1' && /Book One[^/]*; 1 sergeant/.test(r.labels) && /Book Two[^/]*; 1 sergeant/.test(r.labels) && !/Book Three[^/]*sergeant/.test(r.labels), `${tag} spines mark each book's sergeants (${r.marks})`);
  await shot(page, `${w}-return`);
  await pickBook(page, 'dg'); r = await look(page);
  ok(r.go === 'cont' && r.contB === 'Continue as Sergeant Vesh' && r.alt === 'A new sergeant in Book Two', `${tag} Book Two's spine: Continue as Vesh (${r.contB})`);
  await pickBook(page, 'moi'); r = await look(page);
  ok(r.go === 'new' && r.contB === 'Begin Book Three' && !r.alt, `${tag} Book Three's spine: no sergeant yet, Begin Book Three (${r.contB})`);
  // Continue loads that sergeant; back on the title the shelf opens on their book
  await pickBook(page, 'dg'); await page.click('#shelfT #bCont'); await wait(page, 600);
  r = await page.evaluate(() => ({ name: S && S.name, view }));
  ok(r.name === 'Vesh' && r.view !== 'title', `${tag} Continue loads Vesh (${r.view})`);
  await page.evaluate(() => save()); await toTitle(page); await wait(page, 400);
  r = await look(page);
  ok(r.sel === 'dg' && r.contB === 'Continue as Sergeant Vesh', `${tag} back on the title: the shelf opens on the book played last (${r.sel})`);
  // "A new sergeant in Book N" opens the book's page
  await page.click('#shelfT .bs-alt [data-go="new"]'); await wait(page);
  r = await page.evaluate(() => ({ on: (document.querySelector('.bseg .on') || {dataset:{}}).dataset.book, nm: !!document.querySelector('#nm'), rows: [...document.querySelectorAll('#bookRows .load b')].map(b => b.textContent).join('|'), lab: (document.querySelector('#nmLab') || {}).textContent || '' }));
  ok(r.on === 'dg' && r.nm && /Vesh/.test(r.rows) && /Or a new/.test(r.lab), `${tag} a new sergeant in Book Two opens its page (${r.rows}; ${r.lab})`);
  // a second sergeant in a book: the other one has a line of their own, and it opens the book's page
  await page.evaluate(() => { S = newStateDG('Tarn'); save(); }); await toTitle(page); await wait(page, 400);
  r = await look(page);
  ok(r.sel === 'dg' && r.contB === 'Continue as Sergeant Tarn' && /^Vesh also has a save here$/.test(r.more) && /dg:2/.test(r.marks) && /Book Two[^/]*; 2 sergeants/.test(r.labels), `${tag} two sergeants in Book Two: Continue as the one played last, the other named under it (${r.contB}; ${r.more}; ${r.marks})`);
  s = await sweep(page, ids);
  ok(!s.cuts, `${tag} returning: nothing cut on any book${s.cuts ? ' (' + s.cuts + ')' : ''}`);
  ok(s.still, `${tag} returning: nothing moves from book to book (way in/shelf at ${s.tops})`);
  await shot(page, `${w}-two`);
  await pickBook(page, 'dg'); await page.click('#shelfT .bs-more'); await wait(page);
  r = await page.evaluate(() => ({ rows: [...document.querySelectorAll('#bookRows .load b')].map(b => b.textContent).join('|'), on: (document.querySelector('.bseg .on') || {dataset:{}}).dataset.book }));
  ok(r.on === 'dg' && /Tarn/.test(r.rows) && /Vesh/.test(r.rows) && !/Hask/.test(r.rows), `${tag} the other sergeants' line opens Book Two's page: its own sergeants only (${r.rows})`);
  // the book page: the book row flips its sergeants in place
  await page.click('.bseg [data-book="gotm"]'); await wait(page);
  r = await page.evaluate(() => ({ rows: [...document.querySelectorAll('#bookRows .load b')].map(b => b.textContent).join('|'), lab: document.querySelector('#nmLab').textContent }));
  ok(/Hask/.test(r.rows) && !/Vesh/.test(r.rows) && /Or a new/.test(r.lab), `${tag} Book One page: carry on as Hask, or a new sergeant (${r.rows})`);
  await page.click('.bseg [data-book="dg"]'); await wait(page);
  r = await page.evaluate(() => ({ rows: [...document.querySelectorAll('#bookRows .load b')].map(b => b.textContent).join('|'), begin: document.querySelector('#bNew').textContent, h1: document.querySelector('#tName').textContent }));
  ok(/Vesh/.test(r.rows) && !/Hask/.test(r.rows) && r.begin === 'Begin Book Two' && /Chain/.test(r.h1), `${tag} flipping to Book Two shows Vesh and Begin Book Two`);
  await page.click('.bseg [data-book="moi"]'); await wait(page);
  r = await page.evaluate(() => ({ rows: document.querySelectorAll('#bookRows .sgtrow').length, begin: document.querySelector('#bNew').textContent, lab: document.querySelector('#nmLab').textContent }));
  ok(!r.rows && r.begin === 'Begin Book Three' && /Your sergeant/.test(r.lab), `${tag} Book Three: no sergeants yet, Begin Book Three`);
  await shot(page, `${w}-moi`);
  // erase from a book page (v8.0.3: press and hold the × for two seconds; a tap only says how; letting go early keeps them)
  await toTitle(page, 'dg'); await wait(page);
  const pd = (type) => page.evaluate(type => { const row = [...document.querySelectorAll('#bookRows .sgtrow')].find(x => /Tarn/.test(x.textContent)); const d = row && row.querySelector('.del'); if (d) d.dispatchEvent(new PointerEvent(type, {bubbles:true, pointerId:1})); return !!d; }, type);
  const tarnLeft = () => page.evaluate(() => roster().list.some(e => e.name === 'Tarn'));
  await pd('pointerdown'); await wait(page, 300); await pd('pointerup'); await wait(page, 2200);
  ok(await tarnLeft(), `${tag} a short press keeps Tarn`);
  await pd('pointerdown'); await wait(page, 900);
  r = await page.evaluate(() => { const l = [...document.querySelectorAll('#bookRows .load.warn')][0]; return { says: l ? l.textContent : '', fill: l ? parseFloat(l.style.getPropertyValue('--hold')) : 0 }; });
  ok(/Keep holding/.test(r.says) && r.fill > .2 && r.fill < .9, `${tag} holding fills the row and says keep holding (${r.fill})`);
  await wait(page, 1500);
  r = await page.evaluate(() => ({ rows: [...document.querySelectorAll('#bookRows .load b')].map(b => b.textContent).join('|'), on: (document.querySelector('.bseg .on') || {}).dataset?.book }));
  ok(!(await tarnLeft()) && /Vesh/.test(r.rows) && !/Tarn/.test(r.rows) && r.on === 'dg', `${tag} held two seconds: Tarn erased, Book Two's page back (${r.rows})`);
  // carry on from a book page
  await page.click('.bseg [data-book="dg"]'); await wait(page); await page.click('#bookRows .load'); await wait(page, 500);
  r = await page.evaluate(() => ({ name: S && S.name, view }));
  ok(r.name === 'Vesh' && r.view !== 'title', `${tag} carrying on from the book page loads Vesh (${r.view})`);
  // All books goes back to the shelf, on the book played last
  await page.evaluate(() => save()); await toTitle(page, 'moi');
  await page.click('#bBack'); await wait(page, 300);
  r = await look(page);
  ok(r.shelf && !r.nm && r.sel === 'dg' && r.marks === 'gotm:1,dg:1', `${tag} All books goes back to the shelf, on the book played last (${r.sel}; ${r.marks})`);
  // keys and the double click (a mouse and a keyboard)
  if (!mobile) {
    await page.focus('#shelfT .bs-spine[data-id="dg"]'); await page.keyboard.press('ArrowRight'); await wait(page, 120); r = await look(page);
    const f1 = await page.evaluate(() => document.activeElement && document.activeElement.dataset.id);
    ok(r.sel === 'moi' && f1 === 'moi', `${tag} the right arrow moves along the shelf (${r.sel})`);
    await page.keyboard.press('ArrowLeft'); await page.keyboard.press('ArrowLeft'); await wait(page, 120); r = await look(page);
    ok(r.sel === 'gotm' && r.contB === 'Continue as Sergeant Hask', `${tag} the left arrow moves back (${r.sel}; ${r.contB})`);
    await page.keyboard.press('ArrowLeft'); await wait(page, 120); r = await look(page);
    ok(r.sel === ids[ids.length - 1], `${tag} the shelf wraps from Book One to the last book (${r.sel})`);
    await page.keyboard.press('Enter'); await wait(page, 300);
    r = await page.evaluate(() => ({ on: (document.querySelector('.bseg .on') || {dataset:{}}).dataset.book, nm: !!document.querySelector('#nm') }));
    ok(r.on === ids[ids.length - 1] && r.nm, `${tag} Enter opens the chosen book's way in (${r.on})`);
    await toTitle(page); await wait(page, 300);
    await page.dblclick('#shelfT .bs-spine[data-id="hoc"]'); await wait(page, 300);
    r = await page.evaluate(() => ({ on: (document.querySelector('.bseg .on') || {dataset:{}}).dataset.book, nm: !!document.querySelector('#nm') }));
    ok(r.on === 'hoc' && r.nm, `${tag} a double click opens the book's way in (${r.on})`);
    // pointing at a book never chooses it (v13.95.1)
    await toTitle(page); await wait(page, 300); const before = (await look(page)).sel;
    await page.hover('#shelfT .bs-spine[data-id="rg"]'); await wait(page, 400); r = await look(page);
    ok(r.sel === before && before !== 'rg', `${tag} pointing at a book does not choose it (${r.sel})`);
  }
  // larger text: still nothing cut, nothing moving
  await toTitle(page); await page.evaluate(() => { document.documentElement.style.fontSize = '20px'; window.dispatchEvent(new Event('resize')); }); await wait(page, 300);
  s = await sweep(page, ids);
  ok(!s.cuts, `${tag} at 20 px text: nothing cut on any book${s.cuts ? ' (' + s.cuts + ')' : ''}`);
  ok(s.still, `${tag} at 20 px text: nothing moves from book to book (way in/shelf at ${s.tops})`);
  r = await look(page);
  ok(r.wide && r.contBottom <= r.rowTop + 1, `${tag} at 20 px text: no sideways scroll, the way in above the shelf`);
  await shot(page, `${w}-20px`);
  await page.evaluate(() => { document.documentElement.style.fontSize = ''; });
  // classic artwork: the shelf stands as it is, with the painted backdrop in place of the picture
  await page.evaluate(() => { SET.art = false; showTitle(); document.querySelectorAll('#modal').forEach(e => e.hidden = true); });
  await wait(page, 300);
  r = await look(page); const cv = await page.evaluate(() => ({ art: !!document.querySelector('#shelfT .titleart'), cv: !!document.querySelector('#titlecv') && !document.querySelector('#titlecv').hidden }));
  ok(r.shelf && r.ids === r.want && r.nums === ids.map((_, i) => ROMAN[i + 1]).join(',') && !cv.art && cv.cv, `${tag} Classic artwork: the shelf and its ten spines, the drawn backdrop in place of the picture (${r.nums})`);
  await page.evaluate(() => { SET.art = true; });
  ok(!errors.length, `${tag} no page errors${errors.length ? ': ' + errors.slice(0, 2).join(' | ') : ''}`);
  await page.close();
}
await br.close(); srv.kill();
process.exit(fail);
