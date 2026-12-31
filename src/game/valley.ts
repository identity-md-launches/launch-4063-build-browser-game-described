// Everything the player paints, standing in the valley: trees of three kinds,
// clouds, mountains, little cabins and drifts of flowers. And the animals that
// come to live there once there is something to come for.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { EYE, LAKE, heightAt, placeOf, type Dab, type Kind, type Place } from './lay';
import { buildButterflies } from './butterflies';
import { valleyPatches } from './ground';
import type { Motes } from './motes';
import { lerpColour } from './palette';
import type { Light } from './sky';
import { sway } from './terrain';
import { leaves, shaded, spruceCrown, type Leaf } from './shapes';
import { cloudTexture, foliageTexture, groundTexture, makeRng, shingleTexture, woodTexture } from './textures';

interface Item { dab: Dab; place: Place; age: number; slot: number }
interface Grove { crown: THREE.InstancedMesh; stem: THREE.InstancedMesh; used: number }

/** The most of each kind a valley holds. Painting more paints over the oldest. */
export const ROOM: Record<Kind, number> = { tree: 90, cloud: 18, mountain: 8, cabin: 8, flowers: 40 };

const Y = new THREE.Vector3(0, 1, 0);
const SPROUT = 1.7;

/** A round leafy crown on a one metre tree. slim makes it a birch's. */
function leafCrown(seed: number, slim: boolean): THREE.BufferGeometry {
  const rand = makeRng(seed);
  const lobes: THREE.BufferGeometry[] = [];
  const count = slim ? 9 : 12;
  for (let i = 0; i < count; i += 1) {
    const t = i / (count - 1);
    const a = i * 2.4;
    const out = (slim ? 0.13 : 0.24) * Math.sin(Math.min(1, t * 1.15 + 0.12) * Math.PI) + 0.02;
    const r = (slim ? 0.115 : 0.17) * (0.8 + rand() * 0.45);
    const lobe = new THREE.IcosahedronGeometry(r, 2);
    const p = lobe.attributes.position;
    const w = rand() * 6;
    for (let k = 0; k < p.count; k += 1) {
      const x = p.getX(k) / r;
      const y = p.getY(k) / r;
      const z = p.getZ(k) / r;
      const s = 1 + 0.13 * Math.sin(x * 6 + w) * Math.sin(y * 7 + w) + 0.1 * Math.sin(z * 11 + w * 2);
      p.setXYZ(k, x * r * s, y * r * s * 0.88, z * r * s);
    }
    // Normals as if each lobe were a smooth ball: soft leaves instead of facets.
    const n = lobe.attributes.normal;
    for (let k = 0; k < p.count; k += 1) {
      const long = Math.hypot(p.getX(k), p.getY(k), p.getZ(k)) || 1;
      n.setXYZ(k, p.getX(k) / long, p.getY(k) / long, p.getZ(k) / long);
    }
    const middle = new THREE.Vector3(Math.cos(a) * out, (slim ? 0.4 : 0.44) + t * (slim ? 0.5 : 0.42), Math.sin(a) * out);
    lobe.translate(middle.x, middle.y, middle.z);
    // Loose leaves all over it: the outline of a tree, not of a ball.
    const loose: Leaf[] = [];
    for (let k = 0; k < 74; k += 1) {
      const y = 1 - (k / 73) * 1.75;
      const b = k * 2.4 + w;
      const round = Math.sqrt(Math.max(0, 1 - y * y));
      const face = new THREE.Vector3(Math.cos(b) * round, y, Math.sin(b) * round);
      const at = face.clone().multiplyScalar(r * (0.9 + rand() * 0.12)).add(middle);
      const along = face.clone().multiplyScalar(0.75).add(new THREE.Vector3(rand() - 0.5, rand() * 0.5 - 0.45, rand() - 0.5)).normalize();
      loose.push({ at, along, out: face, long: r * (0.22 + rand() * 0.16), wide: r * (0.13 + rand() * 0.09), tone: (0.72 + Math.max(0, at.y - 0.36) * 0.75 + Math.hypot(at.x, at.z) * 0.4) * (0.86 + rand() * 0.34) });
    }
    lobes.push(leaves(loose));
    lobes.push(shaded(lobe, (x, y, z) => 0.62 + Math.max(0, y - 0.36) * 0.75 + Math.hypot(x, z) * 0.4));
  }
  return mergeGeometries(lobes);
}

function trunk(low: number, high: number, tall: number, boughs: boolean): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [new THREE.CylinderGeometry(high, low, tall, 8).translate(0, tall / 2 - 0.02, 0)];
  if (boughs) for (let i = 0; i < 4; i += 1) parts.push(new THREE.CylinderGeometry(high * 0.35, high * 0.6, 0.32, 5).translate(0, 0.16, 0).rotateZ(0.75).rotateY(i * 1.7).translate(0, tall * 0.55 + i * 0.03, 0));
  return mergeGeometries(parts);
}

/** A mountain with its foot at 0 and its peak at 1, spreading to 1 on every side. */
function peakGeometry(dab: Dab): THREE.BufferGeometry {
  const around = 128;
  const rings = 34;
  const g = new THREE.CylinderGeometry(0.0001, 1, 1, around, rings, true);
  const p = g.attributes.position;
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * 5, uv.getY(i) * 1.4 + uv.getX(i));
  const colour = new Float32Array(p.count * 3);
  const w = dab.seed * 1.7;
  const ridge = (a: number, t: number): number =>
    0.5 * Math.sin(a * 3 + w + t * 2) + 0.42 * (1 - 2 * Math.abs(Math.sin(a * 3.5 + w * 2 - t * 2.2))) + 0.24 * (1 - 2 * Math.abs(Math.sin(a * 6.5 + w * 3 + t * 5))) + 0.13 * Math.sin(a * 29 + t * 23 + w) + 0.08 * Math.sin(a * 47 - t * 41);
  for (let i = 0; i < p.count; i += 1) {
    const x = p.getX(i);
    const z = p.getZ(i);
    const y = p.getY(i) + 0.5;
    const t = 1 - y;
    const a = Math.atan2(z, x);
    const rough = ridge(a, t);
    const out = Math.pow(t, 1.18) * (1 + rough * 0.24 * Math.min(1, t * 4));
    const lift = Math.max(0, y + rough * 0.075 * Math.min(1, t * 3) * (1 - t * 0.6));
    p.setXYZ(i, Math.cos(a) * out, lift, Math.sin(a) * out);
    const snow = lift > 0.55 + rough * 0.2 + 0.05 * Math.sin(a * 17 + w);
    const tone = snow ? { r: 0.96, g: 0.97, b: 1 } : lerpColour(dab.colour, { r: 0.32, g: 0.36, b: 0.42 }, 0.22);
    const k = snow ? 1 : 0.72 + rough * 0.24;
    const c = new THREE.Color().setRGB(tone.r * k, tone.g * k, tone.b * k, THREE.SRGBColorSpace);
    colour[i * 3] = c.r;
    colour[i * 3 + 1] = c.g;
    colour[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colour, 3));
  g.computeVertexNormals();
  return g;
}

function deerGeometry(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [
    new THREE.SphereGeometry(0.25, 18, 12).scale(0.86, 0.98, 1.25).translate(0, 1.0, 0.26),
    new THREE.SphereGeometry(0.25, 18, 12).scale(0.84, 1, 1.2).translate(0, 1.02, -0.3),
    new THREE.CylinderGeometry(0.2, 0.21, 0.62, 16, 1, true).rotateX(Math.PI / 2).translate(0, 1.0, 0),
    new THREE.CylinderGeometry(0.072, 0.15, 0.62, 12).rotateX(0.52).translate(0, 1.34, 0.54),
    new THREE.SphereGeometry(0.105, 14, 10).scale(0.8, 0.88, 1.15).translate(0, 1.64, 0.72),
    new THREE.CylinderGeometry(0.04, 0.075, 0.2, 10).rotateX(1.75).translate(0, 1.6, 0.86),
    new THREE.ConeGeometry(0.05, 0.2, 6).rotateZ(0.9).translate(-0.14, 1.7, 0.62),
    new THREE.ConeGeometry(0.05, 0.2, 6).rotateZ(-0.9).translate(0.14, 1.7, 0.62),
    new THREE.SphereGeometry(0.08, 8, 6).translate(0, 1.08, -0.55),
  ];
  for (const [x, z] of [[-0.13, 0.36], [0.13, 0.36], [-0.13, -0.34], [0.13, -0.34]]) parts.push(new THREE.CylinderGeometry(0.075, 0.03, 0.5, 8).translate(x, 0.66, z), new THREE.CylinderGeometry(0.028, 0.024, 0.44, 7).translate(x, 0.22, z), new THREE.CylinderGeometry(0.03, 0.042, 0.06, 7).translate(x, 0.03, z + 0.012));
  // Antlers: a beam each side, with two points.
  for (const s of [-1, 1]) parts.push(new THREE.CylinderGeometry(0.01, 0.018, 0.34, 6).rotateZ(-s * 0.42).translate(s * 0.12, 1.88, 0.66), new THREE.CylinderGeometry(0.006, 0.011, 0.17, 5).rotateX(0.7).translate(s * 0.13, 1.92, 0.72), new THREE.CylinderGeometry(0.006, 0.011, 0.15, 5).rotateZ(s * 0.3).translate(s * 0.15, 2.07, 0.66));
  return mergeGeometries(parts.map((part) => (part.index ? part.toNonIndexed() : part)));
}

export interface Valley {
  /** Plant something. Returns where it went. ready skips the growing. */
  add(dab: Dab, ready?: boolean): Place;
  clear(): void;
  update(dt: number, clock: number, day: number, light: Light, rain: number): void;
  /** Tree trunks and cabins near a point, for walking round. */
  blocks(x: number, z: number): Array<{ x: number; z: number; r: number }>;
  readonly deer: number;
  /** The trees standing full grown, painted or planted: where acorns fall. */
  trees(): Place[];
}

export function buildValley(kit: Kit, scene: THREE.Scene, motes: Motes): Valley {
  const items: Item[] = [];
  const leaf = foliageTexture(kit, 21);
  const bark = woodTexture(kit, 33, [150, 118, 88], [70, 50, 38], 14);
  const paleBark = woodTexture(kit, 35, [240, 236, 226], [96, 90, 84], 3);

  const grove = (crown: THREE.BufferGeometry, stem: THREE.BufferGeometry, stemMap: THREE.Texture, lean: number): Grove => {
    const crownMesh = new THREE.InstancedMesh(crown, sway(new THREE.MeshStandardMaterial({ map: leaf, bumpMap: leaf, bumpScale: 0.7, vertexColors: true, roughness: 0.88, side: THREE.DoubleSide, envMapIntensity: 0.4 }), lean, true), ROOM.tree);
    const stemMesh = new THREE.InstancedMesh(stem, sway(new THREE.MeshStandardMaterial({ map: stemMap, bumpMap: stemMap, bumpScale: 1, roughness: 0.92, envMapIntensity: 0.4 }), lean), ROOM.tree);
    for (const mesh of [crownMesh, stemMesh]) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.count = 0;
      scene.add(mesh);
    }
    crownMesh.setColorAt(0, new THREE.Color(1, 1, 1));
    return { crown: crownMesh, stem: stemMesh, used: 0 };
  };
  const groves: Record<Place['species'], Grove> = {
    spruce: grove(spruceCrown(11, 20, 2, 33), trunk(0.026, 0.008, 0.9, false), bark, 0.018),
    maple: grove(leafCrown(4, false), trunk(0.042, 0.02, 0.58, true), bark, 0.014),
    birch: grove(leafCrown(6, true), trunk(0.022, 0.011, 0.7, true), paleBark, 0.026),
  };

  // Flowers: blossoms take the paint's colour, stems stay green.
  const rand = makeRng(55);
  const heads: THREE.BufferGeometry[] = [];
  const stalks: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 34; i += 1) {
    const a = rand() * 6.28;
    const r = Math.sqrt(rand()) * 0.5;
    const tall = 0.55 + rand() * 0.45;
    // Six petals, cupped, round a bright eye.
    const middle = new THREE.Vector3(Math.cos(a) * r, tall, Math.sin(a) * r);
    const span = 0.045 + rand() * 0.024;
    const petals: Leaf[] = Array.from({ length: 6 }, (_, k) => {
      const b = (k / 6) * Math.PI * 2 + a;
      return { at: middle, along: new THREE.Vector3(Math.cos(b), 0.34, Math.sin(b)).normalize(), out: new THREE.Vector3(Math.cos(b) * -0.3, 1, Math.sin(b) * -0.3).normalize(), long: span, wide: span * 0.95, tone: 0.8 + (k % 2) * 0.18 };
    });
    heads.push(leaves(petals), shaded(new THREE.SphereGeometry(span * 0.3, 6, 4).scale(1, 0.7, 1).translate(middle.x, middle.y + 0.004, middle.z), () => 1.7));
    stalks.push(new THREE.ConeGeometry(0.008, tall, 4).translate(Math.cos(a) * r, tall / 2, Math.sin(a) * r));
  }
  const blossoms = new THREE.InstancedMesh(mergeGeometries(heads), sway(new THREE.MeshStandardMaterial({ map: leaf, vertexColors: true, side: THREE.DoubleSide, roughness: 0.75 }), 0.03, true), ROOM.flowers);
  const greens = new THREE.InstancedMesh(mergeGeometries(stalks), sway(new THREE.MeshStandardMaterial({ map: leaf, color: 0x5f8a3c, roughness: 0.9 }), 0.03), ROOM.flowers);
  blossoms.setColorAt(0, new THREE.Color(1, 1, 1));
  // A tree or a cabin painted on the water gets a small island to stand on.
  const isles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ map: groundTexture(kit, 90), color: 0x86974c, roughness: 0.95 }), 40);
  for (const mesh of [blossoms, greens, isles]) {
    mesh.frustumCulled = false;
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    mesh.count = 0;
    scene.add(mesh);
  }

  const patches = valleyPatches(kit, scene, 140);
  const butterflies = buildButterflies(kit, scene);
  const cloudMaps = [3, 8, 14].map((seed) => cloudTexture(kit, seed));
  const cloudShape = new THREE.PlaneGeometry(1, 1);
  const clouds: Array<{ item: Item; mesh: THREE.Mesh; material: THREE.MeshBasicMaterial; base: THREE.Color }> = [];
  const rock = groundTexture(kit, 44);
  const rockMaterial = new THREE.MeshStandardMaterial({ map: rock, bumpMap: rock, bumpScale: 0.7, vertexColors: true, roughness: 0.92, envMapIntensity: 0.4 });
  const peaks: Array<{ item: Item; mesh: THREE.Mesh }> = [];

  const logs = woodTexture(kit, 61, [176, 128, 84], [86, 56, 38], 9);
  const shingles = shingleTexture(kit, 62);
  const logMaterial = new THREE.MeshStandardMaterial({ map: logs, bumpMap: logs, bumpScale: 3, roughness: 0.85 });
  const windowGlow = new THREE.MeshStandardMaterial({ color: 0x4a3a26, map: leaf, emissive: 0xffb45a, emissiveIntensity: 0.3, roughness: 0.4 });
  const wallShape = mergeGeometries([
    ...Array.from({ length: 7 }, (_, i) => new THREE.CylinderGeometry(0.042, 0.042, 1.06, 8).rotateZ(Math.PI / 2).translate(0, 0.04 + i * 0.076, 0.36)),
    ...Array.from({ length: 7 }, (_, i) => new THREE.CylinderGeometry(0.042, 0.042, 1.06, 8).rotateZ(Math.PI / 2).translate(0, 0.04 + i * 0.076, -0.36)),
    ...Array.from({ length: 7 }, (_, i) => new THREE.CylinderGeometry(0.042, 0.042, 0.82, 8).rotateX(Math.PI / 2).translate(0.47, 0.078 + i * 0.076, 0)),
    ...Array.from({ length: 7 }, (_, i) => new THREE.CylinderGeometry(0.042, 0.042, 0.82, 8).rotateX(Math.PI / 2).translate(-0.47, 0.078 + i * 0.076, 0)),
    new THREE.CylinderGeometry(0.0001, 0.51, 0.42, 4, 1).rotateY(Math.PI / 4).scale(1.3, 1, 1).translate(0, 0.76, 0),
    new THREE.BoxGeometry(0.14, 0.5, 0.14).translate(0.27, 0.92, -0.08),
  ]);
  const roofShape = mergeGeometries([1, -1].map((side) => new THREE.BoxGeometry(1.24, 0.05, 0.66).rotateX(side * 0.78).translate(0, 0.78, side * 0.235)));
  const windowShape = mergeGeometries([[-0.28, 0.41], [0.28, 0.41], [-0.28, -0.41], [0.28, -0.41]].map(([x, z]) => new THREE.BoxGeometry(0.17, 0.17, 0.02).translate(x, 0.32, z)));
  const homes: Array<{ item: Item; group: THREE.Group; roof: THREE.MeshStandardMaterial }> = [];

  // Company. Birds come for three trees, deer for six.
  const wing = new THREE.BufferGeometry();
  wing.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0.16, 0, 0, -0.12, 0.62, 0, -0.1, 0, 0, 0.16, 0.62, 0, -0.1, 0.44, 0, 0.1]), 3));
  wing.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(12), 2));
  wing.computeVertexNormals();
  const feather = new THREE.MeshStandardMaterial({ color: 0x39404a, map: leaf, side: THREE.DoubleSide, roughness: 0.9 });
  const birds = Array.from({ length: 7 }, (_, i) => {
    const group = new THREE.Group();
    const right = new THREE.Mesh(wing, feather);
    const left = new THREE.Mesh(wing, feather);
    left.scale.x = -1;
    group.add(right, left);
    group.scale.setScalar(1.5);
    group.visible = false;
    scene.add(group);
    return { group, right, left, phase: i * 0.9 };
  });
  const coat = groundTexture(kit, 91);
  const hide = new THREE.MeshStandardMaterial({ map: coat, bumpMap: coat, bumpScale: 0.2, color: 0xc08a58, roughness: 0.95 });
  const deerShape = deerGeometry();
  const deer = [[9, 27, 0.6], [11.5, 29, -0.9], [7.6, 31, 2.2]].map(([x, d, face], i) => {
    const mesh = new THREE.Mesh(deerShape, hide);
    mesh.castShadow = true;
    mesh.scale.setScalar(i === 2 ? 0.62 : 0.95);
    mesh.position.set(x, heightAt(x, -d), -d);
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, x, d, face, here: 0 };
  });

  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const at = new THREE.Vector3();
  const size = new THREE.Vector3();
  const tint = new THREE.Color();
  const skyTint = new THREE.Color();
  let deerHere = 0;
  const meadow: Place[] = [];

  /** How far along its growing something is, with a little spring at the end. */
  const grown = (age: number): number => {
    const t = Math.min(1, age / SPROUT);
    return t >= 1 ? 1 : 1 - Math.pow(1 - t, 3) * Math.cos(t * 5.5);
  };

  const setInstance = (item: Item): void => {
    const { place, dab } = item;
    const g = Math.max(0.02, grown(item.age));
    turn.setFromAxisAngle(Y, dab.seed * 2.4);
    at.set(place.x, place.y - 0.05, place.z);
    if (dab.kind === 'tree') {
      const fat = place.species === 'spruce' ? place.wide / place.tall / 0.5 : 1;
      size.set(place.tall * g * fat, place.tall * g, place.tall * g * fat);
      matrix.compose(at, turn, size);
      const mine = groves[place.species];
      mine.crown.setMatrixAt(item.slot, matrix);
      mine.stem.setMatrixAt(item.slot, matrix);
      mine.crown.instanceMatrix.needsUpdate = true;
      mine.stem.instanceMatrix.needsUpdate = true;
      // Where the grove is has changed, so work out again whether it is in view.
      mine.crown.boundingSphere = null;
      mine.stem.boundingSphere = null;
    } else {
      size.set(place.wide * g, place.tall * g, place.wide * g * 0.8);
      matrix.compose(at, turn, size);
      blossoms.setMatrixAt(item.slot, matrix);
      greens.setMatrixAt(item.slot, matrix);
      blossoms.instanceMatrix.needsUpdate = true;
      greens.instanceMatrix.needsUpdate = true;
    }
  };

  const clear = (): void => {
    items.length = 0;
    for (const g of [groves.spruce, groves.maple, groves.birch]) { g.used = 0; g.crown.count = 0; g.stem.count = 0; }
    blossoms.count = 0;
    greens.count = 0;
    isles.count = 0;
    patches.clear();
    for (const c of clouds) { scene.remove(c.mesh); c.material.dispose(); }
    for (const p of peaks) { scene.remove(p.mesh); p.mesh.geometry.dispose(); }
    for (const h of homes) { scene.remove(h.group); h.roof.dispose(); }
    clouds.length = 0;
    peaks.length = 0;
    homes.length = 0;
  };

  const add = (dab: Dab, ready = false): Place => {
    const same = items.filter((item) => item.dab.kind === dab.kind);
    if (same.length >= ROOM[dab.kind]) {
      // No more room: the new one goes over the oldest, and the rest stay as they are.
      const rest = items.filter((item) => item !== same[0]);
      clear();
      for (const item of rest) add(item.dab, true);
    }
    const place = placeOf(dab);
    const item: Item = { dab, place, age: ready ? SPROUT : 0, slot: 0 };
    items.push(item);
    tint.setRGB(dab.colour.r, dab.colour.g, dab.colour.b, THREE.SRGBColorSpace);
    if (dab.kind === 'tree') {
      const g = groves[place.species];
      item.slot = g.used;
      g.used += 1;
      g.crown.count = g.used;
      g.stem.count = g.used;
      g.crown.setColorAt(item.slot, tint.clone().multiplyScalar(place.species === 'spruce' ? 2 : 1.6));
      if (g.crown.instanceColor) g.crown.instanceColor.needsUpdate = true;
      setInstance(item);
    } else if (dab.kind === 'flowers') {
      item.slot = blossoms.count;
      blossoms.count += 1;
      greens.count += 1;
      blossoms.setColorAt(item.slot, tint.clone().multiplyScalar(1.5));
      if (blossoms.instanceColor) blossoms.instanceColor.needsUpdate = true;
      setInstance(item);
    } else if (dab.kind === 'cloud') {
      const material = new THREE.MeshBasicMaterial({ map: cloudMaps[dab.seed % cloudMaps.length], transparent: true, depthWrite: false, fog: false });
      const mesh = new THREE.Mesh(cloudShape, material);
      mesh.position.set(place.x, place.y, place.z);
      mesh.scale.set(place.wide * 1.25, place.tall * 1.25, 1);
      mesh.renderOrder = 1;
      scene.add(mesh);
      clouds.push({ item, mesh, material, base: tint.clone() });
    } else if (dab.kind === 'mountain') {
      const mesh = new THREE.Mesh(peakGeometry(dab), rockMaterial);
      mesh.position.set(place.x, 0, place.z);
      scene.add(mesh);
      peaks.push({ item, mesh });
    } else {
      const group = new THREE.Group();
      const roof = new THREE.MeshStandardMaterial({ map: shingles, bumpMap: shingles, bumpScale: 2, roughness: 0.85 });
      roof.color.copy(tint).multiplyScalar(2.1);
      for (const [shape, material] of [[wallShape, logMaterial], [windowShape, windowGlow]] as Array<[THREE.BufferGeometry, THREE.MeshStandardMaterial]>) {
        const mesh = new THREE.Mesh(shape, material);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);
      }
      const top = new THREE.Mesh(roofShape, roof);
      top.castShadow = true;
      group.add(top);
      group.position.set(place.x, place.y, place.z);
      group.rotation.y = Math.atan2(EYE.x - place.x, EYE.z - place.z) + (dab.seed % 2 === 0 ? 0.45 : -0.45);
      scene.add(group);
      homes.push({ item, group, roof });
    }
    if (!place.afloat && place.d < 120) {
      if (dab.kind === 'tree') patches.add(place.x, place.z, place.wide * 0.95);
      else if (dab.kind === 'cabin') patches.add(place.x, place.z, place.wide * 1.55);
    }
    if (place.afloat && isles.count < 40) {
      matrix.compose(at.set(place.x, LAKE.level - 0.25, place.z), turn.identity(), size.set(place.wide * 0.75, 0.55, place.wide * 0.6));
      isles.setMatrixAt(isles.count, matrix);
      isles.count += 1;
      isles.instanceMatrix.needsUpdate = true;
    }
    return place;
  };

  return {
    add,
    clear() { clear(); for (const d of deer) d.here = 0; },
    get deer() { return deerHere; },
    trees() {
      const out: Place[] = [];
      for (const { dab, place, age } of items) if (dab.kind === 'tree' && age >= SPROUT && !place.afloat) out.push(place);
      return out;
    },
    blocks(x, z) {
      const near: Array<{ x: number; z: number; r: number }> = [];
      for (const { dab, place, age } of items) {
        if (dab.kind !== 'tree' && dab.kind !== 'cabin') continue;
        if (Math.abs(place.x - x) > 9 || Math.abs(place.z - z) > 9 || age < 0.4) continue;
        near.push({ x: place.x, z: place.z, r: dab.kind === 'tree' ? place.tall * 0.035 + 0.12 : place.wide * 0.62 });
      }
      return near;
    },
    update(dt, clock, day, light, rain) {
      let trees = 0;
      meadow.length = 0;
      for (const item of items) {
        if (item.dab.kind === 'flowers' && !item.place.afloat && item.place.d < 60) meadow.push(item.place);
        if (item.dab.kind === 'tree') trees += 1;
        if (item.age >= SPROUT) continue;
        item.age += dt;
        if (item.dab.kind === 'tree' || item.dab.kind === 'flowers') setInstance(item);
      }
      butterflies.update(clock, day, rain, meadow);
      const late = Math.max(0, (day - 0.68) / 0.32);
      skyTint.setRGB(1.18, 1.18, 1.18).lerp(light.sun, 0.12 + late * 0.75).multiplyScalar(1 - late * 0.12);
      for (const c of clouds) {
        const g = Math.min(1, c.item.age / SPROUT);
        c.material.opacity = g;
        c.material.color.copy(c.base).lerp(tint.setRGB(1, 1, 1), 0.3).multiply(skyTint);
        c.mesh.position.x = c.item.place.x + Math.sin(clock * 0.012 + c.item.dab.seed) * 9 - Math.sin(c.item.dab.seed) * 9;
        c.mesh.scale.set(c.item.place.wide * 1.25 * (0.6 + 0.4 * g), c.item.place.tall * 1.25 * (0.6 + 0.4 * g), 1);
      }
      for (const p of peaks) {
        const g = 1 - Math.pow(1 - Math.min(1, p.item.age / SPROUT), 3);
        p.mesh.scale.set(p.item.place.wide, p.item.place.tall * Math.max(0.01, g), p.item.place.wide * 0.55);
      }
      windowGlow.emissiveIntensity = 0.25 + late * 2.6;
      for (const h of homes) {
        const g = Math.max(0.02, grown(h.item.age));
        const s = h.item.place.tall / 1.15;
        h.group.scale.setScalar(s * g);
        if (h.item.age >= SPROUT && Math.random() < dt * 2.4) {
          const a = h.group.rotation.y;
          motes.add({
            x: h.item.place.x + Math.cos(a) * 0.27 * s, y: h.item.place.y + 1.2 * s, z: h.item.place.z - Math.sin(a) * 0.27 * s,
            vx: 0.13 * s, vy: 0.17 * s, vz: 0, life: 7, size: 0.2 * s, grow: 0.13 * s, r: 0.16 + light.horizon.r * 0.5 * light.ambient, g: 0.16 + light.horizon.g * 0.5 * light.ambient, b: 0.17 + light.horizon.b * 0.5 * light.ambient, alpha: 0.17, wander: 0.5,
          });
        }
      }
      birds.forEach((b, i) => {
        b.group.visible = trees >= 3 && i < Math.min(birds.length, trees - 1) && day < 0.97;
        if (!b.group.visible) return;
        const a = clock * 0.085 + b.phase * 0.16 + (i % 2) * 0.1;
        const r = 34 + Math.sin(clock * 0.06 + b.phase) * 9;
        const px = Math.cos(a) * r * 1.35;
        const pz = -62 + Math.sin(a) * r;
        b.group.position.set(px, 7 + Math.sin(clock * 0.21 + b.phase) * 2.6, pz);
        b.group.rotation.y = Math.atan2(-Math.sin(a) * 1.35, Math.cos(a));
        const flap = Math.sin(clock * 7 + b.phase * 3) * (0.35 + 0.3 * Math.sin(clock * 0.6 + b.phase));
        b.right.rotation.z = flap;
        b.left.rotation.z = -flap;
      });
      deerHere = 0;
      deer.forEach((d, i) => {
        const wanted = trees >= 6 + i * 2;
        d.here = Math.min(1, Math.max(0, d.here + (wanted ? dt : -dt) * 0.12));
        d.mesh.visible = d.here > 0.01;
        if (!d.mesh.visible) return;
        deerHere += 1;
        const walking = d.here < 1;
        const away = (1 - d.here) * 26;
        const x = d.x + away;
        d.mesh.position.set(x, heightAt(x, -d.d) + (walking ? Math.abs(Math.sin(clock * 5 + i)) * 0.06 : 0), -d.d);
        d.mesh.rotation.y = walking ? -Math.PI / 2 : d.face + Math.sin(clock * 0.13 + i * 2) * 0.7;
        d.mesh.rotation.x = walking ? 0 : Math.max(0, Math.sin(clock * 0.19 + i * 2.1)) * 0.2;
      });
    },
  };
}
