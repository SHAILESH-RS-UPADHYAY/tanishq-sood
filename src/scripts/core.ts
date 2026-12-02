// EXPOSURE · shared runtime. Every page script imports from here, so GSAP/Lenis
// initialise exactly once per document (ES module caching).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';
import { Flip } from 'gsap/Flip';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, Flip, Draggable, InertiaPlugin, DrawSVGPlugin);

// One easing family: expo for light settling, shutter for mechanical travel.
CustomEase.create('expo', 'M0,0 C0.16,1 0.3,1 1,1');
CustomEase.create('shutter', 'M0,0 C0.77,0 0.18,1 1,1');
CustomEase.create('flash', 'M0,0 C0.04,0.92 0.12,1 1,1');
gsap.defaults({ ease: 'expo', duration: 1.2 });

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
export const isMobile = matchMedia('(max-width: 860px)').matches;

document.documentElement.classList.add('js');

export const lenis: Lenis | null = reduced
  ? null
  : new Lenis({ lerp: 0.09, wheelMultiplier: 0.95, touchMultiplier: 1.4, smoothWheel: true });

if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function scrollTo(target: string | number | HTMLElement) {
  if (lenis) lenis.scrollTo(target as never, { duration: 1.6, easing: (x: number) => 1 - Math.pow(1 - x, 4) });
  else if (typeof target === 'number') window.scrollTo({ top: target });
  else (typeof target === 'string' ? document.querySelector(target) : target)?.scrollIntoView();
}

export function lockScroll(on: boolean) {
  if (lenis) (on ? lenis.stop() : lenis.start());
  document.documentElement.style.overflow = on ? 'hidden' : '';
}

/* ---------- readiness gate: loader / shutter resolve it ---------- */
let resolveReady!: () => void;
export const ready = new Promise<void>((r) => (resolveReady = r));
export function markReady() {
  document.documentElement.classList.add('is-ready');
  resolveReady();
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

/* ---------- asset tracker: loader meters real progress ---------- */
const tracked: Promise<unknown>[] = [];
let settled = 0;
const listeners = new Set<(p: number) => void>();
export function track<T>(p: Promise<T>): Promise<T> {
  tracked.push(p);
  p.finally(() => {
    settled++;
    listeners.forEach((fn) => fn(progress()));
  });
  return p;
}
export function progress() {
  return tracked.length ? settled / tracked.length : 1;
}
export function onProgress(fn: (p: number) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
export function allTracked() {
  return Promise.allSettled(tracked);
}

/* ---------- sound (synthesised, off by default) ---------- */
let ctx: AudioContext | null = null;
export const sound = {
  get on() { return localStorage.getItem('ts-sound') === '1'; },
  set on(v: boolean) { localStorage.setItem('ts-sound', v ? '1' : '0'); },
};
function audio() {
  if (!sound.on) return null;
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function noiseBurst(a: AudioContext, at: number, dur: number, gain: number, hp: number) {
  const len = Math.floor(a.sampleRate * dur);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = a.createBufferSource();
  src.buffer = buf;
  const f = a.createBiquadFilter();
  f.type = 'highpass';
  f.frequency.value = hp;
  const g = a.createGain();
  g.gain.value = gain;
  src.connect(f).connect(g).connect(a.destination);
  src.start(at);
}
export const sfx = {
  shutter() {
    const a = audio(); if (!a) return;
    noiseBurst(a, a.currentTime, 0.035, 0.5, 1800);
    noiseBurst(a, a.currentTime + 0.07, 0.05, 0.35, 900);
  },
  tick() {
    const a = audio(); if (!a) return;
    noiseBurst(a, a.currentTime, 0.012, 0.25, 4000);
  },
  charge(seconds = 0.6) {
    const a = audio(); if (!a) return;
    const o = a.createOscillator();
    const g = a.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(1800, a.currentTime);
    o.frequency.exponentialRampToValueAtTime(7200, a.currentTime + seconds);
    g.gain.setValueAtTime(0.0001, a.currentTime);
    g.gain.exponentialRampToValueAtTime(0.03, a.currentTime + seconds * 0.8);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + seconds);
    o.connect(g).connect(a.destination);
    o.start();
    o.stop(a.currentTime + seconds);
  },
};

/* ---------- strobe flash (shared by loader, contact, 404) ---------- */
export function strobe(intensity = 1) {
  const el = document.querySelector<HTMLElement>('.strobe');
  if (!el || reduced) return Promise.resolve();
  sfx.shutter();
  return new Promise<void>((done) => {
    gsap.timeline({ onComplete: done })
      .set(el, { opacity: 0 })
      .to(el, { opacity: intensity, duration: 0.05, ease: 'none' })
      .to(el, { opacity: 0, duration: 1.1, ease: 'flash' });
  });
}

export { gsap, ScrollTrigger, SplitText, Flip, Draggable };
