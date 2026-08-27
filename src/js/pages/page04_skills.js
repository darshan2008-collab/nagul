// Page 04: Technical Skills Developer HUD Dashboard Animation
export function initPage04Skills() {
  const cards = [
    { card: document.getElementById('skill-card-java'), ring: document.querySelector('.ring-java'), targetOffset: 120 },
    { card: document.getElementById('skill-card-cpp'), ring: document.querySelector('.ring-cpp'), targetOffset: 130 },
    { card: document.getElementById('skill-card-python'), ring: document.querySelector('.ring-python'), targetOffset: 125 }
  ];

  cards.forEach(({ ring }) => {
    if (ring) ring.style.strokeDashoffset = '314';
  });

  // Sequential activation: JAVA -> C++ -> PYTHON
  cards.forEach(({ ring, targetOffset }, index) => {
    setTimeout(() => {
      if (ring) {
        ring.style.strokeDashoffset = `${targetOffset}`;
      }
    }, (index + 1) * 350);
  });
}
