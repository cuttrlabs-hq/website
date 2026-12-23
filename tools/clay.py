"""The clay world: flat characters, machines, stacked cards, the joined scene and the closing hills.
Scenes are drawn on a 1000 x 1000 board; world.js moves the ball and the parts."""
V3 = "/assets/img/v3/"
# ---------------------------------------------------------------- Cûgents: flat shapes, starting at top centre, clockwise
BOTS = {
 "bun": ("M100 22C150 22 180 62 180 112L180 150C180 168 170 178 152 178L48 178C30 178 20 168 20 150L20 112C20 62 50 22 100 22Z", 100, 92),
 "pick": ("M100 28C130 28 150 30 166 34C186 40 192 58 184 78C172 110 146 146 122 172C110 186 90 186 78 172C54 146 28 110 16 78C8 58 14 40 34 34C50 30 70 28 100 28Z", 100, 82),
 "bean": ("M100 62C118 62 126 34 152 34C180 34 194 62 192 96C190 140 152 170 100 170C48 170 10 140 8 96C6 62 20 34 48 34C74 34 82 62 100 62Z", 100, 106),
 "crown": ("M100 20C124 20 138 38 138 58C158 46 188 60 188 92C188 110 184 124 180 148C177 168 166 178 148 178L52 178C34 178 23 168 20 148C16 124 12 110 12 92C12 60 42 46 62 58C62 38 76 20 100 20Z", 100, 106),
 "leaf": ("M100 26L160 26C172 26 178 32 178 44L178 100C178 146 146 178 100 178L40 178C28 178 22 172 22 160L22 100C22 56 56 26 100 26Z", 104, 94),
 "caret": ("M100 24C112 24 122 29 132 40L184 102C198 120 196 142 180 154C164 166 146 162 132 148L112 128C105 121 95 121 88 128L68 148C54 162 36 166 20 154C4 142 2 120 16 102L68 40C78 29 88 24 100 24Z", 100, 82),
}
FORM = {"": "bun", "r-arch": "pick", "r-egg": "bean", "r-sq": "crown", "r-leaf": "leaf", "r-drop": "caret"}
A3 = {"leaf": 0, "bun": 1, "caret": 2, "crown": 3, "pick": 4, "bean": 5}  # form -> 3D shape in agents.js
def bot(color="learn", shape="", extra="", n=1, attr="", size=""):
    f = FORM.get(shape, shape); d, x, y = BOTS[f]; light = color in ("build", "connect")
    if "data-a3" not in attr: attr = f'data-a3="{A3[f]}" ' + (attr or "data-fix")
    return (f'<span class="bot b{n} {extra}" data-form="{f}" style="--b:var(--c-{color});--p:{"#141414" if light else "#FFF8EA"}{";--bs:" + size if size else ""}" {attr} aria-hidden="true">'
            f'<svg viewBox="0 0 200 200"><path class="bd" d="{d}"/><g class="ey" transform="translate({x} {y})"><g class="wh"><ellipse cx="-19" rx="13" ry="17"/><ellipse cx="19" rx="13" ry="17"/></g>'
            f'<g class="pu"><ellipse cx="-19" cy="3" rx="7" ry="9"/><ellipse cx="19" cy="3" rx="7" ry="9"/></g><path class="hp" d="M-31 4Q-19 -13 -7 4M7 4Q19 -13 31 4"/></g></svg></span>')

# ---------------------------------------------------------------- machines
SLOPE = .2
def p(n, name, x, y, w, ratio, o="50% 100%", z=3, cls=""):
    return f'<img class="mp {cls}" data-p="{name}" src="{V3}{n}.webp" alt="" loading="lazy" style="left:{x/10}%;top:{y/10}%;width:{w/10}%;aspect-ratio:{ratio};transform-origin:{o};z-index:{z}">'
def shade(x, w, y=900): return f'<i class="ms" style="left:{(x)/10}%;top:{(y - w*.07)/10:.2f}%;width:{w*1.12/10:.2f}%"></i>'
def rail(x0, x1, y0, end):
    """cream twin coil whose running surface starts at x0, y0 and falls to the right"""
    return f'<i class="rl {end}" style="left:{x0/10}%;top:{(y0-20)/10:.2f}%;width:{(x1-x0)*1.0198/10:.2f}%"></i>'
def post(x, top, w=64, base=900): return f'<img class="mp" src="{V3}post.webp" alt="" loading="lazy" style="left:{(x-w/2)/10}%;top:{top/10:.2f}%;width:{w/10}%;height:{(base-top)/10:.2f}%;z-index:1">'
def rin(a, xe): return rail(-20, xe, a - 20*SLOPE, "in") + post(52, a + 30)
def rout(b, xs): return rail(xs, 1020, b - (1000-xs)*SLOPE, "out") + post(952, b + 18)
MACH = {
 "ask": rin(165, 395) + rout(590, 655) + shade(330, 370) + p("stand", "stand", 320, 668, 360, "700/454", z=2) + p("mark", "mark", 357, 245, 285, "560/915", "50% 97%"),
 "keep": rin(170, 366) + rout(795, 672) + shade(300, 350) + p("tower", "tower", 290, 280, 363, "720/1231", z=3) + "".join(p(f"drawer{i}", f"d{i}", 366, y, 132, r, "50% 70%", 4) for i, y, r in ((1, 434, "320/259"), (2, 571, "320/267"), (3, 713, "320/254"))),
 "bridge": rin(470, 132) + rout(640, 905) + shade(110, 760) + f'<div class="well">{p("keystone", "key", 0, 0, 1000, "460/652", z=1)}</div>' + p("flag", "flag", 792, 380, 126, "300/453", "8% 100%", 2) + p("bridge-l", "bl", 100, 552, 370, "720/676", z=3) + p("bridge-r", "br", 530, 552, 370, "720/680", z=3),
 "relay": rin(385, 165) + rout(640, 852) + shade(225, 215) + shade(585, 215) + p("fig-a", "fa", 190, 520, 282, "520/701", z=2) + p("fig-b", "fb", 543, 552, 290, "520/624", z=2) + p("plank", "plank", 188, 465, 640, "1000/188", "50% 50%", 4),
}
BALL = f'<span class="cb" hidden><img src="{V3}ball-orange.webp" alt=""><i></i></span>'
def machine(k): return f'<div class="mach" data-mach="{k}" aria-hidden="true">{MACH[k]}{BALL}</div>'
def studio(k): return f'<div class="studio">{machine(k)}</div>'

# ---------------------------------------------------------------- stacked cards, shifting tag, side pill, sliding bar
def tag(label, i, n): return f'<span class="ctag" style="--i:{i};--n:{n}"><span class="gh" aria-hidden="true">{"<i></i>" * n}</span><b>{label}</b></span>'
def cards(items, label):
    """items: tone, tag, title, text, art, (button, href), (second button, href) or None"""
    n = len(items); out = ""
    for i, (tone, t, h, txt, art, a, b) in enumerate(items):
        two = f'<a class="btn btn-white" href="{b[1]}">{b[0]} <span class="arr" aria-hidden="true">→</span></a>' if b else ""
        out += f'<article class="fcard t-{tone}" style="--i:{i}" data-name="{t}" id="card-{i+1}"><div class="fc-copy">{tag(t, i, n)}<h3>{h}</h3><p>{txt}</p><div class="fc-cta"><a class="btn btn-tone" href="{a[1]}">{a[0]}</a>{two}</div></div><div class="fc-art">{art}</div></article>'
    pill = "".join(f'<button type="button" aria-label="Go to {x[1]}"></button>' for x in items)
    has = any("data-mach" in x[4] for x in items)
    return f'<div class="fstack" data-n="{n}"><div class="fs-cards">{out}</div><nav class="vpill" aria-label="{label}"><span class="vp-in">{pill}<i aria-hidden="true"></i></span></nav>{PAUSE if has else ""}</div>'
PAUSE = '<button class="mpause" type="button" aria-label="Pause the moving scenes"></button>'
def jump(names, label): return f'<div class="seg jump" role="group" aria-label="{label}"><span class="seg-thumb" aria-hidden="true"></span>' + "".join(f'<button type="button" data-go="{i+1}">{n}</button>' for i, n in enumerate(names)) + '</div>'

# ---------------------------------------------------------------- all four machines on one path
OFF = [0, 420, 745, 1000]  # how far each machine stands below the first, so the rails meet
JW, JH, JT = 4330, 1890, 70
def joined(head=True):
    m = "".join(f'<i class="terr" style="left:{(i*1000 - (40 if i else 400))/JW*100:.3f}%;top:{(OFF[i]+835-JT)/JH*100:.3f}%;width:{((1000 + (40 if i else 400)) if i < 3 else 1400)/JW*100:.3f}%"></i>' for i in (3, 2, 1, 0))
    m += "".join(f'<div class="jm" style="left:{i*1000/JW*100:.3f}%;top:{(OFF[i]-JT)/JH*100:.3f}%;width:{1000/JW*100:.3f}%">{MACH[k]}</div>' for i, k in enumerate(MACH))
    cup = f'<i class="ms" style="left:{4050/JW*100:.2f}%;top:{(1882-JT)/JH*100:.2f}%;width:{310/JW*100:.2f}%"></i>' + "".join(f'<img class="mp cup{c}" src="{V3}cup.webp" alt="" loading="lazy" style="left:{4030/JW*100:.3f}%;top:{(1730-JT)/JH*100:.3f}%;width:{280/JW*100:.3f}%;aspect-ratio:520/340;z-index:{z}">' for c, z in (("", 4), (" cup-f", 6)))  # whole cup behind the ball, front wall in front of it
    b = "".join(BALL for _ in range(4))
    scene = f'<div class="joined"><div class="jn" data-joined aria-hidden="true">{m}{cup}{b}</div>{PAUSE}</div>'
    h = '<div class="jhead"><h3>Four steps, one <span class="serif-i">path</span>.</h3><p>Ask a question, keep what you find, build with it, share it.</p></div>' if head else ""
    return f'<div class="jcard">{h}{scene}</div>' if head else scene

# ---------------------------------------------------------------- closing: white sky, hills, five friends and a ball going by
def hills():
    who = [("innovate", "", 14), ("learn", "r-sq", 31), ("build", "r-leaf", 50), ("scan", "r-arch", 68), ("connect", "r-drop", 86)]
    b = "".join(f'<span class="hb h{i}" style="left:{x}%">{bot(c, s, n=i % 3 + 1, attr=f"data-a3={chr(34)}{i}{chr(34)}")}</span>' for i, (c, s, x) in enumerate(who))
    return f'<div class="hillbox"><div class="hills" data-hills aria-hidden="true"><img class="hl" src="{V3}foot.webp" srcset="{V3}foot-1200.webp 1200w, {V3}foot.webp 2600w" sizes="(max-width: 700px) 900px, 100vw" alt="" width="2600" height="604" loading="lazy">{b}<div class="hr"><i></i>{BALL}</div></div>{PAUSE}</div>'

# ---------------------------------------------------------------- dominoes
def dominoes():
    s = "".join(f'<img src="{V3}slab-{("blue", "orange", "yellow")[i % 3]}.webp" alt="" loading="lazy" style="--n:{i}">' for i in range(7))
    return f'<div class="dmn" data-dominoes aria-hidden="true">{BALL}{s}{bot("connect", "r-arch", "sleep")}</div>'
