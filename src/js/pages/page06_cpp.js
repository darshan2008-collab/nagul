// Page 06: C++ Blueprint Construction Animation
export function initPage06Cpp() {
  const container = document.getElementById('cpp-blueprint');
  if (!container) return;

  const rects = container.querySelectorAll('.bp-rect, .bp-rect-active');
  const paths = container.querySelectorAll('.bp-path');

  rects.forEach(r => {
    r.style.opacity = '0';
    r.style.transition = 'opacity 0.6s ease';
  });

  paths.forEach(p => {
    p.style.strokeDasharray = '200';
    p.style.strokeDashoffset = '200';
    p.style.transition = 'stroke-dashoffset 1s ease';
  });

  // Reveal rects then connect blueprint paths
  rects.forEach((r, i) => {
    setTimeout(() => { r.style.opacity = '1'; }, i * 250);
  });

  setTimeout(() => {
    paths.forEach(p => { p.style.strokeDashoffset = '0'; });
  }, 750);
}
