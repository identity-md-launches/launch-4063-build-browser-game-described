# Happy Little Trees

A calm 3D day in a log cabin studio, built on the Tokies game template below. Paint beside Bob Ross:
each tree, cloud, mountain and cabin dabbed on the canvas grows in the valley outside the window.

## What there is to do, and how it feeds itself

- **Paint.** Pick a brush, dip and mix colours, hold to grow a dab. It stands in the valley.
- **Gather.** Every full-grown tree out there drops an acorn now and then, which glints gold in the
  grass. Walk out of the door and over it to pick it up; it goes to the bowl by the window.
- **Feed the squirrel.** It visits the sill five times a day. Give it an acorn and, a few seconds
  later, it plants a new tree in the valley, which drops acorns of its own.
- **Watch the weather.** Painted clouds make the afternoon shower heavier; the rain shakes acorns
  loose five times as fast and wakes wildflowers (more for each cloud), then a rainbow comes out.
- Also: wash the brush, chat with Bob, sit in the rocking chair and let the day go by.

Four aims for the day are shown on the HUD (a card plus an `Aims` counter): paint a tree, cloud,
peak and cabin; mix three colours; gather six acorns; have the squirrel plant two trees. None is
needed and missing one costs nothing. The day lasts 5 to 7 minutes whatever the player does and
always ends at sunset with `kit.end({ won: true })` and six result lines. Design notes:
[DESIGN.md](DESIGN.md).

## Install, preview, rebuild

```bash
npm ci            # install the locked dependencies
npm run dev       # preview with hot reload at the address Vite prints
npm run build     # publisher's source check, then the static export in dist/
npx vite preview  # serve the built dist/ locally
```

`dist/` uses relative asset URLs (`base: './'`), so it works from any static host or sub-path.

## Checks run (stage 3)

Run on the final `dist/`. The browser was headless Chromium with software WebGL (SwiftShader), driven by
Playwright scripts in `test/scratch/` (not committed) that step the game's clock, so a whole day plays
in about a minute.

| Check | Result |
| --- | --- |
| `npm run build` | Pass: `source check: src/game is clean (24 files)`, Vite built `dist/` |
| `npx tsc --noEmit -p .` | Pass, no output |
| Keyboard and mouse, start to finish | Pass: painted 13 things of five kinds, mixed 5 colours, washed the brush, fed the squirrel, it planted a tree, gathered acorns on foot, sat in the chair, the day ended by itself at 309 s with `won: true`, "Play again" started afresh. Acorns fall at random, so a fixed, blind walk of 390 m found 8, 5, 3 and 2 of them in four runs; "Gather six acorns" was met in the run that found 8 and left open in the last |
| Touch, 390 by 844 | Pass: drag to look, Use to dip, hold Paint for a tree, Brush then a cloud, left stick walks, pause and resume |
| Controller (simulated) | Pass: X dips, RT paints, LT changes brush, stick walks, Start pauses. Start does not resume: the kit does not read the controller while paused, so Enter or a click does |
| Screenshots at 1280 by 720, 390 by 844, 844 by 390, title to end screen | Nothing overlaps the kit's pieces and nothing is cut off, after the fixes listed in DESIGN.md |
| Low quality with reduced motion, and medium quality | Both play to the end; low draws without shadows or post-processing and still reads |
| Console, page errors, requests | No errors and no request beyond the page's own files. One three.js notice about the kit's shadow type |
| Scene, high quality with 13 things painted | 384,000 to 576,000 triangles and 115 to 301 draw calls a frame, both shadow maps and the glow included; every lit surface textured (159 of 159) |
| Sound level, measured at the output | Never silent. RMS 0.019 on an untouched morning, 0.07 while painting, 0.11 in the evening; peak 0.60, no clipping |
| Design probe, `taste.mjs` | 15 of 16 checks pass. `chrome` fails on the kit panel's border and shadow together (`src/platform/shell.css`, read-only) |

**Not measured: frame rate on a real graphics card.** This machine has none. The game's own work takes
about 1 ms a frame here with drawing left out, and the kit lowers the resolution if the rate falls.
The sound was measured, not listened to. Real phones, Safari, Firefox and a physical controller were
not tried.

The publisher rebuilds from `src/game` with its own platform files and its own `index.html`. The
`og:image` there is inline SVG data, because no image files are allowed; many link previews will not
show it.

---

# About the template

A Vite + Three.js starting point for the browser games that launch on Tokies.
A game built on it runs in a sandboxed frame with no network, generates everything
it shows and plays in the browser, and works on keyboard and mouse, touch and controller.

One kit serves every kind of game. The brief of each job says which kind it is building
(an adventure, an arcade game, a joke game, a puzzle, a calm place, or whatever its
creator described) and with that how long a run is, how it ends and what it is scored on.

The sample game is Lamplight: a lamplighter crossing a fogbound ruin at night.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` first reads `src/game` the way the publisher will (`scan/check.mjs`) and
stops, naming the file, the line and the reason, if the publisher would refuse the source.
`npm run check` runs that reading alone. It takes a few seconds and uses no network.

## How it is split

- `src/platform/kit` is the platform kit. It owns the renderer, the frame loop, all
  input, the title, pause, settings, controls and end screens, the audio output and
  saved settings. It is read-only.
- `src/game` is the game: the world, the play, the look and the sound, plus
  `items.json`, the list of its items (empty for a new game). It is the only folder
  a build may change.
- `src/platform/kit/types.ts` is the contract between the two.
- `scan` is the publisher's reading of the source, for the build to run first. It is
  read-only, and the publisher runs its own copy whatever is here.
- `examples/items/src/game` is not part of any build. It holds the three files of the
  sample game that differ once it has items (`index.ts`, `robot.ts`, `items.json`),
  with every place items touch marked `ITEMS`, for a later items job to read. To run
  it, copy the three over `src/game`.

## Rules for anyone building on this

Read [TEMPLATE_RULES.md](TEMPLATE_RULES.md) first. In short:

- Change only `src/game/**`. Everything else is replaced with the original before
  the game is built and published, so edits elsewhere are thrown away.
- No asset files. Geometry, textures and sound are generated in code.
- No wallet access, no network requests, no links out, no storage, no new
  dependencies, no engine plumbing of its own. Games that try are rejected.
- The job's brief sets the shape of a run: how long it lasts, how it ends, and what
  happens to a player who does nothing. Where a brief says nothing, the shape is the
  sample's: 3D, a goal that can be won and lost, 3 to 8 minutes, and a player who does
  nothing loses within two minutes.
- A new game has no items: `src/game/items.json` is an empty list and nothing in
  the game is sold, locked or held back. Items (skins, perks, one paid continue)
  come only from a later items job, which is given the list. The host page sells
  them; the game only asks `kit.owns(id)` and handles `resume()`. The game is always
  fully playable with no item owned, and items never pay anything back.
- The source is read by machine before a game is shown: no page globals, no member
  looked up by a computed name, no `any`, no shader uniform set through
  `pass.uniforms` or `material.uniforms`, plain ASCII outside comments.
  TEMPLATE_RULES.md has the list, and `npm run build` runs the same reading.
- The game is scored for quality on the lines its brief names (for an adventure:
  world, play, feel, sound, presentation, fit) and must reach the bar on every one.
