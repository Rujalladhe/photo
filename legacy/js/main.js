/* =====================================================================
   Aurélia — interactions
   GSAP + ScrollTrigger + Lenis smooth scroll
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  const nav       = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navMenu   = document.getElementById('navMenu');

  /* ---------- Smooth scrolling (Lenis) ---------- */
  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  /* ---------- Helper: split text into animatable words ---------- */
  const splitWords = (el) => {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = text
      .split(/\s+/)
      .map((w) => `<span class="mask"><span class="word">${w}</span></span>`)
      .join(' ');
    return el.querySelectorAll('.word');
  };

  /* ---------- Mobile menu ---------- */
  const closeMenu = () => {
    navMenu.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  };
  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', open);
    document.body.classList.toggle('no-scroll', open);
  });

  /* ---------- Anchor links → smooth scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('href');
      if (target.length > 1) {
        e.preventDefault();
        closeMenu();
        lenis.scrollTo(target, { duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 3) });
      }
    });
  });

  /* ---------- Nav background on scroll ---------- */
  lenis.on('scroll', ({ scroll }) => {
    nav.classList.toggle('nav--scrolled', scroll > 80);
  });

  /* ---------- Intro / loader timeline ---------- */
  const heroWords = splitWords(document.querySelector('.hero__title'));
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .to('.loader__text', { yPercent: -120, duration: 0.7, ease: 'power3.inOut', delay: 0.35 })
    .to('.loader', { yPercent: -100, duration: 0.9, ease: 'power3.inOut' }, '-=0.25')
    .from('.hero__img', { scale: 1.35, duration: 1.8 }, '-=0.7')
    .from(heroWords, { yPercent: 115, duration: 1.2, stagger: 0.08 }, '-=1.45')
    .from('.hero__label', { y: 26, opacity: 0, duration: 0.9 }, '-=1')
    .from('.hero__sub',   { y: 26, opacity: 0, duration: 0.9 }, '-=0.75')
    .from('.hero__cue',   { y: 26, opacity: 0, duration: 0.9 }, '-=0.7')
    .from(nav, { yPercent: -130, duration: 1 }, '-=1.1');

  /* ---------- Hero parallax on scroll ---------- */
  gsap.to('.hero__media', {
    yPercent: 12, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });

  /* ---------- Heading reveals (word by word) ---------- */
  gsap.utils.toArray('[data-split]').forEach((el) => {
    const words = splitWords(el);
    gsap.from(words, {
      scrollTrigger: { trigger: el, start: 'top 82%' },
      yPercent: 115, duration: 1, ease: 'power3.out', stagger: 0.05,
    });
  });

  /* ---------- Generic fade-up reveals ---------- */
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: 'top 88%' },
      y: 55, opacity: 0, duration: 1.1, ease: 'power3.out',
      delay: parseFloat(el.dataset.reveal) || 0,
    });
  });

  /* ---------- Portfolio image reveals ---------- */
  gsap.utils.toArray('.work__item').forEach((item) => {
    gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 88%' } })
      .from(item.querySelector('.work__media'), {
        clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'power3.out',
      })
      .from(item.querySelector('img'), {
        scale: 1.45, duration: 1.3, ease: 'power3.out',
      }, 0)
      .from(item.querySelectorAll('.work__meta > *'), {
        y: 22, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
      }, '-=0.6');
  });

  /* ---------- Parallax images ---------- */
  gsap.utils.toArray('[data-parallax]').forEach((el) => {
    const amount = parseFloat(el.dataset.parallax) || 0.12;
    gsap.fromTo(el,
      { yPercent: -amount * 100 },
      {
        yPercent: amount * 100, ease: 'none',
        scrollTrigger: {
          trigger: el.closest('.parallax') || el.parentElement,
          start: 'top bottom', end: 'bottom top', scrub: true,
        },
      });
  });

  /* ---------- Animated counters ---------- */
  gsap.utils.toArray('[data-count]').forEach((el) => {
    const end = parseInt(el.dataset.count, 10);
    ScrollTrigger.create({
      trigger: el, start: 'top 90%', once: true,
      onEnter: () => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 2, ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.round(obj.v); },
        });
      },
    });
  });

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Recalculate after assets load ---------- */
  window.addEventListener('load', () => ScrollTrigger.refresh());
});
