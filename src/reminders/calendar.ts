// Daily study reminders as a calendar file (.ics). A web app with no server cannot ring the phone
// at a set time, so the app hands the phone's own calendar two daily events with an alarm: one in
// the morning and a last call at night. The calendar cannot know whether the day is already done,
// so the night text says to ignore it when it is. Kept free of the browser so it is easy to test.

export interface Reminder {
  /** "HH:MM", local time. */
  time: string
  title: string
  text: string
}

export const DEFAULT_MORNING = '06:00'
export const DEFAULT_NIGHT = '23:00'

export const APP_URL = 'https://wordtrip-app.github.io/wordtrip/'

export function dailyReminders(morning = DEFAULT_MORNING, night = DEFAULT_NIGHT): Reminder[] {
  return [
    { time: morning, title: '🚐 WordTrip: hora da Sessão do dia', text: 'Bom dia! Faça a Sessão do dia e garanta a sequência de hoje.' },
    { time: night, title: '🚐 WordTrip: último aviso do dia', text: 'Se você ainda não estudou hoje, ainda dá tempo de salvar a sequência. Se já estudou, ignore este aviso.' },
  ]
}

const pad = (n: number) => String(n).padStart(2, '0')

/** Local date and time as iCalendar "floating" time (no time zone: it follows the phone's). */
const stamp = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`

/** Escapes text for an iCalendar value (backslash, comma, semicolon and line breaks). */
const escape = (text: string) => text.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n')

/** Whether "HH:MM" is a valid time of day. */
export const isTime = (time: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(time)

/**
 * The .ics text: one event per reminder, repeating every day from `from` (the next time it
 * happens), 5 minutes long, with an alarm at the start. Ids are stable per reminder, so importing
 * the file again updates the events instead of duplicating them (in calendars that honor UIDs).
 */
export function remindersIcs(reminders: Reminder[], from: Date): string {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//WordTrip//Reminders//PT-BR', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH']
  reminders.forEach((r, i) => {
    const [h, m] = r.time.split(':').map(Number)
    const start = new Date(from.getFullYear(), from.getMonth(), from.getDate(), h, m)
    if (start <= from) start.setDate(start.getDate() + 1)
    const end = new Date(start.getTime() + 5 * 60_000)
    lines.push(
      'BEGIN:VEVENT',
      `UID:wordtrip-reminder-${i + 1}@wordtrip-app.github.io`,
      `DTSTAMP:${stamp(from)}`,
      `DTSTART:${stamp(start)}`,
      `DTEND:${stamp(end)}`,
      'RRULE:FREQ=DAILY',
      `SUMMARY:${escape(r.title)}`,
      `DESCRIPTION:${escape(`${r.text}\n${APP_URL}`)}`,
      `URL:${APP_URL}`,
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escape(r.title)}`,
      'TRIGGER:PT0M',
      'END:VALARM',
      'END:VEVENT',
    )
  })
  lines.push('END:VCALENDAR')
  // iCalendar wants CRLF line ends.
  return lines.join('\r\n') + '\r\n'
}

/**
 * A Google Agenda link that opens the "new event" screen with one reminder already filled in,
 * repeating every day (Google Agenda on Android does not import .ics files from the phone).
 */
export function googleCalendarLink(r: Reminder, from: Date, timeZone?: string): string {
  const [h, m] = r.time.split(':').map(Number)
  const start = new Date(from.getFullYear(), from.getMonth(), from.getDate(), h, m)
  if (start <= from) start.setDate(start.getDate() + 1)
  const end = new Date(start.getTime() + 5 * 60_000)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: r.title,
    details: `${r.text}\n${APP_URL}`,
    dates: `${stamp(start)}/${stamp(end)}`,
    recur: 'RRULE:FREQ=DAILY',
  })
  if (timeZone) params.set('ctz', timeZone)
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}
