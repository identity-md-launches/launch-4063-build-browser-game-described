// The paintings. Draws the morning wash every canvas starts with, then each
// thing the player paints as brush strokes, and packs a finished painting into
// a few short strings so that it can hang in the cabin on later days.
import type { Kit } from '../platform/kit/types';
import { EYE, KINDS, VIEW, heightAt, lakeAt, placeOf, type Dab, type Place } from './lay';
import { css, lerpColour, type Colour } from './palette';
import { context, makeRng } from './textures';

export const PAINT_W = 960;
export const PAINT_H = 640;

/** Two layers, so that mountains and clouds can go between the sky and the land. */
export interface Wash { sky: HTMLCanvasElement; land: HTMLCanvasElement }

/** The faint picture of the empty valley, in brush strokes. */
export function makeWash(kit: Kit): Wash {
  const w = 150;
  const h = 100;
  const colour: Colour[] = [];
  const land: boolean[] = [];
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; x += 1) {
      const tx = ((x + 0.5) / w - 0.5) * VIEW.wide;
      const ty = VIEW.low + (1 - (y + 0.5) / h) * VIEW.tall;
      let hit = -1;
      if (ty < 0.13) {
        for (let d = 8; d < 335; d += 0.8 + d * 0.035) {
          if ((heightAt(EYE.x + tx * d, EYE.z - d) - EYE.y) / d >= ty) { hit = d; break; }
        }
      }
      land.push(hit > 0);
      if (hit < 0) {
        const up = Math.min(1, Math.max(0, ty / 0.5));
        colour.push(lerpColour({ r: 0.97, g: 0.91, b: 0.8 }, { r: 0.62, g: 0.77, b: 0.88 }, Math.pow(up, 0.8)));
      } else if (lakeAt(EYE.x + tx * hit, EYE.z - hit) < 1) {
        colour.push({ r: 0.62, g: 0.78, b: 0.86 });
      } else {
        colour.push(lerpColour({ r: 0.72, g: 0.76, b: 0.5 }, { r: 0.7, g: 0.78, b: 0.79 }, Math.pow(Math.min(1, hit / 300), 0.6)));
      }
    }
  }
  const layers: Wash = { sky: kit.canvas2d(PAINT_W, PAINT_H), land: kit.canvas2d(PAINT_W, PAINT_H) };
  const rand = makeRng(77);
  const sky = context(layers.sky);
  sky.fillStyle = '#e9e7da';
  sky.fillRect(0, 0, PAINT_W, PAINT_H);
  const ground = context(layers.land);
  for (const pass of [0, 1]) {
    const ctx = pass === 0 ? sky : ground;
    ctx.lineCap = 'round';
    // Broad strokes first, then smaller ones that find the edges.
    for (const [count, length, width] of [[900, 74, 26], [1900, 38, 11], [3600, 18, 6]]) {
      for (let i = 0; i < count; i += 1) {
        const px = Math.floor(rand() * w);
        const py = Math.floor(rand() * h);
        const at = py * w + px;
        if (pass === 1 && !land[at]) continue;
        if (pass === 0 && land[at] && rand() > 0.2) continue;
        if (pass === 1 && width > 7 && py > 2 && !land[at - w * (width > 12 ? 3 : 1)]) continue;
        const slant = pass === 0 ? -0.25 + rand() * 0.5 : -0.12 + rand() * 0.24;
        const x = ((px + rand()) / w) * PAINT_W;
        const y = ((py + rand()) / h) * PAINT_H;
        ctx.strokeStyle = css(colour[at], pass === 0 ? 0.4 : 0.8, 0.95 + rand() * 0.1);
        ctx.lineWidth = width * (0.6 + rand() * 0.7);
        ctx.beginPath();
        ctx.moveTo(x - Math.cos(slant) * length * 0.5, y - Math.sin(slant) * length * 0.5);
        ctx.lineTo(x + Math.cos(slant) * length * 0.5, y + Math.sin(slant) * length * 0.5);
        ctx.stroke();
      }
    }
  }
  return layers;
}

const PX = PAINT_W / VIEW.wide;
const WHITE: Colour = { r: 1, g: 0.99, b: 0.95 };
const SHADE: Colour = { r: 0.12, g: 0.14, b: 0.24 };

function stroke(ctx: CanvasRenderingContext2D, colour: string, width: number, x0: number, y0: number, x1: number, y1: number, bow = 0): void {
  ctx.strokeStyle = colour;
  ctx.lineWidth = Math.max(0.8, width);
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + bow, x1, y1);
  ctx.stroke();
}

function drawTree(ctx: CanvasRenderingContext2D, dab: Dab, place: Place, x: number, y: number, rand: () => number): void {
  const tall = (place.tall / place.d) * PX;
  const half = ((place.wide / place.d) * PX) / 2;
  const c = dab.colour;
  if (place.species === 'spruce') {
    stroke(ctx, 'rgba(66, 48, 36, 0.95)', tall * 0.035, x, y, x, y - tall * 0.9);
    const rows = Math.round(Math.min(17, Math.max(6, tall / 9)));
    for (let i = 0; i <= rows; i += 1) {
      const t = i / rows;
      const ry = y - tall * (1 - t * 0.88);
      const reach = half * (0.06 + 0.94 * Math.pow(t, 0.9));
      for (let k = 0; k < 9; k += 1) {
        const side = k % 2 === 0 ? 1 : -1;
        const len = reach * (0.55 + rand() * 0.5);
        const lit = side > 0 ? rand() * 0.3 : 0;
        const tone = lit > 0 ? lerpColour(c, WHITE, lit) : lerpColour(c, SHADE, 0.12 + rand() * 0.38);
        stroke(ctx, css(tone, 0.9), tall * 0.022 + 0.8, x + side * reach * 0.06, ry + rand() * 3, x + side * len, ry + len * 0.34 + rand() * 4, -len * 0.12);
      }
    }
    return;
  }
  const birch = place.species === 'birch';
  const bark = birch ? 'rgba(236, 232, 222, 0.98)' : 'rgba(92, 64, 46, 0.98)';
  const lean = (rand() - 0.5) * half * 0.3;
  stroke(ctx, bark, tall * (birch ? 0.045 : 0.065), x, y, x + lean, y - tall * 0.62);
  stroke(ctx, bark, tall * 0.026, x + lean * 0.5, y - tall * 0.36, x + half * 0.5, y - tall * 0.68);
  stroke(ctx, bark, tall * 0.026, x + lean * 0.4, y - tall * 0.3, x - half * 0.5, y - tall * 0.62);
  if (birch) for (let i = 0; i < 6; i += 1) stroke(ctx, 'rgba(50, 46, 44, 0.8)', 1.2, x - tall * 0.016, y - tall * (0.08 + i * 0.08), x + tall * 0.012, y - tall * (0.085 + i * 0.08));
  const count = Math.round(Math.min(230, 70 + tall * 0.8));
  for (let i = 0; i < count; i += 1) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand());
    const lx = Math.cos(a) * r * half;
    const ly = Math.sin(a) * r * tall * 0.34;
    const lit = (lx / half) * 0.35 - (ly / (tall * 0.34)) * 0.6;
    const late = i / count;
    const tone = lit * late > 0.05 ? lerpColour(c, WHITE, Math.min(0.45, lit * late * 0.7)) : lerpColour(c, SHADE, Math.min(0.5, (1 - late) * 0.4 + Math.max(0, -lit) * 0.25));
    const len = tall * 0.035 + rand() * 3;
    stroke(ctx, css(tone, 0.85), tall * 0.03 + 1, x + lean + lx, y - tall * 0.66 + ly, x + lean + lx + len * Math.cos(a), y - tall * 0.66 + ly + len * 0.6);
  }
}

function drawCloud(ctx: CanvasRenderingContext2D, dab: Dab, place: Place, x: number, y: number, rand: () => number): void {
  const wide = (place.wide / place.d) * PX;
  const tall = (place.tall / place.d) * PX;
  for (let i = 0; i < 110; i += 1) {
    const up = rand();
    const ox = (rand() + rand() - 1) * wide * 0.5 * (1 - up * 0.35);
    const oy = tall * 0.32 - up * tall * 0.85 * (1 - Math.abs(ox / wide) * 1.3);
    const r = wide * (0.045 + rand() * 0.075);
    const tone = lerpColour(lerpColour(dab.colour, { r: 0.6, g: 0.68, b: 0.78 }, (1 - up) * 0.4), WHITE, up * 0.45);
    const soft = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
    soft.addColorStop(0, css(tone, 0.52));
    soft.addColorStop(0.6, css(tone, 0.24));
    soft.addColorStop(1, css(tone, 0));
    ctx.fillStyle = soft;
    ctx.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
  }
}

function drawMountain(ctx: CanvasRenderingContext2D, dab: Dab, place: Place, x: number, rand: () => number): void {
  const peak = PAINT_H * (1 - ((place.tall - EYE.y) / place.d - VIEW.low) / VIEW.tall);
  const base = PAINT_H * (1 - (0.02 - VIEW.low) / VIEW.tall);
  const half = (place.wide / place.d) * PX;
  const tall = base - peak;
  const edge = (side: number): Array<[number, number]> => {
    const line: Array<[number, number]> = [];
    for (let i = 1; i <= 9; i += 1) {
      const t = i / 9;
      line.push([x + side * half * Math.pow(t, 1.12) + (rand() - 0.5) * half * 0.05, peak + tall * t + (rand() - 0.5) * tall * 0.05]);
    }
    return line;
  };
  const left = edge(-1);
  const right = edge(1);
  const spine: Array<[number, number]> = [[x, peak]];
  for (let i = 1; i <= 8; i += 1) spine.push([x + Math.sin(i * 1.9 + dab.seed) * half * 0.07 + half * 0.03 * i, peak + (tall * i) / 8]);
  const fill = (line: Array<[number, number]>, colour: string) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    ctx.moveTo(x, peak);
    for (const [px, py] of line) ctx.lineTo(px, py);
    for (let i = spine.length - 1; i >= 0; i -= 1) ctx.lineTo(spine[i][0], spine[i][1]);
    ctx.closePath();
    ctx.fill();
  };
  fill(left, css(lerpColour(dab.colour, SHADE, 0.36)));
  fill(right, css(lerpColour(dab.colour, WHITE, 0.12)));
  // Knife work: dragged slivers of rock, then broken snow from the peak down.
  for (let i = 0; i < 130; i += 1) {
    const t = Math.pow(rand(), 0.8) * 0.96;
    const side = rand() > 0.42 ? 1 : -1;
    const sx = spine[Math.min(8, Math.floor(t * 8))][0] + side * rand() * 0.83 * half * Math.pow(t, 1.12);
    const sy = peak + tall * t + 2;
    const len = tall * (0.05 + rand() * 0.11);
    const snow = t < 0.32 + rand() * 0.34;
    const tone = snow ? (side > 0 ? WHITE : { r: 0.72, g: 0.8, b: 0.92 }) : lerpColour(dab.colour, side > 0 ? WHITE : SHADE, rand() * 0.38);
    stroke(ctx, css(tone, snow ? 0.88 : 0.45), 2 + rand() * tall * 0.022, sx, sy, sx + side * len * 0.62, sy + len);
  }
  const mist = ctx.createLinearGradient(0, base - tall * 0.42, 0, base);
  mist.addColorStop(0, 'rgba(236, 232, 220, 0)');
  mist.addColorStop(1, 'rgba(236, 232, 220, 0.75)');
  ctx.fillStyle = mist;
  ctx.beginPath();
  ctx.moveTo(x - half * 0.62, base - tall * 0.42);
  ctx.lineTo(x + half * 0.62, base - tall * 0.42);
  ctx.lineTo(x + half, base + 12);
  ctx.lineTo(x - half, base + 12);
  ctx.fill();
}

function drawCabin(ctx: CanvasRenderingContext2D, dab: Dab, place: Place, x: number, y: number, rand: () => number): void {
  const tall = (place.tall / place.d) * PX;
  const wide = (place.wide / place.d) * PX;
  const wall = tall * 0.5;
  const front = wide * 0.38;
  const l = x - wide / 2;
  for (let i = 0; i < 9; i += 1) {
    const ly = y - (wall * (i + 0.5)) / 9;
    stroke(ctx, `rgba(${Math.round(118 + rand() * 24)}, ${Math.round(82 + rand() * 18)}, 54, 1)`, wall / 8, l, ly, l + front, ly);
    stroke(ctx, `rgba(${Math.round(150 + rand() * 26)}, ${Math.round(108 + rand() * 20)}, 70, 1)`, wall / 8, l + front, ly, l + wide, ly);
  }
  ctx.fillStyle = '#6e4a33';
  ctx.beginPath();
  ctx.moveTo(l, y - wall);
  ctx.lineTo(l + front / 2, y - tall);
  ctx.lineTo(l + front, y - wall);
  ctx.fill();
  ctx.fillStyle = '#8b8178';
  ctx.fillRect(l + wide * 0.7, y - tall * 1.16, wide * 0.09, tall * 0.4);
  ctx.fillStyle = css(dab.colour);
  ctx.beginPath();
  ctx.moveTo(l + front / 2, y - tall);
  ctx.lineTo(l + front + wide * 0.03, y - wall * 0.94);
  ctx.lineTo(l + wide * 1.05, y - wall * 0.94);
  ctx.lineTo(l + wide - front * 0.42, y - tall);
  ctx.fill();
  for (let i = 0; i < 14; i += 1) {
    const t = rand();
    const sx = l + front * 0.6 + rand() * wide * 0.55 + t * front * 0.3;
    stroke(ctx, css(lerpColour(dab.colour, rand() > 0.5 ? WHITE : SHADE, 0.3), 0.7), Math.max(1, tall * 0.02), sx, y - tall + t * tall * 0.4, sx + wide * 0.05, y - tall + t * tall * 0.4 + tall * 0.08);
  }
  ctx.fillStyle = '#3b2a20';
  ctx.fillRect(l + front * 0.34, y - wall * 0.66, front * 0.3, wall * 0.66);
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(l + front + wide * 0.18, y - wall * 0.66, wide * 0.12, wall * 0.3);
  ctx.fillRect(l + front + wide * 0.38, y - wall * 0.66, wide * 0.12, wall * 0.3);
}

function drawFlowers(ctx: CanvasRenderingContext2D, dab: Dab, place: Place, x: number, y: number, rand: () => number): void {
  const wide = (place.wide / place.d) * PX;
  const tall = (place.tall / place.d) * PX;
  for (let i = 0; i < 46; i += 1) {
    const fx = x + (rand() + rand() - 1) * wide * 0.5;
    const fy = y + (rand() - 0.5) * wide * 0.16;
    const up = tall * (0.5 + rand() * 0.6);
    stroke(ctx, 'rgba(84, 118, 58, 0.75)', 1.2, fx, fy, fx + (rand() - 0.5) * 3, fy - up);
    ctx.fillStyle = css(lerpColour(dab.colour, rand() > 0.35 ? WHITE : SHADE, rand() * 0.32), 0.95);
    ctx.beginPath();
    ctx.ellipse(fx, fy - up, 1.5 + wide * 0.018, 1.2 + wide * 0.014, rand() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** One thing on the canvas, in the order it is laid down: a wash, or a dab. */
type Coat = { wash: HTMLCanvasElement } | { dab: Dab; place: Place };

const inSky = (dab: Dab): boolean => dab.kind === 'cloud' || dab.kind === 'mountain';

/** Far things first, whatever order they were painted in: sky, what is in it, land, what is on it. */
function coats(wash: Wash, dabs: Dab[]): Coat[] {
  const placed = dabs.map((dab) => ({ dab, place: placeOf(dab) })).sort((a, b) => b.place.d - a.place.d);
  return [{ wash: wash.sky }, ...placed.filter((p) => inSky(p.dab)), { wash: wash.land }, ...placed.filter((p) => !inSky(p.dab))];
}

function lay(ctx: CanvasRenderingContext2D, list: Coat[]): void {
  ctx.save();
  ctx.scale(ctx.canvas.width / PAINT_W, ctx.canvas.height / PAINT_H);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const coat of list) {
    if ('wash' in coat) { ctx.drawImage(coat.wash, 0, 0, PAINT_W, PAINT_H); continue; }
    const { dab, place } = coat;
    const x = ((place.x - EYE.x) / place.d / VIEW.wide + 0.5) * PAINT_W;
    const y = PAINT_H * (1 - ((place.y - EYE.y) / place.d - VIEW.low) / VIEW.tall);
    const rand = makeRng(dab.seed * 131 + 7);
    if (dab.kind === 'tree') drawTree(ctx, dab, place, x, y, rand);
    else if (dab.kind === 'cloud') drawCloud(ctx, dab, place, x, y, rand);
    else if (dab.kind === 'mountain') drawMountain(ctx, dab, place, x, rand);
    else if (dab.kind === 'cabin') drawCabin(ctx, dab, place, x, y, rand);
    else drawFlowers(ctx, dab, place, x, y, rand);
  }
  ctx.restore();
}

export const drawPainting = (canvas: HTMLCanvasElement, wash: Wash, dabs: Dab[]): void => lay(context(canvas), coats(wash, dabs));

/**
 * Painting one more dab while it grows. What lies behind it and what lies in
 * front are each kept as one picture, so only the new dab is drawn again.
 */
export function growingDab(kit: Kit, canvas: HTMLCanvasElement, wash: Wash): { begin(dabs: Dab[], dab: Dab): void; draw(dab: Dab): void } {
  const behind = kit.canvas2d(PAINT_W, PAINT_H);
  const front = kit.canvas2d(PAINT_W, PAINT_H);
  return {
    begin(dabs, dab) {
      const list = coats(wash, [...dabs, dab]);
      const at = list.findIndex((coat) => 'dab' in coat && coat.dab === dab);
      lay(context(behind), list.slice(0, at));
      context(front).clearRect(0, 0, PAINT_W, PAINT_H);
      lay(context(front), list.slice(at + 1));
    },
    draw(dab) {
      const ctx = context(canvas);
      ctx.drawImage(behind, 0, 0, canvas.width, canvas.height);
      lay(ctx, [{ dab, place: placeOf(dab) }]);
      ctx.drawImage(front, 0, 0, canvas.width, canvas.height);
    },
  };
}

// ---- packing -----------------------------------------------------------------
const SIGNS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const sign = (value: number): string => SIGNS.charAt(Math.max(0, Math.min(63, Math.round(value))));
const EACH = 6;
/** How many dabs fit in one saved string. */
export const PER_LINE = 20;

export const pack = (dabs: Dab[]): string => dabs.map((d) =>
  sign(KINDS.indexOf(d.kind) * 8 + Math.round(d.size * 7)) + sign(d.u * 63) + sign(d.v * 63) + sign(d.colour.r * 63) + sign(d.colour.g * 63) + sign(d.colour.b * 63)).join('');

export function unpack(line: string): Dab[] {
  const out: Dab[] = [];
  for (let i = 0; i + EACH <= line.length; i += EACH) {
    const n = [0, 1, 2, 3, 4, 5].map((k) => SIGNS.indexOf(line.charAt(i + k)));
    const kind = Math.floor(n[0] / 8);
    if (n.some((value) => value < 0) || kind >= KINDS.length) continue;
    out.push({ kind: KINDS[kind], size: (n[0] % 8) / 7, u: n[1] / 63, v: n[2] / 63, colour: { r: n[3] / 63, g: n[4] / 63, b: n[5] / 63 }, seed: i / EACH + 1 });
  }
  return out;
}
