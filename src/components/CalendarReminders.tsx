import { useState } from 'react'
import MoreText from './MoreText.tsx'
import { dailyReminders, DEFAULT_MORNING, DEFAULT_NIGHT, googleCalendarLink, isTime, remindersIcs } from '../reminders/calendar.ts'

// Ajustes → ⏲️ Lembretes na agenda: puts two daily reminders in the phone's own calendar, since a
// web app with no server cannot ring the phone by itself (see src/reminders/calendar.ts).

export default function CalendarReminders() {
  const [morning, setMorning] = useState(DEFAULT_MORNING)
  const [night, setNight] = useState(DEFAULT_NIGHT)
  const [done, setDone] = useState(false)
  // Fixed when the block opens: the links only need the next day each reminder happens.
  const [openedAt] = useState(() => new Date())
  const valid = isTime(morning) && isTime(night)
  const reminders = dailyReminders(morning, night)
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone

  const download = () => {
    const blob = new Blob([remindersIcs(reminders, new Date())], { type: 'text/calendar;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'wordtrip-lembretes.ics'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setDone(true)
  }

  return (
    <div className="settings-group">
      <MoreText className="">O WordTrip funciona sem servidor e sem internet, por isso não consegue tocar o celular sozinho num horário marcado. A saída é colocar dois lembretes diários na agenda do próprio celular: um de manhã e um último aviso à noite.</MoreText>
      <div className="reminder-times">
        <label>☀️ Manhã <input type="time" value={morning} onChange={(e) => setMorning(e.target.value)} /></label>
        <label>🌙 Noite <input type="time" value={night} onChange={(e) => setNight(e.target.value)} /></label>
      </div>
      <p className="muted">A agenda não sabe se você já estudou, então o aviso da noite toca todo dia e diz para ignorar se a sequência de hoje já estiver garantida.</p>
      {valid && (
        <>
          <h3>Android (Google Agenda)</h3>
          <p className="muted">Toque em cada botão e salve o evento. Confira se o alerta está "no horário do evento".</p>
          <a className="button" href={googleCalendarLink(reminders[0], openedAt, timeZone)} target="_blank" rel="noreferrer">☀️ Lembrete da manhã · {morning}</a>
          <a className="button" href={googleCalendarLink(reminders[1], openedAt, timeZone)} target="_blank" rel="noreferrer">🌙 Lembrete da noite · {night}</a>
          <h3>iPhone e outras agendas</h3>
          <button className="button" onClick={download}>⏲️ Baixar os dois lembretes (.ics)</button>
          {done && <p className="muted">Abra o arquivo baixado e toque em "Adicionar tudo" para salvar na agenda.</p>}
        </>
      )}
      <p className="muted">Para mudar ou tirar os lembretes depois, edite ou apague os eventos "WordTrip" na agenda.</p>
    </div>
  )
}
