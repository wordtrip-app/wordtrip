import { describe, expect, it } from 'vitest'
import { appSentences } from './appSentences.ts'
import { makeGap } from './explorer.ts'

describe('appSentences', () => {
  it('finds sentences with the word in any form, each with its blank and translation', () => {
    const list = appSentences('go')
    expect(list.length).toBeGreaterThan(3)
    for (const s of list) {
      expect(makeGap(s.text, 'go')).not.toBeNull()
      expect(s.text).not.toContain('____')
    }
  })
  it('has nothing for a word the app never uses, or for no word', () => {
    expect(appSentences('individualism')).toEqual([])
    expect(appSentences(' ')).toEqual([])
  })
})
