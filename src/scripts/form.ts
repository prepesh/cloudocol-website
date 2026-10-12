/**
 * Inquiry form: client-side validation, loading / success / error states.
 *
 * Delivery: if PUBLIC_FORM_ENDPOINT is configured the form is POSTed there as
 * JSON (Formspree-compatible). Otherwise it falls back to opening the visitor's
 * email client with the message prefilled, so the form is never a dead end.
 */
type Field = HTMLInputElement | HTMLTextAreaElement;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const messages: Record<string, (el: Field) => string | null> = {
  name: (el) => (el.value.trim().length < 2 ? 'Please enter your name.' : null),
  email: (el) => {
    const v = el.value.trim();
    if (!v) return 'Please enter your work email.';
    return EMAIL_RE.test(v) ? null : 'Please enter a valid email address, like name@company.com.';
  },
  company: (el) => (el.value.trim().length < 2 ? 'Please enter your company name.' : null),
  message: (el) => {
    const len = el.value.trim().length;
    if (!len) return 'Please describe your project requirements.';
    return len < 20 ? `Please add a little more detail (at least 20 characters — ${20 - len} to go).` : null;
  },
};

document.querySelectorAll<HTMLElement>('[data-form-root]').forEach((root) => {
  const form = root.querySelector<HTMLFormElement>('[data-form]')!;
  const success = root.querySelector<HTMLElement>('[data-form-success]')!;
  const alertBox = root.querySelector<HTMLElement>('[data-form-error]')!;
  const status = root.querySelector<HTMLElement>('[data-form-status]')!;
  const submit = root.querySelector<HTMLButtonElement>('[data-submit]')!;
  const submitLabel = root.querySelector<HTMLElement>('[data-submit-label]')!;
  const counter = root.querySelector<HTMLElement>('[data-count]');
  const inbox = form.dataset.email ?? '';
  const touched = new Set<string>();

  // Preselect a service from ?service=…
  const service = new URLSearchParams(window.location.search).get('service');
  const select = root.querySelector<HTMLSelectElement>('[data-service-select]');
  if (service && select && Array.from(select.options).some((o) => o.value === service)) select.value = service;

  const field = (name: string) => form.elements.namedItem(name) as Field;

  const validate = (name: string) => {
    const el = field(name);
    const msg = messages[name]?.(el) ?? null;
    const err = root.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (err) err.textContent = msg ?? '';
    return !msg;
  };

  Object.keys(messages).forEach((name) => {
    const el = field(name);
    el.addEventListener('blur', () => {
      if (el.value.trim()) touched.add(name);
      if (touched.has(name)) validate(name);
    });
    el.addEventListener('input', () => {
      if (touched.has(name) || el.getAttribute('aria-invalid') === 'true') validate(name);
    });
  });

  const message = field('message');
  const updateCount = () => counter && (counter.textContent = String(message.value.length));
  message.addEventListener('input', updateCount);

  const setBusy = (busy: boolean) => {
    form.setAttribute('aria-busy', String(busy));
    submit.disabled = busy;
    submitLabel.textContent = busy ? 'Sending…' : 'Send inquiry';
    status.textContent = busy ? 'Sending your inquiry…' : '';
  };

  const showError = (title: string, text: string) => {
    root.querySelector('[data-form-error-title]')!.textContent = title;
    root.querySelector('[data-form-error-text]')!.textContent = text;
    alertBox.hidden = false;
    alertBox.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };

  const showSuccess = (title?: string, text?: string) => {
    if (title) root.querySelector('[data-success-title]')!.textContent = title;
    if (text) root.querySelector('[data-success-text]')!.textContent = text;
    form.hidden = true;
    success.hidden = false;
    success.focus();
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    alertBox.hidden = true;

    const names = Object.keys(messages);
    names.forEach((n) => touched.add(n));
    const invalid = names.filter((n) => !validate(n));
    if (invalid.length) {
      status.textContent = `${invalid.length} ${invalid.length === 1 ? 'field needs' : 'fields need'} attention.`;
      field(invalid[0]).focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    // Honeypot: silently accept bot submissions without sending them.
    if (data.website) {
      showSuccess();
      return;
    }
    delete data.website;
    const serviceLabel = select?.selectedOptions[0]?.value ? select.selectedOptions[0].text : 'Not specified';

    setBusy(true);
    const endpoint = form.dataset.endpoint?.trim();

    if (!endpoint) {
      const body = [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Company: ${data.company}`,
        `Area of interest: ${serviceLabel}`,
        '',
        data.message,
      ].join('\n');
      const href = `mailto:${inbox}?subject=${encodeURIComponent(`Project inquiry — ${data.company}`)}&body=${encodeURIComponent(body)}`;
      window.location.href = href;
      window.setTimeout(() => {
        setBusy(false);
        showSuccess(
          'Almost there — finish sending in your email app.',
          `Your email app should have opened with your inquiry prefilled. If it didn't, email us directly at ${inbox}.`,
        );
      }, 600);
      return;
    }

    try {
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 15000);
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, service: serviceLabel, _subject: `Project inquiry — ${data.company}` }),
        signal: controller.signal,
      });
      window.clearTimeout(timeout);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setBusy(false);
      form.reset();
      updateCount();
      showSuccess();
    } catch {
      setBusy(false);
      showError(
        'We couldn’t send your inquiry.',
        `Please check your connection and try again. If the problem continues, email us at ${inbox}.`,
      );
    }
  });

  root.querySelector('[data-form-reset]')?.addEventListener('click', () => {
    form.reset();
    touched.clear();
    root.querySelectorAll('[aria-invalid]').forEach((el) => el.setAttribute('aria-invalid', 'false'));
    root.querySelectorAll('[data-error-for]').forEach((el) => (el.textContent = ''));
    updateCount();
    success.hidden = true;
    form.hidden = false;
    field('name').focus();
  });
});

export {};
