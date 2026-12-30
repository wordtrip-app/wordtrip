import { phase44 } from '../../phases/44-los-angeles.ts'
import { senseAt } from '../../../helpers.ts'
import { x } from '../../examples/helpers.ts'
import { explained } from '../explained.ts'
import type { Stop } from '../stop.ts'

// Mumbai (B1): the words of Los Angeles, told here.

const card = senseAt('B1')

export const mumbai: Stop = {
  from: phase44,
  arrival: 'Táxis pretos e amarelos, estações enormes e a maior fábrica de filmes do mundo. Em Mumbai, qualquer rua pode virar cenário de musical. O vocabulário de hoje é de cinema, fama e trânsito.',
  words: {
    'en:freeway:n:1': explained(card('flyover', 'noun', 'ˈflaɪoʊvɚ', 'ˈflaɪəʊvə', {
      definition: 'a bridge that carries one road over another',
      definitionPt: 'ponte que leva uma rua por cima de outra',
      translationPt: 'viaduto',
      examples: [
        x('In Mumbai, everybody drives on the ____ to work.', 'flyover', 'Em Mumbai, todo mundo passa pelo viaduto para ir trabalhar.', 'p'),
        x('We were stuck on the ____ for two hours.', 'flyover', 'Ficamos presos no viaduto por duas horas.', 's'),
        x('Take the ____ and turn left at the station.', 'flyover', 'Pegue o viaduto e vire à esquerda na estação.', 'i'),
      ],
      synonyms: ['overpass'], topics: ['transport', 'places'],
    }), 'Reino Unido e Índia: **flyover**. EUA: **overpass**. Vem de **fly over**, voar por cima.'),
  },
  sentences: {
    'pursue:v:1': { 0: ['He moved to Mumbai to ____ his dream of acting.', 'pursue', 'Ele se mudou para Mumbai para correr atrás do sonho de atuar.'] },
    'dub:v:1': { 2: ['They are ____ the new series into Hindi.', 'dubbing', 'Estão dublando a série nova em híndi.'] },
    'documentary:n:1': { 1: ['This ____ shows the real life of actors in Bollywood.', 'documentary', 'Este documentário mostra a vida real dos atores em Bollywood.'] },
    'premiere:n:1': { 2: ['The ____ will be at an old theatre near the sea.', 'premiere', 'A estreia vai ser num teatro antigo perto do mar.'] },
    'agent:n:1': { 2: ['Every young actor in Bollywood wants a good ____.', 'agent', 'Todo ator jovem em Bollywood quer um bom agente.'] },
    'ambition:n:1': { 0: ['Her ____ is to see her name on a film poster.', 'ambition', 'A ambição dela é ver o próprio nome num cartaz de cinema.'], 1: ['He came to Bollywood with a lot of ____ and no money.', 'ambition', 'Ele chegou a Bollywood com muita ambição e nenhum dinheiro.'] },
    'fame:n:1': { 0: ['Many people come to Mumbai looking for ____ and money.', 'fame', 'Muita gente vem a Mumbai atrás de fama e dinheiro.'] },
    'boulevard:n:1': { 0: ['Marine Drive is a famous ____ by the sea.', 'boulevard', 'A Marine Drive é uma avenida famosa à beira-mar.'] },
    'predictable:adj:1': { 1: ['The weather in Mumbai in July is very ____: rain every day.', 'predictable', 'O tempo em Mumbai em julho é bem previsível: chuva todo dia.'] },
    'scary:adj:1': { 1: ['Driving on these roads is ____!', 'scary', 'Dirigir nestas ruas dá medo!'] },
    'literally:adv:1': { 1: ['This hotel is ____ next to the beach.', 'literally', 'Este hotel fica literalmente do lado da praia.'], 2: ['I ____ cried when I saw my name on the screen.', 'literally', 'Eu literalmente chorei quando vi meu nome na tela.'] },
  },
  phrases: {

  },
  talks: {
    'los-angeles-studio-tour': {
      with: 'Meera, a guia do estúdio',
      scene: ['You take a tour of a big film studio in Mumbai.', 'Você faz uma visita guiada a um grande estúdio de cinema em Mumbai.'],

    },
    'los-angeles-movie-night': {
      with: 'Kabir, um amigo do camping',

    },
    'los-angeles-walk-of-fame': {
      with: 'Vikram, um artista de rua',
      scene: ['On the boulevard by the sea, a man dressed as a film hero comes to talk to you.', 'Na avenida à beira-mar, um homem vestido de herói de cinema vem falar com você.'],
      title: ['On the boulevard by the sea', 'Na avenida à beira-mar: um herói de rua que quer ser ator de verdade'],
      0: ['Hi! Do you want a photo with a hero? Only a hundred rupees!', 'Oi! Quer uma foto com um herói? Só cem rúpias!'],
      3: ['Really? So you moved to Mumbai to ____ your dream of acting?', 'Sério? Então você se mudou para Mumbai para correr atrás do sonho de atuar?'],
    },
    boss0: {
      scene: ['Rani Kapadia gives you a small part in her new film. Today is your first day on the set.', 'A Rani Kapadia dá a você um papel pequeno no novo filme dela. Hoje é o seu primeiro dia no set.'],
      0: ['Darling, you’re late for your own fame! We start filming in ten minutes. Are you ready?', 'Meu bem, você se atrasou para a própria fama! Começamos a filmar em dez minutos. Está pronto?'],
      2: ['We’ll see. You drive a taxi, and in the middle of the traffic, everybody dances. A small part, but fabulous.', 'Veremos. Você dirige um táxi e, no meio do trânsito, todo mundo dança. Um papel pequeno, mas fabuloso.'],
      4: ['Of course you love it. I wrote it. Did you meet the bad guy?', 'Claro que adora. Fui eu que escrevi. Conheceu o malvado?'],
      6: ['True, and he can’t dance. You know, I chose an actor nobody knew for my first film, too.', 'Verdade, e ele não sabe dançar. Sabe, no meu primeiro filme também escolhi um ator que ninguém conhecia.'],
      8: ['So you know my story! Good taste. And how old was I then?', 'Então você conhece a minha história! Bom gosto. E que idade eu tinha?'],
      10: ['Yes, and I haven’t slept since. Quiet, please! Everybody ready?', 'Pois é, e desde então não durmo. Silêncio, por favor! Todos prontos?'],
      12: ['(Later) Cut! Again! ... Take forty: perfect! Did you see our star jump from the train?', '(Mais tarde) Corta! De novo! ... Tomada quarenta: perfeita! Viu a nossa estrela pular do trem?'],
      14: ['Yes, he’s crazy. I adore him. And that was the last scene of the day.', 'Viu? Ele é maluco. Eu adoro. E essa foi a última cena do dia.'],
      16: ['You learn fast, darling. Now come and meet the dancers, behind the stage.', 'Você aprende rápido, meu bem. Agora venha conhecer as dançarinas, atrás do palco.'],
    },
    boss1: {
      scene: ['Tonight is the premiere of Rani’s film, and then the big award show. She takes you with her.', 'Hoje é a estreia do filme da Rani e, depois, a grande premiação. Ela leva você junto.'],
      0: ['Tonight is the big night: the premiere of my new film! Stand straight.', 'Hoje é a grande noite: a estreia do meu novo filme! Ajeite essa postura.'],
      2: ['Yes, and I chose the carpet. That red was wrong three times. Look at my lead actress.', 'Sim, e quem escolheu o tapete fui eu. O vermelho veio errado três vezes. Olhe a minha atriz principal.'],
      12: ['(At the award show) And the winner is... my actress! I’m not crying. It’s the light.', '(Na premiação) E a vencedora é... a minha atriz! Não estou chorando. É a luz.'],
      16: ['So sweet. I would cut ten seconds. And what do the critics say about my film?', 'Que fofo. Eu cortaria dez segundos. E o que os críticos dizem do meu filme?'],
      18: ['Only five? Well... Everybody wants to be in Bollywood tonight.', 'Só cinco? Bom... Hoje todo mundo queria estar em Bollywood.'],
      19: ['Many people come to Mumbai looking for ____ and money. You have both!', 'Muita gente vem a Mumbai em busca de fama e dinheiro. Você tem os dois!'],
    },
    boss2: {
      scene: ['On your last day, Rani drives you across the city to the sea, and you talk about films.', 'No seu último dia, a Rani leva você de carro pela cidade até o mar, e vocês conversam sobre filmes.'],
      1: ['Oh no. In Mumbai, everybody drives on the ____ to work.', 'Ai, não. Em Mumbai, todo mundo passa pelo viaduto para ir trabalhar.', 'flyover', ['runway', 'staircase', 'rooftop']],
      4: ['Traffic is a musical, darling. Every horn is an instrument.', 'O trânsito é um musical, meu bem. Cada buzina é um instrumento.'],
      5: ['Driving on these roads is ____!', 'Dirigir nestas ruas dá medo!'],
      6: ['Nonsense. Let’s talk about films. Be honest: my two space films. Which is better?', 'Bobagem. Vamos falar de cinema. Seja sincero: os meus dois filmes de espaço. Qual é melhor?'],
      10: ['You are cruel. I like it. And my comedy last year?', 'Você é cruel. Gostei. E a minha comédia do ano passado?'],
      14: ['It took forty nights and nine thousand litres of water! And the film that everybody talks about this year?', 'Foram quarenta noites e nove mil litros de água! E o filme de que todo mundo fala este ano?'],
      16: ['Finally, somebody said it. Did you see my new poster? You are in it, very small.', 'Até que enfim alguém falou. Você viu o meu cartaz novo? Você está nele, bem pequeno.'],
      17: ['I know! Yesterday I ____ cried when I saw my name on the screen.', 'Eu sei! Ontem eu literalmente chorei quando vi meu nome na tela.'],
      18: ['You see? Forty takes, and now you shine. What do you tell your son about his future?', 'Viu só? Quarenta tomadas, e agora você brilha. O que você diz ao seu filho sobre o futuro dele?'],
    },
  },
}
