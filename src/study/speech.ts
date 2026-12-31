import type { Accent } from '../db/db.ts'
import { COURSE, isFrench, isItalian } from '../language.ts'
import { waysOf, WAY_WORD } from '../numbers/ways.ts'

// Pronunciation with the browser's built-in voices (free and usually offline).

export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export type VoiceGender = 'female' | 'male'
export type VoiceGenders = Record<Accent, VoiceGender>
/** Defaults: an American woman and a British man, so the two accents also sound different. */
export const DEFAULT_VOICES: VoiceGenders = { US: 'female', UK: 'male' }
let genders: VoiceGenders = DEFAULT_VOICES

/** Called when the settings load or change. */
export function setVoiceGenders(next: VoiceGenders | undefined) {
  genders = next ?? DEFAULT_VOICES
}

// Browsers don't say a voice's gender, so it is guessed from the name of the common voices
// (Chrome, Edge/Windows, Android, iPhone/Mac). Android's Google voices only have codes
// (en-us-x-iom-local), so the known codes are listed too. Unknown names are left for the fallback.
const FEMALE = /-x-(sfg|iob|iog|tpc|tpf|gba|gbc|gbg)\b|female|woman|zira|aria|jenny|michelle|ana\b|emma|libby|sonia|maisie|hazel|susan|samantha|allison|ava|kate|serena|stephanie|karen|moira|tessa|victoria|nicky|joelle|zoe|fiona|martha|catherine|amy|paulina|m[oó]nica|dalia|sabina|helena|laura|elvira|paloma|marisol|ang[eé]lica/i
/** The French voices (France and Canada), looked up only in the French course. */
const FRENCH_FEMALE = /am[ée]lie|audrey|aur[ée]lie|marie|c[ée]line|julie|hortense|denise|eloise|[ée]lo[ïi]se|vivienne|sylvie|caroline|chantal|virginie|brigitte/i
const FRENCH_MALE = /nicolas|henri|jean|antoine|thierry|claude|paul\b|jacques|guillaume/i
/** The Italian voices, looked up only in the Italian course. */
const ITALIAN_FEMALE = /alice|federica|paola|elsa|isabella|carla|bianca|fiamma/i
const ITALIAN_MALE = /luca|cosimo|giuseppe|marcello|benigno|lorenzo/i
const MALE = /-x-(iol|iom|tpd|gbb|gbd|rjs)\b|\bmale|\bman\b|david|mark|guy|eric|christopher|roger|steffan|ryan|thomas|george|alex\b|daniel|arthur|oliver|fred|aaron|tom\b|rishi|gordon|lee\b|evan|nathan|reed|rocko|grandpa|jorge|juan|[aá]lvaro|pablo|ra[uú]l|diego|carlos/i

const isFemale = (v: SpeechSynthesisVoice) => FEMALE.test(v.name) || (isFrench && FRENCH_FEMALE.test(v.name)) || (isItalian && ITALIAN_FEMALE.test(v.name))
const isMale = (v: SpeechSynthesisVoice) => !isFemale(v) && (MALE.test(v.name) || (isFrench && FRENCH_MALE.test(v.name)) || (isItalian && ITALIAN_MALE.test(v.name)))

/** The voice for an accent, of the chosen gender when one can be found. */
export function pickVoice(voices: SpeechSynthesisVoice[], lang: string, gender: VoiceGender): SpeechSynthesisVoice | undefined {
  const same = voices.filter((v) => v.lang.replace('_', '-') === lang)
  return same.find(gender === 'female' ? isFemale : isMale) ?? same[0]
}

/**
 * The language tag of an accent: the first one the device has a voice for (Latin American Spanish
 * comes as es-MX, es-US or es-419, depending on the device).
 */
function langOf(accent: Accent): string {
  const { tags } = COURSE.accents[accent]
  if (tags.length === 1) return tags[0]
  const has = new Set(window.speechSynthesis.getVoices().map((v) => v.lang.replace('_', '-')))
  return tags.find((t) => has.has(t)) ?? tags[0]
}

const voiceFor = (accent: Accent, lang: string) => pickVoice(window.speechSynthesis.getVoices(), lang, genders[accent])

/** For Ajustes: which voice an accent uses now, and whether it has the chosen gender. */
export function voiceInUse(accent: Accent): { name: string; matched: boolean } | null {
  if (!canSpeak()) return null
  const lang = langOf(accent)
  const voice = voiceFor(accent, lang)
  if (!voice) return null
  const matched = genders[accent] === 'female' ? isFemale(voice) : isMale(voice)
  return { name: voice.name, matched }
}

/** Speaking rates: normal (slightly slower than native) and slow. */
export const RATE = { normal: 0.9, slow: 0.5 } as const

/** The second speed (Ajustes → Velocidade da fala): 🐢 when slower than 1, 🐆 when faster. */
export const SECOND_RATE = { min: 0.3, max: 2, step: 0.05 } as const
let secondRate: number = RATE.slow
export function setSecondRate(rate: number | undefined) {
  secondRate = rate ?? RATE.slow
}
export const secondIcon = (rate = secondRate) => (rate > 1 ? '🐆' : '🐢')
export const secondLabel = (rate = secondRate) => (rate > 1 ? 'Rápido' : 'Devagar')

/**
 * Words spelled the same with two pronunciations (heteronyms). Alone, the browser voice always
 * picks one of them (live = /laɪv/, read = /riːd/), so when the IPA says it is the other one we
 * send it a spelling it reads right. In a sentence the voice gets it right by itself.
 */
const RESPELL: { word: string; ipa: RegExp; say: string }[] = [
  { word: 'live', ipa: /^lɪv$/, say: 'liv' },
  { word: 'lives', ipa: /^lɪvz$/, say: 'livs' },
  { word: 'read', ipa: /^r[eɛ]d$/, say: 'red' },
  { word: 'lead', ipa: /^l[eɛ]d$/, say: 'led' },
  { word: 'tear', ipa: /^t[eɛ](ə)?r?$/, say: 'tare' },
  { word: 'wind', ipa: /^waɪnd$/, say: 'wined' },
  { word: 'wound', ipa: /^wuːnd$/, say: 'woond' },
  { word: 'bow', ipa: /^baʊ$/, say: 'bough' },
]

/** What to hand the voice for a word with this IPA (the word itself unless it is a heteronym). */
export function sayAs(text: string, ipa?: string): string {
  if (!ipa) return text
  const clean = ipa.replace(/[ˈˌ/]/g, '').trim()
  const hit = RESPELL.find((r) => r.word === text.trim().toLowerCase() && r.ipa.test(clean))
  return hit ? hit.say : text
}

/**
 * Text as the voice should read it. "a.m." and "p.m." are sent as letters ("A M"): with the dots,
 * many voices stop as if the sentence ended ("seven a. … m."). Words in capitals ("the LORD", an EXIT
 * sign) go in small letters, or the voice spells them; real acronyms (CNN, ATM) stay as they are.
 */
const CAPITALS = /\b(?:LORD|GOD|I AM(?: WHO I AM)?|EXIT|STOP|SALE|PUSH|PULL|ALTO|PARE)\b/g

export function speakable(text: string): string {
  return text
    .replace(CAPITALS, (words) => (words === 'I AM' || words.startsWith('I AM ') ? words.toLowerCase().replace(/\bi\b/g, 'I') : words[0] + words.slice(1).toLowerCase()))
    .replace(/\b([ap])\.\s?m\.?(?=\W|$)/gi, (_, l: string) => `${l.toUpperCase()} M`)
}

/** What to read, line by line, and how. */
interface Script {
  lines: string[]
  lang: string
  voice?: SpeechSynthesisVoice
  rate: number
  /** Called as each line starts and when the last one ends (a conversation, which can pause). */
  onLine?: (line: number) => void
  onEnd?: () => void
}

/** How long to wait for the browser to list its voices, and for the first sound of a line. */
const VOICES_WAIT = 800
const START_WAIT = 3000

// The browser lists its voices late the first time (and again after the course changes language).
// Asking at startup makes them ready before the first tap.
if (canSpeak()) window.speechSynthesis.getVoices()

/** Runs when the voices are listed; right away when they already are, and at most after VOICES_WAIT. */
function whenVoicesReady(run: () => void) {
  const synth = window.speechSynthesis
  if (synth.getVoices().length > 0) return run()
  let done = false
  const go = () => {
    if (done) return
    done = true
    synth.removeEventListener('voiceschanged', go)
    run()
  }
  synth.addEventListener('voiceschanged', go)
  window.setTimeout(go, VOICES_WAIT)
}

/** A voice to try after another one failed: same language, better one that lives in the device. */
export function otherVoice(voices: SpeechSynthesisVoice[], lang: string, failed?: SpeechSynthesisVoice): SpeechSynthesisVoice | undefined {
  const code = (v: SpeechSynthesisVoice) => v.lang.slice(0, 2)
  const rest = voices.filter((v) => v !== failed && code(v) === lang.slice(0, 2))
  return rest.find((v) => v.localService) ?? rest[0]
}

/** Each request to speak has a number, so an old one never talks over (or retries after) a new one. */
let request = 0
/** Kept while they are read: some browsers forget an utterance nobody holds and stop in silence. */
let reading: SpeechSynthesisUtterance[] = []

/** Reads the script. When the first line makes no sound (a voice still downloading), tries once more with another voice. */
function read(script: Script, id: number, retry: boolean) {
  const synth = window.speechSynthesis
  if (synth.speaking || synth.pending) synth.cancel()
  reading = script.lines.map((line) => {
    const utterance = new SpeechSynthesisUtterance(line)
    utterance.lang = script.voice?.lang.replace('_', '-') ?? script.lang
    utterance.rate = script.rate
    if (script.voice) utterance.voice = script.voice
    return utterance
  })
  reading.forEach((utterance, i) => {
    utterance.onstart = () => { if (id === request) script.onLine?.(i) }
  })
  reading[reading.length - 1].onend = () => { if (id === request) script.onEnd?.() }
  if (retry) {
    const again = () => {
      window.clearTimeout(silence)
      if (id !== request) return
      retry = false
      synth.cancel()
      read({ ...script, voice: otherVoice(synth.getVoices(), script.lang, script.voice) ?? script.voice }, id, false)
    }
    const silence = window.setTimeout(again, START_WAIT)
    reading[0].onstart = () => {
      window.clearTimeout(silence)
      if (id === request) script.onLine?.(0)
    }
    reading[0].onerror = (e) => {
      if (e.error === 'interrupted' || e.error === 'canceled') window.clearTimeout(silence)
      else if (retry) again()
    }
  }
  for (const utterance of reading) synth.speak(utterance)
}

/** Everything the app says goes through here. */
function say(lines: string[], slow: boolean, pick: () => { lang: string; voice?: SpeechSynthesisVoice }, follow?: Pick<Script, 'onLine' | 'onEnd'>) {
  if (!canSpeak() || lines.length === 0) return
  // Any other sound takes the place of the conversation being read.
  if (!follow) setTalk(null)
  const id = ++request
  whenVoicesReady(() => {
    if (id === request) read({ lines: lines.map(speakable), ...pick(), rate: slow ? secondRate : RATE.normal, ...follow }, id, true)
  })
}

const inAccent = (accent: Accent) => () => {
  const lang = langOf(accent)
  return { lang, voice: voiceFor(accent, lang) }
}

/** Speaks a text; for a single word, pass its IPA so heteronyms like live /lɪv/ come out right. */
export function speak(text: string, accent: Accent = 'US', slow = false, ipa?: string): void {
  say([sayAs(text, ipa)], slow, inAccent(accent))
}

/** Speaks American English in any course: the English word on a Spanish card. */
export function speakEnglish(text: string, slow = false): void {
  say([text], slow, () => ({ lang: 'en-US', voice: pickVoice(window.speechSynthesis.getVoices(), 'en-US', genders.US) }))
}

/** The conversation being read aloud: `at` is the line it is on, where a pause picks up again. */
interface Talk { lines: string[]; accent: Accent; at: number; paused: boolean }
let talk: Talk | null = null
const talkListeners = new Set<() => void>()

function setTalk(next: Talk | null) {
  if (talk === next) return
  talk = next
  talkListeners.forEach((l) => l())
}

export function subscribeTalk(listener: () => void) {
  talkListeners.add(listener)
  return () => { talkListeners.delete(listener) }
}
export const talkState = (): 'playing' | 'paused' | 'stopped' => (!talk ? 'stopped' : talk.paused ? 'paused' : 'playing')

/** Silences the voice at once (and any request still waiting for it). */
function hush() {
  request++
  if (canSpeak()) window.speechSynthesis.cancel()
}

/** Reads several lines one after the other (a whole conversation), from the line `from`. */
export function playTalk(lines: string[], accent: Accent = 'US', from = 0): void {
  if (!canSpeak() || lines.length === 0) return
  setTalk({ lines, accent, at: from, paused: false })
  say(lines.slice(from), false, inAccent(accent), {
    onLine: (i) => { if (talk) talk.at = from + i },
    onEnd: () => setTalk(null),
  })
}

/** Pauses by stopping: the browsers' own pause doesn't work on Android. The line cut short is read again. */
export function pauseTalk(): void {
  if (!talk || talk.paused) return
  hush()
  setTalk({ ...talk, paused: true })
}

export function resumeTalk(): void {
  if (talk?.paused) playTalk(talk.lines, talk.accent, talk.at)
}

/** Stops the conversation; other sounds go on. */
export function stopTalk(): void {
  if (!talk) return
  hush()
  setTalk(null)
}

/**
 * Reads the ways of saying something ("one thousand, or a thousand") with a clear pause around
 * "or": each part is its own utterance, so a beginner doesn't hear "or" as part of the number.
 */
export function speakWays(words: string, accent: Accent = 'US', slow = false): void {
  say(waysOf(words).flatMap((way, i) => (i ? [WAY_WORD, way] : [way])), slow, inAccent(accent))
}
