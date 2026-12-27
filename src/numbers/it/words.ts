import { MONTHS_PT, type Unit } from '../words.ts'

// Turns numbers, times, prices, dates and measures into spoken Italian. The functions have the
// names and shapes of the English ones (../words.ts), so the practice generators use either.
// The course has one accent, so the last argument of the English functions changes nothing here.

const ONES = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici',
  'diciassette', 'diciotto', 'diciannove']
const TENS = ['', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta']

/** 21 → "ventuno", 23 → "ventitré", 28 → "ventotto": the ten loses its vowel before uno and otto. */
function belowHundred(n: number): string {
  if (n < 20) return ONES[n]
  const [ten, rest] = [TENS[Math.floor(n / 10)], n % 10]
  if (!rest) return ten
  if (rest === 3) return `${ten}tré`
  return (rest === 1 || rest === 8 ? ten.slice(0, -1) : ten) + ONES[rest]
}

/** 101 → "centouno", 180 → "centottanta": cento loses its o only before otto and ottanta. */
function belowThousand(n: number): string {
  const hundreds = Math.floor(n / 100)
  const rest = n % 100
  if (!hundreds) return belowHundred(rest)
  const head = `${hundreds === 1 ? '' : ONES[hundreds]}cento`
  if (!rest) return head
  if (rest === 3) return `${head}tré`
  const tail = belowHundred(rest)
  return (tail.startsWith('ott') ? head.slice(0, -1) : head) + tail
}

function belowMillion(n: number): string {
  const thousands = Math.floor(n / 1000)
  const rest = n % 1000
  if (!thousands) return belowThousand(rest)
  // ventuno + mila → ventunomila; ventitré + mila → ventitremila.
  const head = thousands === 1 ? 'mille' : `${belowThousand(thousands).replace(/é$/, 'e')}mila`
  return rest ? head + (rest === 3 ? 'tré' : belowThousand(rest)) : head
}

const SCALES = [[1_000_000_000_000, 'bilione', 'bilioni'], [1_000_000_000, 'miliardo', 'miliardi'], [1_000_000, 'milione', 'milioni']] as const

/** uno loses its o before a noun: un euro, ventun giorni. */
const beforeNoun = (words: string) => words.replace(/uno$/, 'un')

/**
 * 1250 → "milleduecentocinquanta"; 1,000,000,000 → "un miliardo" (an Italian "bilione" is a
 * million millions, the Brazilian "trilhão").
 */
export function numberToItalian(n: number): string {
  if (!Number.isInteger(n) || n < 0) throw new Error(`Unsupported number: ${n}`)
  const parts: string[] = []
  let rest = n
  for (const [size, one, many] of SCALES) {
    const count = Math.floor(rest / size)
    if (count) parts.push(`${beforeNoun(belowMillion(count))} ${count === 1 ? one : many}`)
    rest %= size
  }
  if (rest || !parts.length) parts.push(belowMillion(rest))
  return parts.join(' e ')
}

/** Before a noun: un euro, una tonnellata, ventun metri. */
export const countToItalian = (n: number, feminine = false): string => (n === 1 && feminine ? 'una' : beforeNoun(numberToItalian(n)))

/** Like the English function: the accent changes nothing in a plain number. */
export const numberToWords = (n: number, _uk = false) => numberToItalian(n)

/** Digits as in Brazil: 1.250 and 3,25. */
export const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '.')

/** Years are plain numbers: 1985 → "millenovecentottantacinque". */
export const yearToWords = (year: number, _uk = false) => numberToItalian(year)

/** 1 → "l'una", 12 → "mezzogiorno", 21 → "le ventuno". */
const hourWords = (h: number) => (h === 12 ? 'mezzogiorno' : h === 0 ? 'mezzanotte' : h === 1 ? "l'una" : `le ${numberToItalian(h)}`)

/** 7:45 → "le sette e quarantacinque" and "le otto meno un quarto"; 12:30 → "le dodici e trenta" and "mezzogiorno e mezzo". */
export function timeToWords(hours: number, minutes: number, _uk = false): { digital: string; traditional: string } {
  const hour = hourWords(hours)
  if (minutes === 0) return { digital: hour, traditional: hour }
  const said = minutes === 1 ? 'un minuto' : numberToItalian(minutes)
  const digital = `${hours === 12 ? 'le dodici' : hour} e ${said}`
  const left = 60 - minutes
  let traditional: string
  if (minutes === 15) traditional = `${hour} e un quarto`
  else if (minutes === 30) traditional = `${hour} e mezz${hours === 12 ? 'o' : 'a'}`
  else if (minutes < 30) traditional = `${hour} e ${said}`
  else {
    const next = hourWords(hours === 23 ? 0 : hours === 12 ? 1 : hours + 1)
    traditional = `${next} meno ${left === 15 ? 'un quarto' : left === 1 ? 'un minuto' : numberToItalian(left)}`
  }
  return { digital, traditional }
}

/** "Sono le sette e mezza.", "È l'una.", "È mezzogiorno." */
export const itIs = (time: string) => `${time.startsWith('le ') ? 'Sono' : 'È'} ${time}.`

export const formatTime = (hours: number, minutes: number): string => `${hours}:${String(minutes).padStart(2, '0')}`

/** Before euro, which never changes: un euro, ventun euro, un milione di euro. */
const euros = (whole: number) => `${countToItalian(whole)}${whole >= 1_000_000 && whole % 1_000_000 === 0 ? ' di' : ''} euro`

/** 12,50 → "dodici euro e cinquanta centesimi". */
export function priceToWords(cents: number, _uk = false): string {
  const whole = Math.floor(cents / 100)
  const rest = cents % 100
  const small = `${countToItalian(rest)} centesim${rest === 1 ? 'o' : 'i'}`
  if (!whole && rest) return small
  return euros(whole) + (rest ? ` e ${small}` : '')
}

/** The everyday way: 12,50 → "dodici euro e cinquanta". */
export function casualPrice(cents: number, _uk = false): string {
  const whole = Math.floor(cents / 100)
  const rest = cents % 100
  return euros(whole) + (rest ? ` e ${numberToItalian(rest)}` : '')
}

/** "12,50 €"; whole amounts of 1.000 or more drop the ",00". */
export function formatPrice(cents: number, _uk = false): string {
  const whole = Math.floor(cents / 100)
  const amount = formatNumber(whole) + (cents % 100 === 0 && whole >= 1000 ? '' : `,${String(cents % 100).padStart(2, '0')}`)
  return `${amount}\u00a0€`
}

export const MONTHS = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre']
export { MONTHS_PT }

/** month is 0–11: "il tre marzo", without "di"; "il primo maggio"; "l'otto marzo". */
export function dateToWords(month: number, day: number, _uk = false): string {
  const said = day === 1 ? 'primo' : numberToItalian(day)
  return `${/^[aeiou]/.test(said) ? "l'" : 'il '}${said} ${MONTHS[month]}`
}

export const UNITS: (Unit & { feminine?: boolean })[] = [
  { symbol: 'km', singular: 'chilometro', plural: 'chilometri', pt: 'quilômetro' },
  { symbol: 'm', singular: 'metro', plural: 'metri', pt: 'metro' },
  { symbol: 'cm', singular: 'centimetro', plural: 'centimetri', pt: 'centímetro' },
  { symbol: 'kg', singular: 'chilo', plural: 'chili', pt: 'quilo' },
  { symbol: 'g', singular: 'grammo', plural: 'grammi', pt: 'grama' },
  { symbol: 'L', singular: 'litro', plural: 'litri', pt: 'litro' },
  { symbol: '°C', singular: 'grado', plural: 'gradi', pt: 'grau' },
  { symbol: 'mm', singular: 'millimetro', plural: 'millimetri', pt: 'milímetro' },
  { symbol: 'ml', singular: 'millilitro', plural: 'millilitri', pt: 'mililitro' },
  { symbol: 'm²', singular: 'metro quadrato', plural: 'metri quadrati', pt: 'metro quadrado' },
  { symbol: 'ha', singular: 'ettaro', plural: 'ettari', pt: 'hectare' },
  { symbol: 'hg', singular: 'etto', plural: 'etti', pt: '100 gramas (a medida da feira)' },
  { symbol: 't', singular: 'tonnellata', plural: 'tonnellate', pt: 'tonelada', feminine: true },
]

/** (21, km) → "ventun chilometri"; (1, t) → "una tonnellata". */
export function measureToWords(amount: number, unit: Unit & { feminine?: boolean }, _uk = false): string {
  return `${countToItalian(amount, unit.feminine)} ${amount === 1 ? unit.singular : unit.plural}`
}

export const OPERATIONS = [
  { symbol: '+', words: 'più' },
  { symbol: '−', words: 'meno' },
  { symbol: '×', words: 'per' },
  { symbol: '÷', words: 'diviso' },
] as const

/** "due più due fa quattro". */
export const equalsWords = (said: string, result: number) => `${said} fa ${numberToItalian(result)}`
