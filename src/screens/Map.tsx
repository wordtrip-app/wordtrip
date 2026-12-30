import { fmtPct, PASS_FROM } from '../game/score.ts'
import type { LanguageCode } from '../content/types.ts'
import { openedByVisa, withoutReleases } from '../game/released.ts'
import { byLanguage, byTrip, COURSE, isBritish, isEnglish, LANGUAGE, TROPHY } from '../language.ts'
import type { RoteiroTarget } from '../components/roteiroTarget.ts'
import { postcardCardOf, stampCardOf, useShareTraveler, withArt } from '../components/shareArt.ts'
import StackedBar from '../components/StackedBar.tsx'
import MoreText from '../components/MoreText.tsx'
import ShareButton from '../components/ShareButton.tsx'
import { kmToReach } from '../game/km.ts'
import { achievementCard } from '../share/cards.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { trailBadges } from '../game/trailBosses.ts'
import { rivalBadges } from '../workshop/rival.ts'
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { TravelerBadge } from '../components/Traveler.tsx'
import { Link, useLocation } from 'react-router-dom'
import MapTabs from '../components/MapTabs.tsx'
import PageCover from '../components/PageCover.tsx'
import CollectionPopup from '../components/CollectionPopup.tsx'
import MonthGroups from '../components/MonthGroups.tsx'
import { newestFirst } from '../components/newestFirst.ts'
import Postcard, { PostcardBig, PostcardShare, type PostcardInfo } from '../components/Postcard.tsx'
import type { ShareCard } from '../share/cards.ts'
import { Album } from '../components/Album.tsx'
import { useAlbum } from '../components/albumData.ts'
import { PackStamp, PackStampActions, PackStampBig, type StampInfo } from '../components/PackPicture.tsx'
import { cities, packs, phases } from '../content/index.ts'
import { packBossId, packSlug } from '../game/shop.ts'
import { db, getSettings, type BossAttempt, type Reward } from '../db/db.ts'
import { useRememberOpenedBosses } from '../game/useOpenedBosses.ts'
import { bestPct, medalFor, SILVER_FROM } from '../game/testStats.ts'
import { FINAL_PER_LEVEL, FINAL_ROUNDS, finalReached, finalTrophy, finalTrophyAt, resumableTry, roundBest } from '../game/finalBoss.ts'
import { MOTORHOME_UPGRADES, nextTryAt, upgradesEarned } from '../game/boss.ts'
import { cityPreview } from '../game/preview.ts'
import { BOSS_GREEN_SHARE, BOSS_READY_SHARE, STUDY_AHEAD_LIMIT, routeProgress, studyOpening, type CityProgress, type StudyOpening } from '../game/progress.ts'
import { LIGHTS } from '../study/lights.ts'
import { timeUntil } from '../study/when.ts'
import { characterIcon, petIcon } from '../game/traveler.ts'
import { routeCities } from '../game/route.ts'
import { EXAM_ID, hasLicense } from '../school/quiz.ts'
import { NEEDS_LICENSE } from '../school/levels.ts'
import { useDevMode } from '../dev.ts'
import { LEGS } from '../content/legs.ts'
import { countryOf } from '../content/countries.ts'
import Flag from '../components/Flag.tsx'
import BossGoals from '../components/BossGoals.tsx'
import ImagePopup from '../components/ImagePopup.tsx'
import { cityPicture } from '../components/pictures.ts'
import { pictureLook, tripOnMap, type Look } from '../game/illustratedMap.ts'
import { CUSTOMS_OFFICERS, FINAL_BOSS, STORIES, type CityStory } from '../content/stories.ts'
import { CUSTOMS_QUESTIONS, customsId } from '../game/customs.ts'
import { BRONZE_RULE, cityNames, customsCrossed, customsStatus, nextMedalText, pendingCities, roadOf, type BossMedal, type Road } from '../game/road.ts'
import { bossFuelFor } from '../game/bossBonus.ts'
import { fmt } from '../game/shop.ts'
import type { Cefr, City, Pack } from '../content/types.ts'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'

// The journey map: a trail (not geographic) from the traveler's home city to New York, in four legs.
// Every leg folds; the current one starts open.
// Each city has its own icon: shown once reached (the current one pulses), locked cities show a padlock.

const useMapData = () => useLiveQuery(async () => {
    const [cards, bosses, profile, rewards, lessons, settings] = await Promise.all([db.cards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), db.rewards.toArray(), db.schoolLessons.toArray(), getSettings()])
    const route = routeCities(profile?.homeCity)
    return { route, progress: routeProgress(route, phases, cards, bosses, profile?.level, settings.openedBosses), bosses, profile, rewards, badges: [...trailBadges(lessons), ...rivalBadges(lessons)], now: new Date() }
  })

export default function JourneyMap() {
  const data = useMapData()
  useRememberOpenedBosses(data?.progress)

  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  return <MapBody data={data} />
}

/** Opening the map scrolls to the current city, once, wherever the trip is (or to the `prize` a link asked for: a postcard or a stamp). */
function useScrollToCurrent(target?: string, prize?: string) {
  const done = useRef(false)
  useEffect(() => {
    if (done.current) return
    done.current = true
    const won = prize && document.querySelector(`[data-prize="${prize}"]`)
    // No `return` of the scroll: newer browsers give back a promise, and an effect may only return its cleanup.
    if (won) {
      won.scrollIntoView({ block: 'center' })
      return
    }
    const city = target && document.querySelector(`[data-city="${target}"]`)
    // Under the frozen cover (developer mode) the city opens at the top, just below the cover and tabs.
    const covered = document.documentElement.classList.contains('has-page-cover')
    ;(city || document.getElementById('current-city'))?.scrollIntoView({ block: covered ? 'start' : 'center' })
  }, [target, prize])
}

/** A city the illustrated map asked to show (📋 Ver no roteiro): its leg and its stop start open. */
const useRoteiroTarget = () => (useLocation().state as RoteiroTarget | null) ?? {}
const useTargetCity = () => useRoteiroTarget().city

/** Scrolls the trail to a city (its leg may be folded). */
function showCity(city: City) {
  const stop = document.querySelector(`[data-city="${city.phaseId}"]`)
  const leg = stop?.closest('details')
  if (leg) leg.open = true
  stop?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

function MapBody({ data }: { data: NonNullable<ReturnType<typeof useMapData>> }) {
  const { city: target, postcard, stamp } = useRoteiroTarget()
  useScrollToCurrent(target, postcard ?? stamp)
  const { route, progress, bosses, profile, rewards, badges, now } = data
  const locked = Boolean(profile?.level && NEEDS_LICENSE.includes(profile.level) && !hasLicense(bosses))
  const license = bosses.find((b) => b.phaseId === EXAM_ID && b.passed)
  // The first win gives the date (a test taken again later doesn't change it).
  const beatenAt = new Map(withoutReleases(bosses).filter((b) => b.passed).reverse().map((b) => [b.phaseId, b.at]))
  const postcards = route.filter((c) => beatenAt.has(c.phaseId))
  // The roteiro shows the city pictures with the same no-spoiler rule as the illustrated map.
  const dev = useDevMode()
  const traveler = useShareTraveler()
  const road = roadOf(route, bosses)
  const mapTrip = tripOnMap(progress.map((p) => p.status), customsCrossed(route, bosses), finalTrophy(bosses), road.stop)
  const blocker = road.stop.kind === 'city' || road.stop.kind === 'customs' ? road.stop.blockedBy : undefined
  // The next leg opened only to its half (🥈 at the customs): the gate stands after this city.
  const half = !locked && road.closedFrom < route.length && route[road.closedFrom].cefr === route[road.closedFrom - 1].cefr ? route[road.closedFrom - 1] : undefined
  const magnets = packs.filter((p) => beatenAt.has(packBossId(p.id)))
  const wonAt = (p: Pack) => beatenAt.get(packBossId(p.id))!
  const legs = LEGS.map((leg) => ({ leg, stops: progress.filter((p) => p.city.cefr === leg.cefr) }))
  const upgrades = upgradesEarned(legs.map((l) => l.stops.map((p) => p.city)), bosses)
  const currentLeg = LEGS.find((l) => l.cefr === route[roadOf(route, bosses).last].cefr) ?? LEGS[0]
  const showAsLocked = (p: CityProgress) => (locked ? { ...p, status: 'ahead' as const, bossReady: false } : p)
  const claimed = rewards.filter((r) => r.claimedAt)
  const trophyAt = finalTrophyAt(bosses)
  const muralCount = claimed.length + badges.length + (trophyAt ? 1 : 0)
  // The traveler beside "está aqui": the drawings in developer mode, the emojis otherwise.
  const travelerMark = !profile ? '' : dev ? <TravelerBadge profile={profile} /> : `${characterIcon(profile.character)}${petIcon(profile.pet)}`

  return (
    <section className="screen">
      <PageCover page={{ id: 'roteiro', icon: '📋', label: 'Roteiro', block: 'map' }} />
      <MapTabs sticky />
      <p className="eyebrow">Trecho {LEGS.indexOf(currentLeg) + 1} · {currentLeg.cefr} · {currentLeg.name}</p>
      <h1 className="page-title">🗺️ Mapa da jornada</h1>
      {muralCount > 0 && (
        <button className="button" onClick={() => { const m = document.getElementById('mural') as HTMLDetailsElement | null; if (m) { m.open = true; m.scrollIntoView({ behavior: 'smooth' }) } }}>🏆 Ver o mural de conquistas</button>
      )}
      <MoreText>De {route[0].name === 'Sua cidade' ? 'sua cidade' : route[0].name} até {COURSE.destination}: {route.length} cidades em 4 trechos, um por nível. O chefão da cidade abre quando você já viu todas as palavras, {Math.round(BOSS_READY_SHARE * 100)}% delas estão amarelas ou verdes e pelo menos {Math.round(BOSS_GREEN_SHARE * 100)}% estão verdes. Depois de aberto, ele não fecha mais. A próxima cidade já abre para estudo antes disso: basta ver todas as palavras e deixar {Math.round(BOSS_READY_SHARE * 100)}% amarelas ou verdes. Dá para estudar até {STUDY_AHEAD_LIMIT} cidades à frente do motorhome, e os chefões seguem em ordem. Com 🏆 (70%) a cidade está vencida; com 🥈 (50%) a viagem segue até a Aduana e, com 🥉 (30%), no máximo 2 cidades. O próximo trecho só abre com 🏆 em todas.</MoreText>
      {locked && (
        <div className="card school-gate">
          <h2>🚧 Estrada fechada para quem ainda não tem CNH</h2>
          <p>O mapa abre quando você passar na prova da CNH, na Autoescola. Lá você aprende o básico do inglês antes de pegar a estrada. Enquanto isso, dá para espiar o caminho aqui embaixo.</p>
          <Link className="button primary" to="/autoescola">Ir para a Autoescola</Link>
        </div>
      )}
      {license && (
        <div className="card license-badge">
          <span className="license-icon" aria-hidden="true">🪪</span>
          <div>
            <strong>CNH conquistada!</strong>
            <p className="muted">Aprovado na prova da Autoescola em {license.at.toLocaleDateString('pt-BR')}. A estrada está liberada.</p>
            <ShareButton card={withArt(achievementCard('license'), traveler && { kind: 'license', traveler, date: license.at })} />
          </div>
        </div>
      )}
      {legs.map(({ leg, stops }, i) => {
        const done = stops.filter((p) => p.status === 'done').length
        const waiting = pendingCities(stops.map((p) => p.city), road).length
        const trail = (
          <ol className="trail">
            {stops.map((p) => (
              <Fragment key={p.city.phaseId}>
              <CityStop p={showAsLocked(p)} look={locked ? 'locked' : pictureLook(route.indexOf(p.city) + 1, 'city', mapTrip)} bosses={bosses} now={now} reward={rewards.find((r) => r.phaseId === p.city.phaseId)}
                before={route[route.indexOf(p.city) - 1]} opening={locked ? null : studyOpening(progress, progress.indexOf(p))}
                traveler={travelerMark} motorhome={profile?.motorhomeName} medal={road.medals.get(p.city.phaseId)} isBlocker={blocker?.phaseId === p.city.phaseId} />
              {half?.phaseId === p.city.phaseId && <HalfStop here={road.stop.kind === 'half'} cefr={LEGS[i - 1].cefr} best={bestPct(customsId(LEGS[i - 1].cefr), bosses) ?? 0} now={now} bosses={bosses} motorhome={profile?.motorhomeName} traveler={travelerMark} />}
              </Fragment>
            ))}
            {stops.length > 0 && (
              <CustomsStop road={road} half={half} cefr={leg.cefr} cities={stops.map((p) => p.city)} next={route[route.indexOf(stops[stops.length - 1].city) + 1]} bosses={bosses} now={now} locked={locked}
                traveler={travelerMark} motorhome={profile?.motorhomeName} />
            )}
          </ol>
        )
        const heading = <>Trecho {i + 1} · {leg.name} <span className="muted">· {leg.cefr} · {done} de {stops.length} cidades{waiting > 0 && ` · ${waiting} ${waiting === 1 ? 'pendente' : 'pendentes'}`}</span></>
        return (
          <details key={leg.cefr} className="leg" open={leg === currentLeg || stops.some((p) => p.city.phaseId === target)}>
            <summary className="leg-title"><span className="leg-arrow" aria-hidden="true">▾</span><span>{heading}</span></summary>
            {trail}
          </details>
        )
      })}
      <ol className="trail final-trail"><FinalStop bosses={bosses} now={now} locked={locked} motorhome={profile?.motorhomeName} /></ol>

      <div className="card">
        <h2><MotorhomeIcon /> {profile?.motorhomeName ?? 'Seu motorhome'}</h2>
        {upgrades.length > 0 && <p>{upgrades.map((u) => `${u.icon} ${u.name}`).join(' · ')}</p>}
        {postcards.length === 0 ? (
          <p className="muted">Cada chefão vencido dá um cartão-postal, que fica colado aqui no motorhome.</p>
        ) : (
          <details className="collection" open={!!postcard}>
            <summary><h3>📮 Cartões-postais ({postcards.length})</h3></summary>
            <PostcardList items={postcards.map((c) => ({ icon: c.icon, phaseId: c.phaseId, picture: dev ? cityPicture(c.number) : null, number: c.number, name: c.name, landmark: c.landmark,
              date: beatenAt.get(c.phaseId)!, share: postcardCardOf(c, route[route.indexOf(c) + 1]?.name, beatenAt.get(c.phaseId)!, traveler) }))} />
          </details>
        )}
        {dev && isEnglish && !isBritish && <AlbumSection />}
        {magnets.length > 0 && dev && (
          <details className="collection" open={!!stamp}>
            <summary><h3>✉️ Selos ({magnets.length})</h3></summary>
            <StampList items={magnets.map((p) => ({ packId: p.id, name: p.name, icon: p.icon, to: `/loja/${packSlug(p)}`, date: wonAt(p), share: stampCardOf(p, wonAt(p), traveler) }))} />
          </details>
        )}
        {magnets.length > 0 && !dev && (
          <details className="collection" open={!!stamp}>
            <summary><h3>🧲 Ímãs de geladeira ({magnets.length})</h3></summary>
            <div className="magnets">
              {magnets.map((p) => (
                <Link key={p.id} to={`/loja/${packSlug(p)}`} data-prize={p.id} className="magnet" title={`${p.souvenir.name} · ${p.name}`}>
                  <span className="magnet-icon" aria-hidden="true">{p.souvenir.icon}</span>
                  <span>{p.name}</span>
                </Link>
              ))}
            </div>
          </details>
        )}
        <Link className="button" to="/loja">⛽ Parada no posto</Link>
      </div>

      {muralCount > 0 && (
        <details className="card settings-block" id="mural">
          <summary><h2>🏆 Mural de conquistas ({muralCount})</h2></summary>
          <MonthGroups
            items={[
              ...(trophyAt ? [{ id: 'final', at: trophyAt, node: <>🗝️ <strong>{TROPHY}</strong> <span className="muted">· Chefão Final · {trophyAt.toLocaleDateString('pt-BR')}</span></> }] : []),
              ...badges.map((b) => ({ id: b.id, at: b.at, node: <>🥇 <strong>{b.text}</strong> <span className="muted">· {b.at.toLocaleDateString('pt-BR')}</span></> })),
              ...claimed.map((r) => ({ id: r.phaseId, at: r.claimedAt, node: <>🎁 <strong>{r.text}</strong> <span className="muted">· {route.find((c) => c.phaseId === r.phaseId)?.name} · {r.claimedAt?.toLocaleDateString('pt-BR')}</span></> })),
            ]}
            dateOf={(m) => m.at}
            render={(m) => <p key={m.id} className="achievement">{m.node}</p>} />
        </details>
      )}
    </section>
  )
}

type WonPostcard = Omit<PostcardInfo, 'picture'> & { phaseId: string; icon: string; picture: string | null; date: Date; share: ShareCard }

/** 📮 The postcards by month; a tap opens one big, with ‹ › to the others. */
function PostcardList({ items }: { items: WonPostcard[] }) {
  const [open, setOpen] = useState<string | null>(null)
  // A city without its picture yet has only the classic card, which doesn't open.
  const drawn = newestFirst(items, (c) => c.date).filter((c): c is WonPostcard & { picture: string } => c.picture !== null)
  const first = drawn.find((c) => c.phaseId === open)
  return (
    <>
      <MonthGroups items={items} dateOf={(c) => c.date}
        render={({ phaseId, ...c }) => <div key={phaseId} data-prize={phaseId}><Postcard {...c} onOpen={() => setOpen(phaseId)} /></div>} />
      {first && <CollectionPopup items={drawn} first={first} onClose={() => setOpen(null)}
        picture={(c) => <PostcardBig picture={c.picture} number={c.number} name={c.name} landmark={c.landmark} date={c.date} />}
        actions={(c) => <PostcardShare card={c.share} />} />}
    </>
  )
}

/** ✉️ The stamps of the beaten packs; a tap opens one big, with ‹ › to the others. */
function StampList({ items }: { items: StampInfo[] }) {
  const [open, setOpen] = useState<string | null>(null)
  const first = items.find((p) => p.packId === open)
  return (
    <>
      <div className="pack-stamps">
        {items.map((p) => <div key={p.packId} data-prize={p.packId}><PackStamp {...p} onOpen={() => setOpen(p.packId)} /></div>)}
      </div>
      {first && <CollectionPopup items={items} first={first} onClose={() => setOpen(null)}
        picture={(p) => <PackStampBig stamp={p} />} actions={(p) => <PackStampActions stamp={p} />} />}
    </>
  )
}

/**
 * The city's dot on the trail: its postcard picture (a tap shows it alone), in grey with a 🔒 while
 * the motorhome hasn't got there, and only a 🔒 when it's still far (the rule of the illustrated map).
 */
function CityDot({ city, look, ahead, medal }: { city: City; look: Look; ahead: boolean; medal?: BossMedal }) {
  const [big, setBig] = useState(false)
  const dev = useDevMode()
  // The pictures stay in developer mode until the illustrated map is released.
  const picture = dev ? cityPicture(city.number) : null
  if (look === 'locked' || (!picture && ahead)) return <span className="trail-icon" aria-hidden="true">🔒</span>
  const mark = medal && <span className="trail-medal" aria-hidden="true">{medal}</span>
  if (!picture) return <span className="trail-icon" aria-hidden="true">{city.icon}{mark}</span>
  const grey = look === 'grey' || ahead
  return (
    <>
      <button type="button" className={`trail-photo ${grey ? 'grey' : ''}`} style={{ backgroundImage: `url(${picture})` }} aria-label={`Cartão-postal de ${city.name}`} onClick={() => setBig(true)}>
        {grey && <span className="trail-lock" aria-hidden="true">🔒</span>}
        {mark}
      </button>
      {big && <ImagePopup src={picture} grey={grey} onClose={() => setBig(false)} />}
    </>
  )
}

function CityStop({ p, look, bosses, now, reward, before, opening, traveler, motorhome, medal, isBlocker }: {
  /** The best medal of the boss; `isBlocker`: its 🥉 is what stops the motorhome. */
  medal?: BossMedal; isBlocker: boolean
  p: CityProgress; look: Look; bosses: BossAttempt[]; now: Date; reward?: Reward; before?: City; opening: StudyOpening | null; traveler: ReactNode; motorhome?: string
}) {
  const { city, status } = p
  const pct = Math.round(p.share * 100)
  const pending = status === 'pending' && medal !== undefined && medal !== '🏆'
  const reached = (status === 'current' && !p.blockedBy) || pending || status === 'open' || status === 'released'
  const tryAt = reached ? nextTryAt(city.phaseId, bosses, now) : null
  const phase = phases.find((ph) => ph.id === city.phaseId)
  const arrival = phase?.arrival
  const best = status === 'done' || pending ? bestPct(city.phaseId, bosses) : undefined
  const preview = phase && cityPreview(phase)
  const dev = useDevMode()
  const story = STORIES[city.phaseId]
  const [showStory, setShowStory] = useState(false)
  // Each city folds to its name and landmark; only the current one starts open.
  const target = useTargetCity()
  const [open, setOpen] = useState(status === 'current' || status === 'early' || isBlocker || city.phaseId === target)
  return (
    <li className={`trail-stop ${status}`} id={status === 'current' ? 'current-city' : undefined} data-city={city.phaseId}>
      <CityDot city={city} look={look} ahead={status === 'ahead'} medal={pending || status === 'done' ? medal : undefined} />
      <div className="trail-body">
        <div className="trail-head">
          <button className="trail-toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <strong>{city.number}. {city.name}</strong> <span className="muted trail-region"><Flag country={countryOf(city)} />{city.region && ` ${city.region}`}</span>
          </button>
          {story && status !== 'ahead' && (
            <button className="info-button" aria-expanded={showStory} aria-label={`Curiosidade sobre ${city.name}`} onClick={() => setShowStory((v) => !v)}>ⓘ</button>
          )}
          <button className="trail-toggle trail-chevron" aria-hidden="true" tabIndex={-1} onClick={() => setOpen((v) => !v)}>{open ? '▾' : '▸'}</button>
        </div>
        <button className="trail-toggle" tabIndex={-1} onClick={() => setOpen((v) => !v)}><p className="muted trail-landmark">{city.landmark}</p></button>
        {pending && <p className="trail-next-medal">{nextMedalText(medal, best ?? 0)}</p>}
        {showStory && story && <Curiosity text={story.curiosity} />}
        {open && <>
        {city.number > 1 && <p className="muted trail-km">🛣️ ≈ {kmToReach(city, cities).toLocaleString('pt-BR')} km para chegar aqui</p>}
        {preview && (
          <MoreText className="preview">
            📚 {status === 'done' ? 'Você aprendeu' : 'Você vai aprender'}: <em>{preview.topics.join(', ')}</em>
            <span className="muted"> · {preview.sample.join(', ')}…</span>
          </MoreText>
        )}
        {!city.available && <p className="muted">🚧 As palavras desta cidade chegam numa próxima versão do app.</p>}
        {status === 'current' && (
          <>
            <p className="trail-here"><MotorhomeIcon /> {motorhome ?? 'Seu motorhome'} está aqui {traveler}</p>
            {story && <p className="trail-boss-name">⚔️ Chefão: {story.boss.icon} {story.boss.name}</p>}
            {arrival && <MoreText className="arrival">{arrival}</MoreText>}
          </>
        )}
        {p.blockedBy && (
          <>
            <p>🚧 O chefão daqui espera a prata em <strong>{p.blockedBy.name}</strong>.</p>
            <p className="muted">Você pode continuar estudando as palavras.</p>
            <button className="button primary" onClick={() => showCity(p.blockedBy!)}>Ir para {p.blockedBy.name}</button>
          </>
        )}
        {pending && <p className="muted">{medal === '🥉' ? BRONZE_RULE : 'O cartão-postal, o ⛽ e a recompensa esperam pelo 🏆.'}</p>}
        {status === 'early' && city.available && (
          <p className="muted">📖 Aberta para estudo: as palavras novas daqui já entram na Sessão do dia. O chefão abre depois que você passar pelo de {before?.name}.</p>
        )}
        {opening && city.available && (
          <p className="muted">🔒 Abre para estudo quando {opening.bossOf ? <>você passar pelo chefão de {opening.bossOf.name} e </> : null}{opening.goalsOf.name} tiver todas as palavras vistas e 80% delas amarelas ou verdes{opening.bossOf ? ` (no máximo ${STUDY_AHEAD_LIMIT} cidades à frente do motorhome)` : ''}.</p>
        )}
        {status === 'released' && city.available && (
          <>
            <p className="muted">🔓 Liberada pelo {openedByVisa(bosses).has(city.phaseId) ? 'visto' : 'nivelamento'}: vença o chefão quando quiser para ganhar o 🏆 e o cartão-postal.</p>
            <Link className="button" to={`/revisitar/${city.phaseId}`}>🏙️ Visitar a cidade</Link>
          </>
        )}
        {status === 'open' && city.available && (
          <>
            <p className="muted">🔓 Aberta desde o começo: estude esta cidade quando quiser (as palavras novas contam no limite do dia).</p>
            <Link className="button" to={`/estudar?tipo=city&cidade=${city.phaseId}`}>📚 Estudar palavras daqui</Link>
          </>
        )}
        {city.available && (reached || status === 'early' || p.learning + p.learned > 0) && (
          <>
            <StackedBar counts={{ discovering: p.discovering, learning: p.learning, learned: p.learned }} total={p.total} firm={p.firm} />
            <p className="trail-counts">
              <span className="state-discovering">{LIGHTS.discovering.icon} {p.discovering}</span>
              <span className="state-learning">{LIGHTS.learning.icon} {p.learning}</span>
              <span className="state-learned">{LIGHTS.learned.icon} {p.learned}</span>
              <span className="muted">de {p.total} · {pct}%</span>
            </p>
            {reached && !p.bossReady && <BossGoals progress={p} />}
          </>
        )}
        {(status === 'current' || pending) && city.available && <RewardField phaseId={city.phaseId} reward={reward} />}
        {reached && p.bossReady && tryAt && (
          tryAt > now
            ? <p className="trail-boss">⏳ Revanche contra o chefão {timeUntil(tryAt, now)}.</p>
            : <Link className={`button trail-boss-button ${pending && !isBlocker ? '' : 'primary'}`} to={`/chefao/${city.phaseId}`}>{pending ? '⚔️ Refazer o chefão' : '⚔️ Enfrentar o chefão'}</Link>
        )}
        {pending && city.available && <Link className="button trail-visit" to={`/revisitar/${city.phaseId}`}>🏙️ Visitar a cidade</Link>}
        {status === 'done' && (
          <>
            <p className="muted">🏆 Cidade concluída · cartão-postal conquistado{best !== undefined && <> · melhor nota no chefão: <strong>{fmtPct(best)}</strong></>}</p>
            {reward && <p className="reward">🎁 Recompensa conquistada: <strong>{reward.text}</strong></p>}
            {city.available && <Link className="button" to={`/revisitar/${city.phaseId}`}>🗺️ Revisitar a cidade</Link>}
          </>
        )}
        {dev && (status === 'current' || status === 'early' || status === 'open') && city.available && (
          <>
            <Link className="button trail-visit" to={`/revisitar/${city.phaseId}`}>🏙️ Visitar a cidade</Link>
          </>
        )}
        {dev && city.available && (
          <div className="row dev-row">
            <Link className="button" to={`/estudar?tipo=city&cidade=${city.phaseId}`}>🛠️ 10 novas</Link>
            <Link className="button" to={`/chefao/${city.phaseId}`}>🛠️ Chefão</Link>
          </div>
        )}
        </>}
      </div>
    </li>
  )
}

/**
 * The 🛂 Aduana after the leg's last city: the test of the whole leg. Not a city, so it stays out
 * of the city counts; it shows a padlock until the last city's boss is beaten.
 */
function CustomsStop({ road, half, cefr, cities, next, bosses, now, locked, traveler, motorhome }: {
  road: Road; half?: City; cefr: Cefr; cities: City[]; next?: City; bosses: BossAttempt[]; now: Date; locked: boolean; traveler: ReactNode; motorhome?: string
}) {
  const id = customsId(cefr)
  const status = locked ? 'ahead' : customsStatus(cities, bosses)
  // The motorhome is in the line here; or it went on with a 🥈 to half of the next leg.
  const here = !locked && road.stop.kind === 'customs' && road.stop.cefr === cefr
  const missing = road.stop.kind === 'customs' && here ? road.stop.missing : []
  const blockedBy = road.stop.kind === 'customs' && here ? road.stop.blockedBy : undefined
  const silver = !locked && road.medals.get(id) === '🥈'
  const look = silver ? 'pend' : ''
  const last = cities[cities.length - 1]
  const tryAt = status === 'current' ? nextTryAt(id, bosses, now) : null
  const best = status === 'done' || silver ? bestPct(id, bosses) : undefined
  const upgrade = MOTORHOME_UPGRADES[LEGS.findIndex((l) => l.cefr === cefr)]
  return (
    <li className={`trail-stop ${status} ${look}`} id={here ? 'current-city' : undefined}>
      <span className="trail-icon" aria-hidden="true">{status === 'ahead' ? '🔒' : '🛂'}</span>
      <div className="trail-body">
        <strong>Aduana · fim do trecho {cefr}</strong>
        <p className="muted trail-landmark">{CUSTOMS_OFFICERS[cefr].name} confere todo o {COURSE.name} do trecho</p>
        {status === 'ahead' && <p className="muted">🔒 Abre quando você passar pelo chefão de {last.name}.</p>}
        {here && <p className="trail-here"><MotorhomeIcon /> {motorhome ?? 'Seu motorhome'} está na fila da aduana {traveler}</p>}
        {status === 'current' && (
          <>
            {silver
              ? <p className="trail-next-medal">{nextMedalText('🥈', best ?? 0)}</p>
              : <p>📝 {CUSTOMS_QUESTIONS} perguntas com as palavras das {cities.length} cidades do trecho. 🏆 com {PASS_FROM}%, 🥈 com {SILVER_FROM}%.</p>}
            {silver && half && next && <p>Metade do trecho {next.cefr} abriu, até {half.name} (cidade {half.number}).</p>}
            <p className="muted">Com o 🏆: +{fmt(bossFuelFor(id))} ⛽{upgrade && `, ${upgrade.icon} ${upgrade.name}`}{next && missing.length === 0 ? ` e o trecho ${next.cefr} inteiro` : ''}.</p>
            {blockedBy
              ? <>
                  <p>🚧 A Aduana espera a prata em <strong>{blockedBy.name}</strong>.</p>
                  <button className="button primary" onClick={() => showCity(blockedBy)}>Ir para {blockedBy.name}</button>
                </>
              : tryAt && tryAt > now
                ? <p className="trail-boss">⏳ Revanche na aduana {timeUntil(tryAt, now)}.</p>
                : <Link className="button primary trail-boss-button" to={`/aduana/${cefr}`}>{silver ? '🛂 Refazer a aduana' : '🛂 Enfrentar a aduana'}</Link>}
          </>
        )}
        {missing.length > 0 && !blockedBy && (
          <>
            <p className="muted">{next ? `Para entrar no ${next.cefr}` : 'Para completar a viagem'} {missing.length === 1 ? 'ainda falta 1' : `ainda faltam ${missing.length}`} 🏆: {cityNames(missing)}.</p>
            <button className="button" onClick={() => showCity(missing[0])}>Ver as pendentes</button>
          </>
        )}
        {status === 'done' && (
          <>
            <p className="muted">{openedByVisa(bosses).has(id) ? '🛂 Liberada pelo visto' : '🛂 Passaporte carimbado'}{best !== undefined && <> · melhor nota: <strong>{fmtPct(best)}</strong></>}</p>
            <Link className="button" to={`/aduana/${cefr}`}>🔁 Refazer a prova</Link>
          </>
        )}
      </div>
    </li>
  )
}

/** 🚧 After the middle city of a leg opened by a 🥈 at the customs before it: what still opens the other half. */
function HalfStop({ here, cefr, best, bosses, now, traveler, motorhome }: { here: boolean; cefr: Cefr; best: number; bosses: BossAttempt[]; now: Date; traveler: ReactNode; motorhome?: string }) {
  const tryAt = nextTryAt(customsId(cefr), bosses, now)
  return (
    <li className={`trail-stop half ${here ? 'current' : 'ahead'}`} id={here ? 'current-city' : undefined}>
      <span className="trail-icon" aria-hidden="true">🚧</span>
      <div className="trail-body">
        <strong>Metade do trecho</strong>
        <p className="muted trail-landmark">A estrada para aqui por enquanto</p>
        {here && <p className="trail-here"><MotorhomeIcon /> {motorhome ?? 'Seu motorhome'} está aqui {traveler}</p>}
        <p>Daqui em diante, só com 🏆 na 🛂 Aduana do {cefr}. Sua melhor nota é 🥈 {fmtPct(best)}.</p>
        {tryAt && tryAt > now
          ? <p className="trail-boss">⏳ Revanche na aduana {timeUntil(tryAt, now)}.</p>
          : <Link className={`button ${here ? 'primary' : ''}`} to={`/aduana/${cefr}`}>🛂 Refazer a aduana do {cefr}</Link>}
      </div>
    </li>
  )
}

/** 🏆 The Final Boss, after the B2 customs: two rounds, a medal for each, the 🏆 with gold in both. */
function FinalStop({ bosses, now, locked, motorhome }: { bosses: BossAttempt[]; now: Date; locked: boolean; motorhome?: string }) {
  const status = locked || !finalReached(bosses) ? 'ahead' : finalTrophy(bosses) ? 'done' : 'current'
  const paused = FINAL_ROUNDS.find((r) => resumableTry(r.n, bosses, now))
  // The grades wait for both rounds, so the first one doesn't spoil the end.
  const bothDone = FINAL_ROUNDS.every((r) => roundBest(r.n, bosses) !== undefined)
  // Folds to its name and character, like the cities; it starts open only while it is the next stop.
  const [open, setOpen] = useState(status === 'current')
  return (
    <li className={`trail-stop ${status}`} id={status === 'current' ? 'current-city' : undefined}>
      <span className="trail-icon" aria-hidden="true">{status === 'ahead' ? '🔒' : <Flag country={COURSE.finalCountry.flag} big />}</span>
      <div className="trail-body">
        <div className="trail-head">
          <button className="trail-toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}><strong>Chefão Final · {COURSE.finalCountry.name}</strong></button>
          <button className="trail-toggle trail-chevron" aria-hidden="true" tabIndex={-1} onClick={() => setOpen((v) => !v)}>{open ? '▾' : '▸'}</button>
        </div>
        <button className="trail-toggle" tabIndex={-1} onClick={() => setOpen((v) => !v)}><p className="muted trail-landmark">{FINAL_BOSS.name.split(',')[0]} confere o {COURSE.name} da viagem inteira</p></button>
        {open && status === 'ahead' && <p className="muted">🔒 Abre quando você passar na 🛂 Aduana do trecho B2. São 2 rounds de {FINAL_PER_LEVEL * 2} perguntas; o prêmio é a 🗝️ {TROPHY}.</p>}
        {open && status !== 'ahead' && (
          <>
            {status === 'current' && <p className="trail-here"><MotorhomeIcon /> {motorhome ?? 'Seu motorhome'} está estacionado {byLanguage({ en: byTrip('na Times Square', 'ao lado da Tower Bridge'), es: 'ao lado dos moinhos', fr: 'ao pé da Torre Eiffel', it: 'em frente ao Coliseu' })}</p>}
            {status === 'current' && <p>📝 2 rounds de {FINAL_PER_LEVEL * 2} perguntas escritas. 🏆 com 70% nos dois.</p>}
            {FINAL_ROUNDS.map((r) => {
              const best = roundBest(r.n, bosses)
              const waiting = resumableTry(r.n, bosses, now)
              if (waiting) return <p key={r.n}><strong>Round {r.n} ({r.levels.join(' + ')}): ⏸️ pausado em {waiting.answered} de {waiting.total}</strong></p>
              return <p key={r.n} className="muted">Round {r.n} ({r.levels.join(' + ')}): {best === undefined ? 'ainda não feito' : bothDone ? `${medalFor(best)} ${fmtPct(best)}` : 'feito ✓ (a nota aparece depois dos 2 rounds)'}</p>
            })}
            {status === 'done' && <p className="muted">🗝️ {TROPHY} no Mural</p>}
            <Link className={`button ${status === 'current' || paused ? 'primary trail-boss-button' : ''}`} to="/chefao-final">{paused ? `▶️ Continuar o Round ${paused.n}` : status === 'current' ? '🏆 Enfrentar o Chefão Final' : '🔁 Refazer os rounds'}</Link>
          </>
        )}
      </div>
    </li>
  )
}

/** A curiosity about the place, in Portuguese or in the course's language. */
function Curiosity({ text }: { text: CityStory['curiosity'] }) {
  const [lang, setLang] = useState<'pt' | LanguageCode>('pt')
  return (
    <div className="curiosity">
      <div className="curiosity-head">
        <strong>💡 Curiosidade</strong>
        <div className="segmented small" role="group" aria-label="Idioma">
          <button aria-pressed={lang === 'pt'} onClick={() => setLang('pt')}><Flag country="BR" /> PT</button>
          <button aria-pressed={lang === LANGUAGE} onClick={() => setLang(LANGUAGE)}><Flag country={COURSE.finalCountry.flag} /> {COURSE.short}</button>
        </div>
      </div>
      <p lang={lang === 'pt' ? 'pt-BR' : lang}>{text[lang]}</p>
    </div>
  )
}

/** Optional personal reward for beating this city's boss, chosen by the learner. */
function RewardField({ phaseId, reward }: { phaseId: string; reward?: Reward }) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(reward?.text ?? '')
  if (reward && !editing) {
    return <p className="reward">🎁 Recompensa: <strong>{reward.text}</strong> <button className="link" onClick={() => setEditing(true)}>mudar</button></p>
  }
  if (!editing) return <button className="link reward" onClick={() => setEditing(true)}>🎁 Definir uma recompensa para quando vencer o chefão (opcional)</button>
  const save = async () => {
    const value = text.trim()
    if (value) await db.rewards.put({ phaseId, text: value })
    else await db.rewards.delete(phaseId)
    setEditing(false)
  }
  return (
    <form className="typing reward" onSubmit={(e) => { e.preventDefault(); void save() }}>
      <input autoFocus value={text} onChange={(e) => setText(e.target.value)} placeholder="Ex.: um açaí, um filme no cinema" aria-label="Sua recompensa" maxLength={80} />
      <button className="primary" type="submit">Salvar</button>
    </form>
  )
}

/** 📸 Álbum da viagem in the motorhome card (developer mode, with the illustrated map). */
function AlbumSection() {
  const album = useAlbum()
  if (!album) return null
  return (
    <details className="collection">
      <summary><h3>📸 Álbum da viagem ({album.items.filter((i) => i.at).length} de {album.items.length})</h3></summary>
      <Album data={album} />
    </details>
  )
}
