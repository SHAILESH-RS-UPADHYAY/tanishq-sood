// Shared reveal vocabulary. Nothing fades in: it racks into focus, gets exposed,
// develops from a negative, or is swept by light.
import { gsap, ScrollTrigger, SplitText, ready, reduced } from './core';

function rackFocus() {
  document.querySelectorAll<HTMLElement>('[data-reveal="rack"]').forEach((el) => {
    if (reduced) { gsap.set(el, { opacity: 1, filter: 'none' }); return; }
    const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'rack-line', aria: 'none' });
    gsap.set(el, { opacity: 1, filter: 'none' });
    gsap.from(split.lines, {
      yPercent: 40,
      opacity: 0,
      filter: 'blur(12px)',
      letterSpacing: '0.04em',
      stagger: 0.09,
      duration: 1.5,
      clearProps: 'filter,letterSpacing',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
}

function exposeWords() {
  document.querySelectorAll<HTMLElement>('[data-reveal="expose"]').forEach((el) => {
    if (reduced) return;
    const split = SplitText.create(el, { type: 'words', aria: 'none' });
    // starts at 0.4 so even unexposed words keep 3:1 contrast at lede sizes
    gsap.fromTo(split.words, { opacity: 0.4 }, {
      opacity: 1,
      ease: 'none',
      stagger: 0.05,
      scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 52%', scrub: 0.6 },
    });
  });
}

function develop() {
  document.querySelectorAll<HTMLElement>('[data-develop]').forEach((el) => {
    const media = el.querySelector('img, video');
    if (!media) return;
    if (reduced) { gsap.set(media, { opacity: 1 }); return; }
    const kind = el.dataset.develop || 'negative';
    const st = { trigger: el, start: 'top 86%', once: true };
    if (kind === 'negative') {
      // print in the tray: negative → positive, contrast climbs
      gsap.fromTo(media,
        { opacity: 1, filter: 'invert(1) sepia(0.55) brightness(1.15) contrast(0.55)' },
        { filter: 'invert(0) sepia(0) brightness(1) contrast(1)', duration: 2.2, ease: 'power2.out', clearProps: 'filter', scrollTrigger: st });
    } else if (kind === 'sweep') {
      // raking light crosses the frame
      gsap.set(media, { opacity: 1 });
      const band = document.createElement('i');
      band.className = 'sweep-band';
      el.append(band);
      gsap.timeline({ scrollTrigger: st })
        .fromTo(media, { clipPath: 'inset(0 100% 0 0)', filter: 'brightness(1.6)' },
          { clipPath: 'inset(0 0% 0 0)', filter: 'brightness(1)', duration: 1.6, ease: 'expo', clearProps: 'filter,clipPath' })
        .fromTo(band, { xPercent: -100, opacity: 1 }, { xPercent: 260, duration: 1.6, ease: 'expo' }, 0)
        .to(band, { opacity: 0, duration: 0.3, onComplete: () => band.remove() }, '-=0.3');
    } else if (kind === 'focus') {
      gsap.fromTo(media,
        { opacity: 0, scale: 1.08, filter: 'blur(18px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.8, clearProps: 'filter', scrollTrigger: st });
    } else if (kind === 'enlarge') {
      // enlarger lamp: light pools in from the centre
      gsap.fromTo(media,
        { opacity: 1, clipPath: 'circle(0% at 50% 50%)', filter: 'brightness(2.2) contrast(0.6)' },
        { clipPath: 'circle(75% at 50% 50%)', filter: 'brightness(1) contrast(1)', duration: 2, ease: 'expo', clearProps: 'filter,clipPath', scrollTrigger: st });
    }
  });
}

function parallax() {
  if (reduced) return;
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const amt = parseFloat(el.dataset.parallax || '0.12');
    gsap.fromTo(el, { yPercent: -amt * 50 }, {
      yPercent: amt * 50,
      ease: 'none',
      scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

function playInView() {
  document.querySelectorAll<HTMLVideoElement>('video[data-inview]').forEach((v) => {
    ScrollTrigger.create({
      trigger: v,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => {
        if (self.isActive && !reduced) v.play().catch(() => {});
        else v.pause();
      },
    });
  });
}

// split text only once real fonts are in, so line breaks never jump
Promise.all([ready, document.fonts.ready]).then(() => {
  rackFocus();
  exposeWords();
  develop();
  parallax();
  playInView();
  // pinned sections may register after earlier triggers: order by document position, then measure
  requestAnimationFrame(() => {
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  });
});
