import { describe, expect, it, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'es' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { allSenses, getSense, phases } from '../../index.ts'
import { EXPLANATIONS } from './index.ts'

const plain = (text: string) => text.replaceAll('**', '')

describe('💬 Explicação of the Spanish cards', () => {
  it('covers every word and everyday phrase of cities 1 to 24', () => {
    const cards = phases.slice(0, 24).flatMap((p) => [...p.senses, ...(p.phrases ?? [])])
    expect(cards.filter((s) => !EXPLANATIONS[s.id]).map((s) => s.id)).toEqual([])
  })

  it('takes the place of the note', () => {
    for (const s of allSenses()) if (s.explanation) expect(s.note, s.id).toBeUndefined()
  })

  it.each(Object.entries(EXPLANATIONS))('%s', (id, { lead, blocks }) => {
    const sense = getSense(id)!
    expect(sense.explanation!.lead).toBe(lead)
    expect(plain(lead).length, lead).toBeLessThanOrEqual(170)
    expect(blocks.length).toBeLessThanOrEqual(1)
    const sentences = sense.examples.map((e) => e.text.replace('____', e.answer))
    for (const { title, text, rows } of blocks) {
      expect(title.length).toBeLessThanOrEqual(40)
      expect(rows.length).toBeGreaterThanOrEqual(2)
      expect(rows.length).toBeLessThanOrEqual(3)
      for (const [shown, pt] of rows) {
        expect(shown).toContain('**')
        expect(pt).toBeTruthy()
        expect(sentences, `"${shown}" is already a sentence of the card`).not.toContain(plain(shown))
      }
      for (const t of [text, ...rows.map(([shown]) => shown)]) expect(t.split('**').length % 2, t).toBe(1)
    }
    expect(lead.split('**').length % 2, lead).toBe(1)
  })
})
