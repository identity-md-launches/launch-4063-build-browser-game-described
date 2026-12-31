# Happy Little Trees: design

What the game looks like, where each decision lives in the source, and what was checked.
It describes the source in this commit. `npm run build` turns it into `dist/`.

## Overview

A calm first-person day in a log cabin studio, for someone with five minutes to spare. Bob Ross
paints at his easel in the corner. The player dips a brush, dabs a canvas, and each thing dabbed
appears in the valley outside the window. The trees drop acorns, the player gathers them, and the
squirrel on the sill plants one for every acorn it is given. Painted clouds bring an afternoon
shower, the rain wakes wildflowers, and a rainbow follows. At sunset the painting is hung over the
fire. Nothing can go wrong, and doing nothing is a fine way to spend the day.

The day lasts 6 min 39 s on foot (`DAY_SECONDS` 390 plus a 9 s ending). Sitting in the chair runs
it 1.8 times faster, but never under 5 minutes (`SHORTEST_DAY` 300 s), so a day takes 5 to 7 minutes
whatever the player does.

| Part of the day | Clock | What changes |
| --- | --- | --- |
| Morning, `day` 0 to 0.13 | 7:00 to 8:40 | Mist on the valley lifts; the hint teaches dip, dab, three trees |
| `day` 0.1, 0.32, 0.54, 0.74, 0.9 | | The squirrel comes to the sill and waits about 40 s |
| Shower, `SHOWER` 0.42 to 0.57 | 12:15 to 2:10 | Grey sky, thicker haze, rain round the cabin, patter on the roof; acorns fall five times as fast |
| After the rain | 2:10 | 2 wildflower patches, plus one for each painted cloud (at most 7) |
| Rainbow, `BOW` 0.55 to 0.74 | 2:00 to 4:15 | A rainbow over the valley |
| Late, from 0.84 | 5:30 | Gold light, fireflies, crickets |
| Sunset, 1 | 7:30 | The painting goes on the wall and the end screen sums up the day |

Three rules hold it together:

- **The scene comes first.** The interface over the view is one caption, one hint, one brush card,
  one aims card, one prompt and three counters. Everything else is in the room: the palette, jar, brush rack, clock.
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
| `BACK` | `rgba(30, 21, 14, 0.74)` | Back of the brush card, the aims card and the prompt |
| `GOLD` | `#e0913f` (the theme accent) | Filled check of a met aim, and the glow behind its row for 3 s. Never text |
| (literal) | `rgba(251, 243, 226, 0.55)` | Ring of an aim not met yet |
| (literal) | `#2a1d13` | Letters on the key chip |
| (literal) | `rgba(251, 243, 226, 0.24)` | The empty part of the paint ring |

Computed contrast of `INK` on `BACK`: 6.97:1 over pure white, 7.98:1 over the noon sky (`#c2e4f8`),
17.13:1 over black. Key chip: 14.82:1. `GOLD` on `BACK` is only 3.04:1 over white, which is why it
marks shapes and never text.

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
| Game HUD canvas | the same system stack (`FACE`, `overlay.ts`) | 600 15px brush name and aims heading; 400 13px colour and aim text; 500 15px prompt; 600 13px key and aim count |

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

- Aims card (`state.aims`), 236px wide at most, 30px heading plus a 22px row per aim (`ROW`): on a
  wide view under the brush card at the right; on an upright phone under the brush card at the
  left, and the prompt moves below it; on a phone on its side with more than 520px free, at the
  top right beside the brush card. Without room it is left out; the `Aims` counter stays.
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
| Aims card | `drawOverlay`, `overlay.ts`; `AIMS` in `index.ts` | Four optional aims with a ring, the text and a count (`2/6`), which becomes a filled gold check and `Done`. The row glows for 3 s when met, with a chime, a caption and a burst of gold motes |
| Counters | `index.ts` | Time of day, acorns in hand and bowl, aims met (`2 of 4`) |
| Buttons, panels | `src/platform/shell.css` | Hover, 2px focus outline, 44px minimum height (36px on short views) |

World pieces: `acorns.ts` (acorns falling, lying with a gold glint, gathered within 1.35 m, and
the bowl showing the count), `weather.ts` (rain streaks that never fall indoors, the rainbow),
`studio.ts` (room), `bob.ts`, `squirrel.ts`, `brushes.ts`, `terrain.ts`, `sky.ts`,
`valley.ts` (what grows outside), `painting.ts` (the same things as brush strokes), `motes.ts`
(sparks, dust, fireflies), `audio.ts`, `archive.ts` (the last three paintings, hung in the cabin).

With reduced motion there is no head bob, chair rock, title drift, brush sway or shake; the painting
appears on the wall instead of crossing the room, and the end view does not pan.

## Do's and Don'ts

- Do place HUD drawing from `kit.hud.layout()`; do not use fixed screen positions.
- Do put new HUD text in `INK` on `BACK`; do not set text straight on the scene.
- Do write Bob's lines short, kind and original; do not write one that judges the player.
- Do keep a mistake impossible: a clean brush paints misty, and a full valley replaces its oldest.
- Don't add a timer warning, a fail state, a price or a lock. An aim is never required and missing
  one costs nothing.
- Do give every action an answer the same frame: a sound, motes at the spot, and a caption or count.
- Don't change `lay.ts` for looks alone. Both the canvas and the valley depend on it.

To add a thing to paint: add its `Kind` in `lay.ts` and say where it stands in `placeOf`; add a brush
in `brushes.ts`; draw its strokes in `painting.ts`; build it and its limit (`ROOM`) in `valley.ts`;
give Bob a line in `lines.ts`; count it in `finish()` and `snapshot()` in `index.ts`.

## Validation

See the README section "Checks run" for commands and results. In short, for this stage:

### Interface review (Better Interface, six domains)

The game's own interface is the HUD canvas (`overlay.ts`) and its text (`index.ts`, `lines.ts`);
the screens belong to the read-only kit. No browser could run on this machine (headless Chromium
core-dumped at launch inside the sandbox), so every rendered check below is from source and
computation, not from a screenshot.

| Domain | Coverage | Outcome |
| --- | --- | --- |
| Accessibility | Checked from source: done state shown by shape (filled check) as well as colour; reduced motion still honoured (no new camera motion; aim feedback is a fade and motes); every declared action (`primary`, `use`, `secondary`) does something | Fixed: 1 |
| Layout | Checked from source: aims card placed from `layout().free` for wide, upright and short; the prompt moves below it on phones | No other finding. Rendered widths not verified |
| Writing | Checked: aims, prompts, hints, captions, end lines; one term per thing ("acorn", "aims") | Fixed: 2, 3 |
| Typography | Checked: the card reuses the HUD's two sizes (13, 15) and weights 400/500/600; long text cut by `fit()` | No finding |
| Colors | Checked: contrast computed for every new text pair | Fixed: 1 |
| UI | Checked: aims card states (open, met, just met), same corner radius (14px) and back as the brush card | No finding |

1. MEDIUM, `src/game/overlay.ts` (aim count): a met aim's count was drawn in `GOLD`, 3.04:1 over a
   bright sky. Counts are now `INK` and read `Done`; the gold check carries the state.
2. LOW, `src/game/index.ts` `speak()`: the first planting could open with "He planted another".
   Story lines (`IN_ORDER`) now start at their first line.
3. LOW, `src/game/lines.ts`: with no clouds painted, Bob still thanked the player's clouds for the
   rain. Two lines (`sprinkle`, `sprout`) cover that case.

Open: the kit's viewport tag turns off pinch zoom (`index.html`, platform-owned); the kit panel
uses a border and a shadow together (`src/platform/shell.css`).

### Not checked

Any rendered view (screenshots at 320, 390 and 1440, the design probe), frame rate, real phones,
Safari and Firefox, a physical controller, a screen reader, 200% zoom, forced colours, and the sound
by ear.
