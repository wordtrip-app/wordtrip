import { spanishRows } from '../content/es/formRows.ts'
import type { FormRow, FormWord } from '../content/formRows.ts'
import { frenchRows } from '../content/fr/formRows.ts'
import { italianRows } from '../content/it/formRows.ts'
import type { Accent } from '../db/db.ts'
import { byLanguage } from '../language.ts'
import { COURSE_FORMS } from '../study/courseForms.ts'
import { canSpeak, speak } from '../study/speech.ts'

const rowsOf = byLanguage({ en: spanishRows, es: spanishRows, fr: frenchRows, it: italianRows })

/** "Mais sobre a palavra" of a card of any course but English: its forms with audio and IPA. */
export default function CourseFormsTable({ sense, accent }: { sense: FormWord; accent: Accent }) {
  const forms = rowsOf(sense)
  const voice = canSpeak()
  const list = (rows: FormRow[]) => (
    <dl>
      {rows.map(([label, shown]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {voice ? <button className="verb-form-say" onClick={() => speak(shown.replace(' / ', ', '), accent)} aria-label={`Ouvir ${shown}`}>🔊 {shown}</button> : shown}
            <span className="verb-form-ipa">/{shown.split(' / ').map((f) => COURSE_FORMS?.ipa(f, accent, sense.pos === 'verb')).join(', ')}/</span>
          </dd>
        </div>
      ))}
    </dl>
  )
  if (!forms) return null
  return (
    <div className="verb-forms">
      <p className="verb-forms-title">{forms.title} {forms.badge && <span className={`badge ${forms.irregular ? 'badge-irregular' : ''}`}>{forms.badge}</span>}</p>
      {list(forms.rows)}
      {forms.more && (
        <details className="more-word">
          <summary>Outros tempos</summary>
          {list(forms.more)}
        </details>
      )}
    </div>
  )
}
