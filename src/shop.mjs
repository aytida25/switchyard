export const FLEET = [
  { id: 'golden', name: 'Golden Rail', price: 0, color: '#f4bd45', description: 'Classic diesel' },
  {
    id: 'bramble',
    name: 'Bramble',
    price: 15,
    color: '#36b9ae',
    description: 'Playful steam engine',
  },
  {
    id: 'ironhaul',
    name: 'Ironhaul',
    price: 30,
    color: '#bc575e',
    description: 'Heavy freight diesel',
  },
  {
    id: 'silverline',
    name: 'Silverline',
    price: 50,
    color: '#d7eced',
    description: 'Modern passenger train',
  },
  {
    id: 'ember',
    name: 'Ember',
    price: 80,
    color: '#c38350',
    description: 'Vintage steam locomotive',
  },
  {
    id: 'express',
    name: 'Blue Horizon',
    price: 120,
    color: '#67aef5',
    description: 'Streamlined express',
  },
];

const KEY = 'switchyard-garage-v1';
const points = (n) => (Number.isSafeInteger(n) && n >= 0 ? n : 0);
export const trainFor = (id) => FLEET.find((train) => train.id === id) ?? FLEET[0];
export const formatDistance = (meters) => (points(meters) / 1000).toFixed(2) + ' km';
export const formatPoints = (score) => points(score).toLocaleString('en-US') + ' pts';
export function readGarage(storage = globalThis.localStorage) {
  try {
    const saved = JSON.parse(storage.getItem(KEY) ?? 'null') ?? {};
    const owned = FLEET.filter(
      (train) =>
        train.price === 0 || (Array.isArray(saved.owned) && saved.owned.includes(train.id)),
    ).map((train) => train.id);
    return {
      balance: points(saved.balance),
      owned,
      selected: owned.includes(saved.selected) ? saved.selected : 'golden',
    };
  } catch {
    return { balance: 0, owned: ['golden'], selected: 'golden' };
  }
}
export function saveGarage(garage, storage = globalThis.localStorage) {
  try {
    storage.setItem(KEY, JSON.stringify(garage));
  } catch {
    // Storage-disabled browsers can still play and shop during this session.
  }
  return garage;
}
export function earnPoints(garage, score, invincible) {
  if (invincible || !points(score)) return garage;
  return { ...garage, balance: Math.min(Number.MAX_SAFE_INTEGER, garage.balance + score) };
}
export function chooseTrain(garage, id) {
  const train = FLEET.find((item) => item.id === id);
  if (!train) return { garage, message: 'Unknown train.' };
  if (garage.owned.includes(id))
    return { garage: { ...garage, selected: id }, message: train.name + ' equipped.' };
  if (garage.balance < train.price) return { garage, message: 'Not enough points.' };
  return {
    garage: { balance: garage.balance - train.price, selected: id, owned: [...garage.owned, id] },
    message: train.name + ' unlocked and equipped.',
  };
}
