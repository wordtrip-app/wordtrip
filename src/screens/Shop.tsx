import { GUESS_GAME } from '../language.ts'
import MoreText from '../components/MoreText.tsx'
import Recommend from '../components/Recommend.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useMemo, useState } from 'react'
import { DictationIcon, PackCircle } from '../components/PackPicture.tsx'
import { deckPicture, packPicture } from '../components/pictures.ts'
import { InfoIcon } from '../components/Info.tsx'
import { Link, useNavigate } from 'react-router-dom'
import { packs } from '../content/index.ts'
import { LEGS } from '../content/legs.ts'
import { db, getSettings, type Purchase } from '../db/db.ts'
import { useDevMode, useDevTools } from '../dev.ts'
import { useNewLook } from '../release.ts'
import { totalKm } from '../game/progress.ts'
import { crossedOnEitherTrip, furthestLeg } from '../game/trips.ts'
import { bonusKm } from '../game/bossBonus.ts'
import { routeCities } from '../game/route.ts'
import { COMING_SOON, fmt, PACK_SIZE, shelfOrder, fuelBonus, fuelLeft, ownsPack, packSlug, SHELVES, shelfKm, shelfOnTime, SPARE_TIRE, sparesLeft } from '../game/shop.ts'
import { buyDictationPack, buyPack, buyShopDeck, buySpareTire, buyVoucher, type BuyResult } from '../shop/store.ts'
import { DECKS } from '../content/en/whoami/index.ts'
import { SHOP_DECKS, shopDeckItemId } from '../content/en/whoami/shop.ts'
import { packEntry, searchShop, type ShopEntry } from '../game/shopSearch.ts'
import { featureStatus, FEATURES, type TripState } from '../game/features.ts'
import { useTripState } from '../game/useTrip.ts'
import { DECK_VOUCHER_PRICE, deckVoucherId, deckVouchers, FEATURE_VOUCHERS } from '../game/vouchers.ts'
import { cardRecords, deckAccess, type CardRecord } from '../whoami/game.ts'
import { DICTATION_PACK_PRICE, dictationPacks, dictationPackSlug } from '../dictation/packs.ts'
import { dictationOpen } from '../dictation/store.ts'

// "Parada no posto": the convenience store of the gas station, where ⛽ buys themed word packs
// (outside the route, which is always free) and spare tires that protect the streak.

export default function Shop() {
  const navigate = useNavigate()
  const dev = useDevTools()
  const newLook = useNewLook()
  const preparing = useDevMode()
  const [message, setMessage] = useState<string | null>(null)
  const [tireOpen, setTireOpen] = useState(false)
  const tripState = useTripState()
  const data = useLiveQuery(async () => {
    const [days, purchases, cards, bosses, profile, lessons, settings] = await Promise.all([
      db.days.toArray(), db.purchases.toArray(), db.cards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), db.schoolLessons.toArray(), getSettings(),
    ])
    return { fuel: fuelLeft(days, purchases, fuelBonus(days, purchases, bosses, lessons)), km: totalKm(days, bonusKm(bosses)), purchases, cards, leg: furthestLeg(routeCities(profile?.homeCity), bosses), dictation: await dictationOpen(),
      beaten: crossedOnEitherTrip(routeCities(), bosses), picked: settings.whoAmIDecks ?? [], records: cardRecords(lessons) }
  })
  if (!data || !tripState) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { fuel, km, purchases, leg } = data
  const spares = sparesLeft(purchases)
  const dictationsLeft = dictationPacks.filter((p) => !ownsPack(p.id, purchases)).length
  const ownedCount = [...packs, ...dictationPacks].filter((p) => ownsPack(p.id, purchases)).length + SHOP_DECKS.filter((d) => ownsPack(shopDeckItemId(d.id), purchases)).length

  const explain = (result: BuyResult) =>
    result === 'no-fuel' ? 'Combustível insuficiente.' : result === 'full' ? `Você já tem ${SPARE_TIRE.max} estepes.` : result === 'owned' ? 'Você já tem este pacote.' : null

  return (
    <section className="screen shop">
      <p className="eyebrow page-title">⛽ Parada no posto</p>
      <h1 className="page-title">🏪 Lojinha do posto <InfoIcon>
        <span className="info-lines">
          <span>Toda parada para abastecer tem uma lojinha de conveniência. Aqui o combustível que você ganha rodando vira pacotes de palavras de temas que ficam fora da rota, e estepes para não perder a sequência.</span>
          <span>📦 <strong>Cada pacote tem {PACK_SIZE} palavras.</strong> Os temas grandes vêm em níveis (Saúde 1, 2, 3, 4), cada nível numa prateleira acima.</span>
          <span>A rota em si é sempre de graça, e dicas e tradução nunca custam ⛽.</span>
          <Link to="/manual?topico=painel-lojinha">📖 Ver no manual →</Link>
        </span>
      </InfoIcon></h1>

      <ShopSearch preparing={preparing} purchases={purchases} />

      <div className="shop-status">
        <div><span className="status-icon" aria-hidden="true">⛽</span><span><strong>{fmt(fuel)}</strong><small>para gastar</small></span></div>
        <button type="button" aria-expanded={tireOpen} onClick={() => setTireOpen(!tireOpen)}>
          <span className="status-icon" aria-hidden="true">{SPARE_TIRE.icon}</span>
          <span><strong>{spares} de {SPARE_TIRE.max}</strong><small>estepes</small></span>
          <span className="status-buy">{spares < SPARE_TIRE.max ? `+ ${fmt(SPARE_TIRE.price)} ⛽` : 'ⓘ'}</span>
        </button>
      </div>

      {tireOpen && (
        <div className="card shop-tire">
          <p>Imprevisto na estrada? O estepe cobre um dia sem estudo e a sua sequência de dias continua. Ele entra sozinho: no dia seguinte à falha, o app troca o pneu para você.</p>
          {spares < SPARE_TIRE.max ? (
            <BuyButton label={`Comprar estepe · ${fmt(SPARE_TIRE.price)} ⛽`} price={SPARE_TIRE.price} fuel={fuel} free={dev}
              onBuy={async () => {
                const result = await buySpareTire(dev)
                setMessage(result === 'ok' ? '🛞 Estepe guardado no motorhome!' : explain(result))
              }} />
          ) : <p className="muted">Você já tem os {SPARE_TIRE.max} estepes que cabem no motorhome.</p>}
        </div>
      )}

      {message && <p className="shop-message" role="status">{message}</p>}

      {ownedCount > 0 && (
        <Link className="shop-luggage" to="/bagageiro"><span>🧳 Bagageiro</span><small>{ownedCount} {ownedCount === 1 ? 'pacote comprado' : 'pacotes comprados'} ›</small></Link>
      )}

      {SHELVES.map((shelf) => {
        const early = !dev && !shelfOnTime(shelf.shelf, leg, km)
        // Packs still being prepared (devOnly) only show in developer mode.
        const all = packs.filter((p) => p.shelf === shelf.shelf && (preparing || !p.devOnly))
        // Bought packs leave the shelf and go to the Bagageiro.
        const allDecks = SHOP_DECKS.filter((d) => d.shelf === shelf.shelf && (preparing || !d.devOnly))
        // Packs and Who am I? decks together, by theme and level (Animais 1, Animais 2, Esportes 1…).
        const items = shelfOrder([
          ...all.filter((p) => !ownsPack(p.id, purchases)).map((pack) => ({ kind: 'pack' as const, theme: pack.theme, pack })),
          ...allDecks.filter((d) => !ownsPack(shopDeckItemId(d.id), purchases)).map((deck) => ({ kind: 'deck' as const, theme: deck.theme, deck })),
        ])
        const legInfo = LEGS.find((l) => l.cefr === shelf.opensAt)
        return (
          <details key={shelf.shelf} className="card shelf">
            <ShelfSummary icon={shelf.icon} name={shelf.name} detail={`${countOf(items.length, 'pacote')} · ${fmt(shelf.price)} ⛽ cada`} />
            {early && <Recommend when={`chegar ao trecho ${shelf.opensAt}${legInfo ? ` (${legInfo.name})` : ''} ou ter ${fmt(shelfKm(shelf.shelf))} km`} why="As palavras destes pacotes são de um nível mais avançado." />}
            {items.length > 0 && (
              <ul className="packs">
                {items.map((item) => item.kind === 'pack' ? (
                  <li key={item.pack.id} id={shelfItemId(item.pack.id)} className="pack">
                    <ShelfItemHead id={item.pack.id} icon={item.pack.icon} item={item.pack} newLook={newLook} />
                    <MoreText className="pack-about">{item.pack.about}</MoreText>
                    <div className="pack-actions">
                      <BuyButton label={`Comprar · ${fmt(shelf.price)} ⛽`} price={shelf.price} fuel={fuel} free={dev}
                        onBuy={async () => {
                          const result = await buyPack(item.pack, dev)
                          if (result === 'ok') navigate(`/loja/${packSlug(item.pack)}`)
                          else setMessage(explain(result))
                        }} />
                      <Link className="button" to={`/loja/${packSlug(item.pack)}`}>Ver as palavras</Link>
                    </div>
                  </li>
                ) : (
                  <li key={item.deck.id} id={shelfItemId(item.deck.id)} className="pack">
                    <ShelfItemHead id={item.deck.id} icon={item.deck.icon} item={item.deck} newLook={newLook} deck />
                    <MoreText className="pack-about">{item.deck.about}</MoreText>
                    <div className="pack-actions">
                      <BuyButton label={`Comprar · ${fmt(shelf.price)} ⛽`} price={shelf.price} fuel={fuel} free={dev}
                        onBuy={async () => {
                          const result = await buyShopDeck(item.deck.id, shelf.price, dev)
                          if (result === 'ok') navigate(`/baralho/${item.deck.id}`)
                          else setMessage(explain(result))
                        }} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {all.length + allDecks.length > 0 && items.length === 0 && <p className="muted">Você já tem todos os pacotes desta prateleira. Eles estão no 🧳 Bagageiro.</p>}
            {COMING_SOON[shelf.shelf].length > 0 && <p className="muted">Em breve: {[...COMING_SOON[shelf.shelf]].sort((a, b) => a.localeCompare(b, 'pt')).join(', ')}.</p>}
          </details>
        )
      })}

      {(dev || tripState.trip.license) && (
        <VipShelf fuel={fuel} dev={dev} purchases={purchases} trip={tripState.trip} beaten={data.beaten} picked={data.picked} records={data.records}
          onBought={(result, to) => (result === 'ok' ? navigate(to) : setMessage(explain(result)))} />
      )}

      {dictationPacks.length > 0 && <details className="card shelf">
        <ShelfSummary icon="🎧" name="Ditados temáticos" detail={`${countOf(dictationsLeft, 'ditado')} · ${fmt(DICTATION_PACK_PRICE)} ⛽ cada`} />
        <MoreText className="">Vinte frases de uma situação da viagem, lidas em voz alta para você escrever. Cada rodada traz 10 frases, começando pelas que você ainda não domina.</MoreText>
        {dictationsLeft === 0 && <p className="muted">Você já tem todos os ditados. Eles estão no 🧳 Bagageiro.</p>}
        {dictationsLeft > 0 && (
          <ul className="packs">
            {dictationPacks.filter((p) => !ownsPack(p.id, purchases)).sort((a, b) => a.name.localeCompare(b.name, 'pt')).map((pack) => {
              const link = `/ditado?pacote=${dictationPackSlug(pack)}`
              return (
                <li key={pack.id} id={shelfItemId(pack.id)} className="pack">
                  <p className="pack-title"><DictationIcon pack={pack} look="shelf" /> <strong>{pack.name}</strong> <span className="muted">· {pack.sentences.length} frases</span></p>
                  <p>{pack.about}</p>
                  <BuyButton label={`Comprar · ${fmt(DICTATION_PACK_PRICE)} ⛽`} price={DICTATION_PACK_PRICE} fuel={fuel} free={dev}
                    onBuy={async () => {
                      const result = await buyDictationPack(pack, dev)
                      if (result === 'ok') navigate(link)
                      else setMessage(explain(result))
                    }} />
                </li>
              )
            })}
          </ul>
        )}
      </details>}
    </section>
  )
}

const countOf = (n: number, noun: string) => (n === 0 ? `nenhum ${noun} à venda` : `${n} ${noun}${n === 1 ? '' : 's'}`)

/** The closed look of a shelf: its icon, its name and a small line with how many are for sale and the price. */
function ShelfSummary({ icon, name, detail }: { icon: string; name: string; detail: string }) {
  return <summary><span className="shelf-icon" aria-hidden="true">{icon}</span><h2>{name}<small>{detail}</small></h2></summary>
}

const shelfItemId = (id: string) => `shelf-item-${id.replace(/:/g, '-')}`

/** Opens the shelf of an item and brings the item into view. */
function showOnShelf(id: string) {
  const item = document.getElementById(shelfItemId(id))
  const shelf = item?.closest('details')
  if (shelf) shelf.open = true
  item?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

/** Type a word to learn, or a theme, in either language: the packs that have it show up on every letter. */
function ShopSearch({ preparing, purchases }: { preparing: boolean; purchases: Purchase[] }) {
  const [query, setQuery] = useState('')
  const entries = useMemo((): ShopEntry[] => [
    ...packs.filter((p) => preparing || !p.devOnly).map(packEntry),
    ...SHOP_DECKS.filter((d) => preparing || !d.devOnly).map((d) => ({ kind: 'deck' as const, id: d.id, icon: d.icon, name: d.name, titles: [d.theme, d.title, d.subtitle], words: [] })),
    ...dictationPacks.map((p) => ({ kind: 'dictation' as const, id: p.id, icon: p.icon, name: `Ditado · ${p.name}`, titles: [p.name], words: [] })),
  ], [preparing])
  const found = searchShop(query, entries)
  const owned = (e: ShopEntry) => ownsPack(e.kind === 'deck' ? shopDeckItemId(e.id) : e.id, purchases)
  return (
    <div className="shop-search">
      <form className="search" onSubmit={(e) => e.preventDefault()}>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="🔎 Procurar palavra ou tema"
          aria-label="Buscar pacote por palavra ou tema" autoCapitalize="off" autoCorrect="off" spellCheck={false} />
      </form>
      {query.trim() && (
        <div className="card suggestions">
          {found.map(({ entry, word }) => {
            const text = <><strong>{entry.icon} {entry.name}</strong>{owned(entry) && <span className="muted"> · 🧳 já é seu</span>}
              {word && <span className="muted shop-hit-word">ensina <strong>{word.lemma}</strong>{word.translationPt && ` (${word.translationPt})`}</span>}</>
            const to = entry.kind === 'pack' ? `/loja/${entry.id.replace(/^[a-z]+:pack:/, '')}`
              : !owned(entry) ? undefined
              : entry.kind === 'deck' ? `/baralho/${entry.id}` : `/ditado?pacote=${dictationPackSlug(dictationPacks.find((p) => p.id === entry.id)!)}`
            return to ? <Link key={entry.id} className="suggestion" to={to}>{text}</Link>
              : <button key={entry.id} type="button" className="suggestion" onClick={() => showOnShelf(entry.id)}>{text}</button>
          })}
          {found.length === 0 && <p className="muted">Nenhum pacote com essa palavra por enquanto. Ela pode estar na rota: procure no <Link to={`/dicionario/${encodeURIComponent(query.trim())}`}>📖 Dicionário</Link>.</p>}
        </div>
      )}
    </div>
  )
}

/**
 * The top of a pack or deck on the shelf: its picture (developer mode, while the pictures come with
 * the illustrated map) or its emoji, beside three lines: theme and level, title and subtitle.
 */
function ShelfItemHead({ id, icon, item, newLook, deck = false }: { id: string; icon: string; item: { name: string; theme: string; title: string; subtitle: string }; newLook: boolean; deck?: boolean }) {
  const picture = newLook && (deck ? deckPicture(id) : packPicture(id))
  return (
    <div className="pack-head">
      {picture ? <PackCircle packId={id} name={item.name} look="shelf" deck={deck} /> : <span className="pack-icon" aria-hidden="true">{icon}</span>}
      <div className="pack-lines">
        <span className="pack-theme">{item.theme}</span>
        <strong className="pack-name">{item.title}</strong>
        <span className="pack-subtitle">{item.subtitle}</span>
      </div>
    </div>
  )
}

/**
 * 🎫 VIP: vouchers that open the Rádio or the Who am I? before their map milestone, and then
 * single Who am I? decks. A voucher leaves the shelf once what it opens is open.
 */
function VipShelf({ fuel, dev, purchases, trip, beaten, picked, records, onBought }: {
  fuel: number; dev: boolean; purchases: Purchase[]; trip: TripState; beaten: Set<string>; picked: string[]; records: Map<string, CardRecord>
  onBought: (result: BuyResult, to: string) => void
}) {
  const parts = FEATURE_VOUCHERS.filter((v) => featureStatus(v.feature, trip) !== 'open')
  const gameOpen = featureStatus('whoami', trip) === 'open'
  const access = deckAccess(beaten, picked, false, DECKS, deckVouchers(purchases), records)
  const decks = gameOpen ? DECKS.filter((d) => d.cards.length > 0 && !access.open.has(d.id)) : []
  const soon = gameOpen ? DECKS.filter((d) => !d.cards.length).map((d) => d.name).sort((a, b) => a.localeCompare(b, 'pt')) : []
  return (
    <details className="card shelf">
      <ShelfSummary icon="🎫" name="VIP" detail="vouchers que abrem peças antes da hora" />
      <MoreText className="">Quer abrir uma peça antes da hora? Troque ⛽ por um voucher. Sem voucher, ela abre normalmente pelo mapa.</MoreText>
      {parts.length + decks.length > 0 && (
        <ul className="packs">
          {parts.map((v) => (
            <li key={v.id} className="pack">
              <p className="pack-title"><span className="pack-icon" aria-hidden="true">{v.icon}</span> <strong>{v.name}</strong></p>
              <p>{v.about}</p>
              <div className="pack-actions">
                <BuyButton label={`Comprar · ${fmt(v.price)} ⛽`} price={v.price} fuel={fuel} free={dev}
                  onBuy={async () => onBought(await buyVoucher(v.id, v.price, dev), FEATURES.find((f) => f.id === v.feature)!.to)} />
              </div>
            </li>
          ))}
          {decks.map((d) => (
            <li key={d.id} className="pack">
              <p className="pack-title"><span className="pack-icon" aria-hidden="true">{d.icon}</span> <strong>Baralho {d.name}</strong> <span className="muted">· {d.cards.length} cartas</span></p>
              <p>Abre o baralho no 🕵️ {GUESS_GAME} sem esperar a próxima escolha do mapa.</p>
              <div className="pack-actions">
                <BuyButton label={`Comprar · ${fmt(DECK_VOUCHER_PRICE)} ⛽`} price={DECK_VOUCHER_PRICE} fuel={fuel} free={dev}
                  onBuy={async () => onBought(await buyVoucher(deckVoucherId(d.id), DECK_VOUCHER_PRICE, dev), `/who-am-i?baralho=${d.id}`)} />
              </div>
            </li>
          ))}
        </ul>
      )}
      {parts.length + decks.length === 0 && <p className="muted">{gameOpen && !soon.length ? 'Você já abriu tudo o que a VIP tem.' : 'Nada para abrir agora: as peças desta prateleira já estão no seu painel.'}</p>}
      {soon.length > 0 && <p className="muted">Em breve: {soon.join(', ')}.</p>}
    </details>
  )
}

/** Buy button with a confirmation step; when there is not enough ⛽ it says how much is missing. */
export function BuyButton({ label, price, fuel, onBuy, free = false }: { label: string; price: number; fuel: number; onBuy: () => Promise<void>; free?: boolean }) {
  const [confirming, setConfirming] = useState(false)
  if (free) return <button className="primary" onClick={() => void onBuy()}>🛠️ Pegar grátis (modo desenvolvedor)</button>
  if (fuel < price) return <span className="button disabled" aria-disabled="true">{label} · faltam {fmt(price - fuel)} ⛽</span>
  if (!confirming) return <button className="primary" onClick={() => setConfirming(true)}>{label}</button>
  return (
    <div className="buy-confirm">
      <p>Gastar <strong>{fmt(price)} ⛽</strong>? Vão sobrar {fmt(fuel - price)} ⛽.</p>
      <div className="row">
        <button className="primary" onClick={() => { setConfirming(false); void onBuy() }}>Sim, comprar</button>
        <button onClick={() => setConfirming(false)}>Cancelar</button>
      </div>
    </div>
  )
}
