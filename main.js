// Year in footer
document.getElementById('yr').textContent = new Date().getFullYear();

// Clay shapes drift slightly with the mouse (desktop only)
const shapes = [...document.querySelectorAll('.shape')];
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!still && window.matchMedia('(hover: hover)').matches) {
  addEventListener('mousemove', (e) => {
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    shapes.forEach((s, i) => {
      const depth = 10 + i * 6;
      s.style.setProperty('--px', `${(-x * depth).toFixed(1)}px`);
      s.style.setProperty('--py', `${(-y * depth).toFixed(1)}px`);
    });
  }, { passive: true });
}
