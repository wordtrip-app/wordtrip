import type { RoundResult } from '../game/score.ts'
import type { ErrorKind, ExamMistake } from '../study/errorKind.ts'
import { isDevMode } from '../dev.ts'
import { LANGUAGE, type Trip as RouteName } from '../language.ts'
import Dexie, { type EntityTable } from 'dexie'
import type { Card } from 'ts-fsrs'

/** The stored FSRS card, plus whether its last answer was wrong (cards saved before 1.24 lack it). */
export type FsrsCard = Card & { missed?: boolean }
import type { GapSentence, LanguageCode, PartOfSpeech, VerbForms } from '../content/types.ts'
import type { BlockOrders } from '../game/practice.ts'
import type { Customization } from '../bodyshop/bodyshop.ts'

// Everything the learner produces lives here, in the browser's IndexedDB.
// Content (words, senses, phases) is static and lives in src/content.

export type CharacterChoice = 'male' | 'female'
export type PetChoice = 'dog' | 'cat' | 'none'
export type Accent = 'US' | 'UK'

/** Self-reported level: 'zero' and 'pre' start at the Autoescola; 'intermediate' and 'advanced' get a placement test. */
export type EnglishLevel = 'zero' | 'pre' | 'beginner' | 'intermediate' | 'advanced'

export interface Profile {
  id: 'me'
  name: string
  character: CharacterChoice
  pet: PetChoice
  petName?: string
  /** The main pet's breed (PET_BREEDS id in game/traveler.ts); undefined = the plain dog or cat of `pet`. */
  petBreed?: string
  /** A second pet for the trip scenes (PET_BREEDS id), only with a main pet. */
  pet2?: string
  /** The second pet's own name; undefined = the character's name. */
  pet2Name?: string
  /** The co-pilot, a second illustrated traveler for the trip scenes (TRAVELERS id). */
  copilot?: number
  /** The co-pilot's own name; undefined = the character's name. */
  copilotName?: string
  /** The illustrated traveler (TRAVELERS id in game/traveler.ts); undefined = the one matching `character`. */
  traveler?: number
  /** The traveler's own photo for the Home profile picture (small round data URL), if they chose one. */
  photo?: string
  /** A photo of the traveler's own pet for the Home profile picture, if they chose one. */
  petPhoto?: string
  motorhomeName: string
  /** Where the trip starts (phase 1), chosen on first launch. */
  homeCity?: string
  /** English level the traveler reported on first launch; decides where the trip starts. */
  level?: EnglishLevel
  language: LanguageCode
  createdAt: Date
}

export interface Settings {
  id: 'app'
  /** Daily goal in cards: 70% of it (rounded down) goes to reviews, the rest to new words (see dailySplit). */
  cardsPerDay: number
  /** How long the learner plans to study per day; above POMODORO_GOAL_MINUTES the pomodoro is offered. */
  dailyGoalMinutes: number
  accent: Accent
  /** English: the trip in use (undefined = 🗽 Americas). The copy read when the app opens is in language.ts. */
  trip?: RouteName
  /** English: the accent chosen on each trip, put back when the traveler returns to it. */
  tripAccents?: Partial<Record<RouteName, Accent>>
  /** 🛂 Visas the traveler said "not now" to (trip and leg, `uk:A1`): the offer stays in Ajustes. */
  visasLater?: string[]
  /** Voice gender per accent; undefined = American woman and British man (DEFAULT_VOICES). */
  voices?: Record<Accent, 'female' | 'male'>
  /** The second speech speed (the 🐢/🐆 button); undefined = RATE.slow (0.5). */
  secondRate?: number
  /** Pomodoro: study blocks of active time with short rests ("parada para descanso"). */
  pomodoro: { enabled?: boolean; studyMinutes: number; breakMinutes: number; longBreakMinutes: number; cyclesBeforeLongBreak: number }
  /** Interface language; the app suggests English when the learner reaches B1. */
  uiLanguage: 'pt' | 'en'
  /** Recovery mode: new cards pause while the review backlog is too large. */
  recoveryActive: boolean
  /** Short sounds for right and wrong answers. */
  soundEffects: boolean
  /** "Seguro da viagem": remind to save a backup every N days (0 = never). */
  backupReminderDays: number
  /** After a lesson or a boss: sync with Google Drive when connected, or remind to save the backup. Undefined = on. */
  saveNudge?: boolean
  /** Version of the numbers trail the saved progress belongs to (the 30-card decks are 2). */
  numbersTrail?: number
  /** When the last backup file was saved (or restored). */
  lastBackupAt?: Date
  /** Cities whose boss already opened once (phase ids): a boss never closes again after opening. */
  openedBosses?: string[]
  /** 🕵️ Who am I?: decks the traveler picked with the choices earned on the map (the first deck is not listed). */
  whoAmIDecks?: string[]
  /**
   * The traveler's own order of the 🚗 Autoescola and 🎛️ Painel buttons (button ids). A block left
   * out follows the app's order; undefined = never changed, so Home still teaches the gesture.
   */
  blockOrders?: BlockOrders
  /** When the 💎 Platina was won (it is never lost, even when new tests arrive). */
  platinumAt?: Date
  /** When 💯 reached 100% and the title 🌟 Lenda da Estrada was won (kept for good). */
  legendAt?: Date
  /** Motivational pop-ups already shown (ids like `streak:7`), so each one appears once. */
  cheersShown?: string[]
  /** 📢 Quadro de avisos: per notice id, the day it first showed and when OK was tapped (game/notices.ts). */
  notices?: Record<string, { seen?: string; okAt?: string; times?: number }>
  /** 📢 The app version the traveler reads 📰 news from (news of later versions show on the board). */
  newsFrom?: string
  /** 🧠 The AI's cards of 📥 Completar palavras being checked ("Salvar rascunho"; aicards.ts `AiDraft`). */
  aiDraft?: unknown
  /** Modo iniciante: the definition's translation comes open on every card, with no penalty. */
  beginnerMode: boolean
  /** 🧪 Automatic grading (test): the app grades each answer from what the learner did, without the
   * four buttons (see src/study/autoGrade.ts). Undefined = on. */
  autoGrade?: boolean
  /** Version of the km scale the saved km were computed with (see src/game/kmMigration.ts). */
  kmScale?: number
}

export const DEFAULT_SETTINGS: Settings = {
  id: 'app',
  cardsPerDay: 15,
  dailyGoalMinutes: 30,
  accent: 'US',
  pomodoro: { enabled: false, studyMinutes: 25, breakMinutes: 5, longBreakMinutes: 15, cyclesBeforeLongBreak: 4 },
  uiLanguage: 'pt',
  recoveryActive: false,
  soundEffects: true,
  backupReminderDays: 7,
  beginnerMode: false,
}

/** How a sense is answered: multiple choice first, typing once it is mastered. */
export type AnswerMode = 'choice' | 'typing'

/** Where a card came from. 'side-trip' = skipped by a placement test and not seen yet (study/skipped.ts); 'pack' = a shop pack. */
export type CardSource = 'route' | 'side-trip' | 'explorer' | 'pack'

export interface StudyCard {
  /** `${senseId}#meaning` (later: `#dictation`, `#speaking`). */
  id: string
  senseId: string
  kind: 'meaning'
  mode: AnswerMode
  /** Consecutive correct multiple-choice answers with final score ≥ 7. */
  choiceStreak: number
  /** Consecutive typing failures (2 sends the card back to multiple choice). */
  typingFailStreak: number
  /** Answered right by typing at least once ("Já sei" included); green needs it (see applyReview). */
  typedRight?: boolean
  source: CardSource
  fsrs: FsrsCard
  createdAt: Date
  /** Example sentences already shown in the current round (indexes into the sense's examples). */
  seenExamples?: number[]
}

export interface ReviewEntry {
  id?: number
  cardId: string
  senseId: string
  at: Date
  mode: AnswerMode
  /** Score the learner gave on the 0–10 slider. */
  selfScore: number
  /** Weighted score after penalties. */
  finalScore: number
  correct: boolean
  typo: boolean
  usedTranslation: boolean
  usedHint: boolean
  /** "Já sei" shortcut used on a new card. */
  knownShortcut: boolean
  durationMs: number
  /** A word a boss or mini-boss caught: counts as a mistake, but gives no km and stays out of the accuracy reports. */
  exam?: boolean
  /** The kind of a wrong answer (from v1.53 on). A form mistake (-s, -ed…) means the word was known. */
  errorKind?: ErrorKind
  /** With an errorKind: the answer that was asked and what was typed (from v1.66 on), for "Padrões de erros". */
  expected?: string
  typed?: string
  /** Automatic grading: the grade came from the app, not from the buttons (from v1.59 on). */
  autoGraded?: boolean
  /** Automatic grading: the options were opened before answering. */
  openedOptions?: boolean
}

/** A word the learner wrote themselves (Explorer mode, kept in the "Diário de bordo"). */
export interface ExplorerWord {
  lemma: string
  pos: PartOfSpeech
  /** English definition (chosen from the dictionary or written by the learner). */
  definition: string
  /** The learner's sentence with the word replaced by `____`, the word as written there and, optionally, its Portuguese (`pt`). */
  gap: GapSentence
  /** Portuguese translation of the word alone ("antes"), shown under the word; optional. */
  translationPt?: string
  /** Portuguese translation of the chosen meaning, shown under the definition and by Traduzir; optional. */
  meaningPt?: string
  synonyms: string[]
  /** Up to two more sentences of the learner's own (the card shows one of the sentences at a time). */
  moreGaps?: GapSentence[]
  /** IPA (no slashes): the app's own when it knows the word, or typed by the learner; optional. */
  ipa?: string
  /** Only for verbs, from "Mais sobre a palavra". */
  forms?: VerbForms
  /** Only for Spanish nouns. */
  gender?: 'm' | 'f'
  antonym?: string
  /** The learner's Portuguese for the synonym and the antonym. */
  relatedPt?: Record<string, string>
  /** Made with the learner's AI (🧠 Completar com IA): the card says so. */
  ai?: boolean
}

export interface ExplorerEntry {
  id?: number
  /** The word as captured. */
  word: string
  /** Where the learner found it, with the original sentence (optional). */
  sentence?: string
  source?: string
  /** `inbox` = captured quickly, still needs a sense chosen. */
  status: 'inbox' | 'ready'
  /** Set when the word already exists on the route ("encontrada na estrada"): that sense is studied early. */
  senseId?: string
  /** Set for words that are not in the app's content. */
  custom?: ExplorerWord
  /** The card half filled in, kept by "Salvar rascunho" (a `Skeleton`; only while in the inbox). */
  draft?: unknown
  /** The deck, song or text the word is studied in (`detours` row); without it, a word of the learner's waits. */
  detourId?: number
  /** Set for words of a 🛣️ Passeio (imported text): they stay with that text, in its decks or its 📋 Sobras. */
  tripId?: number
  createdAt: Date
  /** Last change, written by the database itself: when two devices changed the same word, the newest wins. */
  updatedAt?: Date
}

/** "Desvio": a text the learner imported, named like a place they visited off the route. */
export interface Detour {
  id?: number
  name: string
  /** Number of words in the imported text. */
  textWords: number
  /** Set when the text is a song pasted in the Rádio (then `name` is its title). */
  song?: Song
  /** Set for a deck of the 🧤 Porta-luvas (then `name` is the deck's name; its words point here by `detourId`). */
  deck?: Deck
  /** Set for a 🛣️ Passeio: a text the learner imported (then `name` is its title; its decks point here by `deck.tripId`). */
  trip?: Trip
  createdAt: Date
  /** Last change, written by the database itself (see ExplorerEntry). */
  updatedAt?: Date
}

/** A word of a Passeio's text not chosen yet (📋 Sobras), as the text analysis found it. */
export interface TripWord {
  lemma: string
  /** How many times it appears in the text. */
  count: number
  /** A sentence of the text with it. */
  sentence: string
  /** The route sense it would study early (📍), when the word is on the route. */
  routeSenseId?: string
  posHint?: 'v'
}

/** A 🛣️ Passeio: an imported text, split into decks of the 🧤 Porta-luvas. */
export interface Trip {
  /** Words of the text not in a deck yet and never set up (📋 Sobras); set-up ones are entries with `tripId`. */
  leftovers: TripWord[]
  /** The choice screen kept by "Salvar rascunho" (title, text, choices), to continue later. */
  draft?: unknown
}

/** A deck of the 🧤 Porta-luvas, made in the Diário from the learner's own words. */
export interface Deck {
  /** 🔖 Achados (loose words) or 🛣️ Passeios (words of an imported text). */
  shelf: 'finds' | 'trips'
  /** Tries of the deck's mini-boss (kept here, outside the trip's tests: no ⛽, Provas, 💎 or 💯). */
  bossTries?: { at: Date; correct: number; total: number }[]
  /** Set while the deck is a draft ("Salvar rascunho"): the chosen words, not tied to it yet. */
  draft?: { entryIds: number[] }
  /** For a 🛣️ Passeio deck: the text (`detours` row with `trip`) it was made from. */
  tripId?: number
  /** For a deck received in a file (📂 Carregar baralho recebido): who sent it, when they signed. */
  from?: string
}

/** A song of the Rádio. Its lyrics stay on the device (and in the learner's own backup). */
export interface Song {
  artist: string
  /** Station id (see GENRES in src/radio/radio.ts). */
  genre: string
  titlePt?: string
  /** The distinct verses, in the song's order, with the learner's translation when given. */
  verses: { en: string; pt?: string; times: number }[]
  /** Tries of the song's mini-boss (kept here, outside the trip's tests: no ⛽, Provas, 💎 or 💯). */
  bossTries?: { at: Date; correct: number; total: number }[]
  /** Best share (0–1) of blanks right in "Complete a letra". */
  lyricsBest?: number
  /** Best share (0–1) of words right in a round of "Ditado dos versos". */
  dictationBest?: number
  /** Set while the song is a draft ("Salvar rascunho"): the choice screen as it was, no cards yet. */
  draft?: unknown
}

export interface StudyDay {
  /** Local date, `YYYY-MM-DD`. */
  date: string
  activeSeconds: number
  cardsReviewed: number
  /** Every new word of the day, shop packs included. */
  newCards: number
  /** New shop-pack words of the day (their own quota, apart from the route's; see packDailyLimit). */
  packNewCards?: number
  /** Answers that used one of the day's review slots (a due card, its first answer of the day; see usesReviewSlot). */
  dueReviewsDone?: number
  /** Words skipped by a placement test answered in the plan today (inside dueReviewsDone; see study/skipped.ts). */
  skippedDone?: number
  xp: number
  /** Answers in practice outside the review schedule (Autoescola, IPA, grammar, numbers, Oficina). */
  practiceAnswers?: number
  /** km won in 🕵️ Who am I? (already inside xp; kept apart so a km rescale keeps them). */
  gameKm?: number
  /** The daily session ("Sessão do dia") was finished on this day. */
  sessionDone?: boolean
  /** A whole exercise was finished on this day (a session, a lesson, a test, a practice round). */
  exerciseDone?: boolean
}

/** From this day on, a day needs real study to count for the streak (one card is not enough). */
export const STREAK_RULE_FROM = '2026-11-30'
/** Active study time (cards and practice) that makes a day count, without finishing the session. */
export const STREAK_MIN_SECONDS = 10 * 60
/** From this day on, a day needs both the minutes and a finished exercise (leaving a deck open doesn't count). */
export const STREAK_BOTH_FROM = '2026-12-01'

/**
 * A day counts for the streak with STREAK_MIN_SECONDS of active study (practice included) AND at
 * least one finished exercise. Older days keep the rule of their time, so nobody loses a streak
 * because of a change: before STREAK_RULE_FROM any study; until STREAK_BOTH_FROM either one.
 */
export const isStudyDay = (d: StudyDay) => {
  if (d.date < STREAK_RULE_FROM) return d.cardsReviewed > 0 || d.activeSeconds > 0 || (d.practiceAnswers ?? 0) > 0
  const finished = !!d.sessionDone || !!d.exerciseDone
  const minutes = d.activeSeconds >= STREAK_MIN_SECONDS
  return d.date < STREAK_BOTH_FROM ? finished || minutes : finished && minutes
}

export interface Reward {
  phaseId: string
  text: string
  claimedAt?: Date
}

export interface BossAttempt {
  id?: number
  phaseId: string
  at: Date
  correct: number
  total: number
  passed: boolean
  /** True while the test runs; a test left in the middle keeps it, and counts as a lost try. */
  unfinished?: boolean
  /** Written by a placement test, not a real try: a city it released (see game/released.ts) or the leg's customs, with the test's score. */
  skipped?: boolean
  /** With `skipped`: saved since 1.248, when a skipped city stopped counting as beaten. */
  released?: boolean
  /** With `skipped`: a city or a customs opened by the 🛂 visa of the other English trip (game/trips.ts): it paid no ⛽. */
  visa?: boolean
  /** A win made up by the trip simulator (developer mode). */
  simulated?: boolean
  /** The wrong answers, with their kind (city bosses and pack mini-bosses, from v1.27 on). */
  mistakes?: ExamMistake[]
  /** Tests in rounds (city bosses from B1 on): each round's result; the score is their average. Older tries had one part. */
  rounds?: RoundResult[]
  /** City bosses from B1 on: which of the city's conversations this try had (its index), so the next one is another. */
  talk?: number
  /**
   * Final Boss: the words of this try, in order (kept out of new tries for 24 h, and used to resume).
   * City bosses from B1 on: the words asked in both rounds, so the next try brings others.
   */
  senseIds?: string[]
  /** Final Boss: questions answered so far (a paused try resumes from here). */
  answered?: number
  /** Final Boss: paused at the half, can be resumed within 24 h of its start. */
  paused?: boolean
}

/** Spaced-repetition card for one IPA sound (Trilha de IPA). */
export interface IpaCard {
  /** Sound id from `src/ipa/sounds.ts`. */
  id: string
  fsrs: FsrsCard
  createdAt: Date
}

/** Spaced-repetition card for one item of the numbers trail (`num:numbers1:n13`). */
/** Where a practice answer came from, so one trail's km can be found (and taken back) exactly. */
export type PracticeSource = 'school' | 'ipa' | 'grammar' | 'numbers' | 'dictation' | 'workshop' | 'rival' | 'directions' | 'favorites' | 'whoami'

/** A word sense the traveler starred (⭐ Favoritos). */
export interface Favorite {
  senseId: string
  at: Date
}

/** A word the traveler marked with 🚨 ("tenho dificuldade"): it goes to the Oficina, first in line. */
export interface Struggle {
  senseId: string
  at: Date
}

/** One practice answer (anything outside the review cards): when, which trail, and the km it gave. */
export interface PracticeAnswer {
  id?: number
  at: Date
  source: PracticeSource
  /** The part of the trail, when there is one: a numbers stage (`numbers1`, `final`, `free`) or a dictation stage. */
  detail?: string
  km: number
}

export interface NumberCard {
  id: string
  fsrs: FsrsCard
  createdAt: Date
}

/** One answer in the IPA ear training, kept for statistics. */
export interface IpaReview {
  id?: number
  soundId: string
  at: Date
  /** 'hear' = heard a word, picked its sound; 'symbol' = saw the symbol, picked a word; 'pair' = minimal pair. */
  kind: 'hear' | 'symbol' | 'pair'
  correct: boolean
}

/** A memory hook the learner wrote for a word in the Oficina ("parece com…"). */
export interface Mnemonic {
  senseId: string
  text: string
  updatedAt: Date
}

/** An Autoescola lesson the learner has done: best score, and when it was first passed. */
export interface SchoolLesson {
  id: string
  best: number
  total: number
  passedAt?: Date
  /** Numbers trail: practice answers given in the stage (they unlock its mini boss). */
  trained?: number
  /** Oficina rival: the ten words of this challenge. */
  senseIds?: string[]
  /** 🕵️ Who am I? card (`whoami:<card id>`): when its best mark last counted (it can improve again 7 days later). */
  playedAt?: Date
}

/** One Oficina (reinforcement workshop) session, kept to know when to suggest the next one. */
export interface WorkshopSession {
  id?: number
  at: Date
  senseIds: string[]
  /** Sense ids the learner got right in the "produce the word" step. */
  produced: string[]
}

/** Something bought at the shop ("Parada no posto") with ⛽. Spent fuel is the sum of the costs. */
export interface Purchase {
  id?: number
  /** A pack id (`en:pack:sports`) or a shop item like `spare-tire`. */
  itemId: string
  cost: number
  at: Date
  /** Spare tire ("estepe") only: the missed day (`YYYY-MM-DD`) it covered, once used. */
  usedFor?: string
}

/** A duel the learner sent or answered (Duelo por link), kept for the history on the Caravana screen. */
export interface DuelRecord {
  id?: number
  duelId: string
  role: 'sent' | 'received'
  /** The challenger's name, for a duel the learner answered. */
  opponent?: string
  mine: number
  /** The challenger's score, for a duel the learner answered. */
  theirs?: number
  total: number
  at: Date
}

/** A dictation the learner did (in the daily session or in free practice). */
export interface DictationRecord {
  id?: number
  senseId: string
  text: string
  /** Share of the sentence's words right, from 0 to 1. */
  accuracy: number
  at: Date
  /** The dictation-trail stage it was practiced in (training rounds only). */
  stage?: string
}

/**
 * The learner's own pronunciation of a word or phrase, recorded with the microphone. Each sense
 * keeps its first recording (to see the progress) and the latest one (recording again replaces it).
 * Kept only on this device: audio is left out of the backup and the Drive sync.
 */
export interface Recording {
  /** `${senseId}#first` or `${senseId}#latest`. */
  id: string
  senseId: string
  slot: 'first' | 'latest'
  audio: Blob
  at: Date
}

/**
 * The learner's own picture for a card (a memory hook), one per sense, already cut to a small square.
 * Kept only on this device, like the recordings; a .zip in Ajustes takes the pictures to another one.
 */
export interface CardPicture {
  senseId: string
  image: Blob
  at: Date
}

export class WordTripDB extends Dexie {
  profile!: EntityTable<Profile, 'id'>
  settings!: EntityTable<Settings, 'id'>
  cards!: EntityTable<StudyCard, 'id'>
  reviews!: EntityTable<ReviewEntry, 'id'>
  explorer!: EntityTable<ExplorerEntry, 'id'>
  days!: EntityTable<StudyDay, 'date'>
  rewards!: EntityTable<Reward, 'phaseId'>
  bossAttempts!: EntityTable<BossAttempt, 'id'>
  detours!: EntityTable<Detour, 'id'>
  ipaCards!: EntityTable<IpaCard, 'id'>
  ipaReviews!: EntityTable<IpaReview, 'id'>
  mnemonics!: EntityTable<Mnemonic, 'senseId'>
  workshops!: EntityTable<WorkshopSession, 'id'>
  schoolLessons!: EntityTable<SchoolLesson, 'id'>
  purchases!: EntityTable<Purchase, 'id'>
  duels!: EntityTable<DuelRecord, 'id'>
  dictations!: EntityTable<DictationRecord, 'id'>
  recordings!: EntityTable<Recording, 'id'>
  cardPictures!: EntityTable<CardPicture, 'senseId'>
  numberCards!: EntityTable<NumberCard, 'id'>
  practiceLog!: EntityTable<PracticeAnswer, 'id'>
  favorites!: EntityTable<Favorite, 'senseId'>
  struggles!: EntityTable<Struggle, 'senseId'>
  customizations!: EntityTable<Customization, 'senseId'>

  constructor(name = 'wordtrip') {
    super(name)
    this.version(1).stores({
      profile: 'id',
      settings: 'id',
      cards: 'id, senseId, source, fsrs.due, fsrs.state',
      reviews: '++id, cardId, senseId, at',
      explorer: '++id, status, word, createdAt',
      days: 'date',
      rewards: 'phaseId',
      bossAttempts: '++id, phaseId, at',
    })
    this.version(2).stores({
      explorer: '++id, status, word, createdAt, detourId',
      detours: '++id, createdAt',
    })
    this.version(3).stores({
      ipaCards: 'id, fsrs.due',
      ipaReviews: '++id, soundId, at',
    })
    this.version(4).stores({
      mnemonics: 'senseId',
      workshops: '++id, at',
    })
    this.version(5).stores({
      schoolLessons: 'id',
    })
    this.version(6).stores({
      purchases: '++id, itemId, at',
    })
    this.version(7).stores({
      duels: '++id, duelId, at',
    })
    this.version(8).stores({
      dictations: '++id, senseId, at',
    })
    this.version(9).stores({
      recordings: 'id, senseId, at',
    })
    this.version(10).stores({
      numberCards: 'id, fsrs.due',
    })
    this.version(11).stores({
      practiceLog: '++id, source, at',
    })
    this.version(12).stores({
      favorites: 'senseId, at',
    })
    this.version(13).stores({
      struggles: 'senseId, at',
    })
    this.version(14).stores({
      customizations: 'senseId, markedAt',
    })
    this.version(15).stores({
      cardPictures: 'senseId, at',
    })
    // The Drive sync joins what two devices changed, so words, decks and songs remember when they changed.
    for (const table of [this.explorer, this.detours]) {
      table.hook('updating', (changes: object) => (Object.keys(changes).length && !('updatedAt' in changes) ? { updatedAt: new Date() } : undefined))
    }
  }
}

/** The learner's trip. */
export const MAIN_DB_NAME = 'wordtrip'
/** The developer mode's own test profile: nothing done there touches the real trip (docs/06). */
export const DEV_DB_NAME = 'wordtrip-dev'

/** The other languages have databases of their own (`wordtrip-es`): their trips never mix (docs/06). */
const dbNameOf = (language: LanguageCode) => (isDevMode() ? DEV_DB_NAME : MAIN_DB_NAME).replace(/^wordtrip/, language === 'en' ? 'wordtrip' : `wordtrip-${language}`)
export const DB_NAME = dbNameOf(LANGUAGE)

export const db = new WordTripDB(DB_NAME)

/** The languages with a trip on this device, the current one included (even during its setup). */
export async function startedLanguages(): Promise<LanguageCode[]> {
  const started: LanguageCode[] = [LANGUAGE]
  for (const language of (['en', 'es', 'fr', 'it'] as const).filter((l) => l !== LANGUAGE)) {
    if (!(await Dexie.exists(dbNameOf(language)))) continue
    const other = new WordTripDB(dbNameOf(language))
    try {
      if (await other.profile.count()) started.push(language)
    } finally {
      other.close()
    }
  }
  return started
}

/** Daily goals above this many minutes get the pomodoro offered (and on by default). */
export const POMODORO_GOAL_MINUTES = 30

/** The first pomodoro shipped on by default with 15/4 minutes; it is now the classic 25/5, off for short goals. */
const isFirstPomodoroDefault = (p: Settings['pomodoro']) =>
  p.enabled !== false && p.studyMinutes === 15 && p.breakMinutes === 4 && p.longBreakMinutes === 10 && p.cyclesBeforeLongBreak === 4

/** Remembers bosses that just opened, so a word slipping back later does not close them. */
export async function rememberOpenedBosses(phaseIds: string[]): Promise<void> {
  if (!phaseIds.length) return
  await db.transaction('rw', db.settings, async () => {
    const settings = await getSettings()
    const known = new Set(settings.openedBosses ?? [])
    if (phaseIds.every((id) => known.has(id))) return
    await db.settings.put({ ...settings, openedBosses: [...new Set([...known, ...phaseIds])] })
  })
}

export async function getSettings(): Promise<Settings> {
  // Spread over the defaults so settings saved by older versions get the newer fields.
  const settings = { ...DEFAULT_SETTINGS, ...(await db.settings.get('app')) }
  if (isFirstPomodoroDefault(settings.pomodoro)) {
    // The old 15-minute goal was never shown, so it moves to the new default too.
    if (settings.dailyGoalMinutes === 15) settings.dailyGoalMinutes = DEFAULT_SETTINGS.dailyGoalMinutes
    settings.pomodoro = { ...DEFAULT_SETTINGS.pomodoro, enabled: settings.dailyGoalMinutes > POMODORO_GOAL_MINUTES }
  }
  return settings
}
