import { isDevMode, useDevMode } from './dev.ts'

/**
 * Whether everyone sees what was prepared in developer mode: the illustrated map and its pictures,
 * the drawn travelers, the new packs and the British trip. The release is this one switch. Spanish,
 * French and Italian don't depend on it: only developer mode opens them (language.ts).
 */
const RELEASED = false

export const isNewLook = (): boolean => RELEASED || isDevMode()

export function useNewLook(): boolean {
  const dev = useDevMode()
  return RELEASED || dev
}
