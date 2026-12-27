import { ANSWER_IPA } from '../content/en/whoami/ipa.ts'
import { FOREIGN_IPA } from '../content/es/whoami/ipa.ts'
import { FOREIGN_IPA as FRENCH_FOREIGN_IPA } from '../content/fr/whoami/ipa.ts'
import { FOREIGN_IPA as ITALIAN_FOREIGN_IPA } from '../content/it/whoami/ipa.ts'
import { frenchIpa } from '../content/fr/ipa.ts'
import { italianIpa } from '../content/it/ipa.ts'
import { spanishIpa } from '../content/es/ipa.ts'
import { byLanguage } from '../language.ts'

/** The IPA of an answer in the learner's accent. In the other courses the spelling tells it, except in foreign names. */
export const answerIpa: (answer: string, accent: 'US' | 'UK') => string | undefined = byLanguage({
  en: (answer, accent) => ANSWER_IPA[answer]?.[accent === 'US' ? 0 : 1],
  es: (answer, accent) => FOREIGN_IPA[answer] ?? spanishIpa(answer, accent === 'US' ? 'latin' : 'spain'),
  fr: (answer, accent) => FRENCH_FOREIGN_IPA[answer] ?? frenchIpa(answer, accent === 'US' ? 'france' : 'quebec'),
  it: (answer) => ITALIAN_FOREIGN_IPA[answer] ?? italianIpa(answer),
})
