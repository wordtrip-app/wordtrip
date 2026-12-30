import { phase36 } from '../../phases/36-orlando.ts'
import { phrase, senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Popeye Village (B1): the words of Orlando, told here.

const card = senseAt('B1')

export const popeyeVillage: Stop = {
  from: phase36,
  arrival: 'Uma vila de casinhas tortas e coloridas na beira de uma enseada de água transparente. Ninguém nunca morou nela: é cenário de filme. O vocabulário de hoje é de parque de diversões, fantasia e chuva de surpresa.',
  words: {
    'en:queue:v:1': explained(card('moan', 'verb', 'moʊn', 'məʊn', {
      definition: 'to complain all the time about small things',
      definitionPt: 'reclamar o tempo todo de coisas pequenas',
      translationPt: 'resmungar, reclamar',
      examples: [
        x('The kids ____ in the queue for two hours.', 'moaned', 'As crianças resmungaram na fila por duas horas.', 's'),
        x('My uncle ____ about the weather every day.', 'moans', 'O meu tio reclama do tempo todo dia.', 'p'),
        x('Stop ____! We’re almost there.', 'moaning', 'Pare de reclamar! Estamos quase chegando.', 'm'),
      ],
      synonyms: ['complain'], topics: ['communication'],
    }), 'Muito comum no Reino Unido: **to moan about the weather**. Quem vive reclamando é **a moaner**. Nos EUA, **moan** é mais gemer.'),
    'en:stroller:n:1': explained(card('pushchair', 'noun', 'ˈpʊʃtʃer', 'ˈpʊʃtʃeə', {
      definition: 'a small chair on wheels for a baby or young child',
      definitionPt: 'cadeirinha com rodas para bebê ou criança pequena',
      translationPt: 'carrinho de bebê',
      examples: [
        x('Parents can hire a ____ at the entrance.', 'pushchair', 'Os pais podem alugar um carrinho de bebê na entrada.', 'p'),
        x('The baby is sleeping in the ____.', 'pushchair', 'O bebê está dormindo no carrinho.', 'c'),
        x('We left the ____ outside the shop.', 'pushchair', 'Deixamos o carrinho do lado de fora da loja.', 's'),
      ],
      synonyms: ['stroller', 'buggy'], topics: ['family'],
    }), 'Reino Unido: **pushchair** ou **buggy**. EUA: **stroller**. O carrinho deitado, de recém-nascido, é **pram** no Reino Unido.'),
    'en:poncho:n:1': explained(card('anorak', 'noun', 'ˈænəræk', 'ˈænəræk', {
      definition: 'a light jacket with a hood that keeps out the rain and wind',
      definitionPt: 'jaqueta leve com capuz que protege da chuva e do vento',
      translationPt: 'corta-vento, jaqueta impermeável',
      examples: [
        x('We bought a plastic ____ when the rain started.', 'anorak', 'Compramos um corta-vento de plástico quando começou a chuva.', 's'),
        x('You will get wet without an ____.', 'anorak', 'Você vai se molhar sem um corta-vento.', 'f'),
        x('Everybody on the boat is wearing an ____.', 'anorak', 'Todo mundo no barco está usando corta-vento.', 'c'),
      ],
      synonyms: ['windbreaker'], topics: ['clothes'],
    }), 'Veio da língua da Groenlândia. No Reino Unido, chamar alguém de **an anorak** é dizer que a pessoa é obcecada por um assunto chato.'),
    'en:airboat:n:1': explained(card('bouncy castle', 'noun', 'ˌbaʊnsi ˈkæsəl', 'ˌbaʊnsi ˈkɑːsəl', {
      definition: 'a big plastic castle full of air for children to jump on',
      definitionPt: 'castelo grande de plástico, cheio de ar, para as crianças pularem',
      translationPt: 'pula-pula inflável',
      examples: [
        x('We jumped on the ____ for an hour.', 'bouncy castle', 'Pulamos no pula-pula por uma hora.', 's'),
        x('Take off your shoes on the ____.', 'bouncy castle', 'Tire os sapatos no pula-pula.', 'm'),
        x('There will be a ____ at my son’s party.', 'bouncy castle', 'Vai ter pula-pula na festa do meu filho.', 'f'),
      ],
      synonyms: ['bounce house'], topics: ['people', 'hobbies'],
    }), 'Reino Unido: **bouncy castle**, mesmo quando não tem forma de castelo. EUA: **bounce house** ou **moon bounce**.'),
    'en:churro:n:1': explained(card('ice lolly', 'noun', 'ˌaɪs ˈlɑːli', 'ˌaɪs ˈlɒli', {
      definition: 'sweet flavoured ice on a stick',
      definitionPt: 'gelo doce, com sabor, no palito',
      translationPt: 'picolé (de fruta)',
      examples: [
        x('I ate a strawberry ____ in two minutes.', 'ice lolly', 'Tomei um picolé de morango em dois minutos.', 's'),
        x('They sell ____ near the beach.', 'ice lollies', 'Vendem picolés perto da praia.', 'p'),
        x('I will buy an ____ for each of you.', 'ice lolly', 'Vou comprar um picolé para cada um de vocês.', 'f'),
      ],
      synonyms: ['popsicle'], topics: ['food'],
    }), 'Reino Unido: **ice lolly**. EUA: **popsicle**, que era marca. O pirulito britânico é **lollipop**, ou só **lolly**.'),
    'en:phr:where-s-the-lost-and-found': explained(phrase('Where’s lost property?', 'ˌwerz ˌlɔːst ˈprɑːpərti', 'ˌweəz ˌlɒst ˈprɒpəti', {
      cefr: 'B1', topics: ['transport'],
      definition: 'a question to find the place that keeps lost things',
      definitionPt: 'pergunta para achar o lugar que guarda coisas perdidas',
      translationPt: 'Onde fica o achados e perdidos?',
      example: { text: 'I lost my phone on the ride. Where’s lost ____?', answer: 'property', wrong: ['proper', 'house', 'things'], pt: 'Perdi meu celular no brinquedo. Onde fica o achados e perdidos?' },
    }), 'Reino Unido: **lost property**, sem **the**. EUA: **the lost and found**.'),
  },
  sentences: {
    'mascot:n:1': { 0: ['The village ____ waved at us from the parade.', 'mascot', 'O mascote da vila acenou para a gente no desfile.'] },
    'castle:n:1': { 0: ['The little wooden ____ is in the middle of the village.', 'castle', 'O castelinho de madeira fica no meio da vila.'] },
    'wand:n:1': { 0: ['She bought a magic ____ at the village shop.', 'wand', 'Ela comprou uma varinha mágica na loja da vila.'] },
    'dragon:n:1': { 0: ['A huge ____ breathes fire on top of the old bakery.', 'dragon', 'Um dragão enorme cospe fogo em cima da antiga padaria.'] },
    'cartoon:n:1': { 0: ['I watched the Popeye ____ every Saturday morning as a kid.', 'cartoon', 'Eu via o desenho do Popeye todo sábado de manhã quando era criança.'] },
    'grove:n:1': { 0: ['A long time ago, this valley was full of olive ____.', 'groves', 'Há muito tempo, este vale era cheio de olivais.'], 1: ['We had a picnic in an orange ____.', 'grove', 'Fizemos um piquenique num laranjal.'] },
    'thunderstorm:n:1': { 0: ['In autumn, there is sometimes a sudden ____.', 'thunderstorm', 'No outono, às vezes cai um temporal de repente.'] },
    'animated:adj:1': { 2: ['They are making an ____ series about the island.', 'animated', 'Estão fazendo uma série animada sobre a ilha.'] },
  },
  phrases: {

  },
  talks: {
    'orlando-ride-line': {
      scene: ['You take your nephew to the fastest ride at a small funfair near the village.', 'Você leva o seu sobrinho ao brinquedo mais rápido de um parquinho perto da vila.'],
      0: ['Hi! Welcome to Space Rocket, the fastest ride in Malta!', 'Oi! Bem-vindos ao Foguete Espacial, o brinquedo mais rápido de Malta!'],
    },
    'orlando-summer-rain': {
      with: 'Louis, o turista do abrigo',
      scene: ['A sudden storm starts in the village, and you run to a shelter with another tourist.', 'Um temporal repentino começa na vila, e você corre para um abrigo com outro turista.'],
      title: ['A sudden storm', 'No temporal de surpresa: o toró, o corta-vento, os raios e o sapato encharcado'],
      3: ['Me neither. We bought a plastic ____ when the rain started, but it’s too small.', 'Eu também não. Compramos um corta-vento de plástico quando começou a chuva, mas é pequeno demais.', 'anorak', ['wand', 'harness', 'mascot']],
      4: ['And why did they close the funfair?', 'E por que fecharam o parquinho?'],
      8: ['That’s Malta! But how are your feet?', 'Malta é assim! Mas e os seus pés?'],
    },
    'orlando-guest-services': {
      scene: ['You lose your phone in the village and go to the information desk.', 'Você perde o celular na vila e vai ao balcão de informações.'],
      title: ['At the information desk', 'No balcão de informações: o celular perdido, o carrinho de bebê e o ponto de encontro'],
      0: ['Hello! Information. How can I help you?', 'Olá! Informações. Como posso ajudar?'],
      4: ['Here it is! Somebody found it on the boat ride.', 'Aqui está! Alguém achou no passeio de barco.'],
      5: ['Thank you so much! My sister has a baby. Parents can hire a ____ at the entrance, right?', 'Muito obrigado! A minha irmã tem um bebê. Os pais podem alugar um carrinho na entrada, né?', 'pushchair', ['simulator', 'poncho', 'harness']],
      7: ['No, thanks. The queues are long, so we will split ____ and meet at noon.', 'Não, obrigado. As filas estão longas, então vamos nos separar e nos encontrar ao meio-dia.'],
      10: ['Smart! Have a lovely day!', 'Boa! Tenha um ótimo dia!'],
    },
    boss0: {
      scene: ['At the door of a crooked green house, a woman with a hammer and very innocent eyes welcomes you.', 'Na porta de uma casinha verde e torta, uma mulher com um martelo e olhos muito inocentes recebe você.'],
      0: ['Welcome! I’m Rosina. I built this whole village alone, last Tuesday. Did you visit my funfair?', 'Bem-vindo! Eu sou a Rosina. Construí esta vila inteira sozinha, na terça passada. Visitou o meu parquinho?'],
      1: ['Wow! It’s very popular. My kids ____ in the queue for two hours!', 'Nossa! Ele faz sucesso. Os meus filhos resmungaram na fila por duas horas!', 'moaned', ['buckled', 'twisted', 'rotated']],
      2: ['Two hours? They came to see me. And my rocket? I made it from two washing machines.', 'Duas horas? Eles vieram me ver. E o meu foguete? Eu fiz com duas máquinas de lavar.'],
      4: ['Two hundred! I took out the engine because the birds complained. And my tunnel?', 'Duzentos! Eu tirei o motor porque os pássaros reclamaram. E o meu túnel?'],
      6: ['I painted the darkness myself. Three coats! And did anybody scream?', 'Eu mesma pintei a escuridão. Três demãos! E alguém gritou?'],
      8: ['Lovely, that’s my favourite sound. And your sister, was she brave?', 'Que beleza, é o meu som preferido. E a sua irmã, foi corajosa?'],
      10: ['Poor thing. The tower is only as high as the Eiffel Tower. Come, I’ll go with you. ... Aaah! What a ride! Did you like it?', 'Coitada. A torre só tem a altura da torre Eiffel. Venha, eu vou com você. ... Aaah! Que passeio! Gostou?'],
      12: ['Again? I would love to, but I have a village to paint. Is everybody in your family like this?', 'De novo? Eu adoraria, mas tenho uma vila para pintar. Todo mundo na sua família é assim?'],
      14: ['He owes me a new seat. Let’s sit in my teacups. They are very, very slow. I promise.', 'Ele me deve um assento novo. Vamos nos sentar nas minhas xícaras. Elas são muito, muito lentas. Eu juro.'],
      16: ['Oh. I turned the wheel the wrong way. Again. And the free fall? Shall we?', 'Ih. Girei a manivela para o lado errado. De novo. E a queda livre? Vamos?'],
      18: ['Thank goodness. I’m afraid of it, too. ... Oh! I didn’t say that.', 'Ainda bem. Eu também tenho medo dela. ... Ops! Eu não disse isso.'],
    },
    boss1: {
      scene: ['Rosina shows you the village. Every house has a story, and none of them is true.', 'Rosina mostra a vila. Cada casa tem uma história, e nenhuma delas é verdadeira.'],
      0: ['On your left, my first work. I was four years old.', 'À sua esquerda, a minha primeira obra. Eu tinha quatro anos.'],
      1: ['Beautiful! The little wooden ____ is in the middle of the village.', 'Lindo! O castelinho de madeira fica no meio da vila.'],
      2: ['A king lived there. For one night. He didn’t like the stairs. And that one, in the big costume?', 'Um rei morou ali. Por uma noite. Não gostou da escada. E aquele, de fantasia enorme?'],
      3: ['Look! The village ____ waved at us from the parade!', 'Olhe! O mascote da vila acenou para a gente no desfile!'],
      4: ['That’s my cousin. He can’t get out, the zip is broken. Look, your son found him.', 'É o meu primo. Ele não consegue sair, o zíper quebrou. Olhe, o seu filho o encontrou.'],
      6: ['How sweet! Now, the puppet show. I wrote it, I play all the parts, and I sell the tickets.', 'Que fofo! Agora, o teatro de bonecos. Eu escrevi, faço todos os papéis e vendo os ingressos.'],
      8: ['She hit the wall. It was art. And tonight, look at the sky!', 'Ela bateu na parede. Foi arte. E hoje à noite, olhe para o céu!'],
      10: ['I bought them from a pirate. A good one. Do people like my village at night?', 'Eu comprei de um pirata. Um pirata bom. As pessoas gostam da minha vila à noite?'],
      12: ['The electricity is my grandmother on a bicycle. Now my favourite film, the one about the boy with glasses.', 'A eletricidade é a minha avó numa bicicleta. Agora o meu filme preferido, o do menino de óculos.'],
      14: ['I taught him everything. And his stick? I made it. Yes, really!', 'Eu ensinei tudo a ele. E a varinha? Fui eu que fiz. É sério!'],
      15: ['My niece bought a magic ____ at the village shop!', 'A minha sobrinha comprou uma varinha mágica na loja da vila!'],
      16: ['It’s a chopstick. Shh! Now, look at that roof. Don’t be afraid.', 'É um pauzinho de comida chinesa. Psiu! Agora olhe aquele telhado. Não tenha medo.'],
      17: ['I saw it! A huge ____ breathes fire on top of the old bakery.', 'Eu vi! Um dragão enorme cospe fogo em cima da antiga padaria.'],
      18: ['That one is real. ... You don’t believe me? Nobody believes me when it’s true!', 'Aquele é de verdade. ... Não acredita? Ninguém acredita em mim quando é verdade!'],
    },
    boss2: {
      scene: ['On your last day, Rosina puts down her hammer and walks with you behind the village, where there are no crooked houses.', 'No seu último dia, Rosina larga o martelo e anda com você atrás da vila, onde não há casas tortas.'],
      0: ['No lies today. Well, two or three. Do you know what was here before the film?', 'Hoje, nada de mentiras. Bom, duas ou três. Sabe o que havia aqui antes do filme?'],
      1: ['Yes! A long time ago, this valley was full of olive ____.', 'Sei! Há muito tempo, este vale era cheio de olivais.'],
      2: ['Right! That one is true, my grandfather had forty trees. And did your children sleep last night?', 'Isso! Essa é verdade, o meu avô tinha quarenta árvores. E os seus filhos dormiram ontem?'],
      3: ['Like stones! We jumped on the ____ for an hour.', 'Feito pedras! Pulamos no pula-pula por uma hora.', 'bouncy castle', ['thunderstorm', 'simulator', 'seatbelt']],
      4: ['I filled it with my own mouth. ... OK, with a pump. Look, by the water, a real bird!', 'Eu enchi com a boca. ... Tá bom, com uma bomba. Olhe, perto da água, um pássaro de verdade!'],
      6: ['He’s an actor. ... No, he isn’t. Hmm, that cloud is black. I ordered sunshine.', 'Ele é ator. ... Não, não é. Hum, aquela nuvem está preta. Eu encomendei sol.'],
      7: ['It’s the season. In autumn, there is sometimes a sudden ____.', 'É a época. No outono, às vezes cai um temporal de repente.'],
      8: ['Sometimes! I’m never surprised. ... Aah! My hair! To the green house!', 'Às vezes! Eu nunca sou pega de surpresa. ... Aah! O meu cabelo! Para a casa verde!'],
      10: ['The door is only painted! There is no door! The red house! Did you see that flash?', 'A porta é só pintada! Não tem porta! Para a casa vermelha! Viu aquele clarão?'],
      11: ['Careful! The rides close when there is ____ near the park, and we are under a tree!', 'Cuidado! Os brinquedos fecham quando há raios perto do parque, e nós estamos debaixo de uma árvore!'],
      12: ['... It’s over. You see? I turned it off.', '... Acabou. Viu? Eu desliguei.'],
      14: ['And I’m wet, hot and famous. Let’s drink something.', 'E eu estou molhada, com calor e famosa. Vamos beber alguma coisa.'],
      16: ['And something cold and sweet? I invented sugar, you know.', 'E alguma coisa gelada e doce? Fui eu que inventei o açúcar, sabia?'],
      17: ['Ha! Yesterday I ate a strawberry ____ in two minutes. Let’s get two!', 'Rá! Ontem eu tomei um picolé de morango em dois minutos. Vamos pegar dois!', 'ice lolly', ['harness', 'popcorn', 'poncho']],
      18: ['Perfect. And now, one true thing: nobody ever lived in this village. But when you are here, I almost believe that somebody does.', 'Perfeito. E agora, uma verdade: ninguém nunca morou nesta vila. Mas quando vocês estão aqui, eu quase acredito que mora.'],
      19: ['I’ll come back, Rosina. You are my hero!', 'Eu vou voltar, Rosina. Você é a minha heroína!', '', ['I come back, Rosina. You are my hero!', 'I’ll come back, Rosina. You is my hero!', 'I’ll come back, Rosina. You are mine hero!']],
    },
  },
}
