import { spanishPhrase } from '../helpers.ts'
import type { Phase } from '../../types.ts'

// Arequipa (A2): everyday phrases, a preview of the B1 format. Original content written for WordTrip.

const p = spanishPhrase('A2')

export const arequipaTalk: Pick<Phase, 'phrases'> = {
  phrases: [
    p('¿Qué te pasa?', {
      definition: 'pregunta para alguien que parece triste o enfermo',
      definitionPt: 'Sua amiga está calada num canto.',
      translationPt: 'O que você tem?', english: 'What\'s wrong?', topics: ['feelings', 'communication'],
      example: { text: 'Estás muy callada. ¿Qué te ____?', answer: 'pasa', wrong: ['paso', 'pasas', 'pesa'], pt: 'Você está muito calada. O que você tem?' },
    }),
    p('¡Tranquilo!', {
      definition: 'lo que dices para calmar a alguien',
      definitionPt: 'A terra tremeu um pouquinho e todos olharam.',
      translationPt: 'Calma!', english: 'Take it easy!', topics: ['feelings', 'communication'],
      example: { text: '¡____! Solo fue un temblor pequeño.', answer: 'Tranquilo', wrong: ['Tranquilas', 'Tranquilizo', 'Tranquilidad'], pt: 'Calma! Foi só um tremorzinho.' },
    }),
    p('Estoy harto', {
      definition: 'lo que dices cuando ya no puedes soportar algo',
      definitionPt: 'O despertador toca às quatro pela quinta vez.',
      translationPt: 'Estou farto', english: 'I\'m fed up', topics: ['feelings'],
      example: { text: '¡Basta de ruido! Estoy ____.', answer: 'harto', wrong: ['alto', 'hartos', 'hasta'], pt: 'Chega de barulho! Estou farto.' },
      note: 'Mulher diz harta. Com de: estoy harto de esperar.',
    }),
    p('¡Qué vergüenza!', {
      definition: 'lo que dices cuando todos te ven hacer algo tonto',
      definitionPt: 'Você tropeçou no meio da praça.',
      translationPt: 'Que vergonha!', english: 'How embarrassing!', topics: ['feelings'],
      example: { text: 'Me caí delante de todos. ¡Qué ____!', answer: 'vergüenza', wrong: ['vergüenzas', 'venganza', 'verano'], pt: 'Caí na frente de todo mundo. Que vergonha!' },
    }),
    p('Es una broma', {
      definition: 'lo que dices después de algo que no era serio',
      definitionPt: 'Sua amiga acreditou que você viu um fantasma no convento.',
      translationPt: 'É brincadeira', english: 'I\'m just kidding', topics: ['communication'],
      example: { text: 'No te enojes, es una ____.', answer: 'broma', wrong: ['bromas', 'bruma', 'brazo'], pt: 'Não fique bravo, é brincadeira.' },
    }),
  ],
}
