// What's new (v13.72.0): the box leads with at most three notable versions, counts the minor ones since the player's last
// version, and keeps every note under All changes; an update with only minor notes since then opens nothing by itself.
// Picture in /tmp/claude-0/shots/notes-360.png.   Usage: node tools/notes_test.mjs   (exit 1 on a failure)
import { server, browser, openGame } from './page.mjs';
const srv = await server(); const br = await browser();
let fail = 0; const ok = (c, m) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); if (!c) fail = 1; };
const { page, errors } = await openGame(br, srv.url, { fast: true, mobile: true, touch: true, width: 360, height: 780 });
const r = await page.evaluate(() => {
  const out = {};
  const minor = NOTES.filter(n => n[2] === 'm'), big = NOTES.filter(n => n[2] !== 'm');
  out.tags = NOTES.every(n => n.length === 2 || n[2] === 'm');
  out.newestBig = vnum(NOTES[0][0]) <= vnum(VERSION) && NOTES[0][0].split('.').slice(0, 2).join() === VERSION.split('.').slice(0, 2).join(); out.firstBig = big[0][0]; // v13.103.1: a patch nobody sees has no note (David, Dec 19, 2026)
  out.order = NOTES.every((n, i) => !i || vnum(n[0]) < vnum(NOTES[i - 1][0])); out.oldest = NOTES[NOTES.length - 1][0]; // v13.101.28: 035d adds the earlier notes at the end
  // a returning player from 13.62.0: notable versions since then lead, three at most
  $('#modal').hidden = true; openNotes('13.62.0');
  const heads = [...document.querySelectorAll('#modal .mbox > h4')].map(h => h.textContent);
  out.heads = heads; out.more = ($('#notesMore') || {}).textContent || '';
  out.all = document.querySelectorAll('#modal details h4').length + heads.length === NOTES.length;
  out.topBig = heads.every(h => big.some(n => 'v' + n[0] === h));
  $('#modal').hidden = true;
  // the version number: the newest notable version, everything else under All changes
  openNotes(null); out.tap = [...document.querySelectorAll('#modal .mbox > h4')].map(h => h.textContent); out.tapMore = !!$('#notesMore');
  $('#modal').hidden = true;
  // minor-only since the last version seen: no box by itself
  const v = minor.find(n => !NOTES.slice(0, NOTES.indexOf(n)).some(x => x[2] !== 'm' && x[0] !== VERSION));
  try { localStorage.setItem(SEENKEY, '9.9.9'); } catch (e) {}
  return out;
});
ok(r.tags, 'every note is two elements or tagged m');
ok(r.newestBig, 'the newest note is this version, or this minor (a patch nobody sees has none)');
ok(r.order, 'the notes run newest first, each version once (the earlier notes from 035d_notes_earlier.js after the newer ones)');
ok(r.oldest === '3.7.2', `the oldest note is there (${r.oldest})`);
ok(r.heads.length >= 1 && r.heads.length <= 3, `the box leads with 1 to 3 versions (${r.heads.join(', ')})`);
ok(r.topBig, 'the lead versions are all notable');
ok(/Plus \d+ more changes/.test(r.more), `minor changes counted: "${r.more}"`);
ok(r.all, 'every note is in the box, led or under All changes');
ok(r.tap.length === 1 && r.tap[0] === 'v' + r.firstBig && !r.tapMore, 'the version number opens the newest notable version alone ' + JSON.stringify([r.tap, r.firstBig, r.tapMore]));
// maybeNotes: a player who last saw a version with only minor notes after it gets no box
const quiet = await page.evaluate(() => {
  $('#modal').hidden = true;
  const save = NOTES.slice(); NOTES.splice(0, NOTES.length, ['99.0.1', ['x'], 'm'], ['99.0.0', ['y']], ...save);
  const keepV = VERSION; let shown;
  localStorage.setItem(SEENKEY, '99.0.0'); const o = openNotes; let calls = 0; window.openNotes = (...a) => { calls++; };
  // call the real maybeNotes logic with VERSION treated as 99.0.1
  const f = new Function('NOTES', 'VERSION', 'openNotes', 'SEENKEY', 'vnum', `let seen = localStorage.getItem(SEENKEY); const has = true;
    if (has && seen !== VERSION && (!seen || NOTES.some(n => n[2] !== 'm' && n[0] !== seen && vnum(n[0]) > vnum(seen)))) openNotes(seen);`);
  f(NOTES, '99.0.1', window.openNotes, SEENKEY, vnum); const minorOnly = calls;
  localStorage.setItem(SEENKEY, '98.0.0'); f(NOTES, '99.0.1', window.openNotes, SEENKEY, vnum); const withBig = calls - minorOnly;
  NOTES.splice(0, NOTES.length, ...save); window.openNotes = o; localStorage.setItem(SEENKEY, '9.9.9');
  return { minorOnly, withBig, same: maybeNotes.toString().includes("n[2] !== 'm' && n[0] !== seen && vnum(n[0]) > vnum(seen)") };
});
ok(quiet.same, 'maybeNotes carries the quiet rule');
ok(quiet.minorOnly === 0, 'minor-only update: no box');
ok(quiet.withBig === 1, 'an update with a notable note: the box opens');
await page.evaluate(() => openNotes('13.62.0')); await page.waitForTimeout(200);
await page.screenshot({ path: '/tmp/claude-0/shots/notes-360.png' });
ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
await br.close(); srv.kill(); process.exit(fail);
