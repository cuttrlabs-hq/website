/* Small interactive pieces: spaces switch, colour dial, shelf arrows, team chat, Cûgent builder link */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sp = $("#spaces");
  if (sp) {
    var bs = $$(".seg button", sp), th = $(".seg-thumb", sp), wins = $$(".sp-win", sp);
    var set = function (i) { sp.classList.toggle("alt", i === 1); bs.forEach(function (b, j) { b.classList.toggle("on", j === i); b.setAttribute("aria-pressed", String(j === i)); }); wins.forEach(function (w, j) { w.inert = j !== i; }); th.style.setProperty("--tx", bs[i].offsetLeft + "px"); th.style.setProperty("--tw", bs[i].offsetWidth + "px"); sp._i = i; };
    bs.forEach(function (b, i) { b.addEventListener("click", function () { set(i); }); }); sp._set = set;
    set(0); addEventListener("resize", function () { set(sp._i); }); if (document.fonts) document.fonts.ready.then(function () { set(sp._i); });
  }
  var ti = $("#tint");
  if (ti) {
    var d = $(".dial", ti), out = $("output", d), tk = $$(".tk", d), v = 6, held = false, name = "Blue";
    var put = function (n) { v = Math.max(0, Math.min(10, n)); var r = Math.round(v); ti.style.setProperty("--v", v.toFixed(2)); d.setAttribute("aria-valuenow", r); d.setAttribute("aria-valuetext", r + " of 10, " + name); out.textContent = r; tk.forEach(function (t, i) { t.classList.toggle("on", i <= r); }); };
    var from = function (e) { var b = $(".kn", d).getBoundingClientRect(), a = Math.atan2(e.clientX - b.left - b.width / 2, -(e.clientY - b.top - b.height / 2)) * 180 / Math.PI, n = (Math.max(-135, Math.min(135, a)) + 135) / 270 * 10; if (held && Math.abs(n - v) > 7) return; put(n); };
    d.addEventListener("pointerdown", function (e) { from(e); held = true; d.setPointerCapture(e.pointerId); });
    d.addEventListener("pointermove", function (e) { if (held) from(e); });
    ["pointerup", "pointercancel"].forEach(function (n) { d.addEventListener(n, function () { if (held) { held = false; put(Math.round(v)); } }); });
    d.addEventListener("keydown", function (e) { var k = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, Home: -10, End: 10 }[e.key]; if (k) { e.preventDefault(); put(Math.round(v) + k); } });
    var col = function (b) { $$(".sw6 button", ti).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); name = b.getAttribute("aria-label"); ti.style.setProperty("--k", "var(--c-" + b.dataset.col + ")"); put(v); };
    $$(".sw6 button", ti).forEach(function (b) { b.addEventListener("click", function () { col(b); }); });
    put(6); ti._put = put; ti._col = col; ti._get = function () { return v; };
  }
  $$(".shelf").forEach(function (sh) {
    var l = $("ul", sh), bt = $$(".sh-b button", sh), ends = function () { bt[0].disabled = l.scrollLeft < 8; bt[1].disabled = l.scrollLeft > l.scrollWidth - l.clientWidth - 8; sh.classList.toggle("end", bt[1].disabled); };
    bt.forEach(function (b) { b.addEventListener("click", function () { l.scrollBy({ left: b.dataset.d * (l.firstElementChild.offsetWidth + 16), behavior: reduce ? "auto" : "smooth" }); }); });
    l.addEventListener("scroll", ends, { passive: true }); "ResizeObserver" in window ? new ResizeObserver(ends).observe(l) : addEventListener("resize", ends); ends();
  });
  var ch = $("#chat");
  if (ch) {
    var T = [
      [["bt", "You skipped question four yesterday. Was it the wording, or the idea?"], ["me", "The idea. I mix up speed and frequency."], ["bt", "Shake a rope slowly, then fast. What changed, and what stayed the same?"]],
      [["me", "Can you listen to my opening?"], ["bt", "I did. You said the best line first and then hurried past it."], ["bt", "Which word do you want people to remember on the way home?"]],
      [["me", "I have until Friday for the sound map."], ["bt", "Then what is the smallest version you could show on Wednesday?"], ["me", "One street. Three recordings."], ["bt", "Good. Which corner is nearest to you?"]],
      [["bt", "Clap the cycle once without singing. Where does it feel heavy?"], ["me", "On the first beat, and a little on the fifth."], ["bt", "Nice ear. Can you make the fifth lighter and keep the pulse?"]]];
    var cb = $$(".ch-l button", ch), m = $(".ch-m", ch), t = $(".ch-t strong", ch);
    cb.forEach(function (b, i) { b.addEventListener("click", function () {
      cb.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); t.textContent = $("strong", b).textContent; m.textContent = "";
      T[i].forEach(function (a, n) { var p = document.createElement("p"); p.className = "say " + a[0]; p.textContent = a[1]; m.appendChild(p); if (!reduce) p.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: n * 220, fill: "backwards", easing: "cubic-bezier(.2,.7,.2,1)" }); });
    }); });
  }
  var fl = $(".fl-ask");
  if (fl) fl.addEventListener("submit", function (e) {
    e.preventDefault(); var q = $("textarea", fl).value.trim(), g = $("#builder"), s = g && $(".bld-top p", g); if (s && q) { s.textContent = q.slice(0, 90); $(".bld-top strong", g).textContent = "Your Cûgent"; $$(".todo small", g.parentNode).forEach(function (x, i) { x.textContent = ["From your request", "You choose", "You decide"][i]; }); }
    $("#builder-sec").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); var f = g && $("button", g); if (f) f.focus({ preventScroll: true });
  });
  /* lines that join cards: measured, so they always touch both edges */
  $$("svg.jn").forEach(function (g) {
    var box = g.parentNode, draw = box._draw = function () {
      if (!g.getClientRects().length) return;
      var o = box.getBoundingClientRect(), k = o.width / box.offsetWidth || 1, R = function (q) { var r = $(q, box).getBoundingClientRect(); return { l: (r.left - o.left) / k, t: (r.top - o.top) / k, r: (r.right - o.left) / k, b: (r.bottom - o.top) / k, x: ((r.left + r.right) / 2 - o.left) / k, y: ((r.top + r.bottom) / 2 - o.top) / k }; };
      g.setAttribute("viewBox", "0 0 " + box.offsetWidth + " " + box.offsetHeight);
      g.innerHTML = g.dataset.j.split(",").map(function (p) {
        var a = p.split(">"), A = R(a[0]), B = R(a[1]), d;
        if (B.l >= A.r) d = A.b < B.y - 8 ? "M" + A.x + " " + A.b + "V" + (B.y - 14) + "Q" + A.x + " " + B.y + " " + (A.x + 14) + " " + B.y + "H" + B.l : "M" + A.r + " " + A.y + "C" + (A.r + B.l) / 2 + " " + A.y + " " + (A.r + B.l) / 2 + " " + B.y + " " + B.l + " " + B.y;
        else if (B.r <= A.l) d = "M" + A.x + " " + A.b + "V" + (B.y - 14) + "Q" + A.x + " " + B.y + " " + (A.x - 14) + " " + B.y + "H" + B.r;
        else { var m = (A.b + B.t) / 2; d = "M" + A.x + " " + A.b + "C" + A.x + " " + m + " " + B.x + " " + m + " " + B.x + " " + B.t; }
        return '<path pathLength="1" d="' + d + '"/>';
      }).join("");
    };
    draw(); if (window.ResizeObserver) new ResizeObserver(draw).observe(box); if (document.fonts) document.fonts.ready.then(draw);
  });
  /* tab rows wider than the phone fade at the edge */
  $$(".seg").forEach(function (s) { var f = function () { s.classList.toggle("more", s.scrollWidth - s.clientWidth - s.scrollLeft > 6); }; s.addEventListener("scroll", f, { passive: true }); addEventListener("resize", f); if (document.fonts) document.fonts.ready.then(f); f(); });
  /* hand-operated tabs: the box takes the height of the open tab */
  $$(".sw:not(.auto) > .panes").forEach(function (p) {
    var h = p.offsetHeight; p.classList.add("fit"); h = p.offsetHeight;
    new MutationObserver(function () { var n = p.offsetHeight; if (n === h) return; if (!reduce && h) p.animate([{ height: h + "px" }, { height: n + "px" }], { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)" }); h = n; }).observe(p, { subtree: true, attributes: true, attributeFilter: ["class"] });
  });
})();
