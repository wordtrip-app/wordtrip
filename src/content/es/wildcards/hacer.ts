import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · hacer.

export const hacerChallenge: WildcardChallenge = {
  id: 'es:wild:hacer',
  verb: 'hacer',
  about: 'O tempo lá fora, o tempo que passou… e hacer falta, hacer caso, hacerse tarde.',
  fromRoute: [
    fromRoute('es:hacer:v:1', [
      ['Mi suegra ____ el mejor flan del barrio.', 'hace', 'Minha sogra faz o melhor pudim do bairro.'],
      ['El domingo no ____ nada: descansé todo el día.', 'hice', 'No domingo não fiz nada: descansei o dia todo.', 'pp'],
      ['¿Me ayudas a ____ la tarea de química?', 'hacer', 'Você me ajuda a fazer a tarefa de química?', 'inf'],
    ]),
    fromRoute('es:hacer-cola:expr:1', [
      ['Los fans ____ desde las cinco de la mañana.', 'hacen cola', 'Os fãs fazem fila desde as cinco da manhã.'],
      ['Ayer ____ una hora para entrar al museo.', 'hicimos cola', 'Ontem fizemos fila por uma hora para entrar no museu.', 'pp'],
      ['Con la entrada comprada no hay que ____.', 'hacer cola', 'Com o ingresso comprado não é preciso fazer fila.', 'inf'],
    ]),
    fromRoute('es:hacer-las-paces:expr:1', [
      ['Discuten cada mañana y ____ antes de comer.', 'hacen las paces', 'Discutem toda manhã e fazem as pazes antes do almoço.'],
      ['Mis tíos ____ después de diez años sin hablarse.', 'hicieron las paces', 'Meus tios fizeram as pazes depois de dez anos sem se falar.', 'pp'],
      ['Llámala y pídele perdón: es hora de ____.', 'hacer las paces', 'Liga para ela e pede desculpa: é hora de fazer as pazes.', 'inf'],
    ]),
  ],
  senses: [
    wild('hacer', 'A2', 'fazer, estar (frio, calor, sol)', 'to be (weather)', 'se usa para hablar del tiempo: frío, calor, viento', 'usa-se para falar do tempo: frio, calor, vento', [
      ['En agosto ____ muchísimo calor en Sevilla.', 'hace', 'Em agosto faz muito calor em Sevilha.'],
      ['Ayer ____ viento todo el día.', 'hizo', 'Ontem ventou o dia todo.', 'pp'],
      ['Mañana va a ____ sol, por fin.', 'hacer', 'Amanhã vai fazer sol, enfim.', 'inf'],
    ], { n: 2, topics: ['nature'], note: 'Nunca com ser nem estar: hace frío, hace sol. Já a chuva e a neve têm verbo próprio: llueve, nieva.' }),
    wild('hacer', 'A2', 'há, faz (tempo)', 'ago, for', 'dice cuánto tiempo pasó desde una cosa', 'diz quanto tempo passou desde uma coisa', [
      ['Llegué a esta ciudad ____ tres semanas.', 'hace', 'Cheguei a esta cidade há três semanas.'],
      ['____ mucho que no veo a mi primo.', 'Hace', 'Faz tempo que não vejo meu primo.'],
      ['Cuando la conocí, ____ un año que vivía sola.', 'hacía', 'Quando a conheci, fazia um ano que ela morava sozinha.', 'im'],
    ], { n: 3, topics: ['time'], note: 'Sempre no singular: hace tres años, nunca "hacen".' }),
    wild('hacer falta', 'A2', 'ser preciso, fazer falta', 'to be needed', 'ser necesario', 'ser necessário', [
      ['Para abrir la puerta ____ una clave.', 'hace falta', 'Para abrir a porta é preciso uma senha.'],
      ['No ____ que traigas nada a la cena.', 'hace falta', 'Não precisa trazer nada para o jantar.'],
      ['Somos ocho: ____ dos sillas más.', 'hacen falta', 'Somos oito: faltam mais duas cadeiras.'],
    ], { note: 'O verbo combina com o que falta: hace falta una silla, hacen falta dos sillas.' }),
    wild('hacer caso', 'A2', 'dar ouvidos, obedecer', 'to listen, to pay attention', 'escuchar un consejo o una orden y seguirlos', 'escutar um conselho ou uma ordem e seguir', [
      ['Lo llamo mil veces, pero mi perro nunca me ____.', 'hace caso', 'Eu chamo mil vezes, mas meu cachorro nunca me obedece.'],
      ['Le ____ al médico y dejé el azúcar.', 'hice caso', 'Dei ouvidos ao médico e larguei o açúcar.', 'pp'],
      ['Si me ____, llegaremos a tiempo.', 'haces caso', 'Se você me ouvir, chegaremos a tempo.'],
    ]),
    wild('hacer una pregunta', 'A2', 'fazer uma pergunta', 'to ask a question', 'querer saber algo y decírselo a otra persona', 'querer saber algo e dizer isso a outra pessoa', [
      ['Profe, ¿le puedo ____?', 'hacer una pregunta', 'Professor, posso fazer uma pergunta?', 'inf'],
      ['El niño me ____ y no supe contestar.', 'hizo una pregunta', 'O menino me fez uma pergunta e eu não soube responder.', 'pp'],
      ['Cada vez que levanta la mano, ____ difícil.', 'hace una pregunta', 'Cada vez que levanta a mão, faz uma pergunta difícil.'],
    ], { note: 'Pedir é outra coisa: pido un café, mas hago una pregunta.' }),
    wild('hacer la maleta', 'A2', 'fazer a mala', 'to pack', 'preparar la ropa y otras cosas antes de un viaje', 'preparar a roupa e outras coisas antes de uma viagem', [
      ['Salimos mañana y todavía tengo que ____.', 'hacer la maleta', 'Saímos amanhã e ainda tenho que fazer a mala.', 'inf'],
      ['Ella ____ en diez minutos y olvidó el pasaporte.', 'hizo la maleta', 'Ela fez a mala em dez minutos e esqueceu o passaporte.', 'pp'],
      ['Yo siempre ____ la noche antes del vuelo.', 'hago la maleta', 'Eu sempre faço a mala na noite antes do voo.'],
    ], { topics: ['transport'], note: 'No México, também empacar; na Argentina, hacer la valija.' }),
    wild('hacer ejercicio', 'A2', 'fazer exercício, malhar', 'to exercise, to work out', 'mover el cuerpo para estar sano', 'mexer o corpo para ter saúde', [
      ['El doctor dice que debo ____ tres veces por semana.', 'hacer ejercicio', 'O médico diz que devo fazer exercício três vezes por semana.', 'inf'],
      ['Mi abuela ____ en el parque con sus amigas.', 'hace ejercicio', 'Minha avó faz exercício no parque com as amigas.'],
      ['Cuando vivía cerca del gimnasio, ____ todos los días.', 'hacía ejercicio', 'Quando eu morava perto da academia, fazia exercício todo dia.', 'im'],
    ], { topics: ['health'] }),
    wild('hacer daño', 'A2', 'machucar, fazer mal', 'to hurt', 'causar dolor o un problema de salud', 'causar dor ou um problema de saúde', [
      ['Estos zapatos nuevos me ____.', 'hacen daño', 'Estes sapatos novos me machucam.'],
      ['Comer tanto chocolate te va a ____.', 'hacer daño', 'Comer tanto chocolate vai te fazer mal.', 'inf'],
      ['Perdona, ¿te ____ con la puerta?', 'hice daño', 'Desculpa, te machuquei com a porta?', 'pp'],
    ], { topics: ['health'] }),
    wild('hacer trampa', 'B1', 'trapacear, colar', 'to cheat', 'no seguir las reglas de un juego o de un examen', 'não seguir as regras de um jogo ou de uma prova', [
      ['Mi hermano siempre ____ en las cartas.', 'hace trampa', 'Meu irmão sempre trapaceia nas cartas.'],
      ['La sacaron del examen por ____.', 'hacer trampa', 'Tiraram ela da prova por colar.', 'inf'],
      ['Ganaron el partido, pero ____.', 'hicieron trampa', 'Ganharam o jogo, mas trapacearam.', 'pp'],
    ]),
    wild('hacer ilusión', 'B1', 'animar, deixar feliz', 'to be exciting', 'dar alegría algo que esperas o recibes', 'dar alegria algo que você espera ou recebe', [
      ['Me ____ ver a mis primos en Navidad.', 'hace ilusión', 'Estou animado para ver meus primos no Natal.'],
      ['Le ____ recibir tu carta.', 'hizo ilusión', 'Ele ficou feliz em receber a sua carta.', 'pp'],
      ['De pequeño me ____ viajar en tren.', 'hacía ilusión', 'Quando pequeno eu ficava animado em viajar de trem.', 'im'],
    ], { topics: ['feelings'], note: 'Comum na Espanha; na América, mais me emociona. Não tem nada a ver com ilusão.' }),
    wild('hacer como si', 'B1', 'fingir que', 'to pretend', 'actuar de una manera que no es verdad', 'agir de um jeito que não é verdade', [
      ['Me vio, pero ____ no me conociera.', 'hizo como si', 'Me viu, mas fingiu que não me conhecia.', 'pp'],
      ['Sabes la respuesta: no ____ no supieras nada.', 'hagas como si', 'Você sabe a resposta: não finja que não sabe nada.', 's'],
      ['Cuando suena el despertador, ____ no lo oyera.', 'hago como si', 'Quando o despertador toca, eu finjo que não ouço.'],
    ]),
    wild('hacerse', 'B1', 'tornar-se, virar', 'to become', 'cambiar poco a poco, por decisión propia o con el tiempo', 'mudar aos poucos, por decisão própria ou com o tempo', [
      ['Estudió diez años y se ____ médica.', 'hizo', 'Estudou dez anos e virou médica.', 'pp'],
      ['Con los años me ____ más paciente.', 'hice', 'Com os anos me tornei mais paciente.', 'pp'],
      ['En invierno se ____ de noche muy temprano.', 'hace', 'No inverno anoitece muito cedo.'],
    ]),
    wild('hacerse tarde', 'B1', 'ficar tarde', 'to get late', 'pasar la hora buena para algo', 'passar da hora boa para algo', [
      ['Vámonos, que se nos ____.', 'hace tarde', 'Vamos embora, que está ficando tarde.'],
      ['Hablamos tanto que se nos ____.', 'hizo tarde', 'Conversamos tanto que ficou tarde.', 'pp'],
      ['Cuando se ____, mi madre apaga la tele.', 'hace tarde', 'Quando fica tarde, minha mãe desliga a TV.'],
    ], { topics: ['time'] }),
    wild('hacerse cargo', 'B2', 'assumir, encarregar-se', 'to take charge', 'tomar la responsabilidad de algo', 'assumir a responsabilidade por algo', [
      ['Cuando murió el dueño, su hija se ____ del hotel.', 'hizo cargo', 'Quando o dono morreu, a filha assumiu o hotel.', 'pp'],
      ['Tranquila, yo me ____ de la cena.', 'hago cargo', 'Fica tranquila, eu cuido do jantar.'],
      ['Si algo se rompe, la empresa se ____ de los gastos.', 'hace cargo', 'Se algo quebrar, a empresa assume os gastos.'],
    ]),
    wild('hacer el ridículo', 'B2', 'passar vergonha, pagar mico', 'to make a fool of yourself', 'actuar de una manera que da risa a los demás', 'agir de um jeito que faz os outros rirem', [
      ['Canté fatal y ____ delante de todos.', 'hice el ridículo', 'Cantei muito mal e passei vergonha na frente de todo mundo.', 'pp'],
      ['No quiero bailar: voy a ____.', 'hacer el ridículo', 'Não quero dançar: vou pagar mico.', 'inf'],
      ['El político no sabía nada y ____ en la entrevista.', 'hizo el ridículo', 'O político não sabia nada e passou vergonha na entrevista.', 'pp'],
    ]),
    wild('hacerse el tonto', 'B2', 'se fazer de bobo, de desentendido', 'to play dumb', 'fingir que no entiendes', 'fingir que não entende', [
      ['Sabes muy bien de qué hablo: no te ____.', 'hagas el tonto', 'Você sabe muito bem do que eu falo: não se faça de bobo.', 's'],
      ['Cuando llega la cuenta, él se ____.', 'hace el tonto', 'Quando chega a conta, ele se faz de desentendido.'],
      ['Le pregunté por el pastel y se ____.', 'hizo el tonto', 'Perguntei do bolo e ele se fez de bobo.', 'pp'],
    ]),
  ],
}
