import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 3: Olinda. Family, people and the Carnival, with the words that put a story in order.

const s = spanishSense('A1')

export const phase03: Phase = {
  id: 'es:a1:03',
  number: 3,
  cefr: 'A1',
  city: 'Olinda',
  region: 'PE',
  arrival: 'Ladeira acima, o frevo já começou. Um boneco de quatro metros abre caminho para o motorhome e pergunta, em espanhol, pela sua família. Hora de falar de gente e de festa.',
  senses: [
    // Verbs
    s('deber', 'verb', {
      definition: 'tener la obligación de hacer algo; también, tener que pagar',
      definitionPt: 'ter a obrigação de fazer algo; também, ter que pagar',
      translationPt: 'dever', english: 'must, should; to owe', topics: ['actions', 'money'],
      examples: [
        x('Tú ____ descansar más.', 'debes', 'Você deve descansar mais.'),
        x('Yo le ____ veinte pesos a mi primo.', 'debo', 'Eu devo vinte pesos ao meu primo.'),
        x('Los conductores ____ respetar los semáforos.', 'deben', 'Os motoristas devem respeitar os semáforos.'),
      ],
    }),
    s('sentir', 'verb', {
      definition: 'tener una emoción o notar algo en el cuerpo',
      definitionPt: 'ter uma emoção ou notar algo no corpo',
      translationPt: 'sentir', english: 'to feel', topics: ['feelings', 'health'],
      examples: [
        x('Yo ____ mucha alegría cuando bailo.', 'siento', 'Eu sinto muita alegria quando danço.'),
        x('¿Cómo te ____ hoy?', 'sientes', 'Como você se sente hoje?'),
        x('El abuelo se ____ mejor con la medicina.', 'siente', 'O vovô se sente melhor com o remédio.'),
      ],
    }),
    s('volver', 'verb', {
      definition: 'ir otra vez al lugar de antes',
      definitionPt: 'ir outra vez ao lugar de antes',
      translationPt: 'voltar', english: 'to come back, to return', topics: ['actions', 'transport'],
      synonyms: { regresar: 'regressar' },
      examples: [
        x('Yo ____ a casa a medianoche.', 'vuelvo', 'Eu volto para casa à meia-noite.'),
        x('Mi marido ____ del mercado con piñas.', 'vuelve', 'Meu marido volta do mercado com abacaxis.'),
        x('Quiero ____ a Olinda el próximo año.', 'volver', 'Quero voltar a Olinda no próximo ano.', 'inf'),
      ],
    }),
    s('poner', 'verb', {
      definition: 'dejar algo en un lugar',
      definitionPt: 'deixar algo em um lugar',
      translationPt: 'pôr, colocar', english: 'to put', topics: ['actions', 'home'],
      synonyms: { colocar: 'colocar' }, antonym: ['quitar', 'tirar'],
      examples: [
        x('Yo ____ los platos en la mesa.', 'pongo', 'Eu ponho os pratos na mesa.'),
        x('¿Dónde ____ tú las toallas limpias?', 'pones', 'Onde você põe as toalhas limpas?'),
        x('La costurera ____ flores en el disfraz.', 'pone', 'A costureira põe flores na fantasia.'),
      ],
    }),
    s('oír', 'verb', {
      definition: 'recibir sonidos por los oídos',
      definitionPt: 'receber sons pelos ouvidos',
      translationPt: 'ouvir', english: 'to hear', topics: ['actions', 'music'],
      examples: [
        x('Yo ____ tambores a lo lejos.', 'oigo', 'Eu ouço tambores ao longe.'),
        x('Mi bisabuela no ____ muy bien.', 'oye', 'Minha bisavó não ouve muito bem.'),
        x('¿Ustedes ____ ese ruido?', 'oyen', 'Vocês ouvem esse barulho?'),
      ],
    }),
    s('escuchar', 'verb', {
      definition: 'poner atención a un sonido o a una persona que habla',
      definitionPt: 'prestar atenção a um som ou a uma pessoa que fala',
      translationPt: 'escutar, ouvir', english: 'to listen to', topics: ['actions', 'music'],
      synonyms: { atender: 'prestar atenção' },
      examples: [
        x('Yo ____ la radio en el coche.', 'escucho', 'Eu escuto rádio no carro.'),
        x('Mis alumnos ____ con atención.', 'escuchan', 'Meus alunos escutam com atenção.'),
        x('Tú nunca ____ mis consejos.', 'escuchas', 'Você nunca escuta os meus conselhos.'),
      ],
    }),
    s('seguir', 'verb', {
      definition: 'ir detrás de alguien; también, continuar',
      definitionPt: 'ir atrás de alguém; também, continuar',
      translationPt: 'seguir; continuar', english: 'to follow; to go on', topics: ['actions', 'transport'],
      synonyms: { continuar: 'continuar' },
      examples: [
        x('El perro ____ a su dueño por la calle.', 'sigue', 'O cachorro segue o dono pela rua.'),
        x('Yo ____ las flechas hasta la salida.', 'sigo', 'Eu sigo as setas até a saída.'),
        x('Muchos turistas ____ a la banda.', 'siguen', 'Muitos turistas seguem a banda.'),
      ],
    }),
    s('buscar', 'verb', {
      definition: 'tratar de encontrar algo o a alguien',
      definitionPt: 'tentar encontrar algo ou alguém',
      translationPt: 'procurar, buscar', english: 'to look for', topics: ['actions'],
      antonym: ['encontrar', 'encontrar'],
      examples: [
        x('Yo ____ una farmacia abierta.', 'busco', 'Eu procuro uma farmácia aberta.'),
        x('Mi prima ____ trabajo en la capital.', 'busca', 'Minha prima procura trabalho na capital.'),
        x('Los bomberos ____ al gato en el tejado.', 'buscan', 'Os bombeiros procuram o gato no telhado.'),
      ],
    }),
    s('ayudar', 'verb', {
      definition: 'hacer algo para que otra persona tenga menos trabajo o problemas',
      definitionPt: 'fazer algo para que outra pessoa tenha menos trabalho ou problemas',
      translationPt: 'ajudar', english: 'to help', topics: ['people', 'actions'],
      synonyms: { colaborar: 'colaborar' },
      examples: [
        x('Yo ____ a mi padre en la tienda.', 'ayudo', 'Eu ajudo o meu pai na loja.'),
        x('¿Me ____ tú con esta caja tan pesada?', 'ayudas', 'Você me ajuda com esta caixa tão pesada?'),
        x('Los vecinos se ____ en los días de fiesta.', 'ayudan', 'Os vizinhos se ajudam nos dias de festa.'),
      ],
    }),
    s('entender', 'verb', {
      definition: 'saber lo que significa algo',
      definitionPt: 'saber o que algo significa',
      translationPt: 'entender', english: 'to understand', topics: ['communication'],
      synonyms: { comprender: 'compreender' },
      examples: [
        x('Más despacio, por favor: yo no ____.', 'entiendo', 'Mais devagar, por favor: eu não entendo.'),
        x('¿Tú ____ el chiste?', 'entiendes', 'Você entende a piada?'),
        x('Mi abuela no ____ a los jóvenes.', 'entiende', 'Minha avó não entende os jovens.'),
      ],
    }),
    s('trabajar', 'verb', {
      definition: 'hacer una actividad, casi siempre para ganar dinero',
      definitionPt: 'fazer uma atividade, quase sempre para ganhar dinheiro',
      translationPt: 'trabalhar', english: 'to work', topics: ['work'],
      antonym: ['descansar', 'descansar'],
      examples: [
        x('Yo ____ en una panadería.', 'trabajo', 'Eu trabalho em uma padaria.'),
        x('Mi hermana ____ los sábados.', 'trabaja', 'Minha irmã trabalha aos sábados.'),
        x('Los artesanos ____ con barro y madera.', 'trabajan', 'Os artesãos trabalham com barro e madeira.'),
      ],
    }),
    s('bailar', 'verb', {
      definition: 'mover el cuerpo con la música',
      definitionPt: 'mover o corpo com a música',
      translationPt: 'dançar', english: 'to dance', topics: ['music', 'hobbies'],
      synonyms: { danzar: 'dançar' },
      examples: [
        x('Mis abuelos ____ tango los viernes.', 'bailan', 'Meus avós dançam tango às sextas.'),
        x('Yo no ____ bien, pero me divierto.', 'bailo', 'Eu não danço bem, mas me divirto.'),
        x('¿Quieres ____ conmigo?', 'bailar', 'Quer dançar comigo?', 'inf'),
      ],
    }),
    s('cantar', 'verb', {
      definition: 'hacer música con la voz',
      definitionPt: 'fazer música com a voz',
      translationPt: 'cantar', english: 'to sing', topics: ['music', 'hobbies'],
      examples: [
        x('Mi vecino ____ ópera en la ducha.', 'canta', 'Meu vizinho canta ópera no chuveiro.'),
        x('Yo solo ____ en el karaoke.', 'canto', 'Eu só canto no karaokê.'),
        x('Los pájaros ____ antes del amanecer.', 'cantan', 'Os pássaros cantam antes do amanhecer.'),
      ],
    }),
    // Pronouns
    s('algo', 'pronoun', {
      definition: 'una cosa, sin decir cuál',
      definitionPt: 'uma coisa, sem dizer qual',
      translationPt: 'algo, alguma coisa', english: 'something', topics: ['communication'],
      antonym: ['nada', 'nada'],
      examples: [
        x('Tengo hambre: quiero comer ____.', 'algo', 'Estou com fome: quero comer algo.', 'p', { wrong: ['alguien', 'nadie', 'quién'] }),
        x('Hay ____ extraño en esta sopa.', 'algo', 'Há algo estranho nesta sopa.', 'p', { wrong: ['alguien', 'nadie', 'quién'] }),
        x('¿Necesita ____ más, señora?', 'algo', 'Precisa de mais alguma coisa, senhora?', 'p', { wrong: ['alguien', 'nadie', 'muy'] }),
      ],
    }),
    s('alguien', 'pronoun', {
      definition: 'una persona, sin decir quién es',
      definitionPt: 'uma pessoa, sem dizer quem é',
      translationPt: 'alguém', english: 'someone', topics: ['people'],
      antonym: ['nadie', 'ninguém'],
      examples: [
        x('____ llama a la puerta.', 'Alguien', 'Alguém bate à porta.', 'p', { wrong: ['Algo', 'Nada', 'Ustedes'] }),
        x('¿Hay ____ en casa?', 'alguien', 'Tem alguém em casa?', 'p', { wrong: ['yo', 'usted', 'quién'] }),
        x('Busco a ____ que habla japonés.', 'alguien', 'Procuro alguém que fala japonês.', 'p', { wrong: ['algo', 'nada', 'yo'] }),
      ],
    }),
    s('nadie', 'pronoun', {
      definition: 'ninguna persona',
      definitionPt: 'nenhuma pessoa',
      translationPt: 'ninguém', english: 'nobody', topics: ['people'],
      antonym: ['alguien', 'alguém'],
      examples: [
        x('En la plaza no hay ____ a esta hora.', 'nadie', 'Na praça não há ninguém a esta hora.', 'p', { wrong: ['algo', 'alguien', 'yo'] }),
        x('____ sabe el nombre del gigante.', 'Nadie', 'Ninguém sabe o nome do gigante.', 'p', { wrong: ['Nada', 'Yo', 'Ustedes'] }),
        x('No conozco a ____ en esta ciudad.', 'nadie', 'Não conheço ninguém nesta cidade.', 'p', { wrong: ['nada', 'alguien', 'yo'] }),
      ],
    }),
    s('ustedes', 'pronoun', {
      definition: 'las personas que escuchan',
      definitionPt: 'as pessoas que escutam',
      translationPt: 'vocês', english: 'you (plural)', topics: ['people'],
      examples: [
        x('¿____ son hermanos?', 'Ustedes', 'Vocês são irmãos?', 'p', { wrong: ['Usted', 'Tú', 'Nosotros'] }),
        x('Niños, ____ tienen que hacer la tarea.', 'ustedes', 'Crianças, vocês têm que fazer a lição.', 'p', { wrong: ['usted', 'tú', 'nosotros'] }),
        x('Esta mesa es para ____, señores.', 'ustedes', 'Esta mesa é para os senhores.', 'p', { wrong: ['yo', 'tú', 'usted'] }),
      ],
    }),
    // Prepositions
    s('desde', 'preposition', {
      definition: 'indica el punto donde o cuando empieza algo',
      definitionPt: 'indica o ponto onde ou quando algo começa',
      translationPt: 'desde, a partir de', english: 'from, since', topics: ['time', 'places'],
      antonym: ['hasta', 'até'],
      examples: [
        x('Vivo aquí ____ enero.', 'desde', 'Moro aqui desde janeiro.', 'p', { wrong: ['con', 'entre', 'sin'] }),
        x('____ la torre se ve todo el pueblo.', 'Desde', 'Da torre se vê o povoado todo.', 'p', { wrong: ['Con', 'Entre', 'Hasta'] }),
        x('No como nada ____ ayer.', 'desde', 'Não como nada desde ontem.', 'p', { wrong: ['con', 'entre', 'para'] }),
      ],
    }),
    s('hasta', 'preposition', {
      definition: 'indica el punto donde o cuando termina algo',
      definitionPt: 'indica o ponto onde ou quando algo termina',
      translationPt: 'até', english: 'until, up to', topics: ['time', 'places', 'greetings'],
      antonym: ['desde', 'desde'],
      examples: [
        x('La fiesta dura ____ el amanecer.', 'hasta', 'A festa dura até o amanhecer.', 'p', { wrong: ['entre', 'con', 'desde'] }),
        x('Este tren va ____ la costa.', 'hasta', 'Este trem vai até a costa.', 'p', { wrong: ['entre', 'con', 'en'] }),
        x('¡Adiós, Lucía! ¡____ mañana!', 'Hasta', 'Tchau, Lucía! Até amanhã!', 'p', { wrong: ['Desde', 'Entre', 'Con'] }),
      ],
    }),
    s('entre', 'preposition', {
      definition: 'en medio de dos cosas, personas o momentos',
      definitionPt: 'no meio de duas coisas, pessoas ou momentos',
      translationPt: 'entre', english: 'between, among', topics: ['places'],
      examples: [
        x('La farmacia está ____ el banco y la panadería.', 'entre', 'A farmácia fica entre o banco e a padaria.', 'p', { wrong: ['desde', 'hasta', 'por'] }),
        x('Llego ____ las ocho y las nueve.', 'entre', 'Chego entre as oito e as nove.', 'p', { wrong: ['con', 'sin', 'en'] }),
        x('Hay mucha confianza ____ los dos amigos.', 'entre', 'Há muita confiança entre os dois amigos.', 'p', { wrong: ['desde', 'hasta', 'por'] }),
      ],
    }),
    // Adverbs
    s('nunca', 'adverb', {
      definition: 'en ningún momento',
      definitionPt: 'em nenhum momento',
      translationPt: 'nunca', english: 'never', topics: ['time'],
      synonyms: { jamás: 'jamais' }, antonym: ['siempre', 'sempre'],
      examples: [
        x('Mi hermano ____ limpia su cuarto.', 'nunca', 'Meu irmão nunca limpa o quarto dele.'),
        x('____ como carne: soy vegetariana.', 'Nunca', 'Nunca como carne: sou vegetariana.'),
        x('Este reloj no funciona ____.', 'nunca', 'Este relógio não funciona nunca.'),
      ],
    }),
    s('antes', 'adverb', {
      definition: 'en un momento anterior',
      definitionPt: 'em um momento anterior',
      translationPt: 'antes', english: 'before', topics: ['time'],
      antonym: ['después', 'depois'],
      examples: [
        x('Cierra las ventanas ____ de salir.', 'antes', 'Feche as janelas antes de sair.', 'i'),
        x('____ había un cine en esta esquina.', 'Antes', 'Antes havia um cinema nesta esquina.'),
        x('El banco cierra a las cuatro; hay que ir ____.', 'antes', 'O banco fecha às quatro; é preciso ir antes.'),
      ],
    }),
    s('después', 'adverb', {
      definition: 'en un momento posterior',
      definitionPt: 'em um momento posterior',
      translationPt: 'depois', english: 'after, later', topics: ['time'],
      synonyms: { luego: 'logo, depois' }, antonym: ['antes', 'antes'],
      examples: [
        x('Primero comemos y ____ damos un paseo.', 'después', 'Primeiro comemos e depois damos um passeio.'),
        x('____ de la ducha me siento como nuevo.', 'Después', 'Depois do banho me sinto novo em folha.'),
        x('Ahora no puedo; te llamo ____.', 'después', 'Agora não posso; ligo para você depois.'),
      ],
    }),
    s('entonces', 'adverb', {
      definition: 'en ese momento, o por esa razón',
      definitionPt: 'nesse momento, ou por essa razão',
      translationPt: 'então', english: 'then, so', topics: ['time', 'communication'],
      examples: [
        x('—No hay pan. —____ comemos arroz.', 'Entonces', '— Não tem pão. — Então comemos arroz.'),
        x('Se apaga la luz y ____ empieza la película.', 'entonces', 'A luz se apaga e então começa o filme.'),
        x('Si llueve, ____ nos quedamos en el hotel.', 'entonces', 'Se chover, então ficamos no hotel.'),
      ],
    }),
    s('allí', 'adverb', {
      definition: 'en un lugar lejos de los que hablan',
      definitionPt: 'em um lugar longe dos que falam',
      translationPt: 'ali, lá', english: 'there', topics: ['places'],
      synonyms: { allá: 'lá' }, antonym: ['aquí', 'aqui'],
      examples: [
        x('Mira ____, en lo alto de la torre.', 'allí', 'Olhe ali, no alto da torre.', 'i'),
        x('Mis tíos viven en Quito y yo paso ____ las vacaciones.', 'allí', 'Meus tios moram em Quito e eu passo as férias lá.'),
        x('El baño está ____, al fondo.', 'allí', 'O banheiro fica ali, no fundo.'),
      ],
    }),
    s('tan', 'adverb', {
      definition: 'en un grado igual a otro, o muy alto (va antes de un adjetivo)',
      definitionPt: 'em um grau igual a outro, ou muito alto (vai antes de um adjetivo)',
      translationPt: 'tão', english: 'so, as', topics: ['descriptions'],
      examples: [
        x('¿Por qué hablas ____ rápido?', 'tan', 'Por que você fala tão rápido?'),
        x('Mi hijo ya es ____ alto como yo.', 'tan', 'Meu filho já é tão alto quanto eu.'),
        x('¡Qué día ____ largo!', 'tan', 'Que dia longo!', 'p', { wrong: ['muy', 'siempre', 'nunca'] }),
      ],
    }),
    s('solo', 'adverb', {
      definition: 'nada más que eso',
      definitionPt: 'nada mais que isso',
      translationPt: 'só, somente', english: 'only', topics: ['descriptions'],
      synonyms: { solamente: 'somente' },
      examples: [
        x('____ tengo cinco minutos.', 'Solo', 'Só tenho cinco minutos.'),
        x('En esta tienda ____ aceptan efectivo.', 'solo', 'Nesta loja só aceitam dinheiro.'),
        x('El bebé ____ duerme con su osito.', 'solo', 'O bebê só dorme com o ursinho dele.'),
      ],
    }),
    s('mal', 'adverb', {
      definition: 'de una manera que no es buena ni correcta',
      definitionPt: 'de uma maneira que não é boa nem correta',
      translationPt: 'mal', english: 'badly', topics: ['descriptions', 'health'],
      antonym: ['bien', 'bem'],
      examples: [
        x('Anoche dormí muy ____.', 'mal', 'Ontem à noite dormi muito mal.', 'pp'),
        x('Este pescado huele ____.', 'mal', 'Este peixe cheira mal.'),
        x('Mi tío conduce ____, pero canta bien.', 'mal', 'Meu tio dirige mal, mas canta bem.'),
      ],
    }),
    // Adjectives
    s('mismo', 'adjective', {
      definition: 'que es igual, no otro',
      definitionPt: 'que é igual, não outro',
      translationPt: 'mesmo', english: 'same', topics: ['descriptions'],
      antonym: ['otro', 'outro'],
      examples: [
        x('Mi amiga y yo vivimos en el ____ edificio.', 'mismo', 'Minha amiga e eu moramos no mesmo prédio.'),
        x('Todos los días como en la ____ mesa.', 'misma', 'Todos os dias como na mesma mesa.'),
        x('Siempre cuentas los ____ chistes.', 'mismos', 'Você sempre conta as mesmas piadas.'),
      ],
    }),
    s('primero', 'adjective', {
      definition: 'que va delante de todos los demás',
      definitionPt: 'que vai na frente de todos os demais',
      translationPt: 'primeiro', english: 'first', topics: ['time', 'descriptions'],
      antonym: ['último', 'último'],
      examples: [
        x('Enero es el ____ mes del año.', 'primer', 'Janeiro é o primeiro mês do ano.'),
        x('Vivo en la ____ casa de la calle.', 'primera', 'Moro na primeira casa da rua.'),
        x('Los ____ días en otro país son difíciles.', 'primeros', 'Os primeiros dias em outro país são difíceis.'),
      ],
    }),
    s('mejor', 'adjective', {
      definition: 'más bueno que otro',
      definitionPt: 'mais bom que outro',
      translationPt: 'melhor', english: 'better, best', topics: ['descriptions'],
      antonym: ['peor', 'pior'],
      examples: [
        x('Esta es la ____ pizza del barrio.', 'mejor', 'Esta é a melhor pizza do bairro.'),
        x('Los ____ bailarines salen a la calle.', 'mejores', 'Os melhores dançarinos saem à rua.'),
        x('Tu idea es ____ que la mía.', 'mejor', 'Sua ideia é melhor que a minha.'),
      ],
    }),
    s('pequeño', 'adjective', {
      definition: 'de poco tamaño',
      definitionPt: 'de pouco tamanho',
      translationPt: 'pequeno', english: 'small', topics: ['descriptions'],
      synonyms: { chico: 'pequeno (América Latina)' }, antonym: ['grande', 'grande'],
      examples: [
        x('Mi cuarto es ____, pero tiene mucha luz.', 'pequeño', 'Meu quarto é pequeno, mas tem muita luz.'),
        x('Viven en una ____ isla del Caribe.', 'pequeña', 'Moram em uma pequena ilha do Caribe.'),
        x('Los ratones tienen los dientes ____.', 'pequeños', 'Os ratos têm os dentes pequenos.'),
      ],
    }),
    s('feliz', 'adjective', {
      definition: 'que siente alegría',
      definitionPt: 'que sente alegria',
      translationPt: 'feliz', english: 'happy', topics: ['feelings'],
      synonyms: { contento: 'contente' }, antonym: ['triste', 'triste'],
      examples: [
        x('Estoy muy ____ con mi nuevo trabajo.', 'feliz', 'Estou muito feliz com o meu novo trabalho.'),
        x('Los niños están ____ con sus disfraces.', 'felices', 'As crianças estão felizes com as fantasias.'),
        x('¡____ cumpleaños, Sara!', 'Feliz', 'Feliz aniversário, Sara!'),
      ],
    }),
    // Nouns
    s('padre', 'noun', {
      definition: 'hombre que tiene uno o más hijos',
      definitionPt: 'homem que tem um ou mais filhos',
      translationPt: 'pai', english: 'father', gender: 'm', topics: ['family'],
      synonyms: { papá: 'papai' }, antonym: ['madre', 'mãe'],
      examples: [
        x('Mi ____ trabaja en un barco.', 'padre', 'Meu pai trabalha em um barco.'),
        x('Los ____ de Inés son de Cuba.', 'padres', 'Os pais da Inés são de Cuba.'),
        x('Carlos es ____ de tres niñas.', 'padre', 'O Carlos é pai de três meninas.'),
      ],
    }),
    s('madre', 'noun', {
      definition: 'mujer que tiene uno o más hijos',
      definitionPt: 'mulher que tem um ou mais filhos',
      translationPt: 'mãe', english: 'mother', gender: 'f', topics: ['family'],
      synonyms: { mamá: 'mamãe' }, antonym: ['padre', 'pai'],
      examples: [
        x('Mi ____ prepara la mejor sopa del mundo.', 'madre', 'Minha mãe prepara a melhor sopa do mundo.'),
        x('Las ____ esperan en la puerta de la escuela.', 'madres', 'As mães esperam na porta da escola.'),
        x('La ____ de mi novio es muy simpática.', 'madre', 'A mãe do meu namorado é muito simpática.'),
      ],
    }),
    s('hermano', 'noun', {
      definition: 'hijo de los mismos padres',
      definitionPt: 'filho dos mesmos pais',
      translationPt: 'irmão', english: 'brother', gender: 'm', topics: ['family'],
      examples: [
        x('Mi ____ mayor vive en Lima.', 'hermano', 'Meu irmão mais velho mora em Lima.'),
        x('¿Cuántos ____ tienes?', 'hermanos', 'Quantos irmãos você tem?'),
        x('Mi ____ Paula toca la batería.', 'hermana', 'Minha irmã Paula toca bateria.', 'p', { wrong: ['madre', 'mujer', 'gente'] }),
      ],
    }),
    s('familia', 'noun', {
      definition: 'grupo formado por los padres, los hijos, los abuelos, los tíos…',
      definitionPt: 'grupo formado por pais, filhos, avós, tios…',
      translationPt: 'família', english: 'family', gender: 'f', topics: ['family'],
      examples: [
        x('Toda la ____ cena junta los domingos.', 'familia', 'Toda a família janta junta aos domingos.'),
        x('En este edificio viven doce ____.', 'familias', 'Neste prédio moram doze famílias.'),
        x('Mi ____ es de origen italiano.', 'familia', 'Minha família é de origem italiana.'),
      ],
    }),
    s('niño', 'noun', {
      definition: 'persona de pocos años',
      definitionPt: 'pessoa de poucos anos',
      translationPt: 'menino, criança', english: 'child, boy', gender: 'm', topics: ['people', 'family'],
      synonyms: { chico: 'menino, garoto' }, antonym: ['adulto', 'adulto'],
      examples: [
        x('El ____ juega con un tren de madera.', 'niño', 'O menino brinca com um trem de madeira.'),
        x('Los ____ corren detrás de la banda.', 'niños', 'As crianças correm atrás da banda.'),
        x('Una ____ con alas de mariposa baila en la plaza.', 'niña', 'Uma menina com asas de borboleta dança na praça.', 'p', { wrong: ['madre', 'cosa', 'casa'] }),
      ],
    }),
    s('persona', 'noun', {
      definition: 'hombre, mujer o niño; un ser humano',
      definitionPt: 'homem, mulher ou criança; um ser humano',
      translationPt: 'pessoa', english: 'person', gender: 'f', topics: ['people'],
      synonyms: { individuo: 'indivíduo' },
      examples: [
        x('Tu tía es una ____ muy divertida.', 'persona', 'Sua tia é uma pessoa muito divertida.'),
        x('Una mesa para cuatro ____, por favor.', 'personas', 'Uma mesa para quatro pessoas, por favor.'),
        x('Solo cabe una ____ en este ascensor.', 'persona', 'Só cabe uma pessoa neste elevador.'),
      ],
    }),
    s('trabajo', 'noun', {
      definition: 'actividad que hacemos para ganar dinero, o el lugar donde la hacemos',
      definitionPt: 'atividade que fazemos para ganhar dinheiro, ou o lugar onde a fazemos',
      translationPt: 'trabalho', english: 'work, job', gender: 'm', topics: ['work'],
      synonyms: { empleo: 'emprego' }, antonym: ['descanso', 'descanso'],
      examples: [
        x('Voy al ____ en bicicleta.', 'trabajo', 'Vou ao trabalho de bicicleta.'),
        x('Mi primo tiene dos ____.', 'trabajos', 'Meu primo tem dois trabalhos.'),
        x('Hoy tengo mucho ____ en la oficina.', 'trabajo', 'Hoje tenho muito trabalho no escritório.'),
      ],
    }),
    s('lugar', 'noun', {
      definition: 'punto o zona donde está o pasa algo',
      definitionPt: 'ponto ou região onde está ou acontece algo',
      translationPt: 'lugar', english: 'place', gender: 'm', topics: ['places'],
      synonyms: { sitio: 'lugar' },
      examples: [
        x('Este es mi ____ favorito para leer.', 'lugar', 'Este é o meu lugar favorito para ler.'),
        x('Hay ____ increíbles en esta isla.', 'lugares', 'Há lugares incríveis nesta ilha.'),
        x('¿En qué ____ nació tu padre?', 'lugar', 'Em que lugar o seu pai nasceu?'),
      ],
    }),
    s('fiesta', 'noun', {
      definition: 'reunión de personas para celebrar algo',
      definitionPt: 'reunião de pessoas para comemorar algo',
      translationPt: 'festa', english: 'party', gender: 'f', topics: ['people', 'hobbies'],
      synonyms: { celebración: 'comemoração' },
      examples: [
        x('Mañana hay una ____ en casa de Diego.', 'fiesta', 'Amanhã tem uma festa na casa do Diego.'),
        x('Las ____ de mi pueblo son en agosto.', 'fiestas', 'As festas do meu povoado são em agosto.'),
        x('¿Qué llevamos a la ____?', 'fiesta', 'O que levamos para a festa?'),
      ],
    }),
    s('música', 'noun', {
      definition: 'arte de combinar sonidos y ritmos',
      definitionPt: 'arte de combinar sons e ritmos',
      translationPt: 'música', english: 'music', gender: 'f', topics: ['music', 'hobbies'],
      examples: [
        x('La ____ de esta calle no para nunca.', 'música', 'A música desta rua não para nunca.'),
        x('Estudio con ____ clásica.', 'música', 'Estudo com música clássica.'),
        x('Me gusta la ____ de los años ochenta.', 'música', 'Gosto da música dos anos oitenta.'),
      ],
    }),
    s('calle', 'noun', {
      definition: 'camino entre las casas de una ciudad',
      definitionPt: 'caminho entre as casas de uma cidade',
      translationPt: 'rua', english: 'street', gender: 'f', topics: ['places'],
      examples: [
        x('Mi ____ tiene muchos árboles.', 'calle', 'Minha rua tem muitas árvores.'),
        x('Las ____ de Olinda suben y bajan.', 'calles', 'As ruas de Olinda sobem e descem.'),
        x('Cruza la ____ con cuidado.', 'calle', 'Atravesse a rua com cuidado.', 'i'),
      ],
    }),
    s('hora', 'noun', {
      definition: 'período de sesenta minutos',
      definitionPt: 'período de sessenta minutos',
      translationPt: 'hora', english: 'hour, time', gender: 'f', topics: ['time'],
      examples: [
        x('¿Qué ____ es?', 'hora', 'Que horas são?'),
        x('El vuelo dura tres ____.', 'horas', 'O voo dura três horas.'),
        x('Falta media ____ para el desfile.', 'hora', 'Falta meia hora para o desfile.'),
      ],
    }),
    s('semana', 'noun', {
      definition: 'período de siete días',
      definitionPt: 'período de sete dias',
      translationPt: 'semana', english: 'week', gender: 'f', topics: ['time'],
      examples: [
        x('Esta ____ tengo tres exámenes.', 'semana', 'Esta semana tenho três provas.'),
        x('Mis vacaciones duran dos ____.', 'semanas', 'Minhas férias duram duas semanas.'),
        x('¿Qué haces el fin de ____?', 'semana', 'O que você faz no fim de semana?'),
      ],
    }),
    s('tarde', 'noun', {
      definition: 'parte del día entre las doce y la noche',
      definitionPt: 'parte do dia entre o meio-dia e a noite',
      translationPt: 'tarde', english: 'afternoon, evening', gender: 'f', topics: ['time'],
      antonym: ['mañana', 'manhã'],
      examples: [
        x('Por la ____ tomamos café en el patio.', 'tarde', 'À tarde tomamos café no quintal.'),
        x('Llueve casi todas las ____ en febrero.', 'tardes', 'Chove quase todas as tardes em fevereiro.'),
        x('El concierto es a las cinco de la ____.', 'tarde', 'O show é às cinco da tarde.'),
      ],
    }),
    s('momento', 'noun', {
      definition: 'espacio muy corto de tiempo',
      definitionPt: 'espaço muito curto de tempo',
      translationPt: 'momento', english: 'moment', gender: 'm', topics: ['time'],
      synonyms: { instante: 'instante' },
      examples: [
        x('Un ____, por favor: busco mis gafas.', 'momento', 'Um momento, por favor: estou procurando os meus óculos.'),
        x('Este es el mejor ____ del desfile.', 'momento', 'Este é o melhor momento do desfile.'),
        x('Guardo fotos de los ____ felices.', 'momentos', 'Guardo fotos dos momentos felizes.'),
      ],
    }),
    s('verdad', 'noun', {
      definition: 'lo que es real, sin mentira',
      definitionPt: 'o que é real, sem mentira',
      translationPt: 'verdade', english: 'truth', gender: 'f', topics: ['communication'],
      antonym: ['mentira', 'mentira'],
      examples: [
        x('Dime la ____: ¿te gusta mi pastel?', 'verdad', 'Diga a verdade: você gosta do meu bolo?', 'i'),
        x('No es ____ que los gigantes duermen de día.', 'verdad', 'Não é verdade que os gigantes dormem de dia.'),
        x('Hace calor hoy, ¿____?', 'verdad', 'Está calor hoje, né?'),
      ],
    }),
    s('problema', 'noun', {
      definition: 'situación difícil que necesita una solución',
      definitionPt: 'situação difícil que precisa de uma solução',
      translationPt: 'problema', english: 'problem', gender: 'm', topics: ['communication'],
      antonym: ['solución', 'solução'],
      examples: [
        x('Hay un ____ con mi reserva.', 'problema', 'Há um problema com a minha reserva.'),
        x('Los motores viejos dan muchos ____.', 'problemas', 'Os motores velhos dão muitos problemas.'),
        x('¿Una ventana abierta? No hay ____.', 'problema', 'Uma janela aberta? Não tem problema.'),
      ],
    }),
  ],
}
