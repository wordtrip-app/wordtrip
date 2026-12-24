import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { leonTalk } from '../phrases/b2-leon.ts'

// City 75: León. The oldest parliament: laws, votes and trials.

const s = spanishSense('B2')

export const phase75: Phase = {
  id: 'es:b2:25',
  number: 75,
  cefr: 'B2',
  city: 'León',
  region: 'Espanha',
  arrival: 'Aqui, em 1188, um rei precisou ouvir o povo antes de decidir: foi um dos primeiros parlamentos da Europa. A catedral tem mais vidro que parede. Leve bons argumentos: todo mundo tem opinião.',
  senses: [
    s('parlamento', 'noun', {
      definition: 'lugar donde se discuten y votan las leyes',
      definitionPt: 'lugar onde se discutem e se votam as leis',
      translationPt: 'parlamento', english: 'parliament', gender: 'm', topics: ['places', 'communication'],
      examples: [
        x('El ____ votó de madrugada.', 'parlamento', 'O parlamento votou de madrugada.', 'pp'),
        x('Visitamos el ____ con la escuela.', 'parlamento', 'Visitamos o parlamento com a escola.', 'pp'),
        x('Los ____ nacieron para limitar al rey.', 'parlamentos', 'Os parlamentos nasceram para limitar o rei.', 'pp'),
      ],
    }),
    s('parlamentario', 'adjective', {
      definition: 'relacionado con el lugar donde se votan las leyes',
      definitionPt: 'relacionado com o lugar onde se votam as leis',
      translationPt: 'parlamentar', english: 'parliamentary', topics: ['communication', 'work'],
      examples: [
        x('El debate ____ terminó a gritos.', 'parlamentario', 'O debate parlamentar terminou aos gritos.', 'pp'),
        x('Es periodista ____.', 'parlamentaria', 'É jornalista parlamentar.'),
        x('Los grupos ____ negocian.', 'parlamentarios', 'Os grupos parlamentares negociam.'),
      ],
    }),
    s('legislación', 'noun', {
      definition: 'conjunto de leyes de un país o sobre un tema',
      definitionPt: 'conjunto de leis de um país ou sobre um tema',
      translationPt: 'legislação', english: 'legislation', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('La ____ cambia cada año.', 'legislación', 'A legislação muda todo ano.'),
        x('Conoce bien la ____ laboral.', 'legislación', 'Conhece bem a legislação trabalhista.'),
        x('Falta una ____ sobre los drones.', 'legislación', 'Falta uma legislação sobre os drones.'),
      ],
    }),
    s('decreto', 'noun', {
      definition: 'orden que da un gobierno o un rey',
      definitionPt: 'ordem que um governo ou um rei dá',
      translationPt: 'decreto', english: 'decree', gender: 'm', topics: ['communication'],
      examples: [
        x('El ____ prohíbe el ruido nocturno.', 'decreto', 'O decreto proíbe o barulho noturno.'),
        x('Firmó tres ____ en un día.', 'decretos', 'Assinou três decretos em um dia.', 'pp'),
        x('Mi madre gobierna la casa por ____.', 'decreto', 'Minha mãe governa a casa por decreto.'),
      ],
    }),
    s('ciudadanía', 'noun', {
      definition: 'conjunto de habitantes de un país; también, derecho de pertenecer a él',
      definitionPt: 'conjunto de habitantes de um país; também, direito de pertencer a ele',
      translationPt: 'cidadania; população', english: 'citizenship; citizens', gender: 'f', topics: ['people', 'communication'],
      examples: [
        x('Pidió la ____ española.', 'ciudadanía', 'Pediu a cidadania espanhola.', 'pp'),
        x('La ____ está harta.', 'ciudadanía', 'A população está farta.'),
        x('Perdió su ____ en el exilio.', 'ciudadanía', 'Perdeu a cidadania no exílio.', 'pp'),
      ],
    }),
    s('monarquía', 'noun', {
      definition: 'sistema en que manda un rey o una reina',
      definitionPt: 'sistema em que manda um rei ou uma rainha',
      translationPt: 'monarquia', english: 'monarchy', gender: 'f', topics: ['communication', 'people'],
      antonym: ['república', 'república'],
      examples: [
        x('España es una ____.', 'monarquía', 'A Espanha é uma monarquia.'),
        x('La ____ cayó en una noche.', 'monarquía', 'A monarquia caiu em uma noite.', 'pp'),
        x('Compara dos ____ europeas.', 'monarquías', 'Compara duas monarquias europeias.'),
      ],
    }),
    s('monarca', 'noun', {
      definition: 'rey o reina',
      definitionPt: 'rei ou rainha',
      translationPt: 'monarca', english: 'monarch', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ saludó desde el balcón.', 'monarca', 'O monarca acenou da sacada.', 'pp'),
        x('La ____ escribía poemas.', 'monarca', 'A monarca escrevia poemas.', 'im'),
        x('Dos ____ firmaron la paz.', 'monarcas', 'Dois monarcas assinaram a paz.', 'pp'),
      ],
    }),
    s('trono', 'noun', {
      definition: 'silla especial de un rey',
      definitionPt: 'cadeira especial de um rei',
      translationPt: 'trono', english: 'throne', gender: 'm', topics: ['home', 'people'],
      examples: [
        x('Subió al ____ con ocho años.', 'trono', 'Subiu ao trono com oito anos.', 'pp'),
        x('El ____ está vacío.', 'trono', 'O trono está vazio.'),
        x('Mi abuelo tiene un sillón que es su ____.', 'trono', 'Meu avô tem uma poltrona que é o trono dele.'),
      ],
    }),
    s('reinado', 'noun', {
      definition: 'tiempo en que manda un rey o una reina',
      definitionPt: 'tempo em que manda um rei ou uma rainha',
      translationPt: 'reinado', english: 'reign', gender: 'm', topics: ['time', 'people'],
      examples: [
        x('Su ____ duró cuarenta años.', 'reinado', 'O reinado dele durou quarenta anos.', 'pp'),
        x('Fue un ____ tranquilo.', 'reinado', 'Foi um reinado tranquilo.', 'pp'),
        x('Terminó el ____ del campeón.', 'reinado', 'Terminou o reinado do campeão.', 'pp'),
      ],
    }),
    s('reinar', 'verb', {
      definition: 'gobernar un país con una corona; también, dominar en un lugar',
      definitionPt: 'governar um país com uma coroa; também, dominar num lugar',
      translationPt: 'reinar', english: 'to reign', topics: ['actions', 'people'],
      examples: [
        x('____ sin saber leer.', 'Reinó', 'Reinou sem saber ler.', 'pp'),
        x('En la biblioteca ____ el silencio.', 'reina', 'Na biblioteca reina o silêncio.'),
        x('Se cansó de ____ y se hizo monje.', 'reinar', 'Cansou-se de reinar e virou monge.', 'inf'),
      ],
    }),
    s('nobleza', 'noun', {
      definition: 'grupo de personas con títulos como conde o duque; también, bondad',
      definitionPt: 'grupo de pessoas com títulos como conde ou duque; também, bondade',
      translationPt: 'nobreza', english: 'nobility', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ no pagaba impuestos.', 'nobleza', 'A nobreza não pagava impostos.', 'im'),
        x('Actuó con ____.', 'nobleza', 'Agiu com nobreza.', 'pp'),
        x('Un título de ____ no llena la nevera.', 'nobleza', 'Um título de nobreza não enche a geladeira.'),
      ],
    }),
    s('privilegio', 'noun', {
      definition: 'ventaja que solo tienen algunos',
      definitionPt: 'vantagem que só alguns têm',
      translationPt: 'privilégio', english: 'privilege', gender: 'm', topics: ['people', 'descriptions'],
      examples: [
        x('Perdieron sus ____.', 'privilegios', 'Perderam os seus privilégios.', 'pp'),
        x('Es un ____ conocerla.', 'privilegio', 'É um privilégio conhecê-la.'),
        x('Ver esto es un ____.', 'privilegio', 'Ver isto é um privilégio.'),
      ],
    }),
    s('privilegiado', 'adjective', {
      definition: 'que tiene ventajas que otros no tienen; también, excelente',
      definitionPt: 'que tem vantagens que outros não têm; também, excelente',
      translationPt: 'privilegiado', english: 'privileged', topics: ['people', 'descriptions'],
      examples: [
        x('Tiene una memoria ____.', 'privilegiada', 'Tem uma memória privilegiada.'),
        x('Vivimos en un lugar ____.', 'privilegiado', 'Moramos num lugar privilegiado.'),
        x('Los más ____ protestaron.', 'privilegiados', 'Os mais privilegiados protestaram.', 'pp'),
      ],
    }),
    s('asamblea', 'noun', {
      definition: 'reunión de muchas personas para decidir algo',
      definitionPt: 'reunião de muitas pessoas para decidir algo',
      translationPt: 'assembleia', english: 'assembly, meeting', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('La ____ empieza a las siete.', 'asamblea', 'A assembleia começa às sete.'),
        x('Votaron en ____ y ganó el no.', 'asamblea', 'Votaram em assembleia e ganhou o não.', 'pp'),
        x('Las ____ del edificio son una guerra.', 'asambleas', 'As assembleias do prédio são uma guerra.'),
      ],
    }),
    s('representante', 'noun', {
      definition: 'persona que habla o actúa por otras',
      definitionPt: 'pessoa que fala ou age por outras',
      translationPt: 'representante', english: 'representative', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Elegimos un ____ por calle.', 'representante', 'Elegemos um representante por rua.', 'pp'),
        x('La ____ del grupo llegó tarde.', 'representante', 'A representante do grupo chegou tarde.', 'pp'),
        x('Los ____ del pueblo tenían voz.', 'representantes', 'Os representantes do povo tinham voz.', 'im'),
      ],
    }),
    s('votación', 'noun', {
      definition: 'acción de elegir entre varias opciones levantando la mano o con un papel',
      definitionPt: 'ação de escolher entre várias opções levantando a mão ou com um papel',
      translationPt: 'votação', english: 'vote, ballot', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ fue secreta.', 'votación', 'A votação foi secreta.', 'pp'),
        x('Ganaron la ____ por un voto.', 'votación', 'Ganharam a votação por um voto.', 'pp'),
        x('Repitieron la ____ tres veces.', 'votación', 'Repetiram a votação três vezes.', 'pp'),
      ],
    }),
    s('pactar', 'verb', {
      definition: 'llegar a un acuerdo y comprometerse a cumplirlo',
      definitionPt: 'chegar a um acordo e comprometer-se a cumpri-lo',
      translationPt: 'pactuar, fazer um acordo', english: 'to make a pact, to agree on', topics: ['communication'],
      examples: [
        x('____ una subida del dos por ciento.', 'Pactaron', 'Acordaram um aumento de dois por cento.', 'pp'),
        x('Prefiere ____ antes que perder.', 'pactar', 'Prefere fazer um acordo a perder.', 'inf'),
        x('Nunca ____ con mentirosos.', 'pacta', 'Nunca faz acordo com mentirosos.'),
      ],
    }),
    s('pacto', 'noun', {
      definition: 'acuerdo serio entre personas o grupos',
      definitionPt: 'acordo sério entre pessoas ou grupos',
      translationPt: 'pacto', english: 'pact', gender: 'm', topics: ['communication'],
      synonyms: { acuerdo: 'acordo' },
      examples: [
        x('Hicimos un ____ de silencio.', 'pacto', 'Fizemos um pacto de silêncio.', 'pp'),
        x('El ____ duró una semana.', 'pacto', 'O pacto durou uma semana.', 'pp'),
        x('Los ____ están para cumplirlos.', 'pactos', 'Os pactos existem para serem cumpridos.'),
      ],
    }),
    s('coalición', 'noun', {
      definition: 'unión de grupos políticos para gobernar o ganar',
      definitionPt: 'união de grupos políticos para governar ou ganhar',
      translationPt: 'coalizão', english: 'coalition', gender: 'f', topics: ['people', 'communication'],
      examples: [
        x('Gobierna una ____ de tres partidos.', 'coalición', 'Governa uma coalizão de três partidos.'),
        x('La ____ se rompió por un árbol.', 'coalición', 'A coalizão se rompeu por causa de uma árvore.', 'pp'),
        x('Forman ____ raras.', 'coaliciones', 'Formam coalizões estranhas.'),
      ],
    }),
    s('debatir', 'verb', {
      definition: 'discutir un tema con argumentos',
      definitionPt: 'discutir um tema com argumentos',
      translationPt: 'debater', english: 'to debate', topics: ['communication'],
      examples: [
        x('____ la ley desde marzo.', 'Debaten', 'Debatem a lei desde março.'),
        x('Me gusta ____ con mi suegro.', 'debatir', 'Gosto de debater com o meu sogro.'),
        x('____ tres horas sobre una farola.', 'Debatimos', 'Debatemos três horas sobre um poste de luz.', 'pp'),
      ],
    }),
    s('demandar', 'verb', {
      definition: 'llevar a alguien ante un juez; también, pedir algo con fuerza',
      definitionPt: 'levar alguém diante de um juiz; também, pedir algo com força',
      translationPt: 'processar; exigir', english: 'to sue; to demand', topics: ['actions', 'communication'],
      examples: [
        x('____ a su vecino por el gallo.', 'Demandó', 'Processou o vizinho por causa do galo.', 'pp'),
        x('Van a ____ a la compañía.', 'demandar', 'Vão processar a companhia.', 'inf'),
        x('Los alumnos ____ más recreo.', 'demandan', 'Os alunos exigem mais recreio.'),
      ],
    }),
    s('denuncia', 'noun', {
      definition: 'acción de contar un delito a la policía',
      definitionPt: 'ação de contar um crime à polícia',
      translationPt: 'denúncia, queixa', english: 'report, complaint', gender: 'f', topics: ['communication'],
      examples: [
        x('Puso una ____ por robo.', 'denuncia', 'Registrou uma queixa por roubo.', 'pp'),
        x('La ____ llegó tarde.', 'denuncia', 'A denúncia chegou tarde.', 'pp'),
        x('Reciben cien ____ al mes.', 'denuncias', 'Recebem cem denúncias por mês.'),
      ],
    }),
    s('denunciar', 'verb', {
      definition: 'contar un delito a la policía o algo malo al público',
      definitionPt: 'contar um crime à polícia ou algo ruim ao público',
      translationPt: 'denunciar', english: 'to report', topics: ['communication', 'actions'],
      examples: [
        x('____ a su propio jefe.', 'Denunció', 'Denunciou o próprio chefe.', 'pp'),
        x('La película ____ la pobreza.', 'denuncia', 'O filme denuncia a pobreza.'),
        x('Tienes que ____ el robo.', 'denunciar', 'Você tem que denunciar o roubo.', 'inf'),
      ],
    }),
    s('testimonio', 'noun', {
      definition: 'lo que cuenta alguien que vio o vivió algo',
      definitionPt: 'o que conta alguém que viu ou viveu algo',
      translationPt: 'testemunho, depoimento', english: 'testimony', gender: 'm', topics: ['communication'],
      examples: [
        x('Su ____ cambió el juicio.', 'testimonio', 'O depoimento dela mudou o julgamento.', 'pp'),
        x('Recogen ____ de abuelos.', 'testimonios', 'Recolhem testemunhos de avós.'),
        x('Las piedras dan ____ del pasado.', 'testimonio', 'As pedras dão testemunho do passado.'),
      ],
    }),
    s('testificar', 'verb', {
      definition: 'contar ante un juez lo que uno vio',
      definitionPt: 'contar diante de um juiz o que se viu',
      translationPt: 'testemunhar, depor', english: 'to testify', topics: ['communication'],
      examples: [
        x('____ sin mirar al acusado.', 'Testificó', 'Depôs sem olhar para o acusado.', 'pp'),
        x('Tengo que ____ el martes.', 'testificar', 'Tenho que depor na terça.'),
        x('Dos vecinos ____ a su favor.', 'testificaron', 'Dois vizinhos testemunharam a favor dele.', 'pp'),
      ],
    }),
    s('juramento', 'noun', {
      definition: 'promesa muy seria, a veces ante un juez o ante Dios',
      definitionPt: 'promessa muito séria, às vezes diante de um juiz ou de Deus',
      translationPt: 'juramento', english: 'oath', gender: 'm', topics: ['communication'],
      examples: [
        x('Rompió su ____ por amor.', 'juramento', 'Quebrou o juramento por amor.', 'pp'),
        x('Declaró bajo ____.', 'juramento', 'Declarou sob juramento.', 'pp'),
        x('Los médicos hacen un ____.', 'juramento', 'Os médicos fazem um juramento.'),
      ],
    }),
    s('inocencia', 'noun', {
      definition: 'falta de culpa; también, falta de malicia',
      definitionPt: 'falta de culpa; também, falta de malícia',
      translationPt: 'inocência', english: 'innocence', gender: 'f', topics: ['people', 'communication'],
      antonym: ['culpabilidad', 'culpa'],
      examples: [
        x('Demostró su ____ con un recibo.', 'inocencia', 'Provou a sua inocência com um recibo.', 'pp'),
        x('La ____ del niño nos hizo reír.', 'inocencia', 'A inocência do menino nos fez rir.', 'pp'),
        x('Nadie creía en su ____.', 'inocencia', 'Ninguém acreditava na inocência dele.', 'im'),
      ],
    }),
    s('culpabilidad', 'noun', {
      definition: 'hecho de haber cometido un delito; también, sensación de haber hecho mal',
      definitionPt: 'fato de ter cometido um crime; também, sensação de ter feito mal',
      translationPt: 'culpa', english: 'guilt', gender: 'f', topics: ['communication', 'feelings'],
      antonym: ['inocencia', 'inocência'],
      examples: [
        x('No hay pruebas de su ____.', 'culpabilidad', 'Não há provas da culpa dele.'),
        x('Admitió su ____ llorando.', 'culpabilidad', 'Admitiu a culpa chorando.', 'pp'),
        x('El sentimiento de ____ no lo deja dormir.', 'culpabilidad', 'O sentimento de culpa não o deixa dormir.'),
      ],
    }),
    s('veredicto', 'noun', {
      definition: 'decisión final de un jurado o de un juez',
      definitionPt: 'decisão final de um júri ou de um juiz',
      translationPt: 'veredito', english: 'verdict', gender: 'm', topics: ['communication'],
      examples: [
        x('El ____ sorprendió a la sala.', 'veredicto', 'O veredito surpreendeu a sala.', 'pp'),
        x('Esperan el ____ desde ayer.', 'veredicto', 'Esperam o veredito desde ontem.'),
        x('Probó mi sopa y dio su ____.', 'veredicto', 'Provou a minha sopa e deu o seu veredito.', 'pp'),
      ],
    }),
    s('condena', 'noun', {
      definition: 'castigo que decide un juez; también, crítica muy fuerte',
      definitionPt: 'castigo que um juiz decide; também, crítica muito forte',
      translationPt: 'pena, condenação', english: 'sentence; condemnation', gender: 'f', topics: ['communication'],
      examples: [
        x('Cumple una ____ de dos años.', 'condena', 'Cumpre uma pena de dois anos.'),
        x('La ____ fue demasiado dura.', 'condena', 'A pena foi dura demais.', 'pp'),
        x('Hubo ____ en todo el mundo.', 'condenas', 'Houve condenações no mundo todo.', 'pp'),
      ],
    }),
    s('apelar', 'verb', {
      definition: 'pedir a un juez superior que cambie una decisión; también, recurrir a algo',
      definitionPt: 'pedir a um juiz superior que mude uma decisão; também, recorrer a algo',
      translationPt: 'recorrer, apelar', english: 'to appeal', topics: ['communication'],
      examples: [
        x('Vamos a ____ la decisión.', 'apelar', 'Vamos recorrer da decisão.', 'inf'),
        x('____ a su buen corazón.', 'Apeló', 'Apelou para o bom coração dela.', 'pp'),
        x('Si pierden, ____ siempre.', 'apelan', 'Se perdem, recorrem sempre.'),
      ],
    }),
    s('apelación', 'noun', {
      definition: 'petición a un juez superior para que cambie una decisión',
      definitionPt: 'pedido a um juiz superior para que mude uma decisão',
      translationPt: 'recurso, apelação', english: 'appeal', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ tardó tres años.', 'apelación', 'O recurso demorou três anos.', 'pp'),
        x('Rechazaron la ____.', 'apelación', 'Rejeitaram o recurso.', 'pp'),
        x('Prepara dos ____ a la vez.', 'apelaciones', 'Prepara dois recursos ao mesmo tempo.'),
      ],
    }),
    s('indemnización', 'noun', {
      definition: 'dinero que se paga por un daño o por perder el trabajo',
      definitionPt: 'dinheiro que se paga por um dano ou por perder o emprego',
      translationPt: 'indenização', english: 'compensation', gender: 'f', topics: ['money', 'communication'],
      examples: [
        x('Cobró una ____ enorme.', 'indemnización', 'Recebeu uma indenização enorme.', 'pp'),
        x('La ____ no cubre los gastos.', 'indemnización', 'A indenização não cobre os gastos.'),
        x('Exigen ____ por el ruido.', 'indemnizaciones', 'Exigem indenizações pelo barulho.'),
      ],
    }),
    s('infracción', 'noun', {
      definition: 'acción contra una norma, sobre todo de tráfico',
      definitionPt: 'ação contra uma regra, sobretudo de trânsito',
      translationPt: 'infração', english: 'violation, offense', gender: 'f', topics: ['communication', 'transport'],
      examples: [
        x('Cometió una ____ leve.', 'infracción', 'Cometeu uma infração leve.', 'pp'),
        x('La ____ me costó cien euros.', 'infracción', 'A infração me custou cem euros.', 'pp'),
        x('La cámara graba las ____.', 'infracciones', 'A câmera grava as infrações.'),
      ],
    }),
    s('sanción', 'noun', {
      definition: 'castigo por no cumplir una norma',
      definitionPt: 'castigo por não cumprir uma regra',
      translationPt: 'sanção, multa, punição', english: 'penalty, sanction', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ es de tres partidos.', 'sanción', 'A punição é de três jogos.'),
        x('Retiraron las ____ al país.', 'sanciones', 'Retiraram as sanções ao país.', 'pp'),
        x('Recurrió la ____ y ganó.', 'sanción', 'Recorreu da multa e ganhou.', 'pp'),
      ],
    }),
    s('sancionar', 'verb', {
      definition: 'castigar a quien no cumple una norma',
      definitionPt: 'castigar quem não cumpre uma regra',
      translationPt: 'punir, multar', english: 'to penalize', topics: ['communication', 'actions'],
      examples: [
        x('Lo ____ por aparcar en la acera.', 'sancionaron', 'Ele foi multado por estacionar na calçada.', 'pp'),
        x('La ley ____ el maltrato animal.', 'sanciona', 'A lei pune os maus-tratos a animais.'),
        x('Quieren ____ a quien ensucie.', 'sancionar', 'Querem multar quem sujar.', 'inf'),
      ],
    }),
    s('vigente', 'adjective', {
      definition: 'que vale en este momento, dicho de una ley o costumbre',
      definitionPt: 'que vale neste momento, dito de uma lei ou costume',
      translationPt: 'vigente, em vigor', english: 'in force, current', topics: ['time', 'communication'],
      examples: [
        x('La norma sigue ____.', 'vigente', 'A regra continua em vigor.'),
        x('El contrato está ____ hasta mayo.', 'vigente', 'O contrato está em vigor até maio.'),
        x('Son costumbres aún ____.', 'vigentes', 'São costumes ainda vigentes.'),
      ],
    }),
    s('legítimo', 'adjective', {
      definition: 'que está de acuerdo con la ley o es justo',
      definitionPt: 'que está de acordo com a lei ou é justo',
      translationPt: 'legítimo', english: 'legitimate', topics: ['communication', 'descriptions'],
      antonym: ['ilegítimo', 'ilegítimo'],
      examples: [
        x('Es una duda ____.', 'legítima', 'É uma dúvida legítima.'),
        x('Actuó en ____ defensa.', 'legítima', 'Agiu em legítima defesa.', 'pp'),
        x('Es el dueño ____ del reloj.', 'legítimo', 'É o dono legítimo do relógio.'),
      ],
    }),
    s('jurídico', 'adjective', {
      definition: 'relacionado con las leyes y los abogados',
      definitionPt: 'relacionado com as leis e os advogados',
      translationPt: 'jurídico', english: 'legal', topics: ['communication', 'work'],
      examples: [
        x('Pidió ayuda ____.', 'jurídica', 'Pediu ajuda jurídica.', 'pp'),
        x('Es un problema ____, no moral.', 'jurídico', 'É um problema jurídico, não moral.'),
        x('Usan términos ____ rarísimos.', 'jurídicos', 'Usam termos jurídicos estranhíssimos.'),
      ],
    }),
    s('penal', 'adjective', {
      definition: 'relacionado con los delitos y sus castigos',
      definitionPt: 'relacionado com os crimes e as suas punições',
      translationPt: 'penal, criminal', english: 'criminal (law)', topics: ['communication'],
      examples: [
        x('Estudió derecho ____.', 'penal', 'Estudou direito penal.', 'pp'),
        x('No tiene antecedentes ____.', 'penales', 'Não tem antecedentes criminais.'),
        x('Reformaron el código ____.', 'penal', 'Reformaram o código penal.', 'pp'),
      ],
    }),
    s('régimen', 'noun', {
      definition: 'sistema de gobierno, a menudo sin libertad; también, plan de comidas para adelgazar',
      definitionPt: 'sistema de governo, muitas vezes sem liberdade; também, plano alimentar para emagrecer',
      translationPt: 'regime', english: 'regime; diet', gender: 'm', topics: ['people', 'food'],
      examples: [
        x('El ____ cayó sin un disparo.', 'régimen', 'O regime caiu sem um tiro.', 'pp'),
        x('Estoy a ____ desde el lunes.', 'régimen', 'Estou de regime desde segunda.'),
        x('Huyó de un ____ militar.', 'régimen', 'Fugiu de um regime militar.', 'pp'),
      ],
    }),
    s('estatuto', 'noun', {
      definition: 'conjunto de reglas de un grupo o de una región',
      definitionPt: 'conjunto de regras de um grupo ou de uma região',
      translationPt: 'estatuto', english: 'statute, bylaws', gender: 'm', topics: ['communication'],
      examples: [
        x('El ____ del club prohíbe fumar.', 'estatuto', 'O estatuto do clube proíbe fumar.'),
        x('Aprobaron el nuevo ____.', 'estatuto', 'Aprovaram o novo estatuto.', 'pp'),
        x('Nadie ha leído los ____.', 'estatutos', 'Ninguém leu os estatutos.'),
      ],
    }),
    s('norma', 'noun', {
      definition: 'regla que hay que cumplir',
      definitionPt: 'regra que é preciso cumprir',
      translationPt: 'norma, regra', english: 'rule', gender: 'f', topics: ['communication'],
      synonyms: { regla: 'regra' },
      examples: [
        x('La primera ____ es escuchar.', 'norma', 'A primeira regra é escutar.'),
        x('Se saltó todas las ____.', 'normas', 'Ele desrespeitou todas as regras.', 'pp'),
        x('Por ____, no abro los domingos.', 'norma', 'Por norma, não abro aos domingos.'),
      ],
    }),
    s('respaldo', 'noun', {
      definition: 'apoyo; también, parte de la silla donde descansa la espalda',
      definitionPt: 'apoio; também, parte da cadeira onde descansam as costas',
      translationPt: 'respaldo, apoio; encosto', english: 'backing, support; backrest', gender: 'm', topics: ['people', 'home'],
      examples: [
        x('Tiene el ____ de su barrio.', 'respaldo', 'Tem o apoio do seu bairro.'),
        x('El ____ de la silla está roto.', 'respaldo', 'O encosto da cadeira está quebrado.'),
        x('Perdió el ____ de los jóvenes.', 'respaldo', 'Perdeu o apoio dos jovens.', 'pp'),
      ],
    }),
    s('prohibición', 'noun', {
      definition: 'orden de no hacer algo',
      definitionPt: 'ordem de não fazer algo',
      translationPt: 'proibição', english: 'ban', gender: 'f', topics: ['communication'],
      antonym: ['permiso', 'permissão'],
      examples: [
        x('La ____ duró un verano.', 'prohibición', 'A proibição durou um verão.', 'pp'),
        x('Nadie respeta la ____ de fumar.', 'prohibición', 'Ninguém respeita a proibição de fumar.'),
        x('Llenaron el parque de ____.', 'prohibiciones', 'Encheram o parque de proibições.', 'pp'),
      ],
    }),
    s('comisario', 'noun', {
      definition: 'jefe de policía; también, organizador de una exposición',
      definitionPt: 'chefe de polícia; também, organizador de uma exposição',
      translationPt: 'delegado; curador', english: 'police chief; curator', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ no cree en casualidades.', 'comisario', 'O delegado não acredita em acasos.'),
        x('La ____ eligió veinte cuadros.', 'comisaria', 'A curadora escolheu vinte quadros.', 'pp', { wrong: ['sobrina', 'escritora', 'vecina'] }),
        x('Hablé con el ____ del barrio.', 'comisario', 'Falei com o delegado do bairro.', 'pp'),
      ],
    }),
    s('sesión', 'noun', {
      definition: 'reunión de trabajo, o cada vez que se hace una actividad o se pone una película',
      definitionPt: 'reunião de trabalho, ou cada vez que se faz uma atividade ou passa um filme',
      translationPt: 'sessão', english: 'session; showing', gender: 'f', topics: ['time', 'work'],
      examples: [
        x('La ____ acabó a medianoche.', 'sesión', 'A sessão acabou à meia-noite.', 'pp'),
        x('Vamos a la ____ de las ocho.', 'sesión', 'Vamos à sessão das oito.'),
        x('Necesito diez ____ de masaje.', 'sesiones', 'Preciso de dez sessões de massagem.'),
      ],
    }),
    s('comité', 'noun', {
      definition: 'grupo pequeño que decide sobre un tema',
      definitionPt: 'grupo pequeno que decide sobre um tema',
      translationPt: 'comitê', english: 'committee', gender: 'm', topics: ['work', 'communication'],
      examples: [
        x('El ____ se reúne en el bar.', 'comité', 'O comitê se reúne no bar.'),
        x('Formaron un ____ de bienvenida.', 'comité', 'Formaram um comitê de boas-vindas.', 'pp'),
        x('Tres ____ y ninguna decisión.', 'comités', 'Três comitês e nenhuma decisão.'),
      ],
    }),
    s('infringir', 'verb', {
      definition: 'no cumplir una ley o una regla',
      definitionPt: 'não cumprir uma lei ou uma regra',
      translationPt: 'infringir, violar', english: 'to break (a rule)', topics: ['communication', 'actions'],
      antonym: ['cumplir', 'cumprir'],
      examples: [
        x('____ tres reglas en un minuto.', 'Infringió', 'Infringiu três regras em um minuto.', 'pp'),
        x('Quien ____ la ley paga.', 'infringe', 'Quem infringe a lei paga.'),
        x('No quiero ____ nada.', 'infringir', 'Não quero infringir nada.'),
      ],
    }),
    s('legislar', 'verb', {
      definition: 'hacer leyes',
      definitionPt: 'fazer leis',
      translationPt: 'legislar', english: 'to legislate', topics: ['communication', 'work'],
      examples: [
        x('____ para ellos mismos.', 'Legislan', 'Legislam para eles mesmos.'),
        x('Es difícil ____ sobre el amor.', 'legislar', 'É difícil legislar sobre o amor.'),
        x('Por fin ____ contra el ruido.', 'legislaron', 'Finalmente legislaram contra o barulho.', 'pp'),
      ],
    }),
  ],
  ...leonTalk,
}
