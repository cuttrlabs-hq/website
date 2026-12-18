/* CuttrLabs: behaviour for the December rework. Loads after site.js. No dependencies. */
(function () {
  /* Connect these when the server side exists. Keys stay on the server, never here.
     count: GET {count} · faq: POST {question} -> {answer} · search: POST {query} -> {path} */
  var config = { countOffset: 750, countEndpoint: null, faqEndpoint: null, searchEndpoint: null };

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function seen(els, fn, opt) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { fn(e.target, e.isIntersecting, io); }); }, opt || { threshold: .25 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- page hero entrance ---------- */
  var ph = $(".phero");
  if (ph) setTimeout(function () { ph.classList.add("is-in"); var h = $("h1", ph); h && h.classList.add("in"); }, 60);

  /* ---------- tabs: thumb glides, panes cross-fade; optional auto-advance ---------- */
  $$(".sw").forEach(function (sw) {
    var seg = $(".seg", sw), tabs = $$("[role=tab]", seg), panes = $$(":scope > .panes > .pn", sw), thumb = $(".seg-thumb", seg), cur = 0;
    function place() { var t = tabs[cur]; thumb.style.setProperty("--tx", t.offsetLeft + "px"); thumb.style.setProperty("--tw", t.offsetWidth + "px"); }
    function pick(i, focus) {
      cur = (i + tabs.length) % tabs.length;
      tabs.forEach(function (t, j) { t.setAttribute("aria-selected", String(j === cur)); t.tabIndex = j === cur ? 0 : -1; });
      panes.forEach(function (p, j) { p.classList.toggle("on", j === cur); p.inert = j !== cur; });
      place();
      var t = tabs[cur];
      if (seg.scrollWidth > seg.clientWidth) seg.scrollTo({ left: t.offsetLeft - (seg.clientWidth - t.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { sw.classList.add("paused"); pick(i); label(); });
      t.addEventListener("keydown", function (e) {
        var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); sw.classList.add("paused"); pick(cur + d, true); label(); }
      });
      t.addEventListener("animationend", function (e) { if (e.animationName === "fill" && !sw.classList.contains("paused")) pick(cur + 1); });
    });
    var pb = $(".seg-pause", sw);
    function label() { pb && pb.setAttribute("aria-label", sw.classList.contains("paused") ? "Play the rotation" : "Pause the rotation"); }
    if (pb) { if (reduce) pb.hidden = true; pb.addEventListener("click", function () { sw.classList.toggle("paused"); label(); }); }
    var want = tabs.findIndex(function (t) { return t.dataset.hash && "#" + t.dataset.hash === location.hash; });
    pick(want > 0 ? want : 0);
    addEventListener("resize", place); if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
    if (sw.classList.contains("auto")) seen([sw], function (el, on) { el.classList.toggle("live", on); }, { threshold: .35 });
  });

  /* ---------- hero ball: hops down the temple stairs ---------- */
  (function () {
    var box = $(".hero .land-breathe"), ball = $(".ball"), sh = $(".ball-shadow");
    if (!box || !ball || reduce) return;
    var P = [[800, 612, 13], [775, 655, 16], [838, 700, 18], [925, 748, 20], [1025, 796, 23], [1120, 842, 26], [1165, 888, 28], [1120, 938, 31], [1010, 984, 34], [885, 1034, 37], [770, 1084, 40], [715, 1146, 44], [725, 1218, 47], [765, 1290, 50], [825, 1362, 54], [905, 1436, 58]];
    var W = 2500, HOP = .36, PAUSE = 2.4, T = (P.length - 1) * HOP, t = 0, last, on = true;
    function draw(s) {
      var w = box.offsetWidth, k = w / W, i = Math.min(P.length - 2, Math.floor(s / HOP)), u = Math.min(1, s / HOP - i), a = P[i], b = P[i + 1];
      var r = (a[2] + (b[2] - a[2]) * u) * k, x = (a[0] + (b[0] - a[0]) * u) * k, g = (a[1] + (b[1] - a[1]) * u) * k, h = 4 * u * (1 - u) * r * 2.6;
      var sq = Math.max(0, 1 - Math.min(u, 1 - u) / .12) * .16, f = r * 2 / (w * .04);
      var o = Math.min(1, s / .35, (T - s) / .4);
      ball.style.opacity = sh.style.opacity = Math.max(0, o);
      sh.style.opacity = Math.max(0, o) * (1 - h / (r * 4));
      ball.style.transform = "translate(" + (x - w * .02).toFixed(1) + "px," + (g - h - r - w * .02 + r * sq).toFixed(1) + "px) scale(" + (f * (1 + sq)).toFixed(3) + "," + (f * (1 - sq)).toFixed(3) + ")";
      sh.style.transform = "translate(" + (x - w * .02 + r * .25).toFixed(1) + "px," + (g - w * .0067).toFixed(1) + "px) scale(" + f.toFixed(3) + ")";
    }
    function loop(n) {
      if (!on) { last = undefined; return; }
      if (last !== undefined) t = (t + Math.min(n - last, 50) / 1000) % (T + PAUSE);
      last = n;
      if (t < T) draw(t); else ball.style.opacity = sh.style.opacity = 0;
      requestAnimationFrame(loop);
    }
    setTimeout(function () { seen([$(".hero-stage")], function (el, v) { var was = on; on = v; if (v && (!was || last === undefined)) requestAnimationFrame(loop); }, { threshold: .05 }); }, 1900);
  })();

  /* ---------- bots: eyes follow the pointer, moods change shape and colour ---------- */
  var bots = $$(".bot");
  if (bots.length && !reduce && matchMedia("(hover: hover)").matches) {
    var px = 0, py = 0, wait = false;
    addEventListener("pointermove", function (e) {
      px = e.clientX; py = e.clientY;
      if (wait) return; wait = true;
      requestAnimationFrame(function () {
        wait = false;
        var moves = [];
        bots.forEach(function (b) {
          var r = b.getBoundingClientRect();
          if (!r.width || r.bottom < -80 || r.top > innerHeight + 80) return;
          var dx = px - r.left - r.width / 2, dy = py - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 160) * r.width * .12;
          moves.push([b, dx / d * m, dy / d * m]);
        });
        moves.forEach(function (m) { m[0].style.setProperty("--ex", m[1].toFixed(1) + "px"); m[0].style.setProperty("--ey", m[2].toFixed(1) + "px"); });
      });
    }, { passive: true });
  }
  var LOOK = [["50%", "var(--learn)"], ["50% 50% 18% 18%", "var(--connect)"], ["30%", "var(--scan)"], ["62% 38% 56% 44% / 56% 60% 40% 44%", "var(--innovate)"], ["50% 50% 50% 10%", "var(--build)"]];
  $$(".bot[data-morph]").forEach(function (b) {
    var i = 0;
    if (!reduce) setInterval(function () { if (document.hidden) return; i = (i + 1) % LOOK.length; b.style.setProperty("--r", LOOK[i][0]); b.style.setProperty("--b", LOOK[i][1]); }, 5000);
  });
  $$(".botbtn").forEach(function (btn) {
    var n = 0, say = $("#say"), bot = $(".bot", btn), lines = btn.dataset.say.split("|");
    btn.addEventListener("click", function () {
      say.textContent = lines[n++ % lines.length];
      say.animate && !reduce && say.animate([{ opacity: 0, transform: "translateY(8px) scale(.97)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.34,1.56,.64,1)" });
      bot.classList.toggle("happy");
      var l = LOOK[(n + lines[0].length) % LOOK.length]; bot.style.setProperty("--r", l[0]);
    });
  });

  /* ---------- Crettel web view: a node lights its own connections ---------- */
  $$(".web").forEach(function (svg) {
    $$("g[data-n]", svg).forEach(function (g) {
      var mine = $$("line", svg).filter(function (l) { return l.dataset.e.split("-").indexOf(g.dataset.n) > -1; });
      g.addEventListener("pointerenter", function () { svg.classList.add("dim"); mine.forEach(function (l) { l.classList.add("hot"); }); });
      g.addEventListener("pointerleave", function () { svg.classList.remove("dim"); mine.forEach(function (l) { l.classList.remove("hot"); }); });
    });
  });

  /* ---------- dominoes fall when seen, and again on hover ---------- */
  $$(".invite.dom").forEach(function (c) {
    var go = function () { if (reduce) return; c.classList.remove("fell"); setTimeout(function () { c.classList.add("fell"); }, 520); };
    seen([c], function (el, on, io) { if (on) { io.unobserve(el); setTimeout(function () { c.classList.add("fell"); }, 300); } }, { threshold: .6 });
    c.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse" && c.classList.contains("fell")) go(); });
  });
  seen($$(".tl, .inview"), function (el, on, io) { if (on) { el.classList.add("in"); io.unobserve(el); } });

  /* ---------- dialogs open and close with motion ---------- */
  function openD(d) { d.showModal(); document.documentElement.style.overflow = "hidden"; void d.offsetWidth; d.classList.add("open"); }
  function closeD(d) { if (!d.classList.contains("open")) return; d.classList.remove("open"); setTimeout(function () { d.close(); document.documentElement.style.overflow = ""; }, reduce ? 0 : 420); }
  $$("dialog").forEach(function (d) {
    d.addEventListener("cancel", function (e) { e.preventDefault(); closeD(d); });
    d.addEventListener("click", function (e) { if (e.target === d || e.target.closest("[data-close]")) closeD(d); });
  });
  $$("[data-letter]").forEach(function (b) { b.addEventListener("click", function () { var d = document.getElementById(b.dataset.letter); openD(d); d.scrollTop = 0; }); });

  /* ---------- search: Cmd/Ctrl+K ---------- */
  var finder = $("#finder");
  var STOP = "i to me take the a an for want where can find is about how do my in of on and with go show build make learn what".split(" ");
  function rank(q) {
    var w = (q.toLowerCase().match(/[a-z0-9]+/g) || []).filter(function (x) { return x.length > 1 && STOP.indexOf(x) < 0; });
    return $$(".finder-list a", finder).map(function (a) {
      var hay = (a.dataset.terms + " " + $("strong", a).textContent.toLowerCase()).split(/\s+/);
      var s = w.reduce(function (n, x) { return n + (hay.indexOf(x) > -1 ? 3 : hay.some(function (h) { return x.length > 2 && h.indexOf(x) === 0; }) ? 2 : 0); }, 0);
      return { a: a, s: s, any: !w.length };
    });
  }
  window.cuttrFind = function (q) { if (!finder) return null; var b = rank(q).sort(function (x, y) { return y.s - x.s; })[0]; return b && b.s > 0 ? { href: b.a.getAttribute("href"), name: $("strong", b.a).textContent } : null; };
  if (finder) {
    var fi = $("input", finder), sel = 0;
    var shown = function () { return $$(".finder-list a:not([hidden])", finder).sort(function (a, b) { return a.style.order - b.style.order; }); };
    var mark = function (i) { var l = shown(); sel = l.length ? (i + l.length) % l.length : 0; $$("a.sel", finder).forEach(function (a) { a.classList.remove("sel"); }); l.forEach(function (a, j) { a.classList.toggle("sel", j === sel); if (j === sel) a.scrollIntoView({ block: "nearest" }); }); };
    var filter = function () {
      var r = rank(fi.value); r.forEach(function (x) { x.a.hidden = !(x.any || x.s > 0); x.a.style.order = -x.s; });
      $(".finder-none", finder).hidden = shown().length > 0; mark(0);
    };
    var openF = function () { fi.value = ""; filter(); openD(finder); fi.focus(); };
    fi.addEventListener("input", filter);
    fi.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); mark(sel + (e.key === "ArrowDown" ? 1 : -1)); }
      if (e.key === "Enter") { e.preventDefault(); var l = shown().sort(function (a, b) { return a.style.order - b.style.order; }); (shown()[sel] || l[0] || { click: function () {} }).click(); }
    });
    $$(".finder-list a", finder).forEach(function (a) { a.addEventListener("click", function () { closeD(finder); }); });
    $$("[data-find]").forEach(function (b) { b.addEventListener("click", openF); });
    document.addEventListener("keydown", function (e) { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (finder.open) closeD(finder); else if (!$("dialog[open]")) openF(); } });
  }

  /* ---------- product menu: picture follows the hovered row ---------- */
  var swap = $(".feat-swap");
  if (swap) {
    var imgs = $$("img", swap), st = $("strong", swap), sm = $("small", swap);
    $$(".mi[data-pic]").forEach(function (m) {
      var f = function () {
        imgs.forEach(function (i) { i.classList.toggle("on", i.dataset.k === m.dataset.pic); });
        swap.style.setProperty("--fs", getComputedStyle(m).getPropertyValue("--soft")); swap.href = m.href;
        sm.textContent = m.dataset.kind; st.textContent = m.dataset.line;
      };
      m.addEventListener("pointerenter", f); m.addEventListener("focus", f);
    });
  }

  /* ---------- FAQ: height eases open and shut ---------- */
  $$(".faq details").forEach(function (d) {
    $("summary", d).addEventListener("click", function (e) {
      e.preventDefault();
      if (d.classList.contains("op")) { d.classList.remove("op"); setTimeout(function () { if (!d.classList.contains("op")) d.open = false; }, reduce ? 0 : 450); }
      else { d.open = true; requestAnimationFrame(function () { requestAnimationFrame(function () { d.classList.add("op"); }); }); }
    });
  });
  $$(".askaway").forEach(function (f) {
    var out = $("output", f), btn = $("button", f);
    f.addEventListener("submit", async function (e) {
      e.preventDefault();
      var q = f.elements.question.value.trim(); if (!q) return;
      out.textContent = "";
      if (!config.faqEndpoint) { out.innerHTML = 'Live answers arrive with the web app. Until then, write to <a href="mailto:hello@cuttrlabs.com">hello@cuttrlabs.com</a> and the team will reply.'; return; }
      btn.disabled = true;
      try {
        var r = await fetch(config.faqEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q }) });
        if (!r.ok) throw 0; var a = (await r.json()).answer; if (typeof a !== "string" || !a.trim()) throw 0;
        out.textContent = a; out.classList.add("folded"); out.onclick = function () { out.classList.toggle("folded"); };
      } catch (x) { out.textContent = "Answers are unavailable right now. Please try again later."; }
      btn.disabled = false;
    });
  });

  /* ---------- flip clock ---------- */
  $$(".flip").forEach(function (f) {
    var note = f.nextElementSibling, shownV = null;
    function digit(v) { var d = document.createElement("div"); d.className = "fd"; d.dataset.v = v; d.innerHTML = '<span class="a">' + v + '</span><span class="z">' + v + "</span>"; return d; }
    function flip(d, v) {
      var old = d.dataset.v; if (old === String(v)) return; d.dataset.v = v;
      d.innerHTML = '<span class="a">' + v + '</span><span class="z">' + old + '</span><span class="a mv">' + old + '</span><span class="z mv">' + v + "</span>";
    }
    function to(v) { var s = String(v).padStart(3, "0"); while (f.children.length < s.length) f.prepend(digit(0)); s.split("").forEach(function (c, i) { flip(f.children[i], c); }); f.setAttribute("aria-label", String(v)); shownV = v; }
    function run(v) {
      if (reduce || shownV !== null) { to(v); return; }
      var n = 0, N = 11; to(0);
      (function step() { n++; to(Math.round(v * (1 - Math.pow(1 - n / N, 2)))); if (n < N) setTimeout(step, 130 + n * 26); })();
    }
    async function load() {
      try {
        if (!config.countEndpoint) throw 0;
        var r = await fetch(config.countEndpoint, { cache: "no-store" }), d = await r.json();
        if (!r.ok || !Number.isSafeInteger(d.count) || d.count < 0) throw 0;
        note.textContent = "On the waitlist, live"; run(d.count + config.countOffset);
      } catch (x) { run(config.countOffset); }
    }
    for (var i = 0; i < 3; i++) f.appendChild(digit(0));
    seen([f], function (el, on, io) { if (on) { io.unobserve(el); load(); if (config.countEndpoint) setInterval(load, 60000); } }, { threshold: .5 });
  });

  /* ---------- usage calculator ---------- */
  var calc = $("#calc");
  if (calc) {
    var upd = function () {
      var v = {}; $$("input", calc).forEach(function (i) { v[i.name] = +i.value; i.style.setProperty("--v", ((i.value - i.min) / (i.max - i.min) * 100) + "%"); $("b", i.parentNode).textContent = i.value; });
      $("#o-hours").textContent = (v.students * v.hours).toLocaleString("en-US"); $("#o-cred").textContent = (v.students * v.credits).toLocaleString("en-US");
    };
    calc.addEventListener("input", upd); upd();
  }

  /* ---------- project brief sample, contact, roles, founder draft ---------- */
  var brief = $("#project");
  if (brief) brief.addEventListener("submit", function (e) {
    e.preventDefault(); var t = brief.elements.topic.value.trim(); if (!t) return;
    var o = $("ol", brief); o.innerHTML = "";
    ["Write one question about " + t + " you can test", "Pull two examples from your " + brief.elements.context.value, "Compare the results and note what surprised you", "Add one piece of evidence to your skills report"].forEach(function (s, i) {
      var li = document.createElement("li"); li.textContent = s; o.appendChild(li);
      li.animate && !reduce && li.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 480, delay: i * 90, fill: "backwards", easing: "cubic-bezier(.2,.7,.2,1)" });
    });
  });
  var con = $("#contact");
  if (con) con.addEventListener("submit", function (e) { e.preventDefault(); location.href = "mailto:hello@cuttrlabs.com?subject=" + encodeURIComponent("CûttrLabs enquiry: " + con.elements.reason.value) + "&body=" + encodeURIComponent(con.elements.message.value); });
  $$("[data-team-tab]").forEach(function (t) { t.addEventListener("click", function () {
    var v = t.dataset.teamTab; $$(".role").forEach(function (r, i) { var ok = v === "all" || r.dataset.team === v; r.classList.toggle("gone", !ok); if (ok && !reduce && r.animate) r.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: "cubic-bezier(.2,.7,.2,1)" }); });
  }); });
  var job = $("#job");
  if (job) job.addEventListener("submit", function (e) {
    e.preventDefault(); var r = document.createElement("div"); r.className = "role";
    [["strong", job.elements.role.value], ["span", [job.elements.salary.value, job.elements.equity.value].filter(Boolean).join(" · ")], ["em", job.elements.kind.value]].forEach(function (x) { var n = document.createElement(x[0]); n.textContent = x[1]; r.appendChild(n); });
    $("#drafts").appendChild(r); job.reset();
  });
})();
