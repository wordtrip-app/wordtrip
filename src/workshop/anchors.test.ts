import { describe, expect, it } from 'vitest'
import type { Sense } from '../content/types.ts'
import { anchorRows, filterAnchors } from './anchors.ts'

const sense = (id: string, lemma: string, translationPt: string) => ({ id, lemma, translationPt }) as Sense
const senses: Record<string, Sense> = { a: sense('a', 'borrow', 'pegar emprestado'), b: sense('b', 'ache', 'dor') }
const at = new Date('2026-12-07T12:00:00Z')

describe('Minhas âncoras', () => {
  const rows = anchorRows(
    [{ senseId: 'a', text: 'soa como borracha', updatedAt: at }, { senseId: 'b', text: 'eca, que dor', updatedAt: at }, { senseId: 'gone', text: 'x', updatedAt: at }],
    (id) => senses[id],
  )

  it('lists the anchors alphabetically, leaving out unknown words', () => {
    expect(rows.map((r) => r.sense.lemma)).toEqual(['ache', 'borrow'])
  })

  it('finds by English word, translation or anchor text', () => {
    expect(filterAnchors(rows, 'bor').map((r) => r.sense.id)).toEqual(['a'])
    expect(filterAnchors(rows, 'DÓR').map((r) => r.sense.id)).toEqual(['b'])
    expect(filterAnchors(rows, 'borracha').map((r) => r.sense.id)).toEqual(['a'])
    expect(filterAnchors(rows, '')).toHaveLength(2)
  })
})
