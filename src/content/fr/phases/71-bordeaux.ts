import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 71: Bordeaux. Wine: harvest, tasting and moderation.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:21'].boss

export const phase71: Phase = {
  id: 'fr:b2:21',
  number: 71,
  cefr: 'B2',
  city: 'Bordeaux',
  region: 'França',
  arrival: 'As vinhas chegam até a beira da estrada, alinhadas como soldados. Um senhor de lenço no pescoço cheira o ar e anuncia: "ônibus, 1998, notas de borracha". O micro-ônibus fica lisonjeado.',
  senses: [
    s('vendanger', 'verb', {
      definition: 'récolter les fruits de la vigne',
      definitionPt: 'colher os frutos da vinha',
      translationPt: 'vindimar, colher uva', english: 'to harvest grapes', topics: ['actions', 'food'],
      examples: [
        x('On ____ à la main, le dos en compote.', 'vendange', 'A gente colhe a uva à mão, com as costas moídas.'),
        x('Ils ont ____ sous la pluie.', 'vendangé', 'Eles colheram a uva debaixo de chuva.', 'pc'),
        x('Elle vient ____ chaque septembre.', 'vendanger', 'Ela vem colher uva todo mês de setembro.', 'inf'),
      ],
      explanation: {
        lead: 'O nome é quase sempre plural: **les vendanges**. "En" e "an" soam igual.',
        blocks: [
          block('A época', 'Setembro, em geral.', [
            ['faire les **vendanges**', 'fazer a vindima'],
          ]),
        ],
      },
    }),
    s('recracher', 'verb', {
      definition: "rejeter de sa bouche ce qu'on goûte",
      definitionPt: 'jogar para fora da boca o que se prova',
      translationPt: 'cuspir', english: 'to spit out', topics: ['actions', 'food'],
      antonym: ['avaler', 'engolir'],
      examples: [
        x('Le baron ____ un vin à mille euros.', 'recrache', 'O barão cospe um vinho de mil euros.'),
        x('Le distributeur a ____ mon billet.', 'recraché', 'A máquina cuspiu a minha nota de volta.', 'pc'),
        x('Il faut ____, sinon on ne rentre pas.', 'recracher', 'É preciso cuspir, senão ninguém volta para casa.', 'inf'),
      ],
      explanation: {
        lead: '**Re-** + **cracher**: cuspir de volta. Você já viu **cracher dans la soupe**.',
        blocks: [
          block('Sem "re-"', 'Placa antiga de bonde.', [
            ['défense de **cracher**', 'proibido cuspir'],
          ]),
        ],
      },
    }),
    s('embouteiller', 'verb', {
      definition: 'mettre un liquide dans du verre avec un bouchon ; aussi, bloquer la circulation',
      definitionPt: 'pôr um líquido num vidro com rolha; também, travar o trânsito',
      translationPt: 'engarrafar', english: 'to bottle', topics: ['actions', 'food'],
      examples: [
        x('On ____ le vin au printemps.', 'embouteille', 'A gente engarrafa o vinho na primavera.'),
        x('Le centre est ____ dès sept heures.', 'embouteillé', 'O centro está engarrafado desde as sete.'),
        x('Il faut dix personnes pour ____.', 'embouteiller', 'São necessárias dez pessoas para engarrafar.', 'inf'),
      ],
      explanation: {
        lead: 'Igualzinho a nós: garrafa e trânsito! O nome: **un embouteillage**.',
        blocks: [
          block('Na estrada', 'Rádio às oito.', [
            ["dix kilomètres d'**embouteillage**", 'dez quilômetros de engarrafamento'],
          ]),
        ],
      },
    }),
    s('hériter', 'verb', {
      definition: "recevoir les biens d'une personne morte",
      definitionPt: 'receber os bens de uma pessoa que morreu',
      translationPt: 'herdar', english: 'to inherit', topics: ['family', 'money'],
      examples: [
        x("Il ____ d'un château et de ses fuites.", 'hérite', 'Ele herda um castelo e as suas goteiras.'),
        x("J'ai ____ du nez de ma grand-mère.", 'hérité', 'Herdei o nariz da minha avó.', 'pc'),
        x('Elle va ____ de trois tire-bouchons.', 'hériter', 'Ela vai herdar três saca-rolhas.', 'inf'),
      ],
      explanation: {
        lead: "Com **de**: **hériter d'une maison**. O que se recebe: **un héritage**.",
        blocks: [
          block('A pessoa', 'Sorri no velório.', [
            ['un riche **héritier**', 'um herdeiro rico'],
          ]),
        ],
      },
    }),
    s('vignoble', 'noun', {
      definition: "terrain où l'on cultive le raisin",
      definitionPt: 'terreno onde se cultiva uva',
      translationPt: 'vinhedo', english: 'vineyard', gender: 'm', topics: ['nature', 'food'],
      examples: [
        x("Le ____ descend jusqu'à l'eau.", 'vignoble', 'O vinhedo desce até a água.'),
        x('Un ____ grand comme un mouchoir.', 'vignoble', 'Um vinhedo do tamanho de um lenço.'),
        x('Ces ____ valent plus que des palais.', 'vignobles', 'Esses vinhedos valem mais que palácios.'),
      ],
      explanation: {
        lead: 'De **vigne**, a videira. O "gn" soa "nh": "vi-nhóbl".',
        blocks: [
          block('A planta', 'Uma por uma.', [
            ['un pied de **vigne**', 'um pé de videira'],
          ]),
        ],
      },
    }),
    s('cep', 'noun', {
      definition: 'pied de la plante qui donne le raisin',
      definitionPt: 'pé da planta que dá uva',
      translationPt: 'cepa, pé de videira', english: 'vine stock', gender: 'm', topics: ['nature'],
      examples: [
        x('Ce ____ a connu Napoléon.', 'cep', 'Este pé de videira conheceu Napoleão.', 'pc'),
        x('Une rose devant chaque rangée de ____.', 'ceps', 'Uma rosa na frente de cada fileira de videiras.'),
        x("Le ____ dort tout l'hiver, le vigneron aussi.", 'cep', 'A videira dorme o inverno todo, o vinicultor também.'),
      ],
      explanation: {
        lead: 'O "p" soa: "sép". O cogumelo **un cèpe** soa quase igual e também é daqui!',
        blocks: [
          block('O cogumelo', 'Na frigideira, com alho.', [
            ['des **cèpes** à la bordelaise', 'cogumelos à moda de Bordeaux'],
          ]),
        ],
      },
    }),
    s('grappe', 'noun', {
      definition: 'groupe de fruits attachés ensemble',
      definitionPt: 'grupo de frutas presas juntas',
      translationPt: 'cacho', english: 'bunch', gender: 'f', topics: ['food', 'nature'],
      examples: [
        x('Une ____ noire, tiède de soleil.', 'grappe', 'Um cacho preto, morno de sol.'),
        x('Coupe la ____, pas ton doigt.', 'grappe', 'Corte o cacho, não o dedo.', 'i'),
        x("Des touristes en ____ devant le miroir d'eau.", 'grappes', "Turistas em cachos na frente do espelho d'água."),
      ],
      explanation: {
        lead: 'Falso amigo do inglês: **grape** é a uva; **la grappe**, o cacho inteiro.',
        blocks: [
          block('De banana', 'Você já viu.', [
            ['un **régime** de bananes', 'um cacho de bananas'],
          ]),
        ],
      },
    }),
    s('raisin', 'noun', {
      definition: 'petit fruit rond qui sert à faire le vin',
      definitionPt: 'frutinha redonda usada para fazer o vinho',
      translationPt: 'uva', english: 'grape', gender: 'm', topics: ['food', 'nature'],
      examples: [
        x('Le ____ est mûr quand les oiseaux arrivent.', 'raisin', 'A uva está madura quando os pássaros chegam.'),
        x('Du ____ blanc et un bout de fromage.', 'raisin', 'Uva branca e um pedaço de queijo.'),
        x('Des ____ secs dans le riz, qui a osé ?', 'raisins', 'Uvas-passas no arroz, quem ousou?'),
      ],
      explanation: {
        lead: 'Masculino e, no geral, no singular: **du raisin**. Passa: **un raisin sec**.',
        blocks: [
          block('No panetone', 'Amor ou guerra.', [
            ['des **raisins** secs', 'uvas-passas'],
          ]),
        ],
      },
    }),
    s('chai', 'noun', {
      definition: "bâtiment où l'on garde le vin",
      definitionPt: 'construção onde se guarda o vinho',
      translationPt: 'adega, armazém de vinho', english: 'wine cellar', gender: 'm', topics: ['food', 'home'],
      examples: [
        x('Le ____ est frais, on y ferait la sieste.', 'chai', 'A adega é fresca, daria para tirar uma soneca.'),
        x('Dans le ____, on parle à voix basse.', 'chai', 'Na adega, a gente fala em voz baixa.'),
        x('Un ____ dessiné par un grand architecte.', 'chai', 'Uma adega projetada por um grande arquiteto.'),
      ],
      explanation: {
        lead: 'Palavra de Bordeaux, soa "ché". Na casa, debaixo da terra: **la cave**.',
        blocks: [
          block('Em casa', 'Fria e com aranhas.', [
            ['descendre à la **cave**', 'descer à adega'],
          ]),
        ],
      },
    }),
    s('fût', 'noun', {
      definition: 'grand tonneau de bois',
      definitionPt: 'grande tonel de madeira',
      translationPt: 'barril, tonel', english: 'cask', gender: 'm', topics: ['food', 'home'],
      examples: [
        x('Un ____ vide sert de table au baron.', 'fût', 'Um tonel vazio serve de mesa ao barão.'),
        x('Le vin dort un an en ____.', 'fût', 'O vinho dorme um ano no tonel.'),
        x('Les ____ coûtent plus cher que la voiture.', 'fûts', 'Os tonéis custam mais caro que o carro.'),
      ],
      explanation: {
        lead: 'Mesmo som de **fut**, "foi", nos livros. No vinho: **élevé en fût de chêne**.',
        blocks: [
          block('No rótulo', 'O carvalho.', [
            ['élevé en **fût** de chêne', 'envelhecido em barril de carvalho'],
          ]),
        ],
      },
    }),
    s('barrique', 'noun', {
      definition: 'tonneau de 225 litres, à Bordeaux',
      definitionPt: 'tonel de 225 litros, em Bordeaux',
      translationPt: 'barrica', english: 'barrel', gender: 'f', topics: ['food'],
      examples: [
        x('Une ____ roule toute seule vers la rivière.', 'barrique', 'Uma barrica rola sozinha para o rio.'),
        x('La ____ donne un goût de vanille.', 'barrique', 'A barrica dá um gosto de baunilha.'),
        x('Trois cents ____, comptées chaque soir.', 'barriques', 'Trezentas barricas, contadas toda noite.'),
      ],
      explanation: {
        lead: 'Gorducho e bêbado: **plein comme une barrique**!',
        blocks: [
          block('Depois da festa', 'Cheio até a tampa.', [
            ['être plein comme une **barrique**', 'estar bêbado como um gambá'],
          ]),
        ],
      },
    }),
    s('tire-bouchon', 'noun', {
      definition: 'outil pour ouvrir une bouteille de vin',
      definitionPt: 'ferramenta para abrir uma garrafa de vinho',
      translationPt: 'saca-rolhas', english: 'corkscrew', gender: 'm', topics: ['home', 'food'],
      examples: [
        x('Dix bouteilles, zéro ____ : la tragédie.', 'tire-bouchon', 'Dez garrafas, zero saca-rolhas: a tragédia.'),
        x('Mon ____ a cassé le bouchon en deux.', 'tire-bouchon', 'O meu saca-rolhas partiu a rolha ao meio.', 'pc'),
        x('La queue du cochon est en ____.', 'tire-bouchon', 'O rabo do porco é enrolado feito saca-rolhas.'),
      ],
      explanation: {
        lead: '**Tirer** + **bouchon**. A rolha **bouchon** é também o engarrafamento e, em Lyon, o restaurante!',
        blocks: [
          block('Bouchon', 'Três em um.', [
            ["un **bouchon** sur l'autoroute", 'um congestionamento na estrada'],
          ]),
        ],
      },
    }),
    s('carafe', 'noun', {
      definition: "bouteille à col large pour servir l'eau ou le vin",
      definitionPt: 'garrafa de gargalo largo para servir água ou vinho',
      translationPt: 'jarra, decanter', english: 'carafe', gender: 'f', topics: ['food', 'home'],
      examples: [
        x("Une ____ d'eau, s'il vous plaît, c'est gratuit !", 'carafe', 'Uma jarra de água, por favor, é de graça!'),
        x('Le vin respire dans la ____.', 'carafe', 'O vinho respira no decanter.'),
        x('Deux ____, une pour les fleurs.', 'carafes', 'Duas jarras, uma para as flores.'),
      ],
      explanation: {
        lead: "Salva-bolso: no restaurante, peça **une carafe d'eau**, da torneira, grátis por lei.",
        blocks: [
          block('O truque', 'Guarde para Paris.', [
            ["une **carafe** d'eau", 'uma jarra de água da casa'],
          ]),
        ],
      },
    }),
    s('millésime', 'noun', {
      definition: "année de récolte d'un vin",
      definitionPt: 'ano de colheita de um vinho',
      translationPt: 'safra', english: 'vintage', gender: 'm', topics: ['food', 'time'],
      examples: [
        x("1982, quel ____ ! J'étais moins ridé.", 'millésime', '1982, que safra! Eu era menos enrugado.'),
        x('Un bon ____ se garde vingt ans.', 'millésime', 'Uma boa safra se guarda vinte anos.'),
        x('Il connaît les ____, pas les anniversaires.', 'millésimes', 'Ele sabe as safras, não os aniversários.'),
      ],
      explanation: {
        lead: 'Vale para moeda, carro e gente: **un bon millésime**.',
        blocks: [
          block('A idade', 'Galanteio de Bordeaux.', [
            ["tu es d'un bon **millésime** !", 'você é de uma boa safra!'],
          ]),
        ],
      },
    }),
    s('tanin', 'noun', {
      definition: 'substance du vin rouge qui sèche la bouche',
      definitionPt: 'substância do vinho tinto que resseca a boca',
      translationPt: 'tanino', english: 'tannin', gender: 'm', topics: ['food'],
      examples: [
        x('Trop de ____, ma langue est un tapis.', 'tanin', 'Tanino demais, a minha língua virou um tapete.'),
        x('Le ____ vient de la peau et des pépins.', 'tanin', 'O tanino vem da casca e das sementes.'),
        x('Des ____ doux comme du velours.', 'tanins', 'Taninos macios como veludo.'),
      ],
      explanation: {
        lead: 'Também no chá esquecido na xícara. De **tanner**, curtir o couro!',
        blocks: [
          block('O couro', 'Aqui também se escurece.', [
            ['**tanné** par le soleil', 'curtido de sol'],
          ]),
        ],
      },
    }),
    s('gorgée', 'noun', {
      definition: "quantité qu'on avale en une fois",
      definitionPt: 'quantidade que se engole de uma vez',
      translationPt: 'gole', english: 'sip', gender: 'f', topics: ['food'],
      examples: [
        x('La première ____ fait taire tout le monde.', 'gorgée', 'O primeiro gole cala todo mundo.'),
        x('Une petite ____, pour la route... à pied.', 'gorgée', 'Um golinho, para a estrada... a pé.'),
        x('Il boit son café en deux ____.', 'gorgées', 'Ele toma o café em dois goles.'),
      ],
      explanation: {
        lead: 'De **gorge**, garganta. Há um livro inteiro sobre **la première gorgée de bière**.',
        blocks: [
          block('Muda o sufixo', 'Um punhado.', [
            ['une **poignée** de cerises', 'um punhado de cerejas'],
          ]),
        ],
      },
    }),
    s('ivre', 'adjective', {
      definition: "qui a trop bu d'alcool",
      definitionPt: 'que bebeu álcool demais',
      translationPt: 'bêbado', english: 'drunk', topics: ['descriptions', 'health'],
      antonym: ['sobre', 'sóbrio'],
      examples: [
        x('____, il a salué sa propre ombre.', 'Ivre', 'Bêbado, ele cumprimentou a própria sombra.', 'pc'),
        x('Elle est ____ de joie, pas de vin.', 'ivre', 'Ela está embriagada de alegria, não de vinho.'),
        x('Deux guêpes ____ au bord du verre.', 'ivres', 'Duas vespas bêbadas na borda do copo.'),
      ],
      explanation: {
        lead: 'Mais do dia a dia: **bourré** ou **soûl** ("su"). Morto de bêbado: **ivre mort**.',
        blocks: [
          block('Gíria', 'Dita baixinho.', [
            ['il est **bourré**', 'ele está bêbado'],
          ]),
        ],
      },
    }),
    s('ivresse', 'noun', {
      definition: "état d'une personne qui a trop bu ; aussi, grande excitation",
      definitionPt: 'estado de quem bebeu demais; também, grande empolgação',
      translationPt: 'embriaguez, êxtase', english: 'drunkenness, elation', gender: 'f', topics: ['health', 'feelings'],
      antonym: ['sobriété', 'sobriedade'],
      examples: [
        x("L'____ rend tout le monde chanteur.", 'ivresse', 'A embriaguez torna todo mundo cantor.'),
        x("L'____ de la vitesse, à trente à l'heure.", 'ivresse', 'O êxtase da velocidade, a trinta por hora.'),
        x('Arrêté pour ____, il a offert un verre au juge.', 'ivresse', 'Preso por embriaguez, ele ofereceu uma taça ao juiz.', 'pc'),
      ],
      explanation: {
        lead: '**-esse** faz nomes femininos: **jeunesse**, **tristesse**, **paresse**.',
        blocks: [
          block('-esse', 'Coleção.', [
            ['la jeun**esse**', 'a juventude'],
          ]),
        ],
      },
    }),
    s('gueule de bois', 'noun', {
      definition: 'malaise du lendemain quand on a trop bu',
      definitionPt: 'mal-estar do dia seguinte quando se bebeu demais',
      translationPt: 'ressaca', english: 'hangover', gender: 'f', topics: ['health'],
      examples: [
        x('Avec ma ____, les oiseaux crient.', 'gueule de bois', 'Com a minha ressaca, os passarinhos gritam.'),
        x('Pas de ____ si on recrache !', 'gueule de bois', 'Nada de ressaca se a gente cuspir!'),
        x('Une ____ nationale, le premier janvier.', 'gueule de bois', 'Uma ressaca nacional, no dia primeiro de janeiro.'),
      ],
      explanation: {
        lead: '"Focinho de madeira": boca seca. **La gueule** é de bicho; para gente, é grosseiro.',
        blocks: [
          block('Grosseiro', 'Reconheça, não diga.', [
            ['ta **gueule** !', 'cala a boca! (muito grosseiro)'],
          ]),
        ],
      },
    }),
    s('sobriété', 'noun', {
      definition: "état de celui qui n'a pas bu ; aussi, simplicité",
      definitionPt: 'estado de quem não bebeu; também, simplicidade',
      translationPt: 'sobriedade', english: 'sobriety', gender: 'f', topics: ['health', 'descriptions'],
      antonym: ['ivresse', 'embriaguez'],
      examples: [
        x('Sa ____ lui permet de conduire tout le monde.', 'sobriété', 'A sobriedade dele permite que leve todo mundo para casa.'),
        x('La ____ du décor : une chaise.', 'sobriété', 'A sobriedade da decoração: uma cadeira.'),
        x('Trois mois de ____, et il dort mieux.', 'sobriété', 'Três meses de sobriedade, e ele dorme melhor.'),
      ],
      explanation: {
        lead: 'Quem não bebe para levar os outros: **le conducteur désigné**, o famoso **Sam**!',
        blocks: [
          block('O motorista da vez', 'Dança e bebe suco.', [
            ["c'est moi qui **conduis**", 'sou eu que dirijo'],
          ]),
        ],
      },
    }),
    s('amateur', 'noun', {
      definition: 'personne qui aime une chose ; aussi, personne non professionnelle',
      definitionPt: 'pessoa que gosta de uma coisa; também, pessoa não profissional',
      translationPt: 'apreciador, amador', english: 'enthusiast, amateur', gender: 'm', topics: ['hobbies', 'people'],
      antonym: ['professionnel', 'profissional'],
      examples: [
        x("Un ____ de vin ne regarde pas l'heure.", 'amateur', 'Um apreciador de vinho não olha a hora.'),
        x("Du travail d'____ : la porte s'ouvre à l'envers.", 'amateur', 'Trabalho de amador: a porta abre ao contrário.'),
        x('Avis aux ____ : il reste une bouteille !', 'amateurs', 'Atenção, interessados: sobrou uma garrafa!'),
      ],
      explanation: {
        lead: 'Falso amigo pela metade: quase sempre é quem ama, do latim **amare**.',
        blocks: [
          block('Elogio ou crítica?', 'O "de" ajuda.', [
            ['un **amateur** de jazz', 'um apreciador de jazz'],
          ]),
        ],
      },
    }),
    s('connaisseur', 'noun', {
      definition: 'personne qui sait beaucoup sur un sujet',
      definitionPt: 'pessoa que sabe muito sobre um assunto',
      translationPt: 'entendedor, conhecedor', english: 'connoisseur', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x("Le ____ ferme les yeux et cite l'année.", 'connaisseur', 'O entendedor fecha os olhos e diz o ano.'),
        x("Une ____ a souri : c'était du jus.", 'connaisseuse', 'Uma entendedora sorriu: era suco.'),
        x('Entre ____, on parle peu.', 'connaisseurs', 'Entre entendedores, a gente fala pouco.'),
      ],
      explanation: {
        lead: 'Do verbo **connaître**. O inglês roubou com a grafia velha: **connoisseur**.',
        blocks: [
          block('Com ar entendido', 'Balance a cabeça.', [
            ['en **connaisseur**', 'como bom entendedor'],
          ]),
        ],
      },
    }),
    s('sommelier', 'noun', {
      definition: 'personne qui conseille les vins au restaurant',
      definitionPt: 'pessoa que aconselha os vinhos no restaurante',
      translationPt: 'sommelier', english: 'sommelier', gender: 'm', topics: ['work', 'food'],
      examples: [
        x('Le ____ me tend une carte de six kilos.', 'sommelier', 'O sommelier me entrega um cardápio de seis quilos.'),
        x('La ____ devine mon budget en me regardant.', 'sommelière', 'A sommelière adivinha o meu orçamento só de me olhar.'),
        x('Les ____ ont le nez assuré.', 'sommeliers', 'Os sommeliers têm o nariz no seguro.'),
      ],
      explanation: {
        lead: 'Antes cuidava dos animais de carga, **bêtes de somme**. Hoje, das garrafas.',
        blocks: [
          block('A pergunta', 'Sem vergonha nenhuma.', [
            ['que me **conseillez**-vous ?', 'o que me aconselha?'],
          ]),
        ],
      },
    }),
    s('négociant', 'noun', {
      definition: 'personne qui achète et vend du vin en gros',
      definitionPt: 'pessoa que compra e vende vinho no atacado',
      translationPt: 'negociante, atacadista', english: 'merchant', gender: 'm', topics: ['work', 'money'],
      examples: [
        x('Le ____ serre la main avant de compter.', 'négociant', 'O negociante aperta a mão antes de contar.'),
        x('Une ____ a tout acheté au téléphone.', 'négociante', 'Uma negociante comprou tudo pelo telefone.', 'pc'),
        x('Les ____ vivaient quai des Chartrons.', 'négociants', 'Os negociantes moravam no cais dos Chartrons.', 'im'),
      ],
      explanation: {
        lead: 'De **négocier**. O comerciante da loja é **un commerçant**.',
        blocks: [
          block('Da loja', 'Da esquina.', [
            ['un petit **commerçant**', 'um pequeno comerciante'],
          ]),
        ],
      },
    }),
    s('terroir', 'noun', {
      definition: 'terre et climat qui donnent son goût à un produit',
      definitionPt: 'terra e clima que dão o gosto a um produto',
      translationPt: 'terroir, terra de origem', english: 'terroir', gender: 'm', topics: ['nature', 'food'],
      examples: [
        x("Le ____, c'est la terre plus la grand-mère.", 'terroir', 'O terroir é a terra mais a avó.'),
        x('Un accent du ____, épais comme la soupe.', 'terroir', 'Um sotaque da terra, grosso como a sopa.'),
        x('Chaque ____ pense être le meilleur.', 'terroir', 'Cada terroir acha que é o melhor.'),
      ],
      explanation: {
        lead: 'Intraduzível, dizem eles, com orgulho. **Produits du terroir**: produtos da terra.',
        blocks: [
          block('Na feira', 'Mais caros.', [
            ['des **produits** du terroir', 'produtos regionais'],
          ]),
        ],
      },
    }),
    s('gravier', 'noun', {
      definition: 'petits cailloux sur un chemin',
      definitionPt: 'pedrinhas num caminho',
      translationPt: 'cascalho', english: 'gravel', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ annonce les visiteurs.', 'gravier', 'O cascalho anuncia as visitas.'),
        x('La vigne aime le ____, pas la paresse.', 'gravier', 'A videira gosta de cascalho, não de preguiça.'),
        x('Un ____ dans la chaussure du baron.', 'gravier', 'Uma pedrinha no sapato do barão.'),
      ],
      explanation: {
        lead: 'Aqui dá nome a uma região de vinhos: **les Graves**, de solo pedregoso.',
        blocks: [
          block('No rim', 'Aqui dói.', [
            ['un **calcul** rénal', 'uma pedra no rim'],
          ]),
        ],
      },
    }),
    s('maturité', 'noun', {
      definition: "état d'un fruit ou d'une personne prête",
      definitionPt: 'estado de uma fruta ou pessoa pronta',
      translationPt: 'maturidade', english: 'maturity', gender: 'f', topics: ['nature', 'people'],
      examples: [
        x("Le raisin arrive à ____, le vigneron s'inquiète.", 'maturité', 'A uva chega à maturidade, o vinicultor se preocupa.'),
        x("Sa ____ m'étonne : il a six ans.", 'maturité', 'A maturidade dele me espanta: ele tem seis anos.'),
        x("La ____ d'un fromage se sent de loin.", 'maturité', 'A maturidade de um queijo se sente de longe.'),
      ],
      explanation: {
        lead: 'Fruta madura: **mûr**, com chapéu. Diferente de **un mur**, a parede!',
        blocks: [
          block('Madura ou parede', 'O chapéu decide.', [
            ['une pêche **mûre**', 'um pêssego maduro'],
          ]),
        ],
      },
    }),
    s('corsé', 'adjective', {
      definition: 'qui a un goût fort ; aussi, difficile',
      definitionPt: 'que tem gosto forte; também, difícil',
      translationPt: 'encorpado, forte', english: 'full-bodied', topics: ['descriptions', 'food'],
      antonym: ['léger', 'leve'],
      examples: [
        x('Un café ____, la cuillère tient debout.', 'corsé', 'Um café forte, a colher fica em pé.'),
        x('Une addition ____ pour deux salades.', 'corsée', 'Uma conta salgada para duas saladas.'),
        x('Des histoires ____ après minuit.', 'corsées', 'Histórias picantes depois da meia-noite.'),
      ],
      explanation: {
        lead: 'De **corps**, corpo. Nada a ver com a Córsega: **corse**, sem acento.',
        blocks: [
          block('A ilha', 'Queijo forte também.', [
            ['un fromage **corse**', 'um queijo corso'],
          ]),
        ],
      },
    }),
    s('fruité', 'adjective', {
      definition: 'qui a un goût de pomme, de cerise ou de pêche',
      definitionPt: 'que tem gosto de maçã, cereja ou pêssego',
      translationPt: 'frutado', english: 'fruity', topics: ['descriptions', 'food'],
      examples: [
        x('Un vin ____, presque une salade.', 'fruité', 'Um vinho frutado, quase uma salada.'),
        x('Une huile ____ sur du pain grillé.', 'fruitée', 'Um azeite frutado no pão torrado.'),
        x('Des notes ____, dit-il. Moi, je sens le vin.', 'fruitées', 'Notas frutadas, diz ele. Eu sinto cheiro de vinho.'),
      ],
      explanation: {
        lead: 'Dica de sobrevivência: diga **fruité** com ar sério. Funciona sempre.',
        blocks: [
          block('A outra palavra mágica', 'Depois de um silêncio.', [
            ['long en **bouche**', 'persistente na boca'],
          ]),
        ],
      },
    }),
    s('moelleux', 'adjective', {
      definition: 'très doux et tendre ; pour un vin, un peu sucré',
      definitionPt: 'muito macio e tenro; para um vinho, um pouco doce',
      translationPt: 'macio, suave (vinho)', english: 'soft, mellow', topics: ['descriptions', 'food'],
      antonym: ['dur', 'duro'],
      examples: [
        x('Un gâteau ____ au centre qui coule.', 'moelleux', 'Um bolo macio com o centro derretendo.'),
        x('Une couette ____, et adieu le musée.', 'moelleuse', 'Um edredom fofinho, e adeus, museu.'),
        x('Des vins ____ pour le dessert.', 'moelleux', 'Vinhos suaves para a sobremesa.'),
      ],
      explanation: {
        lead: 'Pronúncia-surpresa: "muá-lê". De **la moelle**, o tutano, "muál".',
        blocks: [
          block('Sobremesa', 'Vá sem medo.', [
            ['un **moelleux** au chocolat', 'um petit gâteau de chocolate'],
          ]),
        ],
      },
    }),
    s('boisé', 'adjective', {
      definition: "couvert d'arbres ; pour un vin, au goût de tonneau",
      definitionPt: 'coberto de árvores; para um vinho, com gosto de barril',
      translationPt: 'arborizado, amadeirado', english: 'wooded, oaky', topics: ['nature', 'descriptions'],
      examples: [
        x('Une colline ____ derrière le château.', 'boisée', 'Uma colina arborizada atrás do castelo.'),
        x('Un vin trop ____ : on croque une table.', 'boisé', 'Um vinho amadeirado demais: parece que a gente morde uma mesa.'),
        x('Des parfums ____ dans toute la pièce.', 'boisés', 'Perfumes amadeirados na sala toda.'),
      ],
      explanation: {
        lead: 'De **bois**: madeira e bosque, duas ideias numa palavra.',
        blocks: [
          block('Bois', 'Material e lugar.', [
            ['une table en **bois**', 'uma mesa de madeira'],
          ]),
        ],
      },
    }),
    s('acide', 'adjective', {
      definition: 'au goût piquant comme le citron',
      definitionPt: 'de gosto ácido como o limão',
      translationPt: 'ácido, azedo', english: 'sour, acidic', topics: ['descriptions', 'food'],
      antonym: ['doux', 'doce'],
      examples: [
        x('Un raisin ____, il grimace déjà.', 'acide', 'Uma uva azeda, ele já faz careta.'),
        x('Une remarque ____ pendant le toast.', 'acide', 'Uma observação ácida durante o brinde.'),
        x('Des bonbons ____ qui font pleurer papi.', 'acides', 'Balas azedas que fazem o vovô chorar.'),
      ],
      explanation: {
        lead: 'Entre amigos, balinha azeda: **un acidulé**. Bebida que virou: **ça a tourné**.',
        blocks: [
          block('Azedou', 'Leite na porta da geladeira.', [
            ['le lait a **tourné**', 'o leite azedou'],
          ]),
        ],
      },
    }),
    s('subtil', 'adjective', {
      definition: 'fin, difficile à remarquer',
      definitionPt: 'fino, difícil de perceber',
      translationPt: 'sutil', english: 'subtle', topics: ['descriptions'],
      antonym: ['grossier', 'grosseiro'],
      examples: [
        x('Une différence ____ : trois cents euros.', 'subtile', 'Uma diferença sutil: trezentos euros.'),
        x('Un arôme ____ de chaussette propre.', 'subtil', 'Um aroma sutil de meia limpa.'),
        x('Des allusions ____, avec un haut-parleur.', 'subtiles', 'Indiretas sutis, com um alto-falante.'),
      ],
      explanation: {
        lead: 'O "l" se pronuncia: "süb-til". Em **gentil**, não! Que sutil.',
        blocks: [
          block('"l" ou não', 'Compare.', [
            ['**gentil** mais subtil', 'gentil, mas sutil'],
          ]),
        ],
      },
    }),
    s('prestigieux', 'adjective', {
      definition: 'très admiré, de grande réputation',
      definitionPt: 'muito admirado, de grande reputação',
      translationPt: 'prestigioso, renomado', english: 'prestigious', topics: ['descriptions'],
      examples: [
        x('Un nom ____ sur une bouteille vide.', 'prestigieux', 'Um nome renomado numa garrafa vazia.'),
        x('Une école ____ au toit percé.', 'prestigieuse', 'Uma escola prestigiosa com o telhado furado.'),
        x('Des invités ____ et leurs chiens.', 'prestigieux', 'Convidados ilustres e os seus cachorros.'),
      ],
      explanation: {
        lead: '**Prestige** já foi truque de mágico: **un prestidigitateur** continua fazendo.',
        blocks: [
          block('O mágico', 'Diga três vezes, rápido.', [
            ['un **prestidigitateur**', 'um prestidigitador'],
          ]),
        ],
      },
    }),
    s('modération', 'noun', {
      definition: 'fait de ne pas exagérer',
      definitionPt: 'fato de não exagerar',
      translationPt: 'moderação', english: 'moderation', gender: 'f', topics: ['descriptions', 'health'],
      antonym: ['excès', 'excesso'],
      examples: [
        x('À consommer avec ____, sauf les blagues.', 'modération', 'Consumir com moderação, exceto as piadas.'),
        x("Sa ____ s'arrête au fromage.", 'modération', 'A moderação dele para no queijo.'),
        x('Un peu de ____ dans tes compliments, baron !', 'modération', 'Um pouco de moderação nos seus elogios, barão!'),
      ],
      explanation: {
        lead: 'Obrigatório em todo anúncio francês de bebida: **à consommer avec modération**.',
        blocks: [
          block('Na propaganda', 'Letras pequenas.', [
            ["l'**abus** d'alcool est dangereux", 'o abuso de álcool é perigoso'],
          ]),
        ],
      },
    }),
    s('estuaire', 'noun', {
      definition: 'endroit où un fleuve rejoint la mer',
      definitionPt: 'lugar onde um rio encontra o mar',
      translationPt: 'estuário', english: 'estuary', gender: 'm', topics: ['nature'],
      examples: [
        x("L'____ est si large qu'on dirait la mer.", 'estuaire', 'O estuário é tão largo que parece o mar.'),
        x("Un phare au milieu de l'____.", 'estuaire', 'Um farol no meio do estuário.'),
        x('Les ____ mélangent le sel et la boue.', 'estuaires', 'Os estuários misturam o sal e a lama.'),
      ],
      explanation: {
        lead: 'Aqui, dois rios viram um: a Garonne e a Dordogne formam **la Gironde**.',
        blocks: [
          block('Fleuve ou rivière?', 'O que chega ao mar é fleuve.', [
            ['le **fleuve** se jette dans la mer', 'o rio deságua no mar'],
          ]),
        ],
      },
    }),
    s('acidité', 'noun', {
      definition: 'goût piquant, comme celui du citron',
      definitionPt: 'gosto ácido, como o do limão',
      translationPt: 'acidez', english: 'acidity', gender: 'f', topics: ['food', 'descriptions'],
      antonym: ['douceur', 'doçura'],
      examples: [
        x("L'____ réveille le poisson.", 'acidité', 'A acidez acorda o peixe.'),
        x("Trop d'____ : même le verre grimace.", 'acidité', 'Acidez demais: até a taça faz careta.'),
        x("Une cuillère de sucre contre l'____.", 'acidité', 'Uma colher de açúcar contra a acidez.'),
      ],
      explanation: {
        lead: 'Truque da vovó no molho de tomate, nas duas margens do oceano.',
        blocks: [
          block('No estômago', 'Depois do molho.', [
            ["des **brûlures** d'estomac", 'azia'],
          ]),
        ],
      },
    }),
    s('viticulteur', 'noun', {
      definition: 'personne qui cultive la vigne',
      definitionPt: 'pessoa que cultiva a videira',
      translationPt: 'viticultor', english: 'winegrower', gender: 'm', topics: ['work', 'nature'],
      examples: [
        x('Le ____ parle à ses ceps le dimanche.', 'viticulteur', 'O viticultor fala com as videiras aos domingos.'),
        x('Une ____ conduit le tracteur en robe.', 'viticultrice', 'Uma viticultora dirige o trator de vestido.'),
        x('Les ____ ont peur de la grêle.', 'viticulteurs', 'Os viticultores têm medo de granizo.'),
      ],
      explanation: {
        lead: 'No dia a dia: **un vigneron**. A diferença: ele também faz o vinho.',
        blocks: [
          block('O outro nome', 'De bota e boné.', [
            ['un **vigneron**', 'um vinicultor'],
          ]),
        ],
      },
    }),
    s('cépage', 'noun', {
      definition: 'variété de raisin',
      definitionPt: 'variedade de uva',
      translationPt: 'casta, tipo de uva', english: 'grape variety', gender: 'm', topics: ['food', 'nature'],
      examples: [
        x('Le merlot est un ____, pas un merle.', 'cépage', 'O merlot é um tipo de uva, não um melro.'),
        x('Quel ____ ? Dis « merlot », ça passe toujours.', 'cépage', 'Que uva? Diga "merlot", sempre funciona.'),
        x('Trois ____ dans la même bouteille.', 'cépages', 'Três uvas na mesma garrafa.'),
      ],
      explanation: {
        lead: '**Merlot** vem mesmo de **merle**, o melro: o pássaro adorava a uva!',
        blocks: [
          block('O pássaro', 'Preto e guloso.', [
            ['un **merle** noir', 'um melro preto'],
          ]),
        ],
      },
    }),
    s('dégustation', 'noun', {
      definition: 'fait de goûter avec attention',
      definitionPt: 'ato de provar com atenção',
      translationPt: 'degustação', english: 'tasting', gender: 'f', topics: ['food', 'hobbies'],
      examples: [
        x('La ____ finit en chorale.', 'dégustation', 'A degustação acaba em coral.'),
        x("Une ____ d'eau, pour les conducteurs.", 'dégustation', 'Uma degustação de água, para os motoristas.'),
        x('Trois ____ dans la matinée, avec un seau.', 'dégustations', 'Três degustações numa manhã, com um balde.'),
      ],
      explanation: {
        lead: "O ritual: **l'œil**, **le nez**, **la bouche**. Nessa ordem, com cara séria.",
        blocks: [
          block('O verbo', 'Devagar.', [
            ['**déguster** une huître', 'saborear uma ostra'],
          ]),
        ],
      },
    }),
    s('alcoolique', 'adjective', {
      definition: "qui contient de l'alcool ; aussi, dépendant de l'alcool",
      definitionPt: 'que contém álcool; também, dependente do álcool',
      translationPt: 'alcoólico, alcoólatra', english: 'alcoholic', topics: ['food', 'health'],
      examples: [
        x('Une boisson ____ cachée dans un ananas.', 'alcoolique', 'Uma bebida alcoólica escondida num abacaxi.'),
        x("Il est ____ et il se bat, un jour après l'autre.", 'alcoolique', 'Ele é alcoólatra e luta, um dia de cada vez.'),
        x('Les boissons non ____ sont en bas de la carte.', 'alcooliques', 'As bebidas não alcoólicas estão no fim do cardápio.'),
      ],
      explanation: {
        lead: 'Bebida, mais comum: **alcoolisée**. Os dois "oo" soam um só: "al-kó-lik".',
        blocks: [
          block('Na carta', 'Sem álcool.', [
            ["**sans** alcool, s'il vous plaît", 'sem álcool, por favor'],
          ]),
        ],
      },
    }),
    s('sobre', 'adjective', {
      definition: "qui n'a pas bu ; aussi, simple",
      definitionPt: 'que não bebeu; também, simples',
      translationPt: 'sóbrio', english: 'sober', topics: ['descriptions', 'health'],
      antonym: ['ivre', 'bêbado'],
      examples: [
        x("Je suis ____, c'est le sol qui bouge.", 'sobre', 'Estou sóbrio, é o chão que se mexe.'),
        x('Une robe noire, ____ et parfaite.', 'sobre', 'Um vestido preto, sóbrio e perfeito.'),
        x('Des invités ____ à six heures du matin.', 'sobres', 'Convidados sóbrios às seis da manhã.'),
      ],
      explanation: {
        lead: 'Falso amigo dos olhos: "sobre a mesa" é **sur la table**.',
        blocks: [
          block('Sobre', 'A preposição.', [
            ['**sur** la table', 'sobre a mesa'],
          ]),
        ],
      },
    }),
    s('abuser', 'verb', {
      definition: "utiliser trop d'une chose",
      definitionPt: 'usar demais uma coisa',
      translationPt: 'abusar, exagerar', english: 'to overdo', topics: ['actions'],
      antonym: ['modérer', 'moderar'],
      examples: [
        x("Tu ____ ! C'est mon dessert !", 'abuses', 'Você está abusando! É a minha sobremesa!'),
        x('On a ____ du fromage hier soir.', 'abusé', 'A gente exagerou no queijo ontem à noite.', 'pc'),
        x('Il ne faut pas ____ de sa patience.', 'abuser', 'Não se deve abusar da paciência dela.', 'inf'),
      ],
      explanation: {
        lead: "Com **de**: **abuser de quelque chose**. Entre jovens: **t'abuses !**",
        blocks: [
          block('Entre jovens', 'Dez vezes por conversa.', [
            ["t'**abuses** !", 'você é demais! (reclamando)'],
          ]),
        ],
      },
    }),
    s('liqueur', 'noun', {
      definition: 'alcool sucré servi après le repas',
      definitionPt: 'bebida alcoólica doce servida depois da refeição',
      translationPt: 'licor', english: 'liqueur', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ de tante Odile débouche les éviers.', 'liqueur', 'O licor da tia Odile desentope pias.'),
        x('Une ____ verte faite par des moines.', 'liqueur', 'Um licor verde feito por monges.'),
        x('Deux ____ et une partie de cartes.', 'liqueurs', 'Dois licores e uma partida de baralho.'),
      ],
      explanation: {
        lead: 'Em francês soa "li-kër". O verde dos monges, **la Chartreuse**, tem 130 plantas e uma receita secreta.',
        blocks: [
          block('Depois do jantar', '"Ajuda na digestão".', [
            ['un petit **digestif** ?', 'um digestivozinho?'],
          ]),
        ],
      },
    }),
    s('liquide', 'noun', {
      definition: "chose qui coule, comme l'eau ; aussi, argent en billets et pièces",
      definitionPt: 'coisa que escorre, como a água; também, dinheiro em notas e moedas',
      translationPt: 'líquido, dinheiro vivo', english: 'liquid, cash', gender: 'm', topics: ['food', 'money'],
      antonym: ['solide', 'sólido'],
      examples: [
        x('Un ____ rouge coule du plafond. Du vin, ouf.', 'liquide', 'Um líquido vermelho escorre do teto. Vinho, ufa.'),
        x('Vous payez en ____ ou par carte ?', 'liquide', 'O senhor paga em dinheiro ou no cartão?'),
        x("Pas de ____ dans l'avion, même bénits.", 'liquides', 'Nada de líquidos no avião, nem bentos.'),
      ],
      explanation: {
        lead: '**Payer en liquide**: em dinheiro vivo, que escorre entre os dedos.',
        blocks: [
          block('No caixa', 'Notas e moedas.', [
            ['payer en **liquide**', 'pagar em dinheiro'],
          ]),
        ],
      },
    }),
    s('arrière-goût', 'noun', {
      definition: 'sensation qui reste dans la bouche après avoir mangé ou bu',
      definitionPt: 'sensação que fica na boca depois de comer ou beber',
      translationPt: 'gosto residual, ressaibo', english: 'aftertaste', gender: 'm', topics: ['food'],
      examples: [
        x('Un ____ de bouchon, dit le baron.', 'arrière-goût', 'Um gostinho de rolha no final, diz o barão.'),
        x('Cette victoire a un ____ amer.', 'arrière-goût', 'Essa vitória tem um gosto amargo.'),
        x("Ces ____ de métal m'inquiètent.", 'arrière-goûts', 'Esses gostos de metal no final me preocupam.'),
      ],
      explanation: {
        lead: '**Arrière** não varia: **des arrière-goûts**. O mesmo em **arrière-grand-mère**, bisavó.',
        blocks: [
          block('Na família', 'Atrás da avó.', [
            ['mon **arrière**-grand-mère', 'a minha bisavó'],
          ]),
        ],
      },
    }),
    s('cocktail', 'noun', {
      definition: 'mélange de boissons ; aussi, réception',
      definitionPt: 'mistura de bebidas; também, recepção',
      translationPt: 'coquetel', english: 'cocktail', gender: 'm', topics: ['food'],
      examples: [
        x('Un ____ bleu avec un petit parapluie.', 'cocktail', 'Um coquetel azul com um guarda-chuvinha.'),
        x('Au ____ de la mairie, on mange debout.', 'cocktail', 'No coquetel da prefeitura, a gente come em pé.'),
        x('Deux ____ sans alcool et une paille géante.', 'cocktails', 'Dois coquetéis sem álcool e um canudo gigante.'),
      ],
      explanation: {
        lead: 'Do inglês "rabo de galo": como a nossa bebida de boteco, rabo de galo!',
        blocks: [
          block('Sem álcool', 'Os franceses chamam de...', [
            ['un **cocktail** sans alcool', 'um coquetel sem álcool'],
          ]),
        ],
      },
    }),
    s('apéritif', 'noun', {
      definition: 'boisson et petites choses à grignoter avant le repas',
      definitionPt: 'bebida e beliscos antes da refeição',
      translationPt: 'aperitivo', english: 'pre-dinner drinks', gender: 'm', topics: ['food', 'people'],
      examples: [
        x("L'____ commence à midi et finit à dix-huit heures.", 'apéritif', 'O aperitivo começa ao meio-dia e termina às seis da tarde.'),
        x("On t'invite pour l'____, apporte des olives.", 'apéritif', 'A gente convida você para o aperitivo, traga azeitonas.'),
        x('Les ____ du voisin durent trois jours.', 'apéritifs', 'Os aperitivos do vizinho duram três dias.'),
      ],
      explanation: {
        lead: "Todo mundo diz **l'apéro**. É quase sagrado: conversa, azeitona, amendoim.",
        blocks: [
          block('Todo mundo', 'A melhor hora.', [
            ["on prend l'**apéro** ?", 'vamos tomar um aperitivo?'],
          ]),
        ],
      },
    }),
    s('déboucher', 'verb', {
      definition: 'ouvrir une bouteille ; aussi, libérer un évier bloqué',
      definitionPt: 'abrir uma garrafa; também, liberar uma pia entupida',
      translationPt: 'abrir, desentupir', english: 'to uncork, to unblock', topics: ['actions', 'home'],
      antonym: ['boucher', 'tampar'],
      examples: [
        x('On ____ la dernière bouteille de papi.', 'débouche', 'A gente abre a última garrafa do vovô.'),
        x("Il a ____ l'évier et trouvé une bague.", 'débouché', 'Ele desentupiu a pia e achou um anel.', 'pc'),
        x('Qui sait ____ un champagne sans tuer personne ?', 'déboucher', 'Quem sabe abrir um champanhe sem matar ninguém?', 'inf'),
      ],
      explanation: {
        lead: '**Dé-** + **bouchon**. Uma rua também **débouche**: vai dar numa praça.',
        blocks: [
          block('A rua', 'Vire e verá.', [
            ['la rue **débouche** sur la place', 'a rua vai dar na praça'],
          ]),
        ],
      },
    }),
    s('bienfait', 'noun', {
      definition: 'effet positif sur la santé ou la vie',
      definitionPt: 'efeito positivo sobre a saúde ou a vida',
      translationPt: 'benefício', english: 'benefit', gender: 'm', topics: ['health', 'descriptions'],
      examples: [
        x('Les ____ de la sieste ne sont plus à prouver.', 'bienfaits', 'Os benefícios da soneca não precisam mais ser provados.'),
        x('Un verre de moins, quel ____ !', 'bienfait', 'Uma taça a menos, que benefício!'),
        x("Il vante les ____ de l'eau, sans y croire.", 'bienfaits', 'Ele exalta os benefícios da água, sem acreditar.'),
      ],
      explanation: {
        lead: "**Un bienfait n'est jamais perdu**: quem faz o bem recebe o bem.",
        blocks: [
          block('O provérbio', 'A avó tinha razão.', [
            ["un **bienfait** n'est jamais perdu", 'quem faz o bem recebe o bem'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Il faut le boire avec modération', {
      definition: 'on ne doit pas en abuser',
      definitionPt: 'O barão enche a taça até a borda. Você tosse.',
      translationPt: 'beba com moderação', english: 'Drink responsibly', topics: ['food', 'health'],
      example: { text: 'Ce vin est bon, mais il faut le ____ avec modération.', answer: 'boire', wrong: ['bois', 'voir', 'bu'], pt: 'Este vinho é bom, mas beba com moderação.' },
      explanation: {
        lead: 'Vale para vinho, sol e conselhos do barão.',
        blocks: [
          block('Também para', 'Tudo que é bom.', [
            ['sans **modération** !', 'à vontade!'],
          ]),
        ],
      },
    }),
    p('Avoir un verre dans le nez', {
      definition: 'avoir un peu trop bu',
      definitionPt: 'A gravata foi parar na testa. Ele acha elegante.',
      translationPt: 'estar alto, estar de pileque', english: 'To have had one too many', topics: ['health'],
      example: { text: 'Il embrasse le tire-bouchon, il doit avoir un verre dans le ____.', answer: 'nez', wrong: ['né', 'net', 'naît'], pt: 'Ele está beijando o saca-rolhas, deve estar de pileque.' },
      explanation: {
        lead: 'No nariz, porque é onde aparece: vermelho.',
        blocks: [
          block('Falando nele', 'Teste antigo.', [
            ['il a le **nez** rouge', 'ele está com o nariz vermelho'],
          ]),
        ],
      },
    }),
    p('Quand le vin est tiré, il faut le boire', {
      definition: "une fois l'action commencée, il faut aller jusqu'au bout",
      definitionPt: 'Você assinou. Agora não tem choro.',
      translationPt: 'ajoelhou, tem que rezar', english: "You've made your bed, now lie in it", topics: ['actions'],
      example: { text: 'Tu as dit oui, mon ami : quand le vin est ____, il faut le boire.', answer: 'tiré', wrong: ['tirer', 'titré', 'triste'], pt: 'Você disse sim, meu amigo: ajoelhou, tem que rezar.' },
      explanation: {
        lead: 'Tirado do barril, não volta mais. O nosso ditado reza; o deles bebe.',
        blocks: [
          block('Do barril', 'A torneirinha.', [
            ['**tirer** le vin du fût', 'tirar o vinho do barril'],
          ]),
        ],
      },
    }),
    p("Avoir la gueule de l'emploi", {
      definition: 'avoir exactement la tête de son métier (familier)',
      definitionPt: 'Bigode, lenço, nariz vermelho: só pode ser provador.',
      translationPt: 'ter cara do que faz', english: 'To look the part', topics: ['work', 'descriptions'],
      example: { text: "Regarde ce baron, il doit avoir la gueule de l'____ !", answer: 'emploi', wrong: ['emplois', 'employé', 'envoi'], pt: 'Olhe esse barão, ele deve ter cara do que faz!' },
      explanation: {
        lead: "**La gueule** de novo. Mais educado: **avoir la tête de l'emploi**.",
        blocks: [
          block('O emprego', 'O de verdade.', [
            ['chercher un **emploi**', 'procurar emprego'],
          ]),
        ],
      },
    }),
    p('Être bourré comme un coing', {
      definition: 'être complètement ivre (familier)',
      definitionPt: 'Ele pediu a lua em casamento. Ela não respondeu.',
      translationPt: 'estar bêbado como um gambá', english: 'To be drunk as a skunk', topics: ['health'],
      example: { text: 'Il danse avec un parapluie, il doit être bourré comme un ____.', answer: 'coing', wrong: ['coin', 'coings', 'soin'], pt: 'Ele está dançando com um guarda-chuva, deve estar bêbado como um gambá.' },
      explanation: {
        lead: '**Le coing** é o marmelo, "cuẽ". Por que ele? Nem os franceses sabem.',
        blocks: [
          block('Mesmo som', 'Marmelo e esquina.', [
            ['le **café** du coin', 'o café da esquina'],
          ]),
        ],
      },
    }),
    p('Boire comme un trou', {
      definition: "boire énormément d'alcool",
      definitionPt: 'Garrafa um. Garrafa dois. Onde ele guarda isso?',
      translationPt: 'beber feito uma esponja', english: 'To drink like a fish', topics: ['food', 'health'],
      example: { text: 'Le baron recrache : il refuse de boire comme un ____.', answer: 'trou', wrong: ['tour', 'trous', 'roue'], pt: 'O barão cospe: ele se recusa a beber feito uma esponja.' },
      explanation: {
        lead: 'Um buraco nunca enche. A esponja, pelo menos, tem limite.',
        blocks: [
          block('Outra comida', 'Agora com fome.', [
            ['manger comme **quatre**', 'comer por quatro'],
          ]),
        ],
      },
    }),
    p('In vino veritas', {
      definition: 'celui qui a bu dit la vérité (phrase latine)',
      definitionPt: 'Terceira taça. Ele enfim conta quem comeu o bolo.',
      translationPt: 'no vinho está a verdade', english: 'There is truth in wine', topics: ['communication'],
      example: { text: 'Il a tout avoué après le dessert : in vino ____ !', answer: 'veritas', wrong: ['vérités', 'variétés', 'vérité'], pt: 'Ele confessou tudo depois da sobremesa: no vinho está a verdade!' },
      explanation: {
        lead: 'Latim puro, dito com dedo levantado. Barões adoram.',
        blocks: [
          block('A verdade', 'Em francês.', [
            ['la **vérité** sort de la bouche des enfants', 'a verdade sai da boca das crianças'],
          ]),
        ],
      },
    }),
    p('Avoir de la bouteille', {
      definition: "avoir de l'expérience, ne plus être jeune",
      definitionPt: 'Quarenta safras, três crises, nenhum susto.',
      translationPt: 'ter estrada, ter experiência', english: 'To be seasoned', topics: ['people', 'time'],
      example: { text: 'Pour ce métier, il faut avoir de la ____.', answer: 'bouteille', wrong: ['bouteilles', 'boutique', 'abeille'], pt: 'Para esta profissão, é preciso ter estrada.' },
      explanation: {
        lead: 'Como o vinho: melhora com o tempo. **Prendre de la bouteille** é envelhecer.',
        blocks: [
          block('Envelhecer', 'Com charme.', [
            ['**prendre** de la bouteille', 'ganhar anos de estrada'],
          ]),
        ],
      },
    }),
    p('Faire la tournée des grands ducs', {
      definition: 'faire la fête dans les endroits chers',
      definitionPt: 'Três restaurantes, dois cabarés, um nascer do sol.',
      translationPt: 'cair na noite em grande estilo', english: 'To paint the town red', topics: ['people', 'hobbies'],
      example: { text: 'Pour ses soixante ans, il veut faire la tournée des grands ____.', answer: 'ducs', wrong: ['duc', 'sucs', 'durs'], pt: 'Para os seus sessenta anos, ele quer cair na noite em grande estilo.' },
      explanation: {
        lead: 'Os grão-duques russos torravam fortunas nas noites de Paris.',
        blocks: [
          block('A rodada', 'No bar.', [
            ["c'est ma **tournée** !", 'esta rodada é minha!'],
          ]),
        ],
      },
    }),
    p("Tenir l'alcool", {
      definition: 'pouvoir boire sans être ivre',
      definitionPt: 'Quarto copo, e ela ainda enfia linha na agulha.',
      translationPt: 'ser forte para bebida', english: "To hold one's drink", topics: ['health'],
      example: { text: "Un verre et il chante : il est loin de tenir l'____.", answer: 'alcool', wrong: ['accueil', 'alcools', 'école'], pt: 'Uma taça e ele canta: está longe de ser forte para bebida.' },
      explanation: {
        lead: 'Verbo coringa: **tenir** o álcool, a promessa, o público.',
        blocks: [
          block('A promessa', 'Mais importante.', [
            ['**tenir** sa promesse', 'cumprir a promessa'],
          ]),
        ],
      },
    }),
    p('Trinquer à', {
      definition: "faire se toucher les verres en l'honneur de quelque chose",
      definitionPt: '"À saúde! À amizade! Ao ônibus!"',
      translationPt: 'brindar a', english: 'To toast to', topics: ['greetings', 'food'],
      example: { text: 'On va ____ à ton voyage !', answer: 'trinquer', wrong: ['tricher', 'trancher', 'tromper'], pt: 'Vamos brindar à sua viagem!' },
      explanation: {
        lead: 'Olhe nos olhos! Senão, dizem, são sete anos de azar no amor.',
        blocks: [
          block('Diga', 'E olhe nos olhos.', [
            ['**tchin**-tchin !', 'tim-tim!'],
          ]),
        ],
      },
    }),
    p('Payer les pots cassés', {
      definition: 'subir les conséquences des erreurs des autres',
      definitionPt: 'Eles fizeram a festa. Você ficou para limpar.',
      translationPt: 'pagar o pato', english: 'To carry the can', topics: ['money'],
      example: { text: 'Ils font la fête, et moi je vais payer les pots ____.', answer: 'cassés', wrong: ['cassé', 'chassés', 'classés'], pt: 'Eles fazem a festa, e eu vou pagar o pato.' },
      explanation: {
        lead: 'Vasos quebrados ou pato: alguém sempre paga. E é sempre o mesmo.',
        blocks: [
          block('Quebrou?', 'Placa da loja.', [
            ['qui **casse** paye', 'quem quebra paga'],
          ]),
        ],
      },
    }),
    p('Long en bouche', {
      definition: 'dont le goût reste longtemps, pour un vin',
      definitionPt: 'Ele engoliu há um minuto e ainda sorri.',
      translationPt: 'persistente, de final longo', english: 'With a long finish', topics: ['food', 'descriptions'],
      example: { text: 'Un baron doit dire « long en ____ » trois fois par jour.', answer: 'bouche', wrong: ['bouches', 'mouche', 'touche'], pt: 'Um barão tem de dizer "final longo" três vezes por dia.' },
      explanation: {
        lead: 'Os segundos contam em **caudalies**: uma caudalie, um segundo de sabor!',
        blocks: [
          block('O segundo', 'Impressione o sommelier.', [
            ['dix **caudalies** !', 'dez segundos de sabor!'],
          ]),
        ],
      },
    }),
    p('Garder une bonne bouteille pour la fin', {
      definition: 'réserver le meilleur pour le dernier moment',
      definitionPt: 'A última da noite estava escondida atrás do armário.',
      translationPt: 'deixar o melhor para o final', english: 'To save the best for last', topics: ['time'],
      example: { text: 'Le baron aime garder une bonne ____ pour la fin.', answer: 'bouteille', wrong: ['corbeille', 'bouteilles', 'boutique'], pt: 'O barão gosta de deixar o melhor para o final.' },
      explanation: {
        lead: 'Também se diz **garder le meilleur pour la fin**. É o que Paris está fazendo...',
        blocks: [
          block('Sem vinho', 'Vale para tudo.', [
            ['le **meilleur** pour la fin', 'o melhor para o final'],
          ]),
        ],
      },
    }),
    p('Boire du petit-lait', {
      definition: 'écouter des compliments avec beaucoup de plaisir',
      definitionPt: '"O melhor nariz da França!" Ele fecha os olhos.',
      translationPt: 'derreter-se com elogios', english: 'To lap up compliments', topics: ['feelings'],
      example: { text: 'Dis-lui que son nez est parfait, il va boire du petit-____.', answer: 'lait', wrong: ['laid', 'lit', 'fait'], pt: 'Diga que o nariz dele é perfeito, ele vai se derreter.' },
      explanation: {
        lead: '**Le petit-lait** é o soro do queijo, docinho e fácil de engolir.',
        blocks: [
          block('Flatterie', 'Ele cospe o vinho e engole o elogio.', [
            ['des **compliments** en bouteille', 'elogios engarrafados'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('bordeaux-chai', 'La visite du chai', {
      cefr: 'B2',
      summaryPt: 'Na adega: quarenta barricas, um balde e um erro de português',
      topics: ['food', 'hobbies'],
      dialogue: {
        scene: "Une vigneronne te fait goûter trois vins. Tu n'y connais rien.",
        scenePt: 'Uma vinicultora oferece três vinhos para você provar. Você não entende nada.',
        partner: { name: 'Garance, vigneronne', icon: '🍇' },
        turns: [
          { speaker: 'them', text: "Alors, le premier. Qu'est-ce que vous sentez ?", pt: 'Então, o primeiro. O que o senhor sente?' },
          { speaker: 'you', text: 'Euh... du vin ?', pt: 'Hum... vinho?', wrong: ['Euh... de vin ?', 'Euh... le vin de ?', 'Euh... des vin ?'] },
          { speaker: 'them', text: "C'est un bon début ! Fermez les yeux. Encore.", pt: 'É um bom começo! Feche os olhos. De novo.' },
          { speaker: 'you', text: "Des notes ____, dit-il. Moi, je sens le vin. J'essaie, pourtant.", answer: 'fruitées', wrong: ['fruité', 'fruitée', 'fruit'], pt: 'Notas frutadas, diz ele. Eu sinto cheiro de vinho. E olhe que estou tentando.' },
          { speaker: 'them', text: "Qui dit ça ? Le baron ? Il dit « fruité » même à l'eau.", pt: 'Quem diz isso? O barão? Ele diz "frutado" até para água.' },
          { speaker: 'you', text: 'Quel ____ ? Dis « merlot », ça passe toujours. Merlot ?', answer: 'cépage', wrong: ['cépages', 'centre', 'cendre'], pt: 'Que uva? Diga "merlot", sempre funciona. Merlot?' },
          { speaker: 'them', text: 'Exact ! Qui vous a appris ça ?', pt: 'Exato! Quem ensinou isso ao senhor?' },
          { speaker: 'you', text: 'Un secret. Trop de ____, ma langue est un tapis.', answer: 'tanin', wrong: ['tanins', 'tante', 'taxi'], pt: 'Um segredo. Tanino demais, a minha língua virou um tapete.' },
          { speaker: 'them', text: "Ha ha ! Buvez un peu d'eau. Le deuxième est plus doux.", pt: 'Ha, ha! Beba um pouco de água. O segundo é mais suave.' },
          { speaker: 'you', text: "Un vin trop ____ : on croque une table. C'est normal ?", answer: 'boisé', wrong: ['boisée', 'boisés', 'boîte'], pt: 'Um vinho amadeirado demais: parece que a gente morde uma mesa. É normal?' },
          { speaker: 'them', text: "Une table, voilà ! Mon mari l'adore, moi non.", pt: 'Uma mesa, isso! O meu marido adora, eu não.' },
          { speaker: 'you', text: "Où est-ce qu'on recrache ?", pt: 'Onde a gente cospe?', wrong: ['Où est-ce que on recrache ?', "Où est-ce qu'on recracher ?", "Où qu'est-ce on recrache ?"] },
          { speaker: 'them', text: 'Dans le seau. Pas dans la plante, elle a déjà trop bu.', pt: 'No balde. Não na planta, ela já bebeu demais.' },
          { speaker: 'you', text: 'Il faut ____, sinon on ne rentre pas. Et je conduis un bus !', answer: 'recracher', wrong: ['recrachent', 'recrache', 'recrachons'], pt: 'É preciso cuspir, senão ninguém volta para casa. E eu dirijo um ônibus!' },
          { speaker: 'them', text: 'Bravo. Alors, le troisième : du jus de raisin. Pour les conducteurs.', pt: 'Muito bem. Então, o terceiro: suco de uva. Para os motoristas.' },
          { speaker: 'you', text: "C'est le meilleur des trois !", pt: 'É o melhor dos três!', wrong: ["C'est le mieux des trois !", "C'est la meilleur des trois !", "C'est le meilleur de les trois !"] },
          { speaker: 'them', text: 'Vous conduisez un bus, donc vous avez raison.', pt: 'O senhor dirige um ônibus, então tem razão.' },
          { speaker: 'you', text: "Un ____ grand comme un mouchoir. C'est le vôtre, en face ?", answer: 'vignoble', wrong: ['vignobles', 'ville', 'viande'], pt: 'Um vinhedo do tamanho de um lenço. É o seu, ali em frente?' },
          { speaker: 'them', text: 'Oui, et ce jus vient de là. Ne le dites pas au baron. Il lui a donné une médaille.', pt: 'É, e este suco vem de lá. Não conte ao barão. Ele deu uma medalha para esse.' },
          { speaker: 'you', text: 'Une petite ____, pour la route... à pied. Au revoir, Garance !', answer: 'gorgée', wrong: ['gorgées', 'gorge', 'gourmet'], pt: 'Um golinho, para a estrada... a pé. Até logo, Garance!' },
          { speaker: 'them', text: "Bonne route ! Et n'oubliez pas : « fruité », l'air sérieux.", pt: 'Boa viagem! E não se esqueça: "frutado", com ar sério.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Le baron de Lagrappe pense que le prix fait le goût. Toi, tu en doutes.',
      scenePt: 'O Barão de Lagrappe acha que o preço faz o gosto. Você duvida disso.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Ce verre : neuf cents euros. Celui-là : quatre. Sentez la différence !', pt: 'Esta taça: novecentos euros. Aquela: quatro. Sinta a diferença!' },
        { speaker: 'you', text: 'Une différence ____ : trois cents euros. Dans mon portefeuille, surtout.', answer: 'subtile', wrong: ['subtil', 'subtils', 'suite'], pt: 'Uma diferença sutil: trezentos euros. Principalmente na minha carteira.' },
        { speaker: 'them', text: 'Le premier me rappelle la pluie de 1982. Le second, un parking.', pt: 'O primeiro me lembra a chuva de 1982. O segundo, um estacionamento.' },
        { speaker: 'you', text: 'Et si vous fermiez les yeux ?', pt: 'E se o senhor fechasse os olhos?', wrong: ['Et si vous fermeriez les yeux ?', 'Et si vous fermiez les œils ?', 'Et si vous fermez-vous les yeux ?'] },
        { speaker: 'them', text: "Les yeux fermés ? Le nez d'un Lagrappe ne craint rien. Voilà.", pt: 'De olhos fechados? O nariz de um Lagrappe não teme nada. Pronto.' },
        { speaker: 'you', text: 'Pour ce métier, il faut avoir de la ____.', answer: 'bouteille', wrong: ['bouteilles', 'boutique', 'abeille'], pt: 'Para esta profissão, é preciso ter estrada.' },
        { speaker: 'them', text: 'Quarante ans ! Hmm... Celui de gauche : grandiose. La pluie, les violettes !', pt: 'Quarenta anos! Hum... O da esquerda: grandioso. A chuva, as violetas!' },
        { speaker: 'you', text: "C'est celui à quatre euros, monsieur le baron.", pt: 'É o de quatro euros, senhor barão.', wrong: ["C'est celle à quatre euros, monsieur le baron.", "C'est celui de à quatre euros, monsieur le baron.", "C'est celui à quatre euro, monsieur le baron."] },
        { speaker: 'them', text: '... Le parking devait être très beau.', pt: '... O estacionamento devia ser muito bonito.' },
        { speaker: 'you', text: 'Un nom ____ sur une bouteille vide. Ça coûte cher !', answer: 'prestigieux', wrong: ['prestigieuse', 'prestigieuses', 'prestige'], pt: 'Um nome renomado numa garrafa vazia. Isso custa caro!' },
        { speaker: 'them', text: "Évidemment ! Et le bouchon, vous l'avez vu, le bouchon ?", pt: 'Evidentemente! E a rolha, o senhor viu a rolha?' },
        { speaker: 'you', text: 'Je préfère le verre à moitié plein.', pt: 'Prefiro o copo meio cheio.', wrong: ['Je préfère le verre à moitié pleine.', 'Je préfères le verre à moitié plein.', 'Je préfère la verre à moitié plein.'] },
        { speaker: 'them', text: "On paie aussi l'histoire, jeune homme. Et le château. Et ma cravate.", pt: 'Também se paga a história, meu jovem. E o castelo. E a minha gravata.' },
        { speaker: 'you', text: "Une ____ a souri : c'était du jus. Vous étiez là ?", answer: 'connaisseuse', wrong: ['connaisseur', 'connaissances', 'coulisses'], pt: 'Uma entendedora sorriu: era suco. O senhor estava lá?' },
        { speaker: 'them', text: 'Ma cousine. Elle se tait depuis, contre deux caisses.', pt: 'A minha prima. Está calada desde então, em troca de duas caixas.' },
        { speaker: 'you', text: 'Alors, le goût ne dépend pas du prix.', pt: 'Então o gosto não depende do preço.', wrong: ['Alors, le goût ne dépend pas de prix.', 'Alors, le goût ne dépends pas du prix.', 'Alors, la goût ne dépend pas du prix.'] },
        { speaker: 'them', text: 'Disons... pas toujours. Ne le répétez pas à la banque.', pt: 'Digamos... nem sempre. Não repita isso no banco.' },
        { speaker: 'you', text: "Mettez un peu d'eau dans votre vin, baron.", pt: 'Ponha um pouco de água no seu vinho, barão.', wrong: ["Mettez un peu l'eau dans votre vin, baron.", "Mettre un peu d'eau dans votre vin, baron.", "Mettez une peu d'eau dans votre vin, baron."] },
        { speaker: 'them', text: "De l'eau ?! Sortez ! ... Non, revenez. C'est une image. Belle image.", pt: 'Água?! Saia! ... Não, volte. É uma imagem. Bela imagem.' },
        { speaker: 'you', text: 'Un verre de moins, quel ____ ! Pour vous aussi !', answer: 'bienfait', wrong: ['bienfaits', 'bien-être', 'enfant'], pt: 'Uma taça a menos, que benefício! Para o senhor também!' },
        { speaker: 'them', text: 'Un de moins, alors. Mais le meilleur. Celui du parking.', pt: 'Um a menos, então. Mas o melhor. O do estacionamento.' },
      ],
    },
    {
      scene: "Un jeune invité veut conduire après la dégustation. Le baron hésite ; toi, tu insistes pour l'en empêcher.",
      scenePt: 'Um jovem convidado quer dirigir depois da degustação. O barão hesita; você insiste em impedi-lo.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Il a bu quatre verres, mais il dit qu'il va très bien.", pt: 'Ele bebeu quatro taças, mas diz que está muito bem.' },
        { speaker: 'you', text: '____, il a salué sa propre ombre. Il ne conduit pas.', answer: 'Ivre', wrong: ['Ivres', 'Ivresse', 'Livre'], pt: 'Bêbado, ele cumprimentou a própria sombra. Ele não vai dirigir.' },
        { speaker: 'them', text: 'Sa propre ombre ! Très poli, au moins. Il cherche ses clés.', pt: 'A própria sombra! Muito educado, pelo menos. Está procurando as chaves.' },
        { speaker: 'you', text: 'Elles sont dans ma poche.', pt: 'Estão no meu bolso.', wrong: ['Ils sont dans ma poche.', 'Elles sont dans mon poche.', 'Elles sont en ma poche.'] },
        { speaker: 'them', text: "Oh, bien joué ! Il est furieux. Il dit qu'il habite à cinq minutes.", pt: 'Oh, boa jogada! Ele está furioso. Diz que mora a cinco minutos daqui.' },
        { speaker: 'you', text: 'Le baron recrache : il refuse de boire comme un ____.', answer: 'trou', wrong: ['tour', 'trous', 'roue'], pt: 'O barão cospe: ele se recusa a beber feito uma esponja.' },
        { speaker: 'them', text: "Moi, oui. Lui, non. Il répète : « Je suis sobre ! » Et il s'assoit à côté de la chaise.", pt: 'Eu, sim. Ele, não. Ele repete: "Estou sóbrio!". E se senta ao lado da cadeira.' },
        { speaker: 'you', text: "Je suis ____, c'est le sol qui bouge. Vous connaissez la chanson, baron ?", answer: 'sobre', wrong: ['sobres', 'sombre', 'source'], pt: 'Estou sóbrio, é o chão que se mexe. O senhor conhece essa história, barão?' },
        { speaker: 'them', text: 'Trop bien. Mon frère disait pareil. Un soir de 1979.', pt: 'Bem demais. O meu irmão dizia a mesma coisa. Uma noite, em 1979.' },
        { speaker: 'you', text: 'Je suis désolé. Alors, aidez-moi.', pt: 'Sinto muito. Então, me ajude.', wrong: ["Je suis désolé. Alors, m'aidez.", 'Je suis désolé. Alors, aidez-me.', "J'ai désolé. Alors, aidez-moi."] },
        { speaker: 'them', text: 'Vous avez raison. Jeune homme ! Les clés restent ici !', pt: 'Tem razão. Meu jovem! As chaves ficam aqui!' },
        { speaker: 'you', text: "Sa ____ lui permet de conduire tout le monde. Ce soir, c'est moi.", answer: 'sobriété', wrong: ['sobriétés', 'société', 'soirée'], pt: 'A sobriedade dele permite que leve todo mundo para casa. Hoje à noite, sou eu.' },
        { speaker: 'them', text: "Dans le bus jaune ? Il sourit ! Il demande s'il peut klaxonner.", pt: 'No ônibus amarelo? Ele sorriu! Está perguntando se pode buzinar.' },
        { speaker: 'you', text: "Une fois. Et il boit d'abord cette carafe d'eau.", pt: 'Uma vez. E primeiro ele bebe esta jarra de água.', wrong: ["Une fois. Et il bois d'abord cette carafe d'eau.", "Un fois. Et il boit d'abord cette carafe d'eau.", "Une fois. Et il boit d'abord ce carafe d'eau."] },
        { speaker: 'them', text: "De l'eau, chez moi... Bon. Pour la bonne cause.", pt: 'Água, na minha casa... Bom. Por uma boa causa.' },
        { speaker: 'you', text: 'Ce vin est bon, mais il faut le ____ avec modération.', answer: 'boire', wrong: ['bois', 'voir', 'bu'], pt: 'Este vinho é bom, mas beba com moderação.' },
        { speaker: 'them', text: "Je vais l'écrire à l'entrée. En lettres d'or.", pt: 'Vou escrever isso na entrada. Em letras de ouro.' },
        { speaker: 'you', text: 'Une ____ nationale, le premier janvier. Il aura la sienne demain.', answer: 'gueule de bois', wrong: ['gueules de bois', 'guirlande', 'guerre'], pt: 'Uma ressaca nacional, no dia primeiro de janeiro. Ele vai ter a dele amanhã.' },
        { speaker: 'them', text: "À l'arrière du bus, il chante déjà. Il chante mal.", pt: 'No fundo do ônibus, ele já está cantando. Canta mal.' },
        { speaker: 'you', text: "L'____ rend tout le monde chanteur. Bonne nuit, baron.", answer: 'ivresse', wrong: ['ivresses', 'adresse', 'averse'], pt: 'A embriaguez torna todo mundo cantor. Boa noite, barão.' },
        { speaker: 'them', text: 'Je lui apporterai ses clés. Et une aspirine, millésime de ce matin.', pt: 'Vou levar as chaves para ele. E uma aspirina, safra desta manhã.' },
      ],
    },
  ],
}
