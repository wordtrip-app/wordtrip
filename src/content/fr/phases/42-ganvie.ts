import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 42: Ganvié. The village on stilts: canoes, floating market, a school in the water and the
// ruse that saved a people.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:18'].boss

export const phase42: Phase = {
  id: 'fr:b1:18',
  number: 42,
  cefr: 'B1',
  city: 'Ganvié',
  region: 'Benin',
  arrival: 'A estrada acaba num lago, e o lago continua numa cidade. Casas de palafita, crianças remando sozinhas, e o micro-ônibus fica na margem, com inveja.',
  senses: [
    s('pagayer', 'verb', {
      definition: 'faire avancer un petit bateau avec un bâton plat',
      definitionPt: 'fazer avançar um barquinho com um bastão achatado',
      translationPt: 'remar', english: 'to paddle', topics: ['actions', 'transport'],
      examples: [
        x('Les enfants ____ avant de marcher.', 'pagaient', 'As crianças remam antes de andar.'),
        x("J'ai ____ en rond pendant une heure.", 'pagayé', 'Remei em círculos durante uma hora.', 'pc'),
        x("Je vais t'apprendre à ____.", 'pagayer', 'Vou ensinar você a remar.', 'inf'),
      ],
      explanation: {
        lead: '**Pagayer** é com um remo solto. Com remos presos ao barco: **ramer**.',
        blocks: [
          block('Dois jeitos de remar', 'Canoa ou bote.', [
            ['**pagayer** en pirogue', 'remar numa piroga'],
            ['**ramer** en barque', 'remar num bote'],
          ]),
        ],
      },
    }),
    s('se cacher', 'verb', {
      definition: 'se mettre où personne ne peut nous voir',
      definitionPt: 'pôr-se onde ninguém pode nos ver',
      translationPt: 'esconder-se', english: 'to hide', topics: ['actions'],
      antonym: ['se montrer', 'mostrar-se'],
      examples: [
        x('Un poisson se ____ sous la maison.', 'cache', 'Um peixe se esconde debaixo da casa.'),
        x("Tout un peuple s'est ____ ici.", 'caché', 'Um povo inteiro se escondeu aqui.', 'pc'),
        x('Allez vous ____, je compte !', 'cacher', 'Vão se esconder, estou contando!', 'inf'),
      ],
      explanation: {
        lead: 'A brincadeira: **cache-cache**, esconde-esconde.',
        blocks: [
          block('Esconde-esconde', 'Duas vezes a palavra.', [
            ['jouer à **cache-cache**', 'brincar de esconde-esconde'],
          ]),
        ],
      },
    }),
    s('pilotis', 'noun', {
      definition: "longs poteaux qui portent une maison au-dessus de l'eau",
      definitionPt: 'postes compridos que seguram uma casa acima da água',
      translationPt: 'palafita, pilotis', english: 'stilts', gender: 'm', topics: ['home'],
      examples: [
        x('Toute la maison repose sur des ____.', 'pilotis', 'A casa toda se apoia em palafitas.'),
        x("Un ____ a besoin d'être changé.", 'pilotis', 'Uma estaca precisa ser trocada.'),
        x('Les ____ durent vingt ans.', 'pilotis', 'As palafitas duram vinte anos.'),
      ],
      explanation: {
        lead: 'Palavra que o arquiteto Le Corbusier levou para o mundo, e para Brasília.',
        blocks: [
          block('Em Brasília', 'O francês nos blocos.', [
            ['un immeuble sur **pilotis**', 'um prédio sobre pilotis'],
          ]),
        ],
      },
    }),
    s('case', 'noun', {
      definition: "petite maison simple d'Afrique ; aussi, petit carré à remplir",
      definitionPt: 'casinha simples da África; também, quadradinho para preencher',
      translationPt: 'cabana, quadradinho', english: 'hut', gender: 'f', topics: ['home'],
      examples: [
        x('Sa ____ est la dernière avant le lac.', 'case', 'A cabana dela é a última antes do lago.'),
        x('Cochez la bonne ____.', 'case', 'Marque o quadradinho certo.', 'i'),
        x('Les ____ ont un toit de paille.', 'cases', 'As cabanas têm teto de palha.'),
      ],
      explanation: {
        lead: 'A família do português "casa". E, no jogo, voltar **à la case départ**.',
        blocks: [
          block('De volta ao começo', 'No tabuleiro e na vida.', [
            ['retour à la **case** départ', 'de volta à estaca zero'],
          ]),
        ],
      },
    }),
    s('bambou', 'noun', {
      definition: 'plante très haute et creuse',
      definitionPt: 'planta muito alta e oca',
      translationPt: 'bambu', english: 'bamboo', gender: 'm', topics: ['nature'],
      examples: [
        x('Le pont est en ____.', 'bambou', 'A ponte é de bambu.'),
        x('Il coupe un ____ pour pêcher.', 'bambou', 'Ele corta um bambu para pescar.'),
        x('Les ____ plient, mais ne cassent pas.', 'bambous', 'Os bambus se dobram, mas não quebram.'),
      ],
      explanation: {
        lead: 'Plural **bambous**, com "s".',
        blocks: [
          block('Insolação', '"Golpe de bambu".', [
            ['un coup de **bambou**', 'uma insolação, um cansaço repentino'],
          ]),
        ],
      },
    }),
    s('échange', 'noun', {
      definition: "fait de donner une chose et d'en recevoir une autre",
      definitionPt: 'fato de dar uma coisa e receber outra',
      translationPt: 'troca, intercâmbio', english: 'exchange', gender: 'm', topics: ['money', 'communication'],
      examples: [
        x("Le marché vit d'____ : du poisson contre du riz.", 'échanges', 'O mercado vive de trocas: peixe por arroz.'),
        x('Un ____ de sourires suffit.', 'échange', 'Uma troca de sorrisos basta.'),
        x('Ma fille est partie en ____ au Canada.', 'échange', 'A minha filha foi fazer intercâmbio no Canadá.', 'pc'),
      ],
      explanation: {
        lead: 'O verbo é **échanger**. Trocar de roupa ou de ideia é **changer**.',
        blocks: [
          block('Em troca', 'O que você ganha.', [
            ['en **échange**', 'em troca'],
          ]),
        ],
      },
    }),
    s('canard', 'noun', {
      definition: 'oiseau qui nage et fait « coin-coin »',
      definitionPt: 'ave que nada e faz "quá-quá"',
      translationPt: 'pato', english: 'duck', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ a sa propre pirogue.', 'canard', 'O pato tem a sua própria piroga.'),
        x("Des ____ traversent la rue... d'eau.", 'canards', 'Patos atravessam a rua... de água.'),
        x('Elle nourrit un ____ boiteux.', 'canard', 'Ela alimenta um pato manco.'),
      ],
      explanation: {
        lead: 'Gíria: **un canard** é também um jornal.',
        blocks: [
          block('Jornal', 'O mais satírico da França.', [
            ['« Le **Canard** enchaîné »', '"O Pato Acorrentado"'],
          ]),
        ],
      },
    }),
    s('cochon', 'noun', {
      definition: 'animal rose de la ferme',
      definitionPt: 'animal cor-de-rosa da fazenda',
      translationPt: 'porco', english: 'pig', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ vit sur une petite île.', 'cochon', 'O porco vive numa ilhinha.'),
        x('Un ____ voyage en pirogue !', 'cochon', 'Um porco viaja de piroga!'),
        x('Les ____ mangent les restes.', 'cochons', 'Os porcos comem os restos.'),
      ],
      explanation: {
        lead: 'O bicho é **cochon**; a carne no açougue é **porc**.',
        blocks: [
          block('Bicho e prato', 'Dois nomes.', [
            ['un **cochon** dans la cour', 'um porco no quintal'],
            ['du **porc** rôti', 'porco assado'],
          ]),
        ],
      },
    }),
    s('instituteur', 'noun', {
      definition: 'homme qui enseigne aux petits enfants',
      definitionPt: 'homem que ensina às crianças pequenas',
      translationPt: 'professor (do primário)', english: 'elementary school teacher', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("L'____ arrive en barque.", 'instituteur', 'O professor chega de barco.'),
        x('Un jeune ____ vient de la capitale.', 'instituteur', 'Um jovem professor vem da capital.'),
        x('Les ____ manquent dans les villages.', 'instituteurs', 'Faltam professores nos vilarejos.'),
      ],
      explanation: {
        lead: 'Feminino **institutrice**. Hoje, o oficial é **professeur des écoles**.',
        blocks: [
          block('Na boca das crianças', 'Sempre assim.', [
            ['la **maîtresse**', 'a professora, a "tia"'],
          ]),
        ],
      },
    }),
    s('sorcellerie', 'noun', {
      definition: 'magie qui fait du mal ou du bien',
      definitionPt: 'magia que faz mal ou bem',
      translationPt: 'feitiçaria', english: 'witchcraft', gender: 'f', topics: ['descriptions'],
      examples: [
        x("Mon grille-pain, c'est de la ____.", 'sorcellerie', 'A minha torradeira é feitiçaria.'),
        x("On l'accusait de ____.", 'sorcellerie', 'Ela era acusada de feitiçaria.', 'im'),
        x('La ____ fait peur aux touristes.', 'sorcellerie', 'A feitiçaria dá medo nos turistas.'),
      ],
      explanation: {
        lead: 'De **sorcier**, "bruxo". O feitiço é **un sort**.',
        blocks: [
          block('Não é difícil', '"Não é bruxo".', [
            ["ce n'est pas **sorcier** !", 'não tem mistério!'],
          ]),
        ],
      },
    }),
    s('vaudou', 'noun', {
      definition: "religion née au Bénin, avec beaucoup d'esprits",
      definitionPt: 'religião nascida no Benin, com muitos espíritos',
      translationPt: 'vodu', english: 'voodoo', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ est né ici.', 'vaudou', 'O vodu nasceu aqui.', 'pc'),
        x('Une prêtresse du ____ nous salue.', 'vaudou', 'Uma sacerdotisa do vodu nos cumprimenta.'),
        x("Le ____ a voyagé jusqu'à Bahia.", 'vaudou', 'O vodu viajou até a Bahia.', 'pc'),
      ],
      explanation: {
        lead: 'É religião, com feriado nacional em janeiro no Benin. Os bonecos são invenção de Hollywood.',
        blocks: [
          block('Do outro lado do mar', 'Parentes brasileiros.', [
            ['les esprits du **vaudou**', 'os espíritos do vodu'],
          ]),
        ],
      },
    }),
    s('guerrier', 'noun', {
      definition: 'homme qui fait la guerre',
      definitionPt: 'homem que faz a guerra',
      translationPt: 'guerreiro', english: 'warrior', gender: 'm', topics: ['people'],
      examples: [
        x("Les ____ du roi n'aimaient pas l'eau.", 'guerriers', 'Os guerreiros do rei não gostavam de água.', 'im'),
        x("Un ____ s'est arrêté au bord du lac.", 'guerrier', 'Um guerreiro parou na beira do lago.', 'pc'),
        x('Les femmes ____ du Dahomey étaient célèbres.', 'guerrières', 'As mulheres guerreiras do Daomé eram famosas.', 'im'),
      ],
      explanation: {
        lead: 'Feminino **guerrière**. As do Daomé inspiraram um filme de Hollywood.',
        blocks: [
          block('A guerra e a paz', 'Livro grosso.', [
            ['« **Guerre** et Paix »', '"Guerra e Paz"'],
          ]),
        ],
      },
    }),
    s('ruse', 'noun', {
      definition: "moyen malin de tromper quelqu'un",
      definitionPt: 'meio esperto de enganar alguém',
      translationPt: 'astúcia, artimanha', english: 'trick, ruse', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Une ____ a sauvé le village.', 'ruse', 'Uma artimanha salvou o vilarejo.', 'pc'),
        x("C'est une vieille ____ de pêcheur.", 'ruse', 'É uma velha artimanha de pescador.'),
        x("Leurs ____ ont trompé l'armée du roi.", 'ruses', 'As artimanhas deles enganaram o exército do rei.', 'pc'),
      ],
      explanation: {
        lead: 'Um acento separa: **la ruse** (astúcia), **rusé** (astuto).',
        blocks: [
          block('Provérbio', 'Contra espertalhão.', [
            ['à **rusé**, rusé et demi', 'para um esperto, outro mais esperto'],
          ]),
        ],
      },
    }),
    s('inondation', 'noun', {
      definition: "quand l'eau couvre les rues et les maisons",
      definitionPt: 'quando a água cobre as ruas e as casas',
      translationPt: 'inundação, enchente', english: 'flood', gender: 'f', topics: ['nature'],
      examples: [
        x("Une ____ ? Ici, c'est tous les jours !", 'inondation', 'Uma inundação? Aqui, é todo dia!'),
        x('La ville a connu trois ____.', 'inondations', 'A cidade teve três enchentes.', 'pc'),
        x("L'____ a emporté le pont.", 'inondation', 'A enchente levou a ponte.', 'pc'),
      ],
      explanation: {
        lead: 'O verbo é **inonder**. Um "n" só depois do "i".',
        blocks: [
          block('Enxurrada de e-mails', 'Figurado.', [
            ['**inondé** de messages', 'inundado de mensagens'],
          ]),
        ],
      },
    }),
    s('niveau', 'noun', {
      definition: "hauteur d'une chose ; aussi, degré de connaissance",
      definitionPt: 'altura de uma coisa; também, grau de conhecimento',
      translationPt: 'nível', english: 'level', gender: 'm', topics: ['descriptions'],
      examples: [
        x("Le ____ de l'eau monte en septembre.", 'niveau', 'O nível da água sobe em setembro.'),
        x('Quel est ton ____ de français ?', 'niveau', 'Qual é o seu nível de francês?'),
        x('Tous les ____ sont dans la même classe.', 'niveaux', 'Todos os níveis estão na mesma turma.'),
      ],
      explanation: {
        lead: 'Plural **niveaux**. O seu agora é B1: **niveau intermédiaire**.',
        blocks: [
          block('O seu nível', 'Diga com orgulho.', [
            ["j'ai un **niveau** B1", 'tenho nível B1', 'ʒe œ̃ nivo be œ̃'],
          ]),
        ],
      },
    }),
    s('moustiquaire', 'noun', {
      definition: 'tissu fin autour du lit contre les insectes',
      definitionPt: 'tecido fino em volta da cama contra insetos',
      translationPt: 'mosquiteiro', english: 'mosquito net', gender: 'f', topics: ['home'],
      examples: [
        x('Ferme bien la ____.', 'moustiquaire', 'Feche bem o mosquiteiro.', 'i'),
        x('Il y a un trou dans la ____ !', 'moustiquaire', 'Tem um furo no mosquiteiro!'),
        x("On distribue des ____ à l'école.", 'moustiquaires', 'Distribuem-se mosquiteiros na escola.'),
      ],
      explanation: {
        lead: 'Feminino. Vem de **moustique**, o mosquito.',
        blocks: [
          block('O inimigo', 'Zzzz.', [
            ['un **moustique**', 'um mosquito'],
          ]),
        ],
      },
    }),
    s('flottant', 'adjective', {
      definition: "qui reste sur l'eau",
      definitionPt: 'que fica sobre a água',
      translationPt: 'flutuante', english: 'floating', topics: ['descriptions'],
      examples: [
        x('Bienvenue au marché ____ !', 'flottant', 'Bem-vindo ao mercado flutuante!'),
        x('Un jardin ____ nourrit la famille.', 'flottant', 'Uma horta flutuante alimenta a família.'),
        x("Des îles ____ passent devant l'école.", 'flottantes', 'Ilhas flutuantes passam na frente da escola.'),
      ],
      explanation: {
        lead: '**Île flottante** é também sobremesa: clara em neve boiando em creme.',
        blocks: [
          block('Na sobremesa', 'A ilha que se come.', [
            ['une **île flottante**', 'ovos nevados'],
          ]),
        ],
      },
    }),
    s('autonome', 'adjective', {
      definition: 'qui se débrouille sans aide',
      definitionPt: 'que se vira sem ajuda',
      translationPt: 'autônomo, independente', english: 'independent', topics: ['descriptions', 'people'],
      antonym: ['dépendant', 'dependente'],
      examples: [
        x('À sept ans, ici, on est ____.', 'autonome', 'Aos sete anos, aqui, a gente é independente.'),
        x('Elle est très ____ pour son âge.', 'autonome', 'Ela é muito independente para a idade.'),
        x("Des villages ____ vivent sur l'eau.", 'autonomes', 'Vilarejos autônomos vivem na água.'),
      ],
      explanation: {
        lead: 'Masculino e feminino iguais: **autonome**.',
        blocks: [
          block('Bateria', 'Dos aparelhos.', [
            ["deux jours d'**autonomie**", 'dois dias de bateria'],
          ]),
        ],
      },
    }),
    s('quotidien', 'adjective', {
      definition: 'de tous les jours',
      definitionPt: 'de todos os dias',
      translationPt: 'diário, cotidiano', english: 'daily', topics: ['time'],
      examples: [
        x("C'est notre pain ____.", 'quotidien', 'É o nosso pão de cada dia.'),
        x('La vie ____ se passe en pirogue.', 'quotidienne', 'A vida diária se passa de piroga.'),
        x('Mes problèmes ____ me suivent.', 'quotidiens', 'Os meus problemas diários me seguem.'),
      ],
      explanation: {
        lead: '**Au quotidien**: no dia a dia. **Un quotidien** é um jornal diário.',
        blocks: [
          block('No dia a dia', 'Muito usado.', [
            ['au **quotidien**', 'no dia a dia'],
          ]),
        ],
      },
    }),
    s('habituel', 'adjective', {
      definition: 'comme toujours, normal',
      definitionPt: 'como sempre, normal',
      translationPt: 'habitual, de costume', english: 'usual', topics: ['time', 'descriptions'],
      antonym: ['inhabituel', 'incomum'],
      examples: [
        x("Rendez-vous à l'endroit ____.", 'habituel', 'Encontro no lugar de sempre.'),
        x('Il est arrivé avec son retard ____.', 'habituel', 'Ele chegou com o atraso de costume.', 'pc'),
        x("C'est la réponse ____.", 'habituelle', 'É a resposta de costume.'),
      ],
      explanation: {
        lead: "Da família de **habitude**. O advérbio: **d'habitude**.",
        blocks: [
          block('Normalmente', 'Começa muita frase.', [
            ["d'**habitude**, je me lève tôt", 'normalmente, eu me levanto cedo'],
          ]),
        ],
      },
    }),
    s('cage', 'noun', {
      definition: 'boîte avec des barreaux pour un animal',
      definitionPt: 'caixa com grades para um animal',
      translationPt: 'gaiola, jaula', english: 'cage', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ est vide, la poule est partie.', 'cage', 'A gaiola está vazia, a galinha foi embora.'),
        x('Ouvre la ____ !', 'cage', 'Abra a gaiola!', 'i'),
        x('Des ____ à poissons pendent sous la maison.', 'cages', 'Gaiolas de peixe pendem debaixo da casa.'),
      ],
      explanation: {
        lead: 'No futebol, **la cage** é o gol, o retângulo com rede.',
        blocks: [
          block('No prédio', 'Outra gaiola.', [
            ["la **cage** d'escalier", 'o vão da escada'],
          ]),
        ],
      },
    }),
    s('manière', 'noun', {
      definition: 'façon de faire une chose',
      definitionPt: 'jeito de fazer uma coisa',
      translationPt: 'maneira, jeito', english: 'way', gender: 'f', topics: ['descriptions'],
      synonyms: { façon: 'jeito' },
      examples: [
        x('Chacun pagaie à sa ____.', 'manière', 'Cada um rema à sua maneira.'),
        x('De toute ____, il pleut.', 'manière', 'De todo jeito, está chovendo.'),
        x('Elle a de bonnes ____.', 'manières', 'Ela tem boas maneiras.'),
      ],
      explanation: {
        lead: '**De toute manière** e **de toute façon**: "de qualquer jeito".',
        blocks: [
          block('Modos à mesa', 'No plural.', [
            ['les bonnes **manières**', 'as boas maneiras'],
          ]),
        ],
      },
    }),
    s('natte', 'noun', {
      definition: 'tapis fait avec des plantes ; aussi, tresse',
      definitionPt: 'tapete feito com plantas; também, trança',
      translationPt: 'esteira', english: 'mat', gender: 'f', topics: ['home'],
      examples: [
        x('On dort sur une ____.', 'natte', 'A gente dorme numa esteira.'),
        x('Déroule la ____, on va manger.', 'natte', 'Desenrole a esteira, vamos comer.', 'i'),
        x('Les ____ sèchent sur le toit.', 'nattes', 'As esteiras secam no telhado.'),
      ],
      explanation: {
        lead: 'Palha trançada ou cabelo trançado, a mesma palavra.',
        blocks: [
          block('Trança', 'Na escola.', [
            ['deux **nattes**', 'duas tranças'],
          ]),
        ],
      },
    }),
    s('médecine', 'noun', {
      definition: 'science qui soigne les malades',
      definitionPt: 'ciência que cuida dos doentes',
      translationPt: 'medicina', english: 'medicine', gender: 'f', topics: ['home', 'work'],
      examples: [
        x('Elle étudie la ____ à Cotonou.', 'médecine', 'Ela estuda medicina em Cotonou.'),
        x('La ____ traditionnelle utilise des plantes.', 'médecine', 'A medicina tradicional usa plantas.'),
        x('La ____ a fait des progrès.', 'médecine', 'A medicina fez progressos.', 'pc'),
      ],
      explanation: {
        lead: 'A pessoa é **le médecin**, sem "e". O remédio, **le médicament**.',
        blocks: [
          block('Três palavras', 'Ciência, pessoa, comprimido.', [
            ['la **médecine**', 'a medicina'],
            ['le **médecin**', 'o médico'],
            ['le **médicament**', 'o remédio'],
          ]),
        ],
      },
    }),
    s('intérieur', 'noun', {
      definition: 'partie qui est dedans',
      definitionPt: 'parte que fica dentro',
      translationPt: 'interior, lado de dentro', english: 'inside', gender: 'm', topics: ['places'],
      antonym: ['extérieur', 'exterior'],
      examples: [
        x("L'____ de la maison est frais.", 'intérieur', 'O interior da casa é fresco.'),
        x("Reste à l'____, il pleut.", 'intérieur', 'Fique dentro, está chovendo.', 'i'),
        x('Les ____ sont peints en bleu.', 'intérieurs', 'Os interiores são pintados de azul.'),
      ],
      explanation: {
        lead: 'No papel francês, interior do país é **la province**.',
        blocks: [
          block('Interior do país', 'Nada a ver com "dentro".', [
            ['il vient de **province**', 'ele vem do interior'],
          ]),
        ],
      },
    }),
    s('extérieur', 'noun', {
      definition: 'partie qui est dehors',
      definitionPt: 'parte que fica fora',
      translationPt: 'exterior, lado de fora', english: 'outside', gender: 'm', topics: ['places'],
      antonym: ['intérieur', 'interior'],
      examples: [
        x("L'____ est peint chaque année.", 'extérieur', 'O lado de fora é pintado todo ano.'),
        x("On mange à l'____ ?", 'extérieur', 'Vamos comer do lado de fora?'),
        x("Vu de l'____, tout semble calme.", 'extérieur', 'Visto de fora, tudo parece calmo.'),
      ],
      explanation: {
        lead: "Exterior de outro país é **l'étranger**.",
        blocks: [
          block('Dois exteriores', 'Fora de casa ou do país.', [
            ["à l'**extérieur**", 'do lado de fora'],
            ["à l'**étranger**", 'no exterior'],
          ]),
        ],
      },
    }),
    s('poule', 'noun', {
      definition: 'oiseau de la ferme qui donne des œufs',
      definitionPt: 'ave da fazenda que dá ovos',
      translationPt: 'galinha', english: 'hen', gender: 'f', topics: ['animals'],
      examples: [
        x("La ____ n'aime pas l'eau.", 'poule', 'A galinha não gosta de água.'),
        x('Trois ____ dorment sur le toit.', 'poules', 'Três galinhas dormem no telhado.'),
        x('Cette ____ fait un œuf par jour.', 'poule', 'Esta galinha bota um ovo por dia.'),
      ],
      explanation: {
        lead: 'Medroso é "galinha molhada".',
        blocks: [
          block('Medroso', 'Como aqui, só que na chuva.', [
            ['quelle **poule** mouillée !', 'que medroso!'],
          ]),
        ],
      },
    }),
    s('coq', 'noun', {
      definition: 'mâle de la poule, qui chante le matin',
      definitionPt: 'macho da galinha, que canta de manhã',
      translationPt: 'galo', english: 'rooster', gender: 'm', topics: ['animals'],
      examples: [
        x("Le ____ chante à trois heures, l'idiot.", 'coq', 'O galo canta às três, o idiota.'),
        x('Un ____ sur une pirogue, quel spectacle !', 'coq', 'Um galo numa piroga, que espetáculo!'),
        x("Les ____ se répondent d'une maison à l'autre.", 'coqs', 'Os galos se respondem de uma casa a outra.'),
      ],
      explanation: {
        lead: 'O galo é o mascote da França, na camisa da seleção.',
        blocks: [
          block('Mudar de assunto do nada', '"Do galo ao burro".', [
            ["passer du **coq** à l'âne", 'pular de um assunto a outro'],
          ]),
        ],
      },
    }),
    s('chaise', 'noun', {
      definition: 'siège avec un dossier pour une personne',
      definitionPt: 'assento com encosto para uma pessoa',
      translationPt: 'cadeira', english: 'chair', gender: 'f', topics: ['home'],
      examples: [
        x('Il manque une ____.', 'chaise', 'Falta uma cadeira.'),
        x('Ne te balance pas sur ta ____ !', 'chaise', 'Não se balance na cadeira!', 'i'),
        x("Les ____ de l'école sont trop petites pour moi.", 'chaises', 'As cadeiras da escola são pequenas demais para mim.'),
      ],
      explanation: {
        lead: 'Cuidado com **chaire** e **chair** (carne): o "s" aqui soa "z".',
        blocks: [
          block('Indeciso', '"Entre duas cadeiras".', [
            ['assis entre deux **chaises**', 'em cima do muro'],
          ]),
        ],
      },
    }),
    s('sorte', 'noun', {
      definition: 'catégorie de choses qui se ressemblent',
      definitionPt: 'categoria de coisas que se parecem',
      translationPt: 'tipo, espécie', english: 'kind', gender: 'f', topics: ['descriptions'],
      synonyms: { espèce: 'espécie' },
      examples: [
        x("C'est une ____ de soupe froide.", 'sorte', 'É uma espécie de sopa fria.'),
        x('Il y a toutes ____ de poissons.', 'sortes', 'Tem todo tipo de peixe.'),
        x('Quelle ____ de bois tu utilises ?', 'sorte', 'Que tipo de madeira você usa?'),
      ],
      explanation: {
        lead: 'Falso amigo: sorte é **chance**; **sorte** é tipo.',
        blocks: [
          block('A salvação', 'Quando falta a palavra certa.', [
            ['une **sorte** de...', 'uma espécie de...'],
          ]),
        ],
      },
    }),
    s('seuil', 'noun', {
      definition: "entrée d'une maison, sous la porte",
      definitionPt: 'entrada de uma casa, debaixo da porta',
      translationPt: 'soleira, limiar', english: 'threshold', gender: 'm', topics: ['home'],
      examples: [
        x('On enlève ses chaussures sur le ____.', 'seuil', 'A gente tira os sapatos na soleira.'),
        x('Elle attend sur le ____.', 'seuil', 'Ela espera na soleira.'),
        x("On est au ____ d'une nouvelle vie.", 'seuil', 'Estamos no limiar de uma vida nova.'),
      ],
      explanation: {
        lead: 'Diga "söi", como em **œil** e **fauteuil**.',
        blocks: [
          block('O som "öi"', 'Rima boa.', [
            ['un faut**euil**, un écur**euil**', 'uma poltrona, um esquilo'],
          ]),
        ],
      },
    }),
    s('leçon', 'noun', {
      definition: "ce qu'on apprend en une fois avec un professeur",
      definitionPt: 'o que se aprende de uma vez com um professor',
      translationPt: 'lição, aula', english: 'lesson', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x("La ____ d'aujourd'hui : le subjonctif !", 'leçon', 'A lição de hoje: o subjuntivo!'),
        x("Cette histoire m'a servi de ____.", 'leçon', 'Esta história me serviu de lição.', 'pc'),
        x('Il donne des ____ de natation.', 'leçons', 'Ele dá aulas de natação.'),
      ],
      explanation: {
        lead: 'Cedilha antes do "o": **leçon**, **garçon**, **façon**.',
        blocks: [
          block('Dar lição', 'Nem sempre agrada.', [
            ["faire la **leçon** à quelqu'un", 'passar sermão em alguém'],
          ]),
        ],
      },
    }),
    s('puiser', 'verb', {
      definition: "prendre de l'eau dans un puits ou un lac",
      definitionPt: 'pegar água num poço ou lago',
      translationPt: 'tirar (água)', english: 'to draw', topics: ['actions', 'nature'],
      examples: [
        x("Les filles ____ l'eau à l'aube.", 'puisent', 'As meninas tiram água ao amanhecer.'),
        x('Il ____ son courage dans la musique.', 'puise', 'Ele tira a coragem da música.'),
        x("On a ____ l'eau douce plus loin.", 'puisé', 'A água doce foi tirada mais longe.', 'pc'),
      ],
      explanation: {
        lead: 'Do **puits**, "poço". Também se tiram do poço ideias e coragem.',
        blocks: [
          block('Exausto', 'O poço secou.', [
            ['je suis **épuisé**', 'estou exausto'],
          ]),
        ],
      },
    }),
    s('noyer', 'verb', {
      definition: "tuer dans l'eau ; avec « se », mourir dans l'eau",
      definitionPt: 'matar na água; com "se", morrer na água',
      translationPt: 'afogar', english: 'to drown', topics: ['actions', 'nature'],
      examples: [
        x("Personne ne s'est jamais ____ ici.", 'noyé', 'Ninguém nunca se afogou aqui.', 'pc'),
        x("Il se ____ dans un verre d'eau.", 'noie', "Ele se afoga num copo d'água."),
        x('Il a ____ son riz dans la sauce.', 'noyé', 'Ele afogou o arroz no molho.', 'pc'),
      ],
      explanation: {
        lead: 'O "y" vira "i": **je me noie**, **nous nous noyons**. E **un noyer** é a nogueira.',
        blocks: [
          block("Tempestade em copo d'água", 'Igual à nossa.', [
            ["se **noyer** dans un verre d'eau", "afogar-se num copo d'água"],
          ]),
        ],
      },
    }),
    s('échelle', 'noun', {
      definition: 'objet avec des barreaux pour monter',
      definitionPt: 'objeto com degraus para subir',
      translationPt: 'escada (de mão)', english: 'ladder', gender: 'f', topics: ['home'],
      examples: [
        x("Monte par l'____.", 'échelle', 'Suba pela escada.', 'i'),
        x("L'____ glisse quand il pleut.", 'échelle', 'A escada escorrega quando chove.'),
        x('Chaque maison a son ____.', 'échelle', 'Cada casa tem a sua escada de mão.'),
      ],
      explanation: {
        lead: 'Escada fixa é **escalier**. **Échelle** é também a escala do mapa.',
        blocks: [
          block('Duas escadas', 'De mão ou de casa.', [
            ['une **échelle**', 'uma escada de mão'],
            ['un **escalier**', 'uma escada'],
          ]),
        ],
      },
    }),
    s('aménager', 'verb', {
      definition: "organiser un lieu pour l'utiliser mieux",
      definitionPt: 'organizar um lugar para usá-lo melhor',
      translationPt: 'adaptar, reformar', english: 'to fit out', topics: ['actions', 'home'],
      examples: [
        x('Il ____ le toit en terrasse.', 'aménage', 'Ele está transformando o telhado em terraço.'),
        x("On a ____ l'école sur l'eau.", 'aménagé', 'A escola foi montada na água.', 'pc'),
        x('Il faut ____ un coin pour le cochon.', 'aménager', 'É preciso arrumar um canto para o porco.', 'inf'),
      ],
      explanation: {
        lead: 'Um "m": **aménager** (adaptar); dois: **emménager** (mudar-se).',
        blocks: [
          block('Um "m" ou dois', 'Não confunda na obra.', [
            ['**aménager** une pièce', 'adaptar um cômodo'],
            ['**emménager** dans un appartement', 'mudar-se para um apartamento'],
          ]),
        ],
      },
    }),
    s('tribu', 'noun', {
      definition: 'groupe de familles qui vivent ensemble avec un chef',
      definitionPt: 'grupo de famílias que vivem juntas com um chefe',
      translationPt: 'tribo', english: 'tribe', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ a fui vers le lac.', 'tribu', 'A tribo fugiu para o lago.', 'pc'),
        x('Dimanche, toute la ____ mange chez nous !', 'tribu', 'Domingo, a tribo toda come lá em casa!'),
        x('Les ____ voisines venaient échanger du sel.', 'tribus', 'As tribos vizinhas vinham trocar sal.', 'im'),
      ],
      explanation: {
        lead: 'Termina em **-u**, mas é feminino: **une tribu**.',
        blocks: [
          block('Gente em "-u"', 'Exceções femininas.', [
            ['la vert**u**, la trib**u**', 'a virtude, a tribo'],
          ]),
        ],
      },
    }),
    s('paludisme', 'noun', {
      definition: 'maladie donnée par les moustiques',
      definitionPt: 'doença transmitida pelos mosquitos',
      translationPt: 'malária', english: 'malaria', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ tue encore.', 'paludisme', 'A malária ainda mata.'),
        x('Dors sous le filet contre le ____.', 'paludisme', 'Durma debaixo da rede contra a malária.', 'i'),
        x('Un vaccin contre le ____ arrive.', 'paludisme', 'Uma vacina contra a malária está chegando.'),
      ],
      explanation: {
        lead: 'Na África, todo mundo encurta: **le palu**.',
        blocks: [
          block('Abreviado', 'Você vai ouvir assim.', [
            ["j'ai eu le **palu**", 'tive malária'],
          ]),
        ],
      },
    }),
    s('fièvre', 'noun', {
      definition: 'quand le corps est trop chaud',
      definitionPt: 'quando o corpo está quente demais',
      translationPt: 'febre', english: 'fever', gender: 'f', topics: ['home'],
      examples: [
        x("J'ai de la ____.", 'fièvre', 'Estou com febre.'),
        x('La ____ est tombée ce matin.', 'fièvre', 'A febre baixou hoje de manhã.', 'pc'),
        x('Il a quarante de ____ !', 'fièvre', 'Ele está com quarenta de febre!'),
      ],
      explanation: {
        lead: 'Ter febre: **avoir de la fièvre**. O termômetro concorda.',
        blocks: [
          block('Febre de sábado', 'O filme.', [
            ['« La **Fièvre** du samedi soir »', '"Os Embalos de Sábado à Noite"'],
          ]),
        ],
      },
    }),
    s('sol', 'noun', {
      definition: 'partie sur laquelle on marche',
      definitionPt: 'parte sobre a qual se anda',
      translationPt: 'chão, solo', english: 'floor', gender: 'm', topics: ['home', 'nature'],
      antonym: ['plafond', 'teto'],
      examples: [
        x("Entre les planches du ____, on voit l'eau.", 'sol', 'Entre as tábuas do chão, vê-se a água.'),
        x("Le ____ bouge un peu, c'est normal.", 'sol', 'O chão se mexe um pouco, é normal.'),
        x('Certains ____ sont trop humides.', 'sols', 'Alguns solos são úmidos demais.'),
      ],
      explanation: {
        lead: 'Falso amigo: sol é **soleil**. **Sol** é o chão e a nota musical.',
        blocks: [
          block('Sol ou chão', 'Um engano clássico.', [
            ['le **soleil**', 'o sol'],
            ['le **sol**', 'o chão'],
          ]),
        ],
      },
    }),
    s('enseigner', 'verb', {
      definition: 'aider les autres à apprendre',
      definitionPt: 'ajudar os outros a aprender',
      translationPt: 'ensinar', english: 'to teach', topics: ['actions', 'work'],
      antonym: ['apprendre', 'aprender'],
      examples: [
        x('Dada Sèna ____ à lire et à nager.', 'enseigne', 'A Dada Sèna ensina a ler e a nadar.'),
        x('Il a ____ trente ans ici.', 'enseigné', 'Ele ensinou trinta anos aqui.', 'pc'),
        x("J'aimerais ____ ma langue.", 'enseigner', 'Eu gostaria de ensinar a minha língua.', 'inf'),
      ],
      explanation: {
        lead: '**Enseigner** é a profissão. Entre amigos, "me ensina" é **apprends-moi**.',
        blocks: [
          block('Quem ensina', 'A pessoa.', [
            ['un **enseignant**', 'um professor'],
          ]),
        ],
      },
    }),
    s('éducation', 'noun', {
      definition: 'fait de former les enfants ; aussi, bonnes manières',
      definitionPt: 'fato de formar as crianças; também, bons modos',
      translationPt: 'educação', english: 'education', gender: 'f', topics: ['work', 'people'],
      examples: [
        x("L'____ change une vie.", 'éducation', 'A educação muda uma vida.'),
        x("Il n'a aucune ____ !", 'éducation', 'Ele não tem educação nenhuma!'),
        x("Le ministère de l'____ a promis des bancs.", 'éducation', 'O ministério da Educação prometeu bancos.', 'pc'),
      ],
      explanation: {
        lead: 'Bem-educado: **bien élevé**. "Élever" é criar os filhos.',
        blocks: [
          block('Mal-educado', 'Bronca de avó.', [
            ['mal **élevé** !', 'mal-educado!'],
          ]),
        ],
      },
    }),
    s('promener', 'verb', {
      definition: "emmener quelqu'un marcher pour le plaisir",
      definitionPt: 'levar alguém para andar por prazer',
      translationPt: 'passear (com)', english: 'to walk', topics: ['actions', 'hobbies'],
      examples: [
        x('Elle ____ son canard le soir.', 'promène', 'Ela passeia com o pato à noite.'),
        x("On s'est ____ sur le lac.", 'promenés', 'A gente passeou no lago.', 'pc'),
        x('Viens te ____ avec nous !', 'promener', 'Venha passear com a gente!', 'inf'),
      ],
      explanation: {
        lead: 'Sozinho, precisa de "se": **je me promène**. Cachorro, não: **je promène le chien**.',
        blocks: [
          block('O passeio', 'O nome.', [
            ['une **promenade**', 'um passeio'],
          ]),
        ],
      },
    }),
    s('barque', 'noun', {
      definition: 'petit bateau simple',
      definitionPt: 'barco pequeno e simples',
      translationPt: 'bote, barco', english: 'rowboat', gender: 'f', topics: ['transport'],
      examples: [
        x("La ____ prend un peu l'eau.", 'barque', 'O bote faz um pouco de água.'),
        x("Attache la ____ à l'échelle.", 'barque', 'Amarre o bote na escada.', 'i'),
        x('Des ____ pleines de fruits arrivent.', 'barques', 'Chegam botes cheios de frutas.'),
      ],
      explanation: {
        lead: 'Exagerar é "carregar o bote": **charger la barque**.',
        blocks: [
          block('Tocar o barco', 'Quem comanda a família.', [
            ['mener sa **barque**', 'tocar a própria vida'],
          ]),
        ],
      },
    }),
    s('activité', 'noun', {
      definition: "chose qu'on fait pour son travail ou son plaisir",
      definitionPt: 'coisa que se faz por trabalho ou prazer',
      translationPt: 'atividade', english: 'activity', gender: 'f', topics: ['actions', 'hobbies'],
      examples: [
        x('La pêche est la première ____ du village.', 'activité', 'A pesca é a primeira atividade do vilarejo.'),
        x('Quelles ____ proposez-vous ?', 'activités', 'Que atividades vocês oferecem?'),
        x('Ce volcan est en ____.', 'activité', 'Este vulcão está em atividade.'),
      ],
      explanation: {
        lead: '**-ité** outra vez: sempre feminino.',
        blocks: [
          block('Atividades extras', 'Quarta-feira das crianças.', [
            ['des **activités** pour enfants', 'atividades para crianças'],
          ]),
        ],
      },
    }),
    s('membre', 'noun', {
      definition: "personne d'un groupe ; aussi, bras ou jambe",
      definitionPt: 'pessoa de um grupo; também, braço ou perna',
      translationPt: 'membro', english: 'member', gender: 'm', topics: ['people', 'home'],
      examples: [
        x('Tous les ____ de la famille travaillent.', 'membres', 'Todos os membros da família trabalham.'),
        x('Tu es ____ du club, maintenant !', 'membre', 'Você é membro do clube agora!'),
        x('Un ____ du conseil prend la parole.', 'membre', 'Um membro do conselho toma a palavra.'),
      ],
      explanation: {
        lead: 'Vale para os dois gêneros: **elle est membre du club**.',
        blocks: [
          block('Sócio', 'A carteirinha.', [
            ['une carte de **membre**', 'uma carteirinha de sócio'],
          ]),
        ],
      },
    }),
    s('unité', 'noun', {
      definition: "fait d'être ensemble ; aussi, une seule chose",
      definitionPt: 'fato de estar junto; também, uma coisa só',
      translationPt: 'unidade, união', english: 'unity', gender: 'f', topics: ['people', 'descriptions'],
      antonym: ['division', 'divisão'],
      examples: [
        x("L'____ fait la force du village.", 'unité', 'A união faz a força do vilarejo.'),
        x("Le prix est à l'____.", 'unité', 'O preço é por unidade.'),
        x('Il manque deux ____.', 'unités', 'Faltam duas unidades.'),
      ],
      explanation: {
        lead: "O provérbio usa a irmã: **l'union fait la force**.",
        blocks: [
          block('A união faz a força', 'A versão oficial.', [
            ["l'**union** fait la force", 'a união faz a força'],
          ]),
        ],
      },
    }),
    s('adulte', 'noun', {
      definition: "personne qui n'est plus un enfant",
      definitionPt: 'pessoa que não é mais criança',
      translationPt: 'adulto', english: 'adult', gender: 'm', topics: ['people'],
      antonym: ['enfant', 'criança'],
      examples: [
        x('Les ____ pêchent, les petits apprennent.', 'adultes', 'Os adultos pescam, os pequenos aprendem.'),
        x("Un ____ doit t'accompagner.", 'adulte', 'Um adulto deve acompanhar você.'),
        x('Tarif ____ ou enfant ?', 'adulte', 'Preço de adulto ou de criança?'),
      ],
      explanation: {
        lead: '**Un** ou **une adulte**. Gente grande, para os pequenos: **les grandes personnes**.',
        blocks: [
          block('O Pequeno Príncipe', 'Assim ele chama.', [
            ['les **grandes personnes**', 'as pessoas grandes'],
          ]),
        ],
      },
    }),
    s('joindre', 'verb', {
      definition: 'mettre ensemble ; aussi, réussir à parler au téléphone',
      definitionPt: 'pôr junto; também, conseguir falar ao telefone',
      translationPt: 'juntar, contatar', english: 'to reach', topics: ['actions', 'communication'],
      antonym: ['séparer', 'separar'],
      examples: [
        x('On ne peut pas la ____ ce soir.', 'joindre', 'Não dá para falar com ela esta noite.', 'inf'),
        x("J'ai ____ une photo au message.", 'joint', 'Anexei uma foto à mensagem.', 'pc'),
        x('Ils ____ les deux barques.', 'joignent', 'Eles juntam os dois botes.'),
      ],
      explanation: {
        lead: 'No fim do mês, é preciso "juntar as duas pontas".',
        blocks: [
          block('Anexo', 'No e-mail.', [
            ['en pièce **jointe**', 'em anexo'],
          ]),
        ],
      },
    }),
    s('séparer', 'verb', {
      definition: "mettre loin l'un de l'autre",
      definitionPt: 'pôr longe um do outro',
      translationPt: 'separar', english: 'to separate', topics: ['actions'],
      antonym: ['réunir', 'reunir'],
      examples: [
        x('Un canal ____ les deux familles.', 'sépare', 'Um canal separa as duas famílias.'),
        x("Ils se sont ____ l'an dernier.", 'séparés', 'Eles se separaram no ano passado.', 'pc'),
        x('Il faut ____ ces deux coqs !', 'séparer', 'É preciso separar estes dois galos!', 'inf'),
      ],
      explanation: {
        lead: 'Casal que termina: **ils se sont séparés**.',
        blocks: [
          block('Separadamente', 'Na loja de presentes.', [
            ['un paquet **séparé**', 'um pacote separado'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p("Mets-toi à l'aise", {
      definition: "pour inviter quelqu'un à se sentir chez lui",
      definitionPt: 'Você sobe a escada e a dona da casa estende a esteira.',
      translationPt: 'fique à vontade', english: 'Make yourself comfortable', topics: ['greetings', 'home'],
      example: { text: "Entre, assieds-toi, mets-toi à l'____ !", answer: 'aise', wrong: ['aile', 'aise-toi', 'air'], pt: 'Entre, sente-se, fique à vontade!' },
      explanation: {
        lead: "Com quem você trata por **vous**: **mettez-vous à l'aise**.",
        blocks: [
          block('Pouco à vontade', 'O contrário.', [
            ["mal à l'**aise**", 'pouco à vontade'],
          ]),
        ],
      },
    }),
    p('Tout le monde à bord !', {
      definition: 'pour faire monter les gens dans un bateau',
      definitionPt: 'O barco da escola já está de saída.',
      translationPt: 'todos a bordo!', english: 'All aboard!', topics: ['transport'],
      example: { text: 'On part, tout le monde à ____ !', answer: 'bord', wrong: ['bords', 'port', 'bar'], pt: 'Vamos partir, todos a bordo!' },
      explanation: {
        lead: '**Bord** é beira e também o lado do barco.',
        blocks: [
          block('Beira', 'Do lago ou da mesa.', [
            ['au **bord** du lac', 'à beira do lago'],
          ]),
        ],
      },
    }),
    p('Attention à la marche !', {
      definition: "pour éviter que quelqu'un tombe",
      definitionPt: 'O guia avisa antes de você pisar no vazio.',
      translationPt: 'cuidado com o degrau!', english: 'Watch your step!', topics: ['communication'],
      example: { text: "C'est haut, attention à la ____ !", answer: 'marche', wrong: ['marché', 'manche', 'marque'], pt: 'É alto, cuidado com o degrau!' },
      explanation: {
        lead: '**Marche** é degrau, marcha e caminhada.',
        blocks: [
          block('No metrô de Paris', 'O aviso de sempre.', [
            ['attention à la **marche** en descendant', 'cuidado com o degrau ao descer'],
          ]),
        ],
      },
    }),
    p("Comme un poisson dans l'eau", {
      definition: "très à l'aise",
      definitionPt: 'A menina de cinco anos rema, canta e come ao mesmo tempo.',
      translationPt: 'como um peixe na água', english: "in one's element", topics: ['descriptions'],
      example: { text: "Ici, elle est comme un ____ dans l'eau.", answer: 'poisson', wrong: ['poison', 'poissons', 'boisson'], pt: 'Aqui, ela está como um peixe na água.' },
      explanation: {
        lead: 'Um "s" ou dois: **poisson** (peixe), **poison** (veneno)!',
        blocks: [
          block('Perigo no cardápio', 'Cuidado com o "s".', [
            ['poi**ss**on', 'peixe'],
            ['poi**s**on', 'veneno'],
          ]),
        ],
      },
    }),
    p('Ça coule de source', {
      definition: 'quand une chose est évidente',
      definitionPt: 'Você pergunta por que ninguém tem carro no meio do lago.',
      translationPt: 'é óbvio, é natural', english: 'It goes without saying', topics: ['communication'],
      example: { text: "On vit sur l'eau, on nage : ça coule de ____.", answer: 'source', wrong: ['sauce', 'course', 'sources'], pt: 'A gente vive na água, a gente nada: é óbvio.' },
      explanation: {
        lead: '"Corre da fonte": vem sozinho, sem esforço.',
        blocks: [
          block('Vai sem dizer', 'Outra maneira.', [
            ['ça va **sans dire**', 'nem precisa dizer'],
          ]),
        ],
      },
    }),
    p("Il y a de l'eau dans le gaz", {
      definition: 'quand une dispute se prépare',
      definitionPt: 'Os dois vizinhos não se cumprimentam mais.',
      translationPt: 'o clima está pesado', english: "There's trouble brewing", topics: ['feelings'],
      example: { text: "Entre eux, il y a de l'____ dans le gaz.", answer: 'eau', wrong: ['os', 'haut', 'air'], pt: 'Entre eles, o clima está pesado.' },
      explanation: {
        lead: 'Água na panela derrama e apaga o gás do fogão: lá vem briga.',
        blocks: [
          block('Briga', 'O próximo passo.', [
            ['ils se sont **disputés**', 'eles brigaram'],
          ]),
        ],
      },
    }),
    p("Petit à petit, l'oiseau fait son nid", {
      definition: 'avec de la patience, on arrive à tout',
      definitionPt: 'A casa de palafitas levou dois anos para ficar pronta.',
      translationPt: 'de grão em grão, a galinha enche o papo', english: 'Slow and steady wins the race', topics: ['time'],
      example: { text: "Planche après planche : petit à petit, l'oiseau fait son ____.", answer: 'nid', wrong: ['nids', 'lit', 'midi'], pt: 'Tábua por tábua: de grão em grão, a galinha enche o papo.' },
      explanation: {
        lead: '"Pouco a pouco, o pássaro faz o ninho". O "d" de **nid** é mudo.',
        blocks: [
          block('Ninhos na estrada', 'O buraco do asfalto.', [
            ['un **nid** de poule', 'um buraco na estrada'],
          ]),
        ],
      },
    }),
    p('Je me débrouille', {
      definition: 'quand on arrive à faire une chose sans aide',
      definitionPt: 'Perguntam se você sabe remar.',
      translationPt: 'eu me viro', english: 'I get by', topics: ['actions', 'communication'],
      example: { text: "Mon français n'est pas parfait, mais je me ____.", answer: 'débrouille', wrong: ['débrouillé', 'brouille', 'dépouille'], pt: 'O meu francês não é perfeito, mas eu me viro.' },
      explanation: {
        lead: 'O verbo nacional do jeitinho francês: **se débrouiller**.',
        blocks: [
          block('Vire-se!', 'Menos gentil.', [
            ['**débrouille**-toi !', 'se vire!'],
          ]),
        ],
      },
    }),
    p("Tomber à l'eau", {
      definition: 'quand un projet ne se fait pas',
      definitionPt: 'Choveu, o professor adoeceu, o passeio acabou.',
      translationPt: 'ir por água abaixo', english: 'to fall through', topics: ['descriptions'],
      example: { text: "Notre pique-nique est tombé à l'____.", answer: 'eau', wrong: ['os', 'haut', 'aube'], pt: 'O nosso piquenique foi por água abaixo.' },
      explanation: {
        lead: 'Em Ganvié, vale nos dois sentidos.',
        blocks: [
          block('Plano B', 'Depois do banho.', [
            ['il faut un **plan B**', 'é preciso um plano B'],
          ]),
        ],
      },
    }),
    p('À charge de revanche', {
      definition: "pour dire qu'on rendra le service",
      definitionPt: 'Ela remou por você a manhã inteira.',
      translationPt: 'fico devendo essa', english: 'I owe you one', topics: ['communication'],
      example: { text: 'Merci pour le coup de main, à charge de ____ !', answer: 'revanche', wrong: ['dimanche', 'revenge', 'branche'], pt: 'Obrigado pela ajuda, fico devendo essa!' },
      explanation: {
        lead: '**Revanche** não é só vingança: é a sua vez de ajudar.',
        blocks: [
          block('Fico devendo', 'Mais falado.', [
            ['je te **revaudrai** ça', 'eu retribuo essa'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('ganvie-marche', 'Le marché flottant', {
      cefr: 'B1',
      summaryPt: 'No mercado: os barcos, a troca e o pato que não está à venda',
      topics: ['food', 'money'],
      dialogue: {
        scene: 'Une marchande arrête sa barque contre la tienne.',
        scenePt: 'Uma vendedora encosta o bote dela no seu.',
        partner: { name: 'Maman Afi, marchande', icon: '🥬' },
        turns: [
          { speaker: 'them', text: 'Tomates, piments, poisson fumé ! Tu veux quoi ?', pt: 'Tomate, pimenta, peixe defumado! Quer o quê?' },
          { speaker: 'you', text: "Bonjour ! Des bananes, s'il te plaît.", pt: 'Bom dia! Bananas, por favor.', wrong: ["Bonjour ! De bananes, s'il te plaît.", 'Bonjour ! Des bananes, si te plaît il.', "Bonjour ! Des bananiers, s'il te plaît."] },
          { speaker: 'them', text: 'Et tu me donnes quoi ?', pt: 'E o que você me dá?' },
          { speaker: 'you', text: "De l'argent ? Ou... un chargeur ?", pt: 'Dinheiro? Ou... um carregador?', wrong: ['Du argent ? Ou... un chargeur ?', "De l'argent ? Où... un chargeur ?", "De l'argent ? Ou... une chargeur ?"] },
          { speaker: 'them', text: 'Un chargeur ! Oui ! Voilà vingt bananes.', pt: 'Um carregador! Sim! Aqui estão vinte bananas.' },
          { speaker: 'you', text: 'Merci ! Un ____ de sourires suffit.', answer: 'échange', wrong: ['échanges', 'écharpe', 'écran'], pt: 'Obrigado! Uma troca de sorrisos basta.' },
          { speaker: 'them', text: 'Avec toi, oui. Avec ma voisine, il faut aussi du sel.', pt: 'Com você, sim. Com a minha vizinha, precisa também de sal.' },
          { speaker: 'you', text: 'Et ce canard, il coûte combien ?', pt: 'E este pato, quanto custa?', wrong: ['Et ce canard, il coûte comment ?', 'Et cette canard, il coûte combien ?', 'Et ce canard, il compte combien ?'] },
          { speaker: 'them', text: "Lui ? Jamais ! C'est mon associé.", pt: 'Ele? Nunca! É o meu sócio.' },
          { speaker: 'you', text: 'Le ____ a sa propre pirogue. Je vois !', answer: 'canard', wrong: ['canards', 'canapé', 'carnaval'], pt: 'O pato tem a sua própria piroga. Estou vendo!' },
          { speaker: 'them', text: 'Et il connaît mieux les prix que moi.', pt: 'E ele conhece os preços melhor do que eu.' },
          { speaker: 'you', text: 'Au revoir, monsieur le canard !', pt: 'Tchau, senhor pato!', wrong: ['Au revoir, monsieur la canard !', 'Au revoir, monsieur le carnaval !', 'À revoir, monsieur le canard !'] },
        ],
      },
    }),
    frenchDialogue('ganvie-ecole', "L'école sur l'eau", {
      cefr: 'B1',
      summaryPt: 'Na escola flutuante: a chamada, a galinha e a pergunta sobre o carro',
      topics: ['work', 'people'],
      dialogue: {
        scene: 'Les élèves de Dada Sèna te posent des questions.',
        scenePt: 'Os alunos da Dada Sèna fazem perguntas a você.',
        partner: { name: 'Codjo, huit ans', icon: '🎒' },
        turns: [
          { speaker: 'them', text: "Monsieur, c'est vrai que ta maison a des roues ?", pt: 'Senhor, é verdade que a sua casa tem rodas?' },
          { speaker: 'you', text: 'Oui ! Un petit bus jaune.', pt: 'É! Um micro-ônibus amarelo.', wrong: ['Oui ! Un petite bus jaune.', 'Oui ! Un petit bus jeune.', 'Oui ! Une petit bus jaune.'] },
          { speaker: 'them', text: 'Et il flotte ?', pt: 'E ele boia?' },
          { speaker: 'you', text: "Non, pas du tout ! Et toi, tu viens comment à l'école ?", pt: 'Não, nem um pouco! E você, como vem para a escola?', wrong: ["Non, pas du tout ! Et toi, tu viens combien à l'école ?", "Non, pas de tout ! Et toi, tu viens comment à l'école ?", "Non, pas du tout ! Et toi, tu vient comment à l'école ?"] },
          { speaker: 'them', text: "Tout seul, en pirogue. J'ai huit ans, quand même !", pt: 'Sozinho, de piroga. Já tenho oito anos, né!' },
          { speaker: 'you', text: 'Bravo ! À sept ans, ici, on est ____.', answer: 'autonome', wrong: ['autonomes', 'automne', 'autorité'], pt: 'Parabéns! Aos sete anos, aqui, a gente é independente.' },
          { speaker: 'them', text: 'À six ans ! Tu sais nager, au moins ?', pt: 'Aos seis! Você sabe nadar, pelo menos?' },
          { speaker: 'you', text: "Mon français n'est pas parfait, mais je me ____.", answer: 'débrouille', wrong: ['débrouillé', 'brouille', 'dépouille'], pt: 'O meu francês não é perfeito, mas eu me viro.' },
          { speaker: 'them', text: 'Alors, tu peux jouer avec nous à la récré.', pt: 'Então você pode brincar com a gente no recreio.' },
          { speaker: 'you', text: "D'accord ! Allez vous ____, je compte !", answer: 'cacher', wrong: ['caché', 'cachons', 'cachez'], pt: 'Combinado! Vão se esconder, estou contando!' },
          { speaker: 'them', text: "Dans l'eau, monsieur ! On se cache dans l'eau !", pt: 'Na água, senhor! A gente se esconde na água!' },
          { speaker: 'you', text: "Oh là ! Les ____ de l'école sont trop petites pour moi. Et le lac, trop grand !", answer: 'chaises', wrong: ['chaise', 'chaînes', 'chemises'], pt: 'Eita! As cadeiras da escola são pequenas demais para mim. E o lago, grande demais!' },
        ],
      },
    }),
    frenchDialogue('ganvie-nuit', 'Une nuit sur pilotis', {
      cefr: 'B1',
      summaryPt: 'Na pousada: o mosquiteiro, o chão que mexe e o galo sem relógio',
      topics: ['home', 'animals'],
      dialogue: {
        scene: "Tu dors chez l'habitant, au-dessus du lac.",
        scenePt: 'Você dorme na casa de um morador, em cima do lago.',
        partner: { name: 'Papa Hounsa, ton hôte', icon: '🛖' },
        turns: [
          { speaker: 'them', text: 'Voilà ta chambre ! Elle est simple, mais la vue...', pt: 'Aqui está o seu quarto! É simples, mas a vista...' },
          { speaker: 'you', text: "C'est parfait ! On dort sur une ____.", answer: 'natte', wrong: ['nattes', 'nature', 'datte'], pt: 'É perfeito! A gente dorme numa esteira.' },
          { speaker: 'them', text: "Oui, c'est bon pour le dos. Surtout, une chose.", pt: 'Sim, faz bem para as costas. Só uma coisa.' },
          { speaker: 'you', text: 'Je sais : ferme bien la ____.', answer: 'moustiquaire', wrong: ['moustiquaires', 'moustique', 'mosaïque'], pt: 'Eu sei: feche bem o mosquiteiro.' },
          { speaker: 'them', text: 'Exactement ! Les moustiques adorent les touristes.', pt: 'Exatamente! Os mosquitos adoram turistas.' },
          { speaker: 'you', text: 'Et ça bouge, non ?', pt: 'E está se mexendo, não?', wrong: ['Et ça bouche, non ?', 'Et ça bouger, non ?', 'Et se bouge, non ?'] },
          { speaker: 'them', text: "C'est le lac qui respire. On s'habitue.", pt: 'É o lago respirando. A gente se acostuma.' },
          { speaker: 'you', text: "Le ____ de l'eau monte en septembre. Et on est en août !", answer: 'niveau', wrong: ['niveaux', 'neveu', 'rideau'], pt: 'O nível da água sobe em setembro. E estamos em agosto!' },
          { speaker: 'them', text: "Tranquille, tu as un mètre d'avance. Bonne nuit !", pt: 'Tranquilo, você tem um metro de folga. Boa noite!' },
          { speaker: 'you', text: "Bonne nuit. C'est quoi, ce cri ?", pt: 'Boa noite. Que grito é esse?', wrong: ["Bonne nuit. C'est qui, cette cri ?", "Bon nuit. C'est quoi, ce cri ?", "Bonne nuit. C'est quoi, ce crie ?"] },
          { speaker: 'them', text: "C'est Général, mon coq. Il n'a pas de montre.", pt: 'É o General, o meu galo. Ele não tem relógio.' },
          { speaker: 'you', text: "Le ____ chante à trois heures, l'idiot.", answer: 'coq', wrong: ['coqs', 'cou', 'côté'], pt: 'O galo canta às três, o idiota.' },
          { speaker: 'them', text: 'Il répète pour demain. Bonne nuit quand même !', pt: 'Está ensaiando para amanhã. Boa noite mesmo assim!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Dada Sèna t'apprend à pagayer avant de te laisser entrer dans sa classe.",
      scenePt: 'A Dada Sèna ensina você a remar antes de deixar você entrar na sala dela.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Dans mon école, on arrive en pagayant. Prends ça.', pt: 'Na minha escola, a gente chega remando. Pegue isto.' },
        { speaker: 'you', text: "D'accord... Oh, ça tourne !", pt: 'Certo... Ah, está girando!', wrong: ["D'accord... Oh, ça tour !", "D'accord... Oh, ça tourner !", "D'accord... Oh, se tourne !"] },
        { speaker: 'them', text: 'Tu fais des ronds, comme un canard triste.', pt: 'Você está fazendo círculos, como um pato triste.' },
        { speaker: 'you', text: 'Chacun pagaie à sa ____. Non ?', answer: 'manière', wrong: ['manières', 'matière', 'maître'], pt: 'Cada um rema à sua maneira. Não?' },
        { speaker: 'them', text: 'La tienne va nous ramener à Dakar ! Un coup à gauche, un coup à droite.', pt: 'A sua vai nos levar de volta a Dacar! Uma remada à esquerda, uma à direita.' },
        { speaker: 'you', text: 'Gauche... droite... On avance !', pt: 'Esquerda... direita... Estamos avançando!', wrong: ['Gauche... droit... On avance !', 'Gauche... droite... On avancer !', 'Gaucher... droite... On avance !'] },
        { speaker: 'them', text: "Bravo ! Regarde les enfants, ils t'applaudissent.", pt: 'Parabéns! Olhe as crianças, elas estão aplaudindo você.' },
        { speaker: 'you', text: "Les ____ pêchent, les petits apprennent. C'est moi, le petit !", answer: 'adultes', wrong: ['adulte', 'adresses', 'additions'], pt: 'Os adultos pescam, os pequenos aprendem. O pequeno sou eu!' },
        { speaker: 'them', text: "L'eau n'a pas d'âge. Attention, le marché passe !", pt: 'A água não tem idade. Cuidado, o mercado está passando!' },
        { speaker: 'you', text: 'Des ____ pleines de fruits arrivent. Comment on freine ?', answer: 'barques', wrong: ['barque', 'banques', 'bagues'], pt: 'Chegam botes cheios de frutas. Como se freia?' },
        { speaker: 'them', text: "On ne freine pas, on s'excuse !", pt: 'Não se freia, pede-se desculpa!' },
        { speaker: 'you', text: 'Pardon, madame ! Pardon, monsieur le canard !', pt: 'Desculpe, senhora! Desculpe, senhor pato!', wrong: ['Pardon, madame ! Pardon, messieurs le canard !', 'Pardonne, madame ! Pardon, monsieur le canard !', 'Pardon, madame ! Pardon, monsieur la canard !'] },
        { speaker: 'them', text: "Très poli. Tu as réussi l'examen d'entrée.", pt: 'Muito educado. Você passou no exame de entrada.' },
        { speaker: 'you', text: 'Merci pour le coup de main, à charge de ____ !', answer: 'revanche', wrong: ['dimanche', 'revenge', 'branche'], pt: 'Obrigado pela ajuda, fico devendo essa!' },
        { speaker: 'them', text: 'Je sais. Tu vas lire une histoire à mes quarante élèves !', pt: 'Eu sei. Você vai ler uma história para os meus quarenta alunos!' },
        { speaker: 'you', text: 'Avec plaisir ! Et ils vont corriger mon accent.', pt: 'Com prazer! E eles vão corrigir o meu sotaque.', wrong: ['Avec plaisir ! Et ils vont corrigent mon accent.', 'Avec plaisir ! Et ils vont corriger ma accent.', 'Avec plaisir ! Et ils vont corriger mon accident.'] },
        { speaker: 'them', text: 'Bien sûr. Ce sont les professeurs les plus sévères du lac !', pt: 'Claro. São os professores mais severos do lago!' },
      ],
    },
    {
      scene: 'Dada Sèna raconte comment le village est né, et te pose des questions.',
      scenePt: 'A Dada Sèna conta como o vilarejo nasceu e faz perguntas a você.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Pourquoi un village au milieu d'un lac, à ton avis ?", pt: 'Por que um vilarejo no meio de um lago, na sua opinião?' },
        { speaker: 'you', text: 'Pour la vue ? Pour les poissons ?', pt: 'Pela vista? Pelos peixes?', wrong: ['Pour le vue ? Pour les poissons ?', 'Pour la vue ? Pour les poisons ?', 'Par la vue ? Pour les poisson ?'] },
        { speaker: 'them', text: 'Non. Un roi vendait les gens, et ses soldats arrivaient.', pt: 'Não. Um rei vendia as pessoas, e os soldados dele estavam chegando.' },
        { speaker: 'you', text: "La ____ a fui vers le lac. C'est ça ?", answer: 'tribu', wrong: ['tribus', 'trou', 'traite'], pt: 'A tribo fugiu para o lago. É isso?' },
        { speaker: 'them', text: 'Oui ! Et la religion du roi avait une règle bizarre.', pt: 'Isso! E a religião do rei tinha uma regra esquisita.' },
        { speaker: 'you', text: "Les ____ du roi n'aimaient pas l'eau. J'ai lu ça !", answer: 'guerriers', wrong: ['guerrier', 'guerres', 'guérisseurs'], pt: 'Os guerreiros do rei não gostavam de água. Eu li isso!' },
        { speaker: 'them', text: "Très bien ! L'eau était sacrée. Interdit d'y entrer pour se battre.", pt: 'Muito bem! A água era sagrada. Proibido entrar nela para lutar.' },
        { speaker: 'you', text: 'Une ____ a sauvé le village. Quelle intelligence !', answer: 'ruse', wrong: ['ruses', 'rue', 'ruine'], pt: 'Uma artimanha salvou o vilarejo. Que inteligência!' },
        { speaker: 'them', text: 'Ganvié veut dire : « on est sauvés ». Et on est toujours là.', pt: 'Ganvié quer dizer: "estamos salvos". E ainda estamos aqui.' },
        { speaker: 'you', text: 'Depuis combien de temps ?', pt: 'Há quanto tempo?', wrong: ['Depuis comment de temps ?', 'Depuis combien de tant ?', 'Il y a combien de temps depuis ?'] },
        { speaker: 'them', text: 'Trois cents ans ! Trente mille personnes, sans un trottoir.', pt: 'Trezentos anos! Trinta mil pessoas, sem uma calçada.' },
        { speaker: 'you', text: "L'____ fait la force du village. J'ai bien compris la leçon.", answer: 'unité', wrong: ['unités', 'univers', 'invité'], pt: 'A união faz a força do vilarejo. Entendi bem a lição.' },
        { speaker: 'them', text: "Vingt sur vingt ! Et maintenant, la météo. Regarde l'eau.", pt: 'Nota dez! E agora, a previsão do tempo. Olhe a água.' },
        { speaker: 'you', text: "Une ____ ? Ici, c'est tous les jours ! Ha ha !", answer: 'inondation', wrong: ['inondations', 'information', 'insolation'], pt: 'Uma inundação? Aqui, é todo dia! Ha, ha!' },
        { speaker: 'them', text: 'Élève doué, mais bavard. Au fond de la classe !', pt: 'Aluno talentoso, mas tagarela. Para o fundo da sala!' },
        { speaker: 'you', text: 'Au fond ? Mais on voit mieux les poissons !', pt: 'No fundo? Mas dá para ver melhor os peixes!', wrong: ['Au fond ? Mais on voit meilleur les poissons !', 'Au fond ? Mais on voir mieux les poissons !', 'Au fond ? Mais on voit mieux les poisons !'] },
        { speaker: 'them', text: "C'est bien pour ça que tout le monde veut y aller !", pt: 'É por isso mesmo que todo mundo quer ir para lá!' },
      ],
    },
    {
      scene: "Le coq du village a disparu, et la classe de Dada Sèna mène l'enquête.",
      scenePt: 'O galo do vilarejo sumiu, e a turma da Dada Sèna investiga.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Plus de coq, et tout le village est en retard !', pt: 'Sem galo, e o vilarejo inteiro está atrasado!' },
        { speaker: 'you', text: 'La ____ est vide, la poule est partie. Pardon, le coq !', answer: 'cage', wrong: ['cages', 'café', 'case'], pt: 'A gaiola está vazia, a galinha foi embora. Desculpe, o galo!' },
        { speaker: 'them', text: "Voilà un indice : des plumes près de l'échelle.", pt: 'Aqui está uma pista: penas perto da escada.' },
        { speaker: 'you', text: "L'____ glisse quand il pleut. Il est tombé ?", answer: 'échelle', wrong: ['échelles', 'école', 'échec'], pt: 'A escada escorrega quando chove. Ele caiu?' },
        { speaker: 'them', text: 'Un coq ne nage pas. Et le cochon non plus... enfin, presque.', pt: 'Galo não nada. E porco também não... quer dizer, quase.' },
        { speaker: 'you', text: 'Un ____ voyage en pirogue ! Où il va ?', answer: 'cochon', wrong: ['cochons', 'coton', 'coco'], pt: 'Um porco viaja de piroga! Aonde ele vai?' },
        { speaker: 'them', text: 'Au marché ! Et qui est assis à côté de lui ?', pt: 'Para o mercado! E quem está sentado ao lado dele?' },
        { speaker: 'you', text: 'Un ____ sur une pirogue, quel spectacle ! Le voilà !', answer: 'coq', wrong: ['coqs', 'cou', 'côté'], pt: 'Um galo numa piroga, que espetáculo! Olhe ele ali!' },
        { speaker: 'them', text: 'Vite, la barque ! Pagaie, pagaie !', pt: 'Rápido, o bote! Reme, reme!' },
        { speaker: 'you', text: 'Je pagaie ! Codjo, attrape-le !', pt: 'Estou remando! Codjo, pegue ele!', wrong: ['Je pagayer ! Codjo, attrape-le !', 'Je pagaie ! Codjo, attrape-lui !', 'Je paie ! Codjo, attrape-le !'] },
        { speaker: 'them', text: "Plouf ! Tout le monde est à l'eau, sauf le coq !", pt: 'Tchibum! Todo mundo na água, menos o galo!' },
        { speaker: 'you', text: 'Elle est bonne ! Et Codjo nage bien.', pt: 'A água está boa! E o Codjo nada bem.', wrong: ['Elle est bonne ! Et Codjo nage bon.', 'Il est bon ! Et Codjo nager bien.', 'Elle est bonne ! Et Codjo neige bien.'] },
        { speaker: 'them', text: 'Et toi, tu nages comme une chaise !', pt: 'E você nada como uma cadeira!' },
        { speaker: 'you', text: 'Mais je flotte ! Et le coq, il voulait quoi ?', pt: 'Mas eu boio! E o galo, o que ele queria?', wrong: ['Mais je flotte ! Et le coq, il voulais quoi ?', 'Mais je flotter ! Et le coq, il voulait quoi ?', 'Mais je flotte ! Et le coq, il voulait qui ?'] },
        { speaker: 'them', text: "Voir la poule de l'autre rive. C'est toujours la même histoire.", pt: 'Ver a galinha da outra margem. É sempre a mesma história.' },
        { speaker: 'you', text: "Un canal ____ les deux familles. L'amour, lui, sait pagayer !", answer: 'sépare', wrong: ['séparons', 'séparez', 'séparions'], pt: 'Um canal separa as duas famílias. O amor sabe remar!' },
        { speaker: 'them', text: "Très joli ! Tu l'écriras au tableau, demain.", pt: 'Muito bonito! Você vai escrever isso no quadro, amanhã.' },
      ],
    },
  ],
}
