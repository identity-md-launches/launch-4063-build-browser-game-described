// Every texture in the cabin and the valley is painted here, in code, when the
// game starts. Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export type Rgb = [number, number, number];

/** Small repeatable random number generator. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tiling fractal noise, size x size values from 0 to 1, with its own period along each axis. */
export function fbmField(size: number, periodX: number, periodY: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 0.5;
  let total = 0;
  let px = periodX;
  let py = periodY;
  for (let o = 0; o < octaves; o += 1) {
    const lattice = new Float32Array(px * py);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
    for (let y = 0; y < size; y += 1) {
      const fy = (y / size) * py;
      const y0 = Math.floor(fy) % py;
      const y1 = (y0 + 1) % py;
      let ty = fy - Math.floor(fy);
      ty = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x += 1) {
        const fx = (x / size) * px;
        const x0 = Math.floor(fx) % px;
        const x1 = (x0 + 1) % px;
        let tx = fx - Math.floor(fx);
        tx = tx * tx * (3 - 2 * tx);
        const a = lattice[y0 * px + x0];
        const b = lattice[y0 * px + x1];
        const c = lattice[y1 * px + x0];
        const d = lattice[y1 * px + x1];
        out[y * size + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
      }
    }
    total += amp;
    amp *= 0.5;
    px *= 2;
    py *= 2;
  }
  for (let i = 0; i < out.length; i += 1) out[i] /= total;
  return out;
}

export function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

export function finish(canvas: HTMLCanvasElement, repeat: boolean, colour = true): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** A square texture worked out pixel by pixel. shade returns red, green and blue from 0 to 255. */
function pixels(kit: Kit, size: number, shade: (x: number, y: number, i: number) => Rgb, colour = true): THREE.CanvasTexture {
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = y * size + x;
      const c = shade(x, y, i);
      image.data[i * 4] = c[0];
      image.data[i * 4 + 1] = c[1];
      image.data[i * 4 + 2] = c[2];
      image.data[i * 4 + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, true, colour);
}

const blend = (a: Rgb, b: Rgb, t: number, gain = 1): Rgb => [(a[0] + (b[0] - a[0]) * t) * gain, (a[1] + (b[1] - a[1]) * t) * gain, (a[2] + (b[2] - a[2]) * t) * gain];

/** Wood with its grain along the first texture axis. */
export function woodTexture(kit: Kit, seed: number, light: Rgb, dark: Rgb, rings = 9): THREE.CanvasTexture {
  const size = 512;
  const bend = fbmField(size, 1, 5, 3, seed);
  const fibre = fbmField(size, 5, 90, 3, seed + 5);
  const stain = fbmField(size, 3, 4, 3, seed + 9);
  return pixels(kit, size, (_x, y, i) => {
    const ring = 0.5 + 0.5 * Math.sin((y / size) * Math.PI * 2 * rings + bend[i] * 7);
    const t = Math.min(1, Math.pow(ring, 3) * 0.36 + (1 - fibre[i]) * 0.62);
    return blend(light, dark, t, 0.8 + stain[i] * 0.4);
  });
}

/** Floor boards: wood, with a dark seam between boards and a different tone to each. */
export function boardTexture(kit: Kit, seed: number, light: Rgb, dark: Rgb, boards = 6): THREE.CanvasTexture {
  const size = 512;
  const fibre = fbmField(size, 4, 80, 3, seed);
  const bend = fbmField(size, 1, 6, 3, seed + 3);
  const rand = makeRng(seed + 7);
  const tone = Array.from({ length: boards }, () => 0.8 + rand() * 0.34);
  const joint = Array.from({ length: boards }, () => Math.floor(rand() * size));
  return pixels(kit, size, (x, y, i) => {
    const row = Math.floor((y / size) * boards);
    const at = (y / size) * boards - row;
    const seam = at < 0.03 || at > 0.975 || Math.abs(x - joint[row]) < 2;
    const ring = Math.pow(0.5 + 0.5 * Math.sin(at * 9 + bend[i] * 8 + row * 2.4), 3);
    return blend(light, dark, Math.min(1, ring * 0.3 + (1 - fibre[i]) * 0.6), seam ? 0.3 : tone[row]);
  });
}

/** Round field stones set in mortar, for the chimney. */
export function stoneTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 512;
  const cells = 6;
  const rand = makeRng(seed);
  const points = Array.from({ length: cells * cells }, () => [rand(), rand(), rand()]);
  const grain = fbmField(size, 12, 12, 4, seed + 2);
  return pixels(kit, size, (x, y, i) => {
    const fx = (x / size) * cells;
    const fy = (y / size) * cells;
    let first = 9;
    let second = 9;
    let tone = 0;
    for (let oy = -1; oy <= 1; oy += 1) {
      for (let ox = -1; ox <= 1; ox += 1) {
        const cx = Math.floor(fx) + ox;
        const cy = Math.floor(fy) + oy;
        const p = points[((cy + cells) % cells) * cells + ((cx + cells) % cells)];
        const d = Math.hypot(cx + 0.15 + p[0] * 0.7 - fx, (cy + 0.15 + p[1] * 0.7 - fy) * 1.25);
        if (d < first) { second = first; first = d; tone = p[2]; } else if (d < second) second = d;
      }
    }
    const edge = Math.min(1, (second - first) / 0.16);
    const body: Rgb = tone > 0.6 ? [150, 140, 128] : tone > 0.3 ? [124, 119, 116] : [140, 122, 104];
    return blend([62, 56, 50], body, edge * edge * (3 - 2 * edge), 0.68 + grain[i] * 0.6);
  });
}

/** Pale mottled ground: tinted by the colours the valley's mesh carries. */
export function groundTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 512;
  const wide = fbmField(size, 5, 5, 5, seed);
  const fine = fbmField(size, 70, 70, 2, seed + 4);
  return pixels(kit, size, (_x, _y, i) => {
    const v = 0.62 + wide[i] * 0.24 + (fine[i] - 0.5) * 0.6;
    return [255 * v, 255 * v * 0.99, 240 * v];
  });
}

/** Leaves and needles, near white so that the paint the player mixed colours it. */
export function foliageTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 256;
  const clump = fbmField(size, 14, 14, 3, seed);
  const fine = fbmField(size, 60, 60, 2, seed + 4);
  return pixels(kit, size, (_x, _y, i) => {
    const v = Math.min(1, 0.5 + Math.pow(clump[i], 1.4) * 0.6 + (fine[i] - 0.4) * 0.55);
    return [255 * v, 255 * v, 248 * v];
  });
}

/** Skin: warm and nearly even, with the faintest flush. */
export function skinTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 256;
  const flush = fbmField(size, 4, 4, 3, seed);
  const pore = fbmField(size, 80, 80, 1, seed + 1);
  return pixels(kit, size, (_x, _y, i) => {
    const v = 0.95 + (pore[i] - 0.5) * 0.04;
    const f = (flush[i] - 0.5) * 0.12;
    return [255 * Math.min(1, v + f * 0.3), 255 * (v - f), 255 * (v - f)];
  });
}

export function shingleTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 512;
  const grain = fbmField(size, 60, 6, 3, seed);
  const rand = makeRng(seed);
  const tones = Array.from({ length: 80 }, () => 0.7 + rand() * 0.5);
  return pixels(kit, size, (x, y, i) => {
    const row = Math.floor((y / size) * 8);
    const down = (y / size) * 8 - row;
    const along = (x / size) * 10 + (row % 2) * 0.5;
    const column = Math.floor(along) % 10;
    const gap = along - Math.floor(along) < 0.05 || down < 0.08;
    return blend([112, 84, 62], [66, 50, 40], 1 - grain[i], (gap ? 0.4 : tones[row * 10 + column]) * (0.75 + down * 0.35));
  });
}

/** Woven cloth. Near white: the material's colour dyes it. */
export function clothTexture(kit: Kit, seed: number, threads = 64): THREE.CanvasTexture {
  const size = 256;
  const wear = fbmField(size, 5, 5, 4, seed);
  return pixels(kit, size, (x, y, i) => {
    const warp = Math.sin((x / size) * Math.PI * 2 * threads);
    const weft = Math.sin((y / size) * Math.PI * 2 * threads);
    const v = 0.72 + 0.1 * warp * weft + 0.06 * warp + (wear[i] - 0.5) * 0.34;
    return [255 * v, 255 * v, 255 * v];
  });
}

/** Moving water: a normal map made from the slope of a noise field. */
export function rippleTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const size = 256;
  const f = fbmField(size, 6, 18, 4, seed);
  return pixels(kit, size, (x, y, i) => {
    const dx = f[y * size + ((x + 1) % size)] - f[i];
    const dy = f[((y + 1) % size) * size + x] - f[i];
    return [128 + dx * 900, 128 + dy * 900, 235];
  }, false);
}

export function rugTexture(kit: Kit): THREE.CanvasTexture {
  const size = 512;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const bands = ['#5b2f2a', '#8d3f33', '#d9b46f', '#35554f', '#e3d2ac', '#8d3f33', '#35554f', '#c98f4c', '#5b2f2a', '#e3d2ac', '#8d3f33'];
  bands.forEach((colour, i) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, (size / 2) * (1 - i / bands.length), 0, Math.PI * 2);
    ctx.fill();
  });
  // The braid: short slanted stitches round every band.
  const rand = makeRng(41);
  for (let i = 0; i < 5200; i += 1) {
    const r = Math.sqrt(rand()) * size * 0.495;
    const a = rand() * Math.PI * 2;
    const x = size / 2 + Math.cos(a) * r;
    const y = size / 2 + Math.sin(a) * r;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(255, 240, 210, 0.13)' : 'rgba(20, 10, 6, 0.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a + 1.1) * 9, y + Math.sin(a + 1.1) * 9);
    ctx.stroke();
  }
  return finish(canvas, false);
}

/** One soft cloud in white, dabbed on as a round brush would. */
export function cloudTexture(kit: Kit, seed: number): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 256);
  const ctx = context(canvas);
  const rand = makeRng(seed);
  const lobes = Array.from({ length: 6 }, (_, i) => ({ x: 105 + i * 60 + rand() * 24, h: (74 + rand() * 62) * (1 - Math.abs(i - 2.5) * 0.17) }));
  for (let i = 0; i < 420; i += 1) {
    const lobe = lobes[Math.floor(rand() * lobes.length)];
    const up = rand();
    const r = 11 + rand() * 25 * (1 - up * 0.4);
    const x = lobe.x + (rand() - 0.5) * 82 * (1 - up * 0.6);
    const y = 184 - up * lobe.h - rand() * 8;
    const v = Math.floor(212 + Math.min(1, up * 1.25) * 43);
    const dab = ctx.createRadialGradient(x - r * 0.2, y - r * 0.3, 0, x, y, r);
    dab.addColorStop(0, `rgba(${v}, ${v}, ${Math.min(255, v + 8)}, 0.5)`);
    dab.addColorStop(0.55, `rgba(${v}, ${v}, ${Math.min(255, v + 8)}, 0.24)`);
    dab.addColorStop(1, `rgba(${v}, ${v}, ${Math.min(255, v + 8)}, 0)`);
    ctx.fillStyle = dab;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // A flat, thin underside.
  ctx.globalCompositeOperation = 'destination-out';
  const fade = ctx.createLinearGradient(0, 172, 0, 212);
  fade.addColorStop(0, 'rgba(0, 0, 0, 0)');
  fade.addColorStop(1, 'rgba(0, 0, 0, 1)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 172, 512, 84);
  return finish(canvas, false);
}

/** One environment for the whole scene: a bright valley sky over warm boards. */
export function reflections(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 12);
  const colors = new Float32Array(dome.attributes.position.count * 3);
  for (let i = 0; i < dome.attributes.position.count; i += 1) {
    const t = Math.min(1, Math.max(0, dome.attributes.position.getY(i) / 40 + 0.5));
    const sky = t > 0.5;
    colors[i * 3] = sky ? 0.55 - (t - 0.5) * 0.5 : 0.2 + t * 0.3;
    colors[i * 3 + 1] = sky ? 0.66 - (t - 0.5) * 0.4 : 0.15 + t * 0.35;
    colors[i * 3 + 2] = sky ? 0.78 : 0.08 + t * 0.4;
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const glow = new THREE.MeshBasicMaterial();
  glow.color.setRGB(7, 6, 4.5);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(2.4, 12, 8), glow);
  sun.position.set(7, 11, -9);
  scene.add(sun);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const texture = generator.fromScene(scene, 0.04).texture;
  generator.dispose();
  return texture;
}
