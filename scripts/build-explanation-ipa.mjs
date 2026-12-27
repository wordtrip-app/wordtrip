// Builds src/content/en/explanations/ipa.ts: IPA (US and UK) of the examples of the English "💬 Explicação".
//
// Usage (needs Node 22+), after writing explanations:
//   curl -o /tmp/cmudict.dict https://raw.githubusercontent.com/cmusphinx/cmudict/master/cmudict.dict
//   node --experimental-strip-types --no-warnings scripts/build-explanation-ipa.mjs /tmp/cmudict.dict
//
// Each word comes from OVERRIDES (weak forms, and words the other sources get wrong here), then from the
// course's own transcriptions, then from the CMU Pronouncing Dictionary. Read the new lines of the result:
// a spelling with two sounds (read, live, close) needs its whole example in OVERRIDES.

import { writeFileSync } from 'node:fs'
import { loadCourse } from '../src/content/course.ts'
import { VERB_FORMS } from '../src/content/en/verbForms.ts'
import { NOUN_PLURALS } from '../src/content/en/wordForms.ts'
import { FORM_IPA } from '../src/content/en/wordIpa.ts'
import { cmuToUs, readCmu, usToUk } from './cmu.mjs'

await loadCourse()
const { EXPLANATIONS } = await import('../src/content/en/explanations/index.ts')
const { ipaOf } = await import('../src/content/pronounce.ts')

if (!process.argv[2]) throw new Error('Pass the path to cmudict.dict')
const cmu = readCmu(process.argv[2])

const same = (ipa) => [ipa, ipa]
/** Words, and whole examples, by hand (lower case, no final punctuation). */
const OVERRIDES = {
  // Weak forms: how these words sound inside a phrase.
  a: same('ə'), an: same('ən'), the: same('ðə'), to: same('tə'), of: same('əv'), and: same('ən'), at: same('ət'), some: same('səm'),
  for: ['fɚ', 'fə'], you: same('juː'), her: ['hɝː', 'hɜː'], me: same('miː'), i: same('aɪ'), am: same('æm'), is: same('ɪz'), have: same('hæv'),
  no: ['noʊ', 'nəʊ'], tv: same('ˌtiːˈviː'), "can't": ['kænt', 'kɑːnt'], "you're": ['jʊr', 'jɔː'], there: ['ðer', 'ðeər'],
  every: same('ˈevri'), parents: ['ˈperənts', 'ˈpeərənts'], news: ['nuːz', 'njuːz'], coming: same('ˈkʌmɪŋ'),
  tissues: same('ˈtɪʃuːz'), summary: ['ˈsʌmɚi', 'ˈsʌməri'], military: ['ˈmɪləteri', 'ˈmɪlɪtri'], call: same('kɔːl'),
  excuse: same('ɪkˈskjuːz'), human: same('ˈhjuːmən'), survey: ['ˈsɝːveɪ', 'ˈsɜːveɪ'], dollars: ['ˈdɑːlɚz', 'ˈdɒləz'], refund: same('ˈriːfʌnd'),
  prosecute: ['ˈprɑːsəkjuːt', 'ˈprɒsɪkjuːt'], minority: ['məˈnɔːrəti', 'maɪˈnɒrəti'], congratulations: same('kənˌɡrætʃəˈleɪʃənz'),
  what: ['wʌt', 'wɒt'], from: ['frʌm', 'frɒm'], was: ['wəz', 'wəz'], than: same('ðən'), been: ['bɪn', 'biːn'], off: ['ɔːf', 'ɒf'],
  lost: ['lɔːst', 'lɒst'], raw: same('rɔː'), rob: ['rɑːb', 'rɒb'], gas: same('ɡæs'), sour: ['ˈsaʊɚ', 'ˈsaʊə'],
  favorite: same('ˈfeɪvərɪt'), tennis: same('ˈtenɪs'), currently: ['ˈkɝːəntli', 'ˈkʌrəntli'], battery: same('ˈbætəri'),
  stranger: ['ˈstreɪndʒɚ', 'ˈstreɪndʒə'], directions: ['dəˈrekʃənz', 'daɪˈrekʃənz'], terrific: same('təˈrɪfɪk'),
  advice: same('ədˈvaɪs'), employer: ['ɪmˈplɔɪɚ', 'ɪmˈplɔɪə'], sympathetic: same('ˌsɪmpəˈθetɪk'), subscribe: same('səbˈskraɪb'),
  prices: same('ˈpraɪsɪz'), remind: same('rɪˈmaɪnd'), remove: same('rɪˈmuːv'), café: ['kæˈfeɪ', 'ˈkæfeɪ'], 60: same('ˈsɪksti'),
  strawberry: ['ˈstrɔːberi', 'ˈstrɔːbəri'], made: same('meɪd'), luxury: ['ˈlʌɡʒəri', 'ˈlʌkʃəri'], solid: ['ˈsɑːlɪd', 'ˈsɒlɪd'],
  disappointed: same('ˌdɪsəˈpɔɪntɪd'), review: same('rɪˈvjuː'), reputation: same('ˌrepjəˈteɪʃən'), pasta: ['ˈpɑːstə', 'ˈpæstə'],
  uninhabited: same('ˌʌnɪnˈhæbɪtɪd'), message: same('ˈmesɪdʒ'), postage: ['ˈpoʊstɪdʒ', 'ˈpəʊstɪdʒ'], muscle: same('ˈmʌsəl'),
  vitamin: ['ˈvaɪtəmɪn', 'ˈvɪtəmɪn'], serious: ['ˈsɪriəs', 'ˈsɪəriəs'], pastor: ['ˈpæstɚ', 'ˈpɑːstə'],
  // Spellings with two sounds: the adjectives "close" and "live", the verb "present".
  close: ['kloʊs', 'kləʊs'], present: same('prɪˈzent'), 'live music': same('laɪv ˈmjuːzɪk'), 'the letter a': ['ðə ˈletɚ eɪ', 'ðə ˈletə eɪ'],
  diary: ['ˈdaɪəri', 'ˈdaɪəri'], "song's": ['sɔːŋz', 'sɒŋz'], manicurist: ['ˈmænɪkjʊrɪst', 'ˈmænɪkjʊərɪst'], education: ['ˌedʒəˈkeɪʃən', 'ˌedʒʊˈkeɪʃən'],
}

/** Verb forms and special plurals: coming, children. */
const formIpa = new Map()
for (const [lemma, forms] of Object.entries(FORM_IPA)) {
  for (const [key, ipa] of Object.entries(forms)) if (VERB_FORMS[lemma]) formIpa.set(VERB_FORMS[lemma][key], ipa)
}
for (const { plural, ipa } of Object.values(NOUN_PLURALS)) if (plural && ipa) formIpa.set(plural, ipa)

/** One-syllable verbs carry no stress mark, but their longer forms do: ˈswɪmɪŋ. */
const withStress = (ipa) => (!ipa.includes('ˈ') && /[aeiouæɑɒɔəɜɝɪʊʌ].*ɪ[ŋzd]$/.test(ipa) ? `ˈ${ipa}` : ipa)

/** "The", "to" and the British "for" change before a vowel sound: ði ˈænsɚ, tu ə, fər ə. */
const linked = (sounds) =>
  sounds.map((s, i) => (/^ˈ?ˌ?[aeiouæɑɒɔəɜɝɪʊʌ]/.test(sounds[i + 1] ?? '') ? ({ ðə: 'ði', tə: 'tu', fə: 'fər' }[s] ?? s) : s))

const missing = new Set()
function wordIpa(word) {
  if (OVERRIDES[word]) return OVERRIDES[word]
  const own = ipaOf(word, 'US')
  if (own) return [own, ipaOf(word, 'UK') ?? own]
  if (formIpa.has(word)) return formIpa.get(word).map(withStress)
  const phones = cmu.get(word)
  if (!phones) { missing.add(word); return null }
  const us = cmuToUs(phones)
  return [us, usToUk(us, word)]
}

const lines = new Map()
for (const { blocks } of Object.values(EXPLANATIONS)) {
  for (const [shown] of blocks.flatMap((b) => b.rows)) {
    const text = shown.replaceAll('**', '')
    const plain = text.toLowerCase().replace(/[.,!?"]/g, '')
    const words = OVERRIDES[plain] ? [OVERRIDES[plain]] : plain.split(/[ -]/).map(wordIpa)
    if (words.some((w) => !w)) continue
    const [us, uk] = [0, 1].map((i) => linked(words.map((w) => w[i])).join(' '))
    lines.set(text, `  ${JSON.stringify(text)}: ['${us}', '${uk}'],`)
  }
}
if (missing.size) console.log('No IPA for (add to OVERRIDES):', [...missing].join(', '))

writeFileSync(new URL('../src/content/en/explanations/ipa.ts', import.meta.url), `// Generated by scripts/build-explanation-ipa.mjs. Do not edit by hand: run the script again.
// IPA [US, UK] of the examples of the English "💬 Explicação".

export const EXAMPLE_IPA: Record<string, [us: string, uk: string]> = {
${[...lines.values()].join('\n')}
}
`)
