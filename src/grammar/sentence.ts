// The shape of a hand-written grammar sentence, and the helpers that build each kind. Shared by
// the rules of the English course (rules.ts) and of the Spanish one (es/rules.ts).

/** Shown instead of a word when the right answer is "no word at all". */
export const NOTHING = '(nada)'

export interface RuleSentence {
  /** Sentence with one blank (____), or a whole sentence when the question is about one word in it. */
  text: string
  answer: string
  pt: string
  /** This sentence's own choices (pronunciation and false friends). */
  options?: string[]
  /** Shown above the choices, e.g. "O que quer dizer actually aqui?". */
  hint?: string
  /** Shown after answering: why, and what the trap means. */
  note?: string
}

export const s = (text: string, answer: string, pt: string, note?: string): RuleSentence => (note ? { text, answer, pt, note } : { text, answer, pt })

/** "Quero ir à praia." → which one do you mean: beach /biːtʃ/ or bitch /bɪtʃ/? */
export const pair = (text: string, pt: string, right: string, wrong: string, note: string): RuleSentence =>
  ({ text, answer: right, pt, options: [right, wrong], hint: `Você quer dizer: ${pt}`, note })

/** "Actually, I'm from Santos." → what does actually mean here? */
export const friend = (text: string, word: string, pt: string, right: string, trap: string, note: string): RuleSentence =>
  ({ text, answer: right, pt, options: [right, trap], hint: `O que quer dizer "${word}" nesta frase?`, note })

/** A request or reply: the polite way and the one that sounds rude, with why. */
export const polite = (text: string, right: string, rude: string, pt: string, note: string): RuleSentence =>
  ({ text, answer: right, pt, options: [right, rude], hint: 'Qual soa educado?', note })

/** Singular or plural: the right form and the other one. */
export const number = (text: string, right: string, wrong: string, pt: string, note?: string): RuleSentence =>
  ({ text, answer: right, pt, options: [right, wrong], note })

/** A linking-word sentence with its own three choices (the right one and two that don't fit). */
export const link = (text: string, answer: string, wrong: [string, string], pt: string, note?: string): RuleSentence =>
  ({ text, answer, pt, options: [answer, ...wrong], note })

/** A sentence with its own choices: the right one and others that don't fit the grammar. */
export const choose = (text: string, answer: string, wrong: string[], pt: string, note?: string): RuleSentence =>
  ({ text, answer, pt, options: [answer, ...wrong], note })
