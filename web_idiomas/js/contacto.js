document.addEventListener('DOMContentLoaded', () => {
  const t = (s) => (window.i18n ? window.i18n.t(s) : s);
  const form = document.getElementById('contactForm');
  const ok = document.getElementById('formOk');
  const msg = document.getElementById('mensaje');
  const counter = document.getElementById('c-mensaje');

  const texts = {
    nombre: 'Escribe tu nombre usando solo letras (entre 2 y 60).',
    email: 'Escribe un correo válido, por ejemplo nombre@dominio.es.',
    telefono: 'Escribe 9 cifras y que empiece por 6, 7, 8 o 9.',
    asunto: 'Elige un asunto de la lista.',
    mensaje: 'El mensaje debe tener al menos 20 caracteres.'
  };

  function check(field) {
    const err = document.getElementById('e-' + field.name);
    const valid = field.value.trim() !== '' && field.checkValidity();
    err.textContent = valid ? '' : t(texts[field.name]);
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
    ok.textContent = t('Mensaje enviado. Gracias por escribir,') + ' ' + form.nombre.value.trim().split(' ')[0] + '.';
    form.reset();
    counter.textContent = '0 / 500';
  });

  // Al cambiar de idioma se vuelven a escribir los errores visibles
  document.addEventListener('langchange', () => {
    ok.textContent = '';
    fields.forEach(f => { if (f.getAttribute('aria-invalid') === 'true') check(f); });
  });
});
