import { releasedByOldRule } from '../game/released.ts'
import { COURSE, GUESS_GAME } from '../language.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { SchoolIcon } from '../components/MotorhomeIcon.tsx'
import { HomeAvatar } from '../components/Traveler.tsx'
import { Link } from 'react-router-dom'
import Flag from '../components/Flag.tsx'
import Info, { InfoIcon } from '../components/Info.tsx'
import TrafficLight from '../components/TrafficLight.tsx'
import StreakCalendar from '../components/StreakCalendar.tsx'
import JoinedCard from '../components/JoinedCard.tsx'
import NoticeBoard from '../components/NoticeBoard.tsx'
import type { Notice } from '../game/notices.ts'
import MoreText from '../components/MoreText.tsx'
import { OneLine } from '../components/OneLine.tsx'
import ButtonBlock from '../components/ButtonBlock.tsx'
import Fold from '../components/Fold.tsx'
import { useNewLook } from '../release.ts'
import { ROTEIRO } from '../game/practice.ts'
import type { Cefr } from '../content/types.ts'
import { byLanguage, byTrip, TRIP, type Trip } from '../language.ts'
import { furthestLeg, otherTrip, TRIPS, visaOffer } from '../game/trips.ts'
import { visaKey } from '../game/tripStore.ts'
import { useAllPartsOpen } from '../devSim.ts'
import { FEATURES, featureStatus, featuresOpenedBy, keepOpen, milestoneText, nextFeature, tripState } from '../game/features.ts'
import { partsKeptOpen } from '../game/vouchers.ts'
import { clearPendingDuel, pendingDuel } from '../duel/pending.ts'
import { phases } from '../content/index.ts'
import { db, getSettings, type BossAttempt, type EnglishLevel } from '../db/db.ts'
import { useRememberOpenedBosses } from '../game/useOpenedBosses.ts'
import { nextTryAt } from '../game/boss.ts'
import { routeCities } from '../game/route.ts'
import { customsId } from '../game/customs.ts'
import { roadOf } from '../game/road.ts'
import { roadNotices } from '../game/roadNotices.ts'
import { currentPlacementLeg, PLACEMENT_BONUS, PLACEMENT_TRIES, placementId, placementState } from '../game/placement.ts'
import { bonusKm } from '../game/bossBonus.ts'
import { hasLicense } from '../school/quiz.ts'
import { NEEDS_LICENSE, OFFERS_PLACEMENT } from '../school/levels.ts'
import { backupDue } from '../db/backup.ts'
import { levelOf, routeProgress, studyOpening, totalKm, type StudyOpening } from '../game/progress.ts'
import { fmt, fuelBonus, fuelLeft } from '../game/shop.ts'
import { pickWeakWords, workshopReason, type WorkshopReason } from '../workshop/workshop.ts'
import { dayPlan } from '../study/session.ts'
import { useToday } from './useToday.ts'
import cover from '../assets/cover.webp'
import { homeCover } from '../components/pictures.ts'
import ImagePopup from '../components/ImagePopup.tsx'

/** Why the plan brings fewer new words than the goal allows: the current city is running out of them. */
function newWordsLeft(left: number, city = 'a cidade atual'): string {
  if (left === 0) return `As novas de ${city} acabaram`
  return left === 1 ? `Só resta 1 nova em ${city}` : `Só restam ${left} novas em ${city}`
}

/** What opens the next city for study, for the plan's ⓘ. */
function nextCityText(opening: StudyOpening | null | undefined): string {
  if (!opening) return ''
  if (opening.bossOf) return `: a próxima cidade abre depois do chefão de ${opening.bossOf.name}`
  return `: a próxima cidade abre quando ${opening.goalsOf.name} tiver todas as palavras vistas e 80% delas amarelas ou verdes`
}

export default function Home() {
  const newLook = useNewLook()
  const allOpen = useAllPartsOpen()
  const coverSrc = newLook ? homeCover : cover
  const [bigCover, setBigCover] = useState(false)
  // A new day starts a new plan, even with the app left open past midnight.
  const day = useToday()
  // Re-computed whenever cards, days or settings change.
  const plan = useLiveQuery(async () => {
    await Promise.all([db.cards.count(), db.days.count(), db.settings.count()])
    return dayPlan(new Date())
  }, [day])
  const today = useLiveQuery(() => db.days.get(day), [day])
  const workshop = useLiveQuery(async () => {
    const [cards, reviews, workshops, bosses, marks] = await Promise.all([
      db.cards.toArray(), db.reviews.toArray(), db.workshops.orderBy('at').toArray(), db.bossAttempts.toArray(), db.struggles.toArray(),
    ])
    const now = new Date()
    return workshopReason(pickWeakWords(cards, reviews, now, undefined, workshops, marks).length, workshops.at(-1), bosses, now)
  })

  const trip = useLiveQuery(async () => {
    const [days, cards, bosses, profile, settings, purchases, lessons, songs] = await Promise.all([db.days.toArray(), db.cards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), getSettings(), db.purchases.toArray(), db.schoolLessons.toArray(), db.detours.filter((d) => !!d.song).count()])
    const bonus = bonusKm(bosses)
    const km = totalKm(days, bonus)
    const route = routeCities(profile?.homeCity)
    const progress = routeProgress(route, phases, cards, bosses, profile?.level, settings.openedBosses)
    const current = progress.find((p) => p.status === 'current')
    // The last city open for study (the motorhome's or one ahead of it) and what opens the next.
    const frontier = progress.findLast((p) => p.status === 'current' || p.status === 'early')
    const nextOpening = frontier ? studyOpening(progress, progress.indexOf(frontier) + 1) : null
    const now = new Date()
    const tryAt = current?.bossReady && !current.blockedBy ? nextTryAt(current.city.phaseId, bosses, now) : null
    // No current city: the motorhome waits at the customs (🛂 Aduana) of a leg.
    const road = roadOf(route, bosses)
    const { stop } = road
    const customs = stop.kind === 'customs' ? stop.cefr : null
    // Announced only while it has no medal: after that, the board tells what is still missing.
    const customsTryAt = stop.kind === 'customs' && !stop.blockedBy && !road.medals.has(customsId(stop.cefr)) ? nextTryAt(customsId(stop.cefr), bosses, now) : null
    const later = settings.visasLater ?? []
    const visas = (newLook ? [TRIP, otherTrip()] : []).flatMap((to) => {
      const cefr = visaOffer(bosses, route, to)
      return cefr && !later.includes(visaKey(cefr, to)) ? [{ cefr, to }] : []
    })
    return { km, customs, cefr: route[road.last].cefr, leg: furthestLeg(route, bosses), visas, half: stop.kind === 'half', roadNotices: roadNotices(route, road, bosses), frontier, nextOpening, customsNow: customsTryAt !== null && customsTryAt <= now, goalMinutes: settings.dailyGoalMinutes, blockOrders: settings.blockOrders, fuel: fuelLeft(days, purchases, fuelBonus(days, purchases, bosses, lessons, now)), level: levelOf(km).level, current, profile, bossNow: tryAt !== null && tryAt <= now,
      needsLicense: !!profile?.level && NEEDS_LICENSE.includes(profile.level) && !hasLicense(bosses),
      releasedByOldRule: releasedByOldRule(bosses),
      offerPlacement: placementOffer(profile?.level, bosses),
      insuranceDue: cards.length > 0 && backupDue(settings.backupReminderDays, settings.lastBackupAt, profile?.createdAt, now),
      panel: keepOpen(tripState(bosses, profile?.level), partsKeptOpen(purchases, songs)) }
  })
  useRememberOpenedBosses(trip?.current ? [trip.current] : undefined)

  return (
    <section className="screen home">
      <header className="hero">
        <div className={`home-cover${newLook ? ' drawn' : ''}`}>
          <button type="button" className="home-cover-open" aria-label="Ampliar a capa" onClick={() => setBigCover(true)}><img src={coverSrc} alt="" width={1200} height={newLook ? 675 : 655} /></button>
          <div className="home-cover-title">
            <p className="eyebrow">
              {trip?.current ? `Fase ${trip.current.city.number} · ${trip.current.city.name}` : trip?.customs ? `🛂 Aduana do trecho ${trip.customs}` : trip?.half ? `🚧 Metade do trecho ${trip.cefr}` : 'Fronteira à vista'}
            </p>
            <h1>{trip?.profile ? `Olá, ${trip.profile.name}!${newLook ? '' : ' 🚐'}` : `Bem-vindo ao WordTrip${newLook ? '' : ' 🚐'}`}</h1>
          </div>
          <div className="home-cover-links">
            {!newLook && trip?.current && <Link to="/mapa">🗺️ Ver no mapa</Link>}
            <Link to="/sobre" aria-label="Sobre">{newLook ? 'ℹ️' : 'ℹ️ Sobre'}</Link>
          </div>
        </div>
        {bigCover && <ImagePopup onClose={() => setBigCover(false)}><img className="family-photo" src={coverSrc} alt="" /></ImagePopup>}
        {newLook && trip?.profile ? (
          <div className="home-profile">
            <HomeAvatar profile={trip.profile} />
            <OneLine className="home-profile-text">O {trip.profile.motorhomeName} segue rumo {COURSE.finalCountry.toIt} <Flag country={COURSE.finalCountry.flag} /></OneLine>
          </div>
        ) : (
          <p>{trip?.profile ? `O ${trip.profile.motorhomeName} está pronto para mais um trecho.` : `Sua viagem de motorhome até a fluência em ${COURSE.name} começa aqui.`}</p>
        )}
        {trip && (
          <div className="trip-stats">
            <Info label={<StatTile icon="🎓" value={trip.needsLicense ? 'CNH' : trip.cefr} unit={trip.needsLicense ? 'autoescola' : 'trecho'} />}>
              <strong>Em que nível você está.</strong> {trip.needsLicense
                ? 'Você ainda está na Autoescola: passe na prova da CNH para pegar a estrada no trecho A1.'
                : `Você está no trecho ${trip.cefr} da viagem. A1 e A2 são o básico (${byLanguage({ en: byTrip('Brasil e América do Sul', 'do Brasil à Austrália'), es: 'Brasil e América do Sul', fr: 'do Brasil ao Haiti', it: 'do Brasil à Austrália' })}), B1 é o intermediário e B2 a meta final, já perto de ${COURSE.destination}.`}
            </Info>
            <Info label={<StatTile icon="🛣️" value={fmt(trip.km)} unit="km" />}>
              <strong>Quilômetros rodados.</strong> Cada resposta faz o motorhome andar: revisões, palavras novas e prática valem km fixos, que aumentam a cada trecho. Os km nunca diminuem e definem o seu nível.
            </Info>
            <Info label={<StatTile icon="⛽" value={fmt(trip.fuel)} unit="combust." />}>
              <strong>Combustível.</strong> Cada km rodado vira 1 ⛽, que você gasta na <Link to="/loja">lojinha do posto</Link>: pacotes de palavras de outros temas e estepes que protegem a sequência de dias. Dicas e tradução nunca custam combustível.
            </Info>
            <Info label={<StatTile icon="📈" value={String(trip.level)} unit="nível" />}>
              <strong>Nível do viajante.</strong> Sobe com os km rodados: o nível 2 pede 100 km, o 3 mais 200, o 4 mais 300, e assim por diante.
            </Info>
          </div>
        )}
      </header>

      <JoinedCard />
      {trip && <NoticeBoard base={homeNotices(trip, workshop, allOpen)} context={{ trip: trip.panel, homeCity: trip.profile?.homeCity, km: trip.km, leg: trip.leg }} />}

      {pendingDuel() && (
        <div className="card boss-invite">
          <h2>⚔️ Tem um duelo esperando por você! <InfoIcon>Um amigo mandou um desafio por link. Você responde às mesmas palavras e o app compara os resultados.</InfoIcon></h2>
          <p>Você abriu o link de um desafio antes de montar o seu motorhome. Agora é a sua vez de responder.</p>
          <Link className="button primary" to={pendingDuel() ?? '/caravana'} onClick={clearPendingDuel}>Ver o desafio</Link>
        </div>
      )}

      <StreakCalendar />

      {trip?.needsLicense && (
        <div className="card school-gate">
          <h2><SchoolIcon /> Primeiro, a Autoescola <InfoIcon>Todo viajante começa aqui. A prova da CNH confirma que você tem o básico para entender os cards; passando, o mapa e as cidades abrem.</InfoIcon></h2>
          <MoreText className="">Antes de pegar a estrada, tire a sua carteira de motorista: faça as aulas iniciais (alfabeto, cumprimentos, números…) e passe na prova da CNH. Aí o mapa e a primeira cidade abrem.</MoreText>
          <Link className="button primary" to="/autoescola">Ir para a Autoescola</Link>
        </div>
      )}


      {!trip?.needsLicense && <div className="card">
        <h2>Plano de hoje <InfoIcon><strong>Revisões</strong> vencem hoje e já aparecem de manhã. <strong>Novas</strong> são as próximas da cidade atual. A meta se divide entre as duas; o que não couber fica para amanhã.
          {plan && !plan.recovery && plan.newRemaining < plan.newRoom && <> {newWordsLeft(plan.newRemaining, trip?.frontier?.city.name)}{nextCityText(trip?.nextOpening)}.</>}
          {' '}Mais no <Link to="/manual?topico=cards-sessao">manual</Link>.</InfoIcon></h2>
        {plan ? (
          <>
            <p>
              <strong>{plan.reviewsPlanned + plan.skippedPlanned}</strong> revisões + <strong>{plan.newRemaining}</strong> novas
              {plan.estimatedMinutes > 0 && <> · cerca de {plan.estimatedMinutes} min</>}
            </p>
            {plan.skippedPlanned > 0 && (
              <p className="muted">Nas revisões {plan.skippedPlanned === 1 ? 'vem 1 palavra pulada' : `vêm ${plan.skippedPlanned} palavras puladas`} no nivelamento ({plan.skippedLeft === 1 ? 'falta 1' : `faltam ${fmt(plan.skippedLeft)}`}).</p>
            )}
            {plan.reviewsDue > plan.reviewsPlanned && !plan.recovery && (
              <p className="muted">Mais {plan.reviewsDue - plan.reviewsPlanned} revisões ficam para amanhã. Quer adiantar? Use "Só revisão".</p>
            )}
            {plan.recovery && (
              <p className="warning">
                Modo recuperação: muitas revisões acumuladas. As palavras novas pausam e voltam quando as atrasadas couberem nas revisões do dia.
              </p>
            )}
            {today && (
              <p className="muted">
                Hoje: {today.cardsReviewed} cards · {Math.round(today.activeSeconds / 60)} de {trip?.goalMinutes ?? 30} min · {today.xp} km
              </p>
            )}
            <Link className="button primary" to="/estudar?tipo=mixed">Sessão do dia</Link>
            <div className="row">
              <Link className="button" to="/estudar?tipo=reviews">Só revisão</Link>
              {plan.recovery ? (
                <span className="button disabled" aria-disabled="true">Só novas</span>
              ) : (
                <Link className="button" to="/estudar?tipo=new">Só novas</Link>
              )}
            </div>
          </>
        ) : (
          <p className="muted">Carregando…</p>
        )}
      </div>}

      {trip && (
        <div className="card">
          <h2><SchoolIcon /> Autoescola <InfoIcon>As trilhas do app: gramática, coringas, números, direções, ditado, IPA e {GUESS_GAME}, cada uma com desafios, chefões e medalhas 🥇🥈🥉. Não mexem no calendário de revisões. Na 🪪 Habilitação ficam as aulas iniciais e a prova da CNH, que depois servem de reciclagem. Segure um botão apertado para mudar a ordem deles.</InfoIcon></h2>
          <ButtonBlock block="school" text="Trilhas com desafios, chefões e medalhas 🥇. Sem limite diário: treine o que quiser, quando quiser." trip={trip.panel} orders={trip.blockOrders} homeCity={trip.profile?.homeCity} dev={allOpen} />
        </div>
      )}

      {trip && (
        <div className="card">
          <h2>🎛️ Painel do motorhome <InfoIcon>As ferramentas da viagem: 🔁 Revisões, 🔧 Oficina, ⭐ Favoritos, 🏪 Lojinha, 🖌️ Funilaria, 🧤 Porta-luvas, 🏨 Hotel, 🚌 Caravana e 📻 Rádio. Algumas peças abrem com os chefões; os botões com 🔒 mostram quando e, tocando, você dá uma espiada. A 🎛️ Garagem, no fim, lista todas as peças. Segure um botão apertado para mudar a ordem deles.</InfoIcon></h2>
          <ButtonBlock block="panel" text="As ferramentas da viagem: os seus cards, a lojinha, o descanso e os amigos. Novas peças chegam com os chefões." trip={trip.panel} orders={trip.blockOrders} homeCity={trip.profile?.homeCity} dev={allOpen} extra={newLook ? [ROTEIRO] : undefined} />
          <GarageLine panel={trip.panel} homeCity={trip.profile?.homeCity} />
        </div>
      )}


      {trip?.offerPlacement && (
        <div className="card school-gate">
          <h2>📝 Prova de nivelamento <InfoIcon>Uma prova para quem já sabe inglês pular trechos. Começou, valeu: sair conta como tentativa. São {PLACEMENT_TRIES} tentativas, com espera crescente entre elas. Passando, as cidades do trecho ficam liberadas, a Aduana dele fica vencida com a sua nota e você ganha km e ⛽ de bônus. Os 🏆 vêm dos chefões, quando você quiser.</InfoIcon></h2>
          <MoreText className="">{trip.offerPlacement === 'A1'
            ? `Já sabe o básico? Passe na prova do trecho A1, as cidades ${byTrip('do Brasil', 'dele')} ficam liberadas, o A2 abre e você ganha ${fmt(PLACEMENT_BONUS.A1)} km e ⛽ de bônus. Antes, vale fazer alguns exercícios das ${byTrip('cidades do Brasil', 'primeiras cidades')} para pegar o jeito do app.`
            : `Vai bem no A2? Passe na prova do trecho A2, as cidades ${byTrip('da América do Sul', 'dele')} ficam liberadas, o B1 abre e você ganha ${fmt(PLACEMENT_BONUS.A2)} km e ⛽ de bônus.`}</MoreText>
          <Link className="button primary" to="/nivelamento">Fazer a prova</Link>
        </div>
      )}


      <Fold title="🚦 Como ler o semáforo" info="Cada palavra tem uma cor: vermelho é descobrindo (errou ou esqueceu), amarelo é aprendendo (acertou, revisões de até 20 dias) e verde é aprendida (21 dias ou mais). Palavra que você ainda não viu fica sem cor.">
        <TrafficLight />
        <p><Link to="/manual">📘 Como funciona o WordTrip</Link></p>
      </Fold>
    </section>
  )
}

const INVITE: Record<WorkshopReason, string> = {
  first: 'Algumas palavras estão escapando da memória. Que tal levar o motorhome para a Oficina e reforçar essas peças?',
  monthly: 'Já faz um mês desde a última revisão na Oficina. Hora de reforçar as palavras que mais travam!',
  city: 'Cidade concluída! Antes de seguir viagem, passe na Oficina para reforçar as palavras que mais deram trabalho.',
}

/** The 📢 Quadro de avisos notices that come from the trip on Home (the board adds trails, parts and news). */
function homeNotices(trip: {
  visas: { cefr: Cefr; to: Trip }[]; releasedByOldRule: boolean; roadNotices: Notice[]; bossNow: boolean; customsNow: boolean; customs: string | null; insuranceDue: boolean; panel: ReturnType<typeof tripState>
  current?: { city: { name: string; phaseId: string }; share: number }; frontier?: { status: string; city: { name: string; phaseId: string } }
}, workshop: WorkshopReason | null | undefined, dev: boolean): Notice[] {
  const out: Notice[] = []
  if (trip.releasedByOldRule) {
    out.push({ id: 'placement-released', group: 'attention', icon: '📝', title: 'O nivelamento mudou',
      text: 'As cidades que você pulou agora aparecem como liberadas: o 🏆 vem ao vencer cada chefão, quando quiser. A Aduana ficou com a nota da sua prova. Km, ⛽, peças e a 💎 Platina já conquistada continuam iguais, e as palavras puladas voltam poucas por dia.',
      action: { label: 'Ver no mapa ›', to: '/mapa' } })
  }
  if (trip.bossNow && trip.current) {
    const gifts = featuresOpenedBy(trip.current.city.phaseId)
    out.push({ id: `boss:${trip.current.city.phaseId}`, group: 'attention', icon: '⚔️', title: `O chefão de ${trip.current.city.name} apareceu!`,
      text: `Você já domina ${Math.round(trip.current.share * 100)}% das palavras da cidade. Enfrente o chefão para seguir viagem.${gifts.length ? ` 🎁 Passando por ele, o motorhome ganha: ${gifts.map((f) => `${f.icon} ${f.name}`).join(', ')}.` : ''}`,
      action: { label: 'Enfrentar ›', to: `/chefao/${trip.current.city.phaseId}` } })
  }
  for (const { cefr, to } of trip.visas) {
    out.push({ id: `visa:${visaKey(cefr, to)}`, group: 'opened', icon: '🛂', title: `Visto do trecho ${cefr} · ${TRIPS[to].icon} ${TRIPS[to].name}`,
      text: 'Você já passou por este trecho no outro roteiro. Com o visto, as cidades dele abrem e o motorhome vai direto para o trecho seguinte.', action: { label: 'Ver o visto ›', to: '/ajustes' } })
  }
  if (trip.customsNow && trip.customs) {
    out.push({ id: customsId(trip.customs as Cefr), group: 'attention', icon: '🛂', title: `A Aduana do trecho ${trip.customs} abriu!`,
      text: 'Passe na prova do trecho para ganhar o upgrade do motorhome e seguir viagem.', action: { label: 'Enfrentar ›', to: `/aduana/${trip.customs}` } })
  }
  out.push(...trip.roadNotices)
  if (trip.insuranceDue) {
    out.push({ id: 'insurance', group: 'attention', icon: '🛡️', repeat: true, title: 'Hora de guardar a sua viagem',
      text: 'Faz tempo que ela não é guardada fora do aparelho. Leva um toque.', action: { label: 'Ir para o seguro ›', to: '/ajustes' } })
  }
  // A city ahead of the motorhome opened for study (its new words join the plan).
  if (trip.frontier && trip.frontier.status === 'early') {
    out.push({ id: `study:${trip.frontier.city.phaseId}`, group: 'opened', icon: '📍', title: `${trip.frontier.city.name} abriu para estudo`,
      text: `As palavras novas de ${trip.frontier.city.name} já entram no Plano de hoje, antes mesmo do chefão da cidade atual.`, action: { label: 'Ver no mapa ›', to: '/mapa' } })
  }
  if (workshop && featureStatus('workshop', trip.panel, dev) === 'open') {
    out.push({ id: `workshop:${workshop}`, group: 'reminder', icon: '🔧', repeat: true, title: 'Parada na Oficina', text: INVITE[workshop],
      action: { label: 'Ir para a Oficina ›', to: '/oficina' } })
  }
  return out
}

/** The figures at the top: icon, number and unit stacked, so all of them fit side by side on a phone. */
function StatTile({ icon, value, unit }: { icon: string; value: string; unit: string }) {
  return (
    <span className="trip-tile">
      <OneLine className="trip-tile-top"><span aria-hidden="true">{icon}</span> <strong>{value}</strong></OneLine>
      <small>{unit}</small>
    </span>
  )
}

/** "4 de 11 peças · Próxima: Oficina, ao vencer o chefão de São Paulo". */
function GarageLine({ panel, homeCity }: { panel: ReturnType<typeof tripState>; homeCity?: string }) {
  const open = FEATURES.filter((f) => featureStatus(f, panel) === 'open').length
  const next = nextFeature(panel)
  return (
    <p className="muted garage-line">
      {open} de {FEATURES.length} peças instaladas
      {next && <> · Próxima: {next.icon} {next.name}, ao {milestoneText(next.opens, homeCity)}</>}
      {' · '}<Link to="/garagem">Ver a 🎛️ Garagem ›</Link>
    </p>
  )
}

/** The placement step to offer on the home screen (intermediate and advanced travelers), if any try is left. */
function placementOffer(level: EnglishLevel | undefined, bosses: BossAttempt[]) {
  if (!level || !OFFERS_PLACEMENT.includes(level)) return null
  const leg = currentPlacementLeg(bosses)
  return leg && placementState(bosses, placementId(leg)) === 'open' ? leg : null
}
