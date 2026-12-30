import { avatarFor, readProfile, storeProfile } from './profile.mjs';
import { readGarage } from './shop.mjs';

const PREFIX = 'switchyard-run-v3:';
const cacheKey = (id) => 'switchyard-progress-v3:' + id;
const token = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) =>
    b.toString(16).padStart(2, '0'),
  ).join('');

export function getOrCreatePlayer(storage = globalThis.localStorage) {
  const old = readProfile(storage);
  if (old && /^[a-f0-9]{64}$/.test(old.secret ?? '')) return old;
  const profile = {
    playerId: old?.playerId ?? crypto.randomUUID(),
    secret: token(),
    nickname: old?.nickname ?? '',
    avatar: avatarFor(old?.avatar).id,
    pendingSync: Boolean(old?.nickname),
  };
  try {
    storeProfile(profile, storage);
  } catch {
    // Guest can still play for this session; persistence is not guaranteed.
  }
  return profile;
}

export function cachedProgress(playerId, storage = globalThis.localStorage) {
  try {
    return JSON.parse(storage.getItem(cacheKey(playerId)) ?? 'null');
  } catch {
    return null;
  }
}

export function createProgressStore({
  storage = globalThis.localStorage,
  player,
  request,
  changed,
}) {
  const memory = new Map();
  let snapshot = cachedProgress(player.playerId, storage);
  let active = null;
  let rerun = false;
  let online = false;
  let profile = player;
  let lastError = '';
  let rejected = 0;
  const receipts = new Map();
  function queue() {
    const rows = new Map(memory);
    const prefix = PREFIX + profile.playerId + ':';
    try {
      for (let i = 0; i < storage.length; i++) {
        const key = storage.key(i);
        if (!key?.startsWith(prefix)) continue;
        const item = JSON.parse(storage.getItem(key) ?? 'null');
        if (item?.id && item.proof) rows.set(item.id, item);
      }
    } catch {
      // In-memory retries still work when storage is unavailable.
    }
    return [...rows.values()].sort((a, b) => a.created - b.created);
  }
  function notify() {
    changed?.({
      snapshot,
      online,
      pending: queue().length,
      rejected,
      lastError,
      receipts: Object.fromEntries(receipts),
      profile,
    });
  }
  function accept(value) {
    if (!value?.garage || !Number.isSafeInteger(value.revision))
      throw new Error('Invalid progress response');
    // A slower response from another tab or request cannot roll back the cache.
    if (!snapshot || value.revision >= snapshot.revision) {
      snapshot = value;
      try {
        const saved = cachedProgress(profile.playerId, storage);
        if (!saved || value.revision >= saved.revision)
          storage.setItem(cacheKey(profile.playerId), JSON.stringify(value));
        else snapshot = saved;
      } catch {
        // Online state is still authoritative during this session.
      }
    }
  }
  const call = (action, fields = {}) =>
    request({ action, playerId: profile.playerId, secret: profile.secret, ...fields });
  function setProfile(value) {
    profile = value;
    notify();
  }
  function enqueue(proof) {
    const id = crypto.randomUUID();
    const row = { id, proof, created: Date.now() };
    const key = PREFIX + profile.playerId + ':' + id;
    try {
      storage.setItem(key, JSON.stringify(row));
    } catch {
      memory.set(id, row);
      lastError = 'Device storage unavailable. Keep this page open until the run syncs.';
    }
    receipts.set(id, 'pending');
    // The visual receipt only needs the last few runs; the durable queue is separate.
    if (receipts.size > 30) receipts.delete(receipts.keys().next().value);
    notify();
    return id;
  }
  function remove(row) {
    memory.delete(row.id);
    try {
      storage.removeItem(PREFIX + profile.playerId + ':' + row.id);
    } catch {
      // Retried runs remain safe thanks to the server transaction.
    }
  }
  async function perform() {
    try {
      const result = await call(snapshot ? 'state' : 'open', {
        legacyGarage: snapshot ? undefined : readGarage(storage),
      });
      accept(result);
      online = true;
      // Only an explicit local edit may change a public name. Otherwise the
      // server wins, including a rename made on a different device.
      if (profile.pendingSync) {
        const requested = profile;
        accept(await call('profile', { nickname: requested.nickname, avatar: requested.avatar }));
        if (profile === requested) {
          profile = { ...profile, pendingSync: false };
          try {
            storeProfile(profile, storage);
          } catch {
            /* session only */
          }
        }
      } else if (
        snapshot.profile &&
        (snapshot.profile.nickname !== profile.nickname ||
          snapshot.profile.avatar !== profile.avatar)
      ) {
        profile = { ...profile, ...snapshot.profile, pendingSync: false };
        try {
          storeProfile(profile, storage);
        } catch {
          /* session only */
        }
      }
      for (const row of queue()) {
        try {
          accept(await call('run', { runId: row.id, proof: row.proof }));
          receipts.set(row.id, 'saved');
          remove(row);
        } catch (error) {
          if ([400, 409, 413, 422].includes(error.status)) {
            // Permanent rejection must not block later, valid runs.
            receipts.set(row.id, 'rejected');
            rejected++;
            remove(row);
          } else throw error;
        }
      }
      lastError = '';
      if (memory.size)
        lastError = 'Device storage unavailable. Keep this page open until the run syncs.';
    } catch (error) {
      online = false;
      lastError = error.message || 'Progress service unavailable.';
    } finally {
      notify();
    }
  }
  function sync() {
    if (active) {
      rerun = true;
      return active;
    }
    active = (async () => {
      do {
        rerun = false;
        await perform();
      } while (rerun);
    })().finally(() => {
      active = null;
    });
    return active;
  }
  async function purchase(trainId) {
    await sync();
    if (!online) return 'Connect to the internet to use your synced shop balance.';
    try {
      accept(await call('purchase', { trainId }));
      notify();
      return snapshot.message || 'Garage updated.';
    } catch (error) {
      return error.message || 'Purchase unavailable. Try again.';
    }
  }
  return {
    enqueue,
    sync,
    purchase,
    setProfile,
    snapshot: () => snapshot,
    pending: () => queue().length,
  };
}
