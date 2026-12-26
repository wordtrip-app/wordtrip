import type { WhoAmIDeck } from '../../../whoami/game.ts'
import { BUSINESS } from './business.ts'
import { FOOD } from './food.ts'
import { HOME } from './home.ts'
import { JOBS } from './jobs.ts'
import { PLACES } from './places.ts'
import { SCREEN } from './screen.ts'

// 🕵️ Qui suis-je ?: the six decks of the French course, with the ids of the English ones (the
// milestones, the vouchers and the pictures go by deck id; the progress is in another database).

export const FRENCH_DECKS: WhoAmIDeck[] = [
  { id: 'food', icon: '🍔', name: 'Comida', kind: 'Je suis quelque chose à manger ou à boire.', about: 'Do croissant à poutine do Quebec, com as comidas do dia a dia: pistas sobre sabor, origem e jeito de comer.', cards: FOOD },
  { id: 'home', icon: '🛋️', name: 'Objetos de casa', kind: 'Je suis un objet.', about: 'Objetos da casa, da cozinha ao banheiro. O nome usado no Quebec também vale.', cards: HOME },
  { id: 'jobs', icon: '👩‍⚕️', name: 'Profissões', kind: 'Je suis un métier.', about: 'Profissões do dia a dia, do hospital à padaria, com pistas sobre o que cada uma faz e que ferramentas usa. Vale o masculino ou o feminino.', cards: JOBS },
  { id: 'screen', icon: '🎬', name: 'Filmes e séries', kind: 'Je suis un film ou une série.', about: 'De Amélie Poulain e Lupin aos clássicos de Hollywood, com o título que cada um tem em francês.', cards: SCREEN },
  { id: 'business', icon: '💼', name: 'Negócios e finanças', kind: 'Je suis un mot du monde du travail.', about: 'Palavras de negócios e finanças: empresa, banco, imposto e greve, com pistas do mundo do trabalho.', cards: BUSINESS },
  { id: 'places', icon: '🏞️', name: 'Lugares do mundo francófono', kind: 'Je suis un lieu.', about: 'Pontos turísticos da França e dos lugares onde se fala francês, da Torre Eiffel aos baobás de Madagascar.', cards: PLACES },
]
