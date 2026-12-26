import { expect, test, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'fr' }
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved[key] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { DECKS } from '../deck.ts'
import { CATEGORIES, makeExercise } from '../exercises.ts'
import { phraseIpa } from '../ipa.ts'
import { portugueseFor } from '../portuguese.ts'
import { askItem, bossRound, NUMBER_STAGES } from '../trail.ts'
import { mainWords } from '../ways.ts'
import { numbersIpa } from './ipa.ts'
import { casualPrice, dateToWords, itIs, measureToWords, numberToFrench, priceToWords, timeToWords, UNITS } from './words.ts'
import { LESSONS } from '../../school/lessons.ts'
import { schoolIpa, schoolSpeech } from '../../school/ipa.ts'

function rngFrom(seed: number) {
  let s = seed
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648
    return s / 2147483648
  }
}

test('numbers are said as in French', () => {
  expect([0, 16, 17, 21, 22, 70, 71, 77, 80, 81, 91, 99, 100, 101, 200, 210, 1000, 1200, 80_000, 200_000, 201_000].map((v) => numberToFrench(v))).toEqual([
    'zéro', 'seize', 'dix-sept', 'vingt et un', 'vingt-deux', 'soixante-dix', 'soixante et onze', 'soixante-dix-sept', 'quatre-vingts', 'quatre-vingt-un',
    'quatre-vingt-onze', 'quatre-vingt-dix-neuf', 'cent', 'cent un', 'deux cents', 'deux cent dix', 'mille', 'mille deux cents', 'quatre-vingt mille', 'deux cent mille', 'deux cent un mille',
  ])
  expect(numberToFrench(1_000_000_000)).toBe('un milliard')
  expect(numberToFrench(7_800_000_000)).toBe('sept milliards huit cents millions')
  expect(numberToFrench(1_000_000_000_000)).toBe('un billion')
  expect(numberToFrench(21, true)).toBe('vingt et une')
})

test('times, dates, prices and measures', () => {
  expect(timeToWords(7, 45)).toEqual({ digital: 'sept heures quarante-cinq', traditional: 'huit heures moins le quart' })
  expect(timeToWords(12, 30)).toEqual({ digital: 'midi trente', traditional: 'midi et demi' })
  expect(timeToWords(11, 40).traditional).toBe('midi moins vingt')
  expect(timeToWords(12, 45).traditional).toBe('une heure moins le quart')
  expect(timeToWords(1, 21).digital).toBe('une heure vingt et une')
  expect(itIs('une heure et demie')).toBe('Il est une heure et demie.')
  expect([dateToWords(0, 1), dateToWords(2, 3)]).toEqual(['le premier janvier', 'le trois mars'])
  expect(priceToWords(2150)).toBe('vingt et un euros et cinquante centimes')
  expect(priceToWords(101, true)).toBe('un dollar et un cent')
  expect([priceToWords(100_000_000), priceToWords(100_000_000, true)]).toEqual(["un million d'euros", 'un million de dollars'])
  expect([casualPrice(1250), casualPrice(1250, true)]).toEqual(['douze euros cinquante', 'douze et cinquante'])
  expect(measureToWords(21, UNITS.find((u) => u.symbol === 't')!)).toBe('vingt et une tonnes')
})

test('the IPA of a number follows the word after it', () => {
  const ipa = (text: string) => numbersIpa(text, 'france')
  expect(['six', 'six mois', 'six heures', 'dix-huit', 'vingt', 'vingt-deux', 'vingt et un', 'quatre-vingt-deux', 'neuf heures', 'huit jours'].map(ipa)).toEqual([
    'sis', 'si mwa', 'siz‿œʁ', 'dizɥit', 'vɛ̃', 'vɛ̃tdø', 'vɛ̃t‿e œ̃', 'katʁəvɛ̃dø', 'nœv‿œʁ', 'ɥi ʒuʁ',
  ])
})

for (const quebec of [false, true]) {
  test(`every stage has 30 cards that work (${quebec ? 'Quebec' : 'France'})`, () => {
    for (const stage of NUMBER_STAGES) {
      const { id } = stage
      const deck = DECKS[id](quebec)
      expect(deck.length, id).toBe(30)
      for (const key of ['id', 'shown'] as const) expect(new Set(deck.map((i) => i[key])).size, `${id} ${key}`).toBe(30)
      if (id !== 'conversions') expect(new Set(deck.map((i) => mainWords(i.words))).size, id).toBe(30)
      for (const item of deck) {
        for (const mode of item.modes) {
          const ex = askItem(stage, item, deck, mode, rngFrom(7))
          if (ex.mode === 'choice') {
            expect(new Set(ex.options).size, `${id} ${item.id} ${mode}`).toBe(4)
            expect(ex.options).toContain(ex.answer)
          } else expect(ex.check?.(item.typed ?? item.shown), `${id} ${item.id}`).toBe(true)
        }
        if (id !== 'conversions') expect(phraseIpa(item.words, quebec ? 'UK' : 'US'), item.words).toBeTruthy()
        else expect(item.pt && item.words.endsWith('.'), item.id).toBeTruthy()
      }
      expect(bossRound(stage, quebec, rngFrom(3)).length).toBe(20)
    }
  })
}

test('the free practice asks in French', () => {
  for (const level of [1, 2, 3] as const) for (const { id: c } of CATEGORIES) {
    for (let seed = 1; seed < 60; seed++) {
      const ex = makeExercise(c, level, seed % 2 === 0, rngFrom(seed))
      expect(`${ex.words} ${ex.speech ?? ''} ${ex.instruction}`).not.toMatch(/(^|\s)(the|is|it's|or|inglês|and|y|es|son)(\s|$)/i)
      if (ex.mode === 'choice') expect(ex.options).toContain(ex.answer)
      else expect(ex.check?.(ex.answer) ?? true, `${c} ${ex.answer}`).toBe(true)
    }
  }
})

test('numbers with a space are thousands in the Portuguese translation', () => {
  expect(portugueseFor('1\u00a0200')).toBe('mil e duzentos')
})

test('the lessons of the CNH have 10 topics with a pronunciation for every card', () => {
  expect(LESSONS.length).toBe(10)
  for (const lesson of LESSONS) {
    expect(new Set(lesson.items.map((i) => i.en)).size, lesson.id).toBe(lesson.items.length)
    for (const item of lesson.items) for (const accent of ['US', 'UK'] as const) {
      expect(schoolIpa(item.en, accent), item.en).toBeTruthy()
      expect(schoolSpeech(item.en, accent)).toBeTruthy()
    }
  }
})
