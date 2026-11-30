/* Repositorio de documentos: filtra por tipo y texto */
(function () {
  'use strict';
  const { $, $$ } = window.MP;
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const q = $('[data-doc-q]'), docs = $$('[data-doc]'), count = $('[data-doc-count]');
  let f = '';
  function apply() {
    const w = norm(q.value).trim();
    let n = 0;
    docs.forEach((d) => {
      const ok = (!f || d.dataset.doc === f) && (!w || norm(d.textContent).includes(w));
      d.hidden = !ok; if (ok) n++;
    });
    count.textContent = n === 1 ? '1 documento' : n + ' documentos';
  }
  $('[data-doc-filters]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    f = b.dataset.f;
    $$('[data-doc-filters] [data-f]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    apply();
  });
  q.addEventListener('input', apply);
  apply();
})();
