/* Cûgents in 3D. One WebGL context draws every agent in turn and copies it into that agent's own small canvas,
   so a page can hold many. The gaze comes from world.js (--ex, --ey on each .bot): cursor, or the ball on the hills.
   The flat drawing underneath stays as the fallback. */
(function () {
  "use strict";
  var B = [].slice.call(document.querySelectorAll(".bot[data-a3]")); if (!B.length) return;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches, small = matchMedia("(max-width: 700px)").matches;
  var C = document.createElement("canvas"), g = C.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false }); if (!g) return;
  var VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",
  FS = "precision highp float;uniform vec2 R,E;uniform float T,W,B,H;" +
  "mat2 r(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}" +
  "float box(vec3 p,vec3 b,float k){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-k;}" +
  "float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}" +
  "float shp(int i,vec3 p){if(i==0)return length(p)-.92;if(i==1)return box(p,vec3(.5),.28);" +
  "if(i==2){vec3 q=p;float d=length(q-vec3(0,.36,0))-.6;d=sm(d,length(q-vec3(.42,-.28,0))-.58,.22);return sm(d,length(q-vec3(-.42,-.28,0))-.58,.22);}" +
  "if(i==3){vec2 q=vec2(length(p.xz),p.y+.3);float b=.4,a=.9165,k=dot(q,vec2(-b,a));if(k<0.)return length(q)-.68;if(k>a)return length(q-vec2(0.,1.))-.28;return dot(q,vec2(a,b))-.68;}" +
  "float a=mod(atan(p.y,p.x)+.5236,1.0472)-.5236,l=length(p.xy);float d=length(p)-.66;for(int j=-1;j<2;j++){float h=a+float(j)*1.0472;d=sm(d,length(vec3(l*cos(h)-.54,l*sin(h),p.z))-.37,.16);}return d*.9;}" +
  "vec3 pal(int i){return i==0?vec3(.42,.2,.78):i==1?vec3(.1,.38,.92):i==2?vec3(.98,.7,.1):i==3?vec3(.05,.6,.42):vec3(.95,.36,.1);}" +
  "float map(vec3 p){float k=floor(W),f=smoothstep(.7,1.,fract(W));int a=int(mod(k,5.)),b=int(mod(k+1.,5.));if(f<=0.)return shp(a,p);return mix(shp(a,p),shp(b,p),f);}" +
  "vec3 turn(vec3 p,float ax,float ay){p.y-=.05*sin(T*1.6)+H;p.yz*=r(ax);p.xz*=r(ay);return p;}" +
  "void main(){vec2 u=(gl_FragCoord.xy*2.-R)/R.y;vec3 o=vec3(0,0,4.2),d=normalize(vec3(u*.32,-1.));" +
  "float ay=E.x*.36,ax=-E.y*.3,t=2.6,m=1e3,px=1.4/R.y;bool hit=false;" +
  "for(int i=0;i<56;i++){float h=map(turn(o+d*t,ax,ay));m=min(m,h);if(h<.002){hit=true;break;}t+=h*.9;if(t>6.)break;}" +
  "if(!hit){gl_FragColor=vec4(0.);return;}" +
  "vec3 P=turn(o+d*t,ax,ay);vec2 e=vec2(.004,0);" +
  "vec3 n=normalize(vec3(map(P+e.xyy)-map(P-e.xyy),map(P+e.yxy)-map(P-e.yxy),map(P+e.yyx)-map(P-e.yyx)));" +
  "vec3 w=n;w.xz*=r(-ay);w.yz*=r(-ax);vec3 K=normalize(vec3(-.5,.9,.7));float df=max(dot(w,K),0.),fr=pow(1.-max(w.z,0.),2.6),sp=pow(max(dot(reflect(-K,w),vec3(0,0,1)),0.),38.);" +
  "float ff=smoothstep(-.12,.12,smoothstep(.7,1.,fract(W))*2.7-1.35-P.y);vec3 bc=mix(pal(int(mod(floor(W),5.))),pal(int(mod(floor(W)+1.,5.))),ff);float am=.5+.5*w.y;vec3 c=bc*(.34+.34*am+.62*df)+sp*.2+fr*mix(bc,vec3(1.),.5)*.36;" +
  "if(P.z>0.){vec2 q=P.xy-vec2(E.x*.195,E.y*.18)-vec2(0.,.05);q*=r(-.16);q.x=abs(q.x)-.21;q.y/=max(B,.06);float s=length(max(abs(q)-vec2(.004,.115),0.))-.088;c=mix(c,vec3(.035),smoothstep(.02,0.,s));}" +
  "gl_FragColor=vec4(pow(c,vec3(.9)),1.);}";
  function sh(t, s) { var o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); return o; }
  var p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.bindAttribLocation(p, 0, "p"); g.linkProgram(p);
  if (!g.getProgramParameter(p, g.LINK_STATUS)) return;
  g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  var u = {}; ["R", "E", "T", "W", "B", "H"].forEach(function (k) { u[k] = g.getUniformLocation(p, k); });
  var dead = false; C.addEventListener("webglcontextlost", function () { dead = true; B.forEach(function (b) { b.classList.remove("is3"); }); });
  // drawn at 1.5 times its size, then scaled down: smooth edges without multisampling
  var L = B.map(function (b, n) { var c = document.createElement("canvas"); c.className = "a3"; c.width = c.height = 2; b.appendChild(c); return { b: b, c: c, x: c.getContext("2d"), i: +b.dataset.a3, n: n, ex: 0, ey: 0, h: 0, v: 0, on: false, ready: false }; });
  function fit(o) { var w = o.c.clientWidth, d = Math.min(devicePixelRatio || 1, small ? 1.6 : 2), s = Math.max(2, Math.round(w * d)); if (o.c.width !== s) o.c.width = o.c.height = s; o.s = Math.min(620, Math.round(s * (small ? 1.15 : 1.4))); }
  function draw(o, ms) {
    var t = still ? 0 : ms / 1000, q = getComputedStyle(o.b), tx = (parseFloat(o.b.style.getPropertyValue("--ex")) || 0) / 9, ty = -(parseFloat(o.b.style.getPropertyValue("--ey")) || 0) / 7.6;
    if (!still) { o.ex += (tx - o.ex) * .17; o.ey += (ty - o.ey) * .17; }
    var bl = (t + o.n * 1.3) % 4.6, k = bl < .16 ? Math.abs(bl - .08) / .08 : 1;
    g.viewport(0, 0, o.s, o.s); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
    g.uniform2f(u.R, o.s, o.s); g.uniform2f(u.E, o.ex, o.ey); g.uniform1f(u.T, t + o.n * 1.7); g.uniform1f(u.W, o.i + (still ? 0 : t / 6.4)); g.uniform1f(u.B, still ? 1 : k); g.uniform1f(u.H, 0);
    g.drawArrays(g.TRIANGLES, 0, 3);
    o.x.imageSmoothingQuality = "high"; o.x.clearRect(0, 0, o.c.width, o.c.height); o.x.drawImage(C, 0, C.height - o.s, o.s, o.s, 0, 0, o.c.width, o.c.height);
    if (!o.ready) { o.ready = true; o.b.classList.add("is3"); }
  }
  var raf = 0;
  function loop(ms) { raf = 0; if (dead || document.hidden) return; var any = false; L.forEach(function (o) { if (o.on) { any = true; draw(o, ms); } }); if (any && !still) raf = requestAnimationFrame(loop); }
  function wake() { if (!raf) raf = requestAnimationFrame(loop); }
  function size() { L.forEach(fit); var m = Math.max.apply(0, L.map(function (o) { return o.s; })); if (C.width !== m) C.width = C.height = m; wake(); }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { L.forEach(function (o) { if (o.b === e.target) o.on = e.isIntersecting; }); }); wake(); }, { rootMargin: "40px" });
  size(); L.forEach(function (o) { io.observe(o.b); });
  var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 160); }); document.addEventListener("visibilitychange", wake);
})();
