import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { bocasDelToroTalk } from '../phrases/b1-bocas-del-toro.ts'

// City 36: Bocas del Toro. Houses over the water and a small clinic: body, symptoms and medicine.

const s = spanishSense('B1')

export const phase36: Phase = {
  id: 'es:b1:12',
  number: 36,
  cefr: 'B1',
  city: 'Bocas del Toro',
  region: 'Panamá',
  arrival: 'As casas ficam em cima do mar e as rãs vermelhas, do tamanho de uma unha, são lindas e venenosas. Entre picadas de mosquito e sol demais, alguém do grupo vai parar no postinho. Melhor saber explicar o que dói.',
  senses: [
    s('medicamento', 'noun', {
      definition: 'producto que cura o quita el dolor',
      definitionPt: 'produto que cura ou tira a dor',
      translationPt: 'remédio, medicamento', english: 'medicine', gender: 'm', topics: ['health'],
      synonyms: { medicina: 'remédio' },
      examples: [
        x('Este ____ da sueño.', 'medicamento', 'Este remédio dá sono.'),
        x('Los ____ van en la nevera.', 'medicamentos', 'Os remédios ficam na geladeira.'),
        x('Tomo el ____ con agua.', 'medicamento', 'Tomo o remédio com água.'),
      ],
      note: 'Remedio existe, mas é mais "solução" ou remédio caseiro.',
    }),
    s('pastilla', 'noun', {
      definition: 'medicina pequeña y dura que se traga',
      definitionPt: 'remédio pequeno e duro que se engole',
      translationPt: 'comprimido', english: 'pill', gender: 'f', topics: ['health'],
      examples: [
        x('Tome una ____ cada ocho horas.', 'pastilla', 'Tome um comprimido a cada oito horas.', 'i'),
        x('Olvidé las ____ para el mareo.', 'pastillas', 'Esqueci os comprimidos para enjoo.', 'pp'),
        x('La ____ es muy grande para mí.', 'pastilla', 'O comprimido é muito grande para mim.'),
      ],
    }),
    s('fiebre', 'noun', {
      definition: 'temperatura alta del cuerpo cuando estamos enfermos',
      definitionPt: 'temperatura alta do corpo quando estamos doentes',
      translationPt: 'febre', english: 'fever', gender: 'f', topics: ['health'],
      examples: [
        x('El niño tiene ____.', 'fiebre', 'O menino está com febre.'),
        x('Le bajó la ____ por la noche.', 'fiebre', 'A febre dele baixou à noite.', 'pp'),
        x('Con treinta y nueve de ____ no trabajo.', 'fiebre', 'Com trinta e nove de febre eu não trabalho.'),
      ],
    }),
    s('síntoma', 'noun', {
      definition: 'señal de una enfermedad',
      definitionPt: 'sinal de uma doença',
      translationPt: 'sintoma', english: 'symptom', gender: 'm', topics: ['health'],
      examples: [
        x('¿Qué ____ tiene?', 'síntomas', 'Que sintomas o senhor tem?'),
        x('El primer ____ es el cansancio.', 'síntoma', 'O primeiro sintoma é o cansaço.'),
        x('Los ____ desaparecen en tres días.', 'síntomas', 'Os sintomas desaparecem em três dias.'),
      ],
    }),
    s('cirugía', 'noun', {
      definition: 'operación médica',
      definitionPt: 'operação médica',
      translationPt: 'cirurgia', english: 'surgery', gender: 'f', topics: ['health'],
      synonyms: { operación: 'operação' },
      examples: [
        x('La ____ duró dos horas.', 'cirugía', 'A cirurgia durou duas horas.', 'pp'),
        x('Le hicieron una ____ en la rodilla.', 'cirugía', 'Fizeram uma cirurgia no joelho dele.', 'pp'),
        x('Tengo miedo a las ____.', 'cirugías', 'Tenho medo de cirurgias.'),
      ],
    }),
    s('clínica', 'noun', {
      definition: 'lugar donde atienden a los enfermos, casi siempre privado',
      definitionPt: 'lugar onde atendem os doentes, quase sempre particular',
      translationPt: 'clínica', english: 'clinic', gender: 'f', topics: ['health', 'places'],
      examples: [
        x('La ____ está sobre el agua.', 'clínica', 'A clínica fica em cima da água.'),
        x('Las ____ de la isla cierran temprano.', 'clínicas', 'As clínicas da ilha fecham cedo.'),
        x('Me llevaron a la ____ en bote.', 'clínica', 'Eles me levaram à clínica de barco.', 'pp'),
      ],
    }),
    s('paciente', 'noun', {
      definition: 'persona enferma que va al médico',
      definitionPt: 'pessoa doente que vai ao médico',
      translationPt: 'paciente', english: 'patient', gender: 'm', topics: ['health', 'people'],
      examples: [
        x('El ____ duerme ahora.', 'paciente', 'O paciente está dormindo agora.'),
        x('Hay cinco ____ en la sala.', 'pacientes', 'Tem cinco pacientes na sala.'),
        x('La doctora conoce a cada ____.', 'paciente', 'A médica conhece cada paciente.'),
      ],
    }),
    s('enfermero', 'noun', {
      definition: 'persona que cuida a los enfermos en el hospital',
      definitionPt: 'pessoa que cuida dos doentes no hospital',
      translationPt: 'enfermeiro', english: 'nurse', gender: 'm', topics: ['health', 'work'],
      examples: [
        x('El ____ me puso una venda.', 'enfermero', 'O enfermeiro colocou uma faixa em mim.', 'pp'),
        x('Los ____ trabajan de noche.', 'enfermeros', 'Os enfermeiros trabalham à noite.'),
        x('Mi primo es ____ en Bocas.', 'enfermero', 'Meu primo é enfermeiro em Bocas.'),
      ],
    }),
    s('ambulancia', 'noun', {
      definition: 'vehículo que lleva a los enfermos al hospital',
      definitionPt: 'veículo que leva os doentes ao hospital',
      translationPt: 'ambulância', english: 'ambulance', gender: 'f', topics: ['health', 'transport'],
      examples: [
        x('¡Llamen a una ____!', 'ambulancia', 'Chamem uma ambulância!'),
        x('Aquí la ____ es una lancha.', 'ambulancia', 'Aqui a ambulância é uma lancha.'),
        x('Las ____ no pagan peaje.', 'ambulancias', 'As ambulâncias não pagam pedágio.'),
      ],
    }),
    s('cáncer', 'noun', {
      definition: 'enfermedad grave en la que unas células crecen sin control',
      definitionPt: 'doença grave em que umas células crescem sem controle',
      translationPt: 'câncer', english: 'cancer', gender: 'm', topics: ['health'],
      examples: [
        x('Mi abuela venció el ____.', 'cáncer', 'Minha avó venceu o câncer.', 'pp'),
        x('Investigan nuevas curas para el ____.', 'cáncer', 'Pesquisam novas curas para o câncer.'),
        x('Hay ____ que se curan.', 'cánceres', 'Há cânceres que têm cura.'),
      ],
    }),
    s('virus', 'noun', {
      definition: 'algo muy pequeño que nos pone enfermos; también, programa malo de ordenador',
      definitionPt: 'algo muito pequeno que nos deixa doentes; também, programa ruim de computador',
      translationPt: 'vírus', english: 'virus', gender: 'm', topics: ['health'],
      examples: [
        x('El ____ pasa de persona a persona.', 'virus', 'O vírus passa de pessoa para pessoa.'),
        x('Mi computadora tiene un ____.', 'virus', 'Meu computador está com vírus.'),
        x('Lávate las manos contra los ____.', 'virus', 'Lave as mãos contra os vírus.', 'i', { wrong: ['cánceres', 'médicos', 'dolores'] }),
      ],
    }),
    s('vacuna', 'noun', {
      definition: 'medicina que evita una enfermedad antes de tenerla',
      definitionPt: 'remédio que evita uma doença antes de tê-la',
      translationPt: 'vacina', english: 'vaccine', gender: 'f', topics: ['health'],
      examples: [
        x('La ____ no duele nada.', 'vacuna', 'A vacina não dói nada.'),
        x('¿Tienes todas las ____?', 'vacunas', 'Você tem todas as vacinas?'),
        x('Para entrar piden la ____ de la fiebre amarilla.', 'vacuna', 'Para entrar pedem a vacina da febre amarela.'),
      ],
    }),
    s('infección', 'noun', {
      definition: 'enfermedad por un bicho muy pequeño que entra en el cuerpo',
      definitionPt: 'doença por um bichinho muito pequeno que entra no corpo',
      translationPt: 'infecção', english: 'infection', gender: 'f', topics: ['health'],
      examples: [
        x('Tiene una ____ en el oído.', 'infección', 'Está com uma infecção no ouvido.'),
        x('La herida se limpia para evitar ____.', 'infecciones', 'A ferida é limpa para evitar infecções.'),
        x('La ____ ya pasó.', 'infección', 'A infecção já passou.', 'pp'),
      ],
    }),
    s('accidente', 'noun', {
      definition: 'algo malo que pasa sin querer, como un choque',
      definitionPt: 'algo ruim que acontece sem querer, como uma batida',
      translationPt: 'acidente', english: 'accident', gender: 'm', topics: ['health', 'transport'],
      examples: [
        x('Tuvo un ____ con la moto.', 'accidente', 'Teve um acidente com a moto.', 'pp'),
        x('Los ____ ocurren en casa.', 'accidentes', 'Os acidentes acontecem em casa.'),
        x('Fue un ____, perdóname.', 'accidente', 'Foi um acidente, me perdoe.', 'pp'),
      ],
    }),
    s('tos', 'noun', {
      definition: 'ruido que hace la garganta cuando estamos resfriados',
      definitionPt: 'barulho que a garganta faz quando estamos resfriados',
      translationPt: 'tosse', english: 'cough', gender: 'f', topics: ['health'],
      examples: [
        x('Tengo mucha ____ por la noche.', 'tos', 'Tenho muita tosse à noite.'),
        x('Esa ____ no me gusta nada.', 'tos', 'Não gosto nada dessa tosse.'),
        x('Toma miel para la ____.', 'tos', 'Tome mel para a tosse.', 'i'),
      ],
    }),
    s('gripe', 'noun', {
      definition: 'enfermedad común con dolor de cuerpo y temperatura alta',
      definitionPt: 'doença comum com dor no corpo e temperatura alta',
      translationPt: 'gripe', english: 'flu', gender: 'f', topics: ['health'],
      examples: [
        x('Estoy en cama con ____.', 'gripe', 'Estou de cama com gripe.'),
        x('La ____ llega con las lluvias.', 'gripe', 'A gripe chega com as chuvas.'),
        x('Tuvo dos ____ este año.', 'gripes', 'Teve duas gripes este ano.', 'pp'),
      ],
    }),
    s('garganta', 'noun', {
      definition: 'parte de dentro del cuello, por donde pasa la comida',
      definitionPt: 'parte de dentro do pescoço, por onde passa a comida',
      translationPt: 'garganta', english: 'throat', gender: 'f', topics: ['health'],
      examples: [
        x('Me duele la ____.', 'garganta', 'Estou com dor de garganta.'),
        x('Tiene la ____ roja.', 'garganta', 'Está com a garganta vermelha.'),
        x('Las ____ secas piden agua.', 'gargantas', 'As gargantas secas pedem água.'),
      ],
    }),
    s('estómago', 'noun', {
      definition: 'parte del cuerpo donde llega la comida',
      definitionPt: 'parte do corpo aonde a comida chega',
      translationPt: 'estômago', english: 'stomach', gender: 'm', topics: ['health'],
      examples: [
        x('Tengo el ____ vacío.', 'estómago', 'Estou com o estômago vazio.'),
        x('El pescado me cayó mal al ____.', 'estómago', 'O peixe me fez mal ao estômago.', 'pp'),
        x('Las vacas tienen cuatro ____.', 'estómagos', 'As vacas têm quatro estômagos.'),
      ],
    }),
    s('pecho', 'noun', {
      definition: 'parte del cuerpo entre el cuello y el estómago',
      definitionPt: 'parte do corpo entre o pescoço e o estômago',
      translationPt: 'peito', english: 'chest', gender: 'm', topics: ['health'],
      examples: [
        x('Siente un dolor en el ____.', 'pecho', 'Sente uma dor no peito.'),
        x('El bebé duerme en mi ____.', 'pecho', 'O bebê dorme no meu peito.'),
        x('Lleva una cruz tatuada en el ____.', 'pecho', 'Tem uma cruz tatuada no peito.'),
      ],
    }),
    s('músculo', 'noun', {
      definition: 'parte del cuerpo que nos permite movernos',
      definitionPt: 'parte do corpo que nos permite mexer',
      translationPt: 'músculo', english: 'muscle', gender: 'm', topics: ['health'],
      examples: [
        x('Me duelen todos los ____.', 'músculos', 'Todos os meus músculos doem.'),
        x('El corazón es un ____.', 'músculo', 'O coração é um músculo.'),
        x('Se rompió un ____ al correr.', 'músculo', 'Rompeu um músculo ao correr.', 'pp'),
      ],
    }),
    s('pulmón', 'noun', {
      definition: 'parte del cuerpo con la que respiramos',
      definitionPt: 'parte do corpo com a qual respiramos',
      translationPt: 'pulmão', english: 'lung', gender: 'm', topics: ['health'],
      examples: [
        x('El humo daña los ____.', 'pulmones', 'A fumaça faz mal aos pulmões.'),
        x('Tiene agua en un ____.', 'pulmón', 'Está com água em um pulmão.'),
        x('Gritó con toda la fuerza de sus ____.', 'pulmones', 'Gritou com toda a força dos pulmões.', 'pp'),
      ],
    }),
    s('hígado', 'noun', {
      definition: 'parte del cuerpo que limpia la sangre',
      definitionPt: 'parte do corpo que limpa o sangue',
      translationPt: 'fígado', english: 'liver', gender: 'm', topics: ['health'],
      examples: [
        x('El alcohol daña el ____.', 'hígado', 'O álcool faz mal ao fígado.'),
        x('Odio el ____ con cebolla.', 'hígado', 'Odeio fígado com cebola.'),
        x('Estudian los ____ de los peces.', 'hígados', 'Estudam os fígados dos peixes.'),
      ],
    }),
    s('cerebro', 'noun', {
      definition: 'parte del cuerpo con la que pensamos',
      definitionPt: 'parte do corpo com a qual pensamos',
      translationPt: 'cérebro', english: 'brain', gender: 'm', topics: ['health'],
      examples: [
        x('El ____ también descansa.', 'cerebro', 'O cérebro também descansa.'),
        x('Aprender idiomas cuida el ____.', 'cerebro', 'Aprender idiomas cuida do cérebro.'),
        x('Los ____ jóvenes aprenden rápido.', 'cerebros', 'Os cérebros jovens aprendem rápido.'),
      ],
    }),
    s('nervio', 'noun', {
      definition: 'parte del cuerpo que lleva las sensaciones; en plural, estado de preocupación',
      definitionPt: 'parte do corpo que leva as sensações; no plural, estado de preocupação',
      translationPt: 'nervo; nervosismo', english: 'nerve', gender: 'm', topics: ['health', 'feelings'],
      examples: [
        x('El dolor viene de un ____.', 'nervio', 'A dor vem de um nervo.'),
        x('No dormí por los ____.', 'nervios', 'Não dormi por causa do nervosismo.', 'pp'),
        x('Me pone de los ____.', 'nervios', 'Isso me dá nos nervos.'),
      ],
    }),
    s('vena', 'noun', {
      definition: 'tubo del cuerpo por donde va la sangre',
      definitionPt: 'tubo do corpo por onde vai o sangue',
      translationPt: 'veia', english: 'vein', gender: 'f', topics: ['health'],
      examples: [
        x('No le encuentran la ____.', 'vena', 'Não encontram a veia dele.'),
        x('Se le marcan las ____ del brazo.', 'venas', 'As veias do braço dele aparecem.'),
        x('Lleva la música en las ____.', 'venas', 'Tem a música nas veias.'),
      ],
    }),
    s('uña', 'noun', {
      definition: 'parte dura al final de cada dedo',
      definitionPt: 'parte dura no fim de cada dedo',
      translationPt: 'unha', english: 'nail', gender: 'f', topics: ['health'],
      examples: [
        x('Se me rompió una ____.', 'uña', 'Quebrei uma unha.', 'pp'),
        x('Se come las ____ cuando espera.', 'uñas', 'Rói as unhas quando espera.'),
        x('La rana es más pequeña que una ____.', 'uña', 'A rã é menor que uma unha.'),
      ],
    }),
    s('labio', 'noun', {
      definition: 'cada parte roja de la boca',
      definitionPt: 'cada parte vermelha da boca',
      translationPt: 'lábio', english: 'lip', gender: 'm', topics: ['health'],
      examples: [
        x('Tengo los ____ secos por el sol.', 'labios', 'Estou com os lábios secos do sol.'),
        x('Se mordió el ____.', 'labio', 'Mordeu o lábio.', 'pp'),
        x('Le tiembla el ____ cuando miente.', 'labio', 'O lábio dele treme quando mente.'),
      ],
    }),
    s('lengua', 'noun', {
      definition: 'parte de la boca con la que sentimos el sabor; también, idioma',
      definitionPt: 'parte da boca com que sentimos o sabor; também, idioma',
      translationPt: 'língua', english: 'tongue; language', gender: 'f', topics: ['health', 'communication'],
      examples: [
        x('Saque la ____, por favor.', 'lengua', 'Mostre a língua, por favor.', 'i'),
        x('Me quemé la ____ con el café.', 'lengua', 'Queimei a língua com o café.', 'pp'),
        x('En Panamá se hablan siete ____ indígenas.', 'lenguas', 'No Panamá se falam sete línguas indígenas.'),
      ],
    }),
    s('tratamiento', 'noun', {
      definition: 'lo que hacen los médicos para curar',
      definitionPt: 'o que os médicos fazem para curar',
      translationPt: 'tratamento', english: 'treatment', gender: 'm', topics: ['health'],
      examples: [
        x('El ____ dura un mes.', 'tratamiento', 'O tratamento dura um mês.'),
        x('Dejó el ____ a la mitad.', 'tratamiento', 'Largou o tratamento pela metade.', 'pp'),
        x('Hay ____ naturales.', 'tratamientos', 'Há tratamentos naturais.'),
      ],
    }),
    s('dosis', 'noun', {
      definition: 'cantidad de medicina que se toma de una vez',
      definitionPt: 'quantidade de remédio que se toma de uma vez',
      translationPt: 'dose', english: 'dose', gender: 'f', topics: ['health'],
      examples: [
        x('La ____ depende del peso.', 'dosis', 'A dose depende do peso.'),
        x('Falta la segunda ____ de la vacuna.', 'dosis', 'Falta a segunda dose da vacina.'),
        x('Me dio una ____ doble.', 'dosis', 'Ele me deu uma dose dupla.', 'pp'),
      ],
    }),
    s('embarazo', 'noun', {
      definition: 'tiempo en que una mujer espera un bebé',
      definitionPt: 'tempo em que uma mulher espera um bebê',
      translationPt: 'gravidez', english: 'pregnancy', gender: 'm', topics: ['health'],
      examples: [
        x('El ____ dura nueve meses.', 'embarazo', 'A gravidez dura nove meses.'),
        x('Tuvo dos ____ tranquilos.', 'embarazos', 'Teve duas gestações tranquilas.', 'pp'),
        x('Anunciaron el ____ en la cena.', 'embarazo', 'Anunciaram a gravidez no jantar.', 'pp'),
      ],
      note: 'Falso amigo: embarazo não é "embaraço" (vergüenza).',
    }),
    s('dieta', 'noun', {
      definition: 'lo que come una persona cada día; también, plan para bajar de peso',
      definitionPt: 'o que uma pessoa come todo dia; também, plano para perder peso',
      translationPt: 'dieta', english: 'diet', gender: 'f', topics: ['health', 'food'],
      examples: [
        x('El médico me puso a ____.', 'dieta', 'O médico me pôs de dieta.', 'pp'),
        x('La ____ de la isla es pescado y coco.', 'dieta', 'A dieta da ilha é peixe e coco.'),
        x('Las ____ rápidas no funcionan.', 'dietas', 'As dietas rápidas não funcionam.'),
      ],
    }),
    s('droga', 'noun', {
      definition: 'sustancia que cambia la mente y crea dependencia',
      definitionPt: 'substância que altera a mente e cria dependência',
      translationPt: 'droga', english: 'drug', gender: 'f', topics: ['health'],
      examples: [
        x('Las ____ le quitaron todo.', 'drogas', 'As drogas tiraram tudo dele.', 'pp'),
        x('Dejó la ____ hace años.', 'droga', 'Largou a droga há anos.', 'pp'),
        x('La policía buscaba ____ en el barco.', 'drogas', 'A polícia procurava drogas no barco.', 'im'),
      ],
      note: '"Que droga!" (irritação) é ¡qué lata! ou ¡qué fastidio!',
    }),
    s('rostro', 'noun', {
      definition: 'cara',
      definitionPt: 'cara',
      translationPt: 'rosto', english: 'face', gender: 'm', topics: ['health'],
      synonyms: { cara: 'rosto' },
      examples: [
        x('Tiene el ____ quemado por el sol.', 'rostro', 'Está com o rosto queimado de sol.'),
        x('No recuerdo su ____.', 'rostro', 'Não me lembro do rosto dele.'),
        x('Vi ____ cansados en la sala.', 'rostros', 'Vi rostos cansados na sala.', 'pp'),
      ],
      note: 'No dia a dia se diz cara. Falso amigo: rostro é só "rosto"; roto é "quebrado".',
    }),
    s('sangrar', 'verb', {
      definition: 'perder sangre',
      definitionPt: 'perder sangue',
      translationPt: 'sangrar', english: 'to bleed', topics: ['health'],
      examples: [
        x('Te ____ la nariz.', 'sangra', 'Seu nariz está sangrando.'),
        x('La herida ____ poco.', 'sangró', 'A ferida sangrou pouco.', 'pp'),
        x('Me ____ los dientes al cepillarme.', 'sangran', 'Meus dentes sangram quando escovo.'),
      ],
    }),
    s('vomitar', 'verb', {
      definition: 'echar la comida por la boca',
      definitionPt: 'pôr a comida para fora pela boca',
      translationPt: 'vomitar', english: 'to vomit', topics: ['health'],
      examples: [
        x('El niño ____ en el bote.', 'vomitó', 'O menino vomitou no barco.', 'pp'),
        x('Tengo ganas de ____.', 'vomitar', 'Estou com vontade de vomitar.', 'inf'),
        x('Los turistas ____ cuando hay olas.', 'vomitan', 'Os turistas vomitam quando tem ondas.'),
      ],
    }),
    s('operar', 'verb', {
      definition: 'abrir el cuerpo para curar; también, hacer funcionar una máquina',
      definitionPt: 'abrir o corpo para curar; também, fazer uma máquina funcionar',
      translationPt: 'operar', english: 'to operate', topics: ['health', 'work'],
      examples: [
        x('Me ____ de la rodilla.', 'operaron', 'Fui operado do joelho.', 'pp'),
        x('El doctor ____ los martes.', 'opera', 'O médico opera às terças.'),
        x('Es difícil ____ esta grúa.', 'operar', 'É difícil operar este guindaste.', 'inf'),
      ],
    }),
    s('sudar', 'verb', {
      definition: 'echar agua por la piel por el calor',
      definitionPt: 'soltar água pela pele por causa do calor',
      translationPt: 'suar', english: 'to sweat', topics: ['health'],
      examples: [
        x('Aquí uno ____ sin moverse.', 'suda', 'Aqui a gente sua sem se mexer.'),
        x('____ toda la noche con la fiebre.', 'Sudé', 'Suei a noite toda com a febre.', 'pp'),
        x('Me ____ las manos en el dentista.', 'sudan', 'Minhas mãos suam no dentista.'),
      ],
    }),
    s('desmayarse', 'verb', {
      definition: 'perder el conocimiento un momento',
      definitionPt: 'perder os sentidos por um momento',
      translationPt: 'desmaiar', english: 'to faint', topics: ['health'],
      examples: [
        x('Se ____ al ver la aguja.', 'desmayó', 'Desmaiou ao ver a agulha.', 'pp'),
        x('Me ____ si veo sangre.', 'desmayo', 'Eu desmaio se vejo sangue.'),
        x('Casi nos ____ de calor.', 'desmayamos', 'Quase desmaiamos de calor.'),
      ],
    }),
    s('picar', 'verb', {
      definition: 'morder un insecto; también, dar ganas de rascarse; cortar en trozos pequeños',
      definitionPt: 'um inseto morder; também, dar vontade de se coçar; cortar em pedaços pequenos',
      translationPt: 'picar; coçar', english: 'to sting; to itch; to chop', topics: ['health', 'animals', 'food'],
      examples: [
        x('Me ____ una medusa.', 'picó', 'Uma água-viva me queimou.', 'pp'),
        x('Me ____ la espalda.', 'pica', 'Minhas costas estão coçando.'),
        x('Los mosquitos ____ al atardecer.', 'pican', 'Os mosquitos picam ao entardecer.'),
      ],
      note: 'Pimenta que arde também pica: esta salsa pica mucho.',
    }),
    s('aliviar', 'verb', {
      definition: 'hacer que algo duela o moleste menos',
      definitionPt: 'fazer algo doer ou incomodar menos',
      translationPt: 'aliviar', english: 'to relieve', topics: ['health'],
      examples: [
        x('Esta crema ____ la picadura.', 'alivia', 'Este creme alivia a picada.'),
        x('El hielo me ____ el dolor.', 'alivió', 'O gelo aliviou a minha dor.', 'pp'),
        x('Hablar contigo me ____.', 'alivia', 'Conversar com você me alivia.'),
      ],
    }),
    s('marearse', 'verb', {
      definition: 'sentir que todo se mueve, por ejemplo en un barco',
      definitionPt: 'sentir que tudo se mexe, por exemplo em um barco',
      translationPt: 'ficar enjoado, ficar tonto', english: 'to get dizzy, to get seasick', topics: ['health'],
      examples: [
        x('Me ____ en los barcos.', 'mareo', 'Eu fico enjoado em barcos.'),
        x('¿Te ____ en las curvas?', 'mareaste', 'Você ficou enjoado nas curvas?', 'pp'),
        x('Mi hija no se ____ nunca.', 'marea', 'Minha filha nunca fica enjoada.'),
      ],
    }),
    s('recuperar', 'verb', {
      definition: 'volver a tener algo; con se, ponerse bien otra vez',
      definitionPt: 'voltar a ter algo; com se, ficar bem de novo',
      translationPt: 'recuperar', english: 'to recover', topics: ['health', 'actions'],
      examples: [
        x('Ya ____ las fuerzas.', 'recuperé', 'Já recuperei as forças.', 'pp'),
        x('El paciente se ____ en casa.', 'recupera', 'O paciente se recupera em casa.'),
        x('Quiere ____ su dinero.', 'recuperar', 'Quer recuperar o dinheiro dele.', 'inf'),
      ],
    }),
    s('lastimar', 'verb', {
      definition: 'hacer daño al cuerpo',
      definitionPt: 'machucar o corpo',
      translationPt: 'machucar', english: 'to hurt', topics: ['health'],
      examples: [
        x('Me ____ el pie con un coral.', 'lastimé', 'Machuquei o pé em um coral.', 'pp'),
        x('Estos zapatos me ____.', 'lastiman', 'Estes sapatos me machucam.'),
        x('No te ____ con ese cuchillo.', 'lastimes', 'Não se machuque com essa faca.', 's'),
      ],
      note: 'Falso amigo: lastimar é "machucar"; lamentar é "lamentar". Que lástima = que pena.',
    }),
    s('alérgico', 'adjective', {
      definition: 'que se pone mal con una comida, un animal o una medicina',
      definitionPt: 'que passa mal com uma comida, um animal ou um remédio',
      translationPt: 'alérgico', english: 'allergic', topics: ['health'],
      examples: [
        x('Soy ____ a los mariscos.', 'alérgico', 'Sou alérgico a frutos do mar.'),
        x('Mi hija es ____ al polvo.', 'alérgica', 'Minha filha é alérgica a pó.'),
        x('¿Hay pacientes ____ a este producto?', 'alérgicos', 'Há pacientes alérgicos a este produto?'),
      ],
    }),
    s('embarazada', 'adjective', {
      definition: 'que va a tener un bebé',
      definitionPt: 'que vai ter um bebê',
      translationPt: 'grávida', english: 'pregnant', topics: ['health'],
      examples: [
        x('Mi hermana está ____ de gemelos.', 'embarazada', 'Minha irmã está grávida de gêmeos.', 'p', { wrong: ['enferma', 'cansada', 'casada'] }),
        x('Las mujeres ____ no hacen fila.', 'embarazadas', 'As mulheres grávidas não pegam fila.', 'p', { wrong: ['cansadas', 'casadas', 'solas'] }),
        x('¿Estás ____? ¡Felicidades!', 'embarazada', 'Você está grávida? Parabéns!', 'p', { wrong: ['celosa', 'casada', 'sana'] }),
      ],
      note: 'Falso amigo clássico: embarazada = grávida. Envergonhada é avergonzada.',
    }),
    s('saludable', 'adjective', {
      definition: 'bueno para el cuerpo',
      definitionPt: 'bom para o corpo',
      translationPt: 'saudável', english: 'healthy', topics: ['health', 'food'],
      synonyms: { sano: 'saudável' },
      examples: [
        x('El coco es muy ____.', 'saludable', 'O coco é muito saudável.'),
        x('Tiene hábitos ____.', 'saludables', 'Tem hábitos saudáveis.'),
        x('Busco una cena ____.', 'saludable', 'Procuro um jantar saudável.'),
      ],
    }),
    s('pálido', 'adjective', {
      definition: 'con la cara sin color',
      definitionPt: 'com o rosto sem cor',
      translationPt: 'pálido', english: 'pale', topics: ['health'],
      examples: [
        x('Estás ____, siéntate.', 'pálido', 'Você está pálido, sente-se.'),
        x('La enferma está muy ____.', 'pálida', 'A doente está muito pálida.'),
        x('Volvieron del bote ____.', 'pálidos', 'Voltaram do barco pálidos.', 'pp'),
      ],
    }),
    s('agudo', 'adjective', {
      definition: 'muy fuerte y de repente (un dolor); también, alto (un sonido)',
      definitionPt: 'muito forte e de repente (uma dor); também, alto (um som)',
      translationPt: 'agudo', english: 'sharp, acute; high-pitched', topics: ['health'],
      examples: [
        x('Siente un dolor ____ en el oído.', 'agudo', 'Sente uma dor aguda no ouvido.'),
        x('La rana tiene un canto ____.', 'agudo', 'A rã tem um canto agudo.'),
        x('Su voz es muy ____.', 'aguda', 'A voz dela é muito aguda.'),
      ],
    }),
    s('mental', 'adjective', {
      definition: 'de la mente',
      definitionPt: 'da mente',
      translationPt: 'mental', english: 'mental', topics: ['health'],
      examples: [
        x('La salud ____ importa.', 'mental', 'A saúde mental importa.'),
        x('Haz un mapa ____.', 'mental', 'Faça um mapa mental.', 'i'),
        x('Son juegos ____.', 'mentales', 'São jogos mentais.'),
      ],
    }),
  ],
  ...bocasDelToroTalk,
}
