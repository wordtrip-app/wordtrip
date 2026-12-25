import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 49: El Jem. The Roman amphitheatre: gladiators, lions, archaeologists and a symphony at
// night.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:25'].boss

export const phase49: Phase = {
  id: 'fr:b1:25',
  number: 49,
  cefr: 'B1',
  city: 'El Jem',
  region: 'Tunísia',
  arrival: 'No meio das oliveiras, sem aviso, um coliseu. O micro-ônibus dá a volta nele como um gladiador nervoso. Lá dentro, alguém ainda ruge.',
  senses: [
    s('combattre', 'verb', {
      definition: "se battre contre quelqu'un ou quelque chose",
      definitionPt: 'bater-se contra alguém ou algo',
      translationPt: 'combater, lutar', english: 'to fight', topics: ['actions', 'sports'],
      synonyms: { lutter: 'lutar' },
      examples: [
        x('Brutus a ____ cinquante lions.', 'combattu', 'O Brutus combateu cinquenta leões.', 'pc'),
        x('On ____ le stress avec du thé.', 'combat', 'A gente combate o estresse com chá.'),
        x('Il ne veut plus ____.', 'combattre', 'Ele não quer mais lutar.', 'inf'),
      ],
      explanation: {
        lead: "Como **battre**: **je combats**, **j'ai combattu**.",
        blocks: [
          block('Dois "t"', 'O verbo guarda o que o nome perdeu.', [
            ['le **combat**, **combattre**', 'o combate, combater'],
          ]),
        ],
      },
    }),
    s('rugir', 'verb', {
      definition: 'pousser un cri de lion',
      definitionPt: 'soltar um grito de leão',
      translationPt: 'rugir', english: 'to roar', topics: ['actions', 'animals'],
      examples: [
        x('Le lion ____, et ma glace tombe.', 'rugit', 'O leão ruge, e o meu sorvete cai.'),
        x('La foule a ____ de plaisir.', 'rugi', 'A multidão rugiu de prazer.', 'pc'),
        x('Minou ne sait plus ____.', 'rugir', 'O Minou não sabe mais rugir.', 'inf'),
      ],
      explanation: {
        lead: 'Como **finir**. O grito é **un rugissement**.',
        blocks: [
          block('Vozes de bicho', 'Cada um com seu verbo.', [
            ['le chat **miaule**, le chien **aboie**', 'o gato mia, o cachorro late'],
          ]),
        ],
      },
    }),
    s('triompher', 'verb', {
      definition: 'gagner de façon éclatante',
      definitionPt: 'ganhar de forma brilhante',
      translationPt: 'triunfar', english: 'to triumph', topics: ['actions', 'sports'],
      antonym: ['échouer', 'fracassar'],
      examples: [
        x('Le bien ____, parfois.', 'triomphe', 'O bem triunfa, às vezes.'),
        x('Il a ____ devant trente mille personnes.', 'triomphé', 'Ele triunfou diante de trinta mil pessoas.', 'pc'),
        x('Elle va ____ de ses peurs.', 'triompher', 'Ela vai triunfar sobre os seus medos.', 'inf'),
      ],
      explanation: {
        lead: 'Triunfar sobre algo: **triompher de**.',
        blocks: [
          block('O monumento', 'Em Paris, no fim da avenida.', [
            ["l'Arc de **Triomphe**", 'o Arco do Triunfo'],
          ]),
        ],
      },
    }),
    s('blesser', 'verb', {
      definition: 'faire mal au corps ou au cœur',
      definitionPt: 'fazer mal ao corpo ou ao coração',
      translationPt: 'ferir, machucar', english: 'to wound', topics: ['actions', 'home'],
      antonym: ['soigner', 'cuidar'],
      examples: [
        x("Tes mots m'ont ____.", 'blessé', 'As suas palavras me feriram.', 'pc'),
        x("Attention, tu vas ____ quelqu'un !", 'blesser', 'Cuidado, você vai machucar alguém!', 'inf'),
        x('Le soleil ____ les yeux.', 'blesse', 'O sol fere os olhos.'),
      ],
      explanation: {
        lead: 'Falso amigo do inglês *to bless*, abençoar! Aqui, machuca.',
        blocks: [
          block('Ferimento', 'O nome.', [
            ['une **blessure**', 'um ferimento'],
          ]),
        ],
      },
    }),
    s('épargner', 'verb', {
      definition: "ne pas tuer ou ne pas toucher ; aussi, mettre de l'argent de côté",
      definitionPt: 'não matar ou não tocar; também, guardar dinheiro',
      translationPt: 'poupar', english: 'to spare', topics: ['actions', 'money'],
      antonym: ['dépenser', 'gastar'],
      examples: [
        x("Le public veut l'____.", 'épargner', 'O público quer poupá-lo.', 'inf'),
        x('Le temps a ____ ces murs.', 'épargné', 'O tempo poupou estes muros.', 'pc'),
        x("J'____ un peu chaque mois.", 'épargne', 'Poupo um pouco todo mês.'),
      ],
      explanation: {
        lead: 'Poupar a vida ou o dinheiro: igual ao português.',
        blocks: [
          block('Poupança', 'No banco.', [
            ['un compte **épargne**', 'uma conta poupança'],
          ]),
        ],
      },
    }),
    s('siffler', 'verb', {
      definition: 'faire un son aigu avec la bouche',
      definitionPt: 'fazer um som agudo com a boca',
      translationPt: 'assobiar, vaiar', english: 'to whistle', topics: ['actions', 'music'],
      examples: [
        x("L'arbitre a ____.", 'sifflé', 'O juiz apitou.', 'pc'),
        x('Il ____ en cuisinant.', 'siffle', 'Ele assobia enquanto cozinha.'),
        x('Ne ____ pas les artistes !', 'sifflez', 'Não vaiem os artistas!', 'i'),
      ],
      explanation: {
        lead: 'Cuidado: na França, assobiar para o artista é vaiar!',
        blocks: [
          block('Objeto do juiz', 'Prrrii!', [
            ['un **sifflet**', 'um apito'],
          ]),
        ],
      },
    }),
    s('huer', 'verb', {
      definition: "crier contre quelqu'un pour montrer qu'on n'est pas content",
      definitionPt: 'gritar contra alguém para mostrar que não se está contente',
      translationPt: 'vaiar', english: 'to boo', topics: ['actions'],
      antonym: ['applaudir', 'aplaudir'],
      examples: [
        x("Le public ____ l'empereur.", 'hue', 'O público vaia o imperador.'),
        x("On l'a ____ pendant dix minutes.", 'hué', 'Vaiaram-no durante dez minutos.', 'pc'),
        x('Ils vont nous ____ !', 'huer', 'Eles vão nos vaiar!', 'inf'),
      ],
      explanation: {
        lead: 'O "h" é aspirado: **le huer**, sem apóstrofo.',
        blocks: [
          block('A vaia', 'Só no plural.', [
            ['les **huées** du public', 'as vaias do público'],
          ]),
        ],
      },
    }),
    s('ordonner', 'verb', {
      definition: 'donner un ordre',
      definitionPt: 'dar uma ordem',
      translationPt: 'ordenar, mandar', english: 'to order', topics: ['actions', 'communication'],
      antonym: ['obéir', 'obedecer'],
      examples: [
        x("L'empereur ____ le silence.", 'ordonne', 'O imperador ordena silêncio.'),
        x("Le docteur m'a ____ du repos.", 'ordonné', 'O médico me mandou descansar.', 'pc'),
        x('On ne peut pas ____ à un chat.', 'ordonner', 'Não se pode dar ordens a um gato.', 'inf'),
      ],
      explanation: {
        lead: 'No restaurante, nunca: lá se diz **commander**. Receita médica: **une ordonnance**.',
        blocks: [
          block('Na farmácia', 'O papel do médico.', [
            ['une **ordonnance**', 'uma receita médica'],
          ]),
        ],
      },
    }),
    s('fouiller', 'verb', {
      definition: 'creuser ou chercher partout',
      definitionPt: 'cavar ou procurar em toda parte',
      translationPt: 'escavar, revistar', english: 'to dig, to search', topics: ['actions', 'work'],
      examples: [
        x('On ____ ici depuis dix ans.', 'fouille', 'Escava-se aqui há dez anos.'),
        x('Il a ____ toutes ses poches.', 'fouillé', 'Ele revistou todos os bolsos.', 'pc'),
        x('Arrête de ____ dans mon sac !', 'fouiller', 'Pare de mexer na minha bolsa!', 'inf'),
      ],
      explanation: {
        lead: 'O arqueólogo **fouille** o chão; o segurança, a bolsa.',
        blocks: [
          block('Na entrada do show', 'O segurança.', [
            ["on m'a **fouillé** à l'entrée", 'me revistaram na entrada'],
          ]),
        ],
      },
    }),
    s('dater', 'verb', {
      definition: 'exister depuis une époque',
      definitionPt: 'existir desde uma época',
      translationPt: 'datar, ser de', english: 'to date', topics: ['time'],
      examples: [
        x('Ce mur ____ du troisième siècle.', 'date', 'Este muro é do século três.'),
        x('On a ____ cette pièce.', 'daté', 'Dataram esta moeda.', 'pc'),
        x('Il faut ____ et signer ici.', 'dater', 'É preciso datar e assinar aqui.', 'inf'),
      ],
      explanation: {
        lead: '**Dater de** é "ser de". Sair com alguém não é "dater": é **sortir avec**.',
        blocks: [
          block('De quando?', 'Pergunta de turista.', [
            ['ça **date** de quand ?', 'de quando é?'],
          ]),
        ],
      },
    }),
    s('gladiateur', 'noun', {
      definition: "homme qui se battait dans l'arène, à Rome",
      definitionPt: 'homem que lutava na arena, em Roma',
      translationPt: 'gladiador', english: 'gladiator', gender: 'm', topics: ['people', 'work'],
      examples: [
        x("Les ____ saluaient l'empereur.", 'gladiateurs', 'Os gladiadores cumprimentavam o imperador.', 'im'),
        x('Un ____ à la retraite vend des billets.', 'gladiateur', 'Um gladiador aposentado vende ingressos.'),
        x('Ce ____ a peur des souris.', 'gladiateur', 'Este gladiador tem medo de ratos.'),
      ],
      explanation: {
        lead: 'De *gladius*, a espada romana, que também deu nome a uma flor.',
        blocks: [
          block('A flor-espada', 'Nos jardins.', [
            ['un **glaïeul**', 'um gladíolo, uma palma'],
          ]),
        ],
      },
    }),
    s('lion', 'noun', {
      definition: 'grand animal, roi des animaux',
      definitionPt: 'animal grande, rei dos animais',
      translationPt: 'leão', english: 'lion', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ dort sur le dos.', 'lion', 'O leão dorme de barriga para cima.'),
        x('Des ____ sortaient de cette porte.', 'lions', 'Leões saíam desta porta.', 'im'),
        x('Le ____ a plus peur que toi.', 'lion', 'O leão está com mais medo que você.'),
      ],
      explanation: {
        lead: 'Feminino **lionne**. A cidade, com "y": **Lyon**. Soam iguais!',
        blocks: [
          block('Leão ou Lyon', 'Só a escrita separa.', [
            ['un **lion** à **Lyon**', 'um leão em Lyon'],
          ]),
        ],
      },
    }),
    s('tigre', 'noun', {
      definition: 'grand chat sauvage à rayures',
      definitionPt: 'gato selvagem grande, listrado',
      translationPt: 'tigre', english: 'tiger', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ en mosaïque nous regarde.', 'tigre', 'Um tigre de mosaico olha para nós.'),
        x('Le ____ nage très bien.', 'tigre', 'O tigre nada muito bem.'),
        x('Les ____ venaient de très loin.', 'tigres', 'Os tigres vinham de muito longe.', 'im'),
      ],
      explanation: {
        lead: 'Feminino **tigresse**. Ciumento? "Ciumento como um tigre".',
        blocks: [
          block('Ciúme', 'Com garras.', [
            ['jaloux comme un **tigre**', 'ciumento como um tigre'],
          ]),
        ],
      },
    }),
    s('gradin', 'noun', {
      definition: "banc en escalier autour d'un stade",
      definitionPt: 'banco em degraus em volta de um estádio',
      translationPt: 'arquibancada', english: 'bleacher', gender: 'm', topics: ['sports', 'places'],
      examples: [
        x('Les ____ sont brûlants à midi.', 'gradins', 'As arquibancadas ficam pelando ao meio-dia.'),
        x('Monte sur le dernier ____ !', 'gradin', 'Suba no último degrau da arquibancada!', 'i'),
        x('On entend tout depuis les ____.', 'gradins', 'Ouve-se tudo das arquibancadas.'),
      ],
      explanation: {
        lead: 'Quase sempre no plural: **les gradins**. As do futebol: **les tribunes**.',
        blocks: [
          block('No estádio', 'Com teto.', [
            ['les **tribunes**', 'as tribunas'],
          ]),
        ],
      },
    }),
    s('spectateur', 'noun', {
      definition: 'personne qui regarde un spectacle',
      definitionPt: 'pessoa que assiste a um espetáculo',
      translationPt: 'espectador', english: 'spectator', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('Trente mille ____ criaient ici.', 'spectateurs', 'Trinta mil espectadores gritavam aqui.', 'im'),
        x("Un ____ est tombé dans l'arène.", 'spectateur', 'Um espectador caiu na arena.', 'pc'),
        x('Chaque ____ avait son numéro.', 'spectateur', 'Cada espectador tinha o seu número.', 'im'),
      ],
      explanation: {
        lead: 'Feminino **spectatrice**. Os da TV: **téléspectateurs**.',
        blocks: [
          block('-teur, -trice', 'Troca clássica.', [
            ['un ac**teur**, une ac**trice**', 'um ator, uma atriz'],
          ]),
        ],
      },
    }),
    s('romain', 'adjective', {
      definition: 'de Rome',
      definitionPt: 'de Roma',
      translationPt: 'romano', english: 'Roman', topics: ['time', 'places'],
      examples: [
        x("C'est un théâtre ____.", 'romain', 'É um teatro romano.'),
        x('La route ____ passe par là.', 'romaine', 'A estrada romana passa por ali.'),
        x('Écris-le en chiffres ____.', 'romains', 'Escreva em algarismos romanos.', 'i'),
      ],
      explanation: {
        lead: 'Na salada, **la romaine** é a alface-romana.',
        blocks: [
          block('Trabalho enorme', 'Coisa de romano.', [
            ['un travail de **Romain**', 'um trabalho gigantesco'],
          ]),
        ],
      },
    }),
    s('empire', 'noun', {
      definition: 'ensemble de pays dirigés par un empereur',
      definitionPt: 'conjunto de países dirigidos por um imperador',
      translationPt: 'império', english: 'empire', gender: 'm', topics: ['time', 'people'],
      examples: [
        x("L'____ allait jusqu'au désert.", 'empire', 'O império ia até o deserto.', 'im'),
        x('Il a bâti un ____ de pizzas.', 'empire', 'Ele construiu um império de pizzas.', 'pc'),
        x('Tous les ____ finissent par tomber.', 'empires', 'Todos os impérios acabam caindo.'),
      ],
      explanation: {
        lead: 'Estilo de vestido de cintura alta: **style Empire**, moda de Josefina.',
        blocks: [
          block('Nem por um império', 'Recusa firme.', [
            ['pas pour un **empire** !', 'nem por todo o ouro do mundo!'],
          ]),
        ],
      },
    }),
    s('légion', 'noun', {
      definition: 'grande armée de Rome',
      definitionPt: 'grande exército de Roma',
      translationPt: 'legião', english: 'legion', gender: 'f', topics: ['time', 'people'],
      examples: [
        x('Une ____ comptait cinq mille hommes.', 'légion', 'Uma legião tinha cinco mil homens.', 'im'),
        x('Son père était dans la ____ étrangère.', 'Légion', 'O pai dele era da Legião Estrangeira.', 'im'),
        x('Les ____ marchaient trente kilomètres par jour.', 'légions', 'As legiões marchavam trinta quilômetros por dia.', 'im'),
      ],
      explanation: {
        lead: '**Ils sont légion**: "são muitos". E a medalha: **la Légion d\'honneur**.',
        blocks: [
          block('A medalha', 'Napoleão criou.', [
            ["la **Légion** d'honneur", 'a Legião de Honra'],
          ]),
        ],
      },
    }),
    s('bouclier', 'noun', {
      definition: 'objet plat qui protège des coups',
      definitionPt: 'objeto plano que protege dos golpes',
      translationPt: 'escudo', english: 'shield', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Son ____ sert maintenant de plateau.', 'bouclier', 'O escudo dele agora serve de bandeja.'),
        x('Lève ton ____ !', 'bouclier', 'Levante o seu escudo!', 'i'),
        x('Des ____ ronds et lourds.', 'boucliers', 'Escudos redondos e pesados.'),
      ],
      explanation: {
        lead: 'Vem de **boucle**, a peça do centro. Gauleses carregavam o chefe em cima de um.',
        blocks: [
          block('O mais famoso', 'Do Astérix.', [
            ['« Le **Bouclier** arverne »', '"O Escudo Arverno"'],
          ]),
        ],
      },
    }),
    s('épée', 'noun', {
      definition: 'longue arme de métal pour se battre',
      definitionPt: 'arma comprida de metal para lutar',
      translationPt: 'espada', english: 'sword', gender: 'f', topics: ['descriptions', 'sports'],
      examples: [
        x("L'____ est en bois, chut !", 'épée', 'A espada é de madeira, psiu!'),
        x('Il a perdu son ____.', 'épée', 'Ele perdeu a espada.', 'pc'),
        x('Des ____ rouillées dorment au musée.', 'épées', 'Espadas enferrujadas dormem no museu.'),
      ],
      explanation: {
        lead: "Na esgrima também: **l'épée**, **le fleuret**, **le sabre**.",
        blocks: [
          block('Inútil', '"Golpe de espada na água".', [
            ["un coup d'**épée** dans l'eau", 'um esforço inútil'],
          ]),
        ],
      },
    }),
    s('lance', 'noun', {
      definition: 'longue arme pointue',
      definitionPt: 'arma comprida e pontuda',
      translationPt: 'lança', english: 'spear', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Sa ____ est plus haute que lui.', 'lance', 'A lança dele é mais alta que ele.'),
        x('Il jette sa ____ très loin.', 'lance', 'Ele atira a lança muito longe.'),
        x('Les ____ sont rangées dans le tunnel.', 'lances', 'As lanças estão guardadas no túnel.'),
      ],
      explanation: {
        lead: 'A mangueira dos bombeiros: **la lance à incendie**.',
        blocks: [
          block('Ponta de lança', 'Na indústria e na guerra.', [
            ['le fer de **lance**', 'a ponta de lança'],
          ]),
        ],
      },
    }),
    s('char', 'noun', {
      definition: 'voiture à deux roues tirée par des chevaux',
      definitionPt: 'carro de duas rodas puxado por cavalos',
      translationPt: 'carro (romano), biga', english: 'chariot', gender: 'm', topics: ['transport', 'time'],
      examples: [
        x('Le ____ a perdu une roue.', 'char', 'A biga perdeu uma roda.', 'pc'),
        x('La course de ____ rendait fous les Romains.', 'chars', 'A corrida de bigas deixava os romanos loucos.', 'im'),
        x("Un ____ traversait l'arène.", 'char', 'Uma biga atravessava a arena.', 'im'),
      ],
      explanation: {
        lead: 'No Quebec, **un char** é o carro comum! E no Carnaval, o carro alegórico.',
        blocks: [
          block('Quebec, Carnaval, guerra', 'Três "chars".', [
            ['un **char** de carnaval', 'um carro alegórico'],
          ]),
        ],
      },
    }),
    s('cirque', 'noun', {
      definition: 'spectacle avec des clowns et des acrobates',
      definitionPt: 'espetáculo com palhaços e acrobatas',
      translationPt: 'circo', english: 'circus', gender: 'm', topics: ['hobbies'],
      examples: [
        x("C'était le ____ de l'époque.", 'cirque', 'Era o circo da época.', 'im'),
        x('Quel ____, ce matin !', 'cirque', 'Que confusão, hoje de manhã!'),
        x('Il a grandi dans un ____.', 'cirque', 'Ele cresceu num circo.', 'pc'),
      ],
      explanation: {
        lead: 'Também é bagunça e, na montanha, um vale redondo.',
        blocks: [
          block('Que bagunça!', 'Bronca de mãe.', [
            ['arrête ton **cirque** !', 'pare com esse escândalo!'],
          ]),
        ],
      },
    }),
    s('fosse', 'noun', {
      definition: 'grand trou dans la terre',
      definitionPt: 'buraco grande na terra',
      translationPt: 'fosso', english: 'pit', gender: 'f', topics: ['places'],
      examples: [
        x('Les lions attendaient dans la ____.', 'fosse', 'Os leões esperavam no fosso.', 'im'),
        x("Une ____ traverse l'arène.", 'fosse', 'Um fosso atravessa a arena.'),
        x('Il est tombé dans la ____ aux serpents.', 'fosse', 'Ele caiu no fosso das serpentes.', 'pc'),
      ],
      explanation: {
        lead: 'No show, **la fosse** é a pista, de pé, em frente ao palco.',
        blocks: [
          block('No show', 'Onde se pula.', [
            ['un billet pour la **fosse**', 'um ingresso para a pista'],
          ]),
        ],
      },
    }),
    s('tunnel', 'noun', {
      definition: 'long passage sous la terre',
      definitionPt: 'passagem comprida debaixo da terra',
      translationPt: 'túnel', english: 'tunnel', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('Ce ____ mène aux cages.', 'tunnel', 'Este túnel leva às jaulas.'),
        x('Il fait frais dans le ____.', 'tunnel', 'Está fresco no túnel.'),
        x('Les ____ font peur la nuit.', 'tunnels', 'Os túneis dão medo à noite.'),
      ],
      explanation: {
        lead: 'Do inglês, que o tirou do francês **tonnelle**. Idas e vindas.',
        blocks: [
          block('Esperança', 'A luz de sempre.', [
            ['voir le bout du **tunnel**', 'ver a luz no fim do túnel'],
          ]),
        ],
      },
    }),
    s('grille', 'noun', {
      definition: 'porte ou fenêtre faite de barres de métal',
      definitionPt: 'porta ou janela feita de barras de metal',
      translationPt: 'grade', english: 'gate, bars', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ monte, et le lion sort.', 'grille', 'A grade sobe, e o leão sai.'),
        x('La ____ ferme à six heures.', 'grille', 'O portão fecha às seis.'),
        x('Des ____ protègent les mosaïques.', 'grilles', 'Grades protegem os mosaicos.'),
      ],
      explanation: {
        lead: 'Também o quadro de palavras cruzadas e a tabela de salários.',
        blocks: [
          block('Palavras cruzadas', 'O passatempo.', [
            ['une **grille** de mots croisés', 'um quadro de palavras cruzadas'],
          ]),
        ],
      },
    }),
    s('archéologue', 'noun', {
      definition: 'personne qui cherche les traces du passé dans la terre',
      definitionPt: 'pessoa que procura as marcas do passado na terra',
      translationPt: 'arqueólogo', english: 'archaeologist', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("L'____ travaille avec un pinceau.", 'archéologue', 'O arqueólogo trabalha com um pincel.'),
        x('Une ____ a trouvé une bague.', 'archéologue', 'Uma arqueóloga encontrou um anel.', 'pc'),
        x('Les ____ détestent la pluie.', 'archéologues', 'Os arqueólogos detestam chuva.'),
      ],
      explanation: {
        lead: 'O "ch" aqui soa "k": "ar-kê-o-lóg".',
        blocks: [
          block('"Ch" que soa "k"', 'Palavras gregas.', [
            ['un or**ch**estre, un **ch**œur', 'uma orquestra, um coro'],
          ]),
        ],
      },
    }),
    s('fouille', 'noun', {
      definition: "recherche d'objets anciens dans la terre ; aussi, contrôle des sacs",
      definitionPt: 'busca de objetos antigos na terra; também, controle de bolsas',
      translationPt: 'escavação, revista', english: 'excavation', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ a révélé une maison entière.', 'fouille', 'A escavação revelou uma casa inteira.', 'pc'),
        x('Les ____ reprennent en octobre.', 'fouilles', 'As escavações recomeçam em outubro.'),
        x("Une ____ à l'entrée, et vous passez.", 'fouille', 'Uma revista na entrada, e vocês passam.'),
      ],
      explanation: {
        lead: 'Do arqueólogo, quase sempre no plural: **des fouilles**.',
        blocks: [
          block('No estádio', 'Bolsa aberta.', [
            ['la **fouille** des sacs', 'a revista das bolsas'],
          ]),
        ],
      },
    }),
    s('statue', 'noun', {
      definition: 'personnage en pierre ou en métal',
      definitionPt: 'personagem de pedra ou de metal',
      translationPt: 'estátua', english: 'statue', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ a perdu son nez.', 'statue', 'A estátua perdeu o nariz.', 'pc'),
        x("Des ____ sans tête bordent l'allée.", 'statues', 'Estátuas sem cabeça ladeiam a alameda.'),
        x('Reste comme une ____ !', 'statue', 'Fique como uma estátua!', 'i'),
      ],
      explanation: {
        lead: 'A de Nova York nasceu em Paris. Você vai vê-la lá, em miniatura.',
        blocks: [
          block('Feita na França', 'Presente de 1886.', [
            ['la **statue** de la Liberté', 'a Estátua da Liberdade'],
          ]),
        ],
      },
    }),
    s('antiquité', 'noun', {
      definition: 'époque de Rome et de la Grèce anciennes ; aussi, vieil objet',
      definitionPt: 'época da Roma e da Grécia antigas; também, objeto velho',
      translationPt: 'Antiguidade, antiguidade', english: 'antiquity', gender: 'f', topics: ['time'],
      examples: [
        x("On aime les jeux depuis l'____.", 'Antiquité', 'Gosta-se de jogos desde a Antiguidade.'),
        x('Il vend des ____.', 'antiquités', 'Ele vende antiguidades.'),
        x('Notre bus est une ____ !', 'antiquité', 'O nosso micro-ônibus é uma antiguidade!'),
      ],
      explanation: {
        lead: 'Com maiúscula, a época; com minúscula, o que há na loja do **antiquaire**.',
        blocks: [
          block('Na feira', 'Quem vende velharias.', [
            ['un **antiquaire**', 'um antiquário'],
          ]),
        ],
      },
    }),
    s('civilisation', 'noun', {
      definition: "culture et organisation d'un grand peuple",
      definitionPt: 'cultura e organização de um grande povo',
      translationPt: 'civilização', english: 'civilization', gender: 'f', topics: ['time', 'people'],
      examples: [
        x('Trois ____ ont vécu ici.', 'civilisations', 'Três civilizações viveram aqui.', 'pc'),
        x('La ____ romaine aimait les bains.', 'civilisation', 'A civilização romana gostava de banhos.', 'im'),
        x('Enfin une douche : la ____ !', 'civilisation', 'Até que enfim um chuveiro: a civilização!'),
      ],
      explanation: {
        lead: 'Escreve-se com "s", soa "z": **civili-s-ation**.',
        blocks: [
          block('De volta', 'Depois do acampamento.', [
            ['retour à la **civilisation**', 'de volta à civilização'],
          ]),
        ],
      },
    }),
    s('vestige', 'noun', {
      definition: "ce qui reste d'un bâtiment ou d'une époque",
      definitionPt: 'o que resta de um prédio ou de uma época',
      translationPt: 'vestígio, ruína', english: 'remains', gender: 'm', topics: ['time'],
      examples: [
        x('Ces ____ ont deux mille ans.', 'vestiges', 'Estes vestígios têm dois mil anos.'),
        x("C'est le seul ____ du village.", 'vestige', 'É o único vestígio do vilarejo.'),
        x('On marche entre les ____.', 'vestiges', 'A gente anda entre as ruínas.'),
      ],
      explanation: {
        lead: 'Mais fino que **des ruines**. Quase sempre no plural.',
        blocks: [
          block('Mais simples', 'O que se diz.', [
            ['des **ruines** romaines', 'ruínas romanas'],
          ]),
        ],
      },
    }),
    s('monument', 'noun', {
      definition: "grand bâtiment important pour l'histoire",
      definitionPt: 'prédio grande e importante para a história',
      translationPt: 'monumento', english: 'monument', gender: 'm', topics: ['places', 'time'],
      examples: [
        x('Ce ____ est mieux conservé que celui de Rome.', 'monument', 'Este monumento está mais bem conservado que o de Roma.'),
        x('On visite deux ____ par jour, pas plus.', 'monuments', 'A gente visita dois monumentos por dia, não mais.'),
        x('Le ____ ferme au coucher du soleil.', 'monument', 'O monumento fecha ao pôr do sol.'),
      ],
      explanation: {
        lead: 'Em toda cidadezinha francesa há **le monument aux morts**, das guerras.',
        blocks: [
          block('Na praça', 'Com a lista de nomes.', [
            ['le **monument** aux morts', 'o monumento aos mortos'],
          ]),
        ],
      },
    }),
    s('souterrain', 'adjective', {
      definition: 'sous la terre',
      definitionPt: 'debaixo da terra',
      translationPt: 'subterrâneo', english: 'underground', topics: ['places', 'descriptions'],
      examples: [
        x('Les galeries ____ sont intactes.', 'souterraines', 'As galerias subterrâneas estão intactas.'),
        x('Un fleuve ____ passe ici.', 'souterrain', 'Um rio subterrâneo passa aqui.'),
        x('Il loue une place dans un parking ____.', 'souterrain', 'Ele aluga uma vaga num estacionamento subterrâneo.'),
      ],
      explanation: {
        lead: '**Sous** + **terre**. Como nome, **un souterrain** é a passagem secreta.',
        blocks: [
          block('Para pedestres', 'Debaixo da avenida.', [
            ['un passage **souterrain**', 'uma passagem subterrânea'],
          ]),
        ],
      },
    }),
    s('cruauté', 'noun', {
      definition: 'plaisir de faire souffrir',
      definitionPt: 'prazer de fazer sofrer',
      translationPt: 'crueldade', english: 'cruelty', gender: 'f', topics: ['feelings'],
      antonym: ['bonté', 'bondade'],
      examples: [
        x('La ____ amusait la foule.', 'cruauté', 'A crueldade divertia a multidão.', 'im'),
        x('Manger devant moi, quelle ____ !', 'cruauté', 'Comer na minha frente, que crueldade!'),
        x("On n'oublie pas ces ____.", 'cruautés', 'Não se esquecem essas crueldades.'),
      ],
      explanation: {
        lead: 'O adjetivo: **cruel**, **cruelle**. A vilã: **Cruella**.',
        blocks: [
          block('O adjetivo', 'Com ou sem dálmatas.', [
            ["c'est **cruel** !", 'é cruel!'],
          ]),
        ],
      },
    }),
    s('violence', 'noun', {
      definition: 'force brutale qui fait mal',
      definitionPt: 'força bruta que faz mal',
      translationPt: 'violência', english: 'violence', gender: 'f', topics: ['feelings'],
      antonym: ['douceur', 'suavidade'],
      examples: [
        x('Je ne supporte plus la ____, dit Brutus.', 'violence', 'Não aguento mais a violência, diz o Brutus.'),
        x("La ____ de l'orage a surpris tout le monde.", 'violence', 'A violência da tempestade surpreendeu todo mundo.', 'pc'),
        x('Le film montre trop de ____.', 'violence', 'O filme mostra violência demais.'),
      ],
      explanation: {
        lead: '**-ence** = "-ência", feminino: **violence**, **patience**, **absence**.',
        blocks: [
          block('-ence', 'Sempre feminino.', [
            ['la pati**ence**, la sci**ence**', 'a paciência, a ciência'],
          ]),
        ],
      },
    }),
    s('pouce', 'noun', {
      definition: 'doigt le plus gros de la main',
      definitionPt: 'dedo mais grosso da mão',
      translationPt: 'polegar', english: 'thumb', gender: 'm', topics: ['home'],
      examples: [
        x("Le ____ en bas : c'est fini.", 'pouce', 'O polegar para baixo: acabou.'),
        x("Lève le ____ si tu es d'accord.", 'pouce', 'Levante o polegar se concorda.', 'i'),
        x('Il fait du stop avec ses deux ____.', 'pouces', 'Ele pede carona com os dois polegares.'),
      ],
      explanation: {
        lead: 'Também é a polegada. E, na brincadeira, **pouce !** é "tempo!", "altos!".',
        blocks: [
          block('Curtir', 'Na rede social.', [
            ["un **pouce** en l'air", 'um joinha'],
          ]),
        ],
      },
    }),
    s('triomphe', 'noun', {
      definition: 'très grande victoire',
      definitionPt: 'vitória muito grande',
      translationPt: 'triunfo', english: 'triumph', gender: 'm', topics: ['sports', 'feelings'],
      antonym: ['échec', 'fracasso'],
      examples: [
        x('Quel ____ ! La foule est debout.', 'triomphe', 'Que triunfo! A multidão está de pé.'),
        x('Son ____ a duré trois minutes.', 'triomphe', 'O triunfo dele durou três minutos.', 'pc'),
        x("On l'a porté en ____.", 'triomphe', 'Ele foi carregado em triunfo.', 'pc'),
      ],
      explanation: {
        lead: 'Do arco ao palco: **faire un triomphe** é ser aplaudidíssimo.',
        blocks: [
          block('No palco', 'Bis!', [
            ['le concert a fait un **triomphe**', 'o show foi um sucesso estrondoso'],
          ]),
        ],
      },
    }),
    s('acoustique', 'noun', {
      definition: 'qualité du son dans un lieu',
      definitionPt: 'qualidade do som num lugar',
      translationPt: 'acústica', english: 'acoustics', gender: 'f', topics: ['music'],
      examples: [
        x("L'____ est incroyable.", 'acoustique', 'A acústica é incrível.'),
        x("Ici, l'____ n'a pas besoin de micro.", 'acoustique', 'Aqui, a acústica não precisa de microfone.'),
        x("Il étudie l'____ des vieux théâtres.", 'acoustique', 'Ele estuda a acústica dos teatros antigos.'),
      ],
      explanation: {
        lead: 'Feminino como nome; adjetivo, serve aos dois: **une guitare acoustique**.',
        blocks: [
          block('Violão', 'Sem tomada.', [
            ['une guitare **acoustique**', 'um violão acústico'],
          ]),
        ],
      },
    }),
    s('concert', 'noun', {
      definition: 'spectacle de musique',
      definitionPt: 'espetáculo de música',
      translationPt: 'show, concerto', english: 'concert', gender: 'm', topics: ['music', 'hobbies'],
      examples: [
        x('Le ____ commence à la nuit.', 'concert', 'O show começa quando anoitece.'),
        x('On va à un ____ ce soir ?', 'concert', 'Vamos a um show esta noite?'),
        x("Les ____ d'été sont complets.", 'concerts', 'Os shows de verão estão lotados.'),
      ],
      explanation: {
        lead: 'Rock ou Mozart, é sempre **un concert**. A peça clássica é **un concerto**.',
        blocks: [
          block('Show ou concerto', 'Uma palavra no francês.', [
            ['un **concert** de rock', 'um show de rock'],
          ]),
        ],
      },
    }),
    s('orchestre', 'noun', {
      definition: 'grand groupe de musiciens avec un chef',
      definitionPt: 'grande grupo de músicos com um regente',
      translationPt: 'orquestra', english: 'orchestra', gender: 'm', topics: ['music'],
      examples: [
        x("L'____ s'installe à la place des lions.", 'orchestre', 'A orquestra se instala no lugar dos leões.'),
        x('Elle joue dans un ____.', 'orchestre', 'Ela toca numa orquestra.'),
        x('Les ____ viennent du monde entier.', 'orchestres', 'As orquestras vêm do mundo inteiro.'),
      ],
      explanation: {
        lead: 'Masculino: **un orchestre**. O "ch" soa "k". Regente: **le chef d\'orchestre**.',
        blocks: [
          block('Quem comanda', 'Com a varinha.', [
            ["le **chef** d'orchestre", 'o maestro'],
          ]),
        ],
      },
    }),
    s('symphonie', 'noun', {
      definition: 'longue œuvre de musique pour orchestre',
      definitionPt: 'obra longa de música para orquestra',
      translationPt: 'sinfonia', english: 'symphony', gender: 'f', topics: ['music'],
      examples: [
        x('La ____ monte vers les étoiles.', 'symphonie', 'A sinfonia sobe para as estrelas.'),
        x('Il connaît cette ____ par cœur.', 'symphonie', 'Ele sabe esta sinfonia de cor.'),
        x('Neuf ____, et il était sourd !', 'symphonies', 'Nove sinfonias, e ele era surdo!', 'im'),
      ],
      explanation: {
        lead: 'O "y" antes de "m" soa nasal: "sã-fo-ni".',
        blocks: [
          block('"Ym" nasal', 'Outra igual.', [
            ['s**ym**pa', 'legal'],
          ]),
        ],
      },
    }),
    s('sonore', 'adjective', {
      definition: "qui fait du son, ou qu'on entend bien",
      definitionPt: 'que faz som, ou que se ouve bem',
      translationPt: 'sonoro', english: 'loud, sound', topics: ['music', 'descriptions'],
      antonym: ['silencieux', 'silencioso'],
      examples: [
        x("Un rire ____ fait le tour de l'arène.", 'sonore', 'Uma risada sonora dá a volta na arena.'),
        x('Il donne des baisers ____.', 'sonores', 'Ele dá beijos sonoros.'),
        x('La salle est très ____.', 'sonore', 'A sala tem muito eco.'),
      ],
      explanation: {
        lead: 'Trilha sonora: **la bande sonore**, ou **la bande originale**, a **B.O.**',
        blocks: [
          block('Trilha', 'Do filme.', [
            ['la **bande** originale du film', 'a trilha sonora do filme'],
          ]),
        ],
      },
    }),
    s('antique', 'adjective', {
      definition: 'du temps de Rome ou de la Grèce',
      definitionPt: 'do tempo de Roma ou da Grécia',
      translationPt: 'antigo, da Antiguidade', english: 'ancient', topics: ['time', 'descriptions'],
      synonyms: { ancien: 'antigo' }, antonym: ['moderne', 'moderno'],
      examples: [
        x('Un théâtre ____ sert de salle de concert.', 'antique', 'Um teatro antigo serve de casa de shows.'),
        x('Des colonnes ____ portent une étable.', 'antiques', 'Colunas antigas sustentam um estábulo.'),
        x('Ta voiture est ____ !', 'antique', 'O seu carro é do tempo de Roma!'),
      ],
      explanation: {
        lead: '**Antique** é da Antiguidade; **ancien**, só velho, ou "ex".',
        blocks: [
          block('Ex', 'Antes do nome.', [
            ['mon **ancien** patron', 'o meu ex-chefe'],
          ]),
        ],
      },
    }),
    s('ovale', 'adjective', {
      definition: 'rond et long, comme un œuf',
      definitionPt: 'redondo e comprido, como um ovo',
      translationPt: 'oval', english: 'oval', topics: ['descriptions'],
      examples: [
        x("L'arène est ____.", 'ovale', 'A arena é oval.'),
        x('Elle a un visage ____.', 'ovale', 'Ela tem um rosto oval.'),
        x('On y joue avec un ballon ____.', 'ovale', 'Joga-se com uma bola oval.'),
      ],
      explanation: {
        lead: 'Os franceses chamam o rúgbi de "bola oval".',
        blocks: [
          block('O esporte', 'Paixão do sudoeste.', [
            ['le ballon **ovale**', 'o rúgbi'],
          ]),
        ],
      },
    }),
    s('glorieux', 'adjective', {
      definition: 'plein de gloire',
      definitionPt: 'cheio de glória',
      translationPt: 'glorioso', english: 'glorious', topics: ['descriptions', 'time'],
      examples: [
        x('Son passé est ____, ses genoux moins.', 'glorieux', 'O passado dele é glorioso, os joelhos nem tanto.'),
        x('Une victoire ____ sur le petit-déjeuner.', 'glorieuse', 'Uma vitória gloriosa sobre o café da manhã.'),
        x("C'étaient des jours ____.", 'glorieux', 'Eram dias gloriosos.', 'im'),
      ],
      explanation: {
        lead: 'Os trinta anos bons da França depois da guerra: **les Trente Glorieuses**.',
        blocks: [
          block('Nada brilhante', 'Com "pas".', [
            ["ce n'est pas très **glorieux**", 'não é lá muito honroso'],
          ]),
        ],
      },
    }),
    s('impitoyable', 'adjective', {
      definition: 'sans pitié',
      definitionPt: 'sem piedade',
      translationPt: 'impiedoso', english: 'ruthless', topics: ['descriptions', 'feelings'],
      antonym: ['indulgent', 'indulgente'],
      examples: [
        x('Le public était ____.', 'impitoyable', 'O público era impiedoso.', 'im'),
        x('Le soleil est ____ à midi.', 'impitoyable', 'O sol é impiedoso ao meio-dia.'),
        x('Des critiques ____ le lendemain.', 'impitoyables', 'Críticas impiedosas no dia seguinte.'),
      ],
      explanation: {
        lead: '**im** + **pitié** + **able**. No filme de Clint Eastwood: **Impitoyable**.',
        blocks: [
          block('Piedade', 'A raiz.', [
            ['sans **pitié**', 'sem piedade'],
          ]),
        ],
      },
    }),
    s('intact', 'adjective', {
      definition: "qui n'a pas été touché ni cassé",
      definitionPt: 'que não foi tocado nem quebrado',
      translationPt: 'intacto', english: 'intact', topics: ['descriptions'],
      antonym: ['abîmé', 'estragado'],
      examples: [
        x('Le couloir est ____ depuis mille ans.', 'intact', 'O corredor está intacto há mil anos.'),
        x('La mosaïque est presque ____.', 'intacte', 'O mosaico está quase intacto.'),
        x('Mes œufs sont arrivés ____ !', 'intacts', 'Os meus ovos chegaram intactos!', 'pc'),
      ],
      explanation: {
        lead: 'O "ct" se ouve: "ã-tact".',
        blocks: [
          block('Letras que falam', 'Como nestas.', [
            ['exa**ct**, conta**ct**', 'exato, contato'],
          ]),
        ],
      },
    }),
    s('théâtre', 'noun', {
      definition: "lieu où l'on joue des pièces ; aussi, cet art",
      definitionPt: 'lugar onde se encenam peças; também, essa arte',
      translationPt: 'teatro', english: 'theater', gender: 'm', topics: ['hobbies', 'places'],
      examples: [
        x('Le ____ est plein ce soir.', 'théâtre', 'O teatro está cheio esta noite.'),
        x("Elle fait du ____ à l'école.", 'théâtre', 'Ela faz teatro na escola.'),
        x('Les ____ romains avaient des toilettes.', 'théâtres', 'Os teatros romanos tinham banheiros.', 'im'),
      ],
      explanation: {
        lead: 'Drama demais em casa? **Un coup de théâtre** é uma reviravolta.',
        blocks: [
          block('Reviravolta', 'De novela.', [
            ['un **coup** de théâtre', 'uma reviravolta'],
          ]),
        ],
      },
    }),
    s('faillir', 'verb', {
      definition: 'être tout près de faire quelque chose',
      definitionPt: 'estar muito perto de fazer algo',
      translationPt: 'quase (fazer algo)', english: 'to almost do', topics: ['actions'],
      examples: [
        x("J'ai ____ tomber !", 'failli', 'Quase caí!', 'pc'),
        x('Le lion a ____ me lécher.', 'failli', 'O leão quase me lambeu.', 'pc'),
        x('On a ____ rater le concert.', 'failli', 'A gente quase perdeu o show.', 'pc'),
      ],
      explanation: {
        lead: 'Só se usa no passado: **j\'ai failli** + infinitivo = "quase...".',
        blocks: [
          block('Quase', 'O molde.', [
            ["j'ai **failli** oublier !", 'quase esqueci!'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Ça ne me dit rien', {
      definition: "quand on n'a pas envie, ou qu'on ne reconnaît pas",
      definitionPt: '"Vamos entrar na jaula do leão?"',
      translationPt: 'não estou a fim, não me diz nada', english: "It doesn't appeal to me", topics: ['communication'],
      example: { text: 'Entrer dans la cage ? Ça ne me ____ rien.', answer: 'dit', wrong: ['dis', 'dites', 'doit'], pt: 'Entrar na jaula? Não estou a fim.' },
      explanation: {
        lead: 'O contrário de **ça te dit ?** Também: "esse nome não me diz nada".',
        blocks: [
          block('A pergunta', 'Você já conhece.', [
            ['ça te **dit** ?', 'você topa?'],
          ]),
        ],
      },
    }),
    p('À vos risques et périls', {
      definition: 'quand on est responsable de ce qui arrive',
      definitionPt: 'A placa na entrada do túnel dos leões.',
      translationPt: 'por sua conta e risco', english: 'at your own risk', topics: ['communication'],
      example: { text: 'Vous pouvez le caresser, à vos risques et ____.', answer: 'périls', wrong: ['péril', 'pérous', 'profils'], pt: 'Pode fazer carinho nele, por sua conta e risco.' },
      explanation: {
        lead: 'Com amigos: **à tes risques et périls**.',
        blocks: [
          block('Em perigo', 'Bichos e línguas.', [
            ['une espèce en **péril**', 'uma espécie em perigo'],
          ]),
        ],
      },
    }),
    p('Baisser les bras', {
      definition: "arrêter d'essayer",
      definitionPt: 'Terceira derrota seguida do iniciante.',
      translationPt: 'jogar a toalha', english: 'to give up', topics: ['feelings'],
      example: { text: 'Encore un effort, il ne faut pas ____ les bras !', answer: 'baisser', wrong: ['baissé', 'basse', 'laisser'], pt: 'Mais um esforço, não se pode jogar a toalha!' },
      explanation: {
        lead: 'Quem luta fica de braços erguidos. Quem os abaixa, parou.',
        blocks: [
          block('Jogar a toalha', 'Também existe em francês.', [
            ["jeter l'**éponge**", 'jogar a toalha'],
          ]),
        ],
      },
    }),
    p('Se jeter dans la gueule du loup', {
      definition: 'aller droit vers le danger',
      definitionPt: 'Pedir aumento no dia em que o chefe perdeu o jogo.',
      translationPt: 'meter-se na boca do lobo', english: "to walk into the lion's den", topics: ['feelings'],
      example: { text: "Aller le voir maintenant ? C'est se jeter dans la ____ du loup !", answer: 'gueule', wrong: ['bouche', 'gueules', 'guerre'], pt: 'Ir vê-lo agora? É meter-se na boca do lobo!' },
      explanation: {
        lead: 'Boca de bicho é **gueule**. De gente, só em gíria grosseira.',
        blocks: [
          block('Boca de quem?', 'Cuidado com a segunda.', [
            ['la **bouche**', 'a boca (de gente)'],
            ['la **gueule** du lion', 'a boca do leão'],
          ]),
        ],
      },
    }),
    p('Du pain et des jeux', {
      definition: "pour parler d'un peuple qu'on amuse pour le calmer",
      definitionPt: 'Ingresso de graça e pão na entrada: ideia de imperador.',
      translationPt: 'pão e circo', english: 'bread and circuses', topics: ['people'],
      example: { text: 'Du ____ et des jeux, et personne ne se plaint.', answer: 'pain', wrong: ['pin', 'vin', 'bain'], pt: 'Pão e circo, e ninguém reclama.' },
      explanation: {
        lead: 'O latim dizia *panem et circenses*. O português ficou com o circo; o francês, com os jogos.',
        blocks: [
          block('Jogos', 'Todos os quatro anos.', [
            ['les **Jeux** olympiques', 'os Jogos Olímpicos'],
          ]),
        ],
      },
    }),
    p('Tous les chemins mènent à Rome', {
      definition: "pour dire qu'il y a plusieurs façons d'arriver",
      definitionPt: 'De micro-ônibus, a pé ou de navio.',
      translationPt: 'todos os caminhos levam a Roma', english: 'All roads lead to Rome', topics: ['transport'],
      example: { text: 'Par la mer ou par la terre, tous les chemins mènent à ____.', answer: 'Rome', wrong: ['Roma', 'Romain', 'rhum'], pt: 'Por mar ou por terra, todos os caminhos levam a Roma.' },
      explanation: {
        lead: 'Inclusive o seu: Roma está logo do outro lado do mar.',
        blocks: [
          block('Levar a', 'O verbo.', [
            ['ça **mène** où ?', 'isso leva aonde?'],
          ]),
        ],
      },
    }),
    p('On connaît la musique', {
      definition: "quand on a déjà l'habitude d'une situation",
      definitionPt: 'O leão ruge, o turista grita, o Brutus boceja.',
      translationPt: 'a gente já conhece esse filme', english: "We've been through this before", topics: ['communication'],
      example: { text: 'Il dit « demain » : on connaît la ____ !', answer: 'musique', wrong: ['musiques', 'musicien', 'mosaïque'], pt: 'Ele diz "amanhã": a gente já conhece esse filme!' },
      explanation: {
        lead: 'Prima de **tu connais la chanson**. Música também se repete.',
        blocks: [
          block('De ouvido', 'Outro uso.', [
            ["c'est toujours la même **musique**", 'é sempre a mesma ladainha'],
          ]),
        ],
      },
    }),
    p('Bis !', {
      definition: 'pour demander aux musiciens de rejouer',
      definitionPt: 'A orquestra se curva, e ninguém quer ir embora.',
      translationPt: 'bis! mais um!', english: 'Encore!', topics: ['music', 'communication'],
      example: { text: 'Le public crie « ____ ! » depuis dix minutes.', answer: 'bis', wrong: ['bise', 'vis', 'six'], pt: 'O público grita "bis!" há dez minutos.' },
      explanation: {
        lead: 'Aqui o "s" se ouve: "bíss". Em inglês, pedem *encore*, que é francês!',
        blocks: [
          block('Troca de palavras', 'O inglês roubou a outra.', [
            ['**encore** !', 'de novo!'],
          ]),
        ],
      },
    }),
    p('Il ne ferait pas de mal à une mouche', {
      definition: "pour parler d'une personne très douce",
      definitionPt: 'O leão Minou dorme com o rato no colo.',
      translationPt: 'ele não faz mal a uma mosca', english: "He wouldn't hurt a fly", topics: ['people', 'animals'],
      example: { text: 'Minou ? Il ne ferait pas de mal à une ____.', answer: 'mouche', wrong: ['mouches', 'moule', 'bouche'], pt: 'O Minou? Ele não faz mal a uma mosca.' },
      explanation: {
        lead: '**Ferait** é o condicional de **faire**: "faria".',
        blocks: [
          block('Que bicho te mordeu?', 'A mosca de novo.', [
            ["quelle **mouche** t'a piqué ?", 'que bicho mordeu você?'],
          ]),
        ],
      },
    }),
    p('Le clou du spectacle', {
      definition: "le meilleur moment d'un spectacle",
      definitionPt: 'As luzes baixam, e o leão entra de gravata.',
      translationPt: 'o ponto alto do show', english: 'the highlight of the show', topics: ['hobbies'],
      example: { text: 'Et maintenant, le ____ du spectacle : Minou !', answer: 'clou', wrong: ['clous', 'cou', 'coup'], pt: 'E agora, o ponto alto do show: o Minou!' },
      explanation: {
        lead: 'Lembra do prego de Fez? É nele que o espetáculo se pendura.',
        blocks: [
          block('O prego', 'A palavra de origem.', [
            ['un **clou** rouillé', 'um prego enferrujado'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('el-jem-guide49', 'Les lions sous nos pieds', {
      cefr: 'B1',
      summaryPt: 'Nos túneis: as jaulas, o elevador de feras e a sombra que se mexe',
      topics: ['places', 'time'],
      dialogue: {
        scene: "Une guide te conduit sous l'arène, avec une lampe.",
        scenePt: 'Uma guia leva você para debaixo da arena, com uma lanterna.',
        partner: { name: 'Rim, guide du colisée', icon: '🔦' },
        turns: [
          { speaker: 'them', text: 'Baissez la tête, on descend.', pt: 'Abaixe a cabeça, vamos descer.' },
          { speaker: 'you', text: 'Il fait frais dans le ____. Quel soulagement !', answer: 'tunnel', wrong: ['tunnels', 'tuile', 'tonne'], pt: 'Está fresco no túnel. Que alívio!' },
          { speaker: 'them', text: 'Pour vous, oui. Pour les gladiateurs, un peu moins.', pt: 'Para o senhor, sim. Para os gladiadores, nem tanto.' },
          { speaker: 'you', text: 'Les lions attendaient dans la ____.', answer: 'fosse', wrong: ['fosses', 'force', 'foule'], pt: 'Os leões esperavam no fosso.' },
          { speaker: 'them', text: 'Exactement, dans ces cages. Et un ascenseur les montait !', pt: 'Exatamente, nestas jaulas. E um elevador as subia!' },
          { speaker: 'you', text: "Un ascenseur ? À l'époque ?", pt: 'Um elevador? Naquela época?', wrong: ["Une ascenseur ? À l'époque ?", 'Un ascenseur ? À le époque ?', "Un ascenseur ? À l'épice ?"] },
          { speaker: 'them', text: "Avec des cordes et des hommes. Clac ! La grille s'ouvre.", pt: 'Com cordas e homens. Clac! A grade se abre.' },
          { speaker: 'you', text: 'La ____ monte, et le lion sort. Trente mille personnes crient...', answer: 'grille', wrong: ['grilles', 'grêle', 'griffe'], pt: 'A grade sobe, e o leão sai. Trinta mil pessoas gritam...' },
          { speaker: 'them', text: 'Vous racontez mieux que moi ! Vous cherchez du travail ?', pt: 'O senhor conta melhor que eu! Está procurando emprego?' },
          { speaker: 'you', text: 'Pourquoi pas ? Eh ! Quelque chose a bougé !', pt: 'Por que não? Ei! Alguma coisa se mexeu!', wrong: ['Pourquoi pas ? Eh ! Quelque chose est bougé !', 'Pour quoi pas ? Eh ! Quelque chose a bouger !', "Pourquoi pas ? Eh ! Quelqu'un chose a bougé !"] },
          { speaker: 'them', text: "C'est le chat du gardien. Il se prend pour un lion.", pt: 'É o gato do guarda. Ele acha que é um leão.' },
          { speaker: 'you', text: "J'ai ____ tomber !", answer: 'failli', wrong: ['faillis', 'faillissons', 'faillissez'], pt: 'Quase caí!' },
          { speaker: 'them', text: 'Lui aussi ! Regardez, il est plus pâle que vous.', pt: 'Ele também! Olhe, ele está mais pálido que o senhor.' },
        ],
      },
    }),
    frenchDialogue('el-jem-fouilles', 'Une cuillère de deux mille ans', {
      cefr: 'B1',
      summaryPt: 'Na escavação: o pincel, o tesouro e a tampinha de garrafa',
      topics: ['work', 'time'],
      dialogue: {
        scene: 'Une archéologue te laisse fouiller un petit carré de terre.',
        scenePt: 'Uma arqueóloga deixa você escavar um quadradinho de terra.',
        partner: { name: 'Salma, archéologue', icon: '🖌️' },
        turns: [
          { speaker: 'them', text: "Doucement ! C'est un pinceau, pas un balai.", pt: 'Devagar! É um pincel, não uma vassoura.' },
          { speaker: 'you', text: 'Pardon. On ____ ici depuis dix ans.', answer: 'fouille', wrong: ['fouillions', 'fouillent', 'fouiller'], pt: 'Desculpe. Escava-se aqui há dez anos.' },
          { speaker: 'them', text: 'Onze ! Et chaque jour, une surprise.', pt: 'Onze! E a cada dia, uma surpresa.' },
          { speaker: 'you', text: "J'ai trouvé quelque chose ! Ça brille !", pt: 'Achei alguma coisa! Está brilhando!', wrong: ["J'ai trouver quelque chose ! Ça brille !", "J'ai trouvé quelque chose ! Ça briller !", 'Je suis trouvé quelque chose ! Ça brille !'] },
          { speaker: 'them', text: 'Voyons... Un bouchon de soda, 1987.', pt: 'Vejamos... Uma tampinha de refrigerante, 1987.' },
          { speaker: 'you', text: "C'est aussi de l'histoire !", pt: 'Também é história!', wrong: ["C'est aussi de la histoire !", "C'est aussi du histoire !", "C'est si de l'histoire !"] },
          { speaker: 'them', text: 'Ha ha ! Continue, un peu plus à gauche.', pt: 'Ha, ha! Continue, um pouco mais à esquerda.' },
          { speaker: 'you', text: "C'est long, c'est froid... Une cuillère !", pt: 'É comprido, é frio... Uma colher!', wrong: ["C'est longue, c'est froide... Une cuillère !", "C'est long, c'est froid... Un cuillère !", "C'est loin, c'est froid... Une cuillère !"] },
          { speaker: 'them', text: "Et très vieille ! Quelqu'un a mangé sa soupe avec ça.", pt: 'E muito velha! Alguém tomou sopa com isto.' },
          { speaker: 'you', text: 'La ____ romaine aimait les bains. Et la soupe, alors !', answer: 'civilisation', wrong: ['civilisations', 'circulation', 'citron'], pt: 'A civilização romana gostava de banhos. E a sopa, então!' },
          { speaker: 'them', text: 'Tu peux lui donner un numéro. Quel honneur !', pt: 'Você pode dar um número a ela. Que honra!' },
          { speaker: 'you', text: 'Le 50, comme ma prochaine ville !', pt: '50, como a minha próxima cidade!', wrong: ['Le 50, comme mon prochaine ville !', 'Le 50, comment ma prochaine ville !', 'La 50, comme ma prochain ville !'] },
          { speaker: 'them', text: 'Vendu ! Et le bouchon, tu le gardes.', pt: 'Fechado! E a tampinha, você guarda.' },
        ],
      },
    }),
    frenchDialogue('el-jem-concert', 'La symphonie sous les étoiles', {
      cefr: 'B1',
      summaryPt: 'No concerto: o lugar na pedra, o silêncio e o rugido na hora errada',
      topics: ['music', 'hobbies'],
      dialogue: {
        scene: 'Tu cherches ta place dans les gradins, avant le concert.',
        scenePt: 'Você procura o seu lugar na arquibancada, antes do concerto.',
        partner: { name: 'Leïla, violoniste', icon: '🎻' },
        turns: [
          { speaker: 'them', text: "Tu t'es perdu ? Moi aussi, je cherche l'orchestre !", pt: 'Está perdido? Eu também, estou procurando a orquestra!' },
          { speaker: 'you', text: "Il est là-bas ! L'____ s'installe à la place des lions.", answer: 'orchestre', wrong: ['orchestres', 'oreille', 'ordre'], pt: 'Está ali! A orquestra se instala no lugar dos leões.' },
          { speaker: 'them', text: "Merci ! Je suis en retard. C'est ta première fois ici ?", pt: 'Obrigada! Estou atrasada. É a sua primeira vez aqui?' },
          { speaker: 'you', text: "Oui. L'____ est incroyable. J'entends tout !", answer: 'acoustique', wrong: ['acoustiques', 'acteur', 'acrobate'], pt: 'É. A acústica é incrível. Ouço tudo!' },
          { speaker: 'them', text: "Même mon cœur, alors. J'ai le trac.", pt: 'Até o meu coração, então. Estou nervosa.' },
          { speaker: 'you', text: 'Vous allez faire un triomphe !', pt: 'Vocês vão ser um sucesso!', wrong: ['Vous aller faire un triomphe !', 'Vous allez faire une triomphe !', 'Vous allez fait un triomphe !'] },
          { speaker: 'them', text: 'Tu es gentil. Et si un lion rugit pendant Mozart ?', pt: 'Você é gentil. E se um leão rugir durante o Mozart?' },
          { speaker: 'you', text: "Le ____ dort sur le dos. J'ai vu, tout à l'heure.", answer: 'lion', wrong: ['lions', 'lien', 'ligne'], pt: 'O leão dorme de barriga para cima. Eu vi, há pouco.' },
          { speaker: 'them', text: 'Ouf. Assieds-toi au dernier rang, le son y est plus doux.', pt: 'Ufa. Sente-se na última fila, o som é mais suave lá.' },
          { speaker: 'you', text: "D'accord. Et je crierai « bis » !", pt: 'Certo. E vou gritar "bis"!', wrong: ["D'accord. Et je crier « bis » !", "D'accord. Et je crierai « bise » !", "D'accord. Et je crierais-moi « bis » !"] },
          { speaker: 'them', text: 'À la fin, seulement ! Souhaite-moi bonne chance.', pt: 'Só no fim! Me deseje boa sorte.' },
          { speaker: 'you', text: 'Chez vous, on dit « merde », non ?', pt: 'Aí, vocês dizem "merda", não?', wrong: ['Chez vous, on dire « merde », non ?', 'Chez vous, on dit « merci », non ?', 'À vous, on dit « mer », non ?'] },
          { speaker: 'them', text: 'Oui ! Et on ne répond jamais merci !', pt: 'É! E nunca se responde obrigado!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Brutus, gladiateur à la retraite, te donne une leçon de combat avec une épée en bois.',
      scenePt: 'O Brutus, gladiador aposentado, dá a você uma aula de combate com uma espada de madeira.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Salut, jeune guerrier ! Prends cette épée.', pt: 'Saudações, jovem guerreiro! Pegue esta espada.' },
        { speaker: 'you', text: "L'____ est en bois, chut ! Tu es sûr ?", answer: 'épée', wrong: ['épées', 'épice', 'épave'], pt: 'A espada é de madeira, psiu! Tem certeza?' },
        { speaker: 'them', text: 'Chut ! Les touristes regardent. Et ton bouclier ?', pt: 'Psiu! Os turistas estão olhando. E o seu escudo?' },
        { speaker: 'you', text: "Ça, c'est un plateau de café !", pt: 'Isto é uma bandeja de café!', wrong: ["Ça, c'est une plateau de café !", "Ça, c'est un bateau de café !", "Ça, c'est un plateau à le café !"] },
        { speaker: 'them', text: 'Il a protégé mon café pendant vingt ans. En garde !', pt: 'Protegeu o meu café durante vinte anos. Em guarda!' },
        { speaker: 'you', text: "Aïe ! Attention, tu vas ____ quelqu'un !", answer: 'blesser', wrong: ['blessent', 'blesse', 'blessons'], pt: 'Ai! Cuidado, você vai machucar alguém!' },
        { speaker: 'them', text: "Pardon, c'est l'habitude. Tu as mal ?", pt: 'Desculpe, é o costume. Doeu?' },
        { speaker: 'you', text: "Un peu. Minou va m'aider, il est de mon côté.", pt: 'Um pouco. O Minou vai me ajudar, está do meu lado.', wrong: ["Un peu. Minou va m'aide, il est de mon côté.", "Un peu. Minou va m'aider, il a de mon côté.", 'Un peu. Minou va aider-moi, il est de mon côte.'] },
        { speaker: 'them', text: 'Traître de lion ! Trente ans que je le nourris !', pt: 'Leão traidor! Há trinta anos que eu o alimento!' },
        { speaker: 'you', text: 'Attention, Brutus ! Une souris !', pt: 'Cuidado, Brutus! Um rato!', wrong: ['Attention, Brutus ! Un souris !', 'Attention, Brutus ! Une sourire !', 'Attendre, Brutus ! Une souris !'] },
        { speaker: 'them', text: 'Une souris ? Où ? Aaah !', pt: 'Um rato? Onde? Aaah!' },
        { speaker: 'you', text: 'Quel ____ ! La foule est debout.', answer: 'triomphe', wrong: ['triomphes', 'trompette', 'trou'], pt: 'Que triunfo! A multidão está de pé.' },
        { speaker: 'them', text: "Tu as gagné par la ruse. Digne d'un empereur !", pt: 'Você ganhou pela astúcia. Digno de um imperador!' },
        { speaker: 'you', text: 'Merci. Alors, je peux te demander un cadeau ?', pt: 'Obrigado. Então, posso pedir um presente a você?', wrong: ['Merci. Alors, je peux demander te un cadeau ?', 'Merci. Alors, je peut te demander un cadeau ?', 'Merci. Alors, je peux te demander un gâteaux ?'] },
        { speaker: 'them', text: "Tout sauf le lion. Et sauf l'oreiller du lion.", pt: 'Tudo menos o leão. E menos o travesseiro do leão.' },
        { speaker: 'you', text: 'Une photo, alors ! Avec Minou.', pt: 'Uma foto, então! Com o Minou.', wrong: ['Un photo, alors ! Avec Minou.', 'Une photo, alors ! À Minou.', 'Une photographe, alors ! Avec Minou.'] },
        { speaker: 'them', text: 'Souris, Minou ! Non, pas toi, la souris !', pt: 'Sorria, Minou! Não, você não, rato!' },
      ],
    },
    {
      scene: 'Le vieux lion Minou ne veut plus manger, et Brutus est très inquiet.',
      scenePt: 'O velho leão Minou não quer mais comer, e o Brutus está muito preocupado.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Il n'a rien mangé depuis hier. Même pas le facteur !", pt: 'Ele não come nada desde ontem. Nem o carteiro!' },
        { speaker: 'you', text: 'Il est malade ? Il ne bouge pas.', pt: 'Ele está doente? Não se mexe.', wrong: ['Il a malade ? Il ne bouge pas.', 'Il est malade ? Il ne bouger pas.', 'Il est maladie ? Il ne bouge pas.'] },
        { speaker: 'them', text: 'Il rugit comme un matelas. Écoute.', pt: 'Ele ruge como um colchão. Escute.' },
        { speaker: 'you', text: 'Il a peut-être mal aux dents ?', pt: 'Talvez ele esteja com dor de dente?', wrong: ['Il a peut-être mal à les dents ?', 'Il est peut-être mal aux dents ?', 'Il a peux être mal aux dents ?'] },
        { speaker: 'them', text: "Il lui en reste trois. On va regarder. Toi d'abord.", pt: 'Sobraram três. Vamos olhar. Você primeiro.' },
        { speaker: 'you', text: "Moi ? Et s'il me mange ?", pt: 'Eu? E se ele me comer?', wrong: ['Moi ? Et si il me manger ?', "Moi ? Et s'il me mangue ?", "Me ? Et s'il mange me ?"] },
        { speaker: 'them', text: 'Il ne ferait pas de mal à une mouche. Enfin, à une petite.', pt: 'Ele não faz mal a uma mosca. Quer dizer, a uma pequena.' },
        { speaker: 'you', text: 'Ouvre la bouche, Minou... Il y a une arête !', pt: 'Abra a boca, Minou... Tem uma espinha!', wrong: ['Ouvre le bouche, Minou... Il y a une arête !', 'Ouvrir la bouche, Minou... Il y a une arête !', 'Ouvre la bouche, Minou... Il y a un arrêt !'] },
        { speaker: 'them', text: 'Une arête ! Il a volé mon poisson ! Tire !', pt: 'Uma espinha! Ele roubou o meu peixe! Puxe!' },
        { speaker: 'you', text: 'Voilà ! Il a eu plus peur que moi.', pt: 'Pronto! Ele teve mais medo que eu.', wrong: ['Voilà ! Il est eu plus peur que moi.', 'Voilà ! Il a eu plus père que moi.', 'Voilà ! Il a eu plus peur que me.'] },
        { speaker: 'them', text: 'Et il ronronne ! Le roi des animaux ronronne !', pt: 'E está ronronando! O rei dos animais está ronronando!' },
        { speaker: 'you', text: 'Le lion a ____ me lécher. Regarde ma main !', answer: 'failli', wrong: ['faillir', 'faillis', 'faillissons'], pt: 'O leão quase me lambeu. Olhe a minha mão!' },
        { speaker: 'them', text: "C'est un grand honneur. Il ne lèche que la famille.", pt: 'É uma grande honra. Ele só lambe a família.' },
        { speaker: 'you', text: "Alors, j'ai un cousin lion.", pt: 'Então, tenho um primo leão.', wrong: ['Alors, je suis un cousin lion.', "Alors, j'ai un coussin lion.", "Alors, j'ai une cousin lion."] },
        { speaker: 'them', text: 'Et un oncle gladiateur. Ce soir, on mange tous ensemble. Sans poisson !', pt: 'E um tio gladiador. Hoje à noite, comemos todos juntos. Sem peixe!' },
        { speaker: 'you', text: "Je m'occupe du dessert, alors !", pt: 'Então eu cuido da sobremesa!', wrong: ["Je m'occupe de le dessert, alors !", "Je m'occupe du désert, alors !", 'Je me occupe du dessert, alors !'] },
        { speaker: 'them', text: "Et Minou s'occupe de la vaisselle. Il lèche très bien.", pt: 'E o Minou cuida da louça. Ele lambe muito bem.' },
      ],
    },
    {
      scene: 'Assis sur le dernier gradin, Brutus te raconte pourquoi il a arrêté de combattre.',
      scenePt: 'Sentado no último degrau da arquibancada, o Brutus conta por que parou de lutar.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "D'ici, on voit toute ma jeunesse.", pt: 'Daqui, dá para ver toda a minha juventude.' },
        { speaker: 'you', text: 'Trente mille ____ criaient ici. Tu les entendais ?', answer: 'spectateurs', wrong: ['spectateur', 'spectacles', 'pêcheurs'], pt: 'Trinta mil espectadores gritavam aqui. Você os ouvia?' },
        { speaker: 'them', text: "Je n'entendais que moi : « Brutus, qu'est-ce que tu fais ici ? »", pt: 'Eu só ouvia a mim: "Brutus, o que você está fazendo aqui?"' },
        { speaker: 'you', text: 'Et un jour, tu as arrêté. Pourquoi ?', pt: 'E um dia, você parou. Por quê?', wrong: ['Et un jour, tu as arrêter. Pourquoi ?', 'Et une jour, tu as arrêté. Pourquoi ?', 'Et un jour, tu es arrêté. Parce que ?'] },
        { speaker: 'them', text: "On m'a envoyé un petit lion. Tremblant. Avec une oreille pliée.", pt: 'Me mandaram um leãozinho. Tremendo. Com uma orelha dobrada.' },
        { speaker: 'you', text: 'Minou ? Le ____ a plus peur que toi.', answer: 'lion', wrong: ['lions', 'lien', 'ligne'], pt: 'O Minou? O leão está com mais medo que você.' },
        { speaker: 'them', text: "Exactement. J'ai posé mon épée, et on s'est regardés.", pt: 'Exatamente. Larguei a espada, e nós nos olhamos.' },
        { speaker: 'you', text: "On l'a ____ pendant dix minutes. C'est ça ?", answer: 'hué', wrong: ['huons', 'huez', 'huions'], pt: 'Vaiaram-no durante dez minutos. É isso?' },
        { speaker: 'them', text: 'Oui ! Et puis un enfant a applaudi. Un seul.', pt: 'É! E aí uma criança aplaudiu. Uma só.' },
        { speaker: 'you', text: "Le public veut l'____. Et après, tout le monde ?", answer: 'épargner', wrong: ['épargne', 'épargnons', 'épargnez'], pt: 'O público quer poupá-lo. E depois, todo mundo?' },
        { speaker: 'them', text: "Tout le monde, pouce en l'air ! La plus belle victoire de ma vie.", pt: 'Todo mundo, polegar para cima! A vitória mais bonita da minha vida.' },
        { speaker: 'you', text: "Et tu n'as plus jamais combattu ?", pt: 'E você nunca mais lutou?', wrong: ["Et tu n'as plus jamais combattre ?", "Et tu n'es plus jamais combattu ?", "Et tu n'as pas plus jamais combattu ?"] },
        { speaker: 'them', text: "Alors, je vends des billets. Et j'écoute Mozart avec un lion.", pt: 'Então, vendo ingressos. E escuto Mozart com um leão.' },
        { speaker: 'you', text: "C'est une belle retraite, Brutus.", pt: 'É uma bela aposentadoria, Brutus.', wrong: ["C'est un belle retraite, Brutus.", "C'est une beau retraite, Brutus.", "C'est une belle recette, Brutus."] },
        { speaker: 'them', text: "La plus belle de l'empire. Allez, file, la mer t'attend !", pt: 'A mais bela do império. Vá, corra, o mar está esperando você!' },
        { speaker: 'you', text: 'Par la mer ou par la terre, tous les chemins mènent à ____.', answer: 'Rome', wrong: ['Roma', 'Romain', 'rhum'], pt: 'Por mar ou por terra, todos os caminhos levam a Roma.' },
        { speaker: 'them', text: 'Oui, mais le tien va à Paris. Salut, gladiateur !', pt: 'É, mas o seu vai a Paris. Saudações, gladiador!' },
      ],
    },
  ],
}
