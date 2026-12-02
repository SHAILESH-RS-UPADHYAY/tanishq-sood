// Site chrome: AF-point cursor, exposure meter in the nav, focal-plane shutter
// page transitions, mobile sheet, sound toggle, rolling-shutter skew.
import { gsap, ScrollTrigger, lenis, reduced, finePointer, markReady, sfx, sound, scrollTo } from './core';

const html = document.documentElement;

/* ---------------- AF cursor ---------------- */
function initCursor() {
  const af = document.querySelector<HTMLElement>('.af');
  if (!af || !finePointer || reduced) return;
  const label = af.querySelector<HTMLElement>('.af__label')!;
  html.classList.add('has-af');

  const SIZE = 34;
  const PAD = 10;
  let mx = innerWidth / 2;
  let my = innerHeight / 2;
  let target: HTMLElement | null = null;
  let confirmTimer = 0;
  const s = { x: mx - SIZE / 2, y: my - SIZE / 2, w: SIZE, h: SIZE };

  addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    const t = (e.target as Element | null)?.closest<HTMLElement>('[data-af], a.btn, .af-target');
    if (t !== target) setTarget(t ?? null);
  }, { passive: true });
  document.addEventListener('pointerleave', () => af.style.opacity = '0');
  document.addEventListener('pointerenter', () => af.style.opacity = '');

  function setTarget(t: HTMLElement | null) {
    target = t;
    clearTimeout(confirmTimer);
    af.classList.remove('is-confirm');
    af.classList.toggle('is-locked', !!t);
    label.textContent = t?.dataset.af || '';
    if (t) {
      confirmTimer = window.setTimeout(() => {
        af.classList.add('is-confirm');
        sfx.tick();
        confirmTimer = window.setTimeout(() => af.classList.remove('is-confirm'), 220);
      }, 260);
    }
  }

  gsap.ticker.add(() => {
    let x = mx - SIZE / 2, y = my - SIZE / 2, w = SIZE, h = SIZE;
    if (target && target.isConnected) {
      const r = target.getBoundingClientRect();
      // lock onto small targets fully, frame big targets around the pointer
      if (r.width < 520 && r.height < 520) {
        x = r.left - PAD; y = r.top - PAD; w = r.width + PAD * 2; h = r.height + PAD * 2;
      } else {
        w = 120; h = 84; x = mx - w / 2; y = my - h / 2;
      }
    }
    const k = target ? 0.2 : 0.32;
    s.x += (x - s.x) * k; s.y += (y - s.y) * k;
    s.w += (w - s.w) * 0.18; s.h += (h - s.h) * 0.18;
    af.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`;
    af.style.width = `${s.w.toFixed(1)}px`;
    af.style.height = `${s.h.toFixed(1)}px`;
  });
}

/* ---------------- exposure meter (nav) ---------------- */
function initMeter() {
  const meter = document.querySelector<HTMLElement>('.nav__meter');
  if (!meter) return;
  const slots = [...meter.querySelectorAll<HTMLElement>('span')];
  const set = (values: string[]) => {
    values.forEach((v, i) => {
      const el = slots[i];
      if (!el || el.textContent === v) return;
      if (reduced) { el.textContent = v; return; }
      gsap.timeline()
        .to(el, { opacity: 0, y: -6, duration: 0.18, ease: 'power2.in' })
        .add(() => { el.textContent = v; })
        .fromTo(el, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.5 });
    });
  };
  document.querySelectorAll<HTMLElement>('[data-exposure]').forEach((sec) => {
    const values = sec.dataset.exposure!.split('|').map((v) => v.trim());
    ScrollTrigger.create({
      trigger: sec,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => self.isActive && set(values),
    });
  });
}

/* ---------------- focal-plane shutter transitions ---------------- */
function initShutter() {
  const curtain = document.querySelector<HTMLElement>('.shutter__curtain');
  const read = document.querySelector<HTMLElement>('.shutter__read');
  if (!curtain || !read) return;

  const open = () => {
    if (!html.classList.contains('shutter-closed')) return;
    if (reduced) {
      html.classList.remove('shutter-closed');
      return;
    }
    gsap.timeline({
      onComplete: () => {
        html.classList.remove('shutter-closed');
        gsap.set(curtain, { clearProps: 'transform' });
        gsap.set(read, { opacity: 0 });
      },
    })
      .set(curtain, { yPercent: 0 })
      .set(read, { opacity: 1 })
      .to(read, { opacity: 0, duration: 0.25, ease: 'power1.out' }, 0.05)
      .to(curtain, { yPercent: 101, duration: 0.95, ease: 'shutter' }, 0.08);
  };

  // Arriving through the enlarger: the white print develops down to the page.
  if (html.classList.contains('enlarge-in')) {
    sessionStorage.removeItem('ts-enlarge');
    const strobeEl = document.querySelector<HTMLElement>('.strobe');
    if (strobeEl) {
      gsap.fromTo(strobeEl, { opacity: 1 }, {
        opacity: 0, duration: reduced ? 0.01 : 1.6, ease: 'flash', delay: 0.1,
        onComplete: () => { html.classList.remove('enlarge-in'); gsap.set(strobeEl, { clearProps: 'opacity' }); },
      });
    }
    markReady();
  }

  // Arriving from another page of this site: open, then hand over to page intros.
  if (html.classList.contains('shutter-closed')) {
    sessionStorage.removeItem('ts-shutter');
    open();
    markReady();
  }

  addEventListener('pageshow', (e) => {
    if ((e as PageTransitionEvent).persisted) {
      gsap.set(curtain, { clearProps: 'transform' });
      html.classList.remove('shutter-closed');
    }
  });

  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download') || a.dataset.noShutter !== undefined) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.protocol.startsWith('mailto')) return;
    if (url.pathname === location.pathname && url.hash) {
      e.preventDefault();
      scrollTo(url.hash);
      return;
    }
    if (url.href === location.href) {
      e.preventDefault();
      return;
    }
    e.preventDefault();
    leave(url.href, a.dataset.shutterLabel || a.textContent?.trim() || '');
  });

  function leave(href: string, label: string) {
    sessionStorage.setItem('ts-shutter', '1');
    sfx.shutter();
    if (reduced) {
      location.href = href;
      return;
    }
    read!.querySelector('[data-read-label]')!.textContent = label.slice(0, 48);
    lenis?.stop();
    gsap.timeline({ onComplete: () => { location.href = href; } })
      .set(curtain, { yPercent: -101 })
      .to(curtain, { yPercent: 0, duration: 0.6, ease: 'shutter' })
      .to(read, { opacity: 1, duration: 0.25 }, '-=0.2');
  }
}

/* ---------------- mobile sheet ---------------- */
function initSheet() {
  const sheet = document.querySelector<HTMLElement>('.sheet');
  const openBtn = document.querySelector<HTMLButtonElement>('.nav__menu-btn');
  const closeBtn = document.querySelector<HTMLButtonElement>('.sheet__close');
  if (!sheet || !openBtn || !closeBtn) return;
  const links = sheet.querySelectorAll('a');
  const toggle = (open: boolean) => {
    openBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      sheet.classList.add('is-open');
      lenis?.stop();
      gsap.timeline()
        .fromTo(sheet, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'shutter' })
        .fromTo(links, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.06, duration: 0.9 }, 0.25);
      closeBtn.focus();
    } else {
      gsap.to(sheet, {
        clipPath: 'inset(100% 0 0% 0)', duration: 0.7, ease: 'shutter',
        onComplete: () => { sheet.classList.remove('is-open'); lenis?.start(); },
      });
      openBtn.focus();
    }
  };
  openBtn.addEventListener('click', () => toggle(true));
  closeBtn.addEventListener('click', () => toggle(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.classList.contains('is-open')) toggle(false); });
}

/* ---------------- sound toggle ---------------- */
function initSound() {
  document.querySelectorAll<HTMLButtonElement>('[data-sound]').forEach((btn) => {
    const paint = () => {
      btn.setAttribute('aria-pressed', String(sound.on));
      btn.querySelector('[data-sound-label]')!.textContent = sound.on ? 'Sound on' : 'Sound off';
    };
    paint();
    btn.addEventListener('click', () => {
      sound.on = !sound.on;
      paint();
      sfx.tick();
    });
  });
}

/* ---------------- rolling shutter: fast scroll skews, settles on stop ---------------- */
function initRollingShutter() {
  if (!lenis) return;
  const els = gsap.utils.toArray<HTMLElement>('[data-rs]');
  if (!els.length) return;
  const to = els.map((el) => gsap.quickTo(el, 'skewY', { duration: 0.6, ease: 'power3' }));
  lenis.on('scroll', ({ velocity }: { velocity: number }) => {
    const v = gsap.utils.clamp(-2.4, 2.4, velocity * 0.08);
    to.forEach((fn) => fn(v));
  });
}

/* ---------------- footer clock + back to top ---------------- */
function initMisc() {
  document.querySelectorAll<HTMLElement>('[data-top]').forEach((b) =>
    b.addEventListener('click', (e) => { e.preventDefault(); scrollTo(0); }));
}

initCursor();
initMeter();
initShutter();
initSheet();
initSound();
initRollingShutter();
initMisc();
