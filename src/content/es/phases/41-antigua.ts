import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { antiguaTalk } from '../phrases/b1-antigua.ts'

// City 41: Antigua. The world capital of Spanish classes: school, grammar and learning.

const s = spanishSense('B1')

export const phase41: Phase = {
  id: 'es:b1:17',
  number: 41,
  cefr: 'B1',
  city: 'Antigua',
  region: 'Guatemala',
  arrival: 'Em Antigua há uma escola de espanhol em cada quarteirão, e as aulas são no pátio, um professor para cada aluno, com um vulcão ao fundo. Hora de abrir o caderno: hoje você estuda como se estuda.',
  senses: [
    s('examen', 'noun', {
      definition: 'prueba para saber cuánto sabes',
      definitionPt: 'teste para saber quanto você sabe',
      translationPt: 'prova, exame', english: 'exam', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ es mañana.', 'examen', 'A prova é amanhã.'),
        x('Odio los ____ orales.', 'exámenes', 'Odeio as provas orais.'),
        x('Copió en el ____ y lo vieron.', 'examen', 'Colou na prova e viram.', 'pp'),
      ],
      note: 'Colar na prova é copiar; a cola é chuleta (Espanha), acordeón (México), machete (Argentina).',
    }),
    s('curso', 'noun', {
      definition: 'serie de clases sobre algo',
      definitionPt: 'série de aulas sobre algo',
      translationPt: 'curso', english: 'course', gender: 'm', topics: ['work'],
      examples: [
        x('Hago un ____ de cocina.', 'curso', 'Faço um curso de culinária.'),
        x('El ____ dura cuatro semanas.', 'curso', 'O curso dura quatro semanas.'),
        x('Los ____ de la tarde son más baratos.', 'cursos', 'Os cursos da tarde são mais baratos.'),
      ],
    }),
    s('gramática', 'noun', {
      definition: 'reglas de un idioma',
      definitionPt: 'regras de um idioma',
      translationPt: 'gramática', english: 'grammar', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ no muerde.', 'gramática', 'A gramática não morde.'),
        x('Compré una ____ usada.', 'gramática', 'Comprei uma gramática usada.', 'pp'),
        x('Las ____ viejas pesan mucho.', 'gramáticas', 'As gramáticas velhas pesam muito.'),
      ],
    }),
    s('vocabulario', 'noun', {
      definition: 'palabras que alguien conoce',
      definitionPt: 'palavras que alguém conhece',
      translationPt: 'vocabulário', english: 'vocabulary', gender: 'm', topics: ['communication'],
      examples: [
        x('Mi ____ crece cada día.', 'vocabulario', 'Meu vocabulário cresce a cada dia.'),
        x('Tiene un ____ enorme.', 'vocabulario', 'Tem um vocabulário enorme.'),
        x('Repasa el ____ del capítulo.', 'vocabulario', 'Revise o vocabulário do capítulo.', 'i'),
      ],
    }),
    s('pronunciación', 'noun', {
      definition: 'manera de decir los sonidos de un idioma',
      definitionPt: 'maneira de dizer os sons de um idioma',
      translationPt: 'pronúncia', english: 'pronunciation', gender: 'f', topics: ['communication'],
      examples: [
        x('Tu ____ es muy buena.', 'pronunciación', 'Sua pronúncia é muito boa.'),
        x('La erre es difícil para mi ____.', 'pronunciación', 'O erre é difícil para a minha pronúncia.'),
        x('Hay dos ____ posibles.', 'pronunciaciones', 'Há duas pronúncias possíveis.'),
      ],
    }),
    s('acento', 'noun', {
      definition: 'manera de hablar de un lugar; también, signo sobre una vocal',
      definitionPt: 'maneira de falar de um lugar; também, sinal sobre uma vogal',
      translationPt: 'sotaque; acento', english: 'accent', gender: 'm', topics: ['communication'],
      examples: [
        x('Me encanta tu ____.', 'acento', 'Adoro o seu sotaque.'),
        x('"Sí" lleva ____.', 'acento', '"Sí" leva acento.'),
        x('Distingo los ____ de cada país.', 'acentos', 'Distingo os sotaques de cada país.'),
      ],
    }),
    s('párrafo', 'noun', {
      definition: 'parte de un texto que empieza en una línea nueva',
      definitionPt: 'parte de um texto que começa em uma linha nova',
      translationPt: 'parágrafo', english: 'paragraph', gender: 'm', topics: ['communication'],
      examples: [
        x('Lee el primer ____.', 'párrafo', 'Leia o primeiro parágrafo.', 'i'),
        x('Este ____ sobra.', 'párrafo', 'Este parágrafo está sobrando.'),
        x('Escribí tres ____ en una hora.', 'párrafos', 'Escrevi três parágrafos em uma hora.', 'pp'),
      ],
    }),
    s('frase', 'noun', {
      definition: 'grupo de palabras con sentido',
      definitionPt: 'grupo de palavras com sentido',
      translationPt: 'frase', english: 'phrase, sentence', gender: 'f', topics: ['communication'],
      examples: [
        x('Completa la ____.', 'frase', 'Complete a frase.'),
        x('Repite ____ de películas.', 'frases', 'Repete frases de filmes.'),
        x('Esa ____ no me gustó.', 'frase', 'Não gostei dessa frase.', 'pp'),
      ],
    }),
    s('tarea', 'noun', {
      definition: 'trabajo que hay que hacer, por ejemplo en casa para la escuela',
      definitionPt: 'trabalho que é preciso fazer, por exemplo em casa para a escola',
      translationPt: 'tarefa, lição de casa', english: 'homework, task', gender: 'f', topics: ['work'],
      examples: [
        x('Mi perro se comió la ____.', 'tarea', 'Meu cachorro comeu a lição de casa.', 'pp'),
        x('Tengo tres ____ para mañana.', 'tareas', 'Tenho três tarefas para amanhã.'),
        x('Lavar los platos es tu ____.', 'tarea', 'Lavar a louça é a sua tarefa.'),
      ],
      note: 'Na Espanha, a lição de casa é deberes.',
    }),
    s('nota', 'noun', {
      definition: 'número que recibe un estudiante; también, texto corto',
      definitionPt: 'número que um estudante recebe; também, texto curto',
      translationPt: 'nota; bilhete', english: 'grade; note', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x('Sacó buena ____ en historia.', 'nota', 'Tirou boa nota em história.', 'pp'),
        x('Dejó una ____ en la nevera.', 'nota', 'Deixou um bilhete na geladeira.', 'pp'),
        x('Las ____ salen el viernes.', 'notas', 'As notas saem na sexta.'),
      ],
    }),
    s('biblioteca', 'noun', {
      definition: 'lugar con muchos libros para leer o pedir prestados',
      definitionPt: 'lugar com muitos livros para ler ou pegar emprestados',
      translationPt: 'biblioteca', english: 'library', gender: 'f', topics: ['places'],
      examples: [
        x('Estudio en la ____ porque es fresca.', 'biblioteca', 'Estudo na biblioteca porque é fresca.'),
        x('La ____ cierra a las ocho.', 'biblioteca', 'A biblioteca fecha às oito.'),
        x('Las ____ son gratis.', 'bibliotecas', 'As bibliotecas são gratuitas.'),
      ],
      note: 'Falso amigo do inglês: librería é onde se compram livros.',
    }),
    s('beca', 'noun', {
      definition: 'dinero que recibe un estudiante para pagar sus estudios',
      definitionPt: 'dinheiro que um estudante recebe para pagar os estudos',
      translationPt: 'bolsa de estudos', english: 'scholarship', gender: 'f', topics: ['work', 'money'],
      examples: [
        x('Ganó una ____ para Madrid.', 'beca', 'Ganhou uma bolsa para Madri.', 'pp'),
        x('Vive de la ____ y del café.', 'beca', 'Vive da bolsa e de café.'),
        x('Dan diez ____ al año.', 'becas', 'Dão dez bolsas por ano.'),
      ],
    }),
    s('pizarra', 'noun', {
      definition: 'superficie donde escribe el profesor',
      definitionPt: 'superfície onde o professor escreve',
      translationPt: 'lousa, quadro', english: 'blackboard', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ cuelga de un árbol.', 'pizarra', 'A lousa está pendurada em uma árvore.'),
        x('Copia lo que está en la ____.', 'pizarra', 'Copie o que está na lousa.', 'i'),
        x('Las ____ de ahora son blancas.', 'pizarras', 'As lousas de agora são brancas.'),
      ],
      note: 'No México e na Guatemala também se ouve pizarrón.',
    }),
    s('aprendizaje', 'noun', {
      definition: 'proceso de conocer cosas nuevas',
      definitionPt: 'processo de conhecer coisas novas',
      translationPt: 'aprendizagem, aprendizado', english: 'learning', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ nunca termina.', 'aprendizaje', 'O aprendizado nunca termina.'),
        x('Los juegos ayudan al ____.', 'aprendizaje', 'Os jogos ajudam no aprendizado.'),
        x('Fue un gran ____.', 'aprendizaje', 'Foi um grande aprendizado.', 'pp'),
      ],
    }),
    s('enseñanza', 'noun', {
      definition: 'trabajo de los maestros; también, lección de vida',
      definitionPt: 'trabalho dos professores; também, lição de vida',
      translationPt: 'ensino; ensinamento', english: 'teaching; lesson', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ aquí es personal.', 'enseñanza', 'O ensino aqui é pessoal.'),
        x('Dedicó su vida a la ____.', 'enseñanza', 'Dedicou a vida ao ensino.', 'pp'),
        x('Recuerdo las ____ de mi abuelo.', 'enseñanzas', 'Lembro dos ensinamentos do meu avô.'),
      ],
    }),
    s('educación', 'noun', {
      definition: 'formación en la escuela; también, buenas maneras',
      definitionPt: 'formação na escola; também, bons modos',
      translationPt: 'educação', english: 'education; manners', gender: 'f', topics: ['work', 'people'],
      examples: [
        x('La ____ cambia un país.', 'educación', 'A educação muda um país.'),
        x('Es una falta de ____.', 'educación', 'É uma falta de educação.'),
        x('Trabaja en el Ministerio de ____.', 'Educación', 'Trabalha no Ministério da Educação.'),
      ],
    }),
    s('habilidad', 'noun', {
      definition: 'capacidad de hacer algo bien',
      definitionPt: 'capacidade de fazer algo bem',
      translationPt: 'habilidade', english: 'skill', gender: 'f', topics: ['work'],
      examples: [
        x('Tiene ____ con las manos.', 'habilidad', 'Tem habilidade com as mãos.'),
        x('Escuchar es una ____.', 'habilidad', 'Escutar é uma habilidade.'),
        x('Practica cuatro ____ al día.', 'habilidades', 'Pratica quatro habilidades por dia.'),
      ],
    }),
    s('talento', 'noun', {
      definition: 'capacidad especial que se tiene de forma natural',
      definitionPt: 'capacidade especial que se tem de forma natural',
      translationPt: 'talento', english: 'talent', gender: 'm', topics: ['work'],
      examples: [
        x('Tiene ____ para los idiomas.', 'talento', 'Tem talento para idiomas.'),
        x('El ____ sin trabajo no basta.', 'talento', 'O talento sem trabalho não basta.'),
        x('Buscan ____ en las escuelas.', 'talentos', 'Procuram talentos nas escolas.'),
      ],
    }),
    s('memoria', 'noun', {
      definition: 'capacidad de recordar',
      definitionPt: 'capacidade de lembrar',
      translationPt: 'memória', english: 'memory', gender: 'f', topics: ['health'],
      examples: [
        x('Tengo mala ____ para los nombres.', 'memoria', 'Tenho memória ruim para nomes.'),
        x('Se sabe el poema de ____.', 'memoria', 'Sabe o poema de cor.'),
        x('Escribió sus ____ a los noventa.', 'memorias', 'Escreveu as suas memórias aos noventa.', 'pp'),
      ],
      note: 'Saber de cor = saber de memoria. A lembrança de um momento é recuerdo.',
    }),
    s('texto', 'noun', {
      definition: 'conjunto de palabras escritas',
      definitionPt: 'conjunto de palavras escritas',
      translationPt: 'texto', english: 'text', gender: 'm', topics: ['communication'],
      examples: [
        x('El ____ habla de un volcán.', 'texto', 'O texto fala de um vulcão.'),
        x('Traducimos ____ cortos.', 'textos', 'Traduzimos textos curtos.'),
        x('Escribe un ____ sobre tu barrio.', 'texto', 'Escreva um texto sobre o seu bairro.', 'i'),
      ],
    }),
    s('lectura', 'noun', {
      definition: 'acción de leer',
      definitionPt: 'ação de ler',
      translationPt: 'leitura', english: 'reading', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ me ayuda a dormir.', 'lectura', 'A leitura me ajuda a dormir.'),
        x('Hoy tenemos dos ____.', 'lecturas', 'Hoje temos duas leituras.'),
        x('Es una ____ fácil.', 'lectura', 'É uma leitura fácil.'),
      ],
    }),
    s('diccionario', 'noun', {
      definition: 'libro que explica las palabras',
      definitionPt: 'livro que explica as palavras',
      translationPt: 'dicionário', english: 'dictionary', gender: 'm', topics: ['communication'],
      examples: [
        x('Búscalo en el ____.', 'diccionario', 'Procure no dicionário.', 'i'),
        x('Mi ____ tiene manchas de café.', 'diccionario', 'Meu dicionário tem manchas de café.'),
        x('Los ____ cambian cada año.', 'diccionarios', 'Os dicionários mudam a cada ano.'),
      ],
    }),
    s('capítulo', 'noun', {
      definition: 'parte de un libro o de una serie',
      definitionPt: 'parte de um livro ou de uma série',
      translationPt: 'capítulo; episódio', english: 'chapter; episode', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Voy por el ____ cinco.', 'capítulo', 'Estou no capítulo cinco.'),
        x('Vimos tres ____ seguidos.', 'capítulos', 'Vimos três episódios seguidos.', 'pp'),
        x('El último ____ es triste.', 'capítulo', 'O último capítulo é triste.'),
      ],
    }),
    s('tema', 'noun', {
      definition: 'aquello de lo que se habla',
      definitionPt: 'aquilo de que se fala',
      translationPt: 'tema, assunto', english: 'topic, theme', gender: 'm', topics: ['communication'],
      examples: [
        x('Cambiemos de ____.', 'tema', 'Vamos mudar de assunto.'),
        x('El ____ de hoy es el pasado.', 'tema', 'O tema de hoje é o passado.'),
        x('Hablan de ____ serios.', 'temas', 'Falam de temas sérios.'),
      ],
    }),
    s('regla', 'noun', {
      definition: 'lo que se debe cumplir; también, objeto para medir líneas',
      definitionPt: 'o que se deve cumprir; também, objeto para medir linhas',
      translationPt: 'regra; régua', english: 'rule; ruler', gender: 'f', topics: ['communication'],
      examples: [
        x('Cada ____ tiene excepciones.', 'regla', 'Cada regra tem exceções.'),
        x('Las ____ del juego son simples.', 'reglas', 'As regras do jogo são simples.'),
        x('¿Me prestas la ____?', 'regla', 'Você me empresta a régua?'),
      ],
    }),
    s('explicación', 'noun', {
      definition: 'palabras que hacen entender algo',
      definitionPt: 'palavras que fazem entender algo',
      translationPt: 'explicação', english: 'explanation', gender: 'f', topics: ['communication'],
      examples: [
        x('Gracias por la ____.', 'explicación', 'Obrigado pela explicação.'),
        x('No quiero ____.', 'explicaciones', 'Não quero explicações.'),
        x('Su ____ fue muy clara.', 'explicación', 'A explicação dele foi muito clara.', 'pp'),
      ],
    }),
    s('conocimiento', 'noun', {
      definition: 'lo que uno sabe',
      definitionPt: 'o que alguém sabe',
      translationPt: 'conhecimento', english: 'knowledge', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ no pesa.', 'conocimiento', 'O conhecimento não pesa.'),
        x('Tiene ____ de mecánica.', 'conocimientos', 'Tem conhecimentos de mecânica.'),
        x('Comparte su ____ gratis.', 'conocimiento', 'Compartilha o seu conhecimento de graça.'),
      ],
    }),
    s('inteligencia', 'noun', {
      definition: 'capacidad de entender y aprender',
      definitionPt: 'capacidade de entender e aprender',
      translationPt: 'inteligência', english: 'intelligence', gender: 'f', topics: ['health'],
      examples: [
        x('Hay muchos tipos de ____.', 'inteligencia', 'Há muitos tipos de inteligência.'),
        x('La ____ artificial ayuda a estudiar.', 'inteligencia', 'A inteligência artificial ajuda a estudar.'),
        x('Admiro su ____.', 'inteligencia', 'Admiro a inteligência dele.'),
      ],
    }),
    s('colegio', 'noun', {
      definition: 'lugar donde estudian los niños',
      definitionPt: 'lugar onde as crianças estudam',
      translationPt: 'colégio, escola', english: 'school', gender: 'm', topics: ['places', 'work'],
      synonyms: { escuela: 'escola' },
      examples: [
        x('Los niños vuelven del ____ a pie.', 'colegio', 'As crianças voltam do colégio a pé.'),
        x('Mi ____ tenía un naranjo.', 'colegio', 'Meu colégio tinha uma laranjeira.', 'im'),
        x('Los ____ cierran en Semana Santa.', 'colegios', 'Os colégios fecham na Semana Santa.'),
      ],
    }),
    s('instituto', 'noun', {
      definition: 'centro de estudios',
      definitionPt: 'centro de estudos',
      translationPt: 'instituto', english: 'institute; high school', gender: 'm', topics: ['places', 'work'],
      examples: [
        x('El ____ ofrece clases de maya.', 'instituto', 'O instituto oferece aulas de maia.'),
        x('Hay varios ____ de idiomas.', 'institutos', 'Há vários institutos de idiomas.'),
        x('Trabaja en un ____ de ciencias.', 'instituto', 'Trabalha em um instituto de ciências.'),
      ],
      note: 'Na Espanha, instituto é a escola de ensino médio.',
    }),
    s('pronunciar', 'verb', {
      definition: 'decir los sonidos de una palabra',
      definitionPt: 'dizer os sons de uma palavra',
      translationPt: 'pronunciar', english: 'to pronounce', topics: ['communication'],
      examples: [
        x('¿Cómo se ____ tu nombre?', 'pronuncia', 'Como se pronuncia o seu nome?'),
        x('No sé ____ "ferrocarril".', 'pronunciar', 'Não sei pronunciar "ferrocarril".', 'inf'),
        x('____ cada letra con cuidado.', 'Pronunció', 'Pronunciou cada letra com cuidado.', 'pp'),
      ],
    }),
    s('corregir', 'verb', {
      definition: 'señalar y arreglar errores',
      definitionPt: 'apontar e consertar erros',
      translationPt: 'corrigir', english: 'to correct', topics: ['communication', 'work'],
      examples: [
        x('La maestra ____ con lápiz verde.', 'corrige', 'A professora corrige com lápis verde.'),
        x('____ mis errores, por favor.', 'Corrige', 'Corrija os meus erros, por favor.', 'i'),
        x('____ todos los exámenes en una noche.', 'Corrigió', 'Corrigiu todas as provas em uma noite.', 'pp'),
      ],
    }),
    s('repasar', 'verb', {
      definition: 'mirar otra vez lo que ya estudiamos',
      definitionPt: 'olhar de novo o que já estudamos',
      translationPt: 'revisar, repassar', english: 'to review', topics: ['work'],
      examples: [
        x('____ los verbos en el bus.', 'Repaso', 'Reviso os verbos no ônibus.'),
        x('____ la lección antes del examen.', 'Repasamos', 'Revisamos a lição antes da prova.'),
        x('Tengo que ____ todo.', 'repasar', 'Tenho que revisar tudo.', 'inf'),
      ],
    }),
    s('subrayar', 'verb', {
      definition: 'poner una línea debajo de una palabra',
      definitionPt: 'pôr uma linha embaixo de uma palavra',
      translationPt: 'sublinhar, grifar', english: 'to underline', topics: ['communication'],
      examples: [
        x('____ los verbos.', 'Subraya', 'Sublinhe os verbos.', 'i'),
        x('Yo ____ los libros con lápiz.', 'subrayo', 'Eu sublinho os livros a lápis.'),
        x('Alguien ____ toda la página.', 'subrayó', 'Alguém sublinhou a página inteira.', 'pp'),
      ],
    }),
    s('suspender', 'verb', {
      definition: 'parar algo por un tiempo; también, no aprobar un examen',
      definitionPt: 'parar algo por um tempo; também, não passar em uma prova',
      translationPt: 'suspender; ser reprovado', english: 'to suspend; to fail', topics: ['work'],
      examples: [
        x('____ las clases por el volcán.', 'Suspendieron', 'Suspenderam as aulas por causa do vulcão.', 'pp'),
        x('____ matemáticas dos veces.', 'Suspendí', 'Fui reprovado em matemática duas vezes.', 'pp'),
        x('Van a ____ el viaje.', 'suspender', 'Vão suspender a viagem.', 'inf'),
      ],
      note: '"Reprovar na prova" é suspender na Espanha; reprobar no México, na Colômbia e em outros países.',
    }),
    s('resumir', 'verb', {
      definition: 'decir lo más importante en pocas palabras',
      definitionPt: 'dizer o mais importante em poucas palavras',
      translationPt: 'resumir', english: 'to summarize', topics: ['communication'],
      examples: [
        x('____ el texto en tres líneas.', 'Resume', 'Resuma o texto em três linhas.', 'i'),
        x('____ la reunión en una frase.', 'Resumió', 'Resumiu a reunião em uma frase.', 'pp'),
        x('¿Me lo puedes ____?', 'resumir', 'Você pode resumir para mim?', 'inf'),
      ],
    }),
    s('intención', 'noun', {
      definition: 'lo que alguien quiere hacer',
      definitionPt: 'o que alguém quer fazer',
      translationPt: 'intenção', english: 'intention', gender: 'f', topics: ['communication'],
      examples: [
        x('No fue mi ____.', 'intención', 'Não foi minha intenção.', 'pp'),
        x('Tiene buenas ____.', 'intenciones', 'Tem boas intenções.'),
        x('Tengo la ____ de volver.', 'intención', 'Tenho a intenção de voltar.'),
      ],
    }),
    s('traducir', 'verb', {
      definition: 'pasar un texto a otro idioma',
      definitionPt: 'passar um texto para outro idioma',
      translationPt: 'traduzir', english: 'to translate', topics: ['communication'],
      examples: [
        x('____ mentalmente del portugués.', 'Traduzco', 'Traduzo mentalmente do português.'),
        x('¿Quién ____ este menú?', 'tradujo', 'Quem traduziu este cardápio?', 'pp'),
        x('Es difícil ____ un chiste.', 'traducir', 'É difícil traduzir uma piada.', 'inf'),
      ],
    }),
    s('dictar', 'verb', {
      definition: 'leer algo para que otro lo escriba',
      definitionPt: 'ler algo para que outro escreva',
      translationPt: 'ditar', english: 'to dictate', topics: ['communication'],
      examples: [
        x('La profesora ____ despacio.', 'dicta', 'A professora dita devagar.'),
        x('Me ____ la dirección por teléfono.', 'dictó', 'Ele me ditou o endereço por telefone.', 'pp'),
        x('Mi jefe ____ cartas mientras camina.', 'dicta', 'Meu chefe dita cartas enquanto anda.'),
      ],
    }),
    s('concentrarse', 'verb', {
      definition: 'poner toda la atención en algo',
      definitionPt: 'pôr toda a atenção em algo',
      translationPt: 'concentrar-se', english: 'to concentrate', topics: ['health'],
      examples: [
        x('No me ____ con tanto ruido.', 'concentro', 'Não me concentro com tanto barulho.'),
        x('Se ____ mejor de noche.', 'concentra', 'Ele se concentra melhor à noite.'),
        x('Me ____ en una sola cosa.', 'concentré', 'Eu me concentrei em uma só coisa.', 'pp'),
      ],
    }),
    s('asistir', 'verb', {
      definition: 'estar presente en una clase o un acto',
      definitionPt: 'estar presente em uma aula ou evento',
      translationPt: 'comparecer, frequentar', english: 'to attend', topics: ['actions'],
      examples: [
        x('____ a clase todos los días.', 'Asisto', 'Frequento a aula todos os dias.'),
        x('Solo ____ tres alumnos.', 'asistieron', 'Só compareceram três alunos.', 'pp'),
        x('No puedo ____ a la reunión.', 'asistir', 'Não posso comparecer à reunião.', 'inf'),
      ],
      note: 'Falso amigo: assistir a um filme é ver una película.',
    }),
    s('capacidad', 'noun', {
      definition: 'lo que alguien puede hacer; también, cantidad que cabe en algo',
      definitionPt: 'o que alguém pode fazer; também, quantidade que cabe em algo',
      translationPt: 'capacidade', english: 'ability; capacity', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Tiene una gran ____ de trabajo.', 'capacidad', 'Tem uma grande capacidade de trabalho.'),
        x('La sala tiene ____ para veinte.', 'capacidad', 'A sala tem capacidade para vinte.'),
        x('Confía en tus ____.', 'capacidades', 'Confie nas suas capacidades.', 'i'),
      ],
    }),
    s('escolar', 'adjective', {
      definition: 'de los alumnos y sus clases',
      definitionPt: 'dos alunos e das suas aulas',
      translationPt: 'escolar', english: 'school', topics: ['work'],
      examples: [
        x('El autobús ____ pasa a las siete.', 'escolar', 'O ônibus escolar passa às sete.'),
        x('Compramos los útiles ____.', 'escolares', 'Compramos o material escolar.'),
        x('El año ____ empieza en enero.', 'escolar', 'O ano escolar começa em janeiro.'),
      ],
    }),
    s('educativo', 'adjective', {
      definition: 'que ayuda a aprender',
      definitionPt: 'que ajuda a aprender',
      translationPt: 'educativo', english: 'educational', topics: ['work'],
      examples: [
        x('Es un juego ____.', 'educativo', 'É um jogo educativo.'),
        x('Ven programas ____.', 'educativos', 'Veem programas educativos.'),
        x('La visita fue muy ____.', 'educativa', 'A visita foi muito educativa.', 'pp'),
      ],
    }),
    s('dificultad', 'noun', {
      definition: 'lo que hace que algo no sea fácil',
      definitionPt: 'o que faz algo não ser fácil',
      translationPt: 'dificuldade', english: 'difficulty', gender: 'f', topics: ['descriptions'],
      antonym: ['facilidad', 'facilidade'],
      examples: [
        x('Habla con ____.', 'dificultad', 'Fala com dificuldade.'),
        x('La ____ está en los verbos.', 'dificultad', 'A dificuldade está nos verbos.'),
        x('Pasaron muchas ____.', 'dificultades', 'Passaram muitas dificuldades.', 'pp'),
      ],
    }),
    s('oral', 'adjective', {
      definition: 'hablado, no escrito',
      definitionPt: 'falado, não escrito',
      translationPt: 'oral', english: 'oral, spoken', topics: ['communication'],
      antonym: ['escrito', 'escrito'],
      examples: [
        x('El examen ____ dura diez minutos.', 'oral', 'A prova oral dura dez minutos.'),
        x('Es una tradición ____.', 'oral', 'É uma tradição oral.'),
        x('Hacemos ejercicios ____.', 'orales', 'Fazemos exercícios orais.'),
      ],
    }),
    s('nativo', 'adjective', {
      definition: 'que nació en ese lugar o habla esa lengua desde niño',
      definitionPt: 'que nasceu nesse lugar ou fala essa língua desde criança',
      translationPt: 'nativo', english: 'native', topics: ['people'],
      examples: [
        x('Es una profesora ____.', 'nativa', 'É uma professora nativa.'),
        x('Practico con hablantes ____.', 'nativos', 'Pratico com falantes nativos.'),
        x('El cacao es ____ de América.', 'nativo', 'O cacau é nativo da América.'),
      ],
    }),
    s('correctamente', 'adverb', {
      definition: 'bien, sin errores',
      definitionPt: 'bem, sem erros',
      translationPt: 'corretamente', english: 'correctly', topics: ['descriptions'],
      examples: [
        x('Respondió ____ a todo.', 'correctamente', 'Respondeu corretamente a tudo.', 'pp'),
        x('Escribe ____ tu nombre.', 'correctamente', 'Escreva corretamente o seu nome.', 'i'),
        x('Nadie lo pronuncia ____.', 'correctamente', 'Ninguém pronuncia corretamente.'),
      ],
    }),
    s('básicamente', 'adverb', {
      definition: 'en resumen, en lo más importante',
      definitionPt: 'em resumo, no mais importante',
      translationPt: 'basicamente', english: 'basically', topics: ['communication'],
      examples: [
        x('____, es un problema de dinero.', 'Básicamente', 'Basicamente, é um problema de dinheiro.'),
        x('Comemos ____ frijoles y tortillas.', 'básicamente', 'Comemos basicamente feijão e tortilhas.'),
        x('Es, ____, lo mismo.', 'básicamente', 'É, basicamente, a mesma coisa.'),
      ],
    }),
    s('atento', 'adjective', {
      definition: 'que escucha o mira con interés; también, amable',
      definitionPt: 'que escuta ou olha com interesse; também, gentil',
      translationPt: 'atento; atencioso', english: 'attentive', topics: ['people'],
      antonym: ['distraído', 'distraído'],
      examples: [
        x('Es una alumna muy ____.', 'atenta', 'É uma aluna muito atenta.'),
        x('Esté ____ al anuncio.', 'atento', 'Fique atento ao anúncio.', 'i'),
        x('Los camareros son muy ____.', 'atentos', 'Os garçons são muito atenciosos.'),
      ],
    }),
  ],
  ...antiguaTalk,
}
