/* Ministerio Público de San Juan: comportamiento global */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };
  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('is-on'), 2800);
  }
  window.MP = { $, $$, norm, toast };

  /* Accesibilidad */
  const prefs = store.get('mp-a11y', {});
  const SCALES = [0.9, 1, 1.1, 1.2, 1.32];
  function applyPrefs() {
    root.style.setProperty('--scale', prefs.scale || 1);
    if (prefs.contrast) root.dataset.contrast = 'high'; else delete root.dataset.contrast;
    if (prefs.easy) root.dataset.easy = 'on'; else delete root.dataset.easy;
    $$('[data-a11y="contrast"]').forEach((b) => b.setAttribute('aria-pressed', String(!!prefs.contrast)));
    $$('[data-a11y="easy"]').forEach((b) => b.setAttribute('aria-pressed', String(!!prefs.easy)));
    store.set('mp-a11y', prefs);
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a11y]');
    if (!b) return;
    const a = b.dataset.a11y;
    let i = SCALES.indexOf(prefs.scale || 1); if (i < 0) i = 1;
    if (a === 'bigger') prefs.scale = SCALES[Math.min(i + 1, SCALES.length - 1)];
    if (a === 'smaller') prefs.scale = SCALES[Math.max(i - 1, 0)];
    if (a === 'contrast') prefs.contrast = !prefs.contrast;
    if (a === 'easy') prefs.easy = !prefs.easy;
    applyPrefs();
  });
  applyPrefs();

  /* Salida rápida */
  $$('[data-quick-exit]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); location.replace('https://www.google.com.ar'); }));

  /* Encabezado */
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Menú móvil */
  const drawer = $('#drawer'), menuBtn = $('[data-open-menu]');
  function menu(open) {
    drawer.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    menuBtn.setAttribute('aria-expanded', String(open));
    (open ? $('.drawer-link', drawer) : menuBtn).focus();
  }
  menuBtn.addEventListener('click', () => menu(true));
  $$('[data-close-menu]').forEach((b) => b.addEventListener('click', () => menu(false)));
  drawer.addEventListener('keydown', (e) => { if (e.key === 'Escape') menu(false); });

  /* Buscador: la persona escribe con sus palabras */
  const INDEX = [
    ['Quiero denunciar un delito', 'Te ayudamos a saber dónde y cómo', 'donde-acudir.html', 'denuncia denunciar delito donde'],
    ['Tengo una emergencia', 'Llamá al 911', 'donde-acudir.html#emergencia', 'peligro urgencia emergencia 911 ayuda ahora'],
    ['Soy víctima de un delito', 'Qué hacer y dónde pedir ayuda', 'ciudadania.html#victima', 'victima me paso ayuda contencion'],
    ['Quiero saber dónde está mi denuncia', 'Seguimiento de procesos', 'ciudadania.html#seguimiento', 'legajo estado seguimiento causa como sigue mi denuncia'],
    ['Quiero conocer mis derechos', 'Derechos en un proceso judicial', 'ciudadania.html#derechos', 'derechos trato informacion proteccion'],
    ['¿Necesito un abogado?', 'Si te acusan o si sos la víctima', 'ciudadania.html#defensa', 'abogado defensor defensa acusado imputado'],
    ['¿Qué hace un fiscal?', 'Investiga y acusa; el juez decide', 'ciudadania.html#fiscal', 'fiscal juez diferencia'],
    ['¿Cómo funciona una investigación penal?', 'Investigación Penal Preparatoria', 'ciudadania.html#investigacion', 'investigacion ipp pruebas allanamiento'],
    ['Sistema Acusatorio', 'Cómo es el proceso penal en San Juan', 'ciudadania.html#acusatorio', 'acusatorio adversarial oralidad juicio abreviado probation etapas'],
    ['Violencia de género o familiar', 'UFI CAVIG', 'ufi-cavig.html', 'violencia genero pareja expareja golpes amenazas familia'],
    ['Delitos contra niñas, niños y adolescentes', 'UFI ANIVI', 'ufi-anivi.html', 'nino nina adolescente menor abuso grooming masi'],
    ['Me robaron', 'UFI Delitos contra la Propiedad', 'ufi-propiedad.html', 'robo hurto celular moto dano arrebato'],
    ['Estafa virtual', 'UFI Delitos Informáticos y Estafas', 'ufi-informaticos.html', 'estafa fraude transferencia billetera banco hackeo whatsapp'],
    ['Homicidios y siniestros viales graves', 'UFI Delitos Especiales', 'ufi-especiales.html', 'homicidio muerte choque funcionario corrupcion'],
    ['Detuvieron a alguien en el momento', 'UFI Flagrancia', 'ufi-flagrancia.html', 'flagrancia detenido aprehendido'],
    ['Amenazas, lesiones leves o usurpación', 'UFI Genérica', 'ufi-generica.html', 'amenazas lesiones vecino usurpacion terreno'],
    ['Persona desaparecida', 'San Juan te Busca, en UFI Genérica', 'ufi-generica.html', 'desaparecida extraviada busqueda'],
    ['Vivo en Jáchal o Iglesia', 'UFI del Norte', 'ufi-norte.html', 'jachal iglesia norte'],
    ['Asesorías Oficiales', 'Protección de personas en situación de vulnerabilidad', 'asesorias.html', 'asesoria tutelar menores discapacidad salud mental adulto mayor'],
    ['Necesito ayuda para un niño, niña o adolescente', 'UFI ANIVI y Asesorías', 'donde-acudir.html', 'nino nina ayuda adolescente'],
    ['Prevención: grooming', 'Campañas y recomendaciones', 'prevencion.html#grooming', 'grooming perfil falso redes'],
    ['Prevención: estafas y fraudes', 'Campañas y recomendaciones', 'prevencion.html#estafas', 'estafas fraudes phishing'],
    ['Novedades', 'Actualidad, casos relevantes y casos ícono', 'noticias.html', 'noticias novedades casos prensa'],
    ['Autoridades', 'Quiénes conducen el Ministerio Público', 'institucional.html#autoridades', 'autoridades fiscal general'],
    ['Misión, visión y valores', 'Sobre el MP', 'institucional.html#mision', 'mision vision valores principios'],
    ['Historia institucional', 'De los expedientes a la oralidad', 'institucional.html#historia', 'historia reforma'],
    ['Resoluciones', 'Explicadas en lenguaje claro', 'institucional.html#resoluciones', 'resolucion fiscalia general creacion ufi'],
    ['Marco normativo', 'Constitución y leyes', 'institucional.html#normativa', 'ley constitucion normativa codigo'],
    ['Dictámenes, jurisprudencia y doctrina', 'Repositorio de documentos', 'documentos.html', 'resoluciones dictamen jurisprudencia doctrina fallo sentencia resolucion abogado recurso protocolo'],
    ['Soluciones alternativas', 'No son impunidad', 'soluciones-alternativas.html', 'probation suspension juicio prueba abreviado conciliacion condena condicional acuerdo alternativa'],
    ['¿Denuncia o solicitud de protección?', 'Dos caminos distintos', 'ciudadania.html#denuncia-proteccion', 'proteccion medida perimetral restriccion exclusion hogar denuncia'],
    ['¿Puedo ir a una audiencia?', 'Audiencias y confidencialidad', 'ciudadania.html#audiencias', 'audiencia juicio publica agenda'],
    ['Sedes por departamento', 'Dónde te atienden', 'sedes.html', 'sede departamento direccion donde queda rawson chimbas caucete pocito calingasta valle fertil'],
    ['Asesoría de turno', 'Para hospitales, policía y escuelas', 'asesorias.html#turnos', 'turno asesoria guardia hospital policia'],
    ['Para instituciones', 'Escuelas, hospitales y organismos', 'instituciones.html', 'escuela hospital docente institucion protocolo derivacion denuncia preventiva'],
    ['Contacto', 'Ubicaciones y canales oficiales', 'contacto.html', 'contacto telefono correo direccion horario'],
  ];
  const cmdk = $('#cmdk'), input = $('#cmdk-input'), listEl = $('#cmdk-list');
  let results = [], sel = 0, lastFocus = null;
  function search(q) {
    const words = norm(q).trim().split(/\s+/).filter((w) => w.length > 1);
    if (!words.length) return INDEX.slice(0, 7);
    return INDEX.map((x) => {
      const hay = norm(x.join(' '));
      const s = words.reduce((n, w) => n + (hay.includes(w) ? (norm(x[0]).includes(w) ? 3 : 1) : 0), 0);
      return [s, x];
    }).filter((r) => r[0] > 0).sort((a, b) => b[0] - a[0]).map((r) => r[1]).slice(0, 9);
  }
  function render() {
    results = search(input.value);
    sel = Math.min(sel, Math.max(results.length - 1, 0));
    listEl.innerHTML = results.length
      ? results.map((r, i) => `<li aria-selected="${i === sel}"><a href="${r[2]}"><b>${r[0]}</b><span>${r[1]}</span></a></li>`).join('')
      : '<li class="cmdk-empty">No encontramos resultados. Probá con <a href="donde-acudir.html">¿Dónde acudo?</a></li>';
  }
  function openSearch(q) { lastFocus = document.activeElement; if (!drawer.hidden) menu(false); cmdk.hidden = false; document.body.style.overflow = 'hidden'; input.value = q || ''; sel = 0; render(); requestAnimationFrame(() => input.focus()); }
  function closeSearch() { cmdk.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  window.MP.openSearch = openSearch;
  $$('[data-open-search]').forEach((b) => b.addEventListener('click', () => openSearch()));
  $$('[data-close-search]').forEach((b) => b.addEventListener('click', closeSearch));
  input.addEventListener('input', () => { sel = 0; render(); });
  cmdk.addEventListener('click', (e) => { if (e.target.closest('a')) closeSearch(); });
  cmdk.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); closeSearch(); }
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (results.length) { sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + results.length) % results.length; render(); } }
    else if (e.key === 'Enter' && results[sel]) { e.preventDefault(); location.href = results[sel][2]; closeSearch(); }
  });
  $$('[data-search-form]').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); openSearch($('input', f).value); }));

  /* Índice lateral */
  const links = $$('[data-toc] a');
  const secs = links.map((a) => document.getElementById(a.getAttribute('href').slice(1))).filter(Boolean);
  if (secs.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((en) => en.forEach((x) => {
      if (x.isIntersecting) links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + x.target.id));
    }), { rootMargin: '-25% 0px -65% 0px' });
    secs.forEach((s) => io.observe(s));
  }

  /* Acciones sin destino real en la maqueta */
  document.addEventListener('click', (e) => {
    const d = e.target.closest('[data-demo]');
    if (!d) return;
    e.preventDefault(); toast(d.dataset.demo || 'Disponible en la versión final');
  });
})();

/* Volver arriba (comentario de la revisión de la página 1) */
(function () {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'to-top no-print'; b.setAttribute('aria-label', 'Volver arriba');
  b.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg>';
  b.addEventListener('click', () => { window.scrollTo({ top: 0 }); const m = document.getElementById('main'); if (m) { m.tabIndex = -1; m.focus({ preventScroll: true }); } });
  document.body.appendChild(b);
  const on = () => b.classList.toggle('is-on', window.scrollY > 700);
  window.addEventListener('scroll', on, { passive: true }); on();
})();
