import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · come. The route already has come (move toward the speaker); this challenge
// brings the other everyday senses and phrasal verbs. The last challenge of the trail.

const C = ['kʌm', 'kʌm'] as const

export const comeChallenge: WildcardChallenge = {
  id: 'en:wild:come',
  verb: 'come',
  about: 'Vir junto, ser de (um lugar), vir em cores, chegar em primeiro… e come up with, come across, come true.',
  fromRoute: [
    fromRoute('en:come:v:1', [
      ['____ here! I want to show you something.', 'Come', 'Vem cá! Quero te mostrar uma coisa.', 'imperative'],
      ['Your sister ____ to see you yesterday.', 'came', 'Sua irmã veio te ver ontem.', 'past simple'],
      ['Are you ____ to the beach with us?', 'coming', 'Você vem à praia com a gente?', 'present continuous'],
    ]),
  ],
  senses: [
    wild('come', 2, 'A2', ...C, 'ir junto, acompanhar', 'to go somewhere with the person who is speaking', 'ir a algum lugar com quem está falando', [
      ['We’re going to the beach. Do you want to ____?', 'come', 'Vamos à praia. Você quer vir junto?', 'present simple'],
      ['Can my brother ____ with us?', 'come', 'Meu irmão pode ir com a gente?', 'modal verb'],
      ['She ____ with me to the doctor.', 'came', 'Ela foi comigo ao médico.', 'past simple', ['went']],
    ], ['people']),
    wild('come', 3, 'A2', ...C, 'ser de, vir de (origem)', 'to be born in or to live in a place; to start in a place', 'ter nascido ou morar num lugar; ter origem num lugar', [
      ['Where do you ____ from?', 'come', 'De onde você é?', 'present simple'],
      ['I ____ from a small town in Brazil.', 'come', 'Sou de uma cidadezinha no Brasil.', 'present simple'],
      ['This coffee ____ from Colombia.', 'comes', 'Este café vem da Colômbia.', 'present simple'],
    ], ['places']),
    wild('come', 4, 'B1', ...C, 'vir (em tamanho, cor, modelo)', 'to be sold or made in a particular size, color or type', 'ser vendido ou feito num certo tamanho, cor ou modelo', [
      ['This shirt ____ in blue, red and black.', 'comes', 'Esta camisa vem em azul, vermelho e preto.', 'present simple'],
      ['Does it ____ in a bigger size?', 'come', 'Tem num tamanho maior?', 'present simple'],
      ['The burger ____ with fries and a drink.', 'comes', 'O hambúrguer vem com batata frita e bebida.', 'present simple'],
    ], ['clothes']),
    wild('come', 5, 'B1', ...C, 'ficar em (primeiro, segundo… lugar)', 'to finish a race or a competition in a particular position', 'terminar uma corrida ou competição numa certa posição', [
      ['She ____ first in the race!', 'came', 'Ela chegou em primeiro na corrida!', 'past simple', ['finished']],
      ['Our team ____ second in the tournament.', 'came', 'Nosso time ficou em segundo no torneio.', 'past simple', ['finished']],
      ['If you ____ third, you still get a medal.', 'come', 'Se você ficar em terceiro, ainda ganha medalha.', 'present simple', ['finish']],
    ], ['sports']),
    wild('come', 6, 'A2', ...C, 'chegar (ônibus, estação, dia)', 'to arrive or to happen', 'chegar ou acontecer', [
      ['The next train ____ in five minutes.', 'comes', 'O próximo trem chega em cinco minutos.', 'present simple', ['arrives']],
      ['Winter is ____. Buy a good jacket.', 'coming', 'O inverno está chegando. Compre uma boa jaqueta.', 'present continuous'],
      ['Your package ____ this morning.', 'came', 'O seu pacote chegou hoje de manhã.', 'past simple', ['arrived']],
    ], ['time']),
    wild('come in', 1, 'A2', 'ˌkʌm ˈɪn', 'ˌkʌm ˈɪn', 'entrar (pode entrar)', 'to enter a room or a building', 'entrar numa sala ou prédio', [
      ['“Knock, knock.” “____! The door is open.”', 'Come in', '“Toc, toc.” “Pode entrar! A porta está aberta.”', 'imperative'],
      ['He ____ without saying hello.', 'came in', 'Ele entrou sem dizer oi.', 'past simple'],
      ['Don’t let the dog ____ with dirty feet.', 'come in', 'Não deixa o cachorro entrar com as patas sujas.', 'imperative'],
    ], ['home', 'greetings']),
    wild('come on', 1, 'A2', 'ˌkʌm ˈɑːn', 'ˌkʌm ˈɒn', 'vamos!, anda!, qual é!', 'used to ask someone to hurry, to try harder, or to say you don’t believe them', 'usado para apressar alguém, encorajar, ou dizer que não acredita', [
      ['____! We’re going to miss the train!', 'Come on', 'Anda! Vamos perder o trem!', 'imperative', ['Hurry up']],
      ['____, you can do it! Just one more kilometer.', 'Come on', 'Vamos, você consegue! Só mais um quilômetro.', 'imperative'],
      ['Oh, ____! I know that’s not true.', 'come on', 'Ah, qual é! Eu sei que isso não é verdade.', 'imperative'],
    ], ['communication']),
    wild('come back', 1, 'A2', 'ˌkʌm ˈbæk', 'ˌkʌm ˈbæk', 'voltar (para cá)', 'to return to the place where you are now', 'retornar ao lugar onde a pessoa está', [
      ['When are you ____ from your trip?', 'coming back', 'Quando você volta da viagem?', 'present continuous'],
      ['I loved this city. I want to ____ someday.', 'come back', 'Adorei esta cidade. Quero voltar algum dia.', 'present simple', ['return']],
      ['He left at nine and ____ at midnight.', 'came back', 'Ele saiu às nove e voltou à meia-noite.', 'past simple', ['returned']],
    ], ['places']),
    wild('come up with', 1, 'B1', 'ˌkʌm ˈʌp wɪð', 'ˌkʌm ˈʌp wɪð', 'ter (uma ideia), bolar', 'to think of an idea, a plan or an answer', 'pensar numa ideia, plano ou resposta', [
      ['She ____ a great idea for the party.', 'came up with', 'Ela teve uma ótima ideia para a festa.', 'past simple'],
      ['We need to ____ a plan, fast!', 'come up with', 'Precisamos bolar um plano, rápido!', 'present simple'],
      ['Who ____ the name of the motorhome?', 'came up with', 'Quem inventou o nome do motorhome?', 'past simple'],
    ]),
    wild('come across', 1, 'B1', 'ˌkʌm əˈkrɔːs', 'ˌkʌm əˈkrɒs', 'encontrar por acaso', 'to find or meet something or someone by chance', 'achar ou encontrar algo ou alguém por acaso', [
      ['I ____ an old photo of my parents.', 'came across', 'Achei por acaso uma foto antiga dos meus pais.', 'past simple', ['found']],
      ['If you ____ a word you don’t know, write it down.', 'come across', 'Se você topar com uma palavra que não conhece, anote.', 'present simple', ['find']],
      ['We ____ a beautiful little beach on the way.', 'came across', 'Descobrimos uma prainha linda no caminho.', 'past simple', ['found']],
    ]),
    wild('come over', 1, 'A2', 'ˌkʌm ˈoʊvər', 'ˌkʌm ˈəʊvə', 'vir (à casa de alguém)', 'to visit someone at their home', 'visitar alguém na casa dele', [
      ['Why don’t you ____ for dinner tonight?', 'come over', 'Por que você não vem jantar aqui hoje?', 'present simple'],
      ['My friends ____ to watch the game.', 'came over', 'Meus amigos vieram aqui assistir ao jogo.', 'past simple'],
      ['Can I ____ after work?', 'come over', 'Posso passar aí depois do trabalho?', 'modal verb'],
    ], ['home', 'people']),
    wild('come out', 1, 'B1', 'ˌkʌm ˈaʊt', 'ˌkʌm ˈaʊt', 'ser lançado, sair (filme, livro); aparecer', 'when a film, a book or a song starts to be available; or when the sun appears', 'quando um filme, livro ou música fica disponível; ou quando o sol aparece', [
      ['The new movie ____ next Friday.', 'comes out', 'O filme novo estreia na próxima sexta.', 'present simple'],
      ['Her first book ____ in 2020.', 'came out', 'O primeiro livro dela saiu em 2020.', 'past simple'],
      ['After the rain, the sun ____.', 'came out', 'Depois da chuva, o sol apareceu.', 'past simple'],
    ]),
    wild('come true', 1, 'B1', 'ˌkʌm ˈtruː', 'ˌkʌm ˈtruː', 'realizar-se, virar realidade', 'when a dream or a wish really happens', 'quando um sonho ou desejo acontece de verdade', [
      ['Seeing New York was a dream ____.', 'come true', 'Conhecer Nova York foi um sonho realizado.', 'past simple'],
      ['I hope all your wishes ____.', 'come true', 'Espero que todos os seus desejos se realizem.', 'present simple'],
      ['Her dream of having a motorhome finally ____.', 'came true', 'O sonho dela de ter um motorhome finalmente se realizou.', 'past simple'],
    ], ['feelings']),
  ],
}
