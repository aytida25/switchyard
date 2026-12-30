// GitHub Pages serves a public client: only the publishable key is embedded.
// Other deployments can still supply their own project through Vite variables.
const hosted = typeof location !== 'undefined' && location.origin === 'https://aytida25.github.io';
const defaults = {
  url: 'https://qwxmmpbaxycbvipbpdmc.supabase.co',
  key: 'sb_publishable_jwHGYIBuNmLFSX9asLVjdA_nu-iTxrF',
};
const rawUrl = import.meta.env?.VITE_SUPABASE_URL || (hosted ? defaults.url : '');
const url = rawUrl.replace(/\/+$/, '');
const key = import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY || (hosted ? defaults.key : '');
export const leaderboardConfigured = url.startsWith('https://') && Boolean(key);
export { readProfile } from './profile.mjs';

let profileSyncQueue = Promise.resolve();
export function syncProfile(profile) {
  if (!leaderboardConfigured) return Promise.resolve();
  const request = profileSyncQueue.then(() =>
    callLeaderboard('PATCH', {
      playerId: profile.playerId,
      nickname: profile.nickname,
      avatar: profile.avatar,
    }),
  );
  profileSyncQueue = request.catch(() => {});
  return request;
}

async function callLeaderboard(method, body, query = '') {
  if (!leaderboardConfigured) throw new Error('Online leaderboard is not configured yet.');
  const response = await fetch(url + '/functions/v1/leaderboard' + query, {
    method,
    headers: { apikey: key, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Leaderboard unavailable.');
  return result;
}

export async function getLeaderboard() {
  const result = await callLeaderboard('GET', undefined, '?metric=distance');
  return result.scores;
}

export async function submitScore(profile, proof) {
  if (!profile || !proof) throw new Error('No verified run to submit.');
  return callLeaderboard('POST', { ...profile, proof });
}
