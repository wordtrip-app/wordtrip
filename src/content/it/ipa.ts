import { IPA_EXCEPTIONS } from './ipaExceptions.ts'
import { stressTwin } from './verbs.ts'

// Italian spelling tells every consonant and nearly every vowel, so the IPA of words and forms comes
// from rules. What it hides is in a table (ipaExceptions.ts, generated from the English Wiktionary):
// the stress of words such as tavolo and telefono, the open e and o, and the voiced z and s.

type Rule = [spelling: RegExp, ipa: string]

const VOWEL = 'aeiouàèéìíòóùú'
const RULES: Rule[] = [
  // The i of ci, gi, sci and gli says nothing before another vowel, unless it carries the stress (ì here).
  [/sci(?=[aoue])/y, 'ʃ'], [/sc(?=[eièéìí])/y, 'ʃ'], [/sch/y, 'sk'],
  [/cci(?=[aoueòàù])/y, 'ttʃ'], [/cc(?=[eièéìí])/y, 'ttʃ'], [/cch/y, 'kk'], [/ci(?=[aoueòàù])/y, 'tʃ'], [/c(?=[eièéìí])/y, 'tʃ'], [/ch/y, 'k'], [/cqu/y, 'kkw'], [/c/y, 'k'],
  [/ggi(?=[aoueòàù])/y, 'ddʒ'], [/gg(?=[eièéìí])/y, 'ddʒ'], [/ggh/y, 'ɡɡ'], [/gi(?=[aoueòàù])/y, 'dʒ'], [/gli(?=[aeou])/y, 'ʎ'], [/gl(?=i)/y, 'ʎ'], [/gn/y, 'ɲ'],
  [/g(?=[eièéìí])/y, 'dʒ'], [/gh/y, 'ɡ'], [/g/y, 'ɡ'],
  [/qu/y, 'kw'], [/q/y, 'k'], [/h/y, ''], [/j/y, 'j'], [/x/y, 'ks'], [/y/y, 'i'], [/w/y, 'w'],
  [new RegExp(`(?<=[${VOWEL}])s(?=[${VOWEL}])`, 'y'), 'z'], [/s(?=[bdglmnrv])/y, 'z'],
  // Between vowels the z is always double: stazione /statˈtsjone/.
  [/zz/y, 'tts'], [new RegExp(`(?<=[${VOWEL}])z(?=[${VOWEL}])`, 'y'), 'tts'], [/z/y, 'ts'],
  [new RegExp(`i(?=[${VOWEL}])`, 'y'), 'j'], [new RegExp(`u(?=[${VOWEL}])`, 'y'), 'w'],
  [/[ìí]/y, 'i'], [/[ùú]/y, 'u'], [/à/y, 'a'], [/è/y, 'ɛ'], [/é/y, 'e'], [/ò/y, 'ɔ'], [/ó/y, 'o'], [/[a-z]/y, ''],
]
/** Consonants that are always long between vowels: figlio /ˈfiʎʎo/, bagno /ˈbaɲɲo/, pesce /ˈpeʃʃe/. */
const ALWAYS_LONG = /(?<=[aeiouɛɔ])([ʎɲʃ])(?=[aeiouɛɔjw])/g
/** Endings whose stressed vowel is open: bello, pazienza, presidente. */
const OPEN = /(?:ell[oaie]|enz[ae]|(?<!m)ent[ei]|endo|rei|ebbe|ier[aeio]|uol[oaie])$/

/** Where each syllable of a transcription starts. */
function syllables(ipa: string): number[] {
  const starts = [0]
  const nuclei = [...ipa.matchAll(/[aeiouɛɔ]/g)].map((m) => m.index)
  for (let n = 1; n < nuclei.length; n++) {
    const between = ipa.slice(nuclei[n - 1] + 1, nuclei[n])
    // The onset: one consonant, with the s, the glide or the r and l that go with it.
    const onset = between.match(/(?:(?:tʃ|dʒ|ts|dz|[ptkbdɡfv][rl]|s[ptkfmnlrv]?(?:r|l)?|z[bdɡmnlrv]?(?:r|l)?|sk[rl]?|[^jw])?[jw]?)$/)![0]
    // A long consonant is split in two: ˈɡat|to.
    const long = onset.length < between.length || !/^(.)\1/.test(between) ? onset : onset.slice(1)
    starts.push(nuclei[n] - long.length)
  }
  return starts
}

/** One word by the rules alone; the generator of the exceptions compares this with the Wiktionary. */
export function ruleIpa(word: string): string {
  const w = word.toLowerCase().normalize('NFC').replace(/['’]$/, '')
  let out = ''
  for (let i = 0; i < w.length;) {
    const hit = RULES.find(([re]) => { re.lastIndex = i; return re.test(w) })
    if (!hit) { i++; continue }
    out += hit[1] || (w[i] === 'h' ? '' : w[i])
    i = hit[0].lastIndex > i ? hit[0].lastIndex : i + 1
  }
  out = out.replace(ALWAYS_LONG, '$1$1')
  // mio, due, zia: with no other vowel, the i and the u are syllables of their own.
  if (/^[^aeiouɛɔ]*[jw][aeo]$/.test(out) && !/qu|[àèéìòù]$/.test(w)) out = out.replace('j', 'i').replace('w', 'u')
  const starts = syllables(out)
  if (starts.length === 1) return out
  const last = /[àèéìòù]$/.test(w)
  // Two vowels at the end are two syllables, with the stress on the first: vorrei, abbai, mio.
  const at = last || /[aeouɛɔ]i$/.test(out) ? starts.length - 1 - (last ? 0 : 1) : starts.length - 2
  let said = `${out.slice(0, starts[at])}ˈ${out.slice(starts[at])}`
  if (OPEN.test(w)) said = said.replace(/(ˈ[^aeiouɛɔ]*)([eo])/, (_, start, v) => start + (v === 'e' ? 'ɛ' : 'ɔ'))
  // The uo and ie of uomo and ieri are open too.
  return said.replace(/(ˈ[^aeiouɛɔ]*)(je|wo)/, (_, start, pair) => start + (pair === 'je' ? 'jɛ' : 'wɔ'))
}

/** A form stressed like another one of the same verb, whose sound is known: abitano, from abita /ˈabita/. */
export function likeTwin(word: string, twin: string): string {
  const at = twin.indexOf('ˈ')
  // Everything up to the stressed vowel is said the same way.
  const stressed = twin.slice(at + 1).search(/[aeiouɛɔ]/) + at + 1
  return twin.slice(0, stressed + 1) + ruleIpa(word).replace('ˈ', '').slice(stressed).replaceAll('ɛ', 'e').replaceAll('ɔ', 'o')
}

function wordIpa(word: string): string {
  const w = word.toLowerCase()
  if (Object.hasOwn(IPA_EXCEPTIONS, w)) return IPA_EXCEPTIONS[w]
  const twin = stressTwin(w)
  return twin ? likeTwin(w, wordIpa(twin)) : ruleIpa(w)
}

/** Short words that join the next one: l'amico is said as one word. */
const APOSTROPHE = /^([a-zà-ù]+['’])(.+)$/i

function tokenIpa(token: string): string {
  if (Object.hasOwn(IPA_EXCEPTIONS, token.toLowerCase())) return IPA_EXCEPTIONS[token.toLowerCase()]
  const joined = token.match(APOSTROPHE)
  if (!joined) return token.split('-').filter(Boolean).map(wordIpa).join('')
  // The last consonant opens the first syllable of the next word: l'acqua /ˈlakkwa/, un'amica /unaˈmika/.
  const short = joined[1].replace(/['’]$/, '').toLowerCase()
  const start = { c: 'tʃ', quell: 'kwell', quest: 'kwest', cos: 'kɔz', com: 'kom', dov: 'dov' }[short] ?? short
  const next = tokenIpa(joined[2])
  const [, head, close] = start.match(/^(.*?)(tʃ|.)$/)!
  // dov'è /doˈvɛ/: è alone carries the stress of the whole.
  return head + (next.startsWith('ˈ') || (next === 'ɛ' && head.length > 1) ? `ˈ${close}${next.replace('ˈ', '')}` : close + next)
}

/** The IPA of a word or phrase, without slashes: "l'amico" → laˈmiko. */
export const italianIpa = (text: string): string =>
  text.replace(/[?!.,;:"()«»…—]/g, ' ').split(/\s+/).filter(Boolean).map(tokenIpa).join(' ')
