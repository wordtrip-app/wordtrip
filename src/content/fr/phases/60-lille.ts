import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 60: Lille. The great flea market: old furniture, bargains and haggling.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:10'].boss

export const phase60: Phase = {
  id: 'fr:b2:10',
  number: 60,
  cefr: 'B2',
  city: 'Lille',
  region: 'França',
  arrival: 'De volta à França, e a França inteira parece estar à venda na calçada. Um lustre balança no galho de uma árvore, e uma boneca sem olho encara o micro-ônibus. Aqui não se diz "quanto custa", diz-se "vai, faz um esforço".',
  senses: [
    s('déballer', 'verb', {
      definition: "sortir d'une boîte ; aussi, tout raconter",
      definitionPt: 'tirar de uma caixa; também, contar tudo',
      translationPt: 'desembalar, desembrulhar', english: 'to unpack', topics: ['actions'],
      antonym: ['emballer', 'embalar'],
      examples: [
        x("Ginette ____ ses assiettes à l'aube.", 'déballe', 'Ginette desembala os pratos ao amanhecer.'),
        x('Il a ____ sa vie devant tout le monde.', 'déballé', 'Ele contou a vida toda na frente de todo mundo.', 'pc'),
        x('Aide-moi à ____ ce monstre.', 'déballer', 'Ajude-me a desembrulhar este monstro.', 'inf'),
      ],
      explanation: {
        lead: 'O contrário é **emballer**. **Emballé !**: animado, topo!',
        blocks: [
          block('Animado', 'Embrulhado de alegria.', [
            ["ça ne m'**emballe** pas", 'isso não me anima'],
          ]),
        ],
      },
    }),
    s('empiler', 'verb', {
      definition: 'mettre des choses les unes sur les autres',
      definitionPt: 'pôr coisas umas em cima das outras',
      translationPt: 'empilhar', english: 'to stack', topics: ['actions', 'home'],
      examples: [
        x("Elle ____ les chaises jusqu'au ciel.", 'empile', 'Ela empilha as cadeiras até o céu.'),
        x('On a ____ cent livres sous la table.', 'empilé', 'Empilhamos cem livros debaixo da mesa.', 'pc'),
        x('Il ne faut pas ____ les vases !', 'empiler', 'Não se deve empilhar os vasos!', 'inf'),
      ],
      explanation: {
        lead: 'De **pile**, que é a pilha de livros e a do controle remoto.',
        blocks: [
          block('Pilha', 'Duas em uma.', [
            ['la **pile** est morte', 'a pilha acabou'],
          ]),
        ],
      },
    }),
    s('entasser', 'verb', {
      definition: 'mettre beaucoup de choses en désordre au même endroit',
      definitionPt: 'pôr muita coisa em desordem no mesmo lugar',
      translationPt: 'amontoar', english: 'to pile up', topics: ['actions', 'home'],
      examples: [
        x('Il ____ tout dans le camion.', 'entasse', 'Ele amontoa tudo no caminhão.'),
        x('Ma tante a ____ trente ans de journaux.', 'entassé', 'A minha tia amontoou trinta anos de jornais.', 'pc'),
        x('Pourquoi ____ des lampes sans ampoule ?', 'entasser', 'Por que amontoar abajures sem lâmpada?', 'inf'),
      ],
      explanation: {
        lead: '**Un tas**, um monte: **un tas de choses**.',
        blocks: [
          block('Um monte', 'Do dia a dia.', [
            ["j'ai un **tas** de choses à faire", 'tenho um monte de coisas para fazer'],
          ]),
        ],
      },
    }),
    s('astiquer', 'verb', {
      definition: 'frotter pour faire briller',
      definitionPt: 'esfregar para fazer brilhar',
      translationPt: 'lustrar, dar brilho', english: 'to polish', topics: ['home', 'actions'],
      examples: [
        x('Il ____ la même cuillère depuis midi.', 'astique', 'Ele lustra a mesma colher desde o meio-dia.'),
        x("Elle a ____ l'horloge pour la vendre.", 'astiqué', 'Ela lustrou o relógio para vendê-lo.', 'pc'),
        x("Il faut ____ le cuivre à l'ail !", 'astiquer', 'É preciso lustrar o cobre com alho!', 'inf'),
      ],
      explanation: {
        lead: 'De sapato: **cirer**. De casa toda: **faire le ménage**.',
        blocks: [
          block('Sapato', 'Com graxa.', [
            ['**cirer** ses chaussures', 'engraxar os sapatos'],
          ]),
        ],
      },
    }),
    s('bricoler', 'verb', {
      definition: 'réparer ou fabriquer de petites choses chez soi',
      definitionPt: 'consertar ou fabricar coisinhas em casa',
      translationPt: 'fazer pequenos consertos', english: 'to tinker', topics: ['home', 'hobbies'],
      examples: [
        x('Papa ____ et ma mère prépare la pharmacie.', 'bricole', 'Papai faz consertos e mamãe prepara a caixa de remédios.'),
        x("J'ai ____ une lampe avec une bouteille.", 'bricolé', 'Montei um abajur com uma garrafa.', 'pc'),
        x('Le dimanche, il aime ____.', 'bricoler', 'Aos domingos, ele gosta de fazer consertos.', 'inf'),
      ],
      explanation: {
        lead: 'Paixão nacional! Quem faz é **un bricoleur**, e a atividade, **le bricolage**.',
        blocks: [
          block('O reino', 'A loja do fim de semana.', [
            ['un magasin de **bricolage**', 'uma loja de ferramentas e materiais'],
          ]),
        ],
      },
    }),
    s('se débarrasser', 'verb', {
      definition: "jeter ou donner une chose qu'on ne veut plus",
      definitionPt: 'jogar fora ou dar uma coisa que não se quer mais',
      translationPt: 'livrar-se', english: 'to get rid of', topics: ['actions', 'home'],
      antonym: ['garder', 'guardar'],
      examples: [
        x('Je me ____ de ce lustre, enfin !', 'débarrasse', 'Estou me livrando deste lustre, finalmente!'),
        x("Elle s'est ____ de son ex et du canapé.", 'débarrassée', 'Ela se livrou do ex e do sofá.', 'pc'),
        x("Comment se ____ d'un piano ?", 'débarrasser', 'Como se livrar de um piano?', 'inf'),
      ],
      explanation: {
        lead: 'Pede **de**. Sem **se**, é tirar a mesa: **débarrasser la table**.',
        blocks: [
          block('Depois do jantar', 'Quem tira?', [
            ['**débarrasser** la table', 'tirar a mesa'],
          ]),
        ],
      },
    }),
    s('chiner', 'verb', {
      definition: 'chercher des objets anciens pour le plaisir',
      definitionPt: 'procurar objetos antigos por prazer',
      translationPt: 'garimpar', english: 'to browse for bargains', topics: ['hobbies', 'money'],
      examples: [
        x("On ____ sous la pluie, c'est meilleur.", 'chine', 'A gente garimpa na chuva, é melhor ainda.'),
        x("J'ai ____ cette veste à deux euros.", 'chiné', 'Garimpei esta jaqueta por dois euros.', 'pc'),
        x('Viens ____ avec moi samedi.', 'chiner', 'Venha garimpar comigo no sábado.', 'inf'),
      ],
      explanation: {
        lead: 'Nada a ver com **la Chine**. Quem garimpa é **un chineur**.',
        blocks: [
          block('A pessoa', 'De lanterna na mão às cinco da manhã.', [
            ['une **chineuse** matinale', 'uma garimpeira madrugadora'],
          ]),
        ],
      },
    }),
    s('brocante', 'noun', {
      definition: 'marché de vieux objets',
      definitionPt: 'feira de objetos velhos',
      translationPt: 'feira de antiguidades, brechó de móveis', english: 'flea market', gender: 'f', topics: ['money', 'places'],
      examples: [
        x('La ____ commence à cinq heures.', 'brocante', 'A feira de antiguidades começa às cinco.'),
        x('On trouve de tout à la ____, même un mari.', 'brocante', 'Na feira de antiguidades se acha de tudo, até marido.'),
        x('Il fait trois ____ par dimanche.', 'brocantes', 'Ele vai a três feiras de antiguidades por domingo.'),
      ],
      explanation: {
        lead: 'Vizinhos vendendo na rua: **un vide-grenier**, "esvazia-sótão".',
        blocks: [
          block('Esvazia-sótão', 'A versão do bairro.', [
            ['un **vide**-grenier', 'uma feira de usados do bairro'],
          ]),
        ],
      },
    }),
    s('brocanteur', 'noun', {
      definition: 'personne qui vend de vieux objets',
      definitionPt: 'pessoa que vende objetos velhos',
      translationPt: 'vendedor de antiguidades', english: 'second-hand dealer', gender: 'm', topics: ['money', 'work'],
      examples: [
        x("Le ____ jure que c'est du Louis quelque chose.", 'brocanteur', 'O vendedor jura que é do Luís alguma coisa.'),
        x('Une ____ dort dans son lit à vendre.', 'brocanteuse', 'Uma vendedora de antiguidades dorme na cama que está à venda.'),
        x('Les ____ se connaissent tous.', 'brocanteurs', 'Os vendedores de antiguidades se conhecem todos.'),
      ],
      explanation: {
        lead: 'Mais chique e mais caro: **un antiquaire**.',
        blocks: [
          block('Mais caro', 'Com tapete na loja.', [
            ['un **antiquaire**', 'um antiquário'],
          ]),
        ],
      },
    }),
    s('grenier', 'noun', {
      definition: "pièce sous le toit où l'on garde les vieilles choses",
      definitionPt: 'cômodo debaixo do telhado onde se guardam coisas velhas',
      translationPt: 'sótão', english: 'attic', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ cache un cheval en bois.', 'grenier', 'O sótão esconde um cavalo de madeira.'),
        x('On a dormi au ____ avec les souris.', 'grenier', 'Dormimos no sótão com os camundongos.', 'pc'),
        x('Les ____ de la région se vident en septembre.', 'greniers', 'Os sótãos da região se esvaziam em setembro.'),
      ],
      explanation: {
        lead: 'De **grain**: ali se guardava o grão. Na outra ponta, **la cave**.',
        blocks: [
          block('Em cima e embaixo', 'Os dois depósitos.', [
            ['de la **cave** au grenier', 'do porão ao sótão'],
          ]),
        ],
      },
    }),
    s('braderie', 'noun', {
      definition: 'grande vente de rue à petits prix',
      definitionPt: 'grande venda de rua a preços baixos',
      translationPt: 'feirão de rua', english: 'street sale', gender: 'f', topics: ['money', 'places'],
      examples: [
        x('La ____ dure deux jours et une nuit.', 'Braderie', 'O feirão dura dois dias e uma noite.'),
        x('Deux millions de personnes à la ____ !', 'braderie', 'Dois milhões de pessoas no feirão!'),
        x('Il y a des ____ partout, en juin.', 'braderies', 'Há feirões por toda parte, em junho.'),
      ],
      explanation: {
        lead: 'A de Lille, no primeiro fim de semana de setembro, é a maior da Europa.',
        blocks: [
          block('O verbo', 'Vender por quase nada.', [
            ['**brader** son stock', 'liquidar o estoque'],
          ]),
        ],
      },
    }),
    s('bibelot', 'noun', {
      definition: 'petit objet décoratif sans utilité',
      definitionPt: 'pequeno objeto decorativo sem utilidade',
      translationPt: 'bibelô', english: 'knick-knack', gender: 'm', topics: ['home'],
      examples: [
        x("Un ____ de plus et l'étagère tombe.", 'bibelot', 'Mais um bibelô e a prateleira cai.'),
        x('Sa maison est pleine de ____.', 'bibelots', 'A casa dela é cheia de bibelôs.'),
        x('Le chat choisit un ____ et le pousse.', 'bibelot', 'O gato escolhe um bibelô e empurra.'),
      ],
      explanation: {
        lead: 'A palavra atravessou o oceano e virou "bibelô".',
        blocks: [
          block('Junta pó', 'O nome sincero.', [
            ['un nid à **poussière**', 'um ninho de pó'],
          ]),
        ],
      },
    }),
    s('vase', 'noun', {
      definition: 'récipient pour les fleurs',
      definitionPt: 'recipiente para as flores',
      translationPt: 'vaso', english: 'vase', gender: 'm', topics: ['home'],
      examples: [
        x('Ce ____ est affreux, je le prends.', 'vase', 'Este vaso é horroroso, vou levar.'),
        x('Le chat boit dans le ____.', 'vase', 'O gato bebe no vaso.'),
        x("Deux ____ chinois, tout neufs, dit l'étiquette.", 'vases', 'Dois vasos chineses, novinhos, diz a etiqueta.'),
      ],
      explanation: {
        lead: 'Feminino, **la vase** é a lama do fundo do rio! De planta com terra é **un pot**.',
        blocks: [
          block('Lama', 'O artigo muda tudo.', [
            ['la **vase** du canal', 'o lodo do canal'],
          ]),
        ],
      },
    }),
    s('lustre', 'noun', {
      definition: 'grande lampe suspendue au plafond',
      definitionPt: 'grande lâmpada pendurada no teto',
      translationPt: 'lustre', english: 'chandelier', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ pend à une branche.', 'lustre', 'O lustre está pendurado num galho.'),
        x('Un ____ de château pour un studio.', 'lustre', 'Um lustre de castelo para uma quitinete.'),
        x('Ces ____ pèsent cent kilos.', 'lustres', 'Estes lustres pesam cem quilos.'),
      ],
      explanation: {
        lead: '**Un lustre** eram cinco anos em Roma: **ça fait des lustres !**, "faz séculos!".',
        blocks: [
          block('Quanto tempo!', 'Para um velho amigo.', [
            ['ça fait des **lustres** !', 'faz séculos!'],
          ]),
        ],
      },
    }),
    s('fauteuil', 'noun', {
      definition: 'siège confortable avec des bras',
      definitionPt: 'assento confortável com braços',
      translationPt: 'poltrona', english: 'armchair', gender: 'm', topics: ['home'],
      examples: [
        x('Ce ____ a connu trois présidents.', 'fauteuil', 'Esta poltrona conheceu três presidentes.', 'pc'),
        x('Il dort dans son ____, la télé allumée.', 'fauteuil', 'Ele dorme na poltrona, com a TV ligada.'),
        x("Deux ____ pour le prix d'une chaise.", 'fauteuils', 'Duas poltronas pelo preço de uma cadeira.'),
      ],
      explanation: {
        lead: 'Masculino. **Dans un fauteuil**: com facilidade. Cadeira de rodas: **un fauteuil roulant**.',
        blocks: [
          block('De rodas', 'No aeroporto.', [
            ['un fauteuil **roulant**', 'uma cadeira de rodas'],
          ]),
        ],
      },
    }),
    s('tiroir', 'noun', {
      definition: "partie d'un meuble qu'on tire pour ouvrir",
      definitionPt: 'parte de um móvel que se puxa para abrir',
      translationPt: 'gaveta', english: 'drawer', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ du bas est coincé depuis 1960.', 'tiroir', 'A gaveta de baixo está emperrada desde 1960.'),
        x("On a trouvé des lettres d'amour dans le ____ !", 'tiroir', 'Encontramos cartas de amor na gaveta!', 'pc'),
        x('Trois ____, zéro clé.', 'tiroirs', 'Três gavetas, zero chaves.'),
      ],
      explanation: {
        lead: 'Do verbo **tirer**, puxar. O que se puxa.',
        blocks: [
          block('Puxe', 'Na porta da loja.', [
            ['poussez ou **tirez** ?', 'empurre ou puxe?'],
          ]),
        ],
      },
    }),
    s('armoire', 'noun', {
      definition: 'grand meuble pour ranger les vêtements',
      definitionPt: 'móvel grande para guardar roupas',
      translationPt: 'guarda-roupa, armário', english: 'wardrobe', gender: 'f', topics: ['home'],
      examples: [
        x("L'____ ne passe pas dans l'escalier.", 'armoire', 'O guarda-roupa não passa na escada.'),
        x("Il y a un miroir dans l'____.", 'armoire', 'Há um espelho dentro do guarda-roupa.'),
        x('Les ____ normandes durent mille ans.', 'armoires', 'Os guarda-roupas da Normandia duram mil anos.'),
      ],
      explanation: {
        lead: 'Um homem enorme: **une armoire à glace**, um "guarda-roupa com espelho".',
        blocks: [
          block('Segurança de boate', 'Do tamanho da porta.', [
            ["c'est une armoire à **glace**", 'ele é um armário (enorme)'],
          ]),
        ],
      },
    }),
    s('commode', 'noun', {
      definition: 'meuble bas à tiroirs',
      definitionPt: 'móvel baixo com gavetas',
      translationPt: 'cômoda', english: 'chest of drawers', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ boite un peu.', 'commode', 'A cômoda manca um pouco.'),
        x('Trois hommes portent la ____, un seul transpire.', 'commode', 'Três homens carregam a cômoda, um só transpira.'),
        x("Des ____ peintes en bleu, c'est la mode.", 'commodes', 'Cômodas pintadas de azul, é a moda.'),
      ],
      explanation: {
        lead: 'Como adjetivo, prático; **pas commode**, pessoa difícil.',
        blocks: [
          block('Pessoa difícil', 'O chefe?', [
            ["elle n'est pas **commode**", 'ela não é fácil'],
          ]),
        ],
      },
    }),
    s('étagère', 'noun', {
      definition: 'planche pour poser des livres ou des objets',
      definitionPt: 'tábua para pôr livros ou objetos',
      translationPt: 'prateleira, estante', english: 'shelf', gender: 'f', topics: ['home'],
      examples: [
        x("L'____ penche à droite.", 'étagère', 'A prateleira está inclinada para a direita.'),
        x('Il monte une ____ suédoise en pleurant.', 'étagère', 'Ele monta uma estante sueca chorando.'),
        x('Des ____ sans un seul livre !', 'étagères', 'Estantes sem um único livro!'),
      ],
      explanation: {
        lead: 'De livros, a parede inteira é **une bibliothèque**, igual ao lugar.',
        blocks: [
          block('Estante grande', 'Móvel ou prédio.', [
            ['une **bibliothèque** pleine', 'uma estante cheia'],
          ]),
        ],
      },
    }),
    s('horloge', 'noun', {
      definition: "grand appareil qui donne l'heure",
      definitionPt: 'aparelho grande que dá as horas',
      translationPt: 'relógio (de parede, de torre)', english: 'clock', gender: 'f', topics: ['home', 'time'],
      examples: [
        x("L'____ sonne treize coups.", 'horloge', 'O relógio dá treze badaladas.'),
        x('Cette ____ a toujours dix minutes de retard.', 'horloge', 'Este relógio está sempre dez minutos atrasado.'),
        x("Les ____ de la gare ne sont pas d'accord.", 'horloges', 'Os relógios da estação não concordam entre si.'),
      ],
      explanation: {
        lead: "Quem conserta você conheceu em Genebra: **l'horloger**.",
        blocks: [
          block('Da vovó', 'O que assusta à noite.', [
            ["l'**horloge** du salon", 'o relógio da sala'],
          ]),
        ],
      },
    }),
    s('vaisselle', 'noun', {
      definition: 'assiettes, verres et plats',
      definitionPt: 'pratos, copos e travessas',
      translationPt: 'louça', english: 'dishes', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('Qui fait la ____ ce soir ?', 'vaisselle', 'Quem lava a louça hoje à noite?'),
        x('La ____ de mamie part pour dix euros.', 'vaisselle', 'A louça da vovó sai por dez euros.'),
        x('Casser de la ____ porte bonheur, il paraît.', 'vaisselle', 'Quebrar louça dá sorte, parece.'),
      ],
      explanation: {
        lead: 'Sempre no singular. **Faire la vaisselle**: lavar a louça.',
        blocks: [
          block('Máquina', 'O melhor presente de casamento.', [
            ['un lave-**vaisselle**', 'uma lava-louças'],
          ]),
        ],
      },
    }),
    s('rouille', 'noun', {
      definition: 'couche rouge sur le vieux fer',
      definitionPt: 'camada vermelha no ferro velho',
      translationPt: 'ferrugem', english: 'rust', gender: 'f', topics: ['descriptions', 'home'],
      examples: [
        x('La ____ a mangé la serrure.', 'rouille', 'A ferrugem comeu a fechadura.', 'pc'),
        x("Ce n'est pas de la ____, c'est du caractère !", 'rouille', 'Não é ferrugem, é personalidade!'),
        x('Une tache de ____ sur la nappe.', 'rouille', 'Uma mancha de ferrugem na toalha.'),
      ],
      explanation: {
        lead: 'Em Marselha, **la rouille** é o molho cor de ferrugem da sopa de peixe!',
        blocks: [
          block('O verbo', 'Pessoas também.', [
            ['je suis un peu **rouillé**', 'estou um pouco enferrujado'],
          ]),
        ],
      },
    }),
    s('patine', 'noun', {
      definition: 'belle couleur que le temps donne aux objets',
      definitionPt: 'bela cor que o tempo dá aos objetos',
      translationPt: 'pátina', english: 'patina', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Regarde cette ____, cent ans de mains !', 'patine', 'Olhe esta pátina, cem anos de mãos!'),
        x('La ____ double le prix.', 'patine', 'A pátina dobra o preço.'),
        x('Il fabrique de fausses ____ au café.', 'patines', 'Ele fabrica pátinas falsas com café.'),
      ],
      explanation: {
        lead: 'A palavra que transforma "velho e arranhado" em "caro".',
        blocks: [
          block('No gelo', 'O parente falso.', [
            ['des **patins** à glace', 'patins de gelo'],
          ]),
        ],
      },
    }),
    s('bricole', 'noun', {
      definition: 'petite chose sans valeur',
      definitionPt: 'coisinha sem valor',
      translationPt: 'coisinha, miudeza', english: 'little thing', gender: 'f', topics: ['money'],
      examples: [
        x("J'ai acheté deux ou trois ____.", 'bricoles', 'Comprei duas ou três coisinhas.', 'pc'),
        x('Une ____ pour ton anniversaire, tiens.', 'bricole', 'Uma coisinha pelo seu aniversário, tome.'),
        x('Il se fâche pour une ____.', 'bricole', 'Ele se irrita por uma bobagem.'),
      ],
      explanation: {
        lead: 'Diz isso quem volta da feira com o porta-malas cheio.',
        blocks: [
          block('Vai dar problema', 'Outro sentido, no plural.', [
            ["il va t'arriver des **bricoles** !", 'você vai se meter em encrenca!'],
          ]),
        ],
      },
    }),
    s('trouvaille', 'noun', {
      definition: 'chose rare découverte par chance',
      definitionPt: 'coisa rara descoberta por sorte',
      translationPt: 'achado', english: 'great find', gender: 'f', topics: ['money'],
      examples: [
        x('Quelle ____ : une lampe girafe !', 'trouvaille', 'Que achado: um abajur de girafa!'),
        x("Sa plus belle ____, c'est son mari.", 'trouvaille', 'O melhor achado dela é o marido.'),
        x('Elle montre ses ____ à tout le café.', 'trouvailles', 'Ela mostra os seus achados ao café inteiro.'),
      ],
      explanation: {
        lead: 'De **trouver**, achar: um achado, como em português.',
        blocks: [
          block('Achados e perdidos', 'Sem sorte.', [
            ['les objets **trouvés**', 'os achados e perdidos'],
          ]),
        ],
      },
    }),
    s('abîmé', 'adjective', {
      definition: "qui n'est plus en bon état",
      definitionPt: 'que não está mais em bom estado',
      translationPt: 'estragado, danificado', english: 'damaged', topics: ['descriptions'],
      examples: [
        x('Le bord est ____, baisse le prix.', 'abîmé', 'A borda está danificada, abaixe o preço.'),
        x('Une chaise ____ mais fière.', 'abîmée', 'Uma cadeira estragada, mas orgulhosa.'),
        x('Ses livres sont ____ par la pluie.', 'abîmés', 'Os livros dele estão estragados pela chuva.'),
      ],
      explanation: {
        lead: 'O verbo **abîmer** vem de **abîme**, abismo. Caiu no buraco!',
        blocks: [
          block('Não estrague', 'Na loja de cristais.', [
            ["n'**abîme** pas mes livres !", 'não estrague os meus livros!'],
          ]),
        ],
      },
    }),
    s('cassé', 'adjective', {
      definition: 'en morceaux ou qui ne marche plus',
      definitionPt: 'em pedaços ou que não funciona mais',
      translationPt: 'quebrado', english: 'broken', topics: ['descriptions'],
      examples: [
        x('La radio est ____, elle ne prend que 1982.', 'cassée', 'O rádio está quebrado, só pega 1982.'),
        x('Un nez ____, cinq euros la statue.', 'cassé', 'Nariz quebrado, cinco euros a estátua.'),
        x('Des verres ____, des cœurs aussi.', 'cassés', 'Copos quebrados, corações também.'),
      ],
      explanation: {
        lead: 'Máquina parada é **en panne**; em pedaços, **cassé**.',
        blocks: [
          block('Parou ou partiu?', 'Compare.', [
            ['la machine est en **panne**', 'a máquina está com defeito'],
          ]),
        ],
      },
    }),
    s('usé', 'adjective', {
      definition: "abîmé parce qu'on s'en est beaucoup servi",
      definitionPt: 'gasto porque foi muito usado',
      translationPt: 'gasto, surrado', english: 'worn out', topics: ['descriptions'],
      antonym: ['neuf', 'novo'],
      examples: [
        x('Un manteau ____ aux coudes.', 'usé', 'Um casaco gasto nos cotovelos.'),
        x('La semelle est ____, elle a voyagé.', 'usée', 'A sola está gasta, ela viajou.'),
        x('Des tapis ____ par trois générations.', 'usés', 'Tapetes gastos por três gerações.'),
      ],
      explanation: {
        lead: 'Falso amigo: "de segunda mão" é **d\'occasion**. **Usé** é gasto!',
        blocks: [
          block('Usado', 'No anúncio do carro.', [
            ["une voiture d'**occasion**", 'um carro usado'],
          ]),
        ],
      },
    }),
    s('poussiéreux', 'adjective', {
      definition: "couvert d'une fine poudre grise",
      definitionPt: 'coberto de um pozinho cinza',
      translationPt: 'empoeirado', english: 'dusty', topics: ['descriptions', 'home'],
      antonym: ['propre', 'limpo'],
      examples: [
        x('Un carton ____ au fond du camion.', 'poussiéreux', 'Uma caixa empoeirada no fundo do caminhão.'),
        x('Sa boutique est ____ exprès.', 'poussiéreuse', 'A loja dele é empoeirada de propósito.'),
        x('Des livres ____, des idées neuves.', 'poussiéreux', 'Livros empoeirados, ideias novas.'),
      ],
      explanation: {
        lead: 'De **poussière**. Feminino **poussiéreuse**.',
        blocks: [
          block('Pó', 'A tarefa do sábado.', [
            ['faire la **poussière**', 'tirar o pó'],
          ]),
        ],
      },
    }),
    s('démodé', 'adjective', {
      definition: "qui n'est plus à la mode",
      definitionPt: 'que não está mais na moda',
      translationPt: 'fora de moda', english: 'old-fashioned', topics: ['descriptions', 'clothes'],
      examples: [
        x('Ce papier à fleurs est ____.', 'démodé', 'Esse papel florido está fora de moda.'),
        x("Une veste si ____ qu'elle revient !", 'démodée', 'Uma jaqueta tão fora de moda que está voltando!'),
        x("Des mots ____ que j'adore.", 'démodés', 'Palavras fora de moda que eu adoro.'),
      ],
      explanation: {
        lead: '**dé-** + **mode**. Mais cruel: **ringard**, cafona.',
        blocks: [
          block('Cafona', 'O julgamento dos filhos.', [
            ["papa, c'est **ringard** !", 'pai, isso é cafona!'],
          ]),
        ],
      },
    }),
    s('encombrant', 'adjective', {
      definition: 'qui prend trop de place',
      definitionPt: 'que ocupa espaço demais',
      translationPt: 'volumoso, que atrapalha', english: 'bulky', topics: ['descriptions', 'home'],
      examples: [
        x('Un cadeau ____ : un ours de deux mètres.', 'encombrant', 'Um presente que atrapalha: um urso de dois metros.'),
        x('Une armoire ____ et magnifique.', 'encombrante', 'Um guarda-roupa volumoso e magnífico.'),
        x('Il a des amis un peu ____.', 'encombrants', 'Ele tem uns amigos meio espaçosos.'),
      ],
      explanation: {
        lead: 'Na prefeitura, **les encombrants** é a coleta de móveis velhos na calçada.',
        blocks: [
          block('Na calçada', 'Dia de sorte para quem garimpa.', [
            ['le jour des **encombrants**', 'o dia da coleta de móveis velhos'],
          ]),
        ],
      },
    }),
    s('collectionneur', 'noun', {
      definition: "personne qui garde beaucoup d'objets du même genre",
      definitionPt: 'pessoa que guarda muitos objetos do mesmo tipo',
      translationPt: 'colecionador', english: 'collector', gender: 'm', topics: ['hobbies', 'people'],
      examples: [
        x('Un ____ de clés sans porte.', 'collectionneur', 'Um colecionador de chaves sem porta.'),
        x('Une ____ pleure devant une tasse.', 'collectionneuse', 'Uma colecionadora chora diante de uma xícara.'),
        x('Les ____ arrivent avant le soleil.', 'collectionneurs', 'Os colecionadores chegam antes do sol.'),
      ],
      explanation: {
        lead: 'Feminino **collectionneuse**. Dois "l" e dois "n".',
        blocks: [
          block('O verbo', 'Selos ou queijos.', [
            ['**collectionner** les timbres', 'colecionar selos'],
          ]),
        ],
      },
    }),
    s('cave', 'noun', {
      definition: 'pièce sous la maison',
      definitionPt: 'cômodo debaixo da casa',
      translationPt: 'porão, adega', english: 'cellar', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ est pleine de vélos sans roues.', 'cave', 'O porão está cheio de bicicletas sem rodas.'),
        x('Descends chercher du vin à la ____.', 'cave', 'Desça para buscar vinho na adega.', 'i'),
        x('Les ____ de Lille sont humides.', 'caves', 'Os porões de Lille são úmidos.'),
      ],
      explanation: {
        lead: 'Falso amigo: caverna é **une grotte** ou **une caverne**.',
        blocks: [
          block('Caverna', 'Lembra das estalactites?', [
            ['une **grotte** marine', 'uma gruta marinha'],
          ]),
        ],
      },
    }),
    s('acheteur', 'noun', {
      definition: 'personne qui paie pour avoir quelque chose',
      definitionPt: 'pessoa que paga para ter algo',
      translationPt: 'comprador', english: 'buyer', gender: 'm', topics: ['money', 'people'],
      antonym: ['vendeur', 'vendedor'],
      examples: [
        x("L'____ fait semblant de partir.", 'acheteur', 'O comprador finge que vai embora.'),
        x("J'ai trois ____ pour cette horreur !", 'acheteurs', 'Tenho três compradores para esse horror!'),
        x('Une ____ tourne autour depuis une heure.', 'acheteuse', 'Uma compradora está rondando há uma hora.'),
      ],
      explanation: {
        lead: 'Feminino **acheteuse**. O teatro da compra: sair, parar, voltar.',
        blocks: [
          block('O outro lado', 'Também faz teatro.', [
            ['le **vendeur** soupire', 'o vendedor suspira'],
          ]),
        ],
      },
    }),
    s('contrefaçon', 'noun', {
      definition: "copie illégale d'un produit",
      definitionPt: 'cópia ilegal de um produto',
      translationPt: 'falsificação, pirataria', english: 'counterfeit', gender: 'f', topics: ['money'],
      examples: [
        x('Ce sac est une ____, il sent la colle.', 'contrefaçon', 'Esta bolsa é falsificada, cheira a cola.'),
        x('Des ____ de sacs italiens faits à Roubaix.', 'contrefaçons', 'Falsificações de bolsas italianas feitas em Roubaix.'),
        x('Acheter une ____ est interdit.', 'contrefaçon', 'Comprar uma falsificação é proibido.'),
      ],
      explanation: {
        lead: '**Contre** + **façon**, "feito contra". Na alfândega, dá multa a quem compra.',
        blocks: [
          block('Sem cerimônia', 'Outra **façon**.', [
            ['sans **façon**, merci', 'não, obrigado, de verdade'],
          ]),
        ],
      },
    }),
    s('nappe', 'noun', {
      definition: "tissu qu'on met sur la table",
      definitionPt: 'tecido que se põe na mesa',
      translationPt: 'toalha de mesa', english: 'tablecloth', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ cache une table cassée.', 'nappe', 'A toalha esconde uma mesa quebrada.'),
        x('Une ____ blanche et un verre de vin rouge : aïe.', 'nappe', 'Uma toalha branca e uma taça de vinho tinto: ai.'),
        x('Des ____ brodées à la main.', 'nappes', 'Toalhas bordadas à mão.'),
      ],
      explanation: {
        lead: 'De banho é **une serviette**. **Serviette** é também o guardanapo.',
        blocks: [
          block('Três toalhas', 'Mesa, banho, boca.', [
            ['une **serviette** de bain', 'uma toalha de banho'],
          ]),
        ],
      },
    }),
    s('carton', 'noun', {
      definition: 'papier dur et épais ; aussi, boîte faite avec',
      definitionPt: 'papel duro e grosso; também, caixa feita com ele',
      translationPt: 'papelão, caixa', english: 'cardboard box', gender: 'm', topics: ['home'],
      examples: [
        x("Un ____ marqué « fragile » vole dans l'air.", 'carton', 'Uma caixa escrito "frágil" voa pelo ar.'),
        x("L'arbitre sort le ____ rouge.", 'carton', 'O juiz mostra o cartão vermelho.'),
        x('Trente ____, et je cherche le café.', 'cartons', 'Trinta caixas, e estou procurando o café.'),
      ],
      explanation: {
        lead: 'Mudança se conta em **cartons**. O do banco é **une carte**.',
        blocks: [
          block('Do banco', 'Não confunda.', [
            ['payer par **carte**', 'pagar com cartão'],
          ]),
        ],
      },
    }),
    s('emballage', 'noun', {
      definition: 'ce qui entoure un produit',
      definitionPt: 'o que envolve um produto',
      translationPt: 'embalagem', english: 'packaging', gender: 'm', topics: ['money', 'home'],
      examples: [
        x("L'____ vaut plus que le cadeau.", 'emballage', 'A embalagem vale mais que o presente.'),
        x("Le chat préfère l'____.", 'emballage', 'O gato prefere a embalagem.'),
        x("Trop d'____ pour deux biscuits.", 'emballages', 'Embalagens demais para dois biscoitos.'),
      ],
      explanation: {
        lead: 'Mais um **-age** masculino, de **emballer**.',
        blocks: [
          block('De presente', 'A pergunta na loja.', [
            ["c'est pour offrir ? un **paquet** cadeau ?", 'é para presente? quer um embrulho?'],
          ]),
        ],
      },
    }),
    s('remise', 'noun', {
      definition: 'réduction de prix ; aussi, fait de donner',
      definitionPt: 'redução de preço; também, ato de entregar',
      translationPt: 'desconto, entrega', english: 'discount', gender: 'f', topics: ['money'],
      examples: [
        x('Dix pour cent de ____ si tu souris.', 'remise', 'Dez por cento de desconto se você sorrir.'),
        x('La ____ des prix commence à midi.', 'remise', 'A entrega dos prêmios começa ao meio-dia.'),
        x('Il demande des ____ même à la poste.', 'remises', 'Ele pede desconto até no correio.'),
      ],
      explanation: {
        lead: 'Do verbo **remettre**, entregar. **La remise** também é o galpão do jardim.',
        blocks: [
          block('Entregar', 'O verbo.', [
            ['**remettre** les clés', 'entregar as chaves'],
          ]),
        ],
      },
    }),
    s('rabais', 'noun', {
      definition: 'baisse du prix demandé',
      definitionPt: 'baixa do preço pedido',
      translationPt: 'abatimento, desconto', english: 'price cut', gender: 'm', topics: ['money'],
      examples: [
        x('Un petit ____ pour un étudiant ?', 'rabais', 'Um descontinho para estudante?'),
        x("J'ai eu un ____ à cause d'une rayure.", 'rabais', 'Consegui um abatimento por causa de um arranhão.', 'pc'),
        x('Des ____ de folie avant la pluie.', 'rabais', 'Descontos malucos antes da chuva.'),
      ],
      explanation: {
        lead: '**Au rabais**: barato e de má qualidade.',
        blocks: [
          block('Má fama', 'Quando é ruim mesmo.', [
            ['un acteur au **rabais**', 'um ator de quinta categoria'],
          ]),
        ],
      },
    }),
    s('marchandage', 'noun', {
      definition: 'discussion pour payer moins',
      definitionPt: 'conversa para pagar menos',
      translationPt: 'pechincha', english: 'haggling', gender: 'm', topics: ['money', 'communication'],
      examples: [
        x('Le ____ est un art, et un sport.', 'marchandage', 'A pechincha é uma arte, e um esporte.'),
        x('Après un long ____, ils boivent un café.', 'marchandage', 'Depois de uma longa pechincha, eles tomam um café.'),
        x("Ces ____ durent jusqu'à midi.", 'marchandages', 'Essas pechinchas duram até o meio-dia.'),
      ],
      explanation: {
        lead: 'O verbo **marchander** você já usou no Marrocos.',
        blocks: [
          block('O verbo', 'Com um sorriso.', [
            ['on peut **marchander** ?', 'dá para pechinchar?'],
          ]),
        ],
      },
    }),
    s('négociable', 'adjective', {
      definition: 'dont on peut discuter le prix',
      definitionPt: 'cujo preço se pode discutir',
      translationPt: 'negociável', english: 'negotiable', topics: ['money', 'descriptions'],
      examples: [
        x('Le prix est ____, mon humeur non.', 'négociable', 'O preço é negociável, o meu humor não.'),
        x("Rien n'est ____ avant mon café.", 'négociable', 'Nada é negociável antes do meu café.'),
        x("Des conditions ____, dit l'annonce.", 'négociables', 'Condições negociáveis, diz o anúncio.'),
      ],
      explanation: {
        lead: '**-able**, "-ável", como em **rentable** e **imbattable**.',
        blocks: [
          block('-able', 'A mesma fábrica.', [
            ['aim**able**, lav**able**', 'amável, lavável'],
          ]),
        ],
      },
    }),
    s('jumelé', 'adjective', {
      definition: 'lié à un autre du même genre, par deux',
      definitionPt: 'ligado a outro do mesmo tipo, aos pares',
      translationPt: 'geminado, emparelhado', english: 'twinned', topics: ['descriptions', 'places'],
      examples: [
        x('Deux lits ____ pour un couple fâché.', 'jumelés', 'Duas camas juntas para um casal brigado.'),
        x('Lille est ____ avec Cologne.', 'jumelée', 'Lille é cidade-irmã de Colônia.'),
        x('Des maisons ____ au bord du canal.', 'jumelées', 'Casas geminadas à beira do canal.'),
      ],
      explanation: {
        lead: 'De **jumeau**, gêmeo. **Jumelles**: gêmeas... ou binóculo!',
        blocks: [
          block('Gêmeas ou binóculo', 'O contexto decide.', [
            ['des **jumelles**', 'gêmeas; um binóculo'],
          ]),
        ],
      },
    }),
    s('serrure', 'noun', {
      definition: "partie de la porte où l'on met la clé",
      definitionPt: 'parte da porta onde se põe a chave',
      translationPt: 'fechadura', english: 'lock', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ est belle, la clé est perdue.', 'serrure', 'A fechadura é bonita, a chave está perdida.'),
        x('Il regarde par le trou de la ____ !', 'serrure', 'Ele espia pelo buraco da fechadura!'),
        x('Changer trois ____ après un divorce.', 'serrures', 'Trocar três fechaduras depois de um divórcio.'),
      ],
      explanation: {
        lead: 'O profissional é **le serrurier**. Ele cobra caro à meia-noite.',
        blocks: [
          block('O profissional', 'Você trancou a chave dentro?', [
            ['appeler un **serrurier**', 'chamar um chaveiro'],
          ]),
        ],
      },
    }),
    s('dépareillé', 'adjective', {
      definition: "qui n'a plus son double ou son ensemble",
      definitionPt: 'que não tem mais o seu par ou conjunto',
      translationPt: 'descasado, sem par', english: 'mismatched', topics: ['descriptions'],
      examples: [
        x("Six verres ____, c'est charmant.", 'dépareillés', 'Seis copos descasados, é um charme.'),
        x('Mes chaussettes sont toutes ____.', 'dépareillées', 'As minhas meias estão todas sem par.'),
        x("Un gant ____ cherche l'amour.", 'dépareillé', 'Uma luva sem par procura amor.'),
      ],
      explanation: {
        lead: 'Dentro está **pareil**, igual: **dé** + **pareil**.',
        blocks: [
          block('Igual', 'O adjetivo de sempre.', [
            ["c'est **pareil** !", 'é igual!'],
          ]),
        ],
      },
    }),
    s('défaut', 'noun', {
      definition: "ce qui n'est pas parfait",
      definitionPt: 'o que não é perfeito',
      translationPt: 'defeito', english: 'flaw', gender: 'm', topics: ['descriptions', 'people'],
      antonym: ['qualité', 'qualidade'],
      examples: [
        x('Il y a un ____, là, sous la patte.', 'défaut', 'Há um defeito, aqui, embaixo do pé.'),
        x("Son seul ____, c'est le prix.", 'défaut', 'O único defeito é o preço.'),
        x("J'aime même tes ____.", 'défauts', 'Gosto até dos seus defeitos.'),
      ],
      explanation: {
        lead: '**Par défaut**: padrão, o que já vem escolhido no computador.',
        blocks: [
          block('No computador', 'O que ninguém muda.', [
            ['le choix par **défaut**', 'a opção padrão'],
          ]),
        ],
      },
    }),
    s('pièce', 'noun', {
      definition: "partie d'un logement ; aussi, monnaie ou œuvre de théâtre",
      definitionPt: 'parte de uma moradia; também, moeda ou obra de teatro',
      translationPt: 'cômodo, moeda, peça', english: 'room, coin, play', gender: 'f', topics: ['home', 'money'],
      examples: [
        x('Un appartement de trois ____.', 'pièces', 'Um apartamento de três cômodos.'),
        x('Une ____ de deux euros a roulé sous le meuble.', 'pièce', 'Uma moeda de dois euros rolou para debaixo do móvel.', 'pc'),
        x('On joue une ____ de Molière.', 'pièce', 'Estão apresentando uma peça de Molière.'),
      ],
      explanation: {
        lead: 'Cômodo, moeda, peça de teatro, peça de carro: tudo **pièce**.',
        blocks: [
          block('Anúncio de aluguel', 'Sem contar cozinha e banheiro.', [
            ['un deux-**pièces**', 'um apê de sala e quarto (ou um biquíni!)'],
          ]),
        ],
      },
    }),
    s('lot', 'noun', {
      definition: "groupe d'objets vendus ensemble ; aussi, prix gagné",
      definitionPt: 'grupo de objetos vendidos juntos; também, prêmio ganho',
      translationPt: 'lote, prêmio', english: 'batch, prize', gender: 'm', topics: ['money'],
      examples: [
        x('Je vends le ____ ou rien.', 'lot', 'Vendo o lote ou nada.'),
        x('Il a gagné le gros ____ !', 'lot', 'Ele ganhou o prêmio máximo!', 'pc'),
        x('Deux ____ de casseroles sans couvercles.', 'lots', 'Dois lotes de panelas sem tampas.'),
      ],
      explanation: {
        lead: 'De lote vem **loterie**. O maior prêmio: **le gros lot**.',
        blocks: [
          block('O maior', 'Sonhe.', [
            ['gagner le gros **lot**', 'ganhar a sorte grande'],
          ]),
        ],
      },
    }),
    s('ustensile', 'noun', {
      definition: 'objet utile, surtout dans la cuisine',
      definitionPt: 'objeto útil, sobretudo na cozinha',
      translationPt: 'utensílio', english: 'utensil', gender: 'm', topics: ['home', 'food'],
      examples: [
        x('Un ____ mystérieux : ça sert à quoi ?', 'ustensile', 'Um utensílio misterioso: para que serve isto?'),
        x('Les ____ pendent au mur.', 'ustensiles', 'Os utensílios estão pendurados na parede.'),
        x('Cet ____ coupe, râpe et chante.', 'ustensile', 'Este utensílio corta, rala e canta.'),
      ],
      explanation: {
        lead: 'Um "s" que se ouve: "üs-tã-ssil". Cuidado: começa com "us", não "ut".',
        blocks: [
          block('A pergunta', 'Para qualquer coisa da feira.', [
            ['ça **sert** à quoi ?', 'para que serve isto?'],
          ]),
        ],
      },
    }),
    s('taper', 'verb', {
      definition: 'frapper ; aussi, écrire sur un clavier',
      definitionPt: 'bater; também, escrever num teclado',
      translationPt: 'bater, digitar', english: 'to hit, to type', topics: ['actions'],
      examples: [
        x('____ dessus, la télé va marcher.', 'Tape', 'Bata nela, a TV vai funcionar.', 'i'),
        x('Il a ____ « armoire » et reçu un éléphant.', 'tapé', 'Ele digitou "guarda-roupa" e recebeu um elefante.', 'pc'),
        x('Elle ____ avec deux doigts.', 'tape', 'Ela digita com dois dedos.'),
      ],
      explanation: {
        lead: '**Se taper** alguma coisa: aguentar, ou devorar. **Ça tape !**: o sol está de rachar.',
        blocks: [
          block('Sol forte', 'No meio da feira.', [
            ["ça **tape** aujourd'hui !", 'o sol está de rachar hoje!'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Faire une bonne affaire', {
      definition: 'acheter quelque chose à un très bon prix',
      definitionPt: 'A jaqueta de couro custou menos que o café.',
      translationPt: 'fazer um bom negócio', english: 'To get a good deal', topics: ['money'],
      example: { text: 'À cinq heures du matin, on peut faire une bonne ____.', answer: 'affaire', wrong: ['affaires', 'faire', 'affiche'], pt: 'Às cinco da manhã, dá para fazer um bom negócio.' },
      explanation: {
        lead: 'Na feira, os dois lados acham que fizeram.',
        blocks: [
          block('No plural', 'São as suas coisas.', [
            ['ramasse tes **affaires** !', 'recolha as suas coisas!'],
          ]),
        ],
      },
    }),
    p('Vendre comme des petits pains', {
      definition: 'se vendre très vite et en grand nombre',
      definitionPt: 'Às nove horas, não sobrava nenhuma.',
      translationPt: 'vender feito pão quente', english: 'To sell like hot cakes', topics: ['money'],
      example: { text: 'Des lampes girafes ? On va les vendre comme des petits ____.', answer: 'pains', wrong: ['pins', 'bains', 'peints'], pt: 'Abajures de girafa? Vão vender feito pão quente.' },
      explanation: {
        lead: 'Pãezinhos lá, pão quente aqui, bolo quente em inglês.',
        blocks: [
          block('Pão ou pinheiro', 'O som é igual.', [
            ['des petits **pains** au lait', 'pãezinhos de leite'],
          ]),
        ],
      },
    }),
    p('Acheter les yeux fermés', {
      definition: 'avec une confiance totale, sans regarder',
      definitionPt: 'O vendedor é seu irmão. Mesmo assim, olhe embaixo.',
      translationPt: 'comprar de olhos fechados', english: "To buy with one's eyes closed", topics: ['money'],
      example: { text: 'Chez Ginette, tu peux acheter les yeux ____. Ou presque.', answer: 'fermés', wrong: ['fermer', 'fermes', 'formés'], pt: 'Na Ginette, você pode comprar de olhos fechados. Ou quase.' },
      explanation: {
        lead: 'Igual a nós. O gato no saco vem depois.',
        blocks: [
          block('Dormir', 'Tranquilo.', [
            ['je le ferais les yeux **fermés**', 'eu faria de olhos fechados'],
          ]),
        ],
      },
    }),
    p('Acheter chat en poche', {
      definition: "payer sans avoir vu ce qu'on achète",
      definitionPt: 'A caixa está fechada, e o vendedor não deixa abrir.',
      translationPt: 'comprar gato por lebre', english: 'To buy a pig in a poke', topics: ['money', 'animals'],
      example: { text: 'Ouvre ce carton, je ne veux pas acheter ____ en poche.', answer: 'chat', wrong: ['chats', 'chaud', 'champ'], pt: 'Abra essa caixa, não quero comprar gato por lebre.' },
      explanation: {
        lead: 'Lá o gato vinha num saco (**poche**, antigo). Aqui, ele se fazia de lebre.',
        blocks: [
          block('Bolso', 'Hoje, **poche** é isto.', [
            ['les mains dans les **poches**', 'as mãos nos bolsos'],
          ]),
        ],
      },
    }),
    p('Ne pas valoir un clou', {
      definition: "n'avoir aucune valeur",
      definitionPt: 'O avaliador vira o vaso, suspira e devolve.',
      translationPt: 'não valer um tostão furado', english: 'To be worthless', topics: ['money'],
      example: { text: 'Ton tableau ? Il ne doit pas valoir un ____.', answer: 'clou', wrong: ['clous', 'cou', 'trou'], pt: 'O seu quadro? Não deve valer um tostão furado.' },
      explanation: {
        lead: 'Um prego: o objeto mais barato da loja.',
        blocks: [
          block('Prego', 'De verdade.', [
            ['planter un **clou**', 'pregar um prego'],
          ]),
        ],
      },
    }),
    p('Avoir un œil de lynx', {
      definition: 'voir les plus petits détails',
      definitionPt: 'De longe, ela viu a assinatura embaixo da poeira.',
      translationPt: 'ter olho de águia', english: 'To be eagle-eyed', topics: ['descriptions'],
      example: { text: 'Pour chiner, il faut avoir un œil de ____.', answer: 'lynx', wrong: ['loup', 'lys', 'larynx'], pt: 'Para garimpar, é preciso ter olho de águia.' },
      explanation: {
        lead: 'Lince lá, águia aqui: o olho é bom em todo lugar.',
        blocks: [
          block('Som', '"Lẽks".', [
            ['le **lynx** des montagnes', 'o lince das montanhas'],
          ]),
        ],
      },
    }),
    p('Mettre au rancart', {
      definition: 'jeter ou oublier une chose inutile',
      definitionPt: 'O projetor de slides foi para o porão, para sempre.',
      translationPt: 'aposentar, encostar', english: 'To scrap', topics: ['home'],
      example: { text: 'On allait mettre cette radio au ____, et elle marche !', answer: 'rancart', wrong: ['rancard', 'rempart', 'regard'], pt: 'A gente ia aposentar este rádio, e ele funciona!' },
      explanation: {
        lead: 'Com "d", **un rancard** é um encontro, na gíria. O som é igual!',
        blocks: [
          block('Encontro', 'Com "d" e perfume.', [
            ["j'ai un **rancard** ce soir", 'tenho um encontro hoje à noite'],
          ]),
        ],
      },
    }),
    p('Faire du neuf avec du vieux', {
      definition: 'transformer de vieilles choses en choses modernes',
      definitionPt: 'A porta virou mesa, e a banheira, sofá.',
      translationPt: 'dar vida nova a coisa velha', english: 'To make something new out of something old', topics: ['home'],
      example: { text: "Une échelle, deux planches : j'adore faire du ____ avec du vieux.", answer: 'neuf', wrong: ['neufs', 'nœud', 'neige'], pt: 'Uma escada, duas tábuas: adoro dar vida nova a coisa velha.' },
      explanation: {
        lead: '**Neuf** é novo de fábrica... e também nove!',
        blocks: [
          block('Novo', 'De fábrica ou só diferente.', [
            ['une voiture **neuve**, une **nouvelle** voiture', 'um carro zero, um outro carro'],
          ]),
        ],
      },
    }),
    p('Tirer le diable par la queue', {
      definition: "avoir du mal à vivre avec peu d'argent",
      definitionPt: 'Dia vinte: macarrão. Dia vinte e um: macarrão.',
      translationPt: 'viver na pindaíba', english: 'To live hand to mouth', topics: ['money'],
      example: { text: "À vingt ans, on aime l'art et on sait tirer le diable par la ____.", answer: 'queue', wrong: ['queues', 'cou', 'peau'], pt: 'Aos vinte anos, a gente ama a arte e sabe viver na pindaíba.' },
      explanation: {
        lead: 'Tão pobre que se puxa até o rabo do diabo.',
        blocks: [
          block('Rabo ou fila', 'A mesma palavra.', [
            ['faire la **queue**', 'fazer fila'],
          ]),
        ],
      },
    }),
    p("Une vraie caverne d'Ali Baba", {
      definition: "un lieu plein d'objets surprenants",
      definitionPt: 'Um chifre, três xícaras, uma cabeça de boneca, um trombone.',
      translationPt: 'uma verdadeira caverna do Ali Babá', english: 'A real treasure trove', topics: ['home'],
      example: { text: "Son garage ? Une vraie ____ d'Ali Baba !", answer: 'caverne', wrong: ['cavernes', 'caserne', 'taverne'], pt: 'A garagem dela? Uma verdadeira caverna do Ali Babá!' },
      explanation: {
        lead: 'Sem quarenta ladrões. Quer dizer, na feira, nunca se sabe.',
        blocks: [
          block('Senha', 'Diga alto.', [
            ['sésame, **ouvre**-toi !', 'abre-te, sésamo!'],
          ]),
        ],
      },
    }),
    p('Trouver chaussure à son pied', {
      definition: 'rencontrer la personne ou la chose idéale',
      definitionPt: 'Setenta anos procurando, e era a vizinha de barraca.',
      translationPt: 'achar a tampa da panela', english: "To find one's perfect match", topics: ['people'],
      example: { text: 'À la braderie, on peut trouver ____ à son pied.', answer: 'chaussure', wrong: ['chaussures', 'chaussette', 'chasseur'], pt: 'No feirão, dá para achar a tampa da sua panela.' },
      explanation: {
        lead: 'Nós procuramos a tampa; eles, o sapato do tamanho certo.',
        blocks: [
          block('No pé', 'O número.', [
            ['quelle **pointure** ?', 'que número você calça?'],
          ]),
        ],
      },
    }),
    p("C'est du vol !", {
      definition: 'le prix est beaucoup trop haut',
      definitionPt: 'Oitenta euros por uma xícara sem asa.',
      translationPt: 'é um roubo!', english: "It's daylight robbery!", topics: ['money'],
      example: { text: "Quatre-vingts euros ? Mais c'est du ____, Ginette !", answer: 'vol', wrong: ['vols', 'voile', 'col'], pt: 'Oitenta euros? Mas isso é um roubo, Ginette!' },
      explanation: {
        lead: '**Vol** é roubo e voo: num aeroporto, os dois combinam.',
        blocks: [
          block('Voo', 'Com horário.', [
            ['le **vol** de dix heures', 'o voo das dez'],
          ]),
        ],
      },
    }),
    p('Dernière chance', {
      definition: "il n'y aura pas d'autre occasion",
      definitionPt: 'Ela já está fechando a caixa.',
      translationPt: 'última chance', english: 'Last chance', topics: ['time', 'money'],
      example: { text: 'Dix euros, ____ chance, après je remballe !', answer: 'dernière', wrong: ['dernier', 'derrière', 'première'], pt: 'Dez euros, última chance, depois eu guardo tudo!' },
      explanation: {
        lead: 'Todo vendedor diz isso doze vezes por dia.',
        blocks: [
          block('Falso amigo', '**Chance** sozinha é sorte!', [
            ['bonne **chance** !', 'boa sorte!'],
          ]),
        ],
      },
    }),
    p("Avoir l'embarras du choix", {
      definition: 'avoir trop de possibilités',
      definitionPt: 'Quinhentos abajures, e só uma parede.',
      translationPt: 'ter opções até demais', english: 'To be spoiled for choice', topics: ['money'],
      example: { text: "Cent stands de moules-frites : on a l'embarras du ____.", answer: 'choix', wrong: ['chois', 'choc', 'doigt'], pt: 'Cem barracas de mexilhão com fritas: tem opção até demais.' },
      explanation: {
        lead: 'Durante a feira, os restaurantes fazem montanhas de conchas na calçada!',
        blocks: [
          block('Escolha', 'O verbo.', [
            ['**choisis** vite !', 'escolha logo!'],
          ]),
        ],
      },
    }),
    p('Sens dessus dessous', {
      definition: 'dans un désordre total',
      definitionPt: 'Gavetas abertas, roupa no lustre, gato no forno.',
      translationPt: 'de pernas para o ar', english: 'Upside down', topics: ['home'],
      example: { text: 'Après la vente, la maison est ____ dessus dessous.', answer: 'sens', wrong: ['cent', 'sans', 'sang'], pt: 'Depois da venda, a casa fica de pernas para o ar.' },
      explanation: {
        lead: 'Diz-se "sã dö-ssü dö-ssu": treine três vezes sem rir.',
        blocks: [
          block('Em cima, embaixo', 'A diferença é o "u".', [
            ['au-**dessus**, au-**dessous**', 'em cima, embaixo'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('lille-lampe', 'La lampe girafe', {
      cefr: 'B2',
      summaryPt: 'Na feira: uma pechincha, um defeito e uma surpresa',
      topics: ['money', 'home'],
      dialogue: {
        scene: "Tu vois une lampe en forme de girafe. Le brocanteur a vu que tu l'as vue.",
        scenePt: 'Você vê um abajur em forma de girafa. O vendedor viu que você viu.',
        partner: { name: 'Lucien, brocanteur', icon: '🦒' },
        turns: [
          { speaker: 'them', text: "Ah, vous avez l'œil ! Une pièce unique.", pt: 'Ah, você tem bom olho! Uma peça única.' },
          { speaker: 'you', text: 'Quelle ____ : une lampe girafe ! Euh... elle est affreuse, bien sûr.', answer: 'trouvaille', wrong: ['trouvailles', 'travail', 'traite'], pt: 'Que achado: um abajur de girafa! É... é horrorosa, claro.' },
          { speaker: 'them', text: "Trop tard, j'ai vu votre sourire. Quatre-vingts euros.", pt: 'Tarde demais, eu vi o seu sorriso. Oitenta euros.' },
          { speaker: 'you', text: 'Quatre-vingts ? Il lui manque une oreille !', pt: 'Oitenta? Falta uma orelha nela!', wrong: ['Quatre-vingt ? Il lui manques une oreille !', 'Quatre-vingts ? Elle lui manque une oreille !', 'Quatre-vingts ? Il la manque une oreille !'] },
          { speaker: 'them', text: "L'oreille est dans le tiroir. Quelque part.", pt: 'A orelha está na gaveta. Em algum lugar.' },
          { speaker: 'you', text: "J'ai eu un ____ à cause d'une rayure. Alors, pour une oreille ?", answer: 'rabais', wrong: ['rafale', 'rail', 'radio'], pt: 'Consegui um abatimento por causa de um arranhão. Então, e por uma orelha?' },
          { speaker: 'them', text: 'Soixante. Et je pleure.', pt: 'Sessenta. E estou chorando.' },
          { speaker: 'you', text: "Est-ce qu'elle s'allume, au moins ?", pt: 'Ela pelo menos acende?', wrong: ["Est-ce que s'allume elle, au moins ?", "Est-ce qu'elle s'allumes, au moins ?", "Est-ce qu'elle s'allumer, au moins ?"] },
          { speaker: 'them', text: 'Tapez deux fois sur la tête. Voilà ! La lumière !', pt: 'Dê duas batidinhas na cabeça. Pronto! Luz!' },
          { speaker: 'you', text: "Son seul ____, c'est le prix. Trente euros.", answer: 'défaut', wrong: ['défauts', 'défaite', 'début'], pt: 'O único defeito é o preço. Trinta euros.' },
          { speaker: 'them', text: 'Trente ! Ma femme va me quitter pour cette somme.', pt: 'Trinta! Minha mulher vai me deixar por essa quantia.' },
          { speaker: 'you', text: 'Quarante, et je vous débarrasse de ce carton.', pt: 'Quarenta, e eu livro o senhor desta caixa.', wrong: ['Quarante, et je vous débarrasses de ce carton.', 'Quarante, et je débarrasse vous de ce carton.', 'Quarante, et je vous débarrasse du ce carton.'] },
          { speaker: 'them', text: "Marché conclu ! Vous ne demandez pas ce qu'il y a dedans ?", pt: 'Negócio fechado! Não vai perguntar o que tem dentro?' },
          { speaker: 'you', text: 'Ouvre ce carton, je ne veux pas acheter ____ en poche.', answer: 'chat', wrong: ['chats', 'chaud', 'champ'], pt: 'Abra essa caixa, não quero comprar gato por lebre.' },
          { speaker: 'them', text: 'Trop drôle ! Regardez : sept girafes. La famille.', pt: 'Que engraçado! Olhe: sete girafas. A família.' },
          { speaker: 'you', text: 'Sept ?! Un cadeau ____ : un ours de deux mètres.', answer: 'encombrant', wrong: ['encombrante', 'encombrants', 'endurant'], pt: 'Sete?! Um presente que atrapalha: um urso de dois metros.' },
          { speaker: 'them', text: "Démontez les pattes, elles s'enlèvent. Enfin, une fois sur deux.", pt: 'Desmonte as patas, elas saem. Quer dizer, metade das vezes.' },
          { speaker: 'you', text: "Des verres ____, des cœurs aussi. J'ai l'habitude, avec mon minibus.", answer: 'cassés', wrong: ['cassé', 'cassée', 'cause'], pt: 'Copos quebrados, corações também. Estou acostumado, com o meu micro-ônibus.' },
          { speaker: 'them', text: "L'ours est vendu, désolé. Bonne route !", pt: 'O urso já foi vendido, desculpe. Boa viagem!' },
          { speaker: 'you', text: 'Mon minibus va devenir un zoo...', pt: 'O meu micro-ônibus vai virar um zoológico...', wrong: ['Mon minibus va devenu un zoo...', 'Mon minibus vas devenir un zoo...', 'Ma minibus va devenir un zoo...'] },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Ginette pense qu'il ne faut jamais rien jeter. Toi, tu défends une vie avec moins de choses.",
      scenePt: 'Ginette acha que nunca se deve jogar nada fora. Você defende uma vida com menos coisas.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Assieds-toi ! Pas là, c'est vendu. Là non plus. Bon, reste debout.", pt: 'Sente-se! Aí não, foi vendido. Aí também não. Bom, fique de pé.' },
        { speaker: 'you', text: 'Ginette, ça sert à quoi, tout ça ?', pt: 'Ginette, para que serve tudo isso?', wrong: ['Ginette, ça sers à quoi, tout ça ?', 'Ginette, ça sert à que, tout ça ?', 'Ginette, ça sert de quoi, toute ça ?'] },
        { speaker: 'them', text: "À rien aujourd'hui. Mais demain ? On ne sait jamais !", pt: 'Hoje, para nada. Mas e amanhã? Nunca se sabe!' },
        { speaker: 'you', text: "Pourquoi ____ des lampes sans ampoule ? C'est du bon sens, ça ?", answer: 'entasser', wrong: ['entassez', 'entassions', 'entassent'], pt: 'Por que amontoar abajures sem lâmpada? Isso é bom senso?' },
        { speaker: 'them', text: "L'ampoule viendra ! Tout arrive, à la braderie.", pt: 'A lâmpada vai aparecer! Tudo aparece no feirão.' },
        { speaker: 'you', text: 'Moi, je vis dans un minibus, avec vingt objets.', pt: 'Eu vivo num micro-ônibus, com vinte objetos.', wrong: ['Moi, je vis dans un minibus, avec vingts objets.', 'Moi, je vit dans un minibus, avec vingt objets.', 'Moi, je vis dans une minibus, avec vingt objet.'] },
        { speaker: 'them', text: "Vingt ! Mon pauvre. Moi, j'ai vingt parapluies.", pt: 'Vinte! Coitado. Eu tenho vinte guarda-chuvas.' },
        { speaker: 'you', text: "Et combien de mains ? Comment se ____ d'un piano ?", answer: 'débarrasser', wrong: ['débarrassez', 'débarrassions', 'débarrassent'], pt: 'E quantas mãos? Como se livrar de um piano?' },
        { speaker: 'them', text: 'Touche pas au piano ! Il a une histoire.', pt: 'Não toque no piano! Ele tem uma história.' },
        { speaker: 'you', text: "Justement, raconte-la. L'histoire ne prend pas de place.", pt: 'Pois então, conte. A história não ocupa espaço.', wrong: ["Justement, raconte-lui. L'histoire ne prend pas de place.", "Justement, racontes-la. L'histoire ne prend pas de place.", "Justement, raconte-la. L'histoire ne prends pas de la place."] },
        { speaker: 'them', text: 'Bon. Un soldat y a joué, pour ma mère, en 1944.', pt: 'Bom. Um soldado tocou nele, para a minha mãe, em 1944.' },
        { speaker: 'you', text: "Sa maison est pleine de ____. Mais ça, c'est un trésor.", answer: 'bibelots', wrong: ['bibelot', 'billets', 'bières'], pt: 'A casa dela é cheia de bibelôs. Mas isso é um tesouro.' },
        { speaker: 'them', text: "Ma maison ? Tu y es allé ? Bon, tu n'as pas tort.", pt: 'A minha casa? Você já foi lá? Bom, você não está errado.' },
        { speaker: 'you', text: 'Garde le piano, et vends les parapluies !', pt: 'Fique com o piano, e venda os guarda-chuvas!', wrong: ['Garde le piano, et vend les parapluies !', 'Gardes le piano, et vends les parapluies !', 'Garde la piano, et vends les parapluies !'] },
        { speaker: 'them', text: 'Il pleut trois cents jours par an, ici...', pt: 'Aqui chove trezentos dias por ano...' },
        { speaker: 'you', text: 'Des lampes girafes ? On va les vendre comme des petits ____.', answer: 'pains', wrong: ['pins', 'bains', 'peints'], pt: 'Abajures de girafa? Vão vender feito pão quente.' },
        { speaker: 'them', text: 'Des lampes ? Je parle de parapluies ! Mais tu as raison...', pt: 'Abajures? Estou falando de guarda-chuvas! Mas você tem razão...' },
        { speaker: 'you', text: "Une échelle, deux planches : j'adore faire du ____ avec du vieux.", answer: 'neuf', wrong: ['neufs', 'nœud', 'neige'], pt: 'Uma escada, duas tábuas: adoro dar vida nova a coisa velha.' },
        { speaker: 'them', text: 'Avec les parapluies cassés ? Un abri pour mes clients ! Génial !', pt: 'Com os guarda-chuvas quebrados? Um abrigo para os meus clientes! Genial!' },
        { speaker: 'you', text: "Tu vois ? Moins de choses, plus d'idées.", pt: 'Está vendo? Menos coisas, mais ideias.', wrong: ['Tu vois ? Moins des choses, plus des idées.', "Tu voit ? Moins de choses, plus d'idées.", 'Tu vois ? Moins que choses, plus que idées.'] },
        { speaker: 'them', text: "D'accord. Je jette une chose par jour. Demain : toi, à midi.", pt: 'Está bem. Vou jogar uma coisa fora por dia. Amanhã: você, ao meio-dia.' },
      ],
    },
    {
      scene: "Un client accuse Ginette d'avoir vendu un faux vase ancien. Tu dois calmer tout le monde et trouver une solution.",
      scenePt: 'Um cliente acusa Ginette de ter vendido um vaso antigo falso. Você precisa acalmar todo mundo e achar uma solução.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Il crie que mon vase est faux ! Moi, Ginette, quarante ans de trottoir !', pt: 'Ele está gritando que o meu vaso é falso! Eu, Ginette, quarenta anos de calçada!' },
        { speaker: 'you', text: "Monsieur, qu'est-ce qui vous fait dire ça ?", pt: 'Senhor, o que o faz dizer isso?', wrong: ["Monsieur, qu'est-ce que vous fait dire ça ?", "Monsieur, qu'est-ce qui vous faites dire ça ?", 'Monsieur, quoi est-ce qui vous fait dire ça ?'] },
        { speaker: 'them', text: 'Il montre une étiquette sous le vase : « lavable en machine ».', pt: 'Ele mostra uma etiqueta embaixo do vaso: "pode ir à lava-louças".' },
        { speaker: 'you', text: "Ce ____ est affreux, je le prends. Pardon, ce n'est pas le moment.", answer: 'vase', wrong: ['vases', 'valise', 'vague'], pt: 'Este vaso é horroroso, vou levar. Desculpe, não é hora disso.' },
        { speaker: 'them', text: 'Affreux ? Toi, tu es avec lui ou avec moi ?', pt: 'Horroroso? Você está com ele ou comigo?' },
        { speaker: 'you', text: 'Avec la vérité. Tu savais, Ginette ?', pt: 'Com a verdade. Você sabia, Ginette?', wrong: ['Avec la vérité. Tu savait, Ginette ?', 'Avec la vérité. Tu connaissais ça savoir, Ginette ?', 'Avec le vérité. Tu savais, Ginette ?'] },
        { speaker: 'them', text: "Euh... j'avais un petit doute. Un tout petit.", pt: 'É... eu tinha uma duvidazinha. Bem pequenininha.' },
        { speaker: 'you', text: 'Acheter une ____ est interdit. Tu risques une amende !', answer: 'contrefaçon', wrong: ['contrefaçons', 'contrebande', 'construction'], pt: 'Comprar uma falsificação é proibido. Você pode levar uma multa!' },
        { speaker: 'them', text: 'Une amende ?! Je lui rends son argent. Enfin... la moitié.', pt: 'Uma multa?! Devolvo o dinheiro dele. Quer dizer... a metade.' },
        { speaker: 'you', text: "Tout l'argent, et une remise sur autre chose.", pt: 'O dinheiro todo, e um desconto em outra coisa.', wrong: ["Toute l'argent, et une remise sur autre chose.", "Tout l'argent, et un remise sur autre chose.", "Tout l'argent, et une remise sur autres choses là."] },
        { speaker: 'them', text: "Une remise ! Tu veux ma mort. Il regarde l'horloge, là...", pt: 'Um desconto! Você quer me matar. Ele está olhando o relógio, ali...' },
        { speaker: 'you', text: 'Cette ____ a toujours dix minutes de retard. Mais elle est vraie, elle !', answer: 'horloge', wrong: ['horloges', 'horloger', 'horaire'], pt: 'Este relógio está sempre dez minutos atrasado. Mas ele é de verdade!' },
        { speaker: 'them', text: 'Ça oui ! Elle était à ma grand-mère.', pt: 'Isso sim! Era da minha avó.' },
        { speaker: 'you', text: 'Monsieur, regardez : regarde cette ____, cent ans de mains !', answer: 'patine', wrong: ['patines', 'patin', 'patience'], pt: 'Senhor, olhe: olhe esta pátina, cem anos de mãos!' },
        { speaker: 'them', text: 'Il demande le prix. Il a oublié le vase !', pt: 'Ele perguntou o preço. Esqueceu o vaso!' },
        { speaker: 'you', text: 'Le prix est ____, mon humeur non.', answer: 'négociable', wrong: ['négociables', 'négociation', 'nécessaire'], pt: 'O preço é negociável, o meu humor não.' },
        { speaker: 'them', text: "Eh ! C'est ma réplique, ça ! Il rit, regarde.", pt: 'Ei! Essa fala é minha! Ele está rindo, olhe.' },
        { speaker: 'you', text: 'Dix pour cent de ____ si tu souris. Et le vase en cadeau !', answer: 'remise', wrong: ['remises', 'reine', 'remède'], pt: 'Dez por cento de desconto se você sorrir. E o vaso de presente!' },
        { speaker: 'them', text: 'Il le prend ! Pour sa belle-mère.', pt: 'Ele aceitou! Para a sogra dele.' },
        { speaker: 'you', text: 'À cinq heures du matin, on peut faire une bonne ____.', answer: 'affaire', wrong: ['affaires', 'faire', 'affiche'], pt: 'Às cinco da manhã, dá para fazer um bom negócio.' },
        { speaker: 'them', text: "Il est midi, mais je t'accorde celle-là. Un café ?", pt: 'É meio-dia, mas essa eu lhe dou. Um café?' },
        { speaker: 'you', text: 'Avec plaisir. Et enlève les étiquettes, la prochaine fois !', pt: 'Com prazer. E tire as etiquetas da próxima vez!', wrong: ['Avec plaisir. Et enlèves les étiquettes, la prochaine fois !', 'Avec plaisir. Et enlève les étiquettes, le prochain fois !', 'Avec plaisir. Et enlever les étiquettes, la prochaine fois !'] },
        { speaker: 'them', text: 'Quelles étiquettes ? Je suis une femme honnête. Depuis midi.', pt: 'Que etiquetas? Eu sou uma mulher honesta. Desde o meio-dia.' },
      ],
    },
  ],
}
