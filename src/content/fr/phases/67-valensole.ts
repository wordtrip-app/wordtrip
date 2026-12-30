import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 67: Valensole. Lavender fields: flowers, bees, perfume and farming.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:17'].boss

export const phase67: Phase = {
  id: 'fr:b2:17',
  number: 67,
  cefr: 'B2',
  city: 'Valensole',
  region: 'França',
  arrival: 'De repente, o mundo inteiro fica roxo. São quilômetros de fileiras, um zumbido sem fim e um perfume que entra até no motor. O micro-ônibus espirra. Alguém, de olhos fechados, pergunta que sabonete você usa.',
  senses: [
    s('cueillir', 'verb', {
      definition: 'prendre une fleur ou un fruit sur la plante',
      definitionPt: 'pegar uma flor ou fruta da planta',
      translationPt: 'colher', english: 'to pick', topics: ['actions', 'nature'],
      examples: [
        x("On ____ à l'aube, quand il fait frais.", 'cueille', 'A gente colhe ao amanhecer, quando está fresco.'),
        x('Elle a ____ un bouquet pour le chauffeur.', 'cueilli', 'Ela colheu um buquê para o motorista.', 'pc'),
        x('Interdit de ____, même une petite branche.', 'cueillir', 'Proibido colher, até um raminho.', 'inf'),
      ],
      explanation: {
        lead: 'Letra estranha: "kë-iir". Presente com "-e": **je cueille**.',
        blocks: [
          block('Receber', 'O irmão mais simpático.', [
            ['**accueillir** un ami', 'receber um amigo'],
          ]),
        ],
      },
    }),
    s('distiller', 'verb', {
      definition: 'chauffer pour séparer et garder le meilleur',
      definitionPt: 'aquecer para separar e guardar o melhor',
      translationPt: 'destilar', english: 'to distill', topics: ['actions', 'food'],
      examples: [
        x('On ____ la lavande dans une grande cuve.', 'distille', 'A gente destila a lavanda num grande tanque.'),
        x('Il a ____ ses secrets goutte à goutte.', 'distillé', 'Ele destilou os segredos gota a gota.', 'pc'),
        x('Il faut ____ le jour même.', 'distiller', 'É preciso destilar no mesmo dia.', 'inf'),
      ],
      explanation: {
        lead: 'Os "ll" soam "l": "distilê". De cem quilos de flor sai um litrinho de óleo.',
        blocks: [
          block('O resultado', 'Umas gotas no travesseiro.', [
            ["de l'**huile** essentielle", 'óleo essencial'],
          ]),
        ],
      },
    }),
    s('butiner', 'verb', {
      definition: 'aller de fleur en fleur, comme les abeilles',
      definitionPt: 'ir de flor em flor, como as abelhas',
      translationPt: 'colher néctar, voar de flor em flor', english: 'to gather nectar', topics: ['animals', 'nature'],
      examples: [
        x("L'abeille ____ sans regarder l'heure.", 'butine', 'A abelha vai de flor em flor sem olhar a hora.'),
        x('Les abeilles ont ____ tout le champ.', 'butiné', 'As abelhas percorreram o campo inteiro.', 'pc'),
        x("J'aime ____ dans une librairie.", 'butiner', 'Gosto de passear de livro em livro numa livraria.', 'inf'),
      ],
      explanation: {
        lead: 'De **butin**, o saque do pirata! A abelha rouba açúcar.',
        blocks: [
          block('O saque', 'Do ladrão.', [
            ['le **butin** des voleurs', 'o saque dos ladrões'],
          ]),
        ],
      },
    }),
    s('bourdonner', 'verb', {
      definition: 'faire « bzzz »',
      definitionPt: 'fazer "bzzz"',
      translationPt: 'zumbir', english: 'to buzz', topics: ['animals'],
      examples: [
        x("Le champ ____ jusqu'au soir.", 'bourdonne', 'O campo zumbe até a noite.'),
        x('Mes oreilles ____ encore du concert.', 'bourdonnent', 'Os meus ouvidos ainda estão zumbindo por causa do show.'),
        x('Un moustique a ____ toute la nuit.', 'bourdonné', 'Um mosquito zumbiu a noite toda.', 'pc'),
      ],
      explanation: {
        lead: '**Un bourdon**: aquele abelhão gordo e peludo, e também o sino grave de Notre-Dame.',
        blocks: [
          block('O abelhão', 'Parece de pelúcia.', [
            ['un gros **bourdon**', 'um mamangava'],
          ]),
        ],
      },
    }),
    s('parfumer', 'verb', {
      definition: 'donner une bonne odeur',
      definitionPt: 'dar um cheiro bom',
      translationPt: 'perfumar', english: 'to scent', topics: ['actions', 'clothes'],
      examples: [
        x("Un brin de lavande ____ toute l'armoire.", 'parfume', 'Um raminho de lavanda perfuma o armário todo.'),
        x("Elle s'est trop ____, je pleure.", 'parfumée', 'Ela se perfumou demais, estou chorando.', 'pc'),
        x("Un peu d'orange pour ____ la crème.", 'parfumer', 'Um pouco de laranja para perfumar o creme.', 'inf'),
      ],
      explanation: {
        lead: 'Cuidado: o sabor do sorvete é **le parfum** ! **Quel parfum ?**',
        blocks: [
          block('Na sorveteria', 'Não é para passar no pescoço.', [
            ['quel **parfum** ?', 'que sabor?'],
          ]),
        ],
      },
    }),
    s("s'étendre", 'verb', {
      definition: 'se mettre à plat ; aussi, occuper un grand espace',
      definitionPt: 'deitar-se; também, ocupar um grande espaço',
      translationPt: 'deitar-se, estender-se', english: 'to lie down, to stretch', topics: ['actions', 'nature'],
      examples: [
        x("Les champs s'____ jusqu'aux collines.", 'étendent', 'Os campos se estendem até as colinas.'),
        x("Il s'est ____ entre deux rangées.", 'étendu', 'Ele se deitou entre duas fileiras.', 'pc'),
        x("Je vais m'____ cinq minutes.", 'étendre', 'Vou me deitar cinco minutos.', 'inf'),
      ],
      explanation: {
        lead: 'Segue **attendre**. Roupa no varal também: **étendre le linge**.',
        blocks: [
          block('No varal', 'Com vento, melhor.', [
            ['**étendre** le linge', 'estender a roupa'],
          ]),
        ],
      },
    }),
    s('faucher', 'verb', {
      definition: "couper l'herbe ou le blé ; aussi, voler (familier)",
      definitionPt: 'cortar o capim ou o trigo; também, roubar (informal)',
      translationPt: 'ceifar, afanar', english: 'to mow, to swipe', topics: ['actions'],
      examples: [
        x('On ____ le blé en juillet.', 'fauche', 'A gente ceifa o trigo em julho.'),
        x("On m'a ____ mon chapeau de paille !", 'fauché', 'Afanaram o meu chapéu de palha!', 'pc'),
        x("Il faut ____ avant l'orage.", 'faucher', 'É preciso ceifar antes da tempestade.', 'inf'),
      ],
      explanation: {
        lead: 'Você já foi **fauché comme les blés** em Mônaco: sem um centavo.',
        blocks: [
          block('Sem grana', 'Fim do mês.', [
            ['je suis **fauché**', 'estou duro'],
          ]),
        ],
      },
    }),
    s('lavande', 'noun', {
      definition: 'plante violette au parfum fort',
      definitionPt: 'planta roxa de perfume forte',
      translationPt: 'lavanda', english: 'lavender', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ fleurit de juin à juillet.', 'lavande', 'A lavanda floresce de junho a julho.'),
        x('Un sachet de ____ contre les mites.', 'lavande', 'Um saquinho de lavanda contra as traças.'),
        x('Les ____ attendent le vent pour danser.', 'lavandes', 'As lavandas esperam o vento para dançar.'),
      ],
      explanation: {
        lead: 'Do latim "lavar". O que se vê aqui é quase tudo **lavandin**, a prima mais forte.',
        blocks: [
          block('A prima', 'O guia vai corrigir você.', [
            ['du **lavandin**', 'lavandim'],
          ]),
        ],
      },
    }),
    s('rangée', 'noun', {
      definition: 'ligne de plantes, de sièges ou de personnes',
      definitionPt: 'linha de plantas, de assentos ou de pessoas',
      translationPt: 'fileira', english: 'row', gender: 'f', topics: ['descriptions', 'nature'],
      examples: [
        x('Chaque ____ est tracée au cordeau.', 'rangée', 'Cada fileira é traçada com precisão.'),
        x('Troisième ____, à côté du monsieur qui tousse.', 'rangée', 'Terceira fileira, ao lado do senhor que tosse.'),
        x("Les ____ se rejoignent à l'horizon.", 'rangées', 'As fileiras se encontram no horizonte.'),
      ],
      explanation: {
        lead: 'De **ranger**, arrumar. No teatro também se diz **le rang**.',
        blocks: [
          block('Arrumar', 'Ordem de mãe.', [
            ['**range** ta chambre !', 'arrume o seu quarto!'],
          ]),
        ],
      },
    }),
    s('tournesol', 'noun', {
      definition: 'grande fleur jaune qui suit la lumière',
      definitionPt: 'grande flor amarela que segue a luz',
      translationPt: 'girassol', english: 'sunflower', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ me regarde bizarrement.', 'tournesol', 'O girassol está me olhando esquisito.'),
        x("De l'huile de ____ pour les frites.", 'tournesol', 'Óleo de girassol para as batatas fritas.'),
        x('Les ____ baissent la tête en août.', 'tournesols', 'Os girassóis abaixam a cabeça em agosto.'),
      ],
      explanation: {
        lead: 'Vira para o sol, nas duas línguas. E é o nome do professor de Tintim!',
        blocks: [
          block('O professor', 'Meio surdo, meio gênio.', [
            ['le professeur **Tournesol**', 'o professor Girassol'],
          ]),
        ],
      },
    }),
    s('coquelicot', 'noun', {
      definition: 'fleur rouge des champs, très fragile',
      definitionPt: 'flor vermelha dos campos, muito frágil',
      translationPt: 'papoula', english: 'poppy', gender: 'm', topics: ['nature'],
      examples: [
        x('Un ____ pousse au milieu du parking.', 'coquelicot', 'Uma papoula cresce no meio do estacionamento.'),
        x("Le ____ ne vit qu'un jour dans un vase.", 'coquelicot', 'A papoula só vive um dia num vaso.'),
        x('Des ____ rouges dans le blé jaune.', 'coquelicots', 'Papoulas vermelhas no trigo amarelo.'),
      ],
      explanation: {
        lead: 'Do **cocorico**: a flor tem a cor da crista do galo!',
        blocks: [
          block('O galo francês', 'Ele não faz cocoricó.', [
            ['**cocorico** !', 'cocoricó!'],
          ]),
        ],
      },
    }),
    s('ruche', 'noun', {
      definition: 'maison des abeilles',
      definitionPt: 'casa das abelhas',
      translationPt: 'colmeia', english: 'beehive', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ compte cinquante mille habitantes.', 'ruche', 'A colmeia tem cinquenta mil moradoras.'),
        x('Ne tape jamais sur une ____.', 'ruche', 'Nunca bata numa colmeia.', 'i'),
        x('Il parle à ses ____ chaque matin.', 'ruches', 'Ele fala com as colmeias toda manhã.'),
      ],
      explanation: {
        lead: 'Lugar cheio de gente ocupada: **une vraie ruche !**',
        blocks: [
          block('Escritório', 'Todos correndo.', [
            ['ce bureau est une **ruche**', 'este escritório é uma colmeia'],
          ]),
        ],
      },
    }),
    s('apiculteur', 'noun', {
      definition: 'personne qui élève des abeilles',
      definitionPt: 'pessoa que cria abelhas',
      translationPt: 'apicultor', english: 'beekeeper', gender: 'm', topics: ['work', 'animals'],
      examples: [
        x("L'____ danse, une abeille est dans son pantalon.", 'apiculteur', 'O apicultor está dançando, tem uma abelha na calça dele.'),
        x('Une ____ sans gants, elle connaît ses filles.', 'apicultrice', 'Uma apicultora sem luvas, ela conhece as suas meninas.'),
        x('Les ____ suivent les fleurs en camion.', 'apiculteurs', 'Os apicultores seguem as flores de caminhão.'),
      ],
      explanation: {
        lead: 'Feminino **-trice**. **Culteur** é quem cultiva: aqui, abelhas.',
        blocks: [
          block('A família', 'Troque o começo.', [
            ['un **viti**culteur', 'um viticultor'],
          ]),
        ],
      },
    }),
    s('flacon', 'noun', {
      definition: 'petite bouteille de verre pour le parfum',
      definitionPt: 'garrafinha de vidro para perfume',
      translationPt: 'frasco', english: 'small bottle', gender: 'm', topics: ['clothes', 'home'],
      examples: [
        x("Un ____ vide, mais l'odeur reste.", 'flacon', 'Um frasco vazio, mas o cheiro fica.'),
        x('Le ____ coûte plus cher que le contenu.', 'flacon', 'O frasco custa mais caro que o conteúdo.'),
        x('Violette a mille ____ et un seul nez.', 'flacons', 'Violette tem mil frascos e um só nariz.'),
      ],
      explanation: {
        lead: 'Musset escreveu: "pouco importa o frasco, contanto que se tenha a embriaguez".',
        blocks: [
          block('O poeta', 'No bar.', [
            ["qu'importe le **flacon** !", 'pouco importa o frasco!'],
          ]),
        ],
      },
    }),
    s('parfumeur', 'noun', {
      definition: 'personne qui invente ou vend des odeurs',
      definitionPt: 'pessoa que inventa ou vende cheiros',
      translationPt: 'perfumista', english: 'perfumer', gender: 'm', topics: ['work', 'clothes'],
      examples: [
        x("Le ____ ne mange jamais d'ail.", 'parfumeur', 'O perfumista nunca come alho.'),
        x('La ____ ferme les yeux et voyage.', 'parfumeuse', 'A perfumista fecha os olhos e viaja.'),
        x('Les ____ de Grasse sont célèbres.', 'parfumeurs', 'Os perfumistas de Grasse são famosos.'),
      ],
      explanation: {
        lead: 'No ofício, ele se chama simplesmente **un nez**: um nariz!',
        blocks: [
          block('O apelido', 'Vale um salário.', [
            ["c'est un grand **nez**", 'é um grande perfumista'],
          ]),
        ],
      },
    }),
    s('senteur', 'noun', {
      definition: 'odeur agréable (mot littéraire)',
      definitionPt: 'cheiro agradável (palavra literária)',
      translationPt: 'fragrância, aroma', english: 'scent', gender: 'f', topics: ['nature', 'descriptions'],
      examples: [
        x('Une ____ de miel et de pierre chaude.', 'senteur', 'Uma fragrância de mel e de pedra quente.'),
        x('La ____ du pain bat tous les parfums.', 'senteur', 'O aroma do pão ganha de qualquer perfume.'),
        x('Les ____ du marché de Marrakech.', 'senteurs', 'Os aromas do mercado de Marrakech.'),
      ],
      explanation: {
        lead: 'De **sentir**, que é cheirar e sentir ao mesmo tempo.',
        blocks: [
          block('Dois em um', 'O nariz e o coração.', [
            ['ça **sent** bon', 'está cheirando bem'],
          ]),
        ],
      },
    }),
    s('arôme', 'noun', {
      definition: "odeur agréable d'un aliment ou d'un vin",
      definitionPt: 'cheiro agradável de um alimento ou de um vinho',
      translationPt: 'aroma', english: 'aroma', gender: 'm', topics: ['food', 'descriptions'],
      examples: [
        x('Un ____ de vanille, sans vanille.', 'arôme', 'Um aroma de baunilha, sem baunilha.'),
        x("L'____ du café suffit à me réveiller.", 'arôme', 'O aroma do café basta para me acordar.'),
        x('Le vin a des ____ de cuir, paraît-il.', 'arômes', 'O vinho tem aromas de couro, dizem.'),
      ],
      explanation: {
        lead: 'Masculino, com chapéu no "ô". Uma curiosidade: **aromatiser** perde o chapéu.',
        blocks: [
          block('No rótulo', 'Leia as letras pequenas.', [
            ['**arôme** artificiel', 'aroma artificial'],
          ]),
        ],
      },
    }),
    s('pétale', 'noun', {
      definition: "feuille colorée d'une fleur",
      definitionPt: 'folha colorida de uma flor',
      translationPt: 'pétala', english: 'petal', gender: 'm', topics: ['nature'],
      examples: [
        x("Le dernier ____ dit : il m'aime !", 'pétale', 'A última pétala diz: bem me quer!'),
        x('Un ____ de rose sur la crème.', 'pétale', 'Uma pétala de rosa no creme.'),
        x('Des ____ plein le tapis, pour quoi faire ?', 'pétales', 'Pétalas por todo o tapete, para quê?'),
      ],
      explanation: {
        lead: 'Masculino em francês: **un pétale**! O jogo tem mais degraus que o nosso.',
        blocks: [
          block('Bem me quer', 'Cinco chances.', [
            ['un peu, beaucoup, **passionnément**...', 'um pouco, muito, apaixonadamente...'],
          ]),
        ],
      },
    }),
    s('tige', 'noun', {
      definition: 'partie longue et fine qui porte la fleur',
      definitionPt: 'parte longa e fina que segura a flor',
      translationPt: 'caule, haste', english: 'stem', gender: 'f', topics: ['nature'],
      examples: [
        x('Coupe la ____ en biais.', 'tige', 'Corte o caule na diagonal.', 'i'),
        x("Une ____ de lavande derrière l'oreille.", 'tige', 'Um caule de lavanda atrás da orelha.'),
        x('Les ____ sèches servent à allumer le feu.', 'tiges', 'Os caules secos servem para acender o fogo.'),
      ],
      explanation: {
        lead: 'O salgueiro, a flor, o ferro: tudo que é fino e comprido. **Coton-tige** é cotonete.',
        blocks: [
          block('No banheiro', 'Marca que virou nome.', [
            ['un coton-**tige**', 'um cotonete'],
          ]),
        ],
      },
    }),
    s('cigale', 'noun', {
      definition: "insecte qui chante l'été dans le Sud",
      definitionPt: 'inseto que canta no verão no Sul',
      translationPt: 'cigarra', english: 'cicada', gender: 'f', topics: ['animals'],
      examples: [
        x("La ____ ne chante qu'au-dessus de vingt-cinq degrés.", 'cigale', 'A cigarra só canta acima de vinte e cinco graus.'),
        x('Une ____ en céramique sur chaque porte.', 'cigale', 'Uma cigarra de cerâmica em cada porta.'),
        x("Les ____ se taisent d'un coup : orage.", 'cigales', 'As cigarras se calam de repente: tempestade.'),
      ],
      explanation: {
        lead: 'Na fábula de La Fontaine, ela canta e passa fome. Toda criança francesa recita.',
        blocks: [
          block('A fábula', 'Decorada na escola.', [
            ['la **cigale** et la fourmi', 'a cigarra e a formiga'],
          ]),
        ],
      },
    }),
    s('guêpe', 'noun', {
      definition: 'insecte jaune et noir qui pique',
      definitionPt: 'inseto amarelo e preto que pica',
      translationPt: 'vespa', english: 'wasp', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ veut sa part de melon.', 'guêpe', 'A vespa quer a parte dela do melão.'),
        x('Une ____ nage dans mon sirop.', 'guêpe', 'Uma vespa está nadando no meu xarope.'),
        x('Les ____ piquent deux fois, elles.', 'guêpes', 'As vespas picam duas vezes, elas sim.'),
      ],
      explanation: {
        lead: 'O chapéu esconde o "s" de **vespa**. "gu" soa "g" de gato.',
        blocks: [
          block('Cintura', 'Muito fina.', [
            ['une taille de **guêpe**', 'uma cinturinha fina'],
          ]),
        ],
      },
    }),
    s('tracteur', 'noun', {
      definition: 'gros véhicule des champs',
      definitionPt: 'veículo grande dos campos',
      translationPt: 'trator', english: 'tractor', gender: 'm', topics: ['transport', 'work'],
      examples: [
        x('Le ____ double le bus jaune, quelle honte.', 'tracteur', 'O trator ultrapassa o ônibus amarelo, que vergonha.'),
        x('Un ____ de 1962 démarre au premier tour.', 'tracteur', 'Um trator de 1962 pega de primeira.'),
        x('Des ____ bloquent la préfecture.', 'tracteurs', 'Tratores bloqueiam a prefeitura regional.'),
      ],
      explanation: {
        lead: 'Na França, trator também é instrumento de protesto: eles vão até Paris!',
        blocks: [
          block('O protesto', 'Com palha na rua.', [
            ['les agriculteurs **manifestent**', 'os agricultores protestam'],
          ]),
        ],
      },
    }),
    s('agriculteur', 'noun', {
      definition: 'personne qui cultive la terre',
      definitionPt: 'pessoa que cultiva a terra',
      translationPt: 'agricultor', english: 'farmer', gender: 'm', topics: ['work', 'nature'],
      examples: [
        x("L'____ regarde le ciel, pas l'application.", 'agriculteur', 'O agricultor olha o céu, não o aplicativo.'),
        x('Une ____ règle son drone.', 'agricultrice', 'Uma agricultora ajusta o drone.'),
        x('Les ____ prient pour la pluie, mais pas trop.', 'agriculteurs', 'Os agricultores rezam por chuva, mas não demais.'),
      ],
      explanation: {
        lead: '**Paysan** é mais antigo; dito com orgulho, é elogio.',
        blocks: [
          block('Com orgulho', 'Dito por eles.', [
            ['je suis **paysan**', 'sou camponês'],
          ]),
        ],
      },
    }),
    s('bio', 'adjective', {
      definition: 'cultivé sans produits chimiques',
      definitionPt: 'cultivado sem produtos químicos',
      translationPt: 'orgânico', english: 'organic', topics: ['food', 'nature'],
      examples: [
        x("Du miel ____, enfin, on n'a pas demandé aux abeilles.", 'bio', 'Mel orgânico, quer dizer, não perguntamos às abelhas.'),
        x('Des carottes ____, tordues et délicieuses.', 'bio', 'Cenouras orgânicas, tortas e deliciosas.'),
        x("C'est ____ ou c'est juste sale ?", 'bio', 'É orgânico ou está só sujo?'),
      ],
      explanation: {
        lead: 'Encurtado de **biologique**. Não muda no plural: **des œufs bio**.',
        blocks: [
          block('Na feira', 'A loja também.', [
            ['un magasin **bio**', 'uma loja de orgânicos'],
          ]),
        ],
      },
    }),
    s('odorant', 'adjective', {
      definition: 'qui a une odeur',
      definitionPt: 'que tem cheiro',
      translationPt: 'cheiroso, com cheiro', english: 'fragrant', topics: ['descriptions', 'nature'],
      examples: [
        x('Un bouquet très ____ dans une très petite voiture.', 'odorant', 'Um buquê muito cheiroso num carro muito pequeno.'),
        x('Une herbe ____ entre les pierres.', 'odorante', 'Uma erva cheirosa entre as pedras.'),
        x('Des fromages ____, Violette recule.', 'odorants', 'Queijos com cheiro forte, Violette recua.'),
      ],
      explanation: {
        lead: 'O que tira o cheiro ruim: **le déodorant**.',
        blocks: [
          block('Debaixo do braço', 'Por favor.', [
            ['du **déodorant**', 'desodorante'],
          ]),
        ],
      },
    }),
    s('mauve', 'adjective', {
      definition: 'violet clair',
      definitionPt: 'roxo-claro',
      translationPt: 'malva, lilás', english: 'mauve', topics: ['descriptions', 'nature'],
      examples: [
        x('Un ciel ____, et le bus jaune au milieu.', 'mauve', 'Um céu lilás, e o ônibus amarelo no meio.'),
        x("Sa barbe est ____, c'est la peinture.", 'mauve', 'A barba dele está lilás, é a tinta.'),
        x('Une robe ____ perdue dans la lavande.', 'mauve', 'Um vestido lilás perdido na lavanda.'),
      ],
      explanation: {
        lead: 'Som "môv". Veio de uma flor, **la mauve**, como **rose** e **violette**.',
        blocks: [
          block('Flores e cores', 'Mais uma.', [
            ['**rose**, violette, mauve', 'rosa, violeta, malva'],
          ]),
        ],
      },
    }),
    s('apaisant', 'adjective', {
      definition: 'qui rend calme',
      definitionPt: 'que acalma',
      translationPt: 'calmante, tranquilizador', english: 'soothing', topics: ['descriptions', 'feelings'],
      antonym: ['stressant', 'estressante'],
      examples: [
        x('Un parfum ____, je dors déjà.', 'apaisant', 'Um perfume calmante, já estou dormindo.'),
        x('Sa voix est ____, même quand il gronde.', 'apaisante', 'A voz dele é tranquilizadora, até quando dá bronca.'),
        x('Des mots ____ pour une abeille fâchée.', 'apaisants', 'Palavras tranquilizadoras para uma abelha brava.'),
      ],
      explanation: {
        lead: 'De **paix**, paz. O verbo: **apaiser**, trazer paz.',
        blocks: [
          block('A raiz', 'Você já fez as pazes.', [
            ['la **paix**', 'a paz'],
          ]),
        ],
      },
    }),
    s('interminable', 'adjective', {
      definition: 'qui semble ne jamais finir',
      definitionPt: 'que parece nunca acabar',
      translationPt: 'interminável', english: 'endless', topics: ['time', 'descriptions'],
      antonym: ['court', 'curto'],
      examples: [
        x('Une ligne droite ____, puis un virage, enfin.', 'interminable', 'Uma reta interminável, depois uma curva, até que enfim.'),
        x('Un discours ____ sur le compost.', 'interminable', 'Um discurso interminável sobre compostagem.'),
        x("Des étés ____, comme dans l'enfance.", 'interminables', 'Verões intermináveis, como na infância.'),
      ],
      explanation: {
        lead: '**in-** + **terminer** + **-able**: que não se pode terminar.',
        blocks: [
          block('O verbo', 'Já acabou?', [
            ["c'est **terminé** !", 'acabou!'],
          ]),
        ],
      },
    }),
    s('bourdonnement', 'noun', {
      definition: 'bruit que font les abeilles',
      definitionPt: 'barulho que fazem as abelhas',
      translationPt: 'zumbido', english: 'buzzing', gender: 'm', topics: ['animals'],
      examples: [
        x("Le ____ s'arrête : mauvais signe.", 'bourdonnement', 'O zumbido para: mau sinal.'),
        x("Un ____ d'abeilles, ou ton téléphone ?", 'bourdonnement', 'Um zumbido de abelhas, ou o seu celular?'),
        x("J'ai des ____ dans l'oreille gauche.", 'bourdonnements', 'Estou com zumbidos no ouvido esquerdo.'),
      ],
      explanation: {
        lead: '**-ment** transforma o verbo em nome, sempre masculino.',
        blocks: [
          block('-ment', 'O mesmo truque.', [
            ['le miaule**ment** du chat', 'o miado do gato'],
          ]),
        ],
      },
    }),
    s('relaxant', 'adjective', {
      definition: 'qui aide à se détendre',
      definitionPt: 'que ajuda a relaxar',
      translationPt: 'relaxante', english: 'relaxing', topics: ['descriptions', 'health'],
      antonym: ['stressant', 'estressante'],
      examples: [
        x('Un bain ____, sans téléphone.', 'relaxant', 'Um banho relaxante, sem celular.'),
        x('Une musique ____ de cigales enregistrées.', 'relaxante', 'Uma música relaxante de cigarras gravadas.'),
        x('Des massages ____, puis la facture.', 'relaxants', 'Massagens relaxantes, depois a conta.'),
      ],
      explanation: {
        lead: 'Entre amigos: **relax !** ou **détends-toi**.',
        blocks: [
          block('O conselho', 'Que nunca acalma ninguém.', [
            ['allez, **détends**-toi !', 'vamos, relaxe!'],
          ]),
        ],
      },
    }),
    s('éternuer', 'verb', {
      definition: 'faire « atchoum ! »',
      definitionPt: 'fazer "atchim!"',
      translationPt: 'espirrar', english: 'to sneeze', topics: ['health', 'animals'],
      examples: [
        x("J'____ dès que je vois une fleur.", 'éternue', 'Eu espirro assim que vejo uma flor.'),
        x('Elle a ____ onze fois, nouveau record.', 'éternué', 'Ela espirrou onze vezes, novo recorde.', 'pc'),
        x("Je vais ____... non, c'est passé.", 'éternuer', 'Vou espirrar... não, passou.', 'inf'),
      ],
      explanation: {
        lead: 'Resposta: **à tes souhaits !** Na segunda vez, **à tes amours !**',
        blocks: [
          block('Saúde!', 'Cada espirro tem a sua.', [
            ['à tes **amours** !', 'aos seus amores! (segundo espirro)'],
          ]),
        ],
      },
    }),
    s('savonnette', 'noun', {
      definition: 'petit pain de savon parfumé',
      definitionPt: 'pequeno sabonete perfumado',
      translationPt: 'sabonetinho', english: 'bar of soap', gender: 'f', topics: ['home', 'health'],
      examples: [
        x('Une ____ à la rose dans chaque tiroir.', 'savonnette', 'Um sabonetinho de rosa em cada gaveta.'),
        x("La ____ de l'hôtel est minuscule.", 'savonnette', 'O sabonetinho do hotel é minúsculo.'),
        x('Elle offre des ____ à tout le monde, message reçu.', 'savonnettes', 'Ela dá sabonetinhos a todo mundo, recado entendido.'),
      ],
      explanation: {
        lead: '**-ette**: pequenininha. **Fille**, **fillette**; **maison**, **maisonnette**.',
        blocks: [
          block('-ette', 'Diminutivo delicado.', [
            ['une **maisonnette**', 'uma casinha'],
          ]),
        ],
      },
    }),
    s('pesticide', 'noun', {
      definition: 'produit chimique contre les insectes',
      definitionPt: 'produto químico contra os insetos',
      translationPt: 'agrotóxico, pesticida', english: 'pesticide', gender: 'm', topics: ['nature'],
      examples: [
        x('Sans ____, mais avec des coccinelles.', 'pesticide', 'Sem agrotóxico, mas com joaninhas.'),
        x('Les ____ tuent aussi les abeilles.', 'pesticides', 'Os agrotóxicos matam também as abelhas.'),
        x('Ce ____ est interdit depuis dix ans.', 'pesticide', 'Este agrotóxico está proibido há dez anos.'),
      ],
      explanation: {
        lead: '**-cide** é o que mata: **insecticide**, **homicide**.',
        blocks: [
          block('-cide', 'Família assustadora.', [
            ['un **insecticide**', 'um inseticida'],
          ]),
        ],
      },
    }),
    s('biodiversité', 'noun', {
      definition: "ensemble des êtres vivants d'un lieu",
      definitionPt: 'conjunto dos seres vivos de um lugar',
      translationPt: 'biodiversidade', english: 'biodiversity', gender: 'f', topics: ['nature', 'animals'],
      examples: [
        x('La ____ commence sous une pierre.', 'biodiversité', 'A biodiversidade começa debaixo de uma pedra.'),
        x('Une vieille haie, quelle ____ !', 'biodiversité', 'Uma cerca viva antiga, que biodiversidade!'),
        x('Protéger la ____, même les guêpes ?', 'biodiversité', 'Proteger a biodiversidade, até as vespas?'),
      ],
      explanation: {
        lead: '**-té** no fim: feminino, igual ao nosso "-dade".',
        blocks: [
          block('-té e -dade', 'A regra que vale ouro.', [
            ['la liber**té**, la beau**té**', 'a liberdade, a beleza'],
          ]),
        ],
      },
    }),
    s('pollen', 'noun', {
      definition: 'poudre jaune des fleurs',
      definitionPt: 'pó amarelo das flores',
      translationPt: 'pólen', english: 'pollen', gender: 'm', topics: ['nature', 'health'],
      examples: [
        x('Le ____ a repeint le bus.', 'pollen', 'O pólen repintou o ônibus.', 'pc'),
        x('Allergique au ____, il habite chez une fleuriste.', 'pollen', 'Alérgico a pólen, ele mora com uma florista.'),
        x('Trois kilos de ____ sur mes lunettes.', 'pollen', 'Três quilos de pólen nos meus óculos.'),
      ],
      explanation: {
        lead: 'O final soa "-ène": "pó-lén". No Sahara soprava areia; aqui, isto.',
        blocks: [
          block('A alergia', 'Todo ano, em maio.', [
            ['le **rhume** des foins', 'a rinite alérgica'],
          ]),
        ],
      },
    }),
    s('essaim', 'noun', {
      definition: "grand groupe d'abeilles qui volent ensemble",
      definitionPt: 'grande grupo de abelhas voando juntas',
      translationPt: 'enxame', english: 'swarm', gender: 'm', topics: ['animals'],
      examples: [
        x("Un ____ s'est posé sur le rétroviseur.", 'essaim', 'Um enxame pousou no retrovisor.', 'pc'),
        x("Appelle l'apiculteur, pas les pompiers, pour un ____.", 'essaim', 'Chame o apicultor, não os bombeiros, por causa de um enxame.', 'i'),
        x('Deux ____ cherchent un appartement.', 'essaims', 'Dois enxames procuram apartamento.'),
      ],
      explanation: {
        lead: 'Som "essẽ". De crianças também: **un essaim d\'enfants**.',
        blocks: [
          block('Outros grupos', 'Cada bicho com o seu.', [
            ['un **troupeau** de moutons', 'um rebanho de ovelhas'],
          ]),
        ],
      },
    }),
    s('serre', 'noun', {
      definition: 'maison de verre pour les plantes',
      definitionPt: 'casa de vidro para as plantas',
      translationPt: 'estufa', english: 'greenhouse', gender: 'f', topics: ['nature'],
      examples: [
        x('Dans la ____, il fait quarante degrés.', 'serre', 'Na estufa faz quarenta graus.'),
        x('La ____ protège les tomates, pas le jardinier.', 'serre', 'A estufa protege os tomates, não o jardineiro.'),
        x('Des ____ brillent au loin.', 'serres', 'Estufas brilham ao longe.'),
      ],
      n: 2, // Same id as serré without the accents.
      explanation: {
        lead: "**L'effet de serre**: o efeito estufa. **Les serres** da águia são as garras!",
        blocks: [
          block('Clima', 'Notícia de todo dia.', [
            ["l'effet de **serre**", 'o efeito estufa'],
          ]),
        ],
      },
    }),
    s('engrais', 'noun', {
      definition: 'produit qui aide les plantes à pousser',
      definitionPt: 'produto que ajuda as plantas a crescer',
      translationPt: 'adubo, fertilizante', english: 'fertilizer', gender: 'm', topics: ['nature'],
      examples: [
        x("Un peu d'____, et le basilic prend le pouvoir.", 'engrais', 'Um pouco de adubo, e o manjericão toma o poder.'),
        x("Cet ____ naturel vient du cheval d'à côté.", 'engrais', 'Este adubo natural vem do cavalo ao lado.'),
        x("Trop d'____ brûle les racines.", 'engrais', 'Adubo demais queima as raízes.'),
      ],
      explanation: {
        lead: 'Tem **gras**, gordo, dentro: engorda a terra. O "s" é mudo.',
        blocks: [
          block('Terra gorda', 'O adjetivo.', [
            ['une terre **grasse**', 'uma terra fértil'],
          ]),
        ],
      },
    }),
    s('fumier', 'noun', {
      definition: "mélange de paille et de crottes d'animaux",
      definitionPt: 'mistura de palha e cocô de animais',
      translationPt: 'esterco', english: 'manure', gender: 'm', topics: ['nature', 'animals'],
      examples: [
        x('Le ____ fait les plus belles roses.', 'fumier', 'O esterco faz as rosas mais bonitas.'),
        x('Un tas de ____ fume dans le froid.', 'fumier', 'Um monte de esterco solta fumaça no frio.'),
        x('Violette sent le ____ à trois kilomètres.', 'fumier', 'Violette sente o esterco a três quilômetros.'),
      ],
      explanation: {
        lead: 'Dito a uma pessoa, é um insulto pesado. Deixe na horta.',
        blocks: [
          block('O canto do galo', 'É em cima dele que se canta.', [
            ['le coq sur son **fumier**', 'o galo no seu terreiro'],
          ]),
        ],
      },
    }),
    s('botanique', 'adjective', {
      definition: "qui concerne l'étude des plantes",
      definitionPt: 'que diz respeito ao estudo das plantas',
      translationPt: 'botânico', english: 'botanical', topics: ['nature'],
      examples: [
        x('Un jardin ____ où tout a un nom latin.', 'botanique', 'Um jardim botânico onde tudo tem nome em latim.'),
        x("Une erreur ____ : c'était du persil.", 'botanique', 'Um erro botânico: era salsinha.'),
        x('Des carnets ____ pleins de fleurs plates.', 'botaniques', 'Cadernos botânicos cheios de flores achatadas.'),
      ],
      explanation: {
        lead: 'O nome da ciência é igual: **la botanique**. A pessoa é **un botaniste**.',
        blocks: [
          block('A pessoa', 'De lupa na mão.', [
            ['un **botaniste**', 'um botânico'],
          ]),
        ],
      },
    }),
    s('arbuste', 'noun', {
      definition: 'petit arbre',
      definitionPt: 'árvore pequena',
      translationPt: 'arbusto', english: 'shrub', gender: 'm', topics: ['nature'],
      examples: [
        x('Un ____ cache le panneau « danger ».', 'arbuste', 'Um arbusto esconde a placa "perigo".'),
        x('Cet ____ a plus de cent ans.', 'arbuste', 'Este arbusto tem mais de cem anos.'),
        x('Des ____ taillés en forme de poules.', 'arbustes', 'Arbustos podados em forma de galinhas.'),
      ],
      explanation: {
        lead: 'De **arbre**, mas perdeu o segundo "r" no caminho.',
        blocks: [
          block('O grande', 'Com os dois "r".', [
            ['un **arbre** centenaire', 'uma árvore centenária'],
          ]),
        ],
      },
    }),
    s('buisson', 'noun', {
      definition: 'groupe serré de petites plantes sauvages',
      definitionPt: 'grupo fechado de pequenas plantas selvagens',
      translationPt: 'moita', english: 'bush', gender: 'm', topics: ['nature'],
      examples: [
        x("Le ____ éternue : il y a quelqu'un ?", 'buisson', 'A moita espirrou: tem alguém aí?'),
        x('Un ____ de roses contre le mur.', 'buisson', 'Uma moita de rosas contra o muro.'),
        x('Les enfants se cachent dans les ____.', 'buissons', 'As crianças se escondem nas moitas.'),
      ],
      explanation: {
        lead: 'No provérbio, **le buisson ardent** é a sarça que queima, a de Moisés.',
        blocks: [
          block('Na Bíblia', 'Queima e não acaba.', [
            ['le **buisson** ardent', 'a sarça ardente'],
          ]),
        ],
      },
    }),
    s('sécateur', 'noun', {
      definition: 'outil pour couper les branches',
      definitionPt: 'ferramenta para cortar os galhos',
      translationPt: 'tesoura de poda', english: 'pruning shears', gender: 'm', topics: ['nature', 'home'],
      examples: [
        x('Le ____ claque comme un bec.', 'sécateur', 'A tesoura de poda estala como um bico.'),
        x('Mon ____ a coupé la rose et le gant.', 'sécateur', 'A minha tesoura de poda cortou a rosa e a luva.', 'pc'),
        x('Elle a deux ____, un par humeur.', 'sécateurs', 'Ela tem duas tesouras de poda, uma para cada humor.'),
      ],
      explanation: {
        lead: 'Do latim **secare**, cortar, de onde vêm **section** e a nossa "secção".',
        blocks: [
          block('O verbo', 'Na primavera e no outono.', [
            ['**tailler** les rosiers', 'podar as roseiras'],
          ]),
        ],
      },
    }),
    s('éclore', 'verb', {
      definition: "sortir de l'œuf ou s'ouvrir, pour une fleur",
      definitionPt: 'sair do ovo ou abrir-se, no caso de uma flor',
      translationPt: 'desabrochar, nascer', english: 'to hatch, to bloom', topics: ['nature', 'animals'],
      examples: [
        x("La rose ____ pendant qu'on dort.", 'éclot', 'A rosa desabrocha enquanto a gente dorme.'),
        x('Les poussins sont ____ ce matin.', 'éclos', 'Os pintinhos nasceram esta manhã.', 'pc'),
        x("J'ai vu ____ une fleur en direct.", 'éclore', 'Vi uma flor desabrochar ao vivo.', 'inf'),
      ],
      explanation: {
        lead: 'Verbo raro, quase só na 3ª pessoa: **il éclot**, **elle est éclose**. Talento também **éclot**.',
        blocks: [
          block('Mais simples', 'Para flores.', [
            ["la fleur **s'ouvre**", 'a flor se abre'],
          ]),
        ],
      },
    }),
    s('fané', 'adjective', {
      definition: 'qui a perdu sa fraîcheur, pour une fleur',
      definitionPt: 'que perdeu o frescor, no caso de uma flor',
      translationPt: 'murcho', english: 'wilted', topics: ['nature', 'descriptions'],
      antonym: ['frais', 'fresco'],
      examples: [
        x('Un bouquet ____, mais elle le garde.', 'fané', 'Um buquê murcho, mas ela o guarda.'),
        x('Cette salade est ____, comme moi.', 'fanée', 'Esta alface está murcha, como eu.'),
        x('Des couleurs ____ par le soleil.', 'fanées', 'Cores desbotadas pelo sol.'),
      ],
      explanation: {
        lead: 'O verbo: **se faner**. De fã é outra coisa: **un fan**, com "n" pronunciado.',
        blocks: [
          block('Fã', 'De Violette.', [
            ['je suis **fan** !', 'sou fã!'],
          ]),
        ],
      },
    }),
    s('bucolique', 'adjective', {
      definition: 'de la campagne calme et jolie',
      definitionPt: 'do campo calmo e bonito',
      translationPt: 'bucólico', english: 'bucolic', topics: ['nature', 'descriptions'],
      examples: [
        x('Un pique-nique ____, avec quarante fourmis.', 'bucolique', 'Um piquenique bucólico, com quarenta formigas.'),
        x('La vie ____ commence à cinq heures du matin.', 'bucolique', 'A vida bucólica começa às cinco da manhã.'),
        x('Des photos ____, sans le tracteur.', 'bucoliques', 'Fotos bucólicas, sem o trator.'),
      ],
      explanation: {
        lead: 'Do grego "vaqueiro", dos poemas de Virgílio. Hoje, qualquer piquenique.',
        blocks: [
          block('Outra palavra', 'Do campo, sem poesia.', [
            ['un village **champêtre**', 'uma vila campestre'],
          ]),
        ],
      },
    }),
    s('cueillette', 'noun', {
      definition: 'fait de ramasser des fruits ou des fleurs',
      definitionPt: 'ato de apanhar frutas ou flores',
      translationPt: 'colheita (à mão)', english: 'picking', gender: 'f', topics: ['nature', 'actions'],
      examples: [
        x('La ____ des cerises finit dans la bouche.', 'cueillette', 'A colheita das cerejas termina na boca.'),
        x('Une ____ libre : tu coupes, tu paies.', 'cueillette', 'Colheita livre: você corta, você paga.'),
        x('Après deux ____, mon dos demande pardon.', 'cueillettes', 'Depois de duas colheitas, as minhas costas pedem perdão.'),
      ],
      explanation: {
        lead: 'À mão é **la cueillette**; do trigo, de máquina, **la moisson**; em geral, **la récolte**.',
        blocks: [
          block('Do trigo', 'Poeira dourada.', [
            ['la **moisson** du blé', 'a colheita do trigo'],
          ]),
        ],
      },
    }),
    s('araignée', 'noun', {
      definition: 'animal à huit pattes qui fait une toile',
      definitionPt: 'animal de oito patas que faz uma teia',
      translationPt: 'aranha', english: 'spider', gender: 'f', topics: ['animals'],
      examples: [
        x('Une ____ a adopté mon chapeau.', 'araignée', 'Uma aranha adotou o meu chapéu.', 'pc'),
        x("L'____ attend, elle a tout son temps.", 'araignée', 'A aranha espera, ela tem todo o tempo do mundo.'),
        x("J'ai peur des ____, pas des lions.", 'araignées', 'Tenho medo de aranhas, não de leões.'),
      ],
      explanation: {
        lead: 'A teia: **une toile**. Daí **la Toile**, a web!',
        blocks: [
          block('A web', 'Com maiúscula.', [
            ['sur la **Toile**', 'na internet'],
          ]),
        ],
      },
    }),
    s('puer', 'verb', {
      definition: 'sentir très mauvais',
      definitionPt: 'cheirar muito mal',
      translationPt: 'feder', english: 'to stink', topics: ['descriptions', 'actions'],
      antonym: ['embaumer', 'perfumar'],
      examples: [
        x('Ça ____ ! Qui a ouvert ce fromage ?', 'pue', 'Está fedendo! Quem abriu este queijo?'),
        x('Mes chaussures ont ____ toute la nuit.', 'pué', 'Os meus sapatos federam a noite toda.', 'pc'),
        x('Tes bottes vont ____ pendant un mois.', 'puer', 'As suas botas vão feder por um mês.', 'inf'),
      ],
      explanation: {
        lead: 'Só três letras no presente: **ça pue**. Educado: **ça sent mauvais**.',
        blocks: [
          block('Educado', 'Diante da sogra.', [
            ['ça **sent** un peu fort', 'está com um cheirinho forte'],
          ]),
        ],
      },
    }),
    s('tache', 'noun', {
      definition: 'marque sale sur un vêtement',
      definitionPt: 'marca suja numa roupa',
      translationPt: 'mancha', english: 'stain', gender: 'f', topics: ['clothes', 'descriptions'],
      examples: [
        x('Une ____ de vin en forme de France.', 'tache', 'Uma mancha de vinho em forma de França.'),
        x('Cette ____ était là avant moi.', 'tache', 'Esta mancha estava aqui antes de mim.', 'im'),
        x('Des ____ de rousseur sur le nez.', 'taches', 'Sardas no nariz.'),
      ],
      explanation: {
        lead: 'Sem chapéu, mancha; com chapéu, **une tâche** é uma tarefa.',
        blocks: [
          block('Com chapéu', 'Na lista da geladeira.', [
            ['une **tâche** ménagère', 'uma tarefa doméstica'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Avoir du nez', {
      definition: "deviner juste, avoir de l'instinct",
      definitionPt: 'Ela não viu nada, mas já sabia que ia chover.',
      translationPt: 'ter faro', english: 'To have a good instinct', topics: ['people'],
      example: { text: 'Pour choisir un melon, il faut avoir du ____.', answer: 'nez', wrong: ['né', 'net', 'nuit'], pt: 'Para escolher um melão, é preciso ter faro.' },
      explanation: {
        lead: 'Violette tem os dois: o de verdade e o do instinto.',
        blocks: [
          block('A olho', 'Outro sentido.', [
            ['à vue de **nez**', 'a olho, por alto'],
          ]),
        ],
      },
    }),
    p('Avoir le nez fin', {
      definition: 'savoir trouver ou deviner les bonnes choses',
      definitionPt: 'Comprou o terreno um ano antes da estrada.',
      translationPt: 'ter faro fino', english: 'To be shrewd', topics: ['people'],
      example: { text: 'Elle a dû avoir le nez ____ pour acheter ce champ.', answer: 'fin', wrong: ['faim', 'fine', 'vin'], pt: 'Ela deve ter tido faro fino para comprar este campo.' },
      explanation: {
        lead: '**Fin** aqui é "fino, sensível". O fim é **la fin**.',
        blocks: [
          block('O fim', 'Aparece no cinema.', [
            ["c'est la **fin**", 'é o fim'],
          ]),
        ],
      },
    }),
    p("Mener quelqu'un par le bout du nez", {
      definition: "faire faire à une personne tout ce qu'on veut",
      definitionPt: 'Ela pede, ele corre. Sempre, há trinta anos.',
      translationPt: 'levar alguém no cabresto', english: 'To lead someone by the nose', topics: ['people'],
      example: { text: 'Violette sait mener son mari par le ____ du nez.', answer: 'bout', wrong: ['bouts', 'boue', 'tout'], pt: 'Violette sabe levar o marido no cabresto.' },
      explanation: {
        lead: '**Le bout** é a pontinha. Como se leva um boi, pela argola.',
        blocks: [
          block('Na ponta', 'Da língua, de novo.', [
            ['sur le **bout** de la langue', 'na ponta da língua'],
          ]),
        ],
      },
    }),
    p("Ne pas pouvoir sentir quelqu'un", {
      definition: 'détester une personne',
      definitionPt: 'Ele entra, ela sai. Sem uma palavra.',
      translationPt: 'não ir com a cara de alguém', english: 'To not be able to stand someone', topics: ['feelings'],
      example: { text: 'Mon chat ne peut pas ____ le facteur.', answer: 'sentir', wrong: ['mentir', 'sentier', 'sortir'], pt: 'O meu gato não vai com a cara do carteiro.' },
      explanation: {
        lead: 'Nem o cheiro! No Brasil, é a cara que incomoda.',
        blocks: [
          block('Mais curto', 'O mesmo desgosto.', [
            ['je ne peux pas le **voir**', 'não posso nem ver ele'],
          ]),
        ],
      },
    }),
    p('Être fleur bleue', {
      definition: 'être très romantique et sentimental',
      definitionPt: 'Chora em casamento, até de desconhecido.',
      translationPt: 'ser romântico incurável', english: 'To be a hopeless romantic', topics: ['feelings', 'people'],
      example: { text: 'Il pleure devant les mariages, il doit être fleur ____.', answer: 'bleue', wrong: ['bleus', 'rouge', 'blanche'], pt: 'Ele chora em casamentos, deve ser um romântico incurável.' },
      explanation: {
        lead: 'Do poeta alemão Novalis: a flor azul era o amor impossível.',
        blocks: [
          block('Vermelho', 'Outra cor, outro humor.', [
            ['voir **rouge**', 'ficar furioso'],
          ]),
        ],
      },
    }),
    p('Avoir une araignée au plafond', {
      definition: 'être un peu fou',
      definitionPt: 'Ela conversa com as abelhas e espera a resposta.',
      translationPt: 'ter um parafuso a menos', english: 'To have bats in the belfry', topics: ['people'],
      example: { text: 'Il parle à son tracteur, il doit avoir une araignée au ____.', answer: 'plafond', wrong: ['plafonds', 'placard', 'balcon'], pt: 'Ele fala com o trator, deve ter um parafuso a menos.' },
      explanation: {
        lead: 'O teto é a sua cabeça: ninguém limpa há tempos.',
        blocks: [
          block('Outra loucura', 'Também no telhado.', [
            ['être un peu **toqué**', 'ser meio pirado'],
          ]),
        ],
      },
    }),
    p('Pousser comme des champignons', {
      definition: 'apparaître vite et en grand nombre',
      definitionPt: 'Um hotel novo. Dois. Cinco. No mês passado, nada.',
      translationPt: 'brotar feito cogumelo', english: 'To spring up like mushrooms', topics: ['nature', 'descriptions'],
      example: { text: 'Les boutiques de lavande vont pousser comme des ____.', answer: 'champignons', wrong: ['champions', 'champignon', 'compagnons'], pt: 'As lojas de lavanda vão brotar feito cogumelo.' },
      explanation: {
        lead: 'Igual a nós. Aqui, levam o cogumelo ao farmacêutico, lembra?',
        blocks: [
          block('Pisar fundo', 'Outro cogumelo!', [
            ['appuyer sur le **champignon**', 'pisar no acelerador'],
          ]),
        ],
      },
    }),
    p("Mettre des paillettes dans la vie de quelqu'un", {
      definition: 'apporter de la joie et du rêve à une personne',
      definitionPt: 'Sem você, tudo era cinza. Agora, brilha.',
      translationPt: 'dar brilho à vida de alguém', english: "To add sparkle to someone's life", topics: ['feelings'],
      example: { text: 'Un bouquet suffit à mettre des ____ dans la vie de mamie.', answer: 'paillettes', wrong: ['poussettes', 'paillette', 'assiettes'], pt: 'Um buquê basta para dar brilho à vida da vovó.' },
      explanation: {
        lead: 'Vem de um quadro humorístico: **« des paillettes dans ma vie, Kevin ! »**',
        blocks: [
          block('A frase famosa', 'Peça ao seu amor.', [
            ['mets des **paillettes** dans ma vie !', 'ponha brilho na minha vida!'],
          ]),
        ],
      },
    }),
    p('Avoir la main verte', {
      definition: 'être doué pour faire pousser les plantes',
      definitionPt: 'Ela plantou um palito. Nasceu uma árvore.',
      translationPt: 'ter mão boa para plantas', english: 'To have a green thumb', topics: ['nature'],
      example: { text: 'Mon cactus est mort, je ne dois pas avoir la main ____.', answer: 'verte', wrong: ['verre', 'vert', 'ouverte'], pt: 'O meu cacto morreu, eu não devo ter mão boa para plantas.' },
      explanation: {
        lead: 'A mão inteira! Em inglês, só o polegar, **a green thumb**.',
        blocks: [
          block('Verde', 'Outra pessoa verde.', [
            ['se mettre au **vert**', 'ir descansar no campo'],
          ]),
        ],
      },
    }),
    p("Séparer le bon grain de l'ivraie", {
      definition: 'distinguer les bonnes choses des mauvaises',
      definitionPt: 'Cem conselhos na internet. Três prestam.',
      translationPt: 'separar o joio do trigo', english: 'To separate the wheat from the chaff', topics: ['communication'],
      example: { text: "Il faut goûter tous les miels pour séparer le bon ____ de l'ivraie.", answer: 'grain', wrong: ['train', 'grand', 'gras'], pt: 'É preciso provar todos os méis para separar o joio do trigo.' },
      explanation: {
        lead: "Da Bíblia. **L'ivraie** é o joio, que embebedava: a palavra é prima de **ivre**.",
        blocks: [
          block('Bêbado', 'Do mesmo susto.', [
            ['il est **ivre**', 'ele está bêbado'],
          ]),
        ],
      },
    }),
    p('Une odeur de sainteté', {
      definition: "une très bonne réputation auprès de quelqu'un, souvent au négatif",
      definitionPt: 'O chefe nem olha para ele desde a festa.',
      translationPt: 'boa reputação (cair nas graças)', english: "To be in someone's good graces", topics: ['people', 'work'],
      example: { text: "Le chat n'est pas en ____ de sainteté chez le parfumeur.", answer: 'odeur', wrong: ['odeurs', 'ordre', 'ardeur'], pt: 'O gato não está nas graças do perfumista.' },
      explanation: {
        lead: 'Dizia-se que o corpo dos santos cheirava a flores. Quase sempre com **ne pas**.',
        blocks: [
          block('Sem santos', 'O jeito simples.', [
            ["il n'est pas très **aimé**", 'ele não é muito querido'],
          ]),
        ],
      },
    }),
    p('Se mettre au parfum', {
      definition: 'se faire raconter un secret ou une nouvelle (familier)',
      definitionPt: 'Todo mundo cochicha. Só você não sabe de nada.',
      translationPt: 'ficar por dentro', english: 'To get in the know', topics: ['communication'],
      example: { text: 'Raconte, je veux me mettre au ____ !', answer: 'parfum', wrong: ['parfums', 'pardon', 'partout'], pt: 'Conte, quero ficar por dentro!' },
      explanation: {
        lead: 'Gíria de filme policial. **Être au parfum**: já estar sabendo.',
        blocks: [
          block('Já sei', 'De óculos escuros.', [
            ['je suis au **parfum**', 'estou por dentro'],
          ]),
        ],
      },
    }),
    p('Faire bon ménage', {
      definition: "bien s'entendre, bien aller ensemble",
      definitionPt: 'Mel e queijo. Ninguém esperava, e funcionou.',
      translationPt: 'combinar bem, dar-se bem', english: 'To get along well', topics: ['people', 'food'],
      example: { text: 'Les abeilles et la lavande semblent faire bon ____.', answer: 'ménage', wrong: ['manège', 'mariage', 'ménages'], pt: 'As abelhas e a lavanda parecem se dar bem.' },
      explanation: {
        lead: '**Le ménage** é o casal, a casa e... a faxina! Os três precisam combinar.',
        blocks: [
          block('A faxina', 'Sábado de manhã.', [
            ['faire le **ménage**', 'fazer a faxina'],
          ]),
        ],
      },
    }),
    p('Être la mouche du coche', {
      definition: "s'agiter beaucoup sans être utile",
      definitionPt: 'Ele corre, grita, dá ordens. Não carregou nada.',
      translationPt: 'fazer muito barulho por nada', english: 'To be a busybody', topics: ['people', 'actions'],
      example: { text: "Porte un sac au lieu d'être la mouche du ____ !", answer: 'coche', wrong: ['coches', 'poche', 'cloche'], pt: 'Carregue um saco em vez de fazer muito barulho por nada!' },
      explanation: {
        lead: 'Outra de La Fontaine: a mosca acha que é ela quem puxa a carruagem.',
        blocks: [
          block('A lição', 'De tanto zumbir.', [
            ['elle croit **tout** faire', 'ela acha que faz tudo'],
          ]),
        ],
      },
    }),
    p('Reprendre du poil de la bête', {
      definition: 'retrouver des forces après un moment difficile',
      definitionPt: 'Ontem murcha; hoje, em pé, três folhas novas.',
      translationPt: 'recuperar as forças', english: 'To perk up again', topics: ['health'],
      example: { text: "Avec un peu d'eau, la plante va reprendre du ____ de la bête.", answer: 'poil', wrong: ['pile', 'poire', 'poils'], pt: 'Com um pouco de água, a planta vai recuperar as forças.' },
      explanation: {
        lead: 'Antigamente se punha o pelo do cachorro na mordida, para curar. Não tente!',
        blocks: [
          block('Pelado', 'O mesmo pelo.', [
            ['être à **poil**', 'estar pelado'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('valensole-ruches', 'La visite des ruches', {
      cefr: 'B2',
      summaryPt: 'No campo: vinte mil abelhas e um chapéu com furo',
      topics: ['animals', 'nature'],
      dialogue: {
        scene: 'Un apiculteur te prête une combinaison. Elle a un petit trou.',
        scenePt: 'Um apicultor empresta um macacão para você. Tem um furinho.',
        partner: { name: 'Augustin, apiculteur', icon: '🐝' },
        turns: [
          { speaker: 'them', text: 'Mets ça. Ne bouge pas trop vite. Et ne souffle pas sur elles.', pt: 'Vista isto. Não se mexa rápido demais. E não sopre nelas.' },
          { speaker: 'you', text: "Ne tape jamais sur une ____. J'ai bien compris.", answer: 'ruche', wrong: ['ruches', 'rue', 'ruine'], pt: 'Nunca bata numa colmeia. Entendi bem.' },
          { speaker: 'them', text: 'Jamais, non ! Sauf lui, là-bas. Il court encore.', pt: 'Nunca, não! Exceto aquele ali. Ainda está correndo.' },
          { speaker: 'you', text: 'Il y a un trou dans mon chapeau, non ?', pt: 'Tem um furo no meu chapéu, não tem?', wrong: ['Il y a une trou dans mon chapeau, non ?', 'Il y a un trou en mon chapeau, non ?', 'Il est un trou dans mon chapeau, non ?'] },
          { speaker: 'them', text: "Un tout petit. C'est l'entrée des visiteurs.", pt: 'Um bem pequeno. É a entrada dos visitantes.' },
          { speaker: 'you', text: "Un ____ d'abeilles, ou ton téléphone ? Il est très près !", answer: 'bourdonnement', wrong: ['bourdonnements', 'bonnet', 'bouton'], pt: 'Um zumbido de abelhas, ou o seu celular? Está muito perto!' },
          { speaker: 'them', text: "C'est la reine de la curiosité. Elle s'appelle Jeannine.", pt: 'É a rainha da curiosidade. Ela se chama Jeannine.' },
          { speaker: 'you', text: 'Elles ont toutes un nom ?', pt: 'Todas têm nome?', wrong: ['Elles ont tout un nom ?', 'Elles sont toutes un nom ?', 'Elles ont toutes une nom ?'] },
          { speaker: 'them', text: "Seulement les cent premières. Après, j'ai abandonné.", pt: 'Só as cem primeiras. Depois eu desisti.' },
          { speaker: 'you', text: 'Il parle à son tracteur, il doit avoir une araignée au ____.', answer: 'plafond', wrong: ['plafonds', 'placard', 'balcon'], pt: 'Ele fala com o trator, deve ter um parafuso a menos.' },
          { speaker: 'them', text: 'Moi, je parle aux abeilles. Le voisin, au tracteur. Chacun ses amis.', pt: 'Eu falo com as abelhas. O vizinho, com o trator. Cada um com os seus amigos.' },
          { speaker: 'you', text: "J'____ dès que je vois une fleur. Et là, il y en a mille...", answer: 'éternue', wrong: ['éternuions', 'éternuent', 'éternuer'], pt: 'Eu espirro assim que vejo uma flor. E aqui há mil...' },
          { speaker: 'them', text: 'Surtout pas maintenant ! Pince ton nez !', pt: 'Agora não, de jeito nenhum! Aperte o nariz!' },
          { speaker: 'you', text: "Je vais ____... non, c'est passé. Ouf !", answer: 'éternuer', wrong: ['éternue', 'éternuons', 'éternuez'], pt: 'Vou espirrar... não, passou. Ufa!' },
          { speaker: 'them', text: "Bravo. Jeannine t'aime bien. Elle s'est posée sur ta main.", pt: 'Parabéns. Jeannine gostou de você. Ela pousou na sua mão.' },
          { speaker: 'you', text: 'Des mots ____ pour une abeille fâchée. Bonjour, madame.', answer: 'apaisants', wrong: ['apaisant', 'apaisante', 'apprenti'], pt: 'Palavras tranquilizadoras para uma abelha brava. Bom dia, senhora.' },
          { speaker: 'them', text: 'Ha ha ! Allez, on goûte le miel. À la cuillère.', pt: 'Ha, ha! Vamos, vamos provar o mel. De colher.' },
          { speaker: 'you', text: "C'est le meilleur de ma vie !", pt: 'É o melhor da minha vida!', wrong: ["C'est le mieux de ma vie !", "C'est le meilleur de mon vie !", "C'est la meilleur de ma vie !"] },
          { speaker: 'them', text: "Dis-le-lui. Elle y a travaillé tout l'été.", pt: 'Diga isso a ela. Ela trabalhou nele o verão inteiro.' },
          { speaker: 'you', text: "Un ____ s'est posé sur le rétroviseur. Jeannine, tu connais ces gens ?", answer: 'essaim', wrong: ['essaims', 'essai', 'escrime'], pt: 'Um enxame pousou no retrovisor. Jeannine, você conhece essa gente?' },
          { speaker: 'them', text: "C'est sa sœur. Elle veut voir Paris en bus.", pt: 'É a irmã dela. Ela quer conhecer Paris de ônibus.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Violette pense que l'odorat dit toujours la vérité. Toi, tu fais plus confiance à tes yeux.",
      scenePt: 'Violette acha que o olfato sempre diz a verdade. Você confia mais nos seus olhos.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Ferme les yeux. Savon à l'orange, café, et... un petit mensonge.", pt: 'Feche os olhos. Sabonete de laranja, café e... uma mentirinha.' },
        { speaker: 'you', text: "Quel mensonge ? Je n'ai rien dit !", pt: 'Que mentira? Eu não disse nada!', wrong: ["Quel mensonge ? Je n'ai dit rien !", "Quelle mensonge ? Je n'ai rien dit !", "Quel mensonge ? Je n'ai rien dire !"] },
        { speaker: 'them', text: "Voilà, le mensonge sent la sueur froide. Qu'as-tu mangé dans mon jardin ?", pt: 'Pronto, a mentira tem cheiro de suor frio. O que você comeu no meu jardim?' },
        { speaker: 'you', text: 'Cette ____ était là avant moi. Bon, une cerise. Une seule, promis.', answer: 'tache', wrong: ['taches', 'tacher', 'tâches'], pt: 'Esta mancha já estava aqui antes de mim. Está bem, uma cereja. Uma só, juro.' },
        { speaker: 'them', text: 'Sept. Et une framboise. Les yeux se trompent, le nez jamais.', pt: 'Sete. E uma framboesa. Os olhos se enganam, o nariz nunca.' },
        { speaker: 'you', text: 'Et quand tu as un rhume ?', pt: 'E quando você está resfriada?', wrong: ['Et quand tu es un rhume ?', 'Et quand tu as une rhume ?', 'Et quant tu as un rhume ?'] },
        { speaker: 'them', text: "Quand j'ai un rhume, je ne parle à personne. C'est trop dangereux.", pt: 'Quando estou resfriada, não falo com ninguém. É perigoso demais.' },
        { speaker: 'you', text: 'Un ____ de vanille, sans vanille. Là, ton nez se trompe !', answer: 'arôme', wrong: ['arômes', 'arme', 'arbre'], pt: 'Um aroma de baunilha, sem baunilha. Aí o seu nariz se engana!' },
        { speaker: 'them', text: 'Aïe. Un point pour toi. Mais décris-moi ce champ, sans la couleur.', pt: 'Ai. Um ponto para você. Mas descreva este campo para mim, sem a cor.' },
        { speaker: 'you', text: 'Une ____ de miel et de pierre chaude. Et un peu de tracteur.', answer: 'senteur', wrong: ['senteurs', 'sécateur', 'sentier'], pt: 'Uma fragrância de mel e de pedra quente. E um pouco de trator.' },
        { speaker: 'them', text: 'Le tracteur ! Bravo. Aucun touriste ne sent jamais le tracteur.', pt: 'O trator! Parabéns. Nenhum turista nunca sente o trator.' },
        { speaker: 'you', text: "Mais avec les yeux, je vois l'horizon.", pt: 'Mas com os olhos eu vejo o horizonte.', wrong: ["Mais avec les yeux, je vois l'horizons.", "Mais avec les œils, je vois l'horizon.", "Mais avec les yeux, je voir l'horizon."] },
        { speaker: 'them', text: "L'horizon ne reste pas sur ta chemise. L'odeur, si.", pt: 'O horizonte não fica na sua camisa. O cheiro, sim.' },
        { speaker: 'you', text: "Un ____ vide, mais l'odeur reste. C'est vrai, c'est comme un souvenir.", answer: 'flacon', wrong: ['flacons', 'flocon', 'façon'], pt: 'Um frasco vazio, mas o cheiro fica. É verdade, é como uma lembrança.' },
        { speaker: 'them', text: 'Le parfum de ma mère, dans un foulard, depuis trente ans.', pt: 'O perfume da minha mãe, num lenço, há trinta anos.' },
        { speaker: 'you', text: 'Pour choisir un melon, il faut avoir du ____.', answer: 'nez', wrong: ['né', 'net', 'nuit'], pt: 'Para escolher um melão, é preciso ter faro.' },
        { speaker: 'them', text: 'Et pour choisir ses amis. Toi, je te garde.', pt: 'E para escolher os amigos. Você, eu vou guardar.' },
        { speaker: 'you', text: 'Alors, les deux : les yeux et le nez.', pt: 'Então, os dois: os olhos e o nariz.', wrong: ['Alors, les deux : les yeux et la nez.', 'Alors, le deux : les yeux et le nez.', 'Alors, les deuxième : les yeux et le nez.'] },
        { speaker: 'them', text: 'Et la bouche, pour le miel. On a oublié la bouche.', pt: 'E a boca, para o mel. Esquecemos a boca.' },
        { speaker: 'you', text: 'Une musique ____ de cigales enregistrées. Et les oreilles !', answer: 'relaxante', wrong: ['relaxant', 'relaxants', 'retraite'], pt: 'Uma música relaxante de cigarras gravadas. E os ouvidos!' },
        { speaker: 'them', text: 'Accordé. Et rends-moi la huitième cerise, dans ta poche.', pt: 'Combinado. E me devolva a oitava cereja, no seu bolso.' },
      ],
    },
    {
      scene: 'Des visiteurs piétinent les champs pour faire des photos. Violette veut tout fermer ; tu cherches une solution.',
      scenePt: 'Visitantes pisoteiam os campos para tirar fotos. Violette quer fechar tudo; você procura uma solução.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Regarde ! Une mariée dans MA lavande. Ce n'est même pas son mariage !", pt: 'Olhe! Uma noiva na MINHA lavanda. Nem é o casamento dela!' },
        { speaker: 'you', text: 'Une robe ____ perdue dans la lavande. Elle est jolie, quand même.', answer: 'mauve', wrong: ['mauves', 'magie', 'masse'], pt: 'Um vestido lilás perdido na lavanda. É bonita, mesmo assim.' },
        { speaker: 'them', text: 'Elle sent le plastique ! Je ferme. Barrières, chiens, serpents.', pt: 'Ela cheira a plástico! Vou fechar. Cercas, cachorros, cobras.' },
        { speaker: 'you', text: 'Des serpents ? Tu exagères un peu.', pt: 'Cobras? Você está exagerando um pouco.', wrong: ['Des serpents ? Tu exagère un peu.', 'Des serpents ? Tu exagères une peu.', 'De serpents ? Tu exagères un peu.'] },
        { speaker: 'them', text: 'Un petit serpent, alors. Ils arrachent les fleurs !', pt: 'Uma cobrinha, então. Eles arrancam as flores!' },
        { speaker: 'you', text: 'Interdit de ____, même une petite branche. Écris-le sur un panneau.', answer: 'cueillir', wrong: ['cueillons', 'cueillez', 'cueillions'], pt: 'Proibido colher, até um raminho. Escreva isso numa placa.' },
        { speaker: 'them', text: 'Ils se photographient devant le panneau !', pt: 'Eles tiram foto na frente da placa!' },
        { speaker: 'you', text: 'Alors, laisse-leur une seule rangée.', pt: 'Então deixe uma só fileira para eles.', wrong: ['Alors, laisse-les une seule rangée.', 'Alors, laisse-leur un seul rangée.', 'Alors, laisses-leur une seule rangée.'] },
        { speaker: 'them', text: 'Une rangée... La plus moche ? Celle près du fumier ?', pt: 'Uma fileira... A mais feia? Aquela perto do esterco?' },
        { speaker: 'you', text: 'Le ____ fait les plus belles roses. Et ils ne resteront pas longtemps.', answer: 'fumier', wrong: ['fumiers', 'fumée', 'fusée'], pt: 'O esterco faz as rosas mais bonitas. E eles não vão ficar muito tempo.' },
        { speaker: 'them', text: "Ha ha ! Tu as l'esprit tordu, j'aime ça.", pt: 'Ha, ha! Você tem a mente torta, gosto disso.' },
        { speaker: 'you', text: 'Une ____ libre : tu coupes, tu paies. Tout le monde est content.', answer: 'cueillette', wrong: ['cueillettes', 'cuillère', 'cuisine'], pt: 'Colheita livre: você corta, você paga. Todo mundo fica contente.' },
        { speaker: 'them', text: 'Et avec cet argent, je sauve la haie des abeilles.', pt: 'E com esse dinheiro eu salvo a cerca viva das abelhas.' },
        { speaker: 'you', text: 'Protéger la ____, même les guêpes ? Même elles, oui.', answer: 'biodiversité', wrong: ['biodiversités', 'bière', 'bicyclette'], pt: 'Proteger a biodiversidade, até as vespas? Até elas, sim.' },
        { speaker: 'them', text: 'Même les guêpes. Elles sentent le caramel, tu sais ?', pt: 'Até as vespas. Elas cheiram a caramelo, sabia?' },
        { speaker: 'you', text: 'Je préfère ne pas vérifier.', pt: 'Prefiro não conferir.', wrong: ['Je préfère ne vérifier pas.', 'Je préfères ne pas vérifier.', 'Je préfère ne pas vérifié.'] },
        { speaker: 'them', text: 'Tiens, la mariée te fait signe. Elle veut une photo avec le bus.', pt: 'Veja, a noiva está acenando para você. Ela quer uma foto com o ônibus.' },
        { speaker: 'you', text: "Un brin de lavande ____ toute l'armoire. Offre-lui ça, elle partira heureuse.", answer: 'parfume', wrong: ['parfumer', 'parfumons', 'parfumez'], pt: 'Um raminho de lavanda perfuma o armário todo. Dê isso a ela, vai embora feliz.' },
        { speaker: 'them', text: 'Bon. Et moi, je lui offre une savonnette. Pour le plastique.', pt: 'Bom. E eu dou um sabonetinho a ela. Por causa do plástico.' },
        { speaker: 'you', text: 'Les abeilles et la lavande semblent faire bon ____.', answer: 'ménage', wrong: ['manège', 'mariage', 'ménages'], pt: 'As abelhas e a lavanda parecem se dar bem.' },
        { speaker: 'them', text: 'Et les touristes et moi, un jour, peut-être.', pt: 'E os turistas e eu, um dia, quem sabe.' },
      ],
    },
  ],
}
