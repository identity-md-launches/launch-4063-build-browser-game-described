// The five brushes: what each one paints, and how it looks in the rack and in
// the player's hand. A brush is built with its tip at the origin and its
// handle running up +y, so it can be stood in the rack or held to the canvas.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clothTexture, woodTexture } from './textures';
import type { Kind } from './lay';

export interface BrushKind { kind: Kind; name: string; paints: string; short: string }

export const BRUSHES: BrushKind[] = [
  { kind: 'tree', name: 'Fan brush', paints: 'trees', short: 'Trees' },
  { kind: 'cloud', name: 'Big round brush', paints: 'clouds', short: 'Clouds' },
  { kind: 'mountain', name: 'Palette knife', paints: 'mountains', short: 'Mountain' },
  { kind: 'cabin', name: 'Liner brush', paints: 'a little cabin', short: 'Cabin' },
  { kind: 'flowers', name: 'Filbert brush', paints: 'flowers', short: 'Flowers' },
];

export interface BrushModel { group: THREE.Group; tip: THREE.MeshStandardMaterial }

export function buildBrushes(kit: Kit): () => BrushModel[] {
  const grain = woodTexture(kit, 15, [214, 170, 112], [130, 88, 52], 4);
  const hair = clothTexture(kit, 19, 48);
  const steel = new THREE.MeshStandardMaterial({ color: 0xc9ccd0, map: hair, metalness: 0.85, roughness: 0.32 });
  const paints = [0x9c4a34, 0xd9b26a, 0x3d3128, 0x35554f, 0x6a4a86].map((color) => new THREE.MeshStandardMaterial({ color, map: grain, roughness: 0.42 }));
  const handle = (r: number, from: number): THREE.LatheGeometry => new THREE.LatheGeometry([[r * 0.8, 0], [r * 1.35, 0.03], [r * 1.1, 0.08], [r * 0.62, 0.17], [r * 0.4, 0.24], [0.0001, 0.245]].map(([x, y]) => new THREE.Vector2(x, y + from)), 12);
  const heads = (index: number, tip: THREE.MeshStandardMaterial): THREE.Mesh[] => {
    if (index === 0) {
      const fan = new THREE.CylinderGeometry(0.012, 0.047, 0.055, 22, 3).scale(1, 1, 0.2);
      const p = fan.attributes.position;
      for (let i = 0; i < p.count; i += 1) {
        const x = p.getX(i);
        if (p.getY(i) < -0.02) p.setY(i, p.getY(i) + x * x * 9 + 0.004 * Math.sin(x * 900));
      }
      fan.computeVertexNormals();
      return [new THREE.Mesh(fan.translate(0, 0.0275, 0), tip), new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.012, 0.045, 12).translate(0, 0.077, 0), steel)];
    }
    if (index === 1) return [new THREE.Mesh(new THREE.SphereGeometry(0.026, 16, 12).scale(1, 1.35, 1).translate(0, 0.034, 0), tip), new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.021, 0.05, 14).translate(0, 0.082, 0), steel)];
    if (index === 2) {
      const blade = new THREE.CylinderGeometry(0.02, 0.002, 0.085, 4, 1).scale(1, 1, 0.09).translate(0, 0.0425, 0);
      const paint = new THREE.CylinderGeometry(0.013, 0.003, 0.05, 4, 1).scale(1, 1, 0.2).translate(0, 0.028, 0);
      return [new THREE.Mesh(blade, steel), new THREE.Mesh(paint, tip), new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.03, 8).translate(0, 0.095, 0), steel)];
    }
    if (index === 3) return [new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0008, 0.05, 10).translate(0, 0.025, 0), tip), new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.006, 0.05, 10).translate(0, 0.075, 0), steel)];
    return [new THREE.Mesh(new THREE.SphereGeometry(0.018, 14, 10).scale(1, 1.75, 0.42).translate(0, 0.031, 0), tip), new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.014, 0.05, 12).scale(1, 1, 0.7).translate(0, 0.08, 0), steel)];
  };
  return () => BRUSHES.map((_, index) => {
    const tip = new THREE.MeshStandardMaterial({ color: 0xd8c7a4, map: hair, bumpMap: hair, roughness: 0.7 });
    const group = new THREE.Group();
    for (const mesh of heads(index, tip)) group.add(mesh);
    group.add(new THREE.Mesh(handle(index === 1 ? 0.013 : index === 3 ? 0.006 : 0.009, 0.1), paints[index]));
    for (const mesh of group.children) mesh.castShadow = true;
    return { group, tip };
  });
}
