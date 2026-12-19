"""Sections added after checking the founders' scope page line by line: spaces and the dial, Crettel, Cûgents, pricing, extra cards."""
from parts import *
I = lambda t: f'<span class="serif-i">{t}</span>'
def cols3(xs): return '<div class="cols3">' + "".join(f'<div><h3>{a}</h3><p>{b}</p></div>' for a, b in xs) + '</div>'
def mini(title, body): return f'<div class="mw"><div class="mw-bar"><i class="dots" aria-hidden="true"></i>{title}<em>Preview</em></div><div class="mw-in">{body}</div></div>'
def rows(*xs): return '<ul class="rws">' + "".join(f'<li{" class=ok" if len(x) > 2 else ""}><span>{x[0]}</span><small>{x[1]}</small></li>' for x in xs) + '</ul>'

# ---------------------------------------------------------------- two spaces: a switch and a dial
def dial(v=6): return f'<div class="dial" role="slider" tabindex="0" aria-label="Colour strength" aria-valuemin="0" aria-valuemax="11" aria-valuenow="{v}"><svg viewBox="0 0 200 200" aria-hidden="true">' + "".join(f'<line class="tk" x1="100" y1="10" x2="100" y2="22" transform="rotate({-135 + i * 270 / 11:.1f} 100 100)"/>' for i in range(12)) + '</svg><span class="kn" aria-hidden="true"><img src="/assets/img/v3/ball-orange.webp" alt=""><i></i></span><output>' + str(v) + '</output></div>'
def side(items, home, pic, t, s): return f'<div class="sp-win"><div class="sp-side"><p><i class="dots" aria-hidden="true"></i>{home}</p>' + "".join(f'<span><b style="--k:var(--c-{c})"></b>{t}</span>' for c, t in items) + f'</div><div class="sp-main"><img src="{A}v3/{pic}.webp" alt="" loading="lazy"><strong>{t}</strong><small>{s}</small></div></div>'
def spaces():
    sch = side([("learn","Physics notes"),("build","Sound classifier"),("scan","Class 8 project")], "School", "c-listen", "Sound classifier", "Draft 3, due Friday")
    per = side([("innovate","Raga practice"),("connect","City film"),("teal","Book list")], "My own", "f-publish", "City film", "First cut, Sunday")
    sw = "".join(f'<button type="button" data-col="{c}" aria-label="{n}" aria-pressed="{str(c == "scan").lower()}" style="--k:var(--c-{c})"><i></i></button>' for c, n in (("learn","Blue"),("teal","Teal"),("scan","Green"),("build","Yellow"),("connect","Orange"),("innovate","Plum")))
    return f'''{head("Make it yours", f"A room for every {I('side')} of you.", "Keep things apart, then give each one its own mood.")}<div class="grid2 spaces"><article class="spc reveal" id="spaces"><div class="sp-art">{sch}{per}<div class="seg" role="group" aria-label="Choose a space"><span class="seg-thumb" aria-hidden="true"></span><button type="button" class="on" aria-pressed="true">School</button><button type="button" aria-pressed="false">My own</button></div></div><h3>One space for school, one for you.</h3><p>Class work stays with class work. The film you are making on Sundays gets a room of its own.</p></article>
<article class="spc reveal" id="tint" style="--k:var(--c-scan);--v:6"><div class="sp-art">{side([("learn","Ideas"),("build","Drafts"),("scan","Finished")], "My Crettel", "f-experiment", "Launch day", "Everything in one wash")}<div class="sp-ctl"><div class="sw6" role="group" aria-label="Colour">{sw}</div>{dial()}</div></div><h3>Give every space its own colour.</h3><p>Pick a colour, then turn the dial. A soft wash for revision week, all the way up to 11 for launch day.</p></article></div>'''

# ---------------------------------------------------------------- Crettel
def cmap(N, E, label="Sample map of linked ideas"):
    return f'<svg class="cmap" viewBox="0 0 480 252" role="img" aria-label="{label}">' + "".join(f'<line x1="{N[a][0]}" y1="{N[a][1]}" x2="{N[b][0]}" y2="{N[b][1]}"/>' for a, b in E) + "".join(f'<g><circle cx="{x}" cy="{y}" r="{r}" fill="var(--c-{c})"/><text x="{x}" y="{y + r + 19}">{t}</text></g>' for x, y, r, c, t in N) + '</svg>'
def context():
    chip = lambda i, t: f'<span class="oc o{i}">{t}</span>'
    return f'''<div class="ctx reveal"><div class="ctx-win"><img src="{A}v3/f-crettel.webp" alt="" width="1000" height="800" loading="lazy"><div><h3>Street noise map</h3>{rows(("Record three corners","Done",1),("Compare the mornings","Done",1),("Draw the map","Today"))}</div></div>{"".join(chip(i, t) for i, t in enumerate(("ChatGPT","Claude","Gemini","Grok","Notes","Videos"), 1))}<div class="ctx-b q1">{bot("connect","r-arch")}<p>Read the recordings and find the loudest hour.</p></div><div class="ctx-b q2">{bot("learn")}<p>It is 8:10, when the school bus turns. What will you check next?</p></div></div>''' + cols3([("Keep it in one place","Notes, projects, lessons and the people who helped, side by side."),("Help any assistant understand","Connect the assistant you like. It starts from your work, not from zero. Planned for the web app."),("You decide what it reads","Open one project, or close them all. Nothing is shared until you say so.")])
def spark():
    links = '<p class="lnk">The bus is loud because <u>sound travels in waves</u>. See also [[<b>wa</b><i class="crt"></i></p><ul class="sug"><li class="on">Waves in a string</li><li>Water waves, Class 7</li><li>Why wings lift</li></ul>'
    canvas = f'<div class="cnv"><span class="n1 t-learn">Question<small>Why is 8 am so loud?</small></span><span class="n2 t-build">Field notes<small>3 corners, 6 clips</small></span><img src="{A}v3/c-listen.webp" alt="" loading="lazy"><span class="n3 t-scan">Idea<small>Move the bus stop</small></span><svg class="jn" data-j=".n1>img,.n1>.n2,.n2>.n3" aria-hidden="true"></svg></div>'
    plug = '<ul class="shr">' + "".join(f'<li><span><strong>{a}</strong><small>{b}</small></span><button type="button" role="switch" aria-checked="{str(c).lower()}" aria-label="{a}"></button></li>' for a, b, c in (("Calendar","See what you made each day",True),("Project board","Move work from idea to done",True),("Practice timer","Short sessions, one goal",False))) + '</ul>'
    xs = [("Links","Type two brackets and join one idea to another. Soon your notes answer each other.",links),("Map","Step back and see the shape of what you know. The gaps are often the best projects.",cmap([(240,124,24,"learn","Sound"),(96,62,15,"teal","Waves"),(384,58,15,"connect","Music"),(88,190,15,"build","Bridges"),(392,188,15,"innovate","City noise"),(240,214,12,"scan","Why wings lift")],((0,1),(0,2),(0,3),(0,4),(1,3),(3,5)))),("Canvas","A table with no edges. Put the sketch, the clip and the question next to each other.",canvas),("Add-ons","Switch on what helps you work and leave the rest off.",plug)]
    return '<div class="grid2 spark">' + "".join(f'<article class="card reveal inview"><h3>{t}</h3><p>{p}</p><div class="sk">{a}</div></article>' for t, p, a in xs) + '</div>'
def shelf():
    xs = [("teal","Course","How machines listen","v3/c-listen.webp",("Episode 1 to 3","Watched",1),("Notes","14 pages",1),("Episode 4","Next")),
     ("learn","Project","Sound classifier","v3/f-collect.webp",("Field recordings","Done",1),("First model","Done",1),("Fool the model","Step 3")),
     ("innovate","Innovators","Sound of my city","v3/f-cucomm.webp",("Team formed","3 people",1),("Mentor reply","Robotics",1),("Pitch","Friday")),
     ("scan","Project","City film","v3/f-publish.webp",("Storyboard","Done",1),("First cut","Feedback",1),("Final cut","Editing")),
     ("connect","Course","Why arches stand","v3/c-arch.webp",("Episode 1","Watched",1),("Card arch","Built",1),("Load test","Next")),
     ("teal","Innovators","Looking for a co-founder","v3/f-cugents.webp",("Post","Open",1),("Replies","2",1),("First call","To plan"))]
    return '<div class="shelf" id="shelf"><ul tabindex="0" aria-label="Examples of what a Crettel holds">' + "".join(f'<li class="t-{t}"><img src="{A}{im}" alt="" loading="lazy"><div class="sh-h"><small>{k}</small><strong>{n}</strong></div>{mini({"Course": "Course notes", "Project": "Project board", "Innovators": "Team space"}[k], rows(*r))}</li>' for t, k, n, im, *r in xs) + '</ul><div class="sh-b"><button type="button" data-d="-1" aria-label="Back">←</button><button type="button" data-d="1" aria-label="Next">→</button></div></div>'
def sharing():
    pts = [("Every version","Go back to the first sketch whenever you need to remember why."),("Work together","Build with a team, and keep your own notes private."),("Fine control","Choose who can look, who can edit and for how long.")]
    ppl = "".join(f'<li>{bot(c, s, n=i % 3 + 1)}<span>{n}</span><small>{r}</small></li>' for i, (c, s, n, r) in enumerate((("learn","","You","Owner"),("connect","r-arch","Project partner","Can edit"),("innovate","r-leaf","Mentor","Can comment"),("build","r-drop","Recruiter","Can view"))))
    return f'<div class="two"><div><p class="eyebrow">Sharing</p><h2>Open the door as wide as you {I("like")}.</h2><ul class="opts">' + "".join(f'<li><strong>{a}</strong> {b}</li>' for a, b in pts) + f'</ul></div><div class="vault t-innovate">{mini("Who can see Sound classifier", f"<ul class=ppl>{ppl}</ul>")}</div></div>'

# ---------------------------------------------------------------- Cûgents
def flow():
    c = lambda k, t, *r: f'<div class="fw {k}"><strong>{t}</strong>{"".join(r)}</div>'
    ck = lambda *x: '<ul class="cks">' + "".join(f'<li{" class=w" if i == len(x) - 1 else ""}>{t}</li>' for i, t in enumerate(x)) + '</ul>'
    return f'''<div class="flow reveal inview"><form class="fl-ask" action="#builder-sec"><label class="sr" for="fl-q">What should your Cûgent help with?</label>{bot("learn")}<textarea id="fl-q" rows="2" maxlength="140" placeholder="Help me get ready for the science fair"></textarea><button class="btn btn-ink" type="submit">Build a Cûgent <span class="arr" aria-hidden="true">→</span></button></form>
<svg class="fl-l jn" data-j=".w1>.w2,.w4>.w3,.w2>.w5,.w3>.w5" aria-hidden="true"></svg>
{c("w1","You describe the job","<p>Ask me about my volcano model. Find the part I cannot explain yet.</p>")}{c("w2","What it may read",ck("Project notes","Photos of the model","Your last quiz"))}{c("w3","How it thinks",ck("Looks for the gap","Picks one question","Waits for your answer"))}{c("w4","You steer it","<p>Make the questions harder. Skip the history part.</p>")}
<div class="fw w5"><strong>What it asked today</strong><ul class="rws"><li class="ok"><span>Why does the mixture rise?</span><small>Explained</small></li><li class="ok"><span>What would slow it down?</span><small>Explained</small></li><li><span>Where does the gas come from?</span><small>Still thinking</small></li></ul></div></div>'''
W_GLASS = win("Every step, shown", '<ul class="todo"><li class="ok">Read your project notes<small>2 pages</small></li><li class="ok">Found a gap in step 3<small>Why?</small></li><li class="ok">Chose one question<small>1 of 4</small></li><li class="now t-learn">Waiting for you<small>Now</small></li></ul>')
def jobs():
    xs = [("scan","r-sq","Fact checker","Finds the claim in your essay that needs a source.",("Paragraph 2","Sourced",1),("Paragraph 4","Says who?")),
     ("teal","r-egg","Team host","Keeps a group project moving and everyone heard.",("Shared the plan","Sent",1),("Two ideas open","Vote")),
     ("connect","r-arch","Experiment partner","Asks what you expect before you test it.",("Prediction","Written",1),("Second test","Change one thing")),
     ("learn","","Proof reader","Follows your maths line by line and stops at the jump.",("Lines 1 to 4","Clear",1),("Line 5","How so?")),
     ("innovate","r-leaf","Story editor","Asks what your character wants, then waits.",("Opening","Strong",1),("The middle","What changes?")),
     ("build","r-drop","Language partner","Chats at your level and saves the words you missed.",("Ordering lunch","Done",1),("Asking the way","Next"))]
    return '<div class="grid3 jobs">' + "".join(f'<article class="card reveal t-{c}"><div class="jb"><h3>{n}</h3>{bot(c, s, n=i % 3 + 1)}</div><p>{p}</p>{mini("Today", rows(*r))}</article>' for i, (c, s, n, p, *r) in enumerate(xs)) + '</div>'
def team_chat():
    L = [("learn","","Study partner","Two waves questions left."),("connect","r-arch","Talk coach","Your opening is 12 seconds."),("build","r-drop","Project planner","Wednesday looks full."),("innovate","r-leaf","Music buddy","Try it without the drone?")]
    return f'''<div class="tchat reveal" id="chat"><div class="ch-l" role="group" aria-label="Choose a Cûgent">{"".join(f'<button type="button" aria-pressed="{str(i == 0).lower()}">{bot(c, s, n=i % 3 + 1)}<span><strong>{n}</strong><small>{t}</small></span></button>' for i, (c, s, n, t) in enumerate(L))}</div><div class="ch-r"><p class="ch-t"><strong>Study partner</strong><em>Preview</em></p><div class="ch-m" aria-live="polite"><p class="say bt">You skipped question four yesterday. Was it the wording, or the idea?</p><p class="say me">The idea. I mix up speed and frequency.</p><p class="say bt">Shake a rope slowly, then fast. What changed, and what stayed the same?</p></div></div></div>'''
def safe():
    xs = [("learn","Yours alone","Each learner has their own Cûgents. They read only the projects you open for them.",(("Sound classifier","Open",1),("Diary","Closed"))),
     ("scan","A yes before it acts","Saving, sending and sharing wait for you. No is always an answer.",(("Save the summary","Approved",1),("Post to CûComm","Asks first"))),
     ("build","Passwords stay out","A Cûgent never needs your password, so it should never ask for one.",(("Password","Never asked",1),("Project access","You choose")))]
    return '<div class="grid3 safe">' + "".join(f'<article class="card soft reveal t-{t}"><h3>{n}</h3><p>{p}</p>{mini("Permissions", rows(*r))}</article>' for t, n, p, r in xs) + '</div><p class="fine" style="text-align:center;margin-top:22px">This is how Cûgents are being designed. The web app is planned for 2027.</p>'

# ---------------------------------------------------------------- pricing
def ai_plans():
    xs = [("Individual","learn","For one curious person, at home or on campus.",["Three levels: Basic, Architect, Innovator","Episodes, projects and your own Crettel","Cûgents that ask before they answer"],("See the three levels","/current-programmes/#upcoming")),
     ("Institution","scan","For schools and universities.",["Classrooms, cohorts and timetables","Skills reports for every learner","A school view for principals and teachers"],("For institutions","/institutions/")),
     ("Enterprise","innovate","For teams that want to learn on real work.",["Sprints built around one problem","A shared Crettel for the team","Introductions through CûComm"],("For enterprise","/enterprise/"))]
    return '<div class="grid3">' + "".join(f'<article class="card t-{t}"><div class="planhead"><h3>{n}</h3><span>Coming soon</span></div><p>{d}</p>{ticks(x)}<p class="foot-link plan-foot">{btn("Join the waitlist", JOIN, "btn-ink", False)}<a class="tlink" href="{l[1]}">{l[0]} →</a></p></article>' for n, t, d, x, l in xs) + '</div>'
def talent_in(): return talent().split('<div class="wrap">', 1)[1].rsplit("</div></section>", 1)[0].replace("Recruiters see real projects.", "Cûttr AI is coming soon, and the talent network opens with it. Recruiters see real projects.")

# ---------------------------------------------------------------- home: three more doors
def doors():
    xs = [("f-learnology","build","For schools","Start with a programme this term","/current-programmes/"),("careers-1000","connect","Careers","Come and build it with us","/careers/#roles"),("about-1000","teal","Our story","Three years of listening","/about/")]
    return '<div class="grid3 doors">' + "".join(f'<a class="door reveal t-{t}" href="{h}"><img src="{A}v3/{im}.webp" alt="" loading="lazy"><small>{k}</small><strong>{n}</strong><span aria-hidden="true">→</span></a>' for im, t, k, n, h in xs) + '</div>'
