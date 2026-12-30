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

export async function progressRequest(body) {
  if (!leaderboardConfigured) throw new Error('Online progress is not configured.');
  const response = await fetch(url + '/functions/v1/progress', {
    method: body ? 'POST' : 'GET',
    headers: { apikey: key, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15000),
  });
  const result = await response.json();
  if (!response.ok) {
    const error = new Error(result.error || 'Progress service unavailable.');
    error.status = response.status;
    throw error;
  }
  return result;
}

export async function getLeaderboard() {
  const result = await progressRequest();
  return result.scores;
}
