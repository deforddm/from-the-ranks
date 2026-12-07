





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



function skipAsk(){
  B.over = true; B.busy = true; B.asking = true; updBattleUI();
  const sh = $('#sheet'); sh.hidden = false;
  sh.innerHTML = `<div class="sp">Before the first fight</div><div class="txt">${fmt('You are playing on Story. Fights can be skipped: each one ends as it begins, as a win, with its experience, its spoils and the story after it as written, and nobody falls.\n\nYou can change this later in Settings, under Difficulty.')}</div>
    <div class="choices"><button class="choice" id="skFight">Fight them</button><button class="choice" id="skSkip">Skip the fights</button></div>`;
  sh.scrollTop = 0; toTop();
  const pick = skip => { if (!B || !B.asking) return; AUDIO.play('click'); S.skipFights = skip; save(); sh.hidden = true; sh.innerHTML = ''; B.asking = false;
    if (skip) return skipFight();
    B.over = false; const b0 = B; setTimeout(() => { if (B === b0 && !B.over && B.turn === 0 && B.idx === -1) nextTurn(); }, 600); };
  $('#skFight').onclick = () => pick(false); $('#skSkip').onclick = () => pick(true);
}
{ const _sb = startBattle; startBattle = function(id, opt){ const r = _sb.apply(this, arguments);
    try { if (B && B.id === id && !B.over && S.scene === 'battle') {
      if (skipFightsOn()) skipFight();
      else if (S.skipFights === undefined && DIFF() === DIFFS.story && !(opt && opt.stage === 2)) skipAsk(); } } catch(e) { console.warn('skipFight', e); }
    return r; }; }
