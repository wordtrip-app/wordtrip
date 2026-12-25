import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { cadizTalk } from '../phrases/b2-cadiz.ts'

// City 53: Cádiz. The carnival of jokes: humour, irony and wit.

const s = spanishSense('B2')

export const phase53: Phase = {
  id: 'es:b2:03',
  number: 53,
  cefr: 'B2',
  city: 'Cádiz',
  region: 'Espanha',
  arrival: 'Uma cidade cercada de mar por quase todos os lados e que ri de tudo, até de si mesma. No Carnaval, grupos fantasiados cantam piadas sobre os políticos. Aqui, quem não entende a ironia paga o café.',
  senses: [
    s('burla', 'noun', {
      definition: 'broma para reírse de alguien',
      definitionPt: 'brincadeira para rir de alguém',
      translationPt: 'zombaria, deboche', english: 'mockery', gender: 'f', topics: ['communication'],
      synonyms: { broma: 'brincadeira' },
      examples: [
        x('Esa canción es una ____ al alcalde.', 'burla', 'Essa canção é uma zombaria com o prefeito.'),
        x('Aguantó las ____ con paciencia.', 'burlas', 'Aguentou as zombarias com paciência.', 'pp'),
        x('Lo dijo en tono de ____.', 'burla', 'Disse em tom de deboche.', 'pp'),
      ],
    }),
    s('ironía', 'noun', {
      definition: 'decir lo contrario de lo que piensas, para hacer reír',
      definitionPt: 'dizer o contrário do que você pensa, para fazer rir',
      translationPt: 'ironia', english: 'irony', gender: 'f', topics: ['communication'],
      examples: [
        x('¿No notas la ____?', 'ironía', 'Você não percebe a ironia?'),
        x('Hablaba con ____ de su jefe.', 'ironía', 'Falava com ironia do seu chefe.', 'im'),
        x('Qué ____: el bombero quemó la cena.', 'ironía', 'Que ironia: o bombeiro queimou o jantar.', 'pp'),
      ],
    }),
    s('carcajada', 'noun', {
      definition: 'risa muy fuerte',
      definitionPt: 'risada muito forte',
      translationPt: 'gargalhada', english: 'loud laugh', gender: 'f', topics: ['feelings'],
      synonyms: { risa: 'risada' },
      examples: [
        x('Soltó una ____ en plena misa.', 'carcajada', 'Soltou uma gargalhada em plena missa.', 'pp'),
        x('Se oían ____ desde la calle.', 'carcajadas', 'Ouviam-se gargalhadas da rua.', 'im'),
        x('Su ____ contagia a todos.', 'carcajada', 'A gargalhada dela contagia todo mundo.'),
      ],
    }),
    s('ingenio', 'noun', {
      definition: 'capacidad de inventar o de responder rápido y con gracia',
      definitionPt: 'capacidade de inventar ou de responder rápido e com graça',
      translationPt: 'engenhosidade, sagacidade', english: 'wit, ingenuity', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Ganó el concurso con puro ____.', 'ingenio', 'Ganhou o concurso com pura sagacidade.', 'pp'),
        x('El ____ vale más que el dinero.', 'ingenio', 'A engenhosidade vale mais que o dinheiro.'),
        x('Admiro el ____ de estas letras.', 'ingenio', 'Admiro a sagacidade destas letras.'),
      ],
    }),
    s('gracia', 'noun', {
      definition: 'lo que hace reír; también, belleza al moverse',
      definitionPt: 'o que faz rir; também, beleza ao se mover',
      translationPt: 'graça', english: 'funniness, grace', gender: 'f', topics: ['feelings', 'descriptions'],
      examples: [
        x('Ese chiste no tiene ____.', 'gracia', 'Essa piada não tem graça.'),
        x('Baila con mucha ____.', 'gracia', 'Dança com muita graça.'),
        x('Me hace ____ tu sombrero.', 'gracia', 'Acho graça do seu chapéu.'),
      ],
    }),
    s('apodo', 'noun', {
      definition: 'nombre que te ponen los amigos en lugar del tuyo',
      definitionPt: 'nome que os amigos te dão no lugar do seu',
      translationPt: 'apelido', english: 'nickname', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ es Gamba.', 'apodo', 'O meu apelido é Camarão.'),
        x('En este barrio todos tienen ____.', 'apodo', 'Neste bairro todos têm apelido.'),
        x('Le pusieron un ____ horrible.', 'apodo', 'Deram a ele um apelido horrível.', 'pp'),
      ],
      note: 'Falso amigo: apellido é o sobrenome; o apelido é apodo.',
    }),
    s('malentendido', 'noun', {
      definition: 'situación en que alguien comprende mal algo',
      definitionPt: 'situação em que alguém compreende mal algo',
      translationPt: 'mal-entendido', english: 'misunderstanding', gender: 'm', topics: ['communication'],
      examples: [
        x('Todo fue un ____.', 'malentendido', 'Foi tudo um mal-entendido.', 'pp'),
        x('Aclaramos el ____ con un café.', 'malentendido', 'Esclarecemos o mal-entendido com um café.', 'pp'),
        x('Los ____ entre culturas son normales.', 'malentendidos', 'Os mal-entendidos entre culturas são normais.'),
      ],
    }),
    s('insulto', 'noun', {
      definition: 'palabra fea contra alguien',
      definitionPt: 'palavra feia contra alguém',
      translationPt: 'insulto', english: 'insult', gender: 'm', topics: ['communication'],
      examples: [
        x('Eso no es un ____, es una broma.', 'insulto', 'Isso não é um insulto, é uma brincadeira.'),
        x('Se gritaron ____ en el tráfico.', 'insultos', 'Gritaram insultos no trânsito.', 'pp'),
        x('Aquí ese ____ se usa con cariño.', 'insulto', 'Aqui esse insulto se usa com carinho.'),
      ],
    }),
    s('murmullo', 'noun', {
      definition: 'ruido suave de voces o de agua',
      definitionPt: 'ruído suave de vozes ou de água',
      translationPt: 'murmúrio', english: 'murmur', gender: 'm', topics: ['communication'],
      examples: [
        x('Un ____ recorrió la plaza.', 'murmullo', 'Um murmúrio percorreu a praça.', 'pp'),
        x('Me duermo con el ____ del mar.', 'murmullo', 'Durmo com o murmúrio do mar.'),
        x('De los ____ pasaron a los gritos.', 'murmullos', 'Dos murmúrios passaram aos gritos.', 'pp'),
      ],
    }),
    s('truco', 'noun', {
      definition: 'manera secreta o hábil de hacer algo',
      definitionPt: 'maneira secreta ou hábil de fazer algo',
      translationPt: 'truque', english: 'trick', gender: 'm', topics: ['actions'],
      examples: [
        x('El mago repitió el ____.', 'truco', 'O mágico repetiu o truque.', 'pp'),
        x('¿Cuál es el ____ para no llorar con la cebolla?', 'truco', 'Qual é o truque para não chorar com a cebola?'),
        x('Conozco todos tus ____.', 'trucos', 'Conheço todos os seus truques.'),
      ],
    }),
    s('micrófono', 'noun', {
      definition: 'aparato para que la voz suene más fuerte',
      definitionPt: 'aparelho para a voz soar mais alta',
      translationPt: 'microfone', english: 'microphone', gender: 'm', topics: ['music'],
      examples: [
        x('El ____ no funciona.', 'micrófono', 'O microfone não funciona.'),
        x('Habla cerca del ____.', 'micrófono', 'Fale perto do microfone.', 'i'),
        x('Pusieron dos ____ en el escenario.', 'micrófonos', 'Colocaram dois microfones no palco.', 'pp'),
      ],
    }),
    s('circo', 'noun', {
      definition: 'espectáculo con payasos y acróbatas bajo una carpa',
      definitionPt: 'espetáculo com palhaços e acrobatas sob uma lona',
      translationPt: 'circo', english: 'circus', gender: 'm', topics: ['hobbies'],
      examples: [
        x('El ____ llega el viernes.', 'circo', 'O circo chega na sexta.'),
        x('Mi abuelo trabajó en un ____.', 'circo', 'Meu avô trabalhou num circo.', 'pp'),
        x('Ya no hay leones en los ____.', 'circos', 'Já não há leões nos circos.'),
      ],
    }),
    s('reputación', 'noun', {
      definition: 'lo que la gente piensa de alguien',
      definitionPt: 'o que as pessoas pensam de alguém',
      translationPt: 'reputação', english: 'reputation', gender: 'f', topics: ['people'],
      synonyms: { fama: 'fama' },
      examples: [
        x('Tiene ____ de bromista.', 'reputación', 'Tem reputação de brincalhão.'),
        x('Un rumor dañó su ____.', 'reputación', 'Um boato prejudicou a reputação dele.', 'pp'),
        x('Hay bares con mala ____.', 'reputación', 'Há bares com má reputação.'),
      ],
    }),
    s('tontería', 'noun', {
      definition: 'cosa sin importancia o sin sentido',
      definitionPt: 'coisa sem importância ou sem sentido',
      translationPt: 'bobagem', english: 'nonsense, silly thing', gender: 'f', topics: ['communication'],
      examples: [
        x('¡No digas ____!', 'tonterías', 'Não diga bobagens!', 's'),
        x('Se enfadaron por una ____.', 'tontería', 'Brigaram por uma bobagem.', 'pp'),
        x('Compré una ____ para mi sobrino.', 'tontería', 'Comprei uma bobagenzinha para o meu sobrinho.', 'pp'),
      ],
    }),
    s('lío', 'noun', {
      definition: 'situación confusa o problemática',
      definitionPt: 'situação confusa ou problemática',
      translationPt: 'confusão, rolo', english: 'mess, trouble', gender: 'm', topics: ['descriptions'],
      examples: [
        x('¡Qué ____ de calles!', 'lío', 'Que confusão de ruas!'),
        x('No te metas en ____.', 'líos', 'Não se meta em confusão.', 's'),
        x('Se armó un ____ en la cola.', 'lío', 'Armou-se uma confusão na fila.', 'pp'),
      ],
    }),
    s('disimular', 'verb', {
      definition: 'esconder lo que sientes o haces',
      definitionPt: 'esconder o que você sente ou faz',
      translationPt: 'disfarçar', english: 'to hide, to pretend', topics: ['actions'],
      examples: [
        x('____, que nos está mirando.', 'Disimula', 'Disfarce, que ele está nos olhando.', 'i'),
        x('No pudo ____ la risa.', 'disimular', 'Não conseguiu disfarçar o riso.', 'inf'),
        x('____ su enfado con chistes.', 'Disimulaba', 'Disfarçava a sua raiva com piadas.', 'im'),
      ],
    }),
    s('insinuar', 'verb', {
      definition: 'decir algo sin decirlo claramente',
      definitionPt: 'dizer algo sem dizer claramente',
      translationPt: 'insinuar', english: 'to insinuate', topics: ['communication'],
      examples: [
        x('¿Qué estás ____?', 'insinuando', 'O que você está insinuando?'),
        x('____ que yo no pagaba nunca.', 'Insinuó', 'Insinuou que eu nunca pagava.', 'pp'),
        x('La letra ____ más de lo que dice.', 'insinúa', 'A letra insinua mais do que diz.'),
      ],
    }),
    s('fingir', 'verb', {
      definition: 'mostrar algo que no es verdad',
      definitionPt: 'mostrar algo que não é verdade',
      translationPt: 'fingir', english: 'to pretend', topics: ['actions'],
      examples: [
        x('____ que no me conoces.', 'Finge', 'Finja que não me conhece.', 'i'),
        x('____ dormir para no fregar.', 'Fingió', 'Fingiu dormir para não lavar a louça.', 'pp'),
        x('No sé ____ alegría.', 'fingir', 'Não sei fingir alegria.', 'inf'),
      ],
    }),
    s('improvisar', 'verb', {
      definition: 'hacer algo sin prepararlo antes',
      definitionPt: 'fazer algo sem preparar antes',
      translationPt: 'improvisar', english: 'to improvise', topics: ['actions', 'hobbies'],
      examples: [
        x('Aquí todos ____ versos.', 'improvisan', 'Aqui todos improvisam versos.'),
        x('Perdí el papel y tuve que ____.', 'improvisar', 'Perdi o papel e tive que improvisar.', 'inf'),
        x('____ una cena con dos huevos.', 'Improvisamos', 'Improvisamos um jantar com dois ovos.', 'pp'),
      ],
    }),
    s('ofender', 'verb', {
      definition: 'hacer que alguien se sienta mal con palabras o actos',
      definitionPt: 'fazer alguém se sentir mal com palavras ou atos',
      translationPt: 'ofender', english: 'to offend', topics: ['feelings', 'communication'],
      examples: [
        x('No quería ____ a nadie.', 'ofender', 'Eu não queria ofender ninguém.', 'inf'),
        x('Se ____ por todo.', 'ofende', 'Ele se ofende com tudo.'),
        x('Tus palabras me ____.', 'ofendieron', 'As suas palavras me ofenderam.', 'pp'),
      ],
    }),
    s('repetición', 'noun', {
      definition: 'cuando algo se dice o pasa otra vez',
      definitionPt: 'quando algo é dito ou acontece de novo',
      translationPt: 'repetição', english: 'repetition', gender: 'f', topics: ['time'],
      examples: [
        x('La ____ del estribillo es la clave.', 'repetición', 'A repetição do refrão é a chave.'),
        x('Vi la ____ del gol tres veces.', 'repetición', 'Vi o replay do gol três vezes.', 'pp'),
        x('Hay muchas ____ en tu texto.', 'repeticiones', 'Há muitas repetições no seu texto.'),
      ],
    }),
    s('entretener', 'verb', {
      definition: 'divertir a alguien; también, hacerle perder tiempo',
      definitionPt: 'divertir alguém; também, fazer perder tempo',
      translationPt: 'entreter', english: 'to entertain', topics: ['hobbies'],
      examples: [
        x('Un payaso ____ a los niños.', 'entretiene', 'Um palhaço entretém as crianças.'),
        x('No me ____, que llego tarde.', 'entretengas', 'Não me atrase, que vou chegar tarde.', 's'),
        x('Nos ____ mirando los disfraces.', 'entretuvimos', 'Nós nos distraímos olhando as fantasias.', 'pp'),
      ],
    }),
    s('pillar', 'verb', {
      definition: 'atrapar a alguien; también, entender un chiste (España)',
      definitionPt: 'pegar alguém; também, entender uma piada (Espanha)',
      translationPt: 'pegar, sacar', english: 'to catch, to get (a joke)', topics: ['actions'],
      synonyms: { atrapar: 'pegar' },
      examples: [
        x('No he ____ el chiste.', 'pillado', 'Não saquei a piada.'),
        x('Me ____ comiendo el postre.', 'pillaron', 'Me pegaram comendo a sobremesa.', 'pp'),
        x('Te ____: eras tú el del disfraz.', 'pillé', 'Peguei você: era você o da fantasia.', 'pp'),
      ],
    }),
    s('grosero', 'adjective', {
      definition: 'que habla o actúa sin educación',
      definitionPt: 'que fala ou age sem educação',
      translationPt: 'grosseiro', english: 'rude', topics: ['people'],
      antonym: ['educado', 'educado'],
      examples: [
        x('No seas ____ con el camarero.', 'grosero', 'Não seja grosseiro com o garçom.', 's'),
        x('Hizo un gesto ____.', 'grosero', 'Fez um gesto grosseiro.', 'pp'),
        x('Fue una respuesta ____.', 'grosera', 'Foi uma resposta grosseira.', 'pp'),
      ],
    }),
    s('sutil', 'adjective', {
      definition: 'tan fino que casi no se nota',
      definitionPt: 'tão fino que quase não se percebe',
      translationPt: 'sutil', english: 'subtle', topics: ['descriptions'],
      examples: [
        x('La diferencia es ____.', 'sutil', 'A diferença é sutil.'),
        x('Le gustan los chistes ____.', 'sutiles', 'Ele gosta de piadas sutis.'),
        x('Me hizo una ____ señal con la mano.', 'sutil', 'Fez um sinal sutil para mim com a mão.', 'pp'),
      ],
    }),
    s('espontáneo', 'adjective', {
      definition: 'que sale de forma natural, sin planearlo',
      definitionPt: 'que sai de forma natural, sem planejar',
      translationPt: 'espontâneo', english: 'spontaneous', topics: ['descriptions'],
      examples: [
        x('Fue un aplauso ____.', 'espontáneo', 'Foi um aplauso espontâneo.', 'pp'),
        x('Es una mujer alegre y ____.', 'espontánea', 'É uma mulher alegre e espontânea.'),
        x('Las mejores bromas son ____.', 'espontáneas', 'As melhores brincadeiras são espontâneas.'),
      ],
    }),
    s('irónico', 'adjective', {
      definition: 'que dice lo contrario de lo que piensa',
      definitionPt: 'que diz o contrário do que pensa',
      translationPt: 'irônico', english: 'ironic', topics: ['communication'],
      examples: [
        x('Era un comentario ____, no te preocupes.', 'irónico', 'Era um comentário irônico, não se preocupe.', 'im'),
        x('Me miró con una sonrisa ____.', 'irónica', 'Me olhou com um sorriso irônico.', 'pp'),
        x('Los gaditanos son muy ____.', 'irónicos', 'As pessoas de Cádis são muito irônicas.'),
      ],
    }),
    s('atrevido', 'adjective', {
      definition: 'que no tiene miedo de decir o hacer algo',
      definitionPt: 'que não tem medo de dizer ou fazer algo',
      translationPt: 'atrevido, ousado', english: 'daring, cheeky', topics: ['people'],
      antonym: ['tímido', 'tímido'],
      examples: [
        x('Es un disfraz muy ____.', 'atrevido', 'É uma fantasia muito ousada.'),
        x('Qué niña tan ____: se subió al escenario.', 'atrevida', 'Que menina atrevida: subiu no palco.', 'pp'),
        x('Sus letras son ____.', 'atrevidas', 'As letras deles são ousadas.'),
      ],
    }),
    s('ingenioso', 'adjective', {
      definition: 'que tiene ideas originales y rápidas',
      definitionPt: 'que tem ideias originais e rápidas',
      translationPt: 'engenhoso, espirituoso', english: 'witty, clever', topics: ['people'],
      examples: [
        x('Fue una respuesta ____.', 'ingeniosa', 'Foi uma resposta espirituosa.', 'pp'),
        x('Es un invento barato e ____.', 'ingenioso', 'É um invento barato e engenhoso.'),
        x('Los más ____ ganan el premio.', 'ingeniosos', 'Os mais engenhosos ganham o prêmio.'),
      ],
    }),
    s('vulgar', 'adjective', {
      definition: 'de mal gusto; también, muy común',
      definitionPt: 'de mau gosto; também, muito comum',
      translationPt: 'vulgar', english: 'vulgar', topics: ['descriptions'],
      antonym: ['fino', 'fino'],
      examples: [
        x('Evita ese lenguaje ____.', 'vulgar', 'Evite essa linguagem vulgar.', 'i'),
        x('No es un vino ____.', 'vulgar', 'Não é um vinho qualquer.'),
        x('Hacían chistes ____ y nadie reía.', 'vulgares', 'Faziam piadas vulgares e ninguém ria.', 'im'),
      ],
    }),
    s('simpático', 'adjective', {
      definition: 'amable y agradable con la gente',
      definitionPt: 'amável e agradável com as pessoas',
      translationPt: 'simpático', english: 'friendly, nice', topics: ['people'],
      synonyms: { agradable: 'agradável' }, antonym: ['antipático', 'antipático'],
      examples: [
        x('El dueño del bar es muy ____.', 'simpático', 'O dono do bar é muito simpático.'),
        x('Tu hermana me pareció ____.', 'simpática', 'A sua irmã me pareceu simpática.', 'pp'),
        x('Son vecinos ruidosos, pero ____.', 'simpáticos', 'São vizinhos barulhentos, mas simpáticos.'),
      ],
    }),
    s('literalmente', 'adverb', {
      definition: 'palabra por palabra, sin exagerar',
      definitionPt: 'palavra por palavra, sem exagerar',
      translationPt: 'literalmente', english: 'literally', topics: ['communication'],
      examples: [
        x('No lo traduzcas ____.', 'literalmente', 'Não traduza literalmente.', 's'),
        x('Se cayó ____ de la risa.', 'literalmente', 'Caiu literalmente de tanto rir.', 'pp'),
        x('Vivo ____ encima del mar.', 'literalmente', 'Moro literalmente em cima do mar.'),
      ],
    }),
    s('únicamente', 'adverb', {
      definition: 'solo',
      definitionPt: 'só',
      translationPt: 'unicamente', english: 'only', topics: ['descriptions'],
      synonyms: { solamente: 'somente' },
      examples: [
        x('Abren ____ en febrero.', 'únicamente', 'Abrem unicamente em fevereiro.'),
        x('Canto ____ en la ducha.', 'únicamente', 'Canto unicamente no chuveiro.'),
        x('Vine ____ por el pescado frito.', 'únicamente', 'Vim unicamente pelo peixe frito.', 'pp'),
      ],
    }),
    s('seriamente', 'adverb', {
      definition: 'sin bromas',
      definitionPt: 'sem brincadeiras',
      translationPt: 'seriamente', english: 'seriously', topics: ['communication'],
      examples: [
        x('Ahora te hablo ____.', 'seriamente', 'Agora falo com você seriamente.'),
        x('Pienso ____ en quedarme aquí.', 'seriamente', 'Penso seriamente em ficar aqui.'),
        x('El barco quedó ____ dañado.', 'seriamente', 'O barco ficou seriamente danificado.', 'pp'),
      ],
    }),
    s('curiosamente', 'adverb', {
      definition: 'de forma extraña o que sorprende',
      definitionPt: 'de forma estranha ou que surpreende',
      translationPt: 'curiosamente', english: 'curiously, oddly', topics: ['descriptions'],
      examples: [
        x('____, el payaso es tímido.', 'Curiosamente', 'Curiosamente, o palhaço é tímido.'),
        x('____, nadie vio nada.', 'Curiosamente', 'Curiosamente, ninguém viu nada.', 'pp'),
        x('Hoy, ____, no hay viento.', 'curiosamente', 'Hoje, curiosamente, não há vento.'),
      ],
    }),
    s('libremente', 'adverb', {
      definition: 'sin límites ni prohibiciones',
      definitionPt: 'sem limites nem proibições',
      translationPt: 'livremente', english: 'freely', topics: ['descriptions'],
      examples: [
        x('En carnaval la gente habla ____.', 'libremente', 'No carnaval as pessoas falam livremente.'),
        x('Los perros corren ____ por la playa.', 'libremente', 'Os cachorros correm livremente pela praia.'),
        x('Puedes entrar y salir ____.', 'libremente', 'Você pode entrar e sair livremente.'),
      ],
    }),
    s('idiota', 'noun', {
      definition: 'insulto para una persona poco inteligente o que hace algo malo',
      definitionPt: 'insulto para uma pessoa pouco inteligente ou que faz algo ruim',
      translationPt: 'idiota', english: 'idiot', gender: 'm', topics: ['people'],
      examples: [
        x('¿Me tomas por ____?', 'idiota', 'Você me toma por idiota?'),
        x('Me sentí como un ____.', 'idiota', 'Eu me senti um idiota.', 'pp'),
        x('Unos ____ rompieron el banco.', 'idiotas', 'Uns idiotas quebraram o banco.', 'pp'),
      ],
    }),
    s('bobo', 'adjective', {
      definition: 'tonto, pero sin mala intención',
      definitionPt: 'tonto, mas sem má intenção',
      translationPt: 'bobo', english: 'silly', topics: ['people'],
      synonyms: { tonto: 'tonto' }, antonym: ['listo', 'esperto'],
      examples: [
        x('No seas ____, era una broma.', 'bobo', 'Não seja bobo, era uma brincadeira.', 's'),
        x('Tiene una risa ____.', 'boba', 'Tem uma risada boba.'),
        x('Nos reíamos de cosas ____.', 'bobas', 'Ríamos de coisas bobas.', 'im'),
      ],
    }),
    s('enfadado', 'adjective', {
      definition: 'que siente rabia (España)',
      definitionPt: 'que sente raiva (Espanha)',
      translationPt: 'bravo, irritado', english: 'angry', topics: ['feelings'],
      synonyms: { enojado: 'bravo' }, antonym: ['contento', 'contente'],
      examples: [
        x('¿Estás ____ conmigo?', 'enfadado', 'Você está bravo comigo?'),
        x('Salió ____ de la reunión.', 'enfadada', 'Saiu irritada da reunião.', 'pp'),
        x('Los vecinos están ____ por el ruido.', 'enfadados', 'Os vizinhos estão irritados com o barulho.'),
      ],
      note: 'Na América Latina se diz enojado.',
    }),
    s('comentar', 'verb', {
      definition: 'decir una opinión sobre algo',
      definitionPt: 'dizer uma opinião sobre algo',
      translationPt: 'comentar', english: 'to comment', topics: ['communication'],
      examples: [
        x('Todos ____ tu disfraz.', 'comentan', 'Todos comentam a sua fantasia.'),
        x('Me ____ que no vendría.', 'comentó', 'Ele me comentou que não viria.', 'pp'),
        x('Quiero ____ una cosa contigo.', 'comentar', 'Quero comentar uma coisa com você.', 'inf'),
      ],
    }),
    s('narrador', 'noun', {
      definition: 'quien cuenta la historia',
      definitionPt: 'quem conta a história',
      translationPt: 'narrador', english: 'narrator', gender: 'm', topics: ['communication'],
      examples: [
        x('El ____ miente desde la primera página.', 'narrador', 'O narrador mente desde a primeira página.'),
        x('La ____ tiene una voz preciosa.', 'narradora', 'A narradora tem uma voz linda.', 'p', { wrong: ['bailarina', 'enfermera', 'viajera'] }),
        x('Los ____ de la radio gritaron el gol.', 'narradores', 'Os narradores do rádio gritaram o gol.', 'pp'),
      ],
    }),
    s('montón', 'noun', {
      definition: 'muchas cosas juntas',
      definitionPt: 'muitas coisas juntas',
      translationPt: 'monte, montão', english: 'pile, lots', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Hay un ____ de gente en la calle.', 'montón', 'Há um monte de gente na rua.'),
        x('Dejó un ____ de ropa en la silla.', 'montón', 'Deixou um monte de roupa na cadeira.', 'pp'),
        x('Me gustas un ____.', 'montón', 'Gosto de você um montão.'),
      ],
    }),
    s('bola', 'noun', {
      definition: 'cuerpo redondo; en España, también mentira',
      definitionPt: 'corpo redondo; na Espanha, também mentira',
      translationPt: 'bola', english: 'ball, (coll.) lie', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Quiero un helado de dos ____.', 'bolas', 'Quero um sorvete de duas bolas.'),
        x('La ____ rodó hasta el mar.', 'bola', 'A bola rolou até o mar.', 'pp'),
        x('Esa historia es una ____.', 'bola', 'Essa história é uma lorota.'),
      ],
      note: 'Para jogar futebol, a bola é la pelota ou, na Espanha, el balón.',
    }),
    s('menudo', 'adjective', {
      definition: 'pequeño; también, palabra para exagerar antes de un nombre',
      definitionPt: 'pequeno; também, palavra para exagerar antes de um substantivo',
      translationPt: 'miúdo; que (baita)', english: 'small; what a…!', topics: ['descriptions'],
      examples: [
        x('¡____ fiesta!', 'Menuda', 'Que baita festa!'),
        x('¡____ lío has armado!', 'Menudo', 'Que baita confusão você armou!'),
        x('Es un hombre ____ y rápido.', 'menudo', 'É um homem miúdo e rápido.'),
      ],
      note: 'A menudo (junto) quer dizer com frequência.',
    }),
    s('enfado', 'noun', {
      definition: 'sentimiento de rabia (España)',
      definitionPt: 'sentimento de raiva (Espanha)',
      translationPt: 'aborrecimento, zanga', english: 'anger, annoyance', gender: 'm', topics: ['feelings'],
      synonyms: { enojo: 'raiva' },
      examples: [
        x('El ____ le duró una hora.', 'enfado', 'A zanga dele durou uma hora.', 'pp'),
        x('No entiendo tu ____.', 'enfado', 'Não entendo o seu aborrecimento.'),
        x('Sus ____ acaban en risa.', 'enfados', 'As zangas dela acabam em riso.'),
      ],
    }),
    s('bromista', 'adjective', {
      definition: 'que siempre se ríe y hace reír a los demás',
      definitionPt: 'que sempre ri e faz os outros rirem',
      translationPt: 'brincalhão', english: 'joker, playful', topics: ['people'],
      antonym: ['serio', 'sério'],
      examples: [
        x('Mi tío es muy ____.', 'bromista', 'Meu tio é muito brincalhão.'),
        x('Aquí hasta el cura es ____.', 'bromista', 'Aqui até o padre é brincalhão.'),
        x('Tengo dos hermanas ____.', 'bromistas', 'Tenho duas irmãs brincalhonas.'),
      ],
    }),
    s('descaro', 'noun', {
      definition: 'falta de vergüenza o de respeto',
      definitionPt: 'falta de vergonha ou de respeito',
      translationPt: 'descaramento, cara de pau', english: 'nerve, cheek', gender: 'm', topics: ['people'],
      examples: [
        x('Me pidió dinero con todo el ____.', 'descaro', 'Me pediu dinheiro com todo o descaramento.', 'pp'),
        x('¡Qué ____! Se coló en la fila.', 'descaro', 'Que cara de pau! Furou a fila.', 'pp'),
        x('Canta con ____ y buena voz.', 'descaro', 'Canta com ousadia e boa voz.'),
      ],
    }),
    s('despistar', 'verb', {
      definition: 'hacer que alguien se confunda o te pierda',
      definitionPt: 'fazer com que alguém se confunda ou te perca',
      translationPt: 'despistar, confundir', english: 'to mislead, to throw off', topics: ['actions'],
      examples: [
        x('Ese detalle ____ al público.', 'despista', 'Esse detalhe confunde o público.'),
        x('____ a los fotógrafos con una peluca.', 'Despistó', 'Despistou os fotógrafos com uma peruca.', 'pp'),
        x('Me ____ y perdí el tren.', 'despisté', 'Eu me distraí e perdi o trem.', 'pp'),
      ],
    }),
    s('copla', 'noun', {
      definition: 'canción popular española, corta',
      definitionPt: 'canção popular espanhola, curta',
      translationPt: 'copla', english: 'popular song, verse', gender: 'f', topics: ['music'],
      examples: [
        x('Las ____ critican al gobierno.', 'coplas', 'As coplas criticam o governo.'),
        x('Mi abuela cantaba esa ____.', 'copla', 'Minha avó cantava essa copla.', 'im'),
        x('Escribió una ____ sobre el precio del aceite.', 'copla', 'Escreveu uma copla sobre o preço do azeite.', 'pp'),
      ],
    }),
    s('sátira', 'noun', {
      definition: 'texto o canción que critica riéndose',
      definitionPt: 'texto ou canção que critica rindo',
      translationPt: 'sátira', english: 'satire', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ no perdona a nadie.', 'sátira', 'A sátira não perdoa ninguém.'),
        x('Publicaron una ____ del rey.', 'sátira', 'Publicaram uma sátira do rei.', 'pp'),
        x('En febrero, Cádiz vive de la ____.', 'sátira', 'Em fevereiro, Cádis vive da sátira.'),
      ],
    }),
  ],
  ...cadizTalk,
}
