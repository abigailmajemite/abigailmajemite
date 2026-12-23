// Formspree-powered booking and contact forms.
// Replace the placeholder IDs in booking.html and contact.html with your Formspree form IDs.
document.querySelectorAll('form[data-formspree]').forEach(form => {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const button = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.notice');
    const originalText = button ? button.textContent : '';

    if (button) {
      button.disabled = true;
      button.textContent = 'Sending...';
    }
    if (status) {
      status.style.display = 'block';
      status.textContent = 'Sending your request...';
    }

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        form.reset();
        if (status) status.textContent = 'Thank you! Your request has been sent successfully. Abigail will review it and contact you to confirm availability.';
      } else {
        const result = await response.json().catch(() => ({}));
        const message = result.errors?.map(error => error.message).join(', ');
        if (status) status.textContent = message || 'We could not send your request. Please check the Formspree form ID or try again.';
      }
    } catch (error) {
      if (status) status.textContent = 'Connection error. Please check your internet connection and try again.';
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = originalText;
      }
    }
  });
});
