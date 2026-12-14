import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · have. The route already has have (own) and expressions like have fun and
// have a good trip; this challenge brings the other everyday senses and the most common chunks.

const H = ['hæv', 'hæv'] as const

export const haveChallenge: WildcardChallenge = {
  id: 'en:wild:have',
  verb: 'have',
  about: 'Comer, tomar banho, ter dor de cabeça, fazer festa… e have to, have a look, have a go.',
  fromRoute: [
    fromRoute('en:have:v:1', [
      ['We ____ a small house near the lake.', 'have', 'Temos uma casinha perto do lago.', 'present simple', ['own']],
      ['Does the hotel ____ a pool?', 'have', 'O hotel tem piscina?', 'present simple'],
      ['I ____ a lot of friends in Canada.', 'have', 'Tenho muitos amigos no Canadá.', 'present simple'],
    ]),
  ],
  senses: [
    wild('have', 2, 'A2', ...H, 'comer, tomar (refeição, bebida)', 'to eat or drink something', 'comer ou beber algo', [
      ['I usually ____ eggs for breakfast.', 'have', 'Eu costumo comer ovos no café da manhã.', 'present simple', ['eat']],
      ['Let’s ____ a coffee before the meeting.', 'have', 'Vamos tomar um café antes da reunião.', 'imperative', ['get', 'grab']],
      ['We ____ lunch at a small restaurant by the sea.', 'had', 'Almoçamos num restaurantezinho perto do mar.', 'past simple'],
    ], ['food']),
    wild('have', 3, 'A2', ...H, 'estar com (dor, doença)', 'to suffer from a pain or an illness', 'sofrer de uma dor ou doença', [
      ['I ____ a terrible headache today.', 'have', 'Estou com uma dor de cabeça terrível hoje.', 'present simple'],
      ['She ____ the flu last week.', 'had', 'Ela estava com gripe semana passada.', 'past simple'],
      ['Do you ____ a fever?', 'have', 'Você está com febre?', 'present simple'],
    ], ['health']),
    wild('have', 4, 'A2', ...H, 'dar, fazer (festa, reunião)', 'to organize an event like a party or a meeting', 'organizar um evento como uma festa ou reunião', [
      ['We’re ____ a party on Saturday. Can you come?', 'having', 'Vamos dar uma festa no sábado. Você pode vir?', 'present continuous', ['throwing']],
      ['The team ____ a meeting every Monday.', 'has', 'A equipe faz uma reunião toda segunda.', 'present simple'],
      ['They ____ a big wedding on the beach.', 'had', 'Eles fizeram um casamentão na praia.', 'past simple'],
    ], ['people']),
    wild('have', 5, 'A2', ...H, 'tomar (banho)', 'to wash your body in a shower or a bath', 'lavar o corpo no chuveiro ou na banheira', [
      ['I ____ a shower every morning.', 'have', 'Tomo banho todo dia de manhã.', 'present simple', ['take']],
      ['Can I ____ a quick shower before we go?', 'have', 'Posso tomar um banho rápido antes de irmos?', 'modal verb', ['take']],
      ['The kids are ____ a bath right now.', 'having', 'As crianças estão tomando banho agora.', 'present continuous', ['taking']],
    ], ['home']),
    wild('have', 6, 'A2', ...H, 'ter (um bebê)', 'to give birth to a baby', 'dar à luz um bebê', [
      ['My sister ____ a baby girl last month.', 'had', 'Minha irmã teve uma menina mês passado.', 'past simple'],
      ['They want to ____ kids someday.', 'have', 'Eles querem ter filhos algum dia.', 'present simple'],
      ['She’s going to ____ twins!', 'have', 'Ela vai ter gêmeos!', 'present continuous'],
    ], ['family']),
    wild('have to', 1, 'A2', 'ˈhæf tə', 'ˈhæf tə', 'ter que, precisar', 'to need to do something because it is necessary or a rule', 'precisar fazer algo porque é necessário ou uma regra', [
      ['I ____ work tomorrow, so I can’t go out.', 'have to', 'Tenho que trabalhar amanhã, então não posso sair.', 'present simple', ['need to']],
      ['You don’t ____ pay. It’s free!', 'have to', 'Você não precisa pagar. É de graça!', 'present simple', ['need to']],
      ['We ____ wait two hours at the airport.', 'had to', 'Tivemos que esperar duas horas no aeroporto.', 'past simple'],
    ]),
    wild('have got', 1, 'A2', 'hæv ˈɡɑːt', 'hæv ˈɡɒt', 'ter (mais comum no Reino Unido)', 'to own or possess something; used a lot in British English', 'ter ou possuir algo; muito usado no inglês britânico', [
      ['I ____ two brothers and a sister.', 'have got', 'Tenho dois irmãos e uma irmã.', 'present simple', ['have']],
      ['We ____ a new car. Do you want to see it?', 'have got', 'Temos um carro novo. Quer ver?', 'present simple', ['have']],
      ['She ____ beautiful green eyes.', 'has got', 'Ela tem lindos olhos verdes.', 'present simple', ['has']],
    ], ['family']),
    wild('have got to', 1, 'B1', 'hæv ˈɡɑːt tə', 'hæv ˈɡɒt tə', 'ter que (informal)', 'an informal way to say that something is necessary', 'jeito informal de dizer que algo é necessário', [
      ['I ____ go now. See you later!', 'have got to', 'Tenho que ir agora. Até mais!', 'present simple', ['have to']],
      ['You ____ try this cake. It’s amazing!', 'have got to', 'Você tem que provar este bolo. Está incrível!', 'present simple', ['have to']],
      ['She ____ finish the report by Friday.', 'has got to', 'Ela tem que terminar o relatório até sexta.', 'present simple', ['has to']],
    ]),
    wild('have a look', 1, 'A2', 'ˌhæv ə ˈlʊk', 'ˌhæv ə ˈlʊk', 'dar uma olhada', 'to look at something quickly', 'olhar algo rapidamente', [
      ['Can I ____ at the menu, please?', 'have a look', 'Posso dar uma olhada no cardápio, por favor?', 'modal verb', ['take a look']],
      ['The mechanic ____ at the engine.', 'had a look', 'O mecânico deu uma olhada no motor.', 'past simple', ['took a look']],
      ['____ at this photo! It’s so funny.', 'Have a look', 'Dá uma olhada nesta foto! É muito engraçada.', 'imperative', ['Take a look']],
    ]),
    wild('have a go', 1, 'B1', 'ˌhæv ə ˈɡoʊ', 'ˌhæv ə ˈɡəʊ', 'tentar, arriscar', 'to try to do something, often for the first time', 'tentar fazer algo, muitas vezes pela primeira vez', [
      ['Surfing looks hard, but I want to ____.', 'have a go', 'Surfar parece difícil, mas quero tentar.', 'present simple', ['give it a try']],
      ['Can I ____ at driving the motorhome?', 'have a go', 'Posso tentar dirigir o motorhome?', 'modal verb'],
      ['She ____ at the game and won!', 'had a go', 'Ela tentou o jogo e ganhou!', 'past simple'],
    ]),
    wild('have a seat', 1, 'A2', 'ˌhæv ə ˈsiːt', 'ˌhæv ə ˈsiːt', 'sentar-se (convite educado)', 'a polite way to ask someone to sit down', 'jeito educado de pedir para alguém se sentar', [
      ['Please, ____. The doctor will see you soon.', 'have a seat', 'Por favor, sente-se. O médico já vai te atender.', 'imperative', ['take a seat']],
      ['Come in and ____!', 'have a seat', 'Entre e sente-se!', 'imperative', ['take a seat']],
      ['Why don’t you ____ while you wait?', 'have a seat', 'Por que você não se senta enquanto espera?', 'present simple', ['take a seat']],
    ], ['greetings']),
    wild('have a word', 1, 'B1', 'ˌhæv ə ˈwɜːrd', 'ˌhæv ə ˈwɜːd', 'dar uma palavrinha (com alguém)', 'to talk to someone quickly, often in private', 'conversar rapidamente com alguém, muitas vezes em particular', [
      ['Can I ____ with you after the class?', 'have a word', 'Posso dar uma palavrinha com você depois da aula?', 'modal verb'],
      ['The manager wants to ____ with us.', 'have a word', 'O gerente quer dar uma palavrinha com a gente.', 'present simple'],
      ['I ____ with the neighbors about the noise.', 'had a word', 'Conversei com os vizinhos sobre o barulho.', 'past simple'],
    ], ['communication']),
  ],
}
