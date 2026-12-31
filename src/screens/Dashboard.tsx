import { fmtPct, scorePct } from '../game/score.ts'
import Segmented from '../components/Segmented.tsx'
import { isCityId, isEnglish, TRIP, type Trip } from '../language.ts'
import { LEG_NAMES_BY_TRIP } from '../content/legs.ts'
import { asOtherTrip, otherTrip, otherTripAttempts, tripOf, TRIPS } from '../game/trips.ts'
import { scenePicture } from '../components/pictures.ts'
import { useShareTraveler, withArt } from '../components/shareArt.ts'
import { Fragment, useState, type ReactNode } from 'react'
import { studyTime } from '../game/duration.ts'
import ErrorCompare from '../components/ErrorCompare.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import ShareButton from '../components/ShareButton.tsx'
import Fold from '../components/Fold.tsx'
import Crowns from '../components/Crowns.tsx'
import PeriodReports, { TotalReport } from '../components/PeriodReports.tsx'
import VocabularySize from '../components/VocabularySize.tsx'
import FuelStatement from '../components/FuelStatement.tsx'
import StackedBar from '../components/StackedBar.tsx'
import { otherTripRoute, routeCities } from '../game/route.ts'
import { weeklyCard } from '../share/cards.ts'
import { allSenses, packs } from '../content/index.ts'
import { cityTestsByLeg, medalFor, testDates, testStats, type TestStats, type TestTry } from '../game/testStats.ts'
import { grammarMisses } from '../game/errorCompare.ts'
import { formMistakes, grammarBoosts } from '../workshop/grammarBoost.ts'
import { BOSS_PASS_SHARE } from '../game/boss.ts'
import { roadOf } from '../game/road.ts'
import { cefrOfCustoms, isCustomsId } from '../game/customs.ts'
import { isFinalId } from '../game/finalBoss.ts'
import type { City } from '../content/types.ts'
import { db, isStudyDay } from '../db/db.ts'
import { TOPIC_ICON, TOPIC_PT } from '../game/preview.ts'
import { levelOf, totalKm } from '../game/progress.ts'
import { bonusKm } from '../game/bossBonus.ts'
import { TRAIL_ICON, trailBossRecords } from '../game/trailBosses.ts'
import { coveredDates, isMasterPack, packBossId, packBossWords, spareDates, sparesLeft, sparesUsed } from '../game/shop.ts'
import { hotelDates } from '../game/vacation.ts'
import { calendarShare, longestStreak, studyCalendar, type CalendarDay } from '../game/constancy.ts'
import { countTotal, GRADES, gradeReport, type GradeReport } from '../game/grades.ts'
import { localDate } from '../study/session.ts'
import { dayPlan } from '../study/session.ts'
import { useToday } from './useToday.ts'
import { wordOrigin } from '../content/origin.ts'
import { EXPLORER_PREFIX } from '../explorer/explorer.ts'
import { isSkipped } from '../study/skipped.ts'
import type { StudyCard } from '../db/db.ts'
import { firmCounts, dueAfter, forecast, heatShades, forecastOrigins, groupByTopic, lastWeek, hardestWords, lightCounts, minutesPerDay, streak, studyAverages, topicStats, worstFirst, type DayBar } from '../game/stats.ts'
import { LIGHTS, lightSummary } from '../study/lights.ts'
import { addLight, lightOf, type Light } from '../study/scheduler.ts'

// Dashboard: how the learner is doing — words by traffic light, streak, study time, upcoming
// reviews, accuracy, hardest words and topics. Everything comes from the local database.

const ORDER: Light[] = ['discovering', 'learning', 'learned']
const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

const duration = (seconds: number) => studyTime(seconds / 60)

export default function Dashboard() {
  const day = useToday()
  const traveler = useShareTraveler()
  const data = useLiveQuery(async () => {
    const now = new Date()
    const plan = await dayPlan(now)
    const [cards, reviews, days, ipaCards, bosses, profile, purchases, lessons] = await Promise.all([
      db.cards.toArray(), db.reviews.toArray(), db.days.toArray(), db.ipaCards.toArray(), db.bossAttempts.toArray(), db.profile.get('me'), db.purchases.toArray(), db.schoolLessons.toArray(),
    ])
    const route = routeCities(profile?.homeCity)
    const city = route[roadOf(route, bosses).last]
    return { cards, reviews, days, ipaCards, city, route, tests: testStats(bosses.filter((a) => tripOf(a.phaseId) !== otherTrip())), otherTests: otherTripAttempts(bosses).length ? testStats(asOtherTrip(bosses)) : null, otherRoute: otherTripRoute(profile?.homeCity), misses: grammarMisses(reviews, bosses), boosts: grammarBoosts(formMistakes(reviews, bosses), lessons, now), trails: trailBossRecords(lessons), bonus: bonusKm(bosses), covered: coveredDates(purchases), spareDays: spareDates(purchases), hotelDays: hotelDates(purchases), usedSpares: sparesUsed(purchases), spares: sparesLeft(purchases), plannedToday: plan.reviewsPlanned, skippedLeft: plan.skippedLeft, now }
  }, [day])
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { cards, reviews, days, ipaCards, city, route, tests, otherTests, otherRoute, trails, bonus, covered, spareDays, hotelDays, usedSpares, spares, plannedToday, skippedLeft, now } = data
  const inARow = streak(days, now, covered)
  const senses = new Map(allSenses().map((s) => [s.id, s]))
  const counts = lightCounts(cards)
  const km = totalKm(days, bonus)
  const { level } = levelOf(km)
  const studiedDays = days.filter(isStudyDay).length
  const totalSeconds = days.reduce((sum, d) => sum + d.activeSeconds, 0)
  const grades = gradeReport(reviews)
  const hotelUsed = [...hotelDays].filter((d) => d <= localDate(now)).length
  const share = calendarShare(days, covered, now)
  const hard = hardestWords(cards, reviews, senses)
  const topics = topicStats(cards, reviews, senses)
  // Sounds never trained have no light, like words never seen.
  const ipaCounts: Record<Light, number> = { discovering: 0, learning: 0, learned: 0 }
  for (const c of ipaCards) addLight(ipaCounts, c.fsrs)

  return (
    <section className="screen">
      <p className="eyebrow page-title">📊 Dashboard</p>
      <h1 className="page-title">Sua evolução</h1>
      <TotalReport />
      {cards.length === 0 ? (
        <div className="card">
          <p>Ainda não há números para mostrar. Estude as primeiras palavras e volte aqui para ver sua evolução.</p>
          <Link className="button primary" to="/estudar">Estudar agora</Link>
        </div>
      ) : (
        <>
          <Fold title="🚦 Suas palavras" info={<>Cada palavra estudada ganha uma cor: vermelha quando você erra ou esquece, amarela enquanto aprende e verde quando ela só volta daqui a 21 dias ou mais. Toque na barra para ampliar: amarelo e verde se dividem em dois tons, <strong>frágil</strong> (claro, volta logo) e <strong>firme</strong> (escuro, aguenta mais tempo), com os percentuais e quando cada tom volta. Toque de novo para voltar às três cores.</>}>
            <div className="stat-tiles">
              {ORDER.map((light) => (
                <div key={light} className={`stat-tile state-${light}`}>
                  <span className="stat-number"><span className="stat-icon" aria-hidden="true">{LIGHTS[light].icon}</span> {counts[light]}</span>
                  <span>{LIGHTS[light].label}</span>
                </div>
              ))}
            </div>
            <StackedBar counts={counts} total={cards.length} firm={firmCounts(cards)} />
            <p className="muted">{cards.length} palavras estudadas até agora.</p>
          </Fold>

          <Fold title="🔥 Constância" info="Quantos dias seguidos você estudou, quantos dias de estudo já somou e o tempo total. O calendário mostra as últimas 12 semanas: estudou, estepe, hotel ou parado. Quanto mais km você rodou no dia, mais escuro o quadrado (comparado ao seu melhor dia das 12 semanas). Um estepe ou um dia de hotel cobre um dia parado sem quebrar a sequência. Maior sequência, estepes e dias de hotel contam desde o primeiro dia. Se você ficar 14 dias ou mais parado, o percentual de dias com estudo recomeça a contar da sua volta.">
            <div className="stat-tiles">
              <div className="stat-tile"><span className="stat-number">{inARow}</span><span>dias seguidos</span></div>
              <div className="stat-tile"><span className="stat-number">{studiedDays}</span><span>dias de estudo</span></div>
              <div className="stat-tile"><span className="stat-number">{duration(totalSeconds)}</span><span>no total</span></div>
            </div>
            <p className="block-label">Últimas 12 semanas</p>
            <StudyCalendar calendar={studyCalendar(days, spareDays, hotelDays, now)} />
            <div className="stat-tiles">
              <div className="stat-tile"><span className="stat-number">{longestStreak(days, covered)}</span><span>maior sequência</span></div>
              <div className="stat-tile"><span className="stat-number">{usedSpares}</span><span>{usedSpares === 1 ? 'estepe usado' : 'estepes usados'}</span></div>
              <div className="stat-tile"><span className="stat-number">{hotelUsed}</span><span>{hotelUsed === 1 ? 'dia de hotel' : 'dias de hotel'}</span></div>
            </div>
            {share.total > 0 && <p className="muted">Nas últimas 12 semanas: {share.studied} de {share.total} {share.total === 1 ? 'dia' : 'dias'} com estudo ({pct(share.studied, share.total)}%).</p>}
            <p className="muted">🛣️ {km} km rodados · nível {level} · 🛞 {spares} {spares === 1 ? 'estepe' : 'estepes'} no motorhome</p>
            <ShareButton
              card={withArt(weeklyCard({ city: city.name, streak: inARow, learned: counts.learned, ...lastWeek(days, now) }), traveler && { kind: 'week', scene: scenePicture(now.getHours()).src, traveler, city: city.name })}
              label="📤 Compartilhar o resumo da semana"
            />
          </Fold>

          <Fold title="⏱️ Tempo de estudo" info="Minutos estudados em cada um dos últimos 7 dias. A linha tracejada é a sua média histórica: o total de minutos dividido pelos dias em que você estudou. Embaixo, a média dos dias de estudo dos últimos 7 dias × a histórica. Dias parados ficam de fora das duas. Toque no gráfico para ver o valor da média.">
            <StudyTime bars={minutesPerDay(days, now)} averages={studyAverages(days, now)} />
          </Fold>

          <Fold title="📅 Revisões dos próximos dias" info={<>Quantas palavras voltam em cada dia; hoje inclui as atrasadas. A parte escura de hoje cabe na sua meta e está no Plano de hoje. A parte clara não cabe: fica para amanhã e já aparece somada na coluna de amanhã. Para adiantar, use Só revisão. Toque numa barra para ver de onde vêm as revisões do dia. Em 30 e 60 dias, cada quadrado é um dia: quanto mais escuro, mais revisões; toque nele para ver a data e a origem.</>}>
            <Forecast cards={cards.filter((c) => !isSkipped(c))} now={now} plannedToday={plannedToday} />
            {skippedLeft > 0 && <p className="muted small-note">Fora da conta: {skippedLeft === 1 ? '1 palavra pulada' : `${skippedLeft} palavras puladas`} no nivelamento, que {skippedLeft === 1 ? 'volta' : 'voltam'} aos poucos, em até um terço das revisões do dia.</p>}
          </Fold>

          <Fold title="🎯 Acertos" info="Como suas respostas se dividem entre as notas: Errei, Difícil, Bom, Fácil e Super Fácil. As barras comparam o histórico com os seus últimos 30 dias de estudo (dias parados ficam de fora). Embaixo, o total de cada nota desde o começo e os acertos dos últimos 30 dias de estudo. Usar a tradução não é problema: ela serve para o app saber quando mostrar a palavra de novo. Palavras pegas nas provas não entram.">
            {grades.answers === 0 ? (
              <p className="muted">Nenhuma resposta ainda.</p>
            ) : (
              <Grades report={grades} />
            )}
          </Fold>

          <Fold title="🔍 Padrões de erros" info="Os erros de gramática (como o -s da 3ª pessoa, o plural ou o passado) e de ortografia, nas provas e no dia a dia. As barras mostram, de cada 100 erros de cada lado, quantos são de cada tipo: assim dá para comparar mesmo com muito mais respostas no dia a dia e ver o que treinar antes da próxima prova. Esquecer a palavra fica de fora: está em Palavras mais difíceis.">
            {data.misses.length === 0 ? (
              <p className="muted">Quando você errar a forma de uma palavra (como o -s da 3ª pessoa ou o passado), nas provas ou no estudo, aparece aqui com o atalho para treinar.</p>
            ) : (
              <ErrorCompare misses={data.misses} now={now} testName={(id) => testName(id, [...route, ...otherRoute])} boosted={new Map(data.boosts.map((b) => [b.kind, b.count]))} />
            )}
          </Fold>

          <Fold title="🧗 Palavras mais difíceis" info="As palavras com mais erros, separadas por tema. No topo fica o tema com a palavra vermelha de mais erros. Erros de forma (como -s ou -ed) ficam de fora. Toque numa palavra para abrir no dicionário.">
            {hard.length === 0 ? (
              <p className="muted">Nenhuma palavra difícil por enquanto. Quando você errar ou esquecer alguma, ela aparece aqui.</p>
            ) : (
              <>
                <p className="muted">As {hard.length} palavras com mais erros (fora erros de forma, como -s ou -ed), por tema.</p>
                {groupByTopic(hard, (h) => h.sense, TOPIC_PT, worstFirst).map((group) => (
                  <details key={group.key} className="more-word hard-group">
                    <summary><span className="summary-line"><span>{capitalize(group.name)} · {group.items.length}</span> <span aria-hidden="true">{lightSummary(group.items.map((h) => lightOf(h.card.fsrs)))}</span></span></summary>
                    <ol className="hard-words">
                      {group.items.map(({ sense, card, mistakes }, i) => {
                        const light = lightOf(card.fsrs)
                        return (
                          <li key={card.id}>
                            <span className="hard-word">
                              {light && <span className="hard-light" title={LIGHTS[light].label} aria-label={LIGHTS[light].label}>{LIGHTS[light].icon}</span>}
                              {i + 1}. <Link to={`/dicionario/${encodeURIComponent(sense.lemma)}`}><strong>{sense.lemma}</strong></Link>
                              {sense.translationPt && <span className="muted"> · {sense.translationPt}</span>}
                            </span>
                            <span className="muted hard-count">{mistakes} {mistakes === 1 ? 'erro' : 'erros'}</span>
                          </li>
                        )
                      })}
                    </ol>
                  </details>
                ))}
                <Link className="button" to="/oficina">🔧 Reforçar na Oficina</Link>
              </>
            )}
          </Fold>

          <Fold title="🏷️ Por tema" info="Suas palavras separadas por tema, com o percentual de acertos de cada um (✔️). Cada palavra conta uma vez, no tema principal dela. Toque numa barra para ver o percentual de cada cor e os tons frágil e firme do amarelo e do verde.">
            <ul className="topic-stats">
              {topics.map((t) => (
                <li key={t.topic}>
                  <p className="topic-line">
                    <strong>{t.topic === 'other' ? '📓 Outras' : `${TOPIC_ICON[t.topic]} ${TOPIC_PT[t.topic]}`}</strong>
                    <span className="muted topic-summary">{t.total} {t.total === 1 ? 'palavra' : 'palavras'}{t.answers > 0 && ` · ${pct(t.correct, t.answers)}% ✔️`}</span>
                  </p>
                  <StackedBar counts={t.counts} total={t.total} firm={t.firm} />
                </li>
              ))}
            </ul>
          </Fold>

          <Fold title="🏕️ Trilha de IPA" info="Os sons da Trilha de IPA no mesmo semáforo das palavras. Som que você ainda não treinou fica sem cor.">
            <div className="stat-tiles">
              {ORDER.map((light) => (
                <div key={light} className={`stat-tile state-${light}`}>
                  <span className="stat-number"><span className="stat-icon" aria-hidden="true">{LIGHTS[light].icon}</span> {ipaCounts[light]}</span>
                  <span>{LIGHTS[light].label}</span>
                </div>
              ))}
            </div>
            <Link className="button" to="/ipa">Ir para a Trilha de IPA</Link>
          </Fold>
        </>
      )}
      <VocabularySize />
      <FuelStatement />
      {(tests.length > 0 || trails.length > 0 || otherTests) && <TestsCard tests={tests} trails={trails} route={route} other={otherTests ? { tests: otherTests, route: otherRoute } : undefined} />}
      <Crowns />
      <PeriodReports />
    </section>
  )
}

/** The pack of a pack mini-boss id ("pack:pets" → "Animais 1 · Pets"). */
const packName = (id: string) => packs.find((p) => p.id === id.slice('pack:'.length))?.name ?? 'pacote'

/** Name of a test from its id: city bosses ("12. Nassau", the number that matches the two English trips), customs, pack mini-bosses, the CNH and placement tests. */
function testName(id: string, route: City[]): string {
  if (id === 'school:cnh') return '🪪 Prova da CNH'
  if (id.startsWith('placement:')) return `📝 Nivelamento ${id.slice('placement:'.length)}`
  if (id.startsWith('pack:')) return `🏪 ${packBossWords(id).boss} · ${packName(id)}`
  if (isCustomsId(id)) return `Aduana · fim do trecho ${cefrOfCustoms(id)}`
  if (isFinalId(id)) return `🏆 Chefão Final · Round ${id.slice(-1)}`
  const city = route.find((c) => c.phaseId === id)
  return city ? `${city.number}. ${city.name}` : id
}

/**
 * One test, always in the same shape so it reads well on a narrow phone: the medal (or 🏆) in its
 * own column; the title in bold with the rest of the name in grey on the same line ("**Tempos
 * verbais** · Desafio 1 · Presente simples"); the lines with scores and dates below.
 */
function TestRow({ medal, name, children }: { medal: string; name: string; children: ReactNode }) {
  const cut = name.indexOf(' · ')
  const title = cut < 0 ? name : name.slice(0, cut)
  const rest = cut < 0 ? '' : name.slice(cut)
  return (
    <li className="test-row">
      <span className="test-medal" aria-hidden="true">{medal}</span>
      <div className="test-body">
        <p className="test-title"><strong>{title}</strong>{rest && <span className="muted">{rest}</span>}</p>
        {children}
      </div>
    </li>
  )
}

/** One line of a test: a grey label and its value ("Vencido em: 06/12/2026"). */
function TestLine({ label, children }: { label: string; children: ReactNode }) {
  return <p className="test-line"><span className="test-label">{label}:</span> {children}</p>
}

/** The best score of a test, the only one in color: green when it passes, red when it does not. */
function BestScore({ pct, passed }: { pct: number; passed: boolean }) {
  return <span className={`test-best ${passed ? 'ok' : 'wrong'}`}>{fmtPct(pct)}</span>
}

/** One line of tries, oldest first ("50% · 60% · 75%"); 🚪 was left in the middle. */
function TryLine({ label, tries, best }: { label: string; tries: TestTry[]; best?: TestTry }) {
  return (
    <TestLine label={`${label} (${tries.length})`}>
      {tries.map((x, i) => (
        <Fragment key={i}>
          {i > 0 && ' · '}
          {x.unfinished ? <span role="img" aria-label="saiu no meio">🚪</span> : x === best ? <BestScore pct={x.pct} passed={x.passed} /> : fmtPct(x.pct)}
        </Fragment>
      ))}
    </TestLine>
  )
}

/** Every test taken: tries, best and average score and the evolution, try by try. */
function TestsCard({ tests, trails, route, other }: { tests: TestStats[]; trails: ReturnType<typeof trailBossRecords>; route: City[]; other?: { tests: TestStats[]; route: City[] } }) {
  // English: the bosses of the two trips are never mixed; the button picks which one the map groups show.
  const [shown, setShown] = useState<Trip>(TRIP)
  const map = other && shown !== TRIP ? other : { tests, route }
  return (
    <Fold title="📝 Provas" info="Todas as provas que você fez, da mais recente para a mais antiga. 🏆 chefão de cidade vencido · medalha da melhor nota: 🥇 70% ou mais, 🥈 de 50% a 69%, 🥉 de 30% a 49%, sem medalha abaixo disso · só a melhor nota de cada prova fica colorida: verde se passou, vermelha se ainda não · 🚪 saiu no meio (fica fora da média).">
      {tests.length === 0 && trails.length === 0 && <p className="muted">Nenhuma prova ainda.</p>}
      {other && <Segmented label="Roteiro das provas" value={shown} options={(['us', 'uk'] as const).map((t) => ({ value: t, label: `${TRIPS[t].icon} ${TRIPS[t].name}` }))} onChange={setShown} />}
      {other && map.tests.every((t) => !isRouteTest(t.id)) && <p className="muted">Nenhum chefão enfrentado neste roteiro ainda.</p>}
      <CityTests tests={map.tests.filter((t) => isRouteTest(t.id))} route={map.route} legNames={isEnglish ? LEG_NAMES_BY_TRIP[shown] : undefined} />
      <TestGroup title="🏆 Chefão Final" tests={map.tests.filter((t) => isFinalId(t.id))} route={map.route} />
      <TestGroup title="📋 Autoescola e nivelamento" tests={tests.filter((t) => !isRouteTest(t.id) && !isFinalId(t.id) && !isPackTest(t.id))} route={route} />
      {(['Gramática', 'IPA', 'Ditado', 'Números', 'Direções', 'Palavras-coringa'] as const).map((trail) => {
        const list = trails.filter((t) => t.trail === trail)
        return list.length > 0 && (
          <details key={trail} className="month-group">
            <summary>{TRAIL_ICON[trail]} Trilha {trail === 'IPA' ? 'de IPA' : trail === 'Ditado' ? 'do ditado' : trail === 'Direções' ? 'de Direções' : trail === 'Gramática' ? 'de Gramática' : trail === 'Palavras-coringa' ? 'de Palavras-coringa' : 'dos números'} <span className="muted">({list.length})</span></summary>
            <ul className="test-stats">
              {list.map((t) => (
                <TestRow key={t.id} medal={medalFor(scorePct(t.best, t.total))} name={t.name}>
                  <TestLine label="Melhor nota"><BestScore pct={scorePct(t.best, t.total)} passed={!!t.passedAt} /></TestLine>
                  {t.passedAt && <TestLine label="Vencido em">{t.passedAt.toLocaleDateString('pt-BR')}</TestLine>}
                </TestRow>
              ))}
            </ul>
          </details>
        )
      })}
      <TestGroup title="🏪 Lojinha" tests={tests.filter((t) => isPackTest(t.id))} route={route} />
    </Fold>
  )
}

/** Mini bosses of the shop packs (ids from packBossId). */
const isPackTest = (id: string) => id.startsWith(packBossId(''))

/** City bosses and customs: the tests of the map, listed by level. */
const isRouteTest = (id: string) => isCityId(id) || isCustomsId(id)

/** The rows of a list of tests, newest first. */
function TestRows({ tests, route }: { tests: TestStats[]; route: City[] }) {
  return (
    <ul className="test-stats">
      {tests.map((t) => (
        <TestRow key={t.id} medal={t.passed && isCityId(t.id) ? '🏆' : t.passed && isCustomsId(t.id) ? '🛂' : medalFor(t.best)} name={isPackTest(t.id) ? packName(t.id) : testName(t.id, route)}>
          <TryLine label="Até passar" tries={t.tries} best={t.bestTry} />
          {t.retakes.length > 0 && <TryLine label="Refeitas" tries={t.retakes} best={t.bestTry} />}
          {testDates(t, isMasterPack(t.id) ? 'Aprovado em' : undefined).map((d) => <TestLine key={d.label} label={d.label}>{d.date}</TestLine>)}
          {t.average !== undefined && <TestLine label="Média geral">{fmtPct(t.average)}</TestLine>}
        </TestRow>
      ))}
    </ul>
  )
}

/** One kind of test, folded, newest first. */
function TestGroup({ title, tests, route }: { title: string; tests: TestStats[]; route: City[] }) {
  if (tests.length === 0) return null
  return (
    <details className="month-group">
      <summary>{title} <span className="muted">({tests.length})</span></summary>
      <TestRows tests={tests} route={route} />
    </details>
  )
}

/**
 * City bosses: one fold per level ("A1 · Brasil 🏆 12 de 12"), shown once its first boss is
 * beaten, and the boss being tried now on top.
 */
function CityTests({ tests, route, legNames }: { tests: TestStats[]; route: City[]; legNames?: Record<string, string> }) {
  if (tests.length === 0) return null
  const { next, legs } = cityTestsByLeg(tests, route, legNames)
  return (
    <details className="month-group">
      <summary>⚔️ Chefões das cidades <span className="muted">({tests.length})</span></summary>
      {next && (
        <p className="next-boss">⏳ <strong>Próximo: {isCustomsId(next.id) ? `🛂 Aduana do ${cefrOfCustoms(next.id)}` : testName(next.id, route)}</strong><br />
          <span className="muted">{next.tries.length} {next.tries.length === 1 ? 'tentativa' : 'tentativas'} · melhor {fmtPct(next.best)} (passa com {Math.round(BOSS_PASS_SHARE * 100)}%)</span></p>
      )}
      {legs.map((leg) => (
        <details key={leg.cefr} className="month-group">
          <summary><span className="summary-line"><span>{leg.cefr} · {leg.name}</span><span className="muted leg-count">🏆 {leg.beaten} de {leg.total}</span></span></summary>
          <TestRows tests={leg.tests} route={route} />
        </details>
      ))}
    </details>
  )
}

/** "35 no plano de hoje · 13 ficam para amanhã", shown under today's breakdown. */
function forecastLegend(today: DayBar): ReactNode {
  const carried = today.carried ?? 0
  if (!carried) return <>Todas as {today.value} revisões de hoje estão no Plano de hoje.</>
  return <><span className="bar-swatch" /> {today.value - carried} no plano de hoje · <span className="bar-swatch carried" /> {carried} {carried === 1 ? 'fica' : 'ficam'} para amanhã</>
}

const WEEKDAY_NAME: Record<string, string> = { dom: 'Domingo', seg: 'Segunda', ter: 'Terça', qua: 'Quarta', qui: 'Quinta', sex: 'Sexta', 'sáb': 'Sábado' }

/** Where a card's word comes from, for the forecast breakdown ("📍 Salvador", "🧃 Básicos"). */
const originTitle = (card: StudyCard) => wordOrigin(card.senseId)?.title ?? (card.senseId.startsWith(EXPLORER_PREFIX) ? '📓 Diário de bordo' : 'Outras')

/** One column per day. A column's `carried` part is drawn in a lighter tone on top. */
function BarColumn({ bar, max, state }: { bar: DayBar; max: number; state?: 'selected' | 'dimmed' }) {
  return (
    <div className={`bar-col${state ? ` ${state}` : ''}`}>
      <span className="bar-value">{bar.value}</span>
      <div className="bar-track">
        <div className="bar-stack" style={{ height: `${(bar.value / max) * 100}%` }}>
          {!!bar.carried && <div className="bar-fill carried" style={{ flex: bar.carried }} />}
          {bar.value - (bar.carried ?? 0) > 0 && <div className="bar-fill" style={{ flex: bar.value - (bar.carried ?? 0) }} />}
        </div>
      </div>
      <span className="bar-label">{bar.label}</span>
    </div>
  )
}

const barsLabel = (bars: DayBar[], unit: string) => bars.map((b) => `${b.label}: ${b.value} ${unit}${b.carried ? ` (${b.carried} de hoje para amanhã)` : ''}`).join(', ')

/**
 * Minutes of the last 7 days, with the dashed line of the historical average over the bars, and
 * below them the two averages side by side and the difference in words.
 */
function StudyTime({ bars, averages }: { bars: DayBar[]; averages: { week: number; history: number } }) {
  const max = Math.max(1, averages.history, ...bars.map((b) => b.value))
  const diff = averages.week - averages.history
  const minutes = (n: number) => `${n} ${n === 1 ? 'minuto' : 'minutos'}`
  const [showTag, setShowTag] = useState(false)
  return (
    <>
      <button type="button" className="bars-wrap bars-tap" aria-pressed={showTag} aria-label={`${barsLabel(bars, 'min')}. Média histórica: ${averages.history} min por dia. Toque para mostrar o valor da média.`} onClick={() => setShowTag((v) => !v)}>
        <span className="bars" aria-hidden="true">{bars.map((b) => <BarColumn key={b.date} bar={b} max={max} />)}</span>
        {averages.history > 0 && (
          // Bars are 110 px tall, above a label 0.8rem × 1.25 and the 4 px gap of the column.
          <span className="bars-average solid" style={{ bottom: `calc(1rem + 4px + ${(averages.history / max) * 110}px)` }}>
            {showTag && <span className="bars-average-tag">média {averages.history} min</span>}
          </span>
        )}
      </button>
      {averages.history > 0 && (
        <>
          <div className="stat-tiles">
            <div className="stat-tile"><span className="stat-number">{averages.week} min</span><span>por dia de estudo nos últimos 7</span></div>
            <div className="stat-tile"><span className="stat-number">{averages.history} min</span><span>por dia de estudo na média histórica</span></div>
          </div>
          <p className="muted">
            {averages.week === 0 ? 'Nenhum dia de estudo nos últimos 7 dias.' : diff === 0 ? 'Nos últimos 7 dias, seus dias de estudo ficaram na sua média.' : `Nos últimos 7 dias, cada dia de estudo teve ${minutes(Math.abs(diff))} a ${diff > 0 ? 'mais' : 'menos'} que a sua média.`}
          </p>
        </>
      )}
    </>
  )
}

const FORECAST_DAYS = [7, 30, 60] as const

/** 📅 Revisões dos próximos dias: the bars of the week, or a heat map of the next 30 or 60 days. */
function Forecast({ cards, now, plannedToday }: { cards: StudyCard[]; now: Date; plannedToday?: number }) {
  const [days, setDays] = useState<(typeof FORECAST_DAYS)[number]>(7)
  const bars = forecast(cards, now, plannedToday, days)
  return (
    <>
      <div className="chips forecast-days">
        {FORECAST_DAYS.map((n) => <button key={n} type="button" className="chip" aria-pressed={days === n} onClick={() => setDays(n)}>{n} dias</button>)}
      </div>
      {days === 7 ? <ForecastBars bars={bars} cards={cards} now={now} /> : <ForecastHeat key={days} bars={bars} cards={cards} now={now} />}
    </>
  )
}

/** One square a day, Monday to Sunday, one column a week: the more reviews, the darker. */
function ForecastHeat({ bars, cards, now }: { bars: DayBar[]; cards: StudyCard[]; now: Date }) {
  const [picked, setPicked] = useState<number | null>(null)
  const shades = heatShades(bars.map((b) => b.value))
  const blank = (now.getDay() + 6) % 7
  const columns = Math.ceil((blank + bars.length) / 7)
  // Each month is named under the week it starts in (today's month, under the first one).
  const months = bars.flatMap((b, i) => (i === 0 || b.date.endsWith('-01') ? [{ name: MONTH[Number(b.date.slice(5, 7)) - 1], column: Math.floor((blank + i) / 7) + 1 }] : []))
  const later = dueAfter(cards, bars[bars.length - 1].date)
  const bar = picked === null ? undefined : bars[picked]
  const carriedIn = picked === 1 ? bar?.carried ?? 0 : 0
  return (
    <>
      <div className="cal-wrap heat-wrap">
        <div className="cal-days" aria-hidden="true"><span>seg</span><span /><span>qua</span><span /><span>sex</span><span /><span>dom</span></div>
        <div className="cal">
          {Array.from({ length: blank }, (_, i) => <span key={i} />)}
          {bars.map((b, i) => (
            <button key={b.date} type="button" className={`cal-day heat shade-${shades[i]}${i === 0 ? ' today' : ''}${picked === i ? ' picked' : ''}`} aria-pressed={picked === i}
              aria-label={`${shortDate(b.date)}: ${b.value} revisões`} onClick={() => setPicked(picked === i ? null : i)}>{bars.length <= 30 && b.value > 0 ? b.value : ''}</button>
          ))}
        </div>
      </div>
      <div className="heat-months" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }} aria-hidden="true">{months.map((m) => <span key={m.name} style={{ gridColumn: m.column }}>{m.name}</span>)}</div>
      <p className="cal-legend">menos revisões <span className="cal-shades">{[0, 1, 2, 3, 4].map((s) => <span key={s} className={`cal-day heat shade-${s}`} />)}</span> mais &nbsp; <span className="cal-day heat shade-0 today" />&nbsp; hoje</p>
      {bar && picked !== null && (
        <div className="day-detail">
          <p className="day-title">
            <strong>{shortDate(bar.date)} · {picked === 0 ? 'hoje' : picked === 1 ? 'amanhã' : `em ${picked} dias`} · {bar.value} {bar.value === 1 ? 'revisão' : 'revisões'}</strong>
            {picked === 0 && <span className="muted"> (com as atrasadas)</span>}
          </p>
          {bar.value === 0 ? <p className="muted">Nenhuma revisão neste dia.</p> : (
            <ul className="day-origins">
              {forecastOrigins(cards, now, bar.date, originTitle).map((o) => <li key={o.title}><span>{o.title}</span><strong>{o.count}</strong></li>)}
              {carriedIn > 0 && <li><span>➕ Que não couberam hoje</span><strong>{carriedIn}</strong></li>}
            </ul>
          )}
        </div>
      )}
      <p className="muted small-note">Depois desses {bars.length} dias: <strong>{later}</strong> {later === 1 ? 'palavra' : 'palavras'}.</p>
    </>
  )
}

/**
 * The reviews of the next days. Tapping a day shows below how many come from each city, shop
 * shelf or trail (never the words themselves); tapping it again hides it.
 */
function ForecastBars({ bars, cards, now }: { bars: DayBar[]; cards: StudyCard[]; now: Date }) {
  const [picked, setPicked] = useState<number | null>(null)
  const max = Math.max(1, ...bars.map((b) => b.value))
  const bar = picked === null ? undefined : bars[picked]
  const carriedIn = picked !== null && picked > 0 ? bar?.carried ?? 0 : 0
  const origins = bar ? forecastOrigins(cards, now, bar.date, originTitle) : []
  return (
    <>
      <div className="bars" role="group" aria-label={barsLabel(bars, 'revisões')}>
        {bars.map((b, i) => (
          <button key={b.date} type="button" className="bars-button" aria-pressed={picked === i} aria-label={`${b.label}: ${b.value} revisões`} onClick={() => setPicked(picked === i ? null : i)}>
            <BarColumn bar={b} max={max} state={picked === null ? undefined : picked === i ? 'selected' : 'dimmed'} />
          </button>
        ))}
      </div>
      {bar && (
        <div className="day-detail">
          <p className="day-title">
            <strong>{picked === 0 ? 'Hoje' : WEEKDAY_NAME[bar.label] ?? bar.label} · {bar.value} {bar.value === 1 ? 'revisão' : 'revisões'}</strong>
            {picked === 0 && <span className="muted"> (com as atrasadas)</span>}
          </p>
          {bar.value === 0 ? <p className="muted">Nenhuma revisão neste dia.</p> : (
            <ul className="day-origins">
              {origins.map((o) => <li key={o.title}><span>{o.title}</span><strong>{o.count}</strong></li>)}
              {carriedIn > 0 && <li><span>➕ Que não couberam hoje</span><strong>{carriedIn}</strong></li>}
            </ul>
          )}
          {picked === 0 && bar.value > 0 && <p className="bar-legend muted">{forecastLegend(bar)}</p>}
        </div>
      )}
    </>
  )
}

const shortDate = (date: string) => `${date.slice(8, 10)}/${date.slice(5, 7)}`

/** 🎯 Acertos: two bars per grade (history × last study days), the comparison of mistakes in words, the totals and the recent tiles. */
function Grades({ report }: { report: GradeReport }) {
  const historyTotal = countTotal(report.history)
  const recentTotal = countTotal(report.recent)
  const share = (n: number, total: number) => (total ? Math.round((n / total) * 100) : 0)
  const rows = GRADES.map((g) => ({ ...g, history: share(report.history[g.id], historyTotal), recent: share(report.recent[g.id], recentTotal) }))
  const max = Math.max(1, ...rows.flatMap((r) => [r.history, r.recent]))
  const again = rows[0]
  return (
    <>
      <p className="grade-legend"><span className="grade-swatch history" /> Histórico &nbsp; <span className="grade-swatch recent" /> Últimos 30 dias de estudo</p>
      <ul className="grade-rows">
        {rows.map((r) => (
          <li key={r.id} className="grade-row" aria-label={`${r.label}: ${r.history}% no histórico, ${r.recent}% nos últimos 30 dias de estudo`}>
            <span className="grade-name">{r.label}</span>
            <span className="grade-bars" aria-hidden="true">
              <span className="grade-line"><span className="grade-bar history" style={{ width: `${(r.history / max) * 78}%` }} /><span className="grade-pct muted">{r.history}%</span></span>
              <span className="grade-line"><span className="grade-bar recent" style={{ width: `${(r.recent / max) * 78}%` }} /><span className="grade-pct"><strong>{r.recent}%</strong></span></span>
            </span>
          </li>
        ))}
      </ul>
      {report.from && report.to && <p className="muted">Últimos 30 dias de estudo: de {shortDate(report.from)} a {shortDate(report.to)}. Dias parados ficam de fora.</p>}
      {recentTotal < historyTotal && (
        <p>{again.recent === again.history ? <>Nos últimos 30 dias de estudo você errou na sua média: <strong>{again.recent}%</strong>.</>
          : <>Nos últimos 30 dias de estudo você errou {again.recent < again.history ? 'menos' : 'mais'} que na sua média: <strong>{again.recent}%</strong> contra {again.history}%.</>}</p>
      )}
      <p className="block-label">Desde o começo · {historyTotal} {historyTotal === 1 ? 'resposta' : 'respostas'}</p>
      <div className="grade-cells">
        {GRADES.map((g) => (
          <div key={g.id} className="grade-cell"><strong>{report.history[g.id]}</strong><small>{share(report.history[g.id], historyTotal)}%</small><span>{g.label}</span></div>
        ))}
      </div>
      <p className="block-label">Últimos 30 dias de estudo</p>
      <div className="stat-tiles">
        <div className="stat-tile"><span className="stat-number">{pct(report.correct, report.answers)}%</span><span>de acertos</span></div>
        <div className="stat-tile"><span className="stat-number">{report.answers}</span><span>respostas</span></div>
        <div className="stat-tile"><span className="stat-number">{pct(report.withTranslation, report.answers)}%</span><span>com tradução</span></div>
      </div>
    </>
  )
}

const MONTH = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']
const CAL_KIND: Record<CalendarDay['kind'], string> = { studied: 'estudou', spare: 'estepe', hotel: 'hotel', missed: 'parado', empty: '' }

/** 🔥 Constância: 12 weeks, Monday to Sunday, one column a week, with the months below. */
function StudyCalendar({ calendar }: { calendar: CalendarDay[] }) {
  const months = [...new Set(calendar.map((d) => Number(d.date.slice(5, 7)) - 1))].map((m) => MONTH[m])
  const studied = calendar.filter((d) => d.kind === 'studied').length
  return (
    <>
      <div className="cal-wrap" role="img" aria-label={`Calendário das últimas 12 semanas: ${studied} dias com estudo`}>
        <div className="cal-days" aria-hidden="true"><span>seg</span><span /><span>qua</span><span /><span>sex</span><span /><span>dom</span></div>
        <div className="cal" aria-hidden="true">
          {calendar.map((d) => (
            <span key={d.date} className={`cal-day ${d.kind}${d.shade ? ` shade-${d.shade}` : ''}${d.today ? ' today' : ''}`} title={`${shortDate(d.date)}${CAL_KIND[d.kind] ? ` · ${CAL_KIND[d.kind]}` : ''}${d.kind === 'studied' ? ` · ${d.km} km` : ''}`}>
              {d.kind === 'spare' ? '🛞' : d.kind === 'hotel' ? '🏨' : ''}
            </span>
          ))}
        </div>
      </div>
      <div className="cal-months" aria-hidden="true">{months.map((m) => <span key={m}>{m}</span>)}</div>
      <p className="cal-legend">estudou: menos km <span className="cal-shades"><span className="cal-day shade-1" /><span className="cal-day shade-2" /><span className="cal-day shade-3" /><span className="cal-day shade-4" /></span> mais km</p>
      <p className="cal-legend"><span className="cal-day spare">🛞</span> estepe &nbsp; <span className="cal-day hotel">🏨</span> hotel &nbsp; <span className="cal-day missed" /> parado &nbsp; <span className="cal-day shade-4 today" />&nbsp;hoje</p>
    </>
  )
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

