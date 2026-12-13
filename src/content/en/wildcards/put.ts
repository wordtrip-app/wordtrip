import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · put. The route already has put (move to a place) and expressions like
// put down roots, and the Clothes pack has put on; this challenge brings the rest.

const P = ['pʊt', 'pʊt'] as const

export const putChallenge: WildcardChallenge = {
  id: 'en:wild:put',
  verb: 'put',
  about: 'Escrever o nome, dizer de outro jeito, pôr para dormir… e put off, put away, put up with.',
  fromRoute: [
    fromRoute('en:put:v:1', [
      ['____ the milk in the fridge, please.', 'Put', 'Coloca o leite na geladeira, por favor.', 'imperative'],
      ['Where did you ____ the car keys?', 'put', 'Onde você pôs a chave do carro?', 'past simple', ['leave']],
      ['He ____ the photo on the wall.', 'put', 'Ele colocou a foto na parede.', 'past simple', ['hung']],
    ]),
    fromRoute('en:put-on:v:1', [
      ['____ your shoes. We’re leaving.', 'Put on', 'Calça os sapatos. Estamos saindo.', 'imperative'],
      ['It was cold, so I ____ a sweater.', 'put on', 'Estava frio, então coloquei um suéter.', 'past simple'],
      ['Don’t forget to ____ sunscreen at the beach.', 'put on', 'Não esquece de passar protetor solar na praia.', 'imperative'],
    ]),
  ],
  senses: [
    wild('put', 2, 'A2', ...P, 'escrever, colocar (nome, informação)', 'to write something in a form or on a list', 'escrever algo num formulário ou numa lista', [
      ['____ your name at the top of the page.', 'Put', 'Coloque o seu nome no topo da página.', 'imperative', ['Write']],
      ['Did you ____ milk on the shopping list?', 'put', 'Você colocou leite na lista de compras?', 'past simple', ['add']],
      ['I ____ my phone number on the form.', 'put', 'Coloquei o meu telefone no formulário.', 'past simple', ['wrote']],
    ], ['communication']),
    wild('put', 3, 'B1', ...P, 'dizer, explicar (de certo jeito)', 'to say or explain something in a particular way', 'dizer ou explicar algo de um certo jeito', [
      ['Let me ____ it another way.', 'put', 'Deixa eu dizer de outro jeito.', 'imperative', ['say']],
      ['How can I ____ this? The food was… interesting.', 'put', 'Como eu posso dizer isso? A comida estava… interessante.', 'modal verb', ['say']],
      ['You ____ it very well!', 'put', 'Você disse isso muito bem!', 'past simple', ['said']],
    ], ['communication']),
    wild('put', 4, 'A2', ...P, 'pôr (para dormir)', 'to help a child go to bed', 'ajudar uma criança a ir para a cama', [
      ['I’ll ____ the kids to bed and then we can talk.', 'put', 'Vou pôr as crianças para dormir e aí a gente conversa.', 'future (will)'],
      ['It takes an hour to ____ the baby to sleep.', 'put', 'Leva uma hora para fazer o bebê dormir.', 'present simple'],
      ['Who ____ the kids to bed last night?', 'put', 'Quem pôs as crianças para dormir ontem à noite?', 'past simple'],
    ], ['family']),
    wild('put away', 1, 'A2', 'ˌpʊt əˈweɪ', 'ˌpʊt əˈweɪ', 'guardar (no lugar)', 'to put something in the place where it is usually kept', 'colocar algo no lugar onde costuma ficar', [
      ['____ your toys before dinner.', 'Put away', 'Guarde os seus brinquedos antes do jantar.', 'imperative'],
      ['I washed the dishes and ____ the plates.', 'put away', 'Lavei a louça e guardei os pratos.', 'past simple'],
      ['Can you help me ____ the groceries?', 'put away', 'Você me ajuda a guardar as compras?', 'modal verb'],
    ], ['home']),
    wild('put off', 1, 'B1', 'ˌpʊt ˈɔːf', 'ˌpʊt ˈɒf', 'adiar', 'to decide to do something later than planned', 'decidir fazer algo mais tarde do que o planejado', [
      ['Don’t ____ your homework until Sunday night.', 'put off', 'Não deixa a lição de casa para domingo à noite.', 'imperative', ['leave']],
      ['They ____ the trip because of the storm.', 'put off', 'Eles adiaram a viagem por causa da tempestade.', 'past simple', ['postponed']],
      ['I keep ____ going to the dentist.', 'putting off', 'Vivo adiando a ida ao dentista.', 'present simple'],
    ], ['time']),
    wild('put out', 1, 'B1', 'ˌpʊt ˈaʊt', 'ˌpʊt ˈaʊt', 'apagar (fogo, cigarro)', 'to stop a fire or a cigarette from burning', 'fazer um fogo ou cigarro parar de queimar', [
      ['The firefighters ____ the fire in ten minutes.', 'put out', 'Os bombeiros apagaram o fogo em dez minutos.', 'past simple'],
      ['Please ____ your cigarette. You can’t smoke here.', 'put out', 'Por favor, apague o cigarro. Não pode fumar aqui.', 'imperative'],
      ['Use water to ____ the campfire before you leave.', 'put out', 'Use água para apagar a fogueira antes de ir embora.', 'imperative'],
    ], ['nature']),
    wild('put up with', 1, 'B1', 'ˌpʊt ˈʌp wɪð', 'ˌpʊt ˈʌp wɪð', 'aguentar, tolerar', 'to accept something unpleasant without complaining', 'aceitar algo desagradável sem reclamar', [
      ['I can’t ____ his bad mood anymore!', 'put up with', 'Não aguento mais o mau humor dele!', 'modal verb', ['stand']],
      ['How do you ____ your neighbor’s dog?', 'put up with', 'Como você aguenta o cachorro do seu vizinho?', 'present simple'],
      ['She ____ a lot of bad jokes from her boss.', 'puts up with', 'Ela aguenta muita piada ruim do chefe.', 'present simple'],
    ], ['feelings']),
    wild('put back', 1, 'A2', 'ˌpʊt ˈbæk', 'ˌpʊt ˈbæk', 'devolver (ao lugar)', 'to put something where it was before', 'colocar algo de volta onde estava', [
      ['Please ____ the book on the shelf when you finish.', 'put back', 'Por favor, devolva o livro à prateleira quando terminar.', 'imperative'],
      ['Who didn’t ____ the milk in the fridge?', 'put back', 'Quem não guardou o leite de volta na geladeira?', 'past simple'],
      ['I ____ the shirt because it was too expensive.', 'put back', 'Devolvi a camisa porque estava cara demais.', 'past simple'],
    ], ['home']),
    wild('put together', 1, 'B1', 'ˌpʊt təˈɡeðər', 'ˌpʊt təˈɡeðə', 'montar, juntar', 'to build something by joining its parts', 'construir algo juntando as peças', [
      ['It took us all day to ____ the new bed.', 'put together', 'Levamos o dia todo para montar a cama nova.', 'past simple', ['assemble']],
      ['Can you help me ____ this puzzle?', 'put together', 'Você me ajuda a montar este quebra-cabeça?', 'modal verb'],
      ['We ____ a small team for the project.', 'put together', 'Montamos uma equipe pequena para o projeto.', 'past simple'],
    ], ['home', 'work']),
    wild('put down', 1, 'A2', 'ˌpʊt ˈdaʊn', 'ˌpʊt ˈdaʊn', 'pôr no chão, largar', 'to put something you are holding on the floor or a table', 'colocar no chão ou na mesa algo que você está segurando', [
      ['____ that knife! It’s dangerous.', 'Put down', 'Larga essa faca! É perigoso.', 'imperative'],
      ['She ____ her bags and sat on the sofa.', 'put down', 'Ela largou as sacolas e se sentou no sofá.', 'past simple'],
      ['I couldn’t ____ the book. It was so good!', 'put down', 'Não consegui largar o livro. Era bom demais!', 'modal verb'],
    ]),
    wild('put up', 1, 'B1', 'ˌpʊt ˈʌp', 'ˌpʊt ˈʌp', 'montar, armar (barraca, enfeite)', 'to build a tent or to hang something on a wall', 'armar uma barraca ou pendurar algo na parede', [
      ['Let’s ____ the tent before it gets dark.', 'put up', 'Vamos armar a barraca antes de escurecer.', 'imperative'],
      ['We ____ the Christmas lights yesterday.', 'put up', 'Colocamos as luzes de Natal ontem.', 'past simple'],
      ['They ____ a sign in front of the store.', 'put up', 'Eles colocaram uma placa na frente da loja.', 'past simple'],
    ], ['home']),
    wild('put in', 1, 'A2', 'ˌpʊt ˈɪn', 'ˌpʊt ˈɪn', 'colocar, inserir (moeda, cartão)', 'to put something inside a machine or a space', 'colocar algo dentro de uma máquina ou de um espaço', [
      ['____ a coin and press the green button.', 'Put in', 'Coloque uma moeda e aperte o botão verde.', 'imperative', ['Insert']],
      ['I ____ my card, but the machine didn’t work.', 'put in', 'Coloquei o meu cartão, mas a máquina não funcionou.', 'past simple', ['inserted']],
      ['Don’t forget to ____ the code at the door.', 'put in', 'Não esquece de digitar o código na porta.', 'imperative', ['enter', 'type']],
    ], ['actions']),
  ],
}
