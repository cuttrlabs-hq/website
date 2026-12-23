"""Shared parts for the CuttrLabs site: shell, menus, footer, dialogs and repeated blocks."""
import html
from clay import *
A = "/assets/img/"
V = "42"  # asset version: raise it when css or js changes
CALL, JOIN = "/waitlist/?intent=call", "/waitlist/"

def roll(t): return f'<span class="roll"><span>{t}</span><span aria-hidden="true">{t}</span></span>'
def btn(t, href, cls="btn-ink", arrow=True):
    return f'<a class="btn {cls}" href="{href}">{roll(t)}' + (' <span class="arr" aria-hidden="true">→</span>' if arrow else '') + '</a>'
def ctas(lg=True, light=False):
    s = " btn-lg" if lg else ""
    a, b = (("btn-light", "btn-outline-light") if light else ("btn-ink magnetic", "btn-ghost"))
    return f'<div class="cta-row">{btn("Join the waitlist", JOIN, a + s)}{btn("Book a call", CALL, b + s, False)}</div>'
def head(eyebrow, title, lead="", center=True):
    return f'<header class="sec-head{" center" if center else ""}"><p class="eyebrow">{eyebrow}</p><h2>{title}</h2>' + (f'<p class="lead">{lead}</p>' if lead else '') + '</header>'
def section(inner, tint=False, id=""):
    return f'<section class="section{" section-tint" if tint else ""}"{f" id={chr(34)}{id}{chr(34)}" if id else ""}><div class="wrap">{inner}</div></section>'
def tabs(items, panes, label, auto=0, left=False, attrs=None, cls=""):
    attrs = attrs or [""] * len(items)
    b = "".join(f'<button type="button" role="tab" aria-selected="{"true" if i == 0 else "false"}" {attrs[i]}>{t}<i aria-hidden="true"></i></button>' for i, t in enumerate(items))
    seg = f'<div class="seg{" left" if left else ""}" role="tablist" aria-label="{label}"><span class="seg-thumb" aria-hidden="true"></span>{b}</div>'
    if auto: seg = f'<div class="seg-row">{seg}<button type="button" class="seg-pause" aria-label="Pause the rotation"></button></div>'
    p = "".join(f'<div class="pn{" on" if i == 0 else ""}" role="tabpanel">{x}</div>' for i, x in enumerate(panes))
    return f'<div class="sw {cls}{" auto" if auto else ""}" style="--t:{auto or 5}s">{seg}<div class="panes">{p}</div></div>'
def win(title, body, tag="Preview", icon=True):
    ic = f'<img src="{A}art/brain.webp" alt="" width="22" height="17">' if icon else ""
    return f'<div class="win"><div class="win-bar"><i class="dots" aria-hidden="true"></i>{ic}{title}<em>{tag}</em></div><div class="win-body">{body}</div></div>'
def stage(tone, tag, title, text, art, link, i=None, ui=True, extra="", skin=""):
    t, href = link
    return f'''<article class="stage t-{tone}{f" i{i}" if i is not None else ""}"><div class="stage-copy"><span class="tag">{tag}</span><h3>{title}</h3><p>{text}</p>{extra}<a class="btn btn-color" href="{href}">{t} <span class="arr" aria-hidden="true">→</span></a></div><div class="stage-art{" ui" if ui else ""}{" " + skin if skin else ""}">{art}</div></article>'''
def phero(eyebrow, title, lead, visual, cta=True):
    return f'<section class="phero"><div class="wrap"><p class="eyebrow">{eyebrow}</p><h1>{title}</h1><p class="lead">{lead}</p>{ctas() if cta else ""}{visual}</div></section>'
def card(tone, title, text, num="", link="", soft=False, body=""):
    return f'<article class="card reveal t-{tone}{" soft" if soft else ""}">' + (f'<p class="num">{num}</p>' if num else '') + f'<h3>{title}</h3><p>{text}</p>{body}' + (f'<p class="foot-link"><a class="tlink" href="{link[1]}">{link[0]}</a></p>' if link else '') + '</article>'
# ---------------------------------------------------------------- pictures
def im(n, alt="", cls=""): return f'<img class="{cls}" src="{A}v3/{n}-1000.webp" srcset="{A}v3/{n}-1000.webp 1000w, {A}v3/{n}.webp 2000w" sizes="(max-width: 1200px) 100vw, 1200px" alt="{alt}" width="2000" height="1125">'
SHAPES = "".join(f'<img class="shp s{i}" src="{A}v3/shape-{n}.webp" alt="" width="340" height="340">' for i, (n, d) in enumerate((("ball",1.4),("diamond",.9),("pyramid",1.8),("cube",1.1)), 1))
def picture(n, line="", shapes=True):
    """One full picture for a page hero; use-case pages add floating shapes and a Cûgent with a one-liner."""
    who = f'<div class="asks">{bot("learn", attr="data-morph")}<p>{line}</p></div>' if line else ""
    return f'<div class="pstage pic p-{n}">{im(n, cls="bg")}{SHAPES if shapes else ""}{who}</div>'
def clip(k): return f'<video src="{A}v2/{k}.mp4" poster="{A}v2/{k}.webp" muted loop playsinline preload="none" width="640" height="640" aria-hidden="true"></video><button class="vp" type="button" aria-label="Pause the clip"></button>'
def ticks(xs): return '<ul class="ticks">' + "".join(f"<li>{x}</li>" for x in xs) + "</ul>"

# ---------------------------------------------------------------- product windows
W_LEARN = win("Continue watching", f'''<div class="cover"><img src="{A}v3/c-listen.webp" alt="" loading="lazy"><div><small>Season 1 · Episode 3</small>How machines listen</div><span class="play" aria-hidden="true"></span></div><div class="meter" style="--v:62%"><i></i></div>
<div class="eps"><div><img src="{A}v3/f-stars.webp" alt="" loading="lazy">Why stars move</div><div><img src="{A}v3/c-wings.webp" alt="" loading="lazy">How wings lift</div><div><img src="{A}v3/c-arch.webp" alt="" loading="lazy">Why arches stand</div></div>''')
W_BUILD = win("Build a sound classifier", '''<div class="meter" style="--v:58%"><i></i></div><ul class="todo"><li class="ok">Record three everyday sounds<small>Done</small></li><li class="ok">Label every clip<small>Done</small></li><li class="now">Train it, then try to fool it<small>Step 3 of 5</small></li><li>Explain one mistake it made</li><li>Save the certificate to Crettel</li></ul>''')
W_INNOVATE = win("Open challenges", f'''<div class="post">{bot("scan","r-sq")}<div><strong>Sound of my city</strong><p>Map the noises of one street and pitch a fix.</p><div class="tagrow"><span>Team of 3</span><span>Showcase prize</span><span>18 applied</span></div></div></div>
<div class="post">{bot("connect","r-arch",n=2)}<div><strong>First classifier published</strong><p>“It still thinks my dog is a tractor.”</p><div class="meta">Achievement · just now</div></div></div>
<div class="post">{bot("innovate","r-leaf",n=3)}<div><strong>Looking for a co-founder</strong><p>I can code. I need someone who can sell.</p><div class="meta">Innovators · 2 replies</div></div></div>''')
SKETCH = '''<svg class="sketch" viewBox="0 0 400 190" aria-hidden="true"><path d="M120 32 C70 70 70 120 120 158" fill="none" stroke="#11131A" stroke-width="7" stroke-linecap="round"/><path d="M96 95 L168 95" stroke="#11131A" stroke-width="3"/><circle cx="172" cy="95" r="8" fill="#FFAA14"/><path class="ray" d="M380 50 L104 50 L172 95"/><path class="ray" d="M380 140 L104 140 L172 95"/><path class="ring" pathLength="1" d="M200 92 C204 62 146 58 142 92 C139 124 196 130 203 96 C205 84 198 76 190 72"/><text x="222" y="100" font-family="Cuttr Sans" font-size="14" font-weight="600" fill="#C24A0C">why here?</text></svg>'''
WAVE = '<span class="wave" aria-hidden="true">' + "<i></i>" * 9 + "</span>"
W_AGENT = win("Lesson 4 · Signals", f'''{SKETCH}<p class="say me">{WAVE}&nbsp; Why does it all meet there?</p><p class="say bt">Follow one line with your finger. What does the curve do to it?</p>''')
W_VOICE = win("Voice", f'<p class="say me">{WAVE}&nbsp; So the plant is thirsty when the soil is dry…</p><p class="say bt">How would a robot know the soil is dry?</p><p class="say me">A sensor? Two wires, maybe.</p><p class="say bt">Nice. What happens between the wires when it rains?</p>')
W_TASK = win("Background task", '<div class="meter" style="--v:74%"><i></i></div><ul class="todo"><li class="ok">Read 14 notes<small>City film</small></li><li class="ok">Group them by scene<small>Done</small></li><li class="now">Waiting for your OK<small>Review</small></li></ul>')
NODES = [(400,180,26,"teal","You"),(205,88,17,"innovate","AI film"),(80,176,14,"connect","Storyboard"),(158,296,14,"build","Shot tests"),(598,86,17,"learn","ML project"),(722,182,14,"scan","Recordings"),(622,298,14,"innovate","Mentor"),(400,46,14,"build","Course notes"),(400,318,14,"connect","Recruiter")]
EDGES = ["0-1","1-2","1-3","0-4","4-5","0-6","0-7","0-8","4-6","4-7"]
def web(tall=False):
    N = [(round(y * .92 + 14), round(x * .92 + 10), r, c, t) for x, y, r, c, t in NODES] if tall else NODES
    l = "".join(f'<line style="--i:{i}" pathLength="1" data-e="{e}" x1="{N[int(e[0])][0]}" y1="{N[int(e[0])][1]}" x2="{N[int(e[2])][0]}" y2="{N[int(e[2])][1]}"/>' for i, e in enumerate(EDGES))
    g = "".join(f'<g data-n="{i}"><circle cx="{x}" cy="{y}" r="{r}" fill="var(--{c})"/><text x="{x}" y="{y+r+20}">{t}</text></g>' for i, (x, y, r, c, t) in enumerate(N))
    return f'<svg class="web{" tall" if tall else " wide"}" viewBox="{"-30 0 432 790" if tall else "0 0 800 372"}" role="img" aria-label="Sample web of projects, courses and people">{l}{g}</svg>'
W_BRAIN = win("My Crettel", web().replace('viewBox="0 0 800 372"', 'viewBox="20 0 760 372"').replace('class="web wide"', 'class="web mini"') + '<ul class="todo"><li class="ok">Sound classifier<small>ML project</small></li><li class="now">City film<small>Claude + Higgsfield</small></li></ul>')
def os_view():
    def lk(c, a, b): return f'<li class="lk" style="--c:var(--{c})"><b></b><span><strong>{a}</strong><small>{b}</small></span></li>'
    def tile(t, a, b): return f'<div class="tile t-{t}"><small>{a}</small><strong>{b}</strong></div>'
    return f'''<div class="os"><div class="win-bar"><i class="dots" aria-hidden="true"></i><img src="{A}art/brain.webp" alt="" width="22" height="17">My Crettel<em>Preview</em></div><div class="os-grid"><ul>{lk("learn","Sound classifier","Machine learning project")}{lk("innovate","City film","Made with Claude + Higgsfield")}{lk("build","How machines listen","Course notes")}{lk("scan","A mentor in research","How can they help?")}</ul><div class="core">{bot("learn", attr="data-morph")}</div><div class="tiles">{tile("learn","Projects","Everything you built")}{tile("build","Courses","Everything you studied")}{tile("connect","People","Who can help next")}{tile("innovate","Edu Stacks","What it proves")}</div></div></div>'''
def web_view(): return f'<div class="os"><div class="win-bar"><i class="dots" aria-hidden="true"></i><img src="{A}art/brain.webp" alt="" width="22" height="17">My Crettel · web<em>Preview</em></div><div style="padding:clamp(10px,2vw,28px)">{web()}{web(True)}</div></div>'
def brain_tabs(): return tabs(["OS view", "Web view"], [os_view(), web_view()], "Crettel views", auto=5)

# ---------------------------------------------------------------- shared content
PROGS = {
 "cuttrtalkx": dict(n="CuttrTalkX", tag="Speak · Express · Inspire", line="Our flagship speaking programme.", lead="A platform for young minds to share ideas, build confidence and lead the conversation.", v="talkx", tone="learn", alt="Illustrative clip of a student speaking on stage",
   pts=["Shape a personal idea into a clear talk", "Rehearse pacing, pauses and stage presence", "Refine the talk through feedback"]),
 "cuttrraga": dict(n="CuttrRAGA", tag="World-class music training program", line="Find your voice through music.", lead="Give them more than lessons. Give them a lifetime of music.", v="raga", tone="build", alt="Illustrative clip of a student at the piano",
   pts=["Structured learning, adaptive curriculum", "Expert mentors", "Real-world opportunities"]),
 "cuttrjr": dict(n="CuttrJR", tag="Play · Learn · Grow", line="AI and machine learning, grades 3 to 8.", lead="A joyful learning journey for young explorers.", v="jr", tone="scan", alt="Illustrative clip of a child typing beside a small robot",
   pts=["Recognise patterns in familiar examples", "Explore how a model learns from data", "Build and explain a small classroom project"]),
}
def letters():
    out = ""
    for k, p in PROGS.items():
        out += f'''<dialog class="letter" id="l-{k}" aria-label="{p["n"]} announcement"><button class="x" data-close aria-label="Close the letter">✕</button><div class="letter-in"><p class="eyebrow">A letter to schools</p><h2>{p["n"]}</h2><p>Dear educators,</p><p>Welcome to {p["n"]}. {p["lead"]} In this programme:</p><ul>{"".join(f"<li>{x}</li>" for x in p["pts"])}</ul><p>We agree the duration with you, so it fits the timetable you already run. Pricing is tailored to your school, and a short call is the best place to start.</p><p class="sig">The founders</p><p>CuttrLabs</p><div class="cta-row">{btn("Book a call", CALL, "btn-light btn-lg")}</div></div></dialog>'''
    return out
def prog_cards():
    return '<div class="progs">' + "".join(f'''<article class="prog has-photo reveal t-{p["tone"]}" id="{k}" style="--c:var(--{p["tone"]})"><div class="photo" role="group" aria-label="{p["alt"]}">{clip(p["v"])}</div><h3>{p["n"]}</h3><p class="ptag">{p["tag"]}</p><p>{p["lead"]}</p><ul>{"".join(f"<li>{x}</li>" for x in p["pts"])}</ul><div class="buy"><strong>Custom</strong>{btn("Book a call", CALL, "btn-ink", False)}</div></article>''' for k, p in PROGS.items()) + '</div>'
PLANS = [("Learner","learn",("Price","SGD 5","Per student","Every month",""),"Start with our interactive episodes.",["A place in a Cûttr cohort","Lyceum seasons and episodes with mentors","Limited access to Cûgents","One Arcadian project to start"]),
 ("Architect","build",("Waitlist price","SGD 6,700","Per school","For 4 months","Standard price SGD 8,500"),"Everything in Learner, plus room to build.",["Community and support channels","Extended access to Cûgents","Crettel, from idea to finished work","Arcadian projects with guided builds"]),
 ("Innovator","innovate",("Waitlist price","SGD 9,500","Per school","For 4 months","Standard price SGD 11,300"),"Everything in Architect, plus the network.",["Access to Cûttr talent worldwide","CûComm, for people and ideas","Guidance to launch a project in public","Résumé services from your Crettel"])]
# the same prices in the other currency, exactly as the client gives them: {"Learner": ("₹…", ""), "Architect": ("SGD …", "SGD …")} = (price, standard price)
OTHER = {"Learner": ("₹350", ""), "Architect": ("₹4,75,000", "₹6,00,000"), "Innovator": ("₹6,75,000", "₹8,00,000")}  # SGD first, INR below. The client gave SGD 5 and the two rupee prices; the other side is converted by us at about ₹71 a dollar, rounded, to be confirmed by the client
def both(n, i, v): o = OTHER.get(n, ("", ""))[i]; return (f'{v}<span class="alt">{o}</span>' if i == 0 else f'{v} / {o}') if v and o else v
def plan_cards(): return '<div class="grid3">' + "".join(f'<article class="card reveal t-{t}"><div class="planhead"><h3>{n}</h3><span>Coming soon</span></div><div class="price"><small>{m[0]}</small><strong>{both(n, 0, m[1])}</strong><ul><li>{m[2]}</li><li>{m[3]}</li></ul><p{"" if m[4] else " class=nil"}>{both(n, 1, m[4]) or "&nbsp;"}</p></div><p>{d}</p>{ticks(x)}<p class="foot-link">{btn("Join the waitlist", JOIN, "btn-ghost", False)}</p></article>' for n, t, m, d, x in PLANS) + '</div>'
FAQ = [("Who can join the waitlist?","Learners, families, educators, schools and companies. Tell us who you are and we will write to you about what fits."),
 ("Which programmes can a school book today?","CuttrTalkX, CuttrRAGA and CuttrJR. CuttrHIGH, for 6th to 12th grade, and CuttrUNI, for university students, are coming soon."),
 ("How long does a programme run?","We agree the schedule with each school on a call, so it fits the timetable you already have."),
 ("What does it cost?","CuttrTalkX, CuttrRAGA and CuttrJR are quoted for each school. Learner is SGD 5" + (f" ({OTHER['Learner'][0]})" if "Learner" in OTHER else "") + " per student, per month. Architect and Innovator are priced per school for 4 months, and schools that join the waitlist pay less."),
 ("Can I try the web app now?","Not yet. It is planned for 2027, and people on the waitlist will hear first."),
 ("What can recruiters see in my Crettel?","Only what you choose to share. Sharing is planned as your decision, project by project.")]
def faq(items=FAQ, title='Before you <span class="serif-i">join</span>.'):
    d = "".join(f'<details><summary>{q}</summary><div class="ans"><div><p>{a}</p></div></div></details>' for q, a in items)
    return section(head("Questions", title) + f'<div class="faq reveal">{d}</div><form class="askaway reveal"><h3>Anything else… Ask away!</h3><div class="askrow"><input name="question" maxlength="500" required aria-label="Your question" placeholder="Type your question"><button class="btn btn-ink" type="submit" style="min-height:54px">Ask away</button></div><output aria-live="polite"></output></form>', id="faq")
def flip(): return '<div class="flip" role="img" aria-label="Sample waitlist counter"></div><p class="flip-note">Sample number · the live count starts at launch</p>'
def closing(clock=True):
    return f'''<section class="fin" aria-label="Join the waitlist"><div class="wrap fin-in"><h2 class="split">Join the new era of <span class="serif-i">education</span>.</h2><p class="lead">Be among the first to try Cûttr. Bring others along and move up the list.</p>{'<div class="fin-flip">' + flip() + '</div>' if clock else ''}{ctas()}</div>{hills()}</section>'''
def talent():
    xs = [("Start-ups","start-ups","connect","r-arch"),("Universities","universities","innovate","r-leaf"),("Enterprises","enterprise","learn","r-sq"),("Institutions","institutions","build","")]
    return f'''<section class="section"><div class="wrap"><div class="talent"><div><p class="eyebrow">Talent network</p><h2>Meet people through the work they’ve <span class="serif-i">done</span>.</h2><p class="lead">Recruiters see real projects. Students get found for what they can do, without leaning on a CV.</p><p class="fine">University and Industry Leader programmes are coming soon.</p></div><div class="tn">{"".join(f'<a href="/waitlist/?intent={i}">{bot(c, s, n=k % 3 + 1)}<span>{n}&nbsp;→</span></a>' for k, (n, i, c, s) in enumerate(xs))}</div></div></div></section>'''

# ---------------------------------------------------------------- shell
PAGES = [("Learnology","/learnology/","Learn, build, innovate","learn","v3/f-learnology.webp","learnology lessons courses projects students learning episodes robot plants science scan select"),
 ("Cûgents","/cugents/","Your newest learning buddy","connect","BOT","cugents agents agent tutor voice shortcut screen bots helper homework"),
 ("Crettel","/crettel/","A shared brain for your work","teal","v3/f-crettel.webp","crettel brain recruiter recruiters share portfolio memory notes film films resume"),
 ("CûComm","/cucomm/","People, challenges and roles","innovate","v3/f-cucomm.webp","cucomm community hackathons internships roles friends team club competition"),
 ("Current programmes","/current-programmes/","CuttrTalkX, CuttrRAGA, CuttrJR","build","x","current programmes music song piano sing speaking stage talk school junior raga cuttrtalkx cuttrjr cuttrraga cuttrhigh cuttruni high class"),
 ("Pricing","/pricing/","Plans and usage","build","x","pricing cost calculator price fees quote learner architect innovator"),
 ("Institutions","/institutions/","For schools","learn","v3/stack-systems.webp","institutions school schools classroom teacher principal"),
 ("Enterprise","/enterprise/","For teams at work","teal","v3/stack-reality.webp","enterprise staff workforce company training"),
 ("Start-ups","/start-ups/","Upskill and recruit","connect","v3/stack-venture.webp","start-ups startup startups recruiting hiring founder idea business"),
 ("Universities","/universities/","Co-founders and internships","innovate","v3/stack-collective.webp","universities university college campus cofounder internship"),
 ("About","/about/","Our story and team","connect","art/brain.webp","about founders story team singapore"),
 ("Careers","/careers/","Build with us","scan","v3/stack-agency.webp","careers jobs job work vacancy"),
 ("Contact","/contact/","Demo, quote or a question","teal","v3/stack-human-centred.webp","contact demo quote sales email call"),
 ("Press","/press/","Name, mark and media","innovate","v3/stack-possibility.webp","press logo media guidelines brand")]
P = {n: x for n, *x in PAGES}
TONE = {"learn":("var(--learn)","var(--learn-soft)"),"build":("#8A5300","var(--build-soft)"),"innovate":("var(--innovate)","var(--innovate-soft)"),"scan":("var(--scan)","#E7F6EE"),"connect":("#B2480F","#FFF0E6"),"teal":("var(--teal)","#E6F1F3")}
def mi(n, pic=None, kind="", line="", ico=None, href=None, sub=None):
    h, s, t, im, _ = P[n] if n in P else (href, sub, ico[0], ico[1], "")
    c, soft = TONE[t]
    inner = bot("learn", "", "sm", size="28px") if im == "BOT" else f'<img src="{A}{im}" alt="" loading="lazy">'
    d = f' data-pic="{pic}" data-kind="{kind}" data-line="{line}"' if pic else ""
    return f'<a class="mi" href="{h}"{d} style="--c:{c};--soft:{soft}"><span class="ico">{inner}</span><span class="mt"><strong>{n}</strong><small>{s}</small></span><span class="ma">→</span></a>'
def nav(cur):
    def b(k, t): return f'<button class="nl" data-menu="{k}" aria-expanded="false" aria-controls="mega">{roll(t)}<i class="chev" aria-hidden="true"></i></button>'
    def pmi(k, img): 
        p = PROGS[k]; return mi(p["n"], "prog", "Current programme", p["lead"], (p["tone"], img), f"/current-programmes/#{k}", p["line"])
    swap = f'''<a class="feat feat-swap" href="/learnology/"><span class="feat-art"><img class="on" data-k="apple" src="{A}v3/f-learnology.webp" alt="" loading="lazy"><img data-k="bot" src="{A}v3/f-cugents.webp" alt="" loading="lazy"><img data-k="brain" src="{A}v3/f-crettel.webp" alt="" loading="lazy"><img data-k="comm" src="{A}v3/f-cucomm.webp" alt="" loading="lazy"><img data-k="prog" src="{A}v2/talkx.webp" alt="" loading="lazy"></span><small>Platform</small><strong>Go from a first question to a finished project.</strong></a>'''
    mob = lambda t, ns: f'<details><summary>{t}</summary>' + "".join(f'<a href="{P[n][0]}">{n}</a>' for n in ns) + '</details>'
    cp = ' aria-current="page"' if cur == "/pricing/" else ""
    mag = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="9" r="5.8"/><path d="m13.4 13.4 3.6 3.6"/></svg>'
    return f'''<header class="nav" id="top"><div class="nav-in wrap">
<a class="brand" href="/" aria-label="CûttrLabs home"><img src="{A}art/brain.webp" alt="" width="44" height="35"><span class="wordmark">CûttrLabs</span></a>
<nav class="nav-links" aria-label="Main"><span class="nl-glow" aria-hidden="true"></span>{b("product","Product")}{b("use","Use cases")}{b("company","Company")}<a class="nl" href="/pricing/"{cp}>{roll("Pricing")}</a></nav>
<button class="nav-search" type="button" data-find aria-label="Search the site">{mag}<kbd>⌘K</kbd></button>
<div class="nav-cta" style="margin-left:0">{btn("Book a call", CALL, "btn-ghost", False)}{btn("Join the waitlist", JOIN, "btn-ink magnetic", False)}</div>
<button class="nav-toggle" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span></button></div>
<div class="mega" id="mega" aria-hidden="true"><div class="mega-card">
<div class="pane" data-pane="product"><div class="pane-cols"><div class="col"><p class="col-h">Learn</p>{mi("Learnology","apple","Platform","Go from a first question to a finished project.")}<p class="col-h col-h2">Features</p>{mi("Cûgents","bot","Platform","A guide who asks before it answers.")}{mi("Crettel","brain","Platform","All your context in one place.")}{mi("CûComm","comm","Platform","Find the people who build what you build.")}</div><div class="col"><p class="col-h">Current programmes</p>{pmi("cuttrtalkx","v2/talkx.webp")}{pmi("cuttrraga","v2/raga.webp")}{pmi("cuttrjr","v2/jr.webp")}</div>{swap}</div></div>
<div class="pane" data-pane="use"><div class="pane-cols"><div class="col"><p class="col-h">Cûttr for</p>{mi("Institutions")}{mi("Universities")}</div><div class="col"><p class="col-h">&nbsp;</p>{mi("Enterprise")}{mi("Start-ups")}</div></div></div>
<div class="pane" data-pane="company"><div class="pane-cols"><div class="col"><p class="col-h">CûttrLabs</p>{mi("About")}{mi("Careers")}{mi("Open roles", ico=("connect", "v3/f-publish.webp"), href="/careers/#roles", sub="See every team")}</div><div class="col"><p class="col-h">Get in touch</p>{mi("Contact")}{mi("Press")}</div><a class="feat feat-teal" href="{CALL}"><span class="feat-art"><img src="{A}v3/about-1000.webp" alt="" loading="lazy"></span><small>Schools and partners</small><strong>Book a call with the founders</strong></a></div></div>
</div></div>
<div class="mnav" id="mnav" hidden>{mob("Product",["Learnology","Cûgents","Crettel","CûComm","Current programmes"])}{mob("Use cases",["Institutions","Universities","Enterprise","Start-ups"])}{mob("Company",["About","Careers","Contact","Press"])}<a href="/pricing/" style="padding:14px 4px;font:600 1.05rem/1 var(--f-head);text-decoration:none">Pricing</a>{btn("Join the waitlist", JOIN, "btn-ink", False)}{btn("Book a call", CALL, "btn-ghost", False)}</div>
<span class="progress" aria-hidden="true"></span></header>'''
def footer():
    col = lambda t, ns: f'<div><h4>{t}</h4>' + "".join(f'<a href="{P[n][0]}">{n}</a>' for n in ns) + '</div>'
    return f'''<footer class="foot"><div class="wrap foot-in"><div class="foot-brand"><a class="foot-logo" href="/" aria-label="CûttrLabs home"><img src="{A}art/brain.webp" alt="" width="56" height="44" loading="lazy"><span class="wordmark">CûttrLabs</span></a><p>Think beyond the unimagined.</p><p class="muted">Cûttr isn’t built for today’s education. It’s built for the world students will experience tomorrow.</p></div><nav class="foot-nav" aria-label="Footer">{col("Product",["Learnology","Cûgents","Crettel","CûComm","Current programmes"])}{col("Use cases",["Institutions","Universities","Enterprise","Start-ups"])}{col("Company",["About","Careers","Contact","Press"]).replace(">Careers</a>", ">Careers</a><a href='/careers/#roles'>Open roles</a>")}<div><h4>More</h4><a href="/pricing/">Pricing</a><a href="/waitlist/">Waitlist</a><a href="/privacy/">Privacy</a><a href="mailto:hello@cuttrlabs.com">Email us</a></div></nav></div><div class="wrap foot-base"><p>Born in Singapore · © 2026 CuttrLabs Pvt Ltd</p></div></footer>'''
def finder():
    rows = "".join(f'<a href="{h}" data-terms="{t}" style="--c:{TONE[c][0]}"><b></b><strong>{n}</strong><small>{s}</small></a>' for n, h, s, c, _, t in PAGES)
    return f'<dialog class="finder" id="finder" aria-label="Search the site"><div class="finder-top"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="9" r="5.8"/><path d="m13.4 13.4 3.6 3.6"/></svg><input type="search" aria-label="Where would you like to go?" placeholder="Try “take me to music”" autocomplete="off"><button type="button" data-close>Esc</button></div><div class="finder-list">{rows}</div><p class="finder-none" hidden>Nothing matches yet. Try music, jobs or pricing.</p></dialog>'
FONTS = '<link rel="preload" href="/assets/fonts/serif-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/sans-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/assets/css/fonts.css?v=' + V + '">'
def page(path, title, desc, main, headx="", noindex=False, extra=""):
    from fresh import CLOUDS as clouds
    t = html.escape(title, quote=True); d = html.escape(desc, quote=True); u = "https://cuttrlabs.com" + path
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{t}</title><meta name="description" content="{d}"><link rel="canonical" href="{u}"><meta name="theme-color" content="#FFFFFF">{'<meta name="robots" content="noindex">' if noindex else ''}
<meta property="og:type" content="website"><meta property="og:site_name" content="CûttrLabs"><meta property="og:title" content="{t}"><meta property="og:description" content="{d}"><meta property="og:url" content="{u}"><meta property="og:image" content="https://cuttrlabs.com/assets/img/v3/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.png" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
{FONTS}
<link rel="stylesheet" href="/assets/css/tokens.css?v={V}"><link rel="stylesheet" href="/assets/css/site.css?v={V}"><link rel="stylesheet" href="/assets/css/pages.css?v={V}"><link rel="stylesheet" href="/assets/css/world.css?v={V}"><link rel="stylesheet" href="/assets/css/live.css?v={V}"><link rel="stylesheet" href="/assets/css/clouds.css?v={V}"><link rel="stylesheet" href="/assets/css/fresh.css?v={V}">{headx}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
{clouds}
{nav(path)}
<main id="main">
{main}
</main>
{footer()}
{finder()}{extra}
<script src="/assets/js/site.js?v={V}" defer></script><script src="/assets/js/world.js?v={V}" defer></script><script src="/assets/js/more.js?v={V}" defer></script><script src="/assets/js/live.js?v={V}" defer></script><script src="/assets/js/pages.js?v={V}" defer></script><script src="/assets/js/agents.js?v={V}" defer></script><script src="/assets/js/fresh.js?v={V}" defer></script><script src="/assets/js/shelf.js?v={V}" defer></script>
</body>
</html>
'''
