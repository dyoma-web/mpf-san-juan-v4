/* Buscador de Unidades Fiscales por tipo de delito, temática o necesidad */
(function () {
  'use strict';
  const { $, $$, norm } = window.MP;
  const q = $('#q-ufi'), cards = $$('[data-ufi]'), count = $('[data-ufi-count]'), empty = $('[data-ufi-empty]');
  function render() {
    const w = norm(q.value).trim().split(/\s+/).filter((x) => x.length > 2);
    let n = 0;
    cards.forEach((c) => { const hay = norm(c.dataset.k + ' ' + c.textContent); const on = !w.length || w.some((x) => hay.includes(x)); c.hidden = !on; if (on) n++; });
    count.textContent = n === 1 ? '1 unidad' : n + ' unidades';
    empty.hidden = n > 0;
  }
  const pre = new URLSearchParams(location.search).get('q');
  if (pre) q.value = pre;
  q.addEventListener('input', render);
  $('[data-ufi-form]').addEventListener('submit', (e) => e.preventDefault());
  render();
})();
