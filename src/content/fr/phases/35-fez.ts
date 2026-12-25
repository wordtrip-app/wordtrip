import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 35: Fez. The medina and the tanneries: craftsmen, narrow lanes, donkeys, bargaining and
// strong smells.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:11'].boss

export const phase35: Phase = {
  id: 'fr:b1:11',
  number: 35,
  cefr: 'B1',
  city: 'Fez',
  region: 'Marrocos',
  arrival: 'Nove mil ruelas, e nenhuma reta. Um burro passa, alguém grita "balak!", e o cheiro dos curtumes avisa que você está perto.',
  senses: [
    s('teindre', 'verb', {
      definition: 'donner une nouvelle couleur à un tissu ou aux cheveux',
      definitionPt: 'dar uma cor nova a um tecido ou ao cabelo',
      translationPt: 'tingir', english: 'to dye', topics: ['actions', 'clothes'],
      examples: [
        x('Ils ____ le cuir en jaune.', 'teignent', 'Eles tingem o couro de amarelo.'),
        x('Elle a ____ ses cheveux en bleu.', 'teint', 'Ela tingiu o cabelo de azul.', 'pc'),
        x('On va ____ ce tissu.', 'teindre', 'A gente vai tingir este tecido.', 'inf'),
      ],
      explanation: {
        lead: '**Teindre** é "tingir"; **peindre**, "pintar". Mudam do mesmo jeito.',
        blocks: [
          block('Uma letra só', 'Cabelo ou parede.', [
            ['**teindre** ses cheveux', 'tingir o cabelo'],
            ['**peindre** le mur', 'pintar a parede'],
          ]),
        ],
      },
    }),
    s('tanner', 'verb', {
      definition: "transformer la peau d'un animal en cuir",
      definitionPt: 'transformar a pele de um animal em couro',
      translationPt: 'curtir (couro)', english: 'to tan', topics: ['actions', 'work'],
      examples: [
        x('On ____ les peaux ici depuis mille ans.', 'tanne', 'Curtem-se as peles aqui há mil anos.'),
        x('Mon père ____ le cuir à la main.', 'tannait', 'O meu pai curtia o couro à mão.', 'im'),
        x('Il faut des semaines pour ____ une peau.', 'tanner', 'São necessárias semanas para curtir uma pele.', 'inf'),
      ],
      explanation: {
        lead: '**Tanner** é curtir couro. Na gíria, é encher a paciência.',
        blocks: [
          block('Curtume', 'O lugar.', [
            ['une **tannerie**', 'um curtume'],
          ]),
        ],
      },
    }),
    s('tremper', 'verb', {
      definition: 'mettre dans un liquide ; aussi, mouiller beaucoup',
      definitionPt: 'pôr num líquido; também, molhar muito',
      translationPt: 'mergulhar, encharcar', english: 'to soak', topics: ['actions'],
      examples: [
        x('On ____ les peaux dans la couleur.', 'trempe', 'As peles são mergulhadas na cor.'),
        x('La pluie nous a ____.', 'trempés', 'A chuva nos encharcou.', 'pc'),
        x("J'aime ____ mon pain dans la soupe.", 'tremper', 'Gosto de molhar o pão na sopa.', 'inf'),
      ],
      explanation: {
        lead: '**Tremper** é deixar de molho, ou molhar o pão no café.',
        blocks: [
          block('Ensopado', 'Depois da chuva.', [
            ['je suis **trempé** !', 'estou ensopado!'],
          ]),
        ],
      },
    }),
    s('marchander', 'verb', {
      definition: 'discuter le prix au marché',
      definitionPt: 'discutir o preço no mercado',
      translationPt: 'pechinchar', english: 'to haggle', topics: ['money', 'communication'],
      examples: [
        x('Tout le monde ____ ici.', 'marchande', 'Todo mundo pechincha aqui.'),
        x("J'ai ____ une heure pour ce tapis.", 'marchandé', 'Pechinchei uma hora por este tapete.', 'pc'),
        x('Tu ne sais pas ____ !', 'marchander', 'Você não sabe pechinchar!', 'inf'),
      ],
      explanation: {
        lead: '**Marchander** vem de **marchand**. É um jogo com regras: sorria sempre.',
        blocks: [
          block('Meio do jogo', 'A frase que funciona.', [
            ["c'est votre dernier **prix** ?", 'é o seu último preço?'],
          ]),
        ],
      },
    }),
    s('se faufiler', 'verb', {
      definition: 'passer dans un endroit étroit avec adresse',
      definitionPt: 'passar num lugar estreito com jeito',
      translationPt: 'esgueirar-se', english: 'to sneak through', topics: ['actions'],
      examples: [
        x('Le chat se ____ entre les jambes.', 'faufile', 'O gato se esgueira entre as pernas.'),
        x("On s'est ____ dans la foule.", 'faufilés', 'A gente se esgueirou pela multidão.', 'pc'),
        x('Il faut se ____ pour avancer.', 'faufiler', 'É preciso se esgueirar para avançar.', 'inf'),
      ],
      explanation: {
        lead: 'Dentro está **fil**, o fio: passar fino como uma linha.',
        blocks: [
          block('Fila', 'Quem se esgueira, fura.', [
            ['**doubler** tout le monde', 'furar a fila'],
          ]),
        ],
      },
    }),
    s('fabriquer', 'verb', {
      definition: 'faire des objets avec ses mains ou des machines',
      definitionPt: 'fazer objetos com as mãos ou com máquinas',
      translationPt: 'fabricar', english: 'to make', topics: ['actions', 'work'],
      examples: [
        x('Il ____ des lampes en cuivre.', 'fabrique', 'Ele fabrica luminárias de cobre.'),
        x('Ma tante ____ du savon.', 'fabriquait', 'A minha tia fabricava sabão.', 'im'),
        x('Ces chaussures sont ____ ici.', 'fabriquées', 'Estes sapatos são fabricados aqui.'),
      ],
      explanation: {
        lead: '**Fabriquer** é "fabricar". **Qu\'est-ce que tu fabriques ?** é "o que você está aprontando?".',
        blocks: [
          block('Aprontando', 'Com amigos.', [
            ['tu **fabriques** quoi ?', 'o que você está aprontando?'],
          ]),
        ],
      },
    }),
    s('emballer', 'verb', {
      definition: 'mettre un objet dans du papier pour le transporter',
      definitionPt: 'pôr um objeto em papel para transportar',
      translationPt: 'embalar, embrulhar', english: 'to pack', topics: ['actions', 'money'],
      examples: [
        x("Je vous l'____ ?", 'emballe', 'Quer que eu embrulhe?'),
        x('Il a ____ le vase dans du journal.', 'emballé', 'Ele embalou o vaso em jornal.', 'pc'),
        x('Tu peux ____ les verres ?', 'emballer', 'Você pode embalar os copos?', 'inf'),
      ],
      explanation: {
        lead: "**Emballer** é embalar para levar. **S'emballer** é se empolgar demais.",
        blocks: [
          block('Calma!', 'Com "se".', [
            ["ne t'**emballe** pas !", 'não se empolgue!'],
          ]),
        ],
      },
    }),
    s('frotter', 'verb', {
      definition: 'passer la main ou un tissu plusieurs fois avec force',
      definitionPt: 'passar a mão ou um pano várias vezes com força',
      translationPt: 'esfregar', english: 'to rub', topics: ['actions', 'home'],
      examples: [
        x('____ bien, la tache va partir.', 'Frotte', 'Esfregue bem, a mancha vai sair.', 'i'),
        x('Il se ____ les mains de joie.', 'frotte', 'Ele esfrega as mãos de alegria.'),
        x("J'ai ____ la lampe, et rien !", 'frotté', 'Esfreguei a lâmpada, e nada!', 'pc'),
      ],
      explanation: {
        lead: '**Frotter** é esfregar: chão, mãos ou lâmpada mágica.',
        blocks: [
          block('Quem procura, acha', 'Um provérbio com espinhos.', [
            ["qui s'y **frotte** s'y pique", 'quem mexe se espeta'],
          ]),
        ],
      },
    }),
    s('presser', 'verb', {
      definition: 'appuyer fort pour faire sortir un liquide',
      definitionPt: 'apertar forte para fazer sair um líquido',
      translationPt: 'espremer, apertar', english: 'to squeeze', topics: ['actions', 'food'],
      examples: [
        x('On ____ les oranges devant vous.', 'presse', 'Esprememos as laranjas na sua frente.'),
        x('Rien ne ____.', 'presse', 'Não há pressa.'),
        x('Il a ____ ma main.', 'pressé', 'Ele apertou a minha mão.', 'pc'),
      ],
      explanation: {
        lead: '**Presser** é espremer, e também apressar.',
        blocks: [
          block('Suco', 'No cardápio.', [
            ['une orange **pressée**', 'um suco de laranja natural'],
          ]),
        ],
      },
    }),
    s('piquer', 'verb', {
      definition: 'blesser avec une pointe ; aussi, brûler la langue',
      definitionPt: 'ferir com uma ponta; também, queimar a língua',
      translationPt: 'picar, arder', english: 'to sting', topics: ['actions', 'food'],
      examples: [
        x('Cette sauce ____ !', 'pique', 'Este molho arde!'),
        x("Une abeille m'a ____.", 'piqué', 'Uma abelha me picou.', 'pc'),
        x("Attention, l'aiguille ____.", 'pique', 'Cuidado, a agulha espeta.'),
      ],
      explanation: {
        lead: '**Piquer** é picar e arder. Na gíria, é também "roubar".',
        blocks: [
          block('Gíria do furto', 'Leve.', [
            ["on m'a **piqué** mon vélo", 'roubaram a minha bicicleta'],
          ]),
        ],
      },
    }),
    s('répandre', 'verb', {
      definition: 'faire aller partout',
      definitionPt: 'fazer ir para todo lado',
      translationPt: 'espalhar', english: 'to spread', topics: ['actions'],
      examples: [
        x("L'odeur se ____ dans la rue.", 'répand', 'O cheiro se espalha pela rua.'),
        x('Il a ____ la nouvelle.', 'répandu', 'Ele espalhou a notícia.', 'pc'),
        x('Ils ____ du sel sur la peau.', 'répandent', 'Eles espalham sal na pele.'),
      ],
      explanation: {
        lead: '**Répandre** é espalhar: cheiro, boato, sal.',
        blocks: [
          block('Muito comum', 'O adjetivo.', [
            ['une idée très **répandue**', 'uma ideia muito difundida'],
          ]),
        ],
      },
    }),
    s('étroitement', 'adverb', {
      definition: 'de très près, en serrant bien',
      definitionPt: 'de muito perto, bem apertado',
      translationPt: 'estreitamente, de perto', english: 'closely', topics: ['descriptions'],
      examples: [
        x('Les maisons sont ____ collées.', 'étroitement', 'As casas são bem coladas umas nas outras.', 'p', { wrong: ['récemment', 'brusquement', 'jadis'] }),
        x('Ils travaillent ____ ensemble.', 'étroitement', 'Eles trabalham em estreita colaboração.', 'p', { wrong: ['jadis', 'brusquement', 'récemment'] }),
        x('On surveille ____ la couleur.', 'étroitement', 'A gente vigia a cor de perto.', 'p', { wrong: ['jadis', 'à peine', 'récemment'] }),
      ],
      explanation: {
        lead: 'Vem de **étroit**, "estreito", pelo feminino **étroite**.',
        blocks: [
          block('Estreito', 'A ruela de Fez.', [
            ['une rue très **étroite**', 'uma rua muito estreita'],
          ]),
        ],
      },
    }),
    s('probablement', 'adverb', {
      definition: 'sans doute, peut-être bien',
      definitionPt: 'talvez, é bem possível',
      translationPt: 'provavelmente', english: 'probably', topics: ['communication'],
      examples: [
        x('Il est ____ perdu.', 'probablement', 'Ele provavelmente está perdido.', 'p', { wrong: ['jadis', 'étroitement', 'brusquement'] }),
        x('Elle viendra ____ demain.', 'probablement', 'Ela provavelmente virá amanhã.', 'f', { wrong: ['jadis', 'récemment', 'étroitement'] }),
        x("C'est ____ le meilleur thé de la ville.", 'probablement', 'É provavelmente o melhor chá da cidade.', 'p', { wrong: ['récemment', 'étroitement', 'brusquement'] }),
      ],
      explanation: {
        lead: '**Probablement** é "provavelmente": de **probable**, sem o "-able" inteiro.',
        blocks: [
          block('Outra saída', 'Mais falada.', [
            ['il y a des **chances**', 'é bem possível'],
          ]),
        ],
      },
    }),
    s('ruelle', 'noun', {
      definition: 'rue très étroite',
      definitionPt: 'rua muito estreita',
      translationPt: 'ruela, viela', english: 'alley', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ monte et tourne.', 'ruelle', 'A ruela sobe e vira.'),
        x('Deux ânes ne passent pas dans cette ____.', 'ruelle', 'Dois burros não passam nesta ruela.'),
        x("Les ____ n'ont pas de nom.", 'ruelles', 'As ruelas não têm nome.'),
      ],
      explanation: {
        lead: '**-elle** diminui: **rue**, rua; **ruelle**, ruela.',
        blocks: [
          block('Sem saída', 'A placa que falta.', [
            ['une **impasse**', 'um beco sem saída'],
          ]),
        ],
      },
    }),
    s('labyrinthe', 'noun', {
      definition: "endroit avec tant de chemins qu'on s'y perd",
      definitionPt: 'lugar com tantos caminhos que a gente se perde',
      translationPt: 'labirinto', english: 'maze', gender: 'm', topics: ['places'],
      examples: [
        x('La médina est un vrai ____.', 'labyrinthe', 'A medina é um verdadeiro labirinto.'),
        x('On sort comment de ce ____ ?', 'labyrinthe', 'Como se sai deste labirinto?'),
        x('Les ____ me donnent le vertige.', 'labyrinthes', 'Os labirintos me dão vertigem.'),
      ],
      explanation: {
        lead: '**Labyrinthe**: o "th" soa "t", e o "y" soa "i".',
        blocks: [
          block('Perdido', 'A consequência.', [
            ['je suis **perdu**', 'estou perdido'],
          ]),
        ],
      },
    }),
    s('cuir', 'noun', {
      definition: "peau d'animal préparée pour faire des sacs",
      definitionPt: 'pele de animal preparada para fazer bolsas',
      translationPt: 'couro', english: 'leather', gender: 'm', topics: ['clothes'],
      examples: [
        x('Ce sac est en ____ véritable.', 'cuir', 'Esta bolsa é de couro legítimo.'),
        x('Le ____ sèche sur les toits.', 'cuir', 'O couro seca nos telhados.'),
        x('Les ____ de Fez sont célèbres.', 'cuirs', 'Os couros de Fez são famosos.'),
      ],
      explanation: {
        lead: '**Cuir** é "couro". Cuidado com **cuire**, "cozinhar": soam iguais!',
        blocks: [
          block('Mesmo som', 'Bolsa ou panela.', [
            ['du **cuir** noir', 'couro preto'],
            ['faire **cuire** des œufs', 'cozinhar ovos'],
          ]),
        ],
      },
    }),
    s('teinture', 'noun', {
      definition: "liquide qui change la couleur d'un tissu",
      definitionPt: 'líquido que muda a cor de um tecido',
      translationPt: 'tintura, tinta', english: 'dye', gender: 'f', topics: ['clothes'],
      examples: [
        x("La ____ bleue vient d'une plante.", 'teinture', 'A tintura azul vem de uma planta.'),
        x("J'ai de la ____ sur les mains.", 'teinture', 'Estou com tinta nas mãos.'),
        x('On utilise des ____ naturelles.', 'teintures', 'A gente usa tinturas naturais.'),
      ],
      explanation: {
        lead: '**Teinture** é de tecido e cabelo; **peinture**, de parede e quadro.',
        blocks: [
          block('Três tintas', 'O francês não mistura.', [
            ['la **teinture**', 'a tintura'],
            ['la **peinture**', 'a tinta de parede'],
            ["l'**encre**", 'a tinta de caneta'],
          ]),
        ],
      },
    }),
    s('artisan', 'noun', {
      definition: 'personne qui fabrique de beaux objets à la main',
      definitionPt: 'pessoa que fabrica objetos bonitos à mão',
      translationPt: 'artesão', english: 'craftsman', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("L'____ travaille assis par terre.", 'artisan', 'O artesão trabalha sentado no chão.'),
        x('Les ____ transmettent leurs secrets.', 'artisans', 'Os artesãos passam adiante os seus segredos.'),
        x("Cet ____ a des mains d'or.", 'artisan', 'Este artesão tem mãos de ouro.'),
      ],
      explanation: {
        lead: '**Artisan** é também o encanador, o eletricista, o padeiro de bairro.',
        blocks: [
          block('Profissional autônomo', 'Uso comum na França.', [
            ['un **artisan** du quartier', 'um profissional do bairro'],
          ]),
        ],
      },
    }),
    s('épicerie', 'noun', {
      definition: 'petit magasin de produits à manger',
      definitionPt: 'loja pequena de produtos para comer',
      translationPt: 'mercearia, empório', english: 'grocery store', gender: 'f', topics: ['places', 'food'],
      examples: [
        x("L'____ ferme à minuit.", 'épicerie', 'A mercearia fecha à meia-noite.'),
        x("On trouve de tout à l'____.", 'épicerie', 'Encontra-se de tudo na mercearia.'),
        x('Les ____ vendent du thé au poids.', 'épiceries', 'As mercearias vendem chá a peso.'),
      ],
      explanation: {
        lead: '**Épicerie** vem de **épice**, "especiaria": loja de temperos.',
        blocks: [
          block('Quem atende', 'O dono.', [
            ["l'**épicier** du coin", 'o dono da mercearia da esquina'],
          ]),
        ],
      },
    }),
    s('babouche', 'noun', {
      definition: 'chaussure souple sans talon du Maroc',
      definitionPt: 'calçado macio sem salto de Marrocos',
      translationPt: 'babucha', english: 'Moroccan slipper', gender: 'f', topics: ['clothes'],
      examples: [
        x('Il porte des ____ jaunes.', 'babouches', 'Ele usa babuchas amarelas.'),
        x("J'ai perdu une ____ dans l'escalier.", 'babouche', 'Perdi uma babucha na escada.', 'pc'),
        x('Cette ____ est cousue à la main.', 'babouche', 'Esta babucha é costurada à mão.'),
      ],
      explanation: {
        lead: '**Babouche** veio do persa pelo árabe. Atrás, o calcanhar fica livre.',
        blocks: [
          block('Em casa', 'O primo francês.', [
            ['des **pantoufles**', 'pantufas'],
          ]),
        ],
      },
    }),
    s('tapis', 'noun', {
      definition: "tissu épais qu'on met par terre",
      definitionPt: 'tecido grosso que se põe no chão',
      translationPt: 'tapete', english: 'rug', gender: 'm', topics: ['home'],
      examples: [
        x('Ce ____ a demandé un an de travail.', 'tapis', 'Este tapete exigiu um ano de trabalho.', 'pc'),
        x('On prend le thé sur le ____.', 'tapis', 'A gente toma chá no tapete.'),
        x('Les ____ racontent une histoire.', 'tapis', 'Os tapetes contam uma história.'),
      ],
      explanation: {
        lead: '**Tapis** não muda no plural, e o "s" é mudo.',
        blocks: [
          block('No aeroporto', 'Os tapetes que andam.', [
            ['le **tapis** roulant', 'a esteira rolante'],
          ]),
        ],
      },
    }),
    s('soie', 'noun', {
      definition: 'tissu très doux et brillant',
      definitionPt: 'tecido muito macio e brilhante',
      translationPt: 'seda', english: 'silk', gender: 'f', topics: ['clothes'],
      examples: [
        x('Le foulard est en ____.', 'soie', 'O lenço é de seda.'),
        x('Elle a une peau de ____.', 'soie', 'Ela tem uma pele de seda.'),
        x('On teint la ____ dans cette rue.', 'soie', 'Tinge-se a seda nesta rua.'),
      ],
      explanation: {
        lead: '**Soie** (seda) soa igual a **soit** e **sois**: "suá".',
        blocks: [
          block('Bicho-da-seda', 'O dono do fio.', [
            ['le ver à **soie**', 'o bicho-da-seda'],
          ]),
        ],
      },
    }),
    s('coton', 'noun', {
      definition: 'plante blanche qui donne un tissu léger',
      definitionPt: 'planta branca que dá um tecido leve',
      translationPt: 'algodão', english: 'cotton', gender: 'm', topics: ['clothes'],
      examples: [
        x('Je préfère une chemise en ____.', 'coton', 'Prefiro uma camisa de algodão.'),
        x('Le ____ sèche vite au soleil.', 'coton', 'O algodão seca rápido no sol.'),
        x('Il cultive du ____.', 'coton', 'Ele cultiva algodão.'),
      ],
      explanation: {
        lead: '**Coton** é "algodão": o "al-" árabe ficou só no português.',
        blocks: [
          block('O "al-" que sumiu', 'Compare.', [
            ['du **coton**, du **sucre**', 'algodão, açúcar'],
          ]),
        ],
      },
    }),
    s('poterie', 'noun', {
      definition: "objet en terre cuite, ou l'art de le faire",
      definitionPt: 'objeto de barro cozido, ou a arte de fazê-lo',
      translationPt: 'cerâmica, olaria', english: 'pottery', gender: 'f', topics: ['hobbies', 'home'],
      examples: [
        x('La ____ bleue de Fez est célèbre.', 'poterie', 'A cerâmica azul de Fez é famosa.'),
        x('Elle fait de la ____ le samedi.', 'poterie', 'Ela faz cerâmica aos sábados.'),
        x('Ces ____ sont fragiles.', 'poteries', 'Estas cerâmicas são frágeis.'),
      ],
      explanation: {
        lead: '**Poterie** vem de **pot**, "pote".',
        blocks: [
          block('O artista', 'Quem gira o barro.', [
            ['un **potier**', 'um oleiro'],
          ]),
        ],
      },
    }),
    s('cuivre', 'noun', {
      definition: 'métal rouge-brun',
      definitionPt: 'metal marrom-avermelhado',
      translationPt: 'cobre', english: 'copper', gender: 'm', topics: ['home'],
      examples: [
        x('Ce plateau est en ____.', 'cuivre', 'Esta bandeja é de cobre.'),
        x('On entend frapper le ____ toute la journée.', 'cuivre', 'Ouve-se bater o cobre o dia todo.'),
        x('Les ____ brillent au soleil.', 'cuivres', 'Os cobres brilham no sol.'),
      ],
      explanation: {
        lead: '**Cuivre** é "cobre". Numa orquestra, **les cuivres** são os metais.',
        blocks: [
          block('Na orquestra', 'Trompetes e companhia.', [
            ['la section des **cuivres**', 'o naipe de metais'],
          ]),
        ],
      },
    }),
    s('âne', 'noun', {
      definition: 'animal gris aux longues oreilles',
      definitionPt: 'animal cinza de orelhas compridas',
      translationPt: 'burro, jumento', english: 'donkey', gender: 'm', topics: ['animals'],
      examples: [
        x("L'____ porte des peaux.", 'âne', 'O burro carrega peles.'),
        x('Un ____ bloque toute la rue.', 'âne', 'Um burro bloqueia a rua inteira.'),
        x('Les ____ passent avant les touristes.', 'ânes', 'Os burros passam antes dos turistas.'),
      ],
      explanation: {
        lead: 'O **"â"** esconde o "s" de "asno".',
        blocks: [
          block('Burro de gente', 'Também é insulto leve.', [
            ['quel **âne** !', 'que burro!'],
          ]),
        ],
      },
    }),
    s('mule', 'noun', {
      definition: "animal têtu, enfant d'un âne et d'un cheval",
      definitionPt: 'animal teimoso, filho de um burro e de um cavalo',
      translationPt: 'mula', english: 'mule', gender: 'f', topics: ['animals'],
      examples: [
        x("La ____ refuse d'avancer.", 'mule', 'A mula se recusa a andar.'),
        x('Une ____ porte deux cents kilos.', 'mule', 'Uma mula carrega duzentos quilos.'),
        x('Laissez passer les ____ !', 'mules', 'Deixem passar as mulas!', 'i'),
      ],
      explanation: {
        lead: '**Mule** é "mula", e **têtu comme une mule** já é velha conhecida.',
        blocks: [
          block('Também um calçado', 'Sem parte de trás.', [
            ['des **mules** en cuir', 'tamancos de couro'],
          ]),
        ],
      },
    }),
    s('porteur', 'noun', {
      definition: 'homme qui porte les affaires des autres',
      definitionPt: 'homem que leva as coisas dos outros',
      translationPt: 'carregador', english: 'porter', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ connaît chaque ruelle.', 'porteur', 'O carregador conhece cada ruela.'),
        x('Il nous faut un ____ pour les valises.', 'porteur', 'Precisamos de um carregador para as malas.'),
        x('Les ____ crient « Attention ! »', 'porteurs', 'Os carregadores gritam "Cuidado!".'),
      ],
      explanation: {
        lead: '**Porteur** vem de **porter**, "carregar" na mão ou nas costas.',
        blocks: [
          block('Portador', 'Também de notícias.', [
            ['**porteur** de bonnes nouvelles', 'portador de boas notícias'],
          ]),
        ],
      },
    }),
    s('marteau', 'noun', {
      definition: 'outil pour frapper',
      definitionPt: 'ferramenta para bater',
      translationPt: 'martelo', english: 'hammer', gender: 'm', topics: ['work'],
      examples: [
        x("Le bruit des ____ ne s'arrête jamais.", 'marteaux', 'O barulho dos martelos nunca para.'),
        x('Donne-moi le petit ____.', 'marteau', 'Me dê o martelo pequeno.', 'i'),
        x("Il s'est tapé le doigt avec un ____.", 'marteau', 'Ele bateu no dedo com um martelo.', 'pc'),
      ],
      explanation: {
        lead: '**-eau** = "-elo": **marteau**, martelo, como **château**, castelo.',
        blocks: [
          block('Doido', 'Na gíria antiga.', [
            ['il est **marteau** !', 'ele é doido!'],
          ]),
        ],
      },
    }),
    s('clou', 'noun', {
      definition: 'petit morceau de fer pointu pour fixer',
      definitionPt: 'pedacinho de ferro pontudo para prender',
      translationPt: 'prego', english: 'nail', gender: 'm', topics: ['work'],
      examples: [
        x('Il manque un ____ à cette porte.', 'clou', 'Falta um prego nesta porta.'),
        x('La porte a cent ____ en cuivre.', 'clous', 'A porta tem cem pregos de cobre.'),
        x("J'ai marché sur un ____.", 'clou', 'Pisei num prego.', 'pc'),
      ],
      explanation: {
        lead: '**Clou** faz o plural normal, **clous**, sem "x".',
        blocks: [
          block('O ponto alto', 'O prego do espetáculo.', [
            ['le **clou** du spectacle', 'o ponto alto do espetáculo'],
          ]),
        ],
      },
    }),
    s('métal', 'noun', {
      definition: 'matière dure et brillante, comme le fer',
      definitionPt: 'material duro e brilhante, como o ferro',
      translationPt: 'metal', english: 'metal', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Le ____ chante sous les coups.', 'métal', 'O metal canta com as batidas.'),
        x('Cette lampe est en ____.', 'métal', 'Esta luminária é de metal.'),
        x("L'or et l'argent sont des ____.", 'métaux', 'O ouro e a prata são metais.'),
      ],
      explanation: {
        lead: '**Métal** faz o plural em **-aux**: **métaux**.',
        blocks: [
          block('Para ouvir alto', 'A música.', [
            ["j'adore le **métal**", 'adoro heavy metal'],
          ]),
        ],
      },
    }),
    s('bassin', 'noun', {
      definition: "grand récipient d'eau dans la terre",
      definitionPt: 'grande recipiente de água na terra',
      translationPt: 'tanque, bacia', english: 'basin, pool', gender: 'm', topics: ['places'],
      examples: [
        x('Les ____ ressemblent à une palette de peintre.', 'bassins', 'Os tanques parecem uma paleta de pintor.'),
        x("L'homme marche dans le ____ rouge.", 'bassin', 'O homem anda no tanque vermelho.'),
        x('Des enfants jouent près du ____.', 'bassin', 'Crianças brincam perto do tanque.'),
      ],
      explanation: {
        lead: "**Bassin** é tanque, espelho d'água e também a pelve do corpo.",
        blocks: [
          block('Banheira de bebê', 'O diminutivo.', [
            ['une **bassine**', 'uma bacia'],
          ]),
        ],
      },
    }),
    s('fontaine', 'noun', {
      definition: "endroit d'où l'eau coule, dans la rue",
      definitionPt: 'lugar de onde a água corre, na rua',
      translationPt: 'fonte, chafariz', english: 'fountain', gender: 'f', topics: ['places'],
      examples: [
        x('On remplit sa bouteille à la ____.', 'fontaine', 'A gente enche a garrafa na fonte.'),
        x('La ____ est couverte de mosaïques.', 'fontaine', 'A fonte é coberta de mosaicos.'),
        x('Les ____ sont le cœur du quartier.', 'fontaines', 'As fontes são o coração do bairro.'),
      ],
      explanation: {
        lead: '**Fontaine** é a fonte construída; a natural é **une source**.',
        blocks: [
          block('O fabulista', 'Autor da cigarra e da formiga.', [
            ['Jean de La **Fontaine**', 'Jean de La Fontaine', 'ʒɑ̃ də la fɔ̃tɛn'],
          ]),
        ],
      },
    }),
    s('tuile', 'noun', {
      definition: 'petit carré de terre cuite pour les toits',
      definitionPt: 'quadradinho de barro cozido para telhados',
      translationPt: 'telha', english: 'roof tile', gender: 'f', topics: ['home'],
      examples: [
        x('Les ____ vertes couvrent la mosquée.', 'tuiles', 'As telhas verdes cobrem a mesquita.'),
        x('Une ____ est tombée dans la rue.', 'tuile', 'Uma telha caiu na rua.', 'pc'),
        x('Il manque une ____ sur le toit.', 'tuile', 'Falta uma telha no telhado.'),
      ],
      explanation: {
        lead: '**Tuile** é a telha. Na gíria, é um azar que cai na cabeça.',
        blocks: [
          block('Que azar!', 'Caiu uma telha.', [
            ['quelle **tuile** !', 'que azar!'],
          ]),
        ],
      },
    }),
    s('muraille', 'noun', {
      definition: "mur très haut autour d'une ville",
      definitionPt: 'muro muito alto em volta de uma cidade',
      translationPt: 'muralha', english: 'city wall', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ entoure la vieille ville.', 'muraille', 'A muralha cerca a cidade antiga.'),
        x('Des oiseaux vivent dans la ____.', 'muraille', 'Aves vivem na muralha.'),
        x('Les ____ sont roses le soir.', 'murailles', 'As muralhas ficam cor-de-rosa à noite.'),
      ],
      explanation: {
        lead: '**Muraille** é "muralha": -aille é o nosso "-alha".',
        blocks: [
          block('-aille = -alha', 'Uma troca sonora.', [
            ['une bat**aille**, de la p**aille**', 'uma bat**alha**, p**alha**'],
          ]),
        ],
      },
    }),
    s('puanteur', 'noun', {
      definition: 'très mauvaise odeur',
      definitionPt: 'cheiro muito ruim',
      translationPt: 'fedor', english: 'stench', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Quelle ____ ! Vite, de la menthe !', 'puanteur', 'Que fedor! Rápido, hortelã!'),
        x("On s'habitue à la ____.", 'puanteur', 'A gente se acostuma com o fedor.'),
        x('La ____ monte des bassins.', 'puanteur', 'O fedor sobe dos tanques.'),
      ],
      explanation: {
        lead: 'Vem de **puer**, "feder".',
        blocks: [
          block('Que fedor!', 'O verbo na boca do povo.', [
            ['ça **pue** !', 'está fedendo!'],
          ]),
        ],
      },
    }),
    s('pigeon', 'noun', {
      definition: 'oiseau gris qui vit en ville',
      definitionPt: 'ave cinza que vive na cidade',
      translationPt: 'pombo', english: 'pigeon', gender: 'm', topics: ['animals'],
      examples: [
        x('Des ____ dorment sur la muraille.', 'pigeons', 'Pombos dormem na muralha.'),
        x('Il élève des ____ sur son toit.', 'pigeons', 'Ele cria pombos no telhado.'),
        x('Un ____ a mangé mon pain.', 'pigeon', 'Um pombo comeu o meu pão.', 'pc'),
      ],
      explanation: {
        lead: '**Pigeon** é o pombo e, na gíria, o otário que paga caro.',
        blocks: [
          block('Não seja otário', 'No mercado.', [
            ['je ne suis pas un **pigeon** !', 'não sou otário!'],
          ]),
        ],
      },
    }),
    s('coussin', 'noun', {
      definition: "objet doux pour s'asseoir ou poser la tête",
      definitionPt: 'objeto macio para se sentar ou apoiar a cabeça',
      translationPt: 'almofada', english: 'cushion', gender: 'm', topics: ['home'],
      examples: [
        x('Prenez un ____, asseyez-vous.', 'coussin', 'Pegue uma almofada, sente-se.', 'i'),
        x('Ce ____ est en cuir de chèvre.', 'coussin', 'Esta almofada é de couro de cabra.'),
        x('Les ____ sont remplis de laine.', 'coussins', 'As almofadas são cheias de lã.'),
      ],
      explanation: {
        lead: '**Coussin** é almofada (ss); **cousin** é primo (s = z).',
        blocks: [
          block('Cuidado com quem você se senta', 'Um "s" ou dois.', [
            ['un cou**ss**in', 'uma almofada'],
            ['un cou**s**in', 'um primo'],
          ]),
        ],
      },
    }),
    s('manuel', 'adjective', {
      definition: 'fait avec les mains',
      definitionPt: 'feito com as mãos',
      translationPt: 'manual', english: 'manual', topics: ['descriptions', 'work'],
      examples: [
        x("C'est un travail ____ difficile.", 'manuel', 'É um trabalho manual difícil.'),
        x('Il a une grande habileté ____.', 'manuelle', 'Ele tem uma grande habilidade manual.'),
        x('Les métiers ____ manquent de jeunes.', 'manuels', 'Faltam jovens nos ofícios manuais.'),
      ],
      explanation: {
        lead: '**Manuel** é "manual" e, substantivo, o livro didático.',
        blocks: [
          block('Livro de escola', 'O substantivo.', [
            ['un **manuel** de français', 'um livro didático de francês'],
          ]),
        ],
      },
    }),
    s('artisanal', 'adjective', {
      definition: 'fait par un artisan, sans grande machine',
      definitionPt: 'feito por um artesão, sem máquina grande',
      translationPt: 'artesanal', english: 'handmade', topics: ['descriptions', 'work'],
      antonym: ['industriel', 'industrial'],
      examples: [
        x("C'est du savon ____.", 'artisanal', 'É sabão artesanal.'),
        x('La production ____ continue.', 'artisanale', 'A produção artesanal continua.'),
        x('Ils vendent des objets ____.', 'artisanaux', 'Eles vendem objetos artesanais.'),
      ],
      explanation: {
        lead: 'Plural masculino **artisanaux**. Na França, é selo de pão e de cerveja.',
        blocks: [
          block('Na vitrine', 'O elogio da padaria.', [
            ['boulangerie **artisanale**', 'padaria artesanal'],
          ]),
        ],
      },
    }),
    s('malin', 'adjective', {
      definition: 'qui trouve vite une solution',
      definitionPt: 'que acha rápido uma solução',
      translationPt: 'esperto', english: 'clever', topics: ['descriptions', 'people'],
      synonyms: { rusé: 'astuto' },
      examples: [
        x('Ce vendeur est très ____.', 'malin', 'Este vendedor é muito esperto.'),
        x("C'est ____, ce que tu as fait !", 'malin', 'Que esperto, isso que você fez!'),
        x('Elle a eu une idée ____.', 'maligne', 'Ela teve uma ideia esperta.', 'pc'),
      ],
      explanation: {
        lead: '**Malin** é "esperto", sem maldade. No feminino, **maligne**.',
        blocks: [
          block('Ironia', 'Depois de uma bobagem.', [
            ["ah, c'est **malin** !", 'muito esperto, hein!'],
          ]),
        ],
      },
    }),
    s('authentique', 'adjective', {
      definition: 'vrai, pas une copie',
      definitionPt: 'verdadeiro, não uma cópia',
      translationPt: 'autêntico', english: 'authentic', topics: ['descriptions'],
      antonym: ['faux', 'falso'],
      examples: [
        x("C'est un tapis ____.", 'authentique', 'É um tapete autêntico.'),
        x('Je cherche une expérience ____.', 'authentique', 'Procuro uma experiência autêntica.'),
        x('Ces bijoux sont ____.', 'authentiques', 'Estas joias são autênticas.'),
      ],
      explanation: {
        lead: '**Authentique**: "o-tã-tík". O "th" é só "t".',
        blocks: [
          block('Falso', 'O contrário na feira.', [
            ["c'est du **faux**", 'é falsificado'],
          ]),
        ],
      },
    }),
    s('serré', 'adjective', {
      definition: 'trop petit ou trop proche',
      definitionPt: 'pequeno demais ou perto demais',
      translationPt: 'apertado', english: 'tight', topics: ['descriptions', 'clothes'],
      antonym: ['large', 'largo'],
      examples: [
        x('Ces babouches sont trop ____.', 'serrées', 'Estas babuchas estão apertadas demais.'),
        x('Mon budget est ____.', 'serré', 'O meu orçamento está apertado.'),
        x('On est un peu ____ dans ce taxi.', 'serrés', 'A gente está meio apertado neste táxi.'),
      ],
      explanation: {
        lead: '**Serré** vale para sapato, dinheiro e café forte.',
        blocks: [
          block('Café curto', 'O pedido.', [
            ['un café **serré**', 'um café bem curto'],
          ]),
        ],
      },
    }),
    s('médiéval', 'adjective', {
      definition: "de l'époque des châteaux et des chevaliers",
      definitionPt: 'da época dos castelos e dos cavaleiros',
      translationPt: 'medieval', english: 'medieval', topics: ['time', 'descriptions'],
      examples: [
        x('Fez est une ville ____.', 'médiévale', 'Fez é uma cidade medieval.'),
        x('On visite un quartier ____.', 'médiéval', 'A gente visita um bairro medieval.'),
        x('Ces murs ____ tiennent encore.', 'médiévaux', 'Estes muros medievais ainda estão de pé.'),
      ],
      explanation: {
        lead: 'Plural **médiévaux**. A época é **le Moyen Âge**, a Idade Média.',
        blocks: [
          block('Idade Média', 'O substantivo.', [
            ['au **Moyen Âge**', 'na Idade Média'],
          ]),
        ],
      },
    }),
    s('visite', 'noun', {
      definition: "action d'aller voir un lieu ou une personne",
      definitionPt: 'ação de ir ver um lugar ou uma pessoa',
      translationPt: 'visita', english: 'visit', gender: 'f', topics: ['actions', 'transport'],
      examples: [
        x('La ____ dure deux heures.', 'visite', 'A visita dura duas horas.'),
        x('Merci pour ta ____ !', 'visite', 'Obrigado pela sua visita!'),
        x('Les ____ commencent sur le toit.', 'visites', 'As visitas começam no terraço.'),
      ],
      explanation: {
        lead: 'Visitar um lugar é **visiter**; uma pessoa, **rendre visite à**.',
        blocks: [
          block('Visita guiada', 'No balcão.', [
            ['une **visite** guidée', 'uma visita guiada'],
          ]),
        ],
      },
    }),
    s('importer', 'verb', {
      definition: "faire venir un produit d'un autre pays",
      definitionPt: 'fazer vir um produto de outro país',
      translationPt: 'importar', english: 'to import', topics: ['money'],
      antonym: ['exporter', 'exportar'],
      examples: [
        x('On ____ peu de choses ici.', 'importe', 'Importam-se poucas coisas aqui.'),
        x('Il a ____ du thé de Chine.', 'importé', 'Ele importou chá da China.', 'pc'),
        x('Ils veulent ____ des machines.', 'importer', 'Eles querem importar máquinas.', 'inf'),
      ],
      explanation: {
        lead: '**Importer** é trazer de fora e também "ter importância".',
        blocks: [
          block('Não importa', 'O segundo sentido.', [
            ['peu **importe**', 'tanto faz'],
            ["n'**importe** quoi !", 'que besteira!'],
          ]),
        ],
      },
    }),
    s('passage', 'noun', {
      definition: "endroit où l'on passe",
      definitionPt: 'lugar por onde se passa',
      translationPt: 'passagem', english: 'passage', gender: 'm', topics: ['places'],
      examples: [
        x('Ce ____ mène aux tanneries.', 'passage', 'Esta passagem leva aos curtumes.'),
        x("« ____ ! » crie l'homme avec son âne.", 'Passage', '"Passagem!", grita o homem com o burro.'),
        x('Les ____ sont couverts de bois.', 'passages', 'As passagens são cobertas de madeira.'),
      ],
      explanation: {
        lead: '**Passage** é por onde se passa. Passagem de avião é **un billet**.',
        blocks: [
          block('Passagem: duas palavras', 'Rua ou bilhete.', [
            ['un **passage** étroit', 'uma passagem estreita'],
            ["un **billet** d'avion", 'uma passagem de avião'],
          ]),
        ],
      },
    }),
    s('poche', 'noun', {
      definition: "partie du vêtement où l'on met des choses",
      definitionPt: 'parte da roupa onde se põem coisas',
      translationPt: 'bolso', english: 'pocket', gender: 'f', topics: ['clothes'],
      examples: [
        x("Mets l'argent dans ta ____.", 'poche', 'Ponha o dinheiro no bolso.', 'i'),
        x("J'ai un trou dans la ____.", 'poche', 'Estou com um furo no bolso.'),
        x('Ses ____ sont pleines de clous.', 'poches', 'Os bolsos dele estão cheios de pregos.'),
      ],
      explanation: {
        lead: '**Poche** é o bolso. **Un livre de poche** é o livrinho barato.',
        blocks: [
          block('Mesada', 'O dinheiro do bolso.', [
            ["l'argent de **poche**", 'a mesada'],
          ]),
        ],
      },
    }),
    s('matériel', 'noun', {
      definition: 'ensemble des outils et des objets pour un travail',
      definitionPt: 'conjunto das ferramentas e dos objetos para um trabalho',
      translationPt: 'material, equipamento', english: 'equipment', gender: 'm', topics: ['work'],
      examples: [
        x("Tout le ____ est sur l'âne.", 'matériel', 'Todo o material está no burro.'),
        x('Il prépare son ____ la veille.', 'matériel', 'Ele prepara o material na véspera.'),
        x('Ce ____ coûte une fortune.', 'matériel', 'Este equipamento custa uma fortuna.'),
      ],
      explanation: {
        lead: '**Matériel** é o equipamento; a matéria-prima é **la matière première**.',
        blocks: [
          block('Computador', 'A parte dura.', [
            ['le **matériel** informatique', 'o equipamento de informática'],
          ]),
        ],
      },
    }),
    s('objet', 'noun', {
      definition: "chose qu'on peut toucher",
      definitionPt: 'coisa que se pode tocar',
      translationPt: 'objeto', english: 'object', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Chaque ____ a son prix, et il change.', 'objet', 'Cada objeto tem o seu preço, e ele muda.'),
        x("J'ai acheté un ____ sans savoir ce que c'est.", 'objet', 'Comprei um objeto sem saber o que é.', 'pc'),
        x('Les ____ en cuivre sont lourds.', 'objets', 'Os objetos de cobre são pesados.'),
      ],
      explanation: {
        lead: '**Objet** é "objeto" e também o assunto do e-mail.',
        blocks: [
          block('Achados e perdidos', 'No balcão da estação.', [
            ['les **objets** trouvés', 'os achados e perdidos'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Pas si vite !', {
      definition: 'pour demander de ralentir',
      definitionPt: 'O guia já virou três esquinas e você ficou para trás.',
      translationPt: 'não tão rápido!', english: 'Not so fast!', topics: ['communication'],
      example: { text: 'Attends-moi, pas si ____ !', answer: 'vite', wrong: ['vide', 'lentement', 'ville'], pt: 'Me espere, não tão rápido!' },
      explanation: {
        lead: 'Também serve para frear uma decisão ou um vendedor.',
        blocks: [
          block('Mais devagar', 'Com educação.', [
            ["plus **lentement**, s'il vous plaît", 'mais devagar, por favor'],
          ]),
        ],
      },
    }),
    p("C'est mon dernier prix", {
      definition: 'pour finir de discuter au marché',
      definitionPt: 'O vendedor cruza os braços.',
      translationPt: 'é o meu último preço', english: "That's my final price", topics: ['money', 'communication'],
      example: { text: "Deux cents dirhams, c'est mon dernier ____.", answer: 'prix', wrong: ['pris', 'prise', 'pays'], pt: 'Duzentos dirhams, é o meu último preço.' },
      explanation: {
        lead: 'Nunca é o último. Dê três passos para a porta e escute.',
        blocks: [
          block('O preço que cai', 'Contas do mercado.', [
            ["et si j'en prends **deux** ?", 'e se eu levar dois?'],
          ]),
        ],
      },
    }),
    p("Je jette juste un coup d'œil", {
      definition: 'pour regarder sans acheter',
      definitionPt: 'O vendedor já está abrindo o quinto tapete.',
      translationPt: 'estou só dando uma olhada', english: "I'm just looking", topics: ['money', 'communication'],
      example: { text: "Non merci, je jette juste un coup d'____.", answer: 'œil', wrong: ['yeux', 'ail', 'oreille'], pt: 'Não, obrigado, estou só dando uma olhada.' },
      explanation: {
        lead: '"Jogo só um golpe de olho". A frase que salva o seu bolso.',
        blocks: [
          block('Mais simples', 'Para qualquer loja.', [
            ['je **regarde**, merci', 'estou só olhando, obrigado'],
          ]),
        ],
      },
    }),
    p('Ça sent mauvais', {
      definition: 'quand une odeur est désagréable',
      definitionPt: 'Você chega ao terraço em cima dos curtumes.',
      translationPt: 'cheira mal', english: 'It smells bad', topics: ['descriptions'],
      example: { text: 'Donnez-moi de la menthe, ça sent ____ !', answer: 'mauvais', wrong: ['mal', 'méchant', 'meilleur'], pt: 'Me dê hortelã, está cheirando mal!' },
      explanation: {
        lead: 'Adjetivo, não advérbio: **sentir mauvais**, nunca "sentir mal".',
        blocks: [
          block('Cheirar bem ou mal', 'Os dois.', [
            ['ça sent **bon** !', 'que cheiro bom!'],
          ]),
        ],
      },
    }),
    p('Tout droit', {
      definition: 'pour indiquer une direction sans tourner',
      definitionPt: 'Você pergunta o caminho, e o menino aponta para a frente.',
      translationPt: 'sempre em frente', english: 'Straight ahead', topics: ['places', 'transport'],
      example: { text: 'La fontaine est ____ droit.', answer: 'tout', wrong: ['toute', 'très', 'tous'], pt: 'A fonte é sempre em frente.' },
      explanation: {
        lead: '**Droit** (reto) e **droite** (direita): só o "t" separa!',
        blocks: [
          block('Reto ou direita?', 'Ouça o final.', [
            ['tout **droit**', 'em frente', 'tu dʁwa'],
            ['à **droite**', 'à direita', 'a dʁwat'],
          ]),
        ],
      },
    }),
    p("Ça vient d'où ?", {
      definition: "pour connaître l'origine d'un objet",
      definitionPt: 'Você segura uma luminária de cobre.',
      translationPt: 'de onde vem isso?', english: 'Where does this come from?', topics: ['communication', 'money'],
      example: { text: "Quel beau tapis ! Ça ____ d'où ?", answer: 'vient', wrong: ['viens', 'vingt', 'veut'], pt: 'Que tapete bonito! De onde vem?' },
      explanation: {
        lead: "Do formal ao falado: **d'où cela vient-il ?** virou **ça vient d'où ?**",
        blocks: [
          block('De onde', 'A resposta.', [
            ['ça **vient** du Sud', 'vem do Sul'],
          ]),
        ],
      },
    }),
    p("J'y tiens", {
      definition: "pour une chose qu'on aime beaucoup",
      definitionPt: 'Você não vende o anel da avó por nada.',
      translationPt: 'tenho carinho por isso, faço questão', english: 'It matters to me', topics: ['feelings'],
      example: { text: "C'est la lampe de mon père, j'y ____.", answer: 'tiens', wrong: ['tient', 'tenir', 'teins'], pt: 'É a luminária do meu pai, tenho carinho por ela.' },
      explanation: {
        lead: '**Tenir à** é ter apego. Também: **j\'y tiens !**, "eu faço questão!".',
        blocks: [
          block('Faço questão', 'Na hora da conta.', [
            ["je paie, j'y **tiens** !", 'eu pago, faço questão!'],
          ]),
        ],
      },
    }),
    p('Fais gaffe !', {
      definition: "pour prévenir un ami d'un danger",
      definitionPt: 'Um burro carregado vem na sua direção.',
      translationPt: 'cuidado!', english: 'Watch out!', topics: ['communication'],
      example: { text: 'Fais ____, il y a un âne derrière toi !', answer: 'gaffe', wrong: ['gaffes', 'girafe', 'grave'], pt: 'Cuidado, tem um burro atrás de você!' },
      explanation: {
        lead: 'Falado, só com amigos. Com os outros, **attention !**',
        blocks: [
          block('Gafe', 'A palavra sozinha.', [
            ['faire une **gaffe**', 'cometer uma gafe'],
          ]),
        ],
      },
    }),
    p("On m'a eu", {
      definition: "quand on découvre qu'on a payé trop cher",
      definitionPt: 'A mesma bolsa custa metade na loja ao lado.',
      translationPt: 'me passaram a perna', english: 'I got ripped off', topics: ['money', 'feelings'],
      example: { text: "La moitié du prix à côté ! On m'a ____ !", answer: 'eu', wrong: ['été', 'vu', 'euro'], pt: 'Metade do preço ao lado! Me passaram a perna!' },
      explanation: {
        lead: '**Avoir quelqu\'un** é enganar alguém. O **eu** soa "ü".',
        blocks: [
          block('Enganado', 'Outra maneira.', [
            ['je me suis fait **avoir**', 'eu caí nessa'],
          ]),
        ],
      },
    }),
    p('De fil en aiguille', {
      definition: 'quand une chose amène une autre',
      definitionPt: 'A conversa sobre chá acabou em casamento.',
      translationPt: 'uma coisa puxa a outra', english: 'One thing led to another', topics: ['communication'],
      example: { text: 'On a parlé, et de ____ en aiguille, on est devenus amis.', answer: 'fil', wrong: ['fils', 'file', 'film'], pt: 'A gente conversou, e uma coisa puxou a outra, viramos amigos.' },
      explanation: {
        lead: '"De linha em agulha": a conversa costura sozinha.',
        blocks: [
          block('O kit de costura', 'As duas palavras.', [
            ['un **fil** et une **aiguille**', 'uma linha e uma agulha'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('fez-babouches', 'Les babouches jaunes', {
      cefr: 'B1',
      summaryPt: 'Na loja: o preço que cai, o tamanho e os três passos para a porta',
      topics: ['money', 'clothes'],
      dialogue: {
        scene: "Un vendeur t'invite dans sa boutique de chaussures.",
        scenePt: 'Um vendedor convida você para entrar na loja de calçados dele.',
        partner: { name: 'Mustapha, vendeur de babouches', icon: '🥿' },
        turns: [
          { speaker: 'them', text: 'Entrez, entrez ! Juste pour le plaisir des yeux !', pt: 'Entre, entre! Só pelo prazer dos olhos!' },
          { speaker: 'you', text: "Non merci, je jette juste un coup d'____.", answer: 'œil', wrong: ['yeux', 'ail', 'oreille'], pt: 'Não, obrigado, estou só dando uma olhada.' },
          { speaker: 'them', text: 'Bien sûr, bien sûr. Essayez celles-ci !', pt: 'Claro, claro. Experimente estas!' },
          { speaker: 'you', text: 'Aïe ! Ces babouches sont trop ____.', answer: 'serrées', wrong: ['serré', 'serrée', 'secret'], pt: 'Ai! Estas babuchas estão apertadas demais.' },
          { speaker: 'them', text: "Elles vont s'ouvrir avec le temps. Trois cents dirhams.", pt: 'Elas alargam com o tempo. Trezentos dirhams.' },
          { speaker: 'you', text: "C'est trop cher pour moi.", pt: 'É caro demais para mim.', wrong: ["C'est très cher à moi.", "C'est trop chère pour moi.", "C'est plus caro pour moi."] },
          { speaker: 'them', text: 'Trop cher ? Regardez le travail !', pt: 'Caro demais? Olhe o trabalho!' },
          { speaker: 'you', text: "C'est vrai, cette ____ est cousue à la main.", answer: 'babouche', wrong: ['babouches', 'bâche', 'bouche'], pt: 'É verdade, esta babucha é costurada à mão.' },
          { speaker: 'them', text: 'Alors, deux cent cinquante, pour vous.', pt: 'Então, duzentos e cinquenta, para o senhor.' },
          { speaker: 'you', text: "Deux cents dirhams, c'est mon dernier ____.", answer: 'prix', wrong: ['pris', 'prise', 'pays'], pt: 'Duzentos dirhams, é o meu último preço.' },
          { speaker: 'them', text: "Aïe, aïe, aïe... Vous avez appris où ? D'accord !", pt: 'Ai, ai, ai... Onde o senhor aprendeu? Certo!' },
          { speaker: 'you', text: "Merci ! Je vous l'____ ? Non, je les garde aux pieds.", answer: 'emballe', wrong: ['emballions', 'emballent', 'emballer'], pt: 'Obrigado! Quer que eu embrulhe? Não, vou com elas nos pés.' },
          { speaker: 'them', text: "C'est à moi de le dire ! Bonne route !", pt: 'Sou eu que digo isso! Boa viagem!' },
        ],
      },
    }),
    frenchDialogue('fez-perdu', 'Perdu dans la médina', {
      cefr: 'B1',
      summaryPt: 'Nas ruelas: o menino guia, a fonte e o burro que bloqueia tudo',
      topics: ['places', 'communication'],
      dialogue: {
        scene: "Tu ne trouves plus ton hôtel, et un garçon te propose de l'aide.",
        scenePt: 'Você não acha mais o seu hotel, e um menino oferece ajuda.',
        partner: { name: 'Amine, dix ans', icon: '👦🏽' },
        turns: [
          { speaker: 'them', text: 'Tu es perdu, monsieur ?', pt: 'Está perdido, senhor?' },
          { speaker: 'you', text: 'Oui. La médina est un vrai ____.', answer: 'labyrinthe', wrong: ['labyrinthes', 'laine', 'lait'], pt: 'Estou. A medina é um verdadeiro labirinto.' },
          { speaker: 'them', text: 'Pas pour moi ! Tu cherches quoi ?', pt: 'Para mim, não! O que está procurando?' },
          { speaker: 'you', text: "Mon hôtel. Les ____ n'ont pas de nom.", answer: 'ruelles', wrong: ['ruelle', 'rues', 'ruines'], pt: 'O meu hotel. As ruelas não têm nome.' },
          { speaker: 'them', text: 'Si, mais elles sont secrètes. Suis-moi !', pt: 'Têm, mas são secretos. Venha comigo!' },
          { speaker: 'you', text: 'Attends-moi, pas si ____ !', answer: 'vite', wrong: ['vide', 'lentement', 'ville'], pt: 'Me espere, não tão rápido!' },
          { speaker: 'them', text: 'Tu marches comme ma grand-mère ! Attention, à gauche !', pt: 'Você anda como a minha avó! Cuidado, à esquerda!' },
          { speaker: 'you', text: 'Oh ! Un ____ bloque toute la rue.', answer: 'âne', wrong: ['ânes', 'ange', 'année'], pt: 'Ah! Um burro bloqueia a rua inteira.' },
          { speaker: 'them', text: "C'est Zitoun, il livre le pain. Voilà, on est à la fontaine.", pt: 'É o Zitoun, ele entrega o pão. Pronto, chegamos à fonte.' },
          { speaker: 'you', text: 'Je la connais ! Mon hôtel est juste là.', pt: 'Eu conheço! O meu hotel fica logo ali.', wrong: ['Je la sais ! Mon hôtel est juste là.', 'Je le connais ! Mon hôtel est justement là-bas aqui.', 'Je connais-la ! Mon hôtel est juste là.'] },
          { speaker: 'them', text: "Tu vois, c'est facile, Fez !", pt: 'Viu, Fez é fácil!' },
          { speaker: 'you', text: "Merci, Amine. C'est ____, ce que tu as fait !", answer: 'malin', wrong: ['maligne', 'malins', 'matin'], pt: 'Obrigado, Amine. Que esperto, isso que você fez!' },
          { speaker: 'them', text: 'Demain, je te montre le raccourci !', pt: 'Amanhã, eu mostro o atalho!' },
        ],
      },
    }),
    frenchDialogue('fez-the', 'Le thé chez le potier', {
      cefr: 'B1',
      summaryPt: 'Na olaria: a almofada, o azul de Fez e o presente bem embalado',
      topics: ['hobbies', 'home'],
      dialogue: {
        scene: "Un potier t'offre du thé dans son atelier.",
        scenePt: 'Um oleiro oferece chá no ateliê dele.',
        partner: { name: 'Lahcen, potier', icon: '👨🏽‍🏭' },
        turns: [
          { speaker: 'them', text: 'Bienvenue. Installe-toi, le thé est chaud.', pt: 'Bem-vindo. Fique à vontade, o chá está quente.' },
          { speaker: 'you', text: 'Merci. On prend le thé sur le ____.', answer: 'tapis', wrong: ['taxi', 'table', 'tasse'], pt: 'Obrigado. A gente toma chá no tapete.' },
          { speaker: 'them', text: "Toujours. Trois verres, c'est la règle. Mes assiettes te plaisent ?", pt: 'Sempre. Três copos, é a regra. Gosta dos meus pratos?' },
          { speaker: 'you', text: 'Beaucoup ! La ____ bleue de Fez est célèbre.', answer: 'poterie', wrong: ['poteries', 'poésie', 'porte'], pt: 'Muito! A cerâmica azul de Fez é famosa.' },
          { speaker: 'them', text: "Le secret, c'est la terre d'ici. Prends celle-là, c'est un cadeau.", pt: 'O segredo é a terra daqui. Pegue aquele, é um presente.' },
          { speaker: 'you', text: "Oh, merci ! Tu l'as faite toi-même ?", pt: 'Ah, obrigado! Você mesmo fez?', wrong: ["Oh, merci ! Tu l'as faite tu-même ?", "Oh, merci ! Tu l'as fait toi seul même ?", 'Oh, merci ! Tu as la faite toi-même ?'] },
          { speaker: 'them', text: 'Moi, et le feu. Mais attention dans ta valise.', pt: 'Eu e o fogo. Mas cuidado na sua mala.' },
          { speaker: 'you', text: 'Oui, ces ____ sont fragiles.', answer: 'poteries', wrong: ['poterie', 'poésies', 'portes'], pt: 'É, estas cerâmicas são frágeis.' },
          { speaker: 'them', text: 'Je sais comment faire. Du vieux papier, et voilà.', pt: 'Eu sei o que fazer. Papel velho, e pronto.' },
          { speaker: 'you', text: 'Tu peux ____ les verres ?', answer: 'emballer', wrong: ['emballe', 'emballons', 'emballez'], pt: 'Você pode embalar os copos?' },
          { speaker: 'them', text: 'Ah non, les verres, je les garde pour le thé !', pt: 'Ah, não, os copos eu guardo para o chá!' },
          { speaker: 'you', text: "Ha ha ! C'est ____ le meilleur thé de la ville.", answer: 'probablement', wrong: ['récemment', 'étroitement', 'brusquement'], pt: 'Ha, ha! É provavelmente o melhor chá da cidade.' },
          { speaker: 'them', text: 'Probablement ? Certainement !', pt: 'Provavelmente? Certamente!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Maître Driss te montre les bassins colorés depuis le toit.',
      scenePt: 'O Mestre Driss mostra os tanques coloridos do terraço.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Montez ! Respirez par la bouche, au début.', pt: 'Suba! Respire pela boca, no começo.' },
        { speaker: 'you', text: 'Oh là ! Quelle ____ ! Vite, de la menthe !', answer: 'puanteur', wrong: ['puanteurs', 'panier', 'plante'], pt: 'Eita! Que fedor! Rápido, hortelã!' },
        { speaker: 'them', text: 'Tenez. Dans une semaine, vous aimerez ça. Et la vue ?', pt: 'Tome. Em uma semana, vai gostar. E a vista?' },
        { speaker: 'you', text: 'Magnifique ! Les ____ ressemblent à une palette de peintre.', answer: 'bassins', wrong: ['bassin', 'baleines', 'ballons'], pt: 'Magnífica! Os tanques parecem uma paleta de pintor.' },
        { speaker: 'them', text: "Je n'ai jamais vu de palette, mais je vous crois.", pt: 'Nunca vi uma paleta, mas acredito em você.' },
        { speaker: 'you', text: "Et que font-ils là-bas ? L'homme marche dans le ____ rouge.", answer: 'bassin', wrong: ['bassins', 'baleine', 'ballon'], pt: 'E o que eles fazem ali? O homem anda no tanque vermelho.' },
        { speaker: 'them', text: "C'est mon fils. Il a les jambes rouges depuis lundi.", pt: 'É o meu filho. Está com as pernas vermelhas desde segunda.' },
        { speaker: 'you', text: 'Et pour le jaune ? Ils ____ le cuir en jaune. Avec quoi ?', answer: 'teignent', wrong: ['teint', 'teindre', 'teins'], pt: 'E para o amarelo? Eles tingem o couro de amarelo. Com quê?' },
        { speaker: 'them', text: 'Avec du safran, comme au Moyen Âge.', pt: 'Com açafrão, como na Idade Média.' },
        { speaker: 'you', text: "C'est vrai, fez est une ville ____.", answer: 'médiévale', wrong: ['médiéval', 'médiévaux', 'merveille'], pt: 'É verdade, fez é uma cidade medieval.' },
        { speaker: 'them', text: 'Mille ans de travail, et pas un seul ascenseur.', pt: 'Mil anos de trabalho, e nem um elevador.' },
        { speaker: 'you', text: "Je peux essayer ? On ____ les peaux dans la couleur. C'est ça ?", answer: 'trempe', wrong: ['tremper', 'trempons', 'trempez'], pt: 'Posso experimentar? As peles são mergulhadas na cor. É isso?' },
        { speaker: 'them', text: "C'est ça, mais sans tomber dedans !", pt: 'É isso, mas sem cair dentro!' },
        { speaker: 'you', text: "Trop tard ! J'ai de la ____ sur les mains.", answer: 'teinture', wrong: ['teintures', 'ceinture', 'peinture'], pt: 'Tarde demais! Estou com tinta nas mãos.' },
        { speaker: 'them', text: 'Bienvenue dans le métier ! Ça part en trois semaines.', pt: 'Bem-vindo ao ofício! Sai em três semanas.' },
        { speaker: 'you', text: "Quoi ? ____ bien, la tache va partir. C'est ce qu'on m'a dit !", answer: 'Frotte', wrong: ['Frottions', 'Frottent', 'Frotter'], pt: 'O quê? Esfregue bem, a mancha vai sair. Foi o que me disseram!' },
        { speaker: 'them', text: 'Qui vous a dit ça ? Un vendeur de savon !', pt: 'Quem disse isso? Um vendedor de sabão!' },
      ],
    },
    {
      scene: "Maître Driss t'apprend à marchander, assis sur un coussin.",
      scenePt: 'O Mestre Driss ensina você a pechinchar, sentado numa almofada.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Leçon numéro un : ne montrez jamais que vous aimez.', pt: 'Lição número um: nunca mostre que gostou.' },
        { speaker: 'you', text: "D'accord. Tout le monde ____ ici.", answer: 'marchande', wrong: ['marchander', 'marchandons', 'marchandez'], pt: 'Certo. Todo mundo pechincha aqui.' },
        { speaker: 'them', text: 'Même ma mère, avec moi. Allez, ce sac, vous le trouvez comment ?', pt: 'Até a minha mãe, comigo. Vamos, esta bolsa, o que acha dela?' },
        { speaker: 'you', text: "Je cherche une expérience ____. C'est un vrai ?", answer: 'authentique', wrong: ['authentiques', 'automne', 'autorité'], pt: 'Procuro uma experiência autêntica. É verdadeira?' },
        { speaker: 'them', text: 'Aussi vrai que ma barbe !', pt: 'Tão verdadeira quanto a minha barba!' },
        { speaker: 'you', text: 'Je vois. Ce sac est en ____ véritable.', answer: 'cuir', wrong: ['cuirs', 'cuivre', 'cuillère'], pt: 'Estou vendo. Esta bolsa é de couro legítimo.' },
        { speaker: 'them', text: "Vous le montrez, que vous l'aimez ! Recommencez.", pt: 'Está mostrando que gostou! De novo.' },
        { speaker: 'you', text: "Bof. Quel beau tapis ! Ça ____ d'où ?", answer: 'vient', wrong: ['viens', 'vingt', 'veut'], pt: 'Hum. Que tapete bonito! De onde vem?' },
        { speaker: 'them', text: 'Mieux ! Le tapis ? De ma cousine. Mille dirhams.', pt: 'Melhor! O tapete? Da minha prima. Mil dirhams.' },
        { speaker: 'you', text: 'Impossible. Mon budget est ____.', answer: 'serré', wrong: ['serrée', 'serrés', 'secret'], pt: 'Impossível. O meu orçamento está apertado.' },
        { speaker: 'them', text: 'Bien joué ! Alors huit cents. Regardez-moi dans les yeux.', pt: 'Boa jogada! Então oitocentos. Olhe nos meus olhos.' },
        { speaker: 'you', text: 'Chaque ____ a son prix, et il change.', answer: 'objet', wrong: ['objets', 'observation', 'sujet'], pt: 'Cada objeto tem o seu preço, e ele muda.' },
        { speaker: 'them', text: 'Le mien ne change plus. Enfin... presque plus.', pt: 'O meu não muda mais. Quer dizer... quase.' },
        { speaker: 'you', text: 'Alors je pars. Merci pour ta ____ !', answer: 'visite', wrong: ['visites', 'visiteur', 'visage'], pt: 'Então vou embora. Obrigado pela sua visita!' },
        { speaker: 'them', text: 'Revenez, revenez ! Six cents, avec un thé.', pt: 'Volte, volte! Seiscentos, com um chá.' },
        { speaker: 'you', text: "D'accord, j'ai ____ une heure pour ce tapis.", answer: 'marchandé', wrong: ['marchander', 'marchandons', 'marchandez'], pt: 'Certo, pechinchei uma hora por este tapete.' },
        { speaker: 'them', text: 'Une heure ? Douze minutes ! Vous êtes doué.', pt: 'Uma hora? Doze minutos! Você leva jeito.' },
        { speaker: 'you', text: "Ce vendeur est très ____. Et il m'a tout appris.", answer: 'malin', wrong: ['maligne', 'malins', 'matin'], pt: 'Este vendedor é muito esperto. E ele me ensinou tudo.' },
        { speaker: 'them', text: 'Le vendeur vous remercie. Et il a encore gagné !', pt: 'O vendedor agradece. E ganhou de novo!' },
      ],
    },
    {
      scene: "Un sac important a disparu dans la médina, et Maître Driss t'envoie le chercher.",
      scenePt: 'Uma bolsa importante sumiu na medina, e o Mestre Driss manda você procurar.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Le sac de mes outils ! Il était sur Zitoun.', pt: 'A bolsa das minhas ferramentas! Estava no Zitoun.' },
        { speaker: 'you', text: "L'âne ? Tout le ____ est sur l'âne.", answer: 'matériel', wrong: ['matériels', 'mairie', 'matière'], pt: 'O burro? Todo o material está no burro.' },
        { speaker: 'them', text: "Exactement ! Et l'âne est parti tout seul.", pt: 'Exatamente! E o burro foi embora sozinho.' },
        { speaker: 'you', text: 'Il est ____ perdu.', answer: 'probablement', wrong: ['jadis', 'étroitement', 'brusquement'], pt: 'Ele provavelmente está perdido.' },
        { speaker: 'them', text: "Zitoun ? Jamais. Il a faim, c'est tout. Où peut-il être ?", pt: 'O Zitoun? Nunca. Está com fome, só isso. Onde pode estar?' },
        { speaker: 'you', text: "On trouve de tout à l'____.", answer: 'épicerie', wrong: ['épiceries', 'épice', 'épée'], pt: 'Encontra-se de tudo na mercearia.' },
        { speaker: 'them', text: 'Bonne idée ! Demandez au porteur, là-bas.', pt: 'Boa ideia! Pergunte ao carregador, ali.' },
        { speaker: 'you', text: 'Oui, le ____ connaît chaque ruelle.', answer: 'porteur', wrong: ['porteurs', 'porte', 'port'], pt: 'É, o carregador conhece cada ruela.' },
        { speaker: 'them', text: "Il dit quoi ? Je n'entends rien avec ces marteaux.", pt: 'O que ele diz? Não ouço nada com estes martelos.' },
        { speaker: 'you', text: "Le bruit des ____ ne s'arrête jamais. Il dit : à droite !", answer: 'marteaux', wrong: ['marteau', 'manteaux', 'bateaux'], pt: 'O barulho dos martelos nunca para. Ele diz: à direita!' },
        { speaker: 'them', text: "Courez ! Moi, j'ai mal aux genoux.", pt: 'Corra! Eu tenho dor nos joelhos.' },
        { speaker: 'you', text: 'Ce ____ mène aux tanneries. Je continue ?', answer: 'passage', wrong: ['passages', 'passager', 'paysage'], pt: 'Esta passagem leva aos curtumes. Continuo?' },
        { speaker: 'them', text: 'Oui, et suivez votre nez ! Vous le voyez ?', pt: 'Continue, e siga o seu nariz! Está vendo ele?' },
        { speaker: 'you', text: "Oui ! La ____ refuse d'avancer. Pardon, l'âne !", answer: 'mule', wrong: ['mules', 'musée', 'moule'], pt: 'Estou! A mula se recusa a andar. Desculpe, o burro!' },
        { speaker: 'them', text: 'Il est comme moi, le matin. Donnez-lui une carotte.', pt: 'Ele é como eu de manhã. Dê uma cenoura a ele.' },
        { speaker: 'you', text: 'Ça marche ! Et vos outils sont là. Les ____ transmettent leurs secrets.', answer: 'artisans', wrong: ['artisan', 'artistes', 'articles'], pt: 'Funcionou! E as suas ferramentas estão aqui. Os artesãos passam adiante os seus segredos.' },
        { speaker: 'them', text: "Voilà le mien : il faut toujours suivre l'âne. Fez vous a adopté !", pt: 'Aqui está o meu: é preciso sempre seguir o burro. Fez adotou você!' },
      ],
    },
  ],
}
