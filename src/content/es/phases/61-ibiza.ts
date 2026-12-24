import type { Phase } from '../../types.ts'
import { spanishSense, x } from '../helpers.ts'
import { ibizaTalk } from '../phrases/b2-ibiza.ts'

// City 61: Ibiza. The party island: night, excess and the morning after.

const s = spanishSense('B2')

export const phase61: Phase = {
  id: 'es:b2:11',
  number: 61,
  cefr: 'B2',
  city: 'Ibiza',
  region: 'Espanha',
  arrival: 'De noite, luzes, música e gente do mundo inteiro. De dia, enseadas de água verde e hippies vendendo pulseiras desde os anos sessenta. O segredo da ilha é saber a hora de ir dormir.',
  senses: [
    s('discoteca', 'noun', {
      definition: 'local para bailar de noche',
      definitionPt: 'lugar para dançar à noite',
      translationPt: 'balada, boate', english: 'nightclub', gender: 'f', topics: ['places', 'music'],
      examples: [
        x('La ____ abre a medianoche.', 'discoteca', 'A balada abre à meia-noite.'),
        x('En los ochenta había tres ____.', 'discotecas', 'Nos anos oitenta havia três boates.', 'im'),
        x('Nos conocimos en una ____.', 'discoteca', 'Nós nos conhecemos numa balada.', 'pp'),
      ],
    }),
    s('exceso', 'noun', {
      definition: 'cantidad que pasa del límite',
      definitionPt: 'quantidade que passa do limite',
      translationPt: 'excesso', english: 'excess', gender: 'm', topics: ['descriptions', 'health'],
      antonym: ['falta', 'falta'],
      examples: [
        x('El ____ de sol envejece la piel.', 'exceso', 'O excesso de sol envelhece a pele.'),
        x('Pagó una multa por ____ de velocidad.', 'exceso', 'Pagou uma multa por excesso de velocidade.', 'pp'),
        x('En esta isla los ____ se pagan al día siguiente.', 'excesos', 'Nesta ilha os excessos se pagam no dia seguinte.'),
      ],
    }),
    s('resaca', 'noun', {
      definition: 'malestar del día después de beber mucho; también, fuerza del mar hacia dentro',
      definitionPt: 'mal-estar do dia depois de beber muito; também, força do mar para dentro',
      translationPt: 'ressaca', english: 'hangover; undertow', gender: 'f', topics: ['health', 'nature'],
      examples: [
        x('Tengo una ____ terrible.', 'resaca', 'Estou com uma ressaca terrível.'),
        x('Contra la ____, caldo y silencio.', 'resaca', 'Contra a ressaca, caldo e silêncio.'),
        x('No te bañes, hay ____.', 'resaca', 'Não entre no mar, há correnteza.', 's'),
      ],
    }),
    s('altavoz', 'noun', {
      definition: 'aparato por donde sale el sonido',
      definitionPt: 'aparelho por onde sai o som',
      translationPt: 'alto-falante, caixa de som', english: 'loudspeaker', gender: 'm', topics: ['music', 'descriptions'],
      examples: [
        x('Apaga ese ____, por favor.', 'altavoz', 'Desligue essa caixa de som, por favor.', 'i'),
        x('Los ____ miden dos metros.', 'altavoces', 'As caixas de som medem dois metros.'),
        x('Pusieron un ____ en la playa.', 'altavoz', 'Puseram uma caixa de som na praia.', 'pp'),
      ],
    }),
    s('volumen', 'noun', {
      definition: 'fuerza del sonido; también, tamaño o libro de una colección',
      definitionPt: 'força do som; também, tamanho ou livro de uma coleção',
      translationPt: 'volume', english: 'volume', gender: 'm', topics: ['music', 'descriptions'],
      examples: [
        x('Baja el ____, que hay vecinos.', 'volumen', 'Abaixe o volume, que há vizinhos.', 'i'),
        x('La obra tiene seis ____.', 'volúmenes', 'A obra tem seis volumes.'),
        x('Le gusta la música a todo ____.', 'volumen', 'Gosta de música no último volume.'),
      ],
    }),
    s('marcha', 'noun', {
      definition: 'ambiente de fiesta (España); también, acto de caminar o manifestación',
      definitionPt: 'clima de festa (Espanha); também, ato de caminhar ou passeata',
      translationPt: 'agito; marcha', english: 'partying; march', gender: 'f', topics: ['hobbies', 'actions'],
      examples: [
        x('Esta ciudad tiene mucha ____.', 'marcha', 'Esta cidade tem muito agito.'),
        x('Salimos de ____ el viernes.', 'marcha', 'Saímos para a balada na sexta.', 'pp'),
        x('La ____ por la paz reunió a miles.', 'marcha', 'A marcha pela paz reuniu milhares.', 'pp'),
      ],
    }),
    s('emborracharse', 'verb', {
      definition: 'beber demasiado y perder el control',
      definitionPt: 'beber demais e perder o controle',
      translationPt: 'embebedar-se', english: 'to get drunk', topics: ['actions', 'food'],
      examples: [
        x('Se ____ con dos copas.', 'emborrachó', 'Ficou bêbado com duas taças.', 'pp'),
        x('No me ____ nunca.', 'emborracho', 'Eu nunca fico bêbado.'),
        x('Se ____ cada verano y lloraban.', 'emborrachaban', 'Ficavam bêbados todo verão e choravam.', 'im'),
      ],
    }),
    s('borracho', 'adjective', {
      definition: 'que ha bebido demasiado',
      definitionPt: 'que bebeu demais',
      translationPt: 'bêbado', english: 'drunk', topics: ['people'],
      antonym: ['sobrio', 'sóbrio'],
      examples: [
        x('No conduzcas ____.', 'borracho', 'Não dirija bêbado.', 's'),
        x('Había dos chicas ____ cantando.', 'borrachas', 'Havia duas moças bêbadas cantando.', 'im'),
        x('Un hombre ____ hablaba con la farola.', 'borracho', 'Um homem bêbado conversava com o poste.', 'im'),
      ],
    }),
    s('alcohol', 'noun', {
      definition: 'líquido de las bebidas fuertes; también, lo que limpia heridas',
      definitionPt: 'líquido das bebidas fortes; também, o que limpa feridas',
      translationPt: 'álcool', english: 'alcohol', gender: 'm', topics: ['food', 'health'],
      examples: [
        x('Es una cerveza sin ____.', 'alcohol', 'É uma cerveja sem álcool.'),
        x('Limpia la herida con ____.', 'alcohol', 'Limpe a ferida com álcool.', 'i'),
        x('El ____ le quitó a sus amigos.', 'alcohol', 'O álcool lhe tirou os amigos.', 'pp'),
      ],
    }),
    s('cóctel', 'noun', {
      definition: 'bebida con varios licores o zumos mezclados',
      definitionPt: 'bebida com vários licores ou sucos misturados',
      translationPt: 'coquetel', english: 'cocktail', gender: 'm', topics: ['food'],
      examples: [
        x('El ____ cuesta veinte euros.', 'cóctel', 'O coquetel custa vinte euros.'),
        x('Prepara ____ sin mirar.', 'cócteles', 'Prepara coquetéis sem olhar.'),
        x('Me invitaron a un ____ de empresa.', 'cóctel', 'Fui convidado para um coquetel de empresa.', 'pp'),
      ],
    }),
    s('portero', 'noun', {
      definition: 'hombre que vigila la entrada de un local o edificio; también, jugador que para los goles',
      definitionPt: 'homem que vigia a entrada de um local ou prédio; também, jogador que defende os gols',
      translationPt: 'porteiro, segurança; goleiro', english: 'doorman; goalkeeper', gender: 'm', topics: ['work', 'sports'],
      examples: [
        x('El ____ no me dejó entrar.', 'portero', 'O segurança não me deixou entrar.', 'pp'),
        x('El ____ paró el penalti.', 'portero', 'O goleiro defendeu o pênalti.', 'pp'),
        x('Los ____ miran primero los zapatos.', 'porteros', 'Os seguranças olham primeiro os sapatos.'),
      ],
    }),
    s('vicio', 'noun', {
      definition: 'mala costumbre difícil de dejar',
      definitionPt: 'mau hábito difícil de largar',
      translationPt: 'vício', english: 'vice, bad habit', gender: 'm', topics: ['health', 'people'],
      antonym: ['virtud', 'virtude'],
      examples: [
        x('Mi único ____ es el chocolate.', 'vicio', 'Meu único vício é o chocolate.'),
        x('Dejó todos sus ____ menos uno.', 'vicios', 'Largou todos os vícios, menos um.', 'pp'),
        x('Morderse las uñas es un ____.', 'vicio', 'Roer as unhas é um vício.'),
      ],
    }),
    s('tentación', 'noun', {
      definition: 'deseo fuerte de hacer algo que no debes',
      definitionPt: 'desejo forte de fazer algo que não deve',
      translationPt: 'tentação', english: 'temptation', gender: 'f', topics: ['feelings'],
      examples: [
        x('Caí en la ____ y pedí otra.', 'tentación', 'Caí na tentação e pedi outra.', 'pp'),
        x('La isla está llena de ____.', 'tentaciones', 'A ilha está cheia de tentações.'),
        x('Resistió la ____ de llamarla.', 'tentación', 'Resistiu à tentação de ligar para ela.', 'pp'),
      ],
    }),
    s('adicción', 'noun', {
      definition: 'necesidad enfermiza de una droga o actividad',
      definitionPt: 'necessidade doentia de uma droga ou atividade',
      translationPt: 'vício, dependência', english: 'addiction', gender: 'f', topics: ['health'],
      examples: [
        x('Superó su ____ al juego.', 'adicción', 'Superou o seu vício em jogo.', 'pp'),
        x('El móvil también crea ____.', 'adicción', 'O celular também vicia.'),
        x('Trata ____ en una clínica.', 'adicciones', 'Trata dependências numa clínica.'),
      ],
    }),
    s('adicto', 'adjective', {
      definition: 'que no puede vivir sin algo',
      definitionPt: 'que não consegue viver sem algo',
      translationPt: 'viciado', english: 'addicted', topics: ['health', 'people'],
      examples: [
        x('Soy ____ al café.', 'adicta', 'Sou viciada em café.'),
        x('Es ____ al trabajo.', 'adicto', 'É viciado em trabalho.'),
        x('Ayuda a jóvenes ____ a las pantallas.', 'adictos', 'Ajuda jovens viciados em telas.'),
      ],
    }),
    s('abusar', 'verb', {
      definition: 'usar demasiado o tratar mal a alguien',
      definitionPt: 'usar demais ou tratar mal alguém',
      translationPt: 'abusar', english: 'to abuse, to overdo', topics: ['actions'],
      examples: [
        x('No ____ del picante.', 'abuses', 'Não abuse da pimenta.', 's'),
        x('____ de su confianza.', 'Abusaron', 'Abusaram da confiança dele.', 'pp'),
        x('____ de su poder con los nuevos.', 'Abusa', 'Abusa do seu poder com os novatos.'),
      ],
    }),
    s('abuso', 'noun', {
      definition: 'uso injusto o demasiado grande de algo',
      definitionPt: 'uso injusto ou exagerado de algo',
      translationPt: 'abuso', english: 'abuse', gender: 'm', topics: ['actions'],
      examples: [
        x('Denunciaron un ____ de poder.', 'abuso', 'Denunciaram um abuso de poder.', 'pp'),
        x('Veinte euros por aparcar es un ____.', 'abuso', 'Vinte euros para estacionar é um abuso.'),
        x('La ley castiga los ____.', 'abusos', 'A lei castiga os abusos.'),
      ],
    }),
    s('impulso', 'noun', {
      definition: 'deseo repentino de hacer algo; también, fuerza que mueve',
      definitionPt: 'desejo repentino de fazer algo; também, força que move',
      translationPt: 'impulso', english: 'impulse, boost', gender: 'm', topics: ['feelings', 'actions'],
      examples: [
        x('Compré el billete por ____.', 'impulso', 'Comprei a passagem por impulso.', 'pp'),
        x('Tomó ____ y saltó al agua.', 'impulso', 'Tomou impulso e pulou na água.', 'pp'),
        x('Controla tus ____.', 'impulsos', 'Controle os seus impulsos.', 'i'),
      ],
    }),
    s('capricho', 'noun', {
      definition: 'deseo de algo que no necesitas',
      definitionPt: 'desejo de algo de que você não precisa',
      translationPt: 'capricho', english: 'whim', gender: 'm', topics: ['feelings', 'money'],
      examples: [
        x('Fue un ____ caro.', 'capricho', 'Foi um capricho caro.', 'pp'),
        x('Hoy me doy un ____: langosta.', 'capricho', 'Hoje me dou um luxo: lagosta.'),
        x('Le consienten todos los ____.', 'caprichos', 'Fazem todas as vontades dele.'),
      ],
    }),
    s('arrepentimiento', 'noun', {
      definition: 'dolor por algo que hiciste mal',
      definitionPt: 'dor por algo que você fez de errado',
      translationPt: 'arrependimento', english: 'regret', gender: 'm', topics: ['feelings'],
      examples: [
        x('El ____ llega con la luz del día.', 'arrepentimiento', 'O arrependimento chega com a luz do dia.'),
        x('No mostró ____.', 'arrepentimiento', 'Não mostrou arrependimento.', 'pp'),
        x('Lloró de ____.', 'arrepentimiento', 'Chorou de arrependimento.', 'pp'),
      ],
    }),
    s('intimidad', 'noun', {
      definition: 'vida privada; también, confianza grande entre dos personas',
      definitionPt: 'vida privada; também, confiança grande entre duas pessoas',
      translationPt: 'intimidade, privacidade', english: 'privacy, intimacy', gender: 'f', topics: ['people', 'home'],
      examples: [
        x('Respeten la ____ de los demás.', 'intimidad', 'Respeitem a privacidade dos outros.', 'i'),
        x('En la ____ es muy gracioso.', 'intimidad', 'Na intimidade ele é muito engraçado.'),
        x('Aquí no hay ____: las paredes son de papel.', 'intimidad', 'Aqui não há privacidade: as paredes são de papel.'),
      ],
    }),
    s('ligar', 'verb', {
      definition: 'intentar conquistar a alguien (España)',
      definitionPt: 'tentar conquistar alguém (Espanha)',
      translationPt: 'paquerar, ficar', english: 'to pick someone up, to flirt', topics: ['people', 'hobbies'],
      synonyms: { coquetear: 'flertar' },
      examples: [
        x('____ con el camarero.', 'Ligó', 'Ficou com o garçom.', 'pp'),
        x('Va a la discoteca a ____.', 'ligar', 'Vai à balada para paquerar.', 'inf'),
        x('Mis abuelos ____ en la iglesia.', 'ligaban', 'Meus avós paqueravam na igreja.', 'im'),
      ],
      note: 'Falso amigo: telefonar é llamar; ligar a TV é encender.',
    }),
    s('atracción', 'noun', {
      definition: 'fuerza que acerca; también, juego de un parque de diversiones',
      definitionPt: 'força que aproxima; também, brinquedo de parque de diversões',
      translationPt: 'atração', english: 'attraction', gender: 'f', topics: ['feelings', 'hobbies'],
      examples: [
        x('Hubo ____ desde el primer baile.', 'atracción', 'Houve atração desde a primeira dança.', 'pp'),
        x('Es la ____ principal de la isla.', 'atracción', 'É a principal atração da ilha.'),
        x('Subimos a todas las ____.', 'atracciones', 'Fomos em todos os brinquedos.', 'pp'),
      ],
    }),
    s('irresistible', 'adjective', {
      definition: 'que gusta tanto que no puedes decir que no',
      definitionPt: 'que agrada tanto que você não consegue dizer não',
      translationPt: 'irresistível', english: 'irresistible', topics: ['descriptions', 'feelings'],
      examples: [
        x('El olor del pan es ____.', 'irresistible', 'O cheiro do pão é irresistível.'),
        x('Tiene una sonrisa ____.', 'irresistible', 'Tem um sorriso irresistível.'),
        x('Hay ofertas ____ en enero.', 'irresistibles', 'Há ofertas irresistíveis em janeiro.'),
      ],
    }),
    s('agotador', 'adjective', {
      definition: 'que cansa muchísimo',
      definitionPt: 'que cansa muitíssimo',
      translationPt: 'exaustivo, cansativo', english: 'exhausting', topics: ['descriptions', 'health'],
      examples: [
        x('Bailar ocho horas es ____.', 'agotador', 'Dançar oito horas é exaustivo.'),
        x('Fue una semana ____.', 'agotadora', 'Foi uma semana exaustiva.', 'pp'),
        x('Los viajes en grupo son ____.', 'agotadores', 'As viagens em grupo são cansativas.'),
      ],
    }),
    s('sudor', 'noun', {
      definition: 'líquido que sale por la piel con el calor',
      definitionPt: 'líquido que sai pela pele com o calor',
      translationPt: 'suor', english: 'sweat', gender: 'm', topics: ['health'],
      examples: [
        x('El ____ le caía por la frente.', 'sudor', 'O suor escorria pela testa dele.', 'im'),
        x('Lo ganó con ____ y lágrimas.', 'sudor', 'Ganhou com suor e lágrimas.', 'pp'),
        x('La camisa huele a ____.', 'sudor', 'A camisa cheira a suor.'),
      ],
    }),
    s('tatuaje', 'noun', {
      definition: 'dibujo permanente en la piel',
      definitionPt: 'desenho permanente na pele',
      translationPt: 'tatuagem', english: 'tattoo', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Se hizo un ____ en la espalda.', 'tatuaje', 'Fez uma tatuagem nas costas.', 'pp'),
        x('Tiene veinte ____ y cero arrepentimiento.', 'tatuajes', 'Tem vinte tatuagens e zero arrependimento.'),
        x('Ese ____ está mal escrito.', 'tatuaje', 'Essa tatuagem está escrita errado.'),
      ],
    }),
    s('desnudo', 'adjective', {
      definition: 'sin ropa',
      definitionPt: 'sem roupa',
      translationPt: 'nu, pelado', english: 'naked', topics: ['descriptions', 'health'],
      antonym: ['vestido', 'vestido'],
      examples: [
        x('En esta cala se puede nadar ____.', 'desnudo', 'Nesta enseada se pode nadar pelado.'),
        x('Salió con los pies ____.', 'desnudos', 'Saiu com os pés descalços.', 'pp'),
        x('La pared ____ parece triste.', 'desnuda', 'A parede nua parece triste.'),
      ],
    }),
    s('hippie', 'noun', {
      definition: 'persona de un movimiento de los sesenta que defendía la paz y la vida libre',
      definitionPt: 'pessoa de um movimento dos anos sessenta que defendia a paz e a vida livre',
      translationPt: 'hippie', english: 'hippie', gender: 'm', topics: ['people'],
      examples: [
        x('Los ____ llegaron en los sesenta.', 'hippies', 'Os hippies chegaram nos anos sessenta.', 'pp'),
        x('Mi tío es un ____ con hipoteca.', 'hippie', 'Meu tio é um hippie com financiamento.'),
        x('Un ____ alemán fundó el mercadillo.', 'hippie', 'Um hippie alemão fundou a feirinha.', 'pp'),
      ],
    }),
    s('pulsera', 'noun', {
      definition: 'adorno para la muñeca',
      definitionPt: 'enfeite para o pulso',
      translationPt: 'pulseira', english: 'bracelet', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Hace ____ con hilos de colores.', 'pulseras', 'Faz pulseiras com fios coloridos.'),
        x('Sin ____ no te dan bebidas.', 'pulsera', 'Sem pulseira não te dão bebidas.'),
        x('Me regaló una ____ de cuero.', 'pulsera', 'Ele me deu uma pulseira de couro.', 'pp'),
      ],
    }),
    s('relajado', 'adjective', {
      definition: 'tranquilo, sin tensión',
      definitionPt: 'tranquilo, sem tensão',
      translationPt: 'relaxado', english: 'relaxed', topics: ['feelings'],
      synonyms: { tranquilo: 'tranquilo' }, antonym: ['tenso', 'tenso'],
      examples: [
        x('Busco un ambiente más ____.', 'relajado', 'Procuro um ambiente mais relaxado.'),
        x('La vi ____ y contenta.', 'relajada', 'Eu a vi relaxada e contente.', 'pp'),
        x('Volvieron morenos y ____.', 'relajados', 'Voltaram bronzeados e relaxados.', 'pp'),
      ],
    }),
    s('ruidoso', 'adjective', {
      definition: 'que hace mucho ruido',
      definitionPt: 'que faz muito barulho',
      translationPt: 'barulhento', english: 'noisy', topics: ['descriptions'],
      antonym: ['silencioso', 'silencioso'],
      examples: [
        x('Es un bar muy ____ para hablar.', 'ruidoso', 'É um bar muito barulhento para conversar.'),
        x('La nevera es vieja y ____.', 'ruidosa', 'A geladeira é velha e barulhenta.'),
        x('Tengo vecinos ____ en verano.', 'ruidosos', 'Tenho vizinhos barulhentos no verão.'),
      ],
    }),
    s('pandilla', 'noun', {
      definition: 'grupo de amigos que salen juntos',
      definitionPt: 'grupo de amigos que saem juntos',
      translationPt: 'turma, galera', english: 'gang of friends', gender: 'f', topics: ['people'],
      examples: [
        x('Toda la ____ vino en barco.', 'pandilla', 'A turma toda veio de barco.', 'pp'),
        x('Éramos una ____ de siete.', 'pandilla', 'Éramos uma turma de sete.', 'im'),
        x('Las ____ se juntan en el puerto.', 'pandillas', 'As turmas se reúnem no porto.'),
      ],
    }),
    s('cigarrillo', 'noun', {
      definition: 'tubo fino de papel con tabaco',
      definitionPt: 'tubinho de papel com tabaco',
      translationPt: 'cigarro', english: 'cigarette', gender: 'm', topics: ['health', 'hobbies'],
      examples: [
        x('Apagó el ____ en la arena.', 'cigarrillo', 'Apagou o cigarro na areia.', 'pp'),
        x('Fumaba veinte ____ al día.', 'cigarrillos', 'Fumava vinte cigarros por dia.', 'im'),
        x('¿Me das un ____?', 'cigarrillo', 'Você me dá um cigarro?'),
      ],
    }),
    s('apetito', 'noun', {
      definition: 'ganas de comer',
      definitionPt: 'vontade de comer',
      translationPt: 'apetite', english: 'appetite', gender: 'm', topics: ['food', 'health'],
      synonyms: { hambre: 'fome' },
      examples: [
        x('El mar me abre el ____.', 'apetito', 'O mar me abre o apetite.'),
        x('Perdió el ____ por la fiebre.', 'apetito', 'Perdeu o apetite por causa da febre.', 'pp'),
        x('Los niños comen con buen ____.', 'apetito', 'As crianças comem com bom apetite.'),
      ],
    }),
    s('despierto', 'adjective', {
      definition: 'que no está durmiendo; también, listo',
      definitionPt: 'que não está dormindo; também, esperto',
      translationPt: 'acordado; esperto', english: 'awake; bright', topics: ['health', 'people'],
      antonym: ['dormido', 'dormindo'],
      examples: [
        x('¿Todavía estás ____?', 'despierto', 'Você ainda está acordado?'),
        x('Es una niña muy ____.', 'despierta', 'É uma menina muito esperta.'),
        x('A las seis seguíamos ____.', 'despiertos', 'Às seis ainda estávamos acordados.', 'im'),
      ],
    }),
    s('acostado', 'adjective', {
      definition: 'en la cama o en posición horizontal',
      definitionPt: 'na cama ou em posição horizontal',
      translationPt: 'deitado', english: 'lying down', topics: ['health', 'home'],
      synonyms: { tumbado: 'deitado' }, antonym: ['levantado', 'levantado'],
      examples: [
        x('Papá pasó el día ____.', 'acostado', 'Papai passou o dia deitado.', 'pp'),
        x('Los niños ya están ____.', 'acostados', 'As crianças já estão deitadas.'),
        x('La encontré ____ en el sofá.', 'acostada', 'Eu a encontrei deitada no sofá.', 'pp'),
      ],
    }),
    s('pudrir', 'verb', {
      definition: 'estropearse la comida o la madera, con mal olor',
      definitionPt: 'estragar-se a comida ou a madeira, com mau cheiro',
      translationPt: 'apodrecer', english: 'to rot', topics: ['food', 'nature'],
      examples: [
        x('La fruta se ____ con este calor.', 'pudre', 'A fruta apodrece com este calor.'),
        x('El agua ____ la madera del barco.', 'pudrió', 'A água apodreceu a madeira do barco.', 'pp'),
        x('El suelo del barco está ____.', 'podrido', 'O piso do barco está podre.'),
      ],
    }),
    s('descuidar', 'verb', {
      definition: 'no prestar la atención necesaria a algo',
      definitionPt: 'não dar a atenção necessária a algo',
      translationPt: 'descuidar', english: 'to neglect', topics: ['actions'],
      antonym: ['cuidar', 'cuidar'],
      examples: [
        x('No ____ a tus amigos.', 'descuides', 'Não descuide dos seus amigos.', 's'),
        x('____ su salud durante años.', 'Descuidó', 'Descuidou da saúde durante anos.', 'pp'),
        x('____ el jardín en invierno.', 'Descuidan', 'Descuidam do jardim no inverno.'),
      ],
    }),
    s('tranquilidad', 'noun', {
      definition: 'estado sin ruido ni preocupaciones',
      definitionPt: 'estado sem barulho nem preocupações',
      translationPt: 'tranquilidade', english: 'peace, calm', gender: 'f', topics: ['feelings'],
      synonyms: { calma: 'calma' },
      examples: [
        x('En invierno vuelve la ____.', 'tranquilidad', 'No inverno volta a tranquilidade.'),
        x('Lo hizo con toda ____.', 'tranquilidad', 'Fez isso com toda a tranquilidade.', 'pp'),
        x('Pagaría por una hora de ____.', 'tranquilidad', 'Eu pagaria por uma hora de tranquilidade.', 'c'),
      ],
    }),
    s('domicilio', 'noun', {
      definition: 'casa donde vive una persona, en lenguaje formal',
      definitionPt: 'casa onde uma pessoa mora, em linguagem formal',
      translationPt: 'domicílio', english: 'home address', gender: 'm', topics: ['home'],
      examples: [
        x('Escriba su ____ aquí.', 'domicilio', 'Escreva o seu domicílio aqui.', 'i'),
        x('Llevan la comida a ____.', 'domicilio', 'Entregam a comida em domicílio.'),
        x('Cambió de ____ tres veces.', 'domicilio', 'Mudou de domicílio três vezes.', 'pp'),
      ],
    }),
    s('mareado', 'adjective', {
      definition: 'con sensación de que todo gira o de vomitar',
      definitionPt: 'com sensação de que tudo gira ou de vomitar',
      translationPt: 'tonto, enjoado', english: 'dizzy, sick', topics: ['health'],
      examples: [
        x('Bajé del barco ____.', 'mareado', 'Desci do barco enjoado.', 'pp'),
        x('Me siento ____, necesito aire.', 'mareada', 'Estou me sentindo tonta, preciso de ar.'),
        x('Salieron ____ de tanto girar.', 'mareados', 'Saíram tontos de tanto girar.', 'pp'),
      ],
    }),
    s('escupir', 'verb', {
      definition: 'echar algo por la boca con fuerza',
      definitionPt: 'jogar algo pela boca com força',
      translationPt: 'cuspir', english: 'to spit', topics: ['actions'],
      examples: [
        x('____ el café: estaba salado.', 'Escupió', 'Cuspiu o café: estava salgado.', 'pp'),
        x('Prohibido ____ en el suelo.', 'escupir', 'Proibido cuspir no chão.', 'inf'),
        x('La llama ____ si se enfada.', 'escupe', 'A lhama cospe se fica brava.'),
      ],
    }),
    s('chillar', 'verb', {
      definition: 'gritar con voz muy aguda',
      definitionPt: 'gritar com voz muito aguda',
      translationPt: 'berrar, guinchar', english: 'to scream, to shriek', topics: ['communication'],
      synonyms: { gritar: 'gritar' },
      examples: [
        x('____ al ver la cucaracha.', 'Chilló', 'Berrou ao ver a barata.', 'pp'),
        x('No me ____, que te oigo.', 'chilles', 'Não berre comigo, que estou te ouvindo.', 's'),
        x('Las gaviotas ____ a las cinco.', 'chillan', 'As gaivotas guincham às cinco.'),
      ],
    }),
    s('caprichoso', 'adjective', {
      definition: 'que quiere cosas nuevas todo el tiempo y sin razón',
      definitionPt: 'que quer coisas novas o tempo todo e sem motivo',
      translationPt: 'cheio de vontades, caprichoso', english: 'capricious, fussy', topics: ['people'],
      examples: [
        x('Es un actor ____.', 'caprichoso', 'É um ator cheio de vontades.'),
        x('El viento aquí es ____.', 'caprichoso', 'O vento aqui é imprevisível.'),
        x('Fue una niña ____ y adorable.', 'caprichosa', 'Foi uma menina cheia de vontades e adorável.', 'pp'),
      ],
    }),
    s('intensamente', 'adverb', {
      definition: 'con mucha fuerza',
      definitionPt: 'com muita força',
      translationPt: 'intensamente', english: 'intensely', topics: ['descriptions'],
      examples: [
        x('Vivieron ____ aquel verano.', 'intensamente', 'Viveram intensamente aquele verão.', 'pp'),
        x('La luna brilla ____.', 'intensamente', 'A lua brilha intensamente.'),
        x('Me miró ____ y se rio.', 'intensamente', 'Olhou para mim intensamente e riu.', 'pp'),
      ],
    }),
    s('impulsivo', 'adjective', {
      definition: 'que actúa sin pensar',
      definitionPt: 'que age sem pensar',
      translationPt: 'impulsivo', english: 'impulsive', topics: ['people'],
      antonym: ['reflexivo', 'ponderado'],
      examples: [
        x('Soy ____ cuando viajo.', 'impulsiva', 'Sou impulsiva quando viajo.'),
        x('Fue un gesto ____.', 'impulsivo', 'Foi um gesto impulsivo.', 'pp'),
        x('Los compradores ____ vuelven sin dinero.', 'impulsivos', 'Os compradores impulsivos voltam sem dinheiro.'),
      ],
    }),
    s('túnica', 'noun', {
      definition: 'vestido largo y ancho',
      definitionPt: 'vestido comprido e largo',
      translationPt: 'túnica', english: 'tunic', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Se puso una ____ blanca.', 'túnica', 'Vestiu uma túnica branca.', 'pp'),
        x('Los romanos llevaban ____.', 'túnica', 'Os romanos usavam túnica.', 'im'),
        x('Vende ____ en el mercadillo.', 'túnicas', 'Vende túnicas na feirinha.'),
      ],
    }),
    s('juerga', 'noun', {
      definition: 'diversión con ruido y bebida (España)',
      definitionPt: 'diversão com barulho e bebida (Espanha)',
      translationPt: 'farra', english: 'partying, binge', gender: 'f', topics: ['hobbies'],
      synonyms: { fiesta: 'festa' },
      examples: [
        x('La ____ duró tres días.', 'juerga', 'A farra durou três dias.', 'pp'),
        x('Se fueron de ____ sin avisar.', 'juerga', 'Foram para a farra sem avisar.', 'pp'),
        x('Ya no estoy para ____.', 'juergas', 'Já não estou para farras.'),
      ],
    }),
    s('bronceado', 'adjective', {
      definition: 'con la piel morena por el sol',
      definitionPt: 'com a pele morena por causa do sol',
      translationPt: 'bronzeado', english: 'tanned', topics: ['descriptions', 'health'],
      synonyms: { moreno: 'moreno' }, antonym: ['pálido', 'pálido'],
      examples: [
        x('Volvió ____ y sin maleta.', 'bronceado', 'Voltou bronzeado e sem mala.', 'pp'),
        x('Tiene los hombros ____.', 'bronceados', 'Tem os ombros bronzeados.'),
        x('Posaba ____ frente al mar.', 'bronceada', 'Posava bronzeada em frente ao mar.', 'im'),
      ],
    }),
  ],
  ...ibizaTalk,
}
