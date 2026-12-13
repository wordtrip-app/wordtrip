import type { WildcardChallenge } from '../../types.ts'
import { wild } from './helpers.ts'

// 🃏 Palavras-coringa · get. The route already has get (receive), get on, get off, get up and
// get lost; this challenge brings the other everyday senses and phrasal verbs.

const G = ['ɡet', 'ɡet'] as const

export const getChallenge: WildcardChallenge = {
  id: 'en:wild:get',
  verb: 'get',
  about: 'Ficar, chegar, comprar, entender… e get along, get over, get by.',
  senses: [
    wild('get', 2, 'A2', ...G, 'ficar (cansado, escuro, frio…)', 'to become; to start to be in a new state', 'tornar-se; passar a estar num novo estado', [
      ['It ____ dark very early in winter.', 'gets', 'Escurece muito cedo no inverno.', 'present simple'],
      ['Put on a jacket or you’ll ____ cold.', 'get', 'Põe um casaco ou você vai ficar com frio.', 'future (will)'],
    ]),
    wild('get', 3, 'A2', ...G, 'chegar', 'to arrive at a place', 'chegar a um lugar', [
      ['What time did you ____ home last night?', 'get', 'Que horas você chegou em casa ontem à noite?', 'past simple'],
      ['We ____ to the hotel at midnight.', 'got', 'Chegamos ao hotel à meia-noite.', 'past simple'],
    ]),
    wild('get', 4, 'A2', ...G, 'comprar, arranjar', 'to buy or find something you need', 'comprar ou conseguir algo de que você precisa', [
      ['I need to ____ some milk on the way home.', 'get', 'Preciso comprar leite no caminho de casa.', 'present simple', ['buy']],
      ['Where did you ____ those shoes? They’re great!', 'get', 'Onde você comprou esses sapatos? Eles são ótimos!', 'past simple', ['buy']],
    ]),
    wild('get', 5, 'A2', ...G, 'entender, sacar', 'to understand something, like a joke or an idea', 'entender algo, como uma piada ou uma ideia', [
      ['Sorry, I don’t ____ the joke.', 'get', 'Desculpa, não entendi a piada.', 'present simple', ['understand']],
      ['Now I ____ it! Thanks for explaining.', 'get', 'Agora entendi! Obrigado por explicar.', 'present simple', ['understand']],
    ]),
    wild('get', 6, 'A2', ...G, 'buscar, pegar (e trazer)', 'to go somewhere and bring back someone or something', 'ir a algum lugar e trazer alguém ou algo', [
      ['Can you ____ me a glass of water, please?', 'get', 'Você pode me trazer um copo d’água, por favor?', 'modal verb', ['bring']],
      ['I have to ____ the kids from school at five.', 'get', 'Tenho que buscar as crianças na escola às cinco.', 'modal verb', ['pick up']],
    ]),
    wild('get', 7, 'A2', ...G, 'pegar (uma doença)', 'to start to have an illness', 'começar a ter uma doença', [
      ['I always ____ a cold when the weather changes.', 'get', 'Sempre pego um resfriado quando o tempo muda.', 'present simple', ['catch']],
      ['Half of the team ____ the flu last week.', 'got', 'Metade do time pegou gripe semana passada.', 'past simple', ['caught']],
    ], ['health']),
    wild('get along', 1, 'A2', 'ˌɡet əˈlɑːŋ', 'ˌɡet əˈlɒŋ', 'dar-se bem (com alguém)', 'to have a friendly relationship with someone', 'ter uma relação amigável com alguém', [
      ['I ____ really well with my sister.', 'get along', 'Eu me dou muito bem com a minha irmã.', 'present simple'],
      ['Do your kids ____ with the neighbors’ kids?', 'get along', 'Seus filhos se dão bem com os filhos dos vizinhos?', 'present simple'],
    ], ['people']),
    wild('get back', 1, 'A2', 'ˌɡet ˈbæk', 'ˌɡet ˈbæk', 'voltar', 'to return to a place, often home', 'retornar a um lugar, muitas vezes para casa', [
      ['We ____ from our trip on Sunday night.', 'got back', 'Voltamos da viagem no domingo à noite.', 'past simple'],
      ['Call me when you ____ to the hotel.', 'get back', 'Me liga quando você voltar para o hotel.', 'present simple'],
    ], ['places']),
    wild('get over', 1, 'B1', 'ˌɡet ˈoʊvər', 'ˌɡet ˈəʊvə', 'superar, se recuperar de', 'to feel better after something bad, like an illness or the end of a relationship', 'sentir-se melhor depois de algo ruim, como uma doença ou o fim de um relacionamento', [
      ['It took me months to ____ the breakup.', 'get over', 'Levei meses para superar o término.', 'past simple'],
      ['It took her two weeks to ____ the flu.', 'get over', 'Ela levou duas semanas para se recuperar da gripe.', 'past simple'],
    ], ['feelings']),
    wild('get in', 1, 'A2', 'ˌɡet ˈɪn', 'ˌɡet ˈɪn', 'entrar (no carro)', 'to enter a car or a small space', 'entrar num carro ou num lugar pequeno', [
      ['____ the car, it’s starting to rain!', 'Get in', 'Entra no carro, está começando a chover!', 'imperative', ['get into']],
      ['The door was locked, so we couldn’t ____.', 'get in', 'A porta estava trancada, então não conseguimos entrar.', 'modal verb'],
    ], ['transport']),
    wild('get out', 1, 'A2', 'ˌɡet ˈaʊt', 'ˌɡet ˈaʊt', 'sair (do carro, de um lugar)', 'to leave a car or a place', 'sair de um carro ou de um lugar', [
      ['The driver stopped and we ____ of the taxi.', 'got out', 'O motorista parou e nós saímos do táxi.', 'past simple'],
      ['Please ____ of my room, I need to study!', 'get out', 'Por favor, sai do meu quarto, preciso estudar!', 'imperative'],
    ], ['transport']),
    wild('get by', 1, 'B1', 'ˌɡet ˈbaɪ', 'ˌɡet ˈbaɪ', 'se virar', 'to manage to live or do something with what you have, even if it is not much', 'conseguir viver ou fazer algo com o que você tem, mesmo que seja pouco', [
      ['My English isn’t perfect, but I can ____.', 'get by', 'Meu inglês não é perfeito, mas eu me viro.', 'modal verb'],
      ['How do students ____ on such a small salary?', 'get by', 'Como os estudantes se viram com um salário tão pequeno?', 'present simple'],
    ]),
    wild('get together', 1, 'A2', 'ˌɡet təˈɡeðər', 'ˌɡet təˈɡeðə', 'se reunir, se encontrar', 'to meet with friends or family', 'encontrar-se com amigos ou a família', [
      ['Let’s ____ for dinner on Friday.', 'get together', 'Vamos nos reunir para jantar na sexta.', 'imperative'],
      ['The whole family ____ every Christmas.', 'gets together', 'A família toda se reúne todo Natal.', 'present simple'],
    ], ['people']),
    wild('get away', 1, 'B1', 'ˌɡet əˈweɪ', 'ˌɡet əˈweɪ', 'escapar, fugir; viajar para descansar', 'to escape from someone, or to go on a short trip to rest', 'escapar de alguém, ou fazer uma viagem curta para descansar', [
      ['The thief ____ on a motorcycle.', 'got away', 'O ladrão fugiu de moto.', 'past simple', ['escaped']],
      ['We need to ____ for a few days. Let’s go to the beach!', 'get away', 'Precisamos dar uma escapada por uns dias. Vamos para a praia!', 'present simple'],
    ], ['places']),
  ],
}
