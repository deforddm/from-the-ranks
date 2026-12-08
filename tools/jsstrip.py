"""Comment stripping for build.py (v13.101.17). The js/ files and game.js are built from src/ with every comment taken out:
about a tenth of what a player downloads was comments. Line numbers stay exactly as in src/ (a comment that held line breaks
leaves the same line breaks), so an error's line number still points at the right line of src/. Strings, template literals and
regular expressions are kept whole, so code that reads a function's own text (030's ONWARD_RE, 988's armour notes) sees the
same code. Since v13.101.18 a character past U+00FF inside a string, template or regular expression is written as a \\u escape
(latin1 below), so every built file is held one byte a character. After changing this file, compare the token streams of src/
and the built files (tools/strip_check.mjs, also run by CI)."""
import re
_KW = {'return','typeof','instanceof','in','of','new','delete','void','throw','case','do','else','yield','await'}
_ID = re.compile(r'[A-Za-z0-9_$\u0080-￿]')
def latin1(t):
    """The text of one string, template piece or regular expression, with every character past U+00FF written as a \\u escape
    (v13.101.18). It means the same; a file with no such character is held by the browser one byte a character, not two.
    A backslash before such a character (an escape that means the character itself) goes with it."""
    if all(ord(c) < 256 for c in t): return t
    r = []; k = 0
    def u(c):
        o = ord(c)
        if o > 0xFFFF: o -= 0x10000; return '\\u%04X\\u%04X' % (0xD800 + (o >> 10), 0xDC00 + (o & 0x3FF))
        return '\\u%04X' % o
    while k < len(t):
        c = t[k]
        if c == '\\' and k + 1 < len(t):
            d = t[k+1]; r.append(u(d) if ord(d) > 255 else c + d); k += 2; continue
        r.append(u(c) if ord(c) > 255 else c); k += 1
    return ''.join(r)
def strip_js_comments(s):
    """Drop every comment from JavaScript source s. A comment that holds line breaks leaves the same line breaks, so line numbers
    stay as in src/; any other comment leaves one space, so tokens never join. The spaces just before a comment go with it."""
    out = []; i = 0; n = len(s); last = None  # last significant token: 'id', 'kw', 'num', 'str', 'tpl', 're', or the punctuator itself
    stack = []  # one entry per open template ${ }: the depth of { } inside it
    def drop_trailing_spaces():
        while out and out[-1] in (' ', '\t'): out.pop()
    def tpl(i):  # scan a template literal's text from i (just after ` or }), return (index after it, finished?)
        while i < n:
            c = s[i]
            if c == '\\': out.append(latin1(s[i:i+2])); i += 2; continue
            if c == '`': out.append(c); return i + 1, True
            if c == '$' and i + 1 < n and s[i+1] == '{': out.append('${'); stack.append(0); return i + 2, False
            out.append(latin1(c)); i += 1
        raise ValueError('unterminated template')
    while i < n:
        c = s[i]
        if c == '/' and i + 1 < n and s[i+1] == '/':
            j = s.find('\n', i); j = n if j < 0 else j
            drop_trailing_spaces(); i = j; continue
        if c == '/' and i + 1 < n and s[i+1] == '*':
            j = s.find('*/', i + 2)
            if j < 0: raise ValueError('unterminated comment')
            k = s.count('\n', i, j); drop_trailing_spaces(); out.append('\n' * k if k else ' '); i = j + 2; continue
        if c in '\'"':
            j = i + 1
            while j < n and s[j] != c:
                if s[j] == '\\': j += 1
                elif s[j] == '\n': raise ValueError('newline in string at %d' % i)
                j += 1
            out.append(latin1(s[i:j+1])); i = j + 1; last = 'str'; continue
        if c == '`':
            out.append(c); i, done = tpl(i + 1)
            if done: last = 'tpl'
            else: last = '('
            continue
        if c == '{':
            if stack: stack[-1] += 1
            out.append(c); i += 1; last = '{'; continue
        if c == '}':
            if stack and stack[-1] == 0:
                stack.pop(); out.append(c); i, done = tpl(i + 1)
                if done: last = 'tpl'
                else: last = '('
                continue
            if stack: stack[-1] -= 1
            out.append(c); i += 1; last = '}'; continue
        if c == '/':
            if last in (None, 'kw') or (last not in ('id', 'num', 'str', 'tpl', 're', ')', ']', '++', '--') ):
                j = i + 1; cls = False
                while j < n:
                    d = s[j]
                    if d == '\\': j += 2; continue
                    if d == '\n': raise ValueError('newline in regex at %d' % i)
                    if cls:
                        if d == ']': cls = False
                    elif d == '[': cls = True
                    elif d == '/': break
                    j += 1
                j += 1
                while j < n and _ID.match(s[j]): j += 1
                out.append(latin1(s[i:j])); i = j; last = 're'; continue
            out.append(c); i += 1; last = '/'; continue
        if _ID.match(c):
            j = i + 1
            while j < n and _ID.match(s[j]): j += 1
            w = s[i:j]; out.append(w); i = j
            last = 'num' if c.isdigit() else ('kw' if w in _KW else 'id'); continue
        if c in ' \t\r\n﻿   ':
            out.append(c); i += 1; continue
        if c == '.' and i + 1 < n and s[i+1].isdigit():
            j = i + 1
            while j < n and _ID.match(s[j]): j += 1
            out.append(s[i:j]); i = j; last = 'num'; continue
        if c in '+-' and i + 1 < n and s[i+1] == c:
            out.append(c + c); i += 2; last = c + c; continue
        out.append(c); i += 1; last = c
    if stack: raise ValueError('unclosed template expression')
    return ''.join(out)
def strip_css_comments(s):
    """Drop every comment from a style sheet (v13.101.29). Quoted strings are kept whole. A comment is no token in CSS (the
    selector .a/**/.b is .a.b), so it leaves nothing; a line left empty goes with it. tools/pagestrip_test.mjs checks that the
    browser reads every rule the same."""
    out = []; i = 0; n = len(s)
    while i < n:
        c = s[i]
        if c in '"\'':
            j = i + 1
            while j < n and s[j] != c:
                j += 2 if s[j] == '\\' else 1
            out.append(s[i:j+1]); i = j + 1; continue
        if c == '/' and s.startswith('/*', i):
            j = s.find('*/', i + 2); i = n if j < 0 else j + 2; continue
        out.append(c); i += 1
    return '\n'.join(l.rstrip() for l in ''.join(out).split('\n') if l.strip()) + ('\n' if s.endswith('\n') else '')
def strip_page_comments(page):
    """The page's own comments (v13.101.29): HTML comments, comments inside each <style>, and inside each inline <script>
    (strip_js_comments, so its lines stay where they were)."""
    page = re.sub(r'<!--.*?-->\n?', '', page, flags=re.S)
    page = re.sub(r'(<style>)(.*?)(</style>)', lambda m: m.group(1) + strip_css_comments(m.group(2)) + m.group(3), page, flags=re.S)
    return re.sub(r'(<script>)(.*?)(</script>)', lambda m: m.group(1) + strip_js_comments(m.group(2)) + m.group(3), page, flags=re.S)
