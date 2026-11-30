/* ¿Dónde acudo?: orienta según el hecho y el lugar, con la competencia real de cada UFI */
(function () {
  'use strict';
  const { $ } = window.MP;
  const box = $('[data-wizard]');
  const ic = (i) => `<svg class="ic" aria-hidden="true"><use href="#i-${i}"/></svg>`;
  const C = [
    { id: 'violencia', t: 'Violencia familiar o de género', d: 'Golpes, amenazas o control de una pareja, expareja o familiar. Incumplimiento de una medida de protección.', u: 'cavig', n: 'UFI CAVIG', lleva: ['DNI', 'Mensajes, audios o fotos, si los tenés', 'Certificado médico, si lo hay'], tip: 'No hace falta tener todas las pruebas para denunciar. Podés pedir medidas de protección.', mas: ['¿Denuncia o solicitud de protección?', 'ciudadania.html#denuncia-proteccion'] },
    { id: 'sexual', t: 'Un delito sexual contra una persona adulta', d: 'Abusos o agresiones contra personas de 18 años o más.', u: 'cavig', n: 'UFI CAVIG', lleva: ['DNI', 'Si fue hace poco, la ropa que tenías puesta'], tip: 'No laves tu ropa ni te bañes antes de la revisión médica: ayuda a conservar rastros.' },
    { id: 'nna', t: 'Algo le pasa a una niña, un niño o un adolescente', d: 'Delitos sexuales, grooming o material de abuso. También personas con capacidad restringida.', u: 'anivi', n: 'UFI ANIVI', lleva: ['DNI de la persona adulta que acompaña', 'Capturas de las conversaciones', 'El dispositivo, sin borrar nada'], tip: 'No confrontes al perfil ni borres los mensajes. Denunciar el mismo día ayuda a preservar la prueba.', mas: ['Si sos docente o trabajás en una escuela', 'instituciones.html#escuelas'] },
    { id: 'robo', t: 'Un robo, un hurto o un daño', d: 'Te sacaron algo, entraron a tu casa o rompieron tus cosas.', u: 'propiedad', n: 'UFI Delitos contra la Propiedad', lleva: ['DNI', 'Lista de lo que te sacaron', 'Si fue un celular, el IMEI (caja o *#06#)'], tip: 'Si hubo una persona detenida en el momento, interviene la UFI Flagrancia.' },
    { id: 'estafa', t: 'Una estafa, virtual o tradicional', d: 'Transferencias engañosas, cuentas vaciadas, compras falsas, cheques o tarjetas.', u: 'informaticos', n: 'UFI Delitos Informáticos y Estafas', lleva: ['DNI', 'Capturas y comprobantes', 'Datos de la cuenta a la que fue el dinero'], tip: 'Avisá de inmediato a tu banco o billetera y pedí el bloqueo.' },
    { id: 'especiales', t: 'Una muerte, un siniestro vial grave o un delito de un funcionario', d: 'Homicidios, siniestros con víctimas graves, corrupción o apremios ilegales.', u: 'especiales', n: 'UFI Delitos Especiales', lleva: ['DNI', 'Todo dato que ayude a reconstruir el hecho'], tip: 'Si hay personas heridas, llamá primero al 107.' },
    { id: 'generica', t: 'Lesiones leves, amenazas o una usurpación', d: 'Conflictos entre particulares, fuera del entorno familiar.', u: 'generica', n: 'UFI Genérica', lleva: ['DNI', 'Mensajes o audios con las amenazas', 'Datos de testigos'], tip: 'Si necesitás atención médica, andá primero al hospital.' },
    { id: 'desaparecida', t: 'Una persona desaparecida o extraviada', d: 'Protocolo «San Juan te Busca».', u: 'generica', n: 'UFI Genérica', lleva: ['DNI', 'Foto reciente y últimos datos conocidos'], tip: 'No hay que esperar 24 ni 48 horas para denunciar.' },
    { id: 'tutelar', t: 'Necesito proteger los derechos de una persona vulnerable', d: 'Niñas, niños, personas con discapacidad, adultos mayores en desamparo. No es un delito.', asesoria: true, n: 'Asesorías Oficiales', lleva: ['DNI', 'Toda la documentación que tengas'], tip: 'Las Asesorías no acusan: cuidan y representan los derechos de estas personas.', mas: ['¿Qué Asesoría está de turno?', 'asesorias.html#turnos'] },
    { id: 'nose', t: 'No sé qué es o no aparece mi caso', d: 'Te orientamos igual.', nose: true, n: 'la comisaría más cercana', lleva: ['DNI', 'Todo lo que tengas sobre lo que pasó'], tip: 'Toda comisaría debe recibir tu denuncia y comunicarla a la fiscalía de turno.' }
  ];
  const s = { paso: location.hash === '#emergencia' ? 'emergencia' : 'inicio', cat: null, norte: false };
  const q = (t) => `<span class="eyebrow">${t}</span>`;
  const V = {
    inicio: () => `<div class="stack">${q('Primero, lo más importante')}<h2 class="h2">¿Estás en peligro ahora?</h2><div class="grid grid-2" style="margin-top:8px">
      <button type="button" class="choice choice-urgent" data-go="emergencia"><b>Sí, necesito ayuda ahora</b><span>Te mostramos a quién llamar.</span>${ic('arrow')}</button>
      <button type="button" class="choice" data-go="que"><b>No, quiero saber dónde acudir</b><span>Seguimos con dos preguntas.</span>${ic('arrow')}</button></div></div>`,
    emergencia: () => `<div class="card card-blue texture stack"><h2 class="h1 on-blue">Llamá ahora al 911</h2><p class="on-blue">Es gratuito y funciona las 24 horas.</p>
      <div class="btn-row" style="position:relative;z-index:1"><a class="btn btn-white" href="tel:911">${ic('phone')}Llamar al 911</a><a class="btn btn-sand" href="tel:144">144 Violencia de género</a><a class="btn btn-sand" href="tel:102">102 Niñez</a><a class="btn btn-sand" href="tel:107">107 Salud</a></div>
      <button type="button" class="btn btn-white btn-sm" style="align-self:flex-start;position:relative;z-index:1" data-go="que">Ya estoy a salvo: quiero saber dónde acudir</button></div>`,
    que: () => `<div class="stack">${q('Pregunta 1 de 2')}<h2 class="h2">¿Qué pasó?</h2><p class="muted">Elegí lo más parecido. Si hay varias cosas, elegí la que más te preocupa.</p><div class="grid grid-2" style="margin-top:8px">${C.map((c) => `<button type="button" class="choice" data-cat="${c.id}"><b>${c.t}</b><span>${c.d}</span>${ic('arrow')}</button>`).join('')}</div></div>`,
    donde: () => `<div class="stack">${q('Pregunta 2 de 2')}<h2 class="h2">¿Dónde ocurrió?</h2><div class="grid grid-2" style="margin-top:8px">
      <button type="button" class="choice" data-norte="0"><b>En cualquier departamento salvo Jáchal e Iglesia</b><span>Primera Circunscripción Judicial.</span>${ic('arrow')}</button>
      <button type="button" class="choice" data-norte="1"><b>En Jáchal o Iglesia</b><span>Segunda Circunscripción Judicial.</span>${ic('arrow')}</button></div>
      <button type="button" class="btn btn-line btn-sm" style="align-self:flex-start" data-go="que">Volver</button></div>`,
    resultado: () => {
      const c = C.find((x) => x.id === s.cat);
      const norte = s.norte && !c.nose;
      const dest = norte ? (c.asesoria ? 'Asesoría Oficial del Norte' : 'UFI del Norte') : c.n;
      const href = c.nose ? 'contacto.html' : c.asesoria ? 'asesorias.html' + (norte ? '#segunda' : '') : norte ? 'ufi-norte.html' : 'ufi-' + c.u + '.html';
      return `<div class="stack-lg"><div class="card card-blue texture stack"><span class="eyebrow" style="color:var(--celeste)">Te corresponde acudir a</span><h2 class="h1 on-blue">${dest}</h2>
        <div class="btn-row" style="position:relative;z-index:1"><a class="btn btn-white" href="${href}">Ver dónde queda y cómo funciona${ic('arrow')}</a></div></div>
        <div class="grid grid-2"><div class="card"><h3 class="h3">Qué llevar</h3><ul class="checks">${c.lleva.map((x) => `<li>${x}</li>`).join('')}</ul></div>
        <div class="card" style="background:var(--arena);border-color:var(--arena);color:var(--azul-3)"><h3 class="h3" style="color:var(--azul-3)">Importante</h3><p style="margin-top:8px">${c.tip}</p></div></div>
        <p class="small muted">También podés denunciar en cualquier comisaría, las 24 horas.</p>
        <div class="btn-row"><button type="button" class="btn btn-line btn-sm" data-go="inicio">Empezar de nuevo</button>${c.mas ? `<a class="btn btn-line btn-sm" href="${c.mas[1]}">${c.mas[0]}</a>` : ''}<a class="btn btn-line btn-sm" href="ciudadania.html#despues">Qué pasa después de denunciar</a><a class="btn btn-line btn-sm" href="sedes.html">Sedes por departamento</a></div></div>`;
    }
  };
  function go(p) { s.paso = p; box.innerHTML = V[p](); const h = $('h2', box); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  box.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]'), c = e.target.closest('[data-cat]'), n = e.target.closest('[data-norte]');
    if (g) go(g.dataset.go);
    else if (c) { s.cat = c.dataset.cat; go(C.find((x) => x.id === s.cat).nose ? 'resultado' : 'donde'); }
    else if (n) { s.norte = n.dataset.norte === '1'; go('resultado'); }
  });
  box.innerHTML = V[s.paso]();
})();
