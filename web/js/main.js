/* Idiomas: cada elemento traducible lleva es="..." ca="..." en="..." en el HTML.
   Este script lee el atributo del idioma elegido y lo pone en la página. */
const IDIOMAS = ['es', 'ca', 'en'];
let idioma = 'es';
try {
  const guardado = localStorage.getItem('lang');
  if (IDIOMAS.includes(guardado)) idioma = guardado;
  else {
    const nav = (navigator.language || 'es').slice(0, 2);
    if (IDIOMAS.includes(nav)) idioma = nav;
  }
} catch (e) {}
window.getLang = () => idioma;

document.addEventListener('DOMContentLoaded', () => {
  const themeBtn = document.getElementById('themeToggle');
  const greeting = document.getElementById('greeting');
  const select = document.getElementById('langSelect');

  // 1. Saludo según la hora del día (solo en la página principal)
  function setGreeting() {
    if (!greeting) return;
    const hour = new Date().getHours();
    const i = hour < 13 ? 0 : hour < 20 ? 1 : 2;
    greeting.textContent = greeting.getAttribute(idioma).split('|')[i];
  }

  // 2. Modo claro / oscuro (se recuerda la elección)
  function applyTheme(th) {
    document.documentElement.dataset.theme = th;
    themeBtn.textContent = themeBtn.getAttribute(idioma).split('|')[th === 'dark' ? 1 : 0];
  }
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}
  const inicial = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // 3. Cambio de idioma: recorre los elementos con es / ca / en
  function traducir() {
    document.querySelectorAll('[es][ca][en]').forEach(el => {
      if (el.hasAttribute('data-dinamico')) return;
      const txt = el.getAttribute(idioma);
      if (el.tagName === 'IMG') el.alt = txt;
      else if (el.tagName === 'META') el.content = txt;
      else if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', txt);
      else el.textContent = txt;
    });
    document.documentElement.lang = idioma;
    if (select) select.value = idioma;
    setGreeting();
    applyTheme(document.documentElement.dataset.theme || inicial);
    document.dispatchEvent(new CustomEvent('langchange', { detail: idioma }));
  }
  select.addEventListener('change', () => {
    idioma = select.value;
    try { localStorage.setItem('lang', idioma); } catch (e) {}
    traducir();
  });

  // 4. Menú desplegable en móvil
  const menuBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  traducir();
});
