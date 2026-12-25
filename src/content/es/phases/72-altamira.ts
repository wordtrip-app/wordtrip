import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { altamiraTalk } from '../phrases/b2-altamira.ts'

// City 72: Altamira. The painted cave: prehistory and discovery.

const s = spanishSense('B2')

export const phase72: Phase = {
  id: 'es:b2:22',
  number: 72,
  cefr: 'B2',
  city: 'Altamira',
  region: 'Espanha',
  arrival: 'Uma menina de oito anos olhou para o teto de uma gruta e gritou que havia bois pintados. Eram bisões de catorze mil anos, e quase ninguém acreditou no pai dela. Você entra sem flash e sem palavras.',
  senses: [
    s('ciervo', 'noun', {
      definition: 'animal del bosque; el macho tiene cuernos como ramas',
      definitionPt: 'animal da floresta; o macho tem chifres como galhos',
      translationPt: 'cervo, veado', english: 'deer', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ cruzó la carretera.', 'ciervo', 'Um cervo cruzou a estrada.', 'pp'),
        x('Pintaron ____ con los dedos.', 'ciervos', 'Pintaram cervos com os dedos.', 'pp'),
        x('La ____ es el dibujo más grande.', 'cierva', 'A cerva é o desenho maior.', 'p', { wrong: ['escritora', 'vecina', 'profesora'] }),
      ],
    }),
    s('ancestro', 'noun', {
      definition: 'familiar que vivió mucho antes que tú',
      definitionPt: 'parente que viveu muito antes de você',
      translationPt: 'ancestral', english: 'ancestor', gender: 'm', topics: ['people', 'time'],
      synonyms: { antepasado: 'antepassado' }, antonym: ['descendiente', 'descendente'],
      examples: [
        x('Mis ____ vinieron en barco.', 'ancestros', 'Meus ancestrais vieram de navio.', 'pp'),
        x('Un ____ común nos une.', 'ancestro', 'Um ancestral comum nos une.'),
        x('Buscan al ____ del perro.', 'ancestro', 'Procuram o ancestral do cachorro.'),
      ],
    }),
    s('evolucionar', 'verb', {
      definition: 'cambiar poco a poco con el tiempo',
      definitionPt: 'mudar pouco a pouco com o tempo',
      translationPt: 'evoluir', english: 'to evolve', topics: ['nature', 'time'],
      examples: [
        x('Los idiomas ____ solos.', 'evolucionan', 'Os idiomas evoluem sozinhos.'),
        x('La mano ____ para usar piedras.', 'evolucionó', 'A mão evoluiu para usar pedras.', 'pp'),
        x('Ha ____ bien después de la operación.', 'evolucionado', 'Evoluiu bem depois da operação.', 'pp'),
      ],
    }),
    s('fósil', 'noun', {
      definition: 'resto de un ser vivo convertido en piedra',
      definitionPt: 'resto de um ser vivo transformado em pedra',
      translationPt: 'fóssil', english: 'fossil', gender: 'm', topics: ['nature'],
      examples: [
        x('Encontré un ____ en la playa.', 'fósil', 'Encontrei um fóssil na praia.', 'pp'),
        x('Los ____ cuentan otra historia.', 'fósiles', 'Os fósseis contam outra história.'),
        x('Es el ____ de una hoja.', 'fósil', 'É o fóssil de uma folha.'),
      ],
    }),
    s('cráneo', 'noun', {
      definition: 'conjunto de huesos de la cabeza',
      definitionPt: 'conjunto de ossos da cabeça',
      translationPt: 'crânio', english: 'skull', gender: 'm', topics: ['health'],
      examples: [
        x('El ____ protege el cerebro.', 'cráneo', 'O crânio protege o cérebro.'),
        x('Hallaron tres ____ juntos.', 'cráneos', 'Acharam três crânios juntos.', 'pp'),
        x('Tenía un golpe en el ____.', 'cráneo', 'Tinha uma pancada no crânio.', 'im'),
      ],
    }),
    s('excavar', 'verb', {
      definition: 'hacer un hoyo en la tierra, a veces para buscar algo',
      definitionPt: 'fazer um buraco na terra, às vezes para procurar algo',
      translationPt: 'escavar', english: 'to dig, to excavate', topics: ['actions'],
      synonyms: { cavar: 'cavar' },
      examples: [
        x('____ con cucharas y pinceles.', 'Excavan', 'Escavam com colheres e pincéis.'),
        x('____ diez años sin suerte.', 'Excavaron', 'Escavaram dez anos sem sorte.', 'pp'),
        x('Está prohibido ____ sin permiso.', 'excavar', 'É proibido escavar sem autorização.', 'inf'),
      ],
    }),
    s('datar', 'verb', {
      definition: 'decir de qué época es algo',
      definitionPt: 'dizer de que época algo é',
      translationPt: 'datar', english: 'to date', topics: ['time'],
      examples: [
        x('La torre ____ del siglo doce.', 'data', 'A torre data do século doze.'),
        x('Es difícil ____ una pintura.', 'datar', 'É difícil datar uma pintura.'),
        x('____ el hueso en un laboratorio.', 'Dataron', 'Dataram o osso num laboratório.', 'pp'),
      ],
    }),
    s('milenio', 'noun', {
      definition: 'período de mil años',
      definitionPt: 'período de mil anos',
      translationPt: 'milênio', english: 'millennium', gender: 'm', topics: ['time'],
      examples: [
        x('La gruta estuvo cerrada muchos ____.', 'milenios', 'A gruta ficou fechada muitos milênios.', 'pp'),
        x('Nací con el ____.', 'milenio', 'Nasci com o milênio.', 'pp'),
        x('Hace un ____ no había patatas aquí.', 'milenio', 'Há um milênio não havia batatas aqui.', 'im'),
      ],
    }),
    s('extinción', 'noun', {
      definition: 'desaparición de una especie; también, acción de apagar un fuego',
      definitionPt: 'desaparecimento de uma espécie; também, ação de apagar um fogo',
      translationPt: 'extinção', english: 'extinction', gender: 'f', topics: ['nature'],
      examples: [
        x('El lince estuvo en peligro de ____.', 'extinción', 'O lince esteve em perigo de extinção.', 'pp'),
        x('Estudia la ____ de los dinosaurios.', 'extinción', 'Estuda a extinção dos dinossauros.'),
        x('La ____ del fuego llevó días.', 'extinción', 'A extinção do fogo levou dias.', 'pp'),
      ],
    }),
    s('extinguirse', 'verb', {
      definition: 'desaparecer del todo una especie, un fuego o una costumbre',
      definitionPt: 'desaparecer por completo uma espécie, um fogo ou um costume',
      translationPt: 'extinguir-se', english: 'to die out', topics: ['nature'],
      examples: [
        x('El mamut se ____ hace siglos.', 'extinguió', 'O mamute se extinguiu há séculos.', 'pp'),
        x('Esa lengua se ____.', 'extingue', 'Essa língua está se extinguindo.'),
        x('Las abejas podrían ____.', 'extinguirse', 'As abelhas poderiam se extinguir.', 'inf'),
      ],
    }),
    s('hoguera', 'noun', {
      definition: 'fuego grande al aire libre',
      definitionPt: 'fogo grande ao ar livre',
      translationPt: 'fogueira', english: 'bonfire', gender: 'f', topics: ['nature', 'hobbies'],
      examples: [
        x('Contaban historias junto a la ____.', 'hoguera', 'Contavam histórias ao lado da fogueira.', 'im'),
        x('En San Juan saltamos ____.', 'hogueras', 'No São João pulamos fogueiras.'),
        x('La ____ se apagó con la lluvia.', 'hoguera', 'A fogueira se apagou com a chuva.', 'pp'),
      ],
    }),
    s('antorcha', 'noun', {
      definition: 'palo con fuego en la punta que da luz',
      definitionPt: 'pau com fogo na ponta que dá luz',
      translationPt: 'tocha', english: 'torch', gender: 'f', topics: ['home'],
      examples: [
        x('Pintaban a la luz de una ____.', 'antorcha', 'Pintavam à luz de uma tocha.', 'im'),
        x('Bajaron con ____ por la montaña.', 'antorchas', 'Desceram com tochas pela montanha.', 'pp'),
        x('La ____ olímpica pasó por aquí.', 'antorcha', 'A tocha olímpica passou por aqui.', 'pp'),
      ],
    }),
    s('caza', 'noun', {
      definition: 'actividad de buscar y matar animales salvajes',
      definitionPt: 'atividade de procurar e matar animais selvagens',
      translationPt: 'caça', english: 'hunting', gender: 'f', topics: ['actions', 'nature'],
      examples: [
        x('Vivían de la ____ y la pesca.', 'caza', 'Viviam da caça e da pesca.', 'im'),
        x('La ____ está prohibida en el parque.', 'caza', 'A caça é proibida no parque.'),
        x('Salieron de ____ al amanecer.', 'caza', 'Saíram para caçar ao amanhecer.', 'pp'),
      ],
    }),
    s('cazador', 'noun', {
      definition: 'persona o animal que busca y mata animales',
      definitionPt: 'pessoa ou animal que procura e mata animais',
      translationPt: 'caçador', english: 'hunter', gender: 'm', topics: ['people', 'nature'],
      examples: [
        x('El ____ seguía las huellas.', 'cazador', 'O caçador seguia as pegadas.', 'im'),
        x('Mi gata es una gran ____.', 'cazadora', 'Minha gata é uma grande caçadora.', 'p', { wrong: ['abogada', 'bailarina', 'enfermera'] }),
        x('Los ____ compartían la carne.', 'cazadores', 'Os caçadores dividiam a carne.', 'im'),
      ],
    }),
    s('recolectar', 'verb', {
      definition: 'juntar frutos, plantas o cosas',
      definitionPt: 'juntar frutos, plantas ou coisas',
      translationPt: 'coletar, colher', english: 'to gather, to collect', topics: ['actions', 'nature'],
      synonyms: { recoger: 'recolher' },
      examples: [
        x('____ frutos en el bosque.', 'Recolectaban', 'Coletavam frutos na floresta.', 'im'),
        x('____ ropa para los vecinos.', 'Recolectamos', 'Coletamos roupa para os vizinhos.', 'pp'),
        x('Salió a ____ setas.', 'recolectar', 'Saiu para colher cogumelos.', 'inf'),
      ],
    }),
    s('réplica', 'noun', {
      definition: 'copia exacta de una obra; también, respuesta a lo que otro dice',
      definitionPt: 'cópia exata de uma obra; também, resposta ao que outro diz',
      translationPt: 'réplica', english: 'replica; reply', gender: 'f', topics: ['descriptions', 'communication'],
      examples: [
        x('Visitamos la ____ de la gruta.', 'réplica', 'Visitamos a réplica da gruta.', 'pp'),
        x('Su ____ fue muy rápida.', 'réplica', 'A réplica dele foi muito rápida.', 'pp'),
        x('Venden ____ en la tienda.', 'réplicas', 'Vendem réplicas na loja.'),
      ],
    }),
    s('copia', 'noun', {
      definition: 'cosa hecha igual que otra',
      definitionPt: 'coisa feita igual a outra',
      translationPt: 'cópia', english: 'copy', gender: 'f', topics: ['descriptions'],
      antonym: ['original', 'original'],
      examples: [
        x('Es una ____ perfecta.', 'copia', 'É uma cópia perfeita.'),
        x('Haz dos ____ de la llave.', 'copias', 'Faça duas cópias da chave.', 'i'),
        x('Guarda una ____ del archivo.', 'copia', 'Guarde uma cópia do arquivo.', 'i'),
      ],
    }),
    s('hallazgo', 'noun', {
      definition: 'cosa importante que alguien encuentra',
      definitionPt: 'coisa importante que alguém encontra',
      translationPt: 'achado, descoberta', english: 'find, discovery', gender: 'm', topics: ['actions'],
      synonyms: { descubrimiento: 'descoberta' },
      examples: [
        x('El ____ salió en todos los periódicos.', 'hallazgo', 'O achado saiu em todos os jornais.', 'pp'),
        x('Nadie creyó en su ____.', 'hallazgo', 'Ninguém acreditou na descoberta dele.', 'pp'),
        x('Los ____ están en el museo.', 'hallazgos', 'Os achados estão no museu.'),
      ],
    }),
    s('adaptación', 'noun', {
      definition: 'cambio para vivir mejor en un lugar; también, versión nueva de una obra',
      definitionPt: 'mudança para viver melhor num lugar; também, versão nova de uma obra',
      translationPt: 'adaptação', english: 'adaptation', gender: 'f', topics: ['nature', 'hobbies'],
      examples: [
        x('La ____ al frío llevó siglos.', 'adaptación', 'A adaptação ao frio levou séculos.', 'pp'),
        x('Es una ____ de la novela.', 'adaptación', 'É uma adaptação do romance.'),
        x('El período de ____ fue corto.', 'adaptación', 'O período de adaptação foi curto.', 'pp'),
      ],
    }),
    s('subterráneo', 'adjective', {
      definition: 'que está bajo la tierra',
      definitionPt: 'que fica embaixo da terra',
      translationPt: 'subterrâneo', english: 'underground', topics: ['places', 'descriptions'],
      examples: [
        x('Hay un río ____.', 'subterráneo', 'Há um rio subterrâneo.'),
        x('Exploraron galerías ____.', 'subterráneas', 'Exploraram galerias subterrâneas.', 'pp'),
        x('Dejé el coche en un aparcamiento ____.', 'subterráneo', 'Deixei o carro num estacionamento subterrâneo.', 'pp'),
      ],
    }),
    s('rasgo', 'noun', {
      definition: 'característica de una cara o de una persona',
      definitionPt: 'característica de um rosto ou de uma pessoa',
      translationPt: 'traço', english: 'feature, trait', gender: 'm', topics: ['people', 'descriptions'],
      examples: [
        x('Tiene los ____ de su abuela.', 'rasgos', 'Tem os traços da avó.'),
        x('La paciencia es su mejor ____.', 'rasgo', 'A paciência é o melhor traço dele.'),
        x('Es un ____ típico de la época.', 'rasgo', 'É um traço típico da época.'),
      ],
    }),
    s('mandíbula', 'noun', {
      definition: 'hueso de la cara donde están los dientes de abajo',
      definitionPt: 'osso do rosto onde ficam os dentes de baixo',
      translationPt: 'mandíbula', english: 'jaw', gender: 'f', topics: ['health'],
      examples: [
        x('Me duele la ____ de reír.', 'mandíbula', 'Minha mandíbula dói de tanto rir.'),
        x('El tiburón abrió las ____.', 'mandíbulas', 'O tubarão abriu as mandíbulas.', 'pp'),
        x('Una ____ cambió la teoría.', 'mandíbula', 'Uma mandíbula mudou a teoria.', 'pp'),
      ],
    }),
    s('descendiente', 'noun', {
      definition: 'hijo, nieto o familiar que viene después',
      definitionPt: 'filho, neto ou parente que vem depois',
      translationPt: 'descendente', english: 'descendant', gender: 'm', topics: ['people'],
      antonym: ['antepasado', 'antepassado'],
      examples: [
        x('Es ____ de vascos.', 'descendiente', 'É descendente de bascos.'),
        x('No dejó ____.', 'descendientes', 'Não deixou descendentes.', 'pp'),
        x('Una ____ de la niña abrió el museo.', 'descendiente', 'Uma descendente da menina abriu o museu.', 'pp'),
      ],
    }),
    s('grabado', 'noun', {
      definition: 'dibujo hecho cortando piedra, madera o metal',
      definitionPt: 'desenho feito cortando pedra, madeira ou metal',
      translationPt: 'gravura', english: 'engraving', gender: 'm', topics: ['hobbies', 'descriptions'],
      examples: [
        x('El ____ muestra un caballo.', 'grabado', 'A gravura mostra um cavalo.'),
        x('Compré dos ____ antiguos.', 'grabados', 'Comprei duas gravuras antigas.', 'pp'),
        x('Los ____ apenas se ven.', 'grabados', 'As gravuras mal se veem.'),
      ],
    }),
    s('laguna', 'noun', {
      definition: 'lago pequeño; también, parte que falta en un texto o en la memoria',
      definitionPt: 'lago pequeno; também, parte que falta num texto ou na memória',
      translationPt: 'lagoa; lacuna', english: 'small lake; gap', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ se seca en verano.', 'laguna', 'A lagoa seca no verão.'),
        x('Tengo una ____ sobre aquel día.', 'laguna', 'Tenho um branco sobre aquele dia.'),
        x('Hay ____ en su teoría.', 'lagunas', 'Há lacunas na teoria dele.'),
      ],
    }),
    s('trazar', 'verb', {
      definition: 'dibujar una línea; también, hacer un plan',
      definitionPt: 'desenhar uma linha; também, fazer um plano',
      translationPt: 'traçar', english: 'to draw, to trace', topics: ['actions', 'hobbies'],
      examples: [
        x('____ un mapa de la gruta.', 'Trazaron', 'Traçaram um mapa da gruta.', 'pp'),
        x('____ una línea recta.', 'Traza', 'Trace uma linha reta.', 'i'),
        x('Es hora de ____ un plan.', 'trazar', 'É hora de traçar um plano.'),
      ],
    }),
    s('oscilar', 'verb', {
      definition: 'moverse de un lado a otro; variar entre dos límites',
      definitionPt: 'mover-se de um lado para outro; variar entre dois limites',
      translationPt: 'oscilar', english: 'to swing, to range', topics: ['actions', 'descriptions'],
      synonyms: { variar: 'variar' },
      examples: [
        x('La temperatura ____ poco aquí dentro.', 'oscila', 'A temperatura oscila pouco aqui dentro.'),
        x('Los precios ____ entre diez y veinte.', 'oscilan', 'Os preços oscilam entre dez e vinte.'),
        x('La lámpara ____ con el viento.', 'oscilaba', 'A lâmpada oscilava com o vento.', 'im'),
      ],
    }),
    s('estimado', 'adjective', {
      definition: 'querido, en cartas formales; también, calculado más o menos',
      definitionPt: 'querido, em cartas formais; também, calculado mais ou menos',
      translationPt: 'prezado; estimado', english: 'dear; estimated', topics: ['communication', 'descriptions'],
      examples: [
        x('____ señor: le escribo por una duda.', 'Estimado', 'Prezado senhor: escrevo por causa de uma dúvida.'),
        x('La edad ____ es de veinte años.', 'estimada', 'A idade estimada é de vinte anos.'),
        x('____ vecinos, no hay agua.', 'Estimados', 'Prezados vizinhos, não há água.'),
      ],
    }),
    s('historiador', 'noun', {
      definition: 'persona que estudia el pasado',
      definitionPt: 'pessoa que estuda o passado',
      translationPt: 'historiador', english: 'historian', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ discutió con el guía.', 'historiador', 'O historiador discutiu com o guia.', 'pp'),
        x('Una ____ encontró las cartas.', 'historiadora', 'Uma historiadora encontrou as cartas.', 'pp', { wrong: ['cocinera', 'abogada', 'bailarina'] }),
        x('Los ____ no se ponen de acuerdo.', 'historiadores', 'Os historiadores não chegam a um acordo.'),
      ],
    }),
    s('primario', 'adjective', {
      definition: 'básico o que va antes que lo demás',
      definitionPt: 'básico ou que vem antes do resto',
      translationPt: 'primário', english: 'primary', topics: ['descriptions'],
      antonym: ['secundario', 'secundário'],
      examples: [
        x('Rojo es un color ____.', 'primario', 'Vermelho é uma cor primária.'),
        x('Estudió en una escuela ____ rural.', 'primaria', 'Estudou numa escola primária rural.', 'pp'),
        x('Cubren las necesidades ____.', 'primarias', 'Cobrem as necessidades primárias.'),
      ],
    }),
    s('clasificación', 'noun', {
      definition: 'acción de ordenar por grupos; también, lista de resultados',
      definitionPt: 'ação de ordenar por grupos; também, lista de resultados',
      translationPt: 'classificação', english: 'classification; standings', gender: 'f', topics: ['descriptions', 'sports'],
      examples: [
        x('La ____ de los huesos es lenta.', 'clasificación', 'A classificação dos ossos é lenta.'),
        x('Mi equipo es último en la ____.', 'clasificación', 'Meu time é o último na classificação.'),
        x('Cambiaron la ____ de las especies.', 'clasificación', 'Mudaram a classificação das espécies.', 'pp'),
      ],
    }),
    s('suposición', 'noun', {
      definition: 'idea que se cree cierta sin tener pruebas',
      definitionPt: 'ideia que se acredita ser verdadeira sem provas',
      translationPt: 'suposição', english: 'assumption, guess', gender: 'f', topics: ['communication'],
      antonym: ['certeza', 'certeza'],
      examples: [
        x('Es solo una ____.', 'suposición', 'É só uma suposição.'),
        x('La ____ resultó cierta.', 'suposición', 'A suposição se revelou verdadeira.', 'pp'),
        x('No me vengas con ____.', 'suposiciones', 'Não me venha com suposições.', 'i'),
      ],
    }),
    s('yacimiento', 'noun', {
      definition: 'lugar con restos antiguos o minerales bajo la tierra',
      definitionPt: 'lugar com restos antigos ou minerais embaixo da terra',
      translationPt: 'sítio arqueológico; jazida', english: 'archaeological site; deposit', gender: 'm', topics: ['places', 'nature'],
      examples: [
        x('El ____ abre solo en verano.', 'yacimiento', 'O sítio arqueológico abre só no verão.'),
        x('Descubrieron un ____ de cobre.', 'yacimiento', 'Descobriram uma jazida de cobre.', 'pp'),
        x('Trabaja en tres ____.', 'yacimientos', 'Trabalha em três sítios arqueológicos.'),
      ],
    }),
    s('autenticidad', 'noun', {
      definition: 'cualidad de lo que es real y no falso',
      definitionPt: 'qualidade do que é real e não falso',
      translationPt: 'autenticidade', english: 'authenticity', gender: 'f', topics: ['descriptions'],
      antonym: ['falsedad', 'falsidade'],
      examples: [
        x('Dudaron de la ____ de las pinturas.', 'autenticidad', 'Duvidaram da autenticidade das pinturas.', 'pp'),
        x('Un certificado prueba su ____.', 'autenticidad', 'Um certificado prova a sua autenticidade.'),
        x('Me gusta la ____ de este bar.', 'autenticidad', 'Gosto da autenticidade deste bar.'),
      ],
    }),
    s('prehistórico', 'adjective', {
      definition: 'de la época anterior a la escritura; en broma, muy antiguo',
      definitionPt: 'da época anterior à escrita; de brincadeira, muito antigo',
      translationPt: 'pré-histórico', english: 'prehistoric', topics: ['time', 'descriptions'],
      examples: [
        x('Es arte ____.', 'prehistórico', 'É arte pré-histórica.'),
        x('Mi teléfono es ____.', 'prehistórico', 'Meu telefone é pré-histórico.'),
        x('Hallaron herramientas ____.', 'prehistóricas', 'Acharam ferramentas pré-históricas.', 'pp'),
      ],
    }),
    s('nómada', 'adjective', {
      definition: 'que no vive siempre en el mismo sitio',
      definitionPt: 'que não mora sempre no mesmo lugar',
      translationPt: 'nômade', english: 'nomadic', topics: ['people', 'time'],
      antonym: ['sedentario', 'sedentário'],
      examples: [
        x('Llevo una vida ____.', 'nómada', 'Levo uma vida nômade.'),
        x('Eran pueblos ____.', 'nómadas', 'Eram povos nômades.', 'im'),
        x('Conocí a una familia ____.', 'nómada', 'Conheci uma família nômade.', 'pp'),
      ],
    }),
    s('chamán', 'noun', {
      definition: 'persona que en algunos pueblos cura y habla con los espíritus',
      definitionPt: 'pessoa que em alguns povos cura e fala com os espíritos',
      translationPt: 'xamã', english: 'shaman', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ cantaba toda la noche.', 'chamán', 'O xamã cantava a noite toda.', 'im'),
        x('Quizá las pintó un ____.', 'chamán', 'Talvez um xamã as tenha pintado.', 'pp'),
        x('Los ____ conocían las plantas.', 'chamanes', 'Os xamãs conheciam as plantas.', 'im'),
      ],
    }),
    s('recolector', 'noun', {
      definition: 'persona que junta frutos o cosechas',
      definitionPt: 'pessoa que junta frutos ou colheitas',
      translationPt: 'coletor, colhedor', english: 'gatherer, picker', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Eran ____ y pescadores.', 'recolectores', 'Eram coletores e pescadores.', 'im'),
        x('Un ____ de setas halló la entrada.', 'recolector', 'Um colhedor de cogumelos achou a entrada.', 'pp'),
        x('Mi madre es ____ de algas.', 'recolectora', 'Minha mãe é colhedora de algas.', 'p', { wrong: ['vecina', 'profesora', 'periodista'] }),
      ],
    }),
    s('pigmento', 'noun', {
      definition: 'sustancia que da color',
      definitionPt: 'substância que dá cor',
      translationPt: 'pigmento', english: 'pigment', gender: 'm', topics: ['hobbies', 'descriptions'],
      examples: [
        x('El ____ rojo venía de la tierra.', 'pigmento', 'O pigmento vermelho vinha da terra.', 'im'),
        x('Mezclaban ____ con grasa.', 'pigmentos', 'Misturavam pigmentos com gordura.', 'im'),
        x('El ____ resistió miles de años.', 'pigmento', 'O pigmento resistiu milhares de anos.', 'pp'),
      ],
    }),
    s('descubridor', 'noun', {
      definition: 'persona que encuentra algo desconocido',
      definitionPt: 'pessoa que encontra algo desconhecido',
      translationPt: 'descobridor', english: 'discoverer', gender: 'm', topics: ['people'],
      examples: [
        x('Murió sin fama el ____.', 'descubridor', 'O descobridor morreu sem fama.', 'pp'),
        x('La ____ tenía ocho años.', 'descubridora', 'A descobridora tinha oito anos.', 'im', { wrong: ['escritora', 'vecina', 'profesora'] }),
        x('Los ____ eran dos pastores.', 'descubridores', 'Os descobridores eram dois pastores.', 'im'),
      ],
    }),
    s('humanidad', 'noun', {
      definition: 'conjunto de todas las personas; también, bondad',
      definitionPt: 'conjunto de todas as pessoas; também, bondade',
      translationPt: 'humanidade', english: 'humanity', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x('Es un tesoro de la ____.', 'humanidad', 'É um tesouro da humanidade.'),
        x('Nos trataron con ____.', 'humanidad', 'Trataram-nos com humanidade.', 'pp'),
        x('La ____ siempre ha pintado.', 'humanidad', 'A humanidade sempre pintou.'),
      ],
    }),
    s('individuo', 'noun', {
      definition: 'cada persona o ser, visto por separado',
      definitionPt: 'cada pessoa ou ser, visto separadamente',
      translationPt: 'indivíduo', english: 'individual', gender: 'm', topics: ['people'],
      examples: [
        x('Cada ____ tenía una tarea.', 'individuo', 'Cada indivíduo tinha uma tarefa.', 'im'),
        x('Un ____ extraño preguntó por ti.', 'individuo', 'Um indivíduo estranho perguntou por você.', 'pp'),
        x('El grupo era de veinte ____.', 'individuos', 'O grupo era de vinte indivíduos.', 'im'),
      ],
    }),
    s('criterio', 'noun', {
      definition: 'regla para juzgar o elegir; también, buen juicio',
      definitionPt: 'regra para julgar ou escolher; também, bom senso',
      translationPt: 'critério', english: 'criterion; judgment', gender: 'm', topics: ['descriptions', 'communication'],
      examples: [
        x('¿Con qué ____ lo eligieron?', 'criterio', 'Com que critério o escolheram?', 'pp'),
        x('Confío en tu ____.', 'criterio', 'Confio no seu critério.'),
        x('Los ____ no están claros.', 'criterios', 'Os critérios não estão claros.'),
      ],
    }),
    s('coincidencia', 'noun', {
      definition: 'dos cosas que pasan a la vez por casualidad',
      definitionPt: 'duas coisas que acontecem ao mesmo tempo por acaso',
      translationPt: 'coincidência', english: 'coincidence', gender: 'f', topics: ['time'],
      synonyms: { casualidad: 'casualidade' },
      examples: [
        x('¡Qué ____! Yo también soy de allí.', 'coincidencia', 'Que coincidência! Eu também sou de lá.'),
        x('No creo en las ____.', 'coincidencias', 'Não acredito em coincidências.'),
        x('Fue pura ____.', 'coincidencia', 'Foi pura coincidência.', 'pp'),
      ],
    }),
    s('probabilidad', 'noun', {
      definition: 'posibilidad de que algo ocurra',
      definitionPt: 'possibilidade de que algo aconteça',
      translationPt: 'probabilidade', english: 'probability', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Hay una alta ____ de lluvia.', 'probabilidad', 'Há uma alta probabilidade de chuva.'),
        x('La ____ de ganar es mínima.', 'probabilidad', 'A probabilidade de ganhar é mínima.'),
        x('Calculó todas las ____.', 'probabilidades', 'Calculou todas as probabilidades.', 'pp'),
      ],
    }),
    s('exploración', 'noun', {
      definition: 'acción de recorrer un lugar para conocerlo; también, examen médico',
      definitionPt: 'ação de percorrer um lugar para conhecê-lo; também, exame médico',
      translationPt: 'exploração; exame', english: 'exploration; examination', gender: 'f', topics: ['actions', 'health'],
      examples: [
        x('La ____ terminó en una pared.', 'exploración', 'A exploração terminou numa parede.', 'pp'),
        x('Sueña con la ____ espacial.', 'exploración', 'Sonha com a exploração espacial.'),
        x('Tras la ____, la doctora sonrió.', 'exploración', 'Depois do exame, a doutora sorriu.', 'pp'),
      ],
    }),
    s('precedente', 'noun', {
      definition: 'hecho anterior que sirve de ejemplo',
      definitionPt: 'fato anterior que serve de exemplo',
      translationPt: 'precedente', english: 'precedent', gender: 'm', topics: ['time', 'descriptions'],
      examples: [
        x('Es un caso sin ____.', 'precedentes', 'É um caso sem precedentes.'),
        x('Esto crea un mal ____.', 'precedente', 'Isso cria um mau precedente.'),
        x('No había ningún ____.', 'precedente', 'Não havia nenhum precedente.', 'im'),
      ],
    }),
    s('ausente', 'adjective', {
      definition: 'que no está en el lugar; también, distraído',
      definitionPt: 'que não está no lugar; também, distraído',
      translationPt: 'ausente', english: 'absent', topics: ['people', 'places'],
      antonym: ['presente', 'presente'],
      examples: [
        x('Tres alumnos están ____.', 'ausentes', 'Três alunos estão ausentes.'),
        x('Tenía la mirada ____.', 'ausente', 'Tinha o olhar ausente.', 'im'),
        x('El sol estuvo ____ toda la semana.', 'ausente', 'O sol esteve ausente a semana toda.', 'pp'),
      ],
    }),
    s('expediente', 'noun', {
      definition: 'conjunto de papeles sobre un asunto o una persona',
      definitionPt: 'conjunto de papéis sobre um assunto ou uma pessoa',
      translationPt: 'processo, dossiê, histórico', english: 'file, record', gender: 'm', topics: ['work', 'communication'],
      examples: [
        x('El ____ tiene mil páginas.', 'expediente', 'O processo tem mil páginas.'),
        x('Perdieron mi ____.', 'expediente', 'Perderam o meu processo.', 'pp'),
        x('Tiene un buen ____ académico.', 'expediente', 'Tem um bom histórico acadêmico.'),
      ],
    }),
    s('vestigio', 'noun', {
      definition: 'resto o señal que queda de algo que ya no existe',
      definitionPt: 'resto ou sinal que fica de algo que já não existe',
      translationPt: 'vestígio', english: 'vestige, trace', gender: 'm', topics: ['time'],
      examples: [
        x('No quedó ni un ____.', 'vestigio', 'Não restou nem um vestígio.', 'pp'),
        x('Son ____ de otra época.', 'vestigios', 'São vestígios de outra época.'),
        x('El humo es el único ____ del fuego.', 'vestigio', 'A fumaça é o único vestígio do fogo.'),
      ],
    }),
  ],
  ...altamiraTalk,
}
