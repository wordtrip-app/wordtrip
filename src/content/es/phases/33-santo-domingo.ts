import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { santoDomingoTalk } from '../phrases/b1-santo-domingo.ts'

// City 33: Santo Domingo. The first cathedral in the Americas: faith, empires and five centuries of
// history.

const s = spanishSense('B1')

export const phase33: Phase = {
  id: 'es:b1:09',
  number: 33,
  cefr: 'B1',
  city: 'Santo Domingo',
  region: 'República Dominicana',
  arrival: 'Na Zona Colonial ficam a primeira catedral, a primeira universidade e a primeira rua calçada das Américas. O sino toca, os dominós batem na mesa e cinco séculos de história cabem numa caminhada depois do almoço.',
  senses: [
    s('catedral', 'noun', {
      definition: 'iglesia principal de una ciudad',
      definitionPt: 'igreja principal de uma cidade',
      translationPt: 'catedral', english: 'cathedral', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ es de 1540.', 'catedral', 'A catedral é de 1540.'),
        x('Las ____ siempre están frescas.', 'catedrales', 'As catedrais estão sempre frescas.'),
        x('Se casaron en la ____.', 'catedral', 'Casaram-se na catedral.', 'pp'),
      ],
    }),
    s('movimiento', 'noun', {
      definition: 'acción de cambiar de lugar; también, grupo con las mismas ideas',
      definitionPt: 'ação de mudar de lugar; também, grupo com as mesmas ideias',
      translationPt: 'movimento', english: 'movement', gender: 'm', topics: ['actions', 'people'],
      examples: [
        x('La plaza está llena de ____.', 'movimiento', 'A praça está cheia de movimento.'),
        x('Un ____ de monjes defendió a los indígenas.', 'movimiento', 'Um movimento de monges defendeu os indígenas.', 'pp'),
        x('Hace ____ muy lentos.', 'movimientos', 'Faz movimentos muito lentos.'),
      ],
    }),
    s('descubrimiento', 'noun', {
      definition: 'acción de encontrar algo que nadie conocía',
      definitionPt: 'ação de encontrar algo que ninguém conhecia',
      translationPt: 'descoberta', english: 'discovery', gender: 'm', topics: ['work'],
      examples: [
        x('Fue un ____ por error.', 'descubrimiento', 'Foi uma descoberta por engano.', 'pp'),
        x('Los ____ cambian los libros.', 'descubrimientos', 'As descobertas mudam os livros.'),
        x('Este bar fue mi gran ____.', 'descubrimiento', 'Este bar foi a minha grande descoberta.', 'pp'),
      ],
    }),
    s('época', 'noun', {
      definition: 'periodo de la historia o del año',
      definitionPt: 'período da história ou do ano',
      translationPt: 'época', english: 'era, time', gender: 'f', topics: ['time'],
      examples: [
        x('En aquella ____ no había luz.', 'época', 'Naquela época não havia luz.', 'im'),
        x('Es ____ de lluvias.', 'época', 'É época de chuvas.'),
        x('Cada ____ tiene sus modas.', 'época', 'Cada época tem as suas modas.'),
      ],
    }),
    s('colonia', 'noun', {
      definition: 'territorio que manda otro país; también, perfume',
      definitionPt: 'território governado por outro país; também, perfume',
      translationPt: 'colônia', english: 'colony; cologne', gender: 'f', topics: ['places'],
      examples: [
        x('La isla fue ____ de España.', 'colonia', 'A ilha foi colônia da Espanha.', 'pp'),
        x('Las ____ pagaban impuestos.', 'colonias', 'As colônias pagavam impostos.', 'im'),
        x('Mi abuelo se pone mucha ____.', 'colonia', 'Meu avô passa muita colônia.'),
      ],
      note: 'No México, colonia também é "bairro".',
    }),
    s('imperio', 'noun', {
      definition: 'muchos territorios que obedecen a una sola persona',
      definitionPt: 'muitos territórios que obedecem a uma só pessoa',
      translationPt: 'império', english: 'empire', gender: 'm', topics: ['places', 'people'],
      examples: [
        x('El ____ creció muy rápido.', 'imperio', 'O império cresceu muito rápido.', 'pp'),
        x('Todos los ____ terminan.', 'imperios', 'Todos os impérios terminam.'),
        x('Creó un ____ de zapatos.', 'imperio', 'Criou um império de sapatos.', 'pp'),
      ],
    }),
    s('emperador', 'noun', {
      definition: 'hombre que manda en muchos países o territorios',
      definitionPt: 'homem que comanda muitos países ou territórios',
      translationPt: 'imperador', english: 'emperor', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ nunca vio la isla.', 'emperador', 'O imperador nunca viu a ilha.', 'pp'),
        x('Los ____ romanos tenían leones.', 'emperadores', 'Os imperadores romanos tinham leões.', 'im'),
        x('Mi gato vive como un ____.', 'emperador', 'Meu gato vive como um imperador.'),
      ],
    }),
    s('esclavo', 'noun', {
      definition: 'persona sin libertad que tenía un dueño',
      definitionPt: 'pessoa sem liberdade que tinha um dono',
      translationPt: 'escravo', english: 'slave', gender: 'm', topics: ['people'],
      examples: [
        x('Los ____ trabajaban en el azúcar.', 'esclavos', 'Os escravos trabalhavam no açúcar.', 'im'),
        x('Un ____ escapó a la montaña.', 'esclavo', 'Um escravo fugiu para a montanha.', 'pp'),
        x('No soy ____ del reloj.', 'esclavo', 'Não sou escravo do relógio.'),
      ],
    }),
    s('reino', 'noun', {
      definition: 'país que tiene un rey',
      definitionPt: 'país que tem um rei',
      translationPt: 'reino', english: 'kingdom', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ de Castilla pagó el viaje.', 'reino', 'O reino de Castela pagou a viagem.', 'pp'),
        x('Los dos ____ se unieron.', 'reinos', 'Os dois reinos se uniram.', 'pp'),
        x('En su ____ nadie trabaja los lunes.', 'reino', 'No reino dele ninguém trabalha às segundas.'),
      ],
    }),
    s('corona', 'noun', {
      definition: 'lo que lleva un rey en la cabeza',
      definitionPt: 'o que um rei usa na cabeça',
      translationPt: 'coroa', english: 'crown', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ pesa más de un kilo.', 'corona', 'A coroa pesa mais de um quilo.'),
        x('Las niñas hacen ____ de flores.', 'coronas', 'As meninas fazem coroas de flores.'),
        x('Vendió la ____ para comprar barcos.', 'corona', 'Vendeu a coroa para comprar navios.', 'pp'),
      ],
      note: 'Falso amigo: a mulher mais velha, "coroa", não se diz assim em espanhol.',
    }),
    s('sacerdote', 'noun', {
      definition: 'hombre que da la misa',
      definitionPt: 'homem que reza a missa',
      translationPt: 'padre, sacerdote', english: 'priest', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ conoce a todo el barrio.', 'sacerdote', 'O padre conhece o bairro todo.'),
        x('Los ____ mayas miraban las estrellas.', 'sacerdotes', 'Os sacerdotes maias olhavam as estrelas.', 'im'),
        x('Habló con el ____ antes de la boda.', 'sacerdote', 'Conversou com o padre antes do casamento.', 'pp'),
      ],
      note: 'O padre no dia a dia é el cura ou el padre; o sentido certo de padre vem do contexto (pai).',
    }),
    s('obispo', 'noun', {
      definition: 'religioso que manda en las iglesias de una zona',
      definitionPt: 'religioso que comanda as igrejas de uma região',
      translationPt: 'bispo', english: 'bishop', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ llega el domingo.', 'obispo', 'O bispo chega no domingo.'),
        x('Los ____ viajaron a Roma.', 'obispos', 'Os bispos viajaram a Roma.', 'pp'),
        x('Su tío es ____.', 'obispo', 'O tio dele é bispo.'),
      ],
    }),
    s('papa', 'noun', {
      definition: 'jefe de la Iglesia católica, que vive en Roma',
      definitionPt: 'chefe da Igreja católica, que mora em Roma',
      translationPt: 'papa', english: 'pope', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ visitó la isla en 1979.', 'papa', 'O papa visitou a ilha em 1979.', 'pp'),
        x('El nuevo ____ saludó desde el balcón.', 'papa', 'O novo papa acenou da sacada.', 'pp'),
        x('Hubo dos ____ al mismo tiempo.', 'papas', 'Houve dois papas ao mesmo tempo.', 'pp'),
      ],
      note: 'Três palavras: el papa (o papa), la papa (a batata) e papá (papai).',
    }),
    s('santo', 'noun', {
      definition: 'persona muy buena que la Iglesia recuerda',
      definitionPt: 'pessoa muito boa que a Igreja recorda',
      translationPt: 'santo', english: 'saint', gender: 'm', topics: ['people'],
      examples: [
        x('Cada pueblo tiene su ____.', 'santo', 'Cada cidade tem o seu santo.'),
        x('Mi abuela habla con los ____.', 'santos', 'Minha avó conversa com os santos.'),
        x('Tu paciencia es de ____.', 'santo', 'Sua paciência é de santo.'),
      ],
    }),
    s('ángel', 'noun', {
      definition: 'ser con alas que vive en el cielo',
      definitionPt: 'ser com asas que vive no céu',
      translationPt: 'anjo', english: 'angel', gender: 'm', topics: ['people'],
      examples: [
        x('Hay un ____ de piedra en la puerta.', 'ángel', 'Tem um anjo de pedra na porta.'),
        x('Los ____ del techo tienen cara de niño.', 'ángeles', 'Os anjos do teto têm cara de menino.'),
        x('Eres un ____, gracias.', 'ángel', 'Você é um anjo, obrigado.'),
      ],
    }),
    s('milagro', 'noun', {
      definition: 'algo muy bueno que parece imposible',
      definitionPt: 'algo muito bom que parece impossível',
      translationPt: 'milagre', english: 'miracle', gender: 'm', topics: ['feelings'],
      examples: [
        x('Es un ____ que estés aquí.', 'milagro', 'É um milagre você estar aqui.'),
        x('Llegamos a tiempo de ____.', 'milagro', 'Chegamos a tempo por milagre.', 'pp'),
        x('No hago ____.', 'milagros', 'Não faço milagres.'),
      ],
    }),
    s('pecado', 'noun', {
      definition: 'acción mala para una religión',
      definitionPt: 'ação má para uma religião',
      translationPt: 'pecado', english: 'sin', gender: 'm', topics: ['people'],
      examples: [
        x('Comer chocolate no es ____.', 'pecado', 'Comer chocolate não é pecado.'),
        x('Le contó sus ____ al cura.', 'pecados', 'Contou os pecados ao padre.', 'pp'),
        x('Es un ____ tirar comida.', 'pecado', 'É um pecado jogar comida fora.'),
      ],
    }),
    s('oración', 'noun', {
      definition: 'palabras que decimos a Dios; también, frase completa',
      definitionPt: 'palavras que dizemos a Deus; também, frase completa',
      translationPt: 'oração', english: 'prayer; sentence', gender: 'f', topics: ['communication'],
      examples: [
        x('Dice una ____ antes de comer.', 'oración', 'Faz uma oração antes de comer.'),
        x('Las ____ empiezan a las seis.', 'oraciones', 'As orações começam às seis.'),
        x('Escribe una ____ con este verbo.', 'oración', 'Escreva uma oração com este verbo.', 'i'),
      ],
    }),
    s('infierno', 'noun', {
      definition: 'lugar de castigo, con fuego, según algunas religiones',
      definitionPt: 'lugar de castigo, com fogo, segundo algumas religiões',
      translationPt: 'inferno', english: 'hell', gender: 'm', topics: ['people'],
      antonym: ['cielo', 'céu'],
      examples: [
        x('La pintura muestra el ____.', 'infierno', 'A pintura mostra o inferno.'),
        x('En agosto esto es un ____.', 'infierno', 'Em agosto isto é um inferno.'),
        x('Vivió dos ____ en la guerra.', 'infiernos', 'Viveu dois infernos na guerra.', 'pp'),
      ],
    }),
    s('cruz', 'noun', {
      definition: 'figura de dos líneas que se cortan, como la de Jesús',
      definitionPt: 'figura de duas linhas que se cortam, como a de Jesus',
      translationPt: 'cruz', english: 'cross', gender: 'f', topics: ['people'],
      examples: [
        x('Lleva una ____ en el cuello.', 'cruz', 'Usa uma cruz no pescoço.'),
        x('Las ____ marcan el camino.', 'cruces', 'As cruzes marcam o caminho.'),
        x('Hay una ____ en lo alto de la colina.', 'cruz', 'Tem uma cruz no alto da colina.'),
      ],
    }),
    s('convento', 'noun', {
      definition: 'casa donde viven monjas o religiosos',
      definitionPt: 'casa onde vivem freiras ou religiosos',
      translationPt: 'convento', english: 'convent', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ ahora es un hotel.', 'convento', 'O convento agora é um hotel.'),
        x('Las monjas del ____ hacen dulces.', 'convento', 'As freiras do convento fazem doces.'),
        x('Visitamos dos ____ en un día.', 'conventos', 'Visitamos dois conventos em um dia.', 'pp'),
      ],
    }),
    s('misa', 'noun', {
      definition: 'ceremonia de la iglesia los domingos',
      definitionPt: 'cerimônia da igreja aos domingos',
      translationPt: 'missa', english: 'mass', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ es a las siete.', 'misa', 'A missa é às sete.'),
        x('Van a ____ todos los domingos.', 'misa', 'Vão à missa todos os domingos.'),
        x('Hoy hay tres ____.', 'misas', 'Hoje tem três missas.'),
      ],
    }),
    s('bendición', 'noun', {
      definition: 'palabras para pedir algo bueno para alguien',
      definitionPt: 'palavras para pedir algo bom para alguém',
      translationPt: 'bênção', english: 'blessing', gender: 'f', topics: ['people'],
      examples: [
        x('____, abuela.', 'Bendición', 'A bênção, vó.'),
        x('La lluvia fue una ____.', 'bendición', 'A chuva foi uma bênção.', 'pp'),
        x('Los novios recibieron muchas ____.', 'bendiciones', 'Os noivos receberam muitas bênçãos.', 'pp'),
      ],
      note: 'No Caribe se pede a bênção como no Nordeste: ¡Bendición! — Dios te bendiga.',
    }),
    s('diablo', 'noun', {
      definition: 'ser malo que vive en el lugar del fuego',
      definitionPt: 'ser mau que vive no lugar do fogo',
      translationPt: 'diabo', english: 'devil', gender: 'm', topics: ['people'],
      synonyms: { demonio: 'demônio' },
      examples: [
        x('El ____ sabe más por viejo.', 'diablo', 'O diabo sabe mais por ser velho.'),
        x('Se disfrazan de ____ en febrero.', 'diablos', 'Fantasiam-se de diabos em fevereiro.'),
        x('¿Qué ____ es esto?', 'diablos', 'Que diabos é isto?'),
      ],
      note: 'O ditado completo: más sabe el diablo por viejo que por diablo.',
    }),
    s('antigüedad', 'noun', {
      definition: 'objeto muy viejo y valioso; también, tiempo muy lejano',
      definitionPt: 'objeto muito velho e valioso; também, tempo muito distante',
      translationPt: 'antiguidade', english: 'antique; antiquity', gender: 'f', topics: ['time', 'money'],
      examples: [
        x('Vende ____ en el mercado.', 'antigüedades', 'Vende antiguidades na feira.'),
        x('En la ____ creían en muchos dioses.', 'Antigüedad', 'Na Antiguidade acreditavam em muitos deuses.', 'im'),
        x('Esta silla es una ____.', 'antigüedad', 'Esta cadeira é uma antiguidade.'),
      ],
    }),
    s('patrimonio', 'noun', {
      definition: 'bienes y cosas importantes de una persona o de un pueblo',
      definitionPt: 'bens e coisas importantes de uma pessoa ou de um povo',
      translationPt: 'patrimônio', english: 'heritage', gender: 'm', topics: ['people'],
      examples: [
        x('La zona es ____ de la humanidad.', 'patrimonio', 'A área é patrimônio da humanidade.'),
        x('Perdió todo su ____.', 'patrimonio', 'Perdeu todo o patrimônio dele.', 'pp'),
        x('Cuidamos nuestro ____.', 'patrimonio', 'Cuidamos do nosso patrimônio.'),
      ],
    }),
    s('archivo', 'noun', {
      definition: 'lugar donde se guardan documentos; también, documento de ordenador',
      definitionPt: 'lugar onde se guardam documentos; também, documento de computador',
      translationPt: 'arquivo', english: 'archive; file', gender: 'm', topics: ['work'],
      examples: [
        x('Las cartas están en el ____.', 'archivo', 'As cartas estão no arquivo.'),
        x('Borré el ____ sin querer.', 'archivo', 'Apaguei o arquivo sem querer.', 'pp'),
        x('Los ____ pesan demasiado.', 'archivos', 'Os arquivos são pesados demais.'),
      ],
    }),
    s('monje', 'noun', {
      definition: 'hombre religioso que vive con otros, lejos del mundo',
      definitionPt: 'homem religioso que vive com outros, longe do mundo',
      translationPt: 'monge', english: 'monk', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ copiaba libros a mano.', 'monje', 'O monge copiava livros à mão.', 'im'),
        x('Los ____ hacen queso y cerveza.', 'monjes', 'Os monges fazem queijo e cerveja.'),
        x('Vive como un ____.', 'monje', 'Vive como um monge.'),
      ],
    }),
    s('caballero', 'noun', {
      definition: 'hombre educado; en otro tiempo, soldado a caballo',
      definitionPt: 'homem educado; em outro tempo, soldado a cavalo',
      translationPt: 'cavalheiro; cavaleiro', english: 'gentleman; knight', gender: 'm', topics: ['people'],
      examples: [
        x('Es todo un ____.', 'caballero', 'É um perfeito cavalheiro.'),
        x('Damas y ____, bienvenidos.', 'caballeros', 'Senhoras e senhores, bem-vindos.'),
        x('El ____ perdió su caballo.', 'caballero', 'O cavaleiro perdeu o cavalo.', 'pp'),
      ],
      note: 'Nas portas de banheiro: Damas / Caballeros.',
    }),
    s('fundación', 'noun', {
      definition: 'acto de crear una ciudad o institución; organización sin fines de lucro',
      definitionPt: 'ato de criar uma cidade ou instituição; organização sem fins lucrativos',
      translationPt: 'fundação', english: 'founding; foundation', gender: 'f', topics: ['work'],
      examples: [
        x('Celebran la ____ de la ciudad.', 'fundación', 'Comemoram a fundação da cidade.'),
        x('Trabajo en una ____ para niños.', 'fundación', 'Trabalho em uma fundação para crianças.'),
        x('Las ____ ayudan a los hospitales.', 'fundaciones', 'As fundações ajudam os hospitais.'),
      ],
    }),
    s('existencia', 'noun', {
      definition: 'hecho de existir; vida',
      definitionPt: 'fato de existir; vida',
      translationPt: 'existência', english: 'existence', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Nadie sabía de su ____.', 'existencia', 'Ninguém sabia da existência dele.', 'im'),
        x('Duda de la ____ de los fantasmas.', 'existencia', 'Duvida da existência de fantasmas.'),
        x('Lleva una ____ tranquila.', 'existencia', 'Leva uma existência tranquila.'),
      ],
    }),
    s('institución', 'noun', {
      definition: 'organización importante, como una universidad o un banco',
      definitionPt: 'organização importante, como uma universidade ou um banco',
      translationPt: 'instituição', english: 'institution', gender: 'f', topics: ['work'],
      examples: [
        x('Es la ____ más antigua del país.', 'institución', 'É a instituição mais antiga do país.'),
        x('Las ____ cambian despacio.', 'instituciones', 'As instituições mudam devagar.'),
        x('Mi abuela es una ____ en el barrio.', 'institución', 'Minha avó é uma instituição no bairro.'),
      ],
    }),
    s('presencia', 'noun', {
      definition: 'hecho de estar en un lugar',
      definitionPt: 'fato de estar em um lugar',
      translationPt: 'presença', english: 'presence', gender: 'f', topics: ['people'],
      antonym: ['ausencia', 'ausência'],
      examples: [
        x('Su ____ me da calma.', 'presencia', 'A presença dela me dá calma.'),
        x('La ____ africana es muy fuerte aquí.', 'presencia', 'A presença africana é muito forte aqui.'),
        x('Firmó en ____ de todos.', 'presencia', 'Assinou na presença de todos.', 'pp'),
      ],
    }),
    s('bendecir', 'verb', {
      definition: 'pedir algo bueno a Dios para alguien',
      definitionPt: 'pedir algo bom a Deus para alguém',
      translationPt: 'abençoar', english: 'to bless', topics: ['people'],
      examples: [
        x('El cura ____ a los animales.', 'bendice', 'O padre abençoa os animais.'),
        x('Que Dios te ____.', 'bendiga', 'Que Deus te abençoe.', 's'),
        x('____ el barco antes de salir.', 'Bendijeron', 'Abençoaram o barco antes de sair.', 'pp'),
      ],
    }),
    s('fundar', 'verb', {
      definition: 'crear una ciudad, una empresa o una escuela',
      definitionPt: 'criar uma cidade, uma empresa ou uma escola',
      translationPt: 'fundar', english: 'to found', topics: ['work'],
      examples: [
        x('Bartolomé Colón ____ la ciudad.', 'fundó', 'Bartolomeu Colombo fundou a cidade.', 'pp'),
        x('____ la universidad en 1538.', 'Fundaron', 'Fundaram a universidade em 1538.', 'pp'),
        x('Quiero ____ un club de lectura.', 'fundar', 'Quero fundar um clube de leitura.', 'inf'),
      ],
    }),
    s('heredar', 'verb', {
      definition: 'recibir algo de una persona que murió',
      definitionPt: 'receber algo de uma pessoa que morreu',
      translationPt: 'herdar', english: 'to inherit', topics: ['money', 'people'],
      examples: [
        x('____ la nariz de mi padre.', 'Heredé', 'Herdei o nariz do meu pai.', 'pp'),
        x('Los hijos ____ la casa.', 'heredan', 'Os filhos herdam a casa.'),
        x('Va a ____ tres fincas.', 'heredar', 'Vai herdar três fazendas.', 'inf'),
      ],
    }),
    s('condenar', 'verb', {
      definition: 'decidir un juez que alguien es culpable; también, decir que algo está muy mal',
      definitionPt: 'um juiz decidir que alguém é culpado; também, dizer que algo está muito errado',
      translationPt: 'condenar', english: 'to condemn, to sentence', topics: ['work'],
      examples: [
        x('Lo ____ a diez años.', 'condenaron', 'Condenaram-no a dez anos.', 'pp'),
        x('La Iglesia ____ la guerra.', 'condena', 'A Igreja condena a guerra.'),
        x('Un monje ____ la esclavitud en 1511.', 'condenó', 'Um monge condenou a escravidão em 1511.', 'pp'),
      ],
    }),
    s('dominar', 'verb', {
      definition: 'tener poder sobre algo; también, saber hacer algo muy bien',
      definitionPt: 'ter poder sobre algo; também, saber fazer algo muito bem',
      translationPt: 'dominar', english: 'to dominate, to master', topics: ['actions'],
      examples: [
        x('Mi hermana ____ cuatro idiomas.', 'domina', 'Minha irmã domina quatro idiomas.'),
        x('España ____ el Caribe.', 'dominaba', 'A Espanha dominava o Caribe.', 'im'),
        x('La torre ____ la plaza.', 'domina', 'A torre domina a praça.'),
      ],
    }),
    s('arrodillarse', 'verb', {
      definition: 'poner las rodillas en el suelo',
      definitionPt: 'pôr os joelhos no chão',
      translationPt: 'ajoelhar-se', english: 'to kneel', topics: ['actions'],
      examples: [
        x('Se ____ y le pidió matrimonio.', 'arrodilló', 'Ajoelhou-se e a pediu em casamento.', 'pp'),
        x('Los fieles se ____ en silencio.', 'arrodillan', 'Os fiéis se ajoelham em silêncio.'),
        x('Me ____ para buscar la moneda.', 'arrodillo', 'Eu me ajoelho para procurar a moeda.'),
      ],
    }),
    s('imponer', 'verb', {
      definition: 'hacer que otros acepten algo por la fuerza',
      definitionPt: 'fazer os outros aceitarem algo à força',
      translationPt: 'impor', english: 'to impose', topics: ['actions'],
      examples: [
        x('____ su lengua y su religión.', 'Impusieron', 'Impuseram a sua língua e a sua religião.', 'pp'),
        x('Mi jefe ____ sus ideas.', 'impone', 'Meu chefe impõe as ideias dele.'),
        x('No quiero ____ nada.', 'imponer', 'Não quero impor nada.', 'inf'),
      ],
    }),
    s('colonial', 'adjective', {
      definition: 'de cuando España mandaba en América',
      definitionPt: 'de quando a Espanha mandava na América',
      translationPt: 'colonial', english: 'colonial', topics: ['time'],
      examples: [
        x('Paseamos por la zona ____.', 'colonial', 'Passeamos pela zona colonial.'),
        x('Las casas ____ tienen patio.', 'coloniales', 'As casas coloniais têm pátio.'),
        x('Es un edificio de estilo ____.', 'colonial', 'É um prédio de estilo colonial.'),
      ],
    }),
    s('divino', 'adjective', {
      definition: 'de Dios; también, muy bonito o muy bueno',
      definitionPt: 'de Deus; também, muito bonito ou muito bom',
      translationPt: 'divino', english: 'divine', topics: ['descriptions'],
      examples: [
        x('Este pastel está ____.', 'divino', 'Este bolo está divino.'),
        x('Creían en un poder ____.', 'divino', 'Acreditavam em um poder divino.', 'im'),
        x('¡Qué playa tan ____!', 'divina', 'Que praia divina!'),
      ],
    }),
    s('católico', 'adjective', {
      definition: 'de la Iglesia que dirige el papa',
      definitionPt: 'da Igreja dirigida pelo papa',
      translationPt: 'católico', english: 'Catholic', topics: ['people'],
      examples: [
        x('Mi familia es ____.', 'católica', 'Minha família é católica.'),
        x('Es un colegio ____.', 'católico', 'É um colégio católico.'),
        x('Los Reyes ____ pagaron el viaje.', 'Católicos', 'Os Reis Católicos pagaram a viagem.', 'pp'),
      ],
      note: 'No estar muy católico = não estar se sentindo bem (na Espanha).',
    }),
    s('cristiano', 'adjective', {
      definition: 'que cree en Jesús',
      definitionPt: 'que acredita em Jesus',
      translationPt: 'cristão', english: 'Christian', topics: ['people'],
      examples: [
        x('Es una fiesta ____.', 'cristiana', 'É uma festa cristã.'),
        x('Canta en un grupo ____.', 'cristiano', 'Canta em um grupo cristão.'),
        x('Los primeros ____ vivían escondidos.', 'cristianos', 'Os primeiros cristãos viviam escondidos.', 'im'),
      ],
    }),
    s('judío', 'adjective', {
      definition: 'que sigue la religión de Moisés y Abraham',
      definitionPt: 'que segue a religião de Moisés e Abraão',
      translationPt: 'judeu', english: 'Jewish', topics: ['people'],
      examples: [
        x('La familia de mi novia es ____.', 'judía', 'A família da minha namorada é judia.'),
        x('Hay un barrio ____ en la ciudad.', 'judío', 'Há um bairro judeu na cidade.'),
        x('Celebran las fiestas ____.', 'judías', 'Celebram as festas judaicas.'),
      ],
      note: 'Na Espanha, judías também são "vagens, feijões".',
    }),
    s('musulmán', 'adjective', {
      definition: 'que sigue la religión de Mahoma',
      definitionPt: 'que segue a religião de Maomé',
      translationPt: 'muçulmano', english: 'Muslim', topics: ['people'],
      examples: [
        x('Mi vecino es ____.', 'musulmán', 'Meu vizinho é muçulmano.'),
        x('Los países ____ usan otro calendario.', 'musulmanes', 'Os países muçulmanos usam outro calendário.'),
        x('Es un templo ____.', 'musulmán', 'É um templo muçulmano.'),
      ],
    }),
    s('eterno', 'adjective', {
      definition: 'que no termina nunca',
      definitionPt: 'que não termina nunca',
      translationPt: 'eterno', english: 'eternal', topics: ['time'],
      examples: [
        x('La espera fue ____.', 'eterna', 'A espera foi eterna.', 'pp'),
        x('Se juraron amor ____.', 'eterno', 'Juraram amor eterno.', 'pp'),
        x('Roma y Santo Domingo parecen ____.', 'eternas', 'Roma e Santo Domingo parecem eternas.'),
      ],
    }),
    s('noble', 'adjective', {
      definition: 'de buen corazón; también, de familia de reyes',
      definitionPt: 'de bom coração; também, de família de reis',
      translationPt: 'nobre', english: 'noble', topics: ['people'],
      examples: [
        x('Tiene un corazón ____.', 'noble', 'Tem um coração nobre.'),
        x('Venía de una familia ____.', 'noble', 'Vinha de uma família nobre.', 'im'),
        x('Los caballos son animales ____.', 'nobles', 'Os cavalos são animais nobres.'),
      ],
    }),
    s('precioso', 'adjective', {
      definition: 'muy bonito',
      definitionPt: 'muito bonito',
      translationPt: 'lindo', english: 'beautiful, precious', topics: ['descriptions'],
      synonyms: { hermoso: 'lindo' },
      examples: [
        x('¡Qué niña tan ____!', 'preciosa', 'Que menina linda!'),
        x('El techo de la iglesia es ____.', 'precioso', 'O teto da igreja é lindo.'),
        x('Vende piedras ____.', 'preciosas', 'Vende pedras preciosas.'),
      ],
      note: 'É elogio do dia a dia: ¡Qué precioso! = que lindo!',
    }),
    s('anteriormente', 'adverb', {
      definition: 'antes',
      definitionPt: 'antes',
      translationPt: 'anteriormente', english: 'previously', topics: ['time'],
      synonyms: { antes: 'antes' },
      examples: [
        x('____, esto era un hospital.', 'Anteriormente', 'Anteriormente, isto era um hospital.', 'im'),
        x('Como dije ____, no hay prisa.', 'anteriormente', 'Como disse anteriormente, não há pressa.', 'pp'),
        x('Vivió ____ en Cuba.', 'anteriormente', 'Viveu anteriormente em Cuba.', 'pp'),
      ],
    }),
  ],
  ...santoDomingoTalk,
}
