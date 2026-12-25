import { expect, test, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'es' }
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved[key] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { phaseCards, phases } from '../../content/index.ts'
import { checkDictation, dictationSentences, words } from '../dictation.ts'
import { FREE_MODES, STAGES, stageRound } from '../trail.ts'

test('keeps the accented letters and forgives a missing accent, unless it makes another word', () => {
  expect(words('¿Dónde está el niño?')).toEqual(['dónde', 'está', 'el', 'niño'])
  expect(checkDictation('la cancion es bonita', 'La canción es bonita.').words.map((w) => w.status)).toEqual(['ok', 'typo', 'ok', 'ok'])
  expect(checkDictation('ayer hablo con mi ano', 'Ayer habló con mi año.').words.map((w) => w.status)).toEqual(['ok', 'wrong', 'ok', 'ok', 'wrong'])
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
