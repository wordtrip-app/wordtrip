import MoreText from '../components/MoreText.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Flag from '../components/Flag.tsx'
import { getSense } from '../content/index.ts'
import { db } from '../db/db.ts'
import Fold from '../components/Fold.tsx'
import { TOPIC_PT } from '../game/preview.ts'
import { groupByTopic } from '../game/stats.ts'
import { LIGHTS, lightSummary } from '../study/lights.ts'
import { lightOf, type Light } from '../study/scheduler.ts'
import { anchorRows, filterAnchors, type AnchorRow } from '../workshop/anchors.ts'

// ⚓ Minhas âncoras (inside the Oficina): every anchor written so far, with the word's traffic
// light, a search, and editing or deleting in place. They come in folds by theme, all closed, each
// with a summary ("5 · 🔴2 🟡3"); a search shows its results open, without the folds.

export default function Anchors() {
  const anchors = useLiveQuery(() => db.mnemonics.toArray())
  const cards = useLiveQuery(() => db.cards.toArray())
  const [query, setQuery] = useState('')
  const rows = useMemo(() => anchorRows(anchors ?? [], getSense), [anchors])
  const lights = useMemo(() => new Map((cards ?? []).map((c) => [c.senseId, lightOf(c.fsrs)])), [cards])

  if (!anchors || !cards) return <section className="screen"><p className="muted">Carregando…</p></section>
  const shown = filterAnchors(rows, query)

  return (
    <section className="screen">
      <p className="eyebrow">🔧 Oficina</p>
      <h1>⚓ Minhas âncoras</h1>
      <MoreText>Todas as âncoras que você escreveu. Elas aparecem no card quando a palavra volta nas revisões.</MoreText>
      {rows.length > 0 && (
        <div className="card">
          <form className="search" onSubmit={(e) => e.preventDefault()}>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar palavra, tradução ou âncora"
              aria-label="Buscar âncora" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
          </form>
          <p className="muted">{shown.length} de {rows.length} {rows.length === 1 ? 'âncora' : 'âncoras'}</p>
        </div>
      )}
      {rows.length === 0 && <div className="card"><p>Nenhuma âncora ainda. Elas nascem na primeira estação da Oficina.</p></div>}
      {query.trim()
        ? shown.map((row) => <AnchorCard key={row.sense.id} row={row} light={lightIcon(lights.get(row.sense.id))} />)
        : groupByTopic(rows, (r) => r.sense, TOPIC_PT).map((group) => (
          <Fold key={group.key} title={<>{capitalize(group.name)} <span className="muted">· {group.items.length} {lightSummary(group.items.map((r) => lights.get(r.sense.id)))}</span></>}>
            {group.items.map((row) => <AnchorCard key={row.sense.id} row={row} light={lightIcon(lights.get(row.sense.id))} nested />)}
          </Fold>
        ))}
      <Link className="button" to="/oficina">Voltar à Oficina</Link>
    </section>
  )
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
const lightIcon = (light: Light | undefined) => (light ? `${LIGHTS[light].icon} ` : '')

function AnchorCard({ row, light, nested = false }: { row: AnchorRow; light: string; nested?: boolean }) {
  const { sense, anchor } = row
  const [editing, setEditing] = useState<string | null>(null)
  const [deleting, setDeleting] = useState(false)

  async function save() {
    const text = editing?.trim()
    if (text) await db.mnemonics.put({ senseId: sense.id, text, updatedAt: new Date() })
    setEditing(null)
  }

  return (
    <div className={nested ? 'anchor-item' : 'card'}>
      <h2>{light}{sense.lemma}</h2>
      <p className="translation"><Flag country="BR" /> {sense.translationPt}</p>
      {editing === null ? (
        <>
          <p>⚓ {anchor.text}</p>
          {deleting ? (
            <>
              <p className="muted">Apagar esta âncora? A palavra continua nas revisões, só sem a âncora no card.</p>
              <div className="row">
                <button className="button" onClick={() => void db.mnemonics.delete(sense.id)}>🗑️ Apagar</button>
                <button className="button" onClick={() => setDeleting(false)}>Cancelar</button>
              </div>
            </>
          ) : (
            <div className="row">
              <button className="button" onClick={() => setEditing(anchor.text)}>✏️ Editar</button>
              <button className="button" onClick={() => setDeleting(true)}>🗑️ Apagar</button>
            </div>
          )}
        </>
      ) : (
        <>
          <textarea className="workshop-text" value={editing} onChange={(e) => setEditing(e.target.value)} rows={3} aria-label={`Âncora de ${sense.lemma}`} />
          <div className="row">
            <button className="button primary" disabled={!editing.trim()} onClick={() => void save()}>Salvar</button>
            <button className="button" onClick={() => setEditing(null)}>Cancelar</button>
          </div>
        </>
      )}
    </div>
  )
}
