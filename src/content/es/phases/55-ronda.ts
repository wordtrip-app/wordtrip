import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { rondaTalk } from '../phrases/b2-ronda.ts'

// City 55: Ronda. The town over the gorge: risk, bandits and danger.

const s = spanishSense('B2')

export const phase55: Phase = {
  id: 'es:b2:05',
  number: 55,
  cefr: 'B2',
  city: 'Ronda',
  region: 'Espanha',
  arrival: 'A cidade foi cortada ao meio por um penhasco de cem metros, com uma ponte de pedra no meio. Nestas serras viviam os bandoleiros que assaltavam as carruagens. Olhe para baixo só se tiver coragem.',
  senses: [
    s('abismo', 'noun', {
      definition: 'lugar muy profundo y peligroso',
      definitionPt: 'lugar muito profundo e perigoso',
      translationPt: 'abismo', english: 'abyss', gender: 'm', topics: ['nature'],
      examples: [
        x('El puente cruza el ____.', 'abismo', 'A ponte cruza o abismo.'),
        x('Se asomó al ____ y dio un paso atrás.', 'abismo', 'Debruçou-se sobre o abismo e deu um passo para trás.', 'pp'),
        x('Hay un ____ entre ricos y pobres.', 'abismo', 'Há um abismo entre ricos e pobres.'),
      ],
    }),
    s('vértigo', 'noun', {
      definition: 'miedo o mareo al mirar desde un lugar alto',
      definitionPt: 'medo ou tontura ao olhar de um lugar alto',
      translationPt: 'vertigem', english: 'vertigo', gender: 'm', topics: ['health', 'feelings'],
      examples: [
        x('Tengo ____ hasta en una silla.', 'vértigo', 'Tenho vertigem até em cima de uma cadeira.'),
        x('La altura le da ____.', 'vértigo', 'A altura lhe dá vertigem.'),
        x('Mirar abajo produce ____.', 'vértigo', 'Olhar para baixo dá vertigem.'),
      ],
    }),
    s('bandido', 'noun', {
      definition: 'persona que roba en los caminos',
      definitionPt: 'pessoa que rouba nas estradas',
      translationPt: 'bandido', english: 'bandit', gender: 'm', topics: ['people'],
      examples: [
        x('Los ____ se escondían en la sierra.', 'bandidos', 'Os bandidos se escondiam na serra.', 'im'),
        x('El ____ repartía el dinero con los pobres.', 'bandido', 'O bandido dividia o dinheiro com os pobres.', 'im'),
        x('Este museo cuenta la vida de un ____.', 'bandido', 'Este museu conta a vida de um bandido.'),
      ],
    }),
    s('atraco', 'noun', {
      definition: 'robo con armas o amenazas a un banco o a una persona',
      definitionPt: 'roubo com armas ou ameaças a um banco ou a uma pessoa',
      translationPt: 'assalto', english: 'robbery, holdup', gender: 'm', topics: ['actions'],
      synonyms: { asalto: 'assalto' },
      examples: [
        x('Hubo un ____ en la joyería.', 'atraco', 'Houve um assalto na joalheria.', 'pp'),
        x('¿Cinco euros por un agua? ¡Es un ____!', 'atraco', 'Cinco euros por uma água? É um assalto!'),
        x('El ____ duró tres minutos.', 'atraco', 'O assalto durou três minutos.', 'pp'),
      ],
    }),
    s('asalto', 'noun', {
      definition: 'ataque rápido para robar o entrar en un lugar',
      definitionPt: 'ataque rápido para roubar ou entrar num lugar',
      translationPt: 'assalto, invasão', english: 'assault, raid', gender: 'm', topics: ['actions'],
      examples: [
        x('El ____ a la diligencia fue de noche.', 'asalto', 'O assalto à diligência foi à noite.', 'pp'),
        x('La policía preparó el ____ a la casa.', 'asalto', 'A polícia preparou a invasão da casa.', 'pp'),
        x('Ganó la pelea en el quinto ____.', 'asalto', 'Ganhou a luta no quinto assalto.', 'pp'),
      ],
    }),
    s('pistolero', 'noun', {
      definition: 'hombre que usa armas de fuego para robar o matar',
      definitionPt: 'homem que usa armas de fogo para roubar ou matar',
      translationPt: 'pistoleiro', english: 'gunman', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ entró en el bar y pidió leche.', 'pistolero', 'O pistoleiro entrou no bar e pediu leite.', 'pp'),
        x('Contrataron a dos ____.', 'pistoleros', 'Contrataram dois pistoleiros.', 'pp'),
        x('Hace de ____ en una película.', 'pistolero', 'Faz papel de pistoleiro num filme.'),
      ],
    }),
    s('botín', 'noun', {
      definition: 'lo que se llevan los ladrones; también, bota corta',
      definitionPt: 'o que os ladrões levam; também, bota curta',
      translationPt: 'butim, botinha', english: 'loot; ankle boot', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Escondieron el ____ en una cueva.', 'botín', 'Esconderam o butim numa caverna.', 'pp'),
        x('Nadie encontró nunca el ____.', 'botín', 'Ninguém nunca encontrou o butim.', 'pp'),
        x('Llevaba unos ____ de cuero.', 'botines', 'Usava umas botinhas de couro.', 'im'),
      ],
    }),
    s('trampa', 'noun', {
      definition: 'engaño o aparato para atrapar a alguien',
      definitionPt: 'engano ou aparelho para pegar alguém',
      translationPt: 'armadilha, trapaça', english: 'trap, cheat', gender: 'f', topics: ['actions'],
      examples: [
        x('Era una ____ y caímos todos.', 'trampa', 'Era uma armadilha e todos caímos.', 'pp'),
        x('Hace ____ jugando a las cartas.', 'trampas', 'Faz trapaça jogando cartas.'),
        x('Pusieron ____ para ratones.', 'trampas', 'Puseram armadilhas para ratos.', 'pp'),
      ],
    }),
    s('rehén', 'noun', {
      definition: 'persona atrapada a cambio de algo',
      definitionPt: 'pessoa presa em troca de algo',
      translationPt: 'refém', english: 'hostage', gender: 'm', topics: ['people'],
      examples: [
        x('Soltaron a los ____ al amanecer.', 'rehenes', 'Soltaram os reféns ao amanhecer.', 'pp'),
        x('El ____ habló con la prensa.', 'rehén', 'O refém falou com a imprensa.', 'pp'),
        x('Tomaron un ____ y pidieron dinero.', 'rehén', 'Fizeram um refém e pediram dinheiro.', 'pp'),
      ],
    }),
    s('rescate', 'noun', {
      definition: 'acción de salvar a alguien; también, dinero que piden los secuestradores',
      definitionPt: 'ação de salvar alguém; também, dinheiro que os sequestradores pedem',
      translationPt: 'resgate', english: 'rescue; ransom', gender: 'm', topics: ['actions', 'money'],
      examples: [
        x('El ____ en la montaña duró horas.', 'rescate', 'O resgate na montanha durou horas.', 'pp'),
        x('Pagaron el ____ con monedas de oro.', 'rescate', 'Pagaram o resgate com moedas de ouro.', 'pp'),
        x('El equipo de ____ ya viene.', 'rescate', 'A equipe de resgate já vem.'),
      ],
    }),
    s('persecución', 'noun', {
      definition: 'acción de ir detrás de alguien para atraparlo',
      definitionPt: 'ação de ir atrás de alguém para pegá-lo',
      translationPt: 'perseguição', english: 'chase, persecution', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ acabó en el río.', 'persecución', 'A perseguição acabou no rio.', 'pp'),
        x('Fue una ____ de película.', 'persecución', 'Foi uma perseguição de filme.', 'pp'),
        x('Huyeron de la ____ religiosa.', 'persecución', 'Fugiram da perseguição religiosa.', 'pp'),
      ],
    }),
    s('huida', 'noun', {
      definition: 'acción de escapar',
      definitionPt: 'ação de escapar',
      translationPt: 'fuga', english: 'escape, flight', gender: 'f', topics: ['actions'],
      synonyms: { fuga: 'fuga' },
      examples: [
        x('Planearon la ____ durante un año.', 'huida', 'Planejaram a fuga durante um ano.', 'pp'),
        x('La ____ fue por el túnel.', 'huida', 'A fuga foi pelo túnel.', 'pp'),
        x('En su ____ perdió un zapato.', 'huida', 'Na sua fuga perdeu um sapato.', 'pp'),
      ],
    }),
    s('acoso', 'noun', {
      definition: 'acción de molestar a alguien una y otra vez',
      definitionPt: 'ação de incomodar alguém repetidamente',
      translationPt: 'assédio', english: 'harassment, bullying', gender: 'm', topics: ['actions', 'feelings'],
      examples: [
        x('El ____ escolar es un problema serio.', 'acoso', 'O bullying na escola é um problema sério.'),
        x('Denunció el ____ de su jefe.', 'acoso', 'Denunciou o assédio do seu chefe.', 'pp'),
        x('Sufre el ____ de los fotógrafos.', 'acoso', 'Sofre o assédio dos fotógrafos.'),
      ],
    }),
    s('agresión', 'noun', {
      definition: 'ataque a una persona',
      definitionPt: 'ataque a uma pessoa',
      translationPt: 'agressão', english: 'assault, aggression', gender: 'f', topics: ['actions'],
      examples: [
        x('La cámara grabó la ____.', 'agresión', 'A câmera gravou a agressão.', 'pp'),
        x('Fue condenado por ____.', 'agresión', 'Foi condenado por agressão.', 'pp'),
        x('Las ____ a médicos aumentaron.', 'agresiones', 'As agressões a médicos aumentaram.', 'pp'),
      ],
    }),
    s('acantilado', 'noun', {
      definition: 'costa o pared de roca muy alta y vertical',
      definitionPt: 'costa ou parede de rocha muito alta e vertical',
      translationPt: 'penhasco, falésia', english: 'cliff', gender: 'm', topics: ['nature'],
      examples: [
        x('Hay casas al borde del ____.', 'acantilado', 'Há casas à beira do penhasco.'),
        x('Las olas golpean el ____.', 'acantilado', 'As ondas batem na falésia.'),
        x('Los ____ del sur son blancos.', 'acantilados', 'As falésias do sul são brancas.'),
      ],
    }),
    s('barranco', 'noun', {
      definition: 'corte profundo en la tierra hecho por el agua',
      definitionPt: 'corte profundo na terra feito pela água',
      translationPt: 'barranco, ravina', english: 'ravine', gender: 'm', topics: ['nature'],
      examples: [
        x('El coche cayó por el ____.', 'barranco', 'O carro caiu no barranco.', 'pp'),
        x('Un camino baja hasta el fondo del ____.', 'barranco', 'Um caminho desce até o fundo da ravina.'),
        x('Las cabras cruzan el ____ sin mirar.', 'barranco', 'As cabras cruzam o barranco sem olhar.'),
      ],
    }),
    s('delincuente', 'noun', {
      definition: 'persona que comete delitos',
      definitionPt: 'pessoa que comete crimes',
      translationPt: 'criminoso', english: 'criminal, offender', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ dejó sus huellas.', 'delincuente', 'O criminoso deixou as suas digitais.', 'pp'),
        x('Detuvieron a dos ____ en el puente.', 'delincuentes', 'Prenderam dois criminosos na ponte.', 'pp'),
        x('Nadie nace ____.', 'delincuente', 'Ninguém nasce criminoso.'),
      ],
    }),
    s('emboscada', 'noun', {
      definition: 'ataque por sorpresa de alguien escondido',
      definitionPt: 'ataque de surpresa de alguém escondido',
      translationPt: 'emboscada', english: 'ambush', gender: 'f', topics: ['actions'],
      examples: [
        x('Prepararon una ____ entre las rocas.', 'emboscada', 'Prepararam uma emboscada entre as rochas.', 'pp'),
        x('La patrulla cayó en una ____.', 'emboscada', 'A patrulha caiu numa emboscada.', 'pp'),
        x('Olía a ____ desde el principio.', 'emboscada', 'Cheirava a emboscada desde o começo.', 'im'),
      ],
    }),
    s('asaltar', 'verb', {
      definition: 'atacar para robar',
      definitionPt: 'atacar para roubar',
      translationPt: 'assaltar', english: 'to rob, to assault', topics: ['actions'],
      synonyms: { atracar: 'assaltar' },
      examples: [
        x('____ el tren correo.', 'Asaltaron', 'Assaltaram o trem do correio.', 'pp'),
        x('Me ____ una duda.', 'asaltó', 'Uma dúvida me assaltou.', 'pp'),
        x('Por las noches ____ la nevera.', 'asalta', 'À noite ele assalta a geladeira.'),
      ],
    }),
    s('fugarse', 'verb', {
      definition: 'escapar de un lugar, por ejemplo de la cárcel',
      definitionPt: 'escapar de um lugar, por exemplo da prisão',
      translationPt: 'fugir, escapar', english: 'to escape, to run away', topics: ['actions'],
      synonyms: { escaparse: 'escapar' },
      examples: [
        x('Se ____ de la cárcel con una cuchara.', 'fugó', 'Fugiu da prisão com uma colher.', 'pp'),
        x('Se ____ para casarse.', 'fugaron', 'Fugiram para se casar.', 'pp'),
        x('Intentó ____ vestido de cura.', 'fugarse', 'Tentou fugir vestido de padre.', 'inf'),
      ],
    }),
    s('apuñalar', 'verb', {
      definition: 'herir a alguien con un cuchillo',
      definitionPt: 'ferir alguém com uma faca',
      translationPt: 'esfaquear, apunhalar', english: 'to stab', topics: ['actions'],
      examples: [
        x('Lo ____ por la espalda.', 'apuñalaron', 'Apunhalaram-no pelas costas.', 'pp'),
        x('En la obra, el conde ____ a su rival.', 'apuñala', 'Na peça, o conde apunhala o seu rival.'),
        x('Intentó ____ al rey en misa.', 'apuñalar', 'Tentou apunhalar o rei na missa.', 'inf'),
      ],
    }),
    s('atropellar', 'verb', {
      definition: 'chocar un vehículo contra una persona o animal',
      definitionPt: 'bater um veículo em uma pessoa ou animal',
      translationPt: 'atropelar', english: 'to run over', topics: ['transport'],
      examples: [
        x('Una moto casi me ____.', 'atropella', 'Uma moto quase me atropela.'),
        x('____ a un ciervo en la curva.', 'Atropellaron', 'Atropelaram um cervo na curva.', 'pp'),
        x('Frenó para no ____ al gato.', 'atropellar', 'Freou para não atropelar o gato.', 'inf'),
      ],
    }),
    s('tropezar', 'verb', {
      definition: 'chocar con el pie contra algo y casi caer',
      definitionPt: 'bater com o pé em algo e quase cair',
      translationPt: 'tropeçar', english: 'to trip', topics: ['actions'],
      examples: [
        x('____ con una piedra del puente.', 'Tropecé', 'Tropecei numa pedra da ponte.', 'pp'),
        x('Siempre ____ en el mismo escalón.', 'tropieza', 'Sempre tropeça no mesmo degrau.'),
        x('Cuidado de no ____ con el cable.', 'tropezar', 'Cuidado para não tropeçar no cabo.', 'inf'),
      ],
    }),
    s('derribar', 'verb', {
      definition: 'hacer caer algo o a alguien al suelo',
      definitionPt: 'fazer cair algo ou alguém no chão',
      translationPt: 'derrubar', english: 'to knock down', topics: ['actions'],
      synonyms: { tirar: 'derrubar' }, antonym: ['levantar', 'levantar'],
      examples: [
        x('El viento ____ tres árboles.', 'derribó', 'O vento derrubou três árvores.', 'pp'),
        x('Van a ____ el edificio viejo.', 'derribar', 'Vão derrubar o prédio velho.', 'inf'),
        x('El toro ____ la puerta.', 'derribó', 'O touro derrubou a porta.', 'pp'),
      ],
    }),
    s('amenaza', 'noun', {
      definition: 'aviso de que se va a hacer daño; también, peligro',
      definitionPt: 'aviso de que se vai fazer mal; também, perigo',
      translationPt: 'ameaça', english: 'threat', gender: 'f', topics: ['communication'],
      examples: [
        x('Recibió una ____ por carta.', 'amenaza', 'Recebeu uma ameaça por carta.', 'pp'),
        x('No me gustan las ____.', 'amenazas', 'Não gosto de ameaças.'),
        x('El plástico es una ____ para el mar.', 'amenaza', 'O plástico é uma ameaça para o mar.'),
      ],
    }),
    s('estremecerse', 'verb', {
      definition: 'temblar por miedo, frío o emoción',
      definitionPt: 'tremer de medo, frio ou emoção',
      translationPt: 'estremecer', english: 'to shudder', topics: ['feelings'],
      examples: [
        x('Me ____ al mirar abajo.', 'estremezco', 'Estremeço ao olhar para baixo.'),
        x('Se ____ al oír el disparo.', 'estremeció', 'Estremeceu ao ouvir o tiro.', 'pp'),
        x('La tierra se ____ un segundo.', 'estremeció', 'A terra estremeceu por um segundo.', 'pp'),
      ],
    }),
    s('empujón', 'noun', {
      definition: 'golpe para mover a alguien o algo hacia delante',
      definitionPt: 'pancada para mover alguém ou algo para a frente',
      translationPt: 'empurrão', english: 'push, shove', gender: 'm', topics: ['actions'],
      examples: [
        x('Me dio un ____ en el metro.', 'empujón', 'Me deu um empurrão no metrô.', 'pp'),
        x('La puerta se abre con un ____.', 'empujón', 'A porta se abre com um empurrão.'),
        x('Necesito un ____ para empezar.', 'empujón', 'Preciso de um empurrãozinho para começar.'),
      ],
    }),
    s('inseguro', 'adjective', {
      definition: 'que tiene dudas o que puede ser peligroso',
      definitionPt: 'que tem dúvidas ou que pode ser perigoso',
      translationPt: 'inseguro', english: 'insecure, unsafe', topics: ['feelings', 'descriptions'],
      antonym: ['seguro', 'seguro'],
      examples: [
        x('El puente viejo es ____.', 'inseguro', 'A ponte velha é insegura.'),
        x('Me siento ____ conduciendo de noche.', 'insegura', 'Eu me sinto insegura dirigindo à noite.'),
        x('Son barrios ____ de madrugada.', 'inseguros', 'São bairros inseguros de madrugada.'),
      ],
    }),
    s('audaz', 'adjective', {
      definition: 'que se atreve a cosas difíciles',
      definitionPt: 'que se atreve a coisas difíceis',
      translationPt: 'audaz', english: 'bold, daring', topics: ['people'],
      synonyms: { atrevido: 'ousado' }, antonym: ['cobarde', 'covarde'],
      examples: [
        x('Fue un plan ____, pero funcionó.', 'audaz', 'Foi um plano audaz, mas funcionou.', 'pp'),
        x('Una periodista ____ entró en la cueva.', 'audaz', 'Uma jornalista audaz entrou na caverna.', 'pp'),
        x('Los más ____ cruzan sin cuerda.', 'audaces', 'Os mais audazes atravessam sem corda.'),
      ],
    }),
    s('imprudente', 'adjective', {
      definition: 'que actúa sin pensar en el peligro',
      definitionPt: 'que age sem pensar no perigo',
      translationPt: 'imprudente', english: 'reckless', topics: ['people'],
      antonym: ['prudente', 'prudente'],
      examples: [
        x('Es ____ subir con lluvia.', 'imprudente', 'É imprudente subir com chuva.'),
        x('Un conductor ____ causó el choque.', 'imprudente', 'Um motorista imprudente causou a batida.', 'pp'),
        x('Fuimos ____, pero tuvimos suerte.', 'imprudentes', 'Fomos imprudentes, mas tivemos sorte.', 'pp'),
      ],
    }),
    s('prudente', 'adjective', {
      definition: 'que piensa antes de actuar y evita riesgos',
      definitionPt: 'que pensa antes de agir e evita riscos',
      translationPt: 'prudente', english: 'prudent, careful', topics: ['people'],
      antonym: ['imprudente', 'imprudente'],
      examples: [
        x('Sé ____ en la carretera.', 'prudente', 'Seja prudente na estrada.', 'i'),
        x('Lo más ____ es volver mañana.', 'prudente', 'O mais prudente é voltar amanhã.'),
        x('Los pilotos viejos son ____.', 'prudentes', 'Os pilotos velhos são prudentes.'),
      ],
    }),
    s('vulnerable', 'adjective', {
      definition: 'que puede recibir daño fácilmente',
      definitionPt: 'que pode ser ferido facilmente',
      translationPt: 'vulnerável', english: 'vulnerable', topics: ['descriptions'],
      examples: [
        x('Los ancianos son más ____ al calor.', 'vulnerables', 'Os idosos são mais vulneráveis ao calor.'),
        x('El castillo era ____ por el norte.', 'vulnerable', 'O castelo era vulnerável pelo norte.', 'im'),
        x('Se mostró ____ por primera vez.', 'vulnerable', 'Mostrou-se vulnerável pela primeira vez.', 'pp'),
      ],
    }),
    s('torero', 'noun', {
      definition: 'hombre que se enfrenta a los toros en una plaza',
      definitionPt: 'homem que enfrenta os touros numa arena',
      translationPt: 'toureiro', english: 'bullfighter', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('El ____ rezó antes de salir.', 'torero', 'O toureiro rezou antes de sair.', 'pp'),
        x('Un ____ famoso nació en esta calle.', 'torero', 'Um toureiro famoso nasceu nesta rua.', 'pp'),
        x('Ya hay menos ____ que antes.', 'toreros', 'Já há menos toureiros que antes.'),
      ],
    }),
    s('cuerno', 'noun', {
      definition: 'hueso duro en la cabeza del toro o de la cabra',
      definitionPt: 'osso duro na cabeça do touro ou da cabra',
      translationPt: 'chifre', english: 'horn', gender: 'm', topics: ['animals'],
      examples: [
        x('El ____ le rozó la pierna.', 'cuerno', 'O chifre raspou na perna dele.', 'pp'),
        x('Las cabras luchan con los ____.', 'cuernos', 'As cabras lutam com os chifres.'),
        x('Tocaban un ____ para dar la alarma.', 'cuerno', 'Tocavam um chifre para dar o alarme.', 'im'),
      ],
    }),
    s('desafío', 'noun', {
      definition: 'algo difícil que pone a prueba tu capacidad',
      definitionPt: 'algo difícil que põe à prova a sua capacidade',
      translationPt: 'desafio', english: 'challenge', gender: 'm', topics: ['actions'],
      synonyms: { reto: 'desafio' },
      examples: [
        x('Acepto el ____.', 'desafío', 'Aceito o desafio.'),
        x('Bajar a pie es todo un ____.', 'desafío', 'Descer a pé é um verdadeiro desafio.'),
        x('Este año trae nuevos ____.', 'desafíos', 'Este ano traz novos desafios.'),
      ],
    }),
    s('desafiar', 'verb', {
      definition: 'invitar a competir, o enfrentar algo sin miedo',
      definitionPt: 'chamar para competir, ou enfrentar algo sem medo',
      translationPt: 'desafiar', english: 'to challenge, to defy', topics: ['actions'],
      synonyms: { retar: 'desafiar' },
      examples: [
        x('Te ____ a cruzar sin gritar.', 'desafío', 'Desafio você a atravessar sem gritar.'),
        x('____ a su padre y se hizo actor.', 'Desafió', 'Desafiou o pai e virou ator.', 'pp'),
        x('El edificio parece ____ la gravedad.', 'desafiar', 'O prédio parece desafiar a gravidade.', 'inf'),
      ],
    }),
    s('precaución', 'noun', {
      definition: 'cuidado que se toma para evitar un peligro',
      definitionPt: 'cuidado que se toma para evitar um perigo',
      translationPt: 'precaução', english: 'precaution, caution', gender: 'f', topics: ['actions'],
      examples: [
        x('Conduzca con ____.', 'precaución', 'Dirija com precaução.', 'i'),
        x('Tomamos todas las ____.', 'precauciones', 'Tomamos todas as precauções.', 'pp'),
        x('Por ____, cerraron el sendero.', 'precaución', 'Por precaução, fecharam a trilha.', 'pp'),
      ],
    }),
    s('hueco', 'noun', {
      definition: 'espacio vacío en algo',
      definitionPt: 'espaço vazio em algo',
      translationPt: 'buraco, vão, espaço', english: 'gap, hollow', gender: 'm', topics: ['descriptions'],
      synonyms: { agujero: 'buraco' },
      examples: [
        x('Hay un ____ en la pared.', 'hueco', 'Há um buraco na parede.'),
        x('¿Tienes un ____ en tu agenda?', 'hueco', 'Você tem um espaço na sua agenda?'),
        x('La llave cayó por un ____ del puente.', 'hueco', 'A chave caiu por um vão da ponte.', 'pp'),
      ],
    }),
    s('desesperadamente', 'adverb', {
      definition: 'de forma muy angustiada, con mucha necesidad',
      definitionPt: 'de forma muito angustiada, com muita necessidade',
      translationPt: 'desesperadamente', english: 'desperately', topics: ['feelings'],
      examples: [
        x('Buscaba ____ una salida.', 'desesperadamente', 'Procurava desesperadamente uma saída.', 'im'),
        x('Gritó ____ desde el fondo.', 'desesperadamente', 'Gritou desesperadamente lá do fundo.', 'pp'),
        x('Necesito ____ un café.', 'desesperadamente', 'Preciso desesperadamente de um café.'),
      ],
    }),
    s('gravemente', 'adverb', {
      definition: 'de forma muy seria',
      definitionPt: 'de forma muito séria',
      translationPt: 'gravemente', english: 'seriously, gravely', topics: ['health', 'descriptions'],
      examples: [
        x('Resultó ____ herido.', 'gravemente', 'Ficou gravemente ferido.', 'pp'),
        x('El incendio afectó ____ al bosque.', 'gravemente', 'O incêndio afetou gravemente a floresta.', 'pp'),
        x('Está ____ enferma.', 'gravemente', 'Está gravemente doente.'),
      ],
    }),
    s('demonio', 'noun', {
      definition: 'ser malo que vive en el infierno',
      definitionPt: 'ser mau que vive no inferno',
      translationPt: 'demônio', english: 'demon, devil', gender: 'm', topics: ['people'],
      synonyms: { diablo: 'diabo' }, antonym: ['ángel', 'anjo'],
      examples: [
        x('El caballo corría como un ____.', 'demonio', 'O cavalo corria como um demônio.', 'im'),
        x('¿Qué ____ haces ahí arriba?', 'demonios', 'Que diabos você está fazendo aí em cima?'),
        x('Hay un ____ tallado en la puerta.', 'demonio', 'Há um demônio esculpido na porta.'),
      ],
    }),
    s('pelea', 'noun', {
      definition: 'discusión fuerte o golpes entre personas',
      definitionPt: 'discussão forte ou golpes entre pessoas',
      translationPt: 'briga', english: 'fight, quarrel', gender: 'f', topics: ['actions', 'communication'],
      examples: [
        x('La ____ empezó por una silla.', 'pelea', 'A briga começou por causa de uma cadeira.', 'pp'),
        x('No busques ____.', 'pelea', 'Não procure briga.', 's'),
        x('Tuvo una ____ con su novia.', 'pelea', 'Teve uma briga com a namorada.', 'pp'),
      ],
    }),
    s('lucha', 'noun', {
      definition: 'esfuerzo para vencer a alguien o conseguir algo',
      definitionPt: 'esforço para vencer alguém ou conseguir algo',
      translationPt: 'luta', english: 'struggle, fight', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ contra el fuego duró dos días.', 'lucha', 'A luta contra o fogo durou dois dias.', 'pp'),
        x('Dedicó su vida a la ____ por la libertad.', 'lucha', 'Dedicou a vida à luta pela liberdade.', 'pp'),
        x('Practica ____ desde niña.', 'lucha', 'Pratica luta desde menina.'),
      ],
    }),
    s('secuestrador', 'noun', {
      definition: 'persona que se lleva a otra a la fuerza y pide dinero',
      definitionPt: 'pessoa que leva outra à força e pede dinheiro',
      translationPt: 'sequestrador', english: 'kidnapper', gender: 'm', topics: ['people'],
      examples: [
        x('El ____ pidió un millón.', 'secuestrador', 'O sequestrador pediu um milhão.', 'pp'),
        x('Los ____ llevaban máscaras.', 'secuestradores', 'Os sequestradores usavam máscaras.', 'im'),
        x('Reconoció la voz del ____.', 'secuestrador', 'Reconheceu a voz do sequestrador.', 'pp'),
      ],
    }),
    s('vencido', 'adjective', {
      definition: 'que perdió; también, que ya pasó de su fecha',
      definitionPt: 'que perdeu; também, que já passou da data',
      translationPt: 'vencido', english: 'defeated; expired', topics: ['descriptions'],
      antonym: ['vencedor', 'vencedor'],
      examples: [
        x('No te des por ____.', 'vencido', 'Não se dê por vencido.', 's'),
        x('El yogur está ____.', 'vencido', 'O iogurte está vencido.'),
        x('El ejército ____ cruzó el puente.', 'vencido', 'O exército vencido atravessou a ponte.', 'pp'),
      ],
    }),
    s('cobarde', 'adjective', {
      definition: 'que tiene demasiado miedo para actuar',
      definitionPt: 'que tem medo demais para agir',
      translationPt: 'covarde', english: 'coward, cowardly', topics: ['people'],
      antonym: ['valiente', 'valente'],
      examples: [
        x('No soy ____, soy realista.', 'cobarde', 'Não sou covarde, sou realista.'),
        x('Atacar por la espalda es ____.', 'cobarde', 'Atacar pelas costas é covarde.'),
        x('Los ____ viven más, decía mi abuelo.', 'cobardes', 'Os covardes vivem mais, dizia o meu avô.', 'im'),
      ],
    }),
    s('muslo', 'noun', {
      definition: 'parte de la pierna encima de la rodilla',
      definitionPt: 'parte da perna acima do joelho',
      translationPt: 'coxa', english: 'thigh', gender: 'm', topics: ['health'],
      examples: [
        x('La bala le tocó el ____.', 'muslo', 'A bala pegou na coxa dele.', 'pp'),
        x('Me duelen los ____ de tanto subir.', 'muslos', 'Minhas coxas doem de tanto subir.'),
        x('Quiero un ____ de pollo.', 'muslo', 'Quero uma coxa de frango.'),
      ],
    }),
    s('misericordia', 'noun', {
      definition: 'compasión que lleva a perdonar',
      definitionPt: 'compaixão que leva a perdoar',
      translationPt: 'misericórdia', english: 'mercy', gender: 'f', topics: ['feelings'],
      synonyms: { piedad: 'piedade' },
      examples: [
        x('Pidió ____ de rodillas.', 'misericordia', 'Pediu misericórdia de joelhos.', 'pp'),
        x('El bandolero tuvo ____ del cura.', 'misericordia', 'O bandoleiro teve misericórdia do padre.', 'pp'),
        x('No hubo ____ para nadie.', 'misericordia', 'Não houve misericórdia para ninguém.', 'pp'),
      ],
    }),
    s('temerario', 'adjective', {
      definition: 'que se expone al peligro sin necesidad',
      definitionPt: 'que se expõe ao perigo sem necessidade',
      translationPt: 'temerário', english: 'foolhardy', topics: ['people'],
      examples: [
        x('Es ____ saltar desde aquí.', 'temerario', 'É temerário pular daqui.'),
        x('Le multaron por conducción ____.', 'temeraria', 'Foi multado por direção perigosa.', 'pp'),
        x('De joven era ____; ahora leo.', 'temerario', 'Quando jovem eu era temerário; agora leio.', 'im'),
      ],
    }),
    s('puñal', 'noun', {
      definition: 'cuchillo corto con punta',
      definitionPt: 'faca curta com ponta',
      translationPt: 'punhal', english: 'dagger', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Llevaba un ____ en la bota.', 'puñal', 'Levava um punhal na bota.', 'im'),
        x('El ____ del museo tiene dos siglos.', 'puñal', 'O punhal do museu tem dois séculos.'),
        x('Clavó el ____ en la mesa.', 'puñal', 'Cravou o punhal na mesa.', 'pp'),
      ],
    }),
  ],
  ...rondaTalk,
}
