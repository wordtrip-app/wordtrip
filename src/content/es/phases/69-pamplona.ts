import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { pamplonaTalk } from '../phrases/b2-pamplona.ts'

// City 69: Pamplona. Running bulls and the emergency room.

const s = spanishSense('B2')

export const phase69: Phase = {
  id: 'es:b2:19',
  number: 69,
  cefr: 'B2',
  city: 'Pamplona',
  region: 'Espanha',
  arrival: 'Em julho, a cidade inteira se veste de branco com lenço vermelho e corre dos touros às oito da manhã. No resto do ano, corre só atrás do ônibus. O pronto-socorro agradece.',
  senses: [
    s('urgencia', 'noun', {
      definition: 'necesidad de actuar rápido; en plural, parte del hospital para casos graves',
      definitionPt: 'necessidade de agir rápido; no plural, parte do hospital para casos graves',
      translationPt: 'urgência; pronto-socorro', english: 'urgency; emergency room', gender: 'f', topics: ['health', 'time'],
      examples: [
        x('Fuimos a ____ a las tres.', 'urgencias', 'Fomos ao pronto-socorro às três.', 'pp'),
        x('Necesito el informe con ____.', 'urgencia', 'Preciso do relatório com urgência.'),
        x('Solo llame en caso de ____.', 'urgencia', 'Ligue só em caso de urgência.', 'i'),
      ],
    }),
    s('fractura', 'noun', {
      definition: 'rotura de un hueso',
      definitionPt: 'quebra de um osso',
      translationPt: 'fratura', english: 'fracture', gender: 'f', topics: ['health'],
      examples: [
        x('La radiografía muestra una ____.', 'fractura', 'A radiografia mostra uma fratura.'),
        x('Tuvo dos ____ en la mano.', 'fracturas', 'Teve duas fraturas na mão.', 'pp'),
        x('Una ____ tarda semanas en curar.', 'fractura', 'Uma fratura demora semanas para sarar.'),
      ],
    }),
    s('camilla', 'noun', {
      definition: 'cama con ruedas para llevar enfermos',
      definitionPt: 'cama com rodas para levar doentes',
      translationPt: 'maca', english: 'stretcher', gender: 'f', topics: ['health'],
      examples: [
        x('Lo sacaron en ____.', 'camilla', 'Tiraram-no de maca.', 'pp'),
        x('Faltaban ____ en el pasillo.', 'camillas', 'Faltavam macas no corredor.', 'im'),
        x('Túmbese en la ____, por favor.', 'camilla', 'Deite-se na maca, por favor.', 'i'),
      ],
    }),
    s('cirujano', 'noun', {
      definition: 'médico que opera',
      definitionPt: 'médico que opera',
      translationPt: 'cirurgião', english: 'surgeon', gender: 'm', topics: ['work', 'health'],
      examples: [
        x('El ____ tiene manos de pianista.', 'cirujano', 'O cirurgião tem mãos de pianista.'),
        x('La ____ salió a hablar con nosotros.', 'cirujana', 'A cirurgiã saiu para falar conosco.', 'pp', { wrong: ['viajera', 'vendedora', 'sobrina'] }),
        x('Dos ____ operaron seis horas.', 'cirujanos', 'Dois cirurgiões operaram por seis horas.', 'pp'),
      ],
    }),
    s('quirófano', 'noun', {
      definition: 'sala del hospital donde se opera',
      definitionPt: 'sala do hospital onde se opera',
      translationPt: 'sala de cirurgia', english: 'operating room', gender: 'm', topics: ['health', 'places'],
      examples: [
        x('Entró en el ____ cantando.', 'quirófano', 'Entrou na sala de cirurgia cantando.', 'pp'),
        x('El ____ está siempre frío.', 'quirófano', 'A sala de cirurgia está sempre fria.'),
        x('Hay cuatro ____ en esta planta.', 'quirófanos', 'Há quatro salas de cirurgia neste andar.'),
      ],
    }),
    s('anestesia', 'noun', {
      definition: 'sustancia que quita el dolor en una operación',
      definitionPt: 'substância que tira a dor numa operação',
      translationPt: 'anestesia', english: 'anesthesia', gender: 'f', topics: ['health'],
      examples: [
        x('La ____ dura dos horas.', 'anestesia', 'A anestesia dura duas horas.'),
        x('Con la ____ dijo tonterías.', 'anestesia', 'Com a anestesia ele disse bobagens.', 'pp'),
        x('Lo operaron sin ____.', 'anestesia', 'Foi operado sem anestesia.', 'pp'),
      ],
    }),
    s('venda', 'noun', {
      definition: 'tira de tela para cubrir una parte del cuerpo',
      definitionPt: 'tira de pano para cobrir uma parte do corpo',
      translationPt: 'atadura, faixa', english: 'bandage', gender: 'f', topics: ['health'],
      examples: [
        x('Le puso una ____ en la rodilla.', 'venda', 'Pôs uma atadura no joelho dele.', 'pp'),
        x('Cambia la ____ cada día.', 'venda', 'Troque a atadura todo dia.', 'i'),
        x('Se quitó la ____ de los ojos.', 'venda', 'Tirou a venda dos olhos.', 'pp'),
      ],
    }),
    s('cicatriz', 'noun', {
      definition: 'marca que queda en la piel después de curarse',
      definitionPt: 'marca que fica na pele depois de sarar',
      translationPt: 'cicatriz', english: 'scar', gender: 'f', topics: ['health'],
      examples: [
        x('La ____ parece un rayo.', 'cicatriz', 'A cicatriz parece um raio.'),
        x('Cada ____ tiene su historia.', 'cicatriz', 'Cada cicatriz tem a sua história.'),
        x('Tiene ____ en las rodillas.', 'cicatrices', 'Tem cicatrizes nos joelhos.'),
      ],
    }),
    s('encierro', 'noun', {
      definition: 'fiesta en que la gente corre delante de los toros por la calle',
      definitionPt: 'festa em que as pessoas correm na frente dos touros pela rua',
      translationPt: 'corrida de touros na rua', english: 'running of the bulls', gender: 'm', topics: ['actions', 'people'],
      examples: [
        x('El ____ dura menos de tres minutos.', 'encierro', 'A corrida de touros dura menos de três minutos.'),
        x('Vimos el ____ desde un balcón.', 'encierro', 'Vimos a corrida de touros de uma sacada.', 'pp'),
        x('En los ____ hay médicos en cada esquina.', 'encierros', 'Nas corridas de touros há médicos em cada esquina.'),
      ],
    }),
    s('corredor', 'noun', {
      definition: 'persona que corre; también, pasillo largo',
      definitionPt: 'pessoa que corre; também, passagem comprida',
      translationPt: 'corredor', english: 'runner; corridor', gender: 'm', topics: ['sports', 'home'],
      examples: [
        x('Un ____ tropezó en la curva.', 'corredor', 'Um corredor tropeçou na curva.', 'pp'),
        x('Los ____ visten de blanco.', 'corredores', 'Os corredores se vestem de branco.'),
        x('Mi habitación está al final del ____.', 'corredor', 'Meu quarto fica no fim do corredor.'),
      ],
    }),
    s('adrenalina', 'noun', {
      definition: 'sustancia del cuerpo que aparece con el miedo o la emoción',
      definitionPt: 'substância do corpo que aparece com o medo ou a emoção',
      translationPt: 'adrenalina', english: 'adrenaline', gender: 'f', topics: ['health', 'feelings'],
      examples: [
        x('Con la ____ no sentí nada.', 'adrenalina', 'Com a adrenalina não senti nada.', 'pp'),
        x('Es adicto a la ____.', 'adrenalina', 'É viciado em adrenalina.'),
        x('¡Qué subida de ____!', 'adrenalina', 'Que descarga de adrenalina!'),
      ],
    }),
    s('esquivar', 'verb', {
      definition: 'moverse rápido para que algo no te toque',
      definitionPt: 'mover-se rápido para que algo não te toque',
      translationPt: 'desviar de, esquivar', english: 'to dodge', topics: ['actions'],
      synonyms: { evitar: 'evitar' },
      examples: [
        x('____ al toro por un pelo.', 'Esquivó', 'Desviou do touro por um triz.', 'pp'),
        x('Siempre ____ mis preguntas.', 'esquiva', 'Ele sempre se esquiva das minhas perguntas.'),
        x('Aprende a ____ los charcos.', 'esquivar', 'Aprenda a desviar das poças.', 'inf'),
      ],
    }),
    s('desangrarse', 'verb', {
      definition: 'perder muchísima sangre',
      definitionPt: 'perder muitíssimo sangue',
      translationPt: 'sangrar até morrer, perder muito sangue', english: 'to bleed out', topics: ['health'],
      examples: [
        x('Casi se ____ en la ambulancia.', 'desangra', 'Quase morreu de tanto sangrar na ambulância.'),
        x('El torero se ____ en la arena.', 'desangraba', 'O toureiro perdia muito sangue na arena.', 'im'),
        x('Se apretó la herida para no ____.', 'desangrarse', 'Apertou a ferida para não sangrar até morrer.', 'inf'),
      ],
    }),
    s('hemorragia', 'noun', {
      definition: 'salida de mucha sangre del cuerpo',
      definitionPt: 'saída de muito sangue do corpo',
      translationPt: 'hemorragia', english: 'hemorrhage, bleeding', gender: 'f', topics: ['health'],
      examples: [
        x('Paró la ____ con su camisa.', 'hemorragia', 'Parou a hemorragia com a camisa.', 'pp'),
        x('La ____ era interna.', 'hemorragia', 'A hemorragia era interna.', 'im'),
        x('Sufrió dos ____.', 'hemorragias', 'Sofreu duas hemorragias.', 'pp'),
      ],
    }),
    s('diagnóstico', 'noun', {
      definition: 'lo que dice el médico sobre la enfermedad que tienes',
      definitionPt: 'o que o médico diz sobre a doença que você tem',
      translationPt: 'diagnóstico', english: 'diagnosis', gender: 'm', topics: ['health'],
      examples: [
        x('El ____ llegó por teléfono.', 'diagnóstico', 'O diagnóstico chegou por telefone.', 'pp'),
        x('Pidió otro ____.', 'diagnóstico', 'Pediu outro diagnóstico.', 'pp'),
        x('Los dos ____ coinciden.', 'diagnósticos', 'Os dois diagnósticos coincidem.'),
      ],
    }),
    s('pronóstico', 'noun', {
      definition: 'lo que se cree que va a pasar, con el tiempo o una enfermedad',
      definitionPt: 'o que se acha que vai acontecer, com o tempo ou uma doença',
      translationPt: 'prognóstico, previsão', english: 'forecast; prognosis', gender: 'm', topics: ['health', 'nature'],
      examples: [
        x('El ____ es bueno.', 'pronóstico', 'O prognóstico é bom.'),
        x('Según el ____, lloverá.', 'pronóstico', 'Segundo a previsão, vai chover.'),
        x('Fallaron todos los ____.', 'pronósticos', 'Todas as previsões falharam.', 'pp'),
      ],
    }),
    s('leve', 'adjective', {
      definition: 'de poca importancia o poco peso',
      definitionPt: 'de pouca importância ou pouco peso',
      translationPt: 'leve', english: 'mild, slight', topics: ['health', 'descriptions'],
      antonym: ['grave', 'grave'],
      examples: [
        x('Tuvo un golpe ____.', 'leve', 'Teve uma batida leve.', 'pp'),
        x('Son heridas ____.', 'leves', 'São ferimentos leves.'),
        x('Hay una ____ diferencia.', 'leve', 'Há uma leve diferença.'),
      ],
    }),
    s('crítico', 'adjective', {
      definition: 'muy grave o decisivo; también, que señala fallos',
      definitionPt: 'muito grave ou decisivo; também, que aponta falhas',
      translationPt: 'crítico', english: 'critical', topics: ['health', 'descriptions'],
      examples: [
        x('Su estado es ____.', 'crítico', 'O estado dele é crítico.'),
        x('Llegó en un momento ____.', 'crítico', 'Chegou num momento crítico.', 'pp'),
        x('Es muy ____ con su trabajo.', 'crítica', 'É muito crítica com o próprio trabalho.'),
      ],
    }),
    s('recuperación', 'noun', {
      definition: 'vuelta a la salud o a un estado mejor',
      definitionPt: 'volta à saúde ou a um estado melhor',
      translationPt: 'recuperação', english: 'recovery', gender: 'f', topics: ['health'],
      examples: [
        x('La ____ fue rápida.', 'recuperación', 'A recuperação foi rápida.', 'pp'),
        x('Brindo por tu ____.', 'recuperación', 'Brindo pela sua recuperação.'),
        x('Llega la ____ económica.', 'recuperación', 'Chega a recuperação econômica.'),
      ],
    }),
    s('rehabilitación', 'noun', {
      definition: 'ejercicios para volver a mover bien el cuerpo; también, tratamiento contra una adicción',
      definitionPt: 'exercícios para voltar a mover bem o corpo; também, tratamento contra um vício',
      translationPt: 'reabilitação, fisioterapia', english: 'rehab', gender: 'f', topics: ['health'],
      examples: [
        x('Hago ____ tres veces por semana.', 'rehabilitación', 'Faço reabilitação três vezes por semana.'),
        x('La ____ de la rodilla duele.', 'rehabilitación', 'A reabilitação do joelho dói.'),
        x('Salió de ____ hace un año.', 'rehabilitación', 'Saiu da reabilitação há um ano.', 'pp'),
      ],
    }),
    s('auxilio', 'noun', {
      definition: 'ayuda en un momento de peligro',
      definitionPt: 'ajuda num momento de perigo',
      translationPt: 'socorro, auxílio', english: 'help, aid', gender: 'm', topics: ['health', 'communication'],
      examples: [
        x('Una turista pidió ____.', 'auxilio', 'Uma turista pediu socorro.', 'pp'),
        x('Hice un curso de primeros ____.', 'auxilios', 'Fiz um curso de primeiros socorros.', 'pp'),
        x('Nadie vino en su ____.', 'auxilio', 'Ninguém veio em seu auxílio.', 'pp'),
      ],
    }),
    s('socorro', 'noun', {
      definition: 'ayuda urgente; grito para pedirla',
      definitionPt: 'ajuda urgente; grito para pedi-la',
      translationPt: 'socorro', english: 'help', gender: 'm', topics: ['health', 'communication'],
      examples: [
        x('¡____! ¡Un toro!', 'Socorro', 'Socorro! Um touro!'),
        x('Oí a alguien pedir ____.', 'socorro', 'Ouvi alguém pedir socorro.', 'pp'),
        x('El puesto de ____ está en la esquina.', 'socorro', 'O posto de socorro fica na esquina.'),
      ],
    }),
    s('paramédico', 'noun', {
      definition: 'persona que atiende heridos en la ambulancia',
      definitionPt: 'pessoa que atende feridos na ambulância',
      translationPt: 'paramédico', english: 'paramedic', gender: 'm', topics: ['work', 'health'],
      examples: [
        x('El ____ me sujetó la cabeza.', 'paramédico', 'O paramédico segurou a minha cabeça.', 'pp'),
        x('Los ____ llegaron en moto.', 'paramédicos', 'Os paramédicos chegaram de moto.', 'pp'),
        x('Mi vecina es ____.', 'paramédica', 'Minha vizinha é paramédica.', 'p', { wrong: ['dentista', 'cocinera', 'abogada'] }),
      ],
    }),
    s('arriesgado', 'adjective', {
      definition: 'que tiene peligro',
      definitionPt: 'que tem perigo',
      translationPt: 'arriscado', english: 'risky', topics: ['descriptions'],
      synonyms: { peligroso: 'perigoso' }, antonym: ['seguro', 'seguro'],
      examples: [
        x('Correr con toros es ____.', 'arriesgado', 'Correr com touros é arriscado.'),
        x('Fue una operación ____.', 'arriesgada', 'Foi uma operação arriscada.', 'pp'),
        x('Toma decisiones ____.', 'arriesgadas', 'Toma decisões arriscadas.'),
      ],
    }),
    s('afortunadamente', 'adverb', {
      definition: 'por suerte',
      definitionPt: 'por sorte',
      translationPt: 'felizmente, por sorte', english: 'fortunately', topics: ['feelings'],
      synonyms: { 'por suerte': 'por sorte' }, antonym: ['desgraciadamente', 'infelizmente'],
      examples: [
        x('____, nadie murió.', 'Afortunadamente', 'Felizmente, ninguém morreu.', 'pp'),
        x('____ llevaba casco.', 'Afortunadamente', 'Por sorte eu estava de capacete.', 'im'),
        x('El toro, ____, se cansó.', 'afortunadamente', 'O touro, felizmente, se cansou.', 'pp'),
      ],
    }),
    s('tobillo', 'noun', {
      definition: 'parte del cuerpo entre el pie y la pierna',
      definitionPt: 'parte do corpo entre o pé e a perna',
      translationPt: 'tornozelo', english: 'ankle', gender: 'm', topics: ['health'],
      examples: [
        x('Me torcí el ____ bajando.', 'tobillo', 'Torci o tornozelo descendo.', 'pp'),
        x('El agua nos llegaba a los ____.', 'tobillos', 'A água chegava aos nossos tornozelos.', 'im'),
        x('Tiene un tatuaje en el ____.', 'tobillo', 'Tem uma tatuagem no tornozelo.'),
      ],
    }),
    s('costilla', 'noun', {
      definition: 'hueso largo y curvo del pecho',
      definitionPt: 'osso comprido e curvo do peito',
      translationPt: 'costela', english: 'rib', gender: 'f', topics: ['health', 'food'],
      examples: [
        x('Se rompió una ____ tosiendo.', 'costilla', 'Quebrou uma costela tossindo.', 'pp'),
        x('Cenamos ____ a la parrilla.', 'costillas', 'Jantamos costelas na grelha.', 'pp'),
        x('Me duele la ____ al reír.', 'costilla', 'A costela me dói quando rio.'),
      ],
    }),
    s('clínico', 'adjective', {
      definition: 'relacionado con el estudio y cuidado de enfermos',
      definitionPt: 'relacionado com o estudo e o cuidado de doentes',
      translationPt: 'clínico', english: 'clinical', topics: ['health'],
      examples: [
        x('Leyó mi historia ____.', 'clínica', 'Leu o meu histórico clínico.', 'pp'),
        x('Es un caso ____ raro.', 'clínico', 'É um caso clínico raro.'),
        x('Tiene buen ojo ____.', 'clínico', 'Tem bom olho clínico.'),
      ],
    }),
    s('sanitario', 'adjective', {
      definition: 'relacionado con la salud pública; también, aparato del baño',
      definitionPt: 'relacionado com a saúde pública; também, louça do banheiro',
      translationPt: 'sanitário, de saúde', english: 'health (related), sanitary', topics: ['health', 'home'],
      examples: [
        x('El personal ____ no descansa.', 'sanitario', 'A equipe de saúde não descansa.'),
        x('Piden medidas ____.', 'sanitarias', 'Pedem medidas sanitárias.'),
        x('El control ____ es estricto.', 'sanitario', 'O controle sanitário é rigoroso.'),
      ],
    }),
    s('enfermería', 'noun', {
      definition: 'sala para curar heridos o enfermos; también, la carrera de quien los cuida',
      definitionPt: 'sala para tratar feridos ou doentes; também, o curso de quem cuida deles',
      translationPt: 'enfermaria; enfermagem', english: 'infirmary; nursing', gender: 'f', topics: ['health', 'work'],
      examples: [
        x('Lo llevaron a la ____ de la plaza.', 'enfermería', 'Levaram-no à enfermaria da praça de touros.', 'pp'),
        x('Estudia ____ en Pamplona.', 'enfermería', 'Estuda enfermagem em Pamplona.'),
        x('La ____ cierra a las ocho.', 'enfermería', 'A enfermaria fecha às oito.'),
      ],
    }),
    s('inyectar', 'verb', {
      definition: 'meter un líquido en el cuerpo con una aguja',
      definitionPt: 'pôr um líquido no corpo com uma agulha',
      translationPt: 'injetar', english: 'to inject', topics: ['health'],
      examples: [
        x('Le ____ un calmante.', 'inyectaron', 'Injetaram um calmante nele.', 'pp'),
        x('Van a ____ dinero en la clínica.', 'inyectar', 'Vão injetar dinheiro na clínica.', 'inf'),
        x('La enfermera ____ sin dolor.', 'inyecta', 'A enfermeira injeta sem dor.'),
      ],
    }),
    s('inyección', 'noun', {
      definition: 'medicina que se pone con una aguja',
      definitionPt: 'remédio que se aplica com uma agulha',
      translationPt: 'injeção', english: 'injection, shot', gender: 'f', topics: ['health'],
      examples: [
        x('Me da miedo la ____.', 'inyección', 'Tenho medo da injeção.'),
        x('La ____ fue en el brazo.', 'inyección', 'A injeção foi no braço.', 'pp'),
        x('Necesita dos ____ al día.', 'inyecciones', 'Precisa de duas injeções por dia.'),
      ],
    }),
    s('pulso', 'noun', {
      definition: 'ritmo del corazón que se nota en la muñeca; también, firmeza de la mano',
      definitionPt: 'ritmo do coração que se sente no pulso; também, firmeza da mão',
      translationPt: 'pulso; mão firme', english: 'pulse; steady hand', gender: 'm', topics: ['health'],
      examples: [
        x('Le tomó el ____ en el suelo.', 'pulso', 'Mediu o pulso dele no chão.', 'pp'),
        x('Tengo el ____ a cien.', 'pulso', 'Estou com o pulso a cem.'),
        x('Para operar hace falta buen ____.', 'pulso', 'Para operar é preciso ter mão firme.'),
      ],
    }),
    s('mejora', 'noun', {
      definition: 'cambio a mejor',
      definitionPt: 'mudança para melhor',
      translationPt: 'melhora, melhoria', english: 'improvement', gender: 'f', topics: ['descriptions', 'health'],
      antonym: ['empeoramiento', 'piora'],
      examples: [
        x('El paciente muestra una ligera ____.', 'mejora', 'O paciente mostra uma leve melhora.'),
        x('Pedimos ____ en el hospital.', 'mejoras', 'Pedimos melhorias no hospital.'),
        x('La ____ del tiempo ayudó.', 'mejora', 'A melhora do tempo ajudou.', 'pp'),
      ],
    }),
    s('dañar', 'verb', {
      definition: 'causar un mal a algo o a alguien',
      definitionPt: 'causar um mal a algo ou a alguém',
      translationPt: 'danificar, prejudicar', english: 'to damage, to harm', topics: ['actions', 'health'],
      synonyms: { perjudicar: 'prejudicar' }, antonym: ['reparar', 'consertar'],
      examples: [
        x('El golpe ____ el hígado.', 'dañó', 'A pancada danificou o fígado.', 'pp'),
        x('El sol ____ la piel.', 'daña', 'O sol prejudica a pele.'),
        x('No quiero ____ tu imagen.', 'dañar', 'Não quero prejudicar a sua imagem.'),
      ],
    }),
    s('suero', 'noun', {
      definition: 'líquido con agua y sales que se da a los enfermos',
      definitionPt: 'líquido com água e sais que se dá aos doentes',
      translationPt: 'soro', english: 'serum, drip', gender: 'm', topics: ['health'],
      examples: [
        x('Le pusieron ____ toda la noche.', 'suero', 'Deram soro a ele a noite toda.', 'pp'),
        x('La bolsa de ____ está vacía.', 'suero', 'A bolsa de soro está vazia.'),
        x('Con un poco de ____ mejoró.', 'suero', 'Com um pouco de soro melhorou.', 'pp'),
      ],
    }),
    s('codo', 'noun', {
      definition: 'parte del cuerpo por donde se dobla el brazo',
      definitionPt: 'parte do corpo por onde o braço se dobra',
      translationPt: 'cotovelo', english: 'elbow', gender: 'm', topics: ['health'],
      examples: [
        x('Quita los ____ de la mesa.', 'codos', 'Tire os cotovelos da mesa.', 'i'),
        x('Me golpeé el ____ con la puerta.', 'codo', 'Bati o cotovelo na porta.', 'pp'),
        x('Se abrió paso con los ____.', 'codos', 'Abriu caminho com os cotovelos.', 'pp'),
      ],
    }),
    s('paralizar', 'verb', {
      definition: 'dejar sin movimiento',
      definitionPt: 'deixar sem movimento',
      translationPt: 'paralisar', english: 'to paralyze', topics: ['actions', 'health'],
      examples: [
        x('El miedo me ____.', 'paralizó', 'O medo me paralisou.', 'pp'),
        x('La huelga ____ los trenes.', 'paraliza', 'A greve paralisa os trens.'),
        x('Van a ____ la obra.', 'paralizar', 'Vão paralisar a obra.', 'inf'),
      ],
    }),
    s('dentista', 'noun', {
      definition: 'médico que cuida los dientes',
      definitionPt: 'médico que cuida dos dentes',
      translationPt: 'dentista', english: 'dentist', gender: 'm', topics: ['work', 'health'],
      examples: [
        x('Le tengo más miedo al ____ que al toro.', 'dentista', 'Tenho mais medo do dentista que do touro.'),
        x('La ____ me sacó una muela.', 'dentista', 'A dentista me tirou um dente.', 'pp'),
        x('Los ____ odian los caramelos.', 'dentistas', 'Os dentistas odeiam balas.'),
      ],
    }),
    s('píldora', 'noun', {
      definition: 'medicina pequeña y redonda que se traga',
      definitionPt: 'remédio pequeno e redondo que se engole',
      translationPt: 'pílula, comprimido', english: 'pill', gender: 'f', topics: ['health'],
      synonyms: { pastilla: 'comprimido' },
      examples: [
        x('Toma una ____ antes de dormir.', 'píldora', 'Tome uma pílula antes de dormir.', 'i'),
        x('Las ____ azules son para la tensión.', 'píldoras', 'As pílulas azuis são para a pressão.'),
        x('Se tragó la ____ sin agua.', 'píldora', 'Engoliu a pílula sem água.', 'pp'),
      ],
    }),
    s('lastimado', 'adjective', {
      definition: 'que tiene una herida o un golpe',
      definitionPt: 'que tem uma ferida ou uma pancada',
      translationPt: 'machucado', english: 'hurt, injured', topics: ['health'],
      synonyms: { herido: 'ferido' }, antonym: ['ileso', 'ileso'],
      examples: [
        x('Tengo la mano ____.', 'lastimada', 'Estou com a mão machucada.'),
        x('Había un perro ____ en la calle.', 'lastimado', 'Havia um cachorro machucado na rua.', 'im'),
        x('Salieron ____, pero vivos.', 'lastimados', 'Saíram machucados, mas vivos.', 'pp'),
      ],
    }),
    s('bacteria', 'noun', {
      definition: 'ser vivo muy pequeño que puede causar enfermedades',
      definitionPt: 'ser vivo muito pequeno que pode causar doenças',
      translationPt: 'bactéria', english: 'bacteria', gender: 'f', topics: ['health', 'nature'],
      examples: [
        x('La ____ resiste al calor.', 'bacteria', 'A bactéria resiste ao calor.'),
        x('El yogur tiene ____ buenas.', 'bacterias', 'O iogurte tem bactérias boas.'),
        x('Encontraron la ____ en el agua.', 'bacteria', 'Encontraram a bactéria na água.', 'pp'),
      ],
    }),
    s('epidemia', 'noun', {
      definition: 'enfermedad que se extiende a mucha gente a la vez',
      definitionPt: 'doença que se espalha para muita gente ao mesmo tempo',
      translationPt: 'epidemia', english: 'epidemic', gender: 'f', topics: ['health'],
      examples: [
        x('La ____ cerró las escuelas.', 'epidemia', 'A epidemia fechou as escolas.', 'pp'),
        x('Sobrevivieron a dos ____.', 'epidemias', 'Sobreviveram a duas epidemias.', 'pp'),
        x('Hay una ____ de gripe.', 'epidemia', 'Há uma epidemia de gripe.'),
      ],
    }),
    s('órgano', 'noun', {
      definition: 'parte del cuerpo con una función, como el corazón; también, instrumento de iglesia',
      definitionPt: 'parte do corpo com uma função, como o coração; também, instrumento de igreja',
      translationPt: 'órgão', english: 'organ', gender: 'm', topics: ['health', 'music'],
      examples: [
        x('La piel es el ____ más grande.', 'órgano', 'A pele é o maior órgão.'),
        x('Donó sus ____.', 'órganos', 'Doou os seus órgãos.', 'pp'),
        x('El ____ de la catedral suena los domingos.', 'órgano', 'O órgão da catedral toca aos domingos.'),
      ],
    }),
    s('fracturarse', 'verb', {
      definition: 'romperse un hueso',
      definitionPt: 'quebrar um osso',
      translationPt: 'fraturar', english: 'to fracture', topics: ['health'],
      examples: [
        x('Se ____ la muñeca al caer.', 'fracturó', 'Fraturou o punho ao cair.', 'pp'),
        x('Es fácil ____ un dedo.', 'fracturarse', 'É fácil fraturar um dedo.', 'inf'),
        x('Mi abuela se ____ la cadera.', 'fracturó', 'Minha avó fraturou o quadril.', 'pp'),
      ],
    }),
    s('muleta', 'noun', {
      definition: 'apoyo para caminar con una pierna herida; también, tela roja del torero',
      definitionPt: 'apoio para andar com uma perna ferida; também, pano vermelho do toureiro',
      translationPt: 'muleta', english: 'crutch; red cape', gender: 'f', topics: ['health'],
      examples: [
        x('Camina con ____ desde julio.', 'muletas', 'Anda de muletas desde julho.'),
        x('Me olvidé una ____ en el bar.', 'muleta', 'Esqueci uma muleta no bar.', 'pp'),
        x('El toro miraba la ____.', 'muleta', 'O touro olhava para a muleta.', 'im'),
      ],
    }),
    s('moretón', 'noun', {
      definition: 'marca azul o morada en la piel por un golpe',
      definitionPt: 'marca azul ou roxa na pele por uma pancada',
      translationPt: 'roxo, hematoma', english: 'bruise', gender: 'm', topics: ['health'],
      examples: [
        x('Tengo un ____ en la rodilla.', 'moretón', 'Estou com um roxo no joelho.'),
        x('Volvió lleno de ____.', 'moretones', 'Voltou cheio de roxos.', 'pp'),
        x('El ____ cambia de color cada día.', 'moretón', 'O roxo muda de cor todo dia.'),
      ],
      note: 'Na Espanha também se diz moratón.',
    }),
    s('hinchado', 'adjective', {
      definition: 'más grande de lo normal por un golpe o por aire',
      definitionPt: 'maior que o normal por causa de uma pancada ou de ar',
      translationPt: 'inchado', english: 'swollen', topics: ['health', 'descriptions'],
      examples: [
        x('Tienes el pie muy ____.', 'hinchado', 'Seu pé está muito inchado.'),
        x('Se despertó con la cara ____.', 'hinchada', 'Acordou com o rosto inchado.', 'pp'),
        x('Traía los ojos ____ de llorar.', 'hinchados', 'Vinha com os olhos inchados de chorar.', 'im'),
      ],
    }),
    s('fallecimiento', 'noun', {
      definition: 'muerte de una persona (palabra formal)',
      definitionPt: 'morte de uma pessoa (palavra formal)',
      translationPt: 'falecimento', english: 'death, passing', gender: 'm', topics: ['health', 'people'],
      synonyms: { muerte: 'morte' },
      examples: [
        x('Lamentamos el ____ de su tío.', 'fallecimiento', 'Lamentamos o falecimento do seu tio.'),
        x('El ____ ocurrió de noche.', 'fallecimiento', 'O falecimento aconteceu à noite.', 'pp'),
        x('Hubo dos ____ ese año.', 'fallecimientos', 'Houve dois falecimentos naquele ano.', 'pp'),
      ],
    }),
    s('hinchar', 'verb', {
      definition: 'hacer más grande algo con aire; en el cuerpo, crecer por un golpe',
      definitionPt: 'tornar algo maior com ar; no corpo, crescer por uma pancada',
      translationPt: 'inchar, encher', english: 'to swell; to inflate', topics: ['actions', 'health'],
      synonyms: { inflar: 'inflar' },
      examples: [
        x('Se me ____ el dedo.', 'hinchó', 'Meu dedo inchou.', 'pp'),
        x('____ las ruedas antes de salir.', 'Hincha', 'Encha os pneus antes de sair.', 'i'),
        x('Estuvo una hora ____ globos.', 'hinchando', 'Ficou uma hora enchendo balões.'),
      ],
    }),
  ],
  ...pamplonaTalk,
}
