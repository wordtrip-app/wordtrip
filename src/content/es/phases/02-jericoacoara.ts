import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 2: Jericoacoara. The little words that hold every sentence (de, a, en, que, por, para…), the
// first possessives and the beach.

const s = spanishSense('A1')

export const phase02: Phase = {
  id: 'es:a1:02',
  number: 2,
  cefr: 'A1',
  city: 'Jericoacoara',
  region: 'CE',
  arrival: 'O motorhome atola na areia e ninguém reclama: em Jericoacoara, as ruas são de areia mesmo. Hoje você aprende as palavrinhas que seguram qualquer frase, com os pés no mar.',
  senses: [
    // Verbs
    s('creer', 'verb', {
      definition: 'tener una opinión o pensar que algo es verdad',
      definitionPt: 'ter uma opinião ou pensar que algo é verdade',
      translationPt: 'acreditar, achar', english: 'to believe, to think', topics: ['communication'],
      antonym: ['dudar', 'duvidar'],
      examples: [
        x('Yo ____ que va a llover.', 'creo', 'Eu acho que vai chover.'),
        x('Mis sobrinos todavía ____ en los fantasmas.', 'creen', 'Meus sobrinhos ainda acreditam em fantasmas.'),
        x('¿Tú ____ esa historia tan rara?', 'crees', 'Você acredita nessa história tão estranha?'),
      ],
    }),
    s('pasar', 'verb', {
      definition: 'ir de un lado a otro; también, ocurrir',
      definitionPt: 'ir de um lado para outro; também, acontecer',
      translationPt: 'passar; acontecer', english: 'to pass; to happen', topics: ['actions'],
      synonyms: { ocurrir: 'acontecer' },
      examples: [
        x('El autobús ____ por mi calle a las siete.', 'pasa', 'O ônibus passa pela minha rua às sete.'),
        x('¿Qué ____? ¿Por qué lloras?', 'pasa', 'O que está acontecendo? Por que você está chorando?'),
        x('Muchos camiones ____ por este puente.', 'pasan', 'Muitos caminhões passam por esta ponte.'),
      ],
    }),
    s('dejar', 'verb', {
      definition: 'poner algo en un lugar e irse sin ello; también, permitir',
      definitionPt: 'pôr algo em um lugar e ir embora sem ele; também, permitir',
      translationPt: 'deixar', english: 'to leave; to let', topics: ['actions'],
      synonyms: { permitir: 'permitir' },
      examples: [
        x('Yo siempre ____ las llaves en la cocina.', 'dejo', 'Eu sempre deixo as chaves na cozinha.'),
        x('Mi madre no me ____ salir de noche.', 'deja', 'Minha mãe não me deixa sair à noite.'),
        x('Los turistas ____ las maletas en el hotel.', 'dejan', 'Os turistas deixam as malas no hotel.'),
      ],
    }),
    s('mirar', 'verb', {
      definition: 'poner los ojos en algo con atención',
      definitionPt: 'pôr os olhos em algo com atenção',
      translationPt: 'olhar', english: 'to look at, to watch', topics: ['actions'],
      synonyms: { observar: 'observar' },
      examples: [
        x('El gato ____ los pájaros por la ventana.', 'mira', 'O gato olha os pássaros pela janela.'),
        x('Yo ____ el mapa antes de salir.', 'miro', 'Eu olho o mapa antes de sair.'),
        x('¡____ qué luna tan enorme!', 'Mira', 'Olha que lua enorme!', 'i'),
      ],
    }),
    s('pensar', 'verb', {
      definition: 'usar la mente para formar ideas',
      definitionPt: 'usar a mente para formar ideias',
      translationPt: 'pensar', english: 'to think', topics: ['actions'],
      synonyms: { reflexionar: 'refletir' },
      examples: [
        x('Yo ____ en ti todos los días.', 'pienso', 'Eu penso em você todos os dias.'),
        x('¿Qué ____ tú de mi nuevo peinado?', 'piensas', 'O que você pensa do meu novo penteado?'),
        x('Tienes que ____ antes de hablar.', 'pensar', 'Você tem que pensar antes de falar.', 'inf'),
      ],
    }),
    s('esperar', 'verb', {
      definition: 'quedarse en un lugar hasta que llega alguien o algo; también, desear',
      definitionPt: 'ficar em um lugar até que chegue alguém ou algo; também, desejar',
      translationPt: 'esperar', english: 'to wait; to hope', topics: ['actions'],
      synonyms: { aguardar: 'aguardar' },
      examples: [
        x('Nosotros ____ el barco en la orilla.', 'esperamos', 'Nós esperamos o barco na beira.'),
        x('Tu taxi ____ en la puerta.', 'espera', 'Seu táxi espera na porta.'),
        x('Yo ____ verte pronto.', 'espero', 'Eu espero ver você em breve.'),
      ],
    }),
    s('necesitar', 'verb', {
      definition: 'no poder estar sin algo',
      definitionPt: 'não poder ficar sem algo',
      translationPt: 'precisar', english: 'to need', topics: ['actions'],
      examples: [
        x('Yo ____ una toalla seca.', 'necesito', 'Eu preciso de uma toalha seca.'),
        x('Las plantas ____ luz.', 'necesitan', 'As plantas precisam de luz.'),
        x('¿Usted ____ ayuda con las maletas?', 'necesita', 'O senhor precisa de ajuda com as malas?'),
      ],
    }),
    s('llevar', 'verb', {
      definition: 'mover algo o a alguien de aquí a otro lugar; también, tener ropa puesta',
      definitionPt: 'mover algo ou alguém daqui para outro lugar; também, estar vestindo uma roupa',
      translationPt: 'levar; usar (roupa)', english: 'to take, to carry; to wear', topics: ['actions', 'clothes'],
      antonym: ['traer', 'trazer'],
      examples: [
        x('El taxista nos ____ al aeropuerto.', 'lleva', 'O taxista nos leva ao aeroporto.'),
        x('Yo ____ un paraguas en el bolso.', 'llevo', 'Eu levo um guarda-chuva na bolsa.'),
        x('Las niñas ____ vestidos amarillos.', 'llevan', 'As meninas estão usando vestidos amarelos.'),
      ],
    }),
    s('encontrar', 'verb', {
      definition: 'ver o descubrir algo que buscamos',
      definitionPt: 'ver ou descobrir algo que procuramos',
      translationPt: 'encontrar, achar', english: 'to find', topics: ['actions'],
      synonyms: { hallar: 'achar' }, antonym: ['perder', 'perder'],
      examples: [
        x('Yo no ____ mis gafas de sol.', 'encuentro', 'Eu não encontro os meus óculos de sol.'),
        x('Los niños siempre ____ conchas en la arena.', 'encuentran', 'As crianças sempre encontram conchas na areia.'),
        x('Es difícil ____ un hotel barato en enero.', 'encontrar', 'É difícil encontrar um hotel barato em janeiro.', 'inf'),
      ],
    }),
    s('salir', 'verb', {
      definition: 'ir de dentro hacia fuera; también, irse de un lugar',
      definitionPt: 'ir de dentro para fora; também, ir embora de um lugar',
      translationPt: 'sair', english: 'to go out, to leave', topics: ['actions', 'transport'],
      antonym: ['entrar', 'entrar'],
      examples: [
        x('Yo ____ de casa a las ocho.', 'salgo', 'Eu saio de casa às oito.'),
        x('El primer barco ____ muy temprano.', 'sale', 'O primeiro barco sai muito cedo.'),
        x('Esta noche no quiero ____.', 'salir', 'Esta noite não quero sair.', 'inf'),
      ],
    }),
    s('gustar', 'verb', {
      definition: 'parecer agradable a alguien',
      definitionPt: 'parecer agradável a alguém',
      translationPt: 'gostar (de), agradar', english: 'to like', topics: ['feelings'],
      synonyms: { agradar: 'agradar' },
      examples: [
        x('Me ____ el café con canela.', 'gusta', 'Eu gosto de café com canela.'),
        x('A mi hijo no le ____ las verduras.', 'gustan', 'Meu filho não gosta de verduras.'),
        x('¿Te ____ bailar?', 'gusta', 'Você gosta de dançar?'),
      ],
    }),
    s('conocer', 'verb', {
      definition: 'haber visto antes a una persona o un lugar; también, ver a alguien por primera vez',
      definitionPt: 'ter visto antes uma pessoa ou um lugar; também, ver alguém pela primeira vez',
      translationPt: 'conhecer', english: 'to know; to meet', topics: ['people', 'places'],
      examples: [
        x('Yo ____ un restaurante muy bueno en el centro.', 'conozco', 'Eu conheço um restaurante muito bom no centro.'),
        x('¿Ustedes ____ a mi hermano Raúl?', 'conocen', 'Vocês conhecem o meu irmão Raúl?'),
        x('Quiero ____ toda América.', 'conocer', 'Quero conhecer toda a América.', 'inf'),
      ],
    }),
    s('tomar', 'verb', {
      definition: 'beber algo; también, subir a un transporte o agarrar con la mano',
      definitionPt: 'beber algo; também, subir em um transporte ou pegar com a mão',
      translationPt: 'tomar, beber; pegar', english: 'to drink; to take', topics: ['food', 'transport'],
      synonyms: { beber: 'beber' },
      examples: [
        x('Mi abuelo ____ mate todas las tardes.', 'toma', 'Meu avô toma mate todas as tardes.'),
        x('Yo ____ el metro para ir al trabajo.', 'tomo', 'Eu pego o metrô para ir ao trabalho.'),
        x('Vamos a ____ un helado en la plaza.', 'tomar', 'Vamos tomar um sorvete na praça.', 'inf'),
      ],
    }),
    // Pronouns
    s('él', 'pronoun', {
      definition: 'el hombre o el niño del que hablamos',
      definitionPt: 'o homem ou o menino de quem falamos',
      translationPt: 'ele', english: 'he, him', topics: ['people'],
      antonym: ['ella', 'ela'],
      examples: [
        x('Ella es médica y ____ es enfermero.', 'él', 'Ela é médica e ele é enfermeiro.', 'p', { wrong: ['yo', 'tú', 'nosotros'] }),
        x('Pregunta por Tomás: ____ sabe la respuesta.', 'él', 'Pergunte pelo Tomás: ele sabe a resposta.', 'p', { wrong: ['yo', 'tú', 'ella'] }),
        x('Este regalo es para ____, para mi abuelo.', 'él', 'Este presente é para ele, para o meu avô.', 'p', { wrong: ['yo', 'ella', 'muy'] }),
      ],
    }),
    s('ella', 'pronoun', {
      definition: 'la mujer o la niña de la que hablamos',
      definitionPt: 'a mulher ou a menina de quem falamos',
      translationPt: 'ela', english: 'she, her', topics: ['people'],
      antonym: ['él', 'ele'],
      examples: [
        x('Marcos duerme y ____ lee una revista.', 'ella', 'O Marcos dorme e ela lê uma revista.', 'p', { wrong: ['yo', 'tú', 'nosotros'] }),
        x('Mi tía es dentista; ____ trabaja en un hospital.', 'ella', 'Minha tia é dentista; ela trabalha em um hospital.', 'p', { wrong: ['él', 'yo', 'nosotros'] }),
        x('Voy a la feria con ____, con Julia.', 'ella', 'Vou à feira com ela, com a Julia.', 'p', { wrong: ['yo', 'él', 'tú'] }),
      ],
    }),
    s('nosotros', 'pronoun', {
      definition: 'yo y otra persona, o yo y otras personas',
      definitionPt: 'eu e outra pessoa, ou eu e outras pessoas',
      translationPt: 'nós', english: 'we, us', topics: ['people'],
      examples: [
        x('Ellos van en avión y ____ vamos en motorhome.', 'nosotros', 'Eles vão de avião e nós vamos de motorhome.', 'p', { wrong: ['yo', 'ella', 'usted'] }),
        x('____ somos de Fortaleza.', 'Nosotros', 'Nós somos de Fortaleza.', 'p', { wrong: ['Yo', 'Él', 'Tú'] }),
        x('¿Quieres cenar con ____ esta noche?', 'nosotros', 'Quer jantar com a gente esta noite?', 'p', { wrong: ['yo', 'tú', 'muy'] }),
      ],
    }),
    s('qué', 'pronoun', {
      definition: 'palabra para preguntar por una cosa o una acción',
      definitionPt: 'palavra para perguntar por uma coisa ou uma ação',
      translationPt: 'que, o que', english: 'what', topics: ['communication'],
      examples: [
        x('¿____ quieres para desayunar?', 'Qué', 'O que você quer no café da manhã?', 'p', { wrong: ['Quién', 'Dónde', 'Cuándo'] }),
        x('¿A ____ hora sale el barco?', 'qué', 'A que horas sai o barco?', 'p', { wrong: ['quién', 'dónde', 'cómo'] }),
        x('No sé ____ hacer con tantos mangos.', 'qué', 'Não sei o que fazer com tantas mangas.', 'p', { wrong: ['quién', 'muy', 'pero'] }),
      ],
    }),
    s('quién', 'pronoun', {
      definition: 'palabra para preguntar por una persona',
      definitionPt: 'palavra para perguntar por uma pessoa',
      translationPt: 'quem', english: 'who', topics: ['people', 'communication'],
      examples: [
        x('¿____ es la señora del sombrero rojo?', 'Quién', 'Quem é a senhora do chapéu vermelho?', 'p', { wrong: ['Qué', 'Dónde', 'Cuándo'] }),
        x('¿Con ____ vives?', 'quién', 'Com quem você mora?', 'p', { wrong: ['cuándo', 'dónde', 'cómo'] }),
        x('No sé ____ tiene las llaves.', 'quién', 'Não sei quem está com as chaves.', 'p', { wrong: ['cuándo', 'dónde', 'cómo'] }),
      ],
    }),
    // Prepositions and conjunctions
    s('de', 'preposition', {
      definition: 'indica origen, dueño o material',
      definitionPt: 'indica origem, dono ou material',
      translationPt: 'de', english: 'of, from', topics: ['communication'],
      examples: [
        x('Esta es la bicicleta ____ Camila.', 'de', 'Esta é a bicicleta da Camila.', 'p', { wrong: ['a', 'en', 'con'] }),
        x('Somos ____ un pueblo muy pequeño.', 'de', 'Somos de um povoado muito pequeno.', 'p', { wrong: ['a', 'con', 'para'] }),
        x('Compro una mesa ____ madera.', 'de', 'Compro uma mesa de madeira.', 'p', { wrong: ['a', 'que', 'por'] }),
      ],
    }),
    s('a', 'preposition', {
      definition: 'indica el lugar adonde vamos o la persona que recibe la acción',
      definitionPt: 'indica o lugar aonde vamos ou a pessoa que recebe a ação',
      translationPt: 'a, para', english: 'to', topics: ['communication', 'places'],
      examples: [
        x('Los domingos vamos ____ la playa.', 'a', 'Aos domingos vamos à praia.', 'p', { wrong: ['de', 'en', 'con'] }),
        x('Veo ____ tu hermana en la parada.', 'a', 'Vejo a sua irmã no ponto de ônibus.', 'p', { wrong: ['de', 'en', 'por'] }),
        x('Mañana voy ____ nadar.', 'a', 'Amanhã vou nadar.', 'p', { wrong: ['de', 'en', 'que'] }),
      ],
    }),
    s('en', 'preposition', {
      definition: 'indica el lugar donde está algo, el momento o el transporte',
      definitionPt: 'indica o lugar onde está algo, o momento ou o transporte',
      translationPt: 'em, no, na', english: 'in, on, at', topics: ['places', 'time'],
      examples: [
        x('El perro duerme ____ el sofá.', 'en', 'O cachorro dorme no sofá.', 'p', { wrong: ['a', 'de', 'que'] }),
        x('Mi cumpleaños es ____ octubre.', 'en', 'Meu aniversário é em outubro.', 'p', { wrong: ['a', 'con', 'que'] }),
        x('Viajamos ____ tren por la costa.', 'en', 'Viajamos de trem pela costa.', 'p', { wrong: ['a', 'de', 'que'] }),
      ],
    }),
    s('por', 'preposition', {
      definition: 'indica la causa, el camino o el cambio de una cosa y otra',
      definitionPt: 'indica a causa, o caminho ou a troca de uma coisa por outra',
      translationPt: 'por', english: 'for, because of, through', topics: ['communication'],
      examples: [
        x('Gracias ____ tu ayuda.', 'por', 'Obrigado pela sua ajuda.', 'p', { wrong: ['para', 'a', 'en'] }),
        x('El tren pasa ____ un túnel muy largo.', 'por', 'O trem passa por um túnel muito longo.', 'p', { wrong: ['para', 'que', 'sin'] }),
        x('Compro este collar ____ diez pesos.', 'por', 'Compro este colar por dez pesos.', 'p', { wrong: ['para', 'a', 'que'] }),
      ],
    }),
    s('para', 'preposition', {
      definition: 'indica el objetivo o la persona que recibe algo',
      definitionPt: 'indica o objetivo ou a pessoa que recebe algo',
      translationPt: 'para', english: 'for, in order to', topics: ['communication'],
      examples: [
        x('Estas flores son ____ mi mamá.', 'para', 'Estas flores são para a minha mãe.', 'p', { wrong: ['por', 'en', 'que'] }),
        x('Estudio ____ ser piloto.', 'para', 'Estudo para ser piloto.', 'p', { wrong: ['por', 'en', 'que'] }),
        x('Necesito un cuchillo ____ cortar el queso.', 'para', 'Preciso de uma faca para cortar o queijo.', 'p', { wrong: ['por', 'a', 'en'] }),
      ],
    }),
    s('que', 'conjunction', {
      definition: 'une una idea principal con otra para completarla',
      definitionPt: 'une uma ideia principal a outra para completá-la',
      translationPt: 'que', english: 'that', topics: ['communication'],
      examples: [
        x('Creo ____ el museo cierra los lunes.', 'que', 'Acho que o museu fecha às segundas.', 'p', { wrong: ['de', 'pero', 'por'] }),
        x('Mi hermano dice ____ tiene hambre.', 'que', 'Meu irmão diz que está com fome.', 'p', { wrong: ['de', 'pero', 'para'] }),
        x('Hoy hace más calor ____ ayer.', 'que', 'Hoje faz mais calor que ontem.', 'p', { wrong: ['de', 'pero', 'con'] }),
      ],
    }),
    s('si', 'conjunction', {
      definition: 'indica una condición',
      definitionPt: 'indica uma condição',
      translationPt: 'se', english: 'if', topics: ['communication'],
      examples: [
        x('____ llueve, nos quedamos en casa.', 'Si', 'Se chover, ficamos em casa.', 'p', { wrong: ['Pero', 'Que', 'Para'] }),
        x('Te llamo ____ tengo tiempo.', 'si', 'Eu ligo para você se tiver tempo.', 'p', { wrong: ['pero', 'que', 'con'] }),
        x('¿Sabes ____ hay un banco cerca?', 'si', 'Você sabe se tem um banco perto?', 'p', { wrong: ['pero', 'de', 'para'] }),
      ],
    }),
    s('como', 'conjunction', {
      definition: 'palabra que compara dos cosas parecidas',
      definitionPt: 'palavra que compara duas coisas parecidas',
      translationPt: 'como', english: 'like, as', topics: ['communication', 'descriptions'],
      examples: [
        x('Mi hija nada ____ un pez.', 'como', 'Minha filha nada como um peixe.', 'p', { wrong: ['pero', 'que', 'porque'] }),
        x('Quiero unos zapatos ____ los tuyos.', 'como', 'Quero uns sapatos como os seus.', 'p', { wrong: ['pero', 'si', 'porque'] }),
        x('Tu perro es blanco ____ la nieve.', 'como', 'Seu cachorro é branco como a neve.', 'p', { wrong: ['pero', 'si', 'porque'] }),
      ],
    }),
    s('o', 'conjunction', {
      definition: 'palabra que presenta dos opciones',
      definitionPt: 'palavra que apresenta duas opções',
      translationPt: 'ou', english: 'or', topics: ['communication'],
      examples: [
        x('¿Prefieres té ____ café?', 'o', 'Você prefere chá ou café?', 'p', { wrong: ['de', 'pero', 'que'] }),
        x('¿El hotel está cerca ____ lejos?', 'o', 'O hotel fica perto ou longe?', 'p', { wrong: ['y', 'de', 'porque'] }),
        x('Podemos ir hoy ____ mañana, tú decides.', 'o', 'Podemos ir hoje ou amanhã, você decide.', 'p', { wrong: ['de', 'pero', 'porque'] }),
      ],
    }),
    // Adverbs
    s('no', 'adverb', {
      definition: 'palabra para negar',
      definitionPt: 'palavra para negar',
      translationPt: 'não', english: 'no, not', topics: ['communication'],
      antonym: ['sí', 'sim'],
      examples: [
        x('____ quiero azúcar, gracias.', 'No', 'Não quero açúcar, obrigado.', 'p', { wrong: ['Sin', 'Nada', 'Qué'] }),
        x('—¿Tienes frío? —____, estoy bien.', 'No', '— Está com frio? — Não, estou bem.', 'p', { wrong: ['Sí', 'Muy', 'Sin'] }),
        x('El ascensor ____ funciona; sube por la escalera.', 'no', 'O elevador não funciona; suba pela escada.', 'p', { wrong: ['sí', 'nada', 'sin'] }),
      ],
    }),
    s('sí', 'adverb', {
      definition: 'palabra para responder que algo es verdad o que lo aceptamos',
      definitionPt: 'palavra para responder que algo é verdade ou que o aceitamos',
      translationPt: 'sim', english: 'yes', topics: ['communication'],
      antonym: ['no', 'não'],
      examples: [
        x('—¿Eres brasileña? —____, de Recife.', 'Sí', '— Você é brasileira? — Sim, de Recife.', 'p', { wrong: ['No', 'Si', 'Muy'] }),
        x('—¿Quieres casarte conmigo? —¡____, quiero!', 'Sí', '— Quer se casar comigo? — Sim, quero!', 'p', { wrong: ['No', 'Si', 'Qué'] }),
        x('Creo que ____: la tienda abre hoy.', 'sí', 'Acho que sim: a loja abre hoje.', 'p', { wrong: ['no', 'si', 'muy'] }),
      ],
    }),
    s('ya', 'adverb', {
      definition: 'indica que algo está hecho o que ocurre en este momento',
      definitionPt: 'indica que algo está feito ou que acontece neste momento',
      translationPt: 'já', english: 'already, now', topics: ['time'],
      antonym: ['todavía no', 'ainda não'],
      examples: [
        x('La cena ____ está lista.', 'ya', 'O jantar já está pronto.', 'p', { wrong: ['muy', 'más', 'mucho'] }),
        x('Son las diez y ____ tengo sueño.', 'ya', 'São dez horas e já estou com sono.', 'p', { wrong: ['muy', 'más', 'que'] }),
        x('Mi abuela tiene ochenta años y ____ no trabaja.', 'ya', 'Minha avó tem oitenta anos e já não trabalha.', 'p', { wrong: ['muy', 'más', 'que'] }),
      ],
    }),
    s('cómo', 'adverb', {
      definition: 'palabra para preguntar de qué manera es o se hace algo',
      definitionPt: 'palavra para perguntar de que maneira é ou se faz algo',
      translationPt: 'como', english: 'how', topics: ['communication', 'greetings'],
      examples: [
        x('Hola, Marta, ¿____ estás?', 'cómo', 'Oi, Marta, como você está?', 'p', { wrong: ['qué', 'quién', 'cuándo'] }),
        x('¿____ se escribe tu apellido?', 'Cómo', 'Como se escreve o seu sobrenome?', 'p', { wrong: ['Quién', 'Dónde', 'Cuál'] }),
        x('No entiendo ____ funciona esta máquina.', 'cómo', 'Não entendo como funciona esta máquina.', 'p', { wrong: ['qué', 'quién', 'muy'] }),
      ],
    }),
    s('cuándo', 'adverb', {
      definition: 'palabra para preguntar por un momento',
      definitionPt: 'palavra para perguntar por um momento',
      translationPt: 'quando', english: 'when', topics: ['time'],
      examples: [
        x('¿____ es tu cumpleaños?', 'Cuándo', 'Quando é o seu aniversário?', 'p', { wrong: ['Quién', 'Dónde', 'Muy'] }),
        x('¿Desde ____ vives aquí?', 'cuándo', 'Desde quando você mora aqui?', 'p', { wrong: ['quién', 'cómo', 'qué'] }),
        x('No sé ____ vuelve el jefe, quizás el viernes.', 'cuándo', 'Não sei quando o chefe volta, talvez na sexta.', 'p', { wrong: ['quién', 'qué', 'muy'] }),
      ],
    }),
    // Adjectives (and the words that point and own)
    s('este', 'adjective', {
      definition: 'indica algo que está cerca de la persona que habla',
      definitionPt: 'indica algo que está perto da pessoa que fala',
      translationPt: 'este, esse', english: 'this', topics: ['places'],
      examples: [
        x('____ libro es mío; ese es tuyo.', 'Este', 'Este livro é meu; esse é seu.', 'p', { wrong: ['Esta', 'Estos', 'Estas'] }),
        x('____ sopa está fría.', 'Esta', 'Esta sopa está fria.', 'p', { wrong: ['Este', 'Estos', 'Estas'] }),
        x('____ zapatos me quedan grandes.', 'Estos', 'Estes sapatos ficam grandes em mim.', 'p', { wrong: ['Este', 'Esta', 'Estas'] }),
      ],
    }),
    s('mi', 'adjective', {
      definition: 'de la persona que habla',
      definitionPt: 'da pessoa que fala',
      translationPt: 'meu, minha', english: 'my', topics: ['family', 'people'],
      examples: [
        x('Yo vivo aquí: esta es ____ casa.', 'mi', 'Eu moro aqui: esta é a minha casa.', 'p', { wrong: ['mis', 'tu', 'su'] }),
        x('Quiero mucho a ____ padres.', 'mis', 'Gosto muito dos meus pais.', 'p', { wrong: ['mi', 'tu', 'su'] }),
        x('Soy Pedro y ____ perro se llama Lobo.', 'mi', 'Sou o Pedro e o meu cachorro se chama Lobo.', 'p', { wrong: ['mis', 'yo', 'tus'] }),
      ],
    }),
    s('tu', 'adjective', {
      definition: 'de la persona que escucha, cuando es un amigo',
      definitionPt: 'da pessoa que escuta, quando é um amigo',
      translationPt: 'seu, sua (de você); teu', english: 'your', topics: ['people'],
      examples: [
        x('¿Me das ____ número de teléfono, amigo?', 'tu', 'Você me dá o seu número de telefone, amigo?', 'p', { wrong: ['tus', 'mi', 'tú'] }),
        x('Oye, Luis, ____ camisa está al revés.', 'tu', 'Ei, Luis, sua camisa está do avesso.', 'p', { wrong: ['tus', 'mi', 'tú'] }),
        x('Lávate ____ manos antes de cenar.', 'tus', 'Lave as suas mãos antes de jantar.', 'i', { wrong: ['tu', 'mis', 'tú'] }),
      ],
    }),
    s('su', 'adjective', {
      definition: 'de él, de ella, de ellos o de usted',
      definitionPt: 'dele, dela, deles ou do senhor',
      translationPt: 'dele, dela, deles; seu (formal)', english: 'his, her, their, your', topics: ['people'],
      examples: [
        x('Elena busca ____ pasaporte en el bolso.', 'su', 'A Elena procura o passaporte dela na bolsa.', 'p', { wrong: ['sus', 'mi', 'tu'] }),
        x('El pescador vende ____ peces en el mercado.', 'sus', 'O pescador vende os peixes dele no mercado.', 'p', { wrong: ['su', 'mi', 'tu'] }),
        x('Señora, aquí tiene ____ café.', 'su', 'Senhora, aqui está o seu café.', 'p', { wrong: ['sus', 'tu', 'mi'] }),
      ],
    }),
    s('todo', 'adjective', {
      definition: 'completo, sin dejar nada fuera',
      definitionPt: 'completo, sem deixar nada de fora',
      translationPt: 'todo, tudo', english: 'all, every', topics: ['descriptions'],
      antonym: ['ninguno', 'nenhum'],
      examples: [
        x('Trabajo ____ el día en una farmacia.', 'todo', 'Trabalho o dia todo em uma farmácia.', 'p', { wrong: ['toda', 'todos', 'todas'] }),
        x('____ mis primas viven en Chile.', 'Todas', 'Todas as minhas primas moram no Chile.', 'p', { wrong: ['Todo', 'Toda', 'Todos'] }),
        x('____ los barcos tienen un nombre.', 'Todos', 'Todos os barcos têm um nome.', 'p', { wrong: ['Todo', 'Toda', 'Todas'] }),
      ],
    }),
    s('bonito', 'adjective', {
      definition: 'agradable de ver',
      definitionPt: 'agradável de ver',
      translationPt: 'bonito', english: 'pretty, nice', topics: ['descriptions'],
      synonyms: { lindo: 'lindo' }, antonym: ['feo', 'feio'],
      examples: [
        x('Tu vestido es muy ____.', 'bonito', 'Seu vestido é muito bonito.'),
        x('¡Qué casa tan ____!', 'bonita', 'Que casa mais bonita!'),
        x('Desde aquí se ven unas vistas muy ____.', 'bonitas', 'Daqui se veem umas vistas muito bonitas.'),
      ],
    }),
    // Nouns
    s('vez', 'noun', {
      definition: 'momento en que ocurre algo que se puede repetir',
      definitionPt: 'momento em que acontece algo que pode se repetir',
      translationPt: 'vez', english: 'time, occasion', gender: 'f', topics: ['time'],
      synonyms: { ocasión: 'ocasião' },
      examples: [
        x('Es la primera ____ que veo el mar.', 'vez', 'É a primeira vez que vejo o mar.'),
        x('Voy al gimnasio tres ____ por semana.', 'veces', 'Vou à academia três vezes por semana.'),
        x('Otra ____, por favor: no entiendo.', 'vez', 'Outra vez, por favor: não entendo.'),
      ],
    }),
    s('tiempo', 'noun', {
      definition: 'lo que miden los relojes; también, el sol, la lluvia o el frío de un día',
      definitionPt: 'o que os relógios medem; também, o sol, a chuva ou o frio de um dia',
      translationPt: 'tempo', english: 'time; weather', gender: 'm', topics: ['time', 'nature'],
      examples: [
        x('No tengo ____ para ver la televisión.', 'tiempo', 'Não tenho tempo para ver televisão.'),
        x('Hoy hace buen ____: vamos a la playa.', 'tiempo', 'Hoje o tempo está bom: vamos à praia.'),
        x('¿Cuánto ____ dura la película?', 'tiempo', 'Quanto tempo dura o filme?'),
      ],
    }),
    s('vida', 'noun', {
      definition: 'los años entre el nacimiento y la muerte',
      definitionPt: 'os anos entre o nascimento e a morte',
      translationPt: 'vida', english: 'life', gender: 'f', topics: ['people'],
      antonym: ['muerte', 'morte'],
      examples: [
        x('Mi abuela tiene una ____ muy tranquila.', 'vida', 'Minha avó tem uma vida muito tranquila.'),
        x('Los gatos tienen siete ____, dice la gente.', 'vidas', 'Os gatos têm sete vidas, dizem as pessoas.'),
        x('Este médico salva la ____ de muchos niños.', 'vida', 'Este médico salva a vida de muitas crianças.'),
      ],
    }),
    s('noche', 'noun', {
      definition: 'parte del día sin luz del sol',
      definitionPt: 'parte do dia sem luz do sol',
      translationPt: 'noite', english: 'night', gender: 'f', topics: ['time'],
      antonym: ['día', 'dia'],
      examples: [
        x('Esta ____ hay luna llena.', 'noche', 'Esta noite tem lua cheia.'),
        x('El hotel cuesta cien pesos por ____.', 'noche', 'O hotel custa cem pesos por noite.'),
        x('En verano las ____ son cortas.', 'noches', 'No verão as noites são curtas.'),
      ],
    }),
    s('mañana', 'noun', {
      definition: 'primera parte del día, antes de las doce',
      definitionPt: 'primeira parte do dia, antes do meio-dia',
      translationPt: 'manhã', english: 'morning', gender: 'f', topics: ['time'],
      antonym: ['noche', 'noite'],
      examples: [
        x('Desayuno a las siete de la ____.', 'mañana', 'Tomo café às sete da manhã.'),
        x('Por la ____ el mar está tranquilo.', 'mañana', 'De manhã o mar está tranquilo.'),
        x('Pasa todas las ____ en la biblioteca.', 'mañanas', 'Passa todas as manhãs na biblioteca.'),
      ],
    }),
    s('señor', 'noun', {
      definition: 'hombre adulto, dicho con respeto',
      definitionPt: 'homem adulto, dito com respeito',
      translationPt: 'senhor', english: 'sir, Mr.', gender: 'm', topics: ['people', 'greetings'],
      antonym: ['señora', 'senhora'],
      examples: [
        x('Buenos días, ____ Gómez.', 'señor', 'Bom dia, senhor Gómez.'),
        x('El ____ de la tienda habla portugués.', 'señor', 'O senhor da loja fala português.'),
        x('Dos ____ juegan al ajedrez en la plaza.', 'señores', 'Dois senhores jogam xadrez na praça.'),
      ],
    }),
    s('mundo', 'noun', {
      definition: 'el planeta donde vivimos, con todos sus países',
      definitionPt: 'o planeta onde vivemos, com todos os seus países',
      translationPt: 'mundo', english: 'world', gender: 'm', topics: ['places', 'nature'],
      synonyms: { planeta: 'planeta' },
      examples: [
        x('Quiero viajar por todo el ____.', 'mundo', 'Quero viajar pelo mundo todo.'),
        x('Es el animal más rápido del ____.', 'mundo', 'É o animal mais rápido do mundo.'),
        x('En sus libros inventa ____ fantásticos.', 'mundos', 'Nos livros dele, inventa mundos fantásticos.'),
      ],
    }),
    s('playa', 'noun', {
      definition: 'lugar con arena al lado del mar',
      definitionPt: 'lugar com areia ao lado do mar',
      translationPt: 'praia', english: 'beach', gender: 'f', topics: ['places', 'nature'],
      examples: [
        x('Los niños hacen castillos en la ____.', 'playa', 'As crianças fazem castelos na praia.'),
        x('Las ____ del norte tienen mucho viento.', 'playas', 'As praias do norte têm muito vento.'),
        x('Esta ____ es perfecta para nadar.', 'playa', 'Esta praia é perfeita para nadar.'),
      ],
    }),
    s('sol', 'noun', {
      definition: 'estrella que nos da luz y calor',
      definitionPt: 'estrela que nos dá luz e calor',
      translationPt: 'sol', english: 'sun', gender: 'm', topics: ['nature'],
      antonym: ['luna', 'lua'],
      examples: [
        x('El ____ sale a las seis.', 'sol', 'O sol nasce às seis.'),
        x('Hoy hace mucho ____: ponte un sombrero.', 'sol', 'Hoje está muito sol: ponha um chapéu.'),
        x('Me gusta leer al ____ en el jardín.', 'sol', 'Gosto de ler ao sol no jardim.'),
      ],
    }),
    s('mar', 'noun', {
      definition: 'gran cantidad de agua salada',
      definitionPt: 'grande quantidade de água salgada',
      translationPt: 'mar', english: 'sea', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x('Desde la duna se ve el ____.', 'mar', 'Da duna se vê o mar.'),
        x('El pescador pasa la noche en el ____.', 'mar', 'O pescador passa a noite no mar.'),
        x('Los piratas cruzan los siete ____.', 'mares', 'Os piratas atravessam os sete mares.'),
      ],
    }),
    s('agua', 'noun', {
      definition: 'líquido sin color que bebemos',
      definitionPt: 'líquido sem cor que bebemos',
      translationPt: 'água', english: 'water', gender: 'f', topics: ['food', 'nature'],
      examples: [
        x('Un vaso de ____ fría, por favor.', 'agua', 'Um copo de água fria, por favor.'),
        x('El ____ de esta laguna es verde.', 'agua', 'A água desta lagoa é verde.'),
        x('Las ____ de esta fuente son medicinales.', 'aguas', 'As águas desta fonte são medicinais.'),
      ],
    }),
    s('gracias', 'interjection', {
      definition: 'palabra para agradecer algo',
      definitionPt: 'palavra para agradecer algo',
      translationPt: 'obrigado, obrigada', english: 'thank you', topics: ['greetings'],
      examples: [
        x('Muchas ____ por el regalo.', 'gracias', 'Muito obrigado pelo presente.', 'p', { wrong: ['favores', 'buenas', 'veces'] }),
        x('—¿Más agua? —No, ____.', 'gracias', '— Mais água? — Não, obrigado.', 'p', { wrong: ['perdón', 'hola', 'nada'] }),
        x('____ a ti, hoy todo está listo.', 'Gracias', 'Graças a você, hoje está tudo pronto.', 'p', { wrong: ['Hola', 'Perdón', 'Mucho'] }),
      ],
    }),
  ],
}
