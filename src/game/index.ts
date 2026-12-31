// Happy Little Trees: a five-minute day in a log cabin studio with Bob Ross.
//
// Pick a brush, mix a colour, dab it on the canvas, and what was painted grows
// in the valley outside the big window. Wash the brush, feed the squirrel, walk
// out among the trees, or sit in the rocking chair and let the day go by. At
// sunset the painting is hung on the wall. Nothing can go wrong.
//
// The day feeds itself: painted trees drop acorns in the valley; the player
// walks out and gathers them into the bowl; the squirrel eats one and plants
// a new tree, which drops acorns of its own. Painted clouds bring the
// afternoon shower, the rain shakes acorns loose and wakes wildflowers, and a
// rainbow follows. Four small aims for the day are shown, and none is needed.
//
// This file is the day itself: where the player is, what the hands do, the
// clock and the ending. The cabin is in studio.ts, the empty valley in
// terrain.ts, what gets painted in valley.ts and painting.ts, and the match
// between canvas and valley in lay.ts.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { buildAcorns } from './acorns';
import { layMist } from './air';
import { bobsPainting, daysPainted, keepPainting, oldPaintings, pastPaintings, titlePainting } from './archive';
import { createSound } from './audio';
import { buildBob } from './bob';
import { BRUSHES, buildBrushes } from './brushes';
import { LAKE, heightAt, lakeAt, placeOf, smooth, type Dab, type Kind } from './lay';
import { count, line, type Cue } from './lines';
import { Motes } from './motes';
import { clearOverlay, drawOverlay, type Aim } from './overlay';
import { PAINT_H, PAINT_W, drawPainting, growingDab, makeWash } from './painting';
import { BARE, PIGMENTS, lerpColour, mix, nameOf, type Colour } from './palette';
import { buildSky } from './sky';
import { buildSquirrel } from './squirrel';
import { BOB, CANVAS, CHAIR, buildStudio } from './studio';
import { buildTerrain } from './terrain';
import { makeRng, reflections } from './textures';
import { ROOM, buildValley } from './valley';
import { SHOWER, buildWeather } from './weather';

/** A day played at a walk lasts this long. */
const DAY_SECONDS = 390;
/** How much faster the day goes from the rocking chair... */
const SIT_SPEED = 1.8;
/** ...though no day is ever over in less than this. */
const SHORTEST_DAY = 300;
/** Acorns in the bowl at first light. */
const FIRST_ACORNS = 3;
const SAPLINGS: Colour[] = [{ r: 0.22, g: 0.42, b: 0.2 }, { r: 0.16, g: 0.36, b: 0.3 }, { r: 0.62, g: 0.4, b: 0.14 }, { r: 0.3, g: 0.5, b: 0.18 }];
const WILDFLOWERS: Colour[] = [{ r: 0.95, g: 0.55, b: 0.7 }, { r: 0.98, g: 0.85, b: 0.3 }, { r: 0.96, g: 0.95, b: 0.9 }, { r: 0.62, g: 0.45, b: 0.85 }, { r: 0.95, g: 0.45, b: 0.3 }];
const IN_ORDER = new Set<Cue>(['planted', 'drop', 'gather', 'squirrel']);
/** The aims for the day: what each asks, and how many of it. */
const AIMS = [
  { text: 'Tree, cloud, peak and cabin', goal: 4 },
  { text: 'Mix three colours', goal: 3 },
  { text: 'Gather six acorns', goal: 6 },
  { text: 'Squirrel plants two trees', goal: 2 },
];
const EYES = 1.62;
const START = { x: -0.42, z: 0.2, yaw: 0.02, pitch: -0.15 };
/** Where the painting is held just before it goes up on the wall. */
const FROM_BOB = new THREE.Vector3(-0.95, 1.08, 2.35);
/** How far a hand reaches, in metres: from the first step of the day, on any shape of screen, to every brush. */
const REACH = 4.4;
const DABS_PER_DIP = 9;
const MOST_PARTS = 6;
const CLEAN: Colour = { r: 0.86, g: 0.79, b: 0.66 };

interface Spot { at: THREE.Vector3; radius: number; reach: number }
type Target = Spot & ({ kind: 'pigment' | 'brush'; index: number } | { kind: 'water' | 'bowl' | 'squirrel' | 'chair' | 'bob' });

/** What is on one brush: parts of each pigment, and how much is left. */
interface HandBrush { parts: number[]; load: number }

function setup(kit: Kit): Game {
  layMist();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.05, 1300);
  kit.renderer.toneMappingExposure = 0.92;
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.7;

  const sky = buildSky(kit, scene);
  const terrain = buildTerrain(kit, scene);
  const motes = new Motes(kit.quality === 'low' ? 160 : 420);
  scene.add(motes.points);
  const valley = buildValley(kit, scene, motes);
  const makeBrushes = buildBrushes(kit);
  const studio = buildStudio(kit, scene, makeBrushes);
  const bob = buildBob(kit, makeBrushes()[0]);
  scene.add(bob.group);
  const squirrel = buildSquirrel(kit, scene);
  const sound = createSound(kit);
  const field = buildAcorns(kit, scene, motes, studio.bowl);
  const weather = buildWeather(kit, scene);

  // ---- canvases --------------------------------------------------------------
  const wash = makeWash(kit);
  const picture = (material: THREE.MeshStandardMaterial, scale: number): { draw: (dabs: Dab[]) => void; begin: (dabs: Dab[], dab: Dab) => void; live: (dab: Dab) => void } => {
    const canvas = kit.canvas2d(PAINT_W * scale, PAINT_H * scale);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    material.map = texture;
    // A little of its own light, so a painting reads in the shade of the room.
    material.emissive.set(0xffffff);
    material.emissiveMap = texture;
    material.emissiveIntensity = 0.36;
    let growing: ReturnType<typeof growingDab> | null = null;
    return {
      draw(list) { drawPainting(canvas, wash, list); texture.needsUpdate = true; },
      begin(list, dab) { growing = growing ?? growingDab(kit, canvas, wash); growing.begin(list, dab); },
      live(dab) { growing?.draw(dab); texture.needsUpdate = true; },
    };
  };
  const mine = picture(studio.canvas.material, 1);
  const his = picture(studio.bobCanvas, 0.6);
  const past = studio.gallery.map((g) => picture(g.material, 0.5));
  const bobDabs = bobsPainting();
  let bobShown = -1;
  const hangGallery = (): void => {
    const own = pastPaintings(kit);
    const paintings = [...own, ...oldPaintings().slice(own.length)];
    past.forEach((wall, i) => { if (i < paintings.length) wall.draw(paintings[i]); });
  };

  // ---- hands -----------------------------------------------------------------
  const held = makeBrushes();
  const heldRoot = new THREE.Group();
  for (const brush of held) heldRoot.add(brush.group);
  scene.add(heldRoot);
  const acorn = field.model();
  scene.add(acorn);

  // ---- the day ---------------------------------------------------------------
  const UP = new THREE.Vector3(0, 1, 0);
  const player = new THREE.Vector3(START.x, 0, START.z);
  const velocity = new THREE.Vector3();
  const forward = new THREE.Vector3();
  const side = new THREE.Vector3();
  const above = new THREE.Vector3();
  const scratch = new THREE.Vector3();
  const local = new THREE.Vector3();
  const contact = new THREE.Vector3();
  const reachAt = new THREE.Vector3();
  const tipHand = new THREE.Vector3();
  const handle = new THREE.Vector3();
  const turnA = new THREE.Quaternion();
  const turnB = new THREE.Quaternion();
  const lookAt = new THREE.Vector3();
  const viewSize = new THREE.Vector2();
  const rand = makeRng(Math.floor(performance.now()) + 11);

  const targets: Target[] = [
    ...studio.pigments.map((at, index): Target => ({ kind: 'pigment', index, at, radius: 0.07, reach: REACH })),
    ...studio.rack.map(({ at }, index): Target => ({ kind: 'brush', index, at, radius: 0.085, reach: REACH })),
    { kind: 'water', at: studio.water.at, radius: 0.11, reach: REACH },
    { kind: 'bowl', at: studio.bowl, radius: 0.13, reach: REACH },
    { kind: 'squirrel', at: squirrel.at, radius: 0.26, reach: REACH },
    { kind: 'chair', at: new THREE.Vector3(CHAIR.x, 0.75, CHAIR.z), radius: 0.5, reach: 2.8 },
    { kind: 'bob', at: new THREE.Vector3(BOB.x, 1.6, BOB.z), radius: 0.36, reach: 3.6 },
  ];

  const freshBrushes = (): HandBrush[] => BRUSHES.map(() => ({ parts: PIGMENTS.map(() => 0), load: 0 }));
  let dabs: Dab[] = [];
  let brushes = freshBrushes();
  let current = 0;
  let yaw = START.yaw;
  let pitch = START.pitch;
  let eyeY = EYES;
  let stride = 0;
  let bobbing = 0;
  let clock = 0;
  let time = 0;
  let day = 0;
  let sitting = false;
  let carrying = false;
  let ending = -1;
  let over = false;
  let score = 0;
  let progress = 0;
  let fed = 0;
  let washed = 0;
  let dips = 0;
  let walked = 0;
  let mixes = new Set<string>();
  let kindsSeen = new Set<Kind>();
  let said = new Set<Cue>();
  let talkFor = 0;
  let quietIn = 20;
  let grow = -1; // seconds the brush has been held down, or -1
  let growSize = 0;
  let growAt = { u: 0, v: 0, seed: 1 };
  let redrawIn = 0;
  let touch = 0; // 0 brush in hand, 1 brush at what it is reaching for
  let reachFor = 0;
  let shaking = 0;
  let rinsing = 0;
  let endMix = 0;
  let lastMood = 'away';
  let acorns = FIRST_ACORNS;
  let gathered = 0;
  let planted = 0;
  let plantIn = -1;
  let bloomed = 0;
  let aimsMet = AIMS.map(() => false);
  let aimGlow = AIMS.map(() => 0);
  let murk: Colour = { r: 0.75, g: 0.86, b: 0.89 };

  const colourOf = (brush: HandBrush): Colour => mix(brush.parts);
  /** What the brush would leave now: the mix, going pale as the paint runs out. */
  const paintOf = (brush: HandBrush): Colour => (brush.load <= 0 ? BARE : lerpColour(BARE, colourOf(brush), Math.min(1, 0.35 + brush.load * 2.2)));
  const countOf = (kind: Kind): number => dabs.reduce((n, dab) => n + (dab.kind === kind ? 1 : 0), 0);

  const speak = (cue: Cue, urgent = false): void => {
    if (!urgent && talkFor > 0.6) return;
    // Lines that tell a small story in order start at their first; the rest start anywhere.
    const text = line(cue, IN_ORDER.has(cue) ? 0 : Math.floor(rand() * count(cue)));
    const seconds = 2.4 + text.length * 0.055;
    kit.hud.say(`Bob: ${text}`, seconds);
    talkFor = seconds - 0.8;
    quietIn = 22 + rand() * 12;
    sound.play('voice', Math.floor(rand() * 3));
    said.add(cue);
  };
  const once = (cue: Cue): void => { if (!said.has(cue)) speak(cue, true); };

  const dyeBrushes = (): void => {
    held.forEach((brush, i) => {
      const hand = brushes[i];
      const c = hand.load > 0 ? lerpColour(CLEAN, colourOf(hand), Math.min(1, 0.4 + hand.load)) : CLEAN;
      brush.tip.color.setRGB(c.r, c.g, c.b, THREE.SRGBColorSpace);
      studio.rack[i].model.tip.color.copy(brush.tip.color);
      brush.group.visible = i === current;
      studio.rack[i].model.group.visible = i !== current;
    });
    const hand = brushes[current];
    const c = hand.load > 0 ? colourOf(hand) : { r: 0.8, g: 0.68, b: 0.5 };
    studio.puddle.color.setRGB(c.r, c.g, c.b, THREE.SRGBColorSpace);
  };
  const cloudWater = (c: Colour): void => {
    murk = c;
    studio.water.material.color.setRGB(c.r, c.g, c.b, THREE.SRGBColorSpace);
  };

  const reach = (at: THREE.Vector3, seconds: number): void => { reachAt.copy(at); reachFor = seconds; };

  const pick = (index: number): void => {
    current = index;
    sound.play('pick');
    dyeBrushes();
  };

  const dip = (index: number): void => {
    const hand = brushes[current];
    if (hand.load <= 0) hand.parts.fill(0);
    hand.parts[index] += 1;
    const total = hand.parts.reduce((a, b) => a + b, 0);
    if (total > MOST_PARTS) hand.parts = hand.parts.map((p) => (p * MOST_PARTS) / total);
    hand.load = 1;
    dips += 1;
    reach(studio.pigments[index], 0.34);
    sound.play('dip', index);
    dyeBrushes();
    if (hand.parts.filter((p) => p > 0.2).length > 1) {
      const name = nameOf(colourOf(hand));
      if (!mixes.has(name)) {
        mixes.add(name);
        score += 15;
        if (mixes.size === 1) once('mixed'); else if (rand() < 0.3) speak('mixed');
      }
    } else if (dips === 1) once('dip');
  };

  const rinse = (): void => {
    const hand = brushes[current];
    if (hand.load > 0) {
      cloudWater(lerpColour(murk, colourOf(hand), 0.3));
      washed += 1;
      if (washed <= 10) score += 5;
      if (washed === 1 || rand() < 0.4) speak('wash', washed === 1);
    }
    hand.parts.fill(0);
    hand.load = 0;
    rinsing = 0.85;
    shaking = 0;
    reach(studio.water.at, 0.85);
    sound.play('rinse');
    dyeBrushes();
  };

  const newDab = (colour: Colour): Dab => ({ kind: BRUSHES[current].kind, u: growAt.u, v: growAt.v, size: growSize, colour, seed: growAt.seed });
  const finishDab = (): void => {
    const hand = brushes[current];
    const kind = BRUSHES[current].kind;
    const base = paintOf(hand);
    const vary = (c: number): number => Math.min(1, Math.max(0, c + (rand() - 0.5) * 0.05));
    const dab = newDab({ r: vary(base.r), g: vary(base.g), b: vary(base.b) });
    // A full valley: the new one goes over the oldest of its kind.
    const full = countOf(kind) >= ROOM[kind];
    if (full) dabs.splice(dabs.findIndex((d) => d.kind === kind), 1);
    dabs.push(dab);
    const place = valley.add(dab);
    if (full) mine.draw(dabs); else mine.live(dab);
    const clean = hand.load <= 0;
    hand.load = Math.max(0, hand.load - 1 / DABS_PER_DIP);
    if (hand.load < 0.01) hand.load = 0;
    dyeBrushes();
    score += 10 + (kindsSeen.has(kind) ? 0 : 40);
    kindsSeen.add(kind);
    sound.play(kind === 'mountain' ? 'big' : 'set', dabs.length * 2 + current);
    for (let i = 0; i < 16; i += 1) {
      motes.add({ x: contact.x + (rand() - 0.5) * 0.1, y: contact.y + (rand() - 0.5) * 0.1, z: contact.z + 0.03, vx: (rand() - 0.5) * 0.3, vy: rand() * 0.25, vz: rand() * 0.2, life: 0.9, size: 0.012, r: base.r * 1.3, g: base.g * 1.3, b: base.b * 1.3, fall: 0.3 });
      if (place.d < 200) motes.add({ x: place.x + (rand() - 0.5) * place.wide, y: place.y + rand() * place.tall, z: place.z + 0.5, vy: 0.5, life: 1.6 + rand(), size: place.d * 0.006, r: 1.5, g: 1.35, b: 0.9, alpha: 0.7, wander: 3 });
    }
    const cue: Cue = clean ? 'misty' : place.afloat ? 'afloat' : kind === 'tree' ? place.species : kind;
    if (!said.has(cue)) speak(cue, true); else if (rand() < 0.16) speak(cue);
  };

  const sit = (): void => {
    sitting = true;
    velocity.set(0, 0, 0);
    yaw = CHAIR.yaw;
    pitch = -0.02;
    sound.play('creak');
    speak('sit', true);
  };
  const stand = (): void => {
    sitting = false;
    player.set(CHAIR.x - 0.75, 0, CHAIR.z - 0.2);
    sound.play('creak');
  };

  /** A small burst of light where something just happened. */
  const sparkle = (at: THREE.Vector3, spread: number, n: number, c: Colour, rise = 0.4): void => {
    for (let i = 0; i < n; i += 1) motes.add({ x: at.x + (rand() - 0.5) * spread, y: at.y + rand() * spread, z: at.z + (rand() - 0.5) * spread, vx: (rand() - 0.5) * rise, vy: rand() * rise + rise * 0.5, vz: (rand() - 0.5) * rise, life: 1 + rand() * 0.8, size: Math.max(0.012, spread * 0.12), r: c.r, g: c.g, b: c.b, alpha: 0.85, wander: spread * 0.3 });
  };
  const placed = new THREE.Vector3();
  /** A spot of open ground in the valley, as a dab of this kind, or null. */
  const openGround = (kind: Kind, colour: Colour, size: number): Dab | null => {
    for (let tries = 0; tries < 12; tries += 1) {
      const dab: Dab = { kind, u: 0.1 + rand() * 0.8, v: 0.03 + rand() * 0.2, size, colour, seed: Math.floor(rand() * 900) + 1 };
      const place = placeOf(dab);
      if (!place.afloat && place.d < 75) return dab;
    }
    return null;
  };
  /** The squirrel buries its acorn, and up comes a tree nobody painted. */
  const plantTree = (): void => {
    const dab = openGround('tree', SAPLINGS[Math.floor(rand() * SAPLINGS.length)], 0.2 + rand() * 0.45);
    if (!dab) return;
    const place = valley.add(dab);
    planted += 1;
    score += 40;
    sparkle(placed.set(place.x, place.y + 0.4, place.z), place.tall * 0.5, 40, { r: 1.6, g: 2, b: 0.9 }, 1.2);
    sound.play('plant');
    speak('planted', planted === 1);
  };
  /** After the shower: wildflowers, more of them for every cloud painted. */
  const bloom = (): void => {
    const n = Math.min(7, 2 + countOf('cloud'));
    for (let i = 0; i < n; i += 1) {
      const dab = openGround('flowers', WILDFLOWERS[Math.floor(rand() * WILDFLOWERS.length)], 0.3 + rand() * 0.5);
      if (!dab) continue;
      const place = valley.add(dab);
      sparkle(placed.set(place.x, place.y + 0.2, place.z), place.wide * 0.5, 14, { r: 2, g: 1.6, b: 1.8 }, 0.6);
    }
    bloomed = n;
    sound.play('plant');
    speak(countOf('cloud') > 0 ? 'bloom' : 'sprout', true);
  };

  /** How far along each aim is now. */
  const aimCounts = (): number[] => [
    (['tree', 'cloud', 'mountain', 'cabin'] as Kind[]).filter((k) => kindsSeen.has(k)).length,
    mixes.size,
    gathered,
    planted,
  ];
  const aimsDone = (): number => aimsMet.filter((m) => m).length;
  const checkAims = (): void => {
    const counts = aimCounts();
    AIMS.forEach((aim, i) => {
      if (aimsMet[i] || counts[i] < aim.goal) return;
      aimsMet[i] = true;
      aimGlow[i] = 1;
      score += 100;
      sound.play('aim');
      const text = `Aim met: ${aim.text}. Bob: ${line('aim')}`;
      kit.hud.say(text, 4.5);
      talkFor = 4;
      sparkle(placed.copy(camera.position).addScaledVector(forward, 1.1), 0.7, 30, { r: 2.4, g: 1.6, b: 0.5 }, 0.5);
    });
  };

  const act = (target: Target): void => {
    if (target.kind === 'pigment') dip(target.index);
    else if (target.kind === 'brush') pick(target.index);
    else if (target.kind === 'water') rinse();
    else if (target.kind === 'bowl') {
      if (acorns > 0) { carrying = !carrying; sound.play('nut'); reach(studio.bowl, 0.3); } else speak('empty', true);
    }
    else if (target.kind === 'chair') sit();
    else if (target.kind === 'bob') speak('hello', true);
    else if (squirrel.mood === 'waiting') {
      sound.play('chirp');
      if (acorns <= 0) { speak('empty', true); return; }
      carrying = false;
      acorns -= 1;
      fed += 1;
      score += 30;
      squirrel.feed();
      // Off it goes with what it does not eat, to bury it out in the meadow.
      plantIn = 8;
      sound.play('crunch');
      sparkle(squirrel.at, 0.12, 14, { r: 1.8, g: 1.3, b: 0.6 });
      speak('fed', true);
    }
  };

  const describe = (target: Target): string => {
    if (target.kind === 'pigment') {
      const hand = brushes[current];
      return `${hand.load > 0 && hand.parts.some((p, i) => p > 0 && i !== target.index) ? 'Mix in' : 'Dip in'} ${PIGMENTS[target.index].name}`;
    }
    if (target.kind === 'brush') return `${BRUSHES[target.index].name}: ${BRUSHES[target.index].paints}`;
    if (target.kind === 'water') return brushes[current].load > 0 ? 'Wash the brush' : 'Swish a clean brush';
    if (target.kind === 'bowl') return carrying ? 'Put the acorn back' : acorns > 0 ? `Take an acorn (${acorns} in the bowl)` : 'Empty: trees outside drop acorns';
    if (target.kind === 'chair') return 'Sit and watch the day go by';
    if (target.kind === 'bob') return 'Chat with Bob';
    return acorns > 0 ? 'Give it an acorn to plant' : 'Say hello. It would like an acorn';
  };

  /** Where the crosshair meets the canvas on the easel, or null. */
  const aimCanvas = (): { u: number; v: number; d: number } | null => {
    const group = studio.canvas.group;
    group.worldToLocal(local.copy(camera.position));
    group.worldToLocal(scratch.copy(camera.position).add(forward)).sub(local);
    if (local.z < 0.03 || scratch.z > -0.05) return null;
    const d = (0.022 - local.z) / scratch.z;
    const u = (local.x + scratch.x * d) / CANVAS.wide + 0.5;
    const v = (local.y + scratch.y * d) / CANVAS.tall + 0.5;
    return d > REACH || u < 0.01 || u > 0.99 || v < 0.01 || v > 0.99 ? null : { u, v, d };
  };

  const aimTarget = (limit: number): Target | null => {
    let best: Target | null = null;
    let least = 1;
    for (const target of targets) {
      if (target.kind === 'brush' && target.index === current) continue;
      if (target.kind === 'squirrel' && squirrel.mood !== 'waiting') continue;
      scratch.copy(target.at).sub(camera.position);
      const d = scratch.length();
      if (d > target.reach || d > limit) continue;
      const angle = Math.acos(Math.min(1, scratch.dot(forward) / d)) / (Math.atan(target.radius / d) + 0.022);
      if (angle < least) { least = angle; best = target; }
    }
    return best;
  };

  const floorAt = (x: number, z: number): number => (Math.abs(x) < 5.35 && z > -5.86 && z < 4.3 ? 0 : heightAt(x, z));

  const walk = (dt: number, input: InputState): void => {
    const outside = player.z < -4.2 || Math.abs(player.x) > 5.3 || player.z > 4.3;
    const speed = outside ? 4.3 : 2.5;
    const ease = 1 - Math.exp(-dt * 9);
    velocity.x += ((-Math.sin(yaw) * input.move.y + Math.cos(yaw) * input.move.x) * speed - velocity.x) * ease;
    velocity.z += ((-Math.cos(yaw) * input.move.y - Math.sin(yaw) * input.move.x) * speed - velocity.z) * ease;
    const fromX = player.x;
    const fromZ = player.z;
    player.x += velocity.x * dt;
    player.z += velocity.z * dt;
    const r = 0.27;
    for (const s of studio.solids) {
      const nx = Math.max(s.x0, Math.min(s.x1, player.x));
      const nz = Math.max(s.z0, Math.min(s.z1, player.z));
      const dx = player.x - nx;
      const dz = player.z - nz;
      const d = Math.hypot(dx, dz);
      if (d >= r) continue;
      if (d > 0.0001) { player.x = nx + (dx / d) * r; player.z = nz + (dz / d) * r; continue; }
      // Inside it: out by the nearest side.
      const ways = [player.x - s.x0, s.x1 - player.x, player.z - s.z0, s.z1 - player.z];
      const least = Math.min(...ways);
      if (least === ways[0]) player.x = s.x0 - r;
      else if (least === ways[1]) player.x = s.x1 + r;
      else if (least === ways[2]) player.z = s.z0 - r;
      else player.z = s.z1 + r;
    }
    if (outside) {
      for (const b of valley.blocks(player.x, player.z)) {
        const d = Math.hypot(player.x - b.x, player.z - b.z) || 0.01;
        if (d < b.r + r) { player.x = b.x + ((player.x - b.x) / d) * (b.r + r); player.z = b.z + ((player.z - b.z) / d) * (b.r + r); }
      }
      const lake = lakeAt(player.x, player.z);
      if (lake < 1.12) { player.x = LAKE.x + ((player.x - LAKE.x) * 1.12) / lake; player.z = -LAKE.d + ((player.z + LAKE.d) * 1.12) / lake; }
      player.x = Math.max(-36, Math.min(36, player.x));
      player.z = Math.max(-66, Math.min(9, player.z));
    }
    const moved = Math.hypot(player.x - fromX, player.z - fromZ);
    walked += moved;
    stride += moved;
    bobbing += moved * 4.4;
    if (stride > (outside ? 1.15 : 0.82)) { stride = 0; sound.play(outside && player.z < -5.86 ? 'grass' : 'step'); }
    if (player.z < -12) once('outside');
    if (outside) {
      for (const at of field.gather(player.x, player.z)) {
        acorns += 1;
        gathered += 1;
        score += 10;
        sound.play('gather', gathered);
        sparkle(at.setY(at.y + 0.2), 0.4, 22, { r: 2.4, g: 1.7, b: 0.6 }, 0.9);
        if (gathered === 1) speak('gather', true);
        else if (talkFor <= 0.6) { kit.hud.say(`Acorn gathered. ${acorns} for the squirrel`, 2.2); talkFor = 1.6; }
      }
    }
  };

  /** One gentle suggestion at a time. Nothing depends on following it. */
  const objective = (): string => {
    if (ending >= 0) return 'The day is done';
    if (sitting) return 'Watch the valley';
    if (carrying && squirrel.mood === 'waiting') return 'Offer the squirrel its acorn';
    const trees = countOf('tree');
    if (dips === 0 && dabs.length === 0) return 'Dip your brush in a colour';
    if (trees === 0) return current === 0 ? 'Dab a tree on your canvas' : 'Fan brush: dab a tree';
    if (trees < 3) return `Give that tree a friend: ${trees} of 3`;
    if (squirrel.mood === 'waiting' && fed === 0) return acorns > 0 ? 'Give the squirrel an acorn' : 'Gather an acorn for the squirrel';
    if (countOf('cloud') === 0) return 'Round brush: float a cloud';
    if (gathered === 0 && field.lying > 0) return 'Out the door: gather a fallen acorn';
    if (weather.rain > 0.15) return 'Listen to the rain on the roof';
    if (countOf('mountain') === 0) return 'Palette knife: raise a mountain';
    if (mixes.size === 0) return 'Mix two colours on one brush';
    if (countOf('cabin') === 0) return 'Liner brush: build a cabin';
    if (washed === 0) return 'Wash your brush in the jar';
    if (weather.bow > 0.4) return 'Look out: a rainbow';
    const next = AIMS.findIndex((_, i) => !aimsMet[i]);
    if (next >= 0 && day < 0.9) return `Aim: ${AIMS[next].text.toLowerCase()}`;
    return day > 0.86 ? 'Enjoy the last of the light' : 'Paint whatever makes you smile';
  };

  const clockText = (): string => {
    const minutes = Math.floor((7 + day * 12.5) * 6 + 0.001) * 10;
    const h = Math.floor(minutes / 60);
    return `${((h + 11) % 12) + 1}:${String(minutes % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
  };

  /** Puts the brush and the acorn where the hands are: in view, or out at whatever is being touched. */
  const placeHands = (dt: number, hovering: boolean): void => {
    const visible = ending < 0 && !over && !sitting;
    heldRoot.visible = visible;
    acorn.visible = visible && carrying;
    if (!visible) return;
    side.crossVectors(forward, UP).normalize();
    above.crossVectors(side, forward);
    const narrow = camera.aspect < 0.8 ? 0.55 : 1;
    const swing = kit.reducedMotion ? 0 : 0.006;
    const swayX = Math.sin(bobbing * 0.5) * swing;
    const swayY = Math.abs(Math.cos(bobbing * 0.5)) * swing;
    const jolt = shaking > 0 && !kit.reducedMotion ? Math.sin(clock * 74) * 0.018 : 0;
    tipHand.copy(camera.position).addScaledVector(forward, 0.52).addScaledVector(side, 0.2 * narrow + swayX + jolt).addScaledVector(above, -0.105 - swayY);
    const wants = reachFor > 0 || hovering;
    touch += ((wants ? 1 : 0) - touch) * (1 - Math.exp(-dt * (wants ? 15 : 11)));
    if (reachFor > 0) { contact.copy(reachAt); contact.y += 0.02; }
    heldRoot.position.copy(tipHand).lerp(contact, touch);
    if (grow >= 0) {
      const small = 0.012 + growSize * 0.02;
      heldRoot.position.addScaledVector(side, Math.sin(clock * 15) * small).addScaledVector(above, Math.cos(clock * 19) * small);
    } else if (rinsing > 0) {
      heldRoot.position.x += Math.sin(clock * 15) * 0.03 * touch;
      heldRoot.position.z += Math.cos(clock * 15) * 0.03 * touch;
    } else if (hovering && reachFor <= 0) heldRoot.position.addScaledVector(forward, -0.05 * touch);
    handle.set(0, 0, 0).addScaledVector(forward, -0.55).addScaledVector(side, 0.32).addScaledVector(above, -0.76).normalize();
    turnA.setFromUnitVectors(UP, handle);
    handle.set(0, 0, 0).addScaledVector(forward, -0.62).addScaledVector(side, 0.52).addScaledVector(above, reachFor > 0 ? 0.5 : -0.46).normalize();
    turnB.setFromUnitVectors(UP, handle);
    heldRoot.quaternion.copy(turnA).slerp(turnB, touch);
    heldRoot.scale.setScalar(1 + touch * 0.5);
    if (acorn.visible) acorn.position.copy(camera.position).addScaledVector(forward, 0.42).addScaledVector(side, -0.17 * narrow - swayX).addScaledVector(above, -0.12 - swayY);
  };

  /** Everything that moves whether or not a day is being played. */
  const animate = (dt: number): void => {
    clock += dt;
    weather.update(dt, day, countOf('cloud'), camera.position);
    sky.set(day, clock, camera.position, { gloom: weather.rain * 0.9, mist: 1 - smooth(0.03, 0.13, day) });
    terrain.update(clock, sky.light);
    valley.update(dt, clock, day, sky.light, weather.rain);
    studio.update(clock, day, sky.light, sitting ? 1 : 0.1, sky.sunDirection, weather.rain);
    talkFor = Math.max(0, talkFor - dt);
    bob.update(dt, { clock, talking: talkFor > 0, waving: ending >= 0 || over, guest: camera.position });
    const shown = Math.floor(day * 15);
    if (shown !== bobShown) { bobShown = shown; his.draw(bobDabs.slice(0, shown)); }
    // Sparks off the logs (the flames themselves are in air.ts).
    if (camera.position.z > -5 && Math.random() < dt * 7) motes.add({ x: (Math.random() - 0.5) * 0.5, y: 0.3 + Math.random() * 0.2, z: 3.42 + Math.random() * 0.12, vx: (Math.random() - 0.5) * 0.2, vy: 0.5 + Math.random() * 0.6, life: 0.6 + Math.random() * 0.7, size: 0.014, r: 5, g: 1.7 + Math.random(), b: 0.3, wander: 2.2 });
    const wild = camera.position.z < -4.4 && kit.quality !== 'low';
    // Out in the meadow: seeds on the breeze by day, and drops that burst in the grass while it rains.
    if (wild && day < 0.9 && weather.rain < 0.05 && Math.random() < dt * 9) motes.add({ x: camera.position.x + (Math.random() - 0.5) * 18, y: camera.position.y - 0.8 + Math.random() * 3.5, z: camera.position.z + (Math.random() - 0.5) * 18, vx: 0.35, vy: 0.03, vz: 0.1, life: 7, size: 0.03, r: 1.3, g: 1.25, b: 1.05, alpha: 0.7, wander: 0.5 });
    if (wild && weather.rain > 0.08 && Math.random() < dt * 70 * weather.rain) {
      const x = camera.position.x + (Math.random() - 0.5) * 12;
      const z = camera.position.z + (Math.random() - 0.5) * 12;
      if (z < -6.4) motes.add({ x, y: heightAt(x, z) + 0.06, z, vy: 0.9, life: 0.28, size: 0.04, grow: 0.1, r: 0.85, g: 0.95, b: 1, alpha: 0.5, fall: 6 });
    }
    // Dust in the light by the window, and fireflies over the meadow at dusk.
    if (Math.random() < dt * 5) motes.add({ x: (Math.random() - 0.5) * 5, y: 0.5 + Math.random() * 2, z: -3.4 + Math.random() * 4, vx: 0.02, vy: -0.01, life: 7, size: 0.009, r: 1.1, g: 1, b: 0.8, alpha: (0.4 * sky.light.bright) / 3, wander: 0.05 });
    if (day > 0.84 && Math.random() < dt * 14) {
      const d = 9 + Math.random() * 26;
      const x = (Math.random() - 0.5) * (12 + d * 1.2);
      motes.add({ x, y: heightAt(x, -d) + 0.4 + Math.random() * 1.6, z: -d, life: 4, size: 0.1, r: 3, g: 2.6, b: 0.8, alpha: 0.9, wander: 2.4 });
    }
    kit.renderer.getDrawingBufferSize(viewSize);
    motes.update(dt, viewSize.y, camera.fov);
  };

  const outsideness = (): number => (camera.position.z < -4 ? 1 : Math.max(0.12, 0.5 - Math.hypot(camera.position.x, camera.position.z + 3.6) * 0.09));
  const nearFire = (): number => Math.max(0, 1 - Math.hypot(camera.position.x, camera.position.z - 3.2) / 7) * (camera.position.z < -4 ? 0.1 : 1);

  const putOnEasel = (): void => {
    const { group, easel, frame } = studio.canvas;
    group.position.copy(easel.position);
    group.quaternion.copy(easel.turn);
    group.updateMatrixWorld(true);
    frame.visible = false;
  };

  const finish = (): void => {
    over = true;
    progress = 1;
    keepPainting(kit, dabs);
    const total = dabs.length;
    kit.end({
      won: true,
      title: total > 0 ? 'Your painting is on the wall' : 'A quiet day by the window',
      reason: total === 0
        ? 'You kept Bob company and watched the rain go by. The valley will be here tomorrow.'
        : `The sun is down, the fire is warm, and ${total === 1 ? 'the thing you painted is' : total === 2 ? 'both things you painted are' : `all ${total} things you painted are`} still out there in the valley${planted > 0 ? ', with the squirrel\'s trees' : ''}.`,
      results: [
        { label: 'Happy little trees', value: String(countOf('tree')) },
        { label: 'Clouds and peaks', value: String(countOf('cloud') + countOf('mountain')) },
        { label: 'Colours mixed', value: String(mixes.size) },
        { label: 'Acorns gathered', value: String(gathered) },
        { label: 'Squirrel-grown trees', value: String(planted) },
        { label: 'Aims met', value: `${aimsDone()}/${AIMS.length}` },
      ],
    });
  };

  const placeEndCamera = (): void => {
    // The end screen stands over part of the view: the painting goes beside it on a wide view, above it on an upright one.
    const narrow = camera.aspect < 0.9;
    const aside = narrow ? 0 : camera.aspect > 1.95 ? 1.45 : 0.95;
    camera.position.set(-0.3, 1.68, narrow ? -1.2 - endMix * 0.8 : -0.9);
    lookAt.set(endMix * aside, 1.86 - endMix * (narrow ? 2.75 : 0.05), 3.2);
    camera.lookAt(lookAt);
  };

  /** The end of the day: the light goes, the painting comes off the easel and goes up over the fire. */
  const playEnding = (dt: number): void => {
    const before = ending;
    ending += dt;
    const { group, wall, frame } = studio.canvas;
    if (before < 3.2 && ending >= 3.2) {
      sitting = false;
      bob.group.position.set(-1.8, 0, 2.3);
      bob.group.rotation.y = 2.7;
      speak(dabs.length > 0 ? 'hang' : 'blank', true);
      frame.visible = true;
    }
    if (ending >= 3.2) {
      // With reduced motion the painting is simply there once the light comes back.
      const t = kit.reducedMotion ? 1 : Math.min(1, Math.max(0, (ending - 3.6) / 3));
      const s = t * t * (3 - 2 * t);
      // Up from beside Bob, who has carried it over in the dark, and onto its nail.
      group.position.lerpVectors(FROM_BOB, wall.position, s);
      group.position.z -= Math.sin(s * Math.PI) * 0.35;
      group.quaternion.copy(wall.turn);
      group.rotateZ((1 - s) * 0.12);
      if (before < 6.4 && ending >= 6.4) sound.play('hang');
      endMix = 0;
      placeEndCamera();
    }
    progress = Math.max(progress, 0.96 + Math.min(0.039, ending * 0.0044));
    if (ending >= 9) finish();
  };

  const placePlayerCamera = (dt: number): void => {
    if (sitting) {
      camera.position.set(CHAIR.x - 0.02, 1.16 + (kit.reducedMotion ? 0 : Math.sin(clock * 1.5) * 0.012), CHAIR.z);
      eyeY = EYES;
    } else {
      eyeY += (floorAt(player.x, player.z) + EYES - eyeY) * (1 - Math.exp(-dt * 9));
      camera.position.set(player.x, eyeY + (kit.reducedMotion ? 0 : Math.sin(bobbing) * 0.013), player.z);
    }
    camera.rotation.set(pitch, yaw, 0, 'YXZ');
    camera.updateMatrixWorld(true);
    camera.getWorldDirection(forward);
  };

  const placeTitleCamera = (): void => {
    const drift = kit.reducedMotion ? 0 : Math.sin(clock * 0.09) * 0.18;
    if (camera.aspect < 0.9) {
      camera.position.set(-0.3 + drift, 1.75, 2.1);
      lookAt.set(-1.5 + drift, 0.85, -4);
    } else {
      camera.position.set(1.7 + drift, 1.62, 1.75);
      lookAt.set(-3.3 + drift, 1.42, -3.2);
    }
    camera.lookAt(lookAt);
  };

  // ---- drawing ---------------------------------------------------------------
  let composer: EffectComposer | null = null;
  let composedAt = '';
  const render = (renderer: THREE.WebGLRenderer): void => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(viewSize);
    if (!composer) {
      const target = new THREE.WebGLRenderTarget(viewSize.x, viewSize.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      // One mirror-bright pixel would spread through the glow and white out a corner: hold every pixel to a range first.
      composer.addPass(new ShaderPass(new THREE.ShaderMaterial({
        uniforms: { tDiffuse: { value: null } },
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        // The corners fall away a little too, as they do through a lens, which keeps the eye in the middle.
        fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; float hold(float c) { return c > 0.0 ? min(c, 6.0) : 0.0; } void main() { vec4 c = texture2D(tDiffuse, vUv); vec2 p = vUv - 0.5; float lens = 1.0 - 0.55 * dot(p, p); gl_FragColor = vec4(vec3(hold(c.r), hold(c.g), hold(c.b)) * lens, 1.0); }',
      })));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(viewSize.x / 2, viewSize.y / 2), 0.32, 0.6, 1.15));
      composer.addPass(new OutputPass());
    }
    const key = `${viewSize.x}x${viewSize.y}`;
    if (key !== composedAt) {
      composedAt = key;
      // The composer multiplies by the pixel ratio itself, and viewSize is in real pixels already.
      const ratio = renderer.getPixelRatio();
      composer.setSize(viewSize.x / ratio, viewSize.y / ratio);
    }
    composer.render();
  };

  const game: Game = {
    scene, camera, render,
    start() {
      dabs = [];
      brushes = freshBrushes();
      mixes = new Set();
      kindsSeen = new Set();
      said = new Set();
      current = 0; yaw = START.yaw; pitch = START.pitch; eyeY = EYES; stride = 0;
      time = 0; day = 0; sitting = false; carrying = false; ending = -1; over = false;
      score = 0; progress = 0; fed = 0; washed = 0; dips = 0; walked = 0;
      grow = -1; touch = 0; reachFor = 0; shaking = 0; rinsing = 0; endMix = 0; bobShown = -1;
      acorns = FIRST_ACORNS; gathered = 0; planted = 0; plantIn = -1; bloomed = 0;
      aimsMet = AIMS.map(() => false); aimGlow = AIMS.map(() => 0);
      field.clear();
      // An upright phone sees less to each side, so its day starts a few steps further back.
      player.set(START.x, 0, START.z + (camera.aspect < 0.8 ? 1.15 : 0));
      velocity.set(0, 0, 0);
      cloudWater({ r: 0.75, g: 0.86, b: 0.89 });
      bob.group.position.set(BOB.x, 0, BOB.z);
      bob.group.rotation.y = BOB.yaw;
      valley.clear();
      motes.clear();
      squirrel.reset();
      lastMood = 'away';
      putOnEasel();
      hangGallery();
      mine.draw(dabs);
      dyeBrushes();
      kit.hud.crosshair(true);
      placePlayerCamera(1);
      speak(daysPainted(kit) > 0 ? 'back' : 'welcome', true);
    },
    update(dt: number, input: InputState) {
      time += dt;
      if (ending < 0) day = Math.min(1, day + (dt / DAY_SECONDS) * (sitting ? SIT_SPEED : 1), time / SHORTEST_DAY);
      progress = Math.max(progress, day * 0.96);

      let prompt: { key: string; text: string } | null = null;
      let hovering = false;
      const useKey = input.device === 'touch' ? 'Use' : input.device === 'gamepad' ? 'X' : 'E';
      const paintKey = input.device === 'touch' ? 'Paint' : input.device === 'gamepad' ? 'RT' : 'Click';
      if (ending < 3.2) {
        // Capturing the mouse can throw one large jump at the first frames of a day: leave those out.
        if (time > 0.25) {
          yaw -= input.look.x;
          pitch = Math.max(-1.35, Math.min(1.35, pitch + input.look.y));
        }
        if (!sitting) walk(dt, input);
        else if (Math.hypot(input.move.x, input.move.y) > 0.3 || input.pressed('use')) stand();
        placePlayerCamera(dt);
      }

      if (ending < 0 && day >= 1) {
        if (grow >= 0) { grow = -1; finishDab(); }
        ending = 0;
        carrying = false;
        speak('sunset', true);
        kit.hud.crosshair(false);
      } else if (ending >= 0) {
        playEnding(dt);
        if (over) return;
      } else if (sitting) {
        prompt = { key: useKey, text: 'Get up' };
      } else if (grow >= 0) {
        // Growing: the longer the brush is held, the bigger it gets.
        grow += dt;
        growSize = Math.min(1, Math.max(0, (grow - 0.14) / 1.5));
        hovering = true;
        redrawIn -= dt;
        if (redrawIn <= 0) {
          redrawIn = 0.09;
          mine.live(newDab(paintOf(brushes[current])));
        }
        if (!input.held('primary') && !input.held('use')) { grow = -1; finishDab(); }
      } else {
        const aim = aimCanvas();
        const target = aimTarget(aim ? aim.d : 99);
        const press = input.pressed('primary') || input.pressed('use');
        if (target) {
          prompt = { key: useKey, text: describe(target) };
          if (press) act(target);
        } else if (aim) {
          const brush = BRUSHES[current];
          hovering = true;
          contact.copy(camera.position).addScaledVector(forward, aim.d);
          prompt = { key: paintKey, text: dabs.length < 3 ? `Hold to grow ${brush.kind === 'tree' ? 'a tree' : brush.paints}` : `Paint ${brush.paints}` };
          if (press) {
            grow = 0;
            growSize = 0;
            redrawIn = 0;
            growAt = { u: aim.u, v: aim.v, seed: Math.floor(rand() * 900) + 1 };
            mine.begin(dabs, newDab(paintOf(brushes[current])));
          }
        }
        if (grow < 0 && input.pressed('secondary')) pick((current + 1) % BRUSHES.length);
      }

      reachFor = Math.max(0, reachFor - dt);
      if (rinsing > 0) {
        rinsing -= dt;
        if (rinsing <= 0) { shaking = 0.75; sound.play('shake'); }
      }
      if (shaking > 0) {
        shaking -= dt;
        if (Math.random() < dt * 60) motes.add({ x: tipHand.x, y: tipHand.y, z: tipHand.z, vx: (Math.random() - 0.5) * 1.6, vy: Math.random(), vz: (Math.random() - 0.5) * 1.6, life: 0.6, size: 0.008, r: murk.r, g: murk.g, b: murk.b, fall: 5 });
      }
      placeHands(dt, hovering);
      animate(dt);

      const mood = squirrel.update(dt, clock, day);
      if (mood === 'waiting' && lastMood !== 'waiting' && ending < 0) { sound.play('chirp'); if (!sitting) speak(acorns > 0 ? 'squirrel' : 'empty'); }
      lastMood = mood;
      if (ending < 0) {
        // The valley's own round: acorns falling, the squirrel's planting, the shower and what follows it.
        const fell = field.update(dt, clock, valley.trees(), 1 + weather.rain * 4);
        if (fell) {
          sparkle(fell.setY(fell.y + 0.3), 0.5, 8, { r: 2.2, g: 1.6, b: 0.6 }, 0.5);
          if (!said.has('drop')) speak('drop', true);
          if (camera.position.z < -5) sound.play('drop');
        }
        if (plantIn > 0) { plantIn -= dt; if (plantIn <= 0) plantTree(); }
        if (weather.rain > 0.12 && !said.has('rain') && !said.has('sprinkle')) speak(countOf('cloud') > 0 ? 'rain' : 'sprinkle', true);
        if (bloomed === 0 && day >= SHOWER.to) bloom();
        if (weather.bow > 0.5) once('rainbow');
        if (day > 0.02 && day < 0.08) once('mist');
        checkAims();
        if (valley.deer > 0) once('deer');
        if (day > 0.5) once('noon');
        if (day > 0.84) once('late');
        quietIn -= dt;
        if (quietIn <= 0) speak('quiet');
      }

      sound.update(dt, { day, outside: outsideness(), fire: nearFire(), brush: grow >= 0 ? 1 : 0, rain: weather.rain, painted: Math.min(1, dabs.length / 14) });
      field.bowl(acorns - (carrying ? 1 : 0));
      const hud = kit.hud;
      hud.objective(objective());
      hud.counter('time', 'Time', clockText());
      hud.counter('acorns', 'Acorns', String(acorns));
      hud.counter('aims', 'Aims', `${aimsDone()} of ${AIMS.length}`);
      const counts = aimCounts();
      aimGlow = aimGlow.map((g) => Math.max(0, g - dt / 3));
      const aims: Aim[] = AIMS.map((aim, i) => ({ text: aim.text, count: `${Math.min(aim.goal, counts[i])}/${aim.goal}`, done: aimsMet[i], glow: aimGlow[i] }));
      const hand = brushes[current];
      const layout = hud.layout();
      // On a phone the list of aims comes out for a moment, at first light and when one is met; the count stays up.
      const listed = layout.shape === 'wide' || time < 11 || aimGlow.some((g) => g > 0);
      drawOverlay(hud.canvas, layout, {
        prompt, low: sitting, growing: grow >= 0 ? growSize : null,
        brush: sitting || ending >= 0 ? null : { name: BRUSHES[current].name, colour: hand.load > 0 ? paintOf(hand) : CLEAN, paint: hand.load > 0 ? nameOf(colourOf(hand)) : 'Clean, no paint', load: hand.load },
        aims: ending < 0 && !sitting && listed ? aims : null,
        dim: ending < 0 ? 0 : ending < 3.2 ? Math.max(0, Math.min(1, (ending - 2) / 1.1)) : Math.max(0, 1 - (ending - 3.3) / 1.1),
      });
    },
    idle(dt: number) {
      // Title and end screens: the cabin and the valley stay alive.
      if (over) {
        endMix = kit.reducedMotion ? 1 : endMix + (1 - endMix) * (1 - Math.exp(-dt * 1.6));
        placeEndCamera();
      } else placeTitleCamera();
      heldRoot.visible = false;
      acorn.visible = false;
      animate(dt);
      squirrel.update(dt, clock, day);
      sound.update(dt, { day, outside: 0.3, fire: nearFire(), brush: 0, rain: weather.rain, painted: 0.6 });
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)), progress, health: 1,
        stats: {
          painted: dabs.length, trees: countOf('tree'), clouds: countOf('cloud'), mountains: countOf('mountain'), cabins: countOf('cabin'), flowers: countOf('flowers'),
          coloursMixed: mixes.size, brushesWashed: washed, squirrelFed: fed, acornsCarried: carrying ? 1 : 0,
          acorns, acornsGathered: gathered, acornsLying: field.lying, treesPlanted: planted, wildflowers: bloomed, aimsMet: aimsDone(), rain: Math.round(weather.rain * 100), rainbow: Math.round(weather.bow * 100), paintOnBrush: Math.round(brushes[current].load * 100), metresWalked: Math.round(walked), daySeconds: Math.round(time),
        },
      };
    },
    resize(width: number, height: number) {
      const aspect = width / Math.max(1, height);
      camera.fov = aspect < 0.8 ? 76 : aspect > 1.95 ? 54 : 62;
      camera.updateProjectionMatrix();
    },
  };

  // The title screen looks in on a day already painted.
  for (const dab of titlePainting()) { dabs.push(dab); valley.add(dab, true); }
  mine.draw(dabs);
  putOnEasel();
  hangGallery();
  dyeBrushes();
  field.bowl(FIRST_ACORNS + 4);
  day = 0.64;
  placeTitleCamera();
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'Happy Little Trees',
  tagline: 'Paint it, and it grows outside.',
  briefing: 'Spend a day painting beside Bob Ross. Dab your canvas and each tree, cloud and cabin appears in the valley; gather the acorns your trees drop and the squirrel plants more. There are no mistakes.',
  theme: { accent: '#e0913f', ink: '#fbf3e2', surface: '#2a1d13' },
  actions: { primary: 'Paint', use: 'Use', secondary: 'Brush' },
  setup,
};
