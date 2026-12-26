import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 63: Lyon. The capital of cooking: bouchons, knives, pans and very full stomachs.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:13'].boss

export const phase63: Phase = {
  id: 'fr:b2:13',
  number: 63,
  cefr: 'B2',
  city: 'Lyon',
  region: 'França',
  arrival: 'Dois rios, duas colinas e um cheiro de cebola na manteiga em cada esquina. O micro-ônibus jura que ouviu uma panela cantar. Aqui, ninguém pergunta se você está com fome: já trazem o prato.',
  senses: [
    s('mijoter', 'verb', {
      definition: 'cuire longtemps à petit feu ; aussi, préparer en secret',
      definitionPt: 'cozinhar por muito tempo em fogo baixo; também, preparar em segredo',
      translationPt: 'cozinhar em fogo baixo, tramar', english: 'to simmer', topics: ['food', 'actions'],
      examples: [
        x('Le bœuf ____ depuis hier.', 'mijote', 'A carne está cozinhando em fogo baixo desde ontem.'),
        x("Qu'est-ce que tu ____ encore ?", 'mijotes', 'O que você está tramando agora?'),
        x("J'ai laissé ____ quatre heures.", 'mijoter', 'Deixei cozinhar em fogo baixo por quatro horas.', 'inf'),
      ],
      explanation: {
        lead: "A melhor pergunta para uma criança calada: **qu'est-ce que tu mijotes ?**",
        blocks: [
          block('Na receita', 'O segredo.', [
            ['à feu **doux**', 'em fogo baixo'],
          ]),
        ],
      },
    }),
    s('hacher', 'verb', {
      definition: 'couper en tout petits morceaux',
      definitionPt: 'cortar em pedacinhos bem pequenos',
      translationPt: 'picar, moer', english: 'to chop', topics: ['food', 'actions'],
      examples: [
        x("____ l'oignon sans pleurer.", 'Hachez', 'Pique a cebola sem chorar.', 'i'),
        x('Elle a ____ le persil très fin.', 'haché', 'Ela picou a salsinha bem fininho.', 'pc'),
        x('On ____ la viande devant le client.', 'hache', 'A carne é moída na frente do cliente.'),
      ],
      explanation: {
        lead: 'De **la hache**, o machado. "H" aspirado. Carne moída: **le steak haché**.',
        blocks: [
          block('No açougue', 'O hambúrguer sem pão.', [
            ['un steak **haché**', 'um hambúrguer (só a carne)'],
          ]),
        ],
      },
    }),
    s('assaisonner', 'verb', {
      definition: "ajouter du sel, de l'huile ou des épices",
      definitionPt: 'acrescentar sal, óleo ou especiarias',
      translationPt: 'temperar', english: 'to season', topics: ['food', 'actions'],
      examples: [
        x('Il ____ la salade au dernier moment.', 'assaisonne', 'Ele tempera a salada no último momento.'),
        x('Tu as mal ____ ces haricots.', 'assaisonné', 'Você temperou mal este feijão.', 'pc'),
        x('Il faut ____ et goûter, toujours.', 'assaisonner', 'É preciso temperar e provar, sempre.', 'inf'),
      ],
      explanation: {
        lead: 'Dentro está **saison**: temperar é dar o ponto certo, como o tempo faz com a fruta.',
        blocks: [
          block('O nome', 'Só do sal e do azeite.', [
            ["l'**assaisonnement**", 'o tempero'],
          ]),
        ],
      },
    }),
    s('rôtir', 'verb', {
      definition: 'cuire au four ou à la broche',
      definitionPt: 'cozinhar no forno ou no espeto',
      translationPt: 'assar', english: 'to roast', topics: ['food', 'actions'],
      examples: [
        x('Un poulet ____ derrière la vitre.', 'rôtit', 'Um frango está assando atrás do vidro.'),
        x('Elle a ____ des carottes au miel.', 'rôti', 'Ela assou cenouras com mel.', 'pc'),
        x('On va ____ sur cette plage !', 'rôtir', 'A gente vai assar nesta praia!', 'inf'),
      ],
      explanation: {
        lead: 'Carne e legumes **rôtissent**; pão e bolo **cuisent**.',
        blocks: [
          block('Domingo', 'Da feira direto para a mesa.', [
            ['un poulet **rôti**', 'um frango assado'],
          ]),
        ],
      },
    }),
    s('frire', 'verb', {
      definition: "cuire dans l'huile très chaude",
      definitionPt: 'cozinhar em óleo muito quente',
      translationPt: 'fritar', english: 'to fry', topics: ['food', 'actions'],
      examples: [
        x('Le poisson ____ en deux minutes.', 'frit', 'O peixe frita em dois minutos.'),
        x('On a ____ tout le frigo.', 'frit', 'Fritamos a geladeira inteira.', 'pc'),
        x('Il fait ____ des fleurs de courgette.', 'frire', 'Ele frita flores de abobrinha.', 'inf'),
      ],
      explanation: {
        lead: 'Verbo preguiçoso: quase só se usa **faire frire** e **frit**.',
        blocks: [
          block('O filho famoso', 'Belga ou francês?', [
            ['des **frites** maison', 'batatas fritas caseiras'],
          ]),
        ],
      },
    }),
    s('pétrir', 'verb', {
      definition: 'travailler la pâte avec les mains',
      definitionPt: 'trabalhar a massa com as mãos',
      translationPt: 'sovar, amassar', english: 'to knead', topics: ['food', 'actions'],
      examples: [
        x('Le boulanger ____ pendant que tu dors.', 'pétrit', 'O padeiro sova a massa enquanto você dorme.'),
        x('Elle a ____ sa colère avec le pain.', 'pétri', 'Ela sovou a raiva junto com o pão.', 'pc'),
        x('Le chat aime ____ mon ventre.', 'pétrir', 'O gato gosta de amassar a minha barriga.', 'inf'),
      ],
      explanation: {
        lead: 'O gato que "amassa pãozinho" também **pétrit**! Eles dizem isso mesmo.',
        blocks: [
          block('No sentido figurado', 'Cheio de boas intenções.', [
            ['il est **pétri** de bonnes intentions', 'ele é cheio de boas intenções'],
          ]),
        ],
      },
    }),
    s('farcir', 'verb', {
      definition: 'remplir de viande ou de légumes',
      definitionPt: 'encher de carne ou de legumes',
      translationPt: 'rechear', english: 'to stuff', topics: ['food', 'actions'],
      examples: [
        x('On ____ les tomates avec du riz.', 'farcit', 'A gente recheia os tomates com arroz.'),
        x('Il a ____ la dinde de marrons.', 'farci', 'Ele recheou o peru com castanhas.', 'pc'),
        x('Tout peut se ____, dit Mado.', 'farcir', 'Tudo pode ser recheado, diz Mado.', 'inf'),
      ],
      explanation: {
        lead: 'O recheio é **la farce**, que também é uma pegadinha!',
        blocks: [
          block('Recheio ou trote', 'A mesma palavra.', [
            ['une bonne **farce**', 'uma boa pegadinha; um bom recheio'],
          ]),
        ],
      },
    }),
    s('cuistot', 'noun', {
      definition: 'personne qui fait à manger (familier)',
      definitionPt: 'pessoa que faz comida (informal)',
      translationPt: 'cozinheiro, mestre-cuca', english: 'cook', gender: 'm', topics: ['work', 'food'],
      examples: [
        x("Le ____ chante plus fort que l'huile.", 'cuistot', 'O cozinheiro canta mais alto que o óleo.'),
        x('Bravo au ____ !', 'cuistot', 'Parabéns ao cozinheiro!'),
        x('Deux ____ pour cent couverts, courage.', 'cuistots', 'Dois cozinheiros para cem pessoas, força.'),
      ],
      explanation: {
        lead: 'Informal de **cuisinier**. O fogão, atenção, é **la cuisinière**!',
        blocks: [
          block('Ela ou o fogão', 'Depende do contexto.', [
            ['la **cuisinière**', 'a cozinheira; o fogão'],
          ]),
        ],
      },
    }),
    s('apprenti', 'noun', {
      definition: 'jeune qui apprend un métier',
      definitionPt: 'jovem que aprende uma profissão',
      translationPt: 'aprendiz', english: 'apprentice', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("L'____ a épluché trente kilos ce matin.", 'apprenti', 'O aprendiz descascou trinta quilos esta manhã.', 'pc'),
        x('Une ____ corrige le grand chef.', 'apprentie', 'Uma aprendiz corrige o grande chef.'),
        x('Les ____ mangent debout.', 'apprentis', 'Os aprendizes comem em pé.'),
      ],
      explanation: {
        lead: "De **apprendre**. O sistema: metade escola, metade trabalho, **l'apprentissage**.",
        blocks: [
          block('O desenho', 'Com vassouras.', [
            ["l'**apprenti** sorcier", 'o aprendiz de feiticeiro'],
          ]),
        ],
      },
    }),
    s('tablier', 'noun', {
      definition: 'vêtement qui protège quand on cuisine',
      definitionPt: 'roupa que protege quando se cozinha',
      translationPt: 'avental', english: 'apron', gender: 'm', topics: ['clothes', 'home'],
      examples: [
        x('Ton ____ raconte tout le menu.', 'tablier', 'O seu avental conta o cardápio inteiro.'),
        x('Elle noue son ____ et la guerre commence.', 'tablier', 'Ela amarra o avental, e a guerra começa.'),
        x('Des ____ blancs à sept heures, jamais à midi.', 'tabliers', 'Aventais brancos às sete, nunca ao meio-dia.'),
      ],
      explanation: {
        lead: '**Rendre son tablier**: pedir demissão. Tabuleiro da ponte também!',
        blocks: [
          block('Pedir demissão', 'Com ou sem drama.', [
            ['**rendre** son tablier', 'pedir as contas'],
          ]),
        ],
      },
    }),
    s('poêle', 'noun', {
      definition: 'ustensile plat pour cuire la viande ou les œufs',
      definitionPt: 'utensílio raso para fazer carne ou ovos',
      translationPt: 'frigideira', english: 'frying pan', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('La ____ est plus vieille que le chef.', 'poêle', 'A frigideira é mais velha que o chef.'),
        x('Ne lave jamais cette ____ !', 'poêle', 'Nunca lave esta frigideira!', 'i'),
        x('Trois ____ sur le feu, deux mains.', 'poêles', 'Três frigideiras no fogo, duas mãos.'),
      ],
      explanation: {
        lead: 'Feminino, a frigideira; masculino, **un poêle** é o aquecedor a lenha. Soam "pual".',
        blocks: [
          block('O aquecedor', 'Muda o artigo.', [
            ['un **poêle** à bois', 'um aquecedor a lenha'],
          ]),
        ],
      },
    }),
    s('fourneau', 'noun', {
      definition: 'gros appareil pour cuire, dans un restaurant',
      definitionPt: 'aparelho grande para cozinhar, num restaurante',
      translationPt: 'fogão (de restaurante)', english: 'stove', gender: 'm', topics: ['home', 'work'],
      examples: [
        x("Mado est aux ____ depuis l'aube.", 'fourneaux', 'Mado está no fogão desde o amanhecer.'),
        x("Le ____ ne s'éteint jamais.", 'fourneau', 'O fogão nunca se apaga.'),
        x('Il a quitté le bureau pour les ____.', 'fourneaux', 'Ele trocou o escritório pelo fogão.', 'pc'),
      ],
      explanation: {
        lead: '**Aux fourneaux**: na cozinha, trabalhando. O forno é só **le four**.',
        blocks: [
          block('Só o forno', 'E um fracasso no teatro!', [
            ['la pièce a fait un **four**', 'a peça foi um fiasco'],
          ]),
        ],
      },
    }),
    s('ingrédient', 'noun', {
      definition: "chaque chose qu'on met dans une recette",
      definitionPt: 'cada coisa que se põe numa receita',
      translationPt: 'ingrediente', english: 'ingredient', gender: 'm', topics: ['food'],
      examples: [
        x('Il manque un ____ : la patience.', 'ingrédient', 'Falta um ingrediente: a paciência.'),
        x('Trois ____, pas un de plus.', 'ingrédients', 'Três ingredientes, nem um a mais.'),
        x("L'____ secret, c'est encore du beurre.", 'ingrédient', 'O ingrediente secreto é manteiga de novo.'),
      ],
      explanation: {
        lead: '"Ingr**é**dient", com som final "diã".',
        blocks: [
          block('A lista', 'Leia de trás para a frente.', [
            ['la liste des **ingrédients**', 'a lista de ingredientes'],
          ]),
        ],
      },
    }),
    s('échalote', 'noun', {
      definition: 'petit oignon rose au goût fin',
      definitionPt: 'cebolinha rosada de sabor delicado',
      translationPt: 'chalota, echalota', english: 'shallot', gender: 'f', topics: ['food'],
      examples: [
        x('Une ____ vaut trois oignons.', 'échalote', 'Uma chalota vale três cebolas.'),
        x('Des ____ confites dans le vin.', 'échalotes', 'Chalotas cozidas devagar no vinho.'),
        x('Il pleure pour une ____ !', 'échalote', 'Ele chora por causa de uma chalota!'),
      ],
      explanation: {
        lead: "**La course à l'échalote**: competição ridícula por poder.",
        blocks: [
          block('A prima', 'Mais barata e mais brava.', [
            ['un **oignon** rouge', 'uma cebola roxa'],
          ]),
        ],
      },
    }),
    s('persil', 'noun', {
      definition: 'herbe verte et fraîche de la cuisine',
      definitionPt: 'erva verde e fresca da cozinha',
      translationPt: 'salsinha', english: 'parsley', gender: 'm', topics: ['food', 'nature'],
      examples: [
        x('Tu as du ____ entre les dents.', 'persil', 'Você está com salsinha nos dentes.'),
        x('Le boucher offre le ____.', 'persil', 'O açougueiro dá a salsinha de brinde.'),
        x("Une botte de ____, deux gousses d'ail.", 'persil', 'Um maço de salsinha, dois dentes de alho.'),
      ],
      explanation: {
        lead: 'O "l" final é mudo para muitos: "pér-ssi".',
        blocks: [
          block('A dupla', 'Com alho, vai em tudo.', [
            ['ail et **persil**', 'alho e salsinha'],
          ]),
        ],
      },
    }),
    s('moutarde', 'noun', {
      definition: 'sauce jaune et piquante',
      definitionPt: 'molho amarelo e picante',
      translationPt: 'mostarda', english: 'mustard', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ de Dijon pique le nez.', 'moutarde', 'A mostarda de Dijon arde no nariz.'),
        x('Le lapin à la ____, un classique.', 'moutarde', 'Coelho na mostarda, um clássico.'),
        x('Il collectionne les pots de ____.', 'moutarde', 'Ele coleciona potes de mostarda.'),
      ],
      explanation: {
        lead: '**La moutarde me monte au nez**: estou perdendo a paciência!',
        blocks: [
          block('Raiva', 'Sobe pelo nariz.', [
            ['la **moutarde** me monte au nez', 'estou ficando furioso'],
          ]),
        ],
      },
    }),
    s('vinaigre', 'noun', {
      definition: 'liquide acide fait avec du vin',
      definitionPt: 'líquido ácido feito com vinho',
      translationPt: 'vinagre', english: 'vinegar', gender: 'm', topics: ['food'],
      examples: [
        x('Trop de ____, mes yeux pleurent.', 'vinaigre', 'Vinagre demais, os meus olhos choram.'),
        x('On nettoie les vitres au ____.', 'vinaigre', 'A gente limpa os vidros com vinagre.'),
        x('Des ____ de framboise et de miel.', 'vinaigres', 'Vinagres de framboesa e de mel.'),
      ],
      explanation: {
        lead: 'Literal: **vin** + **aigre**, vinho azedo. Com óleo, vira **la vinaigrette**.',
        blocks: [
          block('Azedo', 'O adjetivo.', [
            ['un lait **aigre**', 'um leite azedo'],
          ]),
        ],
      },
    }),
    s('bouillon', 'noun', {
      definition: "liquide chaud où l'on a cuit de la viande ou des légumes",
      definitionPt: 'líquido quente onde se cozinhou carne ou legumes',
      translationPt: 'caldo', english: 'broth', gender: 'm', topics: ['food'],
      examples: [
        x('Un ____ de poule contre la grippe.', 'bouillon', 'Um caldo de galinha contra a gripe.'),
        x('Attends le premier ____, puis baisse.', 'bouillon', 'Espere a primeira fervura, depois baixe.', 'i'),
        x('Des ____ parisiens à dix euros.', 'bouillons', 'Restaurantes populares parisienses a dez euros.'),
      ],
      explanation: {
        lead: 'De **bouillir**, ferver. Em Paris, **un bouillon** é um restaurante bom e barato!',
        blocks: [
          block('Restaurante', 'Fila grande, conta pequena.', [
            ['dîner au **bouillon**', 'jantar num "bouillon"'],
          ]),
        ],
      },
    }),
    s('volaille', 'noun', {
      definition: 'poules, canards et dindes ; aussi, leur viande',
      definitionPt: 'galinhas, patos e perus; também, a sua carne',
      translationPt: 'aves', english: 'poultry', gender: 'f', topics: ['food', 'animals'],
      examples: [
        x('La ____ de Bresse porte une bague.', 'volaille', 'As aves de Bresse usam um anel.'),
        x('Une ____ rôtie pour huit.', 'volaille', 'Uma ave assada para oito.'),
        x('Les ____ courent derrière la ferme.', 'volailles', 'As aves correm atrás da fazenda.'),
      ],
      explanation: {
        lead: 'De **voler**, voar, embora galinha quase não voe.',
        blocks: [
          block('O fígado', 'Na salada lionesa.', [
            ['des foies de **volaille**', 'fígados de frango'],
          ]),
        ],
      },
    }),
    s('andouillette', 'noun', {
      definition: "saucisse de tripes à l'odeur forte",
      definitionPt: 'linguiça de tripas de cheiro forte',
      translationPt: 'linguiça de tripas', english: 'tripe sausage', gender: 'f', topics: ['food'],
      examples: [
        x("L'____ se sent avant de se voir.", 'andouillette', 'A linguiça de tripas se sente antes de se ver.'),
        x('Tu commandes une ____ ? Quel courage !', 'andouillette', 'Vai pedir a linguiça de tripas? Que coragem!'),
        x('Deux ____ et une fenêtre ouverte.', 'andouillettes', 'Duas linguiças de tripas e uma janela aberta.'),
      ],
      explanation: {
        lead: '**Andouille !**, sua linguiça, é um xingamento quase carinhoso: bobão.',
        blocks: [
          block('Bobão', 'Entre irmãos.', [
            ["espèce d'**andouille** !", 'seu bobão!'],
          ]),
        ],
      },
    }),
    s('quenelle', 'noun', {
      definition: 'boulette légère de poisson ou de semoule',
      definitionPt: 'bolinho leve de peixe ou de semolina',
      translationPt: 'quenelle, bolinho', english: 'quenelle', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ double de taille au four.', 'quenelle', 'A quenelle dobra de tamanho no forno.'),
        x('Une ____ sauce écrevisse, comme chez mamie.', 'quenelle', 'Uma quenelle ao molho de lagostim, como na casa da vovó.'),
        x('Ses ____ flottent comme des nuages.', 'quenelles', 'As quenelles dela flutuam como nuvens.'),
      ],
      explanation: {
        lead: 'Do alemão **Knödel**, bolinho. É o prato mais lionês que existe.',
        blocks: [
          block('O molho', 'Rosado.', [
            ['la **sauce** rose', 'o molho rosado'],
          ]),
        ],
      },
    }),
    s('saucisson', 'noun', {
      definition: "viande séchée qu'on mange en tranches",
      definitionPt: 'carne seca que se come em fatias',
      translationPt: 'salame', english: 'dry sausage', gender: 'm', topics: ['food'],
      examples: [
        x('Un ____, un couteau, un ami : le bonheur.', 'saucisson', 'Um salame, uma faca, um amigo: a felicidade.'),
        x('On cuit ce ____ dans la brioche.', 'saucisson', 'Este salame é assado dentro do brioche.'),
        x('Des ____ pendent comme des guirlandes.', 'saucissons', 'Salames estão pendurados como guirlandas.'),
      ],
      explanation: {
        lead: 'Fresco e quente: **saucisse**. Seco e frio: **saucisson**.',
        blocks: [
          block('Compare', 'O sufixo "-on" muda o prato.', [
            ['une **saucisse** grillée', 'uma linguiça grelhada'],
          ]),
        ],
      },
    }),
    s('bouchon', 'noun', {
      definition: 'petit restaurant de Lyon ; aussi, ce qui ferme une bouteille, embouteillage',
      definitionPt: 'pequeno restaurante de Lyon; também, o que fecha uma garrafa, engarrafamento',
      translationPt: 'bistrô lionês, rolha, engarrafamento', english: 'cork, traffic jam', gender: 'm', topics: ['places', 'food'],
      examples: [
        x('Le ____ de Mado a dix tables.', 'bouchon', 'O bistrô de Mado tem dez mesas.'),
        x("Le ____ a sauté jusqu'au plafond !", 'bouchon', 'A rolha voou até o teto!', 'pc'),
        x("Il y a des ____ sur l'autoroute.", 'bouchons', 'Há engarrafamentos na estrada.'),
      ],
      explanation: {
        lead: 'Restaurante, rolha e engarrafamento, tudo na mesma cidade.',
        blocks: [
          block('Três sentidos', 'Na sexta-feira, os três juntos.', [
            ['un **bouchon** de quinze kilomètres', 'um engarrafamento de quinze quilômetros'],
          ]),
        ],
      },
    }),
    s('brigade', 'noun', {
      definition: "équipe d'une cuisine ou de la police",
      definitionPt: 'equipe de uma cozinha ou da polícia',
      translationPt: 'brigada, equipe', english: 'brigade', gender: 'f', topics: ['work', 'people'],
      examples: [
        x('La ____ répond : oui, chef !', 'brigade', 'A equipe responde: sim, chef!'),
        x('Une ____ de six personnes et un chat.', 'brigade', 'Uma equipe de seis pessoas e um gato.'),
        x('Trois ____ cherchent le voleur de truffes.', 'brigades', 'Três brigadas procuram o ladrão de trufas.'),
      ],
      explanation: {
        lead: 'Cozinha francesa copiou o exército: **chef**, **commis**, **brigade**.',
        blocks: [
          block('A resposta', 'A única permitida.', [
            ['oui, **chef** !', 'sim, chef!'],
          ]),
        ],
      },
    }),
    s('commande', 'noun', {
      definition: "ce qu'on demande au restaurant ou en ligne",
      definitionPt: 'o que se pede no restaurante ou pela internet',
      translationPt: 'pedido', english: 'order', gender: 'f', topics: ['food', 'money'],
      examples: [
        x('La ____ de la table six, vite !', 'commande', 'O pedido da mesa seis, rápido!'),
        x('Vous avez choisi ? Je prends la ____.', 'commande', 'Já escolheram? Anoto o pedido.'),
        x('Deux ____ identiques, deux clients fâchés.', 'commandes', 'Dois pedidos iguais, dois clientes zangados.'),
      ],
      explanation: {
        lead: '**Passer commande**: fazer o pedido. Na loja on-line: **suivre ma commande**.',
        blocks: [
          block('O verbo', 'À mesa.', [
            ['vous avez **commandé** ?', 'já pediram?'],
          ]),
        ],
      },
    }),
    s('menu', 'noun', {
      definition: 'repas complet à prix fixe ; aussi, liste des plats',
      definitionPt: 'refeição completa a preço fixo; também, lista dos pratos',
      translationPt: 'menu, cardápio', english: 'menu', gender: 'm', topics: ['food'],
      examples: [
        x('Le ____ à vingt euros, avec fromage.', 'menu', 'O menu de vinte euros, com queijo.'),
        x("Il n'y a pas de ____ : Mado décide.", 'menu', 'Não há cardápio: Mado decide.'),
        x('Trois ____ enfants et une salade.', 'menus', 'Três menus infantis e uma salada.'),
      ],
      explanation: {
        lead: 'Falso amigo: o cardápio é **la carte**; **le menu** é a refeição de preço fixo!',
        blocks: [
          block('Pedir o cardápio', 'Para não ganhar três pratos.', [
            ["la **carte**, s'il vous plaît", 'o cardápio, por favor'],
          ]),
        ],
      },
    }),
    s('gourmet', 'noun', {
      definition: 'personne qui aime et connaît la bonne cuisine',
      definitionPt: 'pessoa que ama e conhece a boa cozinha',
      translationPt: 'gourmet', english: 'gourmet', gender: 'm', topics: ['food', 'people'],
      examples: [
        x('Un vrai ____ mange les yeux fermés.', 'gourmet', 'Um verdadeiro gourmet come de olhos fechados.'),
        x('Les ____ réservent un mois avant.', 'gourmets', 'Os gourmets reservam um mês antes.'),
        x('Mon chien est un fin ____.', 'gourmet', 'O meu cachorro é um fino gourmet.'),
      ],
      explanation: {
        lead: '**Gourmet** escolhe; **gourmand** repete.',
        blocks: [
          block('Escolhe ou repete?', 'Uma letra a mais, um prato a mais.', [
            ['un **gourmand** heureux', 'um guloso feliz'],
          ]),
        ],
      },
    }),
    s('savoureux', 'adjective', {
      definition: 'qui a très bon goût',
      definitionPt: 'que tem um gosto muito bom',
      translationPt: 'saboroso', english: 'tasty', topics: ['food', 'descriptions'],
      examples: [
        x('Un ragoût simple et ____.', 'savoureux', 'Um ensopado simples e saboroso.'),
        x("Cette sauce est ____, essuie l'assiette !", 'savoureuse', 'Este molho está saboroso, limpe o prato com pão!'),
        x('Des histoires ____ entre deux plats.', 'savoureuses', 'Histórias saborosas entre dois pratos.'),
      ],
      explanation: {
        lead: 'Vale para comida e para fofoca. Limpar o prato com pão: **saucer**.',
        blocks: [
          block('Com o pão', 'Permitido em família.', [
            ['**saucer** son assiette', 'limpar o prato com o pão'],
          ]),
        ],
      },
    }),
    s('saignant', 'adjective', {
      definition: 'très peu cuit (viande)',
      definitionPt: 'muito pouco cozido (carne)',
      translationPt: 'malpassado', english: 'rare', topics: ['food', 'descriptions'],
      examples: [
        x('Un steak ____, comme toujours.', 'saignant', 'Um bife malpassado, como sempre.'),
        x('Je la voulais ____, pas vivante !', 'saignante', 'Eu a queria malpassada, não viva!', 'im'),
        x('Des côtes ____ et une salade.', 'saignantes', 'Costelas malpassadas e uma salada.'),
      ],
      explanation: {
        lead: 'A escala: **bleu**, **saignant**, **à point**, **bien cuit**. O **à point** deles é o nosso quase malpassado!',
        blocks: [
          block('Para garantir', 'Se você não gosta de vermelho.', [
            ["bien **cuit**, s'il vous plaît", 'bem passado, por favor'],
          ]),
        ],
      },
    }),
    s('fade', 'adjective', {
      definition: "qui n'a pas de goût",
      definitionPt: 'que não tem gosto',
      translationPt: 'sem graça, insosso', english: 'bland', topics: ['food', 'descriptions'],
      examples: [
        x('La soupe est ____, passe le sel.', 'fade', 'A sopa está sem gosto, passe o sal.'),
        x('Un film ____ et trop long.', 'fade', 'Um filme sem graça e comprido demais.'),
        x('Des légumes ____ de supermarché.', 'fades', 'Legumes insossos de supermercado.'),
      ],
      explanation: {
        lead: 'Uma só forma para os dois gêneros. E sem sal é **sans sel**.',
        blocks: [
          block('O remédio', 'Está na mesa.', [
            ['ça manque de **sel**', 'falta sal'],
          ]),
        ],
      },
    }),
    s('étoilé', 'adjective', {
      definition: "avec une étoile du guide Michelin ; aussi, plein d'étoiles",
      definitionPt: 'com uma estrela do guia Michelin; também, cheio de estrelas',
      translationPt: 'estrelado', english: 'starred, starry', topics: ['food', 'nature'],
      examples: [
        x('Un chef ____ mange une pizza froide.', 'étoilé', 'Um chef estrelado come pizza fria.'),
        x('Sous un ciel ____, on digère.', 'étoilé', 'Debaixo de um céu estrelado, a gente faz a digestão.'),
        x("Des tables ____ à cent euros l'entrée.", 'étoilées', 'Restaurantes estrelados com entrada a cem euros.'),
      ],
      explanation: {
        lead: 'O guia nasceu para vender pneus: quem viaja para comer gasta borracha.',
        blocks: [
          block('Quem dá as estrelas', 'O boneco branco.', [
            ['le guide **Michelin**', 'o guia Michelin'],
          ]),
        ],
      },
    }),
    s('tablée', 'noun', {
      definition: 'toutes les personnes assises pour manger ensemble',
      definitionPt: 'todas as pessoas sentadas para comer juntas',
      translationPt: 'mesa cheia, comensais', english: 'tableful', gender: 'f', topics: ['people', 'food'],
      examples: [
        x('Une ____ de douze qui chante.', 'tablée', 'Uma mesa de doze pessoas que canta.'),
        x('Toute la ____ éclate de rire.', 'tablée', 'A mesa inteira cai na risada.'),
        x("Des ____ de cousins jusqu'au jardin.", 'tablées', 'Mesas cheias de primos até o jardim.'),
      ],
      explanation: {
        lead: '**-ée** = conteúdo inteiro: **tablée**, **cuillerée**, **bouchée**.',
        blocks: [
          block('-ée', 'O que cabe.', [
            ['une cuiller**ée** de miel', 'uma colherada de mel'],
          ]),
        ],
      },
    }),
    s('convive', 'noun', {
      definition: 'personne invitée à un repas',
      definitionPt: 'pessoa convidada para uma refeição',
      translationPt: 'convidado, comensal', english: 'dinner guest', gender: 'm', topics: ['people', 'food'],
      examples: [
        x('Chaque ____ apporte une histoire.', 'convive', 'Cada convidado traz uma história.'),
        x('La dernière ____ arrive au fromage.', 'convive', 'A última convidada chega na hora do queijo.'),
        x('Treize ____ à table, aïe.', 'convives', 'Treze convidados à mesa, ai.'),
      ],
      explanation: {
        lead: '**Con-** + **vive**: viver junto, ao redor da comida. Daí **convivial**.',
        blocks: [
          block('Astral bom', 'Palavra que eles adoram.', [
            ['un repas **convivial**', 'uma refeição em clima gostoso'],
          ]),
        ],
      },
    }),
    s('rassasié', 'adjective', {
      definition: "qui n'a plus faim du tout",
      definitionPt: 'que não tem mais fome nenhuma',
      translationPt: 'satisfeito, saciado', english: 'full', topics: ['food', 'health'],
      antonym: ['affamé', 'faminto'],
      examples: [
        x('Je suis ____, mais il y a du dessert ?', 'rassasié', 'Estou satisfeito, mas tem sobremesa?'),
        x('Une table ____ et silencieuse.', 'rassasiée', 'Uma mesa satisfeita e silenciosa.'),
        x('Des enfants enfin ____.', 'rassasiés', 'Crianças finalmente satisfeitas.'),
      ],
      explanation: {
        lead: 'Nunca diga "je suis plein": é para bêbado e vaca! Diga **j\'ai bien mangé**.',
        blocks: [
          block('A frase certa', 'Com a mão na barriga.', [
            ["j'ai très bien **mangé**", 'comi muito bem'],
          ]),
        ],
      },
    }),
    s('digestif', 'noun', {
      definition: 'alcool fort bu après le repas',
      definitionPt: 'bebida forte tomada depois da refeição',
      translationPt: 'digestivo, licor', english: 'after-dinner drink', gender: 'm', topics: ['food'],
      examples: [
        x('Un petit ____ pour la route ? Non, je conduis.', 'digestif', 'Um licorzinho para a estrada? Não, estou dirigindo.'),
        x('Le ____ réveille les morts.', 'digestif', 'O digestivo acorda os mortos.'),
        x('Après deux ____, il parle à la lampe.', 'digestifs', 'Depois de dois licores, ele conversa com o abajur.'),
      ],
      explanation: {
        lead: "No começo, **l'apéritif**; no fim, **le digestif**. No meio, três horas.",
        blocks: [
          block('O outro lado', 'Um abre, o outro fecha.', [
            ['un **apéro** entre amis', 'um aperitivo entre amigos'],
          ]),
        ],
      },
    }),
    s('exigeant', 'adjective', {
      definition: 'qui demande beaucoup, difficile à contenter',
      definitionPt: 'que exige muito, difícil de contentar',
      translationPt: 'exigente', english: 'demanding', topics: ['people', 'descriptions'],
      examples: [
        x('Mado est ____, surtout avec elle-même.', 'exigeante', 'Mado é exigente, sobretudo consigo mesma.'),
        x('Un public ____ et affamé.', 'exigeant', 'Um público exigente e faminto.'),
        x("Des clients ____ et bien élevés, c'est rare.", 'exigeants', 'Clientes exigentes e educados, é raro.'),
      ],
      explanation: {
        lead: 'O "e" depois do "g" só guarda o som "j": "eg-zi-jã".',
        blocks: [
          block('O verbo', 'Curto e grosso.', [
            ['elle **exige** du beurre', 'ela exige manteiga'],
          ]),
        ],
      },
    }),
    s('déguster', 'verb', {
      definition: 'manger ou boire lentement avec plaisir',
      definitionPt: 'comer ou beber devagar com prazer',
      translationPt: 'degustar, saborear', english: 'to savor', topics: ['food', 'actions'],
      examples: [
        x('On ____, on ne mange pas !', 'déguste', 'A gente degusta, não come!'),
        x('Il a ____ chaque cuillère.', 'dégusté', 'Ele saboreou cada colherada.', 'pc'),
        x('Un vin à ____ sans parler.', 'déguster', 'Um vinho para saborear sem falar.', 'inf'),
      ],
      explanation: {
        lead: 'Gíria: **qu\'est-ce que j\'ai dégusté !** é "como sofri!".',
        blocks: [
          block('Gíria', 'No dentista.', [
            ["j'ai **dégusté** chez le dentiste", 'sofri no dentista'],
          ]),
        ],
      },
    }),
    s('spécialité', 'noun', {
      definition: "plat ou produit typique ; aussi, domaine qu'on connaît le mieux",
      definitionPt: 'prato ou produto típico; também, área que se conhece melhor',
      translationPt: 'especialidade', english: 'specialty', gender: 'f', topics: ['food', 'work'],
      examples: [
        x('La ____ de la maison pèse un kilo.', 'spécialité', 'A especialidade da casa pesa um quilo.'),
        x("Oublier les anniversaires, c'est sa ____.", 'spécialité', 'Esquecer aniversários é a especialidade dele.'),
        x('Goûtez nos ____ !', 'spécialités', 'Prove as nossas especialidades!', 'i'),
      ],
      explanation: {
        lead: 'A frase que faz o garçom sorrir: **quelle est la spécialité de la maison ?**',
        blocks: [
          block('A pergunta', 'E coma o que vier.', [
            ['la **spécialité** du chef', 'a especialidade do chef'],
          ]),
        ],
      },
    }),
    s('raffiné', 'adjective', {
      definition: 'fin et élégant',
      definitionPt: 'fino e elegante',
      translationPt: 'refinado', english: 'refined', topics: ['descriptions'],
      antonym: ['grossier', 'grosseiro'],
      examples: [
        x('Un goût ____, une facture aussi.', 'raffiné', 'Um gosto refinado, a conta também.'),
        x('Une cuisine ____ mais des portions de fourmi.', 'raffinée', 'Uma cozinha refinada, mas porções de formiga.'),
        x('Des manières ____ devant un os.', 'raffinées', 'Modos refinados diante de um osso.'),
      ],
      explanation: {
        lead: 'Açúcar e petróleo também são **raffinés**. Dentro, **fin**.',
        blocks: [
          block('A raiz', 'Curta e fina.', [
            ['un **fin** palais', 'um paladar fino'],
          ]),
        ],
      },
    }),
    s('croustillant', 'adjective', {
      definition: 'qui fait du bruit sous la dent',
      definitionPt: 'que faz barulho no dente',
      translationPt: 'crocante', english: 'crispy', topics: ['food', 'descriptions'],
      examples: [
        x('Une peau ____, une chair tendre.', 'croustillante', 'Uma pele crocante, uma carne macia.'),
        x('Le pain est ____ et brûlant.', 'croustillant', 'O pão está crocante e pelando.'),
        x('Des détails ____ sur le voisin.', 'croustillants', 'Detalhes picantes sobre o vizinho.'),
      ],
      explanation: {
        lead: 'De **croûte**, casca de pão. Fofoca boa também é **croustillante**.',
        blocks: [
          block('Detalhes', 'Baixe a voz.', [
            ['une histoire **croustillante**', 'uma história picante'],
          ]),
        ],
      },
    }),
    s('cuisson', 'noun', {
      definition: 'fait de cuire, temps pour cuire',
      definitionPt: 'ato de cozinhar, tempo para cozinhar',
      translationPt: 'cozimento, ponto', english: 'cooking', gender: 'f', topics: ['food', 'time'],
      examples: [
        x('Quelle ____ pour votre viande ?', 'cuisson', 'Qual o ponto da sua carne?'),
        x('La ____ dure trois heures.', 'cuisson', 'O cozimento dura três horas.'),
        x('Deux ____ pour des frites parfaites.', 'cuissons', 'Dois cozimentos para fritas perfeitas.'),
      ],
      explanation: {
        lead: 'A pergunta do garçom: **quelle cuisson ?** Você já sabe responder: **à point**.',
        blocks: [
          block('A resposta', 'Decore.', [
            ['à **point**, merci', 'ao ponto, obrigado'],
          ]),
        ],
      },
    }),
    s('tamis', 'noun', {
      definition: 'outil à petits trous pour la farine',
      definitionPt: 'utensílio com furinhos para a farinha',
      translationPt: 'peneira', english: 'sieve', gender: 'm', topics: ['home', 'food'],
      examples: [
        x('Passe la farine au ____.', 'tamis', 'Passe a farinha na peneira.', 'i'),
        x('Le ____ a disparu, prends une chaussette !', 'tamis', 'A peneira sumiu, pegue uma meia!', 'pc'),
        x('Des ____ de toutes les tailles pendent au mur.', 'tamis', 'Peneiras de todos os tamanhos pendem da parede.'),
      ],
      explanation: {
        lead: 'O "s" é mudo: "ta-mi", igual a **tamisé**, luz suave.',
        blocks: [
          block('Luz', 'Depois da peneira.', [
            ['une lumière **tamisée**', 'uma luz suave'],
          ]),
        ],
      },
    }),
    s('mixer', 'verb', {
      definition: 'réduire en purée avec un appareil',
      definitionPt: 'reduzir a purê com um aparelho',
      translationPt: 'bater (no liquidificador)', english: 'to blend', topics: ['food', 'actions'],
      examples: [
        x('____ la soupe et goûte.', 'Mixe', 'Bata a sopa e prove.', 'i'),
        x('On a ____ le doigt du gant !', 'mixé', 'Batemos o dedo da luva no liquidificador!', 'pc'),
        x('Il ne faut pas trop ____ les pommes de terre.', 'mixer', 'Não se deve bater demais as batatas.', 'inf'),
      ],
      explanation: {
        lead: 'O aparelho é **un mixeur** (soa "mik-sör"). DJ também **mixe**.',
        blocks: [
          block('Na balada', 'Sem sopa.', [
            ['un DJ qui **mixe**', 'um DJ que mixa', 'œ̃ didʒe ki miks'],
          ]),
        ],
      },
    }),
    s('écumoire', 'noun', {
      definition: 'grande cuillère à trous',
      definitionPt: 'colher grande com furos',
      translationPt: 'escumadeira', english: 'skimmer', gender: 'f', topics: ['home', 'food'],
      examples: [
        x("Prends l'____ pour sortir les quenelles.", 'écumoire', 'Pegue a escumadeira para tirar as quenelles.', 'i'),
        x("Mado dirige la cuisine à l'____.", 'écumoire', 'Mado dirige a cozinha com a escumadeira.'),
        x('Deux ____ tordues, souvenirs de service.', 'écumoires', 'Duas escumadeiras tortas, lembranças de trabalho.'),
      ],
      explanation: {
        lead: "Tira **l'écume**, a espuma. Tem tantos furos que virou comparação.",
        blocks: [
          block('Cheio de furos', 'O carro do filme.', [
            ['troué comme une **écumoire**', 'furado feito peneira'],
          ]),
        ],
      },
    }),
    s('flamber', 'verb', {
      definition: "arroser d'alcool et mettre le feu",
      definitionPt: 'regar com álcool e pôr fogo',
      translationPt: 'flambar', english: 'to flame', topics: ['food', 'actions'],
      examples: [
        x('On ____ les crêpes devant vous.', 'flambe', 'Flambamos os crepes na sua frente.'),
        x('Il a ____ ses sourcils avec.', 'flambé', 'Ele flambou as sobrancelhas junto.', 'pc'),
        x('Reculez, je vais ____ !', 'flamber', 'Afastem-se, vou flambar!', 'inf'),
      ],
      explanation: {
        lead: '**Un flambeur** queima dinheiro no jogo. Lembra Mônaco?',
        blocks: [
          block('Os preços', 'Também queimam.', [
            ['les prix **flambent**', 'os preços dispararam'],
          ]),
        ],
      },
    }),
    s('congeler', 'verb', {
      definition: 'garder un aliment par un très grand froid',
      definitionPt: 'conservar um alimento num frio muito grande',
      translationPt: 'congelar', english: 'to freeze', topics: ['food', 'home'],
      antonym: ['décongeler', 'descongelar'],
      examples: [
        x('On ne ____ rien ici, malheureux !', 'congèle', 'Aqui não se congela nada, infeliz!'),
        x("J'ai ____ ma liste de courses.", 'congelé', 'Congelei a minha lista de compras.', 'pc'),
        x('Tu peux ____ les restes.', 'congeler', 'Você pode congelar as sobras.', 'inf'),
      ],
      explanation: {
        lead: 'Acento que aparece: **je congèle**, **nous congelons**.',
        blocks: [
          block('O aparelho', 'No porão.', [
            ['un **congélateur** plein', 'um freezer cheio'],
          ]),
        ],
      },
    }),
    s('mélange', 'noun', {
      definition: 'plusieurs choses mises ensemble',
      definitionPt: 'várias coisas postas juntas',
      translationPt: 'mistura', english: 'mixture', gender: 'm', topics: ['food', 'descriptions'],
      examples: [
        x('Un ____ de farine et de courage.', 'mélange', 'Uma mistura de farinha e coragem.'),
        x('Laisse reposer le ____.', 'mélange', 'Deixe a mistura descansar.', 'i'),
        x('Pas de ____, dit mon estomac.', 'mélanges', 'Nada de misturas, diz o meu estômago.'),
      ],
      explanation: {
        lead: 'O verbo: **mélanger**. Com educação ou não, quem se mete: **se mêler**.',
        blocks: [
          block('Cuide da sua vida', 'Dura, mas útil.', [
            ['**mêle**-toi de tes affaires !', 'cuide da sua vida!'],
          ]),
        ],
      },
    }),
    s('boucher', 'noun', {
      definition: 'personne qui vend de la viande',
      definitionPt: 'pessoa que vende carne',
      translationPt: 'açougueiro', english: 'butcher', gender: 'm', topics: ['work', 'food'],
      examples: [
        x('Le ____ garde le meilleur morceau pour Mado.', 'boucher', 'O açougueiro guarda o melhor pedaço para Mado.'),
        x('La ____ coupe droit et parle fort.', 'bouchère', 'A açougueira corta reto e fala alto.'),
        x('Deux ____ végétariens, si, si !', 'bouchers', 'Dois açougueiros vegetarianos, é sério!'),
      ],
      explanation: {
        lead: 'Feminino **bouchère**. O verbo **boucher** é entupir: nada a ver!',
        blocks: [
          block('Entupir', 'A mesma escrita.', [
            ['le lavabo est **bouché**', 'a pia está entupida'],
          ]),
        ],
      },
    }),
    s('tarte', 'noun', {
      definition: 'pâte ronde avec des fruits ou des légumes',
      definitionPt: 'massa redonda com frutas ou legumes',
      translationPt: 'torta', english: 'pie', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ aux pralines est toute rose.', 'tarte', 'A torta de pralinês é toda cor-de-rosa.'),
        x("Il s'est assis sur la ____.", 'tarte', 'Ele sentou em cima da torta.', 'pc'),
        x("Deux ____ pour six ? C'est peu.", 'tartes', 'Duas tortas para seis? É pouco.'),
      ],
      explanation: {
        lead: '**C\'est pas de la tarte** é "não é moleza". E **une tarte** também é um tapa!',
        blocks: [
          block('Difícil', 'O contrário de bolo.', [
            ["c'est pas de la **tarte** !", 'não é moleza!'],
          ]),
        ],
      },
    }),
    s('bouffer', 'verb', {
      definition: 'manger (très familier)',
      definitionPt: 'comer (muito informal)',
      translationPt: 'comer, rangar', english: 'to scoff', topics: ['food'],
      examples: [
        x('On ____ quoi ce soir ?', 'bouffe', 'O que a gente vai rangar hoje à noite?'),
        x('Le chien a ____ ma chaussure.', 'bouffé', 'O cachorro devorou o meu sapato.', 'pc'),
        x("Arrête de ____ devant l'écran.", 'bouffer', 'Pare de comer na frente da tela.', 'inf'),
      ],
      explanation: {
        lead: 'Só entre amigos! O nome: **la bouffe**, a boia. Com a sogra, **manger**.',
        blocks: [
          block('O nome', 'Rango.', [
            ['la **bouffe** est prête !', 'o rango está pronto!'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p("En avoir l'eau à la bouche rien qu'à l'odeur", {
      definition: "avoir très envie de manger grâce au parfum d'un plat",
      definitionPt: 'Você nem abriu a porta, e o estômago já aplaude.',
      translationPt: 'dar água na boca só pelo cheiro', english: 'To drool at the mere smell', topics: ['food'],
      example: { text: "On peut en avoir l'eau à la bouche rien qu'à l'____.", answer: 'odeur', wrong: ['odeurs', 'ordre', 'honneur'], pt: 'Dá água na boca só pelo cheiro.' },
      explanation: {
        lead: "**Rien qu'à**: só de. **Rien qu'à y penser**, só de pensar.",
        blocks: [
          block('Só de pensar', 'Guarde esta.', [
            ["rien qu'à y **penser**", 'só de pensar'],
          ]),
        ],
      },
    }),
    p('Cracher dans la soupe', {
      definition: 'critiquer ce qui nous fait vivre',
      definitionPt: 'Ele trabalha lá há vinte anos e fala mal todos os dias.',
      translationPt: 'cuspir no prato em que comeu', english: 'To bite the hand that feeds you', topics: ['communication'],
      example: { text: 'Tu manges ici tous les jours, ne va pas ____ dans la soupe !', answer: 'cracher', wrong: ['crachat', 'crocher', 'cacher'], pt: 'Você come aqui todos os dias, não vá cuspir no prato em que comeu!' },
      explanation: {
        lead: 'Nós cuspimos no prato; eles, na sopa. Feio dos dois jeitos.',
        blocks: [
          block('Cuspir', 'Proibido, menos em Bordeaux.', [
            ['défense de **cracher**', 'proibido cuspir'],
          ]),
        ],
      },
    }),
    p('Manger sur le pouce', {
      definition: "manger vite, sans s'asseoir",
      definitionPt: 'Um sanduíche, em pé, com o casaco vestido.',
      translationPt: 'comer correndo', english: 'To grab a bite on the go', topics: ['food'],
      example: { text: 'À Lyon, manger sur le ____ est presque un crime.', answer: 'pouce', wrong: ['pousse', 'puce', 'coude'], pt: 'Em Lyon, comer correndo é quase um crime.' },
      explanation: {
        lead: 'Sem mesa, o polegar segura o pão.',
        blocks: [
          block('Polegar', 'Também é "tempo!" na brincadeira.', [
            ['**pouce** !', 'tempo! (na brincadeira)'],
          ]),
        ],
      },
    }),
    p('Avoir un bon coup de fourchette', {
      definition: 'manger beaucoup et avec appétit',
      definitionPt: 'Terceira porção, e o garfo não diminui o ritmo.',
      translationPt: 'ser bom de garfo', english: 'To be a hearty eater', topics: ['food'],
      example: { text: 'Mado aime les clients qui ont un bon coup de ____.', answer: 'fourchette', wrong: ['fourchettes', 'fourche', 'brochette'], pt: 'Mado gosta de clientes bons de garfo.' },
      explanation: {
        lead: 'Igual ao nosso. O maior elogio de uma cozinheira.',
        blocks: [
          block('Os três', 'E a ordem na mesa.', [
            ['**fourchette**, couteau, cuillère', 'garfo, faca, colher'],
          ]),
        ],
      },
    }),
    p('Casser la croûte', {
      definition: 'manger quelque chose de simple',
      definitionPt: 'Sentaram na beira do rio, abriram o pão e o salame.',
      translationPt: 'fazer uma boquinha', english: 'To have a bite to eat', topics: ['food'],
      example: { text: "Dix heures ! On s'arrête pour casser la ____.", answer: 'croûte', wrong: ['croûtes', 'route', 'goutte'], pt: 'Dez horas! Vamos parar para fazer uma boquinha.' },
      explanation: {
        lead: 'A casca do pão, quebrada com a mão, sem faca.',
        blocks: [
          block('A casca', 'Pão, queijo ou machucado.', [
            ['la **croûte** du fromage', 'a casca do queijo'],
          ]),
        ],
      },
    }),
    p('Les carottes sont cuites', {
      definition: "c'est fini, il n'y a plus rien à faire",
      definitionPt: 'O juiz apitou. Três a zero.',
      translationPt: 'já era', english: 'The jig is up', topics: ['communication'],
      example: { text: 'Le four est en panne : les ____ sont cuites.', answer: 'carottes', wrong: ['carotte', 'cartes', 'cannettes'], pt: 'O forno pifou: já era.' },
      explanation: {
        lead: 'Foi senha da Resistência no rádio! Hoje, só anuncia derrota.',
        blocks: [
          block('O bastão e a cenoura', 'Para convencer.', [
            ['la **carotte** ou le bâton', 'a cenoura ou o chicote'],
          ]),
        ],
      },
    }),
    p('Mettre du beurre dans les épinards', {
      definition: "gagner un peu plus d'argent",
      definitionPt: 'Ela dá aulas particulares aos sábados.',
      translationPt: 'dar um reforço no orçamento', english: 'To earn a little extra', topics: ['money'],
      example: { text: 'Louer la chambre peut mettre du ____ dans les épinards.', answer: 'beurre', wrong: ['beurres', 'beurré', 'leurre'], pt: 'Alugar o quarto pode dar um reforço no orçamento.' },
      explanation: {
        lead: 'Espinafre puro é triste; com manteiga, é jantar.',
        blocks: [
          block('Mais manteiga', 'Em Lyon, sempre.', [
            ['un croissant au **beurre**', 'um croissant de manteiga'],
          ]),
        ],
      },
    }),
    p('Occupe-toi de tes oignons', {
      definition: 'ne te mêle pas de ma vie',
      definitionPt: 'A vizinha quer saber com quem você saiu ontem.',
      translationPt: 'cuide da sua vida', english: 'Mind your own business', topics: ['communication'],
      example: { text: 'Mon mariage ? Occupe-toi de tes ____ !', answer: 'oignons', wrong: ['oignon', 'opinions', 'agneaux'], pt: 'O meu casamento? Cuide da sua vida!' },
      explanation: {
        lead: 'Diz-se "ó-nhõ": o "i" não se ouve. Entre amigos, com um sorriso.',
        blocks: [
          block('Muito bom', 'Outra com cebola.', [
            ['être aux petits **oignons**', 'estar caprichado'],
          ]),
        ],
      },
    }),
    p('Être cuisiné par la police', {
      definition: 'répondre à beaucoup de questions',
      definitionPt: "Seis horas numa sala, um copo d'água e uma lâmpada.",
      translationPt: 'ser interrogado sem dó', english: 'To be grilled by the police', topics: ['communication'],
      example: { text: 'Le voleur de truffes va être ____ par la police.', answer: 'cuisiné', wrong: ['cuisiner', 'cousin', 'cuisson'], pt: 'O ladrão de trufas vai ser interrogado sem dó pela polícia.' },
      explanation: {
        lead: 'Em inglês, grelham; em francês, cozinham. Fogo baixo e muita paciência.',
        blocks: [
          block('Em casa', 'Quem mandou chegar tarde?', [
            ["ma mère m'a **cuisiné**", 'a minha mãe me encheu de perguntas'],
          ]),
        ],
      },
    }),
    p('Avoir du goût', {
      definition: 'savoir reconnaître ce qui est beau ou bon',
      definitionPt: 'O casaco, os sapatos, a mesa: tudo combina.',
      translationPt: 'ter bom gosto', english: 'To have good taste', topics: ['descriptions'],
      example: { text: "Pour aimer l'andouillette, il faut avoir du ____. Ou du courage.", answer: 'goût', wrong: ['goûts', 'coût', 'goutte'], pt: 'Para gostar da linguiça de tripas, é preciso ter bom gosto. Ou coragem.' },
      explanation: {
        lead: 'Sem adjetivo, já é bom gosto. O ruim é **le mauvais goût**.',
        blocks: [
          block('O ruim', 'Meia com sandália.', [
            ['de mauvais **goût**', 'de mau gosto'],
          ]),
        ],
      },
    }),
    p('Être une bonne poire', {
      definition: 'se laisser facilement tromper',
      definitionPt: 'Pagou a conta de todos pela quarta vez.',
      translationPt: 'ser um trouxa', english: 'To be a pushover', topics: ['people'],
      example: { text: 'Payer pour tout le monde ? Je veux bien être une bonne ____...', answer: 'poire', wrong: ['poires', 'foire', 'boire'], pt: 'Pagar para todo mundo? Tudo bem ser um trouxa...' },
      explanation: {
        lead: 'Uma pera madura cai sozinha na mão dos outros.',
        blocks: [
          block('Pomo da discórdia', 'E o meio-termo.', [
            ['couper la **poire** en deux', 'rachar a diferença'],
          ]),
        ],
      },
    }),
    p('Raconter des salades', {
      definition: 'dire des mensonges',
      definitionPt: 'O peixe tinha três metros, e ele o soltou por bondade.',
      translationPt: 'contar lorota', english: 'To tell tall tales', topics: ['communication'],
      example: { text: 'Du bœuf sans beurre ? Arrête de raconter des ____ !', answer: 'salades', wrong: ['salade', 'saladiers', 'balades'], pt: 'Carne sem manteiga? Pare de contar lorota!' },
      explanation: {
        lead: 'Muita coisa misturada, com molho por cima: assim é uma boa mentira.',
        blocks: [
          block('A de comer', 'Com ovo e bacon.', [
            ['une **salade** lyonnaise', 'uma salada lionesa'],
          ]),
        ],
      },
    }),
    p('La fin des haricots', {
      definition: 'la catastrophe totale, il ne reste plus rien',
      definitionPt: 'Acabou a luz, acabou o vinho, acabou a manteiga.',
      translationPt: 'o fim da picada', english: 'The last straw', topics: ['feelings'],
      example: { text: "Plus de beurre ? C'est la fin des ____ !", answer: 'haricots', wrong: ['haricot', 'hérissons', 'héritages'], pt: 'Acabou a manteiga? É o fim da picada!' },
      explanation: {
        lead: '"H" aspirado: **les haricots** sem ligação. O feijão era a última coisa da despensa.',
        blocks: [
          block('Sem ligação', '"Lê aricô", nunca "lezaricô".', [
            ['des **haricots** verts', 'vagens'],
          ]),
        ],
      },
    }),
    p('Long comme un jour sans pain', {
      definition: 'très long et ennuyeux',
      definitionPt: 'O discurso já dura duas horas. O garçom dormiu.',
      translationPt: 'mais comprido que esperança de pobre', english: 'Endlessly long', topics: ['time'],
      example: { text: 'Ce discours est long comme un jour sans ____.', answer: 'pain', wrong: ['pains', 'pin', 'vin'], pt: 'Esse discurso é mais comprido que esperança de pobre.' },
      explanation: {
        lead: 'Num país de padarias, pior castigo não há.',
        blocks: [
          block('O pão nosso', 'De cada dia.', [
            ['du **pain** frais', 'pão fresco'],
          ]),
        ],
      },
    }),
    p('Ajouter son grain de folie', {
      definition: 'mettre un peu de fantaisie',
      definitionPt: 'Na torta clássica, ela pôs pimenta e uma flor.',
      translationPt: 'dar um toque de loucura', english: 'To add a touch of madness', topics: ['feelings'],
      example: { text: 'Un bon chef doit ajouter son ____ de folie.', answer: 'grain', wrong: ['grains', 'train', 'gain'], pt: 'Um bom chef tem de dar o seu toque de loucura.' },
      explanation: {
        lead: '**Un grain**: grão de areia, de café, de sal... e de loucura.',
        blocks: [
          block('Meio doido', 'Só um grão.', [
            ['il a un petit **grain**', 'ele tem um parafuso solto'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('lyon-bouchon', 'La table du fond', {
      cefr: 'B2',
      summaryPt: 'No bouchon: sem cardápio, sem escolha e sem pressa',
      topics: ['food', 'people'],
      dialogue: {
        scene: "Tu entres dans un petit restaurant de Lyon. Il n'y a ni carte ni choix.",
        scenePt: 'Você entra num restaurantezinho de Lyon. Não há cardápio nem escolha.',
        partner: { name: 'Bastien, apprenti', icon: '👨🏼‍🍳' },
        turns: [
          { speaker: 'them', text: "Bonsoir ! Une personne ? Vous avez faim, j'espère.", pt: 'Boa noite! Uma pessoa? Está com fome, espero.' },
          { speaker: 'you', text: 'Très faim ! Vous avez la carte ?', pt: 'Muita fome! O senhor tem o cardápio?', wrong: ['Beaucoup faim ! Vous avez la carte ?', 'Très faim ! Vous avez le carte ?', 'Très faim ! Vous êtes la carte ?'] },
          { speaker: 'them', text: "La carte, c'est la voix de Mado. Écoutez...", pt: 'O cardápio é a voz da Mado. Escute...' },
          { speaker: 'you', text: "Mado est aux ____ depuis l'aube. Je l'entends d'ici.", answer: 'fourneaux', wrong: ['fourneau', 'journaux', 'fourchettes'], pt: 'Mado está no fogão desde o amanhecer. Estou ouvindo daqui.' },
          { speaker: 'them', text: 'Elle a dit « andouillette ». Vous en voulez ?', pt: 'Ela disse "andouillette". O senhor quer?' },
          { speaker: 'you', text: "C'est quoi, exactement ? Ça sent... beaucoup.", pt: 'O que é, exatamente? O cheiro é... forte.', wrong: ["C'est quoi, exacte ? Ça sent... beaucoup.", "C'est quoi, exactement ? Ça sens... beaucoup.", "C'est que, exactement ? Ça sent... beaucoup."] },
          { speaker: 'them', text: "Des tripes. C'est normal. C'est même bon signe.", pt: 'Tripas. É normal. É até bom sinal.' },
          { speaker: 'you', text: "Pour aimer l'andouillette, il faut avoir du ____. Ou du courage.", answer: 'goût', wrong: ['goûts', 'coût', 'goutte'], pt: 'Para gostar da linguiça de tripas, é preciso ter bom gosto. Ou coragem.' },
          { speaker: 'them', text: 'Bien répondu ! Et la cuisson ? Non, pardon, elle décide aussi.', pt: 'Boa resposta! E o ponto? Não, desculpe, ela também decide.' },
          { speaker: 'you', text: 'Mado est ____, surtout avec elle-même. Ça me rassure.', answer: 'exigeante', wrong: ['exigeant', 'exigeants', 'expérimenté'], pt: 'Mado é exigente, sobretudo consigo mesma. Isso me tranquiliza.' },
          { speaker: 'them', text: 'Voilà ! Du pain, une fourchette, et du courage.', pt: 'Aqui está! Pão, um garfo e coragem.' },
          { speaker: 'you', text: "Mmm... Mais c'est délicieux ! Qui l'aurait cru ?", pt: 'Hum... Mas é uma delícia! Quem diria?', wrong: ["Mmm... Mais c'est délicieuse ! Qui l'aurait cru ?", "Mmm... Mais c'est délicieux ! Qui l'aurais cru ?", "Mmm... Mais c'est délicieux ! Que l'aurait cru ?"] },
          { speaker: 'them', text: 'Elle vous regarde par la porte. Ne laissez rien !', pt: 'Ela está olhando pela porta. Não deixe nada!' },
          { speaker: 'you', text: "Cette sauce est ____, essuie l'assiette ! Je n'ai plus de pain !", answer: 'savoureuse', wrong: ['savoureux', 'savoureuses', 'savonnette'], pt: 'Este molho está saboroso, limpe o prato com pão! Acabou o meu pão!' },
          { speaker: 'them', text: 'Je cours ! Après, il y a les quenelles, le fromage et la tarte.', pt: 'Vou correndo! Depois vêm as quenelles, o queijo e a torta.' },
          { speaker: 'you', text: 'Encore ?! Je suis ____, mais il y a du dessert ?', answer: 'rassasié', wrong: ['rassasiée', 'rassasiés', 'rafale'], pt: 'Mais?! Estou satisfeito, mas tem sobremesa?' },
          { speaker: 'them', text: "Tarte aux pralines. Refuser, c'est la prison.", pt: 'Torta de pralinês. Recusar dá cadeia.' },
          { speaker: 'you', text: 'Alors, une petite part. Une toute petite.', pt: 'Então, um pedacinho. Bem pequenininho.', wrong: ['Alors, un petit part. Une toute petite.', 'Alors, une petite partie. Une toute petite.', 'Alors, une petite part. Une tout petit.'] },
          { speaker: 'them', text: "Trop tard, c'est coupé. Elle a la main lourde.", pt: 'Tarde demais, já cortei. Ela tem a mão pesada.' },
          { speaker: 'you', text: 'La dernière ____ arrive au fromage. Il y a encore de la place ?', answer: 'convive', wrong: ['convives', 'congé', 'colline'], pt: 'A última convidada chega na hora do queijo. Ainda tem lugar?' },
          { speaker: 'them', text: 'Voilà la « petite ». Elle fait un demi-kilo. Bon courage !', pt: 'Aqui está o "pedacinho". Tem meio quilo. Força!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Chef Mado méprise la cuisine légère et moderne. Toi, tu penses qu'on peut changer sans trahir.",
      scenePt: 'Chef Mado despreza a cozinha leve e moderna. Você acha que dá para mudar sem trair.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Un client m'a demandé une salade sans sauce. J'ai pleuré.", pt: 'Um cliente me pediu uma salada sem molho. Eu chorei.' },
        { speaker: 'you', text: 'Il est peut-être malade, Mado.', pt: 'Talvez ele esteja doente, Mado.', wrong: ['Il est peut-être malades, Mado.', 'Il a peut-être malade, Mado.', 'Il est peut être malade-il, Mado.'] },
        { speaker: 'them', text: 'Malade ? Alors, du bouillon et du beurre !', pt: 'Doente? Então, caldo e manteiga!' },
        { speaker: 'you', text: "L'____ secret, c'est encore du beurre. Et son cœur, il dit quoi ?", answer: 'ingrédient', wrong: ['ingrédients', 'ingénieur', 'incendie'], pt: 'O ingrediente secreto é manteiga de novo. E o coração dele, o que diz?' },
        { speaker: 'them', text: "Trois kilos par jour ! Et moi, j'ai soixante-dix ans et je cours.", pt: 'Três quilos por dia! E eu tenho setenta anos e corro.' },
        { speaker: 'you', text: 'Vous courez entre le frigo et le four !', pt: 'A senhora corre entre a geladeira e o forno!', wrong: ['Vous courrez entre le frigo et le four !', 'Vous courez entre la frigo et le four !', 'Vous courir entre le frigo et le four !'] },
        { speaker: 'them', text: "C'est du sport ! Et ces petites assiettes vides, là ?", pt: 'Isso é esporte! E aqueles pratinhos vazios por aí?' },
        { speaker: 'you', text: "Une cuisine ____ mais des portions de fourmi. Là, je suis d'accord avec vous.", answer: 'raffinée', wrong: ['raffiné', 'raffinés', 'racine'], pt: 'Uma cozinha refinada, mas porções de formiga. Nisso eu concordo com a senhora.' },
        { speaker: 'them', text: 'Ah ! Trois petits pois et une fleur : quarante euros.', pt: 'Ah! Três ervilhas e uma flor: quarenta euros.' },
        { speaker: 'you', text: "Mais un légume bien rôti, c'est magnifique.", pt: 'Mas um legume bem assado é magnífico.', wrong: ["Mais un légume bien rôtir, c'est magnifique.", "Mais une légume bien rôti, c'est magnifique.", "Mais un légume bon rôti, c'est magnifique."] },
        { speaker: 'them', text: 'Un légume tout seul ? Le pauvre !', pt: 'Um legume sozinho? Coitado!' },
        { speaker: 'you', text: 'Des ____ confites dans le vin. Vous le faites déjà !', answer: 'échalotes', wrong: ['échalote', 'écharpes', 'échanges'], pt: 'Chalotas cozidas devagar no vinho. A senhora já faz isso!' },
        { speaker: 'them', text: 'Avec du vin, oui. Et... un peu de beurre.', pt: 'Com vinho, sim. E... um pouco de manteiga.' },
        { speaker: 'you', text: 'Un peu seulement ? Un bon chef doit ajouter son ____ de folie.', answer: 'grain', wrong: ['grains', 'train', 'gain'], pt: 'Só um pouco? Um bom chef tem de dar o seu toque de loucura.' },
        { speaker: 'them', text: 'Une folie sans beurre ? Tu me provoques.', pt: 'Uma loucura sem manteiga? Você está me provocando.' },
        { speaker: 'you', text: 'Un seul plat léger, une fois par semaine.', pt: 'Um só prato leve, uma vez por semana.', wrong: ['Un seul plat léger, un fois par semaine.', 'Une seule plat légère, une fois par semaine.', 'Un seul plat léger, une fois pour semaine.'] },
        { speaker: 'them', text: 'Le lundi. On est fermés le lundi.', pt: 'Às segundas. Às segundas estamos fechados.' },
        { speaker: 'you', text: 'Et vous, vous mangez quoi, le lundi ?', pt: 'E a senhora, o que come às segundas?', wrong: ['Et vous, vous mange quoi, le lundi ?', 'Et vous, vous mangez que, le lundi ?', 'Et vous, vous mangez quoi, la lundi ?'] },
        { speaker: 'them', text: 'Moi ? Une pomme et un yaourt... Ne le dis à personne !', pt: 'Eu? Uma maçã e um iogurte... Não conte a ninguém!' },
        { speaker: 'you', text: 'Je le savais ! Mon mariage ? Occupe-toi de tes ____ !', answer: 'oignons', wrong: ['oignon', 'opinions', 'agneaux'], pt: 'Eu sabia! O meu casamento? Cuide da sua vida!' },
        { speaker: 'them', text: "Ha ha ! Tu apprends vite. Bon, d'accord : le mardi.", pt: 'Ha, ha! Você aprende rápido. Está bem: às terças.' },
      ],
    },
    {
      scene: "Un critique célèbre arrive dans une heure, et le four vient de mourir. Mado panique, et toi, tu l'aides.",
      scenePt: 'Um crítico famoso chega em uma hora, e o forno acaba de morrer. Mado entra em pânico, e você a ajuda.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Le four est froid ! Le critique arrive ! Je vais vendre des chaussures !', pt: 'O forno está frio! O crítico está chegando! Vou vender sapatos!' },
        { speaker: 'you', text: 'Le four est en panne : les ____ sont cuites.', answer: 'carottes', wrong: ['carotte', 'cartes', 'cannettes'], pt: 'O forno pifou: já era.' },
        { speaker: 'them', text: 'Ne me le dis pas comme ça ! Que me reste-t-il ?', pt: 'Não me diga isso assim! O que me resta?' },
        { speaker: 'you', text: 'Trois ____ sur le feu, deux mains. On peut faire des miracles !', answer: 'poêles', wrong: ['poêle', 'poèmes', 'poules'], pt: 'Três frigideiras no fogo, duas mãos. Dá para fazer milagres!' },
        { speaker: 'them', text: 'Deux feux. Et un apprenti qui pleure.', pt: 'Duas bocas de fogão. E um aprendiz que chora.' },
        { speaker: 'you', text: "Bastien, viens ! ____ l'oignon sans pleurer.", answer: 'Hachez', wrong: ['Hachent', 'Hache', 'Hacher'], pt: 'Bastien, venha! Pique a cebola sem chorar.' },
        { speaker: 'them', text: "Il pleure déjà, alors l'oignon ne change rien.", pt: 'Ele já está chorando, então a cebola não muda nada.' },
        { speaker: 'you', text: "Parfait ! Et vous, qu'est-ce qui mijote ?", pt: 'Perfeito! E a senhora, o que está no fogo baixo?', wrong: ['Parfait ! Et vous, quoi est-ce qui mijote ?', "Parfait ! Et vous, qu'est-ce que mijote ?", "Parfait ! Et vous, qu'est-ce qui mijotent ?"] },
        { speaker: 'them', text: "Le bœuf d'hier ! Il est encore meilleur aujourd'hui.", pt: 'A carne de ontem! Hoje está ainda melhor.' },
        { speaker: 'you', text: "J'ai laissé ____ quatre heures. C'est ça, le plat du jour !", answer: 'mijoter', wrong: ['mijotions', 'mijotent', 'mijote'], pt: 'Deixei cozinhar em fogo baixo por quatro horas. É esse o prato do dia!' },
        { speaker: 'them', text: 'Un reste ? À un critique ?!', pt: 'Sobras? Para um crítico?!' },
        { speaker: 'you', text: "Dites « longue cuisson », c'est très chic.", pt: 'Diga "longo cozimento", é muito chique.', wrong: ["Dites « long cuisson », c'est très chic.", "Disez « longue cuisson », c'est très chic.", 'Dites « longue cuisson », est très chic.'] },
        { speaker: 'them', text: "Il est là ! Il a l'air triste. Il commande de l'eau.", pt: 'Ele chegou! Parece triste. Pediu água.' },
        { speaker: 'you', text: 'Mado aime les clients qui ont un bon coup de ____.', answer: 'fourchette', wrong: ['fourchettes', 'fourche', 'brochette'], pt: 'Mado gosta de clientes bons de garfo.' },
        { speaker: 'them', text: 'Il goûte... Il ferme les yeux... Il pleure ! Lui aussi !', pt: 'Ele está provando... Fechou os olhos... Está chorando! Ele também!' },
        { speaker: 'you', text: "Un vrai ____ mange les yeux fermés. C'est gagné !", answer: 'gourmet', wrong: ['gourmets', 'gourde', 'gouvernement'], pt: 'Um verdadeiro gourmet come de olhos fechados. Ganhamos!' },
        { speaker: 'them', text: 'Il demande le nom du plat. Vite !', pt: 'Ele está perguntando o nome do prato. Rápido!' },
        { speaker: 'you', text: '« Le bœuf du four cassé » !', pt: '"A carne do forno quebrado"!', wrong: ['« Le bœuf du four casser » !', '« Le bœuf de le four cassé » !', '« La bœuf du four cassée » !'] },
        { speaker: 'them', text: 'Il rit ! Il écrit ! Il en reprend !', pt: 'Ele está rindo! Está escrevendo! Está repetindo!' },
        { speaker: 'you', text: 'Elle noue son ____ et la guerre commence. Mais vous avez gagné la paix.', answer: 'tablier', wrong: ['tabliers', 'table', 'tablée'], pt: 'Ela amarra o avental, e a guerra começa. Mas a senhora ganhou a paz.' },
        { speaker: 'them', text: "Garde ton tablier. Demain, tu épluches. C'est un honneur.", pt: 'Fique com o avental. Amanhã, você descasca. É uma honra.' },
      ],
    },
  ],
}
