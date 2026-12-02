// Content for the Swatch home page. Every colour is sampled from the photograph it sits next to (see DESIGN.md).
import { theme, type Theme } from '../lib/colour.ts';

export type Frame = {
  src: string; // under src/assets/img
  mask: string; // alpha matte in public/mask: 1 on the backdrop, 0 on the subject
  alt: string;
  label: string; // clip name on the timeline
  chips: [string, string, string, string, string]; // chips[0] is the page ground for this frame
  ink: string;
  accent: string;
  twin: string; // colour of the name where it runs inside the photograph
  ghost: string; // hairline that traces the name across the subject
  shift: number; // frame offset in frame widths, so the subject stands in the gap of the name
  zoom: number; // crop inside the frame, scaled about (ox, oy)
  ox: number;
  oy: number;
};

// Listed in playing order. The file numbers are only ids.
export const frames: Frame[] = [
  {
    src: 'hero/f1.jpg', mask: '/mask/f1.webp', label: 'Teal gown',
    alt: 'Woman in a teal and black Victorian ball gown, the skirt swung out wide, against a peach backdrop',
    chips: ['#E8BF9A', '#B28E6C', '#3D717A', '#264A53', '#121212'],
    ink: '#264A53', accent: '#121212', twin: '#264A53', ghost: '#E8BF9A', shift: 0, zoom: 1, ox: 0.5, oy: 0.5,
  },
  {
    src: 'hero/f2.jpg', mask: '/mask/f2.webp', label: 'Blue window',
    alt: 'Silhouette of a man sitting on a window sill against a wall lit blue',
    chips: ['#174860', '#2A6684', '#5994B6', '#99C3DC', '#02040E'],
    ink: '#BEDBEF', accent: '#99C3DC', twin: '#BEDBEF', ghost: '#99C3DC', shift: 0.08, zoom: 1.2, ox: 0.1, oy: 1,
  },
  {
    src: 'hero/f5.jpg', mask: '/mask/f5.webp', label: 'Black gown',
    alt: 'Back view of a woman in a black satin ball gown with ruffled sleeves, arms held out, against an amber backdrop',
    chips: ['#DAA469', '#F8C286', '#835E3F', '#43211E', '#151311'],
    ink: '#151311', accent: '#43211E', twin: '#151311', ghost: '#DAA469', shift: 0, zoom: 1, ox: 0.5, oy: 0.5,
  },
  {
    src: 'hero/f4.jpg', mask: '/mask/f4.webp', label: 'Red dress',
    alt: 'Woman in a red wrap dress and fringed boots, one hand raised to her head, on a set of cream drapes and a potted plant',
    chips: ['#7B1A12', '#C52E27', '#F6554C', '#D1A98A', '#251D16'],
    ink: '#ECD9C5', accent: '#F6554C', twin: '#7B1A12', ghost: '#ECD9C5', shift: 0.1, zoom: 1.2, ox: 0.5, oy: 0.05,
  },
  {
    src: 'hero/f3.jpg', mask: '/mask/f3.webp', label: 'Trench coat',
    alt: 'Woman in a long black dress and a cream trench coat caught mid-turn in a grey studio',
    chips: ['#D6CCB8', '#A8A089', '#815B4A', '#2E2D29', '#0D0E10'],
    ink: '#0D0E10', accent: '#815B4A', twin: '#D6CCB8', ghost: '#2E2D29', shift: 0, zoom: 1.25, ox: 0.5, oy: 0.45,
  },
];

export const frameTheme = (f: Frame): Theme => theme(f.chips[0], f.ink, f.accent);

// Covers for the swatch book on the home page. Hat photographs stay off the home page (the user asked for them out
// of the hero), so these projects show another photograph from the same case. zoom/oy crop inside the card.
export const covers: Record<string, { src: string; alt: string; zoom?: number; oy?: number }> = {
  'addicted-bespoken': { src: 'pdf/p16-04.jpg', alt: 'Navy oxford shoes embroidered with red flowers resting on a wooden box' },
  'the-1930s-massacre': { src: 'pdf/p14-03.jpg', alt: 'Tailcoat, pinstripe trousers and a cane, caught mid-stride', zoom: 1.45, oy: 1 },
  'portraits-fashion': { src: 'photos/dsc00562.jpg', alt: 'Over-the-shoulder portrait on a park path at golden hour' },
};

// Photographs that fill the discipline words on the home page (no hats, see covers above).
export const disciplineFills: Record<string, string> = {
  photography: 'pdf/p09-03.jpg',
  direction: 'pdf/p11-01.jpg',
  strategy: 'photos/20221207-145532.jpg',
  film: 'photos/20230408-210053.jpg',
  ai: 'ai/twilight-rooftop-editorial.jpg',
  design: 'design/brand-kit.jpg',
};

// The case page each brand appears in. The proof list marks the brand with that card's colour and links to it.
export const brandCase: Record<string, string> = {
  'Addicted Bespoken': 'addicted-bespoken',
  'Saleberate': 'saleberate',
  'Re-Made2Love': 're-made2love',
  'KOS Couture': 'ai-art-direction',
  'The Dress Outlet': 'ai-art-direction',
  'Webvory': 'ai-art-direction',
  'Jameson Connects': 'live',
  'Dream Home Constructions': 'interiors',
  'MyFrank': 'brand-social',
};
