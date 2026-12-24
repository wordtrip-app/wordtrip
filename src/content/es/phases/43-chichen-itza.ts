import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { chichenItzaTalk } from '../phrases/b1-chichen-itza.ts'

// City 43: Chichén Itzá. A pyramid that is a calendar: time, dates and numbers.

const s = spanishSense('B1')

export const phase43: Phase = {
  id: 'es:b1:19',
  number: 43,
  cefr: 'B1',
  city: 'Chichén Itzá',
  region: 'México',
  arrival: 'São 365 degraus, um para cada dia do ano. Duas vezes por ano, no equinócio, a sombra desenha uma serpente que desce a pirâmide. Os maias faziam conta com pedra e sol; você vai fazer em espanhol.',
  senses: [
    s('etapa', 'noun', {
      definition: 'parte de un camino o de un proceso',
      definitionPt: 'parte de um caminho ou de um processo',
      translationPt: 'etapa', english: 'stage', gender: 'f', topics: ['time'],
      examples: [
        x('Terminamos la primera ____ del viaje.', 'etapa', 'Terminamos a primeira etapa da viagem.', 'pp'),
        x('La vida tiene ____.', 'etapas', 'A vida tem etapas.'),
        x('Es una ____ difícil para los dos.', 'etapa', 'É uma etapa difícil para os dois.'),
      ],
    }),
    s('período', 'noun', {
      definition: 'espacio de tiempo',
      definitionPt: 'espaço de tempo',
      translationPt: 'período', english: 'period', gender: 'm', topics: ['time'],
      examples: [
        x('Fue un ____ de paz.', 'período', 'Foi um período de paz.', 'pp'),
        x('Hay dos ____ de vacaciones.', 'períodos', 'Há dois períodos de férias.'),
        x('En ese ____ vivían en Mérida.', 'período', 'Nesse período moravam em Mérida.', 'im'),
      ],
    }),
    s('década', 'noun', {
      definition: 'diez años',
      definitionPt: 'dez anos',
      translationPt: 'década', english: 'decade', gender: 'f', topics: ['time'],
      examples: [
        x('Llevamos una ____ juntos.', 'década', 'Estamos juntos há uma década.'),
        x('En dos ____ cambió todo.', 'décadas', 'Em duas décadas mudou tudo.', 'pp'),
        x('Es música de la ____ de los ochenta.', 'década', 'É música da década de oitenta.'),
      ],
    }),
    s('calendario', 'noun', {
      definition: 'lista de los días y meses del año',
      definitionPt: 'lista dos dias e meses do ano',
      translationPt: 'calendário', english: 'calendar', gender: 'm', topics: ['time'],
      examples: [
        x('El ____ maya tiene 260 días sagrados.', 'calendario', 'O calendário maia tem 260 dias sagrados.'),
        x('Lo apunté en el ____.', 'calendario', 'Anotei no calendário.', 'pp'),
        x('Usaban dos ____ a la vez.', 'calendarios', 'Usavam dois calendários ao mesmo tempo.', 'im'),
      ],
    }),
    s('fecha', 'noun', {
      definition: 'día, mes y año de algo',
      definitionPt: 'dia, mês e ano de algo',
      translationPt: 'data', english: 'date', gender: 'f', topics: ['time'],
      examples: [
        x('¿Qué ____ es hoy?', 'fecha', 'Que data é hoje?'),
        x('Pon la ____ arriba.', 'fecha', 'Ponha a data em cima.', 'i'),
        x('No recuerdo las ____ de historia.', 'fechas', 'Não lembro das datas de história.'),
      ],
      note: 'Falso amigo: fecha é "data"; "fecha a porta" é cierra la puerta.',
    }),
    s('duración', 'noun', {
      definition: 'tiempo que pasa entre el principio y el final',
      definitionPt: 'tempo que passa entre o começo e o fim',
      translationPt: 'duração', english: 'duration', gender: 'f', topics: ['time'],
      examples: [
        x('La ____ del vuelo es de dos horas.', 'duración', 'A duração do voo é de duas horas.'),
        x('Compara la ____ de las pilas.', 'duración', 'Compare a duração das pilhas.', 'i'),
        x('Son clases de corta ____.', 'duración', 'São aulas de curta duração.'),
      ],
    }),
    s('instante', 'noun', {
      definition: 'tiempo muy corto',
      definitionPt: 'tempo muito curto',
      translationPt: 'instante', english: 'instant', gender: 'm', topics: ['time'],
      synonyms: { momento: 'momento' },
      examples: [
        x('Espera un ____.', 'instante', 'Espere um instante.', 'i'),
        x('En ese ____ se fue la luz.', 'instante', 'Nesse instante acabou a luz.', 'pp'),
        x('Hay ____ que no se olvidan.', 'instantes', 'Há instantes que não se esquecem.'),
      ],
    }),
    s('futuro', 'noun', {
      definition: 'tiempo que todavía no llegó',
      definitionPt: 'tempo que ainda não chegou',
      translationPt: 'futuro', english: 'future', gender: 'm', topics: ['time'],
      antonym: ['pasado', 'passado'],
      examples: [
        x('Nadie conoce el ____.', 'futuro', 'Ninguém conhece o futuro.'),
        x('En el ____ viviré junto al mar.', 'futuro', 'No futuro vou morar perto do mar.', 'f'),
        x('Hablan de sus ____ posibles.', 'futuros', 'Falam dos seus futuros possíveis.'),
      ],
    }),
    s('presente', 'noun', {
      definition: 'tiempo de ahora',
      definitionPt: 'tempo de agora',
      translationPt: 'presente', english: 'present', gender: 'm', topics: ['time'],
      examples: [
        x('Vive el ____.', 'presente', 'Viva o presente.', 'i'),
        x('El ____ es lo único seguro.', 'presente', 'O presente é a única coisa certa.'),
        x('Conjuga el verbo en ____.', 'presente', 'Conjugue o verbo no presente.', 'i'),
      ],
      note: 'O presente que se dá é regalo (presente só em linguagem formal).',
    }),
    s('pasado', 'noun', {
      definition: 'tiempo que ya terminó',
      definitionPt: 'tempo que já terminou',
      translationPt: 'passado', english: 'past', gender: 'm', topics: ['time'],
      antonym: ['futuro', 'futuro'],
      examples: [
        x('No hablemos del ____.', 'pasado', 'Não vamos falar do passado.'),
        x('Tiene un ____ misterioso.', 'pasado', 'Tem um passado misterioso.'),
        x('En el ____ se podía subir la pirámide.', 'pasado', 'No passado se podia subir a pirâmide.', 'im'),
      ],
    }),
    s('actualidad', 'noun', {
      definition: 'tiempo de ahora; también, noticias del momento',
      definitionPt: 'tempo de agora; também, notícias do momento',
      translationPt: 'atualidade', english: 'present time; current affairs', gender: 'f', topics: ['time'],
      examples: [
        x('En la ____ está prohibido subir.', 'actualidad', 'Atualmente é proibido subir.'),
        x('Es un programa de ____.', 'actualidad', 'É um programa de atualidades.'),
        x('Lee sobre la ____ del país.', 'actualidad', 'Lê sobre a atualidade do país.'),
      ],
    }),
    s('plazo', 'noun', {
      definition: 'tiempo que hay para hacer algo',
      definitionPt: 'tempo que há para fazer algo',
      translationPt: 'prazo', english: 'deadline, term', gender: 'm', topics: ['time', 'work'],
      examples: [
        x('El ____ termina el lunes.', 'plazo', 'O prazo termina na segunda.'),
        x('Pagamos la nevera a ____.', 'plazos', 'Pagamos a geladeira em prestações.'),
        x('Me dieron un ____ de un mes.', 'plazo', 'Eles me deram um prazo de um mês.', 'pp'),
      ],
    }),
    s('ciclo', 'noun', {
      definition: 'serie de hechos que se repite en el mismo orden',
      definitionPt: 'série de fatos que se repete na mesma ordem',
      translationPt: 'ciclo', english: 'cycle', gender: 'm', topics: ['time'],
      examples: [
        x('El ____ de la luna dura un mes.', 'ciclo', 'O ciclo da lua dura um mês.'),
        x('Se cierra un ____.', 'ciclo', 'Fecha-se um ciclo.'),
        x('Los mayas contaban ____ enormes.', 'ciclos', 'Os maias contavam ciclos enormes.', 'im'),
      ],
    }),
    s('eclipse', 'noun', {
      definition: 'momento en que la Luna tapa el Sol, o la Tierra tapa la Luna',
      definitionPt: 'momento em que a Lua tapa o Sol, ou a Terra tapa a Lua',
      translationPt: 'eclipse', english: 'eclipse', gender: 'm', topics: ['nature'],
      examples: [
        x('El ____ duró cuatro minutos.', 'eclipse', 'O eclipse durou quatro minutos.', 'pp'),
        x('Los mayas anunciaban los ____.', 'eclipses', 'Os maias anunciavam os eclipses.', 'im'),
        x('Los pájaros callan durante el ____.', 'eclipse', 'Os pássaros se calam durante o eclipse.'),
      ],
    }),
    s('ocurrir', 'verb', {
      definition: 'pasar algo',
      definitionPt: 'acontecer algo',
      translationPt: 'ocorrer, acontecer', english: 'to happen, to occur', topics: ['time'],
      synonyms: { suceder: 'acontecer' },
      examples: [
        x('¿Qué ____ aquí?', 'ocurre', 'O que está acontecendo aqui?'),
        x('Todo ____ en un segundo.', 'ocurrió', 'Tudo aconteceu em um segundo.', 'pp'),
        x('Estas cosas ____.', 'ocurren', 'Estas coisas acontecem.'),
      ],
      note: 'Se me ocurrió una idea = tive uma ideia.',
    }),
    s('pirámide', 'noun', {
      definition: 'construcción con base cuadrada y lados que se juntan arriba',
      definitionPt: 'construção com base quadrada e lados que se juntam em cima',
      translationPt: 'pirâmide', english: 'pyramid', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ tiene una más pequeña dentro.', 'pirámide', 'A pirâmide tem uma menor dentro.'),
        x('Las ____ mayas tienen escaleras.', 'pirámides', 'As pirâmides maias têm escadas.'),
        x('Aplaude frente a la ____ y escucha.', 'pirámide', 'Bata palmas em frente à pirâmide e escute.', 'i'),
      ],
    }),
    s('cantidad', 'noun', {
      definition: 'número o medida de algo',
      definitionPt: 'número ou medida de algo',
      translationPt: 'quantidade', english: 'quantity, amount', gender: 'f', topics: ['descriptions'],
      examples: [
        x('¡Qué ____ de gente!', 'cantidad', 'Que quantidade de gente!'),
        x('Usa la misma ____ de agua.', 'cantidad', 'Use a mesma quantidade de água.', 'i'),
        x('Compran grandes ____ de sal.', 'cantidades', 'Compram grandes quantidades de sal.'),
      ],
    }),
    s('cifra', 'noun', {
      definition: 'cada signo que representa un número; cantidad',
      definitionPt: 'cada sinal que representa um número; quantia',
      translationPt: 'algarismo, número', english: 'figure, digit', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ es de cinco millones.', 'cifra', 'O número é de cinco milhões.'),
        x('El código tiene cuatro ____.', 'cifras', 'O código tem quatro algarismos.'),
        x('Me dijo una ____ absurda.', 'cifra', 'Ele me disse um valor absurdo.', 'pp'),
      ],
    }),
    s('suma', 'noun', {
      definition: 'operación de juntar números',
      definitionPt: 'operação de juntar números',
      translationPt: 'soma', english: 'sum, addition', gender: 'f', topics: ['descriptions'],
      antonym: ['resta', 'subtração'],
      examples: [
        x('Haz la ____ sin calculadora.', 'suma', 'Faça a soma sem calculadora.', 'i'),
        x('Pagó una ____ enorme.', 'suma', 'Pagou uma soma enorme.', 'pp'),
        x('Las ____ son fáciles.', 'sumas', 'As somas são fáceis.'),
      ],
    }),
    s('porcentaje', 'noun', {
      definition: 'parte de cien',
      definitionPt: 'parte de cem',
      translationPt: 'porcentagem', english: 'percentage', gender: 'm', topics: ['descriptions'],
      examples: [
        x('¿Qué ____ cobran?', 'porcentaje', 'Que porcentagem eles cobram?'),
        x('Un pequeño ____ habla maya.', 'porcentaje', 'Uma pequena porcentagem fala maia.'),
        x('Los ____ no mienten.', 'porcentajes', 'As porcentagens não mentem.'),
      ],
    }),
    s('promedio', 'noun', {
      definition: 'número que está en el medio de varias cantidades',
      definitionPt: 'número que está no meio de várias quantidades',
      translationPt: 'média', english: 'average', gender: 'm', topics: ['descriptions'],
      examples: [
        x('El ____ es de ocho horas.', 'promedio', 'A média é de oito horas.'),
        x('En ____ llegan ocho mil personas al día.', 'promedio', 'Em média chegam oito mil pessoas por dia.'),
        x('Comparan los ____ de cada grupo.', 'promedios', 'Comparam as médias de cada grupo.'),
      ],
      note: 'Na Espanha se diz mais la media.',
    }),
    s('cálculo', 'noun', {
      definition: 'operación con números',
      definitionPt: 'operação com números',
      translationPt: 'cálculo', english: 'calculation', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Hizo el ____ de cabeza.', 'cálculo', 'Fez o cálculo de cabeça.', 'pp'),
        x('Los ____ mayas eran exactos.', 'cálculos', 'Os cálculos maias eram exatos.', 'im'),
        x('Según mis ____, llegamos a las seis.', 'cálculos', 'Segundo os meus cálculos, chegamos às seis.'),
      ],
    }),
    s('docena', 'noun', {
      definition: 'doce cosas',
      definitionPt: 'doze coisas',
      translationPt: 'dúzia', english: 'dozen', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Compré una ____ de huevos.', 'docena', 'Comprei uma dúzia de ovos.', 'pp'),
        x('Vinieron ____ de turistas.', 'docenas', 'Vieram dúzias de turistas.', 'pp'),
        x('La ____ cuesta treinta pesos.', 'docena', 'A dúzia custa trinta pesos.'),
      ],
    }),
    s('millón', 'noun', {
      definition: 'mil veces mil',
      definitionPt: 'mil vezes mil',
      translationPt: 'milhão', english: 'million', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Vale un ____ de pesos.', 'millón', 'Vale um milhão de pesos.'),
        x('Dos ____ de personas la visitan cada año.', 'millones', 'Dois milhões de pessoas a visitam por ano.'),
        x('Te lo dije un ____ de veces.', 'millón', 'Eu te disse um milhão de vezes.', 'pp'),
      ],
      note: 'Mil millones = um bilhão. Billón, em espanhol, é o nosso trilhão.',
    }),
    s('ángulo', 'noun', {
      definition: 'espacio entre dos líneas que se juntan',
      definitionPt: 'espaço entre duas linhas que se juntam',
      translationPt: 'ângulo', english: 'angle', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Mide el ____ del sol.', 'ángulo', 'Meça o ângulo do sol.', 'i'),
        x('Desde este ____ se ve la serpiente.', 'ángulo', 'Deste ângulo se vê a serpente.'),
        x('Los ____ del templo son perfectos.', 'ángulos', 'Os ângulos do templo são perfeitos.'),
      ],
    }),
    s('órbita', 'noun', {
      definition: 'camino de un planeta en el espacio',
      definitionPt: 'caminho de um planeta no espaço',
      translationPt: 'órbita', english: 'orbit', gender: 'f', topics: ['nature'],
      examples: [
        x('Seguían la ____ de Venus.', 'órbita', 'Seguiam a órbita de Vênus.', 'im'),
        x('El satélite está en ____.', 'órbita', 'O satélite está em órbita.'),
        x('Las ____ no son círculos exactos.', 'órbitas', 'As órbitas não são círculos exatos.'),
      ],
    }),
    s('comienzo', 'noun', {
      definition: 'primera parte de algo',
      definitionPt: 'primeira parte de algo',
      translationPt: 'começo', english: 'beginning', gender: 'm', topics: ['time'],
      synonyms: { principio: 'começo' }, antonym: ['final', 'final'],
      examples: [
        x('El ____ es lento, pero mejora.', 'comienzo', 'O começo é lento, mas melhora.'),
        x('Al ____ no entendía nada.', 'comienzo', 'No começo eu não entendia nada.', 'im'),
        x('Los ____ son difíciles.', 'comienzos', 'Os começos são difíceis.'),
      ],
    }),
    s('serie', 'noun', {
      definition: 'varias cosas una detrás de otra; también, programa por capítulos',
      definitionPt: 'várias coisas uma atrás da outra; também, programa em capítulos',
      translationPt: 'série', english: 'series', gender: 'f', topics: ['hobbies', 'descriptions'],
      examples: [
        x('Vemos una ____ mexicana.', 'serie', 'Vemos uma série mexicana.'),
        x('Hizo una ____ de preguntas.', 'serie', 'Fez uma série de perguntas.', 'pp'),
        x('Me gustan las ____ cortas.', 'series', 'Gosto de séries curtas.'),
      ],
    }),
    s('par', 'noun', {
      definition: 'dos cosas iguales o unidas',
      definitionPt: 'duas coisas iguais ou unidas',
      translationPt: 'par', english: 'pair', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Necesito un ____ de zapatos.', 'par', 'Preciso de um par de sapatos.'),
        x('Volvemos en un ____ de horas.', 'par', 'Voltamos em um par de horas.'),
        x('Vende ____ de guantes.', 'pares', 'Vende pares de luvas.'),
      ],
    }),
    s('rato', 'noun', {
      definition: 'espacio de tiempo corto',
      definitionPt: 'espaço de tempo curto',
      translationPt: 'momento, tempinho', english: 'a while', gender: 'm', topics: ['time'],
      examples: [
        x('Descansemos un ____.', 'rato', 'Vamos descansar um pouquinho.'),
        x('Hace ____ que te espero.', 'rato', 'Faz tempo que eu te espero.'),
        x('Leo en los ____ libres.', 'ratos', 'Leio nas horas vagas.'),
      ],
      note: 'Falso amigo: rato não é o bicho (ratón, rata). ¡Hasta al rato! = até mais tarde (México).',
    }),
    s('turno', 'noun', {
      definition: 'momento en que a uno le toca hacer algo',
      definitionPt: 'momento em que é a vez de alguém fazer algo',
      translationPt: 'vez; turno', english: 'turn; shift', gender: 'm', topics: ['time', 'work'],
      examples: [
        x('Es tu ____.', 'turno', 'É a sua vez.'),
        x('Trabaja en el ____ de noche.', 'turno', 'Trabalha no turno da noite.'),
        x('Los ____ son de ocho horas.', 'turnos', 'Os turnos são de oito horas.'),
      ],
    }),
    s('sumar', 'verb', {
      definition: 'juntar números para saber el total',
      definitionPt: 'juntar números para saber o total',
      translationPt: 'somar', english: 'to add up', topics: ['descriptions'],
      antonym: ['restar', 'subtrair'],
      examples: [
        x('____ los escalones de los cuatro lados.', 'Suma', 'Some os degraus dos quatro lados.', 'i'),
        x('Los mayas ____ con puntos y barras.', 'sumaban', 'Os maias somavam com pontos e barras.', 'im'),
        x('____ mal y pagué de más.', 'Sumé', 'Somei errado e paguei a mais.', 'pp'),
      ],
    }),
    s('restar', 'verb', {
      definition: 'quitar un número de otro',
      definitionPt: 'tirar um número de outro',
      translationPt: 'subtrair', english: 'to subtract', topics: ['descriptions'],
      antonym: ['sumar', 'somar'],
      examples: [
        x('____ diez a cien.', 'Resta', 'Subtraia dez de cem.', 'i'),
        x('Me ____ un punto.', 'restaron', 'Tiraram um ponto de mim.', 'pp'),
        x('Aprende a ____ con piedras.', 'restar', 'Aprende a subtrair com pedras.', 'inf'),
      ],
      note: 'Falso amigo: "resta um dia" é queda un día.',
    }),
    s('multiplicar', 'verb', {
      definition: 'repetir un número varias veces para saber el total',
      definitionPt: 'repetir um número várias vezes para saber o total',
      translationPt: 'multiplicar', english: 'to multiply', topics: ['descriptions'],
      antonym: ['dividir', 'dividir'],
      examples: [
        x('____ cuatro por noventa y uno.', 'Multiplica', 'Multiplique quatro por noventa e um.', 'i'),
        x('Los turistas ____ la basura.', 'multiplican', 'Os turistas multiplicam o lixo.'),
        x('Se ____ los problemas.', 'multiplicaron', 'Os problemas se multiplicaram.', 'pp'),
      ],
    }),
    s('transcurrir', 'verb', {
      definition: 'pasar el tiempo',
      definitionPt: 'passar o tempo',
      translationPt: 'transcorrer, passar', english: 'to elapse', topics: ['time'],
      examples: [
        x('____ mil años.', 'Transcurrieron', 'Passaram mil anos.', 'pp'),
        x('La tarde ____ sin prisa.', 'transcurre', 'A tarde transcorre sem pressa.'),
        x('Los días ____ iguales.', 'transcurren', 'Os dias transcorrem iguais.'),
      ],
    }),
    s('retrasar', 'verb', {
      definition: 'hacer que algo pase más tarde',
      definitionPt: 'fazer algo acontecer mais tarde',
      translationPt: 'atrasar, adiar', english: 'to delay', topics: ['time'],
      synonyms: { atrasar: 'atrasar' }, antonym: ['adelantar', 'adiantar'],
      examples: [
        x('____ el vuelo dos horas.', 'Retrasaron', 'Atrasaram o voo em duas horas.', 'pp'),
        x('La lluvia ____ las obras.', 'retrasa', 'A chuva atrasa as obras.'),
        x('No quiero ____ la boda.', 'retrasar', 'Não quero adiar o casamento.', 'inf'),
      ],
    }),
    s('adelantar', 'verb', {
      definition: 'hacer que algo pase antes; también, pasar a otro coche',
      definitionPt: 'fazer algo acontecer antes; também, passar outro carro',
      translationPt: 'adiantar; ultrapassar', english: 'to bring forward; to overtake', topics: ['time', 'transport'],
      antonym: ['retrasar', 'atrasar'],
      examples: [
        x('____ el viaje una semana.', 'Adelantamos', 'Adiantamos a viagem em uma semana.'),
        x('Este reloj se ____.', 'adelanta', 'Este relógio adianta.'),
        x('Nos ____ un camión.', 'adelantó', 'Um caminhão nos ultrapassou.', 'pp'),
      ],
    }),
    s('prever', 'verb', {
      definition: 'saber antes lo que va a pasar',
      definitionPt: 'saber antes o que vai acontecer',
      translationPt: 'prever', english: 'to foresee', topics: ['time'],
      examples: [
        x('Nadie ____ la crisis.', 'previó', 'Ninguém previu a crise.', 'pp'),
        x('El plan no ____ la lluvia.', 'prevé', 'O plano não prevê a chuva.'),
        x('Es imposible ____ todo.', 'prever', 'É impossível prever tudo.', 'inf'),
      ],
    }),
    s('predecir', 'verb', {
      definition: 'decir antes lo que va a pasar',
      definitionPt: 'dizer antes o que vai acontecer',
      translationPt: 'prever, predizer', english: 'to predict', topics: ['time'],
      examples: [
        x('El sacerdote ____ el eclipse.', 'predijo', 'O sacerdote previu o eclipse.', 'pp'),
        x('____ calor para el domingo.', 'Predicen', 'Preveem calor para domingo.'),
        x('No puedo ____ el resultado.', 'predecir', 'Não posso prever o resultado.', 'inf'),
      ],
    }),
    s('iniciar', 'verb', {
      definition: 'empezar algo',
      definitionPt: 'começar algo',
      translationPt: 'iniciar', english: 'to start', topics: ['time'],
      synonyms: { empezar: 'começar' }, antonym: ['finalizar', 'finalizar'],
      examples: [
        x('____ la visita a las ocho.', 'Iniciamos', 'Iniciamos a visita às oito.'),
        x('La serpiente ____ su camino.', 'inicia', 'A serpente inicia o seu caminho.'),
        x('____ una nueva vida.', 'Inició', 'Iniciou uma vida nova.', 'pp'),
      ],
    }),
    s('finalizar', 'verb', {
      definition: 'terminar algo',
      definitionPt: 'terminar algo',
      translationPt: 'finalizar', english: 'to finish', topics: ['time'],
      synonyms: { terminar: 'terminar' }, antonym: ['iniciar', 'iniciar'],
      examples: [
        x('____ el curso con honores.', 'Finalizó', 'Finalizou o curso com honras.', 'pp'),
        x('Las obras ____ en marzo.', 'finalizan', 'As obras terminam em março.'),
        x('Para ____, una pregunta.', 'finalizar', 'Para finalizar, uma pergunta.', 'inf'),
      ],
    }),
    s('anual', 'adjective', {
      definition: 'que pasa cada año o dura un año',
      definitionPt: 'que acontece todo ano ou dura um ano',
      translationPt: 'anual', english: 'annual, yearly', topics: ['time'],
      examples: [
        x('Es la fiesta ____ del pueblo.', 'anual', 'É a festa anual do povoado.'),
        x('Pago la cuota ____.', 'anual', 'Pago a taxa anual.'),
        x('Las reuniones son ____.', 'anuales', 'As reuniões são anuais.'),
      ],
    }),
    s('mensual', 'adjective', {
      definition: 'que pasa cada mes',
      definitionPt: 'que acontece todo mês',
      translationPt: 'mensal', english: 'monthly', topics: ['time'],
      examples: [
        x('El pago es ____.', 'mensual', 'O pagamento é mensal.'),
        x('Es una revista ____.', 'mensual', 'É uma revista mensal.'),
        x('Los gastos ____ suben.', 'mensuales', 'As despesas mensais sobem.'),
      ],
    }),
    s('breve', 'adjective', {
      definition: 'que dura poco o tiene pocas palabras',
      definitionPt: 'que dura pouco ou tem poucas palavras',
      translationPt: 'breve', english: 'brief', topics: ['time', 'descriptions'],
      antonym: ['largo', 'longo'],
      examples: [
        x('Fue una visita ____.', 'breve', 'Foi uma visita breve.', 'pp'),
        x('Sus mensajes son ____.', 'breves', 'As mensagens dele são breves.'),
        x('En ____ sale el autobús.', 'breve', 'Em breve sai o ônibus.'),
      ],
    }),
    s('previo', 'adjective', {
      definition: 'que pasa antes',
      definitionPt: 'que acontece antes',
      translationPt: 'prévio, anterior', english: 'previous, prior', topics: ['time'],
      antonym: ['posterior', 'posterior'],
      examples: [
        x('Hay que avisar con aviso ____.', 'previo', 'É preciso avisar com aviso prévio.'),
        x('No pide experiencia ____.', 'previa', 'Não pede experiência prévia.'),
        x('Los días ____ fueron de nervios.', 'previos', 'Os dias anteriores foram de nervosismo.', 'pp'),
      ],
    }),
    s('posterior', 'adjective', {
      definition: 'que pasa después; que está detrás',
      definitionPt: 'que acontece depois; que está atrás',
      translationPt: 'posterior', english: 'later; rear', topics: ['time', 'descriptions'],
      antonym: ['anterior', 'anterior'],
      examples: [
        x('Es un templo ____ a la pirámide.', 'posterior', 'É um templo posterior à pirâmide.'),
        x('Sube por la puerta ____.', 'posterior', 'Suba pela porta de trás.', 'i'),
        x('Los estudios ____ lo confirmaron.', 'posteriores', 'Os estudos posteriores confirmaram isso.', 'pp'),
      ],
    }),
    s('reciente', 'adjective', {
      definition: 'que pasó hace poco',
      definitionPt: 'que aconteceu há pouco',
      translationPt: 'recente', english: 'recent', topics: ['time'],
      antonym: ['antiguo', 'antigo'],
      examples: [
        x('Es un descubrimiento ____.', 'reciente', 'É uma descoberta recente.'),
        x('Las fotos ____ están arriba.', 'recientes', 'As fotos recentes estão em cima.'),
        x('Su viudez es ____.', 'reciente', 'A viuvez dele é recente.'),
      ],
    }),
    s('anterior', 'adjective', {
      definition: 'que está o pasa antes',
      definitionPt: 'que está ou acontece antes',
      translationPt: 'anterior', english: 'previous', topics: ['time'],
      antonym: ['siguiente', 'seguinte'],
      examples: [
        x('Vuelve a la página ____.', 'anterior', 'Volte à página anterior.', 'i'),
        x('Mi trabajo ____ era peor.', 'anterior', 'Meu trabalho anterior era pior.', 'im'),
        x('Los años ____ llovió más.', 'anteriores', 'Nos anos anteriores choveu mais.', 'pp'),
      ],
    }),
    s('doble', 'adjective', {
      definition: 'dos veces la misma cantidad; de dos partes',
      definitionPt: 'duas vezes a mesma quantidade; de duas partes',
      translationPt: 'duplo, dobro', english: 'double', topics: ['descriptions'],
      examples: [
        x('Quiero un café ____.', 'doble', 'Quero um café duplo.'),
        x('Es una calle de ____ sentido.', 'doble', 'É uma rua de mão dupla.'),
        x('Tiene ventanas ____ contra el ruido.', 'dobles', 'Tem janelas duplas contra o barulho.'),
      ],
    }),
    s('definitivo', 'adjective', {
      definition: 'que no va a cambiar',
      definitionPt: 'que não vai mudar',
      translationPt: 'definitivo', english: 'definitive, final', topics: ['time'],
      examples: [
        x('Esta es mi decisión ____.', 'definitiva', 'Esta é a minha decisão definitiva.'),
        x('No hay un resultado ____.', 'definitivo', 'Não há um resultado definitivo.'),
        x('Son cambios ____.', 'definitivos', 'São mudanças definitivas.'),
      ],
    }),
  ],
  ...chichenItzaTalk,
}
