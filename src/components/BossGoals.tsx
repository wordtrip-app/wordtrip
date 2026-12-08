import type { BossGoalCounts } from '../game/progress.ts'

export interface BossGoalsProgress {
  goals: BossGoalCounts
  seen: number
  learning: number
  learned: number
}

/**
 * One line with the three goals that open a boss (city or shop pack); `showNow` adds the current
 * counts (screens without the traffic light). `who` names the boss ("o chefão", "o mini-chefão").
 */
export default function BossGoals({ progress: p, showNow = false, who = 'o chefão' }: { progress: BossGoalsProgress; showNow?: boolean; who?: string }) {
  return (
    <p className="muted boss-goals">
      ⚔️ Para abrir {who}: ver <strong>todas as {p.goals.seen} palavras</strong> pelo menos uma vez, <strong>{p.goals.ready} em 🟡 ou 🟢</strong> e <strong>{p.goals.green} em 🟢</strong>.
      {showNow && <> Agora: {p.seen} vistas, {p.learning + p.learned} em 🟡 ou 🟢 e {p.learned} 🟢.</>}
    </p>
  )
}
