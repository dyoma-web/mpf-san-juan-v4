/* Noticias: filtro por categoría, también desde la URL (noticias.html#relevantes) */
(function () {
  'use strict';
  const { $, $$ } = window.MP;
  const f = $('[data-news-filter]');
  function apply(c) {
    $$('[data-cat]', f).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === c)));
    $$('[data-news]').forEach((n) => { n.hidden = !!c && n.dataset.news !== c; });
  }
  f.addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (b) apply(b.dataset.cat); });
  const h = location.hash.slice(1);
  if (['actualidad', 'relevantes', 'icono'].includes(h)) apply(h);
})();
