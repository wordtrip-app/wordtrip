import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · go. The route already has go (move or travel) and expressions like go for
// it and go with the flow; this challenge brings the other everyday senses and phrasal verbs.

const G = ['ɡoʊ', 'ɡəʊ'] as const

export const goChallenge: WildcardChallenge = {
  id: 'en:wild:go',
  verb: 'go',
  about: 'Ir embora, ficar (go bad), dar certo, ir nadar… e go out, go on, go ahead.',
  fromRoute: [
    fromRoute('en:go:v:1', [
      ['We ____ to Chile last year.', 'went', 'Fomos ao Chile no ano passado.', 'past simple', ['traveled']],
      ['Where are you ____ on vacation?', 'going', 'Para onde você vai nas férias?', 'present continuous'],
      ['I ____ to work by bike.', 'go', 'Vou para o trabalho de bicicleta.', 'present simple'],
    ]),
  ],
  senses: [
    wild('go', 2, 'A2', ...G, 'ir embora, sair', 'to leave a place', 'sair de um lugar', [
      ['I have to ____ now. See you tomorrow!', 'go', 'Tenho que ir agora. Até amanhã!', 'modal verb', ['leave']],
      ['The bus ____ at six. Don’t be late.', 'goes', 'O ônibus sai às seis. Não se atrase.', 'present simple', ['leaves']],
      ['It’s late. I think I should ____.', 'go', 'Está tarde. Acho que eu devia ir embora.', 'modal verb', ['leave']],
    ]),
    wild('go', 3, 'A2', ...G, 'ficar (go bad, go crazy, go gray)', 'to become, usually in a bad way', 'tornar-se, geralmente de um jeito ruim', [
      ['The milk ____ bad. Don’t drink it!', 'went', 'O leite estragou. Não bebe!', 'past simple'],
      ['My dad ____ gray when he was forty.', 'went', 'Meu pai ficou grisalho aos quarenta.', 'past simple', ['turned']],
      ['The fans ____ crazy when the team scored.', 'went', 'A torcida enlouqueceu quando o time marcou.', 'past simple'],
    ], ['descriptions']),
    wild('go', 4, 'A2', ...G, 'ir (fazer uma atividade: nadar, fazer compras…)', 'to travel to a place to do an activity, with a word ending in -ing', 'ir a algum lugar fazer uma atividade, com uma palavra terminada em -ing', [
      ['Let’s ____ swimming this afternoon.', 'go', 'Vamos nadar hoje à tarde.', 'imperative'],
      ['My mom ____ shopping every Saturday.', 'goes', 'Minha mãe faz compras todo sábado.', 'present simple'],
      ['We ____ camping in the mountains last summer.', 'went', 'Fomos acampar nas montanhas no verão passado.', 'past simple'],
    ], ['actions']),
    wild('go', 5, 'A2', ...G, 'ir, correr (bem ou mal), dar certo', 'to happen in a particular way', 'acontecer de um certo jeito', [
      ['How did the interview ____?', 'go', 'Como foi a entrevista?', 'past simple'],
      ['Everything ____ well at the party.', 'went', 'Tudo correu bem na festa.', 'past simple'],
      ['I hope the trip ____ well for you.', 'goes', 'Espero que a viagem corra bem para você.', 'present simple'],
    ]),
    wild('go', 6, 'A2', ...G, 'levar (caminho, estrada)', 'to lead to a place', 'levar a um lugar', [
      ['This road ____ to the beach.', 'goes', 'Esta estrada leva até a praia.', 'present simple', ['leads']],
      ['Does this bus ____ downtown?', 'go', 'Este ônibus vai para o centro?', 'present simple'],
      ['Where does this door ____?', 'go', 'Aonde dá esta porta?', 'present simple', ['lead']],
    ], ['places']),
    wild('go out', 1, 'A2', 'ˌɡoʊ ˈaʊt', 'ˌɡəʊ ˈaʊt', 'sair (para se divertir)', 'to leave home to have fun, like going to a bar or a party', 'sair de casa para se divertir, como ir a um bar ou festa', [
      ['Do you want to ____ tonight?', 'go out', 'Quer sair hoje à noite?', 'present simple'],
      ['We ____ for dinner on Friday.', 'went out', 'Saímos para jantar na sexta.', 'past simple'],
      ['They ____ every weekend.', 'go out', 'Eles saem todo fim de semana.', 'present simple'],
    ], ['people']),
    wild('go back', 1, 'A2', 'ˌɡoʊ ˈbæk', 'ˌɡəʊ ˈbæk', 'voltar', 'to return to a place where you were before', 'retornar a um lugar onde você já esteve', [
      ['I want to ____ to New York next year.', 'go back', 'Quero voltar a Nova York no ano que vem.', 'present simple', ['return']],
      ['We forgot the passports! We have to ____.', 'go back', 'Esquecemos os passaportes! Temos que voltar.', 'modal verb'],
      ['After the trip, she ____ to work.', 'went back', 'Depois da viagem, ela voltou ao trabalho.', 'past simple', ['returned']],
    ], ['places']),
    wild('go on', 1, 'A2', 'ˌɡoʊ ˈɑːn', 'ˌɡəʊ ˈɒn', 'continuar; acontecer', 'to continue; or to happen', 'continuar; ou acontecer', [
      ['Sorry I stopped you. Please, ____.', 'go on', 'Desculpa te interromper. Por favor, continue.', 'imperative', ['continue']],
      ['What’s ____ here? Why is everybody shouting?', 'going on', 'O que está acontecendo aqui? Por que todo mundo está gritando?', 'present continuous', ['happening']],
      ['The party ____ until three in the morning.', 'went on', 'A festa continuou até as três da manhã.', 'past simple', ['continued', 'lasted']],
    ]),
    wild('go away', 1, 'A2', 'ˌɡoʊ əˈweɪ', 'ˌɡəʊ əˈweɪ', 'ir embora; sumir; viajar', 'to leave a person or place; to stop; or to travel for some days', 'deixar uma pessoa ou lugar; parar; ou viajar por alguns dias', [
      ['____! I’m trying to sleep.', 'Go away', 'Vai embora! Estou tentando dormir.', 'imperative'],
      ['Take this pill and the pain will ____.', 'go away', 'Toma este comprimido e a dor vai passar.', 'future (will)'],
      ['We’re ____ for the weekend.', 'going away', 'Vamos viajar no fim de semana.', 'present continuous'],
    ]),
    wild('go ahead', 1, 'B1', 'ˌɡoʊ əˈhed', 'ˌɡəʊ əˈhed', 'pode ir, fique à vontade', 'used to give someone permission to do something or to start', 'usado para dar permissão a alguém para fazer algo ou começar', [
      ['“Can I use your phone?” “Sure, ____.”', 'go ahead', '“Posso usar o seu telefone?” “Claro, fique à vontade.”', 'imperative'],
      ['You ____. I’ll meet you there.', 'go ahead', 'Pode ir na frente. Te encontro lá.', 'imperative'],
      ['The concert will ____, even with the rain.', 'go ahead', 'O show vai acontecer, mesmo com a chuva.', 'future (will)'],
    ], ['communication']),
    wild('go with', 1, 'B1', 'ˈɡoʊ wɪð', 'ˈɡəʊ wɪð', 'combinar com', 'to look or taste good together with something', 'ficar bem junto com algo', [
      ['These shoes ____ your dress.', 'go with', 'Estes sapatos combinam com o seu vestido.', 'present simple', ['match']],
      ['Red wine ____ meat.', 'goes with', 'Vinho tinto combina com carne.', 'present simple'],
      ['Does this tie ____ my shirt?', 'go with', 'Esta gravata combina com a minha camisa?', 'present simple', ['match']],
    ], ['clothes']),
    wild('go off', 1, 'B1', 'ˌɡoʊ ˈɔːf', 'ˌɡəʊ ˈɒf', 'tocar, disparar (alarme)', 'when an alarm or a bomb starts to ring or explode', 'quando um alarme começa a tocar ou uma bomba explode', [
      ['My alarm ____ at six every morning.', 'goes off', 'Meu despertador toca às seis toda manhã.', 'present simple', ['rings']],
      ['The car alarm ____ in the middle of the night.', 'went off', 'O alarme do carro disparou no meio da noite.', 'past simple'],
      ['When the fire alarm ____, everybody ran outside.', 'went off', 'Quando o alarme de incêndio tocou, todo mundo correu para fora.', 'past simple'],
    ], ['home']),
    wild('go over', 1, 'B1', 'ˌɡoʊ ˈoʊvər', 'ˌɡəʊ ˈəʊvə', 'revisar, repassar', 'to look at or explain something again carefully', 'olhar ou explicar algo de novo com cuidado', [
      ['Let’s ____ the plan one more time.', 'go over', 'Vamos repassar o plano mais uma vez.', 'imperative', ['review']],
      ['The teacher ____ the answers with us.', 'went over', 'A professora revisou as respostas com a gente.', 'past simple', ['reviewed']],
      ['I always ____ my notes before a test.', 'go over', 'Sempre reviso as minhas anotações antes de uma prova.', 'present simple', ['review']],
    ], ['work']),
  ],
}
