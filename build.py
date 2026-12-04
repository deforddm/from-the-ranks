#!/usr/bin/env python3
"""Build the page from src/. Order: 000_head.html, 001_style.css, 002_body.html, 003-998_*.js (sorted), 999_boot2.js.
Since v13.95.0 the page loads the game as one file per src/*.js file, in js/, each named for what it holds
(js/035_pack_journal_save.<hash>.js, the hash taken from its contents), in the same order as before, as plain <script> tags,
so each runs exactly where it ran inside game.js. A file whose contents do not change keeps its name from one version to the
next, so a browser, the service worker (sw.js) and Cloudflare (_headers) keep it: an update downloads only the files that
changed, not the whole game. A missing file (a page from just before a new version landed) stops the page and loads it again,
once. game.js is still built: the same code in one file, as the page loaded it from v13.84.0 to v13.94.1. An old page asks for
it, and its version check then loads the new page. 999_boot2.js stays inside the page, so the update check still runs if a
file fails. All of it is generated: never edit index.html, game.js or js/ by hand."""
import glob, hashlib, os, re
root = os.path.dirname(os.path.abspath(__file__)); src = os.path.join(root, 'src'); out = os.path.join(root, 'js')
rd = lambda n: open(os.path.join(src, n), encoding='utf-8').read()
js = [os.path.basename(p) for p in sorted(glob.glob(os.path.join(src, '*.js'))) if not os.path.basename(p).startswith('999_')]
version = re.search(r"^const VERSION = '([^']+)';", rd('010_preamble.js'), re.M).group(1)
game = ''.join('\n' + rd(n) for n in js).lstrip('\n')
# js/: one file per src file, named for its contents
os.makedirs(out, exist_ok=True)
names = []
for n in js:
    body = rd(n).encode('utf-8')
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
page = (rd('000_head.html') + '<style>\n' + rd('001_style.css') + '</style>\n<style>[hidden]{display:none!important}body{margin:0}</style>\n</head><body>\n\n'
        + rd('002_body.html') + '<script>' + miss + '</script>\n' + tags
        + "\n<script>\ntry{sessionStorage.removeItem('ftr-load')}catch(e){}\n" + rd('999_boot2.js') + '</script>\n</body></html>\n')
open(os.path.join(root, 'game.js'), 'w', encoding='utf-8').write(game)
open(os.path.join(root, 'index.html'), 'w', encoding='utf-8').write(page)
print('index.html', len(page), 'bytes; js/', len(names), 'files,', sum(len(rd(n).encode('utf-8')) for n in js), 'bytes; game.js', len(game), 'bytes; version', version)
