import type { FormRow, FormTable, FormWord } from '../formRows.ts'
import { adjectiveForms, COLLECTIVE, PLURAL_ONLY, spanishPlural } from './forms.ts'
import { conjugate, isReflexive, PERSONS, withPronoun } from './verbs.ts'

const FORM_LABEL: Record<string, string> = { 'es:a:fs': 'Feminino', 'es:a:mp': 'Plural', 'es:a:fp': 'Fem. plural', 'es:a:short': 'Antes do nome' }

/** The rows of a Spanish word: the article and plural of a noun, the forms of an adjective or a verb. */
export function spanishRows(sense: FormWord): FormTable | null {
  const { lemma, pos } = sense
  if (pos === 'noun') {
    // Feminine nouns that start with a stressed a take "el" in the singular: el agua, las aguas.
    const [one, many] = sense.gender === 'f' ? [/^ˈa/.test(sense.ipaUS) ? 'el' : 'la', 'las'] : ['el', 'los']
    const badge = sense.gender === 'f' ? 'feminino' : 'masculino'
    if (PLURAL_ONLY.has(lemma)) return { title: 'Só no plural', badge, rows: [['Plural', `${many} ${lemma}`]] }
    return { title: 'Gênero e plural', badge, rows: [['Singular', `${one} ${lemma}`], ...(COLLECTIVE.has(lemma) ? [] : [['Plural', `${many} ${spanishPlural(lemma)}`] as FormRow])] }
  }
  if (pos === 'adjective' && adjectiveForms(lemma).length > 0) return { title: 'Formas', rows: [['Masculino', lemma], ...adjectiveForms(lemma).map(([slot, form]): FormRow => [FORM_LABEL[slot], form])] }
  const verb = pos === 'verb' ? conjugate(lemma) : null
  if (!verb) return null
  return {
    title: 'Presente', badge: verb.irregular ? 'verbo irregular' : 'verbo regular', irregular: verb.irregular,
    rows: verb.presente.map((form, i): FormRow => [PERSONS[i], withPronoun(lemma, form, i)]),
    more: [
      ['Passado (yo)', withPronoun(lemma, verb.preterito[0], 0)], ['Passado (él)', withPronoun(lemma, verb.preterito[2], 2)],
      ['Futuro (yo)', withPronoun(lemma, verb.futuro[0], 0)],
      ['Condicional (yo)', withPronoun(lemma, verb.condicional[0], 0)], ['Subjuntivo (yo)', `que ${withPronoun(lemma, verb.subjuntivo[0], 0)}`],
      ['Gerúndio', verb.gerundio], ['Particípio', verb.participio],
      ...(verb.imperativo && !isReflexive(lemma) ? [['Imperativo (tú)', verb.imperativo] as FormRow] : []),
    ],
  }
}
