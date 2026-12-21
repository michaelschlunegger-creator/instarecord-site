"""Regenerate the public guide using only explicitly referenced public help assets."""
from pathlib import Path
import json, html, re
root = Path(__file__).parent / 'dist'
items = json.loads((root / 'how-to/guide.json').read_text())
e = html.escape
assert len({t['id'] for t in items}) == len(items)
header = (root / 'support.html').read_text()
head = header[:header.index('<main>')].replace('Support · InstaRecord', 'How-To Guide · InstaRecord')
head = head.replace('Help with recording, sharing, recovery and the optional Watch companion.',
                    'Step-by-step instructions for recording, sharing and creating minutes with InstaRecord on iPhone and Apple Watch.')
head = head.replace('https://instarecord-site.pages.dev/support','https://instarecord-site.pages.dev/how-to')
head = head.replace('</head>','<link rel="stylesheet" href="how-to.css"><script defer src="how-to.js"></script></head>')
head = head.replace('<a href="how-to.html">','<a aria-current="page" href="how-to.html">',1)
content = [head,'''<main class="manual">
<div class="guide-hero">
<div class="welcome">
<p class="small">InstaRecord <span>·</span> How-To Guide</p>
<h1>What would you<br>like to <em>do?</em></h1>
<div class="lookup" hidden>
<label for="guide-search"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></label>
<input type="search" aria-label="Search the guide" id="guide-search" placeholder="Try “share just the audio”" maxlength="240" autocomplete="off">
</div>
<div class="routes"><a href="#choose">All seven steps</a><a href="#fill">Smart Fill</a><a href="#watch-record">Apple Watch</a></div>
<p class="note">Search runs in your browser. For Apple Intelligence on a supported iPhone, open InstaRecord → Settings → How-To Guide, enter a question and tap Search with Apple Intelligence.</p>
</div>
<div class="cover" aria-hidden="true">
<img class="recording" src="how-to/home.jpg" alt=""><img class="wrist" src="how-to/watch-home.jpg" alt="">
</div></div>
<div class="book">
<div class="book-top"><h2 id="matches" aria-live="polite">Browse the guide</h2><span>Build 76 · Sample recordings</span></div>
<button id="reset" hidden>Clear search</button>
<p id="empty" hidden>Try a shorter phrase, such as “stereo”, “share” or “restore”.</p>
<div id="chapters">''']
section = None
for i,t in enumerate(items):
    assert re.fullmatch('[a-z-]+',t['id'])
    if section != t['section']:
        section = t['section']
        content.append(f'<h3>{e(section)}</h3>')
    content.append(f'''<details id="{t['id']}" data-hints="{e(t['keywords']+' '+section)}">
<summary><span>{e(t['title'])}</span><small>{len(t['steps'])} steps</small></summary>
<div class="lesson"><ol>''')
    for step in t['steps']:
        content.append('<li><div>'+e(step['text'])+'</div>')
        if 'image' in step:
            image = step['image']
            assert re.fullmatch('[a-z-]+',image)
            src = 'how-to/'+image+'.jpg'
            assert (root/src).is_file(),image
            caption = e(step['caption'])
            content.append(f'''<figure><a href="{src}" aria-label="Enlarge screenshot. {caption}"><img src="{src}" alt="{caption}" loading="lazy" decoding="async"><span aria-hidden="true">⤢</span></a><figcaption>{caption}</figcaption></figure>''')
        content.append('</li>')
    content.append('</ol><div class="finish"><p><b>What to expect</b>'+e(t['result'])+'</p><p><b>Good to know</b>'+e(t['tip'])+'</p></div>')
    content.append('<div class="routes"><a href="#guide-search" class="top">Back to topics</a>')
    if i+1<len(items):
        n=items[i+1]
        content.append(f'<a href="#{n["id"]}">Next · {e(n["title"])} →</a>')
    content.append('</div></div></details>')
content.append('''</div></div></main>
<dialog id="viewer" aria-label="Screenshot viewer"><div><button id="zoom">Zoom in</button><button id="close" autofocus>Done</button></div><div class="inspect"><img alt=""></div></dialog>''')
content.append(header[header.index('<footer>'):])
page = '\n'.join(content)
ids = re.findall(r'\bid="([^"]+)"', page)
assert len(ids) == len(set(ids)), 'Duplicate guide destination'
assert set(re.findall(r'href="#([^"]+)"', page)) <= set(ids), 'Missing guide destination'
assert re.findall(r'href="#([^"]+)">Next ·', page) == [t['id'] for t in items[1:]]
(root/'how-to.html').write_text(page)
