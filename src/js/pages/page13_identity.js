// Page 13: Geometric Emblem Construction Animation
export function initPage13Identity() {
  const svg = document.getElementById('identity-symbol-svg');
  if (!svg) return;

  const hex = svg.querySelector('.sym-hex');
  const codeArrows = svg.querySelectorAll('.sym-code-arrow');
  const logicCore = svg.querySelector('.sym-logic-core');
  const growthArrow = svg.querySelector('.sym-growth-arrow');

  [hex, logicCore, growthArrow, ...codeArrows].forEach(el => {
    if (el) {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.6s ease';
    }
  });

  setTimeout(() => { if (hex) hex.style.opacity = '1'; }, 100);
  setTimeout(() => { if (logicCore) logicCore.style.opacity = '1'; }, 350);
  setTimeout(() => { codeArrows.forEach(a => a.style.opacity = '1'); }, 600);
  setTimeout(() => { if (growthArrow) growthArrow.style.opacity = '1'; }, 850);
}
