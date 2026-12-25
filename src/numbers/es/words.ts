import { MONTHS_PT, type Unit } from '../words.ts'

// Turns numbers, times, prices, dates and measures into spoken Spanish. The functions have the
// names and shapes of the English ones (../words.ts), so the practice generators use either.
// `spain` switches to Spain: euros, "menos cuarto" and "uno de enero".

const ONES = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
  'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis',
  'veintisiete', 'veintiocho', 'veintinueve']
const TENS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa']
const HUNDREDS = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos']

/** Counting (uno), before a masculine noun (veintiún días) or before a feminine one (doscientas una personas). */
export type NumberGender = 'alone' | 'masculine' | 'feminine'

function belowThousand(n: number): string {
  if (n === 100) return 'cien'
  if (n < 30) return ONES[n]
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? ` y ${ONES[n % 10]}` : '')
  return HUNDREDS[Math.floor(n / 100)] + (n % 100 ? ` ${belowThousand(n % 100)}` : '')
}

/** "veintiuno" → "veintiún", "treinta y uno" → "treinta y un". */
const shorten = (words: string) => words.replace(/veintiuno$/, 'veintiún').replace(/\buno$/, 'un')

function belowMillion(n: number): string {
  const thousands = Math.floor(n / 1000)
  const rest = n % 1000
  if (!thousands) return belowThousand(rest)
  const head = thousands === 1 ? 'mil' : `${shorten(belowThousand(thousands))} mil`
  return rest ? `${head} ${belowThousand(rest)}` : head
}

/**
 * 1250 → "mil doscientos cincuenta"; 1,000,000,000 → "mil millones" (a Spanish "billón" is a
 * million millions, the Brazilian "trilhão").
 */
export function numberToSpanish(n: number, gender: NumberGender = 'alone'): string {
  if (!Number.isInteger(n) || n < 0) throw new Error(`Unsupported number: ${n}`)
  const parts: string[] = []
  let rest = n
  for (const [size, one, many] of [[1_000_000_000_000, 'un billón', 'billones'], [1_000_000, 'un millón', 'millones']] as const) {
    const count = Math.floor(rest / size)
    if (count) parts.push(count === 1 ? one : `${shorten(belowMillion(count))} ${many}`)
    rest %= size
  }
  if (rest || !parts.length) parts.push(belowMillion(rest))
  const words = parts.join(' ')
  if (gender === 'masculine') return shorten(words)
  if (gender === 'feminine') return words.replace(/cientos\b/g, 'cientas').replace(/quinientos\b/g, 'quinientas').replace(/uno$/, 'una')
  return words
}

/** Like the English function: the accent changes nothing in a plain number. */
export const numberToWords = (n: number, _spain = false) => numberToSpanish(n)

/** Digits as in Brazil and most of South America: 1.250 and 3,25 (Mexico writes 1,250 and 3.25). */
export const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, '.')

/** Years are plain numbers: 1985 → "mil novecientos ochenta y cinco". */
export const yearToWords = (year: number, _spain = false) => numberToSpanish(year)

const hourWords = (h: number) => {
  const twelve = h % 12 === 0 ? 12 : h % 12
  return twelve === 1 ? 'la una' : `las ${ONES[twelve]}`
}

/** "las siete cuarenta y cinco" and "las ocho menos cuarto" (Spain) or "un cuarto para las ocho" (Latin America). */
export function timeToWords(hours: number, minutes: number, spain = false): { digital: string; traditional: string } {
  const hour = hourWords(hours)
  const next = hourWords(hours + 1)
  if (minutes === 0) return { digital: `${hour} en punto`, traditional: `${hour} en punto` }
  const digital = `${hour} ${belowThousand(minutes)}`
  const left = 60 - minutes
  let traditional: string
  if (minutes === 15) traditional = `${hour} y cuarto`
  else if (minutes === 30) traditional = `${hour} y media`
  else if (minutes < 30) traditional = `${hour} y ${belowThousand(minutes)}`
  else if (spain) traditional = `${next} menos ${left === 15 ? 'cuarto' : belowThousand(left)}`
  else traditional = `${left === 15 ? 'un cuarto' : belowThousand(left)} para ${next}`
  return { digital, traditional }
}

/** "Es la una y media", "Es un cuarto para las dos", but "Son las dos". */
export const itIs = (time: string) => `${/^(la una|un cuarto|mediodía|medianoche)\b/.test(time) ? 'Es' : 'Son'} ${time}.`

export function formatTime(hours: number, minutes: number): string {
  const twelve = hours % 12 === 0 ? 12 : hours % 12
  return `${twelve}:${String(minutes).padStart(2, '0')}`
}

/** 12,50 → "doce pesos con cincuenta centavos" (Latin America) or "doce euros con cincuenta céntimos" (Spain). */
export function priceToWords(cents: number, spain = false): string {
  const whole = Math.floor(cents / 100)
  const rest = cents % 100
  const unit = `${/00000000$/.test(String(cents)) && whole ? 'de ' : ''}${spain ? 'euro' : 'peso'}${whole === 1 ? '' : 's'}`
  const small = `${spain ? 'céntimo' : 'centavo'}${rest === 1 ? '' : 's'}`
  const money = (n: number) => numberToSpanish(n, 'masculine')
  if (!whole && rest) return `${money(rest)} ${small}`
  return `${money(whole)} ${unit}${rest ? ` con ${money(rest)} ${small}` : ''}`
}

/** The everyday way, without the currency: 12,50 → "doce con cincuenta". */
export function casualPrice(cents: number): string {
  const whole = numberToSpanish(Math.floor(cents / 100))
  return cents % 100 ? `${whole} con ${belowThousand(cents % 100)}` : whole
}

/** "$12,50" in pesos, "12,50 €" in Spain; whole amounts of 1.000 or more drop the ",00". */
export function formatPrice(cents: number, spain = false): string {
  const whole = Math.floor(cents / 100)
  const amount = formatNumber(whole) + (cents % 100 === 0 && whole >= 1000 ? '' : `,${String(cents % 100).padStart(2, '0')}`)
  return spain ? `${amount} €` : `$${amount}`
}

export const MONTHS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
export { MONTHS_PT }

/** month is 0–11: "el tres de marzo"; day 1 is "el primero" in Latin America and "el uno" in Spain. */
export const dateToWords = (month: number, day: number, spain = false) => `el ${day === 1 && !spain ? 'primero' : numberToSpanish(day)} de ${MONTHS[month]}`

export const UNITS: (Unit & { feminine?: boolean })[] = [
  { symbol: 'km', singular: 'kilómetro', plural: 'kilómetros', pt: 'quilômetro' },
  { symbol: 'm', singular: 'metro', plural: 'metros', pt: 'metro' },
  { symbol: 'cm', singular: 'centímetro', plural: 'centímetros', pt: 'centímetro' },
  { symbol: 'kg', singular: 'kilo', plural: 'kilos', pt: 'quilo' },
  { symbol: 'g', singular: 'gramo', plural: 'gramos', pt: 'grama' },
  { symbol: 'L', singular: 'litro', plural: 'litros', pt: 'litro' },
  { symbol: '°C', singular: 'grado', plural: 'grados', pt: 'grau' },
  { symbol: 'mm', singular: 'milímetro', plural: 'milímetros', pt: 'milímetro' },
  { symbol: 'ml', singular: 'mililitro', plural: 'mililitros', pt: 'mililitro' },
  { symbol: 'm²', singular: 'metro cuadrado', plural: 'metros cuadrados', pt: 'metro quadrado' },
  { symbol: 'ha', singular: 'hectárea', plural: 'hectáreas', pt: 'hectare', feminine: true },
  { symbol: 'lb', singular: 'libra', plural: 'libras', pt: 'libra (uns 450 g; na Colômbia, 500 g)', feminine: true },
  { symbol: 't', singular: 'tonelada', plural: 'toneladas', pt: 'tonelada', feminine: true },
]

/** (21, km) → "veintiún kilómetros"; (200, lb) → "doscientas libras". */
export function measureToWords(amount: number, unit: Unit & { feminine?: boolean }, _spain = false): string {
  return `${numberToSpanish(amount, unit.feminine ? 'feminine' : 'masculine')} ${amount === 1 ? unit.singular : unit.plural}`
}

export const OPERATIONS = [
  { symbol: '+', words: 'más' },
  { symbol: '−', words: 'menos' },
  { symbol: '×', words: 'por' },
  { symbol: '÷', words: 'entre' },
] as const

/** "dos más dos son cuatro", "tres menos dos es uno". */
export const equalsWords = (said: string, result: number) => `${said} ${result === 1 || result === 0 ? 'es' : 'son'} ${numberToSpanish(result)}`
