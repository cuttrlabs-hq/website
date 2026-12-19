"""Sections added after checking the founders' scope page line by line: spaces and the dial, Crettel, Cûgents, pricing, extra cards."""
from parts import *
from live import *
I = lambda t: f'<span class="serif-i">{t}</span>'
def cols3(xs): return '<div class="cols3">' + "".join(f'<div><h3>{a}</h3><p>{b}</p></div>' for a, b in xs) + '</div>'
def mini(title, body): return f'<div class="mw"><div class="mw-bar"><i class="dots" aria-hidden="true"></i>{title}<em>Preview</em></div><div class="mw-in">{body}</div></div>'
def rows(*xs): return '<ul class="rws">' + "".join(f'<li{" class=ok" if len(x) > 2 else ""}><span>{x[0]}</span><small>{x[1]}</small></li>' for x in xs) + '</ul>'

# ---------------------------------------------------------------- two spaces: a switch and a dial
def dial(v=6): return f'<div class="dial" role="slider" tabindex="0" aria-label="Colour strength" aria-valuemin="0" aria-valuemax="10" aria-valuenow="{v}"><svg viewBox="0 0 200 200" aria-hidden="true">' + "".join(f'<line class="tk" x1="100" y1="10" x2="100" y2="22" transform="rotate({-135 + i * 270 / 10:.1f} 100 100)"/>' for i in range(11)) + '</svg><span class="kn" aria-hidden="true"><i></i></span><output>' + str(v) + '</output></div>'
def side(items, home, pic, t, s): return f'<div class="sp-win"><div class="sp-side"><p><i class="dots" aria-hidden="true"></i>{home}</p>' + "".join(f'<span><b style="--k:var(--c-{c})"></b>{t}</span>' for c, t in items) + f'</div><div class="sp-main"><img src="{A}v3/{pic}.webp" alt="" loading="lazy"><strong>{t}</strong><small>{s}</small></div></div>'
def lw2(items, home, pic, t, s): return f'<div class="lw"><div class="lw-side">{bar(home)}' + "".join(f'<span class="gl">{ic(g, c)}{n}</span>' for g, c, n in items) + f'</div><div class="lw-main">{tool(t)}<div class="lw-page"><img src="{A}v3/{pic}.webp" alt="" loading="lazy"><h4>{t}</h4><p>{s}</p></div></div></div>'
PB = '<button class="lv-p" type="button" aria-label="Pause this demo"></button>'
def spaces():
    sch = lw2([("note","learn","Physics notes"),("wave","teal","Sound classifier"),("map","scan","Class 8 project")], "School", "c-listen", "Sound classifier", "Draft 3, due Friday")
    per = lw2([("mic","innovate","Raga practice"),("play","connect","City film"),("pic","teal","Book list")], "My own", "f-cucomm", "City film", "First cut, Sunday")
    sw = "".join(f'<button type="button" data-col="{c}" aria-label="{n}" aria-pressed="{str(c == "learn").lower()}" style="--s:var(--c-{c})"><i></i></button>' for c, n in (("learn","Blue"),("teal","Teal"),("scan","Green"),("build","Yellow"),("connect","Orange"),("innovate","Plum")))
    tw = f'<div class="lw">{"".join(("<div class=lw-side>", bar("My Crettel"), *(f'<span class="gl">{ic(g, c)}{n}</span>' for g, c, n in (("note","learn","Ideas"),("gear","build","Drafts"),("play","connect","City film"),("map","teal","Street noise map"))), "</div>"))}<div class="lw-main">{tool("Launch day")}<div class="lw-page"><img src="{A}v3/c-wings.webp" alt="" loading="lazy"></div></div></div>'
    one = f'<article class="spc" id="spaces"><div class="lv lv-sp reveal" data-lv="spaces" style="--k:var(--c-learn)"><i class="lv-bg" aria-hidden="true"></i>{sch}{per}<div class="seg" role="group" aria-label="Choose a space"><span class="seg-thumb" aria-hidden="true"></span><button type="button" class="on" aria-pressed="true">School</button><button type="button" aria-pressed="false">My own</button></div>{CUR}{PB}</div><div class="spc-t"><h3>One space for school, one for you.</h3><p>Class work stays with class work. The film you are making on Sundays gets a room of its own.</p></div></article>'
    two = f'<article class="spc" id="tint" style="--k:var(--c-learn);--v:6"><div class="lv lv-ti reveal" data-lv="tint"><i class="lv-bg" aria-hidden="true"></i>{tw}<div class="sp-ctl"><div class="sw6" role="group" aria-label="Colour">{sw}</div>{dial()}</div>{CUR}{PB}</div><div class="spc-t"><h3>Paint the room to suit the work.</h3><p>Pick a colour and turn the dial. Barely there for revision week, full and loud on launch day.</p></div></article>'
    return f'''<div class="make">{head("Make it yours", f"A room for every {I('side')} of you.", "Watch it work, then take over. Turn the dial, or pick something up and drop it. A preview of the web app.")}{lnav([("spaces","Spaces"),("tint","Colour"),("projects","Projects"),("cugent","Cûgents"),("favourites","Favourites")])}<div class="mk">{one}{two}{spc("projects", nest(), "Put one project inside another.", "Those bird sounds belong with the sound classifier. Pick them up and drop them in. Everything inside moves together.", "wide")}{spc("cugent", ask(), "Hand it over, get a question back.", "Drop a photo, a draft or a map on a Cûgent. It looks, then asks about the part you missed.")}{spc("favourites", pins(), "Keep the good things close.", "Pull today’s work up to the top and it is there tomorrow.")}</div></div>'''

# ---------------------------------------------------------------- Crettel
def cmap(N, E, label="Sample map of linked ideas"):
    return f'<svg class="cmap" viewBox="0 0 480 252" role="img" aria-label="{label}">' + "".join(f'<line x1="{N[a][0]}" y1="{N[a][1]}" x2="{N[b][0]}" y2="{N[b][1]}"/>' for a, b in E) + "".join(f'<g><circle cx="{x}" cy="{y}" r="{r}" fill="var(--c-{c})"/><text x="{x}" y="{y + r + 19}">{t}</text></g>' for x, y, r, c, t in N) + '</svg>'
def context():
    chip = lambda i, t: f'<span class="oc o{i}">{t}</span>'
    return f'''<div class="ctx reveal"><div class="ctx-win"><img src="{A}v3/f-crettel.webp" alt="" width="1000" height="800" loading="lazy"><div><h3>Street noise map</h3>{rows(("Record three corners","Done",1),("Compare the mornings","Done",1),("Draw the map","Today"))}</div></div>{"".join(chip(i, t) for i, t in enumerate(("ChatGPT","Claude","Gemini","Grok","Notes","Videos"), 1))}<div class="ctx-b q1">{bot("connect","r-arch")}<p>Read the recordings and find the loudest hour.</p></div><div class="ctx-b q2">{bot("learn")}<p>It is 8:10, when the school bus turns. What will you check next?</p></div></div>''' + cols3([("Keep it in one place","Notes, projects, lessons and the people who helped, side by side."),("Help any assistant understand","Connect the assistant you like. It starts from your work, not from zero. Planned for the web app."),("You decide what it reads","Open one project, or close them all. Nothing is shared until you say so.")])
def spark():
    links = '<p class="lnk">The bus is loud because <u>sound travels in waves</u>. See also [[<b>wa</b><i class="crt"></i></p><ul class="sug"><li class="on">Waves in a string</li><li>Water waves, Class 7</li><li>Why wings lift</li></ul>'
    canvas = f'<div class="cnv" data-cnv><span class="n1 t-learn mv" tabindex="0" role="button" aria-label="Question card. Move it with the arrow keys">Question<small>Why is 8 am so loud?</small><i class="gr" aria-hidden="true"></i></span><span class="n2 t-build mv" tabindex="0" role="button" aria-label="Field notes card. Move it with the arrow keys">Field notes<small>3 corners, 6 clips</small><i class="gr" aria-hidden="true"></i></span><img src="{A}v3/c-listen.webp" alt="" loading="lazy" class="mv" draggable="false" tabindex="0" role="button" aria-label="Picture card. Move it with the arrow keys"><span class="n3 t-scan mv" tabindex="0" role="button" aria-label="Idea card. Move it with the arrow keys">Idea<small>Move the bus stop</small><i class="gr" aria-hidden="true"></i></span><svg class="jn" data-j=".n1>img,.n1>.n2,.n2>.n3" aria-hidden="true"></svg>{CUR}</div>'
    plug = '<ul class="shr">' + "".join(f'<li><span><strong>{a}</strong><small>{b}</small></span><button type="button" role="switch" aria-checked="{str(c).lower()}" aria-label="{a}"></button></li>' for a, b, c in (("Calendar","See what you made each day",True),("Project board","Move work from idea to done",True),("Practice timer","Short sessions, one goal",False))) + '</ul>'
    xs = [("Links","Type two brackets and join one idea to another. Soon your notes answer each other.",links),("Map","Step back and see the shape of what you know. The gaps are often the best projects.",cmap([(240,124,24,"learn","Sound"),(96,62,15,"teal","Waves"),(384,58,15,"connect","Music"),(88,190,15,"build","Bridges"),(392,188,15,"innovate","City noise"),(240,214,12,"scan","Why wings lift")],((0,1),(0,2),(0,3),(0,4),(1,3),(3,5)))),("Canvas","A table with no edges. Put the sketch, the clip and the question next to each other.",canvas),("Add-ons","Switch on what helps you work and leave the rest off.",plug)]
    return '<div class="grid2 spark">' + "".join(f'<article class="card reveal inview"><h3>{t}</h3><p>{p}</p><div class="sk">{a}</div></article>' for t, p, a in xs) + '</div>'
def rail(label, items, cls="", id=""):
    """A row to swipe, scroll with the arrow keys, or move with two buttons."""
    return f'<div class="shelf {cls}"{f" id={chr(34)}{id}{chr(34)}" if id else ""}><ul tabindex="0" aria-label="{label}">{items}</ul><div class="sh-b"><button type="button" data-d="-1" aria-label="Back">←</button><button type="button" data-d="1" aria-label="Next">→</button></div></div>'
def shelf():
    xs = [("teal","Course","How machines listen","v3/c-listen.webp",("Episode 1 to 3","Watched",1),("Notes","14 pages",1),("Episode 4","Next")),
     ("learn","Project","Sound classifier","v3/f-collect.webp",("Field recordings","Done",1),("First model","Done",1),("Fool the model","Step 3")),
     ("innovate","Innovators","Sound of my city","v3/f-cucomm.webp",("Team formed","3 people",1),("Mentor reply","Robotics",1),("Pitch","Friday")),
     ("scan","Project","City film","v3/f-publish.webp",("Storyboard","Done",1),("First cut","Feedback",1),("Final cut","Editing")),
     ("connect","Course","Why arches stand","v3/c-arch.webp",("Episode 1","Watched",1),("Card arch","Built",1),("Load test","Next")),
     ("teal","Innovators","Looking for a co-founder","v3/f-cugents.webp",("Post","Open",1),("Replies","2",1),("First call","To plan"))]
    return rail("Examples of what a Crettel holds", "".join(f'<li class="t-{t}"><img src="{A}{im}" alt="" loading="lazy"><div class="sh-h"><small>{k}</small><strong>{n}</strong></div>{mini({"Course": "Course notes", "Project": "Project board", "Innovators": "Team space"}[k], rows(*r))}</li>' for t, k, n, im, *r in xs), id="shelf")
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
    xs = [("Students and parents","learn","Learning through your school.",("Join the waitlist",JOIN)),
     ("Institution","scan","Cohorts, timetables and skills reports for schools and universities.",("For institutions","/institutions/")),
     ("Enterprise","innovate","Teams that want to learn on real work.",("For enterprise","/enterprise/"))]
    return plan_cards().replace(" reveal", "") + '<h3 class="forh">Who is it for?</h3><div class="grid3 fors">' + "".join(f'<a class="for t-{t}" href="{l[1]}"><strong>{n}</strong><span>{d}</span><em>{l[0]} →</em></a>' for n, t, d, l in xs) + '</div>'
def talent_in(): return talent().split('<div class="wrap">', 1)[1].rsplit("</div></section>", 1)[0].replace("Recruiters see real projects.", "Cûttr AI is coming soon, and the talent network opens with it. Recruiters see real projects.")

# ---------------------------------------------------------------- home: three more doors
def doors():
    xs = [("f-learnology","build","For schools","Start with a programme this term","/current-programmes/"),("careers-1000","connect","Careers","Come and build it with us","/careers/#roles"),("about-1000","teal","Our story","Three years of listening","/about/")]
    return '<div class="grid3 doors">' + "".join(f'<a class="door reveal t-{t}" href="{h}"><img src="{A}v3/{im}.webp" alt="" loading="lazy"><small>{k}</small><strong>{n}</strong><span aria-hidden="true">→</span></a>' for im, t, k, n, h in xs) + '</div>'
