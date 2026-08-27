// Page 05: Java Digital Architecture Progressive Assembly Animation
export function initPage05Java() {
  const container = document.getElementById('java-arch-diagram');
  if (!container) return;

  const nodes = container.querySelectorAll('.arch-node, .arch-code-block');
  nodes.forEach(n => {
    n.style.opacity = '0';
    n.style.transform = 'translateY(15px)';
    n.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  nodes.forEach((node, index) => {
    setTimeout(() => {
      node.style.opacity = '1';
      node.style.transform = 'translateY(0)';
    }, index * 200);
  });
}
