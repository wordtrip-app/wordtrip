// Spanish verbs: the regular rules, and for each irregular verb only what breaks them.
// Persons, in order: yo, tú, él/ella/usted, nosotros, vosotros, ellos/ellas/ustedes.

export const PERSONS = ['yo', 'tú', 'él, ella, usted', 'nosotros', 'vosotros', 'ellos, ellas, ustedes'] as const

export type PersonalTense = 'presente' | 'preterito' | 'imperfecto' | 'futuro'
export const PERSONAL_TENSES: PersonalTense[] = ['presente', 'preterito', 'imperfecto', 'futuro']

export interface Conjugation extends Record<PersonalTense, string[]> {
  gerundio: string
  participio: string
  /** Imperative for tú: "habla". */
  imperativo: string
  irregular: boolean
}

interface VerbSpec {
  /** Stem change in the stressed persons of the present: querer → quiero, poder → puedo, decir → digo/dices. */
  stem?: 'ie' | 'ue' | 'i'
  /** First person of the present when it breaks the rule: tengo, hago. */
  yo?: string
  presente?: string[]
  /** Irregular stem of the past, with the endings -e, -iste, -o: tuv-, hic-. */
  preteritoStem?: string
  preterito?: string[]
  imperfecto?: string[]
  /** Irregular stem of the future: tendr-, har-. */
  futuroStem?: string
  gerundio?: string
  participio?: string
  imperativo?: string
}

/** Every verb the course conjugates; `{}` = regular. A verb must be here to have forms. */
const VERBS: Record<string, VerbSpec> = {
  ser: {
    presente: ['soy', 'eres', 'es', 'somos', 'sois', 'son'], preterito: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfecto: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'], imperativo: 'sé',
  },
  estar: { presente: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'], preteritoStem: 'estuv', imperativo: 'está' },
  // "hay" is the impersonal form (there is / there are); "ha" only helps other verbs (ha comido).
  haber: { presente: ['he', 'has', 'hay / ha', 'hemos', 'habéis', 'han'], preteritoStem: 'hub', futuroStem: 'habr', imperativo: '' },
  tener: { stem: 'ie', yo: 'tengo', preteritoStem: 'tuv', futuroStem: 'tendr', imperativo: 'ten' },
  hacer: { yo: 'hago', preterito: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'], futuroStem: 'har', participio: 'hecho', imperativo: 'haz' },
  poder: { stem: 'ue', preteritoStem: 'pud', futuroStem: 'podr', gerundio: 'pudiendo' },
  decir: {
    stem: 'i', yo: 'digo', preterito: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
    futuroStem: 'dir', gerundio: 'diciendo', participio: 'dicho', imperativo: 'di',
  },
  ir: {
    presente: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], preterito: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfecto: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'], gerundio: 'yendo', imperativo: 've',
  },
  ver: {
    presente: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'], preterito: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
    imperfecto: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'], participio: 'visto',
  },
  dar: { presente: ['doy', 'das', 'da', 'damos', 'dais', 'dan'], preterito: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'] },
  saber: { yo: 'sé', preteritoStem: 'sup', futuroStem: 'sabr' },
  querer: { stem: 'ie', preteritoStem: 'quis', futuroStem: 'querr' },
  venir: { stem: 'ie', yo: 'vengo', preteritoStem: 'vin', futuroStem: 'vendr', gerundio: 'viniendo', imperativo: 'ven' },
  llegar: {}, hablar: {}, vivir: {}, llamar: {}, desear: {}, mirar: {}, entregar: {}, conversar: {}, habitar: {},
}

const ENDINGS = {
  ar: {
    presente: ['o', 'as', 'a', 'amos', 'áis', 'an'], preterito: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'],
    imperfecto: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'], gerundio: 'ando', participio: 'ado',
  },
  er: {
    presente: ['o', 'es', 'e', 'emos', 'éis', 'en'], preterito: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
    imperfecto: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'], gerundio: 'iendo', participio: 'ido',
  },
  ir: {
    presente: ['o', 'es', 'e', 'imos', 'ís', 'en'], preterito: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'],
    imperfecto: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'], gerundio: 'iendo', participio: 'ido',
  },
}
const FUTURE = ['é', 'ás', 'á', 'emos', 'éis', 'án']
const STRONG_PAST = ['e', 'iste', 'o', 'imos', 'isteis', 'ieron']
/** Persons whose stem is stressed in the present, where e → ie and o → ue happen. */
const STRESSED = [0, 1, 2, 5]

/** The last e or o of the stem, changed: quer → quier, pod → pued, dec → dic. */
function changeStem(stem: string, change: 'ie' | 'ue' | 'i'): string {
  const vowel = change === 'ue' ? 'o' : 'e'
  const at = stem.lastIndexOf(vowel)
  return stem.slice(0, at) + change + stem.slice(at + 1)
}

/** Before é, the sound of the stem is kept by the spelling: llegar → llegué, sacar → saqué, cruzar → crucé. */
const beforeE = (stem: string) => stem.replace(/g$/, 'gu').replace(/c$/, 'qu').replace(/z$/, 'c')

/** The verb without its pronoun: llamarse → llamar. */
export const bareVerb = (lemma: string) => lemma.replace(/(ar|er|ir)se$/, '$1')
export const isReflexive = (lemma: string) => bareVerb(lemma) !== lemma

const cache = new Map<string, Conjugation>()

/** Every form of a verb (without the pronoun of the reflexive ones), or null if it isn't in the list. */
export function conjugate(lemma: string): Conjugation | null {
  const verb = bareVerb(lemma)
  const known = cache.get(verb)
  if (known) return known
  const spec = Object.hasOwn(VERBS, verb) ? VERBS[verb] : undefined
  if (!spec) return null
  const stem = verb.slice(0, -2)
  const end = ENDINGS[verb.slice(-2) as keyof typeof ENDINGS]
  const presente = spec.presente ?? end.presente.map((e, i) =>
    i === 0 && spec.yo ? spec.yo : (spec.stem && STRESSED.includes(i) ? changeStem(stem, spec.stem) : stem) + e)
  const preterito = spec.preterito
    ?? (spec.preteritoStem ? STRONG_PAST.map((e) => spec.preteritoStem + e) : end.preterito.map((e) => (e === 'é' ? beforeE(stem) : stem) + e))
  const forms: Conjugation = {
    presente, preterito,
    imperfecto: spec.imperfecto ?? end.imperfecto.map((e) => stem + e),
    futuro: FUTURE.map((e) => (spec.futuroStem ?? verb) + e),
    gerundio: spec.gerundio ?? stem + end.gerundio,
    participio: spec.participio ?? stem + end.participio,
    imperativo: spec.imperativo ?? presente[2],
    irregular: Object.keys(spec).length > 0,
  }
  cache.set(verb, forms)
  return forms
}

/** The verbs with forms, for the checks that need every form (answer.ts) and the dictionary. */
export const knownVerbs = () => Object.keys(VERBS)

const PRONOUNS = ['me', 'te', 'se', 'nos', 'os', 'se']
/** A form as it is said, with the pronoun of a reflexive verb: "me llamo". */
export const withPronoun = (lemma: string, form: string, person: number) => (isReflexive(lemma) ? `${PRONOUNS[person]} ${form}` : form)
