import { describe, expect, it } from 'vitest'
import { gapOf, parseSong, stationsOf, suggestWord, tokenize, translationMismatch, verseKey } from './radio.ts'

// An invented song, written for these tests.
const LYRICS = `[Verse 1]
We drive all night with the windows down
Leaving behind this sleepy town

[Chorus]
Hold on tight, we're getting somewhere
Hold on tight, we're getting somewhere!
Maybe we can strike a deal with the sun`

const TRANSLATION = `Dirigimos a noite toda de janelas abertas
Deixando para trás esta cidade sonolenta
Segure firme, estamos chegando a algum lugar
Segure firme, estamos chegando a algum lugar
Talvez a gente faça um trato com o sol`

describe('parseSong', () => {
  it('drops labels and empty lines, numbers the verses and merges repeated ones', () => {
    const verses = parseSong(LYRICS, TRANSLATION)
    expect(verses.map((v) => v.n)).toEqual([1, 2, 3, 4])
    expect(verses[2]).toMatchObject({ en: "Hold on tight, we're getting somewhere", times: 2, pt: 'Segure firme, estamos chegando a algum lugar' })
    expect(verses[3].pt).toBe('Talvez a gente faça um trato com o sol')
  })

  it('works without a translation', () => {
    expect(parseSong(LYRICS).every((v) => v.pt === undefined)).toBe(true)
  })

  it('ignores case and punctuation when comparing verses', () => {
    expect(verseKey('Hold on, TIGHT!')).toBe(verseKey('hold on tight'))
  })

  it('warns when the translation has a different number of lines', () => {
    expect(translationMismatch(LYRICS, TRANSLATION)).toBe(false)
    expect(translationMismatch(LYRICS, 'Só uma linha')).toBe(true)
    expect(translationMismatch(LYRICS, '')).toBe(false)
  })
})

describe('words of a verse', () => {
  const verse = 'Maybe we can strike a deal with the sun'
  const tokens = tokenize(verse)

  it('blanks a word or an expression as written', () => {
    expect(gapOf(verse, tokens, 3, 5)).toEqual({ text: 'Maybe we can ____ with the sun', answer: 'strike a deal' })
    expect(tokenize("we're getting").map((t) => t.text)).toEqual(["we're", 'getting'])
  })

  it('suggests the first word the app does not teach yet, skipping common words and names', () => {
    const inApp = new Set(['maybe', 'sun'])
    const facts = (w: string) => ({ lemma: w.toLowerCase() === 'xyz' ? undefined : w.toLowerCase(), inApp: inApp.has(w.toLowerCase()) })
    expect(tokens[suggestWord(tokens, facts)!].text).toBe('strike')
    expect(suggestWord(tokenize('Maybe the sun'), facts)).toBeUndefined()
    expect(suggestWord(tokenize('We met Mary'), facts)).toBe(1)
  })
})

describe('stationsOf', () => {
  it('groups by genre in the list order, then artist and title alphabetically', () => {
    const st = stationsOf([
      { id: 1, title: 'Zebra', artist: 'Bea', genre: 'rock' },
      { id: 2, title: 'Apple', artist: 'Bea', genre: 'rock' },
      { id: 3, title: 'Moon', artist: 'Al', genre: 'pop' },
      { id: 4, title: 'Lost', artist: 'Al', genre: 'unknown' },
    ])
    expect(st.map((s) => s.genre.id)).toEqual(['pop', 'rock', 'other'])
    expect(st[1].artists[0].songs.map((s) => s.title)).toEqual(['Apple', 'Zebra'])
  })
})
