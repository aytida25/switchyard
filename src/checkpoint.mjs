import { restoreFixedTrace } from './replay.mjs';

export const checkpointKey = (id) => 'switchyard-checkpoint-v4:' + id + ':';
export const bestKey = (id) => 'switchyard-best-v4:' + id;
const outboxKey = (id, run) => 'switchyard-run-v3:' + id + ':' + run;

export function createCheckpointStore(playerId, storage = globalThis.localStorage) {
  const prefix = checkpointKey(playerId);
  return {
    load() {
      try {
        const candidates = [];
        for (let i = 0; i < storage.length; i++) {
          const key = storage.key(i);
          if (!key?.startsWith(prefix)) continue;
          try {
            const saved = JSON.parse(storage.getItem(key) ?? 'null');
            if (saved?.id && !storage.getItem(outboxKey(playerId, saved.id)))
              candidates.push(saved);
          } catch {
            // A damaged checkpoint should not hide another usable checkpoint.
          }
        }
        candidates.sort((a, b) => b.savedAt - a.savedAt);
        for (const saved of candidates) {
          const run = restoreFixedTrace(saved.trace);
          if (run && !run.dead) return { ...saved, run };
        }
      } catch {
        // Storage unavailable.
      }
      return null;
    },
    save(saved) {
      try {
        storage.setItem(prefix + saved.id, JSON.stringify({ ...saved, savedAt: Date.now() }));
        return true;
      } catch {
        return false;
      }
    },
    clear(id) {
      try {
        storage.removeItem(prefix + id);
      } catch {
        // Storage may be unavailable.
      }
    },
  };
}
