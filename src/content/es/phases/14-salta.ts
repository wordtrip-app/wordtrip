import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 14: Salta. The Train to the Clouds: trains, planes, roads, delays and trouble on the way.

const s = spanishSense('A2')

export const phase14: Phase = {
  id: 'es:a2:02',
  number: 14,
  cefr: 'A2',
  city: 'Salta',
  region: 'Argentina',
  arrival: 'A estrada sobe para o noroeste argentino e, em Salta, o motorhome descansa: hoje a viagem é de trem, por uma ponte que parece encostar nas nuvens. Horários, atrasos, motor e estrada são o assunto do dia.',
  senses: [
    s('tardar', 'verb', {
      definition: 'usar mucho tiempo para hacer algo o llegar',
      definitionPt: 'usar muito tempo para fazer algo ou chegar',
      translationPt: 'demorar', english: 'to take (time)', topics: ['time', 'transport'],
      examples: [
        x('El tren ____ ocho horas en subir.', 'tarda', 'O trem demora oito horas para subir.'),
        x('¿Cuánto ____ tú en llegar al trabajo?', 'tardas', 'Quanto você demora para chegar ao trabalho?'),
        x('La grúa ____ mucho.', 'tardó', 'O guincho demorou muito.', 'pp'),
      ],
      note: 'Com en: tarda una hora en llegar. Falso amigo: tarde é outra coisa (a tarde, ou "tarde").',
    }),
    s('partir', 'verb', {
      definition: 'empezar un viaje; también, cortar en partes',
      definitionPt: 'começar uma viagem; também, cortar em partes',
      translationPt: 'partir', english: 'to leave; to split', topics: ['transport'],
      synonyms: { salir: 'sair' }, antonym: ['llegar', 'chegar'],
      examples: [
        x('El tren ____ a las siete en punto.', 'parte', 'O trem parte às sete em ponto.'),
        x('Los mineros ____ antes del sol.', 'partieron', 'Os mineiros partiram antes do sol.', 'pp'),
        x('Mi abuela ____ el pan con las manos.', 'parte', 'Minha avó parte o pão com as mãos.'),
      ],
      note: 'A partir de = a partir de: a partir de mañana.',
    }),
    s('conducir', 'verb', {
      definition: 'llevar un coche o un camión',
      definitionPt: 'levar um carro ou um caminhão',
      translationPt: 'dirigir', english: 'to drive', topics: ['transport'],
      synonyms: { manejar: 'dirigir' },
      examples: [
        x('Yo ____ despacio en la montaña.', 'conduzco', 'Eu dirijo devagar na montanha.'),
        x('Mi tía ____ un camión enorme.', 'conduce', 'Minha tia dirige um caminhão enorme.'),
        x('Ayer ____ diez horas sin parar.', 'condujo', 'Ontem dirigiu dez horas sem parar.', 'pp'),
      ],
      note: 'Conducir é da Espanha; na América Latina, manejar. Falso amigo: dirigir é comandar.',
    }),
    s('tirar', 'verb', {
      definition: 'hacer que algo vaya lejos o a la basura; también, llevar algo hacia uno',
      definitionPt: 'fazer algo ir longe ou para o lixo; também, trazer algo para si',
      translationPt: 'jogar (fora); puxar', english: 'to throw; to pull', topics: ['actions'],
      synonyms: { lanzar: 'lançar' },
      examples: [
        x('Yo ____ el billete viejo a la basura.', 'tiré', 'Eu joguei a passagem velha no lixo.', 'pp'),
        x('Los niños ____ piedras al río.', 'tiran', 'As crianças jogam pedras no rio.'),
        x('Para abrir, ____ de la puerta.', 'tira', 'Para abrir, puxe a porta.', 'i'),
      ],
      note: 'Falso amigo: na porta, Tire quer dizer PUXE; "tirar" (remover) é quitar ou sacar.',
    }),
    s('arreglar', 'verb', {
      definition: 'hacer que algo roto funcione otra vez',
      definitionPt: 'fazer algo quebrado funcionar outra vez',
      translationPt: 'consertar, arrumar', english: 'to fix', topics: ['home', 'work'],
      synonyms: { reparar: 'consertar' }, antonym: ['romper', 'quebrar'],
      examples: [
        x('El mecánico ____ el motor en una hora.', 'arregló', 'O mecânico consertou o motor em uma hora.', 'pp'),
        x('Yo mismo ____ mi bicicleta.', 'arreglo', 'Eu mesmo conserto a minha bicicleta.'),
        x('¿Quién puede ____ esta silla?', 'arreglar', 'Quem pode consertar esta cadeira?', 'inf'),
      ],
    }),
    s('meter', 'verb', {
      definition: 'poner una cosa dentro de otra',
      definitionPt: 'pôr uma coisa dentro de outra',
      translationPt: 'colocar (dentro)', english: 'to put in', topics: ['actions', 'home'],
      synonyms: { poner: 'pôr' }, antonym: ['sacar', 'tirar'],
      examples: [
        x('Yo ____ la ropa sucia en una bolsa.', 'meto', 'Eu coloco a roupa suja em uma sacola.'),
        x('Mi hijo ____ el pie en el barro.', 'metió', 'Meu filho enfiou o pé no barro.', 'pp'),
        x('¿Dónde ____ los pasaportes?', 'metiste', 'Onde você enfiou os passaportes?', 'pp'),
      ],
      note: 'É palavra normal, sem malícia: mete la mano en el bolsillo.',
    }),
    s('molestar', 'verb', {
      definition: 'hacer que alguien no esté cómodo',
      definitionPt: 'fazer alguém não ficar à vontade',
      translationPt: 'incomodar', english: 'to bother', topics: ['feelings', 'people'],
      examples: [
        x('¿Te ____ la música?', 'molesta', 'A música te incomoda?'),
        x('Me ____ los pasajeros que gritan.', 'molestan', 'Os passageiros que gritam me incomodam.'),
        x('No quiero ____, solo una pregunta.', 'molestar', 'Não quero incomodar, só uma pergunta.', 'inf'),
      ],
      note: 'Falso amigo: não é "molestar" (abusar). É só "incomodar". Na placa: No molestar.',
    }),
    s('avisar', 'verb', {
      definition: 'decir algo a alguien antes de que pase',
      definitionPt: 'dizer algo a alguém antes que aconteça',
      translationPt: 'avisar', english: 'to let know, to warn', topics: ['communication'],
      examples: [
        x('La azafata ____ que vamos a aterrizar.', 'avisa', 'A comissária avisa que vamos pousar.'),
        x('Yo te ____ cuando llegue el tren.', 'aviso', 'Eu te aviso quando o trem chegar.'),
        x('Nadie me ____ del cambio de hora.', 'avisó', 'Ninguém me avisou da mudança de horário.', 'pp'),
      ],
    }),
    s('detener', 'verb', {
      definition: 'hacer que algo o alguien pare',
      definitionPt: 'fazer algo ou alguém parar',
      translationPt: 'parar, deter', english: 'to stop; to arrest', topics: ['transport'],
      synonyms: { parar: 'parar' },
      examples: [
        x('La policía ____ el tráfico.', 'detuvo', 'A polícia parou o trânsito.', 'pp'),
        x('El conductor ____ el tren en el puente.', 'detiene', 'O condutor para o trem na ponte.'),
        x('Una vaca puede ____ un tren.', 'detener', 'Uma vaca pode parar um trem.', 'inf'),
      ],
    }),
    s('acercarse', 'verb', {
      definition: 'ir a un punto más próximo',
      definitionPt: 'ir a um ponto mais próximo',
      translationPt: 'aproximar-se', english: 'to come closer', topics: ['actions'],
      antonym: ['alejarse', 'afastar-se'],
      examples: [
        x('El tren se ____ a la estación.', 'acerca', 'O trem se aproxima da estação.'),
        x('Un perro se ____ a nuestra mesa.', 'acercó', 'Um cachorro se aproximou da nossa mesa.', 'pp'),
        x('Las nubes se ____ a la montaña.', 'acercan', 'As nuvens se aproximam da montanha.'),
      ],
    }),
    s('alejarse', 'verb', {
      definition: 'ir a un punto más distante',
      definitionPt: 'ir a um ponto mais distante',
      translationPt: 'afastar-se', english: 'to move away', topics: ['actions'],
      antonym: ['acercarse', 'aproximar-se'],
      examples: [
        x('El avión se ____ de la ciudad.', 'aleja', 'O avião se afasta da cidade.'),
        x('Los niños se ____ demasiado de la orilla.', 'alejaron', 'As crianças se afastaram demais da margem.', 'pp'),
        x('Yo me ____ cuando la gente discute.', 'alejo', 'Eu me afasto quando as pessoas discutem.'),
      ],
    }),
    s('atreverse', 'verb', {
      definition: 'no tener miedo de hacer algo difícil',
      definitionPt: 'não ter medo de fazer algo difícil',
      translationPt: 'atrever-se, ter coragem', english: 'to dare', topics: ['feelings'],
      examples: [
        x('Yo no me ____ a mirar hacia abajo.', 'atrevo', 'Eu não tenho coragem de olhar para baixo.'),
        x('¿Te ____ a cruzar ese puente?', 'atreves', 'Você tem coragem de cruzar essa ponte?'),
        x('Nadie se ____ a preguntar.', 'atrevió', 'Ninguém se atreveu a perguntar.', 'pp'),
      ],
      note: 'Pede a: me atrevo a saltar.',
    }),
    s('revisar', 'verb', {
      definition: 'mirar algo con atención para ver si está bien',
      definitionPt: 'olhar algo com atenção para ver se está bem',
      translationPt: 'conferir, revisar', english: 'to check', topics: ['work', 'transport'],
      synonyms: { comprobar: 'conferir' },
      examples: [
        x('Mi padre ____ las ruedas antes de salir.', 'revisa', 'Meu pai confere as rodas antes de sair.'),
        x('Un hombre ____ nuestros billetes.', 'revisó', 'Um homem conferiu as nossas passagens.', 'pp'),
        x('____ bien tu equipaje.', 'Revisa', 'Confira bem a sua bagagem.', 'i'),
      ],
    }),
    s('durar', 'verb', {
      definition: 'existir por un tiempo',
      definitionPt: 'existir por um tempo',
      translationPt: 'durar', english: 'to last', topics: ['time'],
      examples: [
        x('El viaje ____ quince horas.', 'dura', 'A viagem dura quinze horas.'),
        x('Las pilas no ____ nada.', 'duraron', 'As pilhas não duraram nada.', 'pp'),
        x('¿Cuánto va a ____ la reparación?', 'durar', 'Quanto vai durar o conserto?', 'inf'),
      ],
    }),
    s('sonar', 'verb', {
      definition: 'hacer un ruido; también, parecer conocido',
      definitionPt: 'fazer um barulho; também, parecer conhecido',
      translationPt: 'tocar, soar', english: 'to ring, to sound', topics: ['communication'],
      examples: [
        x('Mi teléfono ____ a todas horas.', 'suena', 'Meu telefone toca o tempo todo.'),
        x('La campana ____ y el tren salió.', 'sonó', 'O sino tocou e o trem saiu.', 'pp'),
        x('Tu cara me ____: ¿eres de Salta?', 'suena', 'Seu rosto não me é estranho: você é de Salta?'),
      ],
      note: 'Não confunda com soñar (sonhar): sueno é "eu soo", sueño é "eu sonho".',
    }),
    s('llenar', 'verb', {
      definition: 'poner tanto que no cabe más',
      definitionPt: 'pôr tanto que não cabe mais',
      translationPt: 'encher', english: 'to fill', topics: ['actions'],
      antonym: ['vaciar', 'esvaziar'],
      examples: [
        x('Yo ____ el tanque en cada pueblo.', 'lleno', 'Eu encho o tanque em cada cidadezinha.'),
        x('Los turistas ____ el tren en julio.', 'llenan', 'Os turistas enchem o trem em julho.'),
        x('El camarero ____ mi vaso otra vez.', 'llenó', 'O garçom encheu meu copo outra vez.', 'pp'),
      ],
    }),
    s('bajo', 'preposition', {
      definition: 'en un lugar inferior a otro',
      definitionPt: 'em um lugar inferior a outro',
      translationPt: 'sob, embaixo de', english: 'under', topics: ['places'],
      antonym: ['sobre', 'sobre'],
      examples: [
        x('El tren pasa ____ un puente de hierro.', 'bajo', 'O trem passa sob uma ponte de ferro.', 'p', { wrong: ['sin', 'durante', 'según'] }),
        x('Dormimos ____ las estrellas.', 'bajo', 'Dormimos sob as estrelas.', 'p', { wrong: ['entre', 'desde', 'contra'] }),
        x('Esperamos ____ la lluvia una hora.', 'bajo', 'Esperamos na chuva uma hora.', 'pp', { wrong: ['según', 'hacia', 'desde'] }),
      ],
      note: 'É mais formal que debajo de. Temperatura: tres grados bajo cero.',
    }),
    s('tras', 'preposition', {
      definition: 'después de, o detrás de',
      definitionPt: 'depois de, ou atrás de',
      translationPt: 'após, atrás de', english: 'after, behind', topics: ['time', 'places'],
      examples: [
        x('____ el almuerzo, el tren siguió subiendo.', 'Tras', 'Após o almoço, o trem continuou subindo.', 'pp', { wrong: ['Sin', 'Contra', 'Según'] }),
        x('La luna se esconde ____ la montaña.', 'tras', 'A lua se esconde atrás da montanha.', 'p', { wrong: ['según', 'durante', 'sin'] }),
        x('Esperamos un día ____ otro.', 'tras', 'Esperamos um dia após o outro.', 'p', { wrong: ['contra', 'sin', 'según'] }),
      ],
    }),
    s('excepto', 'preposition', {
      definition: 'todos menos',
      definitionPt: 'todos menos',
      translationPt: 'exceto', english: 'except', topics: ['descriptions'],
      synonyms: { salvo: 'salvo' },
      examples: [
        x('Hay trenes todos los días, ____ el lunes.', 'excepto', 'Tem trem todos os dias, exceto na segunda.', 'p', { wrong: ['durante', 'hacia', 'según'] }),
        x('Todos se marearon, ____ mi abuela.', 'excepto', 'Todos enjoaram, exceto a minha avó.', 'pp', { wrong: ['contra', 'hacia', 'sin'] }),
        x('Me gusta todo, ____ la espera.', 'excepto', 'Gosto de tudo, exceto da espera.', 'p', { wrong: ['según', 'desde', 'durante'] }),
      ],
    }),
    s('rápidamente', 'adverb', {
      definition: 'en poco tiempo, con velocidad',
      definitionPt: 'em pouco tempo, com velocidade',
      translationPt: 'rapidamente', english: 'quickly', topics: ['descriptions'],
      antonym: ['lentamente', 'lentamente'],
      examples: [
        x('El tiempo cambia ____ en la montaña.', 'rápidamente', 'O tempo muda rapidamente na montanha.'),
        x('Subieron ____ al último vagón.', 'rápidamente', 'Subiram rapidamente no último vagão.', 'pp'),
        x('Hay que salir de aquí ____.', 'rápidamente', 'É preciso sair daqui rapidamente.'),
      ],
    }),
    s('deprisa', 'adverb', {
      definition: 'con velocidad, sin perder tiempo',
      definitionPt: 'com velocidade, sem perder tempo',
      translationPt: 'depressa', english: 'fast, in a hurry', topics: ['descriptions'],
      antonym: ['despacio', 'devagar'],
      examples: [
        x('¡____, que el tren se va!', 'Deprisa', 'Depressa, que o trem está indo!'),
        x('No comas tan ____.', 'deprisa', 'Não coma tão depressa.'),
        x('Los días pasan ____ en vacaciones.', 'deprisa', 'Os dias passam depressa nas férias.'),
      ],
      note: 'Na América Latina se ouve mais rápido ou apúrate. Tener prisa = estar com pressa.',
    }),
    s('peligroso', 'adjective', {
      definition: 'que puede hacernos daño',
      definitionPt: 'que pode nos fazer mal',
      translationPt: 'perigoso', english: 'dangerous', topics: ['descriptions'],
      antonym: ['seguro', 'seguro'],
      examples: [
        x('Esta curva es muy ____.', 'peligrosa', 'Esta curva é muito perigosa.'),
        x('Es ____ sacar la cabeza por la ventana.', 'peligroso', 'É perigoso pôr a cabeça para fora da janela.'),
        x('Hay animales ____ en la zona.', 'peligrosos', 'Tem animais perigosos na área.'),
      ],
    }),
    s('cerrado', 'adjective', {
      definition: 'que no deja entrar ni salir',
      definitionPt: 'que não deixa entrar nem sair',
      translationPt: 'fechado', english: 'closed', topics: ['places'],
      antonym: ['abierto', 'aberto'],
      examples: [
        x('El camino está ____ por la nieve.', 'cerrado', 'O caminho está fechado por causa da neve.'),
        x('La estación estaba ____ de noche.', 'cerrada', 'A estação estava fechada à noite.', 'im'),
        x('Todos los bares están ____.', 'cerrados', 'Todos os bares estão fechados.'),
      ],
    }),
    s('cómodo', 'adjective', {
      definition: 'que nos hace sentir bien, sin molestias',
      definitionPt: 'que nos faz sentir bem, sem incômodos',
      translationPt: 'confortável', english: 'comfortable', topics: ['descriptions'],
      antonym: ['incómodo', 'desconfortável'],
      examples: [
        x('Estos asientos son muy ____.', 'cómodos', 'Estes assentos são muito confortáveis.'),
        x('Viajo con ropa ____.', 'cómoda', 'Viajo com roupa confortável.'),
        x('¿Está usted ____, don Hugo?', 'cómodo', 'O senhor está confortável, seu Hugo?'),
      ],
    }),
    s('pesado', 'adjective', {
      definition: 'que cuesta levantar; también, que aburre',
      definitionPt: 'que é difícil de levantar; também, que cansa a paciência',
      translationPt: 'pesado; chato', english: 'heavy; annoying', topics: ['descriptions'],
      antonym: ['ligero', 'leve'],
      examples: [
        x('Tu maleta es más ____ que tú.', 'pesada', 'Sua mala é mais pesada do que você.'),
        x('Llevan cajas muy ____.', 'pesadas', 'Levam caixas muito pesadas.'),
        x('¡Qué ____ eres, siempre preguntas lo mismo!', 'pesado', 'Que chato você é, sempre pergunta a mesma coisa!'),
      ],
    }),
    s('increíble', 'adjective', {
      definition: 'tan bueno o raro que parece mentira',
      definitionPt: 'tão bom ou estranho que parece mentira',
      translationPt: 'incrível', english: 'incredible', topics: ['descriptions'],
      examples: [
        x('La vista desde el tren es ____.', 'increíble', 'A vista do trem é incrível.'),
        x('Es ____, pero llegamos a tiempo.', 'increíble', 'É incrível, mas chegamos na hora.'),
        x('Cuenta historias ____ de sus viajes.', 'increíbles', 'Conta histórias incríveis das viagens dele.'),
      ],
    }),
    s('directo', 'adjective', {
      definition: 'que va de un punto a otro sin parar',
      definitionPt: 'que vai de um ponto a outro sem parar',
      translationPt: 'direto', english: 'direct', topics: ['transport'],
      examples: [
        x('No hay vuelos ____ a Salta.', 'directos', 'Não tem voos diretos para Salta.'),
        x('Es el camino más ____ al centro.', 'directo', 'É o caminho mais direto para o centro.'),
        x('Mi jefa es muy ____ cuando habla.', 'directa', 'Minha chefe é muito direta quando fala.'),
      ],
    }),
    s('principal', 'adjective', {
      definition: 'más importante que los otros',
      definitionPt: 'mais importante que os outros',
      translationPt: 'principal', english: 'main', topics: ['descriptions'],
      examples: [
        x('La calle ____ lleva a la plaza.', 'principal', 'A rua principal leva à praça.'),
        x('Los ____ trenes paran aquí.', 'principales', 'Os principais trens param aqui.'),
        x('¿Cuál es el motivo ____ del viaje?', 'principal', 'Qual é o motivo principal da viagem?'),
      ],
    }),
    s('profundo', 'adjective', {
      definition: 'que va muy abajo',
      definitionPt: 'que vai muito para baixo',
      translationPt: 'profundo, fundo', english: 'deep', topics: ['descriptions', 'nature'],
      synonyms: { hondo: 'fundo' },
      examples: [
        x('El valle es muy ____.', 'profundo', 'O vale é muito profundo.'),
        x('El lago tiene aguas ____.', 'profundas', 'O lago tem águas profundas.'),
        x('Tuve un sueño muy ____ en el tren.', 'profundo', 'Tive um sono muito profundo no trem.', 'pp'),
      ],
    }),
    s('estrecho', 'adjective', {
      definition: 'que mide poco de un lado al otro',
      definitionPt: 'que mede pouco de um lado ao outro',
      translationPt: 'estreito, apertado', english: 'narrow, tight', topics: ['descriptions'],
      antonym: ['ancho', 'largo'],
      examples: [
        x('El pasillo del tren es muy ____.', 'estrecho', 'O corredor do trem é muito estreito.'),
        x('Hay calles muy ____ en el centro.', 'estrechas', 'Tem ruas muito estreitas no centro.'),
        x('Estos zapatos son ____ para mí.', 'estrechos', 'Estes sapatos são apertados para mim.'),
      ],
    }),
    s('tren', 'noun', {
      definition: 'transporte de muchos vagones que va por vías',
      definitionPt: 'transporte de muitos vagões que vai por trilhos',
      translationPt: 'trem', english: 'train', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ a las Nubes sube a cuatro mil metros.', 'Tren', 'O Trem das Nuvens sobe a quatro mil metros.'),
        x('Perdí el ____ por dos minutos.', 'tren', 'Perdi o trem por dois minutos.', 'pp'),
        x('Antes había más ____ en Argentina.', 'trenes', 'Antes tinha mais trens na Argentina.', 'im'),
      ],
    }),
    s('estación', 'noun', {
      definition: 'lugar donde paran los trenes; también, cada parte del año',
      definitionPt: 'lugar onde param os trens; também, cada parte do ano',
      translationPt: 'estação', english: 'station; season', gender: 'f', topics: ['transport', 'time'],
      examples: [
        x('La ____ de Salta es muy antigua.', 'estación', 'A estação de Salta é muito antiga.'),
        x('El año tiene cuatro ____.', 'estaciones', 'O ano tem quatro estações.'),
        x('Nos vemos en la ____ a las cinco.', 'estación', 'A gente se vê na estação às cinco.'),
      ],
    }),
    s('avión', 'noun', {
      definition: 'transporte que vuela',
      definitionPt: 'transporte que voa',
      translationPt: 'avião', english: 'plane', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ sale con dos horas de retraso.', 'avión', 'O avião sai com duas horas de atraso.'),
        x('Me gusta mirar los ____ desde la terraza.', 'aviones', 'Gosto de olhar os aviões da varanda.'),
        x('¿Vas en ____ o en autobús?', 'avión', 'Você vai de avião ou de ônibus?'),
      ],
    }),
    s('aeropuerto', 'noun', {
      definition: 'lugar de donde salen los vuelos',
      definitionPt: 'lugar de onde saem os voos',
      translationPt: 'aeroporto', english: 'airport', gender: 'm', topics: ['transport', 'places'],
      examples: [
        x('El ____ está a diez kilómetros.', 'aeropuerto', 'O aeroporto fica a dez quilômetros.'),
        x('Dormimos en el ____ por la tormenta.', 'aeropuerto', 'Dormimos no aeroporto por causa da tempestade.'),
        x('Los ____ grandes me ponen nerviosa.', 'aeropuertos', 'Os aeroportos grandes me deixam nervosa.'),
      ],
    }),
    s('metro', 'noun', {
      definition: 'tren que va por debajo de la ciudad; también, cien centímetros',
      definitionPt: 'trem que vai por baixo da cidade; também, cem centímetros',
      translationPt: 'metrô; metro', english: 'subway; meter', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ de Buenos Aires se llama "subte".', 'metro', 'O metrô de Buenos Aires se chama "subte".'),
        x('La nieve tiene un ____ de alto.', 'metro', 'A neve tem um metro de altura.'),
        x('El puente mide doscientos ____.', 'metros', 'A ponte mede duzentos metros.'),
      ],
    }),
    s('camión', 'noun', {
      definition: 'vehículo grande para llevar cosas pesadas',
      definitionPt: 'veículo grande para levar coisas pesadas',
      translationPt: 'caminhão', english: 'truck', gender: 'm', topics: ['transport'],
      examples: [
        x('Un ____ de fruta bloquea la calle.', 'camión', 'Um caminhão de frutas bloqueia a rua.'),
        x('Los ____ suben muy despacio.', 'camiones', 'Os caminhões sobem muito devagar.'),
        x('Mi vecino compró un ____ rojo.', 'camión', 'Meu vizinho comprou um caminhão vermelho.', 'pp'),
      ],
      note: 'No México, camión também é "ônibus".',
    }),
    s('rueda', 'noun', {
      definition: 'pieza redonda que gira debajo de un coche',
      definitionPt: 'peça redonda que gira embaixo de um carro',
      translationPt: 'roda', english: 'wheel', gender: 'f', topics: ['transport'],
      examples: [
        x('Tenemos una ____ pinchada.', 'rueda', 'Estamos com um pneu furado.'),
        x('La maleta tiene cuatro ____.', 'ruedas', 'A mala tem quatro rodas.'),
        x('El niño arregla la ____ de su bicicleta.', 'rueda', 'O menino conserta a roda da bicicleta.'),
      ],
    }),
    s('motor', 'noun', {
      definition: 'máquina que da fuerza a un coche',
      definitionPt: 'máquina que dá força a um carro',
      translationPt: 'motor', english: 'engine', gender: 'm', topics: ['transport'],
      examples: [
        x('El ____ hace un ruido extraño.', 'motor', 'O motor faz um barulho estranho.'),
        x('Apaga el ____ y espera.', 'motor', 'Desligue o motor e espere.', 'i'),
        x('Los ____ sufren con la altura.', 'motores', 'Os motores sofrem com a altitude.'),
      ],
    }),
    s('carretera', 'noun', {
      definition: 'camino ancho por donde van los coches entre ciudades',
      definitionPt: 'caminho largo por onde vão os carros entre cidades',
      translationPt: 'estrada', english: 'road, highway', gender: 'f', topics: ['transport', 'places'],
      synonyms: { ruta: 'estrada' },
      examples: [
        x('La ____ sube hasta las nubes.', 'carretera', 'A estrada sobe até as nuvens.'),
        x('Las ____ del norte son de tierra.', 'carreteras', 'As estradas do norte são de terra.'),
        x('Paramos junto a la ____ a comer.', 'carretera', 'Paramos ao lado da estrada para comer.'),
      ],
      note: 'Na Argentina e no Uruguai se diz ruta: la ruta 40. Falso amigo: estrada não existe.',
    }),
    s('kilómetro', 'noun', {
      definition: 'mil metros',
      definitionPt: 'mil metros',
      translationPt: 'quilômetro', english: 'kilometer', gender: 'm', topics: ['transport'],
      examples: [
        x('Faltan noventa ____ para el pueblo.', 'kilómetros', 'Faltam noventa quilômetros para a cidadezinha.'),
        x('El coche se paró en el ____ doce.', 'kilómetro', 'O carro parou no quilômetro doze.', 'pp'),
        x('Camino cinco ____ cada mañana.', 'kilómetros', 'Caminho cinco quilômetros toda manhã.'),
      ],
    }),
    s('vuelo', 'noun', {
      definition: 'viaje por el aire',
      definitionPt: 'viagem pelo ar',
      translationPt: 'voo', english: 'flight', gender: 'm', topics: ['transport'],
      examples: [
        x('Mi ____ llega a medianoche.', 'vuelo', 'Meu voo chega à meia-noite.'),
        x('Cancelaron todos los ____ por la niebla.', 'vuelos', 'Cancelaram todos os voos por causa da neblina.', 'pp'),
        x('¡Buen ____, Carolina!', 'vuelo', 'Bom voo, Carolina!'),
      ],
    }),
    s('asiento', 'noun', {
      definition: 'lugar para sentarse',
      definitionPt: 'lugar para se sentar',
      translationPt: 'assento, lugar', english: 'seat', gender: 'm', topics: ['transport'],
      examples: [
        x('Quiero un ____ junto a la ventana.', 'asiento', 'Quero um assento junto à janela.'),
        x('Los ____ del tren son verdes.', 'asientos', 'Os assentos do trem são verdes.'),
        x('¿Está libre este ____?', 'asiento', 'Este lugar está livre?'),
      ],
    }),
    s('ruido', 'noun', {
      definition: 'sonido fuerte que molesta',
      definitionPt: 'som forte que incomoda',
      translationPt: 'barulho, ruído', english: 'noise', gender: 'm', topics: ['home'],
      antonym: ['silencio', 'silêncio'],
      examples: [
        x('El ____ del tren no me deja dormir.', 'ruido', 'O barulho do trem não me deixa dormir.'),
        x('Oí ____ raros en el techo.', 'ruidos', 'Ouvi barulhos estranhos no teto.', 'pp'),
        x('¡No hagan tanto ____, por favor!', 'ruido', 'Não façam tanto barulho, por favor!'),
      ],
    }),
    s('pasajero', 'noun', {
      definition: 'persona que viaja en un transporte',
      definitionPt: 'pessoa que viaja em um transporte',
      translationPt: 'passageiro', english: 'passenger', gender: 'm', topics: ['transport', 'people'],
      examples: [
        x('Los ____ sacan fotos del puente.', 'pasajeros', 'Os passageiros tiram fotos da ponte.'),
        x('Falta un ____ en el autobús.', 'pasajero', 'Falta um passageiro no ônibus.'),
        x('Un ____ se durmió y perdió su parada.', 'pasajero', 'Um passageiro dormiu e perdeu o ponto dele.', 'pp'),
      ],
    }),
    s('altura', 'noun', {
      definition: 'distancia desde el suelo o desde el mar',
      definitionPt: 'distância a partir do chão ou do mar',
      translationPt: 'altura, altitude', english: 'height, altitude', gender: 'f', topics: ['nature'],
      examples: [
        x('La ciudad está a mil metros de ____.', 'altura', 'A cidade está a mil metros de altitude.'),
        x('A mi tío le dan miedo las ____.', 'alturas', 'Meu tio tem medo de altura.'),
        x('Mide la ____ de la puerta.', 'altura', 'Meça a altura da porta.', 'i'),
      ],
    }),
    s('montaña', 'noun', {
      definition: 'parte muy alta de la tierra',
      definitionPt: 'parte muito alta da terra',
      translationPt: 'montanha', english: 'mountain', gender: 'f', topics: ['nature'],
      examples: [
        x('El tren cruza la ____ por un túnel.', 'montaña', 'O trem cruza a montanha por um túnel.'),
        x('Las ____ de Salta tienen siete colores.', 'montañas', 'As montanhas de Salta têm sete cores.'),
        x('Prefiero la ____ a la playa.', 'montaña', 'Prefiro a montanha à praia.'),
      ],
    }),
    s('velocidad', 'noun', {
      definition: 'lo rápido que va algo',
      definitionPt: 'o quão rápido algo vai',
      translationPt: 'velocidade', english: 'speed', gender: 'f', topics: ['transport'],
      examples: [
        x('El camión va a mucha ____.', 'velocidad', 'O caminhão vai em muita velocidade.'),
        x('El límite de ____ es cuarenta.', 'velocidad', 'O limite de velocidade é quarenta.'),
        x('Esta bicicleta tiene tres ____.', 'velocidades', 'Esta bicicleta tem três marchas.'),
      ],
    }),
    s('conductor', 'noun', {
      definition: 'persona que lleva un coche, un autobús o un tren',
      definitionPt: 'pessoa que leva um carro, um ônibus ou um trem',
      translationPt: 'motorista', english: 'driver', gender: 'm', topics: ['transport', 'work'],
      synonyms: { chofer: 'motorista' },
      examples: [
        x('El ____ saluda a los niños.', 'conductor', 'O motorista cumprimenta as crianças.'),
        x('Los ____ descansan cada cuatro horas.', 'conductores', 'Os motoristas descansam a cada quatro horas.'),
        x('Pregunta al ____ dónde bajar.', 'conductor', 'Pergunte ao motorista onde descer.', 'i'),
      ],
    }),
    s('viajero', 'noun', {
      definition: 'persona que va de un lugar a otro para conocer',
      definitionPt: 'pessoa que vai de um lugar a outro para conhecer',
      translationPt: 'viajante', english: 'traveler', gender: 'm', topics: ['transport', 'people'],
      examples: [
        x('Los ____ duermen en el vagón.', 'viajeros', 'Os viajantes dormem no vagão.'),
        x('Un ____ francés perdió su mapa.', 'viajero', 'Um viajante francês perdeu o mapa dele.', 'pp'),
        x('Soy un ____ sin prisa.', 'viajero', 'Sou um viajante sem pressa.'),
      ],
    }),
    s('reloj', 'noun', {
      definition: 'objeto que dice la hora',
      definitionPt: 'objeto que diz a hora',
      translationPt: 'relógio', english: 'watch, clock', gender: 'm', topics: ['time'],
      examples: [
        x('El ____ de la torre va adelantado.', 'reloj', 'O relógio da torre está adiantado.'),
        x('Mi abuelo arregla ____ antiguos.', 'relojes', 'Meu avô conserta relógios antigos.'),
        x('Mira el ____: ¡son las nueve!', 'reloj', 'Olhe o relógio: são nove horas!', 'i'),
      ],
    }),
  ],
}
