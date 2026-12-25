import type { FormRow, FormTable, FormWord } from '../formRows.ts'
import { elides } from './elision.ts'
import { adjectiveForms, COLLECTIVE, frenchPlural, PLURAL_ONLY, withArticle } from './forms.ts'
import { conjugate, isReflexive, PERSONAL_TENSES, PERSONS, withPronoun } from './verbs.ts'

const FORM_LABEL: Record<string, string> = { 'fr:a:fs': 'Feminino', 'fr:a:mp': 'Plural', 'fr:a:fp': 'Fem. plural', 'fr:a:vowel': 'Antes de vogal' }

/** With the pronoun je in front: j'habite, je m'appelle. */
const withJe = (lemma: string, form: string) => {
  const said = withPronoun(lemma, form, 0)
  return elides(said) ? `j'${said}` : `je ${said}`
}

/** The rows of a French word: the articles and plural of a noun, the forms of an adjective or a verb. */
export function frenchRows({ lemma, pos, gender }: FormWord): FormTable | null {
  if (pos === 'noun') {
    const badge = gender === 'f' ? 'feminino' : 'masculino'
    if (PLURAL_ONLY.has(lemma)) return { title: 'Só no plural', badge, rows: [['Plural', withArticle(lemma, gender)]] }
    // "un" and "une" come first: the gender doesn't show in l'ami.
    const the = elides(lemma) ? `l'${lemma}` : `${gender === 'f' ? 'la' : 'le'} ${lemma}`
    return { title: 'Gênero e plural', badge, rows: [['Singular', withArticle(lemma, gender)], ['Com "o, a"', the], ...(COLLECTIVE.has(lemma) ? [] : [['Plural', `des ${frenchPlural(lemma)}`] as FormRow])] }
  }
  if (pos === 'adjective') {
    const forms = adjectiveForms(lemma)
    return forms.length > 0 ? { title: 'Formas', rows: [['Masculino', lemma], ...forms.map(([slot, form]): FormRow => [FORM_LABEL[slot], form])] } : null
  }
  const verb = pos === 'verb' ? conjugate(lemma) : null
  if (!verb) return null
  // il pleut, il faut: only il exists.
  if (!verb.present[0]) {
    const [present, imparfait, futur, conditionnel, subjonctif] = PERSONAL_TENSES.map((t) => `il ${verb[t][2]}`)
    return {
      title: 'Só com il', badge: 'verbo impessoal', irregular: true, rows: [['Presente', present]],
      more: [['Passado', `il a ${verb.participe}`], ['Imperfeito', imparfait], ['Futuro', futur], ['Condicional', conditionnel], ['Subjuntivo', `qu'${subjonctif}`]],
    }
  }
  const reflexive = isReflexive(lemma)
  const past = verb.auxiliary === 'être' || reflexive ? `je ${reflexive ? 'me ' : ''}suis ${verb.participe}` : `j'ai ${verb.participe}`
  return {
    title: 'Presente', badge: verb.irregular ? 'verbo irregular' : 'verbo regular', irregular: verb.irregular,
    rows: verb.present.map((form, i): FormRow => [PERSONS[i], withPronoun(lemma, form, i)]),
    more: [
      ['Passado', past], ['Imperfeito', withJe(lemma, verb.imparfait[0])], ['Futuro', withJe(lemma, verb.futur[0])],
      ['Condicional', withJe(lemma, verb.conditionnel[0])], ['Subjuntivo', `que ${withJe(lemma, verb.subjonctif[0])}`],
      ['Particípio', verb.participe], ['Forma em -ant', verb.gerondif],
      ...(verb.imperatif.length > 0 && !reflexive ? [['Imperativo (tu)', verb.imperatif[0]] as FormRow] : []),
    ],
  }
}
