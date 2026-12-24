import { spanishPhrase } from '../helpers.ts'
import type { Phase } from '../../types.ts'

// Nazca (A2): everyday phrases, a preview of the B1 format. Original content written for WordTrip.

const p = spanishPhrase('A2')

export const nazcaTalk: Pick<Phase, 'phrases'> = {
  phrases: [
    p('¿Hay wifi?', {
      definition: 'pregunta para conectar el teléfono en un hotel o café',
      definitionPt: 'Seu celular está sem sinal no deserto.',
      translationPt: 'Tem wi-fi?', english: 'Is there Wi-Fi?', topics: ['communication'],
      example: { text: '¿Hay ____ en el hotel? No tengo señal.', answer: 'wifi', wrong: ['rifa', 'señal', 'vía'], pt: 'Tem wi-fi no hotel? Estou sem sinal.' },
    }),
    p('Se me acabó la batería', {
      definition: 'lo que dices cuando tu teléfono se apaga',
      definitionPt: 'Você ia tirar uma foto das linhas de Nazca.',
      translationPt: 'Fiquei sem bateria', english: 'My phone died', topics: ['communication'],
      example: { text: 'No te llamé porque se me acabó la ____.', answer: 'batería', wrong: ['baterías', 'botella', 'bandera'], pt: 'Não liguei porque fiquei sem bateria.' },
      note: 'Se me acabó = "acabou-se para mim", sem culpa: se me perdió, se me cayó, se me olvidó.',
    }),
    p('Me mareo', {
      definition: 'lo que dices cuando el avión o el barco te hace sentir mal',
      definitionPt: 'O aviãozinho gira para mostrar o macaco.',
      translationPt: 'Fico enjoado', english: 'I get dizzy', topics: ['health', 'transport'],
      example: { text: 'En los aviones pequeños siempre me ____.', answer: 'mareo', wrong: ['marea', 'mareas', 'muevo'], pt: 'Em aviões pequenos eu sempre fico enjoado.' },
    }),
    p('¿Me sacas una foto?', {
      definition: 'lo que pides para tener un recuerdo del lugar',
      definitionPt: 'Você está sozinho com o seu motorhome e o deserto.',
      translationPt: 'Você tira uma foto minha?', english: 'Can you take my picture?', topics: ['communication', 'hobbies'],
      example: { text: 'Perdón, ¿me ____ una foto con el desierto?', answer: 'sacas', wrong: ['sacamos', 'sales', 'secas'], pt: 'Com licença, você tira uma foto minha com o deserto?' },
      note: 'Sacar ou tomar una foto. Tirar em espanhol é jogar fora!',
    }),
    p('¿Quién sabe?', {
      definition: 'lo que dices cuando nadie conoce la respuesta',
      definitionPt: 'Perguntam por que desenharam um macaco tão grande.',
      translationPt: 'Quem sabe?', english: 'Who knows?', topics: ['communication'],
      example: { text: '¿Para qué son las líneas? ¿Quién ____?', answer: 'sabe', wrong: ['saben', 'sé', 'sabio'], pt: 'Para que são as linhas? Quem sabe?' },
    }),
  ],
}
