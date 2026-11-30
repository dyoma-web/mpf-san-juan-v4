// Generador estático mínimo, sin dependencias.
// Lee src/pages/*.html (con front-matter), genera una ficha por Unidad Fiscal desde
// src/data/ufis.mjs, envuelve todo en src/layout.html y escribe el sitio en dist/.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { join, basename } from 'node:path';
import { execSync } from 'node:child_process';
import { UFIS, UAT } from './src/data/ufis.mjs';
import { NOTICIAS } from './src/data/noticias.mjs';

const ROOT = new URL('.', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, 'dist');

// Menú: base del documento "Propuesta web - Ideas", ajustado con el taller del 3 de noviembre de 2026.
const NAV = [
  { id: 'institucional', t: 'Sobre el MP', href: 'institucional.html' },
  { id: 'ciudadania', t: 'Ciudadanía', href: 'ciudadania.html' },
  { id: 'ufi', t: 'Unidades Fiscales', href: 'unidades-fiscales.html' },
  { id: 'asesorias', t: 'Asesorías', href: 'asesorias.html' },
  { id: 'instituciones', t: 'Instituciones', href: 'instituciones.html' },
  { id: 'noticias', t: 'Novedades', href: 'noticias.html' },
  { id: 'contacto', t: 'Contacto', href: 'contacto.html' }
];

const SHEET = 'https://docs.google.com/spreadsheets/d/1Hr51XSatOfOgCAq4tS-4pkTRQ4Wj4bZxLGa79cWZYjc/edit'; // hoja de Google con los comentarios
const read = (p) => readFileSync(p, 'utf8');
const layout = read(join(SRC, 'layout.html'));
const header = read(join(SRC, 'partials', 'header.html'));
const footer = read(join(SRC, 'partials', 'footer.html'));
const icons = read(join(SRC, 'partials', 'icons.svg'));

let version = new Date().toISOString().slice(0, 10);
try {
  const sha = execSync('git rev-parse --short HEAD', { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  if (sha) version = `${sha} · ${version}`;
} catch (e) { /* sin git */ }

function parse(raw, file) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) throw new Error('Falta front-matter en ' + file);
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: m[2] };
}
const fill = (tpl, vars) => tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => (k in vars ? vars[k] : ''));

// [[pend]] o [[pend|Teléfono]]: dato que todavía falta.
// [[rec|Teléfono]]: dato que el Ministerio ya envió. No se publica en esta maqueta pública:
// se carga en el sitio definitivo, alojado en los servidores del Ministerio.
function pend(html) {
  return html
    .replace(/\[\[rec\|([^\]]+)\]\]/g, (_, label) =>
      `<span class="pend rec" title="El Ministerio ya envió este dato. Se publica en el sitio definitivo, no en esta maqueta pública."><svg class="ic" aria-hidden="true"><use href="#i-check"/></svg>${label}: dato recibido, se publica en el sitio definitivo</span>`)
    .replace(/\[\[pend(?:\|([^\]]+))?\]\]/g, (_, label) =>
      `<span class="pend" title="Este dato se integrará cuando el sitio quede alojado en los servidores del Ministerio."><svg class="ic" aria-hidden="true"><use href="#i-lock"/></svg>${label ? label + ': s' : 'S'}e integra al alojar el sitio en el MP</span>`);
}
const video = (id, titulo) => `<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${titulo}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`;
const mapa = (dir) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(dir + ', San Juan, Argentina')}`;
const navHtml = (active, cls) => NAV.map((i) => {
  const cur = i.id === active;
  return `<li><a class="${cls}${cur ? ' is-active' : ''}" href="${i.href}"${cur ? ' aria-current="page"' : ''}>${i.t}</a></li>`;
}).join('\n');

function page(file, meta, body) {
  const active = meta.active || '';
  const scripts = (meta.scripts || '').split(',').map((s) => s.trim()).filter(Boolean)
    .map((s) => `<script src="assets/js/${s}" defer></script>`).join('\n');
  const h = fill(header, { nav: navHtml(active, 'nav-link'), navMobile: navHtml(active, 'drawer-link') });
  const html = fill(layout, {
    title: meta.title === 'Inicio' ? 'Ministerio Público de San Juan' : `${meta.title} · Ministerio Público de San Juan`,
    description: meta.description || '', page: basename(file, '.html'), version, sheet: SHEET, icons, header: h, footer, main: body, scripts
  });
  writeFileSync(join(OUT, file), pend(html));
  console.log('  ✓', file);
}

const crumb = (items) => `<nav class="crumbs" aria-label="Ruta de navegación">${items.map(([t, h]) => h ? `<a href="${h}">${t}</a>` : `<span aria-current="page">${t}</span>`).join('<svg class="ic" aria-hidden="true"><use href="#i-chev"/></svg>')}</nav>`;
const list = (a) => `<ul class="checks">${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;

const svcItem = ([ic, t, d, href]) => {
  const inner = `<svg class="ic" aria-hidden="true"><use href="#i-${ic}"/></svg><span><b>${t}</b><span class="small muted">${d}</span></span>`;
  return href ? `<a class="svc-item is-link" href="${href}">${inner}</a>` : `<div class="svc-item">${inner}</div>`;
};
// Servicios transversales: los mismos en todas las UFI.
const TRANSVERSALES = [
  ['compass', '¿Dónde acudo?', 'Dos preguntas para saber a qué oficina ir.', 'donde-acudir.html'],
  ['clock', 'Seguir mi denuncia', 'Con tu número de legajo.', 'ciudadania.html#seguimiento'],
  ['scale', 'Mis derechos', 'Qué podés esperar del proceso.', 'ciudadania.html#derechos'],
  ['pin', 'Sedes por departamento', 'Dónde atiende cada oficina.', 'sedes.html']
];

function ufiPage(u) {
  const sections = u.secciones.map((s) => `<section class="card"><h2 class="h3">${s.t}</h2>${s.p ? `<p class="muted">${s.p}</p>` : ''}${s.items ? list(s.items) : ''}</section>`).join('\n');
  const faq = u.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}<svg class="ic" aria-hidden="true"><use href="#i-chev-down"/></svg></summary><p>${a}</p></details>`).join('');
  const others = UFIS.filter((x) => x.slug !== u.slug).slice(0, 3).map((x) => `<a class="card card-link" href="ufi-${x.slug}.html"><span class="tag">${x.corto}</span><span class="h4">${x.resumen}</span></a>`).join('');
  const svc = u.servicios;
  const docs = u.docs.map((d) => `<li>${d} <span class="xsmall muted">· [[pend|Documento]]</span></li>`).join('');
  const sedes = (u.sedes || [u.sede]).map((d) => `<p class="on-blue">${d}<br><a class="on-blue small" href="${mapa(d.replace(/\s*\(.*?\)/g, ''))}" target="_blank" rel="noopener">Ver en el mapa</a></p>`).join('');
  return `<main id="main">
<section class="band band-blue texture">
  <div class="container band-in">
    ${crumb([['Inicio', 'index.html'], ['Unidades Fiscales', 'unidades-fiscales.html'], [u.corto]])}
    <span class="eyebrow">Micrositio de la Unidad Fiscal</span>
    <h1 class="h1 on-blue">${u.nombre}</h1>
    <p class="lead on-blue">${u.intro}</p>
    <div class="btn-row"><a class="btn btn-sand" href="donde-acudir.html">No sé si es mi caso</a><a class="btn btn-white" href="#contacto">Cómo llegar y contacto</a></div>
  </div>
  <div class="guarda" aria-hidden="true"></div>
</section>
<div class="container"><nav class="subnav" aria-label="Secciones de la Unidad Fiscal"><a href="#investiga">Qué investiga</a><a href="#servicios">Servicios</a><a href="#preguntas">Preguntas frecuentes</a>${u.docs.length ? '<a href="#documentos">Documentos</a>' : ''}<a href="#contacto">Contacto</a></nav></div>
<section class="section-sm"><div class="container ficha">
  <div class="stack-lg">
    <section class="card" id="investiga"><h2 class="h3">${u.tituloInvestiga || 'Qué investiga'}</h2>${u.introInvestiga ? `<p>${u.introInvestiga}</p>` : ''}${u.subInvestiga ? `<h3 class="h4" style="margin-top:6px">${u.subInvestiga}</h3>` : ''}${list(u.investiga)}</section>
    <section class="stack" id="servicios"><h2 class="h3">Servicios de esta Unidad</h2><div class="svc">${svc.map(svcItem).join('')}</div></section>
    ${sections}
    <section class="stack"><h2 class="h3">Para todas las personas</h2><p class="small muted">Servicios comunes a todo el Ministerio Público.</p><div class="svc">${TRANSVERSALES.map(svcItem).join('')}</div></section>
    ${u.video ? `<section class="card stack-sm"><h2 class="h3">Cómo funciona la Unidad, en video</h2>${video(u.video, 'Video de la ' + u.corto)}</section>` : ''}
    <section class="stack" id="preguntas"><h2 class="h3">Preguntas frecuentes</h2><div class="faq">${faq}</div><p class="xsmall muted">Las preguntas se completarán con las consultas reales que recibe la Unidad.</p></section>
    ${u.docs.length ? `<section class="card" id="documentos"><h2 class="h3">Documentos y protocolos</h2><ul class="checks">${docs}</ul><a class="link-arrow" href="documentos.html">Ir al repositorio de documentos<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a></section>` : ''}
  </div>
  <aside class="ficha-side stack" id="contacto">
    <div class="card card-blue texture stack-sm"><h2 class="h4 on-blue">Dónde funciona</h2>${sedes}
      <p class="tag-line"><svg class="ic" aria-hidden="true"><use href="#i-clock"/></svg>${u.horario}</p></div>
    <div class="card stack-sm"><h2 class="h4">Quiénes intervienen</h2><p class="small muted">${u.quienes}</p></div>
    <div class="card stack-sm"><h2 class="h4">Contacto</h2><p>[[rec|Teléfonos]]</p><p>[[rec|Correo]]</p><p>[[rec|Fiscales coordinadores]]</p><p>[[pend|Accesibilidad de la sede]]</p></div>
    <div class="card stack-sm"><h2 class="h4">Emergencias</h2><p class="small muted">Si estás en peligro ahora, no esperes.</p><a class="btn btn-primary btn-sm" href="tel:911"><svg class="ic" aria-hidden="true"><use href="#i-phone"/></svg>Llamá al 911</a></div>
    <p class="xsmall muted">Contenido a cargo de la Unidad. [[pend|Última actualización]]</p>
  </aside>
</div></section>
<section class="section-sm bg-soft"><div class="container stack"><h2 class="h3">Otras Unidades Fiscales</h2><div class="grid grid-3">${others}</div><a class="link-arrow" href="unidades-fiscales.html">Ver todas<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a></div></section>
</main>`;
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, 'assets'), join(OUT, 'assets'), { recursive: true });

const pages = readdirSync(join(SRC, 'pages')).filter((f) => f.endsWith('.html'));
const cards = UFIS.map((u) => `<a class="card card-link ufi-card" href="ufi-${u.slug}.html" data-ufi data-k="${[u.nombre, u.corto, u.claves, u.investiga.join(' ')].join(' ').replace(/<[^>]+>/g, '').replace(/"/g, '')}"><span class="tag">${u.corto}</span><span class="h4">${u.resumen}</span><span class="small muted">${u.sedeCorta}</span><span class="tag-line"><svg class="ic" aria-hidden="true"><use href="#i-clock"/></svg>Guardia 24 horas</span><span class="go"><svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></span></a>`).join('\n');
const cardEjecucion = `<div class="card ufi-card" data-ufi data-k="UFI de Ejecución Penal ejecucion pena condena carcel penitenciario libertad condicional"><span class="tag">UFI de Ejecución Penal</span><span class="h4">Control del cumplimiento de las penas</span><span class="small muted">Creada en 2026 (Resolución General FG N.° 37/2026). Reúne a las dos Fiscalías de Ejecución Penal.</span><span class="xsmall muted">Micrositio en preparación: falta el contenido de la Unidad.</span></div>`;
const tex = (t) => `<div class="news-img news-tex">${t}</div>`;
const newsCards = NOTICIAS.map((n) => `<a class="news" data-news="${n.cat}" href="noticia-${n.slug}.html">${tex(n.unidad)}<div class="news-body"><span class="tag${n.cat === 'icono' ? ' tag-sand' : ''}">${n.etiqueta}</span><h2 class="news-t">${n.titulo}</h2><p class="small muted">${n.bajada}</p></div></a>`).join('\n');
const newsHome = NOTICIAS.slice(0, 3).map((n) => `<a class="news" href="noticia-${n.slug}.html">${tex(n.unidad)}<div class="news-body"><span class="tag">${n.etiqueta}</span><h3 class="news-t">${n.titulo}</h3></div></a>`).join('\n');
for (const f of pages) {
  const { meta, body } = parse(read(join(SRC, 'pages', f)), f);
  page(f, meta, body.replace('<!--UFI_CARDS-->', cards + '\n' + cardEjecucion).replace('<!--NEWS_CARDS-->', newsCards).replace('<!--NEWS_HOME-->', newsHome).replace(/<!--VIDEO:([\w-]+)\|([^>]*?)-->/g, (_, id, t) => video(id, t)));
}
for (const n of NOTICIAS) page(`noticia-${n.slug}.html`, { title: n.titulo, description: n.bajada, active: 'noticias' }, `<main id="main">
<section class="band band-blue texture"><div class="container band-in">
  ${crumb([['Inicio', 'index.html'], ['Novedades', 'noticias.html'], [n.unidad]])}
  <span class="eyebrow">${n.etiqueta}</span>
  <h1 class="h1 on-blue">${n.titulo}</h1>
  <p class="lead on-blue">${n.bajada}</p>
</div><div class="guarda" aria-hidden="true"></div></section>
<section class="section"><div class="container narrow stack">
${n.cuerpo}
<div class="notice"><svg class="ic" aria-hidden="true"><use href="#i-lock"/></svg><p class="small">En esta maqueta pública no figuran los nombres de las personas que menciona la nota original ni sus imágenes. El Ministerio define qué se publica en el sitio definitivo.</p></div>
<a class="link-arrow" href="noticias.html">Volver a Novedades<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a>
</div></section>
</main>`);
for (const u of UFIS) page(`ufi-${u.slug}.html`, { title: u.corto, description: u.intro.replace(/<[^>]+>/g, ''), active: 'ufi' }, ufiPage(u));
console.log(`Sitio generado en dist/ (${pages.length + UFIS.length + NOTICIAS.length} páginas). Apoyo: ${UAT.nombre}.`);
