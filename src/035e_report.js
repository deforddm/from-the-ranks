/* v13.102.0: report a bug, send feedback (David, Wed Dec 16, 2026: "please add a feature to report bugs and provide feedback";
   his picks: a private inbox, and an optional box for a name or email). Opened from Settings (so from the title too) and from the
   crash panel (035c), which hands over what broke. It sends to functions/api/report.js on the game's own address, which keeps it
   in a private database; nothing is sent until Send is pressed, and the details that go with it are shown first and can be left out.
   It opens in the #settings layer, above the menu and the level-up picks, so opening it never throws away what is underneath.
   What is typed is kept on the device until it is sent, so Back, a reload or no signal doesn't lose it. */
const REPORTKEY = 'from-the-ranks-report';
const reportURL = () => (/(^|\.)github\.io$/.test(location.hostname) ? 'https://playfromtheranks.com' : '') + '/api/report'; // the old address has no server piece
let reportCrash = ''; // the crash panel's text, while the form was opened from it
function reportWhere(){ let s = 'title';
  try { if (S) s = `book ${S.book || 'gotm'}, chapter ${S.chapter}, ${view}${S.node ? ', page ' + S.node : ''}${B && B.id ? ', fight ' + B.id : ''}, ${S.diff || 'soldier'}, level ${S.level || 1}`; } catch(e) {}
  return s; }
function reportDetails(){
  return (reportCrash || `From the Ranks v${VERSION}\n${reportWhere()}\n${navigator.userAgent}`) + `\nwindow ${innerWidth}x${innerHeight}, text ${SET.fs}, artwork ${SET.art ? 'painted' : 'classic'}${countAsApp() ? ', installed app' : ''}`; }
const reportDraft = () => { try { return JSON.parse(localStorage.getItem(REPORTKEY)) || {}; } catch(e) { return {}; } };
function openReport(kind, crash){
  reportCrash = crash || '';
  const m = $('#settings'), d = reportDraft(), details = reportDetails(); let k = kind || d.kind || 'bug', busy = false;
  if (m.hidden) AUDIO.play('open'); m.hidden = false;
  m.innerHTML = smartq(`<div class="mbox report"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:12px"><h2 class="m">Bugs and feedback</h2><button class="btn icon" id="rClose" aria-label="Close">×</button></div>
    <form id="rForm" novalidate>
      <div class="seg" role="group" aria-label="What kind"><button type="button" class="btn" data-rk="bug">A bug</button><button type="button" class="btn" data-rk="feedback">Feedback</button></div>
      <div class="field"><label for="rMsg" id="rMsgL"></label><textarea id="rMsg" rows="6" maxlength="4000"></textarea></div>
      <div class="field"><label for="rWho">Name or email, if you'd like a reply (optional)</label><input type="text" id="rWho" maxlength="200" autocomplete="email" autocapitalize="off" spellcheck="false"></div>
      <div class="rtrap" aria-hidden="true"><input type="text" id="rWeb" tabindex="-1" autocomplete="off"></div>
      <label class="rcheck"><input type="checkbox" id="rDet" checked><span>Send these details too. They help find the fault.</span></label>
      <pre id="rDetT"></pre>
      <p class="hint" id="rSay" role="status"></p>
      <div class="row"><button type="submit" class="btn primary" id="rSend">Send</button><button type="button" class="btn" id="rCopy" hidden>Copy it instead</button></div>
      <p class="fine">It goes privately to the developer. Your saves are not sent.</p>
    </form></div>`);
  m.scrollTop = 0;
  const msg = $('#rMsg'), who = $('#rWho'), say = t => { $('#rSay').textContent = smartq(t); };
  msg.value = d.message || ''; who.value = d.contact || ''; $('#rDetT').textContent = details;
  const keep = () => { try { localStorage.setItem(REPORTKEY, JSON.stringify({kind:k, message:msg.value, contact:who.value})); } catch(e) {} };
  const pick = v => { k = v; m.querySelectorAll('[data-rk]').forEach(b => { const on = b.dataset.rk === k; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('#rMsgL').textContent = k === 'bug' ? 'What went wrong, and what were you doing?' : 'What would you like to say?'; };
  pick(k);
  m.querySelectorAll('[data-rk]').forEach(b => b.onclick = () => { AUDIO.play('click'); pick(b.dataset.rk); keep(); });
  msg.oninput = who.oninput = keep;
  $('#rDet').onchange = () => { $('#rDetT').hidden = !$('#rDet').checked; };
  const close = () => { AUDIO.play('close'); m.hidden = true; m.innerHTML = ''; };
  $('#rClose').onclick = close; m.onclick = e => { if (e.target === m) close(); };
  const full = () => [k === 'bug' ? 'Bug' : 'Feedback', msg.value.trim(), who.value.trim(), $('#rDet').checked ? details : ''].filter(Boolean).join('\n\n');
  $('#rCopy').onclick = () => { const done = ok => say(ok ? 'Copied.' : 'It could not be copied. Select your words above and copy them.');
    try { navigator.clipboard.writeText(full()).then(() => done(true), () => done(false)); } catch(e) { done(false); } };
  $('#rForm').onsubmit = async e => { e.preventDefault(); if (busy) return;
    if (msg.value.trim().length < 3) { say('Write a few words first.'); msg.focus(); return; }
    busy = true; AUDIO.play('click'); const b = $('#rSend'), form = $('#rForm'); b.disabled = true; say('Sending…');
    const body = JSON.stringify({kind:k, message:msg.value, contact:who.value, website:$('#rWeb').value, version:VERSION, details:$('#rDet').checked ? details : ''});
    let ok = false, st = 0; const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
    try { const r = await fetch(reportURL(), {method:'POST', headers:{'Content-Type':'application/json'}, body, credentials:'omit', signal:ctl.signal}); st = r.status; ok = r.ok && (await r.json()).ok === true; } catch(err) {}
    clearTimeout(t); busy = false;
    if (ok) try { localStorage.removeItem(REPORTKEY); } catch(err) {}
    if (!form.isConnected) return; // closed while it was on its way
    if (!ok) { b.disabled = false; b.textContent = 'Try again'; $('#rCopy').hidden = false;
      say(st === 429 ? 'The box is full for today. Your words are kept here; try again tomorrow.' : 'It did not go through. Your words are kept on this device, so you can try again when you have a signal.'); return; }
    form.innerHTML = smartq(`<p id="rDone" role="status">Sent. Thank you, it helps.</p><div class="row"><button type="button" class="btn primary" id="rOk">Carry on</button></div>`);
    m.scrollTop = 0; $('#rOk').onclick = close; $('#rOk').focus({preventScroll:true}); };
}
