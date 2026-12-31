// The lay of the land: how high the ground is anywhere, where the lake is, and
// how a point on the canvas and a place in the valley correspond.
//
// The canvas is a true picture of the valley as seen from in front of the
// easel. A dab at (u, v) is followed out through the window to the ground it
// covers, so what is painted and what grows sit in the same place.
import { hsl, type Colour } from './palette';

export const smooth = (a: number, b: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export const LAKE = { x: -12, d: 90, rx: 38, rd: 23, level: -8.45 };
/** Below 1 is inside the lake's edge. */
export const lakeAt = (x: number, z: number): number => {
  const a = Math.atan2(-z - LAKE.d, x - LAKE.x);
  const wobble = 1 + 0.09 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 5);
  return Math.hypot((x - LAKE.x) / LAKE.rx, (-z - LAKE.d) / LAKE.rd) / wobble;
};

const roll = (x: number, d: number): number => Math.sin(x * 0.061 + d * 0.023) * Math.cos(d * 0.048 - x * 0.019) + 0.45 * Math.sin(x * 0.13 - d * 0.09 + 1.7);

/** Height of the ground. The studio floor is 0 and the valley falls away along -z. */
export function heightAt(x: number, z: number): number {
  const d = -z;
  const side = Math.abs(x);
  let h = -0.45 - 2.3 * smooth(5, 17, d) - 4.1 * smooth(14, 58, d) - 1.1 * smooth(50, 88, d);
  h += roll(x, d) * (0.45 * smooth(9, 24, d) + 5 * smooth(125, 260, d));
  h += 21 * smooth(125, 330, d) + 9 * smooth(38, 150, side) * smooth(-10, 60, d);
  h += (Math.sin(x * 0.021 + 0.6) + Math.sin(x * 0.047)) * 5 * smooth(170, 320, d);
  h += 3.5 * smooth(9, 40, -d);
  const lake = lakeAt(x, z);
  if (lake < 1.5) {
    const shore = LAKE.level + 0.35;
    h += (shore - h) * smooth(1.5, 1.06, lake);
    h -= 1.8 * smooth(1.06, 0.8, lake);
  }
  return h;
}

/** Where the picture is taken from, and how much of the view it holds. */
export const EYE = { x: -0.2, y: 1.6, z: -0.7 };
export const VIEW = { wide: 1.2, low: -0.3, tall: 0.8 };

export type Kind = 'tree' | 'cloud' | 'mountain' | 'cabin' | 'flowers';
export const KINDS: Kind[] = ['tree', 'cloud', 'mountain', 'cabin', 'flowers'];
export type Species = 'spruce' | 'maple' | 'birch';

/** One thing painted. u runs left to right and v bottom to top, 0 to 1. size is 0 to 1. */
export interface Dab { kind: Kind; u: number; v: number; size: number; colour: Colour; seed: number }

/** Where a dab stands in the valley and how large it is there, in metres. */
export interface Place { x: number; y: number; z: number; d: number; tall: number; wide: number; species: Species; afloat: boolean }

export function speciesOf(c: Colour): Species {
  const { h, s, l } = hsl(c);
  if (l > 0.74 || (s < 0.16 && l > 0.5)) return 'birch';
  return h > 66 && h < 285 ? 'spruce' : l < 0.2 || s < 0.16 ? 'spruce' : 'maple';
}

/** Follows a line of sight to the ground. With no ground on it, the ridge under it. */
export function groundHit(tx: number, ty: number): number {
  let ridge = -9;
  let ridgeAt = 300;
  let last = 8;
  for (let d = 8; d < 335; d += 0.35 + d * 0.022) {
    const slope = (heightAt(EYE.x + tx * d, EYE.z - d) - EYE.y) / d;
    if (slope >= ty) {
      let a = last;
      let b = d;
      for (let i = 0; i < 8; i += 1) {
        const m = (a + b) / 2;
        if ((heightAt(EYE.x + tx * m, EYE.z - m) - EYE.y) / m >= ty) b = m; else a = m;
      }
      return b;
    }
    if (slope > ridge) { ridge = slope; ridgeAt = d; }
    last = d;
  }
  return ridgeAt;
}

export function placeOf(dab: Dab): Place {
  const tx = (dab.u - 0.5) * VIEW.wide;
  const ty = VIEW.low + dab.v * VIEW.tall;
  const species = speciesOf(dab.colour);
  if (dab.kind === 'mountain') {
    const rise = Math.min(0.4, Math.max(0.12, ty));
    const d = 390 + rise * 260;
    const tall = rise * d + EYE.y;
    return { x: EYE.x + tx * d, y: 0, z: EYE.z - d, d, tall, wide: tall * (0.95 + dab.size * 0.75), species, afloat: false };
  }
  if (dab.kind === 'cloud') {
    const rise = Math.max(0.15, ty);
    const d = 330 + (dab.seed % 7) * 6;
    return { x: EYE.x + tx * d, y: EYE.y + rise * d, z: EYE.z - d, d, tall: d * (0.075 + dab.size * 0.11), wide: d * (0.15 + dab.size * 0.22), species, afloat: false };
  }
  const d = Math.max(13, groundHit(tx, ty));
  const x = EYE.x + tx * d;
  const z = EYE.z - d;
  const afloat = lakeAt(x, z) < 1.02;
  const y = afloat ? LAKE.level + 0.12 : heightAt(x, z);
  // Far things are painted a little larger than life, as a painter would.
  const near = Math.min(2.6, Math.max(0.72, Math.pow(d / 36, 0.5)));
  if (dab.kind === 'cabin') {
    const tall = (3.4 + dab.size * 2.4) * near;
    return { x, y, z, d, tall, wide: tall * 1.35, species, afloat };
  }
  if (dab.kind === 'flowers') {
    const wide = (1.8 + dab.size * 2.6) * near;
    return { x, y, z, d, tall: 0.55 * near * (0.8 + dab.size * 0.5), wide, species, afloat };
  }
  const tall = (4.6 + dab.size * 6.2) * near * (species === 'spruce' ? 1.12 : 0.92);
  return { x, y, z, d, tall, wide: tall * (species === 'spruce' ? 0.5 : species === 'maple' ? 0.86 : 0.56), species, afloat };
}
