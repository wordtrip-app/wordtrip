import { conjugate, type Conjugation } from '../../content/es/verbs.ts'
import type { GrammarQuestion, TopicInfo } from '../exercises.ts'
import { estar, future, gerund, past, present, type Person } from '../portuguese.ts'
import { conditional, imperfect, subjunctive } from './portuguese.ts'

// The verb tenses of the Spanish course. A question is a time marker, a person and a verb with
// something after it ("Ayer nosotros ____ en casa."), so there is a single tense that fits. The wrong
// options are the usual mistakes of a Brazilian: "yo voy comer", "yo tengo comido", "ella tenerá".

export type SpanishTense = 'presente' | 'presente-irregular' | 'gerundio' | 'ir-a' | 'preterito' | 'imperfecto' | 'futuro' | 'perfecto'
  | 'imperativo' | 'subjuntivo' | 'condicional'

export const SPANISH_TOPICS: (TopicInfo & { id: SpanishTense })[] = [
  { id: 'presente', label: 'Presente regular', icon: '🔁', rule: 'Troque o final pela pessoa. -ar: hablo, hablas, habla, hablamos, hablan. -er: como, comes, come, comemos, comen. -ir: abro, abres, abre, abrimos, abren. tú é "você" de amigo, mas o verbo leva -s: tú hablas.' },
  { id: 'presente-irregular', label: 'Presente que muda', icon: '🌀', rule: 'Muitos verbos mudam a vogal, menos em nosotros: e → ie (cerrar: cierro, cerramos), o → ue (dormir: duermo, dormimos), e → i (pedir: pido, pedimos). Outros mudam só o yo: hago, tengo, pongo, salgo, digo, traigo, conduzco.' },
  { id: 'gerundio', label: 'Agora: estoy comiendo', icon: '▶️', rule: 'estar + gerúndio: -ar → -ando (hablando), -er/-ir → -iendo (comiendo, abriendo). Irregulares: durmiendo, pidiendo, diciendo, leyendo, trayendo, yendo.' },
  { id: 'ir-a', label: 'Futuro com ir a', icon: '🗓️', rule: 'Planos: ir + a + verbo. O a é obrigatório: voy A comer (nada de "voy comer"). voy, vas, va, vamos, van.' },
  { id: 'preterito', label: 'Pretérito: ayer comí', icon: '⏪', rule: 'Ações terminadas. -ar: hablé, hablaste, habló, hablamos, hablaron. -er/-ir: comí, comiste, comió, comimos, comieron. Irregulares sem acento: hice, hizo, tuve, tuvo, puse, vine, dije, traje, fui.' },
  { id: 'imperfecto', label: 'Imperfeito: antes comía', icon: '📼', rule: 'Hábitos e cenas do passado. -ar: hablaba, hablabas, hablaba, hablábamos, hablaban. -er/-ir: comía, comías, comía, comíamos, comían. Só três irregulares: era, iba, veía.' },
  { id: 'futuro', label: 'Futuro: mañana comeré', icon: '🔮', rule: 'Verbo inteiro + é, ás, á, emos, án: comeré, comerás, comerá, comeremos, comerán. Irregulares: tendré, haré, diré, pondré, saldré, vendré. Na fala, ir a é mais comum.' },
  { id: 'perfecto', label: 'Pretérito perfeito: he comido', icon: '✅', rule: 'haber + particípio: he, has, ha, hemos, han + comido. Nunca com tener. Particípios irregulares: hecho, dicho, puesto, abierto, escrito, vuelto. Na Espanha é o passado de hoje (hoy he comido); na América Latina, o mais comum é o pretérito (hoy comí).' },
  { id: 'imperativo', label: 'Pedidos e ordens: come, coma', icon: '📣', rule: 'Com tú: come, habla, abre (irregulares: haz, pon, sal, ten, ven, di, ve). Com usted troca a vogal: coma, hable, abra, haga, ponga. A ordem negativa com tú: no comas, no hables.' },
  { id: 'subjuntivo', label: 'Subjuntivo: ojalá coma', icon: '🌠', rule: 'Depois de desejo, dúvida ou necessidade + que. A vogal troca: -ar → e (hable, hables), -er/-ir → a (coma, comas). Os irregulares saem do yo: tengo → tenga, hago → haga, pido → pida. ir → vaya, dar → dé.' },
  { id: 'condicional', label: 'Condicional: yo comería', icon: '💭', rule: 'O que você faria: verbo inteiro + ía, ías, ía, íamos, ían (comería). Os irregulares são os do futuro: tendría, haría, diría, pondría, saldría, vendría.' },
]

/** Spanish verb, what comes after it, then the same in Portuguese. */
type Action = [verb: string, rest: string, ptVerb: string, ptRest: string]

const REGULAR: Action[] = [
  ['trabajar', 'en el centro', 'trabalhar', 'no centro'], ['comer', 'en casa', 'comer', 'em casa'], ['viajar', 'en autobús', 'viajar', 'de ônibus'], ['estudiar', 'en la biblioteca', 'estudar', 'na biblioteca'],
  ['cocinar', 'para la familia', 'cozinhar', 'para a família'], ['hablar', 'con los vecinos', 'falar', 'com os vizinhos'], ['caminar', 'por el parque', 'caminhar', 'pelo parque'], ['escuchar', 'música', 'escutar', 'música'],
  ['comprar', 'pan', 'comprar', 'pão'], ['beber', 'agua', 'beber', 'água'], ['correr', 'en la playa', 'correr', 'na praia'], ['escribir', 'un mensaje', 'escrever', 'uma mensagem'], ['abrir', 'la ventana', 'abrir', 'a janela'],
  ['bailar', 'en la plaza', 'dançar', 'na praça'], ['cantar', 'en la ducha', 'cantar', 'no chuveiro'], ['limpiar', 'la cocina', 'limpar', 'a cozinha'], ['tomar', 'café', 'tomar', 'café'], ['lavar', 'los platos', 'lavar', 'os pratos'],
  ['vender', 'fruta en el mercado', 'vender', 'fruta no mercado'], ['compartir', 'la comida', 'dividir', 'a comida'], ['visitar', 'el museo', 'visitar', 'o museu'], ['ayudar', 'a los turistas', 'ajudar', 'os turistas'],
  ['pagar', 'la cuenta', 'pagar', 'a conta'], ['buscar', 'un hotel barato', 'procurar', 'um hotel barato'], ['leer', 'un libro', 'ler', 'um livro'], ['descansar', 'en la hamaca', 'descansar', 'na rede'],
]
const CHANGING: Action[] = [
  ['tener', 'paciencia', 'ter', 'paciência'], ['hacer', 'la cena', 'fazer', 'o jantar'], ['dormir', 'en el motorhome', 'dormir', 'no motorhome'], ['pedir', 'un taxi', 'pedir', 'um táxi'], ['jugar', 'al fútbol', 'jogar', 'futebol'],
  ['cerrar', 'la puerta', 'fechar', 'a porta'], ['empezar', 'el curso', 'começar', 'o curso'], ['volver', 'a casa', 'voltar', 'para casa'], ['salir', 'con los amigos', 'sair', 'com os amigos'], ['poner', 'la mesa', 'pôr', 'a mesa'],
  ['venir', 'en tren', 'vir', 'de trem'], ['decir', 'la verdad', 'dizer', 'a verdade'], ['traer', 'el postre', 'trazer', 'a sobremesa'], ['conducir', 'con cuidado', 'dirigir', 'com cuidado'], ['servir', 'la comida', 'servir', 'a comida'],
  ['seguir', 'las instrucciones', 'seguir', 'as instruções'], ['contar', 'una historia', 'contar', 'uma história'], ['mostrar', 'el camino', 'mostrar', 'o caminho'], ['oír', 'la radio', 'ouvir', 'o rádio'],
  ['probar', 'la comida', 'provar', 'a comida'], ['repetir', 'la pregunta', 'repetir', 'a pergunta'], ['ir', 'al mercado', 'ir', 'ao mercado'], ['dar', 'un paseo', 'dar', 'um passeio'], ['pensar', 'en el viaje', 'pensar', 'na viagem'],
  ['almorzar', 'en casa', 'almoçar', 'em casa'],
]
const ALL = [...REGULAR, ...CHANGING]

/** `person` counts yo, tú, él, nosotros, vosotros, ellos; vosotros is only for recognition, so it isn't asked. */
interface Subject { es: string; pt: string; person: 0 | 1 | 2 | 3 | 5; ptPerson: Person }

const SUBJECTS: Subject[] = [
  { es: 'yo', pt: 'eu', person: 0, ptPerson: 'eu' }, { es: 'tú', pt: 'você', person: 1, ptPerson: 'ele' }, { es: 'ella', pt: 'ela', person: 2, ptPerson: 'ele' },
  { es: 'nosotros', pt: 'nós', person: 3, ptPerson: 'nos' }, { es: 'ustedes', pt: 'vocês', person: 5, ptPerson: 'eles' }, { es: 'mis amigos', pt: 'os meus amigos', person: 5, ptPerson: 'eles' },
  { es: 'usted', pt: 'o senhor', person: 2, ptPerson: 'ele' }, { es: 'mi hermano', pt: 'o meu irmão', person: 2, ptPerson: 'ele' },
]

/** How the sentence starts, which decides the tense, and its Portuguese. */
const MARKERS: Record<Exclude<SpanishTense, 'imperativo'>, [string, string][]> = {
  presente: [['Todos los días', 'Todos os dias'], ['Normalmente', 'Normalmente'], ['Los domingos', 'Aos domingos'], ['Casi siempre', 'Quase sempre']],
  'presente-irregular': [['Todos los días', 'Todos os dias'], ['Normalmente', 'Normalmente'], ['Los sábados', 'Aos sábados'], ['Casi siempre', 'Quase sempre']],
  gerundio: [['Ahora mismo', 'Agora mesmo'], ['En este momento', 'Neste momento']],
  'ir-a': [['Esta noche', 'Hoje à noite'], ['Este fin de semana', 'Neste fim de semana'], ['Mañana', 'Amanhã']],
  preterito: [['Ayer', 'Ontem'], ['Anoche', 'Ontem à noite'], ['La semana pasada', 'Na semana passada'], ['Hace dos días', 'Há dois dias']],
  imperfecto: [['Antes', 'Antes'], ['En aquella época', 'Naquela época'], ['En aquellos veranos', 'Naqueles verões']],
  futuro: [['Mañana', 'Amanhã'], ['Algún día', 'Algum dia'], ['El próximo año', 'No ano que vem']],
  perfecto: [['Hoy', 'Hoje'], ['Esta semana', 'Nesta semana'], ['Este mes', 'Neste mês']],
  subjuntivo: [['Ojalá', 'Tomara que'], ['Es importante que', 'É importante que'], ['Es posible que', 'É possível que']],
  condicional: [['Con más tiempo', 'Com mais tempo'], ['Con más dinero', 'Com mais dinheiro'], ['En ese caso', 'Nesse caso']],
}

const HABER = ['he', 'has', 'ha', 'hemos', 'habéis', 'han']
const TENER = conjugate('tener')!.presente
const ESTAR = conjugate('estar')!.presente
const IR = conjugate('ir')!.presente
const SER = conjugate('ser')!.presente

/** The verb as if it were regular, which is what a beginner writes: hacer → "hacó", tener → "tenerá". */
function regularForms(verb: string) {
  const stem = verb.slice(0, -2)
  const ar = verb.endsWith('ar')
  const add = (ends: string[]) => ends.map((e) => stem + e)
  return {
    presente: add(ar ? ['o', 'as', 'a', 'amos', 'áis', 'an'] : verb.endsWith('er') ? ['o', 'es', 'e', 'emos', 'éis', 'en'] : ['o', 'es', 'e', 'imos', 'ís', 'en']),
    preterito: add(ar ? ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'] : ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron']),
    futuro: ['é', 'ás', 'á', 'emos', 'éis', 'án'].map((e) => verb + e),
    condicional: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'].map((e) => verb + e),
    subjuntivo: add(ar ? ['e', 'es', 'e', 'emos', 'éis', 'en'] : ['a', 'as', 'a', 'amos', 'áis', 'an']),
    gerundio: stem + (ar ? 'ando' : 'iendo'), participio: stem + (ar ? 'ado' : 'ido'),
  }
}

/** The right form and the wrong ones, the most tempting first. */
function formsFor(topic: Exclude<SpanishTense, 'imperativo'>, verb: string, p: number): { right: string; wrong: string[] } {
  const f = conjugate(verb) as Conjugation
  const r = regularForms(verb)
  /** Another person of the same tense: tú for ella, and ella for everyone else. */
  const other = p === 2 ? 1 : 2
  switch (topic) {
    case 'presente': return { right: f.presente[p], wrong: [f.presente[other], f.presente[p === 5 ? 3 : 5], verb] }
    case 'presente-irregular': {
      // nosotros keeps the vowel, so its mistake is to change it: "duermemos".
      const changed = p === 3 ? f.presente[2].replace(/s?$/, 'mos') : r.presente[p]
      return { right: f.presente[p], wrong: [...(changed.length > 1 ? [changed] : []), f.presente[other], f.presente[p === 5 ? 1 : 5]] }
    }
    case 'gerundio': return { right: `${ESTAR[p]} ${f.gerundio}`, wrong: [`${ESTAR[p]} ${r.gerundio}`, `${SER[p]} ${f.gerundio}`, `${ESTAR[p]} ${verb}`] }
    case 'ir-a': return { right: `${IR[p]} a ${verb}`, wrong: [`${IR[p]} ${verb}`, `${IR[other]} a ${verb}`, `${IR[p]} de ${verb}`] }
    case 'preterito': return { right: f.preterito[p], wrong: [r.preterito[p], f.preterito[other], f.presente[p], f.preterito[5]] }
    case 'imperfecto': return { right: f.imperfecto[p], wrong: [f.imperfecto[p === 3 ? 5 : 3], f.imperfecto[1], f.futuro[p]] }
    case 'futuro': return { right: f.futuro[p], wrong: [r.futuro[p], `${IR[p]} ${verb}`, f.futuro[other], f.preterito[p]] }
    case 'perfecto': return { right: `${HABER[p]} ${f.participio}`, wrong: [`${TENER[p]} ${f.participio}`, `${HABER[p]} ${r.participio}`, `${HABER[p]} ${verb}`] }
    case 'subjuntivo': return { right: f.subjuntivo[p], wrong: [f.presente[p], r.subjuntivo[p], f.futuro[p]] }
    case 'condicional': return { right: f.condicional[p], wrong: [r.condicional[p], f.condicional[p === 3 ? 5 : 3], f.subjuntivo[p]] }
  }
}

function portuguese(topic: Exclude<SpanishTense, 'imperativo'>, verb: string, p: Person): string {
  switch (topic) {
    case 'presente': case 'presente-irregular': return present(verb, p)
    case 'gerundio': return `${estar(p)} ${gerund(verb)}`
    case 'ir-a': case 'futuro': return future(verb, p)
    case 'preterito': case 'perfecto': return past(verb, p)
    case 'imperfecto': return imperfect(verb, p)
    case 'subjuntivo': return subjunctive(verb, p)
    case 'condicional': return conditional(verb, p)
  }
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
const GOOD_ADVICE = new Set(['tener', 'decir', 'conducir', 'seguir', 'ayudar'])

/** "Ana, ____ la puerta, por favor." with tú, usted or a negative. */
function order(rng: Rng): GrammarQuestion {
  const kind = pick(rng, ['tú', 'usted', 'no'] as const)
  const [verb, rest, ptVerb, ptRest] = pick(rng, kind === 'no' ? ALL.filter(([v]) => !GOOD_ADVICE.has(v)) : ALL)
  const f = conjugate(verb)!
  const answer = kind === 'tú' ? f.imperativo : f.subjuntivo[kind === 'usted' ? 2 : 1]
  const wrong = kind === 'tú' ? [f.presente[1], f.subjuntivo[2], verb] : kind === 'usted' ? [f.imperativo, f.presente[1], verb] : [f.imperativo, f.presente[1], f.subjuntivo[2]]
  const text = kind === 'usted' ? `Señor, ____ ${rest}, por favor.` : kind === 'no' ? `Ana, no ____ ${rest} hoy.` : `Ana, ____ ${rest}, por favor.`
  const pt = subjunctive(ptVerb, 'ele')
  return {
    topic: 'imperativo', choiceOnly: false, text, hint: `(${verb} = ${ptVerb}) · com ${kind === 'usted' ? 'usted' : 'tú'}`, answer, accepted: [answer], options: optionsFor(rng, answer, wrong),
    full: text.replace('____', answer), translation: kind === 'usted' ? `Senhor, ${pt} ${ptRest}, por favor.` : kind === 'no' ? `Ana, não ${pt} ${ptRest} hoje.` : `Ana, ${pt} ${ptRest}, por favor.`,
  }
}

export function makeSpanishQuestion(topic: SpanishTense, rng: Rng = Math.random): GrammarQuestion {
  if (topic === 'imperativo') return order(rng)
  const [verb, rest, ptVerb, ptRest] = pick(rng, topic === 'presente' ? REGULAR : topic === 'presente-irregular' ? CHANGING : ALL)
  const subject = pick(rng, SUBJECTS)
  const [marker, markerPt] = pick(rng, MARKERS[topic])
  const { right, wrong } = formsFor(topic, verb, subject.person)
  const text = `${marker} ${subject.es} ____ ${rest}.`
  return {
    topic, choiceOnly: false, text, hint: `(${verb} = ${ptVerb})`, answer: right, accepted: [right], options: optionsFor(rng, right, wrong),
    full: text.replace('____', right), translation: `${markerPt} ${subject.pt} ${portuguese(topic, ptVerb, subject.ptPerson)} ${ptRest}.`,
  }
}
