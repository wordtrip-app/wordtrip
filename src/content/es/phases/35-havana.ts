import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { havanaTalk } from '../phrases/b1-havana.ts'

// City 35: Havana. The Malecón at sunset: conversation, music, cigars, love and nostalgia.

const s = spanishSense('B1')

export const phase35: Phase = {
  id: 'es:b1:11',
  number: 35,
  cefr: 'B1',
  city: 'Havana',
  region: 'Cuba',
  arrival: 'O sol cai atrás do Malecón e a cidade inteira senta na mureta. Um trompete toca, um casal briga e faz as pazes, um avô conta a mesma história pela décima vez. Em Havana, conversar é a melhor diversão, e é de graça.',
  senses: [
    s('charla', 'noun', {
      definition: 'acción de hablar con alguien sin prisa',
      definitionPt: 'ação de falar com alguém sem pressa',
      translationPt: 'bate-papo; palestra', english: 'chat; talk', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ duró toda la noche.', 'charla', 'O bate-papo durou a noite toda.', 'pp'),
        x('Me gustan las ____ con mi abuela.', 'charlas', 'Gosto dos bate-papos com a minha avó.'),
        x('Hay una ____ sobre el jazz cubano.', 'charla', 'Tem uma palestra sobre o jazz cubano.'),
      ],
    }),
    s('conversación', 'noun', {
      definition: 'acción de hablar dos o más personas',
      definitionPt: 'ação de falar entre duas ou mais pessoas',
      translationPt: 'conversa', english: 'conversation', gender: 'f', topics: ['communication'],
      examples: [
        x('Empezó una ____ con un taxista.', 'conversación', 'Começou uma conversa com um taxista.', 'pp'),
        x('Las ____ del bus son las mejores.', 'conversaciones', 'As conversas do ônibus são as melhores.'),
        x('Cambiemos de ____.', 'conversación', 'Vamos mudar de conversa.'),
      ],
    }),
    s('chiste', 'noun', {
      definition: 'historia corta que hace reír',
      definitionPt: 'história curta que faz rir',
      translationPt: 'piada', english: 'joke', gender: 'm', topics: ['communication', 'hobbies'],
      examples: [
        x('Cuenta el mismo ____ siempre.', 'chiste', 'Conta a mesma piada sempre.'),
        x('No entendí el ____.', 'chiste', 'Não entendi a piada.', 'pp'),
        x('Sus ____ son malísimos.', 'chistes', 'As piadas dele são péssimas.'),
      ],
    }),
    s('nostalgia', 'noun', {
      definition: 'tristeza dulce por algo que ya pasó o está lejos',
      definitionPt: 'tristeza doce por algo que já passou ou está longe',
      translationPt: 'saudade, nostalgia', english: 'nostalgia', gender: 'f', topics: ['feelings'],
      examples: [
        x('Siente ____ de su barrio.', 'nostalgia', 'Sente saudade do bairro dele.'),
        x('Esta canción me da ____.', 'nostalgia', 'Esta canção me dá saudade.'),
        x('Llora de ____ cada Navidad.', 'nostalgia', 'Chora de saudade todo Natal.'),
      ],
      note: 'Saudade não tem palavra exata: extrañar ou echar de menos (te extraño), nostalgia.',
    }),
    s('soledad', 'noun', {
      definition: 'hecho de estar solo',
      definitionPt: 'fato de estar só',
      translationPt: 'solidão', english: 'loneliness, solitude', gender: 'f', topics: ['feelings'],
      examples: [
        x('La ____ a veces es buena.', 'soledad', 'A solidão às vezes é boa.'),
        x('Bailaba para olvidar su ____.', 'soledad', 'Dançava para esquecer a solidão.', 'im'),
        x('"Cien años de ____" se lee despacio.', 'soledad', '"Cem anos de solidão" se lê devagar.'),
      ],
    }),
    s('compañía', 'noun', {
      definition: 'hecho de estar con alguien; también, empresa',
      definitionPt: 'fato de estar com alguém; também, empresa',
      translationPt: 'companhia', english: 'company', gender: 'f', topics: ['people', 'work'],
      examples: [
        x('Mi perro me hace ____.', 'compañía', 'Meu cachorro me faz companhia.'),
        x('Trabaja en una ____ de teatro.', 'compañía', 'Trabalha em uma companhia de teatro.'),
        x('Las ____ de baile viajan mucho.', 'compañías', 'As companhias de dança viajam muito.'),
      ],
    }),
    s('relación', 'noun', {
      definition: 'manera en que dos personas o cosas están unidas',
      definitionPt: 'maneira como duas pessoas ou coisas estão ligadas',
      translationPt: 'relação, relacionamento', english: 'relationship', gender: 'f', topics: ['people'],
      examples: [
        x('Tienen una ____ complicada.', 'relación', 'Têm um relacionamento complicado.'),
        x('No hay ____ entre las dos cosas.', 'relación', 'Não há relação entre as duas coisas.'),
        x('Las ____ a distancia son difíciles.', 'relaciones', 'Os relacionamentos a distância são difíceis.'),
      ],
    }),
    s('encuentro', 'noun', {
      definition: 'momento en que dos personas se ven',
      definitionPt: 'momento em que duas pessoas se veem',
      translationPt: 'encontro', english: 'meeting, encounter', gender: 'm', topics: ['people'],
      examples: [
        x('Fue un ____ por casualidad.', 'encuentro', 'Foi um encontro por acaso.', 'pp'),
        x('Nuestros ____ son en el Malecón.', 'encuentros', 'Nossos encontros são no Malecón.'),
        x('Recuerdo nuestro primer ____.', 'encuentro', 'Lembro do nosso primeiro encontro.'),
      ],
    }),
    s('despedida', 'noun', {
      definition: 'momento de decir adiós',
      definitionPt: 'momento de dizer adeus',
      translationPt: 'despedida', english: 'farewell', gender: 'f', topics: ['people'],
      examples: [
        x('No me gustan las ____.', 'despedidas', 'Não gosto de despedidas.'),
        x('Le hicieron una fiesta de ____.', 'despedida', 'Fizeram para ele uma festa de despedida.', 'pp'),
        x('La ____ fue larga y triste.', 'despedida', 'A despedida foi longa e triste.', 'pp'),
      ],
    }),
    s('cigarro', 'noun', {
      definition: 'rollo que se fuma',
      definitionPt: 'rolo que se fuma',
      translationPt: 'cigarro', english: 'cigarette, cigar', gender: 'm', topics: ['health'],
      synonyms: { cigarrillo: 'cigarro' },
      examples: [
        x('Apaga el ____, por favor.', 'cigarro', 'Apague o cigarro, por favor.', 'i'),
        x('Dejó los ____ hace un año.', 'cigarros', 'Largou os cigarros há um ano.', 'pp'),
        x('Pide un ____ a un desconocido.', 'cigarro', 'Pede um cigarro a um desconhecido.'),
      ],
      note: 'O charuto é puro, habano ou, em Cuba, tabaco.',
    }),
    s('tabaco', 'noun', {
      definition: 'planta que se fuma',
      definitionPt: 'planta que se fuma',
      translationPt: 'tabaco, fumo; charuto (Cuba)', english: 'tobacco', gender: 'm', topics: ['nature', 'health'],
      examples: [
        x('El ____ cubano es famoso.', 'tabaco', 'O tabaco cubano é famoso.'),
        x('Mi abuelo cultivaba ____.', 'tabaco', 'Meu avô cultivava tabaco.', 'im'),
        x('El olor a ____ llena la casa.', 'tabaco', 'O cheiro de tabaco enche a casa.'),
      ],
    }),
    s('humo', 'noun', {
      definition: 'lo gris que sale del fuego',
      definitionPt: 'o cinza que sai do fogo',
      translationPt: 'fumaça', english: 'smoke', gender: 'm', topics: ['nature'],
      examples: [
        x('El auto echa mucho ____.', 'humo', 'O carro solta muita fumaça.'),
        x('No soporto el ____.', 'humo', 'Não suporto fumaça.'),
        x('Donde hay ____, hay fuego.', 'humo', 'Onde há fumaça, há fogo.'),
      ],
    }),
    s('ron', 'noun', {
      definition: 'bebida fuerte hecha de caña de azúcar',
      definitionPt: 'bebida forte feita de cana-de-açúcar',
      translationPt: 'rum', english: 'rum', gender: 'm', topics: ['food'],
      examples: [
        x('El mojito lleva ____ y menta.', 'ron', 'O mojito leva rum e hortelã.'),
        x('Brindamos con ____.', 'ron', 'Brindamos com rum.'),
        x('Compré dos ____ para regalar.', 'rones', 'Comprei dois runs para dar de presente.', 'pp'),
      ],
    }),
    s('trago', 'noun', {
      definition: 'cantidad que se bebe de una vez; también, bebida con alcohol',
      definitionPt: 'quantidade que se bebe de uma vez; também, bebida com álcool',
      translationPt: 'gole; drinque', english: 'sip; drink', gender: 'm', topics: ['food'],
      examples: [
        x('Se lo bebió de un ____.', 'trago', 'Bebeu tudo de um gole.', 'pp'),
        x('¿Tomamos un ____?', 'trago', 'Vamos tomar um drinque?'),
        x('Los ____ están a mitad de precio.', 'tragos', 'Os drinques estão pela metade do preço.'),
      ],
    }),
    s('bar', 'noun', {
      definition: 'lugar para beber algo con amigos',
      definitionPt: 'lugar para beber algo com amigos',
      translationPt: 'bar', english: 'bar', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ cierra cuando se va el último.', 'bar', 'O bar fecha quando o último vai embora.'),
        x('Hay música en todos los ____.', 'bares', 'Tem música em todos os bares.'),
        x('Hemingway iba a este ____.', 'bar', 'Hemingway ia a este bar.', 'im'),
      ],
    }),
    s('piano', 'noun', {
      definition: 'instrumento grande de teclas blancas y negras',
      definitionPt: 'instrumento grande de teclas brancas e pretas',
      translationPt: 'piano', english: 'piano', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ está desafinado.', 'piano', 'O piano está desafinado.'),
        x('Toca el ____ con los ojos cerrados.', 'piano', 'Toca piano de olhos fechados.'),
        x('Hay dos ____ en el escenario.', 'pianos', 'Tem dois pianos no palco.'),
      ],
    }),
    s('disco', 'noun', {
      definition: 'objeto redondo con música; también, conjunto de canciones',
      definitionPt: 'objeto redondo com música; também, conjunto de canções',
      translationPt: 'disco', english: 'record, album', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Pon ese ____ otra vez.', 'disco', 'Ponha esse disco de novo.', 'i'),
        x('Tiene mil ____ de bolero.', 'discos', 'Tem mil discos de bolero.'),
        x('Grabaron el ____ en seis días.', 'disco', 'Gravaram o disco em seis dias.', 'pp'),
      ],
    }),
    s('canto', 'noun', {
      definition: 'acción de cantar',
      definitionPt: 'ação de cantar',
      translationPt: 'canto', english: 'singing', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Estudia ____ con una soprano.', 'canto', 'Estuda canto com uma soprano.'),
        x('El ____ viene de la calle.', 'canto', 'O canto vem da rua.'),
        x('Son ____ de origen africano.', 'cantos', 'São cantos de origem africana.'),
      ],
    }),
    s('letra', 'noun', {
      definition: 'cada signo del alfabeto; también, palabras de una canción',
      definitionPt: 'cada sinal do alfabeto; também, palavras de uma canção',
      translationPt: 'letra', english: 'letter; lyrics', gender: 'f', topics: ['communication', 'hobbies'],
      examples: [
        x('No entiendo tu ____.', 'letra', 'Não entendo a sua letra.'),
        x('Me sé la ____ de memoria.', 'letra', 'Sei a letra de cor.'),
        x('El español tiene veintisiete ____.', 'letras', 'O espanhol tem vinte e sete letras.'),
      ],
    }),
    s('revolución', 'noun', {
      definition: 'cambio muy grande y rápido en un país',
      definitionPt: 'mudança muito grande e rápida em um país',
      translationPt: 'revolução', english: 'revolution', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ cambió la isla en 1959.', 'revolución', 'A revolução mudou a ilha em 1959.', 'pp'),
        x('Internet fue una ____.', 'revolución', 'A internet foi uma revolução.', 'pp'),
        x('Estudia las ____ de América.', 'revoluciones', 'Estuda as revoluções da América.'),
      ],
    }),
    s('paseo', 'noun', {
      definition: 'acción de caminar por placer',
      definitionPt: 'ação de caminhar por prazer',
      translationPt: 'passeio', english: 'walk, stroll', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Damos un ____ por el Malecón.', 'paseo', 'Damos um passeio pelo Malecón.'),
        x('Los ____ en auto antiguo son caros.', 'paseos', 'Os passeios de carro antigo são caros.'),
        x('Tu perro quiere un ____.', 'paseo', 'Seu cachorro quer um passeio.'),
      ],
    }),
    s('mirada', 'noun', {
      definition: 'acción o manera de mirar',
      definitionPt: 'ação ou jeito de olhar',
      translationPt: 'olhar', english: 'look, gaze', gender: 'f', topics: ['feelings'],
      examples: [
        x('Tiene una ____ triste.', 'mirada', 'Tem um olhar triste.'),
        x('Nuestras ____ se cruzaron.', 'miradas', 'Nossos olhares se cruzaram.', 'pp'),
        x('Con una ____ entendí todo.', 'mirada', 'Com um olhar entendi tudo.', 'pp'),
      ],
    }),
    s('gesto', 'noun', {
      definition: 'movimiento de la cara o las manos que dice algo',
      definitionPt: 'movimento do rosto ou das mãos que diz algo',
      translationPt: 'gesto', english: 'gesture', gender: 'm', topics: ['communication'],
      examples: [
        x('Me llamó con un ____.', 'gesto', 'Ele me chamou com um gesto.', 'pp'),
        x('Los cubanos hablan con ____.', 'gestos', 'Os cubanos falam com gestos.'),
        x('Fue un ____ muy bonito.', 'gesto', 'Foi um gesto muito bonito.', 'pp'),
      ],
    }),
    s('suspiro', 'noun', {
      definition: 'aire que sale despacio por amor, pena o alivio',
      definitionPt: 'ar que sai devagar por amor, tristeza ou alívio',
      translationPt: 'suspiro', english: 'sigh', gender: 'm', topics: ['feelings'],
      examples: [
        x('Leyó la carta con un ____.', 'suspiro', 'Leu a carta com um suspiro.', 'pp'),
        x('Se oyen ____ en el cine.', 'suspiros', 'Ouvem-se suspiros no cinema.'),
        x('La vida pasa en un ____.', 'suspiro', 'A vida passa num suspiro.'),
      ],
    }),
    s('pasión', 'noun', {
      definition: 'sentimiento muy fuerte de amor o de interés',
      definitionPt: 'sentimento muito forte de amor ou de interesse',
      translationPt: 'paixão', english: 'passion', gender: 'f', topics: ['feelings'],
      examples: [
        x('La música es su ____.', 'pasión', 'A música é a paixão dele.'),
        x('Bailan con ____.', 'pasión', 'Dançam com paixão.'),
        x('Tiene dos ____: el béisbol y el café.', 'pasiones', 'Tem duas paixões: o beisebol e o café.'),
      ],
    }),
    s('locura', 'noun', {
      definition: 'estado de quien está loco; también, algo sin sentido o muy divertido',
      definitionPt: 'estado de quem está louco; também, algo sem sentido ou muito divertido',
      translationPt: 'loucura', english: 'madness', gender: 'f', topics: ['feelings'],
      examples: [
        x('Casarse en un mes es una ____.', 'locura', 'Casar em um mês é uma loucura.'),
        x('La quiere con ____.', 'locura', 'Ele a ama com loucura.'),
        x('Hicimos ____ de jóvenes.', 'locuras', 'Fizemos loucuras quando jovens.', 'pp'),
      ],
    }),
    s('ilusión', 'noun', {
      definition: 'alegría de esperar algo bueno; también, algo que parece real y no lo es',
      definitionPt: 'alegria de esperar algo bom; também, algo que parece real e não é',
      translationPt: 'empolgação; ilusão', english: 'excitement; illusion', gender: 'f', topics: ['feelings'],
      examples: [
        x('Me hace mucha ____ verte.', 'ilusión', 'Estou muito feliz por te ver.'),
        x('Perdió la ____ por su trabajo.', 'ilusión', 'Perdeu a empolgação com o trabalho.', 'pp'),
        x('Es una ____ óptica.', 'ilusión', 'É uma ilusão de ótica.'),
      ],
      note: 'Na Espanha é quase sempre positivo: ¡qué ilusión! = que alegria!',
    }),
    s('confianza', 'noun', {
      definition: 'sentimiento de creer en alguien',
      definitionPt: 'sentimento de acreditar em alguém',
      translationPt: 'confiança', english: 'trust, confidence', gender: 'f', topics: ['feelings'],
      examples: [
        x('Tengo ____ en ti.', 'confianza', 'Tenho confiança em você.'),
        x('Es una persona de ____.', 'confianza', 'É uma pessoa de confiança.'),
        x('Habla con ____, somos amigos.', 'confianza', 'Fale à vontade, somos amigos.', 'i'),
      ],
    }),
    s('encanto', 'noun', {
      definition: 'algo que hace muy agradable a una persona o lugar',
      definitionPt: 'algo que torna muito agradável uma pessoa ou lugar',
      translationPt: 'encanto, charme', english: 'charm', gender: 'm', topics: ['descriptions'],
      examples: [
        x('La ciudad tiene un ____ especial.', 'encanto', 'A cidade tem um charme especial.'),
        x('Usa sus ____ para no pagar.', 'encantos', 'Usa os seus encantos para não pagar.'),
        x('Tu madre es un ____.', 'encanto', 'Sua mãe é um encanto.'),
      ],
    }),
    s('rumor', 'noun', {
      definition: 'noticia que la gente repite sin saber si es verdad',
      definitionPt: 'notícia que as pessoas repetem sem saber se é verdade',
      translationPt: 'boato', english: 'rumor', gender: 'm', topics: ['communication'],
      examples: [
        x('Es solo un ____.', 'rumor', 'É só um boato.'),
        x('Los ____ corren por el barrio.', 'rumores', 'Os boatos correm pelo bairro.'),
        x('¿Quién empezó el ____?', 'rumor', 'Quem começou o boato?', 'pp'),
      ],
    }),
    s('impresión', 'noun', {
      definition: 'idea o sensación que nos deja algo',
      definitionPt: 'ideia ou sensação que algo nos deixa',
      translationPt: 'impressão', english: 'impression', gender: 'f', topics: ['feelings'],
      examples: [
        x('Tengo la ____ de conocerte.', 'impresión', 'Tenho a impressão de que te conheço.'),
        x('Me causó buena ____.', 'impresión', 'Causou uma boa impressão em mim.', 'pp'),
        x('Cambiamos ____ sobre el concierto.', 'impresiones', 'Trocamos impressões sobre o show.', 'pp'),
      ],
    }),
    s('actitud', 'noun', {
      definition: 'manera de estar o de actuar ante algo',
      definitionPt: 'maneira de estar ou de agir diante de algo',
      translationPt: 'atitude', english: 'attitude', gender: 'f', topics: ['people'],
      examples: [
        x('Me gusta tu ____.', 'actitud', 'Gosto da sua atitude.'),
        x('Con esa ____ no vas a hacer amigos.', 'actitud', 'Com essa atitude você não vai fazer amigos.'),
        x('Cambiaron de ____ conmigo.', 'actitud', 'Mudaram de atitude comigo.', 'pp'),
      ],
    }),
    s('comentario', 'noun', {
      definition: 'lo que alguien dice sobre algo',
      definitionPt: 'o que alguém diz sobre algo',
      translationPt: 'comentário', english: 'comment', gender: 'm', topics: ['communication'],
      examples: [
        x('Hizo un ____ sobre mi ropa.', 'comentario', 'Fez um comentário sobre a minha roupa.', 'pp'),
        x('Leo los ____ antes de comprar.', 'comentarios', 'Leio os comentários antes de comprar.'),
        x('Sin ____.', 'comentarios', 'Sem comentários.'),
      ],
    }),
    s('charlar', 'verb', {
      definition: 'hablar con alguien sin prisa',
      definitionPt: 'falar com alguém sem pressa',
      translationPt: 'bater papo', english: 'to chat', topics: ['communication'],
      synonyms: { conversar: 'conversar' },
      examples: [
        x('____ hasta las tres.', 'Charlamos', 'Batemos papo até as três.'),
        x('Las vecinas ____ de balcón a balcón.', 'charlan', 'As vizinhas batem papo de sacada a sacada.'),
        x('Ayer ____ con un pescador.', 'charlé', 'Ontem bati papo com um pescador.', 'pp'),
      ],
    }),
    s('fumar', 'verb', {
      definition: 'tomar el humo del tabaco',
      definitionPt: 'inalar a fumaça do tabaco',
      translationPt: 'fumar', english: 'to smoke', topics: ['health'],
      examples: [
        x('Aquí no se puede ____.', 'fumar', 'Aqui não se pode fumar.', 'inf'),
        x('Mi abuela ____ puros.', 'fumaba', 'Minha avó fumava charutos.', 'im'),
        x('Ya no ____, gracias.', 'fumo', 'Não fumo mais, obrigado.'),
      ],
    }),
    s('pasear', 'verb', {
      definition: 'caminar por placer',
      definitionPt: 'caminhar por prazer',
      translationPt: 'passear', english: 'to go for a walk', topics: ['hobbies'],
      examples: [
        x('Los novios ____ de la mano.', 'pasean', 'Os namorados passeiam de mãos dadas.'),
        x('____ cada tarde junto al mar.', 'Paseábamos', 'Passeávamos toda tarde à beira-mar.', 'im'),
        x('Yo ____ al perro de mi vecina.', 'paseo', 'Eu passeio com o cachorro da vizinha.'),
      ],
    }),
    s('seducir', 'verb', {
      definition: 'atraer a alguien con encanto',
      definitionPt: 'atrair alguém com charme',
      translationPt: 'seduzir', english: 'to seduce', topics: ['feelings'],
      examples: [
        x('La ciudad me ____ enseguida.', 'sedujo', 'A cidade me seduziu na hora.', 'pp'),
        x('Quiere ____ a todos.', 'seducir', 'Quer seduzir todo mundo.', 'inf'),
        x('Su voz ____ al público.', 'seduce', 'A voz dele seduz o público.'),
      ],
    }),
    s('confesar', 'verb', {
      definition: 'decir un secreto o algo malo que hicimos',
      definitionPt: 'dizer um segredo ou algo ruim que fizemos',
      translationPt: 'confessar', english: 'to confess', topics: ['communication'],
      examples: [
        x('Te ____ que no sé bailar.', 'confieso', 'Confesso que não sei dançar.'),
        x('____ su amor en la última canción.', 'Confesó', 'Confessou o seu amor na última canção.', 'pp'),
        x('Tengo algo que ____.', 'confesar', 'Tenho algo a confessar.', 'inf'),
      ],
    }),
    s('susurrar', 'verb', {
      definition: 'hablar muy bajo',
      definitionPt: 'falar muito baixo',
      translationPt: 'sussurrar', english: 'to whisper', topics: ['communication'],
      antonym: ['gritar', 'gritar'],
      examples: [
        x('Me ____ su nombre.', 'susurró', 'Sussurrou o nome dele para mim.', 'pp'),
        x('¿Qué ____ ustedes dos?', 'susurran', 'O que vocês dois estão sussurrando?'),
        x('La abuela ____ una oración.', 'susurra', 'A avó sussurra uma oração.'),
      ],
    }),
    s('acariciar', 'verb', {
      definition: 'tocar con cariño',
      definitionPt: 'tocar com carinho',
      translationPt: 'acariciar, fazer carinho', english: 'to caress, to pet', topics: ['feelings'],
      examples: [
        x('____ al gato sin mirarlo.', 'Acaricia', 'Faz carinho no gato sem olhar para ele.'),
        x('La brisa me ____ la cara.', 'acariciaba', 'A brisa acariciava o meu rosto.', 'im'),
        x('Le ____ el pelo.', 'acarició', 'Acariciou o cabelo dela.', 'pp'),
      ],
    }),
    s('bromear', 'verb', {
      definition: 'decir cosas para reír, no en serio',
      definitionPt: 'dizer coisas para rir, não a sério',
      translationPt: 'brincar, fazer piada', english: 'to joke', topics: ['communication', 'hobbies'],
      examples: [
        x('Tranquilo, solo ____.', 'bromeo', 'Calma, só estou brincando.'),
        x('Los músicos ____ entre canción y canción.', 'bromean', 'Os músicos brincam entre uma canção e outra.'),
        x('Siempre ____ con los turistas.', 'bromeaba', 'Sempre brincava com os turistas.', 'im'),
      ],
      note: 'Brincar tem três traduções: jugar (crianças), bromear (piada) e pular carnaval é bailar. Brincar, em espanhol, é "pular".',
    }),
    s('interrumpir', 'verb', {
      definition: 'hacer que algo o alguien pare un momento',
      definitionPt: 'fazer algo ou alguém parar por um momento',
      translationPt: 'interromper', english: 'to interrupt', topics: ['communication'],
      examples: [
        x('Perdón, ¿____?', 'interrumpo', 'Desculpe, estou interrompendo?'),
        x('La lluvia ____ el concierto.', 'interrumpió', 'A chuva interrompeu o show.', 'pp'),
        x('No me ____, por favor.', 'interrumpas', 'Não me interrompa, por favor.', 's'),
      ],
    }),
    s('sugerir', 'verb', {
      definition: 'dar una idea sin obligar',
      definitionPt: 'dar uma ideia sem obrigar',
      translationPt: 'sugerir', english: 'to suggest', topics: ['communication'],
      synonyms: { proponer: 'propor' },
      examples: [
        x('Te ____ el mojito.', 'sugiero', 'Eu te sugiro o mojito.'),
        x('El camarero nos ____ otro bar.', 'sugirió', 'O garçom nos sugeriu outro bar.', 'pp'),
        x('¿Qué me ____?', 'sugiere', 'O que o senhor me sugere?'),
      ],
    }),
    s('íntimo', 'adjective', {
      definition: 'muy cercano o muy personal',
      definitionPt: 'muito próximo ou muito pessoal',
      translationPt: 'íntimo', english: 'intimate, close', topics: ['people', 'feelings'],
      examples: [
        x('Es mi amiga ____.', 'íntima', 'É a minha amiga íntima.'),
        x('Fue una cena ____.', 'íntima', 'Foi um jantar íntimo.', 'pp'),
        x('No cuento mis asuntos ____.', 'íntimos', 'Não conto meus assuntos íntimos.'),
      ],
    }),
    s('sentimental', 'adjective', {
      definition: 'que tiene que ver con el amor y las emociones',
      definitionPt: 'que tem a ver com o amor e as emoções',
      translationPt: 'sentimental', english: 'sentimental', topics: ['feelings'],
      examples: [
        x('Con el ron se pone ____.', 'sentimental', 'Com o rum fica sentimental.'),
        x('Tiene un valor ____.', 'sentimental', 'Tem um valor sentimental.'),
        x('Canta canciones ____.', 'sentimentales', 'Canta canções sentimentais.'),
      ],
    }),
    s('interesado', 'adjective', {
      definition: 'que quiere saber más; también, que solo busca su beneficio',
      definitionPt: 'que quer saber mais; também, que só busca o próprio benefício',
      translationPt: 'interessado; interesseiro', english: 'interested; self-interested', topics: ['people'],
      examples: [
        x('Estoy ____ en el auto rojo.', 'interesado', 'Estou interessado no carro vermelho.'),
        x('Su novia es una ____.', 'interesada', 'A namorada dele é uma interesseira.'),
        x('Los turistas ____ pagan más.', 'interesados', 'Os turistas interessados pagam mais.'),
      ],
    }),
    s('sorprendido', 'adjective', {
      definition: 'que siente sorpresa',
      definitionPt: 'que sente surpresa',
      translationPt: 'surpreso', english: 'surprised', topics: ['feelings'],
      examples: [
        x('Me miró ____.', 'sorprendido', 'Olhou para mim surpreso.', 'pp'),
        x('Estoy ____ por tu acento.', 'sorprendida', 'Estou surpresa com o seu sotaque.'),
        x('Se quedaron ____ con la noticia.', 'sorprendidos', 'Ficaram surpresos com a notícia.', 'pp'),
      ],
    }),
    s('cubano', 'adjective', {
      definition: 'de la isla de Fidel y del son',
      definitionPt: 'da ilha de Fidel e do son',
      translationPt: 'cubano', english: 'Cuban', topics: ['places', 'people'],
      examples: [
        x('El café ____ es fuerte y dulce.', 'cubano', 'O café cubano é forte e doce.'),
        x('Mi profesora de salsa es ____.', 'cubana', 'Minha professora de salsa é cubana.'),
        x('Los músicos ____ tocan por todo el mundo.', 'cubanos', 'Os músicos cubanos tocam pelo mundo todo.'),
      ],
    }),
    s('francamente', 'adverb', {
      definition: 'diciendo la verdad, sin miedo',
      definitionPt: 'dizendo a verdade, sem medo',
      translationPt: 'francamente', english: 'frankly', topics: ['communication'],
      synonyms: { sinceramente: 'sinceramente' },
      examples: [
        x('____, no me importa.', 'Francamente', 'Francamente, não me importa.'),
        x('Hablemos ____.', 'francamente', 'Vamos falar francamente.'),
        x('El hotel es, ____, malo.', 'francamente', 'O hotel é, francamente, ruim.'),
      ],
    }),
    s('naturalmente', 'adverb', {
      definition: 'como es normal; también, claro que sí',
      definitionPt: 'como é normal; também, claro que sim',
      translationPt: 'naturalmente', english: 'naturally, of course', topics: ['communication'],
      examples: [
        x('____, aceptó otro trago.', 'Naturalmente', 'Naturalmente, aceitou outro drinque.', 'pp'),
        x('Baila ____, sin pensar.', 'naturalmente', 'Dança naturalmente, sem pensar.'),
        x('—¿Vienes? —____.', 'Naturalmente', '— Você vem? — Claro.'),
      ],
    }),
  ],
  ...havanaTalk,
}
