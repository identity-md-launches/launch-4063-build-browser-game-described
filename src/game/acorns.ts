// Acorns: the ones the trees in the valley drop, lying in the grass until the
// player walks by and gathers them, and the ones kept in the clay bowl by the
// window, one acorn in the bowl for each the player has.
//
// Every full grown tree out there, painted or planted by the squirrel, lets
// one fall now and then; rain shakes them loose faster. Each one lying in the
// grass sends up a small gold glint, so they can be seen from the window.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { heightAt, lakeAt, type Place } from './lay';
import type { Motes } from './motes';
import { foliageTexture } from './textures';

/** The most acorns lying in the valley at once. */
const MOST_LYING = 12;
/** The most the bowl shows; the count can go higher. */
const BOWL_SHOWS = 13;
/** Walk this close and an acorn is gathered. */
const GATHER_AT = 1.35;

interface Lying { group: THREE.Group; x: number; y: number; z: number; age: number; glint: number }

export interface Acorns {
  /** One acorn model, two centimetres long, for a hand to hold. */
  model(): THREE.Group;
  /** Show this many acorns in the bowl. */
  bowl(count: number): void;
  /** The trees that are standing, and how fast acorns fall (1 normal, more in rain). Returns where one fell, or null. */
  update(dt: number, clock: number, trees: Place[], rate: number): THREE.Vector3 | null;
  /** Gathers what lies near a point. Returns where each one was. */
  gather(x: number, z: number): THREE.Vector3[];
  /** How many lie in the valley now. */
  readonly lying: number;
  /** The nearest lying acorn to a point, or null. */
  nearest(x: number, z: number): THREE.Vector3 | null;
  clear(): void;
}

export function buildAcorns(kit: Kit, scene: THREE.Scene, motes: Motes, bowlAt: THREE.Vector3): Acorns {
  const grain = foliageTexture(kit, 77);
  const shellMaterial = new THREE.MeshStandardMaterial({ color: 0xb98443, roughness: 0.42, bumpMap: grain, bumpScale: 0.3, emissive: 0x3a2008, emissiveIntensity: 0.25 });
  const cupMaterial = new THREE.MeshStandardMaterial({ color: 0x5f4026, roughness: 0.95, bumpMap: grain, bumpScale: 1 });
  const shellShape = new THREE.SphereGeometry(0.016, 14, 10).scale(1, 1.3, 1);
  const cupShape = new THREE.SphereGeometry(0.0175, 14, 6, 0, Math.PI * 2, 0, 1.4);
  const stalkShape = new THREE.CylinderGeometry(0.0022, 0.0028, 0.01, 6);
  const model = (): THREE.Group => {
    const group = new THREE.Group();
    const shell = new THREE.Mesh(shellShape, shellMaterial);
    const cup = new THREE.Mesh(cupShape, cupMaterial);
    cup.position.y = 0.005;
    const stalk = new THREE.Mesh(stalkShape, cupMaterial);
    stalk.position.y = 0.025;
    group.add(shell, cup, stalk);
    return group;
  };

  // The bowl: acorns heaped from the middle out.
  const inBowl: THREE.Group[] = [];
  for (let i = 0; i < BOWL_SHOWS; i += 1) {
    const a = i * 2.4;
    const r = 0.022 * Math.sqrt(i);
    const one = model();
    one.position.set(bowlAt.x + Math.cos(a) * r, 0.845 + (0.03 - r * 0.25), bowlAt.z + Math.sin(a) * r);
    one.rotation.set(0.8 * Math.sin(a), a, 0.6 * Math.cos(a));
    one.visible = false;
    scene.add(one);
    inBowl.push(one);
  }

  const lying: Lying[] = [];
  let fallIn = 4;
  const remove = (one: Lying): void => {
    scene.remove(one.group);
    lying.splice(lying.indexOf(one), 1);
  };

  return {
    model,
    bowl(count) { inBowl.forEach((one, i) => { one.visible = i < count; }); },
    get lying() { return lying.length; },
    update(dt, clock, trees, rate) {
      let fell: THREE.Vector3 | null = null;
      fallIn -= dt * rate;
      if (fallIn <= 0) {
        fallIn = 6 + Math.random() * 5;
        if (trees.length > 0 && lying.length < MOST_LYING) {
          // Under the crown of one of the trees, on dry ground.
          const tree = trees[Math.floor(Math.random() * trees.length)];
          for (let tries = 0; tries < 6 && !fell; tries += 1) {
            const a = Math.random() * Math.PI * 2;
            const r = 0.9 + tree.wide * (0.25 + Math.random() * 0.3);
            const x = tree.x + Math.cos(a) * r;
            const z = tree.z + Math.sin(a) * r;
            if (lakeAt(x, z) < 1.15 || z > -7) continue;
            const y = heightAt(x, z);
            const group = model();
            // Out in the grass they are drawn three times life size, so a walker can see them.
            group.scale.setScalar(3);
            group.position.set(x, y + 0.04, z);
            group.rotation.set(1.3, Math.random() * 6, 0);
            scene.add(group);
            lying.push({ group, x, y, z, age: 0, glint: Math.random() });
            fell = new THREE.Vector3(x, y, z);
          }
        }
      }
      for (const one of lying) {
        one.age += dt;
        // It drops from the branches, and settles with a little bounce.
        const t = Math.min(1, one.age / 0.7);
        const fall = t < 1 ? (1 - t * t) * 3.2 : 0;
        const bounce = one.age > 0.7 && one.age < 1.1 ? Math.sin(((one.age - 0.7) / 0.4) * Math.PI) * 0.12 : 0;
        one.group.position.y = one.y + 0.04 + fall + bounce;
        one.glint -= dt;
        if (one.glint <= 0) {
          one.glint = 0.55 + Math.random() * 0.4;
          motes.add({ x: one.x + (Math.random() - 0.5) * 0.2, y: one.y + 0.15, z: one.z + (Math.random() - 0.5) * 0.2, vy: 0.45, life: 1.4, size: 0.09, grow: -0.04, r: 2.4, g: 1.7, b: 0.6, alpha: 0.75, wander: 0.2 });
        }
        one.group.rotation.y += dt * 0.4 * Math.sin(clock + one.x);
      }
      return fell;
    },
    gather(x, z) {
      const got: THREE.Vector3[] = [];
      for (const one of lying.slice()) {
        if (one.age < 0.8 || Math.hypot(one.x - x, one.z - z) > GATHER_AT) continue;
        got.push(new THREE.Vector3(one.x, one.y, one.z));
        remove(one);
      }
      return got;
    },
    nearest(x, z) {
      let best: Lying | null = null;
      let least = Infinity;
      for (const one of lying) {
        const d = Math.hypot(one.x - x, one.z - z);
        if (d < least) { least = d; best = one; }
      }
      return best ? new THREE.Vector3(best.x, best.y, best.z) : null;
    },
    clear() { for (const one of lying.slice()) remove(one); fallIn = 4; },
  };
}
