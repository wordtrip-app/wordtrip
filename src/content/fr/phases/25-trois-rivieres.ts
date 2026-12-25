import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 25: Trois-Rivières. The port on the St. Lawrence: loading ships, factories, delays and
// connections. First city with conversations.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:01'].boss

export const phase25: Phase = {
  id: 'fr:b1:01',
  number: 25,
  cefr: 'B1',
  city: 'Trois-Rivières',
  region: 'Canadá',
  arrival: 'O micro-ônibus desce do navio num porto de rio, com guindastes, vapor e frio. Bem-vindo ao Canadá e ao B1: a partir daqui, os chefões não fazem prova escrita. Eles conversam.',
  senses: [
    s('charger', 'verb', {
      definition: 'mettre des choses lourdes dans un véhicule',
      definitionPt: 'pôr coisas pesadas num veículo',
      translationPt: 'carregar', english: 'to load', topics: ['actions', 'transport'],
      antonym: ['décharger', 'descarregar'],
      examples: [
        x('Les ouvriers ____ le bateau.', 'chargent', 'Os operários carregam o navio.'),
        x('On a ____ vingt tonnes de bois.', 'chargé', 'Carregamos vinte toneladas de madeira.', 'pc'),
        x('Il faut ____ le camion avant midi.', 'charger', 'É preciso carregar o caminhão antes do meio-dia.', 'inf'),
      ],
      explanation: {
        lead: '**Charger** é "carregar" um caminhão ou uma bateria. Carregar na mão é **porter**.',
        blocks: [
          block('Carregar o quê?', 'O francês separa os dois.', [
            ['**charger** mon téléphone', 'carregar o meu celular'],
            ['**porter** un sac', 'carregar uma sacola'],
          ]),
        ],
      },
    }),
    s('décharger', 'verb', {
      definition: "sortir les choses lourdes d'un véhicule",
      definitionPt: 'tirar as coisas pesadas de um veículo',
      translationPt: 'descarregar', english: 'to unload', topics: ['actions', 'transport'],
      antonym: ['charger', 'carregar'],
      examples: [
        x('Nous ____ la nuit.', 'déchargeons', 'Nós descarregamos à noite.'),
        x('Le navire sera là demain, on le ____ vite.', 'déchargera', 'O navio vai estar aqui amanhã, vamos descarregá-lo rápido.', 'f'),
        x('Aidez-moi à ____ ces sacs.', 'décharger', 'Me ajude a descarregar estes sacos.', 'inf'),
      ],
      explanation: {
        lead: '**Dé-** desfaz a ação, como o "des-" do português.',
        blocks: [
          block('Dé- = des-', 'O mesmo par em vários verbos.', [
            ['**dé**charger, **dé**faire', 'descarregar, desfazer'],
          ]),
        ],
      },
    }),
    s('transporter', 'verb', {
      definition: "porter des choses d'un lieu à un autre",
      definitionPt: 'levar coisas de um lugar a outro',
      translationPt: 'transportar', english: 'to transport', topics: ['transport'],
      examples: [
        x('Ce train ____ du blé.', 'transporte', 'Este trem transporta trigo.'),
        x('Avant, on ____ tout par le fleuve.', 'transportait', 'Antes, se transportava tudo pelo rio.', 'im'),
        x('Vous pouvez ____ une moto ?', 'transporter', 'O senhor pode transportar uma moto?', 'inf'),
      ],
      explanation: {
        lead: '**Transporter** é "transportar". O **"an"** é nasal e o "s" se ouve.',
        blocks: [
          block('Quem transporta', 'A profissão termina em -eur.', [
            ['un **transporteur**', 'um transportador'],
          ]),
        ],
      },
    }),
    s('embarquer', 'verb', {
      definition: 'monter dans un bateau ou un avion',
      definitionPt: 'subir num navio ou num avião',
      translationPt: 'embarcar', english: 'to board', topics: ['transport'],
      antonym: ['débarquer', 'desembarcar'],
      examples: [
        x('Nous ____ à six heures.', 'embarquons', 'Nós embarcamos às seis.'),
        x('Les voyageurs ont ____ sous la pluie.', 'embarqué', 'Os viajantes embarcaram na chuva.', 'pc'),
        x('Vous pourrez ____ dans dix minutes.', 'embarquer', 'Vocês vão poder embarcar em dez minutos.', 'inf'),
      ],
      explanation: {
        lead: '**Embarquer** é "embarcar". O "qu" soa sempre "k".',
        blocks: [
          block('O documento', 'O cartão para entrar no avião.', [
            ["une carte d'**embarquement**", 'um cartão de embarque'],
          ]),
        ],
      },
    }),
    s('débarquer', 'verb', {
      definition: "descendre d'un bateau ou arriver sans prévenir",
      definitionPt: 'descer de um navio ou chegar sem avisar',
      translationPt: 'desembarcar, aparecer de surpresa', english: 'to disembark', topics: ['transport'],
      antonym: ['embarquer', 'embarcar'],
      examples: [
        x('Ils ont ____ ce matin.', 'débarqué', 'Eles desembarcaram hoje de manhã.', 'pc'),
        x('Mon cousin ____ toujours sans prévenir.', 'débarque', 'O meu primo sempre aparece sem avisar.'),
        x('Tout le monde va ____ au port.', 'débarquer', 'Todo mundo vai desembarcar no porto.', 'inf'),
      ],
      explanation: {
        lead: 'Além de "desembarcar", **débarquer** é "aparecer do nada" na casa de alguém.',
        blocks: [
          block('Cair de paraquedas', 'Uso bem falado.', [
            ['tu **débarques** ou quoi ?', 'em que mundo você vive?'],
          ]),
        ],
      },
    }),
    s('déplacer', 'verb', {
      definition: 'mettre une chose à un autre endroit',
      definitionPt: 'pôr uma coisa em outro lugar',
      translationPt: 'deslocar, mudar de lugar', english: 'to move', topics: ['actions'],
      examples: [
        x('La grue ____ les caisses.', 'déplace', 'O guindaste desloca as caixas.'),
        x('Qui a ____ ma voiture ?', 'déplacé', 'Quem mudou o meu carro de lugar?', 'pc'),
        x('On doit ____ le rendez-vous.', 'déplacer', 'Temos que mudar a data do encontro.', 'inf'),
      ],
      explanation: {
        lead: '**Déplacer** é tirar de um lugar (place) e pôr em outro. Serve até para compromissos.',
        blocks: [
          block('Eu me desloco', 'Com "se", é a pessoa que se move.', [
            ['je me **déplace** à vélo', 'eu me locomovo de bicicleta'],
          ]),
        ],
      },
    }),
    s('retarder', 'verb', {
      definition: 'faire arriver plus tard',
      definitionPt: 'fazer chegar mais tarde',
      translationPt: 'atrasar', english: 'to delay', topics: ['time'],
      antonym: ['avancer', 'adiantar'],
      examples: [
        x('La neige ____ le départ.', 'retarde', 'A neve atrasa a partida.'),
        x('Le brouillard a ____ trois bateaux.', 'retardé', 'A neblina atrasou três navios.', 'pc'),
        x('Je ne veux pas vous ____.', 'retarder', 'Não quero atrasar vocês.', 'inf'),
      ],
      explanation: {
        lead: '**Retarder** é fazer atrasar. Quem chega atrasado **est en retard**.',
        blocks: [
          block('Atrasar e estar atrasado', 'Dois jeitos, a mesma família.', [
            ['ma montre **retarde**', 'o meu relógio atrasa'],
            ['je suis en **retard**', 'eu estou atrasado'],
          ]),
        ],
      },
    }),
    s('patienter', 'verb', {
      definition: 'attendre avec calme',
      definitionPt: 'esperar com calma',
      translationPt: 'aguardar', english: 'to wait patiently', topics: ['time'],
      synonyms: { attendre: 'esperar' },
      examples: [
        x("____ un instant, s'il vous plaît.", 'Patientez', 'Aguarde um instante, por favor.', 'i'),
        x('Nous avons ____ deux heures.', 'patienté', 'Nós aguardamos duas horas.', 'pc'),
        x('Un café pour ____ ?', 'patienter', 'Um café para aguardar?', 'inf'),
      ],
      explanation: {
        lead: '**Patienter** é o "aguardar" educado de telefone e recepção.',
        blocks: [
          block('Ter paciência', 'A palavra dentro do verbo.', [
            ['un peu de **patience** !', 'um pouco de paciência!'],
          ]),
        ],
      },
    }),
    s('franchir', 'verb', {
      definition: "passer de l'autre côté d'une limite",
      definitionPt: 'passar para o outro lado de um limite',
      translationPt: 'atravessar, transpor', english: 'to cross', topics: ['actions', 'places'],
      synonyms: { passer: 'passar' },
      examples: [
        x('Le camion ____ le pont.', 'franchit', 'O caminhão atravessa a ponte.'),
        x('Vous avez ____ la ligne rouge.', 'franchi', 'O senhor ultrapassou a linha vermelha.', 'pc'),
        x('Il reste un mur à ____.', 'franchir', 'Falta um muro para transpor.', 'inf'),
      ],
      explanation: {
        lead: '**Franchir** é passar uma barreira: ponte, porta, fronteira. Para rua, use **traverser**.',
        blocks: [
          block('Passar do limite', 'Também no sentido figurado.', [
            ['**franchir** la ligne', 'passar do limite'],
          ]),
        ],
      },
    }),
    s('accrocher', 'verb', {
      definition: 'fixer une chose à une autre',
      definitionPt: 'prender uma coisa a outra',
      translationPt: 'pendurar, engatar', english: 'to hang, to hook', topics: ['actions'],
      antonym: ['décrocher', 'soltar, tirar do gancho'],
      examples: [
        x('____ ton manteau derrière la porte.', 'Accroche', 'Pendure o seu casaco atrás da porta.', 'i'),
        x('On ____ la caisse à la grue.', 'accroche', 'A gente engata a caixa no guindaste.'),
        x("Il s'est ____ à la corde.", 'accroché', 'Ele se agarrou à corda.', 'pc'),
      ],
      explanation: {
        lead: '**Accrocher** tem um **croc**, um gancho: vale para quadro, reboque e casaco.',
        blocks: [
          block('Segura firme!', 'Com "se", é "aguentar firme".', [
            ['**accroche**-toi !', 'segura firme!'],
          ]),
        ],
      },
    }),
    s('ramener', 'verb', {
      definition: 'faire revenir une personne à un endroit',
      definitionPt: 'fazer uma pessoa voltar a um lugar',
      translationPt: 'levar de volta, trazer de volta', english: 'to bring back', topics: ['actions', 'transport'],
      examples: [
        x('Je te ____ chez toi.', 'ramène', 'Eu levo você de volta para casa.'),
        x('Le capitaine nous a ____ au port.', 'ramenés', 'O capitão nos trouxe de volta ao porto.', 'pc'),
        x('Tu peux me ____ ce soir ?', 'ramener', 'Você pode me levar de volta hoje à noite?', 'inf'),
      ],
      explanation: {
        lead: '**Ramener** é **re** + **amener**: levar de volta. É a frase de quem dá carona.',
        blocks: [
          block('Levar e trazer', 'O re- acrescenta a volta.', [
            ['**amener** un ami', 'trazer um amigo'],
            ['**ramener** un ami', 'levar um amigo de volta'],
          ]),
        ],
      },
    }),
    s('renverser', 'verb', {
      definition: "faire tomber quelqu'un ou un liquide",
      definitionPt: 'derrubar alguém ou um líquido',
      translationPt: 'derrubar, atropelar, derramar', english: 'to knock over', topics: ['actions'],
      examples: [
        x('Attention, tu vas ____ ton café !', 'renverser', 'Cuidado, você vai derramar o seu café!', 'inf'),
        x('Le chat a ____ le vase.', 'renversé', 'O gato derrubou o vaso.', 'pc'),
        x("Une voiture l'a ____ hier.", 'renversé', 'Um carro o atropelou ontem.', 'pc'),
      ],
      explanation: {
        lead: '**Renverser** é virar uma coisa: o copo, a cadeira e até o pedestre.',
        blocks: [
          block('Ser atropelado', 'O francês usa este verbo.', [
            ['se faire **renverser**', 'ser atropelado'],
          ]),
        ],
      },
    }),
    s('relier', 'verb', {
      definition: 'mettre deux lieux en contact',
      definitionPt: 'pôr dois lugares em contato',
      translationPt: 'ligar, unir', english: 'to connect', topics: ['places', 'transport'],
      antonym: ['séparer', 'separar'],
      examples: [
        x('Un pont ____ les deux rives.', 'relie', 'Uma ponte liga as duas margens.'),
        x('Le train ____ la ville à la capitale.', 'reliera', 'O trem vai ligar a cidade à capital.', 'f'),
        x("Cette route est ____ à l'autoroute.", 'reliée', 'Esta estrada está ligada à rodovia.'),
      ],
      explanation: {
        lead: '**Relier** é ligar dois pontos. Ligar para alguém é **appeler**; ligar a luz, **allumer**.',
        blocks: [
          block('Ligar: três verbos', 'O português usa um só.', [
            ['**relier** deux villes', 'ligar duas cidades'],
            ['**allumer** la lumière', 'ligar a luz'],
          ]),
        ],
      },
    }),
    s('directement', 'adverb', {
      definition: 'sans arrêt et sans détour',
      definitionPt: 'sem parada e sem desvio',
      translationPt: 'diretamente, direto', english: 'directly', topics: ['transport'],
      examples: [
        x('On va ____ au port.', 'directement', 'Vamos direto ao porto.', 'p', { wrong: ['rarement', 'lourdement', 'à peine'] }),
        x('Parlez-moi ____.', 'directement', 'Fale diretamente comigo.', 'i', { wrong: ['rarement', 'lourdement', 'vaguement'] }),
        x('Le bus passe ____ par le centre.', 'directement', 'O ônibus passa direto pelo centro.', 'p', { wrong: ['sincèrement', 'énormément', 'poliment'] }),
      ],
      explanation: {
        lead: '**Direct** no feminino, **directe**, mais **-ment**: "diretamente".',
        blocks: [
          block('Direto ao ponto', 'Como em português.', [
            ['va **droit au but**', 'vá direto ao ponto', 'va dʁwa o byt'],
          ]),
        ],
      },
    }),
    s('rapidement', 'adverb', {
      definition: 'en peu de temps',
      definitionPt: 'em pouco tempo',
      translationPt: 'rapidamente', english: 'quickly', topics: ['time'],
      synonyms: { vite: 'depressa' }, antonym: ['lentement', 'lentamente'],
      examples: [
        x("L'équipe travaille ____.", 'rapidement', 'A equipe trabalha rapidamente.', 'p', { wrong: ['rarement', 'doucement', 'mal'] }),
        x('Le brouillard est tombé ____.', 'rapidement', 'A neblina baixou rapidamente.', 'pc', { wrong: ['poliment', 'gentiment', 'cher'] }),
        x("Répondez-moi ____, s'il vous plaît.", 'rapidement', 'Responda rapidamente, por favor.', 'i', { wrong: ['lourdement', 'bruyamment', 'récemment'] }),
      ],
      explanation: {
        lead: 'Mesma ideia de **vite**, um pouco mais formal. O "t" do fim é mudo.',
        blocks: [
          block('Rápido em três níveis', 'Do falado ao escrito.', [
            ['**vite** !', 'rápido!'],
            ['**rapidement**', 'rapidamente'],
          ]),
        ],
      },
    }),
    s('au-delà', 'adverb', {
      definition: "plus loin, de l'autre côté",
      definitionPt: 'mais longe, do outro lado',
      translationPt: 'além', english: 'beyond', topics: ['places'],
      examples: [
        x('Le fleuve continue ____.', 'au-delà', 'O rio continua além.', 'p', { wrong: ['dehors', 'dedans', 'partout'] }),
        x("N'allez pas ____ du quai.", 'au-delà', 'Não vá além do cais.', 'i', { wrong: ['au-dessus', 'au milieu', 'autour'] }),
        x("____ de ce phare, c'est la mer.", 'Au-delà', 'Além deste farol, é o mar.', 'p', { wrong: ['Au milieu', 'À côté', 'Autour'] }),
      ],
      explanation: {
        lead: '**Au-delà** tem o **là**, "lá": é o que fica mais para lá.',
        blocks: [
          block('Além de', 'Pede "de" antes do lugar.', [
            ['**au-delà des** montagnes', 'além das montanhas'],
          ]),
        ],
      },
    }),
    s('lors', 'adverb', {
      definition: 'au moment de (toujours avec « de »)',
      definitionPt: 'no momento de (sempre com "de")',
      translationPt: 'durante, por ocasião de', english: 'during', topics: ['time'],
      examples: [
        x('Il est tombé ____ du chargement.', 'lors', 'Ele caiu durante o carregamento.', 'pc', { wrong: ['hors', 'loin', 'près'] }),
        x("____ de mon premier voyage, j'ai eu peur.", 'Lors', 'Na minha primeira viagem, eu tive medo.', 'pc', { wrong: ['Loin', 'Près', 'Hors'] }),
        x("On s'est connus ____ d'une fête.", 'lors', 'A gente se conheceu numa festa.', 'pc', { wrong: ['près', 'loin', 'autour'] }),
      ],
      explanation: {
        lead: '**Lors de** é o "durante" de notícia e de história. Na conversa, use **pendant**.',
        blocks: [
          block('Palavras parecidas', 'Cuidado com o "a" na frente.', [
            ["**lors** d'un voyage", 'durante uma viagem'],
            ['**alors**, on y va ?', 'então, vamos?'],
          ]),
        ],
      },
    }),
    s('quai', 'noun', {
      definition: "endroit où les bateaux ou les trains s'arrêtent",
      definitionPt: 'lugar onde os navios ou os trens param',
      translationPt: 'cais, plataforma', english: 'dock, platform', gender: 'm', topics: ['transport', 'places'],
      examples: [
        x('Le navire est déjà au ____.', 'quai', 'O navio já está no cais.'),
        x('Le train part du ____ numéro trois.', 'quai', 'O trem sai da plataforma três.'),
        x('Les ____ de Montréal sont très animés.', 'quais', 'Os cais de Montreal são muito animados.'),
      ],
      explanation: {
        lead: '**Quai** vale para o porto e para a estação. Diga "kê".',
        blocks: [
          block('Cais ou plataforma?', 'O contexto resolve.', [
            ['le train arrive au **quai** 2', 'o trem chega à plataforma 2', 'lə tʁɛ̃ aʁiv o kɛ dø'],
          ]),
        ],
      },
    }),
    s('marchandise', 'noun', {
      definition: "chose qu'on vend et qu'on transporte",
      definitionPt: 'coisa que se vende e se transporta',
      translationPt: 'mercadoria', english: 'goods', gender: 'f', topics: ['money', 'transport'],
      examples: [
        x('La ____ arrive par bateau.', 'marchandise', 'A mercadoria chega de navio.'),
        x('Où sont mes ____ ?', 'marchandises', 'Onde estão as minhas mercadorias?'),
        x('Un train de ____ traverse la ville.', 'marchandises', 'Um trem de carga atravessa a cidade.'),
      ],
      explanation: {
        lead: '**Marchandise** vem de **marchand**, o vendedor.',
        blocks: [
          block('Trem de quê?', 'Carga ou gente.', [
            ['un train de **marchandises**', 'um trem de carga'],
            ['un train de **voyageurs**', 'um trem de passageiros'],
          ]),
        ],
      },
    }),
    s('équipage', 'noun', {
      definition: 'toutes les personnes qui travaillent sur un bateau',
      definitionPt: 'todas as pessoas que trabalham num navio',
      translationPt: 'tripulação', english: 'crew', gender: 'm', topics: ['people', 'transport'],
      examples: [
        x("L'____ compte douze marins.", 'équipage', 'A tripulação tem doze marinheiros.'),
        x('Le capitaine remercie son ____.', 'équipage', 'O capitão agradece à sua tripulação.'),
        x('Deux ____ se relaient chaque semaine.', 'équipages', 'Duas tripulações se revezam toda semana.'),
      ],
      explanation: {
        lead: '**Équipage** é a "equipe" de um navio ou avião.',
        blocks: [
          block('Equipe e tripulação', 'A mesma raiz, usos diferentes.', [
            ['une **équipe** de foot', 'um time de futebol'],
            ["un **équipage** d'avion", 'uma tripulação de avião'],
          ]),
        ],
      },
    }),
    s('passager', 'noun', {
      definition: 'personne qui voyage sans conduire',
      definitionPt: 'pessoa que viaja sem dirigir',
      translationPt: 'passageiro', english: 'passenger', gender: 'm', topics: ['people', 'transport'],
      examples: [
        x('Chaque ____ montre son billet.', 'passager', 'Cada passageiro mostra a sua passagem.'),
        x('Les ____ attendent au chaud.', 'passagers', 'Os passageiros esperam no quentinho.'),
        x('Il manque un ____ !', 'passager', 'Falta um passageiro!'),
      ],
      explanation: {
        lead: '**Passager** é "passageiro". No feminino, **passagère**.',
        blocks: [
          block('Clandestino', 'Quem viaja escondido.', [
            ['un **passager** clandestin', 'um passageiro clandestino'],
          ]),
        ],
      },
    }),
    s('cabine', 'noun', {
      definition: 'petite chambre sur un bateau',
      definitionPt: 'quarto pequeno num navio',
      translationPt: 'cabine', english: 'cabin', gender: 'f', topics: ['transport', 'home'],
      examples: [
        x('Notre ____ est au fond du couloir.', 'cabine', 'A nossa cabine fica no fim do corredor.'),
        x('Il y a deux lits dans la ____.', 'cabine', 'Tem duas camas na cabine.'),
        x("Les ____ n'ont pas de fenêtre.", 'cabines', 'As cabines não têm janela.'),
      ],
      explanation: {
        lead: '**Cabine** é igual em português. Serve também para a cabine do piloto.',
        blocks: [
          block('Provador', 'Na loja de roupa.', [
            ["une **cabine** d'essayage", 'um provador'],
          ]),
        ],
      },
    }),
    s('ouvrier', 'noun', {
      definition: 'personne qui travaille de ses mains dans une fabrique',
      definitionPt: 'pessoa que trabalha com as mãos numa fábrica',
      translationPt: 'operário', english: 'factory worker', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Mon grand-père était ____.', 'ouvrier', 'O meu avô era operário.', 'im'),
        x("Les ____ commencent à l'aube.", 'ouvriers', 'Os operários começam de madrugada.'),
        x('Un ____ répare la grue.', 'ouvrier', 'Um operário conserta o guindaste.'),
      ],
      explanation: {
        lead: '**Ouvrier** vem da mesma raiz de "obra". No feminino, **ouvrière**.',
        blocks: [
          block('Palavra de obra', 'Repare na família.', [
            ['une **œuvre**', 'uma obra'],
            ['un **ouvrier**', 'um operário'],
          ]),
        ],
      },
    }),
    s('usine', 'noun', {
      definition: "grand bâtiment où l'on fabrique des choses",
      definitionPt: 'prédio grande onde se fabricam coisas',
      translationPt: 'fábrica', english: 'factory', gender: 'f', topics: ['work', 'places'],
      examples: [
        x('Cette ____ fabrique du papier.', 'usine', 'Esta fábrica produz papel.'),
        x("L'____ a fermé en 2002.", 'usine', 'A fábrica fechou em 2002.', 'pc'),
        x('Les ____ sont près du fleuve.', 'usines', 'As fábricas ficam perto do rio.'),
      ],
      explanation: {
        lead: 'Falso amigo: **usine** é "fábrica" de qualquer coisa, não só "usina".',
        blocks: [
          block('Usina elétrica', 'O francês usa outra palavra.', [
            ['une **centrale** électrique', 'uma usina elétrica'],
          ]),
        ],
      },
    }),
    s('industrie', 'noun', {
      definition: 'toutes les activités qui fabriquent des produits',
      definitionPt: 'todas as atividades que fabricam produtos',
      translationPt: 'indústria', english: 'industry', gender: 'f', topics: ['work'],
      examples: [
        x("L'____ du papier fait vivre la ville.", 'industrie', 'A indústria do papel sustenta a cidade.'),
        x("Elle travaille dans l'____ automobile.", 'industrie', 'Ela trabalha na indústria automobilística.'),
        x('Les nouvelles ____ polluent moins.', 'industries', 'As novas indústrias poluem menos.'),
      ],
      explanation: {
        lead: '**Industrie** é o setor inteiro. O prédio é **une usine**.',
        blocks: [
          block('Prédio ou setor?', 'Um cabe na foto, o outro não.', [
            ['visiter une **usine**', 'visitar uma fábrica'],
            ["l'**industrie** du film", 'a indústria do cinema'],
          ]),
        ],
      },
    }),
    s('horaire', 'noun', {
      definition: "tableau des heures de départ et d'arrivée",
      definitionPt: 'tabela das horas de partida e de chegada',
      translationPt: 'horário', english: 'schedule', gender: 'm', topics: ['time', 'transport'],
      examples: [
        x("Vous avez l'____ des trains ?", 'horaire', 'O senhor tem o horário dos trens?'),
        x('Mes ____ changent chaque semaine.', 'horaires', 'Os meus horários mudam toda semana.'),
        x('Quel ____ vous convient ?', 'horaire', 'Qual horário lhe convém?'),
      ],
      explanation: {
        lead: '**Horaire** é a tabela de horas. "Que horas são?" usa **heure**.',
        blocks: [
          block('Hora ou horário?', 'Não troque os dois.', [
            ['quelle **heure** est-il ?', 'que horas são?'],
            ["les **horaires** d'ouverture", 'os horários de funcionamento'],
          ]),
        ],
      },
    }),
    s('retard', 'noun', {
      definition: "temps perdu quand on arrive après l'heure",
      definitionPt: 'tempo perdido quando se chega depois da hora',
      translationPt: 'atraso', english: 'delay', gender: 'm', topics: ['time'],
      antonym: ['avance', 'antecedência'],
      examples: [
        x('Le bateau a deux heures de ____.', 'retard', 'O navio está com duas horas de atraso.'),
        x('Désolé pour mon ____ !', 'retard', 'Desculpe o meu atraso!'),
        x('Ces ____ coûtent cher.', 'retards', 'Esses atrasos custam caro.'),
      ],
      explanation: {
        lead: '**Retard** é "atraso". O "d" final é mudo.',
        blocks: [
          block('Estar atrasado', 'A expressão pronta usa "en".', [
            ['je suis en **retard**', 'estou atrasado'],
            ['je suis en **avance**', 'estou adiantado'],
          ]),
        ],
      },
    }),
    s('transport', 'noun', {
      definition: 'action de porter des personnes ou des choses ailleurs',
      definitionPt: 'ação de levar pessoas ou coisas a outro lugar',
      translationPt: 'transporte', english: 'transport', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ par fleuve est moins cher.', 'transport', 'O transporte pelo rio é mais barato.'),
        x('Je prends les ____ tous les jours.', 'transports', 'Eu pego transporte público todos os dias.'),
        x('Qui paie le ____ ?', 'transport', 'Quem paga o transporte?'),
      ],
      explanation: {
        lead: 'No plural, **les transports** são os ônibus, metrôs e trens da cidade.',
        blocks: [
          block('Transporte público', 'O nome completo.', [
            ['les **transports** en commun', 'o transporte público', 'le tʁɑ̃spɔʁ ɑ̃ kɔmœ̃'],
          ]),
        ],
      },
    }),
    s('entrepôt', 'noun', {
      definition: 'grand bâtiment pour garder des produits',
      definitionPt: 'prédio grande para guardar produtos',
      translationPt: 'galpão, depósito', english: 'warehouse', gender: 'm', topics: ['work', 'places'],
      examples: [
        x("L'____ est plein de blé.", 'entrepôt', 'O galpão está cheio de trigo.'),
        x("On garde les caisses à l'____.", 'entrepôt', 'Guardamos as caixas no depósito.'),
        x('Les anciens ____ sont devenus des cafés.', 'entrepôts', 'Os velhos galpões viraram cafés.', 'pc'),
      ],
      explanation: {
        lead: 'O **"ô"** esconde um "s": entrepôt é irmão de "entreposto".',
        blocks: [
          block('O chapéu esconde um "s"', 'Ache a palavra em português.', [
            ['un entrep**ô**t', 'um entrepo**s**to'],
            ['un h**ô**pital', 'um ho**s**pital'],
          ]),
        ],
      },
    }),
    s('tonne', 'noun', {
      definition: 'mille kilos',
      definitionPt: 'mil quilos',
      translationPt: 'tonelada', english: 'ton', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Cette caisse pèse une ____.', 'tonne', 'Esta caixa pesa uma tonelada.'),
        x('Le navire porte neuf mille ____.', 'tonnes', 'O navio leva nove mil toneladas.'),
        x("J'ai une ____ de travail !", 'tonne', 'Estou com uma tonelada de trabalho!'),
      ],
      explanation: {
        lead: '**Tonne** é "tonelada". O "nn" soa um "n" só, e o "o" é aberto.',
        blocks: [
          block('Um monte de', 'Exagero comum na conversa.', [
            ['des **tonnes** de choses à faire', 'um monte de coisas para fazer'],
          ]),
        ],
      },
    }),
    s('vapeur', 'noun', {
      definition: 'eau devenue gaz à cause de la chaleur',
      definitionPt: 'água que virou gás por causa do calor',
      translationPt: 'vapor', english: 'steam', gender: 'f', topics: ['nature'],
      examples: [
        x("La ____ sort de l'usine.", 'vapeur', 'O vapor sai da fábrica.'),
        x('Avant, il y avait des bateaux à ____.', 'vapeur', 'Antes, havia barcos a vapor.', 'im'),
        x('Je cuis les légumes à la ____.', 'vapeur', 'Eu cozinho os legumes no vapor.'),
      ],
      explanation: {
        lead: '**Vapeur** é feminino em francês: **la** vapeur.',
        blocks: [
          block('Troca de gênero', 'Palavras em -eur costumam ser femininas.', [
            ['**la** couleur, **la** chaleur', 'a cor, o calor'],
          ]),
        ],
      },
    }),
    s('trajet', 'noun', {
      definition: 'chemin entre deux lieux',
      definitionPt: 'caminho entre dois lugares',
      translationPt: 'trajeto, percurso', english: 'trip, route', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ dure quarante minutes.', 'trajet', 'O trajeto dura quarenta minutos.'),
        x('Je lis pendant le ____.', 'trajet', 'Eu leio durante o trajeto.'),
        x('Tous mes ____ passent par ce pont.', 'trajets', 'Todos os meus percursos passam por esta ponte.'),
      ],
      explanation: {
        lead: '**Trajet** é o caminho do dia a dia. Uma viagem de férias é **un voyage**.',
        blocks: [
          block('Trajeto ou viagem?', 'O tamanho decide.', [
            ['un **trajet** en bus', 'um percurso de ônibus'],
            ['un **voyage** au Canada', 'uma viagem ao Canadá'],
          ]),
        ],
      },
    }),
    s('arrêt', 'noun', {
      definition: "endroit où le bus s'immobilise",
      definitionPt: 'lugar onde o ônibus fica parado',
      translationPt: 'parada, ponto', english: 'stop', gender: 'm', topics: ['transport', 'places'],
      examples: [
        x('Je descends au prochain ____.', 'arrêt', 'Eu desço no próximo ponto.'),
        x("L'____ de bus est devant l'usine.", 'arrêt', 'O ponto de ônibus fica em frente à fábrica.'),
        x('Il y a trois ____ avant le port.', 'arrêts', 'Tem três paradas antes do porto.'),
      ],
      explanation: {
        lead: 'O **"ê"** de **arrêt** esconde o "s" de **arrestation**. O "t" é mudo.',
        blocks: [
          block('Sem parar', 'A expressão é muito usada.', [
            ['il parle sans **arrêt**', 'ele fala sem parar'],
          ]),
        ],
      },
    }),
    s('phare', 'noun', {
      definition: 'tour avec une lumière pour guider les bateaux',
      definitionPt: 'torre com uma luz para guiar os navios',
      translationPt: 'farol', english: 'lighthouse', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('Le ____ guide les marins.', 'phare', 'O farol guia os marinheiros.'),
        x('On voit le ____ de très loin.', 'phare', 'A gente vê o farol de muito longe.'),
        x('Allume tes ____, il fait nuit !', 'phares', 'Acenda os faróis, é noite!', 'i'),
      ],
      explanation: {
        lead: '**Phare** é o farol do mar e o do carro. O de trânsito é **un feu**.',
        blocks: [
          block('Farol: dois nomes', 'No Brasil, uma palavra só.', [
            ['les **phares** de la voiture', 'os faróis do carro'],
            ['un **feu** rouge', 'um sinal vermelho'],
          ]),
        ],
      },
    }),
    s('ancre', 'noun', {
      definition: 'objet lourd qui retient un bateau au fond',
      definitionPt: 'objeto pesado que segura um navio no fundo',
      translationPt: 'âncora', english: 'anchor', gender: 'f', topics: ['transport'],
      examples: [
        x("Le marin jette l'____.", 'ancre', 'O marinheiro lança a âncora.'),
        x('Cette ____ pèse deux tonnes.', 'ancre', 'Esta âncora pesa duas toneladas.'),
        x('Des ____ décorent le musée.', 'ancres', 'Âncoras enfeitam o museu.'),
      ],
      explanation: {
        lead: '**Ancre** (âncora) soa igual a **encre** (tinta de escrever).',
        blocks: [
          block('Mesmo som', 'Só a escrita separa.', [
            ["jeter l'**ancre**", 'lançar a âncora'],
            ["de l'**encre** noire", 'tinta preta'],
          ]),
        ],
      },
    }),
    s('sirène', 'noun', {
      definition: 'appareil qui fait un bruit très fort pour prévenir',
      definitionPt: 'aparelho que faz um barulho muito forte para avisar',
      translationPt: 'sirene, sereia', english: 'siren', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ annonce le départ.', 'sirène', 'A sirene anuncia a partida.'),
        x("On entend la ____ d'une ambulance.", 'sirène', 'Ouve-se a sirene de uma ambulância.'),
        x('Ma fille adore les ____ et les princesses.', 'sirènes', 'A minha filha adora sereias e princesas.'),
      ],
      explanation: {
        lead: '**Sirène** é a sirene e também a "sereia". O contexto diz qual das duas canta.',
        blocks: [
          block('Duas cantoras', 'Uma avisa, a outra encanta.', [
            ['la petite **sirène**', 'a pequena sereia'],
          ]),
        ],
      },
    }),
    s('couloir', 'noun', {
      definition: 'passage long et étroit dans un bâtiment',
      definitionPt: 'passagem longa e estreita num prédio',
      translationPt: 'corredor', english: 'hallway', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ est très étroit.', 'couloir', 'O corredor é muito estreito.'),
        x('Au bout du ____, tournez à gauche.', 'couloir', 'No fim do corredor, vire à esquerda.', 'i'),
        x('Les ____ du navire se ressemblent.', 'couloirs', 'Os corredores do navio são parecidos.'),
      ],
      explanation: {
        lead: '**Couloir** é "corredor". No avião, é o lugar do lado do corredor.',
        blocks: [
          block('Janela ou corredor?', 'A pergunta do avião.', [
            ['**couloir** ou fenêtre ?', 'corredor ou janela?'],
          ]),
        ],
      },
    }),
    s('rive', 'noun', {
      definition: "bord d'un fleuve",
      definitionPt: 'beira de um rio',
      translationPt: 'margem', english: 'bank', gender: 'f', topics: ['nature', 'places'],
      examples: [
        x('La ville est sur la ____ nord.', 'rive', 'A cidade fica na margem norte.'),
        x('Les deux ____ sont habitées.', 'rives', 'As duas margens são habitadas.'),
        x('On pique-nique au bord de la ____.', 'rive', 'Fazemos piquenique na beira da margem.'),
      ],
      explanation: {
        lead: '**Rive** é a margem do rio. A do mar é **la côte**.',
        blocks: [
          block('As margens de Paris', 'Elas têm nome próprio.', [
            ['la **rive** gauche', 'a margem esquerda'],
          ]),
        ],
      },
    }),
    s('surface', 'noun', {
      definition: "partie de dessus d'une chose",
      definitionPt: 'parte de cima de uma coisa',
      translationPt: 'superfície', english: 'surface', gender: 'f', topics: ['nature', 'descriptions'],
      antonym: ['fond', 'fundo'],
      examples: [
        x('Le bois flotte à la ____.', 'surface', 'A madeira boia na superfície.'),
        x('La ____ du fleuve est gelée.', 'surface', 'A superfície do rio está congelada.'),
        x('Nettoyez bien toutes les ____.', 'surfaces', 'Limpe bem todas as superfícies.', 'i'),
      ],
      explanation: {
        lead: '**Surface** é "superfície", bem mais curta.',
        blocks: [
          block('Hipermercado', 'O nome francês oficial.', [
            ['une grande **surface**', 'um hipermercado'],
          ]),
        ],
      },
    }),
    s('commerce', 'noun', {
      definition: "activité d'acheter et de vendre",
      definitionPt: 'atividade de comprar e vender',
      translationPt: 'comércio, loja', english: 'trade, store', gender: 'm', topics: ['money', 'places'],
      examples: [
        x('Le ____ fait vivre le port.', 'commerce', 'O comércio sustenta o porto.'),
        x('Il tient un petit ____ de vélos.', 'commerce', 'Ele tem uma pequena loja de bicicletas.'),
        x('Les ____ ferment à dix-huit heures.', 'commerces', 'As lojas fecham às seis da tarde.'),
      ],
      explanation: {
        lead: '**Un commerce** é também uma loja concreta, não só a atividade.',
        blocks: [
          block('O comerciante', 'Quem cuida da loja.', [
            ['un **commerçant**', 'um comerciante'],
          ]),
        ],
      },
    }),
    s('caisse', 'noun', {
      definition: "grande boîte solide ; aussi, l'endroit où l'on paie",
      definitionPt: 'caixa grande e firme; também, o lugar onde se paga',
      translationPt: 'caixa', english: 'crate, checkout', gender: 'f', topics: ['money', 'work'],
      examples: [
        x('Ces ____ viennent du Brésil.', 'caisses', 'Estas caixas vêm do Brasil.'),
        x("Payez à la ____, s'il vous plaît.", 'caisse', 'Pague no caixa, por favor.', 'i'),
        x('Il y a quoi dans cette ____ ?', 'caisse', 'O que tem nesta caixa?'),
      ],
      explanation: {
        lead: '**Caisse** é a caixa de madeira e o caixa da loja. A de papelão é **un carton**.',
        blocks: [
          block('Caixa: três nomes', 'Do tamanho e do material.', [
            ['une **boîte** de chocolats', 'uma caixa de chocolates'],
            ['une **caisse** de vin', 'uma caixa de vinho'],
            ['un **carton**', 'uma caixa de papelão'],
          ]),
        ],
      },
    }),
    s('conteneur', 'noun', {
      definition: 'très grande boîte en métal pour les navires',
      definitionPt: 'caixa de metal muito grande para os navios',
      translationPt: 'contêiner', english: 'container', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ est vide.', 'conteneur', 'O contêiner está vazio.'),
        x('La grue pose un ____ bleu.', 'conteneur', 'O guindaste põe um contêiner azul.'),
        x('Mille ____ attendent au soleil.', 'conteneurs', 'Mil contêineres esperam no sol.'),
      ],
      explanation: {
        lead: '**Conteneur** vem de **contenir**, "conter". O "-eur" soa como um "ê" com boca de "ô".',
        blocks: [
          block('Conter', 'O verbo por trás.', [
            ['ce sac **contient** quoi ?', 'o que esta sacola contém?'],
          ]),
        ],
      },
    }),
    s('camionnette', 'noun', {
      definition: 'petit camion',
      definitionPt: 'caminhão pequeno',
      translationPt: 'caminhonete, van', english: 'van', gender: 'f', topics: ['transport'],
      examples: [
        x('Sa ____ est toujours en panne.', 'camionnette', 'A van dele está sempre quebrada.'),
        x('On loue une ____ pour le week-end.', 'camionnette', 'Alugamos uma van para o fim de semana.'),
        x('Deux ____ bloquent la rue.', 'camionnettes', 'Duas vans bloqueiam a rua.'),
      ],
      explanation: {
        lead: 'O **-ette** diminui: camion, "caminhão"; camionnette, "caminhãozinho".',
        blocks: [
          block('-ette = -inha', 'Um sufixo que rende.', [
            ['une maison**nette**', 'uma casinha'],
            ['une fill**ette**', 'uma menininha'],
          ]),
        ],
      },
    }),
    s('disponible', 'adjective', {
      definition: "libre, qu'on peut utiliser",
      definitionPt: 'livre, que se pode usar',
      translationPt: 'disponível', english: 'available', topics: ['descriptions'],
      antonym: ['occupé', 'ocupado'],
      examples: [
        x('Il reste une cabine ____.', 'disponible', 'Resta uma cabine disponível.'),
        x('Vous êtes ____ demain ?', 'disponible', 'O senhor está disponível amanhã?'),
        x('Les billets sont ____ en ligne.', 'disponibles', 'As passagens estão disponíveis on-line.'),
      ],
      explanation: {
        lead: '**Disponible** termina em "-ible" onde o português tem "-ível".',
        blocks: [
          block('-ible = -ível', 'Troque e ganhe a palavra.', [
            ['poss**ible**, terr**ible**', 'poss**ível**, terr**ível**'],
          ]),
        ],
      },
    }),
    s('industriel', 'adjective', {
      definition: 'qui a beaucoup de fabriques',
      definitionPt: 'que tem muitas fábricas',
      translationPt: 'industrial', english: 'industrial', topics: ['work', 'descriptions'],
      examples: [
        x("C'est une ville ____.", 'industrielle', 'É uma cidade industrial.'),
        x('Le port ____ ne dort jamais.', 'industriel', 'O porto industrial nunca dorme.'),
        x('Ces quartiers ____ changent vite.', 'industriels', 'Esses bairros industriais mudam rápido.'),
      ],
      explanation: {
        lead: '**-iel** é o "-ial" do português. No feminino, dobra o "l": **-ielle**.',
        blocks: [
          block('-iel = -ial', 'Mais dois da família.', [
            ['offic**iel**', 'ofic**ial**'],
            ['essent**iel**', 'essenc**ial**'],
          ]),
        ],
      },
    }),
    s('régulier', 'adjective', {
      definition: 'qui se répète au même rythme',
      definitionPt: 'que se repete no mesmo ritmo',
      translationPt: 'regular', english: 'regular', topics: ['descriptions', 'time'],
      antonym: ['irrégulier', 'irregular'],
      examples: [
        x('Il y a un service ____ vers Québec.', 'régulier', 'Há um serviço regular para Quebec.'),
        x('Elle fait des visites ____.', 'régulières', 'Ela faz visitas regulares.'),
        x("Mon sommeil n'est pas ____.", 'régulier', 'O meu sono não é regular.'),
      ],
      explanation: {
        lead: '**Régulier** vira **régulière** no feminino, com "è" aberto.',
        blocks: [
          block('-ier, -ière', 'O par se repete.', [
            ['prem**ier**, prem**ière**', 'primeiro, primeira'],
          ]),
        ],
      },
    }),
    s('direct', 'adjective', {
      definition: "sans arrêt entre le départ et l'arrivée",
      definitionPt: 'sem parada entre a partida e a chegada',
      translationPt: 'direto', english: 'direct, nonstop', topics: ['transport', 'descriptions'],
      antonym: ['indirect', 'indireto'],
      examples: [
        x('Je cherche un vol ____.', 'direct', 'Procuro um voo direto.'),
        x("C'est la route la plus ____.", 'directe', 'É a estrada mais direta.'),
        x('Il est très ____ avec ses collègues.', 'direct', 'Ele é muito direto com os colegas.'),
      ],
      explanation: {
        lead: '**Direct** vale para o trem e para a pessoa sem rodeios. O "ct" se ouve.',
        blocks: [
          block('Ao vivo', 'Na TV e no rádio.', [
            ['en **direct** de Montréal', 'ao vivo de Montreal'],
          ]),
        ],
      },
    }),
    s('stable', 'adjective', {
      definition: 'qui ne bouge pas et ne change pas',
      definitionPt: 'que não se mexe e não muda',
      translationPt: 'estável', english: 'stable', topics: ['descriptions'],
      antonym: ['instable', 'instável'],
      examples: [
        x('Le bateau est bien ____.', 'stable', 'O barco está bem estável.'),
        x('Elle cherche un travail ____.', 'stable', 'Ela procura um trabalho estável.'),
        x('Les prix restent ____.', 'stables', 'Os preços continuam estáveis.'),
      ],
      explanation: {
        lead: '**Stable** é "estável": o francês não põe "e" antes do "st".',
        blocks: [
          block('Sem "e" na frente', 'Muitas palavras em st-, sp-, sc-.', [
            ['**sp**écial, **st**atue', 'especial, estátua'],
          ]),
        ],
      },
    }),
    s('solide', 'adjective', {
      definition: 'qui ne casse pas facilement',
      definitionPt: 'que não quebra com facilidade',
      translationPt: 'resistente, sólido', english: 'sturdy', topics: ['descriptions'],
      antonym: ['fragile', 'frágil'],
      examples: [
        x('Cette corde est ____.', 'solide', 'Esta corda é resistente.'),
        x('Il me faut une boîte ____.', 'solide', 'Preciso de uma caixa resistente.'),
        x('Ces vieilles machines sont ____.', 'solides', 'Estas máquinas velhas são resistentes.'),
      ],
      explanation: {
        lead: '**Solide** elogia tudo o que aguenta: cadeira, amizade, estômago.',
        blocks: [
          block('Amizade firme', 'Também para sentimentos.', [
            ['une amitié **solide**', 'uma amizade sólida'],
          ]),
        ],
      },
    }),
    s('immobile', 'adjective', {
      definition: 'qui ne bouge pas du tout',
      definitionPt: 'que não se mexe nada',
      translationPt: 'imóvel', english: 'motionless', topics: ['descriptions'],
      antonym: ['mobile', 'móvel'],
      examples: [
        x('La grue reste ____.', 'immobile', 'O guindaste continua imóvel.'),
        x('Ne bouge pas, reste ____ !', 'immobile', 'Não se mexa, fique imóvel!', 'i'),
        x('Les navires sont ____ dans la glace.', 'immobiles', 'Os navios estão imóveis no gelo.'),
      ],
      explanation: {
        lead: '**Immobile** é quem não se mexe. Um imóvel para morar é **un immeuble**.',
        blocks: [
          block('Imóvel: dois sentidos', 'Um parado, o outro à venda.', [
            ['rester **immobile**', 'ficar imóvel'],
            ['une agence **immobilière**', 'uma imobiliária'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Je suis en retard', {
      definition: "quand on arrive après l'heure",
      definitionPt: 'Você marcou às oito e já são oito e vinte.',
      translationPt: 'estou atrasado', english: "I'm late", topics: ['time'],
      example: { text: 'Désolé, je suis en ____ !', answer: 'retard', wrong: ['tard', 'regard', 'retour'], pt: 'Desculpe, estou atrasado!' },
      explanation: {
        lead: 'Em francês você **está em atraso**. **Tard** é outra coisa: "tarde".',
        blocks: [
          block('Tard ou en retard?', 'Hora avançada ou compromisso perdido.', [
            ['il est **tard**', 'é tarde'],
            ['il est en **retard**', 'ele está atrasado'],
          ]),
        ],
      },
    }),
    p('Ça ne fait rien', {
      definition: "pour dire que ce n'est pas grave",
      definitionPt: 'Alguém pede desculpas por uma bobagem.',
      translationPt: 'não faz mal', english: "It doesn't matter", topics: ['communication'],
      example: { text: 'Le bus était lent ? Ça ne fait ____.', answer: 'rien', wrong: ['bien', 'plus', 'tout'], pt: 'O ônibus estava lento? Não faz mal.' },
      explanation: {
        lead: 'Ao pé da letra, "isso não faz nada". Na fala, o **ne** some: ça fait rien.',
        blocks: [
          block('Sem problema', 'Três respostas educadas.', [
            ["ce n'est pas **grave**", 'não é grave'],
            ['pas de **souci** !', 'sem problema!'],
          ]),
        ],
      },
    }),
    p('Un coup de main', {
      definition: 'une aide rapide',
      definitionPt: 'Você não consegue levantar a caixa sozinho.',
      translationPt: 'uma mãozinha', english: 'a helping hand', topics: ['communication', 'actions'],
      example: { text: "C'est lourd ! Tu me donnes un coup de ____ ?", answer: 'main', wrong: ['mains', 'bras', 'pied'], pt: 'É pesado! Você me dá uma mãozinha?' },
      explanation: {
        lead: '**Coup** é "golpe", e entra em dezenas de expressões: coup de main é "uma mãozinha".',
        blocks: [
          block('Mais golpes', 'Cada um com a sua ideia.', [
            ['un **coup** de fil', 'um telefonema'],
            ["un **coup** d'œil", 'uma olhada'],
          ]),
        ],
      },
    }),
    p('Ça marche', {
      definition: 'pour accepter une idée ou un rendez-vous',
      definitionPt: 'O amigo propõe se encontrar às sete.',
      translationPt: 'combinado, beleza', english: 'That works', topics: ['communication'],
      example: { text: 'À sept heures au quai ? Ça ____ !', answer: 'marche', wrong: ['mange', 'marché', 'va'], pt: 'Às sete no cais? Combinado!' },
      explanation: {
        lead: '**Marcher** é "andar", mas também "funcionar". Por isso, "ça marche" é "combinado".',
        blocks: [
          block('Funciona?', 'O mesmo verbo para as máquinas.', [
            ['ça ne **marche** pas', 'não funciona'],
          ]),
        ],
      },
    }),
    p('Au fur et à mesure', {
      definition: "petit à petit, en même temps qu'une autre action",
      definitionPt: 'Você vai anotando as caixas enquanto elas chegam.',
      translationPt: 'aos poucos, à medida que', english: 'as you go along', topics: ['time'],
      example: { text: 'On compte les caisses au fur et à ____.', answer: 'mesure', wrong: ['main', 'maison', 'merveille'], pt: 'A gente conta as caixas à medida que chegam.' },
      explanation: {
        lead: '**Fur** não existe sozinho em francês moderno: só vive dentro desta expressão.',
        blocks: [
          block('Decore inteiro', 'É uma peça só.', [
            ['au fur et à **mesure** du voyage', 'ao longo da viagem', 'o fyʁ e a məzyʁ dy vwajaʒ'],
          ]),
        ],
      },
    }),
    p('Il était temps', {
      definition: 'quand une chose arrive enfin',
      definitionPt: 'O navio aparece depois de cinco horas.',
      translationPt: 'já era hora', english: 'It was about time', topics: ['time'],
      example: { text: 'Le bateau arrive enfin ! Il était ____ !', answer: 'temps', wrong: ['tant', 'tard', 'heure'], pt: 'O navio chega, enfim! Já era hora!' },
      explanation: {
        lead: '**Temps** é "tempo", mas aqui vira "hora". O "ps" é mudo.',
        blocks: [
          block('Está na hora de', 'No presente.', [
            ['il est **temps** de partir', 'está na hora de ir'],
          ]),
        ],
      },
    }),
    p('Prenez votre temps', {
      definition: "pour dire à quelqu'un de ne pas se presser",
      definitionPt: 'O cliente se desculpa por demorar a escolher.',
      translationPt: 'fique à vontade, sem pressa', english: 'Take your time', topics: ['communication', 'time'],
      example: { text: "Il n'y a pas de retard. Prenez votre ____.", answer: 'temps', wrong: ['temple', 'tant', 'heure'], pt: 'Não há atraso. Fique à vontade.' },
      explanation: {
        lead: 'Com amigos, **prends ton temps**. Com clientes, **prenez votre temps**.',
        blocks: [
          block('Tu ou vous', 'A mesma gentileza.', [
            ['**prends** ton temps', 'sem pressa (tu)'],
            ['**prenez** votre temps', 'sem pressa (vous)'],
          ]),
        ],
      },
    }),
    p('On est dans les temps', {
      definition: "quand on n'est pas en retard",
      definitionPt: 'Falta uma hora, e metade já está carregada.',
      translationPt: 'estamos no prazo', english: "We're on schedule", topics: ['time', 'work'],
      example: { text: 'Pas de panique, on est dans les ____.', answer: 'temps', wrong: ['heures', 'jours', 'champs'], pt: 'Sem pânico, estamos no prazo.' },
      explanation: {
        lead: '**Dans les temps**, no plural, é "dentro do prazo".',
        blocks: [
          block('A tempo', 'Duas expressões vizinhas.', [
            ['arriver à **temps**', 'chegar a tempo'],
          ]),
        ],
      },
    }),
    p("Je m'en occupe", {
      definition: "pour dire qu'on va faire un travail",
      definitionPt: 'Alguém precisa avisar o capitão, e você se oferece.',
      translationPt: 'eu cuido disso', english: "I'll take care of it", topics: ['communication', 'work'],
      example: { text: "Le passager perdu ? Je m'en ____.", answer: 'occupe', wrong: ['occupé', 'occuper', 'écoute'], pt: 'O passageiro perdido? Eu cuido disso.' },
      explanation: {
        lead: 'O **en** é "disso": eu me ocupo disso. Frase de gente que resolve.',
        blocks: [
          block('Quem cuida?', 'A pergunta e a resposta.', [
            ["qui s'en **occupe** ?", 'quem cuida disso?'],
            ["je m'en **occupe**", 'eu cuido disso'],
          ]),
        ],
      },
    }),
    p('Ça dépend', {
      definition: "quand il n'y a pas une seule réponse",
      definitionPt: 'Perguntam quanto tempo dura a travessia.',
      translationPt: 'depende', english: 'It depends', topics: ['communication'],
      example: { text: 'Combien de temps ? Ça ____ du vent.', answer: 'dépend', wrong: ['dépense', 'descend', 'défend'], pt: 'Quanto tempo? Depende do vento.' },
      explanation: {
        lead: '**Dépendre de**: em francês é com "de", como em português.',
        blocks: [
          block('Depende de quê?', 'O "de" muda com o artigo.', [
            ['ça **dépend** du temps', 'depende do tempo'],
            ['ça **dépend** de toi', 'depende de você'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('trois-rivieres-quai', 'Le passager perdu', {
      cefr: 'B1',
      summaryPt: 'No cais: o passageiro que falta, a cabine no fim do corredor e o ponto de ônibus',
      topics: ['transport', 'people'],
      dialogue: {
        scene: 'Tu travailles une journée au port, et une passagère cherche son navire.',
        scenePt: 'Você trabalha um dia no porto, e uma passageira procura o navio dela.',
        partner: { name: 'Odile, passagère pressée', icon: '👩🏼‍🦰' },
        turns: [
          { speaker: 'them', text: 'Pardon ! Mon bateau est parti ?', pt: 'Com licença! O meu navio já saiu?' },
          { speaker: 'you', text: 'Non, calmez-vous. Le navire est déjà au ____.', answer: 'quai', wrong: ['quais', 'qualité', 'quartier'], pt: 'Não, calma. O navio já está no cais.' },
          { speaker: 'them', text: "Ouf ! J'ai attendu le bus une heure.", pt: 'Ufa! Esperei o ônibus uma hora.' },
          { speaker: 'you', text: 'Le bus était lent ? Ça ne fait ____.', answer: 'rien', wrong: ['bien', 'plus', 'tout'], pt: 'O ônibus estava lento? Não faz mal.' },
          { speaker: 'them', text: 'Merci. Et où est ma chambre ?', pt: 'Obrigada. E onde é o meu quarto?' },
          { speaker: 'you', text: 'Au bout du ____, tournez à gauche.', answer: 'couloir', wrong: ['couloirs', 'couleur', 'courrier'], pt: 'No fim do corredor, vire à esquerda.' },
          { speaker: 'them', text: 'Tout le monde est déjà à bord ?', pt: 'Já está todo mundo a bordo?' },
          { speaker: 'you', text: "Presque. Il manque un ____ ! C'est vous !", answer: 'passager', wrong: ['passagers', 'paysage', 'passeport'], pt: 'Quase. Falta um passageiro! É a senhora!' },
          { speaker: 'them', text: "Ha ha ! J'arrive. Et après, pour rentrer en ville ?", pt: 'Ha, ha! Já vou. E depois, para voltar à cidade?' },
          { speaker: 'you', text: "Facile : l'____ de bus est devant l'usine.", answer: 'arrêt', wrong: ['arrêts', 'argent', 'arbre'], pt: 'Fácil: o ponto de ônibus fica em frente à fábrica.' },
          { speaker: 'them', text: 'Vous êtes un ange. Au revoir !', pt: 'O senhor é um anjo. Até logo!' },
          { speaker: 'you', text: 'Bon voyage !', pt: 'Boa viagem!', wrong: ['Bonne voyage !', 'Bon viage !', 'Bien voyage !'] },
        ],
      },
    }),
    frenchDialogue('trois-rivieres-camion', 'La camionnette de Réjean', {
      cefr: 'B1',
      summaryPt: 'A van enguiçada: as caixas do Brasil, a ajuda e o café',
      topics: ['transport', 'work'],
      dialogue: {
        scene: 'Réjean doit livrer des caisses, mais son moteur fume.',
        scenePt: 'Réjean precisa entregar caixas, mas o motor dele está soltando fumaça.',
        partner: { name: 'Réjean, livreur', icon: '🧑🏻‍🔧' },
        turns: [
          { speaker: 'them', text: 'Ah non ! Pas encore ce moteur !', pt: 'Ah, não! Esse motor de novo!' },
          { speaker: 'you', text: 'Pauvre Réjean ! Vous attendez depuis longtemps ?', pt: 'Coitado do Réjean! Está esperando há muito tempo?', wrong: ['Pauvre Réjean ! Vous attendez il y a longtemps ?', 'Pauvre Réjean ! Vous attendez pour longtemps ?', 'Pauvre Réjean ! Vous attendez de longtemps ?'] },
          { speaker: 'them', text: "Une heure. Et j'ai tout ça à livrer.", pt: 'Uma hora. E tenho tudo isto para entregar.' },
          { speaker: 'you', text: 'Il y a quoi dans cette ____ ?', answer: 'caisse', wrong: ['caisses', 'cause', 'café'], pt: 'O que tem nesta caixa?' },
          { speaker: 'them', text: "Du café. Regardez l'étiquette.", pt: 'Café. Olhe a etiqueta.' },
          { speaker: 'you', text: 'Incroyable ! Ces ____ viennent du Brésil.', answer: 'caisses', wrong: ['caisse', 'causes', 'cafés'], pt: 'Incrível! Estas caixas vêm do Brasil.' },
          { speaker: 'them', text: 'Vous êtes brésilien ? Alors aidez-moi !', pt: 'Você é brasileiro? Então me ajude!' },
          { speaker: 'you', text: 'Bien sûr. Il faut ____ le camion avant midi.', answer: 'charger', wrong: ['chargeons', 'chargez', 'chargions'], pt: 'Claro. É preciso carregar o caminhão antes do meio-dia.' },
          { speaker: 'them', text: "Oui, le camion rouge de mon frère. Attention, c'est lourd !", pt: 'É, o caminhão vermelho do meu irmão. Cuidado, é pesado!' },
          { speaker: 'you', text: "C'est lourd ! Tu me donnes un coup de ____ ?", answer: 'main', wrong: ['mains', 'bras', 'pied'], pt: 'É pesado! Você me dá uma mãozinha?' },
          { speaker: 'them', text: 'Avec plaisir. À trois : un, deux, trois !', pt: 'Com prazer. No três: um, dois, três!' },
          { speaker: 'you', text: 'Désolé, je suis en ____ ! Mais je reste !', answer: 'retard', wrong: ['tard', 'regard', 'retour'], pt: 'Desculpe, estou atrasado! Mas eu fico!' },
          { speaker: 'them', text: 'Un café pour vous, alors. Merci !', pt: 'Um café para você, então. Obrigado!' },
        ],
      },
    }),
    frenchDialogue('trois-rivieres-usine', "Le musée de l'usine", {
      cefr: 'B1',
      summaryPt: 'Visita à velha fábrica de papel: o avô operário, o vapor e os galpões que viraram cafés',
      topics: ['work', 'places'],
      dialogue: {
        scene: 'Une guide te montre une ancienne usine de papier.',
        scenePt: 'Uma guia mostra a você uma antiga fábrica de papel.',
        partner: { name: 'Huguette, guide du musée', icon: '👷🏼‍♀️' },
        turns: [
          { speaker: 'them', text: 'Bienvenue ! Vous connaissez déjà ce métier ?', pt: 'Bem-vindo! Já conhece este trabalho?' },
          { speaker: 'you', text: 'Un peu. Mon grand-père était ____.', answer: 'ouvrier', wrong: ['ouvriers', 'courrier', 'quartier'], pt: 'Um pouco. O meu avô era operário.' },
          { speaker: 'them', text: 'Comme le mien ! Ici, il y avait trois mille hommes.', pt: 'Como o meu! Aqui havia três mil homens.' },
          { speaker: 'you', text: "Et aujourd'hui, cette ____ fabrique du papier.", answer: 'usine', wrong: ['usines', 'cuisine', 'peine'], pt: 'E hoje, esta fábrica produz papel.' },
          { speaker: 'them', text: 'Non, plus maintenant. Tout est devenu un musée.', pt: 'Não, não mais. Tudo virou museu.' },
          { speaker: 'you', text: "Ah oui, je l'ai lu. L'____ a fermé en 2002.", answer: 'usine', wrong: ['usines', 'essence', 'urgence'], pt: 'Ah, é, eu li. A fábrica fechou em 2002.' },
          { speaker: 'them', text: "C'est ça. Regardez cette machine, elle marche encore.", pt: 'Isso. Olhe esta máquina, ela ainda funciona.' },
          { speaker: 'you', text: 'Elle est belle ! Ces vieilles machines sont ____.', answer: 'solides', wrong: ['solide', 'soldat', 'soleil'], pt: 'É linda! Estas máquinas velhas são resistentes.' },
          { speaker: 'them', text: 'Et ces grands bâtiments, là-bas ?', pt: 'E aqueles prédios grandes, ali?' },
          { speaker: 'you', text: 'Je sais ! Les anciens ____ sont devenus des cafés.', answer: 'entrepôts', wrong: ['entrepôt', 'endroits', 'enfants'], pt: 'Eu sei! Os velhos galpões viraram cafés.' },
          { speaker: 'them', text: 'Bravo ! Le premier café est pour moi.', pt: 'Parabéns! O primeiro café é por minha conta.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Le capitaine Gédéon attend son navire dans la brume du matin.',
      scenePt: 'O capitão Gédéon espera o navio dele na neblina da manhã.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Vous là-bas ! Vous cherchez du travail ?', pt: 'Você aí! Está procurando trabalho?' },
        { speaker: 'you', text: 'Oui ! Vous êtes ____ demain ?', answer: 'disponible', wrong: ['disponibles', 'difficile', 'diable'], pt: 'Estou! O senhor está disponível amanhã?' },
        { speaker: 'them', text: 'Je suis toujours libre pour le travail. Vous savez porter des sacs ?', pt: 'Eu estou sempre livre para o trabalho. Sabe carregar sacos?' },
        { speaker: 'you', text: 'Oui. Nous ____ la nuit.', answer: 'déchargeons', wrong: ['déchargent', 'décharge', 'décharger'], pt: 'Sei. Nós descarregamos à noite.' },
        { speaker: 'them', text: "Bien. Et pourquoi mon bateau n'est pas là ?", pt: 'Bom. E por que o meu navio não está aqui?' },
        { speaker: 'you', text: 'La neige ____ le départ.', answer: 'retarde', wrong: ['retardez', 'retardions', 'retardent'], pt: 'A neve atrasa a partida.' },
        { speaker: 'them', text: 'Encore ! Beaucoup ?', pt: 'De novo! Muito?' },
        { speaker: 'you', text: 'Un peu : le bateau a deux heures de ____.', answer: 'retard', wrong: ['retards', 'repas', 'retour'], pt: 'Um pouco: o navio está com duas horas de atraso.' },
        { speaker: 'them', text: 'Deux heures ! Je vais perdre patience.', pt: 'Duas horas! Vou perder a paciência.' },
        { speaker: 'you', text: 'Calmez-vous, capitaine. Un café pour ____ ?', answer: 'patienter', wrong: ['patiente', 'patientons', 'patientez'], pt: 'Calma, capitão. Um café para aguardar?' },
        { speaker: 'them', text: "Bon, d'accord. Avec du sucre. Attendez... quel est ce bruit ?", pt: 'Está bem. Com açúcar. Espere... que barulho é esse?' },
        { speaker: 'you', text: "C'est le port. La ____ annonce le départ.", answer: 'sirène', wrong: ['sirènes', 'silence', 'signe'], pt: 'É o porto. A sirene anuncia a partida.' },
        { speaker: 'them', text: "Non, c'est l'arrivée ! Regardez, c'est lui !", pt: 'Não, é a chegada! Olhe, é ele!' },
        { speaker: 'you', text: 'Le bateau arrive enfin ! Il était ____ !', answer: 'temps', wrong: ['tant', 'tard', 'heure'], pt: 'O navio chega, enfim! Já era hora!' },
        { speaker: 'them', text: 'Allez, tout le monde au travail !', pt: 'Vamos, todo mundo ao trabalho!' },
        { speaker: 'you', text: "D'accord ! On ____ la caisse à la grue.", answer: 'accroche', wrong: ['accrocher', 'accrochons', 'accrochez'], pt: 'Certo! A gente engata a caixa no guindaste.' },
        { speaker: 'them', text: 'Parfait. Vous êtes engagé pour la journée.', pt: 'Perfeito. Está contratado por hoje.' },
      ],
    },
    {
      scene: 'Le capitaine Gédéon te fait passer un petit examen sur le quai.',
      scenePt: 'O capitão Gédéon aplica uma pequena prova em você no cais.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Première question : que transporte ce navire ?', pt: 'Primeira pergunta: o que este navio transporta?' },
        { speaker: 'you', text: 'Du bois et du blé. Le navire porte neuf mille ____.', answer: 'tonnes', wrong: ['tonne', 'tortues', 'tomates'], pt: 'Madeira e trigo. O navio leva nove mil toneladas.' },
        { speaker: 'them', text: "Exact ! Et combien d'hommes à bord ?", pt: 'Exato! E quantos homens a bordo?' },
        { speaker: 'you', text: "L'____ compte douze marins.", answer: 'équipage', wrong: ['équipages', 'équipe', 'étage'], pt: 'A tripulação tem doze marinheiros.' },
        { speaker: 'them', text: 'Treize, avec le chat. Et comment on traverse le fleuve ?', pt: 'Treze, com o gato. E como se atravessa o rio?' },
        { speaker: 'you', text: "C'est facile : un pont ____ les deux rives.", answer: 'relie', wrong: ['relier', 'relions', 'reliez'], pt: 'É fácil: uma ponte liga as duas margens.' },
        { speaker: 'them', text: "Bien. Et là-bas, cette lumière, c'est quoi ?", pt: 'Bom. E ali, aquela luz, o que é?' },
        { speaker: 'you', text: 'Le ____ guide les marins.', answer: 'phare', wrong: ['phares', 'phrase', 'photo'], pt: 'O farol guia os marinheiros.' },
        { speaker: 'them', text: "Et après, qu'est-ce qu'il y a ?", pt: 'E depois, o que tem?' },
        { speaker: 'you', text: "____ de ce phare, c'est la mer.", answer: 'Au-delà', wrong: ['Au milieu', 'À côté', 'Autour'], pt: 'Além deste farol, é o mar.' },
        { speaker: 'them', text: 'Vous connaissez tout ! Et cette vieille chose, là ?', pt: 'Você conhece tudo! E esta coisa velha, aí?' },
        { speaker: 'you', text: 'Cette ____ pèse deux tonnes.', answer: 'ancre', wrong: ['ancres', 'année', 'arbre'], pt: 'Esta âncora pesa duas toneladas.' },
        { speaker: 'them', text: 'Presque ! Une tonne et demie. Et la grande caisse bleue ?', pt: 'Quase! Uma tonelada e meia. E a caixa azul grande?' },
        { speaker: 'you', text: 'Regardez, le ____ est vide.', answer: 'conteneur', wrong: ['conteneurs', 'cœur', 'couteau'], pt: 'Olhe, o contêiner está vazio.' },
        { speaker: 'them', text: 'Vide ? Où est mon café ?', pt: 'Vazio? Cadê o meu café?' },
        { speaker: 'you', text: "Le passager perdu ? Je m'en ____.", answer: 'occupe', wrong: ['occupé', 'occuper', 'écoute'], pt: 'O passageiro perdido? Eu cuido disso.' },
        { speaker: 'them', text: "J'aime cette phrase ! Examen réussi.", pt: 'Gosto dessa frase! Passou na prova.' },
      ],
    },
    {
      scene: "C'est l'heure du départ, et le capitaine Gédéon ne veut pas se presser.",
      scenePt: 'É hora da partida, e o capitão Gédéon não quer se apressar.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Vous partez déjà ? Le Québec est grand !', pt: 'Já vai embora? O Quebec é grande!' },
        { speaker: 'you', text: 'Je sais. Le ____ dure quarante minutes.', answer: 'trajet', wrong: ['trajets', 'train', 'tradition'], pt: 'Eu sei. O trajeto dura quarenta minutos.' },
        { speaker: 'them', text: 'Avec votre bus jaune ? Une heure, au moins !', pt: 'Com o seu ônibus amarelo? Uma hora, pelo menos!' },
        { speaker: 'you', text: 'Combien de temps ? Ça ____ du vent.', answer: 'dépend', wrong: ['dépense', 'descend', 'défend'], pt: 'Quanto tempo? Depende do vento.' },
        { speaker: 'them', text: 'Ha ha ! Bonne réponse. Et vous passez par où ?', pt: 'Ha, ha! Boa resposta. E vai por onde?' },
        { speaker: 'you', text: "Par ici : c'est la route la plus ____.", answer: 'directe', wrong: ['direct', 'directs', 'dimanche'], pt: 'Por aqui: é a estrada mais direta.' },
        { speaker: 'them', text: 'Attention, il y a de la glace partout.', pt: 'Cuidado, tem gelo em todo lugar.' },
        { speaker: 'you', text: 'Oui, la ____ du fleuve est gelée.', answer: 'surface', wrong: ['surfaces', 'sucre', 'succès'], pt: 'É, a superfície do rio está congelada.' },
        { speaker: 'them', text: 'Et mes amis ? Ils sont montés ?', pt: 'E os meus amigos? Eles subiram?' },
        { speaker: 'you', text: 'Pas encore. Nous ____ à six heures.', answer: 'embarquons', wrong: ['embarquent', 'embarque', 'embarquer'], pt: 'Ainda não. Nós embarcamos às seis.' },
        { speaker: 'them', text: 'À six heures ! Et tout le monde a son billet ?', pt: 'Às seis! E todo mundo tem passagem?' },
        { speaker: 'you', text: 'Oui. Chaque ____ montre son billet.', answer: 'passager', wrong: ['passagers', 'paysage', 'passeport'], pt: 'Tem. Cada passageiro mostra a sua passagem.' },
        { speaker: 'them', text: 'Et vous, un dernier café ? Vous êtes pressé ?', pt: 'E você, um último café? Está com pressa?' },
        { speaker: 'you', text: 'Non, pas de panique, on est dans les ____.', answer: 'temps', wrong: ['heures', 'jours', 'champs'], pt: 'Não, sem pânico, estamos no prazo.' },
        { speaker: 'them', text: 'Voilà un vrai marin ! Et ce soir, vous rentrez comment ?', pt: 'Eis um verdadeiro marinheiro! E hoje à noite, como você volta?' },
        { speaker: 'you', text: 'Avec vous ! Tu peux me ____ ce soir ?', answer: 'ramener', wrong: ['ramène', 'ramenons', 'ramenez'], pt: 'Com o senhor! Você pode me levar de volta hoje à noite?' },
        { speaker: 'them', text: 'Montez. Et accrochez-vous !', pt: 'Suba. E segure firme!' },
      ],
    },
  ],
}
