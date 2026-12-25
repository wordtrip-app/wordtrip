import { expect, test, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'es' }
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved[key] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { DECKS } from '../deck.ts'
import { CATEGORIES, makeExercise } from '../exercises.ts'
import { phraseIpa } from '../ipa.ts'
import { portugueseFor } from '../portuguese.ts'
import { askItem, bossRound, NUMBER_STAGES } from '../trail.ts'
import { mainWords } from '../ways.ts'
import { casualPrice, dateToWords, itIs, measureToWords, numberToSpanish, priceToWords, timeToWords, UNITS } from './words.ts'
import { LESSONS } from '../../school/lessons.ts'
import { schoolIpa, schoolSpeech } from '../../school/ipa.ts'

function rngFrom(seed: number) {
  let s = seed
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648
    return s / 2147483648
  }
}

test('numbers are said as in Spanish', () => {
  expect([0, 16, 21, 22, 31, 100, 101, 555, 1000, 1200, 21_000, 101_000].map((v) => numberToSpanish(v))).toEqual([
    'cero', 'dieciséis', 'veintiuno', 'veintidós', 'treinta y uno', 'cien', 'ciento uno', 'quinientos cincuenta y cinco', 'mil', 'mil doscientos',
    'veintiún mil', 'ciento un mil',
  ])
  expect(numberToSpanish(1_000_000_000)).toBe('mil millones')
  expect(numberToSpanish(7_800_000_000)).toBe('siete mil ochocientos millones')
  expect(numberToSpanish(1_000_000_000_000)).toBe('un billón')
  expect(numberToSpanish(21, 'masculine')).toBe('veintiún')
  expect(numberToSpanish(1501, 'feminine')).toBe('mil quinientas una')
})

test('times, dates, prices and measures follow the accent', () => {
  expect(timeToWords(7, 45)).toEqual({ digital: 'las siete cuarenta y cinco', traditional: 'un cuarto para las ocho' })
  expect(timeToWords(12, 40, true).traditional).toBe('la una menos veinte')
  expect(itIs('la una y media')).toBe('Es la una y media.')
  expect(itIs('las dos')).toBe('Son las dos.')
  expect([dateToWords(0, 1), dateToWords(0, 1, true)]).toEqual(['el primero de enero', 'el uno de enero'])
  expect(priceToWords(2150)).toBe('veintiún pesos con cincuenta centavos')
  expect(priceToWords(101, true)).toBe('un euro con un céntimo')
  expect(priceToWords(100_000_000)).toBe('un millón de pesos')
  expect(casualPrice(1250)).toBe('doce con cincuenta')
  expect(measureToWords(200, UNITS.find((u) => u.symbol === 'lb')!)).toBe('doscientas libras')
})

for (const spain of [false, true]) {
  test(`every stage has 30 cards that work (${spain ? 'Spain' : 'Latin America'})`, () => {
    for (const stage of NUMBER_STAGES) {
      const { id } = stage
      const deck = DECKS[id](spain)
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
        if (id !== 'conversions') expect(phraseIpa(item.words, spain ? 'UK' : 'US'), item.words).toBeTruthy()
        else expect(item.pt && item.words.endsWith('.'), item.id).toBeTruthy()
      }
      expect(bossRound(stage, spain, rngFrom(3)).length).toBe(20)
    }
  })
}

test('the free practice asks in Spanish', () => {
  for (const level of [1, 2, 3] as const) for (const { id: c } of CATEGORIES) {
    for (let seed = 1; seed < 60; seed++) {
      const ex = makeExercise(c, level, seed % 2 === 0, rngFrom(seed))
      expect(`${ex.words} ${ex.speech ?? ''} ${ex.instruction}`).not.toMatch(/(^|\s)(the|is|it's|or|inglês|and)(\s|$)/i)
      if (ex.mode === 'choice') expect(ex.options).toContain(ex.answer)
      else expect(ex.check?.(ex.answer) ?? true, `${c} ${ex.answer}`).toBe(true)
    }
  }
})

test('numbers with a point are thousands in the Portuguese translation', () => {
  expect(portugueseFor('1.200')).toBe('mil e duzentos')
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
