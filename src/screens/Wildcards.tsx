import { openAtTop } from '../components/scrollToReveal.ts'
import MoreText from '../components/MoreText.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ChallengeHead from '../components/ChallengeHead.tsx'
import ExamGate from '../components/ExamGate.tsx'
import FavoriteRow from '../components/FavoriteRow.tsx'
import { InfoIcon } from '../components/Info.tsx'
import SaveNudge from '../components/SaveNudge.tsx'
import StackedBar from '../components/StackedBar.tsx'
import { useScrollToNextChallenge } from '../components/useScrollToNextChallenge.ts'
import { wildcards } from '../content/index.ts'
import type { WildcardChallenge } from '../content/types.ts'
import { db, getSettings } from '../db/db.ts'
import { useDevMode } from '../dev.ts'
import { useAccent } from '../favorites/useAccent.ts'
import { passMark, reaches } from '../game/score.ts'
import { makeBossQuestions, type BossQuestion } from '../game/boss.ts'
import { minutesFor } from '../game/attempts.ts'
import { useExamGuard } from '../game/examGuard.ts'
import { trailBossSummary } from '../game/testStats.ts'
import { firmCounts } from '../game/stats.ts'
import { isEnglish } from '../language.ts'
import { mistakeOf } from '../study/errorKind.ts'
import { markExamMisses } from '../study/examMiss.ts'
import { markExerciseDone } from '../study/practice.ts'
import { packDailyLimit } from '../study/session.ts'
import { BOSS_PASS, BOSS_QUESTIONS, challengeOpen, wildcardLessonId, wildcardProgress, wildcardSlug } from '../wildcards/trail.ts'
import { BossQuestionCard, TestPatterns, type Answer } from './Boss.tsx'

// 🃏 Palavras-coringa (Autoescola): the other senses of get, take… (hacer, tener…) and their phrasal verbs, one
// challenge per verb. The words are cards studied like a shop pack's (see src/wildcards/trail.ts).
// URLs: /coringas · ?desafio=get&modo=chefao

export default function Wildcards() {
  const [params] = useSearchParams()
  const challenge = wildcards.find((c) => wildcardSlug(c) === params.get('desafio'))
  if (challenge && params.get('modo') === 'chefao') return <BossRun key={challenge.id} challenge={challenge} />
  return <Trail />
}

function Trail() {
  useScrollToNextChallenge()
  const accent = useAccent()
  const data = useLiveQuery(async () => {
    const ids = wildcards.flatMap((c) => c.senses.map((s) => s.id))
    const [lessons, cards, settings] = await Promise.all([db.schoolLessons.toArray(), db.cards.where('senseId').anyOf(ids).toArray(), getSettings()])
    return { lessons, cards, goal: settings.cardsPerDay }
  })
  if (!data) return <section className="screen"><p className="muted">Carregando a trilha…</p></section>
  const { lessons, cards, goal } = data
  const lesson = (id: string) => lessons.find((l) => l.id === wildcardLessonId(id))
  const beaten = (id: string) => !!lesson(id)?.passedAt
  return (
    <section className="screen">
      <p className="eyebrow page-title">🚗 Autoescola</p>
      <h1 className="page-title">🃏 Palavras-coringa <InfoIcon>É grátis. As palavras novas usam a cota extra, dividida com a lojinha, o Rádio e o Porta-luvas: até {packDailyLimit(goal)} por dia, liberadas depois da Sessão do dia (a primeira vez de cada desafio traz 10 para começar). As revisões entram na Sessão do dia com o selo 🃏. Mais no <Link to="/manual?topico=autoescola-coringas">manual</Link>.</InfoIcon></h1>
      <MoreText>Oito verbos que servem para quase tudo. Cada desafio traz os outros sentidos do verbo e {isEnglish ? 'os phrasal verbs' : 'as expressões'} mais comuns. As palavras entram na sua revisão, como as dos pacotes, e o mini chefão abre quando você já viu todas.
      </MoreText>
      {wildcards.map((c, i) => {
        const open = challengeOpen(i, beaten)
        const won = beaten(c.id)
        const record = lesson(c.id)
        const progress = wildcardProgress(c, cards, !!record?.total)
        const boss = trailBossSummary(record)
        const slug = wildcardSlug(c)
        return (
          <details key={c.id} className={`card ipa-stage ${open ? '' : 'locked'} ${won ? 'won' : ''}`} open={open && !won} data-next-challenge={(open && !won) || undefined}>
            <summary>
              <ChallengeHead icon="🃏" label={`Desafio ${i + 1}`} medal={open ? boss?.medal : '🔒'} title={c.verb}
                detail={boss?.detail ?? (open ? `${progress.seen} de ${progress.total} palavras vistas` : `abre ao vencer o Desafio ${i}`)} />
            </summary>
            <p>{c.about}</p>
            {!open && <p className="muted">🔒 Abre quando você vencer o mini chefão do desafio {i}.</p>}
            {open && (
              <>
                {progress.seen > 0 && <StackedBar counts={progress.counts} total={progress.total} firm={firmCounts(cards.filter((card) => progress.lights.has(card.senseId)))} />}
                <details className="wildcard-words">
                  <summary className="muted">📋 As {progress.total} palavras do desafio</summary>
                  <ul className="favorite-list">
                    {c.senses.map((s) => <FavoriteRow key={s.id} sense={s} accent={accent} light={progress.lights.get(s.id)} link={progress.lights.has(s.id)} />)}
                  </ul>
                </details>
                <div className="stage-actions">
                  <Link className={`button ${progress.bossReady && !won ? '' : 'primary'}`} to={`/estudar?tipo=pack&coringa=${slug}`}>Estudar o desafio</Link>
                  {progress.seen > 0 && <Link className="button" to={`/estudar?tipo=revisit&coringa=${slug}`}>🏋️ Treinar as palavras</Link>}
                  {progress.bossReady
                    ? <Link className={`button ${won ? 'boss-again' : 'primary'}`} to={`/coringas?desafio=${slug}&modo=chefao`}>⚔️ {won ? 'Enfrentar de novo' : 'Mini chefão'} ({Math.min(BOSS_QUESTIONS, progress.total)} perguntas)</Link>
                    : <p className="muted">⚔️ O mini chefão ({BOSS_QUESTIONS} perguntas) aparece quando você tiver visto as {progress.total} palavras. Faltam {progress.total - progress.seen}.</p>}
                </div>
              </>
            )}
          </details>
        )
      })}
      <Link className="button" to="/">Voltar ao início</Link>
    </section>
  )
}

function BossRun({ challenge }: { challenge: WildcardChallenge }) {
  const dev = useDevMode()
  const [questions, setQuestions] = useState<BossQuestion[] | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [won, setWon] = useState<boolean | null>(null)
  useExamGuard(questions !== null && won === null, true)
  const title = `Mini chefão · ${challenge.verb}`
  const count = Math.min(BOSS_QUESTIONS, challenge.senses.length)

  const finish = async (all: Answer[]) => {
    const correct = all.filter((a) => a.check !== 'wrong').length
    const passed = reaches(correct / all.length, BOSS_PASS)
    const id = wildcardLessonId(challenge.id)
    const previous = await db.schoolLessons.get(id)
    await db.schoolLessons.put({ id, best: Math.max(correct, previous?.best ?? 0), total: all.length, passedAt: previous?.passedAt ?? (passed ? new Date() : undefined) })
    // The words the mini boss caught count as wrong answers (🔴, review right away).
    const wrong = all.filter((a) => a.check === 'wrong')
    await markExamMisses(wrong.map((a) => a.question.sense.id), new Date(), wrong.map(mistakeOf))
    await markExerciseDone()
    setWon(passed)
  }

  if (won !== null) {
    const correct = answers.filter((a) => a.check !== 'wrong').length
    const missed = answers.filter((a) => a.check === 'wrong')
    return (
      <section className="screen">
        <p className="eyebrow">🃏 Palavras-coringa · {challenge.verb}</p>
        <h1 ref={openAtTop}>{won ? '🥇 Mini chefão vencido!' : 'Quase lá!'}</h1>
        <div className="card">
          <p><strong>{correct}</strong> de {answers.length} certas (para vencer: {passMark(answers.length)}, 70%).</p>
          <TestPatterns mistakes={missed.map(mistakeOf)} />
          <SaveNudge />
          {missed.length > 0 && (
            <>
              <p>As palavras que escaparam já voltaram para a sua revisão:</p>
              <ul className="missed">
                {missed.map((a) => <li key={a.question.sense.id}><strong>{a.question.answer}</strong> <span className="muted">· {a.question.sense.translationPt}</span></li>)}
              </ul>
            </>
          )}
          {won ? <p>O próximo desafio já está aberto.</p> : <p>Treine as palavras e tente de novo quando quiser.</p>}
          <Link className="button primary" to="/coringas">Voltar à trilha</Link>
        </div>
      </section>
    )
  }

  if (questions) {
    return (
      <BossQuestionCard
        key={answers.length}
        title={title}
        question={questions[answers.length]}
        number={answers.length + 1}
        total={questions.length}
        dev={dev}
        onAnswer={(a) => {
          const all = [...answers, a]
          setAnswers(all)
          if (all.length === questions.length) void finish(all)
        }}
      />
    )
  }

  return (
    <section className="screen">
      <p className="eyebrow">🃏 Palavras-coringa · {challenge.verb}</p>
      <h1>⚔️ {title}</h1>
      <div className="card">
        <p>{count} perguntas escritas com as palavras do desafio, sem tradução e sem dica. Acerte {passMark(count)} (70%) para abrir o próximo desafio. Sem limite de tentativas; se sair no meio, recomeça do zero.</p>
        <ExamGate label="Enfrentar o mini chefão" minutes={minutesFor(count)} onStart={() => setQuestions(makeBossQuestions(challenge.senses, count))} />
      </div>
      <Link className="button" to="/coringas">Voltar à trilha</Link>
    </section>
  )
}
