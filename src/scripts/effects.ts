const motion = matchMedia('(prefers-reduced-motion: no-preference)').matches;

if (motion && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
      el.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`);
    });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--rx'); el.style.removeProperty('--ry'); });
  });
}

if (motion) {
  // Web Animations API: no clash with each card's own CSS transitions, and nothing is hidden without JS.
  const io = new IntersectionObserver((entries) => entries.filter((e) => e.isIntersecting).forEach((e, i) => {
    const el = e.target as HTMLElement;
    io.unobserve(el);
    el.style.opacity = '';
    el.animate([{ opacity: 0, translate: '0 24px' }, { opacity: 1, translate: '0 0' }],
      { duration: 400, delay: i * 80, easing: 'ease-out', fill: 'backwards' });
  }), { rootMargin: '0px 0px -5% 0px' });
  document.querySelectorAll<HTMLElement>('main h2, .cards > article, .cluster > article, .cols > article, .band li, .flow > li, .gallery > figure')
    .forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) { el.style.opacity = '0'; io.observe(el); }
    });
}
