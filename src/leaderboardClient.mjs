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
const profileKey = 'switchyard-leaderboard-player';

export function readProfile() {
  try {
    const profile = JSON.parse(localStorage.getItem(profileKey) ?? 'null');
    if (typeof profile?.playerId === 'string' && typeof profile.nickname === 'string')
      return profile;
  } catch {
    // Local play remains available.
  }
  return null;
}

export function saveProfile(nickname) {
  const name = nickname.trim();
  const control = [...name].some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127);
  if (name.length < 2 || name.length > 20 || control)
    throw new Error('Use a nickname of 2–20 characters.');
  const profile = { playerId: readProfile()?.playerId ?? crypto.randomUUID(), nickname: name };
  localStorage.setItem(profileKey, JSON.stringify(profile));
  return profile;
}

export function removeProfile() {
  localStorage.removeItem(profileKey);
}

async function callLeaderboard(method, body) {
  if (!leaderboardConfigured) throw new Error('Online leaderboard is not configured yet.');
  const response = await fetch(url + '/functions/v1/leaderboard', {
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
  const result = await callLeaderboard('GET');
  return result.scores;
}

export async function submitScore(profile, proof) {
  if (!profile || !proof) throw new Error('No verified run to submit.');
  return callLeaderboard('POST', { ...profile, proof });
}
