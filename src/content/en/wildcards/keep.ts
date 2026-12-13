import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · keep. The route already has keep (not give away) and expressions like keep
// away, keep the change and keep going; this challenge brings the rest.

const K = ['kiːp', 'kiːp'] as const

export const keepChallenge: WildcardChallenge = {
  id: 'en:wild:keep',
  verb: 'keep',
  about: 'Continuar fazendo, manter, guardar, cumprir promessa… e keep up, keep in touch, keep track of.',
  fromRoute: [
    fromRoute('en:keep:v:1', [
      ['I ____ every postcard from my trips.', 'keep', 'Guardo todos os cartões-postais das minhas viagens.', 'present simple'],
      ['“Here’s your money back.” “No, ____ it!”', 'keep', '“Aqui está o seu dinheiro de volta.” “Não, fica com ele!”', 'imperative'],
      ['Can I ____ this pen? I really like it.', 'keep', 'Posso ficar com esta caneta? Gostei muito dela.', 'modal verb'],
    ]),
    fromRoute('en:keep-away:expr:1', [
      ['____ from the edge of the cliff!', 'Keep away', 'Fique longe da beira do penhasco!', 'imperative'],
      ['Doctors say to ____ from sick people.', 'keep away', 'Os médicos dizem para ficar longe de pessoas doentes.', 'present simple', ['stay away']],
      ['____ from that dog. It bites!', 'Keep away', 'Fique longe daquele cachorro. Ele morde!', 'imperative'],
    ]),
  ],
  senses: [
    wild('keep', 2, 'A2', ...K, 'continuar (fazendo algo)', 'to continue doing something, with a word ending in -ing', 'continuar fazendo algo, com uma palavra terminada em -ing', [
      ['____ walking until you see the bank.', 'Keep', 'Continue andando até ver o banco.', 'imperative', ['Continue']],
      ['The baby ____ crying all night.', 'kept', 'O bebê ficou chorando a noite toda.', 'past simple'],
      ['I ____ forgetting her name!', 'keep', 'Eu vivo esquecendo o nome dela!', 'present simple'],
    ]),
    wild('keep', 3, 'A2', ...K, 'manter (fechado, limpo, quente…)', 'to make someone or something stay in a certain state', 'fazer alguém ou algo continuar num certo estado', [
      ['____ the door closed, please. The cat wants to go out.', 'Keep', 'Mantenha a porta fechada, por favor. O gato quer sair.', 'imperative'],
      ['This jacket ____ me warm in winter.', 'keeps', 'Esta jaqueta me mantém aquecido no inverno.', 'present simple'],
      ['Try to ____ your room clean.', 'keep', 'Tente manter o seu quarto limpo.', 'imperative'],
    ], ['descriptions']),
    wild('keep', 4, 'A2', ...K, 'guardar (num lugar)', 'to put or store something in a particular place', 'colocar ou armazenar algo num lugar certo', [
      ['Where do you ____ the cups?', 'keep', 'Onde você guarda as xícaras?', 'present simple'],
      ['I ____ my passport in a safe place.', 'keep', 'Guardo o meu passaporte num lugar seguro.', 'present simple'],
      ['We ____ the wine in the basement.', 'keep', 'Guardamos o vinho no porão.', 'present simple', ['store']],
    ], ['home']),
    wild('keep', 5, 'B1', ...K, 'cumprir (promessa); guardar (segredo)', 'to do what you promised, or not tell a secret', 'fazer o que prometeu, ou não contar um segredo', [
      ['Can you ____ a secret?', 'keep', 'Você sabe guardar segredo?', 'modal verb'],
      ['He always ____ his promises.', 'keeps', 'Ele sempre cumpre as promessas.', 'present simple'],
      ['I ____ my word and came back.', 'kept', 'Cumpri a minha palavra e voltei.', 'past simple'],
    ], ['communication']),
    wild('keep', 6, 'B1', ...K, 'fazer (alguém) esperar, segurar', 'to make someone stay somewhere or arrive late', 'fazer alguém ficar em algum lugar ou chegar atrasado', [
      ['Sorry to ____ you waiting.', 'keep', 'Desculpa te fazer esperar.', 'present simple'],
      ['What ____ you? You’re an hour late!', 'kept', 'O que te segurou? Você está uma hora atrasado!', 'past simple'],
      ['The doctors ____ him in the hospital for two days.', 'kept', 'Os médicos o mantiveram no hospital por dois dias.', 'past simple'],
    ], ['time']),
    wild('keep up', 1, 'B1', 'ˌkiːp ˈʌp', 'ˌkiːp ˈʌp', 'acompanhar (o ritmo); manter', 'to move or learn as fast as others; or to continue something good', 'andar ou aprender tão rápido quanto os outros; ou continuar algo bom', [
      ['Walk slower! I can’t ____.', 'keep up', 'Anda mais devagar! Não consigo acompanhar.', 'modal verb'],
      ['Great job! ____ the good work.', 'Keep up', 'Ótimo trabalho! Continue assim.', 'imperative'],
      ['It’s hard to ____ with all the news.', 'keep up', 'É difícil acompanhar todas as notícias.', 'present simple'],
    ]),
    wild('keep on', 1, 'B1', 'ˌkiːp ˈɑːn', 'ˌkiːp ˈɒn', 'continuar, insistir', 'to continue doing something, often again and again', 'continuar fazendo algo, muitas vezes sem parar', [
      ['If you ____ practicing, you’ll speak English well.', 'keep on', 'Se você continuar praticando, vai falar inglês bem.', 'present simple'],
      ['He ____ calling me, but I didn’t answer.', 'kept on', 'Ele continuou me ligando, mas não atendi.', 'past simple'],
      ['The rain ____ falling all weekend.', 'kept on', 'A chuva continuou caindo o fim de semana todo.', 'past simple'],
    ]),
    wild('keep out', 1, 'A2', 'ˌkiːp ˈaʊt', 'ˌkiːp ˈaʊt', 'não entrar; manter do lado de fora', 'to not enter a place, or to stop someone or something from entering', 'não entrar num lugar, ou impedir alguém ou algo de entrar', [
      ['Private property. ____!', 'Keep out', 'Propriedade privada. Não entre!', 'imperative'],
      ['Close the window to ____ the mosquitoes.', 'keep out', 'Feche a janela para os mosquitos não entrarem.', 'imperative'],
      ['The fence ____ the animals.', 'keeps out', 'A cerca impede os animais de entrarem.', 'present simple'],
    ], ['places']),
    wild('keep off', 1, 'A2', 'ˌkiːp ˈɔːf', 'ˌkiːp ˈɒf', 'não pisar, não encostar', 'to not walk on or touch something', 'não pisar ou não tocar em algo', [
      ['____ the grass, please.', 'Keep off', 'Não pise na grama, por favor.', 'imperative'],
      ['Tell the kids to ____ the wet floor.', 'keep off', 'Fala para as crianças não pisarem no chão molhado.', 'imperative'],
      ['Visitors must ____ the rocks near the waterfall.', 'keep off', 'Os visitantes não podem subir nas pedras perto da cachoeira.', 'modal verb'],
    ], ['places']),
    wild('keep in touch', 1, 'A2', 'ˌkiːp ɪn ˈtʌtʃ', 'ˌkiːp ɪn ˈtʌtʃ', 'manter contato', 'to continue to talk or write to someone who is far away', 'continuar falando ou escrevendo para alguém que está longe', [
      ['It was great to meet you. Let’s ____!', 'keep in touch', 'Foi ótimo te conhecer. Vamos manter contato!', 'imperative', ['stay in touch']],
      ['We ____ by message after the trip.', 'kept in touch', 'Mantivemos contato por mensagem depois da viagem.', 'past simple', ['stayed in touch']],
      ['Do you still ____ with your school friends?', 'keep in touch', 'Você ainda mantém contato com os amigos da escola?', 'present simple', ['stay in touch']],
    ], ['people']),
    wild('keep an eye on', 1, 'B1', 'ˌkiːp ən ˈaɪ ɑːn', 'ˌkiːp ən ˈaɪ ɒn', 'ficar de olho em', 'to watch someone or something to make sure they are safe', 'vigiar alguém ou algo para garantir que está tudo bem', [
      ['Can you ____ my bag for a minute?', 'keep an eye on', 'Você pode ficar de olho na minha bolsa um minuto?', 'modal verb', ['watch']],
      ['Please ____ the kids while I cook.', 'keep an eye on', 'Por favor, fica de olho nas crianças enquanto eu cozinho.', 'imperative', ['watch']],
      ['The neighbors ____ our house when we travel.', 'keep an eye on', 'Os vizinhos ficam de olho na nossa casa quando viajamos.', 'present simple'],
    ]),
    wild('keep track of', 1, 'B1', 'ˌkiːp ˈtræk əv', 'ˌkiːp ˈtræk əv', 'controlar, acompanhar (contas, tempo)', 'to know what is happening with something, like money or time', 'saber o que está acontecendo com algo, como dinheiro ou tempo', [
      ['I use an app to ____ my expenses.', 'keep track of', 'Uso um aplicativo para controlar os meus gastos.', 'present simple'],
      ['This watch helps me ____ how much I walk.', 'keep track of', 'Este relógio me ajuda a controlar quanto eu ando.', 'present simple'],
      ['How do you ____ all your passwords?', 'keep track of', 'Como você controla todas as suas senhas?', 'present simple'],
    ], ['money']),
  ],
}
