import type { CityProgress } from '../game/progress.ts'

/** The two goals that open a city boss, each with its own bar: green words, and yellow or green in all. */
export default function BossGoals({ progress: p }: { progress: CityProgress }) {
  const rows = [
    { key: 'learned', label: '🟢 Aprendidas', have: p.learned, need: p.goals.green },
    { key: 'ready', label: '🟡 + 🟢 no total', have: p.learning + p.learned, need: p.goals.ready },
  ]
  return (
    <div className="boss-goals">
      <p className="muted">⚔️ Para abrir o chefão:</p>
      {rows.map((r) => {
        const done = r.have >= r.need
        return (
          <div key={r.key} className="boss-goal">
            <span>{r.label}</span>
            <div className={`boss-goal-bar ${r.key}`} role="progressbar" aria-valuenow={Math.min(r.have, r.need)} aria-valuemin={0} aria-valuemax={r.need} aria-label={`${r.label}: ${r.have} de ${r.need}`}>
              <span style={{ width: `${Math.min(1, r.need ? r.have / r.need : 1) * 100}%` }} />
            </div>
            <span className={done ? 'boss-goal-done' : 'muted'}>{Math.min(r.have, r.need)} de {r.need}{done ? ' ✓' : ''}</span>
          </div>
        )
      })}
    </div>
  )
}
