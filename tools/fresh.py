"""Sections added on 23 Dec 2026 after the call with the founder: the signature wall, 3D agents, tools deck, Edu Stacks shelf, CuttrHIGH / CuttrUNI."""
import os, random, re
from parts import *
N_ = A + "new/"
HERE = os.path.dirname(os.path.abspath(__file__))

# ---------------------------------------------------------------- programme band: a wall of signatures behind three real logos
LOCK = {"cuttrtalkx": '<span>Cuttr</span><b>Talk</b><b class="g-x">X</b>', "cuttrraga": f'<img src="{N_}raga-dark.webp" alt="" width="666" height="114">', "cuttrjr": '<span>Cuttr</span><b class="g-jr">JR</b>'}
# every signature font only holds the letters of its own name
NM = "Aarav|Meera|Wei Lin|Priya|Daniel|Kavya|Rohan|Sofia|Arjun|Tara|NOAH|Dev|Ishaan|Mia|Ananya|Leo|Jia Hui|Vikram|Nila|Omar|Zara|Hana|Adi|Farah|Kiran|Sam|Riya|Ray|Yusuf|Anika|Lakshmi|Ben|Chloe|Isha|Zayn|Maya".split("|")
SZ = [46,44,21,38,27,29,27,30,36,38,30,19,27,29,52,46,42,46,46,32,42,40,46,48,20,40,36,20,44,36,26,20,42,28,32,54]
def sig(i, x, y, o, r, side="left", k=1):
    return f'<span class="sig" style="{side}:{x}%;top:{y}%;font:{round(SZ[i] * k)}px/1.3 S{i};--r:{r}deg;--o:{o};--d:{(i * 7 % 20) / 20:.2f}s">{NM[i]}</span>'
def wall():
    rnd = random.Random(7); o = ""
    top = [(0,1.5,14),(5,8.6,46),(9,15,8),(2,22,34),(16,28.2,60),(12,1.6,70),(26,20,66),(22,31.4,12)]           # left of the handwriting
    o += "".join(sig(i, x, y, rnd.choice((.2,.26,.32,.4)), rnd.randint(-13, 9)) for i, x, y in top)
    top = [(14,1.2,8),(7,10,40),(35,17,4),(24,24.6,30),(17,29.6,58),(4,2.4,66),(13,17,72),(20,32,12)]            # right of it
    o += "".join(sig(i, x, y, rnd.choice((.2,.26,.32,.4)), rnd.randint(-11, 11), "right") for i, x, y in top)
    return f'<div class="wallsigs" aria-hidden="true">{o}</div>'
def corner(ids):  # spots to the right of the text; fresh.js hides any that would touch words
    spots = ((0, 5, -8), (4, 20, 6), (0, 35, -5), (6, 49, 7), (0, 63, -6), (3, 79, 5))
    return '<div class="cornersigs" aria-hidden="true">' + "".join(sig(i, x, y, o, r, "right", .8) for i, (x, y, r), o in zip(ids, spots, (.32, .24, .36, .26, .3, .34))) + '</div>'
def foot():
    ids = (19, 25, 0, 2, 5, 9, 22, 13, 16, 35, 20, 24); rs = (-6, 4, -9, 5, -4, 7, -8, 3, -5, 8, -7, 4)
    return '<div class="wallsigs" aria-hidden="true">' + "".join(sig(i, 1 + n * 8.3, (4, 26)[n % 2], (.3, .22, .36, .26)[n % 4], rs[n], "left", .74) for n, i in enumerate(ids)) + '</div>'
def band():
    ids = ((1, 28, 33, 11, 18, 6), (3, 34, 21, 31, 23, 10), (29, 15, 32, 8, 27, 30))
    cards_ = "".join(f'<article class="bp">{corner(ids[n])}<h3 class="lockup" aria-label="{p["n"]}">{LOCK[k]}</h3><p class="bp-tag">{p["tag"]}</p><p class="bp-ld">{p["lead"]}</p><div class="row"><button class="pillbtn glassy" type="button" data-letter="l-{k}">Read announcement</button><a class="glassy" href="{CALL}&amp;programme={k}">Book a call</a></div></article>' for n, (k, p) in enumerate(PROGS.items()))
    return f'<section class="band" aria-labelledby="band-h"><i class="lamp" aria-hidden="true"></i><div class="wrap wallhead">{wall()}<p class="hand">Singapore to the World</p><h2 id="band-h">Ongoing programmes</h2></div><div class="wrap band-in">{cards_}</div><div class="wrap wallfoot">{foot()}</div></section>'

# ---------------------------------------------------------------- agents in 3D: drawn over the flat ones, which stay as the fallback
def bot3(i, color, shape, n=1): return bot(color, shape, n=n, attr=f'data-a3="{i}"')
CROWD = (("innovate", ""), ("learn", "r-sq"), ("build", "r-leaf"), ("scan", "r-arch"), ("connect", "r-drop"))
def crowd3(): return '<div class="crowd a3d" aria-hidden="true">' + "".join(bot3(i, c, s, n=i % 3 + 1) for i, (c, s) in enumerate(CROWD)) + '</div>'

# ---------------------------------------------------------------- app logos
COL = dict(claude="#D97757",notion="#111",whatsapp="#fff:#25D366",googledocs="#4285F4",googlesheets="#1E9E5A",googleslides="#F4B400",googlecalendar="#4285F4",googledrive="#1A9E5F",googleclassroom="#fff:#25A667",gmail="#EA4335",youtube="#FF0000",canva="#fff:#00B8C4",linkedin="#fff:#0A66C2",notebooklm="#111",openai="#111",googlegemini="#5B7FF0",spotify="#fff:#1DB954",duolingo="#fff:#58CC02",khanacademy="#fff:#14BF96",googlescholar="#4285F4",wikipedia="#111",scratch="#fff:#4D97FF",python="#3776AB")
NAME = dict(googledocs="Google Docs",googlesheets="Google Sheets",googleslides="Google Slides",googlecalendar="Google Calendar",googledrive="Google Drive",googleclassroom="Google Classroom",youtube="YouTube",linkedin="LinkedIn",notebooklm="NotebookLM",googlegemini="Gemini",whatsapp="WhatsApp",khanacademy="Khan Academy",googlescholar="Google Scholar",openai="ChatGPT")
nm = lambda n: NAME.get(n, n.title())
def svg(n):
    if n == "grok": return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M17.5 7A7.6 7.6 0 1 0 19 14M8 16 20.5 3.5"/></svg>'
    return f'<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="{re.search(r"<path d=.([^>]+?).(?:/>|>)", open(os.path.join(HERE, "icons", n + ".svg")).read())[1]}"/></svg>'
def sty(n): c = COL.get(n, "#111").split(":"); return f"--fg:{c[0]}" + (f";--bg:{c[1]}" if len(c) > 1 else "")
DECK = "claude googledocs canva googlecalendar youtube notion googledrive whatsapp googlesheets linkedin googleslides grok notebooklm googleclassroom spotify gmail scratch googlescholar openai khanacademy python duolingo googlegemini wikipedia".split()
def deck():
    li = "".join(f'<li style="{sty(n)}" data-n="{nm(n)}"><span>{svg(n)}</span></li>' for n in DECK)
    return f'''<section class="tools" id="tools" aria-labelledby="tools-h"><div class="wrap"><div class="toolbox"><header class="sec-head center"><p class="eyebrow">Your tools</p><h2 id="tools-h">Unlimited tools and context. Start from where you {_i("left off")}.</h2><p class="lead">Notes in Docs, a video from class, feedback in a chat. Bring it all in and keep learning from the exact point you stopped.</p></header><div class="deck" role="img" aria-label="Apps you can bring context from, such as {", ".join(nm(x) for x in DECK[:12])}"><ul>{li}</ul></div></div><p class="fine tools-n">App names and logos belong to their owners.</p></div></section>'''
def _i(t): return f'<span class="serif-i">{t}</span>'

# ---------------------------------------------------------------- art for two of the platform cards
def orbit():
    ob = "claude googledocs notion youtube whatsapp canva".split()
    ring = "".join(f'<li style="--a:{i * 60}deg;{sty(n)}"><span>{svg(n)}</span></li>' for i, n in enumerate(ob))
    return f'<div class="orbit" aria-hidden="true"><i class="or o1"></i><i class="or o2"></i><img src="{A}art/brain.webp" alt="" width="700" height="550" loading="lazy"><ul>{ring}</ul></div>'
def curio():
    q = ("Who can join?", "What can my school book today?", "What does it cost?")
    return f'<div class="curio" aria-hidden="true">{bot3(0, "innovate", "")}' + "".join(f'<p class="qb q{i}">{t}</p>' for i, t in enumerate(q, 1)) + '</div>'

# ---------------------------------------------------------------- Edu Stacks shelf: k, name, ground, line, accent
P1, P2, P3, P4, P5, P6, P7, P8 = "#10193a", "#33101c", "#0b2b25", "#27133a", "#33200c", "#0b2738", "#17181d", "#1c2a10"
STACKS = [("eng","Engineering",P6,"#bfe3f2","#ff9d5c"),("med","Medicine",P2,"#ffd3cf","#ff6b6b"),("ai","AI, ML and CT",P1,"#c9d6ff","#6f9bff"),("mte","Music Technology",P4,"#ecd2ff","#c07bff"),("biz","Business",P5,"#ffe6b8","#ffb93c"),("qua","Quantum Computing",P6,"#c6f1ff","#45c9f0"),("ast","Astrophysics",P7,"#ffe2bd","#ff8f45"),("sus","Sustainability",P8,"#e3f5bf","#94d65a"),("neu","Neuroscience",P4,"#ffd5ee","#f277c4"),("gen","Gene-Editing Technology",P3,"#c9f5e6","#3fd6a5"),("rob","Robotics",P7,"#dfe3ea","#ff7a4a"),("des","Design Thinking",P2,"#ffdcd2","#ff9478"),("cli","Climate Science",P1,"#dbe6ff","#ff8a5c"),("men","Music Engineering",P5,"#ffe2c4","#ff9a3d"),
 ("spc","Space Technology",P1,"#dcdfff","#ffb37a"),("flu","AI Fluency",P4,"#dcd2ff","#9b7bff"),("ent","Entrepreneurship",P3,"#d5f5e9","#ffd257"),("bci","Brain-Computer Interfaces",P7,"#d5fbee","#5fe0b6"),("aer","Aerospace Technology",P6,"#d2ecfb","#6fc0f0"),("syn","Synthetic Biology",P8,"#eefac6","#c3e24d"),("agi","Artificial General Intelligence",P7,"#ffffff","#8fb0ff"),("psy","Psychology",P2,"#ffdbe2","#ff89a6"),("agt","Agentic Systems",P1,"#d3e1ff","#5b8dff"),("bio","Biotechnology",P3,"#d2f7e4","#ffb48c"),("spa","Spatial Computing",P4,"#f5d2ff","#d57bff"),("ene","Energy Management",P5,"#fff0c2","#ffd23c"),("fut","Future Technologies",P1,"#ffd9ce","#ff7f66"),("mor","And more in the pipeline",P7,"#f1f1ee","#8b8d96")]
def edu_shelf(h="h3"):
    li = lambda q: f'<li class="po" style="--g:{q[2]};--h:{q[4]}"><canvas data-k="{q[0]}" data-a="{q[3]}" data-b="{q[4]}" aria-hidden="true"></canvas><strong>{q[1]}</strong></li>'
    ar = lambda d, t, p: f'<button type="button" class="glassy-l" data-go-shelf="{d}" aria-label="{t}"><svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{p}"/></svg></button>'
    return f'''<div class="eds" id="subjects"><div class="wrap eds-h"><div><p class="eyebrow">Edu Stacks for CuttrHIGH and CuttrUNI <span class="tagp">Coming soon</span></p><{h}>Browse subjects the way you browse {_i("shows")}.</{h}><p class="lead">Every stream, not only AI, with human interaction too.</p></div><div class="eds-b">{ar(-1, "Previous subjects", "m12 4-6 6 6 6")}{ar(1, "More subjects", "m8 4 6 6-6 6")}</div></div><div class="eds-s" tabindex="0" role="region" aria-label="Edu Stacks subjects"><ul>{"".join(map(li, STACKS[:14]))}</ul><ul>{"".join(map(li, STACKS[14:]))}</ul></div></div>'''

# ---------------------------------------------------------------- CuttrHIGH and CuttrUNI
SOON = [("high","CuttrHIGH","6th to 12th grade","CuttrHIGH: a high school student looking ahead. Learn, innovate, excel.",487,499),("uni","CuttrUNI","University students","CuttrUNI: a university student with a laptop. Innovate, research, lead.",503,499)]
def soon_cards():
    c = "".join(f'<article class="nextp reveal" id="cuttr{k}"><img src="{N_}prog-{k}.webp" width="{w}" height="{h}" alt="{al}" loading="lazy"><div class="tx"><h3>{n}</h3><p>{g}</p><span class="glassy">Coming soon</span></div></article>' for k, n, g, al, w, h in SOON)
    return f'<div class="soon-g">{c}</div>'
def soon():
    return f'<section class="section soonsec" id="coming-soon"><div class="wrap">{head("Next in line", f"Two more programmes, {_i('coming soon')}.", "CuttrHIGH is for 6th to 12th grade. CuttrUNI is for university students.")}{soon_cards()}</div></section>'
CLOUDS = '<div class="clouds" aria-hidden="true">' + "".join(f'<div class="cs {x}">' + "".join(f'<i class="c{i}"></i>' for i in range(1, 5)) + '</div>' for x in "lr") + '</div>'
