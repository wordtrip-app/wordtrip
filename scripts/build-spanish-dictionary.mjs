// Rebuilds scripts/data/spanish-dictionary.json.gz, the offline dictionary of the Spanish course,
// from the Spanish Wiktionary (CC BY-SA 4.0, extracted by kaikki.org). Run by hand, only to update
// the data: the result is committed, and build-dictionary.mjs unpacks it into public/data/es/.
//
//   node scripts/build-spanish-dictionary.mjs <raw-wiktextract-data.jsonl.gz> <words.txt>
//
// The first file comes from https://kaikki.org/eswiktionary/raw-wiktextract-data.jsonl.gz.
// words.txt has the Spanish words in use, one per line, most frequent first (the "large" Spanish
// list of the Python package `wordfreq`). A word enters if it, or one of its forms, is in that list.
//
// Same format as the English file (see build-dictionary.mjs), plus:
//   forms: { "<form>": "<lemma>" | ["<lemma>", ...] },   // "hablo" → "hablar"
//   pt: { "<lemma>": "<Portuguese translations>" }       // only the few words that have one
import { createReadStream, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { createGunzip, gzipSync } from 'node:zlib'

const [dataFile, wordsFile] = process.argv.slice(2)
if (!dataFile || !wordsFile) throw new Error('Usage: build-spanish-dictionary.mjs <data.jsonl.gz> <words.txt>')

const POS = { noun: 'n', verb: 'v', participle: 'v', adj: 'a', adv: 'r' }
const SKIPPED_POS = new Set(['name', 'character', 'symbol', 'syllable'])
const USAGE = {
  vulgar: '⚠️ vulgar', derogatory: '⚠️ despectivo', colloquial: 'coloquial', slang: 'jerga', Lunfardo: 'lunfardo',
  outdated: 'anticuado', obsolete: 'anticuado', rare: 'poco usado', literary: 'literario', figurative: 'figurado',
}
const COUNTRIES = {
  Argentina: 'Argentina', Chile: 'Chile', Mexico: 'México', Venezuela: 'Venezuela', Colombia: 'Colombia', Spain: 'España',
  Uruguay: 'Uruguay', Honduras: 'Honduras', Peru: 'Perú', Bolivia: 'Bolivia', Cuba: 'Cuba', 'El-Salvador': 'El Salvador',
  Nicaragua: 'Nicaragua', Ecuador: 'Ecuador', America: 'América', Guatemala: 'Guatemala', 'Costa-Rica': 'Costa Rica',
  Paraguay: 'Paraguay', 'Puerto-Rico': 'Puerto Rico', 'Dominican-Republic': 'República Dominicana', Panama: 'Panamá',
}
// Swear words among the translations: they come with no usage note, unlike the definitions.
const RUDE_PT = new Set(['foder', 'boceta', 'buceta', 'caralho', 'porra', 'cu', 'puta', 'piroca', 'pica', 'xoxota', 'cacete', 'merda', 'trepar'])
// Plurals that have no entry of their own.
const EXTRA_FORMS = { mis: 'mi', tus: 'tu', sus: 'su' }
const MAX_COUNTRIES = 3
const MAX_EXAMPLE = 160

/** "(⚠️ vulgar; México, Chile) ": how and where a sense is used, before its definition. */
function usageNote(tags) {
  const usage = [...new Set(tags.filter((t) => USAGE[t]).map((t) => USAGE[t]))]
  const places = tags.filter((t) => COUNTRIES[t]).map((t) => COUNTRIES[t])
  const shown = places.length > MAX_COUNTRIES ? `${places.slice(0, MAX_COUNTRIES).join(', ')} y otros` : places.join(', ')
  const note = [usage.join(', '), shown].filter(Boolean).join('; ')
  return note && `(${note}) `
}

const rank = new Map(readFileSync(wordsFile, 'utf8').split('\n').filter(Boolean).map((w, i) => [w, i]))
const senses = new Map() // lemma → [{ old, sense }]
const translations = new Map() // lemma → Set of Portuguese words
const lemmasOf = new Map() // form → Set of lemmas

for await (const line of createInterface({ input: createReadStream(dataFile).pipe(createGunzip()) })) {
  if (!line.includes('"lang_code": "es"')) continue
  const entry = JSON.parse(line)
  if (entry.lang_code !== 'es' || SKIPPED_POS.has(entry.pos)) continue
  const word = entry.word
  for (const s of entry.senses ?? []) {
    if (s.form_of) {
      if (rank.has(word)) for (const { word: lemma } of s.form_of) if (lemma !== word) lemmasOf.set(word, (lemmasOf.get(word) ?? new Set()).add(lemma))
      continue
    }
    const definition = s.glosses?.at(-1)?.trim()
    if (!definition) continue
    const tags = s.tags ?? []
    const example = (s.examples ?? []).map((e) => e.text ?? '').filter((t) => t && t.length <= MAX_EXAMPLE).sort((a, b) => a.length - b.length)[0] ?? ''
    const synonyms = (entry.synonyms ?? []).filter((x) => !x.sense_index || x.sense_index === s.sense_index).map((x) => x.word)
    const list = senses.get(word) ?? []
    list.push({
      old: tags.includes('outdated') || tags.includes('obsolete'),
      sense: [POS[entry.pos] ?? 'o', usageNote(tags) + definition, example, [...new Set(synonyms)].slice(0, 4)],
    })
    senses.set(word, list)
  }
  for (const t of entry.translations ?? [])
    if (t.lang_code === 'pt' && t.word && !RUDE_PT.has(t.word)) translations.set(word, (translations.get(word) ?? new Set()).add(t.word))
}

for (const [form, lemma] of Object.entries(EXTRA_FORMS)) lemmasOf.set(form, (lemmasOf.get(form) ?? new Set()).add(lemma))

// How common a lemma is: its best place in the list, by itself or by one of its forms.
const best = new Map()
const better = (lemma, place) => place !== undefined && best.set(lemma, Math.min(best.get(lemma) ?? Infinity, place))
for (const lemma of senses.keys()) better(lemma, rank.get(lemma))
for (const [form, lemmas] of lemmasOf) for (const lemma of lemmas) better(lemma, rank.get(form))

const synsets = []
const lemmas = {}
const pt = {}
for (const [lemma, list] of [...senses].sort(([a], [b]) => (a < b ? -1 : 1))) {
  if (!best.has(lemma)) continue
  // Old senses go last.
  lemmas[lemma] = [...list.filter((x) => !x.old), ...list.filter((x) => x.old)].map(({ sense }) => synsets.push(sense) - 1)
  if (translations.has(lemma)) pt[lemma] = [...translations.get(lemma)].slice(0, 3).join(', ')
}

const forms = {}
for (const [form, set] of [...lemmasOf].sort(([a], [b]) => (a < b ? -1 : 1))) {
  const known = [...set].filter((l) => Object.hasOwn(lemmas, l)).sort((a, b) => best.get(a) - best.get(b))
  if (known.length) forms[form] = known.length === 1 ? known[0] : known
}

const out = gzipSync(JSON.stringify({ v: 1, source: 'Wikcionario en español, CC BY-SA 4.0, via kaikki.org', synsets, lemmas, forms, pt }), { level: 9 })
mkdirSync(new URL('data/', import.meta.url), { recursive: true })
writeFileSync(new URL('data/spanish-dictionary.json.gz', import.meta.url), out)
console.log(`dictionary: ${Object.keys(lemmas).length} lemmas, ${synsets.length} senses, ${Object.keys(forms).length} forms, ${(out.length / 1e6).toFixed(1)} MB`)
