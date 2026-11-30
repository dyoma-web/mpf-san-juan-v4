/* Contacto: validación del formulario (la maqueta no envía datos) */
(function () {
  'use strict';
  const { $ } = window.MP;
  const form = $('[data-contact]');
  function check(el, ok, msg) {
    const p = el.parentElement.querySelector('.field-error');
    el.setAttribute('aria-invalid', String(!ok)); p.hidden = ok; p.textContent = ok ? '' : msg;
    return ok;
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = $('#c-nombre'), m = $('#c-mail'), t = $('#c-msg');
    const r = [check(n, n.value.trim().length > 2, 'Escribí tu nombre.'), check(m, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m.value.trim()), 'Revisá el correo.'), check(t, t.value.trim().length > 9, 'Contanos un poco más.')];
    const bad = [n, m, t][r.indexOf(false)];
    if (bad) { bad.focus(); return; }
    form.innerHTML = '<div class="ok" role="status"><strong>Mensaje de ejemplo recibido.</strong> En la maqueta no se envía ningún dato.</div>';
  });
})();
