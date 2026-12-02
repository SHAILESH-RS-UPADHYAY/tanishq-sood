// The page colour for a photograph, picked at build time: k-means over a thumbnail, then the cluster that is
// both common and clear (saturated, not near black or white) wins. Same photograph, same colour, every build.
import path from 'node:path';
import sharp from 'sharp';
import { hex } from './colour.ts';

type C = [number, number, number];
const cache = new Map<string, string>();

export async function swatch(file: string): Promise<string> {
  if (cache.has(file)) return cache.get(file)!;
  const { data } = await sharp(path.join(process.cwd(), 'src/assets/img', file))
    .resize(48, 48, { fit: 'cover' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px: C[] = [];
  for (let i = 0; i < data.length; i += 3) px.push([data[i], data[i + 1], data[i + 2]]);

  const d2 = (a: C, b: C) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
  // seeds: the mean, then the sample farthest from every seed so far
  const cent: C[] = [[0, 1, 2].map((c) => px.reduce((t, p) => t + p[c], 0) / px.length) as C];
  while (cent.length < 6) cent.push(px.reduce((far, p) => (Math.min(...cent.map((c) => d2(p, c))) > Math.min(...cent.map((c) => d2(far, c))) ? p : far)));
  let share: number[] = [];
  for (let it = 0; it < 10; it++) {
    const sum = cent.map(() => [0, 0, 0, 0]);
    for (const p of px) {
      let k = 0;
      cent.forEach((c, j) => { if (d2(p, c) < d2(p, cent[k])) k = j; });
      sum[k][0] += p[0]; sum[k][1] += p[1]; sum[k][2] += p[2]; sum[k][3]++;
    }
    sum.forEach((s, j) => { if (s[3]) cent[j] = [s[0] / s[3], s[1] / s[3], s[2] / s[3]]; });
    share = sum.map((s) => s[3] / px.length);
  }

  const score = (c: C, w: number) => {
    const mx = Math.max(...c) / 255, mn = Math.min(...c) / 255, l = (mx + mn) / 2;
    const s = mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1));
    const tone = l < 0.12 || l > 0.86 || (l < 0.22 && s < 0.7) ? 0.15 : 1; // dark only when it is a deep clear colour
    return w ** 0.4 * (0.12 + s) ** 1.4 * tone;
  };
  let best = 0;
  cent.forEach((c, j) => { if (score(c, share[j]) > score(cent[best], share[best])) best = j; });
  const out = hex(cent[best]);
  cache.set(file, out);
  return out;
}
