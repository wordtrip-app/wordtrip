import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { toledoTalk } from '../phrases/b2-toledo.ts'

// City 80: Toledo. Swords, dreams and Don Quixote: the end of the route.

const s = spanishSense('B2')

export const phase80: Phase = {
  id: 'es:b2:30',
  number: 80,
  cefr: 'B2',
  city: 'Toledo',
  region: 'Espanha',
  arrival: 'A cidade das espadas, das três religiões e das ruas que se perdem de propósito. Daqui se veem os moinhos onde um cavaleiro sonhador e o seu amigo sensato esperam por você. É a última parada: respire fundo!',
  senses: [
    s('molino', 'noun', {
      definition: 'edificio con aspas que usa el viento o el agua para hacer harina',
      definitionPt: 'construção com pás que usa o vento ou a água para fazer farinha',
      translationPt: 'moinho', english: 'windmill, mill', gender: 'm', topics: ['places'],
      examples: [
        x('Los ____ parecían gigantes.', 'molinos', 'Os moinhos pareciam gigantes.', 'im'),
        x('El ____ todavía hace harina.', 'molino', 'O moinho ainda faz farinha.'),
        x('Durmieron dentro de un ____.', 'molino', 'Dormiram dentro de um moinho.', 'pp'),
      ],
    }),
    s('hazaña', 'noun', {
      definition: 'acción valiente y muy difícil',
      definitionPt: 'ação corajosa e muito difícil',
      translationPt: 'façanha', english: 'feat', gender: 'f', topics: ['actions'],
      examples: [
        x('Contaba sus ____ en la taberna.', 'hazañas', 'Contava as suas façanhas na taberna.', 'im'),
        x('Subir esa cuesta en bici es una ____.', 'hazaña', 'Subir essa ladeira de bicicleta é uma façanha.'),
        x('Nadie creyó su ____.', 'hazaña', 'Ninguém acreditou na façanha dele.', 'pp'),
      ],
    }),
    s('gloria', 'noun', {
      definition: 'fama muy grande por algo admirable',
      definitionPt: 'fama muito grande por algo admirável',
      translationPt: 'glória', english: 'glory', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x('Buscaba la ____ y encontró barro.', 'gloria', 'Buscava a glória e encontrou lama.', 'im'),
        x('Este guiso sabe a ____.', 'gloria', 'Este ensopado está divino.'),
        x('Vivió días de ____.', 'gloria', 'Viveu dias de glória.', 'pp'),
      ],
    }),
    s('ideal', 'noun', {
      definition: 'cosa perfecta en la que alguien cree y por la que lucha',
      definitionPt: 'coisa perfeita em que alguém acredita e pela qual luta',
      translationPt: 'ideal', english: 'ideal', gender: 'm', topics: ['feelings', 'communication'],
      examples: [
        x('Nunca vendió sus ____.', 'ideales', 'Nunca vendeu os seus ideais.', 'pp'),
        x('Luchó por un ____.', 'ideal', 'Lutou por um ideal.', 'pp'),
        x('Lo ____ sería salir antes.', 'ideal', 'O ideal seria sair antes.'),
      ],
    }),
    s('dama', 'noun', {
      definition: 'mujer noble o muy educada',
      definitionPt: 'mulher nobre ou muito educada',
      translationPt: 'dama', english: 'lady', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ ni siquiera sabía su nombre.', 'dama', 'A dama nem sequer sabia o nome dele.', 'im'),
        x('Prometió volver junto a su ____.', 'dama', 'Prometeu voltar para a sua dama.', 'pp'),
        x('Las ____ miraban desde la torre.', 'damas', 'As damas olhavam da torre.', 'im'),
      ],
    }),
    s('realista', 'adjective', {
      definition: 'que ve las cosas como son',
      definitionPt: 'que vê as coisas como são',
      translationPt: 'realista', english: 'realistic', topics: ['people', 'descriptions'],
      antonym: ['idealista', 'idealista'],
      examples: [
        x('Sé ____: no cabe en el coche.', 'realista', 'Seja realista: não cabe no carro.', 'i'),
        x('Es un retrato muy ____.', 'realista', 'É um retrato muito realista.'),
        x('Tienen planes ____.', 'realistas', 'Têm planos realistas.'),
      ],
    }),
    s('realismo', 'noun', {
      definition: 'modo de ver o mostrar las cosas como son',
      definitionPt: 'modo de ver ou mostrar as coisas como são',
      translationPt: 'realismo', english: 'realism', gender: 'm', topics: ['descriptions', 'hobbies'],
      examples: [
        x('Pinta la vejez con ____.', 'realismo', 'Pinta a velhice com realismo.'),
        x('Falta ____ en esa película.', 'realismo', 'Falta realismo nesse filme.'),
        x('Mezcla la magia y el ____.', 'realismo', 'Mistura a magia e o realismo.'),
      ],
    }),
    s('imaginario', 'adjective', {
      definition: 'que solo existe en la mente',
      definitionPt: 'que só existe na mente',
      translationPt: 'imaginário', english: 'imaginary', topics: ['descriptions'],
      antonym: ['real', 'real'],
      examples: [
        x('Tenía un amigo ____.', 'imaginario', 'Tinha um amigo imaginário.', 'im'),
        x('Peleaba contra enemigos ____.', 'imaginarios', 'Lutava contra inimigos imaginários.', 'im'),
        x('Trazó una línea ____ en el suelo.', 'imaginaria', 'Traçou uma linha imaginária no chão.', 'pp'),
      ],
    }),
    s('ingenuo', 'adjective', {
      definition: 'que cree todo y no ve la maldad',
      definitionPt: 'que acredita em tudo e não vê a maldade',
      translationPt: 'ingênuo', english: 'naive', topics: ['people'],
      synonyms: { inocente: 'inocente' }, antonym: ['astuto', 'astuto'],
      examples: [
        x('Fui ____ y pagué el doble.', 'ingenuo', 'Fui ingênuo e paguei o dobro.', 'pp'),
        x('Hizo una pregunta ____.', 'ingenua', 'Fez uma pergunta ingênua.', 'pp'),
        x('No somos tan ____.', 'ingenuos', 'Não somos tão ingênuos.'),
      ],
    }),
    s('utopía', 'noun', {
      definition: 'mundo perfecto que parece imposible',
      definitionPt: 'mundo perfeito que parece impossível',
      translationPt: 'utopia', english: 'utopia', gender: 'f', topics: ['communication'],
      examples: [
        x('Un mundo sin guerras no es una ____.', 'utopía', 'Um mundo sem guerras não é uma utopia.'),
        x('Escribió sobre una ____ en una isla.', 'utopía', 'Escreveu sobre uma utopia numa ilha.', 'pp'),
        x('Las ____ sirven para caminar.', 'utopías', 'As utopias servem para caminhar.'),
      ],
    }),
    s('sensato', 'adjective', {
      definition: 'que piensa bien antes de actuar',
      definitionPt: 'que pensa bem antes de agir',
      translationPt: 'sensato', english: 'sensible', topics: ['people'],
      synonyms: { prudente: 'prudente' }, antonym: ['insensato', 'insensato'],
      examples: [
        x('Lo más ____ es esperar.', 'sensato', 'O mais sensato é esperar.'),
        x('Sancho era un hombre ____.', 'sensato', 'Sancho era um homem sensato.', 'im'),
        x('Dio una respuesta ____.', 'sensata', 'Deu uma resposta sensata.', 'pp'),
      ],
    }),
    s('fracaso', 'noun', {
      definition: 'resultado muy malo de un intento',
      definitionPt: 'resultado muito ruim de uma tentativa',
      translationPt: 'fracasso', english: 'failure', gender: 'm', topics: ['actions', 'feelings'],
      antonym: ['éxito', 'sucesso'],
      examples: [
        x('El ____ enseña más que el aplauso.', 'fracaso', 'O fracasso ensina mais que o aplauso.'),
        x('La cena fue un ____.', 'fracaso', 'O jantar foi um fracasso.', 'pp'),
        x('Se rio de sus ____.', 'fracasos', 'Riu dos próprios fracassos.', 'pp'),
      ],
    }),
    s('dignidad', 'noun', {
      definition: 'respeto que merece toda persona; también, orgullo sano',
      definitionPt: 'respeito que toda pessoa merece; também, orgulho saudável',
      translationPt: 'dignidade', english: 'dignity', gender: 'f', topics: ['people'],
      examples: [
        x('Perdió el combate, no la ____.', 'dignidad', 'Perdeu o combate, não a dignidade.', 'pp'),
        x('Todos merecen vivir con ____.', 'dignidad', 'Todos merecem viver com dignidade.'),
        x('Se levantó con ____ y siguió.', 'dignidad', 'Levantou-se com dignidade e continuou.', 'pp'),
      ],
    }),
    s('digno', 'adjective', {
      definition: 'que merece algo; también, que se comporta con honor',
      definitionPt: 'que merece algo; também, que se comporta com honra',
      translationPt: 'digno', english: 'worthy; dignified', topics: ['people', 'descriptions'],
      antonym: ['indigno', 'indigno'],
      examples: [
        x('Es un final ____ de una novela.', 'digno', 'É um final digno de um romance.'),
        x('Pide un salario ____.', 'digno', 'Pede um salário digno.'),
        x('No me siento ____ de este premio.', 'digna', 'Não me sinto digna deste prêmio.'),
      ],
    }),
    s('testamento', 'noun', {
      definition: 'documento donde alguien dice quién recibirá sus cosas al morir',
      definitionPt: 'documento em que alguém diz quem receberá as suas coisas ao morrer',
      translationPt: 'testamento', english: 'will', gender: 'm', topics: ['communication', 'money'],
      examples: [
        x('Dejó todo al gato en su ____.', 'testamento', 'Deixou tudo para o gato no testamento.', 'pp'),
        x('El ____ sorprendió a los hijos.', 'testamento', 'O testamento surpreendeu os filhos.', 'pp'),
        x('Cambió dos veces de ____.', 'testamento', 'Mudou de testamento duas vezes.', 'pp'),
      ],
    }),
    s('inmortal', 'adjective', {
      definition: 'que no muere nunca',
      definitionPt: 'que não morre nunca',
      translationPt: 'imortal', english: 'immortal', topics: ['descriptions', 'people'],
      antonym: ['mortal', 'mortal'],
      examples: [
        x('Es una canción ____.', 'inmortal', 'É uma canção imortal.'),
        x('De joven uno se cree ____.', 'inmortal', 'Quando jovem a pessoa se acha imortal.'),
        x('Los dioses eran ____.', 'inmortales', 'Os deuses eram imortais.', 'im'),
      ],
    }),
    s('legado', 'noun', {
      definition: 'lo que alguien deja a los que vienen después',
      definitionPt: 'o que alguém deixa para os que vêm depois',
      translationPt: 'legado', english: 'legacy', gender: 'm', topics: ['people', 'time'],
      examples: [
        x('Su mejor ____ es una biblioteca.', 'legado', 'O melhor legado dele é uma biblioteca.'),
        x('Tres culturas dejaron su ____.', 'legado', 'Três culturas deixaram o seu legado.', 'pp'),
        x('Protegen los ____ del pasado.', 'legados', 'Protegem os legados do passado.'),
      ],
    }),
    s('laberinto', 'noun', {
      definition: 'lugar con muchos caminos donde es fácil perderse',
      definitionPt: 'lugar com muitos caminhos onde é fácil se perder',
      translationPt: 'labirinto', english: 'maze, labyrinth', gender: 'm', topics: ['places'],
      examples: [
        x('El centro es un ____ de piedra.', 'laberinto', 'O centro é um labirinto de pedra.'),
        x('Nos perdimos en el ____.', 'laberinto', 'Nós nos perdemos no labirinto.', 'pp'),
        x('Dibuja ____ para niños.', 'laberintos', 'Desenha labirintos para crianças.'),
      ],
    }),
    s('callejón', 'noun', {
      definition: 'calle muy estrecha entre edificios',
      definitionPt: 'rua muito estreita entre prédios',
      translationPt: 'beco, viela', english: 'alley', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ termina en un patio.', 'callejón', 'O beco termina num pátio.'),
        x('En ese ____ venden mazapán.', 'callejón', 'Nesse beco vendem marzipã.'),
        x('Los ____ huelen a flores.', 'callejones', 'Os becos cheiram a flores.'),
      ],
    }),
    s('obstinado', 'adjective', {
      definition: 'que no cambia de idea aunque le den razones',
      definitionPt: 'que não muda de ideia mesmo que lhe deem razões',
      translationPt: 'obstinado, teimoso', english: 'obstinate', topics: ['people'],
      synonyms: { terco: 'teimoso' }, antonym: ['flexible', 'flexível'],
      examples: [
        x('Es ____ como una mula.', 'obstinado', 'É teimoso como uma mula.'),
        x('Su ____ defensa lo salvó.', 'obstinada', 'A sua obstinada defesa o salvou.', 'pp'),
        x('Son ____, pero buenos.', 'obstinados', 'São obstinados, mas bons.'),
      ],
    }),
    s('aferrarse', 'verb', {
      definition: 'agarrarse muy fuerte a algo o a una idea',
      definitionPt: 'segurar-se muito forte em algo ou numa ideia',
      translationPt: 'agarrar-se, apegar-se', english: 'to cling', topics: ['actions', 'feelings'],
      antonym: ['soltarse', 'soltar-se'],
      examples: [
        x('Se ____ a la cuerda.', 'aferró', 'Agarrou-se à corda.', 'pp'),
        x('No sirve ____ al pasado.', 'aferrarse', 'Não adianta se apegar ao passado.'),
        x('Se ____ a una esperanza.', 'aferran', 'Agarram-se a uma esperança.'),
      ],
    }),
    s('culminar', 'verb', {
      definition: 'llegar al punto más alto o al final',
      definitionPt: 'chegar ao ponto mais alto ou ao final',
      translationPt: 'culminar, concluir', english: 'to culminate', topics: ['time', 'actions'],
      synonyms: { terminar: 'terminar' }, antonym: ['empezar', 'começar'],
      examples: [
        x('La fiesta ____ con fuegos.', 'culmina', 'A festa culmina com fogos.'),
        x('Su carrera ____ en Toledo.', 'culminó', 'A carreira dele culminou em Toledo.', 'pp'),
        x('Quiere ____ el viaje a pie.', 'culminar', 'Quer concluir a viagem a pé.', 'inf'),
      ],
    }),
    s('medieval', 'adjective', {
      definition: 'de la época de los castillos y los caballeros',
      definitionPt: 'da época dos castelos e dos cavaleiros',
      translationPt: 'medieval', english: 'medieval', topics: ['time'],
      examples: [
        x('Es una ciudad ____.', 'medieval', 'É uma cidade medieval.'),
        x('Montan un mercado ____ en junio.', 'medieval', 'Montam um mercado medieval em junho.'),
        x('Restauran puertas ____.', 'medievales', 'Restauram portões medievais.'),
      ],
    }),
    s('armadura', 'noun', {
      definition: 'ropa de metal para protegerse en la guerra',
      definitionPt: 'roupa de metal para se proteger na guerra',
      translationPt: 'armadura', english: 'armor', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ pesa treinta kilos.', 'armadura', 'A armadura pesa trinta quilos.'),
        x('El humor es su ____.', 'armadura', 'O humor é a armadura dele.'),
        x('Hacían ____ para reyes.', 'armaduras', 'Faziam armaduras para reis.', 'im'),
      ],
    }),
    s('guerrero', 'noun', {
      definition: 'persona que lucha en la guerra',
      definitionPt: 'pessoa que luta na guerra',
      translationPt: 'guerreiro', english: 'warrior', gender: 'm', topics: ['people'],
      examples: [
        x('Un ____ cansado pidió agua.', 'guerrero', 'Um guerreiro cansado pediu água.', 'pp'),
        x('Mi abuela es una ____.', 'guerrera', 'Minha avó é uma guerreira.', 'p', { wrong: ['vendedora', 'sobrina', 'escritora'] }),
        x('Los ____ cantaban antes de salir.', 'guerreros', 'Os guerreiros cantavam antes de partir.', 'im'),
      ],
    }),
    s('ideología', 'noun', {
      definition: 'conjunto de ideas sobre política o sociedad',
      definitionPt: 'conjunto de ideias sobre política ou sociedade',
      translationPt: 'ideologia', english: 'ideology', gender: 'f', topics: ['communication'],
      examples: [
        x('No comparto su ____.', 'ideología', 'Não compartilho da ideologia dele.'),
        x('Las ____ cambian con los años.', 'ideologías', 'As ideologias mudam com os anos.'),
        x('En la mesa no hay ____, hay croquetas.', 'ideología', 'Na mesa não há ideologia, há croquetes.'),
      ],
    }),
    s('castigo', 'noun', {
      definition: 'cosa mala que se da a quien hizo algo mal',
      definitionPt: 'coisa ruim que se dá a quem fez algo errado',
      translationPt: 'castigo', english: 'punishment', gender: 'm', topics: ['actions'],
      antonym: ['premio', 'prêmio'],
      examples: [
        x('Su ____ fue lavar los platos.', 'castigo', 'O castigo dele foi lavar a louça.', 'pp'),
        x('Se fue a la cama sin ____.', 'castigo', 'Foi para a cama sem castigo.', 'pp'),
        x('Los ____ duros no enseñan.', 'castigos', 'Os castigos duros não ensinam.'),
      ],
    }),
    s('locutor', 'noun', {
      definition: 'persona que habla en la radio',
      definitionPt: 'pessoa que fala no rádio',
      translationPt: 'locutor', english: 'radio announcer', gender: 'm', topics: ['work', 'music'],
      examples: [
        x('El ____ tiene voz de terciopelo.', 'locutor', 'O locutor tem voz de veludo.'),
        x('La ____ leyó el Quijote entero.', 'locutora', 'A locutora leu o Quixote inteiro.', 'pp', { wrong: ['escritora', 'vecina', 'profesora'] }),
        x('Buscan ____ nocturnos.', 'locutores', 'Procuram locutores noturnos.'),
      ],
    }),
    s('invencible', 'adjective', {
      definition: 'que nadie puede ganar',
      definitionPt: 'que ninguém pode vencer',
      translationPt: 'invencível', english: 'invincible', topics: ['people', 'descriptions'],
      examples: [
        x('Con esa espada se creía ____.', 'invencible', 'Com essa espada ele se achava invencível.', 'im'),
        x('Mi abuela es ____ a las cartas.', 'invencible', 'Minha avó é invencível nas cartas.'),
        x('Parecían ____ hasta ayer.', 'invencibles', 'Pareciam invencíveis até ontem.', 'im'),
      ],
    }),
    s('fidelidad', 'noun', {
      definition: 'cualidad de quien no abandona ni engaña',
      definitionPt: 'qualidade de quem não abandona nem engana',
      translationPt: 'fidelidade', english: 'faithfulness, loyalty', gender: 'f', topics: ['people', 'feelings'],
      synonyms: { lealtad: 'lealdade' }, antonym: ['traición', 'traição'],
      examples: [
        x('Admiro la ____ de Sancho.', 'fidelidad', 'Admiro a fidelidade de Sancho.'),
        x('La tienda premia la ____.', 'fidelidad', 'A loja premia a fidelidade.'),
        x('Prometió ____ a su dama.', 'fidelidad', 'Prometeu fidelidade à sua dama.', 'pp'),
      ],
    }),
    s('mención', 'noun', {
      definition: 'acción de nombrar algo o a alguien',
      definitionPt: 'ação de nomear algo ou alguém',
      translationPt: 'menção', english: 'mention', gender: 'f', topics: ['communication'],
      examples: [
        x('Recibió una ____ de honor.', 'mención', 'Recebeu uma menção honrosa.', 'pp'),
        x('No hizo ____ de la deuda.', 'mención', 'Não fez menção à dívida.', 'pp'),
        x('Tengo cien ____ en la red.', 'menciones', 'Tenho cem menções na rede.'),
      ],
    }),
    s('generosidad', 'noun', {
      definition: 'cualidad de quien da sin esperar nada',
      definitionPt: 'qualidade de quem dá sem esperar nada',
      translationPt: 'generosidade', english: 'generosity', gender: 'f', topics: ['people'],
      antonym: ['egoísmo', 'egoísmo'],
      examples: [
        x('Nos abrumó su ____.', 'generosidad', 'A generosidade dela nos deixou sem palavras.', 'pp'),
        x('La ____ no se cuenta.', 'generosidad', 'A generosidade não se conta.'),
        x('Gracias a la ____ del pueblo, comimos.', 'generosidad', 'Graças à generosidade do povo, comemos.', 'pp'),
      ],
    }),
    s('vagar', 'verb', {
      definition: 'andar sin rumbo',
      definitionPt: 'andar sem rumo',
      translationPt: 'vagar, perambular', english: 'to wander', topics: ['actions'],
      examples: [
        x('____ por la ciudad de noche.', 'Vagamos', 'Vagamos pela cidade à noite.', 'pp'),
        x('Me gusta ____ sin mapa.', 'vagar', 'Gosto de vagar sem mapa.'),
        x('Un perro ____ entre las mesas.', 'vagaba', 'Um cachorro vagava entre as mesas.', 'im'),
      ],
    }),
    s('vagabundo', 'noun', {
      definition: 'persona que va de un lugar a otro sin casa',
      definitionPt: 'pessoa que vai de um lugar a outro sem casa',
      translationPt: 'andarilho, sem-teto', english: 'vagabond, drifter', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ recitaba versos.', 'vagabundo', 'O andarilho recitava versos.', 'im'),
        x('Dos ____ compartían la manta.', 'vagabundos', 'Dois andarilhos dividiam o cobertor.', 'im'),
        x('Se hizo ____ por elección.', 'vagabundo', 'Virou andarilho por escolha.', 'pp'),
      ],
    }),
    s('destacado', 'adjective', {
      definition: 'muy importante o que se nota más que otros',
      definitionPt: 'muito importante ou que se nota mais que os outros',
      translationPt: 'destacado, de destaque', english: 'outstanding, prominent', topics: ['descriptions', 'people'],
      examples: [
        x('Es una pintora ____.', 'destacada', 'É uma pintora de destaque.'),
        x('Tuvo un papel ____.', 'destacado', 'Teve um papel de destaque.', 'pp'),
        x('Leyó los párrafos ____.', 'destacados', 'Leu os parágrafos destacados.', 'pp'),
      ],
    }),
    s('narración', 'noun', {
      definition: 'acción de contar una historia, o la historia misma',
      definitionPt: 'ação de contar uma história, ou a própria história',
      translationPt: 'narração', english: 'narration, story', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ empieza en un lugar sin nombre.', 'narración', 'A narração começa num lugar sem nome.'),
        x('Su ____ nos tuvo despiertos.', 'narración', 'A narração dele nos manteve acordados.', 'pp'),
        x('Graba ____ para ciegos.', 'narraciones', 'Grava narrações para cegos.'),
      ],
    }),
    s('criado', 'noun', {
      definition: 'persona que servía en una casa',
      definitionPt: 'pessoa que servia numa casa',
      translationPt: 'criado', english: 'servant', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ sabía más que el duque.', 'criado', 'O criado sabia mais que o duque.', 'im'),
        x('La ____ escondió la carta.', 'criada', 'A criada escondeu a carta.', 'pp', { wrong: ['abogada', 'bailarina', 'enfermera'] }),
        x('Los ____ comían en la cocina.', 'criados', 'Os criados comiam na cozinha.', 'im'),
      ],
    }),
    s('mártir', 'noun', {
      definition: 'persona que muere o sufre por sus ideas o su fe',
      definitionPt: 'pessoa que morre ou sofre pelas suas ideias ou fé',
      translationPt: 'mártir', english: 'martyr', gender: 'm', topics: ['people'],
      examples: [
        x('La iglesia recuerda a un ____.', 'mártir', 'A igreja lembra um mártir.'),
        x('No te hagas el ____.', 'mártir', 'Não se faça de mártir.', 'i'),
        x('Los ____ tienen una calle.', 'mártires', 'Os mártires têm uma rua.'),
      ],
    }),
    s('devorar', 'verb', {
      definition: 'comer con muchas ganas; también, leer muy rápido',
      definitionPt: 'comer com muita vontade; também, ler muito rápido',
      translationPt: 'devorar', english: 'to devour', topics: ['actions', 'food'],
      examples: [
        x('____ el libro en una noche.', 'Devoró', 'Devorou o livro em uma noite.', 'pp'),
        x('Los lobos ____ a su presa.', 'devoran', 'Os lobos devoram a presa.'),
        x('Van a ____ ese mazapán.', 'devorar', 'Vão devorar esse marzipã.', 'inf'),
      ],
    }),
    s('arrebatar', 'verb', {
      definition: 'quitar algo con fuerza y rapidez',
      definitionPt: 'tirar algo com força e rapidez',
      translationPt: 'arrebatar, tomar', english: 'to snatch', topics: ['actions'],
      examples: [
        x('Le ____ la espada.', 'arrebataron', 'Tomaram a espada dele.', 'pp'),
        x('El viento me ____ el sombrero.', 'arrebató', 'O vento me arrancou o chapéu.', 'pp'),
        x('Nadie te puede ____ lo aprendido.', 'arrebatar', 'Ninguém pode tirar de você o que aprendeu.', 'inf'),
      ],
    }),
    s('ficticio', 'adjective', {
      definition: 'inventado, que no existe de verdad',
      definitionPt: 'inventado, que não existe de verdade',
      translationPt: 'fictício', english: 'fictional', topics: ['descriptions'],
      antonym: ['real', 'real'],
      examples: [
        x('El pueblo es ____, pero todos lo buscan.', 'ficticio', 'A cidadezinha é fictícia, mas todos a procuram.'),
        x('Usó un nombre ____.', 'ficticio', 'Usou um nome fictício.', 'pp'),
        x('Son personajes ____.', 'ficticios', 'São personagens fictícios.'),
      ],
    }),
    s('forjar', 'verb', {
      definition: 'dar forma al metal con calor y golpes; también, crear con esfuerzo',
      definitionPt: 'dar forma ao metal com calor e batidas; também, criar com esforço',
      translationPt: 'forjar', english: 'to forge', topics: ['actions', 'work'],
      examples: [
        x('Aquí ____ espadas desde hace siglos.', 'forjan', 'Aqui forjam espadas há séculos.'),
        x('____ su carácter en el mar.', 'Forjó', 'Forjou o caráter no mar.', 'pp'),
        x('Aprendió a ____ con su padre.', 'forjar', 'Aprendeu a forjar com o pai.', 'pp'),
      ],
    }),
    s('prólogo', 'noun', {
      definition: 'texto que va antes del comienzo de un libro',
      definitionPt: 'texto que vem antes do começo de um livro',
      translationPt: 'prólogo', english: 'prologue', gender: 'm', topics: ['communication'],
      antonym: ['epílogo', 'epílogo'],
      examples: [
        x('Nadie lee el ____.', 'prólogo', 'Ninguém lê o prólogo.'),
        x('El ____ es más divertido que la novela.', 'prólogo', 'O prólogo é mais divertido que o romance.'),
        x('Escribe ____ por encargo.', 'prólogos', 'Escreve prólogos por encomenda.'),
      ],
    }),
    s('desenlace', 'noun', {
      definition: 'final de una historia',
      definitionPt: 'final de uma história',
      translationPt: 'desfecho', english: 'outcome, ending', gender: 'm', topics: ['time', 'hobbies'],
      antonym: ['inicio', 'início'],
      examples: [
        x('El ____ nadie lo esperaba.', 'desenlace', 'O desfecho ninguém esperava.', 'im'),
        x('Fue un ____ feliz.', 'desenlace', 'Foi um desfecho feliz.', 'pp'),
        x('Escribió dos ____ distintos.', 'desenlaces', 'Escreveu dois desfechos diferentes.', 'pp'),
      ],
    }),
    s('inmortalidad', 'noun', {
      definition: 'vida o fama que no acaba nunca',
      definitionPt: 'vida ou fama que não acaba nunca',
      translationPt: 'imortalidade', english: 'immortality', gender: 'f', topics: ['time', 'people'],
      examples: [
        x('Cervantes logró la ____ pobre.', 'inmortalidad', 'Cervantes alcançou a imortalidade pobre.', 'pp'),
        x('Los alquimistas buscaban la ____.', 'inmortalidad', 'Os alquimistas buscavam a imortalidade.', 'im'),
        x('La ____ cabe en un libro.', 'inmortalidad', 'A imortalidade cabe num livro.'),
      ],
    }),
    s('artesanía', 'noun', {
      definition: 'trabajo hecho a mano, o los objetos que salen de él',
      definitionPt: 'trabalho feito à mão, ou os objetos que saem dele',
      translationPt: 'artesanato', english: 'crafts, handicraft', gender: 'f', topics: ['hobbies', 'work'],
      examples: [
        x('Vive de la ____.', 'artesanía', 'Vive do artesanato.'),
        x('Compré ____ de la zona.', 'artesanía', 'Comprei artesanato da região.', 'pp'),
        x('La ____ exige paciencia.', 'artesanía', 'O artesanato exige paciência.'),
      ],
    }),
    s('insensato', 'adjective', {
      definition: 'que actúa sin pensar en el peligro',
      definitionPt: 'que age sem pensar no perigo',
      translationPt: 'insensato', english: 'foolish, reckless', topics: ['people'],
      antonym: ['prudente', 'prudente'],
      examples: [
        x('Fue un plan ____ y hermoso.', 'insensato', 'Foi um plano insensato e bonito.', 'pp'),
        x('¡Qué idea tan ____!', 'insensata', 'Que ideia mais insensata!'),
        x('Los ____ nadan aquí en enero.', 'insensatos', 'Os insensatos nadam aqui em janeiro.'),
      ],
    }),
    s('soñador', 'adjective', {
      definition: 'que imagina mucho y cree que todo es posible',
      definitionPt: 'que imagina muito e acredita que tudo é possível',
      translationPt: 'sonhador', english: 'dreamy, dreamer', topics: ['people'],
      antonym: ['realista', 'realista'],
      examples: [
        x('Mi hijo es muy ____.', 'soñador', 'Meu filho é muito sonhador.'),
        x('Tiene una mirada ____.', 'soñadora', 'Tem um olhar sonhador.'),
        x('Los pueblos necesitan gente ____.', 'soñadora', 'Os povos precisam de gente sonhadora.'),
      ],
    }),
    s('virtud', 'noun', {
      definition: 'buena cualidad de una persona',
      definitionPt: 'boa qualidade de uma pessoa',
      translationPt: 'virtude', english: 'virtue', gender: 'f', topics: ['people'],
      antonym: ['defecto', 'defeito'],
      examples: [
        x('La paciencia es una ____.', 'virtud', 'A paciência é uma virtude.'),
        x('Tiene la ____ de escuchar.', 'virtud', 'Tem a virtude de escutar.'),
        x('Sus ____ superan sus manías.', 'virtudes', 'As virtudes dela superam as manias.'),
      ],
    }),
    s('admirador', 'noun', {
      definition: 'persona que siente mucho respeto y cariño por otra o por su obra',
      definitionPt: 'pessoa que sente muito respeito e carinho por outra ou pela sua obra',
      translationPt: 'admirador', english: 'admirer, fan', gender: 'm', topics: ['people', 'feelings'],
      examples: [
        x('Recibe flores de un ____.', 'admirador', 'Recebe flores de um admirador.'),
        x('Soy una gran ____ de Cervantes.', 'admiradora', 'Sou uma grande admiradora de Cervantes.', 'p', { wrong: ['cocinera', 'abogada', 'bailarina'] }),
        x('Los ____ duermen en la puerta.', 'admiradores', 'Os admiradores dormem na porta.'),
      ],
    }),
  ],
  ...toledoTalk,
}
