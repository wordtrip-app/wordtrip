import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { cadaquesTalk } from '../phrases/b2-cadaques.ts'

// City 65: Cadaqués. Dalí's village: dreams, manias and the mind.

const s = spanishSense('B2')

export const phase65: Phase = {
  id: 'es:b2:15',
  number: 65,
  cefr: 'B2',
  city: 'Cadaqués',
  region: 'Espanha',
  arrival: 'Um vilarejo branco escondido atrás das montanhas, com vento que, dizem, deixa as pessoas doidas. Aqui viveu Dalí, com ovos gigantes no telhado e um bigode que desafiava a gravidade. Nada precisa fazer sentido hoje.',
  senses: [
    s('inconsciente', 'adjective', {
      definition: 'que ha perdido el sentido o que no se da cuenta',
      definitionPt: 'que perdeu os sentidos ou que não se dá conta',
      translationPt: 'inconsciente', english: 'unconscious', topics: ['health'],
      antonym: ['consciente', 'consciente'],
      examples: [
        x('Quedó ____ unos segundos.', 'inconsciente', 'Ficou inconsciente por uns segundos.', 'pp'),
        x('Fue un gesto ____.', 'inconsciente', 'Foi um gesto inconsciente.', 'pp'),
        x('Los tres heridos estaban ____.', 'inconscientes', 'Os três feridos estavam inconscientes.', 'im'),
      ],
    }),
    s('absurdo', 'adjective', {
      definition: 'que no tiene sentido',
      definitionPt: 'que não tem sentido',
      translationPt: 'absurdo', english: 'absurd', topics: ['descriptions'],
      antonym: ['lógico', 'lógico'],
      examples: [
        x('Tuve un sueño ____.', 'absurdo', 'Tive um sonho absurdo.', 'pp'),
        x('Es una regla ____.', 'absurda', 'É uma regra absurda.'),
        x('Me haces preguntas ____.', 'absurdas', 'Você me faz perguntas absurdas.'),
      ],
    }),
    s('extravagante', 'adjective', {
      definition: 'muy raro y llamativo',
      definitionPt: 'muito estranho e chamativo',
      translationPt: 'extravagante', english: 'extravagant, flamboyant', topics: ['descriptions', 'people'],
      synonyms: { estrafalario: 'esquisito' },
      examples: [
        x('Llevaba un abrigo ____.', 'extravagante', 'Usava um casaco extravagante.', 'im'),
        x('Es una pareja ____.', 'extravagante', 'É um casal extravagante.'),
        x('Daba fiestas ____ en la playa.', 'extravagantes', 'Dava festas extravagantes na praia.', 'im'),
      ],
    }),
    s('bigote', 'noun', {
      definition: 'pelo encima de la boca',
      definitionPt: 'pelo em cima da boca',
      translationPt: 'bigode', english: 'mustache', gender: 'm', topics: ['people', 'descriptions'],
      examples: [
        x('Se peinaba el ____ con miel.', 'bigote', 'Penteava o bigode com mel.', 'im'),
        x('Te queda bien el ____.', 'bigote', 'O bigode fica bem em você.'),
        x('Los gatos usan los ____ para medir.', 'bigotes', 'Os gatos usam os bigodes para medir.'),
      ],
    }),
    s('delirio', 'noun', {
      definition: 'estado en que se dicen o imaginan cosas sin sentido',
      definitionPt: 'estado em que se dizem ou imaginam coisas sem sentido',
      translationPt: 'delírio', english: 'delirium, frenzy', gender: 'm', topics: ['health', 'feelings'],
      examples: [
        x('En su ____ hablaba con los barcos.', 'delirio', 'No seu delírio falava com os barcos.', 'im'),
        x('El concierto fue un ____.', 'delirio', 'O show foi um delírio.', 'pp'),
        x('Tiene ____ de grandeza.', 'delirios', 'Tem delírios de grandeza.'),
      ],
    }),
    s('alucinación', 'noun', {
      definition: 'cosa que uno ve u oye, pero no existe',
      definitionPt: 'coisa que alguém vê ou ouve, mas não existe',
      translationPt: 'alucinação', english: 'hallucination', gender: 'f', topics: ['health'],
      examples: [
        x('Pensé que era una ____.', 'alucinación', 'Pensei que fosse uma alucinação.', 'pp'),
        x('La fiebre provoca ____.', 'alucinaciones', 'A febre provoca alucinações.'),
        x('Vio un tigre: pura ____.', 'alucinación', 'Viu um tigre: pura alucinação.', 'pp'),
      ],
    }),
    s('fantasía', 'noun', {
      definition: 'algo imaginado, que no es real',
      definitionPt: 'algo imaginado, que não é real',
      translationPt: 'fantasia (imaginação)', english: 'fantasy', gender: 'f', topics: ['feelings', 'hobbies'],
      antonym: ['realidad', 'realidade'],
      examples: [
        x('Vive en un mundo de ____.', 'fantasía', 'Vive num mundo de fantasia.'),
        x('Los niños mezclan ____ y verdad.', 'fantasía', 'As crianças misturam fantasia e verdade.'),
        x('Contó sus ____ al médico.', 'fantasías', 'Contou as suas fantasias ao médico.', 'pp'),
      ],
      note: 'Fantasia de carnaval é disfraz.',
    }),
    s('simbolizar', 'verb', {
      definition: 'representar una idea con un objeto o imagen',
      definitionPt: 'representar uma ideia com um objeto ou imagem',
      translationPt: 'simbolizar', english: 'to symbolize', topics: ['communication'],
      synonyms: { representar: 'representar' },
      examples: [
        x('El huevo ____ la vida.', 'simboliza', 'O ovo simboliza a vida.'),
        x('Las hormigas ____ el miedo.', 'simbolizan', 'As formigas simbolizam o medo.'),
        x('¿Qué ____ el reloj?', 'simbolizaba', 'O que o relógio simbolizava?', 'im'),
      ],
    }),
    s('simbólico', 'adjective', {
      definition: 'que representa una idea; también, de poco valor real',
      definitionPt: 'que representa uma ideia; também, de pouco valor real',
      translationPt: 'simbólico', english: 'symbolic', topics: ['communication', 'descriptions'],
      examples: [
        x('Pagan un precio ____.', 'simbólico', 'Pagam um preço simbólico.'),
        x('Fue una despedida ____.', 'simbólica', 'Foi uma despedida simbólica.', 'pp'),
        x('Sus cuadros están llenos de objetos ____.', 'simbólicos', 'Os quadros dele estão cheios de objetos simbólicos.'),
      ],
    }),
    s('obsesión', 'noun', {
      definition: 'idea que no puedes sacar de la cabeza',
      definitionPt: 'ideia que você não consegue tirar da cabeça',
      translationPt: 'obsessão', english: 'obsession', gender: 'f', topics: ['feelings', 'health'],
      examples: [
        x('Su ____ eran los relojes.', 'obsesión', 'A obsessão dele eram os relógios.', 'im'),
        x('Tiene ____ por la limpieza.', 'obsesión', 'Tem obsessão por limpeza.'),
        x('Pintaba sus ____.', 'obsesiones', 'Pintava as suas obsessões.', 'im'),
      ],
    }),
    s('obsesionado', 'adjective', {
      definition: 'que piensa en algo sin parar',
      definitionPt: 'que pensa em algo sem parar',
      translationPt: 'obcecado', english: 'obsessed', topics: ['feelings', 'health'],
      examples: [
        x('Está ____ con su perfil.', 'obsesionado', 'Está obcecado com o seu perfil.'),
        x('Estoy ____ con esa canción.', 'obsesionada', 'Estou obcecada com essa música.'),
        x('Vivían ____ con el dinero.', 'obsesionados', 'Viviam obcecados com dinheiro.', 'im'),
      ],
    }),
    s('obsesionarse', 'verb', {
      definition: 'pensar en algo sin parar',
      definitionPt: 'pensar em algo sem parar',
      translationPt: 'ficar obcecado', english: 'to become obsessed', topics: ['feelings'],
      examples: [
        x('Se ____ con cada detalle.', 'obsesiona', 'Fica obcecado com cada detalhe.'),
        x('Se ____ con el vecino.', 'obsesionó', 'Ficou obcecada pelo vizinho.', 'pp'),
        x('No hay que ____ con el peso.', 'obsesionarse', 'Não é preciso ficar obcecado com o peso.', 'inf'),
      ],
    }),
    s('trauma', 'noun', {
      definition: 'daño profundo que deja una mala experiencia',
      definitionPt: 'dano profundo que uma experiência ruim deixa',
      translationPt: 'trauma', english: 'trauma', gender: 'm', topics: ['health', 'feelings'],
      examples: [
        x('Superó el ____ con ayuda.', 'trauma', 'Superou o trauma com ajuda.', 'pp'),
        x('Es un ____ de la infancia.', 'trauma', 'É um trauma de infância.'),
        x('Los ____ vuelven en los sueños.', 'traumas', 'Os traumas voltam nos sonhos.'),
      ],
    }),
    s('terapia', 'noun', {
      definition: 'tratamiento para la mente o el cuerpo',
      definitionPt: 'tratamento para a mente ou o corpo',
      translationPt: 'terapia', english: 'therapy', gender: 'f', topics: ['health'],
      examples: [
        x('Va a ____ los martes.', 'terapia', 'Vai à terapia às terças.'),
        x('Pintar es mi ____.', 'terapia', 'Pintar é a minha terapia.'),
        x('La ____ duró dos años.', 'terapia', 'A terapia durou dois anos.', 'pp'),
      ],
    }),
    s('psicólogo', 'noun', {
      definition: 'profesional que ayuda con los problemas de la mente',
      definitionPt: 'profissional que ajuda com os problemas da mente',
      translationPt: 'psicólogo', english: 'psychologist', gender: 'm', topics: ['work', 'health'],
      examples: [
        x('El ____ escucha más que habla.', 'psicólogo', 'O psicólogo escuta mais do que fala.'),
        x('Pedí cita con una ____.', 'psicóloga', 'Marquei consulta com uma psicóloga.', 'pp', { wrong: ['vecina', 'profesora', 'periodista'] }),
        x('Los ____ también lloran.', 'psicólogos', 'Os psicólogos também choram.'),
      ],
    }),
    s('psicología', 'noun', {
      definition: 'ciencia que estudia la mente y la conducta',
      definitionPt: 'ciência que estuda a mente e o comportamento',
      translationPt: 'psicologia', english: 'psychology', gender: 'f', topics: ['health', 'work'],
      examples: [
        x('Estudia ____ y trabaja de camarera.', 'psicología', 'Estuda psicologia e trabalha como garçonete.'),
        x('La ____ explica parte del problema.', 'psicología', 'A psicologia explica parte do problema.'),
        x('Vender es pura ____.', 'psicología', 'Vender é pura psicologia.'),
      ],
    }),
    s('psiquiatra', 'noun', {
      definition: 'médico que trata las enfermedades de la mente',
      definitionPt: 'médico que trata as doenças da mente',
      translationPt: 'psiquiatra', english: 'psychiatrist', gender: 'm', topics: ['work', 'health'],
      examples: [
        x('El ____ le cambió la medicina.', 'psiquiatra', 'O psiquiatra trocou o remédio dele.', 'pp'),
        x('Dalí quiso conocer a un ____ famoso.', 'psiquiatra', 'Dalí quis conhecer um psiquiatra famoso.', 'pp'),
        x('Los ____ estudian primero medicina.', 'psiquiatras', 'Os psiquiatras estudam primeiro medicina.'),
      ],
    }),
    s('ansiedad', 'noun', {
      definition: 'preocupación fuerte que acelera el corazón',
      definitionPt: 'preocupação forte que acelera o coração',
      translationPt: 'ansiedade', english: 'anxiety', gender: 'f', topics: ['health', 'feelings'],
      antonym: ['calma', 'calma'],
      examples: [
        x('Los exámenes me dan ____.', 'ansiedad', 'As provas me dão ansiedade.'),
        x('Come por ____.', 'ansiedad', 'Come por ansiedade.'),
        x('Respira: es un ataque de ____.', 'ansiedad', 'Respire: é uma crise de ansiedade.', 'i'),
      ],
    }),
    s('angustia', 'noun', {
      definition: 'sufrimiento y miedo muy fuertes',
      definitionPt: 'sofrimento e medo muito fortes',
      translationPt: 'angústia', english: 'anguish', gender: 'f', topics: ['feelings'],
      examples: [
        x('Esperó con ____ la llamada.', 'angustia', 'Esperou a ligação com angústia.', 'pp'),
        x('El cuadro transmite ____.', 'angustia', 'O quadro transmite angústia.'),
        x('Me da ____ mirar por ahí.', 'angustia', 'Me dá angústia olhar por ali.'),
      ],
    }),
    s('inquietud', 'noun', {
      definition: 'preocupación leve; también, curiosidad',
      definitionPt: 'preocupação leve; também, curiosidade',
      translationPt: 'inquietação; interesse', english: 'unease; interest', gender: 'f', topics: ['feelings'],
      antonym: ['tranquilidad', 'tranquilidade'],
      examples: [
        x('Sentí cierta ____ al entrar.', 'inquietud', 'Senti certa inquietação ao entrar.', 'pp'),
        x('Es un joven con ____ artísticas.', 'inquietudes', 'É um jovem com interesses artísticos.'),
        x('La noticia causó ____.', 'inquietud', 'A notícia causou inquietação.', 'pp'),
      ],
    }),
    s('inquietante', 'adjective', {
      definition: 'que pone nervioso o da un poco de miedo',
      definitionPt: 'que deixa nervoso ou dá um pouco de medo',
      translationPt: 'inquietante', english: 'unsettling', topics: ['descriptions', 'feelings'],
      examples: [
        x('La muñeca tiene una mirada ____.', 'inquietante', 'A boneca tem um olhar inquietante.'),
        x('Oímos ruidos ____.', 'inquietantes', 'Ouvimos barulhos inquietantes.', 'pp'),
        x('Es un silencio ____.', 'inquietante', 'É um silêncio inquietante.'),
      ],
    }),
    s('inquietar', 'verb', {
      definition: 'poner nervioso a alguien',
      definitionPt: 'deixar alguém nervoso',
      translationPt: 'inquietar', english: 'to worry, to unsettle', topics: ['feelings'],
      synonyms: { preocupar: 'preocupar' },
      examples: [
        x('Me ____ su silencio.', 'inquieta', 'O silêncio dele me inquieta.'),
        x('Las sombras ____ a los niños.', 'inquietaban', 'As sombras inquietavam as crianças.', 'im'),
        x('No quiero ____ a nadie.', 'inquietar', 'Não quero inquietar ninguém.', 'inf'),
      ],
    }),
    s('perturbar', 'verb', {
      definition: 'romper la calma de alguien o de un lugar',
      definitionPt: 'quebrar a calma de alguém ou de um lugar',
      translationPt: 'perturbar', english: 'to disturb', topics: ['actions', 'feelings'],
      synonyms: { molestar: 'incomodar' },
      examples: [
        x('Nada ____ su siesta.', 'perturba', 'Nada perturba o cochilo dele.'),
        x('Esa imagen me ____.', 'perturbó', 'Essa imagem me perturbou.', 'pp'),
        x('Prohibido ____ a las aves.', 'perturbar', 'Proibido perturbar as aves.', 'inf'),
      ],
    }),
    s('olvido', 'noun', {
      definition: 'acción de no recordar algo',
      definitionPt: 'ação de não lembrar algo',
      translationPt: 'esquecimento', english: 'forgetting, oblivion', gender: 'm', topics: ['feelings', 'time'],
      antonym: ['recuerdo', 'lembrança'],
      examples: [
        x('Fue un ____, perdona.', 'olvido', 'Foi um esquecimento, desculpe.', 'pp'),
        x('Su obra cayó en el ____.', 'olvido', 'A obra dele caiu no esquecimento.', 'pp'),
        x('El tiempo trae el ____.', 'olvido', 'O tempo traz o esquecimento.'),
      ],
    }),
    s('confuso', 'adjective', {
      definition: 'que no se entiende bien, o que no entiende',
      definitionPt: 'que não se entende bem, ou que não entende',
      translationPt: 'confuso', english: 'confusing, confused', topics: ['descriptions', 'feelings'],
      antonym: ['claro', 'claro'],
      examples: [
        x('El final es ____.', 'confuso', 'O final é confuso.'),
        x('Desperté ____ y con sed.', 'confusa', 'Acordei confusa e com sede.', 'pp'),
        x('Dio explicaciones ____.', 'confusas', 'Deu explicações confusas.', 'pp'),
      ],
    }),
    s('confusión', 'noun', {
      definition: 'situación poco clara; también, error al tomar una cosa por otra',
      definitionPt: 'situação pouco clara; também, erro ao tomar uma coisa por outra',
      translationPt: 'confusão', english: 'confusion, mix-up', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Hubo una ____ con las maletas.', 'confusión', 'Houve uma confusão com as malas.', 'pp'),
        x('La ____ duró horas.', 'confusión', 'A confusão durou horas.', 'pp'),
        x('Aprovechó la ____ para salir.', 'confusión', 'Aproveitou a confusão para sair.', 'pp'),
      ],
    }),
    s('confundir', 'verb', {
      definition: 'tomar una cosa por otra',
      definitionPt: 'tomar uma coisa por outra',
      translationPt: 'confundir', english: 'to confuse, to mix up', topics: ['actions'],
      examples: [
        x('Siempre me ____ con mi hermano.', 'confunden', 'Sempre me confundem com o meu irmão.'),
        x('____ la sal con el azúcar.', 'Confundió', 'Confundiu o sal com o açúcar.', 'pp'),
        x('No ____ sueño y realidad.', 'confundas', 'Não confunda sonho e realidade.', 's'),
      ],
    }),
    s('disparate', 'noun', {
      definition: 'cosa sin sentido que se dice o hace',
      definitionPt: 'coisa sem sentido que se diz ou faz',
      translationPt: 'disparate, absurdo', english: 'nonsense, crazy idea', gender: 'm', topics: ['communication'],
      examples: [
        x('¡Qué ____!', 'disparate', 'Que disparate!'),
        x('Dice ____ con cara seria.', 'disparates', 'Diz disparates com a cara séria.'),
        x('Vender la casa fue un ____.', 'disparate', 'Vender a casa foi um disparate.', 'pp'),
      ],
    }),
    s('manía', 'noun', {
      definition: 'costumbre rara de una persona',
      definitionPt: 'costume estranho de uma pessoa',
      translationPt: 'mania', english: 'quirk, habit', gender: 'f', topics: ['people'],
      examples: [
        x('Tiene la ____ de contar escalones.', 'manía', 'Tem a mania de contar degraus.'),
        x('Cada uno tiene sus ____.', 'manías', 'Cada um tem as suas manias.'),
        x('El profesor me tiene ____.', 'manía', 'O professor pega no meu pé.'),
      ],
    }),
    s('peculiar', 'adjective', {
      definition: 'propio de alguien o poco común',
      definitionPt: 'próprio de alguém ou pouco comum',
      translationPt: 'peculiar', english: 'peculiar', topics: ['descriptions'],
      synonyms: { particular: 'particular' }, antonym: ['común', 'comum'],
      examples: [
        x('Tiene un humor ____.', 'peculiar', 'Tem um humor peculiar.'),
        x('Es un pueblo de gente ____.', 'peculiar', 'É um vilarejo de gente peculiar.'),
        x('Usaba colores ____.', 'peculiares', 'Usava cores peculiares.', 'im'),
      ],
    }),
    s('enigma', 'noun', {
      definition: 'cosa difícil de comprender o adivinar',
      definitionPt: 'coisa difícil de compreender ou adivinhar',
      translationPt: 'enigma', english: 'enigma', gender: 'm', topics: ['communication'],
      synonyms: { misterio: 'mistério' },
      examples: [
        x('Ese cuadro es un ____.', 'enigma', 'Esse quadro é um enigma.'),
        x('Nadie resolvió el ____.', 'enigma', 'Ninguém resolveu o enigma.', 'pp'),
        x('Le gustan los ____.', 'enigmas', 'Gosta de enigmas.'),
      ],
    }),
    s('provocación', 'noun', {
      definition: 'acto o palabra para hacer enfadar o reaccionar',
      definitionPt: 'ato ou palavra para irritar ou fazer reagir',
      translationPt: 'provocação', english: 'provocation', gender: 'f', topics: ['communication'],
      examples: [
        x('No respondas a las ____.', 'provocaciones', 'Não responda às provocações.', 's'),
        x('Su bigote ya era una ____.', 'provocación', 'O bigode dele já era uma provocação.', 'im'),
        x('Lo dijo como ____.', 'provocación', 'Disse isso como provocação.', 'pp'),
      ],
    }),
    s('escándalo', 'noun', {
      definition: 'hecho que indigna a mucha gente; también, mucho ruido',
      definitionPt: 'fato que indigna muita gente; também, muito barulho',
      translationPt: 'escândalo', english: 'scandal, racket', gender: 'm', topics: ['communication'],
      examples: [
        x('La película fue un ____.', 'escándalo', 'O filme foi um escândalo.', 'pp'),
        x('¡Qué ____ hacen los pájaros!', 'escándalo', 'Que barulheira os pássaros fazem!'),
        x('Vive de los ____.', 'escándalos', 'Vive dos escândalos.'),
      ],
    }),
    s('escandaloso', 'adjective', {
      definition: 'que indigna a la gente; también, que hace ruido',
      definitionPt: 'que indigna as pessoas; também, que faz barulho',
      translationPt: 'escandaloso', english: 'scandalous; loud', topics: ['descriptions'],
      examples: [
        x('El precio es ____.', 'escandaloso', 'O preço é escandaloso.'),
        x('Tiene una risa ____.', 'escandalosa', 'Tem uma risada escandalosa.'),
        x('Publicaron unas fotos ____.', 'escandalosas', 'Publicaram umas fotos escandalosas.', 'pp'),
      ],
    }),
    s('mentalmente', 'adverb', {
      definition: 'con la cabeza, sin hablar ni escribir',
      definitionPt: 'com a cabeça, sem falar nem escrever',
      translationPt: 'mentalmente', english: 'mentally', topics: ['feelings'],
      examples: [
        x('Hizo la cuenta ____.', 'mentalmente', 'Fez a conta mentalmente.', 'pp'),
        x('Estoy ____ cansada.', 'mentalmente', 'Estou mentalmente cansada.'),
        x('Me preparé ____ para la visita.', 'mentalmente', 'Eu me preparei mentalmente para a visita.', 'pp'),
      ],
    }),
    s('dormido', 'adjective', {
      definition: 'que duerme',
      definitionPt: 'que está dormindo',
      translationPt: 'adormecido, dormindo', english: 'asleep', topics: ['health'],
      antonym: ['despierto', 'acordado'],
      examples: [
        x('El perro está ____ en la barca.', 'dormido', 'O cachorro está dormindo no barco.'),
        x('Me quedé ____ en el cine.', 'dormida', 'Eu dormi no cinema.', 'pp'),
        x('Tengo los pies ____.', 'dormidos', 'Estou com os pés dormentes.'),
      ],
    }),
    s('patético', 'adjective', {
      definition: 'que da pena o vergüenza ajena',
      definitionPt: 'que dá pena ou vergonha alheia',
      translationPt: 'patético', english: 'pathetic', topics: ['descriptions', 'feelings'],
      examples: [
        x('Fue un discurso ____.', 'patético', 'Foi um discurso patético.', 'pp'),
        x('Dio una excusa ____.', 'patética', 'Deu uma desculpa patética.', 'pp'),
        x('Sus intentos eran ____.', 'patéticos', 'As tentativas dele eram patéticas.', 'im'),
      ],
    }),
    s('demente', 'adjective', {
      definition: 'que ha perdido la razón',
      definitionPt: 'que perdeu a razão',
      translationPt: 'demente, insano', english: 'insane', topics: ['health', 'people'],
      synonyms: { loco: 'louco' }, antonym: ['cuerdo', 'são'],
      examples: [
        x('Era un plan ____, y salió bien.', 'demente', 'Era um plano insano, e deu certo.', 'im'),
        x('Tiene una risa ____.', 'demente', 'Tem uma risada insana.'),
        x('Pintó rostros ____.', 'dementes', 'Pintou rostos insanos.', 'pp'),
      ],
    }),
    s('chiflado', 'adjective', {
      definition: 'un poco loco, en lenguaje informal',
      definitionPt: 'um pouco louco, em linguagem informal',
      translationPt: 'maluco, pirado', english: 'nuts, crazy', topics: ['people'],
      synonyms: { loco: 'louco' },
      examples: [
        x('Mi tío está ____, pero es genial.', 'chiflado', 'Meu tio é maluco, mas é genial.'),
        x('¿Estás ____? ¡El agua está helada!', 'chiflada', 'Você está maluca? A água está gelada!'),
        x('Son unos vecinos ____.', 'chiflados', 'São uns vizinhos malucos.'),
      ],
    }),
    s('vago', 'adjective', {
      definition: 'perezoso; también, poco claro',
      definitionPt: 'preguiçoso; também, pouco claro',
      translationPt: 'preguiçoso; vago', english: 'lazy; vague', topics: ['people', 'descriptions'],
      synonyms: { perezoso: 'preguiçoso' }, antonym: ['trabajador', 'trabalhador'],
      examples: [
        x('Es listo, pero muy ____.', 'vago', 'É inteligente, mas muito preguiçoso.'),
        x('Tengo una idea ____ del camino.', 'vaga', 'Tenho uma ideia vaga do caminho.'),
        x('Solo recibí respuestas ____.', 'vagas', 'Só recebi respostas vagas.', 'pp'),
      ],
    }),
    s('retorcido', 'adjective', {
      definition: 'con muchas vueltas; también, con mala intención',
      definitionPt: 'com muitas voltas; também, com má intenção',
      translationPt: 'retorcido; maldoso', english: 'twisted', topics: ['descriptions', 'people'],
      antonym: ['recto', 'reto'],
      examples: [
        x('El olivo tiene el tronco ____.', 'retorcido', 'A oliveira tem o tronco retorcido.'),
        x('¡Qué mente tan ____!', 'retorcida', 'Que mente perversa!'),
        x('Las ramas ____ parecen brazos.', 'retorcidas', 'Os galhos retorcidos parecem braços.'),
      ],
    }),
    s('vacilar', 'verb', {
      definition: 'dudar antes de actuar; en España, también, bromear',
      definitionPt: 'hesitar antes de agir; na Espanha, também, zoar',
      translationPt: 'hesitar; zoar', english: 'to hesitate; to tease', topics: ['actions', 'communication'],
      synonyms: { dudar: 'hesitar' },
      examples: [
        x('____ un segundo y saltó.', 'Vaciló', 'Hesitou um segundo e pulou.', 'pp'),
        x('¿Me estás ____?', 'vacilando', 'Você está me zoando?'),
        x('No ____ cuando firma.', 'vacila', 'Não hesita quando assina.'),
      ],
    }),
    s('rasgar', 'verb', {
      definition: 'romper papel o tela con fuerza',
      definitionPt: 'rasgar papel ou tecido com força',
      translationPt: 'rasgar', english: 'to tear', topics: ['actions'],
      synonyms: { romper: 'rasgar' },
      examples: [
        x('____ la carta sin leerla.', 'Rasgó', 'Rasgou a carta sem ler.', 'pp'),
        x('Se me ____ el pantalón.', 'rasgó', 'A minha calça rasgou.', 'pp'),
        x('El viento ____ las velas.', 'rasga', 'O vento rasga as velas.'),
      ],
    }),
    s('alterado', 'adjective', {
      definition: 'muy nervioso; también, cambiado',
      definitionPt: 'muito nervoso; também, mudado',
      translationPt: 'alterado', english: 'upset, altered', topics: ['feelings', 'descriptions'],
      antonym: ['tranquilo', 'tranquilo'],
      examples: [
        x('Llegó muy ____ a la consulta.', 'alterado', 'Chegou muito alterado ao consultório.', 'pp'),
        x('La foto está ____.', 'alterada', 'A foto está alterada.'),
        x('Tiene los nervios ____.', 'alterados', 'Está com os nervos alterados.'),
      ],
    }),
    s('excéntrico', 'adjective', {
      definition: 'que vive de forma rara y original',
      definitionPt: 'que vive de forma estranha e original',
      translationPt: 'excêntrico', english: 'eccentric', topics: ['people'],
      examples: [
        x('Un pintor ____ vivía aquí.', 'excéntrico', 'Um pintor excêntrico morava aqui.', 'im'),
        x('Heredó la casa de una tía ____.', 'excéntrica', 'Herdou a casa de uma tia excêntrica.', 'pp'),
        x('Los más ____ pasaban el verano juntos.', 'excéntricos', 'Os mais excêntricos passavam o verão juntos.', 'im'),
      ],
    }),
    s('delirar', 'verb', {
      definition: 'decir o imaginar cosas sin sentido por fiebre o locura',
      definitionPt: 'dizer ou imaginar coisas sem sentido por febre ou loucura',
      translationPt: 'delirar', english: 'to be delirious', topics: ['health', 'communication'],
      examples: [
        x('Con cuarenta de fiebre ____.', 'deliraba', 'Com quarenta de febre, delirava.', 'im'),
        x('¿Tú ____? ¡Es carísimo!', 'deliras', 'Você está delirando? É caríssimo!'),
        x('El herido empezó a ____.', 'delirar', 'O ferido começou a delirar.', 'inf'),
      ],
    }),
    s('deformar', 'verb', {
      definition: 'cambiar la forma normal de algo',
      definitionPt: 'mudar a forma normal de algo',
      translationPt: 'deformar', english: 'to distort, to deform', topics: ['actions'],
      examples: [
        x('El espejo ____ la cara.', 'deforma', 'O espelho deforma o rosto.'),
        x('El calor ____ el plástico.', 'deformó', 'O calor deformou o plástico.', 'pp'),
        x('Le gustaba ____ los objetos.', 'deformar', 'Gostava de deformar os objetos.', 'inf'),
      ],
    }),
    s('surrealista', 'adjective', {
      definition: 'del arte de los sueños; también, muy raro',
      definitionPt: 'da arte dos sonhos; também, muito estranho',
      translationPt: 'surrealista, surreal', english: 'surreal', topics: ['hobbies', 'descriptions'],
      examples: [
        x('Es un museo ____.', 'surrealista', 'É um museu surrealista.'),
        x('Tuvimos una conversación ____.', 'surrealista', 'Tivemos uma conversa surreal.', 'pp'),
        x('Los pintores ____ apuntaban sus sueños.', 'surrealistas', 'Os pintores surrealistas anotavam os seus sonhos.', 'im'),
      ],
    }),
    s('subconsciente', 'noun', {
      definition: 'parte de la mente de la que no nos damos cuenta',
      definitionPt: 'parte da mente de que não nos damos conta',
      translationPt: 'subconsciente', english: 'subconscious', gender: 'm', topics: ['health'],
      examples: [
        x('El ____ habla de noche.', 'subconsciente', 'O subconsciente fala à noite.'),
        x('Está en tu ____.', 'subconsciente', 'Está no seu subconsciente.'),
        x('Pintaba lo que dictaba su ____.', 'subconsciente', 'Pintava o que o seu subconsciente ditava.', 'im'),
      ],
    }),
    s('escandalizar', 'verb', {
      definition: 'causar gran indignación o sorpresa',
      definitionPt: 'causar grande indignação ou surpresa',
      translationPt: 'escandalizar', english: 'to shock', topics: ['communication', 'feelings'],
      examples: [
        x('____ al pueblo con su bañador.', 'Escandalizó', 'Escandalizou o vilarejo com o seu maiô.', 'pp'),
        x('Nada ____ a mi abuela.', 'escandaliza', 'Nada escandaliza a minha avó.'),
        x('Pintaba para ____.', 'escandalizar', 'Pintava para escandalizar.', 'inf'),
      ],
    }),
  ],
  ...cadaquesTalk,
}
