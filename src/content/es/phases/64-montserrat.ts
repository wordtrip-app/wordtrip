import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { montserratTalk } from '../phrases/b2-montserrat.ts'

// City 64: Montserrat. The monastery in the rocks: silence, faith and gratitude.

const s = spanishSense('B2')

export const phase64: Phase = {
  id: 'es:b2:14',
  number: 64,
  cefr: 'B2',
  city: 'Montserrat',
  region: 'Espanha',
  arrival: 'O trenzinho sobe entre rochas que parecem dedos de gigante. Lá em cima, um mosteiro de mil anos e um coro de meninos que canta ao meio-dia. Aqui o celular quase não pega, e ninguém reclama.',
  senses: [
    s('monasterio', 'noun', {
      definition: 'edificio donde viven y rezan los monjes',
      definitionPt: 'prédio onde os monges vivem e rezam',
      translationPt: 'mosteiro', english: 'monastery', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ cuelga de la montaña.', 'monasterio', 'O mosteiro se pendura na montanha.'),
        x('Pasé una semana en un ____.', 'monasterio', 'Passei uma semana num mosteiro.', 'pp'),
        x('Los ____ guardaban los libros.', 'monasterios', 'Os mosteiros guardavam os livros.', 'im'),
      ],
    }),
    s('peregrino', 'noun', {
      definition: 'persona que viaja a un lugar santo',
      definitionPt: 'pessoa que viaja a um lugar santo',
      translationPt: 'peregrino', english: 'pilgrim', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ llegó descalzo.', 'peregrino', 'O peregrino chegou descalço.', 'pp'),
        x('Miles de ____ suben de noche.', 'peregrinos', 'Milhares de peregrinos sobem à noite.'),
        x('Una ____ me ofreció agua.', 'peregrina', 'Uma peregrina me ofereceu água.', 'pp', { wrong: ['cocinera', 'abogada', 'bailarina'] }),
      ],
    }),
    s('capilla', 'noun', {
      definition: 'iglesia muy pequeña o parte de una iglesia',
      definitionPt: 'igreja muito pequena ou parte de uma igreja',
      translationPt: 'capela', english: 'chapel', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ está excavada en la roca.', 'capilla', 'A capela é escavada na rocha.'),
        x('Se casaron en una ____ vacía.', 'capilla', 'Casaram-se numa capela vazia.', 'pp'),
        x('Hay doce ____ en el camino.', 'capillas', 'Há doze capelas no caminho.'),
      ],
    }),
    s('meditación', 'noun', {
      definition: 'práctica de estar en silencio y calmar la mente',
      definitionPt: 'prática de ficar em silêncio e acalmar a mente',
      translationPt: 'meditação', english: 'meditation', gender: 'f', topics: ['health', 'feelings'],
      examples: [
        x('La ____ empieza a las seis.', 'meditación', 'A meditação começa às seis.'),
        x('Hago diez minutos de ____.', 'meditación', 'Faço dez minutos de meditação.'),
        x('La ____ me quitó el insomnio.', 'meditación', 'A meditação me tirou a insônia.', 'pp'),
      ],
    }),
    s('meditar', 'verb', {
      definition: 'sentarse en silencio y calmar la mente; también, pensar mucho algo',
      definitionPt: 'sentar-se em silêncio e acalmar a mente; também, pensar muito em algo',
      translationPt: 'meditar', english: 'to meditate', topics: ['actions', 'feelings'],
      examples: [
        x('____ mirando el valle.', 'Medita', 'Medita olhando o vale.'),
        x('Intenté ____ y me dormí.', 'meditar', 'Tentei meditar e dormi.', 'inf'),
        x('____ la respuesta tres días.', 'Meditó', 'Meditou sobre a resposta por três dias.', 'pp'),
      ],
    }),
    s('milagroso', 'adjective', {
      definition: 'que hace cosas imposibles de explicar',
      definitionPt: 'que faz coisas impossíveis de explicar',
      translationPt: 'milagroso', english: 'miraculous', topics: ['descriptions'],
      examples: [
        x('Dicen que el agua es ____.', 'milagrosa', 'Dizem que a água é milagrosa.'),
        x('No existe el remedio ____.', 'milagroso', 'Não existe remédio milagroso.'),
        x('Cuentan curas ____.', 'milagrosas', 'Contam curas milagrosas.'),
      ],
    }),
    s('retiro', 'noun', {
      definition: 'tiempo de descanso lejos de todo; también, acción de sacar dinero',
      definitionPt: 'tempo de descanso longe de tudo; também, ato de sacar dinheiro',
      translationPt: 'retiro; saque', english: 'retreat; withdrawal', gender: 'm', topics: ['feelings', 'money'],
      examples: [
        x('Hizo un ____ de silencio.', 'retiro', 'Fez um retiro de silêncio.', 'pp'),
        x('El ____ dura cinco días.', 'retiro', 'O retiro dura cinco dias.'),
        x('Hay un límite de ____ al día.', 'retiros', 'Há um limite de saques por dia.'),
      ],
    }),
    s('reflexión', 'noun', {
      definition: 'pensamiento profundo sobre algo',
      definitionPt: 'pensamento profundo sobre algo',
      translationPt: 'reflexão', english: 'reflection', gender: 'f', topics: ['communication', 'feelings'],
      examples: [
        x('Me dejó una ____ bonita.', 'reflexión', 'Deixou-me uma reflexão bonita.', 'pp'),
        x('Tras una larga ____, dijo que no.', 'reflexión', 'Depois de uma longa reflexão, disse que não.', 'pp'),
        x('Escribe sus ____ en un cuaderno.', 'reflexiones', 'Escreve as suas reflexões num caderno.'),
      ],
    }),
    s('reflexionar', 'verb', {
      definition: 'pensar con calma sobre algo',
      definitionPt: 'pensar com calma sobre algo',
      translationPt: 'refletir', english: 'to reflect', topics: ['communication', 'feelings'],
      synonyms: { pensar: 'pensar' },
      examples: [
        x('____ antes de contestar.', 'Reflexiona', 'Reflita antes de responder.', 'i'),
        x('Subí para ____ sobre mi vida.', 'reflexionar', 'Subi para refletir sobre a minha vida.', 'inf'),
        x('____ juntos un buen rato.', 'Reflexionamos', 'Refletimos juntos por um bom tempo.', 'pp'),
      ],
    }),
    s('serenidad', 'noun', {
      definition: 'calma interior, sobre todo en momentos difíciles',
      definitionPt: 'calma interior, principalmente em momentos difíceis',
      translationPt: 'serenidade', english: 'serenity', gender: 'f', topics: ['feelings'],
      synonyms: { calma: 'calma' },
      examples: [
        x('Aceptó la noticia con ____.', 'serenidad', 'Aceitou a notícia com serenidade.', 'pp'),
        x('Su voz da ____.', 'serenidad', 'A voz dele dá serenidade.'),
        x('Perdí la ____ en el atasco.', 'serenidad', 'Perdi a serenidade no engarrafamento.', 'pp'),
      ],
    }),
    s('armonía', 'noun', {
      definition: 'buena relación entre las partes de algo',
      definitionPt: 'boa relação entre as partes de algo',
      translationPt: 'harmonia', english: 'harmony', gender: 'f', topics: ['feelings', 'music'],
      examples: [
        x('Viven en ____ con el bosque.', 'armonía', 'Vivem em harmonia com a floresta.'),
        x('La ____ de las voces emociona.', 'armonía', 'A harmonia das vozes emociona.'),
        x('Un grito rompió la ____.', 'armonía', 'Um grito quebrou a harmonia.', 'pp'),
      ],
    }),
    s('himno', 'noun', {
      definition: 'canción solemne de un país, un equipo o una religión',
      definitionPt: 'canção solene de um país, um time ou uma religião',
      translationPt: 'hino', english: 'anthem, hymn', gender: 'm', topics: ['music'],
      examples: [
        x('El coro canta un ____ a la Virgen.', 'himno', 'O coro canta um hino à Virgem.'),
        x('Se sabe el ____ de su equipo.', 'himno', 'Sabe o hino do seu time.'),
        x('Los ____ antiguos no tienen autor.', 'himnos', 'Os hinos antigos não têm autor.'),
      ],
    }),
    s('devoción', 'noun', {
      definition: 'amor profundo por Dios, por alguien o por algo',
      definitionPt: 'amor profundo por Deus, por alguém ou por algo',
      translationPt: 'devoção', english: 'devotion', gender: 'f', topics: ['feelings', 'people'],
      examples: [
        x('Besa la medalla con ____.', 'devoción', 'Beija a medalha com devoção.'),
        x('Cuida a su padre con ____.', 'devoción', 'Cuida do pai com devoção.'),
        x('La ____ llenó la montaña.', 'devoción', 'A devoção encheu a montanha.', 'pp'),
      ],
    }),
    s('devoto', 'adjective', {
      definition: 'muy religioso o muy fiel a algo',
      definitionPt: 'muito religioso ou muito fiel a algo',
      translationPt: 'devoto', english: 'devout', topics: ['people'],
      examples: [
        x('Mi abuela era muy ____.', 'devota', 'Minha avó era muito devota.', 'im'),
        x('Es ____ de la Virgen morena.', 'devoto', 'É devoto da Virgem morena.'),
        x('Los grupos ____ llegan cantando.', 'devotos', 'Os grupos devotos chegam cantando.'),
      ],
    }),
    s('humildad', 'noun', {
      definition: 'cualidad de quien no se cree mejor que otros',
      definitionPt: 'qualidade de quem não se acha melhor que os outros',
      translationPt: 'humildade', english: 'humility', gender: 'f', topics: ['people'],
      antonym: ['orgullo', 'orgulho'],
      examples: [
        x('Reconoció su error con ____.', 'humildad', 'Reconheceu o seu erro com humildade.', 'pp'),
        x('La ____ no se anuncia.', 'humildad', 'A humildade não se anuncia.'),
        x('Ganó sin perder la ____.', 'humildad', 'Ganhou sem perder a humildade.', 'pp'),
      ],
    }),
    s('gratitud', 'noun', {
      definition: 'sentimiento de querer dar las gracias',
      definitionPt: 'sentimento de querer agradecer',
      translationPt: 'gratidão', english: 'gratitude', gender: 'f', topics: ['feelings'],
      antonym: ['ingratitud', 'ingratidão'],
      examples: [
        x('Anota tres motivos de ____.', 'gratitud', 'Anote três motivos de gratidão.', 'i'),
        x('Siento ____ por este silencio.', 'gratitud', 'Sinto gratidão por este silêncio.'),
        x('Dejaron flores en señal de ____.', 'gratitud', 'Deixaram flores em sinal de gratidão.', 'pp'),
      ],
    }),
    s('compasión', 'noun', {
      definition: 'tristeza por el dolor de otro y ganas de ayudar',
      definitionPt: 'tristeza pela dor de outro e vontade de ajudar',
      translationPt: 'compaixão', english: 'compassion', gender: 'f', topics: ['feelings'],
      synonyms: { piedad: 'piedade' },
      examples: [
        x('Miró al herido con ____.', 'compasión', 'Olhou para o ferido com compaixão.', 'pp'),
        x('La ____ empieza por uno mismo.', 'compasión', 'A compaixão começa por si mesmo.'),
        x('No quiero tu ____, quiero tu ayuda.', 'compasión', 'Não quero a sua compaixão, quero a sua ajuda.'),
      ],
    }),
    s('caridad', 'noun', {
      definition: 'ayuda a los pobres sin esperar nada',
      definitionPt: 'ajuda aos pobres sem esperar nada',
      translationPt: 'caridade', english: 'charity', gender: 'f', topics: ['people', 'money'],
      examples: [
        x('Vivían de la ____.', 'caridad', 'Viviam da caridade.', 'im'),
        x('Dieron la comida por ____.', 'caridad', 'Deram a comida por caridade.', 'pp'),
        x('La ____ no debe humillar.', 'caridad', 'A caridade não deve humilhar.'),
      ],
    }),
    s('bondad', 'noun', {
      definition: 'cualidad de la persona buena',
      definitionPt: 'qualidade da pessoa boa',
      translationPt: 'bondade', english: 'kindness', gender: 'f', topics: ['people'],
      antonym: ['maldad', 'maldade'],
      examples: [
        x('Su ____ me desarma.', 'bondad', 'A bondade dela me desarma.'),
        x('¿Tendría la ____ de cerrar la puerta?', 'bondad', 'Teria a bondade de fechar a porta?', 'c'),
        x('Creo en la ____ de la gente.', 'bondad', 'Acredito na bondade das pessoas.'),
      ],
    }),
    s('eternidad', 'noun', {
      definition: 'tiempo sin fin',
      definitionPt: 'tempo sem fim',
      translationPt: 'eternidade', english: 'eternity', gender: 'f', topics: ['time'],
      examples: [
        x('Esperé una ____ en la cola.', 'eternidad', 'Esperei uma eternidade na fila.', 'pp'),
        x('Los monjes piensan en la ____.', 'eternidad', 'Os monges pensam na eternidade.'),
        x('Un minuto de silencio parece una ____.', 'eternidad', 'Um minuto de silêncio parece uma eternidade.'),
      ],
    }),
    s('profundamente', 'adverb', {
      definition: 'mucho, de forma intensa',
      definitionPt: 'muito, de forma intensa',
      translationPt: 'profundamente', english: 'deeply', topics: ['descriptions', 'feelings'],
      examples: [
        x('Respira ____.', 'profundamente', 'Respire profundamente.', 'i'),
        x('Dormía ____ cuando sonó la campana.', 'profundamente', 'Dormia profundamente quando o sino tocou.', 'im'),
        x('Lo siento ____.', 'profundamente', 'Sinto muitíssimo.'),
      ],
    }),
    s('plenamente', 'adverb', {
      definition: 'del todo, por completo',
      definitionPt: 'totalmente, por completo',
      translationPt: 'plenamente', english: 'fully', topics: ['descriptions'],
      synonyms: { totalmente: 'totalmente' },
      examples: [
        x('Confío ____ en ti.', 'plenamente', 'Confio plenamente em você.'),
        x('Vive ____ cada día.', 'plenamente', 'Vive plenamente cada dia.'),
        x('Se recuperó ____.', 'plenamente', 'Recuperou-se plenamente.', 'pp'),
      ],
    }),
    s('modesto', 'adjective', {
      definition: 'sencillo, que no presume',
      definitionPt: 'simples, que não se gaba',
      translationPt: 'modesto', english: 'modest', topics: ['people', 'descriptions'],
      synonyms: { humilde: 'humilde' }, antonym: ['presumido', 'convencido'],
      examples: [
        x('La celda es ____: cama y mesa.', 'modesta', 'A cela é modesta: cama e mesa.'),
        x('Es un sabio muy ____.', 'modesto', 'É um sábio muito modesto.'),
        x('Hacen regalos ____.', 'modestos', 'Dão presentes modestos.'),
      ],
    }),
    s('cotidiano', 'adjective', {
      definition: 'de todos los días',
      definitionPt: 'de todos os dias',
      translationPt: 'cotidiano', english: 'everyday', topics: ['time', 'descriptions'],
      synonyms: { diario: 'diário' }, antonym: ['extraordinario', 'extraordinário'],
      examples: [
        x('El silencio es parte de la vida ____.', 'cotidiana', 'O silêncio faz parte da vida cotidiana.'),
        x('Me gustan los gestos ____.', 'cotidianos', 'Gosto dos gestos cotidianos.'),
        x('Lavar platos es un rito ____.', 'cotidiano', 'Lavar pratos é um rito cotidiano.'),
      ],
    }),
    s('aprecio', 'noun', {
      definition: 'cariño y respeto por alguien',
      definitionPt: 'carinho e respeito por alguém',
      translationPt: 'apreço, estima', english: 'esteem, fondness', gender: 'm', topics: ['feelings'],
      synonyms: { cariño: 'carinho' }, antonym: ['desprecio', 'desprezo'],
      examples: [
        x('Le tengo mucho ____ a ese monje.', 'aprecio', 'Tenho muito apreço por esse monge.'),
        x('Se despidió con ____.', 'aprecio', 'Despediu-se com apreço.', 'pp'),
        x('Es una muestra de ____.', 'aprecio', 'É uma demonstração de apreço.'),
      ],
    }),
    s('paciencia', 'noun', {
      definition: 'capacidad de esperar sin enfadarse',
      definitionPt: 'capacidade de esperar sem se irritar',
      translationPt: 'paciência', english: 'patience', gender: 'f', topics: ['feelings', 'time'],
      antonym: ['impaciencia', 'impaciência'],
      examples: [
        x('Ten ____ con los novatos.', 'paciencia', 'Tenha paciência com os novatos.', 'i'),
        x('Se me acabó la ____.', 'paciencia', 'A minha paciência acabou.', 'pp'),
        x('Copiaban libros con ____.', 'paciencia', 'Copiavam livros com paciência.', 'im'),
      ],
    }),
    s('iluminado', 'adjective', {
      definition: 'que tiene luz',
      definitionPt: 'que tem luz',
      translationPt: 'iluminado', english: 'lit up', topics: ['descriptions'],
      antonym: ['oscuro', 'escuro'],
      examples: [
        x('La iglesia está ____ por velas.', 'iluminada', 'A igreja está iluminada por velas.'),
        x('Bajamos por un sendero ____.', 'iluminado', 'Descemos por uma trilha iluminada.', 'pp'),
        x('Se ven ventanas ____ en lo alto.', 'iluminadas', 'Veem-se janelas iluminadas no alto.'),
      ],
    }),
    s('rito', 'noun', {
      definition: 'ceremonia que se repite siempre igual',
      definitionPt: 'cerimônia que se repete sempre igual',
      translationPt: 'rito', english: 'rite', gender: 'm', topics: ['people', 'time'],
      synonyms: { ritual: 'ritual' },
      examples: [
        x('El ____ empieza con una campana.', 'rito', 'O rito começa com um sino.'),
        x('Cada pueblo tiene sus ____.', 'ritos', 'Cada povo tem os seus ritos.'),
        x('Tomar café juntos es nuestro ____.', 'rito', 'Tomar café juntos é o nosso rito.'),
      ],
    }),
    s('admirable', 'adjective', {
      definition: 'que merece admiración',
      definitionPt: 'que merece admiração',
      translationPt: 'admirável', english: 'admirable', topics: ['descriptions', 'people'],
      examples: [
        x('Su calma es ____.', 'admirable', 'A calma dela é admirável.'),
        x('Hicieron un trabajo ____.', 'admirable', 'Fizeram um trabalho admirável.', 'pp'),
        x('Son personas ____.', 'admirables', 'São pessoas admiráveis.'),
      ],
    }),
    s('discípulo', 'noun', {
      definition: 'persona que aprende de un maestro',
      definitionPt: 'pessoa que aprende com um mestre',
      translationPt: 'discípulo', english: 'disciple', gender: 'm', topics: ['people'],
      synonyms: { alumno: 'aluno' }, antonym: ['maestro', 'mestre'],
      examples: [
        x('El maestro habló y el ____ calló.', 'discípulo', 'O mestre falou e o discípulo calou.', 'pp'),
        x('Tenía doce ____.', 'discípulos', 'Tinha doze discípulos.', 'im'),
        x('Fue ____ de un gran músico.', 'discípulo', 'Foi discípulo de um grande músico.', 'pp'),
      ],
    }),
    s('inmóvil', 'adjective', {
      definition: 'que no se mueve',
      definitionPt: 'que não se move',
      translationPt: 'imóvel', english: 'motionless', topics: ['descriptions'],
      synonyms: { quieto: 'quieto' },
      examples: [
        x('La cabra seguía ____ en la roca.', 'inmóvil', 'A cabra continuava imóvel na rocha.', 'im'),
        x('Aguanté una hora ____.', 'inmóvil', 'Aguentei uma hora imóvel.', 'pp'),
        x('Las nubes parecen ____.', 'inmóviles', 'As nuvens parecem imóveis.'),
      ],
    }),
    s('callado', 'adjective', {
      definition: 'que no habla o habla poco',
      definitionPt: 'que não fala ou fala pouco',
      translationPt: 'calado', english: 'quiet', topics: ['people'],
      synonyms: { silencioso: 'silencioso' }, antonym: ['hablador', 'falante'],
      examples: [
        x('Es un hombre ____.', 'callado', 'É um homem calado.'),
        x('Comimos ____, como los monjes.', 'callados', 'Comemos calados, como os monges.', 'pp'),
        x('¿Por qué estás tan ____?', 'callada', 'Por que você está tão calada?'),
      ],
    }),
    s('fundamento', 'noun', {
      definition: 'base sobre la que se apoya una idea o un edificio',
      definitionPt: 'base sobre a qual se apoia uma ideia ou um prédio',
      translationPt: 'fundamento', english: 'foundation, basis', gender: 'm', topics: ['descriptions', 'communication'],
      synonyms: { base: 'base' },
      examples: [
        x('Es una crítica sin ____.', 'fundamento', 'É uma crítica sem fundamento.'),
        x('El ____ de su regla es rezar y trabajar.', 'fundamento', 'O fundamento da regra deles é rezar e trabalhar.'),
        x('Enseña los ____ de la música.', 'fundamentos', 'Ensina os fundamentos da música.'),
      ],
    }),
    s('aliento', 'noun', {
      definition: 'aire que sale de la boca; también, ánimo',
      definitionPt: 'ar que sai da boca; também, ânimo',
      translationPt: 'hálito, fôlego; alento', english: 'breath; encouragement', gender: 'm', topics: ['health', 'feelings'],
      examples: [
        x('Llegué arriba sin ____.', 'aliento', 'Cheguei lá em cima sem fôlego.', 'pp'),
        x('Sus palabras me dieron ____.', 'aliento', 'As palavras dele me deram alento.', 'pp'),
        x('Con el frío se ve el ____.', 'aliento', 'Com o frio se vê o hálito.'),
      ],
    }),
    s('pureza', 'noun', {
      definition: 'estado de lo que está limpio, sin mezcla',
      definitionPt: 'estado do que está limpo, sem mistura',
      translationPt: 'pureza', english: 'purity', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ del aire se nota.', 'pureza', 'A pureza do ar se percebe.'),
        x('Las voces tienen una ____ increíble.', 'pureza', 'As vozes têm uma pureza incrível.'),
        x('El blanco simboliza la ____.', 'pureza', 'O branco simboliza a pureza.'),
      ],
    }),
    s('salvación', 'noun', {
      definition: 'acción de librarse de un peligro o del mal',
      definitionPt: 'ação de se livrar de um perigo ou do mal',
      translationPt: 'salvação', english: 'salvation', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x('Buscaban la ____ del alma.', 'salvación', 'Buscavam a salvação da alma.', 'im'),
        x('Este café fue mi ____.', 'salvación', 'Este café foi a minha salvação.', 'pp'),
        x('La ____ del pueblo fue el tren.', 'salvación', 'A salvação do vilarejo foi o trem.', 'pp'),
      ],
    }),
    s('lecho', 'noun', {
      definition: 'cama, en lenguaje literario; también, fondo de un río',
      definitionPt: 'cama, em linguagem literária; também, fundo de um rio',
      translationPt: 'leito', english: 'bed, riverbed', gender: 'm', topics: ['home', 'nature'],
      synonyms: { cama: 'cama' },
      examples: [
        x('Murió en su ____, rodeado de hijos.', 'lecho', 'Morreu no seu leito, cercado de filhos.', 'pp'),
        x('El ____ del río está seco.', 'lecho', 'O leito do rio está seco.'),
        x('Durmió en un ____ de hojas.', 'lecho', 'Dormiu num leito de folhas.', 'pp'),
      ],
    }),
    s('recitar', 'verb', {
      definition: 'decir versos u oraciones en voz alta de memoria',
      definitionPt: 'dizer versos ou orações em voz alta de cor',
      translationPt: 'recitar', english: 'to recite', topics: ['communication', 'hobbies'],
      examples: [
        x('____ salmos al amanecer.', 'Recitan', 'Recitam salmos ao amanhecer.'),
        x('De niña ____ poemas en las fiestas.', 'recitaba', 'Quando menina eu recitava poemas nas festas.', 'im'),
        x('Sabe ____ la lista de reyes.', 'recitar', 'Sabe recitar a lista de reis.', 'inf'),
      ],
    }),
    s('celestial', 'adjective', {
      definition: 'del cielo; también, delicioso o maravilloso',
      definitionPt: 'do céu; também, delicioso ou maravilhoso',
      translationPt: 'celestial', english: 'heavenly', topics: ['descriptions'],
      examples: [
        x('Cantan con voz ____.', 'celestial', 'Cantam com voz celestial.'),
        x('El postre estaba ____.', 'celestial', 'A sobremesa estava divina.', 'im'),
        x('Mira los mapas ____ del techo.', 'celestiales', 'Olhe os mapas celestes do teto.', 'i'),
      ],
    }),
    s('plegaria', 'noun', {
      definition: 'palabras para pedir algo a Dios',
      definitionPt: 'palavras para pedir algo a Deus',
      translationPt: 'prece', english: 'prayer', gender: 'f', topics: ['people', 'communication'],
      synonyms: { oración: 'oração' },
      examples: [
        x('Encendió una vela y dijo una ____.', 'plegaria', 'Acendeu uma vela e disse uma prece.', 'pp'),
        x('Escuchó mis ____: ¡hay café!', 'plegarias', 'Ouviu as minhas preces: tem café!', 'pp'),
        x('La ____ cambia según la hora.', 'plegaria', 'A prece muda conforme a hora.'),
      ],
    }),
    s('emocional', 'adjective', {
      definition: 'de los sentimientos',
      definitionPt: 'dos sentimentos',
      translationPt: 'emocional', english: 'emotional', topics: ['feelings'],
      examples: [
        x('Fue un viaje muy ____.', 'emocional', 'Foi uma viagem muito emocional.', 'pp'),
        x('Necesita apoyo ____.', 'emocional', 'Precisa de apoio emocional.'),
        x('Tengo lazos ____ con este sitio.', 'emocionales', 'Tenho laços emocionais com este lugar.'),
      ],
    }),
    s('ánimo', 'noun', {
      definition: 'energía para hacer algo; también, palabra para animar a alguien',
      definitionPt: 'energia para fazer algo; também, palavra para animar alguém',
      translationPt: 'ânimo; força!', english: 'spirits, energy; cheer up!', gender: 'm', topics: ['feelings'],
      examples: [
        x('¡____, que ya se ve la cima!', 'Ánimo', 'Força, que já dá para ver o topo!'),
        x('Hoy no tengo ____ de salir.', 'ánimo', 'Hoje não estou com ânimo para sair.'),
        x('El coro nos levantó el ____.', 'ánimo', 'O coro nos levantou o ânimo.', 'pp'),
      ],
    }),
    s('absorber', 'verb', {
      definition: 'tomar un líquido, un olor o una idea por dentro',
      definitionPt: 'tomar um líquido, um cheiro ou uma ideia por dentro',
      translationPt: 'absorver', english: 'to absorb', topics: ['actions'],
      examples: [
        x('La piedra ____ el calor.', 'absorbe', 'A pedra absorve o calor.'),
        x('El trabajo lo ____ por completo.', 'absorbió', 'O trabalho o absorveu por completo.', 'pp'),
        x('Los niños ____ todo.', 'absorben', 'As crianças absorvem tudo.'),
      ],
    }),
    s('cansancio', 'noun', {
      definition: 'falta de fuerzas después de un esfuerzo',
      definitionPt: 'falta de forças depois de um esforço',
      translationPt: 'cansaço', english: 'tiredness', gender: 'm', topics: ['health'],
      synonyms: { fatiga: 'fadiga' }, antonym: ['energía', 'energia'],
      examples: [
        x('El ____ se fue con la ducha.', 'cansancio', 'O cansaço foi embora com o banho.', 'pp'),
        x('Lloró de puro ____.', 'cansancio', 'Chorou de puro cansaço.', 'pp'),
        x('No siento el ____ hasta que paro.', 'cansancio', 'Não sinto o cansaço até parar.'),
      ],
    }),
    s('contemplación', 'noun', {
      definition: 'acción de mirar algo con calma y atención',
      definitionPt: 'ação de olhar algo com calma e atenção',
      translationPt: 'contemplação', english: 'contemplation', gender: 'f', topics: ['feelings'],
      examples: [
        x('Dedican la tarde a la ____.', 'contemplación', 'Dedicam a tarde à contemplação.'),
        x('Pasó horas en ____ del valle.', 'contemplación', 'Passou horas em contemplação do vale.', 'pp'),
        x('Lo echaron sin ____.', 'contemplaciones', 'Expulsaram-no sem cerimônia.', 'pp'),
      ],
    }),
    s('bondadoso', 'adjective', {
      definition: 'que es bueno con todos',
      definitionPt: 'que é bom com todos',
      translationPt: 'bondoso', english: 'kind', topics: ['people'],
      antonym: ['cruel', 'cruel'],
      examples: [
        x('El abad es un hombre ____.', 'bondadoso', 'O abade é um homem bondoso.'),
        x('Tiene una mirada ____.', 'bondadosa', 'Tem um olhar bondoso.'),
        x('Nos acogieron unos monjes ____.', 'bondadosos', 'Uns monges bondosos nos acolheram.', 'pp'),
      ],
    }),
    s('incienso', 'noun', {
      definition: 'sustancia que se quema y huele bien, usada en iglesias',
      definitionPt: 'substância que se queima e cheira bem, usada em igrejas',
      translationPt: 'incenso', english: 'incense', gender: 'm', topics: ['descriptions', 'people'],
      examples: [
        x('Huele a ____ y a cera.', 'incienso', 'Cheira a incenso e a cera.'),
        x('El humo del ____ sube despacio.', 'incienso', 'A fumaça do incenso sobe devagar.'),
        x('Queman ____ los domingos.', 'incienso', 'Queimam incenso aos domingos.'),
      ],
    }),
    s('cremallera', 'noun', {
      definition: 'cierre de metal de la ropa; también, tren de montaña con dientes',
      definitionPt: 'fecho de metal da roupa; também, trem de montanha com dentes',
      translationPt: 'zíper; trem de cremalheira', english: 'zipper; rack railway', gender: 'f', topics: ['descriptions', 'transport'],
      examples: [
        x('Súbete la ____, hace frío.', 'cremallera', 'Suba o zíper, está frio.', 'i'),
        x('La ____ de la mochila se rompió.', 'cremallera', 'O zíper da mochila quebrou.', 'pp'),
        x('Subimos en la ____ de las nueve.', 'cremallera', 'Subimos no trem de cremalheira das nove.', 'pp'),
      ],
    }),
    s('quietud', 'noun', {
      definition: 'falta de movimiento y de ruido',
      definitionPt: 'falta de movimento e de barulho',
      translationPt: 'quietude', english: 'stillness', gender: 'f', topics: ['descriptions', 'feelings'],
      examples: [
        x('La ____ del claustro impresiona.', 'quietud', 'A quietude do claustro impressiona.'),
        x('Me gusta la ____ del amanecer.', 'quietud', 'Gosto da quietude do amanhecer.'),
        x('Solo un pájaro rompe la ____.', 'quietud', 'Só um pássaro quebra a quietude.'),
      ],
    }),
    s('austero', 'adjective', {
      definition: 'muy sencillo, sin lujos',
      definitionPt: 'muito simples, sem luxos',
      translationPt: 'austero', english: 'austere', topics: ['descriptions', 'people'],
      antonym: ['lujoso', 'luxuoso'],
      examples: [
        x('Llevan una vida ____.', 'austera', 'Levam uma vida austera.'),
        x('El comedor es ____ y luminoso.', 'austero', 'O refeitório é austero e iluminado.'),
        x('Eran tiempos ____.', 'austeros', 'Eram tempos austeros.', 'im'),
      ],
    }),
  ],
  ...montserratTalk,
}
