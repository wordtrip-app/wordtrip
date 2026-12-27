import type { WhoAmIDeck } from '../../../whoami/game.ts'
import { BUSINESS } from './business.ts'
import { FOOD } from './food.ts'
import { HOME } from './home.ts'
import { JOBS } from './jobs.ts'
import { PLACES } from './places.ts'
import { SCREEN } from './screen.ts'

// 🕵️ Chi sono?: the six decks of the Italian course, with the ids of the English ones (the
// milestones, the vouchers and the pictures go by deck id; the progress is in another database).

export const ITALIAN_DECKS: WhoAmIDeck[] = [
  { id: 'food', icon: '🍔', name: 'Comida', kind: 'Sono qualcosa da mangiare o da bere.', about: 'Da pizza ao arancino siciliano, com as comidas do dia a dia: pistas sobre sabor, origem e jeito de comer.', cards: FOOD },
  { id: 'home', icon: '🛋️', name: 'Objetos de casa', kind: 'Sono un oggetto.', about: 'Objetos da casa, da cozinha ao banheiro, com a moka e o bidê que toda casa italiana tem.', cards: HOME },
  { id: 'jobs', icon: '👩‍⚕️', name: 'Profissões', kind: 'Sono un mestiere.', about: 'Profissões do dia a dia, do hospital à padaria, com pistas sobre o que cada uma faz e que ferramentas usa. Vale o masculino ou o feminino.', cards: JOBS },
  { id: 'screen', icon: '🎬', name: 'Filmes e séries', kind: 'Sono un film o una serie.', about: 'De A Vida é Bela e Gomorra aos clássicos de Hollywood, com o título que cada um tem em italiano.', cards: SCREEN },
  { id: 'business', icon: '💼', name: 'Negócios e finanças', kind: 'Sono una parola del mondo del lavoro.', about: 'Palavras de negócios e finanças: empresa, banco, imposto e greve, com pistas do mundo do trabalho.', cards: BUSINESS },
  { id: 'places', icon: '🏞️', name: 'Lugares da Itália', kind: 'Sono un luogo.', about: 'Pontos turísticos da Itália, de San Marino e da Suíça italiana, do Coliseu aos trulli de Alberobello.', cards: PLACES },
]
