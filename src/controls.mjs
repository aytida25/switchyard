export const CONTROL_KEY = 'switchyard-mobile-controls';
export function readControls(storage = globalThis.localStorage) {
  try {
    return storage.getItem(CONTROL_KEY) === 'swipe' ? 'swipe' : 'tap';
  } catch {
    return 'tap';
  }
}

export function saveControls(mode, storage = globalThis.localStorage) {
  try {
    storage.setItem(CONTROL_KEY, mode);
  } catch {
    // Session preference remains active if storage is unavailable.
  }
  return mode;
}

// A left/right swipe directly selects that branch, rather than toggling it.
export function swipeDirection(start, end, threshold = 28) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  if (Math.abs(dx) < threshold || Math.abs(dx) <= Math.abs(dy) * 1.15) return 0;
  return dx < 0 ? -1 : 1;
}
