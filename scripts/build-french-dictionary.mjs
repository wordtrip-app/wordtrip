// Rebuilds scripts/data/french-dictionary.json.gz, the offline dictionary of the French course, from
// the French Wiktionary (CC BY-SA 4.0, extracted by kaikki.org). Run by hand, only to update the
// data: the result is committed, and build-dictionary.mjs unpacks it into public/data/fr/.
//
//   node scripts/build-french-dictionary.mjs <kaikki.org-dictionary-Français.jsonl.gz> <words.txt>
//
// The first file comes from https://kaikki.org/frwiktionary/Français/. words.txt has the French
// words in use, one per line, most frequent first (the "large" French list of the Python package
// `wordfreq`). A word enters if it, or one of its forms, is in that list.
//
// Same format as the Spanish file (see build-spanish-dictionary.mjs), plus:
//   feminine: ["<noun>", ...]   // the nouns that are only feminine; the others are masculine or both
import { createReadStream, readFileSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { createGunzip, gzipSync } from 'node:zlib'

const [dataFile, wordsFile] = process.argv.slice(2)
if (!dataFile || !wordsFile) throw new Error('Usage: build-french-dictionary.mjs <data.jsonl.gz> <words.txt>')

const POS = { noun: 'n', verb: 'v', adj: 'a', adv: 'r' }
const SKIPPED_POS = new Set(['name', 'character', 'symbol', 'prefix', 'suffix', 'interfix', 'typographic variant', 'onomatopoeia'])
const USAGE = {
  vulgar: '⚠️ vulgaire', offensive: '⚠️ injurieux', pejorative: '⚠️ péjoratif', slang: 'argot', familiar: 'familier', colloquial: 'familier',
  dated: 'vieilli', obsolete: 'vieux', archaic: 'vieux', rare: 'rare', literary: 'littéraire', figuratively: 'figuré',
}
const OLD = ['dated', 'obsolete', 'archaic', 'Ancient']
const PLACES = ['Québec', 'Canada', 'Belgique', 'Suisse', 'Acadie', 'Louisiane', 'Afrique', 'Sénégal', "Côte d’Ivoire", 'Maroc', 'Algérie', 'Tunisie', 'Haïti', 'Antilles', 'La Réunion', 'Luxembourg']
// Swear words among the translations: they come with no usage note, unlike the definitions.
const RUDE_PT = new Set(['foder', 'boceta', 'buceta', 'caralho', 'porra', 'cu', 'puta', 'piroca', 'pica', 'xoxota', 'cacete', 'merda', 'trepar', 'cona', 'paneleiro', 'bicha', 'viado'])
const MAX_EXAMPLE = 110
/** Words of the list that count: after them come mostly names, typos and words of other languages. */
const WORDS_IN_USE = 120_000
/** Senses kept for one word: "faire" alone has more than a hundred. */
const MAX_SENSES = 6
/** The words are typed and searched with a straight apostrophe. */
const straight = (text) => text.replace(/’/g, "'")

/** "(⚠️ vulgaire; Québec) ": how and where a sense is used, before its definition. */
function usageNote(tags, raw) {
  const usage = [...new Set(tags.filter((t) => USAGE[t]).map((t) => USAGE[t]))].join(', ')
  const note = [usage, raw.filter((t) => PLACES.includes(t)).join(', ')].filter(Boolean).join('; ')
  return note && `(${note}) `
}

const rank = new Map(readFileSync(wordsFile, 'utf8').split('\n').filter(Boolean).slice(0, WORDS_IN_USE).map((w, i) => [straight(w), i]))
const senses = new Map() // lemma → [{ old, sense }]
const translations = new Map() // lemma → Set of Portuguese words
const lemmasOf = new Map() // form → Set of lemmas
const genders = new Map() // noun → Set of m, f

for await (const line of createInterface({ input: createReadStream(dataFile).pipe(createGunzip()) })) {
  const entry = JSON.parse(line)
  if (entry.lang_code !== 'fr' || SKIPPED_POS.has(entry.pos)) continue
  const word = straight(entry.word)
  // "Paris", "FR": names and initials are not words to study.
  if (word[0] !== word[0].toLowerCase()) continue
  const entryTags = entry.tags ?? []
  let isForm = false
  for (const s of entry.senses ?? []) {
    if (s.form_of) {
      isForm = true
      if (rank.has(word)) for (const { word: base } of s.form_of) if (straight(base) !== word) lemmasOf.set(word, (lemmasOf.get(word) ?? new Set()).add(straight(base)))
      continue
    }
    const definition = s.glosses?.at(-1)?.trim()
    if (!definition) continue
    const tags = s.tags ?? []
    const example = (s.examples ?? []).map((e) => straight(e.text ?? '').replace(/\s+/g, ' ').trim()).filter((t) => t && t.length <= MAX_EXAMPLE).sort((a, b) => a.length - b.length)[0] ?? ''
    // The synonyms name the sense they belong to in free text, so they go with the first one.
    const rude = tags.some((t) => ['vulgar', 'offensive', 'pejorative'].includes(t))
    const synonyms = !rude && (senses.get(word) ?? []).length === 0 ? (entry.synonyms ?? []).filter((x) => !(x.tags ?? []).some((t) => /vulgar|slang|obsolete/.test(t))).map((x) => straight(x.word)) : []
    const list = senses.get(word) ?? []
    list.push({
      old: [...tags, ...entryTags].some((t) => OLD.includes(t)),
      sense: [POS[entry.pos] ?? 'o', usageNote(tags, s.raw_tags ?? []) + straight(definition).replace(/ /g, ' '), example, [...new Set(synonyms)].slice(0, 4)],
    })
    senses.set(word, list)
  }
  if (isForm) continue
  if (entry.pos === 'noun') for (const [tag, g] of [['masculine', 'm'], ['feminine', 'f']]) if (entryTags.includes(tag)) genders.set(word, (genders.get(word) ?? new Set()).add(g))
  for (const t of entry.translations ?? [])
    if (t.lang_code === 'pt' && t.word && t.word.length <= 40 && !RUDE_PT.has(t.word)) translations.set(word, (translations.get(word) ?? new Set()).add(t.word))
}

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
  lemmas[lemma] = [...list.filter((x) => !x.old), ...list.filter((x) => x.old)].slice(0, MAX_SENSES).map(({ sense }) => synsets.push(sense) - 1)
  if (translations.has(lemma)) pt[lemma] = [...translations.get(lemma)].slice(0, 3).join(', ')
}

const forms = {}
for (const [form, set] of [...lemmasOf].sort(([a], [b]) => (a < b ? -1 : 1))) {
  const known = [...set].filter((l) => Object.hasOwn(lemmas, l)).sort((a, b) => best.get(a) - best.get(b))
  if (known.length) forms[form] = known.length === 1 ? known[0] : known
}
const feminine = [...genders].filter(([noun, set]) => Object.hasOwn(lemmas, noun) && set.size === 1 && set.has('f')).map(([noun]) => noun).sort()

const out = gzipSync(JSON.stringify({ v: 1, source: 'Wiktionnaire en français, CC BY-SA 4.0, via kaikki.org', synsets, lemmas, forms, pt, feminine }), { level: 9 })
writeFileSync(new URL('data/french-dictionary.json.gz', import.meta.url), out)
console.log(`dictionary: ${Object.keys(lemmas).length} lemmas, ${synsets.length} senses, ${Object.keys(forms).length} forms, ${Object.keys(pt).length} translations, ${feminine.length} feminine nouns, ${(out.length / 1e6).toFixed(1)} MB`)
