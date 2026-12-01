// Year in footer
document.getElementById('yr').textContent = new Date().getFullYear();

// Balloon drifts slightly with the mouse (desktop only)
const balloon = document.querySelector('.balloon');
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (balloon && !still && window.matchMedia('(hover: hover)').matches) {
  addEventListener('mousemove', (e) => {
    const x = (e.clientX / innerWidth - 0.5) * 14;
    const y = (e.clientY / innerHeight - 0.5) * 10;
    balloon.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  }, { passive: true });
  balloon.style.transition = 'transform 1.2s cubic-bezier(.2,.7,.2,1)';
}
