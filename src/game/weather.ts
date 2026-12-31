// The afternoon shower and the rainbow after it.
//
// The rain comes whatever the player does, but it is the painted clouds that
// bring it: with none it is a few drops, with a sky full it is a proper soft
// rain. It never falls inside the cabin. Afterwards a rainbow stands over the
// valley for a while.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { smooth } from './lay';

/** When the shower is, as parts of the day. */
export const SHOWER = { from: 0.42, full: 0.46, ease: 0.53, to: 0.57 };
/** When the rainbow is. */
export const BOW = { from: 0.55, full: 0.6, ease: 0.68, to: 0.74 };

export interface Weather {
  /** 0 to 1: how hard it is raining now. */
  readonly rain: number;
  /** 0 to 1: how bright the rainbow is now. */
  readonly bow: number;
  update(dt: number, day: number, clouds: number, viewer: THREE.Vector3): void;
}

/** True inside the cabin's walls, roof and porch, where no rain falls. */
const indoors = (x: number, z: number): boolean => Math.abs(x) < 5.7 && z > -6.3 && z < 4.7;

export function buildWeather(kit: Kit, scene: THREE.Scene): Weather {
  const drops = kit.quality === 'low' ? 360 : kit.quality === 'medium' ? 700 : 1000;
  const spots = new Float32Array(drops * 3);
  const falls = new Float32Array(drops);
  const line = new Float32Array(drops * 6);
  for (let i = 0; i < drops; i += 1) {
    spots[i * 3] = Math.random() * 2 - 1;
    spots[i * 3 + 1] = Math.random();
    spots[i * 3 + 2] = Math.random() * 2 - 1;
    falls[i] = 9 + Math.random() * 3;
  }
  const geometry = new THREE.BufferGeometry();
  const position = new THREE.BufferAttribute(line, 3);
  position.setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', position);
  const material = new THREE.LineBasicMaterial({ color: 0xd4dde4, transparent: true, opacity: 0, depthWrite: false });
  const streaks = new THREE.LineSegments(geometry, material);
  streaks.frustumCulled = false;
  streaks.visible = false;
  scene.add(streaks);

  // The rainbow: seven soft bands on a half ring, painted once into a texture.
  const size = 512;
  const canvas = kit.canvas2d(size, size / 2);
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const bands = ['#b04aa0', '#4d5fd0', '#3aa6d8', '#55b84a', '#f2d23c', '#f29a38', '#e2463c'];
    const gradient = ctx.createRadialGradient(size / 2, size / 2, size * 0.36, size / 2, size / 2, size * 0.5);
    gradient.addColorStop(0, 'rgba(0,0,0,0)');
    bands.forEach((c, i) => gradient.addColorStop(0.12 + (i / (bands.length - 1)) * 0.76, c));
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size / 2);
  }
  const bowMap = new THREE.CanvasTexture(canvas);
  bowMap.colorSpace = THREE.SRGBColorSpace;
  const bowMaterial = new THREE.MeshBasicMaterial({ map: bowMap, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const bow = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5).translate(0, 0.25, 0), bowMaterial);
  bow.scale.setScalar(560);
  bow.position.set(70, -60, -330);
  bow.rotation.y = -0.18;
  bow.renderOrder = 0;
  bow.visible = false;
  scene.add(bow);

  let rain = 0;
  let shine = 0;
  let time = 0;
  return {
    get rain() { return rain; },
    get bow() { return shine; },
    update(dt, day, clouds, viewer) {
      time += dt;
      const strength = Math.min(1, 0.3 + clouds * 0.14);
      rain = smooth(SHOWER.from, SHOWER.full, day) * (1 - smooth(SHOWER.ease, SHOWER.to, day)) * strength;
      shine = smooth(BOW.from, BOW.full, day) * (1 - smooth(BOW.ease, BOW.to, day));
      bow.visible = shine > 0.01;
      bowMaterial.opacity = shine * 0.42;

      streaks.visible = rain > 0.01;
      if (!streaks.visible) return;
      material.opacity = 0.14 + rain * 0.3;
      // Round the walker out in the valley; from inside, out beyond the window.
      const out = viewer.z < -6.3 || !indoors(viewer.x, viewer.z);
      const cx = viewer.x;
      const cz = out ? viewer.z : viewer.z - 15;
      const half = out ? 13 : 12;
      const shown = Math.floor(drops * (0.25 + rain * 0.75));
      for (let i = 0; i < drops; i += 1) {
        const k = i * 6;
        const x = cx + spots[i * 3] * half;
        const z = cz + spots[i * 3 + 2] * half;
        let y = viewer.y + 12 - ((spots[i * 3 + 1] * 18 + time * falls[i]) % 18);
        if (i >= shown || indoors(x, z)) y = -1000;
        line[k] = x; line[k + 1] = y; line[k + 2] = z;
        line[k + 3] = x - 0.06; line[k + 4] = y - 0.45; line[k + 5] = z + 0.03;
      }
      position.needsUpdate = true;
    },
  };
}
