// Pointer tilt for cards. Off for touch and reduced motion.
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(hover:hover)').matches)return;
for(const el of document.querySelectorAll('.invite-card,.trio article,.feature-head')){
 el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  el.style.transform=`perspective(900px) rotateX(${-y*4}deg) rotateY(${x*5}deg) translateY(-4px)`});
 el.addEventListener('pointerleave',()=>el.style.transform='');
}
})();
