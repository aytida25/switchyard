// "Window Seat" — original instrumental score for Switchyard.
// A warm D-major loop, 16 bars at 100 BPM. No samples or external recording.
export const BPM = 100,
  TICK_SECONDS = 60 / BPM / 2,
  LOOP_TICKS = 128;
const harmony = [
  [38, 50, [62, 66, 69, 71]],
  [37, 49, [61, 64, 69, 71]],
  [35, 47, [59, 62, 66, 69]],
  [31, 43, [59, 62, 66, 67]],
  [30, 42, [57, 62, 66, 69]],
  [40, 47, [59, 62, 64, 67]],
  [33, 45, [57, 62, 64, 67]],
  [38, 45, [57, 62, 66, 69]],
  [31, 43, [59, 62, 66, 69]],
  [30, 42, [57, 62, 66, 69]],
  [40, 47, [59, 62, 64, 67]],
  [33, 45, [57, 61, 64, 67]],
  [35, 47, [59, 62, 66, 69]],
  [31, 43, [59, 62, 66, 67]],
  [33, 45, [57, 61, 64, 69]],
  [38, 45, [57, 62, 66, 71]],
];
// Each phrase occupies one bar. The small rests leave room for train sounds.
const melody = [
  [
    [0, 74, 1.8],
    [3, 76, 1],
    [5, 78, 2.1],
  ],
  [
    [0, 76, 1.8],
    [3, 73, 0.9],
    [5, 69, 2],
  ],
  [
    [0, 71, 1.5],
    [2, 74, 1.2],
    [5, 78, 2],
  ],
  [
    [0, 76, 2],
    [4, 74, 1],
    [6, 71, 1.5],
  ],
  [
    [0, 69, 1.4],
    [2, 74, 1.2],
    [4, 76, 2.2],
  ],
  [
    [1, 79, 1.5],
    [4, 76, 1.1],
    [6, 74, 1.5],
  ],
  [
    [0, 73, 1.7],
    [3, 76, 1],
    [5, 71, 2],
  ],
  [[0, 74, 4.4]],
  [
    [0, 78, 1.5],
    [2, 79, 1.2],
    [4, 81, 2.4],
  ],
  [
    [0, 78, 1.8],
    [3, 76, 1],
    [5, 74, 2],
  ],
  [
    [0, 71, 1.8],
    [3, 76, 1],
    [5, 79, 2],
  ],
  [
    [0, 76, 1.6],
    [2, 73, 1.3],
    [5, 69, 2],
  ],
  [
    [0, 71, 1.8],
    [3, 74, 1],
    [5, 78, 2],
  ],
  [
    [0, 79, 1.7],
    [3, 78, 1],
    [5, 74, 2],
  ],
  [
    [0, 73, 1.4],
    [2, 76, 1.2],
    [4, 69, 2],
  ],
  [
    [0, 74, 4.4],
    [6, 69, 1.0],
  ],
];
export const midiToHz = (n) => 440 * 2 ** ((n - 69) / 12);
export function musicEvents(tick) {
  const t = ((tick % LOOP_TICKS) + LOOP_TICKS) % LOOP_TICKS,
    bar = Math.floor(t / 8),
    beat = t % 8,
    [root, fifth, chord] = harmony[bar];
  const events = [];
  // Soft finger-picked strings, with a gently syncopated alternating bass.
  if (beat === 0 || beat === 4)
    events.push({
      voice: 'bass',
      note: beat === 0 ? root : fifth,
      length: 2.8,
      velocity: beat === 0 ? 0.82 : 0.65,
    });
  if ([0, 1, 2, 3, 4, 5, 6, 7].includes(beat)) {
    const order = [0, 2, 1, 3, 0, 2, 1, 2];
    events.push({
      voice: 'pluck',
      note: chord[order[beat]],
      length: 2.8,
      velocity: beat % 2 === 0 ? 0.64 : 0.43,
    });
  }
  if (beat === 0 || beat === 4) {
    // A quiet held harmony under the picked part.
    for (const n of [chord[0], chord[2]])
      events.push({ voice: 'pad', note: n, length: 3.9, velocity: 0.3 });
  }
  for (const [at, n, length] of melody[bar])
    if (at === beat) events.push({ voice: 'lead', note: n, length, velocity: 0.78 });
  if (beat === 2 || beat === 6)
    events.push({ voice: 'brush', note: 0, length: 0.32, velocity: 0.25 });
  return events;
}
