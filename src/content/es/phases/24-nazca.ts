import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { nazcaTalk } from '../phrases/a2-nazca.ts'

// City 24: Nazca. The lines seen from a small plane: science, technology, measures and information,
// before the second customs.

const s = spanishSense('A2')

export const phase24: Phase = {
  id: 'es:a2:12',
  number: 24,
  cefr: 'A2',
  city: 'Nazca',
  region: 'Peru',
  arrival: 'O aviãozinho inclina a asa e, lá embaixo, o deserto vira papel: um beija-flor, um macaco, uma aranha, linhas retas que não acabam mais. Quem fez, e para quem ver? Última cidade do trecho: depois dela vem a Aduana.',
  senses: [
    s('medir', 'verb', {
      definition: 'ver cuánto tiene algo de largo o de alto',
      definitionPt: 'ver quanto algo tem de comprimento ou de altura',
      translationPt: 'medir', english: 'to measure', topics: ['work', 'descriptions'],
      examples: [
        x('El colibrí ____ casi cien metros.', 'mide', 'O beija-flor mede quase cem metros.'),
        x('Los científicos ____ cada línea.', 'midieron', 'Os cientistas mediram cada linha.', 'pp'),
        x('Yo ____ uno setenta y cinco.', 'mido', 'Eu tenho um metro e setenta e cinco.'),
      ],
    }),
    s('dirigir', 'verb', {
      definition: 'mandar en un grupo o en una empresa',
      definitionPt: 'mandar em um grupo ou em uma empresa',
      translationPt: 'comandar, dirigir', english: 'to lead, to direct', topics: ['work'],
      examples: [
        x('Una mujer ____ el museo.', 'dirige', 'Uma mulher dirige o museu.'),
        x('María Reiche ____ los estudios durante años.', 'dirigió', 'Maria Reiche dirigiu os estudos durante anos.', 'pp'),
        x('Yo ____ una escuela pequeña.', 'dirijo', 'Eu dirijo uma escola pequena.'),
      ],
      note: 'Falso amigo: dirigir carro é conducir ou manejar.',
    }),
    s('anunciar', 'verb', {
      definition: 'decir algo a mucha gente',
      definitionPt: 'dizer algo a muita gente',
      translationPt: 'anunciar', english: 'to announce', topics: ['communication'],
      examples: [
        x('El piloto ____ la salida.', 'anuncia', 'O piloto anuncia a saída.'),
        x('La radio ____ un gran descubrimiento.', 'anunció', 'O rádio anunciou uma grande descoberta.', 'pp'),
        x('Los carteles ____ vuelos baratos.', 'anuncian', 'Os cartazes anunciam voos baratos.'),
      ],
    }),
    s('borrar', 'verb', {
      definition: 'hacer desaparecer lo escrito o dibujado',
      definitionPt: 'fazer desaparecer o que está escrito ou desenhado',
      translationPt: 'apagar', english: 'to erase, to delete', topics: ['work', 'communication'],
      examples: [
        x('Aquí el viento no ____ las figuras.', 'borra', 'Aqui o vento não apaga as figuras.'),
        x('Ayer ____ todas las fotos.', 'borré', 'Ontem apaguei todas as fotos.', 'pp'),
        x('____ la pizarra, por favor.', 'Borra', 'Apague a lousa, por favor.', 'i'),
      ],
      note: 'Apagar a luz é apagar; apagar um texto ou arquivo é borrar. Falso amigo: borracha é "bêbada"; a de apagar é goma.',
    }),
    s('copiar', 'verb', {
      definition: 'hacer otra cosa igual',
      definitionPt: 'fazer outra coisa igual',
      translationPt: 'copiar', english: 'to copy', topics: ['work'],
      examples: [
        x('El alumno ____ las figuras en su cuaderno.', 'copió', 'O aluno copiou as figuras no caderno.', 'pp'),
        x('Yo ____ la dirección en un papel.', 'copio', 'Eu copio o endereço em um papel.'),
        x('Los niños ____ todo lo que hacemos.', 'copian', 'As crianças copiam tudo o que fazemos.'),
      ],
    }),
    s('conectar', 'verb', {
      definition: 'unir un aparato a la red o a otro aparato',
      definitionPt: 'ligar um aparelho à rede ou a outro aparelho',
      translationPt: 'conectar', english: 'to connect', topics: ['work'],
      antonym: ['desconectar', 'desconectar'],
      examples: [
        x('No puedo ____ el móvil a la red.', 'conectar', 'Não consigo conectar o celular à rede.', 'inf'),
        x('Esta línea ____ dos figuras.', 'conecta', 'Esta linha conecta duas figuras.'),
        x('Yo ____ la cámara al ordenador.', 'conecté', 'Eu conectei a câmera ao computador.', 'pp'),
      ],
    }),
    s('despegar', 'verb', {
      definition: 'empezar a volar (un avión)',
      definitionPt: 'começar a voar (um avião)',
      translationPt: 'decolar', english: 'to take off', topics: ['transport'],
      antonym: ['aterrizar', 'pousar'],
      examples: [
        x('El avión ____ en diez minutos.', 'despega', 'O avião decola em dez minutos.'),
        x('Las avionetas ____ desde las siete.', 'despegan', 'Os aviõezinhos decolam desde as sete.'),
        x('____ con mucho viento.', 'Despegamos', 'Decolamos com muito vento.'),
      ],
      note: 'Também é "descolar" (o que estava colado): despegar una etiqueta.',
    }),
    s('aterrizar', 'verb', {
      definition: 'bajar del aire al suelo (un avión)',
      definitionPt: 'descer do ar ao chão (um avião)',
      translationPt: 'pousar, aterrissar', english: 'to land', topics: ['transport'],
      antonym: ['despegar', 'decolar'],
      examples: [
        x('El piloto ____ sin problemas.', 'aterrizó', 'O piloto pousou sem problemas.', 'pp'),
        x('Mi vuelo ____ a las nueve.', 'aterriza', 'Meu voo pousa às nove.'),
        x('Las avionetas ____ una detrás de otra.', 'aterrizan', 'Os aviõezinhos pousam um atrás do outro.'),
      ],
    }),
    s('girar', 'verb', {
      definition: 'cambiar de dirección, o dar vueltas',
      definitionPt: 'mudar de direção, ou dar voltas',
      translationPt: 'virar; girar', english: 'to turn; to spin', topics: ['actions', 'transport'],
      synonyms: { doblar: 'virar' },
      examples: [
        x('El avión ____ a la izquierda para ver el mono.', 'gira', 'O avião vira à esquerda para ver o macaco.'),
        x('En la esquina, ____ a la derecha.', 'gira', 'Na esquina, vire à direita.', 'i'),
        x('La Tierra ____ alrededor del Sol.', 'gira', 'A Terra gira em volta do Sol.'),
      ],
      note: 'Virar a esquina: girar (Espanha) ou doblar (América do Sul).',
    }),
    s('informar', 'verb', {
      definition: 'dar datos sobre algo',
      definitionPt: 'dar dados sobre algo',
      translationPt: 'informar', english: 'to inform', topics: ['communication'],
      examples: [
        x('La guía nos ____ sobre las reglas.', 'informa', 'A guia nos informa sobre as regras.'),
        x('Nadie nos ____ del retraso.', 'informó', 'Ninguém nos informou do atraso.', 'pp'),
        x('Los periódicos ____ sobre el eclipse.', 'informan', 'Os jornais informam sobre o eclipse.'),
      ],
    }),
    s('contestar', 'verb', {
      definition: 'dar una respuesta',
      definitionPt: 'dar uma resposta',
      translationPt: 'responder, atender', english: 'to answer', topics: ['communication'],
      synonyms: { responder: 'responder' }, antonym: ['preguntar', 'perguntar'],
      examples: [
        x('Te llamé y no ____.', 'contestaste', 'Eu te liguei e você não atendeu.', 'pp'),
        x('Ella ____ todos los mensajes.', 'contesta', 'Ela responde todas as mensagens.'),
        x('Yo no ____ números desconocidos.', 'contesto', 'Eu não atendo números desconhecidos.'),
      ],
      note: 'Falso amigo: não é "contestar" (discordar), é só "responder".',
    }),
    s('calcular', 'verb', {
      definition: 'usar números para saber una cantidad',
      definitionPt: 'usar números para saber uma quantidade',
      translationPt: 'calcular', english: 'to calculate', topics: ['work', 'money'],
      examples: [
        x('Los expertos ____ que tienen dos mil años.', 'calculan', 'Os especialistas calculam que elas têm dois mil anos.'),
        x('Yo ____ los gastos del viaje.', 'calculo', 'Eu calculo os gastos da viagem.'),
        x('¿Cómo ____ las distancias?', 'calcularon', 'Como calcularam as distâncias?', 'pp'),
      ],
    }),
    s('desarrollar', 'verb', {
      definition: 'hacer que algo crezca o mejore poco a poco',
      definitionPt: 'fazer algo crescer ou melhorar pouco a pouco',
      translationPt: 'desenvolver', english: 'to develop', topics: ['work'],
      examples: [
        x('Mi hermana ____ juegos para móviles.', 'desarrolla', 'Minha irmã desenvolve jogos para celular.'),
        x('Los nazcas ____ un sistema de agua.', 'desarrollaron', 'Os nazcas desenvolveram um sistema de água.', 'pp'),
        x('Queremos ____ el turismo local.', 'desarrollar', 'Queremos desenvolver o turismo local.', 'inf'),
      ],
    }),
    s('proponer', 'verb', {
      definition: 'dar una idea para que otros la acepten',
      definitionPt: 'dar uma ideia para que outros aceitem',
      translationPt: 'propor', english: 'to propose, to suggest', topics: ['communication'],
      examples: [
        x('Yo ____ salir temprano.', 'propongo', 'Eu proponho sair cedo.'),
        x('El guía ____ otra ruta.', 'propone', 'O guia propõe outra rota.'),
        x('Un científico ____ una idea nueva.', 'propuso', 'Um cientista propôs uma ideia nova.', 'pp'),
      ],
    }),
    s('convencer', 'verb', {
      definition: 'lograr que alguien piense como nosotros',
      definitionPt: 'conseguir que alguém pense como nós',
      translationPt: 'convencer', english: 'to convince', topics: ['communication'],
      examples: [
        x('Me ____: subo al avión.', 'convenciste', 'Você me convenceu: eu entro no avião.', 'pp'),
        x('Esa explicación no me ____.', 'convence', 'Essa explicação não me convence.'),
        x('Yo siempre ____ a mi marido.', 'convenzo', 'Eu sempre convenço o meu marido.'),
      ],
    }),
    s('aproximadamente', 'adverb', {
      definition: 'más o menos',
      definitionPt: 'mais ou menos',
      translationPt: 'aproximadamente', english: 'approximately', topics: ['descriptions'],
      antonym: ['exactamente', 'exatamente'],
      examples: [
        x('El vuelo dura ____ media hora.', 'aproximadamente', 'O voo dura aproximadamente meia hora.'),
        x('Hay ____ ochocientas líneas.', 'aproximadamente', 'Há aproximadamente oitocentas linhas.'),
        x('Tiene ____ mi edad.', 'aproximadamente', 'Tem aproximadamente a minha idade.'),
      ],
    }),
    s('precisamente', 'adverb', {
      definition: 'justo eso, y no otra cosa',
      definitionPt: 'exatamente isso, e não outra coisa',
      translationPt: 'precisamente, justamente', english: 'precisely', topics: ['communication'],
      examples: [
        x('____ hoy cierra el mirador.', 'Precisamente', 'Justamente hoje o mirante fecha.'),
        x('Eso es ____ lo que busco.', 'precisamente', 'Isso é precisamente o que procuro.'),
        x('Llegaste ____ a tiempo.', 'precisamente', 'Você chegou precisamente na hora.', 'pp'),
      ],
    }),
    s('posiblemente', 'adverb', {
      definition: 'quizá',
      definitionPt: 'talvez',
      translationPt: 'possivelmente', english: 'possibly', topics: ['communication'],
      synonyms: { quizá: 'talvez' },
      examples: [
        x('____ era un calendario.', 'Posiblemente', 'Possivelmente era um calendário.', 'im'),
        x('Mañana ____ no hay vuelos.', 'posiblemente', 'Amanhã possivelmente não tem voos.'),
        x('Es ____ la araña más famosa del mundo.', 'posiblemente', 'É possivelmente a aranha mais famosa do mundo.'),
      ],
    }),
    s('cuyo', 'adjective', {
      definition: 'del cual, de quien',
      definitionPt: 'do qual, de quem',
      translationPt: 'cujo', english: 'whose', topics: ['communication'],
      examples: [
        x('Es un pueblo ____ nombre no recuerdo.', 'cuyo', 'É um povoado cujo nome não me lembro.', 'p', { wrong: ['cuya', 'cuyos', 'que'] }),
        x('Una mujer ____ vida fue el desierto.', 'cuya', 'Uma mulher cuja vida foi o deserto.', 'pp', { wrong: ['cuyo', 'cuyas', 'que'] }),
        x('Figuras ____ formas se ven desde el aire.', 'cuyas', 'Figuras cujas formas se veem do ar.', 'p', { wrong: ['cuyos', 'cuya', 'que'] }),
      ],
      note: 'Concorda com o que vem depois, como em português: cuyo nombre, cuya casa.',
    }),
    s('recto', 'adjective', {
      definition: 'que no tiene curvas',
      definitionPt: 'que não tem curvas',
      translationPt: 'reto', english: 'straight', topics: ['descriptions'],
      examples: [
        x('La línea es ____ durante diez kilómetros.', 'recta', 'A linha é reta por dez quilômetros.'),
        x('Siga todo ____ hasta la plaza.', 'recto', 'Siga reto toda a vida até a praça.'),
        x('Los caminos ____ cruzan el desierto.', 'rectos', 'Os caminhos retos cruzam o deserto.'),
      ],
    }),
    s('científico', 'adjective', {
      definition: 'que tiene que ver con la ciencia',
      definitionPt: 'que tem a ver com a ciência',
      translationPt: 'científico', english: 'scientific', topics: ['work'],
      examples: [
        x('Es un estudio ____ serio.', 'científico', 'É um estudo científico sério.'),
        x('Leo revistas ____.', 'científicas', 'Leio revistas científicas.'),
        x('No hay pruebas ____ de eso.', 'científicas', 'Não há provas científicas disso.'),
      ],
      note: 'A pessoa também: un científico (um cientista), una científica.',
    }),
    s('visible', 'adjective', {
      definition: 'que se puede ver',
      definitionPt: 'que se pode ver',
      translationPt: 'visível', english: 'visible', topics: ['descriptions'],
      antonym: ['invisible', 'invisível'],
      examples: [
        x('Las figuras son ____ desde el aire.', 'visibles', 'As figuras são visíveis do ar.'),
        x('La luna está ____ esta tarde.', 'visible', 'A lua está visível esta tarde.'),
        x('Dejé la nota en un lugar ____.', 'visible', 'Deixei o bilhete em um lugar visível.', 'pp'),
      ],
    }),
    s('invisible', 'adjective', {
      definition: 'que no se puede ver',
      definitionPt: 'que não se pode ver',
      translationPt: 'invisível', english: 'invisible', topics: ['descriptions'],
      antonym: ['visible', 'visível'],
      examples: [
        x('Desde el suelo, el mono es casi ____.', 'invisible', 'Do chão, o macaco é quase invisível.'),
        x('En la fiesta me sentí ____.', 'invisible', 'Na festa me senti invisível.', 'pp'),
        x('Hay hilos ____ entre nosotros.', 'invisibles', 'Há fios invisíveis entre nós.'),
      ],
    }),
    s('digital', 'adjective', {
      definition: 'que usa números y ordenadores',
      definitionPt: 'que usa números e computadores',
      translationPt: 'digital', english: 'digital', topics: ['work'],
      examples: [
        x('Prefiero el mapa ____.', 'digital', 'Prefiro o mapa digital.'),
        x('Mi reloj no es ____.', 'digital', 'Meu relógio não é digital.'),
        x('Las entradas son ____.', 'digitales', 'Os ingressos são digitais.'),
      ],
    }),
    s('mundial', 'adjective', {
      definition: 'que es de todo el planeta',
      definitionPt: 'que é do planeta todo',
      translationPt: 'mundial', english: 'worldwide', topics: ['places'],
      examples: [
        x('Las líneas son Patrimonio ____.', 'Mundial', 'As linhas são Patrimônio Mundial.'),
        x('La economía ____ está en crisis.', 'mundial', 'A economia mundial está em crise.'),
        x('Tiene dos récords ____.', 'mundiales', 'Tem dois recordes mundiais.'),
      ],
      note: 'El Mundial, sozinho, é a Copa do Mundo.',
    }),
    s('inmenso', 'adjective', {
      definition: 'muy, muy grande',
      definitionPt: 'muito, muito grande',
      translationPt: 'imenso', english: 'immense', topics: ['descriptions'],
      synonyms: { enorme: 'enorme' },
      examples: [
        x('El desierto es ____.', 'inmenso', 'O deserto é imenso.'),
        x('Hay una araña ____ en el suelo.', 'inmensa', 'Tem uma aranha imensa no chão.'),
        x('Trabajan en campos ____.', 'inmensos', 'Trabalham em campos imensos.'),
      ],
    }),
    s('interesante', 'adjective', {
      definition: 'que nos da ganas de saber más',
      definitionPt: 'que nos dá vontade de saber mais',
      translationPt: 'interessante', english: 'interesting', topics: ['descriptions'],
      antonym: ['aburrido', 'chato'],
      examples: [
        x('Tu trabajo es muy ____.', 'interesante', 'Seu trabalho é muito interessante.'),
        x('Conocimos a gente ____.', 'interesante', 'Conhecemos gente interessante.'),
        x('El museo tiene piezas ____.', 'interesantes', 'O museu tem peças interessantes.'),
      ],
    }),
    s('inútil', 'adjective', {
      definition: 'que no sirve para nada',
      definitionPt: 'que não serve para nada',
      translationPt: 'inútil', english: 'useless', topics: ['descriptions'],
      antonym: ['útil', 'útil'],
      examples: [
        x('Sin batería, el móvil es ____.', 'inútil', 'Sem bateria, o celular é inútil.'),
        x('Es ____ discutir con él.', 'inútil', 'É inútil discutir com ele.'),
        x('Compro cosas ____ en cada viaje.', 'inútiles', 'Compro coisas inúteis em cada viagem.'),
      ],
    }),
    s('excelente', 'adjective', {
      definition: 'muy, muy bueno',
      definitionPt: 'muito, muito bom',
      translationPt: 'excelente', english: 'excellent', topics: ['descriptions'],
      examples: [
        x('El guía habla un español ____.', 'excelente', 'O guia fala um espanhol excelente.'),
        x('Sacamos fotos ____.', 'excelentes', 'Tiramos fotos excelentes.'),
        x('¡____ trabajo, equipo!', 'Excelente', 'Excelente trabalho, equipe!'),
      ],
    }),
    s('línea', 'noun', {
      definition: 'marca larga y fina; también, servicio de metro o teléfono',
      definitionPt: 'marca comprida e fina; também, serviço de metrô ou telefone',
      translationPt: 'linha', english: 'line', gender: 'f', topics: ['descriptions', 'transport'],
      examples: [
        x('Dibuja una ____ recta.', 'línea', 'Desenhe uma linha reta.', 'i'),
        x('Las ____ tienen dos mil años.', 'líneas', 'As linhas têm dois mil anos.'),
        x('Tomo la ____ azul del metro.', 'línea', 'Pego a linha azul do metrô.'),
      ],
    }),
    s('figura', 'noun', {
      definition: 'forma de una persona, animal o cosa',
      definitionPt: 'forma de uma pessoa, animal ou coisa',
      translationPt: 'figura', english: 'figure', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ más famosa es el colibrí.', 'figura', 'A figura mais famosa é o beija-flor.'),
        x('Desde el avión vimos doce ____.', 'figuras', 'Do avião vimos doze figuras.', 'pp'),
        x('Hace ____ de papel.', 'figuras', 'Faz figuras de papel.'),
      ],
    }),
    s('desierto', 'noun', {
      definition: 'lugar muy seco, con arena y sin árboles',
      definitionPt: 'lugar muito seco, com areia e sem árvores',
      translationPt: 'deserto', english: 'desert', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x('En el ____ casi nunca llueve.', 'desierto', 'No deserto quase nunca chove.'),
        x('Los ____ son fríos de noche.', 'desiertos', 'Os desertos são frios à noite.'),
        x('Cruzamos el ____ en tres días.', 'desierto', 'Atravessamos o deserto em três dias.'),
      ],
    }),
    s('superficie', 'noun', {
      definition: 'parte de fuera o de arriba de algo',
      definitionPt: 'parte de fora ou de cima de algo',
      translationPt: 'superfície', english: 'surface', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ del desierto es oscura.', 'superficie', 'A superfície do deserto é escura.'),
        x('Limpia todas las ____ de la cocina.', 'superficies', 'Limpe todas as superfícies da cozinha.', 'i'),
        x('El delfín sale a la ____.', 'superficie', 'O golfinho sobe à superfície.'),
      ],
    }),
    s('espacio', 'noun', {
      definition: 'lugar libre; también, donde están las estrellas y los planetas',
      definitionPt: 'lugar livre; também, onde estão as estrelas e os planetas',
      translationPt: 'espaço', english: 'space', gender: 'm', topics: ['places', 'nature'],
      examples: [
        x('No hay ____ para otra maleta.', 'espacio', 'Não tem espaço para outra mala.'),
        x('Un astronauta fotografió Nazca desde el ____.', 'espacio', 'Um astronauta fotografou Nazca do espaço.', 'pp'),
        x('Deja un ____ entre las dos palabras.', 'espacio', 'Deixe um espaço entre as duas palavras.', 'i'),
      ],
      note: 'Não confunda com despacio (devagar).',
    }),
    s('distancia', 'noun', {
      definition: 'espacio entre dos puntos',
      definitionPt: 'espaço entre dois pontos',
      translationPt: 'distância', english: 'distance', gender: 'f', topics: ['transport'],
      examples: [
        x('¿Qué ____ hay hasta Cusco?', 'distancia', 'Qual é a distância até Cusco?'),
        x('En Perú las ____ son enormes.', 'distancias', 'No Peru as distâncias são enormes.'),
        x('Miramos el volcán a ____.', 'distancia', 'Olhamos o vulcão a distância.'),
      ],
    }),
    s('ciencia', 'noun', {
      definition: 'la física, la química o la biología, por ejemplo',
      definitionPt: 'a física, a química ou a biologia, por exemplo',
      translationPt: 'ciência', english: 'science', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ no tiene todas las respuestas.', 'ciencia', 'A ciência não tem todas as respostas.'),
        x('Mi hija quiere estudiar ____.', 'ciencias', 'Minha filha quer estudar ciências.'),
        x('La ____ avanza muy rápido.', 'ciencia', 'A ciência avança muito rápido.'),
      ],
    }),
    s('tecnología', 'noun', {
      definition: 'máquinas y programas que nos ayudan',
      definitionPt: 'máquinas e programas que nos ajudam',
      translationPt: 'tecnologia', english: 'technology', gender: 'f', topics: ['work'],
      examples: [
        x('Mi abuelo no entiende la ____.', 'tecnología', 'Meu avô não entende a tecnologia.'),
        x('Usan ____ láser para ver bajo la arena.', 'tecnología', 'Usam tecnologia laser para ver sob a areia.'),
        x('Las nuevas ____ cambian la escuela.', 'tecnologías', 'As novas tecnologias mudam a escola.'),
      ],
    }),
    s('ordenador', 'noun', {
      definition: 'máquina con pantalla y teclado para trabajar',
      definitionPt: 'máquina com tela e teclado para trabalhar',
      translationPt: 'computador', english: 'computer', gender: 'm', topics: ['work'],
      synonyms: { computadora: 'computador' },
      examples: [
        x('El ____ no enciende.', 'ordenador', 'O computador não liga.'),
        x('Trabajo con dos ____.', 'ordenadores', 'Trabalho com dois computadores.'),
        x('Guardé el mapa en el ____.', 'ordenador', 'Salvei o mapa no computador.', 'pp'),
      ],
      note: 'Ordenador é da Espanha. Na América Latina se diz computadora (ou computador, na Colômbia e no Chile).',
    }),
    s('celular', 'noun', {
      definition: 'teléfono que llevamos en el bolsillo',
      definitionPt: 'telefone que levamos no bolso',
      translationPt: 'celular', english: 'cell phone', gender: 'm', topics: ['communication'],
      synonyms: { móvil: 'celular' },
      examples: [
        x('Mi ____ no tiene batería.', 'celular', 'Meu celular está sem bateria.'),
        x('Apaguen los ____ durante el vuelo.', 'celulares', 'Desliguem os celulares durante o voo.'),
        x('Se le cayó el ____ desde el mirador.', 'celular', 'O celular dele caiu do mirante.', 'pp'),
      ],
      note: 'Celular na América Latina; móvil na Espanha.',
    }),
    s('pantalla', 'noun', {
      definition: 'parte de la tele o del celular donde vemos la imagen',
      definitionPt: 'parte da tevê ou do celular onde vemos a imagem',
      translationPt: 'tela', english: 'screen', gender: 'f', topics: ['communication', 'home'],
      examples: [
        x('La ____ está rota.', 'pantalla', 'A tela está quebrada.'),
        x('Pasamos muchas horas frente a las ____.', 'pantallas', 'Passamos muitas horas na frente das telas.'),
        x('Toca la ____ para empezar.', 'pantalla', 'Toque na tela para começar.', 'i'),
      ],
    }),
    s('cámara', 'noun', {
      definition: 'aparato para hacer fotos',
      definitionPt: 'aparelho para tirar fotos',
      translationPt: 'câmera', english: 'camera', gender: 'f', topics: ['hobbies', 'work'],
      examples: [
        x('Olvidé la ____ en el avión.', 'cámara', 'Esqueci a câmera no avião.', 'pp'),
        x('Hay ____ en toda la calle.', 'cámaras', 'Tem câmeras na rua toda.'),
        x('Esta ____ es de los años setenta.', 'cámara', 'Esta câmera é dos anos setenta.'),
      ],
    }),
    s('red', 'noun', {
      definition: 'muchos ordenadores unidos; también, lo que usa el pescador',
      definitionPt: 'muitos computadores ligados; também, o que o pescador usa',
      translationPt: 'rede', english: 'network, net', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x('Esta ____ no pide contraseña.', 'red', 'Esta rede não pede senha.'),
        x('El pescador arregla sus ____.', 'redes', 'O pescador conserta as redes dele.'),
        x('La pelota tocó la ____.', 'red', 'A bola tocou na rede.', 'pp'),
      ],
      note: 'Falso amigo: a rede de dormir é hamaca.',
    }),
    s('correo', 'noun', {
      definition: 'mensajes o cartas; también, el servicio que los lleva',
      definitionPt: 'mensagens ou cartas; também, o serviço que os leva',
      translationPt: 'correio; e-mail', english: 'mail, email', gender: 'm', topics: ['communication'],
      examples: [
        x('Te mando el mapa por ____.', 'correo', 'Te mando o mapa por e-mail.'),
        x('Tengo cien ____ sin leer.', 'correos', 'Tenho cem e-mails não lidos.'),
        x('El ____ pasa los martes por la mañana.', 'correo', 'O correio passa às terças de manhã.'),
      ],
      note: 'E-mail é correo electrónico, ou só correo.',
    }),
    s('información', 'noun', {
      definition: 'lo que nos dicen sobre algo',
      definitionPt: 'o que nos dizem sobre algo',
      translationPt: 'informação', english: 'information', gender: 'f', topics: ['communication'],
      examples: [
        x('Necesito ____ sobre los vuelos.', 'información', 'Preciso de informação sobre os voos.'),
        x('La ____ del cartel es falsa.', 'información', 'A informação do cartaz é falsa.'),
        x('Gracias por la ____.', 'información', 'Obrigado pela informação.'),
      ],
    }),
    s('dato', 'noun', {
      definition: 'número o hecho que nos ayuda a saber algo',
      definitionPt: 'número ou fato que nos ajuda a saber algo',
      translationPt: 'dado', english: 'fact, piece of data', gender: 'm', topics: ['work', 'communication'],
      examples: [
        x('Es un ____ muy curioso.', 'dato', 'É um dado muito curioso.'),
        x('Escriba aquí sus ____, por favor.', 'datos', 'Escreva aqui os seus dados, por favor.'),
        x('Los ____ no mienten.', 'datos', 'Os dados não mentem.'),
      ],
      note: 'O dado de jogar também é dado: tirar los dados.',
    }),
    s('invento', 'noun', {
      definition: 'cosa nueva que alguien creó',
      definitionPt: 'coisa nova que alguém criou',
      translationPt: 'invenção', english: 'invention', gender: 'm', topics: ['work'],
      examples: [
        x('La rueda fue un gran ____.', 'invento', 'A roda foi uma grande invenção.', 'pp'),
        x('Mi tío muestra sus ____ en la feria.', 'inventos', 'Meu tio mostra as invenções dele na feira.'),
        x('¿Cuál es el mejor ____ del siglo?', 'invento', 'Qual é a melhor invenção do século?'),
      ],
    }),
    s('máquina', 'noun', {
      definition: 'aparato que hace un trabajo',
      definitionPt: 'aparelho que faz um trabalho',
      translationPt: 'máquina', english: 'machine', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ de café no funciona.', 'máquina', 'A máquina de café não funciona.'),
        x('Las ____ hacen el trabajo pesado.', 'máquinas', 'As máquinas fazem o trabalho pesado.'),
        x('Hicieron esto sin ____.', 'máquinas', 'Fizeram isto sem máquinas.', 'pp'),
      ],
    }),
    s('resultado', 'noun', {
      definition: 'lo que sale al final de algo',
      definitionPt: 'o que sai no fim de algo',
      translationPt: 'resultado', english: 'result', gender: 'm', topics: ['work', 'sports'],
      examples: [
        x('El ____ fue dos a dos.', 'resultado', 'O resultado foi dois a dois.', 'pp'),
        x('Mañana llegan los ____ del análisis.', 'resultados', 'Amanhã chegam os resultados do exame.'),
        x('¿Cuál es el ____ de la suma?', 'resultado', 'Qual é o resultado da soma?'),
      ],
    }),
    s('experto', 'noun', {
      definition: 'persona que sabe mucho de un tema',
      definitionPt: 'pessoa que sabe muito de um tema',
      translationPt: 'especialista', english: 'expert', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Los ____ no están de acuerdo.', 'expertos', 'Os especialistas não estão de acordo.'),
        x('Un ____ japonés encontró figuras nuevas.', 'experto', 'Um especialista japonês encontrou figuras novas.', 'pp'),
        x('Mi abuelo es un ____ en mapas.', 'experto', 'Meu avô é um especialista em mapas.'),
      ],
      note: 'Falso amigo: "esperto" é listo.',
    }),
    s('piloto', 'noun', {
      definition: 'persona que lleva un avión',
      definitionPt: 'pessoa que conduz um avião',
      translationPt: 'piloto', english: 'pilot', gender: 'm', topics: ['transport', 'work'],
      examples: [
        x('El ____ saluda por la ventanilla.', 'piloto', 'O piloto cumprimenta pela janelinha.'),
        x('Los ____ vieron las líneas primero.', 'pilotos', 'Os pilotos viram as linhas primeiro.', 'pp'),
        x('De niña quería ser ____.', 'piloto', 'Quando menina eu queria ser piloto.', 'im'),
      ],
    }),
  ],
  ...nazcaTalk,
}
