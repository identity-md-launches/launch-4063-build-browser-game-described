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

/** A spruce one metre tall: tiers of drooping, ragged boughs. Fewer tiers and sides for one far away. */
export function spruceCrown(count: number, around: number, rows: number): THREE.BufferGeometry {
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
    tier.translate(0, 0.14 + t * 0.78 + tall * 0.5, 0);
    tier.computeVertexNormals();
    tiers.push(shaded(tier, (x, y, z) => 0.42 + 0.62 * Math.min(1, Math.hypot(x, z) / reach) + y * 0.12));
  }
  return mergeGeometries(tiers);
}
