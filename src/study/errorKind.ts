import { VERB_FORMS } from '../content/en/verbForms.ts'
import { spanishSlot } from '../content/es/forms.ts'
import { conjugate } from '../content/es/verbs.ts'
import { frenchSlot } from '../content/fr/forms.ts'
import { conjugate as conjugateFrench } from '../content/fr/verbs.ts'
import { italianSlot } from '../content/it/forms.ts'
import { conjugate as conjugateItalian } from '../content/it/verbs.ts'
import { isEnglish, isFrench, isItalian } from '../language.ts'
import { canonical, isMisspelling, levenshtein, sameLetters } from './answer.ts'
import { COURSE_FORMS, isVerbSlot, type CourseSlot } from './courseForms.ts'
import { formSlot } from './examples.ts'
import { wrongArticle } from './frenchAnswer.ts'
import { wrongArticle as wrongItalianArticle } from './italianAnswer.ts'

// Error patterns of the tests: every wrong answer of a boss or mini-boss is saved with a kind
// (3rd person without -s, irregular past…), so the app can say which rule trips the learner most
// and point to the matching Gramática topic.

export type ErrorKind =
  | 'third-person' | 'extra-s' | 'past' | 'irregular-past' | 'participle' | 'ing' | 'plural' | 'singular' | 'base-form'
  | 'spelling' | 'word' | 'choice' | 'synonym'
  | 'conjugation' | 'agreement' | 'accent'

/** One wrong answer of a test, saved with the try. */
export interface ExamMistake {
  senseId: string
  /** The word (or line) the question asked for. */
  expected: string
  typed: string
  kind: ErrorKind
}

export interface ErrorKindInfo {
  icon: string
  label: string
  /** The Gramática topic that trains it; without one, the words go to the Oficina. */
  topic?: string
  /** A mistake of form with no Gramática topic of its own. */
  form?: boolean
  advice: string
}

const KINDS: Record<ErrorKind, ErrorKindInfo> = {
  'third-person': { icon: '🔁', label: '3ª pessoa sem -s', topic: 'present-simple', advice: 'Com he, she, it, o verbo ganha -s: she works.' },
  'extra-s': { icon: '🚫', label: '-s onde não vai', topic: 'present-negative', advice: "Com I, you, we, they e depois de can, will, to, don't/doesn't, o verbo fica sem -s." },
  past: { icon: '⏪', label: 'Passado com -ed', topic: 'past-simple', advice: 'Ação terminada: verbo regular + ed (walked).' },
  'irregular-past': { icon: '🧩', label: 'Passado irregular', topic: 'past-simple', advice: 'Verbo irregular não ganha -ed: go → went, see → saw.' },
  participle: { icon: '✅', label: 'Particípio', topic: 'present-perfect', advice: 'Depois de have/has e na voz passiva: have seen, was built.' },
  ing: { icon: '▶️', label: 'Forma com -ing', topic: 'present-continuous', advice: 'Depois de am/is/are e de like, love, enjoy: is eating.' },
  plural: { icon: '👥', label: 'Plural', topic: 'plural', advice: 'Mais de um: + s, + es, ou a forma irregular (children).' },
  singular: { icon: '👤', label: 'Plural onde era singular', topic: 'plural', advice: 'Com a, an, one, this, each, o substantivo fica no singular.' },
  'base-form': { icon: '🔤', label: 'Forma base do verbo', topic: 'future-will', advice: 'Depois de will, can, to e do/does, o verbo fica na forma base.' },
  // Spanish
  conjugation: { icon: '🧩', label: 'Conjugação', topic: 'presente', advice: 'O verbo certo em outra pessoa ou tempo: yo hablo, tú hablas, él habla.' },
  agreement: { icon: '👥', label: 'Gênero e número', topic: 'gender', advice: 'Combina com o substantivo: mucho calor, mucha sed, muchos días.' },
  accent: { icon: '✏️', label: 'Acento que muda a palavra', form: true, advice: 'O acento separa palavras: tú (você) e tu (seu), está (verbo) e esta.' },
  spelling: { icon: '✏️', label: 'Ortografia', advice: 'A palavra certa, com letras trocadas ou faltando.' },
  word: { icon: '🔄', label: 'Palavra trocada', advice: 'Outra palavra no lugar: vale reforçar o vocabulário.' },
  synonym: { icon: '🪞', label: 'Sinônimo', advice: 'Uma palavra parecida com a do card: vale fixar a que ele pede.' },
  choice: { icon: '💬', label: 'Fala escolhida errada', advice: 'Na conversa, a fala menos natural: vale rever as frases da cidade.' },
}

/** What changes in the French course: its topics have other names, and its own examples. */
const FRENCH_KINDS: Partial<Record<ErrorKind, ErrorKindInfo>> = {
  conjugation: { icon: '🧩', label: 'Conjugação', topic: 'present', advice: 'O verbo certo em outra pessoa ou tempo: je parle, vous parlez, j\'ai parlé.' },
  agreement: { icon: '👥', label: 'Gênero e número', topic: 'adjectives', advice: 'Combina com o substantivo: un petit café, une petite maison, des petits cafés.' },
  accent: { icon: '✏️', label: 'Acento que muda a palavra', form: true, advice: 'O acento separa palavras: où (onde) e ou (ou), parle (fala) e parlé (falado).' },
}

/** The same in the Italian course. */
const ITALIAN_KINDS: Partial<Record<ErrorKind, ErrorKindInfo>> = {
  conjugation: { icon: '🧩', label: 'Conjugação', topic: 'presente', advice: 'O verbo certo em outra pessoa ou tempo: io parlo, tu parli, ho parlato.' },
  agreement: { icon: '👥', label: 'Gênero e número', topic: 'adjectives', advice: 'Combina com o substantivo: un libro nuovo, una casa nuova, due case nuove.' },
  accent: { icon: '✏️', label: 'Acento que muda a palavra', form: true, advice: 'O acento separa palavras: è (é) e e (e), là (lá) e la (a).' },
}

export const ERROR_KINDS: Record<ErrorKind, ErrorKindInfo> = isFrench ? { ...KINDS, ...FRENCH_KINDS } : isItalian ? { ...KINDS, ...ITALIAN_KINDS } : KINDS

/** The Gramática topic of each tense of the Spanish verb (the participle comes after haber: he hablado). */
const TENSE_TOPIC: Record<string, string> = {
  presente: 'presente', preterito: 'preterito', imperfecto: 'imperfecto', futuro: 'futuro', condicional: 'condicional',
  subjuntivo: 'subjuntivo', gerundio: 'gerundio', participio: 'perfecto', imperativo: 'imperativo',
}

const FRENCH_TENSE_TOPIC: Record<string, string> = {
  present: 'present', imparfait: 'imparfait', futur: 'futur', conditionnel: 'conditionnel', subjonctif: 'subjonctif', imperatif: 'imperatif', infinitif: 'futur-proche',
}

function frenchTopicOfMistake(kind: ErrorKind, lemma: string, expected: string): string | undefined {
  const usual = ERROR_KINDS[kind].topic
  const slot = frenchSlot(lemma, expected)
  if (kind === 'conjugation') {
    const verb = conjugateFrench(lemma.toLowerCase())
    // The infinitive was asked for: je vais manger, je veux manger.
    if (!slot) return 'futur-proche'
    if (slot.startsWith('fr:v:participe')) return verb?.auxiliary === 'être' ? 'passe-compose-etre' : 'passe-compose'
    const topic = FRENCH_TENSE_TOPIC[slot.split(':')[2]] ?? usual
    return topic === 'present' && verb?.irregular ? 'present-irregular' : topic
  }
  if (kind === 'agreement') return slot === 'fr:short' ? 'articles' : /:[mf]p$/.test(slot ?? '') ? 'plural' : slot ? 'adjectives' : 'gender'
  return usual
}

const ITALIAN_TENSE_TOPIC: Record<string, string> = {
  presente: 'presente', imperfetto: 'imperfetto', futuro: 'futuro', condizionale: 'condizionale', congiuntivo: 'congiuntivo', congiuntivoImperfetto: 'congiuntivo-imperfetto', imperativo: 'imperativo', gerundio: 'stare-gerundio',
}

function italianTopicOfMistake(kind: ErrorKind, lemma: string, expected: string): string | undefined {
  const usual = ERROR_KINDS[kind].topic
  const slot = italianSlot(lemma, expected)
  if (kind === 'conjugation') {
    const verb = conjugateItalian(lemma.toLowerCase().split(' ')[0])
    if (slot?.startsWith('it:v:participio')) return verb?.auxiliary === 'essere' ? 'passato-prossimo-essere' : 'passato-prossimo'
    const topic = ITALIAN_TENSE_TOPIC[slot?.split(':')[2] ?? ''] ?? usual
    return topic === 'presente' && verb?.irregular ? 'presente-irregolare' : topic
  }
  if (kind === 'agreement') return slot === 'it:short' ? 'articles' : /:[mf]p$/.test(slot ?? '') ? 'plural' : slot ? 'adjectives' : 'gender'
  return usual
}

/**
 * The Gramática topic that trains one mistake. In English the kind says it all; in the other courses the kind
 * is broader (any tense is "Conjugação"), so the form that was asked for picks the topic.
 */
export function topicOfMistake(kind: ErrorKind, lemma?: string, expected?: string): string | undefined {
  const usual = ERROR_KINDS[kind].topic
  if (isEnglish || !lemma || !expected) return usual
  if (isFrench) return frenchTopicOfMistake(kind, lemma, expected)
  if (isItalian) return italianTopicOfMistake(kind, lemma, expected)
  const slot = spanishSlot(lemma, expected)
  if (kind === 'conjugation') {
    // The infinitive was asked for: voy a comer, quiero comer.
    if (!slot) return 'ir-a'
    const topic = TENSE_TOPIC[slot.split(':')[2]] ?? usual
    return topic === 'presente' && conjugate(lemma.toLowerCase().split(' ')[0])?.irregular ? 'presente-irregular' : topic
  }
  if (kind === 'agreement') return slot === 'es:a:short' ? 'apocope' : /:[mf]p$/.test(slot ?? '') ? 'plural' : 'gender'
  return usual
}

/**
 * A form mistake: the right word in the wrong form (-s, -ed, -ing, plural…). The learner knew the
 * word and missed the rule, so in lessons it counts as "Difícil" and it never sends the word to the
 * Oficina; the Oficina suggests a Gramática round for the rule instead (grammarBoost.ts).
 */
export const isFormError = (kind: ErrorKind | undefined): boolean => !!kind && (!!ERROR_KINDS[kind].topic || !!ERROR_KINDS[kind].form)

/**
 * The learner knew the word: a form mistake, or (only in lessons, see synonym.ts) a synonym written
 * on the card. Counts as "Difícil", never as a missed word.
 */
export const knewTheWord = (kind: ErrorKind | undefined): boolean => kind === 'synonym' || isFormError(kind)

function courseErrorKind(lemma: string, typed: string, expected: string): ErrorKind {
  const want = formSlot(lemma, expected)
  const got = typed === lemma ? null : formSlot(lemma, typed)
  if (typed === lemma || got !== null) return isVerbSlot((want ?? got) as CourseSlot | null) ? 'conjugation' : 'agreement'
  if ((isFrench && wrongArticle(typed, expected)) || (isItalian && wrongItalianArticle(typed, expected))) return 'agreement'
  if (sameLetters(typed, expected)) return 'accent'
  return isMisspelling(typed, expected) ? 'spelling' : 'word'
}

/** The kind of a wrong typed answer, compared with the lemma of the card. */
export function errorKind(lemma: string, typedRaw: string, expectedRaw: string, noun = false): ErrorKind {
  const typed = canonical(typedRaw)
  const expected = canonical(expectedRaw)
  const base = lemma.toLowerCase()
  if (COURSE_FORMS) return courseErrorKind(base, typed, expected)
  if (!base.includes(' ')) {
    const want = formSlot(base, expected, noun)
    const got = typed === base ? 'base' : formSlot(base, typed, noun)
    // Only the same word in another form (or made regular: "goed") is a form mistake; another
    // word ("snowboards" for "does", a wrong option) is not.
    const sameWord = got !== null || typed.startsWith(base.slice(0, Math.max(2, base.length - 1)))
    if (sameWord && (got !== null || want !== null)) {
      switch (want) {
        case 'thirdPerson': return 'third-person'
        case 'past': return VERB_FORMS[base]?.irregular ? 'irregular-past' : 'past'
        case 'pastParticiple': return 'participle'
        case 'ing': return 'ing'
        case 'plural': return 'plural'
        case null:
          if (got === 'thirdPerson') return 'extra-s'
          if (got === 'plural') return 'singular'
          return 'base-form'
      }
    }
  }
  return levenshtein(typed, expected) <= 2 ? 'spelling' : 'word'
}

/** A wrong boss answer as it is saved with the try, with its kind of error. */
export const mistakeOf = (a: { question: { sense: { id: string; lemma: string; pos?: string }; answer: string }; typed: string }): ExamMistake =>
  ({ senseId: a.question.sense.id, expected: a.question.answer, typed: a.typed, kind: errorKind(a.question.sense.lemma, a.typed, a.question.answer, a.question.sense.pos === 'noun') })

export interface ErrorPattern {
  kind: ErrorKind
  count: number
  /** Whole percent of all the mistakes. */
  share: number
  /** The answers that were asked, without repeats. */
  words: string[]
}

/** The mistakes grouped by kind, the most common first. */
export function errorPatterns(mistakes: ExamMistake[]): ErrorPattern[] {
  const groups = new Map<ErrorKind, ExamMistake[]>()
  for (const m of mistakes) groups.set(m.kind, [...(groups.get(m.kind) ?? []), m])
  return [...groups.entries()]
    .map(([kind, list]) => ({ kind, count: list.length, share: Math.round((list.length / mistakes.length) * 100), words: [...new Set(list.map((m) => m.expected))] }))
    .sort((a, b) => b.count - a.count)
}
