import { useEffect, useSyncExternalStore, type RefObject } from 'react'
import type { Dialogue } from '../content/types.ts'
import type { Accent } from '../db/db.ts'
import { filled } from '../study/dialogue.ts'
import { canSpeak, pauseTalk, playTalk, resumeTalk, stopTalk, subscribeTalk, talkState } from '../study/speech.ts'

/**
 * Reads the whole conversation aloud, with the right answers in the blanks: play/pause and stop,
 * side by side. Playing brings the start of the conversation (`top`) to the top of the screen, and
 * leaving the page stops the sound.
 */
export default function TalkAudio({ talk, accent, top }: { talk: Dialogue; accent: Accent; top?: RefObject<HTMLElement | null> }) {
  const state = useSyncExternalStore(subscribeTalk, talkState)
  useEffect(() => stopTalk, [])
  if (!canSpeak()) return null

  function toggle() {
    if (state === 'playing') return pauseTalk()
    if (state === 'paused') return resumeTalk()
    playTalk(talk.turns.map(filled), accent)
    top?.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
  }

  return (
    <div className="talk-audio">
      <button type="button" className="button" onClick={toggle}>{state === 'playing' ? '⏸️ Pausar' : state === 'paused' ? '▶️ Retomar' : '▶️ Ouvir tudo'}</button>
      <button type="button" className="button" onClick={stopTalk} disabled={state === 'stopped'}>⏹️ Parar</button>
    </div>
  )
}
