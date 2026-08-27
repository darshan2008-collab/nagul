// Page 11: Interests — Cyber Security Constellation Canvas
export function initPage11Interests() {
  const canvas = document.getElementById('canvas-constellation');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let animationFrameId;
  let width, height;
  let activeCount = 0;

  const topics = [
    "CYBER SECURITY",
    "Network Defense",
    "Ethical Hacking",
    "Cryptography",
    "Software Security",
    "Digital Forensics",
    "Python Scripting",
    "Computer Science"
  ];

  let nodes = [];

  function resize() {
    width = canvas.width = canvas.parentElement.clientWidth;
    height = canvas.height = canvas.parentElement.clientHeight;
    initConstellation();
  }

  function initConstellation() {
    nodes = [];
    const center = { x: width / 2, y: height / 2, label: topics[0], isCenter: true };
    nodes.push(center);

    for (let i = 1; i < topics.length; i++) {
      const angle = ((i - 1) / (topics.length - 1)) * Math.PI * 2;
      const radius = 130;
      nodes.push({
        x: center.x + Math.cos(angle) * radius,
        y: center.y + Math.sin(angle) * radius,
        label: topics[i],
        isCenter: false
      });
    }
  }

  // Sequentially activate nodes
  const interval = setInterval(() => {
    if (activeCount < nodes.length) {
      activeCount++;
    } else {
      clearInterval(interval);
    }
  }, 300);

  function render() {
    ctx.clearRect(0, 0, width, height);

    const centerNode = nodes[0];
    if (!centerNode) return;

    // Draw lines from center to active outer nodes
    for (let i = 1; i < activeCount; i++) {
      ctx.beginPath();
      ctx.moveTo(centerNode.x, centerNode.y);
      ctx.lineTo(nodes[i].x, nodes[i].y);
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Draw nodes and text
    nodes.forEach((n, idx) => {
      if (idx >= activeCount) return;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.isCenter ? 12 : 7, 0, Math.PI * 2);
      ctx.fillStyle = n.isCenter ? '#2563EB' : '#0284C7';
      ctx.fill();

      ctx.font = n.isCenter ? 'bold 12px "Outfit"' : '11px "Inter"';
      ctx.fillStyle = n.isCenter ? '#0F172A' : '#334155';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, n.x, n.y + (n.isCenter ? 24 : 20));
    });

    animationFrameId = requestAnimationFrame(render);
  }

  resize();
  window.addEventListener('resize', resize);
  render();

  return () => {
    clearInterval(interval);
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('resize', resize);
  };
}
