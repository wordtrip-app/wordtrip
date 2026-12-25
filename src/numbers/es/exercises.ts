import type { NumberPhrases } from '../phrases.ts'
import { itIs } from './words.ts'

// The free practice in Spanish: the words around the numbers, the tips and the colors.

export const SPANISH_PHRASES: NumberPhrases = {
  noon: 'mediodía', midnight: 'medianoche', noonWays: 'mediodía, o las doce del día', midnightWays: 'medianoche, o las doce de la noche',
  notNoon: ['las doce y media', 'la una y cuarto', 'las doce y cuarto'],
  noonTip: 'mediodía = meio-dia; medianoche = meia-noite, cada uma numa palavra só.',
  time: itIs,
  timeTip: (spain) => `7:30 = las siete y media; 7:45 = ${spain ? 'las ocho menos cuarto' : 'un cuarto para las ocho (na Espanha, las ocho menos cuarto)'}.`,
  price: (said) => `Cuesta ${said}.`,
  priceTip: (spain) => `No dia a dia também se dizem só os números, com con no meio: "doce con cincuenta" = ${spain ? '12,50 €' : '$12,50'}.`,
  dateTip: () => 'Com el e de: el tres de marzo. Os meses vão com letra minúscula, como em português.',
  question: (said) => `¿Cuánto es ${said}?`,
  sum: (said, resultWords, result) => `${said} ${result <= 1 ? 'es' : 'son'} ${resultWords}`,
  mathTip: 'más = mais · menos = menos · por = vezes · entre = dividido por',
  color: (name) => `Es ${name}.`,
}

/** Colors: [Latin America, Spain, Portuguese, CSS color]. Basic ones first. */
export const SPANISH_COLORS: [string, string, string, string][] = [
  ['rojo', 'rojo', 'vermelho', '#dc2626'], ['azul', 'azul', 'azul', '#2563eb'], ['verde', 'verde', 'verde', '#16a34a'], ['amarillo', 'amarillo', 'amarelo', '#facc15'],
  ['negro', 'negro', 'preto', '#111111'], ['blanco', 'blanco', 'branco', '#ffffff'], ['naranja', 'naranja', 'laranja', '#f97316'], ['rosa', 'rosa', 'rosa', '#f472b6'],
  ['morado', 'morado', 'roxo', '#7e22ce'], ['café', 'marrón', 'marrom', '#7c4a1e'], ['gris', 'gris', 'cinza', '#9ca3af'],
  // Level 2 and up
  ['celeste', 'azul claro', 'azul-claro', '#93c5fd'], ['verde oscuro', 'verde oscuro', 'verde-escuro', '#14532d'], ['azul marino', 'azul marino', 'azul-marinho', '#1e3a8a'],
  ['beige', 'beis', 'bege', '#e8d8b8'], ['dorado', 'dorado', 'dourado', '#d4a017'], ['plateado', 'plateado', 'prateado', '#c0c0c0'], ['turquesa', 'turquesa', 'turquesa', '#14b8a6'],
  ['rojo oscuro', 'rojo oscuro', 'vermelho-escuro', '#7f1d1d'], ['verde claro', 'verde claro', 'verde-claro', '#86efac'],
]
