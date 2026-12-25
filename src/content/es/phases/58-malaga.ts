import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { malagaTalk } from '../phrases/b2-malaga.ts'

// City 58: Málaga. Picasso's birthplace: art, artists and forgeries.

const s = spanishSense('B2')

export const phase58: Phase = {
  id: 'es:b2:08',
  number: 58,
  cefr: 'B2',
  city: 'Málaga',
  region: 'Espanha',
  arrival: 'Aqui nasceu Picasso, e hoje a cidade tem mais de trinta museus. No porto, até os muros são pintados. Hoje você aprende a dizer mais do que "gostei" diante de um quadro.',
  senses: [
    s('lienzo', 'noun', {
      definition: 'tela sobre la que se pinta',
      definitionPt: 'tecido sobre o qual se pinta',
      translationPt: 'tela (de pintura)', english: 'canvas', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ mide tres metros.', 'lienzo', 'A tela mede três metros.'),
        x('Quemó sus ____ para no pasar frío.', 'lienzos', 'Queimou as suas telas para não passar frio.', 'pp'),
        x('Se quedó mirando el ____ en blanco.', 'lienzo', 'Ficou olhando a tela em branco.', 'pp'),
      ],
    }),
    s('retrato', 'noun', {
      definition: 'pintura o foto de una persona',
      definitionPt: 'pintura ou foto de uma pessoa',
      translationPt: 'retrato', english: 'portrait', gender: 'm', topics: ['hobbies', 'people'],
      examples: [
        x('Este ____ me sigue con los ojos.', 'retrato', 'Este retrato me segue com os olhos.'),
        x('Es el vivo ____ de su padre.', 'retrato', 'É a cara do pai.'),
        x('Pintó cien ____ de su mujer.', 'retratos', 'Pintou cem retratos da sua mulher.', 'pp'),
      ],
    }),
    s('pintor', 'noun', {
      definition: 'persona que pinta cuadros o paredes',
      definitionPt: 'pessoa que pinta quadros ou paredes',
      translationPt: 'pintor', english: 'painter', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('El ____ nació en esta plaza.', 'pintor', 'O pintor nasceu nesta praça.', 'pp'),
        x('Mañana vienen los ____ a casa.', 'pintores', 'Amanhã os pintores vêm em casa.'),
        x('La ____ firmaba con nombre de hombre.', 'pintora', 'A pintora assinava com nome de homem.', 'im', { wrong: ['sobrina', 'escritora', 'vecina'] }),
      ],
    }),
    s('escultor', 'noun', {
      definition: 'artista que hace figuras de piedra, madera o metal',
      definitionPt: 'artista que faz figuras de pedra, madeira ou metal',
      translationPt: 'escultor', english: 'sculptor', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('El ____ trabaja con hierro viejo.', 'escultor', 'O escultor trabalha com ferro velho.'),
        x('Una ____ hizo el toro de la entrada.', 'escultora', 'Uma escultora fez o touro da entrada.', 'pp', { wrong: ['escritora', 'vecina', 'profesora'] }),
        x('Los ____ griegos pintaban las estatuas.', 'escultores', 'Os escultores gregos pintavam as estátuas.', 'im'),
      ],
    }),
    s('galería', 'noun', {
      definition: 'lugar donde se muestran y venden obras de arte',
      definitionPt: 'lugar onde se mostram e se vendem obras de arte',
      translationPt: 'galeria', english: 'gallery', gender: 'f', topics: ['places', 'hobbies'],
      examples: [
        x('La ____ cierra los lunes.', 'galería', 'A galeria fecha às segundas.'),
        x('Abrió una ____ en el puerto.', 'galería', 'Abriu uma galeria no porto.', 'pp'),
        x('Hay tres ____ en esta calle.', 'galerías', 'Há três galerias nesta rua.'),
      ],
    }),
    s('exposición', 'noun', {
      definition: 'muestra pública de obras o productos',
      definitionPt: 'mostra pública de obras ou produtos',
      translationPt: 'exposição', english: 'exhibition', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ termina el domingo.', 'exposición', 'A exposição termina no domingo.'),
        x('Vimos una ____ de fotos antiguas.', 'exposición', 'Vimos uma exposição de fotos antigas.', 'pp'),
        x('Evite la ____ al sol.', 'exposición', 'Evite a exposição ao sol.', 'i'),
      ],
    }),
    s('vanguardia', 'noun', {
      definition: 'grupo que va por delante de su tiempo',
      definitionPt: 'grupo que vai à frente do seu tempo',
      translationPt: 'vanguarda', english: 'avant-garde', gender: 'f', topics: ['hobbies', 'time'],
      examples: [
        x('Fue la ____ de su época.', 'vanguardia', 'Foi a vanguarda da sua época.', 'pp'),
        x('Las ____ escandalizaron al público.', 'vanguardias', 'As vanguardas escandalizaram o público.', 'pp'),
        x('Es un hospital de ____.', 'vanguardia', 'É um hospital de vanguarda.'),
      ],
    }),
    s('genio', 'noun', {
      definition: 'persona con un talento enorme; también, mal carácter',
      definitionPt: 'pessoa com um talento enorme; também, gênio ruim',
      translationPt: 'gênio', english: 'genius; temper', gender: 'm', topics: ['people'],
      examples: [
        x('Era un ____ y un pésimo marido.', 'genio', 'Era um gênio e um péssimo marido.', 'im'),
        x('Mi jefa tiene mal ____.', 'genio', 'Minha chefe tem gênio ruim.'),
        x('Los ____ también se equivocan.', 'genios', 'Os gênios também erram.'),
      ],
    }),
    s('creatividad', 'noun', {
      definition: 'capacidad de inventar cosas nuevas',
      definitionPt: 'capacidade de inventar coisas novas',
      translationPt: 'criatividade', english: 'creativity', gender: 'f', topics: ['hobbies', 'work'],
      synonyms: { imaginación: 'imaginação' },
      examples: [
        x('La ____ necesita tiempo libre.', 'creatividad', 'A criatividade precisa de tempo livre.'),
        x('Le sobra ____ y le falta orden.', 'creatividad', 'Sobra-lhe criatividade e falta-lhe ordem.'),
        x('Los niños pintan con ____.', 'creatividad', 'As crianças pintam com criatividade.'),
      ],
    }),
    s('inspiración', 'noun', {
      definition: 'idea que llega de repente y ayuda a crear',
      definitionPt: 'ideia que chega de repente e ajuda a criar',
      translationPt: 'inspiração', english: 'inspiration', gender: 'f', topics: ['hobbies', 'feelings'],
      examples: [
        x('La ____ existe, pero llega trabajando.', 'inspiración', 'A inspiração existe, mas chega trabalhando.'),
        x('Buscaba ____ en los bares.', 'inspiración', 'Procurava inspiração nos bares.', 'im'),
        x('Este mar es mi ____.', 'inspiración', 'Este mar é a minha inspiração.'),
      ],
    }),
    s('abstracto', 'adjective', {
      definition: 'que no representa cosas reconocibles; también, no concreto',
      definitionPt: 'que não representa coisas reconhecíveis; também, não concreto',
      translationPt: 'abstrato', english: 'abstract', topics: ['descriptions', 'hobbies'],
      antonym: ['concreto', 'concreto'],
      examples: [
        x('No entiendo el arte ____.', 'abstracto', 'Não entendo a arte abstrata.'),
        x('Son ideas demasiado ____.', 'abstractas', 'São ideias abstratas demais.'),
        x('Compró un cuadro ____ enorme.', 'abstracto', 'Comprou um quadro abstrato enorme.', 'pp'),
      ],
    }),
    s('estético', 'adjective', {
      definition: 'de la belleza o del aspecto',
      definitionPt: 'da beleza ou da aparência',
      translationPt: 'estético', english: 'aesthetic', topics: ['descriptions'],
      examples: [
        x('El cambio es solo ____.', 'estético', 'A mudança é só estética.'),
        x('Tiene un gran valor ____.', 'estético', 'Tem um grande valor estético.'),
        x('Se hizo una operación ____.', 'estética', 'Fez uma cirurgia estética.', 'pp'),
      ],
    }),
    s('estética', 'noun', {
      definition: 'estilo visual de algo o idea de lo bello',
      definitionPt: 'estilo visual de algo ou ideia do belo',
      translationPt: 'estética', english: 'aesthetics', gender: 'f', topics: ['descriptions', 'hobbies'],
      examples: [
        x('Me gusta la ____ de los años veinte.', 'estética', 'Gosto da estética dos anos vinte.'),
        x('Cuida la ____ de su perfil.', 'estética', 'Ele cuida da estética do seu perfil.'),
        x('Es una silla con buena ____ y mala comodidad.', 'estética', 'É uma cadeira com boa estética e pouco conforto.'),
      ],
    }),
    s('marco', 'noun', {
      definition: 'borde que rodea un cuadro, una puerta o una ventana',
      definitionPt: 'borda que cerca um quadro, uma porta ou uma janela',
      translationPt: 'moldura, batente', english: 'frame', gender: 'm', topics: ['descriptions', 'home'],
      examples: [
        x('El ____ vale más que la pintura.', 'marco', 'A moldura vale mais que a pintura.'),
        x('Se apoyó en el ____ de la puerta.', 'marco', 'Encostou-se no batente da porta.', 'pp'),
        x('Los ____ dorados son del siglo pasado.', 'marcos', 'As molduras douradas são do século passado.'),
      ],
    }),
    s('subasta', 'noun', {
      definition: 'venta en la que gana quien ofrece más dinero',
      definitionPt: 'venda em que ganha quem oferece mais dinheiro',
      translationPt: 'leilão', english: 'auction', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ empezó en mil euros.', 'subasta', 'O leilão começou em mil euros.', 'pp'),
        x('Vendieron la casa en una ____.', 'subasta', 'Venderam a casa num leilão.', 'pp'),
        x('Las ____ me ponen nervioso.', 'subastas', 'Os leilões me deixam nervoso.'),
      ],
    }),
    s('coleccionista', 'noun', {
      definition: 'persona que junta objetos de un mismo tipo',
      definitionPt: 'pessoa que junta objetos de um mesmo tipo',
      translationPt: 'colecionador', english: 'collector', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('Un ____ japonés pagó la fortuna.', 'coleccionista', 'Um colecionador japonês pagou a fortuna.', 'pp'),
        x('Mi tía es ____ de cucharas.', 'coleccionista', 'Minha tia é colecionadora de colheres.'),
        x('Los ____ llegan antes que nadie.', 'coleccionistas', 'Os colecionadores chegam antes de todos.'),
      ],
    }),
    s('restaurar', 'verb', {
      definition: 'reparar una obra antigua para que vuelva a ser como antes',
      definitionPt: 'consertar uma obra antiga para que volte a ser como antes',
      translationPt: 'restaurar', english: 'to restore', topics: ['actions', 'work'],
      examples: [
        x('Están ____ el techo de la iglesia.', 'restaurando', 'Estão restaurando o teto da igreja.'),
        x('____ el mueble de su abuela.', 'Restauró', 'Restaurou o móvel da avó.', 'pp'),
        x('Hay que ____ la confianza.', 'restaurar', 'É preciso restaurar a confiança.', 'inf'),
      ],
    }),
    s('restauración', 'noun', {
      definition: 'trabajo de reparar obras; también, negocio de los restaurantes',
      definitionPt: 'trabalho de consertar obras; também, setor de restaurantes',
      translationPt: 'restauração; ramo de restaurantes', english: 'restoration; catering', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ duró seis años.', 'restauración', 'A restauração durou seis anos.', 'pp'),
        x('Una mala ____ arruinó el fresco.', 'restauración', 'Uma restauração ruim estragou o afresco.', 'pp'),
        x('Trabaja en la ____, de camarero.', 'restauración', 'Trabalha no ramo de restaurantes, como garçom.'),
      ],
    }),
    s('exhibir', 'verb', {
      definition: 'mostrar algo en público',
      definitionPt: 'mostrar algo em público',
      translationPt: 'exibir', english: 'to exhibit, to display', topics: ['actions', 'hobbies'],
      synonyms: { mostrar: 'mostrar' }, antonym: ['ocultar', 'ocultar'],
      examples: [
        x('____ solo la mitad de las obras.', 'Exhiben', 'Exibem só a metade das obras.'),
        x('____ su anillo nuevo toda la cena.', 'Exhibió', 'Exibiu o seu anel novo o jantar todo.', 'pp'),
        x('Quieren ____ el cuadro en París.', 'exhibir', 'Querem exibir o quadro em Paris.', 'inf'),
      ],
    }),
    s('perspectiva', 'noun', {
      definition: 'manera de mostrar la distancia en un dibujo; también, punto de vista',
      definitionPt: 'maneira de mostrar a distância num desenho; também, ponto de vista',
      translationPt: 'perspectiva', english: 'perspective', gender: 'f', topics: ['hobbies', 'communication'],
      examples: [
        x('La ____ hace que el pasillo parezca largo.', 'perspectiva', 'A perspectiva faz o corredor parecer comprido.'),
        x('Desde mi ____, es un error.', 'perspectiva', 'Da minha perspectiva, é um erro.'),
        x('Las ____ de trabajo son buenas.', 'perspectivas', 'As perspectivas de trabalho são boas.'),
      ],
    }),
    s('contraste', 'noun', {
      definition: 'diferencia muy clara entre dos cosas',
      definitionPt: 'diferença muito clara entre duas coisas',
      translationPt: 'contraste', english: 'contrast', gender: 'm', topics: ['descriptions'],
      examples: [
        x('El ____ entre luz y sombra impresiona.', 'contraste', 'O contraste entre luz e sombra impressiona.'),
        x('Es una ciudad de ____.', 'contrastes', 'É uma cidade de contrastes.'),
        x('Sube el ____ de la foto.', 'contraste', 'Aumente o contraste da foto.', 'i'),
      ],
    }),
    s('matiz', 'noun', {
      definition: 'diferencia pequeña de color o de significado',
      definitionPt: 'diferença pequena de cor ou de significado',
      translationPt: 'matiz, nuance', english: 'nuance, shade', gender: 'm', topics: ['descriptions', 'communication'],
      examples: [
        x('Hay un ____ azul en la piel.', 'matiz', 'Há um matiz azul na pele.'),
        x('Entre las dos palabras hay un ____.', 'matiz', 'Entre as duas palavras há uma nuance.'),
        x('El cielo tenía mil ____ de rojo.', 'matices', 'O céu tinha mil matizes de vermelho.', 'im'),
      ],
    }),
    s('intensidad', 'noun', {
      definition: 'fuerza con que se siente o pasa algo',
      definitionPt: 'força com que se sente ou acontece algo',
      translationPt: 'intensidade', english: 'intensity', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Vivió con ____ y murió joven.', 'intensidad', 'Viveu com intensidade e morreu jovem.', 'pp'),
        x('Baja la ____ de la luz.', 'intensidad', 'Diminua a intensidade da luz.', 'i'),
        x('La ____ del rojo cansa la vista.', 'intensidad', 'A intensidade do vermelho cansa a vista.'),
      ],
    }),
    s('falsificación', 'noun', {
      definition: 'copia que se hace pasar por la verdadera',
      definitionPt: 'cópia que se faz passar pela verdadeira',
      translationPt: 'falsificação', english: 'forgery, fake', gender: 'f', topics: ['actions'],
      synonyms: { copia: 'cópia' },
      examples: [
        x('El experto descubrió la ____.', 'falsificación', 'O especialista descobriu a falsificação.', 'pp'),
        x('Es una ____ casi perfecta.', 'falsificación', 'É uma falsificação quase perfeita.'),
        x('El museo tenía tres ____.', 'falsificaciones', 'O museu tinha três falsificações.', 'im'),
      ],
    }),
    s('falsificar', 'verb', {
      definition: 'hacer una copia para engañar',
      definitionPt: 'fazer uma cópia para enganar',
      translationPt: 'falsificar', english: 'to forge', topics: ['actions'],
      examples: [
        x('____ la firma de su padre.', 'Falsificó', 'Falsificou a assinatura do pai.', 'pp'),
        x('Es difícil ____ estos billetes.', 'falsificar', 'É difícil falsificar estas notas.', 'inf'),
        x('____ cuadros en un garaje.', 'Falsificaban', 'Falsificavam quadros numa garagem.', 'im'),
      ],
    }),
    s('valorar', 'verb', {
      definition: 'calcular el precio de algo o reconocer su importancia',
      definitionPt: 'calcular o preço de algo ou reconhecer a sua importância',
      translationPt: 'avaliar, valorizar', english: 'to appraise, to value', topics: ['money', 'feelings'],
      synonyms: { apreciar: 'apreciar' },
      examples: [
        x('____ el cuadro en dos millones.', 'Valoraron', 'Avaliaram o quadro em dois milhões.', 'pp'),
        x('____ mucho tu sinceridad.', 'Valoro', 'Valorizo muito a sua sinceridade.'),
        x('Nadie lo ____ mientras vivía.', 'valoró', 'Ninguém o valorizou enquanto vivia.', 'pp'),
      ],
    }),
    s('apreciar', 'verb', {
      definition: 'sentir cariño por alguien; también, notar los detalles',
      definitionPt: 'sentir carinho por alguém; também, notar os detalhes',
      translationPt: 'apreciar, estimar', english: 'to appreciate', topics: ['feelings'],
      synonyms: { estimar: 'estimar' }, antonym: ['despreciar', 'desprezar'],
      examples: [
        x('Desde aquí se ____ mejor el color.', 'aprecia', 'Daqui se aprecia melhor a cor.'),
        x('Te ____, pero no me gusta tu cuadro.', 'aprecio', 'Gosto de você, mas não gosto do seu quadro.'),
        x('Aprendí a ____ el silencio.', 'apreciar', 'Aprendi a apreciar o silêncio.', 'inf'),
      ],
    }),
    s('influencia', 'noun', {
      definition: 'poder de cambiar a alguien o algo',
      definitionPt: 'poder de mudar alguém ou algo',
      translationPt: 'influência', english: 'influence', gender: 'f', topics: ['people'],
      examples: [
        x('Se nota la ____ africana.', 'influencia', 'Nota-se a influência africana.'),
        x('Su madre fue su mayor ____.', 'influencia', 'A mãe foi a sua maior influência.', 'pp'),
        x('Usó sus ____ para entrar gratis.', 'influencias', 'Usou os seus contatos para entrar de graça.', 'pp'),
      ],
    }),
    s('creador', 'noun', {
      definition: 'persona que hace algo que no existía',
      definitionPt: 'pessoa que faz algo que não existia',
      translationPt: 'criador', english: 'creator', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ del personaje vive en Málaga.', 'creador', 'O criador do personagem mora em Málaga.'),
        x('Es ____ de contenido.', 'creadora', 'É criadora de conteúdo.', 'p', { wrong: ['periodista', 'dentista', 'cocinera'] }),
        x('Reunieron a los ____ de la serie.', 'creadores', 'Reuniram os criadores da série.', 'pp'),
      ],
    }),
    s('innovador', 'adjective', {
      definition: 'que trae ideas o métodos nuevos',
      definitionPt: 'que traz ideias ou métodos novos',
      translationPt: 'inovador', english: 'innovative', topics: ['descriptions', 'work'],
      synonyms: { novedoso: 'novo' },
      examples: [
        x('Es un museo pequeño, pero ____.', 'innovador', 'É um museu pequeno, mas inovador.'),
        x('Usó una técnica ____.', 'innovadora', 'Usou uma técnica inovadora.', 'pp'),
        x('Premian los proyectos más ____.', 'innovadores', 'Premiam os projetos mais inovadores.'),
      ],
    }),
    s('contemporáneo', 'adjective', {
      definition: 'de la época actual, o de la misma época que otro',
      definitionPt: 'da época atual, ou da mesma época que outro',
      translationPt: 'contemporâneo', english: 'contemporary', topics: ['time', 'hobbies'],
      synonyms: { actual: 'atual' },
      examples: [
        x('El arte ____ me confunde.', 'contemporáneo', 'A arte contemporânea me confunde.'),
        x('Cervantes y Shakespeare eran ____.', 'contemporáneos', 'Cervantes e Shakespeare eram contemporâneos.', 'im'),
        x('Es una sala de música ____.', 'contemporánea', 'É uma sala de música contemporânea.'),
      ],
    }),
    s('muestra', 'noun', {
      definition: 'parte pequeña que representa el todo; también, señal',
      definitionPt: 'parte pequena que representa o todo; também, sinal',
      translationPt: 'amostra, mostra', english: 'sample, sign', gender: 'f', topics: ['descriptions', 'health'],
      examples: [
        x('Dieron una ____ gratis de crema.', 'muestra', 'Deram uma amostra grátis de creme.', 'pp'),
        x('Es una ____ de cariño.', 'muestra', 'É uma demonstração de carinho.'),
        x('Llevaron las ____ al laboratorio.', 'muestras', 'Levaram as amostras ao laboratório.', 'pp'),
      ],
    }),
    s('elaborado', 'adjective', {
      definition: 'hecho con mucho trabajo y detalle',
      definitionPt: 'feito com muito trabalho e detalhe',
      translationPt: 'elaborado', english: 'elaborate', topics: ['descriptions'],
      antonym: ['sencillo', 'simples'],
      examples: [
        x('Es un marco muy ____.', 'elaborado', 'É uma moldura muito elaborada.'),
        x('Preparó una cena ____.', 'elaborada', 'Preparou um jantar elaborado.', 'pp'),
        x('Prefiero platos menos ____.', 'elaborados', 'Prefiro pratos menos elaborados.'),
      ],
    }),
    s('perfil', 'noun', {
      definition: 'lado de una cara o cosa; también, página personal en una red',
      definitionPt: 'lado de um rosto ou coisa; também, página pessoal numa rede',
      translationPt: 'perfil', english: 'profile', gender: 'm', topics: ['people'],
      examples: [
        x('Este es mi mejor ____.', 'perfil', 'Este é o meu melhor perfil.'),
        x('La pintó de ____, con sombrero.', 'perfil', 'Pintou-a de perfil, de chapéu.', 'pp'),
        x('Su ____ tiene un millón de seguidores.', 'perfil', 'O perfil dele tem um milhão de seguidores.'),
      ],
    }),
    s('fase', 'noun', {
      definition: 'cada una de las partes de un proceso',
      definitionPt: 'cada uma das partes de um processo',
      translationPt: 'fase', english: 'phase, stage', gender: 'f', topics: ['time'],
      synonyms: { etapa: 'etapa' },
      examples: [
        x('Es un cuadro de su ____ azul.', 'fase', 'É um quadro da sua fase azul.'),
        x('La obra está en la última ____.', 'fase', 'A obra está na última fase.'),
        x('La luna tiene cuatro ____.', 'fases', 'A lua tem quatro fases.'),
      ],
    }),
    s('formato', 'noun', {
      definition: 'tamaño y forma de un libro, una foto o un archivo',
      definitionPt: 'tamanho e forma de um livro, uma foto ou um arquivo',
      translationPt: 'formato', english: 'format', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Prefiere el gran ____.', 'formato', 'Prefere o grande formato.'),
        x('El archivo está en otro ____.', 'formato', 'O arquivo está em outro formato.'),
        x('Cambiaron el ____ del programa.', 'formato', 'Mudaram o formato do programa.', 'pp'),
      ],
    }),
    s('posar', 'verb', {
      definition: 'quedarse quieto para que te pinten o te hagan una foto',
      definitionPt: 'ficar parado para que te pintem ou fotografem',
      translationPt: 'posar', english: 'to pose', topics: ['actions', 'hobbies'],
      examples: [
        x('____ desnuda a los sesenta años.', 'Posó', 'Posou nua aos sessenta anos.', 'pp'),
        x('Los turistas ____ con la estatua.', 'posan', 'Os turistas posam com a estátua.'),
        x('No me gusta ____ para fotos.', 'posar', 'Não gosto de posar para fotos.', 'inf'),
      ],
    }),
    s('creación', 'noun', {
      definition: 'acción de hacer algo nuevo, o la obra misma',
      definitionPt: 'ação de fazer algo novo, ou a própria obra',
      translationPt: 'criação', english: 'creation', gender: 'f', topics: ['hobbies', 'actions'],
      antonym: ['destrucción', 'destruição'],
      examples: [
        x('Su última ____ es de chocolate.', 'creación', 'A última criação dele é de chocolate.'),
        x('La ____ del museo costó años.', 'creación', 'A criação do museu custou anos.', 'pp'),
        x('Presentó sus ____ en París.', 'creaciones', 'Apresentou as suas criações em Paris.', 'pp'),
      ],
    }),
    s('escondido', 'adjective', {
      definition: 'que está donde nadie lo ve',
      definitionPt: 'que está onde ninguém vê',
      translationPt: 'escondido', english: 'hidden', topics: ['descriptions'],
      synonyms: { oculto: 'oculto' }, antonym: ['visible', 'visível'],
      examples: [
        x('Hay un gato ____ en el cuadro.', 'escondido', 'Há um gato escondido no quadro.'),
        x('Encontraron una firma ____.', 'escondida', 'Encontraram uma assinatura escondida.', 'pp'),
        x('Conozco los rincones más ____.', 'escondidos', 'Conheço os cantos mais escondidos.'),
      ],
    }),
    s('marrón', 'adjective', {
      definition: 'del color de la tierra o el chocolate',
      definitionPt: 'da cor da terra ou do chocolate',
      translationPt: 'marrom', english: 'brown', topics: ['descriptions'],
      synonyms: { café: 'marrom' },
      examples: [
        x('Usa mucho el color ____.', 'marrón', 'Usa muito a cor marrom.'),
        x('Lleva zapatos ____.', 'marrones', 'Usa sapatos marrons.'),
        x('Tiene un perro ____ y blanco.', 'marrón', 'Tem um cachorro marrom e branco.'),
      ],
    }),
    s('tablero', 'noun', {
      definition: 'superficie plana de madera para jugar, dibujar o trabajar',
      definitionPt: 'superfície plana de madeira para jogar, desenhar ou trabalhar',
      translationPt: 'tabuleiro, painel', english: 'board', gender: 'm', topics: ['descriptions', 'hobbies'],
      examples: [
        x('Falta una pieza en el ____ de ajedrez.', 'tablero', 'Falta uma peça no tabuleiro de xadrez.'),
        x('Pintaba sobre ____ de madera.', 'tableros', 'Pintava sobre painéis de madeira.', 'im'),
        x('El ____ del coche está lleno de luces.', 'tablero', 'O painel do carro está cheio de luzes.'),
      ],
    }),
    s('concebir', 'verb', {
      definition: 'formar una idea en la mente; también, quedar embarazada',
      definitionPt: 'formar uma ideia na mente; também, engravidar',
      translationPt: 'conceber', english: 'to conceive', topics: ['communication', 'hobbies'],
      synonyms: { imaginar: 'imaginar' },
      examples: [
        x('____ la obra en la cárcel.', 'Concibió', 'Concebeu a obra na prisão.', 'pp'),
        x('No ____ la vida sin música.', 'concibo', 'Não concebo a vida sem música.'),
        x('Les costó ____ un hijo.', 'concebir', 'Foi difícil para eles conceber um filho.', 'inf'),
      ],
    }),
    s('metálico', 'adjective', {
      definition: 'de metal o que se parece al metal',
      definitionPt: 'de metal ou que parece metal',
      translationPt: 'metálico', english: 'metallic', topics: ['descriptions'],
      examples: [
        x('Se oyó un ruido ____.', 'metálico', 'Ouviu-se um barulho metálico.', 'pp'),
        x('La escultura es ____ y gira con el viento.', 'metálica', 'A escultura é metálica e gira com o vento.'),
        x('Usa colores ____.', 'metálicos', 'Usa cores metálicas.'),
      ],
      note: 'Na Espanha, pagar en metálico é pagar em dinheiro vivo.',
    }),
    s('prestado', 'adjective', {
      definition: 'que alguien deja usar y hay que devolver',
      definitionPt: 'que alguém deixa usar e é preciso devolver',
      translationPt: 'emprestado', english: 'borrowed', topics: ['descriptions'],
      examples: [
        x('Este traje es ____.', 'prestado', 'Este terno é emprestado.'),
        x('Pidió ____ una bicicleta.', 'prestada', 'Pediu uma bicicleta emprestada.', 'pp'),
        x('Los cuadros ____ vuelven en junio.', 'prestados', 'Os quadros emprestados voltam em junho.'),
      ],
    }),
    s('retratar', 'verb', {
      definition: 'pintar o describir a una persona',
      definitionPt: 'pintar ou descrever uma pessoa',
      translationPt: 'retratar', english: 'to portray', topics: ['actions', 'hobbies'],
      examples: [
        x('____ a los pobres con respeto.', 'Retrató', 'Retratou os pobres com respeito.', 'pp'),
        x('La novela ____ la vida del puerto.', 'retrata', 'O romance retrata a vida do porto.'),
        x('Le pagaban por ____ a los reyes.', 'retratar', 'Pagavam-lhe para retratar os reis.', 'inf'),
      ],
    }),
    s('paleta', 'noun', {
      definition: 'tabla donde el artista mezcla los colores',
      definitionPt: 'tábua onde o artista mistura as cores',
      translationPt: 'paleta', english: 'palette', gender: 'f', topics: ['hobbies', 'descriptions'],
      examples: [
        x('Su ____ es de tonos cálidos.', 'paleta', 'A paleta dele é de tons quentes.'),
        x('Limpia la ____ antes de irte.', 'paleta', 'Limpe a paleta antes de ir embora.', 'i'),
        x('Mezcla los azules en la ____.', 'paleta', 'Mistura os azuis na paleta.'),
      ],
      note: 'No México, la paleta é o picolé.',
    }),
    s('plasmar', 'verb', {
      definition: 'expresar una idea en una obra',
      definitionPt: 'expressar uma ideia numa obra',
      translationPt: 'plasmar, expressar', english: 'to capture, to express', topics: ['hobbies', 'communication'],
      examples: [
        x('____ el dolor de la guerra.', 'Plasmó', 'Expressou a dor da guerra.', 'pp'),
        x('Intento ____ la luz del sur.', 'plasmar', 'Tento captar a luz do sul.', 'inf'),
        x('Sus canciones ____ su infancia.', 'plasman', 'As canções dele expressam a sua infância.'),
      ],
    }),
    s('trazo', 'noun', {
      definition: 'línea dibujada con lápiz o pintura',
      definitionPt: 'linha desenhada com lápis ou tinta',
      translationPt: 'traço', english: 'stroke, line', gender: 'm', topics: ['hobbies'],
      synonyms: { línea: 'linha' },
      examples: [
        x('Dibujó el toro con un solo ____.', 'trazo', 'Desenhou o touro com um só traço.', 'pp'),
        x('Los ____ son rápidos y seguros.', 'trazos', 'Os traços são rápidos e seguros.'),
        x('Reconozco su ____ en cualquier parte.', 'trazo', 'Reconheço o traço dela em qualquer lugar.'),
      ],
    }),
    s('pincel', 'noun', {
      definition: 'instrumento con pelos para pintar',
      definitionPt: 'instrumento com pelos para pintar',
      translationPt: 'pincel', english: 'paintbrush', gender: 'm', topics: ['hobbies', 'descriptions'],
      examples: [
        x('Moja el ____ en agua.', 'pincel', 'Molhe o pincel na água.', 'i'),
        x('Usa ____ de pelo de caballo.', 'pinceles', 'Usa pincéis de pelo de cavalo.'),
        x('Dejó el ____ y miró por la ventana.', 'pincel', 'Largou o pincel e olhou pela janela.', 'pp'),
      ],
    }),
    s('polémico', 'adjective', {
      definition: 'que provoca discusiones',
      definitionPt: 'que provoca discussões',
      translationPt: 'polêmico', english: 'controversial', topics: ['communication'],
      examples: [
        x('Fue una exposición ____.', 'polémica', 'Foi uma exposição polêmica.', 'pp'),
        x('Su libro más ____ se vende bien.', 'polémico', 'O livro mais polêmico dele vende bem.'),
        x('Le gustan los temas ____.', 'polémicos', 'Gosta de temas polêmicos.'),
      ],
    }),
  ],
  ...malagaTalk,
}
