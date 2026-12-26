import type { NumberPhrases } from '../phrases.ts'
import { itIs } from './words.ts'

// The free practice in French: the words around the numbers, the tips and the colors.

export const FRENCH_PHRASES: NumberPhrases = {
  noon: 'midi', midnight: 'minuit', noonWays: 'midi, ou douze heures', midnightWays: 'minuit, ou zéro heure',
  notNoon: ['midi et demi', 'une heure et quart', 'midi et quart'],
  noonTip: 'midi = meio-dia; minuit = meia-noite, cada uma numa palavra só.',
  time: itIs,
  timeTip: () => '7:30 = sept heures et demie; 7:45 = huit heures moins le quart.',
  price: (said) => `Ça coûte ${said}.`,
  priceTip: (quebec) => (quebec ? 'No dia a dia, no Quebec: douze et cinquante = 12,50 $.' : 'No dia a dia a palavra centimes some: douze euros cinquante = 12,50 €.'),
  dateTip: () => 'Com le e sem "de": le trois mars. Só o dia 1 é ordinal: le premier mars.',
  question: (said) => `Combien font ${said} ?`,
  sum: (said, resultWords) => `${said} égale ${resultWords}`,
  mathTip: 'plus = mais · moins = menos · fois = vezes · divisé par = dividido por',
  color: (name) => `C'est ${name}.`,
}

/** Colors: [France, Quebec, Portuguese, CSS color]. Basic ones first. */
export const FRENCH_COLORS: [string, string, string, string][] = [
  ['rouge', 'rouge', 'vermelho', '#dc2626'], ['bleu', 'bleu', 'azul', '#2563eb'], ['vert', 'vert', 'verde', '#16a34a'], ['jaune', 'jaune', 'amarelo', '#facc15'],
  ['noir', 'noir', 'preto', '#111111'], ['blanc', 'blanc', 'branco', '#ffffff'], ['orange', 'orange', 'laranja', '#f97316'], ['rose', 'rose', 'rosa', '#f472b6'],
  ['violet', 'mauve', 'roxo', '#7e22ce'], ['marron', 'brun', 'marrom', '#7c4a1e'], ['gris', 'gris', 'cinza', '#9ca3af'],
  // Level 2 and up
  ['bleu clair', 'bleu pâle', 'azul-claro', '#93c5fd'], ['vert foncé', 'vert foncé', 'verde-escuro', '#14532d'], ['bleu marine', 'bleu marine', 'azul-marinho', '#1e3a8a'],
  ['beige', 'beige', 'bege', '#e8d8b8'], ['doré', 'doré', 'dourado', '#d4a017'], ['argenté', 'argenté', 'prateado', '#c0c0c0'], ['turquoise', 'turquoise', 'turquesa', '#14b8a6'],
  ['rouge foncé', 'rouge foncé', 'vermelho-escuro', '#7f1d1d'], ['vert clair', 'vert pâle', 'verde-claro', '#86efac'],
]
