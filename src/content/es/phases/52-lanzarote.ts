import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { lanzaroteTalk } from '../phrases/b2-lanzarote.ts'

// City 52: Lanzarote. The lunar island: space, distance and emptiness.

const s = spanishSense('B2')

export const phase52: Phase = {
  id: 'es:b2:02',
  number: 52,
  cefr: 'B2',
  city: 'Lanzarote',
  region: 'Espanha',
  arrival: 'A terra é preta, vermelha e quase sem árvores: dizem que os astronautas treinam aqui. Os camelos atravessam o parque em fila, sem pressa. Hoje você aprende a falar do espaço sem sair do chão.',
  senses: [
    s('nave', 'noun', {
      definition: 'vehículo para viajar fuera de la Tierra; también, barco grande antiguo',
      definitionPt: 'veículo para viajar fora da Terra; também, navio grande antigo',
      translationPt: 'nave', english: 'ship, spaceship', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ bajó en el mar.', 'nave', 'A nave desceu no mar.', 'pp'),
        x('Tres ____ cruzaron el océano.', 'naves', 'Três naves cruzaram o oceano.', 'pp'),
        x('Quiero ver la ____ por dentro.', 'nave', 'Quero ver a nave por dentro.'),
      ],
    }),
    s('cohete', 'noun', {
      definition: 'aparato que sube al cielo a gran velocidad echando fuego',
      definitionPt: 'aparelho que sobe ao céu a grande velocidade soltando fogo',
      translationPt: 'foguete', english: 'rocket', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ sale a las seis.', 'cohete', 'O foguete sai às seis.'),
        x('En la fiesta tiran ____.', 'cohetes', 'Na festa soltam foguetes.'),
        x('Mi hijo dibuja ____ en la pared.', 'cohetes', 'Meu filho desenha foguetes na parede.'),
      ],
    }),
    s('astronauta', 'noun', {
      definition: 'persona que viaja fuera de la Tierra',
      definitionPt: 'pessoa que viaja para fora da Terra',
      translationPt: 'astronauta', english: 'astronaut', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Los ____ entrenan en esta isla.', 'astronautas', 'Os astronautas treinam nesta ilha.'),
        x('De niño quería ser ____.', 'astronauta', 'Quando criança eu queria ser astronauta.', 'im'),
        x('La ____ duerme atada a la pared.', 'astronauta', 'A astronauta dorme amarrada à parede.'),
      ],
    }),
    s('gravedad', 'noun', {
      definition: 'fuerza que nos atrae al suelo; también, lo serio de una situación',
      definitionPt: 'força que nos atrai ao chão; também, o quanto uma situação é séria',
      translationPt: 'gravidade', english: 'gravity, seriousness', gender: 'f', topics: ['nature'],
      examples: [
        x('Sin ____, la sopa flota.', 'gravedad', 'Sem gravidade, a sopa flutua.'),
        x('No entiende la ____ de la situación.', 'gravedad', 'Não entende a gravidade da situação.'),
        x('En la luna hay poca ____.', 'gravedad', 'Na lua há pouca gravidade.'),
      ],
    }),
    s('esfera', 'noun', {
      definition: 'cuerpo redondo, como una pelota',
      definitionPt: 'corpo redondo, como uma bola',
      translationPt: 'esfera', english: 'sphere', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La Tierra no es una ____ perfecta.', 'esfera', 'A Terra não é uma esfera perfeita.'),
        x('Colgaron ____ de colores en el árbol.', 'esferas', 'Penduraram bolas coloridas na árvore.', 'pp'),
        x('La ____ del reloj es negra.', 'esfera', 'O mostrador do relógio é preto.'),
      ],
    }),
    s('brillo', 'noun', {
      definition: 'luz que sale de algo',
      definitionPt: 'luz que sai de algo',
      translationPt: 'brilho', english: 'shine, brightness', gender: 'm', topics: ['descriptions'],
      examples: [
        x('El ____ de las estrellas no me deja dormir.', 'brillo', 'O brilho das estrelas não me deixa dormir.'),
        x('Baja el ____ de la pantalla.', 'brillo', 'Baixe o brilho da tela.', 'i'),
        x('Tiene un ____ especial en los ojos.', 'brillo', 'Tem um brilho especial nos olhos.'),
      ],
    }),
    s('camello', 'noun', {
      definition: 'animal alto del desierto, con jorobas',
      definitionPt: 'animal alto do deserto, com corcovas',
      translationPt: 'camelo', english: 'camel', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ se levanta de golpe.', 'camello', 'O camelo se levanta de repente.'),
        x('Los ____ caminan en fila.', 'camellos', 'Os camelos andam em fila.'),
        x('Un ____ puede estar días sin beber.', 'camello', 'Um camelo pode ficar dias sem beber.'),
      ],
      note: 'Na gíria da Espanha, camello também é quem vende drogas.',
    }),
    s('jinete', 'noun', {
      definition: 'persona que va sobre un caballo',
      definitionPt: 'pessoa que vai em cima de um cavalo',
      translationPt: 'cavaleiro, jóquei', english: 'rider', gender: 'm', topics: ['animals', 'people'],
      examples: [
        x('El ____ habla al oído del animal.', 'jinete', 'O cavaleiro fala no ouvido do animal.'),
        x('Dos ____ cruzaron la playa.', 'jinetes', 'Dois cavaleiros cruzaram a praia.', 'pp'),
        x('Es mejor ____ que conductor.', 'jinete', 'É melhor cavaleiro que motorista.'),
      ],
    }),
    s('carencia', 'noun', {
      definition: 'falta de algo necesario',
      definitionPt: 'falta de algo necessário',
      translationPt: 'carência', english: 'lack, deficiency', gender: 'f', topics: ['health', 'descriptions'],
      examples: [
        x('La ____ de agua marcó la isla.', 'carencia', 'A carência de água marcou a ilha.', 'pp'),
        x('Tiene una ____ de vitaminas.', 'carencia', 'Tem uma carência de vitaminas.'),
        x('Vivieron con muchas ____.', 'carencias', 'Viveram com muitas carências.', 'pp'),
      ],
    }),
    s('escasez', 'noun', {
      definition: 'cuando hay muy poco de algo que la gente necesita',
      definitionPt: 'quando há muito pouco de algo que as pessoas precisam',
      translationPt: 'escassez', english: 'shortage', gender: 'f', topics: ['money', 'descriptions'],
      synonyms: { carencia: 'carência' }, antonym: ['abundancia', 'abundância'],
      examples: [
        x('Hay ____ de lluvia desde enero.', 'escasez', 'Há escassez de chuva desde janeiro.'),
        x('La ____ de pan duró semanas.', 'escasez', 'A escassez de pão durou semanas.', 'pp'),
        x('Sufrimos una ____ de médicos.', 'escasez', 'Sofremos uma escassez de médicos.'),
      ],
    }),
    s('módulo', 'noun', {
      definition: 'parte de un conjunto que se puede unir o separar',
      definitionPt: 'parte de um conjunto que se pode unir ou separar',
      translationPt: 'módulo', english: 'module', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Viven seis meses en un ____ pequeño.', 'módulo', 'Moram seis meses em um módulo pequeno.'),
        x('El curso tiene cuatro ____.', 'módulos', 'O curso tem quatro módulos.'),
        x('Compra otro ____ para la cocina.', 'módulo', 'Compre outro módulo para a cozinha.', 'i'),
      ],
    }),
    s('lanzamiento', 'noun', {
      definition: 'acción de tirar algo o de sacar un producto nuevo',
      definitionPt: 'ação de atirar algo ou de lançar um produto novo',
      translationPt: 'lançamento', english: 'launch', gender: 'm', topics: ['actions', 'work'],
      examples: [
        x('Vimos el ____ desde la playa.', 'lanzamiento', 'Vimos o lançamento da praia.', 'pp'),
        x('El ____ del disco es en mayo.', 'lanzamiento', 'O lançamento do disco é em maio.'),
        x('Cancelaron dos ____ por el viento.', 'lanzamientos', 'Cancelaram dois lançamentos por causa do vento.', 'pp'),
      ],
    }),
    s('dimensión', 'noun', {
      definition: 'tamaño de algo; también, aspecto de un asunto',
      definitionPt: 'tamanho de algo; também, aspecto de um assunto',
      translationPt: 'dimensão', english: 'dimension', gender: 'f', topics: ['descriptions'],
      examples: [
        x('El parque tiene la ____ de una ciudad.', 'dimensión', 'O parque tem a dimensão de uma cidade.'),
        x('Es una película en tres ____.', 'dimensiones', 'É um filme em três dimensões.'),
        x('El problema tiene otra ____.', 'dimensión', 'O problema tem outra dimensão.'),
      ],
    }),
    s('radiación', 'noun', {
      definition: 'energía que sale de algo, como el sol',
      definitionPt: 'energia que sai de algo, como o sol',
      translationPt: 'radiação', english: 'radiation', gender: 'f', topics: ['nature', 'health'],
      examples: [
        x('La ____ del sol es fuerte aquí.', 'radiación', 'A radiação do sol é forte aqui.'),
        x('El traje protege de la ____.', 'radiación', 'O traje protege da radiação.'),
        x('Midieron la ____ tras el accidente.', 'radiación', 'Mediram a radiação depois do acidente.', 'pp'),
      ],
    }),
    s('satélite', 'noun', {
      definition: 'cuerpo o aparato que gira alrededor de un planeta',
      definitionPt: 'corpo ou aparelho que gira em volta de um planeta',
      translationPt: 'satélite', english: 'satellite', gender: 'm', topics: ['nature'],
      examples: [
        x('La luna es un ____ de la Tierra.', 'satélite', 'A lua é um satélite da Terra.'),
        x('El ____ manda fotos cada hora.', 'satélite', 'O satélite manda fotos a cada hora.'),
        x('Hay miles de ____ sobre nosotros.', 'satélites', 'Há milhares de satélites acima de nós.'),
      ],
    }),
    s('satisfacción', 'noun', {
      definition: 'alegría por haber hecho algo bien',
      definitionPt: 'alegria por ter feito algo bem',
      translationPt: 'satisfação', english: 'satisfaction', gender: 'f', topics: ['feelings'],
      examples: [
        x('Es una ____ conocerlo.', 'satisfacción', 'É uma satisfação conhecê-lo.'),
        x('Terminó con cara de ____.', 'satisfacción', 'Terminou com cara de satisfação.', 'pp'),
        x('El trabajo me da muchas ____.', 'satisfacciones', 'O trabalho me dá muitas satisfações.'),
      ],
    }),
    s('continente', 'noun', {
      definition: 'cada una de las grandes partes de tierra del mundo',
      definitionPt: 'cada uma das grandes partes de terra do mundo',
      translationPt: 'continente', english: 'continent', gender: 'm', topics: ['places', 'nature'],
      examples: [
        x('La isla está más cerca de otro ____.', 'continente', 'A ilha está mais perto de outro continente.'),
        x('Recorrió cinco ____ en moto.', 'continentes', 'Percorreu cinco continentes de moto.', 'pp'),
        x('Es el ____ más frío.', 'continente', 'É o continente mais frio.'),
      ],
    }),
    s('furgoneta', 'noun', {
      definition: 'vehículo más grande que un coche, para llevar cosas',
      definitionPt: 'veículo maior que um carro, para levar coisas',
      translationPt: 'furgão, van', english: 'van', gender: 'f', topics: ['transport'],
      examples: [
        x('Dormimos en la ____.', 'furgoneta', 'Dormimos no furgão.'),
        x('La ____ se quedó en la arena.', 'furgoneta', 'O furgão ficou preso na areia.', 'pp'),
        x('Alquilan ____ con cama.', 'furgonetas', 'Alugam furgões com cama.'),
      ],
    }),
    s('lente', 'noun', {
      definition: 'cristal curvo para ver mejor o hacer fotos',
      definitionPt: 'vidro curvo para ver melhor ou tirar fotos',
      translationPt: 'lente', english: 'lens', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ de la cámara se llenó de arena.', 'lente', 'A lente da câmera se encheu de areia.', 'pp'),
        x('Limpia la ____ con un paño.', 'lente', 'Limpe a lente com um pano.', 'i'),
        x('Uso ____ de contacto.', 'lentes', 'Uso lentes de contato.'),
      ],
      note: 'Na América Latina, los lentes são os óculos; na Espanha se diz gafas.',
    }),
    s('simular', 'verb', {
      definition: 'hacer algo como si fuera real, para practicar o engañar',
      definitionPt: 'fazer algo como se fosse real, para treinar ou enganar',
      translationPt: 'simular', english: 'to simulate, to pretend', topics: ['actions'],
      examples: [
        x('Aquí ____ un viaje a Marte.', 'simulan', 'Aqui simulam uma viagem a Marte.'),
        x('____ un dolor de cabeza para irse.', 'Simuló', 'Simulou uma dor de cabeça para ir embora.', 'pp'),
        x('El programa ____ un vuelo.', 'simula', 'O programa simula um voo.'),
      ],
    }),
    s('aislar', 'verb', {
      definition: 'separar algo o a alguien de lo demás',
      definitionPt: 'separar algo ou alguém do resto',
      translationPt: 'isolar', english: 'to isolate', topics: ['actions'],
      antonym: ['unir', 'unir'],
      examples: [
        x('La tormenta ____ el pueblo.', 'aisló', 'A tempestade isolou o vilarejo.', 'pp'),
        x('No te ____, ven con nosotros.', 'aísles', 'Não se isole, venha com a gente.', 's'),
        x('El corcho ____ del ruido.', 'aísla', 'A cortiça isola do barulho.'),
      ],
    }),
    s('habitar', 'verb', {
      definition: 'tener su casa en un lugar',
      definitionPt: 'ter a sua casa em um lugar',
      translationPt: 'habitar', english: 'to inhabit', topics: ['places', 'home'],
      synonyms: { vivir: 'viver' },
      examples: [
        x('Nadie ____ esta parte de la isla.', 'habita', 'Ninguém habita esta parte da ilha.'),
        x('Aquí ____ piratas y monjes.', 'habitaban', 'Aqui habitavam piratas e monges.', 'im'),
        x('¿Podremos ____ otro planeta?', 'habitar', 'Poderemos habitar outro planeta?', 'inf'),
      ],
    }),
    s('carecer', 'verb', {
      definition: 'no tener algo, estar sin ello',
      definitionPt: 'não ter algo',
      translationPt: 'carecer de, não ter', english: 'to lack', topics: ['descriptions'],
      synonyms: { faltar: 'faltar' }, antonym: ['tener', 'ter'],
      examples: [
        x('La zona ____ de árboles.', 'carece', 'A região não tem árvores.'),
        x('____ de paciencia por la mañana.', 'Carezco', 'Não tenho paciência de manhã.'),
        x('Muchos barrios ____ de luz.', 'carecían', 'Muitos bairros não tinham luz.', 'im'),
      ],
      note: 'Pede sempre de: carece de sentido.',
    }),
    s('regar', 'verb', {
      definition: 'echar agua a las plantas',
      definitionPt: 'jogar água nas plantas',
      translationPt: 'regar', english: 'to water', topics: ['nature', 'home'],
      examples: [
        x('Aquí no se ____: basta la humedad de la noche.', 'riega', 'Aqui não se rega: basta a umidade da noite.'),
        x('____ las plantas los domingos.', 'Riego', 'Rego as plantas aos domingos.'),
        x('¿Quién ____ tanto este cactus?', 'regó', 'Quem regou tanto este cacto?', 'pp'),
      ],
    }),
    s('equipar', 'verb', {
      definition: 'dar o poner lo necesario para algo',
      definitionPt: 'dar ou pôr o necessário para algo',
      translationPt: 'equipar', english: 'to equip', topics: ['actions'],
      examples: [
        x('____ la furgoneta con una cocina.', 'Equiparon', 'Equiparam o furgão com uma cozinha.', 'pp'),
        x('Se ____ bien antes de salir.', 'equipa', 'Ele se equipa bem antes de sair.'),
        x('Queremos ____ la escuela con telescopios.', 'equipar', 'Queremos equipar a escola com telescópios.', 'inf'),
      ],
    }),
    s('aguardar', 'verb', {
      definition: 'esperar',
      definitionPt: 'esperar',
      translationPt: 'aguardar', english: 'to await', topics: ['actions', 'time'],
      examples: [
        x('____ un momento, por favor.', 'Aguarde', 'Aguarde um momento, por favor.', 'i'),
        x('El camello ____ sentado.', 'aguarda', 'O camelo aguarda sentado.'),
        x('____ dos horas bajo el sol.', 'Aguardamos', 'Aguardamos duas horas sob o sol.', 'pp'),
      ],
    }),
    s('lunar', 'adjective', {
      definition: 'de la luna',
      definitionPt: 'da lua',
      translationPt: 'lunar', english: 'lunar', topics: ['nature'],
      examples: [
        x('Es un paisaje ____.', 'lunar', 'É uma paisagem lunar.'),
        x('Guardan una piedra ____ en el museo.', 'lunar', 'Guardam uma pedra lunar no museu.'),
        x('Hay un calendario de fases ____.', 'lunares', 'Há um calendário de fases lunares.'),
      ],
      note: 'Como substantivo, un lunar é uma pinta na pele, e os vestidos de flamenco são de lunares (bolinhas).',
    }),
    s('espacial', 'adjective', {
      definition: 'de lo que está fuera de la Tierra',
      definitionPt: 'do que está fora da Terra',
      translationPt: 'espacial', english: 'space', topics: ['nature'],
      examples: [
        x('La agencia ____ entrena aquí.', 'espacial', 'A agência espacial treina aqui.'),
        x('Diseña trajes ____.', 'espaciales', 'Desenha trajes espaciais.'),
        x('Vimos la estación ____ pasar.', 'espacial', 'Vimos a estação espacial passar.', 'pp'),
      ],
    }),
    s('estelar', 'adjective', {
      definition: 'de las estrellas; también, muy importante en un espectáculo',
      definitionPt: 'das estrelas; também, muito importante num espetáculo',
      translationPt: 'estelar', english: 'stellar', topics: ['nature', 'hobbies'],
      examples: [
        x('Nos enseñó un mapa ____.', 'estelar', 'Mostrou-nos um mapa estelar.', 'pp'),
        x('Es el momento ____ del día.', 'estelar', 'É o momento principal do dia.'),
        x('Estudia los movimientos ____.', 'estelares', 'Estuda os movimentos estelares.'),
      ],
    }),
    s('gigantesco', 'adjective', {
      definition: 'muy, muy grande',
      definitionPt: 'muito, muito grande',
      translationPt: 'gigantesco', english: 'gigantic', topics: ['descriptions'],
      synonyms: { enorme: 'enorme' }, antonym: ['diminuto', 'diminuto'],
      examples: [
        x('Un cactus ____ cuida la entrada.', 'gigantesco', 'Um cacto gigantesco cuida da entrada.'),
        x('Vimos una ola ____.', 'gigantesca', 'Vimos uma onda gigantesca.', 'pp'),
        x('Son gastos ____.', 'gigantescos', 'São gastos gigantescos.'),
      ],
    }),
    s('diminuto', 'adjective', {
      definition: 'muy, muy pequeño',
      definitionPt: 'muito, muito pequeno',
      translationPt: 'diminuto', english: 'tiny', topics: ['descriptions'],
      synonyms: { minúsculo: 'minúsculo' }, antonym: ['gigantesco', 'gigantesco'],
      examples: [
        x('Vive en un pueblo ____.', 'diminuto', 'Mora num vilarejo diminuto.'),
        x('Escribe con letra ____.', 'diminuta', 'Escreve com letra diminuta.'),
        x('Encontré tres conchas ____.', 'diminutas', 'Achei três conchas diminutas.', 'pp'),
      ],
    }),
    s('semejante', 'adjective', {
      definition: 'casi igual',
      definitionPt: 'quase igual',
      translationPt: 'semelhante, parecido', english: 'similar, such', topics: ['descriptions'],
      synonyms: { parecido: 'parecido' }, antonym: ['diferente', 'diferente'],
      examples: [
        x('El suelo es ____ al de Marte.', 'semejante', 'O solo é semelhante ao de Marte.'),
        x('Nunca vi cosa ____.', 'semejante', 'Nunca vi coisa semelhante.', 'pp'),
        x('Tienen ideas ____ sobre la vida.', 'semejantes', 'Têm ideias semelhantes sobre a vida.'),
      ],
    }),
    s('extraterrestre', 'adjective', {
      definition: 'que viene de fuera de la Tierra',
      definitionPt: 'que vem de fora da Terra',
      translationPt: 'extraterrestre', english: 'extraterrestrial', topics: ['nature'],
      examples: [
        x('Buscan vida ____.', 'extraterrestre', 'Procuram vida extraterrestre.'),
        x('Es una roca de origen ____.', 'extraterrestre', 'É uma rocha de origem extraterrestre.'),
        x('Dibuja seres ____ verdes.', 'extraterrestres', 'Desenha seres extraterrestres verdes.'),
      ],
    }),
    s('nocturno', 'adjective', {
      definition: 'de la parte del día sin sol',
      definitionPt: 'da parte do dia sem sol',
      translationPt: 'noturno', english: 'nocturnal, night', topics: ['time'],
      antonym: ['diurno', 'diurno'],
      examples: [
        x('El cielo ____ aquí es increíble.', 'nocturno', 'O céu noturno aqui é incrível.'),
        x('Tomé el tren ____.', 'nocturno', 'Peguei o trem noturno.', 'pp'),
        x('Es una visita ____ con guía.', 'nocturna', 'É uma visita noturna com guia.'),
      ],
    }),
    s('paralelo', 'adjective', {
      definition: 'que va al lado de otra cosa sin tocarla',
      definitionPt: 'que vai ao lado de outra coisa sem tocá-la',
      translationPt: 'paralelo', english: 'parallel', topics: ['descriptions'],
      examples: [
        x('La carretera va ____ al mar.', 'paralela', 'A estrada vai paralela ao mar.'),
        x('Son dos calles ____.', 'paralelas', 'São duas ruas paralelas.'),
        x('Vive en un mundo ____.', 'paralelo', 'Vive num mundo paralelo.'),
      ],
    }),
    s('simultáneamente', 'adverb', {
      definition: 'al mismo tiempo',
      definitionPt: 'ao mesmo tempo',
      translationPt: 'simultaneamente', english: 'simultaneously', topics: ['time'],
      examples: [
        x('Hablan todos ____.', 'simultáneamente', 'Todos falam simultaneamente.'),
        x('Pulsa los dos botones ____.', 'simultáneamente', 'Aperte os dois botões simultaneamente.', 'i'),
        x('No puedo cocinar y conducir ____.', 'simultáneamente', 'Não posso cozinhar e dirigir simultaneamente.'),
      ],
    }),
    s('ligeramente', 'adverb', {
      definition: 'un poco',
      definitionPt: 'um pouco',
      translationPt: 'ligeiramente', english: 'slightly', topics: ['descriptions'],
      examples: [
        x('El suelo está ____ caliente.', 'ligeramente', 'O chão está ligeiramente quente.'),
        x('Llegó ____ tarde.', 'ligeramente', 'Chegou ligeiramente atrasado.', 'pp'),
        x('La foto salió ____ oscura.', 'ligeramente', 'A foto saiu ligeiramente escura.', 'pp'),
      ],
    }),
    s('fijamente', 'adverb', {
      definition: 'mirando sin mover los ojos',
      definitionPt: 'olhando sem mover os olhos',
      translationPt: 'fixamente', english: 'intently', topics: ['actions'],
      examples: [
        x('El camello me mira ____.', 'fijamente', 'O camelo me olha fixamente.'),
        x('No mires ____ al sol.', 'fijamente', 'Não olhe fixamente para o sol.', 's'),
        x('Observó ____ el mapa.', 'fijamente', 'Observou fixamente o mapa.', 'pp'),
      ],
    }),
    s('español', 'noun', {
      definition: 'lengua que nació en Castilla; también, persona de España',
      definitionPt: 'língua que nasceu em Castela; também, pessoa da Espanha',
      translationPt: 'espanhol', english: 'Spanish', gender: 'm', topics: ['communication', 'people'],
      examples: [
        x('Hablas muy buen ____.', 'español', 'Você fala um espanhol muito bom.'),
        x('Los ____ cenan a las diez.', 'españoles', 'Os espanhóis jantam às dez.'),
        x('El ____ suena distinto en Canarias.', 'español', 'O espanhol soa diferente nas Canárias.'),
      ],
    }),
    s('aire', 'noun', {
      definition: 'lo que respiramos',
      definitionPt: 'o que respiramos',
      translationPt: 'ar', english: 'air', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ de la isla huele a sal.', 'aire', 'O ar da ilha cheira a sal.'),
        x('Sal a tomar el ____.', 'aire', 'Saia para tomar um ar.', 'i'),
        x('Lanzó el sombrero al ____.', 'aire', 'Jogou o chapéu para o alto.', 'pp'),
      ],
    }),
    s('peso', 'noun', {
      definition: 'lo que pesa algo; también, moneda de varios países',
      definitionPt: 'o que algo pesa; também, moeda de vários países',
      translationPt: 'peso', english: 'weight, peso', gender: 'm', topics: ['descriptions', 'money'],
      examples: [
        x('El ____ cambia fuera de la Tierra.', 'peso', 'O peso muda fora da Terra.'),
        x('Perdí ____ en el viaje.', 'peso', 'Perdi peso na viagem.', 'pp'),
        x('Cuesta cien ____ mexicanos.', 'pesos', 'Custa cem pesos mexicanos.'),
      ],
    }),
    s('área', 'noun', {
      definition: 'zona o tema',
      definitionPt: 'zona ou tema',
      translationPt: 'área', english: 'area', gender: 'f', topics: ['places'],
      examples: [
        x('El ____ protegida empieza aquí.', 'área', 'A área protegida começa aqui.'),
        x('Trabaja en el ____ de ventas.', 'área', 'Trabalha na área de vendas.'),
        x('Hay ____ que nadie visita.', 'áreas', 'Há áreas que ninguém visita.'),
      ],
      note: 'É feminino, mas no singular leva el: el área, las áreas.',
    }),
    s('objeto', 'noun', {
      definition: 'cosa que se puede tocar',
      definitionPt: 'coisa que se pode tocar',
      translationPt: 'objeto', english: 'object', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Vimos un ____ brillante en el cielo.', 'objeto', 'Vimos um objeto brilhante no céu.', 'pp'),
        x('Prohibido llevar ____ de cristal.', 'objetos', 'Proibido levar objetos de vidro.'),
        x('Fue ____ de muchas bromas.', 'objeto', 'Foi objeto de muitas brincadeiras.', 'pp'),
      ],
    }),
    s('vehículo', 'noun', {
      definition: 'coche, moto, camión o cualquier máquina para moverse',
      definitionPt: 'carro, moto, caminhão ou qualquer máquina para se mover',
      translationPt: 'veículo', english: 'vehicle', gender: 'm', topics: ['transport'],
      examples: [
        x('Prueban un ____ para la luna.', 'vehículo', 'Testam um veículo para a lua.'),
        x('Deje su ____ en la entrada.', 'vehículo', 'Deixe o seu veículo na entrada.', 'i'),
        x('No pueden pasar ____ grandes.', 'vehículos', 'Não podem passar veículos grandes.'),
      ],
    }),
    s('búsqueda', 'noun', {
      definition: 'acción de buscar',
      definitionPt: 'ação de procurar',
      translationPt: 'busca', english: 'search', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ de agua duró meses.', 'búsqueda', 'A busca por água durou meses.', 'pp'),
        x('Van en ____ de silencio.', 'búsqueda', 'Vão em busca de silêncio.'),
        x('Hice dos ____ y nada.', 'búsquedas', 'Fiz duas buscas e nada.', 'pp'),
      ],
    }),
    s('efectivo', 'noun', {
      definition: 'dinero en monedas y billetes',
      definitionPt: 'dinheiro em moedas e notas',
      translationPt: 'dinheiro vivo', english: 'cash', gender: 'm', topics: ['money'],
      examples: [
        x('¿Paga en ____ o con tarjeta?', 'efectivo', 'Paga em dinheiro ou no cartão?'),
        x('No llevo ____ encima.', 'efectivo', 'Não estou com dinheiro vivo.'),
        x('El camellero solo acepta ____.', 'efectivo', 'O condutor de camelos só aceita dinheiro vivo.'),
      ],
    }),
    s('volcánico', 'adjective', {
      definition: 'de un volcán',
      definitionPt: 'de um vulcão',
      translationPt: 'vulcânico', english: 'volcanic', topics: ['nature'],
      examples: [
        x('Plantan uvas en suelo ____.', 'volcánico', 'Plantam uvas em solo vulcânico.'),
        x('La arena ____ es negra.', 'volcánica', 'A areia vulcânica é preta.'),
        x('Caminamos entre rocas ____.', 'volcánicas', 'Andamos entre rochas vulcânicas.'),
      ],
    }),
    s('duna', 'noun', {
      definition: 'pequeña montaña de arena',
      definitionPt: 'pequena montanha de areia',
      translationPt: 'duna', english: 'dune', gender: 'f', topics: ['nature'],
      examples: [
        x('Las ____ cambian de sitio.', 'dunas', 'As dunas mudam de lugar.'),
        x('Subimos la ____ descalzos.', 'duna', 'Subimos a duna descalços.', 'pp'),
        x('Detrás de esa ____ está el mar.', 'duna', 'Atrás dessa duna está o mar.'),
      ],
    }),
    s('inmensidad', 'noun', {
      definition: 'tamaño tan grande que parece no tener fin',
      definitionPt: 'tamanho tão grande que parece não ter fim',
      translationPt: 'imensidão', english: 'vastness', gender: 'f', topics: ['descriptions', 'nature'],
      examples: [
        x('Me perdí en la ____ del desierto.', 'inmensidad', 'Eu me perdi na imensidão do deserto.', 'pp'),
        x('La ____ del mar me calma.', 'inmensidad', 'A imensidão do mar me acalma.'),
        x('Nada se mueve en esa ____.', 'inmensidad', 'Nada se move nessa imensidão.'),
      ],
    }),
    s('inhóspito', 'adjective', {
      definition: 'tan duro que nadie quiere vivir allí',
      definitionPt: 'tão duro que ninguém quer viver ali',
      translationPt: 'inóspito', english: 'inhospitable', topics: ['places'],
      examples: [
        x('Es un lugar ____, pero hermoso.', 'inhóspito', 'É um lugar inóspito, mas lindo.'),
        x('Cruzaron una tierra ____.', 'inhóspita', 'Cruzaram uma terra inóspita.', 'pp'),
        x('Exploran planetas ____.', 'inhóspitos', 'Exploram planetas inóspitos.'),
      ],
    }),
  ],
  ...lanzaroteTalk,
}
