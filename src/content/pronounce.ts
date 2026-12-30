import type { Accent } from '../db/db.ts'
import { getSensesByLemma } from './index.ts'
import { COURSE_FORMS } from '../study/courseForms.ts'
import { americanSpelling, bothSpellings } from './en/britishSpelling.ts'
import { FORM_IPA, WORD_IPA, type FormKey, type IpaPair } from './en/wordIpa.ts'

// IPA for words shown around a card (verb forms, synonyms, antonyms), in the learner's accent.

const pick = (pair: IpaPair | undefined, accent: Accent) => pair && (accent === 'US' ? pair[0] : pair[1])

/** A word or short phrase: the content's own transcription first, then the generated table. */
export function ipaOf(word: string, accent: Accent): string | undefined {
  const sense = bothSpellings(word).flatMap(getSensesByLemma).find((s) => s.ipaUS)
  if (sense) return accent === 'US' ? sense.ipaUS : sense.ipaUK
  if (COURSE_FORMS) return COURSE_FORMS.ipa(word, accent)
  return pick(WORD_IPA[word] ?? WORD_IPA[americanSpelling(word)], accent)
}

export function formIpa(lemma: string, key: FormKey, accent: Accent): string | undefined {
  return pick((FORM_IPA[lemma] ?? FORM_IPA[americanSpelling(lemma)])?.[key], accent)
}
