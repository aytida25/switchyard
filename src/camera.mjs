import { LENGTH, sectionForRun, trainX, trainY } from './simulation.mjs';
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = (v) => {
  v = clamp(v, 0, 1);
  return v * v * (3 - 2 * v);
};
/**
 * Steady, dynamic (default), cinematic. Scenic motion only when the player
 * selected the verified clear path, and only while the next decision remains
 * well outside the 1.3-second restore buffer.
 */
export function cameraPlan(run, aspect, mode = 'dynamic') {
  const i = Math.floor(run.d / LENGTH),
    p = sectionForRun(run, i),
    next = sectionForRun(run, run.target);
  const ahead = run.target * LENGTH + next.fork - run.d,
    local = run.d - i * LENGTH;
  const portrait = clamp((1 - aspect) * 1.1, 0, 0.67),
    buffer = Math.max(8, run.speed * 1.35);
  const committed = p && run.lastLock >= i && run.target > i;
  const safe = committed && (p.hazard ? run.locks[i] === p.safe : run.lastPass >= i);
  const start = p?.hazard ? p.check - 3 : (p?.check ?? 0);
  const window =
    mode !== 'steady' && mode !== false && safe && ahead > buffer
      ? smooth((local - start) / 2.8) * smooth((ahead - buffer) / Math.max(3, run.speed * 0.45))
      : 0;
  const scenic = window,
    angle = mode === 'cinematic' ? 27 : 17;
  const side = p?.hazard ? -p.hazard : i % 2 === 0 ? 1 : -1;
  const x = trainX(run),
    y = trainY(run);
  const base = {
    x: x * 0.22,
    y: 18 + portrait * 10 + y * 0.45,
    z: 17 + portrait * 7,
    lookX: x * 0.12,
    lookY: y * 0.28,
    lookZ: -11 - portrait * 3,
    fov: 55 + portrait * 9,
  };
  const radians = ((angle * Math.PI) / 180) * scenic * side,
    r = base.z - base.lookZ;
  return {
    x: base.x + Math.sin(radians) * r,
    y: base.y - scenic * (mode === 'cinematic' ? 3.2 : 1.65),
    z: base.lookZ + Math.cos(radians) * r,
    lookX: base.lookX,
    lookY: base.lookY,
    lookZ: base.lookZ,
    fov: base.fov - scenic * 1.6,
    scenic,
    angle: (Math.abs(radians) * 180) / Math.PI,
    overview: scenic === 0,
  };
}
