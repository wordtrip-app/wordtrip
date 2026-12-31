import { fmtPct, hasPassed, passMark, PASS_FROM, scorePct } from '../game/score.ts'
import { COURSE } from '../language.ts'
import NewParts from '../components/NewParts.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ExamGate from '../components/ExamGate.tsx'
import SaveNudge from '../components/SaveNudge.tsx'
import ShareButton from '../components/ShareButton.tsx'
import { phases } from '../content/index.ts'
import { CUSTOMS_OFFICERS } from '../content/stories.ts'
import { LEGS } from '../content/legs.ts'
import type { Cefr } from '../content/types.ts'
import { db } from '../db/db.ts'
import { customsPicture } from '../components/pictures.ts'
import ResultTitle from '../components/ResultTitle.tsx'
import { useDevTools } from '../dev.ts'
import { useNewLook } from '../release.ts'
import { finishAttempt, leftLastTry, minutesFor, startAttempt } from '../game/attempts.ts'
import { BOSS_RETRY_HOURS, BOSS_TRIES_IN_A_ROW, makeBossQuestions, MOTORHOME_UPGRADES, nextTryAt, type BossQuestion } from '../game/boss.ts'
import { bossFuelFor, PERFECT_FIRST_TRY_FUEL } from '../game/bossBonus.ts'
import { CUSTOMS_QUESTIONS, customsId, customsPool } from '../game/customs.ts'
import { customsStatus, halfOf, nextMedalText, roadOf } from '../game/road.ts'
import RoadAhead from '../components/RoadAhead.tsx'
import { useExamGuard } from '../game/examGuard.ts'
import { routeCities } from '../game/route.ts'
import { fmt } from '../game/shop.ts'
import { bestPct, SILVER_FROM } from '../game/testStats.ts'
import { InfoIcon } from '../components/Info.tsx'
import RecordNote from '../components/RecordNote.tsx'
import { achievementCard } from '../share/cards.ts'
import { legMapPicture, useShareTraveler, withArt } from '../components/shareArt.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { mistakeOf, type ExamMistake } from '../study/errorKind.ts'
import { markExamMisses } from '../study/examMiss.ts'
import { timeUntil } from '../study/when.ts'
import { BossCharacter, BossQuestionCard, MedalGoal, TestPatterns, type Answer, type Missed } from './Boss.tsx'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'
import { VisaOffer } from '../components/TripSwitch.tsx'
import { openedByVisa } from '../game/released.ts'

// 🛂 Aduana: the written test of a whole leg, after the boss of its last city. Passing it crosses
// into the next leg, upgrades the motorhome and pays the customs ⛽. Same rules as a city boss:
// no hint, 70% to win, 2 tries in a row then 24 h, the score hidden until the end.

interface Result { passed: boolean; correct: number; total: number; missed: Missed[]; mistakes: ExamMistake[]; previousBest?: number }

export default function Customs() {
  useActiveTime(true)
  const { cefr } = useParams()
  const leg = LEGS.find((l) => l.cefr === cefr)
  const profile = useLiveQuery(() => db.profile.get('me'))
  const route = routeCities(profile?.homeCity)
  const [questions, setQuestions] = useState<BossQuestion[] | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [result, setResult] = useState<Result | null>(null)
  const [attemptId, setAttemptId] = useState<number | null>(null)
  const [retake, setRetake] = useState(false)
  useExamGuard(attemptId !== null && result === null)
  const dev = useDevTools()
  const newLook = useNewLook()
  const traveler = useShareTraveler()
  const data = useLiveQuery(async () => ({ cards: await db.cards.toArray(), attempts: await db.bossAttempts.toArray(), now: new Date() }))

  if (!leg) return <section className="screen"><p>Aduana não encontrada.</p><Link to="/mapa">Voltar ao mapa</Link></section>
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>

  const level = leg.cefr as Cefr
  const id = customsId(level)
  const cities = route.filter((c) => c.cefr === level)
  const last = cities[cities.length - 1]
  const next = route[route.indexOf(last) + 1]
  const officer = CUSTOMS_OFFICERS[level]
  const legMap = legMapPicture(level)
  const upgrade = MOTORHOME_UPGRADES[LEGS.indexOf(leg)]
  const halfCity = next && halfOf(route.filter((c) => c.cefr === next.cefr))
  const road = roadOf(route, data.attempts)
  const medal = road.medals.get(id)
  const missing = road.stop.kind === 'customs' && road.stop.cefr === level ? road.stop.missing : []
  const waitsFor = road.stop.kind === 'customs' && road.stop.cefr === level ? road.stop.blockedBy : undefined
  const title = `Aduana · fim do trecho ${level}`

  if (result) {
    const retryAt = nextTryAt(id, data.attempts, data.now)
    const retryNow = !result.passed && retryAt !== null && retryAt <= data.now
    const firstTry = data.attempts.filter((a) => a.phaseId === id && !a.visa).length === 1
    // A 🥈 crosses into half of the next leg, once every city of this one has its 🏆.
    const before = roadOf(route, data.attempts.filter((a) => a.id !== attemptId))
    const won = !result.passed && !before.medals.has(id) && medal === '🥈'
    const newRoad = road.crossed.has(id) && !before.crossed.has(id)
    const tryAgain = () => { setQuestions(null); setAnswers([]); setResult(null); setAttemptId(null); setRetake(false) }
    return (
      <section className="screen">
        <ResultTitle picture={newLook ? customsPicture(level) : null} name={officer.name} beaten={result.passed || retake}>{retake ? '🔁 Prova refeita' : result.passed ? '🛂 Passaporte carimbado!' : won ? (newRoad ? '🥈 Metade da estrada abriu!' : '🥈 Chegou à prata!') : '💥 Não foi dessa vez'}</ResultTitle>
        <div className="card">
          {!retake && <p className="muted">🛂 {result.passed ? `${officer.name} liberou a passagem!` : `${officer.name} ${won && newRoad ? 'deixou você seguir até a metade do próximo trecho' : 'pediu para você revisar e voltar'}.`}</p>}
          <p><strong>{result.correct}</strong> de {result.total} acertos ({fmtPct(scorePct(result.correct, result.total))}). {won ? 'O 🏆 pede' : 'Precisava de'} {passMark(result.total)} (70%).</p>
          {won && (
            <>
              {newRoad && next && halfCity ? <p>A estrada abriu até <strong>{halfCity.name}</strong> (cidade {halfCity.number}). Com o 🏆 aqui, o trecho {next.cefr} abre inteiro.</p> : <RoadAhead road={road} route={route} />}
              <p className="muted">O ⛽{upgrade ? ' e o upgrade do motorhome esperam' : ' espera'} pelo 🏆.</p>
              {newRoad && <NewParts milestone={id} />}
            </>
          )}
          {retake && <RecordNote previousBest={result.previousBest} pct={scorePct(result.correct, result.total)} />}
          <TestPatterns mistakes={result.mistakes} />
          <SaveNudge />
          {result.passed && !retake && (
            <>
              <p className="magnet"><span className="magnet-icon" aria-hidden="true">⛽</span><span><strong>+{fmt(bossFuelFor(id))} ⛽</strong>{firstTry && result.correct === result.total && <>, mais <strong>{PERFECT_FIRST_TRY_FUEL} ⛽</strong> por gabaritar na primeira tentativa</>}!</span></p>
              {upgrade && <p>{upgrade.icon} Upgrade no motorhome: <strong>{upgrade.name}</strong>. {upgrade.text}</p>}
              {!before.crossed.has(id) && <NewParts milestone={id} />}
              <div className="row share-row">
                <ShareButton card={withArt(achievementCard('leg', leg.name), traveler && legMap ? { kind: 'leg', map: legMap, cefr: leg.cefr } : null)} label="🛣️ Compartilhar o trecho" />
              </div>
              {missing.length > 0 ? <RoadAhead road={road} route={route} /> : next && before.crossed.has(id) ? <p>🛣️ O trecho {next.cefr} está aberto inteiro.</p> : next ? <p><MotorhomeIcon /> Próxima parada: <strong>{next.icon} {next.name}</strong>. {next.available ? phases.find((p) => p.id === next.phaseId)?.arrival : '🚧 As palavras desta cidade chegam numa próxima versão do app.'}</p>
                : <p>{COURSE.destinationIcon} Você chegou a {COURSE.destination}! Falta só o <Link to="/chefao-final">🏆 Chefão Final</Link>, que confere o {COURSE.name} da viagem inteira.</p>}
            </>
          )}
          {result.missed.length > 0 && (
            <>
              <p>{retake || result.passed ? 'O que escapou voltou para a sua revisão:' : `${retryNow ? 'Você ainda tem mais uma tentativa agora, com perguntas novas.' : `Foram 2 tentativas seguidas sem o 🏆: a aduana espera ${BOSS_RETRY_HOURS} horas pela revanche.`} O que escapou já voltou para a sua revisão:`}</p>
              <ul className="missed">
                {result.missed.map((m) => <li key={m.key}><strong>{m.text}</strong>{m.note && <span className="muted"> · {m.note}</span>}</li>)}
              </ul>
            </>
          )}
          {result.passed && !retake && <VisaOffer />}
          {(retryNow || retake) && <button className="button primary" onClick={tryAgain}>{retake ? '🔁 Refazer de novo' : '🛂 Tentar de novo'}</button>}
          <Link className={`button ${retryNow || retake ? '' : 'primary'}`} to="/mapa">Voltar ao mapa</Link>
        </div>
      </section>
    )
  }

  if (questions) {
    const finish = async (all: Answer[]) => {
      const missed = all.filter((a) => a.check === 'wrong')
      const correct = all.length - missed.length
      const passed = hasPassed(correct, all.length)
      const mistakes = missed.map(mistakeOf)
      // The record before this try (the try itself is already saved, unfinished, since it started).
      const previousBest = retake ? bestPct(id, data.attempts.filter((a) => a.id !== attemptId)) : undefined
      await db.transaction('rw', [db.bossAttempts, db.cards, db.reviews], async () => {
        if (attemptId !== null) await finishAttempt(attemptId, correct, all.length, passed, mistakes)
        await markExamMisses(missed.map((a) => a.question.sense.id), new Date(), mistakes)
      })
      setResult({ passed, correct, total: all.length, mistakes, previousBest, missed: missed.map((a) => ({ key: a.question.sense.id, text: a.question.answer, note: a.question.sense.translationPt })) })
    }
    if (answers.length >= questions.length) return <section className="screen"><p className="muted">Contando os acertos…</p></section>
    return (
      <BossQuestionCard key={answers.length} title={title} icon="🛂" question={questions[answers.length]} number={answers.length + 1} total={questions.length} dev={dev}
        onAnswer={(a) => {
          const all = [...answers, a]
          setAnswers(all)
          if (all.length === questions.length) void finish(all)
        }} />
    )
  }

  const { now } = data
  // Opened by the 🛂 visa of the other trip: the road is open, and the test still waits for whoever wants it.
  const visa = openedByVisa(data.attempts).has(id)
  const status = visa ? 'visa' : customsStatus(cities, data.attempts)
  const tryAt = nextTryAt(id, data.attempts, now)
  // Developer mode asks every word of the leg, studied or not.
  const pool = customsPool(cities, phases, dev ? phases.flatMap((p) => p.senses).map((s) => ({ senseId: s.id })) : data.cards)
  const count = Math.min(CUSTOMS_QUESTIONS, pool.length)
  const start = async () => {
    setRetake(tryAt === null)
    setAttemptId(await startAttempt(id, count))
    setQuestions(makeBossQuestions(pool, count))
  }

  return (
    <section className="screen">
      <p className="eyebrow">Trecho {LEGS.indexOf(leg) + 1} · {leg.name}</p>
      <h1 className="boss-title">🛂 {title} <InfoIcon label="Como funciona a Aduana">
        <span className="info-lines">
          <span>As perguntas são sorteadas entre as palavras do trecho que você já estudou, só com a definição em {COURSE.name} e a frase com a lacuna.</span>
          {next && halfCity && <span>Para entrar no trecho {next.cefr}, todas as cidades do {level} também precisam do 🏆. Quem passa aqui com 🥈 vai até {halfCity.name} e abre o resto quando voltar e ganhar o 🏆.</span>}
          <span>As palavras que errar voltam para a revisão. Dá para tentar de novo na hora; depois de {BOSS_TRIES_IN_A_ROW} tentativas seguidas sem o 🏆, espere {BOSS_RETRY_HOURS} horas.</span>
          <span>Gabarito na primeira tentativa: mais {PERFECT_FIRST_TRY_FUEL} ⛽.</span>
          <Link to="/manual?topico=viagem-aduana">📘 Regra completa no manual ›</Link>
        </span>
      </InfoIcon></h1>
      <BossCharacter story={{ boss: { icon: '🛂', ...officer } }} picture={newLook ? customsPicture(level) : null} beaten={status === 'done'} />
      <div className="card boss-intro">
        <p>{CUSTOMS_QUESTIONS} perguntas escritas com as palavras das {cities.length} cidades do trecho, sem tradução e sem dica.</p>
        <ul className="medal-goals">
          <MedalGoal medal="🏆" score={`${PASS_FROM}% (${passMark(count)} de ${count})`}>{next ? <>abre o trecho {next.cefr} inteiro</> : <>abre o Chefão Final</>}{upgrade && <>, com {upgrade.icon} {upgrade.name} no motorhome</>}{tryAt !== null && <> e +{fmt(bossFuelFor(id))} ⛽</>}.</MedalGoal>
          {next && halfCity && <MedalGoal medal="🥈" score={`${SILVER_FROM}%`}>abre o trecho {next.cefr} só até a metade ({halfCity.name}).</MedalGoal>}
        </ul>
        {next && <p className="muted">Para seguir, você também precisa do 🏆 em todas as cidades do {level}.</p>}
        {leftLastTry(id, data.attempts) && <p className="muted">🚪 Você saiu da última tentativa no meio, e ela contou como derrota.</p>}
        {medal === '🥈' && <p><strong>{nextMedalText(medal, bestPct(id, data.attempts) ?? 0)}</strong></p>}
        {missing.length > 0 && medal && <RoadAhead road={road} route={route} />}
        {dev ? (
          <ExamGate label="🛠️ Enfrentar (modo desenvolvedor)" minutes={minutesFor(count)} onStart={start} />
        ) : status === 'done' ? (
          <>
            <p>🛂 Você já passou nesta aduana. Se quiser, refaça a prova para melhorar a nota: as refeitas aparecem separadas no Dashboard e não valem prêmio nem espera.</p>
            <ExamGate label="🔁 Refazer a prova" minutes={minutesFor(count)} onStart={start} />
          </>
        ) : status === 'visa' && !(tryAt && tryAt > now) ? (
          <>
            <p>🛂 O trecho já está liberado pelo visto. Passando na prova, você ganha o carimbo e o ⛽ da Aduana.</p>
            <ExamGate label="🛂 Enfrentar a aduana" minutes={minutesFor(count)} onStart={start} />
          </>
        ) : status === 'ahead' ? (
          <p className="muted">🔒 Abre quando você passar pelo chefão de {last.name}.</p>
        ) : waitsFor ? (
          <>
            <p>🚧 A Aduana espera a prata em <strong>{waitsFor.name}</strong>.</p>
            <Link className="button primary" to={`/chefao/${waitsFor.phaseId}`}>⚔️ Ir para o chefão de {waitsFor.name}</Link>
          </>
        ) : tryAt && tryAt > now ? (
          <p className="muted">⏳ Revanche liberada {timeUntil(tryAt, now)}. Enquanto isso, revise as palavras que escaparam.</p>
        ) : (
          <ExamGate label="🛂 Enfrentar a aduana" minutes={minutesFor(count)} onStart={start} />
        )}
        <Link className="button" to="/mapa">Voltar ao mapa</Link>
      </div>
    </section>
  )
}
