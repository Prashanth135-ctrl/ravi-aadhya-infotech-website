document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const submitBtn = document.getElementById('contact-submit');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Honeypot check
    const honeypot = form.querySelector('[name="fax_number"]');
    if (honeypot && honeypot.value) {
      // Bot detected, silently ignore
      showToast('Message sent successfully!', 'success');
      return;
    }

    // Basic validation
    const name = form.querySelector('#contact-name');
    const email = form.querySelector('#contact-email');
    const subject = form.querySelector('#contact-subject');
    const message = form.querySelector('#contact-message');

    if (!name.value.trim() || !email.value.trim() || !subject.value || !message.value.trim()) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }

    // Sanitize inputs (basic)
    const sanitize = (str) => str.replace(/[<>]/g, '');

    const formData = {
      name: sanitize(name.value.trim()),
      email: sanitize(email.value.trim()),
      phone: sanitize((form.querySelector('#contact-phone')?.value || '').trim()),
      subject: sanitize(subject.value),
      message: sanitize(message.value.trim()),
    };

    // Simulate submission (replace with actual endpoint)
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      // In production, replace with:
      // fetch('https://formspree.io/f/YOUR_ID', { method: 'POST', body: JSON.stringify(formData), headers: {'Content-Type': 'application/json'} })

      showToast('Message sent successfully! We\'ll get back to you soon.', 'success');
      form.reset();
      submitBtn.textContent = 'Send Message →';
      submitBtn.disabled = false;
    }, 1500);
  });

  function showToast(message, type) {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    // Trigger animation
    requestAnimationFrame(() => {
      toast.classList.add('visible');
    });

    // Remove after 4 seconds
    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }
});
