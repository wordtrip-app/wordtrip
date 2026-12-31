import { guessGender } from '../content/es/forms.ts'
import { frenchGender } from '../dictionary/french.ts'
import { italianGender } from '../dictionary/italian.ts'
import { ipaOf } from '../content/pronounce.ts'
import type { GapSentence, PartOfSpeech, VerbForms } from '../content/types.ts'
import { synonymPt } from '../content/wordPt.ts'
import type { Accent, ExplorerWord } from '../db/db.ts'
import type { DictSense } from '../dictionary/dictionary.ts'
import { COURSE_FORMS } from '../study/courseForms.ts'
import { IRREGULAR_VERBS } from '../dictionary/irregular.ts'
import { wordPattern } from '../dictionary/lemmatize.ts'
import { byLanguage, COURSE, isEnglish } from '../language.ts'
import { makeGap, POS_FROM_DICT } from './explorer.ts'

// The "esqueleto do card": the learner builds their own card in the same layout as the study
// card (word, translation, sentences, meaning, more about the word). Pure helpers, no React.

/** At most this many sentences per word (the first one is required). */
export const MAX_SENTENCES = 3

export interface SkeletonSentence {
  text: string
  pt: string
  /** Index of the word the learner tapped to be the blank, when the app couldn't find it. */
  tapped?: number
  /** A blank already set (a saved card, a Rádio verse with an expression): kept while the text stays the same. */
  fixed?: GapSentence
}

/** The sentences with one of them changed; the optional 2nd and 3rd ones only start to exist when written. */
export function withSentence(sentences: SkeletonSentence[], index: number, patch: Partial<SkeletonSentence>): SkeletonSentence[] {
  return Array.from({ length: Math.max(sentences.length, index + 1) }, (_, i) => {
    const sentence = sentences[i] ?? { text: '', pt: '' }
    return i === index ? { ...sentence, ...patch } : sentence
  })
}

/** Everything the skeleton screen holds. */
export interface Skeleton {
  lemma: string
  ipa: string
  translationPt: string
  sentences: SkeletonSentence[]
  definition: string
  meaningPt: string
  pos: PartOfSpeech
  /** Only for English verbs; filled by `guessVerbForms` and editable. The Spanish and French ones come from the app's conjugation. */
  forms?: VerbForms
  /** Only for Spanish and French nouns: suggested by the app, for the learner to check. */
  gender?: 'm' | 'f'
  synonyms: string[]
  synonym: string
  synonymPt: string
  antonym: string
  antonymPt: string
  /** Filled by the learner's AI (🧠 Completar com IA). */
  ai?: boolean
}

/** The words of a sentence, with where each one starts (for tapping the blank). */
export function sentenceWords(sentence: string): { word: string; at: number }[] {
  const re = wordPattern()
  const out: { word: string; at: number }[] = []
  for (let m = re.exec(sentence); m; m = re.exec(sentence)) out.push({ word: m[0], at: m.index })
  return out
}

/** The blank of a sentence: the word the learner tapped, or the word (or a form of it) found by the app. */
export function gapOf(sentence: SkeletonSentence, lemma: string): GapSentence | null {
  const text = sentence.text.trim()
  if (!text || !lemma.trim()) return null
  const pt = sentence.pt.trim() || undefined
  if (sentence.fixed && sentence.tapped === undefined && sentence.fixed.text.replace('____', sentence.fixed.answer) === text) {
    return { text: sentence.fixed.text, answer: sentence.fixed.answer, pt }
  }
  if (sentence.tapped !== undefined) {
    const w = sentenceWords(text)[sentence.tapped]
    if (w) return { text: text.slice(0, w.at) + '____' + text.slice(w.at + w.word.length), answer: w.word, pt }
  }
  const gap = makeGap(text, lemma.trim())
  return gap && { ...gap, pt }
}

const VOWEL = /[aeiou]/
/** Short words ending consonant-vowel-consonant double the last letter (stop → stopped). */
const doubles = (w: string) => w.length <= 4 && /[^aeiou][aeiou][^aeiouwxy]$/.test(w) && (w.match(/[aeiou]+/g) ?? []).length === 1

function thirdPerson(w: string): string {
  if (/(s|sh|ch|x|z|o)$/.test(w)) return `${w}es`
  if (/[^aeiou]y$/.test(w)) return `${w.slice(0, -1)}ies`
  return `${w}s`
}

function regularPast(w: string): string {
  if (w.endsWith('e')) return `${w}d`
  if (/[^aeiou]y$/.test(w)) return `${w.slice(0, -1)}ied`
  if (doubles(w)) return `${w}${w.at(-1)}ed`
  return `${w}ed`
}

function ing(w: string): string {
  if (w.endsWith('ie')) return `${w.slice(0, -2)}ying`
  if (w.endsWith('e') && !w.endsWith('ee') && w.length > 2 && VOWEL.test(w.slice(0, -1))) return `${w.slice(0, -1)}ing`
  if (doubles(w)) return `${w}${w.at(-1)}ing`
  return `${w}ing`
}

/**
 * The forms of a verb, guessed for the skeleton: irregular ones from the app's list (leave → left),
 * the rest (or all, with `regular`) by the spelling rules. Phrasal verbs ("give up") conjugate the first word.
 */
export function guessVerbForms(lemma: string, regular = false): VerbForms {
  const [head, ...rest] = lemma.trim().toLowerCase().split(/\s+/)
  const tail = rest.length ? ` ${rest.join(' ')}` : ''
  const irregular = regular ? undefined : IRREGULAR_VERBS.get(head)
  const past = irregular ? irregular[0] : regularPast(head)
  const participle = irregular ? irregular[1] : past
  return {
    thirdPerson: (head === 'be' ? 'is' : head === 'have' ? 'has' : thirdPerson(head)) + tail,
    past: past + tail,
    pastParticiple: participle + tail,
    ing: ing(head) + tail,
    irregular: !!irregular,
  }
}

const suggestedGender = byLanguage({ en: guessGender, es: guessGender, fr: frenchGender, it: italianGender })

/** What the app fills in once the class of the word is known: an English verb's forms, a noun's gender in the other courses. */
export function withPos(s: Skeleton, pos: PartOfSpeech): Skeleton {
  if (!isEnglish) return { ...s, pos, gender: pos === 'noun' ? (s.gender ?? suggestedGender(s.lemma.trim())) : undefined }
  return { ...s, pos, forms: pos === 'verb' ? (s.forms ?? guessVerbForms(s.lemma)) : s.forms }
}

/** What still blocks saving: the meaning in the course's language and a first sentence with its blank. */
export function skeletonProblems(s: Skeleton): string[] {
  const problems: string[] = []
  if (!s.lemma.trim()) problems.push('Escreva a palavra.')
  if (!s.definition.trim()) problems.push(`Escreva o significado em ${COURSE.name}.`)
  if (!s.sentences[0]?.text.trim()) problems.push('Escreva uma frase com a palavra.')
  s.sentences.forEach((sentence, i) => {
    if (sentence.text.trim() && !gapOf(sentence, s.lemma)) problems.push(`Frase ${i + 1}: toque na palavra que vira a lacuna.`)
  })
  return problems
}

/** The word saved in the Diário from a complete skeleton (call only when `skeletonProblems` is empty). */
export function wordOfSkeleton(s: Skeleton): ExplorerWord {
  const gaps = s.sentences.map((sentence) => gapOf(sentence, s.lemma)).filter((g): g is GapSentence => !!g)
  const relatedPt: Record<string, string> = {}
  const synonym = s.synonym.trim()
  const antonym = s.antonym.trim()
  if (synonym && s.synonymPt.trim()) relatedPt[synonym] = s.synonymPt.trim()
  if (antonym && s.antonymPt.trim()) relatedPt[antonym] = s.antonymPt.trim()
  const synonyms = synonym ? [synonym, ...s.synonyms.filter((w) => w !== synonym)] : s.synonyms
  return {
    lemma: s.lemma.trim(),
    pos: s.pos,
    definition: s.definition.trim(),
    gap: gaps[0],
    moreGaps: gaps.length > 1 ? gaps.slice(1) : undefined,
    translationPt: s.translationPt.trim() || undefined,
    meaningPt: s.meaningPt.trim() || undefined,
    synonyms: synonyms.slice(0, 4),
    ipa: s.ipa.trim().replace(/^\/|\/$/g, '') || undefined,
    forms: s.pos === 'verb' ? s.forms : undefined,
    gender: s.pos === 'noun' ? s.gender : undefined,
    antonym: antonym || undefined,
    relatedPt: Object.keys(relatedPt).length ? relatedPt : undefined,
    ...(s.ai && { ai: true }),
  }
}

/** The skeleton of a word already saved, to edit it. */
export function skeletonOfWord(w: ExplorerWord): Skeleton {
  const sentence = (g: GapSentence): SkeletonSentence => ({ text: g.text.replace('____', g.answer), pt: g.pt ?? '', fixed: g })
  const synonym = w.synonyms[0] ?? ''
  return {
    lemma: w.lemma,
    ipa: w.ipa ?? '',
    translationPt: w.translationPt ?? '',
    sentences: [w.gap, ...(w.moreGaps ?? [])].map(sentence),
    definition: w.definition,
    meaningPt: w.meaningPt ?? '',
    pos: w.pos,
    forms: w.forms ?? (w.pos === 'verb' && isEnglish ? guessVerbForms(w.lemma) : undefined),
    gender: w.gender,
    synonyms: w.synonyms,
    synonym,
    synonymPt: w.relatedPt?.[synonym] ?? '',
    antonym: w.antonym ?? '',
    antonymPt: (w.antonym && w.relatedPt?.[w.antonym]) ?? '',
    ...(w.ai && { ai: true }),
  }
}

/** The skeleton with a dictionary meaning applied: definition, class, synonyms and their Portuguese. */
export function withMeaning(s: Skeleton, meaning: DictSense | undefined): Skeleton {
  if (!meaning) return s
  const pos = POS_FROM_DICT[meaning.pos]
  const synonym = meaning.synonyms[0] ?? ''
  return {
    ...withPos(s, pos),
    definition: meaning.definition,
    synonyms: meaning.synonyms,
    synonym,
    synonymPt: synonym ? (synonymPt(synonym, pos) ?? '') : '',
  }
}

/** A new skeleton for a word: the app's IPA and translation when it knows them, the first meaning of the dictionary. */
export function newSkeleton(lemma: string, sentence: string, meanings: DictSense[], accent: Accent, translation?: string): Skeleton {
  const first = meanings[0]
  // Without a meaning, a Spanish infinitive still says it is a verb.
  const pos: PartOfSpeech = first ? POS_FROM_DICT[first.pos] : COURSE_FORMS?.isVerb(lemma) ? 'verb' : 'noun'
  const base: Skeleton = {
    lemma,
    ipa: !isEnglish ? '' : ipaOf(lemma, accent) ?? '',
    translationPt: translation ?? synonymPt(lemma, pos) ?? '',
    sentences: [{ text: sentence || first?.example || '', pt: '' }],
    definition: '',
    meaningPt: '',
    pos,
    synonyms: [],
    synonym: '',
    synonymPt: '',
    antonym: '',
    antonymPt: '',
  }
  return meanings.length ? withMeaning(base, first) : withPos(base, pos)
}
