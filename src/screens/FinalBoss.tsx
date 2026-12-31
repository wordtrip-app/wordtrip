import { byLanguage, byTrip, COURSE, isEnglish, TROPHY } from '../language.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ExamGate from '../components/ExamGate.tsx'
import Flag from '../components/Flag.tsx'
import SaveNudge from '../components/SaveNudge.tsx'
import { AchievementCard } from '../components/Achievement.tsx'
import { NewAlbumPhoto } from '../components/Album.tsx'
import { FINAL_PHOTO } from '../game/album.ts'
import { phases } from '../content/index.ts'
import { FINAL_BOSS } from '../content/stories.ts'
import type { Cefr, Sense } from '../content/types.ts'
import { db, getSettings, rememberOpenedBosses, type BossAttempt } from '../db/db.ts'
import { finalBossPicture } from '../components/pictures.ts'
import ResultTitle from '../components/ResultTitle.tsx'
import { useDevTools } from '../dev.ts'
import { useNewLook } from '../release.ts'
import { finishAttempt, minutesFor } from '../game/attempts.ts'
import type { BossQuestion } from '../game/boss.ts'
import { fmtPct, hasPassed, scorePct } from '../game/score.ts'
import {
  FINAL_FREE_FROM, FINAL_FUEL, FINAL_LOCK_HOURS, FINAL_PER_LEVEL, FINAL_ROUND2_FROM, FINAL_ROUNDS, FINAL_TRIES_PER_DAY, finalRoundId, finalTrophy, finalTrophyAt, lockedSenses,
  makeFinalQuestions, pauseAt, resumeQuestions, resumableTry, roundBest, roundGoals, roundSenses, roundState, type FinalRound, type RoundState,
} from '../game/finalBoss.ts'
import { useExamGuard } from '../game/examGuard.ts'
import { routeCities } from '../game/route.ts'
import { fmt } from '../game/shop.ts'
import { medalFor } from '../game/testStats.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { mistakeOf, type ExamMistake } from '../study/errorKind.ts'
import { markExamMisses } from '../study/examMiss.ts'
import { timeUntil } from '../study/when.ts'
import { BossCharacter, BossQuestionCard, TestPatterns, type Answer } from './Boss.tsx'

// 🏆 Chefão Final: Uncle Sam's written test of the whole trip, after the B2 customs. Two rounds of
// 100 questions (A1 + A2, then B1 + B2), each with its own medal; the 🏆 needs 70% in both. At the
// half, the test offers a pause (resumable for 24 h). Rules in src/game/finalBoss.ts.

interface Running {
  round: FinalRound
  attemptId: number
  total: number
  /** Answered before this sitting (a resumed try), with their right answers. */
  before: number
  correctBefore: number
  mistakesBefore: ExamMistake[]
  questions: BossQuestion[]
}

interface Result { round: FinalRound; correct: number; total: number; passed: boolean; mistakes: ExamMistake[]; trophyNow: boolean }

const roundName = (r: FinalRound) => `Round ${r.n} · ${r.levels.join(' + ')}`

export default function FinalBoss() {
  useActiveTime(true)
  const dev = useDevTools()
  const newLook = useNewLook()
  const profile = useLiveQuery(() => db.profile.get('me'))
  const cefrOf = useMemo(() => new Map<string, Cefr>(routeCities(profile?.homeCity).map((c) => [c.phaseId, c.cefr])), [profile?.homeCity])
  const senseById = useMemo(() => new Map<string, Sense>(phases.flatMap((p) => p.senses).map((s) => [s.id, s])), [])
  const data = useLiveQuery(async () => ({ cards: await db.cards.toArray(), attempts: await db.bossAttempts.toArray(), settings: await getSettings(), now: new Date() }))
  const [run, setRun] = useState<Running | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [pauseAsked, setPauseAsked] = useState(false)
  const [paused, setPaused] = useState(false)
  const [result, setResult] = useState<Result | null>(null)
  useExamGuard(run !== null && result === null && !paused)
  // A round whose goals are met now stays open for good, like a city boss.
  const newlyOpen = data ? FINAL_ROUNDS.filter((r) => !(data.settings.openedBosses ?? []).includes(finalRoundId(r.n)) && roundGoals(roundSenses(r, phases, cefrOf), data.cards).met).map((r) => finalRoundId(r.n)).join(',') : ''
  useEffect(() => { if (newlyOpen) void rememberOpenedBosses(newlyOpen.split(',')) }, [newlyOpen])

  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>
  const { cards, attempts, now } = data
  const opened = new Set(data.settings.openedBosses ?? [])

  const reset = () => { setRun(null); setAnswers([]); setPauseAsked(false); setPaused(false); setResult(null) }

  /** Saves this sitting's answers into the try; `done` finishes it, otherwise it is paused. */
  const save = async (r: Running, all: Answer[], done: boolean) => {
    const missed = all.filter((a) => a.check === 'wrong')
    const mistakes = [...r.mistakesBefore, ...missed.map(mistakeOf)]
    const correct = r.correctBefore + all.length - missed.length
    const answered = r.before + all.length
    const passed = done && hasPassed(correct, r.total)
    const hadTrophy = finalTrophy(attempts)
    await db.transaction('rw', [db.bossAttempts, db.cards, db.reviews], async () => {
      if (done) {
        await finishAttempt(r.attemptId, correct, r.total, passed, mistakes)
        await db.bossAttempts.update(r.attemptId, { answered, paused: false })
      } else {
        await db.bossAttempts.update(r.attemptId, { correct, answered, mistakes, paused: true })
      }
      // Each word is asked once per 24 h, so each mistake counts once.
      await markExamMisses(missed.map((a) => a.question.sense.id), new Date(), missed.map(mistakeOf))
    })
    if (!done) { setPaused(true); return }
    const after = [...attempts.filter((a) => a.id !== r.attemptId), { phaseId: finalRoundId(r.round.n), at: new Date(), correct, total: r.total, passed } as BossAttempt]
    setResult({ round: r.round, correct, total: r.total, passed, mistakes, trophyNow: !hadTrophy && finalTrophy(after) })
  }

  if (result) return <FinalResult result={result} attempts={attempts} senseById={senseById} onAgain={reset} />

  if (paused && run) {
    return (
      <section className="screen">
        <h1>⏸️ Round pausado</h1>
        <div className="card">
          <p>Você respondeu <strong>{run.before + answers.length} de {run.total}</strong>. As respostas estão guardadas.</p>
          <p>Volte pelo mapa ou pela tela do Chefão Final em até {FINAL_LOCK_HOURS} horas do começo do round. Depois disso, ele conta como deixado no meio.</p>
          <Link className="button primary" to="/mapa">Voltar ao mapa</Link>
          <button className="button" onClick={reset}>Ver o Chefão Final</button>
        </div>
      </section>
    )
  }

  if (run) {
    const answered = run.before + answers.length
    if (answers.length >= run.questions.length) return <section className="screen"><p className="muted">Contando os acertos…</p></section>
    const half = pauseAt(run.total)
    if (!pauseAsked && run.before < half && answered === half) {
      return (
        <section className="screen">
          <p className="eyebrow">{roundName(run.round)}</p>
          <div className="progress" style={{ margin: '8px 0 16px' }}><div style={{ width: `${(answered / run.total) * 100}%` }} /></div>
          <div className="card">
            <h2>☕ Metade do caminho!</h2>
            <p>Você respondeu <strong>{answered} de {run.total}</strong>. O placar continua escondido até o fim.</p>
            <p>Quer parar aqui e continuar depois? A tentativa fica guardada por {FINAL_LOCK_HOURS} horas desde o começo do round. Se não voltar até lá, conta como deixada no meio.</p>
            <button className="button primary" onClick={() => setPauseAsked(true)}>▶️ Seguir até o fim</button>
            <button className="button" onClick={() => void save(run, answers, false)}>⏸️ Pausar e continuar depois</button>
          </div>
        </section>
      )
    }
    return (
      <BossQuestionCard key={answered} title={`Chefão Final · ${roundName(run.round)}`} icon="🏆" question={run.questions[answers.length]} number={answered + 1} total={run.total} dev={dev}
        onAnswer={(a) => {
          const all = [...answers, a]
          setAnswers(all)
          if (all.length === run.questions.length) void save(run, all, true)
        }} />
    )
  }

  const rounds = FINAL_ROUNDS.map((round) => {
    const senses = roundSenses(round, phases, cefrOf)
    const goals = roundGoals(senses, cards)
    const id = finalRoundId(round.n)
    const state: RoundState = roundState(round, attempts, goals.met || opened.has(id), now, dev)
    return { round, senses, goals, id, state, best: roundBest(round.n, attempts) }
  })

  if (!dev && rounds[0].state.kind === 'hidden') {
    return (
      <section className="screen">
        <h1>🏆 Chefão Final</h1>
        <div className="card"><p className="muted">🔒 Abre quando você passar na 🛂 Aduana do trecho B2.</p><Link className="button" to="/mapa">Voltar ao mapa</Link></div>
      </section>
    )
  }

  const start = async (r: (typeof rounds)[number]) => {
    const byLevel = r.round.levels.map((cefr) => phases.filter((p) => cefrOf.get(p.id) === cefr).flatMap((p) => p.senses))
    const studied = dev ? phases.flatMap((p) => p.senses).map((s) => ({ senseId: s.id })) : cards
    const questions = makeFinalQuestions(byLevel, studied, lockedSenses(r.round.n, attempts, new Date()))
    const attemptId = (await db.bossAttempts.add({
      phaseId: r.id, at: new Date(), correct: 0, total: questions.length, passed: false, unfinished: true, senseIds: questions.map((q) => q.sense.id), answered: 0,
    })) as number
    reset()
    setRun({ round: r.round, attemptId, total: questions.length, before: 0, correctBefore: 0, mistakesBefore: [], questions })
  }

  const resume = async (r: (typeof rounds)[number], attempt: BossAttempt) => {
    // From here on, leaving counts as a lost try: the pause is offered only once.
    await db.bossAttempts.update(attempt.id as number, { paused: false })
    reset()
    setPauseAsked(true)
    setRun({ round: r.round, attemptId: attempt.id as number, total: attempt.total, before: attempt.answered ?? 0, correctBefore: attempt.correct, mistakesBefore: attempt.mistakes ?? [], questions: resumeQuestions(attempt, senseById) })
  }

  return (
    <section className="screen">
      <p className="eyebrow">Fim da viagem · {COURSE.finalCountry.name}</p>
      <h1>🏆 Chefão Final</h1>
      <BossCharacter story={{ boss: FINAL_BOSS }} icon={<Flag country={COURSE.finalCountry.flag} big />} picture={newLook ? finalBossPicture() : null} beaten={finalTrophy(attempts)} />
      <div className="card boss-intro">
        <p>A prova da viagem inteira, em 2 rounds. Cada round tem {FINAL_PER_LEVEL * 2} perguntas escritas, misturadas, sem tradução e sem dica.</p>
        <div className="final-rounds">
          {rounds.map((r) => (
            <div key={r.id} className="final-round">
              <p className="final-round-head"><strong>{roundName(r.round)}</strong><span>{r.best !== undefined ? `${medalFor(r.best)} ${fmtPct(r.best)}` : r.state.kind === 'open' ? 'aberto' : ''}</span></p>
              <RoundAction r={r} now={now} onStart={() => start(r)} onResume={(a) => resume(r, a)} />
            </div>
          ))}
        </div>
        <ul>
          <li>Cada round tem {FINAL_PER_LEVEL} palavras de cada nível. Medalha por round: 🥇 70% ou mais, 🥈 de 50% a 69%, 🥉 de 30% a 49%.</li>
          <li>O Round 2 abre com {FINAL_ROUND2_FROM}% ou mais no Round 1. O 🏆 vem com 70% nos dois.</li>
          <li>{FINAL_TRIES_PER_DAY} tentativas por round por dia. Depois da 🥈 no round, fica livre para buscar o ouro.</li>
          <li>Na metade, dá para pausar e continuar depois (até {FINAL_LOCK_HOURS} horas do começo do round).</li>
          <li>Nas {FINAL_LOCK_HOURS} horas depois da primeira tentativa, as novas só trazem palavras que ainda não caíram. Cada palavra errada volta para a revisão uma vez.</li>
        </ul>
        {finalTrophy(attempts)
          ? <p>🏆 Chefão Final vencido! A 🗝️ {TROPHY} está no Mural. Pode refazer os rounds quando quiser para melhorar as notas.</p>
          : <p>🏆 Com 70% nos dois rounds: <strong>+{fmt(FINAL_FUEL)} ⛽</strong> e 🗝️ a {TROPHY} no Mural.</p>}
        <Link className="button" to="/mapa">Voltar ao mapa</Link>
      </div>
    </section>
  )
}

function RoundAction({ r, now, onStart, onResume }: {
  r: { round: FinalRound; goals: ReturnType<typeof roundGoals>; state: RoundState; best?: number }
  now: Date; onStart: () => void | Promise<void>; onResume: (a: BossAttempt) => void
}) {
  const { state, goals } = r
  const minutes = minutesFor(FINAL_PER_LEVEL * 2)
  switch (state.kind) {
    case 'hidden': return null
    case 'goals': return (
      <p className="muted small">🔒 Abre com todas as palavras do {r.round.levels.join(' e do ')} vistas, 80% delas amarelas ou verdes e 30% verdes. Agora: {goals.now.ready} de {goals.total} amarelas ou verdes, {goals.now.green} verdes.</p>
    )
    case 'needsRound1': return <p className="muted small">🔒 Abre com {FINAL_ROUND2_FROM}% ou mais no Round 1.</p>
    case 'wait': return <p className="muted small">⏳ As {FINAL_TRIES_PER_DAY} tentativas de hoje acabaram. Nova tentativa {timeUntil(state.until, now)}.</p>
    case 'resume': return (
      <>
        <p className="muted small">⏸️ Pausado em {state.attempt.answered} de {state.attempt.total}. Dá para continuar {timeUntil(new Date(state.attempt.at.getTime() + FINAL_LOCK_HOURS * 3600_000), now)}.</p>
        <ExamGate label="▶️ Continuar o round" minutes={Math.ceil(minutes / 2)} onStart={() => onResume(state.attempt)} />
      </>
    )
    case 'open': {
      const gold = (r.best ?? 0) >= 70
      const label = r.best === undefined ? `🏆 Começar o Round ${r.round.n}` : gold ? '🔁 Refazer o round' : '🔁 Tentar o ouro'
      return (
        <>
          <p className="muted small">{state.triesLeft === null ? ((r.best ?? 0) >= FINAL_FREE_FROM ? 'Tentativas livres' : 'Modo desenvolvedor') : `${state.triesLeft} ${state.triesLeft === 1 ? 'tentativa' : 'tentativas'} hoje`}</p>
          <ExamGate label={label} minutes={minutes} onStart={onStart}>
            <p>⏸️ Na metade, o app pergunta se você quer pausar e continuar depois.</p>
          </ExamGate>
        </>
      )
    }
  }
}

/** The key just won, once the win is saved. */
function FinalKey({ attempts }: { attempts: BossAttempt[] }) {
  const at = finalTrophyAt(attempts)
  return at ? <AchievementCard id="final" at={at} /> : null
}

function FinalResult({ result, attempts, senseById, onAgain }: { result: Result; attempts: BossAttempt[]; senseById: Map<string, Sense>; onAgain: () => void }) {
  const newLook = useNewLook()
  const pct = scorePct(result.correct, result.total)
  const medal = medalFor(pct)
  const [seenAt] = useState(() => new Date())
  const other = FINAL_ROUNDS.find((r) => r.n !== result.round.n) as FinalRound
  const otherBest = roundBest(other.n, attempts)
  const otherPaused = resumableTry(other.n, attempts, seenAt)
  const thisBest = Math.max(pct, roundBest(result.round.n, attempts) ?? 0)
  const title = result.trophyNow ? '🏆 Chefão Final vencido!' : `${medal} ${result.passed ? `Round ${result.round.n} vencido!` : `Round ${result.round.n}: ${fmtPct(pct)}`}`
  const goldBoth = thisBest >= 70 && (otherBest ?? 0) >= 70
  return (
    <section className="screen">
      <ResultTitle picture={newLook ? finalBossPicture() : null} name={FINAL_BOSS.name} beaten={result.trophyNow || goldBoth}>{title}</ResultTitle>
      <div className="card">
        <p><strong>{result.correct}</strong> de {result.total} acertos ({fmtPct(pct)}).</p>
        <p className="magnet magnet-big"><span className="magnet-icon" aria-hidden="true">{medal}</span><span>{roundName(result.round)}{pct >= 70 ? ' no ouro' : pct >= FINAL_FREE_FROM ? ' na prata' : ' no bronze'}</span></p>
        <p>{roundName(other)}: {otherPaused ? `⏸️ pausado em ${otherPaused.answered} de ${otherPaused.total}` : otherBest !== undefined ? `${medalFor(otherBest)} ${fmtPct(otherBest)}` : 'ainda não feito'}</p>
        {result.trophyNow ? (
          <>
            <p className="magnet"><span className="magnet-icon" aria-hidden="true">⛽</span><span><strong>+{fmt(FINAL_FUEL)} ⛽</strong>!</span></p>
            <p>🗝️ {byLanguage({ en: byTrip('O Tio Sam', 'Sherlock Holmes'), es: 'Dom Quixote', fr: "D'Artagnan", it: 'Dante' })} entregou a <strong>{TROPHY}</strong>: ela está no Mural de conquistas. Do Brasil a {COURSE.destination}, a viagem inteira em {COURSE.name}. Parabéns!</p>
            <FinalKey attempts={attempts} />
            <FinalAlbumPhoto />
          </>
        ) : goldBoth ? null : (
          <p>{thisBest < 70 ? `Falta o ouro no Round ${result.round.n}` : `Falta o ouro no Round ${other.n}`} para ganhar o 🏆.{thisBest >= FINAL_FREE_FROM && thisBest < 70 ? ' Você pode tentar sem limite, porque já tem a prata.' : ''}</p>
        )}
        <TestPatterns mistakes={result.mistakes} />
        <SaveNudge />
        {result.mistakes.length > 0 && (
          <>
            <p>O que escapou voltou para a sua revisão:</p>
            <ul className="missed">
              {result.mistakes.map((m) => <li key={m.senseId}><strong>{m.expected}</strong><span className="muted"> · {senseById.get(m.senseId)?.translationPt}</span></li>)}
            </ul>
          </>
        )}
        <button className="button primary" onClick={onAgain}>Ver o Chefão Final</button>
        <Link className="button" to="/mapa">Voltar ao mapa</Link>
      </div>
    </section>
  )
}

/** The bonus photo of the album, where the trip ends (English trip, developer mode, with the illustrated map). */
function FinalAlbumPhoto() {
  const newLook = useNewLook()
  return newLook && isEnglish ? <NewAlbumPhoto photoId={FINAL_PHOTO.id} /> : null
}
