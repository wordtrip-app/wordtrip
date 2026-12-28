import { block, why, type Explanations } from './helpers.ts'

// The wildcard verb quedar.
export const wild_quedar: Explanations = {
  'es:quedar:v:2': why('Funciona como **gustar**: **te queda bien**, **te quedan bien**. O verbo combina com a roupa, não com a pessoa.'),
  'es:quedar:v:3': why('É da Espanha: **quedamos a las ocho**. No México, **quedar de verse**; na Argentina, **arreglar para verse**.'),
  'es:quedarse:v:1': why('É o resultado, que dura.',
    block('Quedarse ou ponerse?', 'Dura ou passa logo?', [['**Se quedó** sordo.', 'Ficou surdo.'], ['**Se puso** triste.', 'Ficou triste.']])),
  'es:quedarse-dormido:expr:1': why('Muda com a pessoa: **me quedé dormida**, para mulher. Também é perder a hora, de manhã.'),
  'es:quedarse-con:expr:1': why('É escolher e levar: **me quedo con la azul**. ⚠️ **Quedarse con alguien**, na Espanha, é zombar dele.'),
  'es:quedarse-sin:expr:1': why('É acabar o que se tinha: **me quedé sin batería**. O contrário é **quedar**: **queda leche**, "tem leite ainda".'),
  'es:quedar-claro:expr:1': why('Vai com **que**: **quedó claro que no viene**. **¿Queda claro?** é "ficou claro?", às vezes bravo.'),
  'es:quedar-en:expr:1': why('Vai com verbo ou com **que**: **quedamos en vernos**. No México, **quedar de**: **quedó de llamarme**.'),
  'es:quedar-mal:expr:1': why('É passar má impressão: **quedé mal con mi suegra**. De roupa ou cor é outra coisa: **ese color te queda mal**.'),
  'es:quedarse-atras:expr:1': why('**Atrás** leva acento. É andar devagar ou aprender menos que os outros. **No te quedes atrás** é o conselho.'),
  'es:quedarse-en-blanco:expr:1': why('**Blanco** é branco. É esquecer tudo na hora: **me quedé en blanco en el examen**. **Dar un blanco** não existe. Em inglês a imagem é a mesma.'),
  'es:quedarse-de-piedra:expr:1': why('Ao pé da letra, "ficar de pedra". É de surpresa: **me quedé de piedra**. **Piedra** é a pedra.'),
  'es:quedar-en-nada:expr:1': why('É plano ou promessa que não acontece: **todo quedó en nada**. ⚠️ Não use **dar en nada**.'),
  'es:quedar-fuera:expr:1': why('É não entrar na lista ou no time. Vai com **de**: **quedó fuera del equipo**. Lá fora é **afuera**, na América.'),
  'es:quedarse-de-brazos-cruzados:expr:1': why('**Brazos** são os braços, com **z**, e **cruzados**, cruzados. É ver o problema e não fazer nada.'),
}
