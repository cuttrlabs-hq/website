/* CuttrLabs landing page: nav, reveal, hero parallax. No dependencies. */
(function () {
  document.documentElement.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // sticky nav border
  var nav = document.querySelector(".nav");
  var onScroll = function () { nav && nav.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // mobile menu
  var tog = document.querySelector(".nav-toggle"), menu = document.getElementById("mnav");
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

  // disabled "soon" links
  document.querySelectorAll("a.soon").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); }); });

  // reveal on scroll (+ graph draw)
  var targets = document.querySelectorAll(".reveal, .feature");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    targets.forEach(function (t, i) { t.style.transitionDelay = (t.classList.contains("reveal") ? Math.min(i, 5) * 70 : 0) + "ms"; io.observe(t); });
  } else { targets.forEach(function (t) { t.classList.add("in"); }); }

  // hero landscape: gentle rise + zoom as you scroll
  var land = document.querySelector(".hero-land");
  if (land && !reduce) {
    var ticking = false;
    var update = function () {
      var y = Math.min(window.scrollY, 900);
      land.style.setProperty("--py", (-y * 0.12).toFixed(1) + "px");
      land.style.setProperty("--ps", (1 + y * 0.00012).toFixed(4));
      ticking = false;
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  }
})();
