// Finished paintings, kept in the kit's small store so that the last three days
// hang on the cabin wall the next time the player comes by. And the two
// paintings the cabin always has: the one on the title screen, and Bob's own.
import type { Kit } from '../platform/kit/types';
import type { Dab, Kind } from './lay';
import { PER_LINE, pack, unpack } from './painting';

const WALLS = 3;
const LINES = 4;

/** How many paintings have been finished here. */
export function daysPainted(kit: Kit): number {
  const days = kit.store.get('days');
  return typeof days === 'number' && Number.isFinite(days) ? Math.max(0, Math.floor(days)) : 0;
}

export function keepPainting(kit: Kit, dabs: Dab[]): void {
  const days = daysPainted(kit);
  const slot = days % WALLS;
  const kept = dabs.slice(-PER_LINE * LINES);
  for (let i = 0; i < LINES; i += 1) kit.store.set(`wall${slot}${i}`, pack(kept.slice(i * PER_LINE, (i + 1) * PER_LINE)));
  kit.store.set('days', days + 1);
}

/** The paintings of earlier days, newest first. */
export function pastPaintings(kit: Kit): Dab[][] {
  const days = daysPainted(kit);
  const out: Dab[][] = [];
  for (let back = 1; back <= Math.min(WALLS, days); back += 1) {
    const slot = (days - back) % WALLS;
    const dabs: Dab[] = [];
    for (let i = 0; i < LINES; i += 1) {
      const saved = kit.store.get(`wall${slot}${i}`);
      if (typeof saved === 'string') dabs.push(...unpack(saved));
    }
    out.push(dabs);
  }
  return out;
}

/** Kind, across, up, size, red, green, blue. */
type Sketch = Array<[Kind, number, number, number, number, number, number]>;
const dabsOf = (sketch: Sketch): Dab[] => sketch.map(([kind, u, v, size, r, g, b], i) => ({ kind, u, v, size, colour: { r, g, b }, seed: i * 3 + 2 }));

export const titlePainting = (): Dab[] => dabsOf([
  ['mountain', 0.66, 0.8, 0.7, 0.4, 0.45, 0.58], ['mountain', 0.42, 0.63, 0.5, 0.45, 0.46, 0.56], ['cloud', 0.3, 0.86, 0.6, 0.97, 0.92, 0.88], ['cloud', 0.86, 0.9, 0.3, 0.97, 0.88, 0.84],
  ['tree', 0.16, 0.1, 0.8, 0.2, 0.38, 0.2], ['tree', 0.27, 0.19, 0.5, 0.25, 0.44, 0.22], ['tree', 0.07, 0.17, 0.5, 0.2, 0.36, 0.24], ['tree', 0.86, 0.12, 0.7, 0.86, 0.5, 0.16],
  ['tree', 0.76, 0.2, 0.4, 0.9, 0.62, 0.2], ['tree', 0.95, 0.2, 0.6, 0.24, 0.4, 0.2], ['tree', 0.6, 0.24, 0.3, 0.88, 0.86, 0.72], ['cabin', 0.48, 0.17, 0.4, 0.6, 0.22, 0.2],
  ['flowers', 0.36, 0.08, 0.6, 0.86, 0.4, 0.56], ['flowers', 0.62, 0.07, 0.5, 0.95, 0.78, 0.25],
]);

/** Two of Bob's older ones. They hang on the wall until the player's own days have filled it. */
export const oldPaintings = (): Dab[][] => [
  dabsOf([
    ['cloud', 0.3, 0.9, 0.7, 0.96, 0.9, 0.86], ['mountain', 0.52, 0.84, 1, 0.38, 0.44, 0.6], ['mountain', 0.2, 0.62, 0.6, 0.44, 0.48, 0.6],
    ['tree', 0.1, 0.12, 0.9, 0.16, 0.32, 0.22], ['tree', 0.2, 0.2, 0.5, 0.2, 0.38, 0.24], ['tree', 0.9, 0.14, 0.8, 0.16, 0.3, 0.24], ['tree', 0.78, 0.22, 0.4, 0.22, 0.4, 0.26], ['tree', 0.68, 0.25, 0.2, 0.22, 0.4, 0.3],
  ]),
  dabsOf([
    ['cloud', 0.7, 0.86, 0.9, 0.98, 0.82, 0.7], ['cloud', 0.3, 0.92, 0.4, 0.98, 0.86, 0.76], ['cabin', 0.62, 0.15, 0.9, 0.5, 0.24, 0.2],
    ['tree', 0.16, 0.12, 1, 0.86, 0.46, 0.14], ['tree', 0.3, 0.2, 0.5, 0.92, 0.66, 0.2], ['tree', 0.86, 0.16, 0.8, 0.8, 0.34, 0.16], ['tree', 0.94, 0.22, 0.5, 0.9, 0.86, 0.72], ['flowers', 0.4, 0.07, 0.8, 0.94, 0.8, 0.3],
  ]),
  dabsOf([
    ['cloud', 0.5, 0.88, 0.8, 0.86, 0.88, 0.94], ['mountain', 0.76, 0.7, 0.8, 0.5, 0.46, 0.58], ['mountain', 0.3, 0.6, 0.7, 0.46, 0.46, 0.6],
    ['tree', 0.5, 0.24, 0.3, 0.9, 0.9, 0.82], ['tree', 0.42, 0.14, 0.8, 0.92, 0.9, 0.8], ['tree', 0.56, 0.1, 0.9, 0.9, 0.88, 0.78], ['flowers', 0.2, 0.08, 0.7, 0.7, 0.56, 0.86], ['flowers', 0.8, 0.09, 0.8, 0.86, 0.5, 0.66],
  ]),
];

export const bobsPainting = (): Dab[] => dabsOf([
  ['cloud', 0.62, 0.84, 0.8, 0.96, 0.8, 0.76], ['cloud', 0.24, 0.9, 0.4, 0.96, 0.86, 0.8], ['mountain', 0.36, 0.76, 0.8, 0.46, 0.42, 0.55], ['mountain', 0.7, 0.6, 0.6, 0.4, 0.42, 0.55],
  ['tree', 0.82, 0.24, 0.5, 0.2, 0.34, 0.3], ['tree', 0.9, 0.2, 0.7, 0.18, 0.32, 0.24], ['tree', 0.7, 0.25, 0.3, 0.24, 0.4, 0.3], ['cabin', 0.3, 0.2, 0.7, 0.42, 0.28, 0.2],
  ['tree', 0.12, 0.12, 0.9, 0.18, 0.34, 0.18], ['tree', 0.2, 0.17, 0.6, 0.22, 0.4, 0.2], ['tree', 0.94, 0.08, 1, 0.14, 0.28, 0.2], ['flowers', 0.5, 0.08, 0.8, 0.9, 0.72, 0.3], ['flowers', 0.7, 0.05, 0.6, 0.8, 0.3, 0.34],
]);
