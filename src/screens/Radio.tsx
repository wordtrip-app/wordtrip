import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { DeckArtThumb } from '../components/DeckArt.tsx'
import { useNewLook } from '../release.ts'
import { InfoIcon } from '../components/Info.tsx'
import { db } from '../db/db.ts'
import { COURSE } from '../language.ts'
import { songMedal } from '../radio/boss.ts'
import { stationsOf } from '../radio/radio.ts'

/** "Rádio": the learner's songs, one station per genre, then artist and title alphabetically. */
export default function Radio() {
  const newLook = useNewLook()
  const songs = useLiveQuery(async () => {
    const all = await db.detours.toArray()
    const entries = await db.explorer.where('detourId').above(0).toArray()
    return all.flatMap((d) =>
      d.song && !d.song.draft && d.id !== undefined
        ? [{ id: d.id, title: d.name, titlePt: d.song.titlePt, artist: d.song.artist, genre: d.song.genre, cards: entries.filter((e) => e.detourId === d.id).length, medal: songMedal(d.song.bossTries) }]
        : [],
    )
  })
  const stations = stationsOf(songs ?? [])
  // Songs saved with "Salvar rascunho": no cards yet, continued on the choice screen.
  const drafts = useLiveQuery(async () => (await db.detours.toArray()).filter((d) => d.song?.draft))

  return (
    <section className="screen">
      <p className="eyebrow page-title">📻 Rádio</p>
      <h1 className="page-title">
        Rádio do motorhome{' '}
        <InfoIcon>
          Cole a letra de uma música de que você gosta, escolha os versos e as palavras que quer aprender e o app monta um
          baralho com elas. Cada gênero é uma estação. Os cards seguem a mesma agenda do resto do app e dão km, mas não liberam
          chefões. <Link to="/manual?topico=painel-radio">Mais no manual</Link>.
        </InfoIcon>
      </h1>
      {drafts && drafts.length > 0 && (
        <div className="card">
          <h2>📝 Rascunhos</h2>
          <ul className="radio-songs">
            {drafts.map((d) => (
              <li key={d.id}>
                <Link to={`/radio/nova?rascunho=${d.id}`} className="row-between">
                  <span>{d.name}{d.song?.artist && <span className="muted"> · {d.song.artist}</span>}</span>
                  <span className="muted">continuar ›</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="muted">Rascunho ainda não vira card. Confirme para criar o baralho.</p>
        </div>
      )}
      {songs && songs.length === 0 && (
        <div className="card">
          <p>Nenhuma música ainda. Cole a letra de uma canção em {COURSE.name} e transforme os versos em cards.</p>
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
                          {newLook && <DeckArtThumb family="radio" cards={s.cards} />}
                          <span className="grow">{s.title}{s.titlePt && <span className="muted"> · {s.titlePt}</span>}</span>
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
      <p className="muted">Os links para o Letras, o Wiktionary e o Google Tradutor levam a sites de terceiros (precisam de internet). Estão aqui só para facilitar: o app não responde pelo conteúdo deles.</p>
    </section>
  )
}
