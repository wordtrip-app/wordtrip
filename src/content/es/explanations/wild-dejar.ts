import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb dejar.
export const wild_dejar: Explanations = {
  'es:dejar:v:2': why('É terminar com alguém ou largar algo: **dejó el trabajo**. Com **a** de pessoa: **dejó a su novio**.'),
  'es:dejar:v:3': why('É da Espanha: **¿me dejas un boli?** Na América, **prestar**. ⚠️ **Pedir prestado** é pegar emprestado.'),
  'es:dejar-de:expr:1': why('Vai com verbo no infinitivo.',
    block('Dejar com ou sem de', 'O **de** muda tudo.', [['**Deja de** gritar.', 'Pare de gritar.'], ['**Déjame** hablar.', 'Me deixe falar.']])),
  'es:dejar-un-mensaje:expr:1': why('**Mensaje** é masculino, com **j** raspado. Também **dejar un recado**, na América. **Buzón** é a caixa postal.'),
  'es:dejar-propina:expr:1': why('**Propina** é a gorjeta, sem nada de ilegal.',
    block('Falso amigo', 'A do corrupto é soborno.', [['una buena **propina**', 'uma boa gorjeta'], ['pagar un **soborno**', 'pagar propina']])),
  'es:dejar-caer:expr:1': why('É soltar ou dar a entender: **dejó caer que se casa**. Sem querer, **se me cayó**, "caiu da minha mão".'),
  'es:dejar-en-paz:expr:1': why('Muda com a pessoa: **déjame en paz**, "me deixa em paz". **Paz** termina em **z**. É um pedido irritado.'),
  'es:dejar-claro:expr:1': why('Vai com **que**: **quiero dejar claro que no**. O que se esclarece vem depois. **Claro** também é "é claro!".'),
  'es:dejar-para-manhana:expr:1': why('**Mañana** é amanhã. Vem do ditado **no dejes para mañana lo que puedes hacer hoy**. O hábito é **procrastinar**.'),
  'es:dejar-boquiabierto:expr:1': why('Combina com a pessoa: **la dejó boquiabierta**, **nos dejó boquiabiertos**. Junta **boca** e **abierta**.'),
  'es:dejar-en-ridiculo:expr:1': why('Vai com **en**. **Me dejó en ridículo delante de todos** é a frase comum. **Ridículo** leva acento.'),
  'es:dejar-a-un-lado:expr:1': why('**Lado** é o lado. Também **dejar de lado**. Vale para um assunto ou para uma pessoa: **me dejaron de lado**.'),
  'es:dejarse-llevar:expr:1': why('É seguir o momento ou os outros. Vai com **por**: **me dejé llevar por la rabia**. **Llevar** leva **ll**.'),
  'es:dejar-mucho-que-desear:expr:1': why('Aqui é **que**, e não "a": **deja mucho que desear**. É crítica educada, comum em avaliação de hotel.'),
  'es:dejar-con-la-palabra-en-la-boca:expr:1': why('Ao pé da letra, "com a palavra na boca". É ir embora ou desligar no meio da fala do outro.'),
}
