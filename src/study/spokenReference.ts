import { byLanguage } from '../language.ts'

// How the voice says a Bible reference: "1 Samuel 17:45-47" → "First Samuel, chapter 17, verses 45
// to 47". Left as written, the voices read 17:45 as a time of the day.

interface Words {
  chapter: string
  verse: string
  verses: string
  to: string
  /** The full name of a numbered book. */
  numbered: (n: 1 | 2 | 3, book: string) => string
}

/** Books of the Old Testament told apart from the letters: "Primero de Samuel", "Primera de Corintios". */
const HISTORY = /^(Samuel|Reyes|Crónicas|Rois|Chroniques|Re|Cronache)/

const FRENCH_BOOKS: Record<string, string> = {
  Samuel: 'livre de Samuel', Rois: 'livre des Rois', Chroniques: 'livre des Chroniques', Corinthiens: 'lettre aux Corinthiens', Thessaloniciens: 'lettre aux Thessaloniciens',
  'Timothée': 'lettre à Timothée', Pierre: 'lettre de Pierre', Jean: 'lettre de Jean',
}
const ITALIAN_BOOKS: Record<string, string> = {
  Samuele: 'libro di Samuele', Re: 'libro dei Re', Cronache: 'libro delle Cronache', Corinzi: 'lettera ai Corinzi', Tessalonicesi: 'lettera ai Tessalonicesi',
  Timoteo: 'lettera a Timoteo', Pietro: 'lettera di Pietro', Giovanni: 'lettera di Giovanni',
}

const WORDS: Words = byLanguage<Words>({
  en: { chapter: 'chapter', verse: 'verse', verses: 'verses', to: 'to', numbered: (n, book) => `${['First', 'Second', 'Third'][n - 1]} ${book}` },
  es: {
    chapter: 'capítulo', verse: 'versículo', verses: 'versículos', to: 'al',
    numbered: (n, book) => `${(HISTORY.test(book) ? ['Primero', 'Segundo', 'Tercero'] : ['Primera', 'Segunda', 'Tercera'])[n - 1]} de ${book}`,
  },
  fr: {
    chapter: 'chapitre', verse: 'verset', verses: 'versets', to: 'à',
    numbered: (n, book) => `${(HISTORY.test(book) ? ['Premier', 'Deuxième', 'Troisième'] : ['Première', 'Deuxième', 'Troisième'])[n - 1]} ${FRENCH_BOOKS[book] ?? book}`,
  },
  it: {
    chapter: 'capitolo', verse: 'versetto', verses: 'versetti', to: 'a',
    numbered: (n, book) => `${(HISTORY.test(book) ? ['Primo', 'Secondo', 'Terzo'] : ['Prima', 'Seconda', 'Terza'])[n - 1]} ${ITALIAN_BOOKS[book] ?? book}`,
  },
})

/** Each psalm is a text of its own, said without "chapter": "Psalm 23, verse 1". */
const PSALM = /^(Psalm|Salmo|Psaume)/

export function spokenReference(reference: string): string {
  const match = /^(?:([123]) )?(.+) (\d+):(\d[\d,\s–-]*)$/.exec(reference)
  if (!match) return `${reference}.`
  const [, number, name, chapter, verses] = match
  const book = number ? WORDS.numbered(Number(number) as 1 | 2 | 3, name) : name
  const where = PSALM.test(name) ? `${book} ${chapter}` : `${book}, ${WORDS.chapter} ${chapter}`
  const said = verses.replace(/\s*[-–]\s*/g, ` ${WORDS.to} `)
  return `${where}, ${said === verses && !verses.includes(',') ? WORDS.verse : WORDS.verses} ${said}.`
}
