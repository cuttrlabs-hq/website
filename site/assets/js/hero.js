/* CuttrLabs landing: the picture comes alive. One ball rolls along the track and each machine answers it.
   The still picture is always the base; these layers are laid over it only after the page has loaded, on the same pixels.
   Lengths are in picture units (the stage is 2200 x 640). Rails are measured from the picture; the ball obeys gravity on them. */
document.addEventListener("DOMContentLoaded", function () {
  var W = window.CLW, scene = document.querySelector(".lp-scene"), box = document.querySelector(".lp-play");
  if (!W || !scene || !box || W.reduce || (navigator.connection && navigator.connection.saveData)) return;
  var X0 = 280, Y0 = 380, R = 64.7, G = 1254, AIR = 1755, CREST = 1559.1, MX = 552, MY = 639, OUT = 2336, WALL = 1226;
  /* height of the ball's centre along each rail, every 10 units */
  var RL = { a: 390, y: [742.7,748.5,754.4,760.3,766.2,772.2,778.4,784.8,791.5,798.7,806.5,814.9,823.9,833.2,842.5,851.4,859.6,866.9,872.9,877.8,881.4,884,885.6,886.6,887.1,887.4,887.5,887.5,887.5,887.5,887.5,887.5,887.5,887.5,887.5,887.5] };
  var RR = { a: 1110, y: [888.5,888.5,888.5,888.4,888.3,888.2,888.1,887.9,887.7,887.5,887.3,887.1,886.8,886.3,885.6,884.4,882.7,880.4,877.2,873,867.9,861.9,855.1,847.8,840.2,832.6,825.1,817.9,811.2,805,799.4,794.5,790.2,786.5,783.3,780.6,778.4,776.5,775.1,774,773.3,772.7,772.4,772.3,772.3,772.4,772.7,773.2,773.9,774.9,776.2,777.9,780,782.6,785.7,789.3,793.6,798.4,803.7,809.6,815.9,822.6,829.7,836.9,844.4,851.8,859.1,866.1,872.5,878.1,882.9,886.7,889.6,891.8,893.3,894.4,895.1,895.6,895.9,896.1,896.2,896.2,896.2,896.1,895.9,895.6,895.3,894.9,894.5,893.9,893.2,892.4,891.3,889.8,888.1,886,883.6,880.9,877.9,874.6,871.1,867.3,863.4,859.2,854.9,850.4,845.8,841.1,836.2,831.3,826.3,821.3,816.4,811.7,807,802.4,797.8,793.3,788.7,784.2,779.7,775.2,770.7,766.1,761.6,757.1,752.6] };
  function at(r, x) { var i = (x - r.a) / 10, n = Math.max(1, Math.min(r.y.length - 3, Math.floor(i))), f = i - n, p = r.y[n - 1], q = r.y[n], s = r.y[n + 1], t = r.y[n + 2]; return q + .5 * f * (s - p + f * (2 * p - 5 * q + 4 * s - t + f * (3 * (q - s) + t - p))); }
  function slope(r, x) { return (at(r, x + 2) - at(r, x - 2)) / 4; }
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; }, io = function (p) { p = clamp(p, 0, 1); return p * p * (3 - 2 * p); };
  var out3 = function (p) { p = 1 - clamp(p, 0, 1); return 1 - p * p * p; };

  var phone = matchMedia("(max-width: 700px)").matches, V = "/assets/img/v3/hero-", sfx = phone ? "-s" : "";
  var st = document.createElement("div"), el = {}; st.className = "lp-ani"; st.setAttribute("aria-hidden", "true");
  function layer(n, x, y, w, h, src) { var i = document.createElement(src ? "img" : "i"); if (src) { i.alt = ""; i.src = V + src + sfx + ".webp"; i.draggable = false; } i.className = "la la-" + n; i.style.cssText = "left:" + (x - X0) / 22 + "%;top:" + (y - Y0) / 6.4 + "%;width:" + w / 22 + "%;height:" + h / 6.4 + "%"; el[n] = i; return i; }
  function add(n, x, y, w, h, src) { st.appendChild(layer(n, x, y, w, h, src)); }
  add("back", 280, 380, 2200, 640, "back");
  var eye = document.createElement("div"); eye.className = "la la-eye"; eye.style.cssText = "left:" + (490 - X0) / 22 + "%;top:" + (539 - Y0) / 6.4 + "%;width:" + 134 / 22 + "%;height:" + 174 / 6.4 + "%"; st.appendChild(eye);
  var lens = new Image(); lens.alt = ""; lens.src = V + "lens" + sfx + ".webp"; lens.className = "la"; lens.style.cssText = "left:-1.49%;top:-1.15%;width:102.99%;height:102.3%"; eye.appendChild(lens); var glint = document.createElement("i"); glint.className = "la la-glint"; eye.appendChild(glint);
  var rim = document.createElement("div"), cast = document.createElement("i"); rim.className = "la la-eye"; rim.style.cssText = "left:" + (442 - X0) / 22 + "%;top:" + (508 - Y0) / 6.4 + "%;width:" + 202 / 22 + "%;height:" + 236 / 6.4 + "%"; cast.className = "la la-cast"; rim.appendChild(cast); st.appendChild(rim); /* the ball's shadow on the pipe's rim */
  add("tap", 2096, 590, 90, 44); add("wedge", 2064, 402, 264, 191, "wedge"); add("hand", 802, 513, 298, 233, "hand");
  add("shade", -95, -32, 190, 64); add("ball", -69.2, -69.2, 138.4, 138.4, "ball"); add("marks", -64.7, -64.7, 129.4, 129.4);
  [el.shade, el.ball, el.marks].forEach(function (e) { e.style.left = e.style.top = "0"; });
  add("front", 280, 380, 2200, 640, "front");
  var marks = new Image(); marks.alt = ""; marks.src = V + "marks.webp"; el.marks.appendChild(marks);
  function hit(n, x, y, w, h) { var b = layer(n, x, y, w, h); b.classList.add("lh"); st.appendChild(b); return b; }
  var hLens = hit("hl", 430, 500, 230, 250), hHand = hit("hh", 800, 500, 310, 240), hBook = hit("hb", 1290, 450, 560, 320), hWedge = hit("hw", 2060, 400, 330, 220), hBall = hit("hc", -90, -90, 180, 180);
  hBall.style.left = hBall.style.top = "0";

  /* ---------- state ---------- */
  var k = 1, x = CREST, y = at(RR, CREST), v = 0, roll = 0, mode = "rest", t = 0, wait = 2, sq = 0, glow = 0, seen = true, hold = 0, air = null, tray = null, ground = 0, dx0 = 0;
  var wT = 9, hT = 9, gT = 9, wHover = 0, hHover = 0, wNow = 0, hNow = 0, lx = 0, ly = 0, lxTo = 0, lyTo = 0, peek = false, auto = true;
  function accel(r, x, v) { var m = slope(r, x), c = 1 / Math.sqrt(1 + m * m); return G * m * c + (drive && r === RR ? (x > 1700 && x < 2110 ? 78 : 0) : -v * .42 - (v > 0 ? 9 : v < 0 ? -9 : 0)); }
  function move(r, dt) { var n = Math.max(1, Math.ceil(dt / .004)), h = dt / n; while (n--) { v += accel(r, x, v) * h; var m = slope(r, x); x += v * h / Math.sqrt(1 + m * m); } y = at(r, x); }
  /* the speed that carries the ball from one place on the right-hand rail to another, arriving at a given pace */
  function need(from, to, pace) {
    var lo = 0, hi = 1500, n = 16;
    while (n--) { var mid = (lo + hi) / 2, a = from, b = mid, i = 0, ok = false; while (i++ < 900) { b += accel(RR, a, b) * .008; var m = slope(RR, a); a += b * .008 / Math.sqrt(1 + m * m); if (a >= to) { ok = b >= pace; break; } if (b <= 0) break; } if (ok) hi = mid; else lo = mid; }
    return hi;
  }
  var lid = 0, lidTo = 0, far = 1, spin0 = 0, vt = 0, climb = 0, drive = false, home = false; /* drive: on its own runs the ball loses no speed, so it always reaches the bridge */
  function go(m) { mode = m; t = 0; }
  function push(to) { v = to; go("roll"); }
  function start() {
    if (mode === "rest") { if (Math.abs(x - CREST) < 3) go("tip"); else { dx0 = x; go("shove"); } return true; }
    return false;
  }
  function speed() { return home ? need(x, CREST - 40, 70) : Math.max(60, need(x, OUT, 220)); }
  function settle() { v = 0; go("rest"); wait = 3.4; }

  function step(dt) {
    var px = x; t += dt; if (hold > 0) hold -= dt; seen = true; sq *= Math.exp(-dt * 16);
    if (mode === "rest") { if (auto && hold <= 0 && t > wait) start(); }
    else if (mode === "tip") { /* rocks back, then tips over the crest */
      var p = t / .62; if (p < 1) { x = CREST - 9 * Math.sin(Math.PI * io(p)) + 5 * p * p * p; y = at(RR, x); } else { drive = true; push(66); }
    }
    else if (mode === "shove") { /* from anywhere else: gathers itself, then pushes off */
      var q = t / .34; if (q < 1) { x = Math.max(WALL, dx0 - 10 * Math.sin(Math.PI * .5 * io(q))); y = at(RR, x); sq = .024 * io(q); } else { home = x < CREST; vt = speed(); go("kick"); }
    }
    else if (mode === "kick") { v = vt * io(t / .2); x += v * dt / Math.sqrt(1 + slope(RR, x) * slope(RR, x)); y = at(RR, x); if (t >= .2) push(speed()); }
    else if (mode === "roll") {
      move(RR, dt);
      if (x < WALL) { x = WALL; y = at(RR, x); if (v < -60) { v = -v * .25; sq = .03; } else { v = 0; settle(); } }
      if (v > 0 && x > 1880 && px <= 1880) wT = 0;
      if (x >= OUT) { seen = false; drive = false; go("away"); }
      else if (Math.abs(x - CREST) < (home ? 40 : 22) && Math.abs(v) < (home ? 130 : 46)) { home = false; go("rock"); }
      else if (Math.abs(v) < 5 && Math.abs(slope(RR, x)) < .03) settle();
    }
    else if (mode === "rock") { /* the top is a shallow seat: the ball eases into it */
      v += ((CREST - x) * 22 - v * 7) * dt; x += v * dt; y = at(RR, x); if (Math.abs(x - CREST) < .25 && Math.abs(v) < 1.5) { x = CREST; y = at(RR, x); settle(); }
    }
    else if (mode === "away") { seen = false; if (t > .15 && gT > 2) gT = 0; if (t > 1.15) lidTo = 1; if (t > 1.4) { x = px = MX; y = MY; v = 0; far = .6; roll = spin0; go("out"); } }
    else if (mode === "out") { /* the lens slides up and the ball rolls out of the dark of the pipe, tips over the lip, drops to the sloping rail and is thrown into the tray */
      var o = clamp(t / .5, 0, 1); x = MX + 20 * (.35 * o + .65 * io(o)); y = MY + 9 * o; far = .6 + .4 * Math.pow(o, 1.3); /* on the floor of the pipe, toward us */
      if (o === 1) { far = 1; fly(x, y, 582, y, 878.6, function () { hT = 0; fly(582, 878.6, 815, 800, 817, function () { go("tray"); }); }); }
    }
    else if (mode === "tray") { if (x > 940) v += Math.min(climb - v, 1500 * dt); x += v * dt; y = 817; if (x > 1062) { v = climb; fly(x, y, 0, 795, 0, function () { v = need(x, CREST - 40, 70); home = true; go("roll"); }, true); } }
    else if (mode === "air") {
      air.t += dt; if (air.t >= air.T) { x = air.x1; y = air.y1; sq = .05; air.done(); }
      else { x = air.x0 + (air.x1 - air.x0) * air.t / air.T; y = air.y0 - air.u * air.t + AIR * air.t * air.t / 2; sq = air.t < .05 ? .04 : -.018; }
    }
    else if (mode === "held") { var to = clamp(held.to, WALL, 2230), m0 = slope(RR, x), was = x; x += (to - x) * Math.min(1, dt * 26); y = at(RR, x); held.v += ((x - was) * Math.sqrt(1 + m0 * m0) / dt - held.v) * Math.min(1, dt * 18); }
    if (lidTo && mode === "air" && y > 740) lidTo = 0;
    lid = clamp(lid + (lidTo ? dt / .26 : -dt / .34), 0, 1);
    if (seen) roll += arc(px, x);
    draw(dt);
  }
  function arc(a, b) { if (Math.abs(b - a) > 120) return 0; var r = b < 900 ? RL : RR, m = mode === "air" || mode === "tray" ? 0 : slope(r, clamp(b, r.a + 20, r.a + r.y.length * 10 - 40)); return (b - a) * Math.sqrt(1 + m * m) / R; }
  function fly(x0, y0, x1, top, y1, done, far) {
    var u = Math.sqrt(2 * AIR * (y0 - top)), up = u / AIR, sp = Math.abs(v);
    if (far) { x1 = x0 + sp * (up + .3); for (var i = 0; i < 6; i++) { y1 = at(RR, x1); x1 = x0 + sp * (up + Math.sqrt(2 * (y1 - top) / AIR)); } y1 = at(RR, x1); }
    var T = up + Math.sqrt(2 * (y1 - top) / AIR); if (!far) v = (x1 - x0) / T;
    air = { t: 0, T: T, x0: x0, y0: y0, x1: x1, y1: y1, u: u, done: done }; go("air");
  }

  /* ---------- drawing ---------- */
  function floor() { if (mode === "tray" || (mode === "air" && x > 742 && x < 1120)) return 817; return x < 900 ? at(RL, Math.min(x, 730)) : at(RR, Math.max(x, 1130)); }
  function tr(e, s) { if (e._s !== s) { e._s = s; e.style.transform = s; } }
  function draw(dt) {
    var px = (x - X0) * k, py = (y - Y0) * k, f = floor(), up = clamp((f - y) / 90, 0, 1), T = "translate3d(" + px.toFixed(2) + "px," + (py + sq * R * k).toFixed(2) + "px,0)", S = " scale(" + (far * (1 + sq * .7)).toFixed(4) + "," + (far * (1 - sq)).toFixed(4) + ")";
    if (st._v !== seen) { st._v = seen; [el.ball, el.marks, el.shade].forEach(function (e) { e.style.visibility = seen ? "" : "hidden"; }); hBall.style.display = seen ? "" : "none"; }
    if (seen) {
      tr(el.ball, T + S); tr(el.marks, T + S + " rotate(" + roll.toFixed(3) + "rad)"); tr(hBall, T);
      tr(el.shade, "translate3d(" + (px + (46 + up * 10) * k).toFixed(2) + "px," + ((f - Y0 + 45) * k).toFixed(2) + "px,0) scale(" + (1 + up * .25).toFixed(3) + ")"); el.shade.style.opacity = ((mode === "out" ? 0 : x < 700 ? .9 * clamp(1 - (f - y) / 235, 0, 1) : .9 - up * .6) * clamp(x < 900 ? (x - 420) / 90 : (2300 - x) / 110, 0, 1)).toFixed(2);
      var dk = far < 1 ? "brightness(" + (.25 + .75 * clamp((far - .6) / .36, 0, 1)).toFixed(2) + ")" : ""; if (el.ball._d !== dk) { el.ball._d = dk; el.ball.style.filter = el.marks.style.filter = dk; }
      var oa = mode === "out" ? clamp(t / .12, 0, 1).toFixed(2) : ""; if (el.ball._a !== oa) { el.ball._a = oa; el.ball.style.opacity = oa; }
      glow = Math.max(glow, clamp(Math.abs(roll) / Math.PI, 0, 1)); /* the skin shows as it first turns, never on the spot */ var o = (glow * (oa === "" ? 1 : oa * oa)).toFixed(2); if (el.marks._o !== o) { el.marks._o = o; el.marks.style.opacity = o; }
    }
    var cs = mode === "out" ? clamp((t - .18) / .26, 0, 1) : mode === "air" && x < 600 && air.y1 > 870 ? clamp((790 - y) / 110, 0, 1) : 0, co = (cs * .8).toFixed(2);
    if (cast._o !== co) { cast._o = co; cast.style.opacity = co; } if (cs) tr(cast, "translate3d(" + ((x - 442 + 14) * k).toFixed(2) + "px," + ((y - 508 + 24) * k).toFixed(2) + "px,0) translate(-50%,-50%) scale(" + far.toFixed(3) + ")");
    /* the block on its peg: down to tap the bridge, a short rest, back with a little give */
    wT += dt; hT += dt; gT += dt;
    var w = wT < .3 ? -7.3 * (wT / .3) * (wT / .3) : wT < .4 ? -7.3 : wT < 1.3 ? -7.3 + 7.3 * out3((wT - .4) / .5) + 1.1 * Math.sin(Math.PI * clamp((wT - .62) / .5, 0, 1)) : 0;
    el.tap.style.opacity = clamp((-w - 4.6) / 2.7, 0, 1).toFixed(2); wNow += (wHover - wNow) * Math.min(1, dt * 9); tr(el.wedge, "rotate(" + (w + (wT < 1.3 ? 0 : wNow)).toFixed(3) + "deg)");
    var h = hT < .5 ? 4 * io(hT / .5) : hT < .75 ? 4 : hT < 1.7 ? 4 - 4 * io((hT - .75) / .8) : 0;
    hNow += (hHover - hNow) * Math.min(1, dt * 8); tr(el.hand, "rotate(" + Math.max(h, hNow).toFixed(3) + "deg)");
    if (!peek) { var a = gT < 1.5 ? io(gT / .45) * (1 - io((gT - .95) / .5)) : 0; lxTo = 5.5 * a; lyTo = 1.5 * a; }
    lx += (lxTo - lx) * Math.min(1, dt * 10); ly += (lyTo - ly) * Math.min(1, dt * 10); tr(lens, "translate3d(" + (lx * k).toFixed(2) + "px," + ((ly - 182 * io(lid)) * k).toFixed(2) + "px,0)");
    var gp = clamp((gT - .1) / .9, 0, 1); tr(glint, "translate3d(" + (-160 + 320 * io(gp)).toFixed(1) + "%,0,0) rotate(24deg)"); var go1 = gp > 0 && gp < 1 ? "1" : "0"; if (glint._o !== go1) { glint._o = go1; glint.style.opacity = go1; }
  }

  /* ---------- hands on ---------- */
  var held = { to: 0, v: 0 }, live = null;
  function mine() { hold = 6; if (W.off()) W.play(); W.wake(); }
  function local(e) { var b = st.getBoundingClientRect(); return X0 + (e.clientX - b.left) / b.width * 2200; }
  hBall.addEventListener("pointerdown", function (e) {
    if (e.button || x < WALL - 1 || mode === "air" || mode === "out" || mode === "tray") return;
    mine(); drive = home = false; live = { id: e.pointerId, x0: e.clientX, off: local(e) - x, moved: false }; held.to = x; held.v = 0; v = 0; go("held"); hBall.setPointerCapture(e.pointerId); if (e.pointerType === "mouse") e.preventDefault(); st.classList.add("held");
  });
  hBall.addEventListener("pointermove", function (e) { if (!live || e.pointerId !== live.id) return; if (Math.abs(e.clientX - live.x0) > 4) live.moved = true; if (live.moved) held.to = local(e) - live.off; });
  function drop(e) { if (!live || e.pointerId !== live.id) return; var was = live; live = null; st.classList.remove("held"); hold = 6; if (mode !== "held") return;
    if (!was.moved && e.type === "pointerup") { go("rest"); start(); return; }
    push(clamp(held.v, -900, 900)); if (Math.abs(x - CREST) < 22 && Math.abs(v) < 46) go("rock"); }
  ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (n) { hBall.addEventListener(n, drop); });
  hBook.addEventListener("click", function (e) { if (mode !== "rest" && mode !== "rock") return; mine(); if (Math.abs(x - CREST) > 40) start(); else push(local(e) > x ? -120 : 120); });
  hLens.addEventListener("click", function () { mine(); gT = 0; start(); });
  hWedge.addEventListener("click", function () { mine(); if (wT > 1.3) { wT = 0; } });
  hHand.addEventListener("click", function () { mine(); if (hT > 1.7) hT = 0; });
  if (matchMedia("(hover: hover)").matches) {
    hWedge.addEventListener("pointerenter", function () { wHover = -2; }); hWedge.addEventListener("pointerleave", function () { wHover = 0; });
    hHand.addEventListener("pointerenter", function () { hHover = 2; }); hHand.addEventListener("pointerleave", function () { hHover = 0; });
    var sec = scene.closest(".lp");
    sec.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse") return; var b = st.getBoundingClientRect(), dx = e.clientX - (b.left + b.width * .126), dy = e.clientY - (b.top + b.height * .384), d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 220) * 6; peek = true; lxTo = dx / d * m; lyTo = dy / d * m; }, { passive: true });
    sec.addEventListener("pointerleave", function () { peek = false; });
  }
  box.querySelector(".lp-roll").addEventListener("click", function () { mine(); start(); });

  /* ---------- arrive quietly: everything decoded first, then one swap on a resting frame ---------- */
  function begin() {
    var imgs = Array.prototype.slice.call(st.querySelectorAll("img"));
    Promise.all(imgs.map(function (i) { return i.decode(); })).then(function () {
      climb = need(1300, CREST, 30); var s = { size: function () { k = (st.getBoundingClientRect().width || 2200) / 2200; }, still: function () { draw(0); }, step: step };
      st.style.opacity = "0"; scene.insertBefore(st, scene.querySelector(".signs")); W.scene(scene, s);
      requestAnimationFrame(function () { requestAnimationFrame(function () { st.style.opacity = ""; box.hidden = false; }); });
      if (/[?&]herotest/.test(location.search)) window.heroTest = { step: step, get: function () { return { x: x, y: y, v: v, mode: mode, roll: roll, seen: seen, t: t, w: wT }; }, stop: function () { s.on = false; s.step = function () {}; } };
    }).catch(function () {});
  }
  function idle() { (window.requestIdleCallback || function (f) { setTimeout(f, 200); })(begin, { timeout: 1500 }); }
  if (document.readyState === "complete") idle(); else addEventListener("load", idle);
});
