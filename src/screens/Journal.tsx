import MoreText from '../components/MoreText.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import EntryRow from '../components/EntryRow.tsx'
import { InfoIcon } from '../components/Info.tsx'
import { db, type ExplorerEntry } from '../db/db.ts'
import { useFeature } from '../game/useTrip.ts'
import { captureWord, deleteEntry, explorerSenseId, groupByLetter, senseOfEntry } from '../explorer/explorer.ts'
import { lightOf } from '../study/scheduler.ts'

/** "Diário de bordo": words the learner found on their own (Explorer mode). */
export default function Journal() {
  const navigate = useNavigate()
  const inbox = useLiveQuery(() => db.explorer.where('status').equals('inbox').reverse().sortBy('createdAt'))
  const ready = useLiveQuery(async () =>
    (await db.explorer.where('status').equals('ready').reverse().sortBy('createdAt')).filter((e) => e.detourId === undefined),
  )
  const detours = useLiveQuery(async () => (await db.detours.orderBy('createdAt').reverse().toArray()).filter((d) => !d.song))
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
        Minhas palavras ficam por letra, em ordem alfabética.<br />
        A palavra completa vira card e entra com prioridade nas novas do dia, dando km.<br />
        Nos Desvios, cole um texto ou PDF e escolha palavras para treinar à parte. Para letras de música, use o 📻 Rádio.
      </InfoIcon></h1>

      <form className="card capture" onSubmit={(e) => { e.preventDefault(); void save(true) }}>
        <h2>✍️ Encontrou uma palavra nova?</h2>
        <MoreText>Num podcast, série ou leitura. Anote agora e complete depois, se estiver com pressa.</MoreText>
        <input value={word} onChange={(e) => setWord(e.target.value)} placeholder="Palavra em inglês" aria-label="Palavra em inglês" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
        <textarea value={sentence} onChange={(e) => setSentence(e.target.value)} placeholder="Frase onde você viu (opcional)" aria-label="Frase onde você viu" rows={2} />
        <p className="muted small-note">Se a frase tiver a palavra, ela vira a lacuna do card.</p>
        <div className="row">
          <button type="button" className="button" onClick={() => void save(false)} disabled={!word.trim()}>Guardar para depois</button>
          <button type="submit" className="primary inline" disabled={!word.trim()}>Completar agora ›</button>
        </div>
      </form>

      {inbox && inbox.length > 0 && (
        <div className="card">
          <h2>📥 Para completar ({inbox.length})</h2>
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
        </div>
      )}

      <div className="card">
        <h2>Desvios 🛣️</h2>
        <p className="muted">
          Cole um texto (notícia, artigo) ou um PDF de um assunto que você gosta. O app tira as palavras que você
          já sabe e monta um treino só com as que faltam. Cada texto vira um lugar fora da rota.
        </p>
        {radio === 'open' && <p className="muted small-note">🎵 Música? Use o <Link to="/radio">📻 Rádio</Link>, feito para letras.</p>}
        <ul className="entry-list">
          {detours?.map((d) => {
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
        <Link className="button" to="/diario/desvio/novo">+ Fazer um desvio (importar texto)</Link>
      </div>

      <div className="card">
        <h2>Minhas palavras ({ready?.length ?? 0})</h2>
        {ready && ready.length === 0 && <p className="muted">Ainda vazio. As palavras que você completar entram aqui e passam na frente das novas da rota, dentro do limite diário.</p>}
        {letters.map(({ letter, items }) => (
          <details key={letter} className="letter-group">
            <summary>{letter} <span className="muted topic-summary">{letterSummary(items)}</span></summary>
            <ul className="entry-list">
              {items.map((e) => <EntryRow key={e.id} entry={e} card={cardOf(e)} />)}
            </ul>
          </details>
        ))}
      </div>
    </section>
  )
}
