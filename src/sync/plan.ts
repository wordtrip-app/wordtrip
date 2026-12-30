// Sync with the learner's own Google Drive: what to do, decided from what changed since the last
// sync on this device. Pure functions here; joining is in merge.ts, the Drive calls in drive.ts and
// the flow in sync.ts.

/** 'ask' = the Drive has a trip of another setup: two different trips are never joined. */
export type SyncAction = 'none' | 'upload' | 'download' | 'merge' | 'ask'

export interface SyncFacts {
  /** The Drive's trip since the last sync on this device ('changed' also when it was never synced here). */
  remote: 'none' | 'same' | 'changed'
  localChanged: boolean
  /** Nothing studied or written yet (a fresh install). */
  localEmpty: boolean
  /** The trip here has bosses made up by the 🧪 simulator: it never goes to the Drive. */
  localTest?: boolean
  /** Both trips come from the same setup (first screen). */
  sameTrip: boolean
}

export function decideSync(f: SyncFacts): SyncAction {
  if (f.remote === 'none') return f.localEmpty || f.localTest ? 'none' : 'upload'
  // An app with nothing in it takes the trip from Drive, and never replaces it.
  if (f.localEmpty) return 'download'
  if (!f.sameTrip) return 'ask'
  if (f.localTest) return 'download'
  if (f.remote === 'changed') return f.localChanged ? 'merge' : 'download'
  return f.localChanged ? 'upload' : 'none'
}

/** FNV-1a 32-bit: a cheap fingerprint to tell whether the data changed. */
export function fingerprint(text: string): string {
  let hash = 0x811c9dc5
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(8, '0')
}
