document.addEventListener('DOMContentLoaded', () => {
  // 1. Saludo según la hora del día (solo en la página principal)
  const greeting = document.getElementById('greeting');
  if (greeting) {
    const hour = new Date().getHours();
    greeting.textContent = hour < 13 ? 'Buenos días' : hour < 20 ? 'Buenas tardes' : 'Buenas noches';
  }

  // 2. Modo claro / oscuro (se recuerda la elección)
  const themeBtn = document.getElementById('themeToggle');
  const applyTheme = (t) => {
    document.documentElement.dataset.theme = t;
    themeBtn.textContent = t === 'dark' ? 'Claro' : 'Oscuro';
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  };
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  applyTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // 3. Menú desplegable en móvil
  const menuBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });

  document.getElementById('year').textContent = new Date().getFullYear();
});
