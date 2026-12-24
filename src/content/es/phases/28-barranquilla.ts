import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { barranquillaTalk } from '../phrases/b1-barranquilla.ts'

// City 28: Barranquilla. Carnival: music, costumes, dancing and applause.

const s = spanishSense('B1')

export const phase28: Phase = {
  id: 'es:b1:04',
  number: 28,
  cefr: 'B1',
  city: 'Barranquilla',
  region: 'Colômbia',
  arrival: 'O calor bate junto com o tambor. Barranquilla se prepara o ano inteiro para quatro dias de carnaval, e o lema da cidade é claro: quem vive é quem goza. Guarde o mapa, escolha a fantasia e entre no desfile.',
  senses: [
    s('ritmo', 'noun', {
      definition: 'orden de los sonidos en la música; también, velocidad de algo',
      definitionPt: 'ordem dos sons na música; também, velocidade de algo',
      translationPt: 'ritmo', english: 'rhythm, pace', gender: 'm', topics: ['hobbies', 'time'],
      examples: [
        x('La cumbia tiene un ____ lento.', 'ritmo', 'A cúmbia tem um ritmo lento.'),
        x('No aguanto este ____ de trabajo.', 'ritmo', 'Não aguento este ritmo de trabalho.'),
        x('Mezcla ____ africanos e indígenas.', 'ritmos', 'Mistura ritmos africanos e indígenas.'),
      ],
    }),
    s('banda', 'noun', {
      definition: 'grupo de músicos; también, grupo de ladrones',
      definitionPt: 'grupo de músicos; também, grupo de ladrões',
      translationPt: 'banda; quadrilha', english: 'band; gang', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ toca hasta el amanecer.', 'banda', 'A banda toca até o amanhecer.'),
        x('La policía detuvo a la ____.', 'banda', 'A polícia prendeu a quadrilha.', 'pp'),
        x('Hay veinte ____ en la calle.', 'bandas', 'Tem vinte bandas na rua.'),
      ],
    }),
    s('disfraz', 'noun', {
      definition: 'ropa para parecer otra persona o un animal',
      definitionPt: 'roupa para parecer outra pessoa ou um animal',
      translationPt: 'fantasia', english: 'costume', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Mi ____ es de cocodrilo.', 'disfraz', 'Minha fantasia é de jacaré.'),
        x('Coso los ____ de mis hijos.', 'disfraces', 'Costuro as fantasias dos meus filhos.'),
        x('Con ese ____ nadie te conoce.', 'disfraz', 'Com essa fantasia ninguém te reconhece.'),
      ],
      note: 'Falso amigo: fantasía, em espanhol, é só a imaginação.',
    }),
    s('máscara', 'noun', {
      definition: 'objeto que cubre la cara',
      definitionPt: 'objeto que cobre o rosto',
      translationPt: 'máscara', english: 'mask', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Lleva una ____ de toro.', 'máscara', 'Usa uma máscara de touro.'),
        x('Las ____ se hacen a mano.', 'máscaras', 'As máscaras são feitas à mão.'),
        x('Se quitó la ____ para beber.', 'máscara', 'Tirou a máscara para beber.', 'pp'),
      ],
    }),
    s('desfile', 'noun', {
      definition: 'grupo que pasa por la calle en una fiesta mientras el público mira',
      definitionPt: 'grupo que passa pela rua em uma festa enquanto o público olha',
      translationPt: 'desfile', english: 'parade', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ empieza a la una.', 'desfile', 'O desfile começa à uma.'),
        x('Perdimos el ____ de los niños.', 'desfile', 'Perdemos o desfile das crianças.', 'pp'),
        x('Los ____ cortan el tráfico.', 'desfiles', 'Os desfiles param o trânsito.'),
      ],
    }),
    s('festival', 'noun', {
      definition: 'fiesta grande de música, cine o teatro',
      definitionPt: 'festa grande de música, cinema ou teatro',
      translationPt: 'festival', english: 'festival', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ dura una semana.', 'festival', 'O festival dura uma semana.'),
        x('Toca en ____ de toda América.', 'festivales', 'Toca em festivais de toda a América.'),
        x('Nos conocimos en un ____ de jazz.', 'festival', 'Nós nos conhecemos em um festival de jazz.', 'pp'),
      ],
    }),
    s('traje', 'noun', {
      definition: 'ropa formal de chaqueta y pantalón; también, ropa típica',
      definitionPt: 'roupa formal de paletó e calça; também, roupa típica',
      translationPt: 'terno; traje', english: 'suit; costume', gender: 'm', topics: ['home', 'hobbies'],
      examples: [
        x('Fue a la boda con ____ gris.', 'traje', 'Foi ao casamento de terno cinza.', 'pp'),
        x('Los ____ de cumbia son blancos.', 'trajes', 'Os trajes de cúmbia são brancos.'),
        x('Olvidé el ____ de baño.', 'traje', 'Esqueci a roupa de banho.', 'pp'),
      ],
      note: 'Traje de baño = maiô, sunga, roupa de banho.',
    }),
    s('tambor', 'noun', {
      definition: 'instrumento que se toca con las manos o con palos',
      definitionPt: 'instrumento que se toca com as mãos ou com baquetas',
      translationPt: 'tambor', english: 'drum', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ marca el paso.', 'tambor', 'O tambor marca o passo.'),
        x('Oigo ____ a lo lejos.', 'tambores', 'Ouço tambores ao longe.'),
        x('Mi primo toca el ____ alegre.', 'tambor', 'Meu primo toca o tambor alegre.'),
      ],
      note: 'O "tambor alegre" é o tambor mais agudo da cúmbia.',
    }),
    s('danza', 'noun', {
      definition: 'baile, sobre todo el artístico o tradicional',
      definitionPt: 'dança, sobretudo a artística ou tradicional',
      translationPt: 'dança', english: 'dance', gender: 'f', topics: ['hobbies'],
      synonyms: { baile: 'dança' },
      examples: [
        x('La ____ cuenta una batalla.', 'danza', 'A dança conta uma batalha.'),
        x('Estudia ____ desde niña.', 'danza', 'Estuda dança desde menina.'),
        x('Hay ____ de cinco pueblos.', 'danzas', 'Há danças de cinco povoados.'),
      ],
    }),
    s('orquesta', 'noun', {
      definition: 'grupo grande de músicos con un director',
      definitionPt: 'grupo grande de músicos com um maestro',
      translationPt: 'orquestra', english: 'orchestra', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ ensaya por la noche.', 'orquesta', 'A orquestra ensaia à noite.'),
        x('Canta en una ____ de salsa.', 'orquesta', 'Canta em uma orquestra de salsa.'),
        x('Las ____ tocan en la plaza.', 'orquestas', 'As orquestras tocam na praça.'),
      ],
    }),
    s('coro', 'noun', {
      definition: 'grupo de personas que cantan juntas; parte de la canción que se repite',
      definitionPt: 'grupo de pessoas que cantam juntas; parte da canção que se repete',
      translationPt: 'coro; refrão', english: 'choir; chorus', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Todos se saben el ____.', 'coro', 'Todo mundo sabe o refrão.'),
        x('Mi abuela canta en el ____ de la iglesia.', 'coro', 'Minha avó canta no coral da igreja.'),
        x('Los ____ de la canción son fáciles.', 'coros', 'Os refrões da canção são fáceis.'),
      ],
    }),
    s('cantante', 'noun', {
      definition: 'persona que canta como trabajo',
      definitionPt: 'pessoa que canta como trabalho',
      translationPt: 'cantor', english: 'singer', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('El ____ perdió la voz.', 'cantante', 'O cantor perdeu a voz.', 'pp'),
        x('Barranquilla tiene ____ famosos.', 'cantantes', 'Barranquilla tem cantores famosos.'),
        x('¿Quién es el ____ de esta banda?', 'cantante', 'Quem é o cantor desta banda?'),
      ],
      note: 'Uma cantora: una cantante (não muda). Cantora quase não se usa.',
    }),
    s('músico', 'noun', {
      definition: 'persona que toca un instrumento',
      definitionPt: 'pessoa que toca um instrumento',
      translationPt: 'músico', english: 'musician', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('El ____ afina la guitarra.', 'músico', 'O músico afina o violão.'),
        x('Los ____ duermen de día.', 'músicos', 'Os músicos dormem de dia.'),
        x('Su padre era ____ de calle.', 'músico', 'O pai dele era músico de rua.', 'im'),
      ],
    }),
    s('bailarín', 'noun', {
      definition: 'persona que baila muy bien o como trabajo',
      definitionPt: 'pessoa que dança muito bem ou como trabalho',
      translationPt: 'dançarino', english: 'dancer', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('El ____ gira sin parar.', 'bailarín', 'O dançarino gira sem parar.'),
        x('Los ____ van descalzos.', 'bailarines', 'Os dançarinos vão descalços.'),
        x('Mi vecino es ____ de tango.', 'bailarín', 'Meu vizinho é dançarino de tango.'),
      ],
    }),
    s('diversión', 'noun', {
      definition: 'lo que hacemos para pasarlo bien',
      definitionPt: 'o que fazemos para nos divertir',
      translationPt: 'diversão', english: 'fun', gender: 'f', topics: ['hobbies', 'feelings'],
      synonyms: { entretenimiento: 'entretenimento' },
      examples: [
        x('Aquí la ____ no termina.', 'diversión', 'Aqui a diversão não termina.'),
        x('Bailo por ____.', 'diversión', 'Danço por diversão.'),
        x('El parque tiene ____ para todos.', 'diversiones', 'O parque tem diversões para todos.'),
      ],
    }),
    s('aplauso', 'noun', {
      definition: 'ruido de las manos para felicitar a un artista',
      definitionPt: 'barulho das mãos para parabenizar um artista',
      translationPt: 'aplauso', english: 'applause', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Un ____ para la reina.', 'aplauso', 'Um aplauso para a rainha.'),
        x('Los ____ duraron cinco minutos.', 'aplausos', 'Os aplausos duraram cinco minutos.', 'pp'),
        x('Salió entre ____.', 'aplausos', 'Saiu entre aplausos.', 'pp'),
      ],
    }),
    s('príncipe', 'noun', {
      definition: 'hijo de un rey',
      definitionPt: 'filho de um rei',
      translationPt: 'príncipe', english: 'prince', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ baila con todas.', 'príncipe', 'O príncipe dança com todas.'),
        x('Los ____ no lavan los platos.', 'príncipes', 'Os príncipes não lavam a louça.'),
        x('Mi hijo va disfrazado de ____.', 'príncipe', 'Meu filho vai fantasiado de príncipe.'),
      ],
    }),
    s('payaso', 'noun', {
      definition: 'persona que hace reír en el circo',
      definitionPt: 'pessoa que faz rir no circo',
      translationPt: 'palhaço', english: 'clown', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('El ____ perdió un zapato.', 'payaso', 'O palhaço perdeu um sapato.', 'pp'),
        x('Mi hija tiene miedo a los ____.', 'payasos', 'Minha filha tem medo de palhaços.'),
        x('No hagas el ____ en la mesa.', 'payaso', 'Não banque o palhaço na mesa.'),
      ],
    }),
    s('cinta', 'noun', {
      definition: 'tira larga y fina de tela o de plástico',
      definitionPt: 'tira comprida e fina de tecido ou de plástico',
      translationPt: 'fita', english: 'ribbon, tape', gender: 'f', topics: ['home'],
      examples: [
        x('Lleva ____ de colores en el pelo.', 'cintas', 'Usa fitas coloridas no cabelo.'),
        x('Pega el cartel con ____.', 'cinta', 'Cole o cartaz com fita.', 'i'),
        x('El alcalde cortó la ____.', 'cinta', 'O prefeito cortou a fita.', 'pp'),
      ],
    }),
    s('escenario', 'noun', {
      definition: 'lugar del teatro donde actúan los artistas',
      definitionPt: 'lugar do teatro onde os artistas se apresentam',
      translationPt: 'palco', english: 'stage', gender: 'm', topics: ['hobbies', 'places'],
      examples: [
        x('Subió al ____ sin zapatos.', 'escenario', 'Subiu ao palco sem sapatos.', 'pp'),
        x('Hay tres ____ en la plaza.', 'escenarios', 'Tem três palcos na praça.'),
        x('El ____ está lleno de flores.', 'escenario', 'O palco está cheio de flores.'),
      ],
      note: 'Falso amigo: palco, em espanhol, é o camarote do teatro.',
    }),
    s('espectáculo', 'noun', {
      definition: 'función de música, teatro o baile para el público',
      definitionPt: 'apresentação de música, teatro ou dança para o público',
      translationPt: 'espetáculo, show', english: 'show', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ empieza con fuego.', 'espectáculo', 'O espetáculo começa com fogo.'),
        x('No quedan entradas para el ____.', 'espectáculo', 'Não há mais ingressos para o show.'),
        x('Trabaja en ____ de magia.', 'espectáculos', 'Trabalha em shows de mágica.'),
      ],
    }),
    s('fama', 'noun', {
      definition: 'hecho de ser conocido por mucha gente',
      definitionPt: 'fato de ser conhecido por muita gente',
      translationPt: 'fama', english: 'fame, reputation', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ no le cambió la vida.', 'fama', 'A fama não mudou a vida dele.', 'pp'),
        x('Este bar tiene mala ____.', 'fama', 'Este bar tem má fama.'),
        x('Busca ____ y dinero.', 'fama', 'Procura fama e dinheiro.'),
      ],
    }),
    s('premio', 'noun', {
      definition: 'lo que recibe el que gana',
      definitionPt: 'o que recebe quem ganha',
      translationPt: 'prêmio', english: 'prize, award', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El primer ____ es un viaje.', 'premio', 'O primeiro prêmio é uma viagem.'),
        x('Ganó dos ____ de baile.', 'premios', 'Ganhou dois prêmios de dança.', 'pp'),
        x('García Márquez recibió el ____ Nobel.', 'Premio', 'García Márquez recebeu o Prêmio Nobel.', 'pp'),
      ],
    }),
    s('concurso', 'noun', {
      definition: 'competición para ganar algo',
      definitionPt: 'competição para ganhar algo',
      translationPt: 'concurso', english: 'contest', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Hay un ____ de disfraces.', 'concurso', 'Tem um concurso de fantasias.'),
        x('Perdí el ____ por un punto.', 'concurso', 'Perdi o concurso por um ponto.', 'pp'),
        x('Participa en ____ de la tele.', 'concursos', 'Participa de concursos da tevê.'),
      ],
    }),
    s('ganador', 'noun', {
      definition: 'persona que gana',
      definitionPt: 'pessoa que ganha',
      translationPt: 'vencedor, ganhador', english: 'winner', gender: 'm', topics: ['hobbies', 'people'],
      antonym: ['perdedor', 'perdedor'],
      examples: [
        x('El ____ lloró de alegría.', 'ganador', 'O vencedor chorou de alegria.', 'pp'),
        x('Los ____ viajan a Cartagena.', 'ganadores', 'Os vencedores viajam para Cartagena.'),
        x('Todavía no hay ____.', 'ganador', 'Ainda não há vencedor.'),
      ],
    }),
    s('juventud', 'noun', {
      definition: 'edad entre niño y adulto; también, los jóvenes',
      definitionPt: 'idade entre criança e adulto; também, os jovens',
      translationPt: 'juventude', english: 'youth', gender: 'f', topics: ['time', 'people'],
      antonym: ['vejez', 'velhice'],
      examples: [
        x('En mi ____ bailaba cada noche.', 'juventud', 'Na minha juventude eu dançava toda noite.', 'im'),
        x('La ____ de hoy canta en inglés.', 'juventud', 'A juventude de hoje canta em inglês.'),
        x('La ____ pasa volando.', 'juventud', 'A juventude passa voando.'),
      ],
    }),
    s('multitud', 'noun', {
      definition: 'muchísima gente junta',
      definitionPt: 'muitíssima gente junta',
      translationPt: 'multidão', english: 'crowd', gender: 'f', topics: ['people'],
      examples: [
        x('Perdí a mi marido entre la ____.', 'multitud', 'Perdi o meu marido na multidão.', 'pp'),
        x('La ____ canta con él.', 'multitud', 'A multidão canta com ele.'),
        x('Una ____ llenó el estadio.', 'multitud', 'Uma multidão encheu o estádio.', 'pp'),
      ],
    }),
    s('celebración', 'noun', {
      definition: 'fiesta por algo importante',
      definitionPt: 'festa por algo importante',
      translationPt: 'celebração, comemoração', english: 'celebration', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ sigue en la calle.', 'celebración', 'A comemoração continua na rua.'),
        x('Las ____ duran cuatro días.', 'celebraciones', 'As celebrações duram quatro dias.'),
        x('Es una ____ de familia.', 'celebración', 'É uma comemoração de família.'),
      ],
    }),
    s('muñeca', 'noun', {
      definition: 'juguete con forma de niña; también, parte entre la mano y el brazo',
      definitionPt: 'brinquedo em forma de menina; também, parte entre a mão e o braço',
      translationPt: 'boneca; pulso', english: 'doll; wrist', gender: 'f', topics: ['hobbies', 'health'],
      examples: [
        x('Mi hija duerme con su ____.', 'muñeca', 'Minha filha dorme com a boneca dela.'),
        x('Me duele la ____ de tanto tocar.', 'muñeca', 'Meu pulso dói de tanto tocar.'),
        x('Hace ____ de trapo.', 'muñecas', 'Faz bonecas de pano.'),
      ],
      note: 'São duas palavras numa só: boneca e pulso.',
    }),
    s('evento', 'noun', {
      definition: 'algo importante que se organiza, como una fiesta o un concierto',
      definitionPt: 'algo importante que se organiza, como uma festa ou um show',
      translationPt: 'evento', english: 'event', gender: 'm', topics: ['hobbies', 'work'],
      examples: [
        x('El ____ es al aire libre.', 'evento', 'O evento é ao ar livre.'),
        x('Organiza ____ para empresas.', 'eventos', 'Organiza eventos para empresas.'),
        x('Fue el ____ del año.', 'evento', 'Foi o evento do ano.', 'pp'),
      ],
    }),
    s('disfrazarse', 'verb', {
      definition: 'ponerse ropa para parecer otra persona',
      definitionPt: 'pôr roupa para parecer outra pessoa',
      translationPt: 'fantasiar-se', english: 'to dress up', topics: ['hobbies'],
      examples: [
        x('Me ____ de pirata.', 'disfracé', 'Eu me fantasiei de pirata.', 'pp'),
        x('Los vecinos se ____ cada año.', 'disfrazan', 'Os vizinhos se fantasiam todo ano.'),
        x('¿De qué te ____ tú?', 'disfrazas', 'De que você se fantasia?'),
      ],
    }),
    s('divertirse', 'verb', {
      definition: 'pasarlo bien',
      definitionPt: 'passar bons momentos',
      translationPt: 'divertir-se', english: 'to have fun', topics: ['hobbies', 'feelings'],
      antonym: ['aburrirse', 'entediar-se'],
      examples: [
        x('¡Cómo me ____ aquí!', 'divierto', 'Como eu me divirto aqui!'),
        x('Los niños se ____ mucho.', 'divirtieron', 'As crianças se divertiram muito.', 'pp'),
        x('Ojalá te ____ en la fiesta.', 'diviertas', 'Tomara que você se divirta na festa.', 's'),
      ],
    }),
    s('aplaudir', 'verb', {
      definition: 'golpear las manos para felicitar',
      definitionPt: 'bater as mãos para parabenizar',
      translationPt: 'aplaudir', english: 'to applaud', topics: ['hobbies'],
      examples: [
        x('El público ____ de pie.', 'aplaude', 'O público aplaude de pé.'),
        x('Nadie ____ al final.', 'aplaudió', 'Ninguém aplaudiu no final.', 'pp'),
        x('Los niños ____ a los payasos.', 'aplauden', 'As crianças aplaudem os palhaços.'),
      ],
    }),
    s('animar', 'verb', {
      definition: 'dar alegría o ganas de hacer algo',
      definitionPt: 'dar alegria ou vontade de fazer algo',
      translationPt: 'animar, encorajar', english: 'to cheer up, to encourage', topics: ['feelings', 'communication'],
      examples: [
        x('El tambor ____ a todo el mundo.', 'anima', 'O tambor anima todo mundo.'),
        x('Mis amigos me ____ a bailar.', 'animaron', 'Meus amigos me encorajaram a dançar.', 'pp'),
        x('¿Te ____ a venir?', 'animas', 'Você se anima a vir?'),
      ],
    }),
    s('agitar', 'verb', {
      definition: 'mover algo con fuerza de un lado a otro',
      definitionPt: 'mexer algo com força de um lado para o outro',
      translationPt: 'agitar, sacudir', english: 'to shake, to wave', topics: ['actions'],
      examples: [
        x('Las mujeres ____ las faldas.', 'agitan', 'As mulheres agitam as saias.'),
        x('____ el jugo antes de abrirlo.', 'Agita', 'Agite o suco antes de abrir.', 'i'),
        x('La gente ____ pañuelos blancos.', 'agitaba', 'As pessoas agitavam lenços brancos.', 'im'),
      ],
    }),
    s('brillar', 'verb', {
      definition: 'dar luz, como el sol',
      definitionPt: 'dar luz, como o sol',
      translationPt: 'brilhar', english: 'to shine', topics: ['descriptions'],
      examples: [
        x('El oro ____ bajo la luz.', 'brilla', 'O ouro brilha sob a luz.'),
        x('Sus ojos ____ de emoción.', 'brillaban', 'Seus olhos brilhavam de emoção.', 'im'),
        x('Hoy los trajes ____ más.', 'brillan', 'Hoje os trajes brilham mais.'),
      ],
    }),
    s('alquilar', 'verb', {
      definition: 'pagar para usar algo durante un tiempo',
      definitionPt: 'pagar para usar algo por um tempo',
      translationPt: 'alugar', english: 'to rent', topics: ['money', 'home'],
      examples: [
        x('____ un balcón para ver el desfile.', 'Alquilamos', 'Alugamos uma varanda para ver o desfile.'),
        x('Mi tía ____ disfraces.', 'alquila', 'Minha tia aluga fantasias.'),
        x('Yo ____ una habitación barata.', 'alquilé', 'Eu aluguei um quarto barato.', 'pp'),
      ],
    }),
    s('exagerar', 'verb', {
      definition: 'decir que algo es más grande de lo que es',
      definitionPt: 'dizer que algo é maior do que é',
      translationPt: 'exagerar', english: 'to exaggerate', topics: ['communication'],
      examples: [
        x('No ____, son solo dos cuadras.', 'exageres', 'Não exagere, são só duas quadras.', 's', { wrong: ['hables', 'discutas', 'llores'] }),
        x('Mi abuelo siempre ____ sus historias.', 'exagera', 'Meu avô sempre exagera as histórias dele.'),
        x('Creo que ____ con el maquillaje.', 'exageré', 'Acho que exagerei na maquiagem.', 'pp'),
      ],
    }),
    s('gozar', 'verb', {
      definition: 'disfrutar mucho de algo',
      definitionPt: 'aproveitar muito algo',
      translationPt: 'curtir, desfrutar', english: 'to enjoy', topics: ['feelings'],
      synonyms: { disfrutar: 'aproveitar' }, antonym: ['sufrir', 'sofrer'],
      examples: [
        x('Quien lo vive es quien lo ____.', 'goza', 'Quem vive é quem curte.'),
        x('____ de buena salud.', 'Gozamos', 'Temos boa saúde.'),
        x('La gente ____ hasta el lunes.', 'gozó', 'O povo curtiu até segunda.', 'pp'),
      ],
      note: 'É de uso normal, "curtir". "Quien lo vive es quien lo goza" é o lema do carnaval de Barranquilla.',
    }),
    s('impresionar', 'verb', {
      definition: 'causar sorpresa o admiración',
      definitionPt: 'causar surpresa ou admiração',
      translationPt: 'impressionar', english: 'to impress', topics: ['feelings'],
      examples: [
        x('Me ____ el tamaño del desfile.', 'impresionó', 'O tamanho do desfile me impressionou.', 'pp'),
        x('Quiere ____ a su suegra.', 'impresionar', 'Quer impressionar a sogra.', 'inf'),
        x('A mí no me ____ los famosos.', 'impresionan', 'A mim os famosos não impressionam.'),
      ],
    }),
    s('felicitar', 'verb', {
      definition: 'decir a alguien que estamos contentos por su éxito o su día',
      definitionPt: 'dizer a alguém que estamos contentes pelo sucesso ou pelo dia dele',
      translationPt: 'dar parabéns', english: 'to congratulate', topics: ['communication', 'people'],
      examples: [
        x('Todos ____ a la reina.', 'felicitan', 'Todos dão parabéns à rainha.'),
        x('Te ____ por el premio.', 'felicito', 'Parabéns pelo prêmio.'),
        x('Me ____ por mi cumpleaños.', 'felicitaron', 'Eles me deram parabéns pelo aniversário.', 'pp'),
      ],
      note: 'Parabéns! = ¡Felicidades! ou ¡Felicitaciones!',
    }),
    s('lucir', 'verb', {
      definition: 'llevar algo bonito para que se vea; también, verse bien',
      definitionPt: 'usar algo bonito para que se veja; também, ter boa aparência',
      translationPt: 'exibir; ficar (bem)', english: 'to show off; to look', topics: ['descriptions'],
      examples: [
        x('Hoy yo ____ mi traje nuevo.', 'luzco', 'Hoje eu exibo o meu traje novo.'),
        x('¡Qué bien ____ con ese sombrero!', 'luces', 'Como você fica bem com esse chapéu!'),
        x('La reina ____ una corona de flores.', 'lucía', 'A rainha exibia uma coroa de flores.', 'im'),
      ],
    }),
    s('musical', 'adjective', {
      definition: 'que tiene que ver con la música',
      definitionPt: 'que tem a ver com a música',
      translationPt: 'musical', english: 'musical', topics: ['hobbies'],
      examples: [
        x('Es una familia muy ____.', 'musical', 'É uma família muito musical.'),
        x('Vende instrumentos ____.', 'musicales', 'Vende instrumentos musicais.'),
        x('El talento ____ viene de su madre.', 'musical', 'O talento musical vem da mãe.'),
      ],
    }),
    s('animado', 'adjective', {
      definition: 'con mucha alegría y movimiento',
      definitionPt: 'com muita alegria e movimento',
      translationPt: 'animado', english: 'lively', topics: ['descriptions', 'feelings'],
      antonym: ['aburrido', 'chato'],
      examples: [
        x('La calle está muy ____.', 'animada', 'A rua está muito animada.'),
        x('Es el bar más ____ del barrio.', 'animado', 'É o bar mais animado do bairro.'),
        x('Me gustan los dibujos ____.', 'animados', 'Gosto de desenhos animados.'),
      ],
    }),
    s('gracioso', 'adjective', {
      definition: 'que hace reír',
      definitionPt: 'que faz rir',
      translationPt: 'engraçado', english: 'funny', topics: ['people', 'descriptions'],
      synonyms: { divertido: 'divertido' },
      examples: [
        x('Tu primo es muy ____.', 'gracioso', 'Seu primo é muito engraçado.'),
        x('Contó una historia ____.', 'graciosa', 'Contou uma história engraçada.', 'pp'),
        x('Los monos son ____.', 'graciosos', 'Os macacos são engraçados.'),
      ],
      note: 'Falso amigo: gracioso não é "bonito, delicado", é engraçado.',
    }),
    s('ridículo', 'adjective', {
      definition: 'tan raro que da risa o vergüenza',
      definitionPt: 'tão estranho que dá riso ou vergonha',
      translationPt: 'ridículo', english: 'ridiculous', topics: ['descriptions'],
      examples: [
        x('Me siento ____ con esta peluca.', 'ridículo', 'Eu me sinto ridículo com esta peruca.'),
        x('Es una idea ____.', 'ridícula', 'É uma ideia ridícula.'),
        x('Los precios son ____.', 'ridículos', 'Os preços são ridículos.'),
      ],
    }),
    s('espectacular', 'adjective', {
      definition: 'que sorprende por lo grande o bonito',
      definitionPt: 'que surpreende por ser grande ou bonito',
      translationPt: 'espetacular', english: 'spectacular', topics: ['descriptions'],
      examples: [
        x('Los fuegos artificiales son ____.', 'espectaculares', 'Os fogos de artifício são espetaculares.'),
        x('¡Qué vestido tan ____!', 'espectacular', 'Que vestido espetacular!'),
        x('La fiesta del sábado fue ____.', 'espectacular', 'A festa de sábado foi espetacular.', 'pp'),
      ],
    }),
    s('cultural', 'adjective', {
      definition: 'del arte y las costumbres de un pueblo',
      definitionPt: 'da arte e dos costumes de um povo',
      translationPt: 'cultural', english: 'cultural', topics: ['hobbies', 'people'],
      examples: [
        x('El centro ____ da clases de cumbia.', 'cultural', 'O centro cultural dá aulas de cúmbia.'),
        x('Hay diferencias ____ entre nosotros.', 'culturales', 'Há diferenças culturais entre nós.'),
        x('Es una ciudad con mucha vida ____.', 'cultural', 'É uma cidade com muita vida cultural.'),
      ],
    }),
    s('estupendo', 'adjective', {
      definition: 'muy bueno',
      definitionPt: 'muito bom',
      translationPt: 'ótimo, maravilhoso', english: 'great, wonderful', topics: ['descriptions'],
      synonyms: { maravilloso: 'maravilhoso' }, antonym: ['horrible', 'horrível'],
      examples: [
        x('Pasamos un día ____.', 'estupendo', 'Passamos um dia ótimo.', 'pp'),
        x('¡____! Nos vemos a las diez.', 'Estupendo', 'Ótimo! Nós nos vemos às dez.'),
        x('Tuvimos una noche ____.', 'estupenda', 'Tivemos uma noite ótima.', 'pp'),
      ],
    }),
    s('increíblemente', 'adverb', {
      definition: 'de una manera difícil de creer',
      definitionPt: 'de um jeito difícil de acreditar',
      translationPt: 'incrivelmente', english: 'incredibly', topics: ['descriptions'],
      examples: [
        x('Baila ____ bien.', 'increíblemente', 'Dança incrivelmente bem.'),
        x('____, no llovió en todo el carnaval.', 'Increíblemente', 'Incrivelmente, não choveu o carnaval todo.', 'pp'),
        x('La máscara es ____ pesada.', 'increíblemente', 'A máscara é incrivelmente pesada.'),
      ],
    }),
  ],
  ...barranquillaTalk,
}
