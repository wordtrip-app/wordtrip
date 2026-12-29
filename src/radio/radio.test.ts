import { describe, expect, it } from 'vitest'
import { bestSuggestions, gapOf, parseSong, routeWords, songCount, songProblem, splitInterleaved, stationsOf, suggestions, tokenize, translationMismatch, verseKey } from './radio.ts'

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

  it('suggests one word per verse that the app does not teach, never the same word twice', () => {
    const inApp = new Set(['maybe', 'sun', 'eyes'])
    const facts = (w: string) => ({ lemma: w.toLowerCase(), inApp: inApp.has(w.toLowerCase()), knownPt: w.toLowerCase() === 'sleepy' })
    const verses = ['Maybe we can strike a deal with the sun', 'Leaving behind this sleepy town', 'Sleepy eyes too tired to see', 'We met Mary', 'Sleepy road']
      .map((en, i) => ({ n: i + 1, tokens: tokenize(en) }))
    const list = suggestions(verses, facts)
    // Verse 5 skips "sleepy" (already suggested in verse 3) and takes "road".
    expect(list.map((s) => s.lemma)).toEqual(['strike', 'leaving', 'sleepy', 'met', 'road'])
    expect(bestSuggestions(list, 2).map((s) => s.lemma)).toEqual(['strike', 'sleepy'])
  })

  it('marks first the words the app can translate', () => {
    const list = [
      { verse: 1, token: 0, lemma: 'a', knownPt: false },
      { verse: 2, token: 0, lemma: 'b', knownPt: true },
      { verse: 3, token: 0, lemma: 'c', knownPt: false },
    ]
    expect(bestSuggestions(list, 2).map((s) => s.lemma)).toEqual(['a', 'b'])
    expect(bestSuggestions(list, 1).map((s) => s.lemma)).toEqual(['b'])
  })

  it('picks route words once each for the review shortcut', () => {
    const verses = ['The road is long', 'Another road home'].map((en, i) => ({ n: i + 1, tokens: tokenize(en) }))
    const route = (w: string) => (['road', 'home', 'long'].includes(w.toLowerCase()) ? w.toLowerCase() : undefined)
    expect(routeWords(verses, route, 10).map((s) => s.lemma)).toEqual(['road', 'home'])
  })
})

describe('splitInterleaved', () => {
  it('splits lyrics pasted with the translation under each verse', () => {
    const text = '[Verse]\nWe drive all night\nDirigimos a noite toda\n\nLeaving this town\nDeixando esta cidade'
    expect(splitInterleaved(text)).toEqual({ lyrics: 'We drive all night\nLeaving this town', translation: 'Dirigimos a noite toda\nDeixando esta cidade' })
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

describe('songCount', () => {
  const picks = (ready: number, word: number) => [...Array(ready).fill('ready'), ...Array(word).fill('word')]

  it('counts what is lacking for the minimum, or for the verses marked', () => {
    expect(songCount(picks(6, 0))).toMatchObject({ marked: 6, ready: 6, goal: 10, lacking: 4 })
    expect(songCount(picks(6, 10))).toMatchObject({ marked: 16, ready: 6, goal: 16, lacking: 10 })
  })

  it('says what stops Confirmar', () => {
    expect(songProblem(songCount(picks(6, 0)))).toMatch(/^Faltam 4 cards para o mínimo de 10/)
    expect(songProblem(songCount(picks(6, 10)))).toBe('Você marcou 16 cards e falta configurar 10.')
    expect(songProblem(songCount(picks(8, 1)))).toMatch(/falta configurar 1\. Depois, falta 1 card para/)
    expect(songProblem(songCount(picks(33, 0)))).toBe('Você marcou 33 cards e o máximo é 30. Desmarque 3.')
    expect(songProblem(songCount(picks(10, 0)))).toBeNull()
    expect(songProblem(songCount(picks(30, 0)))).toBeNull()
  })
})
