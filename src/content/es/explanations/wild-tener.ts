import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb tener.
export const wild_tener: Explanations = {
  'es:tener:v:2': why('Depois vem substantivo: **mucha hambre**, nunca "muy hambre".',
    block('Fome, frio e sono', 'Em espanhol, a gente tem.', [['**Tengo** mucho frío.', 'Estou com muito frio.'], ['**Tenemos** sed.', 'Estamos com sede.']])),
  'es:tener-que:expr:1': why('Sempre com **que**: "tengo de ir" não se usa. Sem pessoa, **hay que**: **hay que pagar**, "é preciso pagar".'),
  'es:tener-ganas-de:expr:1': why('Vai com **de**: **tengo ganas de bailar**. Sozinho: **no tengo ganas**, "não estou a fim". Sempre no plural.'),
  'es:tener-razon:expr:1': why('Vai sem artigo. **Tienes toda la razón** é "você está coberto de razão". O contrário é **no tener razón**.'),
  'es:tener-prisa:expr:1': why('É **tener**, e não **estar con**. Na América também se diz **estar apurado**. Pressa é **prisa**.'),
  'es:tener-cuidado:expr:1': why('É **tener**, não **tomar**. **¡Ten cuidado!** é "tome cuidado!". Vai com **con**: **cuidado con el perro**.'),
  'es:tener-suerte:expr:1': why('**Tuve mucha suerte** é "tive muita sorte". **¡Buena suerte!** é "boa sorte!". Azar é **mala suerte**.'),
  'es:tener-la-culpa:expr:1': why('Vai com artigo: **la culpa**. **Yo no tengo la culpa** é "a culpa não é minha". Vai com **de**.'),
  'es:tener-sentido:expr:1': why('É **tener**, e não **hacer**, que só se ouve no Chile.',
    block('Fazer sentido', 'O verbo muda.', [['No **tiene sentido**.', 'Não faz sentido.'], ['Todo **tiene sentido** ahora.', 'Agora tudo faz sentido.']])),
  'es:tener-exito:expr:1': why('É fazer sucesso.',
    block('Falso amigo', 'Suceso é um acontecimento.', [['un gran **éxito**', 'um grande sucesso'], ['un **suceso** extraño', 'um acontecimento estranho']])),
  'es:tener-en-cuenta:expr:1': why('**Ten en cuenta que** é "leve em conta que". ⚠️ **Darse cuenta de** é outra coisa: perceber.'),
  'es:tener-en-mente:expr:1': why('É igual ao português. **Tengo en mente un viaje** é "estou pensando numa viagem". Em inglês também.'),
  'es:tener-lugar:expr:1': why('É formal, de notícia e convite. **Lugar** aqui não é um local. No dia a dia, **ser**: **la boda es el sábado**.'),
  'es:tener-un-as-bajo-la-manga:expr:1': why('**As** é o ás do baralho, e **manga**, a da camisa. A imagem é a mesma do português. O inglês também usa.'),
  'es:tener-los-dias-contados:expr:1': why('O artigo aparece: **tiene los días contados**. A imagem é a mesma do português. No inglês também.'),
}
