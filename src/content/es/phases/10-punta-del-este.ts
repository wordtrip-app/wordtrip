import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 10: Punta del Este. The smart beach: hotel, clothes, prices and choosing what to buy.

const s = spanishSense('A1')

export const phase10: Phase = {
  id: 'es:a1:10',
  number: 10,
  cefr: 'A1',
  city: 'Punta del Este',
  region: 'Uruguai',
  arrival: 'Uma mão gigante sai da areia e o motorhome estaciona entre carros de luxo. Tudo é bonito e quase tudo é caro: hoje você aprende a escolher, pechinchar, pedir a chave do quarto e aproveitar a praia.',
  senses: [
    s('ganar', 'verb', {
      definition: 'recibir dinero por el trabajo; también, ser el primero en un juego',
      definitionPt: 'receber dinheiro pelo trabalho; também, ser o primeiro em um jogo',
      translationPt: 'ganhar; vencer', english: 'to earn; to win', topics: ['money', 'sports'],
      antonym: ['perder', 'perder'],
      examples: [
        x('Mi equipo ____ tres a cero.', 'gana', 'Meu time está ganhando de três a zero.'),
        x('Yo ____ poco, pero me gusta mi trabajo.', 'gano', 'Eu ganho pouco, mas gosto do meu trabalho.'),
        x('Los camareros ____ más en enero.', 'ganan', 'Os garçons ganham mais em janeiro.'),
      ],
    }),
    s('vender', 'verb', {
      definition: 'dar algo a cambio de dinero',
      definitionPt: 'dar algo em troca de dinheiro',
      translationPt: 'vender', english: 'to sell', topics: ['money'],
      antonym: ['comprar', 'comprar'],
      examples: [
        x('Aquel hombre ____ helados en la playa.', 'vende', 'Aquele homem vende sorvetes na praia.'),
        x('Yo ____ mi bicicleta vieja.', 'vendo', 'Eu vendo a minha bicicleta velha.'),
        x('Las tiendas ____ recuerdos muy caros.', 'venden', 'As lojas vendem lembranças muito caras.'),
      ],
    }),
    s('gastar', 'verb', {
      definition: 'usar dinero para pagar algo',
      definitionPt: 'usar dinheiro para pagar algo',
      translationPt: 'gastar', english: 'to spend', topics: ['money'],
      antonym: ['ahorrar', 'economizar'],
      examples: [
        x('Yo ____ mucho en libros.', 'gasto', 'Eu gasto muito com livros.'),
        x('Los turistas ____ demasiado en el casino.', 'gastan', 'Os turistas gastam demais no cassino.'),
        x('No quiero ____ más de cien pesos.', 'gastar', 'Não quero gastar mais de cem pesos.', 'inf'),
      ],
    }),
    s('costar', 'verb', {
      definition: 'tener un precio',
      definitionPt: 'ter um preço',
      translationPt: 'custar', english: 'to cost', topics: ['money'],
      synonyms: { valer: 'valer' },
      examples: [
        x('¿Cuánto ____ esta pulsera?', 'cuesta', 'Quanto custa esta pulseira?'),
        x('Los hoteles ____ el doble en verano.', 'cuestan', 'Os hotéis custam o dobro no verão.'),
        x('Va a ____ mucho arreglar el techo.', 'costar', 'Vai custar muito consertar o teto.', 'inf'),
      ],
    }),
    s('valer', 'verb', {
      definition: 'tener un precio o una utilidad',
      definitionPt: 'ter um preço ou uma utilidade',
      translationPt: 'valer', english: 'to be worth', topics: ['money'],
      synonyms: { costar: 'custar' },
      examples: [
        x('Este cuadro ____ una fortuna.', 'vale', 'Este quadro vale uma fortuna.'),
        x('Los billetes viejos ya no ____.', 'valen', 'As notas velhas já não valem.'),
        x('¿Cuánto ____ la entrada?', 'vale', 'Quanto custa o ingresso?'),
      ],
    }),
    s('elegir', 'verb', {
      definition: 'tomar una cosa entre varias',
      definitionPt: 'pegar uma coisa entre várias',
      translationPt: 'escolher', english: 'to choose', topics: ['actions'],
      synonyms: { escoger: 'escolher' },
      examples: [
        x('Yo siempre ____ la mesa junto a la ventana.', 'elijo', 'Eu sempre escolho a mesa junto à janela.'),
        x('Mi hija ____ su propia ropa.', 'elige', 'Minha filha escolhe a própria roupa.'),
        x('¿Puedes ____ tú el restaurante?', 'elegir', 'Você pode escolher o restaurante?', 'inf'),
      ],
    }),
    s('mandar', 'verb', {
      definition: 'decir a otro lo que tiene que hacer; también, enviar',
      definitionPt: 'dizer a outro o que tem que fazer; também, enviar',
      translationPt: 'mandar', english: 'to send; to give orders', topics: ['communication'],
      synonyms: { enviar: 'enviar' },
      examples: [
        x('Yo ____ fotos a mis padres cada día.', 'mando', 'Eu mando fotos para os meus pais todo dia.'),
        x('En esta casa ____ la abuela.', 'manda', 'Nesta casa quem manda é a vovó.'),
        x('Mis tíos me ____ dulces por correo.', 'mandan', 'Meus tios me mandam doces pelo correio.'),
      ],
    }),
    s('invitar', 'verb', {
      definition: 'pedir a alguien que venga a una fiesta o a comer',
      definitionPt: 'pedir a alguém que venha a uma festa ou a um almoço',
      translationPt: 'convidar', english: 'to invite', topics: ['people', 'communication'],
      examples: [
        x('Yo ____ a toda la clase a mi cumpleaños.', 'invito', 'Eu convido a turma toda para o meu aniversário.'),
        x('Mis vecinos nos ____ a un asado.', 'invitan', 'Meus vizinhos nos convidam para um churrasco.'),
        x('Guarda la cartera, hoy ____ yo.', 'invito', 'Guarde a carteira, hoje eu pago.'),
      ],
    }),
    s('disfrutar', 'verb', {
      definition: 'pasarlo bien con algo',
      definitionPt: 'divertir-se com algo',
      translationPt: 'aproveitar, curtir', english: 'to enjoy', topics: ['feelings', 'hobbies'],
      examples: [
        x('Yo ____ mucho de la playa vacía.', 'disfruto', 'Eu aproveito muito a praia vazia.'),
        x('Los niños ____ con las olas.', 'disfrutan', 'As crianças curtem as ondas.'),
        x('¡____ de tus días libres!', 'Disfruta', 'Aproveite os seus dias de folga!', 'i'),
      ],
    }),
    s('quitar', 'verb', {
      definition: 'sacar algo de donde está',
      definitionPt: 'tirar algo de onde está',
      translationPt: 'tirar, remover', english: 'to take off, to remove', topics: ['actions'],
      antonym: ['poner', 'pôr'],
      examples: [
        x('Yo me ____ los zapatos en la arena.', 'quito', 'Eu tiro os sapatos na areia.'),
        x('Este jabón ____ todas las manchas.', 'quita', 'Este sabão tira todas as manchas.'),
        x('¿Me ____ tú esta araña del hombro?', 'quitas', 'Você tira esta aranha do meu ombro?'),
      ],
    }),
    s('prestar', 'verb', {
      definition: 'dar algo a alguien por un tiempo',
      definitionPt: 'dar algo a alguém por um tempo',
      translationPt: 'emprestar', english: 'to lend', topics: ['money', 'people'],
      antonym: ['devolver', 'devolver'],
      examples: [
        x('Mi hermano me ____ su coche.', 'presta', 'Meu irmão me empresta o carro dele.'),
        x('Yo nunca ____ mis libros.', 'presto', 'Eu nunca empresto os meus livros.'),
        x('¿Me ____ tú una toalla?', 'prestas', 'Você me empresta uma toalha?'),
      ],
    }),
    s('saltar', 'verb', {
      definition: 'levantar los pies del suelo con fuerza',
      definitionPt: 'tirar os pés do chão com força',
      translationPt: 'pular, saltar', english: 'to jump', topics: ['sports', 'actions'],
      examples: [
        x('Los delfines ____ cerca del barco.', 'saltan', 'Os golfinhos pulam perto do barco.'),
        x('Yo ____ a la piscina sin pensar.', 'salto', 'Eu pulo na piscina sem pensar.'),
        x('El niño ____ las olas de la mano de su tía.', 'salta', 'O menino pula as ondas de mãos dadas com a tia.'),
      ],
    }),
    s('suyo', 'adjective', {
      definition: 'que es de él, de ella, de usted o de ellos',
      definitionPt: 'que é dele, dela, do senhor ou deles',
      translationPt: 'seu, dele, dela', english: 'his, hers, theirs, yours', topics: ['people'],
      examples: [
        x('Ese barco es ____, señora.', 'suyo', 'Esse barco é seu, senhora.', 'p', { wrong: ['suya', 'suyos', 'su'] }),
        x('La casa azul es ____, de los Peralta.', 'suya', 'A casa azul é deles, dos Peralta.', 'p', { wrong: ['suyo', 'suyas', 'su'] }),
        x('Los niños dicen que las palas son ____.', 'suyas', 'As crianças dizem que as pás são delas.', 'p', { wrong: ['suyos', 'suya', 'sus'] }),
      ],
    }),
    s('vos', 'pronoun', {
      definition: 'tú, en Uruguay y Argentina',
      definitionPt: 'você, no Uruguai e na Argentina',
      translationPt: 'você (Uruguai e Argentina)', english: 'you (Uruguay, Argentina)', topics: ['people'],
      synonyms: { tú: 'você, tu' },
      examples: [
        x('¿Y ____ de dónde sos?', 'vos', 'E você, de onde é?', 'p', { wrong: ['yo', 'mí', 'usted'] }),
        x('Che, ____ sabés mucho de fútbol.', 'vos', 'Ei, você sabe muito de futebol.', 'p', { wrong: ['ella', 'yo', 'usted'] }),
        x('Este mate es para ____, Nico.', 'vos', 'Este mate é para você, Nico.', 'p', { wrong: ['mí', 'yo', 'tuyo'] }),
      ],
    }),
    s('poco', 'adverb', {
      definition: 'en una cantidad pequeña',
      definitionPt: 'em uma quantidade pequena',
      translationPt: 'pouco', english: 'little, not much', topics: ['descriptions'],
      antonym: ['mucho', 'muito'],
      examples: [
        x('Mi marido habla ____.', 'poco', 'Meu marido fala pouco.'),
        x('Aquí llueve ____ en verano.', 'poco', 'Aqui chove pouco no verão.'),
        x('Duermo ____ y trabajo demasiado.', 'poco', 'Durmo pouco e trabalho demais.'),
      ],
    }),
    s('incluso', 'adverb', {
      definition: 'palabra que añade algo que sorprende',
      definitionPt: 'palavra que acrescenta algo que surpreende',
      translationPt: 'até, inclusive', english: 'even', topics: ['communication'],
      synonyms: { hasta: 'até' },
      examples: [
        x('____ los perros llevan gafas de sol aquí.', 'Incluso', 'Até os cachorros usam óculos de sol aqui.'),
        x('Hace frío, ____ en enero.', 'incluso', 'Faz frio, até em janeiro.'),
        x('Todos bailan, ____ mi abuelo.', 'incluso', 'Todo mundo dança, até o meu avô.'),
      ],
    }),
    s('allá', 'adverb', {
      definition: 'en un lugar lejano',
      definitionPt: 'em um lugar distante',
      translationPt: 'lá', english: 'over there', topics: ['places'],
      synonyms: { allí: 'ali' }, antonym: ['acá', 'cá'],
      examples: [
        x('____, en el horizonte, se ve una isla.', 'Allá', 'Lá, no horizonte, dá para ver uma ilha.'),
        x('Mis primos viven ____, en Australia.', 'allá', 'Meus primos moram lá, na Austrália.'),
        x('Vamos más ____, hay menos gente.', 'allá', 'Vamos mais para lá, tem menos gente.'),
      ],
    }),
    s('caro', 'adjective', {
      definition: 'que cuesta mucho dinero',
      definitionPt: 'que custa muito dinheiro',
      translationPt: 'caro', english: 'expensive', topics: ['money'],
      antonym: ['barato', 'barato'],
      examples: [
        x('Este restaurante es muy ____.', 'caro', 'Este restaurante é muito caro.'),
        x('Las gafas más ____ no son las mejores.', 'caras', 'Os óculos mais caros não são os melhores.'),
        x('Los coches ____ aparcan delante del casino.', 'caros', 'Os carros caros estacionam na frente do cassino.'),
      ],
    }),
    s('barato', 'adjective', {
      definition: 'que cuesta poco dinero',
      definitionPt: 'que custa pouco dinheiro',
      translationPt: 'barato', english: 'cheap', topics: ['money'],
      antonym: ['caro', 'caro'],
      examples: [
        x('Busco un hotel ____ cerca del mar.', 'barato', 'Procuro um hotel barato perto do mar.'),
        x('Las camisetas del mercado son ____.', 'baratas', 'As camisetas do mercado são baratas.'),
        x('Comer aquí no es ____.', 'barato', 'Comer aqui não é barato.'),
      ],
    }),
    s('famoso', 'adjective', {
      definition: 'que mucha gente conoce',
      definitionPt: 'que muita gente conhece',
      translationPt: 'famoso', english: 'famous', topics: ['people'],
      antonym: ['desconocido', 'desconhecido'],
      examples: [
        x('Un actor ____ vive en esa casa.', 'famoso', 'Um ator famoso mora naquela casa.'),
        x('La Mano es la escultura más ____ de la playa.', 'famosa', 'La Mano é a escultura mais famosa da praia.'),
        x('Las playas de Uruguay son ____.', 'famosas', 'As praias do Uruguai são famosas.'),
      ],
    }),
    s('guapo', 'adjective', {
      definition: 'de cara bonita',
      definitionPt: 'de rosto bonito',
      translationPt: 'bonito (pessoa)', english: 'handsome, good-looking', topics: ['people'],
      antonym: ['feo', 'feio'],
      examples: [
        x('Tu novio es muy ____.', 'guapo', 'Seu namorado é muito bonito.'),
        x('¡Qué ____ estás hoy!', 'guapa', 'Como você está bonita hoje!'),
        x('Los tres hermanos son ____.', 'guapos', 'Os três irmãos são bonitos.'),
      ],
    }),
    s('elegante', 'adjective', {
      definition: 'que viste bien y con buen gusto',
      definitionPt: 'que se veste bem e com bom gosto',
      translationPt: 'elegante', english: 'elegant', topics: ['descriptions'],
      examples: [
        x('Llevas un sombrero muy ____.', 'elegante', 'Você está com um chapéu muito elegante.'),
        x('Cenamos en un salón ____.', 'elegante', 'Jantamos em um salão elegante.'),
        x('Las invitadas están muy ____.', 'elegantes', 'As convidadas estão muito elegantes.'),
      ],
    }),
    s('moderno', 'adjective', {
      definition: 'del tiempo actual',
      definitionPt: 'do tempo atual',
      translationPt: 'moderno', english: 'modern', topics: ['descriptions'],
      antonym: ['antiguo', 'antigo'],
      examples: [
        x('Los edificios ____ miran al mar.', 'modernos', 'Os prédios modernos dão para o mar.'),
        x('Tiene una cocina muy ____.', 'moderna', 'Tem uma cozinha muito moderna.'),
        x('No me gusta el arte ____.', 'moderno', 'Não gosto de arte moderna.'),
      ],
    }),
    s('amarillo', 'adjective', {
      definition: 'del color del limón o del sol',
      definitionPt: 'da cor do limão-siciliano ou do sol',
      translationPt: 'amarelo', english: 'yellow', topics: ['descriptions'],
      examples: [
        x('Un taxi ____ espera en la puerta.', 'amarillo', 'Um táxi amarelo espera na porta.'),
        x('Quiero las flores ____.', 'amarillas', 'Quero as flores amarelas.'),
        x('Los plátanos maduros son ____.', 'amarillos', 'As bananas maduras são amarelas.'),
      ],
    }),
    s('corto', 'adjective', {
      definition: 'de poca longitud o que dura poco',
      definitionPt: 'de pouco comprimento ou que dura pouco',
      translationPt: 'curto', english: 'short', topics: ['descriptions'],
      antonym: ['largo', 'comprido'],
      examples: [
        x('Los días de invierno son ____.', 'cortos', 'Os dias de inverno são curtos.'),
        x('Me gusta tu pelo ____.', 'corto', 'Gosto do seu cabelo curto.'),
        x('Esta falda es muy ____.', 'corta', 'Esta saia é muito curta.'),
      ],
    }),
    s('ancho', 'adjective', {
      definition: 'que mide mucho de un lado al otro',
      definitionPt: 'que mede muito de um lado ao outro',
      translationPt: 'largo', english: 'wide', topics: ['descriptions'],
      antonym: ['estrecho', 'estreito'],
      examples: [
        x('La avenida es muy ____.', 'ancha', 'A avenida é muito larga.'),
        x('Estos pantalones son demasiado ____.', 'anchos', 'Esta calça é larga demais.'),
        x('El río es ____ y profundo.', 'ancho', 'O rio é largo e profundo.'),
      ],
    }),
    s('pobre', 'adjective', {
      definition: 'que tiene muy poco dinero',
      definitionPt: 'que tem muito pouco dinheiro',
      translationPt: 'pobre', english: 'poor', topics: ['money', 'people'],
      antonym: ['rico', 'rico'],
      examples: [
        x('Nació en una familia ____.', 'pobre', 'Nasceu em uma família pobre.', 'pp'),
        x('Los países más ____ necesitan ayuda.', 'pobres', 'Os países mais pobres precisam de ajuda.'),
        x('El ____ gato está mojado.', 'pobre', 'O pobre gato está molhado.'),
      ],
    }),
    s('divertido', 'adjective', {
      definition: 'que nos hace reír o pasarlo bien',
      definitionPt: 'que nos faz rir ou nos divertir',
      translationPt: 'divertido', english: 'fun, funny', topics: ['feelings', 'hobbies'],
      antonym: ['aburrido', 'chato'],
      examples: [
        x('El parque acuático es muy ____.', 'divertido', 'O parque aquático é muito divertido.'),
        x('Mis primas son muy ____.', 'divertidas', 'Minhas primas são muito divertidas.'),
        x('¡Qué juego tan ____!', 'divertido', 'Que jogo divertido!'),
      ],
    }),
    s('verano', 'noun', {
      definition: 'la estación más caliente del año',
      definitionPt: 'a estação mais quente do ano',
      translationPt: 'verão', english: 'summer', gender: 'm', topics: ['time', 'nature'],
      antonym: ['invierno', 'inverno'],
      examples: [
        x('En ____ cenamos en la terraza.', 'verano', 'No verão jantamos na varanda.'),
        x('Los ____ aquí son cortos.', 'veranos', 'Os verões aqui são curtos.'),
        x('Este ____ viajo a Chile.', 'verano', 'Neste verão viajo para o Chile.'),
      ],
    }),
    s('vacaciones', 'noun', {
      definition: 'días sin trabajo ni clases',
      definitionPt: 'dias sem trabalho nem aulas',
      translationPt: 'férias', english: 'vacation, holidays', gender: 'f', topics: ['time', 'hobbies'],
      examples: [
        x('Estoy de ____ hasta el lunes.', 'vacaciones', 'Estou de férias até segunda.'),
        x('Mis ____ empiezan mañana.', 'vacaciones', 'Minhas férias começam amanhã.'),
        x('¡Felices ____!', 'vacaciones', 'Boas férias!'),
      ],
    }),
    s('hotel', 'noun', {
      definition: 'edificio donde los viajeros pagan por dormir',
      definitionPt: 'prédio onde os viajantes pagam para dormir',
      translationPt: 'hotel', english: 'hotel', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ tiene piscina.', 'hotel', 'O hotel tem piscina.'),
        x('Los ____ del puerto son ruidosos.', 'hoteles', 'Os hotéis do porto são barulhentos.'),
        x('Volvemos al ____ a medianoche.', 'hotel', 'Voltamos para o hotel à meia-noite.'),
      ],
    }),
    s('habitación', 'noun', {
      definition: 'cuarto de una casa o de un hotel',
      definitionPt: 'quarto de uma casa ou de um hotel',
      translationPt: 'quarto', english: 'room', gender: 'f', topics: ['home', 'places'],
      synonyms: { cuarto: 'quarto' },
      examples: [
        x('Una ____ doble con desayuno, por favor.', 'habitación', 'Um quarto duplo com café da manhã, por favor.'),
        x('Las ____ tienen vista al mar.', 'habitaciones', 'Os quartos têm vista para o mar.'),
        x('Mi ____ está en el quinto piso.', 'habitación', 'Meu quarto fica no quinto andar.'),
      ],
    }),
    s('llave', 'noun', {
      definition: 'objeto de metal para abrir una puerta',
      definitionPt: 'objeto de metal para abrir uma porta',
      translationPt: 'chave', english: 'key', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ de la 304, por favor.', 'llave', 'A chave do 304, por favor.'),
        x('Perdí las ____ del coche.', 'llaves', 'Perdi as chaves do carro.', 'pp'),
        x('Dejo la ____ debajo de la maceta.', 'llave', 'Deixo a chave embaixo do vaso.'),
      ],
    }),
    s('arena', 'noun', {
      definition: 'tierra muy fina de la playa',
      definitionPt: 'terra muito fina da praia',
      translationPt: 'areia', english: 'sand', gender: 'f', topics: ['nature'],
      examples: [
        x('Hay ____ en mis zapatos.', 'arena', 'Tem areia nos meus sapatos.'),
        x('La ____ quema a mediodía.', 'arena', 'A areia queima ao meio-dia.'),
        x('Hacen una torre de ____.', 'arena', 'Fazem uma torre de areia.'),
      ],
    }),
    s('ola', 'noun', {
      definition: 'agua del mar que sube y baja',
      definitionPt: 'água do mar que sobe e desce',
      translationPt: 'onda', english: 'wave', gender: 'f', topics: ['nature'],
      examples: [
        x('Una ____ enorme moja a los turistas.', 'ola', 'Uma onda enorme molha os turistas.'),
        x('Hoy no hay ____ para surfear.', 'olas', 'Hoje não tem ondas para surfar.'),
        x('La ____ se lleva el castillo.', 'ola', 'A onda leva o castelo embora.'),
      ],
    }),
    s('isla', 'noun', {
      definition: 'tierra con agua por todos los lados',
      definitionPt: 'terra com água por todos os lados',
      translationPt: 'ilha', english: 'island', gender: 'f', topics: ['nature', 'places'],
      examples: [
        x('Los leones marinos viven en esa ____.', 'isla', 'Os leões-marinhos moram naquela ilha.'),
        x('Grecia tiene miles de ____.', 'islas', 'A Grécia tem milhares de ilhas.'),
        x('Vamos a la ____ en lancha.', 'isla', 'Vamos para a ilha de lancha.'),
      ],
    }),
    s('pez', 'noun', {
      definition: 'animal que vive en el agua y nada',
      definitionPt: 'animal que vive na água e nada',
      translationPt: 'peixe (vivo)', english: 'fish', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ azul nada entre mis pies.', 'pez', 'Um peixe azul nada entre os meus pés.'),
        x('En el acuario hay ____ de colores.', 'peces', 'No aquário tem peixes coloridos.'),
        x('Mi hijo quiere un ____ para su cumpleaños.', 'pez', 'Meu filho quer um peixe de aniversário.'),
      ],
    }),
    s('pescado', 'noun', {
      definition: 'animal del mar en el plato, listo para comer',
      definitionPt: 'animal do mar no prato, pronto para comer',
      translationPt: 'peixe (comida)', english: 'fish (food)', gender: 'm', topics: ['food'],
      examples: [
        x('El ____ a la plancha está delicioso.', 'pescado', 'O peixe na chapa está delicioso.'),
        x('Compramos ____ fresco en el puerto.', 'pescado', 'Compramos peixe fresco no porto.'),
        x('Los ____ están sobre el hielo.', 'pescados', 'Os peixes estão sobre o gelo.'),
      ],
    }),
    s('camisa', 'noun', {
      definition: 'prenda con botones para la parte de arriba del cuerpo',
      definitionPt: 'peça de roupa com botões para a parte de cima do corpo',
      translationPt: 'camisa', english: 'shirt', gender: 'f', topics: ['home'],
      examples: [
        x('Mi padre lleva una ____ blanca.', 'camisa', 'Meu pai está de camisa branca.'),
        x('Plancho las ____ los domingos.', 'camisas', 'Passo as camisas aos domingos.'),
        x('A esta ____ le falta un botón.', 'camisa', 'Falta um botão nesta camisa.'),
      ],
    }),
    s('zapato', 'noun', {
      definition: 'lo que llevamos en los pies para salir a la calle',
      definitionPt: 'o que usamos nos pés para sair à rua',
      translationPt: 'sapato', english: 'shoe', gender: 'm', topics: ['home'],
      examples: [
        x('Estos ____ me quedan pequeños.', 'zapatos', 'Estes sapatos ficam pequenos em mim.'),
        x('Perdí un ____ en la playa.', 'zapato', 'Perdi um sapato na praia.', 'pp'),
        x('Necesito ____ negros para la boda.', 'zapatos', 'Preciso de sapatos pretos para o casamento.'),
      ],
    }),
    s('vestido', 'noun', {
      definition: 'prenda de mujer de una sola pieza',
      definitionPt: 'peça de roupa de mulher de uma peça só',
      translationPt: 'vestido', english: 'dress', gender: 'm', topics: ['home'],
      examples: [
        x('La novia lleva un ____ sencillo.', 'vestido', 'A noiva usa um vestido simples.'),
        x('Me pruebo tres ____ y no compro ninguno.', 'vestidos', 'Experimento três vestidos e não compro nenhum.'),
        x('Ese ____ rojo es precioso.', 'vestido', 'Esse vestido vermelho é lindo.'),
      ],
    }),
    s('sombrero', 'noun', {
      definition: 'lo que ponemos en la cabeza contra el sol',
      definitionPt: 'o que pomos na cabeça contra o sol',
      translationPt: 'chapéu', english: 'hat', gender: 'm', topics: ['home'],
      examples: [
        x('El viento se lleva mi ____.', 'sombrero', 'O vento leva o meu chapéu.'),
        x('Venden ____ de paja.', 'sombreros', 'Vendem chapéus de palha.'),
        x('Con ese ____ pareces una actriz.', 'sombrero', 'Com esse chapéu você parece uma atriz.'),
      ],
    }),
    s('bolsa', 'noun', {
      definition: 'objeto de plástico, papel o tela para llevar cosas',
      definitionPt: 'objeto de plástico, papel ou tecido para levar coisas',
      translationPt: 'sacola', english: 'bag', gender: 'f', topics: ['home'],
      examples: [
        x('¿Quiere una ____?', 'bolsa', 'A senhora quer uma sacola?'),
        x('Llevo las ____ del supermercado.', 'bolsas', 'Levo as sacolas do supermercado.'),
        x('Hay fruta en esa ____.', 'bolsa', 'Tem fruta nessa sacola.'),
      ],
    }),
    s('tienda', 'noun', {
      definition: 'lugar donde venden cosas',
      definitionPt: 'lugar onde vendem coisas',
      translationPt: 'loja', english: 'store, shop', gender: 'f', topics: ['places', 'money'],
      examples: [
        x('La ____ de ropa abre a las diez.', 'tienda', 'A loja de roupas abre às dez.'),
        x('Las ____ de lujo están en la calle 20.', 'tiendas', 'As lojas de luxo ficam na rua 20.'),
        x('Trabajo en una ____ de juguetes.', 'tienda', 'Trabalho em uma loja de brinquedos.'),
      ],
    }),
    s('tarjeta', 'noun', {
      definition: 'pieza de plástico para pagar',
      definitionPt: 'peça de plástico para pagar',
      translationPt: 'cartão', english: 'card', gender: 'f', topics: ['money'],
      examples: [
        x('¿Puedo pagar con ____?', 'tarjeta', 'Posso pagar com cartão?'),
        x('Perdí mi ____ de crédito.', 'tarjeta', 'Perdi meu cartão de crédito.', 'pp'),
        x('Aquí aceptan todas las ____.', 'tarjetas', 'Aqui aceitam todos os cartões.'),
      ],
    }),
    s('banco', 'noun', {
      definition: 'lugar donde se guarda el dinero; también, asiento largo de un parque',
      definitionPt: 'lugar onde se guarda o dinheiro; também, assento comprido de um parque',
      translationPt: 'banco', english: 'bank; bench', gender: 'm', topics: ['money', 'places'],
      examples: [
        x('El ____ cierra a las tres.', 'banco', 'O banco fecha às três.'),
        x('Nos sentamos en un ____ del parque.', 'banco', 'Nós nos sentamos em um banco do parque.'),
        x('Los ____ cobran por todo.', 'bancos', 'Os bancos cobram por tudo.'),
      ],
    }),
    s('billete', 'noun', {
      definition: 'dinero de papel; también, papel para viajar en avión o en tren',
      definitionPt: 'dinheiro de papel; também, papel para viajar de avião ou de trem',
      translationPt: 'nota; passagem', english: 'bill; ticket', gender: 'm', topics: ['money', 'transport'],
      examples: [
        x('Solo tengo un ____ de cien.', 'billete', 'Só tenho uma nota de cem.'),
        x('Compré los ____ de avión.', 'billetes', 'Comprei as passagens de avião.', 'pp'),
        x('¿Cuánto cuesta el ____ de ida y vuelta?', 'billete', 'Quanto custa a passagem de ida e volta?'),
      ],
    }),
    s('coche', 'noun', {
      definition: 'vehículo de cuatro ruedas para pocas personas',
      definitionPt: 'veículo de quatro rodas para poucas pessoas',
      translationPt: 'carro', english: 'car', gender: 'm', topics: ['transport'],
      synonyms: { carro: 'carro' },
      examples: [
        x('Mi ____ no arranca.', 'coche', 'Meu carro não pega.'),
        x('Hay ____ de lujo en cada esquina.', 'coches', 'Tem carros de luxo em cada esquina.'),
        x('Vamos en ____ hasta el faro.', 'coche', 'Vamos de carro até o farol.'),
      ],
    }),
    s('estrella', 'noun', {
      definition: 'punto de luz en el cielo de noche',
      definitionPt: 'ponto de luz no céu à noite',
      translationPt: 'estrela', english: 'star', gender: 'f', topics: ['nature'],
      examples: [
        x('Se ven miles de ____.', 'estrellas', 'Dá para ver milhares de estrelas.'),
        x('Es un hotel de cinco ____.', 'estrellas', 'É um hotel de cinco estrelas.'),
        x('Pide un deseo a la primera ____.', 'estrella', 'Faça um pedido para a primeira estrela.', 'i'),
      ],
    }),
    s('viento', 'noun', {
      definition: 'aire que se mueve',
      definitionPt: 'ar que se move',
      translationPt: 'vento', english: 'wind', gender: 'm', topics: ['nature'],
      examples: [
        x('Hoy hay mucho ____ en la playa.', 'viento', 'Hoje tem muito vento na praia.'),
        x('El ____ cierra la puerta.', 'viento', 'O vento fecha a porta.'),
        x('Los ____ del sur traen frío.', 'vientos', 'Os ventos do sul trazem frio.'),
      ],
    }),
  ],
}
