// Page 07: Python Canvas — Flowing Data Pathways & Stream Particles
export function initPage07Python() {
  const canvas = document.getElementById('canvas-python');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let animationFrameId;
  let width, height;
  let particles = [];

  function resize() {
    width = canvas.width = canvas.parentElement.clientWidth;
    height = canvas.height = canvas.parentElement.clientHeight;
    initParticles();
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: (i / 40) * height,
        speed: Math.random() * 2 + 1,
        radius: Math.random() * 3 + 2,
        hue: 195 + Math.random() * 20
      });
    }
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Draw wavy stream path
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(2, 132, 199, 0.2)';
    ctx.lineWidth = 4;
    for (let x = 0; x < width; x += 10) {
      const y = height / 2 + Math.sin(x * 0.02) * 40;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Move stream particles along canvas
    particles.forEach(p => {
      p.x += p.speed;
      p.y = height / 2 + Math.sin(p.x * 0.02) * 40;

      if (p.x > width) p.x = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `hsl(${p.hue}, 90%, 50%)`;
      ctx.fill();
    });

    animationFrameId = requestAnimationFrame(render);
  }

  resize();
  window.addEventListener('resize', resize);
  render();

  return () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('resize', resize);
  };
}
