# Happy Little Trees: design

What the game looks like, where each decision lives in the source, and what was checked.
It describes the source in this commit. `npm run build` turns it into `dist/`.

## Overview

A calm first-person day in a log cabin studio, for someone with five minutes to spare. Bob Ross
paints at his easel in the corner. The player dips a brush, dabs a canvas, and each thing dabbed
appears in the valley outside the window. At sunset the painting is hung over the fire. Nothing
can go wrong, and doing nothing is a fine way to spend the day.

Three rules hold it together:

- **The scene comes first.** The interface over the view is one caption, one hint, one brush card,
  one prompt and two counters. Everything else is in the room: the palette, jar, brush rack, clock.
- **Canvas and valley are one picture.** The canvas is a true perspective view from one point
  (`EYE` and `VIEW`, `src/game/lay.ts`). A dab at (u, v) is followed out to the ground, so what is
  painted on the left stands on the left, and what is painted higher stands farther away.
- **One warm light.** Honey-coloured logs indoors, clear morning outside, orange dusk at the end.
  The sun, sky, lamps and fire all follow a single number, `day`, from 0 to 1.

There are two layers. The screens (title, pause, settings, controls, end) belong to the platform
kit in `src/platform` and cannot be edited by a game. The world and the HUD canvas belong to the
game in `src/game`.

## Colors

### Given to the kit (`gameDefinition.theme`, `src/game/index.ts`)

| Token | Value | Job |
| --- | --- | --- |
| `--accent` | `#e0913f` | The hint's rule, the Paint button's edge, the dot by the tagline |
| `--ink` | `#fbf3e2` | Text and crosshair over the view |
| `--surface` | `#2a1d13` | Dark ground of the shell |

### HUD canvas (`src/game/overlay.ts`)

| Constant | Value | Job |
| --- | --- | --- |
| `INK` | `#fbf3e2` | Text, the paint ring, the key chip |
| `BACK` | `rgba(30, 21, 14, 0.74)` | Back of the brush card and the prompt |
| (literal) | `#2a1d13` | Letters on the key chip |
| (literal) | `rgba(251, 243, 226, 0.24)` | The empty part of the paint ring |

Computed contrast of `INK` on `BACK`: 6.97:1 over pure white, 17.13:1 over black. Key chip: 14.82:1.

### Kit screens (`src/platform/shell.css`, read-only)

`--t-bg #ecebe7`, `--t-panel #f3f2ee`, `--t-card #f8f7f4`, `--t-line #dcdad4`, `--t-ink #232220`,
`--t-mute #6b6862`. The main button is `--t-ink` with `--t-card` text.

### Paints (`PIGMENTS`, `src/game/palette.ts`)

Titanium White, Cadmium Yellow, Yellow Ochre, Alizarin Crimson, Van Dyke Brown, Sap Green,
Phthalo Blue, Midnight Black. `mix()` blends them as paint, not light, so yellow and blue make
green. `nameOf()` gives every mix a name, shown on the brush card, so colour is never the only
sign of what is on the brush. The mix also picks the tree: spruce, maple or birch (`speciesOf`,
`src/game/lay.ts`).

## Typography

| Where | Face | Sizes |
| --- | --- | --- |
| Kit screens | Rubik 400 to 800, embedded in `shell.css` | h1 `clamp(34px, 5.4vw, 58px)` / 800; h2 `clamp(26px, 3.4vw, 34px)` / 800; body 15px; labels 13px |
| Kit HUD | system UI stack | Hint and captions 15px, 13px on phones; counters 26px, 18px on phones, tabular figures |
| Game HUD canvas | the same system stack (`FACE`, `overlay.ts`) | 600 15px brush name; 400 13px colour; 500 15px prompt; 600 13px key |

HUD text is sentence case in the source; the kit sets the hint in capitals. Text that would not fit
its card is cut with three dots (`fit()`), never squeezed.

## Layout

The game never guesses where the kit's pieces are. Each frame it reads `kit.hud.layout()` and draws
only inside `free`.

| Layout | When | Brush card | Prompt |
| --- | --- | --- | --- |
| `wide` | everything else | top right, 20px margin | under the crosshair |
| `upright` | up to 600px wide, portrait | top left of the free area, 12px margin | under the crosshair |
| `short` | up to 500px tall, landscape | top left of the free area, 12px margin | under the crosshair |

- Sitting in the chair moves the prompt to the foot of the view and hides the card (`low: sitting`).
- Without enough room the card is left out rather than overlapped.
- The camera widens with the shape of the view (`resize`): 76 degrees when narrower than 0.8,
  62 normally, 54 when wider than 1.95. Title and end views have their own upright framing.
- Kit panel: `min(460px, 100%)` wide, padding 22/26/24px, 18/18/20px on phones. It scrolls when a
  view is too short for it.

## Elevation & Depth

- **HUD:** flat. One translucent back, no shadow, no border.
- **Kit panel:** 1px light border and a soft shadow; pause and settings blur the view behind.
- **World:** one sun shadow map, light from an environment made in code (`reflections`,
  `textures.ts`), haze with distance, and a restrained glow (strength 0.32, threshold 1.15). Every
  pixel is held to 6.0 before the glow. "Low" quality skips the glow and draws directly.

## Shapes

- HUD: 14px corners on the card, 18px (fully round) on the prompt, 12px on the key chip, circles for
  paint and for the hold ring (26px radius, 4px line).
- Kit: 24px panel corners (20px upright, 18px short), fully round buttons.
- World: hand-made and a little uneven. Logs, stones, leaves, needles and brush hairs are built from
  geometry with painted textures, never plain boxes. Surface colour varies through `shaded()`
  (`src/game/shapes.ts`).

## Components

| Piece | Source | Behaviour |
| --- | --- | --- |
| Brush card | `drawOverlay`, `overlay.ts` | Brush name, colour name, swatch, and a ring showing paint left. Hidden while sitting and once the day ends |
| Prompt | `drawOverlay`, `overlay.ts` | Names the button for the device in use (`E`/`Click`, `X`/`RT`, `Use`/`Paint`) and what it will do |
| Hold ring | `drawOverlay`, `overlay.ts` | Fills over about 1.6 s as the painted thing grows |
| Hint | `objective()`, `index.ts` | One suggestion at a time; nothing depends on it |
| Caption | `speak()`, `index.ts`; words in `lines.ts` | Always starts "Bob:". Stays 2.4 s plus 0.055 s a letter |
| Counters | `index.ts` | Time of day, and things painted |
| Buttons, panels | `src/platform/shell.css` | Hover, 2px focus outline, 44px minimum height (36px on short views) |

World pieces: `studio.ts` (room), `bob.ts`, `squirrel.ts`, `brushes.ts`, `terrain.ts`, `sky.ts`,
`valley.ts` (what grows outside), `painting.ts` (the same things as brush strokes), `motes.ts`
(sparks, dust, fireflies), `audio.ts`, `archive.ts` (the last three paintings, hung in the cabin).

With reduced motion there is no head bob, chair rock, title drift, brush sway or shake; the painting
appears on the wall instead of crossing the room, and the end view does not pan.

## Do's and Don'ts

- Do place HUD drawing from `kit.hud.layout()`; do not use fixed screen positions.
- Do put new HUD text in `INK` on `BACK`; do not set text straight on the scene.
- Do write Bob's lines short, kind and original; do not write one that judges the player.
- Do keep a mistake impossible: a clean brush paints misty, and a full valley replaces its oldest.
- Don't add a timer warning, a fail state, a price or a lock.
- Don't change `lay.ts` for looks alone. Both the canvas and the valley depend on it.

To add a thing to paint: add its `Kind` in `lay.ts` and say where it stands in `placeOf`; add a brush
in `brushes.ts`; draw its strokes in `painting.ts`; build it and its limit (`ROOM`) in `valley.ts`;
give Bob a line in `lines.ts`; count it in `finish()` and `snapshot()` in `index.ts`.

## Validation

### Scope

The production build in `dist/`, served locally to headless Chromium with software drawing. For the
play checks, frames were stepped at 50 ms with drawing switched off, and real frames were drawn for
the screenshots. These are the author's own checks.

| Check | Result |
| --- | --- |
| `npm run build` (source scan, then Vite) | Pass; `src/game` clean, 19 TypeScript files |
| `npx tsc --noEmit -p .` | Pass |
| All five brushes, mixing, washing, walking out to the valley | Pass (800x520, keyboard) |
| Sit in the chair to sunset and the end screen | Pass at 960x600, 700x440, 390x844; progress never fell |
| A whole day without touching anything | Pass (320x568, low quality): 309 s, score 0, progress 1, health 1, normal ending |
| Same untouched day at medium quality | Not finished: over the script's 95 s limit. A medium-quality day with the chair did finish |
| Play again | Pass; everything back to zero |
| Feed the squirrel | Pass |
| Touch: dip, hold to paint, walk, change brush | Pass at 390x844 and 844x390; no sideways scroll |
| Controller: move, look, paint | Pass (simulated controller) |
| Page errors | None. One three.js warning about the kit's shadow setting |
| Game code per frame, without drawing | About 0.7 to 1.7 ms on average |
| Design probe on the title screen at 320, 390 and 1440 | 14 of 16 pass; the two others are under Open |

### Interface review (Better Interface, six domains)

| Domain | Coverage | Outcome |
| --- | --- | --- |
| Accessibility | Checked: keyboard, touch and controller play, reduced motion, focus outline seen on Play again, targets | Fixed: 1, 2. Open: 6 |
| Layout | Checked at 320, 390, 700, 800, 844, 960 and 1440 wide | Fixed: 3, 4 |
| Writing | Checked: prompts, hints, captions, end text | Fixed: 5 |
| Typography | Checked: sizes, faces, cut text | No finding in the game |
| Colors | Checked: HUD contrast computed, title text measured by the probe | No finding in the game |
| UI | Checked: brush card, prompt and hold ring states, kit panel | Fixed: 4. Open: 7 |

Fixed, all in `src/game/index.ts`:

1. MEDIUM, line 547: the painting flew across the room with reduced motion on. It now simply appears.
2. LOW, line 742: the end view panned with reduced motion on. It now starts in place.
3. MEDIUM, line 784: the touch button said "Next brush" and crowded the caption on phones. It says "Brush".
4. LOW, line 735: the brush card stayed up after the day was over. It is hidden.
5. LOW, lines 418 and 514: the first tree hint did not say which brush to use when another was in
   hand, and two things painted read "all 2 things". Both reworded.

Open, in files a game may not change:

6. MEDIUM, `index.html`: the page has no favicon, description, `og:title` or `og:image`, its static
   title is "Game" until the script sets the real one, and its viewport tag turns off pinch zoom.
7. LOW, `src/platform/shell.css` line 158: the panel uses a border and a shadow together.

### Not checked

Frame rate on a real graphics card, real phones and tablets, Safari and Firefox, a physical
controller, a screen reader, 200% browser zoom, forced colours, and the sound by ear (only that a
signal is produced). Text the kit sets directly on the scene was looked at but not measured.
