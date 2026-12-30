import { FOCUS_ANSWER } from './answerFocus.ts'
import { useBlankGuard } from './useBlankGuard.tsx'
import { scrollToReveal } from './scrollToReveal.ts'
import { useState } from 'react'
import Flag from './Flag.tsx'
import { playCorrect, playWrong } from '../audio/effects.ts'
import type { Accent } from '../db/db.ts'
import { isRight, TOPICS, type GrammarMode, type GrammarQuestion as Question } from '../grammar/exercises.ts'
import { NOTHING, RULE_TOPICS } from '../grammar/rules.ts'
import { byLanguage } from '../language.ts'
import { recordPractice } from '../study/practice.ts'
import { canSpeak, secondIcon, secondLabel, speak } from '../study/speech.ts'

// One grammar question (trail training, mini boss or free practice): choose or type, then the
// answer with the sentence, its translation, the audio and the rule. Each answer is logged with
// its topic, which is how a trail challenge counts the answers trained before its mini boss.

const ALL_TOPICS = [...TOPICS, ...RULE_TOPICS]

export default function GrammarQuestion({ question, mode, accent, soundEffects, onNext }: {
  question: Question
  mode: GrammarMode
  accent: Accent
  soundEffects: boolean
  onNext: (correct: boolean) => void
}) {
  const [typed, setTyped] = useState('')
  const { guard, popup } = useBlankGuard()
  const [result, setResult] = useState<boolean | null>(null)
  const topic = ALL_TOPICS.find((t) => t.id === question.topic)!
  const choosing = mode === 'choice' || question.choiceOnly

  function submit(answer: string) {
    setTyped(answer)
    const ok = isRight(question, answer, choosing ? 'choice' : 'type')
    setResult(ok)
    void recordPractice('grammar', question.topic)
    if (soundEffects) {
      if (ok) playCorrect()
      else playWrong()
    }
    if (canSpeak()) window.setTimeout(() => speak(question.full, accent), soundEffects ? 450 : 0)
  }

  return (
    <div className="card study">
      {question.source
        ? <p className="own-source">{question.source === 'original' ? '📌 Sua frase' : '🔀 Variação de uma frase sua'}</p>
        : <p className="muted">{topic.icon} {topic.label}</p>}
      <p className="sentence">{question.text}</p>
      {question.hint && <p className="muted">{question.hint}</p>}
      {result === null && question.translationFirst && question.translation && <p className="translation"><Flag country="BR" /> {question.translation}</p>}
      {result === null ? (choosing ? (
        <div className="ipa-options">
          {question.options.map((o) => (
            <button key={o} className="choice" onClick={() => submit(o)}>{answerLabel(o)}</button>
          ))}
        </div>
      ) : (
        <form className="typing" onSubmit={(e) => guard(e, () => submit(typed))}>
          <input
            autoFocus={FOCUS_ANSWER}
            autoComplete="off"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            placeholder={question.source ? 'Palavra na forma certa' : 'Verbo na forma certa'}
            aria-label="Sua resposta"
          />
          <button className="primary" type="submit">Responder</button>
          {popup}
        </form>
      )) : (
        <div className="reveal" ref={scrollToReveal}>
          <p className={`verdict ${result ? 'ok' : 'wrong'}`}>
            {result ? '✔ Correto!' : `✘ ${typed.trim() ? `Você respondeu "${answerLabel(typed)}". ` : ''}A resposta era "${answerLabel(question.answer)}"`}
          </p>
          {question.topic === 'pronunciation' && question.answer.includes(' /') && (
            // The target word with its IPA, so the long/short sound is seen as well as heard.
            <p className="big-prompt"><strong>{question.answer.split(' /')[0]}</strong> <span className="ipa">/{question.answer.split(' /')[1]}</span></p>
          )}
          <p className="sentence">{question.cue ? <Highlighted text={question.full} cue={question.cue} /> : question.full}</p>
          {question.translation && <p className="translation"><Flag country="BR" /> {question.translation}</p>}
          {question.origin && <p className="own-origin muted">📌 No seu card: {question.origin.full}{question.origin.pt && <><br /><Flag country="BR" /> {question.origin.pt}</>}</p>}
          {canSpeak() && (
            <div className="audio-row">
              <button onClick={() => speak(question.full, accent)}>🔊 Ouvir</button>
              <button onClick={() => speak(question.full, accent, true)}>{secondIcon()} {secondLabel()}</button>
            </div>
          )}
          {question.compare && canSpeak() && (
            <div className="audio-row">
              {question.compare.map((w) => <button key={w} onClick={() => speak(w, accent, true)}>🔊 {w}</button>)}
            </div>
          )}
          {question.note !== '' && <p className="muted">💡 {question.note ?? topic.rule}</p>}
          <div className="sticky-action"><button className="button primary" onClick={() => onNext(result)}>Continuar</button></div>
        </div>
      )}
    </div>
  )
}

/** "No word at all": an article in English, the a before people in Spanish, an article where French has one. */
const answerLabel = (answer: string) => (answer !== NOTHING ? answer : byLanguage({ en: 'sem artigo', es: 'sem preposição', fr: 'sem artigo', it: 'sem artigo' }))

/** The sentence with the words that asked for the form marked ("Every child should…"). */
function Highlighted({ text, cue }: { text: string; cue: string }) {
  const at = text.search(new RegExp(`\\b${cue.replace("'", "['’]")}(?![\\w'’])`))
  if (at < 0) return text
  return <>{text.slice(0, at)}<mark className="form-cue">{text.slice(at, at + cue.length)}</mark>{text.slice(at + cue.length)}</>
}
