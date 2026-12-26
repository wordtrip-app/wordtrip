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
  /** Only il: il faut, il pleut. The other persons are empty. */
  impersonal?: true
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

/** mettre, permettre, promettre… */
const likeMettre = (prefix: string): VerbSpec => ({
  present: ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'].map((f) => prefix + f), participe: `${prefix}mis`,
})

/** conduire, construire, traduire…: stem without -re. */
const likeConduire = (stem: string): VerbSpec => ({ present: ['s', 's', 't', 'sons', 'sez', 'sent'].map((e) => stem + e), participe: `${stem}t` })

/** connaître, disparaître…: stem without -aître. */
const likeConnaitre = (stem: string): VerbSpec => ({
  present: ['ais', 'ais', 'aît', 'aissons', 'aissez', 'aissent'].map((e) => stem + e), participe: `${stem}u`,
})

/** ouvrir, offrir…: they take the present of the verbs in -er. */
const likeOuvrir = (stem: string): VerbSpec => ({
  present: ['re', 'res', 're', 'rons', 'rez', 'rent'].map((e) => stem + e), participe: `${stem}ert`, imperatif: ['re', 'rons', 'rez'].map((e) => stem + e),
})

/** craindre, peindre, éteindre…: the d falls (je crains, nous craignons). Stem without -ndre. */
const likeCraindre = (stem: string): VerbSpec => ({
  present: ['ns', 'ns', 'nt', 'gnons', 'gnez', 'gnent'].map((e) => stem + e), participe: `${stem}nt`,
})

/** vaincre, convaincre: vainc, nous vainquons. */
const likeVaincre = (prefix: string): VerbSpec => ({
  present: ['vaincs', 'vaincs', 'vainc', 'vainquons', 'vainquez', 'vainquent'].map((f) => prefix + f), participe: `${prefix}vaincu`,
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
  devoir: { present: ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], futurStem: 'devr', participe: 'dû', imperatif: [] },
  croire: { present: ['crois', 'crois', 'croit', 'croyons', 'croyez', 'croient'], participe: 'cru' },
  boire: { present: ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], participe: 'bu' },
  recevoir: { present: ['reçois', 'reçois', 'reçoit', 'recevons', 'recevez', 'reçoivent'], futurStem: 'recevr', participe: 'reçu' },
  lire: { present: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'], participe: 'lu' },
  écrire: { present: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], participe: 'écrit' },
  rire: { present: ['ris', 'ris', 'rit', 'rions', 'riez', 'rient'], participe: 'ri' },
  suivre: { present: ['suis', 'suis', 'suit', 'suivons', 'suivez', 'suivent'], participe: 'suivi' },
  plaire: { present: ['plais', 'plais', 'plaît', 'plaisons', 'plaisez', 'plaisent'], participe: 'plu' },
  courir: { present: ['cours', 'cours', 'court', 'courons', 'courez', 'courent'], futurStem: 'courr', participe: 'couru' },
  mourir: { present: ['meurs', 'meurs', 'meurt', 'mourons', 'mourez', 'meurent'], futurStem: 'mourr', participe: 'mort', etre: true },
  naître: { present: ['nais', 'nais', 'naît', 'naissons', 'naissez', 'naissent'], participe: 'né', etre: true },
  asseoir: { present: ['assieds', 'assieds', 'assied', 'asseyons', 'asseyez', 'asseyent'], futurStem: 'assiér', participe: 'assis' },
  falloir: {
    impersonal: true, present: ['', '', 'faut', '', '', ''], imparfaitStem: 'fall', futurStem: 'faudr', participe: 'fallu', gerondif: '',
    subjonctif: ['', '', 'faille', '', '', ''], imperatif: [],
  },
  pleuvoir: {
    impersonal: true, present: ['', '', 'pleut', '', '', ''], imparfaitStem: 'pleuv', futurStem: 'pleuvr', participe: 'plu', gerondif: 'pleuvant',
    subjonctif: ['', '', 'pleuve', '', '', ''], imperatif: [],
  },
  connaître: likeConnaitre('conn'), disparaître: likeConnaitre('dispar'), apparaître: likeConnaitre('appar'), paraître: likeConnaitre('par'),
  mettre: likeMettre(''), permettre: likeMettre('per'), promettre: likeMettre('pro'),
  apprendre: likePrendre('ap'), comprendre: likePrendre('com'),
  tenir: likeVenir('t'), revenir: likeVenir('rev', true), devenir: likeVenir('dev', true),
  sortir: likePartir('sort', true), dormir: likePartir('dorm'), sentir: likePartir('sent'), servir: likePartir('serv'),
  ouvrir: likeOuvrir('ouv'), offrir: likeOuvrir('off'),
  conduire: likeConduire('condui'), construire: likeConduire('construi'), détruire: likeConduire('détrui'),
  acheter: { mute: 'achèt' }, lever: { mute: 'lèv' }, préférer: { mute: 'préfèr' }, espérer: { mute: 'espèr' }, répéter: { mute: 'répèt' },
  payer: { mute: 'pai' }, essayer: { mute: 'essai' }, envoyer: { mute: 'envoi', futurStem: 'enverr' },
  passer: { etre: true }, rester: { etre: true }, tomber: { etre: true }, monter: { etre: true }, descendre: { etre: true }, retourner: { etre: true },
  penser: {}, poser: {}, terminer: {}, bosser: {}, trouver: {}, attendre: {}, observer: {}, réfléchir: {}, oublier: {}, demander: {}, chercher: {}, aider: {}, travailler: {}, écouter: {},
  entendre: {}, commencer: {}, répondre: {}, perdre: {}, fermer: {}, montrer: {}, manger: {}, jouer: {}, nager: {}, laisser: {}, changer: {},
  porter: {}, garder: {}, préparer: {}, pleurer: {}, marcher: {}, tourner: {}, arrêter: {}, traverser: {}, rencontrer: {}, visiter: {}, rouler: {},
  toucher: {}, tirer: {}, pousser: {}, respirer: {}, guérir: {}, réveiller: {}, coucher: {}, laver: {}, habiller: {}, vendre: {}, coûter: {},
  choisir: {}, réserver: {}, gagner: {}, inviter: {}, sauter: {}, danser: {}, chanter: {}, fêter: {}, raconter: {}, rêver: {}, amuser: {}, lancer: {},
  couper: {}, goûter: {}, compter: {}, commander: {}, étudier: {}, expliquer: {}, utiliser: {}, cuisiner: {}, quitter: {}, continuer: {},
  remercier: {}, manquer: {}, décider: {}, embrasser: {},
  sourire: { present: ['souris', 'souris', 'sourit', 'sourions', 'souriez', 'sourient'], participe: 'souri' },
  fuir: { present: ['fuis', 'fuis', 'fuit', 'fuyons', 'fuyez', 'fuient'], participe: 'fui' },
  battre: { present: ['bats', 'bats', 'bat', 'battons', 'battez', 'battent'], participe: 'battu' },
  suffire: { present: ['suffis', 'suffis', 'suffit', 'suffisons', 'suffisez', 'suffisent'], participe: 'suffi' },
  valoir: { present: ['vaux', 'vaux', 'vaut', 'valons', 'valez', 'valent'], futurStem: 'vaudr', participe: 'valu', subjonctif: ['vaille', 'vailles', 'vaille', 'valions', 'valiez', 'vaillent'] },
  taire: { present: ['tais', 'tais', 'tait', 'taisons', 'taisez', 'taisent'], participe: 'tu' },
  craindre: likeCraindre('crai'), plaindre: likeCraindre('plai'), peindre: likeCraindre('pei'), éteindre: likeCraindre('étei'),
  contrôler: {}, corriger: {}, vaincre: likeVaincre(''), convaincre: likeVaincre('con'), traduire: likeConduire('tradui'),
  prévenir: likeVenir('prév'), obtenir: likeVenir('obt'), appartenir: likeVenir('appart'), surprendre: likePrendre('sur'),
  reconnaître: likeConnaitre('reconn'), découvrir: likeOuvrir('découv'), souffrir: likeOuvrir('souff'), mentir: likePartir('ment'),
  enlever: { mute: 'enlèv' }, élever: { mute: 'élèv' }, amener: { mute: 'amèn' }, emmener: { mute: 'emmèn' }, peser: { mute: 'pès' },
  rappeler: { mute: 'rappell' }, jeter: { mute: 'jett' }, protéger: { mute: 'protèg' }, sécher: { mute: 'sèch' }, inquiéter: { mute: 'inquièt' }, libérer: { mute: 'libèr' },
  ennuyer: { mute: 'ennui' }, essuyer: { mute: 'essui' }, nettoyer: { mute: 'nettoi' }, appuyer: { mute: 'appui' },
  présenter: {}, remplir: {}, signer: {}, sembler: {}, exister: {}, accepter: {}, refuser: {}, accompagner: {}, vérifier: {}, ajouter: {}, déranger: {},
  voler: {}, allumer: {}, réussir: {}, imaginer: {}, inventer: {}, fonctionner: {}, annoncer: {}, retrouver: {}, supposer: {}, approcher: {}, tuer: {},
  punir: {}, enfermer: {}, accuser: {}, avouer: {}, juger: {}, défendre: {}, jurer: {}, empêcher: {}, pardonner: {}, échapper: {}, conseiller: {},
  emprunter: {}, prêter: {}, rendre: {}, proposer: {}, intéresser: {}, partager: {}, noter: {}, exploser: {}, brûler: {}, sauver: {}, trembler: {},
  menacer: {}, éviter: {}, risquer: {}, crier: {}, attraper: {}, casser: {}, naviguer: {}, pêcher: {}, plonger: {}, flotter: {}, couler: {}, attacher: {},
  glisser: {}, admirer: {}, ramasser: {}, briller: {}, bouger: {}, rater: {}, apporter: {}, grimper: {}, avancer: {}, reculer: {}, reposer: {},
  dépêcher: {}, ralentir: {}, respecter: {}, durer: {}, tromper: {}, remarquer: {}, supporter: {}, planter: {}, arroser: {}, grandir: {}, marier: {},
  nourrir: {}, caresser: {}, soigner: {}, ressembler: {}, occuper: {}, prier: {}, regretter: {}, dépenser: {}, louer: {}, emporter: {}, réparer: {},
  échanger: {}, profiter: {}, livrer: {}, traiter: {}, assurer: {}, mélanger: {}, griller: {}, verser: {}, éplucher: {}, avaler: {}, mordre: {},
  remplacer: {}, rapporter: {}, débarrasser: {}, ranger: {}, déposer: {}, dessiner: {}, coller: {}, déguiser: {}, créer: {}, applaudir: {}, moquer: {},
  frapper: {}, deviner: {}, organiser: {}, résister: {}, diriger: {}, obéir: {}, souhaiter: {}, transformer: {}, représenter: {}, oser: {}, mériter: {},
  prouver: {}, récolter: {}, agacer: {},
  geler: { mute: 'gèl' }, crever: { mute: 'crèv' }, promener: { mute: 'promèn' }, ramener: { mute: 'ramèn' }, semer: { mute: 'sèm' }, mener: { mute: 'mèn' }, relever: { mute: 'relèv' }, soulever: { mute: 'soulèv' },
  régner: { mute: 'règn' }, célébrer: { mute: 'célèbr' }, accélérer: { mute: 'accélèr' }, récupérer: { mute: 'récupèr' }, gérer: { mute: 'gèr' }, repérer: { mute: 'repèr' }, exagérer: { mute: 'exagèr' }, suggérer: { mute: 'suggèr' },
  céder: { mute: 'cèd' }, lécher: { mute: 'lèch' }, balayer: { mute: 'balai' }, pagayer: { mute: 'pagai' }, effrayer: { mute: 'effrai' }, employer: { mute: 'emploi' }, renvoyer: { mute: 'renvoi', futurStem: 'renverr' },
  rejoindre: likeCraindre('rejoi'), atteindre: likeCraindre('attei'), teindre: likeCraindre('tei'), joindre: likeCraindre('joi'),
  transmettre: likeMettre('trans'), commettre: likeMettre('com'), admettre: likeMettre('ad'),
  soutenir: likeVenir('sout'), retenir: likeVenir('ret'), maintenir: likeVenir('maint'), souvenir: likeVenir('souv'), provenir: likeVenir('prov', true),
  produire: likeConduire('produi'), réduire: likeConduire('rédui'), séduire: likeConduire('sédui'), ressentir: likePartir('ressent'), endormir: likePartir('endorm'), couvrir: likeOuvrir('couv'),
  accueillir: { ...likeOuvrir('accueill'), present: ['accueille', 'accueilles', 'accueille', 'accueillons', 'accueillez', 'accueillent'], futurStem: 'accueiller', participe: 'accueilli', imperatif: ['accueille', 'accueillons', 'accueillez'] },
  apercevoir: { present: ['aperçois', 'aperçois', 'aperçoit', 'apercevons', 'apercevez', 'aperçoivent'], futurStem: 'apercevr', participe: 'aperçu' },
  percevoir: { present: ['perçois', 'perçois', 'perçoit', 'percevons', 'percevez', 'perçoivent'], futurStem: 'percevr', participe: 'perçu' },
  coudre: { present: ['couds', 'couds', 'coud', 'cousons', 'cousez', 'cousent'], participe: 'cousu' },
  poursuivre: { present: ['poursuis', 'poursuis', 'poursuit', 'poursuivons', 'poursuivez', 'poursuivent'], participe: 'poursuivi' },
  survivre: { present: ['survis', 'survis', 'survit', 'survivons', 'survivez', 'survivent'], participe: 'survécu' },
  combattre: { present: ['combats', 'combats', 'combat', 'combattons', 'combattez', 'combattent'], participe: 'combattu' },
  conclure: { present: ['conclus', 'conclus', 'conclut', 'concluons', 'concluez', 'concluent'], participe: 'conclu' },
  interdire: { present: ['interdis', 'interdis', 'interdit', 'interdisons', 'interdisez', 'interdisent'], participe: 'interdit' },
  prédire: { present: ['prédis', 'prédis', 'prédit', 'prédisons', 'prédisez', 'prédisent'], participe: 'prédit' },
  extraire: { present: ['extrais', 'extrais', 'extrait', 'extrayons', 'extrayez', 'extraient'], participe: 'extrait' },
  rompre: { present: ['romps', 'romps', 'rompt', 'rompons', 'rompez', 'rompent'] },
  parvenir: likeVenir('parv', true), repeindre: likeCraindre('repei'),
  distraire: { present: ['distrais', 'distrais', 'distrait', 'distrayons', 'distrayez', 'distraient'], participe: 'distrait' },
  charger: {}, décharger: {}, transporter: {}, embarquer: {}, débarquer: {}, déplacer: {}, retarder: {}, patienter: {}, franchir: {}, accrocher: {}, renverser: {},
  relier: {}, skier: {}, freiner: {}, fondre: {}, dépasser: {}, entraîner: {}, équiper: {}, déraper: {}, blesser: {}, tordre: {}, méfier: {}, sculpter: {},
  encadrer: {}, photographier: {}, exposer: {}, inspirer: {}, imiter: {}, apprécier: {}, exprimer: {}, tracer: {}, effacer: {}, décorer: {}, copier: {},
  critiquer: {}, ramer: {}, camper: {}, explorer: {}, contempler: {}, creuser: {}, éloigner: {}, résonner: {}, abriter: {}, enfoncer: {}, dominer: {},
  éclairer: {}, surgir: {}, guetter: {}, mesurer: {}, souffler: {}, enregistrer: {}, signaler: {}, étonner: {}, percer: {}, écrouler: {}, pencher: {},
  nicher: {}, lâcher: {}, arracher: {}, marquer: {}, indiquer: {}, examiner: {}, consister: {}, tenter: {}, réunir: {}, conserver: {}, établir: {}, réclamer: {},
  tisser: {}, envoler: {}, gonfler: {}, déchirer: {}, redouter: {}, affronter: {}, secouer: {}, égarer: {}, repousser: {}, saluer: {}, dissimuler: {},
  tousser: {}, frissonner: {}, envelopper: {}, douter: {}, hésiter: {}, confondre: {}, soupçonner: {}, contourner: {}, négocier: {}, investir: {}, embaucher: {},
  licencier: {}, développer: {}, fonder: {}, atterrir: {}, agenouiller: {}, tanner: {}, tremper: {}, marchander: {}, faufiler: {}, fabriquer: {}, emballer: {},
  frotter: {}, presser: {}, piquer: {}, répandre: {}, importer: {}, errer: {}, dresser: {}, réchauffer: {}, rafraîchir: {}, allonger: {}, guider: {}, économiser: {},
  scintiller: {}, charmer: {}, hypnotiser: {}, mendier: {}, arnaquer: {}, cracher: {}, tricher: {}, bavarder: {}, conter: {}, attirer: {},
  entourer: {}, couronner: {}, vider: {}, trier: {}, rouiller: {}, entretenir: likeVenir('entret'), dépendre: {}, restaurer: {}, vibrer: {}, rassembler: {}, réagir: {}, enchaîner: {},
  déporter: {}, honorer: {}, dénoncer: {}, affirmer: {}, lutter: {}, bénir: {}, sacrer: {}, bâtir: {}, financer: {}, confesser: {}, chuchoter: {}, vouer: {},
  loger: {}, emménager: {}, déménager: {}, klaxonner: {}, stationner: {}, garer: {}, recruter: {}, cacher: {}, puiser: {}, noyer: { mute: 'noi' }, aménager: {}, enseigner: {},
  séparer: {}, enraciner: {}, stocker: {}, vieillir: {}, préserver: {}, recycler: {}, gaspiller: {}, améliorer: {}, agir: {}, cesser: {}, bondir: {}, gratter: {},
  dorer: {}, bronzer: {}, masser: {}, apprivoiser: {}, suspendre: {}, réjouir: {}, remuer: {}, jaillir: {}, gronder: {}, fumer: {}, refroidir: {}, évacuer: {},
  alerter: {}, surveiller: {}, paniquer: {}, précipiter: {}, autoriser: {}, calmer: {}, rassurer: {}, escalader: {}, capturer: {}, rattraper: {}, révolter: {},
  renoncer: {}, abolir: {}, témoigner: {}, obliger: {}, forcer: {}, briser: {}, trahir: {}, supplier: {}, condamner: {}, pédaler: {}, pondre: {},
  regonfler: {}, flâner: {}, détendre: {}, épouser: {}, fatiguer: {}, disputer: {}, évaporer: {}, saler: {}, transpirer: {}, hydrater: {}, exporter: {},
  chauffer: {}, rugir: {}, triompher: {}, épargner: {}, siffler: {}, huer: {}, ordonner: {}, fouiller: {}, dater: {}, faillir: { present: ['faillis', 'faillis', 'faillit', 'faillissons', 'faillissez', 'faillissent'], participe: 'failli' }, siroter: {},
  savourer: {}, accomplir: {}, résumer: {}, causer: {}, abîmer: {}, filmer: {}, estimer: {}, constater: {}, blaguer: {}, plaisanter: {},
  fixer: {}, placer: {}, former: {}, gêner: {}, pratiquer: {}, lier: {}, unir: {}, durcir: {}, salir: {}, pleurnicher: {}, étaler: {}, stopper: {}, rapprocher: {},
  augmenter: {}, diminuer: {}, aggraver: {}, hurler: {}, dévaler: {}, pourrir: {}, abandonner: {}, délivrer: {}, désobéir: {},
  remettre: likeMettre('re'),
  débattre: { present: ['débats', 'débats', 'débat', 'débattons', 'débattez', 'débattent'], participe: 'débattu' },
  interpréter: { mute: 'interprèt' },
  reprendre: likePrendre('re'),
  concourir: { present: ['concours', 'concours', 'concourt', 'concourons', 'concourez', 'concourent'], futurStem: 'concourr', participe: 'concouru' },
  interrompre: { present: ['interromps', 'interromps', 'interrompt', 'interrompons', 'interrompez', 'interrompent'] },
  traire: { present: ['trais', 'trais', 'trait', 'trayons', 'trayez', 'traient'], participe: 'trait' },
  digérer: { mute: 'digèr' },
  prévoir: { present: ['prévois', 'prévois', 'prévoit', 'prévoyons', 'prévoyez', 'prévoient'], participe: 'prévu' },
  régler: { mute: 'règl' },
  ronfler: {},
  capter: {}, modifier: {},
  résoudre: { present: ['résous', 'résous', 'résout', 'résolvons', 'résolvez', 'résolvent'], participe: 'résolu' },
  déduire: likeConduire('dédui'),
  assiéger: { mute: 'assièg' },
  élire: { present: ['élis', 'élis', 'élit', 'élisons', 'élisez', 'élisent'], participe: 'élu' },
  acquérir: { present: ['acquiers', 'acquiers', 'acquiert', 'acquérons', 'acquérez', 'acquièrent'], futurStem: 'acquerr', participe: 'acquis' },
  conquérir: { present: ['conquiers', 'conquiers', 'conquiert', 'conquérons', 'conquérez', 'conquièrent'], futurStem: 'conquerr', participe: 'conquis' },
  frire: { present: ['fris', 'fris', 'frit', 'faisons frire', 'faites frire', 'font frire'], participe: 'frit' },
  congeler: { mute: 'congèl' },
  secourir: { present: ['secours', 'secours', 'secourt', 'secourons', 'secourez', 'secourent'], futurStem: 'secourr', participe: 'secouru' },
  cueillir: { present: ['cueille', 'cueilles', 'cueille', 'cueillons', 'cueillez', 'cueillent'], futurStem: 'cueiller', imperatif: ['cueille', 'cueillons', 'cueillez'] },
  concevoir: { present: ['conçois', 'conçois', 'conçoit', 'concevons', 'concevez', 'conçoivent'], futurStem: 'concevr', participe: 'conçu' },
  reconstruire: likeConduire('reconstrui'),
  étinceler: { mute: 'étincell' },
  renaître: likeConnaitre('ren'),
  léguer: { mute: 'lègu' },
  craqueler: { mute: 'craquell' },
  considérer: { mute: 'considèr' },
  persévérer: { mute: 'persévèr' },
  rejeter: { mute: 'rejett' },
  abattre: { present: ['abats', 'abats', 'abat', 'abattons', 'abattez', 'abattent'], participe: 'abattu' },
  foncer: {}, démarrer: {}, engager: {}, parier: {}, miser: {}, accorder: {}, ruiner: {}, rembourser: {}, frimer: {}, rayer: {},
  déclarer: {}, consulter: {}, apaiser: {}, ratifier: {}, insister: {}, reformuler: {}, échauffer: {}, étirer: {}, participer: {}, remporter: {},
  surpasser: {}, persister: {}, qualifier: {}, encourager: {}, improviser: {}, composer: {}, emprisonner: {}, gémir: {}, brancher: {}, tartiner: {},
  affiner: {}, mûrir: {}, moisir: {}, râper: {}, virer: {}, multiplier: {}, diviser: {}, retirer: {}, enquêter: {}, interroger: {}, nier: {},
  élucider: {}, brouiller: {}, bombarder: {}, envahir: {}, capituler: {}, fermenter: {}, décapsuler: {}, survoler: {}, ravitailler: {},
  expérimenter: {}, agrandir: {}, démontrer: {}, calculer: {}, gouverner: {}, voter: {}, déballer: {}, empiler: {}, entasser: {}, astiquer: {},
  bricoler: {}, chiner: {}, taper: {}, plaider: {}, acquitter: {}, garantir: {}, égaliser: {}, discriminer: {}, neutraliser: {}, saisir: {},
  rénover: {}, percher: {}, héberger: {}, grincer: {}, miroiter: {}, installer: {}, remonter: {}, mijoter: {}, hacher: {}, assaisonner: {},
  rôtir: {}, pétrir: {}, farcir: {}, déguster: {}, mixer: {}, flamber: {}, piger: {}, encorder: {}, chuter: {}, réanimer: {}, dégager: {},
  grelotter: {}, hisser: {}, coincer: {}, baigner: {}, rajeunir: {}, maigrir: {}, grossir: {}, soulager: {}, saigner: {}, dribbler: {}, amarrer: {},
  insulter: {}, bousculer: {}, savonner: {}, rincer: {}, chambrer: {}, embêter: {}, distiller: {}, butiner: {}, bourdonner: {}, parfumer: {},
  éclore: { present: ['éclos', 'éclos', 'éclot', 'éclosons', 'éclosez', 'éclosent'], participe: 'éclos', etre: true },
  étendre: {}, faucher: {}, éternuer: {}, puer: {}, incarner: {}, déclamer: {}, maquiller: {}, acclamer: {}, rigoler: {}, encercler: {}, galoper: {},
  piller: {}, décoller: {}, assembler: {}, tester: {}, programmer: {}, automatiser: {}, propulser: {}, écraser: {}, vendanger: {}, recracher: {},
  embouteiller: {}, hériter: {}, abuser: {}, déboucher: {}, chasser: {}, traquer: {}, résider: {}, séjourner: {}, empailler: {}, aborder: {},
  attaquer: {}, chavirer: {}, évader: {}, balancer: {}, pendre: {}, méditer: {}, enliser: {}, jeûner: {}, engloutir: {}, baptiser: {},
  enterrer: {}, cambrioler: {}, dérober: {}, déjouer: {}, éroder: {}, plagier: {}, déchiffrer: {}, démasquer: {}, ricaner: {}, berner: {}, filer: {},
  incliner: {}, flatter: {}, comploter: {}, intriguer: {}, guillotiner: {}, exiger: {}, abdiquer: {}, exiler: {}, décapiter: {}, convoiter: {},
  esquisser: {}, croquer: {}, draguer: {}, vivoter: {}, divorcer: {}, flirter: {}, ravir: {}, fréquenter: {}, effondrer: {}, carboniser: {},
  consoler: {}, sangloter: {}, consacrer: {}, mobiliser: {}, rebâtir: {}, déborder: {}, authentifier: {}, vernir: {}, détailler: {}, vandaliser: {},
  inspecter: {}, ériger: {}, illuminer: {}, féliciter: {}, exaucer: {}, signifier: {}, surmonter: {}, prétendre: {}, recommencer: {}, souder: {},
  fouetter: {}, dénicher: {}, rouspéter: {}, sélectionner: {}, griffonner: {}, fusiller: {}, diffuser: {}, défier: {}, dérouler: {}, ruser: {},
  espionner: {}, blâmer: {}, polir: {}, encombrer: {}, sécuriser: {}, fusionner: {}, proclamer: {}, expirer: {}, heurter: {}, embellir: {},
  acheminer: {}, vanter: {}, épuiser: {}, perfectionner: {}, évoluer: {}, confirmer: {}, sonder: {}, camoufler: {}, infiltrer: {}, moderniser: {},
  déplorer: {}, réviser: {}, combiner: {}, annuler: {}, planifier: {}, effectuer: {}, préciser: {}, soutirer: {}, fuser: {}, entamer: {},
  exécuter: {}, compenser: {}, estomper: {}, hausser: {}, baisser: {},
  // Shop packs.
  aboyer: { mute: 'aboi' }, ronronner: {}, miauler: {}, adopter: {}, simuler: {}, éliminer: {}, gâter: {}, collectionner: {}, jongler: {}, fredonner: {}, fiancer: {}, rougir: {},
  réconcilier: {}, plaquer: {}, communier: {}, vomir: {}, bâiller: {}, composter: {},
  vacciner: {}, muscler: {}, ramper: {}, hiberner: {}, désinfecter: {}, ausculter: {},
  dorloter: {}, bercer: {}, allaiter: {},
  recopier: {}, réciter: {},
  épiler: {}, coiffer: {}, scanner: {}, raccourcir: {},
  renouveler: { mute: 'renouvell' }, moissonner: {}, panser: {}, instruire: likeConduire('instrui'), réfugier: {}, submerger: {}, ravager: {}, lamenter: {},
  bouillir: { present: ['bous', 'bous', 'bout', 'bouillons', 'bouillez', 'bouillent'] }, émincer: {}, saupoudrer: {}, égoutter: {}, bouder: {}, énerver: {}, râler: {}, accoucher: {},
  larguer: {},
  étouffer: {}, évanouir: {}, hospitaliser: {}, postuler: {}, démissionner: {},
  visser: {}, dévisser: {}, serrer: {}, desserrer: {}, souder: {}, poncer: {}, redoubler: {}, réviser: {}, tutoyer: { mute: 'tutoi' },
  cliquer: {}, connecter: {}, télécharger: {}, sauvegarder: {}, supprimer: {}, redémarrer: {}, imprimer: {}, endetter: {},
  piger: {}, barrer: {}, marrer: {}, désabonner: {}, liker: {}, taguer: {}, clavarder: {}, harceler: { mute: 'harcèl' }, ghoster: {}, divulgâcher: {}, décapsuler: {}, tituber: {},
  disperser: {}, consumer: {}, délaisser: {}, dompter: {}, glaner: {}, discerner: {}, purifier: {}, humilier: {}, périr: {}, resplendir: {}, flétrir: {}, embraser: {}, transpercer: {}, tondre: {}, tarir: {}, prolonger: {}, épuiser: {}, fortifier: {}, ôter: {}, distinguer: {}, forger: {}, conformer: {}, amasser: {}, raisonner: {}, mépriser: {}, reprocher: {}, dévorer: {}, bannir: {}, souper: {},
  canoniser: {}, confier: {}, feuilleter: { mute: 'feuillett' }, dédicacer: {},
  pointer: {}, étrenner: {},
  coder: {}, déboguer: {}, kiffer: {}, galérer: { mute: 'galèr' }, squatter: {}, magasiner: {}, jaser: {}, niaiser: {}, dracher: {}, enjailler: {},
  réfuter: {}, argumenter: {}, éclater: {},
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
  // il faut: the other persons don't exist.
  const said = (forms: string[]) => (spec.impersonal ? forms.map((f, i) => (i === 2 ? f : '')) : forms)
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
    imparfait: said(IMPARFAIT.map(imparfait)),
    futur: said(FUTUR.map((e) => futur + e)),
    conditionnel: said(IMPARFAIT.map((e) => futur + e)),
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
