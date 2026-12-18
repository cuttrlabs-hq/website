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

  /* ---------- painted landscape: the squiggle leads in, then a ball runs the track into the bowl ----------
     Points are the floor of the track in the picture: x, y, ball radius (picture is 2576 wide). */
  $$(".land-breathe").forEach(function (box) {
    var ball = $(".ball", box), sh = $(".ball-shadow", box), sq = $(".squig", box), skin = $(".ball i", box);
    if (!ball || reduce) return;
    var P = [[-40,388,12],[150,414,13],[300,441,14],[450,468,15],[560,486,16],[632,511,17],[668,546,18],[664,582,19],[620,612,19],[530,642,20],[425,674,20],[350,708,21],[318,746,22],[336,786,23],[400,815,23],[500,831,24],[640,832,24],[780,817,23],[920,789,22],[1060,758,21],[1160,745,21],[1226,753,21],[1234,778,22],[1180,805,23],[1080,828,24],[960,851,25],[820,880,26],[680,908,27],[560,944,28],[492,988,29],[482,1032,30],[530,1070,31],[640,1094,31],[790,1100,31],[940,1085,31],[1090,1045,30],[1240,991,29],[1380,942,28],[1500,912,27],[1620,902,27],[1740,906,27],[1840,927,28],[1920,966,29],[1990,1021,30],[2050,1084,31],[2105,1138,32],[2170,1172,32],[2240,1166,32],[2300,1142,31],[2330,1126,31],[2300,1144,31],[2235,1166,32],[2262,1160,32],[2248,1164,32]];
    var S = [], n, u, a, b, c, d, cr = function (p0, p1, p2, p3, t) { return .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t); };
    var t = 0, roll = 0, last;
    for (n = 0; n < P.length - 1; n++) for (u = 0; u < 1; u += .1) {
      a = P[Math.max(0, n - 1)]; b = P[n]; c = P[n + 1]; d = P[Math.min(P.length - 1, n + 2)];
      var s = [cr(a[0], b[0], c[0], d[0], u), cr(a[1], b[1], c[1], d[1], u), b[2] + (c[2] - b[2]) * u];
      if (last) {
        var ds = Math.hypot(s[0] - last[0], (s[1] - last[1]) * 1.5), slope = (s[1] - last[1]) / (ds || 1), end = n < 45 ? 1 : Math.max(.22, 1 - (n - 45) * .14);
        t += ds / (s[2] * (13.5 + slope * 7) * end); roll += ds / s[2];
      }
      S.push([s[0], s[1], s[2], t, roll]); last = s;
    }
    var T = t, LEAD = 1.9, REST = 3.2, clock = 0, prev, on = false, near = false, k = 0, w = box.offsetWidth;
    /* when the picture is wider than the screen (phones), it pans to keep the ball in view */
    var stage = box.closest(".hero-stage, .scene"), pan = 0, off = 0, room = 0;
    function fit() { w = box.offsetWidth; off = 0; for (var p = box; p && p !== stage; p = p.offsetParent) off += p.offsetLeft; room = stage.offsetWidth; }
    function follow(X) { if (w <= room + 2) return; var to = Math.min(-off, Math.max(room - w - off, room * .5 - off - X)); pan += (to - pan) * .045; box.style.translate = pan.toFixed(2) + "px 0"; }
    fit(); addEventListener("resize", fit);
    function draw(x) {
      while (k < S.length - 2 && S[k + 1][3] < x) k++;
      var a = S[k], b = S[k + 1], u = Math.min(1, Math.max(0, (x - a[3]) / (b[3] - a[3] || 1))), m = w / 2576, at = function (i) { return a[i] + (b[i] - a[i]) * u; };
      var X = at(0) * m, Y = at(1) * m, r = at(2) * m, B = w * .026, o = Math.min(1, x / .25, (T + REST - .6 - x) / .6);
      ball.style.opacity = Math.max(0, o); sh.style.opacity = Math.max(0, o * .9);
      ball.style.transform = "translate(" + (X - B / 2).toFixed(2) + "px," + (Y - r * .86 - B / 2).toFixed(2) + "px) scale(" + (r * 2 / B).toFixed(4) + ")";
      sh.style.transform = "translate(" + (X - w * .0145 + r * .3).toFixed(2) + "px," + (Y - w * .0056).toFixed(2) + "px) scale(" + (r * 2 / B).toFixed(4) + ")";
      follow(X);
      skin.style.transform = "rotate(" + (at(4) * 57.3 % 360).toFixed(1) + "deg)";
    }
    function loop(now) {
      if (!on) { prev = undefined; return; }
      if (prev !== undefined) clock += Math.min(now - prev, 50) / 1000;
      prev = now;
      if (clock > LEAD + T + REST) { clock = 0; k = 0; sq.classList.remove("go"); void sq.getBoundingClientRect(); sq.classList.add("go"); }
      if (clock > LEAD && k === 0 && !near) clock = LEAD; /* the ball waits until the track is properly on screen */
      if (clock > LEAD) draw(clock - LEAD); else follow(0);
      requestAnimationFrame(loop);
    }
    setTimeout(function () { sq.classList.add("go"); seen([box.parentNode], function (el, v) { var was = on; on = v; if (v && !was) requestAnimationFrame(loop); }, { threshold: .05 }); seen([stage], function (el, v) { near = v; }, { threshold: .4 }); }, 1500);
  });

  /* ---------- pictures: shapes and clouds shift gently with the pointer ---------- */
  if (!reduce && matchMedia("(hover: hover)").matches) $$(".pstage.pic, .pstage.scene").forEach(function (st) {
    var ls = $$("[data-depth]", st), raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    function step() { raf = 0; x += (tx - x) * .08; y += (ty - y) * .08; ls.forEach(function (l) { l.style.transform = "translate3d(" + (x * -20 * l.dataset.depth).toFixed(2) + "px," + (y * -14 * l.dataset.depth).toFixed(2) + "px,0)"; }); if (Math.abs(tx - x) + Math.abs(ty - y) > .003) raf = requestAnimationFrame(step); }
    st.addEventListener("pointermove", function (e) { var r = st.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width * 2 - 1; ty = (e.clientY - r.top) / r.height * 2 - 1; if (!raf) raf = requestAnimationFrame(step); });
    st.addEventListener("pointerleave", function () { tx = ty = 0; if (!raf) raf = requestAnimationFrame(step); });
  });

  /* ---------- programme clips: play only while on screen; the still stays if a clip cannot play ---------- */
  if (!reduce) seen($$(".photo video"), function (v, on) {
    if (on && !v.dataset.stop) { var p = v.play(); p && p.catch(function () {}); } else v.pause();
  }, { threshold: .3 });
  $$(".vp").forEach(function (b) { b.addEventListener("click", function () {
    var v = b.previousElementSibling, stop = !v.paused; v.dataset.stop = stop ? "1" : ""; stop ? v.pause() : v.play();
    b.classList.toggle("off", stop); b.setAttribute("aria-label", stop ? "Play the clip" : "Pause the clip");
  }); });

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

  /* ---------- dominoes fall, rest and stand up again while on screen ---------- */
  if (!reduce) seen($$(".invite.dom"), function (c, on) { c.classList.toggle("fell", on); }, { threshold: .4 });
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
