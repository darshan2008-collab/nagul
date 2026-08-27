// Page 14: Closing Identity Sequential Kinetic Word Drops
export function initPage14Closing() {
  const container = document.getElementById('closing-words');
  if (!container) return;

  container.classList.remove('active');
  setTimeout(() => {
    container.classList.add('active');
  }, 100);
}
