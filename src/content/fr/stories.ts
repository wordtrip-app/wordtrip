import type { Cefr } from '../types.ts'
import type { CityStory } from '../en/stories.ts'

// The characters of the French trip, all different from the ones of the other courses.

export const CUSTOMS_OFFICERS: Record<Cefr, { name: string; about: string }> = {
  A1: { name: 'Capitã Solange, da ponte do Oiapoque', about: 'De Macapá, a estrada vai até a ponte que liga o Brasil à Guiana Francesa. Antes de abrir a cancela, ela confere todo o francês que você aprendeu no Brasil.' },
  A2: { name: 'Inspetor Wilner, do porto de Cap-Haïtien', about: 'O navio para o Canadá já apitou. Ele só carimba a passagem de quem mostra, por escrito, todo o francês da Guiana ao Haiti.' },
  B1: { name: 'Comandante Amel, do porto de Túnis', about: 'Ninguém atravessa o Mediterrâneo sem a prova dela: todo o francês do trecho, do Canadá à Tunísia.' },
  B2: { name: 'Madame Eugénie, guardiã da Torre Eiffel', about: 'Carimba o último visto da viagem. Antes, confere por escrito todo o francês da Europa, de Mônaco a Paris.' },
}

export const FINAL_BOSS = {
  icon: '🤺',
  name: "D'Artagnan e os Três Mosqueteiros, da guarda do rei",
  about: 'Athos, Porthos, Aramis e D\'Artagnan esperam ao pé da torre, de espada na mão. "Um por todos e todos por um", mas só para quem responde a tudo o que a viagem ensinou, do Brasil a Paris.',
}

export const STORIES: Record<string, CityStory> = {
  'fr:a1:01': {
    boss: { name: 'Madame Odette, da padaria da esquina', icon: '👩🏻‍🍳', about: 'Veio da França há 30 anos e guarda, atrás do balcão, o mapa da estrada até Paris. Só entrega a quem pedir, em francês, muito mais do que um pãozinho.' },
    curiosity: {
      pt: 'Você já fala um pouco de francês sem saber: abajur vem de "abat-jour", buquê de "bouquet", garagem de "garage" e batom de "bâton". Cuidado só com as que enganam: em francês, "bâton" é um pedaço de pau.',
      fr: 'Vous parlez déjà un peu français sans le savoir : « abajur » vient de « abat-jour », « buquê » de « bouquet », « garagem » de « garage » et « batom » de « bâton ». Attention aux mots qui trompent : en français, un bâton est un morceau de bois.',
    },
  },
}
