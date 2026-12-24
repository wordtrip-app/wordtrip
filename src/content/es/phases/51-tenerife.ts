import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { tenerifeTalk } from '../phrases/b2-tenerife.ts'

// City 51: Tenerife. The Teide volcano: earth science, measures and change.

const s = spanishSense('B2')

export const phase51: Phase = {
  id: 'es:b2:01',
  number: 51,
  cefr: 'B2',
  city: 'Tenerife',
  region: 'Espanha',
  arrival: 'O navio encosta nas Canárias, e o Teide aparece acima das nuvens. Aqui se fala com vosotros, mas também se diz guagua para ônibus, como no Caribe. Hoje você aprende a falar de natureza com precisão.',
  senses: [
    s('fenómeno', 'noun', {
      definition: 'hecho que se puede observar en la naturaleza',
      definitionPt: 'fato que se pode observar na natureza',
      translationPt: 'fenômeno', english: 'phenomenon', gender: 'm', topics: ['nature'],
      examples: [
        x('Es un ____ poco común.', 'fenómeno', 'É um fenômeno pouco comum.'),
        x('Estudian ____ que nadie entiende.', 'fenómenos', 'Estudam fenômenos que ninguém entende.'),
        x('El niño es un ____ con la pelota.', 'fenómeno', 'O menino é um fenômeno com a bola.'),
      ],
    }),
    s('magnitud', 'noun', {
      definition: 'tamaño o importancia de algo',
      definitionPt: 'tamanho ou importância de algo',
      translationPt: 'magnitude', english: 'magnitude', gender: 'f', topics: ['nature', 'descriptions'],
      examples: [
        x('El temblor fue de ____ cuatro.', 'magnitud', 'O tremor foi de magnitude quatro.', 'pp'),
        x('No entendió la ____ del problema.', 'magnitud', 'Não entendeu a magnitude do problema.', 'pp'),
        x('Dos temblores de esa ____ asustan a cualquiera.', 'magnitud', 'Dois tremores dessa magnitude assustam qualquer um.'),
      ],
    }),
    s('impacto', 'noun', {
      definition: 'golpe fuerte de una cosa contra otra; también, efecto grande',
      definitionPt: 'golpe forte de uma coisa contra outra; também, efeito grande',
      translationPt: 'impacto', english: 'impact', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ rompió la ventana.', 'impacto', 'O impacto quebrou a janela.', 'pp'),
        x('El turismo tiene un gran ____ en la isla.', 'impacto', 'O turismo tem um grande impacto na ilha.'),
        x('Midieron los ____ de las piedras.', 'impactos', 'Mediram os impactos das pedras.', 'pp'),
      ],
    }),
    s('frecuencia', 'noun', {
      definition: 'número de veces que pasa algo',
      definitionPt: 'número de vezes que algo acontece',
      translationPt: 'frequência', english: 'frequency', gender: 'f', topics: ['time'],
      examples: [
        x('¿Con qué ____ hay temblores?', 'frecuencia', 'Com que frequência há tremores?'),
        x('La ____ de los barcos baja en invierno.', 'frecuencia', 'A frequência dos barcos cai no inverno.'),
        x('Cambia de ____, no se oye nada.', 'frecuencia', 'Mude de frequência, não se ouve nada.', 'i'),
      ],
    }),
    s('diámetro', 'noun', {
      definition: 'línea recta que cruza un círculo por el centro',
      definitionPt: 'linha reta que cruza um círculo pelo centro',
      translationPt: 'diâmetro', english: 'diameter', gender: 'm', topics: ['nature'],
      examples: [
        x('El agujero tiene ochenta metros de ____.', 'diámetro', 'O buraco tem oitenta metros de diâmetro.'),
        x('Calcula el ____ de la mesa.', 'diámetro', 'Calcule o diâmetro da mesa.', 'i'),
        x('Son dos ruedas del mismo ____.', 'diámetro', 'São duas rodas do mesmo diâmetro.'),
      ],
    }),
    s('gas', 'noun', {
      definition: 'sustancia como el aire, ni sólida ni líquida',
      definitionPt: 'substância como o ar, nem sólida nem líquida',
      translationPt: 'gás', english: 'gas', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ sale de la montaña día y noche.', 'gas', 'O gás sai da montanha dia e noite.'),
        x('Se acabó el ____ de la cocina.', 'gas', 'Acabou o gás da cozinha.', 'pp'),
        x('Los ____ huelen a huevo podrido.', 'gases', 'Os gases cheiram a ovo podre.'),
      ],
    }),
    s('vapor', 'noun', {
      definition: 'agua que sube al aire cuando hace mucho calor',
      definitionPt: 'água que sobe ao ar quando faz muito calor',
      translationPt: 'vapor', english: 'steam, vapor', gender: 'm', topics: ['nature'],
      examples: [
        x('Sale ____ entre las piedras.', 'vapor', 'Sai vapor entre as pedras.'),
        x('El ____ me quemó la mano.', 'vapor', 'O vapor queimou a minha mão.', 'pp'),
        x('Cocina las verduras al ____.', 'vapor', 'Cozinhe os legumes no vapor.', 'i'),
      ],
    }),
    s('densidad', 'noun', {
      definition: 'cantidad de algo en un espacio',
      definitionPt: 'quantidade de algo em um espaço',
      translationPt: 'densidade', english: 'density', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ de la niebla impide ver.', 'densidad', 'A densidade da neblina impede de ver.'),
        x('Es la isla con mayor ____ de población.', 'densidad', 'É a ilha com maior densidade de população.'),
        x('El aceite tiene menos ____ que el agua.', 'densidad', 'O óleo tem menos densidade que a água.'),
      ],
    }),
    s('geografía', 'noun', {
      definition: 'ciencia que estudia la Tierra y sus lugares',
      definitionPt: 'ciência que estuda a Terra e os seus lugares',
      translationPt: 'geografia', english: 'geography', gender: 'f', topics: ['nature', 'places'],
      examples: [
        x('Da clases de ____ en el puerto.', 'geografía', 'Dá aulas de geografia no porto.'),
        x('La ____ de la isla es difícil.', 'geografía', 'A geografia da ilha é difícil.'),
        x('Aprobé ____ por poco.', 'geografía', 'Passei em geografia por pouco.', 'pp'),
      ],
    }),
    s('relieve', 'noun', {
      definition: 'formas altas y bajas de un terreno',
      definitionPt: 'formas altas e baixas de um terreno',
      translationPt: 'relevo', english: 'relief, terrain', gender: 'm', topics: ['nature'],
      examples: [
        x('El mapa muestra el ____ de la isla.', 'relieve', 'O mapa mostra o relevo da ilha.'),
        x('Con ese ____, no hay carretera recta.', 'relieve', 'Com esse relevo, não há estrada reta.'),
        x('Toca las letras en ____.', 'relieve', 'Toque nas letras em relevo.', 'i'),
      ],
    }),
    s('grieta', 'noun', {
      definition: 'abertura larga y estrecha en el suelo o en una pared',
      definitionPt: 'abertura longa e estreita no chão ou em uma parede',
      translationPt: 'rachadura, fenda', english: 'crack', gender: 'f', topics: ['nature', 'home'],
      examples: [
        x('Apareció una ____ en el camino.', 'grieta', 'Apareceu uma rachadura no caminho.', 'pp'),
        x('El vapor sale por las ____.', 'grietas', 'O vapor sai pelas fendas.'),
        x('Tapa esa ____ antes de que llueva.', 'grieta', 'Tampe essa rachadura antes que chova.', 'i'),
      ],
    }),
    s('corteza', 'noun', {
      definition: 'parte dura de afuera, como en el pan o en la Tierra',
      definitionPt: 'parte dura de fora, como no pão ou na Terra',
      translationPt: 'crosta, casca', english: 'crust, bark', gender: 'f', topics: ['nature', 'food'],
      examples: [
        x('La ____ de la Tierra se mueve.', 'corteza', 'A crosta da Terra se move.'),
        x('Le quita la ____ al pan.', 'corteza', 'Tira a casca do pão.'),
        x('Escribió su nombre en la ____ del árbol.', 'corteza', 'Escreveu o nome na casca da árvore.', 'pp'),
      ],
    }),
    s('humedad', 'noun', {
      definition: 'agua que hay en el aire o en una pared',
      definitionPt: 'água que há no ar ou em uma parede',
      translationPt: 'umidade', english: 'humidity, damp', gender: 'f', topics: ['nature', 'home'],
      examples: [
        x('La ____ baja cuando subes.', 'humedad', 'A umidade cai quando você sobe.'),
        x('La ____ me riza el pelo.', 'humedad', 'A umidade cacheia o meu cabelo.'),
        x('Hay manchas de ____ en el techo.', 'humedad', 'Há manchas de umidade no teto.'),
      ],
    }),
    s('vegetación', 'noun', {
      definition: 'plantas que crecen en un lugar',
      definitionPt: 'plantas que crescem em um lugar',
      translationPt: 'vegetação', english: 'vegetation', gender: 'f', topics: ['nature'],
      examples: [
        x('Arriba casi no hay ____.', 'vegetación', 'Lá em cima quase não há vegetação.'),
        x('La ____ cambia con la altura.', 'vegetación', 'A vegetação muda com a altitude.'),
        x('Se escondió entre la ____.', 'vegetación', 'Escondeu-se entre a vegetação.', 'pp'),
      ],
    }),
    s('mineral', 'noun', {
      definition: 'sustancia de la tierra, como la sal o el hierro',
      definitionPt: 'substância da terra, como o sal ou o ferro',
      translationPt: 'mineral', english: 'mineral', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ amarillo es azufre.', 'mineral', 'O mineral amarelo é enxofre.'),
        x('Guarda ____ en cajas de zapatos.', 'minerales', 'Guarda minerais em caixas de sapato.'),
        x('El agua de aquí tiene muchos ____.', 'minerales', 'A água daqui tem muitos minerais.'),
      ],
    }),
    s('telescopio', 'noun', {
      definition: 'aparato para ver las estrellas de cerca',
      definitionPt: 'aparelho para ver as estrelas de perto',
      translationPt: 'telescópio', english: 'telescope', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ está sobre las nubes.', 'telescopio', 'O telescópio está acima das nuvens.'),
        x('Mira la luna por el ____.', 'telescopio', 'Olhe a lua pelo telescópio.', 'i'),
        x('Instalaron dos ____ nuevos.', 'telescopios', 'Instalaram dois telescópios novos.', 'pp'),
      ],
    }),
    s('alerta', 'noun', {
      definition: 'señal de que hay peligro',
      definitionPt: 'sinal de que há perigo',
      translationPt: 'alerta', english: 'alert', gender: 'f', topics: ['nature', 'communication'],
      examples: [
        x('Dieron la ____ a tiempo.', 'alerta', 'Deram o alerta a tempo.', 'pp'),
        x('Estamos en ____ amarilla.', 'alerta', 'Estamos em alerta amarelo.'),
        x('Me llegó una ____ al teléfono.', 'alerta', 'Chegou um alerta no meu telefone.', 'pp'),
      ],
      note: 'Em espanhol é feminino: la alerta roja.',
    }),
    s('aumento', 'noun', {
      definition: 'acción de crecer o subir algo',
      definitionPt: 'ação de crescer ou subir algo',
      translationPt: 'aumento', english: 'increase', gender: 'm', topics: ['money', 'descriptions'],
      antonym: ['descenso', 'queda'],
      examples: [
        x('Notamos un ____ de la temperatura.', 'aumento', 'Notamos um aumento da temperatura.', 'pp'),
        x('Le pedí un ____ a mi jefa.', 'aumento', 'Pedi um aumento à minha chefe.', 'pp'),
        x('El ____ de turistas preocupa a todos.', 'aumento', 'O aumento de turistas preocupa a todos.'),
      ],
    }),
    s('descenso', 'noun', {
      definition: 'acción de bajar',
      definitionPt: 'ação de descer',
      translationPt: 'descida, queda', english: 'descent, drop', gender: 'm', topics: ['actions', 'nature'],
      antonym: ['subida', 'subida'],
      examples: [
        x('El ____ dura cuatro horas.', 'descenso', 'A descida dura quatro horas.'),
        x('Hay un ____ de los precios.', 'descenso', 'Há uma queda dos preços.'),
        x('Lo peor son los ____, por las rodillas.', 'descensos', 'O pior são as descidas, por causa dos joelhos.'),
      ],
    }),
    s('previsión', 'noun', {
      definition: 'idea de lo que va a pasar, con datos',
      definitionPt: 'ideia do que vai acontecer, com dados',
      translationPt: 'previsão', english: 'forecast', gender: 'f', topics: ['nature', 'time'],
      examples: [
        x('La ____ es de viento fuerte.', 'previsión', 'A previsão é de vento forte.'),
        x('Según las ____, mañana nieva.', 'previsiones', 'Segundo as previsões, amanhã neva.'),
        x('Lleva comida por ____.', 'previsión', 'Leva comida por precaução.'),
      ],
    }),
    s('expulsar', 'verb', {
      definition: 'hacer salir con fuerza',
      definitionPt: 'fazer sair com força',
      translationPt: 'expulsar', english: 'to expel, to throw out', topics: ['nature', 'actions'],
      antonym: ['admitir', 'admitir'],
      examples: [
        x('El volcán ____ gases y piedras.', 'expulsa', 'O vulcão expulsa gases e pedras.'),
        x('Lo ____ del bar por gritar.', 'expulsaron', 'Foi expulso do bar por gritar.', 'pp'),
        x('Si gritas, te ____ del museo.', 'expulsarán', 'Se você gritar, vão expulsar você do museu.', 'f'),
      ],
    }),
    s('emitir', 'verb', {
      definition: 'echar luz, calor o sonido; también, transmitir un programa',
      definitionPt: 'soltar luz, calor ou som; também, transmitir um programa',
      translationPt: 'emitir, transmitir', english: 'to emit, to broadcast', topics: ['nature', 'communication'],
      examples: [
        x('La roca ____ calor toda la noche.', 'emite', 'A rocha emite calor a noite toda.'),
        x('____ el partido a las nueve.', 'Emiten', 'Transmitem o jogo às nove.'),
        x('El aparato ____ un ruido raro.', 'emitió', 'O aparelho emitiu um ruído estranho.', 'pp'),
      ],
    }),
    s('acumular', 'verb', {
      definition: 'juntar poco a poco una gran cantidad',
      definitionPt: 'juntar pouco a pouco uma grande quantidade',
      translationPt: 'acumular', english: 'to accumulate', topics: ['actions'],
      examples: [
        x('La montaña ____ nieve hasta mayo.', 'acumula', 'A montanha acumula neve até maio.'),
        x('____ libros que no leo.', 'Acumulo', 'Acumulo livros que não leio.'),
        x('En un año ____ muchas deudas.', 'acumularon', 'Em um ano acumularam muitas dívidas.', 'pp'),
      ],
    }),
    s('derretir', 'verb', {
      definition: 'hacer líquido algo sólido con calor',
      definitionPt: 'deixar líquido algo sólido com calor',
      translationPt: 'derreter', english: 'to melt', topics: ['nature', 'food'],
      antonym: ['congelar', 'congelar'],
      examples: [
        x('El calor ____ la roca.', 'derrite', 'O calor derrete a rocha.'),
        x('Se me ____ el helado en la mano.', 'derritió', 'O sorvete derreteu na minha mão.', 'pp'),
        x('____ la mantequilla a fuego lento.', 'Derrite', 'Derreta a manteiga em fogo baixo.', 'i'),
      ],
    }),
    s('evacuar', 'verb', {
      definition: 'sacar a la gente de un lugar con peligro',
      definitionPt: 'tirar as pessoas de um lugar com perigo',
      translationPt: 'evacuar', english: 'to evacuate', topics: ['actions', 'nature'],
      examples: [
        x('____ el pueblo en una hora.', 'Evacuaron', 'Evacuaram o vilarejo em uma hora.', 'pp'),
        x('Si suena la alarma, ____ el edificio.', 'evacuamos', 'Se o alarme tocar, evacuamos o prédio.'),
        x('Hay que ____ a los enfermos primero.', 'evacuar', 'É preciso evacuar os doentes primeiro.', 'inf'),
      ],
    }),
    s('ocasionar', 'verb', {
      definition: 'ser la razón de que pase algo',
      definitionPt: 'ser a razão de algo acontecer',
      translationPt: 'ocasionar, causar', english: 'to cause', topics: ['actions'],
      synonyms: { causar: 'causar' },
      examples: [
        x('El humo ____ retrasos en el aeropuerto.', 'ocasionó', 'A fumaça ocasionou atrasos no aeroporto.', 'pp'),
        x('La lluvia ____ problemas cada año.', 'ocasiona', 'A chuva ocasiona problemas todo ano.'),
        x('No quiero ____ molestias.', 'ocasionar', 'Não quero causar incômodo.', 'inf'),
      ],
    }),
    s('variar', 'verb', {
      definition: 'ser o ponerse diferente',
      definitionPt: 'ser ou ficar diferente',
      translationPt: 'variar', english: 'to vary', topics: ['actions', 'descriptions'],
      synonyms: { cambiar: 'mudar' },
      examples: [
        x('La temperatura ____ mucho en un día.', 'varía', 'A temperatura varia muito em um dia.'),
        x('Los precios ____ según la temporada.', 'varían', 'Os preços variam conforme a temporada.'),
        x('Para ____, hoy cocino yo.', 'variar', 'Para variar, hoje cozinho eu.', 'inf'),
      ],
    }),
    s('elevar', 'verb', {
      definition: 'poner más arriba o hacer mayor',
      definitionPt: 'pôr mais acima ou tornar maior',
      translationPt: 'elevar', english: 'to raise', topics: ['actions'],
      synonyms: { subir: 'subir' }, antonym: ['bajar', 'baixar'],
      examples: [
        x('____ el nivel de peligro.', 'Elevaron', 'Elevaram o nível de perigo.', 'pp'),
        x('Una grúa ____ el coche.', 'eleva', 'Um guindaste eleva o carro.'),
        x('No ____ la voz, por favor.', 'eleves', 'Não eleve a voz, por favor.', 's'),
      ],
    }),
    s('soportar', 'verb', {
      definition: 'poder con un peso, un dolor o una persona pesada',
      definitionPt: 'aguentar um peso, uma dor ou uma pessoa chata',
      translationPt: 'suportar, aguentar', english: 'to bear, to stand', topics: ['feelings', 'actions'],
      synonyms: { aguantar: 'aguentar' },
      examples: [
        x('El puente ____ veinte toneladas.', 'soporta', 'A ponte suporta vinte toneladas.'),
        x('No ____ este calor.', 'soporto', 'Não suporto este calor.'),
        x('¿Cómo ____ a tu jefe?', 'soportas', 'Como você aguenta o seu chefe?'),
      ],
      note: 'To support alguém é apoyar; soportar é só aguentar.',
    }),
    s('alzar', 'verb', {
      definition: 'poner algo más alto, sobre todo la mano o la voz',
      definitionPt: 'pôr algo mais alto, sobretudo a mão ou a voz',
      translationPt: 'erguer, levantar', english: 'to lift, to raise', topics: ['actions'],
      synonyms: { levantar: 'levantar' },
      examples: [
        x('____ la mano para preguntar.', 'Alzó', 'Ergueu a mão para perguntar.', 'pp'),
        x('____ la vista: ahí está el pico.', 'Alza', 'Erga os olhos: ali está o pico.', 'i'),
        x('Los novios ____ sus copas.', 'alzaron', 'Os noivos ergueram as taças.', 'pp'),
      ],
    }),
    s('retroceder', 'verb', {
      definition: 'ir hacia atrás',
      definitionPt: 'ir para trás',
      translationPt: 'recuar, retroceder', english: 'to go back, to back up', topics: ['actions', 'transport'],
      antonym: ['avanzar', 'avançar'],
      examples: [
        x('____ un poco para la foto.', 'Retrocede', 'Recue um pouco para a foto.', 'i'),
        x('El mar ____ cien metros.', 'retrocedió', 'O mar recuou cem metros.', 'pp'),
        x('No podemos ____ ahora.', 'retroceder', 'Não podemos recuar agora.', 'inf'),
      ],
    }),
    s('geográfico', 'adjective', {
      definition: 'de la ciencia de los lugares y los mapas',
      definitionPt: 'da ciência dos lugares e dos mapas',
      translationPt: 'geográfico', english: 'geographic', topics: ['places', 'nature'],
      examples: [
        x('Es un error ____ frecuente.', 'geográfico', 'É um erro geográfico frequente.'),
        x('La situación ____ de la isla es única.', 'geográfica', 'A situação geográfica da ilha é única.'),
        x('Publican datos ____ cada año.', 'geográficos', 'Publicam dados geográficos todo ano.'),
      ],
    }),
    s('terrestre', 'adjective', {
      definition: 'de nuestro planeta, o de la tierra y no del mar',
      definitionPt: 'do nosso planeta, ou da terra e não do mar',
      translationPt: 'terrestre', english: 'terrestrial, land', topics: ['nature'],
      examples: [
        x('El centro ____ es muy caliente.', 'terrestre', 'O centro terrestre é muito quente.'),
        x('La tortuga ____ camina despacio.', 'terrestre', 'A tartaruga terrestre anda devagar.'),
        x('Prefiero el transporte ____.', 'terrestre', 'Prefiro o transporte terrestre.'),
      ],
    }),
    s('inestable', 'adjective', {
      definition: 'que puede cambiar o caer en cualquier momento',
      definitionPt: 'que pode mudar ou cair a qualquer momento',
      translationPt: 'instável', english: 'unstable', topics: ['descriptions'],
      antonym: ['estable', 'estável'],
      examples: [
        x('El terreno es ____ después de la lluvia.', 'inestable', 'O terreno fica instável depois da chuva.'),
        x('Tenemos un tiempo muy ____.', 'inestable', 'Estamos com um tempo muito instável.'),
        x('Son relaciones ____, pero divertidas.', 'inestables', 'São relações instáveis, mas divertidas.'),
      ],
    }),
    s('frecuente', 'adjective', {
      definition: 'que pasa muchas veces',
      definitionPt: 'que acontece muitas vezes',
      translationPt: 'frequente', english: 'frequent', topics: ['time'],
      synonyms: { habitual: 'habitual' }, antonym: ['raro', 'raro'],
      examples: [
        x('Los temblores pequeños son ____.', 'frecuentes', 'Os tremores pequenos são frequentes.'),
        x('Es una pregunta muy ____.', 'frecuente', 'É uma pergunta muito frequente.'),
        x('¿Es ____ ver delfines aquí?', 'frecuente', 'É frequente ver golfinhos aqui?'),
      ],
    }),
    s('tóxico', 'adjective', {
      definition: 'que hace daño a la salud, como un veneno',
      definitionPt: 'que faz mal à saúde, como um veneno',
      translationPt: 'tóxico', english: 'toxic', topics: ['health', 'nature'],
      examples: [
        x('Este humo es ____.', 'tóxico', 'Esta fumaça é tóxica.'),
        x('Salió de una relación ____.', 'tóxica', 'Saiu de uma relação tóxica.', 'pp'),
        x('Tiran productos ____ al río.', 'tóxicos', 'Jogam produtos tóxicos no rio.'),
      ],
    }),
    s('denso', 'adjective', {
      definition: 'con mucha materia en poco espacio; difícil de cruzar o leer',
      definitionPt: 'com muita matéria em pouco espaço; difícil de atravessar ou ler',
      translationPt: 'denso', english: 'dense', topics: ['descriptions'],
      examples: [
        x('Una nube ____ cubre el pico.', 'densa', 'Uma nuvem densa cobre o pico.'),
        x('Es un libro ____, pero vale la pena.', 'denso', 'É um livro denso, mas vale a pena.'),
        x('El tráfico es ____ a esta hora.', 'denso', 'O trânsito é intenso a esta hora.'),
      ],
    }),
    s('constante', 'adjective', {
      definition: 'que no para o no cambia',
      definitionPt: 'que não para ou não muda',
      translationPt: 'constante', english: 'constant', topics: ['time'],
      examples: [
        x('Sopla un viento ____.', 'constante', 'Sopra um vento constante.'),
        x('Hay cambios ____ en el horario.', 'constantes', 'Há mudanças constantes no horário.'),
        x('Es muy ____: entrena a diario.', 'constante', 'É muito persistente: treina todo dia.'),
      ],
    }),
    s('insólito', 'adjective', {
      definition: 'muy raro, que casi nunca se ve',
      definitionPt: 'muito raro, que quase nunca se vê',
      translationPt: 'insólito', english: 'unusual', topics: ['descriptions'],
      examples: [
        x('Es un paisaje ____, parece Marte.', 'insólito', 'É uma paisagem insólita, parece Marte.'),
        x('Tuvo una idea ____.', 'insólita', 'Teve uma ideia insólita.', 'pp'),
        x('Pasaron cosas ____ esa noche.', 'insólitas', 'Aconteceram coisas insólitas naquela noite.', 'pp'),
      ],
    }),
    s('extremadamente', 'adverb', {
      definition: 'mucho más de lo normal',
      definitionPt: 'muito mais que o normal',
      translationPt: 'extremamente', english: 'extremely', topics: ['descriptions'],
      examples: [
        x('Es un lugar ____ seco.', 'extremadamente', 'É um lugar extremamente seco.'),
        x('Hoy está ____ callada.', 'extremadamente', 'Hoje ela está extremamente calada.'),
        x('El examen fue ____ fácil.', 'extremadamente', 'A prova foi extremamente fácil.', 'pp'),
      ],
    }),
    s('modo', 'noun', {
      definition: 'forma de hacer algo',
      definitionPt: 'jeito de fazer algo',
      translationPt: 'modo, jeito', english: 'way, mode', gender: 'm', topics: ['actions'],
      synonyms: { manera: 'maneira' },
      examples: [
        x('No hay ____ de subir hoy.', 'modo', 'Não há jeito de subir hoje.'),
        x('Pon el teléfono en ____ avión.', 'modo', 'Ponha o telefone no modo avião.', 'i'),
        x('De todos ____, gracias.', 'modos', 'De todo modo, obrigado.'),
      ],
    }),
    s('falta', 'noun', {
      definition: 'cuando algo no está o no hay bastante',
      definitionPt: 'quando algo não está ou não há o bastante',
      translationPt: 'falta', english: 'lack', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ de aire se nota arriba.', 'falta', 'A falta de ar se nota lá em cima.'),
        x('Me haces ____.', 'falta', 'Você me faz falta.'),
        x('Escribe con ____ de ortografía.', 'faltas', 'Escreve com erros de ortografia.'),
      ],
    }),
    s('resto', 'noun', {
      definition: 'parte que queda',
      definitionPt: 'parte que sobra',
      translationPt: 'resto', english: 'rest, remains', gender: 'm', topics: ['descriptions'],
      examples: [
        x('El ____ del camino es fácil.', 'resto', 'O resto do caminho é fácil.'),
        x('Hoy cenamos los ____ de ayer.', 'restos', 'Hoje jantamos os restos de ontem.'),
        x('Quiero pasar el ____ del día en la playa.', 'resto', 'Quero passar o resto do dia na praia.'),
      ],
    }),
    s('acceder', 'verb', {
      definition: 'entrar en un lugar o decir que sí a algo',
      definitionPt: 'entrar em um lugar ou dizer sim a algo',
      translationPt: 'ter acesso a, aceitar', english: 'to access, to agree', topics: ['actions'],
      examples: [
        x('Solo se ____ al pico con permiso.', 'accede', 'Só se tem acesso ao pico com permissão.'),
        x('____ a hablar con la prensa.', 'Accedió', 'Aceitou falar com a imprensa.', 'pp'),
        x('No puedo ____ a mi cuenta.', 'acceder', 'Não consigo acessar a minha conta.', 'inf'),
      ],
    }),
    s('provenir', 'verb', {
      definition: 'tener su origen en un lugar',
      definitionPt: 'ter a sua origem em um lugar',
      translationPt: 'provir, vir de', english: 'to come from', topics: ['places', 'people'],
      examples: [
        x('El calor ____ del centro de la Tierra.', 'proviene', 'O calor provém do centro da Terra.'),
        x('Muchos canarios ____ de familias de emigrantes.', 'provienen', 'Muitos canários vêm de famílias de emigrantes.'),
        x('Ese ruido ____ del sótano.', 'provenía', 'Esse barulho vinha do porão.', 'im'),
      ],
    }),
    s('aproximar', 'verb', {
      definition: 'poner más cerca',
      definitionPt: 'pôr mais perto',
      translationPt: 'aproximar', english: 'to bring closer', topics: ['actions'],
      synonyms: { acercar: 'aproximar' }, antonym: ['alejar', 'afastar'],
      examples: [
        x('____ la silla al fuego.', 'Aproxima', 'Aproxime a cadeira do fogo.', 'i'),
        x('Se ____ una tormenta.', 'aproxima', 'Uma tempestade se aproxima.'),
        x('No te ____ al borde.', 'aproximes', 'Não se aproxime da beira.', 's'),
      ],
    }),
    s('brote', 'noun', {
      definition: 'planta que empieza a salir; también, inicio de una enfermedad',
      definitionPt: 'planta que começa a sair; também, início de uma doença',
      translationPt: 'broto, surto', english: 'sprout, outbreak', gender: 'm', topics: ['nature', 'health'],
      examples: [
        x('Salen ____ verdes entre la piedra negra.', 'brotes', 'Saem brotos verdes entre a pedra preta.'),
        x('Hay un ____ de gripe en la escuela.', 'brote', 'Há um surto de gripe na escola.'),
        x('Come ____ de soja a diario.', 'brotes', 'Come brotos de soja todo dia.'),
      ],
    }),
    s('indicio', 'noun', {
      definition: 'señal que hace pensar que algo pasó o va a pasar',
      definitionPt: 'sinal que faz pensar que algo aconteceu ou vai acontecer',
      translationPt: 'indício', english: 'sign, clue', gender: 'm', topics: ['nature', 'communication'],
      examples: [
        x('Hay ____ de actividad bajo el pico.', 'indicios', 'Há indícios de atividade sob o pico.'),
        x('Es el primer ____ de primavera.', 'indicio', 'É o primeiro indício de primavera.'),
        x('No hay ningún ____ contra él.', 'indicio', 'Não há nenhum indício contra ele.'),
      ],
    }),
    s('cráter', 'noun', {
      definition: 'boca de un volcán',
      definitionPt: 'boca de um vulcão',
      translationPt: 'cratera', english: 'crater', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ huele a azufre.', 'cráter', 'A cratera cheira a enxofre.'),
        x('La luna está llena de ____.', 'cráteres', 'A lua está cheia de crateras.'),
        x('Bajamos al ____ con una guía.', 'cráter', 'Descemos à cratera com uma guia.', 'pp'),
      ],
    }),
    s('sacudida', 'noun', {
      definition: 'movimiento brusco',
      definitionPt: 'movimento brusco',
      translationPt: 'sacudida, abalo', english: 'jolt', gender: 'f', topics: ['nature'],
      examples: [
        x('Sentimos una ____ a medianoche.', 'sacudida', 'Sentimos um abalo à meia-noite.', 'pp'),
        x('Las ____ duraron un minuto.', 'sacudidas', 'Os abalos duraram um minuto.', 'pp'),
        x('La noticia fue una ____ para todos.', 'sacudida', 'A notícia foi um choque para todos.', 'pp'),
      ],
    }),
  ],
  ...tenerifeTalk,
}
