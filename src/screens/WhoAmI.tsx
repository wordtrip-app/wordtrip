import { useEffect, useState, type ReactNode } from 'react'
import { InfoIcon } from '../components/Info.tsx'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import PageCover from '../components/PageCover.tsx'
import { openAtTop } from '../components/scrollToReveal.ts'
import { PlayedCardPicture, TurnedCardPicture } from '../components/GameCardPicture.tsx'
import { TrailConquest } from '../components/Achievement.tsx'
import MoreText from '../components/MoreText.tsx'
import { deckPicture } from '../components/pictures.ts'
import { PackCircle, type PackLook } from '../components/PackPicture.tsx'
import { db, getSettings } from '../db/db.ts'
import { useDevTools } from '../dev.ts'
import { useNewLook } from '../release.ts'
import { useAllPartsOpen } from '../devSim.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { markExerciseDone } from '../study/practice.ts'
import { playCorrect, playWrong } from '../audio/effects.ts'
import AudioPair from '../components/AudioPair.tsx'
import { useAccent } from '../favorites/useAccent.ts'
import { canSpeak, speak } from '../study/speech.ts'
import { answerIpa } from '../whoami/ipa.ts'
import { byLanguage, COURSE, GUESS_GAME } from '../language.ts'
import { DECKS, deckById } from '../content/en/whoami/index.ts'
import { ownedShopDecks, SHOP_DECKS, type ShopDeck } from '../content/en/whoami/shop.ts'
import { SHELVES } from '../game/shop.ts'
import { crossedOnEitherTrip } from '../game/trips.ts'
import { routeCities } from '../game/route.ts'
import {
  CARD_POINTS, cardRecords, CLUE_COST, deckAccess, deckCeiling, deckMedal, deckScore, isLost, isRightGuess, MAX_WRONG, medalLine,
  milestoneCityNumber, REPLAY_DAYS, roundCards, scoresAgainAt, shuffledOrder, winPoints, WRONG_COST, type CardRecord, type WhoAmICard, type WhoAmIDeck,
} from '../whoami/game.ts'
import { lostMessage, wrongMessage } from '../whoami/messages.ts'
import { finishCard, pickDeck } from '../whoami/store.ts'
import { deckVouchers } from '../game/vouchers.ts'

// 🕵️ Who am I?: the decks page and a round of cards. URLs: /who-am-i · ?baralho=places.
// Decks bought at the shop play at /baralho/<id>, outside the gate of the game (they open at once).
// Developer mode (with the illustrated map): each open deck first shows its own page, like a shop
// pack, and the round starts at ?jogar=1.

export default function WhoAmI() {
  useActiveTime(true)
  const [params] = useSearchParams()
  const deck = deckById(params.get('baralho') ?? '')
  const data = useLiveQuery(async () => {
    const [lessons, attempts, settings, purchases] = await Promise.all([db.schoolLessons.toArray(), db.bossAttempts.toArray(), getSettings(), db.purchases.toArray()])
    return { records: cardRecords(lessons), beaten: crossedOnEitherTrip(routeCities(), attempts), picked: settings.whoAmIDecks ?? [], vouchers: deckVouchers(purchases), bought: purchases.map((p) => p.itemId) }
  })
  const dev = useDevTools()
  const newLook = useNewLook()
  const allOpen = useAllPartsOpen()
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const access = deckAccess(data.beaten, data.picked, allOpen, DECKS, data.vouchers, data.records)
  if (deck && deck.cards.length && access.open.has(deck.id)) {
    const page = `/who-am-i?baralho=${deck.id}`
    if (newLook && params.get('jogar') !== '1') return <DeckPage deck={deck} records={data.records} play={`${page}&jogar=1`} back="/who-am-i" backLabel="Voltar aos baralhos" />
    return <Round key={deck.id} deck={deck} records={data.records} back={newLook ? page : '/who-am-i'} backLabel={newLook ? 'Voltar ao baralho' : 'Voltar aos baralhos'} />
  }
  return <Decks records={data.records} access={access} shopDecks={ownedShopDecks(data.bought, dev)} />
}

/** A deck bought at the shop: /baralho/countries-1. */
export function ShopDeckRound() {
  useActiveTime(true)
  const { id } = useParams()
  const [params] = useSearchParams()
  const dev = useDevTools()
  const newLook = useNewLook()
  const deck = SHOP_DECKS.find((d) => d.id === id)
  const data = useLiveQuery(async () => {
    const [lessons, purchases] = await Promise.all([db.schoolLessons.toArray(), db.purchases.toArray()])
    return { records: cardRecords(lessons), bought: purchases.map((p) => p.itemId) }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  if (!deck || !ownedShopDecks(data.bought, dev).includes(deck)) {
    return (
      <section className="screen">
        <h1>🕵️ Baralho da lojinha</h1>
        <p className="muted">Este baralho ainda não está no seu bagageiro. Ele fica à venda na lojinha do posto.</p>
        <Link className="button primary" to="/loja">🏪 Ir à lojinha</Link>
      </section>
    )
  }
  const page = `/baralho/${deck.id}`
  if (newLook && params.get('jogar') !== '1') return <DeckPage deck={deck} records={data.records} eyebrow={`🏪 Lojinha do posto · ${shelfLabel(deck)}`} play={`${page}?jogar=1`} back="/bagageiro" backLabel="Voltar ao 🧳 Bagageiro" />
  return <Round key={deck.id} deck={deck} records={data.records} back={newLook ? page : '/bagageiro'} backLabel={newLook ? 'Voltar ao baralho' : 'Voltar ao bagageiro'} />
}

/** "🧃 Básicos" for the shelf of a shop deck. */
const shelfLabel = (deck: ShopDeck) => {
  const shelf = SHELVES.find((s) => s.shelf === deck.shelf)
  return shelf ? `${shelf.icon} ${shelf.name}` : ''
}

function Decks({ records, access, shopDecks }: { records: Map<string, CardRecord>; access: ReturnType<typeof deckAccess>; shopDecks: ShopDeck[] }) {
  const [confirm, setConfirm] = useState<string | null>(null)
  const choosable = (d: WhoAmIDeck) => access.choosable.includes(d.id) && d.cards.length > 0
  const next = access.nextChoiceAt ? `na cidade ${milestoneCityNumber(access.nextChoiceAt)}` : undefined
  return (
    <section className="screen">
      <p className="eyebrow page-title">🚗 Autoescola</p>
      <h1 className="page-title">🕵️ {GUESS_GAME} <InfoIcon>Descubra quem é a carta com o mínimo de pistas em {COURSE.name}. A carta vale 10: a 1ª pista é grátis, cada pista a mais tira 1 e cada palpite errado tira 2. O placar do baralho soma a melhor marca de cada carta (até 300), e uma carta só melhora a marca 7 dias depois. 🥇 210 · 🥈 150 · 🥉 90.</InfoIcon></h1>
      <MoreText>
        Descubra quem é a carta com o mínimo de pistas em {COURSE.name}. São 10 pistas escondidas atrás de números, embaralhadas a cada vez:
        toque num número, leia a pista e tente responder ou abra outra. Cada carta vale até {CARD_POINTS} km e {CARD_POINTS} ⛽: a 1ª
        pista é grátis, cada pista a mais tira {CLUE_COST} e cada palpite errado tira {WRONG_COST}. Com {MAX_WRONG} erros ou 0 pontos, a carta é perdida.
      </MoreText>
      <TrailConquest id="whoami" />
      {DECKS.some(choosable) && (
        <div className="tip">🎁 Você ganhou {access.choices === 1 ? '1 baralho' : `${access.choices} baralhos`} no mapa: toque no que está com 🔓 para abrir.</div>
      )}
      {DECKS.map((d) => {
        const open = access.open.has(d.id)
        const score = deckScore(d, records)
        const played = d.cards.filter((c) => records.has(c.id)).length
        const medal = deckMedal(score, d)
        const detail = !d.cards.length ? '🚧 Em breve'
          : open ? `${medal ? `${medal} ` : ''}${score} de ${deckCeiling(d)} · ${played} de ${d.cards.length} cartas jogadas`
          : choosable(d) ? '🔓 Toque para abrir este'
          : `🔒 ${next ? `Próximo baralho ${next}` : 'Abre depois dos outros'}`
        const icon = <DeckIcon id={d.id} name={d.name} icon={d.icon} look={open && d.cards.length ? (medal ? 'beaten' : 'owned') : 'shelf'} />
        const text = <><strong>{d.name}</strong><span className="muted">{detail}</span></>
        if (open && d.cards.length) return <div key={d.id} className="whoami-deck">{icon}<Link className="whoami-deck-text" to={`/who-am-i?baralho=${d.id}`}>{text}</Link></div>
        if (choosable(d)) {
          return (
            <div key={d.id} className="whoami-deck-wrap">
              <div className="whoami-deck">{icon}<button className="whoami-deck-text" onClick={() => setConfirm(confirm === d.id ? null : d.id)}>{text}</button></div>
              {confirm === d.id && (
                <div className="card">
                  <p>Abrir <strong>{d.name}</strong> com esta escolha? Não dá para trocar depois.</p>
                  <div className="row">
                    <button className="primary inline" onClick={() => void pickDeck(d.id).then(() => setConfirm(null))}>Abrir</button>
                    <button className="button" onClick={() => setConfirm(null)}>Cancelar</button>
                  </div>
                </div>
              )}
            </div>
          )
        }
        return <div key={d.id} className="whoami-deck locked">{icon}<span className="whoami-deck-text">{text}</span></div>
      })}
      {shopDecks.length > 0 && (
        <>
          <h2>🏪 Baralhos da lojinha</h2>
          {shopDecks.map((d) => {
            const score = deckScore(d, records)
            const played = d.cards.filter((c) => records.has(c.id)).length
            const medal = deckMedal(score, d)
            return (
              <div key={d.id} className="whoami-deck">
                <DeckIcon id={d.id} name={d.name} icon={d.icon} look={medal ? 'beaten' : 'owned'} />
                <Link className="whoami-deck-text" to={`/baralho/${d.id}`}><strong>{d.name}</strong><span className="muted">{shelfLabel(d)} · {medal ? `${medal} ` : ''}{score} de {deckCeiling(d)} · {played} de {d.cards.length} cartas jogadas</span></Link>
              </div>
            )
          })}
        </>
      )}
      <p className="muted whoami-note">
        {medalLine({ cards: DECKS[0].cards }).map((m) => `${m.medal} ${m.points}`).join(' · ')} pontos num baralho de 30 cartas. Carta já jogada só melhora a
        marca depois de {REPLAY_DAYS} dias; antes disso é treino, sem km. Baralhos novos: um a cada 6 cidades do B2 (56, 62, 68, 74 e 80). Objetos de casa é o segundo, {DECKS.at(-1)?.name} o último, e a ordem dos outros é você que escolhe.
      </p>
    </section>
  )
}

type Play = { order: number[]; opened: number[]; wrong: string[]; status: 'playing' | 'won' | 'lost'; km: number
  /** What the app said about the last wrong guess. */
  message?: string }

const newPlay = (): Play => ({ order: shuffledOrder(), opened: [], wrong: [], status: 'playing', km: 0 })

function Round({ deck, records, back, backLabel }: { deck: WhoAmIDeck; records: Map<string, CardRecord>; back: string; backLabel: string }) {
  // The round is drawn once, when it starts, so saving a card does not reshuffle it.
  const [round, setRound] = useState(() => roundCards(deck, records, new Date()))
  // Cards skipped in this round, with the clues and wrong guesses they already had.
  const [skipped, setSkipped] = useState<Map<string, Play>>(() => new Map())
  const [index, setIndex] = useState(0)
  const [play, setPlay] = useState<Play>(newPlay)
  const [guess, setGuess] = useState('')
  const [roundKm, setRoundKm] = useState(0)
  const [ended, setEnded] = useState(false)
  const [soundEffects, setSoundEffects] = useState(true)
  const [beginner, setBeginner] = useState(false)
  // Translation of the clues (shop decks only): on for the rest of the card once asked, always on in beginner mode.
  const [translated, setTranslated] = useState(false)
  useEffect(() => { void getSettings().then((s) => { setSoundEffects(s.soundEffects); setBeginner(s.beginnerMode) }) }, [])

  const hasCover = useNewLook() && !!deckPicture(deck.id)
  const card = round.cards[index]
  if (ended || !card) return <RoundEnd deck={deck} km={roundKm} training={round.training} back={back} backLabel={backLabel} />

  const points = winPoints(play.opened.length, play.wrong.length)
  const last = play.opened.at(-1)

  const finish = async (status: 'won' | 'lost', wrong = play.wrong) => {
    const value = status === 'won' ? winPoints(play.opened.length, wrong.length) : 0
    if (soundEffects) (status === 'won' ? playCorrect : playWrong)()
    const km = round.training ? 0 : await finishCard(card.id, value)
    setRoundKm((k) => k + km)
    setPlay({ ...play, wrong, status, km, message: status === 'lost' ? lostMessage(wrong.length) : undefined })
  }

  const answer = () => {
    if (!guess.trim() || !play.opened.length) return
    if (isRightGuess(guess, card)) return void finish('won')
    const wrong = [...play.wrong, guess.trim()]
    setGuess('')
    if (isLost(play.opened.length, wrong.length)) return void finish('lost', wrong)
    if (soundEffects) playWrong()
    setPlay({ ...play, wrong, message: wrongMessage(play.opened.length, wrong.length) })
  }

  const openClue = (button: number) => {
    if (play.opened.includes(button)) return
    const opened = [...play.opened, button]
    if (isLost(opened.length, play.wrong.length)) {
      setPlay({ ...play, opened })
      return void finish('lost')
    }
    setPlay({ ...play, opened, message: undefined })
  }

  const nextCard = () => {
    window.scrollTo(0, 0)
    setIndex((i) => i + 1)
    setPlay(skipped.get(round.cards[index + 1]?.id ?? '') ?? newPlay())
    setGuess('')
    setTranslated(false)
    if (index + 1 >= round.cards.length) void markExerciseDone()
  }

  /** The card goes to the end of the round and comes back as it was left; the last one ends the round. */
  const skip = () => {
    window.scrollTo(0, 0)
    const rest = round.cards.slice(index + 1)
    if (!rest.length) return setEnded(true)
    setSkipped(new Map(skipped).set(card.id, { ...play, message: undefined }))
    setRound({ ...round, cards: [...round.cards.slice(0, index), ...rest, card] })
    setPlay(skipped.get(rest[0].id) ?? newPlay())
    setGuess('')
    setTranslated(false)
  }

  const clueOf = (button: number) => card.clues[play.order[button]]
  const clueOfPt = (button: number) => card.cluesPt?.[play.order[button]]
  const record = records.get(card.id)
  const showPt = !!card.cluesPt && (translated || beginner)
  const translate = card.cluesPt && !beginner && !translated && <div className="tools"><button onClick={() => setTranslated(true)}>Traduzir</button></div>

  return (
    <section className="screen">
      <DeckCover deck={deck} />
      <div className="whoami-hud">
        <span className="muted">{!hasCover && `${deck.icon} ${deck.name} · `}carta {index + 1} de {round.cards.length}</span>
        <span>{play.wrong.length > 0 && `❌ ${play.wrong.length} de ${MAX_WRONG}`}</span>
      </div>
      {round.training && index === 0 && <div className="tip">🏋️ Treino: todas as cartas já contaram nos últimos {REPLAY_DAYS} dias. Esta rodada não dá km.</div>}
      {play.status === 'playing' ? (
        <div className="card whoami-card">
          <div className="whoami-title">
            <strong>{deck.kind}</strong>
            <span className="muted whoami-worth">vale <span className="whoami-points">{points}</span> {points === 1 ? 'ponto' : 'pontos'}</span>
          </div>
          <div className="whoami-grid">
            {play.order.map((_, button) => (
              <button
                key={button}
                className={button === last ? 'current' : play.opened.includes(button) ? 'opened' : ''}
                onClick={() => openClue(button)}
                aria-label={`Pista ${button + 1}`}
              >{button + 1}</button>
            ))}
          </div>
          {play.opened.length === 0 && <p className="muted">Toque num número para ver a primeira pista (ela é grátis).</p>}
          {/* The newest clue on top, the first one at the end. */}
          <ul className="whoami-clues">
            {[...play.opened].reverse().map((b) => <li key={b} className={b === last ? 'last' : ''}><ClueAudio text={clueOf(b)} /><span>{b + 1}</span>{clueOf(b)}{showPt && <em className="pt-line">{clueOfPt(b)}</em>}</li>)}
          </ul>
          {play.opened.length > 0 && translate}
          {play.wrong.length > 0 && <p className="muted">Palpites errados: {play.wrong.join(', ')}</p>}
          <p className="muted whoami-rules">Abrir outra pista: −{CLUE_COST} · errar: −{WRONG_COST} · {MAX_WRONG} erros ou 0 pontos: carta perdida</p>
          <button className="link-button" onClick={() => setEnded(true)}>Parar a rodada</button>
          {play.opened.length > 0 && (
            <div className="sticky-action">
            {play.message && <p key={play.wrong.length} className="whoami-oops" role="status">✖️ {play.message}</p>}
            <form className="whoami-answer" onSubmit={(e) => { e.preventDefault(); answer() }}>
              <input className="whoami-guess" value={guess} onChange={(e) => setGuess(e.target.value)} placeholder={byLanguage({ en: 'Your guess…', es: 'Tu respuesta…', fr: 'Ta réponse…', it: 'La tua risposta…' })} aria-label="Seu palpite" autoCapitalize="off" autoComplete="off" spellCheck={false} />
              <button className="primary" type="submit" disabled={!guess.trim()}>Responder</button>
            </form>
            </div>
          )}
        </div>
      ) : null}
      {play.status === 'playing' ? (
        <button className="button" onClick={skip}>{index + 1 < round.cards.length ? 'Pular esta carta (ela volta no fim)' : 'Pular e terminar a rodada'}</button>
      ) : (
        <CardResult card={card} play={play} record={record} training={round.training} showPt={showPt} translate={translate} onNext={nextCard} />
      )}
    </section>
  )
}

/** A small 🔊 (normal speed only) at the start of a clue. */
function ClueAudio({ text }: { text: string }) {
  const accent = useAccent()
  if (!canSpeak()) return null
  return <button type="button" className="icon clue-audio" onClick={() => speak(text, accent)} aria-label="Ouvir a pista">🔊</button>
}

function CardResult({ card, play, record, training, showPt, translate, onNext }: {
  card: WhoAmICard; play: Play; record?: CardRecord; training: boolean; showPt: boolean; translate: ReactNode; onNext: () => void
}) {
  const accent = useAccent()
  const ipa = answerIpa(card.answer, accent)
  const won = play.status === 'won'
  const value = won ? winPoints(play.opened.length, play.wrong.length) : 0
  const best = Math.max(value, record?.best ?? 0)
  const again = training ? scoresAgainAt(record) : undefined
  const shown = won ? card.clues.map((_, i) => i) : play.opened.map((b) => play.order[b])
  return (
    <div className="card whoami-card">
      <div className={`verdict ${won ? 'ok' : 'wrong'}`} ref={openAtTop}>{won ? `✔️ ${card.flag ? `${card.flag} ` : ''}${card.answer}` : '✖️ Carta perdida'}</div>
      {play.message && <p className="whoami-center">{play.message}</p>}
      {!won && <p className="whoami-big">Era: {card.flag && `${card.flag} `}{card.answer}</p>}
      <p className="whoami-center whoami-say"><AudioPair text={card.answer} accent={accent} label={`Ouvir ${card.answer}`} />{ipa && <span className="ipa">/{ipa}/</span>}</p>
      {card.answerPt && <p className="pt-line whoami-center">{card.answerPt}</p>}
      <TurnedCardPicture cardId={card.id} />
      {training
        ? <p className="muted whoami-center">Treino, sem km.{again && ` Esta carta volta a valer pontos em ${again.toLocaleDateString('pt-BR')}.`}</p>
        : <p className="whoami-big">{play.km > 0 ? `+${play.km} km · +${play.km} ⛽` : '0 km nesta carta'}</p>}
      <p className="muted whoami-center">
        {won ? `${play.opened.length === 1 ? '1 pista' : `${play.opened.length} pistas`}, ${play.wrong.length === 1 ? '1 erro' : `${play.wrong.length} erros`}.` : `Palpites errados: ${play.wrong.join(', ') || 'nenhum'}.`}
        {!training && ` Melhor marca desta carta: ${best} de ${CARD_POINTS}.`}
        {!training && best < CARD_POINTS && ` Ela pode melhorar daqui a ${REPLAY_DAYS} dias.`}
      </p>
      <strong>{won ? 'As 10 pistas, da mais difícil à mais fácil' : 'As pistas que você abriu'}</strong>
      <ul className="whoami-clues">{shown.map((i) => <li key={i}><ClueAudio text={card.clues[i]} />{card.clues[i]}{showPt && <em className="pt-line">{card.cluesPt?.[i]}</em>}</li>)}</ul>
      {translate}
      <div className="sticky-action"><button className="primary" onClick={onNext}>Próxima carta</button></div>
    </div>
  )
}

function RoundEnd({ deck, km, training, back, backLabel }: { deck: WhoAmIDeck; km: number; training: boolean; back: string; backLabel: string }) {
  const records = useLiveQuery(async () => cardRecords(await db.schoolLessons.toArray()))
  if (!records) return null
  const score = deckScore(deck, records)
  const medal = deckMedal(score, deck)
  const nextMedal = medalLine(deck).filter((m) => m.points > score).at(-1)
  return (
    <section className="screen">
      <DeckCover deck={deck} />
      <h1 ref={openAtTop}>{deck.icon} Fim da rodada</h1>
      <div className="card">
        {!training && <p>Esta rodada: <strong>+{km} km · +{km} ⛽</strong></p>}
        <p>Placar do baralho: <strong>{score} de {deckCeiling(deck)}</strong>{medal && ` ${medal}`}{nextMedal && ` · faltam ${nextMedal.points - score} para o ${nextMedal.medal}`}</p>
        <Link className="button primary" to={back}>{backLabel}</Link>
      </div>
      <TrailConquest id="whoami" justNow />
    </section>
  )
}

/**
 * A deck's own page (developer mode, with the illustrated map), like a shop pack's: its picture
 * frozen at the top, the score with the medals, the cards already played and the button
 * that starts a round. Cards not played yet stay hidden: their names would give the answers away.
 */
function DeckPage({ deck, records, eyebrow, play, back, backLabel }: {
  /** The shop's shelf above the name; a deck of the map already has the Who am I? header. */
  deck: WhoAmIDeck; records: Map<string, CardRecord>; eyebrow?: string; play: string; back: string; backLabel: string
}) {
  const score = deckScore(deck, records)
  const medal = deckMedal(score, deck)
  const played = deck.cards.filter((c) => records.has(c.id))
  const nextMedal = medalLine(deck).filter((m) => m.points > score).at(-1)
  return (
    <section className="screen">
      <DeckCover deck={deck} />
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {!deckPicture(deck.id) && <h1>{deck.icon} {deck.name}</h1>}
      {deck.about && <MoreText className="">{deck.about}</MoreText>}

      <div className="card">
        <h2>🕵️ Seu placar</h2>
        <div className="stat-tiles">
          <div className="stat-tile"><span className="stat-number">{medal ?? '—'}</span><span>Medalha</span></div>
          <div className="stat-tile"><span className="stat-number">{score}</span><span>de {deckCeiling(deck)} pontos</span></div>
          <div className="stat-tile"><span className="stat-number">{played.length}</span><span>de {deck.cards.length} cartas</span></div>
        </div>
        <p className="muted">
          {medalLine(deck).map((m) => `${m.medal} ${m.points}`).join(' · ')} pontos{nextMedal && ` · faltam ${nextMedal.points - score} para o ${nextMedal.medal}`}.
          Carta já jogada só melhora a marca depois de {REPLAY_DAYS} dias; antes disso é treino, sem km.
        </p>
        <Link className="button primary" to={play}>🕵️ Jogar o baralho</Link>
      </div>

      <details className="card pack-words">
        <summary><strong>{played.length ? `Ver as ${played.length} cartas jogadas` : 'Nenhuma carta jogada ainda'}</strong></summary>
        {played.length > 0 ? (
          <ul className="whoami-played">
            {played.map((c) => (
              <li key={c.id}><PlayedCardPicture cardId={c.id} name={c.answer} /><span className="grow">{c.flag ? `${c.flag} ` : ''}{c.answer}</span><span className="muted">{records.get(c.id)?.best ?? 0} de {CARD_POINTS}</span></li>
            ))}
          </ul>
        ) : <p className="muted">As cartas aparecem aqui depois de jogadas, para não entregar as respostas.</p>}
      </details>

      <Link className="button" to={back}>{backLabel}</Link>
    </section>
  )
}

/** The deck's square picture and name, frozen at the top while its page or a round is open (developer mode). */
function DeckCover({ deck }: { deck: WhoAmIDeck }) {
  const picture = deckPicture(deck.id)
  if (!picture) return null
  const block = SHOP_DECKS.some((d) => d.id === deck.id) ? 'shop' : 'whoami'
  return <PageCover page={{ id: deck.id, icon: deck.icon, label: deck.name, block, picture }} />
}

/**
 * The deck's emoji, or (developer mode, with the illustrated map) its picture in a circle like the
 * shop packs: grey while closed, a green ring with a medal. A tap on the picture shows it bigger.
 */
function DeckIcon({ id, name, icon, look }: { id: string; name: string; icon: string; look: PackLook }) {
  const newLook = useNewLook()
  if (!newLook || !deckPicture(id)) return <span className="whoami-deck-icon" aria-hidden="true">{icon}</span>
  return <PackCircle packId={id} name={name} look={look} deck />
}
