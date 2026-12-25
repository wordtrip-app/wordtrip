import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 9: Maragogi. The holiday: hotel, clothes, shopping and prices, and the words for what one
// likes (préférer, plaire, plutôt).

const s = frenchSense('A1')

export const phase09: Phase = {
  id: 'fr:a1:09',
  number: 9,
  cefr: 'A1',
  city: 'Maragogi',
  region: 'AL',
  arrival: 'Maré baixa, piscina natural e mala aberta na varanda. Em Maragogi você escolhe o chapéu, pergunta o preço e aprende a dizer do que gosta antes de pagar.',
  senses: [
    s('vendre', 'verb', {
      definition: "donner une chose contre de l'argent",
      definitionPt: 'dar uma coisa em troca de dinheiro',
      translationPt: 'vender', english: 'to sell', topics: ['money'],
      antonym: ['acheter', 'comprar'],
      examples: [
        x('Elle ____ des chapeaux sur la plage.', 'vend', 'Ela vende chapéus na praia.'),
        x('Vous ____ des cartes postales ?', 'vendez', 'O senhor vende cartões-postais?'),
        x('Ils ont ____ leur bateau.', 'vendu', 'Eles venderam o barco deles.', 'pc'),
      ],
      explanation: {
        lead: '**Vendre** é "vender". No singular, o "d" é mudo e soa igual a vent (vento).',
        blocks: [
          block('Vende-se', 'A placa que você vai ver em casas e carros.', [
            ['à **vendre**', 'vende-se'],
          ]),
          block('O "d" que volta', 'No plural, ele se ouve.', [
            ['il ven**d**', 'ele vende'],
            ['ils ven**d**ent', 'eles vendem'],
          ]),
        ],
      },
    }),
    s('coûter', 'verb', {
      definition: 'avoir un prix',
      definitionPt: 'ter um preço',
      translationPt: 'custar', english: 'to cost', topics: ['money'],
      examples: [
        x('Combien ____ cette serviette ?', 'coûte', 'Quanto custa esta toalha?'),
        x('Ces lunettes ____ trente euros.', 'coûtent', 'Estes óculos custam trinta euros.'),
        x('Le tour en bateau ____ moins cher.', 'coûtait', 'O passeio de barco custava menos.', 'im'),
      ],
      explanation: {
        lead: '**Coûter** é "custar". O chapéu do **"û"** ficou no lugar do "s".',
        blocks: [
          block('Perguntar o preço', 'A segunda forma é a mais comum na conversa.', [
            ['combien ça **coûte** ?', 'quanto custa?'],
            ["c'est **combien** ?", 'quanto é?'],
          ]),
          block('Os olhos da cara', 'Em francês, algo caro custa "um olho".', [
            ['ça **coûte** les yeux de la tête', 'custa os olhos da cara'],
          ]),
        ],
      },
    }),
    s('choisir', 'verb', {
      definition: 'prendre une chose parmi plusieurs',
      definitionPt: 'pegar uma coisa entre várias',
      translationPt: 'escolher', english: 'to choose', topics: ['actions'],
      examples: [
        x('Je ____ toujours la même glace.', 'choisis', 'Eu sempre escolho o mesmo sorvete.'),
        x('Vous avez ____, madame ?', 'choisi', 'A senhora já escolheu?', 'pc'),
        x('Nous ____ un hôtel près de la mer.', 'choisissons', 'Nós escolhemos um hotel perto do mar.'),
      ],
      explanation: {
        lead: '**Choisir** é "escolher". Segue o modelo de finir, com "-iss-" no plural.',
        blocks: [
          block('A pergunta do garçom', 'Ele quer saber se pode anotar o pedido.', [
            ['vous avez **choisi** ?', 'já escolheram?'],
          ]),
          block('Singular e plural', 'A palavra cresce com nous, vous e ils.', [
            ['je chois**is**', 'eu escolho'],
            ['nous chois**iss**ons', 'nós escolhemos'],
          ]),
        ],
      },
    }),
    s('réserver', 'verb', {
      definition: "garder une place ou une chambre à l'avance",
      definitionPt: 'guardar um lugar ou um quarto com antecedência',
      translationPt: 'reservar', english: 'to book', topics: ['places', 'transport'],
      examples: [
        x('Je voudrais ____ une table.', 'réserver', 'Eu queria reservar uma mesa.', 'inf'),
        x('Ils ____ toujours au dernier moment.', 'réservent', 'Eles sempre reservam na última hora.'),
        x("On a ____ deux nuits à l'hôtel.", 'réservé', 'A gente reservou duas noites no hotel.', 'pc'),
      ],
      explanation: {
        lead: '**Réserver** é "reservar". O **"s"** entre vogais soa "z".',
        blocks: [
          block('Eu tenho uma reserva', 'Na recepção, use o substantivo.', [
            ["j'ai **réservé** une chambre", 'eu reservei um quarto'],
            ["j'ai une **réservation**", 'eu tenho uma reserva'],
          ]),
        ],
      },
    }),
    s('gagner', 'verb', {
      definition: "être le premier dans un jeu ; aussi, recevoir de l'argent pour son travail",
      definitionPt: 'ser o primeiro num jogo; também, receber dinheiro pelo trabalho',
      translationPt: 'ganhar', english: 'to win; to earn', topics: ['sports', 'money'],
      antonym: ['perdre', 'perder'],
      examples: [
        x('Notre équipe ____ trois à un.', 'gagne', 'Nosso time está ganhando de três a um.'),
        x('Elle ____ bien sa vie.', 'gagne', 'Ela ganha bem.'),
        x('Tu as ____ un chapeau !', 'gagné', 'Você ganhou um chapéu!', 'pc'),
      ],
      explanation: {
        lead: '**Gagner** é "ganhar" jogo, dinheiro e tempo. O **"gn"** é o nosso "nh".',
        blocks: [
          block('Ganhar um presente não é gagner', 'Para presente, use recevoir (receber).', [
            ["j'ai **gagné** le match", 'eu ganhei o jogo'],
            ["j'ai **reçu** un cadeau", 'eu ganhei um presente'],
          ]),
        ],
      },
    }),
    s('offrir', 'verb', {
      definition: 'donner un cadeau',
      definitionPt: 'dar um presente',
      translationPt: 'dar de presente, oferecer', english: 'to give (as a gift)', topics: ['actions', 'people'],
      antonym: ['recevoir', 'receber'],
      examples: [
        x('Il ____ un collier à sa femme.', 'offre', 'Ele dá um colar de presente para a esposa.'),
        x('Je vous ____ un café ?', 'offre', 'Posso oferecer um café ao senhor?'),
        x("On m'a ____ cette robe.", 'offert', 'Eu ganhei este vestido de presente.', 'pc'),
      ],
      explanation: {
        lead: '**Offrir** é "dar de presente" ou "pagar" algo para alguém. Muda como ouvrir.',
        blocks: [
          block('É por minha conta', 'Com comida e bebida, quer dizer que você paga.', [
            ["je t'**offre** un verre", 'eu te pago uma bebida'],
          ]),
          block('É para presente?', 'A vendedora vai perguntar.', [
            ["c'est pour **offrir** ?", 'é para presente?'],
          ]),
        ],
      },
    }),
    s('inviter', 'verb', {
      definition: "demander à quelqu'un de venir",
      definitionPt: 'pedir a alguém que venha',
      translationPt: 'convidar', english: 'to invite', topics: ['people'],
      examples: [
        x("Je t'____ au restaurant ce soir.", 'invite', 'Eu te convido para o restaurante hoje.'),
        x('Ils ____ toute la rue.', 'invitent', 'Eles convidam a rua toda.'),
        x('Vous êtes ____ à la fête.', 'invités', 'Vocês estão convidados para a festa.'),
      ],
      explanation: {
        lead: '**Inviter** é "convidar". Cuidado: na França, quem convida costuma pagar.',
        blocks: [
          block('Eu convido = eu pago', 'No restaurante, a frase quer dizer isso.', [
            ["c'est moi qui **invite**", 'é por minha conta'],
          ]),
          block('Convidar para: à', 'Com **"à"**, que vira **"au"**.', [
            ["je t'**invite au** cinéma", 'eu te convido para o cinema'],
          ]),
        ],
      },
    }),
    s('préférer', 'verb', {
      definition: "aimer une chose plus qu'une autre",
      definitionPt: 'gostar de uma coisa mais que de outra',
      translationPt: 'preferir', english: 'to prefer', topics: ['feelings'],
      examples: [
        x('Je ____ la mer à la piscine.', 'préfère', 'Eu prefiro o mar à piscina.'),
        x('Vous ____ le bleu ou le vert ?', 'préférez', 'A senhora prefere o azul ou o verde?'),
        x('Mes filles ____ rester ici.', 'préfèrent', 'Minhas filhas preferem ficar aqui.'),
      ],
      explanation: {
        lead: '**Préférer** é "preferir". O segundo acento muda de lado conforme o final.',
        blocks: [
          block('"È" antes de final mudo', 'O som fica mais aberto.', [
            ['je préf**è**re', 'eu prefiro'],
            ['vous préf**é**rez', 'o senhor prefere'],
          ]),
          block('Preferido', 'A palavra parente descreve o favorito.', [
            ['ma plage **préférée**', 'minha praia preferida'],
          ]),
        ],
      },
    }),
    s("s'habiller", 'verb', {
      definition: 'mettre ses vêtements',
      definitionPt: 'pôr as suas roupas',
      translationPt: 'vestir-se', english: 'to get dressed', topics: ['clothes', 'actions'],
      antonym: ['se déshabiller', 'despir-se'],
      examples: [
        x("Je m'____ en deux minutes.", 'habille', 'Eu me visto em dois minutos.'),
        x("Elle s'____ toujours en blanc.", 'habille', 'Ela sempre se veste de branco.'),
        x('____-toi, on est en retard !', 'Habille', 'Vista-se, a gente está atrasado!', 'i'),
      ],
      explanation: {
        lead: '**S\'habiller** é "vestir-se". O "h" é mudo e o "ill" soa como o "i" de "pai".',
        blocks: [
          block('Vestir-se de: en', 'A cor ou a fantasia vem com **"en"**.', [
            ["s'**habiller en** noir", 'vestir-se de preto'],
          ]),
          block('Vestir uma peça é mettre', "S'habiller é o corpo todo; mettre é uma peça.", [
            ["je m'**habille**", 'eu me visto'],
            ['je **mets** une chemise', 'eu visto uma camisa'],
          ]),
        ],
      },
    }),
    s('plaire', 'verb', {
      definition: "être agréable à quelqu'un",
      definitionPt: 'ser agradável a alguém',
      translationPt: 'agradar', english: 'to please', topics: ['feelings'],
      antonym: ['déplaire', 'desagradar'],
      examples: [
        x('Cette plage me ____ beaucoup.', 'plaît', 'Esta praia me agrada muito.'),
        x('Ces couleurs te ____ ?', 'plaisent', 'Você gosta destas cores?'),
        x('Le film a ____ à tout le monde.', 'plu', 'O filme agradou a todo mundo.', 'pc'),
      ],
      explanation: {
        lead: '**Plaire** é "agradar". Está dentro de "s\'il vous plaît": "se isso lhe agrada".',
        blocks: [
          block('Gostei!', 'A coisa vem primeiro, e quem gosta vira "me" ou "te".', [
            ['ça me **plaît**', 'eu gosto disso'],
            ['ça te **plaît** ?', 'você gosta?'],
          ]),
          block('Por favor', 'Para amigos e com respeito.', [
            ["s'il te **plaît**", 'por favor (informal)'],
            ["s'il vous **plaît**", 'por favor'],
          ]),
        ],
      },
    }),
    s('sauter', 'verb', {
      definition: 'quitter le sol avec ses deux pieds',
      definitionPt: 'sair do chão com os dois pés',
      translationPt: 'pular, saltar', english: 'to jump', topics: ['actions', 'sports'],
      examples: [
        x('Les enfants ____ dans les vagues.', 'sautent', 'As crianças pulam nas ondas.'),
        x("Il ____ du bateau dans l'eau.", 'saute', 'Ele pula do barco na água.'),
        x('Tu as ____ une page !', 'sauté', 'Você pulou uma página!', 'pc'),
      ],
      explanation: {
        lead: '**Sauter** é "saltar", "pular". O "al" do português virou **"au"**, que soa "ô".',
        blocks: [
          block('Onde o "al" virou "au"', 'Compare com o português.', [
            ['s**au**ter', 'saltar'],
            ['h**au**t', 'alto'],
          ]),
          block('Batata sauté', 'A panela faz a comida "pular".', [
            ['des pommes de terre **sautées**', 'batatas salteadas'],
          ]),
        ],
      },
    }),
    s('partout', 'adverb', {
      definition: 'dans tous les endroits',
      definitionPt: 'em todos os lugares',
      translationPt: 'em todo lugar', english: 'everywhere', topics: ['places'],
      examples: [
        x('Il y a du sable ____ !', 'partout', 'Tem areia em todo lugar!', 'p', { wrong: ['personne', 'très', 'où'] }),
        x('Elle me suit ____.', 'partout', 'Ela me segue por toda parte.', 'p', { wrong: ['personne', 'très', 'rien'] }),
        x('On trouve des coquillages ____.', 'partout', 'A gente encontra conchas em todo lugar.', 'p', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Partout** é "em todo lugar". Por dentro: par (por) + tout (tudo).',
        blocks: [
          block('Lugar nenhum', 'O contrário são três palavras.', [
            ['**partout**', 'em todo lugar'],
            ['**nulle part**', 'em lugar nenhum'],
            ['**quelque part**', 'em algum lugar'],
          ]),
        ],
      },
    }),
    s('parfois', 'adverb', {
      definition: 'de temps en temps, pas toujours',
      definitionPt: 'de vez em quando, nem sempre',
      translationPt: 'às vezes', english: 'sometimes', topics: ['time'],
      synonyms: { quelquefois: 'às vezes' }, antonym: ['jamais', 'nunca'],
      examples: [
        x('____, des dauphins passent ici.', 'Parfois', 'Às vezes, golfinhos passam por aqui.', 'p', { wrong: ['Personne', 'Très', 'Où'] }),
        x('Il est ____ un peu timide.', 'parfois', 'Ele às vezes é um pouco tímido.', 'p', { wrong: ['personne', 'rien', 'où'] }),
        x("Nous mangeons ____ à l'hôtel.", 'parfois', 'Nós às vezes comemos no hotel.', 'p', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Parfois** é "às vezes". **Fois** é "vez": uma palavra explica a outra.',
        blocks: [
          block('Vez: fois', 'Para contar quantas vezes algo acontece.', [
            ['une **fois**', 'uma vez'],
            ['deux **fois**', 'duas vezes'],
            ['par**fois**', 'às vezes'],
          ]),
        ],
      },
    }),
    s('bientôt', 'adverb', {
      definition: 'dans peu de temps',
      definitionPt: 'daqui a pouco tempo',
      translationPt: 'logo, em breve', english: 'soon', topics: ['time'],
      antonym: ['tard', 'tarde'],
      examples: [
        x('Les vacances arrivent ____.', 'bientôt', 'As férias chegam logo.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x('On sera ____ à Maragogi.', 'bientôt', 'A gente vai estar em Maragogi em breve.', 'f', { wrong: ['personne', 'rien', 'où'] }),
        x('À ____, et merci pour tout !', 'bientôt', 'Até logo, e obrigado por tudo!', 'p', { wrong: ['personne', 'rien', 'jamais'] }),
      ],
      explanation: {
        lead: '**Bientôt** é "em breve". Por dentro: bien (bem) + tôt (cedo).',
        blocks: [
          block('Até logo!', 'A despedida de quem vai se ver de novo.', [
            ['à **bientôt** !', 'até logo!'],
            ["à **tout à l'heure** !", 'até daqui a pouco!'],
          ]),
        ],
      },
    }),
    s('plutôt', 'adverb', {
      definition: 'de préférence ; aussi, assez',
      definitionPt: 'de preferência; também, bastante',
      translationPt: 'de preferência; bem', english: 'rather', topics: ['descriptions'],
      examples: [
        x('Prends ____ le chapeau blanc.', 'plutôt', 'Pegue o chapéu branco, é melhor.', 'i', { wrong: ['personne', 'rien', 'où'] }),
        x("L'hôtel est ____ calme.", 'plutôt', 'O hotel é bem tranquilo.', 'p', { wrong: ['personne', 'rien', 'où'] }),
        x('On y va demain, ou ____ samedi ?', 'plutôt', 'A gente vai amanhã, ou melhor, sábado?', 'p', { wrong: ['personne', 'très', 'rien'] }),
      ],
      explanation: {
        lead: '**Plutôt** serve para trocar uma opção por outra ou para dizer "bem, bastante".',
        blocks: [
          block('Melhor este', 'Sugere outra escolha.', [
            ['**plutôt** le bleu', 'de preferência o azul'],
          ]),
          block('Bem, bastante', 'Antes de uma qualidade, é um "bem" moderado.', [
            ["c'est **plutôt** cher", 'é bem caro'],
          ]),
        ],
      },
    }),
    s('hôtel', 'noun', {
      definition: 'bâtiment avec des chambres pour les voyageurs',
      definitionPt: 'prédio com quartos para viajantes',
      translationPt: 'hotel', english: 'hotel', gender: 'm', topics: ['places'],
      examples: [
        x('Notre ____ donne sur la plage.', 'hôtel', 'Nosso hotel dá para a praia.'),
        x('On cherche un ____ pas trop cher.', 'hôtel', 'A gente procura um hotel não muito caro.'),
        x('Les ____ sont complets en janvier.', 'hôtels', 'Os hotéis ficam lotados em janeiro.'),
      ],
      explanation: {
        lead: '**Hôtel** é "hotel". O "h" é mudo: "ô-tél".',
        blocks: [
          block('Cuidado: hôtel de ville', 'Não é hotel! É a prefeitura.', [
            ["l'**hôtel** de ville", 'a prefeitura'],
          ]),
          block('Lotado', 'A palavra na porta em alta temporada.', [
            ["c'est **complet**", 'está lotado'],
          ]),
        ],
      },
    }),
    s('vacances', 'noun', {
      definition: 'jours sans travail ni école',
      definitionPt: 'dias sem trabalho nem escola',
      translationPt: 'férias', english: 'holidays, vacation', gender: 'f', topics: ['time', 'hobbies'],
      examples: [
        x('Bonnes ____ à tous !', 'vacances', 'Boas férias a todos!'),
        x('Les ____ commencent vendredi.', 'vacances', 'As férias começam na sexta-feira.'),
        x("Nous sommes en ____ jusqu'au vingt.", 'vacances', 'Nós estamos de férias até o dia vinte.'),
      ],
      explanation: {
        lead: '**Vacances** é "férias" e, como em português, é sempre plural.',
        blocks: [
          block('De férias: en', 'Sem artigo.', [
            ['je suis **en vacances**', 'estou de férias'],
          ]),
          block('Boas férias!', 'Como é feminino, o voto usa bonnes.', [
            ['bonnes **vacances** !', 'boas férias!'],
          ]),
        ],
      },
    }),
    s('été', 'noun', {
      definition: "saison la plus chaude de l'année",
      definitionPt: 'estação mais quente do ano',
      translationPt: 'verão', english: 'summer', gender: 'm', topics: ['time', 'nature'],
      antonym: ['hiver', 'inverno'],
      examples: [
        x("L'____, tout le monde va à la mer.", 'été', 'No verão, todo mundo vai à praia.'),
        x('Il fait très chaud en ____.', 'été', 'Faz muito calor no verão.'),
        x('Ces deux ____ étaient pluvieux.', 'étés', 'Estes dois verões foram chuvosos.', 'im'),
      ],
      explanation: {
        lead: '**Été** é "verão". A mesma escrita também é "sido" ou "estado", o particípio de être.',
        blocks: [
          block('Verão ou "estado"?', 'Com artigo ou **"en"**, é a estação.', [
            ['en **été**', 'no verão', 'ɑ̃n‿ete'],
            ["j'ai **été** malade", 'eu estive doente'],
          ]),
          block('As quatro estações', 'Três levam **"en"**; a primavera leva **"au"**.', [
            ['**au** printemps', 'na primavera'],
            ['**en** automne', 'no outono', 'ɑ̃n‿otɔn'],
            ['**en** hiver', 'no inverno', 'ɑ̃n‿ivɛʁ'],
          ]),
        ],
      },
    }),
    s('île', 'noun', {
      definition: "terre entourée d'eau",
      definitionPt: 'terra cercada de água',
      translationPt: 'ilha', english: 'island', gender: 'f', topics: ['nature', 'places'],
      examples: [
        x("Cette ____ n'a pas de voitures.", 'île', 'Esta ilha não tem carros.'),
        x("Le bateau fait le tour de l'____.", 'île', 'O barco dá a volta na ilha.'),
        x('Il rêve de vivre sur une ____ déserte.', 'île', 'Ele sonha em morar numa ilha deserta.'),
      ],
      explanation: {
        lead: '**Île** é "ilha". O chapéu do **"î"** lembra o "s" do inglês "isle". Soa só "il".',
        blocks: [
          block('Ilha e ele soam igual', 'Île e il têm o mesmo som. O artigo separa.', [
            ['une **île**', 'uma ilha'],
            ['**il** nage', 'ele nada'],
          ]),
          block('Na ilha: sur', 'O francês fica "sobre" a ilha.', [
            ["**sur** l'île", 'na ilha'],
          ]),
        ],
      },
    }),
    s('vague', 'noun', {
      definition: "mouvement de l'eau qui arrive sur la plage",
      definitionPt: 'movimento da água que chega à praia',
      translationPt: 'onda', english: 'wave', gender: 'f', topics: ['nature'],
      examples: [
        x('Une grosse ____ arrive, attention !', 'vague', 'Vem uma onda grande, cuidado!'),
        x('Les ____ sont petites à Maragogi.', 'vagues', 'As ondas são pequenas em Maragogi.'),
        x('Il surfe sur la ____.', 'vague', 'Ele surfa na onda.'),
      ],
      explanation: {
        lead: '**Vague** é "onda". Não confunda com "vaga", que é place.',
        blocks: [
          block('Onda ou vaga?', 'No estacionamento, peça uma place.', [
            ['une **vague**', 'uma onda'],
            ['une **place** de parking', 'uma vaga de estacionamento'],
          ]),
          block('Onda de calor', 'Também se usa no sentido figurado.', [
            ['une **vague** de chaleur', 'uma onda de calor'],
          ]),
        ],
      },
    }),
    s('prix', 'noun', {
      definition: "argent qu'il faut pour acheter une chose ; aussi, récompense",
      definitionPt: 'dinheiro necessário para comprar uma coisa; também, recompensa',
      translationPt: 'preço; prêmio', english: 'price; prize', gender: 'm', topics: ['money'],
      examples: [
        x('Quel est le ____ de cette robe ?', 'prix', 'Qual é o preço deste vestido?'),
        x('Les ____ montent en été.', 'prix', 'Os preços sobem no verão.'),
        x('Elle a gagné le premier ____.', 'prix', 'Ela ganhou o primeiro prêmio.', 'pc'),
      ],
      explanation: {
        lead: '**Prix** é "preço" e também "prêmio". O "x" é mudo: "pri".',
        blocks: [
          block('Preço ou prêmio?', 'O verbo ajuda: a gente paga um e ganha o outro.', [
            ['le **prix** du billet', 'o preço da passagem'],
            ['gagner un **prix**', 'ganhar um prêmio'],
          ]),
          block('Fórmula 1', 'O "grande prêmio" é francês.', [
            ['le Grand **Prix** de Monaco', 'o Grande Prêmio de Mônaco'],
          ]),
        ],
      },
    }),
    s('magasin', 'noun', {
      definition: 'endroit où on achète des choses',
      definitionPt: 'lugar onde se compram coisas',
      translationPt: 'loja', english: 'shop, store', gender: 'm', topics: ['places', 'money'],
      examples: [
        x('Ce ____ ferme à dix-neuf heures.', 'magasin', 'Esta loja fecha às sete da noite.'),
        x('Il y a un ____ de chaussures ici ?', 'magasin', 'Tem uma loja de sapatos aqui?'),
        x('Les ____ ouvrent le dimanche.', 'magasins', 'As lojas abrem aos domingos.'),
      ],
      explanation: {
        lead: '**Magasin** é "loja". Lembre de "magazine", como nas lojas de departamento.',
        blocks: [
          block('Loja ou revista?', 'A revista termina em "-zine".', [
            ['un **magasin**', 'uma loja'],
            ['un **magazine**', 'uma revista'],
          ]),
          block('Loja de departamentos', 'Os famosos prédios de Paris.', [
            ['un grand **magasin**', 'uma loja de departamentos'],
          ]),
        ],
      },
    }),
    s('chapeau', 'noun', {
      definition: "objet qu'on porte sur la tête contre le soleil",
      definitionPt: 'objeto que se usa na cabeça contra o sol',
      translationPt: 'chapéu', english: 'hat', gender: 'm', topics: ['clothes'],
      examples: [
        x('Mets ton ____, il fait chaud.', 'chapeau', 'Ponha o chapéu, está calor.', 'i'),
        x('Le vent emporte son ____.', 'chapeau', 'O vento leva o chapéu dela.'),
        x('Elle vend des ____ de paille.', 'chapeaux', 'Ela vende chapéus de palha.'),
      ],
      explanation: {
        lead: '**Chapeau** é "chapéu". O plural ganha um "x" mudo.',
        blocks: [
          block('Parabéns!', 'Sozinha, a palavra é um elogio: "tiro o chapéu".', [
            ['**chapeau** !', 'tiro o chapéu!'],
          ]),
          block('O chapéu das letras', 'O acento "^" se chama circunflexo, mas todos dizem "chapeau".', [
            ['un **chapeau**', 'um chapéu'],
          ]),
        ],
      },
    }),
    s('chemise', 'noun', {
      definition: 'vêtement avec des boutons, pour le haut du corps',
      definitionPt: 'roupa com botões, para a parte de cima do corpo',
      translationPt: 'camisa', english: 'shirt', gender: 'f', topics: ['clothes'],
      examples: [
        x('Il porte une ____ à fleurs.', 'chemise', 'Ele está de camisa florida.'),
        x('Cette ____ est trop grande.', 'chemise', 'Esta camisa é grande demais.'),
        x('Tes ____ sont dans la valise.', 'chemises', 'Suas camisas estão na mala.'),
      ],
      explanation: {
        lead: '**Chemise** é a camisa de botão. Camiseta é **tee-shirt**.',
        blocks: [
          block('Camisa e camiseta', 'A segunda vem do inglês.', [
            ['une **chemise**', 'uma camisa'],
            ['un **tee-shirt**', 'uma camiseta', 'œ̃ tiʃœʁt'],
          ]),
        ],
      },
    }),
    s('robe', 'noun', {
      definition: "vêtement de femme, d'une seule pièce",
      definitionPt: 'roupa de mulher, de uma peça só',
      translationPt: 'vestido', english: 'dress', gender: 'f', topics: ['clothes'],
      examples: [
        x('Cette ____ me va bien ?', 'robe', 'Este vestido fica bem em mim?'),
        x('Elle achète une ____ légère.', 'robe', 'Ela compra um vestido leve.'),
        x("Les ____ d'été sont en solde.", 'robes', 'Os vestidos de verão estão em liquidação.'),
      ],
      explanation: {
        lead: '**Robe** é "vestido", e não "roupa". Roupa é **vêtements**.',
        blocks: [
          block('Vestido, roupa e roupão', 'Três palavras para não trocar.', [
            ['une **robe**', 'um vestido'],
            ['des **vêtements**', 'roupas'],
            ['une **robe** de chambre', 'um roupão'],
          ]),
        ],
      },
    }),
    s('pantalon', 'noun', {
      definition: 'vêtement qui couvre les deux jambes',
      definitionPt: 'roupa que cobre as duas pernas',
      translationPt: 'calça', english: 'trousers, pants', gender: 'm', topics: ['clothes'],
      examples: [
        x('Mon ____ est mouillé.', 'pantalon', 'Minha calça está molhada.'),
        x('Il cherche un ____ en lin.', 'pantalon', 'Ele procura uma calça de linho.'),
        x('Je plie mes ____ dans la valise.', 'pantalons', 'Eu dobro as minhas calças na mala.'),
      ],
      explanation: {
        lead: '**Pantalon** é "calça" e é masculino, no singular: un pantalon.',
        blocks: [
          block('Uma calça, e não "calças"', 'Mesmo com duas pernas, é uma peça só.', [
            ['**un** pantalon', 'uma calça'],
            ['un **short**', 'um short'],
          ]),
          block('Jeans', 'A palavra é a mesma do inglês.', [
            ['un **jean**', 'uma calça jeans', 'œ̃ dʒin'],
          ]),
        ],
      },
    }),
    s('chaussure', 'noun', {
      definition: "ce qu'on met aux pieds pour marcher",
      definitionPt: 'o que se põe nos pés para andar',
      translationPt: 'sapato', english: 'shoe', gender: 'f', topics: ['clothes'],
      examples: [
        x('Mes ____ sont pleines de sable.', 'chaussures', 'Meus sapatos estão cheios de areia.'),
        x("J'ai perdu une ____ dans l'eau.", 'chaussure', 'Eu perdi um sapato na água.', 'pc'),
        x('Ces ____ me font mal aux pieds.', 'chaussures', 'Estes sapatos machucam os meus pés.'),
      ],
      explanation: {
        lead: '**Chaussure** vale para qualquer calçado. É feminina: une chaussure.',
        blocks: [
          block('Sapato e meia', 'Os nomes são parecidos.', [
            ['une **chaussure**', 'um sapato'],
            ['une **chaussette**', 'uma meia'],
          ]),
          block('Que número você calça?', 'Para sapato, o tamanho se chama pointure.', [
            ['quelle **pointure** ?', 'que número?'],
          ]),
        ],
      },
    }),
    s('vêtement', 'noun', {
      definition: "ce qu'on porte sur le corps, comme une jupe ou un pull",
      definitionPt: 'o que se usa no corpo, como uma saia ou um suéter',
      translationPt: 'roupa', english: 'clothes', gender: 'm', topics: ['clothes'],
      examples: [
        x('Ce ____ se lave à la main.', 'vêtement', 'Esta roupa se lava à mão.'),
        x('Je mets mes ____ dans le placard.', 'vêtements', 'Eu ponho as roupas no armário.'),
        x("Elle achète des ____ d'occasion.", 'vêtements', 'Ela compra roupas usadas.'),
      ],
      explanation: {
        lead: '**Vêtement** é "roupa" e quase sempre aparece no plural.',
        blocks: [
          block('A roupa, as roupas', 'O português diz "minha roupa"; o francês, "minhas roupas".', [
            ['mes **vêtements**', 'a minha roupa'],
            ['un **vêtement**', 'uma peça de roupa'],
          ]),
          block('O chapéu, de novo', 'O **"ê"** esconde o "s" de "veste".', [
            ['un v**ê**tement', 'uma veste'],
          ]),
        ],
      },
    }),
    s('sac', 'noun', {
      definition: 'objet pour porter ses affaires',
      definitionPt: 'objeto para carregar as suas coisas',
      translationPt: 'bolsa, sacola', english: 'bag', gender: 'm', topics: ['clothes'],
      examples: [
        x('Mon ____ est sous la chaise.', 'sac', 'Minha bolsa está embaixo da cadeira.'),
        x('Vous voulez un ____, monsieur ?', 'sac', 'O senhor quer uma sacola?'),
        x('Elle porte deux ____ de fruits.', 'sacs', 'Ela carrega duas sacolas de frutas.'),
      ],
      explanation: {
        lead: '**Sac** serve para bolsa, sacola e mochila. O "c" se ouve: "sák".',
        blocks: [
          block('Qual deles?', 'A palavra seguinte explica.', [
            ['un **sac** à main', 'uma bolsa'],
            ['un **sac** à dos', 'uma mochila'],
            ['un **sac** en plastique', 'uma sacola de plástico'],
          ]),
        ],
      },
    }),
    s('lunettes', 'noun', {
      definition: 'objet avec deux verres, pour mieux voir',
      definitionPt: 'objeto com duas lentes, para ver melhor',
      translationPt: 'óculos', english: 'glasses', gender: 'f', topics: ['clothes', 'health'],
      examples: [
        x('Où sont mes ____ de soleil ?', 'lunettes', 'Onde estão os meus óculos de sol?'),
        x("Il porte des ____ depuis l'école.", 'lunettes', 'Ele usa óculos desde a escola.'),
        x('Tes ____ sont sales.', 'lunettes', 'Seus óculos estão sujos.'),
      ],
      explanation: {
        lead: '**Lunettes** é "óculos", sempre no plural. Por dentro tem **lune** (lua): duas luas de vidro.',
        blocks: [
          block('De sol ou de grau', 'A palavra seguinte explica.', [
            ['des **lunettes** de soleil', 'óculos de sol'],
            ['des **lunettes** de vue', 'óculos de grau'],
          ]),
          block('Um par', 'Para contar, use "paire".', [
            ['une paire de **lunettes**', 'um par de óculos'],
          ]),
        ],
      },
    }),
    s('billet', 'noun', {
      definition: 'papier pour voyager ou entrer ; aussi, argent en papier',
      definitionPt: 'papel para viajar ou entrar; também, dinheiro de papel',
      translationPt: 'passagem, ingresso; nota', english: 'ticket; banknote', gender: 'm', topics: ['transport', 'money'],
      examples: [
        x("J'ai deux ____ pour l'île.", 'billets', 'Eu tenho duas passagens para a ilha.'),
        x('Vous avez un ____ de dix euros ?', 'billet', 'O senhor tem uma nota de dez euros?'),
        x("Gardez votre ____ jusqu'à la sortie.", 'billet', 'Guarde o seu ingresso até a saída.', 'i'),
      ],
      explanation: {
        lead: '**Billet** é passagem, ingresso e nota de dinheiro. Soa "bi-iê".',
        blocks: [
          block('Passagem e nota', 'O contexto separa os dois.', [
            ['un **billet** de train', 'uma passagem de trem'],
            ['un **billet** de vingt', 'uma nota de vinte'],
          ]),
          block('Ônibus e metrô: ticket', 'Para o papelzinho pequeno, a palavra é outra.', [
            ['un **ticket** de métro', 'um bilhete de metrô'],
          ]),
        ],
      },
    }),
    s('banque', 'noun', {
      definition: "entreprise qui garde l'argent des gens",
      definitionPt: 'empresa que guarda o dinheiro das pessoas',
      translationPt: 'banco (de dinheiro)', english: 'bank', gender: 'f', topics: ['money', 'places'],
      examples: [
        x('La ____ ouvre à neuf heures.', 'banque', 'O banco abre às nove horas.'),
        x('Je dois passer à la ____.', 'banque', 'Eu tenho que passar no banco.'),
        x('Les ____ sont fermées demain.', 'banques', 'Os bancos fecham amanhã.'),
      ],
      explanation: {
        lead: '**Banque** é o banco do dinheiro, e é feminina. O banco de sentar é **banc**.',
        blocks: [
          block('Dinheiro ou praça?', 'O som muda no fim: "bãk" e "bã".', [
            ['la **banque**', 'o banco (dinheiro)'],
            ['un **banc**', 'um banco (de praça)'],
          ]),
          block('Caixa eletrônico', 'A palavra para tirar dinheiro na rua.', [
            ['un **distributeur**', 'um caixa eletrônico'],
          ]),
        ],
      },
    }),
    s('client', 'noun', {
      definition: 'personne qui achète ou qui paie un service',
      definitionPt: 'pessoa que compra ou que paga um serviço',
      translationPt: 'cliente', english: 'customer', gender: 'm', topics: ['money', 'work'],
      antonym: ['vendeur', 'vendedor'],
      examples: [
        x('Le ____ attend sa monnaie.', 'client', 'O cliente espera o troco.'),
        x('Cet hôtel a peu de ____ en mai.', 'clients', 'Este hotel tem poucos clientes em maio.'),
        x('Un ____ a oublié ses lunettes.', 'client', 'Um cliente esqueceu os óculos.', 'pc'),
      ],
      explanation: {
        lead: '**Client** é "cliente". O "t" é mudo e o **"en"** soa pelo nariz: "cli-ã".',
        blocks: [
          block('Cliente mulher', 'No feminino, o "t" se ouve.', [
            ['un **client**', 'um cliente'],
            ['une **cliente**', 'uma cliente'],
          ]),
          block('O cliente tem sempre razão', 'O francês diz que ele é rei.', [
            ['le **client** est roi', 'o cliente tem sempre razão'],
          ]),
        ],
      },
    }),
    s('vendeur', 'noun', {
      definition: 'homme qui travaille dans un magasin',
      definitionPt: 'homem que trabalha numa loja',
      translationPt: 'vendedor', english: 'salesman', gender: 'm', topics: ['work', 'money'],
      antonym: ['client', 'cliente'],
      examples: [
        x('Le ____ me montre des chemises.', 'vendeur', 'O vendedor me mostra camisas.'),
        x('Demande le prix au ____.', 'vendeur', 'Pergunte o preço ao vendedor.', 'i'),
        x('Les ____ de glace crient sur la plage.', 'vendeurs', 'Os vendedores de sorvete gritam na praia.'),
      ],
      explanation: {
        lead: '**Vendeur** é "vendedor". O feminino é **vendeuse**.',
        blocks: [
          block('Profissões em "-eur"', 'O feminino troca por **"-euse"**.', [
            ['un vend**eur**', 'um vendedor'],
            ['une vend**euse**', 'uma vendedora'],
          ]),
          block('Chamar o vendedor', 'Não diga "vendeur!". Use a frase educada.', [
            ['**excusez-moi**, monsieur', 'com licença, senhor'],
          ]),
        ],
      },
    }),
    s('taille', 'noun', {
      definition: "dimension d'une personne ou d'un vêtement",
      definitionPt: 'dimensão de uma pessoa ou de uma roupa',
      translationPt: 'tamanho; cintura', english: 'size; waist', gender: 'f', topics: ['clothes', 'health'],
      examples: [
        x('Quelle est votre ____ ?', 'taille', 'Qual é o seu tamanho?'),
        x('Cette chemise existe en grande ____.', 'taille', 'Esta camisa existe em tamanho grande.'),
        x('Ils ont toutes les ____.', 'tailles', 'Eles têm todos os tamanhos.'),
      ],
      explanation: {
        lead: '**Taille** é o tamanho da roupa, a altura da pessoa e a cintura. Soa "tai".',
        blocks: [
          block('Na loja de roupa', 'Três frases que resolvem.', [
            ['quelle **taille** ?', 'que tamanho?'],
            ['une **taille** plus grande', 'um tamanho maior'],
            ['une **taille** plus petite', 'um tamanho menor'],
          ]),
        ],
      },
    }),
    s('couleur', 'noun', {
      definition: 'rouge, bleu ou vert, par exemple',
      definitionPt: 'vermelho, azul ou verde, por exemplo',
      translationPt: 'cor', english: 'color', gender: 'f', topics: ['descriptions'],
      examples: [
        x('De quelle ____ est ton sac ?', 'couleur', 'De que cor é a sua bolsa?'),
        x("L'eau change de ____ à midi.", 'couleur', 'A água muda de cor ao meio-dia.'),
        x("J'aime les ____ de ce marché.", 'couleurs', 'Eu gosto das cores desta feira.'),
      ],
      explanation: {
        lead: '**Couleur** é "cor". O final **"-eur"** é o nosso "-or".',
        blocks: [
          block('Perguntar a cor', 'A pergunta começa com "de".', [
            ['de quelle **couleur** ?', 'de que cor?'],
          ]),
          block('Outra cor, por favor', 'Na loja, quando gostou do modelo.', [
            ["vous l'avez dans une autre **couleur** ?", 'vocês têm em outra cor?'],
          ]),
        ],
      },
    }),
    s('voilà', 'adverb', {
      definition: 'mot pour montrer ou donner quelque chose',
      definitionPt: 'palavra para mostrar ou entregar algo',
      translationPt: 'aqui está, pronto', english: 'here is, there you go', topics: ['communication'],
      synonyms: { voici: 'eis aqui' },
      examples: [
        x('____ votre clé, monsieur.', 'Voilà', 'Aqui está a sua chave, senhor.', 'p', { wrong: ['Très', 'Personne', 'Jamais'] }),
        x("Et ____, c'est fini !", 'voilà', 'E pronto, acabou!', 'p', { wrong: ['personne', 'très', 'où'] }),
        x('____ le bateau qui arrive.', 'Voilà', 'Lá vem o barco.', 'p', { wrong: ['Très', 'Personne', 'Rien'] }),
      ],
      explanation: {
        lead: '**Voilà** é uma palavra-coringa: entrega, mostra e encerra o assunto.',
        blocks: [
          block('Entregar algo', 'O garçom põe o prato na mesa e diz isto.', [
            ['**voilà** !', 'aqui está!'],
          ]),
          block('Concordar ou encerrar', 'Na conversa, é "é isso", "pronto".', [
            ["**voilà**, c'est tout", 'pronto, é só isso'],
          ]),
          block('Acento e pronúncia', 'O **"oi"** soa "uá": "vuá-lá".', [
            ['et **voilà** !', 'e pronto!'],
          ]),
        ],
      },
    }),
    s('serviette', 'noun', {
      definition: 'tissu pour se sécher ; aussi, tissu pour la bouche à table',
      definitionPt: 'tecido para se secar; também, tecido para a boca à mesa',
      translationPt: 'toalha; guardanapo', english: 'towel; napkin', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('Ta ____ est pleine de sable.', 'serviette', 'Sua toalha está cheia de areia.'),
        x('Il manque des ____ dans la salle de bains.', 'serviettes', 'Faltam toalhas no banheiro.'),
        x("Je voudrais une ____, j'ai fait une tache.", 'serviette', 'Eu queria um guardanapo, fiz uma mancha.'),
      ],
      explanation: {
        lead: '**Serviette** é "toalha" no banho e "guardanapo" à mesa. O lugar explica.',
        blocks: [
          block('Banho ou mesa', 'Se houver dúvida, complete.', [
            ['une **serviette** de bain', 'uma toalha de banho'],
            ['une **serviette** en papier', 'um guardanapo de papel'],
          ]),
          block('A toalha de mesa é outra', 'Chama-se nappe.', [
            ['une **nappe**', 'uma toalha de mesa'],
          ]),
        ],
      },
    }),
    s('valise', 'noun', {
      definition: 'bagage avec une poignée, pour les voyages',
      definitionPt: 'bagagem com uma alça, para as viagens',
      translationPt: 'mala', english: 'suitcase', gender: 'f', topics: ['transport'],
      examples: [
        x('Ma ____ pèse vingt kilos.', 'valise', 'Minha mala pesa vinte quilos.'),
        x('Tu as fait ta ____ ?', 'valise', 'Você fez a mala?', 'pc'),
        x('Les ____ sont dans le minibus.', 'valises', 'As malas estão no micro-ônibus.'),
      ],
      explanation: {
        lead: '**Valise** é "mala". Em português antigo, "valise" era a maleta.',
        blocks: [
          block('Fazer a mala', 'Igual ao português.', [
            ['je fais ma **valise**', 'eu faço a minha mala'],
          ]),
          block('Bagagem em geral', 'No aeroporto, a placa usa bagages.', [
            ['les **bagages**', 'a bagagem'],
          ]),
        ],
      },
    }),
    s('ombre', 'noun', {
      definition: 'endroit sans soleil, sous un arbre par exemple',
      definitionPt: 'lugar sem sol, embaixo de uma árvore, por exemplo',
      translationPt: 'sombra', english: 'shade, shadow', gender: 'f', topics: ['nature'],
      antonym: ['soleil', 'sol'],
      examples: [
        x("On déjeune à l'____ du cocotier.", 'ombre', 'A gente almoça na sombra do coqueiro.'),
        x("Il fait trente degrés à l'____.", 'ombre', 'Faz trinta graus na sombra.'),
        x('Le chat joue avec son ____.', 'ombre', 'O gato brinca com a própria sombra.'),
      ],
      explanation: {
        lead: '**Ombre** é "sombra", sem o "s". Começa com o som "õ".',
        blocks: [
          block('Na sombra e no sol', 'Os dois usam **"à"** ou **"au"**.', [
            ["**à l'ombre**", 'na sombra'],
            ['**au soleil**', 'no sol'],
          ]),
        ],
      },
    }),
    s('content', 'adjective', {
      definition: 'qui se sent bien, satisfait',
      definitionPt: 'que se sente bem, satisfeito',
      translationPt: 'contente', english: 'happy, glad', topics: ['feelings'],
      synonyms: { satisfait: 'satisfeito' }, antonym: ['triste', 'triste'],
      examples: [
        x('Je suis ____ de te voir !', 'contente', 'Estou contente em te ver!'),
        x('Le vendeur est ____ de sa journée.', 'content', 'O vendedor está contente com o dia dele.'),
        x("Vous êtes ____ de l'hôtel ?", 'contents', 'Vocês estão contentes com o hotel?'),
      ],
      explanation: {
        lead: '**Content** é "contente". É mais comum no dia a dia do que heureux.',
        blocks: [
          block('Contente com: de', 'O francês diz "contente de".', [
            ['je suis **content de** mon voyage', 'estou contente com a minha viagem'],
          ]),
          block('Homem ou mulher?', 'No feminino, o "t" se ouve.', [
            ['il est **content**', 'ele está contente'],
            ['elle est **contente**', 'ela está contente'],
          ]),
        ],
      },
    }),
    s('heureux', 'adjective', {
      definition: 'plein de joie',
      definitionPt: 'cheio de alegria',
      translationPt: 'feliz', english: 'happy', topics: ['feelings'],
      antonym: ['malheureux', 'infeliz'],
      examples: [
        x('Ils sont ____ ensemble.', 'heureux', 'Eles são felizes juntos.'),
        x("C'est une femme ____.", 'heureuse', 'É uma mulher feliz.'),
        x("Je suis très ____ d'être ici.", 'heureux', 'Estou muito feliz por estar aqui.'),
      ],
      explanation: {
        lead: '**Heureux** é "feliz", uma alegria maior e mais longa que content.',
        blocks: [
          block('Heureux e heureuse', 'O "x" é mudo; no feminino, ouve-se um "z".', [
            ['il est heur**eux**', 'ele é feliz'],
            ['elle est heur**euse**', 'ela é feliz'],
          ]),
          block('Feliz aniversário não usa heureux', 'O francês diz "bom" ou "alegre".', [
            ['**joyeux** anniversaire !', 'feliz aniversário!', 'ʒwajøz‿anivɛʁsɛʁ'],
            ['**bonne** année !', 'feliz ano novo!'],
          ]),
        ],
      },
    }),
    s('gratuit', 'adjective', {
      definition: "qu'on a sans payer",
      definitionPt: 'que se tem sem pagar',
      translationPt: 'grátis', english: 'free', topics: ['money'],
      antonym: ['payant', 'pago'],
      examples: [
        x('Le parking est ____ le soir.', 'gratuit', 'O estacionamento é grátis à noite.'),
        x("L'entrée est ____ pour les enfants.", 'gratuite', 'A entrada é grátis para crianças.'),
        x('Ces cartes de la ville sont ____.', 'gratuites', 'Estes mapas da cidade são grátis.'),
      ],
      explanation: {
        lead: '**Gratuit** é "grátis" ou "gratuito". O "t" se ouve só no feminino.',
        blocks: [
          block('Grátis ou pago', 'As duas palavras das placas.', [
            ["c'est **gratuit**", 'é grátis'],
            ["c'est **payant**", 'é pago'],
          ]),
          block('Não use libre', 'Entrada "libre" é sem restrição, e nem sempre de graça.', [
            ['entrée **gratuite**', 'entrada grátis'],
          ]),
        ],
      },
    }),
    s('élégant', 'adjective', {
      definition: 'bien habillé, avec du goût',
      definitionPt: 'bem-vestido, com bom gosto',
      translationPt: 'elegante', english: 'elegant', topics: ['clothes', 'descriptions'],
      examples: [
        x('Tu es très ____ ce soir.', 'élégant', 'Você está muito elegante hoje à noite.'),
        x("Une dame ____ entre dans l'hôtel.", 'élégante', 'Uma senhora elegante entra no hotel.'),
        x('Ces chapeaux sont ____.', 'élégants', 'Estes chapéus são elegantes.'),
      ],
      explanation: {
        lead: '**Élégant** é "elegante". Tem dois acentos e um "t" mudo no masculino.',
        blocks: [
          block('Masculino e feminino', '"Ê-lê-gã" e "ê-lê-gãt".', [
            ['un homme **élégant**', 'um homem elegante'],
            ['une femme **élégante**', 'uma mulher elegante'],
          ]),
        ],
      },
    }),
    s('léger', 'adjective', {
      definition: 'facile à porter, avec peu de poids',
      definitionPt: 'fácil de carregar, com pouco peso',
      translationPt: 'leve', english: 'light', topics: ['descriptions'],
      antonym: ['lourd', 'pesado'],
      examples: [
        x('Ma valise est ____ cette fois.', 'légère', 'Minha mala está leve desta vez.'),
        x('On prend un repas ____ à midi.', 'léger', 'A gente faz uma refeição leve ao meio-dia.'),
        x('Elle porte des vêtements ____.', 'légers', 'Ela usa roupas leves.'),
      ],
      explanation: {
        lead: '**Léger** é "leve". O "r" é mudo no masculino e se ouve no feminino.',
        blocks: [
          block('Léger e légère', '"Lê-jê" e "lê-jér".', [
            ['un sac **léger**', 'uma bolsa leve'],
            ['une robe **légère**', 'um vestido leve'],
          ]),
          block('Refeição, café e sono leves', 'O sentido é o mesmo do português.', [
            ['un repas **léger**', 'uma refeição leve'],
          ]),
        ],
      },
    }),
    s('court', 'adjective', {
      definition: "qui n'est pas long",
      definitionPt: 'que não é comprido',
      translationPt: 'curto', english: 'short', topics: ['descriptions'],
      antonym: ['long', 'comprido'],
      examples: [
        x('Ce pantalon est trop ____.', 'court', 'Esta calça é curta demais.'),
        x('Elle a les cheveux ____.', 'courts', 'Ela tem cabelo curto.'),
        x('La visite est très ____.', 'courte', 'A visita é muito curta.'),
      ],
      explanation: {
        lead: '**Court** é "curto" para coisas e tempo. Pessoa baixa é petit.',
        blocks: [
          block('Curto ou baixo?', 'Nunca chame uma pessoa de court.', [
            ['une robe **courte**', 'um vestido curto'],
            ['un homme **petit**', 'um homem baixo'],
          ]),
          block('Mesma fala, outro sentido', 'Court, cours e cour soam igual: "cur".', [
            ['un **cours** de français', 'uma aula de francês'],
          ]),
        ],
      },
    }),
    s('large', 'adjective', {
      definition: "qui a une grande distance d'un côté à l'autre",
      definitionPt: 'que tem uma grande distância de um lado ao outro',
      translationPt: 'largo', english: 'wide', topics: ['descriptions'],
      antonym: ['étroit', 'estreito'],
      examples: [
        x('La plage est très ____ ici.', 'large', 'A praia é muito larga aqui.'),
        x('Il porte un pantalon ____.', 'large', 'Ele usa uma calça larga.'),
        x('Ces rues sont ____ et propres.', 'larges', 'Estas ruas são largas e limpas.'),
      ],
      explanation: {
        lead: 'Falso amigo do inglês: **large** é "largo", e não "grande".',
        blocks: [
          block('Largo ou grande?', 'Para tamanho em geral, use grand.', [
            ['une rue **large**', 'uma rua larga'],
            ['une **grande** maison', 'uma casa grande'],
          ]),
          block('Em alto-mar', 'A expressão vale para barcos.', [
            ['au **large**', 'em alto-mar'],
          ]),
        ],
      },
    }),
    s('gros', 'adjective', {
      definition: 'qui a un grand volume',
      definitionPt: 'que tem um grande volume',
      translationPt: 'gordo; grande', english: 'fat; big', topics: ['descriptions'],
      antonym: ['mince', 'magro'],
      examples: [
        x('Le chat du port est très ____.', 'gros', 'O gato do porto é muito gordo.'),
        x('Une ____ pluie arrive de la mer.', 'grosse', 'Uma chuva forte vem do mar.'),
        x('Il porte deux ____ sacs.', 'gros', 'Ele carrega duas bolsas grandes.'),
      ],
      explanation: {
        lead: '**Gros** é "gordo" ou "volumoso". Não é "grosso", que se diz épais.',
        blocks: [
          block('Pessoa ou coisa?', 'Para pessoas, pode ofender. Para coisas, é só tamanho.', [
            ['un **gros** poisson', 'um peixe grande'],
            ['une **grosse** valise', 'uma mala grande'],
          ]),
          block('Beijos!', 'O fim carinhoso de uma mensagem.', [
            ['**gros** bisous', 'beijos'],
          ]),
        ],
      },
    }),
    s('riche', 'adjective', {
      definition: "qui a beaucoup d'argent",
      definitionPt: 'que tem muito dinheiro',
      translationPt: 'rico', english: 'rich', topics: ['money'],
      antonym: ['pauvre', 'pobre'],
      examples: [
        x('Son oncle est très ____.', 'riche', 'O tio dela é muito rico.'),
        x('Les gens ____ ont de grands bateaux.', 'riches', 'As pessoas ricas têm barcos grandes.'),
        x('Cette mer est ____ en poissons.', 'riche', 'Este mar é rico em peixes.'),
      ],
      explanation: {
        lead: '**Riche** é "rico" e "rica", sem mudar. O "ch" soa como em "chá".',
        blocks: [
          block('Rico em: en', 'Para comida e natureza.', [
            ['**riche en** vitamines', 'rico em vitaminas'],
          ]),
          block('Rico e pobre', 'Os dois terminam em "e" e não mudam.', [
            ['une famille **riche**', 'uma família rica'],
            ['une famille **pauvre**', 'uma família pobre'],
          ]),
        ],
      },
    }),
    s('pauvre', 'adjective', {
      definition: "qui n'a pas assez d'argent pour vivre",
      definitionPt: 'que não tem dinheiro suficiente para viver',
      translationPt: 'pobre', english: 'poor', topics: ['money', 'feelings'],
      antonym: ['riche', 'rico'],
      examples: [
        x('Il aide les familles ____.', 'pauvres', 'Ele ajuda as famílias pobres.'),
        x('Mon ____ ami, tu es tout rouge !', 'pauvre', 'Coitado do meu amigo, você está todo vermelho!'),
        x('Ce village était très ____.', 'pauvre', 'Este povoado era muito pobre.', 'im'),
      ],
      explanation: {
        lead: '**Pauvre** é "pobre". O lugar na frase muda o sentido.',
        blocks: [
          block('Depois: sem dinheiro. Antes: coitado', 'A mesma palavra, duas ideias.', [
            ['un homme **pauvre**', 'um homem pobre'],
            ['un **pauvre** homme', 'um pobre coitado'],
          ]),
          block('Coitado!', 'Muito comum na conversa.', [
            ['le **pauvre** !', 'coitado!'],
            ['la **pauvre** !', 'coitada!'],
          ]),
        ],
      },
    }),
  ],
}
