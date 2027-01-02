// Presentation-only interpolation. The route generator and replay still use their
// original discrete ten-section district boundaries.
import { LENGTH, STAGE_LENGTH, STAGES } from './simulation.mjs';

export const DISTRICT_SPAN = LENGTH * STAGE_LENGTH;
export const TRANSITION_HALF = LENGTH * 2;

export function districtTransition(distance) {
  const d = Math.max(0, distance);
  const current = Math.floor(d / DISTRICT_SPAN);
  const boundary = Math.round(d / DISTRICT_SPAN);
  const offset = d - boundary * DISTRICT_SPAN;
  if (boundary > 0 && Math.abs(offset) < TRANSITION_HALF) {
    const t = (offset + TRANSITION_HALF) / (2 * TRANSITION_HALF);
    return {
      from: (boundary - 1) % STAGES.length,
      to: boundary % STAGES.length,
      mix: t * t * (3 - 2 * t),
    };
  }
  return { from: current % STAGES.length, to: current % STAGES.length, mix: 0 };
}

export function mixHex(a, b, mix) {
  if (a === b || mix <= 0) return a;
  if (mix >= 1) return b;
  const from = a.slice(1);
  const to = b.slice(1);
  let color = '#';
  for (let i = 0; i < from.length; i += 2) {
    const x = parseInt(from.slice(i, i + 2), 16);
    const y = parseInt(to.slice(i, i + 2), 16);
    color += Math.round(x + (y - x) * mix)
      .toString(16)
      .padStart(2, '0');
  }
  return color;
}

export function mixPalette(from, to, mix) {
  if (from === to || mix <= 0) return from;
  if (mix >= 1) return to;
  return Object.fromEntries(
    Object.entries(from).map(([key, value]) => [
      key,
      Array.isArray(value)
        ? value.map((color, i) => mixHex(color, to[key][i], mix))
        : typeof value === 'number'
          ? value + (to[key] - value) * mix
          : mixHex(value, to[key], mix),
    ]),
  );
}
