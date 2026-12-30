import { phase48 } from '../../phases/48-portland.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Nairóbi (B1): the words of Portland, told here.

const card = senseAt('B1')

export const nairobi: Stop = {
  from: phase48,
  arrival: 'Girafas com prédios ao fundo, micro-ônibus pintados que tocam música alta e rosas que viajam o mundo. Nairóbi tem café de verdade e livros por todo lado. O vocabulário de hoje é de livros, café, bicicletas e coisas feitas à mão.',
  words: {
    'en:bookstore:n:1': explained(card('bookshop', 'noun', 'ˈbʊkʃɑːp', 'ˈbʊkʃɒp', {
      definition: 'a shop that sells books',
      definitionPt: 'loja que vende livros',
      translationPt: 'livraria',
      examples: [
        x('This market is one of the biggest ____ in the world.', 'bookshops', 'Esta feira é uma das maiores livrarias do mundo.', 'p'),
        x('We got lost in the ____ for three hours.', 'bookshop', 'Ficamos perdidos na livraria por três horas.', 's'),
        x('My wife is still in the ____ choosing a novel.', 'bookshop', 'Minha esposa ainda está na livraria escolhendo um romance.', 'c'),
      ],
      synonyms: ['bookstore'], topics: ['places', 'money'],
    }), 'Reino Unido: **bookshop**. EUA: **bookstore**. Já a **library** é a biblioteca, onde os livros são emprestados.'),
    'en:bike-lane:n:1': explained(card('cycle lane', 'noun', 'ˈsaɪkəl leɪn', 'ˈsaɪkəl leɪn', {
      definition: 'a part of the road only for bicycles',
      definitionPt: 'parte da rua só para bicicletas',
      translationPt: 'ciclovia',
      examples: [
        x('This new street has a wide ____.', 'cycle lane', 'Esta rua nova tem uma ciclovia larga.', 'p'),
        x('Don’t park in the ____!', 'cycle lane', 'Não estacione na ciclovia!', 'i'),
        x('We rode in a green ____ all the way to the park.', 'cycle lane', 'Fomos por uma ciclovia verde até o parque.', 's'),
      ],
      synonyms: ['bike lane'], topics: ['transport', 'places'],
    }), 'Reino Unido: **cycle lane**. EUA: **bike lane**. Pedalar é **to cycle** nos dois.'),
  },
  sentences: {
    'compost:v:1': { 0: ['In Nairobi, many families ____ their food waste.', 'compost', 'Em Nairóbi, muitas famílias fazem compostagem dos restos de comida.'] },
    'drizzle:v:1': { 0: ['In July, it ____ almost every morning here.', 'drizzles', 'Em julho, garoa quase toda manhã por aqui.'] },
    'librarian:n:1': { 0: ['The ____ helped me find a book about Kenya.', 'librarian', 'A bibliotecária me ajudou a achar um livro sobre o Quênia.'] },
    'brewery:n:1': { 0: ['Nairobi has more small ____ every year.', 'breweries', 'Nairóbi tem mais cervejarias pequenas a cada ano.'] },
    'cyclist:n:1': { 0: ['Careful drivers always stop for ____.', 'cyclists', 'Motoristas cuidadosos sempre param para os ciclistas.'] },
    'rose:n:1': { 2: ['Kenya sells its ____ to the whole world.', 'roses', 'O Quênia vende suas rosas para o mundo inteiro.'] },
    'food-truck:n:1': { 2: ['My cousin is opening a ____ that sells samosas.', 'food truck', 'O meu primo está abrindo um food truck de samosas.'] },
    'weird:adj:1': { 0: ['This street is proud to be a little ____.', 'weird', 'Esta rua tem orgulho de ser um pouco esquisita.'] },
    'drizzly:adj:1': { 1: ['July mornings in Nairobi are grey and ____.', 'drizzly', 'As manhãs de julho em Nairóbi são cinzentas e de garoa.'] },
    'secondhand:adj:1': { 0: ['I bought a ____ bike for four thousand shillings.', 'secondhand', 'Comprei uma bicicleta de segunda mão por quatro mil xelins.'] },
  },
  phrases: {
    'shop-local': ['Compre das lojinhas da sua cidade, não das grandes empresas.', 'Help the small bookshops. Shop ____!', 'Ajude as livrarias pequenas. Compre no bairro!'],
  },
  talks: {
    'portland-coffee': {
      with: 'Akinyi, a barista',
      9: ['Yes! Wow, this shop sells ____ with coconut and cardamom!', 'Quero! Uau, esta loja vende rosquinhas com coco e cardamomo!'],
    },
    'portland-weird-street': {
      with: 'Zuri, a dona da loja',
      scene: ['You walk down a colourful street full of strange little shops. The owner of one shop says hello.', 'Você anda por uma rua colorida, cheia de lojinhas esquisitas. A dona de uma delas cumprimenta você.'],
      title: ['A street like no other', 'Numa rua esquisita de Nairóbi: loja nerd, roupa usada, música indie e tatuagem'],
      0: ['Hi there! Did you see the bus with a lion painted on it and a disco inside?', 'Oi! Você viu o ônibus com um leão pintado e uma discoteca dentro?'],
      1: ['Yes! I love this city. This street is proud to be a little ____.', 'Vi! Adoro esta cidade. Esta rua tem orgulho de ser um pouco esquisita.'],
      2: ['That’s right, and we work hard to keep it like that! Come in, look around.', 'Isso mesmo, e a gente se esforça para continuar assim! Entre, dê uma olhada.'],
    },
    'portland-rose-garden': {
      with: 'Kiprono, o cultivador de rosas',
      scene: ['You visit a rose farm near Nairobi. The old farmer is working.', 'Você visita uma fazenda de rosas perto de Nairóbi. O velho cultivador está trabalhando.'],
      title: ['On a rose farm', 'Numa fazenda de rosas com o cultivador: rosas, estufa, compostagem e chuva'],
      2: ['Yes, and tonight many of them will fly to London. Do you know why Kenya is famous?', 'Sim, e hoje à noite muitas delas vão de avião para Londres. Você sabe por que o Quênia é famoso?'],
      3: ['I know! Kenya sells its ____ to the whole world.', 'Sei! O Quênia vende suas rosas para o mundo inteiro.', 'roses', ['beards', 'mugs', 'chapters']],
      4: ['I start very early, before the lorries arrive.', 'Começo bem cedo, antes de os caminhões chegarem.'],
      7: ['Like at home! In Nairobi, many families ____ their food waste.', 'Igual em casa! Em Nairóbi, muitas famílias fazem compostagem dos restos de comida.'],
      10: ['Ha! The rain is bad for visitors, but great for my roses.', 'Rá! A chuva é ruim para os visitantes, mas ótima para as minhas rosas.'],
    },
    boss0: {
      scene: ['Mzee Otieno meets you at his stall, in a market with thousands of old books.', 'O Mzee Otieno recebe você na banca dele, numa feira com milhares de livros antigos.'],
      0: ['Welcome, my child, to the centre of the universe! I have read every book here. Twice!', 'Bem-vindo, meu filho, ao centro do universo! Já li todos os livros daqui. Duas vezes!'],
      1: ['Every book? This market is one of the biggest ____ in the world!', 'Todos? Esta feira é uma das maiores livrarias do mundo!', 'bookshops', ['breweries', 'chapters', 'greenhouses'], ['bookstores']],
      2: ['I read fast. One day I read so fast that the pages caught fire. And you? What do you like to do here?', 'Eu leio rápido. Um dia li tão rápido que as páginas pegaram fogo. E você? O que gosta de fazer aqui?'],
      4: ['Then you came to the right man. Look at my cousin’s shop, behind you.', 'Então você veio ao homem certo. Olhe a loja do meu primo, atrás de você.'],
      6: ['I built it with my own hands, in one night. And where do you think he keeps the expensive books?', 'Eu construí com as próprias mãos, numa noite só. E onde você acha que ele guarda os livros caros?'],
      8: ['Correct! A lion is guarding the door. Well, a cat. How do you choose a book to buy?', 'Correto! Um leão vigia a porta. Bom, um gato. Como você escolhe um livro para comprar?'],
      10: ['Very smart. I read only the last page, and then I invent the rest. And the books that everybody wants?', 'Muito esperto. Eu leio só a última página e invento o resto. E os livros que todo mundo quer?'],
      12: ['Exactly. Next to mine. Did you read the story I gave you yesterday? I wrote it.', 'Exatamente. Ao lado do meu. Você leu a história que lhe dei ontem? Fui eu que escrevi.'],
      14: ['One night? The president needed only half an hour! So you liked it?', 'Uma noite? O presidente só precisou de meia hora! Então você gostou?'],
      16: ['I knew it. And your children, do they read?', 'Eu sabia. E os seus filhos, leem?'],
    },
    boss1: {
      scene: ['Mzee Otieno takes you to his favourite lunch spot, near the market.', 'O Mzee Otieno leva você ao lugar preferido dele para almoçar, perto da feira.'],
      0: ['Lunch! I once ate forty fish in one lunch. Forty-one! What do you see here?', 'Almoço! Uma vez comi quarenta peixes num almoço só. Quarenta e um! O que você vê aqui?'],
      4: ['Good, but today, the Italian one. The grandmother there is a hundred and thirty years old.', 'Bom, mas hoje, o italiano. A avó de lá tem cento e trinta anos.'],
      6: ['Now, coffee. The best in the galaxy comes from this country. There’s a tiny café across the street.', 'Agora, café. O melhor da galáxia sai deste país. Tem um cafezinho do outro lado da rua.'],
      8: ['I taught them how to do it. And who are the customers? Describe them, like a writer.', 'Fui eu que ensinei. E quem são os clientes? Descreva, como um escritor.'],
      12: ['In July we call this winter: eighteen degrees! Do you want something sweet?', 'Em julho chamamos isto de inverno: dezoito graus! Quer alguma coisa doce?'],
      14: ['Then eat! You walked all morning. A thousand kilometres, at least.', 'Então coma! Você andou a manhã toda. Mil quilômetros, no mínimo.'],
      16: ['One more thing: where does their coffee come from?', 'Só mais uma coisa: de onde vem o café deles?'],
      17: ['From the hills near here. This café only uses coffee roasted ____.', 'Dos morros aqui perto. Este café só usa grãos torrados na região.'],
    },
    boss2: {
      scene: ['Mzee Otieno lends you a bike, and you ride across the city with him in the light rain.', 'O Mzee Otieno empresta uma bicicleta, e vocês atravessam a cidade sob a garoa.'],
      0: ['Ready? In 1974 I rode this bike to Cairo and came back for dinner. Look at all these people!', 'Pronto? Em 1974 fui com esta bicicleta até o Cairo e voltei para o jantar. Olhe quanta gente!'],
      2: ['They learned from me. Is it safe on this side?', 'Aprenderam comigo. É seguro deste lado?'],
      3: ['Yes. This new street has a wide ____.', 'É. Esta rua nova tem uma ciclovia larga.', 'cycle lane', ['bookshelf', 'puddle', 'chapter'], ['bike lane']],
      4: ['Good! I asked the president for it. And the cars?', 'Ótimo! Eu pedi ao presidente. E os carros?'],
      5: ['It’s OK. Careful drivers always stop for ____.', 'Tudo bem. Motoristas cuidadosos sempre param para os ciclistas.'],
      6: ['The careful ones, yes. Both of them. What does the sign say?', 'Os cuidadosos, sim. Os dois. O que diz a placa?'],
      10: ['A lion once took my umbrella, on this corner. Oh! Look at the sky!', 'Uma vez um leão levou o meu guarda-chuva, nesta esquina. Ih! Olhe o céu!'],
      12: ['Quick, under my friend’s roof! Leave the bikes here.', 'Rápido, para debaixo do telhado do meu amigo! Deixe as bicicletas aqui.'],
      14: ['Today is a special market. Nobody pays with money. What do people do?', 'Hoje a feira é especial. Ninguém paga com dinheiro. O que as pessoas fazem?'],
      16: ['I got my wife’s ring for one poem! And my friend here never throws anything away.', 'Consegui a aliança da minha esposa por um poema! E este meu amigo nunca joga nada fora.'],
      18: ['Last question, for the first chapter of my new book: why should everybody have a bike?', 'Última pergunta, para o primeiro capítulo do meu novo livro: por que todo mundo devia ter uma bicicleta?'],
    },
  },
}
