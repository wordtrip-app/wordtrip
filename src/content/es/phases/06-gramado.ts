import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 6: Gramado. Winter in the mountains: the kitchen, the table, warm things and the first words
// to point at things (ese, mío, ninguno).

const s = spanishSense('A1')

export const phase06: Phase = {
  id: 'es:a1:06',
  number: 6,
  cefr: 'A1',
  city: 'Gramado',
  region: 'RS',
  arrival: 'A serra esfriou de repente e o motorhome cheira a chocolate. Em Gramado você aprende a mesa, a cozinha e o frio, e já aponta as coisas: isto é meu, aquele é seu.',
  senses: [
    s('parecer', 'verb', {
      definition: 'dar una impresión',
      definitionPt: 'dar uma impressão',
      translationPt: 'parecer', english: 'to seem, to look', topics: ['descriptions'],
      examples: [
        x('El chocolate ____ nieve negra.', 'parece', 'O chocolate parece neve preta.'),
        x('Las casas de aquí ____ de cuento.', 'parecen', 'As casas daqui parecem de conto de fadas.'),
        x('Tú ____ cansada, Inés. ¿Estás bien?', 'pareces', 'Você parece cansada, Inés. Está tudo bem?'),
      ],
    }),
    s('quedar', 'verb', {
      definition: 'estar en un lugar o seguir en él; también, haber todavía',
      definitionPt: 'ficar, estar em um lugar; também, ainda haver',
      translationPt: 'ficar; sobrar', english: 'to stay; to be left', topics: ['places', 'actions'],
      examples: [
        x('El hotel ____ cerca de la estación.', 'queda', 'O hotel fica perto da estação.'),
        x('Solo ____ dos entradas para el teatro.', 'quedan', 'Só sobram duas entradas para o teatro.'),
        x('Yo me ____ en casa cuando nieva.', 'quedo', 'Eu fico em casa quando neva.'),
      ],
    }),
    s('sacar', 'verb', {
      definition: 'llevar algo de dentro hacia fuera',
      definitionPt: 'levar algo de dentro para fora',
      translationPt: 'tirar', english: 'to take out', topics: ['actions'],
      synonyms: { extraer: 'extrair' }, antonym: ['meter', 'colocar dentro'],
      examples: [
        x('Yo ____ la basura por la noche.', 'saco', 'Eu tiro o lixo à noite.'),
        x('El panadero ____ el pan del horno.', 'saca', 'O padeiro tira o pão do forno.'),
        x('¿____ ustedes al perro todos los días?', 'Sacan', 'Vocês levam o cachorro para passear todos os dias?'),
      ],
    }),
    s('preparar', 'verb', {
      definition: 'dejar algo listo para usar o comer',
      definitionPt: 'deixar algo pronto para usar ou comer',
      translationPt: 'preparar', english: 'to prepare', topics: ['food', 'actions'],
      examples: [
        x('Mi tía ____ la mejor sopa de cebolla.', 'prepara', 'Minha tia prepara a melhor sopa de cebola.'),
        x('Yo ____ la mochila antes de dormir.', 'preparo', 'Eu preparo a mochila antes de dormir.'),
        x('Ellos ____ una fiesta sorpresa para Olga.', 'preparan', 'Eles preparam uma festa surpresa para a Olga.'),
      ],
    }),
    s('probar', 'verb', {
      definition: 'comer o usar algo por primera vez para saber si nos gusta',
      definitionPt: 'comer ou usar algo pela primeira vez para saber se gostamos',
      translationPt: 'provar, experimentar', english: 'to try, to taste', topics: ['food', 'actions'],
      examples: [
        x('¿Quieres ____ este queso?', 'probar', 'Quer provar este queijo?', 'inf'),
        x('Yo ____ un plato nuevo en cada ciudad.', 'pruebo', 'Eu experimento um prato novo em cada cidade.'),
        x('La cocinera ____ la salsa con una cuchara.', 'prueba', 'A cozinheira prova o molho com uma colher.'),
      ],
    }),
    s('servir', 'verb', {
      definition: 'poner comida o bebida a alguien; también, ser útil',
      definitionPt: 'pôr comida ou bebida para alguém; também, ser útil',
      translationPt: 'servir', english: 'to serve', topics: ['food', 'actions'],
      examples: [
        x('El camarero ____ el té muy caliente.', 'sirve', 'O garçom serve o chá bem quente.'),
        x('Estas botas ya no me ____.', 'sirven', 'Estas botas já não me servem.'),
        x('Yo ____ el vino y tú cortas el pan.', 'sirvo', 'Eu sirvo o vinho e você corta o pão.'),
      ],
    }),
    s('llorar', 'verb', {
      definition: 'echar agua por los ojos por tristeza o dolor',
      definitionPt: 'soltar água pelos olhos por tristeza ou dor',
      translationPt: 'chorar', english: 'to cry', topics: ['feelings'],
      antonym: ['reír', 'rir'],
      examples: [
        x('El bebé ____ porque tiene hambre.', 'llora', 'O bebê chora porque está com fome.'),
        x('Yo siempre ____ con las películas de amor.', 'lloro', 'Eu sempre choro com filmes de amor.'),
        x('Los niños ____ el primer día de clase.', 'lloran', 'As crianças choram no primeiro dia de aula.'),
      ],
    }),
    s('reír', 'verb', {
      definition: 'hacer un sonido de alegría cuando algo es gracioso',
      definitionPt: 'fazer um som de alegria quando algo é engraçado',
      translationPt: 'rir', english: 'to laugh', topics: ['feelings'],
      antonym: ['llorar', 'chorar'],
      examples: [
        x('Mi abuelo ____ con todos mis chistes.', 'ríe', 'Meu avô ri com todas as minhas piadas.'),
        x('Nosotras ____ sin parar en el tren.', 'reímos', 'Nós rimos sem parar no trem.'),
        x('Me hacen ____ los monos del zoo.', 'reír', 'Os macacos do zoológico me fazem rir.', 'inf'),
      ],
    }),
    s('sentarse', 'verb', {
      definition: 'poner el cuerpo en una silla o un sofá',
      definitionPt: 'pôr o corpo em uma cadeira ou um sofá',
      translationPt: 'sentar-se', english: 'to sit down', topics: ['actions', 'home'],
      antonym: ['levantarse', 'levantar-se'],
      examples: [
        x('Mi gato se ____ siempre en mi silla.', 'sienta', 'Meu gato sempre se senta na minha cadeira.'),
        x('Yo me ____ cerca de la chimenea.', 'siento', 'Eu me sento perto da lareira.'),
        x('¿Nos ____ junto a la ventana?', 'sentamos', 'Vamos nos sentar junto à janela?'),
      ],
    }),
    s('tocar', 'verb', {
      definition: 'poner la mano sobre algo; también, hacer música con un instrumento',
      definitionPt: 'pôr a mão sobre algo; também, fazer música com um instrumento',
      translationPt: 'tocar', english: 'to touch; to play (music)', topics: ['actions', 'hobbies'],
      examples: [
        x('Mi hijo ____ la nieve por primera vez.', 'toca', 'Meu filho toca a neve pela primeira vez.'),
        x('Mi vecina ____ el piano todas las tardes.', 'toca', 'Minha vizinha toca piano todas as tardes.'),
        x('Yo ____ la guitarra en una banda.', 'toco', 'Eu toco violão em uma banda.'),
      ],
    }),
    s('encender', 'verb', {
      definition: 'hacer que una luz, un fuego o un aparato funcione',
      definitionPt: 'fazer uma luz, um fogo ou um aparelho funcionar',
      translationPt: 'acender, ligar', english: 'to turn on, to light', topics: ['home', 'actions'],
      synonyms: { prender: 'acender, ligar' }, antonym: ['apagar', 'apagar, desligar'],
      examples: [
        x('Yo ____ la chimenea cuando llego.', 'enciendo', 'Eu acendo a lareira quando chego.'),
        x('¿Quién ____ las velas del pastel?', 'enciende', 'Quem acende as velas do bolo?'),
        x('No puedo ____ el ordenador.', 'encender', 'Não consigo ligar o computador.', 'inf'),
      ],
    }),
    s('apagar', 'verb', {
      definition: 'hacer que una luz, un fuego o un aparato deje de funcionar',
      definitionPt: 'fazer uma luz, um fogo ou um aparelho parar de funcionar',
      translationPt: 'apagar, desligar', english: 'to turn off', topics: ['home', 'actions'],
      antonym: ['encender', 'acender, ligar'],
      examples: [
        x('Yo ____ el teléfono en el cine.', 'apago', 'Eu desligo o telefone no cinema.'),
        x('Los bomberos ____ el incendio.', 'apagan', 'Os bombeiros apagam o incêndio.'),
        x('____ la televisión y ven a cenar.', 'Apaga', 'Desligue a televisão e venha jantar.', 'i'),
      ],
    }),
    s('ese', 'adjective', {
      definition: 'indica algo que está cerca de la persona que escucha',
      definitionPt: 'indica algo que está perto da pessoa que ouve',
      translationPt: 'esse', english: 'that', topics: ['descriptions'],
      examples: [
        x('¿Cuánto cuesta ____ abrigo?', 'ese', 'Quanto custa esse casaco?', 'p', { wrong: ['esa', 'esos', 'esas'] }),
        x('____ taza es de mi madre.', 'Esa', 'Essa xícara é da minha mãe.', 'p', { wrong: ['Ese', 'Esos', 'Esas'] }),
        x('Me gustan ____ botas rojas.', 'esas', 'Gosto dessas botas vermelhas.', 'p', { wrong: ['esos', 'esa', 'ese'] }),
      ],
    }),
    s('mío', 'adjective', {
      definition: 'que es de la persona que habla',
      definitionPt: 'que é da pessoa que fala',
      translationPt: 'meu', english: 'mine', topics: ['people'],
      antonym: ['tuyo', 'teu, seu'],
      examples: [
        x('Ese paraguas es ____.', 'mío', 'Esse guarda-chuva é meu.', 'p', { wrong: ['mía', 'míos', 'yo'] }),
        x('La bufanda verde es ____.', 'mía', 'O cachecol verde é meu.', 'p', { wrong: ['mío', 'mías', 'mi'] }),
        x('Estos guantes no son ____.', 'míos', 'Estas luvas não são minhas.', 'p', { wrong: ['mío', 'mías', 'mis'] }),
      ],
    }),
    s('alguno', 'adjective', {
      definition: 'indica una persona o cosa, sin decir cuál',
      definitionPt: 'indica uma pessoa ou coisa, sem dizer qual',
      translationPt: 'algum', english: 'some, any', topics: ['descriptions'],
      antonym: ['ninguno', 'nenhum'],
      examples: [
        x('¿Hay ____ café abierto a esta hora?', 'algún', 'Tem algum café aberto a esta hora?', 'p', { wrong: ['alguna', 'algunos', 'ningún'] }),
        x('____ casas tienen el techo de madera.', 'Algunas', 'Algumas casas têm o telhado de madeira.', 'p', { wrong: ['Algunos', 'Alguna', 'Ninguna'] }),
        x('Tengo ____ amigos en el sur.', 'algunos', 'Tenho alguns amigos no sul.', 'p', { wrong: ['algunas', 'algún', 'ningunos'] }),
      ],
    }),
    s('ninguno', 'adjective', {
      definition: 'ni uno solo',
      definitionPt: 'nem um só',
      translationPt: 'nenhum', english: 'none, not any', topics: ['descriptions'],
      antonym: ['alguno', 'algum'],
      examples: [
        x('No hay ____ problema, señora.', 'ningún', 'Não tem nenhum problema, senhora.', 'p', { wrong: ['ninguna', 'algún', 'alguna'] }),
        x('No conozco ____ canción de esa banda.', 'ninguna', 'Não conheço nenhuma música dessa banda.', 'p', { wrong: ['ningún', 'alguna', 'ninguno'] }),
        x('De los tres abrigos, ____ me gusta.', 'ninguno', 'Dos três casacos, nenhum me agrada.', 'p', { wrong: ['alguno', 'ninguna', 'nada'] }),
      ],
    }),
    s('mientras', 'conjunction', {
      definition: 'al mismo tiempo que otra acción',
      definitionPt: 'ao mesmo tempo que outra ação',
      translationPt: 'enquanto', english: 'while', topics: ['time'],
      examples: [
        x('Escucho música ____ cocino.', 'mientras', 'Escuto música enquanto cozinho.', 'p', { wrong: ['pero', 'que', 'ni'] }),
        x('____ tú duermes, yo leo.', 'Mientras', 'Enquanto você dorme, eu leio.', 'p', { wrong: ['Pero', 'Que', 'Ni'] }),
        x('No hables ____ comes.', 'mientras', 'Não fale enquanto come.', 'p', { wrong: ['pero', 'que', 'ni'] }),
      ],
    }),
    s('durante', 'preposition', {
      definition: 'en todo el tiempo de algo',
      definitionPt: 'em todo o tempo de algo',
      translationPt: 'durante', english: 'during, for', topics: ['time'],
      examples: [
        x('Los osos duermen ____ el invierno.', 'durante', 'Os ursos dormem durante o inverno.', 'p', { wrong: ['entre', 'contra', 'sin'] }),
        x('Viví en Gramado ____ dos años.', 'durante', 'Morei em Gramado durante dois anos.', 'p', { wrong: ['entre', 'hacia', 'sin'] }),
        x('No se puede comer ____ la clase.', 'durante', 'Não se pode comer durante a aula.', 'p', { wrong: ['contra', 'desde', 'hacia'] }),
      ],
    }),
    s('conmigo', 'pronoun', {
      definition: 'en compañía de la persona que habla',
      definitionPt: 'na companhia da pessoa que fala',
      translationPt: 'comigo', english: 'with me', topics: ['people'],
      antonym: ['contigo', 'contigo, com você'],
      examples: [
        x('¿Quieres bailar ____?', 'conmigo', 'Quer dançar comigo?', 'p', { wrong: ['yo', 'mío', 'nosotros'] }),
        x('Mi hermana viene ____ al mercado.', 'conmigo', 'Minha irmã vem comigo ao mercado.', 'p', { wrong: ['yo', 'mí', 'ella'] }),
        x('El perro duerme ____ en el sofá.', 'conmigo', 'O cachorro dorme comigo no sofá.', 'p', { wrong: ['mío', 'yo', 'mí'] }),
      ],
    }),
    s('así', 'adverb', {
      definition: 'de esta manera',
      definitionPt: 'desta maneira',
      translationPt: 'assim', english: 'like this, so', topics: ['communication'],
      examples: [
        x('El nudo se hace ____, mira.', 'así', 'O nó se faz assim, olhe.'),
        x('No me hables ____, por favor.', 'así', 'Não fale assim comigo, por favor.'),
        x('¿Se escribe ____, con hache?', 'así', 'Se escreve assim, com agá?'),
      ],
    }),
    s('ahí', 'adverb', {
      definition: 'en un lugar cerca de la persona que escucha',
      definitionPt: 'em um lugar perto da pessoa que ouve',
      translationPt: 'aí', english: 'there', topics: ['places'],
      examples: [
        x('Deja las llaves ____, en tu mesa.', 'ahí', 'Deixe as chaves aí, na sua mesa.'),
        x('¿Qué tienes ____, en la mano?', 'ahí', 'O que você tem aí, na mão?'),
        x('Quédate ____, ya voy.', 'ahí', 'Fique aí, já vou.'),
      ],
    }),
    s('luego', 'adverb', {
      definition: 'un poco más tarde',
      definitionPt: 'um pouco mais tarde',
      translationPt: 'depois, logo mais', english: 'later, then', topics: ['time'],
      synonyms: { después: 'depois' },
      examples: [
        x('Primero la cena y ____ el postre.', 'luego', 'Primeiro o jantar e depois a sobremesa.'),
        x('¡Hasta ____, don Pedro!', 'luego', 'Até logo, seu Pedro!'),
        x('Ahora trabajo; ____ te llamo.', 'luego', 'Agora estou trabalhando; depois eu te ligo.'),
      ],
    }),
    s('arriba', 'adverb', {
      definition: 'en un lugar más alto',
      definitionPt: 'em um lugar mais alto',
      translationPt: 'em cima, lá em cima', english: 'up, upstairs', topics: ['places'],
      antonym: ['abajo', 'embaixo'],
      examples: [
        x('Los dormitorios están ____.', 'arriba', 'Os quartos ficam lá em cima.'),
        x('Mira hacia ____: ¡cuántas estrellas!', 'arriba', 'Olhe para cima: quantas estrelas!'),
        x('El gato está ____, en el tejado.', 'arriba', 'O gato está lá em cima, no telhado.'),
      ],
    }),
    s('abajo', 'adverb', {
      definition: 'en un lugar más bajo',
      definitionPt: 'em um lugar mais baixo',
      translationPt: 'embaixo, lá embaixo', english: 'down, downstairs', topics: ['places'],
      antonym: ['arriba', 'em cima'],
      examples: [
        x('Mis vecinos de ____ tienen un piano.', 'abajo', 'Meus vizinhos de baixo têm um piano.'),
        x('Te espero ____, en la puerta.', 'abajo', 'Te espero lá embaixo, na porta.'),
        x('Desde la montaña, el pueblo se ve muy ____.', 'abajo', 'Da montanha, a cidadezinha aparece lá embaixo.'),
      ],
    }),
    s('frío', 'adjective', {
      definition: 'con temperatura baja',
      definitionPt: 'com temperatura baixa',
      translationPt: 'frio', english: 'cold', topics: ['descriptions', 'nature'],
      antonym: ['caliente', 'quente'],
      examples: [
        x('El café ya está ____.', 'frío', 'O café já está frio.'),
        x('Tengo las manos ____.', 'frías', 'Estou com as mãos frias.'),
        x('La mañana es ____, pero hace sol.', 'fría', 'A manhã é fria, mas faz sol.'),
      ],
    }),
    s('caliente', 'adjective', {
      definition: 'con temperatura alta',
      definitionPt: 'com temperatura alta',
      translationPt: 'quente', english: 'hot', topics: ['descriptions', 'food'],
      antonym: ['frío', 'frio'],
      examples: [
        x('Quiero un baño ____.', 'caliente', 'Quero um banho quente.'),
        x('Las papas están muy ____.', 'calientes', 'As batatas estão muito quentes.'),
        x('En la sierra tomamos sopa ____.', 'caliente', 'Na serra tomamos sopa quente.'),
      ],
    }),
    s('dulce', 'adjective', {
      definition: 'con sabor a azúcar',
      definitionPt: 'com sabor de açúcar',
      translationPt: 'doce', english: 'sweet', topics: ['food'],
      antonym: ['amargo', 'amargo'],
      examples: [
        x('Este chocolate es demasiado ____.', 'dulce', 'Este chocolate é doce demais.'),
        x('Me gustan las naranjas ____.', 'dulces', 'Gosto de laranjas doces.'),
        x('Tu abuela tiene una voz muy ____.', 'dulce', 'Sua avó tem uma voz muito doce.'),
      ],
    }),
    s('lleno', 'adjective', {
      definition: 'sin espacio para nada más',
      definitionPt: 'sem espaço para mais nada',
      translationPt: 'cheio', english: 'full', topics: ['descriptions'],
      antonym: ['vacío', 'vazio'],
      examples: [
        x('El vaso está ____ de leche.', 'lleno', 'O copo está cheio de leite.'),
        x('La plaza está ____ de turistas.', 'llena', 'A praça está cheia de turistas.'),
        x('No, gracias, estoy ____.', 'lleno', 'Não, obrigado, estou cheio.'),
      ],
    }),
    s('rojo', 'adjective', {
      definition: 'del color de la sangre',
      definitionPt: 'da cor do sangue',
      translationPt: 'vermelho', english: 'red', topics: ['descriptions'],
      examples: [
        x('Lleva un gorro ____ de lana.', 'rojo', 'Está com um gorro vermelho de lã.'),
        x('Las manzanas ____ son para el pastel.', 'rojas', 'As maçãs vermelhas são para o bolo.'),
        x('El semáforo está en ____.', 'rojo', 'O semáforo está vermelho.'),
      ],
    }),
    s('verde', 'adjective', {
      definition: 'del color de la hierba',
      definitionPt: 'da cor da grama',
      translationPt: 'verde', english: 'green', topics: ['descriptions'],
      examples: [
        x('Mi hermano tiene los ojos ____.', 'verdes', 'Meu irmão tem os olhos verdes.'),
        x('La puerta ____ es la del baño.', 'verde', 'A porta verde é a do banheiro.'),
        x('En primavera la sierra está muy ____.', 'verde', 'Na primavera a serra fica muito verde.'),
      ],
    }),
    s('azul', 'adjective', {
      definition: 'del color del cielo sin nubes',
      definitionPt: 'da cor do céu sem nuvens',
      translationPt: 'azul', english: 'blue', topics: ['descriptions'],
      examples: [
        x('Quiero la bufanda ____, por favor.', 'azul', 'Quero o cachecol azul, por favor.'),
        x('Las flores ____ de la carretera son hortensias.', 'azules', 'As flores azuis da estrada são hortênsias.'),
        x('El lago es ____ por la mañana.', 'azul', 'O lago é azul de manhã.'),
      ],
    }),
    s('rico', 'adjective', {
      definition: 'con mucho dinero; también, de muy buen sabor',
      definitionPt: 'com muito dinheiro; também, de sabor muito bom',
      translationPt: 'rico; gostoso', english: 'rich; tasty', topics: ['food', 'money'],
      antonym: ['pobre', 'pobre'],
      examples: [
        x('¡Qué ____ está este pastel!', 'rico', 'Que gostoso está este bolo!'),
        x('Es un hombre ____, pero vive solo.', 'rico', 'É um homem rico, mas mora sozinho.'),
        x('Las empanadas de mi suegra son muy ____.', 'ricas', 'As empanadas da minha sogra são muito gostosas.'),
      ],
    }),
    s('invierno', 'noun', {
      definition: 'la estación más fría del año',
      definitionPt: 'a estação mais fria do ano',
      translationPt: 'inverno', english: 'winter', gender: 'm', topics: ['time', 'nature'],
      antonym: ['verano', 'verão'],
      examples: [
        x('En ____ anochece muy temprano.', 'invierno', 'No inverno anoitece muito cedo.'),
        x('El ____ del sur es largo y húmedo.', 'invierno', 'O inverno do sul é longo e úmido.'),
        x('Los ____ de mi infancia eran más fríos.', 'inviernos', 'Os invernos da minha infância eram mais frios.'),
      ],
    }),
    s('nieve', 'noun', {
      definition: 'agua helada y blanca que cae del cielo',
      definitionPt: 'água gelada e branca que cai do céu',
      translationPt: 'neve', english: 'snow', gender: 'f', topics: ['nature'],
      examples: [
        x('Los niños hacen un muñeco de ____.', 'nieve', 'As crianças fazem um boneco de neve.'),
        x('Hay ____ en el techo del coche.', 'nieve', 'Tem neve no teto do carro.'),
        x('Nunca he visto la ____.', 'nieve', 'Nunca vi a neve.'),
      ],
    }),
    s('chocolate', 'noun', {
      definition: 'dulce marrón hecho con cacao',
      definitionPt: 'doce marrom feito com cacau',
      translationPt: 'chocolate', english: 'chocolate', gender: 'm', topics: ['food'],
      examples: [
        x('Un ____ caliente con canela, por favor.', 'chocolate', 'Um chocolate quente com canela, por favor.'),
        x('Compro ____ para mis sobrinos.', 'chocolates', 'Compro chocolates para os meus sobrinhos.'),
        x('Este pastel lleva mucho ____.', 'chocolate', 'Este bolo leva muito chocolate.'),
      ],
    }),
    s('ropa', 'noun', {
      definition: 'lo que llevamos sobre el cuerpo',
      definitionPt: 'o que usamos sobre o corpo',
      translationPt: 'roupa', english: 'clothes', gender: 'f', topics: ['home'],
      examples: [
        x('Lavo la ____ los sábados.', 'ropa', 'Lavo a roupa aos sábados.'),
        x('Necesito ____ de invierno.', 'ropa', 'Preciso de roupa de inverno.'),
        x('Toda mi ____ cabe en una maleta.', 'ropa', 'Toda a minha roupa cabe em uma mala.'),
      ],
    }),
    s('abrigo', 'noun', {
      definition: 'prenda larga y gruesa contra el frío',
      definitionPt: 'peça de roupa comprida e grossa contra o frio',
      translationPt: 'casaco', english: 'coat', gender: 'm', topics: ['home'],
      examples: [
        x('Ponte el ____, hace frío.', 'abrigo', 'Vista o casaco, está frio.'),
        x('Este ____ de lana es de mi padre.', 'abrigo', 'Este casaco de lã é do meu pai.'),
        x('Los ____ están detrás de la puerta.', 'abrigos', 'Os casacos estão atrás da porta.'),
      ],
    }),
    s('mesa', 'noun', {
      definition: 'mueble con patas donde comemos o escribimos',
      definitionPt: 'móvel com pés onde comemos ou escrevemos',
      translationPt: 'mesa', english: 'table', gender: 'f', topics: ['home'],
      examples: [
        x('La cena está en la ____.', 'mesa', 'O jantar está na mesa.'),
        x('Reservo una ____ para dos.', 'mesa', 'Reservo uma mesa para dois.'),
        x('Las ____ de la terraza están ocupadas.', 'mesas', 'As mesas da varanda estão ocupadas.'),
      ],
    }),
    s('silla', 'noun', {
      definition: 'mueble para una persona, con patas y respaldo',
      definitionPt: 'móvel para uma pessoa, com pés e encosto',
      translationPt: 'cadeira', english: 'chair', gender: 'f', topics: ['home'],
      examples: [
        x('Esta ____ es muy cómoda.', 'silla', 'Esta cadeira é muito confortável.'),
        x('Faltan dos ____ para los invitados.', 'sillas', 'Faltam duas cadeiras para os convidados.'),
        x('Tu chaqueta está en la ____.', 'silla', 'Sua jaqueta está na cadeira.'),
      ],
    }),
    s('cama', 'noun', {
      definition: 'mueble donde dormimos',
      definitionPt: 'móvel onde dormimos',
      translationPt: 'cama', english: 'bed', gender: 'f', topics: ['home'],
      examples: [
        x('El gato duerme en mi ____.', 'cama', 'O gato dorme na minha cama.'),
        x('La habitación tiene dos ____.', 'camas', 'O quarto tem duas camas.'),
        x('Hoy me voy a la ____ temprano.', 'cama', 'Hoje vou para a cama cedo.'),
      ],
    }),
    s('cocina', 'noun', {
      definition: 'parte de la casa donde preparamos la comida',
      definitionPt: 'parte da casa onde preparamos a comida',
      translationPt: 'cozinha', english: 'kitchen', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('Mi padre canta en la ____.', 'cocina', 'Meu pai canta na cozinha.'),
        x('Las ____ antiguas tienen horno de leña.', 'cocinas', 'As cozinhas antigas têm forno a lenha.'),
        x('La nevera está en la ____.', 'cocina', 'A geladeira fica na cozinha.'),
      ],
    }),
    s('leche', 'noun', {
      definition: 'bebida blanca que dan las vacas',
      definitionPt: 'bebida branca que as vacas dão',
      translationPt: 'leite', english: 'milk', gender: 'f', topics: ['food'],
      examples: [
        x('Tomo el café con ____.', 'leche', 'Tomo o café com leite.'),
        x('La ____ está en la nevera.', 'leche', 'O leite está na geladeira.'),
        x('El queso se hace con ____.', 'leche', 'O queijo se faz com leite.'),
      ],
    }),
    s('azúcar', 'noun', {
      definition: 'polvo blanco que endulza el café',
      definitionPt: 'pó branco que adoça o café',
      translationPt: 'açúcar', english: 'sugar', gender: 'm', topics: ['food'],
      examples: [
        x('¿Con o sin ____?', 'azúcar', 'Com ou sem açúcar?'),
        x('No le pongas más ____ al té.', 'azúcar', 'Não ponha mais açúcar no chá.'),
        x('El ____ está al lado del café.', 'azúcar', 'O açúcar está ao lado do café.'),
      ],
    }),
    s('regalo', 'noun', {
      definition: 'cosa que damos a alguien sin cobrar',
      definitionPt: 'coisa que damos a alguém sem cobrar',
      translationPt: 'presente', english: 'gift, present', gender: 'm', topics: ['people'],
      examples: [
        x('Tengo un ____ para ti.', 'regalo', 'Tenho um presente para você.'),
        x('Los ____ están debajo del árbol.', 'regalos', 'Os presentes estão embaixo da árvore.'),
        x('Este reloj es un ____ de mi abuelo.', 'regalo', 'Este relógio é um presente do meu avô.'),
      ],
    }),
    s('ventana', 'noun', {
      definition: 'hueco con cristal en una pared',
      definitionPt: 'abertura com vidro em uma parede',
      translationPt: 'janela', english: 'window', gender: 'f', topics: ['home'],
      examples: [
        x('Abro la ____ y veo la nieve.', 'ventana', 'Abro a janela e vejo a neve.'),
        x('Las ____ del tren están sucias.', 'ventanas', 'As janelas do trem estão sujas.'),
        x('Quiero un asiento junto a la ____.', 'ventana', 'Quero um assento junto à janela.'),
      ],
    }),
    s('fuego', 'noun', {
      definition: 'luz y calor de algo que se quema',
      definitionPt: 'luz e calor de algo que se queima',
      translationPt: 'fogo', english: 'fire', gender: 'm', topics: ['nature', 'home'],
      examples: [
        x('Nos sentamos alrededor del ____.', 'fuego', 'Nós nos sentamos em volta do fogo.'),
        x('El ____ de la chimenea calienta la sala.', 'fuego', 'O fogo da lareira aquece a sala.'),
        x('No juegues con ____.', 'fuego', 'Não brinque com fogo.'),
      ],
    }),
    s('árbol', 'noun', {
      definition: 'planta alta con tronco y ramas',
      definitionPt: 'planta alta com tronco e galhos',
      translationPt: 'árvore', english: 'tree', gender: 'm', topics: ['nature'],
      examples: [
        x('Hay un ____ enorme en mi jardín.', 'árbol', 'Tem uma árvore enorme no meu jardim.'),
        x('En otoño los ____ pierden las hojas.', 'árboles', 'No outono as árvores perdem as folhas.'),
        x('Los niños suben al ____.', 'árbol', 'As crianças sobem na árvore.'),
      ],
    }),
    s('flor', 'noun', {
      definition: 'parte bonita y de colores de una planta',
      definitionPt: 'parte bonita e colorida de uma planta',
      translationPt: 'flor', english: 'flower', gender: 'f', topics: ['nature'],
      examples: [
        x('Corto una ____ para mi novia.', 'flor', 'Corto uma flor para a minha namorada.'),
        x('El jardín está lleno de ____.', 'flores', 'O jardim está cheio de flores.'),
        x('Esta ____ huele muy bien.', 'flor', 'Esta flor cheira muito bem.'),
      ],
    }),
    s('cena', 'noun', {
      definition: 'comida de la noche',
      definitionPt: 'refeição da noite',
      translationPt: 'jantar', english: 'dinner', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ es a las nueve.', 'cena', 'O jantar é às nove.'),
        x('Después de la ____ jugamos a las cartas.', 'cena', 'Depois do jantar jogamos cartas.'),
        x('Las ____ de Navidad duran horas.', 'cenas', 'Os jantares de Natal duram horas.'),
      ],
    }),
    s('taza', 'noun', {
      definition: 'recipiente con asa para tomar café',
      definitionPt: 'recipiente com alça para tomar café',
      translationPt: 'xícara', english: 'cup', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('Quiero una ____ de té.', 'taza', 'Quero uma xícara de chá.'),
        x('Mi ____ favorita tiene un gato.', 'taza', 'Minha xícara favorita tem um gato.'),
        x('Lava las ____ del desayuno.', 'tazas', 'Lave as xícaras do café da manhã.', 'i'),
      ],
    }),
  ],
}
