// Facts and words come from Tanishq's resume, LinkedIn, case-study doc and decks (see BRIEF.md).
export const profile = {
  name: 'Tanishq Sood',
  roles: ['Creative Director', 'Photographer', 'Content Strategist'],
  city: 'Chandigarh',
  coords: '30.73° N · 76.78° E',
  email: 'tanishqsood.pkl@gmail.com',
  instagram: { label: '@framesbytanishq', href: 'https://www.instagram.com/framesbytanishq' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tanishqsood22/' },
  line: 'I started as a photographer obsessed with light.',
  philosophy: [
    { k: 'Strategy first', v: 'Every brief starts with audience insight and a clear cultural tension.' },
    { k: 'Visual craft', v: 'Photography, art direction and editing are not afterthoughts. They are the strategy.' },
    { k: 'Performance led', v: 'Every piece of content is built with commercial intent, tested, then rebuilt.' },
  ],
};

export const numbers: { value: number; min?: number; suffix: string; label: string }[] = [
  { value: 25, suffix: '+', label: 'Campaigns and lookbooks directed' },
  { value: 70, min: 60, suffix: '%', label: 'Instagram engagement lift in six months' },
  { value: 30, suffix: '+', label: 'Freelance clients since 2020' },
  { value: 5, suffix: '+', label: 'Years behind the camera' },
];

export const timeline = [
  { when: '2020', role: 'Freelance photographer', where: 'Fashion, portrait, conceptual', ev: '-4' },
  { when: 'Oct 2023', role: 'Jr. Photographer', where: 'High Heads Pvt. Ltd.', ev: '-3' },
  { when: 'Apr 2024', role: 'Sr. Photographer', where: 'High Heads Pvt. Ltd.', ev: '-2' },
  { when: 'Dec 2024', role: 'Creative Head', where: 'Addicted Bespoken & Saleberate', ev: '-1' },
  { when: 'Apr 2026', role: 'Creative Director', where: 'Webvory · The Dress Outlet & KOS Couture', ev: '0' },
];

export type Light = { x: number; y: number; angle: number; spread: number; reach: number; kind: 'soft' | 'spot' | 'rim' | 'fill' | 'cam' };
export const disciplines: { id: string; name: string; items: string; lights: Light[]; image: string }[] = [
  {
    id: 'photography', name: 'Photography', items: 'Fashion · Product · Interiors · Events · Portrait',
    image: 'photos/8-2.jpg',
    lights: [
      { x: 18, y: 26, angle: 32, spread: 34, reach: 62, kind: 'soft' },
      { x: 84, y: 22, angle: 148, spread: 14, reach: 58, kind: 'rim' },
      { x: 50, y: 92, angle: -90, spread: 10, reach: 30, kind: 'cam' },
    ],
  },
  {
    id: 'direction', name: 'Creative Direction', items: 'Campaigns · Lookbooks · Set design · Briefs',
    image: 'photos/5-1.jpg',
    lights: [
      { x: 12, y: 50, angle: 0, spread: 22, reach: 70, kind: 'spot' },
      { x: 88, y: 50, angle: 180, spread: 22, reach: 70, kind: 'spot' },
      { x: 50, y: 8, angle: 90, spread: 40, reach: 50, kind: 'soft' },
      { x: 50, y: 92, angle: -90, spread: 10, reach: 30, kind: 'cam' },
    ],
  },
  {
    id: 'strategy', name: 'Content Strategy', items: 'Hook banks · Funnels · A/B testing · Calendars',
    image: 'photos/20221207-145532.jpg',
    lights: [
      { x: 50, y: 6, angle: 90, spread: 52, reach: 34, kind: 'fill' },
      { x: 50, y: 6, angle: 90, spread: 26, reach: 60, kind: 'soft' },
      { x: 50, y: 6, angle: 90, spread: 8, reach: 86, kind: 'spot' },
    ],
  },
  {
    id: 'film', name: 'Film & Reels', items: 'Shoot · Edit · Subtitles · Motion-first storytelling',
    image: 'pdf/p17-04.jpg',
    lights: [
      { x: 20, y: 30, angle: 30, spread: 30, reach: 60, kind: 'soft' },
      { x: 20, y: 86, angle: -20, spread: 10, reach: 64, kind: 'cam' },
      { x: 80, y: 86, angle: -160, spread: 10, reach: 64, kind: 'cam' },
    ],
  },
  {
    id: 'ai', name: 'AI Art Direction', items: 'Model systems · Campaign worlds · Ad formats',
    image: 'ai/model-sheet.jpg',
    lights: [
      { x: 50, y: 50, angle: 0, spread: 360, reach: 26, kind: 'fill' },
      { x: 14, y: 14, angle: 45, spread: 18, reach: 54, kind: 'spot' },
      { x: 86, y: 86, angle: -135, spread: 18, reach: 54, kind: 'spot' },
    ],
  },
  {
    id: 'design', name: 'Brand & Social Design', items: 'Identities · Carousels · Stories · Ad statics',
    image: 'design/brand-kit.jpg',
    lights: [
      { x: 10, y: 10, angle: 45, spread: 30, reach: 60, kind: 'soft' },
      { x: 90, y: 10, angle: 135, spread: 30, reach: 60, kind: 'soft' },
      { x: 50, y: 50, angle: 90, spread: 12, reach: 20, kind: 'cam' },
    ],
  },
];

export const brands = [
  'Addicted Bespoken', 'Saleberate', 'Re-Made2Love', 'KOS Couture', 'The Dress Outlet',
  'Webvory', 'Jameson Connects', 'Dream Home Constructions', 'MyFrank',
];

export const recognition = [
  { what: 'Boot Space', note: 'Short film screened at Cannes. Assisted on set.' },
  { what: 'Editorial features', note: 'Christ University · Enactus GGDSD · Chandigarh University, 2022–23' },
  { what: 'Music & labels', note: 'Visual work with 5+ independent artists and fashion labels' },
  { what: 'B.Sc. Animation, VFX & Gaming', note: 'Chandigarh University, 2020–23 · CGPA 8.75' },
];
