import { expect, test, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'it' }
  vi.stubGlobal('localStorage', { getItem: (key: string) => saved[key] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { allStageSoundIds, STAGES } from '../camping.ts'
import { MINIMAL_PAIRS, pairIpa, soundById, SOUNDS } from '../sounds.ts'
import { CONFUSABLE, makeBossTest, makeQuestion, QUESTION_KINDS, symbolOf, transcriptionOf } from '../training.ts'

test('every sound is in one stage and its symbol is in its examples', () => {
  expect([...allStageSoundIds()].sort()).toEqual(SOUNDS.map((s) => s.id).sort())
  expect(new Set(SOUNDS.map((s) => s.id)).size).toBe(SOUNDS.length)
  for (const s of SOUNDS) for (const accent of ['US', 'UK'] as const) for (const e of s.examples) {
    expect(transcriptionOf(e, accent).replace('ˈ', ''), `${s.id} ${e.word}`).toContain(symbolOf(s, accent))
  }
  for (const s of SOUNDS) for (const id of CONFUSABLE[s.id]) expect(soundById(id), id).toBeDefined()
  // Cards come in random order, so "the previous one" means nothing to the learner.
  for (const s of SOUNDS) expect(`${s.pt} ${s.tip ?? ''}`).not.toMatch(/anterior|\bo de cima|\bacima|seguinte|pr[óo]ximo|como o outro|o mesmo som/i)
})

test('minimal pairs sound different in both accents and have the sounds they teach', () => {
  for (const p of MINIMAL_PAIRS) for (const accent of ['US', 'UK'] as const) {
    expect(pairIpa(p.a, accent)).not.toBe(pairIpa(p.b, accent))
    // The stress mark can split a long consonant: kapˈpɛllo.
    const said = (word: string) => pairIpa(word, accent)?.replace('ˈ', '')
    expect(said(p.a), p.a).toContain(symbolOf(soundById(p.sounds[0])!, accent))
    expect(said(p.b), p.b).toContain(symbolOf(soundById(p.sounds[1])!, accent))
  }
})

test('every question has its answer among different options', () => {
  for (const accent of ['US', 'UK'] as const) for (const sound of SOUNDS) for (const kind of QUESTION_KINDS) for (let i = 0; i < 20; i++) {
    const q = makeQuestion(sound, accent, kind)
    expect(q.options, sound.id).toContain(q.answer)
    expect(new Set(q.options).size).toBe(q.options.length)
    expect(q.options.length, `${sound.id} ${kind}`).toBe(q.kind === 'pair' ? 2 : 3)
  }
  for (const stage of STAGES) expect(makeBossTest(stage.soundIds, Math.max(10, stage.soundIds.length * 2), 'US')).toHaveLength(Math.max(10, stage.soundIds.length * 2))
})
