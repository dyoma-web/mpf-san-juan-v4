/* Sedes por departamento: muestra qué sedes atienden a cada departamento */
(function () {
  'use strict';
  const { $ } = window.MP;
  const grid = $('[data-depts]'), out = $('[data-dept-result]');
  const ic = (i) => `<svg class="ic" aria-hidden="true"><use href="#i-${i}"/></svg>`;
  const LEJOS = ['Calingasta', 'Valle Fértil', 'Sarmiento', 'Iglesia', '25 de Mayo'];
  const D = ['Capital', 'Rawson', 'Chimbas', 'Rivadavia', 'Santa Lucía', 'Pocito', 'Rivadavia', 'Caucete', 'Nueve de Julio', '25 de Mayo', 'San Martín', 'Angaco', 'Albardón', 'Ullum', 'Zonda', 'Sarmiento', 'Calingasta', 'Valle Fértil', 'Jáchal', 'Iglesia']
    .filter((d, i, a) => a.indexOf(d) === i);
  const norte = (d) => d === 'Jáchal' || d === 'Iglesia';
  grid.innerHTML = D.map((d) => `<button type="button" class="dept${norte(d) ? ' is-norte' : ''}" aria-pressed="false" data-d="${d}">${d}<small>${norte(d) ? 'Segunda Circunscripción' : 'Sedes en Capital'}</small></button>`).join('');
  function show(d) {
    grid.querySelectorAll('.dept').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.d === d)));
    const n = norte(d);
    const sedes = n
      ? `<a class="card card-link" href="ufi-norte.html"><span class="tag">Todos los delitos</span><span class="h4">UFI del Norte</span><span class="small muted">San José de Jáchal</span></a>
         <a class="card card-link" href="asesorias.html#segunda"><span class="tag">Área tutelar</span><span class="h4">Asesorías del Norte</span><span class="small muted">San José de Jáchal</span></a>`
      : `<a class="card card-link" href="ufi-cavig.html"><span class="tag">Violencia</span><span class="h4">UFI CAVIG</span><span class="small muted">Rivadavia Oeste 425, Capital</span></a>
         <a class="card card-link" href="ufi-anivi.html"><span class="tag">Niñez</span><span class="h4">UFI ANIVI</span><span class="small muted">Rivadavia Este 620, Capital</span></a>
         <a class="card card-link" href="ufi-flagrancia.html"><span class="tag">Flagrancia</span><span class="h4">UFI Flagrancia</span><span class="small muted">Maipú Este 464, Capital</span></a>
         <a class="card card-link" href="unidades-fiscales.html"><span class="tag">Otras UFI</span><span class="h4">Edificio 25 de Mayo</span><span class="small muted">Rivadavia Este 473, 1.° piso, Capital</span></a>
         <a class="card card-link" href="asesorias.html#primera"><span class="tag">Área tutelar</span><span class="h4">Asesorías Oficiales</span><span class="small muted">Primera Circunscripción</span></a>`;
    out.innerHTML = `<div class="stack">
      <div class="card card-blue texture stack-sm"><span class="eyebrow">${d}</span><h2 class="h2 on-blue">${n ? 'Te atienden en Jáchal' + (d === 'Iglesia' ? ' o en el Juzgado de Paz de Iglesia' : '') : 'Te atienden las sedes de la Ciudad de San Juan'}</h2>
        <p class="on-blue">${ic('shield')} También podés denunciar en la comisaría de ${d}, las 24 horas: debe comunicarlo a la fiscalía de turno.</p></div>
      ${LEJOS.includes(d) ? `<div class="notice">${ic('compass')}<p class="small"><strong>Departamento alejado de la sede:</strong> antes de viajar, consultá los canales a distancia y el calendario de visitas. Estos datos se integrarán cuando el sitio quede alojado en los servidores del Ministerio.</p></div>` : ''}
      <div class="grid grid-3">${sedes}</div></div>`;
  }
  grid.addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (b) show(b.dataset.d); });
  show(location.hash === '#norte' ? 'Jáchal' : 'Capital');
})();
