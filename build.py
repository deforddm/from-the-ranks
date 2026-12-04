#!/usr/bin/env python3
"""Build the page from src/. Order: 000_head.html, 001_style.css, 002_body.html, 003-998_*.js (sorted), 999_boot2.js.
Since v13.84.0 the game's code is its own file, game.js (the 003-998 files concatenated, exactly as they used to sit inside
the page), and index.html loads it with <script src="game.js?v=VERSION">. A browser reads a script file on a background
thread while it downloads and keeps the compiled code for the next launch; a script written inside the page was read on the
main thread at every launch (the page froze for it), and the page carried a second copy of the whole game in memory.
999_boot2.js stays inside the page, so the update check still runs if game.js fails. Both files are generated: never edit
either by hand."""
import glob, os, re
root = os.path.dirname(os.path.abspath(__file__)); src = os.path.join(root, 'src')
rd = lambda n: open(os.path.join(src, n), encoding='utf-8').read()
js = [os.path.basename(p) for p in sorted(glob.glob(os.path.join(src, '*.js'))) if not os.path.basename(p).startswith('999_')]
version = re.search(r"^const VERSION = '([^']+)';", rd('010_preamble.js'), re.M).group(1)
game = ''.join('\n' + rd(n) for n in js).lstrip('\n')
# a first visit that loses its connection before game.js arrives: say so where the page says it is loading
oops = "var s=document.querySelector('.bootline span');if(s){s.textContent='The game could not load. Check the connection, then reload.';s.style.animation='none'}"
page = (rd('000_head.html') + '<style>\n' + rd('001_style.css') + '</style>\n<style>[hidden]{display:none!important}body{margin:0}</style>\n</head><body>\n\n'
        + rd('002_body.html') + '<script src="game.js?v=' + version + '" onerror="' + oops + '"></script>\n\n<script>\n' + rd('999_boot2.js') + '</script>\n</body></html>\n')
open(os.path.join(root, 'game.js'), 'w', encoding='utf-8').write(game)
open(os.path.join(root, 'index.html'), 'w', encoding='utf-8').write(page)
print('index.html', len(page), 'bytes; game.js', len(game), 'bytes from', len(js), 'files; version', version)
