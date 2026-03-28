/* ─── Contact Form Logic ─── */
(function() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const successMsg = document.getElementById('formSuccess');
    if (successMsg) successMsg.style.display = 'block';
    form.reset();
    setTimeout(() => {
      if (successMsg) successMsg.style.display = 'none';
    }, 5000);
  });
})();
