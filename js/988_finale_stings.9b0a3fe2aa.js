 



{ const _sf = showFinale;
  showFinale = function(i = 0){ const was = view, before = S ? S.finPage : null, r = _sf(i);
    try { if (view === 'finale' && S) { const pg = finPages()[S.finPage] || {};
      if (pg.k === 'b10credits') { if (was !== 'finale' || before !== S.finPage) AUDIO.play('coda'); }
      else if (was !== 'finale') AUDIO.play('finale'); } } catch(e) {}
    return r; }; }
