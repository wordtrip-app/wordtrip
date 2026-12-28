import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 13: Rosário. The first stop of the second leg: family, life events, small talk and the first
// stories in the past.

const s = spanishSense('A2')

export const phase13: Phase = {
  id: 'es:a2:01',
  number: 13,
  cefr: 'A2',
  city: 'Rosário',
  region: 'Argentina',
  arrival: 'O barco cruza o rio da Prata, a Argentina começa e a estrada sobe até Rosário, onde a bandeira do país foi levantada pela primeira vez. Aqui todo mundo quer saber da sua família, e você já consegue contar o que aconteceu ontem.',
  senses: [
    s('acabar', 'verb', {
      definition: 'llegar al final de algo',
      definitionPt: 'chegar ao fim de algo',
      translationPt: 'acabar, terminar', english: 'to finish, to end', topics: ['actions', 'time'],
      synonyms: { terminar: 'terminar' }, antonym: ['empezar', 'começar'],
      examples: [
        x('El asado ____ a las tres de la mañana.', 'acabó', 'O churrasco acabou às três da manhã.', 'pp'),
        x('Mis primos ____ la carrera este año.', 'acaban', 'Meus primos terminam a faculdade este ano.'),
        x('¿Ya has ____ los deberes?', 'acabado', 'Você já acabou a lição de casa?', 'pf'),
      ],
    }),
    s('conseguir', 'verb', {
      definition: 'llegar a tener o a hacer algo que queríamos',
      definitionPt: 'chegar a ter ou a fazer algo que queríamos',
      translationPt: 'conseguir', english: 'to get, to manage', topics: ['actions', 'work'],
      synonyms: { lograr: 'conseguir' },
      examples: [
        x('Mi hermana ____ trabajo en una radio.', 'consiguió', 'Minha irmã conseguiu trabalho em uma rádio.', 'pp'),
        x('Yo no ____ dormir con este calor.', 'consigo', 'Eu não consigo dormir com este calor.'),
        x('¿Dónde ____ tú esos alfajores?', 'consigues', 'Onde você consegue esses alfajores?'),
      ],
    }),
    s('importar', 'verb', {
      definition: 'tener valor o interés para alguien',
      definitionPt: 'ter valor ou interesse para alguém',
      translationPt: 'importar', english: 'to matter', topics: ['feelings'],
      examples: [
        x('No me ____ el precio.', 'importa', 'Não me importa o preço.'),
        x('¿Te ____ si abro la ventana?', 'importa', 'Você se importa se eu abrir a janela?'),
        x('Antes a mi abuelo no le ____ el fútbol.', 'importaba', 'Antes meu avô não ligava para futebol.', 'im'),
      ],
    }),
    s('suceder', 'verb', {
      definition: 'pasar, tener lugar',
      definitionPt: 'acontecer, ter lugar',
      translationPt: 'acontecer', english: 'to happen', topics: ['time'],
      synonyms: { ocurrir: 'ocorrer' },
      examples: [
        x('¿Qué ____ anoche en el parque?', 'sucedió', 'O que aconteceu ontem à noite no parque?', 'pp'),
        x('Estas cosas ____ todos los días.', 'suceden', 'Estas coisas acontecem todos os dias.'),
        x('Nadie sabe qué va a ____ mañana.', 'suceder', 'Ninguém sabe o que vai acontecer amanhã.', 'inf'),
      ],
    }),
    s('permitir', 'verb', {
      definition: 'decir que alguien puede hacer algo',
      definitionPt: 'dizer que alguém pode fazer algo',
      translationPt: 'permitir', english: 'to allow', topics: ['communication'],
      synonyms: { dejar: 'deixar' },
      examples: [
        x('El hotel no ____ animales.', 'permite', 'O hotel não permite animais.'),
        x('Mis padres no me ____ salir de noche.', 'permitían', 'Meus pais não me permitiam sair à noite.', 'im'),
        x('¿Me ____ tú una pregunta?', 'permites', 'Você me permite uma pergunta?'),
      ],
    }),
    s('comenzar', 'verb', {
      definition: 'hacer la primera parte de algo',
      definitionPt: 'fazer a primeira parte de algo',
      translationPt: 'começar', english: 'to begin', topics: ['time', 'actions'],
      synonyms: { empezar: 'começar' }, antonym: ['terminar', 'terminar'],
      examples: [
        x('La película ____ en cinco minutos.', 'comienza', 'O filme começa em cinco minutos.'),
        x('La lluvia ____ durante la boda.', 'comenzó', 'A chuva começou durante o casamento.', 'pp'),
        x('Yo ____ las clases en marzo.', 'comienzo', 'Eu começo as aulas em março.'),
      ],
    }),
    s('regresar', 'verb', {
      definition: 'ir otra vez al lugar de antes',
      definitionPt: 'ir outra vez ao lugar de antes',
      translationPt: 'voltar, regressar', english: 'to return', topics: ['transport', 'actions'],
      synonyms: { volver: 'voltar' },
      examples: [
        x('Mis suegros ____ de Chile el jueves.', 'regresan', 'Meus sogros voltam do Chile na quinta.'),
        x('Yo ____ a casa sin las llaves.', 'regresé', 'Eu voltei para casa sem as chaves.', 'pp'),
        x('El año que viene ____ a Rosario.', 'regresaremos', 'No ano que vem voltaremos a Rosário.', 'f'),
      ],
    }),
    s('casarse', 'verb', {
      definition: 'formar un matrimonio con alguien',
      definitionPt: 'formar um matrimônio com alguém',
      translationPt: 'casar-se', english: 'to get married', topics: ['people'],
      examples: [
        x('Mis abuelos se ____ en 1962.', 'casaron', 'Meus avós se casaram em 1962.', 'pp'),
        x('Mi primo se ____ en primavera.', 'casa', 'Meu primo se casa na primavera.'),
        x('¿Te ____ con él algún día?', 'casarás', 'Você vai se casar com ele algum dia?', 'f'),
      ],
    }),
    s('cumplir', 'verb', {
      definition: 'hacer lo que prometimos; también, llegar a una edad',
      definitionPt: 'fazer o que prometemos; também, chegar a uma idade',
      translationPt: 'cumprir; fazer (anos)', english: 'to fulfill; to turn (an age)', topics: ['time', 'people'],
      examples: [
        x('Mi hija ____ quince años en mayo.', 'cumple', 'Minha filha faz quinze anos em maio.'),
        x('Tú nunca ____ tus promesas.', 'cumples', 'Você nunca cumpre as suas promessas.'),
        x('Ayer mi padre ____ setenta.', 'cumplió', 'Ontem meu pai fez setenta.', 'pp'),
      ],
    }),
    s('alegrarse', 'verb', {
      definition: 'sentir felicidad por algo',
      definitionPt: 'sentir felicidade por algo',
      translationPt: 'ficar feliz, alegrar-se', english: 'to be glad', topics: ['feelings'],
      examples: [
        x('Me ____ de verte, Joaquín.', 'alegro', 'Fico feliz em ver você, Joaquín.'),
        x('La abuela se ____ mucho con tu llamada.', 'alegró', 'A vovó ficou muito feliz com a sua ligação.', 'pp'),
        x('Los vecinos se ____ cuando gana Rosario Central.', 'alegran', 'Os vizinhos ficam felizes quando o Rosario Central ganha.'),
      ],
    }),
    s('acordarse', 'verb', {
      definition: 'tener algo en la memoria',
      definitionPt: 'ter algo na memória',
      translationPt: 'lembrar-se', english: 'to remember', topics: ['communication', 'feelings'],
      synonyms: { recordar: 'lembrar' }, antonym: ['olvidar', 'esquecer'],
      examples: [
        x('Yo no me ____ de su apellido.', 'acuerdo', 'Eu não me lembro do sobrenome dele.'),
        x('¿Te ____ de la casa del río?', 'acuerdas', 'Você se lembra da casa do rio?'),
        x('De repente se ____ del horno.', 'acordó', 'De repente se lembrou do forno.', 'pp'),
      ],
    }),
    s('soler', 'verb', {
      definition: 'hacer algo casi siempre',
      definitionPt: 'fazer algo quase sempre',
      translationPt: 'costumar', english: 'to usually do', topics: ['time'],
      examples: [
        x('Los domingos ____ comer con mi suegra.', 'suelo', 'Aos domingos costumo almoçar com a minha sogra.'),
        x('Los argentinos ____ cenar tarde.', 'suelen', 'Os argentinos costumam jantar tarde.'),
        x('De niño ____ pescar en este río.', 'solía', 'Quando criança eu costumava pescar neste rio.', 'im'),
      ],
    }),
    s('amar', 'verb', {
      definition: 'querer muchísimo',
      definitionPt: 'gostar muitíssimo',
      translationPt: 'amar', english: 'to love', topics: ['feelings'],
      synonyms: { querer: 'amar, querer' }, antonym: ['odiar', 'odiar'],
      examples: [
        x('Romeo ____ a Julieta.', 'amaba', 'Romeu amava Julieta.', 'im'),
        x('Mi madre ____ las plantas.', 'ama', 'Minha mãe ama as plantas.'),
        x('Te ____ siempre.', 'amaré', 'Eu vou te amar sempre.', 'f'),
      ],
    }),
    s('acompañar', 'verb', {
      definition: 'ir o estar con alguien',
      definitionPt: 'ir ou estar com alguém',
      translationPt: 'acompanhar', english: 'to go with', topics: ['people'],
      examples: [
        x('Yo te ____ hasta la esquina.', 'acompaño', 'Eu te acompanho até a esquina.'),
        x('Un amigo me ____ al hospital.', 'acompañó', 'Um amigo me acompanhou ao hospital.', 'pp'),
        x('¿Me ____ al médico, Tomás?', 'acompañas', 'Você me acompanha ao médico, Tomás?'),
      ],
    }),
    s('coger', 'verb', {
      definition: 'tomar algo con la mano; en España, también subir a un autobús',
      definitionPt: 'pegar algo com a mão; na Espanha, também pegar um ônibus',
      translationPt: 'pegar', english: 'to take, to grab', topics: ['actions', 'transport'],
      synonyms: { tomar: 'pegar' }, antonym: ['soltar', 'soltar'],
      examples: [
        x('En Madrid yo ____ el metro todos los días.', 'cojo', 'Em Madri eu pego o metrô todos os dias.'),
        x('Mi prima de Sevilla ____ naranjas del árbol.', 'coge', 'Minha prima de Sevilha pega laranjas da árvore.'),
        x('En España la gente ____ un taxi; en Argentina lo toma.', 'coge', 'Na Espanha as pessoas "cogen" um táxi; na Argentina o "toman".'),
      ],
    }),
    s('presentar', 'verb', {
      definition: 'decir quién es alguien a otra persona',
      definitionPt: 'dizer quem é alguém a outra pessoa',
      translationPt: 'apresentar', english: 'to introduce, to present', topics: ['people', 'communication'],
      examples: [
        x('Te ____ a mi hermano Facundo.', 'presento', 'Eu te apresento meu irmão Facundo.'),
        x('Ayer Lucía nos ____ a su novio.', 'presentó', 'Ontem a Lucía nos apresentou o namorado dela.', 'pp'),
        x('Los alumnos ____ su trabajo el lunes.', 'presentan', 'Os alunos apresentam o trabalho na segunda.'),
      ],
    }),
    s('donde', 'adverb', {
      definition: 'en el lugar en que',
      definitionPt: 'no lugar em que',
      translationPt: 'onde', english: 'where', topics: ['places'],
      examples: [
        x('Esta es la casa ____ nació mi abuelo.', 'donde', 'Esta é a casa onde o meu avô nasceu.', 'p', { wrong: ['cuando', 'quien', 'como'] }),
        x('Busco un bar ____ ponen tango.', 'donde', 'Procuro um bar onde toca tango.', 'p', { wrong: ['quien', 'porque', 'cual'] }),
        x('Siéntate ____ quieras.', 'donde', 'Sente-se onde quiser.', 'i', { wrong: ['quien', 'que', 'porque'] }),
      ],
      n: 2, // the question word (dónde, quién) is sense 1
    }),
    s('quien', 'pronoun', {
      definition: 'la persona que',
      definitionPt: 'a pessoa que',
      translationPt: 'quem', english: 'who, whom', topics: ['people'],
      examples: [
        x('Mi abuela es ____ manda en casa.', 'quien', 'Minha avó é quem manda em casa.', 'p', { wrong: ['donde', 'cual', 'cuando'] }),
        x('El chico con ____ bailaste es mi primo.', 'quien', 'O rapaz com quem você dançou é meu primo.', 'pp', { wrong: ['donde', 'que', 'cual'] }),
        x('____ llega primero elige la mesa.', 'Quien', 'Quem chega primeiro escolhe a mesa.', 'p', { wrong: ['Donde', 'Cual', 'Como'] }),
      ],
      n: 2, // the question word (dónde, quién) is sense 1
    }),
    s('aún', 'adverb', {
      definition: 'hasta este momento',
      definitionPt: 'até este momento',
      translationPt: 'ainda', english: 'still, yet', topics: ['time'],
      synonyms: { todavía: 'ainda' },
      examples: [
        x('Mi hijo ____ duerme.', 'aún', 'Meu filho ainda está dormindo.'),
        x('____ no conozco a tu familia.', 'Aún', 'Ainda não conheço a sua família.'),
        x('¿____ vives con tus padres?', 'Aún', 'Você ainda mora com seus pais?'),
      ],
    }),
    s('acá', 'adverb', {
      definition: 'en este lugar, cerca de mí',
      definitionPt: 'neste lugar, perto de mim',
      translationPt: 'aqui, cá', english: 'here', topics: ['places'],
      synonyms: { aquí: 'aqui' }, antonym: ['allá', 'lá'],
      examples: [
        x('Vení para ____, nene.', 'acá', 'Vem para cá, menino.'),
        x('____ en Rosario hace mucho calor.', 'Acá', 'Aqui em Rosário faz muito calor.'),
        x('¿Hace mucho que vivís ____?', 'acá', 'Faz tempo que você mora aqui?'),
      ],
    }),
    s('solamente', 'adverb', {
      definition: 'y nada más, y nadie más',
      definitionPt: 'e nada mais, e ninguém mais',
      translationPt: 'somente', english: 'only', topics: ['descriptions'],
      synonyms: { solo: 'só' },
      examples: [
        x('Tengo ____ un hijo.', 'solamente', 'Tenho somente um filho.'),
        x('____ mi tía sabe la receta.', 'Solamente', 'Somente a minha tia sabe a receita.'),
        x('Abren ____ los sábados.', 'solamente', 'Abrem somente aos sábados.'),
      ],
    }),
    s('exactamente', 'adverb', {
      definition: 'de manera precisa, sin error',
      definitionPt: 'de maneira precisa, sem erro',
      translationPt: 'exatamente', english: 'exactly', topics: ['descriptions'],
      examples: [
        x('Son ____ las ocho.', 'exactamente', 'São exatamente oito horas.'),
        x('Eres ____ como tu padre.', 'exactamente', 'Você é exatamente como o seu pai.'),
        x('No sé ____ cuántos primos tengo.', 'exactamente', 'Não sei exatamente quantos primos tenho.'),
      ],
    }),
    s('querido', 'adjective', {
      definition: 'que recibe el amor de otros',
      definitionPt: 'que recebe o amor de outros',
      translationPt: 'querido', english: 'dear', topics: ['feelings', 'people'],
      examples: [
        x('____ abuela: te escribo desde Rosario.', 'Querida', 'Querida vovó: escrevo de Rosário.'),
        x('Mis ____ amigos, gracias por venir.', 'queridos', 'Meus queridos amigos, obrigado por virem.'),
        x('Era un profesor muy ____ en el barrio.', 'querido', 'Era um professor muito querido no bairro.', 'im'),
      ],
    }),
    s('lindo', 'adjective', {
      definition: 'que nos gusta mirar',
      definitionPt: 'que gostamos de olhar',
      translationPt: 'lindo, bonito', english: 'pretty, lovely', topics: ['descriptions'],
      synonyms: { bonito: 'bonito' }, antonym: ['feo', 'feio'],
      examples: [
        x('¡Qué ____ bebé!', 'lindo', 'Que bebê lindo!'),
        x('Rosario tiene una costanera muy ____.', 'linda', 'Rosário tem uma beira-rio muito bonita.'),
        x('Llevas unos zapatos muy ____.', 'lindos', 'Você está com uns sapatos muito bonitos.'),
      ],
    }),
    s('casado', 'adjective', {
      definition: 'que tiene marido o mujer',
      definitionPt: 'que tem marido ou mulher',
      translationPt: 'casado', english: 'married', topics: ['people'],
      antonym: ['soltero', 'solteiro'],
      examples: [
        x('Mi hermano está ____ con una chilena.', 'casado', 'Meu irmão é casado com uma chilena.'),
        x('¿Es usted ____, señora Peralta?', 'casada', 'A senhora é casada, dona Peralta?'),
        x('Todos mis amigos están ____.', 'casados', 'Todos os meus amigos são casados.'),
      ],
    }),
    s('contento', 'adjective', {
      definition: 'que siente alegría',
      definitionPt: 'que sente alegria',
      translationPt: 'contente', english: 'glad, pleased', topics: ['feelings'],
      synonyms: { feliz: 'feliz' }, antonym: ['triste', 'triste'],
      examples: [
        x('El perro está ____ cuando me ve.', 'contento', 'O cachorro fica contente quando me vê.'),
        x('Mis tías están muy ____ con la fiesta.', 'contentas', 'Minhas tias estão muito contentes com a festa.'),
        x('No pareces muy ____, Elena.', 'contenta', 'Você não parece muito contente, Elena.'),
      ],
    }),
    s('feo', 'adjective', {
      definition: 'que no nos gusta mirar',
      definitionPt: 'que não gostamos de olhar',
      translationPt: 'feio', english: 'ugly', topics: ['descriptions'],
      antonym: ['bonito', 'bonito'],
      examples: [
        x('El patito ____ era un cisne.', 'feo', 'O patinho feio era um cisne.', 'im'),
        x('Esa corbata es muy ____.', 'fea', 'Essa gravata é muito feia.'),
        x('Los edificios nuevos me parecen ____.', 'feos', 'Os prédios novos me parecem feios.'),
      ],
    }),
    s('normal', 'adjective', {
      definition: 'que es como casi siempre',
      definitionPt: 'que é como quase sempre',
      translationPt: 'normal', english: 'normal', topics: ['descriptions'],
      antonym: ['raro', 'estranho'],
      examples: [
        x('Es ____ estar nervioso antes de la boda.', 'normal', 'É normal ficar nervoso antes do casamento.'),
        x('Fue un día ____ de trabajo.', 'normal', 'Foi um dia normal de trabalho.', 'pp'),
        x('Hoy tenemos nuestros horarios ____.', 'normales', 'Hoje temos nossos horários normais.'),
      ],
    }),
    s('común', 'adjective', {
      definition: 'que se ve en muchos lugares, o que es de varios',
      definitionPt: 'que se vê em muitos lugares, ou que é de vários',
      translationPt: 'comum', english: 'common', topics: ['descriptions'],
      antonym: ['raro', 'raro'],
      examples: [
        x('González es un apellido muy ____.', 'común', 'González é um sobrenome muito comum.'),
        x('Tenemos un amigo en ____.', 'común', 'Temos um amigo em comum.'),
        x('Son errores ____ al hablar.', 'comunes', 'São erros comuns ao falar.'),
      ],
    }),
    s('gordo', 'adjective', {
      definition: 'que pesa mucho',
      definitionPt: 'que pesa muito',
      translationPt: 'gordo', english: 'fat', topics: ['descriptions'],
      antonym: ['delgado', 'magro'],
      examples: [
        x('Mi gato está muy ____.', 'gordo', 'Meu gato está muito gordo.'),
        x('Leo un libro ____ sobre la familia real.', 'gordo', 'Leio um livro grosso sobre a família real.'),
        x('Las palomas de la plaza son ____.', 'gordas', 'Os pombos da praça são gordos.'),
      ],
    }),
    s('general', 'adjective', {
      definition: 'que es de todos o de casi todos',
      definitionPt: 'que é de todos ou de quase todos',
      translationPt: 'geral', english: 'general', topics: ['descriptions'],
      examples: [
        x('Es la opinión ____ del barrio.', 'general', 'É a opinião geral do bairro.'),
        x('El médico habló de su estado ____.', 'general', 'O médico falou do estado geral dele.', 'pp'),
        x('Tengo unas ideas ____ para la fiesta.', 'generales', 'Tenho umas ideias gerais para a festa.'),
      ],
    }),
    s('verdadero', 'adjective', {
      definition: 'que no es mentira ni copia',
      definitionPt: 'que não é mentira nem cópia',
      translationPt: 'verdadeiro', english: 'true, real', topics: ['descriptions'],
      synonyms: { real: 'real' }, antonym: ['falso', 'falso'],
      examples: [
        x('Un amigo ____ te dice la verdad.', 'verdadero', 'Um amigo verdadeiro te diz a verdade.'),
        x('Nadie sabe su ____ edad.', 'verdadera', 'Ninguém sabe a verdadeira idade dela.'),
        x('Son historias ____ de mi familia.', 'verdaderas', 'São histórias verdadeiras da minha família.'),
      ],
    }),
    s('muchacho', 'noun', {
      definition: 'persona joven, más o menos de quince a veinte años',
      definitionPt: 'pessoa jovem, mais ou menos de quinze a vinte anos',
      translationPt: 'rapaz, garoto', english: 'boy, young man', gender: 'm', topics: ['people'],
      synonyms: { chico: 'garoto' },
      examples: [
        x('Un ____ me ayudó con las maletas.', 'muchacho', 'Um rapaz me ajudou com as malas.', 'pp'),
        x('Los ____ juegan al fútbol en la calle.', 'muchachos', 'Os garotos jogam futebol na rua.'),
        x('Ese ____ es el nieto de Rosa.', 'muchacho', 'Esse rapaz é neto da Rosa.'),
      ],
    }),
    s('tío', 'noun', {
      definition: 'hermano de mi padre o de mi madre',
      definitionPt: 'irmão do meu pai ou da minha mãe',
      translationPt: 'tio', english: 'uncle', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ vende empanadas en el mercado.', 'tío', 'Meu tio vende empanadas no mercado.'),
        x('Mis ____ viven en un pueblo del norte.', 'tíos', 'Meus tios moram em uma cidadezinha do norte.'),
        x('El ____ Ernesto siempre cuenta chistes.', 'tío', 'O tio Ernesto sempre conta piadas.'),
      ],
    }),
    s('marido', 'noun', {
      definition: 'hombre con quien una mujer está casada',
      definitionPt: 'homem com quem uma mulher é casada',
      translationPt: 'marido', english: 'husband', gender: 'm', topics: ['people'],
      synonyms: { esposo: 'esposo' },
      examples: [
        x('Mi ____ plancha mejor que yo.', 'marido', 'Meu marido passa roupa melhor do que eu.'),
        x('Los ____ bailaron con las suegras.', 'maridos', 'Os maridos dançaram com as sogras.', 'pp'),
        x('¿A qué se dedica su ____?', 'marido', 'O que o seu marido faz?'),
      ],
    }),
    s('bebé', 'noun', {
      definition: 'niño que tiene muy pocos meses',
      definitionPt: 'criança que tem muito poucos meses',
      translationPt: 'bebê', english: 'baby', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ nació el martes.', 'bebé', 'O bebê nasceu na terça.', 'pp'),
        x('Los ____ duermen casi todo el día.', 'bebés', 'Os bebês dormem quase o dia todo.'),
        x('Mi cuñada espera un ____.', 'bebé', 'Minha cunhada está esperando um bebê.'),
      ],
    }),
    s('pareja', 'noun', {
      definition: 'dos personas que se quieren; también, cada una de ellas',
      definitionPt: 'duas pessoas que se amam; também, cada uma delas',
      translationPt: 'casal; par; companheiro', english: 'couple; partner', gender: 'f', topics: ['people'],
      examples: [
        x('Una ____ baila tango en la plaza.', 'pareja', 'Um casal dança tango na praça.'),
        x('Mi ____ trabaja de noche.', 'pareja', 'Meu companheiro trabalha à noite.'),
        x('Hay muchas ____ junto al río.', 'parejas', 'Tem muitos casais perto do rio.'),
      ],
    }),
    s('primo', 'noun', {
      definition: 'hijo de mi tío o de mi tía',
      definitionPt: 'filho do meu tio ou da minha tia',
      translationPt: 'primo', english: 'cousin', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ y yo tenemos la misma edad.', 'primo', 'Meu primo e eu temos a mesma idade.'),
        x('Tengo diecisiete ____.', 'primos', 'Tenho dezessete primos.'),
        x('De niño, mi ____ era mi mejor amigo.', 'primo', 'Quando criança, meu primo era o meu melhor amigo.', 'im'),
      ],
    }),
    s('nieto', 'noun', {
      definition: 'hijo de mi hijo o de mi hija',
      definitionPt: 'filho do meu filho ou da minha filha',
      translationPt: 'neto', english: 'grandson', gender: 'm', topics: ['people'],
      antonym: ['abuelo', 'avô'],
      examples: [
        x('Doña Pilar tiene nueve ____.', 'nietos', 'Dona Pilar tem nove netos.'),
        x('Mi ____ mayor ya va a la universidad.', 'nieto', 'Meu neto mais velho já vai à universidade.'),
        x('El ____ le enseña a usar el teléfono.', 'nieto', 'O neto a ensina a usar o telefone.'),
      ],
    }),
    s('boda', 'noun', {
      definition: 'fiesta en la que dos personas se casan',
      definitionPt: 'festa em que duas pessoas se casam',
      translationPt: 'casamento (festa)', english: 'wedding', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ fue en un jardín.', 'boda', 'O casamento foi em um jardim.', 'pp'),
        x('Este año tengo cuatro ____.', 'bodas', 'Este ano tenho quatro casamentos.'),
        x('Mi tía lloró en mi ____.', 'boda', 'Minha tia chorou no meu casamento.', 'pp'),
      ],
    }),
    s('edad', 'noun', {
      definition: 'número de años que tiene una persona',
      definitionPt: 'número de anos que uma pessoa tem',
      translationPt: 'idade', english: 'age', gender: 'f', topics: ['people', 'time'],
      examples: [
        x('¿Qué ____ tiene tu hijo?', 'edad', 'Que idade tem o seu filho?'),
        x('A mi ____ ya no salgo de noche.', 'edad', 'Na minha idade já não saio à noite.'),
        x('Hay niños de todas las ____.', 'edades', 'Tem crianças de todas as idades.'),
      ],
    }),
    s('cumpleaños', 'noun', {
      definition: 'día en que recordamos cuándo nació alguien',
      definitionPt: 'dia em que lembramos quando alguém nasceu',
      translationPt: 'aniversário', english: 'birthday', gender: 'm', topics: ['time', 'people'],
      examples: [
        x('¡Feliz ____, Martina!', 'cumpleaños', 'Feliz aniversário, Martina!'),
        x('Mi ____ es el tres de julio.', 'cumpleaños', 'Meu aniversário é em três de julho.'),
        x('Le regalé una bufanda por su ____.', 'cumpleaños', 'Dei um cachecol de presente de aniversário para ele.', 'pp'),
      ],
    }),
    s('bandera', 'noun', {
      definition: 'tela de colores que representa a un país',
      definitionPt: 'pano colorido que representa um país',
      translationPt: 'bandeira', english: 'flag', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ argentina es azul y blanca.', 'bandera', 'A bandeira argentina é azul e branca.'),
        x('Los niños llevan ____ de papel.', 'banderas', 'As crianças levam bandeiras de papel.'),
        x('Manuel Belgrano creó la ____ en 1812.', 'bandera', 'Manuel Belgrano criou a bandeira em 1812.', 'pp'),
      ],
    }),
    s('plan', 'noun', {
      definition: 'lo que pensamos hacer',
      definitionPt: 'o que pensamos em fazer',
      translationPt: 'plano, programa', english: 'plan', gender: 'm', topics: ['time'],
      examples: [
        x('¿Tienes ____ para el sábado?', 'planes', 'Você tem planos para o sábado?'),
        x('El ____ es salir a las siete.', 'plan', 'O plano é sair às sete.'),
        x('Me gusta tu ____, pero no tengo dinero.', 'plan', 'Gosto do seu plano, mas não tenho dinheiro.'),
      ],
    }),
    s('cita', 'noun', {
      definition: 'hora que acordamos para ver a alguien',
      definitionPt: 'hora que combinamos para ver alguém',
      translationPt: 'encontro; consulta marcada', english: 'appointment; date', gender: 'f', topics: ['time', 'people'],
      examples: [
        x('Tengo ____ con el dentista a las diez.', 'cita', 'Tenho hora com o dentista às dez.'),
        x('Su primera ____ fue en una heladería.', 'cita', 'O primeiro encontro deles foi em uma sorveteria.', 'pp'),
        x('Mi jefe tiene tres ____ hoy.', 'citas', 'Meu chefe tem três compromissos hoje.'),
      ],
    }),
    s('clase', 'noun', {
      definition: 'hora en que un profesor enseña; también, tipo de cosa',
      definitionPt: 'hora em que um professor ensina; também, tipo de coisa',
      translationPt: 'aula; tipo', english: 'class; kind', gender: 'f', topics: ['work', 'time'],
      synonyms: { tipo: 'tipo' },
      examples: [
        x('La ____ de tango es los jueves.', 'clase', 'A aula de tango é às quintas.'),
        x('Doy ____ de guitarra a niños.', 'clases', 'Dou aulas de violão para crianças.'),
        x('¿Qué ____ de música te gusta?', 'clase', 'Que tipo de música você gosta?'),
      ],
    }),
    s('profesor', 'noun', {
      definition: 'persona que enseña en un colegio o una universidad',
      definitionPt: 'pessoa que ensina em um colégio ou uma universidade',
      translationPt: 'professor', english: 'teacher, professor', gender: 'm', topics: ['work', 'people'],
      synonyms: { maestro: 'professor' },
      examples: [
        x('El ____ de historia es muy divertido.', 'profesor', 'O professor de história é muito divertido.'),
        x('Mis ____ me ayudaron mucho.', 'profesores', 'Meus professores me ajudaram muito.', 'pp'),
        x('Mi padre era ____ de música.', 'profesor', 'Meu pai era professor de música.', 'im'),
      ],
    }),
    s('compañero', 'noun', {
      definition: 'persona que estudia, trabaja o vive con nosotros',
      definitionPt: 'pessoa que estuda, trabalha ou mora conosco',
      translationPt: 'colega, companheiro', english: 'classmate, coworker', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Mi ____ de piso ronca.', 'compañero', 'Meu colega de apartamento ronca.'),
        x('Como con mis ____ de trabajo.', 'compañeros', 'Almoço com meus colegas de trabalho.'),
        x('Fuimos ____ de clase en 1998.', 'compañeros', 'Fomos colegas de turma em 1998.', 'pp'),
      ],
    }),
    s('costumbre', 'noun', {
      definition: 'lo que una persona o un pueblo hace siempre',
      definitionPt: 'o que uma pessoa ou um povo faz sempre',
      translationPt: 'costume', english: 'custom, habit', gender: 'f', topics: ['people', 'time'],
      synonyms: { hábito: 'hábito' },
      examples: [
        x('Tomar mate es una ____ argentina.', 'costumbre', 'Tomar mate é um costume argentino.'),
        x('Mi abuelo tiene ____ extrañas.', 'costumbres', 'Meu avô tem costumes estranhos.'),
        x('Me levanto temprano por ____.', 'costumbre', 'Eu me levanto cedo por costume.'),
      ],
    }),
    s('beso', 'noun', {
      definition: 'lo que damos con los labios a alguien que queremos',
      definitionPt: 'o que damos com os lábios a alguém de quem gostamos',
      translationPt: 'beijo', english: 'kiss', gender: 'm', topics: ['people', 'feelings'],
      examples: [
        x('Aquí saludamos con un ____ en la mejilla.', 'beso', 'Aqui cumprimentamos com um beijo no rosto.'),
        x('La abuela me llena de ____.', 'besos', 'A vovó me enche de beijos.'),
        x('Le dio un ____ y se fue.', 'beso', 'Deu um beijo nele e foi embora.', 'pp'),
      ],
    }),
  ],
}
