import { hasPassed, passMark } from './score.ts'
import { createEmptyCard, State } from 'ts-fsrs'
import { describe, expect, it } from 'vitest'
import { phases } from '../content/index.ts'
import { citiesA1 as cities } from '../content/en/journey.ts'
import type { BossAttempt, StudyCard } from '../db/db.ts'
import { bossPool, makeBossQuestions, nextTryAt, pickBossTalk, ROUND_ONE_QUESTIONS, roundOneWords, senseOfLine, talkSenseIds, upgradesEarned } from './boss.ts'
import { customsId } from './customs.ts'
import { unlockedPhaseIds } from './progress.ts'

const now = new Date('2026-11-28T12:00:00Z')
const card = (senseId: string): StudyCard => ({
  id: `${senseId}#meaning`, senseId, kind: 'meaning', mode: 'choice', choiceStreak: 0, typingFailStreak: 0,
  source: 'route', fsrs: { ...createEmptyCard(now), state: State.Review, scheduled_days: 3 }, createdAt: now,
})
const attempt = (phaseId: string, passed: boolean, at = now): BossAttempt => ({ phaseId, at, correct: passed ? 18 : 10, total: 20, passed })

describe('boss rules', () => {
  it('needs 70% to win', () => {
    expect(passMark(20)).toBe(14)
    expect(hasPassed(14, 20)).toBe(true)
    expect(hasPassed(13, 20)).toBe(false)
    expect(passMark(50)).toBe(35)
    expect(passMark(10)).toBe(7)
    expect(passMark(8)).toBe(6)
  })
  it('asks only words of the city already studied, the last city of the leg too', () => {
    const cards = [phases[0].senses[0], phases[0].senses[1], phases[3].senses[0], phases[11].senses[0]].map((s) => card(s.id))
    expect(bossPool(cities[0], phases, cards).map((s) => s.id)).toEqual([phases[0].senses[0].id, phases[0].senses[1].id])
    expect(bossPool(cities[11], phases, cards).map((s) => s.id)).toEqual([phases[11].senses[0].id])
  })
  it('makes different words, each with a sentence that has a blank', () => {
    const qs = makeBossQuestions(phases[0].senses, 20, () => 0.42)
    expect(qs).toHaveLength(20)
    expect(new Set(qs.map((q) => q.sense.id)).size).toBe(20)
    for (const q of qs) expect(q.sentence).toContain('____')
  })
  it('allows a second try right away, then waits 24 h, and closes once beaten', () => {
    expect(nextTryAt('en:a1:01', [], now)).toEqual(now)
    const lost = new Date(now.getTime() - 3600_000)
    expect(nextTryAt('en:a1:01', [attempt('en:a1:01', false, lost)], now)).toEqual(now)
    const twice = [attempt('en:a1:01', false, new Date(lost.getTime() - 600_000)), attempt('en:a1:01', false, lost)]
    expect(nextTryAt('en:a1:01', twice, now)).toEqual(new Date(lost.getTime() + 24 * 3600_000))
    expect(nextTryAt('en:a1:01', [...twice, attempt('en:a1:01', false, now)], now)).toEqual(now)
    expect(nextTryAt('en:a1:01', [attempt('en:a1:01', false, new Date('2026-11-20'))], now)).toEqual(now)
    expect(nextTryAt('en:a1:01', [attempt('en:a1:01', true)], now)).toBeNull()
  })
  it('gives a motorhome upgrade per customs passed', () => {
    expect(upgradesEarned([cities], [attempt('en:a1:01', true)])).toHaveLength(0)
    expect(upgradesEarned([cities], [attempt('en:a1:12', true)])).toHaveLength(0)
    expect(upgradesEarned([cities], [attempt('en:a1:12', true), attempt(customsId('A1'), true)])).toHaveLength(1)
  })
})

describe('unlockedPhaseIds', () => {
  it('opens cities up to the first boss without a medal', () => {
    expect([...unlockedPhaseIds(cities, [])]).toEqual(['en:a1:01'])
    expect([...unlockedPhaseIds(cities, [attempt('en:a1:01', true), { ...attempt('en:a1:02', false), correct: 5 }])]).toEqual(['en:a1:01', 'en:a1:02'])
    // 10 of 20 is a 🥈: the trip goes on.
    expect([...unlockedPhaseIds(cities, [attempt('en:a1:01', true), attempt('en:a1:02', false)])]).toEqual(['en:a1:01', 'en:a1:02', 'en:a1:03'])
  })
})

describe('conversation boss', () => {
  it('finds the city words behind the missed lines', async () => {
    const { sensesForMissedLines } = await import('./boss.ts')
    const { phases } = await import('../content/index.ts')
    const costaRica = phases.find((p) => p.id === 'en:b1:01')!
    const missed = costaRica.bossTalks![0].turns.filter((t) => t.answer === 'lava' || t.answer === 'preserves' || (t.speaker === 'you' && !t.answer))
    expect(sensesForMissedLines(costaRica, missed).map((s) => s.lemma).sort()).toEqual(['lava', 'preserve'])
  })
})

describe('words with the same written form', () => {
  const [base] = phases[0].senses
  const word = (id: string, lemma: string, answer: string, ...texts: string[]) =>
    ({ ...base, id, lemma, examples: texts.map((text) => ({ text, answer, pt: '' })) })
  const city = {
    ...phases[0],
    senses: [word('verb', 'influenzare', 'influenza', 'La musica ____ i giovani.'), word('noun', 'influenza', 'influenza', "Si vede l'____ italiana.")],
    phrases: [word('phrase', 'Under the influence', 'influenza', "Sotto l'____ della luna.")],
  }
  const line = (text: string, answer = 'influenza') => senseOfLine(city, { speaker: 'you', text, pt: '', answer })?.id

  it('takes the word whose sentence the line repeats', () => {
    expect(line("Tre? Qui l'____ italiana si vede.")).toBe('noun')
    expect(line('Il clima ____ i giovani!')).toBe('verb')
    expect(line("Siamo sotto l'____ della luna.")).toBe('phrase')
  })
  it('takes the first one when nothing tells them apart, and none for another word', () => {
    expect(line('____?')).toBe('verb')
    expect(line('____?', 'gelato')).toBeUndefined()
  })
})

describe('conversation boss variants', () => {
  const costaRica = phases.find((p) => p.id === 'en:b1:01')!
  const attempt = (n: number, more: object) => ({ phaseId: costaRica.id, at: new Date(2026, 11, n), correct: 0, total: 22, passed: false, ...more })

  it('plays every conversation before repeating one, and never the same twice in a row', () => {
    expect(new Set([0, 0.4, 0.99].map((r) => pickBossTalk(costaRica, [], () => r))).size).toBe(3)
    for (const r of [0, 0.5, 0.99]) {
      expect(pickBossTalk(costaRica, [attempt(1, { talk: 0 })], () => r)).not.toBe(0)
      expect(pickBossTalk(costaRica, [attempt(2, { talk: 2 }), attempt(1, { talk: 0 })], () => r)).toBe(1)
      expect(pickBossTalk(costaRica, [attempt(1, { talk: 0 }), attempt(2, { talk: 2 }), attempt(3, { talk: 1 })], () => r)).not.toBe(1)
    }
  })

  it('asks in round 1 words out of the conversation, the ones not asked yet first', () => {
    const inTalk = talkSenseIds(costaRica, costaRica.bossTalks![0])
    expect(inTalk.length).toBeGreaterThan(3)
    const first = roundOneWords(costaRica.senses, inTalk, costaRica.id, []).map((s) => s.id)
    expect(first).toHaveLength(ROUND_ONE_QUESTIONS)
    expect(first.filter((id) => inTalk.includes(id))).toEqual([])
    const second = roundOneWords(costaRica.senses, inTalk, costaRica.id, [attempt(1, { senseIds: first })]).map((s) => s.id)
    expect(second.filter((id) => first.includes(id) || inTalk.includes(id))).toEqual([])
    // Few words studied: the ones in the conversation fill the round.
    const few = costaRica.senses.filter((s) => inTalk.includes(s.id)).slice(0, 3)
    expect(roundOneWords(few, inTalk, costaRica.id, [])).toHaveLength(3)
  })

  it('turns blanks of words not studied yet into choices', async () => {
    const { choiceForUnstudied } = await import('./boss.ts')
    const talk = costaRica.bossTalks![0]
    const lava = costaRica.senses.find((s) => s.lemma === 'lava')!
    const none = choiceForUnstudied(costaRica, talk, new Set())
    const known = choiceForUnstudied(costaRica, talk, new Set([lava.id]))
    expect(none.turns.find((t) => t.answer === 'lava')?.choiceOnly).toBe(true)
    expect(known.turns.find((t) => t.answer === 'lava')?.choiceOnly).toBeFalsy()
  })
})
