document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const ok = document.getElementById('formOk');
  const msg = document.getElementById('mensaje');
  const counter = document.getElementById('c-mensaje');

  // Cada <p class="error"> lleva su mensaje en es / ca / en
  function check(field) {
    const err = document.getElementById('e-' + field.name);
    const valid = field.value.trim() !== '' && field.checkValidity();
    err.textContent = valid ? '' : err.getAttribute(window.getLang());
    field.setAttribute('aria-invalid', String(!valid));
    return valid;
  }

  const fields = [...form.querySelectorAll('input, select, textarea')];
  fields.forEach(f => {
    f.addEventListener('blur', () => check(f));
    f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); });
  });

  msg.addEventListener('input', () => { counter.textContent = msg.value.length + ' / 500'; });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    ok.textContent = '';
    const results = fields.map(check);
    const firstBad = fields[results.indexOf(false)];
    if (firstBad) { firstBad.focus(); return; }
    ok.textContent = ok.getAttribute(window.getLang()) + ' ' + form.nombre.value.trim().split(' ')[0] + '.';
    form.reset();
    counter.textContent = '0 / 500';
  });

  document.addEventListener('langchange', () => {
    ok.textContent = '';
    fields.forEach(f => { if (f.getAttribute('aria-invalid') === 'true') check(f); });
  });
});
