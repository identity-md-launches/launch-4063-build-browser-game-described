// What is drawn over the view on the kit's HUD canvas: what the crosshair is on
// and which button does it, the brush in hand with the colour on it, the ring
// that grows while the brush is held down, and the dimming at the end of the day.
//
// Everything is placed from the layout the kit reports, so it stays clear of
// the kit's own pieces on a wide view, an upright phone and a phone on its side.
import type { HudLayout } from '../platform/kit/types';
import { css, type Colour } from './palette';

export interface OverlayState {
  prompt: { key: string; text: string } | null;
  /** Put the prompt at the foot of the view, out of the way of whatever is being looked at. */
  low: boolean;
  /** The brush in hand, or null with no brush out. */
  brush: { name: string; colour: Colour; paint: string; load: number } | null;
  /** 0 to 1 while the brush is held on the canvas, or null. */
  growing: number | null;
  /** 0 clear to 1 dark. */
  dim: number;
  /** The day's small aims, or null to leave them off. glow is 1 just after one is met, fading to 0. */
  aims: Aim[] | null;
}

export interface Aim { text: string; count: string; done: boolean; glow: number }

const FACE = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const INK = '#fbf3e2';
const BACK = 'rgba(30, 21, 14, 0.74)';
const RING = Math.PI * 2;
const GOLD = '#e0913f';
const ROW = 22;

function pill(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number): void {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function arc(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, part: number): void {
  ctx.beginPath();
  ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + RING * part);
  ctx.stroke();
}

/** Cuts text to a width, on a whole letter. */
function fit(ctx: CanvasRenderingContext2D, text: string, width: number): string {
  if (ctx.measureText(text).width <= width) return text;
  let cut = text;
  while (cut.length > 3 && ctx.measureText(`${cut}...`).width > width) cut = cut.slice(0, -1);
  return `${cut.trimEnd()}...`;
}

/**
 * Wipes the canvas, all but one corner pixel too faint to see. A browser may go
 * on showing the last picture of a canvas that has been left completely empty
 * (headless Chromium did: the brush card stayed up over the end of the day).
 */
function wipe(ctx: CanvasRenderingContext2D, w: number, h: number): void {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.01)';
  ctx.fillRect(0, 0, 1, 1);
}

export function clearOverlay(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (ctx) wipe(ctx, canvas.width, canvas.height);
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, state: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { width: w, height: h, free, shape } = layout;
  wipe(ctx, w, h);
  if (state.dim > 0) {
    ctx.fillStyle = `rgba(16, 11, 8, ${state.dim.toFixed(3)})`;
    ctx.fillRect(0, 0, w, h);
    if (state.dim > 0.6) return;
  }
  const margin = shape === 'wide' ? 20 : 12;
  const roomWide = free.right - free.left - margin * 2;
  const roomTall = free.bottom - free.top;

  // The brush in hand: top right on a wide view, top left of the free area on a phone.
  const cardWide = Math.min(214, roomWide);
  const cardTall = 52;
  let cardBottom = free.top;
  if (state.brush && roomTall > cardTall + 70 && roomWide > 150) {
    const x = shape === 'wide' ? free.right - margin - cardWide : free.left + margin;
    const y = free.top + (shape === 'wide' ? margin : 8);
    cardBottom = y + cardTall;
    ctx.fillStyle = BACK;
    pill(ctx, x, y, cardWide, cardTall, 14);
    const cx = x + 27;
    const cy = y + cardTall / 2;
    ctx.fillStyle = css(state.brush.colour);
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, RING);
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(251, 243, 226, 0.24)';
    arc(ctx, cx, cy, 18.5, 1);
    if (state.brush.load > 0.01) {
      ctx.strokeStyle = INK;
      arc(ctx, cx, cy, 18.5, Math.min(1, state.brush.load));
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = INK;
    ctx.font = `600 15px ${FACE}`;
    ctx.fillText(fit(ctx, state.brush.name, cardWide - 66), x + 54, cy - 9);
    ctx.font = `400 13px ${FACE}`;
    ctx.fillText(fit(ctx, state.brush.paint, cardWide - 66), x + 54, cy + 10);
  }

  // The day's aims: under the brush card, or beside it on a phone on its side.
  if (state.aims) {
    const listWide = Math.min(272, roomWide);
    const listTall = 30 + state.aims.length * ROW + 6;
    const beside = shape !== 'wide' && roomWide > 520;
    const below = shape === 'wide' || !beside;
    const x = beside ? free.right - margin - listWide : shape === 'wide' ? free.right - margin - listWide : free.left + margin;
    const y = below ? (state.brush ? cardBottom + 8 : free.top + (shape === 'wide' ? margin : 8)) : free.top + 8;
    if (y + listTall + (below && shape !== 'wide' ? 60 : 0) <= free.bottom && listWide > 150) {
      if (below && shape !== 'wide') cardBottom = y + listTall;
      ctx.fillStyle = BACK;
      pill(ctx, x, y, listWide, listTall, 14);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = INK;
      ctx.font = `600 15px ${FACE}`;
      ctx.fillText('Aims for today', x + 14, y + 17);
      state.aims.forEach((aim, i) => {
        const ry = y + 30 + i * ROW + ROW / 2;
        if (aim.glow > 0) {
          ctx.fillStyle = `rgba(224, 145, 63, ${(aim.glow * 0.45).toFixed(3)})`;
          pill(ctx, x + 6, ry - ROW / 2 + 1, listWide - 12, ROW - 2, 9);
        }
        const cx = x + 22;
        ctx.lineWidth = 2;
        ctx.strokeStyle = aim.done ? GOLD : 'rgba(251, 243, 226, 0.55)';
        ctx.fillStyle = GOLD;
        ctx.beginPath();
        ctx.arc(cx, ry, 7, 0, RING);
        if (aim.done) ctx.fill(); else ctx.stroke();
        if (aim.done) {
          ctx.strokeStyle = '#2a1d13';
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx - 3.5, ry + 0.2);
          ctx.lineTo(cx - 1, ry + 2.8);
          ctx.lineTo(cx + 3.6, ry - 2.6);
          ctx.stroke();
        }
        ctx.font = `600 13px ${FACE}`;
        const state = aim.done ? 'Done' : aim.count;
        const countWide = ctx.measureText(state).width;
        ctx.textAlign = 'right';
        // Ink, not gold: the count must stay readable over a bright sky; the filled check says it is done.
        ctx.fillStyle = INK;
        ctx.fillText(state, x + listWide - 14, ry + 0.5);
        ctx.textAlign = 'left';
        ctx.font = `400 13px ${FACE}`;
        ctx.fillStyle = INK;
        ctx.fillText(fit(ctx, aim.text, listWide - 54 - countWide), x + 36, ry + 0.5);
      });
    }
  }

  if (state.growing !== null) {
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(30, 21, 14, 0.5)';
    arc(ctx, w / 2, h / 2, 26, 1);
    ctx.strokeStyle = INK;
    arc(ctx, w / 2, h / 2, 26, Math.max(0.03, state.growing));
  }

  if (state.prompt) {
    ctx.font = `600 13px ${FACE}`;
    const keyWide = Math.max(26, ctx.measureText(state.prompt.key).width + 14);
    ctx.font = `500 15px ${FACE}`;
    const words = fit(ctx, state.prompt.text, Math.max(60, roomWide - keyWide - 34));
    const wide = keyWide + ctx.measureText(words).width + 28;
    const tall = 36;
    const middle = Math.min(free.right - margin - wide / 2, Math.max(free.left + margin + wide / 2, w / 2));
    const y = Math.min(free.bottom - tall - 6, state.low ? free.bottom : Math.max(cardBottom + 8, h / 2 + 42));
    if (y > cardBottom && y + tall <= free.bottom) {
      const x = middle - wide / 2;
      ctx.fillStyle = BACK;
      pill(ctx, x, y, wide, tall, 18);
      ctx.fillStyle = INK;
      pill(ctx, x + 6, y + 6, keyWide, tall - 12, 12);
      ctx.fillStyle = '#2a1d13';
      ctx.font = `600 13px ${FACE}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(state.prompt.key, x + 6 + keyWide / 2, y + tall / 2 + 0.5);
      ctx.fillStyle = INK;
      ctx.font = `500 15px ${FACE}`;
      ctx.textAlign = 'left';
      ctx.fillText(words, x + keyWide + 14, y + tall / 2 + 0.5);
    }
  }
}
