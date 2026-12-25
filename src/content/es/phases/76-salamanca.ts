import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { salamancaTalk } from '../phrases/b2-salamanca.ts'

// City 76: Salamanca. University, thesis and debate.

const s = spanishSense('B2')

export const phase76: Phase = {
  id: 'es:b2:26',
  number: 76,
  cefr: 'B2',
  city: 'Salamanca',
  region: 'Espanha',
  arrival: 'Uma universidade de oito séculos com um sapinho escondido na fachada: quem o encontra passa nas provas, dizem. A pedra fica dourada ao pôr do sol e todo bar parece sala de aula. Ou o contrário.',
  senses: [
    s('catedrático', 'noun', {
      definition: 'profesor con el puesto más alto de la universidad',
      definitionPt: 'professor com o cargo mais alto da universidade',
      translationPt: 'professor titular, catedrático', english: 'full professor', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ pierde siempre las gafas.', 'catedrático', 'O professor titular sempre perde os óculos.'),
        x('Una ____ corrigió al ministro.', 'catedrática', 'Uma professora titular corrigiu o ministro.', 'pp', { wrong: ['profesora', 'periodista', 'dentista'] }),
        x('Los ____ comen a las tres.', 'catedráticos', 'Os professores titulares almoçam às três.'),
      ],
    }),
    s('rector', 'noun', {
      definition: 'persona que dirige una universidad',
      definitionPt: 'pessoa que dirige uma universidade',
      translationPt: 'reitor', english: 'university president, rector', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ abrió el curso con un poema.', 'rector', 'O reitor abriu o ano letivo com um poema.', 'pp'),
        x('La ____ fue alumna aquí.', 'rectora', 'A reitora foi aluna aqui.', 'pp', { wrong: ['vecina', 'profesora', 'periodista'] }),
        x('Los ____ piden más becas.', 'rectores', 'Os reitores pedem mais bolsas.'),
      ],
    }),
    s('docente', 'noun', {
      definition: 'persona que enseña',
      definitionPt: 'pessoa que ensina',
      translationPt: 'docente, professor', english: 'teacher', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Faltan ____ en los pueblos.', 'docentes', 'Faltam docentes nas cidadezinhas.'),
        x('La ____ aprendió lengua de signos.', 'docente', 'A docente aprendeu língua de sinais.', 'pp'),
        x('Un buen ____ también escucha.', 'docente', 'Um bom docente também escuta.'),
      ],
    }),
    s('tesis', 'noun', {
      definition: 'trabajo largo de investigación para la universidad; también, idea que se defiende',
      definitionPt: 'trabalho longo de pesquisa para a universidade; também, ideia que se defende',
      translationPt: 'tese', english: 'thesis', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x('Su ____ tiene seiscientas páginas.', 'tesis', 'A tese dela tem seiscentas páginas.'),
        x('Defendió la ____ en pijama.', 'tesis', 'Defendeu a tese de pijama.', 'pp'),
        x('Dos ____ dicen lo contrario.', 'tesis', 'Duas teses dizem o contrário.'),
      ],
    }),
    s('doctorado', 'noun', {
      definition: 'título más alto de la universidad',
      definitionPt: 'título mais alto da universidade',
      translationPt: 'doutorado', english: 'PhD, doctorate', gender: 'm', topics: ['work'],
      examples: [
        x('Terminó el ____ a los sesenta.', 'doctorado', 'Terminou o doutorado aos sessenta.', 'pp'),
        x('Hace un ____ sobre abejas.', 'doctorado', 'Faz um doutorado sobre abelhas.'),
        x('El ____ le quitó el pelo.', 'doctorado', 'O doutorado tirou o cabelo dele.', 'pp'),
      ],
    }),
    s('doctor', 'noun', {
      definition: 'médico; también, persona con el título más alto de la universidad',
      definitionPt: 'médico; também, pessoa com o título mais alto da universidade',
      translationPt: 'doutor', english: 'doctor', gender: 'm', topics: ['work', 'health'],
      examples: [
        x('____, ¿es grave?', 'Doctor', 'Doutor, é grave?'),
        x('La ____ en historia cocina fatal.', 'doctora', 'A doutora em história cozinha pessimamente.', 'p', { wrong: ['abogada', 'bailarina', 'enfermera'] }),
        x('Dos ____ discutían por un hueso.', 'doctores', 'Dois doutores discutiam por um osso.', 'im'),
      ],
    }),
    s('licenciado', 'noun', {
      definition: 'persona que terminó una carrera universitaria',
      definitionPt: 'pessoa que terminou um curso universitário',
      translationPt: 'formado, graduado', english: 'graduate', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Es ____ en química.', 'licenciado', 'É formado em química.'),
        x('Hay muchos ____ sin trabajo.', 'licenciados', 'Há muitos formados sem trabalho.'),
        x('La ____ abrió un bar.', 'licenciada', 'A formada abriu um bar.', 'pp', { wrong: ['dentista', 'cocinera', 'abogada'] }),
      ],
      note: 'No México, licenciado é tratamento de respeito, como "doutor" no Brasil.',
    }),
    s('matrícula', 'noun', {
      definition: 'inscripción en un curso; también, número de un coche',
      definitionPt: 'inscrição num curso; também, número de um carro',
      translationPt: 'matrícula; placa', english: 'enrollment; license plate', gender: 'f', topics: ['work', 'transport'],
      examples: [
        x('La ____ cuesta mil euros.', 'matrícula', 'A matrícula custa mil euros.'),
        x('Apunté la ____ del coche.', 'matrícula', 'Anotei a placa do carro.', 'pp'),
        x('Se cierran las ____ el viernes.', 'matrículas', 'As matrículas se encerram na sexta.'),
      ],
    }),
    s('aula', 'noun', {
      definition: 'sala donde se dan clases',
      definitionPt: 'sala onde se dão aulas',
      translationPt: 'sala de aula', english: 'classroom', gender: 'f', topics: ['places', 'work'],
      examples: [
        x('El ____ huele a tiza.', 'aula', 'A sala de aula cheira a giz.'),
        x('Las ____ antiguas no tienen ventanas.', 'aulas', 'As salas de aula antigas não têm janelas.'),
        x('Se durmió en el ____.', 'aula', 'Dormiu na sala de aula.', 'pp'),
      ],
      note: 'Em espanhol aula é a sala; a aula em si é clase.',
    }),
    s('campus', 'noun', {
      definition: 'terreno con los edificios de una universidad',
      definitionPt: 'terreno com os prédios de uma universidade',
      translationPt: 'campus', english: 'campus', gender: 'm', topics: ['places'],
      examples: [
        x('El ____ tiene su propio lago.', 'campus', 'O campus tem o seu próprio lago.'),
        x('Vive dentro del ____.', 'campus', 'Mora dentro do campus.'),
        x('Cruza el ____ en patinete.', 'campus', 'Atravessa o campus de patinete.'),
      ],
    }),
    s('argumento', 'noun', {
      definition: 'razón para defender una idea; también, historia de una película o libro',
      definitionPt: 'razão para defender uma ideia; também, história de um filme ou livro',
      translationPt: 'argumento; enredo', english: 'argument; plot', gender: 'm', topics: ['communication', 'hobbies'],
      examples: [
        x('Ese ____ no me convence.', 'argumento', 'Esse argumento não me convence.'),
        x('El ____ de la novela es simple.', 'argumento', 'O enredo do romance é simples.'),
        x('Gritar no es un ____.', 'argumento', 'Gritar não é um argumento.'),
      ],
    }),
    s('argumentar', 'verb', {
      definition: 'dar razones para defender una idea',
      definitionPt: 'dar razões para defender uma ideia',
      translationPt: 'argumentar', english: 'to argue (a point)', topics: ['communication'],
      examples: [
        x('____ mejor que un abogado.', 'Argumenta', 'Argumenta melhor que um advogado.'),
        x('____ que el perro tenía razón.', 'Argumentó', 'Argumentou que o cachorro tinha razão.', 'pp'),
        x('Aquí se aprende a ____.', 'argumentar', 'Aqui se aprende a argumentar.', 'inf'),
      ],
    }),
    s('razonar', 'verb', {
      definition: 'pensar con lógica para llegar a una conclusión',
      definitionPt: 'pensar com lógica para chegar a uma conclusão',
      translationPt: 'raciocinar', english: 'to reason', topics: ['communication'],
      examples: [
        x('Con hambre no ____ bien.', 'razono', 'Com fome não raciocino bem.'),
        x('Intenté ____ con el gato.', 'razonar', 'Tentei raciocinar com o gato.', 'inf'),
        x('____ tu respuesta en diez líneas.', 'Razona', 'Justifique a sua resposta em dez linhas.', 'i'),
      ],
    }),
    s('razonamiento', 'noun', {
      definition: 'serie de ideas lógicas que llevan a una conclusión',
      definitionPt: 'série de ideias lógicas que levam a uma conclusão',
      translationPt: 'raciocínio', english: 'reasoning', gender: 'm', topics: ['communication'],
      examples: [
        x('Tu ____ tiene un agujero.', 'razonamiento', 'O seu raciocínio tem um furo.'),
        x('Seguí su ____ hasta la mitad.', 'razonamiento', 'Acompanhei o raciocínio dele até a metade.', 'pp'),
        x('Los ____ largos me pierden.', 'razonamientos', 'Os raciocínios longos me deixam perdido.'),
      ],
    }),
    s('demostración', 'noun', {
      definition: 'prueba de que algo es verdad; también, acción de enseñar cómo funciona algo',
      definitionPt: 'prova de que algo é verdade; também, ação de mostrar como algo funciona',
      translationPt: 'demonstração', english: 'proof; demonstration', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('La ____ ocupa tres pizarras.', 'demostración', 'A demonstração ocupa três lousas.'),
        x('Hizo una ____ con agua.', 'demostración', 'Fez uma demonstração com água.', 'pp'),
        x('Fue una ____ de cariño.', 'demostración', 'Foi uma demonstração de carinho.', 'pp'),
      ],
    }),
    s('coherente', 'adjective', {
      definition: 'con ideas que encajan bien entre sí',
      definitionPt: 'com ideias que se encaixam bem entre si',
      translationPt: 'coerente', english: 'consistent, coherent', topics: ['communication', 'people'],
      antonym: ['incoherente', 'incoerente'],
      examples: [
        x('Su discurso fue ____.', 'coherente', 'O discurso dele foi coerente.', 'pp'),
        x('Sé ____ con lo que piensas.', 'coherente', 'Seja coerente com o que você pensa.', 'i'),
        x('Dieron respuestas poco ____.', 'coherentes', 'Deram respostas pouco coerentes.', 'pp'),
      ],
    }),
    s('contradicción', 'noun', {
      definition: 'hecho de decir o hacer dos cosas que se oponen',
      definitionPt: 'fato de dizer ou fazer duas coisas que se opõem',
      translationPt: 'contradição', english: 'contradiction', gender: 'f', topics: ['communication'],
      examples: [
        x('Tu plan es pura ____.', 'contradicción', 'O seu plano é pura contradição.'),
        x('Encontré una ____ en la página dos.', 'contradicción', 'Encontrei uma contradição na página dois.', 'pp'),
        x('Está lleno de ____, como todos.', 'contradicciones', 'É cheio de contradições, como todos.'),
      ],
    }),
    s('contradecir', 'verb', {
      definition: 'decir lo contrario de lo que otro dice',
      definitionPt: 'dizer o contrário do que outro diz',
      translationPt: 'contradizer', english: 'to contradict', topics: ['communication'],
      examples: [
        x('Los datos ____ la teoría.', 'contradicen', 'Os dados contradizem a teoria.'),
        x('Nadie se atreve a ____ a la abuela.', 'contradecir', 'Ninguém se atreve a contradizer a avó.', 'inf'),
        x('Se ____ cada cinco minutos.', 'contradice', 'Ele se contradiz a cada cinco minutos.'),
      ],
    }),
    s('contradictorio', 'adjective', {
      definition: 'que dice o muestra dos cosas opuestas',
      definitionPt: 'que diz ou mostra duas coisas opostas',
      translationPt: 'contraditório', english: 'contradictory', topics: ['communication', 'descriptions'],
      examples: [
        x('Recibimos órdenes ____.', 'contradictorias', 'Recebemos ordens contraditórias.', 'pp'),
        x('Es un personaje ____.', 'contradictorio', 'É um personagem contraditório.'),
        x('Tengo sentimientos ____.', 'contradictorios', 'Tenho sentimentos contraditórios.'),
      ],
    }),
    s('afirmar', 'verb', {
      definition: 'decir algo con seguridad',
      definitionPt: 'dizer algo com segurança',
      translationPt: 'afirmar', english: 'to state, to claim', topics: ['communication'],
      antonym: ['negar', 'negar'],
      examples: [
        x('____ que vio un ovni.', 'Afirma', 'Afirma que viu um óvni.'),
        x('No puedo ____ nada sin pruebas.', 'afirmar', 'Não posso afirmar nada sem provas.'),
        x('Varios testigos lo ____.', 'afirmaron', 'Várias testemunhas afirmaram isso.', 'pp'),
      ],
    }),
    s('afirmación', 'noun', {
      definition: 'frase que dice que algo es verdad',
      definitionPt: 'frase que diz que algo é verdade',
      translationPt: 'afirmação', english: 'statement, claim', gender: 'f', topics: ['communication'],
      antonym: ['negación', 'negação'],
      examples: [
        x('Esa ____ necesita una fuente.', 'afirmación', 'Essa afirmação precisa de uma fonte.'),
        x('Hizo ____ muy graves.', 'afirmaciones', 'Fez afirmações muito graves.', 'pp'),
        x('Marca las ____ falsas.', 'afirmaciones', 'Marque as afirmações falsas.', 'i'),
      ],
    }),
    s('cuestionar', 'verb', {
      definition: 'poner en duda algo que otros aceptan',
      definitionPt: 'pôr em dúvida algo que outros aceitam',
      translationPt: 'questionar', english: 'to question', topics: ['communication'],
      synonyms: { 'dudar de': 'duvidar de' }, antonym: ['aceptar', 'aceitar'],
      examples: [
        x('____ todo, hasta el menú.', 'Cuestiona', 'Questiona tudo, até o cardápio.'),
        x('Nadie ____ al rector.', 'cuestionó', 'Ninguém questionou o reitor.', 'pp'),
        x('Es sano ____ las costumbres.', 'cuestionar', 'É saudável questionar os costumes.'),
      ],
    }),
    s('objeción', 'noun', {
      definition: 'razón que se da en contra de algo',
      definitionPt: 'razão que se dá contra algo',
      translationPt: 'objeção', english: 'objection', gender: 'f', topics: ['communication'],
      examples: [
        x('¿Alguna ____?', 'objeción', 'Alguma objeção?'),
        x('Tengo una sola ____.', 'objeción', 'Tenho uma única objeção.'),
        x('Contestó a todas las ____.', 'objeciones', 'Respondeu a todas as objeções.', 'pp'),
      ],
    }),
    s('prestigio', 'noun', {
      definition: 'buena fama por hacer algo muy bien',
      definitionPt: 'boa fama por fazer algo muito bem',
      translationPt: 'prestígio', english: 'prestige', gender: 'm', topics: ['people', 'descriptions'],
      examples: [
        x('La universidad ganó ____.', 'prestigio', 'A universidade ganhou prestígio.', 'pp'),
        x('El ____ no paga las facturas.', 'prestigio', 'O prestígio não paga as contas.'),
        x('Perdió su ____ por una mentira.', 'prestigio', 'Perdeu o prestígio por uma mentira.', 'pp'),
      ],
    }),
    s('prestigioso', 'adjective', {
      definition: 'con muy buena fama',
      definitionPt: 'com ótima fama',
      translationPt: 'prestigioso, renomado', english: 'prestigious', topics: ['descriptions', 'people'],
      examples: [
        x('Recibió un premio ____.', 'prestigioso', 'Recebeu um prêmio prestigioso.', 'pp'),
        x('Publicó en una revista ____.', 'prestigiosa', 'Publicou numa revista renomada.', 'pp'),
        x('Trabaja con científicos ____.', 'prestigiosos', 'Trabalha com cientistas renomados.'),
      ],
    }),
    s('académico', 'adjective', {
      definition: 'relacionado con la universidad y los estudios',
      definitionPt: 'relacionado com a universidade e os estudos',
      translationPt: 'acadêmico', english: 'academic', topics: ['work'],
      examples: [
        x('El año ____ empieza en septiembre.', 'académico', 'O ano acadêmico começa em setembro.'),
        x('Evita ese tono ____ en casa.', 'académico', 'Evite esse tom acadêmico em casa.', 'i'),
        x('Tiene dos títulos ____.', 'académicos', 'Tem dois títulos acadêmicos.'),
      ],
    }),
    s('filosofía', 'noun', {
      definition: 'estudio de las grandes preguntas de la vida',
      definitionPt: 'estudo das grandes perguntas da vida',
      translationPt: 'filosofia', english: 'philosophy', gender: 'f', topics: ['communication'],
      examples: [
        x('Estudió ____ y ahora hace pan.', 'filosofía', 'Estudou filosofia e agora faz pão.', 'pp'),
        x('Mi ____ es dormir bien.', 'filosofía', 'Minha filosofia é dormir bem.'),
        x('La ____ empieza con una duda.', 'filosofía', 'A filosofia começa com uma dúvida.'),
      ],
    }),
    s('filosófico', 'adjective', {
      definition: 'relacionado con las grandes preguntas de la vida',
      definitionPt: 'relacionado com as grandes perguntas da vida',
      translationPt: 'filosófico', english: 'philosophical', topics: ['communication'],
      examples: [
        x('Tras dos copas se pone ____.', 'filosófico', 'Depois de duas taças fica filosófico.'),
        x('Es una pregunta ____.', 'filosófica', 'É uma pergunta filosófica.'),
        x('Escribió cuentos ____.', 'filosóficos', 'Escreveu contos filosóficos.', 'pp'),
      ],
    }),
    s('ensayar', 'verb', {
      definition: 'practicar algo antes de hacerlo en público',
      definitionPt: 'praticar algo antes de fazer em público',
      translationPt: 'ensaiar', english: 'to rehearse', topics: ['actions', 'hobbies'],
      examples: [
        x('____ el discurso en la ducha.', 'Ensayo', 'Ensaio o discurso no chuveiro.'),
        x('____ la obra cien veces.', 'Ensayaron', 'Ensaiaram a peça cem vezes.', 'pp'),
        x('Hay que ____ más la entrada.', 'ensayar', 'É preciso ensaiar mais a entrada.', 'inf'),
      ],
    }),
    s('novato', 'noun', {
      definition: 'persona que acaba de empezar en algo',
      definitionPt: 'pessoa que acabou de começar em algo',
      translationPt: 'novato, calouro', english: 'beginner, rookie', gender: 'm', topics: ['people'],
      antonym: ['veterano', 'veterano'],
      examples: [
        x('Los ____ se pierden el primer día.', 'novatos', 'Os novatos se perdem no primeiro dia.'),
        x('La ____ hizo la mejor pregunta.', 'novata', 'A novata fez a melhor pergunta.', 'pp', { wrong: ['vecina', 'profesora', 'periodista'] }),
        x('Cometí un error de ____.', 'novato', 'Cometi um erro de novato.', 'pp'),
      ],
    }),
    s('veterano', 'noun', {
      definition: 'persona con mucha experiencia en algo',
      definitionPt: 'pessoa com muita experiência em algo',
      translationPt: 'veterano', english: 'veteran', gender: 'm', topics: ['people'],
      antonym: ['novato', 'novato'],
      examples: [
        x('Un ____ me enseñó los atajos.', 'veterano', 'Um veterano me ensinou os atalhos.', 'pp'),
        x('Los ____ se sientan atrás.', 'veteranos', 'Os veteranos se sentam atrás.'),
        x('La ____ del equipo marcó el gol.', 'veterana', 'A veterana do time marcou o gol.', 'pp', { wrong: ['cocinera', 'abogada', 'bailarina'] }),
      ],
    }),
    s('graduarse', 'verb', {
      definition: 'terminar los estudios y recibir el título',
      definitionPt: 'terminar os estudos e receber o título',
      translationPt: 'formar-se', english: 'to graduate', topics: ['work'],
      examples: [
        x('Se ____ con su propia hija.', 'graduó', 'Formou-se com a própria filha.', 'pp'),
        x('Le falta un examen para ____.', 'graduarse', 'Falta uma prova para ele se formar.', 'inf'),
        x('Se ____ cien alumnos hoy.', 'gradúan', 'Cem alunos se formam hoje.'),
      ],
    }),
    s('graduación', 'noun', {
      definition: 'fiesta en que se entregan los títulos; también, cantidad de alcohol o de aumento en unas gafas',
      definitionPt: 'festa em que se entregam os diplomas; também, quantidade de álcool ou grau dos óculos',
      translationPt: 'formatura; grau', english: 'graduation; strength', gender: 'f', topics: ['work', 'descriptions'],
      examples: [
        x('Lloré en su ____.', 'graduación', 'Chorei na formatura dela.', 'pp'),
        x('Mis gafas tienen poca ____.', 'graduación', 'Meus óculos têm pouco grau.'),
        x('En las ____ siempre llueve.', 'graduaciones', 'Nas formaturas sempre chove.'),
      ],
    }),
    s('diploma', 'noun', {
      definition: 'papel que prueba que terminaste un curso',
      definitionPt: 'papel que prova que você terminou um curso',
      translationPt: 'diploma', english: 'diploma', gender: 'm', topics: ['work'],
      examples: [
        x('Colgó el ____ en el baño.', 'diploma', 'Pendurou o diploma no banheiro.', 'pp'),
        x('Le dieron un ____ por no faltar.', 'diploma', 'Deram-lhe um diploma por não faltar.', 'pp'),
        x('La pared está llena de ____.', 'diplomas', 'A parede está cheia de diplomas.'),
      ],
    }),
    s('mencionar', 'verb', {
      definition: 'nombrar algo o a alguien al hablar',
      definitionPt: 'nomear algo ou alguém ao falar',
      translationPt: 'mencionar', english: 'to mention', topics: ['communication'],
      examples: [
        x('No ____ el examen en la cena.', 'menciones', 'Não mencione a prova no jantar.', 'i'),
        x('El libro ____ este puente.', 'menciona', 'O livro menciona esta ponte.'),
        x('Olvidó ____ el precio.', 'mencionar', 'Esqueceu de mencionar o preço.', 'inf'),
      ],
    }),
    s('citar', 'verb', {
      definition: 'repetir las palabras de otro diciendo quién es; también, llamar a alguien a una reunión',
      definitionPt: 'repetir as palavras de outro dizendo quem é; também, chamar alguém para uma reunião',
      translationPt: 'citar; convocar', english: 'to quote; to summon', topics: ['communication'],
      examples: [
        x('____ a Cervantes hasta dormido.', 'Cita', 'Cita Cervantes até dormindo.'),
        x('Me ____ a las ocho en el juzgado.', 'citaron', 'Fui convocado para as oito no fórum.', 'pp'),
        x('Hay que ____ las fuentes.', 'citar', 'É preciso citar as fontes.', 'inf'),
      ],
    }),
    s('asistente', 'noun', {
      definition: 'persona que ayuda a otra en su trabajo; también, quien está en un acto',
      definitionPt: 'pessoa que ajuda outra no trabalho; também, quem está num evento',
      translationPt: 'assistente; participante', english: 'assistant; attendee', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Su ____ sabe más que él.', 'asistente', 'A assistente dele sabe mais que ele.'),
        x('Los ____ aplaudieron por cansancio.', 'asistentes', 'Os participantes aplaudiram por cansaço.', 'pp'),
        x('Busco ____ para el laboratorio.', 'asistente', 'Procuro assistente para o laboratório.'),
      ],
    }),
    s('matemáticas', 'noun', {
      definition: 'ciencia de los números',
      definitionPt: 'ciência dos números',
      translationPt: 'matemática', english: 'math', gender: 'f', topics: ['work'],
      examples: [
        x('Las ____ me dan sueño.', 'matemáticas', 'A matemática me dá sono.'),
        x('Es profesora de ____.', 'matemáticas', 'É professora de matemática.'),
        x('En ____ no se discute, se prueba.', 'matemáticas', 'Em matemática não se discute, se prova.'),
      ],
    }),
    s('gramo', 'noun', {
      definition: 'medida de peso muy pequeña',
      definitionPt: 'medida de peso muito pequena',
      translationPt: 'grama', english: 'gram', gender: 'm', topics: ['descriptions', 'food'],
      examples: [
        x('Añade diez ____ de sal.', 'gramos', 'Acrescente dez gramas de sal.', 'i'),
        x('No le sobra ni un ____ de paciencia.', 'gramo', 'Não lhe sobra nem um grama de paciência.'),
        x('Un ____ de azafrán vale una fortuna.', 'gramo', 'Um grama de açafrão vale uma fortuna.'),
      ],
    }),
    s('formación', 'noun', {
      definition: 'educación que recibe una persona; también, acción de crear algo',
      definitionPt: 'educação que uma pessoa recebe; também, ação de criar algo',
      translationPt: 'formação', english: 'training, education; formation', gender: 'f', topics: ['work'],
      examples: [
        x('Tiene ____ de enfermera.', 'formación', 'Tem formação de enfermeira.'),
        x('Pagan la ____ de los empleados.', 'formación', 'Pagam a formação dos empregados.'),
        x('Estudia la ____ de las nubes.', 'formación', 'Estuda a formação das nuvens.'),
      ],
    }),
    s('evaluación', 'noun', {
      definition: 'acción de medir lo que alguien sabe o lo que vale algo',
      definitionPt: 'ação de medir o que alguém sabe ou o que algo vale',
      translationPt: 'avaliação', english: 'evaluation, assessment', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ será oral.', 'evaluación', 'A avaliação será oral.', 'f'),
        x('Suspendió la primera ____.', 'evaluación', 'Foi reprovado na primeira avaliação.', 'pp'),
        x('Hacen dos ____ al año.', 'evaluaciones', 'Fazem duas avaliações por ano.'),
      ],
    }),
    s('evaluar', 'verb', {
      definition: 'medir lo que alguien sabe o lo que vale algo',
      definitionPt: 'medir o que alguém sabe ou o que algo vale',
      translationPt: 'avaliar', english: 'to evaluate', topics: ['work'],
      examples: [
        x('____ el proyecto en junio.', 'Evalúan', 'Avaliam o projeto em junho.'),
        x('Es difícil ____ la creatividad.', 'evaluar', 'É difícil avaliar a criatividade.'),
        x('El jurado ____ veinte platos.', 'evaluó', 'O júri avaliou vinte pratos.', 'pp'),
      ],
    }),
    s('especialista', 'noun', {
      definition: 'persona que sabe mucho de un tema concreto',
      definitionPt: 'pessoa que sabe muito de um tema específico',
      translationPt: 'especialista', english: 'specialist, expert', gender: 'm', topics: ['work', 'people'],
      synonyms: { experto: 'perito' },
      examples: [
        x('Consulta a un ____.', 'especialista', 'Consulte um especialista.', 'i'),
        x('Es ____ en perder llaves.', 'especialista', 'É especialista em perder chaves.'),
        x('Los ____ no están de acuerdo.', 'especialistas', 'Os especialistas não estão de acordo.'),
      ],
    }),
    s('especializado', 'adjective', {
      definition: 'que trata un tema concreto o sabe mucho de él',
      definitionPt: 'que trata de um tema específico ou sabe muito dele',
      translationPt: 'especializado', english: 'specialized', topics: ['work', 'descriptions'],
      examples: [
        x('Es una librería ____ en mapas.', 'especializada', 'É uma livraria especializada em mapas.'),
        x('Buscan personal ____.', 'especializado', 'Procuram pessoal especializado.'),
        x('Consultó revistas ____.', 'especializadas', 'Consultou revistas especializadas.', 'pp'),
      ],
    }),
    s('coherencia', 'noun', {
      definition: 'buena relación entre las ideas, o entre lo que se dice y lo que se hace',
      definitionPt: 'boa relação entre as ideias, ou entre o que se diz e o que se faz',
      translationPt: 'coerência', english: 'consistency, coherence', gender: 'f', topics: ['communication'],
      antonym: ['incoherencia', 'incoerência'],
      examples: [
        x('Al texto le falta ____.', 'coherencia', 'Falta coerência ao texto.'),
        x('Vive con ____.', 'coherencia', 'Vive com coerência.'),
        x('Le critican su poca ____.', 'coherencia', 'Criticam a pouca coerência dele.'),
      ],
    }),
    s('erudito', 'noun', {
      definition: 'persona que sabe muchísimo de un tema por haber leído mucho',
      definitionPt: 'pessoa que sabe muitíssimo de um tema por ter lido muito',
      translationPt: 'erudito, sábio', english: 'scholar', gender: 'm', topics: ['people'],
      synonyms: { sabio: 'sábio' },
      examples: [
        x('El ____ no sabía freír un huevo.', 'erudito', 'O erudito não sabia fritar um ovo.', 'im'),
        x('Tres ____ estudian este papel.', 'eruditos', 'Três eruditos estudam este papel.'),
        x('Una ____ descifró la carta.', 'erudita', 'Uma erudita decifrou a carta.', 'pp', { wrong: ['abogada', 'bailarina', 'enfermera'] }),
      ],
    }),
    s('ponencia', 'noun', {
      definition: 'charla sobre un tema en un congreso',
      definitionPt: 'palestra sobre um tema num congresso',
      translationPt: 'palestra, apresentação', english: 'talk, paper', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('Su ____ duró el doble.', 'ponencia', 'A palestra dele durou o dobro.', 'pp'),
        x('Presento mi ____ a las nueve.', 'ponencia', 'Apresento a minha palestra às nove.'),
        x('Las ____ están en la web.', 'ponencias', 'As palestras estão no site.'),
      ],
    }),
    s('refutar', 'verb', {
      definition: 'demostrar que una idea es falsa',
      definitionPt: 'demonstrar que uma ideia é falsa',
      translationPt: 'refutar', english: 'to refute', topics: ['communication'],
      examples: [
        x('____ la teoría con una naranja.', 'Refutó', 'Refutou a teoria com uma laranja.', 'pp'),
        x('Es fácil ____ ese dato.', 'refutar', 'É fácil refutar esse dado.'),
        x('Los hechos ____ tu idea.', 'refutan', 'Os fatos refutam a sua ideia.'),
      ],
    }),
    s('bibliografía', 'noun', {
      definition: 'lista de libros sobre un tema',
      definitionPt: 'lista de livros sobre um tema',
      translationPt: 'bibliografia', english: 'bibliography', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('La ____ ocupa veinte páginas.', 'bibliografía', 'A bibliografia ocupa vinte páginas.'),
        x('Olvidaste la ____.', 'bibliografía', 'Você esqueceu a bibliografia.', 'pp'),
        x('Busca una ____ más reciente.', 'bibliografía', 'Procure uma bibliografia mais recente.', 'i'),
      ],
    }),
    s('licenciatura', 'noun', {
      definition: 'título de la universidad tras terminar una carrera',
      definitionPt: 'título da universidade depois de terminar um curso',
      translationPt: 'graduação, bacharelado', english: 'bachelor\'s degree', gender: 'f', topics: ['work'],
      examples: [
        x('Empezó la ____ a los cuarenta.', 'licenciatura', 'Começou a graduação aos quarenta.', 'pp'),
        x('Tiene una ____ en música.', 'licenciatura', 'Tem uma graduação em música.'),
        x('Dos ____ y ningún empleo.', 'licenciaturas', 'Duas graduações e nenhum emprego.'),
      ],
    }),
  ],
  ...salamancaTalk,
}
