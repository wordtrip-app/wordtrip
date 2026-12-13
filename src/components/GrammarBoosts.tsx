import MoreText from './MoreText.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { db } from '../db/db.ts'
import { ERROR_KINDS } from '../study/errorKind.ts'
import { formMistakes, grammarBoosts } from '../workshop/grammarBoost.ts'

// The Oficina's "🩺 Reforço sob medida": the rules (-s, -ed…) the traveler keeps missing, each with
// a Gramática round on that topic. Nothing shows while no rule keeps coming back.

export default function GrammarBoosts() {
  const boosts = useLiveQuery(async () => {
    const [reviews, attempts, lessons] = await Promise.all([db.reviews.toArray(), db.bossAttempts.toArray(), db.schoolLessons.toArray()])
    return grammarBoosts(formMistakes(reviews, attempts), lessons, new Date())
  })
  if (!boosts?.length) return null
  return (
    <div className="card">
      <h2>🩺 Reforço sob medida</h2>
      <MoreText>Erros de forma (a palavra certa, com -s, -ed… no lugar errado) não trazem a palavra para a Oficina: o que precisa de reforço é a regra. Acerte 80% numa rodada e o aviso some.</MoreText>
      {boosts.map((b) => {
        const info = ERROR_KINDS[b.kind]
        return (
          <div key={b.kind} className="grammar-tip">
            <p><strong>{info.icon} {info.label}:</strong> {b.count} erros em 30 dias. {info.advice}</p>
            <Link className="button" to={`/gramatica?tema=${b.topic}&modo=treino`}>📝 Treinar 10 frases</Link>
          </div>
        )
      })}
    </div>
  )
}
