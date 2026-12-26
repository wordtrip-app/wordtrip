import { MONTHS_PT, type Unit } from '../words.ts'

// Turns numbers, times, prices, dates and measures into spoken French. The functions have the
// names and shapes of the English ones (../words.ts), so the practice generators use either.
// `quebec` switches to Quebec, where the money changes: dollars and cents instead of euros.

const ONES = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize',
  'dix-sept', 'dix-huit', 'dix-neuf']
const TENS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante']

/** 71 → "soixante et onze", 80 → "quatre-vingts", 81 → "quatre-vingt-un", 95 → "quatre-vingt-quinze". */
function belowHundred(n: number): string {
  if (n < 20) return ONES[n]
  if (n === 80) return 'quatre-vingts'
  if (n > 80) return `quatre-vingt-${ONES[n - 80]}`
  const ten = Math.min(Math.floor(n / 10), 6)
  const rest = n - ten * 10
  if (!rest) return TENS[ten]
  return rest === 1 || rest === 11 ? `${TENS[ten]} et ${ONES[rest]}` : `${TENS[ten]}-${ONES[rest]}`
}

function belowThousand(n: number): string {
  const hundreds = Math.floor(n / 100)
  const rest = n % 100
  if (!hundreds) return belowHundred(rest)
  const head = hundreds === 1 ? 'cent' : `${ONES[hundreds]} cent${rest ? '' : 's'}`
  return rest ? `${head} ${belowHundred(rest)}` : head
}

/** cent and vingt lose the s before mille: deux cent mille, quatre-vingt mille. */
const beforeMille = (words: string) => words.replace(/(cent|vingt)s$/, '$1')

function belowMillion(n: number): string {
  const thousands = Math.floor(n / 1000)
  const rest = n % 1000
  if (!thousands) return belowThousand(rest)
  const head = thousands === 1 ? 'mille' : `${beforeMille(belowThousand(thousands))} mille`
  return rest ? `${head} ${belowThousand(rest)}` : head
}

const SCALES = [[1_000_000_000_000, 'billion'], [1_000_000_000, 'milliard'], [1_000_000, 'million']] as const

/**
 * 1250 → "mille deux cent cinquante"; 1,000,000,000 → "un milliard" (a French "billion" is a
 * million millions, the Brazilian "trilhão"). Before a feminine noun, un becomes une.
 */
export function numberToFrench(n: number, feminine = false): string {
  if (!Number.isInteger(n) || n < 0) throw new Error(`Unsupported number: ${n}`)
  const parts: string[] = []
  let rest = n
  for (const [size, name] of SCALES) {
    const count = Math.floor(rest / size)
    if (count) parts.push(`${belowMillion(count)} ${name}${count === 1 ? '' : 's'}`)
    rest %= size
  }
  if (rest || !parts.length) parts.push(belowMillion(rest))
  const words = parts.join(' ')
  return feminine ? words.replace(/\bun$/, 'une') : words
}

/** Like the English function: the accent changes nothing in a plain number. */
export const numberToWords = (n: number, _quebec = false) => numberToFrench(n)

/** Digits as in France: 1 250 and 3,25 (a space that doesn't break the line). */
export const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0')

/** Years are plain numbers: 1985 → "mille neuf cent quatre-vingt-cinq". */
export const yearToWords = (year: number, _quebec = false) => numberToFrench(year)

/** 1 → "une heure", 12 → "midi", 21 → "vingt et une heures". */
const hourWords = (h: number) => (h === 12 ? 'midi' : h === 0 ? 'minuit' : `${numberToFrench(h, true)} heure${h === 1 ? '' : 's'}`)

/** 7:45 → "sept heures quarante-cinq" and "huit heures moins le quart"; 12:30 → "midi trente" and "midi et demi". */
export function timeToWords(hours: number, minutes: number, _quebec = false): { digital: string; traditional: string } {
  const hour = hourWords(hours)
  if (minutes === 0) return { digital: hour, traditional: hour }
  const digital = `${hour} ${numberToFrench(minutes, true)}`
  const left = 60 - minutes
  let traditional: string
  if (minutes === 15) traditional = `${hour} et quart`
  else if (minutes === 30) traditional = `${hour} et demi${hours === 12 || hours === 0 ? '' : 'e'}`
  else if (minutes < 30) traditional = digital
  else {
    const next = hourWords(hours === 23 ? 0 : hours === 12 ? 1 : hours + 1)
    traditional = `${next} moins ${left === 15 ? 'le quart' : numberToFrench(left, true)}`
  }
  return { digital, traditional }
}

/** "Il est une heure et demie." */
export const itIs = (time: string) => `Il est ${time}.`

export const formatTime = (hours: number, minutes: number): string => `${hours}:${String(minutes).padStart(2, '0')}`

/** Before euros: un million d'euros, but mille euros. */
const joinMoney = (words: string, unit: string) =>
  `${words}${/(?:million|milliard)s?$/.test(words) ? (/^e/.test(unit) ? " d'" : ' de ') : ' '}${unit}`

/** 12,50 → "douze euros et cinquante centimes" (France) or "douze dollars et cinquante cents" (Quebec). */
export function priceToWords(cents: number, quebec = false): string {
  const whole = Math.floor(cents / 100)
  const rest = cents % 100
  const unit = `${quebec ? 'dollar' : 'euro'}${whole > 1 ? 's' : ''}`
  const small = `${numberToFrench(rest)} ${quebec ? 'cent' : 'centime'}${rest > 1 ? 's' : ''}`
  if (!whole && rest) return small
  return joinMoney(numberToFrench(whole), unit) + (rest ? ` et ${small}` : '')
}

/** The everyday way: 12,50 → "douze euros cinquante" (France) or "douze et cinquante" (Quebec). */
export function casualPrice(cents: number, quebec = false): string {
  const whole = Math.floor(cents / 100)
  const rest = cents % 100
  if (quebec) return numberToFrench(whole) + (rest ? ` et ${numberToFrench(rest)}` : '')
  return `${joinMoney(numberToFrench(whole), `euro${whole > 1 ? 's' : ''}`)}${rest ? ` ${numberToFrench(rest)}` : ''}`
}

/** "12,50 €" in France, "12,50 $" in Quebec; whole amounts of 1 000 or more drop the ",00". */
export function formatPrice(cents: number, quebec = false): string {
  const whole = Math.floor(cents / 100)
  const amount = formatNumber(whole) + (cents % 100 === 0 && whole >= 1000 ? '' : `,${String(cents % 100).padStart(2, '0')}`)
  return `${amount}\u00a0${quebec ? '$' : '€'}`
}

export const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
export { MONTHS_PT }

/** month is 0–11: "le trois mars", without "de"; only day 1 is an ordinal: "le premier mai". */
export const dateToWords = (month: number, day: number, _quebec = false) => `le ${day === 1 ? 'premier' : numberToFrench(day)} ${MONTHS[month]}`

export const UNITS: (Unit & { feminine?: boolean })[] = [
  { symbol: 'km', singular: 'kilomètre', plural: 'kilomètres', pt: 'quilômetro' },
  { symbol: 'm', singular: 'mètre', plural: 'mètres', pt: 'metro' },
  { symbol: 'cm', singular: 'centimètre', plural: 'centimètres', pt: 'centímetro' },
  { symbol: 'kg', singular: 'kilo', plural: 'kilos', pt: 'quilo' },
  { symbol: 'g', singular: 'gramme', plural: 'grammes', pt: 'grama' },
  { symbol: 'L', singular: 'litre', plural: 'litres', pt: 'litro' },
  { symbol: '°C', singular: 'degré', plural: 'degrés', pt: 'grau' },
  { symbol: 'mm', singular: 'millimètre', plural: 'millimètres', pt: 'milímetro' },
  { symbol: 'ml', singular: 'millilitre', plural: 'millilitres', pt: 'mililitro' },
  { symbol: 'm²', singular: 'mètre carré', plural: 'mètres carrés', pt: 'metro quadrado' },
  { symbol: 'ha', singular: 'hectare', plural: 'hectares', pt: 'hectare' },
  { symbol: 'lb', singular: 'livre', plural: 'livres', pt: 'libra (na França, meio quilo; no Quebec, uns 450 g)', feminine: true },
  { symbol: 't', singular: 'tonne', plural: 'tonnes', pt: 'tonelada', feminine: true },
]

/** (21, km) → "vingt et un kilomètres"; (21, t) → "vingt et une tonnes". */
export function measureToWords(amount: number, unit: Unit & { feminine?: boolean }, _quebec = false): string {
  return `${numberToFrench(amount, unit.feminine)} ${amount < 2 ? unit.singular : unit.plural}`
}

export const OPERATIONS = [
  { symbol: '+', words: 'plus' },
  { symbol: '−', words: 'moins' },
  { symbol: '×', words: 'fois' },
  { symbol: '÷', words: 'divisé par' },
] as const

/** "deux plus deux égale quatre". */
export const equalsWords = (said: string, result: number) => `${said} égale ${numberToFrench(result)}`
