import { expect, test, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'it' }
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved[key] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { phaseCards, phases } from '../../content/index.ts'
import { checkDictation, dictationSentences, words } from '../dictation.ts'
import { FREE_MODES, STAGES, stageRound } from '../trail.ts'

test('forgives a missing accent or a double letter, unless it makes another word', () => {
  const statuses = (typed: string, expected: string) => checkDictation(typed, expected).words.map((w) => w.status)
  expect(words("Dov'è l'amico di Anna?")).toEqual(["dov'è", "l'amico", 'di', 'anna'])
  expect(statuses('mio padre beve il caffe', 'Mio padre beve il caffè.')).toEqual(['ok', 'ok', 'ok', 'ok', 'typo'])
  expect(statuses('e tardi', 'È tardi.')).toEqual(['wrong', 'ok'])
})

test('every stage has enough sentences by its point of the trip', () => {
  for (const stage of STAGES) {
    const upTo = phases.findIndex((p) => p.id === stage.opens)
    expect(upTo, stage.id).toBeGreaterThanOrEqual(0)
    const pool = phases.slice(0, upTo + 1).flatMap((p) => phaseCards(p).flatMap(dictationSentences))
    expect(stageRound(stage, pool, 100).length, stage.id).toBeGreaterThanOrEqual(20)
  }
  for (const m of FREE_MODES) expect(STAGES.some((s) => s.id === m.afterStage)).toBe(true)
})
