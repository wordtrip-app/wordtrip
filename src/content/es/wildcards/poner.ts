import type { WildcardChallenge } from '../../types.ts'
import { fromRoute, wild } from './helpers.ts'

// 🃏 Palavras-coringa · poner.

export const ponerChallenge: WildcardChallenge = {
  id: 'es:wild:poner',
  verb: 'poner',
  about: 'Ligar a TV, vestir a roupa, ficar nervoso… e ponerse a, poner a prueba, ponerse las pilas.',
  fromRoute: [
    fromRoute('es:poner:v:1', [
      ['¿Dónde ____ el azúcar? No lo encuentro.', 'pusiste', 'Onde você pôs o açúcar? Não encontro.', 'pp'],
      ['Mi abuela ____ canela en todos los postres.', 'pone', 'Minha avó põe canela em todas as sobremesas.'],
      ['Vamos a ____ el sofá junto a la ventana.', 'poner', 'Vamos pôr o sofá perto da janela.', 'inf'],
    ]),
    fromRoute('es:ponerse-como-un-tomate:expr:1', [
      ['Cuando le hablan en público, se ____.', 'pone como un tomate', 'Quando falam com ela em público, fica vermelha como um pimentão.'],
      ['Me preguntó por mi novio y me ____.', 'puse como un tomate', 'Ele perguntou do meu namorado e eu fiquei vermelha como um pimentão.', 'pp'],
      ['De joven me ____ por cualquier cosa.', 'ponía como un tomate', 'Quando jovem eu ficava vermelho por qualquer coisa.', 'im'],
    ]),
    fromRoute('es:poner-las-cartas-sobre-la-mesa:expr:1', [
      ['Basta de secretos: vamos a ____.', 'poner las cartas sobre la mesa', 'Chega de segredos: vamos abrir o jogo.', 'inf'],
      ['El director ____: no había dinero.', 'puso las cartas sobre la mesa', 'O diretor abriu o jogo: não havia dinheiro.', 'pp'],
      ['Si tú ____, yo también digo la verdad.', 'pones las cartas sobre la mesa', 'Se você abrir o jogo, eu também digo a verdade.'],
    ]),
  ],
  senses: [
    wild('poner', 'A2', 'ligar, colocar (música, TV)', 'to turn on, to play', 'hacer funcionar un aparato o una canción', 'fazer funcionar um aparelho ou uma música', [
      ['¿____ la tele? Empieza el partido.', 'Pongo', 'Ligo a TV? O jogo vai começar.', 'p', { accepted: ['Enciendo', 'Prendo'] }],
      ['En esta tienda siempre ____ música de los ochenta.', 'ponen', 'Nesta loja sempre colocam música dos anos oitenta.'],
      ['Hacía frío y ____ la calefacción.', 'pusimos', 'Fazia frio e ligamos o aquecimento.', 'pp', { accepted: ['encendimos', 'prendimos'] }],
    ], { n: 2, topics: ['home'] }),
    wild('poner', 'B1', 'estar escrito, dizer', 'to say (in writing)', 'estar escrito en un papel, un cartel o una pantalla', 'estar escrito num papel, num cartaz ou numa tela', [
      ['En el cartel ____ que está prohibido fumar.', 'pone', 'No cartaz está escrito que é proibido fumar.', 'p', { accepted: ['dice'] }],
      ['No veo sin gafas: ¿qué ____ aquí?', 'pone', 'Não enxergo sem óculos: o que está escrito aqui?', 'p', { accepted: ['dice'] }],
      ['En la puerta ____ "cerrado" cuando llegamos.', 'ponía', 'Na porta estava escrito "fechado" quando chegamos.', 'im', { accepted: ['decía'] }],
    ], { n: 3, note: 'Uso da Espanha; na América, dice: ¿qué dice el cartel?' }),
    wild('poner', 'B1', 'servir, trazer (no bar)', 'to serve, to get', 'traer la comida o la bebida al cliente', 'trazer a comida ou a bebida ao cliente', [
      ['¿Me ____ un café con leche, por favor?', 'pone', 'Me vê um café com leite, por favor?'],
      ['Nos ____ unas aceitunas con la cerveza.', 'pusieron', 'Nos serviram umas azeitonas com a cerveja.', 'pp'],
      ['—¿Qué les ____? —Dos vinos blancos.', 'pongo', '—O que sirvo a vocês? —Dois vinhos brancos.'],
    ], { n: 4, topics: ['food'], note: 'Típico dos bares da Espanha.' }),
    wild('ponerse', 'A2', 'vestir, pôr (roupa)', 'to put on', 'cubrirse con una ropa o un complemento', 'cobrir-se com uma roupa ou um acessório', [
      ['Hace frío: me ____ el abrigo.', 'pongo', 'Está frio: vou pôr o casaco.'],
      ['Se ____ un vestido rojo para la fiesta.', 'puso', 'Ela pôs um vestido vermelho para a festa.', 'pp'],
      ['¿Qué te ____ normalmente para una boda?', 'pones', 'O que você costuma vestir para um casamento?'],
    ], { topics: ['clothes'], note: 'O contrário é quitarse: me quito el abrigo.' }),
    wild('ponerse', 'A2', 'ficar (nervoso, triste, doente)', 'to get, to become', 'cambiar de ánimo o de salud por un tiempo', 'mudar de humor ou de saúde por um tempo', [
      ['Mi jefa se ____ furiosa cuando llego tarde.', 'pone', 'Minha chefe fica furiosa quando chego tarde.'],
      ['Me ____ muy nervioso en los exámenes.', 'pongo', 'Fico muito nervoso nas provas.'],
      ['Mi hermano se ____ enfermo durante el viaje.', 'puso', 'Meu irmão ficou doente durante a viagem.', 'pp'],
    ], { n: 2, topics: ['feelings'], note: 'Ficar tem vários verbos: ponerse nervioso (passa logo), quedarse solo (resultado), hacerse rico (aos poucos).' }),
    wild('poner la mesa', 'A2', 'pôr a mesa', 'to set the table', 'preparar los platos, los vasos y los cubiertos antes de comer', 'arrumar os pratos, os copos e os talheres antes de comer', [
      ['Yo cocino y tú ____.', 'pones la mesa', 'Eu cozinho e você põe a mesa.'],
      ['Niños, ayúdenme a ____.', 'poner la mesa', 'Crianças, me ajudem a pôr a mesa.', 'inf'],
      ['Mi hijo ____ y se olvidó de los vasos.', 'puso la mesa', 'Meu filho pôs a mesa e esqueceu os copos.', 'pp'],
    ], { topics: ['home'], note: 'O contrário é quitar la mesa ou recoger la mesa.' }),
    wild('ponerse de pie', 'A2', 'ficar de pé, levantar-se', 'to stand up', 'dejar de estar sentado', 'deixar de estar sentado', [
      ['El público se ____ para aplaudir.', 'puso de pie', 'O público ficou de pé para aplaudir.', 'pp'],
      ['Cuando entra el juez, todos se ____.', 'ponen de pie', 'Quando o juiz entra, todos ficam de pé.'],
      ['Me ____ para cederle el asiento.', 'pongo de pie', 'Eu me levanto para ceder o lugar a ela.'],
    ], { note: 'Na América, mais pararse; na Espanha, pararse é só "parar".' }),
    wild('ponerse a', 'B1', 'começar a, pôr-se a', 'to start', 'empezar una acción, muchas veces de repente', 'começar uma ação, muitas vezes de repente', [
      ['De repente, el bebé se ____ llorar.', 'puso a', 'De repente, o bebê começou a chorar.', 'pp', { accepted: ['echó a'] }],
      ['Cuando llego a casa, me ____ cocinar.', 'pongo a', 'Quando chego em casa, começo a cozinhar.'],
      ['Nos ____ bailar en medio de la calle.', 'pusimos a', 'Começamos a dançar no meio da rua.', 'pp'],
    ]),
    wild('poner atención', 'B1', 'prestar atenção', 'to pay attention', 'escuchar o mirar con cuidado', 'escutar ou olhar com cuidado', [
      ['Si no ____ en clase, no vas a entender.', 'pones atención', 'Se você não prestar atenção na aula, não vai entender.'],
      ['____: esto es importante.', 'Pon atención', 'Preste atenção: isto é importante.', 'i'],
      ['El niño no ____ y se cayó.', 'puso atención', 'O menino não prestou atenção e caiu.', 'pp'],
    ], { synonyms: { 'prestar atención': 'prestar atenção' }, note: 'Mais comum na América; na Espanha, prestar atención.' }),
    wild('poner una multa', 'B1', 'multar', 'to give a ticket, to fine', 'castigar con un pago por no cumplir una regla', 'punir com um pagamento por não cumprir uma regra', [
      ['Aparqué en la acera y me ____.', 'pusieron una multa', 'Estacionei na calçada e me multaram.', 'pp'],
      ['Si corres tanto, te van a ____.', 'poner una multa', 'Se você correr tanto, vão te multar.', 'inf'],
      ['Aquí la policía ____ a quien tira basura.', 'pone una multa', 'Aqui a polícia multa quem joga lixo no chão.'],
    ]),
    wild('ponerse de acuerdo', 'B1', 'entrar em acordo', 'to agree, to reach an agreement', 'llegar a la misma decisión después de hablar', 'chegar à mesma decisão depois de conversar', [
      ['Nunca nos ____ en qué película ver.', 'ponemos de acuerdo', 'Nunca entramos em acordo sobre que filme ver.'],
      ['Los vecinos se ____ y pintaron la fachada.', 'pusieron de acuerdo', 'Os vizinhos entraram em acordo e pintaram a fachada.', 'pp'],
      ['Con tanta gente es difícil ____.', 'ponerse de acuerdo', 'Com tanta gente é difícil entrar em acordo.', 'inf'],
    ]),
    wild('poner excusas', 'B1', 'dar desculpas', 'to make excuses', 'decir razones falsas para no hacer algo', 'dizer razões falsas para não fazer algo', [
      ['Deja de ____ y ven al gimnasio.', 'poner excusas', 'Pare de dar desculpas e venha à academia.', 'inf'],
      ['Cada vez que lo invito, ____.', 'pone excusas', 'Cada vez que o convido, ele dá desculpas.'],
      ['El fontanero ____ para no venir los lunes.', 'ponía excusas', 'O encanador dava desculpas para não vir às segundas.', 'im'],
    ]),
    wild('poner en marcha', 'B2', 'pôr para funcionar, dar início a', 'to start, to launch', 'hacer que algo empiece a funcionar', 'fazer algo começar a funcionar', [
      ['Giró la llave y ____ el motor.', 'puso en marcha', 'Girou a chave e pôs o motor para funcionar.', 'pp'],
      ['El gobierno va a ____ un plan contra la sequía.', 'poner en marcha', 'O governo vai dar início a um plano contra a seca.', 'inf'],
      ['Con este botón ____ la lavadora.', 'pones en marcha', 'Com este botão você põe a máquina de lavar para funcionar.'],
    ]),
    wild('poner a prueba', 'B2', 'pôr à prova', 'to put to the test', 'ver si alguien o algo resiste una dificultad', 'ver se alguém ou algo resiste a uma dificuldade', [
      ['Ese niño ____ mi paciencia cada día.', 'pone a prueba', 'Esse menino põe à prova minha paciência todo dia.'],
      ['El entrenador ____ al equipo contra los campeones.', 'puso a prueba', 'O treinador pôs o time à prova contra os campeões.', 'pp'],
      ['Quieren ____ el motor en la montaña.', 'poner a prueba', 'Querem pôr o motor à prova na montanha.', 'inf'],
    ], { note: 'A mesma imagem nas três línguas.' }),
    wild('poner los pelos de punta', 'B2', 'arrepiar, deixar de cabelo em pé', 'to give you goosebumps, to make your hair stand on end', 'dar mucho miedo o mucha emoción', 'dar muito medo ou muita emoção', [
      ['Las historias de fantasmas me ____.', 'ponen los pelos de punta', 'As histórias de fantasma me deixam de cabelo em pé.'],
      ['Su voz me ____.', 'pone los pelos de punta', 'A voz dela me arrepia.'],
      ['Aquel grito en la noche nos ____.', 'puso los pelos de punta', 'Aquele grito na noite nos deixou de cabelo em pé.', 'pp'],
    ], { topics: ['feelings'] }),
    wild('ponerse las pilas', 'B2', 'se mexer, tomar jeito', 'to get your act together', 'empezar a trabajar en serio, con energía', 'começar a trabalhar a sério, com energia', [
      ['Si no te ____, vas a suspender.', 'pones las pilas', 'Se você não se mexer, vai ser reprovado.'],
      ['Me ____ y terminé el informe en un día.', 'puse las pilas', 'Tomei jeito e terminei o relatório num dia.', 'pp'],
      ['El equipo se ____ y ganó tres partidos seguidos.', 'puso las pilas', 'O time se mexeu e ganhou três jogos seguidos.', 'pp'],
    ], { note: 'Ao pé da letra, "colocar as pilhas". Coloquial em todos os países.' }),
  ],
}
