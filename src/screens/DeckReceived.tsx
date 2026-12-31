import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { db, type Detour, type ExplorerEntry } from '../db/db.ts'
import { DECK_MIN, DECK_NAME_MAX } from '../deck/deck.ts'
import { becomesDeck, sharedWordText, startsTicked, wordStatus, type SharedDeck, type WordStatus } from '../deck/share.ts'
import { saveReceivedDeck } from '../deck/store.ts'

const STATUS_NOTE: Record<Exclude<WordStatus, 'new'>, string> = {
  route: '📍 Está na sua rota: você estuda o mesmo card.',
  repeated: '📓 Já está no seu Diário. Marque se quiser os dois.',
  taken: '📍 Já está em outro baralho ou passeio seu, e continua lá.',
}

/** 📂 Baralho recebido: a deck from a friend's file, to check before saving anything. */
export default function DeckReceived() {
  const shared = (useLocation().state as { shared?: SharedDeck } | null)?.shared
  const data = useLiveQuery(async () => ({ entries: await db.explorer.toArray(), rows: await db.detours.toArray() }))
  if (!shared) return <section className="screen"><p>Escolha o arquivo do baralho no Diário.</p><Link className="button" to="/diario">Abrir o Diário</Link></section>
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  return <Received shared={shared} {...data} />
}

function Received({ shared, entries, rows }: { shared: SharedDeck; entries: ExplorerEntry[]; rows: Detour[] }) {
  const navigate = useNavigate()
  // Worked out once: saving changes the Diário, and the list must not change under the learner's finger.
  const [statuses] = useState(() => shared.words.map((w) => wordStatus(w, entries, rows)))
  const [ticked, setTicked] = useState(() => new Set(statuses.flatMap((s, i) => (startsTicked(s) ? [i] : []))))
  const [name, setName] = useState(shared.name)
  const [busy, setBusy] = useState(false)
  const count = ticked.size
  const asDeck = becomesDeck(count)

  const toggle = (i: number) => setTicked((prev) => {
    const next = new Set(prev)
    if (!next.delete(i)) next.add(i)
    return next
  })

  async function save() {
    if (busy || count === 0) return
    setBusy(true)
    const id = await saveReceivedDeck({ name, from: shared.from, words: shared.words.filter((_, i) => ticked.has(i)) })
    navigate(id === undefined ? '/diario' : `/porta-luvas/${id}`, { replace: true })
  }

  return (
    <section className="screen">
      <p><Link to="/diario">‹ Diário</Link></p>
      <h1>📂 Baralho recebido</h1>
      <p className="muted">Nada foi guardado ainda. Confira antes.</p>

      <div className="card capture">
        <label htmlFor="deck-name"><strong>Nome do baralho</strong></label>
        <input id="deck-name" value={name} maxLength={DECK_NAME_MAX} onChange={(e) => setName(e.target.value)} />
        <p className="muted small-note">
          {shared.from && `Enviado por ${shared.from} · `}{shared.words.length} {shared.words.length === 1 ? 'palavra' : 'palavras'} · vai para 🔖 Achados
        </p>
      </div>

      <div className="card">
        <h2 className="row-between"><span>Palavras</span><span className="muted">{count} de {shared.words.length} marcadas</span></h2>
        <ul className="entry-list">
          {shared.words.map((w, i) => {
            const { lemma, pt, sentences } = sharedWordText(w)
            const status = statuses[i]
            return (
              <li key={i}>
                <label className={`sense-option bare${status === 'taken' ? ' disabled' : ''}`}>
                  <input type="checkbox" checked={ticked.has(i)} disabled={status === 'taken'} onChange={() => toggle(i)} />
                  <span>
                    <strong>{lemma}</strong>{pt && <span className="muted"> · {pt}</span>}
                    <br /><span className="muted small-note">{status === 'new' ? sentences[0].text : STATUS_NOTE[status]}</span>
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
      </div>

      {shared.unknown > 0 && <p className="warning">{shared.unknown === 1 ? '1 palavra ficou' : `${shared.unknown} palavras ficaram`} de fora: {shared.unknown === 1 ? 'é' : 'são'} de uma versão mais nova do app. Atualize o WordTrip e carregue de novo para receber todas.</p>}
      {count > 0 && !asDeck && <p className="warning">Um baralho precisa de pelo menos {DECK_MIN} palavras. As marcadas vão para as suas palavras prontas, fora de baralho.</p>}
      <p className="tip">As palavras novas começam do zero, sem cor. Nada do que você já tem muda.</p>
      <div className="radio-actions">
        <Link className="button" to="/diario">Cancelar</Link>
        <button type="button" className="primary" disabled={busy || count === 0} onClick={() => void save()}>{asDeck || count === 0 ? '✔ Guardar baralho' : `✔ Guardar ${count} nas prontas`}</button>
      </div>
    </section>
  )
}
