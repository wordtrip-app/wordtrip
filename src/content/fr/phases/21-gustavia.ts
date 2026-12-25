import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 21: Gustavia. The harbour of the yachts: jewels and fashion, paying and bargaining, good
// service and complaints.

const s = frenchSense('A2')

export const phase21: Phase = {
  id: 'fr:a2:09',
  number: 21,
  cefr: 'A2',
  city: 'Gustavia',
  region: 'São Bartolomeu',
  arrival: 'Iates do tamanho de prédios, vitrines sem preço e um café que custa um almoço. Em Gustavia você aprende a olhar, elogiar, reclamar e, se der, negociar em francês.',
  senses: [
    s('dépenser', 'verb', {
      definition: 'utiliser son argent',
      definitionPt: 'usar o seu dinheiro',
      translationPt: 'gastar', english: 'to spend', topics: ['money', 'actions'],
      antonym: ['économiser', 'economizar'],
      examples: [
        x("J'ai trop ____ ce mois-ci.", 'dépensé', 'Eu gastei demais este mês.', 'pc'),
        x('Ils ____ sans compter.', 'dépensent', 'Eles gastam sem fazer conta.'),
        x('On ____ beaucoup en vacances.', 'dépense', 'A gente gasta muito nas férias.'),
      ],
      explanation: {
        lead: '**Dépenser** é "gastar". Lembre da nossa "despesa": o "des-" virou **"dé-"**.',
        blocks: [
          block('A despesa', 'O substantivo.', [
            ['une **dépense**', 'uma despesa, um gasto'],
          ]),
          block('Gastar energia', 'Com "se", é mexer o corpo.', [
            ['se **dépenser**', 'gastar energia'],
          ]),
        ],
      },
    }),
    s('louer', 'verb', {
      definition: 'payer pour utiliser une maison ou une voiture un moment',
      definitionPt: 'pagar para usar uma casa ou um carro por um tempo',
      translationPt: 'alugar', english: 'to rent', topics: ['money', 'home'],
      antonym: ['acheter', 'comprar'],
      examples: [
        x('On a ____ un bateau.', 'loué', 'A gente alugou um barco.', 'pc'),
        x('Je ____ un studio près du port.', 'loue', 'Eu alugo uma quitinete perto do porto.'),
        x('Ils ____ leur maison en été.', 'louent', 'Eles alugam a casa no verão.'),
      ],
      explanation: {
        lead: '**Louer** é "alugar", tanto para quem paga quanto para quem recebe.',
        blocks: [
          block('Aluga-se', 'A placa na janela.', [
            ['à **louer**', 'aluga-se'],
            ['à **vendre**', 'vende-se'],
          ]),
        ],
      },
    }),
    s('emporter', 'verb', {
      definition: 'prendre une chose avec soi en partant',
      definitionPt: 'pegar uma coisa consigo ao sair',
      translationPt: 'levar (algo)', english: 'to take away', topics: ['actions'],
      antonym: ['apporter', 'trazer'],
      examples: [
        x('Sur place ou à ____ ?', 'emporter', 'Para comer aqui ou para viagem?', 'inf'),
        x('____ un pull, il fait froid.', 'Emporte', 'Leve um suéter, está frio.', 'i'),
        x('Le vent a ____ mon chapeau.', 'emporté', 'O vento levou o meu chapéu.', 'pc'),
      ],
      explanation: {
        lead: '**Emporter** é "levar" uma coisa embora. Uma pessoa você **emmène**.',
        blocks: [
          block('Para viagem', 'A pergunta do balcão.', [
            ['sur **place**', 'para comer aqui'],
            ['à **emporter**', 'para viagem', 'a ɑ̃pɔʁte'],
          ]),
        ],
      },
    }),
    s('réparer', 'verb', {
      definition: 'remettre en bon état',
      definitionPt: 'pôr de novo em bom estado',
      translationPt: 'consertar', english: 'to repair', topics: ['actions'],
      antonym: ['casser', 'quebrar'],
      examples: [
        x('Il ____ les montres anciennes.', 'répare', 'Ele conserta relógios antigos.'),
        x('Tu peux ____ ma chaussure ?', 'réparer', 'Você pode consertar o meu sapato?', 'inf'),
        x('Le moteur est ____.', 'réparé', 'O motor está consertado.'),
      ],
      explanation: {
        lead: 'Falso amigo: **réparer** é "consertar". "Reparar" em algo é **remarquer**.',
        blocks: [
          block('Consertar ou notar?', 'O português usa "reparar" para os dois.', [
            ['je **répare** ta montre', 'eu conserto o seu relógio'],
            ['je **remarque** ta montre', 'eu reparo no seu relógio'],
          ]),
        ],
      },
    }),
    s('valoir', 'verb', {
      definition: 'avoir un prix ou une qualité',
      definitionPt: 'ter um preço ou uma qualidade',
      translationPt: 'valer', english: 'to be worth', topics: ['money'],
      examples: [
        x('Ce tableau ____ une fortune.', 'vaut', 'Este quadro vale uma fortuna.'),
        x("Ça ____ la peine d'essayer.", 'vaut', 'Vale a pena tentar.'),
        x('Ces pierres ne ____ rien.', 'valent', 'Estas pedras não valem nada.'),
      ],
      explanation: {
        lead: '**Valoir** é "valer". Quase só se usa **vaut** e **valent**.',
        blocks: [
          block('É melhor', 'Uma expressão muito comum, com "mieux".', [
            ['il **vaut** mieux partir', 'é melhor ir embora'],
          ]),
        ],
      },
    }),
    s('échanger', 'verb', {
      definition: 'donner une chose et en recevoir une autre',
      definitionPt: 'dar uma coisa e receber outra',
      translationPt: 'trocar', english: 'to exchange', topics: ['money', 'actions'],
      examples: [
        x('Je voudrais ____ cette jupe.', 'échanger', 'Eu gostaria de trocar esta saia.', 'inf'),
        x('On a ____ nos numéros.', 'échangé', 'A gente trocou telefones.', 'pc'),
        x('Nous ____ des timbres.', 'échangeons', 'Nós trocamos selos.'),
      ],
      explanation: {
        lead: '**Échanger** é "trocar" uma coisa por outra. Trocar de roupa é **changer**.',
        blocks: [
          block('Trocar o quê?', 'Uma troca tem dois lados.', [
            ["j'**échange** ma jupe", 'eu troco a minha saia (na loja)'],
            ['je **change** de jupe', 'eu troco de saia'],
          ]),
        ],
      },
    }),
    s('profiter', 'verb', {
      definition: "tirer du plaisir ou un avantage d'une chose",
      definitionPt: 'tirar prazer ou vantagem de uma coisa',
      translationPt: 'aproveitar', english: 'to enjoy, to take advantage', topics: ['actions'],
      examples: [
        x('____ bien de tes vacances !', 'Profite', 'Aproveite bem as férias!', 'i'),
        x('Ils ____ des soldes.', 'profitent', 'Eles aproveitam a liquidação.'),
        x('On a ____ du soleil.', 'profité', 'A gente aproveitou o sol.', 'pc'),
      ],
      explanation: {
        lead: '**Profiter** é "aproveitar". Sempre com **"de"**.',
        blocks: [
          block('Aproveite!', 'O que se deseja a quem viaja.', [
            ['**profite** bien !', 'aproveite bastante!'],
          ]),
        ],
      },
    }),
    s('livrer', 'verb', {
      definition: "apporter à la maison ce qu'on a acheté",
      definitionPt: 'levar até a casa o que se comprou',
      translationPt: 'entregar', english: 'to deliver', topics: ['money', 'work'],
      examples: [
        x('On vous ____ demain matin.', 'livre', 'Entregamos para o senhor amanhã de manhã.'),
        x('La pizza est déjà ____.', 'livrée', 'A pizza já foi entregue.'),
        x("Ils ____ dans toute l'île.", 'livrent', 'Eles entregam na ilha toda.'),
      ],
      explanation: {
        lead: '**Livrer** é "entregar" em casa. Livro é **livre**; livre é **libre**.',
        blocks: [
          block('Três parecidos', 'Um verbo, um nome, um adjetivo.', [
            ['je **livre** le colis', 'eu entrego o pacote'],
            ['un **livre**', 'um livro'],
            ['**libre**', 'livre'],
          ]),
          block('Entrega', 'A palavra do aplicativo.', [
            ['la **livraison**', 'a entrega'],
          ]),
        ],
      },
    }),
    s('se plaindre', 'verb', {
      definition: "dire qu'on n'est pas content",
      definitionPt: 'dizer que não se está contente',
      translationPt: 'reclamar, queixar-se', english: 'to complain', topics: ['communication'],
      examples: [
        x('Il se ____ toujours du prix.', 'plaint', 'Ele sempre reclama do preço.'),
        x('Les clients se sont ____.', 'plaints', 'Os clientes reclamaram.', 'pc'),
        x('Arrête de te ____ !', 'plaindre', 'Pare de reclamar!', 'inf'),
      ],
      explanation: {
        lead: '**Se plaindre** é "reclamar". Sem o "se", é "ter pena de".',
        blocks: [
          block('Reclamar de: de', 'O motivo vem com **"de"**.', [
            ['elle **se plaint du** bruit', 'ela reclama do barulho'],
            ['je te **plains**', 'tenho pena de você'],
          ]),
        ],
      },
    }),
    s('obtenir', 'verb', {
      definition: "recevoir ce qu'on a demandé",
      definitionPt: 'receber o que se pediu',
      translationPt: 'conseguir, obter', english: 'to get, to obtain', topics: ['actions'],
      examples: [
        x("J'ai ____ une réduction !", 'obtenu', 'Consegui um desconto!', 'pc'),
        x("Il ____ toujours ce qu'il veut.", 'obtient', 'Ele sempre consegue o que quer.'),
        x('Comment ____ un visa ?', 'obtenir', 'Como conseguir um visto?', 'inf'),
      ],
      explanation: {
        lead: '**Obtenir** é "obter", "conseguir" uma coisa. Muda igual a tenir.',
        blocks: [
          block('Conseguir: a coisa ou a ação?', 'O português usa um verbo para os dois.', [
            ["j'**obtiens** un prix", 'eu consigo um preço'],
            ['je **réussis** à entrer', 'eu consigo entrar'],
          ]),
        ],
      },
    }),
    s('essuyer', 'verb', {
      definition: 'rendre sec ou propre avec un tissu',
      definitionPt: 'deixar seco ou limpo com um pano',
      translationPt: 'enxugar, limpar', english: 'to wipe', topics: ['actions', 'home'],
      examples: [
        x('Il ____ les verres.', 'essuie', 'Ele enxuga os copos.'),
        x('____-vous les pieds.', 'Essuyez', 'Limpem os pés.', 'i'),
        x('Elle a ____ ses larmes.', 'essuyé', 'Ela enxugou as lágrimas.', 'pc'),
      ],
      explanation: {
        lead: '**Essuyer** é "enxugar". O "y" vira "i": j\'essuie, nous essuyons.',
        blocks: [
          block('Peças que enxugam', 'O verbo se junta ao nome.', [
            ["l'**essuie**-glace", 'o limpador de para-brisa'],
            ["l'**essuie**-tout", 'o papel-toalha', 'lesɥitu'],
          ]),
        ],
      },
    }),
    s('traiter', 'verb', {
      definition: "agir d'une certaine façon avec quelqu'un ; aussi, s'occuper d'un problème",
      definitionPt: 'agir de certa forma com alguém; também, ocupar-se de um problema',
      translationPt: 'tratar', english: 'to treat; to deal with', topics: ['actions'],
      examples: [
        x('Ici, on ____ bien les clients.', 'traite', 'Aqui, os clientes são bem tratados.'),
        x("Il m'a ____ comme un ami.", 'traité', 'Ele me tratou como um amigo.', 'pc'),
        x('Nous ____ votre demande.', 'traitons', 'Estamos tratando do seu pedido.'),
      ],
      explanation: {
        lead: '**Traiter** é "tratar". Tratar um doente, no dia a dia, é **soigner**.',
        blocks: [
          block('Xingar', 'Com **"de"**, é chamar de um nome feio.', [
            ["il m'a **traité de** menteur", 'ele me chamou de mentiroso'],
          ]),
        ],
      },
    }),
    s('assurer', 'verb', {
      definition: "dire qu'une chose est sûre ; aussi, protéger par un contrat",
      definitionPt: 'dizer que uma coisa é certa; também, proteger por contrato',
      translationPt: 'garantir; pôr no seguro', english: 'to assure; to insure', topics: ['communication', 'money'],
      examples: [
        x("Je vous ____, c'est de l'or.", 'assure', 'Eu lhe garanto, é ouro.'),
        x('Le yacht est ____.', 'assuré', 'O iate tem seguro.'),
        x("Il m'a ____ que c'était vrai.", 'assuré', 'Ele me garantiu que era verdade.', 'pc'),
      ],
      explanation: {
        lead: '**Assurer** é "garantir" e "pôr no seguro". O "ss" segura o som de "s".',
        blocks: [
          block('Arrasou!', 'Na gíria, é mandar bem.', [
            ['tu **assures** !', 'você arrasa!'],
          ]),
          block('A apólice', 'O contrato.', [
            ['une **assurance**', 'um seguro'],
          ]),
        ],
      },
    }),
    s('ceci', 'pronoun', {
      definition: "cette chose, qu'on montre ou qu'on va dire",
      definitionPt: 'esta coisa, que se mostra ou que se vai dizer',
      translationPt: 'isto', english: 'this', topics: ['descriptions'],
      antonym: ['cela', 'isso'],
      examples: [
        x('Lisez ____ avant de partir.', 'ceci', 'Leiam isto antes de sair.', 'i', { wrong: ['personne', 'qui', 'dont'] }),
        x("____ n'est pas un jouet.", 'Ceci', 'Isto não é um brinquedo.', 'p', { wrong: ['Personne', 'Dont', 'Quand'] }),
        x("Prends ____, c'est pour toi.", 'ceci', 'Pegue isto, é para você.', 'i', { wrong: ['personne', 'qui', 'dont'] }),
      ],
      explanation: {
        lead: '**Ceci** é "isto", mais escrito. Na conversa, quase tudo é **ça**.',
        blocks: [
          block('Isto, isso', 'Do escrito ao falado.', [
            ['**ceci**', 'isto'],
            ['**cela**', 'isso (escrito)'],
            ['**ça**', 'isso (falado)'],
          ]),
          block("Ceci n'est pas une pipe", 'O quadro famoso de Magritte começa assim.', [
            ["**ceci** n'est pas une pipe", 'isto não é um cachimbo', 'səsi nɛ pa yn pip'],
          ]),
        ],
      },
    }),
    s('luxe', 'noun', {
      definition: 'ce qui est très cher et pas nécessaire',
      definitionPt: 'o que é muito caro e não necessário',
      translationPt: 'luxo', english: 'luxury', gender: 'm', topics: ['money'],
      examples: [
        x("C'est un hôtel de ____.", 'luxe', 'É um hotel de luxo.'),
        x('Dormir tard, quel ____ !', 'luxe', 'Dormir até tarde, que luxo!'),
        x('Ils vivaient dans le ____.', 'luxe', 'Eles viviam no luxo.', 'im'),
      ],
      explanation: {
        lead: '**Luxe** é "luxo". O **"x"** soa "ks": "lüks".',
        blocks: [
          block('Luxuoso', 'O adjetivo.', [
            ['**luxueux**', 'luxuoso'],
          ]),
        ],
      },
    }),
    s('bijou', 'noun', {
      definition: "bel objet qu'on porte au cou ou au doigt",
      definitionPt: 'objeto bonito que se usa no pescoço ou no dedo',
      translationPt: 'joia', english: 'jewel', gender: 'm', topics: ['clothes'],
      examples: [
        x('Ce ____ était à ma grand-mère.', 'bijou', 'Esta joia era da minha avó.', 'im'),
        x('La boutique vend des ____ anciens.', 'bijoux', 'A loja vende joias antigas.'),
        x('Elle ne porte jamais de ____.', 'bijoux', 'Ela nunca usa joias.'),
      ],
      explanation: {
        lead: '**Bijou** é "joia". Lembre de "bijuteria": é a parente barata.',
        blocks: [
          block('Um plural raro', 'Sete palavras em "-ou" ganham "x".', [
            ['des bij**oux**', 'joias'],
            ['des gen**oux**', 'joelhos'],
          ]),
        ],
      },
    }),
    s('bague', 'noun', {
      definition: "petit cercle qu'on porte au doigt",
      definitionPt: 'pequeno círculo que se usa no dedo',
      translationPt: 'anel', english: 'ring', gender: 'f', topics: ['clothes'],
      examples: [
        x('Il lui a offert une ____.', 'bague', 'Ele deu um anel para ela.', 'pc'),
        x('Cette ____ est trop petite.', 'bague', 'Este anel é pequeno demais.'),
        x('Elle a trois ____ à la main gauche.', 'bagues', 'Ela tem três anéis na mão esquerda.'),
      ],
      explanation: {
        lead: '**Bague** é "anel". O "u" só segura o "g" duro.',
        blocks: [
          block('Aliança', 'A do casamento tem outro nome.', [
            ['une **alliance**', 'uma aliança'],
          ]),
        ],
      },
    }),
    s('collier', 'noun', {
      definition: 'bijou pour le cou',
      definitionPt: 'joia para o pescoço',
      translationPt: 'colar; coleira', english: 'necklace', gender: 'm', topics: ['clothes'],
      examples: [
        x('Ce ____ de perles est faux.', 'collier', 'Este colar de pérolas é falso.'),
        x('Le ____ du chien est rouge.', 'collier', 'A coleira do cachorro é vermelha.'),
        x('Elle fabrique des ____.', 'colliers', 'Ela faz colares.'),
      ],
      explanation: {
        lead: '**Collier** é "colar" e também "coleira". Vem de **cou** (pescoço).',
        blocks: [
          block('Os três lugares', 'Pescoço, pulso, orelha.', [
            ['un **collier**', 'um colar'],
            ['un **bracelet**', 'uma pulseira'],
            ["des boucles d'**oreilles**", 'brincos'],
          ]),
        ],
      },
    }),
    s('or', 'noun', {
      definition: 'métal jaune très cher',
      definitionPt: 'metal amarelo muito caro',
      translationPt: 'ouro', english: 'gold', gender: 'm', topics: ['money'],
      examples: [
        x("C'est de l'____ ou du plastique ?", 'or', 'É ouro ou plástico?'),
        x('Sa montre est en ____.', 'or', 'O relógio dele é de ouro.'),
        x("Elle a un cœur d'____.", 'or', 'Ela tem um coração de ouro.'),
      ],
      explanation: {
        lead: '**Or** é "ouro". É curto e o "r" se ouve.',
        blocks: [
          block('Medalhas', "O metal vem com en ou d'.", [
            ["la médaille d'**or**", 'a medalha de ouro'],
            ['en **argent**', 'de prata', 'ɑ̃n‿aʁʒɑ̃'],
          ]),
        ],
      },
    }),
    s('diamant', 'noun', {
      definition: 'pierre précieuse très dure et transparente',
      definitionPt: 'pedra preciosa muito dura e transparente',
      translationPt: 'diamante', english: 'diamond', gender: 'm', topics: ['money'],
      examples: [
        x('Le ____ coupe le verre.', 'diamant', 'O diamante corta o vidro.'),
        x('Un voleur a pris les ____.', 'diamants', 'Um ladrão levou os diamantes.', 'pc'),
        x('Ce ____ est minuscule !', 'diamant', 'Este diamante é minúsculo!'),
      ],
      explanation: {
        lead: '**Diamant** é "diamante". O "t" final é mudo.',
        blocks: [
          block('Pedras', 'As cores do cofre.', [
            ['un **rubis**', 'um rubi'],
            ['une **émeraude**', 'uma esmeralda'],
          ]),
        ],
      },
    }),
    s('montre', 'noun', {
      definition: "petit objet au bras qui donne l'heure",
      definitionPt: 'pequeno objeto no braço que dá as horas',
      translationPt: 'relógio (de pulso)', english: 'watch', gender: 'f', topics: ['clothes', 'time'],
      examples: [
        x('Ma ____ est arrêtée.', 'montre', 'Meu relógio está parado.'),
        x('Il a perdu sa ____ en nageant.', 'montre', 'Ele perdeu o relógio nadando.', 'pc'),
        x("Ces ____ coûtent plus qu'une voiture.", 'montres', 'Estes relógios custam mais que um carro.'),
      ],
      explanation: {
        lead: '**Montre** é o relógio que "mostra" a hora. O da parede é **horloge**.',
        blocks: [
          block('Pulso, parede, cabeceira', 'Três relógios, três nomes.', [
            ['une **montre**', 'um relógio de pulso'],
            ['une **horloge**', 'um relógio de parede', 'yn ɔʁlɔʒ'],
            ['un **réveil**', 'um despertador'],
          ]),
        ],
      },
    }),
    s('mode', 'noun', {
      definition: "façon de s'habiller d'une époque",
      definitionPt: 'modo de se vestir de uma época',
      translationPt: 'moda', english: 'fashion', gender: 'f', topics: ['clothes'],
      examples: [
        x('Cette couleur est à la ____.', 'mode', 'Esta cor está na moda.'),
        x('La ____ change chaque saison.', 'mode', 'A moda muda a cada estação.'),
        x('Elle travaille dans la ____.', 'mode', 'Ela trabalha com moda.'),
      ],
      explanation: {
        lead: '**La mode** é "a moda". **Le mode**, masculino, é "o modo".',
        blocks: [
          block('O artigo decide', 'Um veste; o outro configura.', [
            ['**la** mode', 'a moda'],
            ['**le** mode avion', 'o modo avião', 'lə mɔd avjɔ̃'],
          ]),
        ],
      },
    }),
    s('costume', 'noun', {
      definition: "veste et pantalon d'homme ; aussi, vêtement pour se déguiser",
      definitionPt: 'paletó e calça de homem; também, roupa para se fantasiar',
      translationPt: 'terno; fantasia', english: 'suit; costume', gender: 'm', topics: ['clothes'],
      examples: [
        x('Il porte un ____ gris.', 'costume', 'Ele usa um terno cinza.'),
        x('Il lui faut un ____ pour le mariage.', 'costume', 'Ele precisa de um terno para o casamento.'),
        x('Les ____ du spectacle sont prêts.', 'costumes', 'As fantasias do espetáculo estão prontas.'),
      ],
      explanation: {
        lead: 'Falso amigo: **costume** é "terno". Um costume é **une habitude**.',
        blocks: [
          block('Terno ou hábito?', 'O português engana.', [
            ['un **costume**', 'um terno'],
            ['une **habitude**', 'um costume'],
          ]),
        ],
      },
    }),
    s('manteau', 'noun', {
      definition: "vêtement chaud pour l'hiver",
      definitionPt: 'roupa quente para o inverno',
      translationPt: 'casaco, sobretudo', english: 'coat', gender: 'm', topics: ['clothes'],
      examples: [
        x('Pas besoin de ____ ici !', 'manteau', 'Não precisa de casaco aqui!'),
        x('Elle a oublié son ____ à Paris.', 'manteau', 'Ela esqueceu o casaco em Paris.', 'pc'),
        x('Les ____ sont au fond.', 'manteaux', 'Os casacos ficam no fundo.'),
      ],
      explanation: {
        lead: '**Manteau** é "casaco". Lembre de "manto". Plural com "x".',
        blocks: [
          block('Do leve ao pesado', 'O que se veste por cima.', [
            ['une **veste**', 'um paletó, uma jaqueta'],
            ['un **manteau**', 'um sobretudo'],
          ]),
        ],
      },
    }),
    s('jupe', 'noun', {
      definition: 'vêtement de femme, de la taille aux genoux par exemple',
      definitionPt: 'roupa de mulher, da cintura aos joelhos, por exemplo',
      translationPt: 'saia', english: 'skirt', gender: 'f', topics: ['clothes'],
      examples: [
        x('Cette ____ te va bien.', 'jupe', 'Esta saia fica bem em você.'),
        x('Elle a acheté deux ____ en solde.', 'jupes', 'Ela comprou duas saias em promoção.', 'pc'),
        x('Ma ____ est trop courte.', 'jupe', 'Minha saia é curta demais.'),
      ],
      explanation: {
        lead: '**Jupe** é "saia". Vestido é **robe**.',
        blocks: [
          block('Saia ou vestido?', 'Robe não é roupão.', [
            ['une **jupe**', 'uma saia'],
            ['une **robe**', 'um vestido'],
            ['un **peignoir**', 'um roupão'],
          ]),
        ],
      },
    }),
    s('veste', 'noun', {
      definition: "vêtement court avec des manches, qu'on met sur la chemise",
      definitionPt: 'roupa curta com mangas, que se põe sobre a camisa',
      translationPt: 'paletó, jaqueta', english: 'jacket', gender: 'f', topics: ['clothes'],
      examples: [
        x('Enlève ta ____, il fait chaud.', 'veste', 'Tire o paletó, está calor.', 'i'),
        x('Sa ____ en cuir est superbe.', 'veste', 'A jaqueta de couro dela é linda.'),
        x("Les ____ d'été sont légères.", 'vestes', 'Os paletós de verão são leves.'),
      ],
      explanation: {
        lead: '**Veste** é "paletó" ou "jaqueta". Não é "vestido" nem "veste" qualquer.',
        blocks: [
          block('Virar a casaca', 'A expressão é a mesma.', [
            ['retourner sa **veste**', 'virar a casaca'],
          ]),
        ],
      },
    }),
    s('ceinture', 'noun', {
      definition: 'bande de cuir autour de la taille ; aussi, sécurité en voiture',
      definitionPt: 'faixa de couro em volta da cintura; também, segurança no carro',
      translationPt: 'cinto', english: 'belt', gender: 'f', topics: ['clothes', 'transport'],
      examples: [
        x('Attachez vos ____ !', 'ceintures', 'Apertem os cintos!', 'i'),
        x('Il me faut une ____ noire.', 'ceinture', 'Eu preciso de um cinto preto.'),
        x('Ma ____ est cassée.', 'ceinture', 'Meu cinto está quebrado.'),
      ],
      explanation: {
        lead: '**Ceinture** é "cinto". O **"ein"** é nasal, como em plein.',
        blocks: [
          block('Cinto de segurança', 'No carro e no avião.', [
            ['la **ceinture** de sécurité', 'o cinto de segurança'],
          ]),
          block('Faixa preta', 'No judô, também é "cinto".', [
            ['elle est **ceinture** noire', 'ela é faixa preta'],
          ]),
        ],
      },
    }),
    s('chaussette', 'noun', {
      definition: 'vêtement pour le pied, sous la chaussure',
      definitionPt: 'roupa para o pé, embaixo do sapato',
      translationPt: 'meia', english: 'sock', gender: 'f', topics: ['clothes'],
      examples: [
        x("J'ai perdu une ____.", 'chaussette', 'Perdi uma meia.', 'pc'),
        x('Tes ____ ne vont pas ensemble !', 'chaussettes', 'Suas meias não combinam!'),
        x('Il porte des ____ avec des sandales.', 'chaussettes', 'Ele usa meia com sandália.'),
      ],
      explanation: {
        lead: '**Chaussette** é "meia". É a "pequena" da família de **chaussure**.',
        blocks: [
          block('Meia: qual?', 'O português usa uma para tudo.', [
            ['une **chaussette**', 'uma meia (de pé)'],
            ['une **demi**-heure', 'uma meia hora', 'yn dəmijœʁ'],
          ]),
        ],
      },
    }),
    s('boutique', 'noun', {
      definition: 'petit magasin',
      definitionPt: 'loja pequena',
      translationPt: 'loja, butique', english: 'shop, boutique', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ ouvre à dix heures.', 'boutique', 'A loja abre às dez.'),
        x('Il y a trop de ____ sur ce quai.', 'boutiques', 'Tem loja demais neste cais.'),
        x('Elle tient une ____ de bijoux.', 'boutique', 'Ela tem uma loja de joias.'),
      ],
      explanation: {
        lead: '**Boutique** é uma loja pequena. A grande é **magasin**.',
        blocks: [
          block('Falar de trabalho', 'A expressão fala da "loja".', [
            ['une petite **boutique**', 'uma lojinha'],
            ['un grand **magasin**', 'uma loja de departamentos'],
          ]),
        ],
      },
    }),
    s('marque', 'noun', {
      definition: "nom d'un produit ; aussi, trace",
      definitionPt: 'nome de um produto; também, traço',
      translationPt: 'marca', english: 'brand; mark', gender: 'f', topics: ['money'],
      examples: [
        x('Quelle est la ____ de ton sac ?', 'marque', 'Qual é a marca da sua bolsa?'),
        x('Il a une ____ sur le bras.', 'marque', 'Ele tem uma marca no braço.'),
        x('Je ne connais pas ces ____.', 'marques', 'Eu não conheço estas marcas.'),
      ],
      explanation: {
        lead: '**Marque** é "marca", de roupa e na pele.',
        blocks: [
          block('Em suas marcas!', 'A largada da corrida.', [
            ['à vos **marques**, prêts, partez !', 'em suas marcas, preparar, já!'],
          ]),
        ],
      },
    }),
    s('qualité', 'noun', {
      definition: 'ce qui est bon chez une personne ou un objet',
      definitionPt: 'o que é bom numa pessoa ou num objeto',
      translationPt: 'qualidade', english: 'quality', gender: 'f', topics: ['descriptions'],
      antonym: ['défaut', 'defeito'],
      examples: [
        x("C'est un tissu de ____.", 'qualité', 'É um tecido de qualidade.'),
        x("Sa plus grande ____, c'est la patience.", 'qualité', 'A maior qualidade dela é a paciência.'),
        x('Ce vin est de bonne ____.', 'qualité', 'Este vinho é de boa qualidade.'),
      ],
      explanation: {
        lead: '**Qualité** é "qualidade". O "u" não se ouve: "ca-li-tê".',
        blocks: [
          block('Qualidades e defeitos', 'A pergunta da entrevista de emprego.', [
            ['mes **qualités**', 'as minhas qualidades'],
            ['mes **défauts**', 'os meus defeitos'],
          ]),
        ],
      },
    }),
    s('patron', 'noun', {
      definition: 'homme qui dirige une entreprise',
      definitionPt: 'homem que dirige uma empresa',
      translationPt: 'patrão, chefe', english: 'boss', gender: 'm', topics: ['work'],
      antonym: ['employé', 'funcionário'],
      examples: [
        x('Le ____ arrive toujours le premier.', 'patron', 'O patrão sempre chega primeiro.'),
        x('Je veux parler au ____ !', 'patron', 'Eu quero falar com o dono!'),
        x('Les ____ ont accepté.', 'patrons', 'Os patrões aceitaram.', 'pc'),
      ],
      explanation: {
        lead: '**Patron** é "patrão" ou o "dono" do bar. O inglês "patron" é cliente!',
        blocks: [
          block('Chefe e patrão', 'O chef é da cozinha ou da equipe.', [
            ['le **patron**', 'o patrão, o dono'],
            ['le **chef**', 'o chefe'],
          ]),
        ],
      },
    }),
    s('employé', 'noun', {
      definition: 'personne qui travaille pour une entreprise',
      definitionPt: 'pessoa que trabalha para uma empresa',
      translationPt: 'funcionário, empregado', english: 'employee', gender: 'm', topics: ['work'],
      antonym: ['patron', 'patrão'],
      examples: [
        x('Cet ____ parle cinq langues.', 'employé', 'Este funcionário fala cinco línguas.'),
        x('Les ____ demandent une pause.', 'employés', 'Os funcionários pedem uma pausa.'),
        x("L'____ du mois, c'est toi !", 'employé', 'O funcionário do mês é você!'),
      ],
      explanation: {
        lead: '**Employé** é "funcionário". O **"em"** é nasal e o "y" soa "i".',
        blocks: [
          block('Servidor público', 'Quem trabalha para o Estado tem outro nome.', [
            ['un **employé**', 'um funcionário (de empresa)'],
            ['un **fonctionnaire**', 'um servidor público'],
          ]),
        ],
      },
    }),
    s('salaire', 'noun', {
      definition: 'argent reçu chaque mois pour son travail',
      definitionPt: 'dinheiro recebido todo mês pelo trabalho',
      translationPt: 'salário', english: 'salary', gender: 'm', topics: ['work', 'money'],
      examples: [
        x('Mon ____ arrive le trente.', 'salaire', 'Meu salário cai no dia trinta.'),
        x("Les ____ n'augmentent pas.", 'salaires', 'Os salários não aumentam.'),
        x('Elle demande un meilleur ____.', 'salaire', 'Ela pede um salário melhor.'),
      ],
      explanation: {
        lead: '**Salaire** é "salário". O "-ário" vira **"-aire"**.',
        blocks: [
          block('O salário mínimo', 'O francês usa uma sigla.', [
            ['le **SMIC**', 'o salário mínimo', 'lə smik'],
          ]),
        ],
      },
    }),
    s('compte', 'noun', {
      definition: 'argent gardé à la banque ; aussi, calcul',
      definitionPt: 'dinheiro guardado no banco; também, cálculo',
      translationPt: 'conta (bancária)', english: 'account', gender: 'm', topics: ['money'],
      examples: [
        x('Je voudrais ouvrir un ____.', 'compte', 'Eu gostaria de abrir uma conta.'),
        x("Il n'y a plus rien sur mon ____.", 'compte', 'Não tem mais nada na minha conta.'),
        x('Le ____ est bon.', 'compte', 'A conta está certa.'),
      ],
      explanation: {
        lead: '**Compte** é a conta do banco. O "m" e o "p" são mudos: "cõt".',
        blocks: [
          block('Três contas', 'Banco, restaurante e casa.', [
            ['un **compte**', 'uma conta (de banco)'],
            ['une **addition**', 'uma conta (de restaurante)', 'yn adisjɔ̃'],
            ['une **facture**', 'uma conta (de luz)'],
          ]),
          block('Dar-se conta', 'O francês "se rende" conta.', [
            ['je me rends **compte**', 'eu me dou conta'],
          ]),
        ],
      },
    }),
    s('chèque', 'noun', {
      definition: 'papier de la banque pour payer',
      definitionPt: 'papel do banco para pagar',
      translationPt: 'cheque', english: 'check', gender: 'm', topics: ['money'],
      examples: [
        x('Vous acceptez les ____ ?', 'chèques', 'Vocês aceitam cheque?'),
        x('Il a signé un ____ sans regarder.', 'chèque', 'Ele assinou um cheque sem olhar.', 'pc'),
        x('Ce ____ est à votre nom.', 'chèque', 'Este cheque está no seu nome.'),
      ],
      explanation: {
        lead: '**Chèque** é "cheque". O **"è"** soa aberto, como o nosso.',
        blocks: [
          block('Ainda se usa', 'A França foi uma das últimas a largar o cheque.', [
            ['payer par **chèque**', 'pagar com cheque'],
          ]),
        ],
      },
    }),
    s('monnaie', 'noun', {
      definition: "pièces et petits billets ; aussi, argent d'un pays",
      definitionPt: 'moedas e notas pequenas; também, dinheiro de um país',
      translationPt: 'troco, trocado; moeda', english: 'change; currency', gender: 'f', topics: ['money'],
      examples: [
        x('Vous avez de la ____ ?', 'monnaie', 'O senhor tem trocado?'),
        x('Gardez la ____.', 'monnaie', 'Fique com o troco.', 'i'),
        x("L'euro est la ____ de l'île.", 'monnaie', 'O euro é a moeda da ilha.'),
      ],
      explanation: {
        lead: 'Falso amigo: **monnaie** não é "dinheiro" (money), é "troco".',
        blocks: [
          block('Moeda', 'A rodinha de metal é pièce.', [
            ['la **monnaie**', 'o troco'],
            ['une **pièce**', 'uma moeda'],
          ]),
        ],
      },
    }),
    s('pourboire', 'noun', {
      definition: 'argent en plus pour le serveur',
      definitionPt: 'dinheiro a mais para o garçom',
      translationPt: 'gorjeta', english: 'tip', gender: 'm', topics: ['money'],
      examples: [
        x('Le service est compris, pas de ____.', 'pourboire', 'O serviço está incluído, sem gorjeta.'),
        x("J'ai laissé deux euros de ____.", 'pourboire', 'Eu deixei dois euros de gorjeta.', 'pc'),
        x("Les ____ sont pour toute l'équipe.", 'pourboires', 'As gorjetas são para a equipe toda.'),
      ],
      explanation: {
        lead: '**Pourboire** é "gorjeta": pour boire, "para beber".',
        blocks: [
          block('Já está incluído', 'Na França, o serviço vem no preço.', [
            ['service **compris**', 'serviço incluído'],
          ]),
        ],
      },
    }),
    s('addition', 'noun', {
      definition: 'papier avec le prix du repas ; aussi, calcul avec un plus',
      definitionPt: 'papel com o preço da refeição; também, cálculo com um mais',
      translationPt: 'conta (de restaurante); soma', english: 'bill, check; addition', gender: 'f', topics: ['money', 'food'],
      examples: [
        x("L'____, s'il vous plaît !", 'addition', 'A conta, por favor!'),
        x("Il y a une erreur dans l'____.", 'addition', 'Tem um erro na conta.'),
        x('Mon fils apprend les ____.', 'additions', 'Meu filho está aprendendo as somas.'),
      ],
      explanation: {
        lead: '**Addition** é a conta do restaurante: a soma de tudo.',
        blocks: [
          block('A frase do fim do jantar', 'Decore inteira.', [
            ["l'**addition**, s'il vous plaît", 'a conta, por favor'],
          ]),
        ],
      },
    }),
    s('serveur', 'noun', {
      definition: 'homme qui apporte les plats au restaurant',
      definitionPt: 'homem que traz os pratos no restaurante',
      translationPt: 'garçom', english: 'waiter', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ a oublié mon dessert.', 'serveur', 'O garçom esqueceu a minha sobremesa.', 'pc'),
        x("Il est ____ pendant l'été.", 'serveur', 'Ele é garçom durante o verão.'),
        x('Les ____ courent partout.', 'serveurs', 'Os garçons correm por todo lado.'),
      ],
      explanation: {
        lead: '**Serveur** é "garçom". A garçonete é **serveuse**. Também é o servidor da internet.',
        blocks: [
          block('O "-eur" e o "-euse"', 'Como vendeur e vendeuse.', [
            ['un serv**eur**', 'um garçom'],
            ['une serv**euse**', 'uma garçonete'],
          ]),
        ],
      },
    }),
    s('propriétaire', 'noun', {
      definition: 'personne à qui est une maison ou un objet',
      definitionPt: 'pessoa a quem pertence uma casa ou um objeto',
      translationPt: 'dono, proprietário', english: 'owner; landlord', gender: 'm', topics: ['money', 'home'],
      antonym: ['locataire', 'inquilino'],
      examples: [
        x('Le ____ du yacht est absent.', 'propriétaire', 'O dono do iate não está.'),
        x('Ma ____ augmente le loyer.', 'propriétaire', 'A dona da casa vai aumentar o aluguel.'),
        x('Les ____ vivent en Suède.', 'propriétaires', 'Os proprietários moram na Suécia.'),
      ],
      explanation: {
        lead: '**Propriétaire** é "dono". Vale para homem e mulher.',
        blocks: [
          block('Dono e inquilino', 'Os dois lados do aluguel.', [
            ['le **propriétaire**', 'o dono'],
            ['le **locataire**', 'o inquilino'],
          ]),
        ],
      },
    }),
    s('service', 'noun', {
      definition: "aide qu'on donne ; aussi, travail du serveur",
      definitionPt: 'ajuda que se dá; também, trabalho do garçom',
      translationPt: 'serviço; favor', english: 'service; favor', gender: 'm', topics: ['work'],
      examples: [
        x('Tu peux me rendre un ____ ?', 'service', 'Você pode me fazer um favor?'),
        x('Le ____ est lent, mais sympathique.', 'service', 'O serviço é lento, mas simpático.'),
        x('Cet hôtel a de bons ____.', 'services', 'Este hotel tem bons serviços.'),
      ],
      explanation: {
        lead: '**Service** é "serviço" e também "favor".',
        blocks: [
          block('Fazer um favor', 'O francês "devolve" um serviço.', [
            ['rendre **service**', 'fazer um favor'],
          ]),
          block('No tênis', 'O saque.', [
            ['le **service**', 'o saque'],
          ]),
        ],
      },
    }),
    s('choix', 'noun', {
      definition: "action de choisir ; aussi, ce qu'on peut prendre",
      definitionPt: 'ação de escolher; também, o que se pode pegar',
      translationPt: 'escolha, opção', english: 'choice', gender: 'm', topics: ['actions'],
      examples: [
        x("Je n'ai pas le ____.", 'choix', 'Eu não tenho escolha.'),
        x("C'est un ____ difficile.", 'choix', 'É uma escolha difícil.'),
        x('Il y a beaucoup de ____ ici.', 'choix', 'Tem muita opção aqui.'),
      ],
      explanation: {
        lead: '**Choix** é "escolha". O "x" é mudo e o plural é igual.',
        blocks: [
          block('No cardápio', 'Você decide.', [
            ['au **choix**', 'à escolha'],
          ]),
        ],
      },
    }),
    s('plaisir', 'noun', {
      definition: 'sentiment agréable',
      definitionPt: 'sentimento agradável',
      translationPt: 'prazer', english: 'pleasure', gender: 'm', topics: ['feelings'],
      examples: [
        x('Ça me fait ____ de te voir.', 'plaisir', 'Fico feliz em te ver.'),
        x('Avec ____, madame !', 'plaisir', 'Com prazer, senhora!'),
        x('Ce sont les petits ____ de la vie.', 'plaisirs', 'São os pequenos prazeres da vida.'),
      ],
      explanation: {
        lead: '**Plaisir** é "prazer". Vem do verbo de s\'il vous **plaît**.',
        blocks: [
          block('Fazer um agrado', 'Dar alegria a alguém.', [
            ["faire **plaisir** à quelqu'un", 'agradar alguém'],
          ]),
        ],
      },
    }),
    s('parfait', 'adjective', {
      definition: 'sans aucune erreur, excellent',
      definitionPt: 'sem nenhum erro, excelente',
      translationPt: 'perfeito', english: 'perfect', topics: ['descriptions'],
      examples: [
        x('Cette robe est ____ !', 'parfaite', 'Este vestido é perfeito!'),
        x("Personne n'est ____.", 'parfait', 'Ninguém é perfeito.'),
        x("Midi ? C'est ____.", 'parfait', 'Meio-dia? Perfeito.'),
      ],
      explanation: {
        lead: '**Parfait** é "perfeito". Também é a resposta para fechar um combinado.',
        blocks: [
          block('"-eito" e "-ait"', 'O português e o francês andam em par.', [
            ['parf**ait**', 'perfeito'],
            ['f**ait**', 'feito'],
            ['l**ait**', 'leite'],
          ]),
        ],
      },
    }),
    s('précieux', 'adjective', {
      definition: 'qui a une grande valeur',
      definitionPt: 'que tem um grande valor',
      translationPt: 'precioso', english: 'precious', topics: ['descriptions'],
      examples: [
        x('Le temps est ____.', 'précieux', 'O tempo é precioso.'),
        x('Cette bague est très ____.', 'précieuse', 'Este anel é muito precioso.'),
        x('Elle garde ses lettres les plus ____.', 'précieuses', 'Ela guarda as cartas mais preciosas.'),
      ],
      explanation: {
        lead: '**Précieux** é "precioso". O "-oso" vira **"-eux"** mais uma vez.',
        blocks: [
          block('Pedra preciosa', 'No feminino.', [
            ['une pierre **précieuse**', 'uma pedra preciosa'],
          ]),
        ],
      },
    }),
    s('excellent', 'adjective', {
      definition: 'très, très bon',
      definitionPt: 'muito, muito bom',
      translationPt: 'excelente', english: 'excellent', topics: ['descriptions'],
      antonym: ['mauvais', 'ruim'],
      examples: [
        x('Le repas était ____.', 'excellent', 'A refeição estava excelente.', 'im'),
        x("C'est une ____ idée !", 'excellente', 'É uma excelente ideia!'),
        x("Ils ont d'____ vins.", 'excellents', 'Eles têm vinhos excelentes.'),
      ],
      explanation: {
        lead: '**Excellent** é "excelente". Costuma vir antes do nome.',
        blocks: [
          block('Elogiar o prato', 'Do bom ao excelente.', [
            ["c'est **bon**", 'está bom'],
            ["c'est **délicieux**", 'está delicioso'],
            ["c'est **excellent**", 'está excelente', 'sɛt‿ɛksɛlɑ̃'],
          ]),
        ],
      },
    }),
    s('confortable', 'adjective', {
      definition: 'où on est bien assis ou couché',
      definitionPt: 'onde se fica bem sentado ou deitado',
      translationPt: 'confortável', english: 'comfortable', topics: ['descriptions'],
      examples: [
        x('Ce fauteuil est très ____.', 'confortable', 'Esta poltrona é muito confortável.'),
        x('Les lits sont ____.', 'confortables', 'As camas são confortáveis.'),
        x('Mes chaussures ne sont pas ____.', 'confortables', 'Meus sapatos não são confortáveis.'),
      ],
      explanation: {
        lead: "**Confortable** é a coisa, não a pessoa. Quem está confortável está **à l'aise**.",
        blocks: [
          block('Coisa ou pessoa?', 'O português usa a mesma palavra.', [
            ['un lit **confortable**', 'uma cama confortável'],
            ["je suis à l'**aise**", 'eu estou à vontade'],
          ]),
        ],
      },
    }),
    s('privé', 'adjective', {
      definition: "qui n'est pas ouvert à tous",
      definitionPt: 'que não é aberto a todos',
      translationPt: 'privado, particular', english: 'private', topics: ['descriptions'],
      antonym: ['public', 'público'],
      examples: [
        x("C'est une plage ____.", 'privée', 'É uma praia particular.'),
        x("Un jet ____ vient d'atterrir.", 'privé', 'Um jatinho particular acabou de pousar.'),
        x('Il parle peu de sa vie ____.', 'privée', 'Ele fala pouco da vida privada.'),
      ],
      explanation: {
        lead: '**Privé** é "particular". Escola particular é école privée.',
        blocks: [
          block('Particular ou especial?', '"Particulier" é outra coisa.', [
            ['une école **privée**', 'uma escola particular'],
            ['un cas **particulier**', 'um caso particular'],
          ]),
        ],
      },
    }),
    s('bronzé', 'adjective', {
      definition: 'avec la peau brune après le soleil',
      definitionPt: 'com a pele morena depois do sol',
      translationPt: 'bronzeado', english: 'tanned', topics: ['clothes', 'descriptions'],
      antonym: ['pâle', 'pálido'],
      examples: [
        x('Tu es bien ____ !', 'bronzé', 'Você está bem bronzeado!'),
        x('Elle est rentrée toute ____.', 'bronzée', 'Ela voltou toda bronzeada.', 'pc'),
        x("Ils sont ____ toute l'année.", 'bronzés', 'Eles ficam bronzeados o ano todo.'),
      ],
      explanation: {
        lead: '**Bronzé** é "bronzeado". O **"on"** é nasal.',
        blocks: [
          block('Tomar sol', 'O verbo é um só.', [
            ['**bronzer**', 'tomar sol, bronzear-se'],
          ]),
          block('Queimado', 'Se exagerar, é outra história.', [
            ['un coup de **soleil**', 'uma queimadura de sol'],
          ]),
        ],
      },
    }),
  ],
}
