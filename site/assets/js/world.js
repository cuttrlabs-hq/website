/* CuttrLabs: the clay world in motion. Loads before pages.js. No dependencies.
   One loop drives every ball scene; each scene is a timeline read at time t, so it can pause, overlap or stand still. */
(function () {
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var IMG = "/assets/img/v3/ball-", COL = ["orange", "blue", "plum", "yellow"];

  /* ---------- timelines ---------- */
  var E = {
    lin: function (p) { return p; }, out: function (p) { return 1 - Math.pow(1 - p, 3); },
    io: function (p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
    settle: function (p) { var q = p - 1; return 1 + 2.4 * q * q * q + 1.4 * q * q; },
    fall: function (p) { return p * p; }, roll: function (p) { return p * (.82 + .18 * p); }
  };
  function key(t, k) {
    if (t <= k[0][0]) return k[0][1];
    for (var i = 1; i < k.length; i++) if (t < k[i][0]) { var a = k[i - 1], b = k[i]; return a[1] + (b[1] - a[1]) * E[b[2] || "io"]((t - a[0]) / (b[0] - a[0])); }
    return k[k.length - 1][1];
  }
  /* points: time, x, y, how it got there (r roll, f fall, b small bounce) */
  function path(t, P) {
    if (t <= P[0][0]) return [P[0][1], P[0][2]];
    for (var i = 1; i < P.length; i++) if (t < P[i][0]) {
      var a = P[i - 1], b = P[i], p = (t - a[0]) / (b[0] - a[0]), q = b[3] === "r" ? E.roll(p) : p;
      return [a[1] + (b[1] - a[1]) * q, b[3] === "f" ? a[2] + (b[2] - a[2]) * p * p : a[2] + (b[2] - a[2]) * q - (b[3] === "b" ? 40 * p * (1 - p) : 0)];
    }
    b = P[P.length - 1]; return [b[1], b[2]];
  }
  /* each machine: ball position and part poses at time t, on a 1000 x 1000 board; u is one board unit in px */
  var M = {
    ask: { still: 1.85, end: 3.25,
      ball: function (t) { return path(t, [[0, -60, 115], [1.15, 392, 205, "r"], [1.45, 494, 206, "r"], [2, 604, 232, "r"], [2.36, 712, 494, "f"], [2.56, 790, 510, "b"], [3.25, 1060, 564, "r"]]); },
      pose: function (t) { return { mark: "rotate(" + key(t, [[1.42, 0], [2, 13], [2.12, 13], [2.62, -4], [3.3, 0, "settle"]]) + "deg)" }; } },
    keep: { still: 2.72, end: 3.4,
      ball: function (t) { var p = t < 1.6 ? path(t, [[0, -60, 120], [1.12, 356, 203, "r"], [1.44, 446, 350, "f"]]) : path(t, [[2.34, 610, 684], [2.6, 720, 701, "f"], [3.4, 1060, 769, "r"]]); return [p[0], p[1], t > 1.16 && t < 2.5 ? 1 : 3, t < 1.44 || t > 2.34]; },
      pose: function (t, u) {
        var o = { tower: "scaleY(" + key(t, [[1.42, 1], [1.5, .98], [1.75, 1, "settle"]]) + ")" };
        for (var i = 0; i < 3; i++) { var k = key(t, [[1.5 + i * .11, 0], [1.92 + i * .11, 1, "settle"], [2.9 + (2 - i) * .11, 1], [3.3 + (2 - i) * .11, 0]]); o["d" + (i + 1)] = "translate(" + 8 * k * u + "px," + 16 * k * u + "px) scale(" + (.84 + .34 * k) + ")"; }
        return o;
      } },
    bridge: { still: 1.85, end: 2.95,
      ball: function (t) { return path(t, [[0, -60, 420], [.55, 130, 458, "r"], [.7, 178, 514, "f"], [.86, 238, 514, "b"], [2.4, 848, 514], [2.6, 925, 587, "f"], [2.95, 1060, 614, "r"]]); },
      pose: function (t, u) {
        var s = t > 1.2 && t < 1.42 ? Math.sin((t - 1.2) * 86) * 3 * u : 0;
        return { key: "translateY(" + key(t, [[.72, 165], [1.2, 0, "settle"], [3.75, 0], [4.25, 165]]) * u + "px)", bl: "translateX(" + s + "px)", br: "translateX(" + s + "px)", flag: "rotate(" + key(t, [[2.25, -84], [2.8, 0, "settle"], [3.75, 0], [4.25, -84]]) + "deg)" };
      } },
    relay: { still: 2, end: 3.3,
      /* the plank dips as the ball lands, then the two figures tip it the other way */
      tilt: function (t) { return key(t, [[.96, -6], [1.07, -8.5, "out"], [1.28, -7], [1.95, 9], [3.4, 9], [4.05, -6]]); },
      /* along the plank: time, distance from its middle, speed; joined smoothly so the ball never jerks */
      run: [[.96, -185, 380], [1.4, -100, 30], [2.42, 205, 520], [2.6, 282, 380]],
      along: function (t) { var R = this.run, i = 1; while (i < R.length - 1 && t > R[i][0]) i++; var a = R[i - 1], b = R[i], h = b[0] - a[0], p = clamp((t - a[0]) / h, 0, 1), q = p * p, c = q * p; return (2 * c - 3 * q + 1) * a[1] + (c - 2 * q + p) * h * a[2] + (3 * q - 2 * c) * b[1] + (c - q) * h * b[2]; },
      /* on the plank: 42 above the middle line on the flat, climbing to 96 over each raised end */
      on: function (d, t) { var a = this.tilt(t) * Math.PI / 180, e = clamp((Math.abs(d) - 165) / 117, 0, 1), h = 42 + 54 * e * e * (3 - 2 * e); return [508 + d * Math.cos(a) + h * Math.sin(a), 525 + d * Math.sin(a) - h * Math.cos(a)]; },
      ball: function (t) {
        var p, a, b;
        if (t < .6) { a = path(t, [[0, -60, 335], [.6, 160, 379, "r"]]); return [a[0], a[1], 5]; }
        if (t < .96) { p = (t - .6) / .36; b = this.on(-185, .96); return [160 + (b[0] - 160) * p, 379 + 30 * p + (b[1] - 409) * p * p, 5, true, p * p * p]; }
        if (t < 2.6) { a = this.on(this.along(t), t); p = (t - .96) / .2; b = p < 1 ? 60 * p * (1 - p) : (p = (t - 1.16) / .12) < 1 ? 18 * p * (1 - p) : 0; return [a[0], a[1] - b, 5, true, t > 2.45 ? Math.max(0, 1 - (t - 2.45) / .12) : 1 - b / 22]; }
        if (t < 2.87) { p = (t - 2.6) / .27; a = this.on(282, 2.6); return [a[0] + (905 - a[0]) * p, a[1] + (583 - a[1]) * p * p - 30 * p * (1 - p), 5]; }
        a = path(t, [[2.87, 905, 583], [3.3, 1060, 614, "r"]]); return [a[0], a[1], 5];
      },
      pose: function (t, u) {
        var a = this.tilt(t), s = Math.sin(a * Math.PI / 180) * 178, hop = function (w) { var p = (t - w) / .32; return p > 0 && p < 1 ? -44 * p * (1 - p) * u : 0; };
        return { plank: "rotate(" + a + "deg)", fa: "translateY(" + hop(2.92) + "px) scaleY(" + (1 + s / 380) + ")", fb: "translateY(" + hop(3.01) + "px) scaleY(" + (1 - s / 348) + ")" };
      } }
  };
  Object.keys(M).forEach(function (k) { var m = M[k], t = 0; while (m.ball(t)[0] < 0) t += .01; m.t0 = t; t = m.end; while (m.ball(t)[0] > 1000) t -= .01; m.t1 = t; });
  var RESET = 4.3, LOOP = 5.2;

  function Ball(el) { this.el = el; this.img = $("img", el); this.sm = $("i", el); this.roll = 0; this.x = null; }
  Ball.prototype.put = function (x, y, z, w, show, col, sh) {
    var r = w / 2; if (this.x !== null && show) this.roll += (x - this.x) / r; this.x = x;
    if (this.col !== col) { this.col = col; this.img.src = IMG + col + ".webp"; }
    if (this.el.hidden === show) this.el.hidden = !show;
    if (!show) return;
    this.el.style.zIndex = z; this.el.style.setProperty("--sh", (sh || 0).toFixed(2)); this.el.style.transform = "translate(" + (x - r).toFixed(2) + "px," + (y - r).toFixed(2) + "px)"; this.sm.style.transform = "rotate(" + this.roll.toFixed(3) + "rad)";
  };
  function apply(parts, pose) { for (var n in pose) if (parts[n]) parts[n].style.transform = pose[n]; }
  function partsOf(el) { var o = {}; $$("[data-p]", el).forEach(function (i) { o[i.dataset.p] = i; }); return o; }

  /* ---------- one loop; scenes that cannot be seen do no work ---------- */
  var scenes = [], raf = 0, last = 0, off = false;
  function tick(now) {
    raf = 0; var dt = Math.min(.05, (now - last) / 1000); last = now; var busy = false;
    scenes.forEach(function (s) { if (s.on) { busy = true; s.step(dt); } });
    if (busy && !off && !document.hidden) raf = requestAnimationFrame(tick);
  }
  function wake() { if (!raf && !off && !reduce && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function scene(el, s) {
    scenes.push(s); s.el = el; s.size && s.size(); if (s.size) new ResizeObserver(function () { s.size(); if (reduce || off || !s.on) s.still && s.still(); }).observe(el);
    if (reduce) { s.still && s.still(); return s; }
    s.still && s.still();
    new IntersectionObserver(function (e) { var on = e[e.length - 1].isIntersecting; if (on === s.on) return; s.on = on; if (!on && s.reset) s.reset(); wake(); }, { rootMargin: "40px" }).observe(el);
    return s;
  }
  document.addEventListener("visibilitychange", wake);
  $$(".mpause").forEach(function (b) { b.addEventListener("click", function () {
    off = !off; root.classList.toggle("scenes-off", off);
    $$(".mpause").forEach(function (x) { x.setAttribute("aria-label", off ? "Play the moving scenes" : "Pause the moving scenes"); }); wake();
  }); });

  window.CLW = { scene: scene, wake: wake, reduce: reduce, off: function () { return off; }, play: function () { var b = $(".mpause"); if (off && b) b.click(); } };

  /* ---------- cards: one machine each; the ball is handed to the next card ---------- */
  var machs = $$(".mach").map(function (el) {
    var m = M[el.dataset.mach], parts = partsOf(el), first = $(".cb", el), two = first.cloneNode(true), art = el.closest(".fc-art"), card = el.closest(".fcard"), u = 1, c = 0;
    el.appendChild(two); var balls = [new Ball(first), new Ball(two)], runs = [], clock = 0, turn = 0;
    var s = { size: function () { u = el.clientWidth / 1000; },
      still: function () { if (runs.length) return; draw([{ t: reduce ? m.still : 0, col: COL[0], b: 0 }]); if (!reduce) balls[0].el.hidden = true; },
      seenPart: function () { var r = art.getBoundingClientRect(), n = card && card.nextElementSibling, lim = n ? Math.min(innerHeight, n.getBoundingClientRect().top) : innerHeight; return clamp((Math.min(r.bottom, lim) - Math.max(r.top, 0)) / r.height, 0, 1); },
      start: function (col, wait) { if (runs.length > 1) return; runs.push({ t: -(wait || 0), col: col, b: runs.length && runs[0].b === 0 ? 1 : 0 }); },
      idle: function () { return !runs.length; },
      step: function (dt) {
        if ((c++ & 7) === 0) s.vis = s.seenPart();
        if (s.vis <= .02) return;
        runs.forEach(function (r) {
          r.t += dt;
          if (!r.gone && r.t > m.end) { r.gone = true; var n = machs[machs.indexOf(s) + 1]; if (n && n.on && n.seenPart() >= .25 && n.idle()) n.start(r.col, .25); }
        });
        runs = runs.filter(function (r) { return r.t < LOOP; });
        if (!runs.length && s.vis > (innerWidth <= 900 ? .45 : .3)) { s.start(COL[turn++ % 4], .3); }
        draw(runs);
      },
      reset: function () { runs = []; balls.forEach(function (b) { b.el.hidden = true; b.x = null; }); apply(parts, m.pose(0, u)); } };
    function draw(rs) {
      var lead = rs.filter(function (r) { return r.t < RESET; })[0]; apply(parts, m.pose(lead ? Math.max(0, lead.t) : 0, u));
      balls.forEach(function (b, i) { var r = rs.filter(function (x) { return x.b === i; })[0]; if (!r) { if (!b.el.hidden) b.el.hidden = true; b.x = null; return; } var p = m.ball(r.t); b.put(p[0] * u, p[1] * u, p[2] || 3, 76 * u, r.t > 0 && r.t < m.end && p[3] !== false, r.col, p[4]); });
    }
    if (!reduce) el.addEventListener("click", function () { var r = runs[runs.length - 1]; s.start(COL[turn++ % 4], r ? Math.max(0, 3.6 - r.t) : 0); wake(); });
    return scene(art, s);
  });

  /* ---------- the joined scene: the same four machines, one long run ---------- */
  var OFF = [0, 420, 745, 1000], ORDER = ["ask", "keep", "bridge", "relay"], TOP = 70;
  $$("[data-joined]").forEach(function (el) {
    var jm = $$(".jm", el).map(partsOf), cups = $$(".cup", el), balls = $$(":scope > .cb", el).map(function (b) { return new Ball(b); }), runs = [], u = 1, n = 0, pan = 0, box = el.parentNode, next = 0;
    var starts = [], T = 0; ORDER.forEach(function (k, i) { var m = M[k], a = i ? m.t0 : 0; starts.push(T - a); T += m.t1 - a; }); var FADE = 1.3, END = T + FADE + .5;
    /* off the last rail, through the opening of the cup, one small bounce, a short rock, then it rests and fades */
    function into(q) {
      var p;
      if (q < .38) { p = q / .38; return [4000 + 160 * p, 1602 + 26 * p + 182 * p * p, p * p * p]; }
      if (q < .62) { p = (q - .38) / .24; return [4160 + 14 * p, 1810 - 92 * p * (1 - p), 1 - 2.4 * p * (1 - p)]; }
      p = q - .62; return [4167 + 7 * Math.exp(-6 * p) * Math.cos(9 * p), 1810, 1];
    }
    function cupDip(t) { var q = t - T - .38; return q > 0 && q < .7 ? Math.exp(-7 * q) * Math.sin(17 * q) : 0; }
    function at(t) {
      for (var i = 3; i > 0 && t < starts[i] + M[ORDER[i]].t0; i--);
      if (t >= T) { var q = t - T, p = into(q); return [p[0], p[1], 5, true, p[2], q < FADE ? 1 : 1 - E.io(clamp((q - FADE) / .5, 0, 1))]; }
      var b = M[ORDER[i]].ball(t - starts[i]); return [b[0] + i * 1000, b[1] + OFF[i], b[2], b[3] !== false, b[4]];
    }
    function draw() {
      ORDER.forEach(function (k, i) {
        var lead = runs.filter(function (r) { var l = r.t - starts[i]; return l > 0 && l < RESET; })[0];
        apply(jm[i], M[k].pose(lead ? lead.t - starts[i] : 0, u));
      });
      balls.forEach(function (b, i) { var r = runs.filter(function (x) { return x.b === i; })[0]; if (!r) { if (!b.el.hidden) b.el.hidden = true; b.x = null; return; } var p = at(r.t); b.put(p[0] * u, (p[1] - TOP) * u, p[2] || 3, 76 * u, r.t > 0 && r.t < END && p[3], r.col, p[4]); b.el.style.opacity = p[5] === undefined ? "" : p[5].toFixed(3); });
      var d = 0; runs.forEach(function (r) { d += cupDip(r.t); }); cups.forEach(function (c) { c.style.transform = d ? "scale(" + (1 + .025 * d).toFixed(4) + "," + (1 - .05 * d).toFixed(4) + ")" : ""; });
    }
    function narrow() { return el.clientWidth > box.clientWidth + 4; }
    var s = { size: function () { u = el.clientWidth / 4330; if (!narrow()) { pan = 0; el.style.transform = ""; } },
      still: function () { if (!reduce) { draw(); return; } runs = [0, 1, 2, 3].map(function (i) { return { t: starts[i] + M[ORDER[i]].still, col: COL[i], b: i }; }); jm.forEach(function (p, i) { apply(p, M[ORDER[i]].pose(M[ORDER[i]].still, u)); }); balls.forEach(function (b, i) { var p = at(runs[i].t); b.put(p[0] * u, (p[1] - TOP) * u, p[2] || 3, 76 * u, true, COL[i]); }); if (narrow()) el.style.transform = "translateX(" + (box.clientWidth / 2 - 2000 * u) + "px)"; },
      step: function (dt) {
        dt *= 1.12; next -= dt; var nar = narrow();
        runs.forEach(function (r) { r.t += dt; }); runs = runs.filter(function (r) { return r.t < END + .4; });
        if (next <= 0 && runs.length < (nar ? 1 : 4)) { var free = 0; while (runs.some(function (r) { return r.b === free; })) free++; runs.push({ t: 0, col: COL[n++ % 4], b: free }); next = 4; }
        draw();
        if (nar) { var W = box.clientWidth, x = runs[0] ? at(runs[0].t)[0] * u : 0, to = clamp(W * .46 - x, W - el.clientWidth, 0); pan += (to - pan) * Math.min(1, dt * (runs[0] && runs[0].t < .8 ? 5 : 3)); el.style.transform = "translateX(" + pan.toFixed(1) + "px)"; }
      } };
    scene(el, s);
  });

  /* ---------- characters ---------- */
  var bots = [], FORMS = {}, NAMES = ["bun", "pick", "bean", "crown", "leaf", "caret"];
  var LOOKS = [["bun", "learn"], ["pick", "connect"], ["bean", "teal"], ["crown", "build"], ["leaf", "innovate"], ["caret", "scan"]];
  var D = {
    bun: ["M100 22C150 22 180 62 180 112L180 150C180 168 170 178 152 178L48 178C30 178 20 168 20 150L20 112C20 62 50 22 100 22Z", 100, 92],
    pick: ["M100 28C130 28 150 30 166 34C186 40 192 58 184 78C172 110 146 146 122 172C110 186 90 186 78 172C54 146 28 110 16 78C8 58 14 40 34 34C50 30 70 28 100 28Z", 100, 82],
    bean: ["M100 62C118 62 126 34 152 34C180 34 194 62 192 96C190 140 152 170 100 170C48 170 10 140 8 96C6 62 20 34 48 34C74 34 82 62 100 62Z", 100, 106],
    crown: ["M100 20C124 20 138 38 138 58C158 46 188 60 188 92C188 110 184 124 180 148C177 168 166 178 148 178L52 178C34 178 23 168 20 148C16 124 12 110 12 92C12 60 42 46 62 58C62 38 76 20 100 20Z", 100, 106],
    leaf: ["M100 26L160 26C172 26 178 32 178 44L178 100C178 146 146 178 100 178L40 178C28 178 22 172 22 160L22 100C22 56 56 26 100 26Z", 104, 94],
    caret: ["M100 24C112 24 122 29 132 40L184 102C198 120 196 142 180 154C164 166 146 162 132 148L112 128C105 121 95 121 88 128L68 148C54 162 36 166 20 154C4 142 2 120 16 102L68 40C78 29 88 24 100 24Z", 100, 82]
  };
  function sample(n) {
    if (FORMS[n]) return FORMS[n];
    var p = document.createElementNS("http://www.w3.org/2000/svg", "path"), L, a = []; p.setAttribute("d", D[n][0]); L = p.getTotalLength();
    for (var i = 0; i < 96; i++) { var q = p.getPointAtLength(L * i / 96); a.push([q.x, q.y]); } return (FORMS[n] = a);
  }
  /* what jumps and rolls: the 3D picture when it is there, else the flat one */
  function puppet(b) { return $(b.classList.contains("is3") ? ".a3" : "svg", b); }
  function blink(b) { b.classList.add("blink"); setTimeout(function () { b.classList.remove("blink"); }, 130); }
  function morph(b, form, col) {
    var from = b.dataset.form, bd = $(".bd", b), ey = $(".ey", b), f = D[from], g = D[form]; if (col) b.style.setProperty("--b", "var(--c-" + col + ")");
    if (from === form) return; b.dataset.form = form;
    var end = function () { bd.setAttribute("d", g[0]); ey.setAttribute("transform", "translate(" + g[1] + " " + g[2] + ")"); };
    if (reduce) { end(); return; }
    var A = sample(from), B = sample(form), t0 = performance.now(), id = b._m = (b._m || 0) + 1, winked = false;
    b.animate([{ scale: 1 }, { scale: .94 }, { scale: 1 }], { duration: 620, easing: "ease-in-out" });
    (function go(now) {
      if (b._m !== id) return; var p = clamp((now - t0) / 620, 0, 1), k = E.io(p), d = "";
      if (p >= .42 && !winked) { winked = true; blink(b); }
      if (p >= 1) { end(); return; }
      for (var i = 0; i < 96; i++) d += (i ? "L" : "M") + (A[i][0] + (B[i][0] - A[i][0]) * k).toFixed(1) + " " + (A[i][1] + (B[i][1] - A[i][1]) * k).toFixed(1);
      bd.setAttribute("d", d + "Z"); ey.setAttribute("transform", "translate(" + (f[1] + (g[1] - f[1]) * k).toFixed(1) + " " + (f[2] + (g[2] - f[2]) * k).toFixed(1) + ")");
      requestAnimationFrame(go);
    })(t0);
  }
  function eyes(b, x, y) { b.style.setProperty("--ex", x.toFixed(1) + "px"); b.style.setProperty("--ey", y.toFixed(1) + "px"); }
  function look(b, x, y, hold) {
    var r = b.getBoundingClientRect(), dx = x - r.left - r.width / 2, dy = y - r.top - r.height * .46, d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 140) * 9;
    if (hold) b._hold = performance.now() + hold; eyes(b, dx / d * m, dy / d * m * .85);
  }
  bots = $$(".bot"); var live = new Set(), moved = -1e4, cx = 0, cy = 0;
  /* a full roll of the eyes; stops the moment the cursor moves */
  function roll(b) {
    if (b._roll) return; b._roll = true; var t0 = performance.now(), dir = Math.random() < .5 ? -1 : 1, from = Math.random() * 6.28;
    (function go(now) {
      var p = clamp((now - t0) / 1500, 0, 1), k = Math.min(1, p * 6, (1 - p) * 6), a = from + dir * E.io(p) * 6.283;
      if (now - moved < 900 || p >= 1) { b._roll = false; b._hold = 0; if (p >= 1) eyes(b, 0, 0); else look(b, cx, cy); return; }
      b._hold = now + 120; eyes(b, Math.cos(a) * 9.5 * k, Math.sin(a) * 8 * k); requestAnimationFrame(go);
    })(t0);
  }
  if (bots.length && !reduce) {
    var bio = new IntersectionObserver(function (es) { es.forEach(function (e) { e.isIntersecting ? live.add(e.target) : live.delete(e.target); }); }, { rootMargin: "60px" });
    bots.forEach(function (b) { bio.observe(b); (function nap() { setTimeout(function () { if (live.has(b) && !document.hidden && !b.classList.contains("sleep")) blink(b); nap(); }, 3800 + Math.random() * 2700); })();
      (function spin(first) { setTimeout(function () { if (live.has(b) && !document.hidden && !b.classList.contains("sleep") && performance.now() - moved > 1600) roll(b); spin(); }, first || 3000 + Math.random() * 3200); })(500 + Math.random() * 1600); });
    if (matchMedia("(hover: hover)").matches) {
      var px = 0, py = 0, wait = false;
      addEventListener("pointermove", function (e) { px = e.clientX; py = e.clientY; cx = px; cy = py; moved = performance.now(); if (wait) return; wait = true; requestAnimationFrame(function (now) { wait = false; live.forEach(function (b) { look(b, px, py); }); }); }, { passive: true });
    } else setInterval(function () { if (document.hidden) return; live.forEach(function (b) { if (Math.random() < .45 && (!b._hold || b._hold < performance.now())) { var a = Math.random() * 6.28; eyes(b, Math.cos(a) * 8, Math.sin(a) * 5); } }); }, 1600);
    $$(".bot[data-morph]").forEach(function (b, n) { var i = LOOKS.findIndex(function (l) { return l[0] === b.dataset.form; }); setTimeout(function () { setInterval(function () { if (document.hidden || off || !live.has(b)) return; i = (i + 1) % 6; morph(b, LOOKS[i][0], LOOKS[i][1]); }, 5000); }, n * 700); });
  }
  var MOODS = ["wow", "happy", "wink", "dizzy", "think"];
  function react(b, i) {
    var c = MOODS[i % 5], svg = puppet(b); MOODS.forEach(function (m) { b.classList.remove(m); }); b.classList.add(c); clearTimeout(b._r); b._r = setTimeout(function () { b.classList.remove(c); }, 900);
    if (!reduce) svg.animate(c === "think" ? [{ transform: "none" }, { transform: "rotate(8deg)", offset: .3 }, { transform: "rotate(8deg)", offset: .75 }, { transform: "none" }] : [{ transform: "none" }, { transform: "translateY(-18px) scale(.98,1.03)", easing: "cubic-bezier(.5,0,.9,.5)" }, { transform: "scale(1.04,.95)", offset: .7 }, { transform: "none" }], { duration: 700, easing: "cubic-bezier(.2,.7,.2,1)" });
  }
  var count = 0;
  $$(".botbtn").forEach(function (btn) {
    var n = 0, say = $("#say"), lines = btn.dataset.say.split("|");
    btn.addEventListener("click", function () {
      react($(".bot", btn), count++); say.textContent = lines[n++ % lines.length];
      !reduce && say.animate([{ opacity: 0, transform: "translateY(8px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)" });
    });
  });
  var bld = $("#builder");
  if (bld) { var bb = $(".bld-top .bot", bld); bld.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return; $$("button", b.parentNode).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    if (b.dataset.form) morph(bb, b.dataset.form); else $$(".bot", bld).forEach(function (q) { q.style.setProperty("--b", "var(--c-" + b.dataset.col + ")"); });
  }); }
  /* the friend in front of the count watches the digit that flips */
  var cb = $(".count-bot .bot");
  if (cb && !reduce) document.addEventListener("flipped", function (e) { if (!cb.closest(".count").contains(e.target) || performance.now() - moved < 1600) return; var r = e.detail.getBoundingClientRect(); look(cb, r.left + r.width / 2, r.top, 700); });

  /* one friend rolls past the others every 14 s; its eyes stay level */
  if (!reduce) $$("[data-roll]").forEach(function (c) {
    var b = $(".bot", c), svg = $("svg", b), ey = $(".ey", b), f = D[b.dataset.form], t = 11, dir = 1, home = 0;
    scene(c, { step: function (dt) {
      t += dt; if (t < 14) return; var p = clamp((t - 14) / 2.6, 0, 1), k = E.io(p), far = c.clientWidth / 2 + 40, x = home + (dir > 0 ? k : -k) * far;
      var a = (dir > 0 ? k : -k) * 360; b.style.zIndex = 3; b.style.transform = "translate(" + x.toFixed(1) + "px," + (-Math.abs(Math.sin(k * Math.PI * 4)) * 12).toFixed(1) + "px)";
      [svg, puppet(b)].forEach(function (n) { n.style.animation = "none"; n.style.transformOrigin = "50% 50%"; n.style.transform = "rotate(" + a.toFixed(1) + "deg)"; }); ey.setAttribute("transform", "translate(" + f[1] + " " + f[2] + ") rotate(" + (-a).toFixed(1) + ")");
      if (p >= 1) { home = x; dir = -dir; t = 0; }
    } });
  });

  /* ---------- dominoes: the last one wakes somebody ---------- */
  $$("[data-dominoes]").forEach(function (el) {
    var S = $$(":scope > img", el), b = new Ball($(".cb", el)), bot = $(".bot", el), svg = $("svg", bot), t = 0, n = S.length, mood = "", hit = .95 + n * .095 + .1;
    function draw() {
      S.forEach(function (s, i) { var a = .95 + i * .095, r = 3.9 + (n - 1 - i) * .06; s.style.transform = "rotate(" + key(t, [[a, 0], [a + .3, 68, "fall"], [r, 68], [r + .45, 0, "settle"]]).toFixed(2) + "deg)"; });
      var x = key(t, [[0, -150], [.95, 34, "roll"], [1.5, 18, "out"], [4.3, 18], [5.6, -190, "io"]]); b.put(x, 109, 2, 42, t < 5.6, "orange");
      var m = t < hit ? "sleep" : t < hit + .7 ? "wow" : t < 5.4 ? "" : "sleep";
      if (m !== mood) { if (mood) bot.classList.remove(mood); if (m) bot.classList.add(m); mood = m;
        if (m === "wow") { puppet(bot).animate([{ transform: "none" }, { transform: "translateY(-26px) scale(.96,1.05)", easing: "cubic-bezier(.5,0,.9,.5)" }, { transform: "scale(1.06,.93)", offset: .75 }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.7,.2,1)" }); bot._hold = performance.now() + 3400; var free = function () { return performance.now() - moved > 1600; }; if (free()) eyes(bot, 0, 2); setTimeout(function () { if (free()) eyes(bot, -8, -6); }, 1300); } }
    }
    var s = { still: function () { if (!reduce) { t = 0; draw(); return; } S.forEach(function (x, i) { if (i < 3) x.style.transform = "rotate(" + [68, 66, 34][i] + "deg)"; }); b.put(18, 109, 2, 42, true, "orange"); bot.classList.remove("sleep"); },
      step: function (dt) { t += dt; if (t > 8) t = 0; draw(); }, reset: function () { t = 0; draw(); } };
    scene(el, s); var host = el.closest("a"); host && host.addEventListener("pointerenter", function () { if (t > 5.6) t = .3; });
  });

  /* ---------- closing hills: every pair of eyes follows the ball ---------- */
  $$("[data-hills]").forEach(function (el) {
    var hr = $(".hr", el), b = new Ball($(".cb", hr)), B = $$(".hb .bot", el), t = 2, c = 0, hopped = false;
    function at(p) { var w = hr.clientWidth, d = b.el.offsetWidth || 36, x = w * (1.03 - 1.08 * p); b.put(x, -d * .5 - 3, 3, d, p < 1, COL[c % 4]); return x; }
    scene(el, { still: function () { if (reduce) { b.el.hidden = false; at(.5); } }, step: function (dt) {
      t += dt; if (t > 7) { t = 0; c++; hopped = false; b.x = null; } var p = t / 5, x = at(Math.min(1, p)); if (p >= 1) return;
      var r = hr.getBoundingClientRect(), y = r.top + r.height / 2; if (performance.now() - moved > 1600) B.forEach(function (q) { if (!q._roll) look(q, r.left + x, y, 60); });
      var l = B[0] && B[0].getBoundingClientRect(); if (l && !hopped && r.left + x < l.left + l.width) { hopped = true; react(B[0], 0); }
    } });
  });

  /* ---------- stacked cards: cover, shifting tag, side pill, sliding bar ---------- */
  $$(".fstack").forEach(function (st) {
    var cards = $$(".fcard", st), n = cards.length, pill = $(".vpill", st), bar = $(".vpill i", st), marks = $$(".vpill button", st), jump = st.previousElementSibling, cur = -1, queued = false;
    if (!jump || !jump.classList.contains("jump")) jump = null;
    var jb = jump ? $$("button", jump) : [], thumb = jump && $(".seg-thumb", jump);
    function lock(i) { return 88 + 14 * i; }
    function upd() {
      queued = false; var H = innerHeight, wide = innerWidth > 900, tops = cards.map(function (c) { return c.getBoundingClientRect().top; }), box = st.getBoundingClientRect(), p = 0, a = 0;
      if (box.top > H * 1.5 || box.bottom < -H) { pill.classList.remove("on"); return; }
      cards.forEach(function (c, i) {
        if (tops[i] < (wide ? lock(i) + 130 : H * .62)) c.classList.add("seen");
        if (i) { var q = wide ? clamp((H * .86 - tops[i]) / (H * .86 - lock(i)), 0, 1) : tops[i] < H * .5 ? 1 : 0; p += q * q * (3 - 2 * q); if (q > .6) a = i; }
        c.classList.toggle("under", wide && i < n - 1 && tops[i + 1] < lock(i + 1) + 40);
      });
      if (reduce) p = a;
      var f = p - Math.floor(p); bar.style.transform = "translateY(" + (p * 24).toFixed(1) + "px) scaleY(" + (reduce ? 1 : 1 + .25 * Math.sin(f * Math.PI)).toFixed(3) + ")";
      pill.classList.toggle("on", wide && tops[0] <= lock(0) + 24 && box.bottom > H * .55);
      if (a !== cur) {
        cur = a; var cs = getComputedStyle(cards[a]); pill.style.setProperty("--vc", cards[a].classList.contains("t-build") ? "var(--build-text)" : cs.getPropertyValue("--c"));
        marks.forEach(function (m, i) { i === a ? m.setAttribute("aria-current", "true") : m.removeAttribute("aria-current"); }); slide();
      }
    }
    function slide() { if (!jump) return; jb.forEach(function (b, i) { b.classList.toggle("on", i === cur); }); var b = jb[Math.max(0, cur)]; thumb.style.setProperty("--tx", b.offsetLeft + "px"); thumb.style.setProperty("--tw", b.offsetWidth + "px"); if (jump.scrollWidth > jump.clientWidth) jump.scrollTo({ left: b.offsetLeft - (jump.clientWidth - b.offsetWidth) / 2, behavior: "smooth" }); }
    function go(i) {
      var y = scrollY + (innerWidth > 900 ? st.getBoundingClientRect().top + i * (cards[0].offsetHeight + 32) - lock(i) : cards[i].getBoundingClientRect().top - 84);
      scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    }
    marks.forEach(function (m, i) { m.addEventListener("click", function () { go(i); }); }); jb.forEach(function (b, i) { b.addEventListener("click", function () { go(i); }); });
    addEventListener("scroll", function () { if (!queued) { queued = true; requestAnimationFrame(upd); } }, { passive: true }); addEventListener("resize", function () { upd(); slide(); });
    if (document.fonts) document.fonts.ready.then(slide); upd();
  });

  /* ---------- small things ---------- */
  $$(".stacks.fans li").forEach(function (li) { li.addEventListener("click", function () { var on = li.classList.contains("tap"); $$(".stacks.fans li.tap").forEach(function (x) { x.classList.remove("tap"); }); li.classList.toggle("tap", !on); }); });
  $$(".shr").forEach(function (u) { var out = u.nextElementSibling; u.addEventListener("click", function (e) {
    var b = e.target.closest("[role=switch]"); if (!b) return; b.setAttribute("aria-checked", String(b.getAttribute("aria-checked") !== "true"));
    if (!out) return;     var n = $$('[aria-checked="true"]', u).length; out.innerHTML = n ? "<b>" + n + (n === 1 ? " project" : " projects") + "</b> shared with 1 recruiter" : "<b>Nothing</b> is shared";
  }); });
})();
