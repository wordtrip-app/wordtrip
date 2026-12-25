import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 11: Belém. The Ver-o-Peso market, the kitchen and the river; animals, work and study, and
// the adjectives that describe food and things.

const s = frenchSense('A1')

export const phase11: Phase = {
  id: 'fr:a1:11',
  number: 11,
  cefr: 'A1',
  city: 'Belém',
  region: 'PA',
  arrival: 'Ver-o-Peso às seis da manhã: peixe, açaí, castanha e muita conversa. Em Belém você pede por quilo, prova de tudo e espera a chuva das três passar.',
  senses: [
    s('couper', 'verb', {
      definition: 'séparer en morceaux avec un couteau',
      definitionPt: 'separar em pedaços com uma faca',
      translationPt: 'cortar', english: 'to cut', topics: ['actions', 'food'],
      examples: [
        x('Je ____ le poisson en morceaux.', 'coupe', 'Eu corto o peixe em pedaços.'),
        x("Il s'est ____ le doigt.", 'coupé', 'Ele cortou o dedo.', 'pc'),
        x('Vous ____ les cheveux aussi ?', 'coupez', 'O senhor corta cabelo também?'),
      ],
      explanation: {
        lead: '**Couper** é "cortar". Não tem nada a ver com "culpar".',
        blocks: [
          block('Cortar o cabelo', 'Quando outro corta para você, diga assim.', [
            ['se faire **couper** les cheveux', 'cortar o cabelo (no salão)'],
          ]),
          block('A luz caiu', 'Queda de energia é um "corte".', [
            ['une **coupure** de courant', 'uma queda de energia'],
          ]),
        ],
      },
    }),
    s('goûter', 'verb', {
      definition: 'manger un peu pour connaître',
      definitionPt: 'comer um pouco para conhecer',
      translationPt: 'provar, experimentar', english: 'to taste', topics: ['food'],
      examples: [
        x('____ ce fruit, il est très sucré.', 'Goûtez', 'Prove esta fruta, é muito doce.', 'i'),
        x('Tu as ____ le tacacá ?', 'goûté', 'Você provou o tacacá?', 'pc'),
        x('Elle ____ la sauce avec une cuillère.', 'goûte', 'Ela prova o molho com uma colher.'),
      ],
      explanation: {
        lead: '**Goûter** é provar comida. Falso amigo: não é "gotejar" nem "gostar".',
        blocks: [
          block('Provar comida ou roupa?', 'Para roupa, o verbo é essayer.', [
            ['**goûter** un plat', 'provar um prato'],
            ['**essayer** une robe', 'experimentar um vestido'],
          ]),
          block('O lanche da tarde', 'O verbo virou nome do lanche das crianças, às quatro.', [
            ['le **goûter**', 'o lanche da tarde'],
          ]),
        ],
      },
    }),
    s('compter', 'verb', {
      definition: "dire les nombres dans l'ordre ; aussi, être important",
      definitionPt: 'dizer os números em ordem; também, ser importante',
      translationPt: 'contar', english: 'to count', topics: ['money'],
      examples: [
        x('Le marchand ____ les poissons.', 'compte', 'O vendedor conta os peixes.'),
        x("Mon fils sait ____ jusqu'à cent.", 'compter', 'Meu filho sabe contar até cem.', 'inf'),
        x('Ce sont les amis qui ____.', 'comptent', 'O que importa são os amigos.'),
      ],
      explanation: {
        lead: '**Compter** é contar números. O "p" é mudo. Contar histórias é raconter.',
        blocks: [
          block('Contar com alguém: sur', 'O francês conta "sobre".', [
            ['je **compte sur** toi', 'eu conto com você'],
          ]),
          block('Conte e conta soam igual', 'Compte e conte têm o mesmo som.', [
            ['un **compte** en banque', 'uma conta no banco'],
            ['un **conte**', 'um conto'],
          ]),
        ],
      },
    }),
    s('commander', 'verb', {
      definition: 'demander un plat au restaurant ou un produit',
      definitionPt: 'pedir um prato no restaurante ou um produto',
      translationPt: 'pedir, encomendar', english: 'to order', topics: ['food', 'money'],
      examples: [
        x('Vous voulez ____ ?', 'commander', 'Vocês querem fazer o pedido?', 'inf'),
        x('Je ____ toujours le même plat.', 'commande', 'Eu sempre peço o mesmo prato.'),
        x("On a ____ deux jus d'açaí.", 'commandé', 'A gente pediu dois sucos de açaí.', 'pc'),
      ],
      explanation: {
        lead: '**Commander** é fazer o pedido, no restaurante ou na internet. Também é "comandar".',
        blocks: [
          block('Pedir e pedir', 'Pedir ajuda ou uma informação é demander.', [
            ['je **commande** une pizza', 'eu peço uma pizza'],
            ["je **demande** de l'aide", 'eu peço ajuda'],
          ]),
          block('O pedido', 'Palavra da tela dos aplicativos.', [
            ['ma **commande**', 'o meu pedido'],
          ]),
        ],
      },
    }),
    s('construire', 'verb', {
      definition: 'faire une maison ou un pont',
      definitionPt: 'fazer uma casa ou uma ponte',
      translationPt: 'construir', english: 'to build', topics: ['actions'],
      antonym: ['détruire', 'destruir'],
      examples: [
        x('Ils ____ une maison en bois.', 'construisent', 'Eles constroem uma casa de madeira.'),
        x('Mon oncle ____ des bateaux.', 'construit', 'Meu tio constrói barcos.'),
        x('On a ____ ce marché il y a un siècle.', 'construit', 'Construíram este mercado há um século.', 'pc'),
      ],
      explanation: {
        lead: '**Construire** é "construir". Segue o modelo de conduire (dirigir).',
        blocks: [
          block('O "s" que aparece no plural', 'E soa "z".', [
            ['il construi**t**', 'ele constrói'],
            ['ils construi**s**ent', 'eles constroem'],
          ]),
        ],
      },
    }),
    s('apprendre', 'verb', {
      definition: "étudier pour savoir ; aussi, montrer à quelqu'un comment faire",
      definitionPt: 'estudar para saber; também, mostrar a alguém como se faz',
      translationPt: 'aprender; ensinar', english: 'to learn; to teach', topics: ['work', 'actions'],
      antonym: ['oublier', 'esquecer'],
      examples: [
        x("J'____ le français tout seul.", 'apprends', 'Eu aprendo francês sozinho.'),
        x("Elle m'____ à nager.", 'apprend', 'Ela me ensina a nadar.'),
        x('Vous avez ____ un mot nouveau ?', 'appris', 'Vocês aprenderam uma palavra nova?', 'pc'),
      ],
      explanation: {
        lead: '**Apprendre** é "aprender" e, com "a alguém", também é "ensinar".',
        blocks: [
          block('Aprender ou ensinar?', 'Procure a pessoa que recebe.', [
            ["j'**apprends** à lire", 'eu aprendo a ler'],
            ["je t'**apprends** à lire", 'eu te ensino a ler'],
          ]),
          block('Muda igual a prendre', 'Está dentro dela.', [
            ['nous **apprenons**', 'nós aprendemos'],
          ]),
        ],
      },
    }),
    s('étudier', 'verb', {
      definition: "lire et travailler pour l'école",
      definitionPt: 'ler e trabalhar para a escola',
      translationPt: 'estudar', english: 'to study', topics: ['work'],
      examples: [
        x('Il ____ les plantes de la forêt.', 'étudie', 'Ele estuda as plantas da floresta.'),
        x('Nous ____ tous les soirs.', 'étudions', 'Nós estudamos todas as noites.'),
        x('Elle a ____ à Belém.', 'étudié', 'Ela estudou em Belém.', 'pc'),
      ],
      explanation: {
        lead: '**Étudier** é "estudar". O **"é"** está no lugar do "es" do português.',
        blocks: [
          block('O "é" que era "es"', 'O mesmo truque de école.', [
            ['**é**tudier', 'estudar'],
            ['**é**cole', 'escola'],
          ]),
          block('Estudar para a prova', 'Revisar a matéria é réviser.', [
            ["je **révise** pour l'examen", 'eu estudo para a prova'],
          ]),
        ],
      },
    }),
    s('expliquer', 'verb', {
      definition: 'faire comprendre avec des mots simples',
      definitionPt: 'fazer entender com palavras simples',
      translationPt: 'explicar', english: 'to explain', topics: ['communication', 'work'],
      examples: [
        x('Vous pouvez ____ encore une fois ?', 'expliquer', 'O senhor pode explicar mais uma vez?', 'inf'),
        x('Le professeur ____ la règle.', 'explique', 'O professor explica a regra.'),
        x("Ils m'ont ____ le chemin.", 'expliqué', 'Eles me explicaram o caminho.', 'pc'),
      ],
      explanation: {
        lead: '**Expliquer** é "explicar". O **"qu"** soa "k", e o "u" não se ouve.',
        blocks: [
          block('A explicação', 'É o nome deste quadro do seu card.', [
            ['une **explication**', 'uma explicação'],
          ]),
          block('Explique para mim', 'Com o tracinho.', [
            ['**explique**-moi', 'me explique'],
          ]),
        ],
      },
    }),
    s('utiliser', 'verb', {
      definition: 'faire quelque chose avec un objet',
      definitionPt: 'fazer algo com um objeto',
      translationPt: 'usar', english: 'to use', topics: ['actions'],
      examples: [
        x("J'____ un couteau bien coupant.", 'utilise', 'Eu uso uma faca bem afiada.'),
        x('On ____ cette plante contre la toux.', 'utilise', 'A gente usa esta planta contra a tosse.'),
        x('Vous ____ encore ce vieux téléphone ?', 'utilisez', 'Vocês ainda usam este telefone velho?'),
      ],
      explanation: {
        lead: '**Utiliser** é "usar". O **"s"** entre vogais soa "z".',
        blocks: [
          block('Usar roupa é porter', '"Uso óculos" e "uso camisa" pedem outro verbo.', [
            ["j'**utilise** un couteau", 'eu uso uma faca'],
            ['je **porte** une chemise', 'eu uso uma camisa'],
          ]),
        ],
      },
    }),
    s('pleuvoir', 'verb', {
      definition: "tomber du ciel, en parlant de l'eau",
      definitionPt: 'cair do céu, falando da água',
      translationPt: 'chover', english: 'to rain', topics: ['nature'],
      examples: [
        x('Il ____ tous les après-midi.', 'pleut', 'Chove todas as tardes.'),
        x('Il a ____ pendant trois heures.', 'plu', 'Choveu durante três horas.', 'pc'),
        x('Il va ____, rentrons !', 'pleuvoir', 'Vai chover, vamos entrar!', 'inf'),
      ],
      explanation: {
        lead: '**Pleuvoir** é "chover". Só existe com "il": il pleut.',
        blocks: [
          block('O "il" que não é ninguém', 'É como o "it" do inglês. O português não usa nada.', [
            ['il **pleut**', 'está chovendo'],
            ['il **neige**', 'está nevando'],
          ]),
          block('Do "ch" ao "pl"', 'O português trocou o som: compare.', [
            ['**pl**uie', 'chuva'],
            ['**pl**ein', 'cheio'],
          ]),
        ],
      },
    }),
    s('cuisiner', 'verb', {
      definition: 'préparer à manger',
      definitionPt: 'preparar comida',
      translationPt: 'cozinhar', english: 'to cook', topics: ['food', 'home'],
      examples: [
        x('Mon père ____ le dimanche.', 'cuisine', 'Meu pai cozinha aos domingos.'),
        x("J'aime ____ avec du lait de coco.", 'cuisiner', 'Eu gosto de cozinhar com leite de coco.', 'inf'),
        x('Elles ont ____ toute la matinée.', 'cuisiné', 'Elas cozinharam a manhã toda.', 'pc'),
      ],
      explanation: {
        lead: '**Cuisiner** é "cozinhar". Vem de **cuisine** (cozinha).',
        blocks: [
          block('Na conversa: faire la cuisine', 'O sentido é o mesmo.', [
            ['je **cuisine** bien', 'eu cozinho bem'],
            ['je fais la **cuisine**', 'eu cozinho'],
          ]),
          block('Quem cozinha', 'A palavra termina em "-ier".', [
            ['un **cuisinier**', 'um cozinheiro'],
          ]),
        ],
      },
    }),
    s('chacun', 'pronoun', {
      definition: 'toutes les personnes, une par une',
      definitionPt: 'todas as pessoas, uma por uma',
      translationPt: 'cada um', english: 'each one', topics: ['people'],
      examples: [
        x('____ prend une assiette.', 'Chacun', 'Cada um pega um prato.', 'p', { wrong: ['Très', 'Où', 'Jamais'] }),
        x('Il y a un fruit pour ____.', 'chacun', 'Tem uma fruta para cada um.', 'p', { wrong: ['très', 'où', 'jamais'] }),
        x('____ de ses filles a un métier.', 'Chacune', 'Cada uma das filhas dela tem uma profissão.', 'p', { wrong: ['Très', 'Où', 'Jamais'] }),
      ],
      explanation: {
        lead: '**Chacun** é "cada um", numa palavra só. O feminino é **chacune**.',
        blocks: [
          block('Chaque ou chacun?', 'Chaque vem com o substantivo; chacun fica sozinho.', [
            ['**chaque** personne', 'cada pessoa'],
            ['**chacun**', 'cada um'],
          ]),
          block('Cada um com seu gosto', 'O ditado francês.', [
            ['**chacun** ses goûts', 'gosto não se discute'],
          ]),
        ],
      },
    }),
    s('environ', 'adverb', {
      definition: 'à peu près, pas de façon exacte',
      definitionPt: 'mais ou menos, não de forma exata',
      translationPt: 'cerca de, mais ou menos', english: 'about, roughly', topics: ['descriptions'],
      antonym: ['exactement', 'exatamente'],
      examples: [
        x('Ce poisson pèse ____ deux kilos.', 'environ', 'Este peixe pesa cerca de dois quilos.', 'p', { wrong: ['personne', 'où', 'jamais'] }),
        x('Il y a ____ cent bateaux au port.', 'environ', 'Tem uns cem barcos no porto.', 'p', { wrong: ['personne', 'très', 'jamais'] }),
        x('On arrive dans dix minutes ____.', 'environ', 'A gente chega em mais ou menos dez minutos.', 'p', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Environ** é "cerca de", para números que não são exatos.',
        blocks: [
          block('Antes ou depois do número', 'Os dois lugares valem.', [
            ['**environ** dix euros', 'uns dez euros', 'ɑ̃viʁɔ̃ diz‿øʁo'],
            ['dix euros **environ**', 'uns dez euros', 'diz‿øʁo ɑ̃viʁɔ̃'],
          ]),
          block('Os arredores', 'No plural, vira outra coisa.', [
            ['les **environs**', 'os arredores'],
          ]),
        ],
      },
    }),
    s('exactement', 'adverb', {
      definition: 'de façon précise, sans erreur',
      definitionPt: 'de forma precisa, sem erro',
      translationPt: 'exatamente', english: 'exactly', topics: ['descriptions'],
      antonym: ['environ', 'cerca de'],
      examples: [
        x("C'est ____ le goût que je cherche.", 'exactement', 'É exatamente o sabor que eu procuro.', 'p', { wrong: ['personne', 'où', 'rien'] }),
        x('Il est ____ midi.', 'exactement', 'É exatamente meio-dia.', 'p', { wrong: ['personne', 'où', 'rien'] }),
        x('Tu as ____ raison !', 'exactement', 'Você tem toda a razão!', 'p', { wrong: ['personne', 'où', 'rien'] }),
      ],
      explanation: {
        lead: '**Exactement** é "exatamente". Sozinha, é uma resposta: "isso mesmo!".',
        blocks: [
          block('Isso mesmo!', 'Para confirmar o que o outro disse.', [
            ['**exactement** !', 'isso mesmo!'],
          ]),
          block('O "-ment" é o nosso "-mente"', 'Funciona em centenas de palavras.', [
            ['exacte**ment**', 'exatamente'],
            ['rapide**ment**', 'rapidamente'],
          ]),
        ],
      },
    }),
    s('oiseau', 'noun', {
      definition: 'animal qui a des plumes et des ailes',
      definitionPt: 'animal que tem penas e asas',
      translationPt: 'pássaro', english: 'bird', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ vole au-dessus du port.', 'oiseau', 'Um pássaro voa sobre o porto.'),
        x('Les ____ mangent les restes de poisson.', 'oiseaux', 'Os pássaros comem os restos de peixe.'),
        x('Quel est cet ____ rouge ?', 'oiseau', 'Que pássaro vermelho é este?'),
      ],
      explanation: {
        lead: '**Oiseau** é "pássaro". Quase todas as letras são vogais, e soa "uazô".',
        blocks: [
          block('Por partes', '**"Oi"** soa "uá", **"s"** soa "z", **"eau"** soa "ô".', [
            ['un **oiseau**', 'um pássaro'],
            ['des **oiseaux**', 'pássaros'],
          ]),
        ],
      },
    }),
    s('animal', 'noun', {
      definition: 'être vivant qui bouge, comme le chien ou le poisson',
      definitionPt: 'ser vivo que se move, como o cachorro ou o peixe',
      translationPt: 'animal, bicho', english: 'animal', gender: 'm', topics: ['animals'],
      examples: [
        x('Le paresseux est un ____ très lent.', 'animal', 'O bicho-preguiça é um animal muito lento.'),
        x('Vous avez un ____ à la maison ?', 'animal', 'Vocês têm algum bicho em casa?'),
        x('Ne nourrissez pas les ____.', 'animaux', 'Não alimentem os animais.', 'i'),
      ],
      explanation: {
        lead: '**Animal** é "animal". No plural, **"-al"** vira **"-aux"**.',
        blocks: [
          block('Um e vários', 'Soa "ani-mô" no plural.', [
            ['un anim**al**', 'um animal'],
            ['des anim**aux**', 'animais'],
          ]),
          block('Animal de estimação', 'O francês diz "de companhia".', [
            ['un **animal** de compagnie', 'um animal de estimação'],
          ]),
        ],
      },
    }),
    s('forêt', 'noun', {
      definition: "grand espace plein d'arbres",
      definitionPt: 'grande espaço cheio de árvores',
      translationPt: 'floresta', english: 'forest', gender: 'f', topics: ['nature'],
      examples: [
        x("La ____ commence de l'autre côté de l'eau.", 'forêt', 'A floresta começa do outro lado da água.'),
        x('Il connaît chaque plante de la ____.', 'forêt', 'Ele conhece cada planta da floresta.'),
        x('Ces ____ sont protégées.', 'forêts', 'Estas florestas são protegidas.'),
      ],
      explanation: {
        lead: '**Forêt** é "floresta". O chapéu do **"ê"** marca o "s" que sumiu; o "t" é mudo.',
        blocks: [
          block('Floresta e mato', 'O bosque pequeno é bois.', [
            ['une **forêt**', 'uma floresta'],
            ['un **bois**', 'um bosque'],
          ]),
          block('A Amazônia', 'O nome completo.', [
            ['la **forêt** amazonienne', 'a floresta amazônica', 'la fɔʁɛ amazɔnjɛn'],
          ]),
        ],
      },
    }),
    s('fleuve', 'noun', {
      definition: "grand cours d'eau qui va jusqu'à la mer",
      definitionPt: 'grande curso de água que vai até o mar',
      translationPt: 'rio (grande)', english: '(large) river', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ est large comme une mer.', 'fleuve', 'O rio é largo como um mar.'),
        x('On traverse le ____ en bateau.', 'fleuve', 'A gente atravessa o rio de barco.'),
        x('Les grands ____ ont des dauphins roses.', 'fleuves', 'Os grandes rios têm botos cor-de-rosa.'),
      ],
      explanation: {
        lead: '**Fleuve** é o rio que chega ao mar. O que cai em outro rio é **rivière**.',
        blocks: [
          block('Fleuve ou rivière?', 'O português diz "rio" para os dois.', [
            ["l'Amazone est un **fleuve**", 'o Amazonas é um "fleuve"', 'lamazɔn ɛt‿œ̃ flœv'],
            ['une petite **rivière**', 'um rio pequeno'],
          ]),
        ],
      },
    }),
    s('port', 'noun', {
      definition: 'endroit où arrivent les bateaux',
      definitionPt: 'lugar onde os barcos chegam',
      translationPt: 'porto', english: 'harbor, port', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('Le ____ sent le poisson frais.', 'port', 'O porto cheira a peixe fresco.'),
        x('Un bateau entre dans le ____.', 'port', 'Um barco entra no porto.'),
        x("C'est un des plus grands ____ du pays.", 'ports', 'É um dos maiores portos do país.'),
      ],
      explanation: {
        lead: '**Port** é "porto". O "t" é mudo: soa "pór".',
        blocks: [
          block('Porto e porco', 'Port e porc soam igual.', [
            ['le **port**', 'o porto'],
            ['le **porc**', 'o porco'],
          ]),
          block('Aeroporto', 'A palavra está dentro.', [
            ['un aéro**port**', 'um aeroporto'],
          ]),
        ],
      },
    }),
    s('marchand', 'noun', {
      definition: 'personne qui vend au marché',
      definitionPt: 'pessoa que vende na feira',
      translationPt: 'feirante, vendedor', english: 'merchant, vendor', gender: 'm', topics: ['work', 'money'],
      examples: [
        x('Le ____ de fruits me connaît bien.', 'marchand', 'O vendedor de frutas me conhece bem.'),
        x('Demande le prix à ce ____.', 'marchand', 'Pergunte o preço a este feirante.', 'i'),
        x('Les ____ crient dès cinq heures.', 'marchands', 'Os feirantes gritam desde as cinco.'),
      ],
      explanation: {
        lead: '**Marchand** é quem vende na feira ou na rua. Vem de **marché**.',
        blocks: [
          block('Feirante ou vendedor?', 'O da loja é vendeur; o da barraca é marchand.', [
            ['un **marchand** de poisson', 'um peixeiro'],
            ['un **vendeur** de chaussures', 'um vendedor de sapatos'],
          ]),
          block('Pechinchar', 'O verbo é da mesma família.', [
            ['**marchander**', 'pechinchar'],
          ]),
        ],
      },
    }),
    s('kilo', 'noun', {
      definition: 'mille grammes',
      definitionPt: 'mil gramas',
      translationPt: 'quilo', english: 'kilo', gender: 'm', topics: ['food', 'money'],
      examples: [
        x("Un ____ de crevettes, s'il vous plaît.", 'kilo', 'Um quilo de camarão, por favor.'),
        x("C'est combien le ____ ?", 'kilo', 'Quanto é o quilo?'),
        x("J'ai pris trois ____ ce mois-ci !", 'kilos', 'Engordei três quilos este mês!', 'pc'),
      ],
      explanation: {
        lead: '**Kilo** é "quilo", com "k". O "o" final soa fechado: "ki-lô".',
        blocks: [
          block('Meio quilo e cem gramas', 'Para pedir na feira.', [
            ['un demi-**kilo**', 'meio quilo'],
            ['deux cents **grammes**', 'duzentos gramas'],
          ]),
          block('Quilômetro também encurta', 'Na estrada, "bornes" é gíria para km.', [
            ['dix **kilomètres**', 'dez quilômetros'],
          ]),
        ],
      },
    }),
    s('morceau', 'noun', {
      definition: "petite partie d'une chose",
      definitionPt: 'pequena parte de uma coisa',
      translationPt: 'pedaço', english: 'piece', gender: 'm', topics: ['food'],
      examples: [
        x('Tu veux un ____ de fromage ?', 'morceau', 'Você quer um pedaço de queijo?'),
        x('Le verre est en mille ____.', 'morceaux', 'O copo está em mil pedaços.'),
        x("Il ne reste qu'un ____.", 'morceau', 'Só sobrou um pedaço.'),
      ],
      explanation: {
        lead: '**Morceau** é "pedaço". Plural com "x" mudo, como gâteau.',
        blocks: [
          block('Pedaço de quê?', 'Com **"de"**, sem artigo.', [
            ['un **morceau de** pain', 'um pedaço de pão'],
          ]),
          block('Uma música também', 'Músicos chamam a faixa de "morceau".', [
            ['un **morceau** de musique', 'uma música'],
          ]),
        ],
      },
    }),
    s('sauce', 'noun', {
      definition: "liquide épais qu'on met sur un plat",
      definitionPt: 'líquido grosso que se põe sobre um prato',
      translationPt: 'molho', english: 'sauce', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ est un peu piquante.', 'sauce', 'O molho está um pouco apimentado.'),
        x('Il trempe son pain dans la ____.', 'sauce', 'Ele mergulha o pão no molho.'),
        x('Elle prépare trois ____ pour le poisson.', 'sauces', 'Ela prepara três molhos para o peixe.'),
      ],
      explanation: {
        lead: '**Sauce** é "molho" e é feminina: la sauce. O **"au"** soa "ô".',
        blocks: [
          block('O molho e a salsa', 'Não confunda com a erva, que é persil.', [
            ['la **sauce** tomate', 'o molho de tomate'],
            ['le **persil**', 'a salsa (tempero)'],
          ]),
        ],
      },
    }),
    s('glace', 'noun', {
      definition: 'dessert froid ; aussi, eau gelée',
      definitionPt: 'sobremesa fria; também, água congelada',
      translationPt: 'sorvete; gelo', english: 'ice cream; ice', gender: 'f', topics: ['food'],
      examples: [
        x("Une ____ au cupuaçu, s'il vous plaît !", 'glace', 'Um sorvete de cupuaçu, por favor!'),
        x('Le poisson est sur la ____.', 'glace', 'O peixe está no gelo.'),
        x('Les ____ fondent vite ici.', 'glaces', 'Os sorvetes derretem rápido aqui.'),
      ],
      explanation: {
        lead: '**Glace** é "sorvete" e também "gelo". Para a bebida, peça **glaçons**.',
        blocks: [
          block('Sorvete, gelo e cubos', 'O pedido certo evita surpresa no copo.', [
            ['une **glace** au chocolat', 'um sorvete de chocolate'],
            ['des **glaçons**', 'cubos de gelo'],
          ]),
          block('Sabor: à', '"Ao chocolate", "à baunilha".', [
            ['une glace **à la** vanille', 'um sorvete de baunilha'],
          ]),
        ],
      },
    }),
    s('goût', 'noun', {
      definition: "ce qu'on sent dans la bouche quand on mange",
      definitionPt: 'o que se sente na boca quando se come',
      translationPt: 'gosto, sabor', english: 'taste', gender: 'm', topics: ['food'],
      examples: [
        x('Ce fruit a un ____ bizarre.', 'goût', 'Esta fruta tem um gosto estranho.'),
        x("J'adore le ____ du poivre vert.", 'goût', 'Eu adoro o sabor da pimenta verde.'),
        x('Ils ont les mêmes ____.', 'goûts', 'Eles têm os mesmos gostos.'),
      ],
      explanation: {
        lead: '**Goût** é "gosto". O chapéu do **"û"** está no lugar do "s"; o "t" é mudo.',
        blocks: [
          block('Gosto de quê?', 'Com **"de"**.', [
            ['un **goût de** citron', 'um gosto de limão'],
          ]),
          block('Bom gosto e mau gosto', 'Vale também para roupa e decoração.', [
            ['elle a bon **goût**', 'ela tem bom gosto'],
          ]),
        ],
      },
    }),
    s('odeur', 'noun', {
      definition: "ce qu'on sent avec le nez",
      definitionPt: 'o que se sente com o nariz',
      translationPt: 'cheiro', english: 'smell', gender: 'f', topics: ['food', 'nature'],
      examples: [
        x('Quelle bonne ____ !', 'odeur', 'Que cheiro bom!'),
        x("L'____ du poisson arrive jusqu'ici.", 'odeur', 'O cheiro do peixe chega até aqui.'),
        x("Le marché est plein d'____.", 'odeurs', 'A feira é cheia de cheiros.'),
      ],
      explanation: {
        lead: '**Odeur** é "cheiro", bom ou ruim. Não é só "mau odor".',
        blocks: [
          block('Bom cheiro, mau cheiro', 'É feminina: bonne e mauvaise.', [
            ['une bonne **odeur**', 'um cheiro bom'],
            ['une mauvaise **odeur**', 'um cheiro ruim', 'yn movɛz‿ɔdœʁ'],
          ]),
          block('Cheirar bem', 'O verbo é sentir.', [
            ['ça **sent** bon', 'está cheirando bem'],
          ]),
        ],
      },
    }),
    s('bouteille', 'noun', {
      definition: "objet en verre ou en plastique pour l'eau ou le vin",
      definitionPt: 'objeto de vidro ou de plástico para água ou vinho',
      translationPt: 'garrafa', english: 'bottle', gender: 'f', topics: ['food', 'home'],
      examples: [
        x("Une ____ d'eau fraîche, vite !", 'bouteille', 'Uma garrafa de água gelada, rápido!'),
        x('Il ouvre la ____ de vin.', 'bouteille', 'Ele abre a garrafa de vinho.'),
        x('On recycle les ____ en plastique.', 'bouteilles', 'A gente recicla as garrafas de plástico.'),
      ],
      explanation: {
        lead: '**Bouteille** é "garrafa". Lembre de "botelha". O **"eille"** soa como o "ei" de "peixe".',
        blocks: [
          block('Garrafa e jarra', 'No restaurante, a jarra de água é grátis.', [
            ["une **bouteille** d'eau", 'uma garrafa de água'],
            ["une **carafe** d'eau", 'uma jarra de água'],
          ]),
        ],
      },
    }),
    s('boîte', 'noun', {
      definition: 'objet pour ranger des choses ; aussi, club où on danse',
      definitionPt: 'objeto para guardar coisas; também, clube onde se dança',
      translationPt: 'caixa; boate', english: 'box; nightclub', gender: 'f', topics: ['home'],
      examples: [
        x('Il y a quoi dans cette ____ ?', 'boîte', 'O que tem nesta caixa?'),
        x("J'achète deux ____ de sardines.", 'boîtes', 'Eu compro duas latas de sardinha.'),
        x('On sort en ____ samedi ?', 'boîte', 'Vamos à boate no sábado?'),
      ],
      explanation: {
        lead: '**Boîte** é "caixa" e "lata". A nossa "boate" veio de "boîte de nuit".',
        blocks: [
          block('Caixa, lata e boate', 'O resto da frase explica.', [
            ['une **boîte** en carton', 'uma caixa de papelão'],
            ['une **boîte** de nuit', 'uma boate'],
          ]),
          block('A firma', 'Na gíria, é também a empresa.', [
            ['ma **boîte**', 'a firma onde eu trabalho (gíria)'],
          ]),
        ],
      },
    }),
    s('panier', 'noun', {
      definition: 'objet pour porter les courses ou les fruits',
      definitionPt: 'objeto para carregar as compras ou as frutas',
      translationPt: 'cesta', english: 'basket', gender: 'm', topics: ['home', 'money'],
      examples: [
        x('Son ____ est plein de mangues.', 'panier', 'A cesta dela está cheia de mangas.'),
        x('Elle porte un ____ sur la tête.', 'panier', 'Ela carrega uma cesta na cabeça.'),
        x('Ces ____ sont faits à la main.', 'paniers', 'Estas cestas são feitas à mão.'),
      ],
      explanation: {
        lead: '**Panier** é "cesta". Por dentro tem **pain** disfarçado: era a cesta do pão.',
        blocks: [
          block('Carrinho de compras', 'Nos sites franceses, você põe no "panier".', [
            ['ajouter au **panier**', 'adicionar ao carrinho'],
          ]),
          block('Basquete', 'O ponto também se chama "panier".', [
            ['marquer un **panier**', 'fazer uma cesta'],
          ]),
        ],
      },
    }),
    s('église', 'noun', {
      definition: 'bâtiment où les chrétiens prient',
      definitionPt: 'prédio onde os cristãos rezam',
      translationPt: 'igreja', english: 'church', gender: 'f', topics: ['places'],
      examples: [
        x("L'____ est derrière le marché.", 'église', 'A igreja fica atrás do mercado.'),
        x('Ils se marient dans une petite ____.', 'église', 'Eles se casam numa igrejinha.'),
        x('Belém a de très vieilles ____.', 'églises', 'Belém tem igrejas muito antigas.'),
      ],
      explanation: {
        lead: '**Église** é "igreja". O **"é"** ficou no lugar do nosso "i"; o **"s"** soa "z".',
        blocks: [
          block('Igreja e catedral', 'A segunda é quase igual ao português.', [
            ['une **église**', 'uma igreja'],
            ['une **cathédrale**', 'uma catedral'],
          ]),
          block('Ir à igreja', 'Com **"à l\'"**.', [
            ["aller **à l'église**", 'ir à igreja'],
          ]),
        ],
      },
    }),
    s('police', 'noun', {
      definition: 'service qui protège les gens et arrête les voleurs',
      definitionPt: 'serviço que protege as pessoas e prende os ladrões',
      translationPt: 'polícia', english: 'police', gender: 'f', topics: ['places', 'work'],
      examples: [
        x("Appelez la ____, on m'a volé mon sac !", 'police', 'Chamem a polícia, roubaram a minha bolsa!', 'i'),
        x('La ____ bloque la route.', 'police', 'A polícia bloqueia a estrada.'),
        x('Il travaille pour la ____.', 'police', 'Ele trabalha para a polícia.'),
      ],
      explanation: {
        lead: '**Police** é "polícia". Um policial é **policier**.',
        blocks: [
          block('A polícia, o policial e a delegacia', 'Três palavras úteis.', [
            ['la **police**', 'a polícia'],
            ['un **policier**', 'um policial'],
            ['le **commissariat**', 'a delegacia'],
          ]),
          block('O número', 'Na França, disque 17.', [
            ["j'appelle la **police**", 'eu chamo a polícia'],
          ]),
        ],
      },
    }),
    s('bureau', 'noun', {
      definition: 'table pour travailler ; aussi, pièce où on travaille',
      definitionPt: 'mesa para trabalhar; também, sala onde se trabalha',
      translationPt: 'escrivaninha; escritório', english: 'desk; office', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('Son ____ est couvert de papiers.', 'bureau', 'A escrivaninha dela está coberta de papéis.'),
        x("Je suis au ____ jusqu'à dix-huit heures.", 'bureau', 'Eu fico no escritório até as seis da tarde.'),
        x('Ces ____ donnent sur le fleuve.', 'bureaux', 'Estes escritórios dão para o rio.'),
      ],
      explanation: {
        lead: '**Bureau** é a mesa de trabalho e também o escritório.',
        blocks: [
          block('A mesa ou o lugar?', 'Sobre ou dentro: a preposição explica.', [
            ['**sur** le bureau', 'em cima da mesa'],
            ['**au** bureau', 'no escritório'],
          ]),
          block('De bureau a burocracia', 'As duas palavras são parentes.', [
            ['un **bureau** de poste', 'uma agência de correio'],
          ]),
        ],
      },
    }),
    s('métier', 'noun', {
      definition: "travail qu'on sait faire, comme boulanger ou pêcheur",
      definitionPt: 'trabalho que se sabe fazer, como padeiro ou pescador',
      translationPt: 'profissão', english: 'job, profession', gender: 'm', topics: ['work'],
      examples: [
        x('Quel est votre ____ ?', 'métier', 'Qual é a sua profissão?'),
        x("C'est un ____ difficile, mais beau.", 'métier', 'É uma profissão difícil, mas bonita.'),
        x('Elle a changé de ____ deux fois.', 'métier', 'Ela mudou de profissão duas vezes.', 'pc'),
      ],
      explanation: {
        lead: '**Métier** é a profissão que se aprende. **Travail** é o trabalho em geral.',
        blocks: [
          block('Dizer a profissão', 'Sem artigo, como em português.', [
            ['je suis **pêcheur**', 'eu sou pescador'],
            ['elle est **professeur**', 'ela é professora'],
          ]),
          block('Perguntar a profissão', 'A forma mais comum na conversa.', [
            ['tu **fais quoi** dans la vie ?', 'o que você faz da vida?'],
          ]),
        ],
      },
    }),
    s('professeur', 'noun', {
      definition: 'personne qui donne des cours',
      definitionPt: 'pessoa que dá aulas',
      translationPt: 'professor', english: 'teacher', gender: 'm', topics: ['work', 'people'],
      antonym: ['élève', 'aluno'],
      examples: [
        x('Notre ____ parle lentement.', 'professeur', 'Nosso professor fala devagar.'),
        x('Elle est ____ de musique.', 'professeur', 'Ela é professora de música.'),
        x('Les ____ corrigent les examens.', 'professeurs', 'Os professores corrigem as provas.'),
      ],
      explanation: {
        lead: '**Professeur** é "professor". Todo mundo encurta para **prof**.',
        blocks: [
          block('Prof', 'Serve para homem e mulher.', [
            ['mon **prof** de français', 'meu professor de francês'],
            ['ma **prof** de français', 'minha professora de francês'],
          ]),
          block('Um só "f"', 'Diferente do inglês e igual ao português.', [
            ['un pro**f**esseur', 'um professor'],
          ]),
        ],
      },
    }),
    s('étudiant', 'noun', {
      definition: "jeune qui va à l'université",
      definitionPt: 'jovem que vai à universidade',
      translationPt: 'estudante universitário', english: '(college) student', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Cet ____ travaille le soir.', 'étudiant', 'Este estudante trabalha à noite.'),
        x('Il loue une chambre à un ____.', 'étudiant', 'Ele aluga um quarto para um estudante.'),
        x('Les ____ mangent au marché.', 'étudiants', 'Os estudantes comem no mercado.'),
      ],
      explanation: {
        lead: '**Étudiant** é quem está na universidade. Na escola, é **élève**.',
        blocks: [
          block('Élève ou étudiant?', 'A idade decide.', [
            ['un **élève** de dix ans', 'um aluno de dez anos', 'œ̃n‿elɛv də diz‿ɑ̃'],
            ['un **étudiant** en médecine', 'um estudante de medicina', 'œ̃n‿etydjɑ̃ ɑ̃ medsin'],
          ]),
          block('Feminino', 'O "t" passa a se ouvir.', [
            ['une **étudiante**', 'uma estudante'],
          ]),
        ],
      },
    }),
    s('bois', 'noun', {
      definition: 'matière qui vient des arbres ; aussi, petite forêt',
      definitionPt: 'matéria que vem das árvores; também, pequena floresta',
      translationPt: 'madeira; bosque', english: 'wood; woods', gender: 'm', topics: ['nature', 'home'],
      examples: [
        x('La maison est toute en ____.', 'bois', 'A casa é toda de madeira.'),
        x('Ils cherchent du ____ pour le feu.', 'bois', 'Eles procuram lenha para a fogueira.'),
        x('On se promène dans les ____.', 'bois', 'A gente passeia no bosque.'),
      ],
      explanation: {
        lead: '**Bois** é "madeira" e também "bosque". Soa "buá", com o "s" mudo.',
        blocks: [
          block('Eu bebo e madeira soam igual', 'A escrita também é a mesma.', [
            ["je **bois** de l'eau", 'eu bebo água'],
            ['une table en **bois**', 'uma mesa de madeira'],
          ]),
          block('Feito de: en', 'Para o material.', [
            ['**en** bois', 'de madeira'],
            ['**en** verre', 'de vidro'],
          ]),
        ],
      },
    }),
    s('feuille', 'noun', {
      definition: "partie verte d'un arbre ; aussi, morceau de papier",
      definitionPt: 'parte verde de uma árvore; também, pedaço de papel',
      translationPt: 'folha', english: 'leaf; sheet', gender: 'f', topics: ['nature'],
      examples: [
        x('Elle cuit le poisson dans une ____.', 'feuille', 'Ela cozinha o peixe numa folha.'),
        x('Tu as une ____ et un stylo ?', 'feuille', 'Você tem uma folha e uma caneta?'),
        x('Les ____ tombent dans le fleuve.', 'feuilles', 'As folhas caem no rio.'),
      ],
      explanation: {
        lead: '**Feuille** é "folha", de árvore e de papel, como em português.',
        blocks: [
          block('Como se diz', 'O **"euille"** é um "ê" de biquinho com "i" no fim.', [
            ['une **feuille**', 'uma folha'],
          ]),
          block('Mil-folhas', 'O doce francês tem nome transparente.', [
            ['un mille-**feuille**', 'um mil-folhas'],
          ]),
        ],
      },
    }),
    s('nature', 'noun', {
      definition: 'les arbres, les animaux et la terre',
      definitionPt: 'as árvores, os animais e a terra',
      translationPt: 'natureza', english: 'nature', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ est très forte ici.', 'nature', 'A natureza é muito forte aqui.'),
        x('Il aime dormir en pleine ____.', 'nature', 'Ele gosta de dormir em plena natureza.'),
        x('Protégeons la ____ !', 'nature', 'Vamos proteger a natureza!', 'i'),
      ],
      explanation: {
        lead: '**Nature** é "natureza". O "u" pede biquinho: "na-tür".',
        blocks: [
          block('Sem nada: nature', 'Na comida, quer dizer "puro, sem sabor".', [
            ['un yaourt **nature**', 'um iogurte natural'],
          ]),
          block('O "u" francês', 'Diga "i" e feche a boca como em "u".', [
            ['nat**u**re, r**u**e, t**u**', 'natureza, rua, você'],
          ]),
        ],
      },
    }),
    s('tasse', 'noun', {
      definition: 'petit objet pour boire le café',
      definitionPt: 'pequeno objeto para beber café',
      translationPt: 'xícara', english: 'cup', gender: 'f', topics: ['home', 'food'],
      examples: [
        x("Une ____ de café, s'il vous plaît.", 'tasse', 'Uma xícara de café, por favor.'),
        x('Cette ____ est à ma grand-mère.', 'tasse', 'Esta xícara é da minha avó.'),
        x('Les ____ sont dans la boîte.', 'tasses', 'As xícaras estão na caixa.'),
      ],
      explanation: {
        lead: '**Tasse** é "xícara". Falso amigo: "taça" de vinho é **verre**.',
        blocks: [
          block('Xícara, taça e copo', 'Verre serve para os dois últimos.', [
            ['une **tasse** de thé', 'uma xícara de chá'],
            ['un **verre** de vin', 'uma taça de vinho'],
          ]),
        ],
      },
    }),
    s('jus', 'noun', {
      definition: 'boisson faite avec des fruits',
      definitionPt: 'bebida feita com frutas',
      translationPt: 'suco', english: 'juice', gender: 'm', topics: ['food'],
      examples: [
        x("Un ____ d'orange sans sucre.", 'jus', 'Um suco de laranja sem açúcar.'),
        x('Elle boit du ____ de cajou.', 'jus', 'Ela bebe suco de caju.'),
        x('Leurs ____ sont très frais.', 'jus', 'Os sucos deles são bem fresquinhos.'),
      ],
      explanation: {
        lead: '**Jus** é "suco". O "s" é mudo e o plural é igual.',
        blocks: [
          block('Suco de quê?', 'Com **"de"**, ou **"d\'"** antes de vogal.', [
            ["un **jus d'**orange", 'um suco de laranja'],
            ['un **jus de** pomme', 'um suco de maçã'],
          ]),
        ],
      },
    }),
    s('salé', 'adjective', {
      definition: 'avec du sel',
      definitionPt: 'com sal',
      translationPt: 'salgado', english: 'salty', topics: ['food'],
      antonym: ['sucré', 'doce'],
      examples: [
        x('La soupe est trop ____.', 'salée', 'A sopa está salgada demais.'),
        x('Il préfère les plats ____.', 'salés', 'Ele prefere pratos salgados.'),
        x("L'eau de cette plage est peu ____.", 'salée', 'A água desta praia é pouco salgada.'),
      ],
      n: 2, // Same id as sale without the accent.
      explanation: {
        lead: '**Salé** é "salgado". Vem de **sel** (sal). Sem o acento, vira "sujo".',
        blocks: [
          block('Salgado e doce', 'A pergunta do café da manhã francês.', [
            ['sucré ou **salé** ?', 'doce ou salgado?'],
          ]),
          block('O acento importa', 'Leia em voz alta.', [
            ['sal**é**', 'salgado'],
            ['sal**e**', 'sujo'],
          ]),
        ],
      },
    }),
    s('cuit', 'adjective', {
      definition: 'préparé avec de la chaleur, pas cru',
      definitionPt: 'preparado com calor, não cru',
      translationPt: 'cozido, assado', english: 'cooked', topics: ['food'],
      antonym: ['cru', 'cru'],
      examples: [
        x('Le riz est bien ____.', 'cuit', 'O arroz está bem cozido.'),
        x("Cette viande n'est pas assez ____.", 'cuite', 'Esta carne não está assada o suficiente.'),
        x('Les légumes sont ____ à la vapeur.', 'cuits', 'Os legumes são cozidos no vapor.'),
      ],
      explanation: {
        lead: '**Cuit** é "cozido", "assado" ou "no ponto". O contrário é **cru**, igual ao português.',
        blocks: [
          block('O ponto da carne', 'O garçom sempre pergunta.', [
            ['**saignant**', 'malpassado'],
            ['à **point**', 'ao ponto'],
            ['bien **cuit**', 'bem passado'],
          ]),
        ],
      },
    }),
    s('humide', 'adjective', {
      definition: 'un peu mouillé',
      definitionPt: 'um pouco molhado',
      translationPt: 'úmido', english: 'humid, damp', topics: ['nature', 'descriptions'],
      antonym: ['sec', 'seco'],
      examples: [
        x("L'air de Belém est très ____.", 'humide', 'O ar de Belém é muito úmido.'),
        x('Mes vêtements sont encore ____.', 'humides', 'Minhas roupas ainda estão úmidas.'),
        x('Il dort dans une chambre ____.', 'humide', 'Ele dorme num quarto úmido.'),
      ],
      explanation: {
        lead: '**Humide** é "úmido". O "h" é mudo e o "u" pede biquinho.',
        blocks: [
          block('Úmido ou molhado?', 'Molhado de verdade é **mouillé**.', [
            ['une serviette **humide**', 'uma toalha úmida'],
            ['une serviette **mouillée**', 'uma toalha molhada'],
          ]),
        ],
      },
    }),
    s('énorme', 'adjective', {
      definition: 'très, très grand',
      definitionPt: 'muito, muito grande',
      translationPt: 'enorme', english: 'huge', topics: ['descriptions'],
      antonym: ['minuscule', 'minúsculo'],
      examples: [
        x('Ce poisson est ____ !', 'énorme', 'Este peixe é enorme!'),
        x('Le fleuve porte des arbres ____.', 'énormes', 'O rio carrega árvores enormes.'),
        x('Il a un sac ____ sur le dos.', 'énorme', 'Ele tem uma bolsa enorme nas costas.'),
      ],
      explanation: {
        lead: '**Énorme** é "enorme". Na gíria, também quer dizer "incrível".',
        blocks: [
          block('Do pequeno ao enorme', 'Uma escada de tamanhos.', [
            ['**petit**', 'pequeno'],
            ['**grand**', 'grande'],
            ['**énorme**', 'enorme'],
          ]),
        ],
      },
    }),
    s('utile', 'adjective', {
      definition: 'qui sert à quelque chose',
      definitionPt: 'que serve para alguma coisa',
      translationPt: 'útil', english: 'useful', topics: ['descriptions'],
      antonym: ['inutile', 'inútil'],
      examples: [
        x('Ton couteau est très ____.', 'utile', 'Sua faca é muito útil.'),
        x('Je note les mots ____.', 'utiles', 'Eu anoto as palavras úteis.'),
        x('Ces plantes sont ____ contre la fièvre.', 'utiles', 'Estas plantas são úteis contra a febre.'),
      ],
      explanation: {
        lead: '**Utile** é "útil". Não muda no feminino.',
        blocks: [
          block('Útil e inútil', 'O **"in"** antes de vogal soa como no português.', [
            ["c'est **utile**", 'é útil'],
            ["c'est **inutile**", 'é inútil'],
          ]),
          block('Precisa de ajuda?', 'Uma oferta gentil de vendedor.', [
            ['je peux vous être **utile** ?', 'posso ajudar?', 'ʒə pø vuz‿ɛtʁ ytil'],
          ]),
        ],
      },
    }),
    s('vivant', 'adjective', {
      definition: "qui n'est pas mort ; aussi, plein d'énergie",
      definitionPt: 'que não está morto; também, cheio de energia',
      translationPt: 'vivo; animado', english: 'alive; lively', topics: ['nature', 'descriptions'],
      antonym: ['mort', 'morto'],
      examples: [
        x('Les crabes sont encore ____ !', 'vivants', 'Os caranguejos ainda estão vivos!'),
        x("C'est une ville très ____.", 'vivante', 'É uma cidade muito animada.'),
        x('Ce poisson est ____, regarde !', 'vivant', 'Este peixe está vivo, olhe!'),
      ],
      explanation: {
        lead: '**Vivant** é "vivo". Para um lugar, é "animado, cheio de vida".',
        blocks: [
          block('Vivo ou morto', 'O par dos filmes de faroeste.', [
            ['**mort** ou **vivant**', 'vivo ou morto', 'mɔʁ u vivɑ̃'],
          ]),
          block('Bon vivant', 'A expressão veio pronta para o português.', [
            ['un bon **vivant**', 'um bon vivant'],
          ]),
        ],
      },
    }),
    s('étrange', 'adjective', {
      definition: 'bizarre, pas normal',
      definitionPt: 'esquisito, não normal',
      translationPt: 'estranho', english: 'strange', topics: ['descriptions'],
      synonyms: { bizarre: 'esquisito' },
      examples: [
        x('Ce fruit a une forme ____.', 'étrange', 'Esta fruta tem uma forma estranha.'),
        x("J'entends des bruits ____.", 'étranges', 'Eu ouço barulhos estranhos.'),
        x("C'est ____, il ne pleut pas !", 'étrange', 'Que estranho, não está chovendo!'),
      ],
      explanation: {
        lead: '**Étrange** é "estranho". O **"é"** ficou no lugar do "es".',
        blocks: [
          block('Estranho ou estrangeiro?', 'Uma letra a mais muda tudo.', [
            ['un homme **étrange**', 'um homem estranho'],
            ['un homme **étranger**', 'um homem estrangeiro'],
          ]),
        ],
      },
    }),
    s('délicieux', 'adjective', {
      definition: 'très bon à manger',
      definitionPt: 'muito bom de comer',
      translationPt: 'delicioso', english: 'delicious', topics: ['food'],
      antonym: ['mauvais', 'ruim'],
      examples: [
        x('Ce poisson est ____.', 'délicieux', 'Este peixe está delicioso.'),
        x('Merci pour cette soupe ____.', 'délicieuse', 'Obrigado por esta sopa deliciosa.'),
        x('Vos glaces sont ____ !', 'délicieuses', 'Seus sorvetes são deliciosos!'),
      ],
      explanation: {
        lead: '**Délicieux** é "delicioso". O final **"-eux"** é o nosso "-oso".',
        blocks: [
          block('O "-oso" francês', 'O feminino é **"-euse"**.', [
            ['délici**eux**', 'delicioso'],
            ['délici**euse**', 'deliciosa'],
          ]),
          block('Elogiar a comida', 'Mais comum que délicieux é uma frase bem curta.', [
            ["c'est très **bon** !", 'está muito bom!'],
          ]),
        ],
      },
    }),
    s('simple', 'adjective', {
      definition: 'facile, pas compliqué',
      definitionPt: 'fácil, não complicado',
      translationPt: 'simples', english: 'simple', topics: ['descriptions'],
      antonym: ['compliqué', 'complicado'],
      examples: [
        x('La recette est très ____.', 'simple', 'A receita é muito simples.'),
        x('Il aime les choses ____.', 'simples', 'Ele gosta de coisas simples.'),
        x('Un billet ____ pour Macapá.', 'simple', 'Uma passagem só de ida para Macapá.'),
      ],
      explanation: {
        lead: '**Simple** é "simples". O **"im"** soa pelo nariz: "sãpl".',
        blocks: [
          block('Só de ida ou ida e volta?', 'No guichê, simple quer dizer "só ida".', [
            ['un aller **simple**', 'uma passagem só de ida'],
            ['un aller-**retour**', 'uma passagem de ida e volta'],
          ]),
        ],
      },
    }),
    s('ancien', 'adjective', {
      definition: "qui existe depuis longtemps ; aussi, d'avant",
      definitionPt: 'que existe há muito tempo; também, de antes',
      translationPt: 'antigo; ex-', english: 'old; former', topics: ['descriptions'],
      antonym: ['moderne', 'moderno'],
      examples: [
        x('Le marché est dans un bâtiment ____.', 'ancien', 'O mercado fica num prédio antigo.'),
        x('Voici mon ____ école.', 'ancienne', 'Esta é a minha antiga escola.'),
        x('Elle vend des livres ____.', 'anciens', 'Ela vende livros antigos.'),
      ],
      explanation: {
        lead: '**Ancien** é "antigo". Antes do substantivo, quer dizer "ex-".',
        blocks: [
          block('O lugar muda o sentido', 'Como em propre e pauvre.', [
            ['une maison **ancienne**', 'uma casa antiga'],
            ['mon **ancienne** maison', 'a minha antiga casa'],
          ]),
          block('Ex-marido', 'Também se diz "ex", como aqui.', [
            ['son **ancien** mari', 'o ex-marido dela'],
          ]),
        ],
      },
    }),
  ],
}
