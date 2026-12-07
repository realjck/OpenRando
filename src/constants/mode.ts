export type Mode = 'walk' | 'car';

// Travel mode multiplier: driving covers 10x the pedestrian radius
export const MODE_MULTIPLIER: Record<Mode, number> = { walk: 1, car: 10 };
