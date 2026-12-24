import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { salentoTalk } from '../phrases/b1-salento.ts'

// City 26: Salento. Coffee country and the tallest palm trees in the world: farm life, plants and
// small animals.

const s = spanishSense('B1')

export const phase26: Phase = {
  id: 'es:b1:02',
  number: 26,
  cefr: 'B1',
  city: 'Salento',
  region: 'Colômbia',
  arrival: 'O motorhome sacode até o vale de Cocora, onde as palmeiras são tão altas que somem na névoa. Dormimos numa fazenda de café: o galo canta cedo e todo mundo tem serviço.',
  senses: [
    s('campo', 'noun', {
      definition: 'tierra fuera de la ciudad; también, lugar para jugar al fútbol',
      definitionPt: 'terra fora da cidade; também, lugar para jogar futebol',
      translationPt: 'campo, roça', english: 'countryside; field', gender: 'm', topics: ['nature', 'sports'],
      antonym: ['ciudad', 'cidade'],
      examples: [
        x('Me levanto temprano en el ____.', 'campo', 'Eu me levanto cedo no campo.'),
        x('Los ____ de café están en flor.', 'campos', 'Os campos de café estão em flor.'),
        x('El ____ de fútbol está mojado.', 'campo', 'O campo de futebol está molhado.'),
      ],
    }),
    s('cosecha', 'noun', {
      definition: 'momento de recoger lo que dio la tierra',
      definitionPt: 'momento de colher o que a terra deu',
      translationPt: 'colheita, safra', english: 'harvest', gender: 'f', topics: ['nature', 'work'],
      examples: [
        x('La ____ empieza en octubre.', 'cosecha', 'A colheita começa em outubro.'),
        x('Este año tuvimos dos ____.', 'cosechas', 'Este ano tivemos duas colheitas.', 'pp'),
        x('Toda la familia ayuda en la ____.', 'cosecha', 'A família toda ajuda na colheita.'),
      ],
    }),
    s('semilla', 'noun', {
      definition: 'parte pequeña de la que nace una planta',
      definitionPt: 'parte pequena da qual nasce uma planta',
      translationPt: 'semente', english: 'seed', gender: 'f', topics: ['nature'],
      examples: [
        x('Guarda las ____ para el año que viene.', 'semillas', 'Guarde as sementes para o ano que vem.', 'i'),
        x('De una ____ sale una palma enorme.', 'semilla', 'De uma semente sai uma palmeira enorme.'),
        x('El café es la ____ de una fruta roja.', 'semilla', 'O café é a semente de uma fruta vermelha.'),
      ],
    }),
    s('hoja', 'noun', {
      definition: 'parte verde de los árboles; también, página de papel',
      definitionPt: 'parte verde das árvores; também, página de papel',
      translationPt: 'folha', english: 'leaf; sheet', gender: 'f', topics: ['nature', 'work'],
      examples: [
        x('Las ____ caen en otoño.', 'hojas', 'As folhas caem no outono.'),
        x('Dame una ____ para escribir.', 'hoja', 'Me dê uma folha para escrever.', 'i'),
        x('Una ____ me cayó en la cabeza.', 'hoja', 'Uma folha caiu na minha cabeça.', 'pp'),
      ],
    }),
    s('raíz', 'noun', {
      definition: 'parte de la planta que está bajo la tierra',
      definitionPt: 'parte da planta que está embaixo da terra',
      translationPt: 'raiz', english: 'root', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ rompió el suelo del patio.', 'raíz', 'A raiz quebrou o chão do quintal.', 'pp'),
        x('Mis ____ están en esta finca.', 'raíces', 'Minhas raízes estão nesta fazenda.'),
        x('Hay que ir a la ____ del problema.', 'raíz', 'É preciso ir à raiz do problema.'),
      ],
    }),
    s('rama', 'noun', {
      definition: 'brazo de un árbol',
      definitionPt: 'braço de uma árvore',
      translationPt: 'galho, ramo', english: 'branch', gender: 'f', topics: ['nature'],
      examples: [
        x('Un pájaro canta en la ____.', 'rama', 'Um pássaro canta no galho.'),
        x('El viento rompió varias ____.', 'ramas', 'O vento quebrou vários galhos.', 'pp'),
        x('El gato no baja de la ____.', 'rama', 'O gato não desce do galho.'),
      ],
      note: 'Falso amigo: gallo é o galo, não o galho.',
    }),
    s('tronco', 'noun', {
      definition: 'parte gruesa y dura de un árbol',
      definitionPt: 'parte grossa e dura de uma árvore',
      translationPt: 'tronco', english: 'trunk', gender: 'm', topics: ['nature'],
      examples: [
        x('Nos sentamos en un ____.', 'tronco', 'Nós nos sentamos em um tronco.'),
        x('El ____ de la palma es blanco.', 'tronco', 'O tronco da palmeira é branco.'),
        x('Usaron ____ para hacer el puente.', 'troncos', 'Usaram troncos para fazer a ponte.', 'pp'),
      ],
    }),
    s('planta', 'noun', {
      definition: 'ser vivo verde que nace en la tierra; también, piso de un edificio',
      definitionPt: 'ser vivo verde que nasce na terra; também, andar de um prédio',
      translationPt: 'planta; andar', english: 'plant; floor', gender: 'f', topics: ['nature', 'places'],
      examples: [
        x('Esta ____ necesita poca agua.', 'planta', 'Esta planta precisa de pouca água.'),
        x('Mi abuela habla con sus ____.', 'plantas', 'Minha avó conversa com as plantas dela.'),
        x('La oficina está en la tercera ____.', 'planta', 'O escritório fica no terceiro andar.'),
      ],
    }),
    s('cultivo', 'noun', {
      definition: 'lo que se siembra en un campo',
      definitionPt: 'o que se planta em um campo',
      translationPt: 'cultivo, plantação', english: 'crop, cultivation', gender: 'm', topics: ['nature', 'work'],
      examples: [
        x('El café es el ____ principal.', 'cultivo', 'O café é o cultivo principal.'),
        x('La lluvia dañó los ____.', 'cultivos', 'A chuva estragou as plantações.', 'pp'),
        x('Viven del ____ de flores.', 'cultivo', 'Vivem do cultivo de flores.'),
      ],
    }),
    s('agricultura', 'noun', {
      definition: 'trabajo de la tierra para tener alimentos',
      definitionPt: 'trabalho da terra para ter alimentos',
      translationPt: 'agricultura', english: 'agriculture', gender: 'f', topics: ['work', 'nature'],
      examples: [
        x('La ____ da trabajo a todo el valle.', 'agricultura', 'A agricultura dá trabalho ao vale todo.'),
        x('Mi tía estudia ____ sin químicos.', 'agricultura', 'Minha tia estuda agricultura sem químicos.'),
        x('Sin agua no hay ____.', 'agricultura', 'Sem água não há agricultura.'),
      ],
    }),
    s('campesino', 'noun', {
      definition: 'persona que vive y trabaja en el campo',
      definitionPt: 'pessoa que mora e trabalha no campo',
      translationPt: 'camponês, trabalhador rural', english: 'farmer, peasant', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ lleva sombrero y machete.', 'campesino', 'O camponês usa chapéu e facão.'),
        x('Los ____ madrugan todos los días.', 'campesinos', 'Os camponeses madrugam todos os dias.'),
        x('Mi abuelo fue ____.', 'campesino', 'Meu avô foi camponês.', 'pp'),
      ],
    }),
    s('finca', 'noun', {
      definition: 'casa de campo con tierra para trabajar',
      definitionPt: 'casa de campo com terra para trabalhar',
      translationPt: 'sítio, fazenda', english: 'farm, country estate', gender: 'f', topics: ['places', 'nature'],
      examples: [
        x('Pasamos la Navidad en la ____.', 'finca', 'Passamos o Natal no sítio.'),
        x('Hay muchas ____ de café por aquí.', 'fincas', 'Tem muitas fazendas de café por aqui.'),
        x('La ____ tiene caballos y dos perros.', 'finca', 'O sítio tem cavalos e dois cachorros.'),
      ],
    }),
    s('colina', 'noun', {
      definition: 'montaña pequeña',
      definitionPt: 'montanha pequena',
      translationPt: 'colina, morro', english: 'hill', gender: 'f', topics: ['nature'],
      examples: [
        x('La casa está en lo alto de la ____.', 'colina', 'A casa fica no alto da colina.'),
        x('El valle está rodeado de ____ verdes.', 'colinas', 'O vale é cercado de colinas verdes.'),
        x('Bajamos la ____ en bicicleta.', 'colina', 'Descemos a colina de bicicleta.', 'pp'),
      ],
    }),
    s('niebla', 'noun', {
      definition: 'nube muy baja que no deja ver',
      definitionPt: 'nuvem muito baixa que não deixa ver',
      translationPt: 'névoa, neblina', english: 'fog', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ cubre las palmas.', 'niebla', 'A névoa cobre as palmeiras.'),
        x('Con esta ____ no puedo conducir.', 'niebla', 'Com esta neblina não consigo dirigir.'),
        x('Por la mañana siempre hay ____.', 'niebla', 'De manhã sempre tem neblina.'),
      ],
    }),
    s('cerdo', 'noun', {
      definition: 'animal gordo de granja que da jamón',
      definitionPt: 'animal gordo de fazenda que dá presunto',
      translationPt: 'porco', english: 'pig, pork', gender: 'm', topics: ['animals', 'food'],
      examples: [
        x('El ____ duerme en el barro.', 'cerdo', 'O porco dorme na lama.'),
        x('No como carne de ____.', 'cerdo', 'Não como carne de porco.'),
        x('Crían ____ y ovejas.', 'cerdos', 'Criam porcos e ovelhas.'),
      ],
      note: 'Muda de país para país: chancho, puerco, cochino.',
    }),
    s('gallo', 'noun', {
      definition: 'animal que canta al salir el sol',
      definitionPt: 'animal que canta ao nascer do sol',
      translationPt: 'galo', english: 'rooster', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ me despertó a las cuatro.', 'gallo', 'O galo me acordou às quatro.', 'pp'),
        x('Los ____ pelean por el territorio.', 'gallos', 'Os galos brigam pelo território.'),
        x('Mi vecino tiene un ____ muy ruidoso.', 'gallo', 'Meu vizinho tem um galo muito barulhento.'),
      ],
    }),
    s('abeja', 'noun', {
      definition: 'insecto que hace miel',
      definitionPt: 'inseto que faz mel',
      translationPt: 'abelha', english: 'bee', gender: 'f', topics: ['animals'],
      examples: [
        x('Una ____ entró en el motorhome.', 'abeja', 'Uma abelha entrou no motorhome.', 'pp'),
        x('Las ____ visitan las flores del café.', 'abejas', 'As abelhas visitam as flores do café.'),
        x('Le picó una ____ en el dedo.', 'abeja', 'Uma abelha picou o dedo dele.', 'pp'),
      ],
    }),
    s('mariposa', 'noun', {
      definition: 'insecto con alas grandes de colores',
      definitionPt: 'inseto com asas grandes e coloridas',
      translationPt: 'borboleta', english: 'butterfly', gender: 'f', topics: ['animals'],
      examples: [
        x('Vimos una ____ azul enorme.', 'mariposa', 'Vimos uma borboleta azul enorme.', 'pp'),
        x('Tengo ____ en el estómago.', 'mariposas', 'Estou com borboletas no estômago.'),
        x('La ____ vive pocas semanas.', 'mariposa', 'A borboleta vive poucas semanas.'),
      ],
    }),
    s('insecto', 'noun', {
      definition: 'animal muy pequeño de seis patas',
      definitionPt: 'animal muito pequeno de seis patas',
      translationPt: 'inseto', english: 'insect', gender: 'm', topics: ['animals'],
      examples: [
        x('Hay un ____ raro en mi cama.', 'insecto', 'Tem um inseto estranho na minha cama.'),
        x('Los ____ ayudan a las plantas.', 'insectos', 'Os insetos ajudam as plantas.'),
        x('¿Este ____ pica?', 'insecto', 'Este inseto pica?'),
      ],
    }),
    s('mosca', 'noun', {
      definition: 'animal pequeño con alas que molesta en la comida',
      definitionPt: 'animal pequeno com asas que incomoda na comida',
      translationPt: 'mosca', english: 'fly', gender: 'f', topics: ['animals'],
      examples: [
        x('Hay una ____ en mi sopa.', 'mosca', 'Tem uma mosca na minha sopa.'),
        x('Cierra la ventana, que entran ____.', 'moscas', 'Feche a janela, que entram moscas.', 'i'),
        x('No le hace daño ni a una ____.', 'mosca', 'Não faz mal nem a uma mosca.'),
      ],
    }),
    s('madrugada', 'noun', {
      definition: 'horas entre la medianoche y la salida del sol',
      definitionPt: 'horas entre a meia-noite e o nascer do sol',
      translationPt: 'madrugada', english: 'early morning, small hours', gender: 'f', topics: ['time'],
      examples: [
        x('Llegaron a las tres de la ____.', 'madrugada', 'Chegaram às três da madrugada.', 'pp'),
        x('En la ____ hace mucho frío.', 'madrugada', 'De madrugada faz muito frio.'),
        x('Trabaja en las ____.', 'madrugadas', 'Trabalha nas madrugadas.'),
      ],
    }),
    s('amanecer', 'noun', {
      definition: 'momento en que sale el sol',
      definitionPt: 'momento em que o sol sai',
      translationPt: 'amanhecer', english: 'dawn, sunrise', gender: 'm', topics: ['time', 'nature'],
      antonym: ['atardecer', 'entardecer'],
      examples: [
        x('Vimos el ____ desde la montaña.', 'amanecer', 'Vimos o amanhecer da montanha.', 'pp'),
        x('Salimos al ____.', 'amanecer', 'Saímos ao amanhecer.'),
        x('Los ____ de aquí son rosados.', 'amaneceres', 'Os amanheceres daqui são rosados.'),
      ],
    }),
    s('grano', 'noun', {
      definition: 'semilla pequeña, como la del café o el arroz; también, punto rojo en la piel',
      definitionPt: 'semente pequena, como a do café ou do arroz; também, ponto vermelho na pele',
      translationPt: 'grão; espinha', english: 'grain, bean; pimple', gender: 'm', topics: ['food', 'health'],
      examples: [
        x('Muele los ____ de café a mano.', 'granos', 'Mói os grãos de café à mão.'),
        x('Tengo un ____ en la nariz.', 'grano', 'Estou com uma espinha no nariz.'),
        x('Cada ____ se elige a mano.', 'grano', 'Cada grão é escolhido à mão.'),
      ],
      note: 'Ir al grano = ir direto ao ponto.',
    }),
    s('saco', 'noun', {
      definition: 'bolsa grande de tela fuerte; en América, también, chaqueta',
      definitionPt: 'bolsa grande de tecido forte; na América, também, paletó',
      translationPt: 'saco; paletó', english: 'sack; jacket', gender: 'm', topics: ['work'],
      examples: [
        x('Cada ____ pesa setenta kilos.', 'saco', 'Cada saco pesa setenta quilos.'),
        x('Los burros llevan los ____ de café.', 'sacos', 'Os burros levam os sacos de café.'),
        x('Ponte el ____, que hace frío.', 'saco', 'Ponha o paletó, que está frio.', 'i'),
      ],
      note: 'Saco plástico de mercado é bolsa.',
    }),
    s('producción', 'noun', {
      definition: 'cantidad de cosas que se hacen o se cultivan',
      definitionPt: 'quantidade de coisas que se fazem ou se cultivam',
      translationPt: 'produção', english: 'production', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ de café bajó este año.', 'producción', 'A produção de café caiu este ano.', 'pp'),
        x('Es una ____ pequeña y familiar.', 'producción', 'É uma produção pequena e familiar.'),
        x('Las ____ de cine cuestan mucho.', 'producciones', 'As produções de cinema custam muito.'),
      ],
    }),
    s('terreno', 'noun', {
      definition: 'espacio de tierra para construir o cultivar',
      definitionPt: 'espaço de terra para construir ou cultivar',
      translationPt: 'terreno', english: 'land, plot', gender: 'm', topics: ['places', 'nature'],
      examples: [
        x('Compraron un ____ junto al río.', 'terreno', 'Compraram um terreno ao lado do rio.', 'pp'),
        x('El ____ es muy irregular.', 'terreno', 'O terreno é muito irregular.'),
        x('Los ____ del valle son caros.', 'terrenos', 'Os terrenos do vale são caros.'),
      ],
    }),
    s('burro', 'noun', {
      definition: 'animal parecido al caballo, pequeño y con orejas largas',
      definitionPt: 'animal parecido com o cavalo, pequeno e com orelhas compridas',
      translationPt: 'burro, jumento', english: 'donkey', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ no quiere subir.', 'burro', 'O burro não quer subir.'),
        x('Antes usaban ____ para llevar el café.', 'burros', 'Antes usavam burros para levar o café.', 'im'),
        x('Nos cruzamos con un ____ en la carretera.', 'burro', 'Cruzamos com um burro na estrada.', 'pp'),
      ],
    }),
    s('cabra', 'noun', {
      definition: 'animal con cuernos y barba que da leche',
      definitionPt: 'animal com chifres e barba que dá leite',
      translationPt: 'cabra', english: 'goat', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ se comió mi sombrero.', 'cabra', 'A cabra comeu o meu chapéu.', 'pp'),
        x('Hacen queso de ____.', 'cabra', 'Fazem queijo de cabra.'),
        x('Las ____ suben por las rocas.', 'cabras', 'As cabras sobem pelas pedras.'),
      ],
    }),
    s('conejo', 'noun', {
      definition: 'animal pequeño de orejas largas que salta',
      definitionPt: 'animal pequeno de orelhas compridas que pula',
      translationPt: 'coelho', english: 'rabbit', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ vive debajo de la casa.', 'conejo', 'O coelho mora embaixo da casa.'),
        x('Los ____ se comieron las verduras.', 'conejos', 'Os coelhos comeram as verduras.', 'pp'),
        x('Mi hija le puso nombre al ____.', 'conejo', 'Minha filha deu nome ao coelho.', 'pp'),
      ],
    }),
    s('palo', 'noun', {
      definition: 'trozo largo de madera',
      definitionPt: 'pedaço comprido de madeira',
      translationPt: 'pau, vara', english: 'stick', gender: 'm', topics: ['nature', 'home'],
      examples: [
        x('Camina con un ____ por el sendero.', 'palo', 'Caminha com uma vara pela trilha.'),
        x('El perro trae el ____ otra vez.', 'palo', 'O cachorro traz o pau de novo.'),
        x('Hicieron la casa con ____ y barro.', 'palos', 'Fizeram a casa com paus e barro.', 'pp'),
      ],
      note: 'De tal palo, tal astilla = tal pai, tal filho.',
    }),
    s('pozo', 'noun', {
      definition: 'agujero hondo en la tierra para sacar agua',
      definitionPt: 'buraco fundo na terra para tirar água',
      translationPt: 'poço', english: 'well', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ de la finca nunca se seca.', 'pozo', 'O poço do sítio nunca seca.'),
        x('Se cayó una moneda al ____.', 'pozo', 'Caiu uma moeda no poço.', 'pp'),
        x('Abrieron dos ____ nuevos.', 'pozos', 'Abriram dois poços novos.', 'pp'),
      ],
    }),
    s('ganado', 'noun', {
      definition: 'vacas y otros animales de granja, en grupo',
      definitionPt: 'vacas e outros animais de fazenda, em grupo',
      translationPt: 'gado', english: 'cattle, livestock', gender: 'm', topics: ['animals', 'work'],
      examples: [
        x('El ____ cruza la carretera.', 'ganado', 'O gado atravessa a estrada.'),
        x('Vende ____ en la feria.', 'ganado', 'Vende gado na feira.'),
        x('El perro cuida el ____.', 'ganado', 'O cachorro cuida do gado.'),
      ],
    }),
    s('toro', 'noun', {
      definition: 'el macho de la vaca',
      definitionPt: 'o macho da vaca',
      translationPt: 'touro', english: 'bull', gender: 'm', topics: ['animals'],
      examples: [
        x('No entres, hay un ____ suelto.', 'toro', 'Não entre, tem um touro solto.'),
        x('Los ____ pesan más de media tonelada.', 'toros', 'Os touros pesam mais de meia tonelada.'),
        x('El ____ nos miró sin moverse.', 'toro', 'O touro olhou para nós sem se mexer.', 'pp'),
      ],
    }),
    s('cultivar', 'verb', {
      definition: 'trabajar la tierra para tener plantas',
      definitionPt: 'trabalhar a terra para ter plantas',
      translationPt: 'cultivar', english: 'to grow, to cultivate', topics: ['nature', 'work'],
      examples: [
        x('Mi familia ____ café desde 1920.', 'cultiva', 'Minha família cultiva café desde 1920.'),
        x('Aquí ____ tabaco.', 'cultivaban', 'Aqui cultivavam tabaco.', 'im'),
        x('Yo ____ tomates en el balcón.', 'cultivo', 'Eu cultivo tomates na varanda.'),
      ],
    }),
    s('sembrar', 'verb', {
      definition: 'poner semillas en la tierra',
      definitionPt: 'pôr sementes na terra',
      translationPt: 'semear, plantar', english: 'to sow, to plant', topics: ['nature', 'work'],
      synonyms: { plantar: 'plantar' },
      examples: [
        x('En marzo ____ el maíz.', 'sembramos', 'Em março plantamos o milho.'),
        x('Quien ____ vientos recoge tormentas.', 'siembra', 'Quem semeia ventos colhe tempestades.'),
        x('Don Julio ____ cien palmas.', 'sembró', 'Seu Julio plantou cem palmeiras.', 'pp'),
      ],
    }),
    s('cavar', 'verb', {
      definition: 'hacer un agujero en la tierra',
      definitionPt: 'fazer um buraco na terra',
      translationPt: 'cavar', english: 'to dig', topics: ['nature', 'actions'],
      examples: [
        x('El perro ____ en el jardín.', 'cava', 'O cachorro cava no jardim.'),
        x('Ayer ____ un pozo.', 'cavamos', 'Ontem cavamos um poço.', 'pp'),
        x('Hay que ____ más hondo.', 'cavar', 'É preciso cavar mais fundo.', 'inf'),
      ],
    }),
    s('extender', 'verb', {
      definition: 'abrir algo para que ocupe más espacio',
      definitionPt: 'abrir algo para que ocupe mais espaço',
      translationPt: 'estender', english: 'to spread, to extend', topics: ['actions'],
      examples: [
        x('____ el café al sol.', 'Extienden', 'Estendem o café ao sol.'),
        x('El campo se ____ hasta el río.', 'extiende', 'O campo se estende até o rio.'),
        x('Yo ____ la manta sobre la hierba.', 'extendí', 'Eu estendi a manta sobre a grama.', 'pp'),
      ],
    }),
    s('repartir', 'verb', {
      definition: 'dar una parte a cada persona',
      definitionPt: 'dar uma parte a cada pessoa',
      translationPt: 'distribuir, repartir', english: 'to hand out, to share', topics: ['actions', 'people'],
      synonyms: { distribuir: 'distribuir' },
      examples: [
        x('La abuela ____ el pastel.', 'reparte', 'A avó reparte o bolo.'),
        x('____ las tierras entre los hijos.', 'Repartieron', 'Repartiram as terras entre os filhos.', 'pp'),
        x('Yo ____ pan por las fincas.', 'reparto', 'Eu entrego pão pelas fazendas.'),
      ],
    }),
    s('transportar', 'verb', {
      definition: 'llevar cosas o personas de un lugar a otro',
      definitionPt: 'levar coisas ou pessoas de um lugar a outro',
      translationPt: 'transportar', english: 'to transport', topics: ['transport', 'work'],
      synonyms: { llevar: 'levar' },
      examples: [
        x('Los jeeps ____ gente y gallinas.', 'transportan', 'Os jipes transportam gente e galinhas.'),
        x('El río ____ la madera.', 'transporta', 'O rio transporta a madeira.'),
        x('Antes lo ____ en mula.', 'transportaban', 'Antes o transportavam em mula.', 'im'),
      ],
    }),
    s('juntar', 'verb', {
      definition: 'poner cosas o personas en el mismo lugar',
      definitionPt: 'pôr coisas ou pessoas no mesmo lugar',
      translationPt: 'juntar', english: 'to gather, to put together', topics: ['actions'],
      synonyms: { unir: 'unir' }, antonym: ['separar', 'separar'],
      examples: [
        x('____ leña para la noche.', 'Juntamos', 'Juntamos lenha para a noite.'),
        x('Si ____ las mesas, cabemos todos.', 'juntas', 'Se você juntar as mesas, cabemos todos.'),
        x('Mi padre ____ dinero para la finca.', 'juntó', 'Meu pai juntou dinheiro para o sítio.', 'pp'),
      ],
    }),
    s('arrancar', 'verb', {
      definition: 'sacar algo con fuerza; también, empezar a funcionar un motor',
      definitionPt: 'tirar algo com força; também, um motor começar a funcionar',
      translationPt: 'arrancar; dar a partida', english: 'to pull out; to start (engine)', topics: ['actions', 'transport'],
      examples: [
        x('El jeep no ____ con el frío.', 'arranca', 'O jipe não pega com o frio.'),
        x('El viento ____ un árbol.', 'arrancó', 'O vento arrancou uma árvore.', 'pp'),
        x('Yo ____ las hierbas malas.', 'arranco', 'Eu arranco as ervas daninhas.'),
      ],
    }),
    s('rural', 'adjective', {
      definition: 'del campo',
      definitionPt: 'do campo',
      translationPt: 'rural', english: 'rural', topics: ['places', 'nature'],
      antonym: ['urbano', 'urbano'],
      examples: [
        x('Da clases en una escuela ____.', 'rural', 'Dá aulas em uma escola rural.'),
        x('La vida ____ tiene otro ritmo.', 'rural', 'A vida rural tem outro ritmo.'),
        x('Los caminos ____ son de tierra.', 'rurales', 'As estradas rurais são de terra.'),
      ],
    }),
    s('vegetal', 'adjective', {
      definition: 'que viene de las plantas',
      definitionPt: 'que vem das plantas',
      translationPt: 'vegetal', english: 'plant-based, vegetable', topics: ['food', 'nature'],
      examples: [
        x('Cocino con aceite ____.', 'vegetal', 'Cozinho com óleo vegetal.'),
        x('Usan colores ____ para la lana.', 'vegetales', 'Usam cores vegetais para a lã.'),
        x('La leche ____ es más cara.', 'vegetal', 'O leite vegetal é mais caro.'),
      ],
    }),
    s('fino', 'adjective', {
      definition: 'delgado; también, elegante',
      definitionPt: 'delgado; também, elegante',
      translationPt: 'fino', english: 'thin; fine', topics: ['descriptions'],
      antonym: ['grueso', 'grosso'],
      examples: [
        x('Corta el queso bien ____.', 'fino', 'Corte o queijo bem fino.', 'i'),
        x('La lluvia ____ moja igual.', 'fina', 'A chuva fina molha do mesmo jeito.'),
        x('Tiene los dedos largos y ____.', 'finos', 'Tem os dedos longos e finos.'),
      ],
    }),
    s('hondo', 'adjective', {
      definition: 'que baja mucho',
      definitionPt: 'que desce muito',
      translationPt: 'fundo', english: 'deep', topics: ['descriptions', 'nature'],
      synonyms: { profundo: 'profundo' },
      examples: [
        x('El río es ____ aquí.', 'hondo', 'O rio é fundo aqui.'),
        x('Respira ____ y mira el valle.', 'hondo', 'Respire fundo e olhe o vale.', 'i'),
        x('Las raíces son muy ____.', 'hondas', 'As raízes são muito fundas.'),
      ],
      note: 'Respirar hondo é "respirar fundo", sempre assim, sem mudar.',
    }),
    s('cercano', 'adjective', {
      definition: 'que está a poca distancia',
      definitionPt: 'que está a pouca distância',
      translationPt: 'próximo', english: 'nearby, close', topics: ['descriptions', 'places'],
      antonym: ['lejano', 'distante'],
      examples: [
        x('Compro en el pueblo más ____.', 'cercano', 'Compro no povoado mais próximo.'),
        x('Solo vino la familia ____.', 'cercana', 'Só veio a família próxima.', 'pp'),
        x('Son amigos muy ____.', 'cercanos', 'São amigos muito próximos.'),
      ],
    }),
    s('local', 'adjective', {
      definition: 'del mismo lugar',
      definitionPt: 'do mesmo lugar',
      translationPt: 'local', english: 'local', topics: ['places'],
      examples: [
        x('El café ____ es excelente.', 'local', 'O café local é excelente.'),
        x('Hablé con la gente ____.', 'local', 'Conversei com as pessoas do lugar.', 'pp'),
        x('Los periódicos ____ hablan de la cosecha.', 'locales', 'Os jornais locais falam da colheita.'),
      ],
    }),
    s('agrícola', 'adjective', {
      definition: 'del trabajo del campo',
      definitionPt: 'do trabalho do campo',
      translationPt: 'agrícola', english: 'agricultural', topics: ['work', 'nature'],
      examples: [
        x('Es una región ____.', 'agrícola', 'É uma região agrícola.'),
        x('Vende máquinas ____.', 'agrícolas', 'Vende máquinas agrícolas.'),
        x('El trabajo ____ es duro.', 'agrícola', 'O trabalho agrícola é duro.'),
      ],
    }),
    s('silencioso', 'adjective', {
      definition: 'que no hace ruido',
      definitionPt: 'que não faz barulho',
      translationPt: 'silencioso', english: 'quiet, silent', topics: ['descriptions'],
      antonym: ['ruidoso', 'barulhento'],
      examples: [
        x('El valle es ____ al atardecer.', 'silencioso', 'O vale é silencioso ao entardecer.'),
        x('Las noches ____ me dan sueño.', 'silenciosas', 'As noites silenciosas me dão sono.'),
        x('Compré un motor más ____.', 'silencioso', 'Comprei um motor mais silencioso.', 'pp'),
      ],
    }),
    s('recientemente', 'adverb', {
      definition: 'hace poco tiempo',
      definitionPt: 'há pouco tempo',
      translationPt: 'recentemente', english: 'recently', topics: ['time'],
      synonyms: { últimamente: 'ultimamente' },
      examples: [
        x('____ abrieron un hotel aquí.', 'Recientemente', 'Recentemente abriram um hotel aqui.', 'pp'),
        x('Se casaron ____.', 'recientemente', 'Casaram-se recentemente.', 'pp'),
        x('La casa fue pintada ____.', 'recientemente', 'A casa foi pintada recentemente.', 'pp'),
      ],
    }),
  ],
  ...salentoTalk,
}
