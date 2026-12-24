import type { Sense } from '../content/types.ts'
import { adjectiveForms, COMPARISON_TIPS, NOUN_PLURALS, PLURAL_BADGE, PLURAL_TIPS, pluralNote } from '../content/en/wordForms.ts'
import type { IpaPair } from '../content/en/wordIpa.ts'
import type { Accent } from '../db/db.ts'
import { isSpanish } from '../language.ts'
import { canSpeak, speak } from '../study/speech.ts'
import SpanishFormsTable from './SpanishFormsTable.tsx'

type Row = { label: string; shown: string; said: string; ipa?: string }

/** "Mais sobre a palavra": the plural of a noun that breaks the rule, or an adjective's comparison. */
export default function WordFormsTable({ sense, accent }: { sense: Sense; accent: Accent }) {
  if (isSpanish) return <SpanishFormsTable sense={sense} accent={accent} />
  const pick = (pair: IpaPair) => (accent === 'US' ? pair[0] : pair[1])
  const lemmaIpa = accent === 'US' ? sense.ipaUS : sense.ipaUK

  if (sense.pos === 'noun') {
    const plural = NOUN_PLURALS[sense.lemma]
    if (!plural) return null
    const note = pluralNote(sense.lemma, plural.kind)
    const rows: Row[] = plural.plural && plural.ipa
      ? [
          { label: 'Singular', shown: sense.lemma, said: sense.lemma, ipa: lemmaIpa },
          { label: 'Plural', shown: plural.plural, said: plural.plural, ipa: pick(plural.ipa) },
        ]
      : []
    return <FormsBox title="Plural" badge={PLURAL_BADGE[plural.kind]} irregular rows={rows} note={note} tip={PLURAL_TIPS[plural.kind]} accent={accent} />
  }

  if (sense.pos === 'adjective') {
    const forms = adjectiveForms(sense.lemma, sense.ipaUS, sense.ipaUK)
    if (!forms) return null
    const irregular = forms.kind === 'irregular'
    const rows: Row[] = [
      { label: 'Comparativo', shown: `${forms.comparative} than`, said: forms.comparative, ipa: pick(forms.ipa.comparative) },
      { label: 'Superlativo', shown: `the ${forms.superlative}`, said: `the ${forms.superlative}`, ipa: pick(forms.ipa.superlative) },
    ]
    return <FormsBox title="Comparação" badge={irregular ? 'irregular' : 'regular'} irregular={irregular} rows={rows} tip={COMPARISON_TIPS[forms.kind]?.(sense.lemma)} accent={accent} />
  }
  return null
}

function FormsBox({ title, badge, irregular, rows, note, tip, accent }: {
  title: string; badge: string; irregular: boolean; rows: Row[]; note?: string; tip?: string; accent: Accent
}) {
  const voice = canSpeak()
  return (
    <div className="verb-forms">
      <p className="verb-forms-title">{title} <span className={`badge ${irregular ? 'badge-irregular' : ''}`}>{badge}</span></p>
      {rows.length > 0 && (
        <dl>
          {rows.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>
                {voice ? <button className="verb-form-say" onClick={() => speak(r.said, accent, false, r.ipa)} aria-label={`Ouvir ${r.said}`}>🔊 {r.shown}</button> : r.shown}
                {r.ipa && <span className="verb-form-ipa">/{r.ipa}/</span>}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {note && <p className="word-forms-note">{note}</p>}
      {tip && <p className="word-forms-tip">💡 {tip}</p>}
    </div>
  )
}
