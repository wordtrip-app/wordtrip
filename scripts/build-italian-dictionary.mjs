// Rebuilds scripts/data/italian-dictionary.json.gz, the offline dictionary of the Italian course, from
// the Italian Wiktionary (CC BY-SA 4.0, extracted by kaikki.org). Run by hand, only to update the
// data: the result is committed, and build-dictionary.mjs unpacks it into public/data/it/.
//
//   node scripts/build-italian-dictionary.mjs <it-extract.jsonl.gz> <words.txt> <pt-extract.jsonl.gz>
//
// The first file comes from https://kaikki.org/dictionary/downloads/it/ (every language of that
// Wiktionary; only the Italian words are read). words.txt has the Italian words in use, one per line,
// most frequent first (the "large" Italian list of the Python package `wordfreq`). A word enters if
// it, or one of its forms, is in that list. The third file is the Portuguese Wiktionary, from the same
// site: the Italian one has few translations, so the words also take the ones given there.
//
// Same format as the French file (see build-french-dictionary.mjs), with the feminine nouns apart.
import { createReadStream, readFileSync, writeFileSync } from 'node:fs'
import { createInterface } from 'node:readline'
import { createGunzip, gzipSync } from 'node:zlib'

const [dataFile, wordsFile, ptFile] = process.argv.slice(2)
if (!ptFile) throw new Error('Usage: build-italian-dictionary.mjs <it-extract.jsonl.gz> <words.txt> <pt-extract.jsonl.gz>')

const POS = { noun: 'n', verb: 'v', adj: 'a', adv: 'r' }
const SKIPPED_POS = new Set(['name', 'character', 'symbol', 'prefix', 'suffix', 'affix', 'morpheme', 'abbrev', 'phrase'])
const USAGE = {
  vulgar: '⚠️ volgare', offensive: '⚠️ offensivo', pejorative: '⚠️ spregiativo', slang: 'gergo', colloquial: 'familiare', familiare: 'familiare',
  popolare: 'popolare', scherzoso: 'scherzoso', regional: 'regionale', obsolete: 'antico', archaic: 'antico', arcaico: 'antico', rare: 'raro',
  literary: 'letterario', figuratively: 'figurato',
}
const OLD = ['obsolete', 'archaic', 'arcaico', 'disusato']
const PLACES = { Svizzera: 'Svizzera', toscano: 'Toscana', romanesco: 'Roma', siciliano: 'Sicilia', settentrionale: 'Nord Italia', meridionale: 'Sud Italia' }
// Swear words among the translations: they come with no usage note, unlike the definitions.
const RUDE_PT = new Set(['foder', 'boceta', 'buceta', 'caralho', 'porra', 'cu', 'puta', 'piroca', 'pica', 'xoxota', 'cacete', 'merda', 'trepar', 'cona', 'paneleiro', 'bicha', 'viado'])
const MAX_EXAMPLE = 110
/** Words of the list that count: after them come mostly names, typos and words of other languages. */
const WORDS_IN_USE = 120_000
/** Senses kept for one word: "fare" alone has dozens. */
const MAX_SENSES = 6
/** The words are typed and searched with a straight apostrophe. */
const straight = (text) => text.replace(/’/g, "'")

/** The leftovers of the wiki templates come out: "( tassonomia)", spaces before a comma. */
const clean = (text) => straight(text).replace(/\(\s*tassonomia\s*\)/g, '').replace(/;\s*(?:la sua )?classificazione scientifica è.*$/, '').replace(/\[\[|\]\]/g, '').replace(/\(\s+/g, '(').replace(/\s+([,;:.)])/g, '$1').replace(/\s+/g, ' ').trim()

/** "(⚠️ volgare; Toscana) ": how and where a sense is used, before its definition. */
function usageNote(tags) {
  const usage = [...new Set(tags.filter((t) => USAGE[t]).map((t) => USAGE[t]))].join(', ')
  const note = [usage, tags.filter((t) => PLACES[t]).map((t) => PLACES[t]).join(', ')].filter(Boolean).join('; ')
  return note && `(${note}) `
}

const rank = new Map(readFileSync(wordsFile, 'utf8').split('\n').filter(Boolean).slice(0, WORDS_IN_USE).map((w, i) => [straight(w), i]))
const senses = new Map() // lemma → [{ old, sense }]
const translations = new Map() // lemma → Set of Portuguese words
const lemmasOf = new Map() // form → Set of lemmas
const genders = new Map() // noun → masculine or feminine

/** The entries of an extract, one per line. */
async function* entries(file) {
  for await (const line of createInterface({ input: createReadStream(file).pipe(createGunzip()) })) yield JSON.parse(line)
}

for await (const entry of entries(dataFile)) {
  if (entry.lang_code !== 'it' || SKIPPED_POS.has(entry.pos)) continue
  const word = straight(entry.word)
  // "Roma", "TV": names and initials are not words to study.
  if (word[0] !== word[0].toLowerCase() || /^(?:\d+|[^aeioèò])$/.test(word)) continue
  const entryTags = entry.tags ?? []
  let isForm = false
  for (const s of entry.senses ?? []) {
    if (s.form_of) {
      isForm = true
      // "terza persona singolare di portare dell'indicativo presente di portare": the extract takes "presente" for the base.
      const base = / di ([\p{Ll}']+)$/u.exec(clean(s.glosses?.at(-1) ?? ''))?.[1] ?? straight(s.form_of[0].word)
      if (rank.has(word) && base !== word) lemmasOf.set(word, (lemmasOf.get(word) ?? new Set()).add(base))
      continue
    }
    const definition = clean(s.glosses?.at(-1) ?? '')
    // "definizione mancante; se vuoi, aggiungila tu": a page still without a definition; "casa (citazioni)": only a link.
    if (!definition || /^definizione mancante|\((?:approfondimento|citazioni)\)/.test(definition)) continue
    const base = /^(?:(?:prima|seconda|terza) persona |participio p|(?:femminile|maschile|plurale)(?: singolare| plurale)? di ).*?([\p{Ll}']+)$/u.exec(definition)?.[1]
    if (base) {
      isForm = true
      if (rank.has(word) && base !== word) lemmasOf.set(word, (lemmasOf.get(word) ?? new Set()).add(base))
      continue
    }
    const tags = [...(s.tags ?? []), ...(s.raw_tags ?? [])]
    const example = (s.examples ?? []).map((e) => straight(e.text ?? '').replace(/\s+/g, ' ').trim()).filter((t) => t && t.length <= MAX_EXAMPLE && !t.includes('classificazione scientifica')).sort((a, b) => a.length - b.length)[0] ?? ''
    // The synonyms name the sense they belong to in free text, so they go with the first one.
    const rude = tags.some((t) => ['vulgar', 'offensive', 'pejorative'].includes(t))
    const synonyms = !rude && (senses.get(word) ?? []).length === 0 ? (entry.synonyms ?? []).filter((x) => !(x.tags ?? []).some((t) => /vulgar|slang|obsolete/.test(t))).map((x) => straight(x.word)).filter((x) => /^[\p{Ll}' -]{2,30}$/u.test(x) && x !== word) : []
    const list = senses.get(word) ?? []
    list.push({
      old: [...tags, ...entryTags].some((t) => OLD.includes(t)),
      sense: [POS[entry.pos] ?? 'o', usageNote(tags) + definition, example, [...new Set(synonyms)].slice(0, 4)],
    })
    senses.set(word, list)
  }
  if (isForm) continue
  // The plural is in the entry itself; most have a page of their own too.
  if (entry.pos === 'noun') for (const f of entry.forms ?? []) if (f.tags?.includes('plural') && rank.has(f.form) && f.form !== word) lemmasOf.set(f.form, (lemmasOf.get(f.form) ?? new Set()).add(word))
  // The most used meaning comes first: "la radio" before "il radio" (the bone).
  if (entry.pos === 'noun' && !genders.has(word)) {
    const gender = ['masculine', 'feminine'].filter((g) => entryTags.includes(g))
    if (gender.length === 1) genders.set(word, gender[0])
  }
  for (const t of entry.translations ?? [])
    if (t.lang_code === 'pt' && t.word && t.word.length <= 40 && !RUDE_PT.has(t.word)) translations.set(word, (translations.get(word) ?? new Set()).add(t.word))
}

// The Portuguese Wiktionary: its Portuguese words translated into Italian, and its short glosses of Italian words.
const NOT_A_TRANSLATION = /^(?:plural|feminino|masculino|particípio|gerúndio|primeira|segunda|terceira|forma|o mesmo|vide|ver )/i
const translate = (word, text) => {
  if (text && text.length <= 30 && !RUDE_PT.has(text) && !NOT_A_TRANSLATION.test(text)) translations.set(word, (translations.get(word) ?? new Set()).add(text))
}
const glosses = []
for await (const entry of entries(ptFile)) {
  if (entry.lang_code === 'it') glosses.push(...(entry.senses ?? []).filter((s) => !s.form_of).map((s) => [straight(entry.word), s.glosses?.at(-1)?.trim().replace(/[.;]$/, '')]))
  if (entry.lang_code === 'pt') for (const t of entry.translations ?? []) if (t.lang_code === 'it' && t.word) translate(straight(t.word), entry.word)
}
for (const [word, text] of glosses) if (!translations.has(word)) translate(word, text)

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
const feminine = [...genders].filter(([noun, gender]) => Object.hasOwn(lemmas, noun) && gender === 'feminine').map(([noun]) => noun).sort()

const out = gzipSync(JSON.stringify({ v: 1, source: 'Wikizionario in italiano e Wikcionário em português, CC BY-SA 4.0, via kaikki.org', synsets, lemmas, forms, pt, feminine }), { level: 9 })
writeFileSync(new URL('data/italian-dictionary.json.gz', import.meta.url), out)
console.log(`dictionary: ${Object.keys(lemmas).length} lemmas, ${synsets.length} senses, ${Object.keys(forms).length} forms, ${Object.keys(pt).length} translations, ${feminine.length} feminine nouns, ${(out.length / 1e6).toFixed(1)} MB`)
