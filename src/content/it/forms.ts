import { ELIDED, shortForm, startOf } from './elision.ts'
import { bareVerb, conjugate, isReflexive, knownVerbs, ORDER_PERSONS, PERSONAL_TENSES, PERSONS, reflexiveInfinitives, type PersonalTense } from './verbs.ts'

// The form of an Italian word in a sentence, as a slot: `it:v:presente:0` (io parlo),
// `it:v:participio:fs` (andata), `it:a:mp` (plural), `it:a:fs` (feminine), `it:short` (l').
// Same idea as fr/forms.ts.

export type ItalianSlot = `it:${string}`
type Gender = 'm' | 'f'

const PLURAL: Record<string, string> = {
  uomo: 'uomini', uovo: 'uova', dito: 'dita', braccio: 'braccia', labbro: 'labbra', ginocchio: 'ginocchia', osso: 'ossa', orecchio: 'orecchie', paio: 'paia', lenzuolo: 'lenzuola', centinaio: 'centinaia', migliaio: 'migliaia',
  mano: 'mani', dio: 'dei', bue: 'buoi', tempio: 'templi', ala: 'ali', arma: 'armi', moglie: 'mogli', superficie: 'superfici', zio: 'zii', addio: 'addii',
  // -co and -go with the stress on the syllable before: amici, not "amichi".
  amico: 'amici', pendio: 'pendii', reciproco: 'reciproci', nemico: 'nemici', greco: 'greci', porco: 'porci', antico: 'antichi', fico: 'fichi', carico: 'carichi', incarico: 'incarichi', asparago: 'asparagi', allergia: 'allergie', energia: 'energie',
  miagolio: 'miagolii', re: 're', farmacia: 'farmacie', bugia: 'bugie', camicia: 'camicie', ciliegia: 'ciliegie', belga: 'belgi', nostalgia: 'nostalgie',
  cassaforte: 'casseforti', intonaco: 'intonaci',
  sopracciglio: 'sopracciglia', monaco: 'monaci', parroco: 'parroci', 'Antico Testamento': 'Antichi Testamenti', leggio: 'leggii', chirurgia: 'chirurgie', liturgia: 'liturgie', cardiaco: 'cardiaci',
  capofamiglia: 'capifamiglia', 'vagone letto': 'vagoni letto', 'posto finestrino': 'posti finestrino', 'posto corridoio': 'posti corridoio', 'buono regalo': 'buoni regalo',
  'pacchetto regalo': 'pacchetti regalo', 'asilo nido': 'asili nido', 'Babbo Natale': 'Babbi Natale', 'busta paga': 'buste paga', 'buono pasto': 'buoni pasto',
  'buono acquisto': 'buoni acquisto', 'notte prima degli esami': 'notti prima degli esami', 'pesce spada': 'pesci spada', 'franchigia bagaglio': 'franchigie bagaglio',
  'nome utente': 'nomi utente', 'cane poliziotto': 'cani poliziotto', 'cambio valuta': 'cambi valuta', 'telo mare': 'teli mare', 'parco giochi': 'parchi giochi',
  'anno luce': 'anni luce', 'conferenza stampa': 'conferenze stampa', 'decreto legge': 'decreti legge', 'raccolta firme': 'raccolte firme', 'rimborso spese': 'rimborsi spese',
  'punto e virgola': 'punti e virgola', 'metro a nastro': 'metri a nastro',
}
/** Words that never change: short ones (foto, moto), foreign ones and colours that come from a thing. */
const INVARIABLE = new Set(['io', 'foto', 'moto', 'auto', 'radio', 'cinema', 'bici', 'video', 'euro', 'metro', 'zoo', 'frigo', 'pigiama party', 'rosa', 'viola', 'blu', 'arancione', 'ogni', 'qualche', 'loro', 'più', 'meno', 'abbastanza', 'mozzafiato', 'fuorigioco', 'madrelingua', 'detective', 'garage', 'boutique', 'purosangue', 'portafortuna',
  'cringe', 'puzzle', 'karaoke', 'tournée', 'infradito', 'single', 'ex voto', 'portabandiera', 'tostapane', 'scolapasta', 'passamontagna', 'capolinea', 'guardalinee', 'rompiscatole',
  'ficcanaso', 'guastafeste', 'guardaroba', 'duty free', 'manicure', 'coma', 'cyclette', 'gorilla', 'mascotte', 'badge', 'fuorisede', 'fuoricorso', 'poggiatesta',
  'lucidalabbra', 'fondotinta', 'mascara', 'peluche', 'luna park', 'escape room', 'aspirapolvere', 'temperamatite', 'antifurto', 'meme', 'software', 'portavoce',
  'voltagabbana', 'scioglilingua', 'manga', 'flebo', 'sbatti', 'sdraio', 'pirla', 'andata e ritorno', 'box doccia', 'modalità aereo', 'foto profilo', 'lieto fine',
  'fine serie', 'via crucis', 'calcio balilla',
])

/** Plural: casa → case, libro → libri, amica → amiche, città → città; stazione di servizio → stazioni di servizio. */
export function italianPlural(word: string, gender: Gender | undefined = genderOf(word)): string {
  if (Object.hasOwn(PLURAL, word)) return PLURAL[word]
  if (INVARIABLE.has(word) || PLURAL_ONLY.has(word)) return word
  if (word.includes(' ')) {
    const words = word.split(' ')
    const at = words.findIndex((w) => /^(?:d[aei]|(?:de|da|a|ne|su)(?:l|ll[aeo]|ll'.+|i|gli)|a|in|con|per|senza|su|d'.+)$/.test(w))
    return words.map((w, i) => (at >= 0 && i >= at ? w : italianPlural(w, gender))).join(' ')
  }
  if (/[^aeo]$|ie$/.test(word)) return word
  if (word.endsWith('a')) {
    if (gender === 'm') return word.replace(/([cg])?a$/, (_, c) => (c ? `${c}hi` : 'i'))
    // arancia → arance, but valigia → valigie: the i stays after a vowel.
    return word.replace(/([^aeiou])([cg])ia$/, '$1$2e$&').replace(/e[^aeiou][cg]ia$/, 'e').replace(/([cg])a$/, '$1ha').replace(/a$/, 'e')
  }
  if (word.endsWith('e')) return word.replace(/e$/, 'i')
  if (word.endsWith('io')) return word.replace(/io$/, 'i')
  // medico → medici, psicologo → psicologi; banco → banchi, albergo → alberghi.
  if (/(?:ico|ologo)$/.test(word)) return word.replace(/o$/, 'i')
  return word.replace(/([cg])o$/, '$1ho').replace(/o$/, 'i')
}

/** Nouns used only in the singular. */
export const COLLECTIVE = new Set<string>(['gente', 'fame', 'sete', 'pazienza', 'salute', 'pace', 'sangue', 'latte', 'pane', 'burro', 'miele', 'frutta', 'uva', 'riso', 'benzina', 'coraggio', 'rabbia', 'pepe', 'agricoltura', 'povertà', 'tosse', 'calore', 'rispetto', 'pubblico',
  'sudore', 'cotone', 'cemento', 'siccità', 'umanità', 'ingegneria', 'indipendenza', 'oro', 'argento', 'fertilità', 'preistoria', 'pastorizia', 'artigianato', 'argilla', 'aldilà', 'basilico', 'rosmarino', 'prezzemolo', 'origano', 'tennis', 'nuoto', 'vicinato', 'propaganda', 'igiene', 'turismo', 'prudenza', 'saggezza', 'neutralità', 'cattolicesimo', 'cristianesimo', 'declino', 'schiavitù', 'elettricità', 'ecologia', 'riciclaggio', 'inquinamento', 'bilinguismo', 'insonnia', 'romanticismo', 'commozione', 'gelo', 'giustizia', 'innocenza', 'burocrazia', 'concorrenza', 'logica', 'matematica', 'nobiltà', 'servitù', 'diplomazia', 'ortografia', 'lessico',
  'serenità', 'quiete', 'tranquillità', 'creatività', 'prestigio', 'manodopera', 'pesto', 'sovraffollamento', 'segnaletica', 'gravità', 'precisione', 'rinascimento',
  'genialità', 'anatomia', 'ammirazione', 'orgoglio', 'furbizia', 'astuzia', 'tifo', 'fedeltà', 'sicurezza', 'grandine', 'umidità', 'folclore',
  'eleganza', 'conservazione', 'sovranità', 'estero', 'umiltà', 'carità', 'misericordia', 'fraternità', 'compassione', 'bontà', 'spiritualità', 'calce',
  'originalità', 'degrado', 'malaria', 'mortalità', 'crescita', 'fama', 'lava', 'magma', 'zolfo', 'pericolosità', 'acustica', 'ironia',
  'archeologia', 'letame', 'legalità', 'omertà', 'contrabbando', 'caos', 'longevità', 'vecchiaia', 'alimentazione', 'benessere', 'moderazione', 'selvaggina',
  'legna', 'malocchio', 'sfortuna', 'jella', 'gestualità', 'chiasso', 'allegria', 'abbondanza', 'generosità', 'vicinanza', 'privacy', 'gossip',
  'mondanità', 'notorietà', 'panico', 'quotidianità', 'clero', 'segretezza', 'incenso', 'calcestruzzo', 'eternità', 'occidente', 'oriente', 'giornalismo',
  'dissenso', 'beneficenza', 'scaramanzia', 'avarizia', 'inflazione', 'volontariato', 'consumismo', 'consapevolezza', 'gratitudine', 'fierezza', 'frattempo', 'odio',
  'giardinaggio', 'fai da te', 'nascondino', 'cucito', 'aeromodellismo', 'pesca sportiva', 'calcio balilla', 'briscola', 'san valentino', 'pane integrale', 'pasqua',
  'quaresima', 'venerdì santo', 'epifania', 'natività', 'acido lattico', 'pugilato', 'yoga', 'stretching', 'infanzia', 'gioventù', 'adolescenza', 'pubertà', 'mezza età',
  'befana', 'pasquetta', 'ferragosto', 'capodanno', 'festa della donna', 'festa del papà', 'carta igienica', 'acqua frizzante', 'passata di pomodoro', 'maionese', 'senape',
  'uvetta', 'candeggina', 'bassa stagione', 'aria condizionata', 'vista mare', 'buddismo', 'ebraismo', 'induismo', 'ateismo', 'islam', 'corano', 'ramadan', 'la mecca', 'torah',
  'laicità', 'tolleranza', 'karma', 'buonumore', 'noia', 'pigrizia', 'empatia', 'malinconia', 'disgusto', 'disperazione', 'impazienza', 'carta stagnola', 'pronto soccorso',
  'rianimazione', 'riabilitazione', 'atletica leggera', 'canottaggio', 'pallanuoto', 'tennistavolo', 'decathlon', 'triathlon', 'ginnastica artistica', 'sollevamento pesi',
  'pattinaggio artistico', 'sci di fondo', 'scherma', 'lavoro nero', 'disoccupazione', 'maturità', 'trenta e lode', 'frequenza obbligatoria', 'arlecchino', 'pulcinella',
  'colombina', 'san gennaro', 'festa della repubblica', 'festa della liberazione', 'martedì grasso', 'palio', 'zucchero filato', 'pancetta', 'trippa', 'mascarpone',
  'pane raffermo', 'lievito madre', 'carne macinata', 'gorgonzola', 'guanciale', 'chirurgia estetica', 'contorno occhi', 'fantascienza', 'redenzione', 'trinità',
  'spirito santo', 'giudizio universale', 'monoteismo', 'antico testamento', 'clausura', 'catechismo', 'santa sede', 'progenie', 'primogenitura', 'manna', 'salute mentale',
  'autostima', 'autocontrollo', 'inconscio', 'resilienza', 'sesto senso', 'forza di volontà', 'riscaldamento globale', 'effetto serra', 'raccolta differenziata', 'smog',
  'compost', 'estinzione', 'bracconaggio', 'chilometro zero', 'anidride carbonica', 'peste nera', 'impero romano', 'medioevo', 'saliva', 'previdenza sociale',
  'cassa integrazione', 'parità salariale', 'assistenza clienti', 'grana', 'sicurezza informatica', 'phishing', 'realtà virtuale', 'legittima difesa',
  'presunzione di innocenza', 'pena di morte', 'politichese', 'camera dei deputati', 'senato', 'idrogeno', 'dna', 'assenza di gravità', 'via lattea', 'big bang', 'etica',
  'scetticismo', 'materialismo', 'immortalità', 'moralità', 'causa prima', 'libero arbitrio', 'verità assoluta', 'bene comune', 'porpora', 'vigore', 'ricino', 'timidità',
  'risorgimento', "unità d'italia", 'tricolore', 'rivoluzione industriale', 'guerra fredda', 'muro di berlino', 'fascismo', 'miracolo economico', 'dopoguerra', 'mercato nero',
  'spedizione dei mille', 'copia e incolla', 'sapienza', 'cordoglio', 'discernimento', 'stima', 'movida', 'caciara', 'forfora',
])
/** Nouns used only in the plural. */
export const PLURAL_ONLY = new Set<string>(['soldi', 'occhiali', 'pantaloni', 'forbici', 'ferie', 'dintorni', 'nozze', 'confetti', 'mura', 'faccende', 'spinaci', 'fondamenta', 'terme',
  'tempi supplementari', 'gradinate', 'scacchi', 'parole crociate', 'bocce', 'cuffie', 'quinte', 'mutande', 'scarpe da ginnastica', 'coccole', 'percussioni', 'primi passi',
  'coriandoli', "fuochi d'artificio", 'surgelati', 'patatine', 'patatine fritte', 'cereali', 'oggetti smarriti', 'doppie punte', 'saldi', 'tenebre', 'condoglianze',
  "nozze d'oro", 'primi soccorsi', 'risorse umane', 'ferie pagate', 'referenze', 'tasse universitarie', 'ripetizioni', 'luminarie', 'chiacchiere', 'punti neri', 'ciglia finte',
  'fanghi', 'manette', 'rovine', 'titoli di coda', 'sottotitoli', 'papere', 'postumi della sbornia', 'freccette', 'montagne russe', 'strisce pedonali', 'idi di marzo',
  'contributi', 'spese di spedizione', 'quattrini', 'tonsille', 'diritti umani', 'piccioncini', 'addominali',
])

/** The feminine of the nouns that have one. An adjective follows the rule below. */
const FEMININE: Record<string, string> = {
  amico: 'amica', ragazzo: 'ragazza', bambino: 'bambina', figlio: 'figlia', nonno: 'nonna', zio: 'zia', cugino: 'cugina', signore: 'signora', professore: 'professoressa', studente: 'studentessa',
  dottore: 'dottoressa', attore: 'attrice', gatto: 'gatta', vicino: 'vicina', italiano: 'italiana', brasiliano: 'brasiliana', cameriere: 'cameriera', collega: 'collega', turista: 'turista',
  sposo: 'sposa', cognato: 'cognata', gemello: 'gemella', passeggero: 'passeggera', operaio: 'operaia', impiegato: 'impiegata', infermiere: 'infermiera', entrambi: 'entrambe',
  nemico: 'nemica', alleato: 'alleata', ladro: 'ladra', schiavo: 'schiava', poeta: 'poetessa', filosofo: 'filosofa', scrittore: 'scrittrice', autore: 'autrice', lettore: 'lettrice', venditore: 'venditrice',
  artigiano: 'artigiana', fidanzato: 'fidanzata', viaggiatore: 'viaggiatrice', campione: 'campionessa', allenatore: 'allenatrice', calciatore: 'calciatrice', inquilino: 'inquilina', coinquilino: 'coinquilina',
  proprietario: 'proprietaria', portinaio: 'portinaia', cittadino: 'cittadina', prigioniero: 'prigioniera', candidato: 'candidata', padrone: 'padrona', veterinario: 'veterinaria', ambasciatore: 'ambasciatrice',
  pensionato: 'pensionata', alunno: 'alunna', compagno: 'compagna', compositore: 'compositrice', ascoltatore: 'ascoltatrice', suonatore: 'suonatrice', invitato: 'invitata', sciatore: 'sciatrice',
  avvocato: 'avvocata', produttore: 'produttrice', spettatore: 'spettatrice', banchiere: 'banchiera', segretario: 'segretaria', tifoso: 'tifosa', ministro: 'ministra', svizzero: 'svizzera', detective: 'detective', regista: 'regista', pagano: 'pagana', santo: 'santa',
}

/** Feminine of an adjective, the same word when it doesn't change: nuovo → nuova, grande → grande. */
export const feminine = (word: string): string => FEMININE[word] ?? (INVARIABLE.has(word) ? word : word.replace(/o$/, 'a'))

type Extra = Partial<Record<'short' | 'vowel' | 'strong' | 'mps' | 'mpv', string>>
/** Words with forms of their own before a masculine noun: bel ragazzo, bell'uomo, bei fiori, begli occhi. */
const BEFORE_NOUN: Record<string, Extra> = {
  bello: { short: 'bel', vowel: "bell'", mps: 'bei', mpv: 'begli' }, buono: { short: 'buon' }, grande: { short: 'gran' }, santo: { short: 'san', vowel: "sant'" },
  quello: { short: 'quel', vowel: "quell'", mps: 'quei', mpv: 'quegli' }, questo: { vowel: "quest'" }, nessuno: { short: 'nessun', vowel: "nessun'" }, alcuno: { short: 'alcun' }, tutto: { vowel: "tutt'" }, quanto: { vowel: "quant'" },
}
/** The articles and their combinations: [feminine, plural, feminine plural, the others]. */
const DETERMINER: Record<string, [string, string, string, Extra?]> = {
  il: ['la', 'i', 'le', { vowel: "l'", strong: 'lo', mpv: 'gli' }], un: ['una', 'dei', 'delle', { vowel: "un'", strong: 'uno', mpv: 'degli' }],
  del: ['della', 'dei', 'delle', { vowel: "dell'", strong: 'dello', mpv: 'degli' }], al: ['alla', 'ai', 'alle', { vowel: "all'", strong: 'allo', mpv: 'agli' }],
  dal: ['dalla', 'dai', 'dalle', { vowel: "dall'", strong: 'dallo', mpv: 'dagli' }], nel: ['nella', 'nei', 'nelle', { vowel: "nell'", strong: 'nello', mpv: 'negli' }],
  sul: ['sulla', 'sui', 'sulle', { vowel: "sull'", strong: 'sullo', mpv: 'sugli' }],
  mio: ['mia', 'miei', 'mie'], tuo: ['tua', 'tuoi', 'tue'], suo: ['sua', 'suoi', 'sue'], nostro: ['nostra', 'nostri', 'nostre'], vostro: ['vostra', 'vostri', 'vostre'], loro: ['loro', 'loro', 'loro'],
  quello: ['quella', 'quelli', 'quelle'], questo: ['questa', 'questi', 'queste'], ogni: ['ogni', 'ogni', 'ogni'], due: ['due', 'due', 'due'],
}

/**
 * Words that answer "who?", "which one?" or "yes or no?" instead of describing: as a wrong option
 * for another word they are never believable, so only their own cards show them.
 */
export const FUNCTION_WORDS = new Set([...Object.keys(DETERMINER), 'non', 'dove', 'come', 'quando', 'perché', 'quanto', 'sì', 'no', 'ci', 'ne', 'che', 'chi', 'cosa', 'se', 'o', 'né', 'cui', 'altro', 'stesso', 'nessuno'])

/** The forms of an adjective or noun by slot, leaving out the ones equal to the word itself. */
export function adjectiveForms(word: string): [ItalianSlot, string][] {
  // A noun has a feminine only when it is a word of the language: figlio, figlia; never "libra" for libro.
  const noun = genders.has(word) && !Object.hasOwn(FEMININE, word)
  const fem = noun ? undefined : feminine(word)
  const [fs, mp, fp] = Object.hasOwn(DETERMINER, word) ? DETERMINER[word] : [fem, italianPlural(word, genderOf(word) ?? (word.endsWith('ista') ? 'm' : undefined)), fem && italianPlural(fem, 'f')]
  const extra: Extra = { ...DETERMINER[word]?.[3], ...BEFORE_NOUN[word] }
  const forms: [ItalianSlot, string | undefined][] = [
    ['it:a:fs', fs], ['it:a:mp', mp], ['it:a:fp', fp], ...Object.entries(extra).map(([k, f]): [ItalianSlot, string] => [`it:a:${k}`, f]),
  ]
  return forms.filter((f): f is [ItalianSlot, string] => f[1] !== undefined && f[1] !== word)
}

/** The participle and its agreement: andato, andata, andati, andate. */
export const participleForms = (participio: string): [ItalianSlot, string][] =>
  [['it:v:participio', participio], ...([['fs', 'a'], ['mp', 'i'], ['fp', 'e']] as const).map(([k, e]): [ItalianSlot, string] => [`it:v:participio:${k}`, participio.replace(/o$/, e)])]

const sameSpelling = (word: string) => word.toLowerCase().replace(/’/g, "'")

/** An expression that starts with a verb, split after it: "avere fame" → ["avere", "fame"]. */
export function verbAndRest(expression: string): [verb: string, rest: string] | null {
  const at = expression.indexOf(' ')
  return at > 0 && conjugate(expression.slice(0, at)) ? [expression.slice(0, at), expression.slice(at + 1)] : null
}

/** Which form of the lemma the answer is, or null when it is the lemma itself or another word. */
export function italianSlot(lemma: string, answer: string): ItalianSlot | null {
  const a = sameSpelling(answer)
  const base = lemma.toLowerCase()
  if (a === base) return null
  if (!Object.hasOwn(DETERMINER, base) && Object.hasOwn(ELIDED, a) && ELIDED[a].includes(base)) return 'it:short'
  // "avere fame": only the verb changes (ho fame, avevano fame).
  const split = verbAndRest(base)
  if (split) {
    if (!a.endsWith(` ${split[1]}`)) return null
    return italianSlot(split[0], a.slice(0, -split[1].length - 1))
  }
  const verb = conjugate(base)
  if (!verb) return adjectiveForms(base).find(([, f]) => f === a)?.[0] ?? null
  if (isReflexive(base)) {
    // The infinitive after another verb: "vorrei ____" → presentarmi; "mi voglio ____" → presentare.
    const person = reflexiveInfinitives(base).indexOf(a)
    if (person >= 0) return `it:v:infinito:${person}`
    if (a === bareVerb(base)) return 'it:v:infinito'
  }
  for (const tense of PERSONAL_TENSES) {
    const person = verb[tense].indexOf(a)
    if (person >= 0) return `it:v:${tense}:${person}`
  }
  const participle = participleForms(verb.participio).find(([, f]) => f === a)
  if (participle) return participle[0]
  if (a === verb.gerundio) return 'it:v:gerundio'
  const order = verb.imperativo.indexOf(a)
  if (order >= 0) return `it:v:imperativo:${order}`
  // A noun written like a verb: il piacere, i piaceri.
  return adjectiveForms(base).find(([, f]) => f === a)?.[0] ?? null
}

/** Another word in the same form, or null when it has none (an unknown verb, a noun with no plural). */
export function inItalianSlot(word: string, slot: ItalianSlot | null): string | null {
  const base = word.toLowerCase()
  if (!slot) return word
  if (slot === 'it:short') return shortForm(base) ?? null
  const [, kind, form, detail] = slot.split(':')
  if (kind === 'v') {
    const split = verbAndRest(word)
    if (split) {
      const changed = inItalianSlot(split[0], slot)
      return changed && `${changed} ${split[1]}`
    }
    const verb = conjugate(base)
    if (!verb) return null
    if (form === 'infinito') return isReflexive(base) && detail ? reflexiveInfinitives(base)[Number(detail)] : bareVerb(base)
    if (form === 'gerundio') return verb.gerundio
    if (form === 'participio') return participleForms(verb.participio).find(([s]) => s === slot)?.[1] ?? null
    return verb[form as PersonalTense | 'imperativo'][Number(detail)] ?? null
  }
  // A verb has no plural, unless it is also a noun: il piacere, i piaceri.
  if (COLLECTIVE.has(base) || PLURAL_ONLY.has(base) || (conjugate(base) && !genders.has(base))) return null
  const own = adjectiveForms(base).find(([s]) => s === slot)?.[1]
  if (own) return own
  // Where a feminine is asked (amica), a feminine noun already fits (donna); a masculine one with no feminine doesn't.
  if (genders.has(base) && form.startsWith('f')) return genderOf(base) === 'f' ? (form === 'fp' ? italianPlural(base) : word) : null
  // An adjective that doesn't change (grande) stays as it is.
  return word
}

const TENSE_PT: Record<string, string> = {
  presente: 'Presente', imperfetto: 'Imperfeito (imperfetto)', futuro: 'Futuro', condizionale: 'Condicional', congiuntivo: 'Subjuntivo (congiuntivo)',
  congiuntivoImperfetto: 'Subjuntivo imperfeito (congiuntivo imperfetto)',
}
const ENDING_PT: Record<string, string> = { fs: 'feminino', mp: 'plural', fp: 'feminino plural' }

/** The slot in Portuguese, for the tip after a wrong answer: "Presente, com io". */
export function slotText(slot: ItalianSlot | null): string {
  if (!slot) return 'a palavra como está no dicionário'
  if (slot === 'it:short') return 'Forma usada antes de vogal'
  const [, kind, form, detail] = slot.split(':')
  if (kind === 'v') {
    if (form === 'participio') return `Particípio${detail ? ` no ${ENDING_PT[detail]}` : ''}`
    if (form === 'gerundio') return 'Gerúndio'
    if (form === 'infinito') return 'Infinitivo'
    if (form === 'imperativo') return `Imperativo, com ${ORDER_PERSONS[Number(detail)]}`
    return `${TENSE_PT[form]}, com ${PERSONS[Number(detail)]}`
  }
  return {
    fs: 'Feminino', mp: 'Plural', fp: 'Feminino plural', short: 'Forma curta, antes do substantivo', vowel: 'Antes de vogal',
    strong: 'Antes de s + consoante, z, gn, ps', mps: 'Plural, antes do substantivo', mpv: 'Plural, antes de vogal, s + consoante ou z',
  }[form] ?? form
}

let forms: Set<string> | undefined
/** Every form of every verb of the course, to tell a missing accent from another form (parlo, parlò). */
export function isItalianVerbForm(word: string): boolean {
  forms ??= new Set(knownVerbs().flatMap((v) => {
    const c = conjugate(v)!
    // parlò, amò: the simple past, taught only in B2, is already another word.
    const past = v.endsWith('are') ? [`${v.slice(0, -3)}ò`] : []
    return [v, ...PERSONAL_TENSES.flatMap((t) => c[t]), ...c.imperativo, c.gerundio, ...participleForms(c.participio).map(([, f]) => f), ...past]
  }))
  return forms.has(word)
}

/** The gender of each noun of the course, filled as its cards are built (helpers.ts), and its number (null when it never changes: città). */
const genders = new Map<string, { gender: Gender; plural: boolean | null }>()
export function rememberGender(noun: string, gender: Gender) {
  const plural = italianPlural(noun, gender)
  genders.set(noun, { gender, plural: PLURAL_ONLY.has(noun) ? true : plural === noun ? null : false })
  if (plural !== noun && !genders.has(plural)) genders.set(plural, { gender: ODD_PLURAL.has(noun) ? 'f' : gender, plural: true })
}
/** Masculine nouns whose plural is feminine: l'uovo, le uova. */
const ODD_PLURAL = new Set(['sopracciglio', 'uovo', 'dito', 'braccio', 'labbro', 'ginocchio', 'osso', 'orecchio', 'paio', 'lenzuolo', 'centinaio', 'migliaio'])

/** The likely gender of a noun that is not in the course, from its ending: la stazione, la città; il giornale. */
export function guessGender(noun: string): Gender {
  const word = noun.toLowerCase().split(' ')[0]
  if (/(?:ma|ista)$/.test(word)) return 'm'
  return /(?:a|zione|sione|gione|tà|tù|ice|ie|udine|i)$/.test(word) ? 'f' : 'm'
}

export const isNoun = (word: string) => genders.has(word)
export const genderOf = (noun: string): Gender | undefined => genders.get(noun)?.gender

/** The definite article of a noun: il libro, lo zio, l'amico, la casa; i libri, gli zii, le case. */
export function theOf(noun: string, gender: Gender | undefined, plural = false): string {
  const start = startOf(noun)
  if (plural) return `${gender === 'f' ? 'le' : start === 'plain' ? 'i' : 'gli'} ${noun}`
  if (start === 'vowel') return `l'${noun}`
  return `${gender === 'f' ? 'la' : start === 'strong' ? 'lo' : 'il'} ${noun}`
}
/** The noun in the plural with its article: gli amici, le uova, and the odd one out, gli dei. */
export const thePlural = (noun: string, gender: Gender | undefined): string => noun === 'dio' ? 'gli dei' : theOf(italianPlural(noun, gender), ODD_PLURAL.has(noun) ? 'f' : gender, true)

/** The noun with un, uno, una or un', which show the gender that "l'" hides. */
export function withArticle(noun: string, gender: Gender | undefined): string {
  if (PLURAL_ONLY.has(noun)) return theOf(noun, gender, true)
  const start = startOf(noun)
  if (gender === 'f') return start === 'vowel' ? `un'${noun}` : `una ${noun}`
  return `${start === 'strong' ? 'uno' : 'un'} ${noun}`
}

const ARTICLE = /^(il|lo|la|i|gli|le|un|uno|una) (.+)$|^(l'|un') ?(.+)$/
const FEMININE_ARTICLE = new Set(['la', 'le', 'una', "un'"])
const PLURAL_ARTICLE = new Set(['i', 'gli', 'le'])

/**
 * An article typed before the noun: "la casa" for "casa". Null when there is none; otherwise the noun
 * and how that article fits: right, of the right gender in the wrong form (il studente, un amica), or
 * of the other gender or number (il casa).
 */
export function withoutArticle(typed: string): { word: string; fits: 'right' | 'form' | 'gender' } | null {
  const m = typed.match(ARTICLE)
  if (!m) return null
  const [article, word] = [m[1] ?? m[3], m[2] ?? m[4]]
  const noun = genders.get(word)
  if (!noun) return { word, fits: 'right' }
  const plural = PLURAL_ARTICLE.has(article)
  const right = plural ? [theOf(word, noun.gender, true)] : [theOf(word, noun.gender), withArticle(word, noun.gender)]
  if (noun.plural !== null && plural !== noun.plural) return { word, fits: 'gender' }
  if (right.includes(`${article}${article.endsWith("'") ? '' : ' '}${word}`)) return { word, fits: 'right' }
  // "un amica": only the apostrophe is missing. Any other article of the other gender is a mistake of gender.
  const apostrophe = article.startsWith('un') && startOf(word) === 'vowel' && article !== 'una' && article !== 'uno'
  return { word, fits: article === "l'" || apostrophe || FEMININE_ARTICLE.has(article) === (noun.gender === 'f') ? 'form' : 'gender' }
}
