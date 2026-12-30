import { phase27 } from '../../phases/27-cancun.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// El Nido (B1): the words of Cancún, told here.

const card = senseAt('B1')

export const elNido: Stop = {
  from: phase27,
  arrival: 'Paredões de pedra saem direto do mar, e o barco com braços de bambu desliza por uma lagoa verde. Hoje o vocabulário é de férias: hotel, praia, mergulho, reclamações e preços. Regateie com cuidado: o barqueiro é menor do que você, mas negocia melhor.',
  words: {
    'en:cenote:n:1': explained(card('limestone', 'noun', 'ˈlaɪmstoʊn', 'ˈlaɪmstəʊn', {
      definition: 'a hard white or grey rock, formed from old shells and coral, often used for building',
      definitionPt: 'pedra clara e dura, formada de conchas e corais antigos, muito usada em construção',
      translationPt: 'calcário',
      examples: [
        x('The cliffs of El Nido are made of ____.', 'limestone', 'Os paredões de El Nido são de calcário.', 'p'),
        x('The rain opened caves in the ____.', 'limestone', 'A chuva abriu grutas no calcário.', 's'),
        x('The old church has white ____ walls.', 'limestone', 'A igreja antiga tem paredes de calcário branco.', 'p'),
      ],
      synonyms: [], topics: ['places'],
    }), 'É **lime** (cal) + **stone** (pedra). A outra **lime**, a fruta, não tem nada a ver: só se escreve igual.'),
    'en:vacation:n:1': explained(card('holidaymaker', 'noun', 'ˈhɑːlədeɪˌmeɪkɚ', 'ˈhɒlɪdeɪˌmeɪkə', {
      definition: 'a person who is visiting a place on holiday',
      definitionPt: 'pessoa que está de férias em um lugar',
      translationPt: 'turista de férias, veranista',
      examples: [
        x('In December, the beach is full of ____.', 'holidaymakers', 'Em dezembro, a praia fica cheia de turistas de férias.', 'p'),
        x('The boat took ten ____ to the lagoon.', 'holidaymakers', 'O barco levou dez turistas à lagoa.', 's'),
        x('This resort is popular with ____ from Europe.', 'holidaymakers', 'Este resort é popular entre os turistas da Europa.', 'p'),
      ],
      synonyms: ['tourist'], topics: ['people', 'transport'],
    }), 'Reino Unido: **holiday** é a viagem de férias, e **holidaymaker**, quem viaja. EUA: **vacation** e **vacationer**.'),
  },
  definitions: {
    'hurricane:n:1': ['a very strong storm with violent wind; in Asia, people call it a typhoon', 'tempestade muito forte, com vento violento; na Ásia, o nome é tufão'],
    'turquoise:adj:1': ['of a colour between blue and green, like the sea in a photo of the tropics', 'de uma cor entre o azul e o verde, como o mar nas fotos dos trópicos'],
  },
  sentences: {
    'suggest:v:1': { 1: ['The receptionist ____ a good seafood place near the beach.', 'suggested', 'A recepcionista sugeriu um bom lugar de frutos do mar perto da praia.'] },
    'ferry:n:1': { 0: ['The ____ to Coron leaves every morning.', 'ferry', 'A balsa para Coron sai toda manhã.'], 1: ['We took the ____ to Puerto Princesa.', 'ferry', 'Pegamos a balsa para Puerto Princesa.'] },
    'nightlife:n:1': { 0: ['El Nido is famous for its beaches and its ____.', 'nightlife', 'El Nido é famosa pelas praias e pela vida noturna.'] },
    'depth:n:1': { 0: ['The ____ of this cave is about forty metres.', 'depth', 'A profundidade desta gruta é de uns quarenta metros.'] },
    'transparent:adj:1': { 0: ['The water in the cave is so ____ that you can see the bottom.', 'transparent', 'A água da gruta é tão transparente que dá para ver o fundo.'] },
    'affordable:adj:1': { 0: ['In the town, the restaurants are more ____ than the ones on the beach.', 'affordable', 'No centrinho, os restaurantes são mais acessíveis do que os da praia.'], 2: ['The van is the most ____ way to get to the airport.', 'affordable', 'A van é o jeito mais acessível de chegar ao aeroporto.'] },
    'underwater:adj:1': { 0: ['There is an ____ cave near El Nido.', 'underwater', 'Tem uma gruta submarina perto de El Nido.'] },
    'refreshing:adj:1': { 1: ['A swim in the cave will be ____.', 'refreshing', 'Um mergulho na gruta vai ser refrescante.'] },
    'definitely:adv:1': { 0: ['We loved El Nido. We will ____ come back!', 'definitely', 'Adoramos El Nido. Com certeza vamos voltar!'], 2: ['You should ____ visit the caves.', 'definitely', 'Você deveria definitivamente visitar as grutas.'] },
    'honestly:adv:1': { 0: ['____, I prefer the caves to the beach.', 'Honestly', 'Sinceramente, prefiro as grutas à praia.'] },
    'especially:adv:1': { 0: ['El Nido is very busy, ____ in December and January.', 'especially', 'El Nido fica muito cheia, principalmente em dezembro e janeiro.'], 1: ['I love Filipino food, ____ the barbecue.', 'especially', 'Adoro comida filipina, principalmente o churrasco.'] },
  },
  phrases: {
    'go-for-it': ['Seu amigo está com medo de pular na gruta e você dá força.', '“Should I jump into the lagoon?” “Yes, go ____ it!”', '“Será que eu pulo na lagoa?” “Pula, vai com tudo!”'],
  },
  talks: {
    'cancun-checkin': {
      with: 'Jasmine, da recepção',
      scene: ['You arrive at a resort near the beach in El Nido.', 'Você chega a um resort perto da praia, em El Nido.'],
      0: ['Welcome to El Nido! How can I help you?', 'Bem-vindo a El Nido! Como posso ajudar?'],
    },
    'cancun-dive-shop': {
      with: 'Marco, instrutor de mergulho',
      0: ['Hello! Do you want to go snorkelling today?', 'Olá! Quer fazer snorkel hoje?'],
      2: ['Sure. It’s three hundred pesos for the whole day. The life jacket is included.', 'Claro. São trezentos pesos pelo dia inteiro. O colete salva-vidas está incluído.'],
      4: ['Yes, fifty pesos off. Where are you planning to swim?', 'Tem, cinquenta pesos a menos. Onde você pretende nadar?'],
    },
    'cancun-complaint': {
      with: 'Carla, da recepção',
      8: ['I understand. We can book another island tour for you tomorrow instead.', 'Entendo. No lugar, podemos marcar outro passeio pelas ilhas para amanhã.'],
    },
    boss0: {
      scene: ['At night on a quiet beach, Junjun, a young boatman, shows you where the sea turtles leave their eggs.', 'De noite, numa praia tranquila, o Junjun, um barqueiro menino, mostra onde as tartarugas deixam os ovos.'],
      0: ['Hi! I’m Junjun. My boat is the fastest, and I’m the boss here. Tonight we are looking for sea turtles. Turn off your torch, please.', 'Oi! Eu sou o Junjun. O meu barco é o mais rápido, e quem manda aqui sou eu. Hoje vamos procurar tartarugas. Apague a lanterna, por favor.'],
      6: ['My uncle and I put a small fence around the nest. Dogs and people can destroy it.', 'O meu tio e eu fazemos uma cerquinha em volta do ninho. Cachorros e pessoas podem destruir tudo.'],
      14: ['Thanks for your help tonight. For you, the tour is half price. Well... almost half.', 'Obrigado pela ajuda hoje. Para você, o passeio sai pela metade. Bom... quase a metade.'],
    },
    boss1: {
      scene: ['Junjun takes you by boat to a hidden cave between the cliffs of El Nido.', 'O Junjun leva você de barco a uma gruta escondida entre os paredões de El Nido.'],
      0: ['Here we are! This cave is a secret. Only I know it. And two hundred other boatmen.', 'Chegamos! Esta gruta é segredo. Só eu conheço. Eu e mais uns duzentos barqueiros.'],
      2: ['The sea comes in through a hole in the rock. My grandmother says a spirit lives here.', 'O mar entra por um buraco na pedra. A minha avó diz que mora um espírito aqui.'],
      3: ['What is the ____ of the water in this cave?', 'Qual é a profundidade da água nesta gruta?'],
      4: ['About ten metres in the middle. Can you swim well?', 'Uns dez metros no meio. Você nada bem?'],
      6: ['No problem. Wear this life jacket. It’s free today, because I like you.', 'Sem problema. Use este colete. Hoje é de graça, porque gostei de você.'],
      8: ['Sure. But please don’t use sunscreen today. The chemicals hurt the coral.', 'Claro. Mas, por favor, não use protetor solar hoje. A química faz mal ao coral.'],
      14: ['Now let’s swim slowly to the light at the end. Stay close to me.', 'Agora vamos nadar devagar até a luz lá no fundo. Fique perto de mim.'],
    },
    boss2: {
      scene: ['On Junjun’s boat, on the way to a reef far from the beach. The weather is changing.', 'No barco do Junjun, a caminho de um recife longe da praia. O tempo está virando.'],
      0: ['Good morning! Today we are going to a very special place: a cave under the sea, full of fish. Only divers can go in, but you can look from above.', 'Bom dia! Hoje vamos a um lugar muito especial: uma gruta debaixo do mar, cheia de peixes. Só mergulhador entra, mas dá para olhar de cima.'],
      1: ['An ____ cave near El Nido? That sounds amazing!', 'Uma gruta submarina perto de El Nido? Parece incrível!'],
      2: ['It is! The fish sleep there, and I know all of them by name.', 'É! Os peixes dormem lá, e eu conheço todos pelo nome.'],
      6: ['Today it’s too dangerous. My uncle says we have to go back.', 'Hoje está perigoso demais. O meu tio diz que temos que voltar.'],
      8: ['I’m afraid so. But don’t worry, I will give your money back. Well, my mother will.', 'Infelizmente, sim. Mas não se preocupe, eu devolvo o seu dinheiro. Bom, a minha mãe devolve.'],
      10: ['Exactly. That’s what my mother says. What do you want to do instead?', 'Exatamente. É o que a minha mãe diz. O que você quer fazer no lugar?'],
      14: ['Yes, it’s only two hundred pesos. For you, one hundred and ninety-nine.', 'É, só duzentos pesos. Para você, cento e noventa e nove.'],
      15: ['Great! Thanks, Junjun. Lunch is ____ me today!', 'Ótimo! Valeu, Junjun. O almoço de hoje é por minha conta!'],
    },
  },
}
