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

## Checks run (stage 2)

| Command or check | Result |
| --- | --- |
| `npm run build` | Pass: `source check: src/game is clean (21 files)`, Vite built `dist/` |
| `npx tsc --noEmit -p .` | Pass, no output |
| Headless day simulation (`test/scratch/sim.mjs`, not committed): the real game code bundled with esbuild and driven with a mocked kit at 20 steps a second, without rendering | See the next three rows |
| Untouched day | Ended at 399.1 s with `won: true`; time counter reached 7:30 pm; wildflowers bloomed after the rain |
| Sitting in the chair all day | Walked to the chair, sat (hint "Watch the valley"), ended at 309.1 s, `won: true` |
| Scripted play: paint, walk out, gather, feed | 2 trees painted; 5 acorns lying after 40 s; 13 gathered; squirrel fed 4 times and planted 4 trees; aims "Gather six acorns" and "Squirrel plants two trees" met with their messages; result lines all within 24 characters |
| Browser checks and the design probe (`taste.mjs`) | **Not run.** Playwright installed, but headless Chromium core-dumped at launch inside this machine's sandbox, so no screenshots, console check or rendered layout check at 320/390/1440 were made for this stage |

The simulation stubs the environment map (it needs a real GPU) and the audio and 2D canvas calls,
so it validates rules, timing and counts, not looks or sound. `index.html` now has a title,
description, `og:title`, `og:image` and favicon (inline SVG data, so no image files are added). The
publisher rebuilds from `src/game` with its own platform files and its own `index.html`.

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
