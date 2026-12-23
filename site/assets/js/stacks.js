/* Edu Stacks shelf: every poster is drawn in code. Still at rest, it plays only while the pointer (or finger) is on it. */
(function(){
var R=document.querySelector('[data-shelf]');if(!R)return;
var still=matchMedia('(prefers-reduced-motion:reduce)').matches,PI=Math.PI,T=PI*2,S=Math.sin,C=Math.cos,x,A,B,K;
function ci(X,Y,r,f){x.beginPath();x.arc(X,Y,Math.max(0,r),0,T);if(f){x.fillStyle=f;x.fill()}else x.stroke()}
function li(){x.beginPath();x.moveTo(arguments[0],arguments[1]);for(var i=2;i<arguments.length;i+=2)x.lineTo(arguments[i],arguments[i+1]);x.stroke()}
function st(c,w){x.strokeStyle=c;x.lineWidth=w||2}
function fr(n,f){for(var i=0;i<n;i++)f(i)}
function rr(X,Y,w,h,r,f){x.beginPath();x.roundRect(X,Y,w,h,r);x.fillStyle=f;x.fill()}
function mod(a,b){return((a%b)+b)%b}
function gear(X,Y,r,n,a,c){x.save();x.translate(X,Y);x.rotate(a);x.fillStyle=c;x.beginPath();fr(n,function(i){var s=T/n,b=i*s;x.arc(0,0,r,b,b+s*.5);x.arc(0,0,r*.8,b+s*.56,b+s*.94)});x.closePath();x.fill();ci(0,0,r*.34,K);x.restore()}
function net(L,t){var P=L.map(function(n,i){return Array.from({length:n},function(_,k){return[(i-(L.length-1)/2)*52,(k-(n-1)/2)*36]})});for(var i=0;i<P.length-1;i++)P[i].forEach(function(p,a){P[i+1].forEach(function(q,b){st(B,1.2);x.globalAlpha=.45;li(p[0],p[1],q[0],q[1]);x.globalAlpha=1;var u=mod(t*.7+a*.23+b*.31+i*.5,1);if((a+b)%2==0)ci(p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u,2.6,A)})});P.forEach(function(l){l.forEach(function(p){ci(p[0],p[1],8,A)})})}
function cube(s,t){var V=[];fr(8,function(i){var a=(i&1)*2-1,b=((i>>1)&1)*2-1,c=((i>>2)&1)*2-1,X=a*C(t)-c*S(t),Z=a*S(t)+c*C(t),Y=b*C(.6)-Z*S(.6);V.push([X*s,Y*s])});fr(8,function(i){[1,2,4].forEach(function(k){if(!(i&k))li(V[i][0],V[i][1],V[i|k][0],V[i|k][1])})})}
var D={
eng:function(t){gear(-26,-18,46,10,t*.6,A);gear(43,30,33,7,-t*.857+.32,B)},
med:function(t){var b=Math.pow(Math.max(0,S(t*5)),6)*.09+1;x.save();x.translate(0,-6);x.scale(b,b);x.fillStyle=B;x.beginPath();x.moveTo(0,50);x.bezierCurveTo(-84,-6,-46,-62,0,-26);x.bezierCurveTo(46,-62,84,-6,0,50);x.fill();x.restore();st(A,4);x.beginPath();for(var i=-88;i<=88;i+=2){var u=mod(i*.0114-t*.8,1),y=u<.44||u>.6?0:u<.48?-14:u<.52?34:u<.56?-46:12;x.lineTo(i,y)}x.stroke()},
biz:function(t){fr(5,function(i){var h=28+i*17+S(t*2.2+i*.9)*9;rr(-74+i*31,62-h,22,h,6,i==4?A:B)});st(A,3);li(-66,14,-32,2,-2,-12,28,-30,60,-58)},
ai:function(t){net([3,4,3],t)},
qua:function(t){fr(3,function(i){x.save();x.rotate(i*PI/3);st(B,2);x.beginPath();x.ellipse(0,0,76,26,0,0,T);x.stroke();var a=t*2.1+i*2.1;ci(C(a)*76,S(a)*26,6,A);x.restore()});ci(0,0,13,A)},
ast:function(t){fr(110,function(i){var r=30+mod(i*7.3,58),a=i*2.4+t*46/r;x.globalAlpha=.35+.65*(1-(r-30)/58);ci(C(a)*r,S(a)*r*.42,1.4+(i%3)*.6,i%4?B:A)});x.globalAlpha=1;ci(0,0,24,'#000');st(A,2.5);ci(0,0,26)},
flu:function(t){[[A,1,0],[B,.7,1.4],[A,.42,2.7]].forEach(function(q){st(q[0],3.4);x.beginPath();for(var i=-84;i<=84;i+=3)x.lineTo(i,S(i*.07+t*3+q[2])*42*q[1]*C(i/84*PI/2));x.stroke()})},
neu:function(t){(function br(X,Y,a,l,d){var X2=X+C(a)*l,Y2=Y+S(a)*l;st(B,d*.95);li(X,Y,X2,Y2);var u=mod(t*.9-d*.22,1.2);if(u<1)ci(X+(X2-X)*u,Y+(Y2-Y)*u,2.6,A);if(d>1){br(X2,Y2,a-.52,l*.72,d-1);br(X2,Y2,a+.46,l*.76,d-1)}})(-4,74,-PI/2,46,5);ci(-4,74,9,A)},
gen:function(t){fr(15,function(i){var y=-78+i*11.2,a=i*.52+t*1.5,g=i==7||i==8;if(!g){st(B,2);li(C(a)*40,y,-C(a)*40,y)}ci(C(a)*40+(g?8:0),y,4+S(a)*2,A);ci(-C(a)*40-(g?8:0),y,4-S(a)*2,B)})},
agi:function(t){fr(150,function(i){var y=1-2*(i+.5)/150,r=Math.sqrt(1-y*y),a=i*2.39996+t*.7,z=S(a)*r;x.globalAlpha=.25+.75*(z+1)/2;ci(C(a)*r*70,y*70,1.2+(z+1)*1.4,i%5?A:B)});x.globalAlpha=1},
agt:function(t){fr(6,function(i){var a=i*T/6+t*.45,X=C(a)*66,Y=S(a)*66,u=mod(t*.8+i*.37,1);st(B,2);li(0,0,X,Y);ci(X*u,Y*u,3,A);ci(X,Y,11,i%2?A:B)});ci(0,0,20,A);rr(-8,-7,5,12,2.5,K);rr(3,-7,5,12,2.5,K)},
bci:function(t){fr(5,function(k){st(k%2?B:A,2.4);x.beginPath();for(var i=-86;i<=-10;i+=3)x.lineTo(i,-44+k*22+S(i*.22+t*4+k)*7);x.stroke()});rr(6,-52,72,104,14,B);rr(22,-28,40,56,8,K);fr(9,function(i){x.globalAlpha=.3+.7*Math.pow(S(t*3+i*1.7)*.5+.5,2);rr(28+(i%3)*11,-19+(i/3|0)*14,7,9,2,A)});x.globalAlpha=1},
syn:function(t){[[0,0],[1,0],[-1,0],[.5,.87],[-.5,.87],[.5,-.87],[-.5,-.87]].forEach(function(p,i){var s=27*(1+.1*S(t*2+i*1.1));x.beginPath();fr(6,function(k){x.lineTo(p[0]*52+C(k*PI/3+PI/6)*s,p[1]*52+S(k*PI/3+PI/6)*s)});x.closePath();x.fillStyle=i%2?A:B;x.fill();ci(p[0]*52,p[1]*52,6,K)})},
spa:function(t){st(B,2);cube(52,t*.5);st(A,2.6);cube(26,-t*.8)},
rob:function(t){var a=-1.9+S(t*1.3)*.35,b=a+1.5+S(t*1.3+1)*.5,X=-14+C(a)*62,Y=52+S(a)*62,X2=X+C(b)*52,Y2=Y+S(b)*52;x.lineCap='round';st(B,18);li(-14,52,X,Y);st(A,13);li(X,Y,X2,Y2);x.lineCap='butt';ci(-14,52,15,A);ci(X,Y,10,B);x.save();x.translate(X2,Y2);x.rotate(b);st(A,5);var o=.5+.3*S(t*2.6);li(0,0,C(o)*17,S(o)*17,C(o)*17+9,S(o)*13);li(0,0,C(o)*17,-S(o)*17,C(o)*17+9,-S(o)*13);x.restore();rr(-46,66,64,9,4,B)},
aer:function(t){fr(7,function(k){var y=-60+k*20;st(k==3?A:B,2);x.setLineDash([26,12]);x.lineDashOffset=-t*70;x.beginPath();for(var i=-88;i<=88;i+=4){var g=Math.exp(-i*i/1700),d=y<0?-1:1;x.lineTo(i,y+(k==3?-1:d)*g*(26-Math.abs(y)*.25))}if(k!=3)x.stroke();x.setLineDash([])});x.fillStyle=A;x.beginPath();x.moveTo(-52,4);x.bezierCurveTo(-44,-24,12,-20,58,8);x.bezierCurveTo(14,10,-30,14,-52,4);x.fill()},
spc:function(t){fr(22,function(i){ci(mod(i*47,176)-88,mod(i*31,150)-76,1+(S(t*3+i)*.5+.5)*1.2,B)});ci(0,4,42,A);x.save();x.rotate(-.35);st(B,6);x.beginPath();x.ellipse(0,4,74,17,0,-.32,PI+.32);x.stroke();var a=t*1.2;x.restore();ci(C(a)*78,-4+S(a)*30,7,B)},
sus:function(t){fr(70,function(i){var a=i*2.39996+t*.15,r=8.4*Math.sqrt(i),s=2+r*.075+S(t*2-r*.08)*1.3;ci(C(a)*r,S(a)*r,s,i%3?A:B)})},
bio:function(t){st(B,3);ci(0,0,76);fr(9,function(i){var a=i*.7+t*(.2+i%3*.12),r=i?26+(i%3)*14:0;ci(C(a)*r,S(a)*r,8+(i%4)*3+S(t*2+i)*1.6,i%2?A:B)})},
cli:function(t){var c=['#2b6fb8','#5b9bd0','#a5cbe6','#dfe9ee','#f6d3b8','#f2a27c','#e0653f','#b5262a'];fr(8,function(i){var h=132+S(t*1.7+i*.7)*20;rr(-84+i*21.2,-h/2,17,h,8,c[i])})},
psy:function(t){st(A,5);x.lineCap='round';x.beginPath();for(var a=0;a<T*3.2;a+=.12)x.lineTo(C(a+t*.6)*a*3.7,S(a+t*.6)*a*3.7);x.stroke();x.lineCap='butt';ci(0,0,7,B)},
ent:function(t){fr(5,function(i){rr(-80+i*32,62-i*24,30,18+i*24,5,B)});var u=mod(t*.9,5),i=Math.floor(u),f=u-i;ci(-65+Math.min(i+f,4.4)*32,46-Math.min(i+f,4)*24-S(f*PI)*28,11,A)},
des:function(t){var u=mod(t*.55,3),i=u|0,f=u-i;f=f<.55?0:(f-.55)/.45;f=f*f*(3-2*f);function r(k,a){if(k==0)return 62;var n=k==1?4:3,o=k==1?PI/4:-PI/2,h=mod(a-o,T/n)-T/n/2;return(k==1?54:40)/C(h)}[[1.12,B],[.72,A]].forEach(function(q,m){x.beginPath();for(var a=0;a<T;a+=.05){var v=(r(i,a)*(1-f)+r((i+1)%3,a)*f)*q[0];x.lineTo(C(a)*v,S(a)*v+(m?0:0))}x.closePath();if(m){x.fillStyle=q[1];x.fill()}else{st(q[1],3);x.stroke()}})},
fut:function(t){x.save();x.beginPath();x.rect(-96,-90,192,98);x.clip();ci(0,4,50,A);x.restore();st(B,2);fr(11,function(i){li((i-5)*9,10,(i-5)*48,84)});fr(6,function(i){var u=mod(i/6+t*.25,1);x.globalAlpha=Math.min(1,u*3);li(-96,10+u*u*74,96,10+u*u*74)});x.globalAlpha=1},
mte:function(t){fr(9,function(i){var h=26+Math.abs(S(t*3.1+i*1.3)+S(t*1.9+i*.6))*46;rr(-79+i*18,-h/2,12,h,6,i%2?B:A)})},
men:function(t){x.save();x.rotate(t*1.3);ci(0,0,74,A);st(K,1);fr(7,function(i){x.globalAlpha=.35;ci(0,0,30+i*6)});x.globalAlpha=.4;x.fillStyle=B;x.beginPath();x.moveTo(0,0);x.arc(0,0,72,-.25,.25);x.fill();x.beginPath();x.moveTo(0,0);x.arc(0,0,72,PI-.25,PI+.25);x.fill();x.globalAlpha=1;ci(0,0,24,B);ci(9,0,3,K);x.restore();ci(0,0,4,K)},
ene:function(t){st(B,7);li(0,-14,0,82);fr(3,function(i){x.save();x.translate(0,-14);x.rotate(t*1.5+i*T/3);x.fillStyle=A;x.beginPath();x.moveTo(0,-4);x.bezierCurveTo(26,-15,54,-5,68,0);x.bezierCurveTo(46,5,20,6,0,4);x.fill();x.restore()});ci(0,-14,8,B)},
mor:function(t){fr(49,function(i){var X=(i%7-3)*22,Y=((i/7|0)-3)*22,p=i%7==3||(i/7|0)==3,d=Math.hypot(X,Y);ci(X,Y,p?6+S(t*3-d*.05)*2:3,p?A:B)})}
};
var L=[].slice.call(R.querySelectorAll('canvas')).map(function(c,i){return{c:c,el:c.parentNode,k:c.dataset.k,a:c.dataset.a,b:c.dataset.b,g:c.dataset.g,t:1.35+i*.37,v:0,on:false,ready:false}}),busy=false,last=0;
function draw(o){var d=Math.min(devicePixelRatio||1,2),w=o.c.clientWidth,h=o.c.clientHeight;if(!w)return;if(o.c.width!=Math.round(w*d)){o.c.width=Math.round(w*d);o.c.height=Math.round(h*d)}x=o.c.getContext('2d');A=o.a;B=o.b;K=o.g;var s=w/216;x.setTransform(d*s,0,0,d*s,0,0);x.clearRect(0,0,216,h/s);x.translate(108,h/s*.41);x.lineJoin='round';D[o.k](o.t);o.ready=true}
function loop(n){var dt=Math.min(.05,(n-last)/1000),any=false;last=n;L.forEach(function(o){o.v+=((o.on?1:0)-o.v)*Math.min(1,dt*(o.on?9:4));if(o.on||o.v>.01){any=true;o.t+=dt*o.v;draw(o)}else o.v=0});busy=any;if(any)requestAnimationFrame(loop)}
function play(o,v){if(still)return;o.on=v;if(v&&!busy){busy=true;last=performance.now();requestAnimationFrame(loop)}}
var io=new IntersectionObserver(function(e){e.forEach(function(q){if(q.isIntersecting){L.forEach(function(o){if(o.c===q.target&&!o.ready)draw(o)})}})},{rootMargin:'400px 600px'});
L.forEach(function(o){io.observe(o.c);o.el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')play(o,true)});o.el.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')play(o,false)});
 o.el.addEventListener('click',function(){if(moved)return;if(matchMedia('(hover:none)').matches){L.forEach(function(q){if(q!==o){play(q,false);q.el.classList.remove('lit')}});var v=!o.on;play(o,v);o.el.classList.toggle('lit',v)}})});
var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){L.forEach(function(o){if(o.ready)draw(o)})},150)});
// drag with a little weight behind it; wheel, touch and keys use the browser's own scrolling
var sc=R.querySelector('.shelf-s'),dn=false,sx,sl,vx=0,lx,lt,moved=false,raf;
sc.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button)return;dn=true;moved=false;sx=lx=e.clientX;sl=sc.scrollLeft;lt=performance.now();vx=0;cancelAnimationFrame(raf)});
addEventListener('pointermove',function(e){if(!dn)return;var d=e.clientX-sx;if(Math.abs(d)>5&&!moved){moved=true;R.classList.add('drag')}if(moved){sc.scrollLeft=sl-d;var n=performance.now();if(n>lt){vx=vx*.6+(lx-e.clientX)/(n-lt)*.4;lx=e.clientX;lt=n}}});
function up(){if(!dn)return;dn=false;R.classList.remove('drag');if(performance.now()-lt>80)vx=0;if(moved&&!still){var p=performance.now();(function g(n){var d=Math.min(32,n-p);p=n;sc.scrollLeft+=vx*d;vx*=Math.pow(.995,d);if(Math.abs(vx)>.02)raf=requestAnimationFrame(g)})(p)}setTimeout(function(){moved=false},0)}
addEventListener('pointerup',up);addEventListener('pointercancel',up);
var bt=R.querySelectorAll('[data-go]');function ends(){bt[0].disabled=sc.scrollLeft<4;bt[1].disabled=sc.scrollLeft>sc.scrollWidth-sc.clientWidth-4}
bt.forEach(function(b){b.addEventListener('click',function(){cancelAnimationFrame(raf);sc.scrollBy({left:+b.dataset.go*Math.max(240,sc.clientWidth*.7),behavior:still?'auto':'smooth'})})});sc.addEventListener('scroll',ends,{passive:true});ends();
})();
