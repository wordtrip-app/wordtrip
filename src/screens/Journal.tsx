import MoreText from '../components/MoreText.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import EntryRow from '../components/EntryRow.tsx'
import LoadDeckButton from '../components/LoadDeckButton.tsx'
import { InfoIcon } from '../components/Info.tsx'
import { db, type Detour, type ExplorerEntry } from '../db/db.ts'
import { DECK_MIN, DECK_SHELVES, decksOf, draftsOf, leftoverCount, shelfGroups, tripsOf, type Shelf } from '../deck/deck.ts'
import { deleteTrip } from '../trip/store.ts'
import { useFeature } from '../game/useTrip.ts'
import { captureWord, deleteEntry, explorerSenseId, groupByLetter, senseOfEntry } from '../explorer/explorer.ts'
import { COURSE } from '../language.ts'
import { lightOf } from '../study/scheduler.ts'

/** "Diário de bordo": words the learner found on their own (Explorer mode). */
export default function Journal() {
  const navigate = useNavigate()
  const inbox = useLiveQuery(() => db.explorer.where('status').equals('inbox').reverse().sortBy('createdAt'))
  const ready = useLiveQuery(async () =>
    (await db.explorer.where('status').equals('ready').reverse().sortBy('createdAt')).filter((e) => e.detourId === undefined && e.tripId === undefined),
  )
  const allDetours = useLiveQuery(() => db.detours.orderBy('createdAt').reverse().toArray())
  // Old-style text imports (Desvios, before the Passeios); decks, songs and Passeios live elsewhere.
  const detours = allDetours?.filter((d) => !d.song && !d.deck && !d.trip)
  const decks = decksOf(allDetours ?? [])
  const drafts = draftsOf(allDetours ?? [])
  const trips = tripsOf(allDetours ?? [])
  const tripDrafts = trips.filter((t) => t.trip?.draft)
  const tripWords = useLiveQuery(() => db.explorer.filter((e) => e.tripId !== undefined).toArray())
  const detourWords = useLiveQuery(() => db.explorer.where('detourId').above(0).toArray())
  const cards = useLiveQuery(() => db.cards.toArray())
  const readyIds = (ready ?? []).map((e) => e.senseId ?? (e.id !== undefined ? explorerSenseId(e.id) : '')).join(',')
  const reviews = useLiveQuery(() => db.reviews.where('senseId').anyOf(readyIds ? readyIds.split(',') : []).toArray(), [readyIds])

  const [word, setWord] = useState('')
  const [sentence, setSentence] = useState('')
  const radio = useFeature('radio')

  async function save(chooseNow: boolean) {
    if (!word.trim()) return
    const id = await captureWord(word, sentence)
    setWord('')
    setSentence('')
    if (chooseNow) navigate(`/diario/completar/${id}`)
  }

  const senseIdOf = (entry: ExplorerEntry) => entry.senseId ?? (entry.id !== undefined ? explorerSenseId(entry.id) : '')
  const cardOf = (entry: ExplorerEntry) => cards?.find((c) => c.senseId === senseIdOf(entry))
  const letters = groupByLetter(ready ?? [], (e) => senseOfEntry(e)?.lemma ?? e.word)

  /** "2 palavras · 50% ✔️": the share of right answers of a letter's words (bosses left out), as in the Dashboard topics. */
  const letterSummary = (entries: ExplorerEntry[]) => {
    const ids = new Set(entries.map(senseIdOf))
    const answers = reviews?.filter((r) => !r.exam && ids.has(r.senseId)) ?? []
    const right = answers.filter((r) => r.correct).length
    const count = `${entries.length} ${entries.length === 1 ? 'palavra' : 'palavras'}`
    return answers.length ? `${count} · ${Math.round((right / answers.length) * 100)}% ✔️` : count
  }

  return (
    <section className="screen">
      <h1>Diário de bordo 📓 <InfoIcon>
        Anote palavras que encontrar por aí, ou toque numa palavra de um card e use 📓 Guardar no Diário.<br />
        Em Para completar, toque em Completar: você monta o card no mesmo jeito do estudo (o esqueleto do card), com até 3
        frases, o significado e, se quiser, Mais sobre a palavra. O que o app já sabe vem preenchido.<br />
        A palavra completa fica pronta. Junte de 10 a 30 prontas em 🎴 Montar baralho: o baralho vai para o 🧤 Porta-luvas, no Painel,
        onde você estuda (as novas usam a cota extra do dia). Fora de um baralho, a palavra espera e não entra no estudo.<br />
        Em 🛣️ Fazer um passeio, cole um texto ou PDF (até 1.500 palavras): as palavras novas dele viram baralhos com o nome do texto, e
        as que sobram ficam nas 📋 Sobras do texto, para o próximo. Para letras de música, use o 📻 Rádio.<br />
        Em 🗂️ Meus baralhos, edite, renomeie ou exclua um baralho; a palavra tirada volta para as prontas (ou para as Sobras do texto) com o histórico. Em 📂 Carregar baralho recebido, abra o arquivo de um baralho que um amigo compartilhou.
      </InfoIcon></h1>

      <form className="card capture" onSubmit={(e) => { e.preventDefault(); void save(true) }}>
        <h2>✍️ Encontrou uma palavra nova?</h2>
        <MoreText>Num podcast, série ou leitura. Anote agora e complete depois, se estiver com pressa.</MoreText>
        <input value={word} onChange={(e) => setWord(e.target.value)} placeholder={`Palavra em ${COURSE.name}`} aria-label={`Palavra em ${COURSE.name}`} autoCapitalize="off" autoCorrect="off" spellCheck={false} />
        <textarea value={sentence} onChange={(e) => setSentence(e.target.value)} placeholder="Frase onde você viu (opcional)" aria-label="Frase onde você viu" rows={2} />
        <p className="muted small-note">Se a frase tiver a palavra, ela vira a lacuna do card.</p>
        <div className="row">
          <button type="button" className="button" onClick={() => void save(false)} disabled={!word.trim()}>Guardar para depois</button>
          <button type="submit" className="primary inline" disabled={!word.trim()}>Completar agora ›</button>
        </div>
      </form>

      {inbox && inbox.length > 0 && (
        <details className="card shelf">
          <summary><h2>📥 Para completar <span className="muted topic-summary">{inbox.length} {inbox.length === 1 ? 'palavra' : 'palavras'}</span></h2></summary>
          <ul className="entry-list">
            {inbox.map((e) => (
              <li key={e.id}>
                <div>
                  <strong>{e.word}</strong>
                  {e.sentence && <p className="muted">"{e.sentence}"</p>}
                </div>
                <div className="entry-actions">
                  <Link className="button small" to={`/diario/completar/${e.id}`}>Completar</Link>
                  <button className="icon" onClick={() => void deleteEntry(e)} aria-label={`Apagar ${e.word}`}>🗑️</button>
                </div>
              </li>
            ))}
          </ul>
        </details>
      )}

      <div className="card">
        <h2>🎴 Montar baralho</h2>
        <p><strong>{ready?.length ?? 0}</strong> {ready?.length === 1 ? 'palavra pronta' : 'palavras prontas'} fora de baralho.{(ready?.length ?? 0) < DECK_MIN && ` Um baralho precisa de pelo menos ${DECK_MIN}.`}</p>
        <Link className="button primary" to="/diario/baralho/novo">Montar um baralho ›</Link>
        {letters.length > 0 && <p className="muted small-note">As prontas, por letra:</p>}
        {letters.map(({ letter, items }) => (
          <details key={letter} className="letter-group">
            <summary>{letter} <span className="muted topic-summary">{letterSummary(items)}</span></summary>
            <ul className="entry-list">
              {items.map((e) => <EntryRow key={e.id} entry={e} card={cardOf(e)} />)}
            </ul>
          </details>
        ))}
      </div>

      <div className="card">
        <h2>🛣️ Fazer um passeio</h2>
        <MoreText>Cole um texto ou PDF em {COURSE.name} (até 1.500 palavras) de um assunto que você gosta e transforme as palavras novas dele em baralhos sobre o assunto.</MoreText>
        <Link className="button" to="/diario/passeio/novo">Importar um texto ›</Link>
        {radio === 'open' && <p className="muted small-note">🎵 Música? Use o <Link to="/radio">📻 Rádio</Link>, feito para letras.</p>}
        {detours && detours.length > 0 && (
          <>
            <p className="muted small-note">Desvios antigos:</p>
            <ul className="entry-list">
              {detours.map((d) => {
                const words = detourWords?.filter((w) => w.detourId === d.id) ?? []
                const learned = words.filter((w) => {
                  const c = cardOf(w)
                  return c && lightOf(c.fsrs) === 'learned'
                }).length
                return (
                  <li key={d.id}>
                    <div>
                      <strong>📍 {d.name}</strong>
                      <p className="muted">{words.length} palavras · {learned} aprendidas</p>
                    </div>
                    <div className="entry-actions">
                      <Link className="button small" to={`/diario/desvio/${d.id}`}>Abrir</Link>
                    </div>
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </div>

      <div className="card">
        <h2>🗂️ Meus baralhos</h2>
        {decks.length === 0 && drafts.length === 0 && <p className="muted">Nenhum baralho ainda. Os que você montar ficam aqui para editar e no 🧤 Porta-luvas para estudar.</p>}
        {(Object.keys(DECK_SHELVES) as Shelf[]).map((shelf) => {
          const list = decks.filter((d) => d.deck?.shelf === shelf)
          if (shelf === 'trips') return <TripShelf key={shelf} trips={trips} decks={list} words={tripWords ?? []} />
          if (list.length === 0) return null
          return (
            <details key={shelf} className="letter-group">
              <summary>{DECK_SHELVES[shelf].icon} {DECK_SHELVES[shelf].name} <span className="muted topic-summary">{list.length} {list.length === 1 ? 'baralho' : 'baralhos'}</span></summary>
              <ul className="entry-list">
                {shelfGroups(list).flatMap((g) => g.decks).map((d) => (
                  <li key={d.id}>
                    <div><strong>{d.name}</strong><p className="muted">{detourWords?.filter((w) => w.detourId === d.id).length ?? 0} palavras</p></div>
                    <div className="entry-actions"><Link className="button small" to={`/diario/baralho/${d.id}`}>Editar</Link></div>
                  </li>
                ))}
              </ul>
            </details>
          )
        })}
        {drafts.length + tripDrafts.length > 0 && (
          <details className="letter-group">
            <summary>📝 Rascunhos <span className="muted topic-summary">{drafts.length + tripDrafts.length}</span></summary>
            <ul className="entry-list">
              {tripDrafts.map((t) => (
                <li key={t.id}>
                  <div><strong>🛣️ {t.name || 'Passeio sem título'}</strong><p className="muted">{(t.trip?.draft as { chosen?: string[] } | undefined)?.chosen?.length ?? 0} palavras escolhidas</p></div>
                  <div className="entry-actions"><Link className="button small" to={`/diario/passeio/${t.id}`}>Continuar</Link></div>
                </li>
              ))}
              {drafts.map((d) => (
                <li key={d.id}>
                  <div><strong>{d.name || 'Sem nome'}</strong><p className="muted">{d.deck?.draft?.entryIds.length ?? 0} palavras escolhidas</p></div>
                  <div className="entry-actions"><Link className="button small" to={`/diario/baralho/novo?rascunho=${d.id}`}>Continuar</Link></div>
                </li>
              ))}
            </ul>
          </details>
        )}
        <LoadDeckButton />
      </div>
    </section>
  )
}

/** 🛣️ Passeios in 🗂️ Meus baralhos: each text with its decks, its 📋 Sobras and the next deck. */
function TripShelf({ trips, decks, words }: { trips: Detour[]; decks: Detour[]; words: ExplorerEntry[] }) {
  // A Passeio shows once it has words (a first draft sits in 📝 Rascunhos).
  const list = trips.filter((t) => words.some((w) => w.tripId === t.id)).sort((a, b) => a.name.localeCompare(b.name, 'pt', { numeric: true }))
  if (list.length === 0) return null
  return (
    <details className="letter-group">
      <summary>🛣️ Passeios <span className="muted topic-summary">{list.length} {list.length === 1 ? 'texto' : 'textos'} · {decks.length} {decks.length === 1 ? 'baralho' : 'baralhos'}</span></summary>
      {list.map((t) => {
        const own = shelfGroups(decks.filter((d) => d.deck?.tripId === t.id)).flatMap((g) => g.decks)
        const left = leftoverCount(t, words)
        return (
          <div key={t.id} className="trip-group">
            <p className="row-between"><strong>{t.name}</strong><span className="muted small-note">{own.length} {own.length === 1 ? 'baralho' : 'baralhos'} · 📋 {left} sobras</span></p>
            <ul className="entry-list">
              {own.map((d) => (
                <li key={d.id}>
                  <div><strong>{d.name}</strong><p className="muted">{words.filter((w) => w.detourId === d.id).length} palavras</p></div>
                  <div className="entry-actions"><Link className="button small" to={`/diario/baralho/${d.id}`}>Editar</Link></div>
                </li>
              ))}
            </ul>
            <div className="row">
              {left > 0 && <Link className="button small" to={`/diario/passeio/${t.id}`}>🎴 Baralho com as sobras</Link>}
              <button
                type="button"
                className="button small"
                onClick={() => {
                  if (window.confirm(`Excluir o passeio "${t.name}"? Os baralhos dele e as palavras suas (com o histórico) são apagados; as palavras 📍 da rota continuam na rota.`)) void deleteTrip(t.id!)
                }}
              >
                🗑️ Excluir passeio
              </button>
            </div>
          </div>
        )
      })}
    </details>
  )
}
