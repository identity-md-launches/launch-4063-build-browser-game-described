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
| Shower, `SHOWER` 0.42 to 0.57 | 12:15 to 2:10 | Grey sky, mist along the valley floor, rain round the cabin, patter on the roof; acorns fall five times as fast |
| After the rain | 2:10 | 2 wildflower patches, plus one for each painted cloud (at most 7) |
| Rainbow, `BOW` 0.55 to 0.74 | 2:00 to 4:15 | A rainbow over the valley |
| Afternoon, from about 0.45 | 1:00 | The sun has crossed to the valley side: shafts of light come in at the window |
| Late, from 0.84 | 5:30 | Gold light, fireflies, crickets; the tune drops an octave |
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

- On `upright` and `short` the aims card shows for the first 11 s and for 3 s when an aim is met, so
  the view stays clear. The `Aims` counter never leaves. On `wide` the card stays.
- An upright phone starts the day 1.15 m further back, so that canvas and palette are both in view.
  Hands reach 4.4 m (`REACH`, `index.ts`), which covers every brush from either starting spot.
- Aims card (`state.aims`), 272px wide at most, 30px heading plus a 22px row per aim (`ROW`): on a
  wide view under the brush card at the right; on an upright phone under the brush card at the
  left, and the prompt moves below it; on a phone on its side with more than 520px free, at the
  top right beside the brush card. Without room it is left out; the `Aims` counter stays.
- Sitting in the chair moves the prompt to the foot of the view and hides the card (`low: sitting`).
- Without enough room the card is left out rather than overlapped.
- The camera widens with the shape of the view (`resize`): 76 degrees when narrower than 0.8,
  62 normally, 54 when wider than 1.95. The title has its own upright framing, and the end view
  (`placeEndCamera`) puts the hung painting beside the panel, or above it on an upright phone.
- Kit panel: `min(460px, 100%)` wide, padding 22/26/24px, 18/18/20px on phones. It scrolls when a
  view is too short for it.

## Elevation & Depth

- **HUD:** flat. One translucent back, no shadow, no border.
- **Kit panel:** 1px light border and a soft shadow; pause and settings blur the view behind.
- **World light:** the sun (`sky.ts`, 4096 shadow map at high, 2048 at medium, redrawn every other
  frame) and daylight let in by the window and door (`daylight`, `studio.ts`, a shadowed spot light
  outside the wall, redrawn every third frame). A fill light, the lamp and the hearth have no shadows.
  `scene.environment` is made in code (`reflections`, `textures.ts`).
- **Contact:** soft dark patches under everything that stands (`ground.ts`): furniture, wall feet and
  Bob indoors, trees and cabins on their slopes outdoors. They work at every quality, so the scene
  still sits on the ground at low, where the kit turns shadows off.
- **Air** (`air.ts`): `HAZE` 0.00165 is the haze of distance. Anything above that is mist, and mist
  has a height: full below -5 m, almost gone at 26 m, so peaks stand clear of it. Shafts of light come
  from the window only when the sun faces it. The flames are three sheets of moving noise.
- **Glow:** strength 0.32, threshold 1.15, every pixel held to 6.0 first, corners 27% darker at most.
  Low quality skips the composer and draws directly.

## Shapes

- HUD: 14px corners on the card, 18px (fully round) on the prompt, 12px on the key chip, circles for
  paint and for the hold ring (26px radius, 4px line).
- Kit: 24px panel corners (20px upright, 18px short), fully round buttons.
- World: hand-made and a little uneven. Logs, stones, leaves, needles and brush hairs are built from
  geometry with painted textures, never plain boxes. Surface colour varies through `shaded()`
  (`src/game/shapes.ts`).
- Foliage: a rough body for mass, then loose leaves or needle sprigs (`leaves()`, `shapes.ts`) to break
  the outline. Both faces of a leaf are lit alike (`sway(..., thin)`, `terrain.ts`).
- Figures are built from many parts, then `fuse()` joins the still ones, one draw for each material.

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
`studio.ts` (room), `bob.ts`, `squirrel.ts`, `butterflies.ts` (they come for the flowers, between
morning and dusk, and not in the rain), `brushes.ts`, `terrain.ts`, `sky.ts`, `air.ts`, `ground.ts`,
`valley.ts` (what grows outside), `painting.ts` (the same things as brush strokes), `motes.ts`
(sparks, dust, seeds, rain splashes, fireflies), `audio.ts`, `archive.ts` (the last three paintings,
hung in the cabin; Bob's own fill the frames until then).

Sound (`audio.ts`): everything goes through one gain (2.3) and a gentle compressor into
`kit.audio.out`. Under it all are wind, leaves, fire and rain. The tune is eight written phrases over
four chords, a bar of twelve beats at a time, scheduled a whole bar ahead so a slow frame cannot make
it stumble. The more has been painted (`painted`), the fuller the picking; it thins out in the rain.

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
- Do give every small object a small `bumpScale`; a large one turns it black at a distance.
- Do leave one faint pixel on the HUD canvas (`wipe()`), or a browser may go on showing its last picture.
- Don't change `lay.ts` for looks alone. Both the canvas and the valley depend on it.

To add a thing to paint: add its `Kind` in `lay.ts` and say where it stands in `placeOf`; add a brush
in `brushes.ts`; draw its strokes in `painting.ts`; build it and its limit (`ROOM`) in `valley.ts`;
give Bob a line in `lines.ts`; count it in `finish()` and `snapshot()` in `index.ts`.

## Validation

Commands and results are in the README under "Checks run". Every rendered observation here comes from
the built `dist/` in headless Chromium with software WebGL (SwiftShader).

### Interface review (Better Interface, six domains)

The game's own interface is the HUD canvas (`overlay.ts`), its text (`index.ts`, `lines.ts`) and the
framing of the title and end views. The screens belong to the read-only kit.

| Domain | Coverage | Outcome |
| --- | --- | --- |
| Accessibility | Keyboard, touch and controller each played; reduced motion on; done state shown by shape as well as colour; captions for every spoken line | Fixed: 3 |
| Layout | Screenshots at 1280 by 720, 390 by 844 and 844 by 390 from title to end screen; the probe adds 320, 390 and 1440 | Fixed: 1, 2, 4, 5 |
| Writing | Title, tagline, briefing, aims, prompts, hints, captions, end lines read in place | Fixed: 1, 4 |
| Typography | HUD keeps two sizes (13, 15); probe counts one face and two sizes on the title | No finding |
| Colors | Probe contrast check; HUD pairs computed (see Colors) | No finding |
| UI | Card, prompt, ring, met aim, end of day | Fixed: 6 |

1. HIGH, `src/game/overlay.ts` (aims card): the first aim was cut short and ran into "Done", because
   the room was measured for `4/4`. The label is measured as drawn, the text is shorter, the card wider.
2. MEDIUM, `src/game/index.ts` (`listed`): the aims card covered the window on an upright phone. It now
   shows only at first and when an aim is met.
3. MEDIUM, `src/game/index.ts` (`REACH`): the squirrel and, from the upright start, the brush rack were
   out of arm's reach. One reach of 4.4 m now covers them.
4. MEDIUM, `src/game/index.ts` (`finish`): result values such as "0 from 0 acorns" wrapped over three
   lines on a phone on its side. Each value is now one short number.
5. MEDIUM, `src/game/index.ts` (`placeEndCamera`): the end panel hid the hung painting on phones.
6. MEDIUM, `src/game/overlay.ts` (`wipe`): headless Chromium kept showing the brush card and the aims
   over the ending after the canvas was cleared.

Open, all in read-only kit files: the panel uses a border and a shadow together (the probe's one failed
check, `src/platform/shell.css`); the viewport tag turns off pinch zoom (`index.html`); a controller's
Start pauses but cannot resume, because the kit does not read the controller while paused.

### Not checked

Frame rate on a real graphics card, real phones, Safari and Firefox, a physical controller, a screen
reader, 200% zoom, forced colours, and the sound by ear (its level was measured).
