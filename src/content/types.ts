// Content model. Content is static and ships with the app (works offline);
// only the learner's progress lives in IndexedDB (see src/db/db.ts).
//
// Hierarchy: Family → Word (lemma) → Sense → Card.
// A card is one way of practicing a sense; cards are created in the database
// the first time a sense is studied.

/** The languages the app teaches, always from Portuguese (see src/language.ts). */
export type LanguageCode = 'en' | 'es' | 'fr' | 'it'

export type Cefr = 'A1' | 'A2' | 'B1' | 'B2'

export type PartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'pronoun'
  | 'preposition'
  | 'conjunction'
  | 'interjection'
  | 'expression'

export const TOPICS = [
  'actions',
  'communication',
  'descriptions',
  'family',
  'feelings',
  'food',
  'greetings',
  'health',
  'home',
  'money',
  'nature',
  'people',
  'places',
  'time',
  'transport',
  'work',
  // Themed packs from the shop (Parada no posto)
  'sports',
  'hobbies',
  'music',
  'animals',
  'clothes',
] as const

export type Topic = (typeof TOPICS)[number]

export type Area = 'general' | 'business' | 'technology' | 'academic'

/** Verb tense (or structure) of an example sentence, shown as a tag on the card. */
export type Tense =
  | 'present simple'
  | 'present continuous'
  | 'past simple'
  | 'past continuous'
  | 'future (will)'
  | 'imperative'
  | 'modal verb'
  // Spanish
  | 'presente'
  | 'pretérito'
  | 'imperfecto'
  | 'pretérito perfecto'
  | 'futuro'
  | 'subjuntivo'
  | 'condicional'
  | 'imperativo'
  | 'infinitivo'
  // French
  | 'présent'
  | 'passé composé'
  | 'imparfait'
  | 'futur'
  | 'impératif'
  | 'infinitif'
  | 'conditionnel'
  | 'subjonctif'
  // Italian (presente, futuro and imperativo are written as in Spanish)
  | 'passato prossimo'
  | 'imperfetto'
  | 'infinito'
  | 'condizionale'
  | 'congiuntivo'

/** A sentence with exactly one blank, written as `____`. */
export interface GapSentence {
  text: string
  /** Tense of the sentence; omitted when it has no verb (e.g. "Happy New Year!"). */
  tense?: Tense
  /** The exact word(s) that fill the blank. */
  answer: string
  /** Portuguese translation of the full sentence (optional). */
  pt?: string
  /** Other words that also fit the blank (typed answers). */
  accepted?: string[]
  /** Hand-written wrong options for multiple choice (everyday phrases). */
  wrong?: string[]
  /** Written by the learner in the 🖌 Funilaria (left out of the dictations, which use only the app's sentences). */
  own?: boolean
}

/** Main forms of a verb, shown after answering. */
export interface VerbForms {
  /** Third person singular: she ____. */
  thirdPerson: string
  past: string
  pastParticiple: string
  ing: string
  irregular: boolean
}

export interface Sense {
  /** Stable id, e.g. `en:charge:v:1`. Never reuse or change an id once shipped. */
  id: string
  /** Word family id, e.g. `en:fam:charge`. */
  familyId: string
  lemma: string
  pos: PartOfSpeech
  /** IPA without slashes, General American. */
  ipaUS: string
  /** IPA without slashes, British (RP). */
  ipaUK: string
  cefr: Cefr
  /** Learner-dictionary definition in the target language. */
  definition: string
  /** The same definition translated into Portuguese. */
  definitionPt: string
  /** Short Portuguese gloss shown after answering. */
  translationPt: string
  examples: GapSentence[]
  /** Spanish and French nouns: masculine or feminine. */
  gender?: 'm' | 'f'
  /** Spanish and French cards: the word in English, the bridge between the courses. */
  english?: string
  /** Only for English verbs (the others: es/verbs.ts and fr/verbs.ts). */
  forms?: VerbForms
  synonyms: string[]
  antonym?: string
  /** The learner's own Portuguese for the synonyms and the antonym (words of the Diário). */
  relatedPt?: Record<string, string>
  topics: Topic[]
  area: Area
  /**
   * 'phrase' = an everyday phrase ("I'm running late"): the whole phrase is what is learned.
   * 'dialogue' = a mini-dialogue: a short scene practiced as one card (see `dialogue`).
   */
  kind?: 'phrase' | 'dialogue' | 'passage'
  /** A short tip (how a phrase is used, a common trap), shown after answering. */
  note?: string
  /** In place of the note: the "💬 Explicação" fold (English and Spanish: in explanations/, by sense id). */
  explanation?: Explanation
  /** Only for mini-dialogues. */
  dialogue?: Dialogue
  /** Only for Bible passages (shop packs Bíblia 1 to 5): the sense is the passage's new word. */
  passage?: Passage
}

/** The "💬 Explicação" of a card, in Portuguese. In every text, `**…**` is shown in bold. */
export interface Explanation {
  /** What the learner needs to know, in one or two sentences. */
  lead: string
  /** One idea per block. */
  blocks: ExplanationBlock[]
}

export interface ExplanationBlock {
  title: string
  text: string
  rows: ExplanationRow[]
}

/**
 * An example with audio. French, Italian and Spanish: `ipa` only when the spelling can't tell it (the "six" of
 * "six amis"). English: `ipa` is American and `ipaUK` British, from en/explanations/ipa.ts.
 */
export type ExplanationRow = [shown: string, pt: string, ipa?: string, ipaUK?: string]

/**
 * A Bible passage card: the text with up to two blanks, in the order they appear. One blank is the
 * card's new word (✨, the sense itself, never used in another Bible pack); the other may be any word.
 * The reference (John 3:16) stands where a word card shows its definition.
 */
export interface Passage {
  /** "John 3:16". */
  reference: string
  /** "João 3:16". */
  referencePt: string
  /** English: World English Bible (public domain), with "the LORD" for "Yahweh". French: Néo-Crampon Libre (CC BY-SA 4.0), with "le Seigneur". */
  text: string
  /** Our Portuguese translation. */
  pt: string
  /** Each blank is the first time its word appears in `text` (word boundary, same case). */
  blanks: PassageBlank[]
  /** How each verse after the first starts, in `text` and in `pt` (passages of several verses). */
  verseStarts?: [text: string[], pt: string[]]
}

export interface PassageBlank {
  answer: string
  /** The card's new word (✨). */
  isNew: boolean
  /** What the word means in the passage, shown above its input: in English and in Portuguese. */
  meaning?: string
  meaningPt?: string
  /** The words of `pt` that translate it (a pattern: `a|b` when there are two forms), left out of the translation until the card is answered. */
  ptWords?: string
}

/**
 * One line of a conversation. The other person's lines are just shown. The traveler's lines are
 * answered in one of two ways:
 * - with a blank (`____` in `text`): choose or type the missing word, like a word card;
 * - without a blank: choose the natural line among `wrong` ones (literal translations, mistakes).
 */
export interface DialogueTurn {
  speaker: 'them' | 'you'
  text: string
  /** Portuguese translation of the line (with the blank filled in). */
  pt: string
  /** Traveler's lines with a blank: the word that fills it. */
  answer?: string
  /** Other words that also fit the blank, so typing accepts every answer that makes sense. */
  accepted?: string[]
  /** Wrong options: words for a blank, whole lines for a line without a blank. Three of them. */
  wrong?: string[]
  /** The blank has several natural answers that typing could not cover: always multiple choice. */
  choiceOnly?: boolean
}

/** A short scene of the city: the mini-dialogue card, or the conversation with the boss (B1 on). */
export interface Dialogue {
  /** The scene, in English ("At the hostel desk, you book your tours."). */
  scene: string
  /** The scene, in Portuguese ("Na recepção do hostel, você reserva os passeios."). */
  scenePt: string
  /** Who the traveler talks to. */
  partner: { name: string; icon: string }
  turns: DialogueTurn[]
}

export interface Phase {
  /** e.g. `en:a1:01`. */
  id: string
  number: number
  cefr: Cefr
  city: string
  region: string
  /** Short arrival text shown when the learner reaches the city. */
  arrival: string
  senses: Sense[]
  /**
   * Everyday phrases, studied with the city's words. In A2 they preview the format of B1 and
   * stay out of the boss and of the city's progress.
   */
  phrases?: Sense[]
  /** The city's mini-dialogues (B1 on), cards studied after the city's phrases. */
  dialogues?: Sense[]
  /** B1 on: the boss's second round is a conversation; each try picks one of these. */
  bossTalks?: Dialogue[]
}

/** Shelves of the shop, each one opening with a leg of the trip. */
export type Shelf = 'basic' | 'daily' | 'special' | 'premium'

/** A themed vocabulary pack sold for ⛽ at the shop, outside the main route. */
/** 🃏 Palavras-coringa: one challenge of the Autoescola trail, the other senses of a do-it-all verb and its phrasal verbs. */
export interface WildcardChallenge {
  /** e.g. `en:wild:get`. Stable: the trail's progress points to it. */
  id: string
  /** The verb, shown as the challenge's title. */
  verb: string
  /** One line, in Portuguese, about what the challenge covers. */
  about: string
  /**
   * Every card of the challenge: the route's (and shop packs') senses of the verb listed in
   * `fromRoute` first, then the verb's own senses and phrasal verbs.
   */
  senses: Sense[]
  /**
   * Senses of the verb that already live on the route or in a shop pack. The trail shows them too
   * (same card, so nobody reviews a meaning twice), with three sentences of its own added to the card.
   */
  fromRoute: { id: string; examples: GapSentence[] }[]
}

/** A pack as written in its content file; `packs` adds the `name` shown outside the shelf. */
export interface PackSource {
  /** e.g. `en:pack:sports`. */
  id: string
  shelf: Shelf
  icon: string
  /** One word and the level, e.g. "Saúde 1". The levels of a theme climb the shelves. */
  theme: string
  /** Bold line on the shelf, e.g. "Corpo e sintomas". */
  title: string
  /** Line under the title, e.g. "Dor, febre e o que você sente". */
  subtitle: string
  /** One line, in Portuguese, about what the pack covers. */
  about: string
  souvenir: { icon: string; name: string }
  boss: { icon: string; name: string; about: string }
  senses: Sense[]
  /**
   * Still being prepared (waiting for its pictures, or for the release of its language): only developer mode sees it on
   * the shelf, and it stays out of the 💎/💯 totals and the content counts. Whoever bought it keeps it.
   */
  devOnly?: boolean
}

export interface Pack extends PackSource {
  /** "Tema · Título" (Saúde 1 · Corpo e sintomas), wherever the pack is named outside the shelf. */
  name: string
}

export interface City {
  phaseId: string
  number: number
  name: string
  region: string
  landmark: string
  /** Emoji that stands for the city on the map until there are illustrations. */
  icon: string
  /** True when this city's content ships in the current version. */
  available: boolean
  /** The leg of the trip (one leg per level). */
  cefr: Cefr
}
