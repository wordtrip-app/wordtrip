import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 70: Toulouse. The pink city: planes, space and machines.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:20'].boss

export const phase70: Phase = {
  id: 'fr:b2:20',
  number: 70,
  cefr: 'B2',
  city: 'Toulouse',
  region: 'França',
  arrival: 'A cidade é toda de tijolos cor-de-rosa, e o céu está sempre ocupado. No aeródromo, uma mulher de macacão toma café em cima de uma asa. O micro-ônibus pergunta, baixinho, quanto custa uma hélice.',
  senses: [
    s('décoller', 'verb', {
      definition: 'quitter le sol, pour un avion ; aussi, enlever une chose collée',
      definitionPt: 'deixar o chão, no caso de um avião; também, tirar algo colado',
      translationPt: 'decolar, descolar', english: 'to take off', topics: ['transport', 'actions'],
      antonym: ['atterrir', 'pousar'],
      examples: [
        x('On ____ dans dix minutes, si Dieu veut.', 'décolle', 'A gente decola em dez minutos, se Deus quiser.'),
        x('Ses ventes ont ____ au printemps.', 'décollé', 'As vendas dele decolaram na primavera.', 'pc'),
        x("Impossible de ____ l'étiquette du prix.", 'décoller', 'Impossível descolar a etiqueta do preço.', 'inf'),
      ],
      explanation: {
        lead: '**Dé-** + **colle**: descolar-se da pista. Uma palavra para os dois verbos.',
        blocks: [
          block('A cola', 'Na escola.', [
            ['un tube de **colle**', 'um tubo de cola'],
          ]),
        ],
      },
    }),
    s('assembler', 'verb', {
      definition: 'mettre plusieurs pièces ensemble pour faire un objet',
      definitionPt: 'juntar várias peças para fazer um objeto',
      translationPt: 'montar', english: 'to assemble', topics: ['actions', 'work'],
      examples: [
        x("On ____ l'avion comme un gâteau.", 'assemble', 'A gente monta o avião como um bolo.'),
        x('Ils ont ____ les ailes hier.', 'assemblé', 'Eles montaram as asas ontem.', 'pc'),
        x('Il reste une vis après avoir tout ____.', 'assemblé', 'Sobrou um parafuso depois de montar tudo.'),
      ],
      explanation: {
        lead: 'Móvel em casa: **monter**. Gente se **rassemble**; peças se **assemblent**.',
        blocks: [
          block('Gente', 'Com dois "s" dobrados.', [
            ["qui se ressemble s'**assemble**", 'diga-me com quem andas...'],
          ]),
        ],
      },
    }),
    s('concevoir', 'verb', {
      definition: 'imaginer et préparer un projet ; aussi, faire un enfant',
      definitionPt: 'imaginar e preparar um projeto; também, gerar um filho',
      translationPt: 'conceber, projetar', english: 'to design', topics: ['actions', 'work'],
      examples: [
        x('Elle ____ des moteurs silencieux.', 'conçoit', 'Ela projeta motores silenciosos.'),
        x('Cet avion a été ____ sur une nappe.', 'conçu', 'Este avião foi projetado numa toalha de mesa.', 'pc'),
        x('Il faut dix ans pour ____ une aile.', 'concevoir', 'São necessários dez anos para projetar uma asa.', 'inf'),
      ],
      explanation: {
        lead: 'Irmão de **recevoir**: **je conçois**, **conçu**, com cedilha diante de "o" e "u".',
        blocks: [
          block('Cedilha', 'A mesma família.', [
            ["j'ai re**çu** ta lettre", 'recebi a sua carta'],
          ]),
        ],
      },
    }),
    s('tester', 'verb', {
      definition: 'essayer pour voir si ça marche',
      definitionPt: 'experimentar para ver se funciona',
      translationPt: 'testar', english: 'to test', topics: ['actions', 'work'],
      examples: [
        x("Izard ____ l'avion, puis le café.", 'teste', 'Izard testa o avião, depois o café.'),
        x("Tu l'as ____ avant de le vendre ?", 'testé', 'Você testou antes de vender?', 'pc'),
        x('On va ____ le siège éjectable. Qui vient ?', 'tester', 'Vamos testar o assento ejetável. Quem vem?', 'inf'),
      ],
      explanation: {
        lead: 'Vindo do inglês, mas **un test** existia: vaso de barro, para testar metais.',
        blocks: [
          block('O nome', 'Sem medo.', [
            ['un **test** de français', 'um teste de francês'],
          ]),
        ],
      },
    }),
    s('programmer', 'verb', {
      definition: 'écrire des instructions pour une machine ; aussi, prévoir',
      definitionPt: 'escrever instruções para uma máquina; também, planejar',
      translationPt: 'programar', english: 'to program', topics: ['actions', 'work'],
      examples: [
        x('Elle ____ le robot à danser la java.', 'programme', 'Ela programa o robô para dançar a java.'),
        x("J'ai ____ le réveil pour hier.", 'programmé', 'Programei o despertador para ontem.', 'pc'),
        x("On apprend à ____ dès l'école.", 'programmer', 'A gente aprende a programar desde a escola.', 'inf'),
      ],
      explanation: {
        lead: 'Quem faz isso: **un développeur**. O computador é **un ordinateur**, nome criado em 1955.',
        blocks: [
          block('A pessoa', 'De moletom.', [
            ['un **développeur**', 'um desenvolvedor'],
          ]),
        ],
      },
    }),
    s('automatiser', 'verb', {
      definition: 'faire faire un travail par des machines',
      definitionPt: 'fazer um trabalho ser feito por máquinas',
      translationPt: 'automatizar', english: 'to automate', topics: ['actions', 'work'],
      examples: [
        x('On ____ tout, sauf les excuses.', 'automatise', 'A gente automatiza tudo, menos as desculpas.'),
        x('Ils ont ____ la machine à café, drame.', 'automatisé', 'Automatizaram a máquina de café, que drama.', 'pc'),
        x('Peut-on ____ un sourire ?', 'automatiser', 'Dá para automatizar um sorriso?', 'inf'),
      ],
      explanation: {
        lead: '**-iser** faz verbo, como o nosso "-izar": **moderniser**, **organiser**.',
        blocks: [
          block('-iser', 'Com "s", som de "z".', [
            ['moderni**ser** la gare', 'modernizar a estação'],
          ]),
        ],
      },
    }),
    s('contrôler', 'verb', {
      definition: 'vérifier ; aussi, diriger',
      definitionPt: 'verificar; também, comandar',
      translationPt: 'controlar, conferir', english: 'to check, to control', topics: ['actions'],
      examples: [
        x('Elle ____ chaque boulon à la main.', 'contrôle', 'Ela confere cada porca à mão.'),
        x("On m'a ____ trois fois, à cause du casque.", 'contrôlé', 'Fui revistado três vezes, por causa do capacete.', 'pc'),
        x('Il ne peut pas ____ son rire en réunion.', 'contrôler', 'Ele não consegue controlar o riso na reunião.', 'inf'),
      ],
      explanation: {
        lead: 'Antes de tudo, é verificar: **contrôle des billets**. Na escola, **un contrôle** é uma prova.',
        blocks: [
          block('Na escola', 'Surpresa!', [
            ['un **contrôle** surprise', 'uma prova surpresa'],
          ]),
        ],
      },
    }),
    s('hélice', 'noun', {
      definition: 'pièce qui tourne pour faire avancer un avion ou un bateau',
      definitionPt: 'peça que gira para fazer avançar um avião ou barco',
      translationPt: 'hélice', english: 'propeller', gender: 'f', topics: ['transport'],
      examples: [
        x("L'____ tourne, tenez vos chapeaux.", 'hélice', 'A hélice está girando, segurem os chapéus.'),
        x('Une ____ au plafond, en guise de ventilateur.', 'hélice', 'Uma hélice no teto, servindo de ventilador.'),
        x('Deux ____ et beaucoup de confiance.', 'hélices', 'Duas hélices e muita confiança.'),
      ],
      explanation: {
        lead: 'Parente: **un hélicoptère**. E a escada **en hélice** é a caracol.',
        blocks: [
          block('O helicóptero', '"Asa que gira".', [
            ['un **hélicoptère**', 'um helicóptero'],
          ]),
        ],
      },
    }),
    s('réacteur', 'noun', {
      definition: "moteur puissant d'un avion",
      definitionPt: 'motor potente de um avião',
      translationPt: 'turbina, reator', english: 'jet engine', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ gauche chante plus fort.', 'réacteur', 'A turbina esquerda canta mais alto.'),
        x('Un oiseau est passé près du ____.', 'réacteur', 'Um pássaro passou perto da turbina.', 'pc'),
        x('Quatre ____, huit cents passagers.', 'réacteurs', 'Quatro turbinas, oitocentos passageiros.'),
      ],
      explanation: {
        lead: 'O avião a jato: **un avion à réaction**. O da usina: **un réacteur nucléaire**.',
        blocks: [
          block('O avião', 'A jato.', [
            ['un avion à **réaction**', 'um avião a jato'],
          ]),
        ],
      },
    }),
    s('satellite', 'noun', {
      definition: "objet qui tourne autour d'une planète",
      definitionPt: 'objeto que gira em volta de um planeta',
      translationPt: 'satélite', english: 'satellite', gender: 'm', topics: ['nature'],
      examples: [
        x('La Lune est notre plus vieux ____.', 'satellite', 'A Lua é o nosso satélite mais antigo.'),
        x('Le ____ voit mon jardin et mon linge.', 'satellite', 'O satélite vê o meu jardim e a minha roupa no varal.'),
        x('Des ____ fabriqués à Toulouse.', 'satellites', 'Satélites fabricados em Toulouse.'),
      ],
      explanation: {
        lead: 'Masculino com "-ite" no fim! O GPS europeu se chama **Galileo**.',
        blocks: [
          block('Na tevê', 'Ao vivo.', [
            ['en direct par **satellite**', 'ao vivo via satélite'],
          ]),
        ],
      },
    }),
    s('orbite', 'noun', {
      definition: "chemin d'un objet autour d'une planète ; aussi, trou de l'œil",
      definitionPt: 'caminho de um objeto em volta de um planeta; também, cavidade do olho',
      translationPt: 'órbita', english: 'orbit', gender: 'f', topics: ['nature'],
      examples: [
        x('La fusée est en ____, le chef respire.', 'orbite', 'O foguete está em órbita, o chefe respira.'),
        x('Une ____ dure quatre-vingt-dix minutes.', 'orbite', 'Uma órbita dura noventa minutos.'),
        x('Les yeux lui sortent des ____ !', 'orbites', 'Os olhos dele estão saltando das órbitas!'),
      ],
      explanation: {
        lead: 'Feminina, como a nossa. **Mettre sur orbite**: lançar uma carreira.',
        blocks: [
          block('Lançar', 'Uma cantora, por exemplo.', [
            ['**mettre** sur orbite', 'lançar, fazer decolar'],
          ]),
        ],
      },
    }),
    s('astronaute', 'noun', {
      definition: "personne qui voyage dans l'espace",
      definitionPt: 'pessoa que viaja no espaço',
      translationPt: 'astronauta', english: 'astronaut', gender: 'm', topics: ['work', 'nature'],
      examples: [
        x("L'____ a oublié ses clés sur Terre.", 'astronaute', 'O astronauta esqueceu as chaves na Terra.', 'pc'),
        x("Une ____ parle aux enfants de l'école.", 'astronaute', 'Uma astronauta fala com as crianças da escola.'),
        x('Les ____ grandissent de cinq centimètres là-haut.', 'astronautes', 'Os astronautas crescem cinco centímetros lá em cima.'),
      ],
      explanation: {
        lead: 'Cada país o seu: russo é **cosmonaute**, francês é **spationaute**, chinês é **taïkonaute**!',
        blocks: [
          block('O francês', 'Thomas Pesquet.', [
            ['un **spationaute**', 'um astronauta francês'],
          ]),
        ],
      },
    }),
    s('navette', 'noun', {
      definition: "véhicule qui fait des allers-retours ; aussi, vaisseau de l'espace",
      definitionPt: 'veículo que faz idas e voltas; também, nave do espaço',
      translationPt: 'ônibus de traslado, ônibus espacial', english: 'shuttle', gender: 'f', topics: ['transport'],
      examples: [
        x("La ____ de l'aéroport passe toutes les vingt minutes.", 'navette', 'O traslado do aeroporto passa a cada vinte minutos.'),
        x('Une ____ spatiale, pour voir la Terre en entier.', 'navette', 'Um ônibus espacial, para ver a Terra inteira.'),
        x('Les ____ sont gratuites le dimanche.', 'navettes', 'Os traslados são gratuitos aos domingos.'),
      ],
      explanation: {
        lead: 'Do tear: a peça que vai e volta. **Faire la navette**: viver indo e vindo.',
        blocks: [
          block('Indo e vindo', 'Entre casa e trabalho.', [
            ['je fais la **navette**', 'vivo num vaivém'],
          ]),
        ],
      },
    }),
    s('spatial', 'adjective', {
      definition: "qui concerne l'univers, loin de la Terre",
      definitionPt: 'que diz respeito ao universo, longe da Terra',
      translationPt: 'espacial', english: 'space', topics: ['nature', 'transport'],
      examples: [
        x("Un voyage ____, sans fenêtre qui s'ouvre.", 'spatial', 'Uma viagem espacial, sem janela que abre.'),
        x('La station ____ passe au-dessus de nous.', 'spatiale', 'A estação espacial passa acima de nós.'),
        x('Des repas ____ préparés par un chef étoilé.', 'spatiaux', 'Refeições espaciais preparadas por um chef estrelado.'),
      ],
      explanation: {
        lead: 'Som "spa-ciál": "ti" vira "s", como em **patient**. Plural **spatiaux**.',
        blocks: [
          block('O lugar', 'Sem "t".', [
            ["dans l'**espace**", 'no espaço'],
          ]),
        ],
      },
    }),
    s('hangar', 'noun', {
      definition: 'grand bâtiment pour ranger les avions',
      definitionPt: 'grande construção para guardar os aviões',
      translationPt: 'hangar', english: 'hangar', gender: 'm', topics: ['transport', 'home'],
      examples: [
        x('Le ____ est assez grand pour un nuage.', 'hangar', 'O hangar é grande o bastante para uma nuvem.'),
        x('Le bus dort dans le ____, très fier.', 'hangar', 'O ônibus dorme no hangar, muito orgulhoso.'),
        x('Trois ____ et un seul balai.', 'hangars', 'Três hangares e uma só vassoura.'),
      ],
      explanation: {
        lead: 'Palavra francesa que voou para o mundo. "H" aspirado: **le hangar**.',
        blocks: [
          block('Sem elisão', 'Como **le héros**.', [
            ['**le** hangar numéro deux', 'o hangar número dois'],
          ]),
        ],
      },
    }),
    s('tour de contrôle', 'noun', {
      definition: "haut bâtiment d'où l'on guide les avions",
      definitionPt: 'construção alta de onde se orientam os aviões',
      translationPt: 'torre de controle', english: 'control tower', gender: 'f', topics: ['transport', 'places'],
      examples: [
        x('La ____ ne répond plus. Pause café.', 'tour de contrôle', 'A torre de controle não responde mais. Pausa para o café.'),
        x('« Ici la ____, attachez vos chats. »', 'tour de contrôle', '"Aqui é a torre de controle, prendam os seus gatos."'),
        x('Deux ____, deux accents.', 'tours de contrôle', 'Duas torres de controle, dois sotaques.'),
      ],
      explanation: {
        lead: '**La tour**, torre; **le tour**, volta. O gênero muda tudo.',
        blocks: [
          block('La ou le?', 'Paris e bicicletas.', [
            ['**la** tour Eiffel, **le** Tour de France', 'a torre Eiffel, a Volta da França'],
          ]),
        ],
      },
    }),
    s('radar', 'noun', {
      definition: 'appareil qui détecte les objets à distance',
      definitionPt: 'aparelho que detecta os objetos a distância',
      translationPt: 'radar', english: 'radar', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ voit un oiseau ou une assiette.', 'radar', 'O radar vê um pássaro ou um prato.'),
        x("Un ____ sur la route : souris, c'est une photo !", 'radar', 'Um radar na estrada: sorria, é uma foto!', 'i'),
        x("Les ____ n'aiment pas les bus jaunes.", 'radars', 'Os radares não gostam de ônibus amarelos.'),
      ],
      explanation: {
        lead: 'É sigla inglesa. **Marcher au radar**: andar meio dormindo.',
        blocks: [
          block('Antes do café', 'No piloto automático.', [
            ['je marche au **radar**', 'estou no piloto automático'],
          ]),
        ],
      },
    }),
    s('cockpit', 'noun', {
      definition: 'place du pilote dans un avion',
      definitionPt: 'lugar do piloto num avião',
      translationPt: 'cabine de comando', english: 'cockpit', gender: 'm', topics: ['transport'],
      examples: [
        x("Le ____ a plus de boutons qu'un accordéon.", 'cockpit', 'A cabine tem mais botões que um acordeão.'),
        x('Interdit de manger dans le ____, sauf Izard.', 'cockpit', 'Proibido comer na cabine, exceto Izard.'),
        x('Deux ____ ouverts à la visite.', 'cockpits', 'Duas cabines abertas à visitação.'),
      ],
      explanation: {
        lead: 'Do inglês "rinha de galo"! O oficial é **le poste de pilotage**.',
        blocks: [
          block('O oficial', 'Nos anúncios.', [
            ['le **poste** de pilotage', 'a cabine de comando'],
          ]),
        ],
      },
    }),
    s('hôtesse', 'noun', {
      definition: "femme qui accueille les gens ou s'occupe des passagers",
      definitionPt: 'mulher que recebe as pessoas ou cuida dos passageiros',
      translationPt: 'comissária, recepcionista', english: 'flight attendant', gender: 'f', topics: ['work', 'transport'],
      examples: [
        x("L'____ montre les sorties avec grâce.", 'hôtesse', 'A comissária mostra as saídas com graça.'),
        x('Une ____ a calmé un bébé et son père.', 'hôtesse', 'Uma comissária acalmou um bebê e o pai dele.', 'pc'),
        x('Les ____ parlent quatre langues.', 'hôtesses', 'As comissárias falam quatro línguas.'),
      ],
      explanation: {
        lead: "Completo: **hôtesse de l'air**, com música dos anos oitenta. Quem recebe em casa é **l'hôte**.",
        blocks: [
          block('Em casa', 'Quem recebe e, veja só, quem é recebido!', [
            ['un **hôte** charmant', 'um anfitrião (ou hóspede) encantador'],
          ]),
        ],
      },
    }),
    s('steward', 'noun', {
      definition: "homme qui s'occupe des passagers d'un avion",
      definitionPt: 'homem que cuida dos passageiros de um avião',
      translationPt: 'comissário de bordo', english: 'steward', gender: 'm', topics: ['work', 'transport'],
      examples: [
        x('Le ____ sert du jus de tomate, mystère du ciel.', 'steward', 'O comissário serve suco de tomate, mistério do céu.'),
        x("Un ____ danse dans l'allée à minuit.", 'steward', 'Um comissário dança no corredor à meia-noite.'),
        x('Deux ____ pour fermer une valise.', 'stewards', 'Dois comissários para fechar uma mala.'),
      ],
      explanation: {
        lead: 'Para os dois sexos, hoje: **les PNC**, "pê-én-cê", no alto-falante.',
        blocks: [
          block('No alto-falante', 'Decole e escute.', [
            ['PNC aux **portes**', 'tripulação, portas em automático', 'peɛnse o pɔʁt'],
          ]),
        ],
      },
    }),
    s('turbulence', 'noun', {
      definition: "mouvement d'air qui secoue un avion",
      definitionPt: 'movimento de ar que sacode um avião',
      translationPt: 'turbulência', english: 'turbulence', gender: 'f', topics: ['transport', 'nature'],
      examples: [
        x('Une ____, et le café change de tasse.', 'turbulence', 'Uma turbulência, e o café troca de xícara.'),
        x('On traverse une zone de ____.', 'turbulences', 'Estamos atravessando uma zona de turbulência.'),
        x('La ____ a réveillé le pilote.', 'turbulence', 'A turbulência acordou o piloto.', 'pc'),
      ],
      explanation: {
        lead: 'Criança agitada também: **un enfant turbulent**.',
        blocks: [
          block('O pestinha', 'Fileira de trás.', [
            ['un enfant **turbulent**', 'uma criança levada'],
          ]),
        ],
      },
    }),
    s('escale', 'noun', {
      definition: 'arrêt pendant un voyage en avion ou en bateau',
      definitionPt: 'parada durante uma viagem de avião ou navio',
      translationPt: 'escala', english: 'layover', gender: 'f', topics: ['transport'],
      examples: [
        x('Une ____ de neuf heures à Francfort.', 'escale', 'Uma escala de nove horas em Frankfurt.'),
        x("Elle s'est mariée pendant l'____.", 'escale', 'Ela se casou durante a escala.', 'pc'),
        x('Deux ____ pour économiser dix euros.', 'escales', 'Duas escalas para economizar dez euros.'),
      ],
      explanation: {
        lead: 'De navio, era a escada de descer no porto. **Un vol direct** não tem.',
        blocks: [
          block('Sem parada', 'Mais caro.', [
            ['un vol sans **escale**', 'um voo sem escala'],
          ]),
        ],
      },
    }),
    s('décalage horaire', 'noun', {
      definition: "différence d'heure entre deux pays",
      definitionPt: 'diferença de hora entre dois países',
      translationPt: 'fuso horário, jet lag', english: 'time difference, jet lag', gender: 'm', topics: ['time', 'transport'],
      examples: [
        x('Avec le ____, je dîne au petit-déjeuner.', 'décalage horaire', 'Com o fuso, eu janto no café da manhã.'),
        x('Il y a cinq heures de ____ en été.', 'décalage horaire', 'Há cinco horas de diferença no verão.'),
        x('Mon chat aussi souffre du ____.', 'décalage horaire', 'O meu gato também sofre com o jet lag.'),
      ],
      explanation: {
        lead: '**Décalé** é também gente fora do comum: **un humour décalé**.',
        blocks: [
          block('Fora do comum', 'Elogio.', [
            ['un humour **décalé**', 'um humor inusitado'],
          ]),
        ],
      },
    }),
    s('technicien', 'noun', {
      definition: 'personne qui répare ou règle des machines',
      definitionPt: 'pessoa que conserta ou ajusta máquinas',
      translationPt: 'técnico', english: 'technician', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ arrive entre huit heures et Noël.', 'technicien', 'O técnico chega entre as oito e o Natal.'),
        x('Une ____ a trouvé la panne en souriant.', 'technicienne', 'Uma técnica achou o defeito sorrindo.', 'pc'),
        x('Les ____ écoutent le moteur les yeux fermés.', 'techniciens', 'Os técnicos ouvem o motor de olhos fechados.'),
      ],
      explanation: {
        lead: "Falso amigo: o técnico do time é **l'entraîneur**.",
        blocks: [
          block('Do time', 'Demitido na segunda.', [
            ["l'**entraîneur** de l'équipe", 'o técnico do time'],
          ]),
        ],
      },
    }),
    s('boulon', 'noun', {
      definition: 'grosse pièce de métal qui serre avec un écrou',
      definitionPt: 'peça grossa de metal que aperta com uma porca',
      translationPt: 'parafuso (com porca)', english: 'bolt', gender: 'm', topics: ['home', 'work'],
      examples: [
        x('Il manque un ____. Un petit. Ou un gros.', 'boulon', 'Falta um parafuso. Pequeno. Ou grande.'),
        x('Serre ce ____ avant de sourire.', 'boulon', 'Aperte este parafuso antes de sorrir.', 'i'),
        x('Trois mille ____, tous comptés.', 'boulons', 'Três mil parafusos, todos contados.'),
      ],
      explanation: {
        lead: '**Péter un boulon**: perder a cabeça. Nós perdemos o parafuso; eles o estouram.',
        blocks: [
          block('Surto', 'Na segunda-feira.', [
            ['il a pété un **boulon**', 'ele surtou'],
          ]),
        ],
      },
    }),
    s('vis', 'noun', {
      definition: "petit clou qu'on tourne",
      definitionPt: 'preguinho que se gira',
      translationPt: 'parafuso', english: 'screw', gender: 'f', topics: ['home', 'work'],
      examples: [
        x("Une ____ est tombée : d'où vient-elle ?", 'vis', 'Caiu um parafuso: de onde ele veio?', 'pc'),
        x("Tourne la ____ à droite, l'autre droite !", 'vis', 'Gire o parafuso para a direita, a outra direita!', 'i'),
        x('Des ____ de trois tailles, aucune ne va.', 'vis', 'Parafusos de três tamanhos, nenhum serve.'),
      ],
      explanation: {
        lead: 'O "s" se pronuncia: "viss". **Tu vis** (viver), sem o "s". A chave: **un tournevis**.',
        blocks: [
          block('A ferramenta', 'Tourne + vis.', [
            ['un **tournevis**', 'uma chave de fenda'],
          ]),
        ],
      },
    }),
    s('robot', 'noun', {
      definition: 'machine qui travaille toute seule',
      definitionPt: 'máquina que trabalha sozinha',
      translationPt: 'robô', english: 'robot', gender: 'm', topics: ['work', 'home'],
      examples: [
        x("Le ____ passe l'aspirateur sur le chat.", 'robot', 'O robô passa o aspirador no gato.'),
        x('Un ____ de cuisine plus intelligent que moi.', 'robot', 'Um processador de cozinha mais inteligente que eu.'),
        x('Les ____ ne prennent pas de pause café, eux.', 'robots', 'Os robôs não fazem pausa para o café, eles não.'),
      ],
      explanation: {
        lead: 'Palavra tcheca, "trabalho forçado", de uma peça de 1920. "T" mudo: "rô-bô".',
        blocks: [
          block('Na internet', 'Marque a caixinha.', [
            ['je ne suis pas un **robot**', 'não sou um robô'],
          ]),
        ],
      },
    }),
    s('logiciel', 'noun', {
      definition: 'programme pour un ordinateur',
      definitionPt: 'programa para um computador',
      translationPt: 'software', english: 'software', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ veut une mise à jour, maintenant.', 'logiciel', 'O software quer uma atualização, agora.'),
        x('Un ____ libre écrit par des bénévoles.', 'logiciel', 'Um software livre escrito por voluntários.'),
        x('Deux ____ qui refusent de se parler.', 'logiciels', 'Dois softwares que se recusam a conversar.'),
      ],
      explanation: {
        lead: 'Criado nos anos 70 com **logique**, contra o inglês. O hardware: **le matériel**.',
        blocks: [
          block('Lógica', 'A palavra-mãe.', [
            ["c'est **logique**", 'é lógico'],
          ]),
        ],
      },
    }),
    s('hublot', 'noun', {
      definition: "petite fenêtre ronde d'un avion ou d'un bateau",
      definitionPt: 'janelinha redonda de um avião ou barco',
      translationPt: 'escotilha, janelinha', english: 'porthole, airplane window', gender: 'm', topics: ['transport'],
      examples: [
        x('Côté ____, pour voir les nuages.', 'hublot', 'Na janela, para ver as nuvens.'),
        x('Le nez collé au ____, il voit sa maison.', 'hublot', 'Com o nariz colado na janelinha, ele vê a casa dele.'),
        x('Le ____ de la machine à laver montre mon pull rose.', 'hublot', 'O visor da máquina de lavar mostra o meu suéter rosa.'),
      ],
      explanation: {
        lead: 'Ao marcar o assento: **hublot ou couloir ?** "H" aspirado.',
        blocks: [
          block('No check-in', 'Decida rápido.', [
            ['**hublot** ou couloir ?', 'janela ou corredor?'],
          ]),
        ],
      },
    }),
    s('aéronautique', 'noun', {
      definition: 'science et industrie des avions',
      definitionPt: 'ciência e indústria dos aviões',
      translationPt: 'aeronáutica', english: 'aeronautics', gender: 'f', topics: ['transport', 'work'],
      examples: [
        x("L'____ fait vivre la moitié de la ville.", 'aéronautique', 'A aeronáutica sustenta metade da cidade.'),
        x("Il travaille dans l'____, il plie du métal.", 'aéronautique', 'Ele trabalha na aeronáutica, dobra metal.'),
        x("L'____ a commencé avec deux vélos et un rêve.", 'aéronautique', 'A aeronáutica começou com duas bicicletas e um sonho.', 'pc'),
      ],
      explanation: {
        lead: 'Aqui, a discussão é antiga: Clément Ader, Santos Dumont ou os irmãos Wright?',
        blocks: [
          block('O brasileiro', 'Voou em Paris, em 1906.', [
            ['Santos-Dumont a **volé** à Paris', 'Santos Dumont voou em Paris', 'sɑ̃tos dymɔ̃ a vɔle a paʁi'],
          ]),
        ],
      },
    }),
    s('pointu', 'adjective', {
      definition: 'qui finit en pointe ; aussi, très spécialisé',
      definitionPt: 'que termina em ponta; também, muito especializado',
      translationPt: 'pontudo, especializado', english: 'pointed, specialized', topics: ['descriptions'],
      antonym: ['rond', 'redondo'],
      examples: [
        x('Le nez ____ du Concorde se baissait.', 'pointu', 'O nariz pontudo do Concorde se abaixava.', 'im'),
        x('Une question ____ sur les vis allemandes.', 'pointue', 'Uma pergunta muito específica sobre parafusos alemães.'),
        x('Des chaussures ____ pour impressionner.', 'pointues', 'Sapatos pontudos para impressionar.'),
      ],
      explanation: {
        lead: "Para quem é do Sul, os parisienses falam com **l'accent pointu**, o sotaque pontudo!",
        blocks: [
          block('O sotaque de Paris', 'Visto do Sul.', [
            ["l'accent **pointu**", 'o sotaque parisiense'],
          ]),
        ],
      },
    }),
    s('fiable', 'adjective', {
      definition: 'à qui on peut faire confiance',
      definitionPt: 'em que se pode confiar',
      translationPt: 'confiável', english: 'reliable', topics: ['descriptions'],
      antonym: ['douteux', 'duvidoso'],
      examples: [
        x('Une voiture ____, mais moche comme un pou.', 'fiable', 'Um carro confiável, mas feio de doer.'),
        x('Mes sources sont ____ : ma tante.', 'fiables', 'As minhas fontes são confiáveis: a minha tia.'),
        x('Il est ____ à cent pour cent, sauf le vendredi.', 'fiable', 'Ele é cem por cento confiável, menos às sextas.'),
      ],
      explanation: {
        lead: 'Da mesma raiz de "fiar-se". O nome: **la fiabilité**.',
        blocks: [
          block('Fiar-se', 'Com cuidado.', [
            ['ne te **fie** pas aux apparences', 'não se fie nas aparências'],
          ]),
        ],
      },
    }),
    s('innovant', 'adjective', {
      definition: 'qui apporte quelque chose de nouveau',
      definitionPt: 'que traz algo novo',
      translationPt: 'inovador', english: 'innovative', topics: ['descriptions'],
      antonym: ['classique', 'clássico'],
      examples: [
        x('Un avion ____ qui boit moins.', 'innovant', 'Um avião inovador que bebe menos.'),
        x('Une idée ____ : lire le manuel.', 'innovante', 'Uma ideia inovadora: ler o manual.'),
        x('Des solutions ____ et du ruban adhésif.', 'innovantes', 'Soluções inovadoras e fita adesiva.'),
      ],
      explanation: {
        lead: '**-ant** é o "-ante" ou "-dor": **charmant**, **fatigant**.',
        blocks: [
          block('Novo', 'A raiz.', [
            ['une idée **neuve**', 'uma ideia nova'],
          ]),
        ],
      },
    }),
    s('supersonique', 'adjective', {
      definition: 'plus rapide que le son',
      definitionPt: 'mais rápido que o som',
      translationPt: 'supersônico', english: 'supersonic', topics: ['descriptions', 'transport'],
      antonym: ['lent', 'lento'],
      examples: [
        x('Un vol ____ Paris-New York en trois heures et demie.', 'supersonique', 'Um voo supersônico Paris-Nova York em três horas e meia.'),
        x("Un serveur ____, l'addition d'abord.", 'supersonique', 'Um garçom supersônico, a conta primeiro.'),
        x('Des avions ____, des vitres qui tremblent.', 'supersoniques', 'Aviões supersônicos, vidros que tremem.'),
      ],
      explanation: {
        lead: '**Sonique**, de **son**, som. Quando passa a barreira: **un bang**!',
        blocks: [
          block('A barreira', 'Os vidros sabem.', [
            ['le mur du **son**', 'a barreira do som'],
          ]),
        ],
      },
    }),
    s('prototype', 'noun', {
      definition: "premier modèle d'une machine",
      definitionPt: 'primeiro modelo de uma máquina',
      translationPt: 'protótipo', english: 'prototype', gender: 'm', topics: ['work'],
      examples: [
        x("Le ____ fonctionne, mais à l'envers.", 'prototype', 'O protótipo funciona, mas ao contrário.'),
        x('Un ____ de bus volant, jaune bien sûr.', 'prototype', 'Um protótipo de ônibus voador, amarelo, claro.'),
        x('Trois ____ cassés, un sourire intact.', 'prototypes', 'Três protótipos quebrados, um sorriso intacto.'),
      ],
      explanation: {
        lead: '**Proto-**, primeiro. **Un type**, sozinho, é "um cara"!',
        blocks: [
          block('Um cara', 'Informal.', [
            ['un **type** bizarre', 'um cara esquisito'],
          ]),
        ],
      },
    }),
    s('brique', 'noun', {
      definition: 'bloc de terre cuite pour construire ; aussi, boîte de lait ou de jus',
      definitionPt: 'bloco de barro cozido para construir; também, caixa de leite ou de suco',
      translationPt: 'tijolo, caixinha', english: 'brick, carton', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('Une ville en ____ roses au coucher du soleil.', 'briques', 'Uma cidade de tijolos cor-de-rosa ao pôr do sol.'),
        x('La dernière ____ a été posée de travers.', 'brique', 'O último tijolo foi colocado torto.', 'pc'),
        x('Une ____ de lait dans le cockpit.', 'brique', 'Uma caixinha de leite na cabine.'),
      ],
      explanation: {
        lead: 'Aqui o tijolo tem forma de panqueca grossa: a pedra era cara e distante.',
        blocks: [
          block('Leite', 'Na geladeira.', [
            ['une **brique** de lait', 'uma caixinha de leite'],
          ]),
        ],
      },
    }),
    s('gravité', 'noun', {
      definition: 'force qui attire vers le sol ; aussi, caractère sérieux',
      definitionPt: 'força que puxa para o chão; também, caráter sério',
      translationPt: 'gravidade', english: 'gravity', gender: 'f', topics: ['nature'],
      examples: [
        x('Sans ____, la soupe se promène.', 'gravité', 'Sem gravidade, a sopa passeia.'),
        x('La ____ de la situation : plus de biscuits.', 'gravité', 'A gravidade da situação: acabaram os biscoitos.'),
        x("L'accident est sans ____.", 'gravité', 'O acidente não foi grave.'),
      ],
      explanation: {
        lead: 'Um físico diz **la pesanteur**. **C\'est pas grave !**: "não faz mal!".',
        blocks: [
          block('Não faz mal', 'Vinte vezes por dia.', [
            ["c'est pas **grave** !", 'não tem problema!'],
          ]),
        ],
      },
    }),
    s('lancement', 'noun', {
      definition: "fait d'envoyer une fusée ou de présenter un nouveau produit",
      definitionPt: 'ato de enviar um foguete ou apresentar um novo produto',
      translationPt: 'lançamento', english: 'launch', gender: 'm', topics: ['work', 'nature'],
      examples: [
        x('Le ____ est reporté : il pleut.', 'lancement', 'O lançamento foi adiado: está chovendo.'),
        x('Au ____, tout le monde retient son souffle.', 'lancement', 'No lançamento, todo mundo prende a respiração.'),
        x('Deux ____ ratés, puis le bon.', 'lancements', 'Dois lançamentos fracassados, depois o certo.'),
      ],
      explanation: {
        lead: 'Os foguetes franceses partem de Kourou, na Guiana, vizinha do Amapá!',
        blocks: [
          block('A contagem', 'Todos juntos.', [
            ['trois, deux, un, **partez** !', 'três, dois, um, já!', 'tʁwa dø œ̃ paʁte'],
          ]),
        ],
      },
    }),
    s('simulateur', 'noun', {
      definition: "machine qui imite la conduite d'un avion",
      definitionPt: 'máquina que imita a condução de um avião',
      translationPt: 'simulador', english: 'simulator', gender: 'm', topics: ['transport', 'work'],
      examples: [
        x("Dans le ____, j'ai posé l'avion sur l'eau.", 'simulateur', 'No simulador, pousei o avião na água.', 'pc'),
        x('Le ____ secoue plus que la vraie vie.', 'simulateur', 'O simulador sacode mais que a vida real.'),
        x('Douze ____, zéro blessé.', 'simulateurs', 'Doze simuladores, zero feridos.'),
      ],
      explanation: {
        lead: 'Também quem finge doença: **un simulateur**. Désiré, por exemplo.',
        blocks: [
          block('Fingir', 'Na hora da louça.', [
            ['**simuler** une maladie', 'fingir uma doença'],
          ]),
        ],
      },
    }),
    s('défaillance', 'noun', {
      definition: 'moment où une machine ou une personne ne fonctionne plus bien',
      definitionPt: 'momento em que uma máquina ou pessoa não funciona mais bem',
      translationPt: 'falha', english: 'failure', gender: 'f', topics: ['work', 'health'],
      examples: [
        x('Une ____ du moteur, et un grand silence.', 'défaillance', 'Uma falha do motor, e um grande silêncio.'),
        x('Sa mémoire a des ____ pratiques.', 'défaillances', 'A memória dele tem falhas convenientes.'),
        x('La ____ venait de la cafetière.', 'défaillance', 'A falha vinha da cafeteira.', 'im'),
      ],
      explanation: {
        lead: 'Fraqueza do corpo também, um quase desmaio. Falência é **la faillite**.',
        blocks: [
          block('A da empresa', 'Outro tipo de queda.', [
            ["la **faillite** de l'usine", 'a falência da fábrica'],
          ]),
        ],
      },
    }),
    s('propulser', 'verb', {
      definition: 'pousser en avant avec beaucoup de force',
      definitionPt: 'empurrar para a frente com muita força',
      translationPt: 'impulsionar, propelir', english: 'to propel', topics: ['actions', 'transport'],
      examples: [
        x("Quatre moteurs ____ l'appareil.", 'propulsent', 'Quatro motores impulsionam a aeronave.'),
        x("Le café m'a ____ hors du lit.", 'propulsé', 'O café me lançou para fora da cama.', 'pc'),
        x('Il veut ____ sa cousine à la mairie.', 'propulser', 'Ele quer lançar a prima na prefeitura.', 'inf'),
      ],
      explanation: {
        lead: 'Do mesmo latim de **expulser**, para fora, e de **pousser**.',
        blocks: [
          block('Para fora', 'Do bar.', [
            ['**expulser** un client', 'expulsar um cliente'],
          ]),
        ],
      },
    }),
    s('maintenance', 'noun', {
      definition: 'travail pour garder une machine en bon état',
      definitionPt: 'trabalho para manter uma máquina em bom estado',
      translationPt: 'manutenção', english: 'maintenance', gender: 'f', topics: ['work'],
      examples: [
        x("L'ascenseur est en ____ depuis Pâques.", 'maintenance', 'O elevador está em manutenção desde a Páscoa.'),
        x('La ____ passe la nuit, comme les chats.', 'maintenance', 'A manutenção passa à noite, como os gatos.'),
        x('Un carnet de ____ taché de café.', 'maintenance', 'Um caderno de manutenção manchado de café.'),
      ],
      explanation: {
        lead: 'De **main** + **tenir**, ter na mão. Daí também **maintenant**: na mão, agora!',
        blocks: [
          block('Agora', 'A surpresa.', [
            ['**maintenant** !', 'agora!'],
          ]),
        ],
      },
    }),
    s('aérodrome', 'noun', {
      definition: 'petit terrain pour les avions légers',
      definitionPt: 'pequeno terreno para os aviões leves',
      translationPt: 'aeródromo', english: 'airfield', gender: 'm', topics: ['transport', 'places'],
      examples: [
        x("L'____ a une piste, un bar et trois poules.", 'aérodrome', 'O aeródromo tem uma pista, um bar e três galinhas.'),
        x("Rendez-vous à l'____ à l'aube.", 'aérodrome', 'Encontro no aeródromo ao amanhecer.'),
        x('Des ____ perdus dans les champs.', 'aérodromes', 'Aeródromos perdidos nos campos.'),
      ],
      explanation: {
        lead: '**-drome**, corrida: **hippodrome** para cavalos, **vélodrome** para bicicletas.',
        blocks: [
          block('-drome', 'Onde se corre.', [
            ["l'**hippodrome**", 'o hipódromo'],
          ]),
        ],
      },
    }),
    s('ravitaillement', 'noun', {
      definition: 'fait de fournir de la nourriture ou du carburant',
      definitionPt: 'ato de fornecer comida ou combustível',
      translationPt: 'abastecimento', english: 'resupply, refueling', gender: 'm', topics: ['transport', 'food'],
      examples: [
        x("Le ____ en vol, à deux mètres l'un de l'autre.", 'ravitaillement', 'O abastecimento em voo, a dois metros um do outro.'),
        x('Au kilomètre vingt, ____ : bananes et oranges.', 'ravitaillement', 'No quilômetro vinte, abastecimento: bananas e laranjas.'),
        x('Le ____ du bus coûte un rein.', 'ravitaillement', 'O abastecimento do ônibus custa um rim.'),
      ],
      explanation: {
        lead: 'Na maratona, atletas dizem **le ravito**. Carro no posto: **faire le plein**.',
        blocks: [
          block('No posto', 'Encha.', [
            ['faire le **plein**', 'encher o tanque'],
          ]),
        ],
      },
    }),
    s('algorithme', 'noun', {
      definition: "suite d'instructions pour résoudre un problème",
      definitionPt: 'sequência de instruções para resolver um problema',
      translationPt: 'algoritmo', english: 'algorithm', gender: 'm', topics: ['work'],
      examples: [
        x("L'____ croit que j'adore les tondeuses.", 'algorithme', 'O algoritmo acha que eu adoro cortadores de grama.'),
        x('Un ____ ne sait pas dire bonjour.', 'algorithme', 'Um algoritmo não sabe dizer bom-dia.'),
        x('Les ____ choisissent mes chansons tristes.', 'algorithmes', 'Os algoritmos escolhem as minhas músicas tristes.'),
      ],
      explanation: {
        lead: 'Do nome de um matemático persa, al-Khwarizmi. Uma receita de bolo já é um!',
        blocks: [
          block('A receita', 'Passo a passo.', [
            ['suivre une **recette**', 'seguir uma receita'],
          ]),
        ],
      },
    }),
    s('numérique', 'adjective', {
      definition: 'qui utilise des données informatiques',
      definitionPt: 'que usa dados de computador',
      translationPt: 'digital', english: 'digital', topics: ['descriptions', 'work'],
      antonym: ['analogique', 'analógico'],
      examples: [
        x('Un billet ____ et un téléphone sans batterie.', 'numérique', 'Uma passagem digital e um celular sem bateria.'),
        x("L'ère ____ n'a pas tué le papier toilette.", 'numérique', 'A era digital não matou o papel higiênico.', 'pc'),
        x('Des photos ____, huit mille, jamais regardées.', 'numériques', 'Fotos digitais, oito mil, nunca vistas.'),
      ],
      explanation: {
        lead: 'Digital é **numérique**; **digital**, em francês, é do dedo: **une empreinte digitale**.',
        blocks: [
          block('Do dedo', 'O detetive sorri.', [
            ['une empreinte **digitale**', 'uma impressão digital'],
          ]),
        ],
      },
    }),
    s('appareil', 'noun', {
      definition: 'machine ou objet technique ; aussi, avion',
      definitionPt: 'máquina ou objeto técnico; também, avião',
      translationPt: 'aparelho', english: 'device, aircraft', gender: 'm', topics: ['home', 'transport'],
      examples: [
        x("« Qui est à l'____ ? — Personne. »", 'appareil', '"Quem fala? — Ninguém."'),
        x("L'____ vole à neuf mille mètres.", 'appareil', 'A aeronave voa a nove mil metros.'),
        x('Éteignez vos ____, même vos pensées.', 'appareils', 'Desliguem os aparelhos, até os pensamentos.', 'i'),
      ],
      explanation: {
        lead: "No telefone fixo: **qui est à l'appareil ?** Para fotos: **un appareil photo**.",
        blocks: [
          block('No telefone', 'Pergunta de mãe.', [
            ["qui est à l'**appareil** ?", 'quem está falando?'],
          ]),
        ],
      },
    }),
    s('écraser', 'verb', {
      definition: 'presser très fort et aplatir ; au réfléchi, tomber, pour un avion',
      definitionPt: 'apertar muito e achatar; no reflexivo, cair, no caso de um avião',
      translationPt: 'esmagar, cair (avião)', english: 'to crush, to crash', topics: ['actions', 'transport'],
      examples: [
        x('Il ____ sa cigarette et ses rêves.', 'écrase', 'Ele esmaga o cigarro e os sonhos.'),
        x("Le drone s'est ____ dans la piscine.", 'écrasé', 'O drone caiu na piscina.', 'pc'),
        x('Aide-moi à ____ les pommes de terre.', 'écraser', 'Me ajude a amassar as batatas.', 'inf'),
      ],
      explanation: {
        lead: 'No computador, **écraser un fichier** é salvar por cima. E **écrase !**, cale a boca.',
        blocks: [
          block('No computador', 'Adeus, trabalho de um mês.', [
            ['**écraser** un fichier', 'sobrescrever um arquivo'],
          ]),
        ],
      },
    }),
    s('panneau', 'noun', {
      definition: 'plaque avec une information ou des boutons',
      definitionPt: 'placa com uma informação ou botões',
      translationPt: 'placa, painel', english: 'sign, panel', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('Le ____ indique deux directions, et les deux sont fausses.', 'panneau', 'A placa indica duas direções, e as duas estão erradas.'),
        x('Des ____ solaires sur la ferme.', 'panneaux', 'Painéis solares na fazenda.'),
        x("Un ____ plein de lumières rouges, c'est normal ?", 'panneau', 'Um painel cheio de luzes vermelhas, é normal?'),
      ],
      explanation: {
        lead: 'Você já caiu nele em Marselha: **tomber dans le panneau**.',
        blocks: [
          block('Solar', 'No telhado.', [
            ['un **panneau** solaire', 'um painel solar'],
          ]),
        ],
      },
    }),
    s('câble', 'noun', {
      definition: "gros fil de métal ou d'électricité",
      definitionPt: 'fio grosso de metal ou de eletricidade',
      translationPt: 'cabo', english: 'cable', gender: 'm', topics: ['home', 'work'],
      examples: [
        x('Le ____ rouge ou le bleu ? Vite !', 'câble', 'O cabo vermelho ou o azul? Rápido!'),
        x('Un chat a mangé le ____ du chargeur.', 'câble', 'Um gato comeu o cabo do carregador.', 'pc'),
        x('Des ____ partout, comme des spaghettis.', 'câbles', 'Cabos por todo lado, como espaguete.'),
      ],
      explanation: {
        lead: 'O cabo da panela é **le manche**; o da geografia, **le cap**.',
        blocks: [
          block('Da panela', 'Quente!', [
            ['le **manche** de la poêle', 'o cabo da frigideira'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Être sur un petit nuage', {
      definition: 'être très heureux, comme dans un rêve',
      definitionPt: 'Ela disse sim. Ele atravessa a rua sem olhar.',
      translationPt: 'estar nas nuvens', english: 'To be on cloud nine', topics: ['feelings'],
      example: { text: 'Depuis son premier vol, elle semble être sur un petit ____.', answer: 'nuage', wrong: ['nuages', 'usage', 'ménage'], pt: 'Desde o primeiro voo, ela parece estar nas nuvens.' },
      explanation: {
        lead: 'Diferente de **avoir la tête dans les nuages**, que é ser distraído.',
        blocks: [
          block('O sétimo céu', 'Ainda mais alto.', [
            ['être au septième **ciel**', 'estar no sétimo céu'],
          ]),
        ],
      },
    }),
    p("Avoir un coup dans l'aile", {
      definition: 'être un peu ivre ou en mauvais état',
      definitionPt: 'O brinde número seis foi para o garçom.',
      translationPt: 'estar meio alto', english: 'To be tipsy', topics: ['health', 'descriptions'],
      example: { text: "Il parle à la statue, il doit avoir un coup dans l'____.", answer: 'aile', wrong: ['elle', 'ailes', 'île'], pt: 'Ele está falando com a estátua, deve estar meio alto.' },
      explanation: {
        lead: 'Como o pato ferido, que voa torto. Vale também para projeto e empresa.',
        blocks: [
          block('Asas', 'De anjo ou de frango.', [
            ['des **ailes** de poulet', 'asinhas de frango'],
          ]),
        ],
      },
    }),
    p('Atterrir quelque part', {
      definition: 'arriver dans un lieu un peu par hasard',
      definitionPt: 'Pegou o ônibus errado, dormiu e acordou numa fazenda.',
      translationPt: 'ir parar em algum lugar', english: 'To end up somewhere', topics: ['transport', 'places'],
      example: { text: 'Je ne sais pas comment on a pu ____ ici.', answer: 'atterrir', wrong: ['attendre', 'atterri', 'sortir'], pt: 'Não sei como a gente veio parar aqui.' },
      explanation: {
        lead: 'De avião ou de sono. **Atterris !** pede que a pessoa volte à realidade.',
        blocks: [
          block('Acorde', 'Com um estalo de dedos.', [
            ['allez, **atterris** !', 'vamos, volte para a terra!'],
          ]),
        ],
      },
    }),
    p('Voler de ses propres ailes', {
      definition: 'devenir indépendant',
      definitionPt: 'A primeira chave de casa. A primeira conta de luz.',
      translationPt: 'voar com as próprias asas', english: "To stand on one's own two feet", topics: ['people'],
      example: { text: 'À vingt ans, elle veut voler de ses propres ____.', answer: 'ailes', wrong: ['aile', 'elles', 'îles'], pt: 'Aos vinte anos, ela quer voar com as próprias asas.' },
      explanation: {
        lead: 'Igual a nós. **Voler** é voar e roubar: aqui, só se voa.',
        blocks: [
          block('Asas cortadas', 'O chefe ciumento.', [
            ["couper les **ailes** à quelqu'un", 'cortar as asas de alguém'],
          ]),
        ],
      },
    }),
    p('Mettre les gaz', {
      definition: 'accélérer au maximum (familier)',
      definitionPt: 'O semáforo abre. O motor ruge.',
      translationPt: 'pisar fundo', english: 'To step on the gas', topics: ['transport'],
      example: { text: 'On est en retard, il faut mettre les ____ !', answer: 'gaz', wrong: ['gars', 'gants', 'gâteaux'], pt: 'Estamos atrasados, é preciso pisar fundo!' },
      explanation: {
        lead: "Do avião e da moto: a manete de gás. Você ouviu **de l'eau dans le gaz**: essa é outra briga.",
        blocks: [
          block('Bebida', 'Sem gás.', [
            ['une eau sans **gaz**', 'uma água sem gás'],
          ]),
        ],
      },
    }),
    p('Être à côté de la plaque', {
      definition: 'se tromper complètement (familier)',
      definitionPt: 'Perguntaram a hora. Ele respondeu a data de nascimento.',
      translationPt: 'estar por fora, viajar na maionese', english: 'To be way off the mark', topics: ['communication'],
      example: { text: 'Les vis, à gauche ? Tu dois être à côté de la ____ !', answer: 'plaque', wrong: ['plaques', 'plage', 'place'], pt: 'Os parafusos, para a esquerda? Você deve estar viajando!' },
      explanation: {
        lead: '**La plaque** era o alvo do tiro: a bala passou ao lado.',
        blocks: [
          block('Do carro', 'Letras e números.', [
            ['la **plaque** du bus', 'a placa do ônibus'],
          ]),
        ],
      },
    }),
    p('Avoir les chevilles qui enflent', {
      definition: 'devenir trop fier de soi (familier)',
      definitionPt: '"Eu? Modesto. O mais modesto do país."',
      translationPt: 'ficar se achando', english: "To get too big for one's boots", topics: ['feelings', 'people'],
      example: { text: 'Merci, mais arrête, je vais avoir les ____ qui enflent !', answer: 'chevilles', wrong: ['cheville', 'chevaux', 'familles'], pt: 'Obrigado, mas pare, eu vou ficar me achando!' },
      explanation: {
        lead: 'Em Marselha você viu a cabeça grande; aqui incham os tornozelos.',
        blocks: [
          block('De verdade', 'Depois de um voo longo.', [
            ["j'ai les pieds **gonflés**", 'estou com os pés inchados'],
          ]),
        ],
      },
    }),
    p("C'est pas sorcier", {
      definition: "c'est facile à comprendre ou à faire (familier)",
      definitionPt: 'Dois botões: liga e desliga.',
      translationPt: 'não é nenhum bicho de sete cabeças', english: "It's not rocket science", topics: ['communication'],
      example: { text: "Tu tires, il monte ; c'est pas ____ !", answer: 'sorcier', wrong: ['sorcière', 'sommier', 'soulier'], pt: 'Você puxa, ele sobe; não é nenhum bicho de sete cabeças!' },
      explanation: {
        lead: 'Sem **ne**, como na fala. Foi o nome de um programa de ciência com um caminhão amado.',
        blocks: [
          block('O bruxo', 'E a bruxa.', [
            ['un **sorcier**, une sorcière', 'um bruxo, uma bruxa'],
          ]),
        ],
      },
    }),
    p('Tomber en panne', {
      definition: 'arrêter de fonctionner',
      definitionPt: 'Fumaça, silêncio, e um campo de vacas.',
      translationPt: 'quebrar, enguiçar', english: 'To break down', topics: ['transport'],
      example: { text: 'On vient de tomber en ____ à côté du radar.', answer: 'panne', wrong: ['pannes', 'pente', 'peine'], pt: 'A gente acabou de enguiçar ao lado do radar.' },
      explanation: {
        lead: "Sem gasolina: **panne sèche**. De ideias: **en panne d'inspiration**.",
        blocks: [
          block('De ideias', 'A folha branca.', [
            ["en **panne** d'idées", 'sem ideias'],
          ]),
        ],
      },
    }),
    p("Prendre l'air", {
      definition: 'sortir pour respirer un peu ; aussi, décoller',
      definitionPt: 'Reunião de quatro horas. A porta. O céu.',
      translationPt: 'tomar um ar', english: 'To get some fresh air', topics: ['actions'],
      example: { text: "J'étouffe dans ce simulateur, je vais prendre l'____.", answer: 'air', wrong: ['ère', 'airs', 'art'], pt: 'Estou sufocando neste simulador, vou tomar um ar.' },
      explanation: {
        lead: 'No aeródromo, é literal. **Prendre de grands airs** é fazer-se de importante.',
        blocks: [
          block('Metido', 'Queixo para cima.', [
            ['prendre de grands **airs**', 'fazer pose'],
          ]),
        ],
      },
    }),
    p('À toute allure', {
      definition: 'à une très grande vitesse',
      definitionPt: 'O avião some antes do barulho chegar.',
      translationPt: 'a toda velocidade', english: 'At full speed', topics: ['transport'],
      example: { text: 'Le technicien traverse la piste à toute ____.', answer: 'allure', wrong: ['allures', 'altitude', 'ouverture'], pt: 'O técnico atravessa a pista a toda velocidade.' },
      explanation: {
        lead: "**L'allure** é velocidade e também estilo: **avoir de l'allure**.",
        blocks: [
          block('Estilo', 'O contrário de desleixado.', [
            ["elle a de l'**allure**", 'ela tem classe'],
          ]),
        ],
      },
    }),
    p('Mettre à jour', {
      definition: 'donner la version la plus récente',
      definitionPt: '"Reiniciar agora?" Não. Nunca agora.',
      translationPt: 'atualizar', english: 'To update', topics: ['work'],
      example: { text: 'Avant le vol, il faut mettre à ____ le logiciel.', answer: 'jour', wrong: ['jours', 'four', 'tour'], pt: 'Antes do voo, é preciso atualizar o software.' },
      explanation: {
        lead: 'Pôr "no dia". O nome: **une mise à jour**, aquela que aparece na pior hora.',
        blocks: [
          block('O nome', 'Quarenta minutos.', [
            ['une **mise** à jour', 'uma atualização'],
          ]),
        ],
      },
    }),
    p('Faire le tour de la question', {
      definition: "examiner tous les aspects d'un sujet",
      definitionPt: 'Três horas, dois quadros, nenhuma dúvida sobrando.',
      translationPt: 'esgotar o assunto', english: 'To cover all the bases', topics: ['communication'],
      example: { text: 'Avant de voler, on va faire le ____ de la question.', answer: 'tour', wrong: ['tours', 'jour', 'four'], pt: 'Antes de voar, a gente vai esgotar o assunto.' },
      explanation: {
        lead: '**Le tour**, volta: masculino. A dúvida fica no meio, sem saída.',
        blocks: [
          block('Dar uma volta', 'Depois da reunião.', [
            ['faire un **tour**', 'dar uma volta'],
          ]),
        ],
      },
    }),
    p('Avoir la bougeotte', {
      definition: 'avoir toujours envie de bouger ou de voyager (familier)',
      definitionPt: 'Chegou ontem. A mala continua aberta.',
      translationPt: 'não parar quieto', english: 'To have itchy feet', topics: ['actions', 'people'],
      example: { text: 'Dix pays en un an : elle doit avoir la ____.', answer: 'bougeotte', wrong: ['bougie', 'carotte', 'bouillotte'], pt: 'Dez países em um ano: ela deve ser do tipo que não para quieta.' },
      explanation: {
        lead: 'De **bouger**, mexer-se. Diagnóstico oficial de quem viaja de micro-ônibus.',
        blocks: [
          block('Quieto!', 'Na foto.', [
            ['ne **bouge** plus !', 'não se mexa!'],
          ]),
        ],
      },
    }),
    p('En un tour de main', {
      definition: 'très vite et facilement',
      definitionPt: 'Ela olhou, girou, apertou. Pronto.',
      translationPt: 'num piscar de olhos, com facilidade', english: 'In no time', topics: ['time'],
      example: { text: 'La technicienne a tout réparé en un tour de ____.', answer: 'main', wrong: ['mains', 'matin', 'pain'], pt: 'A técnica consertou tudo num piscar de olhos.' },
      explanation: {
        lead: 'Sem força, só jeito. **Le coup de main** é o jeito que se pega... ou a ajuda.',
        blocks: [
          block('O jeito', 'Com treino.', [
            ['prendre le coup de **main**', 'pegar o jeito'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('toulouse-simulateur', 'Dans le simulateur', {
      cefr: 'B2',
      summaryPt: 'No simulador: quinze minutos para pousar um avião gigante',
      topics: ['transport', 'work'],
      dialogue: {
        scene: 'Dans un simulateur de vol, une instructrice te laisse les commandes.',
        scenePt: 'Num simulador de voo, uma instrutora deixa os comandos com você.',
        partner: { name: 'Inès, instructrice de vol', icon: '🕹️' },
        turns: [
          { speaker: 'them', text: 'Installe-toi. Tu as déjà piloté quelque chose ?', pt: 'Acomode-se. Você já pilotou alguma coisa?' },
          { speaker: 'you', text: 'Un bus jaune. Et un chameau.', pt: 'Um ônibus amarelo. E um camelo.', wrong: ['Un bus jeune. Et un chameau.', 'Une bus jaune. Et un chameau.', 'Un bus jaune. Est un chameau.'] },
          { speaker: 'them', text: "Parfait, l'avion est entre les deux. Tire doucement.", pt: 'Perfeito, o avião fica entre os dois. Puxe devagar.' },
          { speaker: 'you', text: "Le ____ a plus de boutons qu'un accordéon. Je tire sur quoi ?", answer: 'cockpit', wrong: ['cockpits', 'cocktail', 'conflit'], pt: 'A cabine tem mais botões que um acordeão. Eu puxo o quê?' },
          { speaker: 'them', text: 'Le manche ! Pas la porte ! Voilà, on monte.', pt: 'O manche! Não a porta! Isso, estamos subindo.' },
          { speaker: 'you', text: 'Le technicien traverse la piste à toute ____.', answer: 'allure', wrong: ['allures', 'altitude', 'ouverture'], pt: 'O técnico atravessa a pista a toda velocidade.' },
          { speaker: 'them', text: 'Le technicien ? Ah oui, je le vois. Il court bien.', pt: 'O técnico? Ah, sim, estou vendo. Ele corre bem.' },
          { speaker: 'you', text: "Un ____ plein de lumières rouges, c'est normal ? Ça clignote de partout !", answer: 'panneau', wrong: ['panneaux', 'panne', 'panier'], pt: 'Um painel cheio de luzes vermelhas, é normal? Está piscando por todo lado!' },
          { speaker: 'them', text: "Ça, c'est Noël. Non, c'est le train d'atterrissage.", pt: 'Isso é Natal. Não, é o trem de pouso.' },
          { speaker: 'you', text: 'Et je fais quoi, maintenant ?', pt: 'E o que eu faço agora?', wrong: ['Et je fait quoi, maintenant ?', 'Et je fais que, maintenant ?', 'Et je fais quoi, maintenance ?'] },
          { speaker: 'them', text: "Le bouton vert. L'AUTRE vert.", pt: 'O botão verde. O OUTRO verde.' },
          { speaker: 'you', text: 'Une ____, et le café change de tasse. Pardon pour ton pantalon !', answer: 'turbulence', wrong: ['turbulences', 'turban', 'tuile'], pt: 'Uma turbulência, e o café troca de xícara. Desculpe pela sua calça!' },
          { speaker: 'them', text: "J'en ai l'habitude. La piste est là. Descends... descends moins !", pt: 'Já estou acostumada. A pista está ali. Desça... desça menos!' },
          { speaker: 'you', text: 'Il y a une vache sur la piste ?!', pt: 'Tem uma vaca na pista?!', wrong: ['Il y a un vache sur la piste ?!', 'Il a une vache sur la piste ?!', 'Il y a une vache sous le piste ?!'] },
          { speaker: 'them', text: "Je l'ai ajoutée ce matin. Pour voir.", pt: 'Coloquei hoje de manhã. Só para ver.' },
          { speaker: 'you', text: "Dans le ____, j'ai posé l'avion sur l'eau. La vache va bien.", answer: 'simulateur', wrong: ['simulateurs', 'situation', 'signature'], pt: 'No simulador, pousei o avião na água. A vaca está bem.' },
          { speaker: 'them', text: "Dans la rivière ! Tous vivants. Bravo, c'est rare.", pt: 'No rio! Todos vivos. Parabéns, é raro.' },
          { speaker: 'you', text: "J'étouffe dans ce simulateur, je vais prendre l'____.", answer: 'air', wrong: ['ère', 'airs', 'art'], pt: 'Estou sufocando neste simulador, vou tomar um ar.' },
          { speaker: 'them', text: 'Trois sur dix. La vache te donne un quatre.', pt: 'Três de dez. A vaca dá quatro a você.' },
          { speaker: 'you', text: "L'accident est sans ____. C'est déjà ça !", answer: 'gravité', wrong: ['gravités', 'gratuité', 'graine'], pt: 'O acidente não foi grave. Já é alguma coisa!' },
          { speaker: 'them', text: 'Va. Et rends-moi le casque. Le café est au fond du hangar.', pt: 'Vá. E me devolva o fone. O café fica no fundo do hangar.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "La commandante Izard ne jure que par le manuel. Toi, tu crois aussi à l'intuition.",
      scenePt: 'A comandante Izard só confia no manual. Você também acredita na intuição.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Stop. Avant de toucher ce bouton, page deux cent douze.', pt: 'Pare. Antes de tocar nesse botão, página duzentos e doze.' },
        { speaker: 'you', text: "C'est le bouton de la lumière, commandante.", pt: 'É o botão da luz, comandante.', wrong: ["C'est la bouton de la lumière, commandante.", "C'est le bouton de le lumière, commandante.", 'Ce est le bouton de la lumière, commandante.'] },
        { speaker: 'them', text: 'La lumière a son chapitre. Lis à voix haute.', pt: 'A luz tem o seu capítulo. Leia em voz alta.' },
        { speaker: 'you', text: "Tu tires, il monte ; c'est pas ____ !", answer: 'sorcier', wrong: ['sorcière', 'sommier', 'soulier'], pt: 'Você puxa, ele sobe; não é nenhum bicho de sete cabeças!' },
        { speaker: 'them', text: "Il montait, Marcel, en 1987. Il n'avait pas lu la page neuf.", pt: 'O Marcel subia, em 1987. Ele não tinha lido a página nove.' },
        { speaker: 'you', text: "Et qu'est-ce qu'il lui est arrivé ?", pt: 'E o que aconteceu com ele?', wrong: ["Et qu'est-ce que lui est arrivé ?", "Et qu'est-ce qu'il l'est arrivé ?", "Et qu'est-ce qu'il lui a arrivé ?"] },
        { speaker: 'them', text: 'Il vend des glaces. Très bonnes. Mais il vend des glaces.', pt: 'Ele vende sorvete. Muito bom. Mas vende sorvete.' },
        { speaker: 'you', text: 'Il est ____ à cent pour cent, sauf le vendredi. Mais un manuel ne sent pas le vent.', answer: 'fiable', wrong: ['fiables', 'fille', 'fidèle'], pt: 'Ele é cem por cento confiável, menos às sextas. Mas um manual não sente o vento.' },
        { speaker: 'them', text: 'De qui parles-tu ? De mon mécanicien ? Exact. Le vendredi, je compte les vis.', pt: 'De quem está falando? Do meu mecânico? Exato. Às sextas, eu conto os parafusos.' },
        { speaker: 'you', text: "Tu as atterri sans roues : c'était dans le manuel ?", pt: 'Você pousou sem rodas: estava no manual?', wrong: ["Tu as atterrir sans roues : c'était dans le manuel ?", "Tu es atterri sans roues : c'était dans le manuel ?", "Tu as atterri sans roues : c'est était dans le manuel ?"] },
        { speaker: 'them', text: "Page trois cent quatre. Le café, lui, non. Ça, c'était moi.", pt: 'Página trezentos e quatro. O café, não. Isso fui eu.' },
        { speaker: 'you', text: "Une ____, et le café change de tasse. Tu vois, l'intuition !", answer: 'turbulence', wrong: ['turbulences', 'turban', 'tuile'], pt: 'Uma turbulência, e o café troca de xícara. Está vendo, a intuição!' },
        { speaker: 'them', text: "L'intuition, c'est un manuel lu mille fois.", pt: 'Intuição é um manual lido mil vezes.' },
        { speaker: 'you', text: "Un ____ ne sait pas dire bonjour. L'humain a encore sa place.", answer: 'algorithme', wrong: ['algorithmes', 'alerte', 'altitude'], pt: 'Um algoritmo não sabe dizer bom-dia. O ser humano ainda tem o seu lugar.' },
        { speaker: 'them', text: "Bien sûr. Quelqu'un doit boire le café.", pt: 'Claro. Alguém tem de tomar o café.' },
        { speaker: 'you', text: "Une idée ____ : lire le manuel. Mais avec un peu d'instinct.", answer: 'innovante', wrong: ['innovant', 'innovants', 'innocent'], pt: 'Uma ideia inovadora: ler o manual. Mas com um pouco de instinto.' },
        { speaker: 'them', text: "D'accord. Quatre-vingt-dix pour cent manuel, dix pour cent toi.", pt: 'Combinado. Noventa por cento manual, dez por cento você.' },
        { speaker: 'you', text: 'Vingt pour cent ?', pt: 'Vinte por cento?', wrong: ['Vingt pour cents ?', 'Vingts pour cent ?', 'Vingt par le cent ?'] },
        { speaker: 'them', text: 'Il négocie, en plus ! Marcel aussi négociait.', pt: 'E ainda negocia! O Marcel também negociava.' },
        { speaker: 'you', text: 'On va ____ le siège éjectable. Qui vient ? Pas moi, je lis !', answer: 'tester', wrong: ['testez', 'testions', 'testent'], pt: 'Vamos testar o assento ejetável. Quem vem? Eu não, estou lendo!' },
        { speaker: 'them', text: 'Quinze. Et tu relis la page de la lumière.', pt: 'Quinze. E você relê a página da luz.' },
      ],
    },
    {
      scene: "Il manque un boulon juste avant le premier vol d'un prototype. Izard et toi menez l'enquête.",
      scenePt: 'Falta um parafuso bem antes do primeiro voo de um protótipo. Izard e você investigam.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Personne ne sort. J'ai compté : deux mille neuf cent quatre-vingt-dix-neuf.", pt: 'Ninguém sai. Eu contei: dois mil novecentos e noventa e nove.' },
        { speaker: 'you', text: 'Trois mille ____, tous comptés. Tu es sûre ?', answer: 'boulons', wrong: ['boulon', 'boutons', 'boulots'], pt: 'Três mil parafusos, todos contados. Tem certeza?' },
        { speaker: 'them', text: 'Deux fois. Et le chien aussi a compté.', pt: 'Duas vezes. E o cachorro também contou.' },
        { speaker: 'you', text: 'Où était-il la dernière fois ?', pt: 'Onde ele estava da última vez?', wrong: ['Où étais-il la dernière fois ?', 'Où était-il le dernier fois ?', 'Où est-il était la dernière fois ?'] },
        { speaker: 'them', text: "Sur l'aile gauche. À huit heures zéro trois. Puis, café.", pt: 'Na asa esquerda. Às oito e três. Depois, café.' },
        { speaker: 'you', text: "La ____ passe la nuit, comme les chats. Quelqu'un était là cette nuit ?", answer: 'maintenance', wrong: ['maintenances', 'manteau', 'marteau'], pt: 'A manutenção passa à noite, como os gatos. Alguém esteve aqui esta noite?' },
        { speaker: 'them', text: "Le technicien. Il jure qu'il a tout serré.", pt: 'O técnico. Ele jura que apertou tudo.' },
        { speaker: 'you', text: "Les ____ écoutent le moteur les yeux fermés. Demande-lui d'écouter.", answer: 'techniciens', wrong: ['technicien', 'tensions', 'témoins'], pt: 'Os técnicos ouvem o motor de olhos fechados. Peça que ele escute.' },
        { speaker: 'them', text: 'Il écoute... Il entend « cling ». Dans la cafetière !', pt: 'Ele está escutando... Está ouvindo um "cling". Dentro da cafeteira!' },
        { speaker: 'you', text: 'Dans la cafetière ? Ouvre-la !', pt: 'Na cafeteira? Abra-a!', wrong: ['Dans la cafetière ? Ouvre-le !', 'Dans le cafetière ? Ouvre-la !', "Dans la cafetière ? L'ouvre !"] },
        { speaker: 'them', text: "C'est lui ! Numéro deux mille un ! Couvert de sucre !", pt: 'É ele! Número dois mil e um! Coberto de açúcar!' },
        { speaker: 'you', text: 'La ____ venait de la cafetière. Je le savais !', answer: 'défaillance', wrong: ['défaillances', 'défaite', 'détail'], pt: 'A falha vinha da cafeteira. Eu sabia!' },
        { speaker: 'them', text: "J'ai failli boire une pièce d'avion. Note ça dans le rapport.", pt: 'Quase bebi uma peça de avião. Anote isso no relatório.' },
        { speaker: 'you', text: 'Elle ____ chaque boulon à la main. Et le café aussi, désormais.', answer: 'contrôle', wrong: ['contrôlons', 'contrôlez', 'contrôlions'], pt: 'Ela confere cada porca à mão. E o café também, daqui em diante.' },
        { speaker: 'them', text: 'Désormais, le café aura son chapitre. Page six cents.', pt: 'Daqui em diante, o café vai ter o seu capítulo. Página seiscentos.' },
        { speaker: 'you', text: 'Le ____ est reporté : il pleut. On attend ?', answer: 'lancement', wrong: ['lancements', 'lanterne', 'lance'], pt: 'O lançamento foi adiado: está chovendo. A gente espera?' },
        { speaker: 'them', text: 'Page quarante : on attend. Alors, on attend. Un café ?', pt: 'Página quarenta: a gente espera. Então, a gente espera. Um café?' },
        { speaker: 'you', text: 'Oui, mais sans boulon.', pt: 'Sim, mas sem parafuso.', wrong: ['Oui, mais sans de boulon.', 'Oui, mais son boulon.', 'Oui, mais non boulon.'] },
        { speaker: 'them', text: 'Très drôle. Et si une autre pièce tombe ?', pt: 'Muito engraçado. E se cair outra peça?' },
        { speaker: 'you', text: "Des ____ de trois tailles, aucune ne va. J'ai regardé dans les tasses.", answer: 'vis', wrong: ['vie', 'vin', 'visage'], pt: 'Parafusos de três tamanhos, nenhum serve. Olhei dentro das xícaras.' },
        { speaker: 'them', text: "J'ai compté trois sucres. Vérifie quand même.", pt: 'Contei três cubinhos de açúcar. Mas confira mesmo assim.' },
      ],
    },
  ],
}
