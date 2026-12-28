import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 11: Montevidéu. A capital by the river: football, news, music, work and opinions.

const s = spanishSense('A1')

export const phase11: Phase = {
  id: 'es:a1:11',
  number: 11,
  cefr: 'A1',
  city: 'Montevidéu',
  region: 'Uruguai',
  arrival: 'Tambores de candombe na esquina, mate debaixo do braço e todo mundo caminhando na Rambla. Em Montevidéu se conversa sobre tudo: futebol, notícia, trabalho e vizinhos. Entre na roda.',
  senses: [
    s('tratar', 'verb', {
      definition: 'intentar hacer algo; también, hablar de un tema',
      definitionPt: 'tentar fazer algo; também, falar de um tema',
      translationPt: 'tentar; tratar (de)', english: 'to try; to be about', topics: ['actions', 'communication'],
      synonyms: { intentar: 'tentar' },
      examples: [
        x('Yo ____ de llegar siempre a tiempo.', 'trato', 'Eu tento chegar sempre na hora.'),
        x('La película ____ de un viejo pescador.', 'trata', 'O filme trata de um velho pescador.'),
        x('Mis padres ____ a todos con cariño.', 'tratan', 'Meus pais tratam todos com carinho.'),
      ],
    }),
    s('lograr', 'verb', {
      definition: 'llegar a hacer algo difícil',
      definitionPt: 'chegar a fazer algo difícil',
      translationPt: 'conseguir', english: 'to manage, to achieve', topics: ['work', 'actions'],
      synonyms: { conseguir: 'conseguir' },
      examples: [
        x('Nunca ____ abrir estos frascos.', 'logro', 'Nunca consigo abrir estes vidros.'),
        x('El equipo ____ un empate en el último minuto.', 'logra', 'O time consegue um empate no último minuto.'),
        x('Es difícil ____ entradas para la final.', 'lograr', 'É difícil conseguir ingressos para a final.', 'inf'),
      ],
    }),
    s('decidir', 'verb', {
      definition: 'pensar y elegir qué hacer',
      definitionPt: 'pensar e escolher o que fazer',
      translationPt: 'decidir', english: 'to decide', topics: ['work'],
      examples: [
        x('Tú ____: ¿cine o teatro?', 'decides', 'Você decide: cinema ou teatro?'),
        x('El árbitro ____ parar el partido.', 'decide', 'O árbitro decide parar o jogo.'),
        x('No puedo ____ sola.', 'decidir', 'Não posso decidir sozinha.', 'inf'),
      ],
    }),
    s('compartir', 'verb', {
      definition: 'dar a otros una parte de lo que tenemos',
      definitionPt: 'dar a outros uma parte do que temos',
      translationPt: 'compartilhar, dividir', english: 'to share', topics: ['people'],
      examples: [
        x('Aquí todos ____ el mate.', 'comparten', 'Aqui todos dividem o mate.'),
        x('Yo ____ piso con dos amigas.', 'comparto', 'Eu divido apartamento com duas amigas.'),
        x('Mi hermano no ____ sus juguetes.', 'comparte', 'Meu irmão não divide os brinquedos dele.'),
      ],
    }),
    s('celebrar', 'verb', {
      definition: 'hacer una fiesta por algo bueno',
      definitionPt: 'fazer uma festa por algo bom',
      translationPt: 'comemorar', english: 'to celebrate', topics: ['people', 'hobbies'],
      synonyms: { festejar: 'festejar' },
      examples: [
        x('Mis abuelos ____ cincuenta años de casados.', 'celebran', 'Meus avós comemoram cinquenta anos de casados.'),
        x('La ciudad ____ el carnaval más largo del mundo.', 'celebra', 'A cidade comemora o carnaval mais longo do mundo.'),
        x('¡Hay que ____ este gol!', 'celebrar', 'Tem que comemorar este gol!', 'inf'),
      ],
    }),
    s('discutir', 'verb', {
      definition: 'hablar con enfado porque no pensamos igual',
      definitionPt: 'falar com raiva porque não pensamos igual',
      translationPt: 'discutir, brigar', english: 'to argue', topics: ['communication'],
      examples: [
        x('Mis vecinos ____ todas las noches.', 'discuten', 'Meus vizinhos discutem todas as noites.'),
        x('Yo no ____ de política en la cena.', 'discuto', 'Eu não discuto política no jantar.'),
        x('¿Por qué ____ tú con el árbitro?', 'discutes', 'Por que você discute com o árbitro?'),
      ],
    }),
    s('aceptar', 'verb', {
      definition: 'decir sí a algo que nos ofrecen',
      definitionPt: 'dizer sim a algo que nos oferecem',
      translationPt: 'aceitar', english: 'to accept', topics: ['communication'],
      antonym: ['rechazar', 'recusar'],
      examples: [
        x('Yo ____ tu invitación con gusto.', 'acepto', 'Eu aceito o seu convite com prazer.'),
        x('La taquilla no ____ tarjetas.', 'acepta', 'A bilheteria não aceita cartões.'),
        x('Mis jefes no ____ mis ideas.', 'aceptan', 'Meus chefes não aceitam as minhas ideias.'),
      ],
    }),
    s('ofrecer', 'verb', {
      definition: 'decir a alguien que puede tener algo',
      definitionPt: 'dizer a alguém que pode ter algo',
      translationPt: 'oferecer', english: 'to offer', topics: ['communication', 'work'],
      examples: [
        x('Mi vecina siempre me ____ un mate.', 'ofrece', 'Minha vizinha sempre me oferece um mate.'),
        x('Yo te ____ mi casa.', 'ofrezco', 'Eu te ofereço a minha casa.'),
        x('El club ____ clases de tambor.', 'ofrece', 'O clube oferece aulas de tambor.'),
      ],
    }),
    s('preocupar', 'verb', {
      definition: 'causar miedo o inquietud',
      definitionPt: 'causar medo ou inquietação',
      translationPt: 'preocupar', english: 'to worry', topics: ['feelings'],
      examples: [
        x('Me ____ la salud de mi padre.', 'preocupa', 'A saúde do meu pai me preocupa.'),
        x('Me ____ mucho las noticias de hoy.', 'preocupan', 'As notícias de hoje me preocupam muito.'),
        x('No quiero ____ a mi madre.', 'preocupar', 'Não quero preocupar a minha mãe.', 'inf'),
      ],
    }),
    s('funcionar', 'verb', {
      definition: 'hacer bien su trabajo (una máquina o un plan)',
      definitionPt: 'fazer bem o seu trabalho (uma máquina ou um plano)',
      translationPt: 'funcionar', english: 'to work, to function', topics: ['work', 'home'],
      examples: [
        x('El ascensor no ____.', 'funciona', 'O elevador não funciona.'),
        x('¿Cómo ____ esta cámara?', 'funciona', 'Como funciona esta câmera?'),
        x('Los semáforos no ____ con la tormenta.', 'funcionan', 'Os semáforos não funcionam com a tempestade.'),
      ],
    }),
    s('crear', 'verb', {
      definition: 'hacer algo que no existía',
      definitionPt: 'fazer algo que não existia',
      translationPt: 'criar', english: 'to create', topics: ['work', 'hobbies'],
      antonym: ['destruir', 'destruir'],
      examples: [
        x('Mi prima ____ joyas con vidrio.', 'crea', 'Minha prima cria joias com vidro.'),
        x('Quieren ____ un museo del carnaval.', 'crear', 'Querem criar um museu do carnaval.', 'inf'),
        x('Los artistas ____ disfraces enormes.', 'crean', 'Os artistas criam fantasias enormes.'),
      ],
    }),
    s('preferir', 'verb', {
      definition: 'querer más una cosa que otra',
      definitionPt: 'querer mais uma coisa do que outra',
      translationPt: 'preferir', english: 'to prefer', topics: ['feelings'],
      examples: [
        x('Yo ____ el té al café.', 'prefiero', 'Eu prefiro chá a café.'),
        x('Mi hijo ____ jugar en la calle.', 'prefiere', 'Meu filho prefere brincar na rua.'),
        x('¿Qué ____ tú, carne o pescado?', 'prefieres', 'O que você prefere, carne ou peixe?'),
      ],
    }),
    s('ambos', 'adjective', {
      definition: 'los dos',
      definitionPt: 'os dois',
      translationPt: 'ambos', english: 'both', topics: ['people'],
      examples: [
        x('____ equipos juegan bien.', 'Ambos', 'Os dois times jogam bem.', 'p', { wrong: ['Ambas', 'Ninguno', 'Varias'] }),
        x('Toca la guitarra con ____ manos.', 'ambas', 'Toca violão com as duas mãos.', 'p', { wrong: ['ambos', 'varios', 'toda'] }),
        x('Mis dos hijos son altos, y ____ juegan al baloncesto.', 'ambos', 'Meus dois filhos são altos, e ambos jogam basquete.', 'p', { wrong: ['ambas', 'ninguno', 'cada'] }),
      ],
    }),
    s('realmente', 'adverb', {
      definition: 'de verdad',
      definitionPt: 'de verdade',
      translationPt: 'realmente', english: 'really', topics: ['communication'],
      examples: [
        x('Es un partido ____ emocionante.', 'realmente', 'É um jogo realmente emocionante.'),
        x('¿____ crees esa noticia?', 'Realmente', 'Você realmente acredita nessa notícia?'),
        x('Estoy ____ cansada hoy.', 'realmente', 'Estou realmente cansada hoje.'),
      ],
    }),
    s('finalmente', 'adverb', {
      definition: 'después de mucho tiempo',
      definitionPt: 'depois de muito tempo',
      translationPt: 'finalmente', english: 'finally', topics: ['time'],
      synonyms: { 'por fin': 'enfim' },
      examples: [
        x('____ sale el sol.', 'Finalmente', 'Finalmente sai o sol.'),
        x('Buscamos una hora y ____ aparcamos.', 'finalmente', 'Procuramos uma hora e finalmente estacionamos.'),
        x('Después de tres meses, ____ tengo trabajo.', 'finalmente', 'Depois de três meses, finalmente tenho trabalho.'),
      ],
    }),
    s('atrás', 'adverb', {
      definition: 'en la parte de detrás, o hacia ella',
      definitionPt: 'na parte de trás, ou em direção a ela',
      translationPt: 'atrás, para trás', english: 'back, behind', topics: ['places'],
      antonym: ['adelante', 'adiante'],
      examples: [
        x('Los niños van ____ en el coche.', 'atrás', 'As crianças vão atrás no carro.'),
        x('Da un paso ____, por favor.', 'atrás', 'Dê um passo para trás, por favor.'),
        x('No mires ____: corre.', 'atrás', 'Não olhe para trás: corra.'),
      ],
    }),
    s('público', 'adjective', {
      definition: 'que es para toda la gente',
      definitionPt: 'que é para toda a gente',
      translationPt: 'público', english: 'public', topics: ['places'],
      antonym: ['privado', 'particular'],
      examples: [
        x('La playa es ____.', 'pública', 'A praia é pública.'),
        x('Uso siempre el transporte ____.', 'público', 'Uso sempre o transporte público.'),
        x('Hay baños ____ en la Rambla.', 'públicos', 'Tem banheiros públicos na Rambla.'),
      ],
    }),
    s('justo', 'adjective', {
      definition: 'que da a cada uno lo que debe tener',
      definitionPt: 'que dá a cada um o que deve ter',
      translationPt: 'justo', english: 'fair', topics: ['people'],
      antonym: ['injusto', 'injusto'],
      examples: [
        x('No es ____: yo llegué primero.', 'justo', 'Não é justo: eu cheguei primeiro.'),
        x('Necesitamos leyes más ____.', 'justas', 'Precisamos de leis mais justas.'),
        x('La profesora es exigente, pero ____.', 'justa', 'A professora é exigente, mas justa.'),
      ],
    }),
    s('posible', 'adjective', {
      definition: 'que puede pasar o hacerse',
      definitionPt: 'que pode acontecer ou ser feito',
      translationPt: 'possível', english: 'possible', topics: ['descriptions'],
      antonym: ['imposible', 'impossível'],
      examples: [
        x('Es ____ que llueva esta tarde.', 'posible', 'É possível que chova esta tarde.'),
        x('Hay dos respuestas ____.', 'posibles', 'Há duas respostas possíveis.'),
        x('¿Es ____ cambiar la fecha?', 'posible', 'É possível mudar a data?'),
      ],
    }),
    s('imposible', 'adjective', {
      definition: 'que no puede pasar o hacerse',
      definitionPt: 'que não pode acontecer ou ser feito',
      translationPt: 'impossível', english: 'impossible', topics: ['descriptions'],
      antonym: ['posible', 'possível'],
      examples: [
        x('Es ____ aparcar en el centro.', 'imposible', 'É impossível estacionar no centro.'),
        x('Le gustan los amores ____.', 'imposibles', 'Gosta de amores impossíveis.'),
        x('Parece una misión ____.', 'imposible', 'Parece uma missão impossível.'),
      ],
    }),
    s('necesario', 'adjective', {
      definition: 'que hace falta',
      definitionPt: 'que faz falta',
      translationPt: 'necessário', english: 'necessary', topics: ['descriptions'],
      examples: [
        x('No es ____ reservar.', 'necesario', 'Não é necessário reservar.'),
        x('Tengo toda la información ____.', 'necesaria', 'Tenho toda a informação necessária.'),
        x('Lleva solo las cosas ____.', 'necesarias', 'Leve só as coisas necessárias.'),
      ],
    }),
    s('propio', 'adjective', {
      definition: 'que es de uno mismo',
      definitionPt: 'que é da própria pessoa',
      translationPt: 'próprio', english: 'own', topics: ['people'],
      examples: [
        x('Tengo mi ____ negocio.', 'propio', 'Tenho meu próprio negócio.'),
        x('Cada barrio tiene su ____ música.', 'propia', 'Cada bairro tem a sua própria música.'),
        x('Lo vi con mis ____ ojos.', 'propios', 'Eu vi com os meus próprios olhos.', 'pp'),
      ],
    }),
    s('mayor', 'adjective', {
      definition: 'que tiene más años; también, más grande',
      definitionPt: 'que tem mais anos; também, maior',
      translationPt: 'mais velho; maior', english: 'older; bigger', topics: ['people'],
      antonym: ['menor', 'mais novo, menor'],
      examples: [
        x('Mi hermana ____ vive en España.', 'mayor', 'Minha irmã mais velha mora na Espanha.'),
        x('Las personas ____ viajan gratis.', 'mayores', 'Os idosos viajam de graça.'),
        x('El ____ problema es el tráfico.', 'mayor', 'O maior problema é o trânsito.'),
      ],
    }),
    s('menor', 'adjective', {
      definition: 'que tiene menos años; también, más pequeño',
      definitionPt: 'que tem menos anos; também, mais pequeno',
      translationPt: 'mais novo; menor', english: 'younger; smaller', topics: ['people'],
      antonym: ['mayor', 'mais velho, maior'],
      examples: [
        x('Mi hermano ____ toca el tambor.', 'menor', 'Meu irmão mais novo toca tambor.'),
        x('No tengo la ____ idea.', 'menor', 'Não tenho a menor ideia.'),
        x('Los hijos ____ pagan la mitad.', 'menores', 'Os filhos menores pagam a metade.'),
      ],
    }),
    s('peor', 'adjective', {
      definition: 'menos bueno',
      definitionPt: 'menos bom',
      translationPt: 'pior', english: 'worse, worst', topics: ['descriptions'],
      antonym: ['mejor', 'melhor'],
      examples: [
        x('Hoy el tráfico está ____ que ayer.', 'peor', 'Hoje o trânsito está pior que ontem.'),
        x('Es la ____ película del año.', 'peor', 'É o pior filme do ano.'),
        x('Las ____ mesas están junto a la cocina.', 'peores', 'As piores mesas ficam junto da cozinha.'),
      ],
    }),
    s('especial', 'adjective', {
      definition: 'que no es como los demás, y nos importa',
      definitionPt: 'que não é como os outros, e é importante para nós',
      translationPt: 'especial', english: 'special', topics: ['descriptions'],
      antonym: ['normal', 'normal'],
      examples: [
        x('Hoy es un día muy ____.', 'especial', 'Hoje é um dia muito especial.'),
        x('Tenemos platos ____ sin gluten.', 'especiales', 'Temos pratos especiais sem glúten.'),
        x('Eres una persona ____ para mí.', 'especial', 'Você é uma pessoa especial para mim.'),
      ],
    }),
    s('perfecto', 'adjective', {
      definition: 'sin ningún error',
      definitionPt: 'sem nenhum erro',
      translationPt: 'perfeito', english: 'perfect', topics: ['descriptions'],
      examples: [
        x('Es el lugar ____ para ver el partido.', 'perfecto', 'É o lugar perfeito para ver o jogo.'),
        x('Tu pronunciación es ____.', 'perfecta', 'Sua pronúncia é perfeita.'),
        x('Nadie tiene padres ____.', 'perfectos', 'Ninguém tem pais perfeitos.'),
      ],
    }),
    s('equipo', 'noun', {
      definition: 'grupo que juega o trabaja unido',
      definitionPt: 'grupo que joga ou trabalha unido',
      translationPt: 'time, equipe', english: 'team', gender: 'm', topics: ['sports', 'work'],
      examples: [
        x('Mi ____ lleva camiseta celeste.', 'equipo', 'Meu time usa camisa azul-celeste.'),
        x('Los dos ____ salen al campo.', 'equipos', 'Os dois times entram em campo.'),
        x('Somos un buen ____ en la oficina.', 'equipo', 'Somos uma boa equipe no escritório.'),
      ],
    }),
    s('partido', 'noun', {
      definition: 'encuentro de fútbol o de otro deporte',
      definitionPt: 'encontro de futebol ou de outro esporte',
      translationPt: 'jogo, partida', english: 'match, game', gender: 'm', topics: ['sports'],
      examples: [
        x('El ____ empieza a las cuatro.', 'partido', 'O jogo começa às quatro.'),
        x('Vemos todos los ____ de la selección.', 'partidos', 'Vemos todos os jogos da seleção.'),
        x('El árbitro termina el ____.', 'partido', 'O árbitro encerra o jogo.'),
      ],
    }),
    s('juego', 'noun', {
      definition: 'actividad con reglas para divertirse',
      definitionPt: 'atividade com regras para se divertir',
      translationPt: 'jogo', english: 'game', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Este ____ es para cuatro personas.', 'juego', 'Este jogo é para quatro pessoas.'),
        x('Mi abuelo sabe todos los ____ de cartas.', 'juegos', 'Meu avô sabe todos os jogos de cartas.'),
        x('Explícame las reglas del ____.', 'juego', 'Explique-me as regras do jogo.'),
      ],
    }),
    s('jugador', 'noun', {
      definition: 'persona que participa en un deporte',
      definitionPt: 'pessoa que participa de um esporte',
      translationPt: 'jogador', english: 'player', gender: 'm', topics: ['sports', 'people'],
      examples: [
        x('El ____ número nueve marca un gol.', 'jugador', 'O jogador número nove marca um gol.'),
        x('Hay once ____ en el campo.', 'jugadores', 'Há onze jogadores em campo.'),
        x('Ese ____ es muy rápido.', 'jugador', 'Esse jogador é muito rápido.'),
      ],
    }),
    s('pelota', 'noun', {
      definition: 'objeto redondo para jugar',
      definitionPt: 'objeto redondo para jogar',
      translationPt: 'bola', english: 'ball', gender: 'f', topics: ['sports'],
      synonyms: { balón: 'bola' },
      examples: [
        x('La ____ entra en la red.', 'pelota', 'A bola entra na rede.'),
        x('El perro trae la ____ en la boca.', 'pelota', 'O cachorro traz a bola na boca.'),
        x('Hay tres ____ en el tejado.', 'pelotas', 'Tem três bolas no telhado.'),
      ],
    }),
    s('noticia', 'noun', {
      definition: 'información nueva sobre algo que pasó',
      definitionPt: 'informação nova sobre algo que aconteceu',
      translationPt: 'notícia', english: 'news', gender: 'f', topics: ['communication'],
      examples: [
        x('Tengo una buena ____.', 'noticia', 'Tenho uma boa notícia.'),
        x('Mi padre ve las ____ a las ocho.', 'noticias', 'Meu pai vê o noticiário às oito.'),
        x('La ____ sale en todos los periódicos.', 'noticia', 'A notícia sai em todos os jornais.'),
      ],
    }),
    s('periódico', 'noun', {
      definition: 'hojas con la información del día, que salen cada mañana',
      definitionPt: 'folhas com a informação do dia, que saem toda manhã',
      translationPt: 'jornal', english: 'newspaper', gender: 'm', topics: ['communication'],
      synonyms: { diario: 'jornal' },
      examples: [
        x('Mi abuelo compra el ____ en el quiosco.', 'periódico', 'Meu avô compra o jornal na banca.'),
        x('Leo el ____ en el autobús.', 'periódico', 'Leio o jornal no ônibus.'),
        x('Los ____ hablan de la final.', 'periódicos', 'Os jornais falam da final.'),
      ],
    }),
    s('televisión', 'noun', {
      definition: 'aparato con pantalla para ver programas',
      definitionPt: 'aparelho com tela para ver programas',
      translationPt: 'televisão', english: 'television', gender: 'f', topics: ['home'],
      synonyms: { tele: 'tevê' },
      examples: [
        x('La ____ está muy alta.', 'televisión', 'A televisão está muito alta.'),
        x('Vemos la ____ después de cenar.', 'televisión', 'Vemos televisão depois do jantar.'),
        x('Venden ____ de segunda mano.', 'televisiones', 'Vendem televisões de segunda mão.'),
      ],
    }),
    s('película', 'noun', {
      definition: 'historia que vemos en el cine',
      definitionPt: 'história que vemos no cinema',
      translationPt: 'filme', english: 'movie', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ dura dos horas.', 'película', 'O filme dura duas horas.'),
        x('Me gustan las ____ de terror.', 'películas', 'Gosto de filmes de terror.'),
        x('¿A qué hora empieza la ____?', 'película', 'A que horas começa o filme?'),
      ],
    }),
    s('canción', 'noun', {
      definition: 'música con letra',
      definitionPt: 'música com letra',
      translationPt: 'canção, música', english: 'song', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Esta ____ me hace llorar.', 'canción', 'Esta música me faz chorar.'),
        x('Sé todas las ____ de Jorge Drexler.', 'canciones', 'Sei todas as músicas do Jorge Drexler.'),
        x('Escribe una ____ para su novia.', 'canción', 'Escreve uma música para a namorada.'),
      ],
    }),
    s('voz', 'noun', {
      definition: 'sonido que sale de la garganta al hablar',
      definitionPt: 'som que sai da garganta ao falar',
      translationPt: 'voz', english: 'voice', gender: 'f', topics: ['communication'],
      examples: [
        x('Tienes una ____ muy bonita.', 'voz', 'Você tem uma voz muito bonita.'),
        x('Oigo ____ en la calle.', 'voces', 'Ouço vozes na rua.'),
        x('Baja la ____, el bebé duerme.', 'voz', 'Fale mais baixo, o bebê está dormindo.', 'i'),
      ],
    }),
    s('grupo', 'noun', {
      definition: 'varias personas o cosas juntas',
      definitionPt: 'várias pessoas ou coisas juntas',
      translationPt: 'grupo', english: 'group', gender: 'm', topics: ['people'],
      examples: [
        x('Un ____ de tambores pasa por mi calle.', 'grupo', 'Um grupo de tambores passa pela minha rua.'),
        x('Hacemos el trabajo en ____ de tres.', 'grupos', 'Fazemos o trabalho em grupos de três.'),
        x('Viajo con un ____ de amigos.', 'grupo', 'Viajo com um grupo de amigos.'),
      ],
    }),
    s('ley', 'noun', {
      definition: 'regla que todos en un país deben seguir',
      definitionPt: 'regra que todos em um país devem seguir',
      translationPt: 'lei', english: 'law', gender: 'f', topics: ['places', 'work'],
      examples: [
        x('La ____ prohíbe fumar en los bares.', 'ley', 'A lei proíbe fumar nos bares.'),
        x('El congreso vota tres ____ nuevas.', 'leyes', 'O congresso vota três leis novas.'),
        x('Nadie está por encima de la ____.', 'ley', 'Ninguém está acima da lei.'),
      ],
    }),
    s('derecho', 'noun', {
      definition: 'lo que una persona puede hacer o pedir por ley',
      definitionPt: 'o que uma pessoa pode fazer ou pedir por lei',
      translationPt: 'direito', english: 'right', gender: 'm', topics: ['people', 'work'],
      antonym: ['deber', 'dever'],
      examples: [
        x('Todos tenemos ____ a estudiar.', 'derecho', 'Todos temos direito a estudar.'),
        x('Lucha por los ____ de las mujeres.', 'derechos', 'Luta pelos direitos das mulheres.'),
        x('Mi sobrina estudia ____.', 'Derecho', 'Minha sobrinha estuda Direito.'),
      ],
    }),
    s('libertad', 'noun', {
      definition: 'estado de quien puede hacer lo que quiere',
      definitionPt: 'estado de quem pode fazer o que quer',
      translationPt: 'liberdade', english: 'freedom', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ no tiene precio.', 'libertad', 'A liberdade não tem preço.'),
        x('El motorhome me da mucha ____.', 'libertad', 'O motorhome me dá muita liberdade.'),
        x('La ley protege nuestras ____.', 'libertades', 'A lei protege as nossas liberdades.'),
      ],
    }),
    s('museo', 'noun', {
      definition: 'lugar donde se guardan y se ven obras de arte o cosas antiguas',
      definitionPt: 'lugar onde se guardam e se veem obras de arte ou coisas antigas',
      translationPt: 'museu', english: 'museum', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ del fútbol está en el estadio.', 'museo', 'O museu do futebol fica no estádio.'),
        x('Los ____ son gratis los domingos.', 'museos', 'Os museus são grátis aos domingos.'),
        x('Salimos del ____ con hambre.', 'museo', 'Saímos do museu com fome.'),
      ],
    }),
    s('oficina', 'noun', {
      definition: 'lugar con mesas y ordenadores donde se trabaja',
      definitionPt: 'lugar com mesas e computadores onde se trabalha',
      translationPt: 'escritório', english: 'office', gender: 'f', topics: ['work', 'places'],
      examples: [
        x('Mi ____ está en el décimo piso.', 'oficina', 'Meu escritório fica no décimo andar.'),
        x('Las ____ cierran a las seis.', 'oficinas', 'Os escritórios fecham às seis.'),
        x('Hoy no voy a la ____.', 'oficina', 'Hoje não vou ao escritório.'),
      ],
    }),
    s('empresa', 'noun', {
      definition: 'grupo de personas que trabajan para vender algo',
      definitionPt: 'grupo de pessoas que trabalham para vender algo',
      translationPt: 'empresa', english: 'company', gender: 'f', topics: ['work'],
      examples: [
        x('Mi madre tiene una ____ de turismo.', 'empresa', 'Minha mãe tem uma empresa de turismo.'),
        x('Trabajo en una ____ alemana.', 'empresa', 'Trabalho em uma empresa alemã.'),
        x('Muchas ____ cierran en enero.', 'empresas', 'Muitas empresas fecham em janeiro.'),
      ],
    }),
    s('carne', 'noun', {
      definition: 'parte de los animales que comemos',
      definitionPt: 'parte dos animais que comemos',
      translationPt: 'carne', english: 'meat', gender: 'f', topics: ['food'],
      examples: [
        x('En Uruguay se come mucha ____.', 'carne', 'No Uruguai se come muita carne.'),
        x('No como ____ los viernes.', 'carne', 'Não como carne às sextas.'),
        x('¿Cómo quiere la ____?', 'carne', 'Como o senhor quer a carne?'),
      ],
    }),
    s('cerveza', 'noun', {
      definition: 'bebida amarilla con espuma',
      definitionPt: 'bebida amarela com espuma',
      translationPt: 'cerveja', english: 'beer', gender: 'f', topics: ['food'],
      examples: [
        x('Dos ____ bien frías, por favor.', 'cervezas', 'Duas cervejas bem geladas, por favor.'),
        x('Esta ____ es de la casa.', 'cerveza', 'Esta cerveja é da casa.'),
        x('Mi tío hace ____ en el garaje.', 'cerveza', 'Meu tio faz cerveja na garagem.'),
      ],
    }),
    s('vecino', 'noun', {
      definition: 'persona que vive cerca de nuestra casa',
      definitionPt: 'pessoa que mora perto da nossa casa',
      translationPt: 'vizinho', english: 'neighbor', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ riega mis plantas.', 'vecino', 'Meu vizinho rega as minhas plantas.'),
        x('Los ____ tocan el tambor los domingos.', 'vecinos', 'Os vizinhos tocam tambor aos domingos.'),
        x('El ____ del tercero es músico.', 'vecino', 'O vizinho do terceiro é músico.'),
      ],
    }),
    s('novio', 'noun', {
      definition: 'hombre con quien una persona sale y a quien quiere',
      definitionPt: 'homem com quem uma pessoa sai e de quem gosta',
      translationPt: 'namorado', english: 'boyfriend', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ cocina muy bien.', 'novio', 'Meu namorado cozinha muito bem.'),
        x('Los ____ se besan en la iglesia.', 'novios', 'Os noivos se beijam na igreja.'),
        x('Sofía viene con su ____.', 'novio', 'A Sofía vem com o namorado dela.'),
      ],
    }),
    s('esposo', 'noun', {
      definition: 'hombre con quien una persona está casada',
      definitionPt: 'homem com quem uma pessoa é casada',
      translationPt: 'marido, esposo', english: 'husband', gender: 'm', topics: ['people'],
      synonyms: { marido: 'marido' },
      examples: [
        x('Mi ____ trabaja en el puerto.', 'esposo', 'Meu marido trabalha no porto.'),
        x('Los ____ celebran sus bodas de plata.', 'esposos', 'Os esposos comemoram as bodas de prata.'),
        x('Le presento a mi ____.', 'esposo', 'Este é o meu marido.'),
      ],
    }),
  ],
}
