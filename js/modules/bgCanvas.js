// ============================================================
// bgCanvas.js — Animated bioluminescent particle background
// ============================================================

export function initBgCanvas() {
  const canvas = document.getElementById('bio-bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  let W, H;
  const particles = [];
  const NUM_PARTICLES = 55;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Particle types: drifting orbs, DNA strand hints, cell outline traces
  const COLORS = [
    'rgba(74,222,128,',   // green
    'rgba(34,211,238,',   // cyan
    'rgba(167,139,250,',  // purple
    'rgba(251,191,36,',   // amber (occasional)
  ];

  for (let i = 0; i < NUM_PARTICLES; i++) {
    spawnParticle(particles, W, H, COLORS, true);
  }

  function frame() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach((p, idx) => {
      p.life -= p.decay;
      if (p.life <= 0) {
        particles[idx] = spawnParticle(null, W, H, COLORS, false);
        return;
      }

      p.x += p.vx;
      p.y += p.vy;
      p.vy -= 0.002; // slight upward drift

      const alpha = p.life < 0.2 ? p.life / 0.2 : p.life > 0.8 ? 1 : 1;
      const displayAlpha = Math.min(alpha * p.maxAlpha, 1);

      // Draw orb with glow
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
      grad.addColorStop(0, `${p.color}${displayAlpha.toFixed(2)})`);
      grad.addColorStop(1, `${p.color}0)`);

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });

    requestAnimationFrame(frame);
  }

  frame();
}

function spawnParticle(arr, W, H, COLORS, initial) {
  const colorIdx = Math.floor(Math.random() * COLORS.length);
  const p = {
    x: Math.random() * W,
    y: initial ? Math.random() * H : H + 10,
    r: 2 + Math.random() * 60,
    vx: (Math.random() - 0.5) * 0.3,
    vy: -(0.05 + Math.random() * 0.25),
    color: COLORS[colorIdx],
    maxAlpha: 0.03 + Math.random() * 0.06,
    life: initial ? Math.random() : 1,
    decay: 0.0008 + Math.random() * 0.0012
  };
  if (arr) arr.push(p);
  return p;
}
