import { describe, expect, it } from 'vitest'
import { allSenses, getSense, packs, phases } from '../../index.ts'
import type { Phase } from '../../types.ts'
import { EXPLANATIONS } from './index.ts'

describe('💬 Explicação of the English cards', () => {
  it('covers whole cities (words and everyday phrases), starting with the first', () => {
    const cards = (p: Phase) => [...p.senses, ...(p.phrases ?? [])]
    const started = phases.filter((p) => p.senses.some((s) => EXPLANATIONS[s.id]))
    expect(started[0].number).toBe(1)
    for (const p of started) for (const s of cards(p)) expect(EXPLANATIONS[s.id], s.id).toBeDefined()
  })

  it('covers whole shop packs', () => {
    for (const p of packs.filter((p) => p.senses.some((s) => EXPLANATIONS[s.id]))) {
      for (const s of p.senses) expect(EXPLANATIONS[s.id], s.id).toBeDefined()
    }
  })

  it('takes the place of the note', () => {
    for (const s of allSenses()) if (s.explanation) expect(s.note, s.id).toBeUndefined()
  })

  it.each(Object.entries(EXPLANATIONS))('%s', (id, { lead, blocks }) => {
    expect(getSense(id)!.explanation!.lead).toBe(lead)
    expect(lead.length).toBeLessThanOrEqual(170)
    expect(blocks.length).toBeLessThanOrEqual(1)
    for (const { title, text, rows } of blocks) {
      expect(title.length).toBeLessThanOrEqual(40)
      expect(rows.length).toBeGreaterThanOrEqual(2)
      expect(rows.length).toBeLessThanOrEqual(3)
      for (const [shown, pt, us, uk] of rows) {
        expect(shown).toContain('**')
        expect(pt).toBeTruthy()
        // Missing? Run scripts/build-explanation-ipa.mjs.
        expect(us && uk, `IPA of "${shown}"`).toBeTruthy()
      }
      for (const t of [text, ...rows.map(([shown]) => shown)]) expect(t.split('**').length % 2, t).toBe(1)
    }
    expect(lead.split('**').length % 2, lead).toBe(1)
  })
})
