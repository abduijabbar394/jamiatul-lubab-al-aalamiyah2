/* Syllabus accordion JS */
document.addEventListener('DOMContentLoaded', () => {

  // Standard accordions
  document.querySelectorAll('.accordion-item').forEach(item => {
    const header = item.querySelector('.accordion-header');
    header?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      // Open clicked (toggle)
      if (!isOpen) item.classList.add('open');
    });
  });

  // Kitab special card
  const kitabCard = document.querySelector('.kitab-card');
  const kitabHeader = document.querySelector('.kitab-header');
  kitabHeader?.addEventListener('click', () => {
    kitabCard?.classList.toggle('open');
  });

  // Handle hash anchor (from departments page)
  const hash = window.location.hash;
  if (hash) {
    const target = document.querySelector(hash);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Open the accordion if it is one
        const accItem = target.querySelector('.accordion-item') || target.closest('.accordion-item');
        if (accItem) accItem.classList.add('open');
        // Kitab special
        if (target.classList.contains('kitab-card') || target.id === 'kitab') {
          const kc = document.querySelector('.kitab-card');
          kc?.classList.add('open');
        }
      }, 400);
    }
  }
});
