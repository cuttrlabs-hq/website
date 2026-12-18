/* CuttrLabs landing page. No dependencies.
   nav + morphing mega menu · living hero scene · split headlines · reveal · ask-a-Cûgent · micro-interactions */
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- nav: border + reading progress ---------- */
  var nav = $(".nav"), bar = $(".progress");
  function onScrollNav() {
    var y = window.scrollY;
    nav && nav.classList.toggle("scrolled", y > 8);
    if (bar) { var h = document.documentElement.scrollHeight - innerHeight; bar.style.setProperty("--p", h > 0 ? (y / h).toFixed(4) : 0); }
  }

  /* ---------- mobile menu ---------- */
  var tog = $(".nav-toggle"), menu = $("#mnav");
  if (tog && menu) {
    tog.addEventListener("click", function () {
      var open = tog.getAttribute("aria-expanded") === "true";
      tog.setAttribute("aria-expanded", String(!open));
      tog.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      menu.hidden = open;
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) { tog.setAttribute("aria-expanded", "false"); menu.hidden = true; }
    });
  }
  $$("a.soon").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); }); });

  /* ---------- mega menu: one card that reshapes between menus ---------- */
  var links = $(".nav-links"), glow = $(".nl-glow"), mega = $("#mega"), card = $(".mega-card");
  if (links && mega && card) {
    var btns = $$(".nl[data-menu]", links), panes = {}, current = null, openT, closeT;
    $$(".pane", card).forEach(function (p) { panes[p.dataset.pane] = p; });
    var btnFor = function (name) { return btns.filter(function (b) { return b.dataset.menu === name; })[0]; };

    function moveGlow(el) {
      if (!el) { links.classList.remove("glow-on"); return; }
      var lr = links.getBoundingClientRect(), r = el.getBoundingClientRect();
      glow.style.setProperty("--gx", (r.left - lr.left) + "px");
      glow.style.setProperty("--gw", r.width + "px");
      links.classList.add("glow-on");
    }
    function show(name) {
      var btn = btnFor(name), pane = panes[name];
      if (!btn || !pane) return;
      var prevIdx = current ? btns.indexOf(btnFor(current)) : -1;
      var idx = btns.indexOf(btn), dir = prevIdx < 0 ? 1 : (idx > prevIdx ? 1 : -1);
      var w = pane.offsetWidth, h = pane.offsetHeight;
      var host = mega.getBoundingClientRect(), br = btn.getBoundingClientRect();
      var left = br.left + br.width / 2 - host.left - w / 2;
      left = Math.max(16, Math.min(left, host.width - w - 16));
      card.style.setProperty("--mw", w + "px");
      card.style.setProperty("--mh", h + "px");
      card.style.setProperty("--mx", left + "px");
      card.style.setProperty("--ox", (br.left + br.width / 2 - host.left - left) + "px");
      Object.keys(panes).forEach(function (k) {
        var p = panes[k];
        p.style.setProperty("--dir", dir);
        if (k === name) { p.classList.remove("off"); p.classList.add("on"); }
        else if (p.classList.contains("on")) { p.classList.remove("on"); p.classList.add("off"); }
      });
      btns.forEach(function (b) { b.setAttribute("aria-expanded", String(b === btn)); });
      if (!mega.classList.contains("open")) { mega.classList.add("open"); requestAnimationFrame(function () { requestAnimationFrame(function () { mega.classList.add("ready"); }); }); }
      mega.setAttribute("aria-hidden", "false");
      current = name; moveGlow(btn);
    }
    function hide() {
      mega.classList.remove("open", "ready"); mega.setAttribute("aria-hidden", "true");
      btns.forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
      Object.keys(panes).forEach(function (k) { panes[k].classList.remove("on", "off"); });
      current = null; moveGlow(null);
    }
    btns.forEach(function (b) {
      b.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        clearTimeout(closeT); clearTimeout(openT);
        openT = setTimeout(function () { show(b.dataset.menu); }, current ? 0 : 80);
      });
      b.addEventListener("click", function () { current === b.dataset.menu ? hide() : show(b.dataset.menu); });
    });
    $$("a.nl", links).forEach(function (a) { a.addEventListener("pointerenter", function () { clearTimeout(openT); if (current) hide(); moveGlow(a); }); });
    function leave() { clearTimeout(openT); closeT = setTimeout(hide, 240); }
    function stay() { clearTimeout(closeT); }
    links.addEventListener("pointerleave", function () { clearTimeout(openT); if (current) leave(); else moveGlow(null); });
    links.addEventListener("pointerenter", stay);
    card.addEventListener("pointerenter", stay);
    card.addEventListener("pointerleave", leave);
    card.addEventListener("click", function (e) { if (e.target.closest("a")) hide(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && current) { var b = btnFor(current); hide(); b && b.focus(); }
    });
    document.addEventListener("pointerdown", function (e) { if (current && !e.target.closest(".nav")) hide(); });
    card.addEventListener("focusout", function (e) { if (e.relatedTarget && !card.contains(e.relatedTarget) && !links.contains(e.relatedTarget)) hide(); });
    window.addEventListener("resize", function () { if (current) show(current); });
  }

  /* ---------- split headlines into masked words ---------- */
  $$(".sec-head h2, .final h2, .phero h1, .two h2, .talent h2, .origin h2").forEach(function (h) { h.classList.add("split"); });
  $$(".split").forEach(function (el) {
    var i = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          n.textContent.split(/([ \n\t]+)/).forEach(function (part) {
            if (!part) return;
            if (/^[ \n\t]+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = document.createElement("span"); w.className = "w";
            var s = document.createElement("span"); s.textContent = part; s.style.setProperty("--i", i++);
            w.appendChild(s); frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== "BR" && !n.classList.contains("w")) {
          walk(n);
        }
      });
    })(el);
  });

  /* keep punctuation on the same line as the italic word before it */
  $$(".split .serif-i").forEach(function (e) {
    var n = e.nextSibling;
    if (!n || n.nodeType !== 1 || !n.classList.contains("w")) return;
    var k = document.createElement("span"); k.style.whiteSpace = "nowrap"; e.parentNode.insertBefore(k, e); k.appendChild(e); k.appendChild(n);
  });

  /* ---------- reveal on scroll ---------- */
  var targets = $$(".reveal, .feature, .split:not(#hero-title):not(.phero h1), .stage");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    targets.forEach(function (t) { io.observe(t); });
    /* safety net: whatever was scrolled past too quickly still appears */
    var idle; addEventListener("scroll", function () { clearTimeout(idle); idle = setTimeout(function () {
      targets = targets.filter(function (t) { if (t.classList.contains("in")) return false; if (t.getBoundingClientRect().top < innerHeight * .9) { t.classList.add("in"); io.unobserve(t); return false; } return true; });
    }, 140); }, { passive: true });
  } else { targets.forEach(function (t) { t.classList.add("in"); }); }

  /* ---------- hero: entrance, scroll camera, pointer depth ---------- */
  var hero = $(".hero"), h1 = $("#hero-title");
  if (hero) {
    var go = function () { hero.classList.add("is-in"); h1 && h1.classList.add("in"); };
    if (reduce) go(); else requestAnimationFrame(function () { setTimeout(go, 60); });
  }
  var frameEl = $(".hero .frame"), land = $(".hero .land"), copy = $(".hero-copy"), clouds = $$(".hero .cloud, .hero .sun"), floats = $$(".hero .float");
  var mx = 0, my = 0, tx = 0, ty = 0, sy = window.scrollY, raf = null;
  function frame() {
    raf = null;
    tx += (mx - tx) * 0.08; ty += (my - ty) * 0.08;
    var y = Math.min(sy, 1200);
    // camera climbs the stairs: the land sinks slower than the page and zooms toward the temple, so its top never crops
    if (land) land.style.transform = "translate3d(" + (tx * -10).toFixed(2) + "px," + (y * 0.1 + ty * -6).toFixed(2) + "px,0) scale(" + (1 + y * 0.00035).toFixed(4) + ")";
    if (frameEl) frameEl.style.translate = (tx * -4).toFixed(2) + "px " + (y * 0.1).toFixed(2) + "px";
    clouds.forEach(function (c) { var d = +c.dataset.depth || .3; c.style.transform = "translate3d(" + (tx * -24 * d).toFixed(2) + "px," + (y * 0.06 + ty * -10 * d).toFixed(2) + "px,0)"; });
    floats.forEach(function (f) { var d = +f.dataset.depth || 1; f.style.transform = "translate3d(" + (tx * -22 * d).toFixed(2) + "px," + (y * -0.25 * d + ty * -16 * d).toFixed(2) + "px,0)"; });
    if (copy) { copy.style.opacity = Math.max(0, 1 - y / 700).toFixed(3); copy.style.transform = "translate3d(0," + (y * 0.12).toFixed(1) + "px,0)"; }
    if (Math.abs(mx - tx) > .001 || Math.abs(my - ty) > .001) tick();
  }
  function tick() { if (!raf) raf = requestAnimationFrame(frame); }
  if (hero && !reduce) {
    if (fine) hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1; tick();
    });
    hero.addEventListener("pointerleave", function () { mx = my = 0; tick(); });
    tick();
  }

  window.addEventListener("scroll", function () { sy = window.scrollY; onScrollNav(); if (!reduce && sy < 1400) tick(); }, { passive: true });
  onScrollNav();

  /* ---------- ask a Cûgent: typewriter placeholder + Socratic reply ---------- */
  var ta = $("#ask-q"), form = $(".askbox"), thread = $(".ask-thread");
  if (ta && form) {
    var qs = ["A robot that waters plants", "A talk about my city", "A song with my class", "A film made with AI", "A startup from my idea"];
    var qi = 0, ci = 0, del = false;
    if (!reduce) (function type() {
      if (document.activeElement === ta || ta.value) { setTimeout(type, 600); return; }
      var q = qs[qi];
      ci += del ? -1 : 1;
      ta.setAttribute("placeholder", q.slice(0, ci) + (del ? "" : "|"));
      var wait = del ? 22 : 48;
      if (!del && ci >= q.length) { del = true; wait = 1900; ta.setAttribute("placeholder", q); }
      else if (del && ci <= 0) { del = false; qi = (qi + 1) % qs.length; wait = 320; }
      setTimeout(type, wait);
    })();
    $$(".chip", form).forEach(function (c) { c.addEventListener("click", function () { ta.value = c.textContent; ta.focus(); }); });
    ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.submit(); } });
    var replies = [
      "Good place to start. What would the very first version need to do?",
      "Let's think it through together. What do you already know that could help?",
      "I like that one. If you had to test it this week, what would you try first?"
    ];
    var ri = 0;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = ta.value.trim() || qs[qi];
      thread.innerHTML = "";
      var me = document.createElement("p"); me.className = "bubble me"; me.textContent = q; thread.appendChild(me);
      var bot = document.createElement("div"); bot.className = "bubble guide"; bot.innerHTML = '<b>Cûgent · preview</b><span class="typing"><i></i><i></i><i></i></span>';
      setTimeout(function () { thread.appendChild(bot); }, 250);
      setTimeout(function () {
        bot.innerHTML = '<b>Cûgent · preview</b>';
        var t = document.createElement("span"); bot.appendChild(t);
        var msg = replies[ri++ % replies.length], k = 0;
        (function w() {
          t.textContent = msg.slice(0, ++k);
          if (k < msg.length) setTimeout(w, reduce ? 0 : 18);
          else {
            var hit = window.cuttrFind && window.cuttrFind(q), a = document.createElement("a"); a.className = "btn btn-ink"; a.href = hit ? hit.href : "/waitlist/";
            a.innerHTML = (hit ? "Take me to " + hit.name : "Join the waitlist") + ' <span class="arr" aria-hidden="true">→</span>';
            bot.appendChild(document.createElement("br")); bot.appendChild(a);
          }
        })();
      }, 1300);
      ta.value = "";
    });
  }

  /* ---------- micro-interactions ---------- */
  if (fine && !reduce) {
    $$(".magnetic").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * .28).toFixed(1) + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
    $$(".feature, .step, .prog, .stacks li, .card").forEach(function (c) {
      c.classList.add("lit");
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect();
        c.style.setProperty("--x", (e.clientX - r.left) + "px"); c.style.setProperty("--y", (e.clientY - r.top) + "px");
      });
    });
    $$(".stage").forEach(function (s) {
      var art = $(".stage-art", s);
      if (!art) return;
      art.style.transition = "transform .6s var(--ease)";
      s.addEventListener("pointermove", function (e) {
        var r = s.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        art.style.transform = "perspective(900px) rotateY(" + (x * 8).toFixed(2) + "deg) rotateX(" + (y * -8).toFixed(2) + "deg)";
      });
      s.addEventListener("pointerleave", function () { art.style.transform = ""; });
    });
  }
})();
