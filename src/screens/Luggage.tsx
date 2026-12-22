import MoreText from '../components/MoreText.tsx'
import { PackCircle } from '../components/PackPicture.tsx'
import { useDevMode } from '../dev.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import StackedBar from '../components/StackedBar.tsx'
import { packs } from '../content/index.ts'
import { db } from '../db/db.ts'
import { ownsPack, packBossId, packProgress, packSlug, SHELVES } from '../game/shop.ts'
import { bestPct } from '../game/testStats.ts'
import { dictationPacks, dictationPackSlug } from '../dictation/packs.ts'

// "Bagageiro do motorhome": the packs already bought, taken off the shop shelves and kept here,
// grouped by the same shelves (all folded on entry, with a count beside each title).

export default function Luggage() {
  const dev = useDevMode()
  const data = useLiveQuery(async () => {
    const [purchases, cards, attempts] = await Promise.all([db.purchases.toArray(), db.cards.toArray(), db.bossAttempts.toArray()])
    return { purchases, cards, attempts }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { purchases, cards, attempts } = data
  const byName = <T extends { name: string }>(a: T, b: T) => a.name.localeCompare(b.name, 'pt')
  const groups = SHELVES.map((shelf, index) => ({ shelf, index, owned: packs.filter((p) => p.shelf === shelf.shelf && ownsPack(p.id, purchases)).sort(byName) }))
    .filter((g) => g.owned.length > 0)
  const dictations = dictationPacks.filter((p) => ownsPack(p.id, purchases)).sort(byName)

  return (
    <section className="screen">
      <p className="eyebrow">🏪 Lojinha do posto</p>
      <h1>🧳 Bagageiro</h1>
      <MoreText className="">Os pacotes que você já comprou ficam guardados aqui, no bagageiro do motorhome, separados pelas mesmas prateleiras da lojinha.</MoreText>

      {groups.length === 0 && dictations.length === 0 && (
        <p className="muted">O bagageiro ainda está vazio. Quando você comprar um pacote na lojinha, ele vem para cá.</p>
      )}

      {groups.map(({ shelf, index, owned }) => (
        <details key={shelf.shelf} className="card shelf">
          <summary><h2>Prateleira {index + 1} · {shelf.icon} {shelf.name} <span className="muted">· {owned.length} {owned.length === 1 ? 'pacote' : 'pacotes'}</span></h2></summary>
          <ul className="packs">
            {owned.map((pack) => {
              const progress = packProgress(pack, cards, attempts)
              const bossId = packBossId(pack.id)
              const best = attempts.some((a) => a.phaseId === bossId && a.passed) ? bestPct(bossId, attempts) : undefined
              return (
                <li key={pack.id} className="pack">
                  <p className="pack-title">{dev && <PackCircle packId={pack.id} name={pack.name} look={best !== undefined ? 'beaten' : 'owned'} />}<span className="pack-icon" aria-hidden="true">{pack.icon}</span> <strong>{pack.name}</strong></p>
                  {best !== undefined && <p className="pack-medal muted">🥇 melhor nota {best}%</p>}
                  <StackedBar counts={progress.counts} total={progress.total} firm={progress.firm} />
                  <Link className="button primary owned" to={`/loja/${packSlug(pack)}`}>🏪 Abrir o pacote <span className="on-primary-muted">· {progress.studied} de {progress.total}</span></Link>
                </li>
              )
            })}
          </ul>
        </details>
      ))}

      {dictations.length > 0 && (
        <details className="card shelf">
          <summary><h2>🎧 Ditados temáticos <span className="muted">· {dictations.length} {dictations.length === 1 ? 'ditado' : 'ditados'}</span></h2></summary>
          <ul className="packs">
            {dictations.map((pack) => (
              <li key={pack.id} className="pack">
                <p className="pack-title"><span className="pack-icon" aria-hidden="true">{pack.icon}</span> <strong>{pack.name}</strong> <span className="muted">· {pack.sentences.length} frases</span></p>
                <Link className="button primary owned" to={`/ditado?pacote=${dictationPackSlug(pack)}`}>🎧 Fazer o ditado</Link>
              </li>
            ))}
          </ul>
        </details>
      )}

      <Link className="button" to="/loja">Voltar à lojinha</Link>
    </section>
  )
}
