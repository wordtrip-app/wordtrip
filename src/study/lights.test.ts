import { describe, expect, it } from 'vitest'
import { barLegend, lightSummary } from './lights.ts'

describe('bar legend and summary', () => {
  it('shows the share of each color, and the cards never answered when there are any', () => {
    expect(barLegend({ learned: 45, learning: 30, discovering: 25 }, 100)).toBe('🟢 45% · 🟡 30% · 🔴 25%')
    expect(barLegend({ learned: 1, learning: 1, discovering: 1 }, 4)).toBe('🟢 25% · 🟡 25% · 🔴 25% · sem cor 25%')
    expect(barLegend({ learned: 0, learning: 0, discovering: 0 }, 0)).toBe('🟢 0% · 🟡 0% · 🔴 0%')
  })
  it('counts a group by color, leaving out colors with none', () => {
    expect(lightSummary(['discovering', 'learning', 'discovering', undefined])).toBe('🔴2 🟡1')
  })
})
