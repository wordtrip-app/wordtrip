import { describe, expect, it } from 'vitest'
import { barLegend, comesBack, lightDetail, lightSummary, toneLegend, toneOf } from './lights.ts'

describe('bar legend and summary', () => {
  it('shows the share of each color, and the cards never answered when there are any', () => {
    expect(barLegend({ learned: 45, learning: 30, discovering: 25 }, 100)).toBe('🔴 25% · 🟡 30% · 🟢 45%')
    expect(barLegend({ learned: 1, learning: 1, discovering: 1 }, 4)).toBe('🔴 25% · 🟡 25% · 🟢 25% · sem cor 25%')
    expect(barLegend({ learned: 0, learning: 0, discovering: 0 }, 0)).toBe('🔴 0% · 🟡 0% · 🟢 0%')
  })
  it('lists one legend line per tone, in the order of the bar, with the share of its color', () => {
    expect(toneLegend({ discovering: 10, learning: 36, learned: 54 }, { learning: 22, learned: 24 }).map((r) => r.text)).toEqual([
      'Descobrindo · volta em minutos ou horas',
      '39% frágeis · volta em até 7 dias',
      '61% firmes · volta em 8 a 20 dias',
      '56% frágeis · volta em 21 a 59 dias',
      '44% firmes · volta em 60 dias ou mais',
    ])
  })
  it('gives yellow and green words a tone, and red ones none', () => {
    expect(toneOf('learning', 7)).toBe('fragile')
    expect(toneOf('learning', 8)).toBe('firm')
    expect(toneOf('learned', 59)).toBe('fragile')
    expect(toneOf('learned', 60)).toBe('firm')
    expect(toneOf('discovering', 0)).toBeUndefined()
  })
  it('says when a word comes back, in calendar days', () => {
    const now = new Date(2026, 11, 11, 23, 0)
    expect(comesBack(new Date(2026, 11, 11, 8, 0), now)).toBe('volta hoje')
    expect(comesBack(new Date(2026, 11, 12, 1, 0), now)).toBe('volta amanhã')
    expect(comesBack(new Date(2026, 11, 16, 9, 0), now)).toBe('volta em 5 dias')
    expect(lightDetail('learning', 5, new Date(2026, 11, 16), now)).toBe('frágil · volta em 5 dias')
    expect(lightDetail('discovering', 0, new Date(2026, 11, 11), now)).toBe('volta hoje')
  })
  it('counts a group by color, leaving out colors with none', () => {
    expect(lightSummary(['discovering', 'learning', 'discovering', undefined])).toBe('🔴2 🟡1')
  })
})
