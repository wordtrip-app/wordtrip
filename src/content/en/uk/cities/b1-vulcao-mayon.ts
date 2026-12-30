import { phase25 } from '../../phases/25-costa-rica.ts'
import type { Stop } from '../stop.ts'

// Vulcão Mayon (B1): the words of Costa Rica, told here.

export const vulcaoMayon: Stop = {
  from: phase25,
  arrival: 'Começa a Ásia, pelas Filipinas: um vulcão de cone perfeito acima dos arrozais, fumaça no topo e gelo raspado na barraca da esquina. Todo mundo aqui fala inglês, com um detalhe: o deles segue o jeito americano. O vocabulário de hoje é de natureza, aventura e meio ambiente.',
  sentences: {
    'erupt:v:1': { 0: ['Mayon ____ in 2018, and thousands of families left their homes.', 'erupted', 'O Mayon entrou em erupção em 2018, e milhares de famílias saíram de casa.'] },
    'attract:v:1': { 0: ['The beaches of the Philippines ____ surfers from all over the world.', 'attract', 'As praias das Filipinas atraem surfistas do mundo todo.'] },
    'adapt:v:1': { 0: ['Cloud rats ____ to life in the trees a long time ago.', 'adapted', 'Os ratos-das-nuvens se adaptaram à vida nas árvores há muito tempo.'] },
    'species:n:1': { 0: ['The Philippines has more than 700 ____ of birds.', 'species', 'As Filipinas têm mais de 700 espécies de aves.'] },
    'crater:n:1': { 0: ['White smoke was coming out of the ____ of Mayon.', 'crater', 'Saía fumaça branca da cratera do Mayon.', 'r'] },
    'eruption:n:1': { 0: ['The most violent ____ of Mayon was in 1814.', 'eruption', 'A erupção mais violenta do Mayon foi em 1814.'] },
    'butterfly:n:1': { 1: ['We visited a ____ garden near the volcano.', 'butterfly', 'Visitamos um jardim de borboletas perto do vulcão.'] },
    'branch:n:1': { 0: ['The cloud rat was sleeping on a high ____.', 'branch', 'O rato-das-nuvens estava dormindo num galho alto.'] },
    'binoculars:n:1': { 1: ['She was watching the hornbill through her ____.', 'binoculars', 'Ela estava olhando o calau pelo binóculo.'] },
    'creature:n:1': { 1: ['The cloud rat is a shy and gentle ____.', 'creature', 'O rato-das-nuvens é uma criatura tímida e tranquila.'] },
    'conservation:n:1': { 0: ['The ____ of the forest is important for the birds.', 'conservation', 'A conservação da floresta é importante para as aves.'] },
    'reserve:n:1': { 0: ['The forest around the volcano is a protected ____.', 'reserve', 'A floresta em volta do vulcão é uma reserva protegida.'] },
    'active:adj:1': { 0: ['Mayon looks calm today, but it is still an ____ volcano.', 'active', 'O Mayon parece calmo hoje, mas ainda é um vulcão ativo.'] },
    'native:adj:1': { 0: ['These orchids are ____ to the Philippines.', 'native', 'Estas orquídeas são nativas das Filipinas.'] },
  },
  phrases: {
    'keep-an-eye-out': ['O guia avisa para vocês prestarem atenção nos animais da trilha.', 'Keep an ____ out for cloud rats in the trees.', 'Fiquem de olho nas ratos-das-nuvens nas árvores.'],
    'it-s-worth-the-trip': ['Um amigo pergunta se vale a pena ir até o vulcão.', '“Is the volcano far?” “A bit, but it’s ____ the trip.”', '“O vulcão é longe?” “Um pouco, mas vale a viagem.”'],
    'what-a-view': ['Do alto do mirante, você vê o vulcão e o lago.', 'Look at the rice fields and the volcano. What a ____!', 'Olha os arrozais e o vulcão. Que vista!'],
    'hang-on-a-second': ['Você quer tirar uma foto do calau antes de seguir.', '____ on a second! I want a photo of that hornbill.', 'Espera um segundo! Quero uma foto daquele calau.'],
  },
  talks: {
    'costa-rica': {
      with: 'Grace, da recepção',
      scene: ['At the tour desk of a hostel in Legazpi, you book your trip to the volcano.', 'No balcão de passeios de um hostel em Legazpi, você reserva a ida ao vulcão.'],
      6: ['Don’t worry, it’s very safe. Bring a raincoat and keep an eye out for hornbills!', 'Não se preocupe, é muito seguro. Leve capa de chuva e fique de olho nos calaus!'],
    },
    'costa-rica-coffee': {
      with: 'Mang Ruben, o agricultor',
      scene: ['You visit a small farm of pili nuts and coffee at the foot of the volcano and talk to the farmer.', 'Você visita um sítio de café e de castanha pili ao pé do vulcão e conversa com o agricultor.'],
      title: ['On a farm by the volcano', 'Num sítio ao pé do vulcão: a colheita, a plantação orgânica e a prova do café'],
      4: ['It is! And the soil here is full of old ash, so everything grows well without chemicals.', 'É! E a terra aqui é cheia de cinza antiga, então tudo cresce bem sem química.'],
      5: ['That’s great. Is coffee the most important ____ in these mountains?', 'Que ótimo. O café é o cultivo mais importante destas montanhas?'],
      6: ['No, that’s rice, down there. But the best thing is this. Here, taste our coffee with pili nuts. What do you think?', 'Não, é o arroz, lá embaixo. Mas o melhor é isto. Prove o nosso café com castanha pili. O que acha?'],
    },
    'costa-rica-rafting': {
      with: 'Kenta, um viajante do hostel',

    },
    boss0: {
      scene: ['In the ruins of Cagsawa, Tita Baby leaves her halo-halo stall for ten minutes and shows you the volcano.', 'Nas ruínas de Cagsawa, a Tita Baby larga a barraca de halo-halo por dez minutos e mostra o vulcão a você.'],
      0: ['Ay, a visitor! I’m Tita Baby. Eat first, talk later! Is this your first time in the Philippines?', 'Ai, visita! Eu sou a Tita Baby. Primeiro coma, depois conversamos! É a sua primeira vez nas Filipinas?'],
      2: ['Great! In 1814, that beautiful volcano covered this whole town. Only the bell tower is left!', 'Ótimo! Em 1814, aquele vulcão lindo cobriu esta cidade inteira. Só sobrou a torre do sino!'],
      4: ['Active? It smokes every morning, like my husband! Look at the black rocks on the path.', 'Ativo? Ele solta fumaça toda manhã, igual ao meu marido! Olha as pedras pretas no caminho.'],
      5: ['Are the black rocks on the path old ____?', 'As pedras pretas no caminho são lava antiga?'],
      6: ['Yes, from old eruptions. And please don’t walk on my flowers: some of these plants grow only here!', 'São, de erupções antigas. E, por favor, não pise nas minhas flores: algumas destas plantas só crescem aqui!'],
      7: ['Sure. We’ll stay on the path so we don’t ____ the plants.', 'Claro. Vamos ficar no caminho para não danificar as plantas.'],
      8: ['Good! My heart can’t take any more pain. Can you see that animal up in the tree?', 'Ótimo! O meu coração não aguenta mais sofrer. Está vendo aquele animal lá em cima na árvore?'],
      10: ['It’s a cloud rat. A rat, but beautiful, with long fur! It lives only in the Philippines.', 'É um rato-das-nuvens. Um rato, mas lindo, de pelo comprido! Só existe nas Filipinas.'],
      11: ['That’s amazing! Are cloud rats endangered?', 'Que incrível! Os ratos-das-nuvens correm risco de extinção?', '', ['That’s amazing! Cloud rats are in danger of extinguish?', 'Is amazing! The cloud rats is endangered?', 'That’s amazing! Are cloud rats dangered?']],
      12: ['Some are. The forest is getting smaller, and I cry every time I think about it.', 'Alguns estão. A floresta está diminuindo, e eu choro toda vez que penso nisso.'],
      13: ['That’s why the park ____ a huge area of forest around the volcano.', 'É por isso que o parque preserva uma área enorme de floresta em volta do vulcão.'],
      14: ['Exactly. Now it’s getting dark, and there is smoke at the top. Do you want to go on?', 'Exatamente. Agora está escurecendo, e tem fumaça lá no topo. Quer continuar?'],
      16: ['Good choice! Tomorrow my nephew can take you on the zip line.', 'Boa escolha! Amanhã o meu sobrinho pode levar você na tirolesa.'],
      18: ['At seven, at my stall. And come hungry!', 'Às sete, na minha barraca. E venha com fome!'],
    },
    boss1: {
      scene: ['Tita Baby and her nephew take you on a night walk in the forest at the foot of the volcano.', 'A Tita Baby e o sobrinho levam você para um passeio noturno na floresta ao pé do vulcão.'],
      0: ['Good evening! Tonight we’re going to look for animals that only come out in the dark. I’m terrified. Ready?', 'Boa noite! Hoje vamos procurar os animais que só saem no escuro. Estou apavorada. Vamos?'],
      6: ['No, that one is harmless. But my cousin touched a green one, and his hand was like a balloon!', 'Não, esse aí não faz mal. Mas o meu primo pegou num verde, e a mão dele ficou um balão!'],
      8: ['Good. Now look up. Can you see that cloud rat up there?', 'Ótimo. Agora olhem para cima. Estão vendo aquele rato-das-nuvens lá em cima?'],
      11: ['Amazing! Like the cloud rats, it ____ to life in the trees a long time ago.', 'Incrível! Como os ratos-das-nuvens, ele se adaptou à vida nas árvores há muito tempo.'],
      12: ['Exactly. I tell the same story every night, and I still love it. Oh, it’s starting to rain.', 'Exatamente. Conto a mesma história toda noite, e ainda adoro. Ih, está começando a chover.'],
      16: ['Yes, right behind those trees. Here we are! You were very brave tonight. More than me!', 'Sim, logo atrás daquelas árvores. Chegamos! Você teve muita coragem hoje. Mais do que eu!'],
    },
    boss2: {
      scene: ['A walk up a hill in Legazpi, with Tita Baby, to see the volcano, the sea and the forest.', 'Uma subida a um morro de Legazpi, com a Tita Baby, para ver o vulcão, o mar e a floresta.'],
      0: ['Welcome to the top of my favourite hill! We’re going to cross that bridge between the trees. Are you afraid of heights?', 'Aqui é o alto do meu morro preferido! Vamos atravessar aquela ponte entre as árvores. Você tem medo de altura?'],
      4: ['Listen to the birds! There are hundreds of kinds here.', 'Escute os pássaros! Tem centenas de tipos aqui.'],
      5: ['And the Philippines has more than 700 ____ of birds, right?', 'E as Filipinas têm mais de 700 espécies de aves, né?'],
      8: ['Oh, that’s good luck! Many painters come here and paint the volcano from the top of this hill.', 'Ah, isso dá sorte! Muitos pintores vêm aqui e pintam o vulcão do alto deste morro.'],
      14: ['It is! Every time I look at it, I want to cry. Do you want to see the waterfall too, or go back?', 'É! Toda vez que olho para ele, tenho vontade de chorar. Quer ver a cachoeira também ou voltar?'],
      16: ['No problem. It’s all downhill from here, and there is halo-halo at the end!', 'Sem problema. Daqui é só descida, e no fim tem halo-halo!'],
    },
  },
}
