// Keep the visual effects independent from C's calculation and submission logic.
(() => {
  'use strict';
  const sheet = document.querySelector('.sheet');
  const range = document.querySelector('#amount');
  const art = sheet.querySelector('.art');
  const water = art.querySelector('.water');
  const light = art.querySelector('.light');
  const payment = document.querySelector('#payment');
  const terms = [...sheet.querySelectorAll('[data-term]')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let lastWave = -Infinity;

  function sync(cause) {
    const level = (range.valueAsNumber - Number(range.min)) / (Number(range.max) - Number(range.min));
    const index = terms.findIndex(button => button.getAttribute('aria-pressed') === 'true');
    const monthly = payment.textContent;
    sheet.style.setProperty('--ratio', level);
    sheet.querySelector('.monthly').classList.toggle('long', monthly.replace(/\D/g, '').length > 4);
    document.querySelector('#monthly').textContent = 'NT$ ' + monthly;
    document.querySelector('#annual').textContent = document.querySelector('#rate').textContent;

    if (reduced.matches || !water.animate) return;
    art.style.setProperty('--depth', level * .029 + index * .003);
    if (sheet.querySelector('#calculator').hidden || document.hidden) return;
    const now = performance.now();
    if (cause === 'amount' && now - lastWave < 210) return;
    lastWave = now;
    const wave = document.createElement('i');
    water.append(wave);
    const ring = wave.animate([
      {opacity:.05,scale:'.2'}, {opacity:1,offset:.16}, {opacity:0,scale:'1.66'}
    ], {duration:1700,easing:'cubic-bezier(.2,.8,.18,1)'});
    ring.onfinish = ring.oncancel = () => wave.remove();
    if (cause !== 'amount') {
      light.getAnimations().forEach(anim => anim.cancel());
      light.animate([
        {transform:'translate(-30%,5%)',opacity:0},
        {opacity:.88,offset:.38},
        {transform:'translate(40%,-12%)',opacity:0}
      ], {duration:1370,easing:'cubic-bezier(.2,.8,.18,1)'});
    }
  }

  window.addEventListener('jade-pulse', event => sync(event.detail.kind));
  sheet.querySelector('.bands').addEventListener('click', () => sync('band'));
  sheet.querySelector('#back').addEventListener('click', () => sync('back'));
  sheet.querySelector('#restart').addEventListener('click', () => sync('restart'));
  sync('init');
})();
