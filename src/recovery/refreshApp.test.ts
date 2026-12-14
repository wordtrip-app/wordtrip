import { describe, expect, it, vi } from 'vitest'
import { DICTIONARY_CACHE } from '../dictionary/dictionary.ts'
import indexHtml from '../../index.html?raw'
import { errorText, refreshApp } from './refreshApp.ts'

describe('refreshApp', () => {
  it('unregisters the service workers, clears the app caches (not the dictionary) and reloads', async () => {
    const unregister = vi.fn(async () => true)
    const deleted: string[] = []
    const reload = vi.fn()
    await refreshApp({
      serviceWorker: { getRegistrations: async () => [{ unregister }, { unregister }] as unknown as ServiceWorkerRegistration[] },
      caches: { keys: async () => ['workbox-precache', DICTIONARY_CACHE, 'other'], delete: async (k: string) => { deleted.push(k); return true } },
      reload,
    })
    expect(unregister).toHaveBeenCalledTimes(2)
    expect(deleted).toEqual(['workbox-precache', 'other'])
    expect(reload).toHaveBeenCalledOnce()
  })

  it('still reloads when the browser has no service worker or cache support, or they fail', async () => {
    const reload = vi.fn()
    await refreshApp({ reload })
    await refreshApp({ serviceWorker: { getRegistrations: async () => { throw new Error('blocked') } }, reload })
    expect(reload).toHaveBeenCalledTimes(2)
  })
})

describe('errorText', () => {
  it('names the error and its message', () => {
    expect(errorText(new TypeError('x is undefined'))).toBe('TypeError: x is undefined')
    expect(errorText('boom')).toBe('boom')
  })
})

describe('index.html fallback', () => {
  it('keeps the same dictionary cache as the app', () => {
    expect(indexHtml).toContain(`k !== '${DICTIONARY_CACHE}'`)
  })
})
