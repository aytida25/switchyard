export const GRAPHICS_KEY = 'switchyard-graphics-v1';

export const GRAPHICS_OPTIONS = [
  ['displacement', 'Displacement map', 'Raised terrain detail', '3D'],
  ['clearcoat', 'Clearcoat', 'Glossy locomotive paint', '3D'],
  ['ao', 'Ambient occlusion', 'Contact shadows', 'High'],
  ['hdri', 'HDRI sky', 'HDR sky and environment lighting', '3D'],
  ['roughness', 'Roughness map', 'Uneven surface finish', '3D'],
  ['reflection', 'Planar reflection', 'Real reflections on bridge water', 'High'],
  ['particles', 'Particle system', 'Steam, sparks and debris', 'Both'],
  ['fog', 'Volumetric fog', 'Soft trackside mist', 'High'],
  ['blur', 'Motion blur', 'Subtle speed blur away from the centre', 'High'],
  ['grading', 'Color grading', 'Cinematic colour and contrast', '3D'],
];

export const DEFAULT_GRAPHICS = Object.freeze(
  Object.fromEntries(GRAPHICS_OPTIONS.map(([key]) => [key, key === 'particles'])),
);

export function normalizeGraphics(value) {
  return Object.fromEntries(
    Object.entries(DEFAULT_GRAPHICS).map(([key, fallback]) => [
      key,
      typeof value?.[key] === 'boolean' ? value[key] : fallback,
    ]),
  );
}

export function readGraphics(storage = globalThis.localStorage) {
  try {
    return normalizeGraphics(JSON.parse(storage.getItem(GRAPHICS_KEY)));
  } catch {
    return { ...DEFAULT_GRAPHICS };
  }
}

export function saveGraphics(value, storage = globalThis.localStorage) {
  const settings = normalizeGraphics(value);
  try {
    storage.setItem(GRAPHICS_KEY, JSON.stringify(settings));
  } catch {
    // The setting still takes effect for this session.
  }
  return settings;
}
