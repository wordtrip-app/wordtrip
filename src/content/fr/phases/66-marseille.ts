import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 66: Marseille. The old port: football, fish, street talk and exaggeration.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:16'].boss

export const phase66: Phase = {
  id: 'fr:b2:16',
  number: 66,
  cefr: 'B2',
  city: 'Marselha',
  region: 'França',
  arrival: 'O porto cheira a sardinha, café e discussão. Todo mundo fala com as mãos, e o sotaque canta. O micro-ônibus buzina uma vez, e três desconhecidos respondem. Marselha já adotou você.',
  senses: [
    s('dribbler', 'verb', {
      definition: 'passer un adversaire avec le ballon au pied',
      definitionPt: 'passar por um adversário com a bola no pé',
      translationPt: 'driblar', english: 'to dribble', topics: ['sports'],
      examples: [
        x('Il ____ trois joueurs et un chien.', 'dribble', 'Ele dribla três jogadores e um cachorro.'),
        x('Elle a ____ même son propre gardien.', 'dribblé', 'Ela driblou até o próprio goleiro.', 'pc'),
        x('Tu vas ____ la question longtemps ?', 'dribbler', 'Você vai driblar a pergunta por muito tempo?', 'inf'),
      ],
      explanation: {
        lead: 'Do inglês, com dois "b". O chapéu é **le sombrero**, a caneta é **le petit pont**: a pontezinha!',
        blocks: [
          block('A caneta', 'Entre as pernas.', [
            ['un petit **pont**', 'uma caneta (no futebol)'],
          ]),
        ],
      },
    }),
    s('amarrer', 'verb', {
      definition: 'attacher un bateau avec une corde',
      definitionPt: 'prender um barco com uma corda',
      translationPt: 'amarrar, atracar', english: 'to moor', topics: ['actions', 'transport'],
      examples: [
        x('On ____ le bateau devant le café.', 'amarre', 'A gente amarra o barco na frente do café.'),
        x('Il a mal ____ sa barque : elle est en Corse.', 'amarré', 'Ele amarrou mal o barco: ele está na Córsega.', 'pc'),
        x('Aide-moi à ____ avant le vent.', 'amarrer', 'Me ajude a amarrar antes do vento.', 'inf'),
      ],
      explanation: {
        lead: 'Só barco se **amarre**. Sapato se **lace**, pacote se **attache**.',
        blocks: [
          block('O contrário', 'Partida!', [
            ['larguez les **amarres** !', 'soltem as amarras!'],
          ]),
        ],
      },
    }),
    s('insulter', 'verb', {
      definition: "dire des mots méchants à quelqu'un",
      definitionPt: 'dizer palavras feias a alguém',
      translationPt: 'insultar, xingar', english: 'to insult', topics: ['communication', 'feelings'],
      examples: [
        x('Ici, on ____ ses amis avec amour.', 'insulte', 'Aqui a gente xinga os amigos com carinho.'),
        x("Il m'a ____, puis il m'a payé un café.", 'insulté', 'Ele me xingou, depois me pagou um café.', 'pc'),
        x("Je refuse d'____ un poisson.", 'insulter', 'Eu me recuso a insultar um peixe.', 'inf'),
      ],
      explanation: {
        lead: 'O nome é masculino: **un gros mot** é o palavrão.',
        blocks: [
          block('Palavrão', 'Vinte centavos no pote.', [
            ['dire des gros **mots**', 'falar palavrão'],
          ]),
        ],
      },
    }),
    s('bousculer', 'verb', {
      definition: "pousser quelqu'un en passant",
      definitionPt: 'empurrar alguém ao passar',
      translationPt: 'esbarrar, empurrar', english: 'to jostle', topics: ['actions'],
      examples: [
        x('On se ____ devant la criée.', 'bouscule', 'A gente se empurra na frente do leilão de peixe.'),
        x('Pardon, je vous ai ____.', 'bousculé', 'Desculpe, eu esbarrei no senhor.', 'pc'),
        x('Il ne faut pas ____ ses habitudes.', 'bousculer', 'Não se deve mexer nos hábitos dele.', 'inf'),
      ],
      explanation: {
        lead: 'Também é apressar: **ne me bouscule pas !**',
        blocks: [
          block('Devagar', 'De manhã cedo.', [
            ['ne me **bouscule** pas !', 'não me apresse!'],
          ]),
        ],
      },
    }),
    s('savonner', 'verb', {
      definition: 'laver avec un produit qui mousse',
      definitionPt: 'lavar com um produto que faz espuma',
      translationPt: 'ensaboar', english: 'to soap', topics: ['home', 'actions'],
      examples: [
        x('Il ____ le bateau comme un bébé.', 'savonne', 'Ele ensaboa o barco como um bebê.'),
        x("Je me suis ____, et l'eau s'est arrêtée.", 'savonné', 'Eu me ensaboei, e a água acabou.', 'pc'),
        x('Va te ____ les mains, tu sens la sardine.', 'savonner', 'Vá ensaboar as mãos, você está cheirando a sardinha.', 'inf'),
      ],
      explanation: {
        lead: '**Savonner la planche** a alguém: ensaboar a tábua para ele escorregar.',
        blocks: [
          block('A rasteira', 'Do colega invejoso.', [
            ["il m'a **savonné** la planche", 'ele puxou o meu tapete'],
          ]),
        ],
      },
    }),
    s('rincer', 'verb', {
      definition: "passer à l'eau propre pour finir de laver",
      definitionPt: 'passar em água limpa para terminar de lavar',
      translationPt: 'enxaguar', english: 'to rinse', topics: ['home', 'actions'],
      examples: [
        x("____ tes pieds avant d'entrer.", 'Rince', 'Enxágue os pés antes de entrar.', 'i'),
        x("On s'est fait ____ par l'orage.", 'rincer', 'A tempestade nos deu um banho.', 'inf'),
        x('Elle ____ les verres sans regarder.', 'rince', 'Ela enxágua os copos sem olhar.'),
      ],
      explanation: {
        lead: "Gíria: **c'est moi qui rince**, a rodada é por minha conta.",
        blocks: [
          block('A rodada', 'Todos aplaudem.', [
            ["c'est moi qui **rince** !", 'essa rodada é minha!'],
          ]),
        ],
      },
    }),
    s('criée', 'noun', {
      definition: 'vente de poissons au port, à voix haute',
      definitionPt: 'venda de peixe no porto, em voz alta',
      translationPt: 'leilão de peixe', english: 'fish auction', gender: 'f', topics: ['food', 'money'],
      examples: [
        x('La ____ commence quand la ville dort.', 'criée', 'O leilão de peixe começa quando a cidade dorme.'),
        x('À la ____, ne lève jamais la main pour saluer !', 'criée', 'No leilão, nunca levante a mão para cumprimentar!', 'i'),
        x('Les vieilles ____ sentent encore la mer.', 'criées', 'Os antigos mercados de leilão ainda cheiram a mar.'),
      ],
      explanation: {
        lead: 'De **crier**, gritar: quem grita vende. Hoje se aperta um botão.',
        blocks: [
          block('Nas ruas', 'O jornal de antigamente.', [
            ['**crier** les prix', 'gritar os preços'],
          ]),
        ],
      },
    }),
    s('hameçon', 'noun', {
      definition: 'petit crochet de métal pour la pêche',
      definitionPt: 'ganchinho de metal para a pesca',
      translationPt: 'anzol', english: 'fish hook', gender: 'm', topics: ['nature', 'hobbies'],
      examples: [
        x("L'____ a pris ma casquette.", 'hameçon', 'O anzol pegou o meu boné.', 'pc'),
        x("Sans ver, l'____ n'intéresse personne.", 'hameçon', 'Sem minhoca, o anzol não interessa a ninguém.'),
        x('Il range ses ____ dans une boîte à thé.', 'hameçons', 'Ele guarda os anzóis numa caixa de chá.'),
      ],
      explanation: {
        lead: '"H" mudo: **l\'hameçon**. No computador, **l\'hameçonnage** é o phishing!',
        blocks: [
          block('Golpe por e-mail', 'A mesma pescaria.', [
            ["une tentative d'**hameçonnage**", 'uma tentativa de phishing'],
          ]),
        ],
      },
    }),
    s('écaille', 'noun', {
      definition: 'petite plaque sur la peau du poisson',
      definitionPt: 'plaquinha na pele do peixe',
      translationPt: 'escama', english: 'scale', gender: 'f', topics: ['animals', 'food'],
      examples: [
        x('Il a une ____ collée sur le front.', 'écaille', 'Ele está com uma escama grudada na testa.'),
        x('Les ____ volent dans toute la cuisine.', 'écailles', 'As escamas voam pela cozinha toda.'),
        x('Gratte chaque ____ avec le dos du couteau.', 'écaille', 'Raspe cada escama com as costas da faca.', 'i'),
      ],
      explanation: {
        lead: 'Também a "tartaruga" dos óculos: **des lunettes en écaille**.',
        blocks: [
          block('Óculos', 'De professor charmoso.', [
            ['des lunettes en **écaille**', 'óculos de tartaruga'],
          ]),
        ],
      },
    }),
    s('sardine', 'noun', {
      definition: 'petit poisson argenté, souvent en boîte',
      definitionPt: 'peixinho prateado, muitas vezes em lata',
      translationPt: 'sardinha', english: 'sardine', gender: 'f', topics: ['food', 'animals'],
      examples: [
        x('Une ____ grillée, du pain, le bonheur.', 'sardine', 'Uma sardinha grelhada, pão, a felicidade.'),
        x('La ____ de Marius mesure trois mètres.', 'sardine', 'A sardinha de Marius mede três metros.'),
        x('On dort comme des ____ dans ce bus.', 'sardines', 'A gente dorme feito sardinha neste ônibus.'),
      ],
      explanation: {
        lead: 'A lenda: uma sardinha entupiu o porto de Marselha! Na verdade era um navio, **la Sartine**.',
        blocks: [
          block('A lenda', 'Conte e espere a risada.', [
            ['la **sardine** a bouché le port', 'a sardinha entupiu o porto'],
          ]),
        ],
      },
    }),
    s('poulpe', 'noun', {
      definition: 'animal de mer à huit bras',
      definitionPt: 'animal do mar com oito braços',
      translationPt: 'polvo', english: 'octopus', gender: 'm', topics: ['animals', 'food'],
      examples: [
        x('Le ____ a ouvert le bocal tout seul.', 'poulpe', 'O polvo abriu o pote sozinho.', 'pc'),
        x('Une salade de ____, bien citronnée.', 'poulpe', 'Uma salada de polvo, com bastante limão.'),
        x('Deux ____ se serrent la main, longtemps.', 'poulpes', 'Dois polvos se dão as mãos, por muito tempo.'),
      ],
      explanation: {
        lead: 'Outro nome: **la pieuvre**, mais dos livros e dos monstros.',
        blocks: [
          block('A dos monstros', 'E da máfia.', [
            ['une **pieuvre** géante', 'um polvo gigante'],
          ]),
        ],
      },
    }),
    s('bouillabaisse', 'noun', {
      definition: 'soupe de poissons du Sud',
      definitionPt: 'sopa de peixes do Sul',
      translationPt: 'bouillabaisse, caldeirada', english: 'bouillabaisse', gender: 'f', topics: ['food'],
      examples: [
        x('La vraie ____ a au moins quatre poissons.', 'bouillabaisse', 'A verdadeira bouillabaisse tem pelo menos quatro peixes.'),
        x('Une ____ à dix euros ? Fuis !', 'bouillabaisse', 'Uma bouillabaisse por dez euros? Fuja!', 'i'),
        x('Chaque famille défend sa ____.', 'bouillabaisse', 'Cada família defende a sua bouillabaisse.'),
      ],
      explanation: {
        lead: 'A receita no nome: quando **bout**, ferve, você **baisse**, abaixa o fogo.',
        blocks: [
          block('A receita', 'Duas palavras.', [
            ['ça bout, on **baisse**', 'ferveu, a gente abaixa'],
          ]),
        ],
      },
    }),
    s('savon', 'noun', {
      definition: 'produit pour se laver les mains',
      definitionPt: 'produto para lavar as mãos',
      translationPt: 'sabonete, sabão', english: 'soap', gender: 'm', topics: ['home', 'health'],
      examples: [
        x('Le ____ glisse et disparaît sous la baignoire.', 'savon', 'O sabonete escorrega e some debaixo da banheira.'),
        x('Un vrai ____ de Marseille a six faces écrites.', 'savon', 'Um verdadeiro sabão de Marselha tem seis lados escritos.'),
        x("Des ____ à l'olive, verts et carrés.", 'savons', 'Sabões de azeite, verdes e quadrados.'),
      ],
      explanation: {
        lead: '**Passer un savon** a alguém: dar uma bronca daquelas.',
        blocks: [
          block('A bronca', 'Sai limpinho.', [
            ["elle m'a passé un **savon**", 'ela me deu uma bronca'],
          ]),
        ],
      },
    }),
    s('lessive', 'noun', {
      definition: 'lavage du linge ; aussi, le produit pour laver',
      definitionPt: 'lavagem da roupa; também, o produto para lavar',
      translationPt: 'roupa para lavar, sabão em pó', english: 'laundry', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ sèche entre deux immeubles.', 'lessive', 'A roupa seca entre dois prédios.'),
        x('On fait la ____ le lundi, pas le dimanche !', 'lessive', 'A gente lava roupa na segunda, não no domingo!'),
        x('Trois ____ et toujours une chaussette seule.', 'lessives', 'Três máquinas de roupa e sempre uma meia sozinha.'),
      ],
      explanation: {
        lead: '**Faire la lessive** é a roupa; **faire la vaisselle**, a louça.',
        blocks: [
          block('A louça', 'A outra.', [
            ['faire la **vaisselle**', 'lavar a louça'],
          ]),
        ],
      },
    }),
    s('football', 'noun', {
      definition: 'sport avec un ballon rond et onze joueurs',
      definitionPt: 'esporte com bola redonda e onze jogadores',
      translationPt: 'futebol', english: 'soccer', gender: 'm', topics: ['sports'],
      examples: [
        x('Ici, le ____ est une religion avec des frites.', 'football', 'Aqui o futebol é uma religião com batata frita.'),
        x('Elle joue au ____ en talons, et elle gagne.', 'football', 'Ela joga futebol de salto alto, e ganha.'),
        x("Le ____ de rue n'a pas de fin.", 'football', 'O futebol de rua não tem fim.'),
      ],
      explanation: {
        lead: 'Na conversa, só **le foot**. O time daqui: **l\'OM**, "ó-ém".',
        blocks: [
          block('Na conversa', 'Três letras a menos.', [
            ['on joue au **foot** ?', 'vamos jogar bola?'],
          ]),
        ],
      },
    }),
    s('tribune', 'noun', {
      definition: 'places en hauteur dans un stade',
      definitionPt: 'lugares no alto num estádio',
      translationPt: 'arquibancada', english: 'stand', gender: 'f', topics: ['sports'],
      examples: [
        x('Toute la ____ saute, le sol aussi.', 'tribune', 'A arquibancada toda pula, o chão também.'),
        x("De la ____, on voit mieux que l'arbitre.", 'tribune', 'Da arquibancada, a gente vê melhor que o árbitro.'),
        x('Les ____ chantent même quand on perd.', 'tribunes', 'As arquibancadas cantam até quando a gente perde.'),
      ],
      explanation: {
        lead: 'No jornal, **une tribune** é um artigo de opinião.',
        blocks: [
          block('No jornal', 'Com assinatura.', [
            ['publier une **tribune**', 'publicar um artigo de opinião'],
          ]),
        ],
      },
    }),
    s('mi-temps', 'noun', {
      definition: "pause au milieu d'un match ; aussi, chaque moitié du match",
      definitionPt: 'pausa no meio de um jogo; também, cada metade do jogo',
      translationPt: 'intervalo, tempo', english: 'half-time', gender: 'f', topics: ['sports', 'time'],
      examples: [
        x('À la ____, tout le monde devient entraîneur.', 'mi-temps', 'No intervalo, todo mundo vira técnico.'),
        x('La deuxième ____ dure une éternité.', 'mi-temps', 'O segundo tempo dura uma eternidade.'),
        x('Deux ____ de quarante-cinq minutes.', 'mi-temps', 'Dois tempos de quarenta e cinco minutos.'),
      ],
      explanation: {
        lead: 'Trabalhar **à mi-temps**: meio período. **La troisième mi-temps**: o bar depois do jogo!',
        blocks: [
          block('Meio período', 'No emprego.', [
            ['travailler à **mi-temps**', 'trabalhar meio período'],
          ]),
        ],
      },
    }),
    s('penalty', 'noun', {
      definition: 'tir seul devant le gardien, après une faute',
      definitionPt: 'chute sozinho diante do goleiro, depois de uma falta',
      translationPt: 'pênalti', english: 'penalty kick', gender: 'm', topics: ['sports'],
      examples: [
        x("L'arbitre a sifflé un ____, le café explose.", 'penalty', 'O árbitro apitou um pênalti, o café explode.', 'pc'),
        x('Un ____ manqué, et la ville pleure.', 'penalty', 'Um pênalti perdido, e a cidade chora.'),
        x('Il ferme les yeux pendant les ____.', 'penaltys', 'Ele fecha os olhos durante os pênaltis.'),
      ],
      explanation: {
        lead: 'Entre franceses: **un péno**. Oficialmente é **un tir au but** na decisão.',
        blocks: [
          block('Na decisão', 'Fecha os olhos.', [
            ['les tirs au **but**', 'a disputa de pênaltis'],
          ]),
        ],
      },
    }),
    s('voyou', 'noun', {
      definition: 'garçon qui se conduit mal, petit bandit',
      definitionPt: 'rapaz que se comporta mal, pequeno bandido',
      translationPt: 'malandro, bandido', english: 'thug', gender: 'm', topics: ['people'],
      examples: [
        x("Ce ____ m'a volé... mon sandwich.", 'voyou', 'Esse malandro roubou... o meu sanduíche.', 'pc'),
        x('Un ____ au cœur tendre, comme au cinéma.', 'voyou', 'Um bandido de coração mole, como no cinema.'),
        x('Les ____ du quartier aident les mamies.', 'voyous', 'Os malandros do bairro ajudam as vovós.'),
      ],
      explanation: {
        lead: 'Plural com "s". Para a criança levada, é quase carinho: **petit voyou !**',
        blocks: [
          block('Com carinho', 'Para o sobrinho.', [
            ['petit **voyou** !', 'seu malandrinho!'],
          ]),
        ],
      },
    }),
    s('trafiquant', 'noun', {
      definition: 'personne qui vend des choses interdites',
      definitionPt: 'pessoa que vende coisas proibidas',
      translationPt: 'traficante', english: 'dealer', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ vendait de faux maillots.', 'trafiquant', 'O traficante vendia camisas falsas.', 'im'),
        x('Une ____ de fromage au lait cru !', 'trafiquante', 'Uma traficante de queijo de leite cru!'),
        x('Les ____ changent de port.', 'trafiquants', 'Os traficantes mudam de porto.'),
      ],
      explanation: {
        lead: 'De **trafic**. O trânsito é **la circulation** ou **le trafic** também.',
        blocks: [
          block('O outro trafic', 'No rádio.', [
            ['**trafic** dense ce matin', 'trânsito intenso esta manhã'],
          ]),
        ],
      },
    }),
    s('drogue', 'noun', {
      definition: 'produit dangereux qui rend dépendant',
      definitionPt: 'produto perigoso que vicia',
      translationPt: 'droga', english: 'drug', gender: 'f', topics: ['health'],
      examples: [
        x('La ____ détruit des familles.', 'drogue', 'A droga destrói famílias.'),
        x("Le chocolat, c'est ma seule ____.", 'drogue', 'O chocolate é a minha única droga.'),
        x('La police a saisi des ____ au port.', 'drogues', 'A polícia apreendeu drogas no porto.', 'pc'),
      ],
      explanation: {
        lead: 'Só a proibida. **Une droguerie** vende vassoura e detergente!',
        blocks: [
          block('Falso susto', 'Leia com calma.', [
            ['une **droguerie**', 'uma loja de produtos de limpeza'],
          ]),
        ],
      },
    }),
    s('bagarre', 'noun', {
      definition: 'combat à coups de poing',
      definitionPt: 'luta a socos',
      translationPt: 'briga', english: 'brawl', gender: 'f', topics: ['actions', 'feelings'],
      examples: [
        x('Une ____ pour une place de parking.', 'bagarre', 'Uma briga por uma vaga de estacionamento.'),
        x("La ____ finit autour d'un café.", 'bagarre', 'A briga termina em volta de um café.'),
        x('Il évite les ____, il court trop bien.', 'bagarres', 'Ele evita as brigas, corre bem demais.'),
      ],
      explanation: {
        lead: 'De boca é **une dispute**; de mão, **une bagarre**.',
        blocks: [
          block('De boca', 'Só palavras.', [
            ['une **dispute** entre voisins', 'uma discussão entre vizinhos'],
          ]),
        ],
      },
    }),
    s('mafia', 'noun', {
      definition: 'organisation secrète de criminels',
      definitionPt: 'organização secreta de criminosos',
      translationPt: 'máfia', english: 'mafia', gender: 'f', topics: ['people'],
      examples: [
        x("La ____ n'aime pas les photos.", 'mafia', 'A máfia não gosta de fotos.'),
        x('Une vraie ____ des boules, je vous dis !', 'mafia', 'Uma verdadeira máfia da petanca, estou dizendo!'),
        x('Deux ____, un seul port.', 'mafias', 'Duas máfias, um só porto.'),
      ],
      explanation: {
        lead: 'Grupo fechado também: **la mafia des anciens**. Em francês, acento no fim: "maf-iá".',
        blocks: [
          block('O membro', 'De terno listrado.', [
            ['un **mafieux**', 'um mafioso'],
          ]),
        ],
      },
    }),
    s('cité', 'noun', {
      definition: "groupe d'immeubles en banlieue ; aussi, ville ancienne",
      definitionPt: 'conjunto de prédios no subúrbio; também, cidade antiga',
      translationPt: 'conjunto habitacional, cidade antiga', english: 'housing estate', gender: 'f', topics: ['places'],
      examples: [
        x('Il a grandi dans une ____ au nord.', 'cité', 'Ele cresceu num conjunto habitacional no norte.', 'pc'),
        x('La ____ entière prépare la fête.', 'cité', 'O conjunto inteiro prepara a festa.'),
        x('Ces ____ ont vu naître de grands joueurs.', 'cités', 'Esses conjuntos viram nascer grandes jogadores.', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: a cidade de hoje é **la ville**. Zidane cresceu na **cité** de la Castellane.',
        blocks: [
          block('Hoje', 'A palavra comum.', [
            ['la **ville** de Marseille', 'a cidade de Marselha'],
          ]),
        ],
      },
    }),
    s('banlieue', 'noun', {
      definition: "quartiers autour d'une grande ville",
      definitionPt: 'bairros em volta de uma cidade grande',
      translationPt: 'subúrbio, periferia', english: 'suburbs', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ invente la langue de demain.', 'banlieue', 'A periferia inventa a língua de amanhã.'),
        x('On habite en ____, à dix minutes.', 'banlieue', 'A gente mora no subúrbio, a dez minutos.'),
        x('Les ____ ne se ressemblent pas.', 'banlieues', 'As periferias não são todas iguais.'),
      ],
      explanation: {
        lead: 'Do **ban**, a ordem do senhor feudal, que valia até uma **lieue**, uma légua.',
        blocks: [
          block('O trem', 'Lotado às oito.', [
            ['le train de **banlieue**', 'o trem de subúrbio'],
          ]),
        ],
      },
    }),
    s('ensoleillé', 'adjective', {
      definition: 'plein de lumière du jour',
      definitionPt: 'cheio de luz do dia',
      translationPt: 'ensolarado', english: 'sunny', topics: ['nature', 'descriptions'],
      antonym: ['nuageux', 'nublado'],
      examples: [
        x('Trois cents jours ____ par an !', 'ensoleillés', 'Trezentos dias ensolarados por ano!'),
        x('Une terrasse ____, un café, personne ne bouge.', 'ensoleillée', 'Uma varanda ensolarada, um café, ninguém se mexe.'),
        x('Le port est ____ même en décembre.', 'ensoleillé', 'O porto é ensolarado até em dezembro.'),
      ],
      explanation: {
        lead: '**en-** + **soleil** + **-é**: cheio de sol, como **enneigé**, de neve.',
        blocks: [
          block('Curto', 'Na conversa.', [
            ['il fait **soleil**', 'está sol'],
          ]),
        ],
      },
    }),
    s('râleur', 'noun', {
      definition: 'personne qui se plaint tout le temps',
      definitionPt: 'pessoa que reclama o tempo todo',
      translationPt: 'reclamão', english: 'grumbler', gender: 'm', topics: ['people', 'feelings'],
      examples: [
        x("Un ____ heureux, ça existe : c'est un Français.", 'râleur', 'Um reclamão feliz existe: é um francês.'),
        x('Ma tante, cette ____, a toujours raison.', 'râleuse', 'A minha tia, essa reclamona, sempre tem razão.'),
        x('Les ____ arrivent les premiers à la fête.', 'râleurs', 'Os reclamões são os primeiros a chegar à festa.'),
      ],
      explanation: {
        lead: 'O verbo **râler** é o esporte nacional. Sem maldade nenhuma.',
        blocks: [
          block('O esporte', 'Com sol ou com chuva.', [
            ['arrête de **râler** !', 'pare de reclamar!'],
          ]),
        ],
      },
    }),
    s('tchatche', 'noun', {
      definition: 'don de parler beaucoup et bien (familier)',
      definitionPt: 'dom de falar muito e bem (informal)',
      translationPt: 'lábia, conversa', english: 'gift of the gab', gender: 'f', topics: ['communication'],
      examples: [
        x('Il a la ____, il vendrait du sable au désert.', 'tchatche', 'Ele tem lábia, venderia areia no deserto.'),
        x('Avec sa ____, elle entre partout.', 'tchatche', 'Com a lábia dela, ela entra em qualquer lugar.'),
        x("La ____, ça ne s'apprend pas à l'école.", 'tchatche', 'Lábia não se aprende na escola.'),
      ],
      explanation: {
        lead: 'Veio do espanhol da Argélia, **chacharear**. No verbo: **tchatcher**.',
        blocks: [
          block('O verbo', 'Na esquina.', [
            ['on **tchatche** cinq minutes ?', 'vamos bater um papo?'],
          ]),
        ],
      },
    }),
    s('mistral', 'noun', {
      definition: 'vent fort et froid du Sud',
      definitionPt: 'vento forte e frio do Sul',
      translationPt: 'mistral', english: 'mistral', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ a emporté ma perruque.', 'mistral', 'O mistral levou a minha peruca.', 'pc'),
        x('Quand le ____ souffle, le ciel devient bleu.', 'mistral', 'Quando o mistral sopra, o céu fica azul.'),
        x("Le ____ rend fou, c'est prouvé par ma mère.", 'mistral', 'O mistral enlouquece, está provado pela minha mãe.'),
      ],
      explanation: {
        lead: 'Do occitano: "mestre", o vento que manda. Dizem que dura três, seis ou nove dias.',
        blocks: [
          block('O irmão', 'Do outro lado.', [
            ['la **tramontane**', 'a tramontana, outro vento'],
          ]),
        ],
      },
    }),
    s('calanque', 'noun', {
      definition: 'petite baie entre de hauts rochers',
      definitionPt: 'pequena baía entre rochas altas',
      translationPt: 'calanque, enseada', english: 'rocky inlet', gender: 'f', topics: ['nature'],
      examples: [
        x("La ____ se gagne à pied, avec de l'eau.", 'calanque', 'A calanque se alcança a pé, com água.'),
        x('Une ____ turquoise, trois serviettes, silence.', 'calanque', 'Uma calanque turquesa, três toalhas, silêncio.'),
        x('Les ____ ferment quand il fait trop chaud.', 'calanques', 'As calanques fecham quando está quente demais.'),
      ],
      explanation: {
        lead: 'Entre Marselha e Cassis. No verão, uma delas pede reserva, de graça.',
        blocks: [
          block('Antes de ir', 'Na mochila.', [
            ["deux litres d'**eau**", 'dois litros de água'],
          ]),
        ],
      },
    }),
    s('vantard', 'adjective', {
      definition: 'qui raconte ses succès en exagérant',
      definitionPt: 'que conta os seus sucessos exagerando',
      translationPt: 'gabola, exibido', english: 'boastful', topics: ['people', 'descriptions'],
      antonym: ['modeste', 'modesto'],
      examples: [
        x('Marius est ____, mais il cuisine bien.', 'vantard', 'Marius é gabola, mas cozinha bem.'),
        x('Une sirène ____, il en a pêché une aussi.', 'vantarde', 'Uma sereia exibida, ele também já pescou uma.'),
        x('Des pêcheurs ____, il y en a un par bateau.', 'vantards', 'Pescadores gabolas, há um por barco.'),
      ],
      explanation: {
        lead: 'De **se vanter**, gabar-se. O final **-ard** quase sempre critica.',
        blocks: [
          block('O verbo', 'Sem querer...', [
            ['sans me **vanter**', 'sem querer me gabar'],
          ]),
        ],
      },
    }),
    s('immigré', 'noun', {
      definition: 'personne venue vivre dans un autre pays',
      definitionPt: 'pessoa que veio viver em outro país',
      translationPt: 'imigrante', english: 'immigrant', gender: 'm', topics: ['people', 'places'],
      examples: [
        x('Mon grand-père ____ parlait aux bateaux.', 'immigré', 'O meu avô imigrante falava com os barcos.', 'im'),
        x('Un ____ italien a ouvert ce four en 1920.', 'immigré', 'Um imigrante italiano abriu este forno em 1920.', 'pc'),
        x('Les ____ ont fait cette ville.', 'immigrés', 'Os imigrantes fizeram esta cidade.', 'pc'),
      ],
      explanation: {
        lead: 'Quem chega: **immigré**; quem parte: **émigré**. No mesmo barco!',
        blocks: [
          block('Quem parte', 'Visto do outro porto.', [
            ['un **émigré**', 'um emigrante'],
          ]),
        ],
      },
    }),
    s('métissage', 'noun', {
      definition: 'mélange de peuples ou de cultures',
      definitionPt: 'mistura de povos ou de culturas',
      translationPt: 'mestiçagem, mistura', english: 'cultural mix', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x("Le ____ commence dans l'assiette.", 'métissage', 'A mistura começa no prato.'),
        x('Ce quartier est né du ____.', 'métissage', 'Este bairro nasceu da mistura.', 'pc'),
        x("Des ____ de rap et d'accordéon.", 'métissages', 'Misturas de rap com acordeão.'),
      ],
      explanation: {
        lead: 'A pessoa é **métis**, com o "s" pronunciado; ela, **métisse**.',
        blocks: [
          block('A pessoa', 'Um brasileiro entende.', [
            ['une culture **métisse**', 'uma cultura mestiça'],
          ]),
        ],
      },
    }),
    s('équipier', 'noun', {
      definition: "membre d'un même groupe de sport ou de travail",
      definitionPt: 'membro de um mesmo grupo de esporte ou trabalho',
      translationPt: 'companheiro de equipe', english: 'teammate', gender: 'm', topics: ['sports', 'work'],
      examples: [
        x('Mon ____ dort pendant la course.', 'équipier', 'O meu companheiro dorme durante a corrida.'),
        x('Une ____ me passe la corde.', 'équipière', 'Uma companheira de equipe me passa a corda.'),
        x('Les ____ se partagent la sardine.', 'équipiers', 'Os companheiros dividem a sardinha.'),
      ],
      explanation: {
        lead: 'De **équipe**. Também se ouve **coéquipier**, com o "co-" de juntos.',
        blocks: [
          block('Com "co-"', 'O mais comum.', [
            ['mon **coéquipier**', 'meu companheiro de time'],
          ]),
        ],
      },
    }),
    s('arrière', 'noun', {
      definition: 'joueur qui protège son but ; aussi, partie de derrière',
      definitionPt: 'jogador que protege o seu gol; também, parte de trás',
      translationPt: 'lateral, zagueiro, traseira', english: 'back', gender: 'm', topics: ['sports'],
      examples: [
        x("L'____ gauche monte et oublie de revenir.", 'arrière', 'O lateral esquerdo sobe e esquece de voltar.'),
        x("Assieds-toi à l'____ du bateau.", 'arrière', 'Sente-se na traseira do barco.', 'i'),
        x('Les ____ ne rient jamais.', 'arrières', 'Os zagueiros nunca riem.'),
      ],
      explanation: {
        lead: "Atrás de tudo: **en arrière**, para trás; **à l'arrière**, na parte de trás.",
        blocks: [
          block('No carro', 'As crianças vão ali.', [
            ['les sièges **arrière**', 'os bancos de trás'],
          ]),
        ],
      },
    }),
    s('attaquant', 'noun', {
      definition: 'joueur qui doit marquer des buts',
      definitionPt: 'jogador que deve fazer gols',
      translationPt: 'atacante', english: 'striker', gender: 'm', topics: ['sports'],
      antonym: ['défenseur', 'defensor'],
      examples: [
        x("L'____ tombe avant qu'on le touche.", 'attaquant', 'O atacante cai antes de tocarem nele.'),
        x('Une ____ de seize ans, retenez son nom.', 'attaquante', 'Uma atacante de dezesseis anos, guardem o nome dela.'),
        x('Les ____ ont les meilleures coiffures.', 'attaquants', 'Os atacantes têm os melhores cortes de cabelo.'),
      ],
      explanation: {
        lead: 'O artilheiro é **le buteur**, de **but**.',
        blocks: [
          block('O artilheiro', 'Vinte gols por ano.', [
            ['le meilleur **buteur**', 'o artilheiro'],
          ]),
        ],
      },
    }),
    s('défenseur', 'noun', {
      definition: 'joueur qui empêche les buts ; aussi, personne qui protège une cause',
      definitionPt: 'jogador que impede os gols; também, pessoa que protege uma causa',
      translationPt: 'defensor, zagueiro', english: 'defender', gender: 'm', topics: ['sports', 'people'],
      antonym: ['attaquant', 'atacante'],
      examples: [
        x('Le ____ a pris le ballon et la jambe.', 'défenseur', 'O zagueiro pegou a bola e a perna.', 'pc'),
        x('Un grand ____ des sardines.', 'défenseur', 'Um grande defensor das sardinhas.'),
        x('Deux ____ pour un seul gamin.', 'défenseurs', 'Dois zagueiros para um só garoto.'),
      ],
      explanation: {
        lead: 'No campo e na lei: **le défenseur des droits**.',
        blocks: [
          block('Na lei', 'Existe mesmo.', [
            ['**défendre** ses droits', 'defender os seus direitos'],
          ]),
        ],
      },
    }),
    s('gang', 'noun', {
      definition: 'groupe organisé de bandits',
      definitionPt: 'grupo organizado de bandidos',
      translationPt: 'gangue', english: 'gang', gender: 'm', topics: ['people'],
      examples: [
        x('Un ____ de mouettes contrôle le port.', 'gang', 'Uma gangue de gaivotas controla o porto.'),
        x('Le ____ communiquait par graffitis.', 'gang', 'A gangue se comunicava por grafites.', 'im'),
        x('Des ____ rivaux, une seule boulangerie.', 'gangs', 'Gangues rivais, uma só padaria.'),
      ],
      explanation: {
        lead: 'Masculino! Mais francês: **une bande**. **Bande de...** xinga o grupo todo.',
        blocks: [
          block('Pessoal!', 'Meio bronca, meio carinho.', [
            ['**bande** de paresseux !', 'bando de preguiçosos!'],
          ]),
        ],
      },
    }),
    s('racket', 'noun', {
      definition: "fait de prendre l'argent des gens par la menace",
      definitionPt: 'ato de tomar o dinheiro das pessoas com ameaça',
      translationPt: 'extorsão', english: 'racket', gender: 'm', topics: ['money'],
      examples: [
        x("Ce parking, c'est du ____ !", 'racket', 'Este estacionamento é uma extorsão!'),
        x("Le ____ à l'école est un vrai problème.", 'racket', 'A extorsão na escola é um problema sério.'),
        x('Victime de ____, il a parlé.', 'racket', 'Vítima de extorsão, ele falou.', 'pc'),
      ],
      explanation: {
        lead: 'A raquete de tênis é outra: **une raquette**.',
        blocks: [
          block('A de tênis', '"-ette".', [
            ['une **raquette** de tennis', 'uma raquete de tênis'],
          ]),
        ],
      },
    }),
    s('repentir', 'noun', {
      definition: "grand regret d'avoir mal fait",
      definitionPt: 'grande arrependimento por ter feito algo errado',
      translationPt: 'arrependimento', english: 'remorse', gender: 'm', topics: ['feelings'],
      examples: [
        x("Son ____ a duré jusqu'au dessert.", 'repentir', 'O arrependimento dele durou até a sobremesa.', 'pc'),
        x('Un ____ sincère mérite un café.', 'repentir', 'Um arrependimento sincero merece um café.'),
        x('Pas un mot de ____, rien !', 'repentir', 'Nem uma palavra de arrependimento, nada!'),
      ],
      explanation: {
        lead: 'Do verbo **se repentir**. O mafioso que entrega todos: **un repenti**.',
        blocks: [
          block('O verbo', 'Meio solene.', [
            ["tu vas t'en **repentir** !", 'você vai se arrepender!'],
          ]),
        ],
      },
    }),
    s('embrouille', 'noun', {
      definition: 'situation louche ou dispute (familier)',
      definitionPt: 'situação suspeita ou discussão (informal)',
      translationPt: 'treta, enrolação', english: 'shady business', gender: 'f', topics: ['feelings', 'communication'],
      examples: [
        x("Pas d'____, hein, on partage !", 'embrouille', 'Nada de treta, hein, a gente divide!'),
        x('Il y a une ____ avec les tickets.', 'embrouille', 'Tem uma treta com os ingressos.'),
        x('Les ____ du quartier, je les évite.', 'embrouilles', 'As tretas do bairro eu evito.'),
      ],
      explanation: {
        lead: 'De **brouiller**, embaralhar, como nos ovos mexidos: **œufs brouillés**.',
        blocks: [
          block('Embaralhado', 'Na frigideira.', [
            ['des œufs **brouillés**', 'ovos mexidos'],
          ]),
        ],
      },
    }),
    s('chambrer', 'verb', {
      definition: "se moquer gentiment de quelqu'un (familier)",
      definitionPt: 'zombar de alguém com carinho (informal)',
      translationPt: 'zoar, tirar sarro', english: 'to tease', topics: ['communication', 'feelings'],
      examples: [
        x("On te ____ parce qu'on t'aime.", 'chambre', 'A gente zoa você porque gosta de você.'),
        x("Ils m'ont ____ sur mon accent.", 'chambré', 'Eles zoaram o meu sotaque.', 'pc'),
        x("Arrête de ____ l'arbitre !", 'chambrer', 'Pare de zoar o árbitro!', 'inf'),
      ],
      explanation: {
        lead: 'Do vinho também: **chambrer** é deixá-lo na temperatura do quarto, **la chambre**.',
        blocks: [
          block('O vinho', 'Nem quente nem frio.', [
            ['un vin **chambré**', 'um vinho em temperatura ambiente'],
          ]),
        ],
      },
    }),
    s('rugueux', 'adjective', {
      definition: "qui n'est pas doux quand on le touche",
      definitionPt: 'que não é macio quando se toca',
      translationPt: 'áspero', english: 'rough', topics: ['descriptions'],
      antonym: ['lisse', 'liso'],
      examples: [
        x('Des mains ____ de marin.', 'rugueuses', 'Mãos ásperas de marinheiro.'),
        x('Le mur est ____, attention au coude.', 'rugueux', 'A parede é áspera, cuidado com o cotovelo.'),
        x("Sa langue est ____, c'est un chat.", 'rugueuse', 'A língua dele é áspera, é um gato.'),
      ],
      explanation: {
        lead: 'O latim **ruga** deu a nossa ruga e este áspero. Pessoa brusca é **rude**.',
        blocks: [
          block('Pessoa', 'Sem delicadeza.', [
            ['un hiver **rude**', 'um inverno rigoroso'],
          ]),
        ],
      },
    }),
    s('parrain', 'noun', {
      definition: 'homme choisi pour protéger un enfant ; aussi, chef de bandits',
      definitionPt: 'homem escolhido para proteger uma criança; também, chefe de bandidos',
      translationPt: 'padrinho, chefão', english: 'godfather', gender: 'm', topics: ['family', 'people'],
      examples: [
        x('Mon ____ oublie mon âge chaque année.', 'parrain', 'O meu padrinho esquece a minha idade todo ano.'),
        x('Le ____ tient tout le port, dit Marius.', 'parrain', 'O chefão controla o porto todo, diz Marius.'),
        x('Les ____ offrent toujours trop de chocolat.', 'parrains', 'Os padrinhos sempre dão chocolate demais.'),
      ],
      explanation: {
        lead: 'A madrinha é **la marraine**. O filme: **Le Parrain**.',
        blocks: [
          block('A madrinha', 'A da Cinderela é fada.', [
            ['ma **marraine**', 'minha madrinha'],
          ]),
        ],
      },
    }),
    s('corruption', 'noun', {
      definition: "fait de donner de l'argent pour un service illégal",
      definitionPt: 'ato de dar dinheiro por um favor ilegal',
      translationPt: 'corrupção', english: 'corruption', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ commence par un petit cadeau.', 'corruption', 'A corrupção começa com um presentinho.'),
        x('Un policier contre la ____, comme dans les films.', 'corruption', 'Um policial contra a corrupção, como nos filmes.'),
        x("L'affaire de ____ fait la une.", 'corruption', 'O caso de corrupção é manchete.'),
      ],
      explanation: {
        lead: 'Propina: **un pot-de-vin**, um "pote de vinho".',
        blocks: [
          block('A propina', 'Não aceite este pote.', [
            ['un **pot-de-vin**', 'uma propina'],
          ]),
        ],
      },
    }),
    s('pastis', 'noun', {
      definition: "alcool jaune à l'anis, bu avec de l'eau",
      definitionPt: 'bebida amarela de anis, tomada com água',
      translationPt: 'pastis', english: 'pastis', gender: 'm', topics: ['food'],
      examples: [
        x("Le ____ devient trouble avec l'eau.", 'pastis', 'O pastis fica turvo com a água.'),
        x('Un petit ____ avant les boules.', 'pastis', 'Um pastisinho antes da petanca.'),
        x("Deux ____, et l'histoire double de taille.", 'pastis', 'Dois pastis, e a história dobra de tamanho.'),
      ],
      explanation: {
        lead: 'O "s" se pronuncia. Uma dose de pastis, cinco de água, nunca o contrário.',
        blocks: [
          block('No balcão', 'Apelido amarelo.', [
            ['un petit **jaune**', 'um pastis'],
          ]),
        ],
      },
    }),
    s('boules', 'noun', {
      definition: 'jeu du Sud avec des balles de métal',
      definitionPt: 'jogo do Sul com bolas de metal',
      translationPt: 'petanca, jogo de bochas', english: 'boules', gender: 'f', topics: ['hobbies', 'sports'],
      examples: [
        x('On joue aux ____ sous les arbres.', 'boules', 'A gente joga petanca debaixo das árvores.'),
        x("Les ____ brillent, l'argent aussi.", 'boules', 'As bolas brilham, o dinheiro também.'),
        x('Une partie de ____ peut durer trois heures.', 'boules', 'Uma partida de petanca pode durar três horas.'),
      ],
      explanation: {
        lead: 'Nome oficial: **la pétanque**. A bolinha a alcançar é **le cochonnet**, o "porquinho"!',
        blocks: [
          block('O porquinho', 'Chegue perto dele.', [
            ['le **cochonnet**', 'a bolinha alvo'],
          ]),
        ],
      },
    }),
    s('gars', 'noun', {
      definition: 'garçon ou homme (familier)',
      definitionPt: 'rapaz ou homem (informal)',
      translationPt: 'cara, rapaz', english: 'guy', gender: 'm', topics: ['people'],
      examples: [
        x('Ce ____ connaît tout le port.', 'gars', 'Esse cara conhece o porto inteiro.'),
        x('Salut les ____, on mange où ?', 'gars', 'Oi, pessoal, onde a gente come?'),
        x("Un ____ m'a vendu ma propre montre !", 'gars', 'Um cara me vendeu o meu próprio relógio!', 'pc'),
      ],
      explanation: {
        lead: 'Pronuncia-se "gá": nem "r", nem "s"! É o pai da palavra **garçon**.',
        blocks: [
          block('A turma', 'Vale para grupos.', [
            ['salut les **gars** !', 'oi, pessoal!'],
          ]),
        ],
      },
    }),
    s('fric', 'noun', {
      definition: 'argent (familier)',
      definitionPt: 'dinheiro (informal)',
      translationPt: 'grana', english: 'dough', gender: 'm', topics: ['money'],
      examples: [
        x('Il a du ____, mais pas de goût.', 'fric', 'Ele tem grana, mas não tem gosto.'),
        x('Plus de ____, plus de pastis.', 'fric', 'Sem grana, sem pastis.'),
        x('Le ____ file plus vite que le mistral.', 'fric', 'A grana voa mais rápido que o mistral.'),
      ],
      explanation: {
        lead: "A lista é longa: **le fric**, **le blé** (trigo), **l'oseille** (azedinha), **la thune**.",
        blocks: [
          block('Trigo', 'No bolso.', [
            ['avoir du **blé**', 'ter grana'],
          ]),
        ],
      },
    }),
    s('embêter', 'verb', {
      definition: "causer un petit ennui à quelqu'un",
      definitionPt: 'causar um pequeno aborrecimento a alguém',
      translationPt: 'incomodar, encher', english: 'to bother', topics: ['feelings', 'actions'],
      examples: [
        x("Ça m'____ de te demander ça.", 'embête', 'Fico sem jeito de pedir isso a você.'),
        x('La mouette ____ les touristes.', 'embête', 'A gaivota incomoda os turistas.'),
        x("Il a ____ sa sœur tout l'été.", 'embêté', 'Ele encheu a irmã o verão inteiro.', 'pc'),
      ],
      explanation: {
        lead: 'De **bête**, bicho. Bem mais educado que o seu irmão **emmerder**.',
        blocks: [
          block('Por educação', 'Antes de pedir um favor.', [
            ['je ne veux pas vous **embêter**', 'não quero incomodar'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Peuchère !', {
      definition: 'pauvre de lui (expression du Sud)',
      definitionPt: 'O sorvete dele caiu. A senhora leva a mão ao peito.',
      translationPt: 'coitado!', english: 'Poor thing!', topics: ['feelings', 'greetings'],
      example: { text: '____ ! Il a perdu toute sa pêche.', answer: 'Peuchère', wrong: ['Pêcheur', 'Poussière', 'Peuplier'], pt: 'Coitado! Ele perdeu toda a pesca.' },
      explanation: {
        lead: 'De pena ou de ironia. No norte não se diz: é a senha do Sul.',
        blocks: [
          block('No resto da França', 'O equivalente.', [
            ['le **pauvre** !', 'coitado!'],
          ]),
        ],
      },
    }),
    p('Il fait un cagnard !', {
      definition: 'il fait une chaleur terrible, en plein soleil',
      definitionPt: 'Meio-dia, asfalto mole, nenhuma sombra.',
      translationPt: 'está um sol de rachar!', english: "It's scorching!", topics: ['nature'],
      example: { text: "Reste à l'ombre, il fait un ____ !", answer: 'cagnard', wrong: ['canard', 'cafard', 'placard'], pt: 'Fique na sombra, está um sol de rachar!' },
      explanation: {
        lead: 'Palavra do Sul que conquistou o país. Não confunda com **canard**!',
        blocks: [
          block('Pato', 'Um "g" de diferença.', [
            ["un **canard** à l'ombre", 'um pato na sombra'],
          ]),
        ],
      },
    }),
    p('À fond la caisse', {
      definition: 'très vite ou très fort (familier)',
      definitionPt: 'A motinho desce a ladeira, música no máximo.',
      translationPt: 'a toda, a mil', english: 'At full throttle', topics: ['transport', 'descriptions'],
      example: { text: 'Il roule à fond la ____ sur le port.', answer: 'caisse', wrong: ['casse', 'classe', 'caissier'], pt: 'Ele dirige a toda pelo porto.' },
      explanation: {
        lead: '**La caisse**, na gíria, é o carro. **À fond**, até o fundo do pedal.',
        blocks: [
          block('Só "à fond"', 'Para tudo.', [
            ["j'étudie à **fond**", 'estudo a fundo'],
          ]),
        ],
      },
    }),
    p("Lâcher l'affaire", {
      definition: 'abandonner, ne plus insister (familier)',
      definitionPt: 'Marius jura que eram três metros. Você suspira.',
      translationPt: 'deixar para lá', english: 'To let it go', topics: ['actions'],
      example: { text: "Il a menti ? Allez, il faut lâcher l'____.", answer: 'affaire', wrong: ['affiche', 'enfer', 'affaires'], pt: 'Ele mentiu? Vamos, é preciso deixar para lá.' },
      explanation: {
        lead: '**Lâcher** é soltar. O contrário: **ne lâche rien !**',
        blocks: [
          block('O contrário', 'Grito de torcida.', [
            ['on **lâche** rien !', 'a gente não desiste!'],
          ]),
        ],
      },
    }),
    p('Être serrés comme des sardines', {
      definition: 'avoir très peu de place dans une foule',
      definitionPt: 'Ônibus de dez lugares, trinta torcedores.',
      translationPt: 'estar como sardinha em lata', english: 'To be packed like sardines', topics: ['descriptions'],
      example: { text: 'Le soir du match, on va être serrés comme des ____.', answer: 'sardines', wrong: ['farines', 'sardine', 'cousines'], pt: 'Na noite do jogo, a gente vai estar como sardinha em lata.' },
      explanation: {
        lead: 'Aqui, com conhecimento de causa.',
        blocks: [
          block('A lata', 'Não esqueça a chave.', [
            ['une **boîte** de sardines', 'uma lata de sardinha'],
          ]),
        ],
      },
    }),
    p('Avoir la grosse tête', {
      definition: 'se croire supérieur après un succès (familier)',
      definitionPt: 'Fez um gol e já não cumprimenta mais ninguém.',
      translationPt: 'estar se achando', english: 'To get a big head', topics: ['feelings', 'people'],
      example: { text: 'Deux buts, et il commence à avoir la grosse ____.', answer: 'tête', wrong: ['bête', 'tante', 'tâche'], pt: 'Dois gols, e ele já está se achando.' },
      explanation: {
        lead: 'O sucesso incha. **Prendre la grosse tête** é começar a inchar.',
        blocks: [
          block('Os tornozelos', 'A outra parte que incha!', [
            ['avoir les **chevilles** qui enflent', 'ficar se achando'],
          ]),
        ],
      },
    }),
    p('En avoir plein le dos', {
      definition: 'être fatigué de supporter quelque chose',
      definitionPt: 'Mais uma reclamação do vizinho. A décima hoje.',
      translationPt: 'estar de saco cheio', english: 'To be fed up', topics: ['feelings'],
      example: { text: 'Du mistral, je commence à en avoir plein le ____ !', answer: 'dos', wrong: ['dors', 'deux', 'bas'], pt: 'Deste mistral, já estou de saco cheio!' },
      explanation: {
        lead: 'Há outras partes do corpo na versão grosseira. Fique com as costas.',
        blocks: [
          block('Mais curto', 'Todo dia.', [
            ["j'en ai **marre** !", 'estou farto!'],
          ]),
        ],
      },
    }),
    p('Mettre le feu', {
      definition: 'créer une ambiance folle (familier)',
      definitionPt: 'A banda sobe, e o estádio inteiro pula.',
      translationPt: 'botar para quebrar', english: 'To set the place on fire', topics: ['music', 'sports'],
      example: { text: "Ce soir, l'OM va mettre le ____ !", answer: 'feu', wrong: ['feux', 'jeu', 'peu'], pt: 'Hoje à noite, o OM vai botar para quebrar!' },
      explanation: {
        lead: 'Marselha cantou com Johnny: **Allumer le feu**. De verdade, chame **les pompiers**.',
        blocks: [
          block('Os de verdade', 'Número dezoito.', [
            ['appelez les **pompiers** !', 'chamem os bombeiros!'],
          ]),
        ],
      },
    }),
    p('Tomber dans le panneau', {
      definition: 'croire à un mensonge ou à un piège',
      definitionPt: 'Marius conta da sereia. Você pergunta o nome dela.',
      translationPt: 'cair na conversa', english: 'To fall for it', topics: ['actions', 'communication'],
      example: { text: 'Une sardine de trois mètres ? Je ne vais pas tomber dans le ____ !', answer: 'panneau', wrong: ['paquet', 'panneaux', 'tableau'], pt: 'Uma sardinha de três metros? Não vou cair nessa conversa!' },
      explanation: {
        lead: '**Le panneau**, aqui, era a rede de caçar coelho. Hoje é a placa.',
        blocks: [
          block('A placa', 'Na estrada.', [
            ['un **panneau** stop', 'uma placa de pare'],
          ]),
        ],
      },
    }),
    p('Finir en queue de poisson', {
      definition: 'se terminer sans vraie conclusion',
      definitionPt: 'A história era ótima, mas o final... cadê o final?',
      translationPt: 'acabar em nada', english: 'To fizzle out', topics: ['time', 'descriptions'],
      example: { text: 'Ses histoires ont tendance à finir en queue de ____.', answer: 'poisson', wrong: ['poison', 'boisson', 'poissons'], pt: 'As histórias dele costumam acabar em nada.' },
      explanation: {
        lead: 'Bela em cima, rabo de peixe embaixo: a sereia de Horácio. No trânsito, é a fechada.',
        blocks: [
          block('No trânsito', 'Buzina garantida.', [
            ["il m'a fait une **queue** de poisson", 'ele me deu uma fechada'],
          ]),
        ],
      },
    }),
    p("Avoir le compas dans l'œil", {
      definition: 'savoir mesurer exactement en regardant',
      definitionPt: '"Dois metros e doze." Mediram: dois metros e doze.',
      translationPt: 'ter olho clínico', english: 'To have a good eye', topics: ['descriptions'],
      example: { text: "Pour les boules, il faut avoir le ____ dans l'œil.", answer: 'compas', wrong: ['repas', 'compte', 'compris'], pt: 'Para a petanca, é preciso ter olho clínico.' },
      explanation: {
        lead: '**Le compas** aqui é o de desenhar círculos. O do marinheiro é **la boussole**.',
        blocks: [
          block('O do marinheiro', 'Aponta para o norte.', [
            ['une **boussole**', 'uma bússola'],
          ]),
        ],
      },
    }),
    p('Tenir la jambe', {
      definition: "parler trop longtemps à quelqu'un qui veut partir",
      definitionPt: 'O ônibus vai sair, e ele começa outra história.',
      translationPt: 'prender alguém na conversa', english: 'To corner someone', topics: ['communication'],
      example: { text: "Pardon du retard, Marius n'arrêtait pas de me tenir la ____.", answer: 'jambe', wrong: ['chambre', 'jambes', 'lampe'], pt: 'Desculpe o atraso, Marius não parava de me prender na conversa.' },
      explanation: {
        lead: 'Imagine: ele segura mesmo a sua perna. Difícil fugir.',
        blocks: [
          block('Fugir', 'A desculpa clássica.', [
            ['je dois **filer** !', 'preciso correr!'],
          ]),
        ],
      },
    }),
    p('Vider son sac', {
      definition: "dire enfin tout ce qu'on gardait pour soi",
      definitionPt: 'Três anos calado. Hoje falou uma hora sem parar.',
      translationPt: 'desabafar', english: "To get it off one's chest", topics: ['communication', 'feelings'],
      example: { text: 'Assieds-toi, prends un café, tu peux vider ton ____.', answer: 'sac', wrong: ['sel', 'sacs', 'choc'], pt: 'Sente-se, tome um café, você pode desabafar.' },
      explanation: {
        lead: 'O saco era o dos advogados, com todos os papéis do processo.',
        blocks: [
          block('Está no saco', 'Lembra de Londres?', [
            ["l'affaire est dans le **sac**", 'está no papo'],
          ]),
        ],
      },
    }),
    p('Plus on est de fous, plus on rit', {
      definition: "avec beaucoup de monde, on s'amuse mieux",
      definitionPt: 'Éramos quatro. Somos quinze. Puxe uma cadeira!',
      translationPt: 'quanto mais gente, melhor', english: 'The more the merrier', topics: ['people'],
      example: { text: 'Venez tous : plus on est de ____, plus on rit !', answer: 'fous', wrong: ['fou', 'feux', 'folles'], pt: 'Venham todos: quanto mais gente, melhor!' },
      explanation: {
        lead: 'Desculpa oficial para convidar o vizinho, o primo e o cachorro.',
        blocks: [
          block('Plus... plus...', 'A estrutura.', [
            ["**plus** je mange, **plus** j'ai faim", 'quanto mais como, mais fome tenho'],
          ]),
        ],
      },
    }),
    p('Prendre la mouche', {
      definition: 'se fâcher vite pour une petite chose',
      definitionPt: 'Alguém disse que a sardinha era pequena.',
      translationPt: 'ofender-se à toa', english: 'To take offense', topics: ['feelings'],
      example: { text: 'Ne ris pas de sa sardine, il va prendre la ____.', answer: 'mouche', wrong: ['bouche', 'mouches', 'douche'], pt: 'Não ria da sardinha dele, ele vai se ofender à toa.' },
      explanation: {
        lead: 'Como a vaca picada pela mosca: sai pulando.',
        blocks: [
          block('Que bicho mordeu?', 'A mesma ideia.', [
            ["quelle **mouche** t'a piqué ?", 'que bicho mordeu você?'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('marseille-petanque', 'Une partie de boules', {
      cefr: 'B2',
      summaryPt: 'Na praça: três velhinhos, um porquinho e regras que mudam',
      topics: ['hobbies', 'sports'],
      dialogue: {
        scene: 'Sur la place, il manque un joueur. Tu passais par là.',
        scenePt: 'Na praça, falta um jogador. Você ia passando.',
        partner: { name: 'Fanny, reine de la pétanque', icon: '🎯' },
        turns: [
          { speaker: 'them', text: 'Oh, toi, avec le bus jaune ! Tu sais jouer ?', pt: 'Ei, você, do ônibus amarelo! Sabe jogar?' },
          { speaker: 'you', text: 'Elle joue au ____ en talons, et elle gagne. Moi, je joue moins bien.', answer: 'football', wrong: ['footballs', 'foule', 'fontaine'], pt: 'Ela joga futebol de salto alto, e ganha. Eu jogo pior.' },
          { speaker: 'them', text: 'Ha ha ! Tiens, trois boules. Tu vois le petit, là-bas ?', pt: 'Ha, ha! Tome, três bolas. Está vendo o pequenininho, lá?' },
          { speaker: 'you', text: "C'est le cochonnet. Il faut être le plus près.", pt: 'É o porquinho. Tem que ficar o mais perto.', wrong: ["C'est le cochonnet. Il faut être le plus prêt.", "C'est le cochonnet. Il faut est le plus près.", "C'est la cochonnet. Il faut être la plus près."] },
          { speaker: 'them', text: 'Mais tu sais tout ! Vas-y, pieds joints.', pt: 'Mas você sabe tudo! Vai, pés juntos.' },
          { speaker: 'you', text: 'Voilà ! Elle est où, ma boule ?', pt: 'Pronto! Cadê a minha bola?', wrong: ['Voilà ! Elle est où, mon boule ?', 'Voilà ! Elle est ou, ma boule ?', 'Voilà ! Elle a où, ma boule ?'] },
          { speaker: 'them', text: "Dans la fontaine. C'est un style.", pt: 'Na fonte. É um estilo.' },
          { speaker: 'you', text: "La ____ finit autour d'un café. C'est ce qu'on m'a promis.", answer: 'bagarre', wrong: ['bagarres', 'bagage', 'bague'], pt: 'A briga termina em volta de um café. Foi o que me prometeram.' },
          { speaker: 'them', text: "Pas de bagarre ici ! On râle, c'est tout. À moi.", pt: 'Nada de briga aqui! A gente só reclama. Minha vez.' },
          { speaker: 'you', text: "Pour les boules, il faut avoir le ____ dans l'œil.", answer: 'compas', wrong: ['repas', 'compte', 'compris'], pt: 'Para a petanca, é preciso ter olho clínico.' },
          { speaker: 'them', text: "Quarante ans d'entraînement, mon petit. Et un mètre pliant.", pt: 'Quarenta anos de treino, meu bem. E uma trena.' },
          { speaker: 'you', text: 'Et Marius, il joue comment ? Marius est ____, mais il cuisine bien.', answer: 'vantard', wrong: ['vantarde', 'vantards', 'canard'], pt: 'E o Marius, como joga? Marius é gabola, mas cozinha bem.' },
          { speaker: 'them', text: 'Très mal ! Il pointe la boule et il touche le chien.', pt: 'Muito mal! Ele mira a bola e acerta o cachorro.' },
          { speaker: 'you', text: "Un petit ____ avant les boules. C'est ça, la règle ?", answer: 'pastis', wrong: ['palais', 'patin', 'partie'], pt: 'Um pastisinho antes da petanca. A regra é essa?' },
          { speaker: 'them', text: 'Avant, pendant et après. Le perdant paie.', pt: 'Antes, durante e depois. Quem perde paga.' },
          { speaker: 'you', text: "Alors, j'ai compris pourquoi vous m'avez invité.", pt: 'Então entendi por que vocês me convidaram.', wrong: ["Alors, j'ai compris parce que vous m'avez invité.", "Alors, j'ai comprends pourquoi vous m'avez invité.", "Alors, je suis compris pourquoi vous m'avez invité."] },
          { speaker: 'them', text: 'Pour la compagnie, voyons ! Et parce que tu as une bonne tête.', pt: 'Pela companhia, ora! E porque você tem cara boa.' },
          { speaker: 'you', text: 'Salut les ____, on mange où ? Je vous invite.', answer: 'gars', wrong: ['gare', 'garçon', 'gant'], pt: 'Oi, pessoal, onde a gente come? Eu convido vocês.' },
          { speaker: 'them', text: 'Il a la tchatche, celui-là ! Encore une partie ?', pt: 'Esse aí tem lábia! Mais uma partida?' },
          { speaker: 'you', text: "Une partie de ____ peut durer trois heures. J'ai tout mon temps.", answer: 'boules', wrong: ['boule', 'boue', 'bouée'], pt: 'Uma partida de petanca pode durar três horas. Tenho todo o tempo do mundo.' },
          { speaker: 'them', text: 'Alors, tu es déjà marseillais. Va chercher ta boule dans la fontaine.', pt: 'Então você já é de Marselha. Vá buscar a sua bola na fonte.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Marius raconte sa pêche d'hier. Toi, tu ne crois pas à la sardine géante.",
      scenePt: 'Marius conta a pesca de ontem. Você não acredita na sardinha gigante.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Hier, une sardine de trois mètres ! Elle m'a regardé dans les yeux.", pt: 'Ontem, uma sardinha de três metros! Ela me olhou nos olhos.' },
        { speaker: 'you', text: 'Une sardine de trois mètres ? Je ne vais pas tomber dans le ____ !', answer: 'panneau', wrong: ['paquet', 'panneaux', 'tableau'], pt: 'Uma sardinha de três metros? Não vou cair nessa conversa!' },
        { speaker: 'them', text: "Tu me traites de menteur ? Moi ? J'exagère même pas les horaires !", pt: 'Está me chamando de mentiroso? Eu? Não exagero nem os horários!' },
        { speaker: 'you', text: 'Hier, tu as dit deux mètres.', pt: 'Ontem você disse dois metros.', wrong: ['Hier, tu as dis deux mètres.', 'Hier, tu es dit deux mètres.', 'Hier, tu a dit deux mètres.'] },
        { speaker: 'them', text: "Elle a grandi. C'est vivant, une sardine.", pt: 'Ela cresceu. Sardinha é um ser vivo.' },
        { speaker: 'you', text: "Les ____ volent dans toute la cuisine. Moi, je n'en vois pas une.", answer: 'écailles', wrong: ['écaille', 'échelles', 'écoles'], pt: 'As escamas voam pela cozinha toda. Eu não estou vendo nenhuma.' },
        { speaker: 'them', text: "J'ai tout nettoyé. Avec du savon de Marseille.", pt: 'Limpei tudo. Com sabão de Marselha.' },
        { speaker: 'you', text: 'Tu as une photo, au moins ?', pt: 'Você tem uma foto, pelo menos?', wrong: ['Tu as une photo, à moins ?', 'Tu as un photo, au moins ?', 'Tu es une photo, au moins ?'] },
        { speaker: 'them', text: 'Elle ne rentrait pas dans le téléphone !', pt: 'Ela não cabia no telefone!' },
        { speaker: 'you', text: "Sans ver, l'____ n'intéresse personne. Avec quoi tu l'as attrapée ?", answer: 'hameçon', wrong: ['hameçons', 'haleine', 'habitant'], pt: 'Sem minhoca, o anzol não interessa a ninguém. Com o que você a pegou?' },
        { speaker: 'them', text: 'Avec ma voix. Je lui ai chanté La Marseillaise.', pt: 'Com a minha voz. Cantei A Marselhesa para ela.' },
        { speaker: 'you', text: 'Ses histoires ont tendance à finir en queue de ____.', answer: 'poisson', wrong: ['poison', 'boisson', 'poissons'], pt: 'As histórias dele costumam acabar em nada.' },
        { speaker: 'them', text: "Attends, la fin arrive ! Je l'ai relâchée. Elle avait des enfants.", pt: 'Espere, o final está chegando! Eu a soltei. Ela tinha filhos.' },
        { speaker: 'you', text: "C'est pratique, il n'y a plus de preuve.", pt: 'Que conveniente, não há mais prova.', wrong: ["C'est pratique, il n'y a plus la preuve de.", "C'est pratique, il n'a plus de preuve.", "C'est pratique, il y a ne plus de preuve."] },
        { speaker: 'them', text: 'Et toi, qui as traversé quatre-vingts villes en bus jaune ? On te croit, toi ?', pt: 'E você, que atravessou oitenta cidades de ônibus amarelo? Alguém acredita em você?' },
        { speaker: 'you', text: "Soixante-six ! Moi, je n'exagère pas.", pt: 'Sessenta e seis! Eu não exagero.', wrong: ["Soixante-six ! Moi, je n'exagères pas.", "Soixante et six ! Moi, je n'exagère pas.", 'Soixante-six ! Moi, je exagère ne pas.'] },
        { speaker: 'them', text: 'Et la baleine de Lisbonne, alors ? Elle parlait portugais ?', pt: 'E a baleia de Lisboa, hein? Ela falava português?' },
        { speaker: 'you', text: "Un peu. Avec l'accent.", pt: 'Um pouco. Com sotaque.', wrong: ["Un peu. Avec l'accents.", "Une peu. Avec l'accent.", 'Un peu. Avec le accent.'] },
        { speaker: 'them', text: 'Peuchère, il a encore beaucoup à apprendre.', pt: 'Coitado, ainda tem muito o que aprender.' },
        { speaker: 'you', text: "On te ____ parce qu'on t'aime. Allez, sers-moi une sardine.", answer: 'chambre', wrong: ['chambrions', 'chambrent', 'chambrer'], pt: 'A gente zoa você porque gosta de você. Vai, me sirva uma sardinha.' },
        { speaker: 'them', text: 'Une petite, alors. Un mètre cinquante.', pt: 'Uma pequena, então. Um metro e meio.' },
      ],
    },
    {
      scene: "Un supporter de Paris entre dans le café de Marius. Tu défends la paix pendant qu'il s'énerve.",
      scenePt: 'Um torcedor de Paris entra no café de Marius. Você defende a paz enquanto ele se irrita.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Regarde-le, avec son maillot ! Ici ! Dans MON café !', pt: 'Olhe para ele, com aquela camisa! Aqui! No MEU café!' },
        { speaker: 'you', text: 'Calme-toi, Marius. Il veut juste un café.', pt: 'Calma, Marius. Ele só quer um café.', wrong: ['Calme-tu, Marius. Il veut juste un café.', 'Calme-toi, Marius. Il veux juste un café.', 'Te calme, Marius. Il vouloir juste un café.'] },
        { speaker: 'them', text: 'Un café parisien, sans doute ! Tout petit et très cher.', pt: 'Um café parisiense, com certeza! Bem pequeno e bem caro.' },
        { speaker: 'you', text: 'Ici, on ____ ses amis avec amour.', answer: 'insulte', wrong: ['insulter', 'insultons', 'insultez'], pt: 'Aqui a gente xinga os amigos com carinho.' },
        { speaker: 'them', text: "Oh, le nul ! Oh, le... Il a souri. C'est louche.", pt: 'Ei, seu pereba! Ei, seu... Ele sorriu. É suspeito.' },
        { speaker: 'you', text: 'Les ____ ont fait cette ville. Il est chez lui aussi.', answer: 'immigrés', wrong: ['immigré', 'images', 'immeubles'], pt: 'Os imigrantes fizeram esta cidade. Ele também está em casa.' },
        { speaker: 'them', text: "D'accord, mais il a dit que nos sardines étaient petites !", pt: 'Está bem, mas ele disse que as nossas sardinhas são pequenas!' },
        { speaker: 'you', text: 'Ne ris pas de sa sardine, il va prendre la ____.', answer: 'mouche', wrong: ['bouche', 'mouches', 'douche'], pt: 'Não ria da sardinha dele, ele vai se ofender à toa.' },
        { speaker: 'them', text: "Trop tard, je l'ai prise ! Et il a parlé du penalty de 2019.", pt: 'Tarde demais, já me ofendi! E ele falou do pênalti de 2019.' },
        { speaker: 'you', text: "C'était un penalty. Tout le monde l'a vu.", pt: 'Foi pênalti. Todo mundo viu.', wrong: ["C'était un penalty. Tout le monde l'ont vu.", "C'était une penalty. Tout le monde l'a vu.", "C'est était un penalty. Tout le monde l'a vu."] },
        { speaker: 'them', text: 'TRAÎTRE ! ... Bon. Un tout petit penalty.', pt: 'TRAIDOR! ... Bom. Um pênalti bem pequenininho.' },
        { speaker: 'you', text: "La ____ finit autour d'un café. Offre-lui un pastis.", answer: 'bagarre', wrong: ['bagarres', 'bagage', 'bague'], pt: 'A briga termina em volta de um café. Ofereça um pastis a ele.' },
        { speaker: 'them', text: "Un pastis ? À un Parisien ? Il va y mettre des glaçons d'abord !", pt: 'Um pastis? Para um parisiense? Ele vai pôr o gelo primeiro!' },
        { speaker: 'you', text: "Alors, apprends-lui. C'est toi, le maître.", pt: 'Então ensine a ele. O mestre é você.', wrong: ["Alors, apprends-le. C'est toi, le maître.", "Alors, apprendre-lui. C'est toi, le maître.", "Alors, apprends-lui. C'est tu, le maître."] },
        { speaker: 'them', text: 'Le maître, oui... Oh, le Parisien ! Viens voir comment on sert.', pt: 'O mestre, sim... Ei, parisiense! Venha ver como se serve.' },
        { speaker: 'you', text: 'Venez tous : plus on est de ____, plus on rit !', answer: 'fous', wrong: ['fou', 'feux', 'folles'], pt: 'Venham todos: quanto mais gente, melhor!' },
        { speaker: 'them', text: "Il s'appelle Kevin. Il aime la bouillabaisse. Il n'est pas si mal.", pt: 'Ele se chama Kevin. Gosta de bouillabaisse. Não é tão ruim.' },
        { speaker: 'you', text: "Un ____ heureux, ça existe : c'est un Français. Et ici, il y en a deux.", answer: 'râleur', wrong: ['râleurs', 'valeur', 'rame'], pt: 'Um reclamão feliz existe: é um francês. E aqui há dois.' },
        { speaker: 'them', text: 'Trois, avec toi ! Assieds-toi, je vous raconte la sardine.', pt: 'Três, com você! Sente-se, vou contar a vocês a da sardinha.' },
        { speaker: 'you', text: "Quatre mètres, c'est ça ?", pt: 'Quatro metros, é isso?', wrong: ["Quatre mètre, c'est ça ?", "Quatre mètres, c'est cette ?", "Quatres mètres, c'est ça ?"] },
        { speaker: 'them', text: "Cinq. Le mistral l'a étirée.", pt: 'Cinco. O mistral a esticou.' },
      ],
    },
  ],
}
