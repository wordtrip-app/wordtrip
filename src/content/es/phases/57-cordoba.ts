import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { cordobaTalk } from '../phrases/b2-cordoba.ts'

// City 57: Córdoba. Three cultures in one city: coexistence, faith and patios.

const s = spanishSense('B2')

export const phase57: Phase = {
  id: 'es:b2:07',
  number: 57,
  cefr: 'B2',
  city: 'Córdoba',
  region: 'Espanha',
  arrival: 'Dentro da mesquita há uma floresta de arcos vermelhos e brancos, e no meio dela uma catedral. Por séculos, muçulmanos, judeus e cristãos dividiram estas ruas estreitas. Em maio, os pátios se enchem de vasos de flores.',
  senses: [
    s('convivencia', 'noun', {
      definition: 'vida en común de personas diferentes',
      definitionPt: 'vida em comum de pessoas diferentes',
      translationPt: 'convivência', english: 'coexistence, living together', gender: 'f', topics: ['people', 'home'],
      examples: [
        x('La ____ no siempre fue fácil.', 'convivencia', 'A convivência nem sempre foi fácil.', 'pp'),
        x('Las normas de ____ están en la puerta.', 'convivencia', 'As regras de convivência estão na porta.'),
        x('Diez años de ____ lo cambian todo.', 'convivencia', 'Dez anos de convivência mudam tudo.'),
      ],
    }),
    s('tolerancia', 'noun', {
      definition: 'respeto por ideas distintas de las tuyas',
      definitionPt: 'respeito por ideias diferentes das suas',
      translationPt: 'tolerância', english: 'tolerance', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x('La ____ se aprende en la mesa.', 'tolerancia', 'A tolerância se aprende à mesa.'),
        x('Tengo poca ____ al ruido.', 'tolerancia', 'Tenho pouca tolerância ao barulho.'),
        x('Pidieron más ____ entre vecinos.', 'tolerancia', 'Pediram mais tolerância entre vizinhos.', 'pp'),
      ],
    }),
    s('diversidad', 'noun', {
      definition: 'cuando hay muchas cosas o personas distintas',
      definitionPt: 'quando há muitas coisas ou pessoas diferentes',
      translationPt: 'diversidade', english: 'diversity', gender: 'f', topics: ['descriptions', 'people'],
      synonyms: { variedad: 'variedade' },
      examples: [
        x('La ____ de flores sorprende.', 'diversidad', 'A diversidade de flores surpreende.'),
        x('Esta escuela celebra la ____.', 'diversidad', 'Esta escola celebra a diversidade.'),
        x('Es un barrio de gran ____.', 'diversidad', 'É um bairro de grande diversidade.'),
      ],
    }),
    s('árabe', 'adjective', {
      definition: 'de los pueblos que hablan la lengua del Corán',
      definitionPt: 'dos povos que falam a língua do Corão',
      translationPt: 'árabe', english: 'Arab, Arabic', topics: ['people', 'communication'],
      examples: [
        x('Azúcar es una palabra de origen ____.', 'árabe', 'Açúcar é uma palavra de origem árabe.'),
        x('Los baños ____ están junto al río.', 'árabes', 'Os banhos árabes ficam junto ao rio.'),
        x('Estudia poesía ____ en Córdoba.', 'árabe', 'Estuda poesia árabe em Córdoba.'),
      ],
    }),
    s('prejuicio', 'noun', {
      definition: 'mala opinión sobre alguien antes de conocerlo',
      definitionPt: 'opinião ruim sobre alguém antes de conhecê-lo',
      translationPt: 'preconceito', english: 'prejudice', gender: 'm', topics: ['people', 'feelings'],
      examples: [
        x('Viajar cura muchos ____.', 'prejuicios', 'Viajar cura muitos preconceitos.'),
        x('Tenía un ____ contra la gente del norte.', 'prejuicio', 'Tinha um preconceito contra as pessoas do norte.', 'im'),
        x('Escucha sin ____.', 'prejuicios', 'Escute sem preconceitos.', 'i'),
      ],
      note: 'Falso amigo: o prejuízo de dinheiro é la pérdida ou el perjuicio.',
    }),
    s('discriminación', 'noun', {
      definition: 'trato injusto por el origen, el sexo o la religión',
      definitionPt: 'tratamento injusto por origem, sexo ou religião',
      translationPt: 'discriminação', english: 'discrimination', gender: 'f', topics: ['people'],
      examples: [
        x('La ley prohíbe la ____.', 'discriminación', 'A lei proíbe a discriminação.'),
        x('Sufrió ____ por su acento.', 'discriminación', 'Sofreu discriminação por causa do sotaque.', 'pp'),
        x('Lucharon contra la ____ en el trabajo.', 'discriminación', 'Lutaram contra a discriminação no trabalho.', 'pp'),
      ],
    }),
    s('minoría', 'noun', {
      definition: 'grupo pequeño dentro de otro más grande',
      definitionPt: 'grupo pequeno dentro de outro maior',
      translationPt: 'minoria', english: 'minority', gender: 'f', topics: ['people'],
      antonym: ['mayoría', 'maioria'],
      examples: [
        x('Protegen los derechos de las ____.', 'minorías', 'Protegem os direitos das minorias.'),
        x('Solo una ____ votó en contra.', 'minoría', 'Só uma minoria votou contra.', 'pp'),
        x('Los zurdos somos una ____.', 'minoría', 'Nós, canhotos, somos uma minoria.'),
      ],
    }),
    s('mayoría', 'noun', {
      definition: 'más de la mitad de un grupo',
      definitionPt: 'mais da metade de um grupo',
      translationPt: 'maioria', english: 'majority', gender: 'f', topics: ['people', 'descriptions'],
      antonym: ['minoría', 'minoria'],
      examples: [
        x('La ____ de los patios son privados.', 'mayoría', 'A maioria dos pátios é particular.'),
        x('Ganaron por ____.', 'mayoría', 'Ganharam por maioria.', 'pp'),
        x('La ____ prefiere venir en mayo.', 'mayoría', 'A maioria prefere vir em maio.'),
      ],
    }),
    s('comunidad', 'noun', {
      definition: 'grupo de personas que viven juntas o comparten algo',
      definitionPt: 'grupo de pessoas que vivem juntas ou compartilham algo',
      translationPt: 'comunidade', english: 'community', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ judía vivía en este barrio.', 'comunidad', 'A comunidade judaica vivia neste bairro.', 'im'),
        x('Toda la ____ riega las macetas.', 'comunidad', 'Toda a comunidade rega os vasos.'),
        x('Hay reunión de la ____ de vecinos.', 'comunidad', 'Há reunião do condomínio.'),
      ],
    }),
    s('tradicionalmente', 'adverb', {
      definition: 'según la costumbre de siempre',
      definitionPt: 'segundo o costume de sempre',
      translationPt: 'tradicionalmente', english: 'traditionally', topics: ['time'],
      examples: [
        x('____, el patio lo cuida la abuela.', 'Tradicionalmente', 'Tradicionalmente, quem cuida do pátio é a avó.'),
        x('____, se come salmorejo en verano.', 'Tradicionalmente', 'Tradicionalmente, come-se salmorejo no verão.'),
        x('Se casaron ____, con banda y todo.', 'tradicionalmente', 'Casaram-se tradicionalmente, com banda e tudo.', 'pp'),
      ],
    }),
    s('originalmente', 'adverb', {
      definition: 'al principio, cuando empezó',
      definitionPt: 'no princípio, quando começou',
      translationPt: 'originalmente', english: 'originally', topics: ['time'],
      examples: [
        x('____ era un templo romano.', 'Originalmente', 'Originalmente era um templo romano.', 'im'),
        x('El plato es, ____, de pastores.', 'originalmente', 'O prato é, originalmente, de pastores.'),
        x('La puerta estaba ____ al norte.', 'originalmente', 'A porta ficava originalmente ao norte.', 'im'),
      ],
    }),
    s('tolerar', 'verb', {
      definition: 'aceptar algo que no te gusta',
      definitionPt: 'aceitar algo de que você não gosta',
      translationPt: 'tolerar', english: 'to tolerate', topics: ['feelings', 'people'],
      synonyms: { aguantar: 'aguentar' },
      examples: [
        x('No ____ la mentira.', 'tolero', 'Não tolero a mentira.'),
        x('Mi estómago no ____ el picante.', 'tolera', 'Meu estômago não tolera pimenta.'),
        x('____ otras religiones a cambio de impuestos.', 'Toleraban', 'Toleravam outras religiões em troca de impostos.', 'im'),
      ],
    }),
    s('integrarse', 'verb', {
      definition: 'entrar a formar parte de un grupo',
      definitionPt: 'passar a fazer parte de um grupo',
      translationPt: 'integrar-se', english: 'to integrate, to fit in', topics: ['people'],
      examples: [
        x('Se ____ en el barrio en un mes.', 'integró', 'Integrou-se ao bairro em um mês.', 'pp'),
        x('Le costó ____ en la clase.', 'integrarse', 'Foi difícil para ele se integrar à turma.', 'inf'),
        x('Las familias nuevas se ____ en la fiesta.', 'integran', 'As famílias novas se integram à festa.'),
      ],
    }),
    s('rezo', 'noun', {
      definition: 'palabras que se dicen a Dios',
      definitionPt: 'palavras que se dizem a Deus',
      translationPt: 'reza, oração', english: 'prayer', gender: 'm', topics: ['people'],
      synonyms: { oración: 'oração' },
      examples: [
        x('Se oía el ____ desde la torre.', 'rezo', 'Ouvia-se a oração da torre.', 'im'),
        x('Los ____ marcaban las horas del día.', 'rezos', 'As orações marcavam as horas do dia.', 'im'),
        x('Interrumpió el ____ para contestar el teléfono.', 'rezo', 'Interrompeu a reza para atender o telefone.', 'pp'),
      ],
    }),
    s('profeta', 'noun', {
      definition: 'persona que habla en nombre de Dios o anuncia el futuro',
      definitionPt: 'pessoa que fala em nome de Deus ou anuncia o futuro',
      translationPt: 'profeta', english: 'prophet', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ habló al pueblo.', 'profeta', 'O profeta falou ao povo.', 'pp'),
        x('Nadie es ____ en su tierra.', 'profeta', 'Santo de casa não faz milagre.'),
        x('Los ____ aparecen en los tres libros sagrados.', 'profetas', 'Os profetas aparecem nos três livros sagrados.'),
      ],
    }),
    s('filósofo', 'noun', {
      definition: 'persona que estudia las grandes preguntas de la vida',
      definitionPt: 'pessoa que estuda as grandes perguntas da vida',
      translationPt: 'filósofo', english: 'philosopher', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Este ____ nació en Córdoba.', 'filósofo', 'Este filósofo nasceu em Córdoba.', 'pp'),
        x('Después de dos vinos todos somos ____.', 'filósofos', 'Depois de dois vinhos todos somos filósofos.'),
        x('La estatua del ____ tiene los pies brillantes.', 'filósofo', 'A estátua do filósofo tem os pés brilhantes.'),
      ],
    }),
    s('sabio', 'adjective', {
      definition: 'que sabe mucho y da buenos consejos',
      definitionPt: 'que sabe muito e dá bons conselhos',
      translationPt: 'sábio', english: 'wise', topics: ['people'],
      antonym: ['ignorante', 'ignorante'],
      examples: [
        x('Mi abuela es la más ____ de la casa.', 'sabia', 'Minha avó é a mais sábia da casa.'),
        x('Fue una decisión ____.', 'sabia', 'Foi uma decisão sábia.', 'pp'),
        x('Los reyes consultaban a los hombres ____.', 'sabios', 'Os reis consultavam os homens sábios.', 'im'),
      ],
    }),
    s('sabiduría', 'noun', {
      definition: 'conocimiento profundo que da la vida o el estudio',
      definitionPt: 'conhecimento profundo que a vida ou o estudo dá',
      translationPt: 'sabedoria', english: 'wisdom', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ llega con las canas.', 'sabiduría', 'A sabedoria chega com os cabelos brancos.'),
        x('Hay ____ en los refranes.', 'sabiduría', 'Há sabedoria nos provérbios.'),
        x('Admiro la ____ de esta mujer.', 'sabiduría', 'Admiro a sabedoria desta mulher.'),
      ],
    }),
    s('fachada', 'noun', {
      definition: 'parte de fuera de un edificio que da a la calle',
      definitionPt: 'parte de fora de um prédio que dá para a rua',
      translationPt: 'fachada', english: 'facade', gender: 'f', topics: ['places', 'home'],
      examples: [
        x('La ____ es blanca y el patio, azul.', 'fachada', 'A fachada é branca, e o pátio, azul.'),
        x('Pintan las ____ cada primavera.', 'fachadas', 'Pintam as fachadas toda primavera.'),
        x('Su alegría es pura ____.', 'fachada', 'A alegria dele é pura fachada.'),
      ],
    }),
    s('reja', 'noun', {
      definition: 'barras de hierro que protegen una ventana',
      definitionPt: 'barras de ferro que protegem uma janela',
      translationPt: 'grade', english: 'window grille', gender: 'f', topics: ['home'],
      examples: [
        x('Los novios hablaban a través de la ____.', 'reja', 'Os namorados conversavam pela grade.', 'im'),
        x('Pusieron ____ en la planta baja.', 'rejas', 'Colocaram grades no térreo.', 'pp'),
        x('Una planta trepa por la ____.', 'reja', 'Uma planta sobe pela grade.'),
      ],
    }),
    s('riego', 'noun', {
      definition: 'acción de echar agua a las plantas',
      definitionPt: 'ação de jogar água nas plantas',
      translationPt: 'rega, irrigação', english: 'watering, irrigation', gender: 'm', topics: ['nature', 'home'],
      examples: [
        x('El ____ es al atardecer.', 'riego', 'A rega é ao entardecer.'),
        x('Los musulmanes mejoraron el ____ de los campos.', 'riego', 'Os muçulmanos melhoraram a irrigação dos campos.', 'pp'),
        x('Se rompió el sistema de ____.', 'riego', 'O sistema de irrigação quebrou.', 'pp'),
      ],
    }),
    s('florecer', 'verb', {
      definition: 'echar flores; también, ir muy bien',
      definitionPt: 'dar flores; também, ir muito bem',
      translationPt: 'florescer', english: 'to bloom, to flourish', topics: ['nature', 'descriptions'],
      examples: [
        x('Los rosales ____ en abril.', 'florecen', 'As roseiras florescem em abril.'),
        x('La ciencia ____ en esta ciudad.', 'floreció', 'A ciência floresceu nesta cidade.', 'pp'),
        x('El almendro va a ____ pronto.', 'florecer', 'A amendoeira vai florescer logo.', 'inf'),
      ],
    }),
    s('esplendor', 'noun', {
      definition: 'momento de mayor belleza o poder',
      definitionPt: 'momento de maior beleza ou poder',
      translationPt: 'esplendor', english: 'splendor', gender: 'm', topics: ['descriptions', 'time'],
      antonym: ['decadencia', 'decadência'],
      examples: [
        x('Vimos el patio en todo su ____.', 'esplendor', 'Vimos o pátio em todo o seu esplendor.', 'pp'),
        x('El ____ de la ciudad duró un siglo.', 'esplendor', 'O esplendor da cidade durou um século.', 'pp'),
        x('Los frescos conservan su ____.', 'esplendor', 'Os afrescos conservam o seu esplendor.'),
      ],
    }),
    s('decadencia', 'noun', {
      definition: 'tiempo en que algo pierde fuerza o belleza',
      definitionPt: 'tempo em que algo perde força ou beleza',
      translationPt: 'decadência', english: 'decline, decadence', gender: 'f', topics: ['descriptions', 'time'],
      antonym: ['esplendor', 'esplendor'],
      examples: [
        x('La guerra trajo la ____.', 'decadencia', 'A guerra trouxe a decadência.', 'pp'),
        x('El barrio vivió años de ____.', 'decadencia', 'O bairro viveu anos de decadência.', 'pp'),
        x('Hay belleza en la ____.', 'decadencia', 'Há beleza na decadência.'),
      ],
    }),
    s('conversión', 'noun', {
      definition: 'cambio de una cosa en otra, o de religión',
      definitionPt: 'mudança de uma coisa em outra, ou de religião',
      translationPt: 'conversão', english: 'conversion', gender: 'f', topics: ['people', 'descriptions'],
      examples: [
        x('La ____ fue obligatoria para muchos.', 'conversión', 'A conversão foi obrigatória para muitos.', 'pp'),
        x('Hice mal la ____ de euros a reales.', 'conversión', 'Fiz errado a conversão de euros para reais.', 'pp'),
        x('Contó su ____ en un libro.', 'conversión', 'Contou a sua conversão num livro.', 'pp'),
      ],
    }),
    s('persuadir', 'verb', {
      definition: 'lograr que alguien haga o crea algo',
      definitionPt: 'conseguir que alguém faça ou acredite em algo',
      translationPt: 'persuadir', english: 'to persuade', topics: ['communication'],
      synonyms: { convencer: 'convencer' },
      examples: [
        x('Me ____ para quedarme a cenar.', 'persuadió', 'Ele me persuadiu a ficar para jantar.', 'pp'),
        x('Es difícil ____ a un gato.', 'persuadir', 'É difícil persuadir um gato.', 'inf'),
        x('Tus razones no me ____.', 'persuaden', 'As suas razões não me persuadem.'),
      ],
    }),
    s('diálogo', 'noun', {
      definition: 'conversación entre dos o más personas',
      definitionPt: 'conversa entre duas ou mais pessoas',
      translationPt: 'diálogo', english: 'dialogue', gender: 'm', topics: ['communication'],
      synonyms: { conversación: 'conversa' },
      examples: [
        x('El ____ evitó la pelea.', 'diálogo', 'O diálogo evitou a briga.', 'pp'),
        x('Los ____ de la película son geniales.', 'diálogos', 'Os diálogos do filme são geniais.'),
        x('Abrieron un ____ entre las dos iglesias.', 'diálogo', 'Abriram um diálogo entre as duas igrejas.', 'pp'),
      ],
    }),
    s('unión', 'noun', {
      definition: 'acción de juntar cosas o personas',
      definitionPt: 'ação de juntar coisas ou pessoas',
      translationPt: 'união', english: 'union', gender: 'f', topics: ['people'],
      antonym: ['separación', 'separação'],
      examples: [
        x('La ____ hace la fuerza.', 'unión', 'A união faz a força.'),
        x('Celebraron la ____ de los dos reinos.', 'unión', 'Celebraram a união dos dois reinos.', 'pp'),
        x('Es socio de una ____ de artesanos.', 'unión', 'É sócio de uma união de artesãos.'),
      ],
    }),
    s('cultura', 'noun', {
      definition: 'arte, ideas y costumbres de un pueblo',
      definitionPt: 'arte, ideias e costumes de um povo',
      translationPt: 'cultura', english: 'culture', gender: 'f', topics: ['people', 'hobbies'],
      examples: [
        x('Tres ____ dejaron su huella aquí.', 'culturas', 'Três culturas deixaram a sua marca aqui.', 'pp'),
        x('La comida también es ____.', 'cultura', 'A comida também é cultura.'),
        x('Es una mujer de gran ____.', 'cultura', 'É uma mulher de grande cultura.'),
      ],
    }),
    s('moral', 'noun', {
      definition: 'ideas sobre lo que está bien y mal; también, ánimo',
      definitionPt: 'ideias sobre o que é certo e errado; também, ânimo',
      translationPt: 'moral', english: 'morals; morale', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x('La ____ cambia con los siglos.', 'moral', 'A moral muda com os séculos.'),
        x('El equipo tiene la ____ alta.', 'moral', 'A equipe está com o moral alto.'),
        x('¿Quién eres tú para darme lecciones de ____?', 'moral', 'Quem é você para me dar lições de moral?'),
      ],
    }),
    s('vínculo', 'noun', {
      definition: 'lo que une a dos personas o cosas',
      definitionPt: 'o que une duas pessoas ou coisas',
      translationPt: 'vínculo, laço', english: 'bond, link', gender: 'm', topics: ['people', 'feelings'],
      synonyms: { lazo: 'laço' },
      examples: [
        x('Hay un ____ fuerte entre las hermanas.', 'vínculo', 'Há um laço forte entre as irmãs.'),
        x('Los ____ con Damasco eran estrechos.', 'vínculos', 'Os vínculos com Damasco eram estreitos.', 'im'),
        x('Perdió todo ____ con su pueblo.', 'vínculo', 'Perdeu todo vínculo com o seu vilarejo.', 'pp'),
      ],
    }),
    s('cruzada', 'noun', {
      definition: 'guerra religiosa de la Edad Media; también, campaña',
      definitionPt: 'guerra religiosa da Idade Média; também, campanha',
      translationPt: 'cruzada', english: 'crusade', gender: 'f', topics: ['time'],
      examples: [
        x('Un rey inglés pasó camino de la ____.', 'cruzada', 'Um rei inglês passou a caminho da cruzada.', 'pp'),
        x('Mi vecina lidera una ____ contra el ruido.', 'cruzada', 'Minha vizinha lidera uma cruzada contra o barulho.'),
        x('Las ____ duraron dos siglos.', 'cruzadas', 'As cruzadas duraram dois séculos.', 'pp'),
      ],
    }),
    s('predicar', 'verb', {
      definition: 'hablar en público de una religión',
      definitionPt: 'falar em público de uma religião',
      translationPt: 'pregar', english: 'to preach', topics: ['communication', 'people'],
      examples: [
        x('____ en la plaza cada viernes.', 'Predicaba', 'Pregava na praça toda sexta.', 'im'),
        x('____ con el ejemplo.', 'Predica', 'Pregue com o exemplo.', 'i'),
        x('No vengo a ____, vengo a escuchar.', 'predicar', 'Não vim pregar, vim escutar.', 'inf'),
      ],
    }),
    s('bendito', 'adjective', {
      definition: 'que ha recibido la protección de Dios',
      definitionPt: 'que recebeu a proteção de Deus',
      translationPt: 'bendito, bento', english: 'blessed, holy', topics: ['people'],
      antonym: ['maldito', 'maldito'],
      examples: [
        x('¡____ aire acondicionado!', 'Bendito', 'Bendito ar-condicionado!'),
        x('Hay agua ____ en la entrada.', 'bendita', 'Há água benta na entrada.'),
        x('____ sean los que riegan en agosto.', 'Benditos', 'Benditos sejam os que regam em agosto.', 's'),
      ],
    }),
    s('piedad', 'noun', {
      definition: 'compasión por quien sufre',
      definitionPt: 'compaixão por quem sofre',
      translationPt: 'piedade', english: 'pity, mercy', gender: 'f', topics: ['feelings'],
      synonyms: { compasión: 'compaixão' }, antonym: ['crueldad', 'crueldade'],
      examples: [
        x('Ten ____ de mis pies: descansemos.', 'piedad', 'Tenha piedade dos meus pés: vamos descansar.', 'i'),
        x('El sol de agosto no tiene ____.', 'piedad', 'O sol de agosto não tem piedade.'),
        x('La miró sin ____.', 'piedad', 'Olhou para ela sem piedade.', 'pp'),
      ],
    }),
    s('fraternidad', 'noun', {
      definition: 'cariño y ayuda entre iguales, como hermanos',
      definitionPt: 'carinho e ajuda entre iguais, como irmãos',
      translationPt: 'fraternidade', english: 'brotherhood, fraternity', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x('Cantaron un himno a la ____.', 'fraternidad', 'Cantaram um hino à fraternidade.', 'pp'),
        x('Libertad, igualdad y ____.', 'fraternidad', 'Liberdade, igualdade e fraternidade.'),
        x('Hay ____ entre los músicos.', 'fraternidad', 'Há fraternidade entre os músicos.'),
      ],
    }),
    s('hermandad', 'noun', {
      definition: 'grupo de personas unidas por la fe o un fin',
      definitionPt: 'grupo de pessoas unidas pela fé ou por um fim',
      translationPt: 'irmandade', english: 'brotherhood (association)', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ saca la imagen a la calle.', 'hermandad', 'A irmandade leva a imagem para a rua.'),
        x('Mi padre pertenece a una ____.', 'hermandad', 'Meu pai pertence a uma irmandade.'),
        x('Las ____ ensayan todo el año.', 'hermandades', 'As irmandades ensaiam o ano todo.'),
      ],
    }),
    s('entendimiento', 'noun', {
      definition: 'capacidad de comprender; también, acuerdo',
      definitionPt: 'capacidade de compreender; também, acordo',
      translationPt: 'entendimento', english: 'understanding', gender: 'm', topics: ['communication'],
      synonyms: { acuerdo: 'acordo' },
      examples: [
        x('Llegaron a un ____.', 'entendimiento', 'Chegaram a um entendimento.', 'pp'),
        x('Eso supera mi ____.', 'entendimiento', 'Isso está além do meu entendimento.'),
        x('El ____ entre pueblos empieza en el mercado.', 'entendimiento', 'O entendimento entre os povos começa no mercado.'),
      ],
    }),
    s('mutuo', 'adjective', {
      definition: 'que es igual de un lado y del otro',
      definitionPt: 'que é igual de um lado e do outro',
      translationPt: 'mútuo', english: 'mutual', topics: ['people'],
      examples: [
        x('El respeto es ____.', 'mutuo', 'O respeito é mútuo.'),
        x('Se separaron de ____ acuerdo.', 'mutuo', 'Separaram-se de comum acordo.', 'pp'),
        x('Hay una admiración ____ entre ellos.', 'mutua', 'Há uma admiração mútua entre eles.'),
      ],
    }),
    s('mutuamente', 'adverb', {
      definition: 'el uno al otro',
      definitionPt: 'um ao outro',
      translationPt: 'mutuamente', english: 'mutually, each other', topics: ['people'],
      examples: [
        x('Se ayudan ____ con las macetas.', 'mutuamente', 'Eles se ajudam mutuamente com os vasos.'),
        x('Se culpan ____.', 'mutuamente', 'Culpam-se mutuamente.'),
        x('Las dos culturas se enriquecieron ____.', 'mutuamente', 'As duas culturas se enriqueceram mutuamente.', 'pp'),
      ],
    }),
    s('fanático', 'adjective', {
      definition: 'que defiende una idea sin aceptar otras; también, muy aficionado',
      definitionPt: 'que defende uma ideia sem aceitar outras; também, muito fã',
      translationPt: 'fanático', english: 'fanatical; fan', topics: ['people'],
      examples: [
        x('Soy ____ de las aceitunas.', 'fanática', 'Sou fanática por azeitonas.'),
        x('Un rey ____ quemó los libros.', 'fanático', 'Um rei fanático queimou os livros.', 'pp'),
        x('Los grupos ____ rechazan el diálogo.', 'fanáticos', 'Os grupos fanáticos rejeitam o diálogo.'),
      ],
    }),
    s('nacionalidad', 'noun', {
      definition: 'país al que pertenece una persona',
      definitionPt: 'país a que uma pessoa pertence',
      translationPt: 'nacionalidade', english: 'nationality', gender: 'f', topics: ['people'],
      examples: [
        x('¿Cuál es su ____?', 'nacionalidad', 'Qual é a sua nacionalidade?'),
        x('Tiene doble ____.', 'nacionalidad', 'Tem dupla nacionalidade.'),
        x('Hay treinta ____ en este colegio.', 'nacionalidades', 'Há trinta nacionalidades neste colégio.'),
      ],
    }),
    s('respetable', 'adjective', {
      definition: 'que merece respeto; también, bastante grande',
      definitionPt: 'que merece respeito; também, bastante grande',
      translationPt: 'respeitável', english: 'respectable; considerable', topics: ['people', 'descriptions'],
      examples: [
        x('Es una opinión ____.', 'respetable', 'É uma opinião respeitável.'),
        x('Tiene una edad ____.', 'respetable', 'Tem uma idade respeitável.'),
        x('Eran comerciantes ____.', 'respetables', 'Eram comerciantes respeitáveis.', 'im'),
      ],
    }),
    s('sermón', 'noun', {
      definition: 'discurso de un cura; también, regaño largo',
      definitionPt: 'discurso de um padre; também, bronca comprida',
      translationPt: 'sermão', english: 'sermon; lecture', gender: 'm', topics: ['communication', 'people'],
      examples: [
        x('El ____ duró una hora.', 'sermón', 'O sermão durou uma hora.', 'pp'),
        x('Mamá, ahórrame el ____.', 'sermón', 'Mãe, me poupe do sermão.', 'i'),
        x('Los ____ de mi abuela eran cortos.', 'sermones', 'Os sermões da minha avó eram curtos.', 'im'),
      ],
    }),
    s('mezquita', 'noun', {
      definition: 'templo de los musulmanes',
      definitionPt: 'templo dos muçulmanos',
      translationPt: 'mesquita', english: 'mosque', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ tiene más de ochocientas columnas.', 'mezquita', 'A mesquita tem mais de oitocentas colunas.'),
        x('Hay una catedral dentro de la ____.', 'mezquita', 'Há uma catedral dentro da mesquita.'),
        x('En las ____ se entra descalzo.', 'mezquitas', 'Nas mesquitas se entra descalço.'),
      ],
    }),
    s('maceta', 'noun', {
      definition: 'recipiente donde se cultivan plantas',
      definitionPt: 'recipiente onde se cultivam plantas',
      translationPt: 'vaso (de planta)', english: 'flowerpot', gender: 'f', topics: ['home', 'nature'],
      examples: [
        x('Hay cien ____ en la pared.', 'macetas', 'Há cem vasos na parede.'),
        x('Se me cayó una ____ al patio.', 'maceta', 'Deixei cair um vaso no pátio.', 'pp'),
        x('Pinta las ____ de azul.', 'macetas', 'Pinte os vasos de azul.', 'i'),
      ],
      note: 'Não confunda: vaso em espanhol é o copo de beber.',
    }),
    s('fragancia', 'noun', {
      definition: 'olor suave y agradable',
      definitionPt: 'cheiro suave e agradável',
      translationPt: 'fragrância', english: 'fragrance', gender: 'f', topics: ['descriptions', 'nature'],
      synonyms: { aroma: 'aroma' },
      examples: [
        x('La ____ del jazmín sale de noche.', 'fragancia', 'A fragrância do jasmim sai à noite.'),
        x('Esta ____ me recuerda a mi abuela.', 'fragancia', 'Esta fragrância me lembra a minha avó.'),
        x('Venden ____ en frascos diminutos.', 'fragancias', 'Vendem fragrâncias em frascos minúsculos.'),
      ],
    }),
    s('perfumado', 'adjective', {
      definition: 'que huele bien',
      definitionPt: 'que cheira bem',
      translationPt: 'perfumado', english: 'scented', topics: ['descriptions'],
      examples: [
        x('Dormimos en un patio ____.', 'perfumado', 'Dormimos num pátio perfumado.', 'pp'),
        x('Me escribió una carta ____.', 'perfumada', 'Ele me escreveu uma carta perfumada.', 'pp'),
        x('Las noches de mayo son ____.', 'perfumadas', 'As noites de maio são perfumadas.'),
      ],
    }),
    s('coexistir', 'verb', {
      definition: 'existir a la vez y en el mismo lugar',
      definitionPt: 'existir ao mesmo tempo e no mesmo lugar',
      translationPt: 'coexistir', english: 'to coexist', topics: ['people', 'time'],
      examples: [
        x('Aquí ____ arcos y campanas.', 'coexisten', 'Aqui coexistem arcos e sinos.'),
        x('Tres religiones ____ durante siglos.', 'coexistieron', 'Três religiões coexistiram durante séculos.', 'pp'),
        x('¿Pueden ____ un perro y un gato?', 'coexistir', 'Podem coexistir um cachorro e um gato?', 'inf'),
      ],
    }),
    s('herejía', 'noun', {
      definition: 'idea contraria a lo que manda una religión',
      definitionPt: 'ideia contrária ao que manda uma religião',
      translationPt: 'heresia', english: 'heresy', gender: 'f', topics: ['people'],
      examples: [
        x('Lo acusaron de ____.', 'herejía', 'Acusaram-no de heresia.', 'pp'),
        x('Ponerle nata al salmorejo es una ____.', 'herejía', 'Pôr creme de leite no salmorejo é uma heresia.'),
        x('Quemaban los libros por ____.', 'herejía', 'Queimavam os livros por heresia.', 'im'),
      ],
    }),
  ],
  ...cordobaTalk,
}
