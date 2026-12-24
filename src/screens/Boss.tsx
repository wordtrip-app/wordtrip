import { COURSE } from '../language.ts'
import { CHOICE_MILESTONES } from '../whoami/game.ts'
import ShareButton from '../components/ShareButton.tsx'
import { NewAlbumPhoto } from '../components/Album.tsx'
import { photoOfCity } from '../game/album.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { postcardCard } from '../share/cards.ts'
import { useShareTraveler, withArt } from '../components/shareArt.ts'
import { STORIES, type CityStory } from '../content/stories.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { playCorrect, playWrong } from '../audio/effects.ts'
import Flag from '../components/Flag.tsx'
import { canSpeak, speak, secondIcon, secondLabel } from '../study/speech.ts'
import SaveNudge from '../components/SaveNudge.tsx'
import Postcard from '../components/Postcard.tsx'
import ImagePopup from '../components/ImagePopup.tsx'
import { bossPicture, cityPicture } from '../components/pictures.ts'
import NewParts from '../components/NewParts.tsx'
import { phases } from '../content/index.ts'
import { isLegEnd } from '../game/customs.ts'
import { routeCities } from '../game/route.ts'
import { db, getSettings } from '../db/db.ts'
import { useRememberOpenedBosses } from '../game/useOpenedBosses.ts'
import { markExamMisses } from '../study/examMiss.ts'
import { errorKind, mistakeOf, type ExamMistake } from '../study/errorKind.ts'
import ErrorPatterns from '../components/ErrorPatterns.tsx'
import type { City, Dialogue } from '../content/types.ts'
import { BOSS_PASS_SHARE, bossPool, CITY_BOSS_QUESTIONS, hasPassed, makeBossQuestions, nextTryAt, passMark, sensesForMissedLines, senseOfLine, choiceForUnstudied, pickBossTalk, type BossQuestion } from '../game/boss.ts'
import DialoguePlayer from '../components/DialoguePlayer.tsx'
import PassageText, { BlankMeaning } from '../components/PassageText.tsx'
import { openAtTop } from '../components/scrollToReveal.ts'
import { useBlankGuard } from '../components/useBlankGuard.tsx'
import { allRight, blankNumbers, checkBlank } from '../study/passage.ts'
import { filled, isTyped, rightCount, yourTurns, type TurnResult } from '../study/dialogue.ts'
import { routeProgress } from '../game/progress.ts'
import { bestPct, tryPct } from '../game/testStats.ts'
import RecordNote from '../components/RecordNote.tsx'
import BossGoals from '../components/BossGoals.tsx'
import { checkAnswer, checkBest, type AnswerCheck } from '../study/answer.ts'
import { timeUntil } from '../study/when.ts'
import { useDevMode } from '../dev.ts'
import ExamGate from '../components/ExamGate.tsx'
import { useExamGuard } from '../game/examGuard.ts'
import { featuresOpenedBy } from '../game/features.ts'
import { bossFuelFor, PERFECT_FIRST_TRY_FUEL } from '../game/bossBonus.ts'
import { fmt } from '../game/shop.ts'
import { finishAttempt, leftLastTry, minutesFor, startAttempt } from '../game/attempts.ts'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'

// City boss: written questions (B1 on, a conversation) with no translation and no hint. Win with
// 70% to unlock the next city and earn its postcard. At the leg's last city, winning opens the
// customs (Customs.tsx), the test of the whole leg.

export interface Answer { question: BossQuestion; typed: string; check: AnswerCheck }

/** "Onde você mais errou", on the result of a test. */
export function TestPatterns({ mistakes }: { mistakes: ExamMistake[] }) {
  if (!mistakes.length) return null
  return (
    <>
      <h2>🔍 Onde você mais errou</h2>
      <ErrorPatterns mistakes={mistakes} />
    </>
  )
}

/** What the result screen lists: the words (or lines) that escaped. */
export interface Missed { key: string; text: string; note?: string }

export default function Boss() {
  // Practice time counts for the day's streak (10 minutes make the day).
  useActiveTime(true)
  const { phaseId } = useParams()
  const profile = useLiveQuery(() => db.profile.get('me'))
  const cities = routeCities(profile?.homeCity)
  const city = cities.find((c) => c.phaseId === phaseId)
  const [questions, setQuestions] = useState<BossQuestion[] | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [result, setResult] = useState<{ passed: boolean; correct: number; total: number; missed: Missed[]; mistakes: ExamMistake[]; previousBest?: number } | null>(null)
  // B1 on: the boss is a conversation (null until it starts, then its answered lines).
  const [talk, setTalk] = useState<TurnResult[] | 'playing' | null>(null)
  const [chosenTalk, setChosenTalk] = useState<Dialogue | null>(null)
  const [accent, setAccent] = useState<'US' | 'UK'>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  // The try saved when the test started (leaving in the middle keeps it as a loss).
  const [attemptId, setAttemptId] = useState<number | null>(null)
  useExamGuard(attemptId !== null && result === null)
  // A try taken after the boss was beaten, only to improve the score (no new rewards, no wait).
  const [retake, setRetake] = useState(false)
  const dev = useDevMode()

  const data = useLiveQuery(async () => {
    const [cards, attempts, reward, settings, me] = await Promise.all([db.cards.toArray(), db.bossAttempts.toArray(), phaseId ? db.rewards.get(phaseId) : undefined, getSettings(), db.profile.get('me')])
    return { cards, attempts, reward, progress: routeProgress(cities, phases, cards, attempts, me?.level, settings.openedBosses), now: new Date() }
  }, [phaseId])
  useRememberOpenedBosses(data?.progress)

  const phase = phases.find((p) => p.id === phaseId)
  // The conversation of this try (picked when it starts); before that, any of them describes the boss.
  const bossTalk = chosenTalk ?? phase?.bossTalks?.[0]

  if (!city) return <section className="screen"><p>Cidade não encontrada.</p><Link to="/mapa">Voltar ao mapa</Link></section>
  if (!data) return <section className="screen"><p className="muted">Carregando…</p></section>

  const legEnd = isLegEnd(city, cities)
  const title = `Chefão de ${city.name}`

  if (result) {
    const retryAt = nextTryAt(city.phaseId, data.attempts, data.now)
    const retryNow = !result.passed && retryAt !== null && retryAt <= data.now
    const tryAgain = () => { setQuestions(null); setAnswers([]); setTalk(null); setChosenTalk(null); setResult(null); setAttemptId(null); setRetake(false) }
    const firstTry = data.attempts.filter((a) => a.phaseId === city.phaseId).length === 1
    return <BossResult cities={cities} cityIndex={cities.indexOf(city)} legEnd={legEnd} total={result.total} missed={result.missed} passed={result.passed} correct={result.correct} reward={data.reward?.text} retryNow={retryNow} onRetry={tryAgain} retake={retake} previousBest={result.previousBest} perfectFirst={firstTry && result.correct === result.total} mistakes={result.mistakes} />
  }

  /** Saves the attempt; the words the boss caught count as wrong answers (🔴, review right away). */
  const record = async (correct: number, total: number, missedIds: string[], missed: Missed[], mistakes: ExamMistake[]) => {
    const passed = hasPassed(correct, total)
    const now = new Date()
    // The record before this try (the try itself is already saved, unfinished, since it started).
    const previousBest = retake ? bestPct(city.phaseId, data.attempts.filter((a) => a.id !== attemptId)) : undefined
    await db.transaction('rw', [db.bossAttempts, db.rewards, db.cards, db.reviews], async () => {
      if (attemptId !== null) await finishAttempt(attemptId, correct, total, passed, mistakes)
      else await db.bossAttempts.add({ phaseId: city.phaseId, at: now, correct, total, passed, mistakes })
      if (passed && !retake) await db.rewards.update(city.phaseId, { claimedAt: now })
      await markExamMisses(missedIds, now, mistakes)
    })
    setResult({ passed, correct, total, missed, mistakes, previousBest })
  }

  // The boss's portrait (developer mode, with the illustrated map), grey until the boss is beaten.
  const beaten = data.attempts.some((b) => b.phaseId === city.phaseId && b.passed)
  const portrait = dev ? bossPicture(city.number) : null
  const bossFace = portrait ? { src: portrait, grey: !beaten } : undefined

  if (bossTalk && talk) {
    const lines = yourTurns(bossTalk).length
    const finishTalk = async (all: TurnResult[]) => {
      const wrong = all.filter((r) => r.check === 'wrong').map((r) => bossTalk.turns[r.turn])
      const ids = [...sensesForMissedLines(phase!, wrong).map((s) => s.id), ...(phase?.dialogues ?? []).map((d) => d.id)]
      const mistakes = all.filter((r) => r.check === 'wrong').map((r): ExamMistake => {
        const turn = bossTalk.turns[r.turn]
        const sense = senseOfLine(phase!, turn)
        return isTyped(turn, true) && turn.answer
          ? { senseId: sense?.id ?? '', expected: turn.answer, typed: r.given, kind: errorKind(sense?.lemma ?? turn.answer, r.given, turn.answer) }
          : { senseId: sense?.id ?? '', expected: filled(turn), typed: r.given, kind: 'choice' }
      })
      await record(rightCount(all), lines, wrong.some(Boolean) ? ids : [], wrong.map((t, i) => ({ key: String(i), text: filled(t), note: t.pt })), mistakes)
    }
    return (
      <section className="screen">
        <p className="eyebrow">⚔️ {title}</p>
        <p className="muted">{lines} falas suas · sem tradução e sem dica · vence com {passMark(lines)} certas</p>
        <div className="card study">
          <DialoguePlayer dialogue={bossTalk} typing helpers={false} partnerFace={bossFace} accent={accent} soundEffects={soundEffects} dev={dev} onFinish={setTalk} />
          {talk !== 'playing' && (
            <div className="reveal">
              <p className={`verdict ${hasPassed(rightCount(talk), lines) ? 'ok' : 'wrong'}`}>{rightCount(talk)} de {lines} falas certas</p>
              <div className="sticky-action">
                <button className="primary" onClick={() => void finishTalk(talk)}>Ver resultado</button>
              </div>
            </div>
          )}
        </div>
      </section>
    )
  }

  if (questions) {
    const finish = async (all: Answer[]) => {
      const missed = all.filter((a) => a.check === 'wrong')
      await record(all.length - missed.length, all.length, missed.map((a) => a.question.sense.id),
        missed.map((a) => ({ key: a.question.sense.id, text: a.question.answer, note: a.question.sense.translationPt })), missed.map(mistakeOf))
    }
    if (answers.length >= questions.length) return <section className="screen"><p className="muted">Contando os acertos…</p></section>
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

  const progress = data.progress.find((p) => p.city.phaseId === city.phaseId)
  const { now } = data
  const tryAt = nextTryAt(city.phaseId, data.attempts, now)
  // Developer mode asks every word of the city (or leg), studied or not.
  const pool = bossPool(city, phases, dev ? allCityCards(city) : data.cards)
  const count = bossTalk ? yourTurns(bossTalk).length : Math.min(CITY_BOSS_QUESTIONS, pool.length)
  const start = async () => {
    setRetake(tryAt === null)
    setAttemptId(await startAttempt(city.phaseId, count))
    if (!bossTalk || !phase) return setQuestions(makeBossQuestions(pool, count))
    void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) })
    const studied = new Set(data.cards.map((c) => c.senseId))
    setChosenTalk(choiceForUnstudied(phase, pickBossTalk(phase) ?? bossTalk, studied))
    setTalk('playing')
  }

  return (
    <section className="screen">
      <p className="eyebrow">Fase {city.number} · {city.name}</p>
      <h1>⚔️ {title}</h1>
      {STORIES[city.phaseId] && <BossCharacter story={STORIES[city.phaseId]} picture={portrait} beaten={beaten} />}
      <div className="card boss-intro">
        <p>{bossTalk
          ? `Uma conversa com ${bossTalk.partner.name}, numa das ${phase?.bossTalks?.length ?? 1} situações da cidade (cada tentativa sorteia uma). Você responde cerca de ${count} falas.`
          : `${count} perguntas escritas com as palavras de ${city.name}.`}</p>
        <ul>
          {bossTalk ? (
            <li>Sem tradução e sem dica. Parte das falas é de escolher a mais natural e parte é de digitar a palavra que falta. Só se digita palavra que você já estudou e que tem uma resposta clara; as outras são de escolher.</li>
          ) : <li>Sem tradução e sem dica: só a definição em {COURSE.name} e a frase.</li>}
          <li>Acerte {passMark(count)} de {count} ({Math.round(BOSS_PASS_SHARE * 100)}%) para vencer.</li>
          <li>Se perder, {bossTalk ? 'as palavras das falas' : 'as palavras'} que errar voltam para revisão e você pode tentar de novo na hora. Depois de 2 derrotas seguidas, o chefão espera 24 horas pela revanche.</li>
          {legEnd && <li>Vencendo, abre a 🛂 Aduana do trecho {city.cefr}: a prova com as palavras de todas as cidades do trecho, que libera a estrada para o próximo.</li>}
        </ul>
        {leftLastTry(city.phaseId, data.attempts) && <p className="muted">🚪 Você saiu da última tentativa no meio, e ela contou como derrota.</p>}
        {data.reward && !data.reward.claimedAt && <p>🎁 Sua recompensa ao vencer: <strong>{data.reward.text}</strong></p>}
        {tryAt !== null && <p>⛽ Vencendo: <strong>+{fmt(bossFuelFor(city.phaseId))} ⛽</strong>, e mais <strong>{PERFECT_FIRST_TRY_FUEL} ⛽</strong> se gabaritar logo na primeira tentativa.</p>}
        {featuresOpenedBy(city.phaseId).length > 0 && (
          <p>🎛️ Peças novas para o motorhome ao vencer: <strong>{featuresOpenedBy(city.phaseId).map((f) => `${f.icon} ${f.name}`).join(', ')}</strong>.</p>
        )}
        {dev ? (
          <ExamGate label="🛠️ Enfrentar (modo desenvolvedor)" minutes={minutesFor(count)} onStart={start} />
        ) : tryAt === null ? (
          <>
            <p>🏆 Você já venceu este chefão. Se quiser, refaça a prova para melhorar a nota: as refeitas aparecem separadas no Dashboard e não valem prêmio nem espera.</p>
            <ExamGate label="🔁 Refazer a prova" minutes={minutesFor(count)} onStart={start} />
          </>
        ) : progress?.status === 'early' ? (
          <p className="muted">🔒 Os chefões seguem em ordem: este abre depois que você vencer o de {cities[cities.indexOf(city) - 1]?.name}.</p>
        ) : !progress?.bossReady ? (
          progress && <BossGoals progress={progress} showNow />
        ) : tryAt > now ? (
          <p className="muted">⏳ Revanche liberada {timeUntil(tryAt, now)}. Enquanto isso, revise as palavras que escaparam.</p>
        ) : (
          <ExamGate label={bossTalk ? 'Começar a conversa' : 'Enfrentar o chefão'} minutes={minutesFor(count)} onStart={start} />
        )}
        <Link className="button" to="/mapa">Voltar ao mapa</Link>
      </div>
    </section>
  )
}

/** Stand-in cards so the boss pool includes every word of the city. */
function allCityCards(city: City) {
  return phases.filter((p) => p.id === city.phaseId).flatMap((p) => p.senses).map((s) => ({ senseId: s.id }))
}

export function BossQuestionCard({ title, icon = '⚔️', question, number, total, dev, onAnswer }: {
  title: string; icon?: string; question: BossQuestion; number: number; total: number; dev: boolean; onAnswer: (a: Answer) => void
}) {
  if (question.passage) return <PassageBossCard title={title} icon={icon} question={question} number={number} total={total} dev={dev} onAnswer={onAnswer} />
  return <WordBossCard title={title} icon={icon} question={question} number={number} total={total} dev={dev} onAnswer={onAnswer} />
}

function WordBossCard({ title, icon, question, number, total, dev, onAnswer }: {
  title: string; icon: string; question: BossQuestion; number: number; total: number; dev: boolean; onAnswer: (a: Answer) => void
}) {
  const [typed, setTyped] = useState('')
  const [check, setCheck] = useState<AnswerCheck | null>(null)
  const { guard, popup } = useBlankGuard()
  const [before, after] = question.sentence.split('____')
  const accent = useLiveQuery(getSettings)?.accent ?? 'US'
  const fullSentence = question.sentence.replace('____', question.answer)

  const submit = async () => {
    const result = checkBest(typed, [question.answer, ...question.accepted])
    setCheck(result)
    if ((await getSettings()).soundEffects) (result === 'wrong' ? playWrong : playCorrect)()
  }

  return (
    <section className="screen">
      <p className="eyebrow">{icon} {title}</p>
      {/* The score stays hidden until the end, so the traveler keeps going without doing the math. */}
      <p className="muted">Pergunta {number} de {total}</p>
      <div className="card study">
        <p className="definition">
          {question.sense.definition}
          {canSpeak() && <span className="inline-audio"><button className="icon" onClick={() => speak(question.sense.definition, accent)} aria-label="Ouvir o significado">🔊</button></span>}
        </p>
        <p className="sentence">
          {before}
          <span className={`gap ${check ? (check === 'wrong' ? 'gap-wrong' : 'gap-ok') : ''}`}>{check ? question.answer : '____'}</span>
          {after}
          {check && canSpeak() && (
            <span className="inline-audio">
              <button className="icon" onClick={() => speak(fullSentence, accent)} aria-label="Ouvir a frase">🔊</button>
              <button className="icon" onClick={() => speak(fullSentence, accent, true)} aria-label={`Ouvir a frase ${secondLabel().toLowerCase()}`}>{secondIcon()}</button>
            </span>
          )}
        </p>
        {dev && check === null && <p className="dev-note">🛠️ Resposta: {question.answer}</p>}
        {check === null ? (
          <form className="typing" onSubmit={(e) => guard(e, () => void submit())}>
            <input autoFocus autoCapitalize="off" autoCorrect="off" spellCheck={false} value={typed}
              onChange={(e) => setTyped(e.target.value)} placeholder="Digite a palavra" aria-label="Sua resposta" />
            <button className="primary" type="submit">Responder</button>
            {popup}
          </form>
        ) : (
          <div className="reveal">
            <p className={`verdict ${check === 'wrong' ? 'wrong' : 'ok'}`}>
              {check === 'correct' && '✔ Correto!'}
              {check === 'typo' && `✔ Quase! Você escreveu "${typed}"`}
              {check !== 'wrong' && checkAnswer(typed, question.answer) === 'wrong' && ` Também vale! A palavra do card é "${question.answer}".`}
              {check === 'wrong' && (typed.trim() ? `✘ Você respondeu "${typed}". A resposta era "${question.answer}"` : `✘ A resposta era "${question.answer}"`)}
            </p>
            {question.sense.translationPt && <p><Flag country="BR" /> <strong>{question.sense.translationPt}</strong></p>}
            {question.sense.definitionPt && <p className="translation"><Flag country="BR" /> {question.sense.definitionPt}</p>}
            {question.pt && <p className="muted">{fullSentence} · {question.pt}</p>}
            <div className="sticky-action">
              <button className="primary" onClick={() => onAnswer({ question, typed, check })}>{number === total ? 'Ver resultado' : 'Continuar'}</button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/**
 * Mini-boss of a Bible pack: the passage without its reference. Every blank is typed from its
 * meaning in English (no hint, no options) and the reference is chosen among 4; the question counts only with all of them right.
 */
function PassageBossCard({ title, icon, question, number, total, dev, onAnswer }: {
  title: string; icon: string; question: BossQuestion; number: number; total: number; dev: boolean; onAnswer: (a: Answer) => void
}) {
  const passage = question.passage!
  const numbers = blankNumbers(passage)
  const order = passage.blanks.map((_, i) => i).sort((a, b) => numbers[a] - numbers[b])
  const [values, setValues] = useState<string[]>(() => passage.blanks.map(() => ''))
  const [reference, setReference] = useState<string | null>(null)
  const [checks, setChecks] = useState<AnswerCheck[] | null>(null)
  const accent = useLiveQuery(getSettings)?.accent ?? 'US'
  const { guard, popup } = useBlankGuard('Falta preencher uma lacuna. Se continuar, a pergunta conta como errada.')
  const refRight = reference === passage.reference
  const check: AnswerCheck | null = !checks ? null : allRight(checks) && refRight ? (checks.includes('typo') ? 'typo' : 'correct') : 'wrong'

  const submit = async () => {
    const all = passage.blanks.map((b, i) => checkBlank(b, values[i], true))
    setChecks(all)
    if ((await getSettings()).soundEffects) (allRight(all) && refRight ? playCorrect : playWrong)()
  }

  return (
    <section className="screen">
      <p className="eyebrow">{icon} {title}</p>
      <p className="muted">Pergunta {number} de {total}</p>
      <div className="card study">
        <PassageText passage={passage} values={values} results={checks?.map((c) => c !== 'wrong')} />
        {dev && !checks && <p className="dev-note">🛠️ Resposta: {order.map((b) => passage.blanks[b].answer).join(' · ')} · {passage.reference}</p>}
        {!checks ? (
          <form className="typing passage-inputs" onSubmit={(e) => guard(e, () => { if (reference) void submit() })}>
            {order.map((b) => (
              <label key={b} className="passage-field">
                <BlankMeaning blank={passage.blanks[b]} number={numbers[b]} />
                <input autoFocus={b === order[0]} autoCapitalize="off" autoCorrect="off" spellCheck={false} value={values[b]}
                  onChange={(e) => setValues((all) => all.map((x, i) => (i === b ? e.target.value : x)))}
                  placeholder={`${numbers[b]} · …`} aria-label={`Lacuna ${numbers[b]}`} />
              </label>
            ))}
            <span className="block-label">Qual é a referência?</span>
            <div className="choices">
              {question.references!.map((r) => (
                <button type="button" key={r} className={`choice ${reference === r ? 'choice-picked' : ''}`} aria-pressed={reference === r} onClick={() => setReference(r)}>{r}</button>
              ))}
            </div>
            <button className="primary" type="submit" disabled={!reference}>Responder</button>
            {popup}
          </form>
        ) : (
          <div className="reveal">
            <p className={`verdict ${check === 'wrong' ? 'wrong' : 'ok'}`}>
              {check === 'wrong' ? '✘ ' : '✔ '}📖 {passage.reference} · {passage.referencePt}
              {!refRight && ` (você escolheu ${reference})`}
            </p>
            {canSpeak() && <p><button className="icon" onClick={() => speak(passage.text, accent)} aria-label="Ouvir a passagem">🔊</button></p>}
            <p className="muted">{passage.pt}</p>
            <div className="sticky-action">
              <button className="primary" onClick={() => onAnswer({ question, typed: order.map((b) => values[b].trim()).join(' · '), check: check! })}>{number === total ? 'Ver resultado' : 'Continuar'}</button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/** The postcard to share; with a traveler (developer mode), the illustrated one with the city and the boss. */
function postcardCardOf(city: City, nextName: string | undefined, date: Date, traveler: ReturnType<typeof useShareTraveler>) {
  const boss = STORIES[city.phaseId]?.boss
  const card = postcardCard(city, boss?.name, nextName)
  const picture = cityPicture(city.number)
  const face = bossPicture(city.number)
  return withArt(card, traveler && picture ? {
    kind: 'postcard', picture, city: city.name, number: city.number, date, traveler,
    boss: boss && face ? { picture: face, name: boss.name } : undefined,
  } : null)
}

function BossResult({ cities, cityIndex, legEnd, total, missed, passed, correct, reward, retryNow, onRetry, retake, previousBest, perfectFirst, mistakes }: {
  retryNow: boolean; onRetry: () => void; retake: boolean; previousBest?: number; perfectFirst: boolean; mistakes: ExamMistake[]
  cities: City[]; cityIndex: number; legEnd: boolean; total: number; missed: Missed[]; passed: boolean; correct: number; reward?: string
}) {
  // The day on the postcard's postmark: the moment the result first shows.
  const [today] = useState(() => new Date())
  const dev = useDevMode()
  const traveler = useShareTraveler()
  const city = cities[cityIndex]
  const next = cities[cityIndex + 1]
  const nextPhase = next && phases.find((p) => p.id === next.phaseId)
  if (retake) {
    return (
      <section className="screen">
        <h1 ref={openAtTop}>🔁 Prova refeita</h1>
        <div className="card">
          <p><strong>{correct}</strong> de {total} acertos ({tryPct(correct, total)}%).</p>
          <RecordNote previousBest={previousBest} pct={tryPct(correct, total)} />
          {missed.length > 0 && (
            <>
              <p>O que escapou voltou para a sua revisão:</p>
              <ul className="missed">
                {missed.map((m) => <li key={m.key}><strong>{m.text}</strong>{m.note && <span className="muted"> · {m.note}</span>}</li>)}
              </ul>
            </>
          )}
          <TestPatterns mistakes={mistakes} />
          <SaveNudge />
          <button className="button primary" onClick={onRetry}>🔁 Refazer de novo</button>
          <Link className="button" to="/mapa">Voltar ao mapa</Link>
        </div>
      </section>
    )
  }
  return (
    <section className="screen">
      <h1 ref={openAtTop}>{passed ? '🏆 Chefão vencido!' : '💥 Não foi dessa vez'}</h1>
      <div className="card">
        {STORIES[city.phaseId] && (
          <p className="muted">
            {STORIES[city.phaseId].boss.icon} {passed ? `Você venceu ${STORIES[city.phaseId].boss.name}!` : `${STORIES[city.phaseId].boss.name} venceu desta vez. Revise e volte para a revanche.`}
          </p>
        )}
        <p><strong>{correct}</strong> de {total} acertos ({Math.round((correct / total) * 100)}%). Precisava de {passMark(total)} (70%).</p>
        <TestPatterns mistakes={mistakes} />
        <SaveNudge />
        {passed ? (
          <>
            <Postcard icon={city.icon} picture={dev ? cityPicture(city.number) : null} number={city.number} name={city.name} landmark={city.landmark} date={today} />
            <p className="magnet"><span className="magnet-icon" aria-hidden="true">⛽</span><span><strong>+{fmt(bossFuelFor(city.phaseId))} ⛽</strong>{perfectFirst && <>, mais <strong>{PERFECT_FIRST_TRY_FUEL} ⛽</strong> por gabaritar na primeira tentativa</>}!</span></p>
            {reward && <p>🎁 Recompensa liberada: <strong>{reward}</strong>. Aproveite, você merece!</p>}
            <NewParts milestone={city.phaseId} />
            {CHOICE_MILESTONES.includes(city.phaseId) && <p>🕵️ Você ganhou uma escolha no <Link to="/who-am-i">Who am I?</Link>: abra o baralho que quiser.</p>}
            <div className="row share-row">
              <ShareButton card={postcardCardOf(city, next?.name, today, traveler)} label="📤 Compartilhar o postal" />
            </div>
            {dev && photoOfCity(city.number) && <NewAlbumPhoto photoId={photoOfCity(city.number)!.id} />}
            {legEnd ? (
              <>
                <p>🛂 A Aduana do trecho {city.cefr} abriu: vença a prova do trecho todo para seguir viagem.</p>
                <Link className="button" to={`/aduana/${city.cefr}`}>🛂 Ir para a Aduana</Link>
              </>
            ) : next && nextPhase ? (
              <p><MotorhomeIcon /> Próxima parada: <strong>{next.icon} {next.name}</strong>. {nextPhase.arrival}</p>
            ) : next ? (
              <p>🚧 Próxima parada: <strong>{next.icon} {next.name}</strong>. As palavras dessa cidade chegam numa próxima versão do app.</p>
            ) : (
              <p>🗽 Você chegou a {COURSE.destination}! A viagem inteira está completa.</p>
            )}
          </>
        ) : (
          <>
            <p>{retryNow ? 'Você ainda tem mais uma tentativa agora, com perguntas novas.' : 'Foram 2 derrotas seguidas: o chefão espera 24 horas pela revanche.'} O que escapou já voltou para a sua revisão:</p>
            <ul className="missed">
              {missed.map((m) => <li key={m.key}><strong>{m.text}</strong>{m.note && <span className="muted"> · {m.note}</span>}</li>)}
            </ul>
          </>
        )}
        {retryNow && <button className="button primary" onClick={onRetry}>⚔️ Tentar de novo</button>}
        <Link className={`button ${retryNow ? '' : 'primary'}`} to="/mapa">Voltar ao mapa</Link>
      </div>
    </section>
  )
}

/** The boss card: its round portrait (grey until beaten, a tap shows it whole) or its emoji. */
export function BossCharacter({ story, icon, picture, beaten = false }: { story: Pick<CityStory, 'boss'>; icon?: ReactNode; picture?: string | null; beaten?: boolean }) {
  const [big, setBig] = useState(false)
  return (
    <div className="card boss-character" style={picture ? { alignItems: 'center' } : undefined}>
      {picture
        ? <button type="button" className={`round-photo big ${beaten ? '' : 'grey'}`} style={{ backgroundImage: `url(${picture})` }} aria-label={`Retrato de ${story.boss.name}`} onClick={() => setBig(true)} />
        : <span className="boss-character-icon" aria-hidden="true">{icon ?? story.boss.icon}</span>}
      {big && picture && <ImagePopup src={picture} grey={!beaten} onClose={() => setBig(false)} />}
      <div>
        <p className="muted">Seu adversário</p>
        <strong>{story.boss.name}</strong>
        <p>{story.boss.about}</p>
      </div>
    </div>
  )
}
