import { fmtPct, reaches, scorePct } from '../game/score.ts'
import { isEnglish } from '../language.ts'
import { openAtTop } from '../components/scrollToReveal.ts'
import MoreText from '../components/MoreText.tsx'
import { InfoIcon } from '../components/Info.tsx'
import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import GrammarQuestion from '../components/GrammarQuestion.tsx'
import Recommend from '../components/Recommend.tsx'
import { db, getSettings, type Accent } from '../db/db.ts'
import { useDevTools } from '../dev.ts'
import { useExamGuard } from '../game/examGuard.ts'
import { grammarTopicOpens, milestoneText, reached } from '../game/features.ts'
import { useTripState } from '../game/useTrip.ts'
import { makeSession, TOPICS } from '../grammar/exercises.ts'
import { RULE_TOPICS } from '../grammar/rules.ts'
import {
  BOSS_AFTER, BOSS_PASS, BOSS_ROUND, grammarBeaten, grammarChallengeOpen, grammarLessonId, GROUPS, TRAIN_ROUND,
  trainedByTopic, type Topic,
} from '../grammar/trail.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { markExerciseDone } from '../study/practice.ts'
import { BOOST_CLEAR, boostLessonId } from '../workshop/grammarBoost.ts'
import { ownRound, ownSentencesFor, type OwnQuestion } from '../workshop/ownSentences.ts'
import { contrastTitle } from '../workshop/formContrast.ts'
import { ERROR_KINDS, type ErrorKind } from '../study/errorKind.ts'
import { allSenses } from '../content/index.ts'
import { trailBossSummary } from '../game/testStats.ts'
import ChallengeHead from '../components/ChallengeHead.tsx'
import { TrailConquest } from '../components/Achievement.tsx'
import { TrailBossCard, TrailBossPage, TrailBossTitle, TrailBossWords, type BossChallenge } from '../components/TrailBoss.tsx'
import { BOSS_CAST, theBoss } from '../school/bossCast.ts'
import { useScrollToNextChallenge } from '../components/useScrollToNextChallenge.ts'

// 📝 Gramática: the trail page (four groups, each a chain of challenges with a mini boss), the
// training and mini boss rounds, and the way to the free practice page (/gramatica/livre).
// URLs: /gramatica · ?tema=past-simple&modo=treino|chefao · ?tema=present-simple&modo=suas&tipo=third-person
// ("Treinar com as suas frases", from the Oficina's Reforço sob medida)

type Mode = 'treino' | 'chefao' | 'suas'
const ALL_TOPICS = [...TOPICS, ...RULE_TOPICS]
const topicInfo = (t: string) => ALL_TOPICS.find((x) => x.id === t)

export default function Grammar() {
  useScrollToNextChallenge()
  useActiveTime(true)
  const [params] = useSearchParams()
  const topic = topicInfo(params.get('tema') ?? '')?.id
  const mode = params.get('modo') as Mode | null
  const kind = params.get('tipo') as ErrorKind | null
  if (topic && mode === 'suas' && kind && (ERROR_KINDS[kind]?.topic === topic || (!isEnglish && ERROR_KINDS[kind]?.topic))) return <Run key={`${topic}-${kind}`} topic={topic} boss={false} own={kind} />
  if (topic && (mode === 'treino' || mode === 'chefao')) return <Run key={`${topic}-${mode}`} topic={topic} boss={mode === 'chefao'} />
  return <Trail />
}

const BOSS_NAME = BOSS_CAST.grammar.name

function Trail() {
  const lessons = useLiveQuery(() => db.schoolLessons.toArray())
  const practice = useLiveQuery(() => db.practiceLog.where('source').equals('grammar').toArray())
  const tripInfo = useTripState()
  const dev = useDevTools()
  if (!lessons || !practice || !tripInfo) return <section className="screen"><p className="muted">Carregando a trilha…</p></section>
  const trained = trainedByTopic(practice)
  const early = (t: Topic) => !dev && !reached(grammarTopicOpens(t), tripInfo.trip)
  // Only the next challenge to beat starts open (in the first group that still has one), so the
  // page stays short; the rest open with a tap.
  const nextGroup = GROUPS.find((g) => g.challenges.some((ch) => !grammarBeaten(ch.topic, lessons)))
  const nextTopic = nextGroup?.challenges.find((ch) => !grammarBeaten(ch.topic, lessons))?.topic

  return (
    <section className="screen">
      <p className="eyebrow page-title">🚗 Autoescola</p>
      <h1 className="page-title">📝 Gramática <InfoIcon>Quatro grupos, cada um no seu ritmo: ⏳ Tempos verbais, 📐 Regrinhas, 🔗 Conectivos e 🪤 Armadilhas. Cada desafio tem treino de 10 frases e o desafio da Dona Vírgula, de 10 perguntas, que aparece depois de 10 frases treinadas. O 🎯 Treino livre mistura os assuntos já vencidos.</InfoIcon></h1>
      <MoreText>Quatro trilhas, cada uma com desafios em ordem: treine {TRAIN_ROUND} frases, enfrente a Dona Vírgula ({Math.round(BOSS_PASS * 100)}% para vencer) e o próximo desafio do grupo abre, sem esperar a viagem. Cada assunto vencido entra no treino livre, lá embaixo, para misturar como quiser.</MoreText>
      <TrailBossCard theme="grammar" />
      <TrailConquest id="grammar" />
      {GROUPS.map((group) => {
        const wonCount = group.challenges.filter((ch) => grammarBeaten(ch.topic, lessons)).length
        const allWon = wonCount === group.challenges.length
        return (
          <details key={group.id} className="card settings-block grammar-group" open={group === nextGroup}>
            <summary><h2>{group.icon} {group.name} <span className="muted">· {allWon ? '🥇 todos vencidos' : `${wonCount} de ${group.challenges.length} vencidos`}</span></h2></summary>
            <MoreText>{group.about}</MoreText>
            {group.challenges.map((ch, i) => {
              const info = topicInfo(ch.topic)!
              const open = dev || grammarChallengeOpen(group, i, lessons)
              const won = grammarBeaten(ch.topic, lessons)
              const done = trained.get(ch.topic) ?? 0
              return (
                <details key={ch.topic} className={`ipa-stage grammar-challenge ${open ? '' : 'locked'} ${won ? 'won' : ''}`} open={ch.topic === nextTopic} data-next-challenge={ch.topic === nextTopic || undefined}>
                  <summary>
                    {(() => {
                      const boss = trailBossSummary(lessons.find((l) => l.id === grammarLessonId(ch.topic)))
                      return <ChallengeHead icon={info.icon} label={`Desafio ${i + 1}`} medal={open ? boss?.medal : '🔒'} title={info.label}
                        detail={boss?.detail ?? (open ? `${Math.min(done, BOSS_AFTER)} de ${BOSS_AFTER} frases treinadas` : `abre ao vencer o Desafio ${i}`)} />
                    })()}
                  </summary>
                  <p>{info.rule}</p>
                  {!open && <p className="muted">🔒 Abre quando você vencer o desafio {i}.</p>}
                  {open && !won && early(ch.topic) && <Recommend when={milestoneText(grammarTopicOpens(ch.topic), tripInfo.homeCity)} why="É quando este assunto começa a aparecer nas frases da viagem." />}
                  {open && (
                    <div className="stage-actions">
                      <Link className="button" to={`/gramatica?tema=${ch.topic}&modo=treino`}>✍️ Treinar ({TRAIN_ROUND} frases)</Link>
                      {done >= BOSS_AFTER || won || dev
                        ? <Link className={`button ${won ? 'boss-again' : 'primary'}`} to={`/gramatica?tema=${ch.topic}&modo=chefao`}>⚔️ {won ? 'Enfrentar de novo' : `Enfrentar ${theBoss('grammar')}`}</Link>
                        : <p className="muted">⚔️ A {BOSS_NAME} aparece depois de {BOSS_AFTER} frases treinadas neste desafio.</p>}
                    </div>
                  )}
                </details>
              )
            })}
          </details>
        )
      })}
      <div className="card">
        <h2>🎯 Treino livre</h2>
        <MoreText className="">Misture os assuntos que você já venceu num baralho só, escolhendo a quantidade e se quer escolher ou digitar a resposta.</MoreText>
        <Link className="button primary" to="/gramatica/livre">Abrir o treino livre</Link>
      </div>
      <Link className="button" to="/">Voltar</Link>
    </section>
  )
}

function Run({ topic, boss, own }: { topic: Topic; boss: boolean; own?: ErrorKind }) {
  const info = topicInfo(topic)!
  const [round, setRound] = useState(0)
  const generated = useMemo(
    () => (own ? null : makeSession([topic], boss ? BOSS_ROUND : TRAIN_ROUND)),
    // A new round draws new sentences.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [topic, boss, round, own],
  )
  // "Suas frases": built from the learner's own mistakes, so it reads the database first.
  const [ownQuestions, setOwnQuestions] = useState<OwnQuestion[] | null>(null)
  useEffect(() => {
    if (!own) return
    void db.reviews.toArray().then((reviews) => {
      const { sentences } = ownSentencesFor(own, reviews, new Map(allSenses().map((x) => [x.id, x])), new Date(), topic)
      setOwnQuestions(ownRound(own, sentences, Math.random, topic))
    })
  }, [own, round, topic])
  const questions: OwnQuestion[] = generated ?? ownQuestions ?? []
  const [index, setIndex] = useState(0)
  const [right, setRight] = useState(0)
  const [end, setEnd] = useState<{ won?: boolean } | null>(null)
  // A boss waits on its own page until the learner starts the test.
  const [started, setStarted] = useState(!boss)
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  useEffect(() => { void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) }) }, [])
  useExamGuard(boss && started && end === null, true)
  const group = GROUPS.find((g) => g.challenges.some((ch) => ch.topic === topic))
  const place = group?.challenges.findIndex((ch) => ch.topic === topic) ?? 0
  const challenge: BossChallenge = { label: `Desafio ${place + 1}`, title: info.label, turn: place }
  const again = () => { setEnd(null); setIndex(0); setRight(0); setOwnQuestions(null); setRound((n) => n + 1) }

  async function next(ok: boolean) {
    const total = right + (ok ? 1 : 0)
    setRight(total)
    if (index + 1 < questions.length) return setIndex(index + 1)
    await markExerciseDone()
    if (!boss) {
      // A good training round clears the Oficina's "Reforço sob medida" for this topic.
      if (total / questions.length >= BOOST_CLEAR) await db.schoolLessons.put({ id: boostLessonId(topic), best: total, total: questions.length, passedAt: new Date() })
      return setEnd({})
    }
    const won = reaches(total / questions.length, BOSS_PASS)
    const id = grammarLessonId(topic)
    const previous = await db.schoolLessons.get(id)
    await db.schoolLessons.put({ id, best: Math.max(total, previous?.best ?? 0), total: questions.length, passedAt: previous?.passedAt ?? (won ? new Date() : undefined) })
    setEnd({ won })
  }

  if (!started)
    return <TrailBossPage theme="grammar" eyebrow={`📝 Gramática · ${group?.name ?? ''}`} challenge={challenge} test={`${BOSS_ROUND} perguntas`} lessonId={grammarLessonId(topic)} back="/gramatica" onStart={() => setStarted(true)} />
  if (end) {
    return (
      <section className="screen">
        <p className="eyebrow">{own ? `🎯 Reforço · ${contrastTitle(own)}` : `📝 Gramática · ${info.label}`}</p>
        {boss ? <TrailBossTitle theme="grammar" won={!!end.won} /> : <h1 ref={openAtTop}>Treino concluído! 📝</h1>}
        <div className="card">
          <p><strong>{right}</strong> de {questions.length} certas{boss ? ` (${fmtPct(scorePct(right, questions.length))}; para vencer: ${Math.round(BOSS_PASS * 100)}%)` : ''}.</p>
          {boss && <TrailBossWords theme="grammar" won={!!end.won} challenge={challenge} pct={scorePct(right, questions.length)} />}
          {boss && end.won && <p>O próximo desafio do grupo abriu, e este assunto entrou no treino livre.</p>}
          {boss && !end.won && <button className="button primary" onClick={again}>⚔️ Tentar de novo</button>}
          {boss && !end.won && <Link className="button" to={`/gramatica?tema=${topic}&modo=treino`}>✍️ Treinar {TRAIN_ROUND} frases</Link>}
          {!boss && <button className="button primary" onClick={again}>🔁 Mais uma rodada</button>}
          {own ? <Link className="button" to="/oficina">Voltar à Oficina</Link> : <Link className="button" to="/gramatica">Voltar à trilha</Link>}
        </div>
      </section>
    )
  }

  const question = questions[index]
  if (!question) return <section className="screen"><p className="muted">Carregando…</p></section>
  return (
    <section className="screen">
      <p className="eyebrow">{own ? `🎯 Reforço · ${contrastTitle(own)}` : boss ? `⚔️ ${BOSS_NAME} · ${info.label}` : `✍️ ${info.label}`}</p>
      <p className="muted">Frase {index + 1} de {questions.length}{boss ? '' : ` · ${right} certas`}</p>
      {/* Your own sentences are typed: without the options is where the form slips. */}
      <GrammarQuestion key={`${round}-${index}`} question={question} mode={own ? 'type' : 'choice'} accent={accent} soundEffects={soundEffects} onNext={(ok) => void next(ok)} />
    </section>
  )
}
