import { phase73 } from '../../phases/73-the-hamptons.ts'
import { phrase, senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Cotswolds (B2): the words of The Hamptons, told here.

const card = senseAt('B2')

export const cotswolds: Stop = {
  from: phase73,
  arrival: 'Casinhas cor de mel, jardins aparados com régua e portões muito, muito compridos. Nos Cotswolds, o vocabulário de hoje é de dinheiro, festas elegantes e fofoca de vizinho.',
  words: {
    'en:cabana:n:1': explained(card('beach hut', 'noun', 'ˈbitʃ hʌt', 'ˈbiːtʃ hʌt', {
      definition: 'a small painted wooden cabin by the sea, where people change and keep their things',
      definitionPt: 'cabaninha de madeira pintada à beira-mar, onde as pessoas se trocam e guardam as coisas',
      translationPt: 'cabana de praia',
      examples: [
        x('They paid fifty thousand pounds for a ____!', 'beach hut', 'Pagaram cinquenta mil libras por uma cabana de praia!', 's'),
        x('We had tea in our ____ while it rained.', 'beach hut', 'Tomamos chá na nossa cabana de praia enquanto chovia.', 's'),
        x('Leave your bags in the ____.', 'beach hut', 'Deixe as suas bolsas na cabana de praia.', 'i'),
      ],
      synonyms: ['cabana'], topics: ['places', 'home'],
    }), 'Reino Unido: **beach hut**, uma casinha de madeira colorida. Algumas custam mais que um carro novo. Nos EUA, a tenda de clube ou piscina é a **cabana**.'),
    'en:guesthouse:n:1': explained(card('annexe', 'noun', 'ˈænɛks', 'ˈæneks', {
      definition: 'a smaller building next to a main house, often for visitors',
      definitionPt: 'construção menor ao lado da casa principal, muitas vezes para visitas',
      translationPt: 'anexo, edícula',
      examples: [
        x('Our friends stayed in the ____ by the pool.', 'annexe', 'Os nossos amigos ficaram na edícula ao lado da piscina.', 's'),
        x('The ____ is bigger than my flat!', 'annexe', 'A edícula é maior que o meu apartamento!', 'p'),
        x('They rent the ____ to tourists in summer.', 'annexe', 'Eles alugam a edícula para turistas no verão.', 'p'),
      ],
      synonyms: [], topics: ['home', 'places'],
    }), 'Reino Unido: **annexe**, com **e** no fim. EUA: **guesthouse**. No Reino Unido, **guesthouse** é outra coisa: uma pousada pequena.'),
    'en:summer-house:n:1': explained(card('holiday home', 'noun', 'ˈhɑləˌdeɪ hoʊm', 'ˈhɒlədeɪ həʊm', {
      definition: 'a second house that people use only when they are not working',
      definitionPt: 'segunda casa, usada só nas férias',
      translationPt: 'casa de férias',
      examples: [
        x('Many Londoners have a ____ here.', 'holiday home', 'Muitos londrinos têm uma casa de férias aqui.', 'p'),
        x('We rented a ____ for a week.', 'holiday home', 'Alugamos uma casa de férias por uma semana.', 's'),
        x('Their ____ is empty from October to May.', 'holiday home', 'A casa de férias deles fica vazia de outubro a maio.', 'p'),
      ],
      synonyms: ['vacation home'], topics: ['home', 'places'],
    }), 'Reino Unido: **holiday home**. EUA: **summer house** ou **vacation home**. No jardim de um britânico, a **summerhouse** é só uma casinha para tomar chá.'),
    'en:phr:no-day-at-the-beach': explained(phrase('No picnic', 'ˈnoʊ ˈpɪknɪk', 'ˈnəʊ ˈpɪknɪk', {
      cefr: 'B2', topics: ['work'],
      definition: 'a situation that is difficult and unpleasant',
      definitionPt: 'uma situação difícil e desagradável',
      translationPt: 'não ser nada fácil, não ser moleza',
      example: { text: 'Working as a waiter here in August is no ____.', answer: 'picnic', wrong: ['dinner', 'breakfast', 'tea'], pt: 'Trabalhar de garçom aqui em agosto não é moleza.' },
    }), 'Reino Unido: **no picnic**. EUA: também **no day at the beach**.'),
  },
  definitions: {
    'billionaire:n:1': ['a person who has at least a thousand million pounds', 'pessoa que tem pelo menos mil milhões de libras'],
  },
  sentences: {
    'donate:v:1': { 0: ['The family ____ a million pounds to the hospital.', 'donated', 'A família doou um milhão de libras ao hospital.'] },
    'overspend:v:1': { 2: ['Don’t ____ at the farmers’ market; it’s expensive here.', 'overspend', 'Não gaste demais na feira de produtores; aqui é caro.'] },
    'name-drop:v:1': { 0: ['He’s ____ again: “When I had lunch with the prime minister...”', 'name-dropping', 'Ele está citando gente importante de novo: “Quando almocei com o primeiro-ministro...”'] },
    'gatecrash:v:1': { 0: ['Two university students ____ the party.', 'gatecrashed', 'Dois universitários entraram de penetra na festa.'] },
    'bid:v:1': { 0: ['A billionaire ____ two million pounds for the painting.', 'bid', 'Um bilionário deu um lance de dois milhões de libras pelo quadro.'] },
    'heiress:n:1': { 1: ['The young ____ bought a house by the river.', 'heiress', 'A jovem herdeira comprou uma casa à beira do rio.'] },
    'billionaire:n:1': { 2: ['Here, even ____ have to wait behind a tractor.', 'billionaires', 'Aqui, até os bilionários têm que esperar atrás de um trator.'] },
    'lawn:n:1': { 2: ['Their ____ goes all the way to the river.', 'lawn', 'O gramado deles vai até o rio.'] },
    'estate:n:1': { 0: ['The ____ has a pool, a tennis court and its own lake.', 'estate', 'A propriedade tem piscina, quadra de tênis e um lago próprio.'], 1: ['They bought a huge ____ near the village.', 'estate', 'Eles compraram uma propriedade enorme perto da aldeia.'] },
    'polo:n:1': { 1: ['____ is very popular in the Cotswolds.', 'Polo', 'O polo é muito popular nos Cotswolds.'] },
    'getaway:n:1': { 0: ['The Cotswolds are a weekend ____ for Londoners.', 'getaway', 'Os Cotswolds são um refúgio de fim de semana para os londrinos.'] },
    'sandcastle:n:1': { 0: ['The kids built a huge ____ by the lake.', 'sandcastle', 'As crianças fizeram um castelo de areia enorme na beira do lago.'], 1: ['The dog destroyed our ____.', 'sandcastle', 'O cachorro destruiu o nosso castelo de areia.'] },
    'status-symbol:n:1': { 0: ['Here, a house with its own lake is the ultimate ____.', 'status symbol', 'Aqui, uma casa com lago próprio é o maior símbolo de status.'] },
    'affluent:adj:1': { 0: ['The Cotswolds are one of the most ____ areas in the country.', 'affluent', 'Os Cotswolds são uma das áreas mais ricas do país.'] },
    'snobbish:adj:1': { 1: ['Don’t be so ____; the food van is delicious.', 'snobbish', 'Não seja tão esnobe; a comida do trailer é deliciosa.'] },
    'gated:adj:1': { 1: ['The lake was behind a ____ entrance.', 'gated', 'O lago ficava atrás de uma entrada com portão.'] },
    'manicured:adj:1': { 1: ['We walked through ____ gardens to the lake.', 'manicured', 'Andamos por jardins impecáveis até o lago.'] },
  },
  phrases: {
    'turn-your-nose-up-at': ['Recusar algo por achar que não está à sua altura.', 'Don’t turn your ____ up at the food van; it’s great.', 'Não torça o nariz para o trailer de comida; é ótimo.'],
  },
  talks: {
    'the-hamptons-charity-gala': {
      with: 'Arabella, uma socialite na festa',
      scene: ['A friend got you an invitation to a charity gala on a country estate. A socialite takes you around the party.', 'Um amigo conseguiu para você um convite para uma festa beneficente numa propriedade no campo. Uma socialite acompanha você pela festa.'],
      title: ['A charity gala in the Cotswolds', 'Com uma socialite numa festa beneficente: a guarita, o linho branco, a mansão de um magnata, o leilão, um filantropo, fofocas e um penetra'],
      0: ['Darling, welcome! Is this your first time in the Cotswolds?', 'Querido, bem-vindo! É a sua primeira vez nos Cotswolds?'],
      1: ['Yes! I’ve heard the Cotswolds are a weekend ____ for Londoners.', 'É! Ouvi dizer que os Cotswolds são um refúgio de fim de semana para os londrinos.'],
      7: ['Not yet. The ____ has a pool, a tennis court and its own lake, right?', 'Ainda não. A propriedade tem piscina, quadra de tênis e um lago próprio, né?'],
      8: ['And an annexe bigger than most flats. The owner made his money with ships.', 'E uma edícula maior que a maioria dos apartamentos. O dono ficou rico com navios.'],
      15: ['Wow! A billionaire ____ two million pounds for the painting!', 'Uau! Um bilionário deu um lance de dois milhões de libras pelo quadro!'],
      16: ['That’s Mr Kessler. He gives money to everything in the village.', 'É o senhor Kessler. Ele dá dinheiro para tudo na aldeia.'],
      20: ['The man in the pink shirt? He tells everyone he had lunch with the prime minister.', 'O homem de camisa rosa? Ele conta para todo mundo que almoçou com o primeiro-ministro.'],
      21: ['Ha! I heard him. He’s ____ again: “When I had lunch with the prime minister...”', 'Ha! Eu ouvi. Ele está citando gente importante de novo: “Quando almocei com o primeiro-ministro...”'],
      23: ['No way! I heard two university students ____ the party last year, too.', 'Não acredito! Ouvi dizer que dois universitários também entraram de penetra na festa no ano passado.'],
    },
    boss0: {
      scene: ['Pemberton has been the butler of Whitmore Hall for thirty years. A public footpath crosses the estate, and he thinks it should be private, without tourists. He wants to debate it with you. Very politely.', 'O Pemberton é o mordomo de Whitmore Hall há trinta anos. Um caminho público atravessa a propriedade, e ele acha que deveria ser particular, sem turistas. Ele quer debater isso com você. Com muita educação.'],
      0: ['How delightful to see you. Again. On our grass. That footpath should belong to the family, not to tourists.', 'Que prazer ver você. De novo. No nosso gramado. Aquele caminho deveria ser da família, não dos turistas.'],
      1: ['But the Cotswolds are a weekend ____ for Londoners, not only for your family.', 'Mas os Cotswolds são um refúgio de fim de semana para os londrinos, não só para a sua família.'],
      2: ['Londoners have Hyde Park. I’m told it’s charming.', 'Os londrinos têm o Hyde Park. Dizem que é encantador.'],
      4: ['Snobbish? What an interesting word. They simply like privacy. And gates.', 'Esnobes? Que palavra interessante. Eles só gostam de privacidade. E de portões.'],
      5: ['Fine, they live in a ____ community. But the path isn’t part of the garden.', 'Tudo bem, eles vivem num condomínio fechado. Mas o caminho não faz parte do jardim.'],
      6: ['It passes under Her Ladyship’s bedroom window!', 'Ele passa embaixo da janela do quarto da senhora!'],
      7: ['The path was there before the house. In England, public footpaths are protected by law, even in front of mansions.', 'O caminho já existia antes da casa. Na Inglaterra, os caminhos públicos são protegidos por lei, mesmo na frente de mansões.', '', ['The path was there before of the house. In England, public footpaths are protect by law, even on front of mansions.', 'The path were there before the house. In England, the public footpaths is protected for law, even in front mansions.', 'The path has been there before the house. In England, public footpaths protected by the law, also in front from mansions.']],
      8: ['But tourists leave rubbish, make noise, build things...', 'Mas os turistas deixam lixo, fazem barulho, constroem coisas...'],
      9: ['Things? The kids built a huge ____ by the lake, and the family complained?', 'Coisas? As crianças fizeram um castelo de areia enorme na beira do lago, e a família reclamou?'],
      10: ['It was a very good sandcastle. That was the problem. It was better than the house.', 'Era um castelo de areia muito bom. Esse foi o problema. Era melhor que a casa.'],
      12: ['The family is not just rich. They have taste, I assure you.', 'A família não é só rica. Ela tem bom gosto, eu garanto.'],
      13: ['Taste? You showed me the house yourself. Their gold bathroom is a bit ____, don’t you think?', 'Bom gosto? Você mesmo me mostrou a casa. O banheiro de ouro deles é meio espalhafatoso, não acha?'],
      14: ['I couldn’t possibly comment. I clean it with my eyes closed.', 'Prefiro não comentar. Eu limpo de olhos fechados.'],
      15: ['And they spend ____ on parties every summer. They can share a little grass.', 'E eles gastam uma fortuna em festas todo verão. Podem dividir um pouco de grama.'],
      17: ['Easy: every house has a perfectly ____ lawn. Keep the lawns private and the path public.', 'Fácil: toda casa tem um gramado impecável. Deixem os gramados particulares e o caminho público.'],
      18: ['How very reasonable. I’ll tell Her Ladyship. When she’s sitting down.', 'Que razoável. Vou contar à senhora. Quando ela estiver sentada.'],
      19: ['Thank you, Pemberton. And next time, don’t turn your ____ up at the tourists.', 'Obrigado, Pemberton. E, da próxima vez, não torça o nariz para os turistas.'],
      20: ['I wouldn’t dream of it. Do enjoy the footpath. The public part.', 'Eu jamais faria isso. Aproveite o caminho. A parte pública.'],
    },
    boss1: {
      scene: ['The family of Whitmore Hall rented you a “charming holiday home with a lake view” for one week. It was nothing like the photos. Today you ring the bell to talk to Pemberton about the money.', 'A família de Whitmore Hall alugou para você uma “encantadora casa de férias com vista para o lago” por uma semana. Não tinha nada a ver com as fotos. Hoje você toca a campainha para falar com o Pemberton sobre o dinheiro.'],
      0: ['Good morning. I trust the lovely house was to your taste?', 'Bom dia. Imagino que a adorável casa tenha sido do seu gosto?'],
      1: ['Not really. We rented a ____ for a week, and it was nothing like the photos.', 'Não muito. Alugamos uma casa de férias por uma semana, e não tinha nada a ver com as fotos.', 'holiday home', ['gatehouse', 'lawn', 'driveway']],
      2: ['Oh dear. The photographs were taken with great hope.', 'Ai, ai. As fotografias foram tiradas com muita esperança.'],
      3: ['It wasn’t a house. You rent the ____ to tourists in summer, and that’s what we got.', 'Não era uma casa. Vocês alugam a edícula para turistas no verão, e foi isso que recebemos.', 'annexe', ['driveway', 'gatehouse', 'hedge']],
      4: ['An annexe is a house that is still growing.', 'Uma edícula é uma casa que ainda está crescendo.'],
      5: ['Your ad said “lake view.” The only lake view was from the roof.', 'O anúncio dizia “vista para o lago”. A única vista para o lago era do telhado.', '', ['Your ad was saying “lake view.” The only view of lake was of the roof.', 'Your ad said “lake view.” The unique lake view was in the roof.', 'Your ad says “lake view.” Only lake view were from the roof.']],
      6: ['And what did you think of the roof?', 'E o que achou do telhado?'],
      8: ['The family has friends, sometimes. We try to discourage it.', 'A família tem amigos, às vezes. Tentamos evitar.'],
      10: ['At seven they would be in the way of the lawn.', 'Às sete, elas atrapalhariam o gramado.'],
      12: ['How distressing. Tell me, what would make you leave happily? And soon?', 'Que aflição. Diga, o que faria você ir embora feliz? E logo?'],
      14: ['Half? How brave of you to ask. The family never gives money back.', 'Metade? Que corajoso da sua parte pedir. A família nunca devolve dinheiro.'],
      15: ['Pemberton, we ____ on the first night and ate sandwiches all week. We need that money.', 'Pemberton, gastamos demais na primeira noite e comemos sanduíche a semana toda. Precisamos desse dinheiro.'],
      16: ['Sandwiches? With the crusts on? Good heavens. Thirty percent.', 'Sanduíches? Com casca? Minha nossa. Trinta por cento.'],
      18: ['Agreed. You negotiate beautifully. I mean that, for once.', 'Combinado. Você negocia muito bem. Desta vez, falo sério.'],
      19: ['Thanks. I learned from your guests. Look at their cars. They’re ____ in it.', 'Obrigado. Aprendi com os seus convidados. Olhe os carros deles. Estão nadando em dinheiro.'],
      20: ['Until Sunday, then. Do wear something else.', 'Até domingo, então. Vista outra coisa, por favor.'],
    },
  },
}
