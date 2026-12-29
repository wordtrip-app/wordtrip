import type { Contribution } from './merge.ts'

const PARTS: [keyof Contribution, one: string, many: string][] = [
  ['bosses', 'chefão vencido', 'chefões vencidos'],
  ['tests', 'prova vencida', 'provas vencidas'],
  ['answers', 'card respondido', 'cards respondidos'],
  ['practice', 'resposta nas trilhas', 'respostas nas trilhas'],
  ['songs', 'música no Rádio', 'músicas no Rádio'],
  ['decks', 'baralho', 'baralhos'],
  ['words', 'palavra no Diário', 'palavras no Diário'],
  ['purchases', 'compra na lojinha', 'compras na lojinha'],
]

/** "2 chefões vencidos · 38 cards respondidos" */
export const contributionText = (c: Contribution) => PARTS.filter(([k]) => c[k] > 0).map(([k, one, many]) => `${c[k]} ${c[k] === 1 ? one : many}`).join(' · ')
