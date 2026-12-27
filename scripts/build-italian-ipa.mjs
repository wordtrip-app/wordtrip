// Builds src/content/it/ipaExceptions.ts: the words of the Italian course whose IPA doesn't follow
// the spelling rules of src/content/it/ipa.ts (stress, open e and o, voiced z and s).
//
// Usage (needs Node 22+), after adding Italian cities, packs, verbs or trails of the Autoescola:
//   Download the Italian entries of the English Wiktionary (CC BY-SA 4.0), extracted by kaikki.org (780 MB):
//   curl -o /tmp/italian.jsonl https://kaikki.org/dictionary/Italian/kaikki.org-dictionary-Italian.jsonl
//   node --experimental-strip-types --no-warnings scripts/build-italian-ipa.mjs /tmp/italian.jsonl
//
// Words it doesn't have keep the rules' transcription and are listed at the end, to check by hand
// (OVERRIDES). When the Wiktionary gives two pronunciations, the one of the rules wins: casa with /z/.

import { createReadStream, readdirSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { adjectiveForms, italianPlural, participleForms } from '../src/content/it/forms.ts'
import { likeTwin, ruleIpa } from '../src/content/it/ipa.ts'
import { packs } from '../src/content/it/packs/index.ts'
import { wildcards } from '../src/content/it/wildcards/index.ts'
import { conjugate, knownVerbs, PERSONAL_TENSES, reflexiveInfinitives, stressTwin } from '../src/content/it/verbs.ts'
import { ITALIAN_CHALLENGES } from '../src/directions/it/trail.ts'
import { ITALIAN_RULE_SENTENCES } from '../src/grammar/it/rules.ts'
import { ITALIAN_PAIRS, ITALIAN_SOUNDS } from '../src/ipa/it/sounds.ts'
import { ITALIAN_COLORS } from '../src/numbers/it/exercises.ts'
import { ITALIAN_LESSONS } from '../src/school/it/lessons.ts'

if (!process.argv[2]) throw new Error('Pass the path to the Wiktionary file')

/** Words the Wiktionary doesn't have, or lists first with the pronunciation of another word. */
const OVERRIDES = {
  desidero: 'deˈzidero', desideri: 'deˈzideri', capiti: 'kaˈpiti', avevate: 'aveˈvate', farei: 'faˈrɛi', dai: 'ˈdai',
  esco: 'ˈɛsko', vieni: 'ˈvjɛni', mette: 'ˈmette', metti: 'ˈmetti', possiedo: 'posˈsjɛdo', possiedi: 'posˈsjɛdi', possiede: 'posˈsjɛde', possieda: 'posˈsjɛda', bene: 'ˈbɛne', letti: 'ˈlɛtti', elena: 'ˈɛlena',
  della: 'ˈdella', delle: 'ˈdelle', dello: 'ˈdello', nella: 'ˈnella', costruisco: 'kostruˈisko', costruisci: 'kostruˈiʃʃi', costruisce: 'kostruˈiʃʃe', costruisca: 'kostruˈiska',
  offro: 'ˈɔffro', offri: 'ˈɔffri', offre: 'ˈɔffre', offra: 'ˈɔffra', scopro: 'ˈskɔpro', scopri: 'ˈskɔpri', scopre: 'ˈskɔpre', scopra: 'ˈskɔpra', perdo: 'ˈpɛrdo', perdi: 'ˈpɛrdi', perde: 'ˈpɛrde', perda: 'ˈpɛrda',
  chiamami: 'ˈkjamami', salutami: 'saˈlutami', siediti: 'ˈsjɛditi', dondolo: 'ˈdondolo', singola: 'ˈsinɡola', serve: 'ˈsɛrve', crepi: 'ˈkrɛpi', europa: 'euˈrɔpa', eolie: 'eˈɔlje', leo: 'ˈlɛo', renzo: 'ˈrɛntso', caval: 'kaˈval',
  pranzo: 'ˈprandzo', pranzi: 'ˈprandzi', subito: 'ˈsubito', vecchio: 'ˈvɛkkjo', vecchi: 'ˈvɛkki', centro: 'ˈtʃɛntro', centri: 'ˈtʃɛntri', sedia: 'ˈsɛdja', sedie: 'ˈsɛdje', bosco: 'ˈbɔsko', gioco: 'ˈdʒɔko', vuote: 'ˈvwɔte', riposi: 'riˈpɔzi',
  porto: 'ˈpɔrto', porti: 'ˈpɔrti', porta: 'ˈpɔrta', porte: 'ˈpɔrte', tocco: 'ˈtokko', tocchi: 'ˈtokki', tocca: 'ˈtokka', vendo: 'ˈvendo', vendi: 'ˈvendi', vende: 'ˈvende', venda: 'ˈvenda', scendo: 'ˈʃendo', scendi: 'ˈʃendi', scende: 'ˈʃende', scenda: 'ˈʃenda',
  divento: 'diˈvɛnto', diventi: 'diˈvɛnti', diventa: 'diˈvɛnta', viaggi: 'ˈvjaddʒi', viaggia: 'ˈvjaddʒa', viaggiamo: 'vjadˈdʒamo', viaggiate: 'vjadˈdʒate', viaggiato: 'vjadˈdʒato', costruito: 'kostruˈito', costruite: 'kostruˈite',
  continuo: 'konˈtinuo', continui: 'konˈtinui', continua: 'konˈtinua', continuare: 'kontinuˈare', continuate: 'kontinuˈate', continuato: 'kontinuˈato', riesca: 'riˈɛska', riusciamo: 'riuʃˈʃamo', riuscite: 'riuʃˈʃite', riuscito: 'riuʃˈʃito', riuscita: 'riuʃˈʃita', riusciti: 'riuʃˈʃiti',
  abbronza: 'abˈbrondza', litiga: 'ˈlitiɡa', mescola: 'ˈmeskola', naviga: 'ˈnaviɡa', prenota: 'preˈnɔta', preoccupa: 'preˈɔkkupa', emigra: 'ˈɛmiɡra', ospita: 'ˈɔspita', abbronzi: 'abˈbrondzi',
  litighi: 'ˈlitiɡi', mescoli: 'ˈmeskoli', navighi: 'ˈnaviɡi', prenoti: 'preˈnɔti', preoccupi: 'preˈɔkkupi', emigri: 'ˈɛmiɡri', ospiti: 'ˈɔspiti', abbronzo: 'abˈbrondzo', litigo: 'ˈlitiɡo', mescolo: 'ˈmeskolo',
  navigo: 'ˈnaviɡo', prenoto: 'preˈnɔto', preoccupo: 'preˈɔkkupo', emigro: 'ˈɛmiɡro', ospito: 'ˈɔspito', abbronzarmi: 'abbronˈdzarmi', abbronzarti: 'abbronˈdzarti', abbronzarci: 'abbronˈdzartʃi',
  abbronzarvi: 'abbronˈdzarvi', applaudo: 'apˈplaudo', applaudi: 'apˈplaudi', applaude: 'apˈplaude', applauda: 'apˈplauda', copro: 'ˈkɔpro', copri: 'ˈkɔpri', copre: 'ˈkɔpre', copra: 'ˈkɔpra',
  esplodo: 'eˈsplɔdo', esplodi: 'eˈsplɔdi', esplode: 'eˈsplɔde', esploda: 'eˈsplɔda', mordo: 'ˈmɔrdo', mordi: 'ˈmɔrdi', morde: 'ˈmɔrde', morda: 'ˈmɔrda', ripeto: 'riˈpɛto', ripeti: 'riˈpɛti',
  ripete: 'riˈpɛte', ripeta: 'riˈpɛta', risolvo: 'riˈzɔlvo', risolvi: 'riˈzɔlvi', risolve: 'riˈzɔlve', risolva: 'riˈzɔlva', soffro: 'ˈsɔffro', soffri: 'ˈsɔffri', soffre: 'ˈsɔffre', soffra: 'ˈsɔffra',
  nostalgie: 'nostalˈdʒie', farmacie: 'farmaˈtʃie', bugie: 'buˈdʒie', allergie: 'allerˈdʒie', energie: 'enerˈdʒie', compito: 'ˈkompito', compiti: 'ˈkompiti', corregge: 'korˈrɛddʒe', bugia: 'buˈdʒia', indico: 'ˈindiko', indichi: 'ˈindiki', indica: 'ˈindika', posta: 'ˈpɔsta', valida: 'ˈvalida', valide: 'ˈvalide', lettera: 'ˈlɛttera', lettere: 'ˈlɛttere', accetto: 'atˈtʃɛtto', accetti: 'atˈtʃɛtti', accetta: 'atˈtʃɛtta',
  accorgo: 'akˈkɔrɡo', accorgi: 'akˈkɔrdʒi', accorge: 'akˈkɔrdʒe', accorga: 'akˈkɔrɡa', nello: 'ˈnello', passeggera: 'passedˈdʒɛra', passeggere: 'passedˈdʒɛre', raccolga: 'rakˈkɔlɡa', social: 'ˈsɔʃal',
  eh: 'ɛ', restituisco: 'restituˈisko', restituisci: 'restituˈiʃʃi', restituisce: 'restituˈiʃʃe', restituisca: 'restituˈiska', riempio: 'ˈrjempjo', riempie: 'ˈrjempje', riempia: 'ˈrjempja', riempi: 'ˈrjempi',
  compete: 'komˈpɛte', atterra: 'atˈtɛrra', occupa: 'ˈɔkkupa', collabora: 'kolˈlabora', mummifica: 'mumˈmifika', moltiplica: 'molˈtiplika', ipotizza: 'ipoˈtiddza', allinea: 'alˈlinea',
  accerta: 'atˈtʃɛrta', interpreta: 'inˈtɛrpreta', insinua: 'inˈsinua', fluttua: 'ˈfluttua', affascina: 'afˈfaʃʃina', addestra: 'adˈdɛstra', arrampica: 'arˈrampika', addomestica: 'addoˈmɛstika',
  disinfetta: 'dizinˈfɛtta', abdica: 'ˈabdika', comunica: 'koˈmunika', emargina: 'eˈmardʒina', intona: 'inˈtɔna', invoca: 'inˈvɔka', inaugura: 'iˈnauɡura', giudica: 'ˈdʒudika', digita: 'ˈdidʒita',
  licenzia: 'liˈtʃɛntsja', memorizza: 'memoˈriddza', adotta: 'aˈdɔtta', ricostruisco: 'rikostruˈisko', ricostruisci: 'rikostruˈiʃʃi', ricostruisce: 'rikostruˈiʃʃe', ricostruisca: 'rikostruˈiska',
  sostituisco: 'sostituˈisko', sostituisci: 'sostituˈiʃʃi', sostituisce: 'sostituˈiʃʃe', sostituisca: 'sostituˈiska', accomodi: 'akˈkɔmodi', cheese: 'tʃiz', confetti: 'konˈfɛtti', dessert: 'desˈsɛr',
  significa: 'siɲˈɲifika', fluentemente: 'fluenteˈmente', geroglifico: 'dʒeroˈɡlifiko', geroglifici: 'dʒeroˈɡlifitʃi', goditi: 'ˈɡɔditi', lasciami: 'ˈlaʃʃami', lazzaretto: 'laddzaˈretto', lazzaretti: 'laddzaˈretti',
  pasticceria: 'pastittʃeˈria', pasticcerie: 'pastittʃeˈrie', prendila: 'ˈprɛndila', riciclabile: 'ritʃiˈklabile', riciclabili: 'ritʃiˈklabili',
  talentuoso: 'talentuˈozo', talentuosa: 'talentuˈoza', talentuosi: 'talentuˈozi', talentuose: 'talentuˈoze',
  esercito: 'eˈzɛrtʃito', eserciti: 'eˈzɛrtʃiti', indici: 'ˈinditʃi', isolano: 'izoˈlano', ipotizzano: 'ipoˈtiddzano', riassumi: 'riasˈsumi', riassume: 'riasˈsume',
  insinuo: 'inˈsinuo', insinuato: 'insinuˈato', fluttuare: 'fluttuˈare', fluttuano: 'ˈfluttuano', fluttuavano: 'fluttuˈavano', statue: 'ˈstatue', diagnosticare: 'diaɲɲostiˈkare',
  diagnosticato: 'diaɲɲostiˈkato', diagnosticavano: 'diaɲɲostiˈkavano', vomito: 'ˈvɔmito', sommergono: 'somˈmɛrɡono', immergo: 'imˈmɛrɡo', immersi: 'imˈmɛrsi', appartengono: 'apparˈtɛnɡono',
  mobili: 'ˈmɔbili', martiri: 'ˈmartiri', pagano: 'paˈɡano', incubo: 'ˈinkubo', incubi: 'ˈinkubi', giudici: 'ˈdʒuditʃi', principi: 'ˈprintʃipi',
  sciatori: 'ʃiaˈtori', sciava: 'ʃiˈava', traduzione: 'tradutˈtsjone', traduzioni: 'tradutˈtsjoni', memorizzo: 'memoˈriddzo', ricostruito: 'rikostruˈito', sostituito: 'sostituˈito',
  riutilizzato: 'riutilidˈdzato', riutilizziamo: 'riutilidˈdzjamo', melanzana: 'melanˈdzana', melanzane: 'melanˈdzane', tento: 'ˈtɛnto', puntuale: 'puntuˈale', puntuali: 'puntuˈali',
  assolvo: 'asˈsɔlvo', assolvono: 'asˈsɔlvono', affar: 'afˈfar', t: 'ti',
  considero: 'konˈsidero', consideri: 'konˈsideri', considera: 'konˈsidera', legifero: 'leˈdʒifero', legiferi: 'leˈdʒiferi', legifera: 'leˈdʒifera',
  provoco: 'ˈprɔvoko', provochi: 'ˈprɔvoki', provoca: 'ˈprɔvoka', riqualifico: 'rikwaˈlifiko', riqualifichi: 'rikwaˈlifiki', riqualifica: 'rikwaˈlifika',
  smaschero: 'ˈzmaskero', smascheri: 'ˈzmaskeri', smaschera: 'ˈzmaskera', commemoro: 'komˈmɛmoro', commemori: 'komˈmɛmori', commemora: 'komˈmɛmora',
  annoto: 'anˈnɔto', annoti: 'anˈnɔti', annota: 'anˈnɔta', lievito: 'ˈljɛvito', lieviti: 'ˈljɛviti', lievita: 'ˈljɛvita',
  gesticolo: 'dʒeˈstikolo', gesticoli: 'dʒeˈstikoli', gesticola: 'dʒeˈstikola', sterzo: 'ˈstɛrtso', sterzi: 'ˈstɛrtsi', sterza: 'ˈstɛrtsa',
  soffoco: 'ˈsɔffoko', soffochi: 'ˈsɔffoki', soffoca: 'ˈsɔffoka', santifico: 'sanˈtifiko', santifichi: 'sanˈtifiki', santifica: 'sanˈtifika',
  mormoro: 'ˈmormoro', mormori: 'ˈmormori', mormora: 'ˈmormora', rievoco: 'ˈrjɛvoko', rievochi: 'ˈrjɛvoki', rievoca: 'ˈrjɛvoka',
  ripenso: 'riˈpɛnso', ripensi: 'riˈpɛnsi', ripensa: 'riˈpɛnsa', ironizzo: 'iroˈniddzo', ironizzi: 'iroˈniddzi', ironizza: 'iroˈniddza',
  luccica: 'ˈluttʃika', riscopro: 'riˈskɔpro', riscopri: 'riˈskɔpri', riscopre: 'riˈskɔpre', riscopra: 'riˈskɔpra', travesto: 'traˈvɛsto',
  travesti: 'traˈvɛsti', traveste: 'traˈvɛste', travesta: 'traˈvɛsta', rivesto: 'riˈvɛsto', rivesti: 'riˈvɛsti', riveste: 'riˈvɛste',
  rivesta: 'riˈvɛsta', estorco: 'eˈstɔrko', estorci: 'eˈstɔrtʃi', estorce: 'eˈstɔrtʃe', estorca: 'eˈstɔrka', pretendo: 'preˈtɛndo',
  pretendi: 'preˈtɛndi', pretende: 'preˈtɛnde', pretenda: 'preˈtɛnda', attribuisco: 'attribuˈisko', attribuisci: 'attribuˈiʃʃi', attribuisce: 'attribuˈiʃʃe',
  attribuisca: 'attribuˈiska', contribuisco: 'kontribuˈisko', contribuisci: 'kontribuˈiʃʃi', contribuisce: 'kontribuˈiʃʃe', contribuisca: 'kontribuˈiska', costituisco: 'kostituˈisko',
  costituisci: 'kostituˈiʃʃi', costituisce: 'kostituˈiʃʃe', costituisca: 'kostituˈiska', intuisco: 'intuˈisko', intuisci: 'intuˈiʃʃi', intuisce: 'intuˈiʃʃe',
  intuisca: 'intuˈiska', bicchier: 'bikˈkjɛr', cesare: 'ˈtʃezare', cetacei: 'tʃeˈtatʃei', cetaceo: 'tʃeˈtatʃeo', comignolo: 'koˈmiɲɲolo',
  comignoli: 'koˈmiɲɲoli', coperchi: 'koˈpɛrki', ercole: 'ˈɛrkole', domus: 'ˈdɔmus', equinozio: 'ekwiˈnɔttsjo', equinozi: 'ekwiˈnɔttsi',
  mandorlo: 'ˈmandorlo', mandorli: 'ˈmandorli', maniche: 'ˈmanike', masseria: 'masseˈria', masserie: 'masseˈrie', mettila: 'ˈmettila',
  piccole: 'ˈpikkole', rodersi: 'ˈrodersi', rosica: 'ˈrozika', segnaletica: 'seɲɲaˈlɛtika', segnaletiche: 'seɲɲaˈlɛtike', scaramantica: 'skaraˈmantika',
  scaramantiche: 'skaraˈmantike', scaramantici: 'skaraˈmantitʃi', scaramantico: 'skaraˈmantiko', sgoccioli: 'ˈzɡottʃoli', sismografo: 'sizˈmɔɡrafo', sismografi: 'sizˈmɔɡrafi',
  sismologo: 'sizˈmɔloɡo', sismologi: 'sizˈmɔlodʒi', vulcanologo: 'vulkaˈnɔloɡo', vulcanologi: 'vulkaˈnɔlodʒi', spremersi: 'ˈsprɛmersi', togliersi: 'ˈtɔʎʎersi',
  tosta: 'ˈtɔsta', vanvera: 'ˈvanvera', cisterna: 'tʃiˈstɛrna', cisterne: 'tʃiˈstɛrne', ciel: 'tʃɛl', acquasanta: 'akkwaˈsanta',
  ortensia: 'orˈtɛnsja', ortensie: 'orˈtɛnsje', propri: 'ˈprɔpri', termosifone: 'termosiˈfone', termosifoni: 'termosiˈfoni', trento: 'ˈtrɛnto',
  sui: 'ˈsui', lavarsene: 'laˈvarsene', pandora: 'panˈdɔra', ginocchia: 'dʒiˈnɔkkja', gossip: 'ˈɡɔssip', allori: 'alˈlɔri',
  aosta: 'aˈɔsta', intuitivamente: 'intuitivaˈmente', manualmente: 'manualˈmente', spiritualmente: 'spiritualˈmente', po: 'pɔ',
  avviava: 'avviˈava', effettuare: 'effettuˈare', effettuato: 'effettuˈato', attualmente: 'attualˈmente', gradualmente: 'ɡradualˈmente', sciolga: 'ˈʃɔlɡa',
  preserva: 'preˈzɛrva', proseguito: 'proseˈɡwito', consenta: 'konˈsɛnta', rientrare: 'rienˈtrare', rientriamo: 'rienˈtrjamo', rientrata: 'rienˈtrata',
  telescopio: 'teleˈskɔpjo', causa: 'ˈkauza', contemplo: 'konˈtɛmplo', folle: 'ˈfɔlle', folli: 'ˈfɔlli', dotto: 'ˈdɔtto',
  dotti: 'ˈdɔtti', grandine: 'ˈɡrandine', grandini: 'ˈɡrandini', tema: 'ˈtɛma', temi: 'ˈtɛmi', concessa: 'konˈtʃɛssa',
  concesso: 'konˈtʃɛsso', predica: 'ˈprɛdika', predico: 'ˈprɛdiko', predicano: 'ˈprɛdikano', prediche: 'ˈprɛdike', predichi: 'ˈprɛdiki',
  rivolga: 'riˈvɔlɡa', sporga: 'ˈspɔrɡa', perdono: 'perˈdono', turbine: 'ˈturbine', turbini: 'ˈturbini', monitora: 'moˈnitora',
  monitoro: 'moˈnitoro', monitori: 'moˈnitori', monitorano: 'moˈnitorano', immerge: 'imˈmɛrdʒe', immergi: 'imˈmɛrdʒi', intuito: 'intuˈito',
  contribuito: 'kontribuˈito', attribuito: 'attribuˈito', costituito: 'kostituˈito', colonizza: 'koloˈniddza', colonizzo: 'koloˈniddzo', colonizzi: 'koloˈniddzi',
  colonizzano: 'koloˈniddzano', mitologico: 'mitoˈlɔdʒiko', estorto: 'eˈstɔrto', scorta: 'ˈskɔrta', scorte: 'ˈskɔrte', rocca: 'ˈrɔkka',
  rocche: 'ˈrɔkke', panico: 'ˈpaniko', sede: 'ˈsɛde', sorte: 'ˈsɔrte', sorti: 'ˈsɔrti', spiato: 'spiˈato',
  riscoperto: 'riskoˈpɛrto',
  // The trails of the Autoescola.
  beige: 'bɛʒ', ricalcolo: 'riˈkalkolo', tassametro: 'tasˈsametro', centesimi: 'tʃenˈtɛzimi',
  // The shop packs.
  abbronzatura: 'abbrondzaˈtura', abbronzature: 'abbrondzaˈture', acquasantiera: 'akkwasanˈtjɛra', acquasantiere: 'akkwasanˈtjɛre', aerea: 'aˈɛrea', aeree: 'aˈɛree',
  allegorici: 'alleˈɡɔritʃi', antiaerei: 'antiaˈɛrei', antidolorifici: 'antidoloˈrifitʃi', antidolorifico: 'antidoloˈrifiko', antonio: 'anˈtɔnjo', aree: 'ˈaree', armadietti: 'armaˈdjetti',
  armadietto: 'armaˈdjetto', armonica: 'arˈmɔnika', armoniche: 'arˈmɔnike', asina: 'ˈazina', asine: 'ˈazine', attendibili: 'attenˈdibili', aule: 'ˈaule', babysitter: 'bebiˈsitter',
  badge: 'bɛdʒ', bang: 'bɛnɡ', barbabietola: 'barbaˈbjɛtola', barbabietole: 'barbaˈbjɛtole', biberon: 'bibeˈrɔn', bidet: 'biˈdɛ', boh: 'bɔ', boomer: 'ˈbumer', bowling: 'ˈbulinɡ',
  brontola: 'ˈbrontola', brontoli: 'ˈbrontoli', brontolo: 'ˈbrontolo', bug: 'baɡ', calami: 'ˈkalami', cardiaca: 'karˈdiaka', cardiache: 'karˈdiake', cardiaci: 'karˈdiatʃi',
  cesarei: 'tʃeˈzarei', chatbot: 'tʃatˈbɔt', ciclabili: 'tʃiˈklabili', compagnie: 'kompaɲˈɲie', cortocircuiti: 'kortotʃirˈkuiti', cortocircuito: 'kortotʃirˈkuito', cotton: 'ˈkɔtton',
  crush: 'kraʃ', dermatologi: 'dermaˈtɔlodʒi', dermatologo: 'dermaˈtɔloɡo', dna: 'diɛnneˈa', dog: 'dɔɡ', duty: 'ˈdjuti', empatia: 'empaˈtia', empatie: 'empaˈtie', eolica: 'eˈɔlika',
  eoliche: 'eˈɔlike', epifanie: 'epifaˈnie', erboristeria: 'erboristeˈria', erboristerie: 'erboristeˈrie', escape: 'eˈskeip', estetiche: 'eˈstɛtike', estetici: 'eˈstɛtitʃi', ferie: 'ˈfɛrje',
  ferri: 'ˈfɛrri', wi: 'wai', fi: 'fai', fioc: 'fjɔk', fiocchi: 'ˈfjɔkki', fisarmonica: 'fizarˈmɔnika', fisarmoniche: 'fizarˈmɔnike', fischietti: 'fiˈskjetti', fischietto: 'fiˈskjetto',
  fogli: 'ˈfɔʎʎi', follower: 'ˈfɔllouer', food: 'fud', free: 'fri', fotocamera: 'fotoˈkamera', fotocamere: 'fotoˈkamere', fotosintesi: 'fotoˈsintezi', frigobar: 'friɡoˈbar',
  frizzanti: 'fridˈdzanti', fuorisede: 'fworiˈsɛde', genealogici: 'dʒeneaˈlɔdʒitʃi', genealogico: 'dʒeneaˈlɔdʒiko', ginnastiche: 'dʒinˈnastike', giocattoli: 'dʒoˈkattoli',
  globuli: 'ˈɡlɔbuli', gonfiabili: 'ɡonˈfjabili', gruzzoli: 'ˈɡruttsoli', gruzzolo: 'ˈɡruttsolo', happy: 'ˈɛppi', hour: 'ˈauar', ignoti: 'iɲˈɲɔti', induismi: 'induˈizmi',
  induismo: 'induˈizmo', islam: 'izˈlam', jet: 'dʒɛt', lag: 'lɛɡ', lattea: 'ˈlattea', lattee: 'ˈlattee', lattici: 'ˈlattitʃi', lattico: 'ˈlattiko', lunatica: 'luˈnatika',
  lunatiche: 'luˈnatike', lunatici: 'luˈnatitʃi', lunatico: 'luˈnatiko', mammut: 'mamˈmut', mascotte: 'maˈskɔt', mediche: 'ˈmɛdike', mensola: 'ˈmɛnsola', mensole: 'ˈmɛnsole',
  microchip: 'mikroˈtʃip', militi: 'ˈmiliti', minigolf: 'miniˈɡɔlf', minimi: 'ˈminimi', mizzica: 'ˈmittsika', morfeo: 'morˈfɛo', network: 'ˈnɛtwork', nottambuli: 'notˈtambuli',
  nottambulo: 'notˈtambulo', novena: 'noˈvɛna', novene: 'noˈvɛne', oneri: 'ˈɔneri', orti: 'ˈɔrti', ottiche: 'ˈɔttike', overbooking: 'overˈbukinɡ', papillon: 'papiˈjɔn', pause: 'ˈpauze',
  peluche: 'peˈluʃ', perseguita: 'perˈsɛɡwita', perseguiti: 'perˈsɛɡwiti', perseguito: 'perˈsɛɡwito', personal: 'ˈpɛrsonal', pescivendoli: 'peʃʃiˈvendoli', pescivendolo: 'peʃʃiˈvendolo',
  phishing: 'ˈfiʃinɡ', pioli: 'piˈɔli', postumi: 'ˈpɔstumi', profumeria: 'profumeˈria', profumerie: 'profumeˈrie', prossime: 'ˈprɔssime', quaresima: 'kwaˈrezima', quaresime: 'kwaˈrezime',
  ramadan: 'ramaˈdan', rapper: 'ˈrɛpper', rigidi: 'ˈridʒidi', risuscita: 'riˈzuʃʃita', risusciti: 'riˈzuʃʃiti', risuscito: 'riˈzuʃʃito', room: 'rum', rotula: 'ˈrɔtula', rotule: 'ˈrɔtule',
  roulant: 'ruˈlan', router: 'ˈruter', sbronza: 'ˈzbrondza', sbronze: 'ˈzbrondze', scapola: 'ˈskapola', scapole: 'ˈskapole', sciacquone: 'ʃakˈkwone', sciacquoni: 'ʃakˈkwoni',
  scodinzola: 'skoˈdintsola', scodinzoli: 'skoˈdintsoli', scodinzolo: 'skoˈdintsolo', scolastica: 'skoˈlastika', scolastiche: 'skoˈlastike', screenshot: 'skrinˈʃɔt', scrosta: 'ˈskrɔsta',
  scrosti: 'ˈskrɔsti', scrosto: 'ˈskrɔsto', segreterie: 'seɡreteˈrie', sesti: 'ˈsɛsti', sinfonia: 'sinfoˈnia', sinfonie: 'sinfoˈnie', sonnambuli: 'sonˈnambuli', sonnambulo: 'sonˈnambulo',
  spolverizza: 'spolveˈriddza', spolverizzi: 'spolveˈriddzi', spolverizzo: 'spolveˈriddzo', spritz: 'sprits', squat: 'skwɔt', streaming: 'ˈstriminɡ', stretching: 'ˈstrɛtʃinɡ',
  suoneria: 'swoneˈria', suonerie: 'swoneˈrie', superalcolici: 'superalˈkɔlitʃi', superalcolico: 'superalˈkɔliko', tachimetri: 'taˈkimetri', tachimetro: 'taˈkimetro', tapis: 'taˈpi',
  tascabili: 'taˈskabili', tatuatore: 'tatuaˈtore', tatuatori: 'tatuaˈtori', tavole: 'ˈtavole', telecamere: 'teleˈkamere', tendini: 'ˈtɛndini', tenebre: 'ˈtɛnebre', toracica: 'toˈratʃika',
  toraciche: 'toˈratʃike', torah: 'toˈra', trappole: 'ˈtrappole', trailer: 'ˈtrɛiler', trainer: 'ˈtrɛiner', tredicesima: 'trediˈtʃɛzima', tredicesime: 'trediˈtʃɛzime', trenti: 'ˈtrenti',
  triathlon: 'ˈtriatlon', trolley: 'ˈtrɔllei', vomere: 'ˈvɔmere', vomeri: 'ˈvɔmeri', zeri: 'ˈdzɛri', serri: 'ˈsɛrri',
  bacino: 'baˈtʃino', bacini: 'baˈtʃini', cancellino: 'kantʃelˈlino', cancellini: 'kantʃelˈlini', imbianchino: 'imbjanˈkino', imbianchini: 'imbjanˈkini', modellino: 'modelˈlino', modellini: 'modelˈlini', passeggino: 'passedˈdʒino', passeggini: 'passedˈdʒini', provino: 'proˈvino', provini: 'proˈvini', reduce: 'ˈrɛdutʃe', reduci: 'ˈrɛdutʃi', retina: 'ˈrɛtina', colla: 'ˈkɔlla',
}

const words = new Set()
/** The forms of nouns and adjectives, with their lemma: nuove → nuovo. */
const formOf = new Map()
const add = (phrase) => { for (const w of phrase.toLowerCase().replace(/[?!.,;:()«»…*]/g, ' ').replace(/['’]/g, "' ").split(/[\s-]+/)) if (/^[a-zà-ú]{2,}$/.test(w) || /^[eè]$/.test(w)) words.add(w) }
for (const verb of knownVerbs()) {
  const c = conjugate(verb)
  for (const form of [verb, ...PERSONAL_TENSES.flatMap((t) => c[t]), ...c.imperativo, c.gerundio, ...participleForms(c.participio).map(([, f]) => f)]) add(form)
}
const dir = new URL('../src/content/it/phases/', import.meta.url)
const groups = [...packs, ...wildcards]
for (const file of readdirSync(dir).filter((f) => f.endsWith('.ts')).sort()) groups.push(Object.values(await import(new URL(file, dir)))[0])
for (const group of groups) {
  for (const s of [...group.senses, ...(group.phrases ?? [])]) {
    for (const w of [s.lemma, ...s.synonyms, s.antonym ?? '', ...s.examples.map((e) => e.answer)]) add(w)
    if (/rsi$/.test(s.lemma)) for (const w of reflexiveInfinitives(s.lemma)) add(w)
    // The examples of the Explicação, unless they bring their own IPA.
    for (const [italian, , ipa] of (s.explanation?.blocks ?? []).flatMap((b) => b.rows)) if (!ipa) add(italian)
    if (s.pos === 'noun') add(italianPlural(s.lemma, s.gender))
    if (s.pos === 'adjective' || s.pos === 'noun') for (const [, form] of adjectiveForms(s.lemma)) { add(form); formOf.set(form, s.lemma) }
  }
}
// The trails of the Autoescola: lessons, directions, sounds, numbers and the traps of pronunciation.
for (const word of [
  ...ITALIAN_LESSONS.flatMap((l) => l.items.map((i) => i.en)), ...Object.values(ITALIAN_CHALLENGES).flatMap((c) => c.words.map((w) => w.en)),
  ...ITALIAN_SOUNDS.flatMap((s) => s.examples.map((e) => e.word)), ...ITALIAN_PAIRS.flatMap((p) => [p.a, p.b]), ...ITALIAN_COLORS.map(([color]) => color),
  ...ITALIAN_RULE_SENTENCES.pronunciation.flatMap((s) => s.options),
  'uno due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove venti trenta quaranta cinquanta sessanta settanta ottanta novanta cento mille mila milione milioni miliardo miliardi bilione',
  'mezzogiorno mezzanotte mezzo mezza quarto meno primo gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre euro centesimo centesimi',
]) add(word)
for (const w of Object.keys(OVERRIDES)) words.add(w)

/** A transcription of the Wiktionary in the style of the cards: /vorˈrɛj/ → vorˈrɛi, /ˈɛ/ → ɛ. */
const ourStyle = (ipa) => {
  const said = ipa.replace(/[/.ˌ\u0361]/g, '').replace(/i̯/g, 'j').replace(/u̯/g, 'w').replace(/(?<=[aeouɛɔ])j(?![aeiouɛɔ])/g, 'i').replace(/(?<=[aeiɛɔ])w(?![aeiouɛɔ])/g, 'u')
    // One way to split s and a consonant, that of ipa.ts: risˈposta → riˈsposta.
    .replace(/(?<=[aeiouɛɔ])sˈ(?=[ptkfbdɡ])/g, 'ˈs')
  return (said.match(/[aeiouɛɔ]/g) ?? []).length === 1 ? said.replace('ˈ', '') : said
}

const wiktionary = new Map()
for await (const line of createInterface({ input: createReadStream(process.argv[2]) })) {
  const word = line.match(/"word": "([^"]+)"/)?.[1]
  // The first "word" of a line can be a related one, so the entry is parsed only when the line may matter.
  if (!word || !line.includes('"ipa"')) continue
  const entry = JSON.parse(line)
  if (!words.has(entry.word)) continue
  const said = (entry.sounds ?? []).filter((s) => s.ipa?.startsWith('/')).map((s) => ourStyle(s.ipa))
  wiktionary.set(entry.word, [...(wiktionary.get(entry.word) ?? []), ...said])
}

const known = (word) => (OVERRIDES[word] ? [OVERRIDES[word]] : (wiktionary.get(word) ?? []))
/** The pronunciation of each word: the one of the rules when the Wiktionary also gives it. */
const said = new Map([...words].filter((w) => known(w).length > 0).map((w) => [w, known(w).includes(ruleIpa(w)) ? ruleIpa(w) : known(w)[0]]))

// The Wiktionary has few verb forms. io, tu, lui and the subjunctive share the stress and the open
// vowel (abito, abiti, abita), so one of them tells the others; and z is voiced in the whole verb (pranzare).
const verbForms = new Set()
for (const verb of knownVerbs()) {
  const c = conjugate(verb)
  const stressed = [...new Set([c.presente[0], c.presente[1], c.presente[2], c.congiuntivo[2]])]
  const all = new Set([verb, ...PERSONAL_TENSES.flatMap((t) => c[t]), c.gerundio, ...participleForms(c.participio).map(([, f]) => f)])
  const one = stressed.find((f) => said.has(f))
  for (const f of all) {
    if (said.has(f) || !words.has(f)) continue
    if (stressed.includes(f)) {
      if (one && !c.irregular) said.set(f, likeTwin(f, said.get(one)))
      continue
    }
    verbForms.add(f)
    if ([...all].some((x) => /[^d]dz(?!ʒ)|ddz(?!ʒ)/.test(said.get(x) ?? ''))) said.set(f, ruleIpa(f).replace(/t?(ˈ?)ts/g, (all, stress) => (/^t.?ts/.test(all) ? 'd' : '') + stress + 'dz'))
  }
}

// nuove is said like nuovo, when only the lemma is in the Wiktionary.
for (const [form, lemma] of formOf) if (words.has(form) && !said.has(form) && said.get(lemma)?.includes('ˈ')) said.set(form, likeTwin(form, said.get(lemma)))

const table = []
const unknown = []
for (const word of [...words].sort((a, b) => a.localeCompare(b, 'it'))) {
  const rule = ruleIpa(word)
  // parlano is said after parla, in ipa.ts.
  if (stressTwin(word) && !OVERRIDES[word]) continue
  if (!said.has(word)) {
    if (!verbForms.has(word)) unknown.push(`${word} /${rule}/`)
  } else if (said.get(word) !== rule || stressTwin(word)) table.push(`  ${JSON.stringify(word)}: '${said.get(word)}',${process.env.SHOW_RULE ? ` // ${rule}` : ''}`)
}

writeFileSync(new URL('../src/content/it/ipaExceptions.ts', import.meta.url), `// Generated by scripts/build-italian-ipa.mjs from the English Wiktionary (CC BY-SA 4.0, via kaikki.org).
// Do not edit by hand: run the script again. The words of the course that break the spelling rules of ipa.ts.

export const IPA_EXCEPTIONS: Record<string, string> = {
${table.join('\n')}
}
`)
console.log(`${words.size} words, ${table.length} exceptions`)
if (unknown.length > 0) console.log(`Not in the Wiktionary, check by hand: ${unknown.join(', ')}`)
