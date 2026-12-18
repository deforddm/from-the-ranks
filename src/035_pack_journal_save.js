/* ============ pack / journal / save ============ */
function openModal(tab){
  if (tab === 'roster' && S) return openRoster(null); // v7.2: the roster (38c)
  const m = $('#modal'); if (m.hidden) AUDIO.play('open'); m.hidden = false; m.scrollTop = 0;
  const tabs = menuTabs(); routeAnim = null; // v13.73.0: Squad, Pack, Journal, Maps, Deeds; Save lives in Settings (038d)
  const body = {
    pack:()=>`<div class="kv">${S.book === 'dg' ? `<span>Water</span><span>${chainW()} skin${chainW() === 1 ? '' : 's'}</span>` : S.book === 'mt' ? `<span>Docks</span><span>${S.silver}</span>${typeof b5DebtTotal === 'function' ? `<span>The squad's debts</span><span>${b5DebtTotal()} docks</span>` : ''}` : `<span>Silver</span><span>${S.silver}</span>`}${S.book === 'mt' ? `<span>${zoomArt('munitions/salve', 'ico', 'Healing salves', true)}</span><span>${S.inv.salve}</span>` : `<span>${zoomArt('munitions/sharper', 'ico', 'Sharpers', true)}</span><span>${S.inv.sharper}</span><span>${zoomArt('munitions/burner', 'ico', 'Burners', true)}</span><span>${S.inv.burner}</span><span>${zoomArt('munitions/cusser', 'ico', 'Cussers', true)}</span><span>${S.inv.cusser}</span>${S.inv.smoker > 0 || S.f.gotSmokers ? `<span>${zoomArt('munitions/smoker', 'ico', 'Smokers', true)}</span><span>${S.inv.smoker}</span>` : ''}<span>${zoomArt('munitions/salve', 'ico', 'Healing salves', true)}</span><span>${S.inv.salve}</span>`}
      <span>Squad level</span><span>${S.lvl} (${S.xp}/${S.lvl < lvCap() ? LEVELS[S.lvl] : '—'} xp)</span>${S.card ? `<span>${S.book === 'mt' ? 'Tile reading' : 'Deck reading'}</span><span>${CARDS[S.card].name}</span>` : ''}</div>
      ${S.wounds ? `<h4 class="jh">Wounds carried (Bridgeburner)</h4><div class="kv wounds">${SQUAD().map(id => woundOf(id) == null ? '' : `<span>${esc(NAME(id))}</span><span>${woundOf(id)} / ${S.wounds[id + '_max'] || '?'} health ${S.inv.salve > 0 && woundOf(id) < (S.wounds[id + '_max'] || 0) ? `<button class="btn sm" data-salve="${id}">Salve +8</button>` : ''}</span>`).join('')}</div><p class="fine">Wounds close when the squad rests: at the start of a chapter, or where the story lets them sleep.</p>` : ''}
      ${packKitHTML()}
      ${S.card ? `<div class="cardinline" style="margin-top:16px"><canvas id="icard" width="240" height="360"></canvas></div><p class="fine" style="text-align:center">${CARDS[S.card].fx}</p>` : ''}
      <p class="fine" style="margin-top:10px">${S.book === 'mt' ? 'Lether has no Moranth munitions. ' : 'Moranth munitions hit everything in the blast, your own squad included. '}${S.book === 'mt' ? 'Sorcery, and the surgeon\'s hands, build strain' : 'Warren magic builds strain'}; past ${strMax()}, the caster pays in blood (the limit grows at levels 4 and 7).</p>`,
    deeds:()=>deedsHTML(),
    journal:()=>`${journalHead()}<h4 class="jh">Notes</h4><ul class="jl">${journalNotes().map(l => `<li>${l}</li>`).join('')}</ul>${artJournalHTML()}${typeof visionsHTML === 'function' ? visionsHTML() : ''}${glossHTML()}${typeof timelineHTML === 'function' ? timelineHTML(false) : ''}`,
    maps:()=>mapsHTML(),
    save:()=>`${S ? `<p class="fine">Playing as <b class="who">Sergeant ${esc(S.name)}</b>. The game saves itself on this device as you play, under your sergeant's name. Anyone else can start their own sergeant from the title, and each keeps a save of their own.</p>
      <div class="row" style="margin:8px 0 16px"><button class="btn" id="bSwitch">Switch sergeant</button></div>` : ''}
      <h4 class="jh">Keep your saves safe</h4>
      <p class="fine">Saves live in this browser's storage for this site. <b>Clearing the browser's data (cache, cookies, site data) erases every sergeant on this device.</b> A backup file does not: it holds every sergeant here${roster().list.length ? ` (${roster().list.length === 1 ? 'one' : roster().list.length})` : ''}, with your settings, and loads back in with one tap. Keep one after every chapter or two.</p>
      <p class="fine" id="bkWhen">${backupMark() ? `Last backed up ${agoText(backupMark().at) || 'today'}.` : roster().list.length ? 'Never backed up on this device.' : ''}</p>
      ${roster().list.length ? `<div class="row" style="margin:8px 0 16px"><button class="btn primary" id="bDown">Save a backup file</button>${canShareBackup() ? `<button class="btn" id="bShare">Send it on (Drive, mail…)</button>` : ''}</div>` : ''}
      <label class="fine" for="bkFile">Load a backup file to bring its sergeants back</label>
      <div class="row" style="margin:8px 0 16px"><input type="file" id="bkFile" accept=".json,application/json,text/plain" hidden><button class="btn" id="bRestore">Load a backup file</button></div><p class="fine" id="bkMsg" role="status"></p>
      <h4 class="jh">Save codes</h4>
      ${S ? `<label class="fine" for="exp">Sergeant ${esc(S.name)}'s save code: one sergeant as text, for moving them to another device.</label>
      <textarea id="exp" readonly>${saveCode()}</textarea><div class="row" style="margin:8px 0 16px"><button class="btn" id="bCopy">Copy code</button></div>`
      : `<p class="fine">A save code is one sergeant as text, for moving them from another device.</p>`}
      <label class="fine" for="imp">Paste a save code to load it</label><textarea id="imp" placeholder="Paste code here"></textarea>
      <div class="row" style="margin-top:8px"><button class="btn primary" id="bLoad">Load code</button></div><p class="fine" id="impMsg"></p>`,
  };
  m.innerHTML = smartq(`<div class="mbox"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px"><h2 class="m">${tab === 'save' ? 'Saves and backups' : S ? ((BOOKS[(S.book) || 'gotm'] || BOOKS.gotm).squad || 'The squad') : tab === 'maps' ? 'Maps' : 'Deeds'}</h2><button class="btn" id="bClose">Close</button></div>
    <div class="tabs">${S ? `<button class="tab" data-t="squad">Squad</button>` : ''}${tabs.map(k => `<button class="tab ${k === tab ? 'on' : ''}" data-t="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('')}</div>
    <div>${body[tab]()}</div></div>`);
  m.querySelectorAll('.tab').forEach(b => b.onclick = () => { AUDIO.play('click'); if (b.dataset.t === 'squad') { m.hidden = true; openChars(0); } else openModal(b.dataset.t); });
  $('#bClose').onclick = () => { AUDIO.play('close'); m.hidden = true; };
  m.querySelectorAll('[data-salve]').forEach(b => b.onclick = () => { salveOut(b.dataset.salve); openModal('pack'); }); // Bridgeburner: a salve between fights
  if (tab === 'pack' && S.card) inlineCard($('#icard'), S.card, false);
  bindItemZoom(m);
  if (tab === 'deeds') bindDeeds();
  if (tab === 'journal') bindArtJournal(m);
  if (tab === 'journal' && typeof bindVisions === 'function') bindVisions(m);
  if (tab === 'maps') bindMaps(m); // 038d
  if (tab === 'save') {
    if ($('#bCopy')) $('#bCopy').onclick = () => { const ta = $('#exp'), b = $('#bCopy'); ta.focus(); ta.select(); AUDIO.play('click');
      const done = ok => { b.textContent = ok ? 'Copied' : 'Selected: copy it by hand'; };
      const old = () => { try { done(document.execCommand('copy')); } catch(e) { done(false); } }; // older browsers, and pages without clipboard permission
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ta.value).then(() => done(true), old); else old(); };
    if ($('#bSwitch')) $('#bSwitch').onclick = () => { AUDIO.play('click'); save(); m.hidden = true; showTitle(); };
    // v8.2: the backup file (35b). Download or share; restore merges, and asks twice before replacing a sergeant already here.
    const bkSaid = t => { $('#bkWhen').textContent = `Last backed up ${agoText(Date.now()) || 'today'}.`; $('#bkMsg').textContent = t; };
    if ($('#bDown')) $('#bDown').onclick = () => { AUDIO.play('click'); bkSaid(downloadBackup() ? `Saved as ${backupName()}. Keep it somewhere the browser can't clear: Files, Drive, or mail it to yourself.` : 'The file could not be made here. Copy the save code below instead.'); };
    if ($('#bShare')) $('#bShare').onclick = () => { AUDIO.play('click'); shareBackup().then(ok => { if (ok) bkSaid('Sent.'); }); };
    const br = $('#bRestore'), bf = $('#bkFile'); let pending = null;
    const unarmBk = () => { pending = null; br.classList.remove('warn'); br.textContent = 'Load a backup file'; };
    const applyBk = b => { const n = restoreBackup(b); unarmBk(); $('#bkMsg').textContent = n ? `${n === 1 ? 'One sergeant' : `${n} sergeants`} back on this device.` : 'Nothing in that file could be loaded.'; if (n) { m.hidden = true; if (S) { const me = roster().list.find(e => e.id === S.sid); if (me) { const s = loadSlot(S.sid); if (s) S = s; } } showTitle(); } };
    br.onclick = () => { AUDIO.play('click'); if (pending) return applyBk(pending); bf.value = ''; bf.click(); };
    bf.onchange = () => { const f = bf.files && bf.files[0]; if (!f) return; f.text().then(t => { const b = parseBackup(t); if (!b || !b.sergeants.length) { unarmBk(); $('#bkMsg').textContent = 'That file didn\'t load. It should be a From the Ranks backup (a .json file saved from this page).'; return; }
      const cl = backupClashes(b); if (!cl.length) return applyBk(b);
      pending = b; br.classList.add('warn'); br.textContent = `Replace ${cl.length === 1 ? `Sergeant ${cl[0]}` : `${cl.length} sergeants`}`; $('#bkMsg').textContent = tapWord(`${cl.length === 1 ? `Sergeant ${cl[0]} already has` : `${cl.join(', ')} already have`} a save on this device. Tap again to replace ${cl.length === 1 ? 'it' : 'them'} with the file's copy; the file's other sergeants are added either way.`); }, () => { $('#bkMsg').textContent = 'That file could not be read.'; }); };
    // a code for a sergeant already on this device asks twice: the second tap replaces that sergeant's save
    const bl = $('#bLoad'), unarm = () => { if (bl.dataset.arm) { delete bl.dataset.arm; bl.classList.remove('warn'); bl.textContent = 'Load code'; $('#impMsg').textContent = ''; } };
    $('#imp').oninput = unarm;
    bl.onclick = () => { let s = null; try { s = JSON.parse(decodeURIComponent(escape(atob($('#imp').value.trim())))); } catch(e) {}
      if (!s || s.v !== 1) { const b = parseBackup($('#imp').value); if (b && b.sergeants.length > 1) { unarm(); $('#impMsg').textContent = 'That is a whole backup, not one sergeant\'s code: load it with Load a backup file above.'; return; } // v8.2
        unarm(); $('#impMsg').textContent = 'That code didn\'t load. Check that it was copied in full.'; return; }
      s.name = String(s.name || 'Hask').slice(0, 18); const ex = roster().list.find(e => sameSgt(e, s));
      if (ex && !bl.dataset.arm) { bl.dataset.arm = 1; bl.classList.add('warn'); bl.textContent = `Replace Sergeant ${ex.name}`; $('#impMsg').textContent = tapWord(`Sergeant ${ex.name} already has a save on this device. Tap again to replace it with the one in this code.`); return; }
      AUDIO.play('click'); s.sid = ex ? ex.id : newSid(); S = migrate(s); save(); m.hidden = true; resume(); };
  }
  m.onclick = e => { if (e.target === m) m.hidden = true; };
}
/* the journal's notes, newest chapter first. Each line waits on the flag that means the player has seen it happen, so nothing spoils. */
function journalNotes(){
  if (S.book && S.book !== 'gotm') return [1, 2, 3, 4, 5, 6, 7].filter(n => n <= (S.chapter || 1) && CHAPTERS[n] && CHAPTERS[n].journal).reverse().map(n => { try { return CHAPTERS[n].journal() || []; } catch(e) { return []; } }).flat().filter(Boolean); // later books: each chapter's own journal lines
  const f = S.f, ch = S.chapter || 0, done = n => !!(S.chapters && S.chapters[n] != null) || ch > n, here = id => SQUAD().includes(id);
  const dead = Object.keys(S.dead || {}).filter(id => TPL[id]);
  const c7 = ch >= 7 ? [
    f.c7_ellisBack ? `Ellis came back out of the dark on the Lakefront. Four days, by the Fourth's count. Longer, by hers.` : f.c7_ellisLeft ? `Ellis came back out of the dark, and went her own way from the Lakefront with Kettle's cord on her wrist.` : '',
    f.c7_ellisJoined ? `Ellis was waiting on a cask at the green door, and went in with the Fourth.` : f.c7_ellisWalked ? `Ellis was waiting at the green door. She walked east alone.` : '',
    f.c7_ellisSpoke ? `Ellis has said her piece about the hillside.` : '',
    f.c7_clawTalked || f.c7_clawBought || f.c7_clawFought ? `The grey cloak's page on the Fourth: closed.` : f.c7_clawDeal === 'took' ? `The grey cloak wrote the Fourth a pardon, and a line after every name.${f.c7_pardonEmpty ? ' The lines say nothing.' : ''}` : f.c7_clawAvoided ? `The grey cloak's page on the Fourth stays open. Entries keep.` : f.c7_clawDeal === 'refused' ? `The grey cloak offered the Fourth a pardon. You said no.` : '',
  ] : [];
  const c6 = ch >= 6 ? [
    f.c6_key === 'bridgeburners' ? `The Fete: the Fourth held Lady Simtal's garden beside the Bridgeburners while the Tyrant came up out of the ground.` : f.c6_key === 'cellars' ? `The Fete: the Fourth went under the Gadrobi crossing and stopped the Claw firing the mines.` : f.c6_key === 'alley' ? `The Fete: the Fourth followed the Adjunct into an alley. ${f.c6_steppedIn ? '"Hold him," she said, and you stepped in.' : '"Hold him," she said, and you stood aside.'}` : '',
    f.c6_orders ? `In the pack: an unsigned order, in a neat hand, to fire the charges under the crossing.` : '',
    f.c6_lornEnd ? `The Adjunct is dead. Paran has her sword.` : '',
    f.c6_wjLeg ? `Whiskeyjack's leg is splinted to a halberd shaft.` : '',
    done(6) ? `A small wrong house of living wood has grown out of Lady Simtal's lawn overnight.` : '',
    ...dead.map(id => `${TPL[id].name} ${S.dead[id].ch === 6 ? 'fell the night of the Fete' : 'is dead'}.${here('ohl') ? ' Ohl has written the name on his list.' : ''}`),
  ] : [];
  const c5 = ch >= 5 ? [
    f.c5_key ? `On the hills a puppet opened the world, and Toc the Younger went through it.` : '',
    f.c5_ellisThrough ? `Ellis went into the grey after him. Nobody has said the word <em>dead</em>.` : f.c5_ellisHeld && !f.c7_ellisSpoke ? `Ellis would have gone after him. The Fourth held on to her, and she hasn't said a word to you since.` : '',
    f.c5_tuftMarked ? `Tuft put her arm into the rent up to the elbow. She came back with grey in her hair.` : '',
    f.c5_collDown ? `The Adjunct rode a big man down on the hill road, and did not stop.` : '',
    done(5) ? `The Adjunct has gone on to the city. Paran is following her. Under the barrow, something has started to knock.` : '',
  ] : [];
  const c4 = ch >= 4 ? [
    f.c4_key === 'shield' ? `On the roofs the Fourth stood between a Guild boy and the Tiste Andii hunting him, and held. The boy's name is Vell.${SQUAD().includes('vell') ? ` He walks with the Fourth now, with forty feet of tarred line on his shoulder.` : ''}${f.c4_ellisToc ? ` Ellis went east that night, into the hills, to find her captain.` : ''}` : f.c4_key === 'aside' ? `On the roofs you let the Tiste Andii through. It killed the Guild boy in one motion, looked at the sergeant, and nodded.` : '',
    f.c4_reprisalFought ? `The Guild came for the Fourth after. Fewer of them walked home than went out.` : '',
    f.b1_c4_sappers ? `Kettle sat both nights before the roofs in the hole under the crossing with Hedge and Fiddler, keeping the nest dry. Hedge has promised her second place in the queue for a better cusser.` : '',
  ] : [];
  const c3 = ch >= 3 ? [
    f.c3_key === 'report' ? `You told the grey-haired woman at the dye-shop what the Bridgeburners are doing under the city, for forty silver.${f.c7_wjKnows ? ' Whiskeyjack knows now.' : ' Whiskeyjack does not know.'}` : f.c3_key === 'refuse' ? `You told the grey-haired woman at the dye-shop nothing, and paid for it in an alley. The Claw has the sergeant's name now.` : '',
    f.c3_wjTold ? `Whiskeyjack heard about the dye-shop from you. "Good," he said.` : '',
    f.c3_kruppeRumour ? `Kruppe, caught palming a coin at the Phoenix: the Guild's roof watchers sweep on a count of eight, and never look straight down.` : '',
  ] : [];
  const c2 = ch >= 2 ? [
    f.c2_key === 'light' ? `You rode to the light on the plain, against orders and against the clock. Black glass, and the Rhivi carried something away.` : f.c2_key === 'road' ? `You kept the road. Before dawn three tall strangers with silver hair walked into camp to ask if you had gone to the light.` : '',
    f.c2_ellisJoined ? `Ellis, Toc the Younger's scout, rides with the Fourth: six years a Claw scout, and a burned hand she doesn't explain.` : f.c2_ellisRefused ? `Ellis, Toc's scout, asked to ride with the Fourth. You kept the squad at five, and she rode on with Toc.` : '',
    f.c2_crone ? `A Great Raven called Crone landed by the fire and laughed at the Fourth.` : '',
  ] : [];
  const c1 = ch >= 1 ? [
    f.c1_reported ? `Whiskeyjack: the Fourth rides south overland with the baggage. Darujhistan.` : `Report to Whiskeyjack at the Bridgeburners' fire.`,
    f.c1_paran ? `Captain Paran walked the lines. Noble-born. Trying.` : '',
    f.b1_c1_dujek ? `Dujek Onearm at the Second's burial field, reading the helmets: "Ask for the living first. The dead keep."` : '',
    f.b1_c1_tattersail ? `Tattersail's second reading, before the Hounds: the Mason high, the Knight of High House Dark against Shadow. "Let it decide you're a wall."` : '',
    f.c1_sawHairlock ? `Tattersail's puppet turned its head.` : '',
    f.c1_plant ? `Tattersail knows about Tuft's badge. So, now, do you.` : '',
    f.c1_hounds ? `The Hounds of Shadow came through the tent lines. ${f.c1_key === 'claw' ? 'You held the crate.' : 'You held the line.'}` : '',
    f.c1_accounting ? `The Claw came to settle accounts at the picket line.` : '',
  ] : [];
  const extra = [7, 6, 5, 4, 3, 2].filter(n => n <= ch && CHAPTERS[n] && CHAPTERS[n].journal).map(n => { try { return CHAPTERS[n].journal() || []; } catch(e) { return []; } }); // optional: a chapter module may still add journal:()=>[lines]
  const tuft = (S.dead && S.dead.tuft) || !SQUAD().includes('tuft') ? '' : ['glove', 'shadow', 'dark'].includes(f.c6_tuft) ? `Tuft and the High Mage: cut, at the Fete.` : f.c7_tuftCut ? `Tuft and the High Mage: cut, at the last.` : f.c6_tuft === 'kept' ? `Tuft and the High Mage: the badge is still on her collar.` : f.c1_qbTuft ? `Tuft and the High Mage: asked, not answered.` : f.c1_plant ? `Tuft and the High Mage: unasked.` : '';
  const tav = f.c7_tav ? `Brisk's brother, Second Army: alive, on the Host's rolls.` : f.c1_pits || f.c2_badge ? `Brisk's brother, Second Army: not yet found.` : '';
  return [...extra, ...c7, ...c6, ...c5, ...c4, ...c3, ...c2, ...c1,
    f.quest ? `Recover Varrow's satchel from the north sapper tunnels and bring it to Tattersail. ${S.ending ? '(Done.)' : ''}` : `Answer the cadre's summons.`,
    f.knowStakes ? `Tattersail says the journal records who ordered what the night the Second Army died.` : '',
    f.knowDeserters ? `Garrow: Moreau's section deserted into the north tunnels. "The Fist is still counting heads."` : '',
    f.clawMet ? (f.clawFooled ? `A grey cloak at the crater believed the grave-detail story.` : `A grey cloak is paying attention to your squad.`) : '',
    f.knowTruth ? `Varrow's journal: the cadre was moved forward <em>before</em> the Spawn attacked.` : '',
    tav, tuft].flat().filter(Boolean);
}
function saveCode(){ return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); }

/* the journal's head: where the chapter stands now, and the road so far (the ending each chapter took) */
function journalHead(){
  const CH = CHAPTERS[S.chapter], a = AREAS[S.area], safe = f => { try { return f() || ''; } catch(e) { return ''; } };
  const now = S.scene === 'explore' ? (a ? safe(() => a.quest ? a.quest() : QUESTS[a.id] ? QUESTS[a.id]() : '') : '') : '';
  const road = Object.keys(S.chapters).map(Number).sort((x, y) => x - y).map(n => { const e = (CHEND[n] || {})[S.chapters[n]]; return e ? `<li><span>${n === 0 ? 'Prologue' : `Chapter ${CHAPTERS[n] ? CHAPTERS[n].number : n}${CHAPTERS[n] ? ' · ' + CHAPTERS[n].title : ''}`}</span><b>${e[0]}</b></li>` : ''; }).join('');
  return `<p class="jk">${S.chapter === 0 ? 'The prologue' : `Chapter ${CH ? CH.number : S.chapter}${CH ? ` · ${CH.title}` : ''}`}</p>${now ? `<p class="jnow">${now}</p>` : ''}${road ? `<h4 class="jh">The road so far</h4><ol class="fin-road">${road}</ol>` : ''}`;
}

/* the glossary at the foot of the journal: the words the book throws at you, unlocked as the story reaches them */
/* a later book's own glossary rows, the same shape: [chapter, word, meaning, met?] (47) */
const GLOSSX = {};
const GLOSS = [
  [0, 'The Malazan Empire', 'The Empire the Fourth serves: an Empress on the throne in Unta, armies on three continents, and a habit of taking cities.'],
  [0, "Onearm's Host", "What is left of the Second, Fifth and Sixth Armies on Genabackis, under High Fist Dujek Onearm. The Fourth are marines in it."],
  [0, 'Marines', 'Small squads with their own sapper, mage and healer, sent where a regiment would be noticed.'],
  [0, 'The Bridgeburners', "Whiskeyjack's company: veterans and sappers, the Empire's best, and the Empress's least trusted."],
  [0, 'The cadre', "The army's battle-mages. After the Pale, there are very few of them left."],
  [0, 'The Claw', "The Empress's assassins and spies. Grey cloaks. They keep lists."],
  [0, 'Warrens', 'The paths sorcery is drawn from. Tuft draws on Meanas, shadow and illusion; Ohl on Denul, healing. Draw too hard and it costs strain, and then blood.'],
  [0, 'Meanas', 'The warren of shadow and illusion: Tuft\'s. Quiet, and good for hiding things in.'],
  [0, 'Denul', 'The warren of healing: Ohl\'s. It closes wounds; it does not argue with Hood for free.'],
  [0, 'Moranth munitions', 'Grenados of fired clay or fine glass from the Moranth alchemists: sharpers throw iron, burners throw fire, smokers throw cover, and cussers take down walls. Thirteen to a crate: twelve and a dud.'],
  [0, "The Moon's Spawn", 'A mountain of black stone that floats, and hangs over whatever it chooses.'],
  [0, 'The Deck of Dragons', 'A deck of cards whose Houses are the powers of the world. A reading shows who is watching you.'],
  [0, 'Hood', 'The Lord of Death. Soldiers swear by his breath, his teeth and his gate.'],
  [0, 'Pale', 'The city the Second Army took, at the price of most of itself.'],
  [1, 'The Moranth', 'A people in chitin armour who sort themselves by colour and ride quorls, flying things like enormous dragonflies. The Black Moranth fly for Onearm.'],
  [1, 'The Hounds of Shadow', "The hunting beasts of High House Shadow, the size of horses, with eyes like lamps seen through smoke."],
  [1, 'Kurald Galain', 'The Warren of Darkness: an Elder warren, older than any the human mages draw on. Otataral does not quell it.'],
  [1, 'Mockra', 'The warren of the mind: what a person thinks they heard, and who they think said it.', () => S.lvl >= 3],
  [1, 'Shadowthrone', 'King of High House Shadow, on a throne in Shadowkeep. Nobody agrees on what he wants. Everybody agrees he is laughing.', () => godMet('tuft') || watchedVis('v3_qb')],
  [1, 'Soliel, Mistress of Healing', 'A goddess of healing, with temples across the Empire. Healers pray to her. She does not often answer soldiers.', () => godMet('ohl')],
  [1, 'Fener', 'The Boar of Summer, the god of war: the soldiers\' god, for when Hood is standing too close.', () => godMet('sgt')],
  [1, () => godMet('ellis') || godMet('vell') ? 'Cotillion, the Rope' : 'The Rope', 'The Patron of Assassins, of High House Shadow. The Guild calls on him on the rooftops; anyone with a long drop under them might.', () => godMet('ellis') || godMet('vell') || (S.chapter || 0) >= 4],
  [2, 'The Rhivi', 'Herders and riders of the central plains, who fight beside the Empire\'s enemies and carry their dead a long way.'],
  [2, 'Great Ravens', 'Ravens as big as a man, who remember everything and serve a lord they talk about far too much. Crone is the eldest.'],
  [3, 'Darujhistan', 'The City of Blue Fire: the last free city on Genabackis, lit by gas drawn up from the caverns beneath it.'],
  [3, 'Daru and Gadrobi', 'The city\'s two peoples. The Daru hold its money and its Council; the Gadrobi do its work, and give their name to the poorer districts and the hills to the east.'],
  [3, 'Oponn', 'The Twins of chance: the Lady pulls, the Lord pushes. A spinning coin is their business.'],
  [4, 'The Tiste Andii', "An old, long-lived people, tall and dark-skinned, who keep to the night. The Moon's Spawn is theirs."],
  [4, 'The Guild', "Darujhistan's assassins. They work the rooftops, and they do not like company up there."],
  [5, 'The Jaghut', 'An ancient race of solitary sorcerers, masters of ice. A few of them made themselves tyrants, and were buried for it.'],
  [5, 'Raest', 'The Jaghut Tyrant in the barrow on the Gadrobi Hills, buried by his own people a very long time ago.', () => S.f.c5_rise || (S.chapter || 0) >= 6],
  [5, "T'lan Imass", 'Undying warriors of bone and flint, bound to hunt the Jaghut for ever. They fought beside the old Emperor.'],
  [5, 'Otataral', 'A red ore that kills sorcery near it. Nobody with a warren wants to stand close to it. The Elder warrens shrug it off: Kurald Galain, Tellann, and the Jaghut\'s Omtose Phellack.'],
  [5, 'The Adjunct', "The Empress's own hand, answerable to nobody below the throne."],
  [6, "Gedderone's Fete", "Darujhistan's spring festival: masks, paper lanterns, and winter chased out of the doorways at dawn."],
  [6, 'Omtose Phellack', 'The Jaghut warren: ice, and the cold that keeps.'],
  [6, 'The Azath', 'Houses that grow out of the ground where they are needed, and keep what is put in them.'],
  [6, 'The Finnest', 'Where a Jaghut keeps their power: set outside the body, in some object, and hidden. A Tyrant without it is less than he was.', () => S.chapters && S.chapters[6] != null],
  [6, 'Dragnipur', 'A sword that keeps what it kills. They go on, in chains, dragging a wagon through the dark inside it.', () => watchedVis('v6_rake')],
];
const godMet = id => !!(S && ((S.godsMet || []).includes(id) || (S.gods && (S.gods.used || []).includes(id))));
const seenVis = id => !!(S && (S.tuftVisions || []).includes(id)); // Tuft's: seen at a reading, not replayed from the journal
const watchedVis = id => !!(S && (S.seenVisions || []).includes(id)); // any, the journal's replays too
/* a row shows from its chapter on, and only once its met() test (if it has one) is true: the player has heard the word */
function glossHTML(){
  const ch = S ? S.chapter || 0 : 0, val = x => typeof x === 'function' ? x() : x;
  const rows = (S && S.book && S.book !== 'gotm' && GLOSSX[S.book] ? GLOSSX[S.book] : GLOSS).filter(g => { try { return g[0] <= ch && (!g[3] || (S && g[3]())); } catch(e) { return false; } });
  return `<details class="gloss"><summary>Words you'll hear</summary><dl>${rows.map(([, t, d]) => `<dt>${val(t)}</dt><dd>${d}</dd>`).join('')}</dl>${ch < 7 ? `<p class="fine">More as the story reaches them.</p>` : ''}</details>`;
}

/* what's new: shown once after an update (to a player with a save), and again from the version number on the title */
/* v13.72.0: a third element 'm' marks a minor note (looks, wording, housekeeping). Minor notes never open the box by
   themselves and sit under "All changes"; the box leads with at most three notable versions. */
const NOTES = [ // v13.101.28: newest first; the notes before 13.101.0 are in 035d_notes_earlier.js, which adds them to the end
  ['13.103.0', ['Book One\'s prologue: the fight in the drowned tunnel is shorter on Story and Soldier (no more shades out of the side passages), and the camp now names its way on: the tunnel mouth, by the north wall, with its ring drawn bolder. Bridgeburner keeps the fight as it was.']],
  ['13.102.2', ['The anonymous count of how far players get now includes the steps of Book One\'s prologue, to show where new players stop. It carries no name, no cookie and nothing from your save. Nothing you see changes.'], 'm'],
  ['13.102.1', ['In Kettle\'s portrait, the two sharpers on her strap no longer have little wicks. Moranth munitions have no fuse to light; they go off when the shell breaks.'], 'm'],
  ['13.102.0', ['You can now report a bug or send feedback from inside the game: Settings, Bugs and feedback. It goes privately to the developer. Leave a name or email if you\'d like a reply, or leave it blank. If the game ever breaks, the panel that says so has a Report it button too.']],
  ['13.101.30', ['The flyovers now take their lettering from this site too, as the game does, instead of from Google. They look exactly as before.'], 'm'],
  ['13.101.29', ['The game\'s page downloads about 17% smaller. Nothing you see changes.'], 'm'],
  ['13.101.28', ['Updates download less. The notes on earlier versions now sit in a file of their own that never changes, so an update no longer brings them all again: about 52 KB less with each one. The notes read as before.'], 'm'],
  ['13.101.27', ['On a slow first visit, the loading line now counts up as the game arrives ("Loading the ten books · 42%"), so you can see it coming. A quick launch looks as before.'], 'm'],
  ['13.101.26', ['On a first visit the title and the bookshelf now appear in their own lettering straight away, instead of in a plainer stand-in that changed over a moment later.'], 'm'],
  ['13.101.25', ['The game\'s lettering now comes from this site instead of from Google, so the game no longer waits on Google before it starts. The letters look exactly as before.'], 'm'],
  ['13.101.24', ['In fights, a thrown sharper, burner, smoker or cusser, and a Quorl\'s drop, flies as a small clay munition again. Since November 18 it had shown as a faint wavering line instead. Shadow Lash\'s chain looks just as it did.'], 'm'],
  ['13.101.23', ['Updates download less: the game\'s icons, which rarely change, are now only checked rather than downloaded again with every new version. Nothing you see changes.'], 'm'],
  ['13.101.22', ['Playing with a keyboard, Tab and Shift+Tab now stay among a Deck reading\'s own buttons. Before, Shift+Tab could slip to buttons hidden behind the reading, where Enter would open things you could not see. A screen reader also now hears the reading as its own window.'], 'm'],
  ['13.101.21', ['On a sideways phone, or a small phone at Larger text, a Deck reading that is taller than the screen now scrolls, starting at the card\'s name. Before, the name and what the card does could sit above the top of the screen where nothing could reach them. Readings that fit look just as they did.'], 'm'],
  ['13.101.20', ['On the About page (the link to share), a screen reader no longer meets a "Link copied" note before anything is copied. Nothing in the game changes.'], 'm'],
  ['13.101.19', ['The About page (the link to share) uses curly apostrophes like the game, and its Difficulty line now says Story can skip the fights. Nothing in the game changes.'], 'm'],
  ['13.101.18', ['The game takes less of your device’s memory: its code files now hold only plain characters, so a browser keeps them at one byte a letter instead of two, about 9 MB less. Nothing in the game changes. About a third of the game’s files download once more with this update.'], 'm'],
  ['13.101.17', ['The game is about an eighth smaller to download: the files players get no longer carry the notes written in the code for whoever works on it. Nothing in the game changes. This one update downloads the whole game once more; after it, updates are small again.'], 'm'],
  ['13.101.16', ['On Book Ten\u2019s new-sergeant form, the Bring Book Eight\u2019s Fourth picker now looks and sizes like the other pickers, big enough for a finger, and a phone no longer zooms in when you tap it. The sound sliders in Settings are easier to press on a phone; they look the same.'], 'm'],
  ['13.101.15', ['At the table games on a small phone, the first row of buttons now stays at the foot of the screen while the talk above it scrolls, so the button to press is never below the screen. Where everything already fit, nothing moves.'], 'm'],
  ['13.101.14', ['On a phone held sideways, the table games now put the table on the left and the talk and buttons on the right, so both are on the screen together. The buttons stay at the foot of the right side while the talk scrolls above them, and the table is drawn sharp at its new size.'], 'm'],
  ['13.101.13', ['On the last page of a finale, with a large text size on a small phone, the Back, The squad and Title buttons keep their words whole and on one line. Where they and the page count don\u2019t fit side by side, the page count moves to its own line above them.'], 'm'],
  ['13.101.12', ['With the text size at Large or Larger on a narrow phone, Settings no longer runs off the right edge. A row of choices such as Difficulty, Text size or Motion now drops under its name when the two don\u2019t fit side by side, and the Settings box no longer scrolls sideways. In the book picker for a new sergeant, Unwitnessed now breaks onto two lines inside its button instead of running past it.'], 'm'],
  ['13.101.11', ['On a narrow phone (375 pixels wide or less), the long book names on the shelf, such as The Chain of Dogs and Dust on the Boots, now go on two lines instead of losing a letter or two at each end. The small version button under the shelf is also easier to tap. Nothing else on the title moves.'], 'm'],
  ['13.101.10', ['From Book Two on, the first map after Continue opens about twice as fast. The soft light and shade on the ground is now worked out while the title screen waits, instead of after you press Continue. Nothing about play or how the maps look has changed.'], 'm'],
  ['13.101.9', ['The small notes over the story now use curly apostrophes like the story does: lines such as "Hedge\'s tip: +1 cusser", the name and line of a card you draw, the fever note in Book Six, the note when a fight moves to its second ground, the screen where a god won\'t let your road end, and the habits you pick at a new level (Sapper\'s Eye). The speaker\'s name and the place over each scene are curled the same way. No change to play.'], 'm'],
  ['13.101.8', ['The last straight apostrophes are gone from the screens you see most: Settings, the small print on the title, the line under each map ("the squad\'s fire, then the wagons"), a fight\'s heading, its turn order, the name over whoever\'s turn it is, and ability buttons like Tracker\'s Mark. The line that says where to go next, and each book\'s words on the title, are curled too. They now match the story\'s curly ones. No change to play.'], 'm'],
  ['13.101.7', ['Spoken lines in the log under the map and in the fight log now have proper curly quotation marks and apostrophes, like the rest of the story. They used straight marks, which the story\'s typeface draws as two closing marks around a line such as Kettle\'s "Tunnels. Finally, something I\'m good at." Lines already in a saved game\'s map log are shown the new way too. No change to play.'], 'm'],
  ['13.101.6', ['The first tap no longer brings a short pause a moment later. When the sound starts, the bed of noise its wind or water lies on (four and a half seconds of it, made by the game itself) used to be made in one go just as the music came in, a pause of about a twentieth of a second on a computer and more on a phone; it is now made in small pieces first. The sound is exactly as before.'], 'm'],
  ['13.101.5', ['Where the books meet, in the Maps tab, no longer makes the game pause. Its map used to be painted all at once the moment it was tapped (or, from the title, before the Maps tab could open), a pause of about a tenth of a second on a slow device; it is now painted a piece at a time while the game is idle, so it is usually ready before you get to it. The map itself is exactly as before.'], 'm'],
  ['13.101.4', ['Two slips in the text mended: under Where the books meet (Journal and Maps), the line about Book Five no longer capitalises "two books later" mid-sentence; and in Book Ten, Chapter Six, the line about the wounded no longer says "and" twice.'], 'm'],
  ['13.101.3', ['The game opens faster once it is installed or has been played before. The offline copy now finds each of the game\'s files by its exact address instead of searching the whole copy for each one, which took a large share of the start-up time in Chrome. It plays and looks exactly as before.'], 'm'],
  ['13.101.2', ['The bookshelf title opens faster on a computer: it now sizes the ten titles on the spines in one pass instead of one book at a time, so the shelf appears about a twentieth of a second sooner and keeps up better while you resize the window. It looks exactly as before.'], 'm'],
  ['13.101.1', ['Fixed: leaving the Bones table in Book One while the other player was still throwing could take your stake a second time when that throw landed, and the dice kept rattling after you had gone. Leaving now settles the game once and the table goes quiet. At Kruppe\'s cups, the round is settled as soon as the cup lifts, so leaving the table straight after a pick no longer skips the win or the loss.'], 'm'],
  ['13.101.0', ['On Story, the game now asks at your first fight whether you want to fight or skip the fights, and remembers the answer. Settings, under Difficulty, still changes it.']],
];
const SEENKEY = 'from-the-ranks-seen';
const vnum = v => String(v).split('.').map(Number).reduce((a, n) => a * 1000 + (n || 0), 0);
/* since = the version this player last saw: every note after it, newest first. From the title's version number or Settings
   (since null): the newest note, with every earlier one behind "Earlier versions". */
function openNotes(since){
  const vn = v => v.split('.').map(Number).reduce((a, n) => a * 1000 + n, 0), big = n => n[2] !== 'm';
  const fresh = since ? NOTES.filter(([v]) => vn(v) > vn(since)) : [], top = (fresh.some(big) ? fresh : NOTES).filter(big).slice(0, fresh.some(big) ? 3 : 1);
  const rest = NOTES.filter(n => !top.includes(n)), small = fresh.filter(n => !top.includes(n)).length;
  const one = ([v, ls]) => `<h4 class="jh">v${v}</h4><ul class="jl">${ls.map(l => `<li>${l}</li>`).join('')}</ul>`;
  const m = $('#modal'); m.hidden = false;
  m.innerHTML = smartq(`<div class="mbox notes"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:6px"><h2 class="m" id="notesH">What's new</h2><button class="btn icon" id="bClose" aria-label="Close">×</button></div>
    ${top.map(one).join('')}
    ${small ? `<p class="hint" id="notesMore">Plus ${small} more ${small === 1 ? 'change' : 'changes'} since you last played, most of them small, under All changes.</p>` : ''}
    ${rest.length ? `<details class="gloss earlier"><summary>All changes</summary>${rest.map(one).join('')}</details>` : ''}
    <div class="row" style="margin-top:14px"><button class="btn primary" id="bNotesOk">Carry on</button></div></div>`);
  m.scrollTop = 0;
  const close = () => { AUDIO.play('click'); m.hidden = true; };
  $('#bClose').onclick = close; $('#bNotesOk').onclick = close; m.onclick = e => { if (e.target === m) m.hidden = true; };
}
function maybeNotes(has){
  let seen = null; try { seen = localStorage.getItem(SEENKEY); localStorage.setItem(SEENKEY, VERSION); } catch(e) { return; }
  if (['6.0.0','6.1.0','6.1.1','6.1.2'].includes(seen)) seen = '5.4.0'; // those shipped before their notes were written: show them all once
  if (has && seen !== VERSION && (!seen || NOTES.some(n => n[2] !== 'm' && n[0] !== seen && vnum(n[0]) > vnum(seen)))) openNotes(seen); // v13.72.0: minor-only updates stay quiet
}
