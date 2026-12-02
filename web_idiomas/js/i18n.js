/* Cambio de idioma: Español (es), Català (ca), English (en).
   El HTML está escrito en español. Este script busca cada texto en el
   diccionario (la clave es el texto en español) y lo sustituye. */
const TEXTOS = [
  // [español, català, english]
  ["Menú", "Menú", "Menu"],
  ["Inicio", "Inici", "Home"],
  ["Sobre mí", "Sobre mi", "About me"],
  ["Mi compañero", "El meu company", "My teammate"],
  ["Proyectos", "Projectes", "Projects"],
  ["Contacto", "Contacte", "Contact"],
  ["Idioma", "Idioma", "Language"],
  ["Navegación principal", "Navegació principal", "Main navigation"],
  ["Joel Torrescusa Gil, inicio", "Joel Torrescusa Gil, inici", "Joel Torrescusa Gil, home"],
  ["Oscuro", "Fosc", "Dark"],
  ["Claro", "Clar", "Light"],
  ["Cambiar a modo oscuro", "Canvia al mode fosc", "Switch to dark mode"],
  ["Cambiar a modo claro", "Canvia al mode clar", "Switch to light mode"],
  ["Buenos días", "Bon dia", "Good morning"],
  ["Buenas tardes", "Bona tarda", "Good afternoon"],
  ["Buenas noches", "Bona nit", "Good evening"],
  ["Tu Nombre. Todos los derechos reservados.", "Tu Nombre. Tots els drets reservats.", "Tu Nombre. All rights reserved."],

  ["Portfolio personal de un estudiante de ASIR: proyectos de sistemas, redes y desarrollo web.", "Portfolio personal d'un estudiant d'ASIX: projectes de sistemes, xarxes i desenvolupament web.", "Personal portfolio of an ASIR student: systems, networking and web development projects."],
  ["Soy Tu Nombre, administrador de sistemas en formación.", "Sóc Tu Nombre, administrador de sistemes en formació.", "I'm Tu Nombre, a systems administrator in training."],
  ["Terminal con datos de presentación", "Terminal amb dades de presentació", "Terminal with introduction details"],
  ["Tu Nombre, estudiante de ASIR en el Institut Tecnològic de Barcelona", "Tu Nombre, estudiant d'ASIX a l'Institut Tecnològic de Barcelona", "Tu Nombre, ASIR student at the Institut Tecnològic de Barcelona"],
  ["Ver todos los proyectos", "Veure tots els projectes", "See all projects"],
  ["Presentación", "Presentació", "Introduction"],
  ["Estudio el ciclo de Administración de Sistemas Informáticos en Red. Me interesa montar y mantener redes, servidores y webs que funcionen de forma estable.", "Estudio el cicle d'Administració de Sistemes Informàtics en Xarxa. M'interessa muntar i mantenir xarxes, servidors i webs que funcionin de manera estable.", "I'm studying Network Systems Administration. I like building and maintaining networks, servers and websites that run reliably."],
  ["Esta web es mi práctica del módulo de Lenguajes de Marcas: HTML semántico, CSS responsivo y JavaScript.", "Aquesta web és la meva pràctica del mòdul de Llenguatges de Marques: HTML semàntic, CSS responsiu i JavaScript.", "This website is my markup languages assignment: semantic HTML, responsive CSS and JavaScript."],
  ["Herramientas", "Eines", "Tools"],
  ["Redes", "Xarxes", "Networking"],
  ["Proyectos destacados", "Projectes destacats", "Featured projects"],
  ["Esquema de la red de una oficina pequeña", "Esquema de la xarxa d'una oficina petita", "Diagram of a small office network"],
  ["Panel de un servidor web en funcionamiento", "Tauler d'un servidor web en funcionament", "Dashboard of a running web server"],
  ["Red de una oficina", "Xarxa d'una oficina", "Office network"],
  ["Diseño y configuración de una red con VLAN para tres departamentos.", "Disseny i configuració d'una xarxa amb VLAN per a tres departaments.", "Design and setup of a VLAN network for three departments."],
  ["Ver detalle", "Veure el detall", "View details"],
  ["Servidor web", "Servidor web", "Web server"],
  ["Instalación de un servidor web en Linux con una página publicada.", "Instal·lació d'un servidor web a Linux amb una pàgina publicada.", "Installing a web server on Linux with a published page."],

  ["Quién soy, mi formación y mis habilidades.", "Qui sóc, la meva formació i les meves habilitats.", "Who I am, my education and my skills."],
  ["Estudiante de sistemas con ganas de aprender.", "Estudiant de sistemes amb ganes d'aprendre.", "Systems student eager to learn."],
  ["Me llamo Tu Nombre y estudio ASIR. Aquí cuento de dónde vengo, qué sé hacer y qué busco.", "Em dic Tu Nombre i estudio ASIX. Aquí explico d'on vinc, què sé fer i què busco.", "My name is Tu Nombre and I study ASIR. Here I explain where I come from, what I can do and what I'm looking for."],
  ["Formación y experiencia", "Formació i experiència", "Education and experience"],
  ["2026 – actualidad", "2026 – actualitat", "2026 – present"],
  ["CFGS Administración de Sistemas Informáticos en Red, Institut Tecnològic de Barcelona.", "CFGS Administració de Sistemes Informàtics en Xarxa, Institut Tecnològic de Barcelona.", "Higher vocational degree in Network Systems Administration, Institut Tecnològic de Barcelona."],
  ["Bachillerato o ciclo anterior (cambia este texto).", "Batxillerat o cicle anterior (canvia aquest text).", "Previous school or vocational studies (change this text)."],
  ["Experiencia", "Experiència", "Experience"],
  ["Prácticas, voluntariado o proyectos personales (cambia este texto).", "Pràctiques, voluntariat o projectes personals (canvia aquest text).", "Internships, volunteering or personal projects (change this text)."],
  ["Habilidades", "Habilitats", "Skills"],

  ["Página de mi compañero de equipo.", "Pàgina del meu company d'equip.", "My teammate's page."],
  ["Nombre del compañero, compañero de equipo.", "Nom del company, company d'equip.", "Teammate's name, my team partner."],
  ["Presentación de mi compañero de práctica. Cada uno publica su portfolio con sus propios datos.", "Presentació del meu company de pràctica. Cadascú publica el seu portfolio amb les seves pròpies dades.", "Introduction to my assignment partner. Each of us publishes a portfolio with our own details."],

  ["Listado de todos mis proyectos.", "Llistat de tots els meus projectes.", "List of all my projects."],
  ["Todos los proyectos", "Tots els projectes", "All projects"],
  ["Los dos primeros tienen página de detalle.", "Els dos primers tenen pàgina de detall.", "The first two have a detail page."],
  ["VLAN para tres departamentos.", "VLAN per a tres departaments.", "VLANs for three departments."],
  ["Servidor web en Linux con página publicada.", "Servidor web a Linux amb pàgina publicada.", "Linux web server with a published page."],
  ["Script de copias de seguridad", "Script de còpies de seguretat", "Backup script"],
  ["Automatización con Bash (añade el detalle).", "Automatització amb Bash (afegeix el detall).", "Automation with Bash (add the details)."],
  ["Portfolio personal", "Portfolio personal", "Personal portfolio"],
  ["Esta misma web, hecha con HTML, CSS y JS.", "Aquesta mateixa web, feta amb HTML, CSS i JS.", "This very website, built with HTML, CSS and JS."],
  ["Detalle próximamente", "Detall properament", "Details coming soon"],

  ["Detalle del proyecto Red de una oficina.", "Detall del projecte Xarxa d'una oficina.", "Details of the Office network project."],
  ["Detalle del proyecto Servidor web.", "Detall del projecte Servidor web.", "Details of the Web server project."],
  ["← Volver a proyectos", "← Tornar als projectes", "← Back to projects"],
  ["Imagen del proyecto Red de una oficina", "Imatge del projecte Xarxa d'una oficina", "Image of the Office network project"],
  ["Imagen del proyecto Servidor web", "Imatge del projecte Servidor web", "Image of the Web server project"],
  ["Descripción", "Descripció", "Description"],
  ["Explica aquí el objetivo del proyecto, qué problema resuelve y cómo lo hiciste, paso a paso.", "Explica aquí l'objectiu del projecte, quin problema resol i com ho vas fer, pas a pas.", "Explain here the project's goal, the problem it solves and how you did it, step by step."],
  ["Añade qué aprendiste y qué mejorarías si lo repitieras.", "Afegeix què vas aprendre i què milloraries si ho repetissis.", "Add what you learned and what you would improve if you did it again."],
  ["Hablemos de este proyecto", "Parlem d'aquest projecte", "Let's talk about this project"],
  ["Tecnologías", "Tecnologies", "Technologies"],
  ["HTML y CSS", "HTML i CSS", "HTML and CSS"],

  ["Formulario de contacto con validación.", "Formulari de contacte amb validació.", "Contact form with validation."],
  ["Escríbeme y te respondo en cuanto pueda. Todos los campos son obligatorios.", "Escriu-me i et responc tan aviat com pugui. Tots els camps són obligatoris.", "Write to me and I'll reply as soon as I can. All fields are required."],
  ["Nombre y apellidos", "Nom i cognoms", "Full name"],
  ["Correo electrónico", "Correu electrònic", "Email address"],
  ["Teléfono (9 cifras)", "Telèfon (9 xifres)", "Phone number (9 digits)"],
  ["Asunto", "Assumpte", "Subject"],
  ["Elige una opción", "Tria una opció", "Choose an option"],
  ["Quiero colaborar", "Vull col·laborar", "I want to collaborate"],
  ["Oferta de prácticas", "Oferta de pràctiques", "Internship offer"],
  ["Pregunta sobre un proyecto", "Pregunta sobre un projecte", "Question about a project"],
  ["Mensaje (mínimo 20 caracteres)", "Missatge (mínim 20 caràcters)", "Message (at least 20 characters)"],
  ["Enviar mensaje", "Enviar missatge", "Send message"],
  ["Escribe tu nombre usando solo letras (entre 2 y 60).", "Escriu el teu nom amb només lletres (entre 2 i 60).", "Enter your name using letters only (2 to 60)."],
  ["Escribe un correo válido, por ejemplo nombre@dominio.es.", "Escriu un correu vàlid, per exemple nom@domini.cat.", "Enter a valid email, for example name@domain.com."],
  ["Escribe 9 cifras y que empiece por 6, 7, 8 o 9.", "Escriu 9 xifres que comencin per 6, 7, 8 o 9.", "Enter 9 digits starting with 6, 7, 8 or 9."],
  ["Elige un asunto de la lista.", "Tria un assumpte de la llista.", "Choose a subject from the list."],
  ["El mensaje debe tener al menos 20 caracteres.", "El missatge ha de tenir almenys 20 caràcters.", "The message must be at least 20 characters long."],
  ["Mensaje enviado. Gracias por escribir,", "Missatge enviat. Gràcies per escriure,", "Message sent. Thanks for writing,"]
];

const IDIOMAS = ['es', 'ca', 'en'];
const DICT = {};
TEXTOS.forEach(([es, ca, en]) => { DICT[es] = { ca, en }; });

let idioma = 'es';
try {
  const guardado = localStorage.getItem('lang');
  if (IDIOMAS.includes(guardado)) idioma = guardado;
  else {
    const nav = (navigator.language || 'es').slice(0, 2);
    if (IDIOMAS.includes(nav)) idioma = nav;
  }
} catch (e) {}

function traducir(texto) {
  const m = texto.match(/^(\s*)([\s\S]*?)(\s*)$/);
  const entrada = DICT[m[2]];
  if (idioma === 'es' || !entrada || !entrada[idioma]) return texto;
  return m[1] + entrada[idioma] + m[3];
}

window.i18n = { t: (s) => traducir(s), get lang() { return idioma; } };

document.addEventListener('DOMContentLoaded', () => {
  const OMITIR = '#greeting, #formOk, #themeToggle, #year, #c-mensaje, .error, script, style';
  const ATRIBUTOS = ['alt', 'aria-label', 'title', 'placeholder'];

  // Guardamos los textos originales (en español) una sola vez
  const nodos = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const n = walker.currentNode;
    if (n.nodeValue.trim() && !n.parentElement.closest(OMITIR)) nodos.push([n, n.nodeValue]);
  }
  const elementos = [];
  document.querySelectorAll('[alt],[aria-label],[title],[placeholder]').forEach(el => {
    if (el.closest(OMITIR)) return;
    ATRIBUTOS.filter(a => el.hasAttribute(a)).forEach(a => elementos.push([el, a, el.getAttribute(a)]));
  });
  const meta = document.querySelector('meta[name="description"]');
  const metaOrig = meta && meta.content;
  const tituloOrig = document.title;

  const select = document.getElementById('langSelect');

  function aplicar() {
    nodos.forEach(([n, orig]) => { n.nodeValue = traducir(orig); });
    elementos.forEach(([el, a, orig]) => el.setAttribute(a, traducir(orig)));
    if (meta) meta.content = traducir(metaOrig);
    document.title = tituloOrig.split(' · ').map(traducir).join(' · ');
    document.documentElement.lang = idioma;
    if (select) select.value = idioma;
    document.dispatchEvent(new CustomEvent('langchange', { detail: idioma }));
  }

  if (select) {
    select.addEventListener('change', () => {
      idioma = select.value;
      try { localStorage.setItem('lang', idioma); } catch (e) {}
      aplicar();
    });
  }
  aplicar();
});
