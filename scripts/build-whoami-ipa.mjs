// Builds src/content/en/whoami/ipa.ts: IPA (US and UK) of every Who am I? answer.
//
// Usage (needs Node 22+):
//   curl -o /tmp/cmudict.dict https://raw.githubusercontent.com/cmusphinx/cmudict/master/cmudict.dict
//   node --experimental-strip-types --no-warnings scripts/build-whoami-ipa.mjs /tmp/cmudict.dict
//
// Each word comes from OVERRIDES (names the dictionary lacks or whose British sound the rules miss),
// then from the content's own transcriptions, then from the CMU Pronouncing Dictionary.

import { writeFileSync } from 'node:fs'
import { loadCourse } from '../src/content/course.ts'
import { inBritishClues } from '../src/content/en/uk/whoami/clues.ts'
import { BRITISH_PLACES } from '../src/content/en/uk/whoami/places.ts'
import { cmuToUs, readCmu, usToUk } from './cmu.mjs'

await loadCourse('en')
const { ipaOf } = await import('../src/content/pronounce.ts')
const { DECKS } = await import('../src/content/en/whoami/index.ts')
const { SHOP_DECKS } = await import('../src/content/en/whoami/shop.ts')

const cmuPath = process.argv[2]
if (!cmuPath) throw new Error('Pass the path to cmudict.dict')
const cmu = readCmu(cmuPath)

const same = (ipa) => [ipa, ipa]
/** Words, and whole answers, by hand. */
const OVERRIDES = {
  taco: ['ˈtɑːkoʊ', 'ˈtækəʊ'], cryptocurrency: ['ˈkrɪptoʊˌkɝːənsi', 'ˈkrɪptəʊˌkʌrənsi'], thrones: ['θroʊnz', 'θrəʊnz'],
  'e.t.': same('ˌiːˈtiː'), ceo: ['ˌsiːiːˈoʊ', 'ˌsiːiːˈəʊ'], 'route 66': same('ruːt ˌsɪkstiˈsɪks'), 'st.': ['seɪnt', 'sənt'], 'route': same('ruːt'),
  harry: ['ˈheri', 'ˈhæri'], stranger: ['ˈstreɪndʒɚ', 'ˈstreɪndʒə'], nemo: ['ˈniːmoʊ', 'ˈniːməʊ'], jurassic: same('dʒʊˈræsɪk'), casablanca: same('ˌkæsəˈblæŋkə'),
  franchise: same('ˈfræntʃaɪz'), refund: same('ˈriːfʌnd'), forrest: ['ˈfɔːrɪst', 'ˈfɒrɪst'], refrigerator: ['rɪˈfrɪdʒəreɪtɚ', 'rɪˈfrɪdʒəreɪtə'], toothbrush: same('ˈtuːθbrʌʃ'),
  the: same('ðə'), of: same('əv'), to: same('tə'), catcher: ['ˈkætʃɚ', 'ˈkætʃə'], women: same('ˈwɪmɪn'), gone: ['ɡɔːn', 'ɡɒn'], call: same('kɔːl'), wrath: ['ræθ', 'rɒθ'],
  nineteen: same('ˌnaɪnˈtiːn'), wuthering: same('ˈwʌðərɪŋ'), "alice's": same('ˈælɪsɪz'), adventures: ['ədˈventʃɚz', 'ədˈventʃəz'], "gulliver's": ['ˈɡʌlɪvɚz', 'ˈɡʌlɪvəz'],
  baskervilles: ['ˈbæskɚvɪlz', 'ˈbæskəvɪlz'], alchemist: same('ˈælkəmɪst'), juliet: same('ˈdʒuːliət'), quixote: ['kiˈhoʊti', 'ˈkwɪksət'], 'don quixote': ['ˌdɑːn kiˈhoʊti', 'ˌdɒn kiˈhəʊti'],
  walt: ['wɔːlt', 'wɒlt'], disney: same('ˈdɪzni'), center: ['ˈsentɚ', 'ˈsentə'], grand: same('ɡrænd'), everglades: ['ˈevɚɡleɪdz', 'ˈevəɡleɪdz'], hawaii: same('həˈwaɪi'), silicon: same('ˈsɪlɪkən'),
  tahoe: ['ˈtɑːhoʊ', 'ˈtɑːhəʊ'], graceland: same('ˈɡreɪslənd'), las: same('læs'), mississippi: same('ˌmɪsɪˈsɪpi'), 'mount': same('maʊnt'), helens: same('ˈhelənz'), niagara: ['naɪˈæɡrə', 'naɪˈæɡərə'],
  argentina: ['ˌɑːrdʒənˈtiːnə', 'ˌɑːdʒənˈtiːnə'], france: ['fræns', 'frɑːns'], portugal: ['ˈpɔːrtʃəɡəl', 'ˈpɔːtʃʊɡəl'], italy: same('ˈɪtəli'), australia: ['ɔːˈstreɪljə', 'ɒˈstreɪliə'], austria: ['ˈɔːstriə', 'ˈɒstriə'],
  africa: same('ˈæfrɪkə'), peru: same('pəˈruː'), colombia: same('kəˈlʌmbiə'), ireland: ['ˈaɪrlənd', 'ˈaɪələnd'], cuba: same('ˈkjuːbə'), korea: same('kəˈriːə'), chile: same('ˈtʃɪli'),
  uruguay: ['ˈjʊrəɡwaɪ', 'ˈjʊərəɡwaɪ'], paraguay: ['ˈperəɡwaɪ', 'ˈpærəɡwaɪ'], venezuela: same('ˌvenəˈzweɪlə'), finland: same('ˈfɪnlənd'), morocco: ['məˈrɑːkoʊ', 'məˈrɒkəʊ'],
  nigeria: ['naɪˈdʒɪriə', 'naɪˈdʒɪəriə'], algeria: ['ælˈdʒɪriə', 'ælˈdʒɪəriə'], israel: ['ˈɪzriəl', 'ˈɪzreɪl'], arabia: same('əˈreɪbiə'), arab: ['ˈærəb', 'ˈærəb'], emirates: ['ˈemərəts', 'ˈemɪrəts'],
  vietnam: ['ˌviːetˈnɑːm', 'ˌvjetˈnæm'], indonesia: ['ˌɪndəˈniːʒə', 'ˌɪndəˈniːziə'], singapore: ['ˈsɪŋəpɔːr', 'ˌsɪŋəˈpɔː'], costa: ['ˈkoʊstə', 'ˈkɒstə'], hungary: same('ˈhʌŋɡəri'),
  pakistan: ['ˈpækɪstæn', 'ˌpɑːkɪˈstɑːn'], afghanistan: same('æfˈɡænɪstæn'), sri: same('sriː'), ethiopia: ['ˌiːθiˈoʊpiə', 'ˌiːθiˈəʊpiə'], ghana: ['ˈɡɑːnə', 'ˈɡɑːnə'], senegal: same('ˌsenɪˈɡɔːl'),
  tanzania: same('ˌtænzəˈniːə'), madagascar: ['ˌmædəˈɡæskɚ', 'ˌmædəˈɡæskə'], mozambique: ['ˌmoʊzæmˈbiːk', 'ˌməʊzæmˈbiːk'], verde: ['ˈvɝːdi', 'ˈvɜːdi'], tunisia: ['tuːˈniːʒə', 'tjuːˈnɪziə'], malaysia: ['məˈleɪʒə', 'məˈleɪziə'],
  lebanon: ['ˈlebənɑːn', 'ˈlebənən'], qatar: ['kəˈtɑːr', 'kəˈtɑː'], romania: same('ruˈmeɪniə'), bulgaria: ['bʌlˈɡeriə', 'bʌlˈɡeəriə'], guatemala: same('ˌɡwɑːtəˈmɑːlə'), nicaragua: ['ˌnɪkəˈrɑːɡwə', 'ˌnɪkəˈræɡjuə'],
  belize: same('bəˈliːz'), suriname: ['ˌsʊrɪˈnɑːm', 'ˌsʊərɪˈnæm'], bhutan: ['buːˈtɑːn', 'buːˈtɑːn'], myanmar: ['ˈmjɑːnmɑːr', 'ˈmjænmɑː'], laos: ['ˈlɑːoʊs', 'ˈlaʊs'], bangladesh: same('ˌbæŋɡləˈdeʃ'),
  kazakhstan: ['ˌkɑːzɑːkˈstɑːn', 'ˌkæzækˈstɑːn'], uzbekistan: ['ʊzˈbekɪstæn', 'ʊzˌbekɪˈstɑːn'], oman: ['oʊˈmɑːn', 'əʊˈmɑːn'], syria: same('ˈsɪriə'), malta: ['ˈmɔːltə', 'ˈmɔːltə'], rwanda: ['ruˈɑːndə', 'ruˈændə'],
  botswana: ['bɑːtˈswɑːnə', 'bɒtˈswɑːnə'], zimbabwe: same('zɪmˈbɑːbweɪ'), mauritius: ['mɔːˈrɪʃəs', 'məˈrɪʃəs'], japan: same('dʒəˈpæn'), mexico: ['ˈmeksɪkoʊ', 'ˈmeksɪkəʊ'], canada: same('ˈkænədə'), croatia: ['kroʊˈeɪʃə', 'krəʊˈeɪʃə'],
  brasília: same('brəˈzɪliə'), 'buenos aires': ['ˌbweɪnəs ˈeriːz', 'ˌbwenəs ˈeəriːz'], 'washington, d.c.': ['ˌwɑːʃɪŋtən ˌdiːˈsiː', 'ˌwɒʃɪŋtən ˌdiːˈsiː'], ottawa: ['ˈɑːtəwə', 'ˈɒtəwə'], paris: ['ˈperɪs', 'ˈpærɪs'],
  canberra: ['ˈkænberə', 'ˈkænbərə'], santiago: ['ˌsæntiˈɑːɡoʊ', 'ˌsæntiˈɑːɡəʊ'], lima: same('ˈliːmə'), bogotá: ['ˌboʊɡəˈtɑː', 'ˌbɒɡəˈtɑː'], athens: same('ˈæθɪnz'), amsterdam: ['ˈæmstɚdæm', 'ˌæmstəˈdæm'], cairo: ['ˈkaɪroʊ', 'ˈkaɪrəʊ'],
  ankara: same('ˈæŋkərə'), bangkok: ['ˈbæŋkɑːk', 'ˌbæŋˈkɒk'], montevideo: ['ˌmɑːntəvɪˈdeɪoʊ', 'ˌmɒntɪvɪˈdeɪəʊ'], asunción: ['əˌsuːnsiˈoʊn', 'əˌsʊnsiˈɒn'], quito: ['ˈkiːtoʊ', 'ˈkiːtəʊ'], caracas: ['kəˈrɑːkəs', 'kəˈrækəs'],
  stockholm: ['ˈstɑːkhoʊm', 'ˈstɒkhəʊm'], copenhagen: ['ˈkoʊpənheɪɡən', 'ˌkəʊpənˈheɪɡən'], helsinki: same('helˈsɪŋki'), reykjavík: same('ˈreɪkjəvɪk'), budapest: ['ˈbuːdəpest', 'ˌbuːdəˈpest'], kyiv: same('ˈkiːɪv'), rabat: same('rəˈbɑːt'),
  abuja: same('əˈbuːdʒə'), riyadh: ['riˈjɑːd', 'ˈriːæd'], 'abu': same('ˌɑːbuː'), hanoi: same('hæˈnɔɪ'), tehran: ['teˈrɑːn', 'teəˈrɑːn'], kathmandu: same('ˌkætmænˈduː'), addis: ['ˈædɪs', 'ˈædɪs'], ababa: same('ˈæbəbə'), luanda: ['luˈɑːndə', 'luˈændə'],
  doha: ['ˈdoʊhə', 'ˈdəʊhə'], 'san': same('sæn'), josé: ['hoʊˈzeɪ', 'həʊˈzeɪ'], bucharest: ['ˈbuːkərest', 'ˌbuːkəˈrest'], beijing: same('ˌbeɪˈdʒɪŋ'), philippines: same('ˈfɪlɪpiːnz'), thailand: same('ˈtaɪlænd'),
  "hadrian's": same('ˈheɪdriənz'), edinburgh: ['ˈedɪnbɝːoʊ', 'ˈedɪnbərə'], buckingham: ['ˈbʌkɪŋhæm', 'ˈbʌkɪŋəm'], loch: ['lɑːk', 'lɒx'], ness: same('nes'), "giant's": same('ˈdʒaɪənts'),
  causeway: same('ˈkɔːzweɪ'), moher: ['ˈmoʊɚ', 'ˈməʊə'], abbey: same('ˈæbi'), wembley: same('ˈwembli'), trafford: ['ˈtræfɚd', 'ˈtræfəd'], oxford: ['ˈɑːksfɚd', 'ˈɒksfəd'], dover: ['ˈdoʊvɚ', 'ˈdəʊvə'],
  windermere: ['ˈwɪndɚmɪr', 'ˈwɪndəmɪə'], nevis: same('ˈnevɪs'), uluru: ['ˌuːləˈruː', 'ˌuːləˈruː'], hobbiton: ['ˈhɑːbɪtən', 'ˈhɒbɪtən'], taj: ['tɑːʒ', 'tɑːdʒ'], mahal: ['məˈhɑːl', 'məˈhɑːl'],
  gibraltar: ['dʒɪˈbrɔːltɚ', 'dʒɪˈbrɔːltə'], marina: same('məˈriːnə'), "shakespeare's": ['ˈʃeɪkspɪrz', 'ˈʃeɪkspɪəz'], stonehenge: ['ˌstoʊnˈhendʒ', 'ˌstəʊnˈhendʒ'], tower: ['ˈtaʊɚ', 'ˈtaʊə'], bridge: same('brɪdʒ'),
  netherlands: ['ˈneðɚləndz', 'ˈneðələndz'], poland: ['ˈpoʊlənd', 'ˈpəʊlənd'], bahamas: same('bəˈhɑːməz'),
}

const missing = new Set()
function wordIpa(word) {
  const w = word.toLowerCase()
  if (OVERRIDES[w]) return OVERRIDES[w]
  const own = ipaOf(w, 'US')
  if (own) return [own, ipaOf(w, 'UK') ?? own]
  const phones = cmu.get(w)
  if (!phones) { missing.add(word); return null }
  const us = cmuToUs(phones)
  return [us, usToUk(us, w)]
}

const lines = []
for (const answer of new Set([...DECKS, ...SHOP_DECKS, ...[...DECKS.filter((d) => d.id !== 'places'), ...SHOP_DECKS].map(inBritishClues), { cards: BRITISH_PLACES }].flatMap((d) => d.cards.map((c) => c.answer)))) {
  const whole = OVERRIDES[answer.toLowerCase()]
  const words = whole ? [whole] : answer.replace(/,/g, '').split(/[ -]/).map(wordIpa)
  if (words.some((w) => !w)) continue
  const [us, uk] = [0, 1].map((i) => words.map((w) => w[i]).join(' '))
  lines.push(`  ${JSON.stringify(answer)}: ['${us}', '${uk}'],`)
}
if (missing.size) console.log('No IPA for:', [...missing].join(', '))

writeFileSync(new URL('../src/content/en/whoami/ipa.ts', import.meta.url), `// Generated by scripts/build-whoami-ipa.mjs. Do not edit by hand: run the script again.
// IPA [US, UK] of the Who am I? answers, shown with their audio once the card is turned.

export const ANSWER_IPA: Record<string, [string, string]> = {
${lines.join('\n')}
}
`)
