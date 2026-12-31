// Bob at his easel in the corner: built from simple forms, never quite still.
// He paints, looks round at whoever he is talking to, and waves at sunset.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import type { BrushModel } from './brushes';
import { PIGMENTS } from './palette';
import { floorPatches } from './ground';
import { fuse } from './shapes';
import { BOB } from './studio';
import { clothTexture, foliageTexture, makeRng, skinTexture, woodTexture } from './textures';

export interface BobState { clock: number; talking: boolean; waving: boolean; guest: THREE.Vector3 }
export interface Bob { group: THREE.Group; update(dt: number, state: BobState): void }

export function buildBob(kit: Kit, brush: BrushModel): Bob {
  const denim = clothTexture(kit, 70, 60);
  denim.repeat.set(3, 3);
  const pores = skinTexture(kit, 71);
  const curlMap = foliageTexture(kit, 72);
  const cloth = (color: number, roughness = 0.9): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ color, map: denim, bumpMap: denim, bumpScale: 1, roughness, envMapIntensity: 0.4 });
  const shirt = cloth(0xa9c6dd);
  const jeans = cloth(0x3f587c);
  const tee = cloth(0xf4efe4);
  const boot = cloth(0x5d3f2b, 0.6);
  const skin = new THREE.MeshStandardMaterial({ color: 0xf0b790, map: pores, roughness: 0.58, envMapIntensity: 0.4 });
  const hair = new THREE.MeshStandardMaterial({ color: 0xa66f47, map: curlMap, bumpMap: curlMap, bumpScale: 2, roughness: 0.95, envMapIntensity: 0.3 });
  const beardStuff = new THREE.MeshStandardMaterial({ color: 0xb07c55, map: curlMap, bumpMap: curlMap, bumpScale: 2, roughness: 0.95, envMapIntensity: 0.3 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf6f2ea, map: pores, roughness: 0.3 });
  const iris = new THREE.MeshStandardMaterial({ color: 0x2e4a5e, map: pores, roughness: 0.2 });
  const lip = new THREE.MeshStandardMaterial({ color: 0xb5674f, map: pores, roughness: 0.6 });

  const group = new THREE.Group();
  group.position.set(BOB.x, 0, BOB.z);
  group.rotation.y = BOB.yaw;
  const part = (geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D, x = 0, y = 0, z = 0): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  for (const side of [-1, 1]) {
    part(new THREE.CylinderGeometry(0.105, 0.085, 0.86, 16), jeans, group, side * 0.105, 0.5, 0).rotation.z = side * 0.03;
    part(new THREE.SphereGeometry(0.1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(0.85, 0.95, 1.6), boot, group, side * 0.125, 0.0, 0.05);
  }
  const body = new THREE.Group();
  body.position.y = 0.92;
  group.add(body);
  part(new THREE.LatheGeometry([[0.0001, -0.06], [0.185, -0.05], [0.198, 0.02], [0.186, 0.16], [0.21, 0.36], [0.215, 0.46], [0.17, 0.56], [0.07, 0.61], [0.0001, 0.615]].map(([x, y]) => new THREE.Vector2(x, y)), 28).scale(1, 1, 0.68), shirt, body);
  part(new THREE.CylinderGeometry(0.193, 0.193, 0.045, 28).scale(1, 1, 0.69), boot, body, 0, 0.015, 0);
  part(new THREE.SphereGeometry(0.02, 10, 8).scale(1.3, 1, 0.5), white, body, 0, 0.015, 0.135);
  part(new THREE.ConeGeometry(0.066, 0.17, 3).rotateX(Math.PI).scale(1, 1, 0.3), tee, body, 0, 0.49, 0.128).rotation.x = -0.32;
  for (const side of [-1, 1]) {
    const collar = part(new THREE.BoxGeometry(0.1, 0.055, 0.016), shirt, body, side * 0.062, 0.565, 0.103);
    collar.rotation.set(-0.5, side * 0.35, side * 0.75);
    part(new THREE.BoxGeometry(0.1, 0.1, 0.012), shirt, body, side * 0.1, 0.34, 0.141).rotation.set(-0.04, side * 0.3, 0);
  }
  for (let i = 0; i < 4; i += 1) part(new THREE.SphereGeometry(0.0085, 8, 6), white, body, 0, 0.09 + i * 0.09, 0.133 + i * 0.004);

  // Head.
  const neck = new THREE.Group();
  neck.position.set(0, 0.6, 0);
  body.add(neck);
  part(new THREE.CylinderGeometry(0.056, 0.062, 0.12, 16), skin, neck, 0, 0.03, 0);
  const head = new THREE.Group();
  head.position.y = 0.19;
  neck.add(head);
  // A long, friendly face: brow, cheeks, a straight nose and hooded eyes.
  part(new THREE.SphereGeometry(0.124, 36, 28).scale(0.86, 1.14, 0.98), skin, head);
  part(new THREE.CapsuleGeometry(0.0125, 0.048, 6, 14).rotateX(-0.3), skin, head, 0, 0.01, 0.1235);
  part(new THREE.SphereGeometry(0.02, 18, 12).scale(1, 0.82, 1), skin, head, 0, -0.022, 0.133);
  for (const side of [-1, 1]) {
    part(new THREE.SphereGeometry(0.0115, 12, 8).scale(1, 0.8, 1), skin, head, side * 0.0155, -0.0245, 0.1265);
    part(new THREE.SphereGeometry(0.034, 18, 12).scale(1, 0.72, 0.5), skin, head, side * 0.052, -0.02, 0.0955);
  }
  const lids: THREE.Mesh[] = [];
  const pupils: THREE.Mesh[] = [];
  for (const side of [-1, 1]) {
    const socket = new THREE.Group();
    socket.position.set(side * 0.042, 0.03, 0.1);
    socket.rotation.y = side * 0.24;
    head.add(socket);
    part(new THREE.SphereGeometry(0.0195, 20, 14).scale(1.12, 0.86, 0.8), white, socket);
    pupils.push(part(new THREE.SphereGeometry(0.0105, 16, 10).scale(1, 1, 0.4), iris, socket, -side * 0.0015, -0.001, 0.0134));
    part(new THREE.SphereGeometry(0.0032, 8, 6), white, socket, 0.0035, 0.0035, 0.0172);
    lids.push(part(new THREE.SphereGeometry(0.0208, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.42).scale(1.13, 0.9, 0.84), skin, socket));
    part(new THREE.CapsuleGeometry(0.0062, 0.036, 4, 10).rotateZ(Math.PI / 2 - side * 0.2), hair, head, side * 0.045, 0.068, 0.1085).rotation.y = side * 0.35;
  }
  const rand = makeRng(8);
  const curls = (count: number, spot: (i: number) => [number, number, number, number]): THREE.BufferGeometry => mergeGeometries(Array.from({ length: count }, (_, i) => {
    const [x, y, z, r] = spot(i);
    const curl = new THREE.IcosahedronGeometry(r, 1);
    const p = curl.attributes.position;
    for (let k = 0; k < p.count; k += 1) {
      const s = 1 + 0.1 * Math.sin(p.getX(k) * 160 + i) * Math.sin(p.getY(k) * 160 + i * 2);
      p.setXYZ(k, p.getX(k) * s, p.getY(k) * s, p.getZ(k) * s);
    }
    curl.computeVertexNormals();
    return curl.translate(x, y, z);
  }));
  // The hair: a great soft globe of curls, open at the face.
  part(curls(300, (i) => {
    const y = 1 - (i / 299) * 1.72;
    const a = i * 2.39996;
    const around = Math.sqrt(Math.max(0, 1 - y * y));
    const x = Math.cos(a) * around;
    const z = Math.sin(a) * around;
    const front = z > 0.2 && y < 0.42 && Math.abs(x) < 0.74;
    const r = front ? 0.05 : 0.187 + rand() * 0.02;
    return [x * r * 1.02, 0.075 + y * r, -0.036 + z * r * (front ? 0.2 : 0.95), front ? 0.03 : 0.034 + rand() * 0.012];
  }), hair, head);
  part(new THREE.SphereGeometry(0.18, 20, 16).scale(1, 1, 0.72), hair, head, 0, 0.09, -0.075);
  // The beard: thick along the jaw, thin at the ears, with room for a smile.
  const jaw = new THREE.Group();
  head.add(jaw);
  part(curls(96, (i) => {
    const t = i / 95;
    const a = (t - 0.5) * 2.9;
    const row = i % 4;
    const low = Math.cos(a) * 0.052;
    return [Math.sin(a) * (0.1 - row * 0.005), -0.034 - low - row * 0.017 * Math.cos(a), Math.cos(a) * (0.114 - row * 0.012) - 0.002, 0.0165 + rand() * 0.006];
  }), beardStuff, jaw);
  for (const side of [-1, 1]) part(new THREE.CapsuleGeometry(0.012, 0.042, 4, 10).rotateZ(Math.PI / 2 + side * 0.42), beardStuff, head, side * 0.025, -0.046, 0.123);
  part(new THREE.TorusGeometry(0.03, 0.0062, 8, 16, 2.1).rotateZ(-Math.PI / 2 - 1.05), lip, jaw, 0, -0.037, 0.123);

  // Arms: shoulder, elbow, hand.
  const arm = (side: number): { shoulder: THREE.Group; elbow: THREE.Group; hand: THREE.Group } => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.2, 0.5, 0);
    shoulder.rotation.order = 'ZXY';
    body.add(shoulder);
    part(new THREE.SphereGeometry(0.075, 14, 10), shirt, shoulder);
    part(new THREE.CylinderGeometry(0.066, 0.055, 0.29, 14), shirt, shoulder, 0, -0.14, 0);
    const elbow = new THREE.Group();
    elbow.position.y = -0.28;
    shoulder.add(elbow);
    part(new THREE.SphereGeometry(0.056, 12, 8), shirt, elbow);
    part(new THREE.CylinderGeometry(0.06, 0.06, 0.055, 14), shirt, elbow, 0, -0.05, 0);
    part(new THREE.CylinderGeometry(0.043, 0.03, 0.23, 12), skin, elbow, 0, -0.14, 0);
    const hand = new THREE.Group();
    hand.position.y = -0.275;
    elbow.add(hand);
    part(new THREE.SphereGeometry(0.043, 14, 10).scale(0.8, 1.05, 0.6), skin, hand);
    for (let i = 0; i < 4; i += 1) part(new THREE.CapsuleGeometry(0.0095, 0.04, 3, 8), skin, hand, -0.024 + i * 0.016, -0.052, 0.012).rotation.x = -0.5;
    return { shoulder, elbow, hand };
  };
  const right = arm(-1);
  const left = arm(1);
  brush.group.rotation.set(0.5, 0, 0);
  brush.group.position.set(-0.05, -0.2, 0.03);
  brush.tip.color.set(0x3f6b3a);
  right.hand.add(brush.group);
  const board = new THREE.Group();
  part(new THREE.CylinderGeometry(0.19, 0.19, 0.01, 28).scale(1.25, 1, 0.85), new THREE.MeshStandardMaterial({ map: woodTexture(kit, 73, [206, 160, 108], [130, 90, 56], 4), roughness: 0.5 }), board);
  PIGMENTS.forEach((p, i) => {
    const material = new THREE.MeshStandardMaterial({ map: pores, roughness: 0.3 });
    material.color.setRGB(p.r, p.g, p.b, THREE.SRGBColorSpace);
    const a = 0.3 + i * 0.52;
    part(new THREE.SphereGeometry(0.021, 10, 8).scale(1.2, 0.5, 1), material, board, Math.cos(a) * 0.18, 0.008, Math.sin(a) * 0.115);
  });
  board.position.set(0.05, -0.05, 0.12);
  left.hand.add(board);

  for (const still of [body, neck, head, jaw, right.shoulder, right.elbow, right.hand, left.shoulder, left.elbow, left.hand, board]) fuse(still);
  fuse(group);
  group.add(floorPatches(kit, [[0, 0.04, 0.95, 0.75, 0, 0.62], [0, 0.05, 0.42, 0.34, 0, 0.5]], 0.02));

  const look = new THREE.Vector3();
  let turn = 0;
  let nod = 0;
  let attention = 0;
  let blink = 2;
  let wave = 0;
  return {
    group,
    update(dt, { clock, talking, waving, guest }) {
      const ease = 1 - Math.exp(-dt * 3.2);
      attention += ((talking || waving ? 1 : 0) - attention) * ease;
      wave += ((waving ? 1 : 0) - wave) * ease;
      body.rotation.z = Math.sin(clock * 0.7) * 0.012;
      body.scale.y = 1 + Math.sin(clock * 1.7) * 0.004;
      // Towards his picture while he paints, towards the guest while he talks.
      look.copy(guest);
      group.worldToLocal(look);
      const toGuest = Math.max(-1.25, Math.min(1.25, Math.atan2(look.x, look.z)));
      const wantTurn = -0.72 * (1 - attention) + toGuest * attention;
      turn += (wantTurn - turn) * ease;
      nod += (((talking ? Math.sin(clock * 3.1) * 0.05 : 0.1) - 0.02) - nod) * ease;
      neck.rotation.y = turn * 0.55;
      head.rotation.y = turn * 0.5;
      head.rotation.x = nod;
      head.rotation.z = Math.sin(clock * 0.5) * 0.03 + attention * 0.05;
      body.rotation.y = -0.22 * (1 - attention) + 0.05 * attention;
      jaw.position.y = talking ? -Math.max(0, Math.sin(clock * 11) * Math.sin(clock * 4.3)) * 0.011 : 0;
      blink -= dt;
      if (blink < -0.13) blink = 1.8 + Math.random() * 3.6;
      const shut = blink < 0;
      for (const lid of lids) lid.rotation.x = shut ? 1.15 : 0.3;
      for (const pupil of pupils) pupil.visible = !shut;
      // Small dabs, a pause, then a longer pull of the brush.
      const busy = 1 - attention * 0.75;
      const dabbing = Math.sin(clock * 5.2) * 0.045 * Math.max(0, Math.sin(clock * 0.55 + 0.4)) * busy;
      const sweep = Math.sin(clock * 0.9) * 0.16 * busy;
      right.shoulder.rotation.set(-0.5 + dabbing, 0, -0.78 + sweep * 0.5);
      right.elbow.rotation.set(-0.72 + dabbing * 2, 0, -0.34 + sweep);
      left.shoulder.rotation.set(-0.42 * (1 - wave) - 0.3 * wave, 0, 0.14 * (1 - wave) + 2.35 * wave);
      left.elbow.rotation.set(-1.12 * (1 - wave), 0, wave * (0.35 + Math.sin(clock * 6) * 0.3));
      left.hand.rotation.set(1.5 * (1 - wave), 0, 0);
      board.visible = wave < 0.3;
    },
  };
}
