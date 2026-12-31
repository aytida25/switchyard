import test from 'node:test';
import assert from 'node:assert/strict';
import { getOrCreatePlayer, createProgressStore, cachedProgress } from '../src/progress.mjs';
import { makeProfile, storeProfile } from '../src/profile.mjs';

function storage() {
  const values = new Map();
  return {
    get length() {
      return values.size;
    },
    key: (index) => [...values.keys()][index] ?? null,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: (key) => values.delete(key),
  };
}

function server() {
  let snapshot = {
    profile: { nickname: '', avatar: 'conductor' },
    garage: { balance: 0, owned: ['golden'], selected: 'golden' },
    bestDistance: 0,
    rank: null,
    revision: 0,
  };
  const seen = new Set();
  let offline = false;
  let failAfterWrite = false;
  return {
    offline: (value) => {
      offline = value;
    },
    failAfterWrite: () => {
      failAfterWrite = true;
    },
    state: () => snapshot,
    request: async (body) => {
      if (offline) throw new Error('Connection lost');
      if (body.action === 'profile') {
        snapshot = {
          ...snapshot,
          profile: { nickname: body.nickname, avatar: body.avatar },
          rank: body.nickname && snapshot.bestDistance ? 1 : null,
          revision: snapshot.revision + 1,
        };
      }
      if (body.action === 'run' && !seen.has(body.runId)) {
        seen.add(body.runId);
        snapshot = {
          ...snapshot,
          garage: { ...snapshot.garage, balance: snapshot.garage.balance + body.proof.score },
          bestDistance: Math.max(snapshot.bestDistance, body.proof.distance),
          revision: snapshot.revision + 1,
        };
        if (failAfterWrite) {
          failAfterWrite = false;
          throw new Error('Response lost after commit');
        }
      }
      if (body.action === 'purchase') {
        const owned = snapshot.garage.owned.includes(body.trainId);
        snapshot = {
          ...snapshot,
          garage: {
            balance: snapshot.garage.balance - (owned ? 0 : 15),
            owned: owned ? snapshot.garage.owned : [...snapshot.garage.owned, body.trainId],
            selected: body.trainId,
          },
          revision: snapshot.revision + 1,
        };
      }
      return structuredClone(snapshot);
    },
  };
}
test('guest ID exists before a name and survives reload and naming', () => {
  const device = storage();
  const first = getOrCreatePlayer(device);
  assert.equal(first.nickname, '');
  assert.match(first.secret, /^[a-f0-9]{64}$/);
  assert.deepEqual(getOrCreatePlayer(device), first);
  const named = makeProfile('Rail Ace', 'fox', first);
  assert.equal(named.playerId, first.playerId);
  assert.equal(named.secret, first.secret);
});
test('legacy named device keeps its original identifier', () => {
  const device = storage();
  const old = makeProfile('Old Rail', 'fox', null);
  storeProfile(old, device);
  const player = getOrCreatePlayer(device);
  assert.equal(player.playerId, old.playerId);
  assert.equal(player.pendingSync, true);
  assert.equal(player.avatar, 'fox');
});
test('an offline guest result survives reload and gets published after naming', async () => {
  const device = storage();
  const backend = server();
  const player = getOrCreatePlayer(device);
  let latest;
  const create = (p) =>
    createProgressStore({
      storage: device,
      player: p,
      request: backend.request,
      changed: (view) => {
        latest = view;
      },
    });
  backend.offline(true);
  const first = create(player);
  const id = first.enqueue({ score: 7, distance: 1350 });
  await first.sync();
  assert.equal(latest.pending, 1);
  const reloaded = create(getOrCreatePlayer(device));
  assert.equal(reloaded.pending(), 1);
  backend.offline(false);
  backend.failAfterWrite();
  await reloaded.sync();
  assert.equal(latest.pending, 1);
  assert.equal(backend.state().garage.balance, 7);
  await reloaded.sync();
  assert.equal(latest.pending, 0);
  assert.equal(latest.receipts[id], 'saved');
  assert.equal(backend.state().garage.balance, 7);
  assert.equal(backend.state().bestDistance, 1350);
  assert.equal(backend.state().rank, null);
  const named = { ...makeProfile('Rail Ace', 'fox', player), pendingSync: true };
  storeProfile(named, device);
  reloaded.setProfile(named);
  await reloaded.sync();
  assert.equal(backend.state().profile.nickname, 'Rail Ace');
  assert.equal(backend.state().rank, 1);
  assert.equal(cachedProgress(player.playerId, device).bestDistance, 1350);
  assert.equal(getOrCreatePlayer(device).pendingSync, false);
});
test('rejected run does not block valid later offline results', async () => {
  const device = storage(),
    player = getOrCreatePlayer(device),
    backend = server();
  let latest;
  const store = createProgressStore({
    storage: device,
    player,
    changed: (view) => {
      latest = view;
    },
    request: (body) => {
      if (body.action === 'run' && body.proof.bad)
        throw Object.assign(new Error('Rejected'), { status: 422 });
      return backend.request(body);
    },
  });
  const invalid = store.enqueue({ bad: true });
  const valid = store.enqueue({ score: 4, distance: 1000 });
  await store.sync();
  assert.equal(latest.receipts[invalid], 'rejected');
  assert.equal(latest.receipts[valid], 'saved');
  assert.equal(latest.pending, 0);
  assert.equal(backend.state().garage.balance, 4);
});

test('recover an existing identity on another device; never use open', async () => {
  const { recoveryCode, restorePlayer, freshGuest } = await import('../src/progress.mjs');
  const first = storage(),
    other = storage();
  const player = getOrCreatePlayer(first);
  const backend = server();
  const store = createProgressStore({ storage: first, player, request: backend.request });
  store.enqueue({ score: 22, distance: 1700 });
  await store.sync();
  const recalled = await restorePlayer(
    recoveryCode(player),
    (body) => {
      assert.equal(body.action, 'state');
      assert.equal(body.secret, player.secret);
      return backend.request(body);
    },
    other,
  );
  assert.equal(recalled.playerId, player.playerId);
  assert.equal(cachedProgress(player.playerId, other).garage.balance, 22);
  await assert.rejects(
    restorePlayer(
      recoveryCode(player),
      async () => {
        throw Object.assign(new Error('Not recognized'), { status: 401 });
      },
      other,
    ),
  );
  assert.equal(getOrCreatePlayer(other).playerId, player.playerId);
  const newGuest = freshGuest(player, other);
  assert.notEqual(newGuest.playerId, player.playerId);
  assert.equal(cachedProgress(player.playerId, other), null);
  assert.equal(newGuest.nickname, '');
});

test('ranked ticket is prefetched, consumed once offline, and forgotten on deleted profile', async () => {
  const device = storage(),
    player = getOrCreatePlayer(device),
    backend = server();
  let deleted = false,
    offline = false,
    view,
    issued = 0;
  const store = createProgressStore({
    storage: device,
    player,
    changed: (next) => {
      view = next;
    },
    request: async (body) => {
      if (deleted) throw Object.assign(new Error('Not recognized'), { status: 401 });
      if (offline) throw new Error('Offline');
      if (body.action === 'issue') {
        issued++;
        return {
          ticket: {
            id: crypto.randomUUID(),
            seed: 123,
            expiresAt: new Date(Date.now() + 60000).toISOString(),
          },
        };
      }
      return backend.request(body);
    },
  });
  await store.sync();
  assert.equal(view.rankedReady, true);
  offline = true;
  const ticket = store.takeTicket();
  assert.equal(ticket.seed, 123);
  assert.equal(store.takeTicket(), null);
  await store.sync();
  assert.equal(issued, 1);
  offline = false;
  await store.sync();
  assert.equal(view.rankedReady, true);
  deleted = true;
  await store.sync();
  assert.equal(view.unavailable, true);
  assert.equal(store.takeTicket(), null);
});
