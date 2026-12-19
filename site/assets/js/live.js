/* Live demos: each window plays a short loop with its own pointer, and hands over the moment a visitor picks something up.
   Items (.di) live in drop areas (.dz). Lifting one leaves a gap behind; the copy follows the pointer and the rows make room. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, EASE = "cubic-bezier(.2,.7,.2,1)";
  var io = function (v) { return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
  var STOP = {};

  /* ---------- a player: runs a loop only while the demo is on screen, stops for good when somebody takes over */
  function player(root, loop, reset) {
    var P = { on: false, off: reduce, seen: false, run: 0 }, btn = $(".lv-p", root), cur = $(".cur", root), cx = 0, cy = 0;
    var live = function (id) { if (id !== P.run) throw STOP; };
    P.api = function (id) {
      var A = {
        wait: function (ms) { return new Promise(function (ok, no) { setTimeout(function () { id === P.run ? ok() : no(STOP); }, ms); }); },
        /* f(t 0..1, dt) is called each frame */
        tween: function (ms, f) { return new Promise(function (ok, no) { var a, last; requestAnimationFrame(function go(n) { if (id !== P.run) return no(STOP); if (a === undefined) { a = last = n; } var t = Math.min(1, (n - a) / ms); f(t, Math.min(50, n - last)); last = n; t < 1 ? requestAnimationFrame(go) : ok(); }); }); },
        at: function (x, y) { cx = x; cy = y; if (cur) cur.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px)"; },
        show: function (v) { if (cur) cur.classList.toggle("vis", v); }, press: function (v) { if (cur) cur.classList.toggle("dn", v); },
        move: function (x, y, ms) { var x0 = cx, y0 = cy, bend = Math.min(40, Math.hypot(x - x0, y - y0) * .14); return A.tween(ms, function (t) { var e = io(t); A.at(x0 + (x - x0) * e + Math.sin(e * Math.PI) * bend, y0 + (y - y0) * e); }); },
        mid: function (el, fx, fy) { var r = el.getBoundingClientRect(), o = root.getBoundingClientRect(); return [r.left - o.left + r.width * (fx === undefined ? .5 : fx), r.top - o.top + r.height * (fy === undefined ? .5 : fy)]; }
      };
      return A;
    };
    P.start = function () {
      if (P.on || P.off || !P.seen) return; P.on = true; var id = ++P.run, A = P.api(id), o = root.getBoundingClientRect(); A.at(o.width * .8, o.height * .9);
      (function again() { loop(A).then(function () { live(id); again(); }).catch(function (e) { if (e !== STOP) throw e; }); })();
    };
    P.halt = function (clean) { if (!P.on) return; P.on = false; P.run++; if (cur) cur.classList.remove("vis", "dn"); still(); if (clean) reset(); };
    var still = function () { $$(".lw", root).forEach(function (w) { w.getAnimations().forEach(function (x) { if (!(x instanceof CSSTransition)) x.cancel(); }); }); };
    P.take = function () { var was = P.on; P.off = true; P.halt(false); root.classList.add("mine"); still(); lab(); return was; };
    var lab = function () { if (btn) { btn.classList.toggle("off", P.off); btn.setAttribute("aria-label", P.off ? "Play this demo" : "Pause this demo"); } };
    if (btn) { btn.hidden = reduce; btn.addEventListener("click", function () { if (P.off) { P.off = false; root.classList.remove("mine"); reset(); P.seen = true; P.start(); } else (P.mine || P.take)(); lab(); }); }
    new IntersectionObserver(function (es) { es.forEach(function (e) { P.seen = e.isIntersecting; if (P.seen) P.start(); else P.halt(true); }); }, { threshold: .45 }).observe(root);
    document.addEventListener("visibilitychange", function () { if (document.hidden) P.halt(true); else P.start(); });
    return P;
  }

  /* ---------- pick up and drop */
  $$(".lv[data-plan]").forEach(function (root) {
    var kind = root.dataset.lv, items = $$(".di", root), zones = $$(".dz", root), say = $(".sr", root), F = $$("[data-f]", root);
    var home = zones.map(function (z) { return [z, [].slice.call(z.children)]; }), lift = null, P;
    var byI = function (i) { return items.filter(function (d) { return d.dataset.i === i; })[0]; }, byZ = function (z) { return zones.filter(function (q) { return q.dataset.z === z; })[0]; };
    var kids = function (z, but) { return [].slice.call(z.children).filter(function (c) { return c !== but; }); };
    var room = function (z, it) { return !it.contains(z) && (!z.dataset.max || kids(z, it).length < +z.dataset.max || z.dataset.max === "1"); };

    /* smooth reflow: measure, change, then play every box from where it was */
    function flow(fn, skip) {
      var O = root.getBoundingClientRect(), box = function (e) { var r = e.getBoundingClientRect(); return { x: r.left - O.left, y: r.top - O.top, w: r.width, h: r.height }; };
      var a = F.map(box); F.forEach(function (e) { (e._an || []).forEach(function (x) { x.cancel(); }); e._an = []; }); fn(); if (reduce) return; var b = F.map(box);
      F.forEach(function (e, i) {
        if (e === skip) return; var up = e.parentNode.closest("[data-f]"), j = up ? F.indexOf(up) : -1, dx = a[i].x - b[i].x - (j < 0 ? 0 : a[j].x - b[j].x), dy = a[i].y - b[i].y - (j < 0 ? 0 : a[j].y - b[j].y), o = { duration: 360, easing: EASE };
        if (Math.abs(dx) + Math.abs(dy) > .5) e._an.push(e.animate([{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "none" }], o));
        if (Math.abs(a[i].h - b[i].h) > 1 && e.matches(".gp,.bin,.bcol")) e._an.push(e.animate([{ height: a[i].h + "px" }, { height: b[i].h + "px" }], o));
      });
    }
    function put(it, z, n) {
      var list = kids(z, it), ref = list[n] || null; if (it.parentNode === z && (ref ? it.nextElementSibling === ref : !it.nextElementSibling)) return;
      flow(function () {
        if (z.dataset.max === "1" && list.length) { var back = home.filter(function (h) { return h[1].indexOf(list[0]) > -1; })[0][0]; back.appendChild(list[0]); list[0].dataset.in = back.dataset.z; ref = null; }
        z.insertBefore(it, ref); it.dataset.in = z.dataset.z;
      }, it);
      if (lift) { lift.el.dataset.in = z.dataset.z; lift.el.classList.toggle("tight", !!z.closest(".bin")); }
      zones.forEach(function (q) { q.classList.toggle("over", q === z); });
    }
    function grab(it) {
      var r = it.getBoundingClientRect(), o = root.getBoundingClientRect(), el = it.cloneNode(true);
      el.classList.add("up"); el.removeAttribute("data-f"); el.style.width = r.width + "px"; el.style.height = r.height + "px"; el.setAttribute("aria-hidden", "true"); $$("button", el).forEach(function (b) { b.tabIndex = -1; });
      root.appendChild(el); it.classList.add("gone"); root.classList.add("busy");
      lift = { it: it, el: el, x: r.left - o.left, y: r.top - o.top, r: 0, w: r.width, h: r.height, from: it.parentNode, n: [].indexOf.call(it.parentNode.children, it) }; paint(); return lift;
    }
    function paint() { lift.el.style.transform = "translate(" + lift.x.toFixed(1) + "px," + lift.y.toFixed(1) + "px) rotate(" + lift.r.toFixed(2) + "deg) scale(1.035)"; }
    function size() { var r = lift.it.getBoundingClientRect(); lift.w = r.width; lift.h = r.height; lift.el.style.width = r.width + "px"; lift.el.style.height = r.height + "px"; }
    /* follow a wished position with a little weight, and lean into the movement */
    function follow(x, y, dt, snap) { var k = 1 - Math.pow(snap ? .0000001 : .00001, dt / 260), vx = (x - lift.x) * k; lift.x += vx; lift.y += (y - lift.y) * k; lift.r += (Math.max(-5, Math.min(5, vx * .7)) - 2.2 - lift.r) * .16; paint(); }
    function hit(px, py) {
      var best = null, o = root.getBoundingClientRect();
      zones.forEach(function (z) { var r = z.getBoundingClientRect(), pad = 14; if (!room(z, lift.it) || px < r.left - o.left - pad || px > r.right - o.left + pad || py < r.top - o.top - pad || py > r.bottom - o.top + pad) return; var a = r.width * r.height; if (!best || best.z.contains(z) || (!z.contains(best.z) && a < best.a)) best = { z: z, a: a }; });
      if (!best) return; var list = kids(best.z, lift.it), grid = best.z.matches(".pins,.seats,.tray"), n = list.length;
      for (var i = 0; i < list.length; i++) { var q = list[i].getBoundingClientRect(), mx = q.left - o.left + q.width / 2, my = q.top - o.top + q.height / 2; if (grid ? (py < my - q.height / 2 || (py < my + q.height / 2 && px < mx)) : py < my) { n = i; break; } }
      if (best.z.matches(".root") && n === 0) n = 1;
      put(lift.it, best.z, n); size();
    }
    function drop() {
      var L = lift; if (!L) return Promise.resolve(); var r = L.it.getBoundingClientRect(), o = root.getBoundingClientRect(), x = r.left - o.left, y = r.top - o.top, t0 = L.el.style.transform;
      lift = null; zones.forEach(function (q) { q.classList.remove("over"); });
      var end = function () { L.el.remove(); L.it.classList.remove("gone"); root.classList.remove("busy"); tell(L.it, L.from); };
      if (reduce) { end(); return Promise.resolve(); }
      L.el.style.width = r.width + "px"; L.el.style.height = r.height + "px"; L.el.classList.add("set");
      return L.el.animate([{ transform: t0 }, { transform: "translate(" + x + "px," + y + "px)" }], { duration: 300, easing: "cubic-bezier(.3,1.25,.5,1)", fill: "forwards" }).finished.then(end, end);
    }
    function reset() { if (lift) { lift.el.remove(); lift.it.classList.remove("gone"); lift = null; } root.classList.remove("busy"); F.forEach(function (e) { (e._an || []).forEach(function (x) { x.cancel(); }); }); home.forEach(function (h) { h[1].forEach(function (c) { h[0].appendChild(c); if (c.matches(".di")) c.dataset.in = h[0].dataset.z; }); h[0].classList.remove("over"); }); tell(null); }

    /* what the window says back */
    var sayT, re = $(".ak-re", root);
    function reply(b) {
      var p = $(".ak-say", root), A = re._a; if (!A) return; $$("button", re).forEach(function (x) { x.classList.toggle("on", x === b); x.disabled = true; }); p.textContent = A[+b.dataset.r * 2 + 1]; p._q = null;
      if (!reduce) p.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 360, easing: EASE }); if (!P.on) say.textContent = p.textContent;
    }
    function offer(f) { re._a = f && f.dataset.re.split("|"); re.classList.toggle("vis", !!f); $$("button", re).forEach(function (x, i) { x.classList.remove("on"); x.disabled = !f; if (f) x.textContent = re._a[i * 2]; }); }
    if (re) re.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { mine(); reply(b); } });
    function tell(it, from) {
      var inn = function (z) { return kids(byZ(z)); }, moved = it && it.parentNode !== from;
      if (moved && !P.on) say.textContent = it.dataset.n + " moved to " + it.parentNode.getAttribute("aria-label") + ".";
      if (kind === "nest") { var c = $("[data-count]", root), n = 2 + $$(".gp .gp .gl", root).length; if (c.textContent !== String(n)) { c.textContent = n; if (!reduce && it) c.animate([{ transform: "scale(1.6)" }, { transform: "none" }], { duration: 420, easing: EASE }); } }
      if (kind === "team") { var t = $(".tm-t", root), k = inn("team").length; t.textContent = (t.dataset.words || "Three seats open|Two seats open|One seat open|Table’s full. Off you go.").split("|")[k]; root.classList.toggle("full", k === 3); }
      if (kind === "ask") {
        var p = $(".ak-say", root), f = inn("read")[0], q = f ? f.dataset.say : "Drop something here. I will look, then ask."; if (p._q === q) return; p._q = q; clearTimeout(sayT); offer(null); root.classList.toggle("fed", !!f);
        if (!f || reduce) { p.textContent = q; p.classList.remove("think"); if (f) offer(f); } else { p.textContent = "Reading"; p.classList.add("think"); sayT = setTimeout(function () { p.classList.remove("think"); p.textContent = q; p.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 360, easing: EASE }); offer(f); if (!P.on) say.textContent = q; }, 850); }
      }
      if (kind === "sort") {
        var put1 = items.filter(function (d) { return d.parentNode.dataset.z !== "tray"; }), ok = put1.filter(function (d) { return d.dataset.ok === d.parentNode.dataset.z; }); $(".mt", root).style.setProperty("--m", ok.length / items.length);
        items.forEach(function (d) { var z = d.parentNode.dataset.z; d.classList.toggle("ok", z === d.dataset.ok); d.classList.toggle("no", z !== "tray" && z !== d.dataset.ok); });
        $(".mt-t", root).textContent = !it || !put1.length ? "Where would you put each clip?" : it.parentNode.dataset.z === "tray" ? "Not sure yet? Come back to it." : it.matches(".no") ? "Listen again. What made you choose " + it.parentNode.getAttribute("aria-label").toLowerCase() + "?" : ok.length === items.length ? "All sorted. Now try to fool it." : "Good ear. " + ok.length + " of " + items.length + " examples ready.";
      }
    }

    /* the loop */
    var plan = root.dataset.plan.split(",").map(function (s) { var a = s.split(">"); return { i: a[0], z: a[1] }; });
    function loop(A) {
      var q = A.wait(700).then(function () { A.show(true); });
      plan.forEach(function (s) {
        q = q.then(function () { var b = A.mid(byI(s.i), .42, .62); return A.move(b[0], b[1], 820); }).then(function () { return A.wait(140); }).then(function () {
          var it = byI(s.i), z = byZ(s.z), c = A.mid(it, .42, .62); A.press(true); grab(it); var gx = (c[0] - lift.x) / lift.w, gy = (c[1] - lift.y) / lift.h, x0 = lift.x, y0 = lift.y, tx, ty, moved = false;
          var goal = function () { var o = root.getBoundingClientRect(), r = (moved ? it : z).getBoundingClientRect(); return [r.left - o.left, moved ? r.top - o.top : Math.min(r.bottom, o.bottom - 30) - o.top - 10]; };
          return A.tween(1250, function (t, dt) { var g = goal(), e = io(t); if (tx === undefined) { tx = g[0]; ty = g[1]; } tx += (g[0] - tx) * Math.min(1, dt / 90); ty += (g[1] - ty) * Math.min(1, dt / 90); if (!moved && t > .46) { moved = true; put(it, z, 99); size(); } follow(x0 + (tx - x0) * e, y0 + (ty - y0) * e - Math.sin(e * Math.PI) * 10, dt, true); A.at(lift.x + lift.w * gx, lift.y + lift.h * gy); })
            .then(function () { A.press(false); return drop(); });
        }).then(function () { return A.wait(kind === "ask" ? 2700 : 620); });
        if (kind === "ask") q = q.then(function () { var b = $$("button", re)[plan.indexOf(s) % 2], m = A.mid(b, .6, .7); return A.move(m[0], m[1], 620).then(function () { A.press(true); return A.wait(130); }).then(function () { A.press(false); reply(b); return A.wait(2900); }); });
      });
      return q.then(function () { var o = root.getBoundingClientRect(); return A.move(o.width * .86, o.height * .88, 800); }).then(function () { A.show(false); return A.wait(kind === "ask" ? 400 : 2200); }).then(function () {
        var w = $(".lw", root); if (!lift) w.animate([{ opacity: 1 }, { opacity: .0 }], { duration: 260, fill: "forwards" }); return A.wait(280).then(function () { reset(); w.getAnimations().forEach(function (x) { x.cancel(); }); w.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420 }); });
      });
    }
    P = player(root, loop, reset); items.forEach(function (d) { d.dataset.in = d.parentNode.dataset.z; });

    /* anyone pressing in the window takes over at once; whatever the loop was carrying is set down where it was heading */
    function mine() { if (P.off) return; P.take(); if (lift) { var L = lift; lift = null; L.el.remove(); L.it.classList.remove("gone"); root.classList.remove("busy"); zones.forEach(function (q) { q.classList.remove("over"); }); tell(L.it, L.from); } }
    P.mine = mine; root.addEventListener("focusin", function (e) { if (!e.target.closest(".lv-p") && e.target.matches(":focus-visible")) mine(); });
    root.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse" && !e.button && !e.target.closest(".lv-p")) mine(); }, true);
    /* by hand: mouse picks up anywhere on the item, touch uses the grip so the page still scrolls; tap, Enter or Space sends it to the next place */
    items.forEach(function (it) {
      var b = $("button", it), dn = null, dragged = false;
      it.addEventListener("pointerdown", function (e) {
        dragged = false; if (e.button || lift && !P.on) return; e.stopPropagation(); if (e.pointerType !== "mouse" && !e.target.closest(".gr")) return;
        mine();
        dragged = false; dn = { x: e.clientX, y: e.clientY, id: e.pointerId }; if (e.pointerType !== "mouse") e.preventDefault();
        var mv = function (e) {
          if (e.pointerId !== dn.id) return; var o = root.getBoundingClientRect();
          if (!lift) { if (Math.hypot(e.clientX - dn.x, e.clientY - dn.y) < 4) return; dragged = true; var r = it.getBoundingClientRect(); dn.gx = (dn.x - r.left) / r.width; dn.gy = (dn.y - r.top) / r.height; grab(it); dn.tick = performance.now(); (function go(n) { if (!lift || !dn) return; follow(dn.mx - lift.w * dn.gx, dn.my - lift.h * dn.gy, Math.min(50, Math.max(1, n - dn.tick)), true); dn.tick = n; requestAnimationFrame(go); })(dn.tick); }
          dn.mx = e.clientX - o.left; dn.my = e.clientY - o.top; hit(dn.mx, dn.my);
        };
        dn.mx = e.clientX - root.getBoundingClientRect().left; dn.my = e.clientY - root.getBoundingClientRect().top;
        var up = function (e) { if (e.pointerId !== dn.id) return; removeEventListener("pointermove", mv); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); dn = null; setTimeout(function () { dragged = false; }, 0); if (lift) drop(); };
        addEventListener("pointermove", mv); addEventListener("pointerup", up); addEventListener("pointercancel", up);
      });
      it.addEventListener("dragstart", function (e) { e.preventDefault(); });
      b.addEventListener("click", function (e) {
        e.preventDefault(); if (dragged) { dragged = false; return; } if (lift && !P.on) return; mine();
        var at = zones.indexOf(it.parentNode), n = 1, z; do { z = zones[(at + n) % zones.length]; n++; } while (n <= zones.length && (!room(z, it) || z === it.parentNode));
        if (z === it.parentNode) return; if (reduce) { var f = it.parentNode; put(it, z, 99); zones.forEach(function (q) { q.classList.remove("over"); }); tell(it, f); b.focus(); return; }
        grab(it); put(it, z, 99); size(); drop().then(function () { b.focus({ preventScroll: true }); });
      });
    });
    tell(null);
  });

  /* ---------- the two controls that play by themselves */
  var sp = $("#spaces"), ti = $("#tint");
  if (sp && sp._set) {
    var sb = $$(".seg button", sp), sr = $(".lv", sp), SP = player(sr, function (A) {
      var go = function (i) { return function () { var p = A.mid(sb[i], .6, .7); return A.move(p[0], p[1], 760).then(function () { A.press(true); return A.wait(130); }).then(function () { A.press(false); sp._set(i); return A.wait(2500); }); }; };
      return A.wait(1300).then(function () { A.show(true); }).then(go(1)).then(go(0));
    }, function () { sp._set(0); });
    sb.forEach(function (b) { b.addEventListener("click", function () { if (!SP.off) SP.take(); }); });
  }
  if (ti && ti._put) {
    var tr = $(".lv", ti), dl = $(".dial", ti), kn = $(".kn", dl), cs = $$(".sw6 button", ti), STEPS = [[5, 6], [5, 3], [3, 3], [3, 8], [1, 8], [1, 4], [4, 4], [4, 9], [0, 9], [0, 6]];
    var rim = function (A, v) { var r = kn.getBoundingClientRect(), m = A.mid(kn), a = (-135 + v * 27) * Math.PI / 180, d = r.width * .27; return [m[0] + Math.sin(a) * d, m[1] - Math.cos(a) * d]; };
    var TP = player(tr, function (A) {
      var q = A.wait(700).then(function () { A.show(true); });
      STEPS.forEach(function (s) {
        q = q.then(function () { var now = ti._get();
          if (cs[s[0]].getAttribute("aria-pressed") !== "true") { var p = A.mid(cs[s[0]], .55, .6); return A.move(p[0], p[1], 620).then(function () { A.press(true); return A.wait(110); }).then(function () { A.press(false); ti._col(cs[s[0]]); return A.wait(720); }); }
          if (Math.abs(now - s[1]) < .1) return; var p0 = rim(A, now); return A.move(p0[0], p0[1], 560).then(function () { A.press(true); return A.wait(90); }).then(function () { return A.tween(1150, function (t) { var v = now + (s[1] - now) * io(t), p = rim(A, v); ti._put(v); A.at(p[0], p[1]); }); }).then(function () { A.press(false); return A.wait(650); }); });
      });
      return q;
    }, function () {});
    ["pointerdown", "keydown"].forEach(function (n) { $(".sp-ctl", ti).addEventListener(n, function (e) { if (n === "keydown" && e.key === "Tab") return; if (!TP.off) TP.take(); }, true); });
  }

  /* ---------- canvas cards: move freely, the joining lines follow */
  $$("[data-cnv]").forEach(function (c) {
    var ms = $$(".mv", c), draw = function () { if (c._draw) c._draw(); };
    var set = function (m, x, y) { var l = m.offsetLeft, t = m.offsetTop; m._x = Math.max(-l, Math.min(c.offsetWidth - l - m.offsetWidth, x)); m._y = Math.max(-t, Math.min(c.offsetHeight - t - m.offsetHeight, y)); m.style.translate = m._x + "px " + m._y + "px"; draw(); };
    var P = player(c, function (A) {
      var go = function (m, fx, fy) { return function () { var x = fx * c.offsetWidth, y = fy * c.offsetHeight, p = A.mid(m, .5, .7), x0 = m._x || 0, y0 = m._y || 0; return A.move(p[0], p[1], 700).then(function () { A.press(true); m.classList.add("hold"); return A.tween(1000, function (t) { var e = io(t), q; set(m, x0 + (x - x0) * e, y0 + (y - y0) * e); q = A.mid(m, .5, .7); A.at(q[0], q[1]); }); }).then(function () { A.press(false); m.classList.remove("hold"); return A.wait(700); }); }; };
      return A.wait(900).then(function () { A.show(true); }).then(go(ms[3], -.04, -.16)).then(go(ms[1], .03, -.15)).then(go(ms[3], 0, 0)).then(go(ms[1], 0, 0)).then(function () { A.show(false); return A.wait(1600); });
    }, function () { ms.forEach(function (m) { m.classList.remove("hold"); set(m, 0, 0); }); });
    ms.forEach(function (m) {
      m.addEventListener("pointerdown", function (e) { if (e.button || (e.pointerType !== "mouse" && !e.target.closest(".gr"))) return; if (!P.off) P.take(); ms.forEach(function (x) { x.classList.remove("hold"); }); m.setPointerCapture(e.pointerId); var x0 = e.clientX - (m._x || 0), y0 = e.clientY - (m._y || 0), mv = function (e) { set(m, e.clientX - x0, e.clientY - y0); }; m.classList.add("hold"); m.addEventListener("pointermove", mv); ["pointerup", "pointercancel"].forEach(function (n) { m.addEventListener(n, function () { m.removeEventListener("pointermove", mv); m.classList.remove("hold"); }, { once: true }); }); });
      m.addEventListener("keydown", function (e) { var k = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key]; if (!k) return; e.preventDefault(); if (!P.off) P.take(); set(m, (m._x || 0) + k[0], (m._y || 0) + k[1]); });
    });
  });

  /* ---------- the pill that follows the scroll */
  $$(".lnav").forEach(function (nv) {
    var as = $$("a", nv), th = $(".ln-th", nv), box = $(".ln-in", nv), T = as.map(function (a) { return $(a.getAttribute("href")); }), at = -1, hold = 0;
    var pick = function (i) { if (i === at) return; at = i; as.forEach(function (a, j) { j === i ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); }); size(); var a = as[i]; box.scrollTo({ left: a.offsetLeft - (box.clientWidth - a.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" }); };
    var size = function () { th.style.width = as[at].offsetWidth + "px"; th.style.transform = "translateX(" + as[at].offsetLeft + "px)"; };
    var held = null, see = function () {
      if (performance.now() < hold) return; var y = innerHeight * .46, rows = [], d = 1e9, R;
      T.forEach(function (t, i) { var r = $(".lv", t).getBoundingClientRect(), q = rows[rows.length - 1]; if (q && Math.abs(q.top - r.top) < 40) q.n++; else rows.push({ top: r.top, mid: (r.top + r.bottom) / 2, i: i, n: 1 }); });
      rows.forEach(function (q) { var m = Math.abs(q.mid - y); if (m < d) { d = m; R = q; } }); if (held === R.i) return; held = null;
      pick(R.i + (R.n > 1 && R.mid < y ? 1 : 0));
    };
    as.forEach(function (a, i) { a.addEventListener("click", function (e) { e.preventDefault(); hold = performance.now() + 900; var tp = $(".lv", T[i]).getBoundingClientRect().top; held = i; while (held && Math.abs($(".lv", T[held - 1]).getBoundingClientRect().top - tp) < 40) held--; pick(i); T[i].scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" }); }); });
    var tick = false; addEventListener("scroll", function () { if (!tick) { tick = true; requestAnimationFrame(function () { tick = false; see(); }); } }, { passive: true }); addEventListener("resize", size);
    pick(0); if (document.fonts) document.fonts.ready.then(size);
  });
})();
