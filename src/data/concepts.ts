// Design options shown to Tanishq. Each concept is a full-motion homepage on the same content.
export type Concept = {
  slug: string;
  href: string;
  name: string;
  line: string;
  motion: string;
  palette: string[];
  fonts: string;
  cover: string;
};

export const concepts: Concept[] = [
  {
    slug: 'swatch', href: '/', name: 'Swatch',
    line: 'Every photograph gives the page its colours, and the page plays like an edit. The name runs behind the subject of each frame.',
    motion: 'Colour-bar opening with timecode, type set behind the subject, click a photo to recolour the page, a five-clip timeline',
    palette: ['#E8BF9A', '#174860', '#DAA469', '#7B1A12'], fonts: 'Archivo · Bodoni Moda · Martian Mono',
    cover: 'hero/f1.jpg',
  },
  {
    slug: 'exposure', href: '/concepts/exposure', name: 'Exposure',
    line: 'The site is a darkroom and a camera. Nothing fades in: it is exposed, focused, developed or lit.',
    motion: 'Text living in the light, focus-ring filter, shutter transitions',
    palette: ['#0b0a09', '#efe8dc', '#e3393b', '#f2b66d'], fonts: 'Archivo · Bodoni Moda · Martian Mono',
    cover: 'photos/img-20240423-wa0003-3.jpg',
  },
  {
    slug: 'lookbook', href: '/concepts/lookbook', name: 'Lookbook',
    line: 'A fashion magazine with Tanishq on the masthead. The cover tilts in your hands, then the issue opens page by page.',
    motion: 'Press-printed masthead, glossy cover glare, 3D page turns on scroll',
    palette: ['#f2ebdd', '#8e0f17', '#121010', '#c9b9a0'], fonts: 'Big Shoulders Display · Gloock',
    cover: 'photos/img-8967-1.jpg',
  },
  {
    slug: 'reel', href: '/concepts/reel', name: 'Reel',
    line: 'Hook-first, built like the reels Tanishq directs: vertical frames, burned-in captions, cuts on the beat.',
    motion: 'Whip-pan cuts with flash frames, karaoke captions, ambient light, an edit timeline scrubbed by scroll',
    palette: ['#0a0a0a', '#f5f3ee', '#ff4d1f', '#2a2a2a'], fonts: 'Bricolage Grotesque · Martian Mono',
    cover: 'photos/5-1.jpg',
  },
  {
    slug: 'spiral', href: '/concepts/spiral', name: 'Spiral',
    line: 'You stand inside a drum of photographs. Scroll or drag and the helix turns; only the frame in front is sharp.',
    motion: 'WebGL helix gallery, depth-of-field blur, warp-in intro, fly-to-frame',
    palette: ['#050505', '#f1efe9', '#f2b66d', '#1a1a1a'], fonts: 'Instrument Serif · Hanken Grotesk',
    cover: 'photos/dsc01055.jpg',
  },
  {
    slug: 'field-notes', href: '/concepts/field-notes', name: 'Field Notes',
    line: 'Swiss, loud and dated. A field journal of six years: the name breathes with your cursor, a timeline tape runs 2020 to 2026.',
    motion: 'Proximity-reactive variable type, stamped timeline tape, width-wave marquee',
    palette: ['#e4fb5c', '#0e0e0c', '#ffffff', '#b8cc3c'], fonts: 'Anybody · Martian Mono',
    cover: 'photos/20221207-145532.jpg',
  },
  {
    slug: 'atelier', href: '/concepts/atelier', name: 'Atelier',
    line: 'A tailoring house. A thread stitches the name, curtains part, the photograph moves like silk, work hangs on tags.',
    motion: 'Thread-drawn intro, silk ripple shader, swinging hang tags, stitch-trail cursor',
    palette: ['#2b0a0e', '#eadbc0', '#c9a45c', '#160d0b'], fonts: 'Italiana · Hanken Grotesk',
    cover: 'photos/2-3.jpg',
  },
];
