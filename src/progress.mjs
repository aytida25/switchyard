import { avatarFor, readProfile, storeProfile } from './profile.mjs';
import { readGarage } from './shop.mjs';
import { bestKey, checkpointKey, createCheckpointStore } from './checkpoint.mjs';

const PREFIX = 'switchyard-run-v3:';
const ticketKey = (id) => 'switchyard-ticket-v4:' + id;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const cacheKey = (id) => 'switchyard-progress-v3:' + id;
const token = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(32)), (b) =>
    b.toString(16).padStart(2, '0'),
  ).join('');

export function getOrCreatePlayer(storage = globalThis.localStorage) {
  const old = readProfile(storage);
  if (old && !old.registered && !old.fresh) {
    try {
      const key = bestKey(old.playerId);
      const prior = storage.getItem('switchyard-distance-best-v1');
      if (storage.getItem(key) === null && prior !== null) storage.setItem(key, prior);
    } catch {
      /* local best is optional */
    }
  }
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

export function recoveryCode(player) {
  return player.playerId + '.' + player.secret;
}

export async function restorePlayer(code, request, storage = globalThis.localStorage) {
  const [playerId, secret, extra] = String(code).trim().split('.');
  if (extra !== undefined || !uuidPattern.test(playerId) || !/^[a-f0-9]{64}$/.test(secret ?? ''))
    throw new Error('Invalid recovery code.');
  // State authenticates an existing account without creating a deleted one.
  const snapshot = await request({ action: 'state', playerId, secret });
  if (!snapshot?.profile || !snapshot.garage || !Number.isSafeInteger(snapshot.revision))
    throw new Error('Invalid progress response.');
  const player = { playerId, secret, ...snapshot.profile, registered: true, pendingSync: false };
  const cached = cachedProgress(playerId, storage);
  if (!cached || cached.revision <= snapshot.revision)
    storage.setItem(cacheKey(playerId), JSON.stringify(snapshot));
  storage.setItem(bestKey(playerId), String(snapshot.bestDistance));
  storeProfile(player, storage);
  return player;
}

export function freshGuest(previous, storage = globalThis.localStorage) {
  const player = {
    playerId: crypto.randomUUID(),
    secret: token(),
    nickname: '',
    avatar: 'conductor',
    pendingSync: false,
    fresh: true,
  };
  storeProfile(player, storage);
  // Explicitly replacing a deleted identity: do not import that player's old
  // wallet or best, and do not recreate the deleted player ID.
  if (previous) {
    const keys = [];
    for (let i = 0; i < storage.length; i++) {
      const key = storage.key(i);
      if (
        key?.startsWith(PREFIX + previous.playerId + ':') ||
        key?.startsWith(checkpointKey(previous.playerId)) ||
        [
          cacheKey(previous.playerId),
          ticketKey(previous.playerId),
          bestKey(previous.playerId),
        ].includes(key)
      )
        keys.push(key);
    }
    for (const key of keys) storage.removeItem(key);
  }
  return player;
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
  let unavailable = false;
  let checked = false;
  let volatileTicket = null;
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
  function validTicket(value) {
    return (
      value &&
      uuidPattern.test(value.id) &&
      Number.isInteger(value.seed) &&
      value.seed >= 0 &&
      value.seed <= 0xffffffff &&
      Date.parse(value.expiresAt) > Date.now()
    );
  }
  function availableTicket() {
    if (unavailable) return null;
    try {
      const saved = JSON.parse(storage.getItem(ticketKey(profile.playerId)) ?? 'null');
      if (validTicket(saved)) return saved;
    } catch {
      // A volatile ticket can still be used during this session.
    }
    return validTicket(volatileTicket) ? volatileTicket : null;
  }
  function takeTicket() {
    const ticket = availableTicket();
    if (ticket) {
      try {
        storage.removeItem(ticketKey(profile.playerId));
      } catch {
        // Avoid reusing a ticket when persistent storage cannot be cleared.
        if (!volatileTicket) return null;
      }
      volatileTicket = null;
      notify();
      void sync();
    }
    return ticket;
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
      unavailable,
      checked,
      rankedReady: Boolean(availableTicket()),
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
    request({
      action,
      clientVersion: 4,
      playerId: profile.playerId,
      secret: profile.secret,
      ...fields,
    });
  function setProfile(value) {
    profile = value;
    notify();
  }
  function enqueue(proof, id = crypto.randomUUID()) {
    id ??= crypto.randomUUID();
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
      createCheckpointStore(profile.playerId, storage).clear(row.id);
    } catch {
      // Retried runs remain safe thanks to the server transaction.
    }
  }
  async function perform() {
    try {
      const registered = snapshot || profile.registered;
      const result = await call(registered ? 'state' : 'open', {
        legacyGarage: registered || profile.fresh ? undefined : readGarage(storage),
      });
      accept(result);
      online = true;
      unavailable = false;
      if (!profile.registered) {
        profile = { ...profile, registered: true };
        try {
          storeProfile(profile, storage);
        } catch {
          /* session only */
        }
      }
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
      if (!availableTicket()) {
        // The server supplies an unpredictable one-use seed. Keep one ticket
        // ready for instant play and for one offline ranked run.
        try {
          const result = await call('issue');
          if (validTicket(result.ticket)) {
            try {
              storage.setItem(ticketKey(profile.playerId), JSON.stringify(result.ticket));
              volatileTicket = null;
            } catch {
              volatileTicket = result.ticket;
            }
          }
        } catch (error) {
          if (error.status === 401) throw error;
          lastError = 'Ranked ticket unavailable. Practice is available.';
          return;
        }
      }
      lastError = '';
      if (memory.size)
        lastError = 'Device storage unavailable. Keep this page open until the run syncs.';
    } catch (error) {
      online = false;
      unavailable = error.status === 401 && /player credentials|not recognized/i.test(error.message);
      if (unavailable) {
        volatileTicket = null;
        try {
          storage.removeItem(ticketKey(profile.playerId));
        } catch {
          /* storage unavailable */
        }
      }
      lastError = error.message || 'Progress service unavailable.';
    } finally {
      checked = true;
      notify();
    }
  }
  function sync() {
    if (active) {
      rerun = true;
      return active;
    }
    notify();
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
    takeTicket,
    canStart: () => checked || Boolean(availableTicket()),
    purchase,
    setProfile,
    snapshot: () => snapshot,
    pending: () => queue().length,
  };
}
