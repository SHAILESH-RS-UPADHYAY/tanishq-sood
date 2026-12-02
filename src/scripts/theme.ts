// One driver for the page colours. Sections declare a ground with data-ground; the hero and
// the work index repaint their own zone as frames and cards change.
import { gsap, ScrollTrigger, reduced } from './core';
import { theme as make, type Theme } from '../lib/colour';

const root = document.documentElement;
const flood = document.querySelector<HTMLElement>('.flood');
const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
const KEYS = ['ground', 'ink', 'accent', 'muted'] as const;

// `live` is what is on screen right now (mid-tween included), `goal` is where it is heading.
const computed = getComputedStyle(root);
const live = Object.fromEntries(KEYS.map((k) => [k, computed.getPropertyValue(`--${k}`).trim()])) as Theme;
let goal: Theme = { ...live };
const clock = { t: 0 };

export function paint(to: Theme, at?: { x: number; y: number }) {
  if (KEYS.every((k) => to[k].toLowerCase() === goal[k].toLowerCase())) return;
  goal = { ...to };
  document.querySelectorAll<HTMLElement>('[data-hex]').forEach((el) => (el.textContent = to.ground.toUpperCase()));
  meta?.setAttribute('content', to.ground);
  const set = (k: (typeof KEYS)[number], v: string) => root.style.setProperty(`--${k}`, (live[k] = v));

  gsap.killTweensOf(clock);
  if (reduced) return KEYS.forEach((k) => set(k, to[k]));

  const blend = KEYS.map((k) => gsap.utils.interpolate(live[k], to[k]));
  clock.t = 0;
  gsap.to(clock, {
    t: 1, duration: at ? 1 : 0.9, ease: at ? 'expo.inOut' : 'power2.out',
    onUpdate: () => KEYS.forEach((k, i) => set(k, blend[i](clock.t))),
  });

  // A pick floods the new ground out from the point that was touched.
  if (at && flood) {
    const reach = Math.hypot(Math.max(at.x, innerWidth - at.x), Math.max(at.y, innerHeight - at.y));
    flood.style.background = to.ground;
    gsap.fromTo(flood,
      { clipPath: `circle(0px at ${at.x}px ${at.y}px)` },
      {
        clipPath: `circle(${reach}px at ${at.x}px ${at.y}px)`, duration: 1, ease: 'expo.inOut', overwrite: true,
        onComplete: () => gsap.set(flood, { clipPath: 'circle(0px at 0px 0px)' }),
      });
  }
}

/* ---------- zones: the section under the middle of the viewport owns the page colours ---------- */
const zones = new Map<Element, Theme>();
let active: Element | null = null;

export function zone(el: Element, t: Theme) {
  zones.set(el, t);
  ScrollTrigger.create({
    trigger: el, start: 'top 50%', end: 'bottom 50%',
    onToggle: (self) => {
      if (!self.isActive) return;
      active = el;
      // a zone marked data-flood arrives as a flood from the bottom edge when it is reached on the way down
      const up = self.direction === 1 && el.hasAttribute('data-flood');
      paint(zones.get(el)!, up ? { x: innerWidth / 2, y: innerHeight } : undefined);
    },
  });
}

/** Change a zone's colours. Paints at once when that zone is the one in view. */
export function retheme(el: Element, t: Theme, at?: { x: number; y: number }) {
  zones.set(el, t);
  if (active === el) paint(t, at);
}

document.querySelectorAll<HTMLElement>('[data-ground]').forEach((el) =>
  zone(el, make(el.dataset.ground!, el.dataset.ink || undefined, el.dataset.accent || undefined)));

/* ---------- the colour the visitor picked, kept for the contact section ---------- */
export const picked = {
  get: () => { try { return sessionStorage.getItem('ts-pick'); } catch { return null; } },
  set: (c: string) => {
    try { sessionStorage.setItem('ts-pick', c); } catch {}
    dispatchEvent(new CustomEvent('ts:pick', { detail: c }));
  },
};
