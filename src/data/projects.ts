// Case studies. Copy is drawn from Tanishq's resume, LinkedIn projects and case-study doc.
export type Discipline = 'photography' | 'direction' | 'strategy' | 'film' | 'ai' | 'design';
export type Grade = 'noir' | 'olive' | 'daylight' | 'stage' | 'gilded' | 'warm' | 'film' | 'clean' | 'type' | 'documentary';
export type Shot = { src: string; alt: string };
export type Reel = { src: string; label: string; wide?: boolean };
export type Layout = 'feature' | 'pair' | 'strip' | 'grid' | 'stack' | 'reels' | 'carousel';
export type Chapter = { title: string; text?: string; layout: Layout; shots?: Shot[]; reels?: Reel[] };
export type Project = {
  slug: string;
  frame: string;
  title: string;
  kind: string;
  role: string;
  years: string;
  disciplines: Discipline[];
  grade: Grade;
  cover: Shot;
  summary: string;
  exposure: string;
  brief?: { label: string; text: string }[];
  quotes?: string[];
  hooks?: string[];
  numbers?: { value: string; label: string }[];
  chapters: Chapter[];
};

export const disciplineLabels: Record<Discipline, string> = {
  photography: 'Photography',
  direction: 'Direction',
  strategy: 'Strategy',
  film: 'Film',
  ai: 'AI',
  design: 'Design',
};

export const projects: Project[] = [
  {
    slug: 'addicted-bespoken',
    frame: '01',
    title: 'Addicted Bespoken',
    kind: 'Luxury menswear · Brand world, campaigns, launch',
    role: 'Creative Head & Lead Photographer',
    years: '2023 – 2025',
    disciplines: ['direction', 'photography', 'strategy', 'film'],
    grade: 'warm',
    cover: { src: 'photos/5-1.jpg', alt: 'Back view of a white bespoke suit hand painted with a black tree and bats, black hat, dark studio' },
    summary: 'A bold, high-conversion visual identity for a premium menswear brand, built at the same time as a performance content engine for paid social.',
    exposure: 'ISO 200 | f/4 | 1/160',
    brief: [
      { label: 'Objective', text: 'Build a bold, high-conversion visual identity for a premium menswear brand while building a performance content engine for paid social.' },
      { label: 'Approach', text: 'Narrative hooks on identity, aspiration and motion. Content structured for top, middle and bottom of funnel. Multiple angle-based ad versions tested on style, fit, persona and emotion.' },
      { label: 'Output', text: '25+ campaigns and lookbooks across a luxury country-western aesthetic, 60 to 70% engagement growth in six months, and a footwear line launched solo from concept to web page.' },
    ],
    hooks: [
      'This is why you’ve never seen this fit done right…',
      'If your style feels boring, watch this.',
      'POV: You want to stand out without trying too hard.',
      'The detail you didn’t notice until now.',
      'Make your wedding look as memorable as your love story.',
    ],
    numbers: [
      { value: '25+', label: 'Campaigns & lookbooks' },
      { value: '70%', label: 'Engagement growth' },
      { value: '1', label: 'Footwear line, launched solo' },
      { value: '4–6', label: 'Team led' },
    ],
    quotes: ['Every frame deliberate. Every reel calculated. Built a brand world from scratch.'],
    chapters: [
      {
        title: 'The brand world',
        text: 'Country-western tailoring shot like cinema: low-key light, hard shadows, hats, fringe and embroidery carrying the story.',
        layout: 'feature',
        shots: [
          { src: 'photos/2-3.jpg', alt: 'Model in a cream studded western suit and black hat mid-stride, low-key studio light' },
          { src: 'photos/8-2.jpg', alt: 'Model in an embellished cream jacket seated on a wooden stool holding an acoustic guitar' },
          { src: 'photos/img-8967-1.jpg', alt: 'Black blazer embroidered with white and yellow flowers, black hat, warm backdrop' },
          { src: 'photos/img-20240423-wa0003-3.jpg', alt: 'Black and white wide frame of a figure in a poncho and cowboy hat standing in an open field' },
          { src: 'photos/dsc03969.jpg', alt: 'Woven black poncho with white fringe and a white cowboy hat in an open field at dusk' },
          { src: 'photos/dsc03988.jpg', alt: 'Close crop of a poncho, layered necklaces and a hat brim hiding the eyes' },
          { src: 'pdf/p04-06.jpg', alt: 'Detail of a grey check suit sleeve and wristwatch' },
          { src: 'pdf/p14-01.jpg', alt: 'Brown three-piece suit with a black umbrella, grey studio' },
        ],
      },
      {
        title: 'Footwear launch',
        text: 'Led end to end: concept, design, vendor management, production, shoot, listing, ads and the website page. More than shoes, an identity that blends timeless elegance with modern confidence.',
        layout: 'pair',
        shots: [
          { src: 'pdf/p08-04.jpg', alt: 'Black and white overhead of hands sketching shoe designs on paper' },
          { src: 'pdf/p16-05.jpg', alt: 'Black cowboy boots embroidered with red roses and skeletons on white' },
          { src: 'pdf/p16-04.jpg', alt: 'Navy oxford shoes embroidered with red flowers resting on a wooden box' },
          { src: 'pdf/p16-03.jpg', alt: 'Pair of embroidered navy oxfords on a wooden box against white' },
        ],
      },
      {
        title: 'Accessories',
        text: 'Visual direction and photography for belts, bow ties and western neckwear.',
        layout: 'grid',
        shots: [
          { src: 'pdf/p12-03.jpg', alt: 'Three hand-tooled leather belts with engraved silver buckles on black' },
          { src: 'pdf/p12-01.jpg', alt: 'Bat-shaped black bow tie studded with crystals on champagne satin' },
          { src: 'pdf/p12-04.jpg', alt: 'Green tooled leather belt coiled on a dark wooden stump' },
          { src: 'pdf/p12-02.jpg', alt: 'Black western bow tie embroidered with blue butterflies and flowers' },
        ],
      },
      {
        title: 'Behind the craft',
        text: 'Reels built for motion first: the scissors, the chalk, the steam, the set. Hook in the first second, payoff at the end.',
        layout: 'reels',
        reels: [
          { src: 'shoot-set-design', label: 'Shoot + set design · Halloween capsule' },
          { src: 'bts-stitches-speak', label: 'Shh… let the stitches speak' },
          { src: 'bts-before-compliments', label: 'Before the compliments, there’s craft' },
          { src: 'ai-vision-to-masterpiece', label: 'Vision → digital sketch → masterpiece' },
        ],
      },
    ],
  },
  {
    slug: 'the-1930s-massacre',
    frame: '02',
    title: 'The 1930’s Massacre',
    kind: 'Vintage menswear collection · Campaign film & stills',
    role: 'Concept, Creative Direction, Photography & Video',
    years: 'Aug – Sep 2024',
    disciplines: ['photography', 'direction', 'film'],
    grade: 'noir',
    cover: { src: 'pdf/p10-03.jpg', alt: 'Black and white portrait of a man in a fedora and dark suit exhaling smoke' },
    summary: 'A vintage menswear collection inspired by the power, rebellion and timeless style of the 1930s, shot as a cinematic world.',
    exposure: 'ISO 400 | f/2 | 1/60',
    brief: [
      { label: 'The idea', text: 'Capture the raw intensity and elegance of vintage gangster culture and blend it with modern luxury fashion storytelling.' },
      { label: 'The craft', text: 'Moodboards, shot compositions, low-key lighting, styling direction and period-inspired posing. Every detail built toward one immersive narrative.' },
      { label: 'The result', text: 'Strong emotion, character-driven frames and a dark vintage aesthetic that gave the collection its identity.' },
    ],
    quotes: ['A project that pushed storytelling, fashion and visuals into one powerful experience.'],
    chapters: [
      {
        title: 'Characters, not models',
        layout: 'strip',
        shots: [
          { src: 'pdf/p17-04.jpg', alt: 'Profile of a man in a tailcoat and bowler hat against a grey backdrop' },
          { src: 'pdf/p17-03.jpg', alt: 'Man in a three-piece suit seated on a stool, smoke curling from a cigar' },
          { src: 'pdf/p07-02.jpg', alt: 'Double-breasted black suit, fedora and folded umbrella in hand' },
          { src: 'pdf/p14-03.jpg', alt: 'Man in a tailcoat leaning on a cane mid-stride' },
        ],
      },
      {
        title: 'Low key, high tension',
        text: 'Hard light from one side, deep shadow on the other. The era’s mood and masculinity carried by posture and smoke.',
        layout: 'feature',
        shots: [
          { src: 'pdf/p08-02.jpg', alt: 'Black and white portrait of a man in a fedora holding a cigar close to his face' },
          { src: 'pdf/p04-02.jpg', alt: 'Man in a dark suit and fedora in deep shadow, black and white' },
          { src: 'pdf/p07-03.jpg', alt: 'Man in black suit and hat seated on a wooden stool, grey studio' },
          { src: 'pdf/p11-02.jpg', alt: 'Man in pinstripe trousers and fedora seated, gloved hands crossed' },
        ],
      },
      {
        title: 'The film',
        layout: 'reels',
        reels: [
          { src: '1930s-step-back', label: 'Step back in time · collection film' },
          { src: '1930s-fierce-allure', label: 'The fierce allure of the past' },
        ],
      },
    ],
  },
  {
    slug: 're-made2love',
    frame: '03',
    title: 'Re-Made2Love',
    kind: 'Conscious luxury bags · Brand & Kickstarter',
    role: 'One-person creative team',
    years: '2025 – now',
    disciplines: ['direction', 'strategy', 'design', 'photography'],
    grade: 'olive',
    cover: { src: 'design/11-april-story.jpg', alt: 'Story layout for an olive green camera bag photographed on rocks and moss, with a gold leaf logo' },
    summary: 'A brand with zero history, zero following and zero budget, made to feel like it belongs next to established luxury labels.',
    exposure: 'ISO 100 | f/5.6 | 1/250',
    brief: [
      { label: 'Challenge', text: 'Zero history, zero following, zero budget, and a launch on Kickstarter.' },
      { label: 'Visual restraint', text: 'Every image stripped back. All craft, no clutter. Leather textures and natural light.' },
      { label: 'Story first', text: 'Instagram built around the brand’s values and origin, not the product alone. Kickstarter creative built to turn strangers into backers with trust, proof and aspiration in every frame.' },
    ],
    quotes: ['3 artisans. 14 days.', 'Conscious doesn’t mean boring.', 'Not a bag. A belief.'],
    chapters: [
      {
        title: 'The Instagram identity',
        text: 'Olive, cream and gold. Arched frames, quiet type and the bag always in natural light.',
        layout: 'stack',
        shots: [
          { src: 'design/28-march-story.jpg', alt: 'Story layout: olive camera bag held against a cream knit, with a thin serif headline' },
          { src: 'design/30-march-story.jpg', alt: 'This or That story with two arched photo frames of the olive bag' },
          { src: 'design/13-april-story.jpg', alt: 'Notebook-style story with binder clips framing a woman walking with the bag at golden hour' },
          { src: 'design/11-april-story.jpg', alt: 'Camera bag story with product shots on moss, swatches and a gold leaf logo' },
        ],
      },
      {
        title: 'Kickstarter',
        text: 'Hero campaign video, product photography, launch visuals and every supporting asset, produced alone alongside the CEO.',
        layout: 'pair',
        shots: [
          { src: 'pdf/p19-03.jpg', alt: 'Kickstarter page header reading Conscious Luxury Redefined with green bags' },
        ],
        reels: [{ src: 're-camera-bag', label: 'What’s in my bag · launch reel' }],
      },
    ],
  },
  {
    slug: 'ai-art-direction',
    frame: '04',
    title: 'AI Art Direction',
    kind: 'The Dress Outlet & KOS Couture · Campaign worlds',
    role: 'Creative Director, Webvory',
    years: '2026',
    disciplines: ['ai', 'direction', 'film'],
    grade: 'gilded',
    cover: { src: 'ai/vintage-red-velvet.jpg', alt: 'AI-generated campaign image of a woman in a beaded black gown on red velvet' },
    summary: 'Generated, directed and retouched. A team of five across photography, AI generation and content, run like a shoot: casting, light, wardrobe and continuity.',
    exposure: 'ISO 800 | f/1.8 | 1/50',
    brief: [
      { label: 'Honest label', text: 'Everything on this page is AI-generated under direction. The craft is in the brief, the casting, the light logic and the edit.' },
      { label: 'The system', text: 'A consistent model sheet carried across campaigns so the same face can wear prom, bridal and eveningwear without drifting.' },
      { label: 'The output', text: 'Campaign stills, banners for desktop and mobile, and short fashion films for paid social.' },
    ],
    chapters: [
      {
        title: 'Casting a model that doesn’t exist',
        text: 'One model sheet, then the same face across settings, lenses and moods.',
        layout: 'pair',
        shots: [
          { src: 'ai/model-sheet.jpg', alt: 'AI model sheet with one woman shown in several angles and full-length poses' },
          { src: 'ai/model-14.jpg', alt: 'The same AI model in a black suit holding an olive bag, warm studio' },
          { src: 'ai/model-13.jpg', alt: 'The same AI model holding an olive bag at the waist, jeans and blazer' },
          { src: 'ai/fish-eye-model.jpg', alt: 'Fish-eye close portrait of the AI model looking up at the lens' },
        ],
      },
      {
        title: 'Campaign worlds',
        text: 'London phone boxes, Paris at golden hour, rooftops above New York, velvet lounges. Each world gets its own light.',
        layout: 'grid',
        shots: [
          { src: 'ai/london-telephone-box.jpg', alt: 'AI campaign image of a woman in a black gown inside a red London telephone box' },
          { src: 'ai/parisian-couture.jpg', alt: 'AI campaign image of a pink tulle gown on a Paris street at golden hour' },
          { src: 'ai/crimson-gown-arches.jpg', alt: 'AI campaign image of a crimson ruffled gown under sunlit arches' },
          { src: 'ai/twilight-rooftop-editorial.jpg', alt: 'AI campaign image of a black and white gown on a rooftop at twilight' },
          { src: 'ai/velvet-lounge-duo.jpg', alt: 'AI campaign image of two women in sequined dresses on a velvet sofa' },
          { src: 'ai/golden-hour-garden-couture.jpg', alt: 'AI campaign image of four women in pastel gowns in a garden at golden hour' },
        ],
      },
      {
        title: 'Formats',
        layout: 'stack',
        shots: [
          { src: 'ai/rooftop-above-new-york.jpg', alt: 'Wide AI banner of a gown on a New York rooftop at night' },
          { src: 'ai/vintage-telephone.jpg', alt: 'Wide AI banner of a woman in a red gown on a vintage telephone' },
          { src: 'ai/hoco-banner.jpg', alt: 'Homecoming 2026 banner with a sequined dress and serif lettering' },
          { src: 'ai/formal-dress-banner.jpg', alt: 'Formal dresses banner with a woman in a rust gown in a desert canyon' },
        ],
      },
      {
        title: 'Fashion films',
        layout: 'reels',
        reels: [
          { src: 'ai-paris-ad', label: 'Paris · tiered gown film' },
          { src: 'ai-terani', label: 'Staircase · eveningwear film', wide: true },
        ],
      },
    ],
  },
  {
    slug: 'saleberate',
    frame: '05',
    title: 'Saleberate',
    kind: 'Premium home décor · E-commerce & content',
    role: 'Creative Lead & Photographer',
    years: '2023 – 2025',
    disciplines: ['photography', 'strategy'],
    grade: 'daylight',
    cover: { src: 'pdf/p13-02.jpg', alt: 'Hands slicing red cabbage on an end-grain wooden chopping board with vegetables' },
    summary: 'Increase conversion and lift brand perception across e-commerce and social, positioning Saleberate as a premium home décor destination.',
    exposure: 'ISO 100 | f/8 | 1/200',
    brief: [
      { label: 'Delivered', text: 'High-clarity product photography for the catalogue and every listing, and lifestyle campaigns that place products in aspirational homes.' },
      { label: 'System', text: 'One identity across social, web, print and e-commerce. Each shoot produced social, e-comm and catalogue assets at once.' },
      { label: 'Performance', text: 'Multiple product-angle variants for A/B testing, and solution-led creatives focused on simplicity and practicality.' },
    ],
    chapters: [
      {
        title: 'On the board',
        layout: 'pair',
        shots: [
          { src: 'pdf/p13-01.jpg', alt: 'Chopping board styled with red cabbage, cucumber and cheese on speckled stone' },
          { src: 'pdf/p08-08.jpg', alt: 'Overhead of pizza slices served on small wooden boards' },
        ],
      },
      {
        title: 'On the site',
        text: 'Hero images, product shots and lifestyle visuals for a clean, trustworthy storefront.',
        layout: 'stack',
        shots: [
          { src: 'pdf/p18-04.jpg', alt: 'Saleberate website grid of chopping board product cards' },
          { src: 'pdf/p18-03.jpg', alt: 'Saleberate website section of wall hanging products' },
        ],
      },
    ],
  },
  {
    slug: 'live',
    frame: '06',
    title: 'Live',
    kind: 'Concerts & events · Jameson Connects, BHARG, Czetan',
    role: 'Photographer',
    years: '2023 – 2024',
    disciplines: ['photography'],
    grade: 'stage',
    cover: { src: 'photos/20240921-212116-1.jpg', alt: 'Rapper performing under purple smoke and stage lights, crowd holding up phones' },
    summary: 'Stage light changes every half second. The job is to be ready for the one frame where everything lines up.',
    exposure: 'ISO 3200 | f/1.8 | 1/250',
    chapters: [
      {
        title: 'Front of house',
        layout: 'feature',
        shots: [
          { src: 'photos/20240921-194922.jpg', alt: 'Band on stage under teal light with a red hand-lettered BHARG title' },
          { src: 'photos/20240921-212022.jpg', alt: 'Performer silhouetted in smoke and teal light above a crowd' },
          { src: 'photos/20230408-210053.jpg', alt: 'Crowd under red and purple beams at a Czetan show' },
          { src: 'pdf/p15-03.jpg', alt: 'Rapper with a microphone surrounded by fans filming on phones' },
          { src: 'pdf/p02-04.jpg', alt: 'Black and white crowd with raised hands before a bright stage screen' },
          { src: 'pdf/p15-04.jpg', alt: 'Black and white wide frame of performers against a white screen' },
        ],
      },
    ],
  },
  {
    slug: 'interiors',
    frame: '07',
    title: 'Interiors',
    kind: 'Dream Home Constructions · Airbnb & short-stay listings',
    role: 'Interior & Property Photographer',
    years: '2020 – now',
    disciplines: ['photography'],
    grade: 'warm',
    cover: { src: 'interiors/int-p01-01.jpg', alt: 'Modern two-storey house with timber cladding and glass balconies at dusk' },
    summary: 'Composition, lighting and editing that make a space feel lived in and bookable. Platform-ready images for property owners and interior brands.',
    exposure: 'ISO 100 | f/11 | 1/8',
    chapters: [
      {
        title: 'Spaces',
        layout: 'feature',
        shots: [
          { src: 'interiors/int-p02-02.jpg', alt: 'Double-height living room with a floating staircase and warm wood' },
          { src: 'interiors/int-p02-01.jpg', alt: 'Looking up a stairwell with linear lights and a crystal pendant' },
          { src: 'interiors/int-p07-01.jpg', alt: 'Dining room with a marble table, quilted chairs and a sculptural ceiling light' },
          { src: 'interiors/int-p03-02.jpg', alt: 'Bedroom with a floating bed, cove lighting and a geometric rug' },
          { src: 'interiors/int-p05-03.jpg', alt: 'Candlelit dining table set for dinner with pampas grass' },
          { src: 'interiors/int-p06-02.jpg', alt: 'Garden lounge with wicker armchairs on a lawn' },
        ],
      },
      {
        title: 'Details',
        layout: 'grid',
        shots: [
          { src: 'interiors/int-p04-03.jpg', alt: 'Corner with a white side table, vase of dried grass and walnut panels' },
          { src: 'interiors/int-p01-02.jpg', alt: 'Entrance with a tall timber door, stone cladding and potted plants' },
          { src: 'interiors/int-p04-01.jpg', alt: 'Kitchen island with wooden stools under pendant lights' },
          { src: 'interiors/int-p03-03.jpg', alt: 'Bedroom with a green tufted headboard and white panelled wall' },
          { src: 'interiors/int-p04-02.jpg', alt: 'Kids room shelf shaped like a cloud with plush toys' },
          { src: 'pdf/p01-02.jpg', alt: 'Banquet hall under a crystal chandelier' },
        ],
      },
    ],
  },
  {
    slug: 'portraits-fashion',
    frame: '08',
    title: 'Portraits & Fashion',
    kind: 'Editorial, studio and street fashion',
    role: 'Photographer & Retoucher',
    years: '2020 – now',
    disciplines: ['photography'],
    grade: 'film',
    cover: { src: 'photos/img-4692-1.jpg', alt: 'Woman in a long black dress and cream trench coat caught mid-turn in a grey studio' },
    summary: 'Work with 30+ clients across fashion, conceptual, food and portrait. Recognised in local fashion communities for cinematic lighting and bold framing.',
    exposure: 'ISO 160 | f/2.8 | 1/200',
    chapters: [
      {
        title: 'Studio',
        layout: 'feature',
        shots: [
          { src: 'photos/6.jpg', alt: 'Crop of a teal satin and black lace off-shoulder gown with a pearl necklace' },
          { src: 'pdf/p05-03.jpg', alt: 'Woman in a teal Victorian ball gown twirling against a peach backdrop' },
          { src: 'pdf/p09-03.jpg', alt: 'Golden fabric thrown around a dress form, frozen mid-air' },
          { src: 'photos/dsc06109.jpg', alt: 'Studio portrait of a woman in a black top and grey pencil skirt' },
          { src: 'pdf/p11-01.jpg', alt: 'Woman in a dark green Victorian gown holding a black lace umbrella' },
          { src: 'photos/img-20240612-wa0113-1.jpg', alt: 'Crop of a burgundy satin off-shoulder corset top and denim' },
        ],
      },
      {
        title: 'Natural light',
        layout: 'strip',
        shots: [
          { src: 'photos/dsc00523-2.jpg', alt: 'Woman in a denim jacket leaning on a red brick wall under autumn leaves' },
          { src: 'photos/dsc00562.jpg', alt: 'Over-the-shoulder portrait on a park path at golden hour' },
          { src: 'photos/img-4133.jpg', alt: 'Cream fringed shawl and silver tribal necklace in warm window light' },
          { src: 'pdf/p14-02.jpg', alt: 'Woman in a white dress seated on a jute rug, chin resting on her hand' },
        ],
      },
      {
        title: 'After hours',
        text: 'A convenience store at night as a fashion set: fridge light as the key, snack packets as colour.',
        layout: 'pair',
        shots: [
          { src: 'photos/dsc01108-6.jpg', alt: 'Woman in a graphic tee browsing a glowing drinks fridge at night' },
          { src: 'photos/dsc01108-1.jpg', alt: 'Profile of a woman beside a strip of colourful snack packets' },
          { src: 'photos/dsc01108-7.jpg', alt: 'Close view of cans and bottles on a lit fridge shelf' },
          { src: 'pdf/p11-03.jpg', alt: 'Woman tossing a hat into the air in jeans and western boots' },
        ],
      },
    ],
  },
  {
    slug: 'brand-social',
    frame: '09',
    title: 'Brand & Social',
    kind: 'Identity, carousels and stories',
    role: 'Designer & Copywriter',
    years: '2024 – 2026',
    disciplines: ['design', 'strategy'],
    grade: 'clean',
    cover: { src: 'design/brand-kit.jpg', alt: 'MAVEN logo kit in gold on black with marks, typography and colour palette' },
    summary: 'Identity systems and social formats where the copy does as much work as the layout.',
    exposure: 'ISO 100 | f/8 | 1/125',
    chapters: [
      {
        title: 'MAVEN · Built different.',
        text: 'A logo kit for a luxury label: primary, secondary and stamp marks, Cinzel with Montserrat, gold on jet black. Minimal. Premium. Unapologetically different.',
        layout: 'feature',
        shots: [{ src: 'design/brand-kit.jpg', alt: 'MAVEN logo kit showing primary logo, submark, badge, favicon, typography and palette' }],
      },
      {
        title: 'MyFrank · One missing review',
        text: 'An eleven-slide carousel that turns an invisible problem into a number: one missing review a day is 365 missed opportunities a year.',
        layout: 'carousel',
        shots: [
          { src: 'myfrank/01-365-missed-opportunities.jpg', alt: 'Carousel slide: One missing review times 365 equals 365 missed opportunities' },
          { src: 'myfrank/02-365-opportunities.jpg', alt: 'Carousel slide: But it happens more often than you think' },
          { src: 'myfrank/03-good-service-clearly-felt.jpg', alt: 'Carousel slide: Good service isn’t always visible service' },
          { src: 'myfrank/04-great-service-real-life.jpg', alt: 'Carousel slide: Great service happens in real life' },
          { src: 'myfrank/05-great-service-rarely-seen.jpg', alt: 'Carousel slide: People outside can’t see every moment happening inside' },
          { src: 'myfrank/06-happy-customers-few-reviews.jpg', alt: 'Carousel slide: Good service doesn’t automatically become a review' },
          { src: 'myfrank/09-one-missing-review.jpg', alt: 'Carousel slide: One missing review feels small' },
          { src: 'myfrank/10-reviews-new-customers.jpg', alt: 'Carousel slide: Those reviews could have brought you new customers' },
          { src: 'myfrank/07-from-service-to-growth.jpg', alt: 'Carousel slide: Turn great service into real growth' },
          { src: 'myfrank/08-visible-confidence.jpg', alt: 'Carousel slide: Great service builds the experience, visible service builds confidence' },
          { src: 'myfrank/11-visible-service.jpg', alt: 'Carousel slide: Great service builds the experience' },
        ],
      },
      {
        title: 'Stories',
        layout: 'pair',
        shots: [
          { src: 'design/1.jpg', alt: 'Story layout for a dusty blue corset gown with four photos and typewriter type' },
          { src: 'design/2.jpg', alt: 'Moodboard story in beige tones titled Fashion is my profession' },
        ],
      },
    ],
  },
  {
    slug: 'strategy',
    frame: '10',
    title: 'Strategy Spec',
    kind: 'Zomato & Nike India · Learning and spec work',
    role: 'Creative Strategist',
    years: '2025',
    disciplines: ['strategy'],
    grade: 'type',
    cover: { src: 'photos/20220626-134022.jpg', alt: 'View from the back seat of an auto rickshaw over the driver’s shoulder' },
    summary: 'Two spec campaigns that start from a human insight, not a product feature. Labelled honestly: these are not client work.',
    exposure: 'ISO 400 | f/4 | 1/500',
    brief: [
      { label: 'Zomato · The 9PM Conversation', text: 'People don’t open Zomato because they’re hungry. They open it because they’re bored: the 9pm “what should we eat?” moment. A UGC-style social campaign built around real decision moments, with a monthly hook bank, 20 to 40 creative variants, refreshed every 10 to 14 days.' },
      { label: 'Nike India · The Grind Is Ours', text: 'Indian athletic culture isn’t built in gyms. It’s built on terraces, in gullies, on roadsides at 6am. A documentary-style campaign: mini-docs of amateur athletes, performance reels, outdoor at real training spots and micro-influencer partnerships.' },
      { label: 'Framework', text: 'Identify the emotion. Write a hook bank. Build for motion. Problem, solution, payoff. Test pace, hook and CTA. Rebuild the winners.' },
    ],
    quotes: ['India doesn’t run. India grinds.'],
    chapters: [],
  },
  {
    slug: 'street-travel',
    frame: '11',
    title: 'Street, Travel & Still Life',
    kind: 'Personal work',
    role: 'Photographer',
    years: '2020 – now',
    disciplines: ['photography'],
    grade: 'documentary',
    cover: { src: 'photos/20221207-145532.jpg', alt: 'Crowded metro concourse under a red digital clock reading 14:55' },
    summary: 'Where the eye was trained. Streets, roads and tabletops, shot for no client at all.',
    exposure: 'ISO 640 | f/2.8 | 1/125',
    chapters: [
      {
        title: 'Streets',
        layout: 'feature',
        shots: [
          { src: 'photos/20221106-174412-1.jpg', alt: 'Street vendor roasting sweet potatoes in a wide pan, hand-painted signs behind' },
          { src: 'photos/dsc01061-1.jpg', alt: 'Paan vendor in a red outfit and turban behind a stall lit with fairy lights' },
          { src: 'photos/20221210-184410.jpg', alt: 'Lone man pushing a cart along a night railway platform' },
          { src: 'photos/dsc00373.jpg', alt: 'Man in a red jacket browsing a hillside clothing stall' },
          { src: 'photos/dsc01055.jpg', alt: 'Ferris wheel outlined in red and teal neon at night' },
          { src: 'photos/dsc00378-removed.jpg', alt: 'Grey langur sitting behind a chain-link fence, autumn bokeh' },
        ],
      },
      {
        title: 'Roads',
        layout: 'strip',
        shots: [
          { src: 'photos/20240330-062850.jpg', alt: 'Mountain village under storm clouds with a bare tree and one lit house' },
          { src: 'photos/20240330-120629-2.jpg', alt: 'Hiker on a mountain trail under low cloud' },
          { src: 'photos/20220731-094544.jpg', alt: 'Bands of overcast sky, still water, stone wall and grass' },
          { src: 'photos/20241023-234355.jpg', alt: 'Black and white curving road at night under street lamps' },
          { src: 'photos/dsc00382.jpg', alt: 'Hilltop colonial buildings under a deep blue sky' },
          { src: 'photos/20240329-171913.jpg', alt: 'Mural of a child eating corn on a wooden hut in a forest' },
        ],
      },
      {
        title: 'Still life',
        text: 'Tabletops as small sets: one light, one idea.',
        layout: 'grid',
        shots: [
          { src: 'photos/20230110-224054.jpg', alt: 'Antique pocket watch on book pages with small white flowers' },
          { src: 'photos/img-1740.jpg', alt: 'Cola cans with water droplets lit hard from the side on black' },
          { src: 'photos/20201201-192841-1.jpg', alt: 'Spices arranged in a radial pattern of spoons on red wooden planks' },
          { src: 'photos/20220502-214453.jpg', alt: 'Poem printed on a mauve wall with the shadow of dried flowers' },
          { src: 'photos/20221008-160302.jpg', alt: 'Dark bookshelf of antique books with a small globe' },
          { src: 'photos/dsc01866-1.jpg', alt: 'Hand pulling a red book from a bookstore shelf' },
        ],
      },
      {
        title: 'Concepts',
        layout: 'pair',
        shots: [
          { src: 'photos/drugs.jpg', alt: 'Black and white conceptual image of a clenched fist and a syringe at the forearm' },
          { src: 'photos/20230101-014904.jpg', alt: 'Silhouette seated by a window in a beam of cold blue light' },
        ],
      },
    ],
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const nextOf = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};
