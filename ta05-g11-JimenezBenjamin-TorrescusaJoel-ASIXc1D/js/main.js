/* =========================================================
   TA05 - Navegación Topología Router-on-a-Stick + VLANs
   (Inicio arriba -> sw1 centro -> Contacto / VLAN 30 debajo de sw1)
   ========================================================= */

(function () {
  const SW1 = { x: 485, y: 200 };

  const NODOS = [
    {
      id: "inicio",
      href: "index.html",
      host: "gw.ta05.lan",
      ip: "192.168.1.1",
      vlan: "trunk",
      x: 485,
      y: 65,
      tipo: "router",
      labelPos: "router-right",
      nombres: { es: "Inicio", ca: "Inici", en: "Home" }
    },
    {
      id: "contacto",
      href: "contacto.html",
      host: "contacto.ta05.lan",
      ip: "192.168.3.10",
      vlan: "vlan-30",
      x: 485,
      y: 332,
      tipo: "envelope",
      labelPos: "right",
      nombres: { es: "Contacto", ca: "Contacte", en: "Contact" }
    },
    {
      id: "sobre-mi",
      href: "sobre-mi.html",
      host: "sobremi.ta05.lan",
      ip: "192.168.1.10",
      vlan: "vlan-10",
      x: 155,
      y: 95,
      tipo: "pc",
      labelPos: "bottom",
      nombres: { es: "Sobre mí", ca: "Sobre mi", en: "About me" }
    },
    {
      id: "companero",
      href: "companero.html",
      host: "companero.ta05.lan",
      ip: "192.168.1.11",
      vlan: "vlan-10",
      x: 155,
      y: 255,
      tipo: "pc",
      labelPos: "bottom",
      nombres: { es: "Compañero/a", ca: "Company/a", en: "Partner" }
    },
    {
      id: "proyectos",
      href: "proyectos.html",
      host: "proyectos.ta05.lan",
      ip: "192.168.2.10",
      vlan: "vlan-20",
      x: 805,
      y: 78,
      tipo: "server",
      labelPos: "right",
      nombres: { es: "Proyectos", ca: "Projectes", en: "Projects" }
    },
    {
      id: "proyecto1",
      href: "proyecto1.html",
      host: "proyecto1.ta05.lan",
      ip: "192.168.2.21",
      vlan: "vlan-20",
      x: 805,
      y: 198,
      tipo: "server",
      labelPos: "right",
      nombres: { es: "Proyecto 1", ca: "Projecte 1", en: "Project 1" }
    },
    {
      id: "proyecto2",
      href: "proyecto2.html",
      host: "proyecto2.ta05.lan",
      ip: "192.168.2.22",
      vlan: "vlan-20",
      x: 805,
      y: 318,
      tipo: "server",
      labelPos: "right",
      nombres: { es: "Proyecto 2", ca: "Projecte 2", en: "Project 2" }
    }
  ];

  function obtenerIdioma() {
    try {
      return localStorage.getItem("idioma") || "es";
    } catch (e) {
      return "es";
    }
  }

  function guardarIdioma(lang) {
    try {
      localStorage.setItem("idioma", lang);
    } catch (e) {}
  }

  function obtenerTema() {
    return document.documentElement.dataset.tema || "oscuro";
  }

  function alternarTema() {
    const nuevo = obtenerTema() === "oscuro" ? "claro" : "oscuro";
    document.documentElement.dataset.tema = nuevo;
    try {
      localStorage.setItem("tema", nuevo);
    } catch (e) {}
    actualizarBotonTema();
  }

  function actualizarBotonTema() {
    const btn = document.getElementById("btn-tema");
    if (!btn) return;
    btn.textContent = obtenerTema() === "oscuro" ? "☀" : "☾";
    btn.setAttribute("aria-label", obtenerTema() === "oscuro" ? "Modo claro" : "Modo oscuro");
  }

  function crearIconoSVG(nodo) {
    if (nodo.tipo === "router") {
      return `
        <circle cx="0" cy="0" r="28" fill="var(--node-fill-router)" stroke="#94a3b8" stroke-width="2.2"/>
        <g stroke="#e2e8f0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <line x1="-14" y1="0" x2="14" y2="0"/>
          <polyline points="-9,-5 -14,0 -9,5"/>
          <polyline points="9,-5 14,0 9,5"/>
          <line x1="0" y1="-14" x2="0" y2="14"/>
          <polyline points="-5,-9 0,-14 5,-9"/>
          <polyline points="-5,9 0,14 5,9"/>
        </g>
      `;
    }
    if (nodo.tipo === "envelope") {
      return `
        <rect x="-34" y="-22" width="68" height="44" rx="4" fill="var(--node-fill-dark)" stroke="var(--accent-slate)" stroke-width="2.2"/>
        <polyline points="-33,-21 0,3 33,-21" fill="none" stroke="var(--accent-slate)" stroke-width="2.2" stroke-linejoin="round"/>
      `;
    }
    if (nodo.tipo === "pc") {
      return `
        <rect x="-32" y="-24" width="64" height="42" rx="4" fill="var(--node-fill-dark)" stroke="var(--accent-purple)" stroke-width="2.2"/>
        <line x1="0" y1="18" x2="0" y2="27" stroke="var(--accent-purple)" stroke-width="2.4"/>
        <line x1="-18" y1="27" x2="18" y2="27" stroke="var(--accent-purple)" stroke-width="2.4" stroke-linecap="round"/>
      `;
    }
    if (nodo.tipo === "server") {
      return `
        <rect x="-28" y="-31" width="56" height="62" rx="5" fill="var(--node-fill-green)" stroke="var(--accent-green)" stroke-width="2.2"/>
        <line x1="-28" y1="-10" x2="28" y2="-10" stroke="var(--accent-green)" stroke-width="2"/>
        <line x1="-28" y1="10" x2="28" y2="10" stroke="var(--accent-green)" stroke-width="2"/>
        <circle cx="-17" cy="-20.5" r="2.4" fill="var(--accent-green)"/>
        <circle cx="-17" cy="0" r="2.4" fill="var(--accent-green)"/>
        <circle cx="-17" cy="20.5" r="2.4" fill="var(--accent-green)"/>
      `;
    }
    return "";
  }

  function radioAnillo(tipo) {
    if (tipo === "router") return 37;
    return 44;
  }

  function construirNavegacion() {
    const paginaActual = document.body.dataset.pagina || "inicio";
    const idioma = obtenerIdioma();
    const mapaNodos = Object.fromEntries(NODOS.map(n => [n.id, n]));
    const nodoActivo = mapaNodos[paginaActual] || mapaNodos.inicio;

    const header = document.createElement("header");
    header.className = "red-header";

    // Zonas VLAN discontinuas:
    // - VLAN 10: izquierda
    // - VLAN 30: debajo de switch 1 (centro-abajo)
    // - VLAN 20: derecha
    const zonasVLAN = `
      <g class="capa-vlans">
        <!-- VLAN 10 (Izquierda) -->
        <rect class="vlan-zona vlan-10" x="22" y="24" width="270" height="395" rx="12"/>
        <text class="vlan-titulo vlan-10" x="42" y="382">VLAN 10</text>
        <text class="vlan-subred" x="42" y="401">192.168.1.0/24</text>

        <!-- VLAN 30 (Debajo de sw1) -->
        <rect class="vlan-zona vlan-30" x="335" y="275" width="365" height="144" rx="12"/>
        <text class="vlan-titulo vlan-30" x="682" y="390" text-anchor="end">VLAN 30</text>
        <text class="vlan-subred" x="682" y="409" text-anchor="end">192.168.3.0/24</text>

        <!-- VLAN 20 (Derecha) -->
        <rect class="vlan-zona vlan-20" x="735" y="24" width="303" height="395" rx="12"/>
        <text class="vlan-titulo vlan-20" x="755" y="382">VLAN 20</text>
        <text class="vlan-subred" x="755" y="401">192.168.2.0/24</text>
      </g>
    `;

    // Enlaces desde sw1 a cada host + trunk 802.1Q entre Inicio y sw1
    const enlacesHosts = NODOS.filter(n => n.id !== "inicio").map(nodo => {
      return `<line class="enlace-red ${nodo.vlan}" data-nodo="${nodo.id}" x1="${SW1.x}" y1="${SW1.y}" x2="${nodo.x}" y2="${nodo.y}"/>`;
    }).join("");

    const enlaceTrunk = `
      <line class="enlace-trunk" data-trunk="true" x1="${mapaNodos.inicio.x}" y1="${mapaNodos.inicio.y + 28}" x2="${SW1.x}" y2="${SW1.y - 20}"/>
      <text class="trunk-label" x="${SW1.x + 12}" y="${Math.round((mapaNodos.inicio.y + SW1.y) / 2) + 4}">trunk 802.1Q</text>
    `;

    // Switch L2 central (sw1)
    const switchSVG = `
      <g class="nodo-switch" transform="translate(${SW1.x}, ${SW1.y})" aria-label="Switch sw1 L2 VLAN 10/20/30">
        <rect x="-44" y="-20" width="88" height="40" rx="6" fill="var(--node-fill-switch)" stroke="var(--text)" stroke-width="2.2"/>
        <g stroke="var(--text)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none">
          <line x1="-22" y1="-6" x2="22" y2="-6"/>
          <polyline points="15,-11 22,-6 15,-1"/>
          <line x1="22" y1="6" x2="-22" y2="6"/>
          <polyline points="-15,1 -22,6 -15,11"/>
        </g>
        <text class="nodo-titulo" x="54" y="-3" text-anchor="start">sw1</text>
        <text class="nodo-ip" x="54" y="15" text-anchor="start">L2 · VLAN 10/20/30</text>
      </g>
    `;

    const nodosSVG = NODOS.map(nodo => {
      const esActivo = nodo.id === paginaActual;
      const nombre = nodo.nombres[idioma] || nodo.nombres.es;

      let etiquetaSVG = "";
      if (nodo.labelPos === "router-right") {
        etiquetaSVG = `
          <text class="nodo-titulo" data-nodo-label="${nodo.id}" x="42" y="-22" text-anchor="start">${nombre}</text>
          <text class="nodo-subif" x="42" y="-4" text-anchor="start">Gi0/0.10 192.168.1.1</text>
          <text class="nodo-subif" x="42" y="12" text-anchor="start">Gi0/0.20 192.168.2.1</text>
          <text class="nodo-subif" x="42" y="28" text-anchor="start">Gi0/0.30 192.168.3.1</text>
        `;
      } else if (nodo.labelPos === "bottom") {
        etiquetaSVG = `
          <text class="nodo-titulo" data-nodo-label="${nodo.id}" x="0" y="46" text-anchor="middle">${nombre}</text>
          <text class="nodo-ip" x="0" y="64" text-anchor="middle">${nodo.ip}</text>
        `;
      } else {
        const xTexto = nodo.tipo === "envelope" ? 46 : 38;
        etiquetaSVG = `
          <text class="nodo-titulo" data-nodo-label="${nodo.id}" x="${xTexto}" y="-4" text-anchor="start">${nombre}</text>
          <text class="nodo-ip" x="${xTexto}" y="15" text-anchor="start">${nodo.ip}</text>
        `;
      }

      const anillo = esActivo
        ? `<circle class="anillo-activo" cx="0" cy="0" r="${radioAnillo(nodo.tipo)}"/>`
        : "";

      return `
        <g class="nodo-red ${esActivo ? "activo" : ""}" data-id="${nodo.id}" data-href="${nodo.href}" tabindex="0" role="link" aria-label="${nombre} (${nodo.ip})" transform="translate(${nodo.x}, ${nodo.y})">
          ${anillo}
          <g class="nodo-caja">
            ${crearIconoSVG(nodo)}
          </g>
          ${etiquetaSVG}
        </g>
      `;
    }).join("");

    header.innerHTML = `
      <div class="red-controles">
        <button type="button" data-lang="es" class="${idioma === "es" ? "activo" : ""}">ES</button>
        <button type="button" data-lang="ca" class="${idioma === "ca" ? "activo" : ""}">CA</button>
        <button type="button" data-lang="en" class="${idioma === "en" ? "activo" : ""}">EN</button>
        <button type="button" id="btn-tema" title="Cambiar tema">☀</button>
      </div>
      <div class="red-mapa-contenedor">
        <svg class="red-svg" viewBox="0 0 1060 438" aria-label="Mapa de red de navegación por VLANs">
          ${zonasVLAN}
          <g class="capa-enlaces">
            ${enlacesHosts}
            ${enlaceTrunk}
          </g>
          <g class="capa-paquete"></g>
          <g class="capa-nodos">
            ${switchSVG}
            ${nodosSVG}
          </g>
        </svg>
      </div>
      <div class="red-ping-bar" aria-live="polite">
        <p><span class="ping-prompt">visitante@ta05:~$</span> <span class="ping-cmd" id="ping-cmd">ping -c 1 ${nodoActivo.host}</span></p>
        <p class="ping-reply" id="ping-reply">64 bytes from ${nodoActivo.host} (${nodoActivo.ip}): icmp_seq=1 ttl=64 time=0.64 ms</p>
      </div>
    `;

    document.body.insertBefore(header, document.body.firstChild);
    actualizarBotonTema();

    // Eventos de idioma y tema
    header.querySelectorAll("[data-lang]").forEach(btn => {
      btn.addEventListener("click", () => {
        const nuevoIdioma = btn.dataset.lang;
        guardarIdioma(nuevoIdioma);
        header.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("activo", b.dataset.lang === nuevoIdioma));
        aplicarIdioma(nuevoIdioma);
      });
    });

    document.getElementById("btn-tema").addEventListener("click", alternarTema);

    // Interacción hover y click en nodos
    const pingCmd = document.getElementById("ping-cmd");
    const pingReply = document.getElementById("ping-reply");
    const capaPaquete = header.querySelector(".capa-paquete");
    const trunkLinea = header.querySelector("[data-trunk]");

    function resaltarRuta(idObjetivo, activo) {
      header.querySelectorAll(".enlace-red").forEach(linea => {
        const coincide = linea.dataset.nodo === idObjetivo;
        linea.classList.toggle("resaltado", activo && coincide);
      });

      if (trunkLinea) {
        const destino = mapaNodos[idObjetivo];
        const requiereInterVlan =
          activo &&
          destino &&
          (idObjetivo === "inicio" ||
            paginaActual === "inicio" ||
            nodoActivo.vlan !== destino.vlan);
        trunkLinea.classList.toggle("resaltado", requiereInterVlan);
      }
    }

    function actualizarPing(nodo, latencia) {
      pingCmd.textContent = `ping -c 1 ${nodo.host}`;
      pingReply.textContent = `64 bytes from ${nodo.host} (${nodo.ip}): icmp_seq=1 ttl=64 time=${latencia} ms`;
    }

    header.querySelectorAll(".nodo-red").forEach(el => {
      const id = el.dataset.id;
      const nodo = mapaNodos[id];

      el.addEventListener("mouseenter", () => {
        resaltarRuta(id, true);
        const ms = id === paginaActual ? "0.64" : (0.35 + Math.random() * 0.6).toFixed(2);
        actualizarPing(nodo, ms);
      });

      el.addEventListener("mouseleave", () => {
        resaltarRuta(id, false);
        actualizarPing(nodoActivo, "0.64");
      });

      const navegar = (e) => {
        e.preventDefault();
        if (id === paginaActual) return;

        actualizarPing(nodo, "0.48");
        resaltarRuta(id, true);

        const puntos = obtenerRuta(nodoActivo, nodo, mapaNodos);
        animarPaquete(capaPaquete, puntos, () => {
          window.location.href = nodo.href;
        });
      };

      el.addEventListener("click", navegar);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") navegar(e);
      });
    });
  }

  // Ruta realista:
  // - Misma VLAN -> conmuta directamente en sw1 (origen -> sw1 -> destino)
  // - Distinta VLAN -> enruta por Router-on-a-Stick (origen -> sw1 -> Inicio -> sw1 -> destino)
  function obtenerRuta(origen, destino, mapa) {
    const puntos = [{ x: origen.x, y: origen.y }];

    if (origen.id === "inicio") {
      puntos.push({ x: SW1.x, y: SW1.y });
      puntos.push({ x: destino.x, y: destino.y });
      return puntos;
    }

    if (destino.id === "inicio") {
      puntos.push({ x: SW1.x, y: SW1.y });
      puntos.push({ x: mapa.inicio.x, y: mapa.inicio.y });
      return puntos;
    }

    puntos.push({ x: SW1.x, y: SW1.y });

    if (origen.vlan !== destino.vlan) {
      puntos.push({ x: mapa.inicio.x, y: mapa.inicio.y });
      puntos.push({ x: SW1.x, y: SW1.y });
    }

    puntos.push({ x: destino.x, y: destino.y });
    return puntos;
  }

  function animarPaquete(capa, puntos, alFinalizar) {
    capa.innerHTML = `<circle class="paquete-animado" cx="${puntos[0].x}" cy="${puntos[0].y}" r="6"/>`;
    const bola = capa.querySelector("circle");
    const tramos = puntos.length - 1;
    const duracionTotal = 320;
    const inicio = performance.now();

    function paso(ahora) {
      const progreso = Math.min((ahora - inicio) / duracionTotal, 1);
      const posGlobal = progreso * tramos;
      const idx = Math.min(Math.floor(posGlobal), tramos - 1);
      const t = posGlobal - idx;
      const p1 = puntos[idx];
      const p2 = puntos[idx + 1];

      bola.setAttribute("cx", p1.x + (p2.x - p1.x) * t);
      bola.setAttribute("cy", p1.y + (p2.y - p1.y) * t);

      if (progreso < 1) {
        requestAnimationFrame(paso);
      } else {
        alFinalizar();
      }
    }

    requestAnimationFrame(paso);
  }

  function aplicarIdioma(idioma) {
    document.documentElement.lang = idioma;

    NODOS.forEach(nodo => {
      const el = document.querySelector(`[data-nodo-label="${nodo.id}"]`);
      if (el) {
        el.textContent = nodo.nombres[idioma] || nodo.nombres.es;
      }
    });

    document.querySelectorAll("[es]").forEach(el => {
      const texto = el.getAttribute(idioma) || el.getAttribute("es");
      if (texto !== null) {
        el.textContent = texto;
      }
    });

    actualizarSaludo(idioma);
  }

  function actualizarSaludo(idioma) {
    const saludoEl = document.getElementById("saludo");
    if (!saludoEl) return;

    const hora = new Date().getHours();
    let clave = "noche";
    if (hora >= 6 && hora < 13) clave = "dia";
    else if (hora >= 13 && hora < 20) clave = "tarde";

    const textos = {
      es: { dia: "¡Buenos días!", tarde: "¡Buenas tardes!", noche: "¡Buenas noches!" },
      ca: { dia: "Bon dia!", tarde: "Bona tarda!", noche: "Bona nit!" },
      en: { dia: "Good morning!", tarde: "Good afternoon!", noche: "Good evening!" }
    };

    saludoEl.textContent = (textos[idioma] || textos.es)[clave];
  }

  function iniciarReloj() {
    const relojEl = document.getElementById("reloj");
    const iconoEl = document.getElementById("icono");
    if (!relojEl) return;

    function refrescar() {
      const ahora = new Date();
      const hora = ahora.getHours();
      if (iconoEl) {
        iconoEl.textContent = hora >= 7 && hora < 20 ? "☀" : "☾";
      }
      relojEl.textContent = ahora.toLocaleString("es-ES", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    }

    refrescar();
    setInterval(refrescar, 1000);
  }

  function iniciarFormulario() {
    const form = document.getElementById("formulario");
    const gracias = document.getElementById("gracias");
    if (!form || !gracias) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      gracias.hidden = false;
      form.reset();
    });
  }

  function init() {
    construirNavegacion();
    aplicarIdioma(obtenerIdioma());
    iniciarReloj();
    iniciarFormulario();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
