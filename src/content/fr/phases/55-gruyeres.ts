import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 55: Gruyères. Cheese making, the farm, fondue and a few aliens.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:05'].boss

export const phase55: Phase = {
  id: 'fr:b2:05',
  number: 55,
  cefr: 'B2',
  city: 'Gruyères',
  region: 'Suíça',
  arrival: 'Uma vaca com um sino enorme olha para o micro-ônibus com ar de fiscal. O cheiro de queijo derretido entra pela janela e se instala no banco da frente. No céu, uma luz redonda pisca, mas todos fingem que não viram.',
  senses: [
    s('fromager', 'noun', {
      definition: 'personne qui transforme le lait et le vend',
      definitionPt: 'pessoa que transforma o leite e o vende',
      translationPt: 'queijeiro', english: 'cheesemaker', gender: 'm', topics: ['food', 'work'],
      examples: [
        x('Le ____ se lève à quatre heures.', 'fromager', 'O queijeiro acorda às quatro.'),
        x("La ____ m'a fait goûter six morceaux.", 'fromagère', 'A queijeira me fez provar seis pedaços.', 'pc'),
        x('Deux ____ se disputent une meule.', 'fromagers', 'Dois queijeiros disputam uma roda de queijo.'),
      ],
      explanation: {
        lead: 'De **fromage**. A loja é **une fromagerie**.',
        blocks: [
          block('-er, -erie', 'Quem faz e onde.', [
            ['le **boulanger**, la **boulangerie**', 'o padeiro, a padaria'],
          ]),
        ],
      },
    }),
    s('traire', 'verb', {
      definition: "tirer le lait d'une vache",
      definitionPt: 'tirar o leite de uma vaca',
      translationPt: 'ordenhar', english: 'to milk', topics: ['animals', 'actions'],
      examples: [
        x('Il ____ ses vaches en chantant.', 'trait', 'Ele ordenha as vacas cantando.'),
        x('Tu sais ____ une chèvre ?', 'traire', 'Você sabe ordenhar uma cabra?', 'inf'),
        x("On a ____ la noire avant l'aube.", 'trait', 'Ordenhamos a preta antes do amanhecer.', 'pc'),
      ],
      explanation: {
        lead: 'Passado igual ao presente: **il trait**, **il a trait**.',
        blocks: [
          block('A família', 'Você vai reconhecer.', [
            ['dis**traire**, ex**traire**', 'distrair, extrair'],
          ]),
        ],
      },
    }),
    s('tartiner', 'verb', {
      definition: 'étaler sur du pain',
      definitionPt: 'espalhar no pão',
      translationPt: 'passar no pão', english: 'to spread', topics: ['food', 'actions'],
      examples: [
        x('Elle ____ son pain de miel.', 'tartine', 'Ela passa mel no pão.'),
        x("J'ai ____ les deux côtés, chut !", 'tartiné', 'Passei dos dois lados, silêncio!', 'pc'),
        x('Ce fromage est facile à ____.', 'tartiner', 'Este queijo é fácil de passar no pão.', 'inf'),
      ],
      explanation: {
        lead: 'De **tartine**, a fatia de pão com alguma coisa em cima.',
        blocks: [
          block('A fatia', 'O café da manhã francês.', [
            ['une **tartine** de beurre', 'uma fatia de pão com manteiga'],
          ]),
        ],
      },
    }),
    s('affiner', 'verb', {
      definition: 'laisser un fromage devenir meilleur avec le temps ; aussi, rendre plus précis',
      definitionPt: 'deixar um queijo melhorar com o tempo; também, tornar mais preciso',
      translationPt: 'curar, refinar', english: 'to mature, to refine', topics: ['food', 'actions'],
      examples: [
        x("On l'____ douze mois dans une cave.", 'affine', 'A gente o cura por doze meses numa adega.'),
        x('Il a ____ sa technique.', 'affiné', 'Ele refinou a técnica.', 'pc'),
        x('Il faut ____ ce plan.', 'affiner', 'É preciso refinar este plano.', 'inf'),
      ],
      explanation: {
        lead: "Dentro está **fin**, fino. Quem cuida da cura é **l'affineur**.",
        blocks: [
          block('A profissão', 'Escova queijo o dia inteiro.', [
            ['un maître **affineur**', 'um mestre da cura'],
          ]),
        ],
      },
    }),
    s('mûrir', 'verb', {
      definition: 'devenir bon à manger ; aussi, devenir adulte',
      definitionPt: 'ficar bom para comer; também, tornar-se adulto',
      translationPt: 'amadurecer', english: 'to ripen', topics: ['food', 'nature'],
      examples: [
        x('Les tomates ____ sur la fenêtre.', 'mûrissent', 'Os tomates amadurecem na janela.'),
        x('Ce fromage doit encore ____.', 'mûrir', 'Este queijo ainda precisa amadurecer.', 'inf'),
        x('Tu as ____, mon garçon !', 'mûri', 'Você amadureceu, rapaz!', 'pc'),
      ],
      explanation: {
        lead: 'De **mûr**, maduro, com chapéu. Sem chapéu, **un mur** é uma parede.',
        blocks: [
          block('Maduro ou parede', 'O acento salva.', [
            ['un fruit **mûr**, un **mur**', 'uma fruta madura, uma parede'],
          ]),
        ],
      },
    }),
    s('moisir', 'verb', {
      definition: "s'abîmer et se couvrir de taches vertes",
      definitionPt: 'estragar e cobrir-se de manchas verdes',
      translationPt: 'mofar', english: 'to go moldy', topics: ['food', 'home'],
      examples: [
        x('Le pain ____ en trois jours.', 'moisit', 'O pão mofa em três dias.'),
        x('Le citron a ____ derrière le lait.', 'moisi', 'O limão mofou atrás do leite.', 'pc'),
        x('Je ne vais pas ____ ici !', 'moisir', 'Não vou ficar mofando aqui!', 'inf'),
      ],
      explanation: {
        lead: 'Como nós: quem espera demais também **moisit**.',
        blocks: [
          block('Mofar de esperar', 'Impaciência.', [
            ['on va **moisir** ici', 'a gente vai mofar aqui'],
          ]),
        ],
      },
    }),
    s('râper', 'verb', {
      definition: 'réduire un aliment en petits morceaux avec un outil',
      definitionPt: 'reduzir um alimento a pedacinhos com uma ferramenta',
      translationPt: 'ralar', english: 'to grate', topics: ['food', 'actions'],
      examples: [
        x('____ deux cents grammes de gruyère.', 'Râpe', 'Rale duzentos gramas de gruyère.', 'i'),
        x('Je me suis ____ le doigt !', 'râpé', 'Ralei o dedo!', 'pc'),
        x('On ____ le fromage au dernier moment.', 'râpe', 'A gente rala o queijo no último momento.'),
      ],
      explanation: {
        lead: 'No mercado, em saquinho: **du fromage râpé**, ou só **du râpé**.',
        blocks: [
          block('A ferramenta', 'Cuidado com os dedos.', [
            ['une **râpe** à fromage', 'um ralador de queijo'],
          ]),
        ],
      },
    }),
    s('digérer', 'verb', {
      definition: "transformer ce qu'on a mangé dans le ventre ; aussi, accepter avec peine",
      definitionPt: 'transformar na barriga o que se comeu; também, aceitar com dificuldade',
      translationPt: 'digerir', english: 'to digest', topics: ['health', 'food'],
      examples: [
        x("Je ____ encore la raclette d'hier.", 'digère', 'Ainda estou digerindo a raclette de ontem.'),
        x("Il n'a jamais ____ cette défaite.", 'digéré', 'Ele nunca digeriu essa derrota.', 'pc'),
        x('Marche un peu pour ____.', 'digérer', 'Ande um pouco para fazer a digestão.', 'inf'),
      ],
      explanation: {
        lead: '**Je digère**, **nous digérons**: o acento vira, como em **préférer**.',
        blocks: [
          block('Depois do almoço', 'Desculpa para dormir.', [
            ['la **digestion**', 'a digestão'],
          ]),
        ],
      },
    }),
    s('étable', 'noun', {
      definition: 'bâtiment où dorment les vaches',
      definitionPt: 'construção onde dormem as vacas',
      translationPt: 'estábulo', english: 'cowshed', gender: 'f', topics: ['animals', 'places'],
      examples: [
        x("Il fait bon dans l'____.", 'étable', 'Está gostoso no estábulo.'),
        x("Vingt vaches rentrent à l'____.", 'étable', 'Vinte vacas voltam ao estábulo.'),
        x('Les ____ suisses ont des fleurs aux fenêtres !', 'étables', 'Os estábulos suíços têm flores nas janelas!'),
      ],
      explanation: {
        lead: "É só das vacas. A dos cavalos é **l'écurie**.",
        blocks: [
          block('Cada um na sua casa', 'Vaca e cavalo.', [
            ["l'**écurie** des chevaux", 'a cocheira dos cavalos'],
          ]),
        ],
      },
    }),
    s('pâturage', 'noun', {
      definition: "terrain d'herbe pour les animaux",
      definitionPt: 'terreno de capim para os animais',
      translationPt: 'pasto, pastagem', english: 'pasture', gender: 'm', topics: ['animals', 'nature'],
      examples: [
        x('Les vaches montent au ____ en juin.', 'pâturage', 'As vacas sobem para o pasto em junho.'),
        x('Un ____ avec vue sur le château.', 'pâturage', 'Um pasto com vista para o castelo.'),
        x("L'herbe des ____ parfume le lait.", 'pâturages', 'O capim dos pastos perfuma o leite.'),
      ],
      explanation: {
        lead: 'Mais um **-age** masculino.',
        blocks: [
          block('O verbo', 'Da vaca feliz.', [
            ['les vaches **broutent**', 'as vacas pastam'],
          ]),
        ],
      },
    }),
    s('prairie', 'noun', {
      definition: "grand terrain couvert d'herbe",
      definitionPt: 'grande terreno coberto de capim',
      translationPt: 'campina, pradaria', english: 'meadow', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ est pleine de fleurs jaunes.', 'prairie', 'A campina está cheia de flores amarelas.'),
        x('On a dormi dans une ____.', 'prairie', 'Dormimos numa campina.', 'pc'),
        x('Des ronds bizarres dans les ____...', 'prairies', 'Círculos estranhos nas campinas...'),
      ],
      explanation: {
        lead: 'Menor que ela é **un pré**. O faroeste também usa **la prairie**.',
        blocks: [
          block('O pequeno', 'Uma sílaba.', [
            ['un **pré** derrière la maison', 'um prado atrás da casa'],
          ]),
        ],
      },
    }),
    s('meule', 'noun', {
      definition: 'gros fromage rond',
      definitionPt: 'queijo grande e redondo',
      translationPt: 'roda de queijo', english: 'wheel of cheese', gender: 'f', topics: ['food'],
      examples: [
        x('Une ____ pèse trente-cinq kilos.', 'meule', 'Uma roda pesa trinta e cinco quilos.'),
        x('Il retourne ses ____ chaque jour.', 'meules', 'Ele vira as rodas de queijo todos os dias.'),
        x('La ____ roule vers le village !', 'meule', 'A roda de queijo está rolando para a vila!'),
      ],
      explanation: {
        lead: 'Também é a pedra do moinho e o monte de feno, tudo redondo.',
        blocks: [
          block('No campo', 'O quadro de Monet.', [
            ['une **meule** de foin', 'um monte de feno'],
          ]),
        ],
      },
    }),
    s('fondue', 'noun', {
      definition: "plat de fromage chaud où l'on trempe du pain",
      definitionPt: 'prato de queijo quente onde se mergulha o pão',
      translationPt: 'fondue', english: 'fondue', gender: 'f', topics: ['food'],
      examples: [
        x('Une ____ pour deux, et trois fourchettes.', 'fondue', 'Uma fondue para dois e três garfos.'),
        x('La ____ se mange même en été.', 'fondue', 'Fondue se come até no verão.'),
        x("Les ____ d'Alphonse sont célèbres.", 'fondues', 'As fondues de Alphonse são famosas.'),
      ],
      explanation: {
        lead: 'Vem de **fondre**, derreter: "a derretida". Por isso é feminino.',
        blocks: [
          block('Quem perde o pão', 'Paga a rodada.', [
            ['tu as perdu ton **pain** !', 'você perdeu o pão!'],
          ]),
        ],
      },
    }),
    s('raclette', 'noun', {
      definition: 'fromage chaud servi sur des pommes de terre',
      definitionPt: 'queijo quente servido sobre batatas',
      translationPt: 'raclette', english: 'raclette', gender: 'f', topics: ['food'],
      examples: [
        x('Soirée ____, apporte ton appétit !', 'raclette', 'Noite de raclette, traga o seu apetite!'),
        x('La ____ réunit les familles.', 'raclette', 'A raclette reúne as famílias.'),
        x('Trois ____ cette semaine, sans regret.', 'raclettes', 'Três raclettes esta semana, sem arrependimento.'),
      ],
      explanation: {
        lead: 'Do verbo **racler**, raspar: raspa-se o queijo derretido.',
        blocks: [
          block('Raspar', 'O verbo do nome.', [
            ['**racler** le fond du plat', 'raspar o fundo da travessa'],
          ]),
        ],
      },
    }),
    s('caquelon', 'noun', {
      definition: 'petite marmite pour la fondue',
      definitionPt: 'panelinha para a fondue',
      translationPt: 'panela de fondue', english: 'fondue pot', gender: 'm', topics: ['home', 'food'],
      examples: [
        x("Frotte le ____ avec de l'ail.", 'caquelon', 'Esfregue alho na panela de fondue.', 'i'),
        x('Le ____ est au milieu de la table.', 'caquelon', 'A panela de fondue está no meio da mesa.'),
        x("Deux ____ pour dix personnes, c'est la guerre.", 'caquelons', 'Duas panelas para dez pessoas, é guerra.'),
      ],
      explanation: {
        lead: 'Palavra suíça. O queijo tostado do fundo é **la religieuse**, e todos brigam por ela.',
        blocks: [
          block('O fundo', 'A freira?', [
            ['la **religieuse**', 'a casquinha do fundo'],
          ]),
        ],
      },
    }),
    s('moisissure', 'noun', {
      definition: 'taches vertes sur un aliment abîmé',
      definitionPt: 'manchas verdes num alimento estragado',
      translationPt: 'mofo', english: 'mold', gender: 'f', topics: ['food', 'home'],
      examples: [
        x('Il y a de la ____ sur le pain.', 'moisissure', 'Há mofo no pão.'),
        x('Cette ____ est bonne, elle est chère !', 'moisissure', 'Este mofo é bom, é caro!'),
        x('Les ____ bleues du roquefort.', 'moisissures', 'Os mofos azuis do roquefort.'),
      ],
      explanation: {
        lead: 'Do verbo **moisir**. Em queijo, às vezes é o melhor pedaço.',
        blocks: [
          block('Bom ou ruim?', 'Pergunte ao queijeiro.', [
            ['un fromage **bleu**', 'um queijo azul'],
          ]),
        ],
      },
    }),
    s('parfumé', 'adjective', {
      definition: 'qui sent bon ; aussi, qui a le goût de quelque chose',
      definitionPt: 'que cheira bem; também, que tem gosto de algo',
      translationPt: 'perfumado, com sabor', english: 'scented', topics: ['descriptions', 'food'],
      examples: [
        x("Un beurre ____ à l'ail.", 'parfumé', 'Uma manteiga com sabor de alho.'),
        x('La cuisine est toute ____.', 'parfumée', 'A cozinha está toda perfumada.'),
        x('Des glaces ____ au foin, si, si !', 'parfumées', 'Sorvetes com sabor de feno, é sério!'),
      ],
      explanation: {
        lead: 'Numa sorveteria, **le parfum** é o sabor!',
        blocks: [
          block('Na sorveteria', 'A pergunta de sempre.', [
            ['quel **parfum** ?', 'qual sabor?'],
          ]),
        ],
      },
    }),
    s('crémeux', 'adjective', {
      definition: 'doux et épais dans la bouche',
      definitionPt: 'macio e espesso na boca',
      translationPt: 'cremoso', english: 'creamy', topics: ['food', 'descriptions'],
      examples: [
        x('Un fromage ____ à cœur.', 'crémeux', 'Um queijo cremoso até o centro.'),
        x('La soupe est bien ____.', 'crémeuse', 'A sopa está bem cremosa.'),
        x('Des yaourts ____ de la ferme.', 'crémeux', 'Iogurtes cremosos da fazenda.'),
      ],
      explanation: {
        lead: 'De **crème**: o acento muda de lado, **crémeux**.',
        blocks: [
          block('Crème', 'Você já pediu uma.', [
            ['un café **crème**', 'um café com leite'],
          ]),
        ],
      },
    }),
    s('coulant', 'adjective', {
      definition: 'presque liquide',
      definitionPt: 'quase líquido',
      translationPt: 'mole, cremoso', english: 'runny', topics: ['food', 'descriptions'],
      examples: [
        x("J'aime le camembert bien ____.", 'coulant', 'Gosto do camembert bem mole.'),
        x('Un gâteau au cœur ____.', 'coulant', 'Um bolo de recheio derretido.'),
        x('Des œufs ____ sur du pain grillé.', 'coulants', 'Ovos moles sobre pão torrado.'),
      ],
      explanation: {
        lead: 'De **couler**, escorrer. Pessoa **coulante** é a que deixa passar tudo.',
        blocks: [
          block('Nó', 'Cuidado com ele.', [
            ['un nœud **coulant**', 'um nó corrediço'],
          ]),
        ],
      },
    }),
    s('indigeste', 'adjective', {
      definition: 'difficile pour le ventre ; aussi, difficile à lire',
      definitionPt: 'difícil para a barriga; também, difícil de ler',
      translationPt: 'indigesto', english: 'indigestible', topics: ['food', 'health'],
      examples: [
        x("La fondue le soir, c'est ____.", 'indigeste', 'Fondue à noite é indigesta.'),
        x('Ce contrat est ____.', 'indigeste', 'Este contrato é indigesto.'),
        x('Des repas ____ mais délicieux.', 'indigestes', 'Refeições indigestas, mas deliciosas.'),
      ],
      explanation: {
        lead: 'A noite ruim depois é **une indigestion**.',
        blocks: [
          block('Comi demais', 'A confissão.', [
            ["j'ai eu une **indigestion**", 'tive uma indigestão'],
          ]),
        ],
      },
    }),
    s('extraterrestre', 'noun', {
      definition: "être qui vient d'une autre planète",
      definitionPt: 'ser que vem de outro planeta',
      translationPt: 'extraterrestre', english: 'alien', gender: 'm', topics: ['nature', 'people'],
      examples: [
        x('Un ____ a volé ma meule !', 'extraterrestre', 'Um extraterrestre roubou o meu queijo!', 'pc'),
        x('Les ____ préfèrent le lait entier.', 'extraterrestres', 'Os extraterrestres preferem leite integral.'),
        x("Ton cousin, c'est un ____.", 'extraterrestre', 'O seu primo é um extraterrestre.'),
      ],
      explanation: {
        lead: '**Terre** está no meio: fora da Terra. Todos os "r" contam.',
        blocks: [
          block('O nosso planeta', 'Com maiúscula.', [
            ['la **Terre** est ronde', 'a Terra é redonda'],
          ]),
        ],
      },
    }),
    s('créature', 'noun', {
      definition: 'être vivant, souvent étrange',
      definitionPt: 'ser vivo, muitas vezes estranho',
      translationPt: 'criatura', english: 'creature', gender: 'f', topics: ['nature', 'animals'],
      examples: [
        x("Une ____ verte boit dans l'étable.", 'créature', 'Uma criatura verde bebe no estábulo.'),
        x('Quelle étrange ____ !', 'créature', 'Que criatura estranha!'),
        x('Des ____ dansent sous la lune.', 'créatures', 'Criaturas dançam sob a lua.'),
      ],
      explanation: {
        lead: 'Os museus vivem delas: o Alien nasceu num ateliê suíço.',
        blocks: [
          block('Quem cria', 'A família.', [
            ['un **créateur** de monstres', 'um criador de monstros'],
          ]),
        ],
      },
    }),
    s('alpage', 'noun', {
      definition: "pré en haute montagne pour l'été",
      definitionPt: 'pasto de alta montanha para o verão',
      translationPt: 'pastagem alpina', english: 'mountain pasture', gender: 'm', topics: ['nature', 'animals'],
      examples: [
        x("On fait le fromage à l'____.", 'alpage', 'O queijo é feito na pastagem alpina.'),
        x('Les ____ ouvrent quand la neige fond.', 'alpages', 'As pastagens alpinas abrem quando a neve derrete.'),
        x("Il passe quatre mois seul à l'____.", 'alpage', 'Ele passa quatro meses sozinho na pastagem alpina.'),
      ],
      explanation: {
        lead: 'De **Alpes** + **-age**. A descida das vacas floridas, no outono, é uma festa.',
        blocks: [
          block('A descida', 'Com flores na cabeça.', [
            ['la **désalpe**', 'a descida do gado (na Suíça)'],
          ]),
        ],
      },
    }),
    s('appellation', 'noun', {
      definition: "nom protégé d'un produit de région",
      definitionPt: 'nome protegido de um produto de região',
      translationPt: 'denominação', english: 'designation', gender: 'f', topics: ['food', 'money'],
      examples: [
        x("Cette ____ protège le fromage d'ici.", 'appellation', 'Esta denominação protege o queijo daqui.'),
        x('Une ____ vieille de vingt ans.', 'appellation', 'Uma denominação de vinte anos.'),
        x('Les ____ se défendent au tribunal.', 'appellations', 'As denominações se defendem no tribunal.'),
      ],
      explanation: {
        lead: 'No rótulo, **AOP**: "appellation d\'origine protégée".',
        blocks: [
          block('No rótulo', 'O carimbo amarelo e vermelho.', [
            ['**origine** protégée', 'origem protegida'],
          ]),
        ],
      },
    }),
    s('étiquette', 'noun', {
      definition: 'petit papier avec le prix ou le nom ; aussi, règles de politesse',
      definitionPt: 'papelzinho com o preço ou o nome; também, regras de educação',
      translationPt: 'etiqueta, rótulo', english: 'label', gender: 'f', topics: ['money', 'greetings'],
      examples: [
        x("Lis l'____ avant d'acheter.", 'étiquette', 'Leia o rótulo antes de comprar.', 'i'),
        x("L'____ dit douze mois, mon nez dit vingt.", 'étiquette', 'O rótulo diz doze meses, o meu nariz diz vinte.'),
        x('Il colle des ____ sur tout.', 'étiquettes', 'Ele cola etiquetas em tudo.'),
      ],
      explanation: {
        lead: 'É dela que veio a nossa etiqueta, a de roupa e a de festa.',
        blocks: [
          block('O bilhete', 'Virou inglês.', [
            ['un **ticket** de caisse', 'um cupom de caixa'],
          ]),
        ],
      },
    }),
    s('producteur', 'noun', {
      definition: 'personne qui fait un aliment ou paie un film',
      definitionPt: 'pessoa que faz um alimento ou paga um filme',
      translationPt: 'produtor', english: 'producer', gender: 'm', topics: ['work', 'food'],
      examples: [
        x('Achète direct au ____.', 'producteur', 'Compre direto do produtor.', 'i'),
        x('Les ____ vendent sur la place.', 'producteurs', 'Os produtores vendem na praça.'),
        x('La ____ du film déteste le lait.', 'productrice', 'A produtora do filme detesta leite.'),
      ],
      explanation: {
        lead: 'Feminino **productrice**. Fazenda ou cinema, tanto faz.',
        blocks: [
          block('O que ele faz', 'Do campo.', [
            ['un **produit** de la ferme', 'um produto da fazenda'],
          ]),
        ],
      },
    }),
    s('goûteux', 'adjective', {
      definition: 'qui a beaucoup de goût',
      definitionPt: 'que tem muito sabor',
      translationPt: 'saboroso', english: 'flavorful', topics: ['food', 'descriptions'],
      examples: [
        x('Un lait ____, presque sucré.', 'goûteux', 'Um leite saboroso, quase doce.'),
        x('Cette tomate est ____, enfin une vraie !', 'goûteuse', 'Este tomate é saboroso, finalmente um de verdade!'),
        x('Des fromages vieux et ____.', 'goûteux', 'Queijos velhos e saborosos.'),
      ],
      explanation: {
        lead: 'De **goût**, sabor. O verbo é **goûter**, provar.',
        blocks: [
          block('Lanche', 'Às quatro da tarde.', [
            ["l'heure du **goûter**", 'a hora do lanche'],
          ]),
        ],
      },
    }),
    s('tranche', 'noun', {
      definition: 'morceau fin et plat',
      definitionPt: 'pedaço fino e chato',
      translationPt: 'fatia', english: 'slice', gender: 'f', topics: ['food'],
      examples: [
        x("Deux ____ de jambon, s'il vous plaît.", 'tranches', 'Duas fatias de presunto, por favor.'),
        x('Coupe-moi une ____, une petite.', 'tranche', 'Corte uma fatia para mim, pequena.', 'i'),
        x('La dernière ____ a disparu.', 'tranche', 'A última fatia desapareceu.', 'pc'),
      ],
      explanation: {
        lead: 'Presunto, idade e imposto vêm em **tranches**: fatias e faixas.',
        blocks: [
          block('Faixa', 'Também se corta a vida.', [
            ["une **tranche** d'âge", 'uma faixa etária'],
          ]),
        ],
      },
    }),
    s('enceinte', 'adjective', {
      definition: 'qui attend un bébé',
      definitionPt: 'que espera um bebê',
      translationPt: 'grávida', english: 'pregnant', topics: ['health', 'family'],
      examples: [
        x('La vache noire est ____ ? Non, elle est pleine !', 'enceinte', 'A vaca preta está grávida? Não, ela está prenhe!'),
        x('Ma sœur est ____ de six mois.', 'enceinte', 'A minha irmã está grávida de seis meses.'),
        x('Les femmes ____ évitent ce fromage.', 'enceintes', 'As mulheres grávidas evitam este queijo.'),
      ],
      explanation: {
        lead: 'Só para gente. Animal é **pleine**. Como nome, **une enceinte** é uma caixa de som!',
        blocks: [
          block('A caixa de som', 'A mesma palavra.', [
            ['une **enceinte** puissante', 'uma caixa de som potente'],
          ]),
        ],
      },
    }),
    s('louche', 'adjective', {
      definition: "qui n'inspire pas confiance",
      definitionPt: 'que não inspira confiança',
      translationPt: 'suspeito, estranho', english: 'shady', topics: ['descriptions', 'people'],
      examples: [
        x('Cette lumière est ____.', 'louche', 'Essa luz é suspeita.'),
        x('Un type ____ achète tout le lait.', 'louche', 'Um sujeito suspeito está comprando todo o leite.'),
        x("Des affaires ____ derrière l'étable.", 'louches', 'Negócios suspeitos atrás do estábulo.'),
      ],
      explanation: {
        lead: 'Como nome, **une louche** é a concha da sopa!',
        blocks: [
          block('Na cozinha', 'A outra.', [
            ['une **louche** de soupe', 'uma concha de sopa'],
          ]),
        ],
      },
    }),
    s('envahisseur', 'noun', {
      definition: 'celui qui entre de force dans un pays',
      definitionPt: 'aquele que entra à força num país',
      translationPt: 'invasor', english: 'invader', gender: 'm', topics: ['people'],
      examples: [
        x('Les ____ sont parmi nous.', 'envahisseurs', 'Os invasores estão entre nós.'),
        x('Un ____ à trois yeux demande du pain.', 'envahisseur', 'Um invasor de três olhos pede pão.'),
        x('Le château a arrêté les ____.', 'envahisseurs', 'O castelo deteve os invasores.', 'pc'),
      ],
      explanation: {
        lead: 'Do verbo **envahir**, com "h" no meio que não se ouve.',
        blocks: [
          block('O verbo', 'Turista também faz.', [
            ['les touristes **envahissent** la place', 'os turistas invadem a praça'],
          ]),
        ],
      },
    }),
    s('vaisseau', 'noun', {
      definition: 'grand bateau ancien ou engin spatial',
      definitionPt: 'grande barco antigo ou veículo espacial',
      translationPt: 'nave, navio', english: 'vessel, spaceship', gender: 'm', topics: ['transport'],
      examples: [
        x("Un ____ s'est posé dans le pré.", 'vaisseau', 'Uma nave pousou no prado.', 'pc'),
        x('Le ____ amiral du duc.', 'vaisseau', 'A nau capitânia do duque.'),
        x('Des ____ sanguins, dit le docteur.', 'vaisseaux', 'Vasos sanguíneos, diz o médico.'),
      ],
      explanation: {
        lead: 'Mar, espaço ou sangue: tudo é **vaisseau**. Louça é **la vaisselle**!',
        blocks: [
          block('Quase igual', 'Lavar a nave?', [
            ['faire la **vaisselle**', 'lavar a louça'],
          ]),
        ],
      },
    }),
    s('galaxie', 'noun', {
      definition: "immense groupe d'étoiles",
      definitionPt: 'imenso grupo de estrelas',
      translationPt: 'galáxia', english: 'galaxy', gender: 'f', topics: ['nature'],
      examples: [
        x('Le meilleur fromage de la ____.', 'galaxie', 'O melhor queijo da galáxia.'),
        x("Notre ____ s'appelle la Voie lactée.", 'galaxie', 'A nossa galáxia se chama Via Láctea.'),
        x('Des milliards de ____, et tu as perdu tes clés ici ?', 'galaxies', 'Bilhões de galáxias, e você perdeu as chaves aqui?'),
      ],
      explanation: {
        lead: '**La Voie lactée**: a via de leite. Combina com a cidade.',
        blocks: [
          block('De leite', 'O caminho branco.', [
            ['la **Voie** lactée', 'a Via Láctea'],
          ]),
        ],
      },
    }),
    s('soucoupe', 'noun', {
      definition: 'petite assiette sous une tasse',
      definitionPt: 'pratinho debaixo de uma xícara',
      translationPt: 'pires', english: 'saucer', gender: 'f', topics: ['home'],
      examples: [
        x('Pose ta tasse sur la ____.', 'soucoupe', 'Ponha a xícara no pires.', 'i'),
        x('Une ____ volante dans le ciel !', 'soucoupe', 'Um disco voador no céu!'),
        x('Des ____ en porcelaine de Limoges.', 'soucoupes', 'Pires de porcelana de Limoges.'),
      ],
      explanation: {
        lead: 'Disco voador é **une soucoupe volante**: um pires voador!',
        blocks: [
          block('A testemunha', 'Alphonse jura.', [
            ['une soucoupe **volante**', 'um disco voador'],
          ]),
        ],
      },
    }),
    s('laitier', 'adjective', {
      definition: 'fait avec du lait ou qui en donne',
      definitionPt: 'feito com leite ou que dá leite',
      translationPt: 'lácteo, leiteiro', english: 'dairy', topics: ['food', 'animals'],
      examples: [
        x('Les produits ____ sont au fond.', 'laitiers', 'Os laticínios ficam no fundo.'),
        x('Une vache ____ mange tout le temps.', 'laitière', 'Uma vaca leiteira come o tempo todo.'),
        x('Un régime sans produit ____ ? Ici ?', 'laitier', 'Uma dieta sem laticínio? Aqui?'),
      ],
      explanation: {
        lead: 'Feminino **laitière**. O quadro de Vermeer é **La Laitière**.',
        blocks: [
          block('No mercado', 'A placa.', [
            ['produits **laitiers**', 'laticínios'],
          ]),
        ],
      },
    }),
    s('gourmandise', 'noun', {
      definition: 'plaisir de manger ; aussi, petite chose sucrée',
      definitionPt: 'prazer de comer; também, docinho',
      translationPt: 'gula, guloseima', english: 'sweet tooth, treat', gender: 'f', topics: ['food', 'feelings'],
      examples: [
        x("Par ____, j'ai repris du dessert.", 'gourmandise', 'Por gula, repeti a sobremesa.', 'pc'),
        x('La ____ est un joli défaut.', 'gourmandise', 'A gula é um defeito bonito.'),
        x('Un sac plein de ____.', 'gourmandises', 'Um saco cheio de guloseimas.'),
      ],
      explanation: {
        lead: 'Dos sete pecados, é o único que os franceses contam com orgulho.',
        blocks: [
          block('A pessoa', 'Elogio ou queixa.', [
            ['tu es **gourmand** !', 'você é guloso!'],
          ]),
        ],
      },
    }),
    s('bouchée', 'noun', {
      definition: "quantité qu'on met dans la bouche",
      definitionPt: 'quantidade que se põe na boca',
      translationPt: 'bocado, mordida', english: 'mouthful', gender: 'f', topics: ['food'],
      examples: [
        x('Juste une ____ !', 'bouchée', 'Só uma mordida!'),
        x('À la dernière ____, il pleure.', 'bouchée', 'No último bocado, ele chora.'),
        x('Il avale le gâteau en trois ____.', 'bouchées', 'Ele engole o bolo em três bocados.'),
      ],
      explanation: {
        lead: 'De **bouche**. **Mettre les bouchées doubles**: acelerar o trabalho.',
        blocks: [
          block('Acelerar', 'Bocados em dobro.', [
            ['mettre les **bouchées** doubles', 'acelerar, dobrar o ritmo'],
          ]),
        ],
      },
    }),
    s('estomac', 'noun', {
      definition: "organe où va ce qu'on mange",
      definitionPt: 'órgão para onde vai o que se come',
      translationPt: 'estômago', english: 'stomach', gender: 'm', topics: ['health'],
      examples: [
        x("J'ai l'____ vide depuis midi.", 'estomac', 'Estou de estômago vazio desde o meio-dia.'),
        x('Une vache a quatre ____ ? Presque.', 'estomacs', 'A vaca tem quatro estômagos? Quase.'),
        x('Ces voyageurs ont un ____ solide.', 'estomac', 'Estes viajantes têm um estômago forte.'),
      ],
      explanation: {
        lead: 'O "c" final é mudo: "és-tô-má".',
        blocks: [
          block('Frio na barriga', 'Medo ou amor.', [
            ["avoir l'**estomac** noué", 'estar com um nó no estômago'],
          ]),
        ],
      },
    }),
    s('appétit', 'noun', {
      definition: 'envie de manger',
      definitionPt: 'vontade de comer',
      translationPt: 'apetite', english: 'appetite', gender: 'm', topics: ['food', 'health'],
      examples: [
        x("Le grand air donne de l'____.", 'appétit', 'O ar puro abre o apetite.'),
        x("Il a perdu l'____, c'est grave !", 'appétit', 'Ele perdeu o apetite, é grave!', 'pc'),
        x('Des petits ____ ? Pas à cette table.', 'appétits', 'Pouco apetite? Nesta mesa, não.'),
      ],
      explanation: {
        lead: 'Você diz desde o A1: **bon appétit !**',
        blocks: [
          block('De todo dia', 'Antes da primeira garfada.', [
            ['bon **appétit** !', 'bom apetite!'],
          ]),
        ],
      },
    }),
    s('portion', 'noun', {
      definition: 'part de nourriture pour une personne',
      definitionPt: 'parte de comida para uma pessoa',
      translationPt: 'porção', english: 'portion', gender: 'f', topics: ['food'],
      examples: [
        x('Les ____ sont énormes ici.', 'portions', 'As porções são enormes aqui.'),
        x('Une ____ de frites, et vite !', 'portion', 'Uma porção de batatas fritas, e rápido!'),
        x('Il a mangé ma ____ aussi.', 'portion', 'Ele comeu a minha porção também.', 'pc'),
      ],
      explanation: {
        lead: '"-tion" soa "ssiõ": "pór-ssiõ".',
        blocks: [
          block('Pedaço ou porção?', 'De bolo.', [
            ['une **part** de gâteau', 'um pedaço de bolo'],
          ]),
        ],
      },
    }),
    s('bouse', 'noun', {
      definition: 'ce que la vache laisse dans le pré',
      definitionPt: 'o que a vaca deixa no pasto',
      translationPt: 'bosta de vaca', english: 'cow pie', gender: 'f', topics: ['animals', 'nature'],
      examples: [
        x('Attention à la ____ !', 'bouse', 'Cuidado com a bosta de vaca!'),
        x("J'ai marché dans une ____ en sandales.", 'bouse', 'Pisei numa bosta de vaca de sandália.', 'pc'),
        x('Les ____ sèches servaient à se chauffer.', 'bouses', 'As bostas secas serviam para se aquecer.', 'im'),
      ],
      explanation: {
        lead: 'Só de vaca. A de cachorro, na calçada, é **une crotte**.',
        blocks: [
          block('Na cidade', 'Outro perigo.', [
            ['une **crotte** de chien', 'um cocô de cachorro'],
          ]),
        ],
      },
    }),
    s('sabot', 'noun', {
      definition: 'pied dur du cheval ou de la vache ; aussi, chaussure en bois',
      definitionPt: 'pé duro do cavalo ou da vaca; também, calçado de madeira',
      translationPt: 'casco, tamanco', english: 'hoof, clog', gender: 'm', topics: ['animals', 'clothes'],
      examples: [
        x('Le ____ de la vache est sur mon pied !', 'sabot', 'O casco da vaca está em cima do meu pé!'),
        x('Alphonse porte des ____ en bois.', 'sabots', 'Alphonse usa tamancos de madeira.'),
        x('On entend des ____ sur la route.', 'sabots', 'Ouvem-se cascos na estrada.'),
      ],
      explanation: {
        lead: 'Dizem que **sabotage** vem daí: tamancos jogados nas máquinas.',
        blocks: [
          block('Estacionou mal?', 'A trava da roda.', [
            ['un **sabot** sur la roue', 'uma trava na roda'],
          ]),
        ],
      },
    }),
    s('salaison', 'noun', {
      definition: 'viande conservée avec du sel',
      definitionPt: 'carne conservada com sal',
      translationPt: 'carne salgada, embutido', english: 'cured meat', gender: 'f', topics: ['food'],
      examples: [
        x('Une assiette de ____ et du pain noir.', 'salaisons', 'Um prato de embutidos e pão preto.'),
        x('La ____ pend au plafond.', 'salaison', 'A carne salgada está pendurada no teto.'),
        x('Il vend ses ____ au marché.', 'salaisons', 'Ele vende os seus embutidos na feira.'),
      ],
      explanation: {
        lead: 'De **sel**, sal. Acompanha a raclette, sempre.',
        blocks: [
          block('Salgado', 'O adjetivo.', [
            ["c'est trop **salé**", 'está salgado demais'],
          ]),
        ],
      },
    }),
    s('pot', 'noun', {
      definition: 'petit récipient ; aussi, verre pris entre amis',
      definitionPt: 'pequeno recipiente; também, bebida entre amigos',
      translationPt: 'pote, vaso', english: 'jar, pot', gender: 'm', topics: ['home', 'food'],
      examples: [
        x("Un ____ de crème double, s'il vous plaît.", 'pot', 'Um pote de creme duplo, por favor.'),
        x('On fait un ____ pour son départ.', 'pot', 'Vamos tomar algo para a despedida dele.'),
        x('Les ____ de fleurs tombent quand il vente.', 'pots', 'Os vasos de flores caem quando venta.'),
      ],
      explanation: {
        lead: 'O "t" é mudo: "pô". Você viu em **tourner autour du pot**.',
        blocks: [
          block('Sorte', 'Gíria simpática.', [
            ['avoir du **pot**', 'ter sorte'],
          ]),
        ],
      },
    }),
    s('palier', 'noun', {
      definition: 'espace plat entre deux escaliers ; aussi, étape',
      definitionPt: 'espaço plano entre duas escadas; também, etapa',
      translationPt: 'patamar', english: 'landing', gender: 'm', topics: ['home', 'places'],
      examples: [
        x('Ma voisine de ____ fait du yaourt.', 'palier', 'A minha vizinha de andar faz iogurte.'),
        x('Attends-moi sur le ____.', 'palier', 'Me espere no patamar.', 'i'),
        x('On monte par ____, sans se presser.', 'paliers', 'A gente sobe por etapas, sem pressa.'),
      ],
      explanation: {
        lead: '**Voisin de palier**: a porta em frente à sua.',
        blocks: [
          block('O vizinho', 'O mais próximo.', [
            ['mon voisin de **palier**', 'o meu vizinho de porta'],
          ]),
        ],
      },
    }),
    s('réaction', 'noun', {
      definition: "ce qu'on fait ou ressent en réponse",
      definitionPt: 'o que se faz ou sente em resposta',
      translationPt: 'reação', english: 'reaction', gender: 'f', topics: ['actions', 'feelings'],
      examples: [
        x('Quelle ____ devant la facture !', 'réaction', 'Que reação diante da conta!'),
        x('Sa première ____ a été de rire.', 'réaction', 'A primeira reação dele foi rir.', 'pc'),
        x('Les ____ chimiques du lait chaud.', 'réactions', 'As reações químicas do leite quente.'),
      ],
      explanation: {
        lead: 'Avião a jato é **un avion à réaction**.',
        blocks: [
          block('O verbo', 'Mexa-se!', [
            ['**réagis** !', 'reaja!'],
          ]),
        ],
      },
    }),
    s('bizarrement', 'adverb', {
      definition: "d'une façon étrange",
      definitionPt: 'de um jeito estranho',
      translationPt: 'estranhamente', english: 'strangely', topics: ['descriptions'],
      examples: [
        x('La vache me regarde ____.', 'bizarrement', 'A vaca está me olhando de um jeito estranho.', 'p', { wrong: ['largement', 'secrètement', 'rarement'] }),
        x('____, le lait a disparu.', 'Bizarrement', 'Estranhamente, o leite desapareceu.', 'pc', { wrong: ['Largement', 'Rarement', 'Prochainement'] }),
        x('Il marche ____ ce matin.', 'bizarrement', 'Ele está andando de um jeito estranho esta manhã.', 'p', { wrong: ['largement', 'rarement', 'secrètement'] }),
      ],
      explanation: {
        lead: 'Adjetivo com **-e** + **-ment**: **bizarre**, **bizarrement**.',
        blocks: [
          block('Mais curto', 'Resposta de um só sopro.', [
            ['**bizarre**, bizarre...', 'estranho, muito estranho...'],
          ]),
        ],
      },
    }),
    s('précisément', 'adverb', {
      definition: 'de façon exacte',
      definitionPt: 'de forma exata',
      translationPt: 'precisamente, exatamente', english: 'precisely', topics: ['descriptions'],
      examples: [
        x('Il pèse ____ trente-cinq kilos.', 'précisément', 'Ele pesa exatamente trinta e cinco quilos.', 'p', { wrong: ['rarement', 'bizarrement', 'autrement'] }),
        x("C'est ____ ce que je disais.", 'précisément', 'É precisamente o que eu dizia.', 'im', { wrong: ['rarement', 'vite', 'bizarrement'] }),
        x('Que voulez-vous dire, ____ ?', 'précisément', 'O que o senhor quer dizer, exatamente?', 'inf', { wrong: ['rarement', 'bizarrement', 'autrement'] }),
      ],
      explanation: {
        lead: 'Alguns ganham acento: **précis**, **précisément**; **énorme**, **énormément**.',
        blocks: [
          block('Outro com acento', 'Muito, muito.', [
            ['merci **énormément**', 'muitíssimo obrigado'],
          ]),
        ],
      },
    }),
    s('vache', 'noun', {
      definition: 'gros animal qui donne du lait',
      definitionPt: 'animal grande que dá leite',
      translationPt: 'vaca', english: 'cow', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ mâche en me regardant.', 'vache', 'A vaca mastiga me olhando.'),
        x('Les ____ portent des cloches énormes.', 'vaches', 'As vacas usam sinos enormes.'),
        x('Une ____ bloque la route depuis une heure.', 'vache', 'Uma vaca bloqueia a estrada há uma hora.'),
      ],
      explanation: {
        lead: "Na gíria, **vache** quer dizer maldoso: **c'est vache !**",
        blocks: [
          block('Que maldade!', 'Entre amigos.', [
            ["c'est **vache**, ça !", 'que maldade!'],
          ]),
        ],
      },
    }),
    s('pomme', 'noun', {
      definition: 'fruit rond, rouge ou vert',
      definitionPt: 'fruta redonda, vermelha ou verde',
      translationPt: 'maçã', english: 'apple', gender: 'f', topics: ['food'],
      examples: [
        x('Une ____ avec du fromage, essaie !', 'pomme', 'Uma maçã com queijo, experimente!'),
        x('Les ____ tombent dans le pré.', 'pommes', 'As maçãs caem no pasto.'),
        x('Un jus de ____ du village, bien frais.', 'pomme', 'Um suco de maçã da vila, bem gelado.'),
      ],
      explanation: {
        lead: 'Batata é "maçã da terra": **pomme de terre**.',
        blocks: [
          block('Da terra', 'Embaixo da raclette.', [
            ['des **pommes** de terre', 'batatas'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('La vache !', {
      definition: 'pour montrer sa grande surprise',
      definitionPt: 'A conta chega: duzentos francos por uma fondue.',
      translationPt: 'caramba!', english: 'Holy cow!', topics: ['feelings', 'animals'],
      example: { text: 'La ____ ! Trente-cinq kilos, ce fromage ?', answer: 'vache', wrong: ['vaches', 'tache', 'vague'], pt: 'Caramba! Trinta e cinco quilos, este queijo?' },
      explanation: {
        lead: 'Informal e sem ofensa a ninguém, nem à vaca.',
        blocks: [
          block('Muito', 'Também é intensificador.', [
            ["c'est **vachement** bon", 'é bom pra caramba'],
          ]),
        ],
      },
    }),
    p('En faire tout un fromage', {
      definition: "donner trop d'importance à un petit problème",
      definitionPt: 'Uma manchinha na camisa, e ele já ligou para o advogado.',
      translationPt: 'fazer um drama', english: 'To make a big fuss', topics: ['food', 'communication'],
      example: { text: 'Une tache ! Ne va pas en faire tout un ____.', answer: 'fromage', wrong: ['fromages', 'fromager', 'frottage'], pt: 'Uma mancha! Não vá fazer um drama por isso.' },
      explanation: {
        lead: 'De um pouco de leite, faz-se um queijo de trinta quilos.',
        blocks: [
          block('Outra igual', 'De mosca a elefante.', [
            ['en faire toute une **histoire**', 'fazer uma novela'],
          ]),
        ],
      },
    }),
    p("Vouloir le beurre et l'argent du beurre", {
      definition: 'vouloir tous les avantages à la fois',
      definitionPt: 'Quer vender a vaca e continuar bebendo o leite.',
      translationPt: 'querer tudo ao mesmo tempo', english: 'To have your cake and eat it too', topics: ['money', 'food'],
      example: { text: "Tu veux le beurre et l'____ du beurre, toi !", answer: 'argent', wrong: ['agent', 'urgent', 'argents'], pt: 'Você quer tudo ao mesmo tempo!' },
      explanation: {
        lead: 'Os mais ousados acrescentam: **et le sourire de la crémière**.',
        blocks: [
          block('A continuação', 'Humor de feira.', [
            ['et le sourire de la **crémière**', 'e o sorriso da leiteira'],
          ]),
        ],
      },
    }),
    p('Pleuvoir des cordes', {
      definition: 'tomber très fort du ciel',
      definitionPt: 'Em dois minutos, a praça virou um lago.',
      translationPt: 'chover canivetes', english: 'To rain cats and dogs', topics: ['nature'],
      example: { text: 'Il va pleuvoir des ____, rentrez les vaches !', answer: 'cordes', wrong: ['corde', 'cartes', 'sortes'], pt: 'Vai chover canivetes, recolham as vacas!' },
      explanation: {
        lead: 'Nós vemos canivetes; os ingleses, gatos e cachorros; eles, cordas.',
        blocks: [
          block('Outra, mais rude', 'Também com vaca.', [
            ['il pleut comme vache qui **pisse**', "está caindo um pé d'água"],
          ]),
        ],
      },
    }),
    p('Changer de crémerie', {
      definition: 'aller dans un autre magasin ou restaurant',
      definitionPt: 'O serviço é ruim, a cerveja está quente.',
      translationPt: 'mudar de freguesia', english: "To take one's business elsewhere", topics: ['money', 'places'],
      example: { text: 'Trop cher ici, on va changer de ____.', answer: 'crémerie', wrong: ['crémeries', 'crémeux', 'crème'], pt: 'Caro demais aqui, vamos mudar de freguesia.' },
      explanation: {
        lead: '**La crémerie** era a loja do leite, da manteiga e dos ovos.',
        blocks: [
          block('A dona', 'Da loja antiga.', [
            ['la **crémière**', 'a leiteira'],
          ]),
        ],
      },
    }),
    p("Avoir l'estomac dans les talons", {
      definition: 'avoir très faim',
      definitionPt: 'Sete horas de trilha e nenhum lanche.',
      translationPt: 'estar morrendo de fome', english: 'To be starving', topics: ['food', 'health'],
      example: { text: "Vite, une raclette : j'ai l'____ dans les talons !", answer: 'estomac', wrong: ['estomacs', 'escalier', 'appétit'], pt: 'Rápido, uma raclette: estou morrendo de fome!' },
      explanation: {
        lead: 'A fome é tanta que o estômago desceu até o calcanhar.',
        blocks: [
          block('Talon', 'Calcanhar ou salto.', [
            ['des **talons** hauts', 'saltos altos'],
          ]),
        ],
      },
    }),
    p("Mettre l'eau à la bouche", {
      definition: 'donner envie de manger',
      definitionPt: 'O cheiro sai pela janela e segura você pela camisa.',
      translationPt: 'dar água na boca', english: "To make one's mouth water", topics: ['food'],
      example: { text: "Cette odeur va me mettre l'eau à la ____.", answer: 'bouche', wrong: ['bouches', 'mouche', 'bouchée'], pt: 'Esse cheiro vai me dar água na boca.' },
      explanation: {
        lead: 'Igual ao nosso, com **mettre** no lugar de dar.',
        blocks: [
          block('Também na boca', 'Falar pouco.', [
            ['fermer la **bouche**', 'fechar a boca'],
          ]),
        ],
      },
    }),
    p('Avoir les yeux plus gros que le ventre', {
      definition: "prendre plus de nourriture qu'on ne peut en manger",
      definitionPt: 'Terceiro prato, e ainda há dois pela metade.',
      translationPt: 'ter o olho maior que a barriga', english: "To have eyes bigger than one's stomach", topics: ['food'],
      example: { text: "J'ai eu les yeux plus gros que le ____, une fois de plus.", answer: 'ventre', wrong: ['ventres', 'vente', 'centre'], pt: 'Tive o olho maior que a barriga, mais uma vez.' },
      explanation: {
        lead: 'Quase palavra por palavra, só que com os dois olhos.',
        blocks: [
          block('A barriga', 'Do corpo.', [
            ["j'ai mal au **ventre**", 'estou com dor de barriga'],
          ]),
        ],
      },
    }),
    p('Il y a anguille sous roche', {
      definition: 'quelque chose est caché',
      definitionPt: 'O queijeiro ri, mas ninguém pode abrir aquela porta.',
      translationPt: 'aí tem coisa', english: "There's something fishy going on", topics: ['communication'],
      example: { text: 'Cette porte fermée... Il y a ____ sous roche.', answer: 'anguille', wrong: ['anguilles', 'aiguille', 'oreille'], pt: 'Essa porta fechada... Aí tem coisa.' },
      explanation: {
        lead: 'Uma enguia escondida debaixo da pedra. Não confunda com **aiguille**, agulha.',
        blocks: [
          block('Agulha', 'Uma letra a menos.', [
            ['une **aiguille** dans une botte de foin', 'uma agulha num palheiro'],
          ]),
        ],
      },
    }),
    p("Faire tache d'huile", {
      definition: "s'étendre peu à peu, partout",
      definitionPt: 'Primeiro um vizinho comprou um sino. Hoje, a rua inteira tem um.',
      translationPt: 'espalhar-se feito fogo em mato seco', english: 'To spread like wildfire', topics: ['actions'],
      example: { text: "Son idée de fromage au foin va faire ____ d'huile.", answer: 'tache', wrong: ['taches', 'tâche', 'tasse'], pt: 'A ideia dele de queijo com feno vai se espalhar.' },
      explanation: {
        lead: 'Uma mancha de óleo que cresce devagar, sem parar.',
        blocks: [
          block('Mancha ou tarefa', 'O chapéu decide.', [
            ['une **tâche** difficile', 'uma tarefa difícil'],
          ]),
        ],
      },
    }),
    p('Mettre son grain de sel', {
      definition: "donner son avis sans qu'on le demande",
      definitionPt: 'Vocês dois cozinham, e a sogra passa com uma sugestão.',
      translationPt: 'meter o bedelho', english: "To put one's two cents in", topics: ['communication', 'food'],
      example: { text: 'Excuse-moi de mettre mon grain de ____, mais ça brûle !', answer: 'sel', wrong: ['sels', 'ciel', 'seul'], pt: 'Desculpe eu meter o bedelho, mas está queimando!' },
      explanation: {
        lead: 'Um grão de sal na conversa dos outros. O **mon**, **ton**, **son** muda com a pessoa.',
        blocks: [
          block('Um grão', 'Pouquinho.', [
            ['un **grain** de café', 'um grão de café'],
          ]),
        ],
      },
    }),
    p('Faire son beurre', {
      definition: "gagner beaucoup d'argent",
      definitionPt: 'Ele vende sanduíche a trinta francos na porta do museu.',
      translationPt: 'encher os bolsos', english: 'To make a killing', topics: ['money'],
      example: { text: 'Il veut faire son ____ avec les touristes.', answer: 'beurre', wrong: ['beurres', 'beurré', 'pain'], pt: 'Ele quer encher os bolsos com os turistas.' },
      explanation: {
        lead: 'Manteiga era riqueza de fazenda.',
        blocks: [
          block('Para melhorar', 'A renda extra.', [
            ['mettre du **beurre** dans les épinards', 'dar um reforço no orçamento'],
          ]),
        ],
      },
    }),
    p('Comme un cheveu sur la soupe', {
      definition: 'au mauvais moment, sans rapport avec le reste',
      definitionPt: 'No meio do enterro, ele perguntou quem ganhou o jogo.',
      translationPt: 'fora de hora, nada a ver', english: 'Completely out of place', topics: ['communication', 'food'],
      example: { text: 'Ta blague est tombée comme un cheveu sur la ____.', answer: 'soupe', wrong: ['soupes', 'coupe', 'souple'], pt: 'A sua piada caiu totalmente fora de hora.' },
      explanation: {
        lead: 'Um cabelo na sopa: ninguém pediu, todos viram.',
        blocks: [
          block('Cabelo', 'Um ou muitos.', [
            ["j'ai les **cheveux** longs", 'tenho cabelo comprido'],
          ]),
        ],
      },
    }),
    p('Avoir du pain sur la planche', {
      definition: 'avoir beaucoup de travail à faire',
      definitionPt: 'Quarenta vacas, dois baldes, um só par de mãos.',
      translationPt: 'ter muito trabalho pela frente', english: "To have a lot on one's plate", topics: ['work'],
      example: { text: 'Au travail, on a du pain sur la ____ !', answer: 'planche', wrong: ['planches', 'plage', 'branche'], pt: 'Ao trabalho, temos muita coisa pela frente!' },
      explanation: {
        lead: 'A tábua do padeiro cheia de pães para assar.',
        blocks: [
          block('A tábua', 'Da cozinha ou da neve.', [
            ['une **planche** à découper', 'uma tábua de corte'],
          ]),
        ],
      },
    }),
    p('Être soupe au lait', {
      definition: 'se mettre très vite en colère',
      definitionPt: 'Um segundo ele ri, no outro bate a porta.',
      translationPt: 'ter pavio curto', english: 'To have a short fuse', topics: ['feelings', 'people'],
      example: { text: 'Évite ce sujet : mon oncle peut être ____ au lait.', answer: 'soupe', wrong: ['soupes', 'souple', 'coupe'], pt: 'Evite esse assunto: o meu tio pode ter pavio curto.' },
      explanation: {
        lead: 'O leite na panela: calmo, calmo... e transborda.',
        blocks: [
          block('O leite', 'Fique de olho.', [
            ['le **lait** déborde !', 'o leite está transbordando!'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('gruyeres-fondue', 'La règle du pain perdu', {
      cefr: 'B2',
      summaryPt: 'Uma fondue com regras, uma vaca curiosa e uma luz no céu',
      topics: ['food', 'nature'],
      dialogue: {
        scene: "Dans un chalet, on t'invite à une fondue. Il y a des règles.",
        scenePt: 'Num chalé, convidam você para uma fondue. Há regras.',
        partner: { name: 'Vreni, fermière', icon: '🫕' },
        turns: [
          { speaker: 'them', text: 'Assieds-toi ! Règle numéro un : on ne perd pas son pain.', pt: 'Sente-se! Regra número um: não se perde o pão.' },
          { speaker: 'you', text: 'Et si je le perds ?', pt: 'E se eu perder?', wrong: ['Et si je lui perds ?', 'Et si je le perd ?', 'Et si le je perds ?'] },
          { speaker: 'them', text: 'Tu laves le caquelon. Ou tu embrasses la vache.', pt: 'Você lava a panela. Ou beija a vaca.' },
          { speaker: 'you', text: "Vite, une raclette : j'ai l'____ dans les talons !", answer: 'estomac', wrong: ['estomacs', 'escalier', 'appétit'], pt: 'Rápido, uma raclette: estou morrendo de fome!' },
          { speaker: 'them', text: 'Doucement ! On tourne, on fait un huit.', pt: 'Devagar! A gente gira, faz um oito.' },
          { speaker: 'you', text: "Un fromage ____ à cœur. C'est quoi, le secret ?", answer: 'crémeux', wrong: ['crémeuse', 'crémeuses', 'creux'], pt: 'Um queijo cremoso até o centro. Qual é o segredo?' },
          { speaker: 'them', text: "De l'ail, du vin blanc, et aucune question.", pt: 'Alho, vinho branco e nenhuma pergunta.' },
          { speaker: 'you', text: "Cette ____ est bonne, elle est chère ! C'est normal ?", answer: 'moisissure', wrong: ['moisissures', 'monsieur', 'moitié'], pt: 'Este mofo é bom, é caro! É normal?' },
          { speaker: 'them', text: 'Très normal. Oh ! Ton pain...', pt: 'Muito normal. Oh! O seu pão...' },
          { speaker: 'you', text: 'Non, non ! Il est tombé tout seul !', pt: 'Não, não! Ele caiu sozinho!', wrong: ['Non, non ! Il a tombé tout seul !', 'Non, non ! Il est tombé toute seule !', 'Non, non ! Il est tomber tout seul !'] },
          { speaker: 'them', text: "Tout le monde dit ça. Marguerite t'attend dehors.", pt: 'Todo mundo diz isso. Marguerite espera você lá fora.' },
          { speaker: 'you', text: "La vache me regarde ____. Elle s'appelle Marguerite ?", answer: 'bizarrement', wrong: ['largement', 'secrètement', 'rarement'], pt: 'A vaca está me olhando de um jeito estranho. Ela se chama Marguerite?' },
          { speaker: 'them', text: "Un bisou sur le nez, c'est la tradition.", pt: 'Um beijo no focinho, é a tradição.' },
          { speaker: 'you', text: "D'accord... Eh ! J'ai marché dans une ____ en sandales.", answer: 'bouse', wrong: ['bouses', 'bourse', 'boue'], pt: 'Está bem... Ei! Pisei numa bosta de vaca de sandália.' },
          { speaker: 'them', text: 'Des sandales ! Mais quelle idée, dans un pré !', pt: 'De sandália! Que ideia, num pasto!' },
          { speaker: 'you', text: "Vreni, cette lumière là-haut, c'est quoi ?", pt: 'Vreni, aquela luz lá em cima, o que é?', wrong: ['Vreni, cette lumière là-haut, est quoi ?', "Vreni, ce lumière là-haut, c'est quoi ?", "Vreni, cette lumière là-haut, c'est que ?"] },
          { speaker: 'them', text: 'Quelle lumière ? Je ne vois rien. Mange.', pt: 'Que luz? Não estou vendo nada. Coma.' },
          { speaker: 'you', text: 'Une ____ volante dans le ciel ! Et tu ne dis rien ?', answer: 'soucoupe', wrong: ['soucoupes', 'soupe', 'société'], pt: 'Um disco voador no céu! E você não diz nada?' },
          { speaker: 'them', text: 'Chut. Ils viennent le vendredi, pour le fromage.', pt: 'Silêncio. Eles vêm às sextas, por causa do queijo.' },
          { speaker: 'you', text: 'Alors, il faut une troisième fourchette !', pt: 'Então é preciso um terceiro garfo!', wrong: ['Alors, il faut un troisième fourchette !', 'Alors, il faut une trois fourchette !', 'Alors, il faut une troisième fourchettes !'] },
          { speaker: 'them', text: "Je t'aime bien, toi. Tu ne laves pas le caquelon.", pt: 'Gostei de você. Não precisa lavar a panela.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Alphonse jure que les extraterrestres achètent son fromage. Toi, tu cherches une explication plus simple.',
      scenePt: 'Alphonse jura que os extraterrestres compram o queijo dele. Você procura uma explicação mais simples.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Chaque vendredi, une meule disparaît. Ce sont eux.', pt: 'Toda sexta, uma roda de queijo some. São eles.' },
        { speaker: 'you', text: 'Vous les avez vus de près ?', pt: 'O senhor os viu de perto?', wrong: ['Vous les avez vu de près ?', 'Vous leur avez vus de près ?', 'Vous avez les vus de près ?'] },
        { speaker: 'them', text: 'De très près ! Petits, verts, polis. Ils disent merci.', pt: 'De muito perto! Pequenos, verdes, educados. Dizem obrigado.' },
        { speaker: 'you', text: 'Quelle étrange ____ ! Et ils paient comment ?', answer: 'créature', wrong: ['créatures', 'cratère', 'création'], pt: 'Que criatura estranha! E como eles pagam?' },
        { speaker: 'them', text: "Ils laissent l'argent sur la porte. En francs !", pt: 'Deixam o dinheiro na porta. Em francos!' },
        { speaker: 'you', text: 'Des extraterrestres avec des francs suisses ?', pt: 'Extraterrestres com francos suíços?', wrong: ['Des extraterrestres avec de les francs suisses ?', 'Des extraterrestre avec des francs suisses ?', 'De extraterrestres avec des francs suisse ?'] },
        { speaker: 'them', text: 'Il y a une banque partout, mon ami.', pt: 'Há banco em todo lugar, meu amigo.' },
        { speaker: 'you', text: 'Cette porte fermée... Il y a ____ sous roche.', answer: 'anguille', wrong: ['anguilles', 'aiguille', 'oreille'], pt: 'Essa porta fechada... Aí tem coisa.' },
        { speaker: 'them', text: "Regardez ces ronds dans l'herbe ! Qui a fait ça ?", pt: 'Olhe esses círculos no capim! Quem fez isso?' },
        { speaker: 'you', text: 'La ____ est pleine de fleurs jaunes. Et vos vaches tournent en rond.', answer: 'prairie', wrong: ['prairies', 'priorité', 'prince'], pt: 'A campina está cheia de flores amarelas. E as suas vacas andam em círculos.' },
        { speaker: 'them', text: 'Mes vaches ? Elles marchent droit, elles sont suisses.', pt: 'As minhas vacas? Andam em linha reta, são suíças.' },
        { speaker: 'you', text: 'Et le voisin, il aime le fromage ?', pt: 'E o vizinho, ele gosta de queijo?', wrong: ['Et le voisin, il aiment le fromage ?', 'Et le voisin, il aime du fromage ?', 'Et la voisin, il aime le fromage ?'] },
        { speaker: 'them', text: 'Le voisin... porte un manteau vert. Et il est petit.', pt: 'O vizinho... usa um casaco verde. E é baixinho.' },
        { speaker: 'you', text: 'Ah ! Un type ____ achète tout le lait.', answer: 'louche', wrong: ['louches', 'loupe', 'bouche'], pt: 'Ah! Um sujeito suspeito está comprando todo o leite.' },
        { speaker: 'them', text: 'Non ! Il dit merci en italien !', pt: 'Não! Ele agradece em italiano!' },
        { speaker: 'you', text: "C'est ____ ce que je disais.", answer: 'précisément', wrong: ['rarement', 'vite', 'bizarrement'], pt: 'É precisamente o que eu dizia.' },
        { speaker: 'them', text: 'Vingt ans que je lui laisse la porte ouverte !', pt: 'Há vinte anos que eu deixo a porta aberta para ele!' },
        { speaker: 'you', text: 'Ne soyez pas triste, il paie toujours.', pt: 'Não fique triste, ele sempre paga.', wrong: ['Ne soyez pas triste, il payent toujours.', 'Ne êtes pas triste, il paie toujours.', 'Ne soyez pas triste, il paies toujours.'] },
        { speaker: 'them', text: "C'est vrai. Mais la lumière dans le ciel ?", pt: 'É verdade. Mas e a luz no céu?' },
        { speaker: 'you', text: "Un ____ s'est posé dans le pré. Là, je n'ai pas d'explication.", answer: 'vaisseau', wrong: ['vaisseaux', 'vaisselle', 'vassal'], pt: 'Uma nave pousou no prado. Para isso eu não tenho explicação.' },
        { speaker: 'them', text: 'Ah ! Vous voyez ! Un morceau pour la route ?', pt: 'Ah! Está vendo! Um pedaço para a viagem?' },
      ],
    },
    {
      scene: "Alphonse veut vendre un fromage vert « de l'espace » aux touristes. Tu dois le faire changer d'avis.",
      scenePt: 'Alphonse quer vender aos turistas um queijo verde "do espaço". Você precisa fazê-lo mudar de ideia.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Regardez : vert, brillant, cent francs la tranche !', pt: 'Olhe: verde, brilhante, cem francos a fatia!' },
        { speaker: 'you', text: 'La ____ ! Trente-cinq kilos, ce fromage ?', answer: 'vache', wrong: ['vaches', 'tache', 'vague'], pt: 'Caramba! Trinta e cinco quilos, este queijo?' },
        { speaker: 'them', text: "Personne n'achète trente-cinq kilos. Une tranche, si.", pt: 'Ninguém compra trinta e cinco quilos. Uma fatia, sim.' },
        { speaker: 'you', text: "Et ce vert, il vient d'où ?", pt: 'E esse verde, vem de onde?', wrong: ["Et ce vert, il viens d'où ?", "Et cet vert, il vient d'où ?", 'Et ce vert, il vient de où ?'] },
        { speaker: 'them', text: "Des épinards. Et d'un peu de peinture.", pt: 'De espinafre. E de um pouco de tinta.' },
        { speaker: 'you', text: 'De la peinture ! Ce contrat est ____.', answer: 'indigeste', wrong: ['indigestes', 'invité', 'injuste'], pt: 'Tinta! Este contrato é indigesto.' },
        { speaker: 'them', text: 'Un contrat ? Quel contrat ?', pt: 'Contrato? Que contrato?' },
        { speaker: 'you', text: 'Celui avec les clients : pas de mensonge !', pt: 'Aquele com os clientes: nada de mentira!', wrong: ['Celle avec les clients : pas de mensonge !', 'Celui avec les clients : pas du mensonge !', 'Ceux avec les clients : pas de mensonge !'] },
        { speaker: 'them', text: "C'est du marketing ! Tout le monde le fait.", pt: 'É marketing! Todo mundo faz.' },
        { speaker: 'you', text: "Lis l'____ avant d'acheter. Elle dit « fait dans l'espace » !", answer: 'étiquette', wrong: ['étiquettes', 'étude', 'étagère'], pt: 'Leia o rótulo antes de comprar. Ele diz "feito no espaço"!' },
        { speaker: 'them', text: "L'espace... derrière l'étable. Il y a de l'espace.", pt: 'O espaço... atrás do estábulo. Lá tem espaço.' },
        { speaker: 'you', text: "Tu veux le beurre et l'____ du beurre, toi !", answer: 'argent', wrong: ['agent', 'urgent', 'argents'], pt: 'Você quer tudo ao mesmo tempo!' },
        { speaker: 'them', text: 'Et le sourire de la crémière, oui !', pt: 'E o sorriso da leiteira, sim!' },
        { speaker: 'you', text: 'Votre vrai fromage est déjà extraordinaire.', pt: 'O seu queijo de verdade já é extraordinário.', wrong: ['Votre vrai fromage est déjà extraordinaires.', 'Votre vraie fromage est déjà extraordinaire.', 'Vôtre vrai fromage est déjà extraordinaire.'] },
        { speaker: 'them', text: 'Vous le pensez vraiment ?', pt: 'Você acha mesmo?' },
        { speaker: 'you', text: 'Le meilleur fromage de la ____. Vendez ça, sans peinture !', answer: 'galaxie', wrong: ['galaxies', 'galerie', 'garage'], pt: 'O melhor queijo da galáxia. Venda isso, sem tinta!' },
        { speaker: 'them', text: "« De la galaxie »... C'est bon, ça ! Et c'est vrai ?", pt: '"Da galáxia"... Gostei! E é verdade?' },
        { speaker: 'you', text: 'Des fromages vieux et ____. Les touristes vont revenir.', answer: 'goûteux', wrong: ['goûteuse', 'goûteuses', 'douteux'], pt: 'Queijos velhos e saborosos. Os turistas vão voltar.' },
        { speaker: 'them', text: 'Et le musée du monstre, en face ? Il me vole mes clients.', pt: 'E o museu do monstro, aí em frente? Ele rouba os meus clientes.' },
        { speaker: 'you', text: 'Offrez une tranche à la sortie !', pt: 'Ofereça uma fatia na saída!', wrong: ['Offrir une tranche à la sortie !', 'Offrez une tranche à le sortie !', 'Offrez un tranche à la sortie !'] },
        { speaker: 'them', text: 'Malin ! Après la peur, on a toujours faim.', pt: 'Esperto! Depois do susto, sempre dá fome.' },
        { speaker: 'you', text: "Le grand air donne de l'____. La peur aussi !", answer: 'appétit', wrong: ['appétits', 'apprenti', 'appel'], pt: 'O ar puro abre o apetite. O medo também!' },
        { speaker: 'them', text: 'Prenez ce morceau. Non, pas le vert.', pt: 'Leve este pedaço. Não, o verde não.' },
      ],
    },
  ],
}
