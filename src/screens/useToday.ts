import { useEffect, useState } from 'react'
import { localDate } from '../study/session.ts'

/**
 * Today's local date, kept up to date: it changes at midnight, also when the app was left open
 * or in the background, so screens that depend on the day (the daily plan) refresh by themselves.
 */
export function useToday(): string {
  const [today, setToday] = useState(() => localDate(new Date()))
  useEffect(() => {
    const check = () => setToday(localDate(new Date()))
    const timer = setInterval(check, 30_000)
    document.addEventListener('visibilitychange', check)
    window.addEventListener('focus', check)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
      window.removeEventListener('focus', check)
    }
  }, [])
  return today
}
