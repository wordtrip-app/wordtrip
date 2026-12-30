import { spanishIpa } from '../content/es/ipa.ts'
import type { Accent } from '../db/db.ts'
import { byLanguage } from '../language.ts'
import { wordIpa } from '../numbers/ipa.ts'
import { numbersIpa } from '../numbers/fr/ipa.ts'
import { numbersIpa as italianNumbersIpa } from '../numbers/it/ipa.ts'

// IPA of the words and phrases of 🧭 Direções. In English every word is in the table below or in the
// one of the numbers trail; the other courses read it from the spelling. [US, UK]; one value = both.

const IPA: Record<string, [string, string?]> = {
  address: ['əˈdrɛs'], airport: ['ˈɛrpɔːrt', 'ˈeəpɔːt'], ahead: ['əˈhɛd'], arrived: ['əˈraɪvd'], around: ['əˈraʊnd'], across: ['əˈkrɔːs', 'əˈkrɒs'],
  baggage: ['ˈbæɡɪdʒ'], bank: ['bæŋk'], basement: ['ˈbeɪsmənt'], back: ['bæk'], behind: ['bɪˈhaɪnd'], block: ['blɑːk', 'blɒk'], blocks: ['blɑːks', 'blɒks'],
  bridge: ['brɪdʒ'], building: ['ˈbɪldɪŋ'], bus: ['bʌs'], can: ['kæn'], "can't": ['kænt', 'kɑːnt'], change: ['tʃeɪndʒ'], claim: ['kleɪm'], closed: ['kloʊzd', 'kləʊzd'],
  continue: ['kənˈtɪnjuː'], could: ['kʊd'], court: ['kɔːrt', 'kɔːt'], cross: ['krɔːs', 'krɒs'], crosswalk: ['ˈkrɔːswɔːk', 'ˈkrɒswɔːk'], dead: ['dɛd'], desk: ['dɛsk'],
  destination: ['ˌdɛstɪˈneɪʃən'], distance: ['ˈdɪstəns'], do: ['duː'], does: ['dʌz'], door: ['dɔːr', 'dɔː'], down: ['daʊn'], downstairs: ['ˌdaʊnˈstɛrz', 'ˌdaʊnˈsteəz'],
  downtown: ['ˌdaʊnˈtaʊn'], driver: ['ˈdraɪvɚ', 'ˈdraɪvə'], drop: ['drɑːp', 'drɒp'], elevator: ['ˈɛləveɪtɚ', 'ˈɛlɪveɪtə'], end: ['ɛnd'], entrance: ['ˈɛntrəns'],
  escalator: ['ˈɛskəleɪtɚ', 'ˈɛskəleɪtə'], excuse: ['ɪkˈskjuːz'], exit: ['ˈɛɡzɪt'], far: ['fɑːr', 'fɑː'], fare: ['fɛr', 'feə'], first: ['fɝːst', 'fɜːst'], follow: ['ˈfɑːloʊ', 'ˈfɒləʊ'],
  food: ['fuːd'], for: ['fɔːr', 'fɔː'], fork: ['fɔːrk', 'fɔːk'], freeway: ['ˈfriːweɪ'], front: ['frʌnt'], gas: ['ɡæs'], gate: ['ɡeɪt'], get: ['ɡɛt'], go: ['ɡoʊ', 'ɡəʊ'], goes: ['ɡoʊz', 'ɡəʊz'], going: ['ˈɡoʊɪŋ', 'ˈɡəʊɪŋ'],
  ground: ['ɡraʊnd'], hallway: ['ˈhɔːlweɪ'], half: ['hæf', 'hɑːf'], have: ['hæv'], head: ['hɛd'], here: ['hɪr', 'hɪə'], highway: ['ˈhaɪweɪ'], how: ['haʊ'], i: ['aɪ'], "i'm": ['aɪm'],
  information: ['ˌɪnfɚˈmeɪʃən', 'ˌɪnfəˈmeɪʃən'], intersection: ['ˈɪntɚˌsɛkʃən', 'ˌɪntəˈsɛkʃən'], it: ['ɪt'], jam: ['dʒæm'], keep: ['kiːp'], landmark: ['ˈlændmɑːrk', 'ˈlændmɑːk'], lane: ['leɪn'], last: ['læst', 'lɑːst'],
  left: ['lɛft'], lights: ['laɪts'], limit: ['ˈlɪmɪt'], line: ['laɪn'], lobby: ['ˈlɑːbi', 'ˈlɒbi'], lost: ['lɔːst', 'lɒst'], lot: ['lɑːt', 'lɒt'], make: ['meɪk'], map: ['mæp'], me: ['miː'], merge: ['mɝːdʒ', 'mɜːdʒ'],
  minute: ['ˈmɪnɪt'], miss: ['mɪs'], much: ['mʌtʃ'], near: ['nɪr', 'nɪə'], next: ['nɛkst'], north: ['nɔːrθ', 'nɔːθ'], off: ['ɔːf', 'ɒf'], on: ['ɑːn', 'ɒn'], opposite: ['ˈɑːpəzɪt', 'ˈɒpəzɪt'], out: ['aʊt'], overpass: ['ˈoʊvɚpæs', 'ˈəʊvəpɑːs'],
  park: ['pɑːrk', 'pɑːk'], parking: ['ˈpɑːrkɪŋ', 'ˈpɑːkɪŋ'], past: ['pæst', 'pɑːst'], pedestrian: ['pəˈdɛstriən'], platform: ['ˈplætfɔːrm', 'ˈplætfɔːm'], please: ['pliːz'], police: ['pəˈliːs'], ramp: ['ræmp'], recalculating: ['ˌriːˈkælkjəleɪtɪŋ'],
  rest: ['rɛst'], restroom: ['ˈrɛstruːm'], road: ['roʊd', 'rəʊd'], round: ['raʊnd'], roundabout: ['ˈraʊndəbaʊt'], rush: ['rʌʃ'], schedule: ['ˈskɛdʒuːl', 'ˈʃɛdjuːl'], seat: ['siːt'], see: ['siː'], shoulder: ['ˈʃoʊldɚ', 'ˈʃəʊldə'], show: ['ʃoʊ', 'ʃəʊ'],
  sidewalk: ['ˈsaɪdwɔːk'], sign: ['saɪn'], slow: ['sloʊ', 'sləʊ'], speed: ['spiːd'], stairs: ['stɛrz', 'steəz'], station: ['ˈsteɪʃən'], stop: ['stɑːp', 'stɒp'], straight: ['streɪt'], subway: ['ˈsʌbweɪ'],
  take: ['teɪk'], taken: ['ˈteɪkən'], taxi: ['ˈtæksi'], there: ['ðɛr', 'ðeə'], this: ['ðɪs'], ticket: ['ˈtɪkɪt'], tip: ['tɪp'], toll: ['toʊl', 'təʊl'], toward: ['tɔːrd', 'təˈwɔːd'], traffic: ['ˈtræfɪk'], trains: ['treɪnz'],
  transfer: ['trænsˈfɝː', 'trænsˈfɜː'], trip: ['trɪp'], tunnel: ['ˈtʌnəl'], turn: ['tɝːn', 'tɜːn'], turnstile: ['ˈtɝːnstaɪl', 'ˈtɜːnstaɪl'], u: ['juː'], until: ['ənˈtɪl'], up: ['ʌp'], upstairs: ['ˌʌpˈstɛrz', 'ˌʌpˈsteəz'],
  walk: ['wɔːk'], walking: ['ˈwɔːkɪŋ'], way: ['weɪ'], where: ['wɛr', 'weə'], which: ['wɪtʃ'], within: ['wɪˈðɪn'], you: ['juː'], your: ['jʊr', 'jɔː'],
  // Only on the 🎡 British trip.
  a: ['ə'], are: ['ɑːr', 'ɑː'], barrier: ['ˈbæriɚ', 'ˈbæriə'], car: ['kɑːr', 'kɑː'], carriageway: ['ˈkærɪdʒweɪ'], centre: ['ˈsɛntɚ', 'ˈsɛntə'], city: ['ˈsɪti'],
  corridor: ['ˈkɔːrɪdɚ', 'ˈkɒrɪdɔː'], crossing: ['ˈkrɔːsɪŋ', 'ˈkrɒsɪŋ'], crossroads: ['ˈkrɔːsroʊdz', 'ˈkrɒsrəʊdz'], dual: ['ˈduːəl', 'ˈdjuːəl'], flyover: ['ˈflaɪoʊvɚ', 'ˈflaɪəʊvə'],
  hard: ['hɑːrd', 'hɑːd'], join: ['dʒɔɪn'], junction: ['ˈdʒʌŋkʃən'], leave: ['liːv'], lift: ['lɪft'], motorway: ['ˈmoʊtɚweɪ', 'ˈməʊtəweɪ'], over: ['ˈoʊvɚ', 'ˈəʊvə'],
  pavement: ['ˈpeɪvmənt'], petrol: ['ˈpɛtrəl'], reception: ['rɪˈsɛpʃən'], reclaim: ['rɪˈkleɪm'], return: ['rɪˈtɝːn', 'rɪˈtɜːn'],
  services: ['ˈsɝːvɪsɪz', 'ˈsɜːvɪsɪz'], single: ['ˈsɪŋɡəl'], slip: ['slɪp'], timetable: ['ˈtaɪmteɪbəl'], toilets: ['ˈtɔɪləts'],
  towards: ['tɔːrdz', 'təˈwɔːdz'], tube: ['tuːb', 'tjuːb'], turning: ['ˈtɝːnɪŋ', 'ˈtɜːnɪŋ'], underground: ['ˈʌndɚɡraʊnd', 'ˈʌndəɡraʊnd'], yards: ['jɑːrdz', 'jɑːdz'], zebra: ['ˈziːbrə', 'ˈzɛbrə'],
  300: ['θriː ˈhʌndrəd'],
  2: ['tuː'],
}

const VOWEL_START = /^[ˈˌ]?[aeiouæɑɒɔəɛɜɝɪʊʌ]/

/** Word by word, with "the" said ði before a vowel sound; undefined when a word is missing. */
function englishIpa(text: string, accent: Accent): string | undefined {
  const words = text.toLowerCase().replace(/[?!.,…]/g, '').split(/[\s-]+/)
  const said = words.map((w) => {
    const own = IPA[w]
    return own ? (accent === 'UK' ? own[1] ?? own[0] : own[0]) : wordIpa(w, accent)
  })
  if (said.includes(undefined)) return undefined
  return said.map((ipa, i) => (words[i] === 'the' && VOWEL_START.test(said[i + 1] ?? '') ? 'ði' : ipa)).join(' ')
}

/** The IPA of a word or phrase of the trail, in the learner's accent, between slashes. */
export function directionsIpa(text: string, accent: Accent): string | undefined {
  const plain = text.replace(/[?!.…¿¡]/g, '').replace(/\s+/g, ' ').trim()
  const ipa = byLanguage({
    en: () => englishIpa(text, accent),
    es: () => spanishIpa(plain, accent === 'UK' ? 'spain' : 'latin'),
    fr: () => numbersIpa(plain, accent === 'UK' ? 'quebec' : 'france'),
    it: () => italianNumbersIpa(plain),
  })()
  return ipa ? `/${ipa}/` : undefined
}
