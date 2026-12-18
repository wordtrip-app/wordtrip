import { describe, expect, it } from 'vitest'
import type { StudyDay } from '../db/db.ts'
import { localDate } from '../study/session.ts'
import { calendarShare, longestStreak, restartDate, studyCalendar } from './constancy.ts'

// Thursday 17 Dec 2026, noon.
const now = new Date(2026, 11, 17, 12)
const DAY = 86_400_000
const date = (offset: number) => localDate(new Date(+now + offset * DAY))
const day = (offset: number, xp = 20): StudyDay => ({ date: date(offset), activeSeconds: 600, cardsReviewed: 10, newCards: 2, xp, exerciseDone: true } as StudyDay)
const run = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => day(from + i))

describe('constancy', () => {
  it('starts again after 14 uncovered days without study, not before', () => {
    expect(restartDate([...run(-40, -38), ...run(-23, 0)], new Set(), now)).toBe(date(-23))
    expect(restartDate([...run(-40, -38), ...run(-24, 0)], new Set(), now)).toBe(date(-40))
    // A spare-covered day does not count in the break.
    expect(restartDate([...run(-40, -38), ...run(-23, 0)], new Set([date(-30)]), now)).toBe(date(-40))
    expect(restartDate([], new Set(), now)).toBeUndefined()
  })

  it('finds the longest streak, kept by covered days', () => {
    const days = [...run(-20, -15), ...run(-13, -10), ...run(-5, 0)]
    expect(longestStreak(days, new Set())).toBe(6)
    expect(longestStreak(days, new Set([date(-14)]))).toBe(10)
    expect(longestStreak([], new Set())).toBe(0)
  })

  it('draws 12 weeks from Monday, with spares, hotel and missed days after the first study', () => {
    const cal = studyCalendar([day(-10), day(-8), day(0)], new Set([date(-9)]), new Set([date(-7)]), now)
    expect(cal).toHaveLength(84)
    expect(new Date(`${cal[0].date}T12:00`).getDay()).toBe(1)
    const kind = (offset: number) => cal.find((c) => c.date === date(offset))?.kind
    expect([kind(-11), kind(-10), kind(-9), kind(-8), kind(-7), kind(-6), kind(0), kind(1)]).toEqual(['empty', 'studied', 'spare', 'studied', 'hotel', 'missed', 'studied', 'empty'])
    expect(cal.find((c) => c.today)?.date).toBe(date(0))
  })

  it('counts the share of study days from the comeback, today only once studied', () => {
    expect(calendarShare([...run(-60, -58), ...run(-9, -1)], new Set(), now)).toEqual({ studied: 9, total: 9 })
    expect(calendarShare([day(-3), day(-1), day(0)], new Set(), now)).toEqual({ studied: 3, total: 4 })
  })

  it('shades the study days by km, against the best day of the calendar', () => {
    const cal = studyCalendar([day(-4, 10), day(-3, 20), day(-2, 30), day(-1, 40), day(0, 40)], new Set(), new Set(), now)
    const shade = (offset: number) => cal.find((c) => c.date === date(offset))?.shade
    expect([shade(-5), shade(-4), shade(-3), shade(-2), shade(-1), shade(0)]).toEqual([0, 1, 2, 3, 4, 4])
  })
})
