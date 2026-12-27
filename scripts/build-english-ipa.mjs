// Builds src/content/es/englishIpa.ts and src/content/fr/englishIpa.ts: the American IPA of the English
// word shown on each Spanish and French card.
//
// Usage (needs Node 22+), after adding a Spanish or French city, phrase, shop pack or wildcard:
//   curl -o /tmp/cmudict.dict https://raw.githubusercontent.com/cmusphinx/cmudict/master/cmudict.dict
//   node --experimental-strip-types --no-warnings scripts/build-english-ipa.mjs /tmp/cmudict.dict
//
// The IPA of the English course wins; words it doesn't have come from the CMU Pronouncing Dictionary.

import { readdirSync, writeFileSync } from 'node:fs'
import { englishParts } from '../src/content/es/english.ts'
import { WORD_IPA } from '../src/content/en/wordIpa.ts'
import { packs as spanishPacks } from '../src/content/es/packs/index.ts'
import { packs as frenchPacks } from '../src/content/fr/packs/index.ts'
import { packs as italianPacks } from '../src/content/it/packs/index.ts'
import { wildcards as spanishWildcards } from '../src/content/es/wildcards/index.ts'
import { wildcards as frenchWildcards } from '../src/content/fr/wildcards/index.ts'
import { wildcards as italianWildcards } from '../src/content/it/wildcards/index.ts'
import { loadCourse } from '../src/content/course.ts'
import { cmuToUs, readCmu } from './cmu.mjs'

await loadCourse()
const { allSenses } = await import('../src/content/index.ts')

if (!process.argv[2]) throw new Error('Pass the path to cmudict.dict')
const cmu = readCmu(process.argv[2])

/** Words whose first transcription would be the wrong one: another word, or a weak form. */
const OVERRIDES = {
  'first-name': 'ˈfɝːstˌneɪm',
  're-enact': 'ˌɹiɪˈnækt',
  sceptical: 'ˈskɛptɪkəl', 'back-of-the-envelope': 'ˌbækəvðiˈɛnvəˌloʊp',
  watercolour: 'ˈwɔtɚˌkʌlɚ', 'passer-by': 'ˌpæsɚˈbaɪ', 'good-for-nothing': 'ˈɡʊdfɚˌnʌθɪŋ', gritted: 'ˈɡɹɪtɪd',
  uninterruptedly: 'ˌʌnɪntəˈɹʌptɪdli', oculus: 'ˈɑkjələs', pediment: 'ˈpɛdəmənt',
  halberd: 'ˈhælbɝd', apse: 'ˈæps', "wits'": 'ˈwɪts',
  immortalise: 'ˌɪˈmɔrtəˌlaɪz', graffito: 'ɡrəˈfitoʊ', 'centuries-old': 'ˈsɛntʃɝiz',
  'rear-end': 'ˌrɪrˈɛnd', hairpin: 'ˈhɛrˌpɪn', bodywork: 'ˈbɑdiˌwɝk', 'rear-view': 'ˈrɪrˌvju',
  sideboard: 'ˈsaɪdˌbɔrd', paparazzo: 'ˌpɑpəˈrɑtsoʊ', limoncello: 'ˌlɪmənˈtʃɛloʊ', recognisable: 'ˈrɛkəɡˌnaɪzəbəl',
  gesticulate: 'dʒɛˈstɪkjəˌleɪt', tombola: 'ˈtɑmbələ', sfogliatella: 'ˌsfoʊljəˈtɛlə', 'gate-crash': 'ˈɡeɪtˌkræʃ',
  pecorino: 'ˌpɛkəˈrinoʊ', sheepfold: 'ˈʃipˌfoʊld', nuraghe: 'nuˈrɑɡeɪ', Sardinian: 'sɑrˈdɪniən',
  manoeuvre: 'məˈnuvɝ', cannolo: 'kəˈnoʊloʊ', offence: 'əˈfɛns', 'mafia-like': 'ˈmɑfiəˌlaɪk',
  colonise: 'ˈkɑləˌnaɪz', civilisation: 'ˌsɪvəlɪˈzeɪʃən', artefact: 'ˈɑrtəˌfækt',
  'one-track': 'ˈwənˌtræk', 'telling-off': 'ˌtɛlɪŋˈɔf', 'quick-witted': 'ˈkwɪkˈwɪtɪd',
  hothead: 'ˈhɑtˌhɛd',
  lapillus: 'ləˈpɪləs', fumarole: 'ˈfjuməˌroʊl', seismograph: 'ˈsaɪzməˌɡræf', 'built-up': 'ˈbɪlˌtʌp', 'white-hot': 'ˈwaɪtˌhɑt', 'thick-skinned': 'ˈθɪkˈskɪnd',
  'rock-cut': 'ˈrɑkˌkʌt', meagre: 'ˈmiɡɝ', unwholesome: 'ənˈhoʊlsəm', hygienic: 'ˌhaɪˈdʒɛnɪk', 'easy-going': 'ˌiziˈɡoʊɪŋ',
  trullo: 'ˈtruloʊ', orecchiette: 'ˌɔrəkiˈɛti', burrata: 'bəˈrɑtə', fulfilment: 'fʊlˈfɪlmənt', Apulian: 'əˈpjuliən',
  "friar's": 'ˈfraɪɝz',
  depopulated: 'diːˈpɑpjəˌleɪtɪd', 'fresh-faced': 'ˌfrɛʃˈfeɪst', 'long-lived': 'ˌlɔŋˈlɪvd',
  chamois: 'ˈʃæmi',
  'heart-rending': 'ˈhɑːrtˌrendɪŋ',
  ragù: 'ræˈɡuː', tortellino: 'ˌtɔːrtəˈliːnoʊ', mortadella: 'ˌmɔːrtəˈdelə', fount: 'faʊnt',
  'double-edged': 'ˌdʌbəlˈedʒd',
  'pig-headed': 'ˌpɪɡˈhedɪd',
  pesto: 'ˈpestoʊ',
  swimmingly: 'ˈswɪmɪŋli',
  "tailor's": 'ˈteɪlɚz', 'tight-fitting': 'ˌtaɪt ˈfɪtɪŋ',
  hydrangea: 'haɪˈdreɪndʒə', 'stuck-up': 'ˌstʌkˈʌp',
  'best man': 'ˌbest ˈmæn', dubbing: 'ˈdʌbɪŋ', underrated: 'ˌʌndɚˈreɪtɪd',
  'fairy-tale': 'ˈferiˌteɪl', tracksuits: 'ˈtrækˌsuːts', 'cable car': 'ˈkeɪbəl kɑːr',
  virtuosic: 'ˌvɝːtʃuˈɑːsɪk', 'tone-deaf': 'ˈtoʊnˌdef', islet: 'ˈaɪlɪt',
  lazaretto: 'ˌlæzəˈretoʊ', mercantile: 'ˈmɝːkənˌtaɪl', mausoleum: 'ˌmɔːsəˈliːəm',
  meowing: 'miˈaʊɪŋ', quarantine: 'ˈkwɔːrənˌtiːn',
  louvered: 'ˈluːvɚd', dictatorship: 'dɪkˈteɪtɚʃɪp',
  unripe: 'ʌnˈraɪp', unbeatable: 'ʌnˈbiːtəbəl', sweaty: 'ˈsweti', tracksuit: 'ˈtrækˌsuːt', 'pantry': 'ˈpæntri', faucet: 'ˈfɔːsɪt',
  megalith: 'ˈmeɡəlɪθ', limpid: 'ˈlɪmpɪd', 'well-lit': 'ˌwelˈlɪt', frostbite: 'ˈfrɔːstbaɪt', funicular: 'fjuːˈnɪkjəlɚ',
  papyrus: 'pəˈpaɪrəs', 'well-read': 'ˌwelˈred', 'to transport': 'trænˈspɔːrt', 'to import': 'ɪmˈpɔːrt', 'to export': 'ɪkˈspɔːrt',
  'to close': 'kloʊz', close: 'kloʊs', 'to use': 'juːz', a: 'ə', 'Mr.': 'ˈmɪstɚ', that: 'ðæt', café: 'kæˈfeɪ',
  goosebumps: 'ˈɡuːsˌbʌmps', 'Finger-licking': 'ˈfɪŋɡɚˌlɪkɪŋ', overthink: 'ˌoʊvɚˈθɪŋk',
  contest: 'ˈkɑːntest', protest: 'ˈproʊtest', record: 'ˈrekɚd', 'to address': 'əˈdres', 'to combine': 'kəmˈbaɪn', 'to sow': 'soʊ', 'to suspect': 'səˈspekt',
  midfielder: 'ˈmɪdˌfiːldɚ', midfield: 'ˈmɪdˌfiːld', offside: 'ˌɑːfˈsaɪd', crossbar: 'ˈkrɑːsˌbɑːr', DIY: 'ˌdiː aɪ ˈwaɪ', bandoneon: 'bænˈdoʊniən', castanet: 'ˌkæstəˈnet',
  'singer-songwriter': 'ˌsɪŋɚˈsɑːŋˌraɪtɚ', neckline: 'ˈnekˌlaɪn', 'polka-dot': 'ˈpoʊkəˌdɑːt', godson: 'ˈɡɑːdˌsʌn', 'great-great-grandfather': 'ˌɡreɪtˌɡreɪtˈɡrænˌfɑːðɚ',
  'great-grandson': 'ˌɡreɪtˈɡrænˌsʌn', 'great-uncle': 'ˈɡreɪtˌʌŋkəl', nape: 'neɪp', chickpea: 'ˈtʃɪkˌpiː', taximeter: 'ˈtæksiˌmiːtɚ', sacristy: 'ˈsækrɪsti', 'band-aid': 'ˈbændˌeɪd',
  soreness: 'ˈsɔːrnəs', widowhood: 'ˈwɪdoʊˌhʊd', lovesickness: 'ˈlʌvˌsɪknəs', nougat: 'ˈnuːɡət', 'red-haired': 'ˌredˈherd', sideburn: 'ˈsaɪdˌbɝːn', straightener: 'ˈstreɪtənɚ',
  'check-out': 'ˈtʃekˌaʊt', Quran: 'kəˈrɑːn', Santería: 'ˌsæntəˈriːə', strainer: 'ˈstreɪnɚ', sauté: 'soʊˈteɪ', 'flip-flop': 'ˈflɪpˌflɑːp', hem: 'hem', crochet: 'kroʊˈʃeɪ',
  beanie: 'ˈbiːni', 'high-pitched': 'ˌhaɪˈpɪtʃt', 'plant-based': 'ˈplæntˌbeɪst', 'second-hand': 'ˌsekəndˈhænd', 'self-interested': 'ˌselfˈɪntrəstɪd',
  IV: 'ˌaɪ ˈviː', IP: 'ˌaɪ ˈpiː', eardrum: 'ˈɪrˌdrʌm', windpipe: 'ˈwɪndˌpaɪp', "bull's-eye": 'ˈbʊlzˌaɪ', 'take-home': 'ˈteɪkˌhoʊm', 'parent-teacher': 'ˌperəntˈtiːtʃɚ', 'cut-paper': 'ˈkʌtˌpeɪpɚ',
  legatee: 'ˌlɛɡəˈti', 'open-mouthed': 'ˌoʊpənˈmaʊðd', spoilt: 'spɔɪlt', 'starry-eyed': 'ˈstɑɹiˌaɪd', 'stony-faced': 'ˈstoʊniˌfeɪst', touristy: 'ˈtʊrɪsti',
  forecourt: 'ˈfɔɹˌkɔɹt', stonemason: 'ˈstoʊnˌmeɪsən',
  funicular: 'fjuːˈnɪkjəlɚ', 'night-time': 'ˈnaɪtˌtaɪm',
  orangery: 'ˈɔːrəndʒri', scepter: 'ˈsɛptɚ',
  blindingly: 'ˈblaɪndɪŋli', Blindingly: 'ˈblaɪndɪŋli', burgle: 'ˈbɝːɡəl', chalky: 'ˈtʃɔːki', chiaroscuro: 'kiˌɑːrəˈskʊroʊ', dazzlement: 'ˈdæzəlmənt', snigger: 'ˈsnɪɡɚ',
  Seasickness: 'ˈsiːˌsɪknəs', excommunicated: 'ˌɛkskəˈmjuːnɪˌkeɪtɪd', redressed: 'riˈdrɛst',
  brawler: 'ˈbrɔːlɚ', privateer: 'ˌpraɪvəˈtɪr', seasickness: 'ˈsiːˌsɪknəs',
  manorial: 'məˈnɔːriəl', manservant: 'ˈmænˌsɝːvənt',
  'full-bodied': 'ˌfʊlˈbɑːdid', 'pre-dinner': 'ˌpriːˈdɪnɚ', sommelier: 'ˌsʌməlˈjeɪ', tannin: 'ˈtænɪn', terroir: 'terˈwɑːr', unblock: 'ˌʌnˈblɑːk', winegrower: 'ˈwaɪnˌɡroʊɚ',
  porthole: 'ˈpɔːrtˌhoʊl',
  cassoulet: 'ˌkæsəˈleɪ', murderess: 'ˈmɝːdɚəs',
  festivalgoer: 'ˈfɛstəvəlˌɡoʊɚ', prompter: 'ˈprɑːmptɚ',
  busybody: 'ˈbɪziˌbɑːdi', perfumer: 'pɚˈfjuːmɚ',
  bouillabaisse: 'ˌbuːjəˈbɛs', boules: 'ˈbuːl', grumbler: 'ˈɡrʌmbələ˞', pastis: 'pæˈstiːs',
  peaky: 'ˈpiːki',
  acclimatization: 'əˌklaɪmətəˈzeɪʃən', carabiner: 'ˌkærəˈbiːnɚ', 'first-aid': 'ˌfɝːstˈeɪd', fishbone: 'ˈfɪʃˌboʊn', rockslide: 'ˈrɑːkˌslaɪd', snowdrift: 'ˈsnoʊˌdrɪft',
  'after-dinner': 'ˌæftɚˈdɪnɚ', quenelle: 'kəˈnel', shallot: 'ʃəˈlɑːt', tableful: 'ˈteɪbəlfʊl',
  'half-timbering': 'ˌhæfˈtɪmbɚɪŋ',
  'eagle-eyed': 'ˈiːɡəlˌaɪd', twinned: 'twɪnd',
  'Far-fetched': 'ˌfɑːrˈfetʃt',
  'far-fetched': 'ˌfɑːrˈfetʃt', tenterhooks: 'ˈtentɚˌhʊks',
  overcomplicate: 'ˌoʊvɚˈkɑːmplɪˌkeɪt',
  'tight-fisted': 'ˌtaɪtˈfɪstɪd', "Mates'": 'meɪts',
  cheesemaker: 'ˈtʃiːzˌmeɪkɚ', cowshed: 'ˈkaʊˌʃed', indigestible: 'ˌɪndɪˈdʒestəbəl', raclette: 'ræˈklet',
  doping: 'ˈdoʊpɪŋ', 'warm-up': 'ˈwɔːrm ʌp',
  watchmaker: 'ˈwɑːtʃˌmeɪkɚ', 'go-between': 'ˈɡoʊbɪˌtwiːn',
  'desert-like': 'ˈdezɚtˌlaɪk', sunstroke: 'ˈsʌnˌstroʊk', jerrycan: 'ˈdʒeriˌkæn',
  'thousand-year-old': 'ˌθaʊzəndˌjɪrˈoʊld', 'hundred-year-old': 'ˌhʌndrədˌjɪrˈoʊld', 'dried-up': 'ˌdraɪdˈʌp',
  griot: 'ˈɡriːoʊ', pirogue: 'pɪˈroʊɡ', boubou: 'ˈbuːbuː', baobab: 'ˈbeɪoʊˌbæb', zebu: 'ˈziːbuː', lemur: 'ˈliːmɚ',
  piñata: 'pɪnˈjɑːtə', tamale: 'təˈmɑːli', 'sugar-free': 'ˌʃʊɡɚˈfriː', 'co-pilot': 'ˈkoʊˌpaɪlət', moneylender: 'ˈmʌniˌlendɚ', 'safe-deposit': 'ˈseɪf dɪˌpɑːzɪt', ringtone: 'ˈrɪŋˌtoʊn',
  breathalyzer: 'ˈbreθəˌlaɪzɚ', 'b-day': 'ˈbiːˌdeɪ', 'binge-watching': 'ˈbɪndʒˌwɑːtʃɪŋ', clapperboard: 'ˈklæpɚˌbɔːrd', 'mail-in': 'ˈmeɪlˌɪn', 'finger-licking': 'ˈfɪŋɡɚˌlɪkɪŋ', sangria: 'sæŋˈɡriːə',
  'alcohol-free': 'ˌælkəhɑːlˈfriː', 'go-karting': 'ˈɡoʊˌkɑːrtɪŋ', "optician's": 'ɑːpˈtɪʃənz', "cleaner's": 'ˈkliːnɚz', beatitude: 'biˈætɪˌtuːd', syllogism: 'ˈsɪləˌdʒɪzəm',
  counterargument: 'ˈkaʊntɚˌɑːrɡjəmənt', prehistory: 'ˌpriːˈhɪstəri', caliphate: 'ˈkælɪˌfeɪt', reconquest: 'riːˈkɑːŋkwest', conquistador: 'kɑːŋˈkiːstəˌdɔːr', skydiver: 'ˈskaɪˌdaɪvɚ',
  audiobook: 'ˈɔːdioʊˌbʊk', bow: 'boʊ', transfer: 'ˈtrænsfɝː', subject: 'ˈsʌbdʒɪkt', 'to leave on read': 'liːv ɑːn red', 'public address system': 'ˌpʌblɪk əˈdres ˌsɪstəm',
  'throw-in': 'ˈθroʊ ɪn', pétanque: 'peɪˈtɑːŋk', 'hide-and-seek': 'ˌhaɪdnˈsiːk', 'flip-flops': 'ˈflɪpˌflɑːps', tracksuit: 'ˈtrækˌsuːt', 'skin-tight': 'ˌskɪnˈtaɪt', candlelit: 'ˈkændəlˌlɪt', carpooling: 'ˈkɑːrˌpuːlɪŋ', sacristan: 'ˈsækrɪstən',
  'on-call': 'ˌɑːnˈkɔːl',
  suppository: 'səˈpɑːzɪˌtɔːri', footsie: 'ˈfʊtsi', repairer: 'rɪˈperɚ',
  'sweet-talk': 'ˈswiːtˌtɔːk', duvet: 'duːˈveɪ', pillowcase: 'ˈpɪloʊˌkeɪs', 'felt-tip': 'ˈfeltˌtɪp', 'back-to-school': 'ˌbæktəˈskuːl', Candlemas: 'ˈkændəlməs', crêpe: 'kreɪp', Shrove: 'ʃroʊv', "Fools'": 'fuːlz', crème: 'krem', fraîche: 'freʃ',
  'brown-haired': 'ˈbraʊnˌherd', 'self-service': 'ˌselfˈsɝːvɪs',
  gladness: 'ˈɡlædnəs', firmament: 'ˈfɝːməmənt', turtledove: 'ˈtɝːt̬əlˌdʌv', cooktop: 'ˈkʊkˌtɑːp',
  kippah: 'ˈkɪpə', headscarf: 'ˈhedˌskɑːrf', croquembouche: 'ˌkroʊkəmˈbuːʃ',
  breaststroke: 'ˈbreststroʊk',
  'note-taking': 'ˈnoʊtˌteɪkɪŋ', multipack: 'ˈmʌltiˌpæk', 'in-flight': 'ˌɪnˈflaɪt', 'long-haul': 'ˈlɔːŋˌhɔːl', airsickness: 'ˈerˌsɪknəs', 'hot-air': 'ˌhɑːtˈer',
  Bonhomme: 'bɔːˈnʌm', 'Saint-Jean-Baptiste': 'ˌsæ̃ʒɑ̃bæˈtiːst', "firefighters'": 'ˈfaɪərˌfaɪtərz', alphorn: 'ˈælpˌhɔːrn', transhumance: 'trænzˈhjuːməns', Provençal: 'ˌproʊvɑːnˈsɑːl', Tabaski: 'təˈbæski', Vaval: 'vəˈvɑːl', zouk: 'zuːk', chapped: 'tʃæpt', toilette: 'twɑːˈlɛt', 'touch-up': 'ˈtʌtʃˌʌp', gendarmerie: 'ʒɑːnˈdɑːrməri',
  meh: 'mɛ', 'okey-doke': 'ˌoʊkiˈdoʊk', 'skip-the-line': 'ˌskɪpðəˈlaɪn', 'horse-drawn': 'ˈhɔːrsˌdrɔːn', 'how-to': 'ˈhaʊˌtuː', César: 'seɪˈzɑːr', 'mouth-watering': 'ˈmaʊθˌwɔːtərɪŋ', 'knee-high': 'ˌniːˈhaɪ', beetroot: 'ˈbiːtˌruːt', 'half-pint': 'ˌhæfˈpaɪnt', funfair: 'ˈfʌnˌfɛr',
  uncap: 'ʌnˈkæp',
  'castor-oil': 'ˈkæstərˌɔɪl',
  legionary: 'ˈliːdʒəˌnɛri', longship: 'ˈlɔːŋˌʃɪp', semicolon: 'ˈsɛmiˌkoʊlən',
  outplay: 'ˌaʊtˈpleɪ', payslip: 'ˈpeɪˌslɪp', 'after-sales': 'ˌæftərˈseɪlz', 'cooling-off': 'ˌkuːlɪŋˈɔːf', 'end-of-line': 'ˌɛndəvˈlaɪn',
  moolah: 'ˈmuːlə', chatbot: 'ˈtʃætˌbɑːt',
  'lie-in': 'ˈlaɪˌɪn', hungover: 'ˌhʌŋˈoʊvər', 'cock-and-bull': 'ˌkɑːkəndˈbʊl', Ancien: 'ɑːnˈsjæ̃', Régime: 'reɪˈʒiːm', cockade: 'kɑːˈkeɪd', tricolor: 'ˈtraɪˌkʌlər', WWI: 'ˌdʌbəljuːˌdʌbəljuːˈwʌn', decolonization: 'ˌdiːˌkɑːlənəˈzeɪʃən', "d'état": 'deɪˈtɑː',
  'mid-sentence': 'ˌmɪdˈsentəns', 'Cinco de Mayo': 'ˌsɪŋkoʊ də ˈmaɪoʊ',
  'hat-trick': 'ˈhætˌtrɪk', linesman: 'ˈlaɪnzmən', 'do-it-yourself': 'ˌduː ɪt jɚˈself', briscola: 'ˈbrɪskələ', cuddles: 'ˈkʌdəlz', breadstick: 'ˈbredˌstɪk', votive: 'ˈvoʊtɪv',
  novena: 'noʊˈviːnə', 'only-begotten': 'ˌoʊnlibɪˈɡɑːtən', breathlessness: 'ˈbreθləsnəs', bidet: 'bɪˈdeɪ', Befana: 'bəˈfɑːnə', panettone: 'ˌpænəˈtoʊni', pandoro: 'pænˈdɔːroʊ',
  'dove-shaped': 'ˈdʌvˌʃeɪpt', 'mid-August': 'ˌmɪdˈɔːɡəst', 'salt-and-pepper': 'ˌsɔːltənˈpepɚ', salesclerk: 'ˈseɪlzˌklɝːk', 'off-the-books': 'ˌɔːfðəˈbʊks', 'out-of-town': 'ˌaʊtəvˈtaʊn',
  Palio: 'ˈpɑːlioʊ', Punchinello: 'ˌpʌntʃəˈneloʊ', tarantella: 'ˌterənˈtelə', Januarius: 'ˌdʒænjuˈeriəs', torchlight: 'ˈtɔːrtʃˌlaɪt', zeppola: 'ˈzepələ', 'wood-fired': 'ˈwʊdˌfaɪɚd',
  mascarpone: 'ˌmæskɚˈpoʊni', scamorza: 'skəˈmɔːrtsə', 'cream-filled': 'ˈkriːmˌfɪld', 'roll-up': 'ˈroʊlˌʌp', blackheads: 'ˈblækˌhedz', Carabinieri: 'ˌkærəbɪˈnjeri', mooch: 'muːtʃ',
  "couldn't-care-less": 'ˌkʊdəntˌkerˈles', 'scaredy-cat': 'ˈskerdiˌkæt', autocorrect: 'ˌɔːtoʊkəˈrekt', 'stand-in': 'ˈstændˌɪn', spritz: 'sprɪts', teetotal: 'ˌtiːˈtoʊtəl', grappa: 'ˈɡrɑːpə',
  thornbush: 'ˈθɔːrnˌbʊʃ', 'white-haired': 'ˌwaɪtˈherd', sourced: 'sɔːrst', 'she-wolf': 'ˈʃiːˌwʊlf', Ides: 'aɪdz', tercet: 'ˈtɝːsət', closeout: 'ˈkloʊzˌaʊt', 'rock-bottom': 'ˌrɑːkˈbɑːtəm',
  '3D': 'ˌθriːˈdiː', 'friend-zone': 'ˈfrendˌzoʊn', 'pitch-dark': 'ˌpɪtʃˈdɑːrk', sophism: 'ˈsɑːfɪzəm', supplication: 'ˌsʌpləˈkeɪʃən', Redshirt: 'ˈredˌʃɝːt', 'air-raid': 'ˈerˌreɪd',
}

const missing = new Set()
const english = allSenses()
const plain = (ipa) => ipa.split(' / ')[0].replace(/\./g, '')
const courseIpa = (word, verb) =>
  (english.find((s) => s.lemma === word && (s.pos === 'verb') === verb) ?? english.find((s) => s.lemma === word))?.ipaUS

function wordIpa(written) {
  const word = written === 'Mr.' ? written : written.replace(/[?!.…"]/g, '')
  const found = OVERRIDES[word] ?? courseIpa(word, false) ?? courseIpa(word.toLowerCase(), false) ?? WORD_IPA[word]?.[0] ?? (cmu.has(word.toLowerCase()) ? cmuToUs(cmu.get(word.toLowerCase())) : undefined)
  if (!found) { missing.add(word); return '' }
  return plain(found)
}

function partIpa(part) {
  if (OVERRIDES[part]) return OVERRIDES[part]
  const verb = part.startsWith('to ')
  const text = verb ? part.slice(3) : part
  const whole = courseIpa(text, verb)
  if (whole) return plain(whole)
  const [first, ...rest] = text.split(' ')
  return [plain((verb && courseIpa(first, true)) || wordIpa(first)), ...rest.map(wordIpa)].join(' ')
}

/** The cards of a course's cities. */
async function citySenses(language) {
  const dir = new URL(`../src/content/${language}/phases/`, import.meta.url)
  const senses = []
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.ts')).sort()) {
    const phase = Object.values(await import(new URL(file, dir)))[0]
    senses.push(...phase.senses, ...(phase.phrases ?? []))
  }
  return senses
}

const tableOf = (senses) => new Map(senses.flatMap((sense) => englishParts(sense.english).map((part) => [part, partIpa(part)])))
const spanish = tableOf([...(await citySenses('es')), ...spanishPacks.flatMap((p) => p.senses), ...spanishWildcards.flatMap((c) => c.senses)])
const french = tableOf([...(await citySenses('fr')), ...frenchPacks.flatMap((p) => p.senses), ...frenchWildcards.flatMap((c) => c.senses)])
const italian = tableOf([...(await citySenses('it')), ...italianPacks.flatMap((p) => p.senses), ...italianWildcards.flatMap((c) => c.senses)])

if (missing.size > 0) throw new Error(`No IPA for: ${[...missing].join(', ')}. Add them to OVERRIDES`)

function write(language, name, table) {
  const lines = [...table].sort(([a], [b]) => a.localeCompare(b, 'en')).map(([part, ipa]) => `  ${JSON.stringify(part)}: '${ipa}',`)
  writeFileSync(new URL(`../src/content/${language}/englishIpa.ts`, import.meta.url), `// Generated by scripts/build-english-ipa.mjs. Do not edit by hand: run the script again.
// American IPA of the English word shown on each ${name} card ("to" is left out).

export const ENGLISH_IPA: Record<string, string> = {
${lines.join('\n')}
}
`)
  console.log(`${name}: ${table.size} words`)
}
write('es', 'Spanish', spanish)
write('fr', 'French', french)
write('it', 'Italian', italian)
