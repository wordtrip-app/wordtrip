// Spanish verbs: the regular rules, and for each irregular verb only what breaks them.
// Persons, in order: yo, tú, él/ella/usted, nosotros, vosotros, ellos/ellas/ustedes.

export const PERSONS = ['yo', 'tú', 'él, ella, usted', 'nosotros', 'vosotros', 'ellos, ellas, ustedes'] as const

export type PersonalTense = 'presente' | 'preterito' | 'imperfecto' | 'futuro' | 'condicional' | 'subjuntivo'
export const PERSONAL_TENSES: PersonalTense[] = ['presente', 'preterito', 'imperfecto', 'futuro', 'condicional', 'subjuntivo']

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
  /** Present subjunctive, only when it doesn't come from the present (see subjunctive below). */
  subjuntivo?: string[]
  /** Irregular stem of the future and the conditional: tendr-, har-. */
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

/** Pasts with a j, which drops the i of -ieron: dije, traje, conduje. */
const pastJ = (stem: string) => ['e', 'iste', 'o', 'imos', 'isteis', 'eron'].map((e) => `${stem}j${e}`)

/** conducir, producir: conduzco, conduje. */
const withDuj = (prefix: string): VerbSpec => ({
  yo: `${prefix}duzco`, preterito: pastJ(`${prefix}du`),
})

/** mantener, obtener: as tener. */
const likeTener = (prefix: string): VerbSpec => ({
  stem: 'ie', yo: `${prefix}tengo`, preteritoStem: `${prefix}tuv`, futuroStem: `${prefix}tendr`, imperativo: `${prefix}tén`,
})

/** proponer, imponer: as poner. */
const likePoner = (prefix: string): VerbSpec => ({
  yo: `${prefix}pongo`, preteritoStem: `${prefix}pus`, futuroStem: `${prefix}pondr`, participio: `${prefix}puesto`, imperativo: `${prefix}pón`,
})

/** Every verb the course conjugates; `{}` = regular. A verb must be here to have forms. */
const VERBS: Record<string, VerbSpec> = {
  ser: {
    presente: ['soy', 'eres', 'es', 'somos', 'sois', 'son'], preterito: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfecto: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'], imperativo: 'sé',
    subjuntivo: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'],
  },
  estar: {
    presente: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'], preteritoStem: 'estuv', imperativo: 'está',
    subjuntivo: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'],
  },
  // "hay" is the impersonal form (there is / there are); "ha" only helps other verbs (ha comido).
  haber: {
    presente: ['he', 'has', 'hay / ha', 'hemos', 'habéis', 'han'], preteritoStem: 'hub', futuroStem: 'habr', imperativo: '',
    subjuntivo: ['haya', 'hayas', 'haya', 'hayamos', 'hayáis', 'hayan'],
  },
  tener: { stem: 'ie', yo: 'tengo', preteritoStem: 'tuv', futuroStem: 'tendr', imperativo: 'ten' },
  hacer: { yo: 'hago', preterito: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'], futuroStem: 'har', participio: 'hecho', imperativo: 'haz' },
  poder: { stem: 'ue', preteritoStem: 'pud', futuroStem: 'podr', gerundio: 'pudiendo' },
  decir: {
    stem: 'i', yo: 'digo', preterito: pastJ('di'),
    futuroStem: 'dir', gerundio: 'diciendo', participio: 'dicho', imperativo: 'di',
  },
  ir: {
    presente: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], preterito: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
    imperfecto: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'], gerundio: 'yendo', imperativo: 've',
    subjuntivo: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
  },
  ver: {
    presente: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'], preterito: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
    imperfecto: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'], participio: 'visto',
  },
  dar: {
    presente: ['doy', 'das', 'da', 'damos', 'dais', 'dan'], preterito: ['di', 'diste', 'dio', 'dimos', 'disteis', 'dieron'],
    subjuntivo: ['dé', 'des', 'dé', 'demos', 'deis', 'den'],
  },
  saber: { yo: 'sé', preteritoStem: 'sup', futuroStem: 'sabr', subjuntivo: ['sepa', 'sepas', 'sepa', 'sepamos', 'sepáis', 'sepan'] },
  querer: { stem: 'ie', preteritoStem: 'quis', futuroStem: 'querr' },
  venir: { stem: 'ie', yo: 'vengo', preteritoStem: 'vin', futuroStem: 'vendr', gerundio: 'viniendo', imperativo: 'ven' },
  creer: vowelStem('cre'), leer: vowelStem('le'),
  oír: { ...vowelStem('o'), presente: ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'], futuroStem: 'oir' },
  traer: {
    yo: 'traigo', preterito: pastJ('tra'), gerundio: 'trayendo', participio: 'traído',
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
  continuar: { presente: ['continúo', 'continúas', 'continúa', 'continuamos', 'continuáis', 'continúan'] },
  adquirir: {
    presente: ['adquiero', 'adquieres', 'adquiere', 'adquirimos', 'adquirís', 'adquieren'],
    subjuntivo: ['adquiera', 'adquieras', 'adquiera', 'adquiramos', 'adquiráis', 'adquieran'],
  },
  detener: likeTener('de'), poseer: vowelStem('pose'), morir: { stem: 'ue', weak: 'mur', participio: 'muerto' },
  pasar: {}, dejar: {}, permitir: {}, observar: {}, reflexionar: {}, esperar: {}, aguardar: {}, necesitar: {}, llevar: {}, hallar: {}, entrar: {}, gustar: {},
  agradar: {}, tomar: {}, beber: {}, deber: {}, regresar: {}, colocar: {}, quitar: {}, escuchar: {}, buscar: {}, ayudar: {}, colaborar: {}, comprender: {},
  trabajar: {}, descansar: {}, bailar: {}, danzar: {}, cantar: {}, ganar: {}, terminar: {}, acabar: {}, solicitar: {}, preguntar: {}, responder: {}, contestar: {},
  pagar: {}, cobrar: {}, comprar: {}, vender: {}, usar: {}, utilizar: {}, comer: {}, correr: {}, caminar: {}, subir: {}, bajar: {}, parar: {},
  cambiar: {}, olvidar: {}, realizar: {}, expresar: {}, recibir: {}, ignorar: {}, callar: {}, dudar: {}, ocurrir: {},
  reír: {
    presente: ['río', 'ríes', 'ríe', 'reímos', 'reís', 'ríen'], preterito: ['reí', 'reíste', 'rio', 'reímos', 'reísteis', 'rieron'],
    futuroStem: 'reir', gerundio: 'riendo', participio: 'reído', imperativo: 'ríe',
    subjuntivo: ['ría', 'rías', 'ría', 'riamos', 'riais', 'rían'],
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
  quedar: {}, sacar: {}, extraer: { yo: 'extraigo', preterito: pastJ('extra'), gerundio: 'extrayendo', participio: 'extraído' }, meter: {}, preparar: {}, llorar: {},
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
  suponer: likePoner('su'), proponer: likePoner('pro'), sostener: likeTener('sos'),
  cubrir: { participio: 'cubierto' }, describir: { participio: 'descrito' },
  oler: { presente: ['huelo', 'hueles', 'huele', 'olemos', 'oléis', 'huelen'], subjuntivo: ['huela', 'huelas', 'huela', 'olamos', 'oláis', 'huelan'] },
  huir: { ...withY('hu'), presente: ['huyo', 'huyes', 'huye', 'huimos', 'huis', 'huyen'], preterito: ['hui', 'huiste', 'huyó', 'huimos', 'huisteis', 'huyeron'] },
  reunir: { presente: ['reúno', 'reúnes', 'reúne', 'reunimos', 'reunís', 'reúnen'], subjuntivo: ['reúna', 'reúnas', 'reúna', 'reunamos', 'reunáis', 'reúnan'] },
  confiar: { presente: ['confío', 'confías', 'confía', 'confiamos', 'confiáis', 'confían'] },
  vaciar: { presente: ['vacío', 'vacías', 'vacía', 'vaciamos', 'vaciáis', 'vacían'] },
  criar: { presente: ['crío', 'crías', 'cría', 'criamos', 'criais', 'crían'], preterito: ['crie', 'criaste', 'crio', 'criamos', 'criasteis', 'criaron'] },
  averiguar: { preterito: ['averigüé', 'averiguaste', 'averiguó', 'averiguamos', 'averiguasteis', 'averiguaron'] },
  sonreír: {
    presente: ['sonrío', 'sonríes', 'sonríe', 'sonreímos', 'sonreís', 'sonríen'], preterito: ['sonreí', 'sonreíste', 'sonrió', 'sonreímos', 'sonreísteis', 'sonrieron'],
    futuroStem: 'sonreir', gerundio: 'sonriendo', participio: 'sonreído', imperativo: 'sonríe',
    subjuntivo: ['sonría', 'sonrías', 'sonría', 'sonriamos', 'sonriais', 'sonrían'],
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
  extender: { stem: 'ie' }, sembrar: { stem: 'ie' }, gobernar: { stem: 'ie' }, ascender: { stem: 'ie' }, apretar: { stem: 'ie' }, calentar: { stem: 'ie' },
  enterrar: { stem: 'ie' }, manifestar: { stem: 'ie' }, encerrar: { stem: 'ie' }, confesar: { stem: 'ie' }, aprobar: { stem: 'ue' }, rodar: { stem: 'ue' }, promover: { stem: 'ue' },
  apostar: { stem: 'ue' }, rogar: { stem: 'ue' }, consolar: { stem: 'ue' }, llover: { stem: 'ue' }, envolver: { stem: 'ue', participio: 'envuelto' }, revolver: { stem: 'ue', participio: 'revuelto' },
  divertir: { stem: 'ie', weak: 'divirt' }, herir: { stem: 'ie', weak: 'hir' }, sugerir: { stem: 'ie', weak: 'sugir' }, advertir: { stem: 'ie', weak: 'advirt' },
  invertir: { stem: 'ie', weak: 'invirt' }, hervir: { stem: 'ie', weak: 'hirv' }, rendir: { stem: 'i', weak: 'rind' }, competir: { stem: 'i', weak: 'compit' },
  impedir: { stem: 'i', weak: 'impid' }, corregir: { presente: ['corrijo', 'corriges', 'corrige', 'corregimos', 'corregís', 'corrigen'], weak: 'corrig' },
  establecer: { yo: 'establezco' }, agradecer: { yo: 'agradezco' }, fallecer: { yo: 'fallezco' }, permanecer: { yo: 'permanezco' }, lucir: { yo: 'luzco' },
  vencer: { yo: 'venzo' }, surgir: { yo: 'surjo' }, sumergir: { yo: 'sumerjo' }, distinguir: { yo: 'distingo' },
  seducir: withDuj('se'), traducir: withDuj('tra'), deducir: withDuj('de'),
  distribuir: withY('distribu'), incluir: withY('inclu'), excluir: withY('exclu'), concluir: withY('conclu'), disminuir: withY('disminu'), influir: withY('influ'),
  mantener: likeTener('man'), contener: likeTener('con'), obtener: likeTener('ob'), imponer: likePoner('im'),
  prevenir: { stem: 'ie', yo: 'prevengo', preteritoStem: 'previn', futuroStem: 'prevendr', gerundio: 'previniendo', imperativo: 'prevén' },
  bendecir: { stem: 'i', yo: 'bendigo', preterito: pastJ('bendi'), gerundio: 'bendiciendo' },
  predecir: { stem: 'i', yo: 'predigo', preterito: pastJ('predi'), gerundio: 'prediciendo', participio: 'predicho' },
  prever: {
    presente: ['preveo', 'prevés', 'prevé', 'prevemos', 'prevéis', 'prevén'], preterito: ['preví', 'previste', 'previó', 'previmos', 'previsteis', 'previeron'],
    imperfecto: ['preveía', 'preveías', 'preveía', 'preveíamos', 'preveíais', 'preveían'], participio: 'previsto',
  },
  freír: {
    presente: ['frío', 'fríes', 'fríe', 'freímos', 'freís', 'fríen'], preterito: ['freí', 'freíste', 'frio', 'freímos', 'freísteis', 'frieron'],
    futuroStem: 'freir', gerundio: 'friendo', participio: 'frito', imperativo: 'fríe',
    subjuntivo: ['fría', 'frías', 'fría', 'friamos', 'friais', 'frían'],
  },
  prohibir: {
    presente: ['prohíbo', 'prohíbes', 'prohíbe', 'prohibimos', 'prohibís', 'prohíben'],
    subjuntivo: ['prohíba', 'prohíbas', 'prohíba', 'prohibamos', 'prohibáis', 'prohíban'],
  },
  actuar: { presente: ['actúo', 'actúas', 'actúa', 'actuamos', 'actuáis', 'actúan'] },
  situar: { presente: ['sitúo', 'sitúas', 'sitúa', 'situamos', 'situáis', 'sitúan'] },
  enfriar: { presente: ['enfrío', 'enfrías', 'enfría', 'enfriamos', 'enfriáis', 'enfrían'] },
  imprimir: { participio: 'impreso' },
  ubicar: {}, marcar: {}, dividir: {}, comparar: {}, limitar: {}, coincidir: {}, cultivar: {}, cavar: {}, repartir: {}, transportar: {}, juntar: {},
  arrancar: {}, opinar: {}, declarar: {}, suspender: {}, criticar: {}, alabar: {}, protestar: {}, quejar: {}, disfrazar: {}, aburrir: {},
  aplaudir: {}, animar: {}, agitar: {}, brillar: {}, alquilar: {}, exagerar: {}, gozar: {}, impresionar: {}, felicitar: {}, explorar: {}, arrastrar: {},
  ahogar: {}, resbalar: {}, rescatar: {}, arriesgar: {}, depender: {}, atrapar: {}, navegar: {}, flotar: {}, hundir: {}, pescar: {}, soplar: {}, atar: {},
  conservar: {}, consistir: {}, contemplar: {}, agotar: {}, conquistar: {}, derrotar: {}, invadir: {}, disparar: {}, vigilar: {}, combatir: {}, golpear: {},
  pegar: {}, ordenar: {}, destrozar: {}, reservar: {}, alojar: {}, cancelar: {}, confirmar: {}, fundar: {}, heredar: {}, condenar: {}, dominar: {},
  arrodillar: {}, instalar: {}, clavar: {}, barrer: {}, ocupar: {}, sacudir: {}, estropear: {}, arruinar: {}, charlar: {}, fumar: {}, pasear: {},
  susurrar: {}, acariciar: {}, bromear: {}, interrumpir: {}, sangrar: {}, vomitar: {}, operar: {}, sudar: {}, desmayar: {}, picar: {}, aliviar: {},
  marear: {}, recuperar: {}, lastimar: {}, contaminar: {}, generar: {}, estallar: {}, explotar: {}, arder: {}, amenazar: {}, afectar: {}, percibir: {},
  notar: {}, detectar: {}, experimentar: {}, inspirar: {}, asegurar: {}, adaptar: {}, bucear: {}, fijar: {}, analizar: {}, descifrar: {}, interpretar: {},
  determinar: {}, identificar: {}, examinar: {}, revelar: {}, patear: {}, inclinar: {}, deslizar: {}, batir: {}, fracasar: {}, participar: {}, empatar: {},
  enfrentar: {}, retirar: {}, pronunciar: {}, repasar: {}, subrayar: {}, resumir: {}, dictar: {}, concentrar: {}, asistir: {}, encargar: {}, combinar: {},
  ajustar: {}, planchar: {}, diseñar: {}, elaborar: {}, imitar: {}, sumar: {}, restar: {}, multiplicar: {}, transcurrir: {}, retrasar: {},
  atrasar: {}, adelantar: {}, iniciar: {}, finalizar: {}, consumir: {}, pelar: {}, tragar: {}, masticar: {}, chupar: {}, honrar: {}, resucitar: {},
  lamentar: {}, iluminar: {}, suplicar: {}, divorciar: {}, comprometer: {}, traicionar: {}, adoptar: {}, insultar: {}, burlar: {}, culpar: {}, admitir: {},
  fabricar: {}, negociar: {}, emplear: {}, renunciar: {}, administrar: {}, garantizar: {}, plantear: {}, implicar: {}, relacionar: {}, provocar: {},
  causar: {}, justificar: {}, basar: {}, resultar: {}, narrar: {}, asesinar: {}, acusar: {}, arrestar: {}, sospechar: {}, secuestrar: {}, cometer: {},
  zarpar: {}, embarcar: {}, abordar: {}, trasladar: {}, autorizar: {}, registrar: {}, obligar: {}, aprovechar: {}, desperdiciar: {}, insistir: {},
  ingresar: {},
  // B2
  emitir: {}, derretir: { stem: 'i', weak: 'derrit' }, evacuar: {}, variar: { presente: ['varío', 'varías', 'varía', 'variamos', 'variáis', 'varían'] },
  provenir: { stem: 'ie', yo: 'provengo', preteritoStem: 'provin', futuroStem: 'provendr', gerundio: 'proviniendo', imperativo: 'provén' },
  aislar: { presente: ['aíslo', 'aíslas', 'aísla', 'aislamos', 'aisláis', 'aíslan'] }, carecer: { yo: 'carezco' }, obedecer: { yo: 'obedezco' },
  complacer: { yo: 'complazco' }, florecer: { yo: 'florezco' }, envejecer: { yo: 'envejezco' }, padecer: { yo: 'padezco' }, fortalecer: { yo: 'fortalezco' },
  abastecer: { yo: 'abastezco' }, estremecer: { yo: 'estremezco' }, regar: { stem: 'ie' }, fingir: { yo: 'finjo' }, acoger: { yo: 'acojo' },
  infringir: { yo: 'infrinjo' }, restringir: { yo: 'restrinjo' }, entretener: likeTener('entre'),
  guiar: { presente: ['guío', 'guías', 'guía', 'guiamos', 'guiáis', 'guían'] },
  esquiar: { presente: ['esquío', 'esquías', 'esquía', 'esquiamos', 'esquiáis', 'esquían'] }, tropezar: { stem: 'ie' },
  concebir: { stem: 'i', weak: 'concib' }, requerir: { stem: 'ie', weak: 'requir' }, confundir: {}, evadir: {}, reconstruir: withY('reconstru'),
  fluir: withY('flu'), exhibir: {}, excavar: {}, extinguir: { yo: 'extingo' },
  roer: { preterito: ['roí', 'roíste', 'royó', 'roímos', 'roísteis', 'royeron'], gerundio: 'royendo', participio: 'roído' }, esforzar: { stem: 'ue' },
  forjar: {},
  contradecir: {
    stem: 'i', yo: 'contradigo', preterito: pastJ('contradi'), futuroStem: 'contradecir', gerundio: 'contradiciendo', participio: 'contradicho', imperativo: 'contradice',
  },
  graduar: { presente: ['gradúo', 'gradúas', 'gradúa', 'graduamos', 'graduáis', 'gradúan'] }, conmover: { stem: 'ue' },
  consentir: { stem: 'ie', weak: 'consint' }, desconfiar: { presente: ['desconfío', 'desconfías', 'desconfía', 'desconfiamos', 'desconfiáis', 'desconfían'] },
  complicar: {}, desmentir: { stem: 'ie', weak: 'desmint' }, reproducir: withDuj('repro'), legislar: {},
  desafiar: { presente: ['desafío', 'desafías', 'desafía', 'desafiamos', 'desafiáis', 'desafían'] },
  ampliar: { presente: ['amplío', 'amplías', 'amplía', 'ampliamos', 'ampliáis', 'amplían'] },
  desviar: { presente: ['desvío', 'desvías', 'desvía', 'desviamos', 'desviáis', 'desvían'] }, proseguir: { stem: 'i', yo: 'prosigo', weak: 'prosigu' },
  pudrir: { participio: 'podrido' }, expulsar: {}, acumular: {}, ocasionar: {}, elevar: {}, alzar: {}, retroceder: {}, acceder: {}, aproximar: {},
  simular: {}, equipar: {}, disimular: {}, insinuar: { presente: ['insinúo', 'insinúas', 'insinúa', 'insinuamos', 'insinuáis', 'insinúan'] }, improvisar: {}, ofender: {}, pillar: {}, comentar: {}, despistar: {}, cabalgar: {}, educar: {},
  cepillar: {}, tranquilizar: {}, acomodar: {}, presumir: {}, sujetar: {}, amarrar: {}, frotar: {}, agachar: {}, domar: {}, asaltar: {}, fugar: {},
  apuñalar: {}, atropellar: {}, derribar: {}, coquetear: {}, brindar: {}, convivir: {}, adornar: {}, afeitar: {}, deslumbrar: {}, tolerar: {}, integrar: {},
  persuadir: {}, predicar: {}, coexistir: {}, restaurar: {}, falsificar: {}, valorar: {}, apreciar: {}, posar: {}, retratar: {}, plasmar: {}, suspirar: {},
  reflejar: {}, murmurar: {}, fascinar: {}, deteriorar: {}, preservar: {}, decorar: {}, asombrar: {}, programar: {}, actualizar: {}, descargar: {},
  verificar: {}, procesar: {}, almacenar: {}, precisar: {}, transmitir: {}, captar: {}, emborrachar: {}, abusar: {}, ligar: {}, descuidar: {}, escupir: {},
  chillar: {}, desalojar: {}, especular: {}, perjudicar: {}, beneficiar: {}, incrementar: {}, equilibrar: {}, reformar: {}, proyectar: {}, encajar: {},
  desplazar: {}, inaugurar: {}, edificar: {}, meditar: {}, recitar: {}, absorber: {}, simbolizar: {}, obsesionar: {}, inquietar: {}, perturbar: {},
  vacilar: {}, rasgar: {}, delirar: {}, deformar: {}, escandalizar: {}, frenar: {}, acelerar: {}, rebajar: {}, aparcar: {}, patinar: {}, bombardear: {},
  refugiar: {}, fusilar: {}, ejecutar: {}, armar: {}, capitular: {}, mutilar: {}, exportar: {}, expandir: {}, madurar: {}, exceder: {}, promocionar: {},
  seleccionar: {}, calificar: {}, estimar: {}, fermentar: {}, esquivar: {}, desangrar: {}, inyectar: {}, dañar: {}, paralizar: {}, fracturar: {}, hinchar: {},
  estrenar: {}, protagonizar: {}, maquillar: {}, filmar: {}, degustar: {}, entrevistar: {}, jubilar: {}, liderar: {}, emprender: {}, gestionar: {},
  financiar: {}, evolucionar: {}, datar: {}, recolectar: {}, trazar: {}, oscilar: {}, ladrar: {}, escalar: {}, incendiar: {}, salpicar: {}, ahuyentar: {},
  subsistir: {}, sellar: {}, motivar: {}, recompensar: {}, prolongar: {}, lesionar: {}, destinar: {}, cansar: {}, rozar: {}, impulsar: {}, cojear: {},
  afrontar: {}, reinar: {}, pactar: {}, debatir: {}, demandar: {}, denunciar: {}, testificar: {}, apelar: {}, sancionar: {}, argumentar: {}, razonar: {},
  cuestionar: {}, ensayar: {}, mencionar: {}, citar: {}, evaluar: { presente: ['evalúo', 'evalúas', 'evalúa', 'evaluamos', 'evaluáis', 'evalúan'] }, refutar: {}, despreciar: {}, envidiar: {}, vengar: {}, decepcionar: {}, desahogar: {},
  detestar: {}, añorar: {}, resignar: {}, canalizar: {}, filtrar: {}, perdurar: {}, abarcar: {}, perforar: {}, desgastar: {}, bombear: {}, difundir: {},
  aferrar: {}, culminar: {}, vagar: {}, devorar: {}, arrebatar: {},
  // Shop packs
  recortar: {}, bordar: {}, coleccionar: {}, acampar: {}, tararear: {}, silbar: {}, afinar: {}, ronronear: {}, lamer: {}, arañar: {}, vacunar: {}, mimar: {}, abrochar: {},
  regañar: {}, reconciliar: {}, estornudar: {}, toser: {}, persignar: {}, recetar: {}, estirar: {}, trotar: {}, amamantar: {}, gatear: {}, independizar: {}, facturar: {},
  hospedar: {}, sanar: {}, proclamar: {}, apartar: {}, sonrojar: {}, bostezar: {}, hornear: {}, asar: {}, amasar: {}, rebanar: {}, sazonar: {},
  maullar: { presente: ['maúllo', 'maúllas', 'maúlla', 'maullamos', 'maulláis', 'maúllan'] },
  malcriar: { presente: ['malcrío', 'malcrías', 'malcría', 'malcriamos', 'malcriáis', 'malcrían'] },
  vendar: {}, desinfectar: {}, hospitalizar: {}, clasificar: {}, desafinar: {}, postular: {}, cotizar: {}, fichar: {}, atornillar: {}, aflojar: {}, soldar: { stem: 'ue' },
  reclamar: {}, regatear: {}, desembarcar: {}, depilar: {}, depositar: {}, endeudar: {}, desinstalar: {}, depurar: {}, interrogar: {}, absolver: { stem: 'ue', participio: 'absuelto' },
  molar: {}, flipar: {}, rayar: {}, shippear: {}, currar: {}, cachar: {}, suscribir: { participio: 'suscrito' }, etiquetar: {}, reenviar: { presente: ['reenvío', 'reenvías', 'reenvía', 'reenviamos', 'reenviáis', 'reenvían'] },
  reiniciar: {}, silenciar: {}, bloquear: {}, dimitir: {}, clonar: {}, evaporar: {}, colar: { stem: 'ue' }, trasnochar: {}, madrugar: {}, desvelar: {}, juzgar: {},
  humillar: {}, profetizar: {}, segar: { stem: 'ie' }, cesar: {}, sobrellevar: {}, reciclar: {}, reutilizar: {}, reclutar: {}, rimar: {},
  rugir: { yo: 'rujo' }, reprobar: { stem: 'ue' }, precalentar: { stem: 'ie' },
  gruñir: { preterito: ['gruñí', 'gruñiste', 'gruñó', 'gruñimos', 'gruñisteis', 'gruñeron'], gerundio: 'gruñendo' },
  teñir: { stem: 'i', weak: 'tiñ', preterito: ['teñí', 'teñiste', 'tiñó', 'teñimos', 'teñisteis', 'tiñeron'], gerundio: 'tiñendo' },
  maldecir: { stem: 'i', yo: 'maldigo', preterito: pastJ('maldi'), gerundio: 'maldiciendo' },
  sofreír: {
    presente: ['sofrío', 'sofríes', 'sofríe', 'sofreímos', 'sofreís', 'sofríen'], preterito: ['sofreí', 'sofreíste', 'sofrió', 'sofreímos', 'sofreísteis', 'sofrieron'],
    futuroStem: 'sofreir', gerundio: 'sofriendo', participio: 'sofrito', imperativo: 'sofríe',
    subjuntivo: ['sofría', 'sofrías', 'sofría', 'sofriamos', 'sofriáis', 'sofrían'],
  },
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
const CONDITIONAL = ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían']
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

/** Present subjunctive: habl-o → hable, com-o → coma. The verbs in -er and -ir keep an irregular yo in every person (tengo → tengamos). */
function subjunctive(verb: string, spec: VerbSpec, presente: string[]): string[] {
  const stem = verb.slice(0, -2)
  if (verb.endsWith('ar')) {
    const soft = (s: string) => (/gu$/.test(s) ? s.replace(/gu$/, 'gü') : beforeE(s))
    return ['e', 'es', 'e', 'emos', 'éis', 'en'].map((e, i) => soft(presente[i].replace(/(o|as|a|amos|áis|ais|an)$/, '')) + e)
  }
  const yoStem = presente[0].slice(0, -1)
  // Without an irregular yo, e → ie and o → ue only happen where the stem is stressed: pueda, podamos.
  const unstressed = !spec.yo && !spec.presente && spec.stem ? spec.weak ?? (spec.stem === 'i' ? yoStem : stem) : yoStem
  return ['a', 'as', 'a', 'amos', 'áis', 'an'].map((e, i) => (STRESSED.includes(i) ? yoStem : unstressed) + e)
}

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
    condicional: CONDITIONAL.map((e) => (spec.futuroStem ?? verb) + e),
    subjuntivo: spec.subjuntivo ?? subjunctive(verb, spec, presente),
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
