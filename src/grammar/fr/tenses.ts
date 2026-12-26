import { elides, shortForm } from '../../content/fr/elision.ts'
import { conjugate, type Conjugation } from '../../content/fr/verbs.ts'
import { conditional, imperfect, subjunctive } from '../es/portuguese.ts'
import type { GrammarQuestion, TopicInfo } from '../exercises.ts'
import { future, past, present, type Person } from '../portuguese.ts'

// The verb tenses of the French course. As in the Spanish one, a question is a time marker, a
// person and a verb with something after it ("Hier, elle ____ du pain."), so a single tense fits.
// The wrong options are the usual mistakes of a Brazilian: "je suis mangé", "elle a arrivé", "non mange".
// With je the pronoun is part of the answer, because it changes with the verb: je mange, j'habite.

export type FrenchTense = 'present' | 'present-irregular' | 'negation' | 'futur-proche' | 'passe-compose' | 'passe-compose-etre' | 'imparfait' | 'futur'
  | 'imperatif' | 'subjonctif' | 'conditionnel'

export const FRENCH_TOPICS: (TopicInfo & { id: FrenchTense })[] = [
  { id: 'present', label: 'Presente regular (-er)', icon: '🔁', rule: 'Tire o -er e ponha o final: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. Parle, parles e parlent têm o mesmo som. Serve também para o que acontece agora: je mange = eu como e estou comendo.' },
  { id: 'present-irregular', label: 'Presente que muda', icon: '🌀', rule: 'Os verbos mais usados mudam: je fais, vous faites, ils font; je prends, nous prenons, ils prennent; je vais, nous allons, ils vont. Em geral, je e tu terminam em -s e il em -t ou -d (je dors, il dort).' },
  { id: 'negation', label: 'Negativa: ne… pas', icon: '🚫', rule: 'O verbo vai no meio: je ne parle pas, elle n\'habite pas ici. Depois de pas, du, de la, un e une viram de: je ne mange pas de pain. Na fala, o ne some: "je mange pas". Você vai ouvir, mas escreva o ne.' },
  { id: 'futur-proche', label: 'Futuro com aller', icon: '🗓️', rule: 'Igual ao "vou comer" do português: aller no presente + verbo inteiro, sem nada no meio. Je vais manger, tu vas manger, il va manger, nous allons, vous allez, ils vont.' },
  { id: 'passe-compose', label: 'Passado: j\'ai mangé', icon: '⏪', rule: 'O passado da conversa: avoir no presente + particípio. J\'ai mangé = eu comi. -er → -é (mangé), -ir → -i (fini), -re → -u (vendu). Irregulares: fait, pris, mis, vu, lu, bu, eu, dit, écrit, ouvert.' },
  { id: 'passe-compose-etre', label: 'Passado com être: elle est allée', icon: '🚶', rule: 'Verbos de ir, vir, chegar, sair, ficar e cair usam être, e o particípio combina com a pessoa: il est allé, elle est allée, ils sont allés, elles sont allées. São uns quinze: aller, venir, arriver, partir, entrer, sortir, rentrer, rester, tomber, naître, mourir…' },
  { id: 'imparfait', label: 'Imperfeito: avant, je mangeais', icon: '📼', rule: 'Hábitos e cenas do passado. Pegue o nous do presente, tire o -ons e ponha -ais, -ais, -ait, -ions, -iez, -aient: nous prenons → je prenais. Só être foge: j\'étais.' },
  { id: 'futur', label: 'Futuro: demain, je mangerai', icon: '🔮', rule: 'Verbo inteiro + -ai, -as, -a, -ons, -ez, -ont (o -e de -re cai: prendrai). Irregulares: j\'aurai, je serai, je ferai, j\'irai, je viendrai, je verrai. Na fala, aller + verbo é mais comum.' },
  { id: 'imperatif', label: 'Pedidos e ordens: mange, mangez', icon: '📣', rule: 'O presente sem o pronome: prends, prenez. Com tu, os verbos em -er e aller perdem o -s: mange, va. Com vous, serve para o senhor, a senhora e vocês: mangez. Negativa: ne mange pas.' },
  { id: 'subjonctif', label: 'Subjuntivo: il faut que…', icon: '🌠', rule: 'Depois de il faut que, je veux que e il est important que. Pegue o ils do presente, tire o -ent e ponha -e, -es, -e, -ions, -iez, -ent: que je prenne, que tu dormes. Irregulares: que je fasse, que j\'aille, que j\'aie, que je sois.' },
  { id: 'conditionnel', label: 'Condicional: je mangerais', icon: '💭', rule: 'O que você faria: a base do futuro + os finais do imperfeito (-ais, -ais, -ait, -ions, -iez, -aient). Je mangerais, j\'aurais, je ferais, j\'irais. É também o jeito educado de pedir: je voudrais.' },
]

/** French verb, what comes after it, then the same in Portuguese. */
type Action = [verb: string, rest: string, ptVerb: string, ptRest: string]

const REGULAR: Action[] = [
  ['travailler', 'au centre-ville', 'trabalhar', 'no centro'], ['manger', 'du pain', 'comer', 'pão'], ['voyager', 'en train', 'viajar', 'de trem'], ['étudier', 'à la bibliothèque', 'estudar', 'na biblioteca'],
  ['cuisiner', 'pour la famille', 'cozinhar', 'para a família'], ['parler', 'avec les voisins', 'falar', 'com os vizinhos'], ['marcher', 'dans le parc', 'caminhar', 'no parque'], ['écouter', 'la radio', 'escutar', 'o rádio'],
  ['chanter', 'sous la douche', 'cantar', 'no chuveiro'], ['danser', 'sur la place', 'dançar', 'na praça'], ['regarder', 'un film', 'assistir', 'a um filme'], ['préparer', 'le dîner', 'preparar', 'o jantar'],
  ['laver', 'la vaisselle', 'lavar', 'a louça'], ['visiter', 'le musée', 'visitar', 'o museu'], ['aider', 'les touristes', 'ajudar', 'os turistas'], ['chercher', 'un hôtel', 'procurar', 'um hotel'],
  ['fermer', 'la porte', 'fechar', 'a porta'], ['jouer', 'au foot', 'jogar', 'futebol'], ['commander', 'un café', 'pedir', 'um café'], ['raconter', 'une histoire', 'contar', 'uma história'],
  ['montrer', 'le chemin', 'mostrar', 'o caminho'], ['oublier', 'les clés', 'esquecer', 'as chaves'], ['garer', 'le minibus', 'estacionar', 'o micro-ônibus'], ['réserver', 'une table', 'reservar', 'uma mesa'],
]
const CHANGING: Action[] = [
  ['avoir', 'de la patience', 'ter', 'paciência'], ['faire', 'les courses', 'fazer', 'as compras'], ['dormir', 'dans le minibus', 'dormir', 'no micro-ônibus'], ['prendre', 'le métro', 'pegar', 'o metrô'],
  ['mettre', 'la table', 'pôr', 'a mesa'], ['boire', 'de l\'eau', 'beber', 'água'], ['lire', 'un livre', 'ler', 'um livro'], ['écrire', 'une lettre', 'escrever', 'uma carta'], ['ouvrir', 'la fenêtre', 'abrir', 'a janela'],
  ['finir', 'le travail', 'terminar', 'o trabalho'], ['choisir', 'un dessert', 'escolher', 'uma sobremesa'], ['attendre', 'le bus', 'esperar', 'o ônibus'], ['vendre', 'des fruits', 'vender', 'frutas'],
  ['conduire', 'avec prudence', 'dirigir', 'com cuidado'], ['dire', 'la vérité', 'dizer', 'a verdade'], ['voir', 'la mer', 'ver', 'o mar'], ['répondre', 'au téléphone', 'atender', 'o telefone'],
  ['suivre', 'le guide', 'seguir', 'o guia'], ['recevoir', 'un message', 'receber', 'uma mensagem'], ['apprendre', 'le français', 'aprender', 'francês'], ['envoyer', 'une photo', 'enviar', 'uma foto'], ['acheter', 'du fromage', 'comprar', 'queijo'],
]
/** The verbs whose past uses être. */
const MOVING: Action[] = [
  ['aller', 'au marché', 'ir', 'ao mercado'], ['venir', 'en train', 'vir', 'de trem'], ['sortir', 'avec des amis', 'sair', 'com amigos'], ['partir', 'à midi', 'partir', 'ao meio-dia'], ['arriver', 'tôt', 'chegar', 'cedo'],
  ['rentrer', 'à la maison', 'voltar', 'para casa'], ['rester', 'à l\'hôtel', 'ficar', 'no hotel'], ['entrer', 'dans le musée', 'entrar', 'no museu'], ['passer', 'par Bordeaux', 'passar', 'por Bordeaux'],
]
const WITH_AVOIR = [...REGULAR, ...CHANGING]
const ALL_CHANGING = [...CHANGING, ...MOVING.filter(([v]) => !/er$/.test(v) || v === 'aller')]
const ALL = [...REGULAR, ...CHANGING, ...MOVING]

/** `person` counts je, tu, il, nous, vous, ils. `agrees`: what the participle gains after être. */
interface Subject { fr: string; pt: string; person: number; ptPerson: Person; agrees?: '' | 'e' | 's' | 'es' }

const SUBJECTS: Subject[] = [
  { fr: 'je', pt: 'eu', person: 0, ptPerson: 'eu' }, { fr: 'tu', pt: 'você', person: 1, ptPerson: 'ele' }, { fr: 'il', pt: 'ele', person: 2, ptPerson: 'ele', agrees: '' },
  { fr: 'elle', pt: 'ela', person: 2, ptPerson: 'ele', agrees: 'e' }, { fr: 'on', pt: 'a gente', person: 2, ptPerson: 'ele' }, { fr: 'nous', pt: 'nós', person: 3, ptPerson: 'nos' },
  { fr: 'vous', pt: 'vocês', person: 4, ptPerson: 'eles' }, { fr: 'ils', pt: 'eles', person: 5, ptPerson: 'eles', agrees: 's' }, { fr: 'mes amis', pt: 'os meus amigos', person: 5, ptPerson: 'eles', agrees: 's' },
  { fr: 'ma sœur', pt: 'a minha irmã', person: 2, ptPerson: 'ele', agrees: 'e' }, { fr: 'mes sœurs', pt: 'as minhas irmãs', person: 5, ptPerson: 'eles', agrees: 'es' },
]
/** Only the subjects whose gender is written: je, tu, nous and vous depend on who is speaking. */
const WITH_GENDER = SUBJECTS.filter((x) => x.agrees !== undefined)

type Generated = Exclude<FrenchTense, 'imperatif'>

/** How the sentence starts, which decides the tense, and its Portuguese. */
const MARKERS: Record<Generated, [string, string][]> = {
  present: [['Tous les jours,', 'Todos os dias,'], ['D\'habitude,', 'Normalmente,'], ['Le dimanche,', 'Aos domingos,'], ['En ce moment,', 'No momento,']],
  'present-irregular': [['Tous les jours,', 'Todos os dias,'], ['D\'habitude,', 'Normalmente,'], ['Le samedi,', 'Aos sábados,'], ['En ce moment,', 'No momento,']],
  negation: [['Le dimanche,', 'Aos domingos,'], ['En général,', 'Em geral,'], ['Le matin,', 'De manhã,']],
  'futur-proche': [['Ce soir,', 'Hoje à noite,'], ['Ce week-end,', 'Neste fim de semana,'], ['Tout à l\'heure,', 'Daqui a pouco,']],
  'passe-compose': [['Hier,', 'Ontem,'], ['Hier soir,', 'Ontem à noite,'], ['La semaine dernière,', 'Na semana passada,'], ['Il y a deux jours,', 'Há dois dias,']],
  'passe-compose-etre': [['Hier,', 'Ontem,'], ['Hier soir,', 'Ontem à noite,'], ['La semaine dernière,', 'Na semana passada,'], ['Il y a deux jours,', 'Há dois dias,']],
  imparfait: [['Avant,', 'Antes,'], ['À cette époque,', 'Naquela época,'], ['À l\'époque du lycée,', 'Na época da escola,']],
  futur: [['Demain,', 'Amanhã,'], ['Un jour,', 'Um dia,'], ['L\'année prochaine,', 'No ano que vem,']],
  subjonctif: [['Il faut que', 'É preciso que'], ['Il est important que', 'É importante que'], ['Il est possible que', 'É possível que']],
  conditionnel: [['Avec plus de temps,', 'Com mais tempo,'], ['Avec plus d\'argent,', 'Com mais dinheiro,'], ['Dans ce cas,', 'Nesse caso,']],
}

const AVOIR = conjugate('avoir')!.present
const ETRE = conjugate('être')!.present
const ALLER = conjugate('aller')!.present
const FUTURE_ENDINGS = ['ai', 'as', 'a', 'ons', 'ez', 'ont']
const PAST_ENDINGS = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient']

/** "ne" or "je" before the next word, shortened when it needs to be: n'habite, j'ai. */
const before = (small: string, next: string) => (elides(next) ? `${shortForm(small)}${next}` : `${small} ${next}`)

/** Mixing the two stems of an irregular verb is the usual mistake: "nous prennons", "vous disez". */
function mixedStems(present: string[], person: number): string[] {
  const nous = present[3].replace(/ons$/, '')
  const ils = present[5].replace(/(?:ent|ont)$/, '')
  if (person === 3) return [`${ils}ons`]
  if (person === 4) return [`${nous}ez`, `${ils}ez`]
  return person === 5 ? [`${nous}ent`] : []
}

/** Regular participle, even when the verb has its own: prendre → "prendu". */
const regularParticiple = (verb: string) => verb.slice(0, -2) + (verb.endsWith('er') ? 'é' : verb.endsWith('ir') ? 'i' : 'u')

/** "du pain" after pas: "de pain". */
const afterPas = (rest: string) => rest.replace(/^(?:du|de la|des|un|une) (\S+)/, (_, next: string) => (elides(next) ? `d'${next}` : `de ${next}`)).replace(/^de l'/, 'd\'')

/** The right form and the wrong ones, the most tempting first. */
function formsFor(topic: Generated, verb: string, { person: p, agrees = '' }: Subject): { right: string; wrong: string[] } {
  const f = conjugate(verb) as Conjugation
  /** Another person of the same tense: tu for il, and il for everyone else. */
  const other = p === 2 ? 1 : 2
  const regularFuture = verb.replace(/e$/, '')
  switch (topic) {
    case 'present': return { right: f.present[p], wrong: [f.present[p === 1 ? 0 : 1], f.present[p === 4 ? 3 : 4], verb] }
    case 'present-irregular': return { right: f.present[p], wrong: [...mixedStems(f.present, p), f.present[other], f.present[p === 3 ? 4 : 3], verb] }
    case 'negation': return { right: `${before('ne', f.present[p])} pas`, wrong: [`non ${f.present[p]}`, `ne pas ${f.present[p]}`] }
    case 'futur-proche': return { right: `${ALLER[p]} ${verb}`, wrong: [`${ALLER[p]} à ${verb}`, `${ALLER[p === 5 ? 2 : 5]} ${verb}`, `${ALLER[p]} ${f.participe}`] }
    case 'passe-compose': return { right: `${AVOIR[p]} ${f.participe}`, wrong: [`${ETRE[p]} ${f.participe}`, `${AVOIR[p]} ${regularParticiple(verb)}`, `${AVOIR[p]} ${verb}`] }
    case 'passe-compose-etre': return { right: `${ETRE[p]} ${f.participe}${agrees}`, wrong: [`${AVOIR[p]} ${f.participe}`, `${ETRE[p]} ${f.participe}${agrees ? '' : 'e'}`] }
    case 'imparfait': return { right: f.imparfait[p], wrong: [f.imparfait[p === 3 ? 5 : 3], f.futur[p], f.imparfait[4]] }
    case 'futur': return { right: f.futur[p], wrong: [regularFuture + FUTURE_ENDINGS[p], f.futur[other], f.imparfait[p]] }
    case 'subjonctif': return { right: f.subjonctif[p], wrong: [f.present[p], verb, f.futur[p]] }
    case 'conditionnel': return { right: f.conditionnel[p], wrong: [regularFuture + PAST_ENDINGS[p], f.conditionnel[p === 3 ? 5 : 3], f.imparfait[p]] }
  }
}

function portuguese(topic: Generated, verb: string, p: Person): string {
  switch (topic) {
    case 'present': case 'present-irregular': return present(verb, p)
    case 'negation': return `não ${present(verb, p)}`
    case 'futur-proche': case 'futur': return future(verb, p)
    case 'passe-compose': case 'passe-compose-etre': return past(verb, p)
    case 'imparfait': return imperfect(verb, p)
    case 'subjonctif': return subjunctive(verb, p)
    case 'conditionnel': return conditional(verb, p)
  }
}

const ACTIONS: Record<Generated, Action[]> = {
  present: REGULAR, 'present-irregular': ALL_CHANGING, negation: ALL, 'futur-proche': ALL, 'passe-compose': WITH_AVOIR, 'passe-compose-etre': MOVING, imparfait: ALL, futur: ALL,
  // The verbs in -er say the same as in the present: que je parle.
  subjonctif: ALL_CHANGING.filter(([v]) => !['ouvrir', 'envoyer', 'acheter'].includes(v)), conditionnel: ALL,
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
const GOOD_ADVICE = new Set(['avoir', 'dire', 'conduire', 'suivre', 'aider', 'apprendre', 'étudier', 'voir', 'recevoir'])
/** Orders that make no sense ("forget the keys, please"). */
const NO_ORDER = new Set(['oublier', 'recevoir', 'voir', 'passer'])

/** "Paul, ____ la porte, s'il te plaît." with tu, vous or a negative. */
function order(rng: Rng): GrammarQuestion {
  const kind = pick(rng, ['tu', 'vous', 'ne'] as const)
  const [verb, rest, ptVerb, ptRest] = pick(rng, ALL.filter(([v]) => !NO_ORDER.has(v) && !(kind === 'ne' && GOOD_ADVICE.has(v))))
  const f = conjugate(verb)!
  const [tu, , vous] = f.imperatif
  const answer = kind === 'tu' ? tu : kind === 'vous' ? vous : `${before('ne', tu)} pas`
  const wrong = kind === 'tu' ? [f.present[1], verb, vous, f.present[2]] : kind === 'vous' ? [...mixedStems(f.present, 4), tu, verb] : [`non ${tu}`, `ne pas ${tu}`]
  const text = kind === 'vous' ? `Madame, ____ ${rest}, s'il vous plaît.` : kind === 'ne' ? `Paul, ____ ${afterPas(rest)} aujourd'hui.` : `Paul, ____ ${rest}, s'il te plaît.`
  const pt = subjunctive(ptVerb, 'ele')
  const full = text.replace('____', answer)
  return {
    topic: 'imperatif', choiceOnly: false, text, hint: `(${verb} = ${ptVerb}) · ${kind === 'ne' ? 'não faça, com tu' : `com ${kind}`}`, answer, accepted: [answer], options: optionsFor(rng, answer, wrong),
    full, translation: kind === 'vous' ? `Senhora, ${pt} ${ptRest}, por favor.` : kind === 'ne' ? `Paul, não ${pt} ${ptRest} hoje.` : `Paul, ${pt} ${ptRest}, por favor.`,
  }
}

export function makeFrenchQuestion(topic: FrenchTense, rng: Rng = Math.random): GrammarQuestion {
  if (topic === 'imperatif') return order(rng)
  const [verb, rest, ptVerb, ptRest] = pick(rng, ACTIONS[topic])
  const subject = pick(rng, topic === 'passe-compose-etre' ? WITH_GENDER : SUBJECTS)
  const [marker, markerPt] = pick(rng, MARKERS[topic])
  const { right, wrong } = formsFor(topic, verb, subject)
  const je = subject.person === 0
  const withJe = (form: string) => (je ? before('je', form) : form)
  const answer = withJe(right)
  // "Il faut que" joins the subject: qu'elle, qu'on.
  const start = topic === 'subjonctif' && elides(subject.fr) ? marker.replace(/que$/, "qu'") : `${marker} `
  const text = `${start}${je ? '' : `${subject.fr} `}____ ${topic === 'negation' ? afterPas(rest) : rest}.`
  return {
    topic, choiceOnly: false, text, hint: `(${verb} = ${ptVerb})${je ? ' · com je' : ''}`, answer, accepted: [answer], options: optionsFor(rng, answer, wrong.map(withJe)),
    full: text.replace('____', answer), translation: `${markerPt} ${subject.pt} ${portuguese(topic, ptVerb, subject.ptPerson)} ${ptRest}.`,
  }
}
