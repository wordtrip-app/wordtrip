import { useLiveQuery } from 'dexie-react-hooks'
import { Link, useNavigate, useParams } from 'react-router-dom'
import EntryRow from '../components/EntryRow.tsx'
import { firmCounts } from '../game/stats.ts'
import StackedBar from '../components/StackedBar.tsx'
import { db, type ExplorerEntry } from '../db/db.ts'
import { DETOUR_NEW_PER_SESSION, deleteDetour } from '../detour/detour.ts'
import { explorerSenseId } from '../explorer/explorer.ts'
import { genreOf } from '../radio/radio.ts'
import { lightOf, type Light } from '../study/scheduler.ts'

/** A song of the Rádio: its deck's traffic light, the study button and its cards. */
export default function RadioSong() {
  const id = Number(useParams().id)
  const navigate = useNavigate()
  const song = useLiveQuery(() => db.detours.get(id), [id])
  const words = useLiveQuery(() => db.explorer.where('detourId').equals(id).toArray(), [id])
  const cards = useLiveQuery(() => db.cards.toArray())

  if (song === undefined || words === undefined) return <section className="screen"><p className="muted">Carregando…</p></section>
  if (!song.song) return <section className="screen"><p>Música não encontrada.</p><Link className="button" to="/radio">Voltar ao Rádio</Link></section>

  const cardOf = (e: ExplorerEntry) => cards?.find((c) => c.senseId === (e.senseId ?? explorerSenseId(e.id ?? -1)))
  const counts: Record<Light, number> = { discovering: 0, learning: 0, learned: 0 }
  let seen = 0
  for (const w of words) {
    const c = cardOf(w)
    const light = c && lightOf(c.fsrs)
    if (!light) continue
    seen++
    counts[light]++
  }
  const genre = genreOf(song.song.genre)

  return (
    <section className="screen">
      <p className="eyebrow">📻 {genre.icon} {genre.name}{song.song.artist && ` · ${song.song.artist}`}</p>
      <h1>{song.name}</h1>
      <p className="muted">{song.song.titlePt && `${song.song.titlePt} · `}{words.length} cards · {song.song.verses.length} versos</p>
      <div className="card">
        <StackedBar counts={counts} total={words.length} firm={firmCounts(words.flatMap((w) => cardOf(w) ?? []))} />
        <p className="muted">{seen} de {words.length} vistas · até {DETOUR_NEW_PER_SESSION} novas por treino; as revisões também entram no seu estudo do dia.</p>
        <Link className="button primary" to={`/estudar?tipo=detour&desvio=${id}`}>📚 Estudar o baralho</Link>
        <button className="button" disabled>🎵 Complete a letra · em breve</button>
        <button className="button" disabled>🎧 Ditado dos versos · em breve</button>
      </div>
      <details className="card pack-words">
        <summary>Cards da música ({words.length})</summary>
        <ul className="entry-list">
          {words.map((w) => <EntryRow key={w.id} entry={w} card={cardOf(w)} showSource={false} />)}
        </ul>
      </details>
      <button
        className="button"
        onClick={() => {
          if (window.confirm(`Apagar a música "${song.name}" e os cards dela? As palavras da rota continuam na rota.`)) {
            void deleteDetour(id).then(() => navigate('/radio'))
          }
        }}
      >
        🗑️ Apagar música
      </button>
    </section>
  )
}
