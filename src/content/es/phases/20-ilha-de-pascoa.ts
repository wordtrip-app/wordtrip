import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 20: Ilha de Páscoa. The moai: mystery, beliefs, theories and saying how sure you are.

const s = spanishSense('A2')

export const phase20: Phase = {
  id: 'es:a2:08',
  number: 20,
  cefr: 'A2',
  city: 'Ilha de Páscoa',
  region: 'Chile',
  arrival: 'Cinco horas de voo sobre o Pacífico e, no meio do nada, centenas de gigantes de pedra olham para a ilha. Quem os levou até lá, e como? Hoje você supõe, duvida, investiga e tenta descobrir.',
  senses: [
    s('suponer', 'verb', {
      definition: 'pensar que algo es verdad sin estar seguro',
      definitionPt: 'pensar que algo é verdade sem ter certeza',
      translationPt: 'supor', english: 'to suppose', topics: ['communication'],
      examples: [
        x('Yo ____ que los movieron con cuerdas.', 'supongo', 'Eu suponho que os moveram com cordas.'),
        x('Todos ____ que la isla estaba vacía.', 'suponen', 'Todos supõem que a ilha estava vazia.'),
        x('Yo ____ que ya lo sabías.', 'supuse', 'Eu supus que você já sabia.', 'pp'),
      ],
      note: 'Por supuesto = é claro, com certeza!',
    }),
    s('dudar', 'verb', {
      definition: 'no estar seguro de algo',
      definitionPt: 'não ter certeza de algo',
      translationPt: 'duvidar; hesitar', english: 'to doubt, to hesitate', topics: ['feelings', 'communication'],
      examples: [
        x('Yo ____ de esa teoría.', 'dudo', 'Eu duvido dessa teoria.'),
        x('¿____ tú de mis palabras?', 'Dudas', 'Você duvida das minhas palavras?'),
        x('Juan ____ un segundo y saltó.', 'dudó', 'O Juan hesitou um segundo e pulou.', 'pp'),
      ],
    }),
    s('adivinar', 'verb', {
      definition: 'dar con la respuesta sin saberla antes',
      definitionPt: 'acertar a resposta sem saber antes',
      translationPt: 'adivinhar', english: 'to guess', topics: ['hobbies'],
      examples: [
        x('¡____ quién viene a cenar!', 'Adivina', 'Adivinhe quem vem jantar!', 'i'),
        x('Mi abuela siempre ____ lo que pienso.', 'adivina', 'Minha avó sempre adivinha o que eu penso.'),
        x('Los niños ____ el final del cuento.', 'adivinaron', 'As crianças adivinharam o final do conto.', 'pp'),
      ],
    }),
    s('averiguar', 'verb', {
      definition: 'buscar datos hasta saber algo',
      definitionPt: 'buscar dados até saber algo',
      translationPt: 'descobrir, apurar', english: 'to find out', topics: ['work', 'communication'],
      examples: [
        x('Ella ____ el origen de la piedra.', 'averiguó', 'Ela descobriu a origem da pedra.', 'pp'),
        x('Quiero ____ cómo llegaron aquí.', 'averiguar', 'Quero descobrir como chegaram aqui.', 'inf'),
        x('Los periodistas ____ la verdad.', 'averiguan', 'Os jornalistas apuram a verdade.'),
      ],
      note: 'Não é só "averiguar" formal: averigua a qué hora abre (descubra a que horas abre).',
    }),
    s('investigar', 'verb', {
      definition: 'estudiar algo a fondo para saber más',
      definitionPt: 'estudar algo a fundo para saber mais',
      translationPt: 'investigar, pesquisar', english: 'to investigate, to research', topics: ['work'],
      examples: [
        x('Una universidad ____ las estatuas.', 'investiga', 'Uma universidade pesquisa as estátuas.'),
        x('Los detectives ____ el robo.', 'investigaron', 'Os detetives investigaram o roubo.', 'pp'),
        x('Yo ____ la historia de mi familia.', 'investigo', 'Eu pesquiso a história da minha família.'),
      ],
    }),
    s('demostrar', 'verb', {
      definition: 'hacer ver que algo es verdad',
      definitionPt: 'fazer ver que algo é verdade',
      translationPt: 'demonstrar, provar', english: 'to prove', topics: ['communication', 'work'],
      synonyms: { probar: 'provar' },
      examples: [
        x('Los datos ____ que tenía razón.', 'demuestran', 'Os dados provam que ele tinha razão.'),
        x('Un grupo ____ que los moáis podían "caminar".', 'demostró', 'Um grupo demonstrou que os moais podiam "andar".', 'pp'),
        x('¿Puedes ____ eso?', 'demostrar', 'Você pode provar isso?', 'inf'),
      ],
    }),
    s('comprobar', 'verb', {
      definition: 'mirar si algo es verdad o funciona',
      definitionPt: 'olhar se algo é verdade ou funciona',
      translationPt: 'conferir, comprovar', english: 'to check, to verify', topics: ['work', 'actions'],
      synonyms: { revisar: 'conferir' },
      examples: [
        x('Yo ____ la hora antes de salir.', 'compruebo', 'Eu confiro a hora antes de sair.'),
        x('Los científicos ____ la edad del hueso.', 'comprobaron', 'Os cientistas comprovaram a idade do osso.', 'pp'),
        x('____ si la puerta está cerrada.', 'Comprueba', 'Confira se a porta está fechada.', 'i'),
      ],
    }),
    s('negar', 'verb', {
      definition: 'decir que algo no es verdad',
      definitionPt: 'dizer que algo não é verdade',
      translationPt: 'negar', english: 'to deny', topics: ['communication'],
      antonym: ['afirmar', 'afirmar'],
      examples: [
        x('El guardia ____ todo.', 'niega', 'O guarda nega tudo.'),
        x('Yo no ____ que tengo miedo.', 'niego', 'Eu não nego que tenho medo.'),
        x('Él ____ conocer la cueva.', 'negó', 'Ele negou conhecer a caverna.', 'pp'),
      ],
    }),
    s('ocultar', 'verb', {
      definition: 'poner algo donde nadie lo ve',
      definitionPt: 'pôr algo onde ninguém vê',
      translationPt: 'esconder, ocultar', english: 'to hide', topics: ['actions'],
      synonyms: { esconder: 'esconder' }, antonym: ['mostrar', 'mostrar'],
      examples: [
        x('La niebla ____ el volcán.', 'oculta', 'A neblina esconde o vulcão.'),
        x('¿Qué ____ en esa caja?', 'ocultas', 'O que você esconde nessa caixa?'),
        x('Los sacerdotes ____ las tablas.', 'ocultaban', 'Os sacerdotes escondiam as tábuas.', 'im'),
      ],
    }),
    s('considerar', 'verb', {
      definition: 'pensar algo con cuidado; también, tener una opinión',
      definitionPt: 'pensar algo com cuidado; também, ter uma opinião',
      translationPt: 'considerar', english: 'to consider', topics: ['communication'],
      examples: [
        x('La gente ____ sagrado este lugar.', 'considera', 'As pessoas consideram este lugar sagrado.'),
        x('Yo te ____ mi amigo.', 'considero', 'Eu te considero meu amigo.'),
        x('____ todas las posibilidades.', 'Consideramos', 'Consideramos todas as possibilidades.'),
      ],
    }),
    s('convertir', 'verb', {
      definition: 'hacer que una cosa sea otra',
      definitionPt: 'fazer uma coisa virar outra',
      translationPt: 'transformar, converter', english: 'to turn into', topics: ['actions'],
      synonyms: { transformar: 'transformar' },
      examples: [
        x('El mago ____ el papel en flores.', 'convirtió', 'O mágico transformou o papel em flores.', 'pp'),
        x('La lluvia ____ el camino en barro.', 'convierte', 'A chuva transforma o caminho em barro.'),
        x('Yo ____ mis dudas en preguntas.', 'convierto', 'Eu transformo as minhas dúvidas em perguntas.'),
      ],
      note: 'Virar é convertirse en: se convirtió en piedra (virou pedra).',
    }),
    s('jurar', 'verb', {
      definition: 'prometer algo con mucha seriedad',
      definitionPt: 'prometer algo com muita seriedade',
      translationPt: 'jurar', english: 'to swear', topics: ['communication'],
      synonyms: { prometer: 'prometer' },
      examples: [
        x('Te ____ que vi una luz en el cielo.', 'juro', 'Eu te juro que vi uma luz no céu.'),
        x('El testigo ____ decir la verdad.', 'juró', 'A testemunha jurou dizer a verdade.', 'pp'),
        x('Los novios ____ quererse siempre.', 'juran', 'Os noivos juram se amar sempre.'),
      ],
    }),
    s('rezar', 'verb', {
      definition: 'hablar con Dios',
      definitionPt: 'falar com Deus',
      translationPt: 'rezar, orar', english: 'to pray', topics: ['home', 'feelings'],
      synonyms: { orar: 'orar' },
      examples: [
        x('Mi abuela ____ todas las noches.', 'reza', 'Minha avó reza todas as noites.'),
        x('Los marineros ____ durante la tormenta.', 'rezaban', 'Os marinheiros rezavam durante a tempestade.', 'im'),
        x('Yo ____ mucho por ti.', 'recé', 'Eu rezei muito por você.', 'pp'),
      ],
    }),
    s('temer', 'verb', {
      definition: 'sentir miedo',
      definitionPt: 'sentir medo',
      translationPt: 'temer', english: 'to fear', topics: ['feelings'],
      examples: [
        x('Los pescadores ____ las olas gigantes.', 'temen', 'Os pescadores temem as ondas gigantes.'),
        x('Yo no ____ a los fantasmas.', 'temo', 'Eu não temo os fantasmas.'),
        x('El pueblo ____ a sus dioses.', 'temía', 'O povo temia os seus deuses.', 'im'),
      ],
    }),
    s('resolver', 'verb', {
      definition: 'encontrar la respuesta a un problema',
      definitionPt: 'encontrar a resposta de um problema',
      translationPt: 'resolver', english: 'to solve', topics: ['work'],
      synonyms: { solucionar: 'solucionar' },
      examples: [
        x('Nadie ha ____ este misterio.', 'resuelto', 'Ninguém resolveu este mistério.', 'pf'),
        x('Yo ____ los problemas uno por uno.', 'resuelvo', 'Eu resolvo os problemas um por um.'),
        x('Hablando se ____ muchas cosas.', 'resuelven', 'Conversando se resolvem muitas coisas.'),
      ],
    }),
    s('probablemente', 'adverb', {
      definition: 'con muchas posibilidades de ser verdad',
      definitionPt: 'com muitas possibilidades de ser verdade',
      translationPt: 'provavelmente', english: 'probably', topics: ['communication'],
      examples: [
        x('____ llegaron en canoas.', 'Probablemente', 'Provavelmente chegaram em canoas.', 'pp'),
        x('Mañana ____ lloverá.', 'probablemente', 'Amanhã provavelmente vai chover.', 'f'),
        x('Es ____ la isla más sola del mundo.', 'probablemente', 'É provavelmente a ilha mais isolada do mundo.'),
      ],
    }),
    s('seguramente', 'adverb', {
      definition: 'casi con certeza',
      definitionPt: 'quase com certeza',
      translationPt: 'com certeza, provavelmente', english: 'most likely, surely', topics: ['communication'],
      examples: [
        x('____ ya cerraron el museo.', 'Seguramente', 'Com certeza já fecharam o museu.', 'pp'),
        x('Tu maleta ____ está en otro avión.', 'seguramente', 'Sua mala com certeza está em outro avião.'),
        x('____ tienes hambre después del vuelo.', 'Seguramente', 'Com certeza você está com fome depois do voo.'),
      ],
      note: 'É "muito provável", não 100%. Certeza total é sin duda.',
    }),
    s('absolutamente', 'adverb', {
      definition: 'del todo, sin ninguna excepción',
      definitionPt: 'de todo, sem nenhuma exceção',
      translationPt: 'absolutamente', english: 'absolutely', topics: ['communication'],
      examples: [
        x('No sé ____ nada de eso.', 'absolutamente', 'Não sei absolutamente nada disso.'),
        x('Estoy ____ seguro.', 'absolutamente', 'Tenho certeza absoluta.'),
        x('Es ____ necesario llevar agua.', 'absolutamente', 'É absolutamente necessário levar água.'),
      ],
    }),
    s('tal', 'adjective', {
      definition: 'de esa clase, así',
      definitionPt: 'desse tipo, assim',
      translationPt: 'tal', english: 'such', topics: ['communication'],
      examples: [
        x('Nunca vi ____ cosa.', 'tal', 'Nunca vi tal coisa.', 'pp', { wrong: ['tanto', 'cuál', 'algún'] }),
        x('¿Qué ____ el viaje, amigos?', 'tal', 'Como foi a viagem, amigos?', 'p', { wrong: ['tan', 'cómo', 'cuál'] }),
        x('Hacía ____ frío que nadie salió.', 'tal', 'Fazia tanto frio que ninguém saiu.', 'pp', { wrong: ['tan', 'tanta', 'cual'] }),
      ],
      note: '¿Qué tal? = como vai, e aí? Tal vez = talvez.',
    }),
    s('misterioso', 'adjective', {
      definition: 'que nadie puede explicar',
      definitionPt: 'que ninguém consegue explicar',
      translationPt: 'misterioso', english: 'mysterious', topics: ['descriptions'],
      examples: [
        x('Las estatuas tienen una sonrisa ____.', 'misteriosa', 'As estátuas têm um sorriso misterioso.'),
        x('Un hombre ____ nos sigue.', 'misterioso', 'Um homem misterioso nos segue.'),
        x('Hay signos ____ en la madera.', 'misteriosos', 'Tem sinais misteriosos na madeira.'),
      ],
    }),
    s('sagrado', 'adjective', {
      definition: 'muy importante para una religión',
      definitionPt: 'muito importante para uma religião',
      translationPt: 'sagrado', english: 'sacred', topics: ['places'],
      examples: [
        x('Este lugar es ____ para los rapanuis.', 'sagrado', 'Este lugar é sagrado para os rapanuis.'),
        x('No toques las piedras ____.', 'sagradas', 'Não toque nas pedras sagradas.'),
        x('Mi siesta es ____.', 'sagrada', 'Minha sesta é sagrada.'),
      ],
    }),
    s('humano', 'adjective', {
      definition: 'que es de las personas',
      definitionPt: 'que é das pessoas',
      translationPt: 'humano', english: 'human', topics: ['people'],
      examples: [
        x('Encontraron huesos ____ en la cueva.', 'humanos', 'Encontraram ossos humanos na caverna.', 'pp'),
        x('Equivocarse es ____.', 'humano', 'Errar é humano.'),
        x('La historia ____ está llena de viajes.', 'humana', 'A história humana está cheia de viagens.'),
      ],
    }),
    s('desconocido', 'adjective', {
      definition: 'que nadie sabe quién o qué es',
      definitionPt: 'que ninguém sabe quem ou o que é',
      translationPt: 'desconhecido', english: 'unknown', topics: ['descriptions'],
      antonym: ['conocido', 'conhecido'],
      examples: [
        x('Su origen es ____.', 'desconocido', 'Sua origem é desconhecida.'),
        x('Me llamó un número ____.', 'desconocido', 'Um número desconhecido me ligou.', 'pp'),
        x('Viajaron a tierras ____.', 'desconocidas', 'Viajaram para terras desconhecidas.', 'pp'),
      ],
    }),
    s('evidente', 'adjective', {
      definition: 'tan claro que no necesita explicación',
      definitionPt: 'tão claro que não precisa de explicação',
      translationPt: 'evidente', english: 'obvious', topics: ['communication'],
      synonyms: { claro: 'claro' },
      examples: [
        x('Es ____ que estás cansada.', 'evidente', 'É evidente que você está cansada.'),
        x('La respuesta parece ____.', 'evidente', 'A resposta parece evidente.'),
        x('Hay señales ____ de fuego.', 'evidentes', 'Há sinais evidentes de fogo.'),
      ],
    }),
    s('religioso', 'adjective', {
      definition: 'que tiene que ver con Dios y la fe',
      definitionPt: 'que tem a ver com Deus e a fé',
      translationPt: 'religioso', english: 'religious', topics: ['people'],
      examples: [
        x('Mi familia es muy ____.', 'religiosa', 'Minha família é muito religiosa.'),
        x('El pueblo celebra una fiesta ____.', 'religiosa', 'A cidade comemora uma festa religiosa.'),
        x('Cantan himnos ____ en su lengua.', 'religiosos', 'Cantam hinos religiosos na língua deles.'),
      ],
    }),
    s('probable', 'adjective', {
      definition: 'que puede pasar con facilidad',
      definitionPt: 'que pode acontecer com facilidade',
      translationPt: 'provável', english: 'likely', topics: ['communication'],
      antonym: ['improbable', 'improvável'],
      examples: [
        x('Es ____ que llueva hoy.', 'probable', 'É provável que chova hoje.'),
        x('¿Cuál es la causa más ____?', 'probable', 'Qual é a causa mais provável?'),
        x('Hay dos finales ____.', 'probables', 'Há dois finais prováveis.'),
      ],
    }),
    s('simple', 'adjective', {
      definition: 'fácil, con pocas partes',
      definitionPt: 'fácil, com poucas partes',
      translationPt: 'simples', english: 'simple', topics: ['descriptions'],
      synonyms: { sencillo: 'simples' }, antonym: ['complicado', 'complicado'],
      examples: [
        x('La explicación es muy ____.', 'simple', 'A explicação é muito simples.'),
        x('Hago preguntas ____ y directas.', 'simples', 'Faço perguntas simples e diretas.'),
        x('Es una herramienta ____ de piedra.', 'simple', 'É uma ferramenta simples de pedra.'),
      ],
    }),
    s('exacto', 'adjective', {
      definition: 'sin ningún error, ni más ni menos',
      definitionPt: 'sem nenhum erro, nem mais nem menos',
      translationPt: 'exato', english: 'exact', topics: ['descriptions'],
      examples: [
        x('Nadie sabe la fecha ____.', 'exacta', 'Ninguém sabe a data exata.'),
        x('Dame el número ____, por favor.', 'exacto', 'Me dê o número exato, por favor.', 'i'),
        x('Son copias ____ de las originales.', 'exactas', 'São cópias exatas das originais.'),
      ],
      note: '¡Exacto!, sozinho, é o nosso "exatamente, isso mesmo!".',
    }),
    s('correcto', 'adjective', {
      definition: 'que no tiene errores',
      definitionPt: 'que não tem erros',
      translationPt: 'correto, certo', english: 'correct', topics: ['descriptions'],
      antonym: ['incorrecto', 'incorreto'],
      examples: [
        x('La respuesta ____ es la tercera.', 'correcta', 'A resposta certa é a terceira.'),
        x('Vamos por el camino ____.', 'correcto', 'Vamos pelo caminho certo.'),
        x('Tus cálculos son ____.', 'correctos', 'Seus cálculos estão corretos.'),
      ],
    }),
    s('misterio', 'noun', {
      definition: 'algo que nadie puede explicar',
      definitionPt: 'algo que ninguém consegue explicar',
      translationPt: 'mistério', english: 'mystery', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Los moáis son un ____.', 'misterio', 'Os moais são um mistério.'),
        x('Me encantan las historias de ____.', 'misterio', 'Adoro histórias de mistério.'),
        x('La isla guarda muchos ____.', 'misterios', 'A ilha guarda muitos mistérios.'),
      ],
    }),
    s('estatua', 'noun', {
      definition: 'figura de piedra o metal de una persona',
      definitionPt: 'figura de pedra ou metal de uma pessoa',
      translationPt: 'estátua', english: 'statue', gender: 'f', topics: ['places'],
      examples: [
        x('Cada ____ pesa toneladas.', 'estatua', 'Cada estátua pesa toneladas.'),
        x('Las ____ miran hacia la isla, no hacia el mar.', 'estatuas', 'As estátuas olham para a ilha, não para o mar.'),
        x('Se quedó quieto como una ____.', 'estatua', 'Ficou parado como uma estátua.', 'pp'),
      ],
    }),
    s('dios', 'noun', {
      definition: 'ser superior en el que cree una religión',
      definitionPt: 'ser superior em que uma religião crê',
      translationPt: 'deus', english: 'god', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ del mar se llamaba Tangaroa.', 'dios', 'O deus do mar se chamava Tangaroa.', 'im'),
        x('Los griegos tenían muchos ____.', 'dioses', 'Os gregos tinham muitos deuses.', 'im'),
        x('Gracias a ____, estamos bien.', 'Dios', 'Graças a Deus, estamos bem.'),
      ],
    }),
    s('alma', 'noun', {
      definition: 'parte de nosotros que no es el cuerpo',
      definitionPt: 'parte de nós que não é o corpo',
      translationPt: 'alma', english: 'soul', gender: 'f', topics: ['feelings'],
      examples: [
        x('El ____ de la isla está en su gente.', 'alma', 'A alma da ilha está no seu povo.'),
        x('Te lo agradezco con toda el ____.', 'alma', 'Eu te agradeço de toda a alma.'),
        x('Dicen que las ____ viven en las estatuas.', 'almas', 'Dizem que as almas vivem nas estátuas.'),
      ],
      note: 'É feminina, mas no singular leva el: el alma, las almas.',
    }),
    s('espíritu', 'noun', {
      definition: 'ser sin cuerpo',
      definitionPt: 'ser sem corpo',
      translationPt: 'espírito', english: 'spirit', gender: 'm', topics: ['feelings'],
      examples: [
        x('El ____ del abuelo protege la casa.', 'espíritu', 'O espírito do avô protege a casa.'),
        x('Creen en los ____ del bosque.', 'espíritus', 'Acreditam nos espíritos da floresta.'),
        x('Tiene un ____ libre.', 'espíritu', 'Tem um espírito livre.'),
      ],
    }),
    s('fe', 'noun', {
      definition: 'lo que siente quien cree en algo sin verlo',
      definitionPt: 'o que sente quem acredita em algo sem ver',
      translationPt: 'fé', english: 'faith', gender: 'f', topics: ['feelings'],
      examples: [
        x('Su ____ es muy fuerte.', 'fe', 'A fé dela é muito forte.'),
        x('Tengo ____ en este equipo.', 'fe', 'Tenho fé neste time.'),
        x('Perdió la ____ durante la guerra.', 'fe', 'Perdeu a fé durante a guerra.', 'pp'),
      ],
    }),
    s('religión', 'noun', {
      definition: 'el cristianismo o el islam, por ejemplo',
      definitionPt: 'o cristianismo ou o islamismo, por exemplo',
      translationPt: 'religião', english: 'religion', gender: 'f', topics: ['people'],
      examples: [
        x('¿De qué ____ eres?', 'religión', 'De que religião você é?'),
        x('Las ____ cambiaron con los siglos.', 'religiones', 'As religiões mudaram com os séculos.', 'pp'),
        x('Aquí hablar de ____ es normal.', 'religión', 'Aqui falar de religião é normal.'),
      ],
    }),
    s('templo', 'noun', {
      definition: 'edificio para rezar',
      definitionPt: 'edifício para rezar',
      translationPt: 'templo', english: 'temple', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ mira hacia el sol.', 'templo', 'O templo fica voltado para o sol.'),
        x('Los ____ eran de piedra negra.', 'templos', 'Os templos eram de pedra preta.', 'im'),
        x('Entramos en el ____ sin zapatos.', 'templo', 'Entramos no templo sem sapatos.'),
      ],
    }),
    s('leyenda', 'noun', {
      definition: 'historia muy antigua, mitad verdad y mitad fantasía',
      definitionPt: 'história muito antiga, metade verdade e metade fantasia',
      translationPt: 'lenda', english: 'legend', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ habla de un rey navegante.', 'leyenda', 'A lenda fala de um rei navegador.'),
        x('Cada piedra tiene su ____.', 'leyenda', 'Cada pedra tem a sua lenda.'),
        x('Mi tía sabe ____ de toda América.', 'leyendas', 'Minha tia sabe lendas da América toda.'),
      ],
    }),
    s('origen', 'noun', {
      definition: 'lugar o momento donde algo empieza',
      definitionPt: 'lugar ou momento onde algo começa',
      translationPt: 'origem', english: 'origin', gender: 'm', topics: ['time', 'places'],
      examples: [
        x('Nadie conoce el ____ del nombre.', 'origen', 'Ninguém conhece a origem do nome.'),
        x('Mi familia es de ____ italiano.', 'origen', 'Minha família é de origem italiana.'),
        x('Hablamos de los ____ del pueblo.', 'orígenes', 'Falamos das origens do povo.'),
      ],
      note: 'Em espanhol é masculino: el origen.',
    }),
    s('señal', 'noun', {
      definition: 'marca o gesto que nos dice algo',
      definitionPt: 'marca ou gesto que nos diz algo',
      translationPt: 'sinal', english: 'sign, signal', gender: 'f', topics: ['communication'],
      examples: [
        x('Aquí no hay ____ de teléfono.', 'señal', 'Aqui não tem sinal de telefone.'),
        x('Espera mi ____ para empezar.', 'señal', 'Espere o meu sinal para começar.', 'i'),
        x('Las ____ del camino están borradas.', 'señales', 'As placas do caminho estão apagadas.'),
      ],
      note: 'Em espanhol é feminina: la señal. O sinal de trânsito (luzes) é semáforo.',
    }),
    s('prueba', 'noun', {
      definition: 'lo que muestra que algo es verdad; también, examen',
      definitionPt: 'o que mostra que algo é verdade; também, exame',
      translationPt: 'prova', english: 'proof; test', gender: 'f', topics: ['work'],
      examples: [
        x('No tenemos ____ contra él.', 'pruebas', 'Não temos provas contra ele.'),
        x('Mañana tengo una ____ de historia.', 'prueba', 'Amanhã tenho uma prova de história.'),
        x('Esta foto es la ____.', 'prueba', 'Esta foto é a prova.'),
      ],
    }),
    s('solución', 'noun', {
      definition: 'respuesta a un problema',
      definitionPt: 'resposta a um problema',
      translationPt: 'solução', english: 'solution', gender: 'f', topics: ['work'],
      examples: [
        x('Hay una ____ muy fácil.', 'solución', 'Tem uma solução muito fácil.'),
        x('Buscamos ____, no culpables.', 'soluciones', 'Procuramos soluções, não culpados.'),
        x('La ____ estaba delante de nosotros.', 'solución', 'A solução estava na nossa frente.', 'im'),
      ],
    }),
    s('duda', 'noun', {
      definition: 'lo que tenemos cuando no estamos seguros',
      definitionPt: 'o que temos quando não temos certeza',
      translationPt: 'dúvida', english: 'doubt', gender: 'f', topics: ['communication'],
      examples: [
        x('¿Alguna ____?', 'duda', 'Alguma dúvida?'),
        x('Tengo ____ sobre esa historia.', 'dudas', 'Tenho dúvidas sobre essa história.'),
        x('Sin ____, es la mejor playa.', 'duda', 'Sem dúvida, é a melhor praia.'),
      ],
    }),
    s('teoría', 'noun', {
      definition: 'idea que intenta explicar algo',
      definitionPt: 'ideia que tenta explicar algo',
      translationPt: 'teoria', english: 'theory', gender: 'f', topics: ['work'],
      examples: [
        x('Su ____ tiene un problema.', 'teoría', 'A teoria dele tem um problema.'),
        x('Hay muchas ____ sobre los moáis.', 'teorías', 'Há muitas teorias sobre os moais.'),
        x('En ____ es fácil; en la práctica, no.', 'teoría', 'Na teoria é fácil; na prática, não.'),
      ],
    }),
    s('detalle', 'noun', {
      definition: 'parte pequeña de algo; también, gesto bonito con alguien',
      definitionPt: 'parte pequena de algo; também, gesto bonito com alguém',
      translationPt: 'detalhe; gentileza', english: 'detail; nice gesture', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Cuéntame todos los ____.', 'detalles', 'Me conte todos os detalhes.', 'i'),
        x('Hay un ____ raro en la foto.', 'detalle', 'Tem um detalhe estranho na foto.'),
        x('¡Flores para mí! Qué ____.', 'detalle', 'Flores para mim! Que gentileza.'),
      ],
    }),
    s('tumba', 'noun', {
      definition: 'lugar donde está el cuerpo de un muerto',
      definitionPt: 'lugar onde está o corpo de um morto',
      translationPt: 'túmulo', english: 'tomb, grave', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ del rey está vacía.', 'tumba', 'O túmulo do rei está vazio.'),
        x('Encontraron tres ____ bajo la plataforma.', 'tumbas', 'Encontraram três túmulos sob a plataforma.', 'pp'),
        x('Llevan flores a la ____ de su madre.', 'tumba', 'Levam flores ao túmulo da mãe.'),
      ],
    }),
    s('realidad', 'noun', {
      definition: 'lo que existe de verdad, no en la imaginación',
      definitionPt: 'o que existe de verdade, não na imaginação',
      translationPt: 'realidade', english: 'reality', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ es más rara que la ficción.', 'realidad', 'A realidade é mais estranha que a ficção.'),
        x('En ____, no me gusta volar.', 'realidad', 'Na realidade, não gosto de voar.'),
        x('Son dos ____ muy distintas.', 'realidades', 'São duas realidades muito diferentes.'),
      ],
    }),
    s('muerte', 'noun', {
      definition: 'final de la vida',
      definitionPt: 'final da vida',
      translationPt: 'morte', english: 'death', gender: 'f', topics: ['health'],
      antonym: ['vida', 'vida'],
      examples: [
        x('No le teme a la ____.', 'muerte', 'Não teme a morte.'),
        x('La ____ del rey cambió la isla.', 'muerte', 'A morte do rei mudou a ilha.', 'pp'),
        x('Hubo muchas ____ en la guerra.', 'muertes', 'Houve muitas mortes na guerra.', 'pp'),
      ],
    }),
    s('destino', 'noun', {
      definition: 'lugar adonde vamos; también, lo que nos espera en la vida',
      definitionPt: 'lugar aonde vamos; também, o que nos espera na vida',
      translationPt: 'destino', english: 'destination; fate', gender: 'm', topics: ['transport', 'time'],
      examples: [
        x('Nuestro ____ final es Toledo.', 'destino', 'Nosso destino final é Toledo.'),
        x('Es uno de los ____ más lejanos.', 'destinos', 'É um dos destinos mais distantes.'),
        x('El ____ nos unió en esta isla.', 'destino', 'O destino nos uniu nesta ilha.', 'pp'),
      ],
    }),
    s('tesoro', 'noun', {
      definition: 'oro y joyas que alguien escondió',
      definitionPt: 'ouro e joias que alguém escondeu',
      translationPt: 'tesouro', english: 'treasure', gender: 'm', topics: ['money'],
      examples: [
        x('Los piratas buscaban el ____.', 'tesoro', 'Os piratas procuravam o tesouro.', 'im'),
        x('Los museos guardan ____ de la isla.', 'tesoros', 'Os museus guardam tesouros da ilha.'),
        x('Mi hija es mi ____.', 'tesoro', 'Minha filha é o meu tesouro.'),
      ],
    }),
  ],
}
