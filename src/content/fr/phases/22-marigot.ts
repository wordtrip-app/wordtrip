import type { Phase } from '../../types.ts'
import { block, frenchPhrase, frenchSense, x } from '../helpers.ts'

// City 22: Marigot. The market under Fort Louis: fruit and vegetables, spices, cooking verbs and
// the kitchen, and the first everyday phrases.

const s = frenchSense('A2')
const p = frenchPhrase('A2')

export const phase22: Phase = {
  id: 'fr:a2:10',
  number: 22,
  cefr: 'A2',
  city: 'Marigot',
  region: 'São Martinho',
  arrival: 'Especiarias empilhadas em pirâmide, peixe fresco e uma cozinheira que canta os preços. Em Marigot você compra, corta, tempera, prova e leva as primeiras frases prontas do dia a dia.',
  senses: [
    s('mélanger', 'verb', {
      definition: 'mettre ensemble et tourner',
      definitionPt: 'juntar e mexer',
      translationPt: 'misturar', english: 'to mix', topics: ['actions', 'food'],
      antonym: ['séparer', 'separar'],
      examples: [
        x('____ la farine et le sucre.', 'Mélangez', 'Misturem a farinha e o açúcar.', 'i'),
        x("Je ____ toujours le français et l'espagnol.", 'mélange', 'Eu sempre misturo o francês e o espanhol.'),
        x('Elle a ____ trois piments.', 'mélangé', 'Ela misturou três pimentas.', 'pc'),
      ],
      explanation: {
        lead: '**Mélanger** é "misturar". O **"an"** é nasal: "mê-lã-jê".',
        blocks: [
          block('A mistura', 'O substantivo é masculino.', [
            ['un **mélange**', 'uma mistura'],
          ]),
        ],
      },
    }),
    s('griller', 'verb', {
      definition: 'cuire directement sur le feu',
      definitionPt: 'cozinhar direto sobre o fogo',
      translationPt: 'grelhar, torrar', english: 'to grill', topics: ['actions', 'food'],
      examples: [
        x('On ____ le poisson sur la plage.', 'grille', 'A gente grelha o peixe na praia.'),
        x('Fais ____ le pain.', 'griller', 'Torre o pão.', 'inf'),
        x('Il a ____ des crevettes.', 'grillé', 'Ele grelhou camarões.', 'pc'),
      ],
      explanation: {
        lead: '**Griller** é "grelhar" e "torrar". O **"ill"** soa "i".',
        blocks: [
          block('Pão na torradeira', 'A torrada tem nome próprio.', [
            ['du pain **grillé**', 'pão torrado'],
            ['un **grille**-pain', 'uma torradeira'],
          ]),
        ],
      },
    }),
    s('verser', 'verb', {
      definition: 'faire couler un liquide dans un verre',
      definitionPt: 'fazer um líquido cair num copo',
      translationPt: 'despejar, servir (bebida)', english: 'to pour', topics: ['actions', 'food'],
      examples: [
        x('____ le lait doucement.', 'Verse', 'Despeje o leite devagar.', 'i'),
        x('Elle me ____ un peu de rhum.', 'verse', 'Ela me serve um pouco de rum.'),
        x("Il a ____ l'huile sur la salade.", 'versé', 'Ele despejou o azeite na salada.', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: **verser** é "despejar". Conversar sobre algo é **parler de**.',
        blocks: [
          block('No banco', 'Também se "despeja" dinheiro numa conta.', [
            ["**verser** de l'argent", 'depositar dinheiro'],
          ]),
        ],
      },
    }),
    s('éplucher', 'verb', {
      definition: "enlever la peau d'un fruit ou d'un légume",
      definitionPt: 'tirar a pele de uma fruta ou de um legume',
      translationPt: 'descascar', english: 'to peel', topics: ['actions', 'food'],
      examples: [
        x('Il ____ les pommes de terre.', 'épluche', 'Ele descasca as batatas.'),
        x('Tu peux ____ la mangue ?', 'éplucher', 'Você pode descascar a manga?', 'inf'),
        x("J'ai ____ un kilo d'oignons.", 'épluché', 'Eu descasquei um quilo de cebolas.', 'pc'),
      ],
      explanation: {
        lead: '**Éplucher** é "descascar" com faca ou à mão.',
        blocks: [
          block('A casca', 'Fruta tem "pele" em francês.', [
            ["la **peau** d'une banane", 'a casca de uma banana'],
          ]),
        ],
      },
    }),
    s('peser', 'verb', {
      definition: 'mesurer combien de kilos fait une chose ; aussi, avoir un poids',
      definitionPt: 'medir quantos quilos tem uma coisa; também, ter um peso',
      translationPt: 'pesar', english: 'to weigh', topics: ['actions', 'money'],
      examples: [
        x('Vous pouvez ____ ces mangues ?', 'peser', 'A senhora pode pesar estas mangas?', 'inf'),
        x('Ce melon ____ deux kilos.', 'pèse', 'Este melão pesa dois quilos.'),
        x('Le marchand a ____ le poisson.', 'pesé', 'O vendedor pesou o peixe.', 'pc'),
      ],
      explanation: {
        lead: '**Peser** é "pesar". O "e" abre nas formas curtas: je pèse.',
        blocks: [
          block('O peso', 'O substantivo tem "d" que não se ouve.', [
            ['le **poids**', 'o peso'],
          ]),
        ],
      },
    }),
    s('avaler', 'verb', {
      definition: 'faire descendre dans la gorge',
      definitionPt: 'fazer descer pela garganta',
      translationPt: 'engolir', english: 'to swallow', topics: ['actions', 'food'],
      examples: [
        x("Mâche avant d'____ !", 'avaler', 'Mastigue antes de engolir!', 'inf'),
        x('Il ____ son café en deux secondes.', 'avale', 'Ele engole o café em dois segundos.'),
        x('Le chien a ____ ma chaussette.', 'avalé', 'O cachorro engoliu a minha meia.', 'pc'),
      ],
      explanation: {
        lead: '**Avaler** é "engolir". Nada a ver com "avaliar", que é **évaluer**.',
        blocks: [
          block('Engolir ou avaliar?', 'Um usa a garganta; o outro, a cabeça.', [
            ["j'**avale**", 'eu engulo'],
            ["j'**évalue**", 'eu avalio'],
          ]),
        ],
      },
    }),
    s('mordre', 'verb', {
      definition: 'couper ou serrer avec les dents',
      definitionPt: 'cortar ou apertar com os dentes',
      translationPt: 'morder', english: 'to bite', topics: ['actions', 'animals'],
      examples: [
        x('Ce chien ne ____ pas.', 'mord', 'Este cachorro não morde.'),
        x('Elle ____ dans une mangue mûre.', 'mord', 'Ela morde uma manga madura.'),
        x("Un crabe m'a presque ____ !", 'mordu', 'Um caranguejo quase me mordeu!', 'pc'),
      ],
      explanation: {
        lead: '**Mordre** é "morder". Muda igual a vendre: il mord, j\'ai mordu.',
        blocks: [
          block('Pedaço', 'O que fica na boca.', [
            ['une **bouchée**', 'uma mordida, um bocado'],
          ]),
        ],
      },
    }),
    s('nettoyer', 'verb', {
      definition: 'rendre propre',
      definitionPt: 'deixar limpo',
      translationPt: 'limpar', english: 'to clean', topics: ['actions', 'home'],
      antonym: ['salir', 'sujar'],
      examples: [
        x('Il ____ le poisson devant toi.', 'nettoie', 'Ele limpa o peixe na sua frente.'),
        x('On a ____ toute la cuisine.', 'nettoyé', 'A gente limpou a cozinha toda.', 'pc'),
        x("____ les tables, s'il vous plaît.", 'Nettoyez', 'Limpem as mesas, por favor.', 'i'),
      ],
      explanation: {
        lead: '**Nettoyer** é "limpar". O "y" vira "i": je nettoie, nous nettoyons.',
        blocks: [
          block('Lavar ou limpar?', 'Laver pede água; nettoyer é geral.', [
            ['**laver** la salade', 'lavar a salada'],
            ['**nettoyer** le four', 'limpar o forno'],
          ]),
        ],
      },
    }),
    s('remplacer', 'verb', {
      definition: 'mettre une autre chose à la place',
      definitionPt: 'pôr outra coisa no lugar',
      translationPt: 'substituir', english: 'to replace', topics: ['actions'],
      examples: [
        x("On peut ____ le beurre par l'huile.", 'remplacer', 'Pode-se substituir a manteiga por óleo.', 'inf'),
        x('Nous ____ les vieilles chaises.', 'remplaçons', 'Nós estamos trocando as cadeiras velhas.'),
        x("Ma fille m'a ____ au marché.", 'remplacée', 'Minha filha me substituiu na feira.', 'pc'),
      ],
      explanation: {
        lead: '**Remplacer** tem **place** dentro: pôr no lugar.',
        blocks: [
          block('Trocar A por B', 'Com **"par"**.', [
            ['**remplacer** le sel **par** le citron', 'trocar o sal pelo limão'],
          ]),
        ],
      },
    }),
    s('rapporter', 'verb', {
      definition: "venir de nouveau avec une chose ; aussi, donner de l'argent",
      definitionPt: 'vir de novo com uma coisa; também, dar dinheiro',
      translationPt: 'trazer (de volta); render', english: 'to bring back', topics: ['actions', 'money'],
      examples: [
        x('Tu me ____ du piment ?', 'rapportes', 'Você me traz pimenta?'),
        x("J'ai ____ un souvenir de Marigot.", 'rapporté', 'Eu trouxe uma lembrança de Marigot.', 'pc'),
        x('Ce marché ____ beaucoup.', 'rapporte', 'Esta feira rende muito.'),
      ],
      explanation: {
        lead: '**Rapporter** é re + apporter: trazer de volta ou trazer da viagem.',
        blocks: [
          block('Dedo-duro', 'Na escola, quem "rapporte" conta tudo ao professor.', [
            ['un **rapporteur**', 'um dedo-duro'],
          ]),
        ],
      },
    }),
    s('débarrasser', 'verb', {
      definition: "enlever les choses d'une table ou d'une pièce",
      definitionPt: 'tirar as coisas de uma mesa ou de um cômodo',
      translationPt: 'tirar (a mesa), desocupar', english: 'to clear', topics: ['actions', 'home'],
      examples: [
        x("____ la table, s'il te plaît.", 'Débarrasse', 'Tire a mesa, por favor.', 'i'),
        x("Il m'a ____ de mon sac.", 'débarrassé', 'Ele pegou a minha bolsa para eu não carregar.', 'pc'),
        x('On ____ la cave samedi.', 'débarrasse', 'A gente esvazia o porão no sábado.'),
      ],
      explanation: {
        lead: 'Falso amigo: **débarrasser** é "tirar o que atrapalha". Desembaraçar cabelo é **démêler**.',
        blocks: [
          block('Livrar-se de', 'Com "se" e **"de"**.', [
            ['se **débarrasser de** ses vieux livres', 'livrar-se dos livros velhos'],
          ]),
        ],
      },
    }),
    s('ranger', 'verb', {
      definition: 'mettre chaque chose à sa place',
      definitionPt: 'pôr cada coisa no seu lugar',
      translationPt: 'arrumar, guardar', english: 'to tidy up', topics: ['actions', 'home'],
      examples: [
        x('____ ta chambre !', 'Range', 'Arrume o seu quarto!', 'i'),
        x('Elle ____ les épices par couleur.', 'range', 'Ela arruma as especiarias por cor.'),
        x("J'ai ____ les assiettes.", 'rangé', 'Eu guardei os pratos.', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: **ranger** é "arrumar", "guardar". Ranger os dentes é **grincer**.',
        blocks: [
          block('Arrumar: três verbos', 'O português resolve tudo com um.', [
            ['**ranger** sa chambre', 'arrumar o quarto'],
            ['**réparer** le vélo', 'arrumar a bicicleta'],
            ['se **préparer**', 'arrumar-se'],
          ]),
        ],
      },
    }),
    s('déposer', 'verb', {
      definition: "mettre quelque chose ou quelqu'un quelque part et partir",
      definitionPt: 'pôr alguma coisa ou alguém em algum lugar e ir embora',
      translationPt: 'deixar, largar', english: 'to drop off', topics: ['actions'],
      examples: [
        x('Je te ____ au marché ?', 'dépose', 'Quer que eu te deixe na feira?'),
        x('____ vos sacs ici.', 'Déposez', 'Deixem as bolsas aqui.', 'i'),
        x('Il a ____ un colis pour toi.', 'déposé', 'Ele deixou um pacote para você.', 'pc'),
      ],
      explanation: {
        lead: '**Déposer** é "deixar" alguém ou algo num lugar.',
        blocks: [
          block('A carona', 'A oferta de quem está de carro.', [
            ['je te **dépose** ?', 'quer que eu te deixe lá?'],
          ]),
        ],
      },
    }),
    s('autant', 'adverb', {
      definition: 'la même quantité',
      definitionPt: 'a mesma quantidade',
      translationPt: 'tanto (quanto)', english: 'as much', topics: ['descriptions'],
      examples: [
        x('Il mange ____ que son père.', 'autant', 'Ele come tanto quanto o pai.', 'p', { wrong: ['personne', 'où', 'très'] }),
        x("Je n'ai jamais ____ ri !", 'autant', 'Eu nunca ri tanto!', 'pc', { wrong: ['personne', 'où', 'quand'] }),
        x('Pourquoi tu travailles ____ ?', 'autant', 'Por que você trabalha tanto?', 'p', { wrong: ['personne', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Autant** é "tanto", na comparação de igualdade. Com qualidade, use **aussi**.',
        blocks: [
          block('Aussi ou autant?', 'Um mede como; o outro, quanto.', [
            ['**aussi** grand que', 'tão grande quanto'],
            ['**autant** de sel que', 'tanto sal quanto', 'otɑ̃ də sɛl kə'],
          ]),
        ],
      },
    }),
    s('épice', 'noun', {
      definition: 'poudre ou graine qui donne du goût',
      definitionPt: 'pó ou grão que dá gosto',
      translationPt: 'especiaria, tempero', english: 'spice', gender: 'f', topics: ['food'],
      examples: [
        x("Cette ____ vient de l'Inde.", 'épice', 'Esta especiaria vem da Índia.'),
        x('Elle vend des ____ au kilo.', 'épices', 'Ela vende especiarias por quilo.'),
        x("Mets un peu d'____ dans le riz.", 'épices', 'Ponha um pouco de tempero no arroz.', 'i'),
      ],
      explanation: {
        lead: '**Épice** é "especiaria". O **"é"** está no lugar do "es" de "especiaria".',
        blocks: [
          block('Mercearia', 'Era a loja das especiarias.', [
            ['une **épicerie**', 'uma mercearia'],
          ]),
        ],
      },
    }),
    s('ail', 'noun', {
      definition: "petit légume blanc à l'odeur forte",
      definitionPt: 'pequeno legume branco de cheiro forte',
      translationPt: 'alho', english: 'garlic', gender: 'm', topics: ['food'],
      examples: [
        x("Tu as mis trop d'____ !", 'ail', 'Você pôs alho demais!', 'pc'),
        x("Coupe l'____ très fin.", 'ail', 'Corte o alho bem fininho.', 'i'),
        x("Il déteste l'____.", 'ail', 'Ele detesta alho.'),
      ],
      explanation: {
        lead: '**Ail** é "alho". Soa igual ao nosso "ai!".',
        blocks: [
          block('Um dente', 'O francês diz "gomo" de alho.', [
            ["une gousse d'**ail**", 'um dente de alho'],
          ]),
        ],
      },
    }),
    s('oignon', 'noun', {
      definition: 'légume rond qui fait pleurer quand on le coupe',
      definitionPt: 'legume redondo que faz chorar quando é cortado',
      translationPt: 'cebola', english: 'onion', gender: 'm', topics: ['food'],
      examples: [
        x('Les ____ me font pleurer.', 'oignons', 'Cebola me faz chorar.'),
        x('Ajoute un ____ rouge.', 'oignon', 'Acrescente uma cebola roxa.', 'i'),
        x("Une soupe à l'____, s'il vous plaît.", 'oignon', 'Uma sopa de cebola, por favor.'),
      ],
      explanation: {
        lead: '**Oignon** é "cebola" e engana: o "oi" soa **"ó"**, "o-nhõ".',
        blocks: [
          block('Não é da sua conta', 'A resposta mais engraçada do francês.', [
            ["ce n'est pas tes **oignons** !", 'não é da sua conta!', 'sə nɛ pa tez‿ɔɲɔ̃'],
          ]),
        ],
      },
    }),
    s('tomate', 'noun', {
      definition: "fruit rouge qu'on mange en salade",
      definitionPt: 'fruta vermelha que se come em salada',
      translationPt: 'tomate', english: 'tomato', gender: 'f', topics: ['food'],
      examples: [
        x('Ces ____ sont encore vertes.', 'tomates', 'Estes tomates ainda estão verdes.'),
        x('Coupe la ____ en quatre.', 'tomate', 'Corte o tomate em quatro.', 'i'),
        x("J'adore la sauce ____.", 'tomate', 'Eu adoro molho de tomate.'),
      ],
      explanation: {
        lead: '**Tomate** é "tomate", mas é **feminina**: la tomate.',
        blocks: [
          block('Fruta feminina', 'Quase toda fruta em "-e" é feminina.', [
            ['**une** tomate', 'um tomate'],
            ['**une** pomme', 'uma maçã'],
          ]),
        ],
      },
    }),
    s('carotte', 'noun', {
      definition: 'légume orange et long',
      definitionPt: 'legume laranja e comprido',
      translationPt: 'cenoura', english: 'carrot', gender: 'f', topics: ['food'],
      examples: [
        x('Le lapin mange une ____.', 'carotte', 'O coelho come uma cenoura.'),
        x('Il faut trois ____ pour la soupe.', 'carottes', 'São necessárias três cenouras para a sopa.'),
        x("Je n'aime pas les ____ cuites.", 'carottes', 'Eu não gosto de cenoura cozida.'),
      ],
      explanation: {
        lead: '**Carotte** é "cenoura". Lembre do "caroteno", que dá a cor laranja.',
        blocks: [
          block('Acabou!', 'Na gíria, "as cenouras estão cozidas".', [
            ['les **carottes** sont cuites', 'já era, não tem mais jeito'],
          ]),
        ],
      },
    }),
    s('citron', 'noun', {
      definition: 'fruit jaune et acide',
      definitionPt: 'fruta amarela e ácida',
      translationPt: 'limão', english: 'lemon', gender: 'm', topics: ['food'],
      examples: [
        x('Un peu de ____ sur le poisson ?', 'citron', 'Um pouco de limão no peixe?'),
        x('Ces ____ ont beaucoup de jus.', 'citrons', 'Estes limões têm muito caldo.'),
        x('Le thé au ____ est froid.', 'citron', 'O chá com limão está frio.'),
      ],
      explanation: {
        lead: '**Citron** é o limão **amarelo**. O nosso, verde, é **citron vert**.',
        blocks: [
          block('Verde ou amarelo?', 'Para a caipirinha, peça o verde.', [
            ['un **citron**', 'um limão-siciliano'],
            ['un **citron** vert', 'um limão (taiti)'],
          ]),
        ],
      },
    }),
    s('orange', 'noun', {
      definition: 'fruit rond et sucré, de la couleur qui porte son nom',
      definitionPt: 'fruta redonda e doce, da cor que leva o seu nome',
      translationPt: 'laranja', english: 'orange', gender: 'f', topics: ['food'],
      examples: [
        x("Je bois un jus d'____.", 'orange', 'Eu bebo um suco de laranja.'),
        x('Ces ____ viennent de Floride.', 'oranges', 'Estas laranjas vêm da Flórida.'),
        x('Épluche-moi une ____.', 'orange', 'Descasque uma laranja para mim.', 'i'),
      ],
      explanation: {
        lead: '**Orange** é "laranja". O português ganhou um "l" no começo.',
        blocks: [
          block('A cor não muda', 'Laranja, como cor, não leva "s".', [
            ['des sacs **orange**', 'bolsas laranja', 'de sak ɔʁɑ̃ʒ'],
          ]),
        ],
      },
    }),
    s('banane', 'noun', {
      definition: 'fruit jaune et long',
      definitionPt: 'fruta amarela e comprida',
      translationPt: 'banana', english: 'banana', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ est trop mûre.', 'banane', 'A banana está madura demais.'),
        x('Il vend des ____ vertes.', 'bananes', 'Ele vende bananas verdes.'),
        x("Un gâteau à la ____, c'est simple.", 'banane', 'Bolo de banana é simples.'),
      ],
      explanation: {
        lead: '**Banane** é "banana". O "e" final é mudo: "ba-nán".',
        blocks: [
          block('Banana para fritar', 'Nas Antilhas, ela tem outro nome.', [
            ['une **banane** plantain', 'uma banana-da-terra'],
          ]),
          block('Estar feliz', '"Ter a banana" é estar radiante.', [
            ['avoir la **banane**', 'estar todo sorridente'],
          ]),
        ],
      },
    }),
    s('mangue', 'noun', {
      definition: 'fruit tropical orange et très sucré',
      definitionPt: 'fruta tropical alaranjada e muito doce',
      translationPt: 'manga', english: 'mango', gender: 'f', topics: ['food'],
      examples: [
        x('Cette ____ sent très bon.', 'mangue', 'Esta manga está cheirosa.'),
        x("J'ai mangé trois ____ !", 'mangues', 'Eu comi três mangas!', 'pc'),
        x("Un jus de ____, s'il te plaît.", 'mangue', 'Um suco de manga, por favor.'),
      ],
      explanation: {
        lead: '**Mangue** é a fruta. A manga da camisa é **manche**.',
        blocks: [
          block('Duas mangas e um mangue', 'O português mistura tudo.', [
            ['une **mangue**', 'uma manga (fruta)'],
            ['une **manche**', 'uma manga (de camisa)'],
            ['la **mangrove**', 'o mangue'],
          ]),
        ],
      },
    }),
    s('ananas', 'noun', {
      definition: 'fruit tropical avec des feuilles piquantes',
      definitionPt: 'fruta tropical com folhas espinhosas',
      translationPt: 'abacaxi', english: 'pineapple', gender: 'm', topics: ['food'],
      examples: [
        x("L'____ est en promotion.", 'ananas', 'O abacaxi está em promoção.'),
        x("Coupez l'____ en tranches.", 'ananas', 'Cortem o abacaxi em fatias.', 'i'),
        x('Ces ____ sont très sucrés.', 'ananas', 'Estes abacaxis são muito doces.'),
      ],
      explanation: {
        lead: '**Ananas** é "abacaxi". A palavra vem do tupi, como o nosso ananás!',
        blocks: [
          block('O "s" final', 'Uns dizem, outros não. Os dois valem.', [
            ['un **ananas**', 'um abacaxi', 'œ̃n‿ananas'],
          ]),
        ],
      },
    }),
    s('noix', 'noun', {
      definition: 'fruit sec à la coquille dure',
      definitionPt: 'fruto seco de casca dura',
      translationPt: 'noz', english: 'walnut, nut', gender: 'f', topics: ['food'],
      examples: [
        x('Il y a des ____ dans le gâteau.', 'noix', 'Tem nozes no bolo.'),
        x('Une ____ de coco est tombée !', 'noix', 'Um coco caiu!', 'pc'),
        x('Je suis allergique aux ____.', 'noix', 'Eu sou alérgico a nozes.'),
      ],
      explanation: {
        lead: '**Noix** é "noz". O "x" é mudo e o plural é igual.',
        blocks: [
          block('Coco e castanha', 'O francês chama tudo de "noz".', [
            ['une **noix** de coco', 'um coco'],
            ['une **noix** de cajou', 'uma castanha-de-caju'],
          ]),
        ],
      },
    }),
    s('crevette', 'noun', {
      definition: 'petit animal de mer rose, sans poisson ni crabe',
      definitionPt: 'animalzinho do mar rosado, que não é peixe nem caranguejo',
      translationPt: 'camarão', english: 'shrimp', gender: 'f', topics: ['food', 'animals'],
      examples: [
        x("Je prends les ____ à l'ail.", 'crevettes', 'Eu quero os camarões ao alho.'),
        x('Il épluche une ____.', 'crevette', 'Ele descasca um camarão.'),
        x('Les ____ sont fraîches.', 'crevettes', 'Os camarões estão frescos.'),
      ],
      explanation: {
        lead: '**Crevette** é "camarão". Não confunda com **crever** (furar, morrer).',
        blocks: [
          block('Frutos do mar', 'O nome do prato grande.', [
            ['les fruits de **mer**', 'os frutos do mar'],
          ]),
        ],
      },
    }),
    s('poulet', 'noun', {
      definition: 'animal de ferme, ou sa viande blanche',
      definitionPt: 'animal de fazenda, ou a sua carne branca',
      translationPt: 'frango', english: 'chicken', gender: 'm', topics: ['food'],
      examples: [
        x('Le ____ boucané est fameux ici.', 'poulet', 'O frango defumado é famoso aqui.'),
        x('On mange du ____ ce soir.', 'poulet', 'A gente vai comer frango hoje à noite.'),
        x("Deux ____ rôtis, s'il vous plaît.", 'poulets', 'Dois frangos assados, por favor.'),
      ],
      explanation: {
        lead: '**Poulet** é "frango". O "t" é mudo. A galinha viva é **poule**.',
        blocks: [
          block('Família do galinheiro', 'Quem é quem.', [
            ['un **poulet**', 'um frango'],
            ['une **poule**', 'uma galinha'],
            ['un **coq**', 'um galo'],
          ]),
        ],
      },
    }),
    s('porc', 'noun', {
      definition: 'animal rose de la ferme, ou sa viande',
      definitionPt: 'animal cor-de-rosa da fazenda, ou a sua carne',
      translationPt: 'porco', english: 'pork, pig', gender: 'm', topics: ['food'],
      examples: [
        x('Elle ne mange pas de ____.', 'porc', 'Ela não come porco.'),
        x('Le ____ grillé sent bon.', 'porc', 'O porco grelhado está cheiroso.'),
        x('Les ____ sont dans le champ.', 'porcs', 'Os porcos estão no campo.'),
      ],
      explanation: {
        lead: '**Porc** é a carne de porco. O "c" é mudo: soa igual a **port**.',
        blocks: [
          block('Carne ou bicho?', 'Para o animal, o dia a dia prefere cochon.', [
            ['du **porc**', 'carne de porco'],
            ['un **cochon**', 'um porco'],
          ]),
        ],
      },
    }),
    s('bœuf', 'noun', {
      definition: 'animal de ferme, ou sa viande rouge',
      definitionPt: 'animal de fazenda, ou a sua carne vermelha',
      translationPt: 'boi; carne bovina', english: 'beef; ox', gender: 'm', topics: ['food', 'animals'],
      examples: [
        x('Un steak de ____, bien cuit.', 'bœuf', 'Um bife de boi, bem passado.'),
        x('Le ____ coûte cher ici.', 'bœuf', 'Carne de boi custa caro aqui.'),
        x('Les ____ tirent la charrette.', 'bœufs', 'Os bois puxam a carroça.'),
      ],
      explanation: {
        lead: '**Bœuf** é "boi" e "carne de boi". O "f" se ouve no singular.',
        blocks: [
          block('O plural engana', 'No plural, o "f" some.', [
            ['un **bœuf**', 'um boi', 'œ̃ bœf'],
            ['des **bœufs**', 'bois', 'de bø'],
          ]),
        ],
      },
    }),
    s('soupe', 'noun', {
      definition: 'plat liquide et chaud avec des légumes',
      definitionPt: 'prato líquido e quente com legumes',
      translationPt: 'sopa', english: 'soup', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ est trop salée.', 'soupe', 'A sopa está salgada demais.'),
        x('Elle fait une ____ de poisson.', 'soupe', 'Ela faz uma sopa de peixe.'),
        x('Les ____ de ma mère me manquent.', 'soupes', 'Sinto falta das sopas da minha mãe.'),
      ],
      explanation: {
        lead: '**Soupe** é "sopa". O nosso "o" virou **"ou"**.',
        blocks: [
          block('À mesa!', 'O jeito caseiro de chamar para comer.', [
            ['à la **soupe** !', 'está na mesa!'],
          ]),
        ],
      },
    }),
    s('recette', 'noun', {
      definition: 'explications pour faire un plat',
      definitionPt: 'explicações para fazer um prato',
      translationPt: 'receita', english: 'recipe', gender: 'f', topics: ['food'],
      examples: [
        x('Donne-moi ta ____ !', 'recette', 'Me dê a sua receita!', 'i'),
        x('Cette ____ vient de ma tante.', 'recette', 'Esta receita é da minha tia.'),
        x("J'essaie des ____ créoles.", 'recettes', 'Eu testo receitas crioulas.'),
      ],
      explanation: {
        lead: '**Recette** é a receita de cozinha. A do médico é **ordonnance**.',
        blocks: [
          block('Duas receitas', 'Não leve a errada à farmácia.', [
            ['une **recette**', 'uma receita (de comida)'],
            ['une **ordonnance**', 'uma receita (médica)', 'yn ɔʁdɔnɑ̃s'],
          ]),
        ],
      },
    }),
    s('farine', 'noun', {
      definition: 'poudre blanche pour faire le pain',
      definitionPt: 'pó branco para fazer pão',
      translationPt: 'farinha', english: 'flour', gender: 'f', topics: ['food'],
      examples: [
        x('Il faut deux cents grammes de ____.', 'farine', 'São necessários duzentos gramas de farinha.'),
        x("Il n'y a plus de ____.", 'farine', 'Acabou a farinha.'),
        x("J'ai de la ____ sur le nez ?", 'farine', 'Estou com farinha no nariz?'),
      ],
      explanation: {
        lead: '**Farine** é "farinha". O "nh" virou "n" simples.',
        blocks: [
          block('Farinha de mandioca', 'Nas Antilhas também tem!', [
            ['la **farine** de manioc', 'a farinha de mandioca'],
          ]),
        ],
      },
    }),
    s('beurre', 'noun', {
      definition: 'matière jaune faite avec du lait',
      definitionPt: 'matéria amarela feita com leite',
      translationPt: 'manteiga', english: 'butter', gender: 'm', topics: ['food'],
      examples: [
        x("Du pain et du ____, c'est tout.", 'beurre', 'Pão e manteiga, é só isso.'),
        x('Le ____ a fondu au soleil.', 'beurre', 'A manteiga derreteu no sol.', 'pc'),
        x('Tu mets trop de ____.', 'beurre', 'Você põe manteiga demais.'),
      ],
      explanation: {
        lead: '**Beurre** é "manteiga" e é masculino: le beurre.',
        blocks: [
          block('Olho roxo', 'O francês vê "manteiga preta".', [
            ['un œil au **beurre** noir', 'um olho roxo', 'œ̃n‿œj o bœʁ nwaʁ'],
          ]),
        ],
      },
    }),
    s('huile', 'noun', {
      definition: 'liquide gras pour cuisiner',
      definitionPt: 'líquido gorduroso para cozinhar',
      translationPt: 'óleo, azeite', english: 'oil', gender: 'f', topics: ['food'],
      examples: [
        x("Une cuillère d'____ suffit.", 'huile', 'Uma colher de óleo basta.'),
        x("L'____ est trop chaude.", 'huile', 'O óleo está quente demais.'),
        x("Elle collectionne des ____ d'olive.", 'huiles', 'Ela coleciona azeites.'),
      ],
      explanation: {
        lead: '**Huile** é "óleo". O "h" é mudo e o **"ui"** é um som só.',
        blocks: [
          block('Azeite', 'É o óleo "de azeitona".', [
            ["l'**huile** d'olive", 'o azeite', 'lɥil dɔliv'],
          ]),
        ],
      },
    }),
    s('poivre', 'noun', {
      definition: 'poudre noire ou grise qui pique un peu',
      definitionPt: 'pó preto ou cinza que arde um pouco',
      translationPt: 'pimenta-do-reino', english: 'black pepper', gender: 'm', topics: ['food'],
      examples: [
        x("Le sel et le ____, s'il te plaît.", 'poivre', 'O sal e a pimenta-do-reino, por favor.'),
        x('Ça manque de ____.', 'poivre', 'Falta pimenta-do-reino.'),
        x('Je mets du ____ partout.', 'poivre', 'Eu ponho pimenta-do-reino em tudo.'),
      ],
      explanation: {
        lead: '**Poivre** é a pimenta do pimenteiro. A que arde de verdade é **piment**.',
        blocks: [
          block('Três que confundem', 'Uma é pó, uma arde, uma é doce.', [
            ['le **poivre**', 'a pimenta-do-reino'],
            ['le **piment**', 'a pimenta (ardida)'],
            ['le **poivron**', 'o pimentão'],
          ]),
        ],
      },
    }),
    s('miel', 'noun', {
      definition: 'liquide doré et sucré fait par les abeilles',
      definitionPt: 'líquido dourado e doce feito pelas abelhas',
      translationPt: 'mel', english: 'honey', gender: 'm', topics: ['food'],
      examples: [
        x('Un thé avec du ____ pour ta gorge.', 'miel', 'Um chá com mel para a sua garganta.'),
        x('Ce ____ sent la fleur.', 'miel', 'Este mel tem cheiro de flor.'),
        x('Les ours adorent le ____.', 'miel', 'Os ursos adoram mel.'),
      ],
      explanation: {
        lead: '**Miel** é "mel". O francês pôs um "i": "mi-él".',
        blocks: [
          block('Mel e céu', 'O mesmo "i" aparece nos dois.', [
            ['le m**i**el', 'o mel'],
            ['le c**i**el', 'o céu'],
          ]),
        ],
      },
    }),
    s('chocolat', 'noun', {
      definition: 'aliment brun et sucré fait avec du cacao',
      definitionPt: 'alimento marrom e doce feito com cacau',
      translationPt: 'chocolate', english: 'chocolate', gender: 'm', topics: ['food'],
      examples: [
        x("Une glace au ____, s'il vous plaît.", 'chocolat', 'Um sorvete de chocolate, por favor.'),
        x('Il a fini tous les ____.', 'chocolats', 'Ele acabou com todos os chocolates.', 'pc'),
        x('Le ____ fond avec cette chaleur.', 'chocolat', 'O chocolate derrete com este calor.'),
      ],
      explanation: {
        lead: '**Chocolat** é "chocolate". O "t" é mudo: "chô-cô-lá".',
        blocks: [
          block('De chocolate: au', 'O sabor vem com à, au.', [
            ['un gâteau **au chocolat**', 'um bolo de chocolate'],
          ]),
        ],
      },
    }),
    s('dessert', 'noun', {
      definition: 'plat sucré à la fin du repas',
      definitionPt: 'prato doce no fim da refeição',
      translationPt: 'sobremesa', english: 'dessert', gender: 'm', topics: ['food'],
      examples: [
        x('Tu prends un ____ ?', 'dessert', 'Você vai querer sobremesa?'),
        x('Les ____ sont faits maison.', 'desserts', 'As sobremesas são feitas em casa.'),
        x('Comme ____, il y a du flan coco.', 'dessert', 'De sobremesa, tem pudim de coco.'),
      ],
      explanation: {
        lead: '**Dessert** é "sobremesa". Com **um "s"**, é "deserto".',
        blocks: [
          block('Um "s" ou dois?', 'Dois "s" soam "ss"; um só soa "z".', [
            ['le de**ss**ert', 'a sobremesa', 'lə desɛʁ'],
            ['le dé**s**ert', 'o deserto', 'lə dezɛʁ'],
          ]),
        ],
      },
    }),
    s('cuillère', 'noun', {
      definition: 'objet pour manger la soupe',
      definitionPt: 'objeto para tomar sopa',
      translationPt: 'colher', english: 'spoon', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('Il me manque une ____.', 'cuillère', 'Está faltando uma colher para mim.'),
        x('Goûte avec cette ____.', 'cuillère', 'Prove com esta colher.', 'i'),
        x('Ajoutez deux ____ de sucre.', 'cuillères', 'Acrescentem duas colheres de açúcar.', 'i'),
      ],
      explanation: {
        lead: '**Cuillère** é "colher". Soa "cüi-iér". Também se escreve cuiller.',
        blocks: [
          block('Os talheres', 'O trio da mesa.', [
            ['une **cuillère**', 'uma colher'],
            ['une **fourchette**', 'um garfo'],
            ['un **couteau**', 'uma faca'],
          ]),
        ],
      },
    }),
    s('fourchette', 'noun', {
      definition: 'objet avec des dents pour prendre la nourriture',
      definitionPt: 'objeto com dentes para pegar a comida',
      translationPt: 'garfo', english: 'fork', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('La ____ est à gauche.', 'fourchette', 'O garfo fica à esquerda.'),
        x('On mange le crabe sans ____.', 'fourchette', 'A gente come caranguejo sem garfo.'),
        x('Il manque deux ____.', 'fourchettes', 'Faltam dois garfos.'),
      ],
      explanation: {
        lead: '**Fourchette** é "garfo". É a "pequena forca" (fourche), de feno.',
        blocks: [
          block('Bom de garfo', 'O elogio é o mesmo.', [
            ['avoir un bon coup de **fourchette**', 'ser bom de garfo'],
          ]),
        ],
      },
    }),
    s('casserole', 'noun', {
      definition: 'objet rond pour cuire, avec un long manche',
      definitionPt: 'objeto redondo para cozinhar, com um cabo comprido',
      translationPt: 'panela', english: 'saucepan', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('La ____ est sur le feu.', 'casserole', 'A panela está no fogo.'),
        x('Prends la grande ____.', 'casserole', 'Pegue a panela grande.', 'i'),
        x('Il lave les ____.', 'casseroles', 'Ele lava as panelas.'),
      ],
      explanation: {
        lead: 'Falso amigo: **casserole** é "panela". A "caçarola" de barro é cocotte.',
        blocks: [
          block('Panela e frigideira', 'Uma funda, outra rasa.', [
            ['une **casserole**', 'uma panela'],
            ['une **poêle**', 'uma frigideira', 'yn pwal'],
          ]),
        ],
      },
    }),
    s('four', 'noun', {
      definition: 'appareil très chaud pour cuire le pain',
      definitionPt: 'aparelho muito quente para assar pão',
      translationPt: 'forno', english: 'oven', gender: 'm', topics: ['home'],
      examples: [
        x('Mets le gâteau au ____.', 'four', 'Ponha o bolo no forno.', 'i'),
        x('Le ____ est trop chaud.', 'four', 'O forno está quente demais.'),
        x('Il y a deux ____ dans la boulangerie.', 'fours', 'Há dois fornos na padaria.'),
      ],
      explanation: {
        lead: '**Four** é "forno". Daí vem o **petit-four**, o docinho.',
        blocks: [
          block('Micro-ondas', 'É o "micro".', [
            ['le **micro-ondes**', 'o micro-ondas', 'lə mikʁoɔ̃d'],
          ]),
        ],
      },
    }),
    s('frigo', 'noun', {
      definition: 'appareil froid pour garder la nourriture',
      definitionPt: 'aparelho frio para guardar a comida',
      translationPt: 'geladeira', english: 'fridge', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ est vide !', 'frigo', 'A geladeira está vazia!'),
        x('Remets le lait au ____.', 'frigo', 'Ponha o leite de volta na geladeira.', 'i'),
        x('Leurs ____ sont toujours pleins.', 'frigos', 'As geladeiras deles estão sempre cheias.'),
      ],
      explanation: {
        lead: '**Frigo** é a "geladeira" na conversa. Vem de réfrigérateur.',
        blocks: [
          block('Palavras cortadas', 'O francês adora encurtar.', [
            ['**frigo**', 'réfrigérateur: geladeira'],
            ['**resto**', 'restaurant: restaurante'],
            ['**ciné**', 'cinéma: cinema'],
          ]),
        ],
      },
    }),
    s('sucré', 'adjective', {
      definition: 'qui a le goût du miel ou du bonbon',
      definitionPt: 'que tem gosto de mel ou de bala',
      translationPt: 'doce, açucarado', english: 'sweet', topics: ['food', 'descriptions'],
      antonym: ['salé', 'salgado'],
      examples: [
        x('Ce jus est trop ____.', 'sucré', 'Este suco é doce demais.'),
        x("J'aime les crêpes ____.", 'sucrées', 'Eu gosto de crepes doces.'),
        x('Tu es plutôt salé ou ____ ?', 'sucré', 'Você é mais de salgado ou de doce?'),
      ],
      explanation: {
        lead: '**Sucré** é "doce" no gosto. **Doux** é "doce" no jeito, suave.',
        blocks: [
          block('Dois doces', 'A comida e a pessoa.', [
            ['un café **sucré**', 'um café doce'],
            ['un homme **doux**', 'um homem doce'],
          ]),
        ],
      },
    }),
    s('épicé', 'adjective', {
      definition: 'qui brûle un peu la bouche',
      definitionPt: 'que queima um pouco a boca',
      translationPt: 'apimentado, bem temperado', english: 'spicy', topics: ['food', 'descriptions'],
      examples: [
        x("C'est très ____ !", 'épicé', 'É muito apimentado!'),
        x('Je préfère la cuisine ____.', 'épicée', 'Eu prefiro comida apimentada.'),
        x('Ces plats sont peu ____.', 'épicés', 'Estes pratos são pouco apimentados.'),
      ],
      explanation: {
        lead: '**Épicé** é "apimentado". Para "arde", a conversa usa **ça pique**.',
        blocks: [
          block('Arde muito?', 'A pergunta que salva a língua.', [
            ['ça **pique** beaucoup ?', 'arde muito?'],
          ]),
        ],
      },
    }),
    s('mûr', 'adjective', {
      definition: 'prêt à être mangé (fruit) ; aussi, qui agit comme un adulte',
      definitionPt: 'pronto para ser comido (fruta); também, que age como adulto',
      translationPt: 'maduro', english: 'ripe; mature', topics: ['food', 'descriptions'],
      antonym: ['vert', 'verde'],
      examples: [
        x("Cet avocat n'est pas ____.", 'mûr', 'Este abacate não está maduro.'),
        x('Choisis une mangue bien ____.', 'mûre', 'Escolha uma manga bem madura.', 'i'),
        x('Elle est très ____ pour son âge.', 'mûre', 'Ela é muito madura para a idade.'),
      ],
      explanation: {
        lead: '**Mûr** é "maduro", com acento. Sem ele, **mur** é "parede".',
        blocks: [
          block('Só o acento muda', 'O som é o mesmo.', [
            ['un fruit m**û**r', 'uma fruta madura'],
            ['un m**u**r', 'uma parede'],
          ]),
        ],
      },
    }),
    s('cru', 'adjective', {
      definition: 'pas cuit',
      definitionPt: 'não cozido',
      translationPt: 'cru', english: 'raw', topics: ['food', 'descriptions'],
      antonym: ['cuit', 'cozido'],
      examples: [
        x('Le poisson ____ est délicieux ici.', 'cru', 'O peixe cru é delicioso aqui.'),
        x('Je mange la carotte ____.', 'crue', 'Eu como cenoura crua.'),
        x('Ces légumes sont encore ____.', 'crus', 'Estes legumes ainda estão crus.'),
      ],
      explanation: {
        lead: '**Cru** é "cru". Também é "acreditado", de croire: j\'ai cru.',
        blocks: [
          block('O ponto da carne', 'Do quase cru ao bem passado.', [
            ['**bleu**', 'quase cru'],
            ['**saignant**', 'malpassado'],
            ['à **point**', 'ao ponto'],
            ['bien **cuit**', 'bem passado'],
          ]),
        ],
      },
    }),
    s('amer', 'adjective', {
      definition: 'qui a le goût du café sans sucre',
      definitionPt: 'que tem gosto de café sem açúcar',
      translationPt: 'amargo', english: 'bitter', topics: ['food', 'descriptions'],
      antonym: ['sucré', 'doce'],
      examples: [
        x('Ce café est ____.', 'amer', 'Este café está amargo.'),
        x('Cette bière est trop ____.', 'amère', 'Esta cerveja é amarga demais.'),
        x('Certaines feuilles sont ____.', 'amères', 'Algumas folhas são amargas.'),
      ],
      explanation: {
        lead: '**Amer** é "amargo". O "r" se ouve: "a-mér".',
        blocks: [
          block('Os gostos', 'Quatro na ponta da língua.', [
            ['**sucré**, **salé**', 'doce, salgado'],
            ['**acide**, **amer**', 'ácido, amargo'],
          ]),
        ],
      },
    }),
    s('gras', 'adjective', {
      definition: "avec beaucoup d'huile ou de beurre",
      definitionPt: 'com muito óleo ou muita manteiga',
      translationPt: 'gorduroso', english: 'fatty, greasy', topics: ['food', 'descriptions'],
      antonym: ['maigre', 'magro'],
      examples: [
        x('Ces frites sont trop ____.', 'grasses', 'Estas batatas fritas são gordurosas demais.'),
        x('Le porc est une viande ____.', 'grasse', 'O porco é uma carne gordurosa.'),
        x('Écris le titre en ____.', 'gras', 'Escreva o título em negrito.', 'i'),
      ],
      explanation: {
        lead: '**Gras** é "gorduroso". Pessoa gorda é **gros**. O "s" é mudo.',
        blocks: [
          block('Negrito', 'Letra "gorda".', [
            ['en **gras**', 'em negrito'],
          ]),
          block('Dormir até tarde', 'A "manhã gorda" do domingo.', [
            ['faire la **grasse** matinée', 'dormir até tarde'],
          ]),
        ],
      },
    }),
    s('tiède', 'adjective', {
      definition: 'entre le chaud et le froid',
      definitionPt: 'entre o quente e o frio',
      translationPt: 'morno', english: 'lukewarm', topics: ['descriptions'],
      examples: [
        x('Le lait est ____.', 'tiède', 'O leite está morno.'),
        x('La salade se mange ____.', 'tiède', 'A salada se come morna.'),
        x("Lavez-vous avec de l'eau ____.", 'tiède', 'Lavem-se com água morna.', 'i'),
      ],
      explanation: {
        lead: '**Tiède** é "morno". O nosso "tépido" é o primo de terno e gravata.',
        blocks: [
          block('Do gelado ao quente', 'A escada inteira.', [
            ['**glacé**', 'gelado'],
            ['**froid**', 'frio'],
            ['**tiède**', 'morno'],
            ['**chaud**', 'quente'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Bon appétit !', {
      definition: 'souhait avant de manger',
      definitionPt: 'para desejar uma boa refeição',
      translationPt: 'bom apetite!', english: 'Enjoy your meal!', topics: ['food', 'greetings'],
      example: { text: 'Le plat est servi. Bon ____ !', answer: 'appétit', wrong: ['appareil', 'accident', 'ascenseur'], pt: 'O prato está servido. Bom apetite!' },
      explanation: {
        lead: 'Diz-se antes da primeira garfada, até para desconhecidos na mesa ao lado.',
        blocks: [
          block('Cole as palavras', 'O "n" de bon passa para a frente.', [
            ['**bon appétit** !', 'bom apetite!', 'bɔn‿apeti'],
            ['merci, vous **aussi**', 'obrigado, igualmente'],
          ]),
        ],
      },
    }),
    p("Ça a l'air bon !", {
      definition: 'compliment quand on voit ou sent un plat',
      definitionPt: 'para elogiar um prato antes de provar',
      translationPt: 'parece gostoso!', english: 'That looks good!', topics: ['food', 'descriptions'],
      example: { text: "Mmm, ça a l'____ bon ! C'est quoi ?", answer: 'air', wrong: ['or', 'âge', 'eau'], pt: 'Hum, parece gostoso! O que é?' },
      explanation: {
        lead: 'Ao pé da letra, "isso tem o ar bom". **Avoir l\'air** é "parecer".',
        blocks: [
          block("Avoir l'air", 'Vale para comida, gente e plano.', [
            ["ça a l'**air** facile", 'parece fácil'],
            ["tu as l'**air** fatigué", 'você parece cansado', 'ty a lɛʁ fatiɡe'],
          ]),
        ],
      },
    }),
    p("J'ai une faim de loup !", {
      definition: 'on le dit quand on veut manger beaucoup',
      definitionPt: 'quando se está com muita fome',
      translationPt: 'estou morrendo de fome!', english: "I'm starving!", topics: ['food', 'health'],
      example: { text: "On mange quand ? J'ai une faim de ____ !", answer: 'loup', wrong: ['chat', 'canard', 'mouton'], pt: 'Quando a gente come? Estou morrendo de fome!' },
      explanation: {
        lead: 'Ao pé da letra, "tenho uma fome de lobo". O "p" de loup é mudo.',
        blocks: [
          block('O lobo e a fome', 'Só com fome; sede não tem bicho.', [
            ["j'ai **faim**", 'estou com fome'],
            ["j'ai une **faim de loup**", 'estou com fome de leão'],
          ]),
        ],
      },
    }),
    p("C'est combien ?", {
      definition: 'question pour demander un prix',
      definitionPt: 'para perguntar o preço',
      translationPt: 'quanto custa?', english: 'How much is it?', topics: ['money'],
      example: { text: "Ces mangues, c'est ____ ?", answer: 'combien', wrong: ['comment', 'pourquoi', 'quand'], pt: 'Estas mangas, quanto custam?' },
      explanation: {
        lead: 'A pergunta de preço mais simples e mais usada na feira.',
        blocks: [
          block('Três jeitos', 'Do rápido ao completo.', [
            ["c'est **combien** ?", 'quanto é?'],
            ['ça fait **combien** ?', 'quanto deu tudo?'],
            ['**combien** ça coûte ?', 'quanto custa?'],
          ]),
        ],
      },
    }),
    p('Et avec ceci ?', {
      definition: 'question du vendeur pour savoir si on veut autre chose',
      definitionPt: 'quando o vendedor quer saber se você vai levar mais alguma coisa',
      translationPt: 'mais alguma coisa?', english: 'Anything else?', topics: ['money', 'communication'],
      example: { text: 'Un kilo de tomates. Et avec ____ ?', answer: 'ceci', wrong: ['personne', 'lequel', 'rien'], pt: 'Um quilo de tomates. Mais alguma coisa?' },
      explanation: {
        lead: 'Ao pé da letra, "e com isto?". Você vai ouvir em toda feira e padaria.',
        blocks: [
          block('Como responder', 'Para encerrar a compra.', [
            ['ce sera **tout**, merci', 'é só isso, obrigado'],
            ['**et aussi** du pain', 'e pão também'],
          ]),
        ],
      },
    }),
  ],
}
