import { phase41 } from '../../phases/41-monument-valley.ts'
import { phrase, senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Sossusvlei (B1): the words of Monument Valley, told here.

const card = senseAt('B1')

export const sossusvlei: Stop = {
  from: phase41,
  arrival: 'As dunas vermelhas chegam a mais de trezentos metros, e no fundo do vale branco há árvores mortas há séculos. Silêncio completo. O vocabulário de hoje é de deserto, cavalos, cinema, família e tradições.',
  words: {
    'en:butte:n:1': explained(card('salt pan', 'noun', 'ˈsɔːlt pæn', 'ˈsɔːlt pæn', {
      definition: 'a flat area of white ground, covered with salt, where water has dried up',
      definitionPt: 'área plana de chão branco, coberta de sal, onde a água secou',
      translationPt: 'salina, planície de sal',
      examples: [
        x('The two ____ look like big mirrors.', 'salt pans', 'As duas planícies de sal parecem espelhos enormes.', 'p'),
        x('We walked across the ____ in the morning.', 'salt pan', 'Atravessamos a planície de sal a pé de manhã.', 's'),
        x('After the rain, the ____ will turn into a lake.', 'salt pan', 'Depois da chuva, a planície de sal vai virar um lago.', 'f'),
      ],
      synonyms: [], topics: ['nature', 'places'],
    }), 'Não é panela de sal: **pan** aqui é uma bacia rasa no chão. Na África do Sul e na Namíbia, também se diz **vlei**.'),
    'en:hogan:n:1': explained(card('oryx', 'noun', 'ˈɔːrɪks', 'ˈɒrɪks', {
      definition: 'a large African antelope with long straight horns and a black and white face',
      definitionPt: 'antílope africano grande, de chifres longos e retos e cara preta e branca',
      translationPt: 'órix',
      examples: [
        x('An ____ can live for weeks without a drink of water.', 'oryx', 'Um órix consegue viver semanas sem beber água.', 'm'),
        x('We saw an ____ alone on the red dune.', 'oryx', 'Vimos um órix sozinho na duna vermelha.', 's'),
        x('Two ____ are walking slowly across the sand.', 'oryxes', 'Dois órix estão andando devagar pela areia.', 'c'),
      ],
      synonyms: [], topics: ['animals', 'nature'],
    }), 'Na Namíbia, é o animal do brasão do país. O plural é **oryxes** ou só **oryx**.'),
    'en:frybread:n:1': explained(card('biltong', 'noun', 'ˈbɪltɔːŋ', 'ˈbɪltɒŋ', {
      definition: 'dried meat with salt and spices, a popular snack in southern Africa',
      definitionPt: 'carne seca com sal e temperos, petisco popular no sul da África',
      translationPt: 'biltong (carne seca)',
      examples: [
        x('My aunt makes ____ with salt and black pepper.', 'biltong', 'Minha tia faz biltong com sal e pimenta-do-reino.', 'p'),
        x('We ate ____ with bread at the market.', 'biltong', 'Comemos biltong com pão na feira.', 's'),
        x('You can keep ____ for months without a fridge.', 'biltong', 'Dá para guardar biltong por meses sem geladeira.', 'm'),
      ],
      synonyms: [], topics: ['food'],
    }), 'Vem do africâner. É parecido com o **jerky** americano, mas mais grosso e curado com vinagre.'),
    'en:phr:how-do-you-say-it-in-navajo': explained(phrase('How do you say it in Nama?', 'ˌhaʊ də jə ˈseɪ ɪt ɪn ˈnɑːmə', 'ˌhaʊ də jə ˈseɪ ɪt ɪn ˈnɑːmə', {
      cefr: 'B1', topics: ['people'],
      definition: 'used to ask for a word in the language of one people of Namibia',
      definitionPt: 'Na Namíbia, você quer aprender uma palavra na língua do povo nama.',
      translationPt: 'Como se diz isso em nama?',
      example: { text: 'How do you say “thank you” in ____?', answer: 'Nama', wrong: ['Sand', 'Desert', 'Horse'], pt: 'Como se diz “obrigado” em nama?' },
    }), 'O nama é uma língua de cliques: alguns sons parecem estalos da língua. **How do you say it in…?** serve para qualquer idioma.'),
  },
  definitions: {
    'howl:v:1': ['(of a dog, wolf or jackal) to make a long, loud cry', '(um cachorro, lobo ou chacal) soltar um grito longo e alto'],
    'western:n:1': ['a film about riders in the Old West', 'filme sobre cavaleiros no Velho Oeste'],
  },
  sentences: {
    'tower:v:1': { 0: ['The red dunes ____ over the desert.', 'tower', 'As dunas vermelhas se erguem acima do deserto.'] },
    'mount:v:1': { 2: ['The rider ____ his horse very fast.', 'mounts', 'O cavaleiro monta no cavalo bem rápido.'] },
    'narrate:v:1': { 2: ['A local guide will ____ the history of the valley.', 'narrate', 'Um guia local vai narrar a história do vale.'] },
    'howl:v:1': { 0: ['A jackal was ____ near our camp.', 'howling', 'Um chacal estava uivando perto do nosso acampamento.'] },
    'shoot:v:1': { 0: ['A famous director ____ an action film in this desert.', 'shot', 'Um diretor famoso rodou um filme de ação neste deserto.'] },
    'pinnacle:n:1': { 0: ['The old ____ called the Finger of God fell in 1988.', 'pinnacle', 'O velho pináculo chamado Dedo de Deus caiu em 1988.'] },
    'rug:n:1': { 1: ['A Nama ____ can cost thousands of dollars.', 'rug', 'Um tapete nama pode custar milhares de dólares.'] },
    'tribe:n:1': { 0: ['The Himba are a small ____ in the north of Namibia.', 'tribe', 'Os himbas são uma tribo pequena do norte da Namíbia.'] },
    'elder:n:1': { 0: ['In the Nama culture, people listen to the ____.', 'elders', 'Na cultura nama, as pessoas escutam os mais velhos.'] },
    'stallion:n:1': { 1: ['The rider rode a white ____ in the film.', 'stallion', 'O cavaleiro montava um garanhão branco no filme.'] },
    'director:n:1': { 0: ['The ____ chose this desert for his next film.', 'director', 'O diretor escolheu este deserto para o seu próximo filme.'] },
    'windswept:adj:1': { 0: ['The top of the dune is ____ and cold.', 'windswept', 'O alto da duna é frio e batido pelo vento.'] },
    'scattered:adj:1': { 0: ['A few dead trees are ____ across the valley.', 'scattered', 'Algumas árvores mortas estão espalhadas pelo vale.'] },
    'weathered:adj:1': { 1: ['The rider had a ____ face and kind eyes.', 'weathered', 'O cavaleiro tinha o rosto castigado pelo sol e olhos bondosos.'] },
    'ancestral:adj:1': { 0: ['This desert is the ____ land of the Nama.', 'ancestral', 'Este deserto é a terra ancestral dos namas.'] },
  },
  phrases: {

  },
  talks: {
    'monument-valley-jeep': {
      with: 'Petrus, o guia',
      scene: ['You get into an open jeep with a local guide for a tour of the red dunes.', 'Você sobe num jipe aberto com um guia local para um passeio pelas dunas vermelhas.'],
      title: ['The jeep tour', 'O passeio de jipe: dunas gigantes, arenito e os filmes gravados no deserto'],
      0: ['Good morning! Hold your hat. Welcome to the oldest desert in the world!', 'Bom dia! Segure o chapéu. Bem-vindo ao deserto mais antigo do mundo!'],
      1: ['Wow, look! The red dunes ____ over the desert.', 'Uau, olha! As dunas vermelhas se erguem acima do deserto.'],
      2: ['The biggest is more than three hundred metres high. And do you see those white places, down there?', 'A maior tem mais de trezentos metros. E está vendo aqueles lugares brancos, lá embaixo?'],
      3: ['Yes! The two ____ look like big mirrors.', 'Estou! As duas planícies de sal parecem espelhos enormes.', 'salt pans', ['sandstorms', 'campfires', 'silhouettes']],
      4: ['Very old dunes became hard, like these rocks here.', 'Dunas muito antigas ficaram duras, como estas pedras aqui.'],
      6: ['Famous films were made here, too. Do you like old rider films?', 'Filmes famosos também foram feitos aqui. Você gosta de filme antigo de caubói?'],
      8: ['Here they prefer fast cars. They come with cameras, lorries and a lot of dust.', 'Aqui preferem carros velozes. Eles vêm com câmeras, caminhões e muita poeira.'],
      9: ['I heard about it. A famous director ____ an action film in this desert.', 'Ouvi falar. Um diretor famoso rodou um filme de ação neste deserto.'],
      10: ['Right. And another one is coming next month.', 'Isso. E mês que vem chega mais um.'],
      11: ['I see. The ____ chose this desert for his next film.', 'Entendi. O diretor escolheu este deserto para o seu próximo filme.'],
      12: ['I drive his jeep! Now, on the way south, look for the place of a famous rock.', 'Eu dirijo o jipe dele! Agora, no caminho para o sul, procure o lugar de uma pedra famosa.'],
      13: ['I read about it: the old ____ called the Finger of God fell in 1988, right?', 'Eu li sobre ela: o velho pináculo chamado Dedo de Deus caiu em 1988, né?'],
      14: ['Yes, one night in December. In the desert, even the rocks get tired.', 'Sim, numa noite de dezembro. No deserto, até as pedras se cansam.'],
    },
    'monument-valley-horse': {
      with: 'Lena, do sítio',
      scene: ['At a small farm, a young woman gives you a horse for a ride through the desert.', 'Num sítio, uma jovem empresta um cavalo para um passeio pelo deserto.'],
      10: ['We need to go back. Turn Thunder around and ride to the farm.', 'Precisamos voltar. Dê meia-volta com o Thunder e vá para o sítio.'],
      12: ['Yes. Good job! You are a real rider now.', 'Sim. Muito bem! Agora você sabe cavalgar de verdade.'],
    },
    'monument-valley-photo': {
      with: 'Kenji, um turista',
      scene: ['Among the black trees of Deadvlei, many tourists stop to take photos.', 'Entre as árvores pretas de Deadvlei, muitos turistas param para tirar fotos.'],
      title: ['A photo among the black trees', 'Nas árvores mortas de Deadvlei: a foto, as silhuetas e o rumo para o oeste'],
      1: ['Yes! Everybody knows these trees. And on the way here, tourists are ____ the famous road, too.', 'Estou! Todo mundo conhece estas árvores. E, no caminho para cá, os turistas também ficam fotografando a estrada famosa.'],
      2: ['Ha! Me too. Do you want a photo of you? Stand next to that tree. Don’t touch it, it’s hundreds of years old!', 'Rá! Eu também. Quer uma foto sua? Fique ao lado daquela árvore. Não toque, ela tem centenas de anos!'],
      9: ['To the sea! Tomorrow we will drive ____ for eight hours.', 'Para o mar! Amanhã vamos dirigir para o oeste por oito horas.'],
    },
    boss0: {
      scene: ['Uncle Hendrik invites you into his house at the foot of the dunes, where his wife is making a rug.', 'O Tio Hendrik convida você para a casa dele, ao pé das dunas, onde a esposa está fazendo um tapete.'],
      0: ['Come in, come in! I’m Hendrik, but everybody here calls me Uncle. Even my dog.', 'Entre, entre! Eu sou o Hendrik, mas todo mundo aqui me chama de Tio. Até o meu cachorro.'],
      1: ['Thank you! How do you say “thank you” in ____?', 'Obrigado! Como se diz “obrigado” em nama?', 'Nama', ['Sand', 'Desert', 'Horse']],
      2: ['“Kai aios”! Ha ha! Say it again! ... No, now you said something about my nose.', '“Kai aios”! Rá, rá! Fale de novo! ... Não, agora você falou alguma coisa do meu nariz.'],
      3: ['Sorry! On the way here, we saw an ____ alone on the red dune.', 'Desculpe! No caminho para cá, vimos um órix sozinho na duna vermelha.', 'oryx', ['elder', 'outlaw', 'weaver']],
      4: ['That’s Oupa. He thinks he is the boss of the desert. Sit, please.', 'É o Oupa. Ele acha que é o dono do deserto. Sente, por favor.'],
      6: ['Of my wife’s rug? Take ten! She likes to be famous.', 'Do tapete da minha esposa? Tire dez! Ela gosta de ser famosa.'],
      7: ['Is it true that she wove this ____ with wool from your own sheep?', 'É verdade que ela teceu este tapete com lã das ovelhas de vocês?'],
      8: ['Yes. I have forty sheep. When I was a little boy, I slept next to them every night.', 'É. Tenho quarenta ovelhas. Quando eu era pequeno, dormia ao lado delas toda noite.'],
      10: ['Ha! Then he and I have the same bad knees. And my wife learned from her mother.', 'Rá! Então ele e eu temos os mesmos joelhos ruins. E a minha esposa aprendeu com a mãe dela.'],
      11: ['So her mother is a ____, too? She makes rugs at home?', 'Então a mãe dela também é tecelã? Ela faz tapetes em casa?'],
      12: ['Ninety-four years old and faster than all of us. Every rug tells a story of the family.', 'Noventa e quatro anos e mais rápida do que todos nós. Cada tapete conta uma história da família.'],
      14: ['My son inherited only my laugh. Listen! Ha ha! Now, are you hungry?', 'O meu filho só herdou a minha risada. Escute! Rá, rá! Agora, está com fome?'],
      15: ['Yes! We ate ____ with bread at the market yesterday. It was delicious!', 'Estou! Comemos biltong com pão na feira ontem. Estava uma delícia!', 'biltong', ['juniper', 'campfire', 'sandstone']],
      16: ['Then you must try my aunt’s. It’s so hard that I broke a tooth in 1989.', 'Então você precisa provar o da minha tia. É tão duro que quebrei um dente em 1989.'],
      17: ['Thank you, Uncle Hendrik. This desert is the ____ land of the Nama, and I feel welcome here.', 'Obrigado, Tio Hendrik. Este deserto é a terra ancestral dos namas, e eu me sinto bem-vindo aqui.'],
    },
    boss1: {
      scene: ['At night, Uncle Hendrik’s family makes a fire in the sand, and his cousin tells old stories.', 'À noite, a família do Tio Hendrik faz uma fogueira na areia, e o primo dele conta histórias antigas.'],
      0: ['Come, sit by the fire. My cousin is going to tell a story. He is very bad at it. Ha ha!', 'Venha, sente perto do fogo. O meu primo vai contar uma história. Ele é péssimo nisso. Rá, rá!'],
      2: ['I’m joking. He’s the best in the desert. He learned everything from our grandmother.', 'Brincadeira. Ele é o melhor do deserto. Aprendeu tudo com a nossa avó.'],
      3: ['Great! Will your cousin ____ the history of the valley?', 'Ótimo! O seu primo vai narrar a história do vale?'],
      11: ['Yes! A jackal was ____ near our camp.', 'Sim! Um chacal estava uivando perto do nosso acampamento.'],
      12: ['In our stories, Jackal is very clever. He always tricks the lion. Like me with my wife!', 'Nas nossas histórias, o Chacal é muito esperto. Ele sempre engana o leão. Como eu com a minha esposa!'],
      14: ['Me too. But don’t tell anybody that I can be quiet. And look up. No city lights here.', 'Eu também. Mas não conte a ninguém que eu sei ficar quieto. E olhe para cima. Aqui não tem luz de cidade.'],
      16: ['Ha! It’s cold, but OK. I will bring blankets. And tomorrow my mother-in-law will bless you before your trip.', 'Rá! Faz frio, mas tudo bem. Vou trazer cobertores. E amanhã a minha sogra vai abençoar você antes da viagem.'],
      19: ['Good night, Uncle Hendrik. Now I know: you should speak ____ to the elders.', 'Boa noite, Tio Hendrik. Agora eu sei: devemos falar com respeito com os mais velhos.'],
    },
    boss2: {
      scene: ['At sunrise, you climb the highest dune with Uncle Hendrik.', 'Ao nascer do sol, você sobe a duna mais alta com o Tio Hendrik.'],
      0: ['One step up, half a step down! That’s how you climb sand. ... Sit. Watch.', 'Um passo para cima, meio para baixo! É assim que se sobe areia. ... Sente. Olhe.'],
      1: ['Wow. In the morning, the rocks ____ in the sun.', 'Uau. De manhã, as pedras cintilam no sol.'],
      2: ['And the sand changes colour. In ten minutes it goes from pink to red. Look at your shoes!', 'E a areia muda de cor. Em dez minutos, passa do rosa ao vermelho. Olhe os seus sapatos!'],
      5: ['Yes, the top of the dune is ____ and cold.', 'É, o alto da duna é frio e batido pelo vento.'],
      8: ['Yes. Beetles, lizards, my friend the oryx... The beetles drink the fog! Look down, in the white valley.', 'Tem. Besouros, lagartos, meu amigo órix... Os besouros bebem a neblina! Olhe lá embaixo, no vale branco.'],
      9: ['Yes, a few dead trees are ____ across the valley.', 'Sim, algumas árvores mortas estão espalhadas pelo vale.'],
      10: ['They died before my grandfather’s grandfather was born. And my old hut is behind them.', 'Elas morreram antes de o avô do meu avô nascer. E a minha cabana velha fica atrás delas.'],
      11: ['I can see it. The old hut has ____ wooden walls.', 'Estou vendo. A velha cabana tem paredes de madeira gastas pelo tempo.'],
      14: ['He is waiting for me. I owe him an apple. Do you have your camera?', 'Ele está me esperando. Devo uma maçã a ele. Está com a câmera?'],
      16: ['And now the sun climbs the dune, faster than us... Ha ha!', 'E agora o sol sobe a duna, mais rápido do que a gente... Rá, rá!'],
      18: ['Time to go down. We slide! On three... Ha ha ha!', 'Hora de descer. Escorregando! No três... Rá, rá, rá!'],
      19: ['Wait, one more minute. No phones, no cars, only the wind. Time stands ____ here. I will miss it.', 'Espere, só mais um minuto. Sem celular, sem carros, só o vento. Aqui o tempo para. Vou sentir saudade.'],
    },
  },
}
