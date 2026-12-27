import type { FormRow, FormTable, FormWord } from '../formRows.ts'
import { adjectiveForms, COLLECTIVE, italianPlural, PLURAL_ONLY, theOf, thePlural, withArticle } from './forms.ts'
import { conjugate, isReflexive, PERSONS, withPronoun } from './verbs.ts'

const FORM_LABEL: Record<string, string> = {
  'it:a:fs': 'Feminino', 'it:a:mp': 'Plural', 'it:a:fp': 'Fem. plural', 'it:a:short': 'Antes do substantivo', 'it:a:vowel': 'Antes de vogal',
  'it:a:strong': 'Antes de s + consoante, z', 'it:a:mps': 'Plural, antes do substantivo', 'it:a:mpv': 'Plural, antes de vogal, z',
}

/** The rows of an Italian word: the articles and plural of a noun, the forms of an adjective or a verb. */
export function italianRows({ lemma, pos, gender }: FormWord): FormTable | null {
  if (pos === 'noun') {
    const badge = gender === 'f' ? 'feminino' : 'masculino'
    if (PLURAL_ONLY.has(lemma)) return { title: 'Só no plural', badge, rows: [['Plural', withArticle(lemma, gender)]] }
    // un, uno, una and un' come first: the gender doesn't show in l'amico.
    return {
      title: 'Gênero e plural', badge, irregular: false,
      rows: [['Singular', withArticle(lemma, gender)], ['Com "o, a"', theOf(lemma, gender)], ...(COLLECTIVE.has(lemma.toLowerCase()) ? [] : [[italianPlural(lemma, gender) === lemma ? 'Plural (não muda)' : 'Plural', thePlural(lemma, gender)] as FormRow])],
    }
  }
  if (pos === 'adjective' || pos === 'pronoun') {
    const forms = adjectiveForms(lemma)
    // grande, grandi: the feminine is the same word, so there is nothing to call masculine.
    const changes = forms.some(([slot]) => slot === 'it:a:fs')
    // comunista: only the plural tells the genders apart (comunisti, comuniste).
    const plural = forms.find(([slot]) => slot === 'it:a:mp')?.[1]
    const shown = forms.filter(([slot, form]) => changes || slot !== 'it:a:fp' || form !== plural)
    return pos === 'adjective' && shown.length > 0 ? { title: 'Formas', rows: [[changes ? 'Masculino' : 'Singular', lemma], ...shown.map(([slot, form]): FormRow => [FORM_LABEL[slot], form])] } : null
  }
  const verb = pos === 'verb' ? conjugate(lemma) : null
  if (!verb) return null
  const reflexive = isReflexive(lemma)
  const past = verb.auxiliary === 'essere' ? withPronoun(lemma, `sono ${verb.participio}`, 0) : `ho ${verb.participio}`
  return {
    title: 'Presente', badge: verb.irregular ? 'verbo irregular' : 'verbo regular', irregular: verb.irregular,
    rows: verb.presente.map((form, i): FormRow => [PERSONS[i], withPronoun(lemma, form, i)]),
    more: [
      ['Passado', past], ['Imperfeito', withPronoun(lemma, verb.imperfetto[0], 0)], ['Futuro', withPronoun(lemma, verb.futuro[0], 0)],
      ['Condicional', withPronoun(lemma, verb.condizionale[0], 0)], ['Subjuntivo', `che io ${withPronoun(lemma, verb.congiuntivo[0], 0)}`],
      ['Subjuntivo imperfeito', `che io ${withPronoun(lemma, verb.congiuntivoImperfetto[0], 0)}`],
      ['Particípio', verb.participio], ['Gerúndio', verb.gerundio],
      ...(verb.imperativo.length > 0 && !reflexive ? [['Imperativo (tu)', verb.imperativo[0]] as FormRow, ['Imperativo (Lei)', verb.imperativo[1]] as FormRow] : []),
    ],
  }
}
