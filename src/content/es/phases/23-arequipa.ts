import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { arequipaTalk } from '../phrases/a2-arequipa.ts'

// City 23: Arequipa. The white city between volcanoes: character, feelings, friendship and falling
// out.

const s = spanishSense('A2')

export const phase23: Phase = {
  id: 'es:a2:11',
  number: 23,
  cefr: 'A2',
  city: 'Arequipa',
  region: 'Peru',
  arrival: 'A cidade é toda de pedra branca, com três vulcões tomando conta dela, e atrás de um portão existe um mosteiro que é outra cidade, em silêncio. Bom lugar para falar de sentimentos: raiva, amor, vergonha, saudade e perdão.',
  senses: [
    s('callarse', 'verb', {
      definition: 'dejar de hablar',
      definitionPt: 'parar de falar',
      translationPt: 'calar-se, ficar quieto', english: 'to be quiet', topics: ['communication'],
      antonym: ['hablar', 'falar'],
      examples: [
        x('Todos se ____ cuando entra la monja.', 'callan', 'Todos se calam quando entra a freira.'),
        x('Yo me ____ para no discutir.', 'callé', 'Eu me calei para não brigar.', 'pp'),
        x('El bebé por fin se ____.', 'calló', 'O bebê finalmente ficou quieto.', 'pp'),
      ],
      note: '¡Cállate! = cale a boca! Não confunda com caerse (cair): se cayó, se calló soam igual na América Latina.',
    }),
    s('destruir', 'verb', {
      definition: 'romper algo del todo',
      definitionPt: 'quebrar algo totalmente',
      translationPt: 'destruir', english: 'to destroy', topics: ['actions'],
      antonym: ['construir', 'construir'],
      examples: [
        x('Un terremoto ____ la catedral en 1868.', 'destruyó', 'Um terremoto destruiu a catedral em 1868.', 'pp'),
        x('Las mentiras ____ la amistad.', 'destruyen', 'As mentiras destroem a amizade.'),
        x('El fuego ____ todo a su paso.', 'destruye', 'O fogo destrói tudo por onde passa.'),
      ],
    }),
    s('confiar', 'verb', {
      definition: 'creer que alguien no nos va a hacer daño',
      definitionPt: 'acreditar que alguém não vai nos fazer mal',
      translationPt: 'confiar', english: 'to trust', topics: ['feelings', 'people'],
      examples: [
        x('Yo ____ en ti.', 'confío', 'Eu confio em você.'),
        x('¿____ tú en ese vendedor?', 'Confías', 'Você confia nesse vendedor?'),
        x('Mi madre ____ en la persona equivocada.', 'confió', 'Minha mãe confiou na pessoa errada.', 'pp'),
      ],
      note: 'Repare no acento: confío, confías, confía. Pede en.',
    }),
    s('odiar', 'verb', {
      definition: 'no querer nada a alguien o algo, con mucha fuerza',
      definitionPt: 'não gostar nada de alguém ou de algo, com muita força',
      translationPt: 'odiar', english: 'to hate', topics: ['feelings'],
      antonym: ['amar', 'amar'],
      examples: [
        x('Yo ____ levantarme temprano.', 'odio', 'Eu odeio levantar cedo.'),
        x('De niños se ____; hoy son amigos.', 'odiaban', 'Quando crianças eles se odiavam; hoje são amigos.', 'im'),
        x('Mi gato ____ el agua.', 'odia', 'Meu gato odeia água.'),
      ],
    }),
    s('mentir', 'verb', {
      definition: 'no decir la verdad',
      definitionPt: 'não dizer a verdade',
      translationPt: 'mentir', english: 'to lie', topics: ['communication'],
      examples: [
        x('Yo no ____ nunca, de verdad.', 'miento', 'Eu não minto nunca, de verdade.'),
        x('Tú ____ muy mal, se te nota.', 'mientes', 'Você mente muito mal, dá para notar.'),
        x('El niño ____ sobre el examen.', 'mintió', 'O menino mentiu sobre a prova.', 'pp'),
      ],
    }),
    s('engañar', 'verb', {
      definition: 'hacer creer a alguien algo falso',
      definitionPt: 'fazer alguém acreditar em algo falso',
      translationPt: 'enganar', english: 'to deceive', topics: ['people', 'communication'],
      examples: [
        x('Un vendedor me ____ con el cambio.', 'engañó', 'Um vendedor me enganou no troco.', 'pp'),
        x('Las apariencias ____.', 'engañan', 'As aparências enganam.'),
        x('A mi abuela nadie la ____.', 'engaña', 'Ninguém engana a minha avó.'),
      ],
    }),
    s('pelear', 'verb', {
      definition: 'discutir con fuerza o darse golpes',
      definitionPt: 'discutir com força ou trocar socos',
      translationPt: 'brigar', english: 'to fight', topics: ['people'],
      synonyms: { luchar: 'lutar' },
      examples: [
        x('Mis hijos ____ por el asiento de delante.', 'pelean', 'Meus filhos brigam pelo banco da frente.'),
        x('Yo no ____ con nadie.', 'peleo', 'Eu não brigo com ninguém.'),
        x('Los hermanos ____ y no se hablan.', 'pelearon', 'Os irmãos brigaram e não se falam.', 'pp'),
      ],
    }),
    s('sonreír', 'verb', {
      definition: 'mostrar alegría con la boca, sin ruido',
      definitionPt: 'mostrar alegria com a boca, sem barulho',
      translationPt: 'sorrir', english: 'to smile', topics: ['feelings'],
      antonym: ['llorar', 'chorar'],
      examples: [
        x('La niña ____ a la cámara.', 'sonríe', 'A menina sorri para a câmera.'),
        x('Yo ____ cuando pienso en ti.', 'sonrío', 'Eu sorrio quando penso em você.'),
        x('La monja nos ____ desde el patio.', 'sonrió', 'A freira sorriu para nós do pátio.', 'pp'),
      ],
    }),
    s('abrazar', 'verb', {
      definition: 'rodear a alguien con los brazos',
      definitionPt: 'envolver alguém com os braços',
      translationPt: 'abraçar', english: 'to hug', topics: ['people', 'feelings'],
      examples: [
        x('Mi abuela me ____ muy fuerte.', 'abraza', 'Minha avó me abraça muito forte.'),
        x('Los amigos se ____ en la estación.', 'abrazaron', 'Os amigos se abraçaram na estação.', 'pp'),
        x('Quiero ____ a mi perro.', 'abrazar', 'Quero abraçar o meu cachorro.', 'inf'),
      ],
    }),
    s('arrepentirse', 'verb', {
      definition: 'sentir que no debimos hacer algo',
      definitionPt: 'sentir que não devíamos ter feito algo',
      translationPt: 'arrepender-se', english: 'to regret', topics: ['feelings'],
      examples: [
        x('Me ____ de mis palabras.', 'arrepiento', 'Eu me arrependo das minhas palavras.'),
        x('Vendió la casa y se ____.', 'arrepintió', 'Vendeu a casa e se arrependeu.', 'pp'),
        x('¿No te ____ de venir?', 'arrepientes', 'Você não se arrepende de vir?'),
      ],
    }),
    s('merecer', 'verb', {
      definition: 'tener derecho a algo por lo que hicimos',
      definitionPt: 'ter direito a algo pelo que fizemos',
      translationPt: 'merecer', english: 'to deserve', topics: ['feelings', 'work'],
      examples: [
        x('Hoy yo ____ un helado.', 'merezco', 'Hoje eu mereço um sorvete.'),
        x('Tu madre ____ unas vacaciones.', 'merece', 'Sua mãe merece umas férias.'),
        x('El equipo ____ ganar.', 'merecía', 'O time merecia ganhar.', 'im'),
      ],
    }),
    s('temblar', 'verb', {
      definition: 'moverse sin querer por frío, miedo o un terremoto',
      definitionPt: 'mexer-se sem querer por frio, medo ou um terremoto',
      translationPt: 'tremer', english: 'to shake, to tremble', topics: ['health', 'nature'],
      examples: [
        x('En Arequipa la tierra ____ a menudo.', 'tiembla', 'Em Arequipa a terra treme com frequência.'),
        x('Me ____ las manos antes del discurso.', 'temblaban', 'Minhas mãos tremiam antes do discurso.', 'im'),
        x('El perro ____ con los truenos.', 'tiembla', 'O cachorro treme com os trovões.'),
      ],
    }),
    s('enojarse', 'verb', {
      definition: 'sentir rabia contra alguien',
      definitionPt: 'sentir raiva de alguém',
      translationPt: 'ficar bravo', english: 'to get angry', topics: ['feelings'],
      synonyms: { enfadarse: 'ficar bravo' },
      examples: [
        x('Mi hermana se ____ conmigo por el retraso.', 'enojó', 'Minha irmã ficou brava comigo pelo atraso.', 'pp'),
        x('Yo me ____ cuando me mienten.', 'enojo', 'Eu fico bravo quando mentem para mim.'),
        x('¿Por qué te ____? Era una broma.', 'enojas', 'Por que você fica bravo? Era uma brincadeira.'),
      ],
      note: 'Enojarse é da América Latina; na Espanha, enfadarse. Falso amigo: enojo não é "nojo" (asco).',
    }),
    s('calmar', 'verb', {
      definition: 'hacer que alguien o algo esté más tranquilo',
      definitionPt: 'fazer alguém ou algo ficar mais tranquilo',
      translationPt: 'acalmar', english: 'to calm', topics: ['feelings', 'health'],
      examples: [
        x('La música ____ a los niños.', 'calma', 'A música acalma as crianças.'),
        x('Este té me ____ el dolor.', 'calmó', 'Este chá aliviou a minha dor.', 'pp'),
        x('Yo ____ a mi perro con un abrazo.', 'calmo', 'Eu acalmo o meu cachorro com um abraço.'),
      ],
    }),
    s('enamorarse', 'verb', {
      definition: 'empezar a sentir amor por alguien',
      definitionPt: 'começar a sentir amor por alguém',
      translationPt: 'apaixonar-se', english: 'to fall in love', topics: ['feelings', 'people'],
      examples: [
        x('Se ____ en un autobús.', 'enamoraron', 'Eles se apaixonaram em um ônibus.', 'pp'),
        x('Yo me ____ de cada ciudad.', 'enamoro', 'Eu me apaixono por cada cidade.'),
        x('Mi prima se ____ de un peruano.', 'enamoró', 'Minha prima se apaixonou por um peruano.', 'pp'),
      ],
      note: 'Pede de: se enamoró de ti (se apaixonou por você).',
    }),
    s('sinceramente', 'adverb', {
      definition: 'con la verdad, de corazón',
      definitionPt: 'com a verdade, de coração',
      translationPt: 'sinceramente', english: 'sincerely, honestly', topics: ['communication'],
      examples: [
        x('____, no me gusta tu novio.', 'Sinceramente', 'Sinceramente, não gosto do seu namorado.'),
        x('Le habló ____ de sus problemas.', 'sinceramente', 'Falou sinceramente dos seus problemas para ele.', 'pp'),
        x('Te lo agradezco ____.', 'sinceramente', 'Eu te agradeço sinceramente.'),
      ],
    }),
    s('obviamente', 'adverb', {
      definition: 'como todos pueden ver, claro',
      definitionPt: 'como todos podem ver, claro',
      translationPt: 'obviamente', english: 'obviously', topics: ['communication'],
      examples: [
        x('____ estás enamorada.', 'Obviamente', 'Obviamente você está apaixonada.'),
        x('La carta ____ no era para mí.', 'obviamente', 'A carta obviamente não era para mim.', 'im'),
        x('____, nadie dijo la verdad.', 'Obviamente', 'Obviamente, ninguém disse a verdade.', 'pp'),
      ],
    }),
    s('desgraciadamente', 'adverb', {
      definition: 'por mala suerte',
      definitionPt: 'por azar',
      translationPt: 'infelizmente', english: 'unfortunately', topics: ['communication', 'feelings'],
      synonyms: { lamentablemente: 'infelizmente' },
      examples: [
        x('____, ya no hay entradas.', 'Desgraciadamente', 'Infelizmente, já não tem ingressos.'),
        x('El abuelo murió, ____, en enero.', 'desgraciadamente', 'O avô morreu, infelizmente, em janeiro.', 'pp'),
        x('____ no puedo ir a tu fiesta.', 'Desgraciadamente', 'Infelizmente não posso ir à sua festa.'),
      ],
      note: 'Falso amigo: desgraciado é insulto; desgraciadamente é só "infelizmente".',
    }),
    s('ay', 'interjection', {
      definition: 'palabra que decimos cuando algo nos duele o nos asusta',
      definitionPt: 'palavra que dizemos quando algo dói ou nos assusta',
      translationPt: 'ai', english: 'ouch, oh', topics: ['feelings'],
      examples: [
        x('¡____, me quemé la mano!', 'Ay', 'Ai, queimei a mão!', 'pp', { wrong: ['Hola', 'Gracias', 'Ojalá'] }),
        x('¡____, qué pena me da ese perrito!', 'Ay', 'Ai, que pena eu tenho desse cachorrinho!', 'p', { wrong: ['Adiós', 'Perdón', 'Gracias'] }),
        x('¡____, Dios mío, otro terremoto!', 'Ay', 'Ai, meu Deus, outro terremoto!', 'p', { wrong: ['Hola', 'Ojalá', 'Adiós'] }),
      ],
      note: 'São três que soam parecido: ay (ai), hay (há, tem) e ahí (aí).',
    }),
    s('enojado', 'adjective', {
      definition: 'que siente rabia',
      definitionPt: 'que sente raiva',
      translationPt: 'bravo, zangado', english: 'angry', topics: ['feelings'],
      synonyms: { enfadado: 'bravo' }, antonym: ['contento', 'contente'],
      examples: [
        x('¿Estás ____ conmigo?', 'enojado', 'Você está bravo comigo?'),
        x('Mi jefa está muy ____ hoy.', 'enojada', 'Minha chefe está muito brava hoje.'),
        x('Los vecinos están ____ por el ruido.', 'enojados', 'Os vizinhos estão bravos por causa do barulho.'),
      ],
    }),
    s('celoso', 'adjective', {
      definition: 'que tiene miedo de perder el amor de alguien',
      definitionPt: 'que tem medo de perder o amor de alguém',
      translationPt: 'ciumento, com ciúme', english: 'jealous', topics: ['feelings'],
      examples: [
        x('Mi novio es muy ____.', 'celoso', 'Meu namorado é muito ciumento.'),
        x('El perro está ____ del bebé.', 'celoso', 'O cachorro está com ciúme do bebê.'),
        x('Las hermanas mayores a veces son ____.', 'celosas', 'As irmãs mais velhas às vezes são ciumentas.'),
      ],
    }),
    s('solitario', 'adjective', {
      definition: 'que vive o está sin nadie',
      definitionPt: 'que vive ou está sem ninguém',
      translationPt: 'solitário', english: 'lonely, solitary', topics: ['feelings'],
      examples: [
        x('Es un hombre ____, pero feliz.', 'solitario', 'É um homem solitário, mas feliz.'),
        x('Las calles están ____ de noche.', 'solitarias', 'As ruas ficam desertas à noite.'),
        x('Tuvo una vida ____.', 'solitaria', 'Teve uma vida solitária.', 'pp'),
      ],
    }),
    s('cariñoso', 'adjective', {
      definition: 'que da muchos besos y abrazos',
      definitionPt: 'que dá muitos beijos e abraços',
      translationPt: 'carinhoso', english: 'affectionate', topics: ['people', 'feelings'],
      antonym: ['frío', 'frio'],
      examples: [
        x('Mi hijo pequeño es muy ____.', 'cariñoso', 'Meu filho pequeno é muito carinhoso.'),
        x('Te mando un saludo ____.', 'cariñoso', 'Te mando uma saudação carinhosa.'),
        x('Mis tías son ____ y ruidosas.', 'cariñosas', 'Minhas tias são carinhosas e barulhentas.'),
      ],
    }),
    s('enamorado', 'adjective', {
      definition: 'que siente amor por alguien',
      definitionPt: 'que sente amor por alguém',
      translationPt: 'apaixonado', english: 'in love', topics: ['feelings'],
      examples: [
        x('Estoy ____ de tu hermana.', 'enamorado', 'Estou apaixonado pela sua irmã.'),
        x('Parecen dos chicos ____.', 'enamorados', 'Parecem dois garotos apaixonados.'),
        x('Clara está ____ y canta todo el día.', 'enamorada', 'A Clara está apaixonada e canta o dia todo.'),
      ],
    }),
    s('asustado', 'adjective', {
      definition: 'con miedo',
      definitionPt: 'com medo',
      translationPt: 'assustado', english: 'scared', topics: ['feelings'],
      examples: [
        x('El gato está ____ debajo de la cama.', 'asustado', 'O gato está assustado embaixo da cama.'),
        x('Los niños se despertaron ____.', 'asustados', 'As crianças acordaram assustadas.', 'pp'),
        x('Mi madre me llamó muy ____.', 'asustada', 'Minha mãe me ligou muito assustada.', 'pp'),
      ],
    }),
    s('preocupado', 'adjective', {
      definition: 'que piensa mucho en un problema',
      definitionPt: 'que pensa muito em um problema',
      translationPt: 'preocupado', english: 'worried', topics: ['feelings'],
      antonym: ['tranquilo', 'tranquilo'],
      examples: [
        x('Estoy ____ por mi hijo.', 'preocupada', 'Estou preocupada com o meu filho.'),
        x('¿Por qué tienes esa cara ____?', 'preocupada', 'Por que você está com essa cara preocupada?'),
        x('Los científicos están ____ por el volcán.', 'preocupados', 'Os cientistas estão preocupados com o vulcão.'),
      ],
    }),
    s('tímido', 'adjective', {
      definition: 'que tiene vergüenza de hablar con la gente',
      definitionPt: 'que tem vergonha de falar com as pessoas',
      translationPt: 'tímido', english: 'shy', topics: ['people'],
      examples: [
        x('De niña yo era muy ____.', 'tímida', 'Quando menina eu era muito tímida.', 'im'),
        x('Es un chico ____ pero divertido.', 'tímido', 'É um garoto tímido mas divertido.'),
        x('Los alumnos ____ no levantan la mano.', 'tímidos', 'Os alunos tímidos não levantam a mão.'),
      ],
    }),
    s('fiel', 'adjective', {
      definition: 'que nunca abandona ni engaña',
      definitionPt: 'que nunca abandona nem engana',
      translationPt: 'fiel', english: 'faithful, loyal', topics: ['people'],
      antonym: ['infiel', 'infiel'],
      examples: [
        x('El perro es un amigo ____.', 'fiel', 'O cachorro é um amigo fiel.'),
        x('Sus clientes son muy ____.', 'fieles', 'Os clientes dele são muito fiéis.'),
        x('Fue ____ a sus ideas hasta el final.', 'fiel', 'Foi fiel às suas ideias até o fim.', 'pp'),
      ],
    }),
    s('egoísta', 'adjective', {
      definition: 'que solo piensa en sí mismo',
      definitionPt: 'que só pensa em si mesmo',
      translationPt: 'egoísta', english: 'selfish', topics: ['people'],
      antonym: ['generoso', 'generoso'],
      examples: [
        x('No seas ____ y comparte.', 'egoísta', 'Não seja egoísta e divida.', 'i'),
        x('Mi compañero es un poco ____.', 'egoísta', 'Meu colega é um pouco egoísta.'),
        x('Los gatos parecen ____, pero no lo son.', 'egoístas', 'Os gatos parecem egoístas, mas não são.'),
      ],
    }),
    s('volcán', 'noun', {
      definition: 'montaña que a veces echa fuego',
      definitionPt: 'montanha que às vezes solta fogo',
      translationPt: 'vulcão', english: 'volcano', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ Misti cuida la ciudad.', 'volcán', 'O vulcão Misti cuida da cidade.'),
        x('Hay tres ____ cerca de Arequipa.', 'volcanes', 'Tem três vulcões perto de Arequipa.'),
        x('El ____ duerme desde hace siglos.', 'volcán', 'O vulcão dorme há séculos.'),
      ],
    }),
    s('terremoto', 'noun', {
      definition: 'movimiento fuerte de la tierra',
      definitionPt: 'movimento forte da terra',
      translationPt: 'terremoto', english: 'earthquake', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ duró un minuto.', 'terremoto', 'O terremoto durou um minuto.', 'pp'),
        x('En Perú hay muchos ____.', 'terremotos', 'No Peru há muitos terremotos.'),
        x('Después del ____ nadie quería entrar.', 'terremoto', 'Depois do terremoto ninguém queria entrar.', 'im'),
      ],
      note: 'Um tremor pequeno é temblor.',
    }),
    s('monja', 'noun', {
      definition: 'mujer que dedica su vida a Dios',
      definitionPt: 'mulher que dedica a vida a Deus',
      translationPt: 'freira', english: 'nun', gender: 'f', topics: ['people'],
      examples: [
        x('Las ____ vivían en silencio.', 'monjas', 'As freiras viviam em silêncio.', 'im'),
        x('Una ____ nos vendió galletas.', 'monja', 'Uma freira nos vendeu biscoitos.', 'pp'),
        x('La ____ cierra el portón a las seis.', 'monja', 'A freira fecha o portão às seis.'),
      ],
    }),
    s('silencio', 'noun', {
      definition: 'lo que hay cuando nadie habla ni hace ruido',
      definitionPt: 'o que existe quando ninguém fala nem faz barulho',
      translationPt: 'silêncio', english: 'silence', gender: 'm', topics: ['communication'],
      antonym: ['ruido', 'barulho'],
      examples: [
        x('____, por favor: empieza la misa.', 'Silencio', 'Silêncio, por favor: a missa vai começar.'),
        x('Me gusta el ____ de la mañana.', 'silencio', 'Gosto do silêncio da manhã.'),
        x('Sus ____ dicen mucho.', 'silencios', 'Os silêncios dele dizem muito.'),
      ],
    }),
    s('patio', 'noun', {
      definition: 'parte de la casa sin techo',
      definitionPt: 'parte da casa sem teto',
      translationPt: 'pátio, quintal', english: 'courtyard', gender: 'm', topics: ['home', 'places'],
      examples: [
        x('El ____ está lleno de flores rojas.', 'patio', 'O pátio está cheio de flores vermelhas.'),
        x('Los niños juegan en el ____.', 'patio', 'As crianças brincam no pátio.'),
        x('El monasterio tiene varios ____.', 'patios', 'O mosteiro tem vários pátios.'),
      ],
    }),
    s('campana', 'noun', {
      definition: 'objeto de metal de la iglesia que suena',
      definitionPt: 'objeto de metal da igreja que toca',
      translationPt: 'sino', english: 'bell', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ despierta a todo el barrio.', 'campana', 'O sino acorda o bairro todo.'),
        x('Las ____ suenan los domingos.', 'campanas', 'Os sinos tocam aos domingos.'),
        x('Una ____ se cayó durante el temblor.', 'campana', 'Um sino caiu durante o tremor.', 'pp'),
      ],
    }),
    s('humor', 'noun', {
      definition: 'capacidad de reír; también, manera de sentirse hoy',
      definitionPt: 'capacidade de rir; também, maneira de se sentir hoje',
      translationPt: 'humor', english: 'humor; mood', gender: 'm', topics: ['feelings'],
      examples: [
        x('Hoy estoy de mal ____.', 'humor', 'Hoje estou de mau humor.'),
        x('Tiene un gran sentido del ____.', 'humor', 'Tem um grande senso de humor.'),
        x('Mi jefe llegó de buen ____.', 'humor', 'Meu chefe chegou de bom humor.', 'pp'),
      ],
    }),
    s('vergüenza', 'noun', {
      definition: 'lo que sentimos cuando nos ponemos rojos',
      definitionPt: 'o que sentimos quando ficamos vermelhos',
      translationPt: 'vergonha', english: 'shame, embarrassment', gender: 'f', topics: ['feelings'],
      examples: [
        x('Me da ____ bailar.', 'vergüenza', 'Tenho vergonha de dançar.'),
        x('¡Qué ____, olvidé tu nombre!', 'vergüenza', 'Que vergonha, esqueci o seu nome!', 'pp'),
        x('Se puso rojo de ____.', 'vergüenza', 'Ficou vermelho de vergonha.', 'pp'),
      ],
      note: 'Falso amigo: embarazada não é "embaraçada", é "grávida".',
    }),
    s('odio', 'noun', {
      definition: 'lo contrario del amor',
      definitionPt: 'o contrário do amor',
      translationPt: 'ódio', english: 'hatred', gender: 'm', topics: ['feelings'],
      antonym: ['amor', 'amor'],
      examples: [
        x('El ____ no resuelve nada.', 'odio', 'O ódio não resolve nada.'),
        x('Había mucho ____ entre las dos familias.', 'odio', 'Havia muito ódio entre as duas famílias.', 'im'),
        x('Me miró con ____.', 'odio', 'Olhou para mim com ódio.', 'pp'),
      ],
    }),
    s('culpa', 'noun', {
      definition: 'responsabilidad por algo malo',
      definitionPt: 'responsabilidade por algo ruim',
      translationPt: 'culpa', english: 'fault, guilt', gender: 'f', topics: ['feelings'],
      examples: [
        x('Lo siento, fue mi ____.', 'culpa', 'Desculpe, foi culpa minha.', 'pp'),
        x('Llegamos tarde por ____ del tráfico.', 'culpa', 'Chegamos atrasados por culpa do trânsito.', 'pp'),
        x('No tienes la ____ de nada.', 'culpa', 'Você não tem culpa de nada.'),
      ],
    }),
    s('pena', 'noun', {
      definition: 'tristeza',
      definitionPt: 'tristeza',
      translationPt: 'pena, tristeza', english: 'sorrow; pity', gender: 'f', topics: ['feelings'],
      synonyms: { tristeza: 'tristeza' }, antonym: ['alegría', 'alegria'],
      examples: [
        x('Me da ____ ver la casa vacía.', 'pena', 'Fico triste de ver a casa vazia.'),
        x('¡Qué ____ que no puedas venir!', 'pena', 'Que pena que você não possa vir!'),
        x('Canta sus ____ con la guitarra.', 'penas', 'Canta as suas tristezas com o violão.'),
      ],
      note: 'Na Colômbia, na América Central e no México, pena também é "vergonha": me da pena. Valer la pena = valer a pena.',
    }),
    s('alegría', 'noun', {
      definition: 'lo que sentimos cuando estamos contentos',
      definitionPt: 'o que sentimos quando estamos contentes',
      translationPt: 'alegria', english: 'joy', gender: 'f', topics: ['feelings'],
      antonym: ['tristeza', 'tristeza'],
      examples: [
        x('¡Qué ____ volver a verte!', 'alegría', 'Que alegria ver você de novo!'),
        x('Lloramos de ____.', 'alegría', 'Choramos de alegria.'),
        x('Los nietos son la ____ de la casa.', 'alegría', 'Os netos são a alegria da casa.'),
      ],
    }),
    s('cariño', 'noun', {
      definition: 'amor tranquilo por la familia o los amigos',
      definitionPt: 'amor tranquilo pela família ou pelos amigos',
      translationPt: 'carinho', english: 'affection', gender: 'm', topics: ['feelings', 'people'],
      examples: [
        x('Le tengo mucho ____ a mi maestra.', 'cariño', 'Tenho muito carinho pela minha professora.'),
        x('Cocina con ____ para todos.', 'cariño', 'Cozinha com carinho para todos.'),
        x('Buenas noches, ____.', 'cariño', 'Boa noite, querida.'),
      ],
      note: 'Entre casais e com filhos, cariño é "amor, querido": ven, cariño.',
    }),
    s('amistad', 'noun', {
      definition: 'relación entre amigos',
      definitionPt: 'relação entre amigos',
      translationPt: 'amizade', english: 'friendship', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x('Nuestra ____ empezó en el colegio.', 'amistad', 'Nossa amizade começou no colégio.', 'pp'),
        x('Las buenas ____ duran toda la vida.', 'amistades', 'As boas amizades duram a vida toda.'),
        x('Brindo por la ____.', 'amistad', 'Brindo à amizade.'),
      ],
    }),
    s('esperanza', 'noun', {
      definition: 'sentimiento de que algo bueno va a pasar',
      definitionPt: 'sentimento de que algo bom vai acontecer',
      translationPt: 'esperança', english: 'hope', gender: 'f', topics: ['feelings'],
      examples: [
        x('Nunca pierdas la ____.', 'esperanza', 'Nunca perca a esperança.'),
        x('Tengo ____ en los jóvenes.', 'esperanza', 'Tenho esperança nos jovens.'),
        x('Sus palabras me dieron ____.', 'esperanzas', 'As palavras dele me deram esperanças.', 'pp'),
      ],
    }),
    s('lágrima', 'noun', {
      definition: 'gota que sale de los ojos al llorar',
      definitionPt: 'gota que sai dos olhos ao chorar',
      translationPt: 'lágrima', english: 'tear', gender: 'f', topics: ['feelings', 'health'],
      examples: [
        x('Se secó las ____ con la mano.', 'lágrimas', 'Enxugou as lágrimas com a mão.', 'pp'),
        x('Una ____ cayó sobre la carta.', 'lágrima', 'Uma lágrima caiu sobre a carta.', 'pp'),
        x('Me reí hasta las ____.', 'lágrimas', 'Ri até chorar.', 'pp'),
      ],
    }),
    s('broma', 'noun', {
      definition: 'algo que decimos o hacemos para reír',
      definitionPt: 'algo que dizemos ou fazemos para rir',
      translationPt: 'brincadeira', english: 'joke, prank', gender: 'f', topics: ['communication', 'feelings'],
      examples: [
        x('Era una ____, no te enojes.', 'broma', 'Era uma brincadeira, não fique bravo.', 'im'),
        x('Mi tío siempre hace ____.', 'bromas', 'Meu tio sempre faz brincadeiras.'),
        x('No entendí la ____.', 'broma', 'Não entendi a brincadeira.', 'pp'),
      ],
      note: 'Piada contada é chiste; brincadeira, pegadinha, é broma. Brincar com brinquedo é jugar.',
    }),
    s('risa', 'noun', {
      definition: 'sonido que hacemos cuando algo es divertido',
      definitionPt: 'som que fazemos quando algo é divertido',
      translationPt: 'riso, risada', english: 'laughter', gender: 'f', topics: ['feelings'],
      examples: [
        x('Tu ____ se oye desde la calle.', 'risa', 'Sua risada se ouve da rua.'),
        x('Me muero de ____ con ese actor.', 'risa', 'Morro de rir com esse ator.'),
        x('Se oían ____ en el patio.', 'risas', 'Ouviam-se risadas no pátio.', 'im'),
      ],
      note: 'Dar risa = dar vontade de rir: me da risa.',
    }),
    s('consejo', 'noun', {
      definition: 'lo que decimos a alguien para ayudarlo a decidir',
      definitionPt: 'o que dizemos a alguém para ajudá-lo a decidir',
      translationPt: 'conselho', english: 'advice', gender: 'm', topics: ['communication'],
      examples: [
        x('¿Me das un ____?', 'consejo', 'Você me dá um conselho?'),
        x('Los ____ de mi abuelo son cortos.', 'consejos', 'Os conselhos do meu avô são curtos.'),
        x('Seguí tu ____ y funcionó.', 'consejo', 'Segui o seu conselho e deu certo.', 'pp'),
      ],
    }),
    s('sentimiento', 'noun', {
      definition: 'el amor, el miedo o la alegría, por ejemplo',
      definitionPt: 'o amor, o medo ou a alegria, por exemplo',
      translationPt: 'sentimento', english: 'feeling', gender: 'm', topics: ['feelings'],
      examples: [
        x('No sabe esconder sus ____.', 'sentimientos', 'Não sabe esconder os sentimentos dele.'),
        x('Es un ____ difícil de explicar.', 'sentimiento', 'É um sentimento difícil de explicar.'),
        x('Canta con mucho ____.', 'sentimiento', 'Canta com muito sentimento.'),
      ],
    }),
    s('carácter', 'noun', {
      definition: 'manera de ser de una persona',
      definitionPt: 'jeito de ser de uma pessoa',
      translationPt: 'personalidade, gênio', english: 'character, personality', gender: 'm', topics: ['people'],
      examples: [
        x('Mi abuela tiene un ____ fuerte.', 'carácter', 'Minha avó tem um gênio forte.'),
        x('Somos hermanos, pero de ____ diferente.', 'carácter', 'Somos irmãos, mas de personalidade diferente.'),
        x('La novela tiene un personaje de mal ____.', 'carácter', 'O romance tem um personagem de mau gênio.'),
      ],
      note: 'Tener buen carácter = ter bom gênio. No plural o acento muda de lugar: caracteres.',
    }),
  ],
  ...arequipaTalk,
}
