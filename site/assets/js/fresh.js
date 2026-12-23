/* The signature wall and the tools deck. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, mouse = matchMedia("(hover: hover)").matches;

  /* ---------- signatures: names wake as the light comes near, and pop under the cursor ---------- */
  var band = $(".band");
  if (band) {
    var S = $$(".sig", band), lamp = $(".lamp", band), base = S.map(function (s) { return parseFloat(s.style.getPropertyValue("--o")) || .2; }), x = 0, y = 0, q = false;
    S.forEach(function (s) { s.addEventListener("pointerdown", function () { s.classList.add("lit"); clearTimeout(s._t); s._t = setTimeout(function () { s.classList.remove("lit"); }, 900); }); });
    /* a name never sits on words or on another name: whatever would touch is taken off the wall */
    var clear = function () {
      var T = [], pad = 8; $$(".hand,#band-h,.lockup,.bp-tag,.bp-ld,.row > *", band).forEach(function (n) { var g = document.createRange(); g.selectNodeContents(n); [].slice.call(n.closest(".row") || n.querySelector("img") ? n.closest(".row") ? [n.getBoundingClientRect()] : [n.querySelector("img").getBoundingClientRect()] : g.getClientRects()).forEach(function (r) { T.push(r); }); });
      var hit = function (a, b, q) { return a.left < b.right + q && a.right > b.left - q && a.top < b.bottom + q && a.bottom > b.top - q; };
      S.forEach(function (s) { s.style.translate = ""; s.classList.remove("off"); });
      var M = S.map(function (s) { return s.getBoundingClientRect(); }), W = S.map(function (s) { return (s.closest(".bp") || s.parentNode).getBoundingClientRect(); }), put = [];
      M.forEach(function (r, i) {
        if (!r.width) return; var h = r.height * .17, w = r.width, B = W[i], H = r.height, ok = null;
        var fits = function (x, y) { var k = { left: x, right: x + w, top: y + h, bottom: y + H - h }; return k.left >= B.left - 1 && k.right <= B.right + 1 && k.top >= B.top + 5 && k.bottom <= B.bottom - 5 && !T.some(function (t) { return hit(k, t, pad); }) ? k : null; };
        ok = fits(r.left, r.top); var dx = 0, dy = 0;
        if (!ok) { var best = 1e9; for (var y = B.top; y < B.bottom - H * .6; y += 7) for (var x = B.left; x < B.right - w; x += 11) { var d = Math.hypot(x - r.left, (y - r.top) * 1.6); if (d < best) { var k = fits(x, y); if (k) { best = d; ok = k; dx = x - r.left; dy = y - r.top; } } } }
        if (ok) T.push(ok); put.push([S[i], !!ok, dx, dy]);
      });
      put.forEach(function (q) { q[0].classList.toggle("off", !q[1]); if (q[2] || q[3]) q[0].style.translate = q[2].toFixed(0) + "px " + q[3].toFixed(0) + "px"; });
    };
    clear(); if (document.fonts) document.fonts.ready.then(clear); addEventListener("load", clear); var ct; addEventListener("resize", function () { clearTimeout(ct); ct = setTimeout(clear, 150); });
    if (mouse && !still) {
      band.addEventListener("pointermove", function (e) {
        x = e.clientX; y = e.clientY; if (q) return; q = true;
        requestAnimationFrame(function () {
          q = false; var b = band.getBoundingClientRect(); lamp.classList.add("on"); lamp.style.setProperty("--lx", (x - b.left).toFixed(0) + "px"); lamp.style.setProperty("--ly", (y - b.top).toFixed(0) + "px");
          var R = S.map(function (s) { return s.getBoundingClientRect(); });
          S.forEach(function (s, i) { var r = R[i], k = Math.max(0, 1 - Math.hypot(x - r.left - r.width / 2, y - r.top - r.height / 2) / 290); s.style.setProperty("--o", (base[i] + (.86 - base[i]) * k * k).toFixed(3)); });
        });
      });
      band.addEventListener("pointerleave", function () { lamp.classList.remove("on"); S.forEach(function (s, i) { s.style.setProperty("--o", base[i]); }); });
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
