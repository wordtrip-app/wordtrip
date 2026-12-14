import { useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import Info, { InfoIcon } from '../components/Info.tsx'
import TrafficLight from '../components/TrafficLight.tsx'
import StreakCalendar from '../components/StreakCalendar.tsx'
import InstallTip from '../components/InstallTip.tsx'
import SyncCard from '../components/SyncCard.tsx'
import MoreText from '../components/MoreText.tsx'
import { OneLine } from '../components/OneLine.tsx'
import { BLOCK_VISIBLE, blockButtons, type BlockId } from '../game/practice.ts'
import Fold from '../components/Fold.tsx'
import { useDevMode } from '../dev.ts'
import { FEATURES, featureStatus, type FeatureId, featuresOpenedBy, milestoneText, nextFeature, tripState } from '../game/features.ts'
import { clearPendingDuel, pendingDuel } from '../duel/pending.ts'
import { phases } from '../content/index.ts'
import { db, getSettings, type BossAttempt, type EnglishLevel } from '../db/db.ts'
import { useRememberOpenedBosses } from '../game/useOpenedBosses.ts'
import { nextTryAt } from '../game/boss.ts'
import { routeCities } from '../game/route.ts'
import { customsId, pendingCustoms } from '../game/customs.ts'
import { currentPlacementLeg, PLACEMENT_BONUS, PLACEMENT_TRIES, placementId, placementState } from '../game/placement.ts'
import { bonusKm } from '../game/bossBonus.ts'
import { hasLicense } from '../school/quiz.ts'
import { NEEDS_LICENSE, OFFERS_PLACEMENT } from '../school/levels.ts'
import { backupDue } from '../db/backup.ts'
import { levelOf, routeProgress, studyOpening, totalKm, type StudyOpening } from '../game/progress.ts'
import { fmt, fuelBonus, fuelLeft, SPARE_TIRE, sparesLeft } from '../game/shop.ts'
import { pickWeakWords, workshopReason, type WorkshopReason } from '../workshop/workshop.ts'
import { RivalBanner } from './Rival.tsx'
import { dayPlan } from '../study/session.ts'
import { useToday } from './useToday.ts'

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
  const dev = useDevMode()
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
    const [days, cards, bosses, profile, settings, purchases, lessons] = await Promise.all([db.days.toArray(), db.cards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), getSettings(), db.purchases.toArray(), db.schoolLessons.toArray()])
    const bonus = bonusKm(bosses)
    const km = totalKm(days, bonus)
    const route = routeCities(profile?.homeCity)
    const progress = routeProgress(route, phases, cards, bosses, profile?.level, settings.openedBosses)
    const current = progress.find((p) => p.status === 'current')
    // The last city open for study (the motorhome's or one ahead of it) and what opens the next.
    const frontier = progress.findLast((p) => p.status === 'current' || p.status === 'early')
    const nextOpening = frontier ? studyOpening(progress, progress.indexOf(frontier) + 1) : null
    const now = new Date()
    const tryAt = current?.bossReady ? nextTryAt(current.city.phaseId, bosses, now) : null
    // No current city: the motorhome waits at the customs (🛂 Aduana) of a leg.
    const customs = current ? null : pendingCustoms(route, bosses)
    const customsTryAt = customs ? nextTryAt(customsId(customs), bosses, now) : null
    return { km, customs, frontier, nextOpening, customsNow: customsTryAt !== null && customsTryAt <= now, goalMinutes: settings.dailyGoalMinutes, fuel: fuelLeft(days, purchases, fuelBonus(days, purchases, bosses, lessons, now)), spares: sparesLeft(purchases), level: levelOf(km).level, current, profile, bossNow: tryAt !== null && tryAt <= now,
      needsLicense: !!profile?.level && NEEDS_LICENSE.includes(profile.level) && !hasLicense(bosses),
      offerPlacement: placementOffer(profile?.level, bosses),
      insuranceDue: cards.length > 0 && backupDue(settings.backupReminderDays, settings.lastBackupAt, profile?.createdAt, now),
      panel: tripState(bosses, profile?.level) }
  })
  useRememberOpenedBosses(trip?.current ? [trip.current] : undefined)

  return (
    <section className="screen">
      <header className="hero">
        <p className="eyebrow">
          {trip?.current ? `Fase ${trip.current.city.number} · ${trip.current.city.name}` : trip?.customs ? `🛂 Aduana do trecho ${trip.customs}` : 'Fronteira à vista'}
        </p>
        <h1>{trip?.profile ? `Olá, ${trip.profile.name}! 🚐` : 'Bem-vindo ao WordTrip 🚐'}</h1>
        <p>
          {trip?.profile ? `O ${trip.profile.motorhomeName} está pronto para mais um trecho.` : 'Sua viagem de motorhome até a fluência em inglês começa aqui.'}
          {trip?.current && <> <Link to="/mapa">Ver no mapa</Link></>}
        </p>
        {trip && (
          <div className="trip-stats">
            <Info label={<StatTile icon="🎓" value={trip.needsLicense ? 'CNH' : trip.current?.city.cefr ?? trip.customs ?? 'B2'} unit={trip.needsLicense ? 'autoescola' : 'trecho'} />}>
              <strong>Em que nível você está.</strong> {trip.needsLicense
                ? 'Você ainda está na Autoescola: passe na prova da CNH para pegar a estrada no trecho A1.'
                : `Você está no trecho ${trip.current?.city.cefr ?? trip.customs ?? 'B2'} da viagem. A1 e A2 são o básico (Brasil e América do Sul), B1 é o intermediário e B2 a meta final, já perto de Nova York.`}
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
            {trip.spares > 0 && (
              <Info label={<StatTile icon="🛞" value={String(trip.spares)} unit={trip.spares === 1 ? 'estepe' : 'estepes'} />}>
                <strong>Estepes.</strong> Você tem {trip.spares} de {SPARE_TIRE.max}. Se ficar um dia sem estudar, no dia seguinte o app troca o pneu sozinho e a sua sequência continua. Compre mais na <Link to="/loja">lojinha do posto</Link>.
              </Info>
            )}
          </div>
        )}
      </header>

      {pendingDuel() && (
        <div className="card boss-invite">
          <h2>⚔️ Tem um duelo esperando por você! <InfoIcon>Um amigo mandou um desafio por link. Você responde às mesmas palavras e o app compara os resultados.</InfoIcon></h2>
          <p>Você abriu o link de um desafio antes de montar o seu motorhome. Agora é a sua vez de responder.</p>
          <Link className="button primary" to={pendingDuel() ?? '/caravana'} onClick={clearPendingDuel}>Ver o desafio</Link>
        </div>
      )}

      <StreakCalendar />

      {trip?.bossNow && trip.current && (
        <div className="card boss-invite">
          <h2>⚔️ O chefão de {trip.current.city.name} apareceu! <InfoIcon>Cada cidade termina num chefão: uma prova com as palavras dela. Passa com 70% e o placar só aparece no fim. Começou, valeu: sair conta como tentativa.</InfoIcon></h2>
          <p>Você já domina {Math.round(trip.current.share * 100)}% das palavras da cidade. Vença o chefão para seguir viagem.</p>
          {featuresOpenedBy(trip.current.city.phaseId).length > 0 && (
            <p>🎁 Vencendo, o motorhome ganha: {featuresOpenedBy(trip.current.city.phaseId).map((f) => `${f.icon} ${f.name}`).join(', ')}.</p>
          )}
          <Link className="button primary" to={`/chefao/${trip.current.city.phaseId}`}>Enfrentar o chefão</Link>
        </div>
      )}

      {trip?.customsNow && trip.customs && (
        <div className="card boss-invite">
          <h2>🛂 A Aduana do trecho {trip.customs} abriu! <InfoIcon>No fim de cada trecho, a Aduana faz uma prova com as palavras de todas as cidades dele. Passa com 70% e o placar só aparece no fim. Começou, valeu: sair conta como tentativa.</InfoIcon></h2>
          <p>Passe na prova do trecho para ganhar o upgrade do motorhome e seguir viagem.</p>
          <Link className="button primary" to={`/aduana/${trip.customs}`}>🛂 Enfrentar a aduana</Link>
        </div>
      )}

      {trip?.needsLicense && (
        <div className="card school-gate">
          <h2>🚗 Primeiro, a Autoescola <InfoIcon>Todo viajante começa aqui. A prova da CNH confirma que você tem o básico para entender os cards; passando, o mapa e as cidades abrem.</InfoIcon></h2>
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
              <strong>{plan.reviewsPlanned}</strong> revisões + <strong>{plan.newRemaining}</strong> novas
              {plan.estimatedMinutes > 0 && <> · cerca de {plan.estimatedMinutes} min</>}
            </p>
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
          <h2>🚗 Autoescola <InfoIcon>As trilhas do app: gramática, coringas, números, direções, ditado, IPA e Who am I?, cada uma com desafios, mini chefões e medalhas 🥇🥈🥉. Não mexem no calendário de revisões. Na 🪪 Habilitação ficam as aulas iniciais e a prova da CNH, que depois servem de reciclagem.</InfoIcon></h2>
          <MoreText>Trilhas com desafios, mini chefões e medalhas 🥇. Sem limite diário: treine o que quiser, quando quiser.</MoreText>
          <ButtonBlock block="school" panel={trip.panel} homeCity={trip.profile?.homeCity} dev={dev} />
        </div>
      )}

      {trip && (
        <div className="card">
          <h2>🎛️ Painel do motorhome <InfoIcon>As ferramentas da viagem: 🔁 Revisões, 🔧 Oficina, ⭐ Favoritos, a lojinha, 🏨 Hotel, 🚐 Caravana e 📻 Rádio. Algumas peças abrem com os chefões; os botões com 🔒 mostram quando e, tocando, você dá uma espiada. A 🎛️ Garagem, no fim, lista todas as peças.</InfoIcon></h2>
          <MoreText>As ferramentas da viagem: os seus cards, a lojinha, o descanso e os amigos. Novas peças chegam com os chefões.</MoreText>
          <ButtonBlock block="panel" panel={trip.panel} homeCity={trip.profile?.homeCity} dev={dev} />
          <GarageLine panel={trip.panel} homeCity={trip.profile?.homeCity} />
        </div>
      )}


      {trip?.offerPlacement && (
        <div className="card school-gate">
          <h2>📝 Prova de nivelamento <InfoIcon>Uma prova para quem já sabe inglês pular trechos. Começou, valeu: sair conta como tentativa. São {PLACEMENT_TRIES} tentativas, com espera crescente entre elas. Passando, as cidades do trecho ficam concluídas e você ganha km e ⛽ de bônus.</InfoIcon></h2>
          <MoreText className="">{trip.offerPlacement === 'A1'
            ? `Já sabe o básico? Passe na prova do trecho A1, as cidades do Brasil ficam concluídas e você ganha ${fmt(PLACEMENT_BONUS.A1)} km e ⛽ de bônus. Antes, vale fazer alguns exercícios das cidades do Brasil para pegar o jeito do app.`
            : `Vai bem no A2? Passe na prova do trecho A2, as cidades da América do Sul ficam concluídas, o B1 abre e você ganha ${fmt(PLACEMENT_BONUS.A2)} km e ⛽ de bônus.`}</MoreText>
          <Link className="button primary" to="/nivelamento">Fazer a prova</Link>
        </div>
      )}

      <SyncCard compact />
      <InstallTip />

      {trip?.insuranceDue && (
        <div className="card insurance-invite">
          <h2>🛡️ Hora de renovar o seguro do motorhome <InfoIcon>O seguro é um arquivo de backup com todo o seu progresso. Guarde-o fora do celular (Drive, e-mail) para recuperar a viagem se trocar ou perder o aparelho.</InfoIcon></h2>
          <p>Salve um arquivo com o seu progresso para não perder nada se algo acontecer com o celular.</p>
          <Link className="button primary" to="/ajustes">Ir para o seguro</Link>
        </div>
      )}

      {workshop && trip && featureStatus('workshop', trip.panel, dev) === 'open' && <WorkshopInvite reason={workshop} />}
      {trip && featureStatus('workshop', trip.panel, dev) === 'open' && <RivalBanner />}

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

function WorkshopInvite({ reason }: { reason: WorkshopReason }) {
  return (
    <div className="card workshop-invite">
      <h2>🔧 Parada na Oficina <InfoIcon>A Oficina junta as palavras que travam de verdade (erradas em 3 dias diferentes em 30 dias, esquecidas 2 vezes em 60 dias ou marcadas com 🚨) e faz um treino rápido só com elas, sem mexer no calendário de revisões.</InfoIcon></h2>
      <p>{INVITE[reason]}</p>
      <Link className="button primary" to="/oficina">Ir para a Oficina</Link>
    </div>
  )
}

/** The figures at the top: icon, number and unit stacked, so all of them fit side by side on a phone. */
function StatTile({ icon, value, unit }: { icon: string; value: string; unit: string }) {
  return (
    <span className="stat-tile">
      <span aria-hidden="true">{icon}</span>
      <strong>{value}</strong>
      <small>{unit}</small>
    </span>
  )
}

/** A block of buttons (Autoescola or Painel): the first ones, and the rest behind "Ver todas". */
function ButtonBlock({ block, panel, homeCity, dev }: { block: BlockId; panel: ReturnType<typeof tripState>; homeCity?: string; dev: boolean }) {
  const [all, setAll] = useState(false)
  const buttons = blockButtons(block, panel, dev)
  const shown = all ? buttons : buttons.slice(0, BLOCK_VISIBLE)
  return (
    <>
      <div className="gym-grid">
        {shown.map((b) => b.status === 'open'
          ? <Link key={b.id} className="button" to={b.to}>{b.icon} {b.label}</Link>
          : (
            // Locked, but it still opens: the page shows a peek of what is coming.
            <Link key={b.id} className="button feature-locked" to={b.to}>
              <span>🔒 {b.icon} {b.label}</span>
              <OneLine className="lock-when">{lockWhen(b.id as FeatureId, homeCity)}</OneLine>
            </Link>
          ))}
      </div>
      {buttons.length > BLOCK_VISIBLE && (
        <button type="button" className="practice-toggle" onClick={() => setAll(!all)} aria-expanded={all}>
          {all ? '▴ Mostrar menos' : `▾ Ver todas (${buttons.length})`}
        </button>
      )}
    </>
  )
}

/** "chefão de Foz do Iguaçu" or "Aduana do B1", under a 🔒 button. */
function lockWhen(id: FeatureId, homeCity?: string): string {
  return milestoneText(FEATURES.find((f) => f.id === id)!.opens, homeCity).replace(/^(vencer|passar na) (o |a )?/, '')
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
