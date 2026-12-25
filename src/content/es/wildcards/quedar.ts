import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · quedar.

export const quedarChallenge: WildcardChallenge = {
  id: 'es:wild:quedar',
  verb: 'quedar',
  about: 'Marcar um encontro, servir uma roupa… e quedarse con, quedarse sin, quedarse en blanco.',
  fromRoute: [
    fromRoute('es:quedar:v:1', [
      ['La farmacia ____ al lado del banco.', 'queda', 'A farmácia fica ao lado do banco.'],
      ['Después de la fiesta no ____ ni un trozo de pastel.', 'quedó', 'Depois da festa não sobrou nem um pedaço de bolo.', 'pp'],
      ['¿Cuántos kilómetros ____ hasta la frontera?', 'quedan', 'Quantos quilômetros faltam até a fronteira?'],
    ]),
    fromRoute('es:quedarse-frito:expr:1', [
      ['Mi padre se ____ con el periódico en la mano.', 'queda frito', 'Meu pai capota com o jornal na mão.'],
      ['Vimos cinco minutos de la película y me ____.', 'quedé frito', 'Vimos cinco minutos do filme e eu apaguei.', 'pp'],
      ['El niño corrió todo el día y se ____ en el sillón.', 'quedó frito', 'O menino correu o dia todo e apagou na poltrona.', 'pp'],
    ]),
    fromRoute('es:quedarse-a-dos-velas:expr:1', [
      ['Pagué el alquiler y me ____.', 'quedé a dos velas', 'Paguei o aluguel e fiquei sem um tostão.', 'pp'],
      ['A fin de mes siempre nos ____.', 'quedamos a dos velas', 'No fim do mês sempre ficamos sem um tostão.'],
      ['El que gasta en apuestas se ____.', 'queda a dos velas', 'Quem gasta em apostas fica sem um tostão.'],
    ]),
  ],
  senses: [
    wild('quedar', 'A2', 'servir, cair (roupa em alguém)', 'to fit, to suit', 'se usa para decir si una ropa va bien o mal a una persona', 'usa-se para dizer se uma roupa cai bem ou mal em alguém', [
      ['Esa camisa te ____ muy bien.', 'queda', 'Essa camisa cai muito bem em você.'],
      ['Estos pantalones me ____ grandes.', 'quedan', 'Estas calças ficam grandes em mim.'],
      ['El traje le ____ perfecto el día de la boda.', 'quedó', 'O terno caiu perfeito nele no dia do casamento.', 'pp'],
    ], { n: 2, topics: ['clothes'] }),
    wild('quedar', 'B1', 'combinar de se encontrar, marcar', 'to meet up', 'decidir con alguien la hora y el lugar para verse', 'decidir com alguém a hora e o lugar para se ver', [
      ['¿____ a las ocho delante del cine?', 'Quedamos', 'A gente se encontra às oito na frente do cinema?'],
      ['He ____ con Marta para tomar un café.', 'quedado', 'Combinei com a Marta de tomar um café.', 'pf'],
      ['Ayer ____ con mis primos en el centro.', 'quedé', 'Ontem me encontrei com meus primos no centro.', 'pp'],
    ], { n: 3, note: 'Uso da Espanha; no México, quedar de verse; na Argentina, arreglar para verse.' }),
    wild('quedarse', 'A2', 'ficar (surdo, calado, sozinho)', 'to go, to end up', 'pasar a un estado que dura', 'passar a um estado que dura', [
      ['Mi abuelo se ____ sordo a los ochenta.', 'quedó', 'Meu avô ficou surdo aos oitenta.', 'pp'],
      ['Cuando no sé la respuesta, me ____ callado.', 'quedo', 'Quando não sei a resposta, fico calado.'],
      ['Se fueron todos y nos ____ solos.', 'quedamos', 'Todos foram embora e nós ficamos sozinhos.', 'pp'],
    ], { note: 'Para humor que passa logo, ponerse: me puse nervioso.' }),
    wild('quedarse dormido', 'A2', 'pegar no sono; perder a hora', 'to fall asleep, to oversleep', 'empezar a dormir sin querer, o no despertarse a la hora', 'começar a dormir sem querer, ou não acordar na hora', [
      ['No sonó el despertador y me ____.', 'quedé dormido', 'O despertador não tocou e eu perdi a hora.', 'pp'],
      ['Mi padre se ____ delante de la tele.', 'queda dormido', 'Meu pai pega no sono na frente da TV.'],
      ['El niño se ____ en el coche.', 'quedó dormido', 'O menino pegou no sono no carro.', 'pp'],
    ], { note: 'Mulher diz me quedé dormida.' }),
    wild('quedarse con', 'A2', 'ficar com, levar', 'to keep, to take', 'tener algo y no devolverlo; en una tienda, elegirlo', 'ter algo e não devolver; numa loja, escolher', [
      ['Prefiero la camisa azul: me ____ esta.', 'quedo con', 'Prefiro a camisa azul: fico com esta.'],
      ['El camarero se ____ el cambio.', 'quedó con', 'O garçom ficou com o troco.', 'pp'],
      ['¿Por qué te ____ mi libro tanto tiempo?', 'quedaste con', 'Por que você ficou com meu livro tanto tempo?', 'pp'],
    ]),
    wild('quedarse sin', 'B1', 'ficar sem, acabar', 'to run out of', 'usar todo lo que había de algo', 'usar tudo o que havia de algo', [
      ['Nos ____ gasolina en medio del desierto.', 'quedamos sin', 'Ficamos sem gasolina no meio do deserto.', 'pp'],
      ['Mi móvil se ____ batería a mediodía.', 'queda sin', 'Meu celular fica sem bateria ao meio-dia.'],
      ['Regalé mis abrigos y me ____ ropa de invierno.', 'quedé sin', 'Dei meus casacos e fiquei sem roupa de inverno.', 'pp'],
    ]),
    wild('quedar claro', 'B1', 'ficar claro', 'to be clear', 'entenderse bien, sin dudas', 'ser bem entendido, sem dúvidas', [
      ['Explícalo otra vez: no me ____.', 'quedó claro', 'Explique outra vez: não ficou claro para mim.', 'pp'],
      ['¿____ que aquí no se fuma?', 'Queda claro', 'Está claro que aqui não se fuma?'],
      ['Con un dibujo todo ____.', 'queda claro', 'Com um desenho tudo fica claro.'],
    ]),
    wild('quedar en', 'B1', 'combinar de', 'to agree to', 'decidir algo con otra persona', 'decidir algo com outra pessoa', [
      ['Mi hermano ____ llamarme, pero no lo hizo.', 'quedó en', 'Meu irmão combinou de me ligar, mas não ligou.', 'pp'],
      ['Ellos ____ pagar la mitad cada uno.', 'quedaron en', 'Eles combinaron de pagar metade cada um.', 'pp'],
      ['Siempre ____ vernos y nunca lo hacemos.', 'quedamos en', 'Sempre combinamos de nos ver e nunca nos vemos.'],
    ], { note: 'No México, quedar de: quedó de llamarme.' }),
    wild('quedar mal', 'B1', 'fazer feio, passar má impressão', 'to make a bad impression', 'dar una mala imagen a los demás', 'passar uma imagem ruim aos outros', [
      ['Olvidé el regalo y ____ con mi suegra.', 'quedé mal', 'Esqueci o presente e fiz feio com minha sogra.', 'pp'],
      ['No quiero ____ con los vecinos: llevemos un postre.', 'quedar mal', 'Não quero fazer feio com os vizinhos: vamos levar uma sobremesa.', 'inf'],
      ['Si no saludas a nadie, ____.', 'quedas mal', 'Se você não cumprimenta ninguém, passa má impressão.'],
    ], { note: 'De uma roupa ou uma cor, é "ficar mal": ese color te queda mal.' }),
    wild('quedarse atrás', 'B1', 'ficar para trás', 'to fall behind, to be left behind', 'ir más lento que los demás', 'ir mais devagar que os outros', [
      ['Caminaba despacio y se ____.', 'quedó atrás', 'Caminhava devagar e ficou para trás.', 'pp'],
      ['Quien no estudia inglés se ____.', 'queda atrás', 'Quem não estuda inglês fica para trás.'],
      ['Perdimos cuatro partidos y nos ____ en la tabla.', 'quedamos atrás', 'Perdemos quatro jogos e ficamos para trás na tabela.', 'pp'],
    ]),
    wild('quedarse en blanco', 'B1', 'dar um branco', 'to go blank', 'olvidar de repente lo que ibas a decir', 'esquecer de repente o que ia dizer', [
      ['Subí al escenario y me ____.', 'quedé en blanco', 'Subi no palco e me deu um branco.', 'pp'],
      ['Estudió mucho, pero se ____ en el examen.', 'quedó en blanco', 'Estudou muito, mas deu branco na prova.', 'pp'],
      ['Siempre me ____ cuando me preguntan la fecha.', 'quedo en blanco', 'Sempre me dá um branco quando me perguntam a data.'],
    ], { note: 'A mesma imagem nas três línguas.' }),
    wild('quedarse de piedra', 'B2', 'ficar de queixo caído, pasmo', 'to be stunned', 'recibir una sorpresa enorme', 'levar uma surpresa enorme', [
      ['Cuando vi el precio, me ____.', 'quedé de piedra', 'Quando vi o preço, fiquei de queixo caído.', 'pp'],
      ['Se ____ al abrir la puerta: estaban todos sus amigos.', 'quedó de piedra', 'Ficou pasma ao abrir a porta: estavam todos os amigos dela.', 'pp'],
      ['Leímos la noticia y nos ____.', 'quedamos de piedra', 'Lemos a notícia e ficamos pasmos.', 'pp'],
    ], { note: 'Ao pé da letra, "ficar de pedra".' }),
    wild('quedar en nada', 'B2', 'dar em nada', 'to come to nothing', 'terminar sin ningún resultado', 'terminar sem nenhum resultado', [
      ['Aquel proyecto tan caro ____.', 'quedó en nada', 'Aquele projeto tão caro deu em nada.', 'pp'],
      ['Sus promesas siempre ____.', 'quedan en nada', 'As promessas dele sempre dão em nada.'],
      ['Tanto trabajo no puede ____.', 'quedar en nada', 'Tanto trabalho não pode dar em nada.', 'inf'],
    ]),
    wild('quedar fuera', 'B2', 'ficar de fora', 'to be left out', 'no entrar en un grupo, una lista o una competición', 'não entrar num grupo, numa lista ou numa competição', [
      ['Su nombre ____ de la lista por un error.', 'quedó fuera', 'O nome dela ficou de fora da lista por um erro.', 'pp'],
      ['Si perdemos hoy, ____ del torneo.', 'quedamos fuera', 'Se perdermos hoje, ficamos de fora do torneio.'],
      ['Nadie quiere ____ de la foto.', 'quedar fuera', 'Ninguém quer ficar de fora da foto.', 'inf'],
    ]),
    wild('quedarse de brazos cruzados', 'B2', 'ficar de braços cruzados', 'to sit back and do nothing', 'no actuar ante un problema', 'não agir diante de um problema', [
      ['No nos ____: hay que ayudar.', 'quedemos de brazos cruzados', 'Não fiquemos de braços cruzados: é preciso ajudar.', 's'],
      ['Se ____ mientras su casa se llenaba de agua.', 'quedó de brazos cruzados', 'Ficou de braços cruzados enquanto a casa dele se enchia de água.', 'pp'],
      ['Yo no me ____ si veo una injusticia.', 'quedo de brazos cruzados', 'Eu não fico de braços cruzados se vejo uma injustiça.'],
    ]),
  ],
}
