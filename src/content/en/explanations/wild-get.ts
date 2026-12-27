import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb get.
export const wild_get: Explanations = {
  'en:get:v:2': why('Vai com adjetivo: **get tired**, **get dark**. **Be** é estar; **get** é passar a estar.',
    block('Get ou be?', 'Ficar ou já estar?', [["I'm **getting** tired.", 'Estou ficando cansado.'], ["I'**m** tired.", 'Estou cansado.']])),
  'en:get:v:3': why('Vai com to: **get to** work. Com home, here e there, sem to.',
    block('To ou nada?', 'Com home, sem to', [['**get to** school', 'chegar à escola'], ['**get home**', 'chegar em casa']])),
  'en:get:v:4': why('É mais comum na fala do que **buy**. **Get** something **for** someone é comprar para alguém.'),
  'en:get:v:5': why('**I get it** é "entendi". **I don\'t get it** serve até para piada.'),
  'en:get:v:6': why('É ir e voltar com a coisa. **Take** é levar embora.'),
  'en:get:v:7': why('**Get a cold** é pegar resfriado; **catch a cold** também serve.'),
  'en:get-along:v:1': why('Vai com with. Reino Unido: também **get on with**.'),
  'en:get-back:v:1': why('Vai com from ou to. Com home, sem to: **get back home**.'),
  'en:get-over:v:1': why('Vem de passar por cima. **Get over it!** é "supera!".'),
  'en:get-in:v:1': why('Carro é **get in**; ônibus, trem e avião, **get on**.',
    block('In ou on?', 'Dá para andar em pé?', [['**get in** the car', 'entrar no carro'], ['**get on** the bus', 'entrar no ônibus']])),
  'en:get-out:v:1': why('Do carro, **get out of**; do ônibus, **get off**. **Get out!** também é "mentira!".'),
  'en:get-by:v:1': why('É ter só o bastante. Vai com on ou with.'),
  'en:get-together:v:1': why('O nome, com hífen, é o encontro: **a get-together**.'),
  'en:get-away:v:1': why('Vai com from. **Get away with** é escapar sem castigo.'),
}
