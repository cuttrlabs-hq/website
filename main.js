// Year in footer
document.getElementById('yr').textContent = new Date().getFullYear();

// Signup form -> Netlify Forms (no page reload)
const form = document.querySelector('.notify');
const msg = document.querySelector('.form-msg');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  msg.className = 'form-msg';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = 'Please enter a valid email address.';
    msg.classList.add('err');
    return;
  }
  const btn = form.querySelector('button');
  btn.disabled = true;
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString(),
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    msg.textContent = "You're on the list. We'll be in touch soon.";
    msg.classList.add('ok');
  } catch {
    msg.textContent = 'Something went wrong. Please try again.';
    msg.classList.add('err');
  } finally {
    btn.disabled = false;
  }
});

// Background: slow drifting point field with connecting lines
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const c = document.getElementById('field');
const ctx = c.getContext('2d');
let w, h, pts, dpr;
function size() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = c.width = innerWidth * dpr;
  h = c.height = innerHeight * dpr;
  const n = Math.round(Math.min(90, (innerWidth * innerHeight) / 16000));
  pts = Array.from({ length: n }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    vx: (Math.random() - .5) * .25 * dpr, vy: (Math.random() - .5) * .25 * dpr,
  }));
}
function frame() {
  ctx.clearRect(0, 0, w, h);
  const max = 140 * dpr;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    if (!reduce) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    }
    for (let j = i + 1; j < pts.length; j++) {
      const q = pts[j];
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < max) {
        ctx.strokeStyle = `rgba(160,140,255,${(1 - d / max) * .18})`;
        ctx.lineWidth = dpr * .6;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
      }
    }
    ctx.fillStyle = 'rgba(200,220,255,.55)';
    ctx.beginPath(); ctx.arc(p.x, p.y, 1.1 * dpr, 0, Math.PI * 2); ctx.fill();
  }
  if (!reduce) requestAnimationFrame(frame);
}
addEventListener('resize', size);
size(); frame();
