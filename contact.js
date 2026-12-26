// Contact form transport. The public Formspree form ID is configured in the HTML action.
(() => {
  const form = document.querySelector('#contact-form[data-formspree]');
  if (!form) return;
  const button = form.querySelector('button[type="submit"]');
  const status = form.querySelector('#form-status');
  const fields = ['name', 'email', 'message'].map(name => form.elements.namedItem(name));
  const honeypot = form.elements.namedItem('_gotcha');
  const originalLabel = button.textContent;
  let endpoint;
  let submitting = false;

  function report(state, text) {
    status.dataset.state = state;
    status.textContent = text;
  }

  try {
    const url = new URL(form.getAttribute('action'), location.href);
    if (url.origin === 'https://formspree.io' && /^\/f\/[a-zA-Z0-9]+$/.test(url.pathname)
      && !url.search && !url.hash) endpoint = url.href;
  } catch (_) {
    // Unconfigured or invalid endpoints must not send a message anywhere.
  }
  if (!endpoint) {
    button.disabled = true;
    report('error', 'The online form is not configured. Please use the email address above.');
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submitting) return;
    if (!endpoint) {
      report('error', 'The online form is not configured. Please email directly.');
      return;
    }
    for (const field of fields) field.value = field.value.trim();
    if (!form.reportValidity()) return;
    if (honeypot.value) {
      report('error', 'Unable to submit this message. Please email directly.');
      return;
    }

    const payload = new FormData(form);
    submitting = true;
    button.disabled = true;
    button.textContent = 'Sending…';
    for (const field of fields) field.readOnly = true;
    report('pending', 'Submitting your message…');
    form.setAttribute('aria-busy', 'true');

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    let state = 'error';
    let message = 'Could not confirm submission. Your message is still here; please try again or email directly.';
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: payload,
        headers: { Accept: 'application/json' },
        credentials: 'omit',
        redirect: 'error',
        referrerPolicy: 'strict-origin-when-cross-origin',
        signal: controller.signal
      });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.ok === true && !result.error && !result.errors?.length) {
        // The backend acknowledged the submission; email delivery is handled by Formspree.
        state = 'success';
        message = 'Thank you. Your message has been submitted.';
        form.reset();
      } else if (response.status === 429) {
        message = 'The form is temporarily rate-limited. Please wait before trying again or email directly.';
      } else if (response.status === 400 || response.status === 422) {
        message = 'The form service could not accept this message. Please check your details or email directly.';
      }
    } catch (_) {
      // Network failure or timeout is not proof that the service did not receive the message.
      // Preserve the user's draft and never automatically retry.
    } finally {
      clearTimeout(timeout);
      submitting = false;
      form.removeAttribute('aria-busy');
      for (const field of fields) field.readOnly = false;
      button.disabled = false;
      button.textContent = originalLabel;
      report(state, message);
      status.focus({preventScroll:true});
    }
  });
})();
