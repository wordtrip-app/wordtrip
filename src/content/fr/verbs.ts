// French verbs: the regular rules, and for each irregular verb only what breaks them.
// Persons, in order: je, tu, il/elle/on, nous, vous, ils/elles.

export const PERSONS = ['je', 'tu', 'il, elle, on', 'nous', 'vous', 'ils, elles'] as const

export type PersonalTense = 'present' | 'imparfait' | 'futur' | 'conditionnel' | 'subjonctif'
export const PERSONAL_TENSES: PersonalTense[] = ['present', 'imparfait', 'futur', 'conditionnel', 'subjonctif']

export interface Conjugation extends Record<PersonalTense, string[]> {
  /** Orders for tu, nous and vous; empty when the verb has none (pouvoir). */
  imperatif: string[]
  /** "parlant". */
  gerondif: string
  /** "parlé", the masculine singular; it also takes -e, -s and -es (allée, venus). */
  participe: string
  /** The verb that helps in the past: j'ai parlé, je suis allé. */
  auxiliary: 'avoir' | 'être'
  irregular: boolean
}

interface VerbSpec {
  present?: string[]
  /** Stem of je, tu, il and ils when their ending is silent: appeler → appell- (j'appelle), acheter → achèt-. */
  mute?: string
  /** Irregular stem of the future and the conditional: ser-, aur-, viendr-. */
  futurStem?: string
  participe?: string
  imparfaitStem?: string
  gerondif?: string
  /** Present subjunctive, only when it doesn't come from the present (see subjunctive below). */
  subjonctif?: string[]
  imperatif?: string[]
  /** Its past uses être: je suis allé. */
  etre?: true
}

/** venir, devenir, revenir, tenir… */
const likeVenir = (prefix: string, etre?: true): VerbSpec => ({
  present: ['iens', 'iens', 'ient', 'enons', 'enez', 'iennent'].map((e) => prefix + e), futurStem: `${prefix}iendr`, participe: `${prefix}enu`, etre,
})

/** prendre, apprendre, comprendre… */
const likePrendre = (prefix: string): VerbSpec => ({
  present: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'].map((f) => prefix + f), participe: `${prefix}pris`,
})

/** partir, sortir, dormir…: the last consonant of the stem falls in the singular (je pars, nous partons). */
const likePartir = (stem: string, etre?: true): VerbSpec => ({
  present: ['s', 's', 't'].map((e) => stem.slice(0, -1) + e).concat(['ons', 'ez', 'ent'].map((e) => stem + e)), etre,
})

/** Every verb the course conjugates; `{}` = regular. A verb must be here to have forms. */
const VERBS: Record<string, VerbSpec> = {
  être: {
    present: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], imparfaitStem: 'ét', futurStem: 'ser', participe: 'été', gerondif: 'étant',
    subjonctif: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'], imperatif: ['sois', 'soyons', 'soyez'],
  },
  avoir: {
    present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'], futurStem: 'aur', participe: 'eu', gerondif: 'ayant',
    subjonctif: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'], imperatif: ['aie', 'ayons', 'ayez'],
  },
  faire: {
    present: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], futurStem: 'fer', participe: 'fait',
    subjonctif: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'],
  },
  dire: { present: ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], participe: 'dit' },
  aller: {
    present: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], futurStem: 'ir', etre: true,
    subjonctif: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'], imperatif: ['va', 'allons', 'allez'],
  },
  pouvoir: {
    present: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], futurStem: 'pourr', participe: 'pu',
    subjonctif: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'], imperatif: [],
  },
  vouloir: {
    present: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], futurStem: 'voudr', participe: 'voulu',
    subjonctif: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'], imperatif: ['veuille', 'veuillons', 'veuillez'],
  },
  savoir: {
    present: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], futurStem: 'saur', participe: 'su', gerondif: 'sachant',
    subjonctif: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'], imperatif: ['sache', 'sachons', 'sachez'],
  },
  voir: { present: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], futurStem: 'verr', participe: 'vu' },
  venir: likeVenir('v', true),
  prendre: likePrendre(''),
  partir: likePartir('part', true),
  vivre: { present: ['vis', 'vis', 'vit', 'vivons', 'vivez', 'vivent'], participe: 'vécu' },
  parler: {}, aimer: {}, habiter: {}, regarder: {}, donner: {}, désirer: {}, adorer: {}, détester: {}, réaliser: {}, discuter: {}, ignorer: {},
  rentrer: { etre: true }, arriver: { etre: true }, entrer: { etre: true },
  appeler: { mute: 'appell' }, posséder: { mute: 'possèd' }, finir: {},
}

/** The verb without the reflexive pronoun: s'appeler → appeler, se lever → lever. */
export const bareVerb = (lemma: string) => lemma.toLowerCase().replace(/^(?:se |s')/, '')
export const isReflexive = (lemma: string) => /^(?:se |s')/.test(lemma.toLowerCase())

/** Letters that open a word with a vowel sound; the h aspiré words are listed in elision.ts. */
const VOWEL = /^[aeiouyhàâäéèêëîïôöùûüœæ]/

/** The form with its reflexive pronoun and nothing else: m'appelle, nous appelons. */
export function withPronoun(lemma: string, form: string, person: number): string {
  if (!isReflexive(lemma)) return form
  const pronoun = ['me', 'te', 'se', 'nous', 'vous', 'se'][person]
  return pronoun.length === 2 && VOWEL.test(form) ? `${pronoun[0]}'${form}` : `${pronoun} ${form}`
}

const PRESENT_ER = ['e', 'es', 'e', 'ons', 'ez', 'ent']
const PRESENT_IR = ['is', 'is', 'it', 'issons', 'issez', 'issent']
const PRESENT_RE = ['s', 's', '', 'ons', 'ez', 'ent']
const IMPARFAIT = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']
const FUTUR = ['ai', 'as', 'a', 'ons', 'ez', 'ont']
/** Persons whose ending is silent, where appeler doubles its l and acheter takes the è. */
const MUTE = [0, 1, 2, 5]

/** Before a and o the sound of the stem is kept by the spelling: nous mangeons, nous commençons. */
const join = (stem: string, ending: string) =>
  (/^[aoâ]/.test(ending) ? stem.replace(/g$/, 'ge').replace(/c$/, 'ç') : stem) + ending

const cache = new Map<string, Conjugation>()

/** All the forms of a verb of the course, or null for a word it doesn't conjugate. */
export function conjugate(lemma: string): Conjugation | null {
  const verb = bareVerb(lemma)
  if (!Object.hasOwn(VERBS, verb)) return null
  const known = cache.get(verb)
  if (known) return known
  const spec = VERBS[verb]
  const stem = verb.replace(/(?:er|ir|re)$/, '')
  const kind = verb.endsWith('er') ? 'er' : verb.endsWith('ir') ? 'ir' : 're'
  const endings = { er: PRESENT_ER, ir: PRESENT_IR, re: PRESENT_RE }[kind]
  const present = spec.present ?? endings.map((e, i) => join(spec.mute && MUTE.includes(i) ? spec.mute : stem, e))
  // The nous form gives the stem of the imperfect: nous parlons → je parlais, nous finissons → je finissais.
  const nous = present[3].replace(/ons$/, '')
  const past = spec.imparfaitStem ?? nous
  // mangeais but mangions, commençais but commencions.
  const imparfait = (e: string) => (e.startsWith('i') ? past.replace(/ge$/, 'g').replace(/ç$/, 'c') : past) + e
  // Verbs like appeler keep the double l in the future; those with é keep it as in the infinitive (posséderai).
  const futur = spec.futurStem ?? (spec.mute && !/é[^aeiouy]+er$/.test(verb) ? `${spec.mute}er` : verb.replace(/e$/, ''))
  const ils = present[5].replace(/ent$/, '')
  const participe = spec.participe ?? stem + { er: 'é', ir: 'i', re: 'u' }[kind]
  const out: Conjugation = {
    present,
    imparfait: IMPARFAIT.map(imparfait),
    futur: FUTUR.map((e) => futur + e),
    conditionnel: IMPARFAIT.map((e) => futur + e),
    subjonctif: spec.subjonctif ?? [`${ils}e`, `${ils}es`, `${ils}e`, imparfait('ions'), imparfait('iez'), `${ils}ent`],
    // With tu, the verbs in -er lose the s: parle !
    imperatif: spec.imperatif ?? [kind === 'er' ? present[1].replace(/s$/, '') : present[1], present[3], present[4]],
    gerondif: spec.gerondif ?? `${nous}ant`,
    participe,
    auxiliary: spec.etre || isReflexive(lemma) ? 'être' : 'avoir',
    irregular: Object.keys(spec).some((k) => k !== 'etre'),
  }
  cache.set(verb, out)
  return out
}

export const knownVerbs = () => Object.keys(VERBS)

let third: Set<string> | undefined
/** Verb forms whose -ent is silent (ils parlent), unlike the nouns and adjectives (content, moment). */
export function hasSilentEnt(word: string): boolean {
  third ??= new Set(knownVerbs().flatMap((v) => { const c = conjugate(v)!; return PERSONAL_TENSES.map((t) => c[t][5]) }).filter((f) => f.endsWith('ent')))
  return third.has(word)
}
