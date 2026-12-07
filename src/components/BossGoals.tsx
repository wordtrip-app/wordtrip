import type { CityProgress } from '../game/progress.ts'

/** One line with the two goals that open a city boss; `showNow` adds the current counts (screens without the traffic light). */
export default function BossGoals({ progress: p, showNow = false }: { progress: CityProgress; showNow?: boolean }) {
  return (
    <p className="muted boss-goals">
      ⚔️ Para abrir o chefão: pelo menos <strong>{p.goals.green} palavras 🟢</strong> e <strong>{p.goals.ready} em 🟡 ou 🟢</strong>.
      {showNow && <> Agora: {p.learned} 🟢 e {p.learning + p.learned} em 🟡 ou 🟢.</>}
    </p>
  )
}
