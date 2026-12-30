// This ID is a private device credential, never included in public leaderboard rows.
export const AVATARS = [
  { id: 'conductor', label: 'Conductor', symbol: '👨‍✈️', color: '#614b32' },
  { id: 'engineer', label: 'Engineer', symbol: '👩‍🔧', color: '#345761' },
  { id: 'steam', label: 'Steam', symbol: '🚂', color: '#623d38' },
  { id: 'express', label: 'Express', symbol: '🚄', color: '#35485e' },
  { id: 'fox', label: 'Fox', symbol: '🦊', color: '#694636' },
  { id: 'robot', label: 'Robot', symbol: '🤖', color: '#50506c' },
];
export const DEFAULT_AVATAR = AVATARS[0].id;
export const avatarFor = (id) => AVATARS.find((entry) => entry.id === id) ?? AVATARS[0];
const profileKey = 'switchyard-leaderboard-player';
export function readProfile(storage = globalThis.localStorage) {
  try {
    const profile = JSON.parse(storage.getItem(profileKey) ?? 'null');
    if (typeof profile?.playerId === 'string' && typeof profile.nickname === 'string')
      return { ...profile, avatar: avatarFor(profile.avatar).id };
  } catch {
    // Local play remains available.
  }
  return null;
}

export function makeProfile(nickname, avatar, current, uuid = () => crypto.randomUUID()) {
  const name = nickname.trim();
  const control = [...name].some((char) => char.charCodeAt(0) < 32 || char.charCodeAt(0) === 127);
  if (name.length < 2 || name.length > 20 || control)
    throw new Error('Use a name of 2–20 characters.');
  return { playerId: current?.playerId ?? uuid(), nickname: name, avatar: avatarFor(avatar).id };
}

export function storeProfile(profile, storage = globalThis.localStorage) {
  storage.setItem(profileKey, JSON.stringify(profile));
  return profile;
}

// Existing points and bonuses are retained: one point represents 0.1 scored km.
export const formatKm = (score) => (Math.max(0, Number(score) || 0) / 10).toFixed(1) + ' km';
