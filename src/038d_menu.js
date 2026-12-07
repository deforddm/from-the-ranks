/* ============ v13.73.0: the menu (David, Nov 29, 2026: "the entire journal deeds pack etc. need an overhaul") ============
   Five tabs: Squad (the sheets, with the roster as a switch inside it), Pack, Journal (this book only), Maps and Deeds (the record).
   Save moved to Settings ("Saves and backups"); openModal('save') still opens it, from Settings, the title and the backup line.
   Maps holds this book's road, the painted maps, the flyovers, where the books meet and every other book's road.
   Without a sergeant (the title) the tabs are Deeds, Maps and Save. */
function menuTabs(){ return S ? ['pack', 'journal', 'maps', 'deeds'] : ['deeds', 'maps', 'save']; }

/* flyovers: each opens once any sergeant on this device has reached the place in its book (never before, so nothing is shown early) */
const FLYOVERS = [
  {id:'darujhistan', src:'flyover/darujhistan.html', name:'Darujhistan from the air',
   blurb:'The city at night in the year of the Pale campaign: the lake, the harbour, the districts climbing to Majesty Hill, Moon\'s Spawn over the water.',
   open:s => bookOf(s) !== 'gotm' || (s.chapter || 0) >= 3 || bookDone(s) || Object.keys(s.chapters || {}).some(n => +n >= 3)},
  {id:'darujhistan-tth', src:'flyover/darujhistan.html?era=tth', name:'Darujhistan, years on',
   blurb:'The same city in Book Eight: the sky over the lake empty now, K\'rul\'s old temple a bar, the gas still burning blue.',
   open:s => ['tth', 'dod', 'tcg'].includes(bookOf(s))},
  {id:'letheras', src:'flyover/letheras.html', name:'Letheras from the air',
   blurb:'The capital of Lether at dusk, before the war: the river quays, the Quillas Canal and the Low Walk, the Old Palace, the Azath in its yard, the unfinished Eternal Domicile.',
   open:s => ['mt', 'bh', 'rg', 'tth', 'dod', 'tcg'].includes(bookOf(s))},
  {id:'aren', src:'flyover/aren.html', name:'Aren from the air',
   blurb:'The Malazan capital of Seven Cities at dusk: the harbour and the fleet, the Keep, the walls and the landward gate, the Aren Way, the marshaling ground.',
   open:s => ['hoc', 'mt', 'bh', 'rg', 'tth', 'dod', 'tcg'].includes(bookOf(s))},
  {id:'pale', src:'flyover/pale.html', name:'Pale from the air',
   blurb:'The Free City at dusk, days after it fell: the walls, the old hall, the Second Army\'s tent lines and the cadre row, the siege works, the burned ground, and an empty sky.',
   open:() => true},
  {id:'yghatan', src:'flyover/yghatan.html', name:'Y\'Ghatan from the air',
   blurb:'The old city at dusk before the assault: the bone-coloured walls, the palace and the temple, the Fourteenth\'s siege lines and camp, the barrows along the road, the horse lines on the flanks.',
   open:s => ['rg', 'tth', 'dod', 'tcg'].includes(bookOf(s)) || (bookOf(s) === 'bh' && ((s.chapter || 0) >= 3 || bookDone(s) || Object.keys(s.chapters || {}).some(n => +n >= 3)))},
  {id:'coral', src:'flyover/coral.html', name:'Coral from the air',
   blurb:'The Pannion city by the sea at night: the keep on its height, the rooftops, the walls, the rings of fires on the plain, the long hill, the mountains.',
   open:s => ['hoc', 'mt', 'bh', 'rg', 'tth', 'dod', 'tcg'].includes(bookOf(s)) || (bookOf(s) === 'moi' && ((s.chapter || 0) >= 7 || bookDone(s) || Object.keys(s.chapters || {}).some(n => +n >= 7)))},
  {id:'chain', src:'flyover/chain.html', name:'The Chain of Dogs from the air',
   blurb:'The column on the Odhan at dusk, walking west: the rearguard, the walking, the wagons and the herds, the riders gone ahead, and the river.',
   open:s => flyReached(s, 'dg', 4)},
  {id:'kravos', src:'flyover/kravos.html', name:'Kravos Hill from the air',
   blurb:'The Letherii army camped below Kravos Hill at dusk: the tents, the commanders\' banners, the Edur fires apart, the farmland and the road west.',
   open:s => flyReached(s, 'rg', 4)},
  {id:'wastes', src:'flyover/wastes.html', name:'The Wastes from the air',
   blurb:'The army on the march across the Wastes, late in the day: the files, the wagons, a herd far off, the escort behind, and a sky too big.',
   open:s => flyReached(s, 'dod', 5)},
  {id:'glass', src:'flyover/glass.html', name:'The Glass Desert from the air',
   blurb:'The column crossing the glass by night without a lamp, stars overhead and underfoot.',
   open:s => flyReached(s, 'tcg', 3)}];
/* v13.80.0: open once a sergeant on this device has reached that book's chapter, or any later book */
function flyReached(s, book, ch){
  const order = ['gotm', 'dg', 'moi', 'hoc', 'mt', 'bh', 'rg', 'tth', 'dod', 'tcg'], b = bookOf(s);
  if (order.indexOf(b) > order.indexOf(book)) return true;
  return b === book && ((s.chapter || 0) >= ch || bookDone(s) || Object.keys(s.chapters || {}).some(n => +n >= ch));
}
const flyoversOpen = () => { const all = allSergeants(); return FLYOVERS.filter(f => all.some(({s}) => { try { return f.open(s); } catch(e) { return false; } })); };

function mapsHTML(){
  const all = allSergeants(), cur = S ? bookOf(S) : null, B = cur ? (BOOKS[cur] || BOOKS.gotm) : null;
  const played = shelfBooks().map(x => x.id).filter(b => b !== cur && all.some(({s}) => bookOf(s) === b));
  const fly = flyoversOpen();
  return `${S ? `<h4 class="jh">The road <small>Book ${B.word} · ${esc(B.name || B.title)}</small></h4><div class="route"><canvas data-route="${cur}"></canvas></div>` : `<p class="fine">Every book's road, and where the books meet.</p>`}
    ${typeof artMapsHTML === 'function' ? artMapsHTML() : ''}
    ${fly.length ? `<h4 class="jh">Flyovers</h4><div class="flylist">${fly.map(f => `<button class="btn flyrow" data-fly="${f.id}"><b>${f.name}</b><small>${f.blurb}</small></button>`).join('')}</div>` : ''}
    ${typeof whereBooksMeetHTML === 'function' ? whereBooksMeetHTML(!S) : ''}
    ${played.length ? `<h4 class="jh">${S ? 'The other roads' : 'The roads'}</h4>${played.map(b => { const X = BOOKS[b];
      return `<details class="gloss bookroad"><summary>Book ${X.word} · ${esc(X.name || X.title)}</summary><div class="route"><canvas data-route="${b}"></canvas></div></details>`; }).join('')}` : ''}`;
}
function bindMaps(m){
  if (typeof bindArtJournal === 'function') bindArtJournal(m);
  m.querySelectorAll('details.meet').forEach(d => { if (typeof atlWorldWarm !== 'function') return; const sm = d.querySelector('summary'); // v13.98.0: its plate is made as it is about to be unfolded
    /* v13.101.5: and now from the moment the tab is shown, a piece at a time while the page is idle; a press or an unfolding hurries the
       rest, as does its being shown open (the title's Maps tab), where it used to be drawn before the tab could open (about 100 ms) */
    if (sm) { ['pointerenter', 'focus'].forEach(ev => sm.addEventListener(ev, () => atlWorldWarm(d))); sm.addEventListener('pointerdown', () => atlWorldWarm(d, true)); }
    d.addEventListener('toggle', () => { if (d.open) atlWorldWarm(d, true); }); atlWorldWarm(d, d.open); });
  m.querySelectorAll('[data-fly]').forEach(b => b.onclick = () => { const f = FLYOVERS.find(x => x.id === b.dataset.fly); if (f) openFly(f.src, b); });
  const cvs = [...m.querySelectorAll('canvas[data-route]')];
  const farthest = b => { if (S && bookOf(S) === b) return S; const mine = allSergeants().filter(({s}) => bookOf(s) === b).map(({s}) => s);
    return mine.sort((x, y) => (bookDone(y) - bookDone(x)) || ((y.chapter || 0) - (x.chapter || 0)))[0] || {chapter:0, book:b}; };
  routeAnim = cvs.length ? t => { const live = cvs.filter(c => c.isConnected && !$('#modal').hidden); if (!live.length) { routeAnim = null; return; }
    live.forEach(c => { if (c.closest('details') && !c.closest('details').open) return; drawRoute(c, Object.assign({}, farthest(c.dataset.route), {book:c.dataset.route}), t); }); } : null;
}
