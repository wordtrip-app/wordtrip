import type { NumberPhrases } from '../phrases.ts'
import { itIs } from './words.ts'

// The free practice in Italian: the words around the numbers, the tips and the colors.

export const ITALIAN_PHRASES: NumberPhrases = {
  noon: 'mezzogiorno', midnight: 'mezzanotte', noonWays: 'mezzogiorno, o le dodici', midnightWays: 'mezzanotte, o le ventiquattro',
  notNoon: ['mezzogiorno e mezzo', "l'una e un quarto", 'mezzogiorno e un quarto'],
  noonTip: 'mezzogiorno = meio-dia; mezzanotte = meia-noite, cada uma numa palavra só.',
  time: itIs,
  timeTip: () => '7:30 = le sette e mezza; 7:45 = le otto meno un quarto.',
  price: (said) => `Costa ${said}.`,
  priceTip: () => 'No dia a dia a palavra centesimi some: dodici euro e cinquanta = 12,50 €. E euro nunca muda: due euro.',
  dateTip: () => "Com il e sem \"de\": il tre marzo. Só o dia 1 é ordinal: il primo marzo. Antes de vogal, l': l'otto, l'undici.",
  question: (said) => `Quanto fa ${said}?`,
  sum: (said, resultWords) => `${said} fa ${resultWords}`,
  mathTip: 'più = mais · meno = menos · per = vezes · diviso = dividido por',
  color: (name) => `È ${name}.`,
}

/** Colors: [name, the same name (one accent), Portuguese, CSS color]. Basic ones first. */
export const ITALIAN_COLORS: [string, string, string, string][] = ([
  ['rosso', 'vermelho', '#dc2626'], ['blu', 'azul', '#2563eb'], ['verde', 'verde', '#16a34a'], ['giallo', 'amarelo', '#facc15'], ['nero', 'preto', '#111111'], ['bianco', 'branco', '#ffffff'],
  ['arancione', 'laranja', '#f97316'], ['rosa', 'rosa', '#f472b6'], ['viola', 'roxo', '#7e22ce'], ['marrone', 'marrom', '#7c4a1e'], ['grigio', 'cinza', '#9ca3af'],
  // Level 2 and up
  ['azzurro', 'azul-claro', '#93c5fd'], ['verde scuro', 'verde-escuro', '#14532d'], ['blu scuro', 'azul-marinho', '#1e3a8a'], ['beige', 'bege', '#e8d8b8'], ['dorato', 'dourado', '#d4a017'],
  ['argentato', 'prateado', '#c0c0c0'], ['turchese', 'turquesa', '#14b8a6'], ['bordeaux', 'vinho', '#7f1d1d'], ['verde chiaro', 'verde-claro', '#86efac'],
] as const).map(([name, pt, css]) => [name, name, pt, css])
