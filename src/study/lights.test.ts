import { describe, expect, it } from 'vitest'
import { barLegend, lightSummary, yellowLegend } from './lights.ts'

describe('bar legend and summary', () => {
  it('shows the share of each color, and the cards never answered when there are any', () => {
    expect(barLegend({ learned: 45, learning: 30, discovering: 25 }, 100)).toBe('🔴 25% · 🟡 30% · 🟢 45%')
    expect(barLegend({ learned: 1, learning: 1, discovering: 1 }, 4)).toBe('🔴 25% · 🟡 25% · 🟢 25% · sem cor 25%')
    expect(barLegend({ learned: 0, learning: 0, discovering: 0 }, 0)).toBe('🔴 0% · 🟡 0% · 🟢 0%')
  })
  it('splits the yellow words into fragile and firm', () => {
    expect(yellowLegend(35, 53, 100)).toBe('Amarelas: 35% frágeis · 53% firmes')
  })
  it('counts a group by color, leaving out colors with none', () => {
    expect(lightSummary(['discovering', 'learning', 'discovering', undefined])).toBe('🔴2 🟡1')
  })
})
