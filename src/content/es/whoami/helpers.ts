import type { WhoAmICard } from '../../../whoami/game.ts'

// 🕵️ ¿Quién soy?: how the Spanish decks are written. Each card has 10 clues, one per line, hardest
// first (the game shuffles them). In the shop decks each line is "clue | its Portuguese translation".
// Never put the answer or one of its other names in a clue. Ids are stable: never change or reuse one.

/** A card without its deck: `cards` completes the id. */
interface DraftCard { slug: string; answer: string; answerPt: string; accepted: string[]; lines: string[] }

/**
 * One card. `answerPt` shows once the card is turned: the Portuguese name and, when the word changes
 * from country to country, the other names ("geladeira · na Argentina: heladera").
 */
export const card = (slug: string, answer: string, answerPt: string, accepted: string[], clues: string): DraftCard =>
  ({ slug, answer, answerPt, accepted, lines: clues.trim().split('\n').map((line) => line.trim()) })

/** The cards of a deck, with the translation of the clues when the lines have one. */
export const cards = (deckId: string, drafts: DraftCard[]): WhoAmICard[] =>
  drafts.map(({ slug, lines, ...rest }) => {
    const pairs = lines.map((line) => line.split(' | '))
    const translated = pairs.every((p) => p.length === 2)
    return { id: `${deckId}:${slug}`, ...rest, clues: pairs.map((p) => p[0]), ...(translated ? { cluesPt: pairs.map((p) => p[1]) } : {}) }
  })
