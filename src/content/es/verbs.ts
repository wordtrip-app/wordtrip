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
  /** Stem of él and ellos in the past, and of the gerund: sint- (sintió, sintieron, sintiendo), durm-. */
  weak?: string
  gerundio?: string
  participio?: string
  imperativo?: string
}

/** creer, leer: the i between vowels becomes y (creyó) and the others take the accent mark (creíste). */
const vowelStem = (stem: string): VerbSpec => ({
  preterito: ['í', 'íste', 'yó', 'ímos', 'ísteis', 'yeron'].map((e) => stem + e), gerundio: `${stem}yendo`, participio: `${stem}ído`,
})

/** construir, destruir: a y between vowels (construyo, construyó). */
const withY = (stem: string): VerbSpec => ({
  presente: ['yo', 'yes', 'ye', 'imos', 'ís', 'yen'].map((e) => stem + e), preterito: ['í', 'iste', 'yó', 'imos', 'isteis', 'yeron'].map((e) => stem + e),
  gerundio: `${stem}yendo`,
})

/** conducir, producir: conduzco, conduje. */
const withDuj = (prefix: string): VerbSpec => ({
  yo: `${prefix}duzco`, preterito: ['e', 'iste', 'o', 'imos', 'isteis', 'eron'].map((e) => `${prefix}duj${e}`),
})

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
  creer: vowelStem('cre'), leer: vowelStem('le'),
  oír: { ...vowelStem('o'), presente: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'], futuroStem: 'oir' },
  traer: {
    yo: 'traigo', preterito: ['traje', 'trajiste', 'trajo', 'trajimos', 'trajisteis', 'trajeron'], gerundio: 'trayendo', participio: 'traído',
  },
  poner: { yo: 'pongo', preteritoStem: 'pus', futuroStem: 'pondr', participio: 'puesto', imperativo: 'pon' },
  salir: { yo: 'salgo', futuroStem: 'saldr', imperativo: 'sal' },
  conocer: { yo: 'conozco' },
  pensar: { stem: 'ie' }, entender: { stem: 'ie' }, comenzar: { stem: 'ie' }, empezar: { stem: 'ie' }, perder: { stem: 'ie' }, cerrar: { stem: 'ie' },
  atender: { stem: 'ie' }, descender: { stem: 'ie' },
  sentir: { stem: 'ie', weak: 'sint' }, pedir: { stem: 'i', weak: 'pid' }, seguir: { stem: 'i', yo: 'sigo', weak: 'sigu' },
  dormir: { stem: 'ue', weak: 'durm' }, encontrar: { stem: 'ue' }, recordar: { stem: 'ue' }, volver: { stem: 'ue', participio: 'vuelto' },
  jugar: { presente: ['juego', 'juegas', 'juega', 'jugamos', 'jugáis', 'juegan'] },
  abrir: { participio: 'abierto' }, escribir: { participio: 'escrito' },
  continuar: { presente: ['continúo', 'continúas', 'continúa', 'continuamos', 'continuáis', 'continúan'] }, adquirir: { presente: ['adquiero', 'adquieres', 'adquiere', 'adquirimos', 'adquirís', 'adquieren'] }, detener: { stem: 'ie', yo: 'detengo', preteritoStem: 'detuv', futuroStem: 'detendr', imperativo: 'detén' }, poseer: vowelStem('pose'), morir: { stem: 'ue', weak: 'mur', participio: 'muerto' },
  pasar: {}, dejar: {}, permitir: {}, observar: {}, reflexionar: {}, esperar: {}, aguardar: {}, necesitar: {}, llevar: {}, hallar: {}, entrar: {}, gustar: {},
  agradar: {}, tomar: {}, beber: {}, deber: {}, regresar: {}, colocar: {}, quitar: {}, escuchar: {}, buscar: {}, ayudar: {}, colaborar: {}, comprender: {},
  trabajar: {}, descansar: {}, bailar: {}, danzar: {}, cantar: {}, ganar: {}, terminar: {}, acabar: {}, solicitar: {}, preguntar: {}, responder: {}, contestar: {},
  pagar: {}, cobrar: {}, comprar: {}, vender: {}, usar: {}, utilizar: {}, comer: {}, correr: {}, caminar: {}, subir: {}, bajar: {}, parar: {},
  cambiar: {}, olvidar: {}, realizar: {}, expresar: {}, recibir: {}, ignorar: {}, callar: {}, dudar: {}, ocurrir: {},
  reír: {
    presente: ['río', 'ríes', 'ríe', 'reímos', 'reís', 'ríen'], preterito: ['reí', 'reíste', 'rio', 'reímos', 'reísteis', 'rieron'],
    futuroStem: 'reir', gerundio: 'riendo', participio: 'reído', imperativo: 'ríe',
  },
  caer: { ...vowelStem('ca'), yo: 'caigo' },
  construir: withY('constru'), destruir: withY('destru'),
  elegir: { presente: ['elijo', 'eliges', 'elige', 'elegimos', 'elegís', 'eligen'], weak: 'elig' },
  enviar: { presente: ['envío', 'envías', 'envía', 'enviamos', 'enviáis', 'envían'] },
  valer: { yo: 'valgo', futuroStem: 'valdr' },
  nacer: { yo: 'nazco' }, crecer: { yo: 'crezco' }, parecer: { yo: 'parezco' }, ofrecer: { yo: 'ofrezco' },
  servir: { stem: 'i', weak: 'sirv' }, repetir: { stem: 'i', weak: 'repit' }, despedir: { stem: 'i', weak: 'despid' }, preferir: { stem: 'ie', weak: 'prefir' },
  sentar: { stem: 'ie' }, encender: { stem: 'ie' }, despertar: { stem: 'ie' }, atravesar: { stem: 'ie' },
  probar: { stem: 'ue' }, contar: { stem: 'ue' }, mostrar: { stem: 'ue' }, acostar: { stem: 'ue' }, doler: { stem: 'ue' }, costar: { stem: 'ue' },
  soñar: { stem: 'ue' }, mover: { stem: 'ue' }, devolver: { stem: 'ue', participio: 'devuelto' },
  descubrir: { participio: 'descubierto' }, romper: { participio: 'roto' },
  quedar: {}, sacar: {}, extraer: { ...vowelStem('extra'), yo: 'extraigo', preteritoStem: 'extraj' }, meter: {}, preparar: {}, llorar: {},
  levantar: {}, tocar: {}, prender: {}, apagar: {}, explicar: {}, enseñar: {}, esconder: {}, aprender: {}, cruzar: {}, viajar: {}, visitar: {},
  saludar: {}, significar: {}, existir: {}, arreglar: {}, guardar: {}, estudiar: {}, imaginar: {}, lavar: {}, respirar: {}, nadar: {}, cuidar: {},
  mejorar: {}, empeorar: {}, curar: {}, andar: { preteritoStem: 'anduv' }, gastar: {}, ahorrar: {}, escoger: { yo: 'escojo' }, mandar: {},
  invitar: {}, disfrutar: {}, prestar: {}, saltar: {}, tratar: {}, lograr: {}, conseguir: { stem: 'i', weak: 'consigu', yo: 'consigo' }, decidir: {},
  compartir: {}, celebrar: {}, festejar: {}, discutir: {}, aceptar: {}, rechazar: {}, preocupar: {}, funcionar: {}, crear: {}, extrañar: {},
  perdonar: {}, disculpar: {}, besar: {}, prometer: {}, faltar: {}, intentar: {},
  llegar: {}, hablar: {}, vivir: {}, llamar: {}, desear: {}, mirar: {}, entregar: {}, conversar: {}, habitar: {},
  acordar: { stem: 'ue' }, soler: { stem: 'ue' }, soltar: { stem: 'ue' }, comprobar: { stem: 'ue' }, sonar: { stem: 'ue' }, almorzar: { stem: 'ue' },
  morder: { stem: 'ue' }, volar: { stem: 'ue' }, colgar: { stem: 'ue' }, demostrar: { stem: 'ue' }, resolver: { stem: 'ue', participio: 'resuelto' },
  recomendar: { stem: 'ie' }, defender: { stem: 'ie' }, negar: { stem: 'ie' }, temblar: { stem: 'ie' },
  convertir: { stem: 'ie', weak: 'convirt' }, mentir: { stem: 'ie', weak: 'mint' }, arrepentir: { stem: 'ie', weak: 'arrepint' },
  vestir: { stem: 'i', weak: 'vist' }, medir: { stem: 'i', weak: 'mid' }, perseguir: { stem: 'i', yo: 'persigo', weak: 'persigu' },
  coger: { yo: 'cojo' }, recoger: { yo: 'recojo' }, proteger: { yo: 'protejo' }, exigir: { yo: 'exijo' }, dirigir: { yo: 'dirijo' }, convencer: { yo: 'convenzo' },
  aparecer: { yo: 'aparezco' }, desaparecer: { yo: 'desaparezco' }, pertenecer: { yo: 'pertenezco' }, reconocer: { yo: 'reconozco' }, merecer: { yo: 'merezco' },
  conducir: withDuj('con'), producir: withDuj('pro'), reducir: withDuj('re'),
  suponer: { yo: 'supongo', preteritoStem: 'supus', futuroStem: 'supondr', participio: 'supuesto', imperativo: 'supón' },
  proponer: { yo: 'propongo', preteritoStem: 'propus', futuroStem: 'propondr', participio: 'propuesto', imperativo: 'propón' },
  sostener: { stem: 'ie', yo: 'sostengo', preteritoStem: 'sostuv', futuroStem: 'sostendr', imperativo: 'sostén' },
  cubrir: { participio: 'cubierto' }, describir: { participio: 'descrito' },
  oler: { presente: ['huelo', 'hueles', 'huele', 'olemos', 'oléis', 'huelen'] },
  huir: { ...withY('hu'), presente: ['huyo', 'huyes', 'huye', 'huimos', 'huis', 'huyen'], preterito: ['hui', 'huiste', 'huyó', 'huimos', 'huisteis', 'huyeron'] },
  reunir: { presente: ['reúno', 'reúnes', 'reúne', 'reunimos', 'reunís', 'reúnen'] },
  confiar: { presente: ['confío', 'confías', 'confía', 'confiamos', 'confiáis', 'confían'] },
  vaciar: { presente: ['vacío', 'vacías', 'vacía', 'vaciamos', 'vaciáis', 'vacían'] },
  criar: { presente: ['crío', 'crías', 'cría', 'criamos', 'criais', 'crían'], preterito: ['crie', 'criaste', 'crio', 'criamos', 'criasteis', 'criaron'] },
  averiguar: { preterito: ['averigüé', 'averiguaste', 'averiguó', 'averiguamos', 'averiguasteis', 'averiguaron'] },
  sonreír: {
    presente: ['sonrío', 'sonríes', 'sonríe', 'sonreímos', 'sonreís', 'sonríen'], preterito: ['sonreí', 'sonreíste', 'sonrió', 'sonreímos', 'sonreísteis', 'sonrieron'],
    futuroStem: 'sonreir', gerundio: 'sonriendo', participio: 'sonreído', imperativo: 'sonríe',
  },
  importar: {}, suceder: {}, casar: {}, cumplir: {}, alegrar: {}, amar: {}, odiar: {}, acompañar: {}, presentar: {}, tardar: {}, partir: {},
  manejar: {}, tirar: {}, lanzar: {}, reparar: {}, molestar: {}, avisar: {}, acercar: {}, alejar: {}, atrever: {}, revisar: {}, durar: {}, llenar: {},
  cenar: {}, cortar: {}, cocinar: {}, añadir: {}, agregar: {}, mezclar: {}, separar: {}, aconsejar: {}, encantar: {}, echar: {}, quemar: {},
  desayunar: {}, alimentar: {}, atacar: {}, escapar: {}, cazar: {}, sobrevivir: {}, asustar: {}, salvar: {}, liberar: {}, alcanzar: {}, abandonar: {},
  sufrir: {}, resistir: {}, aguantar: {}, superar: {}, rodear: {}, avanzar: {}, congelar: {}, robar: {}, matar: {}, soportar: {}, castigar: {},
  premiar: {}, practicar: {}, entrenar: {}, empujar: {}, cargar: {}, señalar: {}, indicar: {}, recorrer: {}, montar: {}, desmontar: {}, equivocar: {},
  relajar: {}, planear: {}, planificar: {}, tapar: {}, organizar: {}, evitar: {}, pintar: {}, dibujar: {}, inventar: {}, dedicar: {}, grabar: {},
  publicar: {}, representar: {}, sorprender: {}, interesar: {}, admirar: {}, gritar: {}, adivinar: {}, investigar: {}, afirmar: {}, ocultar: {},
  considerar: {}, transformar: {}, jurar: {}, rezar: {}, orar: {}, temer: {}, solucionar: {}, contratar: {}, firmar: {}, votar: {}, aumentar: {},
  controlar: {}, apoyar: {}, luchar: {}, pelear: {}, regalar: {}, coser: {}, tejer: {}, plantar: {}, limpiar: {}, ensuciar: {}, secar: {}, mojar: {},
  mudar: {}, bañar: {}, adorar: {}, unir: {}, respetar: {}, acostumbrar: {}, engañar: {}, abrazar: {}, enojar: {}, enfadar: {}, calmar: {},
  enamorar: {}, anunciar: {}, borrar: {}, copiar: {}, conectar: {}, desconectar: {}, despegar: {}, aterrizar: {}, girar: {}, doblar: {}, informar: {},
  calcular: {}, desarrollar: {},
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
  const end = ENDINGS[verb.slice(-2).replace('í', 'i') as keyof typeof ENDINGS]
  const presente = spec.presente ?? end.presente.map((e, i) =>
    i === 0 && spec.yo ? spec.yo : (spec.stem && STRESSED.includes(i) ? changeStem(stem, spec.stem) : stem) + e)
  const preterito = spec.preterito
    ?? (spec.preteritoStem ? STRONG_PAST.map((e) => spec.preteritoStem + e) : end.preterito.map((e, i) =>
      (e === 'é' ? beforeE(stem) : spec.weak && (i === 2 || i === 5) ? spec.weak : stem) + e))
  const forms: Conjugation = {
    presente, preterito,
    imperfecto: spec.imperfecto ?? end.imperfecto.map((e) => stem + e),
    futuro: FUTURE.map((e) => (spec.futuroStem ?? verb) + e),
    gerundio: spec.gerundio ?? (spec.weak ?? stem) + end.gerundio,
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
