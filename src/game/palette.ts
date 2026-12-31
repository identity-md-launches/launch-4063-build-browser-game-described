// The paint: eight pigments, how they mix on a brush, and what to call the result.

export interface Pigment { name: string; short: string; r: number; g: number; b: number; strength: number }

/** Colours are sRGB, 0 to 1. strength is how far a dab of it goes in a mix. */
export const PIGMENTS: Pigment[] = [
  { name: 'Titanium White', short: 'white', r: 0.96, g: 0.95, b: 0.91, strength: 1.1 },
  { name: 'Cadmium Yellow', short: 'yellow', r: 0.96, g: 0.76, b: 0.11, strength: 1 },
  { name: 'Yellow Ochre', short: 'ochre', r: 0.79, g: 0.53, b: 0.18, strength: 1 },
  { name: 'Alizarin Crimson', short: 'crimson', r: 0.68, g: 0.13, b: 0.22, strength: 1 },
  { name: 'Van Dyke Brown', short: 'brown', r: 0.34, g: 0.21, b: 0.13, strength: 0.8 },
  { name: 'Sap Green', short: 'green', r: 0.27, g: 0.46, b: 0.17, strength: 1 },
  { name: 'Phthalo Blue', short: 'blue', r: 0.11, g: 0.3, b: 0.6, strength: 0.9 },
  { name: 'Midnight Black', short: 'black', r: 0.11, g: 0.12, b: 0.17, strength: 0.55 },
];

export interface Colour { r: number; g: number; b: number }

const toLinear = (c: number): number => Math.pow(c, 2.2);
const toScreen = (c: number): number => Math.pow(Math.max(0, c), 1 / 2.2);

/**
 * Mixes parts of each pigment the way paint does rather than light: halfway
 * between an average and a product, so that blue and yellow make green.
 */
export function mix(parts: number[]): Colour {
  let total = 0;
  const sum = [0, 0, 0];
  const log = [0, 0, 0];
  parts.forEach((part, i) => {
    if (part <= 0) return;
    const p = PIGMENTS[i];
    const w = part * p.strength;
    total += w;
    [p.r, p.g, p.b].forEach((channel, c) => {
      const v = toLinear(channel);
      sum[c] += v * w;
      log[c] += Math.log(v + 0.012) * w;
    });
  });
  if (total <= 0) return { ...BARE };
  const out = [0, 1, 2].map((c) => toScreen(sum[c] / total * 0.4 + (Math.exp(log[c] / total) - 0.012) * 0.6));
  return { r: out[0], g: out[1], b: out[2] };
}

/** What a clean brush leaves: a pale morning mist. */
export const BARE: Colour = { r: 0.8, g: 0.84, b: 0.84 };

/** Hue in degrees, saturation and lightness from 0 to 1. */
export function hsl(c: Colour): { h: number; s: number; l: number } {
  const max = Math.max(c.r, c.g, c.b);
  const min = Math.min(c.r, c.g, c.b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d < 0.0001) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (max === c.r) h = ((c.g - c.b) / d) % 6;
  else if (max === c.g) h = (c.b - c.r) / d + 2;
  else h = (c.r - c.g) / d + 4;
  h *= 60;
  return { h: h < 0 ? h + 360 : h, s, l };
}

export function nameOf(c: Colour): string {
  const { h, s, l } = hsl(c);
  if (l > 0.86) return 'Snow white';
  if (l < 0.15) return 'Deep midnight';
  if (s < 0.14) return l > 0.6 ? 'Morning mist' : 'Storm grey';
  if (h < 14 || h >= 342) return l > 0.62 ? 'Dusk rose' : l > 0.3 ? 'Barn red' : 'Old mahogany';
  if (h < 34) return l > 0.62 ? 'Peach' : l > 0.32 ? 'Autumn orange' : 'Warm bark';
  if (h < 46) return l > 0.62 ? 'Soft wheat' : l > 0.32 ? 'Honey' : 'Umber';
  if (h < 64) return l > 0.68 ? 'Butter' : l > 0.3 ? 'Sunny yellow' : 'Olive';
  if (h < 105) return l > 0.55 ? 'Spring leaf' : l > 0.27 ? 'Meadow green' : 'Deep moss';
  if (h < 165) return l > 0.5 ? 'Soft sage' : 'Evergreen';
  if (h < 200) return l > 0.5 ? 'Lake mist' : 'Blue spruce';
  if (h < 250) return l > 0.55 ? 'Summer sky' : l > 0.25 ? 'Mountain blue' : 'Night blue';
  if (h < 300) return l > 0.5 ? 'Lilac' : 'Plum';
  return l > 0.5 ? 'Wild rose' : 'Berry';
}

export const css = (c: Colour, alpha = 1, gain = 1): string =>
  `rgba(${Math.round(Math.min(1, c.r * gain) * 255)}, ${Math.round(Math.min(1, c.g * gain) * 255)}, ${Math.round(Math.min(1, c.b * gain) * 255)}, ${alpha})`;

export const lerpColour = (a: Colour, b: Colour, t: number): Colour => ({ r: a.r + (b.r - a.r) * t, g: a.g + (b.g - a.g) * t, b: a.b + (b.b - a.b) * t });
