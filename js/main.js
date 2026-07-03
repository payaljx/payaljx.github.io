/* Payal Jadhav portfolio — interactions */
(function () {
  'use strict';

  /* Nav: solid on scroll */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  const burger = document.querySelector('.hamburger');
  const links = document.querySelector('.nav-links');
  if (burger) burger.addEventListener('click', () => links.classList.toggle('open'));
  if (links) links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

  /* Reveal on scroll */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* Carousels (project galleries + case studies) */
  document.querySelectorAll('[data-carousel]').forEach(car => {
    const track = car.querySelector('[data-track]');
    const slides = track.children;
    const dotsWrap = car.querySelector('[data-dots]');
    let i = 0;

    for (let k = 0; k < slides.length; k++) {
      const b = document.createElement('button');
      b.setAttribute('aria-label', 'Slide ' + (k + 1));
      b.addEventListener('click', () => go(k));
      dotsWrap.appendChild(b);
    }
    const dots = dotsWrap.children;

    function go(n) {
      i = (n + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + (i * 100) + '%)';
      for (let k = 0; k < dots.length; k++) dots[k].classList.toggle('active', k === i);
    }
    car.querySelector('[data-prev]').addEventListener('click', () => go(i - 1));
    car.querySelector('[data-next]').addEventListener('click', () => go(i + 1));

    /* keyboard + swipe */
    car.tabIndex = 0;
    car.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') go(i - 1);
      if (e.key === 'ArrowRight') go(i + 1);
    });
    let x0 = null;
    car.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    car.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });

    go(0);
  });

  /* Lightbox */
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<img alt="Enlarged view">';
  document.body.appendChild(lb);
  const lbImg = lb.querySelector('img');
  document.querySelectorAll('.carousel .slide img').forEach(img => {
    img.addEventListener('click', () => {
      lbImg.src = img.dataset.full || img.src;
      lb.classList.add('open');
    });
  });
  lb.addEventListener('click', () => lb.classList.remove('open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });

  /* Collage hover-swap: tap support for touch devices */
  document.querySelectorAll('.flip').forEach(t => {
    t.addEventListener('touchstart', () => t.classList.toggle('flipped'), { passive: true });
  });

  /* Back to top */
  const top = document.getElementById('toTop');
  if (top) {
    window.addEventListener('scroll', () => top.classList.toggle('show', window.scrollY > 600), { passive: true });
    top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
})();
