import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 15: Mendoza. Vineyards at the foot of the Andes: eating out, cooking, tastes and drinks.

const s = spanishSense('A2')

export const phase15: Phase = {
  id: 'es:a2:03',
  number: 15,
  cefr: 'A2',
  city: 'Mendoza',
  region: 'Argentina',
  arrival: 'Parreiras até onde a vista alcança e, no fundo, o Aconcágua coberto de neve. Em Mendoza a viagem passa pela mesa: hoje você aprende a pedir, cozinhar, provar e elogiar.',
  senses: [
    s('cenar', 'verb', {
      definition: 'comer por la noche',
      definitionPt: 'comer à noite',
      translationPt: 'jantar', english: 'to have dinner', topics: ['food'],
      examples: [
        x('En Argentina la gente ____ a las diez.', 'cena', 'Na Argentina as pessoas jantam às dez.'),
        x('Anoche yo ____ solo una ensalada.', 'cené', 'Ontem à noite eu jantei só uma salada.', 'pp'),
        x('¿Vamos a ____ fuera el sábado?', 'cenar', 'Vamos jantar fora no sábado?', 'inf'),
      ],
    }),
    s('cortar', 'verb', {
      definition: 'hacer partes de algo con un cuchillo o tijeras',
      definitionPt: 'fazer partes de algo com uma faca ou tesoura',
      translationPt: 'cortar', english: 'to cut', topics: ['food', 'actions'],
      examples: [
        x('Yo ____ la carne y tú haces la salsa.', 'corto', 'Eu corto a carne e você faz o molho.'),
        x('El peluquero me ____ demasiado el pelo.', 'cortó', 'O cabeleireiro cortou demais o meu cabelo.', 'pp'),
        x('____ el pan en ocho partes.', 'Corta', 'Corte o pão em oito partes.', 'i'),
      ],
      note: 'Corte! no telefone: se cortó (caiu a ligação).',
    }),
    s('cocinar', 'verb', {
      definition: 'preparar la comida con fuego',
      definitionPt: 'preparar a comida com fogo',
      translationPt: 'cozinhar', english: 'to cook', topics: ['food', 'home'],
      examples: [
        x('Mi marido ____ los domingos.', 'cocina', 'Meu marido cozinha aos domingos.'),
        x('De joven yo no ____ nunca.', 'cocinaba', 'Quando jovem eu não cozinhava nunca.', 'im'),
        x('Los chefs ____ con vino tinto.', 'cocinan', 'Os chefs cozinham com vinho tinto.'),
      ],
    }),
    s('añadir', 'verb', {
      definition: 'poner algo más en lo que ya hay',
      definitionPt: 'pôr algo a mais no que já há',
      translationPt: 'acrescentar', english: 'to add', topics: ['food'],
      synonyms: { agregar: 'acrescentar' }, antonym: ['quitar', 'tirar'],
      examples: [
        x('Yo siempre ____ un poco de ajo.', 'añado', 'Eu sempre acrescento um pouco de alho.'),
        x('____ la sal al final.', 'Añade', 'Acrescente o sal no final.', 'i'),
        x('El cocinero ____ pimienta a la sopa.', 'añadió', 'O cozinheiro acrescentou pimenta à sopa.', 'pp'),
      ],
    }),
    s('oler', 'verb', {
      definition: 'notar algo con la nariz; también, soltar un aroma',
      definitionPt: 'notar algo com o nariz; também, soltar um aroma',
      translationPt: 'cheirar', english: 'to smell', topics: ['food'],
      examples: [
        x('¡Qué bien ____ tu cocina!', 'huele', 'Que cheiro bom tem a sua cozinha!'),
        x('Yo ____ el vino antes de beberlo.', 'huelo', 'Eu cheiro o vinho antes de beber.'),
        x('La bodega ____ a madera.', 'olía', 'A adega cheirava a madeira.', 'im'),
      ],
      note: 'Muda para hue-: huelo, hueles, huele; mas olemos. Com a: huele a pan.',
    }),
    s('mezclar', 'verb', {
      definition: 'poner juntas varias cosas diferentes',
      definitionPt: 'pôr juntas várias coisas diferentes',
      translationPt: 'misturar', english: 'to mix', topics: ['food'],
      antonym: ['separar', 'separar'],
      examples: [
        x('Primero yo ____ los huevos con la harina.', 'mezclo', 'Primeiro eu misturo os ovos com a farinha.'),
        x('Los niños ____ todos los colores.', 'mezclan', 'As crianças misturam todas as cores.'),
        x('Nunca debes ____ cerveza y vino.', 'mezclar', 'Você nunca deve misturar cerveja e vinho.', 'inf'),
      ],
    }),
    s('recoger', 'verb', {
      definition: 'tomar cosas de un lugar y juntarlas',
      definitionPt: 'pegar coisas de um lugar e juntá-las',
      translationPt: 'colher; recolher; buscar', english: 'to pick up, to gather', topics: ['food', 'actions'],
      examples: [
        x('En marzo las familias ____ la uva.', 'recogen', 'Em março as famílias colhem a uva.'),
        x('Yo te ____ en el hotel a las seis.', 'recojo', 'Eu te busco no hotel às seis.'),
        x('El camarero ____ los platos.', 'recogió', 'O garçom recolheu os pratos.', 'pp'),
      ],
      note: 'Serve para fruta, para arrumar a mesa e para ir buscar alguém.',
    }),
    s('producir', 'verb', {
      definition: 'hacer algo para vender o usar',
      definitionPt: 'fazer algo para vender ou usar',
      translationPt: 'produzir', english: 'to produce', topics: ['work', 'food'],
      examples: [
        x('Mendoza ____ vinos muy buenos.', 'produce', 'Mendoza produz vinhos muito bons.'),
        x('Las abejas ____ miel.', 'producen', 'As abelhas produzem mel.'),
        x('Aquella familia ____ aceite.', 'producía', 'Aquela família produzia azeite.', 'im'),
      ],
    }),
    s('recomendar', 'verb', {
      definition: 'decir a alguien que algo es bueno para él',
      definitionPt: 'dizer a alguém que algo é bom para ele',
      translationPt: 'recomendar', english: 'to recommend', topics: ['communication', 'food'],
      synonyms: { aconsejar: 'aconselhar' },
      examples: [
        x('¿Qué vino me ____ usted?', 'recomienda', 'Que vinho o senhor me recomenda?'),
        x('Yo te ____ las empanadas de carne.', 'recomiendo', 'Eu te recomendo as empanadas de carne.'),
        x('El médico me ____ comer menos sal.', 'recomendó', 'O médico me recomendou comer menos sal.', 'pp'),
      ],
    }),
    s('encantar', 'verb', {
      definition: 'gustar muchísimo',
      definitionPt: 'agradar muitíssimo',
      translationPt: 'adorar', english: 'to love (something)', topics: ['feelings', 'food'],
      examples: [
        x('Me ____ el olor del pan.', 'encanta', 'Adoro o cheiro do pão.'),
        x('A mis hijas les ____ las uvas.', 'encantan', 'Minhas filhas adoram uvas.'),
        x('Nos ____ la visita a la bodega.', 'encantó', 'Adoramos a visita à adega.', 'pp'),
      ],
      note: 'Funciona como gustar: me encanta el queso, me encantan los quesos. Encantado! = muito prazer!',
    }),
    s('echar', 'verb', {
      definition: 'poner un líquido u otra cosa en un lugar',
      definitionPt: 'pôr um líquido ou outra coisa em um lugar',
      translationPt: 'pôr, despejar; jogar', english: 'to pour, to throw', topics: ['food', 'actions'],
      examples: [
        x('Yo ____ leche en el café.', 'echo', 'Eu ponho leite no café.'),
        x('Mi abuela ____ vino a todas las salsas.', 'echaba', 'Minha avó punha vinho em todos os molhos.', 'im'),
        x('____ más agua a la sopa.', 'Echa', 'Ponha mais água na sopa.', 'i'),
      ],
      note: 'Verbo-coringa: echar de menos (sentir saudade), echar una mano (dar uma mão), echar a alguien (expulsar).',
    }),
    s('quemar', 'verb', {
      definition: 'hacer daño con fuego o calor',
      definitionPt: 'causar dano com fogo ou calor',
      translationPt: 'queimar', english: 'to burn', topics: ['food', 'health'],
      examples: [
        x('¡Cuidado, la sopa ____!', 'quema', 'Cuidado, a sopa está queimando!'),
        x('Ayer yo ____ el arroz otra vez.', 'quemé', 'Ontem eu queimei o arroz outra vez.', 'pp'),
        x('Los vecinos ____ hojas en el patio.', 'queman', 'Os vizinhos queimam folhas no quintal.'),
      ],
    }),
    s('desayunar', 'verb', {
      definition: 'comer por la mañana',
      definitionPt: 'comer de manhã',
      translationPt: 'tomar café da manhã', english: 'to have breakfast', topics: ['food'],
      examples: [
        x('Yo ____ tostadas con mermelada.', 'desayuno', 'Eu como torradas com geleia no café da manhã.'),
        x('¿Qué ____ ustedes en Brasil?', 'desayunan', 'O que vocês comem no café da manhã no Brasil?'),
        x('Hoy no he ____.', 'desayunado', 'Hoje não tomei café da manhã.', 'pf'),
      ],
      note: 'Um verbo só para "tomar café da manhã". Nada de tomar café, que é só o cafezinho.',
    }),
    s('almorzar', 'verb', {
      definition: 'comer al mediodía',
      definitionPt: 'comer ao meio-dia',
      translationPt: 'almoçar', english: 'to have lunch', topics: ['food'],
      examples: [
        x('Los obreros ____ a la una.', 'almuerzan', 'Os operários almoçam à uma.'),
        x('Yo ____ en la oficina.', 'almuerzo', 'Eu almoço no escritório.'),
        x('El domingo ____ con mis suegros.', 'almorzamos', 'No domingo almoçamos com meus sogros.'),
      ],
      note: 'O o vira ue: almuerzo. Na Espanha se diz mais comer para o almoço.',
    }),
    s('alimentar', 'verb', {
      definition: 'dar de comer',
      definitionPt: 'dar de comer',
      translationPt: 'alimentar', english: 'to feed', topics: ['food', 'animals'],
      examples: [
        x('El río ____ los viñedos.', 'alimenta', 'O rio alimenta os vinhedos.'),
        x('Mi vecina ____ a diez gatos.', 'alimenta', 'Minha vizinha alimenta dez gatos.'),
        x('Con esta olla ____ a toda la familia.', 'alimentamos', 'Com esta panela alimentamos a família toda.'),
      ],
    }),
    s('especialmente', 'adverb', {
      definition: 'sobre todo, más que los otros',
      definitionPt: 'sobretudo, mais do que os outros',
      translationPt: 'especialmente', english: 'especially', topics: ['descriptions'],
      examples: [
        x('Me gusta el queso, ____ el de cabra.', 'especialmente', 'Gosto de queijo, especialmente o de cabra.'),
        x('Hace frío, ____ de noche.', 'especialmente', 'Faz frio, especialmente à noite.'),
        x('Este vino es ____ bueno.', 'especialmente', 'Este vinho é especialmente bom.'),
      ],
    }),
    s('normalmente', 'adverb', {
      definition: 'casi siempre',
      definitionPt: 'quase sempre',
      translationPt: 'normalmente', english: 'normally', topics: ['time'],
      examples: [
        x('____ como en casa.', 'Normalmente', 'Normalmente como em casa.'),
        x('El bar abre ____ a las ocho.', 'normalmente', 'O bar abre normalmente às oito.'),
        x('____ no tomo postre, pero hoy sí.', 'Normalmente', 'Normalmente não como sobremesa, mas hoje sim.'),
      ],
    }),
    s('recién', 'adverb', {
      definition: 'hace muy poco tiempo',
      definitionPt: 'faz muito pouco tempo',
      translationPt: 'recém, agorinha', english: 'just, newly', topics: ['time'],
      examples: [
        x('Compro pan ____ hecho.', 'recién', 'Compro pão recém-feito.'),
        x('La casa está ____ pintada.', 'recién', 'A casa está recém-pintada.'),
        x('____ llego del trabajo.', 'Recién', 'Acabei de chegar do trabalho.'),
      ],
      note: 'Na América do Sul, recién sozinho é "acabei de": recién llegué.',
    }),
    s('totalmente', 'adverb', {
      definition: 'del todo, al cien por cien',
      definitionPt: 'de todo, cem por cento',
      translationPt: 'totalmente', english: 'totally', topics: ['descriptions'],
      examples: [
        x('Estoy ____ de acuerdo.', 'totalmente', 'Estou totalmente de acordo.'),
        x('La botella está ____ vacía.', 'totalmente', 'A garrafa está totalmente vazia.'),
        x('Es una receta ____ nueva.', 'totalmente', 'É uma receita totalmente nova.'),
      ],
    }),
    s('fresco', 'adjective', {
      definition: 'hecho o recogido hace poco; también, un poco frío',
      definitionPt: 'feito ou colhido há pouco; também, um pouco frio',
      translationPt: 'fresco', english: 'fresh; cool', topics: ['food'],
      examples: [
        x('Quiero pescado ____.', 'fresco', 'Quero peixe fresco.'),
        x('Las verduras ____ están en la nevera.', 'frescas', 'As verduras frescas estão na geladeira.'),
        x('Por la noche el aire es más ____.', 'fresco', 'À noite o ar é mais fresco.'),
      ],
    }),
    s('delicioso', 'adjective', {
      definition: 'muy bueno para comer',
      definitionPt: 'muito bom para comer',
      translationPt: 'delicioso', english: 'delicious', topics: ['food'],
      synonyms: { rico: 'gostoso' },
      examples: [
        x('Este dulce de leche está ____.', 'delicioso', 'Este doce de leite está delicioso.'),
        x('Hace unas pizzas ____.', 'deliciosas', 'Faz umas pizzas deliciosas.'),
        x('La cena de anoche estuvo ____.', 'deliciosa', 'O jantar de ontem estava delicioso.', 'pp'),
      ],
    }),
    s('salado', 'adjective', {
      definition: 'con mucha sal',
      definitionPt: 'com muito sal',
      translationPt: 'salgado', english: 'salty', topics: ['food'],
      antonym: ['dulce', 'doce'],
      examples: [
        x('El mar es ____.', 'salado', 'O mar é salgado.'),
        x('La sopa está muy ____.', 'salada', 'A sopa está muito salgada.'),
        x('Prefiero los desayunos ____.', 'salados', 'Prefiro cafés da manhã salgados.'),
      ],
    }),
    s('maduro', 'adjective', {
      definition: 'listo para comer (una fruta); también, adulto',
      definitionPt: 'pronto para comer (uma fruta); também, adulto',
      translationPt: 'maduro', english: 'ripe; mature', topics: ['food'],
      antonym: ['verde', 'verde'],
      examples: [
        x('Los tomates ____ son más dulces.', 'maduros', 'Os tomates maduros são mais doces.'),
        x('Esta pera no está ____ todavía.', 'madura', 'Esta pera ainda não está madura.'),
        x('Es muy ____ para su edad.', 'maduro', 'É muito maduro para a idade dele.'),
      ],
    }),
    s('suave', 'adjective', {
      definition: 'agradable al tocar o al probar; no fuerte',
      definitionPt: 'agradável ao tocar ou ao provar; não forte',
      translationPt: 'suave, macio', english: 'soft, mild', topics: ['descriptions'],
      antonym: ['fuerte', 'forte'],
      examples: [
        x('Es un vino ____ y fácil de beber.', 'suave', 'É um vinho suave e fácil de beber.'),
        x('Tienes las manos muy ____.', 'suaves', 'Você tem as mãos muito macias.'),
        x('Me gusta la música ____ para cenar.', 'suave', 'Gosto de música suave para jantar.'),
      ],
    }),
    s('natural', 'adjective', {
      definition: 'que viene de la naturaleza',
      definitionPt: 'que vem da natureza',
      translationPt: 'natural', english: 'natural', topics: ['nature', 'food'],
      antonym: ['artificial', 'artificial'],
      examples: [
        x('Un jugo ____ de naranja, por favor.', 'natural', 'Um suco natural de laranja, por favor.'),
        x('Solo uso productos ____.', 'naturales', 'Só uso produtos naturais.'),
        x('Tiene una belleza ____.', 'natural', 'Tem uma beleza natural.'),
      ],
    }),
    s('favorito', 'adjective', {
      definition: 'que nos gusta más que los otros',
      definitionPt: 'de que gostamos mais do que os outros',
      translationPt: 'favorito, preferido', english: 'favorite', topics: ['feelings'],
      synonyms: { preferido: 'preferido' },
      examples: [
        x('¿Cuál es tu plato ____?', 'favorito', 'Qual é o seu prato favorito?'),
        x('Las aceitunas son mi comida ____.', 'favorita', 'As azeitonas são a minha comida favorita.'),
        x('Estos son mis bares ____.', 'favoritos', 'Estes são os meus bares favoritos.'),
      ],
    }),
    s('puro', 'adjective', {
      definition: 'sin mezcla de otra cosa',
      definitionPt: 'sem mistura de outra coisa',
      translationPt: 'puro', english: 'pure', topics: ['food', 'nature'],
      examples: [
        x('En la montaña respiramos aire ____.', 'puro', 'Na montanha respiramos ar puro.'),
        x('Esta miel es ____.', 'pura', 'Este mel é puro.'),
        x('Es chocolate ____, sin leche.', 'puro', 'É chocolate puro, sem leite.'),
      ],
    }),
    s('completo', 'adjective', {
      definition: 'que tiene todas sus partes',
      definitionPt: 'que tem todas as suas partes',
      translationPt: 'completo', english: 'complete, full', topics: ['descriptions'],
      antonym: ['incompleto', 'incompleto'],
      examples: [
        x('Queremos el menú ____.', 'completo', 'Queremos o menu completo.'),
        x('La lista de la compra está ____.', 'completa', 'A lista de compras está completa.'),
        x('El hotel está ____ hasta el domingo.', 'completo', 'O hotel está lotado até domingo.'),
      ],
      note: 'Na porta do hotel, Completo quer dizer "lotado".',
    }),
    s('crudo', 'adjective', {
      definition: 'que no pasó por el fuego',
      definitionPt: 'que não passou pelo fogo',
      translationPt: 'cru', english: 'raw', topics: ['food'],
      examples: [
        x('No me gusta el pescado ____.', 'crudo', 'Não gosto de peixe cru.'),
        x('La carne está ____ por dentro.', 'cruda', 'A carne está crua por dentro.'),
        x('Come zanahorias ____ como un conejo.', 'crudas', 'Come cenouras cruas como um coelho.'),
      ],
    }),
    s('típico', 'adjective', {
      definition: 'que es propio de un lugar',
      definitionPt: 'que é próprio de um lugar',
      translationPt: 'típico', english: 'typical', topics: ['places', 'food'],
      examples: [
        x('La empanada es un plato ____ argentino.', 'típico', 'A empanada é um prato típico argentino.'),
        x('Escuchamos música ____ de Mendoza.', 'típica', 'Ouvimos música típica de Mendoza.'),
        x('Venden dulces ____ en la plaza.', 'típicos', 'Vendem doces típicos na praça.'),
      ],
    }),
    s('vino', 'noun', {
      definition: 'bebida alcohólica que se hace con uvas',
      definitionPt: 'bebida alcoólica feita com uvas',
      translationPt: 'vinho', english: 'wine', gender: 'm', topics: ['food'],
      examples: [
        x('Una copa de ____ tinto, por favor.', 'vino', 'Uma taça de vinho tinto, por favor.'),
        x('Los ____ de aquí viajan por todo el mundo.', 'vinos', 'Os vinhos daqui viajam pelo mundo todo.'),
        x('Mi padre guarda el ____ en el sótano.', 'vino', 'Meu pai guarda o vinho no porão.'),
      ],
    }),
    s('copa', 'noun', {
      definition: 'vaso con pie para beber vino; también, premio deportivo',
      definitionPt: 'copo com pé para beber vinho; também, prêmio esportivo',
      translationPt: 'taça', english: 'wine glass; cup (trophy)', gender: 'f', topics: ['food', 'sports'],
      examples: [
        x('Se rompió una ____ de cristal.', 'copa', 'Quebrou uma taça de cristal.', 'pp'),
        x('Pon seis ____ en la mesa.', 'copas', 'Ponha seis taças na mesa.', 'i'),
        x('Argentina ganó la ____ del Mundo en 2022.', 'Copa', 'A Argentina ganhou a Copa do Mundo em 2022.', 'pp'),
      ],
      note: 'Copo é vaso; taça é copa. Ir de copas = sair para beber.',
    }),
    s('vaso', 'noun', {
      definition: 'objeto de cristal o plástico para beber agua',
      definitionPt: 'objeto de vidro ou plástico para beber água',
      translationPt: 'copo', english: 'glass', gender: 'm', topics: ['food', 'home'],
      examples: [
        x('¿Me das un ____ de agua?', 'vaso', 'Você me dá um copo de água?'),
        x('Los ____ limpios están arriba.', 'vasos', 'Os copos limpos estão em cima.'),
        x('Bebe la leche en un ____ azul.', 'vaso', 'Bebe o leite em um copo azul.'),
      ],
      note: 'Falso amigo: vaso de planta é maceta; de flor cortada, florero. O vaso sanitário é inodoro.',
    }),
    s('botella', 'noun', {
      definition: 'objeto de cristal o plástico que guarda líquidos',
      definitionPt: 'objeto de vidro ou plástico que guarda líquidos',
      translationPt: 'garrafa', english: 'bottle', gender: 'f', topics: ['food'],
      examples: [
        x('Abrimos una ____ para celebrar.', 'botella', 'Abrimos uma garrafa para comemorar.'),
        x('Las ____ descansan en la bodega.', 'botellas', 'As garrafas descansam na adega.'),
        x('¿Esa ____ es de aceite o de vinagre?', 'botella', 'Essa garrafa é de azeite ou de vinagre?'),
      ],
    }),
    s('plato', 'noun', {
      definition: 'objeto redondo donde ponemos la comida; también, la comida misma',
      definitionPt: 'objeto redondo onde pomos a comida; também, a própria comida',
      translationPt: 'prato', english: 'plate; dish', gender: 'm', topics: ['food', 'home'],
      examples: [
        x('El ____ está muy caliente.', 'plato', 'O prato está muito quente.'),
        x('Hay cinco ____ en la carta.', 'platos', 'Tem cinco pratos no cardápio.'),
        x('De segundo ____, quiero pollo.', 'plato', 'Como prato principal, quero frango.'),
      ],
    }),
    s('cuchillo', 'noun', {
      definition: 'objeto de metal para cortar',
      definitionPt: 'objeto de metal para cortar',
      translationPt: 'faca', english: 'knife', gender: 'm', topics: ['food', 'home'],
      examples: [
        x('Este ____ no corta nada.', 'cuchillo', 'Esta faca não corta nada.'),
        x('Los ____ van a la derecha del plato.', 'cuchillos', 'As facas vão à direita do prato.'),
        x('Trae un ____ para el queso.', 'cuchillo', 'Traga uma faca para o queijo.', 'i'),
      ],
      note: 'Garfo é tenedor, colher é cuchara. Falso amigo: garfio é "gancho".',
    }),
    s('queso', 'noun', {
      definition: 'alimento que se hace con leche',
      definitionPt: 'alimento feito com leite',
      translationPt: 'queijo', english: 'cheese', gender: 'm', topics: ['food'],
      examples: [
        x('Un sándwich de jamón y ____.', 'queso', 'Um sanduíche de presunto e queijo.'),
        x('En la feria hay ____ de cabra.', 'quesos', 'Na feira tem queijos de cabra.'),
        x('El ratón se llevó el ____.', 'queso', 'O rato levou o queijo.', 'pp'),
      ],
    }),
    s('huevo', 'noun', {
      definition: 'lo que pone la gallina',
      definitionPt: 'o que a galinha põe',
      translationPt: 'ovo', english: 'egg', gender: 'm', topics: ['food'],
      examples: [
        x('Desayuno dos ____ fritos.', 'huevos', 'Como dois ovos fritos no café da manhã.'),
        x('¿El ____ o la gallina?', 'huevo', 'O ovo ou a galinha?'),
        x('La tortilla lleva seis ____.', 'huevos', 'A tortilha leva seis ovos.'),
      ],
    }),
    s('pollo', 'noun', {
      definition: 'carne de un ave de granja muy común',
      definitionPt: 'carne de uma ave de granja muito comum',
      translationPt: 'frango', english: 'chicken', gender: 'm', topics: ['food'],
      examples: [
        x('El ____ con limón es muy fácil.', 'pollo', 'O frango com limão é muito fácil.'),
        x('Compré dos ____ para el domingo.', 'pollos', 'Comprei dois frangos para o domingo.', 'pp'),
        x('No como carne roja, solo ____.', 'pollo', 'Não como carne vermelha, só frango.'),
      ],
    }),
    s('aceite', 'noun', {
      definition: 'líquido que usamos para freír',
      definitionPt: 'líquido que usamos para fritar',
      translationPt: 'óleo; azeite', english: 'oil', gender: 'm', topics: ['food'],
      examples: [
        x('Pon un poco de ____ en la sartén.', 'aceite', 'Ponha um pouco de óleo na frigideira.', 'i'),
        x('El ____ de oliva de aquí es excelente.', 'aceite', 'O azeite de oliva daqui é excelente.'),
        x('Esta tienda vende ____ y vinagres.', 'aceites', 'Esta loja vende azeites e vinagres.'),
      ],
      note: 'Falso amigo: aceite é "óleo" ou "azeite". O verbo "aceito" é acepto.',
    }),
    s('sal', 'noun', {
      definition: 'polvo blanco que viene del mar y da sabor',
      definitionPt: 'pó branco que vem do mar e dá sabor',
      translationPt: 'sal', english: 'salt', gender: 'f', topics: ['food'],
      examples: [
        x('Pásame la ____, por favor.', 'sal', 'Me passe o sal, por favor.', 'i'),
        x('Esta pasta no tiene ____.', 'sal', 'Esta massa não tem sal.'),
        x('Demasiada ____ es mala para el corazón.', 'sal', 'Sal demais faz mal ao coração.'),
      ],
      note: 'Em espanhol é feminina: la sal. O mesmo com la leche (o leite) e la miel (o mel).',
    }),
    s('fruta', 'noun', {
      definition: 'manzana, uva, naranja o plátano, por ejemplo',
      definitionPt: 'maçã, uva, laranja ou banana, por exemplo',
      translationPt: 'fruta', english: 'fruit', gender: 'f', topics: ['food'],
      examples: [
        x('De postre hay ____ o helado.', 'fruta', 'De sobremesa tem fruta ou sorvete.'),
        x('El mercado huele a ____ tropicales.', 'frutas', 'O mercado cheira a frutas tropicais.'),
        x('Mi hijo no come ____.', 'fruta', 'Meu filho não come fruta.'),
      ],
    }),
    s('verdura', 'noun', {
      definition: 'planta que comemos, como la lechuga',
      definitionPt: 'planta que comemos, como a alface',
      translationPt: 'verdura, legume', english: 'vegetable', gender: 'f', topics: ['food'],
      examples: [
        x('La sopa lleva mucha ____.', 'verdura', 'A sopa leva muita verdura.'),
        x('Los niños odian las ____.', 'verduras', 'As crianças odeiam verduras.'),
        x('Compro la ____ a un campesino.', 'verdura', 'Compro a verdura de um agricultor.'),
      ],
    }),
    s('manzana', 'noun', {
      definition: 'fruta redonda, roja o verde',
      definitionPt: 'fruta redonda, vermelha ou verde',
      translationPt: 'maçã', english: 'apple', gender: 'f', topics: ['food'],
      examples: [
        x('Blancanieves mordió la ____.', 'manzana', 'Branca de Neve mordeu a maçã.', 'pp'),
        x('Hago un pastel con seis ____.', 'manzanas', 'Faço uma torta com seis maçãs.'),
        x('Una ____ al día es muy sana.', 'manzana', 'Uma maçã por dia é muito saudável.'),
      ],
      note: 'Também é "quarteirão" na Espanha e no Uruguai: dar la vuelta a la manzana.',
    }),
    s('almuerzo', 'noun', {
      definition: 'comida del mediodía',
      definitionPt: 'refeição do meio-dia',
      translationPt: 'almoço', english: 'lunch', gender: 'm', topics: ['food', 'time'],
      examples: [
        x('El ____ está listo.', 'almuerzo', 'O almoço está pronto.'),
        x('Los ____ de negocios son aburridos.', 'almuerzos', 'Os almoços de negócios são chatos.'),
        x('Después del ____ dormimos la siesta.', 'almuerzo', 'Depois do almoço dormimos a sesta.'),
      ],
    }),
    s('desayuno', 'noun', {
      definition: 'primera comida del día',
      definitionPt: 'primeira refeição do dia',
      translationPt: 'café da manhã', english: 'breakfast', gender: 'm', topics: ['food', 'time'],
      examples: [
        x('El ____ está incluido en el precio.', 'desayuno', 'O café da manhã está incluído no preço.'),
        x('Hoy tomé el ____ en la cama.', 'desayuno', 'Hoje tomei o café da manhã na cama.', 'pp'),
        x('Los ____ del hotel son enormes.', 'desayunos', 'Os cafés da manhã do hotel são enormes.'),
      ],
    }),
    s('restaurante', 'noun', {
      definition: 'lugar donde pagamos por comer',
      definitionPt: 'lugar onde pagamos para comer',
      translationPt: 'restaurante', english: 'restaurant', gender: 'm', topics: ['food', 'places'],
      examples: [
        x('El ____ está lleno de turistas.', 'restaurante', 'O restaurante está cheio de turistas.'),
        x('Mi tía tiene dos ____.', 'restaurantes', 'Minha tia tem dois restaurantes.'),
        x('Reservé mesa en un ____ pequeño.', 'restaurante', 'Reservei mesa em um restaurante pequeno.', 'pp'),
      ],
    }),
    s('hambre', 'noun', {
      definition: 'ganas de comer',
      definitionPt: 'vontade de comer',
      translationPt: 'fome', english: 'hunger', gender: 'f', topics: ['food', 'health'],
      examples: [
        x('Tengo ____, ¿qué hay de cena?', 'hambre', 'Estou com fome, o que tem para jantar?'),
        x('El bebé llora de ____.', 'hambre', 'O bebê chora de fome.'),
        x('Volvieron de la montaña muertos de ____.', 'hambre', 'Voltaram da montanha mortos de fome.', 'pp'),
      ],
      note: 'Com tener: tengo hambre. É feminina: mucha hambre, embora se diga el hambre.',
    }),
    s('sed', 'noun', {
      definition: 'ganas de beber',
      definitionPt: 'vontade de beber',
      translationPt: 'sede', english: 'thirst', gender: 'f', topics: ['food', 'health'],
      examples: [
        x('Con este calor tengo mucha ____.', 'sed', 'Com este calor estou com muita sede.'),
        x('El perro tiene ____, ponle agua.', 'sed', 'O cachorro está com sede, ponha água para ele.'),
        x('Correr me da mucha ____.', 'sed', 'Correr me dá muita sede.'),
      ],
      note: 'Sede de empresa também existe: la sede. E sed é ainda o imperativo de ser, bem raro.',
    }),
    s('sabor', 'noun', {
      definition: 'lo que notamos en la boca al comer',
      definitionPt: 'o que notamos na boca ao comer',
      translationPt: 'sabor, gosto', english: 'flavor, taste', gender: 'm', topics: ['food'],
      examples: [
        x('Este helado tiene ____ a vino.', 'sabor', 'Este sorvete tem sabor de vinho.'),
        x('¿Qué ____ de empanada hay?', 'sabores', 'Que sabores de empanada tem?'),
        x('El ____ del ajo es muy fuerte.', 'sabor', 'O sabor do alho é muito forte.'),
      ],
      note: 'Sabor a: helado con sabor a limón.',
    }),
  ],
}
