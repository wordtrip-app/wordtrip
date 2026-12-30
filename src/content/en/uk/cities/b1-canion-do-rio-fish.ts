import { phase40 } from '../../phases/40-grand-canyon.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Cânion do Rio Fish (B1): the words of Grand Canyon, told here.

const card = senseAt('B1')

export const canionDoRioFish: Stop = {
  from: phase40,
  arrival: 'O segundo maior cânion do mundo, dizem os namibianos, e quase ninguém por perto. O chão se abre de repente e o rio serpenteia meio quilômetro abaixo. O vocabulário de hoje é de trilha, rochas, calor e segurança.',
  words: {
    'en:condor:n:1': explained(card('falcon', 'noun', 'ˈfælkən', 'ˈfɔːlkən', {
      definition: 'a bird of prey with pointed wings, one of the fastest animals in the world',
      definitionPt: 'ave de rapina de asas pontudas, um dos animais mais rápidos do mundo',
      translationPt: 'falcão',
      examples: [
        x('The ____ is one of the fastest birds in the world.', 'falcon', 'O falcão é uma das aves mais rápidas do mundo.', 'p'),
        x('We saw a ____ with a number on its leg.', 'falcon', 'Vimos um falcão com um número na pata.', 's'),
        x('A ____ is flying over the canyon right now!', 'falcon', 'Tem um falcão voando sobre o cânion agora mesmo!', 'c'),
      ],
      synonyms: [], topics: ['animals', 'nature'],
    }), 'No Reino Unido, muita gente fala "**FÓL**-ken"; nos EUA, "**FÉL**-ken".'),
    'en:elk:n:1': explained(card('kudu', 'noun', 'ˈkuːduː', 'ˈkuːduː', {
      definition: 'a large African antelope with thin white lines on its body and long curling horns',
      definitionPt: 'antílope africano grande, com listras brancas finas no corpo e chifres compridos em espiral',
      translationPt: 'cudo',
      examples: [
        x('A ____ walked across the road in front of our car.', 'kudu', 'Um cudo atravessou a estrada na frente do nosso carro.', 's'),
        x('Male ____ have very long horns.', 'kudus', 'Os cudos machos têm chifres muito compridos.', 'p'),
        x('Drive slowly at night: a ____ can jump onto the road.', 'kudu', 'Dirija devagar à noite: um cudo pode pular na estrada.', 'm'),
      ],
      synonyms: [], topics: ['animals', 'nature'],
    }), 'Fala-se "**CÚ**-du", com a força no começo. À noite, ele pula na frente dos carros: cuidado na estrada.'),
  },
  sentences: {
    'raft:v:1': { 0: ['Next summer, we will ____ down the Orange River.', 'raft', 'No próximo verão, vamos descer o rio Orange de bote.'], 1: ['They ____ for six days down the Orange River.', 'rafted', 'Eles desceram o rio Orange de bote por seis dias.'] },
    'canyon:n:1': { 0: ['The Fish River runs through the ____.', 'canyon', 'O rio Fish corre pelo cânion.'] },
    'rim:n:1': { 0: ['Most visitors stay on the east ____ of the canyon.', 'rim', 'A maioria dos visitantes fica na borda leste do cânion.'] },
    'rugged:adj:1': { 0: ['The west side of the canyon is more ____ and quiet.', 'rugged', 'O lado oeste do cânion é mais acidentado e tranquilo.'] },
    'colossal:adj:1': { 0: ['The canyon is ____: it’s 160 kilometres long.', 'colossal', 'O cânion é colossal: tem 160 quilômetros de comprimento.'] },
    'cautiously:adv:1': { 1: ['Drive ____: there are kudu on the road.', 'cautiously', 'Dirija com cautela: tem cudos na estrada.'] },
  },
  phrases: {

  },
  talks: {
    'grand-canyon-visitor': {
      with: 'Selma, a guarda-parque',
      scene: ['You arrive at the visitor centre near the canyon. A ranger is at the desk.', 'Você chega ao centro de visitantes, perto do cânion. Uma guarda-parque está no balcão.'],
      0: ['Hi there! Welcome to the Fish River Canyon. How can I help?', 'Olá! Bem-vindo ao Cânion do Rio Fish. Como posso ajudar?'],
      3: ['At the main viewpoint. Does the bus stop right at the ____?', 'No mirante principal. O ônibus para bem no início da trilha?'],
    },
    'grand-canyon-mule': {
      with: 'Jan, o guia das mulas',
      scene: ['Early in the morning, you meet a guide and a line of mules at the top of the trail.', 'De manhã cedo, você encontra um guia e uma fila de mulas no alto da trilha.'],
      10: ['We stop in an hour, in the shade of a big rock, for lunch.', 'Paramos daqui a uma hora, na sombra de uma pedra grande, para almoçar.'],
      11: ['Good. The big rock is ____ down the trail, right?', 'Que bom. A pedra grande fica na metade da trilha, né?'],
    },
    'grand-canyon-raft': {
      with: 'Sam, o guia do bote',
      scene: ['You are on a rubber raft on the Orange River with a guide and five other tourists.', 'Você está num bote de borracha no rio Orange com um guia e outros cinco turistas.'],
      title: ['Rafting on the Orange River', 'Rafting no rio Orange: pedregulhos, ecos e um falcão no céu'],
      0: ['Paddles up, everyone! Welcome to the Orange River!', 'Remos para cima, pessoal! Bem-vindos ao rio Orange!'],
      1: ['This is my dream! I always wanted to ____ down the Orange River.', 'É o meu sonho! Eu sempre quis descer o rio Orange de bote.'],
      7: ['It’s a falcon! Look up! A falcon is ____ over the rim.', 'É um falcão! Olha para cima! Um falcão está planando sobre a borda.'],
      8: ['You’re lucky. They usually hide from my singing. Look at the walls, too.', 'Que sorte. Eles costumam fugir da minha cantoria. Olhe as paredes também.'],
      10: ['A billion years of history, a friend of mine says! And the water is brown today, see?', 'Um bilhão de anos de história, diz uma amiga minha! E a água está marrom hoje, viu?'],
    },
    boss0: {
      scene: ['At sunrise, Maren, a geologist, meets you on the rim of the canyon to introduce you to her rocks.', 'Ao nascer do sol, a Maren, geóloga, encontra você na borda do cânion para apresentar as pedras dela.'],
      0: ['Shh! They are waking up. Good morning, old friends! And good morning to you. Aren’t they beautiful?', 'Psiu! Elas estão acordando. Bom dia, velhas amigas! E bom dia para você. Não são lindas?'],
      2: ['You said it! Say it again, louder, for the ones at the bottom. Do you know how old this family is?', 'Você falou! Fale de novo, mais alto, para as lá do fundo. Sabe a idade desta família?'],
      4: ['Yes! And the grandmothers at the bottom are more than a billion years old. How did the river make all this?', 'Sim! E as avós, lá no fundo, têm mais de um bilhão de anos. Como o rio fez tudo isto?'],
      6: ['Yes! With water, wind, and a lot of patience. We have a word for that.', 'Isso! Com água, vento e muita paciência. Temos uma palavra para isso.'],
      8: ['Exactly! I always cry at this part. Look at the walls. Grey, red, brown...', 'Exatamente! Sempre choro nesta parte. Olhe as paredes. Cinza, vermelho, marrom...'],
      10: ['Ha! The best cake in the world. Each layer was once sand, mud or a sea.', 'Rá! O melhor bolo do mundo. Cada camada já foi areia, lama ou mar.'],
      14: ['Poor old man, he’s tired. So stay behind the fence, OK?', 'Coitado do velhinho, está cansado. Então fique atrás da cerca, tá?'],
      16: ['Good. Did you come here yesterday, too? They told me something.', 'Bom. Você também veio ontem? Elas me contaram alguma coisa.'],
    },
    boss1: {
      scene: ['At noon, on the trail into the canyon, you find Maren in the shade, talking to a rock.', 'Ao meio-dia, na trilha para dentro do cânion, você encontra a Maren na sombra, conversando com uma pedra.'],
      0: ['Hey! Sit with us for a minute. You look like a tomato. How are you feeling?', 'Ei! Sente aqui com a gente um minuto. Você está um tomate. Como está se sentindo?'],
      2: ['That’s dangerous. Here, take my water. Where are you going?', 'Isso é perigoso. Tome, pegue a minha água. Aonde você vai?'],
      12: ['Exactly. It’s their bedroom. And keep your sandwich in your bag. The animals here are smart.', 'Exatamente. É o quarto delas. E guarde o sanduíche na mochila. Os bichos aqui são espertos.'],
      14: ['Shoo! That’s Einstein. Please don’t feed him. And show me your shoes. Are they good?', 'Xô! Esse é o Einstein. Por favor, não dê comida a ele. E mostre os seus sapatos. São bons?'],
      16: ['Wonderful. The rocks like good shoes. Keep going, and don’t forget the water!', 'Maravilha. As pedras gostam de sapato bom. Continue, e não se esqueça da água!'],
      17: ['Thanks, Maren! I will drink every hour and stay ____.', 'Obrigado, Maren! Vou beber a cada hora e me manter hidratado.'],
    },
    boss2: {
      scene: ['At sunset, Maren takes you to her secret place on the edge of the canyon.', 'Ao pôr do sol, a Maren leva você ao lugar secreto dela, na beira do cânion.'],
      0: ['You made it back up! The rocks are proud. Welcome to our favourite place.', 'Você conseguiu subir de volta! As pedras estão orgulhosas. Bem-vindo ao nosso lugar preferido.'],
      2: ['We know. Look down. The walls go straight down for hundreds of metres.', 'Nós sabemos. Olhe para baixo. As paredes descem retas por centenas de metros.'],
      4: ['And the west side, over there, is wild. No roads, no hotels. I spent my honeymoon there. With a hammer.', 'E o lado oeste, ali, é selvagem. Sem estradas, sem hotéis. Passei a minha lua de mel lá. Com um martelo.'],
      5: ['Ha! The west side of the canyon is more ____ and quiet.', 'Rá! O lado oeste do cânion é mais acidentado e tranquilo.'],
      7: ['Look up! A ____ is flying over the canyon right now!', 'Olha para cima! Tem um falcão voando sobre o cânion agora mesmo!', 'falcon', ['boulder', 'pebble', 'fossil']],
      8: ['Yes! That’s Charles, after Darwin. Big birds love the warm air at sunset.', 'É! Aquele é o Charles, por causa do Darwin. As aves grandes adoram o ar quente do pôr do sol.'],
      10: ['And down there, near the road. Do you see the big animal?', 'E lá embaixo, perto da estrada. Está vendo o bicho grande?'],
      11: ['Yes! Yesterday a ____ walked across the road in front of our car, too.', 'Estou! Ontem um cudo também atravessou a estrada na frente do nosso carro.', 'kudu', ['squirrel', 'hiker', 'falcon']],
      12: ['Ha! They have no manners. And what was your favourite moment this week?', 'Rá! Eles não têm modos. E qual foi o seu momento preferido da semana?'],
      14: ['You saw the whole family at once! And tonight? Where are you sleeping?', 'Você viu a família inteira de uma vez! E hoje? Onde vai dormir?'],
      16: ['The sun is going down. So... what do you think of them? Be honest.', 'O sol está se pondo. Então... o que você acha delas? Seja sincero.'],
      17: ['Wow. The canyon is ____: it’s 160 kilometres long! I will never forget it.', 'Uau. O cânion é colossal: tem 160 quilômetros de comprimento! Nunca vou esquecer.'],
      18: ['You said “wow”! Now I’m crying again. Take this little stone... no, wait, that’s not allowed. Take a photo.', 'Você falou “uau”! Agora estou chorando de novo. Leve esta pedrinha... não, espere, é proibido. Leve uma foto.'],
      19: ['I will, Maren. Thank you! It’s getting dark. Let’s call it a ____.', 'Vou levar, Maren. Obrigado! Está escurecendo. Vamos encerrar por hoje.'],
    },
  },
}
