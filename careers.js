document.addEventListener('DOMContentLoaded', () => {
  const gateway = document.getElementById('eligibility-gateway');
  if (!gateway) return;

  const toggleBtns = gateway.querySelectorAll('.gateway__toggle-btn');
  const scoreInput = document.getElementById('score-input');
  const scoreHint = document.getElementById('score-hint');
  const checkBtn = document.getElementById('check-btn');
  const resultDiv = document.getElementById('gateway-result');
  const appForm = document.getElementById('application-form');

  let mode = 'cgpa'; // or 'percentage'

  // Toggle between CGPA and Percentage
  toggleBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      toggleBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      mode = i === 0 ? 'cgpa' : 'percentage';

      if (mode === 'cgpa') {
        scoreInput.max = '10';
        scoreInput.step = '0.1';
        scoreInput.placeholder = 'e.g., 9.2';
        scoreHint.textContent = 'Enter your current aggregate CGPA on a 10-point scale';
      } else {
        scoreInput.max = '100';
        scoreInput.step = '0.1';
        scoreInput.placeholder = 'e.g., 92.5';
        scoreHint.textContent = 'Enter your current aggregate percentage';
      }

      scoreInput.value = '';
      resultDiv.style.display = 'none';
      resultDiv.className = 'gateway__result';
    });
  });

  // Check eligibility
  checkBtn.addEventListener('click', () => {
    const value = parseFloat(scoreInput.value);

    if (isNaN(value) || value < 0) {
      scoreInput.focus();
      return;
    }

    const threshold = mode === 'cgpa' ? 9.0 : 90;
    const max = mode === 'cgpa' ? 10 : 100;

    if (value > max) {
      scoreInput.focus();
      return;
    }

    if (value >= threshold) {
      // SUCCESS
      resultDiv.className = 'gateway__result gateway__result--success';
      resultDiv.innerHTML = `<h4>✓ Congratulations!</h4><p>You meet our eligibility criteria. Please complete the application form below.</p>`;
      resultDiv.style.display = 'block';

      // Show application form
      if (appForm) {
        appForm.classList.add('visible');
        // Pre-fill score
        const scoreField = appForm.querySelector('#app-score');
        if (scoreField) scoreField.value = value + (mode === 'cgpa' ? ' CGPA' : '%');
        // Smooth scroll to form
        setTimeout(() => {
          appForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
      }
    } else {
      // FAIL
      resultDiv.className = 'gateway__result gateway__result--fail';
      resultDiv.innerHTML = `<h4>Eligibility Not Met</h4><p>Our programs currently require a minimum of ${mode === 'cgpa' ? '9.0 CGPA' : '90%'} aggregate. We encourage you to continue excelling academically and check back when you meet the threshold.</p><p style="margin-top: 0.75rem;"><a href="contact.html" class="btn btn--outline btn--small">Contact Us for Guidance</a></p>`;
      resultDiv.style.display = 'block';

      // Hide application form
      if (appForm) appForm.classList.remove('visible');
    }
  });

  // Allow Enter key to trigger check
  scoreInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      checkBtn.click();
    }
  });

  // Apply buttons scroll to gateway
  document.querySelectorAll('[data-apply]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      gateway.scrollIntoView({ behavior: 'smooth', block: 'center' });
      scoreInput.focus();
    });
  });
});
