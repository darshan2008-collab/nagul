// Nagul Shree Portfolio PDF Export Engine using html2pdf.js
import html2pdf from 'html2pdf.js';

export async function exportPortfolioPDF() {
  const btnExport = document.getElementById('btn-export-pdf');
  if (btnExport) {
    btnExport.disabled = true;
    btnExport.innerHTML = `
      <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"></path></svg>
      <span>GENERATING PDF...</span>
    `;
  }

  try {
    const renderWrapper = document.getElementById('pdf-render-wrapper');
    renderWrapper.innerHTML = '';
    renderWrapper.classList.add('exporting');

    // Clone all 14 slide pages into PDF export container
    const slides = document.querySelectorAll('.slide-page');
    slides.forEach((slide) => {
      const pageClone = slide.cloneNode(true);
      pageClone.removeAttribute('id');
      pageClone.classList.add('pdf-export-page');
      pageClone.classList.add('active-slide');

      // Make sure all elements in clone are visible
      pageClone.querySelectorAll('*').forEach(el => {
        el.style.opacity = '1';
        el.style.visibility = 'visible';
        el.style.transform = 'none';
      });

      renderWrapper.appendChild(pageClone);
    });

    const opt = {
      margin: 0,
      filename: 'Nagul_Shree_Portfolio_BE_CSE.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
        logging: false,
        windowWidth: 1200
      },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'landscape' }
    };

    await html2pdf().set(opt).from(renderWrapper).save();

  } catch (err) {
    console.error('PDF Generation Error:', err);
    // Fallback to browser print window if html2pdf encounters an issue
    window.print();
  } finally {
    const renderWrapper = document.getElementById('pdf-render-wrapper');
    if (renderWrapper) {
      renderWrapper.innerHTML = '';
      renderWrapper.classList.remove('exporting');
    }
    if (btnExport) {
      btnExport.disabled = false;
      btnExport.innerHTML = `
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
        <span>EXPORT PDF</span>
      `;
    }
  }
}
