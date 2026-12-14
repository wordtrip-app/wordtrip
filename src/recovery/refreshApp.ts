// Getting the app back when a screen breaks or the page stays blank (an old copy of the app stuck
// in the browser's cache). Only the app's own files are thrown away: the progress lives in
// IndexedDB and is never touched here. The downloaded dictionary stays too (it is 16 MB).

import { DICTIONARY_CACHE } from '../dictionary/dictionary.ts'

/** Caches that hold the learner's downloads, not the app's code: kept. */
const KEPT_CACHES = new Set([DICTIONARY_CACHE])

export interface RefreshDeps {
  serviceWorker?: Pick<ServiceWorkerContainer, 'getRegistrations'>
  caches?: Pick<CacheStorage, 'keys' | 'delete'>
  reload: () => void
}

/** Drops the service workers and cached app files, then reloads the page from the network. */
export async function refreshApp(deps: RefreshDeps = browserDeps()): Promise<void> {
  try {
    const registrations = (await deps.serviceWorker?.getRegistrations()) ?? []
    await Promise.all(registrations.map((r) => r.unregister()))
  } catch {
    // No service worker support (or blocked): the reload alone still helps.
  }
  try {
    const keys = ((await deps.caches?.keys()) ?? []).filter((k) => !KEPT_CACHES.has(k))
    await Promise.all(keys.map((k) => deps.caches!.delete(k)))
  } catch {
    // Same as above.
  }
  deps.reload()
}

function browserDeps(): RefreshDeps {
  return {
    serviceWorker: 'serviceWorker' in navigator ? navigator.serviceWorker : undefined,
    caches: typeof caches === 'undefined' ? undefined : caches,
    reload: () => window.location.reload(),
  }
}

/** One line for the learner to copy into a bug report. */
export function errorText(error: unknown): string {
  if (error instanceof Error) return `${error.name}: ${error.message}`
  return String(error)
}
