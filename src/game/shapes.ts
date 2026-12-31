// Tree shapes used both for what the player paints and for the woods that were
// always there.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeRng } from './textures';

/** Bakes a light and dark tone into a shape, so foliage has depth without a texture for it. */
export function shaded(geometry: THREE.BufferGeometry, tone: (x: number, y: number, z: number) => number): THREE.BufferGeometry {
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  const p = flat.attributes.position;
  const colour = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i += 1) colour.fill(tone(p.getX(i), p.getY(i), p.getZ(i)), i * 3, i * 3 + 3);
  flat.setAttribute('color', new THREE.BufferAttribute(colour, 3));
  return flat;
}

/** Joins the still parts of a figure, so each part that moves is drawn once for each material on it. */
export function fuse(parent: THREE.Object3D, keep: THREE.Object3D[] = []): void {
  const piles = new Map<THREE.Material, THREE.BufferGeometry[]>();
  for (const child of parent.children.slice()) {
    if (!(child instanceof THREE.Mesh) || keep.includes(child)) continue;
    const material: THREE.Material = child.material;
    const from: THREE.BufferGeometry = child.geometry;
    child.updateMatrix();
    const shape = (from.index ? from.toNonIndexed() : from.clone()).applyMatrix4(child.matrix);
    const pile = piles.get(material);
    if (pile) pile.push(shape); else piles.set(material, [shape]);
    parent.remove(child);
  }
  for (const [material, pile] of piles) {
    const mesh = new THREE.Mesh(mergeGeometries(pile), material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
  }
}

/** One loose leaf or sprig: where it is, which way it points, which way the crown faces there, its size and its tone. */
export interface Leaf { at: THREE.Vector3; along: THREE.Vector3; out: THREE.Vector3; long: number; wide: number; tone: number }

/** Leaves as small kites, lit like the crown they stand on, to break up its outline. */
export function leaves(list: Leaf[]): THREE.BufferGeometry {
  const position = new Float32Array(list.length * 18);
  const normal = new Float32Array(list.length * 18);
  const uv = new Float32Array(list.length * 12);
  const colour = new Float32Array(list.length * 18);
  const across = new THREE.Vector3();
  const p = new THREE.Vector3();
  const corners: Array<[number, number]> = [[0, 0], [0.45, 0.5], [1, 0], [0, 0], [1, 0], [0.45, -0.5]];
  list.forEach((leaf, n) => {
    across.crossVectors(leaf.along, leaf.out).normalize();
    corners.forEach(([l, w], k) => {
      const i = n * 6 + k;
      p.copy(leaf.at).addScaledVector(leaf.along, l * leaf.long).addScaledVector(across, w * leaf.wide);
      position.set([p.x, p.y, p.z], i * 3);
      normal.set([leaf.out.x, leaf.out.y, leaf.out.z], i * 3);
      uv.set([n * 0.37 + l * 0.2, n * 0.19 + w * 0.2], i * 2);
      colour.fill(leaf.tone * (0.82 + l * 0.3), i * 3, i * 3 + 3);
    });
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(position, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.BufferAttribute(colour, 3));
  return g;
}

/** A spruce one metre tall: tiers of drooping, ragged boughs. Fewer tiers and sides for one far away. sprigs is how many needle tips fringe each tier. */
export function spruceCrown(count: number, around: number, rows: number, sprigs = 0): THREE.BufferGeometry {
  const rand = makeRng(9);
  const tiers: THREE.BufferGeometry[] = [];
  for (let i = 0; i < count; i += 1) {
    const t = i / (count - 1);
    const reach = 0.26 * Math.pow(1 - t, 0.82) + 0.022;
    const tall = (1.8 / count) * (1 - t * 0.35);
    const tier = new THREE.ConeGeometry(reach, tall, around, rows, true);
    const p = tier.attributes.position;
    const twist = rand() * 3;
    for (let k = 0; k < p.count; k += 1) {
      const x = p.getX(k);
      const y = p.getY(k);
      const z = p.getZ(k);
      const down = 0.5 - y / tall;
      const a = Math.atan2(z, x);
      const ragged = 1 + down * (0.24 * Math.sin(a * 9 + twist) + 0.12 * Math.sin(a * 5 + twist * 2));
      p.setXYZ(k, x * ragged, y - down * down * 0.045 * (1 + 0.6 * Math.sin(a * 9 + twist)), z * ragged);
    }
    const uv = tier.attributes.uv;
    for (let k = 0; k < uv.count; k += 1) uv.setXY(k, uv.getX(k) * 5 + i * 0.37, uv.getY(k) * 1.2);
    tier.translate(0, 0.14 + t * 0.78 + tall * 0.5, 0);
    const fringe: Leaf[] = [];
    for (let k = 0; k < sprigs; k += 1) {
      // Two rows of needle tips: one round the rim, one further up the bough.
      const high = k % 3 === 2;
      const a = (k / sprigs) * Math.PI * 2 * (high ? 2.03 : 1) + rand() * 0.3;
      const ragged = 1 + 0.24 * Math.sin(a * 9 + twist) + 0.12 * Math.sin(a * 5 + twist * 2);
      const part = high ? 0.62 : 0.93;
      const r = reach * part * (high ? 1 : ragged);
      const y = 0.14 + t * 0.78 + tall * (1 - part) - (high ? 0 : 0.045 * (1 + 0.6 * Math.sin(a * 9 + twist)));
      const out = new THREE.Vector3(Math.cos(a) * 0.8, 0.6, Math.sin(a) * 0.8);
      const along = new THREE.Vector3(Math.cos(a), -0.55 - rand() * 0.5, Math.sin(a)).normalize();
      fringe.push({ at: new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r), along, out, long: 0.035 + reach * 0.16 * (0.7 + rand() * 0.6), wide: 0.012 + reach * 0.09, tone: 1.04 + rand() * 0.22 });
    }
    tier.computeVertexNormals();
    tiers.push(shaded(tier, (x, y, z) => 0.42 + 0.62 * Math.min(1, Math.hypot(x, z) / reach) + y * 0.12));
    if (fringe.length > 0) tiers.push(leaves(fringe));
  }
  return mergeGeometries(tiers);
}
