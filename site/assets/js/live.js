(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var FX=(document.documentElement.dataset.fx||'').split(' '),fx=function(n){return FX.indexOf(n)>-1};
function seen(el,fn,o){if(!el)return;new IntersectionObserver(function(e){fn(e[e.length-1].isIntersecting)},o||{}).observe(el)}
// sections rest while off screen
$$('.hero,.tools,.fin,.scene,.team,.long').forEach(function(e){seen(e,function(v){e.classList.toggle('rest',!v)},{rootMargin:'120px'})});
// banner
var ban=$('.ban');if(ban){
 (document.fonts?Promise.race([document.fonts.ready,new Promise(function(r){setTimeout(r,700)})]):Promise.resolve()).then(function(){ban.classList.add('on')});
 var sg=$$('.sig');if(!still){var tk=false;addEventListener('scroll',function(){if(tk||scrollY>900)return;tk=true;requestAnimationFrame(function(){sg.forEach(function(s){s.style.setProperty('--py',(scrollY*+s.dataset.s*2.2).toFixed(1)+'px')});tk=false})},{passive:true})}
 sg.forEach(function(s){s.addEventListener('pointerdown',function(){s.classList.add('lit');clearTimeout(s._t);s._t=setTimeout(function(){s.classList.remove('lit')},900)})});
 // wall light: names wake as the pointer comes near
 var bi=$('.ban-in'),lamp=$('.lamp');if(fx('wall')&&!still&&matchMedia('(hover:hover)').matches){var px=0,py=0,wq=false,sb=sg.map(function(s){return parseFloat(s.style.getPropertyValue('--o'))||.2});
  bi.addEventListener('pointermove',function(e){px=e.clientX;py=e.clientY;if(wq)return;wq=true;requestAnimationFrame(function(){wq=false;var B=bi.getBoundingClientRect();lamp.classList.add('on');lamp.style.setProperty('--lx',(px-B.left).toFixed(0)+'px');lamp.style.setProperty('--ly',(py-B.top).toFixed(0)+'px');var R=sg.map(function(s){return s.getBoundingClientRect()});sg.forEach(function(s,i){var r=R[i],d=Math.hypot(px-r.left-r.width/2,py-r.top-r.height/2),k=Math.max(0,1-d/290);s.style.setProperty('--o',(sb[i]+(.86-sb[i])*k*k).toFixed(3))})})});
  bi.addEventListener('pointerleave',function(){lamp.classList.remove('on');requestAnimationFrame(function(){sg.forEach(function(s,i){s.style.setProperty('--o',sb[i])})})})}
 var ab=$('[data-ann]'),an=$('#ann');function tog(v){an.classList.toggle('open',v);ab.setAttribute('aria-expanded',v);if(v&&innerWidth<961)setTimeout(function(){an.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})},350)}
 ab.addEventListener('click',function(){var v=!an.classList.contains('open');tog(v);if(v)setTimeout(function(){var t=an.getBoundingClientRect().top;if(t>innerHeight*.5)scrollBy({top:t-innerHeight*.28,behavior:still?'auto':'smooth'})},180)});
 ban.addEventListener('keydown',function(e){if(e.key==='Escape'&&an.classList.contains('open')){tog(false);ab.focus()}});
 if(location.hash==='#announcement')tog(true);
}
// hero parallax: heading and window rise a little faster than the sky, then stop
var hr=$('.hero'),hap=hr&&$('.app',hr);if(hap&&!still){[$('h1',hr),$('h1 + .row',hr),hap].forEach(function(e){if(e)e.classList.add('par')});var hq=false,hpar=function(){hq=false;var y=Math.max(0,Math.min(570,-hr.getBoundingClientRect().top));hr.style.setProperty('--hp',(-y*.2184).toFixed(1)+'px')};addEventListener('scroll',function(){if(!hq){hq=true;requestAnimationFrame(hpar)}},{passive:true});hpar()}
// small cards arrive one after another, once
$$('.art').forEach(function(e){var d=false;seen(e,function(v){if(v&&!d){d=true;e.classList.add('go')}},{threshold:.35})});
// nav + search
$$('[data-burger]').forEach(function(b){b.addEventListener('click',function(){var o=b.closest('.nav').classList.toggle('open');b.setAttribute('aria-expanded',o)})});
var dl=$('[data-search]'),inp=$('input',dl),its=$$('li',dl),cur=0;
function vis(){return its.filter(function(l){return!l.hidden})}
function paint(){its.forEach(function(l){$('a',l).classList.remove('on')});var v=vis();if(v[cur])$('a',v[cur]).classList.add('on')}
function open(){if(dl.open)return;inp.value='';inp.dispatchEvent(new Event('input'));dl.showModal();inp.focus()}
inp.addEventListener('input',function(){var q=inp.value.trim().toLowerCase().replace(/û/g,'u');its.forEach(function(l){l.hidden=l.textContent.toLowerCase().replace(/û/g,'u').indexOf(q)<0});cur=0;$('.none',dl).hidden=!!vis().length;paint()});
dl.addEventListener('keydown',function(e){var v=vis();if(e.key==='ArrowDown'){cur=Math.min(cur+1,v.length-1);paint();e.preventDefault()}if(e.key==='ArrowUp'){cur=Math.max(cur-1,0);paint();e.preventDefault()}if(e.key==='Enter'&&v[cur]&&e.target===inp){e.preventDefault();$('a',v[cur]).click()}});
dl.addEventListener('click',function(e){if(e.target===dl||e.target.closest('a'))dl.close()});
$$('[data-find]').forEach(function(b){b.addEventListener('click',open)});
addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}});
// tablists
function pick(bs,b,at){bs.forEach(function(x){x.setAttribute(at,x===b)})}
function arrows(bs){bs.forEach(function(b,i){b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=bs[(i+d+bs.length)%bs.length];n.focus();n.click()}})})}
var md=$$('[data-mode]');md.forEach(function(b){b.addEventListener('click',function(){pick(md,b,'aria-selected');$('[data-q]').textContent=b.dataset.mode})});arrows(md);
md.forEach(function(b,i){b.addEventListener('keydown',function(e){if(e.key==='Tab'&&!e.shiftKey&&i===0){e.preventDefault();md[1].focus();md[1].click()}})});
var tb=$$('[data-tab]'),jb=$$('.jobs');tb.forEach(function(b){b.addEventListener('click',function(){pick(tb,b,'aria-selected');jb.forEach(function(j,i){j.hidden=i!=b.dataset.tab})})});arrows(tb);
var pb=$$('[data-pl]'),pl=$$('.plans');pb.forEach(function(b){b.addEventListener('click',function(){pick(pb,b,'aria-selected');pl.forEach(function(j,i){j.hidden=i!=b.dataset.pl});$('.cmp').hidden=b.dataset.pl=='1'})});arrows(pb);
// live timers
var ts=$$('[data-t]'),t0=Date.now();if(ts.length)setInterval(function(){var d=Math.floor((Date.now()-t0)/1000);ts.forEach(function(s){var v=+s.dataset.t+d;s.textContent=Math.floor(v/60)+'m '+v%60+'s'})},1000);
// drawing
var pg=$('[data-play]');if(pg){seen(pg,function(v){if(v)pg.classList.add('play')},{threshold:.4});
 var hb=$$('[data-help]');hb.forEach(function(b){b.addEventListener('click',function(){pick(hb,b,'aria-pressed');$$('[data-say]').forEach(function(p){p.hidden=p.dataset.say!==b.dataset.help});pg.classList.remove('play');void pg.offsetWidth;pg.classList.add('play')})})}
// dial
var di=$('[data-dial]');if(di){var kn=$('.knob',di),val=4,cs=$$('[data-c]',di);
 function set(v){val=Math.max(1,Math.min(11,Math.round(v)));kn.setAttribute('aria-valuenow',val);kn.style.setProperty('--a',(val-6)*27+'deg');$('.lcd',di).textContent=val;di.style.setProperty('--m',8+val*4.5+'%');$$('.ticks i',di).forEach(function(k,i){k.classList.toggle('on',i<val)})}
 cs.forEach(function(b){b.addEventListener('click',function(){pick(cs,b,'aria-pressed');di.style.setProperty('--acc',b.dataset.c)})});
 var dn=null;kn.addEventListener('pointerdown',function(e){dn={x:e.clientX,y:e.clientY,v:val};kn.setPointerCapture(e.pointerId)});kn.addEventListener('pointermove',function(e){if(dn)set(dn.v+(e.clientX-dn.x+dn.y-e.clientY)/14)});['pointerup','pointercancel'].forEach(function(n){kn.addEventListener(n,function(){dn=null})});
 kn.addEventListener('keydown',function(e){var d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();set(val+d)}});set(4);
 // plays by itself like a demo, stops for good once touched
 var auto=true,on=false,n=0,vals=[7,5,8,3,9,6];['pointerdown','keydown','focusin'].forEach(function(t){di.addEventListener(t,function(){auto=false})});seen(di,function(v){on=v},{threshold:.4});
 if(!still)setInterval(function(){if(!auto||!on||document.hidden)return;n++;if(n%2)set(vals[(n>>1)%vals.length]);else{var b=cs[(n>>1)%cs.length];pick(cs,b,'aria-pressed');di.style.setProperty('--acc',b.dataset.c)}},1500)}
// pill nav
var pn=$('.pillnav');if(pn){var ls=$$('a',pn),box=$('div',pn),sec=ls.map(function(l){return $(l.getAttribute('href'))}),act=-1;
 function mv(i){if(i===act)return;act=i;ls.forEach(function(l,k){l.classList.toggle('on',k===i);k===i?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current')});var l=ls[i];box.style.setProperty('--px',l.offsetLeft+'px');box.style.setProperty('--pw',l.offsetWidth+'px');if(box.scrollWidth>box.clientWidth)box.scrollTo({left:l.offsetLeft-60,behavior:'smooth'})}
 var q=false;function upd(){q=false;var i=0,bestTop=-1e9;sec.forEach(function(s,k){var r=s.getBoundingClientRect();if(r.top<innerHeight*.45&&r.top>=bestTop){var same=Math.abs(r.top-bestTop)<40;if(!same||k!==i+1||hold!==k-1){i=k;bestTop=r.top}}});if(hold>=0)i=hold;mv(i)}
 function picked(s){var c=s&&(s.classList.contains('ft')?$('.cv',s):s.id==='brain'?$('.kc',s):null);if(!c||still)return;var d=false,go=function(){if(d)return;d=true;removeEventListener('scrollend',go);c.classList.remove('picked');void c.offsetWidth;c.classList.add('picked');setTimeout(function(){c.classList.remove('picked')},820)};addEventListener('scrollend',go,{once:true});setTimeout(go,900)}
 var hold=-1,ht;ls.forEach(function(l,i){l.addEventListener('click',function(){hold=i;mv(i);picked(sec[i]);clearTimeout(ht);ht=setTimeout(function(){hold=-1},1400)})});
 addEventListener('scroll',function(){if(!q){q=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',function(){act=-1;upd()});(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){act=-1;upd()})}
// orbit
var ob=$('[data-orb]');if(ob){var os=$$('.ob',ob),run=false;function orb(ms){var w=ob.clientWidth,rx=Math.min(w/2-30,$('.kc').offsetWidth/2+92),t=still?0:ms/72000;os.forEach(function(o,i){var a=(i/os.length+t)*Math.PI*2+.5,z=Math.sin(a),x=Math.cos(a)*rx,y=z*215-18,s=1;o.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+s.toFixed(3)+')';o.style.zIndex=4;o.style.opacity=still?1:Math.max(0,Math.min(1,(Math.abs(Math.cos(a))-.3)/.3))});if(run&&!still)requestAnimationFrame(orb)}
 seen(ob,function(v){var st=v&&!run;run=v;if(st)requestAnimationFrame(orb)});orb(0)}
// the shared-brain card: tabs change, then a question and an answer pop in
var kc=$('.kc');if(kc){var kt=$$('.tb button',kc),kl=$$('li',kc),ku=$('ul',kc),kp=$$('.pop',kc.parentNode),kq=[],ki=0,kauto=true,kon=false,KM=[['What should I revise before Friday?','Start with tensors. You paused there on Monday.','PyTorch'],['Quiz me on PyTorch.','Three questions are ready. The first one is easy.','PyTorch'],['What is left on my robot?','The water sensor. Do you want a hint?','Plant watering robot']];
 function recall(i){var row=kl.filter(function(l){return l.textContent.indexOf(KM[i][2])===0})[0],O=$$('.ob',kc.parentNode).filter(function(o){return+o.style.opacity>.9});if(!fx('recall')||!row||!O.length||still)return;var P=kc.parentNode.getBoundingClientRect(),rr=row.getBoundingClientRect(),cx=P.left+P.width/2,cy=P.top+P.height/2,o=O.map(function(e){var b=e.getBoundingClientRect(),d=b.left+b.width/2-cx;return[e,Math.abs(d)+((d>0)===(i%2>0)?14:0)]}).sort(function(a,b){return b[1]-a[1]})[0][0],q=o.getBoundingClientRect(),x0=q.left+q.width/2-cx,y0=q.top+q.height/2-cy,x1=(x0<0?rr.left+4:rr.right-4)-cx,y1=rr.top+rr.height/2-cy,m=$('.mote',kc.parentNode);if(!m){m=document.createElement('i');m.className='mote';kc.parentNode.appendChild(m)}o.classList.add('hit');later(function(){m.animate([{transform:'translate('+x0+'px,'+y0+'px) scale(.4)',opacity:0},{opacity:1,offset:.15},{opacity:1,offset:.85},{transform:'translate('+x1+'px,'+y1+'px) scale(1)',opacity:0}],{duration:620,easing:'cubic-bezier(.5,0,.3,1)'})},220);later(function(){row.classList.add('hit')},760);later(function(){o.classList.remove('hit')},1100)}
 function calm(){$$('.hit',kc.parentNode).forEach(function(e){e.classList.remove('hit')})}
 function later(f,t){kq.push(setTimeout(f,t))}
 function kshow(i,first){kq.forEach(clearTimeout);kq=[];calm();ki=i;kp.forEach(function(p){p.classList.remove('on')});pick(kt,kt[i],'aria-pressed');if(!first)ku.classList.add('sw0');
  later(function(){kl.forEach(function(l){l.hidden=i>0&&l.dataset.k!=i});kp.forEach(function(p,k){$('[data-m]',p).textContent=KM[i][k]});ku.classList.remove('sw0')},first?0:320);
  later(function(){kp[0].classList.add('on')},first?450:800);later(function(){recall(i)},first?1150:1500);later(function(){kp[1].classList.add('on')},first?2150:2500);
  if(kauto)later(function(){if(kon&&kauto)kshow((i+1)%3)},6200)}
 kt.forEach(function(b,i){b.addEventListener('click',function(){kauto=false;kshow(i)})});arrows(kt);
 if(!still)seen(kc,function(v){if(v===kon)return;kon=v;if(v&&kauto)kshow(ki,true);if(!v){kq.forEach(clearTimeout);calm()}},{threshold:.35})}
// flow lines
var fl=$('[data-flow]');if(fl){var sv=$('svg.ln',fl);function lines(){if(getComputedStyle(sv).display==='none')return;var F=fl.getBoundingClientRect(),b=$('.botbox',fl).getBoundingClientRect(),o=$('.os',fl).getBoundingClientRect(),cy=b.top-F.top+b.height/2,h='';
 $$('.src li',fl).forEach(function(l,i){var r=l.getBoundingClientRect(),x=r.right-F.left+8,y=r.top-F.top+r.height/2,X=b.left-F.left+10,m=(x+X)/2;h+=ln('M'+x+' '+y+'C'+m+' '+y+' '+m+' '+cy+' '+X+' '+cy,i*.55,['#4285F4','#e33','#f4b400','#25D366','#8a5cf0'][i])});
 [-150,-52,52,150].forEach(function(d,i){var x=b.right-F.left-10,X=o.left-F.left-8,m=(x+X)/2,y=o.top-F.top+o.height/2+d;h+=ln('M'+x+' '+cy+'C'+m+' '+cy+' '+m+' '+y+' '+X+' '+y,i*.5+1.1,'#111')});sv.innerHTML=h}
 function ln(d,t,c){return'<path d="'+d+'" fill="none" stroke="#b9bcc0" stroke-width="1.6" stroke-dasharray="1.6 6" stroke-linecap="round"/>'+(still?'':'<circle r="4.500" opacity="0" fill="'+c+'"><animateMotion dur="4.4s" begin="'+t+'s" repeatCount="indefinite" path="'+d+'" calcMode="spline" keyTimes="0;1" keySplines=".45 0 .4 1"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.86;1" dur="4.4s" begin="'+t+'s" repeatCount="indefinite"/></circle>')}
 lines();new ResizeObserver(lines).observe(fl);seen(fl,function(v){v?sv.unpauseAnimations():sv.pauseAnimations()},{rootMargin:'120px'});
 // touch a source: its dot travels, the bot takes it, a piece of work moves on
 if(fx('flow')&&!still&&matchMedia('(hover:hover)').matches){var fb=$$('.os-g li',fl),fc=['#4285F4','#e33','#f4b400','#25D366','#8a5cf0'],fm=[0,1,2,4,3],fo=[0,1,3,2,1];$$('.src li',fl).forEach(function(l,i){var q=[];function dot(p,c,ms){var o=document.createElementNS('http://www.w3.org/2000/svg','circle'),L=p.getTotalLength(),s=performance.now();o.setAttribute('r',7.5);o.setAttribute('fill',c);sv.appendChild(o);(function f(n){var u=Math.min(1,Math.max(0,(n-s)/ms)),e=u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,P=p.getPointAtLength(L*e);o.setAttribute('cx',P.x);o.setAttribute('cy',P.y);o.style.opacity=u>.9?(1-u)*10:1;u<1&&o.isConnected?requestAnimationFrame(f):o.remove()})(s)}
  l.addEventListener('pointerenter',function(){var ps=$$('path',sv);if(ps.length<9)return;var b=fb[fm[i]];dot(ps[i],fc[i],520);q.push(setTimeout(function(){dot(ps[5+fo[i]],fc[i],420)},480),setTimeout(function(){b.classList.add('hit');b.style.setProperty('--c',$('i',b).style.getPropertyValue('--c'));$('i',b).classList.add('up')},860))});
  l.addEventListener('pointerleave',function(){q.forEach(clearTimeout);q=[];var b=fb[fm[i]];b.classList.remove('hit');$('i',b).classList.remove('up')})})}
 var vb=$$('[data-view]'),gd=$('.os-g'),gc=$('.graph');vb.forEach(function(b){b.addEventListener('click',function(){pick(vb,b,'aria-pressed');var g=b.dataset.view==='1';gd.hidden=g;gc.hidden=!g;if(g)graph()})});
 var N,run2=false;function graph(){var W=gc.clientWidth,H=gc.clientHeight,D=Math.min(devicePixelRatio||1,2),x=gc.getContext('2d');gc.width=W*D;gc.height=H*D;
  if(!N){var G=[['Crettel','#fff',9],['Machine learning','#6f95ff',7],['PyTorch','#ff7a5c',6],['AI film','#b79bff',6],['Rainfall','#5fd3a0',6],['Robot','#f0a070',6],['Heartbeat song','#ffd55e',6]];N=G.map(function(n,i){return{n:n[0],c:n[1],r:n[2],a:i*1.05,d:i?.31:0,p:0}});for(var i=1;i<7;i++)for(var k=0;k<4;k++)N.push({n:'',c:'#8a8f98',r:2.6,a:i*1.05+(k-1.5)*.24,d:.47+(k%2)*.07,p:i})}
  if(run2)return;run2=true;(function f(ms){if(gc.hidden){run2=false;return}x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);N.forEach(function(n,i){var t=still?0:ms/1000;n.x=W/2+Math.cos(n.a+t*.05)*n.d*W*.86+Math.sin(t*.8+i)*2.500;n.y=H/2+Math.sin(n.a+t*.05)*n.d*H*.92+Math.cos(t*.7+i*2)*2.500});x.strokeStyle='rgba(255,255,255,.2)';x.lineWidth=1;x.beginPath();N.forEach(function(n,i){if(i){x.moveTo(n.x,n.y);x.lineTo(N[n.p].x,N[n.p].y)}});[[1,2],[1,4],[3,6],[5,2]].forEach(function(e){x.moveTo(N[e[0]].x,N[e[0]].y);x.lineTo(N[e[1]].x,N[e[1]].y)});x.stroke();x.font='500 12px "Cuttr Sans",sans-serif';x.textAlign='center';N.forEach(function(n){x.fillStyle=n.c;x.beginPath();x.arc(n.x,n.y,n.r,0,7);x.fill();if(n.n){x.fillStyle='rgba(255,255,255,.86)';x.fillText(n.n,n.x,n.y+n.r+15)}});if(still)run2=false;else requestAnimationFrame(f)})(0)}}
// flip clock (visitor's local time)
var ck=$('[data-clock]');if(ck){var fs=$$('.fl',ck);function pt(){var d=new Date(),s=('0'+d.getHours()).slice(-2)+('0'+d.getMinutes()).slice(-2);fs.forEach(function(f,i){var v=s[i],o=f.dataset.v;if(o===v)return;var q=function(c,t){$(c+' i',f).textContent=t};if(o==null||still){['.u:not(.fu)','.d:not(.fd)','.fu','.fd'].forEach(function(c){q(c,v)})}else{q('.fu',o);q('.u:not(.fu)',v);q('.fd',v);f.classList.remove('go');void f.offsetWidth;f.classList.add('go');setTimeout(function(){q('.d:not(.fd)',v);q('.fu',v);f.classList.remove('go')},620)}f.dataset.v=v})}pt();setInterval(pt,1000)}
// companion bot: shows once the visitor scrolls, hides where the big one or the closing panel is
var pal=$('.pal');if(pal){var h={};function show(){var hide=scrollY<500;for(var k in h)if(h[k])hide=true;pal.classList.toggle('off',hide)}[$('.botbox'),$('.fin'),$('.scene'),$('footer')].forEach(function(e,i){seen(e,function(v){h[i]=v;show()})});addEventListener('scroll',show,{passive:true});show()}
})();
