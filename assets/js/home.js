/* Inicio: destacados con avance manual (sin rotación automática, por accesibilidad) */
(function () {
  'use strict';
  const { $, $$ } = window.MP;
  const hero = $('[data-hero]');
  if (!hero) return;
  const slides = $$('.slide', hero), dots = $('.dots', hero);
  dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Destacado ${i + 1} de ${slides.length}"></button>`).join('');
  const btns = $$('button', dots);
  function show(n) {
    slides.forEach((s, i) => s.classList.toggle('is-on', i === n));
    btns.forEach((b, i) => { if (i === n) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  btns.forEach((b, i) => b.addEventListener('click', () => show(i)));
  show(0);
})();
