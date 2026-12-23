/* Curio: a small ray-marched 3D character. Changes shape, blinks, and its eyes follow the cursor. */
(function(){
var L=document.querySelectorAll('canvas[data-bot]');if(!L.length)return;
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,mx=innerWidth/2,my=innerHeight/2;
addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY},{passive:true});
var VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',
FS='precision highp float;uniform vec2 R,E;uniform float T,B;'+
'mat2 r(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}'+
'float box(vec3 p,vec3 b,float k){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-k;}'+
'float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}'+
'float shp(int i,vec3 p){if(i==0)return length(p)-.92;if(i==1)return box(p,vec3(.5),.28);'+
'if(i==2){vec3 q=p;float d=length(q-vec3(0,.36,0))-.6;d=sm(d,length(q-vec3(.42,-.28,0))-.58,.22);return sm(d,length(q-vec3(-.42,-.28,0))-.58,.22);}'+
'if(i==3){vec2 q=vec2(length(p.xz),p.y+.3);float b=.4;float a=.9165;float k=dot(q,vec2(-b,a));if(k<0.)return length(q)-.68;if(k>a*1.)return length(q-vec2(0.,1.))-.28;return dot(q,vec2(a,b))-.68;}'+
'float a=mod(atan(p.y,p.x)+.5236,1.0472)-.5236,l=length(p.xy);float d=length(p)-.66;for(int j=-1;j<2;j++){float h=a+float(j)*1.0472;d=sm(d,length(vec3(l*cos(h)-.54,l*sin(h),p.z))-.37,.16);}return d*.9;}'+
'vec3 pal(int i){return i==0?vec3(.42,.2,.78):i==1?vec3(.1,.38,.92):i==2?vec3(.98,.7,.1):i==3?vec3(.05,.6,.42):vec3(.95,.36,.1);}'+
'float map(vec3 p){float t=T/5.2;float k=floor(t),f=smoothstep(.68,1.,fract(t));int a=int(mod(k,5.)),b=int(mod(k+1.,5.));return mix(shp(a,p),shp(b,p),f);}'+
'void main(){vec2 u=(gl_FragCoord.xy*2.-R)/R.y;vec3 o=vec3(0,0,4.2),d=normalize(vec3(u*.32,-1.));'+
'float ay=E.x*.3,ax=-E.y*.26;float t=2.6,m=1e3;bool hit=false;'+
'for(int i=0;i<56;i++){vec3 p=o+d*t;p.y-=.05*sin(T*1.6);p.yz*=r(ax);p.xz*=r(ay);float h=map(p);m=min(m,h);if(h<.002){hit=true;break;}t+=h*.9;if(t>6.)break;}'+
'if(!hit){gl_FragColor=vec4(0.);return;}'+
'vec3 P=o+d*t;P.y-=.05*sin(T*1.6);P.yz*=r(ax);P.xz*=r(ay);vec2 e=vec2(.004,0);'+
'vec3 n=normalize(vec3(map(P+e.xyy)-map(P-e.xyy),map(P+e.yxy)-map(P-e.yxy),map(P+e.yyx)-map(P-e.yyx)));'+
'vec3 w=n;w.xz*=r(-ay);w.yz*=r(-ax);float df=max(dot(w,normalize(vec3(-.5,.9,.7))),0.);float fr=pow(1.-max(w.z,0.),2.6);float sp=pow(max(dot(reflect(-normalize(vec3(-.5,.9,.7)),w),vec3(0,0,1)),0.),38.);'+
'float tt=T/5.2,kk=floor(tt),ff=smoothstep(.68,1.,fract(tt));vec3 bc=mix(pal(int(mod(kk,5.))),pal(int(mod(kk+1.,5.))),ff);float am=.5+.5*w.y;vec3 c=bc*(.34+.34*am+.62*df)+sp*.16+fr*mix(bc,vec3(1.),.45)*.34;'+
'if(P.z>0.){vec2 q=P.xy-vec2(E.x,E.y)*.15-vec2(0.,.05);q*=r(-.16);q.x=abs(q.x)-.21;q.y/=max(B,.06);float s=length(max(abs(q)-vec2(.004,.115),0.))-.088;c=mix(c,vec3(.035),smoothstep(.02,0.,s));}'+
'gl_FragColor=vec4(pow(c,vec3(.9)),1.);}';
L.forEach(function(c,ix){
 var g=c.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:true});
 if(!g){c.style.cssText='border-radius:50%;background:radial-gradient(circle at 35% 30%,#8b5cf6,#5b21b6 70%)';return}
 function sh(t,s){var o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o}
 var p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);g.useProgram(p);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'p');g.vertexAttribPointer(g.getAttribLocation(p,'p'),2,g.FLOAT,false,0,0);
 var u={};['R','E','T','B'].forEach(function(k){u[k]=g.getUniformLocation(p,k)});var ex=0,ey=0,on=false,raf=0;
 function draw(ms){var t=still?.4:ms/1000+ix*5,b=c.getBoundingClientRect(),tx=(mx-b.left-b.width/2)/420,ty=-(my-b.top-b.height/2)/420,l=Math.hypot(tx,ty)||1,k=Math.min(l,1)/l;
  if(!still){ex+=(tx*k-ex)*.09;ey+=(ty*k-ey)*.09}var bl=t%4.3,B=bl<.16?Math.abs(bl-.08)/.08:1;
  g.viewport(0,0,c.width,c.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform2f(u.R,c.width,c.height);g.uniform2f(u.E,ex,ey);g.uniform1f(u.T,t);g.uniform1f(u.B,still?1:B);g.drawArrays(g.TRIANGLES,0,3);
  if(on&&!still)raf=requestAnimationFrame(draw)}
 new IntersectionObserver(function(e){on=e[0].isIntersecting;cancelAnimationFrame(raf);if(on)raf=requestAnimationFrame(draw)}).observe(c);
});
})();
