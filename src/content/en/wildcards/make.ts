import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · make. The route already has make (create or produce) and expressions like
// make sure and make a wish; this challenge brings the other everyday senses and phrasal verbs.

const M = ['meɪk', 'meɪk'] as const

export const makeChallenge: WildcardChallenge = {
  id: 'en:wild:make',
  verb: 'make',
  about: 'Fazer um erro, obrigar, ganhar dinheiro, dar tempo… e make up, make out, make fun of.',
  fromRoute: [
    fromRoute('en:make:v:1', [
      ['My grandmother ____ this blanket by hand.', 'made', 'Minha avó fez este cobertor à mão.', 'past simple'],
      ['They ____ cars in this factory.', 'make', 'Eles fabricam carros nesta fábrica.', 'present simple', ['build', 'produce']],
      ['I’ll ____ sandwiches for the road.', 'make', 'Vou fazer sanduíches para a estrada.', 'future (will)'],
    ]),
  ],
  senses: [
    wild('make', 2, 'A2', ...M, 'fazer (erro, escolha, plano, ligação)', 'to do something like a mistake, a decision, a plan or a phone call', 'fazer algo como um erro, uma decisão, um plano ou uma ligação', [
      ['Everybody ____ mistakes when they start.', 'makes', 'Todo mundo erra quando está começando.', 'present simple'],
      ['We need to ____ a decision today.', 'make', 'Precisamos tomar uma decisão hoje.', 'present simple'],
      ['I have to ____ a phone call. Give me a minute.', 'make', 'Tenho que fazer uma ligação. Me dá um minuto.', 'modal verb'],
    ]),
    wild('make', 3, 'A2', ...M, 'obrigar, fazer (alguém fazer algo)', 'to force someone to do something', 'forçar alguém a fazer algo', [
      ['My boss ____ me work late yesterday.', 'made', 'Meu chefe me fez trabalhar até tarde ontem.', 'past simple'],
      ['Don’t ____ me laugh, I’m drinking coffee!', 'make', 'Não me faz rir, estou tomando café!', 'imperative'],
      ['The police ____ everyone leave the building.', 'made', 'A polícia fez todo mundo sair do prédio.', 'past simple'],
    ]),
    wild('make', 4, 'A2', ...M, 'ganhar (dinheiro)', 'to earn money', 'receber dinheiro pelo trabalho', [
      ['She ____ a lot of money as a nurse in Canada.', 'makes', 'Ela ganha muito dinheiro como enfermeira no Canadá.', 'present simple', ['earns']],
      ['How much did you ____ at the market today?', 'make', 'Quanto você ganhou na feira hoje?', 'past simple', ['earn']],
      ['He ____ extra money driving on weekends.', 'makes', 'Ele ganha um dinheiro extra dirigindo nos fins de semana.', 'present simple', ['earns']],
    ], ['money', 'work']),
    wild('make', 5, 'A2', ...M, 'deixar (alguém feliz, triste…)', 'to cause someone or something to be a certain way', 'fazer alguém ou algo ficar de um certo jeito', [
      ['That song always ____ me sad.', 'makes', 'Essa música sempre me deixa triste.', 'present simple'],
      ['Your message ____ my day!', 'made', 'Sua mensagem ganhou o meu dia!', 'past simple'],
      ['Too much coffee ____ me nervous.', 'makes', 'Café demais me deixa nervoso.', 'present simple'],
    ], ['feelings']),
    wild('make', 6, 'A2', ...M, 'conseguir chegar, dar tempo', 'to arrive somewhere in time, or to be able to come to an event', 'conseguir chegar a tempo ou conseguir ir a um evento', [
      ['We ____ it to the airport just in time.', 'made', 'Conseguimos chegar ao aeroporto bem na hora.', 'past simple'],
      ['Sorry, I can’t ____ it to your party tonight.', 'make', 'Desculpa, não vou conseguir ir à sua festa hoje.', 'modal verb'],
      ['Run! We can still ____ the last bus.', 'make', 'Corre! Ainda dá para pegar o último ônibus.', 'modal verb', ['catch']],
    ], ['time']),
    wild('make', 7, 'A2', ...M, 'fazer (amigos)', 'to start a friendship with someone', 'começar uma amizade com alguém', [
      ['It’s easy to ____ friends at a hostel.', 'make', 'É fácil fazer amigos num albergue.', 'present simple'],
      ['My son ____ a new friend at school.', 'made', 'Meu filho fez um amigo novo na escola.', 'past simple'],
      ['Did you ____ any friends on the trip?', 'make', 'Você fez algum amigo na viagem?', 'past simple'],
    ], ['people']),
    wild('make up', 1, 'B1', 'ˌmeɪk ˈʌp', 'ˌmeɪk ˈʌp', 'inventar (história, desculpa)', 'to invent a story or an excuse that is not true', 'inventar uma história ou uma desculpa que não é verdade', [
      ['He always ____ an excuse to leave early.', 'makes up', 'Ele sempre inventa uma desculpa para sair cedo.', 'present simple'],
      ['Grandpa ____ funny stories for the kids.', 'made up', 'O vovô inventava histórias engraçadas para as crianças.', 'past simple'],
      ['That’s not true! You’re ____ it!', 'making up', 'Isso não é verdade! Você está inventando!', 'present continuous'],
    ], ['communication']),
    wild('make up', 2, 'B1', 'ˌmeɪk ˈʌp', 'ˌmeɪk ˈʌp', 'fazer as pazes', 'to become friends again after an argument', 'voltar a ser amigos depois de uma briga', [
      ['They had a fight, but they ____ the next day.', 'made up', 'Eles brigaram, mas fizeram as pazes no dia seguinte.', 'past simple'],
      ['Come on, kiss and ____!', 'make up', 'Vamos lá, façam as pazes!', 'imperative'],
      ['My sisters argue a lot, but they always ____.', 'make up', 'Minhas irmãs brigam muito, mas sempre fazem as pazes.', 'present simple'],
    ], ['people', 'feelings']),
    wild('make up for', 1, 'B1', 'ˌmeɪk ˈʌp fɔːr', 'ˌmeɪk ˈʌp fɔː', 'compensar', 'to do something good because of something bad that happened before', 'fazer algo bom por causa de algo ruim que aconteceu antes', [
      ['I’ll buy you dinner to ____ being late.', 'make up for', 'Vou te pagar um jantar para compensar o atraso.', 'future (will)'],
      ['The beautiful view ____ the long walk.', 'made up for', 'A vista linda compensou a longa caminhada.', 'past simple'],
      ['Nothing can ____ the time we lost.', 'make up for', 'Nada pode compensar o tempo que perdemos.', 'modal verb'],
    ]),
    wild('make out', 1, 'B1', 'ˌmeɪk ˈaʊt', 'ˌmeɪk ˈaʊt', 'distinguir, conseguir ver ou entender', 'to be able to see, hear or understand something with difficulty', 'conseguir ver, ouvir ou entender algo com dificuldade', [
      ['It was so dark that I couldn’t ____ the sign.', 'make out', 'Estava tão escuro que eu não conseguia ler a placa.', 'modal verb'],
      ['Can you ____ what he’s saying?', 'make out', 'Você consegue entender o que ele está dizendo?', 'modal verb', ['understand']],
      ['I can’t ____ your handwriting.', 'make out', 'Não consigo entender a sua letra.', 'modal verb', ['read']],
    ]),
    wild('make fun of', 1, 'B1', 'ˌmeɪk ˈfʌn əv', 'ˌmeɪk ˈfʌn əv', 'zoar, tirar sarro de', 'to laugh at someone in an unkind way', 'rir de alguém de um jeito maldoso', [
      ['Don’t ____ his accent. He’s still learning.', 'make fun of', 'Não tira sarro do sotaque dele. Ele ainda está aprendendo.', 'imperative'],
      ['The other kids ____ my glasses.', 'made fun of', 'As outras crianças zoavam os meus óculos.', 'past simple'],
      ['My brothers always ____ my singing.', 'make fun of', 'Meus irmãos sempre tiram sarro do meu jeito de cantar.', 'present simple'],
    ], ['people']),
    wild('make sense', 1, 'A2', 'ˌmeɪk ˈsens', 'ˌmeɪk ˈsens', 'fazer sentido', 'to be easy to understand, or to be a good idea', 'ser fácil de entender, ou ser uma boa ideia', [
      ['Your idea ____. Let’s try it.', 'makes sense', 'Sua ideia faz sentido. Vamos tentar.', 'present simple'],
      ['This sentence doesn’t ____ to me.', 'make sense', 'Esta frase não faz sentido para mim.', 'present simple'],
      ['Now everything ____!', 'makes sense', 'Agora tudo faz sentido!', 'present simple'],
    ], ['communication']),
    wild('make room', 1, 'B1', 'ˌmeɪk ˈruːm', 'ˌmeɪk ˈruːm', 'abrir espaço', 'to move so that there is space for someone or something', 'se mexer para ter espaço para alguém ou algo', [
      ['Can you ____ for one more person?', 'make room', 'Você pode abrir espaço para mais uma pessoa?', 'modal verb'],
      ['We moved the sofa to ____ for the tree.', 'make room', 'Mudamos o sofá de lugar para abrir espaço para a árvore.', 'past simple'],
      ['Everybody ____ when the old lady got on the bus.', 'made room', 'Todo mundo abriu espaço quando a senhora entrou no ônibus.', 'past simple'],
    ], ['home']),
  ],
}
