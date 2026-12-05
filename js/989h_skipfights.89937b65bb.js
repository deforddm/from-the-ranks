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
/* v13.101.0 (David, Dec 4, 2026: "Make the choice to skip battle available the first time you come to combat in story mode"): a Story sergeant
   who has never chosen (S.skipFights undefined) is asked at the first fight, over its board, with the fight held (B.over) until they answer.
   Either answer is kept on the save and the question never comes again; Settings still changes it. A second ground never asks. */
function skipAsk(){
  B.over = true; B.busy = true; B.asking = true; updBattleUI();
  const sh = $('#sheet'); sh.hidden = false;
  sh.innerHTML = `<div class="sp">Before the first fight</div><div class="txt">${fmt('You are playing on Story. Fights can be skipped: each one ends as it begins, as a win, with its experience, its spoils and the story after it as written, and nobody falls.\n\nYou can change this later in Settings, under Difficulty.')}</div>
    <div class="choices"><button class="choice" id="skFight">Fight them</button><button class="choice" id="skSkip">Skip the fights</button></div>`;
  sh.scrollTop = 0; toTop();
  const pick = skip => { if (!B || !B.asking) return; AUDIO.play('click'); S.skipFights = skip; save(); sh.hidden = true; sh.innerHTML = ''; B.asking = false;
    if (skip) return skipFight();
    B.over = false; const b0 = B; setTimeout(() => { if (B === b0 && !B.over && B.turn === 0 && B.idx === -1) nextTurn(); }, 600); }; // the fight's own first turn may have come and gone while it waited
  $('#skFight').onclick = () => pick(false); $('#skSkip').onclick = () => pick(true);
}
{ const _sb = startBattle; startBattle = function(id, opt){ const r = _sb.apply(this, arguments);
    try { if (B && B.id === id && !B.over && S.scene === 'battle') {
      if (skipFightsOn()) skipFight();
      else if (S.skipFights === undefined && DIFF() === DIFFS.story && !(opt && opt.stage === 2)) skipAsk(); } } catch(e) { console.warn('skipFight', e); }
    return r; }; }
