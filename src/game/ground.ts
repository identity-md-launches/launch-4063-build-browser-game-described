// What ties things to the ground: a soft dark patch under whatever stands on
// it, for the places the sun's shadow does not reach (indoors, and everywhere
// at low quality, where there are no shadows at all).
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { heightAt } from './lay';
import { context } from './textures';

/** Centre x and z, width, depth, turn and darkness of one patch. */
export type Patch = [number, number, number, number, number, number];

/** A soft black spot, dark in the middle and clear at the edge. */
function spotMaterial(kit: Kit, opacity: number): THREE.MeshBasicMaterial {
  const canvas = kit.canvas2d(128, 128);
  const ctx = context(canvas);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(0, 0, 0, 1)');
  g.addColorStop(0.45, 'rgba(0, 0, 0, 0.72)');
  g.addColorStop(0.75, 'rgba(0, 0, 0, 0.22)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const map = new THREE.CanvasTexture(canvas);
  return new THREE.MeshBasicMaterial({ map, color: 0x140b06, transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
}

/** Patches on a flat floor, all in one mesh. */
export function floorPatches(kit: Kit, patches: Patch[], y: number): THREE.Mesh {
  const position: number[] = [];
  const uv: number[] = [];
  const colour: number[] = [];
  const index: number[] = [];
  const corners: Array<[number, number]> = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]];
  patches.forEach(([x, z, w, d, turn, dark], n) => {
    const c = Math.cos(turn);
    const s = Math.sin(turn);
    for (const [u, v] of corners) {
      position.push(x + u * w * c + v * d * s, y, z - u * w * s + v * d * c);
      uv.push(u + 0.5, v + 0.5);
      colour.push(1, 1, 1, dark);
    }
    index.push(n * 4, n * 4 + 2, n * 4 + 1, n * 4, n * 4 + 3, n * 4 + 2);
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(position), 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2));
  geometry.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colour), 4));
  geometry.setIndex(index);
  const material = spotMaterial(kit, 1);
  material.vertexColors = true;
  const mesh = new THREE.Mesh(geometry, material);
  mesh.renderOrder = 1;
  return mesh;
}

export interface ValleyPatches { add(x: number, z: number, wide: number): void; clear(): void }

/** Patches in the valley, each lying along the slope it is on. */
export function valleyPatches(kit: Kit, scene: THREE.Scene, most: number): ValleyPatches {
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), spotMaterial(kit, 0.5), most);
  mesh.count = 0;
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;
  scene.add(mesh);
  const up = new THREE.Vector3(0, 1, 0);
  const slope = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const matrix = new THREE.Matrix4();
  return {
    add(x, z, wide) {
      if (mesh.count >= most) return;
      const e = Math.max(0.4, wide * 0.4);
      slope.set(heightAt(x - e, z) - heightAt(x + e, z), 2 * e, heightAt(x, z - e) - heightAt(x, z + e)).normalize();
      turn.setFromUnitVectors(up, slope);
      matrix.compose(new THREE.Vector3(x, heightAt(x, z) + 0.05, z), turn, new THREE.Vector3(wide, 1, wide));
      mesh.setMatrixAt(mesh.count, matrix);
      mesh.count += 1;
      mesh.instanceMatrix.needsUpdate = true;
    },
    clear() { mesh.count = 0; },
  };
}
