import { LEARNED_DAYS, lightOf, type Light, type TrackedCard } from './scheduler.ts'

/** Icon and label of each traffic-light state (colors always come with an icon). */
export const LIGHTS: Record<Light, { icon: string; label: string; hint: string }> = {
  discovering: { icon: '🔴', label: 'Descobrindo', hint: 'Palavra que você esqueceu ou teve alguma resposta errada. Revisões em minutos ou horas.' },
  learning: { icon: '🟡', label: 'Aprendendo', hint: 'Você acertou e já lembra, mas o intervalo ainda é de até 20 dias.' },
  learned: { icon: '🟢', label: 'Aprendido', hint: 'O app confia que você lembra por 21 dias ou mais (precisa de pelo menos um acerto digitando).' },
}

/** "🔴2 🟡3": how many words of a group are in each color (colors with none are left out). */
export function lightSummary(lights: (Light | undefined)[]): string {
  return (['discovering', 'learning', 'learned'] as Light[])
    .map((l) => [l, lights.filter((x) => x === l).length] as const)
    .filter(([, n]) => n > 0)
    .map(([l, n]) => `${LIGHTS[l].icon}${n}`)
    .join(' ')
}

const pct = (part: number, whole: number) => (whole ? Math.round((part / whole) * 100) : 0)

/** "🔴 25% · 🟡 30% · 🟢 45%" for a stacked bar, plus the cards never answered when there are any. */
export function barLegend(counts: Record<Light, number>, total: number): string {
  const order: Light[] = ['discovering', 'learning', 'learned']
  const parts = order.map((l) => `${LIGHTS[l].icon} ${pct(counts[l], total)}%`)
  const blank = total - order.reduce((sum, l) => sum + counts[l], 0)
  if (blank > 0) parts.push(`sem cor ${pct(blank, total)}%`)
  return parts.join(' · ')
}

/** Yellow words that come back in this many days or more are firm; sooner, fragile. */
export const FIRM_DAYS = 8
/** Green words that come back in this many days or more are firm; sooner (21 to 59 days), fragile. */
export const GREEN_FIRM_DAYS = 60

/** The tone of a yellow or green word: fragile (comes back soon) or firm (comes back later). */
export type Tone = 'fragile' | 'firm'
export const TONE_LABEL: Record<Tone, string> = { fragile: 'frágil', firm: 'firme' }

/** The tone of a word from its light and its interval; red words and new cards have none. */
export function toneOf(light: Light | undefined, scheduledDays: number): Tone | undefined {
  if (light === 'learning') return scheduledDays >= FIRM_DAYS ? 'firm' : 'fragile'
  if (light === 'learned') return scheduledDays >= GREEN_FIRM_DAYS ? 'firm' : 'fragile'
  return undefined
}

const DAY = 86_400_000

/** "volta hoje", "volta amanhã", "volta em 5 dias": counted in calendar days, like the reviews. */
export function comesBack(due: Date, now: Date): string {
  const start = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const days = Math.round((start(due) - start(now)) / DAY)
  if (days <= 0) return 'volta hoje'
  if (days === 1) return 'volta amanhã'
  return `volta em ${days} dias`
}

/** "frágil · volta em 5 dias" (red: just "volta hoje"); goes after the light's emoji. */
export function lightDetail(light: Light | undefined, scheduledDays: number, due: Date, now: Date): string {
  const tone = toneOf(light, scheduledDays)
  return tone ? `${TONE_LABEL[tone]} · ${comesBack(due, now)}` : comesBack(due, now)
}

/** Firm words of each color (see FIRM_DAYS and GREEN_FIRM_DAYS). */
export interface FirmCounts { learning: number; learned: number }

/** Adds a card to firm counts when it is a firm yellow or green word. */
export function addFirm(firm: FirmCounts, card: TrackedCard) {
  const light = lightOf(card)
  if ((light === 'learning' || light === 'learned') && toneOf(light, card.scheduled_days) === 'firm') firm[light]++
}

/** One line of the Dashboard bar legend: the tone's color (a CSS class of the bar) and its text. */
export interface LegendRow { tone: 'discovering' | 'fragile' | 'learning' | 'fragile-learned' | 'learned'; text: string }

/**
 * The legend under the Dashboard bar, in the order of the bar: red, then each color's fragile and
 * firm tones with their share of that color and when they come back.
 */
export function toneLegend(counts: Record<Light, number>, firm: FirmCounts): LegendRow[] {
  const share = (part: number, whole: number) => `${pct(part, whole)}%`
  return [
    { tone: 'discovering', text: 'Descobrindo · volta em minutos ou horas' },
    { tone: 'fragile', text: `${share(counts.learning - firm.learning, counts.learning)} frágeis · volta em até ${FIRM_DAYS - 1} dias` },
    { tone: 'learning', text: `${share(firm.learning, counts.learning)} firmes · volta em ${FIRM_DAYS} a ${LEARNED_DAYS - 1} dias` },
    { tone: 'fragile-learned', text: `${share(counts.learned - firm.learned, counts.learned)} frágeis · volta em ${LEARNED_DAYS} a ${GREEN_FIRM_DAYS - 1} dias` },
    { tone: 'learned', text: `${share(firm.learned, counts.learned)} firmes · volta em ${GREEN_FIRM_DAYS} dias ou mais` },
  ]
}
