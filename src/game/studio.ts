// The log cabin: walls, roof, the big window and the open door, the fireplace,
// the furniture, both easels, the palette, and what can be walked into.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { buildFlames, buildShafts } from './air';
import { buildBrushes, type BrushModel } from './brushes';
import { floorPatches, type Patch } from './ground';
import { PIGMENTS } from './palette';
import type { Light } from './sky';
import { boardTexture, clothTexture, foliageTexture, makeRng, rugTexture, shingleTexture, stoneTexture, woodTexture } from './textures';

export interface Solid { x0: number; x1: number; z0: number; z1: number }

const WALL = 3.08;
const RIDGE = 5.38;
const SLOPE = 0.44;
export const WINDOW = { x0: -2.7, x1: 2.7, y0: 0.76, y1: 2.96 };
export const DOOR = { x0: 3.2, x1: 4.35, y1: 2.24 };
export const CANVAS = { wide: 1.5, tall: 1 };
export const CHAIR = { x: 3.4, z: 0.5, yaw: 0.647 };
export const BOB = { x: -3.62, z: -2.72, yaw: 0.92 };
export const SILL = { x: 2.0, y: 0.83, z: -3.7 };

/** A box whose texture runs at one size everywhere, with the wood's grain along its longer edge. */
function plank(w: number, h: number, d: number, scale = 0.6): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const sides: Array<[number, number]> = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let i = 0; i < uv.count; i += 1) {
    const [a, b] = sides[Math.floor(i / 4)];
    const u = uv.getX(i) * a * scale;
    const v = uv.getY(i) * b * scale;
    if (a >= b) uv.setXY(i, u, v); else uv.setXY(i, v, u);
  }
  return g;
}

/** A log lying along x, centred on the origin. */
function log(length: number, r: number, shift: number): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(r, r, length, 12, 1);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getY(i) * length * 0.32 + shift, uv.getX(i) * 0.6 + shift * 1.7);
  return g.rotateZ(Math.PI / 2);
}

export interface Studio {
  solids: Solid[];
  /** The player's canvas. Lives on the easel, and on the wall at the end of the day. */
  canvas: { group: THREE.Group; material: THREE.MeshStandardMaterial; frame: THREE.Object3D; easel: { position: THREE.Vector3; turn: THREE.Quaternion }; wall: { position: THREE.Vector3; turn: THREE.Quaternion } };
  bobCanvas: THREE.MeshStandardMaterial;
  gallery: Array<{ group: THREE.Group; material: THREE.MeshStandardMaterial }>;
  pigments: THREE.Vector3[];
  puddle: THREE.MeshStandardMaterial;
  rack: Array<{ at: THREE.Vector3; model: BrushModel }>;
  water: { at: THREE.Vector3; material: THREE.MeshStandardMaterial };
  bowl: THREE.Vector3;
  chair: THREE.Group;
  fire: THREE.Vector3;
  update(clock: number, day: number, light: Light, rocking: number, sunDirection: THREE.Vector3, gloom: number): void;
}

export function buildStudio(kit: Kit, scene: THREE.Scene, makeBrushes: ReturnType<typeof buildBrushes>): Studio {
  const rand = makeRng(303);
  const logMap = woodTexture(kit, 1, [214, 164, 104], [138, 90, 52], 5);
  const floorMap = boardTexture(kit, 2, [176, 126, 82], [96, 62, 40], 6);
  const darkMap = woodTexture(kit, 3, [136, 92, 60], [66, 42, 28], 6);
  const paleMap = woodTexture(kit, 4, [226, 192, 142], [160, 118, 74], 5);
  const stoneMap = stoneTexture(kit, 5);
  const roofMap = shingleTexture(kit, 6);
  const cloth = clothTexture(kit, 7);
  const leaf = foliageTexture(kit, 10);
  const lit = (map: THREE.Texture, bump: number, roughness: number, color = 0xffffff): THREE.MeshStandardMaterial =>
    new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: bump, roughness, color, envMapIntensity: 0.5 });
  const materials = {
    log: lit(logMap, 2, 0.86), floor: lit(floorMap, 2, 0.6), dark: lit(darkMap, 1.5, 0.8), pale: lit(paleMap, 1, 0.82), stone: lit(stoneMap, 5, 0.9), roof: lit(roofMap, 3, 0.9),
    white: lit(cloth, 1, 0.85, 0xf0e8d8), red: lit(cloth, 1, 0.8, 0x9c4a34), green: lit(cloth, 1, 0.75, 0x3f6a5c), ochre: lit(cloth, 1, 0.75, 0xc9954a),
    blue: lit(cloth, 1, 0.75, 0x44688f), leaf: lit(leaf, 2, 0.8, 0x5f8f45), clay: lit(cloth, 1, 0.9, 0xb0694a), door: lit(paleMap, 1.5, 0.7, 0xa8543c),
    wool: lit(cloth, 1.5, 0.95, 0xd8c39a), soot: lit(stoneMap, 2, 1, 0x3a332e), iron: lit(cloth, 0.5, 0.5, 0x33343a),
  };
  type Stuff = keyof typeof materials;
  const piles = new Map<Stuff, THREE.BufferGeometry[]>();
  const put = (stuff: Stuff, g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): void => {
    if (rx !== 0) g.rotateX(rx);
    if (rz !== 0) g.rotateZ(rz);
    if (ry !== 0) g.rotateY(ry);
    g.translate(x, y, z);
    const pile = piles.get(stuff);
    if (pile) pile.push(g); else piles.set(stuff, [g]);
  };

  // ---- walls -----------------------------------------------------------------
  const step = 0.28;
  for (let row = 0; row < 11; row += 1) {
    const y = 0.14 + row * step;
    const r = 0.158;
    // Front: broken by the window and the door.
    let from = -5.35;
    const gaps: Array<[number, number]> = [];
    if (y > WINDOW.y0 && y < WINDOW.y1) gaps.push([WINDOW.x0, WINDOW.x1]);
    if (y < DOOR.y1) gaps.push([DOOR.x0, DOOR.x1]);
    for (const [a, b] of [...gaps, [5.35, 0]]) {
      put('log', log(a - from, r, rand()), (a + from) / 2, y, -4);
      from = b;
    }
    put('log', log(10.7, r, rand()), 0, y, 4);
    for (const x of [-5, 5]) put('log', log(8.7, r, rand()), x, y + 0.14, 0, 0, Math.PI / 2);
  }
  for (const x of [-5, 5]) put('log', log(8.7, 0.158, rand()), x, 0.0, 0, 0, Math.PI / 2);
  for (let row = 0; row < 8; row += 1) {
    const y = WALL + 0.14 + row * step;
    const half = (RIDGE - 0.2 - y) / SLOPE;
    if (half < 0.3) break;
    for (const z of [-4, 4]) put('log', log(half * 2, 0.158, rand()), 0, y, z);
  }
  put('floor', plank(10.1, 0.2, 8.1, 0.45), 0, -0.1, 0);
  put('floor', plank(10.6, 0.16, 1.9, 0.45), 0, -0.09, -4.9);
  for (const x of [-5, -2.5, 0, 2.5, 5]) put('dark', plank(0.2, 0.7, 0.2), x, -0.45, -5.7);
  put('dark', plank(10.4, 0.5, 8.4), 0, -0.42, 0);
  const tilt = Math.atan(SLOPE);
  for (const side of [-1, 1]) {
    put('pale', plank(6.46, 0.06, 10.4, 0.4), side * 2.95, RIDGE - 2.95 * SLOPE, -0.6, 0, 0, -side * tilt);
    put('roof', plank(6.6, 0.1, 10.7, 0.4), side * 2.95, RIDGE - 2.95 * SLOPE + 0.09, -0.6, 0, 0, -side * tilt);
    for (let i = 0; i < 6; i += 1) put('dark', plank(6.2, 0.14, 0.12), side * 2.8, RIDGE - 2.8 * SLOPE - 0.1, -3.2 + i * 1.3, 0, 0, -side * tilt);
  }
  put('dark', plank(0.2, 0.24, 10.2), 0, RIDGE - 0.2, -0.6);
  for (const z of [-1.9, 1.6]) put('dark', plank(9.7, 0.2, 0.2), 0, WALL - 0.02, z);
  // Window and door frames, and the deep sill.
  const wx = (WINDOW.x0 + WINDOW.x1) / 2;
  const ww = WINDOW.x1 - WINDOW.x0;
  const wh = WINDOW.y1 - WINDOW.y0;
  for (const x of [WINDOW.x0 + 0.04, WINDOW.x1 - 0.04]) put('pale', plank(0.12, wh, 0.36), x, WINDOW.y0 + wh / 2, -4);
  put('pale', plank(ww + 0.2, 0.12, 0.36), wx, WINDOW.y1, -4);
  put('pale', plank(ww + 0.3, 0.07, 0.62), wx, WINDOW.y0 + 0.03, -3.86);
  for (const x of [-0.98, 0.98]) put('pale', plank(0.045, wh, 0.06), x, WINDOW.y0 + wh / 2, -4.02);
  for (const x of [DOOR.x0 + 0.03, DOOR.x1 - 0.03]) put('pale', plank(0.1, DOOR.y1, 0.36), x, DOOR.y1 / 2, -4);
  put('pale', plank(DOOR.x1 - DOOR.x0 + 0.1, 0.12, 0.36), (DOOR.x0 + DOOR.x1) / 2, DOOR.y1 + 0.02, -4);
  // The door itself, folded back against the outside wall.
  for (let i = 0; i < 5; i += 1) put('door', plank(0.184, 2.1, 0.06, 0.7), DOOR.x1 + 0.42 + (i - 2) * 0.19 * Math.cos(0.35), 1.08, -4.42 + (i - 2) * 0.19 * Math.sin(0.35), 0, -0.35);
  for (const y of [0.45, 1.7]) put('dark', plank(0.9, 0.12, 0.05), DOOR.x1 + 0.4, y, -4.37, 0, -0.35);

  // ---- fireplace -------------------------------------------------------------
  for (const x of [-0.82, 0.82]) put('stone', plank(0.62, 1.2, 0.86), x, 0.6, 3.6);
  put('stone', plank(2.26, 4.7, 0.8), 0, 3.5, 3.64);
  put('stone', plank(2.6, 0.12, 1.5), 0, 0.06, 3.1);
  put('stone', plank(1.5, 1.7, 0.9), 0, 6, 3.7);
  put('soot', plank(1.04, 1.2, 0.1), 0, 0.7, 3.8);
  for (const x of [-0.5, 0.5]) put('soot', plank(0.03, 1.1, 0.66), x, 0.62, 3.5);
  put('dark', plank(2.5, 0.13, 0.4), 0, 1.34, 3.12);
  for (let i = 0; i < 4; i += 1) put('dark', log(0.7, 0.055, rand()), (i - 1.5) * 0.04, 0.17 + (i % 2) * 0.09, 3.5 + i * 0.08, 0, 0.3 - i * 0.2);
  for (let i = 0; i < 11; i += 1) put('dark', log(0.5, 0.065, rand()), 1.65 + (i % 4) * 0.14 + (i > 3 ? 0.07 : 0), 0.08 + Math.floor(i / 4) * 0.125, 3.45, 0, Math.PI / 2);
  for (const [x, stuff, tall] of [[-1, 'clay', 0.22], [1.02, 'green', 0.18]] as Array<[number, Stuff, number]>) put(stuff, new THREE.CylinderGeometry(0.07, 0.055, tall, 14), x, 1.4 + tall / 2, 3.12);
  const embers = new THREE.MeshStandardMaterial({ color: 0x301008, map: stoneMap, emissive: 0xff5a18, emissiveIntensity: 1.6, roughness: 1 });
  const bed = new THREE.Mesh(new THREE.SphereGeometry(0.34, 14, 6).scale(1, 0.22, 0.5), embers);
  bed.position.set(0, 0.14, 3.55);
  scene.add(bed);
  const flames = buildFlames(scene, 0, 0.17, 3.52);

  // ---- tables ----------------------------------------------------------------
  const table = (x: number, z: number, w: number): void => {
    put('dark', plank(w, 0.05, 0.72, 1), x, 0.775, z);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) put('dark', plank(0.06, 0.76, 0.06), x + sx * (w / 2 - 0.08), 0.38, z + sz * 0.29);
    put('dark', plank(w - 0.1, 0.04, 0.6), x, 0.24, z);
  };
  table(0.34, -1.82, 1.06);
  table(1.46, -1.82, 0.98);
  for (let i = 0; i < 6; i += 1) {
    const stuff: Stuff = (['red', 'blue', 'ochre', 'white', 'green', 'iron'] as Stuff[])[i];
    put(stuff, new THREE.CylinderGeometry(0.05, 0.05, 0.13, 14), -0.02 + i * 0.13, 0.325, -1.8 + (i % 2) * 0.1);
  }
  put('wool', plank(0.34, 0.012, 0.26, 3), 1.02 + 0.12, 0.807, -1.56, 0, 0.3);

  // The palette, tipped towards the painter, with a dab of each pigment and the mix in the middle.
  const paletteGroup = new THREE.Group();
  paletteGroup.position.set(0.34, 0.92, -1.78);
  paletteGroup.rotation.x = 0.42;
  const board = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.018, 48).scale(1, 1, 0.64), materials.pale);
  board.castShadow = true;
  board.receiveShadow = true;
  paletteGroup.add(board);
  scene.add(paletteGroup);
  paletteGroup.updateMatrixWorld(true);
  const blobShape = new THREE.SphereGeometry(0.052, 20, 12);
  const bp = blobShape.attributes.position;
  for (let i = 0; i < bp.count; i += 1) {
    const x = bp.getX(i);
    const y = bp.getY(i);
    const z = bp.getZ(i);
    const a = Math.atan2(z, x);
    const k = 1 + 0.16 * Math.sin(a * 3 + y * 60) + 0.06 * Math.sin(a * 7);
    bp.setXYZ(i, x * k, Math.max(0, y) * 0.62 + (y > 0.044 ? 0.014 : 0), z * k);
  }
  blobShape.computeVertexNormals();
  const pigments = PIGMENTS.map((p, i) => {
    const a = Math.PI * (0.97 - (i / (PIGMENTS.length - 1)) * 0.94);
    const material = new THREE.MeshStandardMaterial({ map: cloth, roughness: 0.28, envMapIntensity: 0.8 });
    material.color.setRGB(p.r, p.g, p.b, THREE.SRGBColorSpace);
    const blob = new THREE.Mesh(blobShape, material);
    blob.position.set(Math.cos(a) * 0.41, 0.008, 0.06 - Math.sin(a) * 0.27);
    blob.rotation.y = i * 1.3;
    paletteGroup.add(blob);
    return paletteGroup.localToWorld(blob.position.clone());
  });
  const puddle = new THREE.MeshStandardMaterial({ map: cloth, roughness: 0.25, envMapIntensity: 0.8, color: 0xd8c7a4 });
  const pool = new THREE.Mesh(blobShape.clone().scale(2.3, 0.35, 1.5), puddle);
  pool.position.set(0, 0.008, 0.12);
  paletteGroup.add(pool);

  // The brush rack, the water jar and the bowl of acorns.
  put('pale', plank(0.82, 0.07, 0.12, 1), 1.46, 0.835, -2.02);
  const rack = makeBrushes().map((model, i) => {
    model.group.position.set(1.46 + (i - 2) * 0.16, 1.17, -2.02);
    model.group.rotation.set(Math.PI + 0.06, i * 0.9, (i - 2) * 0.04);
    model.group.scale.setScalar(1.05);
    scene.add(model.group);
    return { model, at: new THREE.Vector3(1.46 + (i - 2) * 0.16, 1.08, -2.02) };
  });
  const jarAt = new THREE.Vector3(1.24, 0.88, -1.66);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.078, 0.18, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xe8f6f8, bumpMap: leaf, bumpScale: 0.04, transparent: true, opacity: 0.24, roughness: 0.04, metalness: 0.1, envMapIntensity: 2, side: THREE.DoubleSide, depthWrite: false }));
  glass.position.set(jarAt.x, 0.895, jarAt.z);
  glass.renderOrder = 2;
  const water = new THREE.MeshStandardMaterial({ color: 0xbfdce4, bumpMap: leaf, bumpScale: 0.08, transparent: true, opacity: 0.5, roughness: 0.12, envMapIntensity: 0.7 });
  const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.074, 0.12, 24), water);
  fill.position.set(jarAt.x, 0.862, jarAt.z);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.0035, 8, 32).rotateX(Math.PI / 2), glass.material);
  lip.position.set(jarAt.x, 0.985, jarAt.z);
  scene.add(fill, glass, lip);
  const bowlAt = new THREE.Vector3(1.72, 0.86, -1.64);
  put('clay', new THREE.LatheGeometry([[0.0001, 0], [0.07, 0.004], [0.115, 0.05], [0.125, 0.075], [0.112, 0.072], [0.06, 0.022], [0.0001, 0.02]].map(([x, y]) => new THREE.Vector2(x, y)), 24), bowlAt.x, 0.8, bowlAt.z);
  // The acorns in it are the player's own count, so they are set out by the day (acorns.ts).

  // ---- easels ----------------------------------------------------------------
  const easel = (x: number, z: number, yaw: number, ledge: number, high: number): void => {
    const s = Math.sin(yaw);
    const c = Math.cos(yaw);
    const spot = (lx: number, lz: number): [number, number] => [x + lx * c + lz * s, z - lx * s + lz * c];
    for (const side of [-1, 1]) {
      const [px, pz] = spot(side * 0.3, -0.06);
      put('pale', plank(0.05, high, 0.035), px, high / 2, pz, -0.05, yaw, -side * 0.09);
    }
    const [bx, bz] = spot(0, -0.42);
    put('pale', plank(0.05, high * 0.93, 0.035), bx, high * 0.45, bz, 0.34, yaw);
    const [lx, lz] = spot(0, 0.03);
    put('pale', plank(1.0, 0.045, 0.1), lx, ledge, lz, 0, yaw);
    const [mx, mz] = spot(0, -0.05);
    put('pale', plank(0.6, 0.05, 0.03), mx, high * 0.8, mz, 0, yaw);
  };
  const canvasAt = new THREE.Vector3(-1.32, 1.42, -2.2);
  const canvasYaw = 0.24;
  easel(canvasAt.x - 0.012, canvasAt.z - 0.05, canvasYaw, 0.89, 2.05);
  const bobCanvasAt = new THREE.Vector3(-4.22, 1.42, -1.86);
  const bobYaw = 1.32;
  easel(bobCanvasAt.x - 0.05, bobCanvasAt.z, bobYaw, 1.08, 1.95);

  const picture = (wide: number, tall: number, framed: boolean): { group: THREE.Group; material: THREE.MeshStandardMaterial; frame: THREE.Group } => {
    const group = new THREE.Group();
    const material = new THREE.MeshStandardMaterial({ roughness: 0.62, bumpMap: cloth, bumpScale: 0.6, envMapIntensity: 0.4 });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(wide, tall), material);
    face.position.z = 0.021;
    face.receiveShadow = true;
    const back = new THREE.Mesh(plank(wide, tall, 0.04, 3), materials.white);
    back.castShadow = true;
    const frame = new THREE.Group();
    const bars = mergeGeometries([
      plank(wide + 0.16, 0.08, 0.07).translate(0, tall / 2 + 0.035, 0), plank(wide + 0.16, 0.08, 0.07).translate(0, -tall / 2 - 0.035, 0),
      plank(0.08, tall, 0.07).translate(wide / 2 + 0.035, 0, 0), plank(0.08, tall, 0.07).translate(-wide / 2 - 0.035, 0, 0),
    ]);
    const bar = new THREE.Mesh(bars, materials.dark);
    bar.castShadow = true;
    frame.add(bar);
    frame.visible = framed;
    group.add(face, back, frame);
    scene.add(group);
    return { group, material, frame };
  };
  const mine = picture(CANVAS.wide, CANVAS.tall, false);
  const easelTurn = new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.05, canvasYaw, 0, 'YXZ'));
  const his = picture(0.84, 0.56, false);
  his.group.position.copy(bobCanvasAt);
  his.group.rotation.set(-0.05, bobYaw, 0, 'YXZ');
  // Days gone by, on the left-hand wall.
  const gallery = [2.75, 1.45, 0.15].map((z) => {
    const p = picture(0.93, 0.62, true);
    p.group.position.set(-4.79, 1.78, z);
    p.group.rotation.y = Math.PI / 2;
    return p;
  });

  // ---- the rest of the room --------------------------------------------------
  const rug = new THREE.Mesh(new THREE.CircleGeometry(1.75, 56).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: rugTexture(kit), bumpMap: cloth, bumpScale: 2, roughness: 0.97, envMapIntensity: 0.2 }));
  rug.position.set(0.1, 0.012, 0.75);
  rug.receiveShadow = true;
  scene.add(rug);
  for (const y of [1.15, 1.65]) put('dark', plank(0.28, 0.045, 1.9), 4.7, y, 2.3);
  for (let i = 0; i < 11; i += 1) {
    const stuff: Stuff = (['red', 'green', 'ochre', 'blue', 'white'] as Stuff[])[i % 5];
    const tall = 0.2 + rand() * 0.1;
    put(stuff, plank(0.17, tall, 0.045), 4.68, 1.18 + tall / 2, 1.5 + i * 0.058, i === 10 ? 0.18 : 0);
  }
  for (let i = 0; i < 4; i += 1) put((['ochre', 'blue', 'clay', 'green'] as Stuff[])[i], new THREE.CylinderGeometry(0.055, 0.055, 0.14, 14), 4.68, 1.745, 1.6 + i * 0.16);
  const plant = (x: number, y: number, z: number, s: number): void => {
    put('clay', new THREE.CylinderGeometry(0.11 * s, 0.08 * s, 0.17 * s, 16), x, y + 0.085 * s, z);
    for (let i = 0; i < 12; i += 1) {
      const blade = new THREE.SphereGeometry(0.05 * s, 8, 6).scale(0.75, 3.4, 0.22).translate(0, 0.15 * s, 0);
      put('leaf', blade, x, y + 0.16 * s, z, 0.35 + (i % 3) * 0.28, i * 2.4);
    }
  };
  plant(4.68, 1.19, 2.85, 0.95);
  plant(-2.35, 0.83, -3.72, 0.8);
  plant(-4.5, 0, 3.5, 2.1);
  put('dark', plank(0.5, 0.45, 0.5), 2.45, 0.225, 1.05);
  put('white', new THREE.CylinderGeometry(0.045, 0.038, 0.1, 16), 2.42, 0.5, 1.02);
  put('white', new THREE.TorusGeometry(0.028, 0.007, 6, 14), 2.47, 0.5, 1.02);

  // By the door: a row of pegs with a scarf, a satchel and a lantern. Over the shelf: a wreath of spruce.
  put('dark', plank(0.06, 0.1, 1.5), 4.8, 1.72, -2.3);
  for (let i = 0; i < 4; i += 1) put('pale', new THREE.CylinderGeometry(0.016, 0.02, 0.12, 10).rotateZ(Math.PI / 2 - 0.25), 4.73, 1.72, -2.85 + i * 0.37);
  for (const [z, tall] of [[-2.9, 0.82], [-2.8, 0.66]]) put('red', plank(0.03, tall, 0.1, 2), 4.7, 1.72 - tall / 2, z);
  put('ochre', plank(0.1, 0.27, 0.36, 2), 4.68, 1.16, -2.12);
  put('clay', plank(0.112, 0.15, 0.37, 2), 4.68, 1.235, -2.12);
  put('iron', plank(0.012, 0.035, 0.05), 4.62, 1.17, -2.12);
  put('dark', new THREE.TorusGeometry(0.15, 0.011, 6, 24, Math.PI).scale(1, 2.6, 1).rotateY(Math.PI / 2), 4.7, 1.3, -2.12);
  put('iron', new THREE.CylinderGeometry(0.07, 0.085, 0.03, 18), 4.68, 1.36, -1.74);
  put('iron', new THREE.ConeGeometry(0.085, 0.07, 18), 4.68, 1.6, -1.74);
  put('iron', new THREE.TorusGeometry(0.05, 0.006, 6, 18).rotateY(Math.PI / 2), 4.68, 1.67, -1.74);
  for (let i = 0; i < 46; i += 1) {
    const a = (i / 46) * Math.PI * 2;
    put('leaf', new THREE.SphereGeometry(0.03, 7, 5).scale(0.5, 2.6, 0.5).rotateX(a + 0.9 + (i % 3) * 0.35).translate(0, Math.sin(a) * 0.21, Math.cos(a) * 0.21), 4.77 - (i % 2) * 0.03, 2.35, 2.3);
  }
  for (const a of [1.2, 1.5, 1.8]) put('red', new THREE.SphereGeometry(0.022, 10, 8), 4.72, 2.35 - Math.sin(a) * 0.21, 2.3 + Math.cos(a) * 0.21);

  // Soft dark under everything that stands, and along the foot of the walls.
  const patches: Patch[] = [
    [0, -3.85, 10.6, 1.3, 0, 0.6], [0, 3.85, 10.6, 1.3, 0, 0.6], [-4.85, 0, 1.3, 9, 0, 0.6], [4.85, 0, 1.3, 9, 0, 0.6],
    [0.34, -1.8, 1.7, 1.25, 0, 0.68], [1.46, -1.8, 1.6, 1.25, 0, 0.68], [CHAIR.x, CHAIR.z, 1.15, 1.25, CHAIR.yaw, 0.7], [2.45, 1.05, 0.95, 0.95, 0, 0.75],
    [-1.36, -2.36, 1.3, 1.05, 0.24, 0.55], [-4.3, -1.86, 1.05, 1.2, 0, 0.55], [-4.5, 3.5, 1.1, 1.1, 0, 0.7], [0, 2.75, 3.4, 1.7, 0, 0.6], [1.88, 3.42, 1.1, 0.9, 0, 0.7], [4.62, 2.3, 0.7, 2.4, 0, 0.5],
  ];
  scene.add(floorPatches(kit, patches, 0.017));

  for (const [stuff, pile] of piles) {
    const merged = mergeGeometries(pile);
    const mesh = new THREE.Mesh(merged, materials[stuff]);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // The rocking chair, facing the window.
  const chair = new THREE.Group();
  const chairParts: THREE.BufferGeometry[] = [plank(0.56, 0.045, 0.54).translate(0, 0.42, 0)];
  for (const x of [-0.25, 0.25]) {
    chairParts.push(plank(0.045, 0.72, 0.045).rotateX(-0.16).translate(x, 0.8, 0.31), plank(0.045, 0.4, 0.045).translate(x, 0.24, -0.22), plank(0.045, 0.4, 0.045).translate(x, 0.24, 0.22), plank(0.05, 0.035, 0.52).translate(x, 0.66, 0.02), plank(0.04, 0.26, 0.04).translate(x, 0.54, -0.2));
    chairParts.push(new THREE.TorusGeometry(1.1, 0.024, 6, 20, 0.86).rotateZ(-Math.PI / 2 - 0.43).rotateY(Math.PI / 2).translate(x, 1.125, 0));
  }
  for (let i = 0; i < 5; i += 1) chairParts.push(plank(0.035, 0.6, 0.02).rotateX(-0.16).translate(-0.17 + i * 0.085, 0.8, 0.315));
  chairParts.push(plank(0.56, 0.1, 0.035).rotateX(-0.16).translate(0, 1.13, 0.37));
  const seat = new THREE.Mesh(mergeGeometries(chairParts), materials.dark);
  const cushion = new THREE.Mesh(new THREE.SphereGeometry(0.27, 20, 10).scale(1, 0.2, 0.95).translate(0, 0.47, 0), materials.red);
  for (const mesh of [seat, cushion]) { mesh.castShadow = true; mesh.receiveShadow = true; chair.add(mesh); }
  chair.position.set(CHAIR.x, 0, CHAIR.z);
  chair.rotation.order = 'YXZ';
  chair.rotation.y = CHAIR.yaw;
  scene.add(chair);

  // A clock by the door that tells the real time of the day.
  const dial = kit.canvas2d(256, 256);
  const dctx = dial.getContext('2d');
  if (dctx) {
    dctx.fillStyle = '#f3ead6';
    dctx.fillRect(0, 0, 256, 256);
    dctx.translate(128, 128);
    for (let i = 0; i < 12; i += 1) {
      dctx.rotate(Math.PI / 6);
      dctx.fillStyle = '#3a2b20';
      dctx.fillRect(-4, -108, 8, i % 3 === 2 ? 26 : 14);
    }
  }
  const dialMap = new THREE.CanvasTexture(dial);
  dialMap.colorSpace = THREE.SRGBColorSpace;
  const clockGroup = new THREE.Group();
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), new THREE.MeshStandardMaterial({ map: dialMap, roughness: 0.6 }));
  face.position.z = 0.03;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.02, 10, 32), materials.dark);
  rim.position.z = 0.025;
  const hand = (long: number, wide: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(plank(wide, long, 0.006).translate(0, long / 2 - 0.012, 0), materials.iron);
    mesh.position.z = 0.038;
    clockGroup.add(mesh);
    return mesh;
  };
  const hours = hand(0.08, 0.014);
  const minutes = hand(0.12, 0.009);
  clockGroup.add(face, rim);
  clockGroup.position.set(2.95, 1.98, -3.83);
  scene.add(clockGroup);

  // Lamps: one over the middle of the room, and the fire.
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.24, 0.2, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0x35554f, map: cloth, side: THREE.DoubleSide, roughness: 0.5 }));
  shade.position.set(0.4, 2.5, -0.6);
  const bulbMaterial = new THREE.MeshStandardMaterial({ color: 0xfff0d0, map: cloth, emissive: 0xffc878, emissiveIntensity: 0.4 });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 10), bulbMaterial);
  bulb.position.set(0.4, 2.42, -0.6);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 2.4, 6), materials.iron);
  cord.position.set(0.4, 3.8, -0.6);
  const lamp = new THREE.PointLight(0xffbf78, 0, 9, 1.7);
  lamp.position.set(0.4, 2.3, -0.6);
  const hearth = new THREE.PointLight(0xff8a3c, 6, 8, 1.8);
  hearth.position.set(0, 0.75, 2.85);
  // Daylight from the valley, let in by the window and the door and by nothing else, so that
  // everything in the room throws a soft shadow away from them. A little of it comes back off the walls.
  const daylight = new THREE.SpotLight(0xffffff, 20, 17, 0.86, 0.6, 1.1);
  daylight.position.set(0.25, 2.75, -8.2);
  daylight.target.position.set(0.25, 0.75, 0);
  daylight.castShadow = true;
  daylight.shadow.mapSize.set(1024, 1024);
  daylight.shadow.camera.near = 2.4;
  daylight.shadow.camera.far = 14;
  daylight.shadow.bias = -0.0008;
  daylight.shadow.normalBias = 0.03;
  daylight.shadow.radius = 2;
  daylight.shadow.autoUpdate = false;
  const back = new THREE.PointLight(0xffffff, 3, 12, 1.2);
  back.position.set(0.3, 2.3, 0.9);
  scene.add(shade, bulb, cord, lamp, hearth, daylight, daylight.target, back);
  const shafts = buildShafts(scene, WINDOW, kit.quality === 'low' ? 10 : 26);
  const white = new THREE.Color(1, 1, 1);
  let frame = 0;

  const solids: Solid[] = [
    { x0: -5.4, x1: DOOR.x0, z0: -4.2, z1: -3.6 }, { x0: DOOR.x1, x1: 5.4, z0: -4.2, z1: -3.8 },
    { x0: -5.4, x1: -4.8, z0: -4.2, z1: 4.3 }, { x0: 4.8, x1: 5.4, z0: -4.2, z1: 4.3 }, { x0: -5.4, x1: 5.4, z0: 3.8, z1: 4.3 },
    { x0: -1.3, x1: 1.3, z0: 2.5, z1: 4 }, { x0: 1.4, x1: 2.4, z0: 3.1, z1: 4 },
    { x0: -0.2, x1: 1.96, z0: -2.18, z1: -1.46 }, { x0: -1.85, x1: -0.75, z0: -2.75, z1: -2.1 },
    { x0: -4.6, x1: -3.95, z0: -2.3, z1: -1.4 }, { x0: -4.05, x1: -3.2, z0: -3.1, z1: -2.35 },
    { x0: 3.05, x1: 3.75, z0: 0.15, z1: 0.9 }, { x0: 4.5, x1: 5, z0: 1.3, z1: 3.3 }, { x0: 2.2, x1: 2.7, z0: 0.8, z1: 1.3 }, { x0: -5, x1: -4.2, z0: 3.1, z1: 4 },
  ];

  return {
    solids, gallery, pigments, puddle, rack, chair,
    canvas: {
      group: mine.group, material: mine.material, frame: mine.frame,
      easel: { position: canvasAt, turn: easelTurn },
      wall: { position: new THREE.Vector3(0, 2.13, 3.2), turn: new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI) },
    },
    bobCanvas: his.material,
    water: { at: jarAt, material: water },
    bowl: bowlAt,
    fire: new THREE.Vector3(0, 0.6, 3.1),
    update(clock, day, light, rocking, sunDirection, gloom) {
      const dusk = light.lamp;
      const flicker = 0.84 + 0.1 * Math.sin(clock * 9.3) + 0.06 * Math.sin(clock * 23 + 1);
      flames.update(clock, 0.86 + flicker * 0.2 + dusk * 0.12);
      shafts.update(clock, sunDirection, light, gloom);
      embers.emissiveIntensity = 1.2 + flicker * 0.7;
      hearth.intensity = (5 + dusk * 5) * flicker;
      lamp.intensity = dusk * 11;
      bulbMaterial.emissiveIntensity = 0.3 + dusk * 4;
      daylight.intensity = 20 * (1 - dusk * 0.72);
      daylight.color.copy(light.horizon).lerp(white, 0.45);
      back.intensity = 5.6 * (1 - dusk * 0.7);
      back.color.copy(daylight.color);
      frame += 1;
      daylight.shadow.needsUpdate = frame % 3 === 1;
      const time = 7 + day * 12.5;
      hours.rotation.z = -(time / 12) * Math.PI * 2;
      minutes.rotation.z = -(time % 1) * Math.PI * 2;
      chair.rotation.x = Math.sin(clock * 1.5) * 0.055 * rocking;
    },
  };
}
