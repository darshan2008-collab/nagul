// Page 08: Problem Solving Transformation Flow
export function initPage08ProblemSolving() {
  const steps = document.querySelectorAll('#ps-flow .ps-step-box');
  if (!steps.length) return;

  steps.forEach(s => {
    s.classList.remove('ps-active');
    s.style.opacity = '0.4';
    s.style.transform = 'scale(0.95)';
  });

  steps.forEach((step, index) => {
    setTimeout(() => {
      step.style.opacity = '1';
      step.style.transform = 'scale(1)';
      if (index === steps.length - 1) {
        step.classList.add('ps-active');
      }
    }, index * 300);
  });
}
