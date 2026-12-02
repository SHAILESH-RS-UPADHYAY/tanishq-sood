// Colour maths shared by the build, the browser and scripts/check-contrast.ts.
export type RGB = [number, number, number];
export type Theme = { ground: string; ink: string; accent: string; muted: string };

export const rgb = (hex: string): RGB => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
export const hex = (c: number[]) =>
  '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
export const mix = (a: string, b: string, t: number) => {
  const x = rgb(a), y = rgb(b);
  return hex(x.map((v, i) => v + (y[i] - v) * t));
};

const linear = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
export const luminance = (h: string) => {
  const [r, g, b] = rgb(h);
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
};
/** WCAG contrast ratio, 1 to 21. */
export const contrast = (a: string, b: string) => {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

/** Readable ink for any ground: black or white carrying some of the ground's hue, 7:1 when the ground allows it. */
export function inkFor(ground: string): string {
  const pole = luminance(ground) > 0.179 ? '#000000' : '#FFFFFF';
  const want = Math.min(7, contrast(pole, ground));
  for (const t of [0.88, 0.93, 0.97]) {
    const c = mix(ground, pole, t);
    if (contrast(c, ground) >= want) return c;
  }
  return pole;
}

/** Ink dimmed towards the ground as far as 4.5:1 allows. */
export function mutedFor(ink: string, ground: string): string {
  for (const t of [0.34, 0.26, 0.18, 0.1]) {
    const c = mix(ink, ground, t);
    if (contrast(c, ground) >= 4.6) return c;
  }
  return ink;
}

export function theme(ground: string, ink = inkFor(ground), accent = ink): Theme {
  return { ground, ink, accent, muted: mutedFor(ink, ground) };
}
