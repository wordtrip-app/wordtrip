import { useLiveQuery } from 'dexie-react-hooks'
import { InfoIcon } from '../components/Info.tsx'
import { useMemo, useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { onThisTrip, bodyshopLists, canCustomize, changeTags, type Customization } from '../bodyshop/bodyshop.ts'
import Fold from '../components/Fold.tsx'
import MoreText from '../components/MoreText.tsx'
import { getSense } from '../content/index.ts'
import type { Sense } from '../content/types.ts'
import { db } from '../db/db.ts'
import { searchSenses } from '../favorites/favorites.ts'
import { useSeenSenses } from '../favorites/useSeenSenses.ts'
import { TOPIC_PT } from '../game/preview.ts'
import { groupByTopic } from '../game/stats.ts'
import { COURSE } from '../language.ts'
import { LIGHTS, lightSummary } from '../study/lights.ts'
import { lightOf, type Light } from '../study/scheduler.ts'

// 🖌️ Funilaria (Painel do motorhome): the cards the learner took to be personalized. A search over
// every word already seen (to personalize any of them), 📌 Para personalizar (marked with 🖌️ and
// not changed yet, oldest first) and ✅ Personalizadas (by theme, folds closed, with what changed).

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
const editPath = (id: string) => `/funilaria/${encodeURIComponent(id)}`

interface Row { sense: Sense; row: Customization }

export default function Bodyshop() {
  const rows = useLiveQuery(() => db.customizations.toArray().then((all) => all.map((row) => onThisTrip(row))))
  const cards = useLiveQuery(() => db.cards.toArray())
  const pictures = useLiveQuery(() => db.cardPictures.toCollection().primaryKeys())
  const lights = useMemo(() => new Map((cards ?? []).map((c) => [c.senseId, lightOf(c.fsrs)])), [cards])
  if (!rows || !cards || !pictures) return <section className="screen"><p className="muted">Carregando…</p></section>

  const withSense = (list: Customization[]): Row[] =>
    list.flatMap((row) => {
      const sense = getSense(row.senseId)
      return sense ? [{ sense, row }] : []
    })
  const { toDo, done } = bodyshopLists(rows, pictures)
  const marked = withSense(toDo)
  const edited = withSense(done)

  return (
    <section className="screen">
      <p className="eyebrow page-title">🎛️ Painel do motorhome</p>
      <h1 className="page-title">🖌️ Funilaria <InfoIcon>Personalize os cards: tradução, frases, significado, âncora, sinônimos, antônimo, formas do verbo e uma imagem sua. Toque no 🖌️ do card para trazê-lo aqui. O original fica guardado, e nas provas vale sempre o card do app.</InfoIcon></h1>
      <MoreText>Personalize seus cards: frases, significado, traduções, âncora e uma imagem sua. Toque no 🖌️ ao lado da palavra no card (depois de responder, nos ⭐ Favoritos ou no Dicionário) para trazê-lo para cá, ou busque abaixo qualquer palavra que você já viu. O original do app fica guardado e o seu progresso não muda.</MoreText>
      <Search />
      <Fold open={marked.length > 0} title={<>📌 Para personalizar <span className="muted">· {marked.length}</span></>}>
        {marked.length === 0
          ? <p className="muted">Nenhum card esperando. Toque no 🖌️ de um card para marcá-lo.</p>
          : (
            <ul className="favorite-list">
              {marked.map(({ sense, row }) => (
                <WordRow key={sense.id} sense={sense} light={lights.get(sense.id)} side={<>{row.draft && <span className="bodyshop-tag">📝 rascunho</span>} {row.markedAt.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</>} />
              ))}
            </ul>
          )}
        {marked.length > 0 && <p className="muted small-note">Mais antigas primeiro. Toque na palavra para personalizar.</p>}
      </Fold>
      <Fold title={<>✅ Personalizadas <span className="muted">· {edited.length}</span></>}>
        {edited.length === 0 && <p className="muted">Nenhum card personalizado ainda.</p>}
        {groupByTopic(edited, (r) => r.sense, TOPIC_PT).map((group) => (
          <details key={group.key} className="bodyshop-group">
            <summary>
              <span>{capitalize(group.name)}</span>
              <span className="muted topic-summary">{group.items.length} {lightSummary(group.items.map((r) => lights.get(r.sense.id)))}</span>
            </summary>
            <ul className="favorite-list">
              {[...group.items].sort((a, b) => a.sense.lemma.localeCompare(b.sense.lemma, 'en')).map(({ sense, row }) => (
                <WordRow key={sense.id} sense={sense} light={lights.get(sense.id)} side={<span className="bodyshop-tag">{[row.draft ? '📝 rascunho' : '', changeTags(row, pictures.includes(row.senseId))].filter(Boolean).join(' · ')}</span>} />
              ))}
            </ul>
          </details>
        ))}
      </Fold>
      <Link className="button" to="/">Voltar ao Início</Link>
    </section>
  )
}

function WordRow({ sense, light, side }: { sense: Sense; light?: Light; side: ReactNode }) {
  return (
    <li className="favorite-row">
      <span className="favorite-text">
        {light && <span className="favorite-light" title={LIGHTS[light].label} aria-label={LIGHTS[light].label}>{LIGHTS[light].icon}</span>}
        <Link className="favorite-word" to={editPath(sense.id)}>{sense.lemma}</Link>
        {sense.translationPt && <span className="favorite-pt"> {sense.translationPt}</span>}
      </span>
      <span className="muted small-note">{side}</span>
    </li>
  )
}

/** Any word already seen (app cards only): picking it opens the edit. */
function Search() {
  const navigate = useNavigate()
  const seen = useSeenSenses()
  const [query, setQuery] = useState('')
  const senses = useMemo(() => (seen ?? []).map((s) => s.sense).filter((s) => getSense(s.id) && canCustomize(s)), [seen])
  const found = searchSenses(query, senses)
  return (
    <div className="card">
      <form className="search" onSubmit={(e) => { e.preventDefault(); if (found[0]) navigate(editPath(found[0].id)) }}>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Buscar palavra já vista (${COURSE.name} ou português)`}
          aria-label="Buscar palavra para personalizar" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
      </form>
      {query && (
        <div className="suggestions">
          {found.map((s) => (
            <button key={s.id} className="suggestion" onClick={() => navigate(editPath(s.id))}>
              <strong>{s.lemma}</strong> <span className="muted">{s.translationPt}</span>
            </button>
          ))}
          {found.length === 0 && <p className="muted">Nenhuma palavra já vista começa assim.</p>}
        </div>
      )}
    </div>
  )
}
