/* CuttrLabs waitlist: one question per screen.
   Questions + branch logic live in waitlist-schema.js.
   Storage: Netlify Forms (form "waitlist"; form detection must be ON in the Netlify project).
   Set window.CUTTR_WAITLIST_ENDPOINT to send JSON somewhere else instead. On localhost nothing is sent. */
(function () {
  var S = window.CUTTR_WAITLIST, ENDPOINT = window.CUTTR_WAITLIST_ENDPOINT || "";
  var params = new URLSearchParams(location.search);
  var ctx = { intent: params.get("intent") || "", ref: params.get("ref") || "" };
  var answers = {};
  var pre = params.get("programme");
  if (["jr", "talkx", "raga", "high", "uni"].indexOf(pre) > -1) answers.programmes = [pre];
  var pos = -1;            // -1 = intro, otherwise index into visible()
  var busy = false;
  var LETTERS = "ABCDEFGHIJ";

  var form = document.querySelector(".wl-form");
  var intro = document.querySelector('[data-screen="intro"]');
  var done = document.querySelector('[data-screen="done"]');
  var bar = document.querySelector(".wl-progress span");
  var prevBtn = document.querySelector(".wl-prev"), nextBtn = document.querySelector(".wl-next");

  function visible() { return S.steps.filter(function (s) { return !s.when || s.when(answers, ctx); }); }
  function esc(t) { var d = document.createElement("div"); d.textContent = t; return d.innerHTML; }

  function valueOk(step, v) {
    if (step.type === "multi") return Array.isArray(v) && v.length > 0;
    if (v == null || String(v).trim() === "") return !step.required;
    if (step.type === "email") return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());
    if (step.type === "number") return /^\d[\d,\s]*$/.test(String(v).trim());
    return true;
  }

  function render(dir) {
    var steps = visible();
    intro.classList.toggle("is-active", pos === -1);
    form.innerHTML = "";
    bar.style.width = (pos < 0 ? 0 : Math.round((pos / steps.length) * 100)) + "%";
    prevBtn.disabled = pos < 0; nextBtn.disabled = pos < 0;
    if (pos < 0) { setTimeout(function () { intro.querySelector(".wl-start").focus(); }, 50); return; }

    var step = steps[pos], n = pos + 1, v = answers[step.id];
    var sec = document.createElement("section");
    sec.className = "wl-screen wl-q is-active " + (dir < 0 ? "from-top" : "from-bottom");
    sec.setAttribute("aria-labelledby", "q-" + step.id);
    var html = '<div class="wl-qhead"><span class="wl-num">' + n + '</span><h2 id="q-' + step.id + '">' + esc(step.title) + (step.required ? '<span class="req" aria-hidden="true">*</span>' : "") + "</h2></div>";
    if (step.note) html += '<p class="wl-note">' + esc(step.note) + "</p>";

    if (step.type === "single" || step.type === "multi") {
      html += '<p class="wl-sub">' + (step.type === "multi" ? esc(step.hint || "Choose as many as you like") : "Choose one") + "</p>";
      html += '<div class="wl-opts" role="' + (step.type === "multi" ? "group" : "radiogroup") + '" aria-labelledby="q-' + step.id + '">';
      step.options.forEach(function (o, i) {
        var on = step.type === "multi" ? (v || []).indexOf(o.value) > -1 : v === o.value;
        html += '<button type="button" class="wl-opt' + (on ? " on" : "") + '" data-v="' + o.value + '" role="' + (step.type === "multi" ? "checkbox" : "radio") + '" aria-checked="' + on + '"><kbd>' + LETTERS[i] + "</kbd>" + esc(o.label) + '<span class="tick" aria-hidden="true">✓</span></button>';
      });
      html += "</div>";
    } else {
      var t = step.type === "email" ? "email" : step.type === "number" ? "text" : "text";
      html += '<input class="wl-input" id="in-' + step.id + '" type="' + t + '"' + (step.type === "number" ? ' inputmode="numeric"' : "") +
        ' placeholder="' + esc(step.placeholder || "") + '"' + (step.autocomplete ? ' autocomplete="' + step.autocomplete + '"' : "") +
        ' aria-labelledby="q-' + step.id + '" value="' + esc(v || "") + '" />';
    }
    if (step.legal) html += '<p class="wl-legal">' + step.legal + "</p>";
    html += '<p class="wl-err" role="alert"></p>';
    html += '<div class="wl-actions"><button type="submit" class="wl-ok">' + (step.submit ? "Submit" : "OK") + ' <span aria-hidden="true">' + (step.submit ? "→" : "✓") + "</span></button>" +
      '<span class="wl-hint">press <kbd>Enter ↵</kbd></span></div>';
    sec.innerHTML = html;
    form.appendChild(sec);

    var input = sec.querySelector(".wl-input");
    if (input) {
      input.addEventListener("input", function () { answers[step.id] = input.value; clearErr(); });
      setTimeout(function () { input.focus({ preventScroll: true }); }, 60);
    } else {
      setTimeout(function () { (sec.querySelector(".wl-opt.on") || sec.querySelector(".wl-opt")).focus({ preventScroll: true }); }, 60);
    }
    sec.querySelectorAll(".wl-opt").forEach(function (b) { b.addEventListener("click", function () { choose(step, b.getAttribute("data-v")); }); });
  }

  function clearErr() { var e = form.querySelector(".wl-err"); if (e) e.textContent = ""; }
  function showErr(step) {
    var e = form.querySelector(".wl-err"); if (!e) return;
    e.textContent = step.type === "email" ? "Please enter a valid email address."
      : step.type === "number" ? "Please enter a number."
      : step.type === "multi" ? "Please choose at least one." : "Please fill this in.";
    var s = form.querySelector(".wl-screen"); s.classList.remove("shake"); void s.offsetWidth; s.classList.add("shake");
  }

  function choose(step, val) {
    clearErr();
    if (step.type === "multi") {
      var arr = (answers[step.id] || []).slice(), i = arr.indexOf(val);
      if (i > -1) arr.splice(i, 1); else arr.push(val);
      answers[step.id] = arr;
      form.querySelectorAll(".wl-opt").forEach(function (b) { var on = arr.indexOf(b.getAttribute("data-v")) > -1; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); });
    } else {
      answers[step.id] = val;
      form.querySelectorAll(".wl-opt").forEach(function (b) { var on = b.getAttribute("data-v") === val; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); if (on) b.classList.add("blink"); });
      if (!step.submit) { busy = true; setTimeout(function () { busy = false; next(); }, 380); }
    }
  }

  function prune() {
    // drop answers for steps that are no longer shown (e.g. role changed)
    var ids = visible().map(function (s) { return s.id; });
    Object.keys(answers).forEach(function (k) { if (ids.indexOf(k) < 0) delete answers[k]; });
  }

  function next() {
    if (pos < 0) { pos = 0; render(1); return; }
    var steps = visible(), step = steps[pos];
    if (!valueOk(step, answers[step.id])) { showErr(step); return; }
    if (step.submit || pos === steps.length - 1) { submit(); return; }
    pos = Math.min(pos + 1, visible().length - 1); render(1);
  }
  function prev() { if (pos < 0) return; pos -= 1; render(-1); }

  function code() { var c = "", a = "abcdefghjkmnpqrstuvwxyz23456789"; for (var i = 0; i < 7; i++) c += a[Math.floor(Math.random() * a.length)]; return c; }

  function submit() {
    if (busy) return; busy = true;
    prune();
    var myCode = code();   // this person's own referral code, saved so referrals can be counted
    var payload = { answers: answers, ref: ctx.ref || null, intent: ctx.intent || null, code: myCode, page: location.href, at: new Date().toISOString() };
    var finish = function (myCode, demo) {
      busy = false;
      bar.style.width = "100%";
      form.innerHTML = ""; prevBtn.disabled = true; nextBtn.disabled = true;
      done.classList.add("is-active");
      var nm = (answers.name || "").trim().split(/\s+/)[0];
      done.querySelector(".wl-name").textContent = nm ? ", " + nm : "";
      done.querySelector(".wl-demo").hidden = !demo;
      done.setAttribute("data-link", location.origin + "/waitlist/?ref=" + myCode);
      done.focus();
    };
    var btn = form.querySelector(".wl-ok"); if (btn) { btn.disabled = true; btn.firstChild.textContent = "Sending "; }
    var host = location.hostname;
    var local = host === "localhost" || host === "127.0.0.1" || host === "";
    var preview = local || host.indexOf("beta.") === 0 || /netlify\.app$/.test(host);
    var keepLocal = function () {
      try { var list = JSON.parse(localStorage.getItem("cuttr_waitlist_preview") || "[]"); list.push(payload); localStorage.setItem("cuttr_waitlist_preview", JSON.stringify(list)); } catch (e) {}
      finish(myCode, true);
    };
    if (local && !ENDPOINT) { setTimeout(keepLocal, 500); return; }

    var request;
    if (ENDPOINT) {
      request = fetch(ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    } else {
      // Netlify Forms: URL-encoded POST with the form name
      var body = new URLSearchParams({ "form-name": "waitlist" });
      Object.keys(answers).forEach(function (k) { body.append(k, Array.isArray(answers[k]) ? answers[k].join(", ") : answers[k]); });
      body.append("ref", ctx.ref); body.append("code", myCode); body.append("intent", ctx.intent); body.append("page", location.href);
      request = fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: body.toString() });
    }
    request
      .then(function (r) { if (!r.ok) throw new Error(r.status); busy = false; finish(myCode, false); })
      .catch(function () {
        // on the private preview only, still show the end screen (clearly marked as not saved)
        if (preview) { keepLocal(); return; }
        busy = false;
        if (btn) { btn.disabled = false; btn.firstChild.textContent = "Submit "; }
        var e = form.querySelector(".wl-err"); if (e) e.textContent = "Something went wrong. Please try again, or write to hello@cuttrlabs.com.";
      });
  }

  // share
  document.querySelector(".wl-share").addEventListener("click", function () {
    var link = done.getAttribute("data-link") || location.origin + "/waitlist/";
    var data = { title: "CûttrLabs Beta Cohort", text: "I just joined the CûttrLabs Beta Cohort waitlist. Join me:", url: link };
    var b = this;
    if (navigator.share) { navigator.share(data).catch(function () {}); return; }
    (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(function () {
      b.firstChild.textContent = "Link copied "; setTimeout(function () { b.firstChild.textContent = "Share Cûttr "; }, 2200);
    }).catch(function () { prompt("Copy your link:", link); });
  });

  // controls
  intro.querySelector(".wl-start").addEventListener("click", next);
  form.addEventListener("submit", function (e) { e.preventDefault(); next(); });
  prevBtn.addEventListener("click", prev);
  nextBtn.addEventListener("click", next);

  document.addEventListener("keydown", function (e) {
    if (done.classList.contains("is-active") || busy) return;
    var inInput = e.target && e.target.classList && e.target.classList.contains("wl-input");
    if (e.key === "Enter" && !e.shiftKey) {
      if (e.target && e.target.classList && e.target.classList.contains("wl-opt")) return; // native click handles it
      e.preventDefault(); next(); return;
    }
    if (inInput || e.metaKey || e.ctrlKey || e.altKey) return;
    if (pos >= 0 && /^[a-j]$/i.test(e.key)) {
      var step = visible()[pos], i = LETTERS.indexOf(e.key.toUpperCase());
      if (step.options && step.options[i]) { e.preventDefault(); choose(step, step.options[i].value); }
    }
  });

  if (ctx.intent === "call") {
    document.querySelector("#wl-intro-title").textContent = "Book a call with Cûttr.";
  }
  render(1);
})();
