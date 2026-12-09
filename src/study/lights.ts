import type { Light } from './scheduler.ts'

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

/** "Amarelas: 35% frágeis · 53% firmes", the second line of the Dashboard bar (shares of all words). */
export function yellowLegend(fragile: number, firm: number, total: number): string {
  return `Amarelas: ${pct(fragile, total)}% frágeis · ${pct(firm, total)}% firmes`
}
