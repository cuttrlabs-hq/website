"""Live demos: app windows that play by themselves and can also be used by hand. Behaviour in assets/js/live.js, styles in assets/css/live.css."""
from parts import *
I = lambda t: f'<span class="serif-i">{t}</span>'
G = {"note": '<path d="M6 3.5h8l4 4v13H6z"/><path d="M9 11h6M9 15h6"/>', "play": '<path d="M8 5.5v13l10-6.5z"/>', "mic": '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>',
     "map": '<path d="M4 6.5l5-2.5 6 2.5 5-2.5v13.5L15 20l-6-2.5L4 20z"/><path d="M9 4v13.5M15 6.5V20"/>', "pic": '<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M4.5 16.5l4.5-5 4 4 2.5-2.5 4 4"/>', "wave": '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 10.500v3"/>',
     "gear": '<circle cx="12" cy="12" r="3.5"/><path d="M12 4v3M12 17v3M4 12h3M17 12h3M6.3 6.300l2.2 2.200M15.5 15.500l2.2 2.200M17.7 6.300l-2.2 2.200M8.5 15.500l-2.2 2.2"/>'}
def ic(g, c): return f'<i class="ic" style="--i:var(--c-{c})" aria-hidden="true"><svg viewBox="0 0 24 24">{G[g]}</svg></i>'
GRIP = '<i class="gr" aria-hidden="true"></i>'
def it(i, name, pic, sub="", say="", tag="li", extra="", re=""):
    """One thing you can pick up. The button is the keyboard and tap route: it sends the item to the next place."""
    return f'<li class="di" data-f data-i="{i}" data-n="{name}"{f" data-say={chr(34)}{say}{chr(34)}" if say else ""}{f" data-re={chr(34)}{re}{chr(34)}" if re else ""}{extra}><button type="button">{pic}<span><b>{name}</b>{f"<small>{sub}</small>" if sub else ""}</span></button>{GRIP}</li>'
def zone(z, label, inner="", cls="", mx=0, accept=""): return f'<ul class="dz {cls}" data-z="{z}" aria-label="{label}"{f" data-max={mx}" if mx else ""}>{inner}</ul>'
CUR = '<svg class="cur" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3l14 8.2-6.1 1.500L9.6 18.500z"/></svg>'
def bar(t): return f'<div class="lw-bar"><i class="dots" aria-hidden="true"></i><strong>{t}</strong></div>'
def tool(t): return f'<div class="lw-tool" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M9.5 5v14"/></svg><svg viewBox="0 0 24 24"><path d="M14.5 6l-6 6 6 6"/></svg><svg viewBox="0 0 24 24" style="opacity:.35"><path d="M9.5 6l6 6-6 6"/></svg><span>{t}</span></div>'
def live(kind, tone, body, plan="", label="", id=""):
    return f'<div class="lv lv-{kind} reveal" data-lv="{kind}" data-plan="{plan}" style="--k:var(--c-{tone})"{f" id={chr(34)}{id}{chr(34)}" if id else ""} role="group" aria-label="{label}"><i class="lv-bg" aria-hidden="true"></i><div class="lw">{body}<em class="pv">Preview</em></div>{CUR}<button class="lv-p" type="button" aria-label="Pause this demo"></button><p class="sr" aria-live="polite"></p></div>'

# ------------------------------------------------ the demos
def grp(i, name, c, rows, drag=True, inner=""):
    r = "".join(f'<span class="gl">{ic(g, k)}{t}</span>' for g, k, t in rows)
    if not drag: return f'<li class="gp" data-f style="--g:var(--c-{c})"><strong>{name}</strong>{r}{inner}</li>'
    return f'<li class="gp di" data-f data-i="{i}" data-n="{name}" style="--g:var(--c-{c})"><button type="button"><strong>{name}</strong>{r}</button>{GRIP}</li>'
def nest(top=("Sound classifier", "learn", [("wave","teal","Street recordings"),("note","learn","First model")]), mid=("Reading list", "build", [("note","connect","Why stars move")]), low=("Bird sounds", "scan", [("mic","scan","Dawn, 6:10"),("mic","teal","Park, after rain")]), pic="c-listen", tone="learn"):
    side = '<div class="lw-side">' + bar("My Crettel") + '<ul class="dz root" data-z="root" aria-label="All projects">' + grp("", *top, False, zone("in", "Inside " + top[0], cls="sub")) + grp(0, *mid) + grp(1, *low) + '</ul></div>'
    main = f'<div class="lw-main">{tool(top[0])}<div class="lw-page"><img src="{A}v3/{pic}.webp" alt="" loading="lazy"><h4>{top[0]}</h4><p><b data-count="2">2</b> things inside</p></div></div>'
    return live("nest", tone, side + main, "1>in", "Demo: put one project inside another")
def pins():
    side = '<div class="lw-side">' + bar("My Crettel") + zone("pins", "Always on top", it("", "Mentor", ic("mic","innovate")) + it("", "Timetable", ic("map","teal")), "pins", 4) + '<small class="cap" data-f>Keep</small>' + zone("keep", "Keep", it("", "Physics notes", ic("note","learn"))) + '<small class="cap" data-f>Today</small>' + zone("today", "Today", it(0, "City film, cut 2", ic("play","connect")) + it(1, "Bus stop recording", ic("mic","teal")) + it(2, "Wings test", ic("gear","scan")), "dim") + '</div>'
    return live("pins", "connect", side + f'<div class="lw-main">{tool("City film")}<div class="lw-page"><img src="{A}v3/f-cucomm.webp" alt="" loading="lazy"><h4>City film</h4><p>Cut 2, this morning</p></div></div>', "1>keep,0>pins", "Demo: keep your best work at the top")
def ask(wide=False):
    files = it(0, "Volcano model", ic("pic","connect"), "Photo", "Yours erupts sideways. What is different about that vent?", re="It is narrower|Then pressure builds there first. How could you test that?|The clay is thinner|So the wall gave way. What if both walls were equal?") + it(1, "Speech draft", ic("note","learn"), "2 pages", "Your best line is in the middle. Why did you hide it there?", re="It felt too bold|Bold is why I noticed it. What changes if you open with it?|It needs a build-up|Fair. Which line before it does the least work?") + it(2, "Sound map", ic("map","teal"), "6 clips", "Two corners are loud at 8 am. What do they share?", re="A bus stop|Good guess. Which of your clips would prove it?|A school gate|Then what should Sunday sound like there?")
    return live("ask", "learn", '<div class="lw-side">' + bar("Your files") + zone("files", "Your files", files) + f'</div><div class="lw-main">{tool("New question")}<div class="ak">{bot("learn")}<p class="ak-say">Drop something here. I will look, then ask.</p><div class="ak-re" role="group" aria-label="Answer the Cûgent"><button type="button" data-r="0" disabled></button><button type="button" data-r="1" disabled></button></div>' + zone("read", "What the Cûgent may read", "", "drop", 1) + '</div></div>', "0>read,1>read,2>read", "Demo: give a file to a Cûgent and get a question back")
def sort():
    clips = it(0, "Low hum", ic("wave","learn"), "0:04", extra=' data-ok="bus"') + it(1, "Two short chirps", ic("wave","scan"), "0:02", extra=' data-ok="bird"') + it(2, "Steady tapping", ic("wave","teal"), "0:06", extra=' data-ok="rain"') + it(3, "Brakes", ic("wave","connect"), "0:03", extra=' data-ok="bus"')
    bins = "".join(f'<div class="bin" data-f style="--g:var(--c-{c})"><strong>{n}</strong>{zone(z, n)}</div>' for z, n, c in (("bus","Bus","learn"),("bird","Bird","scan"),("rain","Rain","teal")))
    return live("sort", "build", bar("Teach it three sounds") + zone("tray", "Unsorted clips", clips, "tray") + f'<div class="bins">{bins}</div><div class="mt"><i></i><p class="mt-t">Where would you put each clip?</p></div>', "0>bus,1>bird,2>rain", "Demo: sort sound clips to teach a computer")
SLOTS = '<div class="st"><span class="slots" aria-hidden="true"><i></i><i></i><i></i></span>'
def who(i, n, c, s, sub): return it(i, n, bot(c, s, n=(i or 0) % 3 + 1), sub)
def team():
    ppl = who(0, "The coder", "learn", "", "Likes hard bugs") + who(1, "The musician", "innovate", "r-leaf", "Hears everything") + who(2, "The film editor", "connect", "r-arch", "Cuts fast") + who(3, "The planner", "scan", "r-sq", "Keeps time")
    return live("team", "innovate", '<div class="lw-side">' + bar("Looking for a team") + zone("people", "Looking for a team", ppl) + f'</div><div class="lw-main">{tool("Sound of my city")}<div class="tm"><h4>Sound of my city</h4><p class="tm-t">Three seats open</p>' + SLOTS + zone("team", "Seats at the table", "", "seats", 3) + "</div>" + '</div></div>', "1>team,2>team,0>team", "Demo: build a team")
def board(kind, tone, title, cols, cards, plan, label, note):
    c = "".join(f'<div class="bcol" data-f><small class="cap">{n}</small>{zone(z, n, "".join(x for q, x in cards if q == z))}</div>' for z, n in cols)
    return live(kind, tone, bar(title) + f'<div class="bcols">{c}</div><p class="bd-t">{note}</p>', plan, label)
def sprint(): return board("board", "connect", "Sprint · Week 2", (("try","To try"),("test","Testing"),("done","Kept")), [
    ("try", it(0, "Shorter form", ic("note","learn"))), ("try", it(1, "Voice notes", ic("mic","innovate"))), ("test", it(2, "One weekly call", ic("play","connect"))), ("done", it(3, "Shared folder", ic("map","teal")))], "2>done,0>test", "Demo: move an idea across the sprint board", "Keep an idea once the team has seen it work.")
def week(): return board("board", "scan", "Grade 8 · This week", (("pool","Projects"),("mon","Monday"),("wed","Wednesday"),("fri","Friday")), [
    ("pool", it(0, "Map a soundscape", ic("wave","teal"))), ("pool", it(1, "Trace energy use", ic("gear","build"))), ("pool", it(2, "Test a water source", ic("pic","learn"))), ("wed", it(3, "Share and reflect", ic("note","innovate")))], "0>mon,2>fri", "Demo: place projects in a school week", "Try a project on a different day.")
def proof(): return board("board", "innovate", "Research notebook", (("found","Findings"),("for","Supports the idea"),("against","Challenges it")), [
    ("found", it(0, "Interview, week 3", ic("mic","teal"))), ("found", it(1, "Sensor log", ic("wave","learn"))), ("found", it(2, "Failed run", ic("gear","connect"))), ("for", it(3, "First survey", ic("note","scan")))], "0>for,2>against", "Demo: sort findings by what they show", "The result that argues with you is worth keeping.")
def short(): return live("team", "build", '<div class="lw-side">' + bar("Shared projects") + zone("people", "Shared projects", it(0, "Street noise map", ic("map","teal"), "Systems thinking") + it(1, "Sound classifier", ic("wave","learn"), "AI fluency") + it(2, "City film", ic("play","connect"), "Storytelling") + it(3, "Card arch", ic("gear","scan"), "Design")) + f'</div><div class="lw-main">{tool("Shortlist")}<div class="tm"><h4>People to meet</h4><p class="tm-t" data-words="Start with the work|One to meet|Two to meet|Three to meet">Start with the work</p>' + SLOTS + zone("team", "Shortlist", "", "seats", 3) + "</div>" + '</div></div>', "1>team,0>team", "Demo: shortlist people by their projects")

def spc(id, art, t, p, cls=""): return f'<article class="spc {cls}" id="{id}">{art}<div class="spc-t"><h3>{t}</h3><p>{p}</p></div></article>'
def wide(art): return f'<div class="lv-wide">{art}</div>'
def lnav(xs): return '<nav class="lnav" aria-label="Inside the web app"><div class="ln-in"><span class="ln-th" aria-hidden="true"></span>' + "".join(f'<a href="#{i}"{" aria-current=true" if n == 0 else ""}>{t}</a>' for n, (i, t) in enumerate(xs)) + '</div></nav>'
