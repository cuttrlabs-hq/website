/* The signature wall and the tools deck. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, mouse = matchMedia("(hover: hover)").matches;

  /* ---------- signatures: names wake as the light comes near, and pop under the cursor ---------- */
  var band = $(".band");
  if (band) {
    var S = $$(".sig", band), lamp = $(".lamp", band), base = S.map(function (s) { return parseFloat(s.style.getPropertyValue("--o")) || .2; }), P = [], x = 0, y = 0, q = false, lit = -1;
    /* names are scattered over the whole wall until it is full. Each keeps clear air around itself and never touches words, buttons or lines */
    var scatter = function () {
      var b = band.getBoundingClientRect(), phone = innerWidth <= 820, gx = phone ? 20 : 38, gy = phone ? 12 : 23, tx = phone ? 11 : 22, ty = phone ? 8 : 13, seed = 9, T = [];
      var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      var add = function (r) { T.push({ l: r.left - b.left - tx, r: r.right - b.left + tx, t: r.top - b.top - ty, b: r.bottom - b.top + ty }); };
      $$(".hand,#band-h,.bp-tag,.bp-ld", band).forEach(function (n) { var g = document.createRange(); g.selectNodeContents(n); [].slice.call(g.getClientRects()).forEach(add); });
      $$(".lockup > *,.row > *", band).forEach(function (n) { add(n.getBoundingClientRect()); });
      $$(".bp", band).forEach(function (n, i) { var r = n.getBoundingClientRect(); add({ left: r.left, right: r.right, top: r.top, bottom: r.top }); if (i) add({ left: r.left, right: r.left, top: r.top, bottom: r.bottom }); });
      var slide = $(".band-in", band).getBoundingClientRect(), W = $(".wallsigs", band), put = [];
      S.forEach(function (s, i) {
        var zone = s.parentNode === W ? band : s.closest(".bp"); P[i] = null; s.classList.remove("on"); if (!s.offsetWidth || document.fonts && !document.fonts.check("20px " + s.style.fontFamily, s.textContent)) return;
        var z = zone.getBoundingClientRect(), a = Math.abs(parseFloat(s.style.getPropertyValue("--r"))) * Math.PI / 180, w0 = s.offsetWidth, h0 = s.offsetHeight, hh = h0 * .74, w = w0 * Math.cos(a) + hh * Math.sin(a), h = hh * Math.cos(a) + w0 * Math.sin(a), zl = z.left - b.left, zt = z.top - b.top;
        for (var n = 0; n < 260; n++) {
          var l = zl + 14 + rnd() * (z.width - w - 28), t = zt + 9 + rnd() * (z.height - h - 18), k = { l: l, r: l + w, t: t, b: t + h };
          if (phone && zone === band && k.b > slide.top - b.top - 6 && k.t < slide.bottom - b.top + 6) continue;
          if (T.some(function (o) { return k.l < o.r && k.r > o.l && k.t < o.b && k.b > o.t; })) continue;
          if (put.some(function (o) { return k.l < o.r + gx && k.r > o.l - gx && k.t < o.b + gy && k.b > o.t - gy || o.n === s.textContent && Math.hypot(o.l - l, o.t - t) < (phone ? 420 : 380); })) continue;
          k.n = s.textContent; put.push(k); P[i] = k;
          s.style.left = (l + w / 2 - w0 / 2 - (zone === band ? 0 : zl)).toFixed(1) + "px"; s.style.top = (t + h / 2 - h0 / 2 - (zone === band ? 0 : zt)).toFixed(1) + "px"; s.classList.add("on"); break;
        }
      });
    };
    var wide = 0, ready = function () { wide = innerWidth; scatter(); };
    if (document.fonts) document.fonts.ready.then(ready); else ready(); addEventListener("load", ready);
    var ct; addEventListener("resize", function () { if (innerWidth === wide) return; clearTimeout(ct); ct = setTimeout(ready, 150); });
    var at = function (px, py) { return P.findIndex(function (k) { return k && px > k.l - 5 && px < k.r + 5 && py > k.t - 4 && py < k.b + 4; }); };
    var pop = function (i) { if (i === lit) return; if (S[lit]) S[lit].classList.remove("lit"); if (S[i]) S[i].classList.add("lit"); lit = i; };
    band.addEventListener("pointerdown", function (e) { if (e.pointerType === "mouse") return; var s = document.elementsFromPoint(e.clientX, e.clientY).filter(function (n) { return n.classList.contains("sig"); })[0]; pop(S.indexOf(s)); clearTimeout(band._t); band._t = setTimeout(function () { pop(-1); }, 900); });
    if (mouse) {
      band.addEventListener("pointermove", function (e) {
        x = e.clientX; y = e.clientY; if (q) return; q = true;
        requestAnimationFrame(function () {
          q = false; var b = band.getBoundingClientRect(), mx = x - b.left, my = y - b.top; pop(at(mx, my)); if (still) return;
          lamp.classList.add("on"); lamp.style.setProperty("--lx", mx.toFixed(0) + "px"); lamp.style.setProperty("--ly", my.toFixed(0) + "px");
          P.forEach(function (k, i) { if (!k) return; var d = Math.max(0, 1 - Math.hypot(mx - (k.l + k.r) / 2, my - (k.t + k.b) / 2) / 290); S[i].style.setProperty("--o", (base[i] + (.86 - base[i]) * d * d).toFixed(3)); });
        });
      });
      band.addEventListener("pointerleave", function () { pop(-1); lamp.classList.remove("on"); S.forEach(function (s, i) { s.style.setProperty("--o", base[i]); }); });
    }
  }

  /* ---------- tools: icons stand up under the cursor, their neighbours rise with them; a wave runs when nobody touches ---------- */
  var deck = $(".deck");
  if (deck && !still) {
    var ul = $("ul", deck), I = $$("li", deck).map(function (l) { return { el: l, v: 0, to: 0 }; }), on = false, raf = 0, last = 0, wave = -1, free = true, idle = 1.2, sel = -1;
    var cols = function () { return Math.max(1, getComputedStyle(ul).gridTemplateColumns.split(" ").length); };
    var aim = function (i) {
      sel = i; var c = cols(), a = i % c, b = Math.floor(i / c);
      I.forEach(function (o, k) { var d = Math.hypot(k % c - a, Math.floor(k / c) - b); o.to = i < 0 ? 0 : d < .5 ? 1 : d < 1.5 ? .3 : d < 2.3 ? .1 : 0; o.el.classList.toggle("top", k === i); });
      wake();
    };
    var hitting = function (e) { var l = e.target.closest && e.target.closest(".deck li"); return l ? I.findIndex(function (o) { return o.el === l; }) : -1; };
    deck.addEventListener("pointermove", function (e) { if (e.pointerType !== "mouse") return; var i = hitting(e); free = false; idle = 0; wave = -1; if (i >= 0 && i !== sel) aim(i); });
    deck.addEventListener("pointerleave", function (e) { if (e.pointerType !== "mouse") return; free = true; aim(-1); });
    deck.addEventListener("click", function (e) { var i = hitting(e); if (i < 0) return; free = false; wave = -1; idle = 0; aim(i); clearTimeout(deck._t); if (!mouse) deck._t = setTimeout(function () { free = true; aim(-1); }, 1600); });
    var frame = function (n) {
      raf = 0; var dt = Math.min(.05, (n - last) / 1000 || .016), live = false; last = n;
      if (free && on) {
        if (wave < 0) { idle += dt; if (idle > 3.4) { wave = 0; idle = 0; } }
        else { wave += dt * 9; var c = cols(), end = c + I.length / c + 3; I.forEach(function (o, k) { var d = k % c + Math.floor(k / c) - wave + 1.5; o.to = Math.exp(-d * d * .9) * .62; }); if (wave > end) { wave = -1; I.forEach(function (o) { o.to = 0; }); } }
      }
      I.forEach(function (o) { o.v += (o.to - o.v) * (1 - Math.exp(-dt * (o.to > o.v ? 17 : 8))); if (Math.abs(o.to - o.v) > .002) live = true; else o.v = o.to; o.el.style.setProperty("--l", o.v.toFixed(3)); });
      if (on && (live || free)) wake();
    };
    var wake = function () { if (!raf) { raf = requestAnimationFrame(frame); } };
    new IntersectionObserver(function (e) { on = e[0].isIntersecting; if (on) { last = performance.now(); idle = 2.4; wake(); } }, { threshold: .35 }).observe(deck);
  }
})();
