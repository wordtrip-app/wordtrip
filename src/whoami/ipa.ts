import { ANSWER_IPA } from '../content/en/whoami/ipa.ts'
import { FOREIGN_IPA } from '../content/es/whoami/ipa.ts'
import { spanishIpa } from '../content/es/ipa.ts'
import { isSpanish } from '../language.ts'

/** The IPA of an answer in the learner's accent. Spanish spelling tells it, except in foreign names. */
export function answerIpa(answer: string, accent: 'US' | 'UK'): string | undefined {
  if (!isSpanish) return ANSWER_IPA[answer]?.[accent === 'US' ? 0 : 1]
  return FOREIGN_IPA[answer] ?? spanishIpa(answer, accent === 'US' ? 'latin' : 'spain')
}
