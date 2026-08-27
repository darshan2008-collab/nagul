// Page 12: Career Roadmap Progressive Activation
export function initPage12Career() {
  const stages = document.querySelectorAll('#career-roadmap .crm-stage');
  if (!stages.length) return;

  stages.forEach(s => s.classList.remove('crm-active'));

  let currentStage = 0;
  const interval = setInterval(() => {
    if (currentStage < stages.length) {
      stages[currentStage].classList.add('crm-active');
      currentStage++;
    } else {
      clearInterval(interval);
    }
  }, 400);

  return () => clearInterval(interval);
}
