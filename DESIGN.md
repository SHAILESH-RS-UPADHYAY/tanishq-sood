# Home page redesign: "Swatch"

Design record for the new home page (`/`). The earlier Exposure home stays at `/concepts/exposure`
for comparison. Content facts come from `BRIEF.md` and `src/data/site.ts`. Nothing here adds a claim.

## 1. Brief

- **Who:** Tanishq Sood, creative director, photographer and content strategist in Chandigarh.
  He also designs (identities, carousels, stories) and edits film and reels.
- **Audience:** brand founders and creative leads hiring for campaigns, and recruiters for senior creative roles.
- **Job of the page:** show in one screen that the same person shoots the photograph, designs with it and cuts the film.
- **Feedback on the old home:**
  - It did not read as the page of a graphic designer and photographer, and it was not pretty or animated enough.
  - The opening (an aperture opening onto a close-up eye) looked bad and had to go completely.
  - The page should feel like a graphic designer and a professional video editor made it.
- **Mode:** experience. The work leads from the first viewport and the interface stays small.

## 2. Concepts considered

| | A. Swatch | B. Sector | C. Ratio |
|---|---|---|---|
| Idea | Every photograph gives the page its colours, and the page plays like an edit. | Chandigarh is a planned grid of sectors. Each discipline is a sector on the plan. | The handle is @framesbytanishq. One frame is re-cropped to 3:2, 4:5 and 9:16. |
| Anchor | How he works: shoot, pick colours, set type, cut. | Where he lives. | His own handle. |
| Motion verb | Crop, flood, cut. | Slide along streets. | Re-crop. |
| Signature | The page re-tints from the photograph. Click the photo to take a colour. | The plan assembles block by block. | A frame changes ratio as you scroll. |
| Originality / fit / feasible / portable (low is good) | 4 / 5 / 4 / 2 | 4 / 2 / 3 / 1 | 3 / 4 / 4 / 3 |

**Picked A.** It shows all three jobs in one image, it is the only one that makes the page colourful with his own
colours, and it carries past the hero (work index, numbers, contact).
Taken from C: the frame as the unit, and frames numbered like clips.

Genericness checks, and what changed because of them:

- A cut-out figure floating on a flat colour over big type is a stock landing page move. The photograph stays whole,
  and the name passes between its backdrop and its subject.
- Tool chrome as decoration would be a costume. Every tool-like part here is a working control: the swatches recolour
  the page, the timeline plays, pauses and jumps between frames, the scopes are drawn from the real pixels.
- The dominant colours of these photographs are dark browns. Picking those would rebuild the old dark page, so the
  grounds are hand-picked from the lighter or more vivid clusters of each photograph.

## 3. Concept card

    Idea:        Every photograph gives the page its colours. The page plays like an edit.
    Metaphor:    A layout table and an edit bay. A frame arrives, colours are picked from it,
                 type is set through it, and the next frame cuts in on the timeline.
    Signature:   Type sandwich (the name runs in front of the backdrop and behind the subject)
                 plus the colour pick: click a photograph or a swatch and the page floods with it.
    Emotion:     A fashion poster being designed and cut in front of you.
    Motion verb: Crop, flood, cut. Edges open like a crop, colour floods from the point you
                 touched, frames change like an edit, type sets on a baseline.
    Screenshot:  Peach page, teal name across the full width, the teal gown frame cutting
                 through it, five swatches beside it, a five-clip timeline along the bottom.

## 4. System

### Colour

Three roles live on `<html>` and are tweened by one driver (`src/scripts/theme.ts`): `--ground`, `--ink`, `--accent`.
Muted text is computed from ink and ground so it always keeps 4.5:1. Hairlines derive from ink in CSS.
Every value below is a k-means cluster centre or a highlight sample of the named photograph.

| Frame | Photograph | Ground | Ink | Accent | Swatches |
|---|---|---|---|---|---|
| 01 | `pdf/p05-03` teal gown on peach | `#E8BF9A` | `#264A53` | `#121212` | `#E8BF9A #B28E6C #3D717A #264A53 #121212` |
| 02 | `photos/20230101-014904` blue window | `#174860` | `#BEDBEF` | `#99C3DC` | `#174860 #2A6684 #5994B6 #99C3DC #02040E` |
| 03 | `pdf/p10-01` black gown on amber | `#DAA469` | `#151311` | `#43211E` | `#DAA469 #F8C286 #835E3F #43211E #151311` |
| 04 | `pdf/p09-01` red dress | `#7B1A12` | `#ECD9C5` | `#F6554C` | `#7B1A12 #C52E27 #F6554C #D1A98A #251D16` |
| 05 | `photos/img-4692-1` trench coat | `#D6CCB8` | `#0D0E10` | `#815B4A` | `#D6CCB8 #A8A089 #815B4A #2E2D29 #0D0E10` |

The hat photographs were dropped from the hero on the user's request (2026-12-02). Every pair is checked by
`node scripts/check-contrast.ts`, including the ink computed for each swatch a visitor can pick.

Sections after the hero take their ground from their own photograph. Colours picked by the visitor get an ink
computed for contrast. `node scripts/check-contrast.ts` checks every declared pair and the computed ones.
Page changes close to `#0B0A09`, the colour the case pages open from.

### Type

- **Display:** Archivo Variable at width 62, weight 800 to 900, uppercase. Tall poster letters that leave room for a figure to cut through.
- **Text and controls:** Archivo at normal width, 400 to 600.
- **Words by Tanishq:** Bodoni Moda italic, used only for lines he wrote.
- **Codes:** Martian Mono, only for data: hex values, timecode, years.
- All three are already bundled, so the redesign adds no font weight and the case pages keep the same family.

### Grid and shape

- 12 columns with a fluid gutter. The hero is one lockup sized by a single unit so it scales as a poster.
- Photographs are square cornered, swatches have a 4px corner, buttons are pills.
- No kickers above headings and no decorative section numbers.

### Motion

- One ease family: `expo.out` for arrivals, `expo.inOut` for cuts, re-crops and floods. No bounce.
- Reveals are crops (`clip-path: inset`), colour changes are floods (`clip-path: circle` from the touched point),
  type rises through a baseline mask, frame changes are cuts with a wipe.
- Only transform, opacity, clip-path and canvas pixels animate. One clock (the GSAP ticker) drives Lenis and every tween.
- Idle: the hero timeline plays on its own, about 6.5 s a frame. It pauses on its button, under the pointer,
  off screen, in a hidden tab and under reduced motion.
- Reduced motion: no smooth scroll, no autoplay, no scrub. Every section paints its final state.

## 5. Composition plan

    OPENING (colour bars)                         HERO (poster + edit)
    +---------------------------------------+     +---------------------------------------+
    | Tanishq Sood              00:00:01:14 |     | Tanishq Sood    Work Archive Contact  |
    | +-----+-----+-----+-----+-----+       |     |                  +--------+           |
    | | 01  | 02  | 03  | 04  | 05  | bars  |     |                  | photo  | swatches  |
    | |     |     |     |     |     | rise  |     | TANISHQ ---------|-figure-|----- SOOD |
    | +-----+-----+-----+-----+-----+       |     | I started as a   |        | pick hint |
    | playhead ------|                      |     | photographer...  +--------+           |
    +---------------------------------------+     | [01][02][03][04][05] timeline, pause  |
    bars cut down into the hero timeline          +---------------------------------------+

    STATEMENT (scopes)                            WORK (swatch book)
    +---------------------------------------+     +---------------------------------------+
    | Built on instinct.                    |     | ADDICTED BESPOKEN          summary    |
    |   photograph, then its waveform,      |     |       cards fan around a pivot,       |
    |   then its palette, same pixels       |     |       scroll turns the fan,           |
    | Informed by data.                     |     |       the page takes the card colour  |
    +---------------------------------------+     +---------------------------------------+

    DISCIPLINES (photo-filled words)   CAREER (weight = seniority)   PROOF and CONTACT
    +----------------------------+     +------------------------+    +----------------------+
    | PHOTOGRAPHY  band opens    |     | portrait, year behind  |    | numbers as swatch    |
    | CREATIVE DIRECTION         |     | him, role weight grows |    | tallies, then the    |
    | CONTENT STRATEGY ...       |     | 2020 ... 2026          |    | email on your colour |
    +----------------------------+     +------------------------+    +----------------------+

Phone (390 px): the name stacks in two lines above the photograph and its lower half tucks behind the head of the
subject, swatches and timeline sit under the frame, the fan becomes a snap row, the portrait stops being sticky.

## 6. Build notes

- Stack unchanged: Astro static, GSAP (ScrollTrigger, SplitText, Draggable, CustomEase), Lenis. No new dependency.
- The aperture and eye loader is deleted for every page. Inner pages now open straight into their own reveal.
- Subject mattes are alpha WebP files in `public/mask` (alpha 1 on the backdrop, 0 on the subject). Four were made
  once with `@imgly/background-removal-node`, which is not a project dependency. Frame 02 is a luminance key,
  because everything dark in that photograph is foreground. A new hero photograph needs a new matte.
- The type layer inside each frame is masked with its matte, so the photograph is downloaded and decoded once.
  A second copy uses the inverse matte and draws the letters as a hairline across the subject, so a letter the
  figure covers (the Q of TANISHQ) still reads.
- The three PDF extracts (frames 01, 03, 04) are enlarged from about 1000 px. Ask Tanishq for the originals.
- One h1 (the name). The copies of it inside the frames are `aria-hidden` and sit outside the heading.
- Budgets: mobile LCP under 2.5 s, CLS under 0.05, no layout property animated.

## 7. Open items for Tanishq

- Pick between this home and the older options at `/concepts`.
- High resolution originals for the PDF-extracted images are still needed for the case pages.
- Case pages still use the Exposure look. They get rebuilt after a direction is picked.

## 8. Built sections (home-redesign branch)

Hero, Statement, Work (swatch book), Disciplines (photo-filled words), Career (year behind the portrait, weight
by seniority), Proof (one chip per unit, brands marked with their case colour), Contact (the visitor's picked
colour, else frame 04; flood from the bottom edge, playhead reveal of the email). Share image: `public/og.jpg`
(frame 01). Inner pages still use `/tex/hero-wide.jpg` in `Base.astro`.
