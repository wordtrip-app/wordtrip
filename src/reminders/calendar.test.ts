import { describe, expect, it } from 'vitest'
import { dailyReminders, isTime, remindersIcs } from './calendar.ts'

describe('calendar reminders', () => {
  const now = new Date(2026, 11, 8, 19, 30) // Dec 8, 7:30 PM local

  it('makes two daily events with an alarm, starting at the next time each happens', () => {
    const ics = remindersIcs(dailyReminders('06:00', '23:00'), now)
    expect(ics.startsWith('BEGIN:VCALENDAR\r\n')).toBe(true)
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(2)
    expect(ics.match(/RRULE:FREQ=DAILY/g)).toHaveLength(2)
    expect(ics.match(/BEGIN:VALARM/g)).toHaveLength(2)
    // 6 AM already passed today: starts tomorrow. 11 PM is still ahead: starts today.
    expect(ics).toContain('DTSTART:20261209T060000')
    expect(ics).toContain('DTSTART:20261208T230000')
    expect(ics).toContain('DTEND:20261208T230500')
  })

  it('escapes commas and semicolons and keeps stable ids', () => {
    const ics = remindersIcs([{ time: '07:15', title: 'A, b; c', text: 'x' }], now)
    expect(ics).toContain('SUMMARY:A\\, b\\; c')
    expect(ics).toContain('UID:wordtrip-reminder-1@wordtrip-app.github.io')
  })

  it('checks times of day', () => {
    expect(isTime('06:00')).toBe(true)
    expect(isTime('23:59')).toBe(true)
    expect(isTime('24:00')).toBe(false)
    expect(isTime('6:00')).toBe(false)
  })
})

describe('Google Agenda link', () => {
  it('fills a daily event at the next time', async () => {
    const { googleCalendarLink } = await import('./calendar.ts')
    const url = new URL(googleCalendarLink({ time: '06:00', title: 'Bom dia', text: 'Estude' }, new Date(2026, 11, 8, 19, 30), 'America/Sao_Paulo'))
    expect(url.hostname).toBe('calendar.google.com')
    expect(url.searchParams.get('dates')).toBe('20261209T060000/20261209T060500')
    expect(url.searchParams.get('recur')).toBe('RRULE:FREQ=DAILY')
    expect(url.searchParams.get('ctz')).toBe('America/Sao_Paulo')
  })
})
