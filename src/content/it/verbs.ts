// Italian verbs: the regular rules, and for each irregular verb only what breaks them.
// Persons, in order: io, tu, lui/lei/Lei, noi, voi, loro.

export const PERSONS = ['io', 'tu', 'lui, lei, Lei', 'noi', 'voi', 'loro'] as const

export type PersonalTense = 'presente' | 'imperfetto' | 'futuro' | 'condizionale' | 'congiuntivo' | 'congiuntivoImperfetto'
export const PERSONAL_TENSES: PersonalTense[] = ['presente', 'imperfetto', 'futuro', 'condizionale', 'congiuntivo', 'congiuntivoImperfetto']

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
  /** The same for the past subjunctive, only when it doesn't come from the imperfect: fosse, stesse. */
  congiuntivoImperfetto?: string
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
    participio: 'stato', congiuntivo: 'sia', congiuntivoImperfetto: 'fosse', imperativo: ['sii', 'siate'], essere: true,
  },
  avere: { presente: ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], futureStem: 'avr', congiuntivo: 'abbia', imperativo: ['abbi', 'abbiate'] },
  fare: { presente: ['faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], futureStem: 'far', oldStem: 'fac', participio: 'fatto', imperativo: ["fa'"] },
  dire: { presente: ['dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], oldStem: 'dic', participio: 'detto', imperativo: ["di'"] },
  andare: { presente: ['vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], futureStem: 'andr', imperativo: ["va'"], essere: true },
  stare: { presente: ['sto', 'stai', 'sta', 'stiamo', 'state', 'stanno'], futureStem: 'star', congiuntivo: 'stia', congiuntivoImperfetto: 'stesse', imperativo: ["sta'"], essere: true },
  dare: { presente: ['do', 'dai', 'dà', 'diamo', 'date', 'danno'], futureStem: 'dar', congiuntivo: 'dia', congiuntivoImperfetto: 'desse', imperativo: ["da'"] },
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
  // City 25 on.
  sbarcare: { essere: true }, trasportare: {}, caricare: {}, consumare: {}, soffiare: {}, sopportare: {}, sudare: {}, importare: {}, esportare: {}, approfittare: {},
  affrontare: {}, dipendere: { participio: 'dipeso', essere: true }, ritardare: {}, galleggiare: {}, pedalare: {}, frenare: {}, accelerare: {}, sorpassare: {},
  progettare: {}, restaurare: {}, sorseggiare: {}, macinare: {}, ispirare: {}, apprezzare: {}, adottare: {}, influenzare: {}, occupare: {}, liberare: {}, circolare: {},
  smontare: {}, rimontare: {}, sollevare: {}, spingere: { participio: 'spinto' }, realizzare: {}, finanziare: {}, collaborare: {}, minacciare: {}, calcolare: {},
  numerare: {}, trascinare: {}, collegare: {}, completare: {}, sommergere: { participio: 'sommerso' }, scavare: {}, seppellire: { isc: true }, pregare: {}, onorare: {},
  ritrovare: {}, rubare: {}, tacere: { presente: ['taccio', 'taci', 'tace', 'tacciamo', 'tacete', 'tacciono'], participio: 'taciuto' },
  distruggere: { participio: 'distrutto' }, decorare: {},
  estrarre: { presente: ['estraggo', 'estrai', 'estrae', 'estraiamo', 'estraete', 'estraggono'], futureStem: 'estrarr', oldStem: 'estra', participio: 'estratto' },
  togliere: { presente: ['tolgo', 'togli', 'toglie', 'togliamo', 'togliete', 'tolgono'], participio: 'tolto' },
  maledire: { presente: ['maledico', 'maledici', 'maledice', 'malediciamo', 'maledite', 'maledicono'], oldStem: 'maledic', participio: 'maledetto', imperativo: ['maledici'] },
  benedire: { presente: ['benedico', 'benedici', 'benedice', 'benediciamo', 'benedite', 'benedicono'], oldStem: 'benedic', participio: 'benedetto', imperativo: ['benedici'] },
  riportare: {}, mummificare: {},
  dedurre: { presente: ['deduco', 'deduci', 'deduce', 'deduciamo', 'deducete', 'deducono'], futureStem: 'dedurr', oldStem: 'deduc', participio: 'dedotto' },
  supporre: { presente: ['suppongo', 'supponi', 'suppone', 'supponiamo', 'supponete', 'suppongono'], futureStem: 'supporr', oldStem: 'suppon', participio: 'supposto' },
  verificare: {}, moltiplicare: {}, sommare: {},
  sottrarre: { presente: ['sottraggo', 'sottrai', 'sottrae', 'sottraiamo', 'sottraete', 'sottraggono'], futureStem: 'sottrarr', oldStem: 'sottra', participio: 'sottratto' },
  costringere: { participio: 'costretto' }, obbligare: {}, ipotizzare: {}, affermare: {}, negare: {}, esagerare: {}, puntare: {}, allineare: {}, orientare: {},
  accertare: {}, sfogliare: {}, consultare: {}, pubblicare: {}, riassumere: { participio: 'riassunto' }, citare: {}, diffondere: { participio: 'diffuso' },
  catalogare: {}, ricercare: {}, approfondire: { isc: true }, distinguere: { participio: 'distinto' }, interpretare: {}, trascrivere: { participio: 'trascritto' },
  assediare: {}, arrendere: { participio: 'arreso' }, sconfiggere: { participio: 'sconfitto' }, conquistare: {}, ferire: { isc: true },
  uccidere: { participio: 'ucciso' }, ammazzare: {}, comandare: {}, obbedire: { isc: true }, attaccare: {}, sparare: {}, tradire: { isc: true }, giurare: {},
  sussurrare: {}, origliare: {}, confessare: {}, rivelare: {}, svelare: {}, ereditare: {}, appartenere: likeTenere('appart', 'ete'), custodire: { isc: true },
  passeggiare: {}, percepire: { isc: true }, ammettere: { participio: 'ammesso' }, fidare: {}, vergognare: {}, insinuare: {}, incuriosire: { isc: true },
  scolpire: { isc: true }, intrecciare: {}, ricamare: {}, filare: {}, seccare: {}, setacciare: {}, impastare: {}, ormeggiare: {}, immergere: { participio: 'immerso' },
  remare: {}, fluttuare: {}, ammucchiare: {}, modellare: {}, affascinare: {}, corteggiare: {}, emozionare: {}, inquadrare: {}, scattare: {}, posare: {}, dedicare: {},
  rimpiangere: { participio: 'rimpianto' }, affacciare: {}, arrossire: { isc: true, essere: true }, ingelosire: { isc: true }, sospirare: {}, ricoverare: {}, operare: {},
  diagnosticare: {}, fasciare: {}, svenire: { ...likeTenere('sv', 'ite', { participio: 'svenuto', essere: true }), futureStem: 'svenir' }, starnutire: { isc: true },
  tossire: { isc: true }, vomitare: {}, ingoiare: {}, contagiare: {}, prescrivere: { participio: 'prescritto' }, raffreddare: {}, slogare: {}, medicare: {},
  vaccinare: {}, peggiorare: {}, migliorare: {}, sbucciare: {}, grattugiare: {}, affettare: {}, condire: { isc: true }, spremere: {}, marinare: {}, grigliare: {},
  arrostire: { isc: true }, apparecchiare: {}, sparecchiare: {}, saziare: {}, digerire: { isc: true }, assaporare: {}, competere: {}, pareggiare: {}, segnare: {},
  arbitrare: {}, tifare: {}, esultare: {}, sfidare: {}, scommettere: { participio: 'scommesso' }, qualificare: {}, inseguire: {}, rincorrere: { participio: 'rincorso' },
  arredare: {}, traslocare: {}, imbiancare: {}, ristrutturare: {}, spolverare: {}, spazzare: {}, sbirciare: {}, stendere: { participio: 'steso' }, votare: {},
  eleggere: { participio: 'eletto' }, governare: {}, protestare: {}, manifestare: {}, arrestare: {}, imprigionare: {}, censurare: {},
  opprimere: { participio: 'oppresso' }, rovesciare: {}, ribellare: {}, dimettere: { participio: 'dimesso' }, accarezzare: {}, miagolare: {}, graffiare: {},
  addestrare: {}, arrampicare: {}, inciampare: {}, leccare: {}, annusare: {}, abbaiare: {}, addomesticare: {}, nutrire: {}, sbadigliare: {}, negoziare: {}, trattare: {},
  garantire: { isc: true }, proclamare: {}, isolare: {}, disinfettare: {}, recuperare: {}, prevenire: likeTenere('prev', 'ite', { participio: 'prevenuto' }),
  accogliere: { presente: ['accolgo', 'accogli', 'accoglie', 'accogliamo', 'accogliete', 'accolgono'], participio: 'accolto' }, rappresentare: {},
  ricostruire: { isc: true }, regnare: {}, abdicare: {}, ritirare: {}, edificare: {}, trasmettere: { participio: 'trasmesso' }, invadere: { participio: 'invaso' },
  riutilizzare: {}, rimpiazzare: {}, sostituire: { isc: true }, mantenere: likeTenere('mant', 'ete'), convertire: {}, incoronare: {}, vibrare: {}, risuonare: {},
  inquinare: {}, riciclare: {}, sprecare: {},
  ridurre: { presente: ['riduco', 'riduci', 'riduce', 'riduciamo', 'riducete', 'riducono'], futureStem: 'ridurr', oldStem: 'riduc', participio: 'ridotto' },
  alimentare: {}, installare: {}, generare: {}, emettere: { participio: 'emesso' }, captare: {}, sostenere: likeTenere('sost', 'ete'), pronunciare: {}, balbettare: {},
  farfugliare: {}, memorizzare: {}, esercitare: {}, comunicare: {}, integrare: {}, emarginare: {}, addormentare: {}, russare: {},
  comporre: { presente: ['compongo', 'componi', 'compone', 'componiamo', 'componete', 'compongono'], futureStem: 'comporr', oldStem: 'compon', participio: 'composto' },
  esibire: { isc: true }, improvvisare: {}, intonare: {}, stonare: {}, accordare: {}, eseguire: {}, sussultare: {}, risvegliare: {}, celebrare: {}, brindare: {},
  augurare: {}, rintoccare: {}, specchiare: {}, pattinare: {}, invocare: {}, nevicare: {}, ghiacciare: {}, sciare: {}, slittare: {},
  percorrere: { participio: 'percorso' }, deragliare: {}, perforare: {}, inaugurare: {}, rallentare: {}, denunciare: {}, processare: {}, condannare: {},
  assolvere: { participio: 'assolto' }, accusare: {}, indagare: {}, testimoniare: {}, giudicare: {}, multare: {}, tassare: {}, risarcire: { isc: true }, dichiarare: {},
  rinchiudere: { participio: 'rinchiuso' }, torturare: {}, dirigere: { participio: 'diretto' }, recensire: { isc: true }, premiare: {}, criticare: {}, doppiare: {},
  commuovere: { participio: 'commosso' }, proiettare: {}, candidare: {}, debuttare: {}, fischiare: {}, investire: {}, licenziare: {}, gestire: { isc: true },
  depositare: {}, prelevare: {}, quotare: {}, aggiornare: {}, digitare: {}, cancellare: {}, ricaricare: {}, raccomandare: {}, concedere: { participio: 'concesso' },
  rifugiare: {}, tessere: {}, indossare: {}, sfoggiare: {}, fornire: { isc: true }, godere: { futureStem: 'godr' }, trascorrere: { participio: 'trascorso' },
  attirare: {}, recare: {}, presentare: {}, svolgere: { participio: 'svolto' },
  parere: { presente: ['paio', 'pari', 'pare', 'paiamo', 'parete', 'paiono'], futureStem: 'parr', participio: 'parso', essere: true }, sfilare: {}, abbinare: {},
  adattare: {}, promuovere: { participio: 'promosso' }, valutare: {}, fatturare: {}, notare: {}, considerare: {},
  avviare: { presente: ['avvio', 'avvii', 'avvia', 'avviamo', 'avviate', 'avviano'], congiuntivo: 'avvii' }, fabbricare: {}, assemblare: {}, scioperare: {}, regolare: {},
  unificare: {}, sciogliere: { presente: ['sciolgo', 'sciogli', 'scioglie', 'sciogliamo', 'sciogliete', 'sciolgono'], participio: 'sciolto' }, collaudare: {},
  sviluppare: {}, utilizzare: {}, effettuare: {}, salpare: { essere: true }, approdare: { essere: true }, attraccare: {}, virare: {}, smarrire: { isc: true },
  avvistare: {}, allagare: {}, inondare: {}, gettare: {}, buttare: {},
  risalire: { presente: ['risalgo', 'risali', 'risale', 'risaliamo', 'risalite', 'risalgono'], essere: true }, avanzare: { essere: true }, issare: {},
  franare: { essere: true }, fiancheggiare: {}, affaticare: {}, stancare: {}, tutelare: {}, preservare: {}, affollare: {}, limitare: {}, consentire: {},
  giungere: { participio: 'giunto', essere: true }, proseguire: {}, rientrare: { essere: true }, frequentare: {}, pendere: { participio: 'penduto' }, raddrizzare: {},
  inclinare: {}, crollare: { essere: true }, stabilizzare: {}, sperimentare: {}, sbagliare: {}, rimediare: {}, cedere: {}, compensare: {}, ruotare: {}, causare: {},
  provocare: {}, rilevare: {}, chiarire: { isc: true }, raffigurare: {}, commissionare: {},
  ritrarre: { presente: ['ritraggo', 'ritrai', 'ritrae', 'ritraiamo', 'ritraete', 'ritraggono'], futureStem: 'ritrarr', oldStem: 'ritra', participio: 'ritratto' },
  contemplare: {}, rinascere: { participio: 'rinato', essere: true }, perfezionare: {}, abbozzare: {}, incidere: { participio: 'inciso' }, donare: {},
  fondere: { participio: 'fuso' }, rivoluzionare: {},
  esporre: { presente: ['espongo', 'esponi', 'espone', 'esponiamo', 'esponete', 'espongono'], futureStem: 'esporr', oldStem: 'espon', participio: 'esposto' },
  galoppare: {}, cavalcare: {}, sorteggiare: {}, sventolare: {}, imbrogliare: {}, ingannare: {}, corrompere: { participio: 'corrotto' }, trionfare: {}, spronare: {},
  alleare: {}, rivendicare: {}, tramandare: {}, sbattere: {}, festeggiare: {}, farcire: { isc: true }, dibattere: {}, iscrivere: { participio: 'iscritto' },
  argomentare: {}, contestare: {}, definire: { isc: true }, formare: {}, intervenire: likeTenere('interv', 'ite', { participio: 'intervenuto', essere: true }),
  spasimare: {}, odiare: {}, avvelenare: {}, separare: {}, riconciliare: {}, rinunciare: {}, disubbidire: { isc: true }, impedire: { isc: true },
  respingere: { participio: 'respinto' }, scalare: {}, congelare: {}, precipitare: { essere: true }, riscaldare: {}, soccorrere: { participio: 'soccorso' },
  agganciare: {}, avventurare: {}, rispecchiare: {}, stringere: { participio: 'stretto' }, ripartire: { essere: true }, mascherare: {}, travestire: {}, vogare: {},
  commerciare: {}, arricchire: { isc: true }, sprofondare: { essere: true }, fingere: { participio: 'finto' }, svuotare: {},
  comparire: { presente: ['compaio', 'compari', 'compare', 'compariamo', 'comparite', 'compaiono'], participio: 'comparso', essere: true }, spopolare: {}, legiferare: {},
  stabilire: { isc: true }, abrogare: {}, emanare: {}, ratificare: {}, appellare: {}, stampare: {}, nominare: {}, approvare: {}, applicare: {},
  richiedere: { participio: 'richiesto' }, annullare: {},
  opporre: { presente: ['oppongo', 'opponi', 'oppone', 'opponiamo', 'opponete', 'oppongono'], futureStem: 'opporr', oldStem: 'oppon', participio: 'opposto' },
  predicare: {}, meditare: {}, digiunare: {}, ammansire: { isc: true }, spogliare: {}, elemosinare: {}, venerare: {}, rivolgere: { participio: 'rivolto' },
  demolire: { isc: true }, intonacare: {},
  sovrapporre: { presente: ['sovrappongo', 'sovrapponi', 'sovrappone', 'sovrapponiamo', 'sovrapponete', 'sovrappongono'], futureStem: 'sovrapporr', oldStem: 'sovrappon', participio: 'sovrapposto' },
  incastrare: {}, rivestire: {}, evadere: { participio: 'evaso', essere: true }, occultare: {}, arrotondare: {}, spuntare: {}, ampliare: {}, modificare: {},
  contenere: likeTenere('cont', 'ete'), eliminare: {}, sfollare: {}, riscattare: {}, risorgere: { participio: 'risorto', essere: true }, valorizzare: {},
  impoverire: { isc: true }, convivere: { futureStem: 'convivr', participio: 'convissuto' }, ambientare: {}, rivalutare: {}, riqualificare: {}, riferire: { isc: true },
  eruttare: {}, evacuare: {}, fumare: {}, colare: { essere: true }, devastare: {}, allertare: {}, monitorare: {}, sgomberare: {},
  avvenire: likeTenere('avv', 'ite', { participio: 'avvenuto', essere: true }), segnalare: {}, allontanare: {}, ragionare: {}, intuire: { isc: true }, incendiare: {},
  assistere: { participio: 'assistito' }, esclamare: {}, echeggiare: {}, scaturire: { isc: true, essere: true }, tracciare: {}, attribuire: { isc: true }, schizzare: {},
  innalzare: {}, saccheggiare: {}, colonizzare: {}, seminare: {}, mietere: { participio: 'mietuto' }, fiorire: { isc: true, essere: true }, potare: {}, irrigare: {},
  riscoprire: { participio: 'riscoperto' }, identificare: {}, risultare: {},
  compiere: { presente: ['compio', 'compi', 'compie', 'compiamo', 'compite', 'compiono'], participio: 'compiuto' },
  rinvenire: likeTenere('rinv', 'ite', { participio: 'rinvenuto' }), contrattare: {}, smascherare: {}, ricattare: {}, estorcere: { participio: 'estorto' },
  confiscare: {}, manovrare: {}, bloccare: {}, colpire: { isc: true }, commettere: { participio: 'commesso' }, sfruttare: {}, pretendere: { participio: 'preteso' },
  esigere: { participio: 'esatto' }, commemorare: {}, insistere: { participio: 'insistito' }, pascolare: {}, mungere: { participio: 'munto' }, tosare: {}, allevare: {},
  allungare: {}, stagionare: {}, annotare: {}, intagliare: {}, contribuire: { isc: true }, meritare: {},
  cuocere: { presente: ['cuocio', 'cuoci', 'cuoce', 'cuociamo', 'cuocete', 'cuociono'], participio: 'cotto' }, infornare: {}, lievitare: { essere: true },
  gesticolare: {}, strillare: {}, scongiurare: {}, arrangiare: {}, impazzire: { isc: true, essere: true }, accomodare: {}, pettegolare: {}, sfuggire: { essere: true },
  spiare: { presente: ['spio', 'spii', 'spia', 'spiamo', 'spiate', 'spiano'], congiuntivo: 'spii' }, vantare: {}, sbucare: { essere: true }, smentire: { isc: true },
  diffamare: {}, ostentare: {}, confermare: {}, commentare: {}, curiosare: {}, tamponare: {}, sterzare: {}, svoltare: {}, strisciare: {}, sbandare: {},
  sporgere: { participio: 'sporto' }, fermentare: {}, schivare: {}, soffocare: {}, riaffiorare: { essere: true }, affrescare: {}, abbellire: { isc: true },
  sorprendere: { participio: 'sorpreso' }, immortalare: {}, perire: { isc: true, essere: true }, accorrere: { participio: 'accorso', essere: true }, fissare: {},
  scomunicare: {}, inginocchiare: {}, vigilare: {}, santificare: {}, marciare: {}, filtrare: {}, alleggerire: { isc: true }, concepire: { isc: true },
  reggere: { participio: 'retto' }, splendere: {}, sorreggere: { participio: 'sorretto' }, piovere: { participio: 'piovuto', essere: true }, costituire: { isc: true },
  disporre: { presente: ['dispongo', 'disponi', 'dispone', 'disponiamo', 'disponete', 'dispongono'], futureStem: 'disporr', oldStem: 'dispon', participio: 'disposto' },
  estendere: { participio: 'esteso' }, zampillare: { essere: true }, suggerire: { isc: true }, deridere: { participio: 'deriso' }, mormorare: {}, ironizzare: {},
  intrattenere: likeTenere('intratt', 'ete'), insultare: {}, offendere: { participio: 'offeso' },
  sedurre: { presente: ['seduco', 'seduci', 'seduce', 'seduciamo', 'seducete', 'seducono'], futureStem: 'sedurr', oldStem: 'seduc', participio: 'sedotto' },
  contraddire: { presente: ['contraddico', 'contraddici', 'contraddice', 'contraddiciamo', 'contraddite', 'contraddicono'], oldStem: 'contraddic', participio: 'contraddetto' },
  esaudire: { isc: true }, incassare: {}, ripulire: { isc: true }, avverare: {}, sperperare: {}, rivedere: { futureStem: 'rivedr', participio: 'rivisto' }, pentire: {},
  accumulare: {}, fallire: { isc: true }, concludere: { participio: 'concluso' }, rievocare: {}, affezionare: {}, maturare: { participio: 'maturato', essere: true },
  congedare: {}, valere: { presente: ['valgo', 'vali', 'vale', 'valiamo', 'valete', 'valgono'], futureStem: 'varr', participio: 'valso', essere: true }, ripensare: {},
  ripercorrere: { participio: 'ripercorso' },
  sopraffare: { presente: ['sopraffaccio', 'sopraffai', 'sopraffà', 'sopraffacciamo', 'sopraffate', 'sopraffanno'], oldStem: 'sopraffac', participio: 'sopraffatto' },
  significare: {}, coronare: {},
  // The shop packs.
  espellere: { participio: 'espulso' }, ammonire: { isc: true }, esordire: { isc: true }, dimagrire: { isc: true, essere: true }, ingrassare: { essere: true },
  risuscitare: { essere: true }, sgorgare: { essere: true }, partorire: { isc: true }, soffriggere: { participio: 'soffritto' },
  sfottere: {}, discernere: {}, risplendere: {}, appassire: { isc: true, essere: true }, ardere: { participio: 'arso' }, trafiggere: { participio: 'trafitto' },
  esaurire: { isc: true }, pascere: { participio: 'pasciuto' }, rivivere: { futureStem: 'rivivr', participio: 'rivissuto', essere: true },
  rimettere: { participio: 'rimesso' }, cascare: { essere: true }, riavviare: { presente: ['riavvio', 'riavvii', 'riavvia', 'riavviamo', 'riavviate', 'riavviano'], congiuntivo: 'riavvii' },
  dribblare: {}, collezionare: {}, barare: {}, colorare: {}, canticchiare: {}, scodinzolare: {}, ringhiare: {}, viziare: {}, coccolare: {}, fidanzare: {},
  flirtare: {}, mollare: {}, timbrare: {}, picchiare: {}, consolare: {}, perseguitare: {}, espirare: {}, allattare: {}, gattonare: {}, bocciare: {}, pettinare: {},
  accorciare: {}, confidare: {}, ammaestrare: {}, rialzare: {}, brontolare: {}, tritare: {}, spolverizzare: {}, scolare: {}, mantecare: {},
  lessare: {}, scrostare: {}, sturare: {}, verniciare: {}, avvitare: {}, squamare: {}, cliccare: {}, fregare: {}, spaccare: {}, beccare: {}, scroccare: {},
  sgamare: {}, scottare: {}, chattare: {}, inoltrare: {}, silenziare: {}, taggare: {}, canonizzare: {}, spigolare: {}, umiliare: {}, sfogare: {}, autografare: {},
  mercanteggiare: {}, sganciare: {}, programmare: {}, rosicare: {}, friendzonare: {}, bigiare: {}, cannare: {}, scatenare: {}, confutare: {}, annaffiare: {},
  prolungare: {}, battezzare: {}, conformare: {}, rinfacciare: {}, divorare: {}, cenare: {}, allacciare: {}, schiacciare: {},
}

/** The verb without the reflexive pronoun: chiamarsi → chiamare, opporsi → opporre. */
export const bareVerb = (lemma: string) => lemma.toLowerCase().replace(/([ou])rsi$/, '$1rre').replace(/rsi$/, 're')
export const isReflexive = (lemma: string) => /[aeiou]rsi$/.test(lemma.toLowerCase())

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
const PAST_SUBJUNCTIVE = ['ssi', 'ssi', 'sse', 'ssimo', 'ste', 'ssero']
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
  const subjunctivePast = (spec.congiuntivoImperfetto ?? `${past}sse`).slice(0, -3)
  const [tu, voi] = spec.imperativo ?? [kind === 'are' ? presente[2] : presente[1]]
  const out: Conjugation = {
    presente,
    imperfetto: spec.imperfetto ?? IMPERFECT.map((e) => past + e),
    futuro: FUTURE.map((e) => future + e),
    condizionale: CONDITIONAL.map((e) => future + e),
    congiuntivo,
    congiuntivoImperfetto: PAST_SUBJUNCTIVE.map((e) => subjunctivePast + e),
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
export const reflexiveInfinitives = (lemma: string): string[] => PRONOUNS.map((p) => bareVerb(lemma).replace(/r?re$/, `r${p}`))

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
