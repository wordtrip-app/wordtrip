// "Rádio": the learner pastes the lyrics of a song (and, optionally, its translation). Each
// verse becomes a numbered sentence, repeated verses are dropped, and the learner picks which
// words or expressions of each verse become cards. Pure functions, no React and no database.

import { SPANISH_SONG_WORDS } from '../content/es/commonWords.ts'
import { FRENCH_SONG_WORDS } from '../content/fr/commonWords.ts'
import { ITALIAN_SONG_WORDS } from '../content/it/commonWords.ts'
import { LETTERS, wordPattern } from '../dictionary/lemmatize.ts'
import { byLanguage } from '../language.ts'

/** A song needs at least this many cards to become a deck, and at most this many. */
export const SONG_MIN_CARDS = 10
export const SONG_MAX_CARDS = 30

export interface Genre {
  id: string
  icon: string
  name: string
}

/** The radio's stations. Ids are stored with each song: never change or reuse one. */
const ENGLISH_GENRES: Genre[] = [
  { id: 'pop', icon: '🎤', name: 'Pop' },
  { id: 'rock', icon: '🎸', name: 'Rock' },
  { id: 'folk', icon: '🪕', name: 'Folk' },
  { id: 'country', icon: '🤠', name: 'Country' },
  { id: 'rnb', icon: '🎹', name: 'R&B e Soul' },
  { id: 'hiphop', icon: '🥁', name: 'Hip-hop e Rap' },
  { id: 'reggae', icon: '🌴', name: 'Reggae' },
  { id: 'jazz', icon: '🎷', name: 'Jazz e Blues' },
  { id: 'electronic', icon: '💿', name: 'Eletrônica' },
  { id: 'gospel', icon: '🕊️', name: 'Gospel' },
  { id: 'soundtrack', icon: '🎻', name: 'Trilhas sonoras e musicais' },
  { id: 'other', icon: '🎶', name: 'Outros' },
]

/** The stations of the Spanish course: the genres of its countries come in. */
const SPANISH_GENRES: Genre[] = [
  { id: 'pop', icon: '🎤', name: 'Pop' },
  { id: 'rock', icon: '🎸', name: 'Rock' },
  { id: 'balada', icon: '🥀', name: 'Baladas e boleros' },
  { id: 'urbano', icon: '📀', name: 'Reguetón e urbano' },
  { id: 'salsa', icon: '🪇', name: 'Salsa, merengue e bachata' },
  { id: 'cumbia', icon: '🪘', name: 'Cumbia e vallenato' },
  { id: 'ranchera', icon: '🎺', name: 'Rancheras e mariachi' },
  { id: 'tango', icon: '🪗', name: 'Tango e milonga' },
  { id: 'flamenco', icon: '💃', name: 'Flamenco e rumba' },
  { id: 'folk', icon: '🪕', name: 'Folclore e canção de autor' },
  { id: 'hiphop', icon: '🥁', name: 'Hip-hop e Rap' },
  { id: 'gospel', icon: '🕊️', name: 'Gospel' },
  { id: 'soundtrack', icon: '🎻', name: 'Trilhas sonoras e musicais' },
  { id: 'other', icon: '🎶', name: 'Outros' },
]

/** The stations of the French course: the genres of the countries that speak it come in. */
const FRENCH_GENRES: Genre[] = [
  { id: 'pop', icon: '🎤', name: 'Pop' },
  { id: 'rock', icon: '🎸', name: 'Rock' },
  { id: 'chanson', icon: '🪗', name: 'Chanson française' },
  { id: 'hiphop', icon: '🥁', name: 'Rap e R&B' },
  { id: 'electronic', icon: '💿', name: 'Eletrônica' },
  { id: 'zouk', icon: '🪇', name: 'Zouk, kompa e biguine' },
  { id: 'rai', icon: '🎺', name: 'Raï e música do Magrebe' },
  { id: 'afro', icon: '🪘', name: 'Música da África e do Índico' },
  { id: 'folk', icon: '🪕', name: 'Folk do Quebec e da Acádia' },
  { id: 'reggae', icon: '🌴', name: 'Reggae' },
  { id: 'jazz', icon: '🎷', name: 'Jazz manouche e Blues' },
  { id: 'gospel', icon: '🕊️', name: 'Gospel' },
  { id: 'soundtrack', icon: '🎻', name: 'Trilhas sonoras e musicais' },
  { id: 'other', icon: '🎶', name: 'Outros' },
]

/** The stations of the Italian course: the singer-songwriters, the opera and the songs of the regions come in. */
const ITALIAN_GENRES: Genre[] = [
  { id: 'pop', icon: '🎤', name: 'Pop e Sanremo' },
  { id: 'rock', icon: '🎸', name: 'Rock' },
  { id: 'cantautori', icon: '🪕', name: 'Cantautori' },
  { id: 'classics', icon: '📻', name: 'Clássicos dos anos 50 e 60' },
  { id: 'opera', icon: '🎭', name: 'Ópera' },
  { id: 'napoletana', icon: '🌋', name: 'Canção napolitana' },
  { id: 'hiphop', icon: '🥁', name: 'Rap e trap' },
  { id: 'indie', icon: '🎧', name: 'Indie' },
  { id: 'electronic', icon: '💿', name: 'Eletrônica e Italo disco' },
  { id: 'folk', icon: '🪗', name: 'Pizzica, tarantella e canções do povo' },
  { id: 'jazz', icon: '🎷', name: 'Jazz e Blues' },
  { id: 'gospel', icon: '🕊️', name: 'Gospel' },
  { id: 'soundtrack', icon: '🎻', name: 'Trilhas sonoras e musicais' },
  { id: 'other', icon: '🎶', name: 'Outros' },
]

export const GENRES = byLanguage({ en: ENGLISH_GENRES, es: SPANISH_GENRES, fr: FRENCH_GENRES, it: ITALIAN_GENRES })

export function genreOf(id: string): Genre {
  return GENRES.find((g) => g.id === id) ?? GENRES[GENRES.length - 1]
}

export interface Verse {
  /** 1-based number of the verse among the distinct ones. */
  n: number
  /** The verse in the language of the course (the field was named before the Spanish one). */
  en: string
  /** The learner's translation of the verse, when given. */
  pt?: string
  /** How many times the verse appears in the song (a chorus repeats). */
  times: number
}

/** Lines that are not sung: empty lines and labels such as "[Chorus]" or "(x2)". */
function isLyricLine(line: string): boolean {
  return /[A-Za-z]/.test(line) && !/^[[(].*[\])]$/.test(line)
}

function lines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(isLyricLine)
}

/** A verse's identity for repetition: lowercase, without punctuation or extra spaces. */
export function verseKey(line: string): string {
  return line
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(new RegExp(`[^${LETTERS}0-9' ]+`, 'g'), ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Splits the lyrics into distinct verses, in the order they first appear. The translation is
 * paired line by line (its n-th sung line goes with the lyrics' n-th sung line).
 */
export function parseSong(lyrics: string, translation = ''): Verse[] {
  const en = lines(lyrics)
  const pt = translation
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !/^[[(].*[\])]$/.test(l))
  const verses: Verse[] = []
  const byKey = new Map<string, Verse>()
  en.forEach((line, i) => {
    const key = verseKey(line)
    const seen = byKey.get(key)
    if (seen) {
      seen.times++
      seen.pt ??= pt[i]
      return
    }
    const verse: Verse = { n: verses.length + 1, en: line, pt: pt[i], times: 1 }
    byKey.set(key, verse)
    verses.push(verse)
  })
  return verses
}

/**
 * Splits lyrics pasted with the translation under each verse (as lyrics sites show them): the
 * sung lines alternate, the original first. Labels and empty lines are left out.
 */
export function splitInterleaved(text: string): { lyrics: string; translation: string } {
  const sung = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !/^[[(].*[\])]$/.test(l))
  return {
    lyrics: sung.filter((_, i) => i % 2 === 0).join('\n'),
    translation: sung.filter((_, i) => i % 2 === 1).join('\n'),
  }
}

/** True when both fields were filled but their sung lines don't match one to one. */
export function translationMismatch(lyrics: string, translation: string): boolean {
  if (!translation.trim()) return false
  const pt = translation.split(/\r?\n/).filter((l) => l.trim() && !/^[[(].*[\])]$/.test(l.trim()))
  return pt.length !== lines(lyrics).length
}

export interface Token {
  /** The word as written in the verse ("getting"). */
  text: string
  /** Position in the verse, to rebuild it with a gap. */
  start: number
  end: number
}

/** The words of a verse, with their positions ("we're" stays one word). */
export function tokenize(verse: string): Token[] {
  const tokens: Token[] = []
  const re = wordPattern()
  for (let m = re.exec(verse); m; m = re.exec(verse)) {
    tokens.push({ text: m[0], start: m.index, end: m.index + m[0].length })
  }
  return tokens
}

/** The verse with the chosen words (tokens from..to, inclusive) replaced by `____`. */
export function gapOf(verse: string, tokens: Token[], from: number, to: number): { text: string; answer: string } {
  const start = tokens[from].start
  const end = tokens[to].end
  return { text: verse.slice(0, start) + '____' + verse.slice(end), answer: verse.slice(start, end) }
}

/** Very common words that are never suggested (they are still selectable). */
const COMMON = new Set(byLanguage({ es: SPANISH_SONG_WORDS, fr: FRENCH_SONG_WORDS, it: ITALIAN_SONG_WORDS, en:
  `a an the and or but if so than that this these those there here of in on at to for from by with as
  into up down out off i me my you your he him his she her it its we us our they them their who what
  when where why how is am are was were be been have has had do does did not no yes will would can could
  should may might must just oh ooh yeah la na hey baby gonna wanna gotta ain't im i'm you're we're
  too very really so much more most some any all never ever always still only also then now here there
  well yes no not one two get got go gone come let make like know say said tell
  they're it's don't can't won't i'll i've i'd you'll`.split(/\s+/),
}))

export function isCommonWord(word: string): boolean {
  return COMMON.has(word.toLowerCase().replace(/’/g, "'"))
}

export interface WordFacts {
  /** The base form to study ("getting" → "get"), or undefined when the dictionary doesn't know it. */
  lemma?: string
  /** The app already teaches this lemma (on the route or in a shop pack). */
  inApp: boolean
  /** The app can suggest its translation (less to type). */
  knownPt?: boolean
}

/** Default number of suggested words: the deck's minimum, so a song is ready to create at once. */
export const SUGGESTED_DEFAULT = SONG_MIN_CARDS
/** Shortcuts on the choice screen: how many suggestions to mark. */
export const SUGGESTED_PRESETS = [10, 15, 20]

export interface Suggestion {
  /** Verse number and token index of the suggested word. */
  verse: number
  token: number
  lemma: string
  knownPt: boolean
}

const isName = (tokens: Token[], i: number) => i > 0 && tokens[i].text[0] !== tokens[i].text[0].toLowerCase()

/**
 * Every possible suggestion, in the song's order: in each verse, the first word the dictionary
 * knows and the app doesn't teach yet (route and shop packs), never a word already suggested in
 * an earlier verse, very common words or names.
 */
export function suggestions(verses: { n: number; tokens: Token[] }[], facts: (word: string) => WordFacts): Suggestion[] {
  const used = new Set<string>()
  const list: Suggestion[] = []
  for (const v of verses) {
    for (let i = 0; i < v.tokens.length; i++) {
      const word = v.tokens[i].text
      if (isCommonWord(word) || word.length < 3 || isName(v.tokens, i)) continue
      const f = facts(word)
      if (!f.lemma || f.inApp || used.has(f.lemma)) continue
      used.add(f.lemma)
      list.push({ verse: v.n, token: i, lemma: f.lemma, knownPt: !!f.knownPt })
      break
    }
  }
  return list
}

/** One card being chosen: ready, or what it still needs (`word`: a marked verse with no word tapped). */
export type PickState = 'ready' | 'word' | 'repeat' | 'meaning'

/** The numbers of "Escolha o que estudar", the same on the top bar and on the Confirmar button. */
export function songCount(picks: PickState[]) {
  const marked = picks.length
  const ready = picks.filter((p) => p === 'ready').length
  const goal = Math.max(marked, SONG_MIN_CARDS)
  return { marked, ready, goal, lacking: goal - ready, pending: marked - ready, toMark: goal - marked, tooMany: Math.max(0, marked - SONG_MAX_CARDS) }
}

/** What stops Confirmar, in words; null when the deck can be created. */
export function songProblem({ marked, pending, toMark, tooMany }: ReturnType<typeof songCount>): string | null {
  const cards = (n: number) => `${n} ${n === 1 ? 'card' : 'cards'}`
  if (tooMany) return `Você marcou ${cards(marked)} e o máximo é ${SONG_MAX_CARDS}. Desmarque ${tooMany}.`
  const more = `${toMark === 1 ? 'falta' : 'faltam'} ${cards(toMark)} para o mínimo de ${SONG_MIN_CARDS}: marque mais versos ou outra palavra num verso`
  if (pending) return `Você marcou ${cards(marked)} e falta configurar ${pending}.${toMark ? ` Depois, ${more}.` : ''}`
  return toMark ? `${more[0].toUpperCase()}${more.slice(1)}.` : null
}

/** The `count` suggestions to mark: those the app can translate first (less typing), then song order. */
export function bestSuggestions(list: Suggestion[], count: number): Suggestion[] {
  const ranked = [...list.filter((s) => s.knownPt), ...list.filter((s) => !s.knownPt)].slice(0, count)
  return list.filter((s) => ranked.includes(s))
}

/** For "Só 📍 da rota": the first route word of each verse, each word once, up to `count`. */
export function routeWords(verses: { n: number; tokens: Token[] }[], routeLemma: (word: string) => string | undefined, count: number): Suggestion[] {
  const used = new Set<string>()
  const list: Suggestion[] = []
  for (const v of verses) {
    if (list.length >= count) break
    for (let i = 0; i < v.tokens.length; i++) {
      const word = v.tokens[i].text
      if (isCommonWord(word) || word.length < 3 || isName(v.tokens, i)) continue
      const lemma = routeLemma(word)
      if (!lemma || used.has(lemma)) continue
      used.add(lemma)
      list.push({ verse: v.n, token: i, lemma, knownPt: true })
      break
    }
  }
  return list
}

export interface SongInfo {
  id: number
  title: string
  artist: string
  genre: string
}

export interface Station<T extends SongInfo> {
  genre: Genre
  artists: { name: string; songs: T[] }[]
  count: number
}

const byName = (a: string, b: string) => a.localeCompare(b, 'pt', { sensitivity: 'base' })

/** Songs grouped by station (genre, in the list's order), then artist and title alphabetically. */
export function stationsOf<T extends SongInfo>(songs: T[]): Station<T>[] {
  return GENRES.flatMap((genre) => {
    const inGenre = songs.filter((s) => genreOf(s.genre).id === genre.id)
    if (inGenre.length === 0) return []
    const artists = new Map<string, T[]>()
    for (const s of inGenre) {
      const name = s.artist.trim() || 'Artista desconhecido'
      artists.set(name, [...(artists.get(name) ?? []), s])
    }
    return [{
      genre,
      count: inGenre.length,
      artists: [...artists]
        .sort(([a], [b]) => byName(a, b))
        .map(([name, list]) => ({ name, songs: [...list].sort((a, b) => byName(a.title, b.title)) })),
    }]
  })
}
