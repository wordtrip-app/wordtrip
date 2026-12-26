import { describe, expect, it, vi } from 'vitest'

vi.hoisted(() => {
  const saved: Record<string, string> = { 'wordtrip.devMode': '1', 'wordtrip.language': 'fr' }
  vi.stubGlobal('localStorage', { getItem: (k: string) => saved[k] ?? null, setItem: () => {}, removeItem: () => {} })
})

import { errorKind } from '../../../study/errorKind.ts'
import { distractors } from '../../../study/session.ts'
import { wildcardSlug } from '../../../wildcards/trail.ts'
import { allSenses, getWildcardOfSense, packs, phases, wildcards } from '../../index.ts'
import { englishIpa, englishParts } from '../../es/english.ts'
import { frenchSlot, inFrenchSlot } from '../forms.ts'
import { conjugate } from '../verbs.ts'

const tokens = (t: string) => t.toLowerCase().split(/[^\p{L}_]+/u)

describe('Palavras-coringa in French', () => {
  it('has eight verbs with 12 to 20 cards each, sense 1 of the verb included', () => {
    expect(wildcards.map(wildcardSlug)).toEqual(['faire', 'avoir', 'prendre', 'mettre', 'passer', 'donner', 'tenir', 'tomber'])
    for (const c of wildcards) {
      expect(c.senses.length, c.id).toBeGreaterThanOrEqual(12)
      expect(c.senses.length, c.id).toBeLessThanOrEqual(20)
      expect(c.fromRoute[0].id).toBe(`fr:${c.verb}:v:1`)
      for (const r of c.fromRoute) expect(r.examples, r.id).toHaveLength(3)
      for (const s of c.senses) {
        expect(getWildcardOfSense(s.id)).toBe(c)
        expect(s.lemma, s.id).toMatch(new RegExp(`^(se )?${c.verb}( |$)`))
      }
    }
  })
  it('repeats no id, sentence or expression of the route and the shop', () => {
    const ids = allSenses().map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
    const texts = wildcards.flatMap((c) => c.senses.flatMap((s) => s.examples.map((e) => e.text)))
    expect(new Set(texts).size).toBe(texts.length)
    const taught = new Set([...phases.flatMap((p) => [...p.senses, ...(p.phrases ?? [])]), ...packs.flatMap((p) => p.senses)].map((s) => s.lemma.toLowerCase()))
    const own = wildcards.flatMap((c) => c.senses.filter((s) => !c.fromRoute.some((r) => r.id === s.id)))
    expect(own.filter((s) => s.lemma !== getWildcardOfSense(s.id)!.verb && taught.has(s.lemma)).map((s) => s.lemma)).toEqual([])
  })
  it.each(wildcards.flatMap((c) => c.senses).map((s) => [s.id, s] as const))('%s', (_id, s) => {
    const c = getWildcardOfSense(s.id)!
    const shared = c.fromRoute.some((r) => r.id === s.id)
    if (!shared) expect(s.examples).toHaveLength(3)
    for (const field of [s.definition, s.definitionPt, s.translationPt, s.english, s.ipaUS, s.ipaUK]) expect(field).toBeTruthy()
    if (!shared) expect(s.explanation?.lead, 'every French card has its 💬 Explicação').toBeTruthy()
    expect(englishIpa(s.english!).split(', '), 'IPA of the English word').toHaveLength(englishParts(s.english!).length)
    const forms = new Set([c.verb, ...Object.entries(conjugate(c.verb)!).filter(([k]) => k !== 'auxiliary').flatMap(([, f]) => f).map(String)])
    if (!shared) expect(tokens(s.definition).filter((w) => forms.has(w)), 'the definition uses the verb').toEqual([])
    for (const e of s.examples) {
      expect(e.text.split('____')).toHaveLength(2)
      expect(e.text).not.toMatch(/\d/)
      const answer = e.answer.toLowerCase()
      expect(answer === s.lemma || frenchSlot(s.lemma, answer) !== null, `${e.answer} is a form of ${s.lemma}`).toBe(true)
      expect(e.text.toLowerCase(), 'gives the answer away').not.toMatch(new RegExp(`(^|[^\\p{L}])${answer}([^\\p{L}]|$)`, 'u'))
      const wrong = distractors(s, allSenses(), Math.random, e).map((w) => w.toLowerCase())
      expect(new Set([...wrong, answer]).size, e.text).toBe(4)
    }
  })
  it('conjugates the verb of an expression and leaves the rest', () => {
    expect(frenchSlot('faire peur', 'font peur')).toBe('fr:v:present:5')
    expect(frenchSlot('se mettre à', 'mis à')).toBe('fr:v:participe')
    expect(frenchSlot('se mettre à', 'mettre à')).toBe('fr:v:infinitif')
    expect(frenchSlot('faire peur', 'fait mal')).toBeNull()
    expect(inFrenchSlot('avoir la pêche', 'fr:v:present:0')).toBe('ai la pêche')
    expect(errorKind('faire peur', 'fait peur', 'font peur')).toBe('conjugation')
  })
})
