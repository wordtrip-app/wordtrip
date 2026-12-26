// Italian verbs: the regular rules, and for each irregular verb only what breaks them.
// Persons, in order: io, tu, lui/lei/Lei, noi, voi, loro.

export const PERSONS = ['io', 'tu', 'lui, lei, Lei', 'noi', 'voi', 'loro'] as const

export type PersonalTense = 'presente' | 'imperfetto' | 'futuro' | 'condizionale' | 'congiuntivo'
export const PERSONAL_TENSES: PersonalTense[] = ['presente', 'imperfetto', 'futuro', 'condizionale', 'congiuntivo']

/** Who gets the order, in the order of `imperativo`. */
export const ORDER_PERSONS = ['tu', 'Lei', 'noi', 'voi'] as const

export interface Conjugation extends Record<PersonalTense, string[]> {
  /** Orders for tu, Lei, noi and voi; empty when the verb has none (potere). */
  imperativo: string[]
  /** "parlando". */
  gerundio: string
  /** "parlato", the masculine singular; it also takes -a, -i and -e (andata, venuti). */
  participio: string
  /** The verb that helps in the past: ho parlato, sono andato. */
  auxiliary: 'avere' | 'essere'
  irregular: boolean
}

interface VerbSpec {
  presente?: string[]
  /** finire → finisco: the -isc- of most verbs in -ire. */
  isc?: true
  /** Irregular stem of the future and the conditional: sar-, avr-, verr-. */
  futureStem?: string
  participio?: string
  /** Stem of the imperfect and the gerund when the infinitive hides it: fare → fac-, dire → dic-, bere → bev-. */
  oldStem?: string
  imperfetto?: string[]
  /** Subjunctive of io, tu and lui, only when it doesn't come from the present: sia, abbia. */
  congiuntivo?: string
  /** Order for tu (and for voi, when it isn't the present: siate, abbiate). */
  imperativo?: [tu: string, voi?: string] | []
  /** Its past uses essere: sono andato. */
  essere?: true
}

/** tenere, venire and their family: tengo, tieni, terrò. */
const likeTenere = (prefix: string, voi: 'ete' | 'ite', more: VerbSpec = {}): VerbSpec => ({
  presente: ['engo', 'ieni', 'iene', 'eniamo', `en${voi}`, 'engono'].map((e) => prefix + e), futureStem: `${prefix}err`, ...more,
})

/** Every verb the course conjugates; `{}` = regular. A verb must be here to have forms. */
const VERBS: Record<string, VerbSpec> = {
  essere: {
    presente: ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'], imperfetto: ['ero', 'eri', 'era', 'eravamo', 'eravate', 'erano'], futureStem: 'sar',
    participio: 'stato', congiuntivo: 'sia', imperativo: ['sii', 'siate'], essere: true,
  },
  avere: { presente: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], futureStem: 'avr', congiuntivo: 'abbia', imperativo: ['abbi', 'abbiate'] },
  fare: { presente: ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], futureStem: 'far', oldStem: 'fac', participio: 'fatto', imperativo: ["fa'"] },
  dire: { presente: ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], oldStem: 'dic', participio: 'detto', imperativo: ["di'"] },
  andare: { presente: ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], futureStem: 'andr', imperativo: ["va'"], essere: true },
  stare: { presente: ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], futureStem: 'star', congiuntivo: 'stia', imperativo: ["sta'"], essere: true },
  dare: { presente: ['do', 'dai', 'dà', 'diamo', 'date', 'danno'], futureStem: 'dar', congiuntivo: 'dia', imperativo: ["da'"] },
  potere: { presente: ['posso', 'puoi', 'può', 'possiamo', 'potete', 'possono'], futureStem: 'potr', imperativo: [] },
  volere: { presente: ['voglio', 'vuoi', 'vuole', 'vogliamo', 'volete', 'vogliono'], futureStem: 'vorr', imperativo: [] },
  dovere: { presente: ['devo', 'devi', 'deve', 'dobbiamo', 'dovete', 'devono'], futureStem: 'dovr', congiuntivo: 'debba', imperativo: [] },
  sapere: { presente: ['so', 'sai', 'sa', 'sappiamo', 'sapete', 'sanno'], futureStem: 'sapr', congiuntivo: 'sappia', imperativo: ['sappi', 'sappiate'] },
  venire: likeTenere('v', 'ite', { participio: 'venuto', essere: true }),
  uscire: { presente: ['esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'], essere: true },
  vedere: { futureStem: 'vedr', participio: 'visto' },
  prendere: { participio: 'preso' },
  mettere: { participio: 'messo' },
  vivere: { futureStem: 'vivr', participio: 'vissuto' },
  piacere: { presente: ['piaccio', 'piaci', 'piace', 'piacciamo', 'piacete', 'piacciono'], participio: 'piaciuto', essere: true },
  parlare: {}, mangiare: {}, abitare: {}, chiamare: {}, guardare: {}, trovare: {}, lavorare: {}, cercare: {}, amare: {}, adorare: {}, possedere: { presente: ['possiedo', 'possiedi', 'possiede', 'possediamo', 'possedete', 'possiedono'] },
  bere: { presente: ['bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'], futureStem: 'berr', oldStem: 'bev', participio: 'bevuto' },
  tenere: likeTenere('t', 'ete'),
  scegliere: { presente: ['scelgo', 'scegli', 'sceglie', 'scegliamo', 'scegliete', 'scelgono'], participio: 'scelto' },
  salire: { presente: ['salgo', 'sali', 'sale', 'saliamo', 'salite', 'salgono'], essere: true },
  sedere: { presente: ['siedo', 'siedi', 'siede', 'sediamo', 'sedete', 'siedono'] },
  spegnere: { presente: ['spengo', 'spegni', 'spegne', 'spegniamo', 'spegnete', 'spengono'], participio: 'spento' },
  morire: { presente: ['muoio', 'muori', 'muore', 'moriamo', 'morite', 'muoiono'], participio: 'morto', essere: true },
  riuscire: { presente: ['riesco', 'riesci', 'riesce', 'riusciamo', 'riuscite', 'riescono'], essere: true },
  inviare: { presente: ['invio', 'invii', 'invia', 'inviamo', 'inviate', 'inviano'], congiuntivo: 'invii' },
  cadere: { futureStem: 'cadr', essere: true }, accadere: { futureStem: 'accadr', essere: true },
  // Regular but for the participle.
  chiedere: { participio: 'chiesto' }, rispondere: { participio: 'risposto' }, chiudere: { participio: 'chiuso' }, ridere: { participio: 'riso' }, decidere: { participio: 'deciso' },
  aprire: { participio: 'aperto' }, scoprire: { participio: 'scoperto' }, offrire: { participio: 'offerto' }, scendere: { participio: 'sceso', essere: true }, accendere: { participio: 'acceso' },
  comprendere: { participio: 'compreso' }, perdere: { participio: 'perso' }, correre: { participio: 'corso' }, leggere: { participio: 'letto' }, scrivere: { participio: 'scritto' },
  piangere: { participio: 'pianto' }, vincere: { participio: 'vinto' }, rompere: { participio: 'rotto' }, crescere: { participio: 'cresciuto', essere: true }, nascere: { participio: 'nato', essere: true },
  permettere: { participio: 'permesso' }, smettere: { participio: 'smesso' }, succedere: { participio: 'successo', essere: true },
  sentire: {}, dormire: {}, vestire: {}, divertire: {}, seguire: {}, credere: {}, vendere: {}, ricevere: {}, riflettere: {}, costruire: { isc: true }, pulire: { isc: true },
  entrare: { essere: true }, ritornare: { essere: true }, costare: { essere: true }, diventare: { essere: true }, mancare: { essere: true },
  lasciare: {}, pensare: {}, aspettare: {}, osservare: {}, cucinare: {}, comprare: {}, acquistare: {}, pagare: {}, assaggiare: {}, preparare: {}, domandare: {}, cominciare: {}, iniziare: {}, terminare: {},
  camminare: {}, visitare: {}, svegliare: {}, alzare: {}, lavare: {}, riposare: {}, toccare: {}, portare: {}, provare: {}, tentare: {}, regalare: {}, viaggiare: {}, nuotare: {}, giocare: {}, ricordare: {}, rammentare: {},
  dimenticare: {}, cambiare: {}, passare: {}, salutare: {}, aiutare: {}, sperare: {}, ringraziare: {}, ascoltare: {}, cantare: {}, sposare: {}, ballare: {}, danzare: {}, suonare: {}, invitare: {}, raccontare: {},
  mostrare: {}, mandare: {}, incontrare: {}, tagliare: {}, usare: {}, guidare: {}, girare: {}, fermare: {}, attraversare: {}, imparare: {}, spiegare: {}, continuare: {}, abbracciare: {},
  studiare: {}, ignorare: {}, desiderare: {}, partire: { essere: true }, arrivare: { essere: true }, capire: { isc: true }, finire: { isc: true },
  tornare: { essere: true }, conoscere: { participio: 'conosciuto' },
  // City 13 on.
  rimanere: { presente: ['rimango', 'rimani', 'rimane', 'rimaniamo', 'rimanete', 'rimangono'], futureStem: 'rimarr', participio: 'rimasto', essere: true },
  apparire: { presente: ['appaio', 'appari', 'appare', 'appariamo', 'apparite', 'appaiono'], participio: 'apparso', essere: true },
  scomparire: { presente: ['scompaio', 'scompari', 'scompare', 'scompariamo', 'scomparite', 'scompaiono'], participio: 'scomparso', essere: true },
  riempire: { presente: ['riempio', 'riempi', 'riempie', 'riempiamo', 'riempite', 'riempiono'] },
  cucire: { presente: ['cucio', 'cuci', 'cuce', 'cuciamo', 'cucite', 'cuciono'] },
  raccogliere: { presente: ['raccolgo', 'raccogli', 'raccoglie', 'raccogliamo', 'raccogliete', 'raccolgono'], participio: 'raccolto' },
  tradurre: { presente: ['traduco', 'traduci', 'traduce', 'traduciamo', 'traducete', 'traducono'], futureStem: 'tradurr', oldStem: 'traduc', participio: 'tradotto' },
  produrre: { presente: ['produco', 'produci', 'produce', 'produciamo', 'producete', 'producono'], futureStem: 'produrr', oldStem: 'produc', participio: 'prodotto' },
  proporre: { presente: ['propongo', 'proponi', 'propone', 'proponiamo', 'proponete', 'propongono'], futureStem: 'proporr', oldStem: 'propon', participio: 'proposto' },
  sopravvivere: { futureStem: 'sopravvivr', participio: 'sopravvissuto', essere: true },
  ottenere: likeTenere('ott', 'ete'), scadere: { futureStem: 'scadr', essere: true }, prevedere: { participio: 'previsto' },
  nascondere: { participio: 'nascosto' }, muovere: { participio: 'mosso' }, proteggere: { participio: 'protetto' }, difendere: { participio: 'difeso' },
  aggiungere: { participio: 'aggiunto' }, friggere: { participio: 'fritto' }, coprire: { participio: 'coperto' }, mordere: { participio: 'morso' },
  correggere: { participio: 'corretto' }, risolvere: { participio: 'risolto' }, riconoscere: { participio: 'riconosciuto' }, spendere: { participio: 'speso' },
  esplodere: { participio: 'esploso', essere: true }, raggiungere: { participio: 'raggiunto' }, soffrire: { participio: 'sofferto' }, promettere: { participio: 'promesso' },
  dipingere: { participio: 'dipinto' }, appendere: { participio: 'appeso' }, esprimere: { participio: 'espresso' }, assumere: { participio: 'assunto' },
  discutere: { participio: 'discusso' }, convincere: { participio: 'convinto' }, condividere: { participio: 'condiviso' }, interrompere: { participio: 'interrotto' },
  dividere: { participio: 'diviso' }, sorgere: { participio: 'sorto', essere: true }, accorgere: { participio: 'accorto' }, esistere: { participio: 'esistito', essere: true },
  resistere: { participio: 'resistito' }, sparire: { isc: true, essere: true }, trasferire: { isc: true }, unire: { isc: true }, restituire: { isc: true }, diminuire: { isc: true },
  preferire: { isc: true }, guarire: { isc: true, essere: true }, spedire: { isc: true }, sembrare: { essere: true }, volare: {}, restare: { essere: true }, saltare: {}, respirare: {},
  disturbare: {}, avvicinare: {}, abituare: {}, mescolare: {}, versare: {}, bollire: {}, pesare: {}, conservare: {}, consigliare: {}, ordinare: {}, servire: {}, bruciare: {},
  rovinare: {}, insegnare: {}, ripetere: {}, dimostrare: {}, confrontare: {}, immaginare: {}, inventare: {}, misurare: {}, analizzare: {}, concentrare: {}, laureare: {}, copiare: {},
  prenotare: {}, affittare: {}, rilassare: {}, abbronzare: {}, tuffare: {}, allenare: {}, scaldare: {}, asciugare: {}, partecipare: {}, annoiare: {}, lanciare: {}, battere: {},
  superare: {}, tirare: {}, scappare: { essere: true }, fuggire: { essere: true }, gridare: {}, urlare: {}, tremare: {}, spaventare: {}, preoccupare: {}, arrabbiare: {}, calmare: {},
  salvare: {}, rischiare: {}, scivolare: { essere: true }, evitare: {}, avvertire: {}, avvisare: {}, emigrare: { essere: true }, abbandonare: {}, sognare: {}, fondare: {}, lottare: {},
  combattere: {}, assomigliare: {}, somigliare: {}, invecchiare: { essere: true }, litigare: {}, perdonare: {}, innamorare: {}, baciare: {}, riparare: {}, aggiustare: {}, montare: {},
  spostare: {}, sistemare: {}, stirare: {}, bussare: {}, affondare: {}, ospitare: {}, illuminare: {}, circondare: {}, legare: {}, applaudire: {}, recitare: {}, disegnare: {},
  fotografare: {}, registrare: {}, creare: {}, ammirare: {}, atterrare: { essere: true }, decollare: { essere: true }, parcheggiare: {}, organizzare: {}, accompagnare: {}, piantare: {},
  coltivare: {}, guadagnare: {}, risparmiare: {}, firmare: {}, scambiare: {}, prestare: {}, contare: {}, aumentare: {}, funzionare: {}, chiacchierare: {}, scherzare: {}, rifiutare: {},
  accettare: {}, scaricare: {}, telefonare: {}, mentire: {}, lamentare: {}, brillare: {}, tramontare: { essere: true }, rispettare: {}, esplorare: {}, durare: { essere: true },
  bastare: { essere: true }, trasformare: {}, indicare: {}, pescare: {}, imbarcare: {}, navigare: {}, compilare: {}, controllare: {}, vietare: {}, curare: {}, ammalare: {},
  consegnare: {}, rinnovare: {},
}

/** The verb without the reflexive pronoun: chiamarsi → chiamare. */
export const bareVerb = (lemma: string) => lemma.toLowerCase().replace(/rsi$/, 're')
export const isReflexive = (lemma: string) => /[aei]rsi$/.test(lemma.toLowerCase())

const PRONOUNS = ['mi', 'ti', 'si', 'ci', 'vi', 'si'] as const
/** The form with its reflexive pronoun: mi chiamo, ci chiamiamo. */
export const withPronoun = (lemma: string, form: string, person: number): string => (isReflexive(lemma) ? `${PRONOUNS[person]} ${form}` : form)

const PRESENT = {
  are: ['o', 'i', 'a', 'iamo', 'ate', 'ano'],
  ere: ['o', 'i', 'e', 'iamo', 'ete', 'ono'],
  ire: ['o', 'i', 'e', 'iamo', 'ite', 'ono'],
}
const ISC = ['isco', 'isci', 'isce', 'iamo', 'ite', 'iscono']
const IMPERFECT = ['vo', 'vi', 'va', 'vamo', 'vate', 'vano']
const FUTURE = ['ò', 'ai', 'à', 'emo', 'ete', 'anno']
const CONDITIONAL = ['ei', 'esti', 'ebbe', 'emmo', 'este', 'ebbero']

/** Only the verbs in -are keep the sound of the stem before e and i: cerchi, cercherò; mangi, mangerò; studi. */
const join = (stem: string, ending: string) => {
  if (!/^[ei]/.test(ending)) return stem + ending
  if (/[cg]$/.test(stem)) return `${stem}h${ending}`
  return (ending.startsWith('i') || /[cg]i$/.test(stem) ? stem.replace(/i$/, '') : stem) + ending
}

const cache = new Map<string, Conjugation>()

/** All the forms of a verb of the course, or null for a word it doesn't conjugate. */
export function conjugate(lemma: string): Conjugation | null {
  const verb = bareVerb(lemma)
  if (!Object.hasOwn(VERBS, verb)) return null
  const known = cache.get(lemma)
  if (known) return known
  const spec = VERBS[verb]
  const kind = verb.slice(-3) as keyof typeof PRESENT
  const stem = verb.slice(0, -3)
  const add = (ending: string) => (kind === 'are' ? join(stem, ending) : stem + ending)
  const presente = spec.presente ?? (spec.isc ? ISC : PRESENT[kind]).map(add)
  const past = spec.oldStem ? `${spec.oldStem}e` : verb.slice(0, -2)
  const future = spec.futureStem ?? (kind === 'are' ? `${add('er')}` : verb.slice(0, -1))
  // The subjunctive starts from io: vengo → venga, finisco → finisca. In -are it ends in -i, like tu.
  const singular = spec.congiuntivo ?? (kind === 'are' && !spec.presente ? presente[1] : presente[0].replace(/o$/, 'a'))
  const congiuntivo = [singular, singular, singular, presente[3], presente[3].replace(/mo$/, 'te'), `${singular}no`]
  const [tu, voi] = spec.imperativo ?? [kind === 'are' ? presente[2] : presente[1]]
  const out: Conjugation = {
    presente,
    imperfetto: spec.imperfetto ?? IMPERFECT.map((e) => past + e),
    futuro: FUTURE.map((e) => future + e),
    condizionale: CONDITIONAL.map((e) => future + e),
    congiuntivo,
    imperativo: tu ? [tu, singular, presente[3], voi ?? presente[4]] : [],
    gerundio: kind === 'are' && !spec.oldStem ? `${stem}ando` : `${spec.oldStem ?? stem}endo`,
    participio: spec.participio ?? stem + { are: 'ato', ere: 'uto', ire: 'ito' }[kind],
    auxiliary: spec.essere || isReflexive(lemma) ? 'essere' : 'avere',
    irregular: Object.keys(spec).some((k) => k !== 'essere' && k !== 'isc'),
  }
  cache.set(lemma, out)
  return out
}

export const knownVerbs = () => Object.keys(VERBS)

/** parlare + mi → parlarmi: the infinitive with the pronoun of each person (vorrei presentarmi). */
export const reflexiveInfinitives = (lemma: string): string[] => PRONOUNS.map((p) => bareVerb(lemma).replace(/e$/, p))

let twins: Map<string, string> | undefined
/**
 * The form with the same stress as a form of loro: parlano → parla, vengono → vengo, sarebbero →
 * sarebbe. The ending alone would put the stress on the wrong syllable (ipa.ts).
 */
export function stressTwin(word: string): string | undefined {
  twins ??= new Map(knownVerbs().flatMap((v) => {
    const c = conjugate(v)!
    return [...PERSONAL_TENSES.map((t) => c[t])].flatMap((forms) => {
      const twin = [forms[0], forms[2]].find((f) => forms[5] === `${f}no` || forms[5] === `${f}ro`)
      return twin ? [[forms[5], twin] as const] : []
    })
  }))
  return twins.get(word)
}
