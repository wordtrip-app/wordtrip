import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · llevar.

export const llevarChallenge: WildcardChallenge = {
  id: 'es:wild:llevar',
  verb: 'llevar',
  about: 'Estar há duas horas, demorar, tocar um negócio… e llevarse bien, llevar a cabo.',
  fromRoute: [
    fromRoute('es:llevar:v:1', [
      ['¿Me ____ a la estación? Llueve mucho.', 'llevas', 'Você me leva à estação? Está chovendo muito.'],
      ['El guía ____ un sombrero verde para que lo veamos.', 'lleva', 'O guia usa um chapéu verde para a gente vê-lo.'],
      ['Ayer ____ a mi abuela al médico.', 'llevé', 'Ontem levei minha avó ao médico.', 'pp'],
    ]),
    fromRoute('es:llevar-la-delantera:expr:1', [
      ['A mitad de la carrera, el ciclista colombiano ____.', 'lleva la delantera', 'Na metade da corrida, o ciclista colombiano está na frente.'],
      ['Las encuestas dicen que la alcaldesa ____.', 'lleva la delantera', 'As pesquisas dizem que a prefeita está na frente.'],
      ['Los rojos ____ hasta el último minuto.', 'llevaban la delantera', 'Os vermelhos estavam na frente até o último minuto.', 'im'],
    ]),
    fromRoute('es:llevar-la-voz-cantante:expr:1', [
      ['En las reuniones, mi socia ____.', 'lleva la voz cantante', 'Nas reuniões, minha sócia é quem comanda.'],
      ['De niños, mi hermana mayor ____.', 'llevaba la voz cantante', 'Quando éramos crianças, minha irmã mais velha era quem mandava.', 'im'],
      ['Hoy ____ los jóvenes del equipo.', 'llevan la voz cantante', 'Hoje quem comanda são os jovens da equipe.'],
    ]),
  ],
  senses: [
    wild('llevar', 'A2', 'estar há (tanto tempo)', 'to have been (for a time)', 'estar un tiempo en un lugar o haciendo una cosa, hasta ahora', 'estar há um tempo num lugar ou fazendo uma coisa, até agora', [
      ['____ dos horas esperando el autobús.', 'Llevo', 'Estou há duas horas esperando o ônibus.'],
      ['Mis padres ____ treinta años casados.', 'llevan', 'Meus pais estão casados há trinta anos.'],
      ['¿Cuánto tiempo ____ en México?', 'llevas', 'Há quanto tempo você está no México?'],
    ], { n: 2, topics: ['time'], note: 'Muito usado e sem igual em português: llevo un año aquí = estou aqui há um ano.' }),
    wild('llevar', 'A2', 'ter, levar (ingrediente)', 'to have (in it)', 'tener un ingrediente dentro, una comida', 'ter um ingrediente dentro, uma comida', [
      ['La paella ____ arroz y azafrán.', 'lleva', 'A paella leva arroz e açafrão.'],
      ['Estos tamales no ____ carne.', 'llevan', 'Estes tamales não levam carne.'],
      ['La sopa de mi abuela ____ un secreto: limón.', 'llevaba', 'A sopa da minha avó levava um segredo: limão.', 'im'],
    ], { n: 3, topics: ['food'] }),
    wild('llevar', 'B1', 'levar, demorar', 'to take (time)', 'necesitar un tiempo para terminarse', 'precisar de um tempo para terminar', [
      ['Este guiso ____ tres horas.', 'lleva', 'Este ensopado leva três horas.'],
      ['Pintar la casa nos ____ una semana.', 'llevó', 'Pintar a casa nos levou uma semana.', 'pp'],
      ['Aprender un idioma ____ años.', 'lleva', 'Aprender uma língua leva anos.'],
    ], { n: 4, topics: ['time'], note: 'Também tardar: tardo una hora en llegar.' }),
    wild('llevar', 'B1', 'administrar, tocar, cuidar de', 'to run, to manage', 'dirigir un negocio o encargarse de un asunto', 'dirigir um negócio ou cuidar de um assunto', [
      ['Mi tía ____ una panadería en el centro.', 'lleva', 'Minha tia toca uma padaria no centro.'],
      ['Una abogada ____ mis asuntos.', 'lleva', 'Uma advogada cuida dos meus assuntos.'],
      ['Antes yo ____ las cuentas del club.', 'llevaba', 'Antes eu cuidava das contas do clube.', 'im'],
    ], { n: 5, topics: ['work'] }),
    wild('llevarse', 'A2', 'levar (embora)', 'to take away, to take', 'coger algo y salir con ello', 'pegar algo e sair com aquilo', [
      ['Los ladrones se ____ las joyas.', 'llevaron', 'Os ladrões levaram as joias.', 'pp'],
      ['Me gusta esta blusa: me la ____.', 'llevo', 'Gosto desta blusa: vou levar.'],
      ['El camión de la basura se ____ el sofá viejo.', 'llevó', 'O caminhão do lixo levou o sofá velho.', 'pp'],
    ]),
    wild('llevarse bien', 'A2', 'dar-se bem, se entender', 'to get along', 'ser amigos, no tener problemas entre ustedes', 'ser amigos, não ter problemas um com o outro', [
      ['Me ____ con mis vecinos.', 'llevo bien', 'Eu me dou bem com meus vizinhos.'],
      ['Mi gato y mi perro se ____.', 'llevan bien', 'Meu gato e meu cachorro se dão bem.'],
      ['De niños, mi hermano y yo no nos ____.', 'llevábamos bien', 'Quando crianças, meu irmão e eu não nos dávamos bem.', 'im'],
    ], { topics: ['family'], note: 'O contrário é llevarse mal.' }),
    wild('llevar puesto', 'A2', 'estar usando, estar vestindo', 'to be wearing', 'tener una ropa sobre el cuerpo', 'ter uma roupa no corpo', [
      ['Hacía calor, pero ____ el abrigo.', 'llevaba puesto', 'Fazia calor, mas ele estava usando o casaco.', 'im'],
      ['Hoy ____ el reloj de mi padre.', 'llevo puesto', 'Hoje estou usando o relógio do meu pai.'],
      ['¿Por qué ____ el casco dentro de casa?', 'llevas puesto', 'Por que você está usando o capacete dentro de casa?'],
    ], { topics: ['clothes'], note: 'Combina com a roupa: llevo puesta la camisa, llevo puestos los guantes.' }),
    wild('llevarse un susto', 'B1', 'levar um susto', 'to get a scare', 'sentir miedo de repente', 'sentir medo de repente', [
      ['Oí un grito en la cocina y me ____.', 'llevé un susto', 'Ouvi um grito na cozinha e levei um susto.', 'pp'],
      ['Mi abuela se ____ con el trueno.', 'llevó un susto', 'Minha avó levou um susto com o trovão.', 'pp'],
      ['Cada vez que ladra el perro, me ____.', 'llevo un susto', 'Cada vez que o cachorro late, levo um susto.'],
    ], { topics: ['feelings'] }),
    wild('llevarse una sorpresa', 'B1', 'ter uma surpresa', 'to get a surprise', 'encontrar algo que no esperabas', 'encontrar algo que você não esperava', [
      ['Abrí la caja y me ____: era un cachorro.', 'llevé una sorpresa', 'Abri a caixa e tive uma surpresa: era um filhote.', 'pp'],
      ['Mi mujer se ____ al ver la casa pintada.', 'llevó una sorpresa', 'Minha mulher teve uma surpresa ao ver a casa pintada.', 'pp'],
      ['Cuando pruebes este plato, te ____.', 'llevarás una sorpresa', 'Quando provar este prato, você vai ter uma surpresa.', 'f'],
    ], { topics: ['feelings'] }),
    wild('llevar la contraria', 'B1', 'contrariar, ser do contra', 'to contradict', 'decir siempre lo opuesto a otra persona', 'dizer sempre o oposto de outra pessoa', [
      ['A mi hijo le encanta ____ a todo el mundo.', 'llevar la contraria', 'Meu filho adora contrariar todo mundo.', 'inf'],
      ['Si digo blanco, ella dice negro: siempre me ____.', 'lleva la contraria', 'Se digo branco, ela diz preto: sempre me contraria.'],
      ['Nadie le ____ al dueño porque gritaba.', 'llevaba la contraria', 'Ninguém contrariava o dono porque ele gritava.', 'im'],
    ]),
    wild('llevar a cabo', 'B2', 'realizar, levar a cabo', 'to carry out', 'hacer algo planeado, de principio a fin', 'fazer algo planejado, do início ao fim', [
      ['El ayuntamiento ____ las obras en verano.', 'llevó a cabo', 'A prefeitura realizou as obras no verão.', 'pp'],
      ['Es difícil ____ un plan tan caro.', 'llevar a cabo', 'É difícil levar a cabo um plano tão caro.', 'inf'],
      ['Los científicos ____ un experimento en la isla.', 'llevan a cabo', 'Os cientistas realizam um experimento na ilha.'],
    ]),
    wild('llevar en la sangre', 'B2', 'ter no sangue', 'to have in your blood', 'tener un talento o una pasión de familia', 'ter um talento ou uma paixão de família', [
      ['Es hija de músicos: ____ el ritmo.', 'lleva en la sangre', 'É filha de músicos: tem o ritmo no sangue.'],
      ['En mi pueblo todos ____ el mar.', 'llevan en la sangre', 'Na minha cidade todos têm o mar no sangue.'],
      ['Nosotros ____ el amor por el fútbol.', 'llevamos en la sangre', 'Nós temos no sangue o amor pelo futebol.'],
    ], { note: 'A mesma imagem nas três línguas.' }),
    wild('llevarse la palma', 'B2', 'ganhar de todos, ser o campeão', 'to take the cake', 'ser el más exagerado de todos', 'ser o mais exagerado de todos', [
      ['Todos cocinan mal, pero tú te ____.', 'llevas la palma', 'Todos cozinham mal, mas você é o campeão.'],
      ['Hubo disfraces horribles, pero el mío se ____.', 'llevó la palma', 'Houve fantasias horríveis, mas a minha ganhou de todas.', 'pp'],
      ['En mentir, ese vendedor se ____.', 'lleva la palma', 'Em mentir, esse vendedor é o campeão.'],
    ], { note: 'A palma era o prêmio dos vencedores na Roma antiga. Quase sempre irônico.' }),
    wild('llevar las de perder', 'B2', 'ter tudo para perder', 'to be fighting a losing battle', 'estar en desventaja en una pelea o un juego', 'estar em desvantagem numa briga ou num jogo', [
      ['Discutir con mi madre es inútil: siempre ____.', 'llevo las de perder', 'Discutir com minha mãe é inútil: sempre tenho tudo para perder.'],
      ['Sin testigos, el acusado ____.', 'lleva las de perder', 'Sem testemunhas, o acusado tem tudo para perder.'],
      ['Jugábamos sin portero: ____.', 'llevábamos las de perder', 'Jogávamos sem goleiro: tínhamos tudo para perder.', 'im'],
    ]),
  ],
}
