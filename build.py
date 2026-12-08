#!/usr/bin/env python3
"""Build the page from src/. Order: 000_head.html, 001_style.css, 002_body.html, 003-998_*.js (sorted), 999_boot2.js.
Since v13.95.0 the page loads the game as one file per src/*.js file, in js/, each named for what it holds
(js/035_pack_journal_save.<hash>.js, the hash taken from its contents), in the same order as before, as plain <script> tags,
so each runs exactly where it ran inside game.js. A file whose contents do not change keeps its name from one version to the
next, so a browser, the service worker (sw.js) and Cloudflare (_headers) keep it: an update downloads only the files that
changed, not the whole game. A missing file (a page from just before a new version landed) stops the page and loads it again,
once. game.js is still built: the same code in one file, as the page loaded it from v13.84.0 to v13.94.1. An old page asks for
it, and its version check then loads the new page. 999_boot2.js stays inside the page, so the update check still runs if a
file fails. All of it is generated: never edit index.html, game.js or js/ by hand.
Since v13.101.17 the js/ files and game.js hold the code without its comments (tools/jsstrip.py), about a tenth less to download;
every line keeps its number, so an error's line still points at the same line of src/. The comments live in src/."""
import glob, hashlib, os, re, sys
root = os.path.dirname(os.path.abspath(__file__)); src = os.path.join(root, 'src'); out = os.path.join(root, 'js')
sys.dont_write_bytecode = True; sys.path.insert(0, os.path.join(root, 'tools')); from jsstrip import strip_js_comments, strip_page_comments
rd = lambda n: open(os.path.join(src, n), encoding='utf-8').read()
def code(n):  # a src file as it ships: no comments, the same lines
    s = rd(n); c = strip_js_comments(s)
    if c.count('\n') != s.count('\n'): sys.exit('build: stripping comments moved lines in ' + n)
    return c
js = [os.path.basename(p) for p in sorted(glob.glob(os.path.join(src, '*.js'))) if not os.path.basename(p).startswith('999_')]
version = re.search(r"^const VERSION = '([^']+)';", rd('010_preamble.js'), re.M).group(1)
shipped = {n: code(n) for n in js}
game = ''.join('\n' + shipped[n] for n in js).lstrip('\n')
# js/: one file per src file, named for its contents
os.makedirs(out, exist_ok=True)
names = []
for n in js:
    body = shipped[n].encode('utf-8')
    name = n[:-3] + '.' + hashlib.sha256(body).hexdigest()[:10] + '.js'; names.append(name)
    p = os.path.join(out, name)
    if not os.path.exists(p) or open(p, 'rb').read() != body: open(p, 'wb').write(body)
for p in glob.glob(os.path.join(out, '*')):
    if os.path.basename(p) not in names: os.remove(p)
# a file that does not arrive: stop the page there (nothing after it runs) and load it again, once; a second time, say so where
# the page says it is loading. The mark is cleared once every file has run.
miss = ("function ftrMiss(){if(window.ftrMissed)return;window.ftrMissed=1;try{window.stop()}catch(e){}"
        "try{if(sessionStorage.getItem('ftr-load')!=='" + version + "'){sessionStorage.setItem('ftr-load','" + version + "');location.reload();return}}catch(e){}"
        "var s=document.querySelector('.bootline span');if(s){s.textContent='The game could not load. Check the connection, then reload.';s.style.animation='none'}}")
tags = ''.join('<script src="js/' + n + '" onerror="ftrMiss()"></script>\n' for n in names)
# v13.101.27: on a slow first visit the loading line says how far it has got ("Loading the ten books · 42%"), counted from each
# file's size (in KB) as its script finishes, so the line moves with what has arrived rather than with how many files have. It
# speaks only after 0.8 s, so a launch from the offline copy never shows it, and never once a file has failed (ftrMiss speaks then).
kb = [max(1, round(len(shipped[n].encode('utf-8')) / 1024)) for n in js]
prog = ("(function(){var w=[" + ','.join(map(str, kb)) + "],T=0,n=0,i=0,s=document.querySelector('.bootline span');for(var k=0;k<w.length;k++)T+=w[k];"
        "document.addEventListener('load',function(e){var x=e.target;if(!x||x.tagName!=='SCRIPT'||!x.src)return;n+=w[i++]||0;"
        "if(window.ftrMissed||!s||!s.isConnected||performance.now()<800)return;"
        "s.textContent='Loading the ten books \\u00b7 '+Math.min(99,Math.floor(100*n/T))+'%'},true)})();")
page = (rd('000_head.html') + '<style>\n' + rd('001_style.css') + '</style>\n<style>[hidden]{display:none!important}body{margin:0}</style>\n</head><body>\n\n'
        + rd('002_body.html') + '<script>' + miss + prog + '</script>\n' + tags
        + "\n<script>\ntry{sessionStorage.removeItem('ftr-load')}catch(e){}\n" + rd('999_boot2.js') + '</script>\n</body></html>\n')
# v13.101.29: the page goes out without its comments too (its style sheet's, its inline scripts' and its HTML comments): about 3.5 KB
# less to download on a first visit and with every update, which always brings a new index.html. They live in src/.
page = strip_page_comments(page)
open(os.path.join(root, 'game.js'), 'w', encoding='utf-8').write(game)
open(os.path.join(root, 'index.html'), 'w', encoding='utf-8').write(page)
print('index.html', len(page), 'bytes; js/', len(names), 'files,', sum(len(shipped[n].encode('utf-8')) for n in js), 'bytes (src', sum(len(rd(n).encode('utf-8')) for n in js), 'bytes); game.js', len(game), 'bytes; version', version)
