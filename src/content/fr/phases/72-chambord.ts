import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 72: Chambord. A king's castle: hunting, forest and extravagance.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:22'].boss

export const phase72: Phase = {
  id: 'fr:b2:22',
  number: 72,
  cefr: 'B2',
  city: 'Chambord',
  region: 'França',
  arrival: 'No meio da floresta, um castelo com mais chaminés que uma fábrica. Dentro, duas escadas giram juntas e nunca se encontram. O micro-ônibus procura a entrada há vinte minutos e já deu duas voltas.',
  senses: [
    s('chasser', 'verb', {
      definition: 'poursuivre un animal pour le tuer ; aussi, faire partir',
      definitionPt: 'perseguir um animal para matá-lo; também, expulsar',
      translationPt: 'caçar, expulsar', english: 'to hunt, to chase away', topics: ['actions', 'animals'],
      examples: [
        x('Le roi ____, les cuisiniers attendent.', 'chasse', 'O rei caça, os cozinheiros esperam.'),
        x('On a ____ une chauve-souris du salon.', 'chassé', 'Expulsamos um morcego da sala.', 'pc'),
        x('Il part ____ sans fusil, avec un appareil photo.', 'chasser', 'Ele sai para caçar sem espingarda, com uma câmera.', 'inf'),
      ],
      explanation: {
        lead: 'Falso primo: **chasser** caça e enxota. "Enxotar as más ideias" também serve.',
        blocks: [
          block('Provérbio', 'O que se expulsa volta.', [
            ['**chassez** le naturel, il revient au galop', 'o que é da natureza sempre volta'],
          ]),
        ],
      },
    }),
    s('traquer', 'verb', {
      definition: 'suivre et chercher sans arrêt un animal ou une personne',
      definitionPt: 'seguir e procurar sem parar um animal ou uma pessoa',
      translationPt: 'perseguir, rastrear', english: 'to track down', topics: ['actions'],
      examples: [
        x("On ____ le cerf depuis l'aube.", 'traque', 'A gente persegue o veado desde o amanhecer.'),
        x("La police l'a ____ pendant trois ans.", 'traqué', 'A polícia o perseguiu por três anos.', 'pc'),
        x('Mamie aime ____ la poussière.', 'traquer', 'A vovó gosta de caçar poeira.', 'inf'),
      ],
      explanation: {
        lead: 'Nada a ver com **truquer**, trapacear. Na internet, **un traqueur** segue você.',
        blocks: [
          block('Olhar de bicho', 'Acuado.', [
            ['un regard **traqué**', 'um olhar acuado'],
          ]),
        ],
      },
    }),
    s('résider', 'verb', {
      definition: 'habiter dans un lieu (mot officiel)',
      definitionPt: 'morar num lugar (palavra oficial)',
      translationPt: 'residir', english: 'to reside', topics: ['home', 'places'],
      examples: [
        x('Il ____ au château trois jours par an.', 'réside', 'Ele reside no castelo três dias por ano.'),
        x('Des chauves-souris ont ____ ici plus que le roi.', 'résidé', 'Morcegos residiram aqui mais que o rei.', 'pc'),
        x("Le problème ____ dans l'escalier.", 'réside', 'O problema está na escada.'),
      ],
      explanation: {
        lead: 'De formulário. Entre amigos: **habiter**. "S" entre vogais, som de "z".',
        blocks: [
          block('Entre amigos', 'A pergunta de sempre.', [
            ['tu **habites** où ?', 'onde você mora?'],
          ]),
        ],
      },
    }),
    s('séjourner', 'verb', {
      definition: 'rester un certain temps dans un lieu',
      definitionPt: 'ficar um certo tempo num lugar',
      translationPt: 'hospedar-se, passar uma temporada', english: 'to stay', topics: ['transport', 'places'],
      examples: [
        x('Molière a ____ ici avec sa troupe.', 'séjourné', 'Molière passou uma temporada aqui com a sua trupe.', 'pc'),
        x('On ____ dans une aile sans chauffage.', 'séjourne', 'A gente se hospeda numa ala sem aquecimento.'),
        x('Elle voudrait ____ une nuit dans la tour.', 'séjourner', 'Ela gostaria de passar uma noite na torre.', 'inf'),
      ],
      explanation: {
        lead: '**Un séjour** é a estadia... e a sala de estar no anúncio de apartamento!',
        blocks: [
          block('No anúncio', 'Sala, não férias.', [
            ['un grand **séjour** lumineux', 'uma sala grande e clara'],
          ]),
        ],
      },
    }),
    s("s'égarer", 'verb', {
      definition: 'perdre son chemin',
      definitionPt: 'perder o caminho',
      translationPt: 'perder-se', english: 'to get lost', topics: ['actions', 'transport'],
      antonym: ['se retrouver', 'encontrar-se'],
      examples: [
        x("Léonard s'____ dans sa propre maison.", 'égare', 'Léonard se perde na própria casa.'),
        x("On s'est ____ entre deux cheminées.", 'égarés', 'A gente se perdeu entre duas chaminés.', 'pc'),
        x("Ne va pas t'____ dans la forêt !", 'égarer', 'Não vá se perder na floresta!', 'inf'),
      ],
      explanation: {
        lead: 'Mais elegante que **se perdre**. **Je m\'égare...**: "estou fugindo do assunto".',
        blocks: [
          block('Na conversa', 'Diga e volte.', [
            ["mais je m'**égare**", 'mas estou fugindo do assunto'],
          ]),
        ],
      },
    }),
    s('chasse', 'noun', {
      definition: "fait de poursuivre des animaux ; aussi, mécanisme d'eau des toilettes",
      definitionPt: 'ato de perseguir animais; também, mecanismo de água da privada',
      translationPt: 'caça, descarga', english: 'hunt, toilet flush', gender: 'f', topics: ['animals', 'home'],
      examples: [
        x('La ____ ouvre en septembre, attention aux promeneurs.', 'chasse', 'A caça abre em setembro, cuidado com quem passeia.'),
        x("Tire la ____, s'il te plaît !", 'chasse', 'Dê descarga, por favor!', 'i'),
        x('Des ____ royales avec cent chiens.', 'chasses', 'Caçadas reais com cem cachorros.'),
      ],
      explanation: {
        lead: "A nobre e a do banheiro! Completa: **la chasse d'eau**.",
        blocks: [
          block('Também', 'Na Páscoa.', [
            ['une **chasse** aux œufs', 'uma caça aos ovos'],
          ]),
        ],
      },
    }),
    s('gibier', 'noun', {
      definition: "animaux sauvages qu'on mange",
      definitionPt: 'animais selvagens que se comem',
      translationPt: 'caça (carne, animais)', english: 'game', gender: 'm', topics: ['animals', 'food'],
      examples: [
        x('Le ____ a senti le bus et il est parti.', 'gibier', 'A caça sentiu o ônibus e foi embora.', 'pc'),
        x('Une sauce au vin pour le ____.', 'gibier', 'Um molho de vinho para a carne de caça.'),
        x("Le parc protège le ____, pour l'instant.", 'gibier', 'O parque protege os animais de caça, por enquanto.'),
      ],
      explanation: {
        lead: '**La chasse** é o ato; **le gibier**, o bicho e a carne. **Gros gibier**: javali e veado.',
        blocks: [
          block('Criminoso', 'Humor pesado.', [
            ['un **gibier** de potence', 'um mau elemento'],
          ]),
        ],
      },
    }),
    s('biche', 'noun', {
      definition: 'femelle du cerf',
      definitionPt: 'fêmea do veado',
      translationPt: 'corça', english: 'doe', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ traverse, on éteint les phares.', 'biche', 'A corça atravessa, a gente apaga os faróis.'),
        x("Des yeux de ____ et un appétit d'ogre.", 'biche', 'Olhos de corça e um apetite de ogro.'),
        x('Deux ____ boivent dans le bassin du roi.', 'biches', 'Duas corças bebem no tanque do rei.'),
      ],
      explanation: {
        lead: '**Ma biche** é um "meu bem" dos antigos. O filhote: **un faon**, soa "fã".',
        blocks: [
          block('O filhote', 'Lembra do Bambi?', [
            ['un petit **faon**', 'um filhote de veado'],
          ]),
        ],
      },
    }),
    s('sanglier', 'noun', {
      definition: 'cochon sauvage de la forêt',
      definitionPt: 'porco selvagem da floresta',
      translationPt: 'javali', english: 'wild boar', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ a retourné toute la pelouse.', 'sanglier', 'O javali revirou o gramado todo.', 'pc'),
        x('Un ____ au milieu du rond-point.', 'sanglier', 'Um javali no meio da rotatória.'),
        x('Obélix mange deux ____ avant midi.', 'sangliers', 'Obélix come dois javalis antes do meio-dia.'),
      ],
      explanation: {
        lead: 'Do latim "o que vive sozinho", **singulier**. Os filhotes, listrados: **les marcassins**.',
        blocks: [
          block('Os listradinhos', 'Fofos, mas a mãe não.', [
            ['un **marcassin**', 'um filhote de javali'],
          ]),
        ],
      },
    }),
    s('meute', 'noun', {
      definition: 'groupe de chiens ou de loups',
      definitionPt: 'grupo de cachorros ou lobos',
      translationPt: 'matilha', english: 'pack', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ aboie en chœur à six heures.', 'meute', 'A matilha late em coro às seis.'),
        x('Une ____ de journalistes devant la porte.', 'meute', 'Uma matilha de jornalistas na frente da porta.'),
        x('Deux ____ se disputent la forêt.', 'meutes', 'Duas matilhas disputam a floresta.'),
      ],
      explanation: {
        lead: 'Aqui perto, no castelo de Cheverny, vive uma de cem cachorros. A hora da sopa é um espetáculo.',
        blocks: [
          block('Cada grupo', 'De peixes.', [
            ['un **banc** de poissons', 'um cardume de peixes'],
          ]),
        ],
      },
    }),
    s('cor', 'noun', {
      definition: 'instrument de musique en métal enroulé ; aussi, peau dure sur le pied',
      definitionPt: 'instrumento musical de metal enrolado; também, pele dura no pé',
      translationPt: 'trompa, calo', english: 'horn, corn', gender: 'm', topics: ['music', 'health'],
      examples: [
        x('Le ____ sonne : le cerf est loin.', 'cor', 'A trompa toca: o veado está longe.'),
        x('Il joue du ____, ses voisins ont déménagé.', 'cor', 'Ele toca trompa, os vizinhos se mudaram.'),
        x("J'ai un ____ au petit doigt de pied.", 'cor', 'Tenho um calo no dedinho do pé.'),
      ],
      explanation: {
        lead: 'Mesmo som de **corps**, corpo. **Réclamer à cor et à cri**: exigir aos berros.',
        blocks: [
          block('Aos berros', 'Trompa e grito.', [
            ['à **cor** et à cri', 'aos berros'],
          ]),
        ],
      },
    }),
    s('trompe', 'noun', {
      definition: "nez de l'éléphant ; aussi, instrument pour la chasse",
      definitionPt: 'nariz do elefante; também, instrumento de caça',
      translationPt: 'tromba, trompa', english: 'trunk, hunting horn', gender: 'f', topics: ['animals', 'music'],
      examples: [
        x("L'éléphant boit avec sa ____.", 'trompe', 'O elefante bebe com a tromba.'),
        x('La ____ réveille tout le château.', 'trompe', 'A trompa acorda o castelo todo.'),
        x('Des ____ au loin, des chiens tout près.', 'trompes', 'Trompas ao longe, cachorros bem perto.'),
      ],
      explanation: {
        lead: "Pintura que engana: **un trompe-l'œil**, do verbo **tromper**, enganar.",
        blocks: [
          block('A pintura', 'Uma janela que não existe.', [
            ["un **trompe-l'œil**", 'uma pintura que engana o olho'],
          ]),
        ],
      },
    }),
    s('clairière', 'noun', {
      definition: 'espace sans arbres dans une forêt',
      definitionPt: 'espaço sem árvores numa floresta',
      translationPt: 'clareira', english: 'clearing', gender: 'f', topics: ['nature'],
      examples: [
        x('Une ____ pour le pique-nique, et des fourmis.', 'clairière', 'Uma clareira para o piquenique, e formigas.'),
        x("La ____ s'allume à midi.", 'clairière', 'A clareira se ilumina ao meio-dia.'),
        x('Les cerfs dansent dans les ____, jure Léonard.', 'clairières', 'Os veados dançam nas clareiras, jura Léonard.'),
      ],
      explanation: {
        lead: 'De **clair**, onde a luz entra. Igualzinho ao nosso.',
        blocks: [
          block('A raiz', 'Sem nuvem.', [
            ['un ciel **clair**', 'um céu claro'],
          ]),
        ],
      },
    }),
    s('cartouche', 'noun', {
      definition: "petite boîte qui contient de la poudre ou de l'encre",
      definitionPt: 'caixinha que contém pólvora ou tinta',
      translationPt: 'cartucho', english: 'cartridge', gender: 'f', topics: ['work'],
      examples: [
        x("La ____ d'encre est vide, comme toujours.", 'cartouche', 'O cartucho de tinta está vazio, como sempre.'),
        x('Il a tiré sa dernière ____ : des larmes.', 'cartouche', 'Ele gastou o último cartucho: lágrimas.', 'pc'),
        x('Deux ____ dans la poche, zéro lapin.', 'cartouches', 'Dois cartuchos no bolso, zero coelhos.'),
      ],
      explanation: {
        lead: 'Feminino. No Egito, **un cartouche** é o nome do faraó: esse é masculino!',
        blocks: [
          block('A última', 'Igual a nós.', [
            ['la dernière **cartouche**', 'o último cartucho'],
          ]),
        ],
      },
    }),
    s('trophée', 'noun', {
      definition: "objet qu'on gagne en souvenir d'une victoire",
      definitionPt: 'objeto que se ganha como lembrança de uma vitória',
      translationPt: 'troféu', english: 'trophy', gender: 'm', topics: ['sports'],
      examples: [
        x('Le ____ sert de vase à mamie.', 'trophée', 'O troféu serve de vaso para a vovó.'),
        x('Son seul ____ : troisième sur trois.', 'trophée', 'O único troféu dele: terceiro de três.'),
        x('Des ____ de chasse qui te suivent des yeux.', 'trophées', 'Troféus de caça que seguem você com os olhos.'),
      ],
      explanation: {
        lead: 'Termina em **-ée** e é masculino! Como **un musée** e **un lycée**.',
        blocks: [
          block('Masculinos em -ée', 'Só alguns.', [
            ['**un** musée, **un** lycée', 'um museu, uma escola de ensino médio'],
          ]),
        ],
      },
    }),
    s('cavalier', 'noun', {
      definition: 'personne qui monte à cheval ; aussi, partenaire de danse',
      definitionPt: 'pessoa que monta a cavalo; também, parceiro de dança',
      translationPt: 'cavaleiro, par', english: 'rider, dance partner', gender: 'm', topics: ['sports', 'hobbies'],
      examples: [
        x('Le ____ descend le premier, sans le vouloir.', 'cavalier', 'O cavaleiro desce primeiro, sem querer.'),
        x('Une ____ saute la haie et le jardinier.', 'cavalière', 'Uma amazona pula a cerca viva e o jardineiro.'),
        x('Au bal, chaque ____ marche sur un pied.', 'cavalier', 'No baile, cada cavalheiro pisa num pé.'),
      ],
      explanation: {
        lead: 'Falso amigo: o cavalheiro educado é **un gentleman**. **Cavalier**, adjetivo, é abusado!',
        blocks: [
          block('Abusado', 'Sem pedir licença.', [
            ["c'est un peu **cavalier**", 'é um pouco atrevido'],
          ]),
        ],
      },
    }),
    s('écurie', 'noun', {
      definition: 'bâtiment pour les chevaux ; aussi, équipe de course automobile',
      definitionPt: 'construção para os cavalos; também, equipe de corrida',
      translationPt: 'cavalariça, escuderia', english: 'stable, racing team', gender: 'f', topics: ['animals', 'sports'],
      examples: [
        x("L'____ du roi avait mille deux cents places.", 'écurie', 'A cavalariça do rei tinha mil e duzentas vagas.', 'im'),
        x('Cette chambre est une ____ !', 'écurie', 'Este quarto é um chiqueiro!'),
        x('Les ____ de Formule 1 recrutent.', 'écuries', 'As escuderias de Fórmula 1 estão contratando.'),
      ],
      explanation: {
        lead: 'Vaca dorme em **étable**, porco em **porcherie**, cavalo em **écurie**.',
        blocks: [
          block('Cada um na sua', 'A vaca.', [
            ["la vache dort à l'**étable**", 'a vaca dorme no estábulo'],
          ]),
        ],
      },
    }),
    s('galop', 'noun', {
      definition: 'course très rapide du cheval',
      definitionPt: 'corrida muito rápida do cavalo',
      translationPt: 'galope', english: 'gallop', gender: 'm', topics: ['animals', 'actions'],
      examples: [
        x('Le ____ fait trembler les vitres.', 'galop', 'O galope faz os vidros tremerem.'),
        x("Il est parti au ____ à la vue de l'addition.", 'galop', 'Ele saiu a galope ao ver a conta.', 'pc'),
        x('Un petit ____ avant le café.', 'galop', 'Um galopinho antes do café.'),
      ],
      explanation: {
        lead: '"P" mudo: "ga-lô". **Un galop d\'essai** é um treino antes da prova.',
        blocks: [
          block('Treino', 'Antes para valer.', [
            ["un **galop** d'essai", 'um teste preliminar'],
          ]),
        ],
      },
    }),
    s('Renaissance', 'noun', {
      definition: "période de l'art et des idées aux XVe et XVIe siècles",
      definitionPt: 'período da arte e das ideias nos séculos 15 e 16',
      translationPt: 'Renascimento', english: 'Renaissance', gender: 'f', topics: ['time', 'hobbies'],
      examples: [
        x("La ____ arrive d'Italie avec les fourchettes.", 'Renaissance', 'O Renascimento chega da Itália com os garfos.'),
        x('Un escalier de la ____, sûrement un peu Léonard.', 'Renaissance', 'Uma escada do Renascimento, com certeza um pouco Leonardo.'),
        x('À la ____, on construit pour être vu.', 'Renaissance', 'No Renascimento, a gente constrói para ser visto.'),
      ],
      explanation: {
        lead: 'Palavra francesa, usada no mundo todo. Com minúscula, é qualquer renascer.',
        blocks: [
          block('Com minúscula', 'Da cidade ou da pessoa.', [
            ["la **renaissance** d'un quartier", 'o renascimento de um bairro'],
          ]),
        ],
      },
    }),
    s('tourelle', 'noun', {
      definition: "petite tour sur le côté d'un château",
      definitionPt: 'pequena torre ao lado de um castelo',
      translationPt: 'torreão, torrinha', english: 'turret', gender: 'f', topics: ['home'],
      examples: [
        x('Une ____ juste pour ranger les balais.', 'tourelle', 'Uma torrinha só para guardar as vassouras.'),
        x('La ____ nord a un fantôme syndiqué.', 'tourelle', 'A torrinha norte tem um fantasma sindicalizado.'),
        x('Trois ____, comme sur un gâteau.', 'tourelles', 'Três torrinhas, como num bolo.'),
      ],
      explanation: {
        lead: '**Tour** + **-elle**: pequena. **Rue**, **ruelle**: rua e ruela!',
        blocks: [
          block('-elle', 'Pequena também.', [
            ['une **ruelle** sombre', 'uma ruela escura'],
          ]),
        ],
      },
    }),
    s('lucarne', 'noun', {
      definition: 'petite fenêtre dans un toit',
      definitionPt: 'pequena janela num telhado',
      translationPt: 'claraboia, lucarna', english: 'skylight', gender: 'f', topics: ['home'],
      examples: [
        x('Par la ____, un rayon et un pigeon.', 'lucarne', 'Pela claraboia, um raio de luz e um pombo.'),
        x("La ____ n'ouvre que l'hiver, hélas.", 'lucarne', 'A claraboia só abre no inverno, infelizmente.'),
        x('Le ballon est allé dans la ____ !', 'lucarne', 'A bola foi no ângulo!', 'pc'),
      ],
      explanation: {
        lead: "No futebol, é o ângulo do gol! E a televisão: **l'étrange lucarne**.",
        blocks: [
          block('Gol!', 'Onde a coruja dorme.', [
            ['en pleine **lucarne** !', 'bem no ângulo!'],
          ]),
        ],
      },
    }),
    s('garde-chasse', 'noun', {
      definition: "homme qui protège les animaux d'une forêt",
      definitionPt: 'homem que protege os animais de uma floresta',
      translationPt: 'guarda-caça', english: 'gamekeeper', gender: 'm', topics: ['work', 'animals'],
      examples: [
        x('Le ____ connaît les cerfs par leur prénom.', 'garde-chasse', 'O guarda-caça conhece os veados pelo nome.'),
        x("Un ____ végétarien, c'est rare.", 'garde-chasse', 'Um guarda-caça vegetariano é raro.'),
        x('Les ____ dorment le jour.', 'garde-chasses', 'Os guarda-caças dormem de dia.'),
      ],
      explanation: {
        lead: 'Igual ao nosso: verbo + nome. A mesma receita: **un garde-robe**... não, **une garde-robe**!',
        blocks: [
          block('O armário', 'Feminino, sem lógica.', [
            ['une **garde-robe**', 'um guarda-roupa'],
          ]),
        ],
      },
    }),
    s('domestique', 'noun', {
      definition: "personne qui travaillait dans la maison d'un riche",
      definitionPt: 'pessoa que trabalhava na casa de um rico',
      translationPt: 'criado, empregado', english: 'servant', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('Le ____ savait tout et ne disait rien.', 'domestique', 'O criado sabia tudo e não dizia nada.', 'im'),
        x("Une ____ a refusé de cirer l'escalier.", 'domestique', 'Uma criada se recusou a encerar a escada.', 'pc'),
        x('Les ____ mangeaient dans la cuisine.', 'domestiques', 'Os criados comiam na cozinha.', 'im'),
      ],
      explanation: {
        lead: 'Hoje soa ofensivo: diga **employé de maison**. O adjetivo vai bem: **un animal domestique**.',
        blocks: [
          block('Em casa', 'De quatro patas.', [
            ['un animal **domestique**', 'um animal de estimação'],
          ]),
        ],
      },
    }),
    s('festin', 'noun', {
      definition: 'repas très riche et abondant',
      definitionPt: 'refeição muito rica e farta',
      translationPt: 'banquete, festim', english: 'feast', gender: 'm', topics: ['food', 'hobbies'],
      examples: [
        x('Un ____ de trente plats et un seul estomac.', 'festin', 'Um banquete de trinta pratos e um só estômago.'),
        x('Pour le chat, une sardine est un ____.', 'festin', 'Para o gato, uma sardinha é um banquete.'),
        x('Les ____ du roi finissaient sous la table.', 'festins', 'Os banquetes do rei acabavam debaixo da mesa.', 'im'),
      ],
      explanation: {
        lead: 'De **fête**: o chapéu do "ê" é o "s" que ficou em **festin**.',
        blocks: [
          block('O chapéu e o "s"', 'Pares para descobrir.', [
            ['forêt, **forestier**', 'floresta, florestal'],
          ]),
        ],
      },
    }),
    s('caprice', 'noun', {
      definition: 'envie soudaine et sans raison',
      definitionPt: 'vontade repentina e sem razão',
      translationPt: 'capricho, birra', english: 'whim', gender: 'm', topics: ['feelings'],
      examples: [
        x('Un ____ du roi : 426 pièces.', 'caprice', 'Um capricho do rei: 426 cômodos.'),
        x("Pas de ____, on n'achète pas le cheval !", 'caprice', 'Nada de birra, não vamos comprar o cavalo!'),
        x('Le bus a ses ____ le lundi.', 'caprices', 'O ônibus tem os seus caprichos às segundas.'),
      ],
      explanation: {
        lead: 'Na criança é birra: **faire un caprice**, no chão do supermercado.',
        blocks: [
          block('No supermercado', 'Corredor dos doces.', [
            ["l'enfant fait un **caprice**", 'a criança está fazendo birra'],
          ]),
        ],
      },
    }),
    s('grandiose', 'adjective', {
      definition: 'très grand et très beau, qui impressionne',
      definitionPt: 'muito grande e muito bonito, que impressiona',
      translationPt: 'grandioso', english: 'grandiose', topics: ['descriptions'],
      examples: [
        x("Un escalier ____ où l'on se perd.", 'grandiose', 'Uma escada grandiosa onde a gente se perde.'),
        x('Une idée ____, donc trop chère.', 'grandiose', 'Uma ideia grandiosa, portanto cara demais.'),
        x('Des projets ____ sur un coin de nappe.', 'grandioses', 'Projetos grandiosos num canto de toalha.'),
      ],
      explanation: {
        lead: 'O barão disse isso do vinho de quatro euros. Igual no masculino e no feminino.',
        blocks: [
          block('Mais simples', 'Olhos arregalados.', [
            ["c'est **énorme** !", 'é enorme!'],
          ]),
        ],
      },
    }),
    s('symétrique', 'adjective', {
      definition: 'qui a deux moitiés exactement pareilles',
      definitionPt: 'que tem duas metades exatamente iguais',
      translationPt: 'simétrico', english: 'symmetrical', topics: ['descriptions'],
      examples: [
        x('Un visage ____, ça ressemble à un masque.', 'symétrique', 'Um rosto simétrico parece uma máscara.'),
        x('La façade est ____, presque. Compte encore.', 'symétrique', 'A fachada é simétrica, quase. Conte de novo.'),
        x('Des jardins ____, coupés aux ciseaux.', 'symétriques', 'Jardins simétricos, cortados a tesoura.'),
      ],
      explanation: {
        lead: 'Som "si-mê-trik". Sem isso: **asymétrique**, com um "s" só, som de "s".',
        blocks: [
          block('Sem isso', 'Cabelo de artista.', [
            ['une coupe **asymétrique**', 'um corte assimétrico'],
          ]),
        ],
      },
    }),
    s('giboyeux', 'adjective', {
      definition: 'riche en animaux sauvages',
      definitionPt: 'rico em animais selvagens',
      translationPt: 'rico em caça', english: 'teeming with game', topics: ['animals', 'nature'],
      examples: [
        x('Un bois ____ et des chasseurs myopes.', 'giboyeux', 'Um bosque rico em caça e caçadores míopes.'),
        x('Une plaine ____ où rien ne bouge.', 'giboyeuse', 'Uma planície rica em caça onde nada se mexe.'),
        x('Le roi aimait ces terres ____.', 'giboyeuses', 'O rei gostava destas terras ricas em caça.', 'im'),
      ],
      explanation: {
        lead: 'Palavra rara, para brilhar no jantar. Vem de **gibier**. "Ji-buá-iê".',
        blocks: [
          block('A raiz', 'Você acabou de ver.', [
            ['le **gibier** se cache', 'a caça se esconde'],
          ]),
        ],
      },
    }),
    s('touffu', 'adjective', {
      definition: 'très épais, avec beaucoup de feuilles ou de poils',
      definitionPt: 'muito espesso, com muitas folhas ou pelos',
      translationPt: 'cerrado, espesso', english: 'bushy, thick', topics: ['descriptions', 'nature'],
      examples: [
        x('Une forêt ____ où le GPS prie.', 'touffue', 'Uma floresta cerrada onde o GPS reza.'),
        x('Ses sourcils ____ abritent un oiseau.', 'touffus', 'As sobrancelhas espessas dele abrigam um pássaro.'),
        x("Un discours ____ : j'ai perdu le verbe.", 'touffu', 'Um discurso emaranhado: perdi o verbo.'),
      ],
      explanation: {
        lead: 'De **touffe**, tufo. O contrário, no cabelo: **clairsemé**, ralo.',
        blocks: [
          block('O tufo', 'Só sobrou este.', [
            ['une **touffe** de cheveux', 'um tufo de cabelo'],
          ]),
        ],
      },
    }),
    s('solennel', 'adjective', {
      definition: 'sérieux et important, comme dans une cérémonie',
      definitionPt: 'sério e importante, como numa cerimônia',
      translationPt: 'solene', english: 'solemn', topics: ['descriptions', 'feelings'],
      examples: [
        x('Un silence ____ avant le fromage.', 'solennel', 'Um silêncio solene antes do queijo.'),
        x('Une promesse ____ : plus jamais de haricots.', 'solennelle', 'Uma promessa solene: feijão, nunca mais.'),
        x('Des adieux ____, puis il revient chercher ses clés.', 'solennels', 'Despedidas solenes, depois ele volta para pegar as chaves.'),
      ],
      explanation: {
        lead: 'Armadilha: escreve-se "en", lê-se "a": "so-la-nél". Como **femme**: "fam".',
        blocks: [
          block('O "e" que vira "a"', 'Só alguns.', [
            ['une **femme** solennelle', 'uma mulher solene'],
          ]),
        ],
      },
    }),
    s('aristocrate', 'noun', {
      definition: 'personne de la noblesse',
      definitionPt: 'pessoa da nobreza',
      translationPt: 'aristocrata', english: 'aristocrat', gender: 'm', topics: ['people'],
      examples: [
        x("L'____ répare lui-même son toit.", 'aristocrate', 'O aristocrata conserta ele mesmo o telhado.'),
        x('Une ____ ruinée loue son château aux mariages.', 'aristocrate', 'Uma aristocrata arruinada aluga o castelo para casamentos.'),
        x('Les ____ fuyaient déguisés en cuisiniers.', 'aristocrates', 'Os aristocratas fugiam disfarçados de cozinheiros.', 'im'),
      ],
      explanation: {
        lead: 'Do grego "governo dos melhores", segundo eles próprios.',
        blocks: [
          block('Curto', 'Com desprezo.', [
            ['un **aristo**', 'um metido a nobre'],
          ]),
        ],
      },
    }),
    s('extravagant', 'adjective', {
      definition: 'bizarre et excessif',
      definitionPt: 'estranho e excessivo',
      translationPt: 'extravagante', english: 'extravagant', topics: ['descriptions'],
      antonym: ['sobre', 'sóbrio'],
      examples: [
        x('Un chapeau ____ avec un vrai navire dessus.', 'extravagant', 'Um chapéu extravagante com um navio de verdade em cima.'),
        x('Une demande ____ : un bain de lait.', 'extravagante', 'Um pedido extravagante: um banho de leite.'),
        x('Des cheminées ____, comme une ville sur le toit.', 'extravagantes', 'Chaminés extravagantes, como uma cidade no telhado.'),
      ],
      explanation: {
        lead: '**Extra-**, fora, + **vaguer**, andar sem rumo. Dinheiro demais: **des dépenses folles**.',
        blocks: [
          block('Loucura', 'Também nos gastos.', [
            ['des dépenses **folles**', 'gastos loucos'],
          ]),
        ],
      },
    }),
    s('symétrie', 'noun', {
      definition: 'qualité de deux moitiés exactement pareilles',
      definitionPt: 'qualidade de duas metades exatamente iguais',
      translationPt: 'simetria', english: 'symmetry', gender: 'f', topics: ['descriptions', 'hobbies'],
      examples: [
        x('La ____ rassure le roi et endort le visiteur.', 'symétrie', 'A simetria tranquiliza o rei e dá sono no visitante.'),
        x('Un tableau penché casse la ____.', 'symétrie', 'Um quadro torto quebra a simetria.'),
        x('Quelle ____ ! Deux escaliers, deux touristes perdus.', 'symétrie', 'Que simetria! Duas escadas, dois turistas perdidos.'),
      ],
      explanation: {
        lead: 'Dois passos em Versalhes e você verá o que é paixão por ela.',
        blocks: [
          block('Em par', 'Meias, por exemplo.', [
            ['la **paire** parfaite', 'o par perfeito'],
          ]),
        ],
      },
    }),
    s('salamandre', 'noun', {
      definition: 'petit animal noir et jaune, emblème du roi',
      definitionPt: 'pequeno animal preto e amarelo, emblema do rei',
      translationPt: 'salamandra', english: 'salamander', gender: 'f', topics: ['animals'],
      examples: [
        x('Il y a huit cents ____ sculptées au plafond.', 'salamandres', 'Há oitocentas salamandras esculpidas no teto.'),
        x('La ____ sort quand il pleut.', 'salamandre', 'A salamandra sai quando chove.'),
        x("Une ____ couronnée, c'était son logo.", 'salamandre', 'Uma salamandra coroada, esse era o logotipo dele.', 'im'),
      ],
      explanation: {
        lead: 'Diziam que ela vivia no fogo e o apagava! Por isso Francisco I a escolheu.',
        blocks: [
          block('O lema dele', 'Do bom e do mau fogo.', [
            ['je nourris le bon **feu**', 'eu alimento o bom fogo'],
          ]),
        ],
      },
    }),
    s('architecture', 'noun', {
      definition: 'art de construire des bâtiments',
      definitionPt: 'arte de construir edifícios',
      translationPt: 'arquitetura', english: 'architecture', gender: 'f', topics: ['hobbies', 'home'],
      examples: [
        x("L'____ a tout prévu, sauf les toilettes.", 'architecture', 'A arquitetura previu tudo, menos os banheiros.', 'pc'),
        x('Une ____ sans clou ni logique.', 'architecture', 'Uma arquitetura sem prego nem lógica.'),
        x("Elle étudie l'____ et vit dans une caravane.", 'architecture', 'Ela estuda arquitetura e mora num trailer.'),
      ],
      explanation: {
        lead: '"Ch" aqui soa "ch" de chuva: "ar-chi-tek-tür". Em **orchestre**, soa "k".',
        blocks: [
          block('Duas leituras', 'Ouça a diferença.', [
            ["l'**architecte** aime l'**orchestre**", 'o arquiteto adora a orquestra'],
          ]),
        ],
      },
    }),
    s('braconnier', 'noun', {
      definition: 'personne qui chasse ou pêche sans permission',
      definitionPt: 'pessoa que caça ou pesca sem permissão',
      translationPt: 'caçador ilegal', english: 'poacher', gender: 'm', topics: ['people', 'animals'],
      examples: [
        x('Le ____ offre un lapin au juge.', 'braconnier', 'O caçador ilegal dá um coelho ao juiz.'),
        x('Une ____ de quatre-vingts ans, trop rapide pour nous.', 'braconnière', 'Uma caçadora ilegal de oitenta anos, rápida demais para nós.'),
        x('Les ____ viennent les nuits sans lune.', 'braconniers', 'Os caçadores ilegais vêm nas noites sem lua.'),
      ],
      explanation: {
        lead: 'Quem vigia: **le garde-chasse**. Quem foi um e virou o outro sabe todos os truques.',
        blocks: [
          block('O ato', 'Multa alta.', [
            ['le **braconnage**', 'a caça ilegal'],
          ]),
        ],
      },
    }),
    s('affût', 'noun', {
      definition: "endroit où l'on attend un animal sans bouger",
      definitionPt: 'lugar onde se espera um animal sem se mexer',
      translationPt: 'tocaia, espreita', english: 'lookout, hide', gender: 'm', topics: ['animals', 'actions'],
      examples: [
        x("À l'____ derrière un arbre, il éternue.", 'affût', 'À espreita atrás de uma árvore, ele espirra.'),
        x("Une photo prise à l'____, après cinq heures.", 'affût', 'Uma foto tirada na tocaia, depois de cinco horas.'),
        x("Toujours à l'____ d'une bonne affaire.", 'affût', 'Sempre à espreita de um bom negócio.'),
      ],
      explanation: {
        lead: "Quase só em **à l'affût**. Para fofocas, promoções e corças.",
        blocks: [
          block('À espreita', 'De fofocas.', [
            ["à l'**affût** des nouvelles", 'à caça de novidades'],
          ]),
        ],
      },
    }),
    s('empailler', 'verb', {
      definition: 'remplir un animal mort pour le garder entier',
      definitionPt: 'encher um animal morto para conservá-lo inteiro',
      translationPt: 'empalhar', english: 'to stuff', topics: ['actions', 'animals'],
      examples: [
        x("On n'____ plus les rois, dommage.", 'empaille', 'Não se empalham mais os reis, que pena.'),
        x('Il a ____ son poisson préféré.', 'empaillé', 'Ele empalhou o seu peixe preferido.', 'pc'),
        x('Je refuse de faire ____ mamie.', 'empailler', 'Eu me recuso a mandar empalhar a vovó.', 'inf'),
      ],
      explanation: {
        lead: 'De **paille**, palha. Ficar parado feito bicho empalhado: **rester empaillé**.',
        blocks: [
          block('Palha', 'No copo também: canudo!', [
            ['une **paille** en carton', 'um canudo de papelão'],
          ]),
        ],
      },
    }),
    s('carrosse', 'noun', {
      definition: 'voiture de luxe tirée par des chevaux',
      definitionPt: 'veículo de luxo puxado por cavalos',
      translationPt: 'carruagem', english: 'carriage', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ redevient citrouille à minuit.', 'carrosse', 'A carruagem volta a ser abóbora à meia-noite.'),
        x('Un ____ doré, sans ceinture de sécurité.', 'carrosse', 'Uma carruagem dourada, sem cinto de segurança.'),
        x('Les ____ font la queue devant le perron.', 'carrosses', 'As carruagens fazem fila na frente da escadaria.'),
      ],
      explanation: {
        lead: '**La cinquième roue du carrosse**: a quinta roda, quem sobra na história.',
        blocks: [
          block('Sobrando', 'Ninguém me ouve.', [
            ['la cinquième **roue** du carrosse', 'o zero à esquerda'],
          ]),
        ],
      },
    }),
    s('valet', 'noun', {
      definition: 'homme qui servait un maître ; aussi, carte à jouer',
      definitionPt: 'homem que servia um senhor; também, carta de baralho',
      translationPt: 'criado, valete', english: 'manservant, jack', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('Le ____ porte la bougie et les secrets.', 'valet', 'O criado carrega a vela e os segredos.'),
        x("J'ai le ____ de cœur, et toi rien.", 'valet', 'Tenho o valete de copas, e você, nada.'),
        x('Deux ____ pour mettre une seule botte.', 'valets', 'Dois criados para calçar uma só bota.'),
      ],
      explanation: {
        lead: 'O "t" é mudo. No baralho: **valet, dame, roi**.',
        blocks: [
          block('As cartas', '"V", "D" e "R".', [
            ['**valet**, dame, roi', 'valete, dama, rei'],
          ]),
        ],
      },
    }),
    s('prétentieux', 'adjective', {
      definition: 'qui se croit supérieur aux autres',
      definitionPt: 'que se acha superior aos outros',
      translationPt: 'pretensioso, metido', english: 'pretentious', topics: ['people', 'descriptions'],
      antonym: ['modeste', 'modesto'],
      examples: [
        x('Un guide ____ corrige Léonard de Vinci.', 'prétentieux', 'Um guia metido corrige Leonardo da Vinci.'),
        x('Une lettre ____, avec trois fautes.', 'prétentieuse', 'Uma carta pretensiosa, com três erros.'),
        x('Des invités ____ et leurs petits chiens.', 'prétentieux', 'Convidados metidos e os seus cachorrinhos.'),
      ],
      explanation: {
        lead: '"Ti" com som de "s": "prê-tã-ciê". Falso amigo: **prétendre** é afirmar, sem prova.',
        blocks: [
          block('Afirmar', 'Não é pretender!', [
            ['il **prétend** être comte', 'ele afirma ser conde'],
          ]),
        ],
      },
    }),
    s('faste', 'noun', {
      definition: "luxe qu'on montre",
      definitionPt: 'luxo que se mostra',
      translationPt: 'fausto, pompa', english: 'splendor', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Le ____ coûte cher, le chauffage aussi.', 'faste', 'O fausto custa caro, o aquecimento também.'),
        x('Un mariage sans ____, avec des sandwichs.', 'faste', 'Um casamento sem pompa, com sanduíches.'),
        x('Les ____ de la cour cachaient les dettes.', 'fastes', 'As pompas da corte escondiam as dívidas.', 'im'),
      ],
      explanation: {
        lead: 'Do latim, dia permitido, de sorte: **un jour faste**. O azarado: **un jour néfaste**.',
        blocks: [
          block('Dia de sorte', 'Jogue na loteria.', [
            ['un jour **faste**', 'um dia de sorte'],
          ]),
        ],
      },
    }),
    s('seigneurial', 'adjective', {
      definition: 'qui appartient à un noble propriétaire de terres',
      definitionPt: 'que pertence a um nobre dono de terras',
      translationPt: 'senhorial', english: 'manorial', topics: ['home', 'people'],
      examples: [
        x('Un four ____, payant bien sûr.', 'seigneurial', 'Um forno senhorial, pago, claro.'),
        x('Une table ____ pour deux œufs durs.', 'seigneuriale', 'Uma mesa senhorial para dois ovos cozidos.'),
        x('Des droits ____ sur les pigeons.', 'seigneuriaux', 'Direitos senhoriais sobre os pombos.'),
      ],
      explanation: {
        lead: 'Só o senhor podia ter pombal! Hoje os pombos se vingaram e tomaram Paris.',
        blocks: [
          block('O dono', 'Também em oração.', [
            ['le **seigneur** du village', 'o senhor da vila'],
          ]),
        ],
      },
    }),
    s('lièvre', 'noun', {
      definition: 'animal sauvage plus grand que le lapin',
      definitionPt: 'animal selvagem maior que o coelho',
      translationPt: 'lebre', english: 'hare', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ dort, la tortue avance.', 'lièvre', 'A lebre dorme, a tartaruga avança.'),
        x('Un ____ a traversé sans regarder.', 'lièvre', 'Uma lebre atravessou sem olhar.', 'pc'),
        x('Des ____ boxent dans le champ en mars.', 'lièvres', 'As lebres lutam boxe no campo em março.'),
      ],
      explanation: {
        lead: 'Masculino! Na fábula: **le lièvre et la tortue**. Na maratona, é o corredor que puxa o ritmo.',
        blocks: [
          block('Na fábula', '"De nada adianta correr".', [
            ['rien ne sert de **courir**', 'de nada adianta correr'],
          ]),
        ],
      },
    }),
    s('faisan', 'noun', {
      definition: "oiseau aux belles couleurs qu'on chasse",
      definitionPt: 'ave de belas cores que se caça',
      translationPt: 'faisão', english: 'pheasant', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ marche sur la route, très digne.', 'faisan', 'Um faisão anda pela estrada, muito digno.'),
        x('Le ____ rôti, une recette de comte.', 'faisan', 'Faisão assado, uma receita de conde.'),
        x('Des ____ lâchés la veille, est-ce du sport ?', 'faisans', 'Faisões soltos na véspera, isso é esporte?'),
      ],
      explanation: {
        lead: 'Soa "fe-zã", igual a **faisant**, fazendo. Decoração da sala também: na parede.',
        blocks: [
          block('Mesmo som', 'Só o contexto salva.', [
            ['en **faisant** un gâteau', 'fazendo um bolo'],
          ]),
        ],
      },
    }),
    s('flair', 'noun', {
      definition: "bon nez d'un chien ; aussi, intuition",
      definitionPt: 'bom nariz de um cachorro; também, intuição',
      translationPt: 'faro', english: 'sense of smell, flair', gender: 'm', topics: ['animals', 'people'],
      examples: [
        x('Le ____ du chien a trouvé le saucisson.', 'flair', 'O faro do cachorro achou o salame.', 'pc'),
        x('Elle a du ____ pour les appartements hantés.', 'flair', 'Ela tem faro para apartamentos mal-assombrados.'),
        x('Sans ____, achète une carte.', 'flair', 'Sem faro, compre um mapa.', 'i'),
      ],
      explanation: {
        lead: 'Exato: "faro" nos dois sentidos. O verbo **flairer**: farejar uma armadilha.',
        blocks: [
          block('Farejar', 'Tem coisa aí.', [
            ['je **flaire** un piège', 'estou sentindo cheiro de armadilha'],
          ]),
        ],
      },
    }),
    s('forestier', 'adjective', {
      definition: 'qui concerne les bois',
      definitionPt: 'que diz respeito aos bosques',
      translationPt: 'florestal', english: 'forest', topics: ['nature'],
      examples: [
        x('Un chemin ____ fermé par un arbre.', 'forestier', 'Um caminho florestal fechado por uma árvore.'),
        x('Une maison ____ sans voisin ni réseau.', 'forestière', 'Uma casa florestal sem vizinho nem sinal.'),
        x('Des gardes ____ à vélo.', 'forestiers', 'Guardas-florestais de bicicleta.'),
      ],
      explanation: {
        lead: '**Forêt** com chapéu, **forestier** com "s": o par que você já conhece.',
        blocks: [
          block('No cardápio', 'Com cogumelos!', [
            ['une omelette **forestière**', 'uma omelete com cogumelos'],
          ]),
        ],
      },
    }),
    s('cheval', 'noun', {
      definition: "grand animal qu'on monte",
      definitionPt: 'animal grande que se monta',
      translationPt: 'cavalo', english: 'horse', gender: 'm', topics: ['animals'],
      examples: [
        x("Mon ____ refuse d'entrer dans l'ascenseur.", 'cheval', 'O meu cavalo se recusa a entrar no elevador.'),
        x('Un ____ blanc attend le prince, en retard.', 'cheval', 'Um cavalo branco espera o príncipe, atrasado.'),
        x('Les ____ du roi avaient un dentiste.', 'chevaux', 'Os cavalos do rei tinham dentista.', 'im'),
      ],
      explanation: {
        lead: 'Plural **chevaux**. Potência do carro também: **cent chevaux**, em "CV".',
        blocks: [
          block('O carro', 'Lenda francesa.', [
            ['une deux-**chevaux**', 'um Citroën 2CV'],
          ]),
        ],
      },
    }),
    s('grossier', 'adjective', {
      definition: 'mal élevé ; aussi, pas fin',
      definitionPt: 'mal-educado; também, sem refinamento',
      translationPt: 'grosseiro', english: 'rude, coarse', topics: ['descriptions', 'people'],
      antonym: ['poli', 'educado'],
      examples: [
        x('Un comte ____ rote à table.', 'grossier', 'Um conde grosseiro arrota à mesa.'),
        x('Une erreur ____ : le roi avait trois bras.', 'grossière', 'Um erro grosseiro: o rei tinha três braços.', 'im'),
        x('Des tissus ____ qui grattent.', 'grossiers', 'Tecidos grosseiros que pinicam.'),
      ],
      explanation: {
        lead: 'De **gros**. Quem vende no atacado: **un grossiste**.',
        blocks: [
          block('Gentileza', 'O oposto.', [
            ['**poli** comme un marquis', 'educado como um marquês'],
          ]),
        ],
      },
    }),
    s('hurlement', 'noun', {
      definition: 'cri très fort et long',
      definitionPt: 'grito muito forte e longo',
      translationPt: 'uivo, urro', english: 'howl, scream', gender: 'm', topics: ['animals', 'communication'],
      examples: [
        x("Un ____ dans la nuit : le coq s'est trompé.", 'hurlement', 'Um urro na noite: o galo se enganou.'),
        x('Le ____ du loup, ou du vent, au choix.', 'hurlement', 'O uivo do lobo, ou do vento, à escolha.'),
        x("Des ____ de joie dans l'escalier.", 'hurlements', 'Urros de alegria na escada.'),
      ],
      explanation: {
        lead: '**Hurler**: uivar e berrar. "H" aspirado: **le hurlement**.',
        blocks: [
          block('Berrar', 'Lobo ou vizinho.', [
            ['arrête de **hurler** !', 'pare de berrar!'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Poser un lapin', {
      definition: 'ne pas venir à un rendez-vous (familier)',
      definitionPt: 'Oito horas. Nove. A vela derreteu inteira.',
      translationPt: 'dar o bolo, deixar plantado', english: 'To stand someone up', topics: ['people'],
      example: { text: "Il n'est pas venu ! Il a osé me poser un ____ !", answer: 'lapin', wrong: ['matin', 'lapins', 'sapin'], pt: 'Ele não veio! Teve a coragem de me dar o bolo!' },
      explanation: {
        lead: 'Coelho para eles, bolo para nós. Doce, nenhum dos dois.',
        blocks: [
          block('Bem carinhoso', 'O mesmo bicho.', [
            ['mon petit **lapin**', 'meu coelhinho (carinhoso)'],
          ]),
        ],
      },
    }),
    p('Courir deux lièvres à la fois', {
      definition: 'vouloir faire deux choses en même temps',
      definitionPt: 'Duas provas, dois empregos, um só domingo.',
      translationPt: 'querer abraçar o mundo', english: 'To try to do two things at once', topics: ['actions'],
      example: { text: 'À courir deux ____ à la fois, on dîne de carottes.', answer: 'lièvres', wrong: ['lièvre', 'livres', 'lèvres'], pt: 'Querendo abraçar o mundo, a gente janta cenoura.' },
      explanation: {
        lead: 'O provérbio completo termina mal: quem corre atrás de duas não pega nenhuma.',
        blocks: [
          block('Lábios e livros', 'Quase o mesmo som.', [
            ['les **lèvres**, les **livres**', 'os lábios, os livros'],
          ]),
        ],
      },
    }),
    p('Brouiller les pistes', {
      definition: 'créer de la confusion pour ne pas être découvert',
      definitionPt: 'Três nomes, dois passaportes, um bigode falso.',
      translationPt: 'despistar', english: "To cover one's tracks", topics: ['actions', 'communication'],
      example: { text: "Le cerf entre dans l'eau pour brouiller les ____.", answer: 'pistes', wrong: ['piste', 'pièces', 'postes'], pt: 'O veado entra na água para despistar.' },
      explanation: {
        lead: 'Embaralhar as pegadas, como os ovos: **des œufs brouillés**.',
        blocks: [
          block('De esqui', 'Outra piste.', [
            ['une **piste** noire', 'uma pista preta (a mais difícil)'],
          ]),
        ],
      },
    }),
    p('Une mise en scène', {
      definition: 'une situation préparée pour tromper ou impressionner',
      definitionPt: 'A janela quebrada, mas o vidro caiu do lado de fora.',
      translationPt: 'uma armação, uma encenação', english: 'A setup', topics: ['communication', 'hobbies'],
      example: { text: 'Le vol du trophée ? Une ____ en scène de Léonard !', answer: 'mise', wrong: ['mises', 'mine', 'messe'], pt: 'O roubo do troféu? Uma armação de Léonard!' },
      explanation: {
        lead: 'Você viu o **metteur en scène** em Avignon. Aqui, o diretor é o ladrão.',
        blocks: [
          block('A roupa', 'Também do verbo **mettre**.', [
            ['la **mise** du comte', 'os trajes do conde'],
          ]),
        ],
      },
    }),
    p('Avoir le bras long', {
      definition: "avoir beaucoup d'influence",
      definitionPt: 'Um telefonema, e a multa sumiu.',
      translationPt: 'ter as costas quentes, ter influência', english: 'To have friends in high places', topics: ['people'],
      example: { text: 'Pour dormir au château, il faut avoir le ____ long.', answer: 'bras', wrong: ['pas', 'brin', 'bas'], pt: 'Para dormir no castelo, é preciso ter influência.' },
      explanation: {
        lead: 'Braço comprido, que alcança qualquer porta. Cuidado com quem cumprimenta.',
        blocks: [
          block('De ferro', 'No bar.', [
            ['un **bras** de fer', 'uma queda de braço'],
          ]),
        ],
      },
    }),
    p('Prendre racine', {
      definition: 'attendre très longtemps au même endroit',
      definitionPt: 'Você escolheu esperar aqui. Já faz duas horas.',
      translationPt: 'criar raiz (de tanto esperar)', english: 'To wait forever', topics: ['time'],
      example: { text: 'Descends ! Je commence à prendre ____ dans cet escalier.', answer: 'racine', wrong: ['racines', 'rancune', 'ruine'], pt: 'Desça! Já estou criando raiz nesta escada.' },
      explanation: {
        lead: 'Igual a nós. Na outra escada, Léonard também espera.',
        blocks: [
          block('Cenoura', 'A que se come.', [
            ['la carotte est une **racine**', 'a cenoura é uma raiz'],
          ]),
        ],
      },
    }),
    p('Avoir des papillons dans le ventre', {
      definition: "sentir l'émotion d'être amoureux",
      definitionPt: 'Ela entrou no salão. As suas mãos gelaram.',
      translationPt: 'sentir borboletas no estômago', english: "To have butterflies in one's stomach", topics: ['feelings'],
      example: { text: 'À chaque bal, elle semblait avoir des ____ dans le ventre.', answer: 'papillons', wrong: ['papillon', 'pavillons', 'papiers'], pt: 'Em cada baile, ela parecia sentir borboletas no estômago.' },
      explanation: {
        lead: 'As nossas ficam no estômago; as deles, na barriga.',
        blocks: [
          block('No para-brisa', 'A outra borboleta: uma multa!', [
            ['un **papillon** sur le pare-brise', 'uma multa no para-brisa'],
          ]),
        ],
      },
    }),
    p('Faire la grasse matinée', {
      definition: 'dormir tard le matin',
      definitionPt: 'Dez horas. Onze. A corneta tocou para ninguém.',
      translationPt: 'dormir até tarde', english: 'To sleep in', topics: ['time', 'home'],
      example: { text: 'Le dimanche, même le roi veut faire la grasse ____.', answer: 'matinée', wrong: ['matin', 'mariée', 'marée'], pt: 'No domingo, até o rei quer dormir até tarde.' },
      explanation: {
        lead: 'A "manhã gorda". Bem melhor que regime.',
        blocks: [
          block('Noite em claro', 'O contrário.', [
            ['faire une nuit **blanche**', 'passar a noite em claro'],
          ]),
        ],
      },
    }),
    p('Les chiens aboient, la caravane passe', {
      definition: 'il ne faut pas écouter les critiques',
      definitionPt: 'Todos riem do seu ônibus amarelo. Você acelera.',
      translationPt: 'os cães ladram e a caravana passa', english: 'Let them talk', topics: ['communication'],
      example: { text: 'On rit de nous, mais les chiens ____, la caravane passe.', answer: 'aboient', wrong: ['aboie', 'envoient', 'appuient'], pt: 'Riem da gente, mas os cães ladram e a caravana passa.' },
      explanation: {
        lead: 'Provérbio que veio do deserto. O micro-ônibus aprova.',
        blocks: [
          block('A caravana', 'Hoje, com fogãozinho.', [
            ['voyager en **caravane**', 'viajar de trailer'],
          ]),
        ],
      },
    }),
    p("C'est au poil !", {
      definition: "c'est exactement ce qu'il faut (familier)",
      definitionPt: 'A chave entrou, girou, clicou. Perfeito.',
      translationPt: 'está no ponto! perfeito!', english: "That's just right!", topics: ['descriptions'],
      example: { text: "Une chambre, un lit, une seule porte : c'est au ____ !", answer: 'poil', wrong: ['poils', 'poids', 'pied'], pt: 'Um quarto, uma cama, uma só porta: perfeito!' },
      explanation: {
        lead: 'Preciso, por um fio de cabelo. **À un poil près**: por um triz.',
        blocks: [
          block('Por um triz', 'Um cabelo.', [
            ['à un **poil** près', 'por um triz'],
          ]),
        ],
      },
    }),
    p('Tomber sur un os', {
      definition: 'rencontrer un problème inattendu',
      definitionPt: 'Tudo ia bem. Aí apareceu uma porta sem chave.',
      translationPt: 'dar com um problema', english: 'To hit a snag', topics: ['feelings'],
      example: { text: 'Au dernier étage, on risque de tomber sur un ____.', answer: 'os', wrong: ['ours', 'mots', 'sol'], pt: 'No último andar, a gente corre o risco de dar com um problema.' },
      explanation: {
        lead: 'O açougueiro cortava macio, e de repente... No singular, "óss"; no plural, **des os** soa "dê-zô"!',
        blocks: [
          block('Um som, dois sons', 'Regra maluca.', [
            ['un **os**, des **os**', 'um osso, ossos'],
          ]),
        ],
      },
    }),
    p('Quand on parle du loup, on en voit la queue', {
      definition: "la personne arrive juste quand on parle d'elle",
      definitionPt: '"Aquele Léonard nunca aparece..." "Bom dia!"',
      translationPt: 'falando no diabo, aparece o rabo', english: 'Speak of the devil', topics: ['people', 'communication'],
      example: { text: 'Léonard ! Quand on parle du ____, on en voit la queue !', answer: 'loup', wrong: ['loups', 'coup', 'trou'], pt: 'Léonard! Falando no diabo, aparece o rabo!' },
      explanation: {
        lead: 'No dia a dia, só a primeira metade: **quand on parle du loup...**',
        blocks: [
          block('Pronto', 'O resto fica no ar.', [
            ['quand on **parle** du loup...', 'falando no diabo...'],
          ]),
        ],
      },
    }),
    p('Se casser le nez', {
      definition: 'trouver la porte fermée ; aussi, échouer',
      definitionPt: 'Correu, subiu, bateu. "Fechado às terças."',
      translationPt: 'dar com a cara na porta', english: 'To find nobody home', topics: ['actions'],
      example: { text: 'Téléphone avant, sinon tu vas te casser le ____.', answer: 'nez', wrong: ['né', 'nœud', 'nid'], pt: 'Ligue antes, senão você vai dar com a cara na porta.' },
      explanation: {
        lead: 'Nariz para eles, cara para nós. A porta é a mesma.',
        blocks: [
          block('Ao nariz de todos', 'Bem na frente.', [
            ['passer sous le **nez**', 'escapar por entre os dedos'],
          ]),
        ],
      },
    }),
    p("Ne pas vendre la peau de l'ours avant de l'avoir tué", {
      definition: 'ne pas se réjouir trop tôt',
      definitionPt: 'Já comprou o champanhe. O contrato, ainda não assinou.',
      translationPt: 'não contar com o ovo antes da hora', english: "Don't count your chickens before they hatch", topics: ['time'],
      example: { text: "Attends le contrat : il ne faut pas vendre la peau de l'____ avant de l'avoir tué.", answer: 'ours', wrong: ['os', 'ourson', 'course'], pt: 'Espere o contrato: não se deve contar com o ovo antes da hora.' },
      explanation: {
        lead: 'Urso, ovo, galinha: cada povo se adianta com um bicho.',
        blocks: [
          block('Mal-educado', 'Outro urso.', [
            ['un **ours** mal léché', 'um casca-grossa'],
          ]),
        ],
      },
    }),
    p('Être une fine gueule', {
      definition: 'aimer et reconnaître la bonne cuisine',
      definitionPt: 'Ele provou o molho e disse o nome da cozinheira.',
      translationPt: 'ser bom de garfo, ter paladar fino', english: 'To be a foodie', topics: ['food', 'people'],
      example: { text: 'Pour aimer le lièvre au chocolat, il faut être une fine ____.', answer: 'gueule', wrong: ['gueules', 'guerre', 'foule'], pt: 'Para gostar de lebre ao chocolate, é preciso ter paladar fino.' },
      explanation: {
        lead: 'Aqui **gueule** é elogio! Outro: **un gourmet**.',
        blocks: [
          block('Guloso', 'Parecido, mas come mais.', [
            ['un **gourmand**', 'um guloso'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('chambord-escalier', 'Le double escalier', {
      cefr: 'B2',
      summaryPt: 'No castelo: dois amigos, duas espirais e um encontro impossível',
      topics: ['places', 'home'],
      dialogue: {
        scene: "Dans l'escalier double, une visiteuse te parle à travers une ouverture.",
        scenePt: 'Na escada dupla, uma visitante fala com você por uma abertura.',
        partner: { name: 'Blanche, visiteuse perdue', icon: '🌀' },
        turns: [
          { speaker: 'them', text: 'Hé ! Vous, là ! Vous montez ou vous descendez ?', pt: 'Ei! O senhor aí! Está subindo ou descendo?' },
          { speaker: 'you', text: 'Je monte. Enfin, je crois.', pt: 'Estou subindo. Quer dizer, eu acho.', wrong: ['Je monte. Enfin, je crois que.', 'Je monter. Enfin, je crois.', "J'ai monte. Enfin, je crois."] },
          { speaker: 'them', text: "Moi, je descends depuis onze heures. J'ai vu trois fois la même salamandre.", pt: 'Eu estou descendo desde as onze. Vi três vezes a mesma salamandra.' },
          { speaker: 'you', text: "Il y a huit cents ____ sculptées au plafond. C'est normal !", answer: 'salamandres', wrong: ['salamandre', 'salaires', 'salles'], pt: 'Há oitocentas salamandras esculpidas no teto. É normal!' },
          { speaker: 'them', text: 'Huit cents ?! Alors, je suis peut-être presque arrivée.', pt: 'Oitocentas?! Então talvez eu esteja quase chegando.' },
          { speaker: 'you', text: 'Quelle ____ ! Deux escaliers, deux touristes perdus. Attendez-moi là !', answer: 'symétrie', wrong: ['symétries', 'symptôme', 'symphonie'], pt: 'Que simetria! Duas escadas, dois turistas perdidos. Espere por mim aí!' },
          { speaker: 'them', text: 'Je ne bouge plus. Vous êtes où ?', pt: 'Não me mexo mais. Onde o senhor está?' },
          { speaker: 'you', text: 'Juste en face. Mais je ne peux pas vous rejoindre.', pt: 'Bem em frente. Mas não consigo chegar até a senhora.', wrong: ['Juste en face. Mais je ne peux pas vous rejoint.', 'Juste en face. Mais je ne peux vous pas rejoindre.', 'Juste au face. Mais je ne peux pas vous rejoindre.'] },
          { speaker: 'them', text: "Mon mari a disparu dans l'autre spirale en 2019. Je plaisante. À midi.", pt: 'O meu marido sumiu na outra espiral em 2019. Brincadeira. Ao meio-dia.' },
          { speaker: 'you', text: "Un escalier ____ où l'on se perd. On m'avait prévenu.", answer: 'grandiose', wrong: ['grandioses', 'grand-mère', 'grand-père'], pt: 'Uma escada grandiosa onde a gente se perde. Tinham me avisado.' },
          { speaker: 'them', text: 'Le roi voulait éviter sa femme, il paraît. Ça marche toujours.', pt: 'O rei queria evitar a esposa, parece. Ainda funciona.' },
          { speaker: 'you', text: 'Montez de deux étages, moi je reste ici.', pt: 'Suba dois andares, eu fico aqui.', wrong: ['Monte de deux étages, moi je restes ici.', 'Montez de deux étage, moi je reste ici.', 'Montez deux de étages, moi je reste ici.'] },
          { speaker: 'them', text: "Bonne idée ! ... Ah ! J'arrive sur le toit. Et vous ?", pt: 'Boa ideia! ... Ah! Cheguei ao telhado. E o senhor?' },
          { speaker: 'you', text: 'Descends ! Je commence à prendre ____ dans cet escalier.', answer: 'racine', wrong: ['racines', 'rancune', 'ruine'], pt: 'Desça! Já estou criando raiz nesta escada.' },
          { speaker: 'them', text: "Ne prenez pas racine, prenez l'ascenseur ! Il y en a un, derrière.", pt: 'Não crie raiz, pegue o elevador! Tem um, lá atrás.' },
          { speaker: 'you', text: "Un ascenseur ?! Léonard s'____ dans sa propre maison.", answer: 'égare', wrong: ['égarent', 'égarer', 'égarons'], pt: 'Um elevador?! Léonard se perde na própria casa.' },
          { speaker: 'them', text: 'Le guide ? Je le vois ! Il cherche la sortie, lui aussi.', pt: 'O guia? Estou vendo! Ele também está procurando a saída.' },
          { speaker: 'you', text: 'Téléphone avant, sinon tu vas te casser le ____.', answer: 'nez', wrong: ['né', 'nœud', 'nid'], pt: 'Ligue antes, senão você vai dar com a cara na porta.' },
          { speaker: 'them', text: 'En haut, il y a un petit mot : « Je reviens dans dix minutes. » Il date de mars.', pt: 'Aqui em cima tem um bilhete: "Volto em dez minutos". É de março.' },
          { speaker: 'you', text: "L'____ a tout prévu, sauf les toilettes. Et les cafés !", answer: 'architecture', wrong: ['architectures', 'architecte', 'archipel'], pt: 'A arquitetura previu tudo, menos os banheiros. E os cafés!' },
          { speaker: 'them', text: 'Trop tard, je descends en chercher un. Mais quelle vue, monsieur !', pt: 'Tarde demais, vou descer para procurar um. Mas que vista, senhor!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Léonard soutient qu'il faut se perdre pour connaître un lieu. Toi, tu préfères avoir un plan.",
      scenePt: 'Léonard sustenta que é preciso se perder para conhecer um lugar. Você prefere ter um mapa.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Un plan ? Range ça ! Un château se visite avec les pieds.', pt: 'Um mapa? Guarde isso! Um castelo se visita com os pés.' },
        { speaker: 'you', text: 'Mes pieds visitent depuis trois heures.', pt: 'Os meus pés estão visitando há três horas.', wrong: ['Mes pieds visite depuis trois heures.', 'Mes pied visitent depuis trois heures.', 'Mes pieds visitent il y a trois heures.'] },
        { speaker: 'them', text: "Et qu'est-ce que tu as trouvé ? Une chose qui n'est pas sur la carte !", pt: 'E o que você achou? Uma coisa que não está no mapa!' },
        { speaker: 'you', text: 'Une ____ juste pour ranger les balais. Superbe, vraiment.', answer: 'tourelle', wrong: ['tourelles', 'tournée', 'tournesol'], pt: 'Uma torrinha só para guardar as vassouras. Uma maravilha, de verdade.' },
        { speaker: 'them', text: "Personne ne l'avait vue depuis 1912 ! Grâce à toi !", pt: 'Ninguém a via desde 1912! Graças a você!' },
        { speaker: 'you', text: 'Et vous, vous vous êtes perdu combien de fois ?', pt: 'E o senhor, se perdeu quantas vezes?', wrong: ['Et vous, vous êtes vous perdu combien de fois ?', 'Et vous, vous vous avez perdu combien de fois ?', 'Et vous, vous vous êtes perdu combien des fois ?'] },
        { speaker: 'them', text: "Quatre cent vingt-six. Une fois par pièce. C'est l'examen.", pt: 'Quatrocentas e vinte e seis. Uma vez por cômodo. É a prova.' },
        { speaker: 'you', text: "Un ____ dans la nuit : le coq s'est trompé. C'est ce que j'ai entendu hier ?", answer: 'hurlement', wrong: ['hurlements', 'parlement', 'chargement'], pt: 'Um urro na noite: o galo se enganou. Foi isso que eu ouvi ontem?' },
        { speaker: 'them', text: "Le coq, non. C'était moi. La porte de la chapelle s'était fermée.", pt: 'O galo, não. Era eu. A porta da capela tinha se fechado.' },
        { speaker: 'you', text: 'Au dernier étage, on risque de tomber sur un ____.', answer: 'os', wrong: ['ours', 'mots', 'sol'], pt: 'No último andar, a gente corre o risco de dar com um problema.' },
        { speaker: 'them', text: "Mais quel os ! J'ai dormi dans le lit du roi.", pt: 'Mas que problema bom! Dormi na cama do rei.' },
        { speaker: 'you', text: 'Avec un plan, vous auriez dormi chez vous.', pt: 'Com um mapa, o senhor teria dormido em casa.', wrong: ['Avec un plan, vous aurez dormi chez vous.', 'Avec un plan, vous seriez dormi chez vous.', 'Avec un plan, vous auriez dormir chez vous.'] },
        { speaker: 'them', text: "Chez moi, il n'y a pas de plafond en or. Tu as déjà fait un beau voyage sans te tromper de route ?", pt: 'Em casa não tem teto de ouro. Você já fez uma viagem bonita sem errar o caminho?' },
        { speaker: 'you', text: 'Non, jamais. Les erreurs font les histoires.', pt: 'Não, nunca. Os erros fazem as histórias.', wrong: ['Non, jamais. Les erreurs fait les histoires.', 'Non, jamais. Les erreurs font des histoire.', 'Non, jamais. Les erreurs sont font les histoires.'] },
        { speaker: 'them', text: 'Tu vois ! Et ton plan, il montre les fantômes ?', pt: 'Está vendo! E o seu mapa, mostra os fantasmas?' },
        { speaker: 'you', text: "Par la ____, un rayon et un pigeon. Je n'ai rien vu d'autre.", answer: 'lucarne', wrong: ['lucarnes', 'lune', 'lustre'], pt: 'Pela claraboia, um raio de luz e um pombo. Não vi mais nada.' },
        { speaker: 'them', text: "Le pigeon, c'est lui ! Tu parles comme un gardien, maintenant.", pt: 'O pombo é ele! Agora você fala como um guarda.' },
        { speaker: 'you', text: 'Sans ____, achète une carte. Moi, je garde les deux.', answer: 'flair', wrong: ['flairs', 'fleur', 'flic'], pt: 'Sem faro, compre um mapa. Eu fico com os dois.' },
        { speaker: 'them', text: 'Un plan pour les faibles, un nez pour les braves !', pt: 'Mapa para os fracos, nariz para os bravos!' },
        { speaker: 'you', text: 'Et une boussole pour rentrer dîner.', pt: 'E uma bússola para voltar para o jantar.', wrong: ['Et un boussole pour rentrer dîner.', 'Et une boussole pour rentrer dîne.', 'Et une boussole par rentrer dîner.'] },
        { speaker: 'them', text: "Le flair d'abord, la carte pour le retour. Marché conclu.", pt: 'Primeiro o faro, o mapa para a volta. Negócio fechado.' },
      ],
    },
    {
      scene: "Un groupe scolaire est coincé dans l'escalier et Léonard panique. Tu organises la sortie avec lui.",
      scenePt: 'Um grupo escolar está preso na escada, e Léonard entra em pânico. Você organiza a saída com ele.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Trente enfants ! Quinze montent, quinze descendent, et ils crient tous !', pt: 'Trinta crianças! Quinze sobem, quinze descem, e todas gritam!' },
        { speaker: 'you', text: "Des ____ de joie dans l'escalier. Ils s'amusent, Léonard !", answer: 'hurlements', wrong: ['hurlement', 'parlements', 'huiles'], pt: 'Urros de alegria na escada. Elas estão se divertindo, Léonard!' },
        { speaker: 'them', text: 'Eux, oui ! La maîtresse pleure devant une cheminée.', pt: 'Elas, sim! A professora está chorando na frente de uma chaminé.' },
        { speaker: 'you', text: 'Il faut un chef dans chaque escalier.', pt: 'É preciso um chefe em cada escada.', wrong: ['Il faut un chef dans chaque escaliers.', 'Il faut une chef dans chacun escalier.', "Il faut d'un chef dans chaque escalier."] },
        { speaker: 'them', text: 'Moi à gauche ! Non, je suis déjà à droite. Où est la gauche ?', pt: 'Eu na esquerda! Não, já estou na direita. Onde é a esquerda?' },
        { speaker: 'you', text: 'Le ____ sonne : le cerf est loin. Vous avez encore votre instrument ?', answer: 'cor', wrong: ['cors', 'cou', 'coq'], pt: 'A trompa toca: o veado está longe. O senhor ainda tem o seu instrumento?' },
        { speaker: 'them', text: "Toujours ! Mais je ne connais qu'une chanson. Joyeux anniversaire.", pt: 'Sempre! Mas só sei uma música. Parabéns a você.' },
        { speaker: 'you', text: "Parfait. Ils suivront la musique jusqu'en bas.", pt: 'Perfeito. Elas vão seguir a música até lá embaixo.', wrong: ["Parfait. Ils suivront la musique jusqu'au bas de.", "Parfait. Ils suivrons la musique jusqu'en bas.", "Parfait. Ils suivent sera la musique jusqu'en bas."] },
        { speaker: 'them', text: 'Je joue ! ... Vingt-deux arrivent ! Il en manque huit !', pt: 'Estou tocando! ... Vinte e dois chegaram! Faltam oito!' },
        { speaker: 'you', text: 'Deux ____ boivent dans le bassin du roi. Regardez par la fenêtre !', answer: 'biches', wrong: ['biche', 'bières', 'bûches'], pt: 'Duas corças bebem no tanque do rei. Olhe pela janela!' },
        { speaker: 'them', text: 'Avec huit enfants à côté, qui leur donnent des biscuits !', pt: 'Com oito crianças ao lado, dando biscoito para elas!' },
        { speaker: 'you', text: 'Une ____ pour le pique-nique, et des fourmis. Ils ont tout compris.', answer: 'clairière', wrong: ['clairières', 'clarinette', 'carrière'], pt: 'Uma clareira para o piquenique, e formigas. Elas entenderam tudo.' },
        { speaker: 'them', text: 'Trente ! Le compte est bon ! Et la maîtresse ?', pt: 'Trinta! A conta fechou! E a professora?' },
        { speaker: 'you', text: 'Léonard ! Quand on parle du ____, on en voit la queue !', answer: 'loup', wrong: ['loups', 'coup', 'trou'], pt: 'Léonard! Falando no diabo, aparece o rabo!' },
        { speaker: 'them', text: "Mais... c'est moi, Léonard ! Elle, elle est encore sur le toit.", pt: 'Mas... Léonard sou eu! Ela ainda está no telhado.' },
        { speaker: 'you', text: 'Alors, on remonte. Un petit ____ avant le café.', answer: 'galop', wrong: ['galops', 'galet', 'garçon'], pt: 'Então, vamos subir de novo. Um galopinho antes do café.' },
        { speaker: 'them', text: 'Sans moi ! ... Pardon. Avec moi. Je suis le gardien.', pt: 'Sem mim! ... Desculpe. Comigo. Eu sou o guarda.' },
        { speaker: 'you', text: 'On ne va pas la laisser avec les salamandres.', pt: 'Não vamos deixá-la com as salamandras.', wrong: ['On ne va pas laisser la avec les salamandres.', 'On ne va pas la laisse avec les salamandres.', 'On va ne pas la laisser avec les salamandres.'] },
        { speaker: 'them', text: 'Oui, mais par quel escalier ?', pt: 'Sim, mas por qual escada?' },
        { speaker: 'you', text: 'Vous à droite, moi à gauche. On verra bien !', pt: 'O senhor pela direita, eu pela esquerda. Vamos ver no que dá!', wrong: ['Vous à droite, moi à gauche. On voira bien !', 'Vous à droit, moi à gauche. On verra bien !', 'Vous à droite, je à gauche. On verra bien !'] },
        { speaker: 'them', text: 'Et on ne se croisera jamais ! Quelle belle journée.', pt: 'E nunca vamos nos cruzar! Que dia lindo.' },
      ],
    },
  ],
}
