import { spanishPhrase } from '../helpers.ts'
import type { Phase } from '../../types.ts'

// Lago Titicaca (A2): everyday phrases, a preview of the B1 format. Original content written for WordTrip.

const p = spanishPhrase('A2')

export const lagoTiticacaTalk: Pick<Phase, 'phrases'> = {
  phrases: [
    p('¿Te echo una mano?', {
      definition: 'pregunta para ofrecer ayuda',
      definitionPt: 'A vizinha carrega madeira para o fogo.',
      translationPt: 'Quer uma mãozinha?', english: 'Can I give you a hand?', topics: ['communication', 'home'],
      example: { text: 'Esa caja pesa mucho. ¿Te ____ una mano?', answer: 'echo', wrong: ['echa', 'hecho', 'echas'], pt: 'Essa caixa pesa muito. Quer uma mãozinha?' },
      note: 'Echar una mano = ajudar. Hecho com h vem de hacer.',
    }),
    p('¿Me queda bien?', {
      definition: 'pregunta sobre la ropa que te pruebas',
      definitionPt: 'Você experimenta um chapéu de lã na feira.',
      translationPt: 'Fica bem em mim?', english: 'Does it look good on me?', topics: ['communication', 'money'],
      example: { text: '¿Qué opinas de este gorro? ¿Me ____ bien?', answer: 'queda', wrong: ['quedan', 'quedo', 'viste'], pt: 'O que acha deste gorro? Fica bem em mim?' },
      note: 'Com roupa, usa-se quedar: me queda grande = fica grande em mim.',
    }),
    p('Tengo frío', {
      definition: 'lo que dices cuando la temperatura es muy baja para ti',
      definitionPt: 'O sol se esconde atrás do lago.',
      translationPt: 'Estou com frio', english: 'I\'m cold', topics: ['health'],
      example: { text: 'Préstame la manta, tengo ____.', answer: 'frío', wrong: ['fría', 'fríos', 'calor'], pt: 'Me empreste a manta, estou com frio.' },
      note: 'Fome, sede, sono, medo e frio usam tener: tengo hambre, tengo sueño.',
    }),
    p('Me quita el aire', {
      definition: 'lo que dices en un lugar muy alto o muy bonito',
      definitionPt: 'Quatro mil metros de altura e cem degraus.',
      translationPt: 'Me tira o fôlego', english: 'It takes my breath away', topics: ['nature', 'feelings'],
      example: { text: 'Esta vista del lago me quita el ____.', answer: 'aire', wrong: ['aires', 'agua', 'ojo'], pt: 'Esta vista do lago me tira o fôlego.' },
    }),
    p('Me voy a la cama', {
      definition: 'lo que dices de noche cuando tienes sueño',
      definitionPt: 'O fogo apagou e a ilha está em silêncio.',
      translationPt: 'Vou para a cama', english: 'I\'m going to bed', topics: ['home'],
      example: { text: 'Buenas noches, me voy a la ____.', answer: 'cama', wrong: ['camas', 'caña', 'mesa'], pt: 'Boa noite, vou para a cama.' },
    }),
  ],
}
