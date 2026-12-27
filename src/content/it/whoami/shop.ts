import type { ShopDeck } from '../../en/whoami/shop.ts'
import type { WhoAmICard } from '../../../whoami/game.ts'
import { countryFlag } from '../../en/whoami/flags.ts'
import { COUNTRIES_1 } from './countries1.ts'
import { COUNTRIES_2 } from './countries2.ts'
import { COUNTRIES_3 } from './countries3.ts'
import { COUNTRIES_4 } from './countries4.ts'
import { CAPITALS_1 } from './capitals1.ts'
import { CAPITALS_2 } from './capitals2.ts'
import { LITERATURE_2 } from './literature2.ts'

// 🕵️ Chi sono? decks sold on the shelves of the Italian course: the same seven of the English
// one (id, shelf, icon), with their own cards.

const COUNTRY = 'Sono un Paese.'
const CAPITAL = 'Sono una capitale.'
const BOOK = 'Sono un libro classico.'

/** Country and capital cards show the flag beside the answer once the card is turned. */
const withFlags = (list: WhoAmICard[]) => list.map((c) => ({ ...c, flag: countryFlag(c.id) }))

export const ITALIAN_SHOP_DECKS: Omit<ShopDeck, 'name'>[] = [
  { id: 'countries-1', shelf: 'basic', devOnly: true, icon: '🌍', theme: 'Países 1', title: 'Os mais famosos', subtitle: 'Chi sono? com os países que todo mundo conhece', kind: COUNTRY, cards: withFlags(COUNTRIES_1),
    about: 'Os 30 países que todo mundo conhece, com pistas em italiano bem simples: comida, música, futebol e gente famosa.' },
  { id: 'countries-2', shelf: 'daily', devOnly: true, icon: '🌏', theme: 'Países 2', title: 'Pelo mundo', subtitle: 'Chi sono? com países de todos os continentes', kind: COUNTRY, cards: withFlags(COUNTRIES_2),
    about: 'Vizinhos da América do Sul, nórdicos, Oriente Médio e Ásia: 30 países que aparecem no noticiário e nas viagens.' },
  { id: 'countries-3', shelf: 'special', devOnly: true, icon: '🎌', theme: 'Países 3', title: 'Rotas e notícias', subtitle: 'Chi sono? com países que aparecem no noticiário', kind: COUNTRY, cards: withFlags(COUNTRIES_3),
    about: 'África, Bálcãs, Ásia Central e do Sul: 30 países com pistas de história, guerra, cultura e geografia.' },
  { id: 'countries-4', shelf: 'premium', devOnly: true, icon: '🇺🇳', theme: 'Países 4', title: 'Para especialistas', subtitle: 'Chi sono? com os países difíceis', kind: COUNTRY, cards: withFlags(COUNTRIES_4),
    about: 'Os países que quase ninguém acerta: ilhas do Caribe e do Pacífico, Cáucaso, Bálcãs e África Austral.' },
  { id: 'capitals-1', shelf: 'special', devOnly: true, icon: '🌇', theme: 'Capitais 1', title: 'As mais famosas', subtitle: 'Chi sono? com as capitais conhecidas', kind: CAPITAL, cards: withFlags(CAPITALS_1),
    about: 'As 30 capitais que todo mundo já ouviu falar, de Brasília a Paris, com o nome em italiano: Londra, Pechino, Mosca.' },
  { id: 'capitals-2', shelf: 'premium', devOnly: true, icon: '⛩️', theme: 'Capitais 2', title: 'Para especialistas', subtitle: 'Chi sono? com as capitais difíceis', kind: CAPITAL, cards: withFlags(CAPITALS_2),
    about: 'Capitais que derrubam até quem viaja muito: Varsavia, Reykjavík, Abuja, Riad, Wellington, Katmandu e outras 24.' },
  { id: 'literature-2', shelf: 'premium', devOnly: true, icon: '📗', theme: 'Literatura 2', title: 'Clássicos', subtitle: 'Chi sono? com os grandes livros em italiano', kind: BOOK, cards: LITERATURE_2,
    about: 'Metade nasceu em italiano, da Divina Comédia a O Nome da Rosa; metade muda de nome: O Morro dos Ventos Uivantes é Cime tempestose.' },
]
