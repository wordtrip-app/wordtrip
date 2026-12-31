import { isDevMode, useDevMode } from './dev.ts'

/**
 * Whether everyone sees the look released with English on 31/12/2026: the illustrated map and its
 * pictures, the drawn travelers and the British trip. One switch, so it can be taken back. Spanish,
 * French and Italian don't depend on it: only developer mode opens them (language.ts).
 */
const RELEASED = true

export const isNewLook = (): boolean => RELEASED || isDevMode()

export function useNewLook(): boolean {
  const dev = useDevMode()
  return RELEASED || dev
}
