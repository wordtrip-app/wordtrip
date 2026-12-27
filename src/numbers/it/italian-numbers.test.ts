import { expect, test, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'it' }
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved[key] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { DECKS } from '../deck.ts'
import { CATEGORIES, makeExercise } from '../exercises.ts'
import { phraseIpa } from '../ipa.ts'
import { portugueseFor } from '../portuguese.ts'
import { askItem, bossRound, NUMBER_STAGES } from '../trail.ts'
import { mainWords } from '../ways.ts'
import { numbersIpa } from './ipa.ts'
import { casualPrice, countToItalian, dateToWords, itIs, measureToWords, numberToItalian, priceToWords, timeToWords, UNITS } from './words.ts'
import { LESSONS } from '../../school/lessons.ts'
import { schoolIpa, schoolSpeech } from '../../school/ipa.ts'

function rngFrom(seed: number) {
  let s = seed
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648
    return s / 2147483648
  }
}

test('numbers are said as in Italian', () => {
  expect([0, 16, 17, 21, 23, 28, 67, 76, 81, 88, 100, 101, 103, 108, 180, 200, 1000, 1200, 2000, 21_000, 80_000, 201_000].map((v) => numberToItalian(v))).toEqual([
    'zero', 'sedici', 'diciassette', 'ventuno', 'ventitré', 'ventotto', 'sessantasette', 'settantasei', 'ottantuno', 'ottantotto', 'cento', 'centouno', 'centotré', 'centotto', 'centottanta',
    'duecento', 'mille', 'milleduecento', 'duemila', 'ventunomila', 'ottantamila', 'duecentounomila',
  ])
  expect(numberToItalian(1_000_000_000)).toBe('un miliardo')
  expect(numberToItalian(7_800_000_000)).toBe('sette miliardi e ottocento milioni')
  expect(numberToItalian(1_000_000_000_000)).toBe('un bilione')
  expect([countToItalian(21), countToItalian(1), countToItalian(1, true)]).toEqual(['ventun', 'un', 'una'])
})

test('times, dates, prices and measures', () => {
  expect(timeToWords(7, 45)).toEqual({ digital: 'le sette e quarantacinque', traditional: 'le otto meno un quarto' })
  expect(timeToWords(12, 30)).toEqual({ digital: 'le dodici e trenta', traditional: 'mezzogiorno e mezzo' })
  expect(timeToWords(11, 40).traditional).toBe('mezzogiorno meno venti')
  expect(timeToWords(12, 45).traditional).toBe("l'una meno un quarto")
  expect(timeToWords(1, 30).traditional).toBe("l'una e mezza")
  expect(['le sette', "l'una", 'mezzogiorno'].map(itIs)).toEqual(['Sono le sette.', "È l'una.", 'È mezzogiorno.'])
  expect([dateToWords(0, 1), dateToWords(2, 3), dateToWords(2, 8), dateToWords(10, 11)]).toEqual(['il primo gennaio', 'il tre marzo', "l'otto marzo", "l'undici novembre"])
  expect(priceToWords(2150)).toBe('ventun euro e cinquanta centesimi')
  expect(priceToWords(101)).toBe('un euro e un centesimo')
  expect(priceToWords(100_000_000)).toBe('un milione di euro')
  expect(casualPrice(1250)).toBe('dodici euro e cinquanta')
  expect(measureToWords(1, UNITS.find((u) => u.symbol === 't')!)).toBe('una tonnellata')
  expect(measureToWords(21, UNITS.find((u) => u.symbol === 'km')!)).toBe('ventun chilometri')
})

test('a long number keeps the stress of its last piece', () => {
  expect(['ventuno', 'ventotto', 'ventisette', 'ventitré', 'centottanta', 'duemila', 'duecentosettantasei', 'sette', "l'undici", 'ventun euro'].map(numbersIpa)).toEqual([
    'venˈtuno', 'venˈtɔtto', 'ventiˈsɛtte', 'ventiˈtre', 'tʃentotˈtanta', 'dueˈmila', 'duetʃentosettantaˈsɛi', 'ˈsɛtte', 'ˈlunditʃi', 'venˈtun ˈɛuro',
  ])
})

for (const uk of [false, true]) {
  test(`every stage has 30 cards that work (${uk ? 'UK' : 'US'})`, () => {
    for (const stage of NUMBER_STAGES) {
      const { id } = stage
      const deck = DECKS[id](uk)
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
        if (id !== 'conversions') expect(phraseIpa(item.words, uk ? 'UK' : 'US'), item.words).toBeTruthy()
        else expect(item.pt && item.words.endsWith('.'), item.id).toBeTruthy()
      }
      expect(bossRound(stage, uk, rngFrom(3)).length).toBe(20)
    }
  })
}

test('the free practice asks in Italian', () => {
  for (const level of [1, 2, 3] as const) for (const { id: c } of CATEGORIES) {
    for (let seed = 1; seed < 60; seed++) {
      const ex = makeExercise(c, level, seed % 2 === 0, rngFrom(seed))
      expect(`${ex.words} ${ex.speech ?? ''} ${ex.instruction}`).not.toMatch(/(^|\s)(the|is|it's|or|inglês|and|y|es|est|sont)(\s|$)/i)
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
