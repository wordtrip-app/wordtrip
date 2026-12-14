// "Rádio": the learner pastes the lyrics of a song (and, optionally, its translation). Each
// verse becomes a numbered sentence, repeated verses are dropped, and the learner picks which
// words or expressions of each verse become cards. Pure functions, no React and no database.

/** A song needs at least this many cards to become a deck, and at most this many. */
export const SONG_MIN_CARDS = 10
export const SONG_MAX_CARDS = 30

export interface Genre {
  id: string
  icon: string
  name: string
}

/** The radio's stations. Ids are stored with each song: never change or reuse one. */
export const GENRES: Genre[] = [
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

export function genreOf(id: string): Genre {
  return GENRES.find((g) => g.id === id) ?? GENRES[GENRES.length - 1]
}

export interface Verse {
  /** 1-based number of the verse among the distinct ones. */
  n: number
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
    .replace(/[^a-z0-9' ]+/g, ' ')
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
  const re = /[A-Za-z][A-Za-z'’-]*/g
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
const COMMON = new Set(
  `a an the and or but if so than that this these those there here of in on at to for from by with as
  into up down out off i me my you your he him his she her it its we us our they them their who what
  when where why how is am are was were be been have has had do does did not no yes will would can could
  should may might must just oh ooh yeah la na hey baby gonna wanna gotta ain't im i'm you're we're
  they're it's don't can't won't i'll i've i'd you'll`.split(/\s+/),
)

export function isCommonWord(word: string): boolean {
  return COMMON.has(word.toLowerCase().replace(/’/g, "'"))
}

export interface WordFacts {
  /** The base form to study ("getting" → "get"), or undefined when the dictionary doesn't know it. */
  lemma?: string
  /** The app already teaches this lemma (on the route or in a shop pack). */
  inApp: boolean
}

/**
 * Picks the word suggested in each verse: the first one the dictionary knows and the app doesn't
 * teach yet (route and shop packs), at most one per verse. Returns the token index per verse.
 */
export function suggestWord(tokens: Token[], facts: (word: string) => WordFacts): number | undefined {
  for (let i = 0; i < tokens.length; i++) {
    const word = tokens[i].text
    if (isCommonWord(word) || word.length < 3) continue
    if (word[0] !== word[0].toLowerCase() && i > 0) continue // a name (Mary, London)
    const f = facts(word)
    if (f.lemma && !f.inApp) return i
  }
  return undefined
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
