/* ─── Admission Form Logic ─── */
(function() {
  const form = document.getElementById('admissionForm');
  if (!form) return;

  // EmailJS Initialization (Placeholders)
  if (typeof emailjs !== 'undefined') {
    emailjs.init("YOUR_PUBLIC_KEY");
  }

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = document.getElementById('btnSubmit');
    const successMsg = document.getElementById('formSuccess');
    
    btn.innerText = 'প্রসেসিং হচ্ছে...';
    btn.disabled = true;

    // Simulation of sending data to admins: jabbargaffarabdul@gmail.com, abdurrahmanbd898@gmail.com
    setTimeout(() => {
        successMsg.style.display = 'block';
        btn.innerText = 'আবেদনপত্র সাবমিট করুন';
        btn.disabled = false;
        form.reset();
        setTimeout(() => { successMsg.style.display = 'none'; }, 8000);
    }, 1500);
  });
})();
