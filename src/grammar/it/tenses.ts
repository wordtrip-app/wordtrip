import { conjugate, type Conjugation } from '../../content/it/verbs.ts'
import { conditional, imperfect, subjunctive } from '../es/portuguese.ts'
import type { GrammarQuestion, TopicInfo } from '../exercises.ts'
import { estar, future, gerund, past, present, type Person } from '../portuguese.ts'

// The verb tenses of the Italian course. As in the other ones, a question is a time marker, a
// person and a verb with something after it ("Ieri mia sorella ____ il pane."), so a single tense
// fits. io, tu, noi and voi are not in the sentence, because Italian drops them: the hint tells the
// person. The wrong options are the usual mistakes of a Brazilian: "parlamo", "ho andato", "sono mangiando".

export type ItalianTense = 'presente' | 'presente-irregolare' | 'stare-gerundio' | 'passato-prossimo' | 'passato-prossimo-essere' | 'imperfetto' | 'futuro'
  | 'imperativo' | 'condizionale' | 'congiuntivo' | 'congiuntivo-imperfetto'

export const ITALIAN_TOPICS: (TopicInfo & { id: ItalianTense })[] = [
  { id: 'presente', label: 'Presente regular', icon: '🔁', rule: 'Troque o final do verbo: parlo, parli, parla, parliamo, parlate, parlano. Em -ere e -ire: prendo, prendi, prende, prendiamo, prendete (dormite), prendono. O noi termina sempre em -iamo: parliamo, nunca "parlamo".' },
  { id: 'presente-irregolare', label: 'Presente que muda', icon: '🌀', rule: 'Os mais usados mudam: faccio, fai, fa; vado, vai, va; vengo, vieni, viene; bevo, esco. E muitos em -ire ganham -isc- quando a força cai no final: finisco, finisci, finisce, finiscono, mas finiamo e finite.' },
  { id: 'stare-gerundio', label: 'Agora: sto mangiando', icon: '▶️', rule: 'Igual ao "estou comendo": stare no presente + gerúndio. Sto, stai, sta, stiamo, state, stanno + parlando, prendendo, dormendo. Com essere não existe: nada de "sono mangiando".' },
  { id: 'passato-prossimo', label: 'Passado: ho mangiato', icon: '⏪', rule: 'O passado da conversa: avere no presente + particípio. Ho mangiato = eu comi. -are → -ato, -ere → -uto, -ire → -ito. Irregulares: fatto, preso, messo, visto, letto, scritto, bevuto, detto, aperto.' },
  { id: 'passato-prossimo-essere', label: 'Passado com essere: è andata', icon: '🚶', rule: 'Verbos de ir, vir, chegar, sair, ficar e cair usam essere, e o particípio combina com a pessoa: lui è andato, lei è andata, loro sono andati, loro sono andate (só mulheres).' },
  { id: 'imperfetto', label: 'Imperfeito: prima mangiavo', icon: '📼', rule: 'Hábitos e cenas do passado, como o "eu comia". Tire o -re e ponha -vo, -vi, -va, -vamo, -vate, -vano: parlavo, prendevo, dormivo. Fogem: ero (essere), facevo, bevevo, dicevo.' },
  { id: 'futuro', label: 'Futuro: domani mangerò', icon: '🔮', rule: 'Base do infinitivo + -ò, -ai, -à, -emo, -ete, -anno; em -are, o a vira e: parlerò. Irregulares: sarò, avrò, farò, andrò, verrò, vedrò, berrò. Na conversa, o presente também serve: domani vado al mare.' },
  { id: 'imperativo', label: 'Pedidos e ordens: prendi, prenda', icon: '📣', rule: 'Com tu: -are termina em -a (guarda!), os outros em -i (prendi!, dormi!). Com Lei troca: guardi, prenda, dorma. Para proibir com tu, non + infinitivo: non guardare!' },
  { id: 'condizionale', label: 'Condicional: mangerei', icon: '💭', rule: 'O que você faria: a base do futuro + -ei, -esti, -ebbe, -emmo, -este, -ebbero. Mangerei, avrei, farei, andrei. Cuidado com a letra dobrada: mangeremo = comeremos, mangeremmo = comeríamos. É também o jeito educado de pedir: vorrei.' },
  { id: 'congiuntivo', label: 'Subjuntivo: penso che sia', icon: '🌠', rule: 'Depois de è importante che, voglio che e também de penso che e credo che. Sai do presente de io: prendo → prenda, vengo → venga, finisco → finisca, igual para io, tu e lui. Loro ganha -no: vengano. Irregulares: sia, abbia, vada, faccia.' },
  { id: 'congiuntivo-imperfetto', label: 'Se eu fizesse: se facessi', icon: '🪄', rule: 'O "se eu comesse": -ssi, -ssi, -sse, -ssimo, -ste, -ssero no lugar do -re: parlassi, prendessi, dormissi. Irregulares: fossi, facessi, stessi, dessi. Depois do se nunca vem o condicional: se avessi, não "se avrei".' },
]

/** Italian verb, what comes after it, then the same in Portuguese. */
type Action = [verb: string, rest: string, ptVerb: string, ptRest: string]

const REGULAR: Action[] = [
  ['lavorare', 'in centro', 'trabalhar', 'no centro'], ['mangiare', 'il pane fresco', 'comer', 'o pão fresco'], ['viaggiare', 'in treno', 'viajar', 'de trem'], ['studiare', 'in biblioteca', 'estudar', 'na biblioteca'],
  ['cucinare', 'per la famiglia', 'cozinhar', 'para a família'], ['parlare', 'con i vicini', 'falar', 'com os vizinhos'], ['camminare', 'nel parco', 'caminhar', 'no parque'], ['ascoltare', 'la radio', 'escutar', 'o rádio'],
  ['cantare', 'sotto la doccia', 'cantar', 'no chuveiro'], ['ballare', 'in piazza', 'dançar', 'na praça'], ['guardare', 'un film', 'assistir', 'a um filme'], ['preparare', 'la cena', 'preparar', 'o jantar'],
  ['lavare', 'i piatti', 'lavar', 'a louça'], ['visitare', 'il museo', 'visitar', 'o museu'], ['aiutare', 'i turisti', 'ajudar', 'os turistas'], ['cercare', 'un albergo', 'procurar', 'um hotel'],
  ['comprare', 'il formaggio', 'comprar', 'o queijo'], ['pagare', 'il conto', 'pagar', 'a conta'], ['prenotare', 'un tavolo', 'reservar', 'uma mesa'], ['dormire', 'fino a tardi', 'dormir', 'até tarde'],
  ['aprire', 'la finestra', 'abrir', 'a janela'], ['chiudere', 'la porta', 'fechar', 'a porta'], ['prendere', "l'autobus", 'pegar', 'o ônibus'], ['scrivere', 'una lettera', 'escrever', 'uma carta'],
  ['leggere', 'il giornale', 'ler', 'o jornal'], ['vendere', 'la frutta', 'vender', 'frutas'], ['mettere', 'il sale', 'pôr', 'o sal'], ['vedere', 'il mare', 'ver', 'o mar'], ['seguire', 'la guida', 'seguir', 'o guia'],
]
const CHANGING: Action[] = [
  ['avere', 'pazienza', 'ter', 'paciência'], ['fare', 'la spesa', 'fazer', 'as compras'], ['bere', 'un caffè', 'beber', 'um café'], ['dire', 'la verità', 'dizer', 'a verdade'], ['tenere', 'le chiavi', 'guardar', 'as chaves'],
  ['finire', 'il lavoro', 'terminar', 'o trabalho'], ['pulire', 'la cucina', 'limpar', 'a cozinha'], ['preferire', 'il tè', 'preferir', 'o chá'], ['spedire', 'un pacco', 'enviar', 'um pacote'], ['scegliere', 'un dolce', 'escolher', 'um doce'],
]
/** The verbs whose past uses essere. */
const MOVING: Action[] = [
  ['andare', 'al mercato', 'ir', 'ao mercado'], ['venire', 'in treno', 'vir', 'de trem'], ['uscire', 'con gli amici', 'sair', 'com os amigos'], ['partire', 'a mezzogiorno', 'partir', 'ao meio-dia'], ['arrivare', 'presto', 'chegar', 'cedo'],
  ['tornare', 'a casa', 'voltar', 'para casa'], ['restare', 'in albergo', 'ficar', 'no hotel'], ['entrare', 'nel museo', 'entrar', 'no museu'], ['salire', 'sulla torre', 'subir', 'na torre'],
]
const WITH_AVERE = [...REGULAR, ...CHANGING]
const ALL_CHANGING = [...CHANGING, ...MOVING.filter(([v]) => ['andare', 'venire', 'uscire', 'salire'].includes(v))]
const ALL = [...REGULAR, ...CHANGING, ...MOVING]
/** Things that take a while, so they can be happening right now. */
const LASTING = ALL.filter(([v]) => !['avere', 'preferire', 'tenere', 'restare', 'partire', 'andare', 'venire', 'vedere', 'arrivare', 'entrare'].includes(v))

/** `person` counts io, tu, lui, noi, voi, loro. `agrees`: the ending of the participle after essere. */
interface Subject { it: string; pt: string; person: number; ptPerson: Person; agrees?: 'o' | 'a' | 'i' | 'e' }

const SUBJECTS: Subject[] = [
  { it: 'io', pt: 'eu', person: 0, ptPerson: 'eu' }, { it: 'tu', pt: 'você', person: 1, ptPerson: 'ele' }, { it: 'noi', pt: 'nós', person: 3, ptPerson: 'nos' }, { it: 'voi', pt: 'vocês', person: 4, ptPerson: 'eles' },
  { it: 'Marco', pt: 'o Marco', person: 2, ptPerson: 'ele', agrees: 'o' }, { it: 'Giulia', pt: 'a Giulia', person: 2, ptPerson: 'ele', agrees: 'a' }, { it: 'mia sorella', pt: 'a minha irmã', person: 2, ptPerson: 'ele', agrees: 'a' },
  { it: 'i miei amici', pt: 'os meus amigos', person: 5, ptPerson: 'eles', agrees: 'i' }, { it: 'le mie cugine', pt: 'as minhas primas', person: 5, ptPerson: 'eles', agrees: 'e' },
]
/** Only the subjects whose gender is written: with io, tu, noi and voi it depends on who is speaking. */
const WITH_GENDER = SUBJECTS.filter((x) => x.agrees !== undefined)
/** io, tu, noi and voi are left out of the sentence. */
const isPronoun = (x: Subject) => x.agrees === undefined

type Generated = Exclude<ItalianTense, 'imperativo'>

/** How the sentence starts, which decides the tense, and its Portuguese. */
const MARKERS: Record<Generated, [string, string][]> = {
  presente: [['Ogni giorno', 'Todos os dias'], ['Di solito', 'Normalmente'], ['La domenica', 'Aos domingos'], ['Il sabato', 'Aos sábados']],
  'presente-irregolare': [['Ogni giorno', 'Todos os dias'], ['Di solito', 'Normalmente'], ['Il sabato', 'Aos sábados'], ['La mattina', 'De manhã']],
  'stare-gerundio': [['In questo momento', 'Neste momento'], ['Adesso', 'Agora']],
  'passato-prossimo': [['Ieri', 'Ontem'], ['Ieri sera', 'Ontem à noite'], ['La settimana scorsa', 'Na semana passada'], ['Due giorni fa', 'Há dois dias']],
  'passato-prossimo-essere': [['Ieri', 'Ontem'], ['Ieri sera', 'Ontem à noite'], ['La settimana scorsa', 'Na semana passada'], ['Due giorni fa', 'Há dois dias']],
  imperfetto: [['Prima', 'Antes'], ['A quei tempi', 'Naquele tempo'], ['Ogni estate', 'Todo verão']],
  futuro: [['Domani', 'Amanhã'], ['Un giorno', 'Um dia'], ["L'anno prossimo", 'No ano que vem']],
  condizionale: [['Con più tempo', 'Com mais tempo'], ['In un mondo ideale', 'Num mundo ideal'], ['In quel caso', 'Nesse caso']],
  congiuntivo: [['È importante che', 'É importante que'], ['È meglio che', 'É melhor que'], ['È possibile che', 'É possível que']],
  'congiuntivo-imperfetto': [['Sarebbe bello se', 'Seria bom se'], ['Sarebbe meglio se', 'Seria melhor se'], ['Sarebbe strano se', 'Seria estranho se']],
}
/** In the subjunctive io, tu and lui share the form, so the pronoun stays in the sentence. */
const SHOWS_PRONOUN = new Set<ItalianTense>(['congiuntivo', 'congiuntivo-imperfetto'])

const AVERE = conjugate('avere')!.presente
const ESSERE = conjugate('essere')!.presente
const STARE = conjugate('stare')!.presente
const FUTURE_ENDINGS = ['ò', 'ai', 'à', 'emo', 'ete', 'anno']
const REGULAR_ENDINGS: Record<string, string[]> = { are: ['o', 'i', 'a', 'amo', 'ate', 'ano'], ere: ['o', 'i', 'e', 'emo', 'ete', 'ono'], ire: ['o', 'i', 'e', 'imo', 'ite', 'ono'] }

/** The verb as if it changed nothing, with the noi of Portuguese: "parlamo", "veno", "finono". */
const asRegular = (verb: string, p: number) => verb.slice(0, -3) + REGULAR_ENDINGS[verb.slice(-3)][p]
/** Regular participle, even when the verb has its own: prendere → "prenduto". */
/** The participle a learner would guess: prenduto. veduto and perduto really exist, so those verbs take another mistake. */
const regularParticiple = (verb: string) => ['vedere', 'perdere'].includes(verb) ? `${verb.slice(0, -3)}ito` : verb.slice(0, -3) + { are: 'ato', ere: 'uto', ire: 'ito' }[verb.slice(-3) as 'are']

/** The right form and the wrong ones, the most tempting first. */
function formsFor(topic: Generated, verb: string, { person: p, agrees = 'o' }: Subject): { right: string; wrong: string[] } {
  const f = conjugate(verb) as Conjugation
  /** Another person of the same tense: tu for lui, and lui for everyone else. */
  const other = p === 2 ? 1 : 2
  const infinitive = verb.slice(0, -1)
  switch (topic) {
    case 'presente': return { right: f.presente[p], wrong: [asRegular(verb, p), f.presente[other], f.presente[p === 4 ? 3 : 4], verb] }
    case 'presente-irregolare': return { right: f.presente[p], wrong: [asRegular(verb, p), f.presente[other], f.presente[p === 3 ? 4 : 3], verb] }
    case 'stare-gerundio': return { right: `${STARE[p]} ${f.gerundio}`, wrong: [`${ESSERE[p]} ${f.gerundio}`, `${STARE[p]} ${verb}`] }
    case 'passato-prossimo': return { right: `${AVERE[p]} ${f.participio}`, wrong: [`${ESSERE[p]} ${f.participio}`, `${AVERE[p]} ${regularParticiple(verb)}`, `${AVERE[p]} ${verb}`] }
    case 'passato-prossimo-essere': {
      const agreed = (e: string) => f.participio.replace(/o$/, e)
      return { right: `${ESSERE[p]} ${agreed(agrees)}`, wrong: [`${AVERE[p]} ${f.participio}`, `${ESSERE[p]} ${agreed(agrees === 'o' ? 'a' : 'o')}`] }
    }
    case 'imperfetto': return { right: f.imperfetto[p], wrong: [f.imperfetto[other], f.presente[p], f.condizionale[p]] }
    case 'futuro': return { right: f.futuro[p], wrong: [infinitive + FUTURE_ENDINGS[p], f.condizionale[p], f.futuro[other]] }
    case 'condizionale': return { right: f.condizionale[p], wrong: [f.futuro[p], f.imperfetto[p], f.condizionale[other]] }
    case 'congiuntivo': return { right: f.congiuntivo[p], wrong: [f.presente[p], verb, f.futuro[p]] }
    case 'congiuntivo-imperfetto': return { right: f.congiuntivoImperfetto[p], wrong: [f.condizionale[p], f.imperfetto[p]] }
  }
}

/** falar → falasse, ter → tivesse: from the past of eles (falaram, tiveram). */
function pastSubjunctive(verb: string, person: Person): string {
  const stem = past(verb, 'eles').slice(0, -3)
  if (person !== 'nos') return stem + (person === 'eles' ? 'ssem' : 'sse')
  const closed = verb.endsWith('er') && !past(verb, 'eles').startsWith('tiv')
  return stem.replace(/[aeií]$/, (v) => ({ a: 'á', e: closed ? 'ê' : 'é', i: 'í', í: 'í' })[v]!) + 'ssemos'
}

function portuguese(topic: Generated, verb: string, p: Person): string {
  switch (topic) {
    case 'presente': case 'presente-irregolare': return present(verb, p)
    case 'stare-gerundio': return `${estar(p)} ${gerund(verb)}`
    case 'futuro': return future(verb, p)
    case 'passato-prossimo': case 'passato-prossimo-essere': return past(verb, p)
    case 'imperfetto': return imperfect(verb, p)
    case 'congiuntivo': return subjunctive(verb, p)
    case 'congiuntivo-imperfetto': return pastSubjunctive(verb, p)
    case 'condizionale': return conditional(verb, p)
  }
}

const ACTIONS: Record<Generated, Action[]> = {
  presente: REGULAR, 'presente-irregolare': ALL_CHANGING, 'stare-gerundio': LASTING, 'passato-prossimo': WITH_AVERE, 'passato-prossimo-essere': MOVING, imperfetto: ALL, futuro: ALL,
  // The verbs in -are look like the present: che tu parli.
  condizionale: ALL, congiuntivo: ALL.filter(([v]) => !v.endsWith('are') || v === 'fare' || v === 'andare'), 'congiuntivo-imperfetto': ALL,
}

type Rng = () => number
const pick = <T,>(rng: Rng, items: readonly T[]): T => items[Math.floor(rng() * items.length)]

function shuffle<T>(rng: Rng, items: T[]): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Two wrong options besides the answer, always different from it and from each other. */
const optionsFor = (rng: Rng, answer: string, wrong: string[]) => shuffle(rng, [answer, ...[...new Set(wrong)].filter((w) => w !== answer).slice(0, 2)])

/** Nobody asks the others not to do these: "don't tell the truth today". */
const GOOD_ADVICE = new Set(['avere', 'dire', 'seguire', 'aiutare', 'studiare', 'pulire', 'vedere', 'tenere', 'preferire', 'visitare'])
/** Orders that make no sense ("see the sea, please"). */
const NO_ORDER = new Set(['vedere', 'preferire', 'partire'])
/** Verbs with two orders for tu (fa' and fai, va' and vai), which would make two options right. */
const TWO_ORDERS = new Set(['fare', 'andare', 'dire'])

/** "Paolo, ____ la porta, per favore." with tu, Lei or a negative. */
function order(rng: Rng): GrammarQuestion {
  const kind = pick(rng, ['tu', 'Lei', 'non'] as const)
  const [verb, rest, ptVerb, ptRest] = pick(rng, ALL.filter(([v]) => !NO_ORDER.has(v) && !(kind === 'non' && GOOD_ADVICE.has(v)) && !(kind === 'tu' && TWO_ORDERS.has(v))))
  const f = conjugate(verb)!
  const [tu, lei] = f.imperativo
  const answer = kind === 'tu' ? tu : kind === 'Lei' ? lei : `non ${verb}`
  const wrong = kind === 'tu' ? [lei, f.presente[2], verb, f.presente[4]] : kind === 'Lei' ? [tu, f.presente[2], verb] : [`non ${tu}`, `no ${verb}`]
  const text = kind === 'Lei' ? `Signora, ____ ${rest}, per favore.` : kind === 'non' ? `Paolo, ____ ${rest} oggi.` : `Paolo, ____ ${rest}, per favore.`
  const pt = subjunctive(ptVerb, 'ele')
  const full = text.replace('____', answer)
  return {
    topic: 'imperativo', choiceOnly: false, text, hint: `(${verb} = ${ptVerb}) · ${kind === 'non' ? 'não faça, com tu' : `com ${kind}`}`, answer, accepted: [answer], options: optionsFor(rng, answer, wrong),
    full, translation: kind === 'Lei' ? `Senhora, ${pt} ${ptRest}, por favor.` : kind === 'non' ? `Paolo, não ${pt} ${ptRest} hoje.` : `Paolo, ${pt} ${ptRest}, por favor.`,
  }
}

export function makeItalianQuestion(topic: ItalianTense, rng: Rng = Math.random): GrammarQuestion {
  if (topic === 'imperativo') return order(rng)
  const [verb, rest, ptVerb, ptRest] = pick(rng, ACTIONS[topic])
  const subject = pick(rng, topic === 'passato-prossimo-essere' ? WITH_GENDER : SUBJECTS)
  const [marker, markerPt] = pick(rng, MARKERS[topic])
  const { right: answer, wrong } = formsFor(topic, verb, subject)
  const hidden = isPronoun(subject) && !SHOWS_PRONOUN.has(topic)
  const text = `${marker} ${hidden ? '' : `${subject.it} `}____ ${rest}.`
  return {
    topic, choiceOnly: false, text, hint: `(${verb} = ${ptVerb})${hidden ? ` · com ${subject.it}` : ''}`, answer, accepted: [answer], options: optionsFor(rng, answer, wrong),
    full: text.replace('____', answer), translation: `${markerPt} ${subject.pt} ${portuguese(topic, ptVerb, subject.ptPerson)} ${ptRest}.`,
  }
}
