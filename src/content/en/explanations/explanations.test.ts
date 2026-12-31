import { describe, expect, it } from 'vitest'
import { allSenses, getPackOfSense, getSense, packs } from '../../index.ts'
import { EXPLANATIONS } from './index.ts'

describe('💬 Explicação of the English cards', () => {
  it('covers every card of the course (map, shop and wildcards) but the dialogues', () => {
    // The British versions of three packs still have words without one (docs/10).
    const waiting = ['en:pack:school-2', 'en:pack:holidays-2', 'en:pack:politics-1']
    const missing = allSenses().filter((s) => s.kind !== 'dialogue' && !s.explanation)
    expect(missing.filter((s) => EXPLANATIONS[s.id] || !waiting.includes(getPackOfSense(s.id)?.id ?? '')).map((s) => s.id)).toEqual([])
    const ofThisTrip = new Set(packs.flatMap((p) => p.senses.map((s) => s.id)))
    expect(missing.filter((s) => ofThisTrip.has(s.id)).map((s) => s.id)).toEqual([])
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
