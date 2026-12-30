import { FOCUS_ANSWER } from '../components/answerFocus.ts'
import { COURSE, GUESS_GAME, isBritish, isEnglish } from '../language.ts'
import { CHOICE_MILESTONES } from '../whoami/game.ts'
import ShareButton from '../components/ShareButton.tsx'
import { NewAlbumPhoto } from '../components/Album.tsx'
import { photoOfCity } from '../game/album.ts'
import { useActiveTime } from '../study/activeTime.ts'
import { postcardCardOf, useShareTraveler } from '../components/shareArt.ts'
import { STORIES, type CityStory } from '../content/stories.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { playCorrect, playWrong } from '../audio/effects.ts'
import Flag from '../components/Flag.tsx'
import AudioPair from '../components/AudioPair.tsx'
import { canSpeak, speak, speakAll } from '../study/speech.ts'
import SaveNudge from '../components/SaveNudge.tsx'
import Postcard from '../components/Postcard.tsx'
import { InfoIcon } from '../components/Info.tsx'
import ImagePopup from '../components/ImagePopup.tsx'
import { bossPicture, cityPicture } from '../components/pictures.ts'
import ResultTitle from '../components/ResultTitle.tsx'
import type { RoteiroTarget } from '../components/roteiroTarget.ts'
import NewParts from '../components/NewParts.tsx'
import { phases } from '../content/index.ts'
import { isLegEnd } from '../game/customs.ts'
import { routeCities } from '../game/route.ts'
import { db, getSettings, type Accent } from '../db/db.ts'
import { useRememberOpenedBosses } from '../game/useOpenedBosses.ts'
import { markExamMisses } from '../study/examMiss.ts'
import { errorKind, mistakeOf, type ExamMistake } from '../study/errorKind.ts'
import ErrorPatterns from '../components/ErrorPatterns.tsx'
import type { City, Dialogue } from '../content/types.ts'
import { BOSS_RETRY_HOURS, BOSS_TRIES_IN_A_ROW, bossPool, CITY_BOSS_QUESTIONS, makeBossQuestions, nextTryAt, ROUND_ONE_QUESTIONS, roundOneWords, sensesForMissedLines, senseOfLine, choiceForUnstudied, pickBossTalk, talkSenseIds, type BossQuestion } from '../game/boss.ts'
import DialoguePlayer from '../components/DialoguePlayer.tsx'
import PassageWindow, { PassageReference } from '../components/PassageWindow.tsx'
import PassageText, { BlankFields } from '../components/PassageText.tsx'
import { openAtTop } from '../components/scrollToReveal.ts'
import { useBlankGuard } from '../components/useBlankGuard.tsx'
import { allRight, blankOrder, checkBlank, nextEmptyBlank } from '../study/passage.ts'
import { filled, isTyped, rightCount, yourTurns, type TurnResult } from '../study/dialogue.ts'
import { routeProgress } from '../game/progress.ts'
import { blockedBy, BRONZE_REACH, BRONZE_RULE, nextMedalText, roadOf, tryMedal, type BossMedal, type Road } from '../game/road.ts'
import RoadAhead from '../components/RoadAhead.tsx'
import { bestPct, BRONZE_FROM, medalFor, SILVER_FROM } from '../game/testStats.ts'
import { attemptPct, fmtPct, fmtPoints, fmtRoundPct, marksFor, PASS_FROM, passMark, type RoundResult } from '../game/score.ts'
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
import { openedByVisa, paidByPlacement, releasedCities, withoutReleases } from '../game/released.ts'
import { finishAttempt, leftLastTry, minutesFor, startAttempt } from '../game/attempts.ts'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'

// City boss: written questions with no translation and no hint; B1 on, a second round follows, a
// conversation, and each round is worth half of the score. Win with 70% to unlock the next city and earn its postcard. At the leg's last city, winning opens the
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

/** Each city's boss starts afresh: a link from one boss to another must not keep the first one's result. */
export default function Boss() {
  const { phaseId } = useParams()
  return <CityBoss key={phaseId} phaseId={phaseId} />
}

function CityBoss({ phaseId }: { phaseId?: string }) {
  // Practice time counts for the day's streak (10 minutes make the day).
  useActiveTime(true)
  const profile = useLiveQuery(() => db.profile.get('me'))
  const cities = routeCities(profile?.homeCity)
  const city = cities.find((c) => c.phaseId === phaseId)
  const [questions, setQuestions] = useState<BossQuestion[] | null>(null)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [result, setResult] = useState<{ passed: boolean; correct: number; total: number; rounds?: RoundResult[]; missed: Missed[]; mistakes: ExamMistake[]; previousBest?: number } | null>(null)
  // B1 on: Round 2 is a conversation (null until it starts, then its answered lines).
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
  // Skipped by a placement test, which already paid its ⛽ and opened the road ahead.
  const paid = paidByPlacement(city.phaseId, data.attempts)

  const road = roadOf(cities, data.attempts)
  const medal = road.medals.get(city.phaseId)
  const waitsFor = blockedBy(city.phaseId, cities, data.attempts)

  if (result) {
    const retryAt = nextTryAt(city.phaseId, data.attempts, data.now)
    const retryNow = !result.passed && retryAt !== null && retryAt <= data.now
    const tryAgain = () => { setQuestions(null); setAnswers([]); setTalk(null); setChosenTalk(null); setResult(null); setAttemptId(null); setRetake(false) }
    const firstTry = data.attempts.filter((a) => a.phaseId === city.phaseId).length === 1
    const before = roadOf(cities, data.attempts.filter((a) => a.id !== attemptId)).medals.get(city.phaseId)
    return <BossResult road={road} before={before} cities={cities} cityIndex={cities.indexOf(city)} legEnd={legEnd} total={result.total} rounds={result.rounds} missed={result.missed} passed={result.passed} correct={result.correct} reward={data.reward?.text} retryNow={retryNow} onRetry={tryAgain} retake={retake} previousBest={result.previousBest} perfectFirst={firstTry && result.correct === result.total} mistakes={result.mistakes} paid={paid} talk={result.rounds && bossTalk} accent={accent} />
  }

  /** Saves the attempt; the words the boss caught count as wrong answers (🔴, review right away). */
  const record = async (correct: number, total: number, missedIds: string[], missed: Missed[], mistakes: ExamMistake[], rounds?: RoundResult[]) => {
    const passed = attemptPct({ correct, total, rounds }) >= PASS_FROM
    const now = new Date()
    // The record before this try (the try itself is already saved, unfinished, since it started).
    const previousBest = retake ? bestPct(city.phaseId, data.attempts.filter((a) => a.id !== attemptId)) : undefined
    await db.transaction('rw', [db.bossAttempts, db.rewards, db.cards, db.reviews], async () => {
      if (attemptId !== null) await finishAttempt(attemptId, correct, total, passed, mistakes, rounds)
      else await db.bossAttempts.add({ phaseId: city.phaseId, at: now, correct, total, passed, mistakes, ...(rounds ? { rounds } : {}) })
      if (passed && !retake) await db.rewards.update(city.phaseId, { claimedAt: now })
      await markExamMisses(missedIds, now, mistakes)
    })
    setResult({ passed, correct, total, rounds, missed, mistakes, previousBest })
  }

  // The boss's portrait (developer mode, with the illustrated map): grey on the page until the boss
  // is beaten, but in colour in the conversation.
  const beaten = withoutReleases(data.attempts).some((b) => b.phaseId === city.phaseId && b.passed)
  const portrait = dev ? bossPicture(city.number) : null
  const bossFace = portrait ? { src: portrait } : undefined

  /** What the written questions caught. */
  const missedWords = (all: Answer[]) => all.filter((a) => a.check === 'wrong')
  const wordRows = (wrong: Answer[]): Missed[] => wrong.map((a) => ({ key: a.question.sense.id, text: a.question.answer, note: a.question.sense.translationPt }))

  if (bossTalk && talk) {
    const lines = yourTurns(bossTalk).length
    const finishTalk = async (all: TurnResult[]) => {
      const wrong = all.filter((r) => r.check === 'wrong').map((r) => bossTalk.turns[r.turn])
      const words = missedWords(answers)
      const lineIds = wrong.length ? [...sensesForMissedLines(phase!, wrong).map((s) => s.id), ...(phase?.dialogues ?? []).map((d) => d.id)] : []
      const rounds = [{ correct: answers.length - words.length, total: answers.length }, { correct: rightCount(all), total: lines }]
      const mistakes = all.filter((r) => r.check === 'wrong').map((r): ExamMistake => {
        const turn = bossTalk.turns[r.turn]
        const sense = senseOfLine(phase!, turn)
        return isTyped(turn, true) && turn.answer
          ? { senseId: sense?.id ?? '', expected: turn.answer, typed: r.given, kind: errorKind(sense?.lemma ?? turn.answer, r.given, turn.answer, sense?.pos === 'noun') }
          : { senseId: sense?.id ?? '', expected: filled(turn), typed: r.given, kind: 'choice' }
      })
      await record(rounds[0].correct + rounds[1].correct, answers.length + lines, [...new Set([...words.map((a) => a.question.sense.id), ...lineIds])],
        [...wordRows(words), ...wrong.map((t, i) => ({ key: String(i), text: filled(t), note: t.pt }))], [...words.map(mistakeOf), ...mistakes], rounds)
    }
    return (
      <section className="screen">
        <p className="eyebrow">⚔️ {title}</p>
        <p className="muted">Round 2 de 2 · Conversa · {lines} falas suas, sem tradução e sem dica</p>
        <div className="card study">
          <DialoguePlayer dialogue={bossTalk} typing helpers={false} partnerFace={bossFace} accent={accent} soundEffects={soundEffects} dev={dev} onFinish={setTalk} />
          {talk !== 'playing' && (
            <>
              <p className="verdict ok">✔ Fim da conversa</p>
              {/* Straight in the card, so it stays on screen however long the conversation is. */}
              <div className="sticky-action dialogue-foot">
                <ReadTalkButton talk={bossTalk} accent={accent} />
                <button className="primary" onClick={() => void finishTalk(talk)}>Ver resultado</button>
              </div>
            </>
          )}
        </div>
      </section>
    )
  }

  if (questions) {
    const finish = async (all: Answer[]) => {
      const missed = missedWords(all)
      await record(all.length - missed.length, all.length, missed.map((a) => a.question.sense.id), wordRows(missed), missed.map(mistakeOf))
    }
    if (answers.length >= questions.length && bossTalk) return <RoundBreak title={title} talk={bossTalk} words={answers.length} onNext={() => setTalk('playing')} />
    if (answers.length >= questions.length) return <section className="screen"><p className="muted">Contando os acertos…</p></section>
    return (
      <BossQuestionCard
        key={answers.length}
        title={title}
        question={questions[answers.length]}
        number={answers.length + 1}
        total={questions.length}
        round={bossTalk && 'Round 1 de 2 · Palavras'}
        last={bossTalk && 'Terminar o Round 1'}
        dev={dev}
        onAnswer={(a) => {
          const all = [...answers, a]
          setAnswers(all)
          if (all.length === questions.length && !bossTalk) void finish(all)
        }}
      />
    )
  }

  const progress = data.progress.find((p) => p.city.phaseId === city.phaseId)
  const { now } = data
  const tryAt = nextTryAt(city.phaseId, data.attempts, now)
  // Developer mode asks every word of the city (or leg), studied or not.
  const pool = bossPool(city, phases, dev ? allCityCards(city) : data.cards)
  const wordCount = Math.min(bossTalk ? ROUND_ONE_QUESTIONS : CITY_BOSS_QUESTIONS, pool.length)
  // The conversations of a city may have different lengths ("8 a 10 falas").
  const lines = (phase?.bossTalks ?? []).map((t) => yourTurns(t).length)
  const [fewest, most] = [Math.min(...lines), Math.max(...lines)]
  const count = wordCount + (bossTalk ? most : 0)
  const start = async () => {
    setRetake(tryAt === null)
    if (!bossTalk || !phase) {
      setAttemptId(await startAttempt(city.phaseId, count))
      return setQuestions(makeBossQuestions(pool, count))
    }
    const talkIndex = pickBossTalk(phase, data.attempts)
    const drawn = phase.bossTalks?.[talkIndex] ?? bossTalk
    const inTalk = talkSenseIds(phase, drawn)
    const words = roundOneWords(pool, inTalk, city.phaseId, data.attempts)
    setAttemptId(await startAttempt(city.phaseId, words.length + yourTurns(drawn).length, { talk: talkIndex, senseIds: [...new Set([...words.map((s) => s.id), ...inTalk])] }))
    void getSettings().then((s) => { setAccent(s.accent); setSoundEffects(s.soundEffects) })
    const studied = new Set(data.cards.map((c) => c.senseId))
    setChosenTalk(choiceForUnstudied(phase, drawn, studied))
    // No word studied yet (developer tools aside, it doesn't happen): straight to the conversation.
    if (words.length) setQuestions(makeBossQuestions(words, words.length))
    else setTalk('playing')
  }

  return (
    <section className="screen">
      <p className="eyebrow">Fase {city.number} · {city.name}</p>
      <h1 className="boss-title">⚔️ {title} <InfoIcon label="Como funciona o chefão">
        <span className="info-lines">
          <span>{bossTalk
            ? <>São 2 rounds seguidos, e cada um vale metade da nota: um compensa o outro.</>
            : <>As perguntas mostram só a definição em {COURSE.name} e a frase com a lacuna.</>}</span>
          {!paid && <span>Sem o 🏆 a viagem também anda: a 🥈 basta em todas as cidades até a 🛂 Aduana do trecho. {BRONZE_RULE.replace('Com bronze', 'Com 🥉')} Para entrar no trecho seguinte, todas as cidades precisam do 🏆.</span>}
          <span>As palavras que errar voltam para a revisão. Dá para tentar de novo na hora; depois de {BOSS_TRIES_IN_A_ROW} tentativas seguidas sem o 🏆, espere {BOSS_RETRY_HOURS} horas.</span>
          {!paid && <span>Gabarito na primeira tentativa: mais {PERFECT_FIRST_TRY_FUEL} ⛽.</span>}
          <Link to="/manual?topico=viagem-chefoes">📘 Regra completa no manual ›</Link>
        </span>
      </InfoIcon></h1>
      {STORIES[city.phaseId] && <BossCharacter story={STORIES[city.phaseId]} picture={portrait} beaten={beaten} />}
      <div className="card boss-intro">
        {bossTalk ? (
          <>
            <p><strong>2 rounds seguidos</strong>, sem tradução e sem dica.</p>
            <div className="rounds">
              <RoundRow n={1} side={`${ROUND_ONE_QUESTIONS} perguntas`}>Escritas, só com a definição e a frase.</RoundRow>
              <RoundRow n={2} side={`${fewest === most ? most : `${fewest} a ${most}`} falas`}>Um papo com {bossTalk.partner.name}, para escolher ou digitar.</RoundRow>
            </div>
          </>
        ) : <p>{count} perguntas escritas com as palavras de {city.name}, sem tradução e sem dica.</p>}
        <ul className="medal-goals">
          <MedalGoal medal="🏆" score={bossTalk ? `${PASS_FROM}%` : `${PASS_FROM}% (${passMark(count)} de ${count})`}>você vence e ganha o cartão-postal{!paid && tryAt !== null && <>, +{fmt(bossFuelFor(city.phaseId))} ⛽</>}{data.reward && !data.reward.claimedAt && ' e a sua recompensa'}.</MedalGoal>
          {!paid && <MedalGoal medal="🥈" score={`${SILVER_FROM}%`}>{legEnd ? <>já abre a 🛂 Aduana do trecho {city.cefr}.</> : 'a viagem segue para a próxima cidade.'} O 🏆 pode ficar para depois.</MedalGoal>}
          {!paid && !legEnd && <MedalGoal medal="🥉" score={`${BRONZE_FROM}%`}>a viagem segue, mas no máximo {BRONZE_REACH} cidades.</MedalGoal>}
        </ul>
        {leftLastTry(city.phaseId, data.attempts) && <p className="muted">🚪 Você saiu da última tentativa no meio, e ela contou como derrota.</p>}
        {data.reward && !data.reward.claimedAt && <p>🎁 Sua recompensa ao vencer: <strong>{data.reward.text}</strong></p>}
        {releasedCities(data.attempts).has(city.phaseId) && <p>🔓 Cidade liberada pelo {openedByVisa(data.attempts).has(city.phaseId) ? <>🛂 visto. Vencendo, você ganha o 🏆, o cartão-postal e o ⛽.</> : <>nivelamento, que já pagou o ⛽ dela. Vencendo, você ganha o 🏆 e o cartão-postal.</>}</p>}
        {!paid && !medal && featuresOpenedBy(city.phaseId).length > 0 && (
          <p>🎛️ Peças novas para o motorhome ao seguir viagem: <strong>{featuresOpenedBy(city.phaseId).map((f) => `${f.icon} ${f.name}`).join(', ')}</strong>.</p>
        )}
        {medal && medal !== '🏆' && <p><strong>{nextMedalText(medal, bestPct(city.phaseId, data.attempts) ?? 0)}</strong></p>}
        {dev ? (
          <ExamGate label="🛠️ Enfrentar (modo desenvolvedor)" minutes={minutesFor(count)} onStart={start} />
        ) : tryAt === null ? (
          <>
            <p>🏆 Você já venceu este chefão. Se quiser, refaça a prova para melhorar a nota: as refeitas aparecem separadas no Dashboard e não valem prêmio nem espera.</p>
            <ExamGate label="🔁 Refazer a prova" minutes={minutesFor(count)} onStart={start} />
          </>
        ) : progress?.status === 'early' ? (
          <p className="muted">🔒 Os chefões seguem em ordem: este abre depois que você passar pelo de {cities[cities.indexOf(city) - 1]?.name}.</p>
        ) : waitsFor ? (
          <>
            <p>🚧 O chefão daqui espera a prata em <strong>{waitsFor.name}</strong>. {BRONZE_RULE}</p>
            <Link className="button primary" to={`/chefao/${waitsFor.phaseId}`}>⚔️ Ir para o chefão de {waitsFor.name}</Link>
          </>
        ) : !progress?.bossReady ? (
          progress && <BossGoals progress={progress} showNow />
        ) : tryAt > now ? (
          <p className="muted">⏳ Revanche liberada {timeUntil(tryAt, now)}. Enquanto isso, revise as palavras que escaparam.</p>
        ) : (
          <ExamGate label="Enfrentar o chefão" minutes={minutesFor(count)} onStart={start} />
        )}
        <Link className="button" to="/mapa">Voltar ao mapa</Link>
      </div>
    </section>
  )
}

/** One line of a boss's (or customs') page: what each medal is worth. */
export function MedalGoal({ medal, score, children }: { medal: string; score: string; children: ReactNode }) {
  return <li><span aria-hidden="true">{medal}</span><span><strong>{score}:</strong> {children}</span></li>
}

/** Reads the whole conversation aloud, with the right answers in the blanks. */
function ReadTalkButton({ talk, accent }: { talk: Dialogue; accent: Accent }) {
  if (!canSpeak()) return null
  return <button type="button" className="button read-talk" onClick={() => speakAll(talk.turns.map(filled), accent)}>Ler conversa inteira 🔊</button>
}

/** Stand-in cards so the boss pool includes every word of the city. */
function allCityCards(city: City) {
  return phases.filter((p) => p.id === city.phaseId).flatMap((p) => p.senses).map((s) => ({ senseId: s.id }))
}

export function BossQuestionCard({ title, icon = '⚔️', question, number, total, round, last, dev, onAnswer }: {
  title: string; icon?: string; question: BossQuestion; number: number; total: number; dev: boolean; onAnswer: (a: Answer) => void
  /** A boss in rounds: the round's name, before the question number, and the button of its last question. */
  round?: string; last?: string
}) {
  if (question.passage) return <PassageBossCard title={title} icon={icon} question={question} number={number} total={total} dev={dev} onAnswer={onAnswer} />
  return <WordBossCard title={title} icon={icon} question={question} number={number} total={total} round={round} last={last} dev={dev} onAnswer={onAnswer} />
}

function WordBossCard({ title, icon, question, number, total, round, last, dev, onAnswer }: {
  title: string; icon: string; round?: string; last?: string; question: BossQuestion; number: number; total: number; dev: boolean; onAnswer: (a: Answer) => void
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
      <p className="muted">{round && `${round} · `}Pergunta {number} de {total}</p>
      <div className="card study">
        {/* The voices come first in each line; the second speed and the sentence only after answering. */}
        <p className="definition">
          {check
            ? <AudioPair text={question.sense.definition} accent={accent} label="Ouvir o significado" />
            : canSpeak() && <span className="audio-pair"><button type="button" className="icon" onClick={() => speak(question.sense.definition, accent)} aria-label="Ouvir o significado">🔊</button></span>}
          {question.sense.definition}
        </p>
        <p className="sentence">
          {check && <AudioPair text={fullSentence} accent={accent} label="Ouvir a frase" />}
          {before}
          <span className={`gap ${check ? (check === 'wrong' ? 'gap-wrong' : 'gap-ok') : ''}`}>{check ? question.answer : '____'}</span>
          {after}
        </p>
        {dev && check === null && <p className="dev-note">🛠️ Resposta: {question.answer}</p>}
        {check === null ? (
          <form className="typing" onSubmit={(e) => guard(e, () => void submit())}>
            <input autoFocus={FOCUS_ANSWER} autoCapitalize="off" autoCorrect="off" spellCheck={false} value={typed}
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
              <button className="primary" onClick={() => onAnswer({ question, typed, check })}>{number === total ? (last ?? 'Ver resultado') : 'Continuar'}</button>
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
  const order = blankOrder(passage)
  const [values, setValues] = useState<string[]>(() => passage.blanks.map(() => ''))
  const [active, setActive] = useState(order[0])
  const input = useRef<HTMLInputElement>(null)
  const pick = (b: number) => { setActive(b); input.current?.focus() }
  const nextBlank = values[active].trim() ? nextEmptyBlank(passage, values, active) : undefined
  const [reference, setReference] = useState<string | null>(null)
  const [checks, setChecks] = useState<AnswerCheck[] | null>(null)
  const accent = useLiveQuery(getSettings)?.accent ?? 'US'
  // Each question opens at its top, with no input focused (the keyboard would cover the passage).
  useEffect(() => { window.scrollTo(0, 0) }, [])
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
        <PassageWindow key={checks ? 'answered' : 'asking'}>
          <PassageText passage={passage} values={values} active={checks ? undefined : active} onPick={checks ? undefined : pick}
            results={checks?.map((c) => c !== 'wrong')} translation={checks ? 'full' : undefined} hideVerses={!checks} />
        </PassageWindow>
        {dev && !checks && <p className="dev-note">🛠️ Resposta: {order.map((b) => passage.blanks[b].answer).join(' · ')} · {passage.reference}</p>}
        {!checks ? (
          <form id="passage-answer" className="typing passage-inputs" onSubmit={(e) => {
            if (nextBlank !== undefined) { e.preventDefault(); pick(nextBlank) }
            else guard(e, () => { if (reference) void submit() })
          }}>
            <BlankFields passage={passage} values={values} active={active} onActive={pick} inputRef={input}
              onType={(b, v) => setValues((all) => all.map((x, i) => (i === b ? v : x)))} />
            <span className="block-label">Qual é a referência?</span>
            <div className="choices">
              {question.references!.map((r) => (
                <button type="button" key={r} className={`choice ${reference === r ? 'choice-picked' : ''}`} aria-pressed={reference === r} onClick={() => setReference(r)}>{r}</button>
              ))}
            </div>
            {popup}
          </form>
        ) : (
          <div className="reveal">
            <p className={`verdict ${check === 'wrong' ? 'wrong' : 'ok'}`}>
              {check === 'wrong' ? '✘ Não foi dessa vez.' : '✔ Correto!'}
              {!refRight && ` Referência errada: você escolheu ${reference}.`}
            </p>
            <PassageReference passage={passage} text={passage.text} accent={accent} />
            <div className="sticky-action">
              <button className="primary" onClick={() => onAnswer({ question, typed: order.map((b) => values[b].trim()).join(' · '), check: check! })}>{number === total ? 'Ver resultado' : 'Continuar'}</button>
            </div>
          </div>
        )}
        {!checks && <div className="sticky-action"><button className="primary" type="submit" form="passage-answer" disabled={nextBlank === undefined && !reference}>{nextBlank !== undefined ? 'Próxima lacuna' : 'Responder'}</button></div>}
      </div>
    </section>
  )
}

const ROUND_NAMES = ['Palavras', 'Conversa']

/** One round of a boss from B1 on: its name, a short text on the right and a line below. */
function RoundRow({ n, side, children }: { n: number; side: string; children: ReactNode }) {
  return (
    <div className="round-row">
      <p className="round-row-head"><span>Round {n} · {ROUND_NAMES[n - 1]}</span><span>{side}</span></p>
      <p className="muted">{children}</p>
    </div>
  )
}

/** Between the rounds: a short stop, with no score. */
function RoundBreak({ title, talk, words, onNext }: { title: string; talk: Dialogue; words: number; onNext: () => void }) {
  return (
    <section className="screen">
      <p className="eyebrow">⚔️ {title}</p>
      <h1 ref={openAtTop}>Round 1 concluído</h1>
      <div className="card">
        <p>Metade da prova já foi. O placar dos dois rounds aparece no fim.</p>
        <div className="rounds">
          <RoundRow n={1} side="✔ Feito">{words} perguntas respondidas.</RoundRow>
          <RoundRow n={2} side="Agora">{yourTurns(talk).length} falas suas. {talk.scenePt}</RoundRow>
        </div>
        <p className="muted">Respire e siga quando quiser. Sair daqui ainda conta como tentativa perdida.</p>
        <button className="button primary" onClick={onNext}>Começar o Round 2</button>
      </div>
    </section>
  )
}

/** The score of each round and the final one, with its medal. */
function RoundScores({ rounds, pct, passed }: { rounds: RoundResult[]; pct: number; passed: boolean }) {
  return (
    <>
      <div className="rounds">
        {rounds.map((r, i) => r.total > 0 && <RoundRow key={i} n={i + 1} side={fmtRoundPct(r)}>{r.correct} de {r.total} certas</RoundRow>)}
      </div>
      <p className="round-total"><span>Nota final</span><strong>{passed ? '🏆' : medalFor(pct)} {fmtPct(pct)}</strong></p>
    </>
  )
}

/** "Faltaram 3 pontos", from a score to the one a medal asks for. */
const pointsTo = (from: number, pct: number) => (from - pct <= 1 ? `Faltou ${fmtPoints(from - pct)} ponto` : `Faltaram ${fmtPoints(from - pct)} pontos`)

/** A boss of the B2 also gives a deck of the guessing game. */
function NewDeck() {
  return <p>🕵️ Você ganhou mais um baralho no <Link to="/who-am-i">{GUESS_GAME}</Link>: abra e jogue.</p>
}

function BossResult({ road, before, cities, cityIndex, legEnd, total, rounds, missed, passed, correct, reward, retryNow, onRetry, retake, previousBest, perfectFirst, mistakes, paid, talk, accent }: {
  road: Road
  /** The best medal before this try: a 🥈 or 🥉 already opened the road and the parts. */
  before?: BossMedal
  /** Already paid and passed by a placement test: only the 🏆 and the postcard are new. */
  paid: boolean
  retryNow: boolean; onRetry: () => void; retake: boolean; previousBest?: number; perfectFirst: boolean; mistakes: ExamMistake[]
  cities: City[]; cityIndex: number; legEnd: boolean; total: number; missed: Missed[]; passed: boolean; correct: number; reward?: string
  /** B1 on: the result of each round. */
  rounds?: RoundResult[]
  /** The conversation of the second round, to hear again. */
  talk?: Dialogue; accent: Accent
}) {
  const pct = attemptPct({ correct, total, rounds })
  // The day on the postcard's postmark: the moment the result first shows.
  const [today] = useState(() => new Date())
  const dev = useDevMode()
  const traveler = useShareTraveler()
  const city = cities[cityIndex]
  const next = cities[cityIndex + 1]
  const boss = STORIES[city.phaseId]?.boss
  const portrait = dev ? bossPicture(city.number) : null
  const share = postcardCardOf(city, next?.name, today, traveler)
  const nextPhase = next && phases.find((p) => p.id === next.phaseId)
  if (retake) {
    return (
      <section className="screen">
        <h1 ref={openAtTop}>🔁 Prova refeita</h1>
        <div className="card">
          {rounds ? <><RoundScores rounds={rounds} pct={pct} passed={passed} />{talk && <ReadTalkButton talk={talk} accent={accent} />}</> : <p><strong>{correct}</strong> de {total} acertos ({fmtPct(pct)}).</p>}
          <RecordNote previousBest={previousBest} pct={pct} />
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
  // Below the 🏆, the medal of this try, when it is better than the ones before (never in the middle of a released leg).
  const medal = passed || paid ? null : tryMedal({ correct, total, rounds, passed })
  const won = medal && before !== '🥈' && medal !== before ? medal : null
  // The road needs more words than "próxima parada": a 🥉 holds it, or the trophies of the leg are missing.
  const special = !!before || road.stop.kind === 'half' || (road.stop.kind !== 'end' && (!!road.stop.blockedBy || (road.stop.kind === 'customs' && road.stop.missing.length > 0)))
  const title = passed ? '🏆 Chefão vencido!' : won === '🥈' ? (road.stop.kind === 'half' || (road.stop.kind !== 'end' && road.stop.blockedBy) ? '🥈 Chegou à prata!' : '🥈 A estrada abriu!') : won === '🥉' ? '🥉 Dá para avançar um pouco' : '💥 Não foi dessa vez'
  return (
    <section className="screen">
      <ResultTitle picture={portrait} name={boss?.name} beaten={passed}>{title}</ResultTitle>
      <div className="card">
        {boss && (
          <p className="muted">
            {!portrait && `${boss.icon} `}{passed ? `Você venceu ${boss.name}!` : won ? `${boss.name} deixou você seguir, mas ainda espera a revanche.` : `${boss.name} venceu desta vez. Revise e volte para a revanche.`}
          </p>
        )}
        {rounds ? (
          <>
            <RoundScores rounds={rounds} pct={pct} passed={passed} />
            {talk && <ReadTalkButton talk={talk} accent={accent} />}
            {passed ? <p className="muted">O 🏆 pede {PASS_FROM}%.</p> : <p>{won === '🥉' && <>{pointsTo(SILVER_FROM, pct)} para o 🥈 ({SILVER_FROM}%). </>}<strong>{pointsTo(PASS_FROM, pct)}</strong> para o 🏆, que pede {PASS_FROM}%.</p>}
          </>
        ) : <p><strong>{correct}</strong> de {total} acertos ({fmtPct(pct)}). {won ? <>{won === '🥉' && <>O 🥈 pede {marksFor(SILVER_FROM, total)} ({SILVER_FROM}%). </>}O 🏆 pede {passMark(total)} (70%).</> : <>Precisava de {passMark(total)} (70%).</>}</p>}
        {won && (
          <>
            {won === '🥉' && <p>{BRONZE_RULE}</p>}
            <RoadAhead road={road} route={cities} />
            <p className="muted">O cartão-postal, o ⛽{reward ? ' e a sua recompensa' : ''} {reward ? 'esperam' : 'e a recompensa esperam'} pelo 🏆.</p>
            {!before && <NewParts milestone={city.phaseId} />}
            {!before && CHOICE_MILESTONES.includes(city.phaseId) && <NewDeck />}
          </>
        )}
        <TestPatterns mistakes={mistakes} />
        <SaveNudge />
        {passed ? (
          <>
            <Postcard icon={city.icon} picture={dev ? cityPicture(city.number) : null} number={city.number} name={city.name} landmark={city.landmark} date={today} share={share} />
            {!paid && <p className="magnet"><span className="magnet-icon" aria-hidden="true">⛽</span><span><strong>+{fmt(bossFuelFor(city.phaseId))} ⛽</strong>{perfectFirst && <>, mais <strong>{PERFECT_FIRST_TRY_FUEL} ⛽</strong> por gabaritar na primeira tentativa</>}!</span></p>}
            {reward && <p>🎁 Recompensa liberada: <strong>{reward}</strong>. Aproveite, você merece!</p>}
            {!paid && !before && <NewParts milestone={city.phaseId} />}
            {!before && CHOICE_MILESTONES.includes(city.phaseId) && <NewDeck />}
            <div className="row share-row">
              <ShareButton card={share} label="📤 Compartilhar o postal" />
            </div>
            <Link className="button" to="/mapa" state={{ postcard: city.phaseId } satisfies RoteiroTarget}>📮 Ver nos meus cartões-postais</Link>
            {dev && isEnglish && !isBritish && photoOfCity(city.number) && <NewAlbumPhoto photoId={photoOfCity(city.number)!.id} />}
            {paid ? null : special ? <RoadAhead road={road} route={cities} /> : legEnd ? (
              <>
                <p>🛂 A Aduana do trecho {city.cefr} abriu: vença a prova do trecho todo para seguir viagem.</p>
                <Link className="button" to={`/aduana/${city.cefr}`}>🛂 Ir para a Aduana</Link>
              </>
            ) : next && nextPhase ? (
              <p><MotorhomeIcon /> Próxima parada: <strong>{next.icon} {next.name}</strong>. {nextPhase.arrival}</p>
            ) : next ? (
              <p>🚧 Próxima parada: <strong>{next.icon} {next.name}</strong>. As palavras dessa cidade chegam numa próxima versão do app.</p>
            ) : (
              <p>{COURSE.destinationIcon} Você chegou a {COURSE.destination}! A viagem inteira está completa.</p>
            )}
          </>
        ) : (
          <>
            <p>{retryNow ? rounds ? 'Você ainda tem mais uma tentativa agora, com palavras que ainda não caíram e outra conversa.' : 'Você ainda tem mais uma tentativa agora, com perguntas novas.' : `Foram 2 tentativas seguidas sem o 🏆: o chefão espera 24 horas pela revanche${won || before ? ', e a viagem continua' : ''}.`} O que escapou já voltou para a sua revisão:</p>
            <ul className="missed">
              {missed.map((m) => <li key={m.key}><strong>{m.text}</strong>{m.note && <span className="muted"> · {m.note}</span>}</li>)}
            </ul>
          </>
        )}
        {retryNow && <button className="button primary" onClick={onRetry}>{won === '🥈' || before === '🥈' ? '⚔️ Tentar o 🏆 de novo' : '⚔️ Tentar de novo'}</button>}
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
