// Page 03: Education Timeline Step-by-Step Progressive Animation
export function initPage03Education() {
  const timelineProgress = document.getElementById('timeline-progress');
  const steps = document.querySelectorAll('#education-timeline .timeline-step');
  
  if (!timelineProgress || !steps.length) return;

  // Reset steps
  timelineProgress.style.width = '0%';
  steps.forEach(s => s.classList.remove('active'));

  // Trigger progressive drawing
  let currentStep = 0;
  const interval = setInterval(() => {
    if (currentStep < steps.length) {
      steps[currentStep].classList.add('active');
      const progressPercent = ((currentStep + 1) / steps.length) * 100;
      timelineProgress.style.width = `${progressPercent}%`;
      currentStep++;
    } else {
      clearInterval(interval);
    }
  }, 400);

  return () => clearInterval(interval);
}
