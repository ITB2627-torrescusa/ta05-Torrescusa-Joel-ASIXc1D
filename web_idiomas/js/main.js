document.addEventListener('DOMContentLoaded', () => {
  const t = (s) => (window.i18n ? window.i18n.t(s) : s);

  // 1. Saludo según la hora del día (solo en la página principal)
  const greeting = document.getElementById('greeting');
  const setGreeting = () => {
    if (!greeting) return;
    const hour = new Date().getHours();
    greeting.textContent = t(hour < 13 ? 'Buenos días' : hour < 20 ? 'Buenas tardes' : 'Buenas noches');
  };

  // 2. Modo claro / oscuro (se recuerda la elección)
  const themeBtn = document.getElementById('themeToggle');
  const applyTheme = (th) => {
    document.documentElement.dataset.theme = th;
    themeBtn.textContent = t(th === 'dark' ? 'Claro' : 'Oscuro');
    themeBtn.setAttribute('aria-label', t(th === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'));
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

  // 4. Los textos creados por JavaScript se actualizan al cambiar de idioma
  document.addEventListener('langchange', () => {
    setGreeting();
    applyTheme(document.documentElement.dataset.theme);
  });
  setGreeting();

  document.getElementById('year').textContent = new Date().getFullYear();
});
