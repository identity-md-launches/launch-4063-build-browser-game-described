// Butterflies: they come to the meadow for the flowers, painted or wild, and
// go to bed before the light does. They settle, sun their wings and move on.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { heightAt, type Place } from './lay';
import { context, finish } from './textures';

const MOST = 9;

/** One wing, painted: a coloured cell pattern with dark veins and pale spots at the rim. */
function wingTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(64, 64);
  const ctx = context(canvas);
  const fill = ctx.createLinearGradient(0, 0, 64, 0);
  fill.addColorStop(0, '#ffffff');
  fill.addColorStop(0.7, '#e8e0d2');
  fill.addColorStop(1, '#54453a');
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, 64, 64);
  ctx.strokeStyle = 'rgba(48, 34, 26, 0.75)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i += 1) { ctx.beginPath(); ctx.moveTo(0, 34); ctx.lineTo(64, i * 13); ctx.stroke(); }
  ctx.fillStyle = '#fff6e0';
  for (let i = 0; i < 5; i += 1) { ctx.beginPath(); ctx.arc(57, 7 + i * 12, 2.4, 0, Math.PI * 2); ctx.fill(); }
  return finish(canvas, false);
}

export interface Butterflies { update(clock: number, day: number, rain: number, flowers: Place[]): void }

export function buildButterflies(kit: Kit, scene: THREE.Scene): Butterflies {
  const wing = new THREE.BufferGeometry();
  // Fore wing and hind wing, four corners each, lying flat with the body along z.
  const points = [0, 0, 0.02, 0.1, 0, 0.09, 0.115, 0, 0.03, 0, 0, -0.005, 0, 0, 0.005, 0.085, 0, 0, 0.065, 0, -0.07, 0, 0, -0.03];
  const uv = [0, 0.5, 0.8, 1, 1, 0.6, 0, 0.4, 0, 0.5, 0.9, 0.5, 0.8, 0.05, 0, 0.3];
  wing.setAttribute('position', new THREE.BufferAttribute(new Float32Array(points), 3));
  wing.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2));
  wing.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
  wing.computeVertexNormals();
  const map = wingTexture(kit);
  const colours = [0xff9d3c, 0x6fb2ff, 0xffe06a, 0xf7f3ea];
  const materials = colours.map((color) => new THREE.MeshStandardMaterial({ color, map, side: THREE.DoubleSide, roughness: 0.7, envMapIntensity: 0.5 }));
  const flock = Array.from({ length: MOST }, (_, i) => {
    const group = new THREE.Group();
    const right = new THREE.Mesh(wing, materials[i % materials.length]);
    const left = new THREE.Mesh(wing, materials[i % materials.length]);
    left.scale.x = -1;
    group.add(right, left);
    group.scale.setScalar(1.25);
    group.rotation.order = 'YXZ';
    group.visible = false;
    scene.add(group);
    return { group, right, left, phase: i * 1.7 };
  });
  return {
    update(clock, day, rain, flowers) {
      const out = day > 0.07 && day < 0.86 && rain < 0.08;
      flock.forEach((b, i) => {
        const near = flowers[i % Math.max(1, flowers.length)];
        b.group.visible = out && near !== undefined && near.d < 60 && i < flowers.length * 3;
        if (!b.group.visible) return;
        // Round and over its flowers, resting a while on each long loop.
        const t = clock * 0.42 + b.phase;
        const rest = Math.max(0, Math.sin(clock * 0.21 + b.phase * 2.3) - 0.55) * 2.2;
        const r = (0.5 + near.wide * 0.35) * (1 - Math.min(1, rest) * 0.4);
        const x = near.x + Math.sin(t) * r + Math.sin(t * 2.7) * 0.25;
        const z = near.z + Math.cos(t * 1.27) * r + Math.cos(t * 3.1) * 0.2;
        const y = heightAt(x, z) + near.tall * 0.95 + (0.35 + 0.3 * Math.sin(clock * 1.9 + b.phase)) * (1 - Math.min(1, rest));
        const p = b.group.position;
        b.group.rotation.y = Math.atan2(x - p.x, z - p.z);
        p.set(x, y, z);
        const flap = 0.25 + (0.5 + 0.5 * Math.sin(clock * (rest > 0.2 ? 2.2 : 19) + b.phase)) * 1.05;
        b.right.rotation.z = flap;
        b.left.rotation.z = -flap;
      });
    },
  };
}
