import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { InfoIcon } from '../components/Info.tsx'
import { db } from '../db/db.ts'
import { songMedal } from '../radio/boss.ts'
import { stationsOf } from '../radio/radio.ts'

/** "Rádio": the learner's songs, one station per genre, then artist and title alphabetically. */
export default function Radio() {
  const songs = useLiveQuery(async () => {
    const all = await db.detours.toArray()
    const entries = await db.explorer.where('detourId').above(0).toArray()
    return all.flatMap((d) =>
      d.song && d.id !== undefined
        ? [{ id: d.id, title: d.name, titlePt: d.song.titlePt, artist: d.song.artist, genre: d.song.genre, cards: entries.filter((e) => e.detourId === d.id).length, medal: songMedal(d.song.bossTries) }]
        : [],
    )
  })
  const stations = stationsOf(songs ?? [])

  return (
    <section className="screen">
      <p className="eyebrow">📻 Rádio</p>
      <h1>
        Rádio do motorhome{' '}
        <InfoIcon>
          Cole a letra de uma música de que você gosta, escolha os versos e as palavras que quer aprender e o app monta um
          baralho com elas. Cada gênero é uma estação. Os cards seguem a mesma agenda do resto do app e dão km, mas não liberam
          chefões. <Link to="/manual?topico=autoescola-radio">Mais no manual</Link>.
        </InfoIcon>
      </h1>
      {songs && songs.length === 0 && (
        <div className="card">
          <p>Nenhuma música ainda. Cole a letra de uma canção em inglês e transforme os versos em cards.</p>
        </div>
      )}
      {stations.length > 0 && (
        <div className="card">
          {stations.map((st) => (
            <details key={st.genre.id} className="manual-group radio-station">
              <summary>
                <span className="summary-line">
                  <span>{st.genre.icon} {st.genre.name}</span>
                  <span className="muted topic-summary">{st.count} {st.count === 1 ? 'música' : 'músicas'}</span>
                </span>
              </summary>
              {st.artists.map((a) => (
                <div key={a.name}>
                  <p className="radio-artist">{a.name}</p>
                  <ul className="radio-songs">
                    {a.songs.map((s) => (
                      <li key={s.id}>
                        <Link to={`/radio/${s.id}`} className="row-between">
                          <span>{s.title}{s.titlePt && <span className="muted"> · {s.titlePt}</span>}</span>
                          <span className="muted">{s.cards}{s.medal && ` · ${s.medal}`}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </details>
          ))}
        </div>
      )}
      <Link className="button primary" to="/radio/nova">➕ Nova música</Link>
      <p className="muted">As letras ficam só no seu aparelho (e no seu backup). O app não traz letras prontas.</p>
    </section>
  )
}
