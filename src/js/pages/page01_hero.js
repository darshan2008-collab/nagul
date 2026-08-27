// Page 01: Hero Canvas — Lightweight Circuit Lines & Micro-Particles (Zero-Lag Optimized)
export function initPage01Hero() {
  const canvas = document.getElementById('canvas-hero');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let animationFrameId;
  let width, height;
  let particles = [];
  let isVisible = false;

  function resize() {
    const newWidth = canvas.parentElement.clientWidth;
    const newHeight = canvas.parentElement.clientHeight;
    if (newWidth !== width || Math.abs(newHeight - height) > 80) {
      width = canvas.width = newWidth;
      height = canvas.height = newHeight;
      initParticles();
    }
  }

  function initParticles() {
    particles = [];
    const count = width < 600 ? 15 : 30;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.8 + 1,
        alpha: Math.random() * 0.35 + 0.15
      });
    }
  }

  function drawCircuits() {
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.22)';
    ctx.lineWidth = 1.5;

    const isMobile = width < 600;
    let paths;

    if (isMobile) {
      paths = [
        [{x: 15, y: 20}, {x: width * 0.38, y: 20}],
        [{x: width - 15, y: 20}, {x: width * 0.62, y: 20}],
        [{x: 15, y: height - 25}, {x: width * 0.38, y: height - 25}],
        [{x: width - 15, y: height - 25}, {x: width * 0.62, y: height - 25}]
      ];
    } else {
      paths = [
        [{x: 40, y: 50}, {x: 180, y: 50}, {x: 240, y: 80}],
        [{x: width - 40, y: 50}, {x: width - 180, y: 50}, {x: width - 240, y: 80}],
        [{x: 60, y: height - 50}, {x: 220, y: height - 50}, {x: 280, y: height - 80}],
        [{x: width - 60, y: height - 50}, {x: width - 220, y: height - 50}, {x: width - 280, y: height - 80}]
      ];
    }

    paths.forEach(path => {
      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length; i++) {
        ctx.lineTo(path[i].x, path[i].y);
      }
      ctx.stroke();

      const endPoint = path[path.length - 1];
      ctx.beginPath();
      ctx.arc(endPoint.x, endPoint.y, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#2563EB';
      ctx.fill();
    });
  }

  function render() {
    if (!isVisible) return;

    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(37, 99, 235, ${p.alpha})`;
      ctx.fill();
    });

    drawCircuits();
    animationFrameId = requestAnimationFrame(render);
  }

  // Pause rendering when off-screen to guarantee 0% lag
  const observer = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    if (isVisible) {
      cancelAnimationFrame(animationFrameId);
      render();
    } else {
      cancelAnimationFrame(animationFrameId);
    }
  }, { threshold: 0.05 });

  observer.observe(canvas);

  resize();
  window.addEventListener('resize', resize);

  return () => {
    observer.disconnect();
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('resize', resize);
  };
}
