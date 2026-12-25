// How each verse after the first one starts in a passage of several verses (Spanish Bible packs), by
// reference: first in the text, then in the Portuguese translation. The numbers come from the reference.

export const VERSE_STARTS: Record<string, [text: string[], pt: string[]]> = {
  'Mateo 6:9-10': [['Venga tu reino'], ['Venha o teu']],
  'Mateo 11:28-29': [['Acepten mi'], ['Aceitem o']],
  'Mateo 5:14-15': [['Y una luz'], ['E uma luz']],
  'Mateo 28:19-20': [['enseñándoles'], ['ensinando-os']],
  'Mateo 22:37-39': [['Esta es la primera', 'Y la segunda'], ['Esta é a primeira', 'E a segunda']],
  'Lucas 2:10-11': [['porque en este'], ['porque neste']],
  'Lucas 10:33-34': [['Y vino a él'], ['Foi até ele']],
  'Salmo 121:1-2': [['Tu ayuda'], ['A tua ajuda']],
  'Salmo 103:2-3': [['Él perdona'], ['Ele perdoa']],
  'Proverbios 3:5-6': [['En todos tus'], ['Em todos os']],
  'Eclesiastés 3:1-2': [['Un tiempo para el nacimiento'], ['Um tempo para o nascimento']],
  'Eclesiastés 4:9-10': [['Y si uno'], ['E se um']],
}
