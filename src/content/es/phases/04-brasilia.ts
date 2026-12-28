import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 4: Brasília. The capital: city, country, money and questions, with the verbs of every errand.

const s = spanishSense('A1')

export const phase04: Phase = {
  id: 'es:a1:04',
  number: 4,
  cefr: 'A1',
  city: 'Brasília',
  region: 'DF',
  arrival: 'O motorhome dá três voltas no mesmo balão até achar a catedral. Na capital, aprenda a perguntar, pedir, comprar e pagar: tudo o que se resolve em um balcão.',
  senses: [
    // Verbs
    s('perder', 'verb', {
      definition: 'no saber dónde está algo que teníamos; también, no ganar',
      definitionPt: 'não saber onde está algo que tínhamos; também, não ganhar',
      translationPt: 'perder', english: 'to lose', topics: ['actions'],
      antonym: ['ganar', 'ganhar'],
      examples: [
        x('Yo siempre ____ el paraguas en el metro.', 'pierdo', 'Eu sempre perco o guarda-chuva no metrô.'),
        x('Mi equipo ____ todos los partidos.', 'pierde', 'Meu time perde todos os jogos.'),
        x('No quiero ____ el avión.', 'perder', 'Não quero perder o avião.', 'inf'),
      ],
    }),
    s('empezar', 'verb', {
      definition: 'hacer la primera parte de algo',
      definitionPt: 'fazer a primeira parte de algo',
      translationPt: 'começar', english: 'to start, to begin', topics: ['actions', 'time'],
      synonyms: { comenzar: 'começar' }, antonym: ['terminar', 'terminar'],
      examples: [
        x('La reunión ____ a las diez.', 'empieza', 'A reunião começa às dez.'),
        x('Yo ____ el día con un vaso de agua.', 'empiezo', 'Eu começo o dia com um copo de água.'),
        x('Las clases ____ en marzo.', 'empiezan', 'As aulas começam em março.'),
      ],
    }),
    s('terminar', 'verb', {
      definition: 'llegar al final de algo',
      definitionPt: 'chegar ao final de algo',
      translationPt: 'terminar', english: 'to finish, to end', topics: ['actions', 'time'],
      synonyms: { acabar: 'acabar' }, antonym: ['empezar', 'começar'],
      examples: [
        x('Yo ____ de trabajar a las seis.', 'termino', 'Eu termino de trabalhar às seis.'),
        x('La película ____ muy tarde.', 'termina', 'O filme termina muito tarde.'),
        x('¿A qué hora ____ ustedes la tarea?', 'terminan', 'A que horas vocês terminam a lição?'),
      ],
    }),
    s('pedir', 'verb', {
      definition: 'decir a alguien que nos dé algo o que haga algo',
      definitionPt: 'dizer a alguém que nos dê algo ou que faça algo',
      translationPt: 'pedir', english: 'to ask for, to order', topics: ['communication', 'food'],
      synonyms: { solicitar: 'solicitar' },
      examples: [
        x('Yo siempre ____ el menú del día.', 'pido', 'Eu sempre peço o prato do dia.'),
        x('El policía ____ los documentos.', 'pide', 'O policial pede os documentos.'),
        x('¿Ustedes ____ postre?', 'piden', 'Vocês pedem sobremesa?'),
      ],
    }),
    s('traer', 'verb', {
      definition: 'mover algo hacia el lugar donde está la persona que habla',
      definitionPt: 'mover algo para o lugar onde está a pessoa que fala',
      translationPt: 'trazer', english: 'to bring', topics: ['actions'],
      antonym: ['llevar', 'levar'],
      examples: [
        x('El camarero ____ la cuenta.', 'trae', 'O garçom traz a conta.'),
        x('Yo ____ pan caliente para todos.', 'traigo', 'Eu trago pão quente para todos.'),
        x('¿Me ____ tú un café de la cocina?', 'traes', 'Você me traz um café da cozinha?'),
      ],
    }),
    s('preguntar', 'verb', {
      definition: 'usar palabras para conseguir una información',
      definitionPt: 'usar palavras para conseguir uma informação',
      translationPt: 'perguntar', english: 'to ask', topics: ['communication'],
      antonym: ['responder', 'responder'],
      examples: [
        x('Mi hija ____ el porqué de todo.', 'pregunta', 'Minha filha pergunta o porquê de tudo.'),
        x('Yo ____ el precio antes de comprar.', 'pregunto', 'Eu pergunto o preço antes de comprar.'),
        x('Los turistas ____ por la catedral.', 'preguntan', 'Os turistas perguntam pela catedral.'),
      ],
    }),
    s('responder', 'verb', {
      definition: 'decir algo después de una pregunta',
      definitionPt: 'dizer algo depois de uma pergunta',
      translationPt: 'responder', english: 'to answer', topics: ['communication'],
      synonyms: { contestar: 'responder' }, antonym: ['preguntar', 'perguntar'],
      examples: [
        x('Ella nunca ____ mis mensajes.', 'responde', 'Ela nunca responde às minhas mensagens.'),
        x('Yo ____ los correos por la mañana.', 'respondo', 'Eu respondo aos e-mails de manhã.'),
        x('Los alumnos ____ en voz alta.', 'responden', 'Os alunos respondem em voz alta.'),
      ],
    }),
    s('entrar', 'verb', {
      definition: 'ir de fuera hacia dentro',
      definitionPt: 'ir de fora para dentro',
      translationPt: 'entrar', english: 'to go in, to enter', topics: ['actions', 'places'],
      antonym: ['salir', 'sair'],
      examples: [
        x('El viento ____ por la ventana rota.', 'entra', 'O vento entra pela janela quebrada.'),
        x('Yo ____ al trabajo a las nueve.', 'entro', 'Eu entro no trabalho às nove.'),
        x('¿Se puede ____ con el perro?', 'entrar', 'Pode entrar com o cachorro?', 'inf'),
      ],
    }),
    s('abrir', 'verb', {
      definition: 'mover una puerta, una tapa o una ventana para poder pasar o ver dentro',
      definitionPt: 'mover uma porta, uma tampa ou uma janela para poder passar ou ver dentro',
      translationPt: 'abrir', english: 'to open', topics: ['actions', 'home'],
      antonym: ['cerrar', 'fechar'],
      examples: [
        x('La panadería ____ a las cinco.', 'abre', 'A padaria abre às cinco.'),
        x('Yo ____ la carta con mucho cuidado.', 'abro', 'Eu abro a carta com muito cuidado.'),
        x('Los museos no ____ los lunes.', 'abren', 'Os museus não abrem às segundas.'),
      ],
    }),
    s('cerrar', 'verb', {
      definition: 'mover una puerta o una tapa para que nada pase',
      definitionPt: 'mover uma porta ou uma tampa para que nada passe',
      translationPt: 'fechar', english: 'to close', topics: ['actions', 'home'],
      antonym: ['abrir', 'abrir'],
      examples: [
        x('El banco ____ a las cuatro.', 'cierra', 'O banco fecha às quatro.'),
        x('Yo ____ los ojos y pienso en el mar.', 'cierro', 'Eu fecho os olhos e penso no mar.'),
        x('Las tiendas ____ temprano los sábados.', 'cierran', 'As lojas fecham cedo aos sábados.'),
      ],
    }),
    s('pagar', 'verb', {
      definition: 'dar dinero por algo',
      definitionPt: 'dar dinheiro por algo',
      translationPt: 'pagar', english: 'to pay', topics: ['money'],
      antonym: ['cobrar', 'cobrar'],
      examples: [
        x('Hoy ____ yo; tú pagaste ayer.', 'pago', 'Hoje eu pago; você pagou ontem.'),
        x('¿Puedo ____ con tarjeta?', 'pagar', 'Posso pagar com cartão?', 'inf'),
        x('Los niños no ____ en el museo.', 'pagan', 'As crianças não pagam no museu.'),
      ],
    }),
    s('comprar', 'verb', {
      definition: 'conseguir algo a cambio de dinero',
      definitionPt: 'conseguir algo em troca de dinheiro',
      translationPt: 'comprar', english: 'to buy', topics: ['money'],
      synonyms: { adquirir: 'adquirir' }, antonym: ['vender', 'vender'],
      examples: [
        x('Yo ____ la fruta en el mercado.', 'compro', 'Eu compro as frutas no mercado.'),
        x('Mi abuela ____ flores todos los lunes.', 'compra', 'Minha avó compra flores todas as segundas.'),
        x('Quiero ____ un imán de la catedral.', 'comprar', 'Quero comprar um ímã da catedral.', 'inf'),
      ],
    }),
    s('usar', 'verb', {
      definition: 'hacer algo con un objeto',
      definitionPt: 'fazer algo com um objeto',
      translationPt: 'usar', english: 'to use', topics: ['actions'],
      synonyms: { utilizar: 'utilizar' },
      examples: [
        x('Yo ____ el teléfono como despertador.', 'uso', 'Eu uso o telefone como despertador.'),
        x('El arquitecto ____ mucho cristal en sus edificios.', 'usa', 'O arquiteto usa muito vidro nos prédios dele.'),
        x('¿Puedo ____ tu ordenador un minuto?', 'usar', 'Posso usar o seu computador um minuto?', 'inf'),
      ],
    }),
    // Prepositions and conjunctions
    s('sobre', 'preposition', {
      definition: 'encima de algo; también, acerca de un tema',
      definitionPt: 'em cima de algo; também, a respeito de um tema',
      translationPt: 'sobre', english: 'on; about', topics: ['places', 'communication'],
      antonym: ['bajo', 'sob, embaixo de'],
      examples: [
        x('El sombrero está ____ la silla.', 'sobre', 'O chapéu está sobre a cadeira.', 'p', { wrong: ['entre', 'contra', 'desde'] }),
        x('Leo un libro ____ los mayas.', 'sobre', 'Leio um livro sobre os maias.', 'p', { wrong: ['entre', 'hasta', 'desde'] }),
        x('Tengo una pregunta ____ el examen.', 'sobre', 'Tenho uma pergunta sobre a prova.', 'p', { wrong: ['entre', 'contra', 'desde'] }),
      ],
    }),
    s('contra', 'preposition', {
      definition: 'indica oposición, o que algo toca otra cosa con fuerza',
      definitionPt: 'indica oposição, ou que algo toca outra coisa com força',
      translationPt: 'contra', english: 'against', topics: ['communication', 'sports'],
      examples: [
        x('Hoy jugamos ____ el equipo de tu barrio.', 'contra', 'Hoje jogamos contra o time do seu bairro.', 'p', { wrong: ['sobre', 'desde', 'hasta'] }),
        x('La lluvia golpea ____ el cristal.', 'contra', 'A chuva bate contra o vidro.', 'p', { wrong: ['entre', 'desde', 'para'] }),
        x('Esta vacuna es ____ la gripe.', 'contra', 'Esta vacina é contra a gripe.', 'p', { wrong: ['sobre', 'desde', 'hasta'] }),
      ],
    }),
    s('cuando', 'conjunction', {
      definition: 'en el momento en que pasa algo',
      definitionPt: 'no momento em que acontece algo',
      translationPt: 'quando', english: 'when', topics: ['time'],
      examples: [
        x('Me pongo rojo ____ hablo en público.', 'cuando', 'Fico vermelho quando falo em público.', 'p', { wrong: ['pero', 'que', 'ni'] }),
        x('____ hace frío, tomo chocolate caliente.', 'Cuando', 'Quando faz frio, tomo chocolate quente.', 'p', { wrong: ['Pero', 'Que', 'Ni'] }),
        x('El perro salta ____ ve la correa.', 'cuando', 'O cachorro pula quando vê a coleira.', 'p', { wrong: ['pero', 'que', 'ni'] }),
      ],
    }),
    s('ni', 'conjunction', {
      definition: 'palabra que une dos ideas negativas',
      definitionPt: 'palavra que une duas ideias negativas',
      translationPt: 'nem', english: 'nor, neither', topics: ['communication'],
      examples: [
        x('No tengo hambre ____ sed.', 'ni', 'Não tenho fome nem sede.', 'p', { wrong: ['pero', 'que', 'si'] }),
        x('En el pueblo no hay cine ____ teatro.', 'ni', 'Na cidadezinha não tem cinema nem teatro.', 'p', { wrong: ['pero', 'que', 'como'] }),
        x('No como carne ____ pescado.', 'ni', 'Não como carne nem peixe.', 'p', { wrong: ['pero', 'que', 'porque'] }),
      ],
    }),
    // Adverbs
    s('casi', 'adverb', {
      definition: 'poco menos que algo, sin llegar a serlo del todo',
      definitionPt: 'pouco menos que algo, sem chegar a ser totalmente',
      translationPt: 'quase', english: 'almost', topics: ['descriptions'],
      examples: [
        x('Son ____ las doce: es hora de comer.', 'casi', 'São quase doze horas: é hora de almoçar.'),
        x('____ todos mis amigos viven en el sur.', 'Casi', 'Quase todos os meus amigos moram no sul.'),
        x('El vaso está ____ vacío.', 'casi', 'O copo está quase vazio.'),
      ],
    }),
    s('menos', 'adverb', {
      definition: 'en cantidad o grado más bajo',
      definitionPt: 'em quantidade ou grau mais baixo',
      translationPt: 'menos', english: 'less', topics: ['descriptions'],
      antonym: ['más', 'mais'],
      examples: [
        x('Este hotel es ____ caro que el otro.', 'menos', 'Este hotel é menos caro que o outro.'),
        x('Quiero trabajar ____ y dormir más.', 'menos', 'Quero trabalhar menos e dormir mais.'),
        x('En agosto hay ____ gente en la oficina.', 'menos', 'Em agosto há menos gente no escritório.'),
      ],
    }),
    s('demasiado', 'adverb', {
      definition: 'más de lo que es bueno o necesario',
      definitionPt: 'mais do que é bom ou necessário',
      translationPt: 'demais, muito (em excesso)', english: 'too, too much', topics: ['descriptions'],
      examples: [
        x('Esta maleta pesa ____.', 'demasiado', 'Esta mala pesa demais.'),
        x('El café está ____ caliente para beberlo.', 'demasiado', 'O café está quente demais para beber.'),
        x('Mi jefe habla ____ en las reuniones.', 'demasiado', 'Meu chefe fala demais nas reuniões.'),
      ],
    }),
    s('todavía', 'adverb', {
      definition: 'indica que algo sigue igual hasta ahora',
      definitionPt: 'indica que algo continua igual até agora',
      translationPt: 'ainda', english: 'still, yet', topics: ['time'],
      synonyms: { aún: 'ainda' }, antonym: ['ya', 'já'],
      examples: [
        x('Son las once y mi hijo ____ duerme.', 'todavía', 'São onze horas e meu filho ainda dorme.'),
        x('____ no sé qué hacer mañana.', 'Todavía', 'Ainda não sei o que fazer amanhã.'),
        x('Mi abuelo ____ conduce a los noventa años.', 'todavía', 'Meu avô ainda dirige aos noventa anos.'),
      ],
    }),
    s('dentro', 'adverb', {
      definition: 'en la parte interior',
      definitionPt: 'na parte interior',
      translationPt: 'dentro', english: 'inside', topics: ['places'],
      synonyms: { adentro: 'lá dentro' }, antonym: ['fuera', 'fora'],
      examples: [
        x('Llueve: mejor esperamos ____.', 'dentro', 'Está chovendo: melhor esperarmos dentro.'),
        x('¿Qué hay ____ de la caja?', 'dentro', 'O que tem dentro da caixa?'),
        x('El gato duerme ____ del armario.', 'dentro', 'O gato dorme dentro do armário.'),
      ],
    }),
    // Adjectives
    s('cada', 'adjective', {
      definition: 'indica todos los elementos de un grupo, uno por uno',
      definitionPt: 'indica todos os elementos de um grupo, um por um',
      translationPt: 'cada', english: 'each, every', topics: ['descriptions'],
      examples: [
        x('El autobús pasa ____ diez minutos.', 'cada', 'O ônibus passa a cada dez minutos.', 'p', { wrong: ['todo', 'otro', 'mismo'] }),
        x('____ alumno tiene su propio libro.', 'Cada', 'Cada aluno tem o seu próprio livro.', 'p', { wrong: ['Todos', 'Estos', 'Muchos'] }),
        x('Hay un regalo para ____ niña.', 'cada', 'Há um presente para cada menina.', 'p', { wrong: ['todas', 'estas', 'mismo'] }),
      ],
    }),
    s('importante', 'adjective', {
      definition: 'que tiene mucho valor o interés',
      definitionPt: 'que tem muito valor ou interesse',
      translationPt: 'importante', english: 'important', topics: ['descriptions'],
      examples: [
        x('Mañana tengo una reunión muy ____.', 'importante', 'Amanhã tenho uma reunião muito importante.'),
        x('Guarda aquí los documentos ____.', 'importantes', 'Guarde aqui os documentos importantes.', 'i'),
        x('Dormir bien es ____ para la salud.', 'importante', 'Dormir bem é importante para a saúde.'),
      ],
    }),
    s('seguro', 'adjective', {
      definition: 'sin peligro; también, sin ninguna duda',
      definitionPt: 'sem perigo; também, sem nenhuma dúvida',
      translationPt: 'seguro; certo (com certeza)', english: 'safe; sure', topics: ['descriptions', 'feelings'],
      antonym: ['peligroso', 'perigoso'],
      examples: [
        x('Este barrio es muy ____ por la noche.', 'seguro', 'Este bairro é muito seguro à noite.'),
        x('¿Estás ____, Ana? Yo creo que no es aquí.', 'segura', 'Você tem certeza, Ana? Eu acho que não é aqui.'),
        x('Los niños están ____ con sus abuelos.', 'seguros', 'As crianças estão seguras com os avós.'),
      ],
    }),
    s('claro', 'adjective', {
      definition: 'con mucha luz, o fácil de comprender',
      definitionPt: 'com muita luz, ou fácil de compreender',
      translationPt: 'claro', english: 'clear, light', topics: ['descriptions'],
      antonym: ['oscuro', 'escuro'],
      examples: [
        x('Tu explicación es muy ____.', 'clara', 'Sua explicação é muito clara.'),
        x('Prefiero el color azul ____.', 'claro', 'Prefiro a cor azul-clara.'),
        x('Tiene los ojos ____ como su padre.', 'claros', 'Tem os olhos claros como o pai.'),
      ],
    }),
    s('último', 'adjective', {
      definition: 'que va detrás de todos los demás',
      definitionPt: 'que vai atrás de todos os demais',
      translationPt: 'último', english: 'last', topics: ['time', 'descriptions'],
      antonym: ['primero', 'primeiro'],
      examples: [
        x('El ____ autobús sale a medianoche.', 'último', 'O último ônibus sai à meia-noite.'),
        x('Vivo en la ____ planta del edificio.', 'última', 'Moro no último andar do prédio.'),
        x('Los ____ días de vacaciones pasan volando.', 'últimos', 'Os últimos dias de férias passam voando.'),
      ],
    }),
    s('segundo', 'adjective', {
      definition: 'que va justo después del primero',
      definitionPt: 'que vem logo depois do primeiro',
      translationPt: 'segundo', english: 'second', topics: ['time', 'descriptions'],
      examples: [
        x('Mi oficina está en el ____ piso.', 'segundo', 'Meu escritório fica no segundo andar.'),
        x('Toma la ____ calle a la derecha.', 'segunda', 'Pegue a segunda rua à direita.', 'i'),
        x('Hoy es el ____ día del congreso.', 'segundo', 'Hoje é o segundo dia do congresso.'),
      ],
    }),
    s('largo', 'adjective', {
      definition: 'que mide mucho de un extremo al otro, o que dura mucho',
      definitionPt: 'que mede muito de uma ponta à outra, ou que dura muito',
      translationPt: 'comprido, longo', english: 'long', topics: ['descriptions'],
      antonym: ['corto', 'curto'],
      examples: [
        x('El río es muy ____ y cruza tres países.', 'largo', 'O rio é muito longo e atravessa três países.'),
        x('Mi hermana tiene el pelo ____ y rizado.', 'largo', 'Minha irmã tem o cabelo comprido e cacheado.'),
        x('Las colas del banco son muy ____.', 'largas', 'As filas do banco são muito longas.'),
      ],
    }),
    s('alto', 'adjective', {
      definition: 'que mide mucho desde el suelo hasta arriba',
      definitionPt: 'que mede muito do chão até em cima',
      translationPt: 'alto', english: 'tall, high', topics: ['descriptions'],
      antonym: ['bajo', 'baixo'],
      examples: [
        x('Mi hermano menor es más ____ que yo.', 'alto', 'Meu irmão mais novo é mais alto que eu.'),
        x('Es la montaña más ____ del país.', 'alta', 'É a montanha mais alta do país.'),
        x('Los edificios del centro son muy ____.', 'altos', 'Os prédios do centro são muito altos.'),
      ],
    }),
    // Nouns
    s('ciudad', 'noun', {
      definition: 'lugar grande con muchas calles, edificios y habitantes',
      definitionPt: 'lugar grande com muitas ruas, prédios e habitantes',
      translationPt: 'cidade', english: 'city', gender: 'f', topics: ['places'],
      antonym: ['campo', 'campo'],
      examples: [
        x('Esta ____ tiene un lago enorme.', 'ciudad', 'Esta cidade tem um lago enorme.'),
        x('Visitamos cinco ____ en dos semanas.', 'ciudades', 'Visitamos cinco cidades em duas semanas.'),
        x('Me gusta el centro de la ____.', 'ciudad', 'Gosto do centro da cidade.'),
      ],
    }),
    s('país', 'noun', {
      definition: 'territorio con gobierno, leyes y bandera propios',
      definitionPt: 'território com governo, leis e bandeira próprios',
      translationPt: 'país', english: 'country', gender: 'm', topics: ['places'],
      synonyms: { nación: 'nação' },
      examples: [
        x('¿De qué ____ vienes?', 'país', 'De que país você vem?'),
        x('El español es oficial en veinte ____.', 'países', 'O espanhol é oficial em vinte países.'),
        x('Chile es un ____ muy largo.', 'país', 'O Chile é um país muito comprido.'),
      ],
    }),
    s('gobierno', 'noun', {
      definition: 'grupo de personas que dirige un país',
      definitionPt: 'grupo de pessoas que dirige um país',
      translationPt: 'governo', english: 'government', gender: 'm', topics: ['places', 'work'],
      examples: [
        x('El ____ construye un hospital nuevo.', 'gobierno', 'O governo constrói um hospital novo.'),
        x('Los ____ de los dos países firman un acuerdo.', 'gobiernos', 'Os governos dos dois países assinam um acordo.'),
        x('Mi tía trabaja para el ____.', 'gobierno', 'Minha tia trabalha para o governo.'),
      ],
    }),
    s('presidente', 'noun', {
      definition: 'persona que dirige un país o una empresa',
      definitionPt: 'pessoa que dirige um país ou uma empresa',
      translationPt: 'presidente', english: 'president', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ habla hoy por televisión.', 'presidente', 'O presidente fala hoje na televisão.'),
        x('Cinco ____ se reúnen en la capital.', 'presidentes', 'Cinco presidentes se reúnem na capital.'),
        x('Mi vecino es ____ del club de ajedrez.', 'presidente', 'Meu vizinho é presidente do clube de xadrez.'),
      ],
    }),
    s('dinero', 'noun', {
      definition: 'monedas y billetes que usamos para comprar',
      definitionPt: 'moedas e notas que usamos para comprar',
      translationPt: 'dinheiro', english: 'money', gender: 'm', topics: ['money'],
      synonyms: { plata: 'grana, dinheiro (América Latina)' },
      examples: [
        x('No llevo ____, solo la tarjeta.', 'dinero', 'Não estou com dinheiro, só com o cartão.'),
        x('Guarda su ____ en una caja azul.', 'dinero', 'Guarda o dinheiro dele em uma caixa azul.'),
        x('El tiempo es ____, dice mi jefa.', 'dinero', 'Tempo é dinheiro, diz a minha chefe.'),
      ],
    }),
    s('cuenta', 'noun', {
      definition: 'papel que dice cuánto hay que pagar; también, servicio de un banco',
      definitionPt: 'papel que diz quanto é preciso pagar; também, serviço de um banco',
      translationPt: 'conta', english: 'bill; account', gender: 'f', topics: ['money', 'food'],
      examples: [
        x('Camarero, la ____, por favor.', 'cuenta', 'Garçom, a conta, por favor.'),
        x('Quiero abrir una ____ en este banco.', 'cuenta', 'Quero abrir uma conta neste banco.'),
        x('El tesorero revisa las ____ del club.', 'cuentas', 'O tesoureiro revisa as contas do clube.'),
      ],
    }),
    s('idea', 'noun', {
      definition: 'algo que se nos ocurre en la mente',
      definitionPt: 'algo que nos ocorre na mente',
      translationPt: 'ideia', english: 'idea', gender: 'f', topics: ['communication'],
      examples: [
        x('Tengo una ____: vamos en barco.', 'idea', 'Tenho uma ideia: vamos de barco.'),
        x('Tu hijo tiene ____ muy originales.', 'ideas', 'Seu filho tem ideias muito originais.'),
        x('¡Qué buena ____!', 'idea', 'Que boa ideia!'),
      ],
    }),
    s('razón', 'noun', {
      definition: 'causa de algo',
      definitionPt: 'causa de algo',
      translationPt: 'razão, motivo', english: 'reason', gender: 'f', topics: ['communication'],
      synonyms: { motivo: 'motivo' },
      examples: [
        x('No hay ninguna ____ para llorar.', 'razón', 'Não há nenhuma razão para chorar.'),
        x('Tienes ____: hoy es martes.', 'razón', 'Você tem razão: hoje é terça.'),
        x('Tengo mis ____ para no ir a la fiesta.', 'razones', 'Tenho as minhas razões para não ir à festa.'),
      ],
    }),
    s('forma', 'noun', {
      definition: 'figura exterior de algo; también, modo de hacer una cosa',
      definitionPt: 'figura exterior de algo; também, modo de fazer uma coisa',
      translationPt: 'forma', english: 'shape; way', gender: 'f', topics: ['descriptions'],
      synonyms: { manera: 'maneira' },
      examples: [
        x('La catedral tiene ____ de corona.', 'forma', 'A catedral tem forma de coroa.'),
        x('Hay muchas ____ de preparar el arroz.', 'formas', 'Há muitas formas de preparar o arroz.'),
        x('Esa no es ____ de hablar a tu abuela.', 'forma', 'Isso não é forma de falar com a sua avó.'),
      ],
    }),
    s('parte', 'noun', {
      definition: 'cantidad o trozo de algo más grande',
      definitionPt: 'quantidade ou pedaço de algo maior',
      translationPt: 'parte', english: 'part', gender: 'f', topics: ['descriptions'],
      antonym: ['todo', 'todo'],
      examples: [
        x('La primera ____ del libro es aburrida.', 'parte', 'A primeira parte do livro é chata.'),
        x('El pastel está dividido en ocho ____.', 'partes', 'O bolo está dividido em oito partes.'),
        x('Una ____ del grupo va en taxi.', 'parte', 'Uma parte do grupo vai de táxi.'),
      ],
    }),
    s('mano', 'noun', {
      definition: 'parte del cuerpo con cinco dedos',
      definitionPt: 'parte do corpo com cinco dedos',
      translationPt: 'mão', english: 'hand', gender: 'f', topics: ['health'],
      examples: [
        x('Escribo con la ____ izquierda.', 'mano', 'Escrevo com a mão esquerda.'),
        x('Tienes las ____ muy frías.', 'manos', 'Você está com as mãos muito frias.'),
        x('El niño cruza la calle de la ____ de su padre.', 'mano', 'O menino atravessa a rua de mãos dadas com o pai.'),
      ],
    }),
    s('cabeza', 'noun', {
      definition: 'parte del cuerpo donde están los ojos y la boca',
      definitionPt: 'parte do corpo onde estão os olhos e a boca',
      translationPt: 'cabeça', english: 'head', gender: 'f', topics: ['health'],
      examples: [
        x('Me duele la ____.', 'cabeza', 'Estou com dor de cabeça.'),
        x('El dragón de la estatua tiene tres ____.', 'cabezas', 'O dragão da estátua tem três cabeças.'),
        x('Ponte el casco en la ____.', 'cabeza', 'Ponha o capacete na cabeça.', 'i'),
      ],
    }),
    s('número', 'noun', {
      definition: 'signo que usamos para contar',
      definitionPt: 'sinal que usamos para contar',
      translationPt: 'número', english: 'number', gender: 'm', topics: ['communication', 'money'],
      synonyms: { cifra: 'algarismo, número' },
      examples: [
        x('¿Cuál es tu ____ de teléfono?', 'número', 'Qual é o seu número de telefone?'),
        x('El trece es mi ____ de la suerte.', 'número', 'O treze é o meu número da sorte.'),
        x('Las casas de esta calle no tienen ____.', 'números', 'As casas desta rua não têm número.'),
      ],
    }),
    s('minuto', 'noun', {
      definition: 'cada una de las sesenta partes de una hora',
      definitionPt: 'cada uma das sessenta partes de uma hora',
      translationPt: 'minuto', english: 'minute', gender: 'm', topics: ['time'],
      examples: [
        x('El metro llega en un ____.', 'minuto', 'O metrô chega em um minuto.'),
        x('Hierve el huevo diez ____.', 'minutos', 'Cozinhe o ovo por dez minutos.', 'i'),
        x('Quedan pocos ____ para el gol del empate.', 'minutos', 'Faltam poucos minutos para o gol de empate.'),
      ],
    }),
    s('puerta', 'noun', {
      definition: 'lo que abrimos para entrar en una casa o en un cuarto',
      definitionPt: 'o que abrimos para entrar em uma casa ou em um quarto',
      translationPt: 'porta', english: 'door', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ del baño no cierra bien.', 'puerta', 'A porta do banheiro não fecha bem.'),
        x('Este coche tiene cuatro ____.', 'puertas', 'Este carro tem quatro portas.'),
        x('Alguien deja flores en mi ____.', 'puerta', 'Alguém deixa flores na minha porta.'),
      ],
    }),
    s('lado', 'noun', {
      definition: 'parte derecha o izquierda de algo',
      definitionPt: 'parte direita ou esquerda de algo',
      translationPt: 'lado', english: 'side', gender: 'm', topics: ['places'],
      examples: [
        x('El banco está al ____ de la farmacia.', 'lado', 'O banco fica ao lado da farmácia.'),
        x('Un cuadrado tiene cuatro ____.', 'lados', 'Um quadrado tem quatro lados.'),
        x('Prefiero dormir en este ____ de la cama.', 'lado', 'Prefiro dormir deste lado da cama.'),
      ],
    }),
    s('punto', 'noun', {
      definition: 'marca redonda muy pequeña; también, lugar exacto',
      definitionPt: 'marca redonda muito pequena; também, lugar exato',
      translationPt: 'ponto', english: 'point, dot', gender: 'm', topics: ['places', 'sports'],
      examples: [
        x('Al final de la frase va un ____.', 'punto', 'No final da frase vai um ponto.'),
        x('Mi equipo gana por tres ____.', 'puntos', 'Meu time ganha por três pontos.'),
        x('La torre es el ____ más alto de la ciudad.', 'punto', 'A torre é o ponto mais alto da cidade.'),
      ],
    }),
    s('historia', 'noun', {
      definition: 'relato de algo real o inventado; también, los hechos del pasado',
      definitionPt: 'relato de algo real ou inventado; também, os fatos do passado',
      translationPt: 'história', english: 'story; history', gender: 'f', topics: ['communication'],
      synonyms: { cuento: 'conto' },
      examples: [
        x('Mi abuelo cuenta ____ de piratas.', 'historias', 'Meu avô conta histórias de piratas.'),
        x('Estudio la ____ de América Latina.', 'historia', 'Estudo a história da América Latina.'),
        x('Es una ____ de amor muy triste.', 'historia', 'É uma história de amor muito triste.'),
      ],
    }),
    s('pregunta', 'noun', {
      definition: 'frase que pide una información',
      definitionPt: 'frase que pede uma informação',
      translationPt: 'pergunta', english: 'question', gender: 'f', topics: ['communication'],
      antonym: ['respuesta', 'resposta'],
      examples: [
        x('Tengo una ____ para el guía.', 'pregunta', 'Tenho uma pergunta para o guia.'),
        x('El examen tiene veinte ____.', 'preguntas', 'A prova tem vinte perguntas.'),
        x('Esa es una ____ muy difícil.', 'pregunta', 'Essa é uma pergunta muito difícil.'),
      ],
    }),
    s('jefe', 'noun', {
      definition: 'persona que manda en un trabajo',
      definitionPt: 'pessoa que manda em um trabalho',
      translationPt: 'chefe', english: 'boss', gender: 'm', topics: ['work', 'people'],
      antonym: ['empleado', 'empregado'],
      examples: [
        x('Mi ____ llega siempre temprano.', 'jefe', 'Meu chefe chega sempre cedo.'),
        x('Los ____ comen en otra mesa.', 'jefes', 'Os chefes almoçam em outra mesa.'),
        x('El ____ de cocina prueba la salsa.', 'jefe', 'O chefe de cozinha prova o molho.'),
      ],
    }),
  ],
}
