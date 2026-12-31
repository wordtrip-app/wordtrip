import { GUESS_GAME } from '../language.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import Fold from './Fold.tsx'
import { useNewLook } from '../release.ts'
import { db } from '../db/db.ts'
import { contentSenseIds, contentStats, fmtCount } from '../content/stats.ts'
import { ownVocabulary } from '../game/vocabulary.ts'

// 📚 Tamanho do vocabulário (Dashboard): how many words, cards and sentences the app brings, by
// part of the trip, plus the learner's own decks and songs when there are any.

const cardsText = (n: number) => `${fmtCount(n)} ${n === 1 ? 'card' : 'cards'}`

export default function VocabularySize() {
  const data = useLiveQuery(async () => {
    const [detours, entries, cards] = await Promise.all([db.detours.toArray(), db.explorer.toArray(), db.cards.toArray()])
    const ids = contentSenseIds()
    return { own: ownVocabulary(detours, entries), studied: cards.filter((c) => ids.has(c.senseId)).length }
  })
  const s = contentStats(useNewLook())
  const own = data?.own
  return (
    <Fold title="📚 Tamanho do vocabulário" info="Quantas palavras, cards e frases o WordTrip traz, contados do próprio app: crescem sozinhos a cada cidade ou pacote novo. Cada card é um significado de uma palavra. Embaixo, os cards que você mesmo montou no Porta-luvas e no Rádio.">
      <div className="stat-tiles">
        <div className="stat-tile"><span className="stat-number">{fmtCount(s.total.words)}</span><span>palavras</span></div>
        <div className="stat-tile"><span className="stat-number">{fmtCount(s.total.cards)}</span><span>cards</span></div>
        <div className="stat-tile"><span className="stat-number">{fmtCount(s.total.sentences)}</span><span>frases</span></div>
      </div>
      <details className="month-group">
        <summary><span className="summary-line"><span>🗺️ Mapa · {s.route.cities} cidades</span><span className="muted">{cardsText(s.route.cards)}</span></span></summary>
        <table className="vocab-table"><tbody>
          {s.route.legs.map((leg) => (
            <tr key={leg.cefr}><td>{leg.cefr} · {leg.name}</td><td className="vocab-n"><strong>{fmtCount(leg.cards)}</strong> cards · {fmtCount(leg.sentences)} frases</td></tr>
          ))}
        </tbody></table>
      </details>
      <details className="month-group">
        <summary><span className="summary-line"><span>🏪 Lojinha · {s.shop.packs} pacotes</span><span className="muted">{cardsText(s.shop.cards)}</span></span></summary>
        <table className="vocab-table"><tbody>
          {s.shop.shelves.map((shelf) => (
            <tr key={shelf.shelf}><td>{shelf.icon} {shelf.name} · {shelf.packs} {shelf.packs === 1 ? 'pacote' : 'pacotes'}</td><td className="vocab-n"><strong>{fmtCount(shelf.cards)}</strong> cards · {fmtCount(shelf.sentences)} frases</td></tr>
          ))}
          <tr><td>🎧 Ditados temáticos · {s.dictations.packs}</td><td className="vocab-n"><strong>{fmtCount(s.dictations.sentences)}</strong> frases</td></tr>
        </tbody></table>
      </details>
      <details className="month-group">
        <summary><span className="summary-line"><span>🚗 Autoescola · {s.school.trails} trilhas</span><span className="muted">{cardsText(s.school.wildcardCards)}</span></span></summary>
        <table className="vocab-table"><tbody>
          <tr><td>🃏 Palavras-coringa</td><td className="vocab-n"><strong>{fmtCount(s.school.wildcardCards)}</strong> cards · {fmtCount(s.school.wildcardSentences)} frases</td></tr>
          {s.school.whoamiDecks > 0 && <tr><td>🕵️ {GUESS_GAME} · {s.school.whoamiDecks} {s.school.whoamiDecks === 1 ? 'baralho' : 'baralhos'}</td><td className="vocab-n"><strong>{fmtCount(s.school.whoamiCards)}</strong> cartas</td></tr>}
        </tbody></table>
      </details>
      {own && (own.decks > 0 || own.songs > 0) && (
        <>
          <p className="vocab-label">Seus cards</p>
          <table className="vocab-table"><tbody>
            {own.decks > 0 && <tr><td>🧤 Porta-luvas · {own.decks} {own.decks === 1 ? 'baralho' : 'baralhos'}</td><td className="vocab-n"><strong>{fmtCount(own.deckCards)}</strong> cards</td></tr>}
            {own.songs > 0 && <tr><td>📻 Rádio · {own.songs} {own.songs === 1 ? 'música' : 'músicas'}</td><td className="vocab-n"><strong>{fmtCount(own.songCards)}</strong> cards</td></tr>}
          </tbody></table>
        </>
      )}
      {data && data.studied > 0 && <p className="muted">Você já estudou {fmtCount(data.studied)} desses cards ({Math.max(1, Math.round((data.studied / s.total.cards) * 100))}%).</p>}
    </Fold>
  )
}
