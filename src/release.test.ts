import { afterEach, describe, expect, it, vi } from 'vitest'

const store = new Map<string, string>()
vi.stubGlobal('localStorage', {
  getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k),
})
const { hasDevTools, setDevMode, setSeenAsEveryone, isSeenAsEveryone } = await import('./dev.ts')
const { isNewLook } = await import('./release.ts')

describe('new look and developer tools', () => {
  afterEach(() => store.clear())

  it('everyone has the new look, without the tools', () => {
    expect([isNewLook(), hasDevTools()]).toEqual([true, false])
  })

  it('developer mode has both', () => {
    setDevMode(true)
    expect([isNewLook(), hasDevTools()]).toEqual([true, true])
  })

  it('"as everyone" keeps the new look and puts the locks back', () => {
    setDevMode(true)
    setSeenAsEveryone(true)
    expect([isNewLook(), hasDevTools()]).toEqual([true, false])
  })

  it('"as everyone" means nothing outside developer mode', () => {
    setSeenAsEveryone(true)
    expect([isSeenAsEveryone(), hasDevTools()]).toEqual([false, false])
  })
})
