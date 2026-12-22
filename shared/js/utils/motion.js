import { app } from '../context.js';

export function installMotion() {
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = new URL('../../css/motion.css', import.meta.url).href;
  document.head.append(sheet);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let route;
  const seen = new WeakSet();
  const animations = new Set();
  let observer;
  function animate(element, frames, options) {
    if (reduce.matches || !element?.animate) return;
    const effect = element.animate(frames, options);
    animations.add(effect);
    effect.finished.catch(() => {}).finally(() => animations.delete(effect));
  }
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (seen.has(entry.target)) continue;
      seen.add(entry.target);
      animate(entry.target, [{ opacity: .6, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 360, easing: 'cubic-bezier(.2,.7,.3,1)' });
    }
  }, { threshold: .08 });
  app.motionAfterRender = () => {
    const next = app.currentPath();
    if (next === route) return;
    const first = route === undefined;
    route = next;
    observer.disconnect();
    for (const effect of animations) effect.cancel();
    if (reduce.matches) return;
    const main = app.main.hidden ? document.querySelector('#front') : app.main;
    if (!main || main.hidden) return;
    animate(main, [{ opacity: .65, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: first ? 360 : 240, easing: 'ease-out' });
    for (const card of main.querySelectorAll('.product, .shop-profile, .seller-stats > *, .seller-columns > .order-box, .farm-estimate')) {
      const rect = card.getBoundingClientRect();
      // The page entrance already covers visible cards. Reveal only those reached by scrolling.
      if (rect.top >= innerHeight - 20) observer.observe(card);
    }
  };
  document.addEventListener('click', event => {
    const button = event.target.closest('button, a.cta, a.soft');
    if (!button || button.disabled || button.closest('dialog') || reduce.matches) return;
    animate(button, [{ transform: 'scale(.97)' }, { transform: 'scale(1)' }], { duration: 160, easing: 'ease-out' });
  });
  reduce.addEventListener('change', () => {
    if (!reduce.matches) return;
    observer.disconnect();
    for (const effect of animations) effect.cancel();
  });
}
