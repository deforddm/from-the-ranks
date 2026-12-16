// v13.102.0: report a bug, send feedback (src/035e_report.js, functions/api/report.js). The form opens from Settings (title and in play)
// and from the crash panel; fits a phone; sends once, with exactly what it shows; leaves the details out when asked; keeps the words
// when sending fails or the form is closed; the phone's Back closes it. Then the server piece on its own, with a stand-in database.
import { server, browser, openGame, root } from './page.mjs';
import fs from 'fs';
const srv = await server(); const br = await browser(); let fail = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fail = 1; };
const { page, errors } = await openGame(br, srv.url, { fast: true, mobile: true, touch: true, width: 375, height: 740 });
const sent = []; let mode = 200;
await page.route('**/api/report', r => { sent.push(JSON.parse(r.request().postData())); return mode === 0 ? r.abort() : r.fulfill({ status: mode, contentType: 'application/json', body: JSON.stringify({ ok: mode === 200 }) }); });
const shot = async n => { if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${n}.png` }); };
const fits = () => page.evaluate(() => { const m = $('#settings'); return m.scrollWidth <= m.clientWidth && [...m.querySelectorAll('button,textarea,input:not(#rWeb),pre,h2')].every(e => { const b = e.getBoundingClientRect(); return !b.width || (b.left >= 0 && b.right <= innerWidth); }); });
// from the title
await page.evaluate(() => openSettings()); await page.locator('#sReport').scrollIntoViewIfNeeded(); await shot('settings'); await page.tap('#sReport');
ok(await page.isVisible('#rMsg'), 'opens from Settings on the title'); ok(await fits(), 'fits a phone'); await shot('form');
await page.tap('#rSend'); ok(!sent.length && /few words/.test(await page.textContent('#rSay')), 'an empty report is not sent');
// the keyboard's shortcuts stay out of the text
await page.evaluate(() => { S = newState('Hask'); S.picksDue = []; migrate(S); save(); $('#settings').hidden = true; openReport('feedback'); });
await page.click('#rMsg'); await page.keyboard.type('jump map pack f 123'); ok(await page.inputValue('#rMsg') === 'jump map pack f 123' && await page.evaluate(() => $('#modal').hidden), 'typing does not trip the shortcuts');
// closed and opened again: the words are kept; Back closes it
await page.evaluate(() => history.back()); await page.waitForTimeout(250); ok(await page.evaluate(() => $('#settings').hidden), 'Back closes it');
await page.evaluate(() => openReport()); ok(await page.inputValue('#rMsg') === 'jump map pack f 123', 'the words are kept');
// no signal
mode = 0; await page.tap('#rSend'); await page.waitForSelector('#rCopy:visible'); ok(await page.inputValue('#rMsg') === 'jump map pack f 123' && /did not go through/.test(await page.textContent('#rSay')), 'no signal: says so and keeps the words'); ok(await fits(), 'the failed form fits'); await shot('failed');
mode = 429; await page.tap('#rSend'); await page.waitForFunction(() => /tomorrow/.test($('#rSay').textContent)); ok(true, 'a full box says so');
mode = 200; sent.length = 0; await page.fill('#rWho', 'a@b.c'); const shown = await page.textContent('#rDetT'); await page.evaluate(() => { $('#rSend').click(); $('#rSend').click(); }); await page.waitForSelector('#rDone'); await shot('done');
ok(sent.length === 1, 'sent once on a double tap'); ok(sent[0].kind === 'feedback' && sent[0].contact === 'a@b.c' && sent[0].details === shown && sent[0].website === '', 'sends exactly what the form shows');
ok(!/Hask/.test(JSON.stringify(sent[0])), 'the sergeant\'s name is not sent');
await page.tap('#rOk'); ok(await page.evaluate(() => $('#settings').hidden && !localStorage.getItem(REPORTKEY)), 'closes, and the draft is gone');
await page.evaluate(() => openReport('bug')); await page.fill('#rMsg', 'without them'); await page.tap('#rDet'); await page.tap('#rSend'); await page.waitForSelector('#rDone'); ok(sent[1].details === '' && sent[1].kind === 'bug', 'the details can be left out');
ok(!errors.length, 'no page errors ' + errors.join(' | '));
// the crash panel hands over what broke, over the level-up picks' layer without touching it
await page.evaluate(() => { $('#settings').hidden = true; $('#modal').hidden = false; $('#modal').innerHTML = '<p id="under">x</p>'; showOops('boom', 'at here'); }); await shot('crash');
await page.tap('#oopsSend'); ok(/boom/.test(await page.textContent('#rDetT')) && await page.evaluate(() => !!$('#under') && !$('#oops')), 'the crash panel opens it with the error, and what was open stays');
for (const fs_ of [1.3]) { await page.evaluate(v => { SET.fs = v; applySet(); openReport('bug', crashText('boom', 'x')); }, fs_); ok(await fits(), 'fits at Larger text'); }
await br.close(); srv.kill();
// the server piece
const mod = await import('data:text/javascript;base64,' + Buffer.from(fs.readFileSync(root + '/functions/api/report.js')).toString('base64'));
const rows = []; const env = { DB: { prepare: q => ({ bind: (...a) => ({ first: async () => ({ n: env.n ?? rows.length, same: rows.filter(r => r[1] === a[0]).length }), run: async () => { rows.push(a); } }) }) } };
const post = async (b, o = 'https://playfromtheranks.com') => { const r = await mod.onRequestPost({ env, request: new Request('https://playfromtheranks.com/api/report', { method: 'POST', headers: o ? { Origin: o } : {}, body: typeof b === 'string' ? b : JSON.stringify(b) }) }); return r; };
ok((await post({ kind: 'bug', message: 'it broke' })).status === 200 && rows.length === 1, 'server: keeps a report');
await post({ kind: 'bug', message: 'it broke' }); ok(rows.length === 1, 'server: the same words once');
ok((await post({ message: 'spam', website: 'x' })).status === 200 && rows.length === 1, 'server: a bot is ignored');
ok((await post({ message: 'hello' }, 'https://evil.example')).status === 403 && (await post({ message: 'hello' }, null)).status === 403, 'server: other sites are refused');
ok((await post({ message: 'from the old one' }, 'https://deforddm.github.io')).headers.get('Access-Control-Allow-Origin') === 'https://deforddm.github.io', 'server: the old address may send');
ok((await post('nope')).status === 400 && (await post('null')).status === 400 && (await post({ message: ' ' })).status === 400 && (await post({ message: 5 })).status === 400, 'server: bad forms are refused');
ok((await post({ message: 'x'.repeat(30000) })).status === 413, 'server: too big is refused'); await post({ message: 'y'.repeat(9000) }); ok(rows.at(-1)[1].length === 4000, 'server: long words are cut');
env.n = 200; ok((await post({ message: 'one more' })).status === 429, 'server: full for the day');
process.exit(fail);
