// The squirrel on the sill. It comes by a few times a day, waits a while for an
// acorn, eats what it is given, and in the evening curls up and sleeps.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { SILL } from './studio';
import { fuse } from './shapes';
import { foliageTexture } from './textures';

export type SquirrelMood = 'away' | 'coming' | 'waiting' | 'eating' | 'leaving' | 'asleep';

export interface Squirrel {
  readonly mood: SquirrelMood;
  readonly at: THREE.Vector3;
  reset(): void;
  feed(): void;
  update(dt: number, clock: number, day: number): SquirrelMood;
}

/** When it sets out for the sill, as a part of the day. */
const VISITS = [0.1, 0.32, 0.54, 0.74, 0.9];
const PATIENCE = 42;

export function buildSquirrel(kit: Kit, scene: THREE.Scene): Squirrel {
  const furMap = foliageTexture(kit, 120);
  const fur = new THREE.MeshStandardMaterial({ color: 0xd98244, map: furMap, bumpMap: furMap, bumpScale: 0.25, roughness: 0.9, envMapIntensity: 1.2, emissive: 0x3a1c0a, emissiveIntensity: 0.35 });
  const pale = new THREE.MeshStandardMaterial({ color: 0xf2dfc4, map: furMap, roughness: 0.95 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x17110e, map: furMap, roughness: 0.2 });
  const nut = new THREE.MeshStandardMaterial({ color: 0xc08a45, map: furMap, roughness: 0.6 });
  const group = new THREE.Group();
  const part = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D, x: number, y: number, z: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(g, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const body = new THREE.Group();
  group.add(body);
  part(new THREE.SphereGeometry(0.055, 18, 14).scale(0.9, 1.25, 1), fur, body, 0, 0.066, 0);
  part(new THREE.SphereGeometry(0.042, 14, 12).scale(0.85, 1.3, 0.7), pale, body, 0, 0.066, 0.026);
  for (const side of [-1, 1]) {
    part(new THREE.SphereGeometry(0.03, 12, 8).scale(0.7, 1.1, 1.2), fur, body, side * 0.042, 0.034, 0.014);
    part(new THREE.SphereGeometry(0.014, 10, 6).scale(1, 0.6, 2), fur, body, side * 0.034, 0.008, 0.042);
  }
  const head = new THREE.Group();
  head.position.set(0, 0.148, 0.026);
  body.add(head);
  part(new THREE.SphereGeometry(0.038, 18, 14).scale(0.92, 0.92, 1.1), fur, head, 0, 0, 0);
  part(new THREE.SphereGeometry(0.02, 12, 8).scale(1, 0.8, 1.1), pale, head, 0, -0.012, 0.03);
  part(new THREE.SphereGeometry(0.0055, 8, 6), dark, head, 0, -0.004, 0.052);
  for (const side of [-1, 1]) {
    part(new THREE.SphereGeometry(0.0078, 10, 8), dark, head, side * 0.025, 0.009, 0.026);
    part(new THREE.ConeGeometry(0.011, 0.036, 8), fur, head, side * 0.02, 0.043, -0.006).rotation.z = -side * 0.22;
  }
  const paws = new THREE.Group();
  paws.position.set(0, 0.092, 0.05);
  body.add(paws);
  for (const side of [-1, 1]) part(new THREE.CapsuleGeometry(0.0085, 0.034, 4, 8).rotateX(1.1), fur, paws, side * 0.018, 0, 0);
  const snack = part(new THREE.SphereGeometry(0.015, 10, 8).scale(1, 1.3, 1), nut, paws, 0, 0.006, 0.024);
  const tail = new THREE.Group();
  tail.position.set(0, 0.03, -0.045);
  body.add(tail);
  const curve = [[0, 0, 0, 0.018], [0, 0.03, -0.038, 0.027], [0, 0.08, -0.052, 0.035], [0, 0.135, -0.046, 0.039], [0, 0.185, -0.042, 0.036], [0, 0.222, -0.062, 0.026], [0, 0.236, -0.088, 0.013]];
  for (let i = 0; i < 24; i += 1) {
    const t = (i / 23) * (curve.length - 1);
    const k = Math.min(curve.length - 2, Math.floor(t));
    const f = t - k;
    const mixed = [0, 1, 2, 3].map((c) => curve[k][c] + (curve[k + 1][c] - curve[k][c]) * f);
    part(new THREE.SphereGeometry(mixed[3], 12, 9).scale(0.82, 1, 1), fur, tail, mixed[0], mixed[1], mixed[2]);
  }
  for (const still of [tail, head, paws]) fuse(still, [snack]);
  fuse(body);
  group.scale.setScalar(1.35);
  group.visible = false;
  scene.add(group);

  const at = new THREE.Vector3(SILL.x, SILL.y + 0.12, SILL.z);
  let mood: SquirrelMood = 'away';
  let since = 0;
  let visit = 0;
  let fed = false;
  return {
    get mood() { return mood; },
    at,
    reset() { mood = 'away'; since = 0; visit = 0; fed = false; group.visible = false; },
    feed() { mood = 'eating'; since = 0; fed = true; },
    update(dt, clock, day) {
      since += dt;
      if (mood === 'away' && visit < VISITS.length && day >= VISITS[visit]) { visit += 1; mood = 'coming'; since = 0; fed = false; }
      if (mood === 'coming' && since > 2.2) { mood = 'waiting'; since = 0; }
      if (mood === 'eating' && since > 5) { mood = visit >= VISITS.length ? 'asleep' : 'leaving'; since = 0; }
      if (mood === 'waiting' && (since > PATIENCE || (visit < VISITS.length && day > VISITS[visit] - 0.04))) { mood = 'leaving'; since = 0; }
      if (mood === 'waiting' && visit >= VISITS.length && since > 14) { mood = 'asleep'; since = 0; }
      if (mood === 'leaving' && since > 2.2) { mood = 'away'; since = 0; }

      group.visible = mood !== 'away';
      if (!group.visible) return mood;
      const travel = mood === 'coming' ? 1 - since / 2.2 : mood === 'leaving' ? since / 2.2 : 0;
      const hop = travel > 0 ? Math.abs(Math.sin(since * 7.2)) * 0.07 : 0;
      group.position.set(SILL.x + travel * 0.5, SILL.y + hop - Math.max(0, travel - 0.6) * 0.9, SILL.z - travel * 1.5);
      group.rotation.y = mood === 'coming' ? 0.1 : mood === 'leaving' ? Math.PI - 0.3 : -0.35 + Math.sin(clock * 0.4) * 0.25;
      const asleep = mood === 'asleep';
      body.scale.y += ((asleep ? 0.62 : 1 + Math.sin(clock * 5) * 0.012) - body.scale.y) * Math.min(1, dt * 3);
      head.rotation.set(asleep ? 0.8 : mood === 'eating' ? 0.25 + Math.sin(clock * 22) * 0.05 : Math.sin(clock * 1.3) * 0.12, asleep ? 0.5 : Math.sin(clock * 0.9) * Math.sin(clock * 0.37) * 0.7, 0);
      paws.position.y = mood === 'eating' ? 0.112 : 0.092;
      snack.visible = mood === 'eating';
      snack.scale.setScalar(mood === 'eating' ? Math.max(0.2, 1 - since / 5.5) : 1);
      tail.rotation.x = asleep ? 0.9 : (fed ? 0.12 : 0.05) * Math.sin(clock * 3.4) + Math.sin(clock * 0.8) * 0.06;
      return mood;
    },
  };
}
