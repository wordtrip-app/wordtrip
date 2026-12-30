import { describe, expect, it } from 'vitest'
import { decideSync, fingerprint, type SyncFacts } from './plan.ts'

const base: SyncFacts = { remote: 'same', localChanged: false, localEmpty: false, sameTrip: true }

describe('sync plan', () => {
  it('never sends a trip from the simulator', () => {
    const test = { ...base, localChanged: true, localTest: true }
    expect(decideSync({ ...test, remote: 'none' })).toBe('none')
    expect(decideSync(test)).toBe('download')
    expect(decideSync({ ...test, remote: 'changed' })).toBe('download')
    expect(decideSync({ ...test, remote: 'changed', sameTrip: false })).toBe('ask')
  })
  it('does nothing when nothing changed', () => {
    expect(decideSync(base)).toBe('none')
  })

  it('uploads local changes, downloads remote ones and joins both', () => {
    expect(decideSync({ ...base, localChanged: true })).toBe('upload')
    expect(decideSync({ ...base, remote: 'changed' })).toBe('download')
    expect(decideSync({ ...base, remote: 'changed', localChanged: true })).toBe('merge')
  })

  it('creates the Drive file on the first upload', () => {
    expect(decideSync({ ...base, remote: 'none', localChanged: true })).toBe('upload')
    expect(decideSync({ ...base, remote: 'none', localChanged: true, localEmpty: true })).toBe('none')
  })

  it('an empty app takes the trip from Drive and never replaces it', () => {
    expect(decideSync({ remote: 'changed', localChanged: true, localEmpty: true, sameTrip: false })).toBe('download')
    expect(decideSync({ ...base, localChanged: true, localEmpty: true })).toBe('download')
  })

  it('asks only when the Drive has another trip, even if just this device changed', () => {
    expect(decideSync({ ...base, remote: 'changed', localChanged: true, sameTrip: false })).toBe('ask')
    expect(decideSync({ ...base, localChanged: true, sameTrip: false })).toBe('ask')
  })

  it('fingerprints text', () => {
    expect(fingerprint('abc')).toBe(fingerprint('abc'))
    expect(fingerprint('abc')).not.toBe(fingerprint('abd'))
    expect(fingerprint('')).toBe('811c9dc5')
  })
})
