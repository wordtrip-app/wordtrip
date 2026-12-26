import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 69: Carcassonne. The walled city: knights, sieges and the Middle Ages.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:19'].boss

export const phase69: Phase = {
  id: 'fr:b2:19',
  number: 69,
  cefr: 'B2',
  city: 'Carcassonne',
  region: 'França',
  arrival: 'Cinquenta e duas torres aparecem na curva, e o micro-ônibus se sente um cavalo. Uma dama observa do alto da muralha, com um porco no colo. A ponte só baixa para quem argumenta bem.',
  senses: [
    s('encercler', 'verb', {
      definition: 'se placer tout autour de quelque chose',
      definitionPt: 'colocar-se em volta de alguma coisa',
      translationPt: 'cercar', english: 'to surround', topics: ['actions'],
      examples: [
        x("L'ennemi ____ la ville et demande un café.", 'encercle', 'O inimigo cerca a cidade e pede um café.'),
        x("Des chats m'ont ____ pour une sardine.", 'encerclé', 'Uns gatos me cercaram por causa de uma sardinha.', 'pc'),
        x('____ la bonne réponse en rouge.', 'Encercle', 'Circule a resposta certa em vermelho.', 'i'),
      ],
      explanation: {
        lead: '**En-** + **cercle**: pôr no círculo. Vale para castelo e para prova.',
        blocks: [
          block('O círculo', 'Todos de mãos dadas.', [
            ['former un **cercle**', 'formar um círculo'],
          ]),
        ],
      },
    }),
    s('se rendre', 'verb', {
      definition: 'arrêter de se battre et accepter la défaite ; aussi, aller quelque part',
      definitionPt: 'parar de lutar e aceitar a derrota; também, ir a algum lugar',
      translationPt: 'render-se, dirigir-se', english: 'to surrender, to go to', topics: ['actions'],
      examples: [
        x("On se ____ ! Il n'y a plus de fromage !", 'rend', 'A gente se rende! Acabou o queijo!'),
        x("Elle ne s'est jamais ____, même au Scrabble.", 'rendue', 'Ela nunca se rendeu, nem no Scrabble.', 'pc'),
        x('Il doit se ____ à la mairie avant midi.', 'rendre', 'Ele precisa ir à prefeitura antes do meio-dia.', 'inf'),
      ],
      explanation: {
        lead: 'Também **se rendre compte**, dar-se conta.',
        blocks: [
          block('Dar-se conta', 'Tarde demais.', [
            ['je me **rends** compte', 'eu me dou conta'],
          ]),
        ],
      },
    }),
    s('chevalier', 'noun', {
      definition: 'guerrier à cheval du Moyen Âge',
      definitionPt: 'guerreiro a cavalo da Idade Média',
      translationPt: 'cavaleiro', english: 'knight', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ a peur des souris.', 'chevalier', 'O cavaleiro tem medo de rato.'),
        x("Un ____ sans cheval, c'est un piéton.", 'chevalier', 'Um cavaleiro sem cavalo é um pedestre.'),
        x("Les ____ rangent leurs épées à l'entrée.", 'chevaliers', 'Os cavaleiros guardam as espadas na entrada.'),
      ],
      explanation: {
        lead: 'Quem só monta a cavalo é **un cavalier**, **une cavalière**.',
        blocks: [
          block('Só a cavalo', 'Sem espada.', [
            ['un **cavalier** au galop', 'um cavaleiro a galope'],
          ]),
        ],
      },
    }),
    s('armure', 'noun', {
      definition: 'vêtement de métal pour la guerre',
      definitionPt: 'roupa de metal para a guerra',
      translationPt: 'armadura', english: 'armor', gender: 'f', topics: ['clothes'],
      examples: [
        x('Son ____ grince à chaque pas.', 'armure', 'A armadura dele range a cada passo.'),
        x('Va aux toilettes avant de mettre ton ____ !', 'armure', 'Vá ao banheiro antes de vestir a armadura!', 'i'),
        x('Des ____ vides qui font peur la nuit.', 'armures', 'Armaduras vazias que assustam à noite.'),
      ],
      explanation: {
        lead: 'Falso parente: a armação dos óculos é **la monture**, você viu em Nice.',
        blocks: [
          block('As armas', 'O dentro da palavra.', [
            ['déposer les **armes**', 'depor as armas'],
          ]),
        ],
      },
    }),
    s('arc', 'noun', {
      definition: 'arme qui lance des flèches',
      definitionPt: 'arma que lança flechas',
      translationPt: 'arco', english: 'bow', gender: 'm', topics: ['sports'],
      examples: [
        x("Tends ton ____, vise la pomme, pas l'oncle.", 'arc', 'Estique o arco, mire na maçã, não no tio.', 'i'),
        x('Un ____ en bois, sans une vis.', 'arc', 'Um arco de madeira, sem um parafuso.'),
        x('Les ____ sont prêts, le vent aussi.', 'arcs', 'Os arcos estão prontos, o vento também.'),
      ],
      explanation: {
        lead: 'O "c" se ouve. O do céu: **un arc-en-ciel**, arco-íris.',
        blocks: [
          block('No céu', 'Depois da chuva.', [
            ['un **arc**-en-ciel', 'um arco-íris'],
          ]),
        ],
      },
    }),
    s('flèche', 'noun', {
      definition: 'bâton pointu lancé par un arc ; aussi, signe de direction',
      definitionPt: 'vara pontuda lançada por um arco; também, sinal de direção',
      translationPt: 'flecha, seta', english: 'arrow', gender: 'f', topics: ['sports', 'places'],
      examples: [
        x('La ____ a traversé mon sandwich.', 'flèche', 'A flecha atravessou o meu sanduíche.', 'pc'),
        x("Suivez la ____ jusqu'aux toilettes.", 'flèche', 'Siga a seta até o banheiro.', 'i'),
        x('Une pluie de ____, et un parapluie.', 'flèches', 'Uma chuva de flechas, e um guarda-chuva.'),
      ],
      explanation: {
        lead: 'Também o topo pontudo da igreja: a **flèche** de Notre-Dame.',
        blocks: [
          block('Sarcasmo', '"Não é um gênio."', [
            ["ce n'est pas une **flèche**", 'ele não é nenhum gênio'],
          ]),
        ],
      },
    }),
    s('archer', 'noun', {
      definition: 'personne qui tire des flèches',
      definitionPt: 'pessoa que atira flechas',
      translationPt: 'arqueiro', english: 'archer', gender: 'm', topics: ['sports', 'people'],
      examples: [
        x("L'____ rate la cible et trouve un lapin.", 'archer', 'O arqueiro erra o alvo e acerta um coelho.'),
        x('Une ____ de dix ans gagne le concours.', 'archère', 'Uma arqueira de dez anos ganha o concurso.'),
        x('Les ____ ferment un œil, parfois les deux.', 'archers', 'Os arqueiros fecham um olho, às vezes os dois.'),
      ],
      explanation: {
        lead: "Falso amigo: o goleiro é **le gardien**. O esporte: **le tir à l'arc**.",
        blocks: [
          block('O esporte', 'Olímpico.', [
            ["le **tir** à l'arc", 'o tiro com arco'],
          ]),
        ],
      },
    }),
    s('écuyer', 'noun', {
      definition: 'jeune homme qui aidait un guerrier à cheval',
      definitionPt: 'jovem que ajudava um guerreiro a cavalo',
      translationPt: 'escudeiro', english: 'squire', gender: 'm', topics: ['people', 'work'],
      examples: [
        x("L'____ porte l'armure, les sacs et la honte.", 'écuyer', 'O escudeiro carrega a armadura, as sacolas e a vergonha.'),
        x('Un bon ____ sait où sont les clés.', 'écuyer', 'Um bom escudeiro sabe onde estão as chaves.'),
        x('Deux ____ poussent leur maître sur le cheval.', 'écuyers', 'Dois escudeiros empurram o patrão para cima do cavalo.'),
      ],
      explanation: {
        lead: 'No circo, **une écuyère** faz acrobacias a cavalo.',
        blocks: [
          block('O mais famoso', 'Barriga e bom senso.', [
            ['Sancho **Pança**', 'Sancho Pança'],
          ]),
        ],
      },
    }),
    s('créneau', 'noun', {
      definition: "ouverture en haut d'un rempart ; aussi, moment libre ; aussi, façon de se garer",
      definitionPt: 'abertura no alto de uma muralha; também, horário livre; também, modo de estacionar',
      translationPt: 'ameia, horário, baliza', english: 'battlement, slot', gender: 'm', topics: ['home', 'time', 'transport'],
      examples: [
        x('Il regarde par le ____ : personne.', 'créneau', 'Ele olha pela ameia: ninguém.'),
        x("J'ai un ____ mardi à quinze heures.", 'créneau', 'Tenho um horário terça às três da tarde.'),
        x('Les ____ sont parfaits pour une photo.', 'créneaux', 'As ameias são perfeitas para uma foto.'),
      ],
      explanation: {
        lead: 'Do castelo ao carro: o espaço entre duas pedras, entre dois carros, entre duas reuniões.',
        blocks: [
          block('Baliza', 'O terror da autoescola.', [
            ['faire un **créneau**', 'fazer baliza'],
          ]),
        ],
      },
    }),
    s('meurtrière', 'noun', {
      definition: 'fente dans un mur pour tirer sans être vu ; aussi, femme qui a tué',
      definitionPt: 'fenda numa parede para atirar sem ser visto; também, mulher que matou',
      translationPt: 'seteira, assassina', english: 'arrow slit, murderess', gender: 'f', topics: ['home', 'people'],
      examples: [
        x('Par la ____, je vois un marchand de glaces.', 'meurtrière', 'Pela seteira, vejo um sorveteiro.'),
        x('La ____ était la nièce, évidemment.', 'meurtrière', 'A assassina era a sobrinha, claro.', 'im'),
        x('Le vent siffle dans les ____.', 'meurtrières', 'O vento assobia nas seteiras.'),
      ],
      explanation: {
        lead: 'A fenda que mata e a mulher que mata: o contexto avisa. O homem: **un meurtrier**.',
        blocks: [
          block('O crime', 'Página um do romance.', [
            ['un **meurtre** au château', 'um assassinato no castelo'],
          ]),
        ],
      },
    }),
    s('pont-levis', 'noun', {
      definition: 'passage qui se lève pour fermer un château',
      definitionPt: 'passagem que se levanta para fechar um castelo',
      translationPt: 'ponte levadiça', english: 'drawbridge', gender: 'm', topics: ['home', 'places'],
      examples: [
        x('Le ____ descend à neuf heures, sauf le lundi.', 'pont-levis', 'A ponte levadiça desce às nove, exceto às segundas.'),
        x('Un ____ rouillé, coincé à moitié.', 'pont-levis', 'Uma ponte levadiça enferrujada, emperrada na metade.'),
        x("Les ____ n'arrêtent pas les pigeons.", 'ponts-levis', 'As pontes levadiças não detêm os pombos.'),
      ],
      explanation: {
        lead: 'O "s" final é mudo e já estava lá: no plural só muda **ponts**.',
        blocks: [
          block('A palavra dentro', 'Subir.', [
            ['**lever** le pont', 'levantar a ponte'],
          ]),
        ],
      },
    }),
    s('douve', 'noun', {
      definition: "fossé rempli d'eau autour d'un château",
      definitionPt: 'vala cheia de água em volta de um castelo',
      translationPt: 'fosso', english: 'moat', gender: 'f', topics: ['home', 'places'],
      examples: [
        x('La ____ sert de piscine aux canards.', 'douve', 'O fosso serve de piscina para os patos.'),
        x('Mon chapeau flotte dans la ____.', 'douve', 'O meu chapéu está boiando no fosso.'),
        x('Des ____ sans crocodile, quelle déception.', 'douves', 'Fossos sem crocodilo, que decepção.'),
      ],
      explanation: {
        lead: 'Sem água é **un fossé**, também a vala da estrada.',
        blocks: [
          block('Diferença grande', 'Entre pais e filhos.', [
            ['un **fossé** entre générations', 'um abismo entre gerações'],
          ]),
        ],
      },
    }),
    s('serf', 'noun', {
      definition: "homme attaché à la terre d'un seigneur",
      definitionPt: 'homem preso à terra de um senhor',
      translationPt: 'servo', english: 'serf', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ travaille, le seigneur digère.', 'serf', 'O servo trabalha, o senhor feudal faz a digestão.'),
        x('Un ____ ne pouvait pas quitter le village.', 'serf', 'Um servo não podia sair da vila.', 'im'),
        x('Les ____ payaient même pour le four.', 'serfs', 'Os servos pagavam até pelo forno.', 'im'),
      ],
      explanation: {
        lead: 'O "f" pode soar ou não: igual a **cerf**, o veado, que você viu em Fontainebleau.',
        blocks: [
          block('O veado', 'Com "c" e chifres.', [
            ['un **cerf** dans la forêt', 'um veado na floresta'],
          ]),
        ],
      },
    }),
    s('paysan', 'noun', {
      definition: 'personne de la campagne qui travaille la terre',
      definitionPt: 'pessoa do campo que trabalha a terra',
      translationPt: 'camponês', english: 'peasant, farmer', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ connaît le ciel mieux que la télé.', 'paysan', 'O camponês conhece o céu melhor que a tevê.'),
        x('Une ____ vend ses œufs à la porte.', 'paysanne', 'Uma camponesa vende os ovos na porta.'),
        x('Les ____ se sont moqués du seigneur.', 'paysans', 'Os camponeses zombaram do senhor feudal.', 'pc'),
      ],
      explanation: {
        lead: 'De **pays**, a terra. "Pê-i-zã", em três sílabas.',
        blocks: [
          block('A raiz', 'Dois sons: "pê-i".', [
            ['un **pays** lointain', 'um país distante'],
          ]),
        ],
      },
    }),
    s('bannière', 'noun', {
      definition: "grand drapeau d'un seigneur ; aussi, image publicitaire sur Internet",
      definitionPt: 'grande bandeira de um senhor; também, imagem publicitária na internet',
      translationPt: 'estandarte, banner', english: 'banner', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ montre un cochon doré.', 'bannière', 'O estandarte mostra um porco dourado.'),
        x('Une ____ publicitaire cache la recette.', 'bannière', 'Um banner publicitário esconde a receita.'),
        x('Des ____ claquent sur les tours.', 'bannières', 'Estandartes batem ao vento nas torres.'),
      ],
      explanation: {
        lead: 'Expressão: **c\'est la croix et la bannière**, "é um parto!".',
        blocks: [
          block('Que trabalheira', 'A cruz e o estandarte.', [
            ["c'est la croix et la **bannière** !", 'é um sufoco!'],
          ]),
        ],
      },
    }),
    s('blason', 'noun', {
      definition: 'dessin qui représente une famille noble ou une ville',
      definitionPt: 'desenho que representa uma família nobre ou uma cidade',
      translationPt: 'brasão', english: 'coat of arms', gender: 'm', topics: ['descriptions', 'family'],
      examples: [
        x('Sur son ____ : un porc et trois saucisses.', 'blason', 'No brasão dela: um porco e três linguiças.'),
        x('Invente ton ____, avec un bus jaune.', 'blason', 'Invente o seu brasão, com um ônibus amarelo.', 'i'),
        x('Les ____ suivent des règles de couleur.', 'blasons', 'Os brasões seguem regras de cor.'),
      ],
      explanation: {
        lead: '**Redorer son blason**: "redourar o brasão", limpar a própria imagem.',
        blocks: [
          block('Limpar a imagem', 'Depois do vexame.', [
            ['**redorer** son blason', 'recuperar o prestígio'],
          ]),
        ],
      },
    }),
    s('croisade', 'noun', {
      definition: 'guerre religieuse du Moyen Âge ; aussi, campagne pour une cause',
      definitionPt: 'guerra religiosa da Idade Média; também, campanha por uma causa',
      translationPt: 'cruzada', english: 'crusade', gender: 'f', topics: ['people'],
      examples: [
        x('Une ____ est passée par ici en 1209.', 'croisade', 'Uma cruzada passou por aqui em 1209.', 'pc'),
        x('Mamie mène une ____ contre les miettes.', 'croisade', 'A vovó comanda uma cruzada contra as migalhas.'),
        x('Les ____ ont aussi rapporté des abricots.', 'croisades', 'As cruzadas também trouxeram damascos.', 'pc'),
      ],
      explanation: {
        lead: 'De **croix**. Um "e" de diferença: **une croisière** é um cruzeiro!',
        blocks: [
          block('Férias, não guerra', 'Leve protetor solar.', [
            ['une **croisière** en Méditerranée', 'um cruzeiro no Mediterrâneo'],
          ]),
        ],
      },
    }),
    s('hérétique', 'noun', {
      definition: "personne qui refuse les idées de l'Église",
      definitionPt: 'pessoa que recusa as ideias da Igreja',
      translationPt: 'herege', english: 'heretic', gender: 'm', topics: ['people'],
      examples: [
        x("L'____ refuse de se taire.", 'hérétique', 'O herege se recusa a calar.'),
        x('Un ____ met du ketchup sur ses pâtes.', 'hérétique', 'Um herege põe ketchup no macarrão.'),
        x('On accusait les ____ de tout.', 'hérétiques', 'Acusavam os hereges de tudo.', 'im'),
      ],
      explanation: {
        lead: 'Aqui eram os cátaros, no século 13. Hoje, quem parte **la baguette** com faca.',
        blocks: [
          block('O pecado à mesa', 'Olhares fuzilantes.', [
            ['couper la salade au **couteau**', 'cortar a salada com faca'],
          ]),
        ],
      },
    }),
    s('bûcher', 'noun', {
      definition: "grand feu où l'on brûlait les condamnés",
      definitionPt: 'grande fogo onde se queimavam os condenados',
      translationPt: 'fogueira (da Inquisição)', english: 'stake, pyre', gender: 'm', topics: ['people'],
      examples: [
        x("Jeanne d'Arc est morte sur le ____ à Rouen.", 'bûcher', "Joana d'Arc morreu na fogueira em Rouen.", 'pc'),
        x('Le ____ était prêt, la pluie aussi.', 'bûcher', 'A fogueira estava pronta, a chuva também.', 'im'),
        x('Les ____ éclairaient toute la place.', 'bûchers', 'As fogueiras iluminavam a praça toda.', 'im'),
      ],
      explanation: {
        lead: 'De **bûche**, a lenha. A mesma do bolo de Natal!',
        blocks: [
          block('No Natal', 'Muito mais doce.', [
            ['la **bûche** de Noël', 'o tronco de Natal'],
          ]),
        ],
      },
    }),
    s('torture', 'noun', {
      definition: "fait de faire souffrir quelqu'un exprès",
      definitionPt: 'ato de fazer alguém sofrer de propósito',
      translationPt: 'tortura', english: 'torture', gender: 'f', topics: ['people', 'health'],
      examples: [
        x("Ce matelas, c'est de la ____ !", 'torture', 'Este colchão é uma tortura!'),
        x('La ____ est interdite, même pour les verbes.', 'torture', 'A tortura é proibida, até com os verbos.'),
        x('Un musée des ____, très visité, hélas.', 'tortures', 'Um museu das torturas, muito visitado, infelizmente.'),
      ],
      explanation: {
        lead: "**Se torturer l'esprit**: quebrar a cabeça de preocupação.",
        blocks: [
          block('Pare com isso', 'Durma.', [
            ["ne te **torture** pas l'esprit", 'não se torture'],
          ]),
        ],
      },
    }),
    s('famine', 'noun', {
      definition: 'manque grave de nourriture dans une région',
      definitionPt: 'falta grave de comida numa região',
      translationPt: 'fome (coletiva)', english: 'famine', gender: 'f', topics: ['food', 'people'],
      antonym: ['abondance', 'fartura'],
      examples: [
        x('La ____ a duré deux hivers.', 'famine', 'A fome durou dois invernos.', 'pc'),
        x('Pendant la ____, on mangeait les racines.', 'famine', 'Durante a fome, a gente comia as raízes.', 'im'),
        x("Les ____ ont changé l'histoire.", 'famines', 'As fomes mudaram a história.', 'pc'),
      ],
      explanation: {
        lead: 'A fome da barriga é **la faim**; a de um povo, **la famine**.',
        blocks: [
          block('A da barriga', 'Meio-dia em ponto.', [
            ["j'ai **faim** !", 'estou com fome!'],
          ]),
        ],
      },
    }),
    s('stock', 'noun', {
      definition: 'réserve de produits',
      definitionPt: 'reserva de produtos',
      translationPt: 'estoque', english: 'stock', gender: 'm', topics: ['money', 'food'],
      examples: [
        x('Le ____ de cassoulet tient dix ans.', 'stock', 'O estoque de cassoulet dura dez anos.'),
        x('Plus rien en ____, sauf des chapeaux.', 'stock', 'Mais nada em estoque, só chapéus.'),
        x("Ils vident les ____ avant l'été.", 'stocks', 'Eles esvaziam os estoques antes do verão.'),
      ],
      explanation: {
        lead: 'Falta: **une rupture de stock**. Na loja, notícia ruim com nome comprido.',
        blocks: [
          block('Na loja', 'Volte na quinta.', [
            ['en **rupture** de stock', 'esgotado'],
          ]),
        ],
      },
    }),
    s('troubadour', 'noun', {
      definition: 'poète musicien du Sud au Moyen Âge',
      definitionPt: 'poeta músico do Sul na Idade Média',
      translationPt: 'trovador', english: 'troubadour', gender: 'm', topics: ['music', 'people'],
      examples: [
        x("Le ____ chante l'amour et demande un sandwich.", 'troubadour', 'O trovador canta o amor e pede um sanduíche.'),
        x("Un ____ enrhumé, c'est très triste.", 'troubadour', 'Um trovador resfriado é muito triste.'),
        x('Les ____ chantaient en occitan.', 'troubadours', 'Os trovadores cantavam em occitano.', 'im'),
      ],
      explanation: {
        lead: 'Do occitano **trobar**, "achar": quem acha versos. No norte: **un trouvère**.',
        blocks: [
          block('Achar', 'O verbo dentro.', [
            ['**trouver** une rime', 'achar uma rima'],
          ]),
        ],
      },
    }),
    s('légendaire', 'adjective', {
      definition: 'très célèbre, comme dans une vieille histoire',
      definitionPt: 'muito famoso, como numa história antiga',
      translationPt: 'lendário', english: 'legendary', topics: ['descriptions'],
      examples: [
        x('Son avarice est ____.', 'légendaire', 'A avareza dele é lendária.'),
        x('Un cochon ____ a sauvé la ville.', 'légendaire', 'Um porco lendário salvou a cidade.', 'pc'),
        x('Des soupes ____ et un peu trop salées.', 'légendaires', 'Sopas lendárias e um pouco salgadas demais.'),
      ],
      explanation: {
        lead: 'De **légende**, que é também a legenda da foto ou do mapa.',
        blocks: [
          block('No mapa', 'Leia no cantinho.', [
            ['la **légende** de la carte', 'a legenda do mapa'],
          ]),
        ],
      },
    }),
    s('féodal', 'adjective', {
      definition: 'du temps des seigneurs et des châteaux',
      definitionPt: 'do tempo dos senhores e dos castelos',
      translationPt: 'feudal', english: 'feudal', topics: ['time', 'people'],
      examples: [
        x('Le système ____ : chacun a un chef.', 'féodal', 'O sistema feudal: cada um tem um chefe.'),
        x('Une réunion ____, le patron en haut.', 'féodale', 'Uma reunião feudal, o chefe lá em cima.'),
        x('Des droits ____ abolis en 1789.', 'féodaux', 'Direitos feudais abolidos em 1789.'),
      ],
      explanation: {
        lead: 'Plural **-aux**. O feudo é **un fief**, com o "f" final pronunciado.',
        blocks: [
          block('O território', 'Do político também.', [
            ["c'est son **fief**", 'é o reduto dele'],
          ]),
        ],
      },
    }),
    s('invincible', 'adjective', {
      definition: 'que personne ne peut battre',
      definitionPt: 'que ninguém consegue vencer',
      translationPt: 'invencível', english: 'invincible', topics: ['descriptions', 'sports'],
      antonym: ['faible', 'fraco'],
      examples: [
        x('Une grand-mère ____ aux cartes.', 'invincible', 'Uma avó invencível no baralho.'),
        x('Le sommeil est ____ après le cassoulet.', 'invincible', 'O sono é invencível depois do cassoulet.'),
        x('Ils se croient ____ depuis hier.', 'invincibles', 'Eles se acham invencíveis desde ontem.'),
      ],
      explanation: {
        lead: "**in-** + **vaincre**, vencer. César: **je suis venu, j'ai vu, j'ai vaincu**.",
        blocks: [
          block('César', 'Em francês, no Asterix.', [
            ["j'ai **vaincu**", 'eu venci'],
          ]),
        ],
      },
    }),
    s('imprenable', 'adjective', {
      definition: "qu'on ne peut pas conquérir",
      definitionPt: 'que não se pode conquistar',
      translationPt: 'inexpugnável', english: 'impregnable', topics: ['descriptions'],
      antonym: ['facile', 'fácil'],
      examples: [
        x('Une forteresse ____, avec un ascenseur.', 'imprenable', 'Uma fortaleza inexpugnável, com elevador.'),
        x('Une vue ____ sur le parking.', 'imprenable', 'Uma vista privilegiada do estacionamento.'),
        x('Ces murs ____ cachent un camping.', 'imprenables', 'Esses muros inexpugnáveis escondem um camping.'),
      ],
      explanation: {
        lead: '**Une vue imprenable**: ninguém pode construir na frente. Todo hotel promete.',
        blocks: [
          block('No anúncio', 'Desconfie da foto.', [
            ['une **vue** imprenable', 'uma vista permanente'],
          ]),
        ],
      },
    }),
    s('loyal', 'adjective', {
      definition: 'qui ne trahit jamais',
      definitionPt: 'que nunca trai',
      translationPt: 'leal', english: 'loyal', topics: ['people', 'descriptions'],
      antonym: ['traître', 'traidor'],
      examples: [
        x('Un ami ____ te prête sa pelle sans question.', 'loyal', 'Um amigo leal empresta a pá sem perguntar.'),
        x("Une ____ ennemie prévient avant d'attaquer.", 'loyale', 'Uma inimiga leal avisa antes de atacar.'),
        x("Des soldats ____ jusqu'au dessert.", 'loyaux', 'Soldados leais até a sobremesa.'),
      ],
      explanation: {
        lead: '"Luá-iál". Plural **loyaux**. **À la loyale**: em luta limpa.',
        blocks: [
          block('Luta limpa', 'Sem golpe baixo.', [
            ['se battre à la **loyale**', 'lutar limpo'],
          ]),
        ],
      },
    }),
    s('affamé', 'adjective', {
      definition: 'qui a très faim',
      definitionPt: 'que está com muita fome',
      translationPt: 'faminto', english: 'starving', topics: ['food', 'health'],
      antonym: ['rassasié', 'satisfeito'],
      examples: [
        x('Un ogre ____ lit la carte des desserts.', 'affamé', 'Um ogro faminto lê o cardápio de sobremesas.'),
        x('Une armée ____ ne chante plus.', 'affamée', 'Um exército faminto não canta mais.'),
        x('Les ____ arrivent toujours à midi pile.', 'affamés', 'Os famintos sempre chegam ao meio-dia em ponto.'),
      ],
      explanation: {
        lead: 'Mais do dia a dia: **mort de faim**. Na gíria, **avoir la dalle**.',
        blocks: [
          block('Gíria', 'Uma laje vazia.', [
            ["j'ai la **dalle** !", 'estou morto de fome!'],
          ]),
        ],
      },
    }),
    s('Moyen Âge', 'noun', {
      definition: "période entre l'Antiquité et la Renaissance",
      definitionPt: 'período entre a Antiguidade e o Renascimento',
      translationPt: 'Idade Média', english: 'Middle Ages', gender: 'm', topics: ['time'],
      examples: [
        x("Au ____, on se lavait plus qu'on ne croit.", 'Moyen Âge', 'Na Idade Média, as pessoas se lavavam mais do que se pensa.', 'im'),
        x('Ma connexion Internet date du ____.', 'Moyen Âge', 'A minha internet é da Idade Média.'),
        x('Mille ans de ____, et une seule fourchette.', 'Moyen Âge', 'Mil anos de Idade Média, e um só garfo.'),
      ],
      explanation: {
        lead: '**Moyen** é médio. O adjetivo é outro: **médiéval**.',
        blocks: [
          block('O adjetivo', 'Na feira da cidade.', [
            ['une fête **médiévale**', 'uma festa medieval'],
          ]),
        ],
      },
    }),
    s('cassoulet', 'noun', {
      definition: 'plat de haricots blancs et de viandes du Sud-Ouest',
      definitionPt: 'prato de feijão-branco e carnes do Sudoeste',
      translationPt: 'cassoulet', english: 'cassoulet', gender: 'm', topics: ['food'],
      examples: [
        x('Le ____ cuit pendant six heures.', 'cassoulet', 'O cassoulet cozinha por seis horas.'),
        x("Après un ____, on ne prend pas l'escalier.", 'cassoulet', 'Depois de um cassoulet, ninguém sobe de escada.'),
        x('Trois villes, trois ____, une guerre.', 'cassoulets', 'Três cidades, três cassoulets, uma guerra.'),
      ],
      explanation: {
        lead: 'Primo da feijoada! Da panela de barro, **la cassole**. Carcassonne, Toulouse e Castelnaudary disputam.',
        blocks: [
          block('A panela', 'De barro.', [
            ['une **cassole** en terre', 'uma caçarola de barro'],
          ]),
        ],
      },
    }),
    s('vassal', 'noun', {
      definition: 'homme qui doit obéir à un seigneur plus puissant',
      definitionPt: 'homem que deve obedecer a um senhor mais poderoso',
      translationPt: 'vassalo', english: 'vassal', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ promet et croise les doigts.', 'vassal', 'O vassalo promete e cruza os dedos.'),
        x("Un chat n'est le ____ de personne.", 'vassal', 'Um gato não é vassalo de ninguém.'),
        x('Les ____ arrivent, préparez le banquet.', 'vassaux', 'Os vassalos estão chegando, preparem o banquete.'),
      ],
      explanation: {
        lead: 'Plural **vassaux**. O de cima, também chamado: **le suzerain**.',
        blocks: [
          block('O de cima', 'Senhor de todos.', [
            ['son **suzerain**', 'o seu suserano'],
          ]),
        ],
      },
    }),
    s('garnison', 'noun', {
      definition: 'soldats qui protègent une ville',
      definitionPt: 'soldados que protegem uma cidade',
      translationPt: 'guarnição (militar)', english: 'garrison', gender: 'f', topics: ['people', 'places'],
      examples: [
        x('La ____ : douze hommes et une chèvre.', 'garnison', 'A guarnição: doze homens e uma cabra.'),
        x('Toute la ____ dort après midi.', 'garnison', 'A guarnição toda dorme depois do meio-dia.'),
        x('Des ____ entières jouaient aux dés.', 'garnisons', 'Guarnições inteiras jogavam dados.', 'im'),
      ],
      explanation: {
        lead: 'Falso amigo no prato: o acompanhamento é **la garniture**.',
        blocks: [
          block('No prato', 'Batatas, geralmente.', [
            ['avec quelle **garniture** ?', 'com que acompanhamento?'],
          ]),
        ],
      },
    }),
    s('catapulte', 'noun', {
      definition: 'machine qui lançait des pierres',
      definitionPt: 'máquina que lançava pedras',
      translationPt: 'catapulta', english: 'catapult', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ a lancé un cochon, pour rire.', 'catapulte', 'A catapulta lançou um porco, de brincadeira.', 'pc'),
        x('Une ____ à petits pois, à la cantine.', 'catapulte', 'Uma catapulta de ervilhas, na cantina.'),
        x('Des ____ en face, on baisse la tête.', 'catapultes', 'Catapultas na frente, a gente abaixa a cabeça.'),
      ],
      explanation: {
        lead: 'No verbo, sucesso repentino: **être catapulté** chefe.',
        blocks: [
          block('Sucesso', 'Sem escada.', [
            ['il a été **catapulté** directeur', 'ele virou diretor da noite para o dia'],
          ]),
        ],
      },
    }),
    s('assaut', 'noun', {
      definition: 'attaque rapide et violente',
      definitionPt: 'ataque rápido e violento',
      translationPt: 'assalto, investida', english: 'assault', gender: 'm', topics: ['actions'],
      examples: [
        x("À l'____ ! Euh, après vous.", 'assaut', 'Ao ataque! Ahn, o senhor primeiro.'),
        x("Les touristes montent à l'____ du château.", 'assaut', 'Os turistas sobem ao ataque do castelo.'),
        x('Trois ____, trois échecs, une soupe.', 'assauts', 'Três investidas, três fracassos, uma sopa.'),
      ],
      explanation: {
        lead: 'Falso amigo: o assalto do ladrão é **une agression** ou **un braquage**.',
        blocks: [
          block('O ladrão', 'Chame a polícia.', [
            ['un **braquage** de banque', 'um assalto a banco'],
          ]),
        ],
      },
    }),
    s('forteresse', 'noun', {
      definition: 'château très solide fait pour la guerre',
      definitionPt: 'castelo muito sólido feito para a guerra',
      translationPt: 'fortaleza', english: 'fortress', gender: 'f', topics: ['home', 'places'],
      examples: [
        x("La ____ n'a qu'une seule prise électrique.", 'forteresse', 'A fortaleza só tem uma tomada.'),
        x('Une ____ de coussins au salon.', 'forteresse', 'Uma fortaleza de almofadas na sala.'),
        x("Ces ____ surveillaient l'Espagne.", 'forteresses', 'Essas fortalezas vigiavam a Espanha.', 'im'),
      ],
      explanation: {
        lead: 'Mais curto: **un fort**. Tem um cercado de mar na tevê: **Fort Boyard**!',
        blocks: [
          block('Na tevê', 'Chaves, tigres e aranhas.', [
            ['le **fort** Boyard', 'o forte Boyard'],
          ]),
        ],
      },
    }),
    s('dague', 'noun', {
      definition: 'petite épée courte',
      definitionPt: 'espada pequena e curta',
      translationPt: 'adaga', english: 'dagger', gender: 'f', topics: ['clothes'],
      examples: [
        x('Une ____ dans la botte, au cas où.', 'dague', 'Uma adaga na bota, por via das dúvidas.'),
        x('La ____ sert surtout à couper le fromage.', 'dague', 'A adaga serve principalmente para cortar queijo.'),
        x('Deux ____ croisées sur la cheminée.', 'dagues', 'Duas adagas cruzadas em cima da lareira.'),
      ],
      explanation: {
        lead: 'O "gu" protege o "g": "dag". O do assassino moderno é **un poignard**.',
        blocks: [
          block('Pelas costas', 'Traição.', [
            ['un coup de **poignard** dans le dos', 'uma punhalada nas costas'],
          ]),
        ],
      },
    }),
    s('duel', 'noun', {
      definition: 'combat entre deux personnes',
      definitionPt: 'combate entre duas pessoas',
      translationPt: 'duelo', english: 'duel', gender: 'm', topics: ['actions', 'sports'],
      examples: [
        x("Un ____ à l'aube, après le petit-déjeuner.", 'duel', 'Um duelo ao amanhecer, depois do café.'),
        x('Je vous provoque en ____ ! Au babyfoot !', 'duel', 'Eu o desafio para um duelo! No pebolim!'),
        x('Les ____ étaient interdits, donc très à la mode.', 'duels', 'Os duelos eram proibidos, portanto muito na moda.', 'im'),
      ],
      explanation: {
        lead: "Do francês para o mundo. D'Artagnan, no primeiro dia em Paris, marca três!",
        blocks: [
          block('O desafio', 'Luva no chão.', [
            ['jeter le **gant**', 'lançar o desafio'],
          ]),
        ],
      },
    }),
    s('adversité', 'noun', {
      definition: 'suite de difficultés dans la vie',
      definitionPt: 'sequência de dificuldades na vida',
      translationPt: 'adversidade', english: 'adversity', gender: 'f', topics: ['feelings'],
      examples: [
        x("Dans l'____, elle engraisse un cochon.", 'adversité', 'Na adversidade, ela engorda um porco.'),
        x("L'____ révèle les vrais amis.", 'adversité', 'A adversidade revela os verdadeiros amigos.'),
        x("Face à l'____, un bon chapeau.", 'adversité', 'Diante da adversidade, um bom chapéu.'),
      ],
      explanation: {
        lead: 'Mais uma em **-té**, feminina. A pessoa contra você: **un adversaire**.',
        blocks: [
          block('A pessoa', 'Aperte a mão dela no fim.', [
            ['un **adversaire** loyal', 'um adversário leal'],
          ]),
        ],
      },
    }),
    s('rançon', 'noun', {
      definition: "argent demandé pour libérer quelqu'un",
      definitionPt: 'dinheiro pedido para libertar alguém',
      translationPt: 'resgate', english: 'ransom', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ : cent euros et un vélo.', 'rançon', 'O resgate: cem euros e uma bicicleta.'),
        x('Ils ont payé la ____ en saucissons.', 'rançon', 'Pagaram o resgate em salames.', 'pc'),
        x('Des ____ de roi, au sens propre.', 'rançons', 'Resgates de rei, no sentido literal.'),
      ],
      explanation: {
        lead: 'Resgate de pessoas perdidas é **un sauvetage**. **La rançon du succès**: o preço da fama.',
        blocks: [
          block('Fama', 'Autógrafos no banheiro.', [
            ['la **rançon** du succès', 'o preço da fama'],
          ]),
        ],
      },
    }),
    s('trêve', 'noun', {
      definition: 'pause dans une guerre',
      definitionPt: 'pausa numa guerra',
      translationPt: 'trégua', english: 'truce', gender: 'f', topics: ['actions', 'time'],
      examples: [
        x('Une ____ pour Noël, puis on recommence.', 'trêve', 'Uma trégua para o Natal, depois a gente recomeça.'),
        x("La ____ a duré le temps d'un café.", 'trêve', 'A trégua durou o tempo de um café.', 'pc'),
        x('Des ____ signées sur un tambour.', 'trêves', 'Tréguas assinadas em cima de um tambor.'),
      ],
      explanation: {
        lead: '**Trêve de plaisanterie !**: chega de brincadeira. **La trêve hivernale** proíbe despejos no inverno.',
        blocks: [
          block('Falando sério', 'Pigarro antes.', [
            ['**trêve** de plaisanterie', 'brincadeiras à parte'],
          ]),
        ],
      },
    }),
    s('allégeance', 'noun', {
      definition: "promesse d'obéir à un roi ou à un groupe",
      definitionPt: 'promessa de obedecer a um rei ou a um grupo',
      translationPt: 'lealdade, vassalagem', english: 'allegiance', gender: 'f', topics: ['communication', 'people'],
      examples: [
        x('Il prête ____ au roi du barbecue.', 'allégeance', 'Ele jura lealdade ao rei do churrasco.'),
        x("L'____ se fait à genoux, attention au dos.", 'allégeance', 'O juramento se faz de joelhos, cuidado com as costas.'),
        x("Un serment d'____ à la baguette.", 'allégeance', 'Um juramento de lealdade à baguete.'),
      ],
      explanation: {
        lead: 'Vai com **prêter**, "emprestar": **prêter allégeance**, **prêter serment**.',
        blocks: [
          block('Jurar', 'Mão direita levantada.', [
            ['**prêter** serment', 'prestar juramento'],
          ]),
        ],
      },
    }),
    s('galoper', 'verb', {
      definition: 'courir très vite, pour un cheval',
      definitionPt: 'correr muito rápido, no caso de um cavalo',
      translationPt: 'galopar', english: 'to gallop', topics: ['animals', 'actions'],
      examples: [
        x('Le cheval ____, le cavalier prie.', 'galope', 'O cavalo galopa, o cavaleiro reza.'),
        x("On a ____ jusqu'à la boulangerie.", 'galopé', 'Galopamos até a padaria.', 'pc'),
        x('Son imagination aime ____.', 'galoper', 'A imaginação dele gosta de galopar.', 'inf'),
      ],
      explanation: {
        lead: 'As marchas do cavalo: **le pas**, **le trot**, **le galop**, com "p" mudo.',
        blocks: [
          block('As marchas', 'Do lento ao susto.', [
            ['au pas, au trot, au **galop** !', 'a passo, a trote, a galope!'],
          ]),
        ],
      },
    }),
    s('maréchal-ferrant', 'noun', {
      definition: 'artisan qui met les fers aux chevaux',
      definitionPt: 'artesão que põe ferraduras nos cavalos',
      translationPt: 'ferrador', english: 'farrier', gender: 'm', topics: ['work', 'animals'],
      examples: [
        x('Le ____ parle doucement au cheval.', 'maréchal-ferrant', 'O ferrador fala baixinho com o cavalo.'),
        x('Notre ____ répare aussi les bus.', 'maréchal-ferrant', 'O nosso ferrador também conserta ônibus.'),
        x('Les ____ voyagent en camionnette.', 'maréchaux-ferrants', 'Os ferradores viajam de caminhonete.'),
      ],
      explanation: {
        lead: 'Os dois mudam no plural! O **maréchal** do exército nasceu na mesma cavalariça.',
        blocks: [
          block('Na porta', 'Dá sorte.', [
            ['un **fer** à cheval', 'uma ferradura'],
          ]),
        ],
      },
    }),
    s('épopée', 'noun', {
      definition: 'longue histoire de héros ; aussi, grande aventure',
      definitionPt: 'longa história de heróis; também, grande aventura',
      translationPt: 'epopeia', english: 'epic', gender: 'f', topics: ['communication'],
      examples: [
        x('Trouver une place de parking, quelle ____ !', 'épopée', 'Achar uma vaga, que epopeia!'),
        x('Une ____ de douze mille vers.', 'épopée', 'Uma epopeia de doze mil versos.'),
        x('Les ____ oublient les cuisiniers.', 'épopées', 'As epopeias esquecem os cozinheiros.'),
      ],
      explanation: {
        lead: 'Final **-ée**, feminino. A sua tem 69 capítulos e um ônibus.',
        blocks: [
          block('O adjetivo', 'Da viagem ou da briga.', [
            ['un voyage **épique**', 'uma viagem épica'],
          ]),
        ],
      },
    }),
    s('piller', 'verb', {
      definition: "voler tout ce qu'il y a dans un lieu",
      definitionPt: 'roubar tudo o que há num lugar',
      translationPt: 'saquear', english: 'to loot', topics: ['actions'],
      examples: [
        x('Les soldats ont ____ la cave en premier.', 'pillé', 'Os soldados saquearam a adega primeiro.', 'pc'),
        x('Mon frère ____ le frigo la nuit.', 'pille', 'O meu irmão saqueia a geladeira à noite.'),
        x('Ils voulaient ____ la ville, ils ont eu la recette.', 'piller', 'Queriam saquear a cidade, ganharam a receita.', 'inf'),
      ],
      explanation: {
        lead: '"Piiê". Quem saqueia: **un pillard**. Plágio também é pilhagem.',
        blocks: [
          block('O saqueador', 'De barba e machado.', [
            ['des **pillards** vikings', 'saqueadores vikings'],
          ]),
        ],
      },
    }),
    s('messager', 'noun', {
      definition: 'personne qui apporte des nouvelles',
      definitionPt: 'pessoa que traz notícias',
      translationPt: 'mensageiro', english: 'messenger', gender: 'm', topics: ['communication', 'work'],
      examples: [
        x('Le ____ arrive en trottinette.', 'messager', 'O mensageiro chega de patinete.'),
        x('Une ____ à bout de forces, sans la lettre.', 'messagère', 'Uma mensageira sem forças, sem a carta.'),
        x('Ne tuez pas les ____, donnez-leur à boire.', 'messagers', 'Não matem os mensageiros, deem de beber a eles.', 'i'),
      ],
      explanation: {
        lead: 'Hoje quem entrega é **un coursier**, de bicicleta. E **la messagerie** é a caixa postal.',
        blocks: [
          block('No telefone', 'Depois do bipe.', [
            ['la **messagerie** vocale', 'a caixa postal'],
          ]),
        ],
      },
    }),
    s('glaive', 'noun', {
      definition: 'grande épée, symbole de la justice',
      definitionPt: 'grande espada, símbolo da justiça',
      translationPt: 'gládio', english: 'sword', gender: 'm', topics: ['clothes'],
      examples: [
        x('Le ____ pèse plus que le soldat.', 'glaive', 'O gládio pesa mais que o soldado.'),
        x('Un ____ romain, trouvé sous un parking.', 'glaive', 'Um gládio romano, achado debaixo de um estacionamento.'),
        x('Des ____ en mousse pour les enfants.', 'glaives', 'Espadas de espuma para as crianças.'),
      ],
      explanation: {
        lead: 'O do gladiador, **le gladiateur**: mesma raiz. O do mosqueteiro é **une épée**.',
        blocks: [
          block('O do mosqueteiro', 'Fina e rápida.', [
            ['une **épée** de mousquetaire', 'uma espada de mosqueteiro'],
          ]),
        ],
      },
    }),
    s('serviteur', 'noun', {
      definition: 'homme qui sert un maître',
      definitionPt: 'homem que serve um senhor',
      translationPt: 'servo, criado', english: 'servant', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ goûte la soupe avant le roi.', 'serviteur', 'O criado prova a sopa antes do rei.'),
        x('Votre ____, madame, et votre chauffeur.', 'serviteur', 'O seu criado, senhora, e o seu motorista.'),
        x('Trois ____ pour un seul œuf.', 'serviteurs', 'Três criados para um só ovo.'),
      ],
      explanation: {
        lead: 'Feminino: **une servante**. No restaurante de hoje: **un serveur**.',
        blocks: [
          block('Hoje', 'Não estale os dedos.', [
            ['appeler le **serveur**', 'chamar o garçom'],
          ]),
        ],
      },
    }),
    s('loyauté', 'noun', {
      definition: 'qualité de celui qui ne trahit pas',
      definitionPt: 'qualidade de quem não trai',
      translationPt: 'lealdade', english: 'loyalty', gender: 'f', topics: ['feelings', 'people'],
      antonym: ['trahison', 'traição'],
      examples: [
        x("Sa ____ n'a pas de prix, mais une limite.", 'loyauté', 'A lealdade dele não tem preço, mas tem limite.'),
        x("La ____ d'un chien, l'humour d'un chat.", 'loyauté', 'A lealdade de um cachorro, o humor de um gato.'),
        x('Merci pour ta ____ pendant le siège.', 'loyauté', 'Obrigado pela sua lealdade durante o cerco.'),
      ],
      explanation: {
        lead: 'Na loja, a fidelidade é outra: **une carte de fidélité**.',
        blocks: [
          block('Na loja', 'Dez cafés, um grátis.', [
            ['une carte de **fidélité**', 'um cartão fidelidade'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Monter sur ses grands chevaux', {
      definition: 'se mettre en colère avec un air supérieur',
      definitionPt: '"Senhor, a minha família vive aqui desde 1200!"',
      translationPt: 'perder a esportiva', english: "To get on one's high horse", topics: ['feelings'],
      example: { text: 'Calme-toi, inutile de monter sur tes grands ____.', answer: 'chevaux', wrong: ['cheveux', 'cheval', 'châteaux'], pt: 'Calma, não precisa perder a esportiva.' },
      explanation: {
        lead: 'Os cavalos de guerra eram os maiores. Subiu, é briga.',
        blocks: [
          block('Cabelos', 'Um "a" de diferença.', [
            ['perdre ses **cheveux**', 'perder os cabelos'],
          ]),
        ],
      },
    }),
    p('À cheval donné on ne regarde pas les dents', {
      definition: 'on ne critique pas un cadeau',
      definitionPt: 'O presente é um chapéu com luzinhas. Sorria.',
      translationPt: 'a cavalo dado não se olham os dentes', english: "Don't look a gift horse in the mouth", topics: ['communication'],
      example: { text: "C'est moche, mais à cheval donné on ne regarde pas les ____.", answer: 'dents', wrong: ['dans', 'gens', 'temps'], pt: 'É feio, mas a cavalo dado não se olham os dentes.' },
      explanation: {
        lead: 'Igual a nós! Pelos dentes, descobre-se a idade do cavalo.',
        blocks: [
          block('A idade', 'Pelos dentes.', [
            ['les **dents** du cheval', 'os dentes do cavalo'],
          ]),
        ],
      },
    }),
    p('Se battre contre des moulins à vent', {
      definition: 'lutter contre un ennemi imaginaire',
      definitionPt: 'Ele escreve cartas ao sol, exigindo menos calor.',
      translationPt: 'lutar contra moinhos de vento', english: 'To tilt at windmills', topics: ['actions'],
      example: { text: "Discuter avec le mistral, c'est se battre contre des ____ à vent.", answer: 'moulins', wrong: ['moulin', 'moutons', 'matins'], pt: 'Discutir com o mistral é lutar contra moinhos de vento.' },
      explanation: {
        lead: 'De Dom Quixote, claro. Você já cruzou os de verdade na Holanda.',
        blocks: [
          block('Moinho falante', 'Não cala a boca.', [
            ['un **moulin** à paroles', 'um tagarela'],
          ]),
        ],
      },
    }),
    p('Rendre les armes', {
      definition: 'accepter sa défaite',
      definitionPt: 'Ele largou o controle remoto e suspirou.',
      translationPt: 'entregar os pontos', english: 'To give up the fight', topics: ['actions'],
      example: { text: "Au cinquième bol de cassoulet, j'ai dû rendre les ____.", answer: 'armes', wrong: ['larmes', 'arbres', 'arrêts'], pt: 'Na quinta tigela de cassoulet, tive de entregar os pontos.' },
      explanation: {
        lead: 'Também a dieta, a teimosia, o coração.',
        blocks: [
          block('Lágrimas', 'Um "l" muda tudo.', [
            ['les **larmes** aux yeux', 'as lágrimas nos olhos'],
          ]),
        ],
      },
    }),
    p('Chercher la petite bête', {
      definition: 'chercher le moindre défaut',
      definitionPt: 'Está perfeito. Mas ele achou um fio solto.',
      translationPt: 'procurar pelo em ovo', english: 'To nitpick', topics: ['communication'],
      example: { text: 'Tout est parfait, ne cherche pas la petite ____.', answer: 'bête', wrong: ['tête', 'bêtes', 'fête'], pt: 'Está tudo perfeito, não procure pelo em ovo.' },
      explanation: {
        lead: 'O bichinho é o piolho: procurado com muita atenção.',
        blocks: [
          block('O piolho', 'Na escola, todo outubro.', [
            ['chercher des **poux**', 'procurar briga'],
          ]),
        ],
      },
    }),
    p('Chacun pour soi et Dieu pour tous', {
      definition: "chacun s'occupe de ses propres affaires",
      definitionPt: 'O barco balança. Um só colete salva-vidas.',
      translationPt: 'cada um por si e Deus por todos', english: 'Every man for himself', topics: ['people'],
      example: { text: "Au buffet, c'est chacun pour soi et ____ pour tous.", answer: 'Dieu', wrong: ['deux', 'Dieux', 'lieu'], pt: 'No bufê é cada um por si e Deus por todos.' },
      explanation: {
        lead: 'O oposto dos mosqueteiros. Você já vai ouvir a resposta deles.',
        blocks: [
          block('Vale-tudo', 'Um grito.', [
            ['**sauve** qui peut !', 'salve-se quem puder!'],
          ]),
        ],
      },
    }),
    p('Mener la vie de château', {
      definition: 'vivre dans le luxe sans rien faire',
      definitionPt: 'Café na cama, banho longo, nenhuma louça.',
      translationPt: 'viver como um rei', english: 'To live like a king', topics: ['home'],
      example: { text: 'Ce week-end, on va mener la vie de ____.', answer: 'château', wrong: ['gâteau', 'châteaux', 'chapeau'], pt: 'Neste fim de semana, a gente vai viver como um rei.' },
      explanation: {
        lead: 'Só que castelo de verdade é gelado. Pergunte à Dama Carcas.',
        blocks: [
          block('Na Espanha', 'Sonhar alto.', [
            ['bâtir des **châteaux** en Espagne', 'fazer castelos no ar'],
          ]),
        ],
      },
    }),
    p('Jeter de la poudre aux yeux', {
      definition: "essayer d'impressionner avec des apparences",
      definitionPt: 'Carro alugado, relógio falso, sorriso caro.',
      translationPt: 'jogar areia nos olhos', english: "To pull the wool over someone's eyes", topics: ['communication', 'descriptions'],
      example: { text: 'Le faux marquis adore jeter de la ____ aux yeux.', answer: 'poudre', wrong: ['poutre', 'foudre', 'poule'], pt: 'O falso marquês adora jogar areia nos olhos dos outros.' },
      explanation: {
        lead: 'A poeira que os corredores levantavam, cegando quem vinha atrás.',
        blocks: [
          block('Na cozinha', 'Outra poudre.', [
            ['du sucre en **poudre**', 'açúcar refinado'],
          ]),
        ],
      },
    }),
    p('Être le dindon de la farce', {
      definition: 'être celui dont tout le monde se moque',
      definitionPt: 'Todos sabiam. Todos riram. Só ele pagou.',
      translationPt: 'fazer papel de bobo', english: 'To be the butt of the joke', topics: ['people'],
      example: { text: 'Lis le contrat, sinon tu vas être le ____ de la farce.', answer: 'dindon', wrong: ['dindons', 'bidon', 'cochon'], pt: 'Leia o contrato, senão você vai fazer papel de bobo.' },
      explanation: {
        lead: '**Le dindon** é o peru. Nas farsas, era o pai enganado.',
        blocks: [
          block('Peru', 'No forno, a fêmea.', [
            ['la **dinde** de Noël', 'o peru de Natal'],
          ]),
        ],
      },
    }),
    p('Tenir tête à', {
      definition: "résister à quelqu'un sans céder",
      definitionPt: 'O gigante grita. A senhora de um metro e meio não se mexe.',
      translationPt: 'enfrentar, bater de frente com', english: 'To stand up to', topics: ['actions', 'feelings'],
      example: { text: 'Une petite ville peut tenir ____ à un empereur.', answer: 'tête', wrong: ['bête', 'têtes', 'tente'], pt: 'Uma cidade pequena pode enfrentar um imperador.' },
      explanation: {
        lead: 'Testa contra testa, como os bodes.',
        blocks: [
          block('Conversa a dois', 'Duas cabeças, vela na mesa.', [
            ['un **tête**-à-**tête**', 'um jantar a dois'],
          ]),
        ],
      },
    }),
    p('Être dans le même bateau', {
      definition: 'partager la même situation difficile',
      definitionPt: 'Vocês esqueceram o prazo. Ela também. O chefe também.',
      translationPt: 'estar no mesmo barco', english: 'To be in the same boat', topics: ['feelings', 'people'],
      example: { text: 'Dans un siège, tout le monde semble être dans le même ____.', answer: 'bateau', wrong: ['bâton', 'gâteau', 'bateaux'], pt: 'Num cerco, todo mundo parece estar no mesmo barco.' },
      explanation: {
        lead: 'E **mener en bateau** é enganar alguém, levar na conversa.',
        blocks: [
          block('Enganar', 'Com sorriso.', [
            ["il m'a mené en **bateau**", 'ele me enrolou'],
          ]),
        ],
      },
    }),
    p("La goutte d'eau qui fait déborder le vase", {
      definition: "le petit problème de trop après beaucoup d'autres",
      definitionPt: 'Calou-se por dez anos. Hoje sumiu a última salsicha.',
      translationPt: "a gota d'água", english: 'The last straw', topics: ['feelings'],
      example: { text: "La saucisse volée ? C'est la ____ d'eau qui fait déborder le vase !", answer: 'goutte', wrong: ['gouttes', 'goûte', 'grotte'], pt: "A salsicha roubada? É a gota d'água!" },
      explanation: {
        lead: 'A nossa parou na gota; a deles conta até o vaso.',
        blocks: [
          block('De remédio', 'Três por dia.', [
            ['des **gouttes** pour le nez', 'gotas para o nariz'],
          ]),
        ],
      },
    }),
    p("Jeter l'éponge", {
      definition: 'abandonner un combat ou un projet',
      definitionPt: 'Décima tentativa, mesma massa queimada.',
      translationPt: 'jogar a toalha', english: 'To throw in the towel', topics: ['actions'],
      example: { text: "Encore un essai avant de jeter l'____.", answer: 'éponge', wrong: ['éponges', 'épingle', 'époque'], pt: 'Mais uma tentativa antes de jogar a toalha.' },
      explanation: {
        lead: "No boxe deles voa a esponja. **Passer l'éponge** é perdoar.",
        blocks: [
          block('Perdoar', 'Limpou, acabou.', [
            ["on passe l'**éponge**", 'vamos esquecer isso'],
          ]),
        ],
      },
    }),
    p('Donner du fil à retordre', {
      definition: "causer beaucoup de difficultés à quelqu'un",
      definitionPt: 'O subjuntivo olha para você. Você olha para ele.',
      translationPt: 'dar trabalho', english: 'To give someone a hard time', topics: ['feelings'],
      example: { text: 'Une ville avec un cochon peut donner du ____ à retordre.', answer: 'fil', wrong: ['fils', 'cil', 'file'], pt: 'Uma cidade com um porco pode dar trabalho.' },
      explanation: {
        lead: 'Torcer fio de novo era um trabalho danado.',
        blocks: [
          block('Telefone', 'Coisa de antigamente.', [
            ['un coup de **fil**', 'um telefonema'],
          ]),
        ],
      },
    }),
    p('À la vie, à la mort', {
      definition: "pour toujours, quoi qu'il arrive",
      definitionPt: 'Dois amigos, um cuspe na mão, um aperto. Tinham sete anos.',
      translationPt: 'para o que der e vier', english: 'Through thick and thin', topics: ['people', 'feelings'],
      example: { text: "Avec Dame Carcas, c'est à la vie, à la ____ !", answer: 'mort', wrong: ['morts', 'mode', 'mer'], pt: 'Com a Dama Carcas, é para o que der e vier!' },
      explanation: {
        lead: 'Juramento de amigos e de mosqueteiros. O lema deles você já vai ouvir.',
        blocks: [
          block('Sem parar', 'Outro "para sempre".', [
            ['pour **toujours**', 'para sempre'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('carcassonne-armure', "L'essayage de l'armure", {
      cefr: 'B2',
      summaryPt: 'Na loja medieval: trinta quilos de metal e uma coceira no nariz',
      topics: ['clothes', 'home'],
      dialogue: {
        scene: 'Dans une boutique, tu essaies une armure. Le vendeur ferme la dernière pièce.',
        scenePt: 'Numa loja, você experimenta uma armadura. O vendedor fecha a última peça.',
        partner: { name: "Godefroy, vendeur d'armures", icon: '🛡️' },
        turns: [
          { speaker: 'them', text: "Magnifique ! Trente kilos d'élégance. Vous vous sentez comment ?", pt: 'Magnífico! Trinta quilos de elegância. Como se sente?' },
          { speaker: 'you', text: 'Très lourd. Et mon nez me gratte.', pt: 'Muito pesado. E o meu nariz está coçando.', wrong: ['Très lourd. Et mon nez gratte me.', 'Très lourde. Et ma nez me gratte.', 'Très lourd. Et mon nez me grattes.'] },
          { speaker: 'them', text: 'Ah, le nez. Le vrai ennemi du chevalier.', pt: 'Ah, o nariz. O verdadeiro inimigo do cavaleiro.' },
          { speaker: 'you', text: "Son ____ grince à chaque pas. On m'entend de loin !", answer: 'armure', wrong: ['armures', 'armoire', 'arbre'], pt: 'A armadura dele range a cada passo. Dá para me ouvir de longe!' },
          { speaker: 'them', text: "Un peu d'huile, et vous chanterez moins. Marchez jusqu'au miroir.", pt: 'Um pouco de óleo, e o senhor vai cantar menos. Ande até o espelho.' },
          { speaker: 'you', text: "Un ____ sans cheval, c'est un piéton. Où sont les chevaux ?", answer: 'chevalier', wrong: ['chevaliers', 'cheville', 'cheveu'], pt: 'Um cavaleiro sem cavalo é um pedestre. Onde ficam os cavalos?' },
          { speaker: 'them', text: 'Au garage. Ils ont pris le bus jaune pour un cheval.', pt: 'Na garagem. Eles acharam que o ônibus amarelo era um cavalo.' },
          { speaker: 'you', text: "Je peux m'asseoir ?", pt: 'Posso me sentar?', wrong: ["Je peux m'assois ?", "Je peux s'asseoir ?", "Je peut m'asseoir ?"] },
          { speaker: 'them', text: "S'asseoir, oui. Se relever, c'est une autre histoire.", pt: 'Sentar, sim. Levantar é outra história.' },
          { speaker: 'you', text: 'Un bon ____ sait où sont les clés. Vous en avez un ?', answer: 'écuyer', wrong: ['écuyers', 'école', 'échec'], pt: 'Um bom escudeiro sabe onde estão as chaves. O senhor tem um?' },
          { speaker: 'them', text: "Mon neveu, dix euros de l'heure. Il est au lycée.", pt: 'O meu sobrinho, dez euros por hora. Está na escola.' },
          { speaker: 'you', text: 'Et pour manger, on fait comment ?', pt: 'E para comer, como se faz?', wrong: ['Et pour manger, on fais comment ?', 'Et pour mange, on fait comment ?', 'Et pour manger, on faire comment ?'] },
          { speaker: 'them', text: 'On ouvre la petite fenêtre. Avec une paille.', pt: 'A gente abre a janelinha. Com um canudo.' },
          { speaker: 'you', text: "Le ____ cuit pendant six heures. À la paille, c'est dommage !", answer: 'cassoulet', wrong: ['cassoulets', 'casserole', 'casque'], pt: 'O cassoulet cozinha por seis horas. De canudo, que pena!' },
          { speaker: 'them', text: "Vous avez raison, c'est un crime. Combien vous offrez ?", pt: 'Tem razão, é um crime. Quanto o senhor oferece?' },
          { speaker: 'you', text: 'Cent euros, et vous me libérez tout de suite.', pt: 'Cem euros, e o senhor me solta agora mesmo.', wrong: ['Cent euros, et vous libérez me tout de suite.', 'Cent euro, et vous me libérez tout de suite.', 'Cents euros, et vous me libérez toute de suite.'] },
          { speaker: 'them', text: "Cent euros ?! C'est une rançon, pas un prix !", pt: 'Cem euros?! Isso é um resgate, não um preço!' },
          { speaker: 'you', text: "Au cinquième bol de cassoulet, j'ai dû rendre les ____.", answer: 'armes', wrong: ['larmes', 'arbres', 'arrêts'], pt: 'Na quinta tigela de cassoulet, tive de entregar os pontos.' },
          { speaker: 'them', text: "Rendre l'armure, plutôt ! Il reste une boucle, dans le dos...", pt: 'Entregar a armadura, isso sim! Falta uma fivela, nas costas...' },
          { speaker: 'you', text: 'Le sommeil est ____ après le cassoulet. Moi, je me rends.', answer: 'invincible', wrong: ['invincibles', 'invisible', 'inoubliable'], pt: 'O sono é invencível depois do cassoulet. Eu me rendo.' },
          { speaker: 'them', text: 'Gardez le casque, alors. Il vous va bien. Et il cache le nez.', pt: 'Fique com o elmo, então. Combina com o senhor. E esconde o nariz.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Dame Carcas soutient que la ruse vaut mieux que la force. Toi, tu défends la vérité.',
      scenePt: 'A Dama Carcas sustenta que a astúcia vale mais que a força. Você defende a verdade.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Qui veut passer mon pont ? Un argument, vite. Le cochon s'impatiente.", pt: 'Quem quer passar pela minha ponte? Um argumento, rápido. O porco está perdendo a paciência.' },
        { speaker: 'you', text: 'Un ____ rouillé, coincé à moitié. Votre pont ne ferme plus, madame.', answer: 'pont-levis', wrong: ['ponts-levis', 'poterie', 'porte'], pt: 'Uma ponte levadiça enferrujada, emperrada na metade. A sua ponte não fecha mais, senhora.' },
        { speaker: 'them', text: 'Bon argument. Entre. Tu connais mon histoire ?', pt: 'Bom argumento. Entre. Conhece a minha história?' },
        { speaker: 'you', text: "Vous avez nourri un porc, puis vous l'avez jeté du mur.", pt: 'A senhora alimentou um porco e depois o jogou da muralha.', wrong: ["Vous avez nourri un porc, puis vous avez l'jeté du mur.", "Vous avez nourrir un porc, puis vous l'avez jeté du mur.", "Vous êtes nourri un porc, puis vous l'avez jeté du mur."] },
        { speaker: 'them', text: "Notre dernier porc, avec notre dernier blé. Charlemagne a cru qu'on était riches. Il est parti !", pt: 'O nosso último porco, com o nosso último trigo. Carlos Magno achou que éramos ricos. Foi embora!' },
        { speaker: 'you', text: 'Le faux marquis adore jeter de la ____ aux yeux.', answer: 'poudre', wrong: ['poutre', 'foudre', 'poule'], pt: 'O falso marquês adora jogar areia nos olhos dos outros.' },
        { speaker: 'them', text: 'Marquis, peut-être. Mais ville sauvée ! Le mensonge a plus de force que mille épées.', pt: 'Marquês, pode ser. Mas a cidade foi salva! A mentira tem mais força que mil espadas.' },
        { speaker: 'you', text: 'Et si Charlemagne avait découvert la vérité ?', pt: 'E se Carlos Magno tivesse descoberto a verdade?', wrong: ['Et si Charlemagne aurait découvert la vérité ?', 'Et si Charlemagne avait découvrir la vérité ?', 'Et si Charlemagne était découvert la vérité ?'] },
        { speaker: 'them', text: "J'avais un deuxième plan. Une poule très bien nourrie.", pt: 'Eu tinha um segundo plano. Uma galinha muito bem alimentada.' },
        { speaker: 'you', text: "Une ____ ennemie prévient avant d'attaquer. Lui, il ne savait rien.", answer: 'loyale', wrong: ['loyal', 'loyaux', 'loyauté'], pt: 'Uma inimiga leal avisa antes de atacar. Ele não sabia de nada.' },
        { speaker: 'them', text: 'Loyale ! Après cinq ans devant ma porte ? Il mangeait MES pommes !', pt: 'Leal! Depois de cinco anos na minha porta? Ele comia as MINHAS maçãs!' },
        { speaker: 'you', text: 'Pendant la ____, on mangeait les racines. Vous lui avez dit la vérité, au moins, à votre peuple ?', answer: 'famine', wrong: ['famines', 'farine', 'famille'], pt: 'Durante a fome, a gente comia as raízes. A senhora ao menos disse a verdade ao seu povo?' },
        { speaker: 'them', text: "Au peuple, toujours. À l'ennemi, jamais. Voilà ma règle.", pt: 'Ao povo, sempre. Ao inimigo, nunca. Essa é a minha regra.' },
        { speaker: 'you', text: "Ça, c'est une bonne règle.", pt: 'Essa é uma boa regra.', wrong: ["Ça, c'est un bon règle.", "Ça, c'est une bon règle.", "Ça, est c'est une bonne règle."] },
        { speaker: 'them', text: "Alors, tu es d'accord ! Le pont est à toi.", pt: 'Então você concorda! A ponte é sua.' },
        { speaker: 'you', text: "L'____ révèle les vrais amis. Et le cochon, on l'a remercié ?", answer: 'adversité', wrong: ['adversités', 'adversaire', 'adresse'], pt: 'A adversidade revela os verdadeiros amigos. E o porco, alguém agradeceu a ele?' },
        { speaker: 'them', text: 'Il a sa statue ? Non... Tu viens de me faire honte.', pt: 'Ele tem estátua? Não... Você acaba de me deixar com vergonha.' },
        { speaker: 'you', text: "Sur son ____ : un porc et trois saucisses. C'est déjà un merci.", answer: 'blason', wrong: ['blasons', 'blague', 'bloc'], pt: 'No brasão dela: um porco e três linguiças. Já é um agradecimento.' },
        { speaker: 'them', text: 'Tu parles bien, voyageur. Et la vérité, tu la dis toujours ?', pt: 'Você fala bem, viajante. E a verdade, você sempre diz?' },
        { speaker: 'you', text: "Ils ont payé la ____ en saucissons. C'était un petit mensonge.", answer: 'rançon', wrong: ['rançons', 'raison', 'rayon'], pt: 'Pagaram o resgate em salames. Foi uma mentirinha.' },
        { speaker: 'them', text: "Les saucisses, c'était une erreur du peintre. Je vais les effacer.", pt: 'As linguiças foram um erro do pintor. Vou apagá-las.' },
      ],
    },
    {
      scene: 'Un seigneur voisin veut acheter la ville pour en faire un parc. Tu négocies aux côtés de Dame Carcas.',
      scenePt: 'Um senhor vizinho quer comprar a cidade para fazer um parque. Você negocia ao lado da Dama Carcas.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Il est là, en bas, avec un contrat de trois cents pages. Parle-lui.', pt: 'Ele está lá embaixo, com um contrato de trezentas páginas. Fale com ele.' },
        { speaker: 'you', text: "Bonjour ! La ville n'est pas à vendre.", pt: 'Bom dia! A cidade não está à venda.', wrong: ["Bonjour ! La ville n'est pas à vends.", "Bonjour ! La ville n'a pas à vendre.", "Bonjour ! La ville n'est pas de vendre."] },
        { speaker: 'them', text: 'Il offre un million et des montagnes russes. Des montagnes russes !', pt: 'Ele oferece um milhão e uma montanha-russa. Uma montanha-russa!' },
        { speaker: 'you', text: 'Une forteresse ____, avec un ascenseur. Même pour un million.', answer: 'imprenable', wrong: ['imprenables', 'imperméable', 'imprévisible'], pt: 'Uma fortaleza inexpugnável, com elevador. Até por um milhão.' },
        { speaker: 'them', text: "Bien dit ! Il dit qu'il va encercler la ville. Avec des bus.", pt: 'Muito bem! Ele diz que vai cercar a cidade. Com ônibus.' },
        { speaker: 'you', text: 'Le ____ de cassoulet tient dix ans. Prenez votre temps !', answer: 'stock', wrong: ['stocks', 'stylo', 'style'], pt: 'O estoque de cassoulet dura dez anos. Não tenha pressa!' },
        { speaker: 'them', text: 'Dix ans ! Il devient vert. Il propose deux millions.', pt: 'Dez anos! Ele está ficando verde. Oferece dois milhões.' },
        { speaker: 'you', text: 'Une petite ville peut tenir ____ à un empereur.', answer: 'tête', wrong: ['bête', 'têtes', 'tente'], pt: 'Uma cidade pequena pode enfrentar um imperador.' },
        { speaker: 'them', text: "Il demande où est l'empereur. Il n'est pas très malin.", pt: 'Ele está perguntando onde está o imperador. Não é muito esperto.' },
        { speaker: 'you', text: 'Dites-moi, vous avez déjeuné, monsieur ?', pt: 'Diga-me, o senhor já almoçou?', wrong: ['Dites-moi, vous êtes déjeuné, monsieur ?', 'Disez-moi, vous avez déjeuné, monsieur ?', 'Dites-moi, vous avez déjeuner, monsieur ?'] },
        { speaker: 'them', text: "Non ! Il n'a mangé que des chips depuis hier.", pt: 'Não! Só comeu salgadinho desde ontem.' },
        { speaker: 'you', text: "Au buffet, c'est chacun pour soi et ____ pour tous.", answer: 'Dieu', wrong: ['deux', 'Dieux', 'lieu'], pt: 'No bufê é cada um por si e Deus por todos.' },
        { speaker: 'them', text: 'Il répond : « Exactement ! » Mais son ventre crie plus fort.', pt: 'Ele responde: "Exatamente!". Mas a barriga dele grita mais alto.' },
        { speaker: 'you', text: 'Les ____ arrivent toujours à midi pile. La table est mise !', answer: 'affamés', wrong: ['affamé', 'affamée', 'affaire'], pt: 'Os famintos sempre chegam ao meio-dia em ponto. A mesa está posta!' },
        { speaker: 'them', text: "Il sent l'odeur du four... Il pose son contrat !", pt: 'Ele está sentindo o cheiro do forno... Largou o contrato!' },
        { speaker: 'you', text: "La ____ a duré le temps d'un café. Montez, il est encore chaud !", answer: 'trêve', wrong: ['trêves', 'tresse', 'trace'], pt: 'A trégua durou o tempo de um café. Suba, ainda está quente!' },
        { speaker: 'them', text: 'Il monte ! Sans ses avocats ! Quelle victoire !', pt: 'Ele está subindo! Sem os advogados! Que vitória!' },
        { speaker: 'you', text: "Vous voyez ? J'ai dit la vérité, et ça a marché.", pt: 'Está vendo? Eu disse a verdade e funcionou.', wrong: ["Vous voyez ? J'ai dis la vérité, et ça a marché.", "Vous voyez ? J'ai dit le vérité, et ça a marché.", "Vous voyez ? J'ai dit la vérité, et ça est marché."] },
        { speaker: 'them', text: "La vérité et un cassoulet. C'est presque de la ruse.", pt: 'A verdade e um cassoulet. É quase astúcia.' },
        { speaker: 'you', text: 'Un pour tous, tous pour un !', pt: 'Um por todos, todos por um!', wrong: ['Un pour tout, tous pour un !', 'Un pour tous, tout pour un !', 'Une pour tous, tous pour une !'] },
        { speaker: 'them', text: 'Retiens cette phrase, voyageur. On te la demandera à Paris.', pt: 'Guarde essa frase, viajante. Vão pedi-la a você em Paris.' },
      ],
    },
  ],
}
