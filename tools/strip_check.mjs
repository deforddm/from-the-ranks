// v13.101.17: the build takes comments out of js/ (tools/jsstrip.py). This checks that it took out nothing else: for every src file,
// the built js/ file has the same tokens, each on the same line, no comment left, and every function's own text still answers the
// game's source-reading tests (030's ONWARD_RE and staysHere) the same way. v13.101.18: a string, template or regular expression may
// differ only by its characters past U+00FF written as \u escapes (latin1, as jsstrip.py does it), and no built file may hold such a
// character anywhere. Needs espree (node tools/strip_check.mjs).
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module'; import { execSync } from 'child_process';
const root = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
let espree; for (const base of [root + '/', '/opt/node-tools/', (() => { try { return execSync('npm root -g').toString().trim() + '/'; } catch (e) { return ''; } })()])
  { try { espree = createRequire(base + 'x.js')('espree'); break; } catch (e) {} }
if (!espree) { console.log('strip check: espree not found (npm i espree), nothing checked'); process.exit(2); }
const built = Object.fromEntries(fs.readdirSync(path.join(root, 'js')).map(f => [f.replace(/\.[0-9a-f]{10}\.js$/, '.js'), f]));
const latin1 = t => { if (!/[^\x00-\xff]/.test(t)) return t; const h = x => '\\u' + x.toString(16).toUpperCase().padStart(4, '0');
  const u = c => { const o = c.codePointAt(0); return o > 0xffff ? h(0xd800 + ((o - 0x10000) >> 10)) + h(0xdc00 + ((o - 0x10000) & 0x3ff)) : h(o); };
  const a = [...t]; let r = ''; for (let k = 0; k < a.length; k++) { const c = a[k];  // the same walk as jsstrip.py's latin1: a backslash and the character after it are one unit
    if (c === '\\' && k + 1 < a.length) { const d = a[++k]; r += d.codePointAt(0) > 255 ? u(d) : c + d; } else r += c.codePointAt(0) > 255 ? u(c) : c; } return r; };
const LIT = new Set(['String', 'Template', 'RegularExpression']);
const RES = [/\b(startBattle|chapterEnd|startChapter|finish)\s*\(/, /\btalk\s*\(/, /^\(\)\s*=>\s*\{?\s*startExplore\(\s*\)/, /^\(\)\s*=>\s*true$/, /\bstartExplore\s*\(\s*'([^']+)'/];
const fnText = (code, ast) => { const L = []; (function walk(n){ if (!n || typeof n.type !== 'string') return; if (/Function/.test(n.type)) L.push(code.slice(...n.range));
  for (const k in n) { const v = n[k]; if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v.type === 'string') walk(v); } })(ast); return L; };
let ok = 0; const bad = [];
for (const f of fs.readdirSync(path.join(root, 'src')).filter(f => f.endsWith('.js') && !f.startsWith('999_')).sort()) {
  if (!built[f]) { bad.push(f + ': no js/ file'); continue; }
  const a = fs.readFileSync(path.join(root, 'src', f), 'utf8'), b = fs.readFileSync(path.join(root, 'js', built[f]), 'utf8');
  const o = {ecmaVersion:'latest', sourceType:'script', tokens:true, comment:true, loc:true, range:true}; let A, B;
  try { A = espree.parse(a, o); B = espree.parse(b, o); } catch (e) { bad.push(f + ': ' + e.message); continue; }
  if (B.comments.length) { bad.push(f + ': ' + B.comments.length + ' comment(s) left'); continue; }
  if (/[^\x00-\xff]/.test(b)) { bad.push(f + ': a character past U+00FF is left, so the browser holds the file two bytes a character'); continue; }
  if (A.tokens.length !== B.tokens.length) { bad.push(f + ': ' + A.tokens.length + ' tokens, built ' + B.tokens.length); continue; }
  const i = A.tokens.findIndex((t, i) => t.type !== B.tokens[i].type || (LIT.has(t.type) ? latin1(t.value) : t.value) !== B.tokens[i].value || t.loc.start.line !== B.tokens[i].loc.start.line);
  if (i >= 0) { bad.push(`${f}: token ${i} on line ${A.tokens[i].loc.start.line} differs`); continue; }
  const FA = fnText(a, A), FB = fnText(b, B); const j = FA.findIndex((t, j) => RES.some(re => re.test(t) !== re.test(FB[j])));
  if (j >= 0) { bad.push(`${f}: function ${j} reads differently to the game's source tests`); continue; }
  ok++;
}
console.log((bad.length ? 'FAIL' : 'ok  ') + ` strip check: ${ok} file(s) the same code as src/` + (bad.length ? '; ' + bad.slice(0, 10).join(' | ') : ''));
process.exit(bad.length ? 1 : 0);
