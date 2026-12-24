import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { granadaTalk } from '../phrases/b2-granada.ts'

// City 59: Granada. The Alhambra: beauty, water and melancholy.

const s = spanishSense('B2')

export const phase59: Phase = {
  id: 'es:b2:09',
  number: 59,
  cefr: 'B2',
  city: 'Granada',
  region: 'Espanha',
  arrival: 'No alto da colina, um palácio vermelho com a neve da serra ao fundo. Por fora, muros simples; por dentro, água, silêncio e paredes que parecem renda. Dizem que o último sultão chorou ao entregar as chaves.',
  senses: [
    s('fuente', 'noun', {
      definition: 'lugar de donde sale agua; también, origen de una información',
      definitionPt: 'lugar de onde sai água; também, origem de uma informação',
      translationPt: 'fonte', english: 'fountain, source', gender: 'f', topics: ['places', 'communication'],
      examples: [
        x('La ____ tiene doce leones.', 'fuente', 'A fonte tem doze leões.'),
        x('El periodista protege a su ____.', 'fuente', 'O jornalista protege a sua fonte.'),
        x('Hay ____ en cada patio.', 'fuentes', 'Há fontes em cada pátio.'),
      ],
    }),
    s('arco', 'noun', {
      definition: 'construcción curva sobre una puerta o entre columnas',
      definitionPt: 'construção curva sobre uma porta ou entre colunas',
      translationPt: 'arco', english: 'arch', gender: 'm', topics: ['places'],
      examples: [
        x('Los ____ parecen de encaje.', 'arcos', 'Os arcos parecem de renda.'),
        x('Pasamos por debajo del ____.', 'arco', 'Passamos por baixo do arco.', 'pp'),
        x('Un ____ iris salió detrás de la torre.', 'arco', 'Um arco-íris saiu atrás da torre.', 'pp'),
      ],
    }),
    s('cúpula', 'noun', {
      definition: 'techo redondo de un edificio importante',
      definitionPt: 'teto redondo de um prédio importante',
      translationPt: 'cúpula', english: 'dome', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ imita un cielo estrellado.', 'cúpula', 'A cúpula imita um céu estrelado.'),
        x('Subimos a la ____ por una escalera estrecha.', 'cúpula', 'Subimos à cúpula por uma escada estreita.', 'pp'),
        x('Las ____ se ven desde lejos.', 'cúpulas', 'As cúpulas são vistas de longe.'),
      ],
    }),
    s('yeso', 'noun', {
      definition: 'polvo blanco que con agua se pone duro y sirve para paredes y huesos rotos',
      definitionPt: 'pó branco que com água fica duro e serve para paredes e ossos quebrados',
      translationPt: 'gesso', english: 'plaster', gender: 'm', topics: ['descriptions', 'health'],
      examples: [
        x('Tallaron poemas en el ____.', 'yeso', 'Entalharam poemas no gesso.', 'pp'),
        x('Las paredes son de ____, no de mármol.', 'yeso', 'As paredes são de gesso, não de mármore.'),
        x('Me firmaron el ____ del brazo.', 'yeso', 'Assinaram o gesso do meu braço.', 'pp'),
      ],
      note: 'Na Espanha, o gesso do braço quebrado é la escayola; na América, el yeso.',
    }),
    s('cerámica', 'noun', {
      definition: 'arte de hacer objetos de barro cocido',
      definitionPt: 'arte de fazer objetos de barro cozido',
      translationPt: 'cerâmica', english: 'ceramics', gender: 'f', topics: ['hobbies', 'descriptions'],
      examples: [
        x('Los platos de ____ son azules y verdes.', 'cerámica', 'Os pratos de cerâmica são azuis e verdes.'),
        x('Doy clases de ____ los martes.', 'cerámica', 'Dou aulas de cerâmica às terças.'),
        x('La ____ cubre toda la pared.', 'cerámica', 'A cerâmica cobre a parede toda.'),
      ],
    }),
    s('geometría', 'noun', {
      definition: 'parte de las matemáticas que estudia las formas',
      definitionPt: 'parte da matemática que estuda as formas',
      translationPt: 'geometria', english: 'geometry', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Aquí la ____ se vuelve arte.', 'geometría', 'Aqui a geometria vira arte.'),
        x('Suspendí ____ dos veces.', 'geometría', 'Fui reprovado em geometria duas vezes.', 'pp'),
        x('Los artesanos dominaban la ____.', 'geometría', 'Os artesãos dominavam a geometria.', 'im'),
      ],
    }),
    s('sultán', 'noun', {
      definition: 'antiguo rey musulmán',
      definitionPt: 'antigo rei muçulmano',
      translationPt: 'sultão', english: 'sultan', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ se bañaba con música.', 'sultán', 'O sultão tomava banho com música.', 'im'),
        x('El último ____ entregó las llaves.', 'sultán', 'O último sultão entregou as chaves.', 'pp'),
        x('Los ____ vivían rodeados de agua.', 'sultanes', 'Os sultões viviam cercados de água.', 'im'),
      ],
    }),
    s('suspirar', 'verb', {
      definition: 'soltar aire por tristeza, cansancio o amor',
      definitionPt: 'soltar o ar por tristeza, cansaço ou amor',
      translationPt: 'suspirar', english: 'to sigh', topics: ['feelings'],
      examples: [
        x('____ y miró atrás por última vez.', 'Suspiró', 'Suspirou e olhou para trás pela última vez.', 'pp'),
        x('¿Por quién ____?', 'suspiras', 'Por quem você suspira?'),
        x('Todos ____ al entrar en el patio.', 'suspiran', 'Todos suspiram ao entrar no pátio.'),
      ],
    }),
    s('melancolía', 'noun', {
      definition: 'tristeza suave y larga',
      definitionPt: 'tristeza suave e longa',
      translationPt: 'melancolia', english: 'melancholy', gender: 'f', topics: ['feelings'],
      synonyms: { tristeza: 'tristeza' },
      examples: [
        x('La lluvia me da ____.', 'melancolía', 'A chuva me dá melancolia.'),
        x('Hay ____ en esa guitarra.', 'melancolía', 'Há melancolia nesse violão.'),
        x('Miraba la ciudad con ____.', 'melancolía', 'Olhava a cidade com melancolia.', 'im'),
      ],
    }),
    s('melancólico', 'adjective', {
      definition: 'que siente o causa una tristeza suave',
      definitionPt: 'que sente ou causa uma tristeza suave',
      translationPt: 'melancólico', english: 'melancholic', topics: ['feelings'],
      synonyms: { triste: 'triste' }, antonym: ['alegre', 'alegre'],
      examples: [
        x('El otoño lo pone ____.', 'melancólico', 'O outono o deixa melancólico.'),
        x('Tocó una canción ____.', 'melancólica', 'Tocou uma canção melancólica.', 'pp'),
        x('Sus poemas son ____, pero no amargos.', 'melancólicos', 'Os poemas dele são melancólicos, mas não amargos.'),
      ],
    }),
    s('reflejar', 'verb', {
      definition: 'devolver una imagen, como un espejo; también, mostrar',
      definitionPt: 'devolver uma imagem, como um espelho; também, mostrar',
      translationPt: 'refletir', english: 'to reflect', topics: ['descriptions', 'actions'],
      examples: [
        x('El agua ____ la torre.', 'refleja', 'A água reflete a torre.'),
        x('Su cara ____ cansancio.', 'reflejaba', 'O rosto dela refletia cansaço.', 'im'),
        x('Las cifras ____ el problema.', 'reflejan', 'Os números refletem o problema.'),
      ],
    }),
    s('reflejo', 'noun', {
      definition: 'imagen en el agua o en un espejo; también, reacción rápida',
      definitionPt: 'imagem na água ou num espelho; também, reação rápida',
      translationPt: 'reflexo', english: 'reflection; reflex', gender: 'm', topics: ['descriptions', 'health'],
      examples: [
        x('Vio su ____ en el agua.', 'reflejo', 'Viu o seu reflexo na água.', 'pp'),
        x('El portero tiene buenos ____.', 'reflejos', 'O goleiro tem bons reflexos.'),
        x('El viento rompe el ____ del palacio.', 'reflejo', 'O vento quebra o reflexo do palácio.'),
      ],
    }),
    s('estanque', 'noun', {
      definition: 'lugar pequeño con agua quieta en un jardín',
      definitionPt: 'lugar pequeno com água parada num jardim',
      translationPt: 'tanque, laguinho', english: 'pond', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x('Hay peces rojos en el ____.', 'estanque', 'Há peixes vermelhos no laguinho.'),
        x('El ____ parece un espejo.', 'estanque', 'O laguinho parece um espelho.'),
        x('Limpian el ____ cada invierno.', 'estanque', 'Limpam o laguinho todo inverno.'),
      ],
    }),
    s('murmurar', 'verb', {
      definition: 'hablar muy bajo; también, hablar mal de alguien',
      definitionPt: 'falar muito baixo; também, falar mal de alguém',
      translationPt: 'murmurar, cochichar', english: 'to murmur, to gossip', topics: ['communication'],
      examples: [
        x('El agua ____ toda la noche.', 'murmura', 'A água murmura a noite toda.'),
        x('____ algo y se fue.', 'Murmuró', 'Murmurou algo e foi embora.', 'pp'),
        x('Los vecinos ____ de su boda.', 'murmuran', 'Os vizinhos cochicham sobre o casamento dela.'),
      ],
    }),
    s('fascinar', 'verb', {
      definition: 'gustar muchísimo',
      definitionPt: 'agradar muitíssimo',
      translationPt: 'fascinar', english: 'to fascinate', topics: ['feelings'],
      synonyms: { encantar: 'encantar' },
      examples: [
        x('Me ____ estos techos.', 'fascinan', 'Estes tetos me fascinam.'),
        x('La leyenda ____ a los viajeros.', 'fascinó', 'A lenda fascinou os viajantes.', 'pp'),
        x('Siempre me ____ el desierto.', 'fascinó', 'O deserto sempre me fascinou.', 'pp'),
      ],
    }),
    s('fascinante', 'adjective', {
      definition: 'tan interesante que no puedes dejar de mirarlo',
      definitionPt: 'tão interessante que você não consegue parar de olhar',
      translationPt: 'fascinante', english: 'fascinating', topics: ['descriptions'],
      antonym: ['aburrido', 'chato'],
      examples: [
        x('Es una historia ____.', 'fascinante', 'É uma história fascinante.'),
        x('Conocí a gente ____.', 'fascinante', 'Conheci pessoas fascinantes.', 'pp'),
        x('Tiene libros ____ sobre jardines.', 'fascinantes', 'Tem livros fascinantes sobre jardins.'),
      ],
    }),
    s('maravilla', 'noun', {
      definition: 'cosa que causa mucha admiración',
      definitionPt: 'coisa que causa muita admiração',
      translationPt: 'maravilha', english: 'wonder, marvel', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Este palacio es una ____.', 'maravilla', 'Este palácio é uma maravilha.'),
        x('La paella salió de ____.', 'maravilla', 'A paella saiu às mil maravilhas.', 'pp'),
        x('Vimos una de las siete ____.', 'maravillas', 'Vimos uma das sete maravilhas.', 'pp'),
      ],
    }),
    s('grandioso', 'adjective', {
      definition: 'que impresiona por su tamaño o belleza',
      definitionPt: 'que impressiona pelo tamanho ou pela beleza',
      translationPt: 'grandioso', english: 'grand, magnificent', topics: ['descriptions'],
      examples: [
        x('Desde el mirador la vista es ____.', 'grandiosa', 'Do mirante a vista é grandiosa.'),
        x('Fue un final ____.', 'grandioso', 'Foi um final grandioso.', 'pp'),
        x('Tenía planes ____ y poco dinero.', 'grandiosos', 'Tinha planos grandiosos e pouco dinheiro.', 'im'),
      ],
    }),
    s('exquisito', 'adjective', {
      definition: 'de muchísima calidad; en comida, riquísimo',
      definitionPt: 'de altíssima qualidade; em comida, delicioso',
      translationPt: 'delicioso, refinado', english: 'exquisite, delicious', topics: ['food', 'descriptions'],
      synonyms: { delicioso: 'delicioso' },
      examples: [
        x('El té de menta está ____.', 'exquisito', 'O chá de hortelã está delicioso.'),
        x('Tiene un gusto ____ para la ropa.', 'exquisito', 'Tem um gosto refinado para roupa.'),
        x('Sirvieron unos dulces ____.', 'exquisitos', 'Serviram uns doces deliciosos.', 'pp'),
      ],
      note: 'Falso amigo: exquisito é elogio. Esquisito em espanhol é raro.',
    }),
    s('sereno', 'adjective', {
      definition: 'tranquilo, sin nervios',
      definitionPt: 'tranquilo, sem nervosismo',
      translationPt: 'sereno, calmo', english: 'serene, calm', topics: ['feelings'],
      synonyms: { tranquilo: 'tranquilo' }, antonym: ['nervioso', 'nervoso'],
      examples: [
        x('El jardín es un lugar ____.', 'sereno', 'O jardim é um lugar sereno.'),
        x('Respondió con voz ____.', 'serena', 'Respondeu com voz serena.', 'pp'),
        x('Mantente ____ y todo saldrá bien.', 'sereno', 'Mantenha-se calmo e tudo vai dar certo.', 'i'),
      ],
    }),
    s('conservación', 'noun', {
      definition: 'acción de cuidar algo para que dure',
      definitionPt: 'ação de cuidar de algo para que dure',
      translationPt: 'conservação', english: 'conservation', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ del palacio cuesta millones.', 'conservación', 'A conservação do palácio custa milhões.'),
        x('Trabaja en la ____ de aves.', 'conservación', 'Trabalha na conservação de aves.'),
        x('El techo está en buen estado de ____.', 'conservación', 'O teto está em bom estado de conservação.'),
      ],
    }),
    s('deteriorarse', 'verb', {
      definition: 'estropearse poco a poco',
      definitionPt: 'estragar-se aos poucos',
      translationPt: 'deteriorar-se', english: 'to deteriorate', topics: ['descriptions'],
      antonym: ['mejorar', 'melhorar'],
      examples: [
        x('Los colores se ____ con la luz.', 'deterioran', 'As cores se deterioram com a luz.'),
        x('Su salud se ____ en invierno.', 'deterioró', 'A saúde dele se deteriorou no inverno.', 'pp'),
        x('La madera empieza a ____.', 'deteriorarse', 'A madeira começa a se deteriorar.', 'inf'),
      ],
    }),
    s('preservar', 'verb', {
      definition: 'cuidar algo para que no se pierda',
      definitionPt: 'cuidar de algo para que não se perca',
      translationPt: 'preservar', english: 'to preserve', topics: ['actions'],
      synonyms: { conservar: 'conservar' }, antonym: ['destruir', 'destruir'],
      examples: [
        x('Hay que ____ estos jardines.', 'preservar', 'É preciso preservar estes jardins.', 'inf'),
        x('El hielo ____ el cuerpo durante siglos.', 'preservó', 'O gelo preservou o corpo durante séculos.', 'pp'),
        x('La familia ____ la receta en secreto.', 'preserva', 'A família preserva a receita em segredo.'),
      ],
    }),
    s('vigilante', 'noun', {
      definition: 'persona que cuida un lugar para que nadie robe',
      definitionPt: 'pessoa que cuida de um lugar para que ninguém roube',
      translationPt: 'vigia, segurança', english: 'guard, watchman', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ cierra a las ocho.', 'vigilante', 'O vigia fecha às oito.'),
        x('Un ____ me pidió que no tocara nada.', 'vigilante', 'Um segurança me pediu para não tocar em nada.', 'pp'),
        x('Los ____ nocturnos oyen cosas raras.', 'vigilantes', 'Os vigias noturnos ouvem coisas estranhas.'),
      ],
    }),
    s('belleza', 'noun', {
      definition: 'cualidad de lo que es bonito',
      definitionPt: 'qualidade do que é bonito',
      translationPt: 'beleza', english: 'beauty', gender: 'f', topics: ['descriptions'],
      antonym: ['fealdad', 'feiura'],
      examples: [
        x('La ____ del lugar me dejó mudo.', 'belleza', 'A beleza do lugar me deixou mudo.', 'pp'),
        x('Fue al salón de ____.', 'belleza', 'Foi ao salão de beleza.', 'pp'),
        x('¡Qué ____ de atardecer!', 'belleza', 'Que beleza de entardecer!'),
      ],
    }),
    s('perfección', 'noun', {
      definition: 'estado de lo que no tiene ningún error',
      definitionPt: 'estado do que não tem nenhum erro',
      translationPt: 'perfeição', english: 'perfection', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Habla árabe a la ____.', 'perfección', 'Fala árabe com perfeição.'),
        x('Buscaban la ____ en cada detalle.', 'perfección', 'Buscavam a perfeição em cada detalhe.', 'im'),
        x('La ____ me aburre.', 'perfección', 'A perfeição me entedia.'),
      ],
    }),
    s('lujoso', 'adjective', {
      definition: 'muy caro y elegante',
      definitionPt: 'muito caro e elegante',
      translationPt: 'luxuoso', english: 'luxurious', topics: ['descriptions', 'money'],
      antonym: ['sencillo', 'simples'],
      examples: [
        x('Por fuera es simple; por dentro, ____.', 'lujoso', 'Por fora é simples; por dentro, luxuoso.'),
        x('Durmió en un hotel ____.', 'lujoso', 'Dormiu num hotel luxuoso.', 'pp'),
        x('Sus fiestas eran ____ y tristes.', 'lujosas', 'As festas dele eram luxuosas e tristes.', 'im'),
      ],
    }),
    s('eternamente', 'adverb', {
      definition: 'para siempre',
      definitionPt: 'para sempre',
      translationPt: 'eternamente', english: 'eternally', topics: ['time'],
      synonyms: { siempre: 'sempre' },
      examples: [
        x('Te estaré ____ agradecido.', 'eternamente', 'Serei eternamente grato a você.', 'f'),
        x('No puedes esconderte ____.', 'eternamente', 'Você não pode se esconder eternamente.'),
        x('Creían que el imperio duraría ____.', 'eternamente', 'Acreditavam que o império duraria eternamente.', 'im'),
      ],
    }),
    s('enormemente', 'adverb', {
      definition: 'muchísimo',
      definitionPt: 'muitíssimo',
      translationPt: 'enormemente', english: 'enormously', topics: ['descriptions'],
      examples: [
        x('La ciudad cambió ____.', 'enormemente', 'A cidade mudou enormemente.', 'pp'),
        x('Me ayudó ____ tu consejo.', 'enormemente', 'O seu conselho me ajudou enormemente.', 'pp'),
        x('Se parecen ____.', 'enormemente', 'São enormemente parecidos.'),
      ],
    }),
    s('cristal', 'noun', {
      definition: 'material duro y transparente de las ventanas y las copas',
      definitionPt: 'material duro e transparente das janelas e das taças',
      translationPt: 'vidro, cristal', english: 'glass, crystal', gender: 'm', topics: ['home', 'descriptions'],
      synonyms: { vidrio: 'vidro' },
      examples: [
        x('El niño rompió un ____.', 'cristal', 'O menino quebrou um vidro.', 'pp'),
        x('Los ____ de colores pintan el suelo.', 'cristales', 'Os vidros coloridos pintam o chão.'),
        x('Bebimos en copas de ____.', 'cristal', 'Bebemos em taças de cristal.', 'pp'),
      ],
    }),
    s('recinto', 'noun', {
      definition: 'espacio cerrado con límites claros',
      definitionPt: 'espaço fechado com limites claros',
      translationPt: 'recinto', english: 'enclosure, grounds', gender: 'm', topics: ['places'],
      examples: [
        x('Está prohibido fumar en todo el ____.', 'recinto', 'É proibido fumar em todo o recinto.'),
        x('El ____ tiene cuatro puertas.', 'recinto', 'O recinto tem quatro portas.'),
        x('Hubo un concierto en el ____ de la feria.', 'recinto', 'Houve um show no recinto da feira.', 'pp'),
      ],
    }),
    s('manto', 'noun', {
      definition: 'tela grande que cubre los hombros; también, capa que cubre algo',
      definitionPt: 'tecido grande que cobre os ombros; também, camada que cobre algo',
      translationPt: 'manto', english: 'cloak, blanket', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Un ____ de nieve cubre la sierra.', 'manto', 'Um manto de neve cobre a serra.'),
        x('La Virgen lleva un ____ azul.', 'manto', 'A Virgem usa um manto azul.'),
        x('Se escondió bajo el ____ de la noche.', 'manto', 'Escondeu-se sob o manto da noite.', 'pp'),
      ],
    }),
    s('espléndido', 'adjective', {
      definition: 'muy bueno, muy bonito',
      definitionPt: 'muito bom, muito bonito',
      translationPt: 'esplêndido', english: 'splendid', topics: ['descriptions'],
      synonyms: { magnífico: 'magnífico' },
      examples: [
        x('Hace un día ____.', 'espléndido', 'Está um dia esplêndido.'),
        x('Estás ____ con ese vestido.', 'espléndida', 'Você está esplêndida com esse vestido.'),
        x('Tienen unas vistas ____.', 'espléndidas', 'Têm umas vistas esplêndidas.'),
      ],
    }),
    s('construido', 'adjective', {
      definition: 'hecho, levantado con ladrillo, piedra u otro material',
      definitionPt: 'feito, erguido com tijolo, pedra ou outro material',
      translationPt: 'construído', english: 'built', topics: ['descriptions'],
      antonym: ['destruido', 'destruído'],
      examples: [
        x('Es un palacio ____ sobre una colina.', 'construido', 'É um palácio construído sobre uma colina.'),
        x('Vive en una casa ____ por su padre.', 'construida', 'Mora numa casa construída pelo pai.'),
        x('Son muros ____ sin prisa.', 'construidos', 'São muros construídos sem pressa.'),
      ],
    }),
    s('admiración', 'noun', {
      definition: 'sentimiento ante algo o alguien extraordinario',
      definitionPt: 'sentimento diante de algo ou alguém extraordinário',
      translationPt: 'admiração', english: 'admiration', gender: 'f', topics: ['feelings'],
      antonym: ['desprecio', 'desprezo'],
      examples: [
        x('Siento ____ por los artesanos.', 'admiración', 'Sinto admiração pelos artesãos.'),
        x('Lo miraba con ____.', 'admiración', 'Olhava para ele com admiração.', 'im'),
        x('Dio un grito de ____.', 'admiración', 'Deu um grito de admiração.', 'pp'),
      ],
    }),
    s('decorar', 'verb', {
      definition: 'poner adornos en una casa o un objeto',
      definitionPt: 'pôr enfeites numa casa ou num objeto',
      translationPt: 'decorar', english: 'to decorate', topics: ['home'],
      synonyms: { adornar: 'enfeitar' },
      examples: [
        x('____ el techo con estrellas.', 'Decoraron', 'Decoraram o teto com estrelas.', 'pp'),
        x('Quiero ____ mi cuarto con azulejos.', 'decorar', 'Quero decorar meu quarto com azulejos.', 'inf'),
        x('____ tartas para bodas.', 'Decora', 'Decora bolos de casamento.'),
      ],
      note: 'Decorar um texto (memorizar) é aprender de memoria.',
    }),
    s('aislado', 'adjective', {
      definition: 'que está lejos de los demás o separado',
      definitionPt: 'que está longe dos outros ou separado',
      translationPt: 'isolado', english: 'isolated', topics: ['descriptions', 'places'],
      examples: [
        x('El monasterio está ____ en la montaña.', 'aislado', 'O mosteiro fica isolado na montanha.'),
        x('Se siente ____ en la ciudad nueva.', 'aislada', 'Ela se sente isolada na cidade nova.'),
        x('Fueron casos ____.', 'aislados', 'Foram casos isolados.', 'pp'),
      ],
    }),
    s('sobrio', 'adjective', {
      definition: 'sencillo, sin adornos; también, que no ha bebido alcohol',
      definitionPt: 'simples, sem enfeites; também, que não bebeu álcool',
      translationPt: 'sóbrio', english: 'sober, plain', topics: ['descriptions'],
      antonym: ['borracho', 'bêbado'],
      examples: [
        x('Por fuera, el palacio es ____.', 'sobrio', 'Por fora, o palácio é sóbrio.'),
        x('Conduce la única persona ____.', 'sobria', 'Dirige a única pessoa sóbria.'),
        x('Prefiere colores ____.', 'sobrios', 'Prefere cores sóbrias.'),
      ],
    }),
    s('extenso', 'adjective', {
      definition: 'que ocupa mucho espacio o dura mucho',
      definitionPt: 'que ocupa muito espaço ou dura muito',
      translationPt: 'extenso', english: 'extensive, vast', topics: ['descriptions'],
      antonym: ['breve', 'breve'],
      examples: [
        x('Los jardines son muy ____.', 'extensos', 'Os jardins são muito extensos.'),
        x('Escribió una carta ____.', 'extensa', 'Escreveu uma carta extensa.', 'pp'),
        x('Tienen un ____ menú de tapas.', 'extenso', 'Têm um extenso cardápio de petiscos.'),
      ],
    }),
    s('perla', 'noun', {
      definition: 'bola blanca y brillante que se forma dentro de una ostra',
      definitionPt: 'bolinha branca e brilhante que se forma dentro de uma ostra',
      translationPt: 'pérola', english: 'pearl', gender: 'f', topics: ['descriptions', 'nature'],
      examples: [
        x('Lleva un collar de ____.', 'perlas', 'Usa um colar de pérolas.'),
        x('Encontró una ____ en su plato.', 'perla', 'Encontrou uma pérola no prato.', 'pp'),
        x('Llamaban a la ciudad "la ____ del sur".', 'perla', 'Chamavam a cidade de "a pérola do sul".', 'im'),
      ],
    }),
    s('jardinero', 'noun', {
      definition: 'persona que cuida las plantas de un parque o de una casa',
      definitionPt: 'pessoa que cuida das plantas de um parque ou de uma casa',
      translationPt: 'jardineiro', english: 'gardener', gender: 'm', topics: ['work', 'nature'],
      examples: [
        x('El ____ conoce cada rosa.', 'jardinero', 'O jardineiro conhece cada rosa.'),
        x('Trabajan aquí treinta ____.', 'jardineros', 'Trabalham aqui trinta jardineiros.'),
        x('La ____ me regaló un esqueje.', 'jardinera', 'A jardineira me deu uma muda.', 'pp', { wrong: ['periodista', 'dentista', 'cocinera'] }),
      ],
    }),
    s('asombrar', 'verb', {
      definition: 'causar mucha sorpresa',
      definitionPt: 'causar muita surpresa',
      translationPt: 'espantar, assombrar', english: 'to amaze', topics: ['feelings'],
      synonyms: { sorprender: 'surpreender' },
      examples: [
        x('Me ____ tu paciencia.', 'asombra', 'A sua paciência me espanta.'),
        x('El truco ____ al público.', 'asombró', 'O truque espantou o público.', 'pp'),
        x('Nada puede ____ a mi abuelo.', 'asombrar', 'Nada consegue espantar o meu avô.', 'inf'),
      ],
    }),
    s('sombrío', 'adjective', {
      definition: 'con poca luz; también, triste',
      definitionPt: 'com pouca luz; também, triste',
      translationPt: 'sombrio', english: 'gloomy', topics: ['descriptions', 'feelings'],
      antonym: ['luminoso', 'luminoso'],
      examples: [
        x('El pasillo es ____ y fresco.', 'sombrío', 'O corredor é sombrio e fresco.'),
        x('Tenía una mirada ____.', 'sombría', 'Tinha um olhar sombrio.', 'im'),
        x('Fueron años ____ para el reino.', 'sombríos', 'Foram anos sombrios para o reino.', 'pp'),
      ],
    }),
    s('corte', 'noun', {
      definition: 'herida o abertura hecha con algo afilado; también, la familia y los nobles de un rey',
      definitionPt: 'ferida ou abertura feita com algo afiado; também, a família e os nobres de um rei',
      translationPt: 'corte', english: 'cut; royal court', gender: 'm', topics: ['actions', 'people'],
      examples: [
        x('Me hice un ____ en el dedo.', 'corte', 'Fiz um corte no dedo.', 'pp'),
        x('Me gusta tu ____ de pelo.', 'corte', 'Gosto do seu corte de cabelo.'),
        x('Hubo varios ____ de luz.', 'cortes', 'Houve vários cortes de luz.', 'pp'),
      ],
      note: 'El corte é a ferida; la corte é a do rei.',
    }),
    s('minucioso', 'adjective', {
      definition: 'que cuida cada detalle',
      definitionPt: 'que cuida de cada detalhe',
      translationPt: 'minucioso', english: 'meticulous', topics: ['descriptions', 'work'],
      examples: [
        x('Hizo un trabajo ____.', 'minucioso', 'Fez um trabalho minucioso.', 'pp'),
        x('Es ____ hasta para doblar calcetines.', 'minuciosa', 'É minuciosa até para dobrar meias.'),
        x('Los controles son ____.', 'minuciosos', 'Os controles são minuciosos.'),
      ],
    }),
    s('sublime', 'adjective', {
      definition: 'tan bello que emociona',
      definitionPt: 'tão belo que emociona',
      translationPt: 'sublime', english: 'sublime', topics: ['descriptions'],
      examples: [
        x('La vista al amanecer es ____.', 'sublime', 'A vista ao amanhecer é sublime.'),
        x('Cantó de forma ____.', 'sublime', 'Cantou de forma sublime.', 'pp'),
        x('Escribió versos ____ sobre el agua.', 'sublimes', 'Escreveu versos sublimes sobre a água.', 'pp'),
      ],
    }),
    s('rendición', 'noun', {
      definition: 'momento en que un ejército deja de luchar',
      definitionPt: 'momento em que um exército para de lutar',
      translationPt: 'rendição', english: 'surrender', gender: 'f', topics: ['actions'],
      examples: [
        x('Firmaron la ____ en enero.', 'rendición', 'Assinaram a rendição em janeiro.', 'pp'),
        x('El rey aceptó la ____ de la ciudad.', 'rendición', 'O rei aceitou a rendição da cidade.', 'pp'),
        x('Tras la ____, abrió las puertas.', 'rendición', 'Depois da rendição, abriu as portas.', 'pp'),
      ],
    }),
    s('derrumbe', 'noun', {
      definition: 'caída de una pared, un techo o tierra',
      definitionPt: 'queda de uma parede, um teto ou terra',
      translationPt: 'desabamento', english: 'collapse, landslide', gender: 'm', topics: ['actions'],
      examples: [
        x('La lluvia provocó un ____.', 'derrumbe', 'A chuva provocou um desabamento.', 'pp'),
        x('Evitaron el ____ de la torre.', 'derrumbe', 'Evitaram o desabamento da torre.', 'pp'),
        x('La carretera está cortada por un ____.', 'derrumbe', 'A estrada está interditada por um desabamento.'),
      ],
    }),
    s('majestuoso', 'adjective', {
      definition: 'que impresiona por su grandeza, como un rey',
      definitionPt: 'que impressiona pela grandeza, como um rei',
      translationPt: 'majestoso', english: 'majestic', topics: ['descriptions'],
      examples: [
        x('La sierra se ve ____ al fondo.', 'majestuosa', 'A serra se vê majestosa ao fundo.'),
        x('Un águila ____ cruzó el valle.', 'majestuosa', 'Uma águia majestosa cruzou o vale.', 'pp'),
        x('Son árboles ____ de quinientos años.', 'majestuosos', 'São árvores majestosas de quinhentos anos.'),
      ],
    }),
    s('mosaico', 'noun', {
      definition: 'dibujo hecho con piezas pequeñas de colores',
      definitionPt: 'desenho feito com pecinhas coloridas',
      translationPt: 'mosaico', english: 'mosaic', gender: 'm', topics: ['hobbies', 'descriptions'],
      examples: [
        x('El suelo es un ____ de estrellas.', 'mosaico', 'O chão é um mosaico de estrelas.'),
        x('Faltan tres piezas del ____.', 'mosaico', 'Faltam três peças do mosaico.'),
        x('Hicimos un ____ con platos rotos.', 'mosaico', 'Fizemos um mosaico com pratos quebrados.', 'pp'),
      ],
    }),
  ],
  ...granadaTalk,
}
