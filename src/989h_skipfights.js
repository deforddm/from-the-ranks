/* ============ v13.100.0: Story can skip the fights (David, Dec 4, 2026: "add an option in story mode to bypass combat but maintain storyline") ============
   S.skipFights, per sergeant, set in Settings under Difficulty, and only while the difficulty is Story (switching to Soldier or Bridgeburner
   plays the fights again; switching back to Story skips them again). A skipped fight opens as usual, so every book's own start-of-fight code
   runs, then ends at once through endBeat(true): the same road as a clean win, so the experience, the salve, the flags each book's win() sets,
   a second ground's "Push on" and the scene after it are all as written. Nobody in the squad falls, so a mortal fight costs no one, and a fight
   the books count rounds for reads as a middling one (its objective's rounds, else 5). Loaded after every other startBattle wrapper (989h). */
const skipFightsOn = () => !!(S && S.skipFights && DIFF() === DIFFS.story);
function skipFight(){
  const ob = B.def.objective;
  B.over = true; B.busy = true; B.skipped = true; B.mode = null; B.aim = null;
  B.units.forEach(u => { if (u.side === 'e') u.hp = 0; });
  B.round = ob && ob.rounds ? ob.rounds : 5;
  tally('skipped');
  blog(`<em>The squad sees this one through. The fights are skipped on Story; Settings brings them back.</em>`);
  updBattleUI();
  later(() => endBeat(true), pace(700));
}
{ const _sb = startBattle; startBattle = function(id){ const r = _sb.apply(this, arguments);
    try { if (skipFightsOn() && B && B.id === id && !B.over && S.scene === 'battle') skipFight(); } catch(e) { console.warn('skipFight', e); }
    return r; }; }
