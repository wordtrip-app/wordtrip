import { adjectiveForms, COLLECTIVE, PLURAL_ONLY, spanishPlural } from '../content/es/forms.ts'
import { spanishIpa } from '../content/es/ipa.ts'
import { conjugate, isReflexive, PERSONS, withPronoun } from '../content/es/verbs.ts'
import type { Sense } from '../content/types.ts'
import type { Accent } from '../db/db.ts'
import { canSpeak, speak } from '../study/speech.ts'

type Row = [label: string, shown: string]
/** What the table reads from a card. */
type Word = Pick<Sense, 'lemma' | 'pos' | 'gender' | 'ipaUS'>

const FORM_LABEL: Record<string, string> = { 'es:a:fs': 'Feminino', 'es:a:mp': 'Plural', 'es:a:fp': 'Fem. plural', 'es:a:short': 'Antes do nome' }

/** The rows of a Spanish word: the article and plural of a noun, the forms of an adjective or a verb. */
function rowsOf(sense: Word): { title: string; badge?: string; irregular?: boolean; rows: Row[]; more?: Row[] } | null {
  const { lemma, pos } = sense
  if (pos === 'noun') {
    // Feminine nouns that start with a stressed a take "el" in the singular: el agua, las aguas.
    const [one, many] = sense.gender === 'f' ? [/^ˈa/.test(sense.ipaUS) ? 'el' : 'la', 'las'] : ['el', 'los']
    const badge = sense.gender === 'f' ? 'feminino' : 'masculino'
    if (PLURAL_ONLY.has(lemma)) return { title: 'Só no plural', badge, rows: [['Plural', `${many} ${lemma}`]] }
    return { title: 'Gênero e plural', badge, rows: [['Singular', `${one} ${lemma}`], ...(COLLECTIVE.has(lemma) ? [] : [['Plural', `${many} ${spanishPlural(lemma)}`] as Row])] }
  }
  if (pos === 'adjective' && adjectiveForms(lemma).length > 0) return { title: 'Formas', rows: [['Masculino', lemma], ...adjectiveForms(lemma).map(([slot, form]): Row => [FORM_LABEL[slot], form])] }
  const verb = pos === 'verb' ? conjugate(lemma) : null
  if (!verb) return null
  return {
    title: 'Presente', badge: verb.irregular ? 'verbo irregular' : 'verbo regular', irregular: verb.irregular,
    rows: verb.presente.map((form, i): Row => [PERSONS[i], withPronoun(lemma, form, i)]),
    more: [
      ['Passado (yo)', withPronoun(lemma, verb.preterito[0], 0)], ['Passado (él)', withPronoun(lemma, verb.preterito[2], 2)],
      ['Futuro (yo)', withPronoun(lemma, verb.futuro[0], 0)],
      ['Condicional (yo)', withPronoun(lemma, verb.condicional[0], 0)], ['Subjuntivo (yo)', `que ${withPronoun(lemma, verb.subjuntivo[0], 0)}`],
      ['Gerúndio', verb.gerundio], ['Particípio', verb.participio],
      ...(verb.imperativo && !isReflexive(lemma) ? [['Imperativo (tú)', verb.imperativo] as Row] : []),
    ],
  }
}

/** "Mais sobre a palavra" of a Spanish card: its forms with audio and IPA. */
export default function SpanishFormsTable({ sense, accent }: { sense: Word; accent: Accent }) {
  const forms = rowsOf(sense)
  const voice = canSpeak()
  const list = (rows: Row[]) => (
    <dl>
      {rows.map(([label, shown]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {voice ? <button className="verb-form-say" onClick={() => speak(shown.replace(' / ', ', '), accent)} aria-label={`Ouvir ${shown}`}>🔊 {shown}</button> : shown}
            <span className="verb-form-ipa">/{shown.split(' / ').map((f) => spanishIpa(f, accent === 'US' ? 'latin' : 'spain')).join(', ')}/</span>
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
