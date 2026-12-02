// node scripts/check-contrast.ts
// Every hero frame has to keep its text readable on its own ground. Exits 1 when a pair drops below its floor.
import { frames, frameTheme } from '../src/data/home.ts';
import { contrast, theme } from '../src/lib/colour.ts';

let bad = 0;
const row = (name: string, what: string, colour: string, ground: string, floor: number) => {
  const c = contrast(colour, ground);
  if (c < floor) bad++;
  console.log(`${c < floor ? 'FAIL' : 'ok  '} ${name.padEnd(12)} ${what.padEnd(7)} ${colour} on ${ground}  ${c.toFixed(2)} (min ${floor})`);
};

for (const f of frames) {
  const t = frameTheme(f);
  row(f.label, 'ink', t.ink, t.ground, 4.5);
  row(f.label, 'muted', t.muted, t.ground, 4.5);
  row(f.label, 'accent', t.accent, t.ground, 3);
  // a visitor can make any swatch the ground: the computed ink and muted have to hold there too
  for (const chip of f.chips) {
    const p = theme(chip);
    row(f.label, 'pick', p.ink, chip, 4.5);
    row(f.label, 'pick-m', p.muted, chip, 4.5);
  }
}
console.log(bad ? `${bad} pair(s) below the floor` : 'all pairs hold');
process.exit(bad ? 1 : 0);
