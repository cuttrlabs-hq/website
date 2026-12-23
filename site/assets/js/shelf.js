/* Edu Stacks shelf. Every subject is a fine-line plate drawn in code, like a figure in a good textbook:
   one pale ink, one accent, real structure. Still at rest; it moves while the pointer (or a finger) is on it. */
(function () {
  "use strict";
  var R = document.querySelector(".eds"); if (!R) return;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, PI = Math.PI, T = PI * 2, S = Math.sin, C = Math.cos, x, A, B;
  function mod(a, b) { return ((a % b) + b) % b; }
  function fr(n, f) { for (var i = 0; i < n; i++) f(i); }
  function al(a) { x.globalAlpha = a < 0 ? 0 : a > 1 ? 1 : a; }
  function st(c, w, a) { x.strokeStyle = c; x.lineWidth = w || 1; al(a == null ? 1 : a); }
  function path(P, close, fill) { x.beginPath(); P.forEach(function (p, i) { i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); }); if (close) x.closePath(); fill ? x.fill() : x.stroke(); }
  function ln(a, b, c, d) { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); }
  function ring(X, Y, r, a, b) { x.beginPath(); x.arc(X, Y, r, a || 0, b == null ? T : b); x.stroke(); }
  function dot(X, Y, r, c, a) { al(a == null ? 1 : a); x.fillStyle = c; x.beginPath(); x.arc(X, Y, Math.max(0, r), 0, T); x.fill(); }
  function glow(X, Y, r, c, a) { var g = x.createRadialGradient(X, Y, 0, X, Y, r); g.addColorStop(0, c); g.addColorStop(1, "transparent"); al(a == null ? .5 : a); x.fillStyle = g; x.beginPath(); x.arc(X, Y, r, 0, T); x.fill(); }
  function curve(n, f, close) { var P = []; for (var i = 0; i <= n; i++) P.push(f(i / n)); path(P, close); }
  function p3(X, Y, Z, ry, rx) { var a = X * C(ry) + Z * S(ry), z = -X * S(ry) + Z * C(ry), b = Y * C(rx) - z * S(rx); return [a, b, Y * S(rx) + z * C(rx)]; }
  function sphere(r, ry, rx, m, n) { // wire globe, far side fainter
    fr(m, function (i) { var a = i * PI / m; seg(48, function (u) { var t = u * T; return p3(r * S(t) * C(a), r * C(t), r * S(t) * S(a), ry, rx); }); });
    fr(n, function (i) { var p = (i + 1) * PI / (n + 1); seg(48, function (u) { var t = u * T; return p3(r * S(p) * C(t), r * C(p), r * S(p) * S(t), ry, rx); }); });
  }
  function seg(n, f, w, c) { var o = f(0); for (var i = 1; i <= n; i++) { var q = f(i / n); st(c || A, w || .9, q[2] > 0 ? .72 : .18); ln(o[0], o[1], q[0], q[1]); o = q; } }
  var D = {
    eng: function (t) { // turbine, front on
      glow(0, 0, 70, B, .16); fr(3, function (i) { st(A, i ? .7 : 1.3, i ? .35 : .9); ring(0, 0, 82 - i * 4.5); });
      fr(22, function (i) { var a = i * T / 22 + t * .5; st(i % 11 ? A : B, i % 11 ? .9 : 1.7, i % 11 ? .8 : 1); curve(14, function (u) { var r = 21 + u * 49, q = a + u * u * .75; return [C(q) * r, S(q) * r]; }); });
      st(A, 1.1, .9); ring(0, 0, 20); curve(60, function (u) { var q = u * T * 1.75 - t * .5; return [C(q) * u * 17, S(q) * u * 17]; });
      st(A, .6, .3); fr(36, function (i) { var a = i * T / 36; ln(C(a) * 84, S(a) * 84, C(a) * (i % 3 ? 86.5 : 90), S(a) * (i % 3 ? 86.5 : 90)); });
    },
    med: function (t) { // a heart in contour lines, beating
      var b = 1 + Math.pow(Math.max(0, S(t * 4.4)), 8) * .07; glow(0, 0, 80, B, .3 * b);
      fr(11, function (k) { var h = (k + .5) / 11 * PI - PI / 2, s = C(h) * b, z = S(h); st(k === 5 ? B : A, k === 5 ? 1.7 : .85, .3 + .6 * Math.abs(C(h)));
        curve(80, function (u) { var a = u * T; return [(16 * Math.pow(S(a), 3) * 4.3) * s + z * 15, -(13 * C(a) - 5 * C(2 * a) - 2 * C(3 * a) - C(4 * a)) * 4.3 * s + z * 5 - 4]; }); });
      st(A, .7, .4); fr(9, function (i) { ln(-80 + i * 20, 84, -80 + i * 20, i % 4 ? 81 : 77); }); ln(-80, 84, 80, 84);
    },
    ai: function (t) {
      var L = [4, 6, 6, 3], P = L.map(function (n, i) { return Array.from({ length: n }, function (_, k) { return [(i - 1.5) * 46, (k - (n - 1) / 2) * (i === 3 ? 34 : 25)]; }); });
      for (var i = 0; i < 3; i++) P[i].forEach(function (p, a) { P[i + 1].forEach(function (q, b) { var hot = (a * 3 + b * 5 + i) % 7 === 0; st(hot ? B : A, hot ? 1.3 : .55, hot ? .95 : .2); ln(p[0], p[1], q[0], q[1]); if (hot) { var u = mod(t * .6 + a * .23 + b * .31, 1); dot(p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, 1.9, "#fff"); } }); });
      P.forEach(function (l, i) { l.forEach(function (p, k) { var v = .5 + .5 * S(t * 1.7 + i * 1.9 + k * 2.4); if (v > .55) glow(p[0], p[1], 12, B, .5 * v); dot(p[0], p[1], 3.1, v > .55 ? "#fff" : A); st(A, .7, .5); ring(p[0], p[1], 5.6); }); });
    },
    mte: function (t) { // ridge lines of sound
      fr(17, function (k) { var y = -70 + k * 9.4, P = []; for (var i = -80; i <= 80; i += 2) { var e = Math.exp(-i * i / 900), n = S(i * .31 + k * 2.1 + t * 1.4) + S(i * .17 - k * 1.3 + t) * .9 + S(i * .53 + k * 4.7 - t * 1.9) * .5; P.push([i, y - e * Math.abs(n) * 17]); }
        x.save(); x.globalCompositeOperation = "destination-out"; al(1); path(P.concat([[80, y + 9], [-80, y + 9]]), true, true); x.restore(); st(k === 8 ? B : A, k === 8 ? 1.8 : 1, k === 8 ? 1 : .3 + .6 * k / 17); path(P); });
    },
    biz: function (t) {
      st(A, .5, .2); fr(6, function (i) { ln(-80, 62 - i * 25, 80, 62 - i * 25); });
      var v = [18, 30, 26, 44, 40, 60, 54, 78, 72, 98, 106], X = function (i) { return -76 + i * 15.2; }, Y = function (i) { return 58 - v[i] - S(t * 1.6 + i * .9) * 3; };
      fr(11, function (i) { var up = i % 2 || i > 9, h = 11 + (i * 5 % 9); st(up ? B : A, .8, .8); ln(X(i), Y(i) - h - 6, X(i), Y(i) + h + 6); al(up ? .95 : .3); x.fillStyle = up ? B : A; x.fillRect(X(i) - 3.6, Y(i) - h * .7, 7.2, h * 1.4); });
      st("#fff", 1.4, .95); path(v.map(function (_, i) { return [X(i), Y(i) - 26 + i]; })); glow(X(10), Y(10) - 16, 16, B, .8); dot(X(10), Y(10) - 16, 3, "#fff");
    },
    qua: function (t) { // Bloch sphere
      sphere(72, t * .25 + .4, .42, 4, 3); st(A, .7, .45); x.setLineDash([3, 4]); ln(0, -88, 0, 88); x.setLineDash([]);
      var a = t * .9 + .8, v = p3(72 * S(.85) * C(a), -72 * C(.85), 72 * S(.85) * S(a), .4, .42); fr(24, function (i) { var q = a - i * .07, w = p3(72 * S(.85) * C(q), -72 * C(.85), 72 * S(.85) * S(q), .4, .42); dot(w[0], w[1], 1.3, B, .8 * (1 - i / 24)); });
      st(B, 2); ln(0, 0, v[0], v[1]); glow(v[0], v[1], 18, B, .8); dot(v[0], v[1], 3.6, "#fff"); dot(0, 0, 2.2, A);
    },
    ast: function (t) { // black hole with a bent disc
      glow(0, 0, 88, B, .34); fr(3, function (k) { st(k ? A : "#fff", k ? .8 : 1.8, k ? .5 - k * .12 : .95); ring(0, 0, 31 + k * 2.6); });
      fr(26, function (i) { var r = 40 + i * 1.95; st(i % 6 ? A : B, .8, .75 * (1 - i / 30)); x.beginPath(); x.ellipse(0, 0, r, r * .2, -.16, .12 * PI, .88 * PI); x.stroke(); al(.45 * (1 - i / 30)); x.beginPath(); x.ellipse(0, 0, r, r * .2, -.16, 1.17 * PI, 1.36 * PI); x.stroke(); x.beginPath(); x.ellipse(0, 0, r, r * .2, -.16, 1.64 * PI, 1.83 * PI); x.stroke(); });
      fr(26, function (i) { var r = 42 + mod(i * 7.7, 46), a = i * 2.4 + t * 40 / r, X = C(a) * r, Y = S(a) * r * .2; if (S(a) < 0 && Math.abs(X) < 34) return; dot(X * C(.16) + Y * S(.16), -X * S(.16) + Y * C(.16), 1.1, "#fff", .8); });
      fr(20, function (i) { dot(mod(i * 53, 176) - 88, mod(i * 37, 164) - 82, .7, A, .5); });
    },
    sus: function (t) { // leaf and its veins
      var w = S(t * 1.1) * .06; x.save(); x.rotate(.5 + w); glow(0, 0, 70, B, .2);
      var E = function (u, s) { var y = 78 - u * 156, W = S(Math.pow(u, .8) * PI) * 41 * (1 - u * .16); return [s * W, y]; };
      st(A, 1.3, .95); [1, -1].forEach(function (s) { curve(40, function (u) { return E(u, s); }); }); st(B, 1.7); ln(0, 90, 0, -76);
      fr(10, function (i) { [1, -1].forEach(function (s) { var u = .1 + i * .083, y = 78 - u * 156, q = E(Math.min(.98, u + .15), s); st(A, .9, .75); x.beginPath(); x.moveTo(0, y); x.quadraticCurveTo(q[0] * .55, y - 7, q[0] * .97, q[1]); x.stroke(); fr(4, function (k) { var f = .25 + k * .18, X = q[0] * f, Y = y + (q[1] - y) * f - 3; st(A, .45, .4); ln(X, Y, X + s * 5, Y - 9); }); }); }); x.restore();
    },
    neu: function (t) { // a neuron
      glow(0, -14, 40, B, .5); var n = 0; (function br(X, Y, a, l, d) { var bend = S(n++ * 12.9) * .3, X2 = X + C(a + bend) * l, Y2 = Y + S(a + bend) * l; st(d > 3 ? B : A, d * .42 + .3, .35 + d * .14); x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + C(a) * l * .6, Y + S(a) * l * .6, X2, Y2); x.stroke(); if (d > 1) { br(X2, Y2, a - .44, l * .72, d - 1); br(X2, Y2, a + .4, l * .74, d - 1); } else dot(X2, Y2, 1.2, A, .8); if (d === 5) return; });
      fr(6, function (i) { var a = -PI / 2 + (i - 2.5) * .82; (function br(X, Y, a, l, d) { var b = S(++n * 12.9) * .34, X2 = X + C(a + b) * l, Y2 = Y + S(a + b) * l; st(A, d * .5, .3 + d * .2); ln(X, Y, X2, Y2); if (d > 1) { br(X2, Y2, a - .5, l * .7, d - 1); br(X2, Y2, a + .42, l * .74, d - 1); } else dot(X2, Y2, 1.1, A, .9); })(C(a) * 9, -14 + S(a) * 9, a, 24, 3); });
      var ax = function (u) { return [S(u * 5) * 7, -4 + u * 90]; }; st(B, 2.2); curve(40, ax); fr(5, function (i) { var a = ax(.16 + i * .17), b = ax(.27 + i * .17); st(A, 5.4, .32); ln(a[0], a[1], b[0], b[1]); });
      var f = ax(mod(t * .7, 1)); glow(f[0], f[1], 12, "#fff", .8); dot(0, -14, 9.5, B); dot(0, -14, 3.6, "#fff");
    },
    gen: function (t) { // double helix
      x.save(); x.rotate(.42); fr(19, function (i) { var y = -88 + i * 9.8, a = i * .46 + t * .9, g = i === 9 || i === 10, X = C(a) * 32, z = S(a); if (!g) { st(A, .9, .28 + .3 * Math.abs(C(a))); ln(X, y, -X, y); } dot(X + (g ? 9 : 0), y, 2.2 + z * .9, g ? "#fff" : B, .6 + z * .4); dot(-X - (g ? 9 : 0), y, 2.2 - z * .9, g ? "#fff" : A, .6 - z * .4); });
      [0, PI].forEach(function (o, k) { st(k ? A : B, 1.5, .95); curve(90, function (u) { var y = -92 + u * 184; return [C((y + 88) / 9.8 * .46 + t * .9 + o) * 32, y]; }); }); glow(0, 5, 26, "#fff", .22); x.restore();
    },
    rob: function (t) { // arm, drawn as linkage
      var a = -2 + S(t * .9) * .25, b = a + 1.45 + S(t * .9 + 1) * .35, O = [-26, 58], P = [O[0] + C(a) * 66, O[1] + S(a) * 66], Q = [P[0] + C(b) * 60, P[1] + S(b) * 60];
      st(A, .6, .3); x.setLineDash([2, 4]); ring(O[0], O[1], 66, -2.5, -1.2); ring(O[0], O[1], 118, -1.75, -.5); x.setLineDash([]);
      function link(p, q, r1, r2) { var g = Math.atan2(q[1] - p[1], q[0] - p[0]); st(A, 1.1, .95); x.beginPath(); x.arc(p[0], p[1], r1, g + PI / 2, g - PI / 2); x.arc(q[0], q[1], r2, g - PI / 2, g + PI / 2); x.closePath(); x.stroke(); al(.08); x.fillStyle = A; x.fill(); st(A, .6, .4); ln(p[0], p[1], q[0], q[1]); }
      link(O, P, 14, 10); link(P, Q, 9.5, 6.5); [[O, 6.5], [P, 5], [Q, 3.4]].forEach(function (q) { dot(q[0][0], q[0][1], q[1], B); st(A, .8, .8); ring(q[0][0], q[0][1], q[1] + 2.6); });
      x.save(); x.translate(Q[0], Q[1]); x.rotate(b); var o = .42 + .2 * S(t * 1.8); [1, -1].forEach(function (s) { st(A, 1.6, .95); path([[6, 0], [6 + C(o) * 13, s * S(o) * 13], [6 + C(o) * 13 + 10, s * (S(o) * 13 - 3)]]); }); x.restore();
      st(A, 1.2, .9); path([[-54, 82], [-44, 72], [-8, 72], [2, 82]], true); st(A, .6, .35); ln(-84, 82, 84, 82); fr(14, function (i) { ln(-80 + i * 12, 82, -85 + i * 12, 88); });
    },
    des: function (t) { // construction drawing
      var s = S(t * .8) * 4; st(A, .5, .28); ln(-86, 0, 86, 0); ln(0, -86, 0, 86); ln(-70, -70, 70, 70); ln(70, -70, -70, 70); [70, 43.3, 26.7].forEach(function (r) { st(A, .7, .42); ring(0, 0, r); }); x.strokeRect(-70, -70, 140, 140);
      st(B, 2.2); x.beginPath(); x.moveTo(-70, 43); x.bezierCurveTo(-40, -96 + s, 34, 90 - s, 70, -43); x.stroke(); st("#fff", .9, .8); ln(-70, 43, -40, -72 + s); ln(70, -43, 34, 68 - s);
      [[-40, -72 + s], [34, 68 - s]].forEach(function (p) { dot(p[0], p[1], 3.4, "#fff"); }); [[-70, 43], [70, -43]].forEach(function (p) { al(1); x.fillStyle = "#fff"; x.fillRect(p[0] - 3.4, p[1] - 3.4, 6.8, 6.8); });
    },
    cli: function (t) { // warming record
      var c = ["#2f6fb5", "#5f9bd0", "#9cc3e2", "#d3e2ec", "#f3d9c6", "#f4b394", "#ea7f5b", "#d0452f"];
      fr(33, function (i) { var v = i / 32 * 6.2 + S(i * 2.3) * .9 + S(i * 5.1) * .5 + .4, h = 46 + v * 6 + S(t * 1.3 + i * .5) * 2.5; al(.92); x.fillStyle = c[Math.max(0, Math.min(7, Math.round(v)))]; x.fillRect(-82 + i * 5, -h, 3.3, h * 2); });
      st("#fff", 1.4, .95); curve(64, function (u) { return [-80 + u * 160, 24 - u * u * 52 + S(u * 31) * 4 + S(u * 12) * 5]; }); dot(80, -28, 3, "#fff");
    },
    men: function (t) { // console rotary and grooves
      fr(24, function (i) { st(i === 12 ? B : A, i === 12 ? 1.5 : .55, i === 12 ? .95 : .2 + .5 * Math.pow(Math.abs(S(i * 1.7)), 2)); curve(120, function (u) { var a = u * T, r = 30 + i * 2.3 + S(a * 18 + i + t * 2) * .5 * (i % 4 === 0 ? 2 : .6); return [C(a) * r, S(a) * r]; }); });
      dot(0, 0, 25, B, .92); dot(0, 0, 2.6, "#111"); st("#241505", .9, .5); ring(0, 0, 19); ring(0, 0, 12); var q = -.9 + S(t * .3) * .05; st("#fff", 1.6, .95); path([[84, -80], [74, -28], [C(q + 1.1) * 58, S(q + 1.1) * 58]]); dot(84, -80, 4.4, A);
    },
    spc: function (t) { // transfer orbit
      dot(-20, 14, 25, A, .14); fr(9, function (i) { var h = (i - 4) / 4.6, w = Math.sqrt(1 - h * h) * 25; st(A, .7, .55); x.beginPath(); x.ellipse(-20, 14 + h * 25, w, w * .22, 0, 0, PI); x.stroke(); }); st(A, 1.2, .95); ring(-20, 14, 25);
      st(A, .7, .4); x.setLineDash([2, 4]); ring(-20, 14, 44); ring(-20, 14, 94, -1.9, .55); x.setLineDash([]); st(B, 1.7); x.beginPath(); x.ellipse(4.2, -.9, 70, 58, -.55, PI * 1.02, PI * 1.98); x.stroke();
      var a = PI * (1.02 + .96 * mod(t * .22 + .55, 1)), X = C(a) * 70, Y = S(a) * 58, x1 = 4.2 + X * C(.55) + Y * S(.55), y1 = -.9 - X * S(.55) + Y * C(.55); glow(x1, y1, 16, B, .9); dot(x1, y1, 3, "#fff"); fr(24, function (i) { dot(mod(i * 47, 176) - 88, mod(i * 31, 166) - 84, .8, A, .3 + .4 * mod(i * .37, 1)); });
    },
    flu: function (t) { fr(15, function (k) { var h = k / 14; st(k === 7 ? "#fff" : k % 2 ? B : A, k === 7 ? 1.5 : .8, k === 7 ? .95 : .55); curve(80, function (u) { var i = u * 168 - 84, e = Math.pow(C(i / 84 * PI / 2), 1.3); return [i, S(i * .05 + t * 1.3 + h * 2.3) * 58 * e * (1 - h * 1.75)]; }); }); },
    ent: function (t) { // many paths, one taken
      fr(27, function (i) { var y = (i - 13) * 5.6, h = i === 7; if (h) return; st(A, .7, .32); x.beginPath(); x.moveTo(-82, 40); x.bezierCurveTo(-26, 40, -8, y * 1.05, 82, y * 1.12); x.stroke(); dot(82, y * 1.12, 1.1, A, .6); });
      var y = -6 * 5.6 * 1.12, P = function (u) { var v = 1 - u; return [v * v * v * -82 + 3 * v * v * u * -26 + 3 * v * u * u * -8 + u * u * u * 82, v * v * v * 40 + 3 * v * v * u * 40 + 3 * v * u * u * y + u * u * u * y]; }; st(B, 2.3); curve(40, P); var q = P(mod(t * .35 + .72, 1)); glow(q[0], q[1], 18, B, .9); dot(q[0], q[1], 3.2, "#fff"); dot(-82, 40, 4, "#fff");
    },
    bci: function (t) { // electrodes, seen from above
      st(A, 1.2, .9); x.beginPath(); x.ellipse(0, 4, 66, 78, 0, 0, T); x.stroke(); path([[-9, -73], [0, -86], [9, -73]]); st(A, .5, .28); [.3, .58, .84].forEach(function (k) { x.beginPath(); x.ellipse(0, 4, 66 * k, 78 * k, 0, 0, T); x.stroke(); }); ln(0, -74, 0, 82); ln(-66, 4, 66, 4);
      var E = []; [[1, 0], [6, .3], [10, .58], [14, .84]].forEach(function (r) { fr(r[0], function (i) { var a = i * T / r[0] + r[1] * 2; E.push([C(a) * 66 * r[1], 4 + S(a) * 78 * r[1]]); }); });
      E.forEach(function (p, i) { E.forEach(function (q, k) { if (k > i && Math.hypot(p[0] - q[0], p[1] - q[1]) < 27) { st(A, .5, .24); ln(p[0], p[1], q[0], q[1]); } }); }); E.forEach(function (p, i) { var v = Math.pow(.5 + .5 * S(t * 2 + p[0] * .05 + p[1] * .035), 3); glow(p[0], p[1], 15, B, v * .7); dot(p[0], p[1], 2.5, v > .4 ? "#fff" : B); });
    },
    aer: function (t) { // streamlines over a wing section
      var F = function (X) { var u = (X + 58) / 116; return u < 0 || u > 1 ? 0 : 22 * (1.35 * Math.sqrt(u) - .55 * u - .95 * u * u + .15 * u * u * u) * 1.5; }; x.save(); x.rotate(-.1);
      fr(15, function (k) { var y = (k - 7) * 11.4, s = y <= 0 ? -1 : 1; if (k === 7) return; st(k === 6 || k === 5 ? B : A, k === 6 || k === 5 ? 1.5 : .8, .8 - Math.abs(y) / 150); x.setLineDash([34, 7]); x.lineDashOffset = -t * 46 - k * 9; curve(60, function (u) { var X = -90 + u * 180, e = Math.exp(-Math.abs(y) / 42); return [X, y + s * F(X) * (s < 0 ? 1.05 : .3) * e]; }); }); x.setLineDash([]);
      var P = []; fr(41, function (i) { var X = -58 + i * 2.9; P.push([X, -F(X)]); }); for (var i = 40; i >= 0; i--) { var X = -58 + i * 2.9; P.push([X, F(X) * .26]); } al(1); x.fillStyle = A; path(P, true, true); st("#0b2738", .8, .55); fr(7, function (i) { var X = -40 + i * 13; ln(X, -F(X) + 1, X, F(X) * .26 - 1); }); x.restore();
    },
    syn: function (t) { // a honeycomb of parts
      for (var q = -4; q <= 4; q++) for (var r = -4; r <= 4; r++) { var X = (q + r / 2) * 27, Y = r * 23.4, d = Math.hypot(X, Y); if (d > 80) continue; var v = Math.pow(.5 + .5 * S(t * 1.2 - d * .06 + q), 2), h = (q * 3 + r * 5 + 40) % 7 === 0, P = []; fr(6, function (k) { P.push([X + C(k * PI / 3 + PI / 6) * 14.4, Y + S(k * PI / 3 + PI / 6) * 14.4]); }); if (h) { al(.85); x.fillStyle = B; path(P, true, true); } st(A, h ? 1.3 : .8, h ? 1 : .22 + v * .5); path(P, true); dot(X, Y, h ? 3 : 1.3, h ? "#1c2a10" : A, h ? 1 : .6); }
    },
    agi: function (t) { // every point linked to its neighbours
      var P = []; fr(120, function (i) { var y = 1 - 2 * (i + .5) / 120, r = Math.sqrt(1 - y * y), a = i * 2.39996; P.push(p3(C(a) * r * 76, y * 76, S(a) * r * 76, t * .35, .3)); }); glow(0, 0, 80, B, .22);
      P.forEach(function (p, i) { for (var k = 1; k < 22; k++) { var q = P[i + k]; if (q && Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 26) { st(p[2] > 0 ? A : B, .6, p[2] > 0 ? .5 : .16); ln(p[0], p[1], q[0], q[1]); } } }); P.forEach(function (p, i) { dot(p[0], p[1], p[2] > 0 ? 1.7 : 1, i % 9 ? A : B, p[2] > 0 ? 1 : .35); });
    },
    psy: function (t) { // two minds, one interference
      [-24, 24].forEach(function (X, s) { fr(13, function (i) { var r = 5 + i * 5 + mod(t * 3, 5); if (r > 66) return; st(s ? B : A, 1, .95 * (1 - r / 76)); ring(X, 0, r); }); dot(X, 0, 3, s ? B : "#fff"); });
    },
    agt: function (t) { // one conductor, many workers
      glow(0, 0, 44, B, .5); [30, 53, 76].forEach(function (r, k) { st(A, .6, .35); ring(0, 0, r); fr(3 + k * 2, function (i) { var a = i * T / (3 + k * 2) + t * (.5 - k * .13) * (k % 2 ? -1 : 1) + k, X = C(a) * r, Y = S(a) * r; if ((i + k) % 2 === 0) { st(B, .9, .7); ln(0, 0, X, Y); var u = mod(t * .7 + i * .37, 1); dot(X * u, Y * u, 1.6, "#fff"); } dot(X, Y, 4.6, "#10193a"); st((i + k) % 2 ? A : "#fff", 1.2, .95); ring(X, Y, 4.6); dot(X, Y, 1.7, (i + k) % 2 ? A : B); }); }); dot(0, 0, 10, "#fff"); dot(-3.2, 0, 1.7, "#10193a"); dot(3.2, 0, 1.7, "#10193a");
    },
    bio: function (t) { // a cell in section
      function w(r, k, s) { return function (u) { var a = u * T, q = r + S(a * 3 + t * .8 + k) * 2.4 + S(a * 5 - t * .6) * 1.6; return [C(a) * q * (s || 1), S(a) * q]; }; } glow(0, 0, 80, B, .16); st(A, 1.3, .95); curve(90, w(80, 0)); st(A, .7, .5); curve(90, w(75.5, 0));
      fr(80, function (i) { var p = w(77.8, 0)(i / 80); dot(p[0], p[1], .9, A, .7); }); x.save(); x.translate(14, -8); fr(4, function (i) { st(i ? B : A, i ? .7 : 1.2, .9 - i * .17); curve(60, w(29 - i * 4.4, 1)); }); dot(5, 2, 6.5, B); x.restore();
      [[-42, -30, .5], [-46, 26, -.5], [18, 48, .1], [48, 34, -.8]].forEach(function (m, i) { x.save(); x.translate(m[0], m[1] + S(t + i) * 2); x.rotate(m[2]); st(A, 1, .85); x.beginPath(); x.ellipse(0, 0, 15, 7.4, 0, 0, T); x.stroke(); st(A, .7, .6); curve(30, function (u) { return [-12 + u * 24, S(u * PI * 7) * 3.8]; }); x.restore(); }); fr(22, function (i) { var a = i * 2.4, r = 38 + mod(i * 11, 30); dot(C(a) * r, S(a) * r, 1.1, A, .55); });
    },
    spa: function (t) { // a room in perspective
      st(A, .5, .3); fr(9, function (i) { ln((i - 4) * 9, 26, (i - 4) * 34, 84); }); fr(6, function (i) { var u = i / 5; ln(-36 - u * u * 60, 26 + u * u * 58, 36 + u * u * 60, 26 + u * u * 58); });
      [[46, 1, A, 1.1], [24, -1.6, B, 1.7]].forEach(function (q) { var V = []; fr(8, function (i) { V.push(p3(((i & 1) * 2 - 1) * q[0], (((i >> 1) & 1) * 2 - 1) * q[0], (((i >> 2) & 1) * 2 - 1) * q[0], t * .4 * q[1] + .6, .5)); }); fr(8, function (i) { [1, 2, 4].forEach(function (k) { if (!(i & k)) { st(q[2], q[3], V[i][2] + V[i | k][2] > 0 ? 1 : .3); ln(V[i][0], V[i][1] - 14, V[i | k][0], V[i | k][1] - 14); } }); }); V.forEach(function (p) { dot(p[0], p[1] - 14, 1.8, "#fff", p[2] > 0 ? 1 : .4); }); });
    },
    ene: function (t) { // field lines
      glow(0, 0, 60, B, .4); fr(9, function (i) { [1, -1].forEach(function (s) { var r = 14 + i * 9.4; st(i % 3 ? A : B, i % 3 ? .8 : 1.4, .9 - i * .07); curve(50, function (u) { var a = u * PI, q = r * S(a) * S(a); return [s * (q * S(a) * 1.05 + 5), -C(a) * q * 1.5 - C(a) * 16]; }); var a = PI * mod(t * .22 + i * .31, 1), q = r * S(a) * S(a); dot(s * (q * S(a) * 1.05 + 5), -C(a) * q * 1.5 - C(a) * 16, 1.7, "#fff"); }); }); st("#fff", 1.2, .95); x.beginPath(); x.roundRect(-5, -20, 10, 40, 5); x.stroke(); al(.9); x.fillStyle = B; x.beginPath(); x.roundRect(-5, -20, 10, 20, [5, 5, 0, 0]); x.fill();
    },
    fut: function (t) { // horizon
      x.save(); x.beginPath(); x.rect(-96, -92, 192, 100); x.clip(); var g = x.createLinearGradient(0, -52, 0, 10); g.addColorStop(0, A); g.addColorStop(1, B); al(1); x.fillStyle = g; x.beginPath(); x.arc(0, 2, 50, 0, T); x.fill(); x.globalCompositeOperation = "destination-out"; fr(6, function (i) { x.fillRect(-60, -24 + i * 6.4, 120, .7 + i * .55); }); x.restore();
      st(A, .7, .5); fr(17, function (i) { ln((i - 8) * 7, 9, (i - 8) * 36, 88); }); fr(8, function (i) { var u = mod(i / 8 + t * .14, 1); st(A, .8, Math.min(1, u * 3) * .8); ln(-94, 9 + u * u * 78, 94, 9 + u * u * 78); }); st(B, 1.6); ln(-94, 9, 94, 9);
    },
    mor: function (t) { fr(81, function (i) { var X = (i % 9 - 4) * 18, Y = ((i / 9 | 0) - 4) * 18, p = (i % 9 === 4 && Math.abs((i / 9 | 0) - 4) < 3) || ((i / 9 | 0) === 4 && Math.abs(i % 9 - 4) < 3), v = .5 + .5 * S(t * 2 - Math.hypot(X, Y) * .05); dot(X, Y, p ? 4 + v * 1.3 : 1.4, p ? "#fff" : B, p ? 1 : .3 + v * .5); }); }
  };
  var L = [].slice.call(R.querySelectorAll("canvas")).map(function (c, i) { return { c: c, el: c.parentNode, k: c.dataset.k, a: c.dataset.a, b: c.dataset.b, t: 1.35 + i * .37, v: 0, on: false, ready: false }; }), busy = false, last = 0;
  function draw(o) {
    var d = Math.min(devicePixelRatio || 1, 2), w = o.c.clientWidth, h = o.c.clientHeight; if (!w) return;
    if (o.c.width !== Math.round(w * d)) { o.c.width = Math.round(w * d); o.c.height = Math.round(h * d); }
    x = o.c.getContext("2d"); A = o.a; B = o.b; var s = w / 216; x.setTransform(d * s, 0, 0, d * s, 0, 0); al(1); x.clearRect(0, 0, 216, h / s); x.translate(108, h / s * .4); x.lineJoin = "round"; x.lineCap = "round"; D[o.k](o.t); al(1); o.ready = true;
  }
  function loop(n) { var dt = Math.min(.05, (n - last) / 1000), any = false; last = n; L.forEach(function (o) { o.v += ((o.on ? 1 : 0) - o.v) * Math.min(1, dt * (o.on ? 9 : 4)); if (o.on || o.v > .01) { any = true; o.t += dt * o.v; draw(o); } else o.v = 0; }); busy = any; if (any) requestAnimationFrame(loop); }
  function play(o, v) { if (still) return; o.on = v; if (v && !busy) { busy = true; last = performance.now(); requestAnimationFrame(loop); } }
  var io = new IntersectionObserver(function (e) { e.forEach(function (q) { if (q.isIntersecting) L.forEach(function (o) { if (o.c === q.target && !o.ready) draw(o); }); }); }, { rootMargin: "400px 600px" });
  var moved = false;
  L.forEach(function (o) {
    io.observe(o.c); o.el.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") play(o, true); }); o.el.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") play(o, false); });
    o.el.addEventListener("click", function () { if (moved || !matchMedia("(hover: none)").matches) return; L.forEach(function (q) { if (q !== o) { play(q, false); q.el.classList.remove("lit"); } }); var v = !o.on; play(o, v); o.el.classList.toggle("lit", v); });
  });
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(function () { L.forEach(function (o) { if (o.ready) draw(o); }); }, 150); });
  /* drag with a little weight behind it; wheel, touch and keys use the browser's own scrolling */
  var sc = R.querySelector(".eds-s"), dn = false, sx, sl, vx = 0, lx, lt, raf;
  sc.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse" || e.button) return; dn = true; moved = false; sx = lx = e.clientX; sl = sc.scrollLeft; lt = performance.now(); vx = 0; cancelAnimationFrame(raf); });
  addEventListener("pointermove", function (e) { if (!dn) return; var d = e.clientX - sx; if (Math.abs(d) > 5 && !moved) { moved = true; R.classList.add("drag"); } if (moved) { sc.scrollLeft = sl - d; var n = performance.now(); if (n > lt) { vx = vx * .6 + (lx - e.clientX) / (n - lt) * .4; lx = e.clientX; lt = n; } } });
  function up() { if (!dn) return; dn = false; R.classList.remove("drag"); if (performance.now() - lt > 80) vx = 0; if (moved && !still) { var p = performance.now(); (function g(n) { var d = Math.min(32, Math.max(0, n - p)); p = n; sc.scrollLeft += vx * d; vx *= Math.pow(.995, d); if (Math.abs(vx) > .02) raf = requestAnimationFrame(g); })(p); } setTimeout(function () { moved = false; }, 0); }
  addEventListener("pointerup", up); addEventListener("pointercancel", up);
  var bt = R.querySelectorAll("[data-go-shelf]"); function ends() { bt[0].disabled = sc.scrollLeft < 4; bt[1].disabled = sc.scrollLeft > sc.scrollWidth - sc.clientWidth - 4; }
  bt.forEach(function (b) { b.addEventListener("click", function () { cancelAnimationFrame(raf); sc.scrollBy({ left: +b.dataset.goShelf * Math.max(240, sc.clientWidth * .7), behavior: still ? "auto" : "smooth" }); }); }); sc.addEventListener("scroll", ends, { passive: true }); ends();
})();
