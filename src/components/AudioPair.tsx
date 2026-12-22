import type { Accent } from '../db/db.ts'
import { canSpeak, secondIcon, secondLabel, speak } from '../study/speech.ts'

/** 🔊 and the second speed (🐢/🐆), always together; nothing when the browser has no voice. */
export default function AudioPair({ text, accent, label, ipa }: { text: string; accent: Accent; label: string; ipa?: string }) {
  if (!canSpeak()) return null
  return (
    <span className="audio-pair">
      <button type="button" className="icon" onClick={() => speak(text, accent, false, ipa)} aria-label={label}>🔊</button>
      <button type="button" className="icon" onClick={() => speak(text, accent, true, ipa)} aria-label={`${label} ${secondLabel().toLowerCase()}`}>{secondIcon()}</button>
    </span>
  )
}
