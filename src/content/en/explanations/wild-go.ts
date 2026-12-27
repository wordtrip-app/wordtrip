import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb go.
export const wild_go: Explanations = {
  'en:go:v:2': why('**I have to go** e **I gotta go** são a despedida mais comum.'),
  'en:go:v:3': why('Quase sempre para pior: **go bad**, **go blind**. Os outros vão com get.'),
  'en:go:v:4': why('Atividade vai com ing e sem to.',
    block('Go + ing', 'Sem to', [['**go swimming**', 'ir nadar'], ['**go shopping**', 'fazer compras']])),
  'en:go:v:5': why('**How did it go?** é "como foi?". **It went well** é "foi bem".'),
  'en:go:v:6': why('Quem leva é o caminho: **This road goes to** the beach.'),
  'en:go-out:v:1': why('**Go out with** também é namorar. A luz e o fogo também **go out**: apagam.'),
  'en:go-back:v:1': why('É voltar para longe de quem fala. Para cá, é **come back**.'),
  'en:go-on:v:1': why('**What\'s going on?** é "o que está acontecendo?". Continuar pede ing.'),
  'en:go-away:v:1': why('**Go away!** é "sai daqui!" e soa bravo.'),
  'en:go-ahead:v:1': why('É dar permissão. **The go-ahead** é o sinal verde.'),
  'en:go-with:v:1': why("Serve para roupa, comida e vinho. Também é escolher: **I'll go with** the fish."),
  'en:go-off:v:1': why('O alarme **goes off** quando toca. Para desligar, **turn it off**.',
    block('Falso oposto', 'Tocar ou desligar?', [['My alarm **went off** at six.', 'Meu alarme tocou às seis.'], ['I **turned off** the alarm.', 'Desliguei o alarme.']])),
  'en:go-over:v:1': why('Também **go through**, ver item por item.'),
}
