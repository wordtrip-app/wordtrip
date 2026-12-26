// Builds src/content/fr/ipaExceptions.ts: the words of the French course whose IPA doesn't follow the
// spelling rules of src/content/fr/ipa.ts.
//
// Usage (needs Node 22+), after adding French cities, packs or verbs:
//   Download Lexique 3.83 (http://www.lexique.org, CC BY-SA 4.0) and unpack Lexique383.tsv.
//   node --experimental-strip-types --no-warnings scripts/build-french-ipa.mjs /tmp/Lexique383.tsv
//
// Every word of the cards, in all its forms, is compared with Lexique. Words it doesn't have keep the
// rules' transcription and are listed at the end, to check by hand (OVERRIDES).

import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { adjectiveForms, frenchPlural, participleForms } from '../src/content/fr/forms.ts'
import { ruleIpa } from '../src/content/fr/ipa.ts'
import { packs } from '../src/content/fr/packs/index.ts'
import { wildcards } from '../src/content/fr/wildcards/index.ts'
import { FRENCH_CHALLENGES } from '../src/directions/fr/trail.ts'
import { FRENCH_RULE_SENTENCES } from '../src/grammar/fr/rules.ts'
import { FRENCH_PAIRS, FRENCH_SOUNDS } from '../src/ipa/fr/sounds.ts'
import { FRENCH_COLORS } from '../src/numbers/fr/exercises.ts'
import { FRENCH_LESSONS } from '../src/school/fr/lessons.ts'
import { conjugate, hasSilentEnt, knownVerbs, PERSONAL_TENSES } from '../src/content/fr/verbs.ts'

if (!process.argv[2]) throw new Error('Pass the path to the Lexique file')

/** Lexique's one-letter code for each sound. */
const SOUND = {
  a: 'a', i: 'i', y: 'y', u: 'u', o: 'o', O: 'ɔ', e: 'e', E: 'ɛ', '°': 'ə', 2: 'ø', 9: 'œ', 5: 'ɛ̃', 1: 'œ̃', '@': 'ɑ̃', '§': 'ɔ̃', 3: 'ə', j: 'j', 8: 'ɥ', w: 'w',
  p: 'p', b: 'b', t: 't', d: 'd', k: 'k', g: 'ɡ', f: 'f', v: 'v', s: 's', z: 'z', S: 'ʃ', Z: 'ʒ', m: 'm', n: 'n', N: 'ɲ', l: 'l', R: 'ʁ', x: 'x', G: 'ŋ',
}

/** Words that Lexique lists with another word's pronunciation, or in a way the cards don't use. */
const OVERRIDES = {
  jeun: 'ʒœ̃', ex: 'ɛks', ai: 'e', 'week-end': 'wikɛnd', 'peut-être': 'pøtɛtʁ', courrai: 'kuʁʁe', sus: 'sy', goiânia: 'ɡɔjanja', sens: 'sɑ̃s',
  je: 'ʒə', me: 'mə', te: 'tə', se: 'sə', le: 'lə', de: 'də', ne: 'nə', ce: 'sə', que: 'kə',
  est: 'ɛ', es: 'ɛ', les: 'le', des: 'de', mes: 'me', tes: 'te', ses: 'se', ces: 'se', et: 'e', plus: 'ply', tous: 'tu', entriez: 'ɑ̃tʁije', entrions: 'ɑ̃tʁijɔ̃', "aujourd'hui": 'oʒuʁdɥi',
  sept: 'sɛt', huit: 'ɥit', dix: 'dis', six: 'sis', août: 'ut', mars: 'maʁs', saoul: 'su', peur: 'pœʁ', pied: 'pje', pieds: 'pje',
  millimètre: 'milimɛtʁ', millimètres: 'milimɛtʁ', millilitre: 'mililitʁ', millilitres: 'mililitʁ',
}

const lexique = new Map()
const text = new TextDecoder(process.argv[2].endsWith('.txt') ? 'windows-1252' : 'utf-8').decode(readFileSync(process.argv[2]))
for (const line of text.split(/\r?\n/).slice(1)) {
  const [word, phon, , , , , , , films] = line.split('\t')
  if (!word || !phon) continue
  // A spreadsheet turned a few transcriptions into dates (marin is "mars-05"): the rules say those.
  if ([...phon].some((c) => !(c in SOUND))) continue
  const said = [...phon].map((c) => SOUND[c] ?? c).join('')
  // Some copies of Lexique write the decimals with a comma.
  const frequency = Number(films.replace(',', '.'))
  const known = lexique.get(word)
  if (!known || frequency > known.frequency) lexique.set(word, { said, frequency })
}

/** Lexique writes the e of petit and the eu of peu with the same sign: the spelling tells them apart. */
const spelled = (word, ipa) => (/eu|œu|oeu/.test(word) ? ipa : ipa.replace(/ø/g, 'ə'))

/**
 * What two dictionaries write differently for the same word, so it is not an exception: the e that
 * may fall (samedi), and how open the e and the o of a syllable are (aimer, donner).
 */
const loose = (ipa) => ipa.replace(/ə/g, '').replace(/ɛ(?!\u0303)/g, 'e').replace(/ɔ(?!\u0303)/g, 'o')

const words = new Set()
const add = (phrase) => { for (const w of phrase.toLowerCase().replace(/[?!.,;:()«»…]/g, ' ').split(/[\s-]+/)) if (w.length > 1 || /[aày]/.test(w)) words.add(w) }
for (const verb of knownVerbs()) {
  const c = conjugate(verb)
  for (const form of [verb, ...PERSONAL_TENSES.flatMap((t) => c[t]), ...c.imperatif, c.gerondif, ...participleForms(c.participe).map(([, f]) => f)]) add(form)
}
const dir = new URL('../src/content/fr/phases/', import.meta.url)
const groups = [...packs, ...wildcards]
for (const file of readdirSync(dir).filter((f) => f.endsWith('.ts')).sort()) groups.push(Object.values(await import(new URL(file, dir)))[0])
for (const group of groups) {
  for (const s of [...group.senses, ...(group.phrases ?? [])]) {
    for (const w of [s.lemma, ...s.synonyms, s.antonym ?? '', ...s.examples.map((e) => e.answer)]) add(OVERRIDES[w.toLowerCase()] ? '' : w.replace(/['’]/g, ' '))
    // The examples of the Explicação, unless they bring their own IPA.
    for (const [french, , ipa] of (s.explanation?.blocks ?? []).flatMap((b) => b.rows)) if (!ipa) add(french.replace(/[*'’]/g, (c) => (c === '*' ? '' : ' ')))
    if (s.pos === 'noun') add(frenchPlural(s.lemma))
    if (s.pos === 'adjective') for (const [, form] of adjectiveForms(s.lemma)) add(form)
  }
}
// The trails of the Autoescola show the IPA of their words too.
const trailWords = [
  ...FRENCH_LESSONS.flatMap((l) => l.items.map((c) => c.en)).filter((w) => w.length > 1),
  ...FRENCH_COLORS.flatMap(([fr, quebec]) => [fr, quebec]),
  ...Object.values(FRENCH_CHALLENGES).flatMap((c) => [...c.words.map((w) => w.en), ...Object.values(c.places)]),
  ...FRENCH_RULE_SENTENCES.pronunciation.flatMap((q) => q.options.map((o) => o.split(' /')[0])),
  ...FRENCH_SOUNDS.flatMap((x) => x.examples.map((e) => e.word)), ...FRENCH_PAIRS.flatMap((p) => [p.a, p.b]),
  'mars août millimètre millimètres millilitre millilitres centimètre centimètres kilomètre kilomètres tonne tonnes hectare hectares sept huit neuf dix six',
]
for (const w of trailWords) add(w.replace(/['’]/g, ' '))
for (const w of Object.keys(OVERRIDES)) words.add(w)

const table = []
const unknown = []
for (const word of [...words].sort((a, b) => a.localeCompare(b, 'fr'))) {
  const rule = ruleIpa(word, hasSilentEnt(word))
  const plain = word.replace(/œ/g, 'oe')
  const said = OVERRIDES[word] ?? (lexique.has(plain) ? spelled(word, lexique.get(plain).said) : undefined)
  if (said === undefined) unknown.push(`${word} /${rule}/`)
  else if (OVERRIDES[word] ? said !== rule : loose(said) !== loose(rule)) table.push(`  ${JSON.stringify(word)}: '${said}',${process.env.SHOW_RULE ? ` // ${rule}` : ''}`)
}

writeFileSync(new URL('../src/content/fr/ipaExceptions.ts', import.meta.url), `// Generated by scripts/build-french-ipa.mjs from Lexique 3.83 (CC BY-SA 4.0). Do not edit by hand: run the script again.
// The words of the course that break the spelling rules of ipa.ts.

export const IPA_EXCEPTIONS: Record<string, string> = {
${table.join('\n')}
}
`)
console.log(`${words.size} words, ${table.length} exceptions`)
if (unknown.length > 0) console.log(`Not in Lexique, check by hand: ${unknown.join(', ')}`)
