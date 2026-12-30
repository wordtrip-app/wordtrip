import { phase60 } from '../../phases/60-denver.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Dublin (B2): the words of Denver, told here.

const card = senseAt('B2')

export const dublin: Stop = {
  from: phase60,
  arrival: 'Dublin tem um rio no meio, uma ponte para cada dia e um pub em cada esquina. As portas são coloridas, as respostas são rápidas e os aluguéis, altíssimos. O vocabulário de hoje é de cerveja, montanha e casa cara.',
  words: {
    'en:acclimate:v:1': explained(card('ramble', 'verb', 'ˈræmbəl', 'ˈræmbl', {
      definition: 'to walk in the countryside for pleasure, without hurry',
      definitionPt: 'caminhar pelo campo por prazer, sem pressa',
      translationPt: 'passear a pé pelo campo',
      examples: [
        x('We ____ through the hills all Sunday.', 'rambled', 'Passeamos a pé pelas colinas o domingo inteiro.', 's'),
        x('My neighbours ____ every weekend, even in the rain.', 'ramble', 'Os meus vizinhos caminham pelo campo todo fim de semana, até na chuva.', 'p'),
        x('Let’s ____ along the river after lunch.', 'ramble', 'Vamos passear a pé pela beira do rio depois do almoço.', 'p'),
      ],
      synonyms: [], topics: ['nature', 'hobbies'],
    }), 'Muito britânica: há clubes de **ramblers** no país inteiro. **Ramble** também é falar demais, sem chegar ao ponto.'),
    'en:fourteener:n:1': explained(card('Munro', 'noun', 'mənˈroʊ', 'mʌnˈrəʊ', {
      definition: 'a mountain in Scotland that is more than 3,000 feet (914 metres) high',
      definitionPt: 'montanha da Escócia com mais de 3.000 pés (914 metros)',
      translationPt: 'munro, montanha escocesa alta',
      examples: [
        x('Scotland has 282 of them: every ____ is a challenge.', 'Munro', 'A Escócia tem 282: cada munro é um desafio.', 'p'),
        x('We climbed our first ____ yesterday!', 'Munro', 'Subimos o nosso primeiro munro ontem!', 's'),
        x('You need a lot of energy to climb a ____.', 'Munro', 'Você precisa de muita energia para subir um munro.', 'p'),
      ],
      synonyms: [], topics: ['nature', 'places'],
    }), 'Reino Unido: **Munro**, do nome de quem fez a lista delas, Hugh Munro. No Colorado, nos EUA, a montanha de mais de 14 mil pés é um **fourteener**.'),
  },
  sentences: {
    'dehydrate:v:1': { 1: ['When I walk fast, I ____.', 'dehydrate', 'Quando ando depressa, eu me desidrato.', 'p'] },
    'pant:v:1': { 2: ['Even fit runners ____ on this hill.', 'pant', 'Até corredores em forma ficam ofegantes nesta ladeira.'] },
    'elevation:n:1': { 0: ['Dublin’s ____ is only about twenty metres.', 'elevation', 'A altitude de Dublin é de só uns vinte metros.'], 2: ['The ____ of the summit is over nine hundred metres.', 'elevation', 'A altitude do cume passa de novecentos metros.'] },
    'powder:n:1': { 1: ['The ____ in the Alps is famous all over the world.', 'powder', 'A neve fofa dos Alpes é famosa no mundo todo.'] },
    'hops:n:1': { 1: ['They use local ____ from Irish farms.', 'hops', 'Usam lúpulo local de fazendas irlandesas.'] },
    'amphitheater:n:1': { 0: ['The ____ is built between two green hills.', 'amphitheatre', 'O anfiteatro foi construído entre duas colinas verdes.'] },
    'stamina:n:1': { 1: ['You need a lot of ____ to walk in the mountains all day.', 'stamina', 'Você precisa de muito fôlego para andar nas montanhas o dia todo.'] },
    'influx:n:1': { 1: ['Every summer brings an ____ of tourists.', 'influx', 'Todo verão traz um afluxo de turistas.'] },
    'newcomer:n:1': { 0: ['Many ____ come from Brazil.', 'newcomers', 'Muitos recém-chegados vêm do Brasil.'], 1: ['As a ____, I didn’t know the rent was a problem.', 'newcomer', 'Como recém-chegado, eu não sabia que o aluguel era um problema.'] },
    'suburb:n:1': { 2: ['Every ____ has its own shopping centre.', 'suburb', 'Cada subúrbio tem o próprio shopping.'] },
    'pint:n:1': { 1: ['A ____ costs seven euros here.', 'pint', 'Um copo grande custa sete euros aqui.'], 2: ['After a long walk, one ____ feels like two.', 'pint', 'Depois de uma longa caminhada, um copo parece dois.'] },
    'nauseous:adj:1': { 0: ['I felt ____ on the first night because of the ferry.', 'nauseous', 'Fiquei enjoado na primeira noite por causa da balsa.'] },
    'hoppy:adj:1': { 2: ['____ beers are popular in the new pubs.', 'Hoppy', 'Cervejas lupuladas são populares nos pubs novos.'] },
    'noticeably:adv:1': { 0: ['The air is ____ colder up here.', 'noticeably', 'O ar é sensivelmente mais frio aqui em cima.'] },
  },
  phrases: {
    'take-it-slow': ['Fazer algo com calma, sem pressa.', 'Take it ____ on your first day in the mountains.', 'Vá com calma no seu primeiro dia nas montanhas.'],
  },
  talks: {
    'denver-altitude-fourteener': {
      with: 'Aoife, uma amiga de Dublin',
      scene: ['A friend who lives in Dublin takes you up a mountain near the city, to train for a trip to Scotland, and then to her favourite brewery.', 'Uma amiga que mora em Dublin leva você para subir uma montanha perto da cidade, como treino para uma viagem à Escócia, e depois à cervejaria preferida dela.'],
      title: ['A mountain and a brewery', 'Com uma amiga de Dublin: enjoo da balsa, treino numa montanha perto da cidade e cervejas artesanais'],
      0: ['Welcome to Dublin! How are you feeling?', 'Boas-vindas a Dublin! Como você está?'],
      1: ['A bit strange. I felt ____ on the first night because of the ferry.', 'Um pouco mal. Fiquei enjoado na primeira noite por causa da balsa.'],
      2: ['That’s normal. The Irish Sea is never calm. At least there’s no altitude here!', 'É normal. O mar da Irlanda nunca está calmo. Pelo menos aqui não tem altitude!'],
      3: ['I know. Dublin’s ____ is only about twenty metres.', 'Eu sei. A altitude de Dublin é de só uns vinte metros.'],
      4: ['So let’s climb a mountain tomorrow!', 'Então vamos subir uma montanha amanhã!'],
      5: ['Tomorrow? We ____ through the hills all Sunday, and my legs still hurt!', 'Amanhã? Passeamos a pé pelas colinas o domingo inteiro, e as minhas pernas ainda doem!', 'rambled', ['dehydrated', 'gentrified', 'displaced']],
      6: ['It’s only nine hundred metres! But fine, Thursday. It’s good training for Scotland.', 'São só novecentos metros! Mas tudo bem, quinta. É um bom treino para a Escócia.'],
      7: ['Right! You need a lot of energy to climb a ____.', 'Isso! Você precisa de muita energia para subir um munro.', 'Munro', ['keg', 'suburb', 'taproom']],
      9: ['Right. When I walk fast, I ____. I always forget to drink.', 'Certo. Quando ando depressa, eu me desidrato. Sempre esqueço de beber.'],
      18: ['Me too. But look at those dark clouds. Four seasons in one day, as we say.', 'Eu também. Mas olhe aquelas nuvens escuras. Quatro estações num dia só, como a gente diz.'],
      27: ['Only one for me. After a long walk, one ____ feels like two.', 'Só um para mim. Depois de uma longa caminhada, um copo parece dois.'],
    },
    boss0: {
      scene: ['At a neighbourhood meeting in the pub on the bridge, Deirdre plays the part of the developer who wants to build three luxury towers here. She wants you to practise before he arrives.', 'Numa reunião do bairro, no pub da ponte, a Deirdre faz o papel do incorporador que quer construir três torres de luxo aqui. Ela quer que você treine antes de ele chegar.'],
      0: ['Right, I’m the rich fella with the shiny shoes. Our new towers will bring life to this neighbourhood!', 'Então, eu sou o ricaço de sapato brilhante. As nossas torres novas vão trazer vida a este bairro!'],
      4: ['That’s the market, pet.', 'É o mercado, meu bem.'],
      24: ['Hmm. Twenty percent of the flats at lower prices... Maybe. That’s what he’ll say, the chancer.', 'Hum. Vinte por cento dos apartamentos a preços menores... Talvez. É o que ele vai dizer, o espertinho.'],
    },
    boss1: {
      scene: ['You rented the flat above Deirdre’s pub. Next door, a company is knocking down a building, starting at seven every morning.', 'Você alugou o apartamento em cima do pub da Deirdre. Ao lado, uma empresa está derrubando um prédio, a partir das sete da manhã, todo dia.'],
      0: ['Good morning! You look like you slept in a bag. Enjoying the flat?', 'Bom dia! Você está com cara de quem dormiu num saco. Gostando do apartamento?'],
      4: ['But the windows are very good. I cleaned them myself. Last year.', 'Mas as janelas são muito boas. Eu mesma limpei. No ano passado.'],
      12: ['Look, when they finish, this street will be only gorgeous!', 'Olhe, quando terminarem, esta rua vai ficar uma lindeza!'],
      14: ['Other guests don’t complain. The last one was deaf, but still.', 'Outros hóspedes não reclamam. O último era surdo, mas enfim.'],
      20: ['Grand. Twenty-five percent, one free night, and the room at the back, over the river.', 'Tá bom. Vinte e cinco por cento, uma noite grátis e o quarto dos fundos, de frente para o rio.'],
    },
  },
}
