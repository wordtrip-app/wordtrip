import type { WhoAmICard } from '../../../../whoami/game.ts'
import { britishSpelling } from '../../britishSpelling.ts'
import { inBritishEnglish } from '../vocabulary.ts'

// The Who am I? decks of the American trip, told in British English. Ids stay the same, so the marks
// count on both trips. The American answers are accepted too.

const ANSWERS: Record<string, string> = { 'French fries': 'Chips', 'Trash can': 'Bin', Refrigerator: 'Fridge' }

/** Clues that need more than another word. */
const CLUES: Record<string, string> = {
  'I come with a burger in a combo.': 'I come with a burger in a meal.',
  'My name says I am from France, and I am cooked in hot oil.': 'Americans say I am from France. I am cooked in hot oil.',
  'In the UK, people use a different name for me.': 'In the USA, people use a longer name for me.',
  'I come with fries and a soda in a combo.': 'I come with chips and a cola in a meal.',
  'Food trucks in Los Angeles sell me late at night.': 'Food vans in Los Angeles sell me late at night.',
  'People eat me at the movies.': 'People eat me at the cinema.',
  'Kids run to a truck with music to buy me.': 'Kids run to a van with music to buy me.',
  'Office workers wait in line to use me at lunchtime.': 'Office workers wait in a queue to use me at lunchtime.',
  'Some apartment buildings share me in a room in the basement.': 'Some blocks of flats share me in a room in the basement.',
  'My truck is red and has a long ladder.': 'My engine is red and has a long ladder.',
  'I live in the closet.': 'I live in the wardrobe.',
  'A famous candy brand appears in me after another one said no.': 'A famous brand of sweets appears in me after another one said no.',
  'My visitor hides among stuffed toys in a closet.': 'My visitor hides among soft toys in a wardrobe.',
  'My players must cut shapes out of a candy.': 'My players must cut shapes out of a thin sweet.',
  'Stores sometimes raise prices before offering me.': 'Shops sometimes raise prices before offering me.',
  'Retail chains compare my growth in the same stores year after year.': 'Retail chains compare my growth in the same shops year after year.',
}

export function inBritishClues<D extends { kind: string; cards: WhoAmICard[] }>(deck: D): D {
  const answerOf = (answer: string) => ANSWERS[answer] ?? britishSpelling(answer)
  return {
    ...deck, kind: inBritishEnglish(deck.kind),
    cards: deck.cards.map((c) => {
      const answer = answerOf(c.answer)
      return { ...c, answer, accepted: answer === c.answer ? c.accepted : [...c.accepted, c.answer], clues: c.clues.map((clue) => CLUES[clue] ?? inBritishEnglish(clue)) }
    }),
  }
}
