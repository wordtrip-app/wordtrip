/** The words around the numbers in the free practice ("It's…", "It costs…") and its tips. */
export interface NumberPhrases {
  noon: string
  midnight: string
  noonWays: string
  midnightWays: string
  /** Wrong options for noon and midnight. */
  notNoon: string[]
  noonTip: string
  time: (said: string) => string
  timeTip: (uk: boolean) => string
  price: (said: string) => string
  priceTip: (uk: boolean) => string
  dateTip: (uk: boolean) => string | undefined
  question: (said: string) => string
  sum: (said: string, resultWords: string, result: number) => string
  mathTip: string
  color: (name: string) => string
}

export const ENGLISH_PHRASES: NumberPhrases = {
  noon: 'noon', midnight: 'midnight', noonWays: 'noon, or midday, or twelve p.m.', midnightWays: 'midnight, or twelve a.m.',
  notNoon: ['half past twelve', 'a quarter to one', 'twelve thirty'],
  noonTip: 'noon (ou midday) = meio-dia; midnight = meia-noite. Também se diz "twelve o\'clock".',
  time: (said) => `It's ${said}.`,
  timeTip: () => 'Em inglês, "half past seven" = 7:30 e "a quarter to eight" = 7:45.',
  price: (said) => `It costs ${said}.`,
  priceTip: (uk) => `Na fala do dia a dia também se diz só os números: "twelve ninety-nine" = ${uk ? '£' : '$'}12.99.`,
  dateTip: (uk) => (uk ? undefined : 'Nos EUA a data escrita vem com o mês primeiro: 3/7 é 7 de março!'),
  question: (said) => `What is ${said}?`,
  sum: (said, resultWords) => `${said} is ${resultWords}`,
  mathTip: 'plus = mais · minus = menos · times = vezes · divided by = dividido por',
  color: (name) => `It's ${name}.`,
}
