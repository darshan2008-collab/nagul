// Page 02: Profile Canvas — Particle-based Profile Mesh Formation
export function initPage02Profile() {
  const canvas = document.getElementById('canvas-profile');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let animationFrameId;
  let width, height;
  let nodes = [];

  function resize() {
    width = canvas.width = canvas.parentElement.clientWidth;
    height = canvas.height = canvas.parentElement.clientHeight;
    initNodes();
  }

  function initNodes() {
    nodes = [];
    const count = 35;
    const centerX = width / 2;
    const centerY = height / 2;

    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 60 + Math.sin(i * 3) * 40;
      nodes.push({
        x: centerX + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
        baseX: centerX + Math.cos(angle) * radius,
        baseY: centerY + Math.sin(angle) * radius,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5
      });
    }
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (dist < 90) {
          ctx.strokeStyle = `rgba(59, 130, 246, ${1 - dist / 90})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw nodes
    nodes.forEach(n => {
      n.x += n.vx;
      n.y += n.vy;

      if (Math.hypot(n.x - n.baseX, n.y - n.baseY) > 20) {
        n.vx *= -1;
        n.vy *= -1;
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = '#2563EB';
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
