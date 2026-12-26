import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 64: Chamonix. The Mont Blanc: climbing, ice, rescue and knowing when to turn back.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:14'].boss

export const phase64: Phase = {
  id: 'fr:b2:14',
  number: 64,
  cefr: 'B2',
  city: 'Chamonix',
  region: 'França',
  arrival: 'A montanha é tão alta que parece um erro de desenho. O ar é fino, o café é forte, e todo mundo anda com corda no ombro. O micro-ônibus olha para cima e decide que vai ficar no estacionamento.',
  senses: [
    s('encorder', 'verb', {
      definition: 'attacher à une corde pour la montagne',
      definitionPt: 'prender a uma corda para a montanha',
      translationPt: 'encordoar', english: 'to rope up', topics: ['actions', 'sports'],
      examples: [
        x('Gaspard ____ les débutants deux par deux.', 'encorde', 'Gaspard prende os iniciantes na corda de dois em dois.'),
        x('On nous a ____ avant le glacier.', 'encordés', 'Fomos presos na corda antes da geleira.', 'pc'),
        x('Il faut ____ tout le monde, même le chef.', 'encorder', 'É preciso prender todo mundo na corda, até o chefe.', 'inf'),
      ],
      explanation: {
        lead: 'De **corde**. Todos ligados: se um cai, o outro segura.',
        blocks: [
          block('No reflexivo', 'Prender-se.', [
            ["on s'**encorde** ici", 'a gente se prende na corda aqui'],
          ]),
        ],
      },
    }),
    s('chuter', 'verb', {
      definition: 'tomber ; aussi, baisser très vite',
      definitionPt: 'cair; também, baixar muito rápido',
      translationPt: 'cair, despencar', english: 'to fall', topics: ['actions', 'money'],
      examples: [
        x('Il a ____ dans la neige, tout doucement.', 'chuté', 'Ele caiu na neve, bem devagarinho.', 'pc'),
        x('La température ____ après seize heures.', 'chute', 'A temperatura despenca depois das quatro.'),
        x("On apprend d'abord à ____.", 'chuter', 'Primeiro a gente aprende a cair.', 'inf'),
      ],
      explanation: {
        lead: 'Mais técnico que **tomber**: esporte, bolsa, temperatura.',
        blocks: [
          block('O nome', 'De água também.', [
            ["une **chute** d'eau", "uma queda d'água"],
          ]),
        ],
      },
    }),
    s('secourir', 'verb', {
      definition: "aider quelqu'un en danger",
      definitionPt: 'ajudar alguém em perigo',
      translationPt: 'socorrer', english: 'to rescue', topics: ['actions', 'health'],
      examples: [
        x('Les pompiers ____ un chat au sommet.', 'secourent', 'Os bombeiros socorrem um gato no cume.'),
        x("On l'a ____ en moins d'une heure.", 'secouru', 'Ele foi socorrido em menos de uma hora.', 'pc'),
        x('Il part ____ deux touristes en baskets.', 'secourir', 'Ele sai para socorrer dois turistas de tênis.', 'inf'),
      ],
      explanation: {
        lead: 'Igual a **courir**: **je secours**, **secouru**. O grito: **au secours !**',
        blocks: [
          block('O grito', 'Ninguém esquece.', [
            ['au **secours** !', 'socorro!'],
          ]),
        ],
      },
    }),
    s("s'accrocher", 'verb', {
      definition: 'se tenir très fort ; aussi, ne pas abandonner',
      definitionPt: 'segurar-se com força; também, não desistir',
      translationPt: 'agarrar-se, aguentar', english: 'to hold on', topics: ['actions'],
      examples: [
        x('____-toi à la corde !', 'Accroche', 'Agarre-se à corda!', 'i'),
        x("Je m'____ à mon bonnet, il y a du vent.", 'accroche', 'Eu me agarro ao gorro, está ventando.'),
        x("Elle s'est ____ et elle a réussi.", 'accrochée', 'Ela aguentou firme e conseguiu.', 'pc'),
      ],
      explanation: {
        lead: '**Un crochet** é um gancho: ficar enganchado. Viciar-se: **être accro**.',
        blocks: [
          block('Viciado', 'Em chocolate, por exemplo.', [
            ['je suis **accro** au chocolat', 'sou viciado em chocolate'],
          ]),
        ],
      },
    }),
    s('alpiniste', 'noun', {
      definition: 'personne qui monte sur les hautes montagnes',
      definitionPt: 'pessoa que sobe altas montanhas',
      translationPt: 'alpinista', english: 'mountaineer', gender: 'm', topics: ['sports', 'people'],
      examples: [
        x("L'____ a perdu une chaussette là-haut.", 'alpiniste', 'O alpinista perdeu uma meia lá em cima.', 'pc'),
        x('Une ____ de soixante-douze ans nous double.', 'alpiniste', 'Uma alpinista de setenta e dois anos nos ultrapassa.'),
        x('Des ____ dorment debout au refuge.', 'alpinistes', 'Alpinistas dormem em pé no refúgio.'),
      ],
      explanation: {
        lead: 'Dos **Alpes** saiu a palavra, em 1874. Nos Andes, diz-se **andiniste**.',
        blocks: [
          block('O esporte', 'Nascido aqui.', [
            ["l'**alpinisme**", 'o alpinismo'],
          ]),
        ],
      },
    }),
    s('cordée', 'noun', {
      definition: 'groupe de personnes attachées à la même corde',
      definitionPt: 'grupo de pessoas presas à mesma corda',
      translationPt: 'cordada', english: 'roped party', gender: 'f', topics: ['sports', 'people'],
      examples: [
        x('La ____ avance comme une chenille.', 'cordée', 'A cordada avança como uma lagarta.'),
        x('Dans une ____, on attend le plus lent.', 'cordée', 'Numa cordada, a gente espera o mais lento.'),
        x('Trois ____ partent à deux heures du matin.', 'cordées', 'Três cordadas partem às duas da manhã.'),
      ],
      explanation: {
        lead: '**Le premier de cordée** abre o caminho. É um romance famoso daqui.',
        blocks: [
          block('O da frente', 'Hoje, também na política.', [
            ['le premier de **cordée**', 'o primeiro da corda, o líder'],
          ]),
        ],
      },
    }),
    s('piolet', 'noun', {
      definition: 'outil de montagne avec une pointe et une lame',
      definitionPt: 'ferramenta de montanha com ponta e lâmina',
      translationPt: 'piolet, picareta de gelo', english: 'ice axe', gender: 'm', topics: ['sports'],
      examples: [
        x('Plante ton ____ et respire.', 'piolet', 'Finque o piolet e respire.', 'i'),
        x('Son ____ sert aussi à couper le saucisson.', 'piolet', 'O piolet dele também serve para cortar o salame.'),
        x('Les ____ sont interdits en cabine.', 'piolets', 'Os piolets são proibidos na cabine.'),
      ],
      explanation: {
        lead: 'Do dialeto dos Alpes, "machadinha". O "t" é mudo: "piô-lé".',
        blocks: [
          block('Na neve', 'Um sem o outro não sobe.', [
            ['**piolet** et crampons', 'piolet e grampos'],
          ]),
        ],
      },
    }),
    s('crampon', 'noun', {
      definition: 'pointe de métal sous la chaussure',
      definitionPt: 'ponta de metal embaixo do sapato',
      translationPt: 'grampo, trava', english: 'crampon', gender: 'm', topics: ['sports', 'clothes'],
      examples: [
        x('Les ____ mordent la glace.', 'crampons', 'Os grampos mordem o gelo.'),
        x('Il marche avec ses ____ sur le parquet !', 'crampons', 'Ele anda com os grampos no assoalho!'),
        x('Un ____ manque : on redescend.', 'crampon', 'Falta um grampo: vamos descer.'),
      ],
      explanation: {
        lead: 'No futebol, são as travas da chuteira. E gente **crampon** gruda em você!',
        blocks: [
          block('Chuteira', 'No futebol.', [
            ['des chaussures à **crampons**', 'chuteiras'],
          ]),
        ],
      },
    }),
    s('mousqueton', 'noun', {
      definition: "anneau de métal qui s'ouvre pour la corde",
      definitionPt: 'anel de metal que se abre para a corda',
      translationPt: 'mosquetão', english: 'carabiner', gender: 'm', topics: ['sports'],
      examples: [
        x('Clic ! Le ____ est fermé.', 'mousqueton', 'Clique! O mosquetão está fechado.'),
        x("J'accroche mes clés à un ____.", 'mousqueton', 'Prendo as chaves num mosquetão.'),
        x('Vérifie tes ____, puis vérifie encore.', 'mousquetons', 'Confira os seus mosquetões, depois confira de novo.', 'i'),
      ],
      explanation: {
        lead: 'Nasceu com os soldados de mosquete. Os mosqueteiros estão chegando...',
        blocks: [
          block('Eles', 'Um por todos.', [
            ['un **mousquetaire**', 'um mosqueteiro'],
          ]),
        ],
      },
    }),
    s('glacier', 'noun', {
      definition: 'grande masse de glace en montagne ; aussi, marchand de glaces',
      definitionPt: 'grande massa de gelo na montanha; também, sorveteiro',
      translationPt: 'geleira, sorveteiro', english: 'glacier', gender: 'm', topics: ['nature', 'food'],
      examples: [
        x('Le ____ recule de trente mètres par an.', 'glacier', 'A geleira recua trinta metros por ano.'),
        x('Le ____ du village fait un sorbet au foin.', 'glacier', 'O sorveteiro da cidadezinha faz um sorbet de feno.'),
        x('Deux ____ se rejoignent ici.', 'glaciers', 'Duas geleiras se encontram aqui.'),
      ],
      explanation: {
        lead: 'A geleira e o sorveteiro têm o mesmo nome! O contexto derrete a dúvida.',
        blocks: [
          block('Cadê o gelo?', 'O da bebida.', [
            ['des **glaçons** dans le verre', 'cubos de gelo no copo'],
          ]),
        ],
      },
    }),
    s('crevasse', 'noun', {
      definition: 'trou profond dans la glace',
      definitionPt: 'buraco fundo no gelo',
      translationPt: 'fenda', english: 'crevasse', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ est cachée sous la neige.', 'crevasse', 'A fenda está escondida debaixo da neve.'),
        x('On saute la ____, un par un.', 'crevasse', 'A gente pula a fenda, um por um.'),
        x("L'hiver, j'ai des ____ aux mains.", 'crevasses', 'No inverno, fico com rachaduras nas mãos.'),
      ],
      explanation: {
        lead: 'Também na pele, no frio. O verbo **crever** é furar... ou morrer, na gíria.',
        blocks: [
          block('Pneu', 'O verbo da estrada.', [
            ['un pneu **crevé**', 'um pneu furado'],
          ]),
        ],
      },
    }),
    s('arête', 'noun', {
      definition: "ligne au sommet d'une montagne ; aussi, os de poisson",
      definitionPt: 'linha no alto de uma montanha; também, osso de peixe',
      translationPt: 'crista, espinha', english: 'ridge, fishbone', gender: 'f', topics: ['nature', 'food'],
      examples: [
        x("L'____ est large comme une chaise.", 'arête', 'A crista tem a largura de uma cadeira.'),
        x("J'ai avalé une ____ !", 'arête', 'Engoli uma espinha!', 'pc'),
        x('Le vent souffle sur les ____.', 'arêtes', 'O vento sopra nas cristas.'),
      ],
      explanation: {
        lead: 'Peixe tem **arêtes**, não **os**. E o chapéu guarda um "s": aresta.',
        blocks: [
          block('Sem espinha', 'No restaurante.', [
            ['un poisson sans **arêtes**', 'um peixe sem espinhas'],
          ]),
        ],
      },
    }),
    s('versant', 'noun', {
      definition: "côté d'une montagne",
      definitionPt: 'lado de uma montanha',
      translationPt: 'encosta, vertente', english: 'slope', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ italien est au soleil.', 'versant', 'A encosta italiana está no sol.'),
        x('On monte par le ____ nord, hélas.', 'versant', 'A gente sobe pela encosta norte, infelizmente.'),
        x("Les deux ____ n'ont pas le même fromage.", 'versants', 'As duas encostas não têm o mesmo queijo.'),
      ],
      explanation: {
        lead: "De **verser**: por onde a água escorre. Norte: **l'ubac**; sul, **l'adret**.",
        blocks: [
          block('Sul ou norte', 'Palavras da montanha.', [
            ["l'**adret** et l'ubac", 'a encosta sul e a norte'],
          ]),
        ],
      },
    }),
    s('oxygène', 'noun', {
      definition: "gaz qu'on respire",
      definitionPt: 'gás que se respira',
      translationPt: 'oxigênio', english: 'oxygen', gender: 'm', topics: ['nature', 'health'],
      examples: [
        x("Il y a moins d'____ là-haut.", 'oxygène', 'Há menos oxigênio lá em cima.'),
        x("Un café, c'est mon ____.", 'oxygène', 'Café é o meu oxigênio.'),
        x("On lui a donné de l'____.", 'oxygène', 'Deram oxigênio para ele.', 'pc'),
      ],
      explanation: {
        lead: 'Cientistas franceses batizaram: **oxygène**, **hydrogène**, **azote**.',
        blocks: [
          block('Descanso', 'Sair da cidade.', [
            ["un bol d'**air** pur", 'um banho de ar puro'],
          ]),
        ],
      },
    }),
    s('gelure', 'noun', {
      definition: 'blessure de la peau à cause du froid',
      definitionPt: 'ferida na pele por causa do frio',
      translationPt: 'queimadura de frio', english: 'frostbite', gender: 'f', topics: ['health'],
      examples: [
        x("Sans gants, c'est la ____ assurée.", 'gelure', 'Sem luvas, é queimadura de frio na certa.'),
        x('Il a une ____ au petit doigt.', 'gelure', 'Ele tem uma queimadura de frio no dedinho.'),
        x('Les ____ ne font pas mal, au début.', 'gelures', 'As queimaduras de frio não doem, no começo.'),
      ],
      explanation: {
        lead: 'De **geler**. **-ure** faz o resultado: **brûlure**, **blessure**.',
        blocks: [
          block('-ure', 'O estrago.', [
            ['une brûl**ure** au bras', 'uma queimadura no braço'],
          ]),
        ],
      },
    }),
    s('secouriste', 'noun', {
      definition: 'personne qui donne les premiers soins',
      definitionPt: 'pessoa que presta os primeiros socorros',
      translationPt: 'socorrista', english: 'first-aid worker', gender: 'm', topics: ['work', 'health'],
      examples: [
        x('La ____ arrive en skiant.', 'secouriste', 'A socorrista chega esquiando.'),
        x("Un ____ m'a offert son thé.", 'secouriste', 'Um socorrista me ofereceu o chá dele.', 'pc'),
        x('Les ____ connaissent chaque rocher.', 'secouristes', 'Os socorristas conhecem cada rocha.'),
      ],
      explanation: {
        lead: '**-iste**: serve para ele e para ela. O curso: **le secourisme**.',
        blocks: [
          block('Os primeiros', 'Todos deveriam saber.', [
            ['les premiers **secours**', 'os primeiros socorros'],
          ]),
        ],
      },
    }),
    s('hypothermie', 'noun', {
      definition: 'baisse dangereuse de la température du corps',
      definitionPt: 'queda perigosa da temperatura do corpo',
      translationPt: 'hipotermia', english: 'hypothermia', gender: 'f', topics: ['health'],
      examples: [
        x("Il tremble : début d'____.", 'hypothermie', 'Ele está tremendo: começo de hipotermia.'),
        x("Une couverture contre l'____.", 'hypothermie', 'Um cobertor contra a hipotermia.'),
        x("L'____ donne envie de dormir.", 'hypothermie', 'A hipotermia dá vontade de dormir.'),
      ],
      explanation: {
        lead: '**hypo-**, embaixo; **hyper-**, em cima. Um tem frio, o outro exagera.',
        blocks: [
          block('Embaixo e em cima', 'Na gíria, **hyper** é "super".', [
            ["c'est **hyper** bon !", 'é bom demais!'],
          ]),
        ],
      },
    }),
    s('blizzard', 'noun', {
      definition: 'tempête de neige avec un vent très fort',
      definitionPt: 'tempestade de neve com vento muito forte',
      translationPt: 'nevasca', english: 'blizzard', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ efface nos traces.', 'blizzard', 'A nevasca apaga as nossas pegadas.'),
        x('On a chanté pendant tout le ____.', 'blizzard', 'Cantamos durante a nevasca inteira.', 'pc'),
        x('Deux ____ en une semaine.', 'blizzards', 'Duas nevascas numa semana.'),
      ],
      explanation: {
        lead: 'Mais comum: **une tempête de neige**. No Canadá, **la poudrerie**: neve em pó no ar.',
        blocks: [
          block('No Quebec', 'Você já esteve lá.', [
            ['de la **poudrerie**', 'neve soprada pelo vento'],
          ]),
        ],
      },
    }),
    s('sac à dos', 'noun', {
      definition: 'sac porté sur les épaules',
      definitionPt: 'bolsa levada nos ombros',
      translationPt: 'mochila', english: 'backpack', gender: 'm', topics: ['sports'],
      examples: [
        x('Mon ____ pèse plus que moi.', 'sac à dos', 'A minha mochila pesa mais que eu.'),
        x('Le ____ de Gaspard contient un fromage entier.', 'sac à dos', 'A mochila de Gaspard contém um queijo inteiro.'),
        x('Posez les ____, on mange !', 'sacs à dos', 'Larguem as mochilas, vamos comer!', 'i'),
      ],
      explanation: {
        lead: '"Saco para as costas". Plural só no começo: **des sacs à dos**.',
        blocks: [
          block('Outros sacos', 'O de dormir.', [
            ['un **sac** de couchage', 'um saco de dormir'],
          ]),
        ],
      },
    }),
    s('intrépide', 'adjective', {
      definition: "qui n'a peur de rien",
      definitionPt: 'que não tem medo de nada',
      translationPt: 'intrépido', english: 'fearless', topics: ['people', 'descriptions'],
      examples: [
        x('Un enfant ____ descend sur un plateau.', 'intrépide', 'Uma criança intrépida desce numa bandeja.'),
        x('Une grand-mère ____ en tête de la cordée.', 'intrépide', 'Uma avó intrépida na frente da cordada.'),
        x('Des chèvres ____ sur la paroi.', 'intrépides', 'Cabras intrépidas no paredão.'),
      ],
      explanation: {
        lead: 'O latim diz "que não treme". Mais simples: **courageux**.',
        blocks: [
          block('O contrário', 'Sem vergonha nenhuma.', [
            ['un **peureux**', 'um medroso'],
          ]),
        ],
      },
    }),
    s('téméraire', 'adjective', {
      definition: 'courageux mais pas prudent',
      definitionPt: 'corajoso, mas não prudente',
      translationPt: 'temerário, imprudente', english: 'reckless', topics: ['people', 'descriptions'],
      antonym: ['prudent', 'prudente'],
      examples: [
        x('Courageux, mais pas ____.', 'téméraire', 'Corajoso, mas não maluco.'),
        x('Une descente ____ en tongs.', 'téméraire', 'Uma descida temerária de chinelo.'),
        x('Les skieurs ____ finissent chez Léa, au centre médical.', 'téméraires', 'Os esquiadores temerários acabam na Léa, no centro médico.'),
      ],
      explanation: {
        lead: 'A desculpa perfeita: **courageux, mais pas téméraire !**',
        blocks: [
          block('A desculpa', 'Diga e dê um passo atrás.', [
            ['**courageux**, mais pas téméraire', 'corajoso, mas não bobo'],
          ]),
        ],
      },
    }),
    s('imprudent', 'adjective', {
      definition: 'qui ne pense pas au danger',
      definitionPt: 'que não pensa no perigo',
      translationPt: 'imprudente', english: 'careless', topics: ['people', 'descriptions'],
      antonym: ['prudent', 'prudente'],
      examples: [
        x("C'est ____ de partir si tard.", 'imprudent', 'É imprudente sair tão tarde.'),
        x('Une phrase ____, et te voilà guide.', 'imprudente', 'Uma frase imprudente, e você virou guia.'),
        x('Des touristes ____ en short.', 'imprudents', 'Turistas imprudentes de bermuda.'),
      ],
      explanation: {
        lead: '**im-** diante de "p": **imprudent**, **impoli**, **impossible**.',
        blocks: [
          block('im- + p', 'O mesmo truque do português.', [
            ["c'est **im**possible !", 'é impossível!'],
          ]),
        ],
      },
    }),
    s('épuisant', 'adjective', {
      definition: 'qui fatigue énormément',
      definitionPt: 'que cansa demais',
      translationPt: 'exaustivo', english: 'exhausting', topics: ['descriptions'],
      examples: [
        x('Une montée ____, une vue parfaite.', 'épuisante', 'Uma subida exaustiva, uma vista perfeita.'),
        x("Les enfants, c'est ____.", 'épuisant', 'Crianças são exaustivas.'),
        x('Des nuits ____ au refuge : ça ronfle.', 'épuisantes', 'Noites exaustivas no refúgio: muito ronco.'),
      ],
      explanation: {
        lead: 'De **épuiser**, tirar toda a água do **puits**, o poço. Vazio total.',
        blocks: [
          block('Você depois', 'O resultado.', [
            ['je suis **épuisé**', 'estou esgotado'],
          ]),
        ],
      },
    }),
    s('enneigé', 'adjective', {
      definition: 'couvert de neige',
      definitionPt: 'coberto de neve',
      translationPt: 'nevado', english: 'snowy', topics: ['nature', 'descriptions'],
      examples: [
        x('Le toit ____ ressemble à un gâteau.', 'enneigé', 'O telhado nevado parece um bolo.'),
        x('La route est ____, prends les chaînes.', 'enneigée', 'A estrada está com neve, leve as correntes.'),
        x('Des sommets ____ même en août.', 'enneigés', 'Cumes nevados até em agosto.'),
      ],
      explanation: {
        lead: '**en-** + **neige** + **-é**: enfiado na neve.',
        blocks: [
          block('A raiz', 'Fria e branca.', [
            ['il **neige** depuis hier', 'está nevando desde ontem'],
          ]),
        ],
      },
    }),
    s('abrupt', 'adjective', {
      definition: 'très en pente ; aussi, brusque dans sa façon de parler',
      definitionPt: 'muito inclinado; também, brusco no jeito de falar',
      translationPt: 'íngreme, brusco', english: 'steep, abrupt', topics: ['nature', 'descriptions'],
      examples: [
        x('Le chemin devient ____ après le chalet.', 'abrupt', 'O caminho fica íngreme depois do chalé.'),
        x('Une réponse ____ : non.', 'abrupte', 'Uma resposta brusca: não.'),
        x('Des murs de glace ____.', 'abrupts', 'Paredes de gelo íngremes.'),
      ],
      explanation: {
        lead: '"p" e "t" se ouvem: "a-brüpt". Mais simples: **raide**.',
        blocks: [
          block('Mais simples', 'Ladeira.', [
            ['une pente **raide**', 'uma ladeira íngreme'],
          ]),
        ],
      },
    }),
    s('engourdi', 'adjective', {
      definition: "qu'on ne sent plus à cause du froid ou de l'immobilité",
      definitionPt: 'que não se sente mais por causa do frio ou da imobilidade',
      translationPt: 'dormente', english: 'numb', topics: ['health', 'descriptions'],
      examples: [
        x("J'ai les doigts ____.", 'engourdis', 'Estou com os dedos dormentes.'),
        x('Ma jambe est ____, attends.', 'engourdie', 'A minha perna está dormente, espere.'),
        x('Il est tout ____ après la sieste.', 'engourdi', 'Ele está todo mole depois da soneca.'),
      ],
      explanation: {
        lead: 'O que resolve: **se dégourdir les jambes**, que você já conhece.',
        blocks: [
          block('Formigas', 'A sensação que vem depois.', [
            ["j'ai des **fourmis** dans les jambes", 'estou com formigamento nas pernas'],
          ]),
        ],
      },
    }),
    s('expédition', 'noun', {
      definition: "voyage difficile et organisé ; aussi, envoi d'un colis",
      definitionPt: 'viagem difícil e organizada; também, envio de um pacote',
      translationPt: 'expedição, envio', english: 'expedition', gender: 'f', topics: ['transport'],
      examples: [
        x('Une ____ pour acheter du pain, vraiment ?', 'expédition', 'Uma expedição para comprar pão, sério?'),
        x("L'____ du colis prend trois jours.", 'expédition', 'O envio do pacote leva três dias.'),
        x('Deux ____ attendent le beau temps.', 'expéditions', 'Duas expedições esperam o tempo bom.'),
      ],
      explanation: {
        lead: 'Para encomenda: **expédier un colis**. **Expéditeur**: remetente.',
        blocks: [
          block('No envelope', 'Atrás.', [
            ["l'**expéditeur**", 'o remetente'],
          ]),
        ],
      },
    }),
    s('ascension', 'noun', {
      definition: 'fait de monter au sommet',
      definitionPt: 'ato de subir ao cume',
      translationPt: 'escalada, ascensão', english: 'climb', gender: 'f', topics: ['sports', 'actions'],
      examples: [
        x('La première ____ date de 1786.', 'ascension', 'A primeira escalada é de 1786.'),
        x("L'____ dure deux jours, la photo, une seconde.", 'ascension', 'A escalada dura dois dias, a foto, um segundo.'),
        x('Ses ____ tiennent dans un cahier.', 'ascensions', 'As escaladas dele cabem num caderno.'),
      ],
      explanation: {
        lead: "Com maiúscula é feriado, sempre numa quinta: **le pont de l'Ascension**!",
        blocks: [
          block('Feriado', 'Quatro dias de folga.', [
            ['faire le **pont**', 'emendar o feriado'],
          ]),
        ],
      },
    }),
    s('exploit', 'noun', {
      definition: 'action extraordinaire',
      definitionPt: 'ação extraordinária',
      translationPt: 'façanha, proeza', english: 'feat', gender: 'm', topics: ['sports', 'actions'],
      examples: [
        x('Se lever à deux heures, quel ____ !', 'exploit', 'Levantar às duas da manhã, que façanha!'),
        x("L'____ a fait la une.", 'exploit', 'A façanha foi manchete.', 'pc'),
        x('Il raconte ses ____ au fromage.', 'exploits', 'Ele conta as suas proezas na hora do queijo.'),
      ],
      explanation: {
        lead: 'Falso amigo: explorar é **exploiter** (gente) ou **explorer** (lugar). **Un exploit** é só elogio.',
        blocks: [
          block('Lugar', 'Com mapa.', [
            ['**explorer** une grotte', 'explorar uma caverna'],
          ]),
        ],
      },
    }),
    s('survie', 'noun', {
      definition: 'fait de rester en vie malgré le danger',
      definitionPt: 'fato de continuar vivo apesar do perigo',
      translationPt: 'sobrevivência', english: 'survival', gender: 'f', topics: ['health'],
      examples: [
        x('Un stage de ____ sans téléphone.', 'survie', 'Um curso de sobrevivência sem celular.'),
        x('Pour ta ____, garde ce chocolat.', 'survie', 'Para a sua sobrevivência, guarde este chocolate.', 'i'),
        x('Leur ____ tient du miracle.', 'survie', 'A sobrevivência deles é um milagre.'),
      ],
      explanation: {
        lead: '**Sur** + **vie**. O verbo: **survivre**.',
        blocks: [
          block('A canção', 'Karaokê francês.', [
            ['je **survivrai**', 'eu vou sobreviver'],
          ]),
        ],
      },
    }),
    s('conquérir', 'verb', {
      definition: 'prendre par la force ou gagner par le charme',
      definitionPt: 'tomar pela força ou ganhar pelo charme',
      translationPt: 'conquistar', english: 'to conquer', topics: ['actions', 'feelings'],
      examples: [
        x('Elle a ____ le sommet et le guide.', 'conquis', 'Ela conquistou o cume e o guia.', 'pc'),
        x('Il ____ les cœurs avec sa soupe.', 'conquiert', 'Ele conquista corações com a sopa.'),
        x('On ne va pas ____ la montagne en un jour.', 'conquérir', 'Não vamos conquistar a montanha num dia.', 'inf'),
      ],
      explanation: {
        lead: '**Je conquiers**, **nous conquérons**, **conquis**. Irmão de **acquérir**.',
        blocks: [
          block('Terreno conhecido', 'Expressão.', [
            ['en terrain **conquis**', 'como se fosse dono do lugar'],
          ]),
        ],
      },
    }),
    s('baudrier', 'noun', {
      definition: 'ceinture spéciale pour grimper',
      definitionPt: 'cinto especial para escalar',
      translationPt: 'cadeirinha de escalada', english: 'harness', gender: 'm', topics: ['sports'],
      examples: [
        x('Serre ton ____, encore un peu.', 'baudrier', 'Aperte a cadeirinha, mais um pouco.', 'i'),
        x('Le ____ fait marcher comme un cow-boy.', 'baudrier', 'A cadeirinha faz a gente andar como um caubói.'),
        x('Il range les ____ par taille.', 'baudriers', 'Ele guarda as cadeirinhas por tamanho.'),
      ],
      explanation: {
        lead: 'Antes era o cinto da espada. O nó mais importante passa por ele.',
        blocks: [
          block('Na corda', 'Não erre este.', [
            ['un **nœud** solide', 'um nó firme'],
          ]),
        ],
      },
    }),
    s('réanimer', 'verb', {
      definition: "faire revenir quelqu'un à la vie",
      definitionPt: 'fazer alguém voltar à vida',
      translationPt: 'reanimar', english: 'to resuscitate', topics: ['actions', 'health'],
      examples: [
        x("On l'a ____ sur la neige.", 'réanimé', 'Ele foi reanimado na neve.', 'pc'),
        x('Ce chocolat ____ les morts !', 'réanime', 'Este chocolate reanima os mortos!'),
        x('Elle sait ____ un cœur et un feu.', 'réanimer', 'Ela sabe reanimar um coração e uma fogueira.', 'inf'),
      ],
      explanation: {
        lead: 'No hospital, **la réa** é a UTI.',
        blocks: [
          block('No hospital', 'Sigla falada.', [
            ['il est en **réa**', 'ele está na UTI'],
          ]),
        ],
      },
    }),
    s('sauveteur', 'noun', {
      definition: 'personne qui sauve des gens en danger',
      definitionPt: 'pessoa que salva gente em perigo',
      translationPt: 'salva-vidas, socorrista', english: 'rescuer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("Le ____ descend de l'hélicoptère.", 'sauveteur', 'O socorrista desce do helicóptero.'),
        x('Une ____ et son chien fouillent la neige.', 'sauveteuse', 'Uma socorrista e o seu cachorro vasculham a neve.'),
        x("Les ____ n'aiment pas être appelés héros.", 'sauveteurs', 'Os socorristas não gostam de ser chamados de heróis.'),
      ],
      explanation: {
        lead: 'O cachorro famoso: **le saint-bernard**, com o barrilzinho no pescoço.',
        blocks: [
          block('Quatro patas', 'Barril incluso.', [
            ['un **saint-bernard**', 'um são-bernardo'],
          ]),
        ],
      },
    }),
    s('bivouac', 'noun', {
      definition: 'camp pour une seule nuit dehors',
      definitionPt: 'acampamento para uma só noite ao ar livre',
      translationPt: 'bivaque', english: 'bivouac', gender: 'm', topics: ['sports'],
      examples: [
        x('Le ____ est à deux mille mètres.', 'bivouac', 'O bivaque fica a dois mil metros.'),
        x('Un ____ sous les étoiles, sans moustiques.', 'bivouac', 'Um bivaque debaixo das estrelas, sem mosquitos.'),
        x('Les ____ sont permis de sept heures à sept heures.', 'bivouacs', 'Bivaques são permitidos das sete às sete.'),
      ],
      explanation: {
        lead: '**Camping** é ficar; **bivouac** é passar a noite e ir embora cedo.',
        blocks: [
          block('No Marrocos também', 'Lembra do deserto?', [
            ['un **bivouac** dans le désert', 'um acampamento no deserto'],
          ]),
        ],
      },
    }),
    s('fatigue', 'noun', {
      definition: "état de quelqu'un qui a besoin de repos",
      definitionPt: 'estado de quem precisa de descanso',
      translationPt: 'cansaço', english: 'tiredness', gender: 'f', topics: ['health'],
      examples: [
        x('La ____ arrive sans frapper.', 'fatigue', 'O cansaço chega sem bater na porta.'),
        x('Je tombe de ____.', 'fatigue', 'Estou caindo de cansaço.'),
        x("Les ____ du voyage s'oublient vite.", 'fatigues', 'Os cansaços da viagem se esquecem rápido.'),
      ],
      explanation: {
        lead: 'Feminino em francês. **Tomber de fatigue**: cair de cansaço, igualzinho.',
        blocks: [
          block('O adjetivo', 'Desde o A1.', [
            ['je suis **fatigué**', 'estou cansado'],
          ]),
        ],
      },
    }),
    s('éboulement', 'noun', {
      definition: 'chute de pierres ou de terre',
      definitionPt: 'queda de pedras ou de terra',
      translationPt: 'deslizamento, desmoronamento', english: 'rockslide', gender: 'm', topics: ['nature'],
      examples: [
        x('Un ____ a coupé la route.', 'éboulement', 'Um deslizamento cortou a estrada.', 'pc'),
        x('Attention aux ____ !', 'éboulements', 'Cuidado com os desmoronamentos!'),
        x("L'____ n'a touché personne, ouf.", 'éboulement', 'O desmoronamento não atingiu ninguém, ufa.', 'pc'),
      ],
      explanation: {
        lead: 'De **boule**: pedras que rolam. De neve é **une avalanche**.',
        blocks: [
          block('De neve', 'A mesma palavra.', [
            ['une **avalanche** de messages', 'uma avalanche de mensagens'],
          ]),
        ],
      },
    }),
    s('congère', 'noun', {
      definition: 'grand tas de neve formé par le vent',
      definitionPt: 'grande monte de neve formado pelo vento',
      translationPt: 'monte de neve', english: 'snowdrift', gender: 'f', topics: ['nature'],
      examples: [
        x('La voiture dort sous une ____.', 'congère', 'O carro dorme debaixo de um monte de neve.'),
        x('Il saute dans la ____ et disparaît.', 'congère', 'Ele pula no monte de neve e some.'),
        x('Des ____ plus hautes que le bus.', 'congères', 'Montes de neve mais altos que o ônibus.'),
      ],
      explanation: {
        lead: 'Feminino, apesar do jeitão. Pá na mão: **une pelle**.',
        blocks: [
          block('A ferramenta', 'Para sair de casa.', [
            ['une **pelle** à neige', 'uma pá de neve'],
          ]),
        ],
      },
    }),
    s('acclimatation', 'noun', {
      definition: "temps pour s'habituer à l'altitude ou au climat",
      definitionPt: 'tempo para se acostumar à altitude ou ao clima',
      translationPt: 'aclimatação', english: 'acclimatization', gender: 'f', topics: ['health', 'time'],
      examples: [
        x("L'____ : deux jours et beaucoup d'eau.", 'acclimatation', 'A aclimatação: dois dias e muita água.'),
        x('Sans ____, la tête explose.', 'acclimatation', 'Sem aclimatação, a cabeça explode.'),
        x("L'____ au froid commence par les pieds.", 'acclimatation', 'A aclimatação ao frio começa pelos pés.'),
      ],
      explanation: {
        lead: "Em Paris, **le Jardin d'Acclimatation** é um parque de diversões.",
        blocks: [
          block('O verbo', 'Mais usado.', [
            ["s'**habituer** au froid", 'acostumar-se com o frio'],
          ]),
        ],
      },
    }),
    s('cime', 'noun', {
      definition: "point le plus haut d'une montagne ou d'un arbre",
      definitionPt: 'ponto mais alto de uma montanha ou árvore',
      translationPt: 'cimo, topo', english: 'peak', gender: 'f', topics: ['nature'],
      antonym: ['base', 'base'],
      examples: [
        x('La ____ disparaît dans les nuages.', 'cime', 'O cimo desaparece nas nuvens.'),
        x('Un oiseau chante à la ____ du sapin.', 'cime', 'Um pássaro canta no topo do pinheiro.'),
        x('Les ____ deviennent roses le soir.', 'cimes', 'Os cimos ficam cor-de-rosa à noite.'),
      ],
      explanation: {
        lead: 'Mais poético que **le sommet**. Perdeu o chapéu que tinha antigamente!',
        blocks: [
          block('O comum', 'Montanha ou reunião de presidentes.', [
            ['le **sommet** du mont Blanc', 'o cume do Mont Blanc'],
          ]),
        ],
      },
    }),
    s('dégager', 'verb', {
      definition: "enlever ce qui gêne ; aussi, s'en aller (familier)",
      definitionPt: 'tirar o que atrapalha; também, ir embora (informal)',
      translationPt: 'desobstruir, cair fora', english: 'to clear', topics: ['actions'],
      examples: [
        x('Il ____ la porte à la pelle.', 'dégage', 'Ele desobstrui a porta com a pá.'),
        x('Le ciel est ____, partons !', 'dégagé', 'O céu está limpo, vamos!'),
        x('Il faut ____ le chemin avant la nuit.', 'dégager', 'É preciso desobstruir o caminho antes da noite.', 'inf'),
      ],
      explanation: {
        lead: '**Dégage !** é bem grosseiro: "cai fora!". **Ciel dégagé** é só céu limpo.',
        blocks: [
          block('Na previsão', 'Boa notícia.', [
            ['ciel **dégagé** demain', 'céu limpo amanhã'],
          ]),
        ],
      },
    }),
    s('grelotter', 'verb', {
      definition: 'trembler de froid',
      definitionPt: 'tremer de frio',
      translationPt: 'tiritar', english: 'to shiver', topics: ['health', 'actions'],
      examples: [
        x('On ____ en attendant le soleil.', 'grelotte', 'A gente treme de frio esperando o sol.'),
        x("J'ai ____ toute la nuit au bivouac.", 'grelotté', 'Tremi de frio a noite toda no bivaque.', 'pc'),
        x('Arrête de ____, voilà mon pull.', 'grelotter', 'Pare de tiritar, aqui está o meu suéter.', 'inf'),
      ],
      explanation: {
        lead: '**Un grelot** é o guizo: você treme tanto que faz barulho.',
        blocks: [
          block('O guizo', 'No trenó.', [
            ['les **grelots** du traîneau', 'os guizos do trenó'],
          ]),
        ],
      },
    }),
    s('périlleux', 'adjective', {
      definition: 'très dangereux',
      definitionPt: 'muito perigoso',
      translationPt: 'arriscado, perigoso', english: 'perilous', topics: ['descriptions'],
      examples: [
        x('Un passage ____ : la glace est fine.', 'périlleux', 'Uma passagem arriscada: o gelo é fino.'),
        x('Une question ____ : tu as aimé ma soupe ?', 'périlleuse', 'Uma pergunta arriscada: você gostou da minha sopa?'),
        x("Des virages ____ jusqu'en bas.", 'périlleux', 'Curvas perigosas até lá embaixo.'),
      ],
      explanation: {
        lead: 'Salto mortal: **un saut périlleux**. O nome: **le péril**.',
        blocks: [
          block('No circo', 'Ou na piscina.', [
            ['un saut **périlleux**', 'um salto mortal'],
          ]),
        ],
      },
    }),
    s('délivrer', 'verb', {
      definition: 'rendre la liberté ; aussi, donner un document officiel',
      definitionPt: 'devolver a liberdade; também, dar um documento oficial',
      translationPt: 'libertar, emitir', english: 'to free, to issue', topics: ['actions'],
      examples: [
        x('On a ____ le mouton coincé.', 'délivré', 'Libertamos a ovelha presa.', 'pc'),
        x('La mairie ____ les permis le jeudi.', 'délivre', 'A prefeitura emite as licenças às quintas.'),
        x('Qui va nous ____ de ce blizzard ?', 'délivrer', 'Quem vai nos livrar desta nevasca?', 'inf'),
      ],
      explanation: {
        lead: 'Falso amigo: entregar pizza é **livrer**. Aqui, ou se liberta, ou se carimba.',
        blocks: [
          block('Pizza', 'Sem o "dé-".', [
            ['on **livre** à domicile', 'entregamos em domicílio'],
          ]),
        ],
      },
    }),
    s('hisser', 'verb', {
      definition: 'faire monter avec effort ou avec une corde',
      definitionPt: 'fazer subir com esforço ou com uma corda',
      translationPt: 'içar', english: 'to hoist', topics: ['actions'],
      examples: [
        x('On ____ les sacs avec la corde.', 'hisse', 'A gente iça as mochilas com a corda.'),
        x("Il m'a ____ sur le rocher.", 'hissé', 'Ele me puxou para cima da rocha.', 'pc'),
        x('Il faut ____ le drapeau au refuge.', 'hisser', 'É preciso içar a bandeira no refúgio.', 'inf'),
      ],
      explanation: {
        lead: '"H" aspirado. Quem puxa junto grita: **ho ! hisse !**',
        blocks: [
          block('O grito', 'Todos juntos.', [
            ['oh ! **hisse** !', 'força! puxa!'],
          ]),
        ],
      },
    }),
    s('coincer', 'verb', {
      definition: 'bloquer dans un espace étroit',
      definitionPt: 'prender num espaço estreito',
      translationPt: 'emperrar, prender', english: 'to jam', topics: ['actions'],
      examples: [
        x('La corde se ____ dans la fente.', 'coince', 'A corda se prende na fenda.'),
        x('Je suis ____ entre deux skis !', 'coincé', 'Estou preso entre dois esquis!'),
        x('Tu vas te ____ le doigt.', 'coincer', 'Você vai prender o dedo.', 'inf'),
      ],
      explanation: {
        lead: 'Pessoa **coincée** é travada, sem jeito para dançar.',
        blocks: [
          block('Pessoa travada', 'Dois passos para a direita...', [
            ['il est un peu **coincé**', 'ele é meio travado'],
          ]),
        ],
      },
    }),
    s('accidentel', 'adjective', {
      definition: 'qui arrive par hasard',
      definitionPt: 'que acontece por acaso',
      translationPt: 'acidental', english: 'accidental', topics: ['descriptions'],
      antonym: ['volontaire', 'proposital'],
      examples: [
        x('Une découverte ____ : la sieste au soleil.', 'accidentelle', 'Uma descoberta acidental: a soneca ao sol.'),
        x('Un feu ____, dit le cuisinier.', 'accidentel', 'Um fogo acidental, diz o cozinheiro.'),
        x('Des rencontres ____ au sommet.', 'accidentelles', 'Encontros acidentais no cume.'),
      ],
      explanation: {
        lead: 'Feminino **-elle**. De propósito é **exprès**.',
        blocks: [
          block('De propósito', 'A pergunta da mãe.', [
            ["tu l'as fait **exprès** ?", 'você fez de propósito?'],
          ]),
        ],
      },
    }),
    s('fatal', 'adjective', {
      definition: 'qui cause la mort ou la fin ; aussi, qui devait arriver',
      definitionPt: 'que causa a morte ou o fim; também, que tinha de acontecer',
      translationPt: 'fatal, inevitável', english: 'fatal', topics: ['descriptions'],
      examples: [
        x('Une erreur ____ : oublier les gants.', 'fatale', 'Um erro fatal: esquecer as luvas.'),
        x("C'était ____, la chaussette a gelé.", 'fatal', 'Era inevitável, a meia congelou.', 'pc'),
        x('Des coups ____ au moral.', 'fatals', 'Golpes fatais no ânimo.'),
      ],
      explanation: {
        lead: 'Outra exceção: o plural é **fatals**, sem "-aux", como **bancals**.',
        blocks: [
          block('Exceções', 'Aprenda em trio.', [
            ['fat**als**, banc**als**, nav**als**', 'fatais, bambos, navais'],
          ]),
        ],
      },
    }),
    s('foulure', 'noun', {
      definition: 'petite entorse douloureuse',
      definitionPt: 'torção leve e dolorida',
      translationPt: 'torção leve', english: 'sprain', gender: 'f', topics: ['health'],
      examples: [
        x('Juste une ____, rien de cassé.', 'foulure', 'Só uma torção leve, nada quebrado.'),
        x('Une ____ au poignet, adieu le piolet.', 'foulure', 'Uma torção no pulso, adeus, piolet.'),
        x('Les ____ guérissent avec de la glace.', 'foulures', 'Torções se curam com gelo.'),
      ],
      explanation: {
        lead: 'Mais grave é **une entorse**. O verbo: **se fouler la cheville**.',
        blocks: [
          block('Preguiçoso', 'Quem não se esforça.', [
            ["il ne s'est pas **foulé** !", 'ele nem se esforçou!'],
          ]),
        ],
      },
    }),
    s('ronfler', 'verb', {
      definition: 'faire du bruit en dormant',
      definitionPt: 'fazer barulho dormindo',
      translationPt: 'roncar', english: 'to snore', topics: ['home', 'health'],
      examples: [
        x('Maurice ____, les murs tremblent.', 'ronfle', 'Maurice ronca, as paredes tremem.'),
        x('Tu as ____ comme un tracteur.', 'ronflé', 'Você roncou feito um trator.', 'pc'),
        x('Je ne vais pas ____, promis.', 'ronfler', 'Não vou roncar, prometo.', 'inf'),
      ],
      explanation: {
        lead: 'Barriga com fome não **ronfle**: ela **gargouille**, gorgoleja.',
        blocks: [
          block('Barriga', 'Hora do almoço.', [
            ['mon ventre **gargouille**', 'a minha barriga está roncando'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Faire boule de neige', {
      definition: 'devenir de plus en plus grand',
      definitionPt: 'Uma mentirinha, depois outra para cobrir a primeira...',
      translationPt: 'virar uma bola de neve', english: 'To snowball', topics: ['actions'],
      example: { text: 'Attention, ce petit problème va faire ____ de neige.', answer: 'boule', wrong: ['boules', 'poule', 'bouche'], pt: 'Cuidado, este probleminha vai virar uma bola de neve.' },
      explanation: {
        lead: 'Igual a nós, que quase não temos neve!',
        blocks: [
          block('A briga boa', 'No inverno.', [
            ['une bataille de **boules** de neige', 'uma guerra de bolas de neve'],
          ]),
        ],
      },
    }),
    p("Mettre sa vie entre les mains de quelqu'un", {
      definition: 'faire totalement confiance à une personne',
      definitionPt: 'Ele segura a corda. Do outro lado, está você.',
      translationPt: 'pôr a vida nas mãos de alguém', english: "To put one's life in someone's hands", topics: ['people'],
      example: { text: "Encorder, c'est mettre sa vie entre les ____ d'un ami.", answer: 'mains', wrong: ['main', 'matins', 'pains'], pt: 'Prender-se na corda é pôr a vida nas mãos de um amigo.' },
      explanation: {
        lead: 'Escolha bem o amigo. E o nó.',
        blocks: [
          block('Nas mãos', 'Com cuidado.', [
            ['entre de bonnes **mains**', 'em boas mãos'],
          ]),
        ],
      },
    }),
    p('Être au bord du gouffre', {
      definition: 'être très près de la catastrophe',
      definitionPt: 'Mais um passo, e não há volta.',
      translationPt: 'estar à beira do abismo', english: 'To be on the brink', topics: ['feelings'],
      example: { text: 'Le refuge est au bord du ____, financièrement.', answer: 'gouffre', wrong: ['gouffres', 'golfe', 'coffre'], pt: 'O refúgio está à beira do abismo, financeiramente.' },
      explanation: {
        lead: 'Abismo de pedra ou de dívidas: a borda é a mesma.',
        blocks: [
          block('Poço sem fundo', 'Gasta dinheiro sem parar.', [
            ['ce chalet est un **gouffre**', 'este chalé é um sorvedouro de dinheiro'],
          ]),
        ],
      },
    }),
    p('Faire marche arrière', {
      definition: 'revenir sur ses pas ou sur une décision',
      definitionPt: 'O céu escurece. Gaspard olha, pensa e se vira.',
      translationPt: 'voltar atrás', english: 'To backtrack', topics: ['actions'],
      example: { text: 'Un bon guide sait quand faire ____ arrière.', answer: 'marche', wrong: ['marches', 'marché', 'manche'], pt: 'Um bom guia sabe quando voltar atrás.' },
      explanation: {
        lead: 'No carro, é a marcha a ré: **la marche arrière**.',
        blocks: [
          block('No carro', 'Olhe pelo espelho.', [
            ['passer la **marche** arrière', 'engatar a ré'],
          ]),
        ],
      },
    }),
    p('Se remettre en selle', {
      definition: 'recommencer après un échec',
      definitionPt: 'Caiu, limpou a neve, riu e pegou os bastões de novo.',
      translationPt: 'dar a volta por cima', english: 'To get back in the saddle', topics: ['actions', 'feelings'],
      example: { text: 'Après sa chute, elle a vite su se remettre en ____.', answer: 'selle', wrong: ['selles', 'sel', 'salle'], pt: 'Depois da queda, ela logo soube dar a volta por cima.' },
      explanation: {
        lead: '**La selle**: a sela do cavalo ou o selim da bicicleta.',
        blocks: [
          block('Selim', 'Depois de cem quilômetros...', [
            ['la **selle** du vélo', 'o selim da bicicleta'],
          ]),
        ],
      },
    }),
    p('Toucher le fond', {
      definition: 'être dans la pire situation possible',
      definitionPt: 'Sem dinheiro, sem meias secas, sem café.',
      translationPt: 'chegar ao fundo do poço', english: 'To hit rock bottom', topics: ['feelings'],
      example: { text: 'Il a dû toucher le ____ pour changer de vie.', answer: 'fond', wrong: ['fonds', 'front', 'font'], pt: 'Ele teve de chegar ao fundo do poço para mudar de vida.' },
      explanation: {
        lead: 'Nós temos o poço; eles, só o fundo. De lá, só se sobe.',
        blocks: [
          block('No fundo', 'Para concluir.', [
            ['au **fond**, il est gentil', 'no fundo, ele é bonzinho'],
          ]),
        ],
      },
    }),
    p('Être au sommet de sa forme', {
      definition: 'se sentir plus fort que jamais',
      definitionPt: 'Subiu correndo e desceu assobiando.',
      translationPt: 'estar no auge', english: "To be at the top of one's game", topics: ['health'],
      example: { text: 'À soixante-dix ans, Gaspard semble être au ____ de sa forme.', answer: 'sommet', wrong: ['sommets', 'somme', 'sommeil'], pt: 'Aos setenta anos, Gaspard parece estar no auge.' },
      explanation: {
        lead: 'Forma aqui é a física. **En pleine forme** também serve.',
        blocks: [
          block('Mais simples', 'A resposta de sempre.', [
            ['je suis en pleine **forme** !', 'estou ótimo!'],
          ]),
        ],
      },
    }),
    p("Ne tenir qu'à un fil", {
      definition: 'pouvoir finir à tout moment',
      definitionPt: 'Uma corda velha, um nó duvidoso, um silêncio.',
      translationPt: 'estar por um fio', english: 'To hang by a thread', topics: ['descriptions'],
      example: { text: "Là-haut, la vie peut ne tenir qu'à un ____.", answer: 'fil', wrong: ['fils', 'file', 'cil'], pt: 'Lá em cima, a vida pode estar por um fio.' },
      explanation: {
        lead: '**Un fil** é um fio; **un fils**, um filho. Só o "s" se ouve no filho!',
        blocks: [
          block('Fio ou filho', '"Fil" e "fiss".', [
            ['mon **fils** a perdu le **fil**', 'meu filho perdeu o fio da meada'],
          ]),
        ],
      },
    }),
    p('Soulever des montagnes', {
      definition: 'réussir des choses impossibles grâce à sa volonté',
      definitionPt: 'Todos diziam que não. Ela foi lá e fez.',
      translationPt: 'mover montanhas', english: 'To move mountains', topics: ['feelings', 'actions'],
      example: { text: 'Avec du chocolat, je peux soulever des ____.', answer: 'montagnes', wrong: ['montagne', 'montages', 'campagnes'], pt: 'Com chocolate, eu consigo mover montanhas.' },
      explanation: {
        lead: 'A fé move montanhas: **la foi soulève des montagnes**.',
        blocks: [
          block('O sujeito da frase', 'Fé, fígado e vez soam igual!', [
            ['la **foi**, le **foie**, une **fois**', 'a fé, o fígado, uma vez'],
          ]),
        ],
      },
    }),
    p('Prendre de la hauteur', {
      definition: 'regarder les choses avec plus de recul',
      definitionPt: 'Você está nervoso. Respire e olhe de longe.',
      translationPt: 'ver as coisas de cima', english: 'To take a step back', topics: ['communication'],
      example: { text: 'Avant de répondre, essaie de prendre de la ____.', answer: 'hauteur', wrong: ['hauteurs', 'auteur', 'odeur'], pt: 'Antes de responder, tente ver as coisas de cima.' },
      explanation: {
        lead: '**Hauteur** com "h" aspirado; **auteur**, autor, tem o mesmo som.',
        blocks: [
          block('À altura', 'Do desafio.', [
            ['être à la **hauteur**', 'estar à altura'],
          ]),
        ],
      },
    }),
    p('Être sur la corde raide', {
      definition: 'être dans une situation difficile et dangereuse',
      definitionPt: 'Um passo em falso, e perde o emprego.',
      translationPt: 'estar na corda bamba', english: 'To walk a tightrope', topics: ['feelings'],
      example: { text: 'Sans météo fiable, le guide est sur la ____ raide.', answer: 'corde', wrong: ['cordes', 'code', 'carte'], pt: 'Sem previsão confiável, o guia fica na corda bamba.' },
      explanation: {
        lead: 'A deles está esticada (**raide**); a nossa, bamba. O tombo é igual.',
        blocks: [
          block('O artista', 'Do circo.', [
            ['un **funambule**', 'um equilibrista'],
          ]),
        ],
      },
    }),
    p('Se tirer une balle dans le pied', {
      definition: 'se faire du tort à soi-même',
      definitionPt: 'Ele criticou o chefe no grupo onde estava o chefe.',
      translationPt: 'dar um tiro no pé', english: 'To shoot oneself in the foot', topics: ['actions'],
      example: { text: "Partir sans eau, c'est se tirer une ____ dans le pied.", answer: 'balle', wrong: ['balles', 'salle', 'bulle'], pt: 'Sair sem água é dar um tiro no próprio pé.' },
      explanation: {
        lead: 'Igual a nós. A bota de montanha não protege disso.',
        blocks: [
          block('Bola', 'A outra, de tênis.', [
            ['une **balle** de tennis', 'uma bola de tênis'],
          ]),
        ],
      },
    }),
    p('En voir de toutes les couleurs', {
      definition: 'vivre beaucoup de moments difficiles',
      definitionPt: 'Neve, vento, avalanche e uma cabra furiosa, num só dia.',
      translationPt: 'passar por poucas e boas', english: 'To go through a lot', topics: ['feelings'],
      example: { text: 'Un guide doit en voir de toutes les ____.', answer: 'couleurs', wrong: ['couleur', 'douleurs', 'coulisses'], pt: 'Um guia tem de passar por poucas e boas.' },
      explanation: {
        lead: 'A de Estrasburgo era fazer os outros passarem. Aqui, a vítima é você.',
        blocks: [
          block('Verde de medo', 'Cores do rosto.', [
            ['être **vert** de peur', 'estar branco de medo'],
          ]),
        ],
      },
    }),
    p("Un pas après l'autre", {
      definition: "lentement, sans vouloir tout faire d'un coup",
      definitionPt: 'O cume está longe. Olhe só para a sua bota.',
      translationPt: 'um passo de cada vez', english: 'One step at a time', topics: ['actions', 'time'],
      example: { text: "On y arrive un ____ après l'autre, comme en français.", answer: 'pas', wrong: ['pot', 'bras', 'peu'], pt: 'A gente chega lá um passo de cada vez, como no francês.' },
      explanation: {
        lead: 'O lema de Gaspard, de quem sobe e de quem estuda.',
        blocks: [
          block('Passo e não', 'A mesma palavra!', [
            ['je ne fais **pas** un **pas**', 'não dou um passo'],
          ]),
        ],
      },
    }),
    p('Rentrer bredouille', {
      definition: 'revenir sans avoir rien obtenu',
      definitionPt: 'Três dias, muito vento e nenhum cume.',
      translationPt: 'voltar de mãos vazias', english: 'To come home empty-handed', topics: ['actions'],
      example: { text: 'Mieux vaut rentrer ____ que ne pas rentrer.', answer: 'bredouille', wrong: ['brouille', 'débrouille', 'grenouille'], pt: 'É melhor voltar de mãos vazias do que não voltar.' },
      explanation: {
        lead: 'Palavra de caçador e pescador. Aqui, vale também para o cume.',
        blocks: [
          block('De mãos cheias', 'O oposto.', [
            ['les mains **pleines**', 'as mãos cheias'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('chamonix-refuge', 'Une nuit au refuge', {
      cefr: 'B2',
      summaryPt: 'No refúgio: dois lugares, onze pessoas e um campeão de ronco',
      topics: ['sports', 'people'],
      dialogue: {
        scene: 'À deux mille mètres, un refuge plein. La gardienne te cherche une place.',
        scenePt: 'A dois mil metros, um refúgio lotado. A zeladora procura um lugar para você.',
        partner: { name: 'Solène, gardienne du refuge', icon: '🏔️' },
        turns: [
          { speaker: 'them', text: 'Entre, vite ! Ferme la porte, le vent veut dîner aussi.', pt: 'Entre, rápido! Feche a porta, o vento também quer jantar.' },
          { speaker: 'you', text: 'On ____ en attendant le soleil. Il reste une place ?', answer: 'grelotte', wrong: ['grelottent', 'grelotter', 'grelottons'], pt: 'A gente treme de frio esperando o sol. Ainda tem lugar?' },
          { speaker: 'them', text: "Le soleil ? C'est dans dix heures. J'ai deux places et onze personnes.", pt: 'O sol? Só daqui a dez horas. Tenho dois lugares e onze pessoas.' },
          { speaker: 'you', text: 'Je peux dormir assis, ou dans la soupe.', pt: 'Posso dormir sentado, ou dentro da sopa.', wrong: ['Je peut dormir assis, ou dans la soupe.', 'Je peux dormir assis, où dans la soupe.', 'Je peux dors assis, ou dans la soupe.'] },
          { speaker: 'them', text: "Ha ha ! D'abord, tu la manges. Enlève tes chaussures.", pt: 'Ha, ha! Primeiro, você toma a sopa. Tire os sapatos.' },
          { speaker: 'you', text: "J'ai les doigts ____. Je n'y arrive pas !", answer: 'engourdis', wrong: ['engourdi', 'engourdie', 'énorme'], pt: 'Estou com os dedos dormentes. Não consigo!' },
          { speaker: 'them', text: "Donne, je t'aide. Oh ! Tes chaussettes...", pt: 'Dê aqui, eu ajudo. Oh! As suas meias...' },
          { speaker: 'you', text: "Ne regarde pas ! C'est la mode au Brésil.", pt: 'Não olhe! É a moda no Brasil.', wrong: ["Ne regardes pas ! C'est la mode au Brésil.", "Ne regarde pas ! C'est la mode en Brésil.", "Regarde ne pas ! C'est la mode au Brésil."] },
          { speaker: 'them', text: "Une chaussette de chaque couleur ? J'adore.", pt: 'Uma meia de cada cor? Adorei.' },
          { speaker: 'you', text: "Mon ____ pèse plus que moi. J'ai apporté du fromage pour tous.", answer: 'sac à dos', wrong: ['sacs à dos', 'salaison', 'sac'], pt: 'A minha mochila pesa mais que eu. Trouxe queijo para todos.' },
          { speaker: 'them', text: 'Du fromage ! Les gars, faites-lui une place !', pt: 'Queijo! Pessoal, abram um lugar!' },
          { speaker: 'you', text: 'Qui est le monsieur qui dort déjà ?', pt: 'Quem é o senhor que já está dormindo?', wrong: ['Qui est le monsieur que dort déjà ?', 'Quel est le monsieur qui dorme déjà ?', 'Qui est le monsieur qui dormir déjà ?'] },
          { speaker: 'them', text: 'Maurice. Champion de France de ronflement. Tiens, du coton.', pt: 'Maurice. Campeão francês de ronco. Tome, algodão.' },
          { speaker: 'you', text: 'Pour ta ____, garde ce chocolat. Merci pour le coton !', answer: 'survie', wrong: ['survies', 'surdité', 'surprise'], pt: 'Para a sua sobrevivência, guarde este chocolate. Obrigado pelo algodão!' },
          { speaker: 'them', text: "Non, le chocolat, c'est pour toi ! On se lève à deux heures.", pt: 'Não, o chocolate é para você! A gente acorda às duas.' },
          { speaker: 'you', text: 'Du matin ?! Une ____ pour acheter du pain, vraiment ?', answer: 'expédition', wrong: ['expéditions', 'exposition', 'exploitation'], pt: 'Da manhã?! Uma expedição para comprar pão, sério?' },
          { speaker: 'them', text: 'Ha ha ! Le pain est ici. Dehors, il y a les étoiles.', pt: 'Ha, ha! O pão está aqui. Lá fora estão as estrelas.' },
          { speaker: 'you', text: "D'accord. Bonne nuit, Solène. Bonne nuit, Maurice.", pt: 'Está bem. Boa noite, Solène. Boa noite, Maurice.', wrong: ["D'accord. Bon nuit, Solène. Bon nuit, Maurice.", "D'accord. Bonsoir nuit, Solène. Bonne nuit, Maurice.", "D'accord. Bonne la nuit, Solène. Bonne nuit, Maurice."] },
          { speaker: 'them', text: 'Il dit que non. Il dit toujours ça.', pt: 'Ele diz que não. Sempre diz isso.' },
          { speaker: 'you', text: 'Je ne vais pas ____, promis. Lui, je ne sais pas.', answer: 'ronfler', wrong: ['ronfle', 'ronflons', 'ronflez'], pt: 'Não vou roncar, prometo. Ele, eu não sei.' },
          { speaker: 'them', text: "Rrrron... Il t'a répondu. C'est un honneur.", pt: 'Rrrron... Ele respondeu. É uma honra.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Gaspard dit qu'il faut savoir renoncer. Toi, tu as du mal à abandonner un but.",
      scenePt: 'Gaspard diz que é preciso saber desistir. Você tem dificuldade de abandonar uma meta.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Regarde mon carnet. Quatre-vingt-dix sommets. Et dix pages rouges.', pt: 'Olhe a minha caderneta. Noventa cumes. E dez páginas vermelhas.' },
        { speaker: 'you', text: 'Les rouges, ce sont les échecs ?', pt: 'As vermelhas são os fracassos?', wrong: ["Les rouges, c'est sont les échecs ?", 'Les rouges, ce sont les échec ?', 'Les rouges, ces ont les échecs ?'] },
        { speaker: 'them', text: 'Ce sont mes meilleures décisions. Je suis encore là.', pt: 'São as minhas melhores decisões. Ainda estou aqui.' },
        { speaker: 'you', text: 'Un bon guide sait quand faire ____ arrière.', answer: 'marche', wrong: ['marches', 'marché', 'manche'], pt: 'Um bom guia sabe quando voltar atrás.' },
        { speaker: 'them', text: "Oui. Et toi, tu l'aurais fait à cent mètres du but ?", pt: 'Sim. E você, teria feito isso a cem metros da meta?' },
        { speaker: 'you', text: "Honnêtement ? J'aurais continué.", pt: 'Sinceramente? Eu teria continuado.', wrong: ["Honnête ? J'aurais continué.", "Honnêtement ? J'aurai continuer.", 'Honnêtement ? Je serais continué.'] },
        { speaker: 'them', text: 'Comme moi à vingt ans. Trois doigts gelés.', pt: 'Como eu aos vinte anos. Três dedos congelados.' },
        { speaker: 'you', text: "C'est ____ de partir si tard. Tu vois, j'apprends.", answer: 'imprudent', wrong: ['imprudente', 'imprudents', 'impatient'], pt: 'É imprudente sair tão tarde. Está vendo, eu aprendo.' },
        { speaker: 'them', text: 'Et si le ciel est noir, mais que tu as payé très cher ?', pt: 'E se o céu estiver preto, mas você tiver pagado muito caro?' },
        { speaker: 'you', text: 'Attention aux ____ ! Je redescends en courant !', answer: 'éboulements', wrong: ['éboulement', 'mouvements', 'équipements'], pt: 'Cuidado com os desmoronamentos! Eu desço correndo!' },
        { speaker: 'them', text: 'Sans courir ! Tu vois, tu as compris.', pt: 'Sem correr! Está vendo, você entendeu.' },
        { speaker: 'you', text: 'Oui, mais en français, je ne veux pas renoncer.', pt: 'Sim, mas em francês eu não quero desistir.', wrong: ['Oui, mais en français, je ne veux pas renoncé.', 'Oui, mais dans français, je ne veux pas renoncer.', 'Oui, mais en français, je ne veut pas renoncer.'] },
        { speaker: 'them', text: "Là, c'est différent. Le verbe ne tue personne.", pt: 'Aí é diferente. O verbo não mata ninguém.' },
        { speaker: 'you', text: 'On ne va pas ____ la montagne en un jour. Alors, un peu chaque matin.', answer: 'conquérir', wrong: ['conquièrent', 'conquiert', 'conquis'], pt: 'Não vamos conquistar a montanha num dia. Então, um pouco toda manhã.' },
        { speaker: 'them', text: "Voilà. On s'arrête, on boit, on repart.", pt: 'Isso. A gente para, bebe e segue.' },
        { speaker: 'you', text: "On y arrive un ____ après l'autre, comme en français.", answer: 'pas', wrong: ['pot', 'bras', 'peu'], pt: 'A gente chega lá um passo de cada vez, como no francês.' },
        { speaker: 'them', text: "Belle phrase ! C'est la mienne, d'ailleurs.", pt: 'Bela frase! É minha, aliás.' },
        { speaker: 'you', text: 'Il raconte ses ____ au fromage. Et toi, tu racontes tes demi-tours !', answer: 'exploits', wrong: ['exploit', 'explosions', 'experts'], pt: 'Ele conta as suas proezas na hora do queijo. E você conta as suas meias-voltas!' },
        { speaker: 'them', text: "J'en ai dix. Le dernier, c'était pour un café.", pt: 'Tenho dez. A última foi por causa de um café.' },
        { speaker: 'you', text: 'Je tombe de ____. Un café, bonne idée !', answer: 'fatigue', wrong: ['fatigues', 'famille', 'farine'], pt: 'Estou caindo de cansaço. Um café, boa ideia!' },
        { speaker: 'them', text: 'Les exploits font des photos. Les demi-tours font des grands-pères.', pt: 'Façanhas rendem fotos. Meias-voltas rendem avôs.' },
      ],
    },
    {
      scene: "Une cordée de touristes veut partir malgré l'orage. Tu aides Gaspard à les convaincre d'attendre.",
      scenePt: 'Uma cordada de turistas quer partir apesar da tempestade. Você ajuda Gaspard a convencê-los a esperar.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Ils sont six, en baskets. Ils veulent monter maintenant.', pt: 'São seis, de tênis. Querem subir agora.' },
        { speaker: 'you', text: 'En baskets ?! Deux ____ se rejoignent ici. Ils savent ça ?', answer: 'glaciers', wrong: ['glacier', 'glacières', 'glaces'], pt: 'De tênis?! Duas geleiras se encontram aqui. Eles sabem disso?' },
        { speaker: 'them', text: 'Ils ont vu une vidéo. Elle durait trente secondes.', pt: 'Eles viram um vídeo. Durava trinta segundos.' },
        { speaker: 'you', text: 'Bonjour ! Vous avez regardé le ciel ?', pt: 'Bom dia! Vocês olharam o céu?', wrong: ['Bonjour ! Vous avez regarder le ciel ?', 'Bonjour ! Vous êtes regardé le ciel ?', 'Bonjour ! Vous avez regardé la ciel ?'] },
        { speaker: 'them', text: 'Ils disent : « Quel ciel ? On ne voit rien. »', pt: 'Eles dizem: "Que céu? Não dá para ver nada."' },
        { speaker: 'you', text: 'Justement ! Le ____ efface nos traces.', answer: 'blizzard', wrong: ['blizzards', 'blessure', 'lézard'], pt: 'Pois é! A nevasca apaga as nossas pegadas.' },
        { speaker: 'them', text: "Le grand répond qu'il a un téléphone.", pt: 'O alto responde que tem celular.' },
        { speaker: 'you', text: 'Et là-haut, il y a du réseau ?', pt: 'E lá em cima tem sinal?', wrong: ['Et là-haut, il a y du réseau ?', 'Et là-haut, il y a de réseau ?', 'Et là-haut, il y a du réseaux ?'] },
        { speaker: 'them', text: 'Aucun. Il devient pâle. Continue, ça marche !', pt: 'Nenhum. Ele está ficando pálido. Continue, está funcionando!' },
        { speaker: 'you', text: "Courageux, mais pas ____. C'est ma devise.", answer: 'téméraire', wrong: ['téméraires', 'température', 'terre'], pt: 'Corajoso, mas não maluco. É o meu lema.' },
        { speaker: 'them', text: "Une dame demande ce qu'ils risquent, exactement.", pt: 'Uma senhora pergunta o que eles arriscam, exatamente.' },
        { speaker: 'you', text: "Sans gants, c'est la ____ assurée. Et des baskets fichues !", answer: 'gelure', wrong: ['gelures', 'genre', 'geôlier'], pt: 'Sem luvas, é queimadura de frio na certa. E tênis estragados!' },
        { speaker: 'them', text: 'Elle regarde ses chaussures. Toutes neuves, roses.', pt: 'Ela está olhando os tênis. Novinhos, cor-de-rosa.' },
        { speaker: 'you', text: 'Demain, le ciel sera dégagé. On vous prête tout.', pt: 'Amanhã o céu vai estar limpo. A gente empresta tudo.', wrong: ['Demain, le ciel seras dégagé. On vous prête tout.', 'Demain, le ciel sera dégagé. On prête vous tout.', 'Demain, le ciel est sera dégagé. On vous prêtes tout.'] },
        { speaker: 'them', text: "Et aujourd'hui ? Le grand veut son sommet !", pt: 'E hoje? O alto quer o cume dele!' },
        { speaker: 'you', text: 'Mieux vaut rentrer ____ que ne pas rentrer.', answer: 'bredouille', wrong: ['brouille', 'débrouille', 'grenouille'], pt: 'É melhor voltar de mãos vazias do que não voltar.' },
        { speaker: 'them', text: "Il réfléchit... Il demande s'il y a de la fondue.", pt: 'Ele está pensando... Perguntou se tem fondue.' },
        { speaker: 'you', text: "Bien sûr ! Avec vue sur l'orage.", pt: 'Claro! Com vista para a tempestade.', wrong: ["Bien sûr ! Avec vue sur l'orages.", "Bien sûre ! Avec vue sous l'orage.", "Bon sûr ! Avec vue sur l'orage."] },
        { speaker: 'them', text: 'Ils enlèvent leurs sacs ! Tu ferais un bon guide.', pt: 'Eles tiraram as mochilas! Você daria um bom guia.' },
        { speaker: 'you', text: 'Vérifie tes ____, puis vérifie encore. Je commence par quoi ?', answer: 'mousquetons', wrong: ['mousqueton', 'mosquées', 'moquettes'], pt: 'Confira os seus mosquetões, depois confira de novo. Por onde eu começo?' },
        { speaker: 'them', text: 'Par la vaisselle. Onzième page rouge : ma préférée.', pt: 'Pela louça. Décima primeira página vermelha: a minha preferida.' },
      ],
    },
  ],
}
