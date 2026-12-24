import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { guanajuatoTalk } from '../phrases/b1-guanajuato.ts'

// City 47: Guanajuato. A colorful city built by silver: work, factories, money and business.

const s = spanishSense('B1')

export const phase47: Phase = {
  id: 'es:b1:23',
  number: 47,
  cefr: 'B1',
  city: 'Guanajuato',
  region: 'México',
  arrival: 'A prata das minas fez a cidade rica, e o antigo leito do rio virou rua: aqui se dirige embaixo da terra. No beco do beijo, as sacadas quase se encostam. Entre uma casa rosa e outra amarela, você vai falar de trabalho e dinheiro.',
  senses: [
    s('mina', 'noun', {
      definition: 'lugar bajo tierra de donde se sacan metales',
      definitionPt: 'lugar embaixo da terra de onde se tiram metais',
      translationPt: 'mina', english: 'mine', gender: 'f', topics: ['work', 'places'],
      examples: [
        x('Mi abuelo bajaba a la ____ a los doce años.', 'mina', 'Meu avô descia à mina aos doze anos.', 'im'),
        x('Cerraron las ____ de plata.', 'minas', 'Fecharam as minas de prata.', 'pp'),
        x('La ____ tiene seiscientos metros de profundidad.', 'mina', 'A mina tem seiscentos metros de profundidade.'),
      ],
    }),
    s('miembro', 'noun', {
      definition: 'persona que forma parte de un grupo',
      definitionPt: 'pessoa que faz parte de um grupo',
      translationPt: 'membro', english: 'member', gender: 'm', topics: ['people'],
      examples: [
        x('Es ____ de la banda.', 'miembro', 'É membro da banda.'),
        x('Los ____ votan en marzo.', 'miembros', 'Os membros votam em março.'),
        x('Mi perro es un ____ más de la familia.', 'miembro', 'Meu cachorro é mais um membro da família.'),
      ],
    }),
    s('fábrica', 'noun', {
      definition: 'lugar donde se hacen productos con máquinas',
      definitionPt: 'lugar onde se fazem produtos com máquinas',
      translationPt: 'fábrica', english: 'factory', gender: 'f', topics: ['work', 'places'],
      examples: [
        x('La ____ hace zapatos.', 'fábrica', 'A fábrica faz sapatos.'),
        x('Trabajan de noche en la ____.', 'fábrica', 'Trabalham de noite na fábrica.'),
        x('Las ____ están fuera de la ciudad.', 'fábricas', 'As fábricas ficam fora da cidade.'),
      ],
    }),
    s('industria', 'noun', {
      definition: 'actividad de producir cosas en gran cantidad',
      definitionPt: 'atividade de produzir coisas em grande quantidade',
      translationPt: 'indústria', english: 'industry', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ del zapato da trabajo a miles.', 'industria', 'A indústria do sapato dá trabalho a milhares.'),
        x('Vive de la ____ del turismo.', 'industria', 'Vive da indústria do turismo.'),
        x('Las ____ necesitan energía.', 'industrias', 'As indústrias precisam de energia.'),
      ],
    }),
    s('obrero', 'noun', {
      definition: 'persona que trabaja en una construcción o con máquinas',
      definitionPt: 'pessoa que trabalha em uma construção ou com máquinas',
      translationPt: 'operário', english: 'worker', gender: 'm', topics: ['work'],
      examples: [
        x('Los ____ comen a la una.', 'obreros', 'Os operários almoçam à uma.'),
        x('Empezó como ____ y ahora dirige todo.', 'obrero', 'Começou como operário e agora dirige tudo.', 'pp'),
        x('El ____ lleva casco.', 'obrero', 'O operário usa capacete.'),
      ],
    }),
    s('empresario', 'noun', {
      definition: 'persona que tiene o dirige un negocio',
      definitionPt: 'pessoa que tem ou dirige um negócio',
      translationPt: 'empresário', english: 'businessman', gender: 'm', topics: ['work', 'money'],
      examples: [
        x('El ____ abrió tres hoteles.', 'empresario', 'O empresário abriu três hotéis.', 'pp'),
        x('Los ____ desayunan en el centro.', 'empresarios', 'Os empresários tomam café no centro.'),
        x('De niño vendía dulces; hoy es ____.', 'empresario', 'Quando criança vendia doces; hoje é empresário.', 'im'),
      ],
    }),
    s('sindicato', 'noun', {
      definition: 'grupo que defiende a los trabajadores',
      definitionPt: 'grupo que defende os trabalhadores',
      translationPt: 'sindicato', english: 'union', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ pide mejores salarios.', 'sindicato', 'O sindicato pede salários melhores.'),
        x('Hay dos ____ en la empresa.', 'sindicatos', 'Há dois sindicatos na empresa.'),
        x('Mi madre fundó el ____.', 'sindicato', 'Minha mãe fundou o sindicato.', 'pp'),
      ],
    }),
    s('huelga', 'noun', {
      definition: 'acción de dejar de trabajar para protestar',
      definitionPt: 'ação de parar de trabalhar para protestar',
      translationPt: 'greve', english: 'strike', gender: 'f', topics: ['work'],
      examples: [
        x('Los conductores están en ____.', 'huelga', 'Os motoristas estão em greve.'),
        x('La ____ duró un mes.', 'huelga', 'A greve durou um mês.', 'pp'),
        x('Hubo tres ____ este año.', 'huelgas', 'Houve três greves este ano.', 'pp'),
      ],
      note: 'Paro na América do Sul (na Espanha, paro é desemprego).',
    }),
    s('contrato', 'noun', {
      definition: 'documento con un acuerdo entre dos partes',
      definitionPt: 'documento com um acordo entre duas partes',
      translationPt: 'contrato', english: 'contract', gender: 'm', topics: ['work'],
      examples: [
        x('Lee el ____ antes de firmar.', 'contrato', 'Leia o contrato antes de assinar.', 'i'),
        x('Mi ____ termina en junio.', 'contrato', 'Meu contrato termina em junho.'),
        x('Los ____ están en el cajón.', 'contratos', 'Os contratos estão na gaveta.'),
      ],
    }),
    s('gerente', 'noun', {
      definition: 'persona que dirige una tienda, banco u hotel',
      definitionPt: 'pessoa que dirige uma loja, banco ou hotel',
      translationPt: 'gerente', english: 'manager', gender: 'm', topics: ['work'],
      examples: [
        x('Quiero hablar con el ____.', 'gerente', 'Quero falar com o gerente.'),
        x('La reunión de ____ es a las nueve.', 'gerentes', 'A reunião de gerentes é às nove.'),
        x('El ____ nos regaló una noche.', 'gerente', 'O gerente nos deu uma noite de graça.', 'pp'),
      ],
    }),
    s('secretario', 'noun', {
      definition: 'persona que organiza papeles y citas en una oficina',
      definitionPt: 'pessoa que organiza papéis e reuniões em um escritório',
      translationPt: 'secretário', english: 'secretary', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ sabe todo.', 'secretario', 'O secretário sabe de tudo.'),
        x('Pregunte a mi ____.', 'secretario', 'Pergunte ao meu secretário.', 'i'),
        x('Tiene dos ____.', 'secretarios', 'Tem dois secretários.'),
      ],
    }),
    s('puesto', 'noun', {
      definition: 'trabajo en una empresa; también, tienda pequeña en la calle',
      definitionPt: 'cargo em uma empresa; também, barraca na rua',
      translationPt: 'cargo; barraca', english: 'position; stall', gender: 'm', topics: ['work', 'money'],
      examples: [
        x('Le ofrecieron un ____ mejor.', 'puesto', 'Ofereceram a ele um cargo melhor.', 'pp'),
        x('Tiene un ____ de tacos.', 'puesto', 'Tem uma barraca de tacos.'),
        x('Los ____ abren temprano.', 'puestos', 'As barracas abrem cedo.'),
      ],
      note: 'Posto de gasolina é gasolinera.',
    }),
    s('oficio', 'noun', {
      definition: 'trabajo que se aprende con las manos',
      definitionPt: 'trabalho que se aprende com as mãos',
      translationPt: 'ofício, profissão', english: 'trade', gender: 'm', topics: ['work'],
      examples: [
        x('Aprendió el ____ de su padre.', 'oficio', 'Aprendeu o ofício do pai.', 'pp'),
        x('¿Cuál es tu ____?', 'oficio', 'Qual é a sua profissão?'),
        x('Los ____ antiguos se pierden.', 'oficios', 'Os ofícios antigos se perdem.'),
      ],
    }),
    s('jornada', 'noun', {
      definition: 'día de trabajo',
      definitionPt: 'dia de trabalho',
      translationPt: 'jornada', english: 'working day', gender: 'f', topics: ['work', 'time'],
      examples: [
        x('Mi ____ empieza a las seis.', 'jornada', 'Minha jornada começa às seis.'),
        x('Trabajo media ____.', 'jornada', 'Trabalho meio período.'),
        x('Eran ____ de doce horas.', 'jornadas', 'Eram jornadas de doze horas.', 'im'),
      ],
    }),
    s('horario', 'noun', {
      definition: 'horas en que algo abre o pasa',
      definitionPt: 'horas em que algo abre ou acontece',
      translationPt: 'horário', english: 'schedule', gender: 'm', topics: ['time', 'work'],
      examples: [
        x('¿Cuál es el ____ del museo?', 'horario', 'Qual é o horário do museu?'),
        x('Tengo un ____ horrible.', 'horario', 'Tenho um horário horrível.'),
        x('Cambiaron los ____ del autobús.', 'horarios', 'Mudaram os horários do ônibus.', 'pp'),
      ],
      note: 'Para "que horas são", use hora: ¿qué hora es?',
    }),
    s('producto', 'noun', {
      definition: 'lo que se fabrica o se vende',
      definitionPt: 'o que se fabrica ou se vende',
      translationPt: 'produto', english: 'product', gender: 'm', topics: ['money', 'work'],
      examples: [
        x('Es un ____ de la región.', 'producto', 'É um produto da região.'),
        x('Los ____ frescos llegan a las cinco.', 'productos', 'Os produtos frescos chegam às cinco.'),
        x('El ____ no funciona.', 'producto', 'O produto não funciona.'),
      ],
    }),
    s('material', 'noun', {
      definition: 'lo que se usa para hacer algo',
      definitionPt: 'o que se usa para fazer algo',
      translationPt: 'material', english: 'material', gender: 'm', topics: ['work'],
      examples: [
        x('Falta ____ para terminar.', 'material', 'Falta material para terminar.'),
        x('Usan ____ baratos.', 'materiales', 'Usam materiais baratos.'),
        x('¿De qué ____ es la mesa?', 'material', 'De que material é a mesa?'),
      ],
    }),
    s('metal', 'noun', {
      definition: 'material duro y brillante, como la plata',
      definitionPt: 'material duro e brilhante, como a prata',
      translationPt: 'metal', english: 'metal', gender: 'm', topics: ['nature'],
      examples: [
        x('La plata es un ____ blando.', 'metal', 'A prata é um metal macio.'),
        x('Buscan ____ bajo la montaña.', 'metales', 'Procuram metais embaixo da montanha.'),
        x('La puerta es de ____.', 'metal', 'A porta é de metal.'),
      ],
    }),
    s('acero', 'noun', {
      definition: 'hierro muy fuerte y resistente',
      definitionPt: 'ferro muito forte e resistente',
      translationPt: 'aço', english: 'steel', gender: 'm', topics: ['nature', 'work'],
      examples: [
        x('El puente es de ____.', 'acero', 'A ponte é de aço.'),
        x('Tiene nervios de ____.', 'acero', 'Tem nervos de aço.'),
        x('Usan ____ especiales en los trenes.', 'aceros', 'Usam aços especiais nos trens.'),
      ],
    }),
    s('hierro', 'noun', {
      definition: 'metal gris y duro que se pone rojo con el agua',
      definitionPt: 'metal cinza e duro que fica vermelho com a água',
      translationPt: 'ferro', english: 'iron', gender: 'm', topics: ['nature'],
      examples: [
        x('La reja es de ____.', 'hierro', 'A grade é de ferro.'),
        x('Las lentejas tienen ____.', 'hierro', 'As lentilhas têm ferro.'),
        x('Dobla los ____ con fuego.', 'hierros', 'Dobra os ferros com fogo.'),
      ],
      note: 'O ferro de passar é plancha.',
    }),
    s('plástico', 'noun', {
      definition: 'material ligero que se hace con petróleo',
      definitionPt: 'material leve que se faz com petróleo',
      translationPt: 'plástico', english: 'plastic', gender: 'm', topics: ['nature'],
      examples: [
        x('No uses bolsas de ____.', 'plástico', 'Não use sacolas de plástico.'),
        x('El mar está lleno de ____.', 'plástico', 'O mar está cheio de plástico.'),
        x('Separan los ____ por color.', 'plásticos', 'Separam os plásticos por cor.'),
      ],
    }),
    s('comercio', 'noun', {
      definition: 'acción de comprar y vender; también, tienda',
      definitionPt: 'ação de comprar e vender; também, loja',
      translationPt: 'comércio', english: 'trade; shop', gender: 'm', topics: ['money'],
      examples: [
        x('El ____ de plata unió dos continentes.', 'comercio', 'O comércio de prata uniu dois continentes.', 'pp'),
        x('Los ____ cierran a las dos.', 'comercios', 'As lojas fecham às duas.'),
        x('Vive del ____.', 'comercio', 'Vive do comércio.'),
      ],
    }),
    s('inversión', 'noun', {
      definition: 'dinero que se pone en algo para ganar más',
      definitionPt: 'dinheiro que se põe em algo para ganhar mais',
      translationPt: 'investimento', english: 'investment', gender: 'f', topics: ['money'],
      examples: [
        x('Fue una buena ____.', 'inversión', 'Foi um bom investimento.', 'pp'),
        x('Perdió sus ____ en un mes.', 'inversiones', 'Perdeu os investimentos em um mês.', 'pp'),
        x('Aprender un idioma es una ____.', 'inversión', 'Aprender um idioma é um investimento.'),
      ],
    }),
    s('beneficio', 'noun', {
      definition: 'algo bueno que se obtiene; también, dinero que se gana',
      definitionPt: 'algo bom que se obtém; também, dinheiro que se ganha',
      translationPt: 'benefício; lucro', english: 'benefit; profit', gender: 'm', topics: ['money'],
      examples: [
        x('El trabajo tiene buenos ____.', 'beneficios', 'O trabalho tem bons benefícios.'),
        x('Lo hago por el ____ de todos.', 'beneficio', 'Faço isso para o benefício de todos.'),
        x('Repartieron los ____.', 'beneficios', 'Repartiram os lucros.', 'pp'),
      ],
    }),
    s('pérdida', 'noun', {
      definition: 'hecho de ya no tener algo o a alguien',
      definitionPt: 'fato de não ter mais algo ou alguém',
      translationPt: 'perda', english: 'loss', gender: 'f', topics: ['money', 'feelings'],
      antonym: ['ganancia', 'ganho'],
      examples: [
        x('Fue una ____ de tiempo.', 'pérdida', 'Foi uma perda de tempo.', 'pp'),
        x('La empresa tuvo ____.', 'pérdidas', 'A empresa teve perdas.', 'pp'),
        x('Siento mucho tu ____.', 'pérdida', 'Sinto muito pela sua perda.'),
      ],
    }),
    s('economía', 'noun', {
      definition: 'manera en que un país o persona gana y gasta dinero',
      definitionPt: 'maneira como um país ou pessoa ganha e gasta dinheiro',
      translationPt: 'economia', english: 'economy', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ del país mejora.', 'economía', 'A economia do país melhora.'),
        x('La plata movía las ____ de Europa.', 'economías', 'A prata movia as economias da Europa.', 'im'),
        x('Cuida la ____ de la casa.', 'economía', 'Cuida da economia da casa.'),
      ],
    }),
    s('crédito', 'noun', {
      definition: 'dinero que da un banco y se devuelve después; también, confianza',
      definitionPt: 'dinheiro que um banco dá e se devolve depois; também, confiança',
      translationPt: 'crédito', english: 'credit', gender: 'm', topics: ['money'],
      examples: [
        x('Pago con tarjeta de ____.', 'crédito', 'Pago com cartão de crédito.'),
        x('El banco nos negó el ____.', 'crédito', 'O banco nos negou o crédito.', 'pp'),
        x('Vive de ____.', 'créditos', 'Vive de créditos.'),
      ],
    }),
    s('préstamo', 'noun', {
      definition: 'dinero u objeto que hay que devolver',
      definitionPt: 'dinheiro ou objeto que é preciso devolver',
      translationPt: 'empréstimo', english: 'loan', gender: 'm', topics: ['money'],
      examples: [
        x('Pidió un ____ a su cuñado.', 'préstamo', 'Pediu um empréstimo ao cunhado.', 'pp'),
        x('Pagué el ____ en dos años.', 'préstamo', 'Paguei o empréstimo em dois anos.', 'pp'),
        x('Los ____ de la biblioteca duran un mes.', 'préstamos', 'Os empréstimos da biblioteca duram um mês.'),
      ],
    }),
    s('riqueza', 'noun', {
      definition: 'mucho dinero o muchas cosas de valor',
      definitionPt: 'muito dinheiro ou muitas coisas de valor',
      translationPt: 'riqueza', english: 'wealth', gender: 'f', topics: ['money'],
      antonym: ['pobreza', 'pobreza'],
      examples: [
        x('La ____ salió de estos túneles.', 'riqueza', 'A riqueza saiu destes túneis.', 'pp'),
        x('Las ____ se fueron en barco.', 'riquezas', 'As riquezas foram embora de navio.', 'pp'),
        x('La salud es la mejor ____.', 'riqueza', 'A saúde é a melhor riqueza.'),
      ],
    }),
    s('pobreza', 'noun', {
      definition: 'falta de lo necesario para vivir',
      definitionPt: 'falta do necessário para viver',
      translationPt: 'pobreza', english: 'poverty', gender: 'f', topics: ['money'],
      antonym: ['riqueza', 'riqueza'],
      examples: [
        x('Creció en la ____.', 'pobreza', 'Cresceu na pobreza.', 'pp'),
        x('La ____ no es una elección.', 'pobreza', 'A pobreza não é uma escolha.'),
        x('Luchan contra la ____.', 'pobreza', 'Lutam contra a pobreza.'),
      ],
    }),
    s('desarrollo', 'noun', {
      definition: 'acción de crecer o avanzar',
      definitionPt: 'ação de crescer ou avançar',
      translationPt: 'desenvolvimento', english: 'development', gender: 'm', topics: ['work'],
      examples: [
        x('El ____ de la región es lento.', 'desarrollo', 'O desenvolvimento da região é lento.'),
        x('Trabaja en el ____ de juegos.', 'desarrollo', 'Trabalha no desenvolvimento de jogos.'),
        x('Apoyan el ____ de los niños.', 'desarrollo', 'Apoiam o desenvolvimento das crianças.'),
      ],
    }),
    s('empleado', 'noun', {
      definition: 'persona que trabaja para otra o para una empresa',
      definitionPt: 'pessoa que trabalha para outra ou para uma empresa',
      translationPt: 'funcionário, empregado', english: 'employee', gender: 'm', topics: ['work'],
      examples: [
        x('Es el ____ del mes.', 'empleado', 'É o funcionário do mês.'),
        x('La tienda tiene cinco ____.', 'empleados', 'A loja tem cinco funcionários.'),
        x('Trata bien a sus ____.', 'empleados', 'Trata bem os funcionários.'),
      ],
      note: 'Funcionario existe, mas é só o servidor público.',
    }),
    s('socio', 'noun', {
      definition: 'persona que comparte un negocio o es parte de un club',
      definitionPt: 'pessoa que divide um negócio ou faz parte de um clube',
      translationPt: 'sócio', english: 'partner; member', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Mi ____ vive en León.', 'socio', 'Meu sócio mora em León.'),
        x('Los ____ no pagan entrada.', 'socios', 'Os sócios não pagam entrada.'),
        x('Busca un ____ para abrir un café.', 'socio', 'Procura um sócio para abrir um café.'),
      ],
    }),
    s('presupuesto', 'noun', {
      definition: 'cálculo del dinero que se va a gastar',
      definitionPt: 'cálculo do dinheiro que se vai gastar',
      translationPt: 'orçamento', english: 'budget', gender: 'm', topics: ['money'],
      examples: [
        x('No está en nuestro ____.', 'presupuesto', 'Não está no nosso orçamento.'),
        x('Pedí tres ____.', 'presupuestos', 'Pedi três orçamentos.', 'pp'),
        x('Viajamos con un ____ pequeño.', 'presupuesto', 'Viajamos com um orçamento pequeno.'),
      ],
    }),
    s('fabricar', 'verb', {
      definition: 'hacer productos con máquinas',
      definitionPt: 'fazer produtos com máquinas',
      translationPt: 'fabricar', english: 'to manufacture', topics: ['work'],
      examples: [
        x('Aquí ____ botas.', 'fabrican', 'Aqui fabricam botas.'),
        x('____ su propia guitarra.', 'Fabricó', 'Fabricou o próprio violão.', 'pp'),
        x('La empresa ____ piezas de autos.', 'fabrica', 'A empresa fabrica peças de carros.'),
      ],
    }),
    s('invertir', 'verb', {
      definition: 'poner dinero o tiempo en algo para ganar más',
      definitionPt: 'pôr dinheiro ou tempo em algo para ganhar mais',
      translationPt: 'investir', english: 'to invest', topics: ['money'],
      examples: [
        x('____ todo en la mina.', 'Invirtió', 'Investiu tudo na mina.', 'pp'),
        x('____ una hora al día en español.', 'Invierto', 'Invisto uma hora por dia em espanhol.'),
        x('Quieren ____ en turismo.', 'invertir', 'Querem investir em turismo.', 'inf'),
      ],
    }),
    s('negociar', 'verb', {
      definition: 'hablar para llegar a un acuerdo',
      definitionPt: 'conversar para chegar a um acordo',
      translationPt: 'negociar', english: 'to negotiate', topics: ['money', 'communication'],
      examples: [
        x('____ el precio desde ayer.', 'Negocian', 'Negociam o preço desde ontem.'),
        x('____ un día libre más.', 'Negocié', 'Negociei um dia de folga a mais.', 'pp'),
        x('Con mi abuela no se puede ____.', 'negociar', 'Com a minha avó não dá para negociar.', 'inf'),
      ],
    }),
    s('emplear', 'verb', {
      definition: 'usar algo; también, dar trabajo a alguien',
      definitionPt: 'usar algo; também, dar trabalho a alguém',
      translationPt: 'empregar', english: 'to employ, to use', topics: ['work'],
      synonyms: { usar: 'usar' },
      examples: [
        x('La fábrica ____ a cien personas.', 'emplea', 'A fábrica emprega cem pessoas.'),
        x('____ piedra verde en las paredes.', 'Emplearon', 'Empregaram pedra verde nas paredes.', 'pp'),
        x('Hay que ____ bien el tiempo.', 'emplear', 'É preciso empregar bem o tempo.', 'inf'),
      ],
    }),
    s('renunciar', 'verb', {
      definition: 'dejar un trabajo o un derecho porque uno quiere',
      definitionPt: 'deixar um trabalho ou um direito porque quer',
      translationPt: 'pedir demissão; renunciar', english: 'to resign, to give up', topics: ['work'],
      examples: [
        x('____ y abrí un café.', 'Renuncié', 'Pedi demissão e abri um café.', 'pp'),
        x('No ____ a mis vacaciones.', 'renuncio', 'Não abro mão das minhas férias.'),
        x('El presidente ____ ayer.', 'renunció', 'O presidente renunciou ontem.', 'pp'),
      ],
    }),
    s('realizar', 'verb', {
      definition: 'hacer algo',
      definitionPt: 'fazer algo',
      translationPt: 'realizar', english: 'to carry out', topics: ['actions', 'work'],
      synonyms: { hacer: 'fazer' },
      examples: [
        x('____ visitas a la mina.', 'Realizan', 'Realizam visitas à mina.'),
        x('____ su sueño de niña.', 'Realizó', 'Realizou o seu sonho de menina.', 'pp'),
        x('Es difícil ____ este trabajo solo.', 'realizar', 'É difícil realizar este trabalho sozinho.', 'inf'),
      ],
    }),
    s('administrar', 'verb', {
      definition: 'dirigir un negocio o el dinero',
      definitionPt: 'dirigir um negócio ou o dinheiro',
      translationPt: 'administrar', english: 'to manage', topics: ['work', 'money'],
      examples: [
        x('Mi tía ____ el hotel.', 'administra', 'Minha tia administra o hotel.'),
        x('No sabe ____ su dinero.', 'administrar', 'Não sabe administrar o dinheiro dele.', 'inf'),
        x('____ mal la empresa.', 'Administraron', 'Administraram mal a empresa.', 'pp'),
      ],
    }),
    s('garantizar', 'verb', {
      definition: 'asegurar que algo va a pasar o funcionar',
      definitionPt: 'assegurar que algo vai acontecer ou funcionar',
      translationPt: 'garantir', english: 'to guarantee', topics: ['communication'],
      synonyms: { asegurar: 'garantir' },
      examples: [
        x('Le ____ la calidad.', 'garantizo', 'Eu garanto a qualidade ao senhor.'),
        x('Nadie ____ el resultado.', 'garantiza', 'Ninguém garante o resultado.'),
        x('____ el pago.', 'Garantizaron', 'Garantiram o pagamento.', 'pp'),
      ],
    }),
    s('industrial', 'adjective', {
      definition: 'de las fábricas',
      definitionPt: 'das fábricas',
      translationPt: 'industrial', english: 'industrial', topics: ['work'],
      examples: [
        x('Vive en una zona ____.', 'industrial', 'Mora em uma zona industrial.'),
        x('Compró una cocina ____.', 'industrial', 'Comprou um fogão industrial.', 'pp'),
        x('Los productos ____ son más baratos.', 'industriales', 'Os produtos industriais são mais baratos.'),
      ],
    }),
    s('laboral', 'adjective', {
      definition: 'del trabajo',
      definitionPt: 'do trabalho',
      translationPt: 'trabalhista, de trabalho', english: 'work, labor', topics: ['work'],
      examples: [
        x('Tuvo un accidente ____.', 'laboral', 'Teve um acidente de trabalho.', 'pp'),
        x('La vida ____ empieza a los dieciocho.', 'laboral', 'A vida profissional começa aos dezoito.'),
        x('Defiende los derechos ____.', 'laborales', 'Defende os direitos trabalhistas.'),
      ],
    }),
    s('comercial', 'adjective', {
      definition: 'de las tiendas y las ventas',
      definitionPt: 'das lojas e das vendas',
      translationPt: 'comercial', english: 'commercial', topics: ['money'],
      examples: [
        x('Hay un centro ____ nuevo.', 'comercial', 'Há um shopping novo.'),
        x('La película es muy ____.', 'comercial', 'O filme é muito comercial.'),
        x('Tienen acuerdos ____.', 'comerciales', 'Têm acordos comerciais.'),
      ],
      note: 'Shopping = centro comercial.',
    }),
    s('financiero', 'adjective', {
      definition: 'del dinero y los bancos',
      definitionPt: 'do dinheiro e dos bancos',
      translationPt: 'financeiro', english: 'financial', topics: ['money'],
      examples: [
        x('Tiene problemas ____.', 'financieros', 'Tem problemas financeiros.'),
        x('Es la capital ____ del país.', 'financiera', 'É a capital financeira do país.'),
        x('Leyó el informe ____.', 'financiero', 'Leu o relatório financeiro.', 'pp'),
      ],
    }),
    s('técnico', 'adjective', {
      definition: 'de las máquinas o de una ciencia',
      definitionPt: 'das máquinas ou de uma ciência',
      translationPt: 'técnico', english: 'technical', topics: ['work'],
      examples: [
        x('Tuvimos un problema ____.', 'técnico', 'Tivemos um problema técnico.', 'pp'),
        x('Usa palabras ____.', 'técnicas', 'Usa palavras técnicas.'),
        x('Llame al servicio ____.', 'técnico', 'Ligue para a assistência técnica.', 'i'),
      ],
    }),
    s('productivo', 'adjective', {
      definition: 'que produce mucho',
      definitionPt: 'que produz muito',
      translationPt: 'produtivo', english: 'productive', topics: ['work'],
      examples: [
        x('Fue un día ____.', 'productivo', 'Foi um dia produtivo.', 'pp'),
        x('La reunión no fue ____.', 'productiva', 'A reunião não foi produtiva.', 'pp'),
        x('Somos más ____ por la mañana.', 'productivos', 'Somos mais produtivos de manhã.'),
      ],
    }),
    s('eficaz', 'adjective', {
      definition: 'que consigue el resultado que se quiere',
      definitionPt: 'que consegue o resultado que se quer',
      translationPt: 'eficaz', english: 'effective', topics: ['descriptions'],
      examples: [
        x('Es un método ____.', 'eficaz', 'É um método eficaz.'),
        x('Los remedios de mi abuela son ____.', 'eficaces', 'Os remédios caseiros da minha avó são eficazes.'),
        x('Busco una solución ____.', 'eficaz', 'Procuro uma solução eficaz.'),
      ],
    }),
    s('colega', 'noun', {
      definition: 'persona que trabaja con uno',
      definitionPt: 'pessoa que trabalha com a gente',
      translationPt: 'colega', english: 'colleague', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Mi ____ canta en la ducha.', 'colega', 'Meu colega canta no chuveiro.'),
        x('Como con mis ____ los jueves.', 'colegas', 'Almoço com os meus colegas às quintas.'),
        x('Un ____ me prestó el coche.', 'colega', 'Um colega me emprestou o carro.', 'pp'),
      ],
      note: 'Na Espanha, colega também é "amigo, parceiro" (informal).',
    }),
  ],
  ...guanajuatoTalk,
}
