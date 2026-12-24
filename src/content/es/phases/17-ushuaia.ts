import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 17: Ushuaia. The end of the world and its old prison: cold, limits, crimes and escapes.

const s = spanishSense('A2')

export const phase17: Phase = {
  id: 'es:a2:05',
  number: 17,
  cefr: 'A2',
  city: 'Ushuaia',
  region: 'Argentina',
  arrival: 'A placa diz "fin del mundo" e a estrada acaba ali mesmo, entre montanhas nevadas e o canal Beagle. O presídio antigo virou museu, e cada cela guarda uma história: hoje você conta casos de frio, fuga e coragem.',
  senses: [
    s('alcanzar', 'verb', {
      definition: 'llegar hasta algo o alguien',
      definitionPt: 'chegar até algo ou alguém',
      translationPt: 'alcançar', english: 'to reach', topics: ['actions'],
      examples: [
        x('El barco ____ la isla al amanecer.', 'alcanzó', 'O barco alcançou a ilha ao amanhecer.', 'pp'),
        x('No ____ la caja de arriba.', 'alcanzo', 'Não alcanço a caixa de cima.'),
        x('La nieve ____ un metro en julio.', 'alcanza', 'A neve alcança um metro em julho.'),
      ],
      note: 'Na América Latina, alcanza também é "é suficiente": el dinero no alcanza.',
    }),
    s('abandonar', 'verb', {
      definition: 'dejar un lugar o a alguien para siempre',
      definitionPt: 'deixar um lugar ou alguém para sempre',
      translationPt: 'abandonar', english: 'to abandon', topics: ['actions'],
      examples: [
        x('Los marineros ____ el barco.', 'abandonaron', 'Os marinheiros abandonaram o navio.', 'pp'),
        x('Nunca ____ a mis amigos.', 'abandonaré', 'Nunca abandonarei meus amigos.', 'f'),
        x('La gente ____ el pueblo en invierno.', 'abandona', 'As pessoas abandonam o povoado no inverno.'),
      ],
    }),
    s('sufrir', 'verb', {
      definition: 'sentir dolor o tener un problema grave',
      definitionPt: 'sentir dor ou ter um problema grave',
      translationPt: 'sofrer', english: 'to suffer', topics: ['health', 'feelings'],
      examples: [
        x('Los presos ____ mucho frío.', 'sufrían', 'Os presos sofriam muito frio.', 'im'),
        x('Mi abuela ____ de la espalda.', 'sufre', 'Minha avó sofre das costas.'),
        x('Yo ____ con cada partido.', 'sufro', 'Eu sofro a cada jogo.'),
      ],
    }),
    s('continuar', 'verb', {
      definition: 'no parar, hacer lo mismo por más tiempo',
      definitionPt: 'não parar, fazer o mesmo por mais tempo',
      translationPt: 'continuar', english: 'to continue', topics: ['actions'],
      synonyms: { seguir: 'seguir' }, antonym: ['parar', 'parar'],
      examples: [
        x('La ruta ____ hasta la bahía.', 'continúa', 'A estrada continua até a baía.'),
        x('Nosotros ____ a pie.', 'continuamos', 'Nós continuamos a pé.'),
        x('La tormenta ____ toda la noche.', 'continuó', 'A tempestade continuou a noite toda.', 'pp'),
      ],
      note: 'Repare no acento: continúo, continúas, continúa.',
    }),
    s('resistir', 'verb', {
      definition: 'no caer ante algo difícil',
      definitionPt: 'não cair diante de algo difícil',
      translationPt: 'resistir, aguentar', english: 'to resist', topics: ['health', 'actions'],
      synonyms: { aguantar: 'aguentar' },
      examples: [
        x('Estos árboles ____ vientos muy fuertes.', 'resisten', 'Estas árvores resistem a ventos muito fortes.'),
        x('No pude ____ y comí otro chocolate.', 'resistir', 'Não pude resistir e comi outro chocolate.', 'inf'),
        x('El faro ____ cien inviernos.', 'resistió', 'O farol resistiu a cem invernos.', 'pp'),
      ],
    }),
    s('superar', 'verb', {
      definition: 'ganar a un problema o a un número',
      definitionPt: 'vencer um problema ou um número',
      translationPt: 'superar', english: 'to overcome, to exceed', topics: ['actions', 'feelings'],
      examples: [
        x('Ana ____ su miedo al agua.', 'superó', 'A Ana superou o medo da água.', 'pp'),
        x('La temperatura no ____ los diez grados.', 'supera', 'A temperatura não passa dos dez graus.'),
        x('Con paciencia ____ este momento.', 'superarás', 'Com paciência você vai superar este momento.', 'f'),
      ],
    }),
    s('rodear', 'verb', {
      definition: 'estar o ir por todos los lados de algo',
      definitionPt: 'estar ou ir por todos os lados de algo',
      translationPt: 'rodear, cercar', english: 'to surround', topics: ['places'],
      examples: [
        x('Las montañas ____ la ciudad.', 'rodean', 'As montanhas rodeiam a cidade.'),
        x('La policía ____ la casa.', 'rodeó', 'A polícia cercou a casa.', 'pp'),
        x('Un muro alto ____ la cárcel.', 'rodeaba', 'Um muro alto cercava o presídio.', 'im'),
      ],
    }),
    s('avanzar', 'verb', {
      definition: 'ir hacia adelante',
      definitionPt: 'ir para a frente',
      translationPt: 'avançar', english: 'to move forward', topics: ['actions'],
      examples: [
        x('El barco ____ entre el hielo.', 'avanza', 'O barco avança entre o gelo.'),
        x('Yo ____ dos pasos y me caí.', 'avancé', 'Eu avancei dois passos e caí.', 'pp'),
        x('Las horas no ____ en la oscuridad.', 'avanzan', 'As horas não avançam na escuridão.'),
      ],
    }),
    s('congelar', 'verb', {
      definition: 'hacer que algo esté muy frío y duro',
      definitionPt: 'fazer algo ficar muito frio e duro',
      translationPt: 'congelar', english: 'to freeze', topics: ['food', 'nature'],
      examples: [
        x('Yo ____ la sopa en vasos.', 'congelo', 'Eu congelo a sopa em copos.'),
        x('El frío ____ el lago.', 'congeló', 'O frio congelou o lago.', 'pp'),
        x('¿Se puede ____ el queso?', 'congelar', 'Dá para congelar queijo?', 'inf'),
      ],
    }),
    s('perseguir', 'verb', {
      definition: 'ir detrás de alguien para detenerlo',
      definitionPt: 'ir atrás de alguém para pará-lo',
      translationPt: 'perseguir', english: 'to chase', topics: ['actions'],
      examples: [
        x('Los guardias ____ al ladrón.', 'persiguieron', 'Os guardas perseguiram o ladrão.', 'pp'),
        x('Mi perro ____ su propia cola.', 'persigue', 'Meu cachorro persegue o próprio rabo.'),
        x('Yo ____ un sueño desde niño.', 'persigo', 'Eu persigo um sonho desde criança.'),
      ],
    }),
    s('huir', 'verb', {
      definition: 'irse rápido de un peligro',
      definitionPt: 'ir embora rápido de um perigo',
      translationPt: 'fugir', english: 'to flee', topics: ['actions'],
      synonyms: { escapar: 'escapar' },
      examples: [
        x('Dos hombres ____ por el bosque.', 'huyeron', 'Dois homens fugiram pela floresta.', 'pp'),
        x('El zorro ____ cuando oye pasos.', 'huye', 'A raposa foge quando ouve passos.'),
        x('Yo no ____ de mis problemas.', 'huyo', 'Eu não fujo dos meus problemas.'),
      ],
      note: 'Entra um y: huyo, huyes, huye. Como construir.',
    }),
    s('robar', 'verb', {
      definition: 'tomar lo que es de otro sin permiso',
      definitionPt: 'pegar o que é de outro sem permissão',
      translationPt: 'roubar', english: 'to steal', topics: ['money', 'actions'],
      examples: [
        x('Me ____ la cartera en el puerto.', 'robaron', 'Roubaram a minha carteira no porto.', 'pp'),
        x('Este personaje ____ a los ricos.', 'roba', 'Este personagem rouba dos ricos.'),
        x('Nunca he ____ nada.', 'robado', 'Nunca roubei nada.', 'pf'),
      ],
    }),
    s('matar', 'verb', {
      definition: 'quitar la vida',
      definitionPt: 'tirar a vida',
      translationPt: 'matar', english: 'to kill', topics: ['actions'],
      examples: [
        x('El frío ____ las flores.', 'mata', 'O frio mata as flores.'),
        x('Yo no ____ a nadie, señor juez.', 'maté', 'Eu não matei ninguém, senhor juiz.', 'pp'),
        x('¿Quién ____ al conde en la novela?', 'mató', 'Quem matou o conde no romance?', 'pp'),
      ],
    }),
    s('aguantar', 'verb', {
      definition: 'sufrir algo con paciencia',
      definitionPt: 'sofrer algo com paciência',
      translationPt: 'aguentar', english: 'to put up with, to bear', topics: ['feelings'],
      synonyms: { soportar: 'suportar' },
      examples: [
        x('Yo no ____ más este viento.', 'aguanto', 'Eu não aguento mais este vento.'),
        x('¿Cómo ____ tú a ese jefe?', 'aguantas', 'Como você aguenta esse chefe?'),
        x('Los pingüinos ____ el frío muy bien.', 'aguantan', 'Os pinguins aguentam o frio muito bem.'),
      ],
    }),
    s('castigar', 'verb', {
      definition: 'hacer pagar a alguien por algo malo',
      definitionPt: 'fazer alguém pagar por algo ruim',
      translationPt: 'castigar, punir', english: 'to punish', topics: ['people'],
      antonym: ['premiar', 'premiar'],
      examples: [
        x('La ley ____ a los culpables.', 'castiga', 'A lei pune os culpados.'),
        x('Mi madre me ____ sin postre.', 'castigó', 'Minha mãe me castigou sem sobremesa.', 'pp'),
        x('Aquí ____ a los presos con trabajo.', 'castigaban', 'Aqui castigavam os presos com trabalho.', 'im'),
      ],
    }),
    s('adentro', 'adverb', {
      definition: 'hacia la parte interior, o en ella',
      definitionPt: 'para a parte interna, ou nela',
      translationPt: 'dentro, para dentro', english: 'inside', topics: ['places'],
      synonyms: { dentro: 'dentro' }, antonym: ['afuera', 'fora'],
      examples: [
        x('Vamos ____, hace mucho frío.', 'adentro', 'Vamos para dentro, está muito frio.'),
        x('Los niños juegan ____ cuando nieva.', 'adentro', 'As crianças brincam dentro quando neva.'),
        x('La estufa está ____, en la sala.', 'adentro', 'O aquecedor está lá dentro, na sala.'),
      ],
    }),
    s('afuera', 'adverb', {
      definition: 'hacia la parte exterior, o en ella',
      definitionPt: 'para a parte externa, ou nela',
      translationPt: 'fora, lá fora', english: 'outside', topics: ['places'],
      synonyms: { fuera: 'fora' }, antonym: ['adentro', 'dentro'],
      examples: [
        x('____ hay dos metros de nieve.', 'Afuera', 'Lá fora tem dois metros de neve.'),
        x('Te espero ____.', 'afuera', 'Te espero lá fora.'),
        x('Los fumadores salen ____.', 'afuera', 'Os fumantes saem para fora.'),
      ],
    }),
    s('definitivamente', 'adverb', {
      definition: 'sin ninguna duda; también, para siempre',
      definitionPt: 'sem nenhuma dúvida; também, para sempre',
      translationPt: 'com certeza; de vez', english: 'definitely', topics: ['communication'],
      examples: [
        x('____, este es el lugar más frío del viaje.', 'Definitivamente', 'Com certeza, este é o lugar mais frio da viagem.'),
        x('La cárcel cerró ____ en 1947.', 'definitivamente', 'O presídio fechou de vez em 1947.', 'pp'),
        x('____ no quiero nadar aquí.', 'Definitivamente', 'Com certeza não quero nadar aqui.'),
      ],
    }),
    s('ante', 'preposition', {
      definition: 'delante de, en presencia de',
      definitionPt: 'diante de, na presença de',
      translationPt: 'perante, diante de', english: 'before, in the face of', topics: ['places'],
      examples: [
        x('El ladrón está ____ el juez.', 'ante', 'O ladrão está perante o juiz.', 'p', { wrong: ['durante', 'sin', 'hacia'] }),
        x('No tengas miedo ____ los problemas.', 'ante', 'Não tenha medo diante dos problemas.', 'i', { wrong: ['durante', 'entre', 'desde'] }),
        x('Se quedó mudo ____ tanta belleza.', 'ante', 'Ficou mudo diante de tanta beleza.', 'pp', { wrong: ['contra', 'según', 'hasta'] }),
      ],
    }),
    s('helado', 'adjective', {
      definition: 'muy frío, casi hielo',
      definitionPt: 'muito frio, quase gelo',
      translationPt: 'gelado', english: 'freezing, icy', topics: ['nature', 'health'],
      antonym: ['caliente', 'quente'],
      examples: [
        x('Tengo las manos ____.', 'heladas', 'Estou com as mãos geladas.'),
        x('El viento ____ me corta la cara.', 'helado', 'O vento gelado corta o meu rosto.'),
        x('El agua del canal está ____.', 'helada', 'A água do canal está gelada.'),
      ],
      note: 'O substantivo el helado é "sorvete": un helado de limón.',
    }),
    s('culpable', 'adjective', {
      definition: 'que hizo algo malo',
      definitionPt: 'que fez algo ruim',
      translationPt: 'culpado', english: 'guilty', topics: ['people', 'feelings'],
      antonym: ['inocente', 'inocente'],
      examples: [
        x('El juez dice que es ____.', 'culpable', 'O juiz diz que ele é culpado.'),
        x('Me siento ____ por llegar tarde.', 'culpable', 'Eu me sinto culpado por chegar tarde.'),
        x('Los tres hermanos eran ____.', 'culpables', 'Os três irmãos eram culpados.', 'im'),
      ],
    }),
    s('inocente', 'adjective', {
      definition: 'que no hizo nada malo',
      definitionPt: 'que não fez nada de errado',
      translationPt: 'inocente', english: 'innocent', topics: ['people'],
      antonym: ['culpable', 'culpado'],
      examples: [
        x('Todos en la cárcel dicen que son ____.', 'inocentes', 'Todos na cadeia dizem que são inocentes.'),
        x('Soy ____, lo prometo.', 'inocente', 'Sou inocente, eu prometo.'),
        x('Tiene cara de niña ____.', 'inocente', 'Tem cara de menina inocente.'),
      ],
    }),
    s('terrible', 'adjective', {
      definition: 'muy malo, que da miedo',
      definitionPt: 'muito ruim, que dá medo',
      translationPt: 'terrível', english: 'terrible', topics: ['descriptions'],
      synonyms: { horrible: 'horrível' },
      examples: [
        x('El invierno de 1995 fue ____.', 'terrible', 'O inverno de 1995 foi terrível.', 'pp'),
        x('Hoy tengo un dolor de cabeza ____.', 'terrible', 'Hoje estou com uma dor de cabeça terrível.'),
        x('Cuentan historias ____ de esta celda.', 'terribles', 'Contam histórias terríveis desta cela.'),
      ],
    }),
    s('duro', 'adjective', {
      definition: 'que no se rompe ni se dobla fácil; también, difícil',
      definitionPt: 'que não quebra nem dobra fácil; também, difícil',
      translationPt: 'duro', english: 'hard', topics: ['descriptions'],
      antonym: ['blando', 'mole'],
      examples: [
        x('El pan de ayer está ____.', 'duro', 'O pão de ontem está duro.'),
        x('La vida en el sur era muy ____.', 'dura', 'A vida no sul era muito dura.', 'im'),
        x('Los asientos son ____ como piedras.', 'duros', 'Os assentos são duros como pedras.'),
      ],
    }),
    s('extremo', 'adjective', {
      definition: 'que está en el punto más alto o más lejano',
      definitionPt: 'que está no ponto mais alto ou mais distante',
      translationPt: 'extremo', english: 'extreme', topics: ['descriptions'],
      examples: [
        x('Hay un frío ____ esta semana.', 'extremo', 'Está um frio extremo esta semana.'),
        x('Practica deportes ____.', 'extremos', 'Pratica esportes radicais.'),
        x('Es una situación ____.', 'extrema', 'É uma situação extrema.'),
      ],
    }),
    s('lejano', 'adjective', {
      definition: 'que está a mucha distancia',
      definitionPt: 'que está a muita distância',
      translationPt: 'distante', english: 'distant', topics: ['places', 'descriptions'],
      antonym: ['cercano', 'próximo'],
      examples: [
        x('Ushuaia parece un lugar muy ____.', 'lejano', 'Ushuaia parece um lugar muito distante.'),
        x('Tengo primos ____ en Polonia.', 'lejanos', 'Tenho primos distantes na Polônia.'),
        x('Se oye una música ____.', 'lejana', 'Ouve-se uma música distante.'),
      ],
    }),
    s('quieto', 'adjective', {
      definition: 'que no se mueve',
      definitionPt: 'que não se mexe',
      translationPt: 'quieto, parado', english: 'still', topics: ['descriptions'],
      examples: [
        x('¡____, que viene el guardia!', 'Quieto', 'Parado, que o guarda vem vindo!'),
        x('Las aguas del canal están ____.', 'quietas', 'As águas do canal estão paradas.'),
        x('Mi hijo no está ____ ni un minuto.', 'quieto', 'Meu filho não fica quieto nem um minuto.'),
      ],
      note: 'É "sem se mexer". Quieto de "calado" é callado.',
    }),
    s('falso', 'adjective', {
      definition: 'que no es verdad',
      definitionPt: 'que não é verdade',
      translationPt: 'falso', english: 'false, fake', topics: ['descriptions'],
      antonym: ['verdadero', 'verdadeiro'],
      examples: [
        x('Usaba un nombre ____.', 'falso', 'Usava um nome falso.', 'im'),
        x('Esa noticia es ____.', 'falsa', 'Essa notícia é falsa.'),
        x('Llevaba billetes ____ en la maleta.', 'falsos', 'Levava notas falsas na mala.', 'im'),
      ],
    }),
    s('horrible', 'adjective', {
      definition: 'muy feo o muy malo',
      definitionPt: 'muito feio ou muito ruim',
      translationPt: 'horrível', english: 'horrible', topics: ['descriptions'],
      synonyms: { terrible: 'terrível' }, antonym: ['maravilloso', 'maravilhoso'],
      examples: [
        x('La comida de la prisión era ____.', 'horrible', 'A comida da prisão era horrível.', 'im'),
        x('¡Qué tiempo tan ____!', 'horrible', 'Que tempo horrível!'),
        x('Tuve sueños ____.', 'horribles', 'Tive sonhos horríveis.', 'pp'),
      ],
    }),
    s('hielo', 'noun', {
      definition: 'agua muy fría y dura',
      definitionPt: 'água muito fria e dura',
      translationPt: 'gelo', english: 'ice', gender: 'm', topics: ['nature', 'food'],
      examples: [
        x('El barco rompe el ____.', 'hielo', 'O barco quebra o gelo.'),
        x('Un vaso de agua sin ____, por favor.', 'hielo', 'Um copo de água sem gelo, por favor.'),
        x('Hay ____ enormes en la bahía.', 'hielos', 'Tem gelos enormes na baía.'),
      ],
    }),
    s('temperatura', 'noun', {
      definition: 'número que dice si hace frío o calor',
      definitionPt: 'número que diz se faz frio ou calor',
      translationPt: 'temperatura', english: 'temperature', gender: 'f', topics: ['nature', 'health'],
      examples: [
        x('La ____ bajó diez puntos anoche.', 'temperatura', 'A temperatura caiu dez pontos ontem à noite.', 'pp'),
        x('En verano las ____ son bajas también.', 'temperaturas', 'No verão as temperaturas também são baixas.'),
        x('La enfermera me toma la ____.', 'temperatura', 'A enfermeira mede a minha temperatura.'),
      ],
    }),
    s('grado', 'noun', {
      definition: 'medida del calor y del frío',
      definitionPt: 'medida do calor e do frio',
      translationPt: 'grau', english: 'degree', gender: 'm', topics: ['nature'],
      examples: [
        x('Estamos a tres ____ bajo cero.', 'grados', 'Estamos com três graus abaixo de zero.'),
        x('El agua está a un ____.', 'grado', 'A água está a um grau.'),
        x('El horno debe estar a doscientos ____.', 'grados', 'O forno deve estar a duzentos graus.'),
      ],
    }),
    s('cárcel', 'noun', {
      definition: 'edificio donde encierran a quien no respetó la ley',
      definitionPt: 'prédio onde prendem quem não respeitou a lei',
      translationPt: 'cadeia, presídio', english: 'jail, prison', gender: 'f', topics: ['places'],
      synonyms: { prisión: 'prisão' },
      examples: [
        x('La ____ de Ushuaia es hoy un museo.', 'cárcel', 'O presídio de Ushuaia é hoje um museu.'),
        x('Pasó doce años en la ____.', 'cárcel', 'Passou doze anos na cadeia.', 'pp'),
        x('Las ____ estaban llenas.', 'cárceles', 'As cadeias estavam cheias.', 'im'),
      ],
    }),
    s('ladrón', 'noun', {
      definition: 'persona que se lleva lo que no es suyo',
      definitionPt: 'pessoa que leva o que não é seu',
      translationPt: 'ladrão', english: 'thief', gender: 'm', topics: ['people', 'money'],
      examples: [
        x('El ____ entró por la ventana.', 'ladrón', 'O ladrão entrou pela janela.', 'pp'),
        x('Dos ____ escaparon en un bote.', 'ladrones', 'Dois ladrões escaparam em um bote.', 'pp'),
        x('El ____ escondió el dinero en una bota.', 'ladrón', 'O ladrão escondeu o dinheiro em uma bota.', 'pp'),
      ],
    }),
    s('preso', 'noun', {
      definition: 'persona que vive en la cárcel',
      definitionPt: 'pessoa que vive na cadeia',
      translationPt: 'preso', english: 'prisoner', gender: 'm', topics: ['people'],
      synonyms: { prisionero: 'prisioneiro' },
      examples: [
        x('Los ____ construyeron el tren.', 'presos', 'Os presos construíram o trem.', 'pp'),
        x('Un ____ escribía cartas a su madre.', 'preso', 'Um preso escrevia cartas para a mãe.', 'im'),
        x('Cada ____ tenía un número.', 'preso', 'Cada preso tinha um número.', 'im'),
      ],
    }),
    s('juez', 'noun', {
      definition: 'persona que decide si alguien es culpable',
      definitionPt: 'pessoa que decide se alguém é culpado',
      translationPt: 'juiz', english: 'judge', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ escucha a los dos lados.', 'juez', 'O juiz escuta os dois lados.'),
        x('Los ____ no están de acuerdo.', 'jueces', 'Os juízes não estão de acordo.'),
        x('El ____ pidió silencio en la sala.', 'juez', 'O juiz pediu silêncio na sala.', 'pp'),
      ],
    }),
    s('crimen', 'noun', {
      definition: 'acto muy grave contra la ley',
      definitionPt: 'ato muito grave contra a lei',
      translationPt: 'crime', english: 'crime', gender: 'm', topics: ['people'],
      synonyms: { delito: 'delito' },
      examples: [
        x('Fue el ____ más famoso del siglo.', 'crimen', 'Foi o crime mais famoso do século.', 'pp'),
        x('La policía investiga tres ____.', 'crímenes', 'A polícia investiga três crimes.'),
        x('En este pueblo no hay ____.', 'crimen', 'Nesta cidadezinha não tem crime.'),
      ],
    }),
    s('víctima', 'noun', {
      definition: 'persona que sufre un daño',
      definitionPt: 'pessoa que sofre um dano',
      translationPt: 'vítima', english: 'victim', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ no recuerda nada.', 'víctima', 'A vítima não se lembra de nada.'),
        x('El terremoto dejó muchas ____.', 'víctimas', 'O terremoto deixou muitas vítimas.', 'pp'),
        x('Ayudan a las ____ del incendio.', 'víctimas', 'Ajudam as vítimas do incêndio.'),
      ],
    }),
    s('arma', 'noun', {
      definition: 'objeto para atacar o defenderse',
      definitionPt: 'objeto para atacar ou se defender',
      translationPt: 'arma', english: 'weapon', gender: 'f', topics: ['actions'],
      examples: [
        x('La policía encontró el ____ en el río.', 'arma', 'A polícia encontrou a arma no rio.', 'pp'),
        x('Los guardias llevaban ____.', 'armas', 'Os guardas usavam armas.', 'im'),
        x('Su mejor ____ es la palabra.', 'arma', 'A melhor arma dele é a palavra.'),
      ],
      note: 'É feminina, mas no singular leva el: el arma, las armas.',
    }),
    s('aventura', 'noun', {
      definition: 'viaje o experiencia con emoción y peligro',
      definitionPt: 'viagem ou experiência com emoção e perigo',
      translationPt: 'aventura', english: 'adventure', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Este viaje es una gran ____.', 'aventura', 'Esta viagem é uma grande aventura.'),
        x('Me gustan los libros de ____.', 'aventuras', 'Gosto de livros de aventuras.'),
        x('La ____ empezó en Brasil.', 'aventura', 'A aventura começou no Brasil.', 'pp'),
      ],
    }),
    s('límite', 'noun', {
      definition: 'punto donde algo termina',
      definitionPt: 'ponto onde algo termina',
      translationPt: 'limite', english: 'limit', gender: 'm', topics: ['places'],
      examples: [
        x('Mi paciencia tiene un ____.', 'límite', 'Minha paciência tem um limite.'),
        x('El río es el ____ del parque.', 'límite', 'O rio é o limite do parque.'),
        x('Aquí no hay ____: todo es posible.', 'límites', 'Aqui não há limites: tudo é possível.'),
      ],
    }),
    s('norte', 'noun', {
      definition: 'punto contrario al sur',
      definitionPt: 'ponto contrário ao sul',
      translationPt: 'norte', english: 'north', gender: 'm', topics: ['places'],
      antonym: ['sur', 'sul'],
      examples: [
        x('Desde aquí todo está al ____.', 'norte', 'Daqui tudo fica ao norte.'),
        x('La gente del ____ habla diferente.', 'norte', 'O pessoal do norte fala diferente.'),
        x('El viento del ____ trae calor.', 'norte', 'O vento do norte traz calor.'),
      ],
      note: 'No hemisfério sul o frio vem do sul: é o contrário dos filmes americanos.',
    }),
    s('sur', 'noun', {
      definition: 'punto contrario al norte',
      definitionPt: 'ponto contrário ao norte',
      translationPt: 'sul', english: 'south', gender: 'm', topics: ['places'],
      antonym: ['norte', 'norte'],
      examples: [
        x('Viajamos hacia el ____ durante semanas.', 'sur', 'Viajamos para o sul durante semanas.'),
        x('Más al ____ solo está la Antártida.', 'sur', 'Mais ao sul só existe a Antártida.'),
        x('En el ____ el sol se pone a las diez.', 'sur', 'No sul o sol se põe às dez.'),
      ],
    }),
    s('oeste', 'noun', {
      definition: 'punto por donde se va el sol',
      definitionPt: 'ponto por onde o sol vai embora',
      translationPt: 'oeste', english: 'west', gender: 'm', topics: ['places'],
      antonym: ['este', 'leste'],
      examples: [
        x('El sol se pone por el ____.', 'oeste', 'O sol se põe no oeste.'),
        x('Al ____ están los Andes.', 'oeste', 'A oeste ficam os Andes.'),
        x('Vi una película del ____.', 'Oeste', 'Vi um filme de faroeste.', 'pp'),
      ],
      note: 'Leste é este, igual ao pronome: el Este de España.',
    }),
    s('testigo', 'noun', {
      definition: 'persona que vio lo que pasó',
      definitionPt: 'pessoa que viu o que aconteceu',
      translationPt: 'testemunha', english: 'witness', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ vio a dos hombres.', 'testigo', 'A testemunha viu dois homens.', 'pp'),
        x('No hay ____ del accidente.', 'testigos', 'Não há testemunhas do acidente.'),
        x('Mi hermana fue ____ en mi boda.', 'testigo', 'Minha irmã foi testemunha no meu casamento.', 'pp'),
      ],
      note: 'Vale para homem e mulher: el testigo, la testigo.',
    }),
    s('mentira', 'noun', {
      definition: 'lo que decimos cuando no decimos la verdad',
      definitionPt: 'o que dizemos quando não dizemos a verdade',
      translationPt: 'mentira', english: 'lie', gender: 'f', topics: ['communication'],
      antonym: ['verdad', 'verdade'],
      examples: [
        x('Eso es ____, yo estaba en casa.', 'mentira', 'Isso é mentira, eu estava em casa.'),
        x('Una ____ trae otra.', 'mentira', 'Uma mentira puxa outra.'),
        x('No me cuentes más ____.', 'mentiras', 'Não me conte mais mentiras.'),
      ],
    }),
    s('canal', 'noun', {
      definition: 'camino de agua entre dos tierras; también, cadena de televisión',
      definitionPt: 'caminho de água entre duas terras; também, emissora de televisão',
      translationPt: 'canal', english: 'canal, channel', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x('El ____ Beagle separa dos países.', 'canal', 'O canal Beagle separa dois países.'),
        x('¿En qué ____ ponen el partido?', 'canal', 'Em que canal passa o jogo?'),
        x('Venecia está llena de ____.', 'canales', 'Veneza está cheia de canais.'),
      ],
    }),
    s('guante', 'noun', {
      definition: 'lo que llevamos en las manos contra el frío',
      definitionPt: 'o que usamos nas mãos contra o frio',
      translationPt: 'luva', english: 'glove', gender: 'm', topics: ['home'],
      examples: [
        x('Perdí un ____ en la nieve.', 'guante', 'Perdi uma luva na neve.', 'pp'),
        x('Ponte los ____ antes de salir.', 'guantes', 'Coloque as luvas antes de sair.', 'i'),
        x('Estos ____ son de lana.', 'guantes', 'Estas luvas são de lã.'),
      ],
    }),
    s('bota', 'noun', {
      definition: 'zapato alto para la nieve o la lluvia',
      definitionPt: 'sapato alto para a neve ou a chuva',
      translationPt: 'bota', english: 'boot', gender: 'f', topics: ['home'],
      examples: [
        x('Mis ____ están llenas de nieve.', 'botas', 'Minhas botas estão cheias de neve.'),
        x('Falta una ____: ¡el perro!', 'bota', 'Falta uma bota: o cachorro!'),
        x('Compré ____ para caminar por el glaciar.', 'botas', 'Comprei botas para caminhar na geleira.', 'pp'),
      ],
    }),
    s('calor', 'noun', {
      definition: 'lo contrario del frío',
      definitionPt: 'o contrário do frio',
      translationPt: 'calor', english: 'heat', gender: 'm', topics: ['nature'],
      antonym: ['frío', 'frio'],
      examples: [
        x('En Ushuaia nunca hace ____.', 'calor', 'Em Ushuaia nunca faz calor.'),
        x('El ____ de la estufa es agradable.', 'calor', 'O calor do aquecedor é agradável.'),
        x('Tengo ____, abre la ventana.', 'calor', 'Estou com calor, abra a janela.'),
      ],
      note: 'Tengo calor (eu), hace calor (o tempo). Estoy caliente, para pessoa, tem duplo sentido: evite.',
    }),
  ],
}
