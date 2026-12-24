import type { Accent } from '../db/db.ts'
import { canSpeak, secondIcon, secondLabel, speak } from '../study/speech.ts'

type Props = { label: string } & (
  | { text: string; accent: Accent; ipa?: string }
  /** For what isn't one text in one of the course's accents: a number read in two ways, an English word. */
  | { say: (slow: boolean) => void }
)

/** 🔊 and the second speed (🐢/🐆), always together; nothing when the browser has no voice. */
export default function AudioPair({ label, ...what }: Props) {
  if (!canSpeak()) return null
  const say = 'say' in what ? what.say : (slow: boolean) => speak(what.text, what.accent, slow, what.ipa)
  return (
    <span className="audio-pair">
      <button type="button" className="icon" onClick={() => say(false)} aria-label={label}>🔊</button>
      <button type="button" className="icon" onClick={() => say(true)} aria-label={`${label} ${secondLabel().toLowerCase()}`}>{secondIcon()}</button>
    </span>
  )
}
