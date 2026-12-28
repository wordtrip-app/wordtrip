import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'

// City 9: Salto. The hot springs: the body, health, rest and the verbs of a day (reflexive verbs
// included).

const s = spanishSense('A1')

export const phase09: Phase = {
  id: 'es:a1:09',
  number: 9,
  cefr: 'A1',
  city: 'Salto',
  region: 'Uruguai',
  arrival: 'Mais um rio atravessado, e agora é o Uruguai. Nas termas de Salto o motorhome descansa e você também: hoje é dia de cuidar do corpo, da cabeça aos pés.',
  senses: [
    s('descansar', 'verb', {
      definition: 'no hacer nada para tener energía otra vez',
      definitionPt: 'não fazer nada para ter energia outra vez',
      translationPt: 'descansar', english: 'to rest', topics: ['health'],
      antonym: ['trabajar', 'trabalhar'],
      examples: [
        x('Los domingos yo ____ en el jardín.', 'descanso', 'Aos domingos eu descanso no jardim.'),
        x('El médico dice que debes ____.', 'descansar', 'O médico diz que você deve descansar.', 'inf'),
        x('Los viajeros ____ en el agua caliente.', 'descansan', 'Os viajantes descansam na água quente.'),
      ],
    }),
    s('despertarse', 'verb', {
      definition: 'dejar de dormir',
      definitionPt: 'parar de dormir',
      translationPt: 'acordar', english: 'to wake up', topics: ['health', 'home'],
      antonym: ['dormirse', 'adormecer'],
      examples: [
        x('Yo me ____ con el canto del gallo.', 'despierto', 'Eu acordo com o canto do galo.'),
        x('Mi bebé se ____ tres veces por noche.', 'despierta', 'Meu bebê acorda três vezes por noite.'),
        x('¿A qué hora te ____ tú?', 'despiertas', 'A que horas você acorda?'),
      ],
    }),
    s('levantarse', 'verb', {
      definition: 'salir de la cama o de la silla',
      definitionPt: 'sair da cama ou da cadeira',
      translationPt: 'levantar-se', english: 'to get up', topics: ['home', 'actions'],
      antonym: ['acostarse', 'deitar-se'],
      examples: [
        x('Yo me ____ a las seis y media.', 'levanto', 'Eu me levanto às seis e meia.'),
        x('Mi abuela se ____ antes que el sol.', 'levanta', 'Minha avó se levanta antes do sol.'),
        x('Los alumnos se ____ cuando entra la directora.', 'levantan', 'Os alunos se levantam quando entra a diretora.'),
      ],
    }),
    s('acostarse', 'verb', {
      definition: 'ir a la cama',
      definitionPt: 'ir para a cama',
      translationPt: 'deitar-se', english: 'to go to bed', topics: ['home', 'health'],
      antonym: ['levantarse', 'levantar-se'],
      examples: [
        x('Mis hijos se ____ a las nueve.', 'acuestan', 'Meus filhos se deitam às nove.'),
        x('Yo me ____ tarde los viernes.', 'acuesto', 'Eu me deito tarde às sextas.'),
        x('El perro se ____ a mis pies.', 'acuesta', 'O cachorro se deita aos meus pés.'),
      ],
    }),
    s('lavar', 'verb', {
      definition: 'quitar la suciedad con agua',
      definitionPt: 'tirar a sujeira com água',
      translationPt: 'lavar', english: 'to wash', topics: ['home'],
      examples: [
        x('Yo ____ los platos y tú los secas.', 'lavo', 'Eu lavo os pratos e você os seca.'),
        x('Mi vecino ____ el coche los domingos.', 'lava', 'Meu vizinho lava o carro aos domingos.'),
        x('____ la fruta antes de comerla.', 'Lava', 'Lave a fruta antes de comê-la.', 'i'),
      ],
    }),
    s('doler', 'verb', {
      definition: 'sentir una molestia fuerte en una parte del cuerpo',
      definitionPt: 'sentir um incômodo forte em uma parte do corpo',
      translationPt: 'doer', english: 'to hurt', topics: ['health'],
      examples: [
        x('Me ____ la cabeza.', 'duele', 'Estou com dor de cabeça.'),
        x('¿Te ____ los pies de tanto caminar?', 'duelen', 'Seus pés doem de tanto andar?'),
        x('Esta inyección no va a ____.', 'doler', 'Esta injeção não vai doer.', 'inf'),
      ],
    }),
    s('respirar', 'verb', {
      definition: 'tomar aire y soltarlo',
      definitionPt: 'puxar o ar e soltá-lo',
      translationPt: 'respirar', english: 'to breathe', topics: ['health'],
      examples: [
        x('En la montaña yo ____ mejor.', 'respiro', 'Na montanha eu respiro melhor.'),
        x('Los peces ____ bajo el agua.', 'respiran', 'Os peixes respiram embaixo da água.'),
        x('____ hondo y cuenta hasta tres.', 'Respira', 'Respire fundo e conte até três.', 'i'),
      ],
    }),
    s('nadar', 'verb', {
      definition: 'moverse en el agua con los brazos y las piernas',
      definitionPt: 'mover-se na água com os braços e as pernas',
      translationPt: 'nadar', english: 'to swim', topics: ['sports'],
      examples: [
        x('Mi prima ____ como un delfín.', 'nada', 'Minha prima nada como um golfinho.'),
        x('Yo no sé ____.', 'nadar', 'Eu não sei nadar.', 'inf'),
        x('Los patos ____ en el lago.', 'nadan', 'Os patos nadam no lago.'),
      ],
    }),
    s('cuidar', 'verb', {
      definition: 'dar atención a alguien para que esté bien',
      definitionPt: 'dar atenção a alguém para que esteja bem',
      translationPt: 'cuidar', english: 'to take care of', topics: ['health', 'people'],
      examples: [
        x('La enfermera ____ a mi padre.', 'cuida', 'A enfermeira cuida do meu pai.'),
        x('Yo ____ las plantas de mi vecina.', 'cuido', 'Eu cuido das plantas da minha vizinha.'),
        x('Ellos ____ de sus nietos por la tarde.', 'cuidan', 'Eles cuidam dos netos à tarde.'),
      ],
    }),
    s('mejorar', 'verb', {
      definition: 'estar o hacer algo cada vez más bien',
      definitionPt: 'ficar ou tornar algo cada vez melhor',
      translationPt: 'melhorar', english: 'to improve, to get better', topics: ['health'],
      antonym: ['empeorar', 'piorar'],
      examples: [
        x('El tiempo ____ mañana.', 'mejora', 'O tempo melhora amanhã.'),
        x('Tu español ____ cada semana.', 'mejora', 'Seu espanhol melhora a cada semana.'),
        x('Yo ____ mi salud con el ejercicio.', 'mejoro', 'Eu melhoro a minha saúde com o exercício.'),
      ],
    }),
    s('curar', 'verb', {
      definition: 'hacer que un enfermo esté bien otra vez',
      definitionPt: 'fazer um doente ficar bem outra vez',
      translationPt: 'curar', english: 'to cure, to heal', topics: ['health'],
      examples: [
        x('Esta crema ____ las quemaduras.', 'cura', 'Este creme cura as queimaduras.'),
        x('Los médicos ____ a la gente.', 'curan', 'Os médicos curam as pessoas.'),
        x('El amor no lo ____ todo.', 'cura', 'O amor não cura tudo.'),
      ],
    }),
    s('caminar', 'verb', {
      definition: 'moverse a pie',
      definitionPt: 'mover-se a pé',
      translationPt: 'caminhar, andar', english: 'to walk', topics: ['health', 'actions'],
      synonyms: { andar: 'andar' }, antonym: ['correr', 'correr'],
      examples: [
        x('Yo ____ una hora por la playa.', 'camino', 'Eu caminho uma hora pela praia.'),
        x('Mis suegros ____ de la mano.', 'caminan', 'Meus sogros andam de mãos dadas.'),
        x('Prefiero ____ que ir en coche.', 'caminar', 'Prefiro caminhar a ir de carro.', 'inf'),
      ],
    }),
    s('contigo', 'pronoun', {
      definition: 'en compañía de la persona con quien hablo',
      definitionPt: 'na companhia da pessoa com quem falo',
      translationPt: 'com você, contigo', english: 'with you', topics: ['people'],
      antonym: ['conmigo', 'comigo'],
      examples: [
        x('Quiero ir ____, amor.', 'contigo', 'Quero ir com você, amor.', 'p', { wrong: ['tuyo', 'tú', 'conmigo'] }),
        x('Papá está enojado ____, Luisito.', 'contigo', 'O papai está bravo com você, Luisito.', 'p', { wrong: ['tú', 'ti', 'tuyo'] }),
        x('¿Puedo hablar ____ un momento?', 'contigo', 'Posso falar com você um momento?', 'p', { wrong: ['tú', 'tuyo', 'ti'] }),
      ],
    }),
    s('encima', 'adverb', {
      definition: 'en la parte de arriba de algo',
      definitionPt: 'na parte de cima de algo',
      translationPt: 'em cima', english: 'on top', topics: ['places'],
      antonym: ['debajo', 'embaixo'],
      examples: [
        x('La toalla está ____ de la silla.', 'encima', 'A toalha está em cima da cadeira.'),
        x('Pon la maleta ____ del armario.', 'encima', 'Ponha a mala em cima do armário.'),
        x('El gato duerme ____ de mí.', 'encima', 'O gato dorme em cima de mim.'),
      ],
    }),
    s('debajo', 'adverb', {
      definition: 'en la parte inferior de algo',
      definitionPt: 'na parte inferior de algo',
      translationPt: 'embaixo', english: 'under, underneath', topics: ['places'],
      antonym: ['encima', 'em cima'],
      examples: [
        x('Mis zapatillas están ____ de la cama.', 'debajo', 'Meus chinelos estão embaixo da cama.'),
        x('Comemos ____ de un árbol.', 'debajo', 'Almoçamos embaixo de uma árvore.'),
        x('¿Qué hay ____ de esa piedra?', 'debajo', 'O que tem embaixo dessa pedra?'),
      ],
    }),
    s('enseguida', 'adverb', {
      definition: 'en muy poco tiempo, sin esperar',
      definitionPt: 'em muito pouco tempo, sem esperar',
      translationPt: 'já, imediatamente', english: 'right away', topics: ['time'],
      synonyms: { inmediatamente: 'imediatamente' },
      examples: [
        x('____ le traigo la cuenta.', 'Enseguida', 'Já lhe trago a conta.'),
        x('El médico viene ____.', 'enseguida', 'O médico já vem.'),
        x('Se acuesta y ____ se duerme.', 'enseguida', 'Deita-se e dorme na mesma hora.'),
      ],
    }),
    s('apenas', 'adverb', {
      definition: 'casi no',
      definitionPt: 'quase não',
      translationPt: 'mal, quase não', english: 'hardly, barely', topics: ['descriptions'],
      examples: [
        x('Es tan tímido que ____ habla.', 'apenas', 'É tão tímido que quase não fala.'),
        x('Anoche ____ dormí dos horas.', 'apenas', 'Ontem à noite mal dormi duas horas.', 'pp'),
        x('Con esta niebla ____ se ve el camino.', 'apenas', 'Com esta neblina mal se vê o caminho.'),
      ],
    }),
    s('adelante', 'adverb', {
      definition: 'hacia el frente',
      definitionPt: 'para a frente',
      translationPt: 'adiante, em frente', english: 'forward, ahead', topics: ['places'],
      antonym: ['atrás', 'atrás'],
      examples: [
        x('Un paso ____, por favor.', 'adelante', 'Um passo à frente, por favor.'),
        x('Siga ____ hasta el semáforo.', 'adelante', 'Siga em frente até o semáforo.'),
        x('Más ____ hay una gasolinera.', 'adelante', 'Mais adiante tem um posto de gasolina.'),
      ],
    }),
    s('enfermo', 'adjective', {
      definition: 'que no tiene buena salud',
      definitionPt: 'que não está com boa saúde',
      translationPt: 'doente', english: 'sick', topics: ['health'],
      antonym: ['sano', 'saudável'],
      examples: [
        x('Mi hijo está ____ y no va a la escuela.', 'enfermo', 'Meu filho está doente e não vai à escola.'),
        x('La abuela está ____ del corazón.', 'enferma', 'A vovó está doente do coração.'),
        x('Hay muchos niños ____ este invierno.', 'enfermos', 'Tem muitas crianças doentes neste inverno.'),
      ],
    }),
    s('sano', 'adjective', {
      definition: 'que tiene buena salud, o que es bueno para ella',
      definitionPt: 'que tem boa saúde, ou que é bom para ela',
      translationPt: 'saudável', english: 'healthy', topics: ['health', 'food'],
      antonym: ['enfermo', 'doente'],
      examples: [
        x('Lleva una vida muy ____.', 'sana', 'Leva uma vida muito saudável.'),
        x('Mi abuelo tiene noventa años y está ____.', 'sano', 'Meu avô tem noventa anos e está saudável.'),
        x('Compramos alimentos ____.', 'sanos', 'Compramos alimentos saudáveis.'),
      ],
    }),
    s('cansado', 'adjective', {
      definition: 'que necesita dormir o parar',
      definitionPt: 'que precisa dormir ou parar',
      translationPt: 'cansado', english: 'tired', topics: ['health', 'feelings'],
      examples: [
        x('Después del viaje estoy muy ____.', 'cansado', 'Depois da viagem estou muito cansado.'),
        x('Mis piernas están ____.', 'cansadas', 'Minhas pernas estão cansadas.'),
        x('Pareces ____, mamá.', 'cansada', 'Você parece cansada, mamãe.'),
      ],
    }),
    s('tranquilo', 'adjective', {
      definition: 'sin ruido ni nervios',
      definitionPt: 'sem barulho nem nervosismo',
      translationPt: 'tranquilo', english: 'calm, quiet', topics: ['feelings', 'places'],
      antonym: ['nervioso', 'nervoso'],
      examples: [
        x('Es un hotel ____ junto al río.', 'tranquilo', 'É um hotel tranquilo ao lado do rio.'),
        x('Las tardes aquí son muy ____.', 'tranquilas', 'As tardes aqui são muito tranquilas.'),
        x('____, hombre, no pasa nada.', 'Tranquilo', 'Calma, rapaz, não foi nada.'),
      ],
    }),
    s('limpio', 'adjective', {
      definition: 'sin manchas ni polvo',
      definitionPt: 'sem manchas nem pó',
      translationPt: 'limpo', english: 'clean', topics: ['home'],
      antonym: ['sucio', 'sujo'],
      examples: [
        x('El agua de la piscina está ____.', 'limpia', 'A água da piscina está limpa.'),
        x('Ponte una camisa ____.', 'limpia', 'Vista uma camisa limpa.'),
        x('Los baños del camping están ____.', 'limpios', 'Os banheiros do camping estão limpos.'),
      ],
    }),
    s('sucio', 'adjective', {
      definition: 'con manchas o polvo',
      definitionPt: 'com manchas ou pó',
      translationPt: 'sujo', english: 'dirty', topics: ['home'],
      antonym: ['limpio', 'limpo'],
      examples: [
        x('Tienes la cara ____ de chocolate.', 'sucia', 'Você está com o rosto sujo de chocolate.'),
        x('El coche está muy ____.', 'sucio', 'O carro está muito sujo.'),
        x('Deja los zapatos ____ en la entrada.', 'sucios', 'Deixe os sapatos sujos na entrada.'),
      ],
    }),
    s('mojado', 'adjective', {
      definition: 'con agua por encima',
      definitionPt: 'com água por cima',
      translationPt: 'molhado', english: 'wet', topics: ['descriptions'],
      antonym: ['seco', 'seco'],
      examples: [
        x('Tengo el pelo ____.', 'mojado', 'Estou com o cabelo molhado.'),
        x('El suelo está ____, ten cuidado.', 'mojado', 'O chão está molhado, tenha cuidado.'),
        x('Hay dos toallas ____ en la cama.', 'mojadas', 'Tem duas toalhas molhadas na cama.'),
      ],
    }),
    s('seco', 'adjective', {
      definition: 'sin agua',
      definitionPt: 'sem água',
      translationPt: 'seco', english: 'dry', topics: ['descriptions'],
      antonym: ['mojado', 'molhado'],
      examples: [
        x('La ropa ya está ____.', 'seca', 'A roupa já está seca.'),
        x('Tengo la piel muy ____ en invierno.', 'seca', 'Fico com a pele muito seca no inverno.'),
        x('Es un clima ____, casi no llueve.', 'seco', 'É um clima seco, quase não chove.'),
      ],
    }),
    s('débil', 'adjective', {
      definition: 'que tiene poca fuerza',
      definitionPt: 'que tem pouca força',
      translationPt: 'fraco', english: 'weak', topics: ['health'],
      antonym: ['fuerte', 'forte'],
      examples: [
        x('Después de la gripe me siento ____.', 'débil', 'Depois da gripe eu me sinto fraco.'),
        x('La señal del teléfono es muy ____.', 'débil', 'O sinal do telefone é muito fraco.'),
        x('Tiene los huesos ____.', 'débiles', 'Tem os ossos fracos.'),
      ],
    }),
    s('grave', 'adjective', {
      definition: 'muy serio, con peligro',
      definitionPt: 'muito sério, com perigo',
      translationPt: 'grave', english: 'serious', topics: ['health'],
      examples: [
        x('No es una enfermedad ____.', 'grave', 'Não é uma doença grave.'),
        x('El accidente fue ____.', 'grave', 'O acidente foi grave.', 'pp'),
        x('Hay tres heridos ____.', 'graves', 'Há três feridos graves.'),
      ],
    }),
    s('salud', 'noun', {
      definition: 'estado del cuerpo cuando está bien',
      definitionPt: 'estado do corpo quando está bem',
      translationPt: 'saúde', english: 'health', gender: 'f', topics: ['health'],
      examples: [
        x('El deporte es bueno para la ____.', 'salud', 'O esporte é bom para a saúde.'),
        x('Mi abuela tiene buena ____.', 'salud', 'Minha avó tem boa saúde.'),
        x('Primero la ____, después el trabajo.', 'salud', 'Primeiro a saúde, depois o trabalho.'),
      ],
    }),
    s('médico', 'noun', {
      definition: 'persona que trata a los enfermos',
      definitionPt: 'pessoa que trata os doentes',
      translationPt: 'médico', english: 'doctor', gender: 'm', topics: ['health', 'work'],
      synonyms: { doctor: 'doutor' },
      examples: [
        x('El ____ me mira la garganta.', 'médico', 'O médico examina a minha garganta.'),
        x('Dos ____ trabajan de noche.', 'médicos', 'Dois médicos trabalham à noite.'),
        x('Necesito ver a un ____.', 'médico', 'Preciso ver um médico.'),
      ],
    }),
    s('hospital', 'noun', {
      definition: 'edificio donde cuidan a los enfermos',
      definitionPt: 'edifício onde cuidam dos doentes',
      translationPt: 'hospital', english: 'hospital', gender: 'm', topics: ['health', 'places'],
      examples: [
        x('La ambulancia va al ____.', 'hospital', 'A ambulância vai para o hospital.'),
        x('Mi prima nació en este ____.', 'hospital', 'Minha prima nasceu neste hospital.', 'pp'),
        x('Los ____ están llenos.', 'hospitales', 'Os hospitais estão cheios.'),
      ],
    }),
    s('enfermedad', 'noun', {
      definition: 'problema de salud',
      definitionPt: 'problema de saúde',
      translationPt: 'doença', english: 'illness, disease', gender: 'f', topics: ['health'],
      examples: [
        x('La gripe es una ____ común.', 'enfermedad', 'A gripe é uma doença comum.'),
        x('Las vacunas evitan muchas ____.', 'enfermedades', 'As vacinas evitam muitas doenças.'),
        x('Se curó de una ____ rara.', 'enfermedad', 'Ele se curou de uma doença rara.', 'pp'),
      ],
    }),
    s('medicina', 'noun', {
      definition: 'lo que tomamos para curarnos; también, la carrera de los médicos',
      definitionPt: 'o que tomamos para nos curar; também, o curso dos médicos',
      translationPt: 'remédio; medicina', english: 'medicine', gender: 'f', topics: ['health'],
      synonyms: { medicamento: 'medicamento' },
      examples: [
        x('Tomo la ____ después de comer.', 'medicina', 'Tomo o remédio depois de comer.'),
        x('Mi hermano estudia ____.', 'medicina', 'Meu irmão estuda medicina.'),
        x('Guarda las ____ lejos de los niños.', 'medicinas', 'Guarde os remédios longe das crianças.', 'i'),
      ],
    }),
    s('dolor', 'noun', {
      definition: 'sensación mala en una parte del cuerpo',
      definitionPt: 'sensação ruim em uma parte do corpo',
      translationPt: 'dor', english: 'pain', gender: 'm', topics: ['health'],
      examples: [
        x('Tengo ____ de espalda.', 'dolor', 'Estou com dor nas costas.'),
        x('El baño caliente quita los ____.', 'dolores', 'O banho quente tira as dores.'),
        x('¿Dónde siente el ____?', 'dolor', 'Onde o senhor sente a dor?'),
      ],
    }),
    s('sangre', 'noun', {
      definition: 'líquido rojo que corre por el cuerpo',
      definitionPt: 'líquido vermelho que corre pelo corpo',
      translationPt: 'sangue', english: 'blood', gender: 'f', topics: ['health'],
      examples: [
        x('Tienes ____ en la rodilla.', 'sangre', 'Você está com sangue no joelho.'),
        x('Mañana me sacan ____ para un análisis.', 'sangre', 'Amanhã tiram o meu sangue para um exame.'),
        x('La ____ lleva el oxígeno.', 'sangre', 'O sangue leva o oxigênio.'),
      ],
    }),
    s('brazo', 'noun', {
      definition: 'parte del cuerpo entre el hombro y la mano',
      definitionPt: 'parte do corpo entre o ombro e a mão',
      translationPt: 'braço', english: 'arm', gender: 'm', topics: ['health'],
      examples: [
        x('Me rompí el ____ jugando al fútbol.', 'brazo', 'Quebrei o braço jogando futebol.', 'pp'),
        x('Lleva al bebé en ____.', 'brazos', 'Leva o bebê no colo.'),
        x('El nadador tiene los ____ fuertes.', 'brazos', 'O nadador tem os braços fortes.'),
      ],
    }),
    s('pierna', 'noun', {
      definition: 'parte del cuerpo que usamos para caminar',
      definitionPt: 'parte do corpo que usamos para andar',
      translationPt: 'perna', english: 'leg', gender: 'f', topics: ['health'],
      examples: [
        x('Me duelen las ____ de tanto correr.', 'piernas', 'Minhas pernas doem de tanto correr.'),
        x('Tiene la ____ rota.', 'pierna', 'Está com a perna quebrada.'),
        x('El flamenco duerme sobre una ____.', 'pierna', 'O flamingo dorme sobre uma perna.'),
      ],
    }),
    s('pie', 'noun', {
      definition: 'parte del cuerpo que ponemos en el suelo',
      definitionPt: 'parte do corpo que pomos no chão',
      translationPt: 'pé', english: 'foot', gender: 'm', topics: ['health'],
      examples: [
        x('Tengo los ____ fríos.', 'pies', 'Estou com os pés frios.'),
        x('Me duele el ____ izquierdo.', 'pie', 'Meu pé esquerdo está doendo.'),
        x('Mete los ____ en el agua caliente.', 'pies', 'Coloque os pés na água quente.'),
      ],
    }),
    s('espalda', 'noun', {
      definition: 'parte de atrás del cuerpo, del cuello a la cintura',
      definitionPt: 'parte de trás do corpo, do pescoço à cintura',
      translationPt: 'costas', english: 'back', gender: 'f', topics: ['health'],
      examples: [
        x('Duermo sobre la ____.', 'espalda', 'Durmo de costas.'),
        x('Lleva una mochila en la ____.', 'espalda', 'Leva uma mochila nas costas.'),
        x('El masaje es para las ____ cansadas.', 'espaldas', 'A massagem é para as costas cansadas.'),
      ],
    }),
    s('dedo', 'noun', {
      definition: 'cada una de las cinco partes finales de la mano',
      definitionPt: 'cada uma das cinco partes finais da mão',
      translationPt: 'dedo', english: 'finger, toe', gender: 'm', topics: ['health'],
      examples: [
        x('Lleva un anillo en el ____.', 'dedo', 'Usa um anel no dedo.'),
        x('Cuenta con los ____.', 'dedos', 'Conta nos dedos.'),
        x('Me corté un ____ con el cuchillo.', 'dedo', 'Cortei um dedo com a faca.', 'pp'),
      ],
    }),
    s('boca', 'noun', {
      definition: 'parte de la cara para comer y hablar',
      definitionPt: 'parte do rosto para comer e falar',
      translationPt: 'boca', english: 'mouth', gender: 'f', topics: ['health'],
      examples: [
        x('Abre la ____ y di "a".', 'boca', 'Abra a boca e diga "a".'),
        x('No hables con la ____ llena.', 'boca', 'Não fale de boca cheia.'),
        x('Los payasos tienen ____ enormes.', 'bocas', 'Os palhaços têm bocas enormes.'),
      ],
    }),
    s('nariz', 'noun', {
      definition: 'parte de la cara que usamos para oler',
      definitionPt: 'parte do rosto que usamos para cheirar',
      translationPt: 'nariz', english: 'nose', gender: 'f', topics: ['health'],
      examples: [
        x('Tengo la ____ roja por el frío.', 'nariz', 'Estou com o nariz vermelho por causa do frio.'),
        x('Se rompió la ____ en un partido.', 'nariz', 'Quebrou o nariz em um jogo.', 'pp'),
        x('En la obra llevan ____ de payaso.', 'narices', 'Na peça usam narizes de palhaço.'),
      ],
    }),
    s('oreja', 'noun', {
      definition: 'cada una de las dos partes de la cabeza por donde entra el sonido',
      definitionPt: 'cada uma das duas partes da cabeça por onde entra o som',
      translationPt: 'orelha', english: 'ear', gender: 'f', topics: ['health'],
      examples: [
        x('El conejo tiene las ____ largas.', 'orejas', 'O coelho tem as orelhas compridas.'),
        x('Lleva un pendiente en la ____.', 'oreja', 'Usa um brinco na orelha.'),
        x('El perro levanta una ____.', 'oreja', 'O cachorro levanta uma orelha.'),
      ],
    }),
    s('cara', 'noun', {
      definition: 'parte de delante de la cabeza',
      definitionPt: 'parte da frente da cabeça',
      translationPt: 'rosto, cara', english: 'face', gender: 'f', topics: ['health'],
      synonyms: { rostro: 'rosto' },
      examples: [
        x('Lávate la ____ con agua fría.', 'cara', 'Lave o rosto com água fria.'),
        x('Todos tienen ____ de sueño.', 'cara', 'Todos estão com cara de sono.'),
        x('Dibuja ____ en las piedras.', 'caras', 'Desenha rostos nas pedras.'),
      ],
    }),
    s('pelo', 'noun', {
      definition: 'lo que crece en la cabeza y peinamos',
      definitionPt: 'o que cresce na cabeça e penteamos',
      translationPt: 'cabelo', english: 'hair', gender: 'm', topics: ['health'],
      synonyms: { cabello: 'cabelo' },
      examples: [
        x('Mi hija tiene el ____ rizado.', 'pelo', 'Minha filha tem o cabelo cacheado.'),
        x('Voy a cortarme el ____.', 'pelo', 'Vou cortar o cabelo.'),
        x('Hay ____ del gato en el sofá.', 'pelos', 'Tem pelos do gato no sofá.'),
      ],
    }),
    s('piel', 'noun', {
      definition: 'lo que cubre el cuerpo por fuera',
      definitionPt: 'o que cobre o corpo por fora',
      translationPt: 'pele', english: 'skin', gender: 'f', topics: ['health'],
      examples: [
        x('El sol quema la ____.', 'piel', 'O sol queima a pele.'),
        x('El bebé tiene la ____ muy suave.', 'piel', 'O bebê tem a pele muito macia.'),
        x('Esta crema es para ____ secas.', 'pieles', 'Este creme é para peles secas.'),
      ],
    }),
    s('diente', 'noun', {
      definition: 'cada pieza blanca de la boca',
      definitionPt: 'cada peça branca da boca',
      translationPt: 'dente', english: 'tooth', gender: 'm', topics: ['health'],
      examples: [
        x('Me lavo los ____ tres veces al día.', 'dientes', 'Escovo os dentes três vezes por dia.'),
        x('Al niño se le cayó un ____.', 'diente', 'Caiu um dente do menino.', 'pp'),
        x('El tiburón tiene muchos ____.', 'dientes', 'O tubarão tem muitos dentes.'),
      ],
    }),
    s('baño', 'noun', {
      definition: 'cuarto con ducha y lavabo; también, acción de meterse en el agua',
      definitionPt: 'cômodo com chuveiro e pia; também, ação de entrar na água',
      translationPt: 'banheiro; banho', english: 'bathroom; bath', gender: 'm', topics: ['home'],
      examples: [
        x('¿Dónde está el ____, por favor?', 'baño', 'Onde fica o banheiro, por favor?'),
        x('Me doy un ____ en las termas.', 'baño', 'Tomo um banho nas termas.'),
        x('La casa tiene dos ____.', 'baños', 'A casa tem dois banheiros.'),
      ],
    }),
    s('jabón', 'noun', {
      definition: 'lo que usamos con agua para lavarnos',
      definitionPt: 'o que usamos com água para nos lavar',
      translationPt: 'sabonete, sabão', english: 'soap', gender: 'm', topics: ['home'],
      examples: [
        x('No hay ____ en el lavabo.', 'jabón', 'Não tem sabonete na pia.'),
        x('Compro ____ de lavanda.', 'jabones', 'Compro sabonetes de lavanda.'),
        x('Este ____ huele a limón.', 'jabón', 'Este sabonete tem cheiro de limão.'),
      ],
    }),
    s('toalla', 'noun', {
      definition: 'tela para secarnos después de la ducha',
      definitionPt: 'tecido para nos secarmos depois do banho',
      translationPt: 'toalha', english: 'towel', gender: 'f', topics: ['home'],
      examples: [
        x('Necesito una ____ seca.', 'toalla', 'Preciso de uma toalha seca.'),
        x('Las ____ están en el armario.', 'toallas', 'As toalhas estão no armário.'),
        x('Pongo la ____ en la arena.', 'toalla', 'Coloco a toalha na areia.'),
      ],
    }),
  ],
}
