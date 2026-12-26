import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 38: Saint-Louis. The old colonial capital: rusty iron bridge, pirogues, jazz and a hard
// history.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:14'].boss

export const phase38: Phase = {
  id: 'fr:b1:14',
  number: 38,
  cefr: 'B1',
  city: 'Saint-Louis',
  region: 'Senegal',
  arrival: 'A estrada desce até onde o deserto encontra o rio. Uma ponte de ferro antiga leva a uma ilha de varandas gastas, e lá dentro alguém toca trompete.',
  senses: [
    s('vider', 'verb', {
      definition: "enlever tout ce qu'il y a dans quelque chose",
      definitionPt: 'tirar tudo o que há dentro de algo',
      translationPt: 'esvaziar', english: 'to empty', topics: ['actions'],
      antonym: ['remplir', 'encher'],
      examples: [
        x('Les pêcheurs ____ la pirogue.', 'vident', 'Os pescadores esvaziam a piroga.'),
        x("J'ai ____ mon sac sur le lit.", 'vidé', 'Esvaziei a minha bolsa na cama.', 'pc'),
        x('Tu peux ____ la poubelle ?', 'vider', 'Você pode esvaziar o lixo?', 'inf'),
      ],
      explanation: {
        lead: 'De **vide**, "vazio". O contrário é **remplir**.',
        blocks: [
          block('Vazio', 'Igual nos dois gêneros.', [
            ['un verre **vide**', 'um copo vazio'],
          ]),
        ],
      },
    }),
    s('trier', 'verb', {
      definition: 'séparer par sorte',
      definitionPt: 'separar por tipo',
      translationPt: 'separar, selecionar', english: 'to sort', topics: ['actions', 'nature'],
      examples: [
        x('Les femmes ____ les poissons.', 'trient', 'As mulheres separam os peixes.'),
        x("J'ai ____ mes photos du voyage.", 'trié', 'Selecionei as minhas fotos da viagem.', 'pc'),
        x('Il faut ____ les déchets.', 'trier', 'É preciso separar o lixo.', 'inf'),
      ],
      explanation: {
        lead: 'Tem primo na emergência do hospital: a **triagem**.',
        blocks: [
          block('Reciclagem', 'O nome.', [
            ['le **tri** des déchets', 'a separação do lixo'],
          ]),
        ],
      },
    }),
    s('rouiller', 'verb', {
      definition: "devenir rouge-brun à cause de l'eau, pour un métal",
      definitionPt: 'ficar marrom-avermelhado por causa da água, para um metal',
      translationPt: 'enferrujar', english: 'to rust', topics: ['descriptions'],
      examples: [
        x('Le pont ____ doucement.', 'rouille', 'A ponte enferruja devagar.'),
        x('Mon vélo a ____ sous la pluie.', 'rouillé', 'A minha bicicleta enferrujou na chuva.', 'pc'),
        x("L'air de la mer fait ____ les voitures.", 'rouiller', 'O ar do mar faz os carros enferrujarem.', 'inf'),
      ],
      explanation: {
        lead: 'O nome é **la rouille**, a ferrugem.',
        blocks: [
          block('Na sopa', 'Um molho com nome de ferrugem.', [
            ['de la **rouille** avec le poisson', 'molho "rouille" com o peixe'],
          ]),
        ],
      },
    }),
    s('entretenir', 'verb', {
      definition: 'garder en bon état',
      definitionPt: 'manter em bom estado',
      translationPt: 'conservar, manter', english: 'to maintain', topics: ['actions', 'home'],
      examples: [
        x('Il ____ sa trompette chaque soir.', 'entretient', 'Ele cuida do trompete toda noite.'),
        x('Le pont est mal ____.', 'entretenu', 'A ponte está malconservada.'),
        x("Une amitié, ça s'____.", 'entretient', 'Uma amizade se cultiva.'),
      ],
      explanation: {
        lead: 'Falso amigo: não é "entreter", que é **amuser** ou **divertir**.',
        blocks: [
          block('Entrevista', 'O nome engana de novo.', [
            ["un **entretien** d'embauche", 'uma entrevista de emprego'],
          ]),
        ],
      },
    }),
    s('dépendre', 'verb', {
      definition: 'être décidé par autre chose',
      definitionPt: 'ser decidido por outra coisa',
      translationPt: 'depender', english: 'to depend', topics: ['actions'],
      examples: [
        x('Tout ____ du vent.', 'dépend', 'Tudo depende do vento.'),
        x('Le prix ____ de la saison.', 'dépendait', 'O preço dependia da estação.', 'im'),
        x('Je ne veux pas ____ de lui.', 'dépendre', 'Não quero depender dele.', 'inf'),
      ],
      explanation: {
        lead: 'Depender **de**: o francês também usa **de**.',
        blocks: [
          block('A resposta universal', 'Curta.', [
            ['ça **dépend**', 'depende'],
          ]),
        ],
      },
    }),
    s('soit', 'conjunction', {
      definition: "c'est-à-dire, avant un chiffre ou un détail",
      definitionPt: 'isto é, antes de um número ou detalhe',
      translationPt: 'ou seja', english: 'that is', topics: ['communication'],
      examples: [
        x('Mille francs, ____ un euro et demi.', 'soit', 'Mil francos, ou seja, um euro e meio.', 'p', { wrong: ['puisque', 'lorsque', 'pourtant'] }),
        x('Le pont a 127 ans, ____ deux fois mon âge.', 'soit', 'A ponte tem 127 anos, ou seja, duas vezes a minha idade.', 'p', { wrong: ['lorsque', 'puisque', 'pourtant'] }),
        x('On joue trois soirs, ____ neuf heures de jazz.', 'soit', 'A gente toca três noites, ou seja, nove horas de jazz.', 'p', { wrong: ['puisque', 'pourtant', 'lorsque'] }),
      ],
      explanation: {
        lead: 'Em dupla, **soit... soit...** é "ou... ou...": o segundo uso mais comum.',
        blocks: [
          block('Ou isso, ou aquilo', 'A palavra duas vezes.', [
            ['**soit** le bus, **soit** la pirogue', 'ou o ônibus, ou a piroga'],
          ]),
        ],
      },
    }),
    s('fer', 'noun', {
      definition: 'métal gris et dur',
      definitionPt: 'metal cinza e duro',
      translationPt: 'ferro', english: 'iron', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Le pont est en ____.', 'fer', 'A ponte é de ferro.'),
        x('Il a une santé de ____.', 'fer', 'Ele tem uma saúde de ferro.'),
        x('On travaille le ____ quand il est rouge.', 'fer', 'Trabalha-se o ferro quando está vermelho.'),
      ],
      explanation: {
        lead: '**Fer** (ferro) e **faire** (fazer) soam iguais: "fér".',
        blocks: [
          block('Passar roupa', 'O outro ferro.', [
            ['un **fer** à repasser', 'um ferro de passar'],
          ]),
        ],
      },
    }),
    s('acier', 'noun', {
      definition: 'métal très solide fait avec du fer',
      definitionPt: 'metal muito resistente feito com ferro',
      translationPt: 'aço', english: 'steel', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Ces câbles sont en ____.', 'acier', 'Estes cabos são de aço.'),
        x("Elle a des nerfs d'____.", 'acier', 'Ela tem nervos de aço.'),
        x("L'____ rouille moins vite.", 'acier', 'O aço enferruja mais devagar.'),
      ],
      explanation: {
        lead: '**Acier** é "a-siê": o "r" final é mudo.',
        blocks: [
          block('Inoxidável', 'Na cozinha.', [
            ['en **acier** inoxydable', 'de aço inox'],
          ]),
        ],
      },
    }),
    s('pirogue', 'noun', {
      definition: 'bateau long et fin fait dans un arbre',
      definitionPt: 'barco comprido e fino feito de uma árvore',
      translationPt: 'piroga', english: 'pirogue', gender: 'f', topics: ['transport'],
      examples: [
        x('Les ____ sont peintes de toutes les couleurs.', 'pirogues', 'As pirogas são pintadas de todas as cores.'),
        x('La ____ rentre avec le soleil.', 'pirogue', 'A piroga volta com o sol.'),
        x('Dix hommes poussent la ____.', 'pirogue', 'Dez homens empurram a piroga.'),
      ],
      explanation: {
        lead: 'Dizem que o nome do país vem de **sunu gaal**, "nossa piroga" em wolof.',
        blocks: [
          block('Em wolof', 'A língua mais falada do Senegal.', [
            ['la **pirogue** du pêcheur', 'a piroga do pescador'],
          ]),
        ],
      },
    }),
    s('colonie', 'noun', {
      definition: 'pays dominé par un autre pays',
      definitionPt: 'país dominado por outro país',
      translationPt: 'colônia', english: 'colony', gender: 'f', topics: ['time', 'places'],
      examples: [
        x('Le Sénégal était une ____ française.', 'colonie', 'O Senegal era uma colônia francesa.', 'im'),
        x('Saint-Louis administrait la ____.', 'colonie', 'Saint-Louis administrava a colônia.', 'im'),
        x('Les ____ sont devenues des pays libres.', 'colonies', 'As colônias viraram países livres.', 'pc'),
      ],
      explanation: {
        lead: 'Colônia de férias também: **une colonie de vacances**, ou **la colo**.',
        blocks: [
          block('Colônia de férias', 'Fala de criança.', [
            ['partir en **colo**', 'ir para a colônia de férias'],
          ]),
        ],
      },
    }),
    s('esclavage', 'noun', {
      definition: 'fait de traiter des gens comme des objets, sans liberté',
      definitionPt: 'fato de tratar pessoas como objetos, sem liberdade',
      translationPt: 'escravidão', english: 'slavery', gender: 'm', topics: ['time', 'people'],
      antonym: ['liberté', 'liberdade'],
      examples: [
        x("L'____ a marqué cette île.", 'esclavage', 'A escravidão marcou esta ilha.', 'pc'),
        x("On lutte encore contre l'____ moderne.", 'esclavage', 'Ainda se luta contra a escravidão moderna.'),
        x("Ce musée raconte l'____.", 'esclavage', 'Este museu conta a escravidão.'),
      ],
      explanation: {
        lead: 'Masculino, como quase todo **-age**: **un esclavage**.',
        blocks: [
          block('A pessoa', 'Vale para os dois gêneros.', [
            ['un **esclave**, une **esclave**', 'um escravo, uma escrava'],
          ]),
        ],
      },
    }),
    s('colonial', 'adjective', {
      definition: 'du temps où un pays en dominait un autre',
      definitionPt: 'do tempo em que um país dominava outro',
      translationPt: 'colonial', english: 'colonial', topics: ['time', 'descriptions'],
      examples: [
        x('Ces maisons ____ ont cent ans.', 'coloniales', 'Estas casas coloniais têm cem anos.'),
        x('Le passé ____ fait débat.', 'colonial', 'O passado colonial gera debate.'),
        x('Les bâtiments ____ tombent en ruine.', 'coloniaux', 'Os prédios coloniais estão em ruínas.'),
      ],
      explanation: {
        lead: 'Plural masculino **coloniaux**; feminino **coloniales**.',
        blocks: [
          block('A regra do -al', 'Só no masculino.', [
            ['un pays coloni**al**, des pays coloni**aux**', 'um país colonial, países coloniais'],
          ]),
        ],
      },
    }),
    s('gouverneur', 'noun', {
      definition: 'homme qui dirige une région',
      definitionPt: 'homem que dirige uma região',
      translationPt: 'governador', english: 'governor', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ habitait ce palais.', 'gouverneur', 'O governador morava neste palácio.', 'im'),
        x('Un ____ a fait construire le quai.', 'gouverneur', 'Um governador mandou construir o cais.', 'pc'),
        x('Les ____ changeaient souvent.', 'gouverneurs', 'Os governadores mudavam com frequência.', 'im'),
      ],
      explanation: {
        lead: '**-eur** = "-or": **gouverneur**, governador; **couleur**, cor.',
        blocks: [
          block('-eur e -or', 'Um truque de leitura.', [
            ["l'act**eur**, le doct**eur**", 'o ator, o doutor'],
          ]),
        ],
      },
    }),
    s('balcon', 'noun', {
      definition: "petite terrasse devant une fenêtre, à l'étage",
      definitionPt: 'pequeno terraço diante de uma janela, no andar de cima',
      translationPt: 'sacada, varanda', english: 'balcony', gender: 'm', topics: ['home'],
      examples: [
        x('Du linge sèche au ____.', 'balcon', 'Roupa seca na sacada.'),
        x('Elle chante sur son ____.', 'balcon', 'Ela canta na sacada.'),
        x('Les ____ en bois sont fragiles.', 'balcons', 'As sacadas de madeira são frágeis.'),
      ],
      explanation: {
        lead: 'Falso amigo: balcão de loja é **le comptoir**.',
        blocks: [
          block('Dois balcões', 'Sacada ou bar.', [
            ['sur le **balcon**', 'na sacada'],
            ['au **comptoir**', 'no balcão do bar'],
          ]),
        ],
      },
    }),
    s('jazz', 'noun', {
      definition: 'musique née chez les Noirs américains',
      definitionPt: 'música nascida entre os negros americanos',
      translationPt: 'jazz', english: 'jazz', gender: 'm', topics: ['music'],
      examples: [
        x('On joue du ____ sur le quai.', 'jazz', 'Toca-se jazz no cais.'),
        x('Le ____ est revenu en Afrique par ici.', 'jazz', 'O jazz voltou à África por aqui.', 'pc'),
        x('Mon oncle écoute du ____ en cuisinant.', 'jazz', 'O meu tio ouve jazz enquanto cozinha.'),
      ],
      explanation: {
        lead: 'Diga "djaz". Tocar um estilo: **jouer du jazz**.',
        blocks: [
          block('Tocar', 'Instrumento e estilo pedem "du".', [
            ['jouer **du** jazz', 'tocar jazz'],
          ]),
        ],
      },
    }),
    s('festival', 'noun', {
      definition: 'grande fête de musique ou de cinéma, sur plusieurs jours',
      definitionPt: 'grande festa de música ou cinema, em vários dias',
      translationPt: 'festival', english: 'festival', gender: 'm', topics: ['music', 'hobbies'],
      examples: [
        x('Le ____ a lieu en mai.', 'festival', 'O festival acontece em maio.'),
        x("Toute l'île dort peu pendant le ____.", 'festival', 'A ilha inteira dorme pouco durante o festival.'),
        x('Il y a des ____ partout en été.', 'festivals', 'Tem festivais por toda parte no verão.'),
      ],
      explanation: {
        lead: 'Exceção: plural **festivals**, e não "festivaux".',
        blocks: [
          block('O tapete vermelho', 'O de cinema.', [
            ['le **Festival** de Cannes', 'o Festival de Cannes'],
          ]),
        ],
      },
    }),
    s('photographe', 'noun', {
      definition: 'personne qui prend des photos',
      definitionPt: 'pessoa que tira fotos',
      translationPt: 'fotógrafo', english: 'photographer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ attend la bonne lumière.', 'photographe', 'O fotógrafo espera a luz certa.'),
        x('Cette ____ vit à Dakar.', 'photographe', 'Esta fotógrafa mora em Dacar.'),
        x("Un ____ m'a offert mon portrait.", 'photographe', 'Um fotógrafo me deu o meu retrato.', 'pc'),
      ],
      explanation: {
        lead: 'Pessoa: **photographe**. Imagem: **photo**. Aparelho: **appareil photo**.',
        blocks: [
          block('Três fotos', 'Gente, papel, máquina.', [
            ['un **photographe**', 'um fotógrafo'],
            ['un **appareil** photo', 'uma câmera'],
          ]),
        ],
      },
    }),
    s('ouverture', 'noun', {
      definition: "moment où l'on ouvre ; aussi, trou",
      definitionPt: 'momento em que se abre; também, buraco',
      translationPt: 'abertura', english: 'opening', gender: 'f', topics: ['time', 'descriptions'],
      antonym: ['fermeture', 'fechamento'],
      examples: [
        x("L'____ du festival est ce soir.", 'ouverture', 'A abertura do festival é esta noite.'),
        x('Le pont a une ____ pour les bateaux.', 'ouverture', 'A ponte tem uma abertura para os barcos.'),
        x("Quels sont les horaires d'____ ?", 'ouverture', 'Quais são os horários de funcionamento?'),
      ],
      explanation: {
        lead: "De **ouvrir**. Na porta das lojas: **heures d'ouverture**.",
        blocks: [
          block('Na porta', 'Aberto ou fechado.', [
            ['**ouvert** de 9 h à 18 h', 'aberto das 9h às 18h', 'uvɛʁ də nœv œʁ a diz‿ɥit œʁ'],
          ]),
        ],
      },
    }),
    s('réserve', 'noun', {
      definition: "lieu où l'on protège les animaux ; aussi, ce qu'on garde",
      definitionPt: 'lugar onde se protegem os animais; também, o que se guarda',
      translationPt: 'reserva', english: 'nature reserve', gender: 'f', topics: ['nature'],
      examples: [
        x("Trois millions d'oiseaux visitent la ____.", 'réserve', 'Três milhões de aves visitam a reserva.'),
        x('La ____ est fermée à la chasse.', 'réserve', 'A reserva é fechada à caça.'),
        x("On a des ____ d'eau.", 'réserves', 'A gente tem reservas de água.'),
      ],
      explanation: {
        lead: 'Reserva de hotel é **une réservation**.',
        blocks: [
          block('Reserva de quê?', 'Aves ou quarto.', [
            ["une **réserve** d'oiseaux", 'uma reserva de aves'],
            ["une **réservation** d'hôtel", 'uma reserva de hotel'],
          ]),
        ],
      },
    }),
    s('crocodile', 'noun', {
      definition: 'grand reptile aux dents pointues',
      definitionPt: 'grande réptil de dentes pontudos',
      translationPt: 'crocodilo', english: 'crocodile', gender: 'm', topics: ['animals'],
      examples: [
        x("Ce ____ ne dort que d'un œil.", 'crocodile', 'Este crocodilo só dorme com um olho.'),
        x('Un ____ ressemble à un tronc.', 'crocodile', 'Um crocodilo parece um tronco.'),
        x('Les ____ gardent la bouche ouverte.', 'crocodiles', 'Os crocodilos ficam de boca aberta.'),
      ],
      explanation: {
        lead: 'Mesmas lágrimas falsas: **des larmes de crocodile**.',
        blocks: [
          block('Choro falso', 'Igual ao nosso.', [
            ['des larmes de **crocodile**', 'lágrimas de crocodilo'],
          ]),
        ],
      },
    }),
    s('tresse', 'noun', {
      definition: 'cheveux croisés en trois parties',
      definitionPt: 'cabelo cruzado em três partes',
      translationPt: 'trança', english: 'braid', gender: 'f', topics: ['clothes'],
      examples: [
        x('Elle porte de longues ____.', 'tresses', 'Ela usa tranças compridas.'),
        x('Ma ____ a pris quatre heures.', 'tresse', 'A minha trança levou quatro horas.', 'pc'),
        x("Fais-moi une ____, s'il te plaît.", 'tresse', 'Me faça uma trança, por favor.', 'i'),
      ],
      explanation: {
        lead: 'O verbo é **tresser**: cabelo, palha ou pão.',
        blocks: [
          block('Trançar', 'O verbo.', [
            ['**tresser** les cheveux', 'trançar o cabelo'],
          ]),
        ],
      },
    }),
    s('boubou', 'noun', {
      definition: "grand vêtement large d'Afrique de l'Ouest",
      definitionPt: 'roupa larga e comprida da África Ocidental',
      translationPt: 'bubu', english: 'boubou', gender: 'm', topics: ['clothes'],
      examples: [
        x('Il porte son plus beau ____.', 'boubou', 'Ele está usando o seu bubu mais bonito.'),
        x('Ce ____ demande six mètres de tissu.', 'boubou', 'Este bubu exige seis metros de tecido.'),
        x('Le vendredi, les ____ brillent.', 'boubous', 'Na sexta, os bubus brilham.'),
      ],
      explanation: {
        lead: '**Boubou**, plural **boubous**: não entra na turma do "-oux".',
        blocks: [
          block('A turma do -oux', 'São só sete: esta é uma.', [
            ['un bij**ou**, des bij**oux**', 'uma joia, joias'],
          ]),
        ],
      },
    }),
    s('rouillé', 'adjective', {
      definition: 'devenu rouge-brun, pour un métal',
      definitionPt: 'que ficou marrom-avermelhado, para um metal',
      translationPt: 'enferrujado', english: 'rusty', topics: ['descriptions'],
      examples: [
        x('La grille est toute ____.', 'rouillée', 'A grade está toda enferrujada.'),
        x('Mon français est un peu ____.', 'rouillé', 'O meu francês está um pouco enferrujado.'),
        x('Ces clous sont ____.', 'rouillés', 'Estes pregos estão enferrujados.'),
      ],
      explanation: {
        lead: 'Vale para ferro, joelho e idioma.',
        blocks: [
          block('Boa desculpa', 'Depois de férias.', [
            ['je suis **rouillé**', 'estou enferrujado'],
          ]),
        ],
      },
    }),
    s('métallique', 'adjective', {
      definition: 'fait de métal, ou qui sonne comme lui',
      definitionPt: 'feito de metal, ou que soa como ele',
      translationPt: 'metálico', english: 'metallic', topics: ['descriptions'],
      examples: [
        x("C'est un pont ____.", 'métallique', 'É uma ponte metálica.'),
        x('On entend un bruit ____.', 'métallique', 'Ouve-se um barulho metálico.'),
        x('Il a une voix ____ au téléphone.', 'métallique', 'Ele tem uma voz metálica no telefone.'),
      ],
      explanation: {
        lead: '**-ique** = "-ico": **métallique**, metálico. Serve aos dois gêneros.',
        blocks: [
          block('-ique', 'Troca pronta.', [
            ['magn**ifique**, électr**ique**', 'magnífico, elétrico'],
          ]),
        ],
      },
    }),
    s('moyen', 'noun', {
      definition: "façon d'arriver à un but ; au pluriel, argent",
      definitionPt: 'jeito de chegar a um objetivo; no plural, dinheiro',
      translationPt: 'meio, jeito', english: 'means', gender: 'm', topics: ['actions', 'money'],
      examples: [
        x('Il y a toujours un ____.', 'moyen', 'Sempre tem um jeito.'),
        x('La pirogue est le seul ____ de passer.', 'moyen', 'A piroga é o único meio de passar.'),
        x("Je n'ai pas les ____ d'acheter ça.", 'moyens', 'Não tenho condições de comprar isso.'),
      ],
      explanation: {
        lead: '**Avoir les moyens** é ter dinheiro para algo.',
        blocks: [
          block('Transporte', 'O plural do dia a dia.', [
            ['les **moyens** de transport', 'os meios de transporte'],
          ]),
        ],
      },
    }),
    s('intérêt', 'noun', {
      definition: "ce qui donne envie d'en savoir plus ; aussi, avantage",
      definitionPt: 'o que dá vontade de saber mais; também, vantagem',
      translationPt: 'interesse', english: 'interest', gender: 'm', topics: ['feelings', 'money'],
      examples: [
        x('Il écoute avec ____.', 'intérêt', 'Ele ouve com interesse.'),
        x("Quel est l'____ de partir maintenant ?", 'intérêt', 'Qual é a vantagem de partir agora?'),
        x("Elle a beaucoup d'____ : le jazz, la mer...", 'intérêts', 'Ela tem muitos interesses: o jazz, o mar...'),
      ],
      explanation: {
        lead: 'O "^" guarda o "s" que sumiu: **intéresser**, **intérêt**.',
        blocks: [
          block('É bom mesmo!', 'Meia ameaça, meia piada.', [
            ['tu as **intérêt** à venir !', 'é bom você vir mesmo!'],
          ]),
        ],
      },
    }),
    s('élégance', 'noun', {
      definition: 'qualité de ce qui est beau et simple',
      definitionPt: 'qualidade do que é bonito e simples',
      translationPt: 'elegância', english: 'elegance', gender: 'f', topics: ['descriptions', 'clothes'],
      examples: [
        x('Quelle ____, ce boubou !', 'élégance', 'Que elegância, este bubu!'),
        x('Il a perdu avec ____.', 'élégance', 'Ele perdeu com elegância.', 'pc'),
        x("L'____ de Saint-Louis est célèbre.", 'élégance', 'A elegância de Saint-Louis é famosa.'),
      ],
      explanation: {
        lead: '**-ance** = "-ância", sempre feminino.',
        blocks: [
          block('Dupla feminina', 'O adjetivo.', [
            ['**élégant**, **élégante**', 'elegante'],
          ]),
        ],
      },
    }),
    s('voie', 'noun', {
      definition: 'route, chemin ou ligne de train',
      definitionPt: 'estrada, caminho ou linha de trem',
      translationPt: 'via, faixa', english: 'lane, track', gender: 'f', topics: ['transport'],
      examples: [
        x('Le train arrive sur la ____ deux.', 'voie', 'O trem chega na via dois.'),
        x('Cette rue a une seule ____.', 'voie', 'Esta rua tem uma só faixa.'),
        x('On traverse les ____ avec prudence.', 'voies', 'A gente atravessa as linhas com cuidado.'),
      ],
      explanation: {
        lead: '**Voie** (via), **voix** (voz) e **vois** (vejo): "vuá" para todas.',
        blocks: [
          block('Mesmo som', 'Trem ou garganta.', [
            ['la **voie** ferrée', 'a linha de trem'],
            ['une belle **voix**', 'uma bela voz'],
          ]),
        ],
      },
    }),
    s('rail', 'noun', {
      definition: 'longue barre de métal où roule le train',
      definitionPt: 'barra comprida de metal em que o trem roda',
      translationPt: 'trilho', english: 'rail', gender: 'm', topics: ['transport'],
      examples: [
        x("Les ____ s'arrêtent dans le sable.", 'rails', 'Os trilhos acabam na areia.'),
        x('Un ____ manque depuis longtemps.', 'rail', 'Um trilho falta há muito tempo.'),
        x('Des chèvres dorment entre les ____.', 'rails', 'Cabras dormem entre os trilhos.'),
      ],
      explanation: {
        lead: 'Diga "rái", como em **travail**: o "-ail" é "ái".',
        blocks: [
          block('Voltar aos eixos', 'Figurado.', [
            ['remettre sur les **rails**', 'pôr de volta nos trilhos'],
          ]),
        ],
      },
    }),
    s('siège', 'noun', {
      definition: "objet pour s'asseoir ; aussi, bureau principal",
      definitionPt: 'objeto para se sentar; também, escritório principal',
      translationPt: 'assento, sede', english: 'seat', gender: 'm', topics: ['home', 'transport'],
      examples: [
        x('Ce ____ est libre ?', 'siège', 'Este assento está livre?'),
        x('Attache-toi au ____, ça bouge !', 'siège', 'Prenda-se no assento, está balançando!', 'i'),
        x('Les ____ du bus sont jaunes.', 'sièges', 'Os assentos do micro-ônibus são amarelos.'),
      ],
      explanation: {
        lead: '**Siège** é o assento e a sede da empresa: onde ela "se senta".',
        blocks: [
          block('A sede', 'Da empresa.', [
            ['le **siège** social', 'a sede da empresa'],
          ]),
        ],
      },
    }),
    s('classe', 'noun', {
      definition: "groupe d'élèves, ou catégorie",
      definitionPt: 'grupo de alunos, ou categoria',
      translationPt: 'turma, classe', english: 'class', gender: 'f', topics: ['work', 'descriptions'],
      examples: [
        x('On voyage en première ____ !', 'classe', 'A gente viaja de primeira classe!'),
        x('Ma ____ a trente élèves.', 'classe', 'A minha turma tem trinta alunos.'),
        x('Les ____ commencent à huit heures.', 'classes', 'As turmas começam às oito.'),
      ],
      explanation: {
        lead: '**La classe !** sozinho é gíria: "que chique!".',
        blocks: [
          block('Que chique!', 'Quando alguém arrasa.', [
            ['la **classe** !', 'que estilo!'],
          ]),
        ],
      },
    }),
    s('retraite', 'noun', {
      definition: 'temps après la vie de travail',
      definitionPt: 'tempo depois da vida de trabalho',
      translationPt: 'aposentadoria', english: 'retirement', gender: 'f', topics: ['work', 'time'],
      examples: [
        x('Il a pris sa ____ ici.', 'retraite', 'Ele se aposentou aqui.', 'pc'),
        x("La ____, c'est la trompette tous les jours.", 'retraite', 'Aposentadoria é trompete todo dia.'),
        x('Sa ____ est petite, mais elle suffit.', 'retraite', 'A aposentadoria dela é pequena, mas basta.'),
      ],
      explanation: {
        lead: 'Aposentado é **retraité**; aposentar-se, **prendre sa retraite**.',
        blocks: [
          block('Aposentado', 'Estado.', [
            ['être à la **retraite**', 'estar aposentado'],
          ]),
        ],
      },
    }),
    s('système', 'noun', {
      definition: 'ensemble organisé de choses',
      definitionPt: 'conjunto organizado de coisas',
      translationPt: 'sistema', english: 'system', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Le ____ du pont est très ancien.', 'système', 'O sistema da ponte é muito antigo.'),
        x('Ce ____ ne marche pas.', 'système', 'Este sistema não funciona.'),
        x('Les ____ simples durent longtemps.', 'systèmes', 'Os sistemas simples duram muito.'),
      ],
      explanation: {
        lead: '**Le système D** (de **débrouille**) é o jeitinho francês.',
        blocks: [
          block('O jeitinho', 'Consertar com arame.', [
            ['le **système** D', 'o jeitinho', 'lə sistɛm de'],
          ]),
        ],
      },
    }),
    s('cou', 'noun', {
      definition: 'partie du corps entre la tête et les épaules',
      definitionPt: 'parte do corpo entre a cabeça e os ombros',
      translationPt: 'pescoço', english: 'neck', gender: 'm', topics: ['home'],
      examples: [
        x("L'oiseau a un long ____ rose.", 'cou', 'A ave tem um pescoço comprido e rosa.'),
        x("J'ai mal au ____.", 'cou', 'Estou com dor no pescoço.'),
        x('Mets ton foulard autour du ____.', 'cou', 'Ponha o lenço em volta do pescoço.', 'i'),
      ],
      explanation: {
        lead: '**Cou** (pescoço), **coup** (golpe) e **coût** (custo) soam iguais.',
        blocks: [
          block('Até o pescoço', 'De trabalho.', [
            ["jusqu'au **cou**", 'até o pescoço'],
          ]),
        ],
      },
    }),
    s('général', 'adjective', {
      definition: 'qui concerne tout le monde ou presque tout',
      definitionPt: 'que diz respeito a todos ou a quase tudo',
      translationPt: 'geral', english: 'general', topics: ['descriptions'],
      antonym: ['particulier', 'particular'],
      examples: [
        x('En ____, il fait beau.', 'général', 'Em geral, faz tempo bom.'),
        x("L'idée ____ est simple.", 'générale', 'A ideia geral é simples.'),
        x('Il y a eu un rire ____.', 'général', 'Houve uma risada geral.', 'pc'),
      ],
      explanation: {
        lead: '**En général** abre qualquer frase sobre hábitos.',
        blocks: [
          block('Militar também', 'Como nome.', [
            ['le **général** de Gaulle', 'o general de Gaulle'],
          ]),
        ],
      },
    }),
    s('officier', 'noun', {
      definition: 'militaire qui commande',
      definitionPt: 'militar que comanda',
      translationPt: 'oficial', english: 'officer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("L'____ regarde nos papiers.", 'officier', 'O oficial olha os nossos documentos.'),
        x('Un jeune ____ est tombé amoureux ici.', 'officier', 'Um jovem oficial se apaixonou aqui.', 'pc'),
        x('Les ____ mangeaient dans ce salon.', 'officiers', 'Os oficiais comiam neste salão.', 'im'),
      ],
      explanation: {
        lead: 'O adjetivo "oficial" é outro: **officiel**.',
        blocks: [
          block('Dois oficiais', 'Pessoa ou documento.', [
            ['un **officier**', 'um oficial'],
            ['un document **officiel**', 'um documento oficial'],
          ]),
        ],
      },
    }),
    s('bande', 'noun', {
      definition: "groupe d'amis ; aussi, long morceau étroit",
      definitionPt: 'grupo de amigos; também, pedaço comprido e estreito',
      translationPt: 'turma, faixa', english: 'gang, strip', gender: 'f', topics: ['people', 'descriptions'],
      examples: [
        x('Toute la ____ est au concert.', 'bande', 'A turma toda está no show.'),
        x('Une ____ de sable sépare le fleuve de la mer.', 'bande', 'Uma faixa de areia separa o rio do mar.'),
        x("Des ____ d'oiseaux passent.", 'bandes', 'Bandos de aves passam.'),
      ],
      explanation: {
        lead: 'Banda de música é **un groupe**. **Bande** é turma.',
        blocks: [
          block('História em quadrinhos', 'A famosa BD.', [
            ['une **bande** dessinée', 'uma história em quadrinhos'],
          ]),
        ],
      },
    }),
    s('radio', 'noun', {
      definition: "appareil où l'on écoute musique et informations",
      definitionPt: 'aparelho em que se ouvem música e notícias',
      translationPt: 'rádio', english: 'radio', gender: 'f', topics: ['music', 'communication'],
      examples: [
        x('La ____ marche toute la journée.', 'radio', 'O rádio fica ligado o dia todo.'),
        x("J'ai entendu ça à la ____.", 'radio', 'Ouvi isso no rádio.', 'pc'),
        x('Deux ____ parlent en même temps.', 'radios', 'Dois rádios falam ao mesmo tempo.'),
      ],
      explanation: {
        lead: 'Feminino: **la radio**. No hospital, é a radiografia.',
        blocks: [
          block('No hospital', 'O mesmo nome.', [
            ['passer une **radio**', 'tirar uma radiografia'],
          ]),
        ],
      },
    }),
    s('trompette', 'noun', {
      definition: "instrument brillant où l'on souffle fort",
      definitionPt: 'instrumento brilhante em que se sopra forte',
      translationPt: 'trompete', english: 'trumpet', gender: 'f', topics: ['music'],
      examples: [
        x('Sa ____ réveille les voisins.', 'trompette', 'O trompete dele acorda os vizinhos.'),
        x('Demba joue de la ____ sur le pont.', 'trompette', 'O Demba toca trompete na ponte.'),
        x('Les ____ répondent aux tambours.', 'trompettes', 'Os trompetes respondem aos tambores.'),
      ],
      explanation: {
        lead: 'Feminino: **la trompette**. O músico é **un trompettiste**.',
        blocks: [
          block('Nariz arrebitado', '"Nariz em trombeta".', [
            ['un nez en **trompette**', 'um nariz arrebitado'],
          ]),
        ],
      },
    }),
    s('clarinette', 'noun', {
      definition: 'instrument noir et long au son doux',
      definitionPt: 'instrumento preto e comprido de som suave',
      translationPt: 'clarinete', english: 'clarinet', gender: 'f', topics: ['music'],
      examples: [
        x('La ____ pleure, la trompette rit.', 'clarinette', 'O clarinete chora, o trompete ri.'),
        x('Il a oublié sa ____ dans le taxi.', 'clarinette', 'Ele esqueceu o clarinete no táxi.', 'pc'),
        x('Une ____ demande du souffle.', 'clarinette', 'Um clarinete exige fôlego.'),
      ],
      explanation: {
        lead: 'Outro instrumento feminino em **-ette**.',
        blocks: [
          block('Trio feminino', 'Todos masculinos em português.', [
            ['la **flûte**, la **clarinette**, la **trompette**', 'a flauta, o clarinete, o trompete'],
          ]),
        ],
      },
    }),
    s('fameux', 'adjective', {
      definition: 'très connu ; aussi, très bon',
      definitionPt: 'muito conhecido; também, muito bom',
      translationPt: 'famoso', english: 'famous', topics: ['descriptions'],
      synonyms: { célèbre: 'famoso' },
      examples: [
        x('Voilà le ____ pont !', 'fameux', 'Eis a famosa ponte!'),
        x('Ta soupe est ____ !', 'fameuse', 'A sua sopa está ótima!'),
        x('Où sont ces ____ crocodiles ?', 'fameux', 'Onde estão esses famosos crocodilos?'),
      ],
      explanation: {
        lead: 'Antes do nome é "o tal famoso". Gente famosa: **célèbre**.',
        blocks: [
          block('Nada de mais', 'Com "pas".', [
            ["ce n'est pas **fameux**", 'não é grande coisa'],
          ]),
        ],
      },
    }),
    s('charmant', 'adjective', {
      definition: 'très agréable, qui plaît',
      definitionPt: 'muito agradável, que agrada',
      translationPt: 'encantador', english: 'charming', topics: ['descriptions'],
      examples: [
        x('Quelle ville ____ !', 'charmante', 'Que cidade encantadora!'),
        x('Ton oncle est ____.', 'charmant', 'O seu tio é encantador.'),
        x('On loge dans un hôtel ____.', 'charmant', 'A gente se hospeda num hotel encantador.'),
      ],
      explanation: {
        lead: 'Meio ironia também: **charmant !**, "que beleza!".',
        blocks: [
          block('O príncipe', 'Dos contos.', [
            ['le prince **charmant**', 'o príncipe encantado'],
          ]),
        ],
      },
    }),
    s('humidité', 'noun', {
      definition: "présence d'eau dans l'air ou les murs",
      definitionPt: 'presença de água no ar ou nas paredes',
      translationPt: 'umidade', english: 'humidity', gender: 'f', topics: ['nature'],
      examples: [
        x("L'____ mange les murs.", 'humidité', 'A umidade come as paredes.'),
        x('Avec cette ____, rien ne sèche.', 'humidité', 'Com esta umidade, nada seca.'),
        x("Il y a une tache d'____ au plafond.", 'humidité', 'Tem uma mancha de umidade no teto.'),
      ],
      explanation: {
        lead: 'O adjetivo é **humide**. O **h** é mudo.',
        blocks: [
          block('Previsão', 'Do tempo.', [
            ['un temps **humide**', 'um tempo úmido'],
          ]),
        ],
      },
    }),
    s('patrimoine', 'noun', {
      definition: 'ce que nos ancêtres nous ont laissé',
      definitionPt: 'o que os nossos antepassados nos deixaram',
      translationPt: 'patrimônio', english: 'heritage', gender: 'm', topics: ['time', 'places'],
      examples: [
        x("L'île est au ____ mondial.", 'patrimoine', 'A ilha é patrimônio mundial.'),
        x('Ces chansons sont notre ____.', 'patrimoine', 'Estas canções são o nosso patrimônio.'),
        x('Il faut sauver ce ____.', 'patrimoine', 'É preciso salvar este patrimônio.'),
      ],
      explanation: {
        lead: 'Em setembro, a França abre palácios de graça.',
        blocks: [
          block('Entrada grátis', 'Um fim de semana por ano.', [
            ['les Journées du **patrimoine**', 'as Jornadas do Patrimônio'],
          ]),
        ],
      },
    }),
    s('délabré', 'adjective', {
      definition: 'en très mauvais état, pour une maison',
      definitionPt: 'em muito mau estado, para uma casa',
      translationPt: 'caindo aos pedaços', english: 'run-down', topics: ['descriptions', 'home'],
      synonyms: { abîmé: 'estragado' },
      examples: [
        x('La maison est ____, mais belle.', 'délabrée', 'A casa está caindo aos pedaços, mas é bonita.'),
        x('Un hôtel ____ attend son sauveur.', 'délabré', 'Um hotel caindo aos pedaços espera o seu salvador.'),
        x('Les murs ____ ont du charme.', 'délabrés', 'As paredes desgastadas têm charme.'),
      ],
      explanation: {
        lead: 'Só para prédio, móvel ou saúde. Para gente cansada, **crevé**.',
        blocks: [
          block('Morto de cansaço', 'Gíria.', [
            ['je suis **crevé**', 'estou morto de cansaço'],
          ]),
        ],
      },
    }),
    s('restaurer', 'verb', {
      definition: 'remettre un vieux bâtiment ou objet en bon état',
      definitionPt: 'pôr de novo em bom estado um prédio ou objeto antigo',
      translationPt: 'restaurar', english: 'to restore', topics: ['actions', 'work'],
      examples: [
        x('On ____ cette maison depuis dix ans.', 'restaure', 'Restaura-se esta casa há dez anos.'),
        x('Il a ____ un vieux piano.', 'restauré', 'Ele restaurou um piano velho.', 'pc'),
        x('La ville veut ____ le quai.', 'restaurer', 'A cidade quer restaurar o cais.', 'inf'),
      ],
      explanation: {
        lead: 'O **restaurant** nasceu daí: um caldo que "restaurava" as forças.',
        blocks: [
          block('Origem saborosa', 'A mesma raiz.', [
            ['un **restaurant**', 'um restaurante'],
          ]),
        ],
      },
    }),
    s('disque', 'noun', {
      definition: 'objet rond où la musique est gravée',
      definitionPt: 'objeto redondo em que a música é gravada',
      translationPt: 'disco', english: 'record', gender: 'm', topics: ['music'],
      examples: [
        x('Ce ____ a fait danser tout Dakar.', 'disque', 'Este disco fez Dacar inteira dançar.', 'pc'),
        x('Il range ses ____ par couleur.', 'disques', 'Ele arruma os discos por cor.'),
        x("Remets le ____, s'il te plaît !", 'disque', 'Ponha o disco de novo, por favor!', 'i'),
      ],
      explanation: {
        lead: '**Changer de disque** é mudar de assunto.',
        blocks: [
          block('Muda o disco!', 'Igual ao nosso.', [
            ['change de **disque** !', 'vira o disco!'],
          ]),
        ],
      },
    }),
    s('chauffeur', 'noun', {
      definition: 'personne qui conduit pour son travail',
      definitionPt: 'pessoa que dirige por profissão',
      translationPt: 'motorista', english: 'driver', gender: 'm', topics: ['work', 'transport'],
      examples: [
        x('Le ____ connaît une chanson par village.', 'chauffeur', 'O motorista conhece uma canção por vilarejo.'),
        x("Demandez au ____ de s'arrêter.", 'chauffeur', 'Peça ao motorista que pare.', 'i'),
        x("Les ____ attendent sous l'arbre.", 'chauffeurs', 'Os motoristas esperam debaixo da árvore.'),
      ],
      explanation: {
        lead: 'Profissional: **chauffeur**. Quem está ao volante: **conducteur**.',
        blocks: [
          block('Dois motoristas', 'Emprego ou volante.', [
            ['un **chauffeur** de taxi', 'um motorista de táxi'],
            ['le **conducteur** de la voiture', 'o motorista do carro'],
          ]),
        ],
      },
    }),
    s('musical', 'adjective', {
      definition: 'qui concerne la musique',
      definitionPt: 'que diz respeito à música',
      translationPt: 'musical', english: 'musical', topics: ['music', 'descriptions'],
      examples: [
        x("C'est une soirée ____.", 'musicale', 'É uma noite musical.'),
        x("Il a l'oreille ____.", 'musicale', 'Ele tem ouvido musical.'),
        x('On joue à un jeu ____.', 'musical', 'A gente joga um jogo musical.'),
      ],
      explanation: {
        lead: 'Plural masculino **musicaux**, como **coloniaux**.',
        blocks: [
          block('Com cadeiras', 'A brincadeira.', [
            ['les chaises **musicales**', 'a dança das cadeiras'],
          ]),
        ],
      },
    }),
    s('action', 'noun', {
      definition: "ce qu'on fait",
      definitionPt: 'o que se faz',
      translationPt: 'ação', english: 'action', gender: 'f', topics: ['actions'],
      examples: [
        x('Une bonne ____ par jour, dit ma tante.', 'action', 'Uma boa ação por dia, diz a minha tia.'),
        x("J'aime les films d'____.", 'action', 'Gosto de filmes de ação.'),
        x('Ses ____ parlent pour lui.', 'actions', 'As ações dele falam por ele.'),
      ],
      explanation: {
        lead: 'Também na bolsa: **une action** é uma ação da empresa.',
        blocks: [
          block('No cinema', 'O diretor grita outra coisa.', [
            ['moteur... **action** !', 'câmera... ação!'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p("Je n'ai pas les moyens", {
      definition: 'quand une chose est trop chère pour moi',
      definitionPt: 'O hotel da praça custa o seu orçamento do mês.',
      translationPt: 'não tenho condições', english: "I can't afford it", topics: ['money'],
      example: { text: "Cet hôtel est superbe, mais je n'ai pas les ____.", answer: 'moyens', wrong: ['moyen', 'mois', 'moins'], pt: 'Este hotel é magnífico, mas não tenho condições.' },
      explanation: {
        lead: '**Les moyens**, no plural, são os recursos: o dinheiro.',
        blocks: [
          block('Gíria do bolso', 'Sem um tostão.', [
            ['je suis **fauché**', 'estou duro'],
          ]),
        ],
      },
    }),
    p('Ça me donne envie de danser', {
      definition: 'quand une musique fait bouger',
      definitionPt: 'O trompete começa, e o seu pé também.',
      translationPt: 'me dá vontade de dançar', english: 'It makes me want to dance', topics: ['music', 'feelings'],
      example: { text: "J'adore ce son, ça me donne ____ de danser !", answer: 'envie', wrong: ['envies', 'avis', 'ennui'], pt: 'Adoro este som, me dá vontade de dançar!' },
      explanation: {
        lead: 'Troque o fim: **ça me donne envie de** partir, manger, chanter...',
        blocks: [
          block('Só a vontade', 'Diante da vitrine.', [
            ['ça donne **envie** !', 'dá vontade!'],
          ]),
        ],
      },
    }),
    p('En plein air', {
      definition: 'dehors, pas dans un bâtiment',
      definitionPt: 'O palco fica no cais, sem teto.',
      translationPt: 'ao ar livre', english: 'in the open air', topics: ['places', 'music'],
      example: { text: 'Le concert est en plein ____.', answer: 'air', wrong: ['aire', 'hier', 'ère'], pt: 'O show é ao ar livre.' },
      explanation: {
        lead: '**Plein** é "cheio": em pleno ar, em plena rua, em plena noite.',
        blocks: [
          block('Em pleno...', 'O mesmo molde.', [
            ['en **pleine** nuit', 'em plena noite'],
          ]),
        ],
      },
    }),
    p('Ça tombe à pic', {
      definition: 'quand une chose arrive juste au bon moment',
      definitionPt: 'Você está com fome, e a vizinha chega com arroz de peixe.',
      translationPt: 'veio na hora certa', english: "That's perfect timing", topics: ['time', 'feelings'],
      example: { text: 'Tu as une clé ? Ça tombe à ____ !', answer: 'pic', wrong: ['pique', 'pie', 'pied'], pt: 'Você tem uma chave? Veio na hora certa!' },
      explanation: {
        lead: '**À pic** é "a pino", em linha reta: cai exatamente no lugar.',
        blocks: [
          block('Do mesmo jeito', 'Mais simples.', [
            ['ça tombe **bien** !', 'que bom, veio a calhar!'],
          ]),
        ],
      },
    }),
    p('Faire la sourde oreille', {
      definition: 'ne pas vouloir entendre',
      definitionPt: 'Você pede silêncio, e o vizinho continua a festa.',
      translationPt: 'fazer-se de surdo', english: 'to turn a deaf ear', topics: ['communication'],
      example: { text: 'Je lui demande mon argent, et il fait la sourde ____.', answer: 'oreille', wrong: ['oreiller', 'oreilles', 'abeille'], pt: 'Peço o meu dinheiro, e ele se faz de surdo.' },
      explanation: {
        lead: '"Fazer a orelha surda". **Sourd**, surdo; **sourde**, surda.',
        blocks: [
          block('Surdo', 'Com comparação.', [
            ['**sourd** comme un pot', 'surdo como uma porta'],
          ]),
        ],
      },
    }),
    p('Quelle ambiance !', {
      definition: 'quand une fête est très vivante',
      definitionPt: 'A rua inteira dança, até a polícia.',
      translationPt: 'que clima! que animação!', english: 'What an atmosphere!', topics: ['feelings', 'music'],
      example: { text: 'Tout le monde chante, quelle ____ !', answer: 'ambiance', wrong: ['ambulance', 'alliance', 'abeille'], pt: 'Todo mundo canta, que animação!' },
      explanation: {
        lead: "**Mettre l'ambiance** é animar a festa.",
        blocks: [
          block('Animado', 'O adjetivo falado.', [
            ['**ambiance** garantie', 'animação garantida'],
          ]),
        ],
      },
    }),
    p('Tu connais la chanson', {
      definition: 'quand une histoire se répète toujours',
      definitionPt: 'Ele promete, esquece, pede desculpa...',
      translationPt: 'você já conhece essa história', english: 'You know how it goes', topics: ['communication', 'music'],
      example: { text: 'Demain, demain... tu connais la ____.', answer: 'chanson', wrong: ['chansons', 'chausson', 'chance'], pt: 'Amanhã, amanhã... você já conhece essa história.' },
      explanation: {
        lead: "A mesma canção de sempre. Variante: **c'est toujours la même chanson**.",
        blocks: [
          block('Conhecer', 'Lugar, pessoa, música.', [
            ['je **connais** cette chanson', 'conheço esta música'],
          ]),
        ],
      },
    }),
    p("On ne refait pas l'histoire", {
      definition: 'quand le passé ne peut plus changer',
      definitionPt: 'Diante do palácio, alguém suspira: "e se...?"',
      translationPt: 'não se muda o passado', english: "You can't rewrite history", topics: ['time'],
      example: { text: "On ne refait pas l'____, mais on peut la raconter.", answer: 'histoire', wrong: ['histoires', 'horaire', 'victoire'], pt: 'Não se muda o passado, mas a gente pode contá-lo.' },
      explanation: {
        lead: '**Refaire** é fazer de novo.',
        blocks: [
          block('Com "se"', 'O clássico francês.', [
            ['avec des **si**, on mettrait Paris en bouteille', 'se "se" valesse, tudo se resolvia'],
          ]),
        ],
      },
    }),
    p("C'est de famille", {
      definition: 'quand un trait passe des parents aux enfants',
      definitionPt: 'O avô, o pai e o neto têm o mesmo riso.',
      translationPt: 'é de família', english: 'It runs in the family', topics: ['family'],
      example: { text: "Il chante faux, comme son père : c'est de ____.", answer: 'famille', wrong: ['familles', 'familier', 'femme'], pt: 'Ele canta desafinado, como o pai: é de família.' },
      explanation: {
        lead: 'Vale para o nariz, a voz e a teimosia.',
        blocks: [
          block('Parecido', 'A semelhança.', [
            ['tu **ressembles** à ta mère', 'você se parece com a sua mãe'],
          ]),
        ],
      },
    }),
    p("Ça ne date pas d'hier", {
      definition: 'quand une chose est très ancienne',
      definitionPt: 'A ponte range, a varanda balança, o disco chia.',
      translationPt: 'isso não é de hoje', english: "It's nothing new", topics: ['time'],
      example: { text: "Ce pont ne date pas d'____.", answer: 'hier', wrong: ['air', 'avant-hier', 'hiver'], pt: 'Esta ponte não é de hoje.' },
      explanation: {
        lead: '**Dater de** é "ser de" uma época.',
        blocks: [
          block('De quando é?', 'Diante de um monumento.', [
            ['ça **date** de quand ?', 'de quando é isso?'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('saint-louis-pirogue', 'Le départ des pirogues', {
      cefr: 'B1',
      summaryPt: 'Na praia dos pescadores: empurrar a piroga, os peixes e o convite para o almoço',
      topics: ['transport', 'food'],
      dialogue: {
        scene: 'Des pêcheurs ont besoin de bras pour pousser leur bateau.',
        scenePt: 'Os pescadores precisam de braços para empurrar o barco.',
        partner: { name: 'Pape, pêcheur', icon: '🎣' },
        turns: [
          { speaker: 'them', text: "Eh, l'ami au bus jaune ! Viens pousser !", pt: 'Ei, amigo do ônibus amarelo! Venha empurrar!' },
          { speaker: 'you', text: "J'arrive ! Les ____ sont peintes de toutes les couleurs.", answer: 'pirogues', wrong: ['pirogue', 'pièges', 'pierres'], pt: 'Já vou! As pirogas são pintadas de todas as cores.' },
          { speaker: 'them', text: "C'est ma femme qui choisit les couleurs. Un, deux, trois !", pt: 'É a minha esposa que escolhe as cores. Um, dois, três!' },
          { speaker: 'you', text: "Oh, c'est lourd ! Dix hommes poussent la ____. Normalement !", answer: 'pirogue', wrong: ['pirogues', 'piège', 'pierre'], pt: 'Ah, é pesada! Dez homens empurram a piroga. Normalmente!' },
          { speaker: 'them', text: 'Avec toi, ça fait neuf et demi. Bravo !', pt: 'Com você, são nove e meio. Parabéns!' },
          { speaker: 'you', text: "Et les poissons ? Qui s'en occupe ?", pt: 'E os peixes? Quem cuida deles?', wrong: ['Et les poissons ? Qui se les occupe ?', "Et les poissons ? Qui s'y occupe ?", "Et les poisons ? Qui s'en occupe ?"] },
          { speaker: 'them', text: 'Ma mère et mes sœurs. Regarde comme elles sont rapides.', pt: 'A minha mãe e as minhas irmãs. Olhe como são rápidas.' },
          { speaker: 'you', text: 'Les femmes ____ les poissons. Et les petits ?', answer: 'trient', wrong: ['trions', 'triez', 'triions'], pt: 'As mulheres separam os peixes. E os pequenos?' },
          { speaker: 'them', text: 'Pour le chat. Tu manges chez nous à midi !', pt: 'Para o gato. Você almoça lá em casa ao meio-dia!' },
          { speaker: 'you', text: "Oh, merci ! J'ai très faim.", pt: 'Ah, obrigado! Estou com muita fome.', wrong: ['Oh, merci ! Je suis très faim.', "Oh, merci ! J'ai très femme.", 'Oh, merci ! Je très faim.'] },
          { speaker: 'them', text: 'Chez nous, on mange dans le même plat.', pt: 'Lá em casa, a gente come no mesmo prato.' },
          { speaker: 'you', text: "Parfait, j'ai une grande cuillère !", pt: 'Perfeito, tenho uma colher grande!', wrong: ["Parfait, j'ai un grand cuillère !", "Parfaite, j'ai une grande cuillère !", 'Parfait, je suis une grande cuillère !'] },
        ],
      },
    }),
    frenchDialogue('saint-louis-balcon', 'La maison au balcon', {
      cefr: 'B1',
      summaryPt: 'Na casa velha da ilha: a restauração, a varanda e o preço da reforma',
      topics: ['home', 'time'],
      dialogue: {
        scene: "Une dame t'invite à visiter sa vieille maison.",
        scenePt: 'Uma senhora convida você para visitar a sua casa antiga.',
        partner: { name: 'Madame Fall, propriétaire', icon: '🏚️' },
        turns: [
          { speaker: 'them', text: 'Entrez, mais attention à la troisième marche.', pt: 'Entre, mas cuidado com o terceiro degrau.' },
          { speaker: 'you', text: 'Merci, madame. Quelle ville ____ !', answer: 'charmante', wrong: ['charmant', 'charmants', 'charrette'], pt: 'Obrigado, senhora. Que cidade encantadora!' },
          { speaker: 'them', text: 'Et ma maison ? Dites la vérité.', pt: 'E a minha casa? Diga a verdade.' },
          { speaker: 'you', text: 'La maison est ____, mais belle.', answer: 'délabrée', wrong: ['délabré', 'délabrés', 'départ'], pt: 'A casa está caindo aos pedaços, mas é bonita.' },
          { speaker: 'them', text: 'Comme moi ! Un gouverneur a dormi ici, vous savez.', pt: 'Como eu! Um governador dormiu aqui, sabia?' },
          { speaker: 'you', text: 'Vraiment ? Et ça, sur le mur ?', pt: 'É mesmo? E isto, na parede?', wrong: ['Vraiment ? Et ça, sous le mur ?', 'Vrai ? Et ce, sur le mur ?', 'Vraiment ? Et ça, sur la mur ?'] },
          { speaker: 'them', text: "L'eau du fleuve. Chaque année, elle monte un peu.", pt: 'A água do rio. A cada ano, ela sobe um pouco.' },
          { speaker: 'you', text: 'Avec cette ____, rien ne sèche. Et le balcon ?', answer: 'humidité', wrong: ['humidités', 'huile', 'huître'], pt: 'Com esta umidade, nada seca. E a sacada?' },
          { speaker: 'them', text: 'Ne marchez pas dessus ! Regardez-le seulement.', pt: 'Não pise nela! Só olhe.' },
          { speaker: 'you', text: 'Compris. Les ____ en bois sont fragiles.', answer: 'balcons', wrong: ['balcon', 'ballons', 'baleines'], pt: 'Entendido. As sacadas de madeira são frágeis.' },
          { speaker: 'them', text: 'Je le répare planche par planche, avec ma retraite.', pt: 'Eu a conserto tábua por tábua, com a minha aposentadoria.' },
          { speaker: 'you', text: 'Il faut sauver ce ____. Bravo, madame Fall !', answer: 'patrimoine', wrong: ['patrimoines', 'patron', 'patin'], pt: 'É preciso salvar este patrimônio. Parabéns, senhora Fall!' },
          { speaker: 'them', text: 'Tenez, un marteau. Le patrimoine a besoin de bras !', pt: 'Tome, um martelo. O patrimônio precisa de braços!' },
        ],
      },
    }),
    frenchDialogue('saint-louis-oiseaux', "Trois millions d'oiseaux", {
      cefr: 'B1',
      summaryPt: 'Na reserva: os pelicanos, o crocodilo que parece tronco e a foto perdida',
      topics: ['animals', 'nature'],
      dialogue: {
        scene: "Tu visites la réserve d'oiseaux en barque.",
        scenePt: 'Você visita a reserva de aves de barco.',
        partner: { name: 'Aïssatou, garde de la réserve', icon: '🦩' },
        turns: [
          { speaker: 'them', text: 'Assieds-toi au milieu, et parle doucement.', pt: 'Sente-se no meio e fale baixo.' },
          { speaker: 'you', text: "D'accord. L'oiseau a un long ____ rose. C'est un flamant ?", answer: 'cou', wrong: ['cous', 'coup', 'coq'], pt: 'Certo. A ave tem um pescoço comprido e rosa. É um flamingo?' },
          { speaker: 'them', text: 'Un flamant rose, oui. Et là, des pélicans.', pt: 'Um flamingo, sim. E ali, pelicanos.' },
          { speaker: 'you', text: 'Il y en a combien ici ?', pt: 'Quantos há aqui?', wrong: ['Il y a combien en ici ?', 'Il en a combien ici ?', 'Il y en a comment ici ?'] },
          { speaker: 'them', text: "En hiver, trois millions. Ils arrivent d'Europe.", pt: 'No inverno, três milhões. Eles vêm da Europa.' },
          { speaker: 'you', text: 'Et ce tronc, là, il bouge ?', pt: 'E aquele tronco ali, está se mexendo?', wrong: ['Et cette tronc, là, elle bouge ?', 'Et ce trompe, là, il bouge ?', 'Et ce tronc, là, il bouger ?'] },
          { speaker: 'them', text: "Ce n'est pas un tronc. Garde tes mains dans la barque.", pt: 'Não é um tronco. Fique com as mãos dentro do barco.' },
          { speaker: 'you', text: "Aïe ! Ce ____ ne dort que d'un œil.", answer: 'crocodile', wrong: ['crocodiles', 'crime', 'croisière'], pt: 'Ai! Este crocodilo só dorme com um olho.' },
          { speaker: 'them', text: 'Il est vieux et bien nourri. Prends ta photo !', pt: 'Ele é velho e bem alimentado. Tire a sua foto!' },
          { speaker: 'you', text: 'Trop tard, il est parti !', pt: 'Tarde demais, ele foi embora!', wrong: ['Trop tard, il est partir !', 'Trop tard, il a parti !', 'Très tard, il est parti !'] },
          { speaker: 'them', text: 'Parti ? Non. Il est sous la barque.', pt: 'Embora? Não. Está debaixo do barco.' },
          { speaker: 'you', text: "La ____ est fermée à la chasse. Et aux touristes aussi, j'espère !", answer: 'réserve', wrong: ['réserves', 'reste', 'recette'], pt: 'A reserva é fechada à caça. E a turistas também, espero!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Tonton Demba joue sur le pont, et il te demande de chanter avec lui.',
      scenePt: 'O Tio Demba toca na ponte e pede que você cante com ele.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Tu m'écoutes depuis dix minutes. Tu chantes ?", pt: 'Você está me ouvindo há dez minutos. Você canta?' },
        { speaker: 'you', text: 'Moi ? Je chante faux, comme mon père.', pt: 'Eu? Canto desafinado, como o meu pai.', wrong: ['Moi ? Je chante fausse, comme mon père.', 'Moi ? Je chanter faux, comme mon père.', 'Me ? Je chante faux, comme mon père.'] },
        { speaker: 'them', text: "Ici, chanter faux, c'est une nouvelle note. Tu aimes le jazz ?", pt: 'Aqui, cantar desafinado é uma nota nova. Gosta de jazz?' },
        { speaker: 'you', text: 'Oui ! Mon oncle écoute du ____ en cuisinant.', answer: 'jazz', wrong: ['jambe', 'jardin', 'jasmin'], pt: 'Gosto! O meu tio ouve jazz enquanto cozinha.' },
        { speaker: 'them', text: 'Un homme bien. Et ma trompette, elle te plaît ?', pt: 'Um homem de bem. E o meu trompete, agrada a você?' },
        { speaker: 'you', text: 'Elle est belle ! Sa ____ réveille les voisins.', answer: 'trompette', wrong: ['trompettes', 'troupeau', 'triomphe'], pt: 'É bonito! O trompete dele acorda os vizinhos.' },
        { speaker: 'them', text: 'Et les pêcheurs, et les pélicans. Personne ne se plaint !', pt: 'E os pescadores, e os pelicanos. Ninguém reclama!' },
        { speaker: 'you', text: "J'adore ce son, ça me donne ____ de danser !", answer: 'envie', wrong: ['envies', 'avis', 'ennui'], pt: 'Adoro este som, me dá vontade de dançar!' },
        { speaker: 'them', text: 'Alors danse ! Le pont a vu pire.', pt: 'Então dance! A ponte já viu coisa pior.' },
        { speaker: 'you', text: 'Il est solide, au moins ? Le pont ____ doucement.', answer: 'rouille', wrong: ['rouiller', 'rouillons', 'rouillez'], pt: 'Ela é firme, pelo menos? A ponte enferruja devagar.' },
        { speaker: 'them', text: 'Comme mes genoux. Mais il tient depuis 1897 !', pt: 'Como os meus joelhos. Mas aguenta desde 1897!' },
        { speaker: 'you', text: 'Le pont est en ____. Et vous, Demba ?', answer: 'fer', wrong: ['fers', 'feu', 'ferme'], pt: 'A ponte é de ferro. E o senhor, Demba?' },
        { speaker: 'them', text: 'Moi, je suis en musique. Ça ne rouille pas.', pt: 'Eu sou de música. Não enferruja.' },
        { speaker: 'you', text: "Voilà le ____ pont ! Je l'ai vu en photo, avec vous dessus !", answer: 'fameux', wrong: ['fameuse', 'fameuses', 'famille'], pt: 'Eis a famosa ponte! Eu a vi em foto, com o senhor em cima!' },
        { speaker: 'them', text: "C'est mon meilleur côté : de loin. Et au festival, tu viens ?", pt: 'É o meu melhor lado: de longe. E ao festival, você vem?' },
        { speaker: 'you', text: "Bien sûr ! Toute l'île dort peu pendant le ____.", answer: 'festival', wrong: ['festivals', 'fête', 'feuille'], pt: 'Claro! A ilha inteira dorme pouco durante o festival.' },
        { speaker: 'them', text: 'On dormira en juin. Un, deux, trois, quatre !', pt: 'A gente dorme em junho. Um, dois, três, quatro!' },
      ],
    },
    {
      scene: "Tonton Demba te raconte l'histoire de l'île, assis au bord du fleuve.",
      scenePt: 'O Tio Demba conta a você a história da ilha, sentado à beira do rio.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Tu vois cette maison rose ? Regarde bien la petite porte.', pt: 'Está vendo aquela casa cor-de-rosa? Olhe bem a portinha.' },
        { speaker: 'you', text: "Oui. Elle donne sur l'eau.", pt: 'Estou. Ela dá para a água.', wrong: ['Oui. Elle donne sur la eau.', "Oui. Il donne sur l'eau.", "Oui. Elle donne de l'eau."] },
        { speaker: 'them', text: 'Des gens sortaient par là, et ne revenaient jamais.', pt: 'Pessoas saíam por ali e nunca voltavam.' },
        { speaker: 'you', text: "L'____ a marqué cette île. Je ne savais pas.", answer: 'esclavage', wrong: ['esclavages', 'esclave', 'espace'], pt: 'A escravidão marcou esta ilha. Eu não sabia.' },
        { speaker: 'them', text: 'Il faut le dire, même quand la musique est belle.', pt: 'É preciso dizer, mesmo quando a música é bonita.' },
        { speaker: 'you', text: 'Merci de me le dire. Et ce palais ?', pt: 'Obrigado por me dizer. E este palácio?', wrong: ['Merci de le me dire. Et ce palais ?', 'Merci de me le dis. Et ce palais ?', 'Merci pour me le dire. Et cette palais ?'] },
        { speaker: 'them', text: 'Celui du chef de la colonie. Il avait trente serviteurs.', pt: 'O do chefe da colônia. Ele tinha trinta criados.' },
        { speaker: 'you', text: "Les ____ changeaient souvent. C'était quand ?", answer: 'gouverneurs', wrong: ['gouverneur', 'gourdes', 'gorges'], pt: 'Os governadores mudavam com frequência. Quando foi isso?' },
        { speaker: 'them', text: "Jusqu'en 1960. J'avais sept ans, on a dansé trois jours !", pt: 'Até 1960. Eu tinha sete anos, dançamos três dias!' },
        { speaker: 'you', text: 'Les ____ sont devenues des pays libres. Quelle fête !', answer: 'colonies', wrong: ['colonie', 'colonnes', 'couronnes'], pt: 'As colônias viraram países livres. Que festa!' },
        { speaker: 'them', text: 'Libres, et sans souliers ! Mais libres.', pt: 'Livres, e sem sapatos! Mas livres.' },
        { speaker: 'you', text: 'Et le jazz, il est arrivé comment ici ?', pt: 'E o jazz, como chegou aqui?', wrong: ['Et le jazz, il a arrivé comment ici ?', 'Et le jazz, il est arrivé combien ici ?', 'Et la jazz, elle est arrivé comment ici ?'] },
        { speaker: 'them', text: "Avec les soldats noirs d'Amérique. Il rentrait à la maison.", pt: 'Com os soldados negros da América. Estava voltando para casa.' },
        { speaker: 'you', text: "C'est beau. On ne refait pas l'____, mais on peut la raconter.", answer: 'histoire', wrong: ['histoires', 'horaire', 'victoire'], pt: 'É bonito. Não se muda o passado, mas a gente pode contá-lo.' },
        { speaker: 'them', text: "Et la jouer ! C'est pour ça que je monte sur le pont.", pt: 'E tocá-la! É por isso que eu subo na ponte.' },
        { speaker: 'you', text: 'Je peux vous prendre en photo ? Le ____ attend la bonne lumière.', answer: 'photographe', wrong: ['photographes', 'phrase', 'phare'], pt: 'Posso tirar uma foto do senhor? O fotógrafo espera a luz certa.' },
        { speaker: 'them', text: 'Elle est là, la bonne lumière. Et la mauvaise, on la joue aussi.', pt: 'Ela está aí, a luz certa. E a ruim, a gente toca também.' },
      ],
    },
    {
      scene: 'La trompette de Tonton Demba ne marche plus, une heure avant le concert !',
      scenePt: 'O trompete do Tio Demba parou de funcionar, uma hora antes do show!',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Catastrophe ! Je souffle, et rien ne sort !', pt: 'Catástrofe! Eu sopro, e não sai nada!' },
        { speaker: 'you', text: "Calmez-vous. Vous l'avez nettoyée hier ?", pt: 'Acalme-se. O senhor o limpou ontem?', wrong: ["Calmez-vous. Vous l'avez nettoyer hier ?", "Calme-vous. Vous l'avez nettoyée hier ?", 'Calmez-vous. Vous avez la nettoyée hier ?'] },
        { speaker: 'them', text: 'Euh... Hier, il y avait un bon poisson.', pt: 'É... Ontem tinha um peixe muito bom.' },
        { speaker: 'you', text: 'Montrez-moi. Il y a quelque chose dedans !', pt: 'Me mostre. Tem alguma coisa dentro!', wrong: ['Montrez-me. Il y a quelque chose dedans !', 'Montrez-moi. Il y a quelque chose dans !', 'Montrez-moi. Il est quelque chose dedans !'] },
        { speaker: 'them', text: 'Dedans ? Un oiseau ? Un euro ?', pt: 'Dentro? Um passarinho? Um euro?' },
        { speaker: 'you', text: "L'____ du festival est ce soir. Il faut faire vite !", answer: 'ouverture', wrong: ['ouvertures', 'ouvrier', 'outil'], pt: 'A abertura do festival é esta noite. É preciso ser rápido!' },
        { speaker: 'them', text: 'Je sais ! Trois cents personnes, et le maire !', pt: 'Eu sei! Trezentas pessoas, e o prefeito!' },
        { speaker: 'you', text: 'Il y a toujours un ____. Vous avez un fil de fer ?', answer: 'moyen', wrong: ['moyens', 'moment', 'mode'], pt: 'Sempre tem um jeito. O senhor tem um arame?' },
        { speaker: 'them', text: "Sur le pont, on n'a que ça !", pt: 'Na ponte, é só o que tem!' },
        { speaker: 'you', text: "Je tire doucement... C'est une chaussette !", pt: 'Estou puxando devagar... É uma meia!', wrong: ["Je tire doucement... C'est un chaussette !", "Je tire doucement... C'est une chaussure de nuit !", "Je tirer doucement... C'est une chaussette !"] },
        { speaker: 'them', text: "Ah ! C'était pour jouer moins fort, la nuit.", pt: 'Ah! Era para tocar mais baixo, à noite.' },
        { speaker: 'you', text: 'Demba ! Soit vous dormez, soit vous jouez !', pt: 'Demba! Ou o senhor dorme, ou toca!', wrong: ['Demba ! Soit vous dormez, soit vous jouer !', 'Demba ! Sois vous dormez, sois vous jouez !', 'Demba ! Vous soit dormez, vous soit jouez !'] },
        { speaker: 'them', text: 'Les deux ! Vite, au quai ! Tu portes la caisse ?', pt: 'Os dois! Rápido, para o cais! Você leva a caixa?' },
        { speaker: 'you', text: 'Oui ! Une bonne ____ par jour, dit ma tante.', answer: 'action', wrong: ['actions', 'acteur', 'acier'], pt: 'Levo! Uma boa ação por dia, diz a minha tia.' },
        { speaker: 'them', text: 'Non, on la remplit ! Écoute-moi ce son !', pt: 'Não, a gente a enche! Ouça só este som!' },
        { speaker: 'you', text: 'Tout le monde chante, quelle ____ ! Même le maire danse !', answer: 'ambiance', wrong: ['ambulance', 'alliance', 'abeille'], pt: 'Todo mundo canta, que animação! Até o prefeito dança!' },
        { speaker: 'them', text: "Et toute l'île saura que ma chaussette est célèbre !", pt: 'E a ilha inteira vai saber que a minha meia é famosa!' },
      ],
    },
  ],
}
