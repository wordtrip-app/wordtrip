import { useEffect, useRef, useState } from 'react'
import { playCorrect, playWrong } from '../audio/effects.ts'
import type { Dialogue, DialogueTurn } from '../content/types.ts'
import { hintFor, looksLikeSlip } from '../study/answer.ts'
import { checkTurn, filled, hasGap, isTyped, turnOptions, type TurnResult } from '../study/dialogue.ts'
import { canSpeak, speak } from '../study/speech.ts'
import BlankAnswerPopup from './BlankAnswerPopup.tsx'
import Flag from './Flag.tsx'
import { faceTint } from './pictures.ts'
import { useShareTraveler } from './shareArt.ts'
import { useLiveQuery } from 'dexie-react-hooks'
import { db, type Accent } from '../db/db.ts'
import { characterIcon } from '../game/traveler.ts'

// Plays a conversation line by line: the other person's lines are shown (with audio) and the
// traveler answers each of their own lines, choosing or typing. Used by the mini-dialogue card and
// by the B1 bosses (which have no hint and no translation).

export default function DialoguePlayer({ dialogue, typing, helpers, accent, soundEffects, dev = false, partnerFace, onHelp, onFinish }: {
  dialogue: Dialogue
  /** The card is on typing (always true in the boss): blanks are typed, except the open ones. */
  typing: boolean
  /** Study mode: "Dica" and "Traduzir" are offered. The boss has neither. */
  helpers: boolean
  accent: Accent
  soundEffects: boolean
  dev?: boolean
  /** The other person's portrait, in place of the emoji. */
  partnerFace?: Face
  onHelp?: (help: 'hint' | 'translation') => void
  onFinish: (results: TurnResult[]) => void
}) {
  // The traveler's own character speaks for "you" (the one picked in Ajustes).
  const youIcon = characterIcon(useLiveQuery(() => db.profile.get('me'))?.character ?? 'male')
  const traveler = useShareTraveler()
  const [results, setResults] = useState<TurnResult[]>([])
  const [translated, setTranslated] = useState(false)
  const [hinted, setHinted] = useState<number | null>(null)
  const [typed, setTyped] = useState('')
  // A blank "Responder" asks before counting the line as wrong.
  const [askBlank, setAskBlank] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const bottom = useRef<HTMLDivElement>(null)
  // Options shuffled once per conversation.
  const [options] = useState(() => dialogue.turns.map((t) => (t.speaker === 'you' ? turnOptions(t) : [])))

  const answered = new Map(results.map((r) => [r.turn, r]))
  const current = dialogue.turns.findIndex((t, i) => t.speaker === 'you' && !answered.has(i))
  const shownUpTo = current === -1 ? dialogue.turns.length - 1 : current
  const finished = current === -1

  useEffect(() => {
    bottom.current?.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' })
  }, [current])

  function answer(given: string) {
    const turn = dialogue.turns[current]
    const check = checkTurn(turn, given, isTyped(turn, typing))
    const all = [...results, { turn: current, given, check }]
    setResults(all)
    setTyped('')
    if (soundEffects) (check === 'wrong' ? playWrong : playCorrect)()
    if (canSpeak()) window.setTimeout(() => speak(filled(turn), accent), soundEffects ? 450 : 0)
    if (!dialogue.turns.some((t, i) => t.speaker === 'you' && i > current)) onFinish(all)
  }

  const turn: DialogueTurn | undefined = finished ? undefined : dialogue.turns[current]
  const typedNow = turn ? isTyped(turn, typing) : false

  return (
    <div className="dialogue">
      <p className="translation"><Flag country="BR" /> {dialogue.scenePt}</p>
      <div className="bubbles">
        {dialogue.turns.slice(0, shownUpTo + 1).map((t, i) => (
          <Bubble key={i} turn={t} who={t.speaker === 'you' ? { icon: youIcon, face: traveler ? { src: traveler.face } : undefined } : { icon: dialogue.partner.icon, face: partnerFace }} result={answered.get(i)} active={i === current}
            hint={i === hinted && t.answer ? hintFor(t.answer) : undefined} showPt={translated || finished} accent={accent} />
        ))}
      </div>
      <div ref={bottom} />
      {turn && (
        <div className="dialogue-answer">
          {helpers && (
            <div className="tools">
              <button onClick={() => { setTranslated(true); onHelp?.('translation') }} disabled={translated}>Traduzir</button>
              <button onClick={() => { setHinted(current); onHelp?.('hint') }} disabled={!hasGap(turn) || hinted === current}>Dica</button>
            </div>
          )}
          {dev && <p className="dev-note">🛠️ Resposta: {hasGap(turn) ? turn.answer : turn.text}</p>}
          {!hasGap(turn) && <p className="muted">Escolha a fala mais natural:</p>}
          {typedNow ? (
            <form className="typing" onSubmit={(e) => {
              e.preventDefault()
              if (looksLikeSlip(typed, translated || hinted === current)) setAskBlank(true)
              else answer(typed)
            }}>
              <input ref={input} autoFocus autoCapitalize="off" autoCorrect="off" spellCheck={false} value={typed}
                onChange={(e) => setTyped(e.target.value)} placeholder="Digite a palavra que falta" aria-label="Sua resposta" />
              <button className="primary" type="submit">Responder</button>
            </form>
          ) : (
            <div className={hasGap(turn) ? 'choices' : 'choices choices-lines'}>
              {options[current].map((o) => <button key={o} className="choice" onClick={() => answer(o)}>{o}</button>)}
            </div>
          )}
          {askBlank && (
            <BlankAnswerPopup text={helpers ? 'Você não escreveu nada. Se continuar, esta fala conta como errada e a conversa será avaliada como "Errei".' : 'Você não escreveu nada. Se continuar, esta fala conta como errada.'}
              title={helpers ? undefined : 'Fala não respondida'} backLabel={helpers ? undefined : 'Voltar à conversa'} confirmLabel={helpers ? 'Continuar como Errei' : 'Continuar sem responder'}
              onConfirm={() => { setAskBlank(false); answer('') }}
              onBack={() => { setAskBlank(false); input.current?.focus() }} />
          )}
        </div>
      )}
    </div>
  )
}

/** A round picture of who speaks; `grey` for a boss not beaten yet. */
type Face = { src: string; grey?: boolean }

function Bubble({ turn, who, result, active, hint, showPt, accent }: {
  turn: DialogueTurn; who: { icon: string; face?: Face }; result?: TurnResult; active: boolean; hint?: string; showPt: boolean; accent: Accent
}) {
  const mine = turn.speaker === 'you'
  const state = result ? (result.check === 'wrong' ? 'bubble-wrong' : 'bubble-ok') : ''
  const [before, after] = turn.text.split('____')
  let body
  if (!mine || result) body = <span>{mine ? filled(turn) : turn.text}</span>
  else if (hasGap(turn)) body = <span>{before}<span className="gap">{hint ?? '____'}</span>{after}</span>
  else body = <span className="muted">…</span>
  return (
    <div className={`bubble-row ${mine ? 'mine' : ''}`}>
      {who.face
        ? <span className={`bubble-face ${who.face.grey ? 'grey' : ''}`} style={{ backgroundImage: `url(${who.face.src})`, backgroundColor: faceTint(who.face.src) }} aria-hidden="true" />
        : <span className="bubble-who" aria-hidden="true">{who.icon}</span>}
      <div className={`bubble ${mine ? 'bubble-you' : 'bubble-them'} ${state} ${active ? 'bubble-active' : ''}`}>
        {body}
        {result && result.check === 'wrong' && <p className="bubble-note">✘ Você respondeu “{result.given || '…'}”</p>}
        {result && result.check === 'typo' && <p className="bubble-note">✔ Quase! Você escreveu “{result.given}”</p>}
        {result && result.check === 'correct' && hasGap(turn) && result.given !== turn.answer && <p className="bubble-note">✔ Também vale: {turn.answer}</p>}
        {showPt && (mine ? result : true) && <p className="bubble-pt"><Flag country="BR" /> {turn.pt}</p>}
        {(!mine || result) && canSpeak() && (
          <button className="icon bubble-audio" onClick={() => speak(mine ? filled(turn) : turn.text, accent)} aria-label="Ouvir a fala">🔊</button>
        )}
      </div>
    </div>
  )
}
