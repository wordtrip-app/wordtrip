import { FOCUS_ANSWER } from '../components/answerFocus.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useMemo, useRef, useState } from 'react'
import { State } from 'ts-fsrs'
import { Link, useSearchParams } from 'react-router-dom'
import type { Sense } from '../content/types.ts'
import { playCorrect, playWrong } from '../audio/effects.ts'
import { db, getSettings, type Accent, type StudyCard } from '../db/db.ts'
import { checkBest, hintFor, looksLikeSlip, type AnswerCheck } from '../study/answer.ts'
import { grammarTip, letterDiff } from '../study/grammarTip.ts'
import { useActiveTime } from '../study/activeTime.ts'
import ExplanationFold from '../components/ExplanationFold.tsx'
import { PomodoroChip, RestStop } from '../components/Pomodoro.tsx'
import { usePomodoro } from '../study/usePomodoro.ts'
import { markExerciseDone, markSessionDone } from '../study/practice.ts'
import AudioPair from '../components/AudioPair.tsx'
import { InfoIcon } from '../components/Info.tsx'
import MoreText from '../components/MoreText.tsx'
import OtherPronunciation from '../components/OtherPronunciation.tsx'
import RelatedWords from '../components/RelatedWords.tsx'
import WordHero from '../components/WordHero.tsx'
import { errorKind, isFormError, knewTheWord, type ErrorKind } from '../study/errorKind.ts'
import { isCardSynonym } from '../study/synonym.ts'
import BlankAnswerPopup from '../components/BlankAnswerPopup.tsx'
import CheerPopup from '../components/CheerPopup.tsx'
import { applyKnownShortcut, applyReview, applySuperEasy } from '../study/scheduler.ts'
import { AUTO_LABEL, AUTO_SCORE, autoGrade, autoRating, autoReason, type AutoGrade, type AutoGradeInput } from '../study/autoGrade.ts'
import { timeUntil } from '../study/when.ts'
import { BANDS, FORM_ERROR_START, finalScore, toRating } from '../study/scoring.ts'
import { isCourseSlot } from '../study/courseForms.ts'
import { formSlot, nextSeen, pickExample } from '../study/examples.ts'
import { formIpa, ipaOf } from '../content/pronounce.ts'
import { isEnglish, LANGUAGE } from '../language.ts'
import { parseRoundQuery } from '../study/customRound.ts'
import { buildQueue, detourSenses, distractors, packPlan, packWords, rememberLastSeen, type PackBlock, type QueueItem, type SessionKind } from '../study/session.ts'
import { commitAnswer, savePendingAnswer, usePendingAnswer, type PendingAnswer } from '../study/pendingAnswer.ts'
import { getPackOfSense, getWildcardOfSense, packs } from '../content/index.ts'
import { POS_PT } from '../study/partsOfSpeech.ts'
import { canSpeak, speak } from '../study/speech.ts'
import { rightCount, yourTurns, type TurnResult } from '../study/dialogue.ts'
import DialoguePlayer from '../components/DialoguePlayer.tsx'
import TalkAudio from '../components/TalkAudio.tsx'
import PassageWindow, { PassageReference } from '../components/PassageWindow.tsx'
import PassageText, { BlankFields } from '../components/PassageText.tsx'
import { allRight, blankNumbers, blankOptions, blankOrder, checkBlank, nextEmptyBlank, sentenceOf, textWithPauses, worstGrade } from '../study/passage.ts'
import DictationCard from '../components/DictationCard.tsx'
import VoiceRecorder from '../components/VoiceRecorder.tsx'
import { insertDictations } from '../dictation/store.ts'
import { ToneBadge } from '../components/LightBadge.tsx'
import { OneLine } from '../components/OneLine.tsx'
import VerbFormsTable from '../components/VerbFormsTable.tsx'
import WordFormsTable from '../components/WordFormsTable.tsx'
import SaveNudge from '../components/SaveNudge.tsx'
import TappableText from '../components/TappableText.tsx'
import { EXPLORER_PREFIX, sentenceWith } from '../explorer/explorer.ts'
import { ownWordOrigin, wordOrigin } from '../content/origin.ts'
import WordPopup from '../components/WordPopup.tsx'
import MotorhomeIcon from '../components/MotorhomeIcon.tsx'

/** A card scheduled again within this window is repeated at the end of the session. */
const AGAIN_IN_SESSION_MS = 15 * 60 * 1000

/** Why a pack, deck or song has no new words right now (the extra quota opens after the daily session). */
function packEmptyText(block: PackBlock | undefined, limit = 0, what = 'Este pacote'): string {
  const none = `${what} não tem revisões para agora`
  if (block === 'session') return `${none}. As palavras novas da lojinha, das Palavras-coringa, do Rádio e do Porta-luvas são um estudo extra: liberam ${limit} por dia depois que você termina a Sessão do dia.`
  if (block === 'recovery') return `${none}, e as palavras novas estão pausadas no modo recuperação. Coloque as revisões em dia e elas voltam.`
  if (block === 'quota') return `${none}, e você já usou as ${limit} palavras novas do estudo extra de hoje (lojinha, coringas, Rádio e Porta-luvas). Amanhã chegam mais.`
  return `${none}, e todas as palavras dele já foram estudadas.`
}

export default function Study() {
  const [params] = useSearchParams()
  const kind = (params.get('tipo') as SessionKind) ?? 'mixed'
  const detourId = params.get('desvio') ? Number(params.get('desvio')) : undefined
  const phaseId = params.get('cidade') ?? undefined
  const packSlug = params.get('pacote')
  // 🃏 Palavras-coringa challenges study like shop packs (?coringa=get).
  const wildcardVerb = params.get('coringa')
  const packId = packSlug ? `${LANGUAGE}:pack:${packSlug}` : wildcardVerb ? `${LANGUAGE}:wild:${wildcardVerb}` : undefined
  // "Revisões": the filters travel in the URL; the cards are drawn again on every start.
  const roundKey = kind === 'custom' ? params.toString() : ''
  // A shop pack's session goes back to the pack's page.
  const backParam = params.get('voltar')
  const back = detourId !== undefined && backParam?.startsWith('/') ? { to: backParam, label: 'Voltar ao baralho' }
    : packSlug ? { to: `/loja/${packSlug}`, label: 'Voltar ao pacote' }
    : wildcardVerb ? { to: '/coringas', label: 'Voltar à trilha' }
    : kind === 'revisit' && phaseId ? { to: `/revisitar/${phaseId}`, label: 'Voltar à cidade' }
    : kind === 'custom' ? { to: '/revisoes', label: 'Voltar às Revisões' }
    : { to: '/', label: 'Voltar ao início' }
  const [queue, setQueue] = useState<QueueItem[] | null>(null)
  const [index, setIndex] = useState(0)
  const [xp, setXp] = useState(0)
  const [accent, setAccent] = useState<Accent>('US')
  const [soundEffects, setSoundEffects] = useState(true)
  const [beginnerMode, setBeginnerMode] = useState(false)
  // 🧪 Automatic grading (Ajustes): on unless turned off.
  const [auto, setAuto] = useState(true)
  // Why a pack session has no new words (shown when it comes out empty).
  const [packBlock, setPackBlock] = useState<{ block?: PackBlock; limit: number } | null>(null)

  useEffect(() => {
    // From the last cities of A2 on, the daily session also brings a few dictations.
    const round = roundKey ? parseRoundQuery(new URLSearchParams(roundKey)) : undefined
    // The answer of a card left a moment ago is saved first, so the card isn't drawn as unanswered.
    void savePendingAnswer()
      .then(() => buildQueue(kind, new Date(), detourId, phaseId, packId, round))
      .then((q) => (kind === 'mixed' ? insertDictations(q) : q))
      .then(setQueue)
    const senses = packWords(packId)
    if (senses) void packPlan({ senses }, new Date()).then(setPackBlock)
    if (detourId !== undefined) void detourSenses(detourId).then((list) => packPlan({ senses: list }, new Date())).then(setPackBlock)
    void getSettings().then((s) => {
      setAccent(s.accent)
      setSoundEffects(s.soundEffects)
      setBeginnerMode(s.beginnerMode)
      setAuto(s.autoGrade !== false)
    })
  }, [kind, detourId, phaseId, packId, roundKey])

  const shownId = queue?.[index]?.card.id
  useEffect(() => { if (shownId) rememberLastSeen(shownId) }, [shownId])

  const done = queue !== null && index >= queue.length
  // Finishing the daily session (or finding nothing left for today) makes the day count for the streak.
  const dailySession = kind === 'mixed' && !detourId && !phaseId && !packId
  useEffect(() => {
    if (done && dailySession) void markSessionDone()
    // Any session played to the end (reviews, new words, a theme…) is a finished exercise.
    if (done && queue.length > 0) void markExerciseDone()
  }, [done, dailySession, queue])
  // Pomodoro: a break that comes due waits for the current card to be finished.
  const pomodoro = usePomodoro(queue !== null && !done, index)
  const resting = pomodoro.resting
  useActiveTime(queue !== null && !done && !resting)

  if (queue === null) return <section className="screen"><p className="muted">Preparando a sessão…</p></section>

  if (queue.length === 0)
    return (
      <section className="screen">
        <h1>Tudo em dia! 🎉</h1>
        <div className="card">
          <p>{packId || detourId !== undefined ? packEmptyText(packBlock?.block, packBlock?.limit, wildcardVerb ? 'Este desafio' : detourId !== undefined ? 'Este baralho' : 'Este pacote') : 'Não há revisões nem palavras novas para agora. Volte mais tarde.'}</p>
          {(packId || detourId !== undefined) && packBlock?.block === 'session' && <Link className="button" to="/estudar">Fazer a Sessão do dia</Link>}
          {packId && kind === 'pack' && (packBlock?.block === undefined || packBlock.block === 'quota') && <Link className="button" to={`/estudar?tipo=revisit&${wildcardVerb ? `coringa=${wildcardVerb}` : `pacote=${packSlug}`}`}>🏋️ Treinar as palavras</Link>}
          <Link className="button primary" to={back.to}>{back.label}</Link>
        </div>
      </section>
    )

  if (done)
    return (
      <section className="screen">
        <h1>Sessão concluída! <MotorhomeIcon /></h1>
        <CheerPopup />
        <div className="card">
          <p><strong>{queue.length}</strong> cards estudados</p>
          <p><strong>+{xp} km</strong> rodados nesta sessão <MotorhomeIcon /></p>
          <SaveNudge />
          <Link className="button primary" to={back.to}>{back.label}</Link>
        </div>
      </section>
    )

  if (resting && pomodoro.state) {
    return (
      <section className="screen">
        <RestStop state={pomodoro.state} onSkip={pomodoro.skipBreak} />
      </section>
    )
  }

  const item = queue[index]
  return (
    <section className="screen">
      <div className="progress" aria-label={`Card ${index + 1} de ${queue.length}`}>
        <div style={{ width: `${(index / queue.length) * 100}%` }} />
      </div>
      {pomodoro.state?.phase === 'study' && <PomodoroChip state={pomodoro.state} />}
      {item.dictation ? (
        <DictationCard
          key={item.card.id + index}
          item={item.dictation}
          accent={accent}
          soundEffects={soundEffects}
          onDone={(gained) => {
            setXp((x) => x + gained)
            setIndex((i) => i + 1)
          }}
        />
      ) : item.sense.kind === 'passage' ? (
        <PassageCard
          key={item.card.id + index}
          item={item}
          accent={accent}
          beginnerMode={beginnerMode}
          auto={auto}
          soundEffects={soundEffects}
          onDone={(gained, updated) => {
            setXp((x) => x + gained)
            if (updated.fsrs.due.getTime() - Date.now() < AGAIN_IN_SESSION_MS) {
              setQueue((q) => [...(q ?? []), { card: updated, sense: item.sense, isNew: false }])
            }
            setIndex((i) => i + 1)
          }}
        />
      ) : item.sense.kind === 'dialogue' ? (
        <DialogueCard
          key={item.card.id + index}
          item={item}
          accent={accent}
          auto={auto}
          soundEffects={soundEffects}
          onDone={(gained, updated) => {
            setXp((x) => x + gained)
            if (updated.fsrs.due.getTime() - Date.now() < AGAIN_IN_SESSION_MS) {
              setQueue((q) => [...(q ?? []), { card: updated, sense: item.sense, isNew: false }])
            }
            setIndex((i) => i + 1)
          }}
        />
      ) : <CardView
        key={item.card.id + index}
        item={item}
        accent={accent}
        beginnerMode={beginnerMode}
        auto={auto}
        soundEffects={soundEffects}
        onDone={(gained, updated) => {
          setXp((x) => x + gained)
          // Cards due again within a few minutes (learning steps) come back later in this session.
          if (updated.fsrs.due.getTime() - Date.now() < AGAIN_IN_SESSION_MS) {
            setQueue((q) => [...(q ?? []), { card: updated, sense: item.sense, isNew: false }])
          }
          setIndex((i) => i + 1)
        }}
      />}
    </section>
  )
}

function CardView({ item, accent, beginnerMode, auto, soundEffects, onDone }: {
  item: QueueItem
  accent: Accent
  /** Modo iniciante: the definition's translation is open from the start and costs nothing. */
  beginnerMode: boolean
  /** 🧪 Automatic grading: type from memory or open the options; no rating buttons. */
  auto: boolean
  soundEffects: boolean
  onDone: (xp: number, updated: StudyCard) => void
}) {
  const { sense, card } = item
  // A word skipped by a placement test is answered (and graded) as a new one the first time.
  const isNew = item.isNew || !!item.skipped
  // One of the card's sentences, not yet seen in this round (picked once per card on screen).
  const [exampleIndex] = useState(() => pickExample(sense.examples.length, card.seenExamples))
  const example = sense.examples[exampleIndex] ?? sense.examples[0]
  const other: Accent = accent === 'US' ? 'UK' : 'US'
  // The memory hook written in the Oficina, shown after answering.
  const mnemonic = useLiveQuery(() => db.mnemonics.get(sense.id), [sense.id])
  // Where the word comes from, first line of "Mais sobre a palavra". The learner's own Diário
  // words say where they were found.
  const diaryEntry = useLiveQuery(async () => {
    const entry = sense.id.startsWith(EXPLORER_PREFIX)
      ? await db.explorer.get(Number(sense.id.slice(EXPLORER_PREFIX.length)))
      : card.source === 'explorer' ? await db.explorer.filter((e) => e.senseId === sense.id).first() : undefined
    const home = entry?.detourId !== undefined ? await db.detours.get(entry.detourId) : undefined
    return entry && { entry, own: ownWordOrigin(entry.source, home) }
  }, [sense.id, card.source])
  const origin = wordOrigin(sense.id) ?? (sense.id.startsWith(EXPLORER_PREFIX) ? diaryEntry?.own : undefined)
  const [mode, setMode] = useState(card.mode)
  const [knownAttempt, setKnownAttempt] = useState(false)
  const [usedTranslation, setUsedTranslation] = useState(false)
  const [usedHint, setUsedHint] = useState(false)
  // Automatic grading: the options stay hidden until the learner opens them (then they count).
  const [openedOptions, setOpenedOptions] = useState(false)
  // Drawn once, so the Super Fácil interval (21–30 days) doesn't change while the card is on screen.
  const [superEasyRoll] = useState(Math.random)
  const [typed, setTyped] = useState('')
  const [check, setCheck] = useState<AnswerCheck | null>(null)
  // "Responder" pressed with nothing typed: asks before counting it as wrong.
  const [askBlank, setAskBlank] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const [selfScore, setSelfScore] = useState(() => lastSelfScore)
  const [startedAt] = useState(() => Date.now())
  const [answeredAt, setAnsweredAt] = useState<Date | null>(null)
  const [lookup, setLookup] = useState<string | null>(null)
  const [moreOpen] = useState(moreStartsOpen)

  // Shuffled once per card (the component is re-mounted for every card).
  const [options] = useState(() => {
    const capital = example.answer[0] !== example.answer[0].toLowerCase()
    const wrong = distractors(sense, undefined, undefined, example).map((w) => (capital ? w[0].toUpperCase() + w.slice(1) : w))
    return [...wrong, example.answer].sort(() => Math.random() - 0.5)
  })

  const answered = check !== null
  // Everyday phrases show the situation in Portuguese from the start, with no penalty.
  const isPhrase = sense.kind === 'phrase'
  const correct = check === 'correct' || check === 'typo'
  const shortcutConfirmed = knownAttempt && check === 'correct' && !usedTranslation && !usedHint
  // What kind of mistake a wrong answer was; the right word in the wrong form, or a synonym written
  // on the card, counts as "Difícil".
  const kindOf = (answer: string): ErrorKind | undefined => !answer.trim() ? undefined
    : isCardSynonym(sense, answer, example.answer) ? 'synonym' : errorKind(sense.lemma, answer, example.answer, sense.pos === 'noun')
  const kind = check === 'wrong' ? kindOf(typed) : undefined
  const synonym = kind === 'synonym'
  const formError = isFormError(kind)
  // How the card is answered: with automatic grading, typing unless the options were opened.
  const answerMode = auto ? (openedOptions ? 'choice' : 'typing') : mode
  const autoInput = {
    correct, typed: !openedOptions, typo: check === 'typo', usedTranslation, usedHint, formError, synonym, isNew,
    // On a review (already learned) the options are at most Difícil: the goal there is to recall alone.
    isReview: card.fsrs.state === State.Review,
    // With the Portuguese shown from the start, typing the word is a translation, not a recall.
    superEasyAllowed: !beginnerMode && !isPhrase,
  }
  const grade: AutoGrade | null = auto && answered ? autoGrade(autoInput) : null
  const score = grade ? AUTO_SCORE[grade] : finalScore({ selfScore, correct, typo: check === 'typo', usedTranslation, usedHint, knewTheWord: knewTheWord(kind) })
  // The card as it will be saved, recomputed while the slider moves, so the learner sees
  // the new traffic-light color and when the word comes back before pressing "Continuar".
  const updated = useMemo(() => {
    if (!answeredAt) return null
    const reviewed = grade === 'superEasy'
      ? applySuperEasy(card, answeredAt, () => superEasyRoll)
      : grade
        ? applyReview({ ...card, mode: answerMode }, autoRating(grade), score, correct, answeredAt, {
          // Help, options or a synonym on a review: the word comes back in a quarter of its interval (not a form slip).
          shrinkHard: autoInput.isReview && !formError,
        })
        : shortcutConfirmed
          ? applyKnownShortcut(card, answeredAt)
          : applyReview({ ...card, mode }, toRating(score), score, correct, answeredAt, { shrinkHard: autoInput.isReview && synonym })
    return { ...reviewed, seenExamples: nextSeen(sense.examples.length, card.seenExamples, exampleIndex) }
  }, [answeredAt, grade, superEasyRoll, answerMode, shortcutConfirmed, card, mode, score, correct, formError, synonym, autoInput.isReview, sense.examples.length, exampleIndex])

  function submit(answer: string) {
    setTyped(answer)
    // The best match among the answer and the other words that fit the blank.
    // Choosing has no typos: a near-miss option ("vacations") is simply wrong.
    const result: AnswerCheck = answerMode === 'choice' ? (answer === example.answer ? 'correct' : 'wrong') : checkBest(answer, [example.answer, ...(example.accepted ?? [])])
    setCheck(result)
    setAnsweredAt(new Date())
    // A wrong answer is capped at 3 anyway, so start the slider in the "Errei" band; a form
    // mistake (right word, wrong -s/-ed…) or a synonym starts in "Difícil".
    if (result === 'wrong') setSelfScore(knewTheWord(kindOf(answer)) ? FORM_ERROR_START : 2)
    if (soundEffects) {
      // A synonym is neither: no sound.
      if (result !== 'wrong') playCorrect()
      else if (kindOf(answer) !== 'synonym') playWrong()
    }
    // Let the effect finish before the word is read aloud.
    if (canSpeak()) window.setTimeout(() => speak(example.answer, accent, false, answerIpa(sense, example.answer, accent)), soundEffects ? 450 : 0)
  }

  // What "Continuar" saves; leaving the card before that saves the same.
  const answer: PendingAnswer | null = updated && answeredAt ? {
    card: updated,
    review: {
      cardId: card.id,
      senseId: sense.id,
      at: answeredAt,
      mode: answerMode,
      selfScore: grade ? score : shortcutConfirmed ? 10 : selfScore,
      finalScore: shortcutConfirmed ? 10 : score,
      correct,
      typo: check === 'typo',
      usedTranslation,
      usedHint,
      knownShortcut: grade ? grade === 'superEasy' : shortcutConfirmed,
      durationMs: answeredAt.getTime() - startedAt,
      ...(kind ? { errorKind: kind, expected: example.answer, typed: typed.trim() } : {}),
      ...(grade ? { autoGraded: true, openedOptions } : {}),
    },
    isNew: item.isNew,
    skipped: item.skipped,
  } : null
  usePendingAnswer(answer)

  async function next() {
    if (!answer) return
    if (correct && !shortcutConfirmed && !grade) lastSelfScore = selfScore
    onDone(await commitAnswer(answer), answer.card)
  }

  const [before, after] = example.text.split('____')
  const fullSentence = example.text.replace('____', example.answer)

  const definitionAudio = <AudioPair text={sense.definition} accent={accent} label="Ouvir o significado" />
  const definitionPt = sense.definitionPt && <p className="pt-line">{sense.definitionPt}</p>
  const tip = check === 'wrong' && typed.trim() && !synonym ? grammarTip(sense.lemma, typed, example.answer) : null

  const sentence = (
    <p className="sentence">
      <TappableText text={before} onWord={setLookup} />
      <span className={`gap ${answered ? (correct ? 'gap-ok' : synonym ? '' : 'gap-wrong') : ''}`}>
        {answered ? example.answer : usedHint ? hintFor(example.answer) : '____'}
      </span>
      <TappableText text={after ?? ''} onWord={setLookup} />
    </p>
  )

  return (
    <div className={`card study ${answered ? 'study-answered' : ''}`}>
      {lookup && <WordPopup word={lookup} onClose={() => setLookup(null)} context={{ sentence: sentenceWith(lookup, fullSentence, sense.definition), source: `Card de ${sense.lemma}` }} />}
      <OneLine className="study-meta">
        {/* After answering, the light shows the card as it will be saved (same as "Volta em…"). */}
        <ToneBadge fsrs={(updated ?? card).fsrs} />
        <span className="badge">{sense.kind === 'phrase' ? '💬 frase do dia a dia' : POS_PT[sense.pos]}</span>
        {example.tense && <span className="badge">{example.tense}</span>}
        {isNew && <span className="badge badge-new">{item.skipped ? 'pulada' : 'nova'}</span>}
        {card.source === 'explorer' && <span className="badge">{diaryEntry?.own.badge ?? '📓 Diário'}</span>}
        {card.source === 'pack' && <span className="badge">{getWildcardOfSense(card.senseId) && !getPackOfSense(card.senseId) ? '🃏 Coringa' : '🏪 Lojinha'}</span>}
      </OneLine>

      {!answered && (
        <>
          <div className="study-block">
            <p className="definition">{sense.definition && definitionAudio}<TappableText text={sense.definition || sense.translationPt} onWord={setLookup} /></p>
            {(usedTranslation || beginnerMode || isPhrase) && definitionPt}
          </div>
          {sentence}
          <div className="tools">
            {sense.definitionPt && !beginnerMode && !isPhrase && <button onClick={() => setUsedTranslation(true)} disabled={usedTranslation}>Traduzir</button>}
            <button onClick={() => setUsedHint(true)} disabled={usedHint}>Dica</button>
            {auto && !openedOptions && <button onClick={() => setOpenedOptions(true)}>Ver alternativas</button>}
            {!auto && isNew && mode === 'choice' && !knownAttempt && (
              <button onClick={() => { setKnownAttempt(true); setMode('typing') }}>Já sei</button>
            )}
          </div>
          {knownAttempt && <p className="muted">Digite a palavra sem ajuda. Se acertar, ela vai direto para uma revisão bem mais distante.</p>}

          {auto && !openedOptions && (
            <MoreText>
              {item.skipped
                ? 'Palavra pulada no nivelamento, aqui pela primeira vez: se não souber, use as ajudas. Digitou de memória, vale Super Fácil.'
                : isNew
                ? 'Palavra nova: se não souber, use as ajudas. O app avalia sozinho quando ela volta para revisão.'
                : autoInput.isReview
                  ? 'Tente lembrar e digitar. Abrir as alternativas vale no máximo Difícil, e a palavra volta em 1/4 do prazo.'
                  : 'Tente lembrar e digitar. Abrir as alternativas vale no máximo Bom.'}
            </MoreText>
          )}

          {answerMode === 'choice' ? (
            <div className="choices">
              {options.map((o) => (
                <button key={o} className="choice" onClick={() => submit(o)}>{o}</button>
              ))}
            </div>
          ) : (
            <form className="typing" onSubmit={(e) => {
              e.preventDefault()
              if (looksLikeSlip(typed, usedTranslation || usedHint)) setAskBlank(true)
              else submit(typed)
            }}>
              <input
                ref={input}
                autoFocus={FOCUS_ANSWER || knownAttempt}
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                placeholder="Digite a palavra"
                aria-label="Sua resposta"
              />
              <button className="primary" type="submit">Responder</button>
            </form>
          )}
          {askBlank && (
            <BlankAnswerPopup text='Você não escreveu nada. Se continuar, o card será avaliado como "Errei".' confirmLabel="Continuar como Errei"
              onConfirm={() => { setAskBlank(false); submit('') }}
              onBack={() => { setAskBlank(false); input.current?.focus() }} />
          )}
        </>
      )}

      {answered && (
        <>
          <p className={`verdict ${correct ? 'ok' : synonym ? 'almost' : 'wrong'}`}>
            {check === 'correct' && '✔ Correto!'}
            {check === 'typo' && `✔ Quase! Você escreveu "${typed}"`}
            {synonym && `Quase! "${typed.trim()}" é um sinônimo. O card pede "${example.answer}"`}
            {check === 'wrong' && !synonym && (typed.trim() ? `✘ Você respondeu "${typed}". A resposta era "${example.answer}"` : `✘ A resposta era "${example.answer}"`)}
          </p>
          {tip && (
            <div className="grammar-tip" role="note">
              <p><strong>💡 {tip.title}</strong></p>
              <p>Você escreveu <em>{typed.trim()}</em> → <LetterDiff typed={typed} expected={example.answer} /></p>
              {tip.note && <p className="muted">{tip.note}</p>}
            </div>
          )}
          {synonym && <p className="muted">Sua resposta não está errada, só não é a palavra que este card ensina. Conta como Difícil e não vai para a Oficina.</p>}
          {formError && <p className="muted">Você sabia a palavra e errou só a forma: conta como Difícil e não vai para a Oficina.</p>}
          {mnemonic && <p className="mnemonic">⚓ Sua âncora: {mnemonic.text}</p>}

          <WordHero sense={sense} accent={accent} onWord={isPhrase ? undefined : setLookup} inStudy />

          <div className="study-block">
            <span className="block-label">Na frase <AudioPair text={fullSentence} accent={accent} label="Ouvir a frase" /></span>
            {sentence}
            {example.pt && <p className="pt-line">{example.pt}</p>}
          </div>
          <div className="study-block">
            <span className="block-label">Significado {definitionAudio}</span>
            <p className="definition-after"><TappableText text={sense.definition} onWord={setLookup} /></p>
            {definitionPt}
          </div>
          <ExplanationFold sense={sense} accent={accent} />

          <details className="more-word" open={moreOpen} onToggle={(e) => rememberMore((e.target as HTMLDetailsElement).open)}>
            <summary>Mais sobre a palavra</summary>
            {origin && (
              <OneLine className="study-meta word-origin">
                <span className="badge"><strong>{origin.title}</strong>{origin.place && ` · ${origin.place}`}</span>
                {origin.detail && <span className="badge">{origin.detail}</span>}
              </OneLine>
            )}
            {diaryEntry?.entry.custom?.ai && <p className="muted small-note">🧠 feito com IA</p>}
            <OtherPronunciation sense={sense} accent={other} />
            {sense.note && <p className="muted">💬 {sense.note}</p>}
            {check === 'correct' && example.accepted?.length ? <p className="muted">Também valem: {[example.answer, ...example.accepted].filter((a) => a !== typed.trim()).join(', ')}.</p> : null}
            {sense.forms && <VerbFormsTable lemma={sense.lemma} forms={sense.forms} accent={accent} />}
            <WordFormsTable sense={sense} accent={accent} />
            <RelatedWords sense={sense} accent={accent} />
            <details className="more-word">
              <summary>🎙️ Treinar a pronúncia</summary>
              <VoiceRecorder senseId={sense.id} text={sense.lemma} accent={accent} />
            </details>
          </details>

          {grade ? (
            <AutoGradeNote grade={grade} input={autoInput} />
          ) : shortcutConfirmed ? (
            <p className="muted">Confirmado! Essa palavra já está na sua bagagem e só volta daqui a alguns dias.</p>
          ) : (
            <ScoreSlider selfScore={selfScore} onChange={setSelfScore} score={score} />
          )}
          <div className="sticky-action study-foot">
            {updated && answeredAt && <LightChange after={updated} at={answeredAt} />}
            <button className="primary" onClick={next}>Continuar</button>
          </div>
        </>
      )}
    </div>
  )
}

/** The answer with the letters the learner missed highlighted. */
function LetterDiff({ typed, expected }: { typed: string; expected: string }) {
  return (
    <strong className="letter-diff">
      {letterDiff(typed, expected).map((l, i) => (l.missing ? <ins key={i}>{l.ch}</ins> : <span key={i}>{l.ch}</span>))}
    </strong>
  )
}

const MORE_KEY = 'wordtrip:more-word-open'

/** Whether the "Mais" section starts open: the learner's last choice, closed by default. */
function moreStartsOpen(): boolean {
  try {
    return localStorage.getItem(MORE_KEY) === '1'
  } catch {
    return false
  }
}

function rememberMore(open: boolean) {
  try {
    localStorage.setItem(MORE_KEY, open ? '1' : '0')
  } catch {
    // Storage blocked: the section just starts closed next time.
  }
}

/**
 * The slider starts where the learner left it on the last right answer, so a run of easy words
 * needs only "Continuar". Wrong answers still start at 2 and don't change it.
 */
let lastSelfScore = 8

/** Self-rating in four taps; each button sets a score inside its band (penalties still apply). */
const RATING_BUTTONS = [
  { label: 'Errei', value: 2 },
  { label: 'Difícil', value: 5 },
  { label: 'Bom', value: 8 },
  { label: 'Fácil', value: 10 },
] as const

function ScoreSlider({ selfScore, onChange, score }: { selfScore: number; onChange: (n: number) => void; score: number }) {
  const chosen = BANDS.find((b) => selfScore >= b.min && selfScore <= b.max)!
  const final = BANDS.find((b) => score >= b.min && score <= b.max)!
  return (
    <div className="rating" role="group" aria-label="Quão fácil foi?">
      <span className="block-label">Quão fácil foi?</span>
      <div className="rating-buttons">
        {RATING_BUTTONS.map((r) => {
          const band = BANDS.find((b) => r.value >= b.min && r.value <= b.max)!
          return (
            <button key={r.label} aria-pressed={band === chosen} onClick={() => onChange(r.value)}>
              {r.label}
            </button>
          )
        })}
      </div>
      {final !== chosen && <p className="muted rating-note">Com os descontos (erro, dica ou tradução), a nota final fica {score} ({final.label}).</p>}
    </div>
  )
}

/** Automatic grading: the grade the app gave, and why. */
function AutoGradeNote({ grade, input }: { grade: AutoGrade; input: AutoGradeInput }) {
  const reason = autoReason(input)
  return (
    <div className="rating" role="note">
      <p><span className="muted">Nota:</span> <strong>{AUTO_LABEL[grade]}</strong> <span className="muted">· {reason}</span></p>
    </div>
  )
}

/** When the card comes back (its new light shows in the card's top badge). */
function LightChange({ after, at }: { after: StudyCard; at: Date }) {
  return (
    <p className="light-change">
      <span className="muted">Volta {timeUntil(after.fsrs.due, at)}</span>
    </p>
  )
}

/**
 * A mini-dialogue: the whole scene is one card. It starts with choices and moves to typing like
 * the words; it counts as right only when every line is right (typos allowed).
 */
function DialogueCard({ item, accent, auto, soundEffects, onDone }: {
  item: QueueItem
  accent: Accent
  /** 🧪 Automatic grading: typed lines start at Fácil, chosen ones at Bom; no rating buttons. */
  auto: boolean
  soundEffects: boolean
  onDone: (xp: number, updated: StudyCard) => void
}) {
  const { sense, card, isNew } = item
  const dialogue = sense.dialogue!
  const [results, setResults] = useState<TurnResult[] | null>(null)
  const [usedTranslation, setUsedTranslation] = useState(false)
  const [usedHint, setUsedHint] = useState(false)
  const [selfScore, setSelfScore] = useState(() => lastSelfScore)
  const [startedAt] = useState(() => Date.now())
  const [answeredAt, setAnsweredAt] = useState<Date | null>(null)

  const scene = useRef<HTMLDivElement>(null)
  const reveal = useRef<HTMLDivElement>(null)
  // The result comes below a long conversation: bring it (and "Ouvir tudo") into view.
  useEffect(() => {
    if (results) reveal.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' })
  }, [results])

  const total = yourTurns(dialogue).length
  const right = results ? rightCount(results) : 0
  const correct = results !== null && right === total
  const typo = results?.some((r) => r.check === 'typo') ?? false
  const autoInput = { correct, typed: card.mode === 'typing', typo, usedTranslation, usedHint, isNew, superEasyAllowed: false }
  const grade: AutoGrade | null = auto && results ? autoGrade(autoInput) : null
  const score = grade ? AUTO_SCORE[grade] : finalScore({ selfScore, correct, typo, usedTranslation, usedHint })
  const updated = useMemo(
    () => (answeredAt ? applyReview(card, grade ? autoRating(grade) : toRating(score), score, correct, answeredAt) : null),
    [answeredAt, card, grade, score, correct],
  )

  const answer: PendingAnswer | null = updated && answeredAt ? {
    card: updated,
    review: {
      cardId: card.id, senseId: sense.id, at: answeredAt, mode: card.mode, selfScore: grade ? score : selfScore, finalScore: score, correct, typo,
      usedTranslation, usedHint, knownShortcut: false, durationMs: answeredAt.getTime() - startedAt,
      ...(grade ? { autoGraded: true } : {}),
    },
    isNew,
  } : null
  usePendingAnswer(answer)

  async function next() {
    if (!answer) return
    if (correct && !grade) lastSelfScore = selfScore
    onDone(await commitAnswer(answer), answer.card)
  }

  return (
    <div className="card study">
      <OneLine className="study-meta">
        <span className="badge">🎭 mini-diálogo</span>
        {isNew && <span className="badge badge-new">nova</span>}
        {card.mode === 'typing' && <span className="badge">⌨️ digitando</span>}
        <span className="study-meta-light"><ToneBadge fsrs={(updated ?? card).fsrs} /></span>
      </OneLine>
      <p className="definition"><strong>{sense.lemma}</strong> · {dialogue.partner.icon} {dialogue.partner.name}</p>
      <div ref={scene} className="talk-top">
        <DialoguePlayer dialogue={dialogue} typing={card.mode === 'typing'} helpers accent={accent} soundEffects={soundEffects}
          onHelp={(h) => (h === 'hint' ? setUsedHint(true) : setUsedTranslation(true))}
          onFinish={(all) => {
            setResults(all)
            setAnsweredAt(new Date())
            if (rightCount(all) < total) setSelfScore(2)
          }} />
      </div>
      {results && (
        <div className="reveal" ref={reveal}>
          <p className={`verdict ${correct ? 'ok' : 'wrong'}`}>
            {correct ? `✔ Cena completa! ${right} de ${total} falas certas` : `✘ ${right} de ${total} falas certas`}
          </p>
          <p className="muted">{correct ? 'A cena volta de tempos em tempos para você refazer.' : 'Revise as falas marcadas: a cena volta logo para você tentar de novo.'}{card.mode === 'choice' ? ' Depois de alguns acertos, as lacunas passam a ser digitadas.' : ''}</p>
          {grade ? <AutoGradeNote grade={grade} input={autoInput} /> : <ScoreSlider selfScore={selfScore} onChange={setSelfScore} score={score} />}
        </div>
      )}
      {results && (
        <div className="sticky-action dialogue-foot">
          <TalkAudio talk={dialogue} accent={accent} top={scene} />
          {updated && answeredAt && <LightChange after={updated} at={answeredAt} />}
          <button className="primary" onClick={next}>Continuar</button>
        </div>
      )}
    </div>
  )
}

/** Every word that fills a blank in the Bible packs: the pool for the wrong options. */
const BIBLE_WORDS = packs.flatMap((p) => p.senses.flatMap((s) => s.passage?.blanks.map((b) => b.answer) ?? []))

/**
 * A Bible passage (shop packs Bíblia 1 to 5): the reference stands where the definition goes, and
 * the text has up to two numbered blanks, one per input, with the meaning of the missing word above
 * it. Every word of the text opens in the dictionary. Traduzir shows the Portuguese, Dica the
 * first letter of the active blank and Ver alternativas 4 options for the active blank only
 * (then that blank is worth at most Bom). The card's grade is the grade of its worst blank.
 */
function PassageCard({ item, accent, beginnerMode, auto, soundEffects, onDone }: {
  item: QueueItem
  accent: Accent
  beginnerMode: boolean
  auto: boolean
  soundEffects: boolean
  onDone: (xp: number, updated: StudyCard) => void
}) {
  const { sense, card, isNew } = item
  const passage = sense.passage!
  const pack = getPackOfSense(sense.id)
  const count = passage.blanks.length
  const numbers = blankNumbers(passage)
  // Blank indexes in reading order (blank "1" first).
  const order = blankOrder(passage)
  const [values, setValues] = useState<string[]>(() => passage.blanks.map(() => ''))
  const [active, setActive] = useState(order[0])
  const [opened, setOpened] = useState<boolean[]>(() => passage.blanks.map(() => false))
  const [chosen, setChosen] = useState<boolean[]>(() => passage.blanks.map(() => false))
  const [hints, setHints] = useState<boolean[]>(() => passage.blanks.map(() => false))
  const [usedTranslation, setUsedTranslation] = useState(false)
  const [checks, setChecks] = useState<AnswerCheck[] | null>(null)
  const [selfScore, setSelfScore] = useState(() => lastSelfScore)
  const [startedAt] = useState(() => Date.now())
  const [answeredAt, setAnsweredAt] = useState<Date | null>(null)
  const [askBlank, setAskBlank] = useState(false)
  // A word tapped to look it up (not for an exam).
  const [lookup, setLookup] = useState<string | null>(null)
  const input = useRef<HTMLInputElement>(null)
  const [options] = useState(() => passage.blanks.map((b) => blankOptions(b, BIBLE_WORDS)))

  // The card opens at its top, with no input focused: the text comes first, and the phone's keyboard
  // would cover half of the screen.
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const usedHint = hints.some(Boolean)
  const usedOptions = opened.some(Boolean)
  const results = checks?.map((c) => c !== 'wrong')
  const right = results?.filter(Boolean).length ?? 0
  const correct = checks !== null && allRight(checks)
  const typo = checks?.some((c) => c === 'typo') ?? false
  const isReview = card.fsrs.state === State.Review
  const inputOf = (b: number): AutoGradeInput => ({
    correct: checks?.[b] !== 'wrong', typed: !opened[b], typo: checks?.[b] === 'typo', usedTranslation, usedHint: hints[b], isNew, isReview, superEasyAllowed: false,
  })
  const autoInput: AutoGradeInput = { correct, typed: !usedOptions, typo, usedTranslation, usedHint, isNew, isReview, superEasyAllowed: false }
  const grade: AutoGrade | null = auto && checks ? worstGrade(passage.blanks.map((_, b) => autoGrade(inputOf(b)))) : null
  const score = grade ? AUTO_SCORE[grade] : finalScore({ selfScore, correct, typo, usedTranslation, usedHint })
  // Cheap and the same on every render (answeredAt is fixed), so no memo is needed.
  const updated = answeredAt
    ? applyReview({ ...card, mode: usedOptions ? 'choice' : 'typing' }, grade ? autoRating(grade) : toRating(score), score, correct, answeredAt, { shrinkHard: isReview && usedOptions })
    : null

  const setValue = (b: number, v: string, picked: boolean) => {
    setValues((all) => all.map((x, i) => (i === b ? v : x)))
    setChosen((all) => all.map((x, i) => (i === b ? picked : x)))
  }
  // The same input serves every blank, so the focus stays when the blank changes.
  const pick = (b: number) => { setActive(b); input.current?.focus() }
  const nextBlank = values[active].trim() ? nextEmptyBlank(passage, values, active) : undefined

  function submit() {
    const all = passage.blanks.map((b, i) => checkBlank(b, values[i], !chosen[i]))
    setChecks(all)
    setAnsweredAt(new Date())
    if (!allRight(all)) setSelfScore(2)
    if (soundEffects) (allRight(all) ? playCorrect : playWrong)()
  }

  const newBlank = passage.blanks.findIndex((b) => b.isNew)
  const answer: PendingAnswer | null = updated && answeredAt ? {
    card: updated,
    review: {
      cardId: card.id, senseId: sense.id, at: answeredAt, mode: updated.mode, selfScore: grade ? score : selfScore, finalScore: score, correct, typo,
      usedTranslation, usedHint, knownShortcut: false, durationMs: answeredAt.getTime() - startedAt,
      ...(checks?.[newBlank] === 'wrong' ? { expected: passage.blanks[newBlank].answer, typed: values[newBlank].trim() } : {}),
      ...(grade ? { autoGraded: true, openedOptions: usedOptions } : {}),
    },
    isNew,
  } : null
  usePendingAnswer(answer)

  async function next() {
    if (!answer) return
    if (correct && !grade) lastSelfScore = selfScore
    onDone(await commitAnswer(answer), answer.card)
  }

  const missed = order.filter((b) => results && !results[b]).map((b) => numbers[b])
  // The sentence saved in the Diário with a tapped word: the passage's, or the meaning it was tapped in.
  const sentenceOfTap = (word: string) =>
    [sense.definition, ...passage.blanks.map((b) => b.meaning ?? '')].reduce((found, meaning) => sentenceWith(word, found, meaning), sentenceOf(passage.text, word))
  return (
    <div className={`card study ${checks ? 'study-answered' : ''}`}>
      {lookup && <WordPopup word={lookup} onClose={() => setLookup(null)} context={{ sentence: sentenceOfTap(lookup), source: `Card de ${sense.lemma}` }} />}
      <OneLine className="study-meta">
        <ToneBadge fsrs={(updated ?? card).fsrs} />
        {isNew && <span className="badge badge-new">nova</span>}
        {pack && <span className="badge">{pack.icon} {pack.theme}</span>}
      </OneLine>

      {!checks && (
        <>
          <div className="study-block">
            <PassageReference passage={passage} text={textWithPauses(passage)} accent={accent} />
            <PassageWindow>
              <PassageText passage={passage} values={values} active={active} onPick={pick} hints={hints} onWord={setLookup} translation={usedTranslation ? 'open' : undefined} />
            </PassageWindow>
          </div>
          <div className="passage-tools">
            <button onClick={() => setUsedTranslation(true)} disabled={usedTranslation}>Traduzir</button>
            <button onClick={() => setHints((all) => all.map((x, i) => x || i === active))} disabled={hints[active]}>Dica</button>
            <button onClick={() => setOpened((all) => all.map((x, i) => x || i === active))} disabled={opened[active]}>Alternativas</button>
            <InfoIcon label="Como responder">
              {count > 1
                ? 'Complete as lacunas na ordem que quiser: toque nos botões 1 e 2 ou na lacuna do texto para trocar. Dica e Alternativas valem só para a lacuna em amarelo, e com alternativas ela vale no máximo Bom. A nota é a da lacuna pior. Puxe a alça embaixo do texto para mudar a altura da janela.'
                : 'Complete a lacuna. Com alternativas, ela vale no máximo Bom. Puxe a alça embaixo do texto para mudar a altura da janela.'}
            </InfoIcon>
          </div>
          <form id="passage-answer" className="typing passage-inputs" onSubmit={(e) => {
            e.preventDefault()
            if (nextBlank !== undefined) pick(nextBlank)
            else if (values.some((v) => !v.trim()) && !usedHint && !usedTranslation && !usedOptions) setAskBlank(true)
            else submit()
          }}>
            <BlankFields passage={passage} values={values} active={active} onActive={pick} onType={(b, v) => setValue(b, v, false)}
              inputRef={input} showPt={usedTranslation || beginnerMode} onWord={setLookup}>
              {opened[active] && (
                <div className="choices">
                  {options[active].map((o) => (
                    <button key={o} type="button" className={`choice ${values[active] === o && chosen[active] ? 'choice-picked' : ''}`} onClick={() => {
                      setValue(active, o, true)
                      // Moves on to the next blank still empty, if any.
                      const next = nextEmptyBlank(passage, values, active)
                      if (next !== undefined) setActive(next)
                    }}>{o}</button>
                  ))}
                </div>
              )}
            </BlankFields>
          </form>
          {askBlank && (
            <BlankAnswerPopup text='Falta preencher uma lacuna. Se continuar, ela conta como errada e o card fica "Errei".' confirmLabel="Continuar como Errei"
              onConfirm={() => { setAskBlank(false); submit() }}
              onBack={() => { setAskBlank(false); pick(order.find((b) => !values[b].trim()) ?? order[0]) }} />
          )}
          <div className="sticky-action"><button className="primary" type="submit" form="passage-answer">{nextBlank !== undefined ? 'Próxima lacuna' : 'Responder'}</button></div>
        </>
      )}

      {checks && (
        <>
          <p className={`verdict ${correct ? 'ok' : 'wrong'}`}>
            {correct ? `✔ Correto! ${right} de ${count}` : `✘ ${right} de ${count}: ${missed.length > 1 ? `faltaram as lacunas ${missed.join(' e ')}` : `faltou a lacuna ${missed[0]}`}`}
          </p>
          <span className="block-label">✨ palavra nova</span>
          <WordHero sense={sense} accent={accent} onWord={setLookup} inStudy />
          <div className="study-block">
            <PassageReference passage={passage} text={passage.text} accent={accent} />
            <PassageWindow>
              <PassageText passage={passage} values={values} results={results} onWord={setLookup} translation="full" />
            </PassageWindow>
          </div>
          <div className="study-block">
            <span className="block-label">Significado <AudioPair text={sense.definition} accent={accent} label="Ouvir o significado" /></span>
            <p className="definition-after"><TappableText text={sense.definition} onWord={setLookup} /></p>
            <p className="pt-line">{sense.definitionPt}</p>
          </div>
          <ExplanationFold sense={sense} accent={accent} />
          {(sense.forms || sense.pos === 'noun' || sense.pos === 'adjective') && (
            <details className="more-word">
              <summary>Mais sobre a palavra</summary>
              {sense.forms && <VerbFormsTable lemma={sense.lemma} forms={sense.forms} accent={accent} />}
              <WordFormsTable sense={sense} accent={accent} />
            </details>
          )}
          {grade ? <AutoGradeNote grade={grade} input={autoInput} /> : <ScoreSlider selfScore={selfScore} onChange={setSelfScore} score={score} />}
          <div className="sticky-action study-foot">
            {updated && answeredAt && <LightChange after={updated} at={answeredAt} />}
            <button className="primary" onClick={next}>Continuar</button>
          </div>
        </>
      )}
    </div>
  )
}

/** The IPA of the answer as written in the sentence (read → /red/ in the past), for the voice. */
function answerIpa(sense: Sense, answer: string, accent: Accent): string | undefined {
  if (answer.toLowerCase() === sense.lemma.toLowerCase()) return accent === 'US' ? sense.ipaUS : sense.ipaUK
  if (!isEnglish) return ipaOf(answer, accent)
  const slot = formSlot(sense.lemma, answer)
  return slot && slot !== 'plural' && !isCourseSlot(slot) ? formIpa(sense.lemma, slot, accent) : undefined
}
