// How far and for how long a carousel keeps spinning after the finger lets go: a gentle push moves
// a card or so, a fast one spins through many (like a wheel of fortune).

/** Finger speed (px per ms) below which letting go just settles on the nearest card. */
const STILL = 0.15
const MAX_SPEED = 4

/** The distance (px, with its direction) and time (ms) of a flick at this speed. */
export function flickOf(speed: number): { distance: number; ms: number } {
  const v = Math.min(MAX_SPEED, Math.abs(speed))
  if (v < STILL) return { distance: 0, ms: SETTLE_MS }
  const distance = v * 250 * (1 + v)
  return { distance: Math.sign(speed) * distance, ms: spinTime(distance, v) }
}

export const SETTLE_MS = 220

/** With a cubic ease-out, this is the time that keeps the finger's speed at the moment it lets go. */
const spinTime = (distance: number, speed: number) => Math.min(3200, Math.max(SETTLE_MS, (3 * distance) / speed))

/** The card where a spin ends: the nearest one to where the flick would stop, inside the row. */
export const landingCard = (left: number, distance: number, cardWidth: number, count: number): number =>
  Math.min(count - 1, Math.max(0, Math.round((left + distance) / cardWidth)))

export const easeOut = (t: number): number => 1 - (1 - t) ** 3
