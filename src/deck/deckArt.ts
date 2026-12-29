// The cover and the mini-boss of the learner's own decks (🔖 Achados, 🛣️ Passeios, 📻 Rádio). Both
// change with how many cards the deck has; the app never explains it, so it stays a surprise.

export type DeckFamily = 'finds' | 'trips' | 'radio'
export type DeckSize = 1 | 2 | 3

/** Up to 12 cards, up to 24, or more. */
export const deckSize = (cards: number): DeckSize => (cards <= 12 ? 1 : cards <= 24 ? 2 : 3)

export interface DeckBoss { name: string; role: string }

const BOSSES: Record<DeckFamily, Record<DeckSize, DeckBoss>> = {
  finds: {
    1: { name: 'Nando', role: 'O aprendiz de mágico' },
    2: { name: 'Dona Zulmira', role: 'A rainha do truco' },
    3: { name: 'Baronesa Valquíria', role: 'A dona do castelo de cartas' },
  },
  trips: {
    1: { name: 'Tico', role: 'O guia mirim' },
    2: { name: 'Marisol', role: 'A guia que sabe todos os atalhos' },
    3: { name: 'Capitão Ulisses', role: 'O explorador de mil caminhos' },
  },
  radio: {
    1: { name: 'Melissa', role: 'A estrela do karaokê' },
    2: { name: 'DJ Tonho', role: 'O mestre das pistas' },
    3: { name: 'Madame Odila', role: 'A diva que nunca desafina' },
  },
}

export const deckBoss = (family: DeckFamily, cards: number): DeckBoss => BOSSES[family][deckSize(cards)]
/** The file name of a deck's pictures in public/mapa/v2/porta-luvas/. */
export const deckArtFile = (family: DeckFamily, cards: number, boss = false): string => `${family}-${deckSize(cards)}${boss ? '-chefao' : ''}.webp`

/** How far from each side the blank sign of a cover starts, in % of its width (the drawings differ; the height is the same). */
const SIGN_SIDE: Record<DeckFamily, Record<DeckSize, number>> = {
  finds: { 1: 13, 2: 13, 3: 18 },
  trips: { 1: 22, 2: 15, 3: 20 },
  radio: { 1: 12, 2: 11, 3: 18 },
}
export const deckSignSide = (family: DeckFamily, cards: number): number => SIGN_SIDE[family][deckSize(cards)]
