// Ball run: the ball travels part to part with gravity arcs, spin and squash.
(()=>{
const svg=document.querySelector('.run'); if(!svg)return;
const ball=svg.querySelector('.rball'), R=27;
if(matchMedia('(max-width:620px)').matches){svg.setAttribute('viewBox','40 100 1580 560');svg.setAttribute('preserveAspectRatio','xMidYMid meet')}
const part=n=>svg.querySelector(`[data-part="${n}"]`);
const hit=n=>{const e=part(n);e.classList.remove('hit');void e.getBBox();e.classList.add('hit')};
// [duration s, from, to, arc height, kind, part hit on arrival]
const S=[
 [.55,[195,20],[195,176],0,'fall','funnel'],
 [.45,[195,180],[191,300],0,'hide'],
 [.22,[191,330],[292,322],10,'fall','ramp'],
 [.85,[292,322],[514,438],0,'roll'],
 [.75,[514,438],[748,265],150,'arc','spiral_tube'],
 [.80,[748,265],[748,452],0,'hide'],
 [.45,[752,452],[815,440],60,'arc','seesaw'],
 [.70,[815,443],[1018,530],0,'roll'],
 [.60,[1018,530],[1125,358],130,'arc','spring_pad'],
 [.85,[1125,362],[1232,322],240,'arc','stairs'],
 [.27,[1232,322],[1262,370],45,'arc'],[.27,[1262,370],[1292,408],45,'arc'],
 [.27,[1292,408],[1322,448],45,'arc'],[.27,[1322,448],[1350,482],45,'arc'],[.27,[1350,482],[1378,512],45,'arc'],
 [.65,[1378,512],[1500,452],120,'arc','flag_bell'],
 [.75,[1500,452],[1560,720],90,'out'],
 [.6,[1560,720],[1560,720],0,'hide']];
const total=S.reduce((a,s)=>a+s[0],0);
let t=0,last,idx=-1,spin=0,px=0,visible=true;
function draw(time){
 let acc=0,i=0; while(time>acc+S[i][0]){acc+=S[i][0];i++}
 const [d,a,b,h,kind]=S[i], u=(time-acc)/d;
 if(i!==idx){ if(idx>=0&&S[idx][5])hit(S[idx][5]); idx=i }
 let x=a[0]+(b[0]-a[0])*u, y=a[1]+(b[1]-a[1])*u, sx=1, sy=1, o=1;
 if(kind==='fall'){y=a[1]+(b[1]-a[1])*u*u - Math.sin(Math.PI*u)*h; sy=1+.14*u; sx=1-.08*u}
 if(kind==='arc'||kind==='out'){y-=4*h*u*(1-u); const v=Math.abs(1-2*u); sy=1+.1*v; sx=1-.06*v;
   if(u<.12&&idx>0){const q=1-u/.12; sx=1+.22*q; sy=1-.2*q}}
 if(kind==='roll'){const e=u*u*.65+u*.35; x=a[0]+(b[0]-a[0])*e; y=a[1]+(b[1]-a[1])*e}
 if(kind==='out')o=1-u*u;
 if(kind==='hide')o=0;
 spin+=(x-px)*(180/Math.PI)/R; px=x;
 ball.style.opacity=o;
 ball.setAttribute('transform',`translate(${x} ${y-R*sy+4}) scale(${sx} ${sy}) rotate(${kind==='roll'?spin%360:0})`);
}
function frame(now){
 if(last!==undefined&&visible){t=(t+Math.min(now-last,50)/1000)%total; draw(t)}
 last=now; requestAnimationFrame(frame);
}
window.__ballrun=draw;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){draw(2.3);return}
new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(svg);
setTimeout(()=>requestAnimationFrame(frame),900);
})();
