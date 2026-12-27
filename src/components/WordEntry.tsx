import { isSkipped } from '../study/skipped.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link, useNavigate } from 'react-router-dom'
import { getPackOfSense, getPhaseOfSense, getSensesByLemma, getWildcardOfSense } from '../content/index.ts'
import { db } from '../db/db.ts'
import { isEnglish, isItalian } from '../language.ts'
import { functionWord } from '../dictionary/functionWords.ts'
import { POS_LABEL, wiktionaryUrl, type Dictionary } from '../dictionary/dictionary.ts'
import { captureWord, explorerSenseId, journalEntryOf } from '../explorer/explorer.ts'
import { ToneBadge } from './LightBadge.tsx'
import FavoriteStar from './FavoriteStar.tsx'
import StruggleFlag from './StruggleFlag.tsx'
import BodyshopBrush from './BodyshopBrush.tsx'
import { answerTally, tallyText } from '../game/stats.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { canSpeak, secondIcon, secondLabel, speak } from '../study/speech.ts'

interface Props {
  dict: Dictionary
  lemma: string
  /** Compact mode (popup): fewer senses, no synonym links. */
  compact?: boolean
  /** Called when the learner taps a synonym. */
  onWord?: (word: string) => void
  /** Where the word was found (a study card): goes to the Diário with it. */
  context?: JournalContext
}

/** The sentence where the learner found a word and where it was, saved with it in the Diário. */
export interface JournalContext { sentence?: string; source?: string }

/** Everything the app knows about a word: route senses (with traffic light) + dictionary senses. */
export default function WordEntry({ dict, lemma, compact = false, onWord, context }: Props) {
  const routeSenses = getSensesByLemma(lemma)
  const cards = useLiveQuery(
    () => db.cards.where('senseId').anyOf(routeSenses.map((s) => s.id)).toArray(),
    [lemma],
  )
  const answers = useLiveQuery(
    () => db.reviews.where('senseId').anyOf(routeSenses.map((s) => s.id)).toArray(),
    [lemma],
  )
  const senses = dict.lookup(lemma)
  const grammar = functionWord(lemma)
  const translation = routeSenses.length === 0 ? dict.translation(lemma) : undefined
  const navigate = useNavigate()
  const accent = useAccent()
  // The pronunciation in the accent chosen in Ajustes (route words only; the dictionary has no IPA).
  const ipa = routeSenses[0] && (accent === 'UK' ? routeSenses[0].ipaUK : routeSenses[0].ipaUS)
  // The word in the learner's Diário, if it is there (in the inbox or already a card).
  const journal = useLiveQuery(async () => {
    const entry = await journalEntryOf(lemma)
    const senseId = entry && entry.status === 'ready' ? (entry.senseId ?? (entry.id !== undefined ? explorerSenseId(entry.id) : undefined)) : undefined
    const card = senseId ? await db.cards.where('senseId').equals(senseId).first() : undefined
    return { entry, card }
  }, [lemma])
  // A word outside the route and the packs, found in the dictionary: it can go to the Diário.
  const canSave = routeSenses.length === 0 && senses.length > 0 && journal !== undefined && !journal.entry

  // Goes to the Diário's inbox with the sentence of the card; the learner completes it later.
  async function addToJournal() {
    await captureWord(lemma, context?.sentence, context?.source)
  }
  // Route words can still go to the Diário (another meaning): there, it is "found on the road".
  async function addOtherSense() {
    const id = await captureWord(lemma, context?.sentence, context?.source)
    if (!compact) navigate(`/diario/completar/${id}`)
  }
  const maxPerPos = compact ? 2 : 8
  // Parts of speech in order of their most frequent sense ("up": adverb before verb).
  const posOrder = [...new Set(senses.map((s) => s.pos))]

  return (
    <article className="word-entry">
      <div className="lemma-line">
        <h2 className="lemma">{lemma}</h2>
        {ipa && <span className="ipa muted">/{ipa}/</span>}
        {canSpeak() && (
          <span className="inline-audio">
            <button className="icon" onClick={() => speak(lemma, accent, false, ipa)} aria-label="Ouvir a palavra">🔊</button>
            <button className="icon" onClick={() => speak(lemma, accent, true, ipa)} aria-label={`Ouvir a palavra ${secondLabel().toLowerCase()}`}>{secondIcon()}</button>
          </span>
        )}
      </div>

      {routeSenses.length > 0 && (
        <div className="route-senses">
          {routeSenses.map((s) => {
            const card = cards?.find((c) => c.senseId === s.id)
            const place = getPhaseOfSense(s.id)?.city
            const wildcard = getPackOfSense(s.id) ? undefined : getWildcardOfSense(s.id)
            const where = place ? `📍 ${place}` : wildcard ? `🃏 Coringa · ${wildcard.verb}` : `🏪 ${getPackOfSense(s.id)?.name ?? 'lojinha'}`
            const tally = answerTally(answers ?? [], s.id)
            return (
              <div key={s.id} className="route-sense">
                <div className="route-sense-head">
                  {card ? <ToneBadge fsrs={card.fsrs} comesBack skipped={isSkipped(card)} /> : <span className="badge">{place ? `na rota · ${place}` : wildcard ? `🃏 Palavras-coringa · ${wildcard.verb}` : `🏪 lojinha · ${getPackOfSense(s.id)?.name}`}</span>}
                  {card && (
                    <span className="route-sense-actions">
                      <FavoriteStar senseId={s.id} />
                      <StruggleFlag senseId={s.id} />
                      {/* A context means the entry opened from a study card: the brush only marks there. */}
                      <BodyshopBrush senseId={s.id} inStudy={!!context} />
                    </span>
                  )}
                </div>
                <p className="route-sense-text"><strong>{s.translationPt}</strong> · <span className="muted">{s.definition}</span></p>
                {s.definitionPt && <p className="route-sense-pt">{s.definitionPt}</p>}
                {card && <p className="route-sense-stats muted">{[tallyText(tally), where].filter(Boolean).join(' · ')}</p>}
              </div>
            )
          })}
        </div>
      )}

      {journal?.entry && (
        <div className="route-senses journal-status">
          {journal.card && journal.entry.custom ? (
            <div className="route-sense">
              <ToneBadge fsrs={journal.card.fsrs} comesBack />
              <span>{journal.entry.custom.translationPt && <strong>{journal.entry.custom.translationPt} · </strong>}<span className="muted">📓 Diário</span></span>
            </div>
          ) : journal.entry.status === 'inbox' ? (
            <p className="journal-saved">
              <span className="ok-text">✓ Em Para completar, no Diário</span>
              {!compact && journal.entry.id !== undefined && <> · <Link to={`/diario/completar/${journal.entry.id}`}>Completar agora →</Link></>}
            </p>
          ) : !journal.card ? <p className="muted">📓 No Diário, na fila das novas</p> : null}
        </div>
      )}
      {canSave && (
        <div className="journal-save">
          <button className="primary" onClick={() => void addToJournal()}>📓 Guardar no Diário</button>
          <p className="muted">{context?.sentence ? 'Vai para Para completar, no Diário, com a frase do card. Depois é só completar o card.' : 'Vai para Para completar, no Diário. Depois é só completar o card.'}</p>
        </div>
      )}

      {grammar && (
        <section className="dict-pos">
          <h3>{grammar.kind}</h3>
          <p><strong>{grammar.pt}</strong> · {grammar.definition}</p>
          <p className="dict-example">"{grammar.example}"</p>
        </section>
      )}
      {translation && <p><strong>{translation}</strong></p>}
      {senses.length === 0 && !grammar && isEnglish && <p className="muted">Essa palavra não está no dicionário offline.</p>}
      {posOrder.map((pos) => {
        const list = senses.filter((s) => s.pos === pos)
        if (list.length === 0) return null
        return (
          <section key={pos} className="dict-pos">
            <h3>{POS_LABEL[pos]}</h3>
            <ol>
              {list.slice(0, maxPerPos).map((s, i) => (
                <li key={i}>
                  {s.definition}
                  {s.example && <em className="dict-example"> "{s.example}"</em>}
                  {!compact && s.synonyms.length > 0 && (
                    <span className="dict-synonyms">
                      {' '}= {s.synonyms.map((w, j) => (
                        <span key={w}>
                          {j > 0 && ', '}
                          {onWord ? <button className="link" onClick={() => onWord(w)}>{w}</button> : w}
                        </span>
                      ))}
                    </span>
                  )}
                </li>
              ))}
            </ol>
            {list.length > maxPerPos && <p className="muted">+ {list.length - maxPerPos} outros sentidos</p>}
          </section>
        )
      })}

      <p className="dict-links">
        {!isItalian && routeSenses.length > 0 && journal !== undefined && !journal.entry && <button className="link" onClick={() => void addOtherSense()}>+ Diário de bordo (outro sentido)</button>}
        {compact && <Link to={`/dicionario/${encodeURIComponent(lemma)}`}>Abrir no Dicionário</Link>}
        <a href={wiktionaryUrl(lemma)} target="_blank" rel="noreferrer">Wiktionary (online) ↗</a>
      </p>
    </article>
  )
}
