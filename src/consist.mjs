// The first locomotive and wagon retain the existing ranked collision envelope.
// Extra coaches are presentation-only and follow the historical locked route.
export const COACH_COUNT = 4;
export const CAR_SPACING = 3.3;
export const CONSIST_OFFSETS = Object.freeze(
  Array.from({ length: COACH_COUNT + 1 }, (_, i) => i * CAR_SPACING),
);
