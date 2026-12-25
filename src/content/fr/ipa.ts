import { elides } from './elision.ts'
import { IPA_EXCEPTIONS } from './ipaExceptions.ts'
import { hasSilentEnt } from './verbs.ts'

// French spelling tells most of the pronunciation, so the IPA of words and forms comes from rules,
// plus a table of the words that break them (ipaExceptions.ts, generated from the Lexique database).
// Broad transcription in two accents. Quebec differs in what a learner hears first: t and d before
// i and u (petit /pətsi/) and the short i, u, ou of a closed last syllable (vite /vɪt/).

export type FrenchAccent = 'france' | 'quebec'

type Rule = [spelling: RegExp, ipa: string]

const V = 'aeiouyàâäéèêëîïôöùûüœæ'
/** The letters after an e that close its syllable (two consonants, but not a pair such as tr or ch). */
const CLOSED = `(?=(?:([bcdfgjklmnpqrstvzç])\\1|(?!(?:[bcdfgptv][rl]|ch|ph|th|gn|qu|gu))[bcdfghjklmnpqrstvxz][bcdfghjklmnpqrstvzç]|x))`

// Tried in order at each position of the word; the first match wins.
const RULES: Rule[] = [
  // Vowels
  [/eaux?$|eau/y, 'o'], [/aux?$|au(?=r)/y, 'o'], [/au/y, 'o'],
  [/(?:ain|aim|ein|eim)(?![aeiouyàâéèêînmh])/y, 'ɛ̃'],
  [/aill?(?=e|$)/y, 'aj'], [/aill/y, 'aj'], [/eill?(?=e|$)/y, 'ɛj'], [/eill/y, 'ɛj'], [/(?:eu|œu|ue)ill?(?=e|$)/y, 'œj'], [/(?:eu|œu|ue)ill/y, 'œj'], [/œil/y, 'œj'],
  [/ouill?(?=e|$)/y, 'uj'], [/ouill/y, 'uj'],
  [/ay(?=[aeiouéè])/y, 'ɛj'], [/oy(?=[aeiouéè])/y, 'waj'], [/uy(?=[aeiouéè])/y, 'ɥij'],
  [/ai(?=s?$)/y, 'ɛ'], [/a[iî]|ei/y, 'ɛ'],
  [/oin/y, 'wɛ̃'], [/o[iîy]/y, 'wa'], [/o[uùû](?=[aeéèi])(?!e(?:s|nt)?$)/y, 'w'], [/o[uùû]/y, 'u'],
  [/œu(?=[xs]?$)/y, 'ø'], [/œu/y, 'œ'], [/œ/y, 'œ'],
  [/eu(?=[xst]?$|se|sant|tr|ch)/y, 'ø'], [/eû/y, 'ø'], [/eu/y, 'œ'],
  [/ien(?![aeiouynmé])/y, 'jɛ̃'], [/éen(?![aeiouynmé])/y, 'eɛ̃'], [/yen(?![aeiouynmé])/y, 'jɛ̃'],
  [/en(?=nui)/y, 'ɑ̃'], [/emm(?=en|èn)/y, 'ɑ̃m'], [/emm(?=ent)/y, 'am'],
  [/(?:an|am|en|em)(?![aeiouyàâéèêînmh])/y, 'ɑ̃'],
  [/(?:in|im|yn|ym)(?![aeiouyàâéèêînmh])/y, 'ɛ̃'],
  [/(?:on|om)(?![aeiouyàâéèêînmh])/y, 'ɔ̃'],
  [/(?:un|um)(?![aeiouyàâéèêînmh])/y, 'œ̃'],
  [/[àâa]/y, 'a'], [/ë/y, 'ɛ'], [/[èê]/y, 'ɛ'], [/é/y, 'e'],
  [/er(?=s?$)/y, 'e'], [/ez$/y, 'e'], [/et(?=s?$)/y, 'ɛ'], [/es?$/y, ''], [/e(?=[aouâ])/y, ''],
  [new RegExp(`e${CLOSED}`, 'y'), 'ɛ'], [/e(?=[bcdfglmnprtvxz]$)/y, 'ɛ'], [/e/y, 'ə'],
  [/i(?=ll)/y, 'i'], [/[iîy](?=[aouéèêâôe])(?!es?$|ent$)/y, 'j'], [/[iîïy]/y, 'i'],
  [/ô/y, 'o'], [/o(?=[ts]?$|s[eaiéè])/y, 'o'], [/o/y, 'ɔ'],
  [/[uû](?=[iîeéèaâo])(?!es?$|ent$)/y, 'ɥ'], [/[uùûü]/y, 'y'], [/ö/y, 'ø'], [/ä/y, 'a'],
  // Consonants
  [/ch(?=[rlt])/y, 'k'], [/ch/y, 'ʃ'], [/cc(?=[eiéèêy])/y, 'ks'], [/cc/y, 'k'], [/cqu?/y, 'k'], [/ck/y, 'k'], [/c(?=[eiéèêëîïyœ])/y, 's'], [/ct$/y, 'kt'], [/(?<=n)c(?=s?$)/y, ''], [/c/y, 'k'], [/ç/y, 's'],
  [/ph/y, 'f'], [/ps$|bs$/y, ''], [/pt(?=s?$)/y, ''], [/pp/y, 'p'], [/p(?=s?$)/y, ''], [/p/y, 'p'],
  [/gn/y, 'ɲ'], [/gg(?=[eiéè])/y, 'ɡʒ'], [/gu(?=[eiéèêîy])/y, 'ɡ'], [/ge(?=[aouâôî])/y, 'ʒ'], [/g(?=[eiéèêëîïy])/y, 'ʒ'], [/gt?(?=s?$)/y, ''], [/gg?/y, 'ɡ'],
  [/qu/y, 'k'], [/q/y, 'k'], [/j/y, 'ʒ'], [/h/y, ''],
  [/sch/y, 'ʃ'], [/sc(?=[eiéèêyî])/y, 's'], [/ss/y, 's'], [new RegExp(`(?<=[${V}])s(?=[${V}h])`, 'y'), 'z'], [/s$/y, ''], [/s/y, 's'],
  [/th/y, 't'], [/tt/y, 't'], [/(?<!s)t(?=ion|iel|ieux|ieuse|ient[^eèio]|iaire)/y, 's'], [/t(?=s?$)/y, ''], [/t/y, 't'],
  [/x$/y, ''], [/(?<=^e|^he)xh?(?=[aeiouéèêy])/y, 'ɡz'], [/x/y, 'ks'], [/z$/y, ''], [/zz?/y, 'z'],
  [/bb?/y, 'b'], [/d(?=s?$)/y, ''], [/dd?/y, 'd'], [/ff?/y, 'f'], [/kk?/y, 'k'], [/(?<=i)ll/y, 'j'], [/ll?/y, 'l'], [/mm?/y, 'm'], [/nn?/y, 'n'], [/rr?/y, 'ʁ'], [/v/y, 'v'], [/w/y, 'w'],
]

/** Vowels before i, u, ou + vowel glide only when no consonant pair comes first (oublier /ublije/). */
const PAIR_GLIDE = /([pbtdkɡfv][ʁl])j/g
const VOWELS = 'aeiouyøœəɛɔɑ'

/** One word by the rules alone; the generator of the exceptions compares this with Lexique. */
export function ruleIpa(word: string, silentEnt = false): string {
  const w = word.toLowerCase().normalize('NFC').replace(/oe(?=[ui])/, 'œ')
  // ils parlent, ils parlaient: the last letters say nothing.
  const text = silentEnt ? w.replace(/ent$/, 'e') : w
  let out = ''
  for (let i = 0; i < text.length;) {
    // -ille is /ij/ (famille); the e of a silent ending is already gone.
    const hit = RULES.find(([re]) => { re.lastIndex = i; return re.test(text) })
    if (!hit) { i++; continue }
    out += hit[1]
    i = hit[0].lastIndex > i ? hit[0].lastIndex : i + 1
  }
  return out
    .replace(/ij(?=$)/, 'ij').replace(/i(?=j)j+/g, 'ij')
    .replace(PAIR_GLIDE, '$1ij')
    // The e in the middle of a word falls after a single consonant: samedi /samdi/, maintenant /mɛ̃tnɑ̃/;
    // it stays between two r (adorera) and before r + glide (donneriez).
    .replace(new RegExp(`(?<=[${VOWELS}\u0303][bcdfɡjklmnpʁstvzʃʒɲ])ə(?=[bdfɡklmnpʁstvzʃʒɲ][${VOWELS}w])(?<!ʁə(?=ʁ))`, 'g'), '')
    // o is open before a pronounced final consonant and closed at the end.
    .replace(/ɔ$/, 'o')
}

function wordIpa(word: string): string {
  const w = word.toLowerCase()
  if (Object.hasOwn(IPA_EXCEPTIONS, w)) return IPA_EXCEPTIONS[w]
  return ruleIpa(w, hasSilentEnt(w))
}

/** What changes in Quebec, on top of the pronunciation of France. */
export const quebec = (ipa: string) => ipa
  .replace(/t(?=[iyjɥ])/g, 'ts').replace(/d(?=[iyjɥ])/g, 'dz')
  .replace(/([iyu])(?=[pbtdkɡfslmnɲʃ]+$)/, (v) => ({ i: 'ɪ', y: 'ʏ', u: 'ʊ' })[v]!)

/** Short words that join the next one: l'école is said as one word. */
const APOSTROPHE = /^((?:[cdjlmnst]|(?:jus|lors|puis|quel)?qu)['’])(.+)$/i

/** The last consonant of a verb wakes up before its pronoun: fait-il /fɛtil/, vas-y /vazi/. */
function joinInverted(verb: string, pronoun?: string): string {
  if (!pronoun) return ''
  if (/^(?:ils?|elles?|on)$/.test(pronoun) && /[td]$/.test(verb) && verb !== 't') return 't'
  return /^(?:y|en)$/.test(pronoun) && /[sz]$/.test(verb) ? 'z' : ''
}

function tokenIpa(token: string, accent: FrenchAccent): string {
  const joined = token.match(APOSTROPHE)
  if (joined && !Object.hasOwn(IPA_EXCEPTIONS, token.toLowerCase())) {
    const start = joined[1].toLowerCase().replace(/['’]$/, '')
    return ({ qu: 'k', c: 's', j: 'ʒ', jusqu: 'ʒysk', lorsqu: 'lɔʁsk', puisqu: 'pɥisk', quelqu: 'kɛlk' }[start] ?? start) + tokenIpa(joined[2], accent)
  }
  const parts = Object.hasOwn(IPA_EXCEPTIONS, token.toLowerCase()) ? [token] : token.split('-')
  return parts.filter(Boolean).map((p, i, all) => {
    // est-ce /ɛs/, a-t-il /atil/.
    const said = i > 0 && p === 'ce' ? 's' : p === 't' ? 't' : wordIpa(p)
    return (accent === 'quebec' ? quebec(said) : said) + joinInverted(p, all[i + 1])
  }).join('')
}

/** Consonants that are said only before a vowel (liaison) in the words that always join the next one. */
const LIAISON: Record<string, string> = { les: 'z', des: 'z', ces: 'z', mes: 'z', tes: 'z', ses: 'z', nos: 'z', vos: 'z', nous: 'z', vous: 'z', ils: 'z', elles: 'z', un: 'n', on: 'n', mon: 'n', ton: 'n', son: 'n',
  en: 'n', aucun: 'n', rien: 'n', aux: 'z', deux: 'z', trois: 'z', très: 'z', dans: 'z', chez: 'z', sans: 'z', sous: 'z', leurs: 'z', quels: 'z', quelles: 'z', quelques: 'z', plusieurs: 'z',
  autres: 'z', petits: 'z', petites: 'z', grands: 'z', grandes: 'z', vieux: 'z', beaux: 'z', belles: 'z', petit: 't', grand: 't', tout: 't', quand: 't', "c'est": 't' }
/** No liaison before these: "un et deux". */
const NO_LIAISON = /^(?:et|ou|à)$/

/** The IPA of a word or phrase, without slashes: "les enfants" → lez‿ɑ̃fɑ̃. `verb`: the text is a verb form. */
export function frenchIpa(text: string, accent: FrenchAccent, verb = false): string {
  const words = text.replace(/[?!.,;:"()«»…—]/g, ' ').replace(/’/g, "'").split(/\s+/).filter(Boolean)
  return words.map((w, i) => {
    // "d'un enfant" joins like "un enfant".
    const link = LIAISON[w.toLowerCase()] ?? LIAISON[w.toLowerCase().replace(/^(?:d|qu)'/, '')]
    const next = words[i + 1]
    // "Je sens" (sentir) loses the s that "le sens" says.
    const said = w.toLowerCase() === 'sens' && (verb || /^(?:je|tu|me|te)$/i.test(words[i - 1] ?? '')) ? 'sɑ̃' : tokenIpa(w, accent)
    return said + (next === undefined ? '' : link && elides(next) && !NO_LIAISON.test(next.toLowerCase()) ? `${link}‿` : ' ')
  }).join('')
}
