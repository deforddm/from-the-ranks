// v13.100.0: Story can skip the fights (989h). Checks, at a phone's width:
//   - Settings shows Fights (Play them / Skip them) on Story only, and the switch writes S.skipFights;
//   - with it on, every fight in every book (a second ground included) ends as a win: the talk after it opens, the
//     experience is paid, nobody in the squad is down, and no page error;
//   - with it on but the difficulty Soldier, a fight is played as usual (not over at the start).
// Usage: node tools/skipfights_test.mjs   (exit 1 on a failure)
import { server, browser, openGame } from './page.mjs';
const srv = await server(); const br = await browser();
let fail = 0; const ok = (c, m) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); if (!c) fail = 1; };
const { page, errors } = await openGame(br, srv.url, { fast: true, mobile: true, touch: true, width: 390, height: 844 });

const set = await page.evaluate(() => {
  S = newState('Skip'); S.diff = 'soldier'; save(); openSettings();
  const soldier = !!document.querySelector('[data-sskip]');
  S.diff = 'story'; openSettings(); const story = document.querySelectorAll('[data-sskip]').length;
  document.querySelector('[data-sskip="1"]').click(); const on = S.skipFights === true && document.querySelector('[data-sskip="1"]').classList.contains('on');
  document.querySelector('[data-sskip="0"]').click(); const off = S.skipFights === false;
  $('#settings').hidden = true; $('#settings').innerHTML = '';
  return { soldier, story, on, off };
});
ok(!set.soldier, 'Settings: no Fights switch on Soldier');
ok(set.story === 2, 'Settings: Fights, Play them / Skip them, on Story');
ok(set.on && set.off, 'Settings: the switch sets and clears S.skipFights');

const ids = await page.evaluate(() => Object.keys(BATTLES));
const MK = { b2: 'newStateDG', b3: 'newStateMOI', b4: 'newStateHOC', b5: 'newStateMT', b6: 'newStateBH', b7: 'newStateRG', b8: 'newStateTTH', b9: 'newStateDOD', b10: 'newStateTCG' };
let done = 0, bad = [];
for (const id of ids) {
  const pre = (id.match(/^(b\d+)_/) || [])[1], ch = +((id.match(/_c(\d+)/) || [])[1] || 1);
  const r = await page.evaluate(async ([id, mk, ch]) => {
    const wait = (f, ms = 8000) => new Promise(res => { const t0 = Date.now(); const k = () => { let v; try { v = f(); } catch (e) {} if (v || Date.now() - t0 > ms) return res(v); setTimeout(k, 25); }; k(); });
    try {
      S = mk ? window[mk]('Skip', 'Other') : newState('Skip'); S.chapter = ch; S.diff = 'story'; S.skipFights = true; S.scene = 'explore'; save();
      $('#sheet').hidden = true; $('#modal').hidden = true;
      const xp0 = S.xp || 0; window.__end = [];
      if (!window.__wrapped) { window.__wrapped = 1; const _e = endBeat; endBeat = function(w){ window.__end.push({ w, down: B.units.filter(u => u.side === 'p' && !u.ally && u.hp <= 0).length, skipped: !!B.skipped }); return _e.apply(this, arguments); }; }
      startBattle(id);
      if (!B || B.id !== id) return { skip: 'did not start' };
      const startedOver = B.over;
      for (let i = 0; i < 3; i++) { // a second ground: Push on
        await wait(() => S.scene !== 'battle' || ($('#bOn') && !$('#sheet').hidden));
        if (S.scene === 'battle' && $('#bOn')) $('#bOn').click(); else break; }
      await wait(() => S.scene !== 'battle');
      const E = window.__end, down = E.length ? E.reduce((a, e) => a + e.down, 0) : -1, won = E.length > 0 && E.every(e => e.w && e.skipped);
      return { startedOver, won, scene: S.scene, xp: (S.xp || 0) - xp0, need: (BATTLES[id].xp || 0) > 0, down };
    } catch (e) { return { err: String(e && e.stack || e).split('\n').slice(0, 2).join(' | ') }; }
  }, [id, MK[pre], ch]);
  if (r.skip) continue;
  done++;
  const good = !r.err && r.startedOver && r.won && r.scene !== 'battle' && r.down === 0 && (!r.need || r.xp > 0 || r.scene === 'talk');
  if (!good) bad.push(`${id} ${JSON.stringify(r)}`);
}
ok(done > 100, `${done} fights started with the fights skipped`);
ok(!bad.length, `every one ends as a win, nobody down${bad.length ? ': ' + bad.slice(0, 8).join('\n   ') : ''}`);

const sol = await page.evaluate(() => { S = newState('Skip'); S.diff = 'soldier'; S.skipFights = true; S.chapter = 1; save();
  const id = Object.keys(BATTLES).find(k => !/^b\d+_/.test(k)); startBattle(id); const o = B.over; return { id, o }; });
ok(!sol.o, `on Soldier the fight is played (${sol.id})`);
const errs = errors.filter(e => !/favicon|net::/.test(e));
ok(!errs.length, `no page errors${errs.length ? ': ' + errs.slice(0, 5).join(' | ') : ''}`);
await br.close(); srv.kill(); process.exit(fail);
