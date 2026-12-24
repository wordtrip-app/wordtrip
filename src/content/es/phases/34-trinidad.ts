import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { trinidadTalk } from '../phrases/b1-trinidad.ts'

// City 34: Trinidad. Cobbled streets and old houses: furniture, tools, repairs and neighbors.

const s = spanishSense('B1')

export const phase34: Phase = {
  id: 'es:b1:10',
  number: 34,
  cefr: 'B1',
  city: 'Trinidad',
  region: 'Cuba',
  arrival: 'As pedras da rua sacodem o motorhome até soltar um parafuso. Em Trinidad ninguém joga nada fora: conserta-se a geladeira, o carro de 1950 e o ventilador da avó. Aqui você aprende a falar de casa, móveis e reparos.',
  senses: [
    s('ladrillo', 'noun', {
      definition: 'bloque de barro para hacer paredes',
      definitionPt: 'bloco de barro para fazer paredes',
      translationPt: 'tijolo', english: 'brick', gender: 'm', topics: ['home'],
      examples: [
        x('La pared es de ____.', 'ladrillo', 'A parede é de tijolo.'),
        x('Cargamos los ____ entre todos.', 'ladrillos', 'Carregamos os tijolos entre todos.'),
        x('Falta un ____ en el horno.', 'ladrillo', 'Falta um tijolo no forno.'),
      ],
    }),
    s('escalera', 'noun', {
      definition: 'serie de escalones para subir y bajar',
      definitionPt: 'série de degraus para subir e descer',
      translationPt: 'escada', english: 'stairs, ladder', gender: 'f', topics: ['home'],
      examples: [
        x('Sube la ____ despacio.', 'escalera', 'Suba a escada devagar.', 'i'),
        x('La ____ tiene veinte escalones.', 'escalera', 'A escada tem vinte degraus.'),
        x('Las ____ me cansan.', 'escaleras', 'As escadas me cansam.'),
      ],
    }),
    s('pasillo', 'noun', {
      definition: 'espacio largo y estrecho entre las habitaciones',
      definitionPt: 'espaço comprido e estreito entre os quartos',
      translationPt: 'corredor', english: 'hallway, aisle', gender: 'm', topics: ['home'],
      examples: [
        x('El baño está al final del ____.', 'pasillo', 'O banheiro fica no fim do corredor.'),
        x('Quiero un asiento de ____.', 'pasillo', 'Quero um assento no corredor.'),
        x('Los ____ están pintados de verde.', 'pasillos', 'Os corredores estão pintados de verde.'),
      ],
    }),
    s('sótano', 'noun', {
      definition: 'piso que está bajo la tierra',
      definitionPt: 'andar que fica embaixo da terra',
      translationPt: 'porão, subsolo', english: 'basement', gender: 'm', topics: ['home'],
      examples: [
        x('Guardan el vino en el ____.', 'sótano', 'Guardam o vinho no porão.'),
        x('El ____ se llenó de agua.', 'sótano', 'O porão se encheu de água.', 'pp'),
        x('Los ____ me dan miedo.', 'sótanos', 'Os porões me dão medo.'),
      ],
    }),
    s('dormitorio', 'noun', {
      definition: 'habitación para dormir',
      definitionPt: 'cômodo para dormir',
      translationPt: 'quarto', english: 'bedroom', gender: 'm', topics: ['home'],
      examples: [
        x('La casa tiene dos ____.', 'dormitorios', 'A casa tem dois quartos.'),
        x('Pinté el ____ de blanco.', 'dormitorio', 'Pintei o quarto de branco.', 'pp'),
        x('Hay un gato en mi ____.', 'dormitorio', 'Tem um gato no meu quarto.'),
      ],
    }),
    s('sala', 'noun', {
      definition: 'habitación principal de la casa, para las visitas',
      definitionPt: 'cômodo principal da casa, para as visitas',
      translationPt: 'sala', english: 'living room', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ tiene muebles de 1900.', 'sala', 'A sala tem móveis de 1900.'),
        x('Vemos la tele en la ____.', 'sala', 'Vemos tevê na sala.'),
        x('El museo tiene doce ____.', 'salas', 'O museu tem doze salas.'),
      ],
      note: 'Sala de aula é aula ou salón de clase.',
    }),
    s('armario', 'noun', {
      definition: 'mueble grande para guardar la ropa',
      definitionPt: 'móvel grande para guardar a roupa',
      translationPt: 'guarda-roupa, armário', english: 'closet, wardrobe', gender: 'm', topics: ['home'],
      examples: [
        x('El ____ no cierra bien.', 'armario', 'O guarda-roupa não fecha direito.'),
        x('Encontré cartas viejas en el ____.', 'armario', 'Encontrei cartas velhas no armário.', 'pp'),
        x('Los ____ son de madera.', 'armarios', 'Os armários são de madeira.'),
      ],
    }),
    s('cajón', 'noun', {
      definition: 'parte de un mueble que se abre tirando',
      definitionPt: 'parte de um móvel que se abre puxando',
      translationPt: 'gaveta', english: 'drawer', gender: 'm', topics: ['home'],
      examples: [
        x('Los cubiertos están en el primer ____.', 'cajón', 'Os talheres estão na primeira gaveta.'),
        x('El ____ está lleno de cables.', 'cajón', 'A gaveta está cheia de cabos.'),
        x('Busca en los ____ de abajo.', 'cajones', 'Procure nas gavetas de baixo.', 'i'),
      ],
      note: 'Falso amigo: cajón é "gaveta"; caixão de defunto é ataúd.',
    }),
    s('cortina', 'noun', {
      definition: 'tela que cubre la ventana',
      definitionPt: 'tecido que cobre a janela',
      translationPt: 'cortina', english: 'curtain', gender: 'f', topics: ['home'],
      examples: [
        x('Cierra la ____, hay mucho sol.', 'cortina', 'Feche a cortina, tem muito sol.', 'i'),
        x('Las ____ bailan con el viento.', 'cortinas', 'As cortinas dançam com o vento.'),
        x('La ____ del baño está rota.', 'cortina', 'A cortina do banheiro está rasgada.'),
      ],
    }),
    s('alfombra', 'noun', {
      definition: 'tela gruesa que cubre el suelo',
      definitionPt: 'tecido grosso que cobre o chão',
      translationPt: 'tapete', english: 'rug, carpet', gender: 'f', topics: ['home'],
      examples: [
        x('El perro duerme en la ____.', 'alfombra', 'O cachorro dorme no tapete.'),
        x('Sacudo las ____ en el patio.', 'alfombras', 'Sacudo os tapetes no quintal.'),
        x('La ____ esconde un agujero.', 'alfombra', 'O tapete esconde um buraco.'),
      ],
    }),
    s('sofá', 'noun', {
      definition: 'asiento grande y cómodo para varias personas',
      definitionPt: 'assento grande e confortável para várias pessoas',
      translationPt: 'sofá', english: 'sofa', gender: 'm', topics: ['home'],
      examples: [
        x('Me dormí en el ____.', 'sofá', 'Dormi no sofá.', 'pp'),
        x('Los ____ están cubiertos de plástico.', 'sofás', 'Os sofás estão cobertos de plástico.'),
        x('En este ____ caben cinco.', 'sofá', 'Neste sofá cabem cinco.'),
      ],
    }),
    s('lámpara', 'noun', {
      definition: 'aparato que da luz',
      definitionPt: 'aparelho que dá luz',
      translationPt: 'luminária, abajur', english: 'lamp', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ de la abuela aún funciona.', 'lámpara', 'O abajur da vovó ainda funciona.'),
        x('Leo con una ____ pequeña.', 'lámpara', 'Leio com uma luminária pequena.'),
        x('Las ____ son de cristal.', 'lámparas', 'Os lustres são de cristal.'),
      ],
      note: 'A lâmpada em si é bombilla (Espanha), bombillo (Cuba, Colômbia), foco (México).',
    }),
    s('vidrio', 'noun', {
      definition: 'material transparente de las ventanas',
      definitionPt: 'material transparente das janelas',
      translationPt: 'vidro', english: 'glass', gender: 'm', topics: ['home'],
      synonyms: { cristal: 'vidro' },
      examples: [
        x('Cuidado, hay ____ en el suelo.', 'vidrios', 'Cuidado, tem cacos de vidro no chão.'),
        x('El ____ de la puerta es azul.', 'vidrio', 'O vidro da porta é azul.'),
        x('Separan el ____ del plástico.', 'vidrio', 'Separam o vidro do plástico.'),
      ],
    }),
    s('clavo', 'noun', {
      definition: 'pieza fina de metal que entra con golpes en la madera',
      definitionPt: 'peça fina de metal que entra com pancadas na madeira',
      translationPt: 'prego', english: 'nail', gender: 'm', topics: ['home'],
      examples: [
        x('Necesito un ____ para el cuadro.', 'clavo', 'Preciso de um prego para o quadro.'),
        x('Se sentó sobre un ____.', 'clavo', 'Sentou-se em cima de um prego.', 'pp'),
        x('Guarda los ____ en una lata.', 'clavos', 'Guarda os pregos em uma lata.'),
      ],
      note: 'O cravo da cozinha também é clavo (de olor).',
    }),
    s('martillo', 'noun', {
      definition: 'instrumento para golpear',
      definitionPt: 'instrumento para bater',
      translationPt: 'martelo', english: 'hammer', gender: 'm', topics: ['home'],
      examples: [
        x('Se dio en el dedo con el ____.', 'martillo', 'Acertou o dedo com o martelo.', 'pp'),
        x('¿Me prestas el ____?', 'martillo', 'Você me empresta o martelo?'),
        x('Se oyen ____ toda la mañana.', 'martillos', 'Ouvem-se martelos a manhã toda.'),
      ],
    }),
    s('herramienta', 'noun', {
      definition: 'objeto que sirve para trabajar o arreglar algo',
      definitionPt: 'objeto que serve para trabalhar ou consertar algo',
      translationPt: 'ferramenta', english: 'tool', gender: 'f', topics: ['home', 'work'],
      examples: [
        x('Con esa ____ es más fácil.', 'herramienta', 'Com essa ferramenta é mais fácil.'),
        x('Mi tío lleva sus ____ a todas partes.', 'herramientas', 'Meu tio leva as ferramentas dele para todo lado.'),
        x('El idioma es una ____.', 'herramienta', 'O idioma é uma ferramenta.'),
      ],
    }),
    s('mueble', 'noun', {
      definition: 'mesa, silla o cama, por ejemplo',
      definitionPt: 'mesa, cadeira ou cama, por exemplo',
      translationPt: 'móvel', english: 'piece of furniture', gender: 'm', topics: ['home'],
      examples: [
        x('Este ____ era de mi bisabuela.', 'mueble', 'Este móvel era da minha bisavó.', 'im'),
        x('Los ____ están cubiertos de polvo.', 'muebles', 'Os móveis estão cobertos de pó.'),
        x('Compramos ____ usados.', 'muebles', 'Compramos móveis usados.'),
      ],
    }),
    s('basura', 'noun', {
      definition: 'lo que tiramos porque ya no sirve',
      definitionPt: 'o que jogamos fora porque não serve mais',
      translationPt: 'lixo', english: 'garbage', gender: 'f', topics: ['home'],
      examples: [
        x('Saca la ____, por favor.', 'basura', 'Leve o lixo para fora, por favor.', 'i'),
        x('Hay ____ en la calle.', 'basura', 'Tem lixo na rua.'),
        x('Tiré la carta a la ____.', 'basura', 'Joguei a carta no lixo.', 'pp'),
      ],
    }),
    s('unidad', 'noun', {
      definition: 'una sola cosa de un grupo; también, hecho de estar juntos',
      definitionPt: 'uma só coisa de um grupo; também, fato de estar juntos',
      translationPt: 'unidade', english: 'unit; unity', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Los clavos se venden por ____.', 'unidad', 'Os pregos são vendidos por unidade.'),
        x('Quedan diez ____.', 'unidades', 'Restam dez unidades.'),
        x('La ____ de la familia es importante.', 'unidad', 'A união da família é importante.'),
      ],
    }),
    s('tubo', 'noun', {
      definition: 'objeto largo y vacío por donde pasa el agua',
      definitionPt: 'objeto comprido e oco por onde passa a água',
      translationPt: 'cano, tubo', english: 'pipe, tube', gender: 'm', topics: ['home'],
      examples: [
        x('El ____ de la cocina pierde agua.', 'tubo', 'O cano da cozinha está vazando.'),
        x('Cambiaron todos los ____.', 'tubos', 'Trocaram todos os canos.', 'pp'),
        x('Compra un ____ de pasta de dientes.', 'tubo', 'Compre um tubo de pasta de dente.', 'i'),
      ],
    }),
    s('timbre', 'noun', {
      definition: 'aparato que suena en la puerta',
      definitionPt: 'aparelho que toca na porta',
      translationPt: 'campainha', english: 'doorbell', gender: 'm', topics: ['home'],
      examples: [
        x('Suena el ____, ¿quién será?', 'timbre', 'A campainha está tocando, quem será?'),
        x('El ____ no funciona, grita.', 'timbre', 'A campainha não funciona, grite.'),
        x('Tocan los ____ y salen corriendo.', 'timbres', 'Tocam as campainhas e saem correndo.'),
      ],
      note: 'O timbre da voz também é timbre. Em alguns países, é ainda o selo de correio.',
    }),
    s('vecindario', 'noun', {
      definition: 'barrio y la gente que vive cerca',
      definitionPt: 'bairro e as pessoas que moram perto',
      translationPt: 'vizinhança', english: 'neighborhood', gender: 'm', topics: ['places', 'people'],
      examples: [
        x('Todo el ____ ayuda.', 'vecindario', 'A vizinhança toda ajuda.'),
        x('Es un ____ ruidoso y alegre.', 'vecindario', 'É uma vizinhança barulhenta e alegre.'),
        x('Los ____ viejos tienen más vida.', 'vecindarios', 'As vizinhanças antigas têm mais vida.'),
      ],
    }),
    s('alquiler', 'noun', {
      definition: 'dinero que se paga cada mes por usar una casa',
      definitionPt: 'dinheiro que se paga todo mês para usar uma casa',
      translationPt: 'aluguel', english: 'rent', gender: 'm', topics: ['money', 'home'],
      examples: [
        x('El ____ sube cada año.', 'alquiler', 'O aluguel sobe todo ano.'),
        x('Pago el ____ el día cinco.', 'alquiler', 'Pago o aluguel no dia cinco.'),
        x('Los ____ están por las nubes.', 'alquileres', 'Os aluguéis estão nas alturas.'),
      ],
    }),
    s('vivienda', 'noun', {
      definition: 'casa o piso donde vive la gente',
      definitionPt: 'casa ou apartamento onde as pessoas moram',
      translationPt: 'moradia', english: 'housing, dwelling', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ es muy cara aquí.', 'vivienda', 'A moradia é muito cara aqui.'),
        x('Construyen ____ para jóvenes.', 'viviendas', 'Constroem moradias para jovens.'),
        x('Es una ____ de dos pisos.', 'vivienda', 'É uma moradia de dois andares.'),
      ],
    }),
    s('propietario', 'noun', {
      definition: 'persona a la que pertenece una casa o negocio',
      definitionPt: 'pessoa a quem pertence uma casa ou negócio',
      translationPt: 'proprietário', english: 'owner', gender: 'm', topics: ['people', 'home'],
      synonyms: { dueño: 'dono' },
      examples: [
        x('El ____ vive en La Habana.', 'propietario', 'O proprietário mora em Havana.'),
        x('Los ____ no quieren vender.', 'propietarios', 'Os proprietários não querem vender.'),
        x('Somos ____ desde ayer.', 'propietarios', 'Somos proprietários desde ontem.'),
      ],
    }),
    s('dueño', 'noun', {
      definition: 'persona que tiene algo suyo',
      definitionPt: 'pessoa que tem algo que é seu',
      translationPt: 'dono', english: 'owner', gender: 'm', topics: ['people'],
      synonyms: { propietario: 'proprietário' },
      examples: [
        x('¿Quién es el ____ de este perro?', 'dueño', 'Quem é o dono deste cachorro?'),
        x('El ____ arregló la puerta.', 'dueño', 'O dono consertou a porta.', 'pp'),
        x('Los ____ viven arriba.', 'dueños', 'Os donos moram em cima.'),
      ],
    }),
    s('apartamento', 'noun', {
      definition: 'casa dentro de un edificio',
      definitionPt: 'casa dentro de um prédio',
      translationPt: 'apartamento', english: 'apartment', gender: 'm', topics: ['home'],
      synonyms: { piso: 'apartamento' },
      examples: [
        x('Mi ____ no tiene ascensor.', 'apartamento', 'Meu apartamento não tem elevador.'),
        x('Alquilan ____ a turistas.', 'apartamentos', 'Alugam apartamentos a turistas.'),
        x('Se oye todo en este ____.', 'apartamento', 'Ouve-se tudo neste apartamento.'),
      ],
      note: 'Departamento no México, na Argentina e no Peru; piso na Espanha.',
    }),
    s('residencia', 'noun', {
      definition: 'lugar donde alguien vive; también, casa para estudiantes o ancianos',
      definitionPt: 'lugar onde alguém mora; também, casa para estudantes ou idosos',
      translationPt: 'residência; casa de repouso', english: 'residence; nursing home', gender: 'f', topics: ['home', 'places'],
      examples: [
        x('La ____ tiene un jardín enorme.', 'residencia', 'A residência tem um jardim enorme.'),
        x('Vive en una ____ de estudiantes.', 'residencia', 'Mora em uma residência estudantil.'),
        x('Las ____ del barrio son antiguas.', 'residencias', 'As residências do bairro são antigas.'),
      ],
    }),
    s('arreglo', 'noun', {
      definition: 'acción de reparar; también, acuerdo',
      definitionPt: 'ação de reparar; também, acordo',
      translationPt: 'conserto; acordo', english: 'repair; arrangement', gender: 'm', topics: ['home'],
      examples: [
        x('El ____ costó poco.', 'arreglo', 'O conserto custou pouco.', 'pp'),
        x('Llegamos a un ____ con el vecino.', 'arreglo', 'Chegamos a um acordo com o vizinho.', 'pp'),
        x('La casa necesita varios ____.', 'arreglos', 'A casa precisa de vários consertos.'),
      ],
      note: 'Falso amigo: concierto é show de música, não conserto.',
    }),
    s('rincón', 'noun', {
      definition: 'parte de la habitación donde se juntan dos paredes; también, lugar apartado',
      definitionPt: 'parte do cômodo onde duas paredes se juntam; também, lugar afastado',
      translationPt: 'canto', english: 'corner', gender: 'm', topics: ['home'],
      examples: [
        x('La silla está en el ____.', 'rincón', 'A cadeira está no canto.'),
        x('Conozco cada ____ del pueblo.', 'rincón', 'Conheço cada canto da cidade.'),
        x('El gato busca los ____ frescos.', 'rincones', 'O gato procura os cantos frescos.'),
      ],
      note: 'Canto, em espanhol, é o de cantar. A esquina da rua é esquina.',
    }),
    s('cable', 'noun', {
      definition: 'hilo de metal por donde pasa la electricidad',
      definitionPt: 'fio de metal por onde passa a eletricidade',
      translationPt: 'fio, cabo', english: 'cable, wire', gender: 'm', topics: ['home'],
      examples: [
        x('Este ____ está muy caliente.', 'cable', 'Este fio está muito quente.'),
        x('Hay ____ por toda la casa.', 'cables', 'Tem fios pela casa toda.'),
        x('Olvidé el ____ del celular.', 'cable', 'Esqueci o cabo do celular.', 'pp'),
      ],
    }),
    s('mancha', 'noun', {
      definition: 'marca de algo sucio',
      definitionPt: 'marca de algo sujo',
      translationPt: 'mancha', english: 'stain', gender: 'f', topics: ['home'],
      examples: [
        x('Tienes una ____ en la camisa.', 'mancha', 'Você está com uma mancha na camisa.'),
        x('La ____ de café no sale.', 'mancha', 'A mancha de café não sai.'),
        x('Las ____ del techo son de humedad.', 'manchas', 'As manchas do teto são de umidade.'),
      ],
    }),
    s('costo', 'noun', {
      definition: 'dinero que hay que pagar por algo',
      definitionPt: 'dinheiro que é preciso pagar por algo',
      translationPt: 'custo', english: 'cost', gender: 'm', topics: ['money'],
      synonyms: { precio: 'preço' },
      examples: [
        x('El ____ de la obra es alto.', 'costo', 'O custo da obra é alto.'),
        x('Bajaron los ____ a la mitad.', 'costos', 'Baixaram os custos pela metade.', 'pp'),
        x('La visita no tiene ____.', 'costo', 'A visita não tem custo.'),
      ],
      note: 'Na Espanha se diz coste.',
    }),
    s('trozo', 'noun', {
      definition: 'parte de algo que se cortó o rompió',
      definitionPt: 'parte de algo que se cortou ou quebrou',
      translationPt: 'pedaço', english: 'piece', gender: 'm', topics: ['descriptions'],
      synonyms: { pedazo: 'pedaço' },
      examples: [
        x('Dame un ____ de pan.', 'trozo', 'Me dê um pedaço de pão.', 'i'),
        x('Pegó los ____ del plato.', 'trozos', 'Colou os pedaços do prato.', 'pp'),
        x('Arregló la mesa con un ____ de madera.', 'trozo', 'Consertou a mesa com um pedaço de madeira.', 'pp'),
      ],
    }),
    s('esconder', 'verb', {
      definition: 'poner algo donde nadie lo ve',
      definitionPt: 'pôr algo onde ninguém vê',
      translationPt: 'esconder', english: 'to hide', topics: ['actions'],
      synonyms: { ocultar: 'ocultar' }, antonym: ['mostrar', 'mostrar'],
      examples: [
        x('Mi abuelo ____ dulces en el armario.', 'esconde', 'Meu avô esconde doces no armário.'),
        x('____ el dinero en la pared.', 'Escondieron', 'Esconderam o dinheiro na parede.', 'pp'),
        x('¿Qué ____ en la mano?', 'escondes', 'O que você esconde na mão?'),
      ],
    }),
    s('instalar', 'verb', {
      definition: 'poner un aparato listo para usarse',
      definitionPt: 'colocar um aparelho pronto para uso',
      translationPt: 'instalar', english: 'to install', topics: ['home', 'work'],
      examples: [
        x('Mañana ____ el aire.', 'instalan', 'Amanhã instalam o ar.'),
        x('Yo mismo ____ la ducha.', 'instalé', 'Eu mesmo instalei o chuveiro.', 'pp'),
        x('No sé ____ este programa.', 'instalar', 'Não sei instalar este programa.', 'inf'),
      ],
    }),
    s('colocar', 'verb', {
      definition: 'poner algo en su lugar',
      definitionPt: 'pôr algo no seu lugar',
      translationPt: 'colocar', english: 'to place', topics: ['home', 'actions'],
      synonyms: { poner: 'pôr' },
      examples: [
        x('____ la silla junto a la pared.', 'Coloca', 'Coloque a cadeira junto à parede.', 'i'),
        x('Los obreros ____ las piedras una a una.', 'colocan', 'Os operários colocam as pedras uma a uma.'),
        x('____ el cuadro al revés.', 'Colocaron', 'Colocaram o quadro de cabeça para baixo.', 'pp'),
      ],
    }),
    s('clavar', 'verb', {
      definition: 'hacer entrar un hierro en la madera con golpes',
      definitionPt: 'fazer entrar um ferro na madeira com pancadas',
      translationPt: 'pregar, cravar', english: 'to nail, to stick', topics: ['home', 'actions'],
      examples: [
        x('____ la tabla a la pared.', 'Clavé', 'Preguei a tábua na parede.', 'pp'),
        x('El gato me ____ las uñas.', 'clavó', 'O gato cravou as unhas em mim.', 'pp'),
        x('Mi padre ____ mejor que yo.', 'clava', 'Meu pai prega melhor que eu.'),
      ],
    }),
    s('barrer', 'verb', {
      definition: 'limpiar el suelo de polvo',
      definitionPt: 'limpar o pó do chão',
      translationPt: 'varrer', english: 'to sweep', topics: ['home'],
      examples: [
        x('Cada mañana ____ la acera.', 'barre', 'Toda manhã varre a calçada.'),
        x('Ya ____ el patio.', 'barrí', 'Já varri o quintal.', 'pp'),
        x('Los vecinos ____ y cantan.', 'barren', 'Os vizinhos varrem e cantam.'),
      ],
    }),
    s('reparar', 'verb', {
      definition: 'hacer que algo roto funcione otra vez',
      definitionPt: 'fazer algo quebrado funcionar de novo',
      translationPt: 'consertar', english: 'to repair', topics: ['home', 'work'],
      synonyms: { arreglar: 'consertar' },
      examples: [
        x('Aquí ____ autos de 1950.', 'reparan', 'Aqui consertam carros de 1950.'),
        x('Mi vecino ____ la radio.', 'reparó', 'Meu vizinho consertou o rádio.', 'pp'),
        x('¿Se puede ____?', 'reparar', 'Dá para consertar?', 'inf'),
      ],
    }),
    s('ocupar', 'verb', {
      definition: 'llenar un lugar o estar en él',
      definitionPt: 'encher um lugar ou estar nele',
      translationPt: 'ocupar', english: 'to occupy, to take up', topics: ['home', 'places'],
      examples: [
        x('El piano ____ media sala.', 'ocupa', 'O piano ocupa meia sala.'),
        x('Los niños ____ el sofá.', 'ocuparon', 'As crianças ocuparam o sofá.', 'pp'),
        x('¿____ tú esta silla?', 'Ocupas', 'Você está usando esta cadeira?'),
      ],
    }),
    s('tapar', 'verb', {
      definition: 'poner algo encima para cerrar o cubrir',
      definitionPt: 'pôr algo em cima para fechar ou cobrir',
      translationPt: 'tampar, cobrir', english: 'to cover', topics: ['home'],
      synonyms: { cubrir: 'cobrir' },
      examples: [
        x('____ la olla.', 'Tapa', 'Tampe a panela.', 'i'),
        x('El cuadro ____ una mancha.', 'tapa', 'O quadro cobre uma mancha.'),
        x('____ el agujero con papel.', 'Tapamos', 'Tampamos o buraco com papel.'),
      ],
    }),
    s('sacudir', 'verb', {
      definition: 'mover algo con fuerza, por ejemplo para quitarle el polvo',
      definitionPt: 'mexer algo com força, por exemplo para tirar o pó',
      translationPt: 'sacudir', english: 'to shake', topics: ['home'],
      examples: [
        x('____ la alfombra por la ventana.', 'Sacude', 'Sacode o tapete pela janela.'),
        x('Las piedras ____ el motorhome.', 'sacudían', 'As pedras sacudiam o motorhome.', 'im'),
        x('El temblor ____ la casa.', 'sacudió', 'O tremor sacudiu a casa.', 'pp'),
      ],
    }),
    s('estropear', 'verb', {
      definition: 'hacer que algo deje de funcionar o de estar bien',
      definitionPt: 'fazer algo parar de funcionar ou de estar bem',
      translationPt: 'estragar, quebrar', english: 'to break, to spoil', topics: ['home'],
      synonyms: { arruinar: 'arruinar' }, antonym: ['arreglar', 'consertar'],
      examples: [
        x('Se ____ la nevera.', 'estropeó', 'A geladeira quebrou.', 'pp'),
        x('La lluvia ____ los libros.', 'estropea', 'A chuva estraga os livros.'),
        x('No quiero ____ la sorpresa.', 'estropear', 'Não quero estragar a surpresa.', 'inf'),
      ],
    }),
    s('agregar', 'verb', {
      definition: 'poner algo más',
      definitionPt: 'pôr algo mais',
      translationPt: 'acrescentar, adicionar', english: 'to add', topics: ['actions'],
      synonyms: { añadir: 'acrescentar' }, antonym: ['quitar', 'tirar'],
      examples: [
        x('____ un baño a la casa.', 'Agregamos', 'Acrescentamos um banheiro à casa.', 'pp'),
        x('____ un poco de agua al barro.', 'Agrega', 'Acrescente um pouco de água ao barro.', 'i'),
        x('¿Me ____ al grupo?', 'agregas', 'Você me adiciona ao grupo?'),
      ],
    }),
    s('doméstico', 'adjective', {
      definition: 'de la casa',
      definitionPt: 'da casa',
      translationPt: 'doméstico', english: 'domestic', topics: ['home'],
      examples: [
        x('Odio las tareas ____.', 'domésticas', 'Odeio as tarefas domésticas.'),
        x('El gato es un animal ____.', 'doméstico', 'O gato é um animal doméstico.'),
        x('Venden aparatos ____.', 'domésticos', 'Vendem aparelhos domésticos.'),
      ],
    }),
    s('particular', 'adjective', {
      definition: 'de una sola persona; también, especial',
      definitionPt: 'de uma só pessoa; também, especial',
      translationPt: 'particular', english: 'private; particular', topics: ['descriptions'],
      examples: [
        x('Da clases ____ de piano.', 'particulares', 'Dá aulas particulares de piano.'),
        x('Duermo en una casa ____.', 'particular', 'Durmo em uma casa particular.'),
        x('La casa tiene un olor ____.', 'particular', 'A casa tem um cheiro particular.'),
      ],
      note: 'Em Cuba, a casa particular é o quarto alugado na casa de uma família.',
    }),
    s('elevado', 'adjective', {
      definition: 'alto',
      definitionPt: 'alto',
      translationPt: 'elevado, alto', english: 'high, elevated', topics: ['descriptions'],
      synonyms: { alto: 'alto' }, antonym: ['bajo', 'baixo'],
      examples: [
        x('El precio es muy ____.', 'elevado', 'O preço é muito alto.'),
        x('Vive en una calle ____.', 'elevada', 'Mora em uma rua elevada.'),
        x('Los gastos son ____.', 'elevados', 'As despesas são altas.'),
      ],
    }),
    s('usado', 'adjective', {
      definition: 'que ya tuvo otro dueño',
      definitionPt: 'que já teve outro dono',
      translationPt: 'usado', english: 'used, second-hand', topics: ['money', 'descriptions'],
      antonym: ['nuevo', 'novo'],
      examples: [
        x('Compró un auto ____.', 'usado', 'Comprou um carro usado.', 'pp'),
        x('Vende ropa ____.', 'usada', 'Vende roupa usada.'),
        x('Los libros ____ huelen bien.', 'usados', 'Os livros usados cheiram bem.'),
      ],
    }),
    s('enfrente', 'adverb', {
      definition: 'al otro lado, delante de nosotros',
      definitionPt: 'do outro lado, diante de nós',
      translationPt: 'em frente', english: 'opposite, across', topics: ['places'],
      examples: [
        x('La panadería está ____.', 'enfrente', 'A padaria fica em frente.'),
        x('Mis suegros viven ____.', 'enfrente', 'Meus sogros moram em frente.'),
        x('____ hay un taller.', 'Enfrente', 'Em frente tem uma oficina.'),
      ],
    }),
  ],
  ...trinidadTalk,
}
