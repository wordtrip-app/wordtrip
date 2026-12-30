// Builds src/content/en/wordIpa.ts: IPA (US and UK) for verb forms and for synonyms/antonyms.
//
// Usage (needs Node 22+):
//   curl -o /tmp/cmudict.dict https://raw.githubusercontent.com/cmusphinx/cmudict/master/cmudict.dict
//   node --experimental-strip-types --no-warnings scripts/build-word-ipa.mjs /tmp/cmudict.dict
//
// Regular forms (-s, -ed, -ing) are derived from the lemma's own IPA in the content, so they match the
// card. Irregular forms and other words come from the CMU Pronouncing Dictionary (US English), and the
// British transcription is derived from it with simple rules (non-rhotic, /əʊ/, /ɒ/ for "o" words).

import { writeFileSync } from 'node:fs'
import { loadCourse } from '../src/content/course.ts'
import { VERB_FORMS } from '../src/content/en/verbForms.ts'
import { cmuToUs, readCmu, usToUk } from './cmu.mjs'

await loadCourse()
const { allSenses } = await import('../src/content/index.ts')
const { BRITISH_CARDS } = await import('../src/content/en/uk/senses.ts')
const { britishPacks } = await import('../src/content/en/uk/packs/index.ts')
const { STOPS } = await import('../src/content/en/uk/cities/index.ts')

/** Every card of the course, with the ones only the 🎡 British trip has. */
const senses = [...allSenses(), ...[BRITISH_CARDS, ...STOPS.map((stop) => stop.words ?? {})].flatMap((cards) => Object.values(cards)), ...britishPacks.flatMap((pack) => pack.senses)]

const cmuPath = process.argv[2]
if (!cmuPath) throw new Error('Pass the path to cmudict.dict')

const cmu = readCmu(cmuPath)

/** Words the CMU dictionary lacks or gets wrong for our use. */
const OVERRIDES = {
  dove: ['doʊv', 'dəʊv'], was: ['wʌz', 'wɒz'], sunblock: ['ˈsʌnblɑːk', 'ˈsʌnblɒk'], caiman: ['ˈkeɪmən', 'ˈkeɪmən'],
  'pull-off': ['ˈpʊlɔːf', 'ˈpʊlɒf'], windbreaker: ['ˈwɪndbreɪkɚ', 'ˈwɪndbreɪkə'], chairlift: ['ˈtʃerlɪft', 'ˈtʃeəlɪft'], upsold: ['ˈʌpsoʊld', 'ˈʌpsəʊld'],
  resat: ['ˌriˈsæt', 'ˌriːˈsæt'], retake: ['ˌriˈteɪk', 'ˌriːˈteɪk'], shrove: ['ʃroʊv', 'ʃrəʊv'], 'to-go': ['tə ˈɡoʊ', 'tə ˈɡəʊ'], dormitory: ['ˈdɔːrmətɔːri', 'ˈdɔːmətri'],
}

function fromCmu(word) {
  if (OVERRIDES[word.toLowerCase()]) return OVERRIDES[word.toLowerCase()]
  const phones = cmu.get(word.toLowerCase())
  if (!phones) return null
  const us = cmuToUs(phones)
  return [us, usToUk(us, word.toLowerCase())]
}

const strip = (ipa) => ipa.replace(/[ˈˌː]/g, '')
const SIBILANT = /(s|z|ʃ|ʒ|tʃ|dʒ)$/
const VOICELESS = /(p|t|k|f|θ)$/

/** Applies an ending to the first word of a (possibly phrasal) transcription. */
function withEnding(ipa, ending) {
  const [first, ...rest] = ipa.split(' ')
  return [ending(first), ...rest].join(' ')
}
const third = (t) => t + (SIBILANT.test(strip(t)) ? 'ɪz' : VOICELESS.test(strip(t)) ? 's' : 'z')
const past = (t) => t + (/[td]$/.test(strip(t)) ? 'ɪd' : /(p|k|f|θ|s|ʃ|tʃ)$/.test(strip(t)) ? 't' : 'd')
const ing = (spelling) => (t) => t + (/(ə|ɑː|ɔː|ɜː|ɪə|eə|ʊə)$/.test(t) && /re?$/.test(spelling.split(' ')[0]) ? 'rɪŋ' : 'ɪŋ')

// The lemma's own IPA, from the first sense of each lemma.
const lemmaIpa = new Map()
for (const s of senses) if (!lemmaIpa.has(s.lemma)) lemmaIpa.set(s.lemma, [s.ipaUS, s.ipaUK])
const contentWord = (w) => lemmaIpa.get(w) ?? null

const missing = new Set()
/** IPA of a phrase, word by word: content lemma first, then CMU. */
function phraseIpa(text) {
  const words = text.split(' ')
  const us = []
  const uk = []
  for (const w of words) {
    const found = contentWord(w) ?? fromCmu(w)
    if (!found) {
      missing.add(w)
      return null
    }
    us.push(found[0])
    uk.push(found[1])
  }
  return [us.join(' '), uk.join(' ')]
}

/** "gotten (US) / got (UK)" and "read /red/" → the plain variants, in order. */
const variants = (value) => value.replace(/\/[^/ ]+\//g, '').replace(/\((US|UK)\)/g, '').split(' / ').map((v) => v.trim()).filter(Boolean)

const REGULAR_SPELLING = { thirdPerson: /(s|es)$/, past: /(ed|d)$/, pastParticiple: /(ed|d)$/ }

const formIpa = {}
for (const [lemma, forms] of Object.entries(VERB_FORMS)) {
  const base = lemmaIpa.get(lemma)
  if (!base) continue
  const entry = {}
  for (const key of ['thirdPerson', 'past', 'pastParticiple', 'ing']) {
    // A transcription written in the form itself ("read /red/") wins.
    const written = forms[key].match(/\/([^/ ]+)\//)?.[1]
    if (written) {
      entry[key] = [written, written]
      continue
    }
    const parts = variants(forms[key]).map((form) => {
      const firstForm = form.split(' ')[0]
      const regular = key === 'ing'
        || (key === 'thirdPerson' && !['be', 'have', 'do', 'say'].includes(lemma.split(' ')[0]))
        || (!forms.irregular && REGULAR_SPELLING[key].test(firstForm))
      if (regular) {
        const end = key === 'ing' ? ing(lemma) : key === 'thirdPerson' ? third : past
        return [withEnding(base[0], end), withEnding(base[1], end)]
      }
      return phraseIpa(form)
    })
    if (parts.every(Boolean)) entry[key] = [parts.map((p) => p[0]).join(' / '), parts.map((p) => p[1]).join(' / ')]
  }
  formIpa[lemma] = entry
}

// Synonyms and antonyms that are not lemmas in the content.
const wordIpa = {}
for (const s of senses) {
  for (const w of [...s.synonyms, ...(s.antonym ? [s.antonym] : [])]) {
    if (lemmaIpa.has(w) || wordIpa[w]) continue
    const found = phraseIpa(w)
    if (found) wordIpa[w] = found
  }
}
wordIpa.will = ['wɪl', 'wɪl']

const q = (s) => `'${s.replace(/'/g, "\\'")}'`
const pair = ([us, uk]) => `[${q(us)}, ${q(uk)}]`
const lines = [
  '// Generated by scripts/build-word-ipa.mjs. Do not edit by hand: run the script again.',
  '// IPA [US, UK] for verb forms and for synonyms/antonyms that are not lemmas in the content.',
  '',
  "export type IpaPair = [string, string]",
  "export type FormKey = 'thirdPerson' | 'past' | 'pastParticiple' | 'ing'",
  '',
  'export const FORM_IPA: Record<string, Partial<Record<FormKey, IpaPair>>> = {',
  ...Object.entries(formIpa).map(([lemma, e]) => `  ${q(lemma)}: { ${Object.entries(e).map(([k, v]) => `${k}: ${pair(v)}`).join(', ')} },`),
  '}',
  '',
  'export const WORD_IPA: Record<string, IpaPair> = {',
  ...Object.entries(wordIpa).sort().map(([w, v]) => `  ${q(w)}: ${pair(v)},`),
  '}',
  '',
]
writeFileSync(new URL('../src/content/en/wordIpa.ts', import.meta.url), lines.join('\n'))
console.log(`forms: ${Object.keys(formIpa).length} verbs, words: ${Object.keys(wordIpa).length}, missing: ${[...missing].join(', ') || 'none'}`)
