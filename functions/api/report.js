/* POST /api/report (v13.102.0): a player's bug report or feedback, from the form in src/035e_report.js, kept in the private
   database bound as DB (wrangler.toml). Nothing can be read back through here. It keeps what the form shows the player and the
   time, nothing else: no IP address, no cookie, no id. Sizes are capped, and so is the number kept in a day, so a flood can't
   fill the database; the same words sent twice in a day are kept once. */
const DAY_CAP = 200, MAX_BODY = 20000;
const OLD = 'https://deforddm.github.io'; // the game's old address, up until Feb 23, 2027, sends here too
const clean = (v, n) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').trim().slice(0, n);
function allowed(request){ const o = request.headers.get('Origin'); return o && (o === new URL(request.url).origin || o === OLD) ? o : null; }
const answer = (status, body, origin) => new Response(JSON.stringify(body), {status, headers: Object.assign(
  {'Content-Type':'application/json', 'Cache-Control':'no-store', 'Vary':'Origin'}, origin ? {'Access-Control-Allow-Origin':origin} : {})});

export async function onRequestOptions({request}){
  const o = allowed(request); if (!o) return new Response(null, {status:403});
  return new Response(null, {status:204, headers:{'Access-Control-Allow-Origin':o, 'Access-Control-Allow-Methods':'POST', 'Access-Control-Allow-Headers':'Content-Type', 'Access-Control-Max-Age':'86400', 'Vary':'Origin'}});
}

export async function onRequestPost({request, env}){
  const o = allowed(request); if (!o) return answer(403, {ok:false, why:'origin'});
  if (+(request.headers.get('Content-Length') || 0) > MAX_BODY) return answer(413, {ok:false, why:'size'}, o);
  let d; try { const t = await request.text(); if (t.length > MAX_BODY) return answer(413, {ok:false, why:'size'}, o); d = JSON.parse(t); } catch(e) { return answer(400, {ok:false, why:'form'}, o); }
  if (!d || typeof d !== 'object') return answer(400, {ok:false, why:'form'}, o);
  if (d.website) return answer(200, {ok:true}, o); // a box no player sees; only a bot fills it in
  const kind = d.kind === 'bug' ? 'bug' : 'feedback', message = clean(d.message, 4000), contact = clean(d.contact, 200), details = clean(d.details, 3000), version = clean(d.version, 20);
  if (message.length < 3) return answer(400, {ok:false, why:'empty'}, o);
  try {
    const since = "strftime('%Y-%m-%dT%H:%M:%SZ','now','-1 day')";
    const seen = await env.DB.prepare(`SELECT COUNT(*) AS n, COALESCE(SUM(message = ?1), 0) AS same FROM reports WHERE at > ${since}`).bind(message).first();
    if (seen.same) return answer(200, {ok:true}, o);
    if (seen.n >= DAY_CAP) return answer(429, {ok:false, why:'full'}, o);
    await env.DB.prepare('INSERT INTO reports (kind, message, contact, details, version) VALUES (?1, ?2, ?3, ?4, ?5)').bind(kind, message, contact, details, version).run();
    return answer(200, {ok:true}, o);
  } catch(e) { return answer(500, {ok:false, why:'store'}, o); }
}
