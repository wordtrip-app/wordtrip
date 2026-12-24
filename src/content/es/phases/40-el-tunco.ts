import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { elTuncoTalk } from '../phrases/b1-el-tunco.ts'

// City 40: El Tunco. Black sand and long waves: sport, winning, losing and trying again.

const s = spanishSense('B1')

export const phase40: Phase = {
  id: 'es:b1:16',
  number: 40,
  cefr: 'B1',
  city: 'El Tunco',
  region: 'El Salvador',
  arrival: 'A areia é preta, a onda é comprida e o motorhome já amanheceu com duas pranchas no teto. Em El Tunco todo mundo cai, engole água e tenta de novo. Hoje o vocabulário é de esporte: competir, empatar, fracassar e insistir.',
  senses: [
    s('surf', 'noun', {
      definition: 'deporte de ir sobre las olas con una tabla',
      definitionPt: 'esporte de andar sobre as ondas com uma prancha',
      translationPt: 'surfe', english: 'surfing', gender: 'm', topics: ['sports'],
      examples: [
        x('El ____ empieza a las cinco de la mañana.', 'surf', 'O surfe começa às cinco da manhã.'),
        x('Da clases de ____ a turistas.', 'surf', 'Dá aulas de surfe a turistas.'),
        x('Vive para el ____.', 'surf', 'Vive para o surfe.'),
      ],
    }),
    s('equilibrio', 'noun', {
      definition: 'estado de lo que no se cae',
      definitionPt: 'estado do que não cai',
      translationPt: 'equilíbrio', english: 'balance', gender: 'm', topics: ['sports', 'health'],
      examples: [
        x('Perdí el ____ y caí.', 'equilibrio', 'Perdi o equilíbrio e caí.', 'pp'),
        x('La vida necesita ____.', 'equilibrio', 'A vida precisa de equilíbrio.'),
        x('Dobla las rodillas para tener ____.', 'equilibrio', 'Dobre os joelhos para ter equilíbrio.', 'i'),
      ],
    }),
    s('campeón', 'noun', {
      definition: 'persona o equipo que gana el primer lugar',
      definitionPt: 'pessoa ou time que ganha o primeiro lugar',
      translationPt: 'campeão', english: 'champion', gender: 'm', topics: ['sports'],
      examples: [
        x('El ____ tiene dieciséis años.', 'campeón', 'O campeão tem dezesseis anos.'),
        x('Somos ____ otra vez.', 'campeones', 'Somos campeões de novo.'),
        x('Entrena como un ____.', 'campeón', 'Treina como um campeão.'),
      ],
    }),
    s('campeonato', 'noun', {
      definition: 'serie de partidos para saber quién es el mejor',
      definitionPt: 'série de jogos para saber quem é o melhor',
      translationPt: 'campeonato', english: 'championship', gender: 'm', topics: ['sports'],
      examples: [
        x('El ____ termina el domingo.', 'campeonato', 'O campeonato termina no domingo.'),
        x('Ganó dos ____ seguidos.', 'campeonatos', 'Ganhou dois campeonatos seguidos.', 'pp'),
        x('Es el ____ del barrio.', 'campeonato', 'É o campeonato do bairro.'),
      ],
    }),
    s('competencia', 'noun', {
      definition: 'acción de intentar ganar; también, capacidad',
      definitionPt: 'ação de tentar ganhar; também, capacidade',
      translationPt: 'competição; concorrência', english: 'competition', gender: 'f', topics: ['sports', 'money'],
      examples: [
        x('La ____ es en la playa.', 'competencia', 'A competição é na praia.'),
        x('Los precios bajan con la ____.', 'competencia', 'Os preços caem com a concorrência.'),
        x('Ganó varias ____ de natación.', 'competencias', 'Ganhou várias competições de natação.', 'pp'),
      ],
      note: 'Na Espanha, o evento esportivo é competición.',
    }),
    s('torneo', 'noun', {
      definition: 'competición con varios equipos o jugadores',
      definitionPt: 'competição com vários times ou jogadores',
      translationPt: 'torneio', english: 'tournament', gender: 'm', topics: ['sports'],
      examples: [
        x('Organizan un ____ de ajedrez.', 'torneo', 'Organizam um torneio de xadrez.'),
        x('El ____ dura una semana.', 'torneo', 'O torneio dura uma semana.'),
        x('Jugó tres ____ con dolor.', 'torneos', 'Jogou três torneios com dor.', 'pp'),
      ],
    }),
    s('medalla', 'noun', {
      definition: 'pieza redonda de metal que se da al ganador',
      definitionPt: 'peça redonda de metal que se dá ao vencedor',
      translationPt: 'medalha', english: 'medal', gender: 'f', topics: ['sports'],
      examples: [
        x('Ganó la ____ de oro.', 'medalla', 'Ganhou a medalha de ouro.', 'pp'),
        x('Guarda las ____ en un cajón.', 'medallas', 'Guarda as medalhas em uma gaveta.'),
        x('Mordió la ____ para la foto.', 'medalla', 'Mordeu a medalha para a foto.', 'pp'),
      ],
    }),
    s('trofeo', 'noun', {
      definition: 'copa u objeto que se da al ganador',
      definitionPt: 'taça ou objeto que se dá ao vencedor',
      translationPt: 'troféu', english: 'trophy', gender: 'm', topics: ['sports'],
      examples: [
        x('El ____ es más grande que el niño.', 'trofeo', 'O troféu é maior que o menino.'),
        x('Usa sus ____ como floreros.', 'trofeos', 'Usa os troféus como vasos de flor.'),
        x('Levantaron el ____ bajo la lluvia.', 'trofeo', 'Levantaram o troféu na chuva.', 'pp'),
      ],
    }),
    s('estadio', 'noun', {
      definition: 'lugar grande para ver deportes',
      definitionPt: 'lugar grande para ver esportes',
      translationPt: 'estádio', english: 'stadium', gender: 'm', topics: ['sports', 'places'],
      examples: [
        x('El ____ está lleno.', 'estadio', 'O estádio está cheio.'),
        x('Fuimos al ____ con mi abuelo.', 'estadio', 'Fomos ao estádio com o meu avô.', 'pp'),
        x('Los ____ nuevos no tienen alma.', 'estadios', 'Os estádios novos não têm alma.'),
      ],
    }),
    s('cancha', 'noun', {
      definition: 'lugar marcado para jugar fútbol, tenis o baloncesto',
      definitionPt: 'lugar marcado para jogar futebol, tênis ou basquete',
      translationPt: 'quadra, campo', english: 'court, field', gender: 'f', topics: ['sports', 'places'],
      examples: [
        x('La ____ es de tierra.', 'cancha', 'A quadra é de terra.'),
        x('Alquilan ____ de tenis por hora.', 'canchas', 'Alugam quadras de tênis por hora.'),
        x('Nos vemos en la ____ a las seis.', 'cancha', 'A gente se vê na quadra às seis.'),
      ],
      note: 'Quadra, em espanhol: cancha (esporte) e cuadra (quarteirão).',
    }),
    s('árbitro', 'noun', {
      definition: 'persona que hace cumplir las reglas del juego',
      definitionPt: 'pessoa que faz cumprir as regras do jogo',
      translationPt: 'juiz, árbitro', english: 'referee', gender: 'm', topics: ['sports', 'people'],
      examples: [
        x('El ____ no vio nada.', 'árbitro', 'O juiz não viu nada.', 'pp'),
        x('Todos gritan al ____.', 'árbitro', 'Todos gritam com o juiz.'),
        x('Los ____ corren más que nosotros.', 'árbitros', 'Os juízes correm mais que nós.'),
      ],
    }),
    s('entrenador', 'noun', {
      definition: 'persona que prepara a los deportistas',
      definitionPt: 'pessoa que prepara os esportistas',
      translationPt: 'treinador, técnico', english: 'coach', gender: 'm', topics: ['sports', 'work'],
      examples: [
        x('El ____ cambió el equipo.', 'entrenador', 'O técnico mudou o time.', 'pp'),
        x('Mi ____ nunca sonríe.', 'entrenador', 'Meu treinador nunca sorri.'),
        x('Los ____ se dieron la mano.', 'entrenadores', 'Os treinadores apertaram as mãos.', 'pp'),
      ],
    }),
    s('jugada', 'noun', {
      definition: 'acción en un partido',
      definitionPt: 'ação em uma partida',
      translationPt: 'jogada', english: 'play, move', gender: 'f', topics: ['sports'],
      examples: [
        x('Fue una ____ perfecta.', 'jugada', 'Foi uma jogada perfeita.', 'pp'),
        x('Repiten la ____ en la tele.', 'jugada', 'Repetem a jogada na tevê.'),
        x('Practican las ____ con conos.', 'jugadas', 'Treinam as jogadas com cones.'),
      ],
    }),
    s('gol', 'noun', {
      definition: 'punto en el fútbol',
      definitionPt: 'ponto no futebol',
      translationPt: 'gol', english: 'goal', gender: 'm', topics: ['sports'],
      examples: [
        x('¡____ de El Salvador!', 'Gol', 'Gol de El Salvador!'),
        x('Ganamos por tres ____ a uno.', 'goles', 'Ganhamos por três gols a um.', 'pp'),
        x('Metió un ____ con la rodilla.', 'gol', 'Fez um gol com o joelho.', 'pp'),
      ],
      note: 'Fazer um gol = meter ou marcar un gol. A trave/baliza é portería ou arco.',
    }),
    s('balón', 'noun', {
      definition: 'pelota grande para jugar al fútbol o baloncesto',
      definitionPt: 'bola grande para jogar futebol ou basquete',
      translationPt: 'bola', english: 'ball', gender: 'm', topics: ['sports'],
      synonyms: { pelota: 'bola' },
      examples: [
        x('El ____ cayó en el mar.', 'balón', 'A bola caiu no mar.', 'pp'),
        x('Inflan los ____ antes del partido.', 'balones', 'Enchem as bolas antes da partida.'),
        x('Pásame el ____.', 'balón', 'Passe a bola para mim.', 'i'),
      ],
      note: 'Falso amigo: balão de festa é globo; balón é bola grande.',
    }),
    s('rival', 'noun', {
      definition: 'persona o equipo que juega contra nosotros',
      definitionPt: 'pessoa ou time que joga contra nós',
      translationPt: 'rival, adversário', english: 'rival', gender: 'm', topics: ['sports', 'people'],
      examples: [
        x('Nuestro ____ es muy fuerte.', 'rival', 'Nosso rival é muito forte.'),
        x('Los ____ cenaron juntos.', 'rivales', 'Os rivais jantaram juntos.', 'pp'),
        x('Ganó sin ____.', 'rival', 'Ganhou sem rival.', 'pp'),
      ],
    }),
    s('récord', 'noun', {
      definition: 'la mejor marca de todas',
      definitionPt: 'a melhor marca de todas',
      translationPt: 'recorde', english: 'record', gender: 'm', topics: ['sports'],
      examples: [
        x('Batió su propio ____.', 'récord', 'Bateu o próprio recorde.', 'pp'),
        x('Es un ____ mundial.', 'récord', 'É um recorde mundial.'),
        x('Los ____ duran poco.', 'récords', 'Os recordes duram pouco.'),
      ],
    }),
    s('afición', 'noun', {
      definition: 'actividad que gusta mucho; también, grupo que apoya a un equipo',
      definitionPt: 'atividade de que se gosta muito; também, grupo que apoia um time',
      translationPt: 'hobby; torcida', english: 'hobby; fans', gender: 'f', topics: ['hobbies', 'sports'],
      examples: [
        x('La ____ canta todo el partido.', 'afición', 'A torcida canta a partida inteira.'),
        x('Su ____ es la pesca.', 'afición', 'O hobby dele é a pesca.'),
        x('Tiene muchas ____ y poco tiempo.', 'aficiones', 'Tem muitos hobbies e pouco tempo.'),
      ],
    }),
    s('gimnasio', 'noun', {
      definition: 'lugar para hacer ejercicio',
      definitionPt: 'lugar para fazer exercício',
      translationPt: 'academia; ginásio', english: 'gym', gender: 'm', topics: ['sports', 'places'],
      examples: [
        x('Pago el ____, pero no voy.', 'gimnasio', 'Pago a academia, mas não vou.'),
        x('El ____ abre a las seis.', 'gimnasio', 'A academia abre às seis.'),
        x('Los ____ están llenos en enero.', 'gimnasios', 'As academias ficam cheias em janeiro.'),
      ],
      note: 'Falso amigo: academia é escola de cursos (de idiomas, de dança).',
    }),
    s('deporte', 'noun', {
      definition: 'actividad física con reglas, como el fútbol',
      definitionPt: 'atividade física com regras, como o futebol',
      translationPt: 'esporte', english: 'sport', gender: 'm', topics: ['sports'],
      examples: [
        x('¿Qué ____ practicas?', 'deporte', 'Que esporte você pratica?'),
        x('Hago ____ tres veces por semana.', 'deporte', 'Faço esporte três vezes por semana.'),
        x('Los ____ de mar cansan mucho.', 'deportes', 'Os esportes de mar cansam muito.'),
      ],
    }),
    s('salto', 'noun', {
      definition: 'acción de elevarse con las piernas',
      definitionPt: 'ação de se elevar com as pernas',
      translationPt: 'salto, pulo', english: 'jump', gender: 'm', topics: ['sports', 'actions'],
      examples: [
        x('Dio un ____ de alegría.', 'salto', 'Deu um pulo de alegria.', 'pp'),
        x('Los ____ del delfín son hermosos.', 'saltos', 'Os saltos do golfinho são lindos.'),
        x('Fue un ____ de siete metros.', 'salto', 'Foi um salto de sete metros.', 'pp'),
      ],
      note: 'Salto do sapato é tacón. Salto também é "cachoeira": Salto Ángel.',
    }),
    s('bicicleta', 'noun', {
      definition: 'vehículo de dos ruedas que se mueve con los pies',
      definitionPt: 'veículo de duas rodas que se move com os pés',
      translationPt: 'bicicleta', english: 'bicycle', gender: 'f', topics: ['transport', 'sports'],
      examples: [
        x('Va al trabajo en ____.', 'bicicleta', 'Vai ao trabalho de bicicleta.'),
        x('Mi ____ no tiene frenos.', 'bicicleta', 'Minha bicicleta não tem freio.'),
        x('Alquilamos ____ en la playa.', 'bicicletas', 'Alugamos bicicletas na praia.'),
      ],
    }),
    s('moto', 'noun', {
      definition: 'vehículo de dos ruedas con motor',
      definitionPt: 'veículo de duas rodas com motor',
      translationPt: 'moto', english: 'motorcycle', gender: 'f', topics: ['transport'],
      examples: [
        x('Lleva la tabla en la ____.', 'moto', 'Leva a prancha na moto.'),
        x('Las ____ hacen mucho ruido.', 'motos', 'As motos fazem muito barulho.'),
        x('Se cayó de la ____, pero está bien.', 'moto', 'Caiu da moto, mas está bem.', 'pp'),
      ],
      note: 'La moto e la foto são femininas mesmo terminando em -o.',
    }),
    s('patada', 'noun', {
      definition: 'golpe con el pie',
      definitionPt: 'golpe com o pé',
      translationPt: 'chute', english: 'kick', gender: 'f', topics: ['sports', 'actions'],
      examples: [
        x('Abrió la puerta de una ____.', 'patada', 'Abriu a porta com um chute.', 'pp'),
        x('El caballo da ____.', 'patadas', 'O cavalo dá coices.'),
        x('Recibió una ____ en la pierna.', 'patada', 'Levou um chute na perna.', 'pp'),
      ],
    }),
    s('resistencia', 'noun', {
      definition: 'capacidad de aguantar',
      definitionPt: 'capacidade de aguentar',
      translationPt: 'resistência', english: 'endurance, resistance', gender: 'f', topics: ['sports', 'health'],
      examples: [
        x('Para nadar hace falta ____.', 'resistencia', 'Para nadar é preciso resistência.'),
        x('La puerta ofrece ____.', 'resistencia', 'A porta oferece resistência.'),
        x('Trabajo mi ____ corriendo.', 'resistencia', 'Trabalho a minha resistência correndo.'),
      ],
    }),
    s('ventaja', 'noun', {
      definition: 'lo que nos pone en mejor posición',
      definitionPt: 'o que nos põe em melhor posição',
      translationPt: 'vantagem', english: 'advantage', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Tiene la ____ de ser alto.', 'ventaja', 'Tem a vantagem de ser alto.'),
        x('Vivir aquí tiene ____.', 'ventajas', 'Morar aqui tem vantagens.'),
        x('Llevan dos puntos de ____.', 'ventaja', 'Estão com dois pontos de vantagem.'),
      ],
    }),
    s('concentración', 'noun', {
      definition: 'acción de poner toda la atención en algo',
      definitionPt: 'ação de pôr toda a atenção em algo',
      translationPt: 'concentração', english: 'concentration', gender: 'f', topics: ['sports'],
      examples: [
        x('Perdió la ____ por un ruido.', 'concentración', 'Perdeu a concentração por causa de um barulho.', 'pp'),
        x('El ajedrez pide ____.', 'concentración', 'O xadrez pede concentração.'),
        x('Hubo dos ____ en la plaza.', 'concentraciones', 'Houve duas concentrações na praça.', 'pp'),
      ],
    }),
    s('intento', 'noun', {
      definition: 'acción de probar a hacer algo',
      definitionPt: 'ação de tentar fazer algo',
      translationPt: 'tentativa', english: 'attempt, try', gender: 'm', topics: ['actions'],
      examples: [
        x('Lo logré al tercer ____.', 'intento', 'Consegui na terceira tentativa.', 'pp'),
        x('Cada ____ cuenta.', 'intento', 'Cada tentativa conta.'),
        x('Después de diez ____, me puse de pie.', 'intentos', 'Depois de dez tentativas, fiquei de pé.', 'pp'),
      ],
    }),
    s('golpe', 'noun', {
      definition: 'choque fuerte contra algo o alguien',
      definitionPt: 'choque forte contra algo ou alguém',
      translationPt: 'golpe, pancada', english: 'blow, hit', gender: 'm', topics: ['actions'],
      examples: [
        x('Se dio un ____ en la cabeza.', 'golpe', 'Bateu a cabeça.', 'pp'),
        x('Oí tres ____ en la puerta.', 'golpes', 'Ouvi três batidas na porta.', 'pp'),
        x('Dejó de fumar de ____.', 'golpe', 'Parou de fumar de uma vez.', 'pp'),
      ],
      note: 'De golpe = de repente, de uma vez.',
    }),
    s('competir', 'verb', {
      definition: 'intentar ganar a otros',
      definitionPt: 'tentar ganhar de outros',
      translationPt: 'competir', english: 'to compete', topics: ['sports'],
      examples: [
        x('____ con chicos mayores.', 'Compite', 'Compete com garotos mais velhos.'),
        x('Los dos hermanos ____ en todo.', 'compiten', 'Os dois irmãos competem em tudo.'),
        x('____ con fiebre y ganó.', 'Compitió', 'Competiu com febre e ganhou.', 'pp'),
      ],
    }),
    s('patear', 'verb', {
      definition: 'dar golpes con el pie',
      definitionPt: 'dar golpes com o pé',
      translationPt: 'chutar', english: 'to kick', topics: ['sports', 'actions'],
      examples: [
        x('____ la pelota contra la pared.', 'Patea', 'Chuta a bola contra a parede.'),
        x('¿Quién ____ mi silla?', 'pateó', 'Quem chutou a minha cadeira?', 'pp'),
        x('Los niños ____ una lata.', 'patean', 'Os meninos chutam uma lata.'),
      ],
    }),
    s('inclinarse', 'verb', {
      definition: 'mover el cuerpo hacia un lado o hacia delante',
      definitionPt: 'mover o corpo para um lado ou para a frente',
      translationPt: 'inclinar-se', english: 'to lean', topics: ['actions'],
      examples: [
        x('Te ____ y la tabla gira.', 'inclinas', 'Você se inclina e a prancha gira.'),
        x('La torre se ____ un poco.', 'inclina', 'A torre se inclina um pouco.'),
        x('Se ____ para oír mejor.', 'inclinó', 'Inclinou-se para ouvir melhor.', 'pp'),
      ],
    }),
    s('deslizarse', 'verb', {
      definition: 'moverse sobre algo liso sin parar',
      definitionPt: 'mover-se sobre algo liso sem parar',
      translationPt: 'deslizar', english: 'to slide, to glide', topics: ['actions', 'sports'],
      examples: [
        x('Las tablas se ____ sobre la espuma.', 'deslizan', 'As pranchas deslizam sobre a espuma.'),
        x('Me ____ por la duna.', 'deslicé', 'Deslizei pela duna.', 'pp'),
        x('El pez se ____ entre las rocas.', 'desliza', 'O peixe desliza entre as pedras.'),
      ],
    }),
    s('calentar', 'verb', {
      definition: 'hacer que algo tenga más temperatura; preparar el cuerpo',
      definitionPt: 'fazer algo ter mais temperatura; preparar o corpo',
      translationPt: 'esquentar; aquecer', english: 'to heat; to warm up', topics: ['food', 'sports'],
      antonym: ['enfriar', 'esfriar'],
      examples: [
        x('____ la sopa cinco minutos.', 'Calienta', 'Esquente a sopa por cinco minutos.', 'i'),
        x('Los jugadores ____ antes del partido.', 'calientan', 'Os jogadores se aquecem antes da partida.'),
        x('El sol ____ la arena.', 'calentó', 'O sol esquentou a areia.', 'pp'),
      ],
    }),
    s('batir', 'verb', {
      definition: 'superar una marca; también, mezclar con fuerza',
      definitionPt: 'superar uma marca; também, misturar com força',
      translationPt: 'bater (recorde, ovos)', english: 'to beat', topics: ['sports', 'food'],
      examples: [
        x('Quiere ____ el récord.', 'batir', 'Quer bater o recorde.', 'inf'),
        x('____ los huevos con azúcar.', 'Bate', 'Bata os ovos com açúcar.', 'i'),
        x('____ a todos sus rivales.', 'Batió', 'Bateu todos os rivais.', 'pp'),
      ],
      note: 'Bater em alguém é pegar ou golpear; bater na porta é tocar la puerta.',
    }),
    s('apostar', 'verb', {
      definition: 'jugar dinero a que algo va a pasar',
      definitionPt: 'arriscar dinheiro em que algo vai acontecer',
      translationPt: 'apostar', english: 'to bet', topics: ['money', 'hobbies'],
      examples: [
        x('____ a que te caes.', 'Apuesto', 'Aposto que você cai.'),
        x('____ cien dólares y perdió.', 'Apostó', 'Apostou cem dólares e perdeu.', 'pp'),
        x('¿Cuánto ____?', 'apuestas', 'Quanto você aposta?'),
      ],
    }),
    s('fracasar', 'verb', {
      definition: 'no conseguir lo que queríamos',
      definitionPt: 'não conseguir o que queríamos',
      translationPt: 'fracassar', english: 'to fail', topics: ['actions', 'work'],
      examples: [
        x('____ mil veces antes de aprender.', 'Fracasé', 'Fracassei mil vezes antes de aprender.', 'pp'),
        x('El plan ____.', 'fracasó', 'O plano fracassou.', 'pp'),
        x('Nadie quiere ____.', 'fracasar', 'Ninguém quer fracassar.', 'inf'),
      ],
    }),
    s('participar', 'verb', {
      definition: 'tomar parte en algo',
      definitionPt: 'tomar parte em algo',
      translationPt: 'participar', english: 'to participate', topics: ['actions'],
      examples: [
        x('____ surfistas de veinte países.', 'Participan', 'Participam surfistas de vinte países.'),
        x('¿Quieres ____?', 'participar', 'Você quer participar?', 'inf'),
        x('____ y quedé último.', 'Participé', 'Participei e fiquei em último.', 'pp'),
      ],
    }),
    s('empatar', 'verb', {
      definition: 'terminar con los mismos puntos',
      definitionPt: 'terminar com os mesmos pontos',
      translationPt: 'empatar', english: 'to tie, to draw', topics: ['sports'],
      examples: [
        x('____ en el último minuto.', 'Empatamos', 'Empatamos no último minuto.', 'pp'),
        x('Si ____, hay penales.', 'empatan', 'Se empatarem, tem pênaltis.'),
        x('Los dos equipos ____ a cero.', 'empataron', 'Os dois times empataram em zero a zero.', 'pp'),
      ],
    }),
    s('enfrentar', 'verb', {
      definition: 'estar frente a un problema o un rival y no huir',
      definitionPt: 'estar diante de um problema ou rival e não fugir',
      translationPt: 'enfrentar', english: 'to face', topics: ['actions'],
      examples: [
        x('____ su miedo al mar.', 'Enfrentó', 'Enfrentou o medo do mar.', 'pp'),
        x('Hay que ____ los problemas.', 'enfrentar', 'É preciso enfrentar os problemas.', 'inf'),
        x('Mañana ____ al campeón.', 'enfrentamos', 'Amanhã enfrentamos o campeão.'),
      ],
    }),
    s('retirar', 'verb', {
      definition: 'quitar algo de un lugar; con se, dejar un trabajo o un juego',
      definitionPt: 'tirar algo de um lugar; com se, deixar um trabalho ou jogo',
      translationPt: 'retirar; aposentar-se', english: 'to remove, to withdraw; to retire', topics: ['actions', 'work'],
      examples: [
        x('____ la mano del fuego.', 'Retira', 'Tire a mão do fogo.', 'i'),
        x('Se ____ a los cuarenta años.', 'retiró', 'Aposentou-se aos quarenta anos.', 'pp'),
        x('Quiero ____ dinero del cajero.', 'retirar', 'Quero retirar dinheiro do caixa.', 'inf'),
      ],
    }),
    s('deportivo', 'adjective', {
      definition: 'del ejercicio y los juegos con reglas',
      definitionPt: 'do exercício e dos jogos com regras',
      translationPt: 'esportivo', english: 'sports, sporty', topics: ['sports'],
      examples: [
        x('Usa ropa ____ todo el día.', 'deportiva', 'Usa roupa esportiva o dia todo.'),
        x('Leo las noticias ____.', 'deportivas', 'Leio as notícias esportivas.'),
        x('Tiene un auto ____.', 'deportivo', 'Tem um carro esportivo.'),
      ],
    }),
    s('éxito', 'noun', {
      definition: 'buen resultado',
      definitionPt: 'bom resultado',
      translationPt: 'sucesso', english: 'success', gender: 'm', topics: ['descriptions', 'work'],
      antonym: ['fracaso', 'fracasso'],
      examples: [
        x('La fiesta fue un ____.', 'éxito', 'A festa foi um sucesso.', 'pp'),
        x('Mucho ____ en tu trabajo.', 'éxito', 'Muito sucesso no seu trabalho.'),
        x('Canta todos sus ____.', 'éxitos', 'Canta todos os seus sucessos.'),
      ],
      note: 'Falso amigo: éxito é "sucesso"; suceso é "acontecimento". Tener éxito = fazer sucesso.',
    }),
    s('olímpico', 'adjective', {
      definition: 'de los Juegos que se hacen cada cuatro años',
      definitionPt: 'dos Jogos que se fazem a cada quatro anos',
      translationPt: 'olímpico', english: 'Olympic', topics: ['sports'],
      examples: [
        x('El surf es deporte ____.', 'olímpico', 'O surfe é esporte olímpico.'),
        x('La piscina ____ mide cincuenta metros.', 'olímpica', 'A piscina olímpica mede cinquenta metros.'),
        x('Sueña con los Juegos ____.', 'Olímpicos', 'Sonha com os Jogos Olímpicos.'),
      ],
    }),
    s('veloz', 'adjective', {
      definition: 'muy rápido',
      definitionPt: 'muito rápido',
      translationPt: 'veloz', english: 'fast, swift', topics: ['descriptions'],
      synonyms: { rápido: 'rápido' }, antonym: ['lento', 'lento'],
      examples: [
        x('Es la corredora más ____ del país.', 'veloz', 'É a corredora mais veloz do país.'),
        x('Los caballos ____ son caros.', 'veloces', 'Os cavalos velozes são caros.'),
        x('Pasó ____ como una moto.', 'veloz', 'Passou veloz como uma moto.', 'pp'),
      ],
    }),
    s('agresivo', 'adjective', {
      definition: 'que ataca con facilidad',
      definitionPt: 'que ataca com facilidade',
      translationPt: 'agressivo', english: 'aggressive', topics: ['people'],
      antonym: ['pacífico', 'pacífico'],
      examples: [
        x('El perro no es ____.', 'agresivo', 'O cachorro não é agressivo.'),
        x('Juegan de manera ____.', 'agresiva', 'Jogam de maneira agressiva.'),
        x('Los conductores aquí son ____.', 'agresivos', 'Os motoristas aqui são agressivos.'),
      ],
    }),
    s('unido', 'adjective', {
      definition: 'muy cerca de otros, por cariño o por trabajo',
      definitionPt: 'muito perto de outros, por carinho ou por trabalho',
      translationPt: 'unido', english: 'united, close', topics: ['people'],
      examples: [
        x('Somos una familia ____.', 'unida', 'Somos uma família unida.'),
        x('El equipo está más ____ que nunca.', 'unido', 'O time está mais unido do que nunca.'),
        x('Los vecinos ____ pintaron la cancha.', 'unidos', 'Os vizinhos unidos pintaram a quadra.', 'pp'),
      ],
    }),
    s('justamente', 'adverb', {
      definition: 'en ese preciso momento o lugar',
      definitionPt: 'nesse exato momento ou lugar',
      translationPt: 'justamente', english: 'precisely, just', topics: ['time'],
      synonyms: { exactamente: 'exatamente' },
      examples: [
        x('____ hablaba de ti.', 'Justamente', 'Eu estava justamente falando de você.', 'im'),
        x('Eso es ____ lo que quiero.', 'justamente', 'Isso é justamente o que eu quero.'),
        x('Llegó ____ cuando salíamos.', 'justamente', 'Chegou justamente quando saíamos.', 'pp'),
      ],
    }),
    s('actuar', 'verb', {
      definition: 'hacer algo; también, trabajar como actor',
      definitionPt: 'fazer algo; também, trabalhar como ator',
      translationPt: 'agir; atuar', english: 'to act', topics: ['actions', 'hobbies'],
      examples: [
        x('Hay que ____ rápido.', 'actuar', 'É preciso agir rápido.', 'inf'),
        x('____ como un profesional.', 'Actúa', 'Age como um profissional.'),
        x('____ en un teatro pequeño.', 'Actuaron', 'Atuaram em um teatro pequeno.', 'pp'),
      ],
      note: 'Agir se diz actuar no dia a dia.',
    }),
    s('actuación', 'noun', {
      definition: 'trabajo de un actor, músico o deportista ante el público',
      definitionPt: 'trabalho de um ator, músico ou esportista diante do público',
      translationPt: 'atuação, apresentação', english: 'performance', gender: 'f', topics: ['hobbies', 'sports'],
      examples: [
        x('Su ____ en la final fue brillante.', 'actuación', 'A atuação dele na final foi brilhante.', 'pp'),
        x('Hay dos ____ esta noche.', 'actuaciones', 'Tem duas apresentações hoje à noite.'),
        x('Aplaudieron la ____ de los niños.', 'actuación', 'Aplaudiram a apresentação das crianças.', 'pp'),
      ],
    }),
  ],
  ...elTuncoTalk,
}
