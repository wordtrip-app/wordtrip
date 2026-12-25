import type { WhoAmIDeck } from '../../../whoami/game.ts'
import { BUSINESS } from './business.ts'
import { FOOD } from './food.ts'
import { HOME } from './home.ts'
import { JOBS } from './jobs.ts'
import { PLACES } from './places.ts'
import { SCREEN } from './screen.ts'

// 🕵️ ¿Quién soy?: the six decks of the Spanish course, with the ids of the English ones (the
// milestones, the vouchers and the pictures go by deck id; the progress is in another database).

export const SPANISH_DECKS: WhoAmIDeck[] = [
  { id: 'food', icon: '🍔', name: 'Comida', kind: 'Soy algo de comer o de beber.', about: 'Pratos da Espanha e da América Latina e comidas do dia a dia, com pistas sobre sabor, origem e jeito de comer.', cards: FOOD },
  { id: 'home', icon: '🛋️', name: 'Objetos de casa', kind: 'Soy un objeto.', about: 'Objetos da casa, da cozinha ao banheiro. Muitos mudam de nome de um país para outro, e todos os nomes valem.', cards: HOME },
  { id: 'jobs', icon: '👩‍⚕️', name: 'Profissões', kind: 'Soy una profesión.', about: 'Profissões do dia a dia, do hospital à obra, com pistas sobre o que cada uma faz, onde trabalha e que ferramentas usa.', cards: JOBS },
  { id: 'screen', icon: '🎬', name: 'Filmes e séries', kind: 'Soy una película o una serie.', about: 'De La casa de papel e Chaves aos clássicos de Hollywood, com o título que cada um tem em espanhol.', cards: SCREEN },
  { id: 'business', icon: '💼', name: 'Negócios e finanças', kind: 'Soy una palabra de los negocios.', about: 'Palavras de negócios e finanças: empresa, banco, mercado e dinheiro, com pistas do mundo do trabalho.', cards: BUSINESS },
  { id: 'places', icon: '🏞️', name: 'Lugares do mundo hispânico', kind: 'Soy un lugar.', about: 'Pontos turísticos da Espanha e dos países de língua espanhola das Américas, de Machu Picchu à Alhambra.', cards: PLACES },
]
