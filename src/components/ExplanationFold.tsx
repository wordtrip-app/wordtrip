import { Fragment, useState } from 'react'
import { quebec } from '../content/fr/ipa.ts'
import type { Sense } from '../content/types.ts'
import type { Accent } from '../db/db.ts'
import { isEnglish, isFrench } from '../language.ts'
import { COURSE_FORMS } from '../study/courseForms.ts'
import AudioPair from './AudioPair.tsx'

const OPEN_KEY = 'wordtrip:explanation-fold'

/** The learner's last choice; closed until they open it once. */
function startsOpen(): boolean {
  try {
    return localStorage.getItem(OPEN_KEY) === '1'
  } catch {
    return false
  }
}

function remember(open: boolean) {
  try {
    localStorage.setItem(OPEN_KEY, open ? '1' : '0')
  } catch {
    // Storage blocked: the fold just starts closed next time.
  }
}

/** `**bold**` pieces of a text of the explanation. */
const Rich = ({ text }: { text: string }) => text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>))

/**
 * "💬 Explicação" of a card, right below Significado: one idea per block, each with examples to hear.
 * Spanish cards, and the English ones still without it, keep their one-line 💬 note.
 */
export default function ExplanationFold({ sense, accent }: { sense: Sense; accent: Accent }) {
  const [open] = useState(startsOpen)
  const { explanation } = sense
  if (!explanation) return null
  return (
    <details className="more-word explanation" open={open} onToggle={(e) => remember(e.currentTarget.open)}>
      <summary>💬 Explicação</summary>
      <p><Rich text={explanation.lead} /></p>
      {explanation.blocks.map((b) => (
        <section key={b.title}>
          <h3>{b.title}</h3>
          <p><Rich text={b.text} /></p>
          <ul>
            {b.rows.map(([shown, pt, ipa, ipaUK]) => {
              const plain = shown.replaceAll('**', '')
              const said = isEnglish ? (accent === 'UK' ? ipaUK : ipa)
                : ipa ? (isFrench && accent === 'UK' ? quebec(ipa) : ipa) : COURSE_FORMS?.ipa(plain, accent)
              return (
                <li key={shown}>
                  <AudioPair text={plain} accent={accent} label={`Ouvir ${plain}`} />
                  <div>
                    <p className="explanation-french"><Rich text={shown} /></p>
                    <p className="explanation-ipa">/{said}/</p>
                    <p className="pt-line">{pt}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </details>
  )
}
