import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createRun,
  section,
  choose,
  step,
  trainX,
  railX,
  START_SPEED,
  speedForProgress,
  pace,
  LENGTH,
  stageAt,
  crossing,
  railY,
  trainY,
  opponent,
  incomingPose,
} from '../src/simulation.mjs';

test('50,000 sections preserve a safe branch, valid geometry, and distinct shapes', () => {
  const shapes = new Set();
  for (let seed = 0; seed < 100; seed++)
    for (let i = 0; i < 500; i++) {
      const s = section(seed, i);
      shapes.add(s.shape);
      assert(!(s.hazard && s.risk));
      assert(s.hazard === 0 || s.hazard === -s.safe);
      assert(s.risk === 0 || s.risk === -s.safe);
      assert(s.fork < s.peak && s.peak < s.check && s.check < s.merge);
      for (const side of [-1, 1]) {
        assert.equal(railX(s.fork, side, s), 0);
        assert.equal(railX(LENGTH, side, s), 0);
      }
      assert(railX(s.check, 1, s) - railX(s.check, -1, s) > 7);
    }
  assert.equal(shapes.size, 4);
});
test('switches lock at the fork; the next switch does not move a locked train', () => {
  const s = createRun(1);
  choose(s);
  while (s.lastLock < 0) step(s, 0.03);
  assert.equal(s.locks[0], 1);
  choose(s);
  while (s.lastPass < 0) step(s, 0.03);
  assert.equal(s.score, 1);
  assert.equal(s.dead, false);
  assert.equal(trainX(s), 5.5);
});
test('failure, safe and successful timed routes, and bonuses', () => {
  const missed = createRun(1);
  while (!missed.dead) step(missed, 0.035);
  assert.equal(missed.score, 0);
  const gate = section(1, 3);
  assert(gate.risk);
  for (const phase of [0, 0.25, 0.5, 0.75]) {
    const arrival = gate.cycle * (1 + phase - gate.offset),
      blocked = phase === 0.25 || phase === 0.75;
    assert.equal(crossing(gate, arrival).blocked, blocked);
    for (const timed of [false, true]) {
      const s = createRun(1);
      s.d = 3 * LENGTH + gate.check - 0.05;
      s.cleared = 3;
      s.lastPass = 2;
      s.lastLock = 3;
      s.target = 4;
      s.locks[3] = timed ? gate.risk : gate.safe;
      s.time = arrival - 0.05 / speedForProgress(s.d, s.cleared);
      step(s, 0.04);
      assert.equal(s.dead, timed && blocked);
      if (!s.dead) {
        assert.equal(s.score, timed ? 4 : 1);
        assert.equal(s.risky, timed ? 1 : 0);
      }
    }
  }
});
test('endless route, rotating districts and speed beyond 3x', () => {
  for (let seed = 0; seed < 12; seed++) {
    const s = createRun(seed);
    let frames = 0;
    while (s.cleared < 230 && !s.dead && frames++ < 100000) {
      const p = section(seed, s.target),
        wanted = p.cargo || p.safe || 1;
      if (wanted !== s.selection) choose(s);
      step(s, 0.05);
      s.events.length = 0;
    }
    assert.equal(s.cleared, 230);
    assert.equal(s.dead, false);
    assert(s.speed > START_SPEED * 5);
  }
  assert.equal(stageAt(10).name, 'Freight yard');
  assert.equal(stageAt(20).name, 'Snow pass');
  assert.equal(stageAt(30).name, 'Neon city');
  assert.equal(pace(START_SPEED * 4.5).label, '4.5×');
});
test('oncoming train follows connected rails continuously across boundaries', () => {
  const s = createRun(1),
    p = section(1, 0),
    a = opponent(s, p);
  assert(a.d > s.d);
  step(s, 0.05);
  assert(opponent(s, p).d < a.d);
  for (let i = 1; i < 100; i++) {
    const a = incomingPose(s, p, i * LENGTH - 0.0001),
      b = incomingPose(s, p, i * LENGTH + 0.0001);
    assert(Math.abs(a.x - b.x) < 0.001);
    assert(Math.abs(a.y - b.y) < 0.001);
  }
  while (!s.dead && s.d < 20) step(s, 0.03);
  assert(s.dead && s.reason === 'Oncoming train');
  assert(s.d < section(1, 0).check);
});
test('bridge branch has elevation and flat joins; player and opponent follow the same grade', () => {
  let count = 0;
  for (let i = 6; i < 300; i++) {
    const p = section(1, i);
    if (!p.high) continue;
    count++;
    assert.equal(railY(p.check, p.high, p), 2.4);
    assert.equal(railY(p.check, -p.high, p), 0);
    assert.equal(railY(0, p.high, p), 0);
    assert.equal(railY(LENGTH, p.high, p), 0);
    const s = createRun(1);
    s.d = i * LENGTH + p.check;
    s.locks[i] = p.high;
    assert.equal(trainY(s), 2.4);
    if (p.hazard === p.high) assert.equal(incomingPose(s, p, s.d).y, 2.4);
  }
  assert(count > 10);
});
test('a late but safe switch earns close-switch points, and subsequent inputs do not move the active train', () => {
  const s = createRun(1),
    p = section(1, 0);
  while (s.d < p.fork - 1 && !s.dead) step(s, 0.02);
  choose(s);
  while (s.lastLock < 0 && !s.dead) step(s, 0.02);
  assert.equal(s.locks[0], 1);
  choose(s);
  while (s.lastPass < 0 && !s.dead) step(s, 0.02);
  assert(!s.dead);
  assert.equal(s.score, 3);
  assert.equal(s.nearMisses, 1);
});

test('invincible trains wreck each opponent once and continue progressing through stages', () => {
  const s = createRun(1, { invincible: true });
  let frames = 0;
  const wrecks = new Set();
  while (s.cleared < 30 && frames++ < 20000) {
    const part = section(s.seed, s.target);
    const danger = part.hazard || part.risk || -1;
    if (s.selection !== danger) choose(s);
    step(s, 0.05);
    assert.equal(s.dead, false);
    assert.equal(s.crash, null);
    assert(!s.events.some((e) => e.type === 'crash'));
    for (const event of s.events.filter((e) => e.type === 'ghostCrash')) {
      assert(!wrecks.has(event.index));
      wrecks.add(event.index);
    }
    s.events.length = 0;
  }
  assert.equal(s.cleared, 30);
  assert(wrecks.size > 0);
  assert(s.score >= 30);
  assert(s.stage >= 2);
});

test('invincible mode also survives a blocked timed crossing', () => {
  const gate = section(1, 3);
  const arrival = gate.cycle * (1.25 - gate.offset);
  assert.equal(crossing(gate, arrival).blocked, true);
  for (const invincible of [false, true]) {
    const s = createRun(1, { invincible });
    s.d = 3 * LENGTH + gate.check - 0.05;
    s.cleared = 3;
    s.lastPass = 2;
    s.lastLock = 3;
    s.target = 4;
    s.locks[3] = gate.risk;
    s.time = arrival - 0.05 / speedForProgress(s.d, s.cleared);
    step(s, 0.04);
    assert.equal(s.dead, !invincible);
    if (invincible) {
      assert.equal(s.lastPass, 3);
      assert.equal(s.score, 4);
      assert.equal(s.crash, null);
      assert.equal(s.ghostWrecks[3].reason, 'Crossing train');
    }
  }
});
