import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 18: Les Saintes. A tiny archipelago by boat: fishing, sailing and swimming, sea animals, and
// how to describe water, sand and sky.

const s = frenchSense('A2')

export const phase18: Phase = {
  id: 'fr:a2:06',
  number: 18,
  cefr: 'A2',
  city: 'Les Saintes',
  region: 'Guadalupe',
  arrival: 'Uma baía redonda, casinhas de telhado vermelho e barcos coloridos na areia. Em Les Saintes você solta as cordas, mergulha com as tartarugas e aprende a falar francês com gosto de sal.',
  senses: [
    s('naviguer', 'verb', {
      definition: "voyager en bateau ; aussi, aller d'un site à l'autre",
      definitionPt: 'viajar de barco; também, ir de um site a outro',
      translationPt: 'navegar', english: 'to sail; to browse', topics: ['actions', 'transport'],
      examples: [
        x('On ____ entre deux îles.', 'navigue', 'A gente navega entre duas ilhas.'),
        x('Il a ____ toute sa vie.', 'navigué', 'Ele navegou a vida toda.', 'pc'),
        x('Nous ____ avec les étoiles.', 'naviguions', 'Nós navegávamos pelas estrelas.', 'im'),
      ],
      explanation: {
        lead: '**Naviguer** é "navegar". O "u" não se ouve: só segura o "g" duro.',
        blocks: [
          block('No mar e na internet', 'O mesmo verbo, como em português.', [
            ['**naviguer** en mer', 'navegar no mar'],
            ['**naviguer** sur Internet', 'navegar na internet', 'naviɡe syʁ ɛ̃tɛʁnɛt'],
          ]),
        ],
      },
    }),
    s('pêcher', 'verb', {
      definition: 'prendre des poissons',
      definitionPt: 'pegar peixes',
      translationPt: 'pescar', english: 'to fish', topics: ['actions', 'hobbies'],
      examples: [
        x('Ils ____ avant le lever du soleil.', 'pêchent', 'Eles pescam antes do nascer do sol.'),
        x("J'ai ____ un poisson énorme.", 'pêché', 'Eu pesquei um peixe enorme.', 'pc'),
        x('Mon père ____ ici, enfant.', 'pêchait', 'Meu pai pescava aqui quando criança.', 'im'),
      ],
      explanation: {
        lead: '**Pêcher** é "pescar". O chapéu do **"ê"** esconde o "s".',
        blocks: [
          block('Pescar ou pecar?', 'Só o acento muda.', [
            ['p**ê**cher', 'pescar'],
            ['p**é**cher', 'pecar'],
          ]),
          block('Pêssego e pesca', 'A mesma palavra, a mesma escrita.', [
            ['une **pêche**', 'um pêssego'],
            ['la **pêche**', 'a pesca'],
          ]),
        ],
      },
    }),
    s('plonger', 'verb', {
      definition: "aller sous l'eau, la tête la première",
      definitionPt: 'ir para baixo da água, de cabeça',
      translationPt: 'mergulhar', english: 'to dive', topics: ['actions', 'sports'],
      examples: [
        x('Elle ____ du bateau.', 'plonge', 'Ela mergulha do barco.'),
        x('Nous ____ avec des tortues.', 'plongeons', 'Nós mergulhamos com tartarugas.'),
        x('Tu as déjà ____ la nuit ?', 'plongé', 'Você já mergulhou à noite?', 'pc'),
      ],
      explanation: {
        lead: '**Plonger** é "mergulhar". Com nous, ganha um "e": nous plongeons.',
        blocks: [
          block('Mergulho com cilindro ou snorkel', 'Dois passeios bem diferentes.', [
            ['la **plongée**', 'o mergulho (com cilindro)'],
            ['un **tuba**', 'um snorkel'],
          ]),
          block('Lavar pratos', 'No restaurante, faire la plonge é lavar louça.', [
            ['faire la **plonge**', 'lavar pratos (como trabalho)'],
          ]),
        ],
      },
    }),
    s('flotter', 'verb', {
      definition: "rester sur l'eau sans aller au fond",
      definitionPt: 'ficar sobre a água sem ir ao fundo',
      translationPt: 'flutuar, boiar', english: 'to float', topics: ['actions'],
      antonym: ['couler', 'afundar'],
      examples: [
        x('Une noix de coco ____ près du bateau.', 'flotte', 'Um coco boia perto do barco.'),
        x('Les bouteilles vides ____.', 'flottent', 'As garrafas vazias boiam.'),
        x("Son chapeau ____ sur l'eau.", 'flottait', 'O chapéu dele boiava na água.', 'im'),
      ],
      explanation: {
        lead: '**Flotter** é "boiar". Lembre de "flutuar" e de "frota".',
        blocks: [
          block('Boia', 'Para criança ou para barco, há duas palavras.', [
            ['une **bouée**', 'uma boia'],
            ['il **flotte**', 'ele boia'],
          ]),
        ],
      },
    }),
    s('couler', 'verb', {
      definition: "aller au fond de l'eau ; aussi, avancer (une rivière)",
      definitionPt: 'ir para o fundo da água; também, correr (um rio)',
      translationPt: 'afundar; escorrer', english: 'to sink; to flow', topics: ['actions'],
      antonym: ['flotter', 'boiar'],
      examples: [
        x('Le bateau a ____ en 1890.', 'coulé', 'O barco afundou em 1890.', 'pc'),
        x("L'eau ____ entre les pierres.", 'coule', 'A água corre entre as pedras.'),
        x("J'ai le nez qui ____.", 'coule', 'Estou com o nariz escorrendo.'),
      ],
      explanation: {
        lead: '**Couler** é "afundar" para um barco e "escorrer" para um líquido.',
        blocks: [
          block('Afundar ou escorrer?', 'Olhe quem faz a ação.', [
            ['le bateau **coule**', 'o barco afunda'],
            ["l'eau **coule**", 'a água corre'],
          ]),
        ],
      },
    }),
    s('attacher', 'verb', {
      definition: 'fixer avec une corde ; aussi, fermer sa ceinture',
      definitionPt: 'prender com uma corda; também, fechar o cinto',
      translationPt: 'amarrar, prender', english: 'to tie, to fasten', topics: ['actions'],
      antonym: ['détacher', 'soltar'],
      examples: [
        x("____ le bateau, s'il te plaît.", 'Attache', 'Amarre o barco, por favor.', 'i'),
        x('Elle ____ ses cheveux.', 'attache', 'Ela prende o cabelo.'),
        x('Vous avez ____ votre ceinture ?', 'attaché', 'Vocês puseram o cinto?', 'pc'),
      ],
      explanation: {
        lead: '**Attacher** é "amarrar", "prender". Nada a ver com "atacar", que é attaquer.',
        blocks: [
          block('Atacar ou amarrar?', 'O "ch" e o "qu" fazem a diferença.', [
            ['atta**ch**er', 'amarrar'],
            ['atta**qu**er', 'atacar'],
          ]),
          block('Apegado', 'Quem gosta muito "está amarrado".', [
            ['je suis **attaché** à cette île', 'eu sou apegado a esta ilha'],
          ]),
        ],
      },
    }),
    s('glisser', 'verb', {
      definition: 'avancer sans contrôle sur une surface lisse',
      definitionPt: 'avançar sem controle sobre uma superfície lisa',
      translationPt: 'escorregar, deslizar', english: 'to slip, to slide', topics: ['actions'],
      examples: [
        x('Attention, ça ____ !', 'glisse', 'Cuidado, está escorregando!'),
        x("J'ai ____ sur une algue.", 'glissé', 'Eu escorreguei numa alga.', 'pc'),
        x("Le voilier ____ sur l'eau.", 'glisse', 'O veleiro desliza sobre a água.'),
      ],
      explanation: {
        lead: '**Glisser** é "escorregar" e "deslizar". Escorregadio é **glissant**.',
        blocks: [
          block('Na placa do chão molhado', 'O aviso clássico.', [
            ['sol **glissant**', 'piso escorregadio'],
          ]),
        ],
      },
    }),
    s('admirer', 'verb', {
      definition: "regarder avec plaisir ; aussi, trouver quelqu'un formidable",
      definitionPt: 'olhar com prazer; também, achar alguém incrível',
      translationPt: 'admirar', english: 'to admire', topics: ['feelings'],
      examples: [
        x("On ____ la baie d'en haut.", 'admire', 'A gente admira a baía lá de cima.'),
        x("Je l'____ beaucoup.", 'admire', 'Eu admiro muito essa pessoa.'),
        x('Ils ont ____ le coucher du soleil.', 'admiré', 'Eles admiraram o pôr do sol.', 'pc'),
      ],
      explanation: {
        lead: '**Admirer** é "admirar". Fácil: só cuide do final "ê".',
        blocks: [
          block('De tirar o fôlego', 'Quem admira pode dizer isto.', [
            ["c'est **magnifique** !", 'é magnífico!'],
          ]),
        ],
      },
    }),
    s('ramasser', 'verb', {
      definition: 'prendre ce qui est par terre',
      definitionPt: 'pegar o que está no chão',
      translationPt: 'catar, recolher', english: 'to pick up', topics: ['actions'],
      examples: [
        x('Les enfants ____ des coquillages.', 'ramassent', 'As crianças catam conchas.'),
        x('____ tes affaires !', 'Ramasse', 'Recolha as suas coisas!', 'i'),
        x("J'ai ____ trois noix de coco.", 'ramassé', 'Eu catei três cocos.', 'pc'),
      ],
      explanation: {
        lead: '**Ramasser** é pegar do chão. Pegar da árvore é **cueillir**.',
        blocks: [
          block('Do chão ou da árvore?', 'O português diz "colher" ou "catar".', [
            ['**ramasser** des coquillages', 'catar conchas'],
            ['**cueillir** des fleurs', 'colher flores'],
          ]),
        ],
      },
    }),
    s('briller', 'verb', {
      definition: 'donner de la lumière',
      definitionPt: 'dar luz',
      translationPt: 'brilhar', english: 'to shine', topics: ['nature'],
      examples: [
        x('Le soleil ____ depuis ce matin.', 'brille', 'O sol brilha desde hoje de manhã.'),
        x('La mer ____ sous la lune.', 'brillait', 'O mar brilhava sob a lua.', 'im'),
        x('Tes yeux ____ !', 'brillent', 'Seus olhos estão brilhando!'),
      ],
      explanation: {
        lead: '**Briller** é "brilhar". O nosso "lh" vira **"ll"**, que soa "i".',
        blocks: [
          block('O "lh" e o "ill"', 'O par funciona sempre.', [
            ['bri**ll**er', 'brilhar'],
            ['fi**ll**e', 'filha'],
            ['feui**ll**e', 'folha'],
          ]),
        ],
      },
    }),
    s('bouger', 'verb', {
      definition: 'changer de place, faire un mouvement',
      definitionPt: 'mudar de lugar, fazer um movimento',
      translationPt: 'mexer-se', english: 'to move', topics: ['actions'],
      examples: [
        x('Ne ____ pas, je prends la photo.', 'bouge', 'Não se mexa, vou tirar a foto.', 'i'),
        x('Le bateau ____ trop.', 'bouge', 'O barco balança demais.'),
        x('Rien ne ____ sur la plage.', 'bougeait', 'Nada se mexia na praia.', 'im'),
      ],
      explanation: {
        lead: '**Bouger** é "mexer-se". O francês não usa "se" aqui.',
        blocks: [
          block('Não se mexa!', 'Sem "te" nem "se".', [
            ['ne **bouge** pas !', 'não se mexa!'],
          ]),
          block('Vamos?', 'Na gíria, "se mexer" é sair.', [
            ['on **bouge** ?', 'vamos nessa?'],
          ]),
        ],
      },
    }),
    s('sécher', 'verb', {
      definition: 'rendre sec ou devenir sec',
      definitionPt: 'deixar seco ou ficar seco',
      translationPt: 'secar', english: 'to dry', topics: ['actions'],
      antonym: ['mouiller', 'molhar'],
      examples: [
        x('Le linge ____ au vent.', 'sèche', 'A roupa seca ao vento.'),
        x('____-vous avec cette serviette.', 'Séchez', 'Seque-se com esta toalha.', 'i'),
        x('Les filets ____ sur le sable.', 'séchaient', 'As redes secavam na areia.', 'im'),
      ],
      explanation: {
        lead: '**Sécher** é "secar". O acento muda: je sèche, nous séchons.',
        blocks: [
          block('Matar aula', 'Na escola, "secar" a aula é não ir.', [
            ['**sécher** les cours', 'matar aula'],
          ]),
        ],
      },
    }),
    s('jeter', 'verb', {
      definition: 'envoyer loin de soi ; aussi, mettre à la poubelle',
      definitionPt: 'mandar para longe de si; também, pôr no lixo',
      translationPt: 'jogar (fora)', english: 'to throw (away)', topics: ['actions'],
      antonym: ['garder', 'guardar'],
      examples: [
        x('Ne ____ rien à la mer.', 'jetez', 'Não joguem nada no mar.', 'i'),
        x("Il ____ le filet à l'eau.", 'jette', 'Ele joga a rede na água.'),
        x("J'ai ____ tes vieilles chaussures.", 'jeté', 'Eu joguei fora os seus sapatos velhos.', 'pc'),
      ],
      explanation: {
        lead: '**Jeter** é "jogar", "jogar fora". Dobra o "t" antes de final mudo.',
        blocks: [
          block('Um "t" ou dois?', 'Como o "l" de appeler.', [
            ['je je**tt**e', 'eu jogo'],
            ['nous je**t**ons', 'nós jogamos'],
          ]),
          block('Dar uma olhada', 'O francês "joga" um olho.', [
            ['**jeter** un œil', 'dar uma olhada', 'ʒəte œ̃n‿œj'],
          ]),
        ],
      },
    }),
    s('rater', 'verb', {
      definition: 'arriver trop tard pour prendre ; aussi, ne pas réussir',
      definitionPt: 'chegar tarde demais para pegar; também, não conseguir',
      translationPt: 'perder; errar', english: 'to miss; to fail', topics: ['actions', 'transport'],
      antonym: ['réussir', 'conseguir'],
      examples: [
        x('Dépêche-toi, on va ____ le bateau !', 'rater', 'Corra, a gente vai perder o barco!', 'inf'),
        x('Elle a ____ son permis.', 'raté', 'Ela não passou na prova da carteira.', 'pc'),
        x('Tu ____ toujours le début du film.', 'rates', 'Você sempre perde o começo do filme.'),
      ],
      explanation: {
        lead: '**Rater** é "perder" o ônibus, a prova, a chance. Perder um objeto é **perdre**.',
        blocks: [
          block('Dois "perder"', 'O que passou e o que sumiu.', [
            ["j'ai **raté** le bus", 'eu perdi o ônibus'],
            ["j'ai **perdu** mes clés", 'eu perdi as chaves'],
          ]),
        ],
      },
    }),
    s('apporter', 'verb', {
      definition: 'prendre une chose et venir avec',
      definitionPt: 'pegar uma coisa e vir com ela',
      translationPt: 'trazer (algo)', english: 'to bring', topics: ['actions'],
      antonym: ['emporter', 'levar'],
      examples: [
        x('____ ta serviette.', 'Apporte', 'Traga a sua toalha.', 'i'),
        x("J'ai ____ des gâteaux au coco.", 'apporté', 'Eu trouxe bolinhos de coco.', 'pc'),
        x('Le vent ____ la pluie.', 'apporte', 'O vento traz a chuva.'),
      ],
      explanation: {
        lead: '**Apporter** é "trazer" uma **coisa**. Trazer uma pessoa é **amener**.',
        blocks: [
          block('Trazer e levar', 'O francês separa a direção.', [
            ["j'**apporte** le vin", 'eu trago o vinho'],
            ["j'**emporte** le vin", 'eu levo o vinho'],
          ]),
        ],
      },
    }),
    s('là-dedans', 'adverb', {
      definition: "à l'intérieur de cet endroit",
      definitionPt: 'no interior desse lugar',
      translationPt: 'aí dentro', english: 'in there', topics: ['places'],
      examples: [
        x('Il y a quoi, ____ ?', 'là-dedans', 'O que tem aí dentro?', 'p', { wrong: ['personne', 'très', 'rien'] }),
        x('Je ne nage pas ____ !', 'là-dedans', 'Eu não nado aí dentro!', 'p', { wrong: ['personne', 'très', 'rien'] }),
        x('Mets le crabe ____.', 'là-dedans', 'Ponha o caranguejo aí dentro.', 'i', { wrong: ['personne', 'très', 'rien'] }),
      ],
      explanation: {
        lead: '**Là-dedans** aponta para dentro de algo: da caixa, da água, da bolsa.',
        blocks: [
          block('Mais dois iguais', 'Troque o fim e mude o lugar.', [
            ['**là-dedans**', 'aí dentro'],
            ['**là-dessus**', 'aí em cima'],
            ['**là-dessous**', 'aí embaixo'],
          ]),
        ],
      },
    }),
    s('hors', 'preposition', {
      definition: "à l'extérieur de",
      definitionPt: 'no exterior de',
      translationPt: 'fora de', english: 'outside, out of', topics: ['places'],
      antonym: ['dans', 'dentro de'],
      examples: [
        x("Le poisson ne vit pas ____ de l'eau.", 'hors', 'O peixe não vive fora da água.', 'p', { wrong: ['depuis', 'malgré', 'chez'] }),
        x("L'appareil est ____ service.", 'hors', 'O aparelho está fora de serviço.', 'p', { wrong: ['depuis', 'malgré', 'chez'] }),
        x('Ces fruits sont ____ saison.', 'hors', 'Estas frutas estão fora de época.', 'p', { wrong: ['depuis', 'malgré', 'chez'] }),
      ],
      explanation: {
        lead: '**Hors** é "fora de". O "h" é mudo e o "s" também: soa "ór".',
        blocks: [
          block('Em expressões, sem "de"', 'Fixas, como placas.', [
            ['**hors** service', 'fora de serviço'],
            ['**hors** saison', 'fora de temporada'],
          ]),
          block("Hors-d'œuvre", 'A entrada da refeição: "fora da obra".', [
            ["un **hors-d'œuvre**", 'uma entrada', 'œ̃ ɔʁdœvʁ'],
          ]),
        ],
      },
    }),
    s('durant', 'preposition', {
      definition: "tout le temps d'une action ou d'une période",
      definitionPt: 'todo o tempo de uma ação ou de um período',
      translationPt: 'durante', english: 'during', topics: ['time'],
      synonyms: { pendant: 'durante' },
      examples: [
        x('Ne fumez pas ____ le voyage.', 'durant', 'Não fumem durante a viagem.', 'i', { wrong: ['chez', 'malgré', 'parmi'] }),
        x("____ l'été, l'île est pleine.", 'Durant', 'Durante o verão, a ilha fica cheia.', 'p', { wrong: ['Chez', 'Parmi', 'Sauf'] }),
        x('Il a pêché ____ toute la nuit.', 'durant', 'Ele pescou durante a noite toda.', 'pc', { wrong: ['chez', 'malgré', 'parmi'] }),
      ],
      explanation: {
        lead: '**Durant** é "durante", mais escrito. Na conversa, use **pendant**.',
        blocks: [
          block('Pendant ou durant?', 'O sentido é igual.', [
            ['**pendant** la nuit', 'durante a noite'],
            ['**durant** la nuit', 'durante a noite'],
          ]),
        ],
      },
    }),
    s('baie', 'noun', {
      definition: 'partie de la mer qui entre dans la terre',
      definitionPt: 'parte do mar que entra na terra',
      translationPt: 'baía', english: 'bay', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ des Saintes est célèbre.', 'baie', 'A baía de Les Saintes é famosa.'),
        x('Cinquante bateaux dorment dans la ____.', 'baie', 'Cinquenta barcos dormem na baía.'),
        x('Le guide connaît toutes les ____.', 'baies', 'O guia conhece todas as baías.'),
      ],
      explanation: {
        lead: '**Baie** é "baía". Soa "bé", bem curta.',
        blocks: [
          block('Também é frutinha', 'Amora e mirtilo são "baies".', [
            ['les **baies** rouges', 'as frutas vermelhas'],
          ]),
        ],
      },
    }),
    s('voilier', 'noun', {
      definition: 'bateau qui avance avec le vent',
      definitionPt: 'barco que anda com o vento',
      translationPt: 'veleiro', english: 'sailboat', gender: 'm', topics: ['transport'],
      examples: [
        x('Ce ____ vient de Bretagne.', 'voilier', 'Este veleiro vem da Bretanha.'),
        x('Il vit seul sur son ____.', 'voilier', 'Ele mora sozinho no veleiro dele.'),
        x('Des ____ blancs entrent au port.', 'voiliers', 'Veleiros brancos entram no porto.'),
      ],
      explanation: {
        lead: '**Voilier** é "veleiro". Vem de **voile** (vela).',
        blocks: [
          block('Vela, veleiro, velejar', 'A família do vento.', [
            ['la **voile**', 'a vela'],
            ['un **voilier**', 'um veleiro'],
            ['faire de la **voile**', 'velejar'],
          ]),
        ],
      },
    }),
    s('voile', 'noun', {
      definition: 'grand tissu qui prend le vent sur un bateau',
      definitionPt: 'grande tecido que pega o vento num barco',
      translationPt: 'vela (de barco)', english: 'sail', gender: 'f', topics: ['transport', 'sports'],
      examples: [
        x('La ____ est déchirée.', 'voile', 'A vela está rasgada.'),
        x('Levez les ____ !', 'voiles', 'Icem as velas!', 'i'),
        x("Elle fait de la ____ depuis l'enfance.", 'voile', 'Ela veleja desde criança.'),
      ],
      explanation: {
        lead: '**La voile** é a vela do barco. **Le voile**, masculino, é o véu.',
        blocks: [
          block('Barco, véu ou bolo?', 'A vela de aniversário é bougie.', [
            ['**la** voile', 'a vela (de barco)'],
            ['**le** voile', 'o véu'],
            ['une **bougie**', 'uma vela (de cera)'],
          ]),
        ],
      },
    }),
    s('pêcheur', 'noun', {
      definition: 'homme qui prend des poissons',
      definitionPt: 'homem que pega peixes',
      translationPt: 'pescador', english: 'fisherman', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ répare son filet.', 'pêcheur', 'O pescador conserta a rede.'),
        x('Les ____ partent à quatre heures.', 'pêcheurs', 'Os pescadores saem às quatro.'),
        x('Son mari était ____.', 'pêcheur', 'O marido dela era pescador.', 'im'),
      ],
      explanation: {
        lead: '**Pêcheur** é "pescador". Com **"é"**, vira "pecador".',
        blocks: [
          block('Um acento, outra vida', 'Cuidado ao escrever.', [
            ['un p**ê**cheur', 'um pescador'],
            ['un p**é**cheur', 'um pecador'],
          ]),
        ],
      },
    }),
    s('filet', 'noun', {
      definition: 'objet en corde pour prendre des poissons ; aussi, morceau de viande',
      definitionPt: 'objeto de corda para pegar peixes; também, pedaço de carne',
      translationPt: 'rede; filé', english: 'net; fillet', gender: 'm', topics: ['work', 'food'],
      examples: [
        x('Le ____ est plein de sardines.', 'filet', 'A rede está cheia de sardinhas.'),
        x("Un ____ de poisson grillé, s'il vous plaît.", 'filet', 'Um filé de peixe grelhado, por favor.'),
        x("Ils jettent leurs ____ à l'aube.", 'filets', 'Eles jogam as redes ao amanhecer.'),
      ],
      explanation: {
        lead: '**Filet** é "rede" de pesca e "filé". O "t" é mudo, como no nosso filé.',
        blocks: [
          block('Rede de dormir', 'Aí é outra palavra, com "h".', [
            ['un **filet**', 'uma rede (de pesca)'],
            ['un **hamac**', 'uma rede (de dormir)'],
          ]),
        ],
      },
    }),
    s('crabe', 'noun', {
      definition: 'animal de mer qui marche de côté',
      definitionPt: 'animal do mar que anda de lado',
      translationPt: 'caranguejo', english: 'crab', gender: 'm', topics: ['animals'],
      examples: [
        x("Un ____ m'a pincé le doigt !", 'crabe', 'Um caranguejo beliscou o meu dedo!', 'pc'),
        x('Les ____ sortent la nuit.', 'crabes', 'Os caranguejos saem à noite.'),
        x('Elle cuisine le ____ avec du piment.', 'crabe', 'Ela cozinha o caranguejo com pimenta.'),
      ],
      explanation: {
        lead: '**Crabe** é "caranguejo" ou "siri". É masculino: un crabe.',
        blocks: [
          block('Andar de lado', 'A imagem é a mesma.', [
            ['marcher en **crabe**', 'andar de lado'],
          ]),
        ],
      },
    }),
    s('coquillage', 'noun', {
      definition: "petite maison dure d'un animal de mer",
      definitionPt: 'casinha dura de um animal do mar',
      translationPt: 'concha', english: 'seashell', gender: 'm', topics: ['nature', 'animals'],
      examples: [
        x("J'ai trouvé un ____ rose.", 'coquillage', 'Achei uma concha cor-de-rosa.', 'pc'),
        x('On entend la mer dans ce ____.', 'coquillage', 'Ouve-se o mar nesta concha.'),
        x('Son collier est en ____.', 'coquillages', 'O colar dela é de conchas.'),
      ],
      explanation: {
        lead: '**Coquillage** é "concha". Soa "có-qui-iáj" e é masculino.',
        blocks: [
          block('Casca', 'A parente coquille serve para ovo também.', [
            ['un **coquillage**', 'uma concha'],
            ["une **coquille** d'œuf", 'uma casca de ovo'],
          ]),
        ],
      },
    }),
    s('requin', 'noun', {
      definition: 'grand poisson aux dents pointues',
      definitionPt: 'grande peixe de dentes pontudos',
      translationPt: 'tubarão', english: 'shark', gender: 'm', topics: ['animals'],
      examples: [
        x("Il n'y a pas de ____ ici, promis.", 'requins', 'Não tem tubarões aqui, prometo.'),
        x('Ce ____ est tout petit.', 'requin', 'Este tubarão é bem pequeno.'),
        x('Un ____ nageait sous le bateau.', 'requin', 'Um tubarão nadava embaixo do barco.', 'im'),
      ],
      explanation: {
        lead: '**Requin** é "tubarão". O fim é nasal: "re-cã".',
        blocks: [
          block('Tubarão dos negócios', 'O francês também usa para gente esperta demais.', [
            ["c'est un **requin**", 'ele é um tubarão (nos negócios)'],
          ]),
        ],
      },
    }),
    s('tortue', 'noun', {
      definition: 'animal lent avec une maison sur le dos',
      definitionPt: 'animal lento com uma casa nas costas',
      translationPt: 'tartaruga', english: 'turtle', gender: 'f', topics: ['animals'],
      examples: [
        x("Une ____ mange l'herbe au fond.", 'tortue', 'Uma tartaruga come a grama no fundo.'),
        x('Les ____ pondent sur cette plage.', 'tortues', 'As tartarugas põem ovos nesta praia.'),
        x('Ne touchez pas la ____.', 'tortue', 'Não toquem na tartaruga.', 'i'),
      ],
      explanation: {
        lead: '**Tortue** é "tartaruga". O "e" final é mudo: "tor-tü".',
        blocks: [
          block('O botão do app', 'É ela que fala devagar nos seus cards.', [
            ['lent comme une **tortue**', 'lento como uma tartaruga'],
          ]),
        ],
      },
    }),
    s('dauphin', 'noun', {
      definition: 'animal de mer très intelligent, ami des bateaux',
      definitionPt: 'animal do mar muito inteligente, amigo dos barcos',
      translationPt: 'golfinho', english: 'dolphin', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ saute devant nous.', 'dauphin', 'Um golfinho pula na nossa frente.'),
        x('Les ____ suivaient le bateau.', 'dauphins', 'Os golfinhos seguiam o barco.', 'im'),
        x('Tu as vu le petit ____ ?', 'dauphin', 'Você viu o golfinho pequeno?', 'pc'),
      ],
      explanation: {
        lead: '**Dauphin** é "golfinho". O **"au"** soa "ô" e o **"ph"**, "f".',
        blocks: [
          block('O filho do rei', 'O herdeiro da França tinha esse nome: o Delfim.', [
            ['le **Dauphin**', 'o Delfim (herdeiro do rei)'],
          ]),
        ],
      },
    }),
    s('fond', 'noun', {
      definition: 'partie la plus basse ou la plus lointaine',
      definitionPt: 'parte mais baixa ou mais distante',
      translationPt: 'fundo', english: 'bottom, back', gender: 'm', topics: ['places'],
      examples: [
        x("On voit le ____ de l'eau.", 'fond', 'Dá para ver o fundo da água.'),
        x('Il y a une table au ____ de la salle.', 'fond', 'Tem uma mesa no fundo da sala.'),
        x('Un vieux canon dort au ____.', 'fond', 'Um velho canhão dorme no fundo.'),
      ],
      explanation: {
        lead: '**Fond** é "fundo". O "d" é mudo: soa igual a **font** (fazem).',
        blocks: [
          block('No fundo', 'Do mar, da sala e do coração.', [
            ['au **fond** de la mer', 'no fundo do mar'],
            ['au **fond**, tu as raison', 'no fundo, você tem razão'],
          ]),
          block('A fundo', 'Com à, é "no máximo".', [
            ['à **fond**', 'no volume máximo, a toda'],
          ]),
        ],
      },
    }),
    s('horizon', 'noun', {
      definition: 'ligne entre le ciel et la mer',
      definitionPt: 'linha entre o céu e o mar',
      translationPt: 'horizonte', english: 'horizon', gender: 'm', topics: ['nature'],
      examples: [
        x("Un navire apparaît à l'____.", 'horizon', 'Um navio aparece no horizonte.'),
        x("Regarde l'____ si tu es malade.", 'horizon', 'Olhe o horizonte se estiver enjoado.', 'i'),
        x("Ce voyage m'ouvre des ____.", 'horizons', 'Esta viagem me abre horizontes.'),
      ],
      explanation: {
        lead: '**Horizon** é "horizonte". O "h" é mudo e o "z" se ouve.',
        blocks: [
          block('No horizonte', 'Com **"à l\'"**.', [
            ["**à l'horizon**", 'no horizonte'],
          ]),
        ],
      },
    }),
    s('capitaine', 'noun', {
      definition: "chef d'un bateau ou d'une équipe",
      definitionPt: 'chefe de um barco ou de um time',
      translationPt: 'capitão', english: 'captain', gender: 'm', topics: ['work', 'sports'],
      examples: [
        x('Le ____ connaît chaque rocher.', 'capitaine', 'O capitão conhece cada pedra.'),
        x("Elle est ____ de l'équipe.", 'capitaine', 'Ela é a capitã do time.'),
        x('Les deux ____ se saluent.', 'capitaines', 'Os dois capitães se cumprimentam.'),
      ],
      explanation: {
        lead: '**Capitaine** é "capitão". O **"ai"** soa "é".',
        blocks: [
          block('A bordo', 'Quem manda e quem obedece.', [
            ['le **capitaine**', 'o capitão'],
            ["l'**équipage**", 'a tripulação'],
          ]),
        ],
      },
    }),
    s('marin', 'noun', {
      definition: 'homme qui travaille sur un bateau',
      definitionPt: 'homem que trabalha num barco',
      translationPt: 'marinheiro', english: 'sailor', gender: 'm', topics: ['work'],
      examples: [
        x('Ce vieux ____ raconte des histoires.', 'marin', 'Este velho marinheiro conta histórias.'),
        x('Les ____ chantaient sur le pont.', 'marins', 'Os marinheiros cantavam no convés.', 'im'),
        x('Son grand-père était ____.', 'marin', 'O avô dela era marinheiro.', 'im'),
      ],
      explanation: {
        lead: '**Marin** é "marinheiro". Sai do mar: **mer**, marin, marée.',
        blocks: [
          block('A família do mar', 'O português tem a mesma.', [
            ['la **mer**', 'o mar'],
            ['un **marin**', 'um marinheiro'],
            ['la **marée**', 'a maré'],
          ]),
          block('Pont também é convés', 'O chão do navio se chama "ponte".', [
            ['sur le **pont**', 'no convés'],
          ]),
        ],
      },
    }),
    s('corde', 'noun', {
      definition: 'gros fil solide pour attacher',
      definitionPt: 'fio grosso e resistente para amarrar',
      translationPt: 'corda', english: 'rope', gender: 'f', topics: ['home'],
      examples: [
        x('Lance-moi la ____ !', 'corde', 'Jogue a corda para mim!', 'i'),
        x('La ____ est trop courte.', 'corde', 'A corda é curta demais.'),
        x('Ma guitare a perdu une ____.', 'corde', 'Meu violão perdeu uma corda.', 'pc'),
      ],
      explanation: {
        lead: '**Corde** é "corda", de barco e de violão.',
        blocks: [
          block('Pular corda', 'O francês pula "à corda".', [
            ['sauter à la **corde**', 'pular corda'],
          ]),
          block('Está chovendo muito', '"Chove cordas".', [
            ['il pleut des **cordes**', 'está chovendo canivete'],
          ]),
        ],
      },
    }),
    s('drapeau', 'noun', {
      definition: "tissu aux couleurs d'un pays",
      definitionPt: 'tecido com as cores de um país',
      translationPt: 'bandeira', english: 'flag', gender: 'm', topics: ['places'],
      examples: [
        x('Le ____ rouge interdit la baignade.', 'drapeau', 'A bandeira vermelha proíbe o banho de mar.'),
        x('Chaque bateau a son ____.', 'drapeau', 'Cada barco tem a sua bandeira.'),
        x('Il dessine les ____ du monde.', 'drapeaux', 'Ele desenha as bandeiras do mundo.'),
      ],
      explanation: {
        lead: '**Drapeau** é "bandeira" e é masculino. Plural com "x".',
        blocks: [
          block('Na praia', 'As cores avisam.', [
            ['**drapeau** vert', 'bandeira verde: pode nadar'],
            ['**drapeau** rouge', 'bandeira vermelha: proibido'],
          ]),
        ],
      },
    }),
    s('chèvre', 'noun', {
      definition: 'animal de ferme qui donne du lait et du fromage',
      definitionPt: 'animal de fazenda que dá leite e queijo',
      translationPt: 'cabra', english: 'goat', gender: 'f', topics: ['animals'],
      examples: [
        x('Une ____ mange mon chapeau !', 'chèvre', 'Uma cabra está comendo o meu chapéu!'),
        x('Les ____ marchent sur la plage.', 'chèvres', 'As cabras andam na praia.'),
        x("J'adore le fromage de ____.", 'chèvre', 'Eu adoro queijo de cabra.'),
      ],
      explanation: {
        lead: '**Chèvre** é "cabra". O "ca" virou **"ch"**, como em chat e chien.',
        blocks: [
          block('A cabra e o queijo', 'No masculino, já é o queijo.', [
            ['**une** chèvre', 'uma cabra'],
            ['**du** chèvre', 'queijo de cabra'],
          ]),
        ],
      },
    }),
    s('côte', 'noun', {
      definition: 'bord de la terre le long de la mer ; aussi, os de la poitrine',
      definitionPt: 'beira da terra ao longo do mar; também, osso do peito',
      translationPt: 'costa; costela', english: 'coast; rib', gender: 'f', topics: ['nature', 'health'],
      examples: [
        x('On suit la ____ en voiture.', 'côte', 'A gente segue a costa de carro.'),
        x("Il s'est cassé une ____.", 'côte', 'Ele quebrou uma costela.', 'pc'),
        x("Les ____ de l'île sont sauvages.", 'côtes', 'As costas da ilha são selvagens.'),
      ],
      n: 2, // Same id as côté without the accents.
      explanation: {
        lead: '**Côte** é "costa" do mar e "costela". Cuidado com o acento: **côté** é "lado".',
        blocks: [
          block('Côte ou côté?', 'O fim muda o som e o sentido.', [
            ['la c**ô**te', 'a costa'],
            ['le c**ô**té', 'o lado'],
          ]),
          block("Costa do Marfim, Côte d'Azur", 'Nomes que você já ouviu.', [
            ["la **Côte** d'Azur", 'a Costa Azul', 'la kot dazyʁ'],
          ]),
        ],
      },
    }),
    s('paradis', 'noun', {
      definition: 'lieu parfait ; pour certains, où on va après la mort',
      definitionPt: 'lugar perfeito; para alguns, aonde se vai depois da morte',
      translationPt: 'paraíso', english: 'paradise', gender: 'm', topics: ['places'],
      antonym: ['enfer', 'inferno'],
      examples: [
        x('Cette plage est un ____.', 'paradis', 'Esta praia é um paraíso.'),
        x('Bienvenue au ____ !', 'paradis', 'Bem-vindos ao paraíso!'),
        x("C'est le ____ des plongeurs.", 'paradis', 'É o paraíso dos mergulhadores.'),
      ],
      explanation: {
        lead: '**Paradis** é "paraíso". O "s" final é mudo: "pa-ra-di".',
        blocks: [
          block('Paraíso e inferno', 'O par.', [
            ['le **paradis**', 'o paraíso'],
            ["l'**enfer**", 'o inferno'],
          ]),
        ],
      },
    }),
    s('courant', 'noun', {
      definition: "mouvement de l'eau dans la mer ; aussi, électricité",
      definitionPt: 'movimento da água no mar; também, eletricidade',
      translationPt: 'correnteza; energia elétrica', english: 'current; power', gender: 'm', topics: ['nature', 'home'],
      examples: [
        x('Attention, il y a du ____.', 'courant', 'Cuidado, tem correnteza.'),
        x('Le ____ nous a poussés au large.', 'courant', 'A corrente nos levou para longe.', 'pc'),
        x("Il n'y a plus de ____ dans la maison.", 'courant', 'Acabou a luz na casa.'),
      ],
      explanation: {
        lead: '**Courant** vem de courir: a água que "corre". Serve também para a eletricidade.',
        blocks: [
          block('Estar por dentro', 'Quem sabe da novidade está "na corrente".', [
            ['tu es au **courant** ?', 'você está sabendo?'],
          ]),
          block('Corrente de ar', 'A que fecha a porta com força.', [
            ["un **courant** d'air", 'uma corrente de ar'],
          ]),
        ],
      },
    }),
    s('bout', 'noun', {
      definition: 'partie qui termine une chose longue ; aussi, petit morceau',
      definitionPt: 'parte que termina uma coisa comprida; também, pedacinho',
      translationPt: 'ponta, fim; pedaço', english: 'end; bit', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Il pêche au ____ du quai.', 'bout', 'Ele pesca na ponta do cais.'),
        x('Donne-moi un ____ de pain.', 'bout', 'Me dê um pedaço de pão.', 'i'),
        x("On va jusqu'au ____ de l'île.", 'bout', 'A gente vai até o fim da ilha.'),
      ],
      explanation: {
        lead: '**Bout** é "ponta" e "pedacinho". O "t" é mudo: "bu".',
        blocks: [
          block('Depois de um tempo', 'Au bout de conta o tempo que passou.', [
            ["au **bout** d'une heure", 'depois de uma hora'],
          ]),
          block('Estou no limite', 'Cansaço ou paciência.', [
            ['je suis à **bout**', 'estou no meu limite'],
          ]),
        ],
      },
    }),
    s('endroit', 'noun', {
      definition: "partie précise de l'espace, où on est ou où on va",
      definitionPt: 'parte precisa do espaço, onde se está ou aonde se vai',
      translationPt: 'lugar', english: 'place, spot', gender: 'm', topics: ['places'],
      synonyms: { lieu: 'lugar' },
      examples: [
        x('Quel bel ____ !', 'endroit', 'Que lugar bonito!'),
        x("C'est l'____ idéal pour plonger.", 'endroit', 'É o lugar ideal para mergulhar.'),
        x('Je connais des ____ secrets.', 'endroits', 'Eu conheço lugares secretos.'),
      ],
      explanation: {
        lead: '**Endroit** é "lugar" onde se está. Lugar para sentar é **place**.',
        blocks: [
          block('Dois "lugar"', 'O francês separa ponto do mapa e assento.', [
            ['un bel **endroit**', 'um lugar bonito'],
            ['une **place** libre', 'um lugar livre'],
          ]),
        ],
      },
    }),
    s('nord', 'noun', {
      definition: 'direction opposée au sud',
      definitionPt: 'direção oposta ao sul',
      translationPt: 'norte', english: 'north', gender: 'm', topics: ['places'],
      antonym: ['sud', 'sul'],
      examples: [
        x('Le vent vient du ____.', 'nord', 'O vento vem do norte.'),
        x("Le ____ de l'île est plus sauvage.", 'nord', 'O norte da ilha é mais selvagem.'),
        x('On met le cap au ____.', 'nord', 'A gente toma o rumo do norte.'),
      ],
      explanation: {
        lead: '**Nord** é "norte". O "d" é mudo: "nór".',
        blocks: [
          block('Os quatro lados', 'Em "est" e "ouest", o "t" se ouve; em "sud", o "d".', [
            ['le **nord**, le **sud**', 'o norte, o sul'],
            ["l'**est**, l'**ouest**", 'o leste, o oeste', 'lɛst lwɛst'],
          ]),
        ],
      },
    }),
    s('profond', 'adjective', {
      definition: 'avec le fond très loin',
      definitionPt: 'com o fundo muito longe',
      translationPt: 'fundo, profundo', english: 'deep', topics: ['descriptions'],
      examples: [
        x("L'eau est ____ ici.", 'profonde', 'A água é funda aqui.'),
        x('Il a un sommeil ____.', 'profond', 'Ele tem um sono profundo.'),
        x('Ces grottes sont ____.', 'profondes', 'Estas grutas são profundas.'),
      ],
      explanation: {
        lead: '**Profond** é "fundo" e "profundo". O "d" só se ouve no feminino.',
        blocks: [
          block('Raso', 'O francês não tem uma palavra: diz "pouco profundo".', [
            ["c'est **profond** ?", 'é fundo?'],
            ['peu **profond**', 'raso'],
          ]),
        ],
      },
    }),
    s('transparent', 'adjective', {
      definition: "qui laisse passer la lumière, comme l'eau pure",
      definitionPt: 'que deixa passar a luz, como a água pura',
      translationPt: 'transparente', english: 'transparent, clear', topics: ['descriptions'],
      examples: [
        x('La mer est ____ ce matin.', 'transparente', 'O mar está transparente hoje de manhã.'),
        x('Un petit poisson ____ passe.', 'transparent', 'Passa um peixinho transparente.'),
        x('Ses rideaux sont ____.', 'transparents', 'As cortinas dela são transparentes.'),
      ],
      explanation: {
        lead: '**Transparent** é "transparente". São duas vogais nasais e o "t" mudo.',
        blocks: [
          block('Fale devagar', '"Trãs-pa-rã", com o nariz duas vezes.', [
            ['un verre **transparent**', 'um copo transparente'],
          ]),
        ],
      },
    }),
    s('tropical', 'adjective', {
      definition: 'des pays chauds et humides',
      definitionPt: 'dos países quentes e úmidos',
      translationPt: 'tropical', english: 'tropical', topics: ['nature'],
      examples: [
        x('Le climat est ____.', 'tropical', 'O clima é tropical.'),
        x('Elle vend des fleurs ____.', 'tropicales', 'Ela vende flores tropicais.'),
        x('Une pluie ____ nous a surpris.', 'tropicale', 'Uma chuva tropical nos pegou de surpresa.', 'pc'),
      ],
      explanation: {
        lead: '**Tropical** é "tropical". O plural masculino é **tropicaux**.',
        blocks: [
          block('Masculino e feminino no plural', 'Só o masculino muda para "-aux".', [
            ['des fruits tropic**aux**', 'frutas tropicais'],
            ['des fleurs tropic**ales**', 'flores tropicais'],
          ]),
        ],
      },
    }),
    s('plat', 'adjective', {
      definition: 'sans montagne ni vague',
      definitionPt: 'sem montanha nem onda',
      translationPt: 'plano, liso', english: 'flat', topics: ['descriptions'],
      examples: [
        x("La mer est toute ____ aujourd'hui.", 'plate', 'O mar está bem liso hoje.'),
        x("Ce côté de l'île est ____.", 'plat', 'Este lado da ilha é plano.'),
        x('Je préfère les chaussures ____.', 'plates', 'Eu prefiro sapato sem salto.'),
      ],
      explanation: {
        lead: '**Plat** é "plano". Como substantivo, é "prato": nos dois casos, uma coisa chata.',
        blocks: [
          block('Água sem gás', 'A pergunta do garçom.', [
            ["de l'eau **plate**", 'água sem gás'],
            ["de l'eau **gazeuse**", 'água com gás'],
          ]),
          block('Pneu furado', 'O francês diz "a plat".', [
            ['un pneu à **plat**', 'um pneu murcho'],
          ]),
        ],
      },
    }),
    s('rond', 'adjective', {
      definition: "qui a la forme d'un ballon ou d'une roue",
      definitionPt: 'que tem a forma de uma bola ou de uma roda',
      translationPt: 'redondo', english: 'round', topics: ['descriptions'],
      antonym: ['carré', 'quadrado'],
      examples: [
        x('La baie est presque ____.', 'ronde', 'A baía é quase redonda.'),
        x('Il a un visage ____.', 'rond', 'Ele tem o rosto redondo.'),
        x('Ces pierres sont toutes ____.', 'rondes', 'Estas pedras são todas redondas.'),
      ],
      explanation: {
        lead: '**Rond** é "redondo". O "d" acorda no feminino: ronde.',
        blocks: [
          block('As formas', 'Três para começar.', [
            ['**rond**', 'redondo'],
            ['**carré**', 'quadrado'],
          ]),
          block('Rotatória', 'É um "ponto redondo".', [
            ['un **rond**-point', 'uma rotatória'],
          ]),
        ],
      },
    }),
    s('nu', 'adjective', {
      definition: 'sans vêtements',
      definitionPt: 'sem roupas',
      translationPt: 'nu, pelado', english: 'naked, bare', topics: ['clothes'],
      antonym: ['habillé', 'vestido'],
      examples: [
        x('Les enfants courent ____ sur la plage.', 'nus', 'As crianças correm peladas na praia.'),
        x('Je marche pieds ____.', 'nus', 'Eu ando descalço.'),
        x("L'île paraît ____ sans arbres.", 'nue', 'A ilha parece nua sem árvores.'),
      ],
      explanation: {
        lead: '**Nu** é "nu". Com o corpo, diz qual parte está sem nada.',
        blocks: [
          block('Descalço', 'O francês diz "pés nus".', [
            ['pieds **nus**', 'descalço'],
            ['à mains **nues**', 'com as mãos vazias'],
          ]),
        ],
      },
    }),
    s('mouillé', 'adjective', {
      definition: "couvert d'eau",
      definitionPt: 'coberto de água',
      translationPt: 'molhado', english: 'wet', topics: ['descriptions'],
      antonym: ['sec', 'seco'],
      examples: [
        x('Mon maillot est encore ____.', 'mouillé', 'Meu maiô ainda está molhado.'),
        x('Ta serviette est toute ____ !', 'mouillée', 'Sua toalha está toda molhada!'),
        x('Les rochers ____ glissent.', 'mouillés', 'As pedras molhadas escorregam.'),
      ],
      explanation: {
        lead: '**Mouillé** é "molhado". O **"ouill"** soa "ui": "mu-iê".',
        blocks: [
          block('Molhado até os ossos', 'A expressão existe igual.', [
            ["**mouillé** jusqu'aux os", 'molhado até os ossos', 'muje ʒyskoz‿o'],
          ]),
        ],
      },
    }),
    s('magnifique', 'adjective', {
      definition: 'très, très beau',
      definitionPt: 'muito, muito bonito',
      translationPt: 'magnífico, lindo', english: 'magnificent', topics: ['descriptions'],
      synonyms: { superbe: 'lindo' },
      examples: [
        x('La vue est ____ !', 'magnifique', 'A vista é magnífica!'),
        x('Ils ont des enfants ____.', 'magnifiques', 'Eles têm filhos lindos.'),
        x('Quel voilier ____ !', 'magnifique', 'Que veleiro lindo!'),
      ],
      explanation: {
        lead: '**Magnifique** é "lindo". O **"gn"** soa "nh": "ma-nhi-fik".',
        blocks: [
          block('Do bonito ao magnífico', 'Uma escada de elogios.', [
            ['**joli**', 'bonitinho'],
            ['**beau**', 'bonito'],
            ['**magnifique**', 'magnífico'],
          ]),
        ],
      },
    }),
    s('superbe', 'adjective', {
      definition: 'très beau, excellent',
      definitionPt: 'muito bonito, excelente',
      translationPt: 'lindo, esplêndido', english: 'superb', topics: ['descriptions'],
      synonyms: { magnifique: 'magnífico' },
      examples: [
        x("Tu as une vue ____ d'ici.", 'superbe', 'Você tem uma vista linda daqui.'),
        x('Ces plages sont ____.', 'superbes', 'Estas praias são lindas.'),
        x('On a passé une journée ____.', 'superbe', 'A gente passou um dia lindo.', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: **superbe** é "lindo", e não "soberbo" de orgulhoso.',
        blocks: [
          block('Lindo ou soberbo?', 'Quem é cheio de si é "orgueilleux".', [
            ['elle est **superbe** ce soir', 'ela está linda hoje'],
            ['il est **orgueilleux**', 'ele é soberbo'],
          ]),
        ],
      },
    }),
  ],
}
