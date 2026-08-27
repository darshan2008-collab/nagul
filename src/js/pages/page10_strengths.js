// Page 10: Kinetic Typography Entrance Vectors
export function initPage10Strengths() {
  const words = document.querySelectorAll('#kinetic-strengths .kt-word');
  if (!words.length) return;

  words.forEach(w => {
    const dir = w.getAttribute('data-dir');
    let transformStart = '';
    if (dir === 'left') transformStart = 'translateX(-100px)';
    else if (dir === 'right') transformStart = 'translateX(100px)';
    else if (dir === 'top') transformStart = 'translateY(-80px)';
    else if (dir === 'bottom') transformStart = 'translateY(80px)';

    w.style.opacity = '0';
    w.style.transform = transformStart;
  });

  words.forEach((w, index) => {
    setTimeout(() => {
      w.style.opacity = '1';
      w.style.transform = 'translate(0, 0)';
    }, index * 180);
  });
}
