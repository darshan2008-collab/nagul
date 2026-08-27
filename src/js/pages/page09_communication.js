// Page 09: Communication — Real-Time Signal Waveform & Telemetry Visualizer (Zero-Lag Optimized)
export function initPage09Communication() {
  const canvas = document.getElementById('canvas-comm');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let animationFrameId;
  let width, height;
  let step = 0;
  let isVisible = false;

  function resize() {
    const newWidth = canvas.parentElement.clientWidth;
    const newHeight = canvas.parentElement.clientHeight || 200;
    if (newWidth !== width || Math.abs(newHeight - height) > 80) {
      width = canvas.width = newWidth;
      height = canvas.height = newHeight;
    }
  }

  function render() {
    if (!isVisible) return;

    ctx.clearRect(0, 0, width, height);

    // Draw background technical grid
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.7)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 30) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Sine Signal Wave
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    const cy = height / 2;
    for (let x = 0; x < width; x += 3) {
      const y = cy + Math.sin((x + step) * 0.03) * 35 * Math.sin((x + step) * 0.008);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Pulse node indicator
    const px = (step * 3) % width;
    const py = cy + Math.sin((px + step) * 0.03) * 35 * Math.sin((px + step) * 0.008);
    ctx.beginPath();
    ctx.arc(px, py, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#10B981';
    ctx.fill();

    step += 2;
    animationFrameId = requestAnimationFrame(render);
  }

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
