import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { bogotaTalk } from '../phrases/b1-bogota.ts'

// City 27: Bogotá. The capital wakes up reading the paper: politics, university, press and public
// opinion.

const s = spanishSense('B1')

export const phase27: Phase = {
  id: 'es:b1:03',
  number: 27,
  cefr: 'B1',
  city: 'Bogotá',
  region: 'Colômbia',
  arrival: 'Bogotá é fria, enorme e adora uma discussão. No café ao lado da universidade, estudantes, jornalistas e aposentados debatem o país; no Museu do Ouro, milhares de peças brilham em silêncio. Hoje você vai dar a sua opinião.',
  senses: [
    s('política', 'noun', {
      definition: 'trabajo de gobernar un país',
      definitionPt: 'trabalho de governar um país',
      translationPt: 'política', english: 'politics', gender: 'f', topics: ['people', 'work'],
      examples: [
        x('En mi casa no se habla de ____.', 'política', 'Na minha casa não se fala de política.'),
        x('Entró en la ____ muy joven.', 'política', 'Entrou na política muito jovem.', 'pp'),
        x('Es una ____ nueva de la empresa.', 'política', 'É uma política nova da empresa.'),
      ],
    }),
    s('ministro', 'noun', {
      definition: 'persona que manda en una parte del gobierno',
      definitionPt: 'pessoa que comanda uma parte do governo',
      translationPt: 'ministro', english: 'minister', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ de Salud es médico.', 'ministro', 'O ministro da Saúde é médico.'),
        x('Los ____ se reúnen los lunes.', 'ministros', 'Os ministros se reúnem às segundas.'),
        x('El ____ no respondió a la prensa.', 'ministro', 'O ministro não respondeu à imprensa.', 'pp'),
      ],
    }),
    s('voto', 'noun', {
      definition: 'decisión de cada persona en unas elecciones',
      definitionPt: 'decisão de cada pessoa em uma eleição',
      translationPt: 'voto', english: 'vote', gender: 'm', topics: ['people'],
      examples: [
        x('Mi ____ es secreto.', 'voto', 'O meu voto é secreto.'),
        x('Ganó por cien ____.', 'votos', 'Ganhou por cem votos.', 'pp'),
        x('Pide el ____ de los jóvenes.', 'voto', 'Pede o voto dos jovens.'),
      ],
    }),
    s('senador', 'noun', {
      definition: 'persona elegida para hacer leyes en el Senado',
      definitionPt: 'pessoa eleita para fazer leis no Senado',
      translationPt: 'senador', english: 'senator', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ habla más de una hora.', 'senador', 'O senador fala mais de uma hora.'),
        x('Varios ____ votaron en contra.', 'senadores', 'Vários senadores votaram contra.', 'pp'),
        x('Conocí a un ____ en el avión.', 'senador', 'Conheci um senador no avião.', 'pp'),
      ],
    }),
    s('congreso', 'noun', {
      definition: 'grupo que hace las leyes; también, reunión grande de expertos',
      definitionPt: 'grupo que faz as leis; também, reunião grande de especialistas',
      translationPt: 'congresso', english: 'congress; conference', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ aprobó la ley de noche.', 'Congreso', 'O Congresso aprovou a lei à noite.', 'pp'),
        x('Voy a un ____ de médicos.', 'congreso', 'Vou a um congresso de médicos.'),
        x('Los ____ llenan los hoteles.', 'congresos', 'Os congressos enchem os hotéis.'),
      ],
    }),
    s('elección', 'noun', {
      definition: 'acción de elegir; en plural, día de votar',
      definitionPt: 'ação de escolher; no plural, dia de votar',
      translationPt: 'escolha; eleição', english: 'choice; election', gender: 'f', topics: ['people'],
      examples: [
        x('Hiciste una buena ____.', 'elección', 'Você fez uma boa escolha.', 'pp'),
        x('Las ____ son en mayo.', 'elecciones', 'As eleições são em maio.'),
        x('No tuve otra ____.', 'elección', 'Não tive outra escolha.', 'pp'),
      ],
    }),
    s('candidato', 'noun', {
      definition: 'persona que quiere ganar un puesto o unas elecciones',
      definitionPt: 'pessoa que quer ganhar um cargo ou uma eleição',
      translationPt: 'candidato', english: 'candidate', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ saluda a todo el barrio.', 'candidato', 'O candidato cumprimenta o bairro todo.'),
        x('Hay seis ____ para el puesto.', 'candidatos', 'Tem seis candidatos para a vaga.'),
        x('No me gusta ningún ____.', 'candidato', 'Não gosto de nenhum candidato.'),
      ],
    }),
    s('gobernador', 'noun', {
      definition: 'persona que manda en una región',
      definitionPt: 'pessoa que comanda uma região',
      translationPt: 'governador', english: 'governor', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ visitó la escuela.', 'gobernador', 'O governador visitou a escola.', 'pp'),
        x('Los ____ piden más dinero.', 'gobernadores', 'Os governadores pedem mais dinheiro.'),
        x('Fue ____ durante ocho años.', 'gobernador', 'Foi governador por oito anos.', 'pp'),
      ],
    }),
    s('presidencia', 'noun', {
      definition: 'cargo de la persona que manda en un país o una empresa',
      definitionPt: 'cargo da pessoa que comanda um país ou uma empresa',
      translationPt: 'presidência', english: 'presidency', gender: 'f', topics: ['work', 'people'],
      examples: [
        x('Llegó a la ____ sin apoyo.', 'presidencia', 'Chegou à presidência sem apoio.', 'pp'),
        x('Dos mujeres luchan por la ____.', 'presidencia', 'Duas mulheres lutam pela presidência.'),
        x('Dejó la ____ del club.', 'presidencia', 'Deixou a presidência do clube.', 'pp'),
      ],
    }),
    s('reforma', 'noun', {
      definition: 'cambio para mejorar algo',
      definitionPt: 'mudança para melhorar algo',
      translationPt: 'reforma', english: 'reform; renovation', gender: 'f', topics: ['people', 'home'],
      examples: [
        x('La ____ de la salud es urgente.', 'reforma', 'A reforma da saúde é urgente.'),
        x('Estamos de ____ en la cocina.', 'reformas', 'Estamos em reforma na cozinha.'),
        x('Nadie entiende la nueva ____.', 'reforma', 'Ninguém entende a nova reforma.'),
      ],
    }),
    s('universidad', 'noun', {
      definition: 'lugar donde se estudia una carrera',
      definitionPt: 'lugar onde se estuda uma carreira',
      translationPt: 'universidade', english: 'university', gender: 'f', topics: ['places', 'work'],
      examples: [
        x('Estudio derecho en la ____.', 'universidad', 'Estudo direito na universidade.'),
        x('Es una de las ____ más antiguas.', 'universidades', 'É uma das universidades mais antigas.'),
        x('Conocí a mi mujer en la ____.', 'universidad', 'Conheci a minha mulher na universidade.', 'pp'),
      ],
    }),
    s('estudio', 'noun', {
      definition: 'trabajo de aprender o investigar; también, piso pequeño',
      definitionPt: 'trabalho de aprender ou pesquisar; também, apartamento pequeno',
      translationPt: 'estudo; quitinete', english: 'study; studio', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('Un ____ dice que dormimos poco.', 'estudio', 'Um estudo diz que dormimos pouco.'),
        x('Dejó los ____ para trabajar.', 'estudios', 'Largou os estudos para trabalhar.', 'pp'),
        x('Vive en un ____ sin cocina.', 'estudio', 'Mora em uma quitinete sem cozinha.'),
      ],
    }),
    s('facultad', 'noun', {
      definition: 'cada parte de una universidad, como la de Medicina',
      definitionPt: 'cada parte de uma universidade, como a de Medicina',
      translationPt: 'faculdade', english: 'school, faculty', gender: 'f', topics: ['places', 'work'],
      examples: [
        x('La ____ de Derecho está en huelga.', 'facultad', 'A faculdade de Direito está em greve.'),
        x('Nos vemos en la ____.', 'facultad', 'Nós nos vemos na faculdade.'),
        x('El campus tiene doce ____.', 'facultades', 'O campus tem doze faculdades.'),
      ],
      note: 'Fazer faculdade = estudiar una carrera, ir a la universidad.',
    }),
    s('alumno', 'noun', {
      definition: 'persona que recibe clases',
      definitionPt: 'pessoa que recebe aulas',
      translationPt: 'aluno', english: 'student, pupil', gender: 'm', topics: ['people', 'work'],
      synonyms: { estudiante: 'estudante' },
      examples: [
        x('El ____ nuevo viene de Cali.', 'alumno', 'O aluno novo vem de Cali.'),
        x('Los ____ discuten con la profesora.', 'alumnos', 'Os alunos discutem com a professora.'),
        x('Fui ____ de tu padre.', 'alumno', 'Fui aluno do seu pai.', 'pp'),
      ],
    }),
    s('conferencia', 'noun', {
      definition: 'charla de un experto ante un público',
      definitionPt: 'palestra de um especialista diante de um público',
      translationPt: 'palestra, conferência', english: 'lecture, talk', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x('La ____ es gratis.', 'conferencia', 'A palestra é grátis.'),
        x('Dio tres ____ sobre el oro.', 'conferencias', 'Deu três palestras sobre o ouro.', 'pp'),
        x('Me dormí en la ____.', 'conferencia', 'Dormi na palestra.', 'pp'),
      ],
      note: 'Palestra é conferencia ou charla. Em espanhol, palestra quase não se usa.',
    }),
    s('periodista', 'noun', {
      definition: 'persona que escribe o da noticias',
      definitionPt: 'pessoa que escreve ou dá notícias',
      translationPt: 'jornalista', english: 'journalist', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('El ____ hace preguntas difíciles.', 'periodista', 'O jornalista faz perguntas difíceis.'),
        x('Los ____ esperan en la puerta.', 'periodistas', 'Os jornalistas esperam na porta.'),
        x('Quiero ser ____ deportivo.', 'periodista', 'Quero ser jornalista esportivo.'),
      ],
    }),
    s('prensa', 'noun', {
      definition: 'los periódicos y los periodistas',
      definitionPt: 'os jornais e os jornalistas',
      translationPt: 'imprensa', english: 'press', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('La ____ publicó las fotos.', 'prensa', 'A imprensa publicou as fotos.', 'pp'),
        x('No creas todo lo que dice la ____.', 'prensa', 'Não acredite em tudo o que a imprensa diz.'),
        x('Leo la ____ con el café.', 'prensa', 'Leio os jornais com o café.'),
      ],
    }),
    s('diario', 'noun', {
      definition: 'periódico de cada día; también, cuaderno personal',
      definitionPt: 'jornal de cada dia; também, caderno pessoal',
      translationPt: 'jornal; diário', english: 'daily newspaper; diary', gender: 'm', topics: ['communication'],
      synonyms: { periódico: 'jornal' },
      examples: [
        x('Compra el ____ en la esquina.', 'diario', 'Compra o jornal na esquina.'),
        x('Mi hermana esconde su ____.', 'diario', 'Minha irmã esconde o diário dela.'),
        x('Los ____ hablan de la huelga.', 'diarios', 'Os jornais falam da greve.'),
      ],
      note: 'A diario = todos os dias.',
    }),
    s('artículo', 'noun', {
      definition: 'texto de un periódico; también, cosa que se vende',
      definitionPt: 'texto de um jornal; também, coisa que se vende',
      translationPt: 'artigo', english: 'article; item', gender: 'm', topics: ['communication', 'money'],
      examples: [
        x('Escribió un ____ sobre Botero.', 'artículo', 'Escreveu um artigo sobre Botero.', 'pp'),
        x('Los ____ de cuero son caros.', 'artículos', 'Os artigos de couro são caros.'),
        x('¿Leíste mi ____?', 'artículo', 'Você leu o meu artigo?', 'pp'),
      ],
    }),
    s('debate', 'noun', {
      definition: 'conversación donde cada uno defiende su idea',
      definitionPt: 'conversa em que cada um defende a sua ideia',
      translationPt: 'debate', english: 'debate', gender: 'm', topics: ['communication', 'people'],
      examples: [
        x('El ____ duró hasta medianoche.', 'debate', 'O debate durou até a meia-noite.', 'pp'),
        x('Hay un ____ sobre los toros.', 'debate', 'Há um debate sobre as touradas.'),
        x('Me encantan los ____ en el café.', 'debates', 'Adoro os debates no café.'),
      ],
    }),
    s('opinión', 'noun', {
      definition: 'lo que alguien piensa sobre algo',
      definitionPt: 'o que alguém pensa sobre algo',
      translationPt: 'opinião', english: 'opinion', gender: 'f', topics: ['communication'],
      examples: [
        x('En mi ____, el museo es mejor.', 'opinión', 'Na minha opinião, o museu é melhor.'),
        x('Cambió de ____ otra vez.', 'opinión', 'Mudou de opinião outra vez.', 'pp'),
        x('Respeto todas las ____.', 'opiniones', 'Respeito todas as opiniões.'),
      ],
    }),
    s('discurso', 'noun', {
      definition: 'texto que una persona dice ante mucha gente',
      definitionPt: 'texto que uma pessoa diz diante de muita gente',
      translationPt: 'discurso', english: 'speech', gender: 'm', topics: ['communication'],
      examples: [
        x('El ____ fue corto y claro.', 'discurso', 'O discurso foi curto e claro.', 'pp'),
        x('Los ____ largos me aburren.', 'discursos', 'Os discursos longos me entediam.'),
        x('Escribe el ____ de la boda.', 'discurso', 'Escreve o discurso do casamento.'),
      ],
    }),
    s('funcionario', 'noun', {
      definition: 'persona que trabaja para el Estado',
      definitionPt: 'pessoa que trabalha para o Estado',
      translationPt: 'funcionário público', english: 'civil servant', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ selló mi papel.', 'funcionario', 'O funcionário carimbou o meu papel.', 'pp'),
        x('Los ____ salen a las cinco.', 'funcionarios', 'Os funcionários públicos saem às cinco.'),
        x('Mi padre es ____ de Correos.', 'funcionario', 'Meu pai é funcionário dos Correios.'),
      ],
      note: 'Falso amigo: só do governo. Funcionário de empresa é empleado.',
    }),
    s('ministerio', 'noun', {
      definition: 'parte del gobierno, como la de Salud o Educación',
      definitionPt: 'parte do governo, como a da Saúde ou da Educação',
      translationPt: 'ministério', english: 'ministry, department', gender: 'm', topics: ['work', 'places'],
      examples: [
        x('Trabaja en el ____ de Cultura.', 'Ministerio', 'Trabalha no Ministério da Cultura.'),
        x('Hay protestas frente al ____.', 'ministerio', 'Há protestos em frente ao ministério.'),
        x('Los ____ están en el centro.', 'ministerios', 'Os ministérios ficam no centro.'),
      ],
    }),
    s('autoridad', 'noun', {
      definition: 'poder de mandar; también, persona que lo tiene',
      definitionPt: 'poder de mandar; também, pessoa que o tem',
      translationPt: 'autoridade', english: 'authority', gender: 'f', topics: ['people', 'work'],
      examples: [
        x('La maestra tiene ____.', 'autoridad', 'A professora tem autoridade.'),
        x('Llama a las ____.', 'autoridades', 'Chame as autoridades.', 'i'),
        x('Aquí la ____ soy yo.', 'autoridad', 'Aqui a autoridade sou eu.'),
      ],
    }),
    s('democracia', 'noun', {
      definition: 'sistema donde la gente elige a su gobierno',
      definitionPt: 'sistema em que as pessoas escolhem o seu governo',
      translationPt: 'democracia', english: 'democracy', gender: 'f', topics: ['people'],
      examples: [
        x('Sin prensa libre no hay ____.', 'democracia', 'Sem imprensa livre não há democracia.'),
        x('La ____ costó muchas vidas.', 'democracia', 'A democracia custou muitas vidas.', 'pp'),
        x('Las ____ jóvenes son frágiles.', 'democracias', 'As democracias jovens são frágeis.'),
      ],
    }),
    s('protesta', 'noun', {
      definition: 'acción de decir en público que no estamos de acuerdo',
      definitionPt: 'ação de dizer em público que não estamos de acordo',
      translationPt: 'protesto', english: 'protest', gender: 'f', topics: ['people', 'communication'],
      examples: [
        x('La ____ cortó la avenida.', 'protesta', 'O protesto bloqueou a avenida.', 'pp'),
        x('Hay ____ por el precio del bus.', 'protestas', 'Há protestos por causa do preço do ônibus.'),
        x('Fue una ____ tranquila.', 'protesta', 'Foi um protesto tranquilo.', 'pp'),
      ],
      note: 'Muda de gênero: la protesta, o protesto.',
    }),
    s('manifestación', 'noun', {
      definition: 'mucha gente que camina por la calle para pedir algo',
      definitionPt: 'muita gente que caminha pela rua para pedir algo',
      translationPt: 'passeata, manifestação', english: 'demonstration', gender: 'f', topics: ['people'],
      examples: [
        x('Los estudiantes van a la ____.', 'manifestación', 'Os estudantes vão à passeata.'),
        x('La ____ llenó la plaza.', 'manifestación', 'A passeata encheu a praça.', 'pp'),
        x('Prohibieron las ____.', 'manifestaciones', 'Proibiram as manifestações.', 'pp'),
      ],
    }),
    s('propuesta', 'noun', {
      definition: 'idea que presentamos a otros para que la acepten',
      definitionPt: 'ideia que apresentamos a outros para que aceitem',
      translationPt: 'proposta', english: 'proposal', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('Tengo una ____ para ti.', 'propuesta', 'Tenho uma proposta para você.'),
        x('Rechazaron mi ____.', 'propuesta', 'Recusaram a minha proposta.', 'pp'),
        x('Las ____ llegan por correo.', 'propuestas', 'As propostas chegam por e-mail.'),
      ],
    }),
    s('oposición', 'noun', {
      definition: 'grupos que están contra el gobierno',
      definitionPt: 'grupos que estão contra o governo',
      translationPt: 'oposição', english: 'opposition', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ pide su renuncia.', 'oposición', 'A oposição pede a renúncia dele.'),
        x('Hay mucha ____ a la obra.', 'oposición', 'Há muita oposição à obra.'),
        x('El líder de la ____ viajó a Cali.', 'oposición', 'O líder da oposição viajou para Cali.', 'pp'),
      ],
    }),
    s('campaña', 'noun', {
      definition: 'trabajo para ganar votos o vender algo',
      definitionPt: 'trabalho para ganhar votos ou vender algo',
      translationPt: 'campanha', english: 'campaign', gender: 'f', topics: ['people', 'work'],
      examples: [
        x('La ____ empieza mañana.', 'campaña', 'A campanha começa amanhã.'),
        x('Gastan millones en ____.', 'campañas', 'Gastam milhões em campanhas.'),
        x('Es una ____ contra el tabaco.', 'campaña', 'É uma campanha contra o cigarro.'),
      ],
    }),
    s('organización', 'noun', {
      definition: 'grupo que trabaja para un mismo fin; también, manera de ordenar algo',
      definitionPt: 'grupo que trabalha para um mesmo fim; também, maneira de ordenar algo',
      translationPt: 'organização', english: 'organization', gender: 'f', topics: ['work', 'people'],
      examples: [
        x('Trabajo en una ____ de vecinos.', 'organización', 'Trabalho em uma organização de moradores.'),
        x('La ____ del viaje fue perfecta.', 'organización', 'A organização da viagem foi perfeita.', 'pp'),
        x('Varias ____ apoyan la reforma.', 'organizaciones', 'Várias organizações apoiam a reforma.'),
      ],
    }),
    s('líder', 'noun', {
      definition: 'persona que otros siguen',
      definitionPt: 'pessoa que os outros seguem',
      translationPt: 'líder', english: 'leader', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Es la ____ del movimiento.', 'líder', 'É a líder do movimento.', 'p', { wrong: ['jefe', 'rey', 'autor'] }),
        x('Los ____ firmaron el acuerdo.', 'líderes', 'Os líderes assinaram o acordo.', 'pp'),
        x('Un buen ____ sabe escuchar.', 'líder', 'Um bom líder sabe escutar.'),
      ],
    }),
    s('gobernar', 'verb', {
      definition: 'mandar en un país',
      definitionPt: 'comandar um país',
      translationPt: 'governar', english: 'to govern', topics: ['people', 'work'],
      examples: [
        x('____ el país desde 2022.', 'Gobierna', 'Governa o país desde 2022.'),
        x('Es difícil ____ sin el Congreso.', 'gobernar', 'É difícil governar sem o Congresso.', 'inf'),
        x('Los militares ____ diez años.', 'gobernaron', 'Os militares governaram dez anos.', 'pp'),
      ],
    }),
    s('opinar', 'verb', {
      definition: 'decir lo que pensamos',
      definitionPt: 'dizer o que pensamos',
      translationPt: 'opinar, achar', english: 'to give an opinion', topics: ['communication'],
      synonyms: { pensar: 'pensar' },
      examples: [
        x('¿Qué ____ de la reforma?', 'opinas', 'O que você acha da reforma?'),
        x('Todos ____, pero nadie ayuda.', 'opinan', 'Todos opinam, mas ninguém ajuda.'),
        x('Prefiero no ____.', 'opinar', 'Prefiro não opinar.', 'inf'),
      ],
    }),
    s('declarar', 'verb', {
      definition: 'decir algo de forma oficial',
      definitionPt: 'dizer algo de forma oficial',
      translationPt: 'declarar', english: 'to declare, to state', topics: ['communication', 'work'],
      examples: [
        x('El ministro ____ ante la prensa.', 'declaró', 'O ministro declarou à imprensa.', 'pp'),
        x('¿Tiene algo que ____?', 'declarar', 'O senhor tem algo a declarar?', 'inf'),
        x('Los países ____ la paz.', 'declaran', 'Os países declaram a paz.'),
      ],
    }),
    s('manifestar', 'verb', {
      definition: 'mostrar en público una idea o un sentimiento',
      definitionPt: 'mostrar em público uma ideia ou um sentimento',
      translationPt: 'manifestar', english: 'to express, to demonstrate', topics: ['communication', 'people'],
      synonyms: { expresar: 'expressar' },
      examples: [
        x('Los obreros ____ su enfado.', 'manifiestan', 'Os operários manifestam a sua irritação.'),
        x('La alcaldesa ____ su apoyo.', 'manifestó', 'A prefeita manifestou o seu apoio.', 'pp'),
        x('Se ____ frente al palacio.', 'manifestaron', 'Manifestaram-se em frente ao palácio.', 'pp'),
      ],
    }),
    s('aprobar', 'verb', {
      definition: 'decir que sí a una ley; también, pasar un examen',
      definitionPt: 'dizer sim a uma lei; também, passar em uma prova',
      translationPt: 'aprovar; passar (na prova)', english: 'to approve; to pass', topics: ['work', 'people'],
      antonym: ['suspender', 'reprovar'],
      examples: [
        x('El Congreso ____ pocas leyes.', 'aprueba', 'O Congresso aprova poucas leis.'),
        x('¡____ el examen de conducir!', 'Aprobé', 'Passei no exame de motorista!', 'pp'),
        x('Mis padres no ____ mi plan.', 'aprueban', 'Meus pais não aprovam o meu plano.'),
      ],
      note: 'Passar na prova é aprobar el examen, nunca "pasar en la prueba".',
    }),
    s('criticar', 'verb', {
      definition: 'decir lo malo de algo o de alguien',
      definitionPt: 'dizer o que há de ruim em algo ou alguém',
      translationPt: 'criticar', english: 'to criticize', topics: ['communication'],
      antonym: ['alabar', 'elogiar'],
      examples: [
        x('La prensa ____ al alcalde.', 'critica', 'A imprensa critica o prefeito.'),
        x('Mi suegra ____ mi sopa.', 'criticó', 'Minha sogra criticou a minha sopa.', 'pp'),
        x('Es fácil ____ desde el sofá.', 'criticar', 'É fácil criticar do sofá.', 'inf'),
      ],
    }),
    s('protestar', 'verb', {
      definition: 'decir con fuerza que no estamos de acuerdo',
      definitionPt: 'dizer com força que não estamos de acordo',
      translationPt: 'protestar, reclamar', english: 'to protest', topics: ['communication', 'people'],
      synonyms: { quejarse: 'reclamar' },
      examples: [
        x('Los vecinos ____ por el ruido.', 'protestan', 'Os vizinhos reclamam do barulho.'),
        x('Ayer ____ bajo la lluvia.', 'protestamos', 'Ontem protestamos debaixo de chuva.', 'pp'),
        x('Mi hijo ____ cuando apago la tele.', 'protesta', 'Meu filho protesta quando desligo a tevê.'),
      ],
    }),
    s('promover', 'verb', {
      definition: 'ayudar a que algo crezca o se conozca',
      definitionPt: 'ajudar algo a crescer ou a ser conhecido',
      translationPt: 'promover', english: 'to promote', topics: ['work'],
      examples: [
        x('El museo ____ el arte joven.', 'promueve', 'O museu promove a arte jovem.'),
        x('____ una campaña de lectura.', 'Promovieron', 'Promoveram uma campanha de leitura.', 'pp'),
        x('Queremos ____ la paz.', 'promover', 'Queremos promover a paz.', 'inf'),
      ],
    }),
    s('democrático', 'adjective', {
      definition: 'donde la gente vota y decide',
      definitionPt: 'onde as pessoas votam e decidem',
      translationPt: 'democrático', english: 'democratic', topics: ['people'],
      examples: [
        x('Es un país ____.', 'democrático', 'É um país democrático.'),
        x('Tomamos una decisión ____.', 'democrática', 'Tomamos uma decisão democrática.'),
        x('Defienden los valores ____.', 'democráticos', 'Defendem os valores democráticos.'),
      ],
    }),
    s('municipal', 'adjective', {
      definition: 'del gobierno de la ciudad',
      definitionPt: 'do governo da cidade',
      translationPt: 'municipal', english: 'municipal', topics: ['places', 'work'],
      examples: [
        x('Nado en la piscina ____.', 'municipal', 'Nado na piscina municipal.'),
        x('Los jardines ____ abren a las seis.', 'municipales', 'Os jardins municipais abrem às seis.'),
        x('El teatro ____ cumple cien años.', 'municipal', 'O teatro municipal faz cem anos.'),
      ],
    }),
    s('internacional', 'adjective', {
      definition: 'entre varios países',
      definitionPt: 'entre vários países',
      translationPt: 'internacional', english: 'international', topics: ['places', 'work'],
      antonym: ['nacional', 'nacional'],
      examples: [
        x('El aeropuerto ____ está lejos.', 'internacional', 'O aeroporto internacional fica longe.'),
        x('Trabaja con organizaciones ____.', 'internacionales', 'Trabalha com organizações internacionais.'),
        x('Es un festival de teatro ____.', 'internacional', 'É um festival de teatro internacional.'),
      ],
    }),
    s('intelectual', 'adjective', {
      definition: 'que tiene que ver con la mente y el estudio',
      definitionPt: 'que tem a ver com a mente e o estudo',
      translationPt: 'intelectual', english: 'intellectual', topics: ['work', 'people'],
      examples: [
        x('Es un trabajo más ____ que físico.', 'intelectual', 'É um trabalho mais intelectual que físico.'),
        x('Bogotá tiene mucha vida ____.', 'intelectual', 'Bogotá tem muita vida intelectual.'),
        x('Le gustan los juegos ____.', 'intelectuales', 'Gosta de jogos intelectuais.'),
      ],
    }),
    s('constitucional', 'adjective', {
      definition: 'que respeta la ley más importante de un país',
      definitionPt: 'que respeita a lei mais importante de um país',
      translationPt: 'constitucional', english: 'constitutional', topics: ['people', 'work'],
      examples: [
        x('Es un derecho ____.', 'constitucional', 'É um direito constitucional.'),
        x('La ley no es ____.', 'constitucional', 'A lei não é constitucional.'),
        x('Votaron tres reformas ____.', 'constitucionales', 'Votaram três reformas constitucionais.', 'pp'),
      ],
    }),
    s('liberal', 'adjective', {
      definition: 'que defiende la libertad en política o en las costumbres',
      definitionPt: 'que defende a liberdade na política ou nos costumes',
      translationPt: 'liberal', english: 'liberal', topics: ['people'],
      antonym: ['conservador', 'conservador'],
      examples: [
        x('Mis padres son bastante ____.', 'liberales', 'Meus pais são bem liberais.'),
        x('Tiene ideas ____ sobre la economía.', 'liberales', 'Tem ideias liberais sobre a economia.'),
        x('Es un diario ____.', 'liberal', 'É um jornal liberal.'),
      ],
    }),
    s('independiente', 'adjective', {
      definition: 'que no necesita ni obedece a otros',
      definitionPt: 'que não precisa dos outros nem obedece a eles',
      translationPt: 'independente', english: 'independent', topics: ['people'],
      examples: [
        x('Mi hija es muy ____.', 'independiente', 'Minha filha é muito independente.'),
        x('Colombia es ____ desde 1810.', 'independiente', 'A Colômbia é independente desde 1810.'),
        x('Apoyo a los medios ____.', 'independientes', 'Apoio os meios de comunicação independentes.'),
      ],
    }),
    s('conservador', 'adjective', {
      definition: 'que no quiere muchos cambios',
      definitionPt: 'que não quer muitas mudanças',
      translationPt: 'conservador', english: 'conservative', topics: ['people'],
      antonym: ['liberal', 'liberal'],
      examples: [
        x('Es un pueblo muy ____.', 'conservador', 'É um povoado muito conservador.'),
        x('Mi tío es más ____ que mi abuelo.', 'conservador', 'Meu tio é mais conservador que meu avô.'),
        x('Los grupos ____ votaron que no.', 'conservadores', 'Os grupos conservadores votaram contra.', 'pp'),
      ],
    }),
    s('oficialmente', 'adverb', {
      definition: 'de manera formal, por la autoridad',
      definitionPt: 'de maneira formal, pela autoridade',
      translationPt: 'oficialmente', english: 'officially', topics: ['work'],
      examples: [
        x('____, la obra termina en junio.', 'Oficialmente', 'Oficialmente, a obra termina em junho.'),
        x('Ya son ____ marido y mujer.', 'oficialmente', 'Já são oficialmente marido e mulher.'),
        x('Lo anunciaron ____ ayer.', 'oficialmente', 'Anunciaram oficialmente ontem.', 'pp'),
      ],
    }),
  ],
  ...bogotaTalk,
}
