import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import ExamGate from '../components/ExamGate.tsx'
import { phases } from '../content/index.ts'
import { citiesA1, citiesA2 } from '../content/en/journey.ts'
import { byTrip } from '../language.ts'
import { LEGS } from '../content/legs.ts'
import { db, type BossAttempt, type ReviewEntry } from '../db/db.ts'
import { useExamGuard } from '../game/examGuard.ts'
import { finishAttempt, leftLastTry, minutesFor, startAttempt } from '../game/attempts.ts'
import { originalOf } from '../bodyshop/overlay.ts'
import { fmtPct, hasPassed, passMark, scorePct } from '../game/score.ts'
import { makeBossQuestions, type BossQuestion } from '../game/boss.ts'
import { fmt } from '../game/shop.ts'
import { mistakeOf } from '../study/errorKind.ts'
import { currentPlacementLeg, PLACEMENT_BONUS, placementPerfectFuelFor, placementId, PLACEMENT_QUESTIONS, PLACEMENT_TRIES, PLACEMENT_WAITS_HOURS, placementNextTry, placementRows, placementState, askedCards, skippedCards, waitLabel, type PlacementLeg } from '../game/placement.ts'
import { timeUntil } from '../study/when.ts'
import { BossQuestionCard, type Answer } from './Boss.tsx'

// Prova de nivelamento, in steps: 50 questions drawn from the whole leg (A1, then A2), five tries per
// step, more and more spread out. Passing opens every city of the leg (bosses still to beat),
// passes its customs with the test's score and gives a ⛽ bonus.

const LEG_CITIES: Record<PlacementLeg, typeof citiesA1> = { A1: citiesA1, A2: citiesA2 }

/** The history of the words asked: like any test, no km and out of the accuracy reports (`exam`). */
function placementReviews(answers: Answer[], at: Date): Omit<ReviewEntry, 'id'>[] {
  return answers.map((a) => {
    const right = a.check !== 'wrong'
    const kind = right ? undefined : mistakeOf(a).kind
    return {
      cardId: `${a.question.sense.id}#meaning`, senseId: a.question.sense.id, at, mode: 'typing', selfScore: right ? 10 : 0, finalScore: right ? 10 : 0, correct: right,
      typo: a.check === 'typo', usedTranslation: false, usedHint: false, knownShortcut: right, durationMs: 0, exam: true, ...(kind ? { errorKind: kind } : {}),
    }
  })
}

export default function Placement() {
  const data = useLiveQuery(async () => ({ attempts: await db.bossAttempts.toArray(), now: new Date() }))
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>

  const leg = currentPlacementLeg(data.attempts)
  if (!leg) {
    return (
      <section className="screen">
        <h1>📝 Prova de nivelamento</h1>
        <div className="card"><p>✅ Os trechos com prova de nivelamento já ficaram para trás. Siga pelo mapa!</p><Link className="button primary" to="/mapa">Ver o mapa</Link></div>
      </section>
    )
  }
  return <PlacementStep leg={leg} attempts={data.attempts} now={data.now} />
}

function PlacementStep({ leg, attempts, now }: { leg: PlacementLeg; attempts: BossAttempt[]; now: Date }) {
  const [questions, setQuestions] = useState<BossQuestion[] | null>(null)
  const [attemptId, setAttemptId] = useState<number | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [result, setResult] = useState<{ passed: boolean; correct: number } | null>(null)
  useExamGuard(attemptId !== null && result === null)
  const id = placementId(leg)
  const cities = LEG_CITIES[leg]
  const legIndex = LEGS.findIndex((l) => l.cefr === leg)
  const legName = LEGS[legIndex].name
  const nextLeg = LEGS[legIndex + 1]
  const state = placementState(attempts, id)
  const tries = attempts.filter((a) => a.phaseId === id).length

  if (result) {
    const share = scorePct(result.correct, answers.length)
    return (
      <section className="screen">
        <h1>{result.passed ? '✅ Aprovado no nivelamento!' : '📘 Resultado do nivelamento'}</h1>
        <div className="card">
          <p><strong>{result.correct}</strong> de {answers.length} acertos ({fmtPct(share)}). Precisava de {passMark(answers.length)} (70%).</p>
          {result.passed && (
            <p className="magnet magnet-big"><span className="magnet-icon" aria-hidden="true">⛽</span><span>Bônus de <strong>+{fmt(PLACEMENT_BONUS[leg])} km e ⛽</strong>{result.correct === answers.length ? <>, mais <strong>{fmt(placementPerfectFuelFor(leg))} ⛽</strong> por gabaritar!</> : '!'} Já dá para gastar na lojinha do posto.</span></p>
          )}
          {result.passed ? (
            <p>As cidades do trecho {legName} ({leg}) estão liberadas e a 🛂 Aduana dele ficou com a sua nota. Os chefões esperam por você, sem pressa: cada um vale o seu 🏆. O que você acertou já está 🟢, o que errou volta primeiro, e as outras palavras do trecho aparecem aos poucos nas revisões. O trecho {nextLeg.cefr} ({nextLeg.name}) já está aberto no mapa.{leg === 'A1' && ' Quando quiser, faça também o nivelamento do A2 para pular direto para o B1.'}</p>
          ) : state === 'open' ? (
            <p>Não foi dessa vez, mas você ainda tem mais {PLACEMENT_TRIES - tries} {PLACEMENT_TRIES - tries === 1 ? 'tentativa' : 'tentativas'}. A próxima, com perguntas novas, abre {waitLabel(PLACEMENT_WAITS_HOURS[tries - 1])}. Até lá, faça exercícios das cidades do mapa para pegar o jeito do app.</p>
          ) : (
            <p>Sem problema! Você segue pelo mapa e, no seu ritmo, vai rapidinho pelas palavras que já conhece.</p>
          )}
          <Link className="button primary" to="/mapa">Ver o mapa</Link>
        </div>
      </section>
    )
  }

  if (questions) {
    if (answers.length >= questions.length) return <section className="screen"><p className="muted">Contando os acertos…</p></section>
    const finish = async (all: Answer[]) => {
      const correct = all.filter((a) => a.check !== 'wrong').length
      const passed = hasPassed(correct, all.length)
      const now = new Date()
      await db.transaction('rw', db.bossAttempts, db.cards, db.reviews, async () => {
        if (attemptId !== null) await finishAttempt(attemptId, correct, all.length, passed, passed ? all.filter((a) => a.check === 'wrong').map(mistakeOf) : undefined)
        if (passed) {
          await db.bossAttempts.bulkAdd(placementRows(leg, cities, correct, all.length, now))
          // The words asked are graded; the leg's other unseen words wait in the line of skipped words.
          const existing = await db.cards.toArray()
          const asked = askedCards(all.map((a) => ({ senseId: a.question.sense.id, right: a.check !== 'wrong' })), existing, now)
          await db.cards.bulkPut([...asked, ...skippedCards(cities, phases, [...existing, ...asked], now)])
          await db.reviews.bulkAdd(placementReviews(all, now))
        }
      })
      setResult({ passed, correct })
    }
    return (
      <BossQuestionCard
        key={answers.length}
        title={`Prova de nivelamento · ${leg}`}
        question={questions[answers.length]}
        number={answers.length + 1}
        total={questions.length}
        dev={false}
        onAnswer={(a) => {
          const all = [...answers, a]
          setAnswers(all)
          if (all.length === questions.length) void finish(all)
        }}
      />
    )
  }

  const pool = phases.filter((p) => cities.some((c) => c.phaseId === p.id)).flatMap((p) => p.senses)
  const nextTry = placementNextTry(attempts, now, id)
  const start = async () => {
    setAttemptId(await startAttempt(id, PLACEMENT_QUESTIONS))
    setQuestions(makeBossQuestions(pool.map(originalOf), PLACEMENT_QUESTIONS))
  }
  return (
    <section className="screen">
      <p className="eyebrow">📝 Prova de nivelamento</p>
      <h1>{leg === 'A1' ? byTrip('Já sabe o básico? Pule o Brasil!', 'Já sabe o básico? Pule o A1!') : byTrip('Vai bem no A2? Pule a América do Sul!', 'Vai bem no A2? Pule o trecho!')}</h1>
      <div className="card boss-intro">
        <p>{PLACEMENT_QUESTIONS} perguntas escritas, sorteadas entre as {pool.length} palavras do trecho {leg} ({legName}). Sem tradução e sem dica.</p>
        <ul>
          <li>Acerte {passMark(PLACEMENT_QUESTIONS)} de {PLACEMENT_QUESTIONS} (70%): as {cities.length} cidades do trecho ficam liberadas, a 🛂 Aduana dele fica vencida com a sua nota e o trecho {nextLeg.cefr} ({nextLeg.name}) abre. Os 🏆 das cidades você ganha vencendo cada chefão, quando quiser.</li>
          <li>Passou? Ganha os km do trecho pulado, {fmt(PLACEMENT_BONUS[leg])} km e ⛽, como se tivesse rodado ele todo, e mais {fmt(placementPerfectFuelFor(leg))} ⛽ se acertar tudo.</li>
          <li>Você tem {PLACEMENT_TRIES} tentativas no total. A segunda pode ser na hora; depois, cada nova tentativa espera mais: 24 horas, 1 semana e, a última, 1 mês. Assim dá tempo de estudar no mapa entre uma e outra, e muitas vezes você chega lá pelo caminho normal.</li>
          <li>Os acertos ficam escondidos durante a prova. No fim você vê o total, o percentual e se passou.</li>
        </ul>
        <p className="warning">✍️ <strong>A prova só aceita a palavra exata do card.</strong> Uma resposta que estaria certa na vida real, como um sinônimo, "airplane" no lugar de "plane" ou "How are you doing?" no lugar de "How are you?", pode contar como erro. Por isso, recomendamos fazer antes alguns exercícios das cidades {leg === 'A1' ? 'do Brasil' : 'do trecho'}: você pega o jeito do app, conhece o estilo das frases e esquenta os motores.</p>
        {leftLastTry(id, attempts) && <p className="muted">🚪 Você saiu da última tentativa no meio, e ela contou como reprovação.</p>}
        {state === 'used-up' && <p className="muted">As {PLACEMENT_TRIES} tentativas já foram usadas. Siga pelo mapa, cidade por cidade.</p>}
        {nextTry && nextTry > now && <p className="muted">⏳ A próxima tentativa abre {timeUntil(nextTry, now)}. Enquanto isso, treine nas cidades do mapa.</p>}
        {nextTry && nextTry <= now && (
          <ExamGate label={tries === 0 ? 'Começar a prova' : `Fazer a ${tries + 1}ª tentativa`} minutes={minutesFor(PLACEMENT_QUESTIONS)} onStart={start} />
        )}
        <Link className="button" to="/">Agora não</Link>
      </div>
    </section>
  )
}
