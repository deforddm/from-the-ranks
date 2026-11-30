// The menu (v13.73.0, David, Nov 29, 2026): five tabs (Squad, Pack, Journal, Maps, Deeds); the roster is a switch inside Squad;
// Save lives in Settings; the Journal is this book only (no road map, no world map); Maps holds the road, the painted maps,
// the flyovers (Darujhistan only once a sergeant has reached Book One Ch 3), where the books meet and the other roads;
// Deeds is the record with no maps. M opens Maps. A flyover opened from Maps closes back onto Maps.
// Pictures in /tmp/claude-0/shots/menu-*.png.   Usage: node tools/menu_test.mjs   (exit 1 on a failure)
import { server, browser, openGame } from './page.mjs';
import fs from 'fs';
fs.mkdirSync('/tmp/claude-0/shots', { recursive: true });
const srv = await server(); const br = await browser();
let fail = 0; const ok = (c, m) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); if (!c) fail = 1; };
const { page, errors } = await openGame(br, srv.url, { fast: true, mobile: true, touch: true, width: 390, height: 844 });
const tabs = sel => page.evaluate(s => [...document.querySelectorAll(s + ' .tabs:not(.sub) .tab')].map(b => b.dataset.t), sel);
await page.evaluate(() => { localStorage.clear(); localStorage.setItem('from-the-ranks-seen', '99.0.0'); S = newState('Hask'); S.chapter = 1; save(); startExplore('daru_street'); document.querySelectorAll('#modal').forEach(e => e.hidden = true); });
await page.waitForTimeout(300);

// the tab rows
await page.evaluate(() => openModal('pack'));
ok(JSON.stringify(await tabs('#modal')) === JSON.stringify(['squad', 'pack', 'journal', 'maps', 'deeds']), 'the modal: Squad, Pack, Journal, Maps, Deeds');
await page.evaluate(() => { $('#modal').hidden = true; openChars(0); });
ok(JSON.stringify(await tabs('#chars')) === JSON.stringify(['squad', 'pack', 'journal', 'maps', 'deeds']), 'the squad sheets: the same five');
ok(await page.evaluate(() => [...document.querySelectorAll('#chars .tabs.sub .tab')].map(b => b.dataset.t).join()) === 'soldier,story,roster', 'Soldier, Story and Roster are a switch inside Squad');
await page.evaluate(() => { closeChars(); openRoster(null); });
ok(JSON.stringify(await tabs('#modal')) === JSON.stringify(['squad', 'pack', 'journal', 'maps', 'deeds']), 'the roster: the same five, Squad lit');
await page.click('#modal .tabs.sub [data-t="story"]'); await page.waitForTimeout(150);
ok(await page.evaluate(() => !$('#chars').hidden && $('#chars .tabs.sub .tab.on').dataset.t === 'story'), 'Story from the roster opens the sheets on Story');
await page.evaluate(() => closeChars());

// Save is in Settings
await page.evaluate(() => openSettings());
ok(await page.evaluate(() => !!$('#sSaves')), 'Settings has Saves and backups');
await page.click('#sSaves'); await page.waitForTimeout(150);
ok(await page.evaluate(() => !$('#modal').hidden && $('#settings').hidden && !!$('#bDown') && /Saves and backups/.test($('#modal h2').textContent)), 'it opens the backups and save codes');

// Journal: this book only
await page.evaluate(() => openModal('journal'));
ok(await page.evaluate(() => !$('#modal canvas') && ![...document.querySelectorAll('#modal summary')].some(x => /Where the books meet/.test(x.textContent))), 'the Journal has no road map and no world map');
ok(await page.evaluate(() => [...document.querySelectorAll('#modal details')].every(d => !d.open)), 'its glossary and timeline are folded');

// Maps at Chapter 1: the road, no flyover yet
await page.evaluate(() => openModal('maps'));
ok(await page.evaluate(() => !!$('#modal canvas[data-route="gotm"]')), 'Maps: this book\'s road');
ok(await page.evaluate(() => [...document.querySelectorAll('#modal details.meet summary')].some(s => /Where the books meet/.test(s.textContent))), 'Maps: where the books meet');
ok(await page.evaluate(() => !!$('#modal [data-fly="pale"]') && !$('#modal [data-fly="darujhistan"]')), 'at Chapter 1: Pale from the air, and no Darujhistan before Chapter 3');

// Deeds: the record, no maps
await page.evaluate(() => openModal('deeds'));
ok(await page.evaluate(() => !$('#modal canvas') && ![...document.querySelectorAll('#modal summary')].some(s => /Where the books meet|When the books happen/.test(s.textContent))), 'Deeds: no maps and no timeline');

// Chapter 3: the flyover opens from Maps and closes back onto it
await page.evaluate(() => { $('#modal').hidden = true; S.chapter = 3; save(); openModal('maps'); });
ok(await page.evaluate(() => !!$('#modal [data-fly="darujhistan"]')), 'at Chapter 3: Darujhistan from the air');
await page.screenshot({ path: '/tmp/claude-0/shots/menu-maps.png' });
await page.click('#modal [data-fly="darujhistan"]'); await page.waitForTimeout(400);
ok(await page.evaluate(() => flyOpen() && /flyover\/darujhistan\.html$/.test($('#fly iframe').getAttribute('src'))), 'the flight opens');
await page.click('#flyX'); await page.waitForTimeout(200);
ok(await page.evaluate(() => !flyOpen() && !$('#modal').hidden && document.activeElement && document.activeElement.dataset.fly === 'darujhistan'), 'Back returns to Maps, focus on the button');

// another device's later book opens it too; the title's Maps has no sergeant
await page.evaluate(() => { $('#modal').hidden = true; localStorage.clear(); localStorage.setItem('from-the-ranks-seen', '99.0.0'); const s = newState('Old'); s.book = 'tth'; s.chapter = 1; S = s; save(); S = null; showTitle(); openModal('maps'); });
ok(JSON.stringify(await tabs('#modal')) === JSON.stringify(['deeds', 'maps', 'save']), 'from the title: Deeds, Maps, Save');
ok(await page.evaluate(() => !!$('#modal [data-fly="darujhistan"]') && /Maps/.test($('#modal h2').textContent)), 'a later book on the device opens the flyover');

// M opens Maps
await page.evaluate(() => { $('#modal').hidden = true; localStorage.clear(); localStorage.setItem('from-the-ranks-seen', '99.0.0'); S = newState('Hask'); save(); startExplore('daru_street'); });
await page.waitForTimeout(200); await page.keyboard.press('m'); await page.waitForTimeout(200);
ok(await page.evaluate(() => !$('#modal').hidden && $('#modal .tabs .tab.on').dataset.t === 'maps'), 'M opens Maps');

ok(!errors.length, 'no page errors' + (errors.length ? ': ' + errors.join(' | ') : ''));
await br.close(); srv.kill(); process.exit(fail);
