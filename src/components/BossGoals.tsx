import { missingGoals, type BossGoalsProgress } from '../game/progress.ts'

/**
 * The goals that open a boss (city or shop pack), in plain words: the traffic-light emojis are kept
 * for the counts on screen, not repeated in the sentence. `showNow` adds what is still missing
 * (screens without the traffic light). `who` names the boss ("o chefão", "o mini-chefão", or "o mestre" of a Bible pack, who gives a test).
 */
export default function BossGoals({ progress: p, showNow = false, who = 'o chefão' }: { progress: BossGoalsProgress; showNow?: boolean; who?: string }) {
  const missing = missingGoals(p)
  return (
    <p className="muted boss-goals">
      {who === 'o mestre' ? '📖 A prova do mestre' : `⚔️ ${capitalize(who)}`} abre quando você já viu as <strong>{p.goals.seen} palavras</strong>, pelo menos <strong>{p.goals.ready}</strong> estão amarelas ou verdes e <strong>{p.goals.green}</strong> estão verdes.
      {showNow && missing.length > 0 && <> Falta: {missing.join(', ')}.</>}
    </p>
  )
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
