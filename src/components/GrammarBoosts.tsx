import MoreText from './MoreText.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { db } from '../db/db.ts'
import { ERROR_KINDS } from '../study/errorKind.ts'
import { formMistakes, grammarBoosts } from '../workshop/grammarBoost.ts'
import { OWN_MIN, OWN_ROUND, ownSentencesFor } from '../workshop/ownSentences.ts'
import { contrastTitle } from '../workshop/formContrast.ts'
import { allSenses } from '../content/index.ts'
import { TOPICS } from '../grammar/exercises.ts'
import { RULE_TOPICS } from '../grammar/rules.ts'
import { isEnglish } from '../language.ts'

// The Oficina's "🩺 Reforço sob medida": the rules (-s, -ed…) the traveler keeps missing, each with
// a Gramática round on that topic. Nothing shows while no rule keeps coming back.

/** "Conjugação · Pretérito": the Spanish and French kinds are broad, so the topic says what to train. */
const topicLabel = (id: string) => [...TOPICS, ...RULE_TOPICS].find((t) => t.id === id)?.label ?? ''

export default function GrammarBoosts() {
  const boosts = useLiveQuery(async () => {
    const [reviews, attempts, lessons] = await Promise.all([db.reviews.toArray(), db.bossAttempts.toArray(), db.schoolLessons.toArray()])
    const now = new Date()
    const senses = new Map(allSenses().map((x) => [x.id, x]))
    // Each rule also says which of the learner's card sentences can make a round of their own.
    return grammarBoosts(formMistakes(reviews, attempts), lessons, now).map((b) => ({ ...b, own: ownSentencesFor(b.kind, reviews, senses, now, b.topic) }))
  })
  if (!boosts?.length) return null
  return (
    <div className="card">
      <h2>🩺 Reforço sob medida</h2>
      <MoreText>Erros de forma ({isEnglish ? 'a palavra certa, com -s, -ed… no lugar errado' : 'a palavra certa em outra pessoa, tempo, gênero ou número'}) não trazem a palavra para a Oficina: o que precisa de reforço é a regra. Acerte 80% numa rodada e o aviso some.</MoreText>
      {boosts.map((b) => {
        const info = ERROR_KINDS[b.kind]
        return (
          <div key={`${b.kind}-${b.topic}`} className="grammar-tip">
            <p><strong>{info.icon} {info.label}{!isEnglish && ` · ${topicLabel(b.topic)}`}:</strong> {b.count} erros em 30 dias. {info.advice}</p>
            <div className="own-buttons">
            {b.own.sentences.length >= OWN_MIN && (
              <>
                <p className="muted">Frases misturadas dos seus cards: {b.own.words.slice(0, 4).join(', ')}{b.own.words.length > 4 ? ` e mais ${b.own.words.length - 4}` : ''}.</p>
                <Link className="button primary" to={`/gramatica?tema=${b.topic}&modo=suas&tipo=${b.kind}`}>🎯 {contrastTitle(b.kind)} ({OWN_ROUND})</Link>
              </>
            )}
            <Link className="button" to={`/gramatica?tema=${b.topic}&modo=treino`}>📝 {b.own.sentences.length >= OWN_MIN ? 'Frases variadas' : 'Treinar'} (10)</Link>
            </div>
          </div>
        )
      })}
    </div>
  )
}
