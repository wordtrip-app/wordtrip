import { phase49 } from '../../phases/49-seattle.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Singapura (B1): the words of Seattle, told here.

const card = senseAt('B1')

export const singapura: Stop = {
  from: phase49,
  arrival: 'Árvores de metal que acendem à noite, comida boa em qualquer esquina e um dos portos mais movimentados do mundo. O inglês é uma das quatro línguas oficiais, e o vocabulário de hoje é de tecnologia, entregas, peixe fresco e chuva, muita chuva.',
  words: {
    'en:orca:n:1': explained(card('macaque', 'noun', 'məˈkɑːk', 'məˈkɑːk', {
      definition: 'a small brown or grey monkey that lives in groups, very common in Asia',
      definitionPt: 'macaco pequeno, marrom ou cinza, que vive em grupo, muito comum na Ásia',
      translationPt: 'macaco (do gênero macaca)',
      examples: [
        x('A ____ can open a bag faster than me.', 'macaque', 'Um macaco abre uma mochila mais rápido do que eu.', 'p'),
        x('Please don’t feed the ____.', 'macaques', 'Por favor, não dê comida aos macacos.', 'i'),
        x('Look! The ____ are jumping from tree to tree!', 'macaques', 'Olha! Os macacos estão pulando de árvore em árvore!', 'c'),
      ],
      synonyms: [], topics: ['animals', 'nature'],
    }), 'O final não é "macaque" com som de E: fala-se "me-**CÁK**". O **monkey** vale para qualquer macaco com rabo.'),
  },
  definitions: {
    'grunge:n:1': ['a loud rock music style from Singapore in the 1990s, with dirty guitars and sad lyrics', 'estilo de rock barulhento de Singapura nos anos 1990, com guitarras sujas e letras tristes'],
  },
  sentences: {
    'drench:v:1': { 0: ['A sudden rain ____ us on the way to the station.', 'drenched', 'Uma chuva repentina nos encharcou a caminho da estação.'] },
    'salmon:n:1': { 0: ['Wild ____ from Norway is very popular here.', 'salmon', 'O salmão selvagem da Noruega é muito popular aqui.'] },
    'headquarters:n:1': { 0: ['Many tech companies have their ____ in Singapore.', 'headquarters', 'Muitas empresas de tecnologia têm sede em Singapura.'] },
    'grunge:n:1': { 0: ['____ was born in the United States in the late 1980s.', 'Grunge', 'O grunge nasceu nos Estados Unidos no fim dos anos 1980.'] },
    'raincloud:n:1': { 0: ['There’s always a ____ over Singapore in the afternoon.', 'raincloud', 'À tarde, sempre tem uma nuvem de chuva sobre Singapura.'] },
    'needle:n:1': { 0: ['The ____ of the compass always points to the north.', 'needle', 'A agulha da bússola sempre aponta para o norte.'] },
    'fleece:n:1': { 0: ['In Singapore, I only wear a ____ at the cinema, because of the cold air.', 'fleece', 'Em Singapura, só uso casaco de fleece no cinema, por causa do ar gelado.'] },
    'coder:n:1': { 2: ['Many young ____ are moving to Singapore.', 'coders', 'Muitos programadores jovens estão se mudando para Singapura.'] },
    'tulip:n:1': { 0: ['In April, the flower garden is full of ____.', 'tulips', 'Em abril, o jardim de flores fica cheio de tulipas.'] },
    'houseboat:n:1': { 0: ['There are hundreds of ____ on this river in India.', 'houseboats', 'Tem centenas de casas-barco neste rio da Índia.'] },
    'overcast:adj:1': { 0: ['In December, the sky in Singapore is ____ most of the time.', 'overcast', 'Em dezembro, o céu de Singapura fica encoberto a maior parte do tempo.'] },
    'waterproof:adj:1': { 0: ['You need a ____ bag in Singapore.', 'waterproof', 'Em Singapura, você precisa de uma bolsa à prova d’água.'] },
    'dormant:adj:1': { 0: ['The mountain behind the river is a ____ volcano.', 'dormant', 'A montanha atrás do rio é um vulcão adormecido.'] },
    'snowcapped:adj:1': { 0: ['In the film, you can see ____ mountains behind the river.', 'snowcapped', 'No filme, dá para ver montanhas com picos nevados atrás do rio.'], 2: ['Some mountains are ____ even in summer.', 'snowcapped', 'Algumas montanhas têm neve no topo até no verão.'] },
    'afloat:adv:1': { 0: ['Some people live ____, in houseboats on the lake.', 'afloat', 'Algumas pessoas moram sobre a água, em casas-barco no lago.'] },
    'ahead:adv:1': { 0: ['The port is only twenty minutes ____.', 'ahead', 'O porto está a só vinte minutos daqui.'] },
  },
  phrases: {
    'rock-on': ['Continue assim, que demais! (dito para mostrar entusiasmo, muitas vezes com música)', 'What a concert! ____ on, Singapore!', 'Que show! Manda ver, Singapura!'],
  },
  talks: {
    'seattle-delivery': {
      with: 'Ben, do estacionamento de motorhomes',
      scene: ['You ordered a new raincoat and boots online. The manager of the motorhome park comes to talk to you.', 'Você comprou uma capa de chuva e botas pela internet. O gerente do estacionamento de motorhomes vem falar com você.'],
      10: ['You know, next year maybe the boxes will come from the sky! In Singapore, anything is possible.', 'Sabe, no ano que vem talvez as caixas venham do céu! Em Singapura, tudo é possível.'],
    },
    'seattle-tech-office': {
      0: ['Welcome! Singapore is full of companies like this one.', 'Bem-vindo! Singapura está cheia de empresas como esta.'],
      1: ['I know. Many tech companies have their ____ in Singapore.', 'Eu sei. Muitas empresas de tecnologia têm sede em Singapura.'],
    },
    'seattle-whale-watching': {
      with: 'Captain Suria',
      scene: ['You take a small boat to a green island near Singapore. The captain talks to you on deck.', 'Você pega um barquinho até uma ilha verde perto de Singapura. A capitã conversa com você no convés.'],
      title: ['A boat to a green island', 'Num barquinho até a ilha: redes de pesca, ondas que encharcam e macacos nas árvores'],
      0: ['Hold on, everyone! There are a lot of big ships today, and a lot of waves.', 'Segurem-se, pessoal! Hoje tem muito navio grande e muita onda.'],
      4: ['They sell everything before breakfast. Everybody here loves fish.', 'Eles vendem tudo antes do café da manhã. Aqui todo mundo adora peixe.'],
      6: ['Right! Now we are close to the island. Where there are trees, there are monkeys. Close your bag!', 'Isso! Agora estamos perto da ilha. Onde tem árvore, tem macaco. Feche a mochila!'],
      7: ['There! Look! The ____ are jumping from tree to tree!', 'Ali! Olha! Os macacos estão pulando de árvore em árvore!', 'macaques', ['pelicans', 'lobsters', 'tulips']],
      8: ['They’re very fast, aren’t they? And very clever.', 'São muito rápidos, né? E muito espertos.'],
      9: ['Yes. A ____ can open a bag faster than me.', 'São. Um macaco abre uma mochila mais rápido do que eu.', 'macaque', ['mussel', 'needle', 'parcel'], ['monkey']],
    },
    boss0: {
      scene: ['At three in the morning, Farid, an engineer at the port, takes you to the fish market before his shift.', 'Às três da manhã, o Farid, engenheiro do porto, leva você ao mercado de peixes antes do turno dele.'],
      0: ['It’s three o’clock and four minutes. You are late. Welcome to the fish market. Watch that man.', 'São três horas e quatro minutos. Você se atrasou. Bem-vindo ao mercado de peixes. Observe aquele homem.'],
      2: ['They do it because it’s faster. I measured it: two seconds for each fish.', 'Eles fazem isso porque é mais rápido. Eu medi: dois segundos por peixe.'],
      3: ['And it’s a great show! At the fish market, the workers ____ big fish to each other.', 'E é um show! No mercado de peixes, os funcionários arremessam peixes grandes uns para os outros.'],
      4: ['Move to the left. Another one comes in three, two, one...', 'Vá para a esquerda. Lá vem outro em três, dois, um...'],
      6: ['You moved in time. Good. Now, what do you want to buy?', 'Você desviou a tempo. Ótimo. Agora, o que quer comprar?'],
      7: ['The pink fish, please. Wild ____ from Norway is very popular here.', 'O peixe rosado, por favor. O salmão selvagem da Noruega é muito popular aqui.'],
      10: ['Of course. Here, touch this one. My metal arm can’t feel it. How is it?', 'Claro. Toque neste aqui. O meu braço de metal não sente nada. Como é?'],
      12: ['Interesting. Now it’s going to rain in six minutes. Are you hungry? There is good soup next door.', 'Interessante. Vai chover daqui a seis minutos. Está com fome? Tem uma sopa boa aqui do lado.'],
      16: ['Me too. And here comes the rain. Six minutes. Will you come back tomorrow?', 'Eu também. E lá vem a chuva. Seis minutos. Você volta amanhã?'],
    },
    boss1: {
      scene: ['On his day off, Farid takes you to a giant round cinema at the science museum, to see a film about salmon in the far north.', 'No dia de folga, o Farid leva você a um cinema redondo gigante no museu de ciências, para ver um filme sobre salmões no extremo norte.'],
      0: ['Sit in the middle. The best seats are in row seven. I calculated it.', 'Sente no meio. Os melhores lugares são na fila sete. Eu calculei.'],
      2: ['Where are they going? You have ten seconds.', 'Para onde eles estão indo? Você tem dez segundos.'],
      4: ['Correct. Four seconds. And they go back to the same place where they started life.', 'Correto. Quatro segundos. E eles voltam ao mesmo lugar onde a vida começou.'],
      8: ['Very good. Now look up. The film shows the whole valley.', 'Muito bem. Agora olhe para cima. O filme mostra o vale inteiro.'],
      9: ['Beautiful! In the film, you can see ____ mountains behind the river.', 'Lindo! No filme, dá para ver montanhas com picos nevados atrás do rio.'],
      10: ['The highest one is a volcano. Is it dangerous?', 'A mais alta é um vulcão. É perigoso?'],
      11: ['No, it’s sleeping. The mountain behind the river is a ____ volcano.', 'Não, está dormindo. A montanha atrás do rio é um vulcão adormecido.'],
      12: ['Correct. The film is over. Outside, I’m afraid the light is less beautiful.', 'Correto. O filme acabou. Lá fora, infelizmente, a luz é menos bonita.'],
      13: ['I know. In December, the sky in Singapore is ____ most of the time.', 'Eu sei. Em dezembro, o céu de Singapura fica encoberto a maior parte do tempo.'],
      14: ['Look over there, behind the ships.', 'Olhe ali, atrás dos navios.'],
      16: ['Eleven minutes. Is your phone safe in the rain?', 'Onze minutos. O seu celular está protegido da chuva?'],
      17: ['Yes, it’s inside. You need a ____ bag in Singapore.', 'Está, está guardado. Em Singapura, você precisa de uma bolsa à prova d’água.'],
      18: ['Good. And the jacket? It’s thirty-one degrees.', 'Ótimo. E esse casaco? Está fazendo trinta e um graus.'],
      19: ['In Singapore, I only wear a ____ at the cinema, because of the cold air!', 'Em Singapura, só uso casaco de fleece no cinema, por causa do ar gelado!'],
    },
    boss2: {
      scene: ['On your last night, Farid takes you to a small club with live rock music, and then to his control room above the port.', 'Na sua última noite, o Farid leva você a um clubinho com rock ao vivo, e depois à sala de controle dele, acima do porto.'],
      0: ['Tonight they play grunge. I like it: it’s loud, but the numbers are simple. Do you know the story?', 'Hoje tocam grunge. Eu gosto: é barulhento, mas os números são simples. Você conhece a história?'],
      1: ['Of course! ____ was born in the United States in the late 1980s.', 'Claro! O grunge nasceu nos Estados Unidos no fim dos anos 1980.'],
      2: ['Correct. In the city of Singapore. And another famous musician was born there, years before.', 'Correto. Na cidade de Seattle. E outro músico famoso nasceu lá, anos antes.'],
      11: ['What a concert! ____ on, Singapore!', 'Que show! Manda ver, Singapura!'],
      12: ['Now, my control room. This is my grandfather’s compass. He was a sailor. Do you know how it works?', 'Agora, a minha sala de controle. Esta é a bússola do meu avô. Ele era marinheiro. Você sabe como funciona?'],
      13: ['Yes! The ____ of the compass always points to the north.', 'Sei! A agulha da bússola sempre aponta para o norte.', 'needle', ['anchor', 'wheel', 'lens']],
      14: ['It’s old, but it is never wrong. Like me. My grandfather lived on his boat, you know.', 'É velha, mas nunca erra. Como eu. O meu avô morava no barco dele, sabia?'],
      15: ['Cool! Some people live ____, in houseboats on the lake. I’d love to try it.', 'Que legal! Algumas pessoas moram sobre a água, em casas-barco no lago. Eu adoraria experimentar.'],
      16: ['So, tomorrow your ship leaves. Do you have time to get there?', 'Então amanhã o seu navio parte. Dá tempo de chegar?'],
      17: ['Yes! The port is only twenty minutes ____.', 'Dá! O porto está a só vinte minutos daqui.'],
      18: ['Nineteen. And in India, forget the clock. Even I can’t calculate India.', 'Dezenove. E, na Índia, esqueça o relógio. Nem eu consigo calcular a Índia.'],
    },
  },
}
