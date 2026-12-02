// Size single lines of type so each spans its container exactly. Re-fits when the container width changes
// and once the fonts are in, then tells ScrollTrigger the page got taller or shorter.
import { ScrollTrigger } from './core';

export function fit(els: HTMLElement[], max = Infinity) {
  if (!els.length) return;
  const box = els[0].parentElement!.parentElement ?? document.body;
  let last = -1;
  const run = (force = false) => {
    if (!force && box.clientWidth === last) return;
    last = box.clientWidth;
    for (const el of els) {
      el.style.fontSize = '100px';
      const w = el.scrollWidth;
      const room = el.parentElement!.clientWidth;
      if (w) el.style.fontSize = `${Math.min(max, (100 * room) / w).toFixed(2)}px`;
    }
    ScrollTrigger.refresh();
  };
  run(true);
  void document.fonts.ready.then(() => run(true));
  new ResizeObserver(() => run()).observe(box);
}
