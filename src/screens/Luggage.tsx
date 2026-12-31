import { fmtPct } from '../game/score.ts'
import MoreText from '../components/MoreText.tsx'
import { DictationIcon, PackCircle } from '../components/PackPicture.tsx'
import { useNewLook } from '../release.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import StackedBar from '../components/StackedBar.tsx'
import { packs } from '../content/index.ts'
import { db } from '../db/db.ts'
import { ownsPack, packBossId, packProgress, packSlug, SHELVES } from '../game/shop.ts'
import { bestPct } from '../game/testStats.ts'
import { dictationPacks, dictationPackSlug } from '../dictation/packs.ts'
import { SHOP_DECKS, shopDeckItemId } from '../content/en/whoami/shop.ts'
import { cardRecords, deckCeiling, deckMedal, deckScore } from '../whoami/game.ts'

// "Bagageiro do motorhome": the packs already bought, taken off the shop shelves and kept here,
// grouped by the same shelves (all folded on entry, with a count beside each title).

export default function Luggage() {
  const newLook = useNewLook()
  const data = useLiveQuery(async () => {
    const [purchases, cards, attempts, lessons] = await Promise.all([db.purchases.toArray(), db.cards.toArray(), db.bossAttempts.toArray(), db.schoolLessons.toArray()])
    return { purchases, cards, attempts, records: cardRecords(lessons) }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { purchases, cards, attempts, records } = data
  const byName = <T extends { name: string }>(a: T, b: T) => a.name.localeCompare(b.name, 'pt')
  const groups = SHELVES.map((shelf, index) => ({
    shelf, index,
    owned: packs.filter((p) => p.shelf === shelf.shelf && ownsPack(p.id, purchases)).sort(byName),
    decks: SHOP_DECKS.filter((d) => d.shelf === shelf.shelf && ownsPack(shopDeckItemId(d.id), purchases)),
  })).filter((g) => g.owned.length + g.decks.length > 0)
  const dictations = dictationPacks.filter((p) => ownsPack(p.id, purchases)).sort(byName)

  return (
    <section className="screen">
      <p className="eyebrow">🏪 Lojinha do posto</p>
      <h1>🧳 Bagageiro</h1>
      <MoreText className="">Os pacotes que você já comprou ficam guardados aqui, no bagageiro do motorhome, separados pelas mesmas prateleiras da lojinha.</MoreText>

      {groups.length === 0 && dictations.length === 0 && (
        <p className="muted">O bagageiro ainda está vazio. Quando você comprar um pacote na lojinha, ele vem para cá.</p>
      )}

      {groups.map(({ shelf, index, owned, decks }) => (
        <details key={shelf.shelf} className="card shelf">
          <summary><h2>Prateleira {index + 1} · {shelf.icon} {shelf.name} <span className="muted">· {owned.length + decks.length} {owned.length + decks.length === 1 ? 'pacote' : 'pacotes'}</span></h2></summary>
          <ul className="packs">
            {owned.map((pack) => {
              const progress = packProgress(pack, cards, attempts)
              const bossId = packBossId(pack.id)
              const best = attempts.some((a) => a.phaseId === bossId && a.passed) ? bestPct(bossId, attempts) : undefined
              return (
                <li key={pack.id} className="pack">
                  <p className="pack-title">{newLook && <PackCircle packId={pack.id} name={pack.name} look={best !== undefined ? 'beaten' : 'owned'} />}<span className="pack-icon" aria-hidden="true">{pack.icon}</span> <strong>{pack.name}</strong></p>
                  {best !== undefined && <p className="pack-medal muted">🥇 melhor nota {fmtPct(best)}</p>}
                  <StackedBar counts={progress.counts} total={progress.total} firm={progress.firm} />
                  <Link className="button primary owned" to={`/loja/${packSlug(pack)}`}>🏪 Abrir o pacote <span className="on-primary-muted">· {progress.studied} de {progress.total}</span></Link>
                </li>
              )
            })}
            {decks.map((deck) => {
              const score = deckScore(deck, records)
              const medal = deckMedal(score, deck)
              const played = deck.cards.filter((c) => records.has(c.id)).length
              return (
                <li key={deck.id} className="pack">
                  <p className="pack-title">{newLook && <PackCircle packId={deck.id} name={deck.name} look={medal ? 'beaten' : 'owned'} deck />}<span className="pack-icon" aria-hidden="true">{deck.icon}</span> <strong>{deck.name}</strong></p>
                  <p className="pack-medal muted">{medal ? `${medal} ` : ''}{score} de {deckCeiling(deck)} pontos</p>
                  <Link className="button primary owned" to={`/baralho/${deck.id}`}>🕵️ {newLook ? 'Abrir' : 'Jogar'} o baralho <span className="on-primary-muted">· {played} de {deck.cards.length}</span></Link>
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
                <p className="pack-title"><DictationIcon pack={pack} look="owned" /> <strong>{pack.name}</strong> <span className="muted">· {pack.sentences.length} frases</span></p>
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
