import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 26: Mont-Tremblant. The ski resort: slopes, gear, falls, sore knees and the chalet
// fireplace.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:02'].boss

export const phase26: Phase = {
  id: 'fr:b1:02',
  number: 26,
  cefr: 'B1',
  city: 'Mont-Tremblant',
  region: 'Canadá',
  arrival: 'Neve até a janela, pistas iluminadas e cheiro de lenha. Você nunca esquiou na vida, e a monitora já está rindo.',
  senses: [
    s('skier', 'verb', {
      definition: 'descendre une montagne avec deux planches aux pieds',
      definitionPt: 'descer uma montanha com duas pranchas nos pés',
      translationPt: 'esquiar', english: 'to ski', topics: ['sports'],
      examples: [
        x("Elle ____ depuis l'âge de trois ans.", 'skie', 'Ela esquia desde os três anos.'),
        x("Je n'ai jamais ____ de ma vie.", 'skié', 'Eu nunca esquiei na vida.', 'pc'),
        x('On ira ____ demain matin.', 'skier', 'A gente vai esquiar amanhã de manhã.', 'inf'),
      ],
      explanation: {
        lead: '**Skier** é "esquiar". Diga "ski-ê", sem o "e" na frente.',
        blocks: [
          block('O esporte', 'O verbo "faire" também serve.', [
            ['faire du **ski**', 'esquiar'],
          ]),
        ],
      },
    }),
    s('freiner', 'verb', {
      definition: 'aller moins vite avec une voiture ou des skis',
      definitionPt: 'ir mais devagar com um carro ou com esquis',
      translationPt: 'frear', english: 'to brake', topics: ['transport', 'sports'],
      antonym: ['accélérer', 'acelerar'],
      examples: [
        x('____ ! Il y a un arbre !', 'Freine', 'Freie! Tem uma árvore!', 'i'),
        x('Comment on fait pour ____ ?', 'freiner', 'Como se faz para frear?', 'inf'),
        x('Il a ____ trop tard.', 'freiné', 'Ele freou tarde demais.', 'pc'),
      ],
      explanation: {
        lead: '**Freiner** vem de **frein**, o freio.',
        blocks: [
          block('O freio', 'Repare no "ein", nasal.', [
            ['le **frein** à main', 'o freio de mão'],
          ]),
        ],
      },
    }),
    s('geler', 'verb', {
      definition: 'devenir de la glace',
      definitionPt: 'virar gelo',
      translationPt: 'congelar, gear', english: 'to freeze', topics: ['nature'],
      antonym: ['fondre', 'derreter'],
      examples: [
        x('Le lac ____ en décembre.', 'gèle', 'O lago congela em dezembro.'),
        x('Il a ____ cette nuit.', 'gelé', 'Geou esta noite.', 'pc'),
        x('Ferme la porte, on ____ ici !', 'gèle', 'Feche a porta, a gente está congelando aqui!', 'i'),
      ],
      explanation: {
        lead: 'No singular, o "e" ganha acento: je **gèle**, nous **gelons**.',
        blocks: [
          block('Que frio!', 'Exagero de todo inverno.', [
            ['je **gèle** !', 'estou congelando!'],
          ]),
        ],
      },
    }),
    s('fondre', 'verb', {
      definition: 'devenir liquide avec la chaleur',
      definitionPt: 'virar líquido com o calor',
      translationPt: 'derreter', english: 'to melt', topics: ['nature'],
      antonym: ['geler', 'congelar'],
      examples: [
        x('La neige ____ au soleil.', 'fond', 'A neve derrete no sol.'),
        x('Le chocolat a ____ dans ma poche.', 'fondu', 'O chocolate derreteu no meu bolso.', 'pc'),
        x('Au printemps, tout ____.', 'fondra', 'Na primavera, tudo vai derreter.', 'f'),
      ],
      explanation: {
        lead: '**Fondre** é "derreter". A **fondue**, de queijo, é a "derretida".',
        blocks: [
          block('O prato', 'Agora o nome faz sentido.', [
            ['une **fondue** au fromage', 'uma fondue de queijo'],
          ]),
        ],
      },
    }),
    s('dépasser', 'verb', {
      definition: 'passer devant une personne ou une voiture',
      definitionPt: 'passar na frente de uma pessoa ou de um carro',
      translationPt: 'ultrapassar, passar de', english: 'to pass, to exceed', topics: ['transport', 'actions'],
      examples: [
        x("Une enfant de six ans m'a ____ !", 'dépassé', 'Uma menina de seis anos me ultrapassou!', 'pc'),
        x('Ne ____ pas la limite.', 'dépassez', 'Não ultrapasse o limite.', 'i'),
        x('Ça ____ mon budget.', 'dépasse', 'Isso passa do meu orçamento.'),
      ],
      explanation: {
        lead: '**Dépasser** é passar de um ponto, na estrada ou na vida.',
        blocks: [
          block('É demais para mim', 'Uso figurado.', [
            ['ça me **dépasse**', 'isso está além da minha compreensão'],
          ]),
        ],
      },
    }),
    s('entraîner', 'verb', {
      definition: "préparer quelqu'un pour un sport",
      definitionPt: 'preparar alguém para um esporte',
      translationPt: 'treinar', english: 'to train', topics: ['sports'],
      examples: [
        x("Elle ____ l'équipe junior.", 'entraîne', 'Ela treina a equipe júnior.'),
        x("Je m'____ deux fois par semaine.", 'entraîne', 'Eu treino duas vezes por semana.'),
        x("Il s'est ____ tout l'hiver.", 'entraîné', 'Ele treinou o inverno inteiro.', 'pc'),
      ],
      explanation: {
        lead: "Quem treina os outros **entraîne**; quem treina **s'entraîne**.",
        blocks: [
          block('Eu treino', 'Para o seu próprio treino, use o "se".', [
            ["je m'**entraîne**", 'eu treino'],
            ["j'**entraîne** mon frère", 'eu treino o meu irmão'],
          ]),
        ],
      },
    }),
    s('équiper', 'verb', {
      definition: 'donner tout le matériel nécessaire',
      definitionPt: 'dar todo o material necessário',
      translationPt: 'equipar', english: 'to equip', topics: ['actions', 'sports'],
      examples: [
        x('On vous ____ en dix minutes.', 'équipe', 'A gente equipa vocês em dez minutos.'),
        x('Ce magasin ____ tout le groupe.', 'équipera', 'Esta loja vai equipar o grupo inteiro.', 'f'),
        x('Ils sont bien ____ pour le froid.', 'équipés', 'Eles estão bem equipados para o frio.'),
      ],
      explanation: {
        lead: '**Équiper** é "equipar". Com "se", é preparar o próprio material.',
        blocks: [
          block('Cozinha montada', 'Aparece nos anúncios de aluguel.', [
            ['une cuisine **équipée**', 'uma cozinha equipada'],
          ]),
        ],
      },
    }),
    s('déraper', 'verb', {
      definition: "glisser sans pouvoir s'arrêter",
      definitionPt: 'deslizar sem conseguir parar',
      translationPt: 'derrapar', english: 'to skid', topics: ['transport'],
      examples: [
        x('La voiture a ____ sur la glace.', 'dérapé', 'O carro derrapou no gelo.', 'pc'),
        x('Attention, ça ____ !', 'dérape', 'Cuidado, aqui derrapa!'),
        x("J'ai peur de ____.", 'déraper', 'Tenho medo de derrapar.', 'inf'),
      ],
      explanation: {
        lead: '**Déraper** é "derrapar". Também se usa para uma conversa que sai do controle.',
        blocks: [
          block('Um deslize', 'No sentido figurado.', [
            ['la soirée a **dérapé**', 'a noite saiu do controle'],
          ]),
        ],
      },
    }),
    s('accélérer', 'verb', {
      definition: 'aller plus vite',
      definitionPt: 'ir mais rápido',
      translationPt: 'acelerar', english: 'to speed up', topics: ['transport'],
      antonym: ['freiner', 'frear'],
      examples: [
        x("N'____ pas dans les virages !", 'accélère', 'Não acelere nas curvas!', 'i'),
        x('Le bus ____ sur la route vide.', 'accélère', 'O ônibus acelera na estrada vazia.'),
        x('Mon cœur a ____.', 'accéléré', 'O meu coração acelerou.', 'pc'),
      ],
      explanation: {
        lead: '**Accélérer** é "acelerar". O segundo "é" vira "è" quando o fim é mudo: j\'accél**è**re.',
        blocks: [
          block('Mais rápido!', 'Pedido comum.', [
            ['**accélère** un peu !', 'acelera um pouco!'],
          ]),
        ],
      },
    }),
    s('se blesser', 'verb', {
      definition: 'se faire mal, avec du sang ou une fracture',
      definitionPt: 'se fazer mal, com sangue ou fratura',
      translationPt: 'se machucar, se ferir', english: 'to get hurt', topics: ['health'],
      examples: [
        x("Il s'est ____ au bras.", 'blessé', 'Ele se machucou no braço.', 'pc'),
        x('Ne te ____ pas !', 'blesse', 'Não se machuque!', 'i'),
        x('Beaucoup de gens se ____ ici.', 'blessent', 'Muita gente se machuca aqui.'),
      ],
      explanation: {
        lead: '**Se blesser** é "se ferir". Falso amigo de "abençoar", que o inglês diz **bless**.',
        blocks: [
          block('Uma ferida', 'O substantivo.', [
            ['une **blessure** au bras', 'uma ferida no braço'],
          ]),
        ],
      },
    }),
    s('tordre', 'verb', {
      definition: 'tourner une chose ou une partie du corps trop fort',
      definitionPt: 'virar demais uma coisa ou uma parte do corpo',
      translationPt: 'torcer', english: 'to twist', topics: ['health', 'actions'],
      examples: [
        x('Je me suis ____ la cheville.', 'tordu', 'Eu torci o tornozelo.', 'pc'),
        x('Il ____ le métal à la main.', 'tord', 'Ele torce o metal com a mão.'),
        x('Tu vas te ____ le bras.', 'tordre', 'Você vai torcer o braço.', 'inf'),
      ],
      explanation: {
        lead: '**Tordre** é "torcer" um pano ou um pé. Torcer por um time é **supporter**.',
        blocks: [
          block('Morrer de rir', 'O corpo também torce de riso.', [
            ["c'est à se **tordre** de rire", 'é de rolar de rir'],
          ]),
        ],
      },
    }),
    s('se méfier', 'verb', {
      definition: 'ne pas faire confiance',
      definitionPt: 'não ter confiança',
      translationPt: 'desconfiar, tomar cuidado', english: 'to be wary', topics: ['feelings'],
      antonym: ['faire confiance', 'confiar'],
      examples: [
        x('____-toi de la piste noire.', 'Méfie', 'Tome cuidado com a pista preta.', 'i'),
        x('Je me ____ des gens trop gentils.', 'méfie', 'Eu desconfio de gente boazinha demais.'),
        x('Tu devrais te ____ de la glace.', 'méfier', 'Você deveria tomar cuidado com o gelo.', 'inf'),
      ],
      explanation: {
        lead: '**Se méfier de** é desconfiar. O contrário é **faire confiance à**.',
        blocks: [
          block('De quem?', 'Sempre com "de".', [
            ['je me **méfie** de lui', 'eu desconfio dele'],
          ]),
        ],
      },
    }),
    s('auparavant', 'adverb', {
      definition: 'avant ce moment',
      definitionPt: 'antes deste momento',
      translationPt: 'antes, anteriormente', english: 'previously', topics: ['time'],
      synonyms: { avant: 'antes' }, antonym: ['ensuite', 'em seguida'],
      examples: [
        x("Je n'avais jamais vu la neige ____.", 'auparavant', 'Eu nunca tinha visto neve antes.', 'im', { wrong: ['demain', 'ensuite', 'bientôt'] }),
        x('Deux jours ____, il pleuvait.', 'auparavant', 'Dois dias antes, estava chovendo.', 'im', { wrong: ['ensuite', 'demain', 'bientôt'] }),
        x("____, c'était un petit village.", 'Auparavant', 'Antes, era uma aldeia pequena.', 'im', { wrong: ['Bientôt', 'Demain', 'Ensuite'] }),
      ],
      explanation: {
        lead: '**Auparavant** esconde **avant** dentro. É mais elegante e vem sozinho.',
        blocks: [
          block('Avant ou auparavant?', 'O primeiro pede algo depois dele.', [
            ['**avant** le dîner', 'antes do jantar'],
            ['deux ans **auparavant**', 'dois anos antes'],
          ]),
        ],
      },
    }),
    s('suffisamment', 'adverb', {
      definition: "assez, autant qu'il faut",
      definitionPt: 'bastante, tanto quanto é preciso',
      translationPt: 'suficientemente', english: 'enough', topics: ['descriptions'],
      synonyms: { assez: 'bastante' },
      examples: [
        x('Tu as mangé ____ ?', 'suffisamment', 'Você comeu o suficiente?', 'pc', { wrong: ['bruyamment', 'seulement', 'également'] }),
        x("Il n'y a pas ____ de neige.", 'suffisamment', 'Não há neve suficiente.', 'p', { wrong: ['seulement', 'lentement', 'vraiment'] }),
        x('Tu es ____ habillé ?', 'suffisamment', 'Você está agasalhado o suficiente?', 'p', { wrong: ['rarement', 'également', 'dernièrement'] }),
      ],
      explanation: {
        lead: 'Diga "sufizamã": o **-amment** soa "amã", sem "n".',
        blocks: [
          block('-amment', 'Outros com o mesmo som.', [
            ['**évidemment**', 'evidentemente'],
            ['**couramment**', 'fluentemente'],
          ]),
        ],
      },
    }),
    s('dessous', 'adverb', {
      definition: 'dans une position plus basse, sous une chose',
      definitionPt: 'em posição mais baixa, sob uma coisa',
      translationPt: 'embaixo', english: 'underneath', topics: ['places'],
      antonym: ['dessus', 'em cima'],
      examples: [
        x('Mets un pull en ____.', 'dessous', 'Ponha um suéter por baixo.', 'i', { wrong: ['dessus', 'devant', 'ailleurs'] }),
        x("Regarde sous le lit, c'est ____.", 'dessous', 'Olhe debaixo da cama, está embaixo.', 'i', { wrong: ['dessus', 'devant', 'dehors'] }),
        x("L'étage du ____ est vide.", 'dessous', 'O andar de baixo está vazio.', 'p', { wrong: ['devant', 'dehors', 'dedans'] }),
      ],
      explanation: {
        lead: 'Só um som separa os dois: **dessous** com "u", **dessus** com biquinho.',
        blocks: [
          block('Embaixo e em cima', 'Treine a boca.', [
            ["c'est **dessous**", 'está embaixo', 'sɛ dəsu'],
            ["c'est **dessus**", 'está em cima', 'sɛ dəsy'],
          ]),
        ],
      },
    }),
    s('là-dessus', 'adverb', {
      definition: 'sur cette chose ; aussi, sur ce sujet',
      definitionPt: 'em cima dessa coisa; também, sobre esse assunto',
      translationPt: 'em cima disso, sobre isso', english: 'on that', topics: ['places', 'communication'],
      examples: [
        x('Ne monte pas ____ !', 'là-dessus', 'Não suba nisso aí!', 'i', { wrong: ['là-dedans', 'dedans', 'partout'] }),
        x('Assieds-toi ____.', 'là-dessus', 'Sente-se aí em cima.', 'i', { wrong: ['partout', 'là-dedans', 'dedans'] }),
        x("Je suis d'accord ____.", 'là-dessus', 'Concordo com isso.', 'p', { wrong: ['là-bas', 'dehors', 'là-dedans'] }),
      ],
      explanation: {
        lead: '**Là-dessus** vale para um lugar e para um assunto.',
        blocks: [
          block('Família do "là"', 'Três lugares.', [
            ['**là-dessus**', 'aí em cima'],
            ['**là-dedans**', 'aí dentro'],
            ['**là-bas**', 'lá longe'],
          ]),
        ],
      },
    }),
    s('ski', 'noun', {
      definition: "longue planche qu'on met au pied pour glisser sur la neige",
      definitionPt: 'prancha longa que se põe no pé para deslizar na neve',
      translationPt: 'esqui', english: 'ski', gender: 'm', topics: ['sports'],
      examples: [
        x('Mes ____ sont trop longs.', 'skis', 'Os meus esquis são compridos demais.'),
        x('Le ____ coûte cher.', 'ski', 'O esqui custa caro.'),
        x("J'ai perdu un ____ dans la descente.", 'ski', 'Perdi um esqui na descida.', 'pc'),
      ],
      explanation: {
        lead: '**Ski** é o objeto e o esporte: o francês não põe "e" antes.',
        blocks: [
          block('Os sapatos', 'Pesados e apertados.', [
            ['des chaussures de **ski**', 'botas de esqui'],
          ]),
        ],
      },
    }),
    s('piste', 'noun', {
      definition: 'chemin préparé pour glisser, rouler ou atterrir',
      definitionPt: 'caminho preparado para deslizar, rodar ou pousar',
      translationPt: 'pista', english: 'slope, track', gender: 'f', topics: ['sports', 'places'],
      examples: [
        x('La ____ verte est la plus facile.', 'piste', 'A pista verde é a mais fácil.'),
        x('Il a pris la ____ noire par erreur.', 'piste', 'Ele pegou a pista preta por engano.', 'pc'),
        x('Les ____ ouvrent à neuf heures.', 'pistes', 'As pistas abrem às nove.'),
      ],
      explanation: {
        lead: '**Piste** é "pista": de neve, de avião, de detetive.',
        blocks: [
          block('As cores da neve', 'Da mais fácil à mais difícil.', [
            ['**verte**, **bleue**, **rouge**, **noire**', 'verde, azul, vermelha, preta'],
          ]),
        ],
      },
    }),
    s('gant', 'noun', {
      definition: 'vêtement pour la main',
      definitionPt: 'roupa para a mão',
      translationPt: 'luva', english: 'glove', gender: 'm', topics: ['clothes'],
      examples: [
        x("J'ai perdu un ____.", 'gant', 'Perdi uma luva.', 'pc'),
        x('Mets tes ____, il fait moins vingt.', 'gants', 'Ponha as luvas, está menos vinte.', 'i'),
        x('Ce ____ est encore mouillé.', 'gant', 'Esta luva ainda está molhada.'),
      ],
      explanation: {
        lead: '**Gant** é só um som nasal: "gã". Uma luva também serve de elogio.',
        blocks: [
          block('Cair como uma luva', 'Igualzinho ao português.', [
            ['ça me va comme un **gant**', 'cai como uma luva em mim'],
          ]),
        ],
      },
    }),
    s('écharpe', 'noun', {
      definition: "long tissu chaud qu'on porte autour du cou",
      definitionPt: 'tecido comprido e quente que se usa em volta do pescoço',
      translationPt: 'cachecol', english: 'scarf', gender: 'f', topics: ['clothes'],
      examples: [
        x('Ma grand-mère a fait cette ____.', 'écharpe', 'A minha avó fez este cachecol.', 'pc'),
        x('Mets une ____ !', 'écharpe', 'Ponha um cachecol!', 'i'),
        x('Les ____ sont en promotion.', 'écharpes', 'Os cachecóis estão em promoção.'),
      ],
      explanation: {
        lead: 'O **é-** no começo muitas vezes esconde um "s": **écharpe** é prima de "echarpe".',
        blocks: [
          block('Cachecol ou lenço?', 'Um esquenta, o outro enfeita.', [
            ['une **écharpe** en laine', 'um cachecol de lã'],
            ['un **foulard** en soie', 'um lenço de seda'],
          ]),
        ],
      },
    }),
    s('flocon', 'noun', {
      definition: 'petit morceau de neige qui tombe du ciel',
      definitionPt: 'pedacinho de neve que cai do céu',
      translationPt: 'floco', english: 'flake', gender: 'm', topics: ['nature'],
      examples: [
        x('Un ____ tombe sur mon nez.', 'flocon', 'Um floco cai no meu nariz.'),
        x('De gros ____ couvrent la route.', 'flocons', 'Flocos grandes cobrem a estrada.'),
        x('Chaque ____ est unique.', 'flocon', 'Cada floco é único.'),
      ],
      explanation: {
        lead: '**Flocon** é "floco" de neve e também de aveia.',
        blocks: [
          block('No café da manhã', 'Os flocos que se comem.', [
            ["des **flocons** d'avoine", 'flocos de aveia'],
          ]),
        ],
      },
    }),
    s('glisse', 'noun', {
      definition: "action d'avancer sur la neige ou l'eau sans effort",
      definitionPt: 'ação de avançar na neve ou na água sem esforço',
      translationPt: 'deslize, esportes de deslizar', english: 'gliding sports', gender: 'f', topics: ['sports'],
      examples: [
        x('Les sports de ____ sont à la mode.', 'glisse', 'Os esportes de deslizar estão na moda.'),
        x('Ici, la ____ est une religion.', 'glisse', 'Aqui, deslizar é uma religião.'),
        x('Elle adore la ____ et la vitesse.', 'glisse', 'Ela adora deslizar e a velocidade.'),
      ],
      explanation: {
        lead: '**La glisse** junta esqui, surfe e skate numa palavra só. Vem de **glisser**.',
        blocks: [
          block('A família', 'O verbo e o adjetivo.', [
            ['ça **glisse** !', 'está escorregadio!'],
            ['un sol **glissant**', 'um chão escorregadio'],
          ]),
        ],
      },
    }),
    s('luge', 'noun', {
      definition: 'petit véhicule sans roues pour descendre sur la neige',
      definitionPt: 'veículo pequeno sem rodas para descer na neve',
      translationPt: 'trenó', english: 'sled', gender: 'f', topics: ['sports', 'hobbies'],
      examples: [
        x('Les enfants font de la ____.', 'luge', 'As crianças brincam de trenó.'),
        x('Ma ____ va plus vite que la tienne.', 'luge', 'O meu trenó anda mais rápido que o seu.'),
        x('On loue des ____ ici.', 'luges', 'Alugamos trenós aqui.'),
      ],
      explanation: {
        lead: '**Luge** é o trenó de brincar. O do Papai Noel é **un traîneau**.',
        blocks: [
          block('Dois trenós', 'Um desce sozinho, o outro é puxado.', [
            ['une **luge** en plastique', 'um trenó de plástico'],
            ['un **traîneau** à chiens', 'um trenó de cachorros'],
          ]),
        ],
      },
    }),
    s('patin', 'noun', {
      definition: 'chaussure avec une lame pour glisser sur la glace',
      definitionPt: 'calçado com uma lâmina para deslizar no gelo',
      translationPt: 'patim', english: 'skate', gender: 'm', topics: ['sports', 'clothes'],
      examples: [
        x("J'ai loué des ____ trop petits.", 'patins', 'Aluguei patins pequenos demais.', 'pc'),
        x('Il manque un ____ dans la boîte.', 'patin', 'Falta um patim na caixa.'),
        x("Le ____ à glace, c'est magique.", 'patin', 'A patinação no gelo é mágica.'),
      ],
      explanation: {
        lead: '**Patin** termina no nasal "ẽ", como **vin** e **matin**.',
        blocks: [
          block('Onde se patina', 'O lugar.', [
            ['la **patinoire**', 'a pista de patinação'],
          ]),
        ],
      },
    }),
    s('moniteur', 'noun', {
      definition: 'personne qui apprend un sport aux autres',
      definitionPt: 'pessoa que ensina um esporte aos outros',
      translationPt: 'monitor, instrutor', english: 'instructor', gender: 'm', topics: ['sports', 'work'],
      examples: [
        x('Mon ____ parle trop vite.', 'moniteur', 'O meu instrutor fala rápido demais.'),
        x('Les ____ portent un pull rouge.', 'moniteurs', 'Os instrutores usam um suéter vermelho.'),
        x("Le ____ m'a relevé trois fois.", 'moniteur', 'O instrutor me levantou três vezes.', 'pc'),
      ],
      explanation: {
        lead: '**Moniteur** é o instrutor de esqui, de natação e de autoescola.',
        blocks: [
          block('Autoescola', 'O mesmo título.', [
            ["un **moniteur** d'auto-école", 'um instrutor de autoescola'],
          ]),
        ],
      },
    }),
    s('casque', 'noun', {
      definition: 'chapeau dur qui protège la tête',
      definitionPt: 'chapéu duro que protege a cabeça',
      translationPt: 'capacete', english: 'helmet', gender: 'm', topics: ['clothes', 'sports'],
      examples: [
        x('Le ____ est obligatoire.', 'casque', 'O capacete é obrigatório.'),
        x("Il m'a prêté son ____.", 'casque', 'Ele me emprestou o capacete dele.', 'pc'),
        x('Ces ____ sont pour les enfants.', 'casques', 'Estes capacetes são para as crianças.'),
      ],
      explanation: {
        lead: '**Casque** é "capacete" e também o fone de ouvido grande.',
        blocks: [
          block('Para a cabeça', 'Um protege, o outro toca.', [
            ['un **casque** de moto', 'um capacete de moto'],
            ['un **casque** audio', 'um fone de ouvido'],
          ]),
        ],
      },
    }),
    s('chalet', 'noun', {
      definition: 'maison en bois à la montagne',
      definitionPt: 'casa de madeira na montanha',
      translationPt: 'chalé', english: 'chalet', gender: 'm', topics: ['home'],
      examples: [
        x('On dort dans un ____ en bois.', 'chalet', 'A gente dorme num chalé de madeira.'),
        x('Le ____ sent le café et le feu.', 'chalet', 'O chalé cheira a café e a fogo.'),
        x('Ces ____ ont cent ans.', 'chalets', 'Estes chalés têm cem anos.'),
      ],
      explanation: {
        lead: '**Chalet** é "chalé": o francês escreve um "t" que não se ouve.',
        blocks: [
          block('-et = -é', 'Palavras que vieram para o português.', [
            ['un buff**et**', 'um buf**ê**'],
            ['un cabar**et**', 'um cabar**é**'],
          ]),
        ],
      },
    }),
    s('cheminée', 'noun', {
      definition: "endroit de la maison où l'on fait du feu",
      definitionPt: 'lugar da casa onde se faz fogo',
      translationPt: 'lareira, chaminé', english: 'fireplace', gender: 'f', topics: ['home'],
      examples: [
        x('Le chat dort devant la ____.', 'cheminée', 'O gato dorme em frente à lareira.'),
        x('La ____ fume.', 'cheminée', 'A chaminé está soltando fumaça.'),
        x('Les vieilles ____ sont magnifiques.', 'cheminées', 'As lareiras antigas são magníficas.'),
      ],
      explanation: {
        lead: '**Cheminée** é a lareira, dentro, e a chaminé, no telhado.',
        blocks: [
          block('Papai Noel', 'Ele desce por ela.', [
            ['par la **cheminée**', 'pela chaminé'],
          ]),
        ],
      },
    }),
    s('genou', 'noun', {
      definition: 'partie du milieu de la jambe, qui se plie',
      definitionPt: 'parte do meio da perna, que se dobra',
      translationPt: 'joelho', english: 'knee', gender: 'm', topics: ['health'],
      examples: [
        x('Pliez les ____ !', 'genoux', 'Dobrem os joelhos!', 'i'),
        x("J'ai mal au ____ gauche.", 'genou', 'Estou com dor no joelho esquerdo.'),
        x('Le bébé est sur mes ____.', 'genoux', 'O bebê está no meu colo.'),
      ],
      explanation: {
        lead: 'No plural, **genoux** ganha "x". São sete palavras assim, com **bijoux** e **choux**.',
        blocks: [
          block('No colo', 'O francês senta nos joelhos.', [
            ['sur mes **genoux**', 'no meu colo'],
          ]),
        ],
      },
    }),
    s('cheville', 'noun', {
      definition: 'partie du corps entre le pied et la jambe',
      definitionPt: 'parte do corpo entre o pé e a perna',
      translationPt: 'tornozelo', english: 'ankle', gender: 'f', topics: ['health'],
      examples: [
        x('Ma ____ est toute bleue.', 'cheville', 'O meu tornozelo está todo roxo.'),
        x('La neige arrive aux ____.', 'chevilles', 'A neve chega nos tornozelos.'),
        x("Il s'est cassé la ____.", 'cheville', 'Ele quebrou o tornozelo.', 'pc'),
      ],
      explanation: {
        lead: '**Cheville**: o "ille" soa "iy", como em **famille**.',
        blocks: [
          block('Não chega aos pés', 'A expressão francesa.', [
            ["il ne t'arrive pas à la **cheville**", 'ele não chega aos seus pés'],
          ]),
        ],
      },
    }),
    s('épaule', 'noun', {
      definition: 'partie du corps entre le cou et le bras',
      definitionPt: 'parte do corpo entre o pescoço e o braço',
      translationPt: 'ombro', english: 'shoulder', gender: 'f', topics: ['health'],
      examples: [
        x("Il porte ses skis sur l'____.", 'épaule', 'Ele leva os esquis no ombro.'),
        x("J'ai mal aux ____.", 'épaules', 'Estou com dor nos ombros.'),
        x('Elle a posé sa tête sur mon ____.', 'épaule', 'Ela pôs a cabeça no meu ombro.', 'pc'),
      ],
      explanation: {
        lead: '**Épaule** é feminina. A alça da blusa e a dragona vêm dela.',
        blocks: [
          block('Dar de ombros', 'O gesto do "tanto faz".', [
            ['hausser les **épaules**', 'dar de ombros'],
          ]),
        ],
      },
    }),
    s('chute', 'noun', {
      definition: 'action de tomber',
      definitionPt: 'ação de cair',
      translationPt: 'queda, tombo', english: 'fall', gender: 'f', topics: ['sports', 'health'],
      examples: [
        x('Ma dixième ____ de la journée !', 'chute', 'O meu décimo tombo do dia!'),
        x('Il a eu une ____ sans gravité.', 'chute', 'Ele teve uma queda sem gravidade.', 'pc'),
        x('Les ____ font partie du jeu.', 'chutes', 'As quedas fazem parte do jogo.'),
      ],
      explanation: {
        lead: 'Falso amigo: **chute** não é "chute", é "queda". Chute no gol é **un tir**.',
        blocks: [
          block("Quedas d'água", 'As mais famosas do mundo.', [
            ['les **chutes** du Niagara', 'as cataratas do Niágara'],
          ]),
        ],
      },
    }),
    s('équipement', 'noun', {
      definition: 'tout le matériel pour un sport',
      definitionPt: 'todo o material para um esporte',
      translationPt: 'equipamento', english: 'gear, equipment', gender: 'm', topics: ['sports'],
      examples: [
        x('Vérifiez votre ____.', 'équipement', 'Verifique o seu equipamento.', 'i'),
        x("L'____ complet coûte cinquante dollars.", 'équipement', 'O equipamento completo custa cinquenta dólares.'),
        x('Ces ____ sont neufs.', 'équipements', 'Estes equipamentos são novos.'),
      ],
      explanation: {
        lead: '**-ment** no fim de substantivo é o "-mento" do português, e é masculino.',
        blocks: [
          block('-ment = -mento', 'Fácil de lembrar.', [
            ['un mo**ment**, un monu**ment**', 'um momento, um monumento'],
          ]),
        ],
      },
    }),
    s('couverture', 'noun', {
      definition: "tissu chaud qu'on met sur le lit",
      definitionPt: 'tecido quente que se põe na cama',
      translationPt: 'cobertor, capa', english: 'blanket, cover', gender: 'f', topics: ['home'],
      examples: [
        x('Il me faut une autre ____.', 'couverture', 'Preciso de mais um cobertor.'),
        x('Le chien a volé ma ____.', 'couverture', 'O cachorro roubou o meu cobertor.', 'pc'),
        x('La ____ du livre est belle.', 'couverture', 'A capa do livro é bonita.'),
      ],
      explanation: {
        lead: '**Couverture** cobre a cama e cobre o livro.',
        blocks: [
          block('Na capa', 'A mesma palavra nas revistas.', [
            ['en **couverture** du magazine', 'na capa da revista'],
          ]),
        ],
      },
    }),
    s('congé', 'noun', {
      definition: "jour où l'on ne travaille pas",
      definitionPt: 'dia em que não se trabalha',
      translationPt: 'folga', english: 'day off', gender: 'm', topics: ['work', 'time'],
      examples: [
        x("Demain, j'ai un jour de ____.", 'congé', 'Amanhã, tenho um dia de folga.'),
        x('Elle est en ____ cette semaine.', 'congé', 'Ela está de folga esta semana.'),
        x('Mes ____ commencent vendredi.', 'congés', 'As minhas férias começam na sexta.'),
      ],
      explanation: {
        lead: '**Congé** é a folga combinada no trabalho. **Les vacances** é a palavra da viagem.',
        blocks: [
          block('Licenças', 'Com o motivo depois.', [
            ['un **congé** maladie', 'uma licença médica'],
            ['un **congé** maternité', 'uma licença-maternidade'],
          ]),
        ],
      },
    }),
    s('station', 'noun', {
      definition: 'lieu pour skier ; aussi, arrêt de métro',
      definitionPt: 'lugar para esquiar; também, parada de metrô',
      translationPt: 'estação', english: 'resort, station', gender: 'f', topics: ['places', 'transport'],
      examples: [
        x('La ____ est pleine en février.', 'station', 'A estação está cheia em fevereiro.'),
        x("C'est la plus vieille ____ du Québec.", 'station', 'É a estação mais antiga do Quebec.'),
        x('Les ____ ouvrent en novembre.', 'stations', 'As estações abrem em novembro.'),
      ],
      explanation: {
        lead: '**Station** é de esqui ou de metrô. De trem, é **une gare**; do ano, **une saison**.',
        blocks: [
          block('Estação: três palavras', 'O português usa uma.', [
            ['une **station** de métro', 'uma estação de metrô'],
            ['la **gare**', 'a estação de trem'],
            ['la **saison** des pluies', 'a estação das chuvas'],
          ]),
        ],
      },
    }),
    s('bûche', 'noun', {
      definition: 'gros morceau de bois pour le feu',
      definitionPt: 'pedaço grande de madeira para o fogo',
      translationPt: 'tora, lenha', english: 'log', gender: 'f', topics: ['nature', 'home'],
      examples: [
        x('Mets une ____ dans le feu.', 'bûche', 'Ponha uma tora no fogo.', 'i'),
        x("Il coupe des ____ pour l'hiver.", 'bûches', 'Ele corta lenha para o inverno.'),
        x('La ____ de Noël est au chocolat.', 'bûche', 'O tronco de Natal é de chocolate.'),
      ],
      explanation: {
        lead: '**Bûche** é a tora e também o rocambole de Natal que imita um tronco.',
        blocks: [
          block('Lenhador', 'Quem corta árvores.', [
            ['un **bûcheron**', 'um lenhador'],
          ]),
        ],
      },
    }),
    s('raquette', 'noun', {
      definition: 'objet pour marcher sur la neige ou jouer au tennis',
      definitionPt: 'objeto para andar na neve ou jogar tênis',
      translationPt: 'raquete', english: 'snowshoe, racket', gender: 'f', topics: ['sports'],
      examples: [
        x('On marche dans la forêt en ____.', 'raquettes', 'A gente anda na floresta com raquetes de neve.'),
        x('Ma ____ de tennis est cassée.', 'raquette', 'A minha raquete de tênis está quebrada.'),
        x("La ____, c'est moins dangereux !", 'raquette', 'A raquete de neve é menos perigosa!'),
      ],
      explanation: {
        lead: 'No Canadá, **raquette** se calça no pé para não afundar na neve.',
        blocks: [
          block('Um passeio', 'O nome da atividade.', [
            ['faire de la **raquette**', 'andar com raquetes de neve'],
          ]),
        ],
      },
    }),
    s('avalanche', 'noun', {
      definition: 'grande masse de neige qui descend de la montagne',
      definitionPt: 'grande massa de neve que desce da montanha',
      translationPt: 'avalanche', english: 'avalanche', gender: 'f', topics: ['nature'],
      examples: [
        x("Il y a un risque d'____.", 'avalanche', 'Há risco de avalanche.'),
        x("L'____ a coupé la route.", 'avalanche', 'A avalanche cortou a estrada.', 'pc'),
        x('Les ____ font peur à tout le monde.', 'avalanches', 'As avalanches assustam todo mundo.'),
      ],
      explanation: {
        lead: '**Avalanche** vem do francês e tem **aval**, "rio abaixo".',
        blocks: [
          block('Uma enxurrada de', 'Também para coisas demais.', [
            ['une **avalanche** de messages', 'uma avalanche de mensagens'],
          ]),
        ],
      },
    }),
    s('débutant', 'noun', {
      definition: 'personne qui commence à apprendre',
      definitionPt: 'pessoa que começa a aprender',
      translationPt: 'iniciante', english: 'beginner', gender: 'm', topics: ['people', 'sports'],
      examples: [
        x('Je suis ____, ne riez pas !', 'débutant', 'Sou iniciante, não riam!', 'i'),
        x('Cette piste est pour les ____.', 'débutants', 'Esta pista é para os iniciantes.'),
        x('Un ____ tombe toutes les minutes.', 'débutant', 'Um iniciante cai a cada minuto.'),
      ],
      explanation: {
        lead: '**Débutant** vem de **début**, "começo". No feminino, **débutante**.',
        blocks: [
          block('No começo', 'A palavra que está dentro.', [
            ['au **début** du film', 'no começo do filme'],
          ]),
        ],
      },
    }),
    s('souple', 'adjective', {
      definition: 'qui se plie facilement',
      definitionPt: 'que se dobra com facilidade',
      translationPt: 'flexível', english: 'flexible', topics: ['descriptions', 'health'],
      antonym: ['raide', 'rígido'],
      examples: [
        x('Reste ____ sur tes jambes.', 'souple', 'Fique com as pernas soltas.', 'i'),
        x('Elle est très ____, elle fait du yoga.', 'souple', 'Ela é muito flexível, faz ioga.'),
        x('Mes horaires sont ____.', 'souples', 'Os meus horários são flexíveis.'),
      ],
      explanation: {
        lead: '**Souple** vale para o corpo, para o tecido e para o horário.',
        blocks: [
          block('O contrário', 'O corpo do dia seguinte.', [
            ['**raide** comme un balai', 'duro como uma vassoura'],
          ]),
        ],
      },
    }),
    s('raide', 'adjective', {
      definition: 'qui descend ou monte très fort ; aussi, qui ne se plie pas',
      definitionPt: 'que desce ou sobe muito; também, que não se dobra',
      translationPt: 'íngreme, rígido', english: 'steep, stiff', topics: ['descriptions'],
      antonym: ['souple', 'flexível'],
      examples: [
        x('Cette piste est trop ____ pour moi.', 'raide', 'Esta pista é íngreme demais para mim.'),
        x("Le matin, j'ai le cou ____.", 'raide', 'De manhã, fico com o pescoço duro.'),
        x('Elle a les cheveux ____.', 'raides', 'Ela tem o cabelo liso.'),
      ],
      explanation: {
        lead: 'Uma palavra, três traduções: ladeira **íngreme**, pescoço **duro**, cabelo **liso**.',
        blocks: [
          block('Cabelo', 'Os tipos.', [
            ['des cheveux **raides**', 'cabelo liso'],
            ['des cheveux **bouclés**', 'cabelo cacheado'],
          ]),
        ],
      },
    }),
    s('glacé', 'adjective', {
      definition: 'très froid, comme en hiver au Canada',
      definitionPt: 'muito frio, como no inverno do Canadá',
      translationPt: 'gelado', english: 'icy', topics: ['descriptions', 'nature'],
      antonym: ['brûlant', 'pelando'],
      examples: [
        x("J'ai les pieds ____ !", 'glacés', 'Estou com os pés gelados!'),
        x('Un vent ____ descend du sommet.', 'glacé', 'Um vento gelado desce do cume.'),
        x('Je voudrais un thé ____.', 'glacé', 'Eu queria um chá gelado.', 'c'),
      ],
      explanation: {
        lead: '**Glacé** vem de **glace**, que é "gelo" e também "sorvete".',
        blocks: [
          block('Glace: duas coisas', 'As duas são frias.', [
            ['de la **glace**', 'gelo'],
            ['une **glace** à la vanille', 'um sorvete de baunilha'],
          ]),
        ],
      },
    }),
    s('épais', 'adjective', {
      definition: 'gros, pas fin',
      definitionPt: 'grosso, não fino',
      translationPt: 'grosso, espesso', english: 'thick', topics: ['descriptions'],
      antonym: ['fin', 'fino'],
      examples: [
        x('La neige est très ____ ici.', 'épaisse', 'A neve está muito espessa aqui.'),
        x('Prends des chaussettes ____.', 'épaisses', 'Leve meias grossas.', 'i'),
        x('Un brouillard ____ cache la montagne.', 'épais', 'Uma neblina espessa esconde a montanha.'),
      ],
      explanation: {
        lead: 'No feminino, dobra o "s": **épaisse**. No masculino, o fim é mudo.',
        blocks: [
          block('Grosso: dois casos', 'Espessura ou grosseria.', [
            ['un livre **épais**', 'um livro grosso'],
            ['il est **grossier**', 'ele é grosso (mal-educado)'],
          ]),
        ],
      },
    }),
    s('gelé', 'adjective', {
      definition: 'transformé en glace',
      definitionPt: 'transformado em gelo',
      translationPt: 'congelado', english: 'frozen', topics: ['nature', 'descriptions'],
      examples: [
        x('On patine sur le lac ____.', 'gelé', 'A gente patina no lago congelado.'),
        x('Mes doigts sont ____.', 'gelés', 'Os meus dedos estão congelados.'),
        x('La route est ____ ce matin.', 'gelée', 'A estrada está congelada esta manhã.'),
      ],
      explanation: {
        lead: '**Gelé** é "congelado" pelo frio. Comida de freezer é **surgelée**.',
        blocks: [
          block('No supermercado', 'Outra palavra para os congelados.', [
            ['des légumes **surgelés**', 'legumes congelados'],
          ]),
        ],
      },
    }),
    s('sportif', 'adjective', {
      definition: 'qui aime le sport et en fait beaucoup',
      definitionPt: 'que gosta de esporte e pratica muito',
      translationPt: 'esportivo, atlético', english: 'athletic', topics: ['sports', 'descriptions'],
      examples: [
        x('Je ne suis pas très ____.', 'sportif', 'Eu não sou muito esportivo.'),
        x('Toute la famille est ____.', 'sportive', 'A família inteira é esportiva.'),
        x('Ils cherchent des voyageurs ____.', 'sportifs', 'Eles procuram viajantes esportivos.'),
      ],
      explanation: {
        lead: '**-if** vira **-ive** no feminino: **sportif**, **sportive**.',
        blocks: [
          block('-if = -ivo', 'A família é grande.', [
            ['act**if**, act**ive**', 'ativo, ativa'],
          ]),
        ],
      },
    }),
    s('spectaculaire', 'adjective', {
      definition: 'qui étonne tout le monde à le voir',
      definitionPt: 'que espanta todo mundo que vê',
      translationPt: 'espetacular', english: 'spectacular', topics: ['descriptions'],
      examples: [
        x('La vue est ____.', 'spectaculaire', 'A vista é espetacular.'),
        x('Quelle chute ____ !', 'spectaculaire', 'Que tombo espetacular!'),
        x('Il fait des sauts ____.', 'spectaculaires', 'Ele dá saltos espetaculares.'),
      ],
      explanation: {
        lead: '**Spectaculaire** vem de **spectacle**. Repare: sem "e" antes do "sp".',
        blocks: [
          block('-aire = -ar', 'A mesma troca de sempre.', [
            ['popul**aire**, simil**aire**', 'popul**ar**, simil**ar**'],
          ]),
        ],
      },
    }),
    s('expérimenté', 'adjective', {
      definition: "qui a beaucoup d'années de pratique",
      definitionPt: 'que tem muitos anos de prática',
      translationPt: 'experiente', english: 'experienced', topics: ['work', 'descriptions'],
      antonym: ['débutant', 'iniciante'],
      examples: [
        x('Cette piste est pour les skieurs ____.', 'expérimentés', 'Esta pista é para os esquiadores experientes.'),
        x('Notre guide est très ____.', 'expérimentée', 'A nossa guia é muito experiente.'),
        x('Il cherche un moniteur ____.', 'expérimenté', 'Ele procura um instrutor experiente.'),
      ],
      explanation: {
        lead: '**Expérimenté** é quem tem **expérience**. Vale para currículo.',
        blocks: [
          block('No currículo', 'A frase pronta.', [
            ["j'ai dix ans d'**expérience**", 'tenho dez anos de experiência', 'ʒe diz‿ɑ̃ dɛkspeʁjɑ̃s'],
          ]),
        ],
      },
    }),
    s('frileux', 'adjective', {
      definition: 'qui a toujours froid',
      definitionPt: 'que está sempre com frio',
      translationPt: 'friorento', english: 'always cold', topics: ['descriptions', 'health'],
      examples: [
        x('Je suis brésilien et très ____.', 'frileux', 'Eu sou brasileiro e muito friorento.'),
        x('Ma sœur est ____ même en été.', 'frileuse', 'A minha irmã é friorenta até no verão.'),
        x('Les gens ____ restent près du feu.', 'frileux', 'As pessoas friorentas ficam perto do fogo.'),
      ],
      explanation: {
        lead: '**Frileux** é "friorento", e o francês também tem uma palavra só para isso.',
        blocks: [
          block('-eux = -ento, -oso', 'Feminino em -euse.', [
            ['peur**eux**, peur**euse**', 'medroso, medrosa'],
          ]),
        ],
      },
    }),
    s('nerveux', 'adjective', {
      definition: "qui n'est pas calme avant une épreuve",
      definitionPt: 'que não está calmo antes de uma prova',
      translationPt: 'nervoso', english: 'nervous', topics: ['feelings'],
      antonym: ['calme', 'calmo'],
      examples: [
        x('Je suis ____ avant la descente.', 'nerveux', 'Estou nervoso antes da descida.'),
        x('Elle a eu un rire ____.', 'nerveux', 'Ela teve um riso nervoso.', 'pc'),
        x('Les chevaux sont ____ ce soir.', 'nerveux', 'Os cavalos estão nervosos hoje à noite.'),
      ],
      explanation: {
        lead: '**Nerveux** é ansioso. Nervoso de raiva é **énervé**.',
        blocks: [
          block('Nervoso: dois sentidos', 'Medo ou raiva.', [
            ['je suis **nerveux**', 'estou ansioso'],
            ['je suis **énervé**', 'estou irritado'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Ça fait mal', {
      definition: 'pour montrer où est la douleur',
      definitionPt: 'O médico aperta o seu tornozelo.',
      translationPt: 'dói', english: 'It hurts', topics: ['health'],
      example: { text: 'Aïe ! Ça fait ____ ici.', answer: 'mal', wrong: ['malade', 'mauvais', 'pire'], pt: 'Ai! Dói aqui.' },
      explanation: {
        lead: '**Faire mal** é "doer": em francês, a dor "faz mal".',
        blocks: [
          block('Dor em algum lugar', 'Com avoir, você diz onde.', [
            ["j'ai **mal** au dos", 'estou com dor nas costas'],
          ]),
        ],
      },
    }),
    p('Doucement !', {
      definition: "pour demander d'aller moins vite",
      definitionPt: 'Alguém desce a escada correndo com esquis na mão.',
      translationPt: 'devagar!', english: 'Easy!', topics: ['communication'],
      example: { text: "____ ! C'est ma première descente.", answer: 'Doucement', wrong: ['Douce', 'Rapidement', 'Doux'], pt: 'Devagar! É a minha primeira descida.' },
      explanation: {
        lead: '**Doucement** vem de **doux**, "suave". Serve para velocidade, volume e força.',
        blocks: [
          block('Devagar com quê?', 'Só o gesto muda.', [
            ['parle plus **doucement**', 'fale mais baixo'],
            ['va **doucement**', 'vá devagar'],
          ]),
        ],
      },
    }),
    p("Je n'en peux plus", {
      definition: 'quand on est trop fatigué',
      definitionPt: 'Depois de seis horas na montanha, você se senta na neve.',
      translationPt: 'não aguento mais', english: "I can't take it anymore", topics: ['feelings', 'health'],
      example: { text: "Une pause, s'il te plaît ! Je n'en ____ plus.", answer: 'peux', wrong: ['veux', 'peut', 'fais'], pt: 'Uma pausa, por favor! Não aguento mais.' },
      explanation: {
        lead: 'Ao pé da letra, "eu não posso mais disso". Na fala, vira "j\'en peux plus".',
        blocks: [
          block('Não aguento mais', 'Do corpo à paciência.', [
            ["j'en **ai marre** !", 'estou de saco cheio!'],
          ]),
        ],
      },
    }),
    p('Ça y est', {
      definition: 'quand une chose est enfin finie ou arrivée',
      definitionPt: 'Depois de cinco tentativas, você fica de pé.',
      translationPt: 'pronto, consegui', english: "That's it", topics: ['communication'],
      example: { text: '____ y est, je tiens debout !', answer: 'Ça', wrong: ['Ce', 'On', 'Il'], pt: 'Pronto, consegui ficar de pé!' },
      explanation: {
        lead: '**Ça y est** marca o momento em que algo se completa: a chegada, o parto, o gol.',
        blocks: [
          block('Terminou?', 'Em pergunta, só muda o tom.', [
            ['**ça** y est ?', 'pronto? já acabou?', 'sa i ɛ'],
          ]),
        ],
      },
    }),
    p('Au coin du feu', {
      definition: 'près de la cheminée',
      definitionPt: 'Depois do frio, todos se sentam com chocolate quente.',
      translationPt: 'ao pé do fogo', english: 'by the fire', topics: ['home'],
      example: { text: 'On se retrouve au coin du ____ ?', answer: 'feu', wrong: ['fou', 'jeu', 'four'], pt: 'A gente se encontra ao pé do fogo?' },
      explanation: {
        lead: '**Coin** é "canto": no cantinho do fogo. Combina com chalé e chocolate.',
        blocks: [
          block('Coin', 'Outros cantos.', [
            ['un petit **coin** tranquille', 'um cantinho sossegado'],
          ]),
        ],
      },
    }),
    p('Tiens bon !', {
      definition: "pour donner du courage à quelqu'un",
      definitionPt: 'O seu amigo está quase caindo, mas falta pouco.',
      translationPt: 'aguenta firme!', english: 'Hang in there!', topics: ['communication', 'feelings'],
      example: { text: 'On arrive bientôt, tiens ____ !', answer: 'bon', wrong: ['bien', 'beau', 'fort'], pt: 'A gente já está chegando, aguenta firme!' },
      explanation: {
        lead: '**Tenir** é "segurar". Tiens bon!, "segure bem": resista.',
        blocks: [
          block('Tiens!', 'Sozinho, é outra coisa.', [
            ['**tiens**, prends ça', 'tome, pegue isto'],
          ]),
        ],
      },
    }),
    p("C'est du gâteau", {
      definition: 'pour une chose très facile',
      definitionPt: 'Dizem que a pista verde é moleza.',
      translationPt: 'é moleza', english: "It's a piece of cake", topics: ['communication'],
      example: { text: "La piste verte ? C'est du ____ !", answer: 'gâteau', wrong: ['château', 'bateau', 'sucre'], pt: 'A pista verde? É moleza!' },
      explanation: {
        lead: 'O inglês diz "um pedaço de bolo"; o francês, "é bolo". O português diz "é moleza".',
        blocks: [
          block('O contrário', 'Quando não é nada fácil.', [
            ["ce n'est pas du **gâteau** !", 'não é nada fácil!'],
          ]),
        ],
      },
    }),
    p('Ça caille !', {
      definition: "pour dire qu'il fait très froid, entre amis",
      definitionPt: 'O termômetro marca trinta negativos.',
      translationPt: 'está um gelo!', english: "It's freezing!", topics: ['nature', 'communication'],
      example: { text: 'Moins trente ? Ça ____ !', answer: 'caille', wrong: ['taille', 'gèlent', 'froid'], pt: 'Menos trinta? Está um gelo!' },
      explanation: {
        lead: 'Gíria: **cailler** é "coalhar", como o leite. O sangue quase coalha de frio.',
        blocks: [
          block('Frio, do educado ao falado', 'Só o último é gíria.', [
            ['il fait **froid**', 'está frio'],
            ['ça **caille** !', 'está um gelo!'],
          ]),
        ],
      },
    }),
    p('À ta place', {
      definition: 'pour donner un conseil à un ami',
      definitionPt: 'O amigo quer descer a pista preta no primeiro dia.',
      translationPt: 'no seu lugar', english: 'If I were you', topics: ['communication'],
      example: { text: 'À ta ____, je prendrais la piste bleue.', answer: 'place', wrong: ['glace', 'plage', 'face'], pt: 'No seu lugar, eu pegaria a pista azul.' },
      explanation: {
        lead: 'Dar conselho em francês: **à ta place** + condicional (**je prendrais**).',
        blocks: [
          block('Com vous', 'Só troca o possessivo.', [
            ['à **votre** place', 'no lugar do senhor'],
          ]),
        ],
      },
    }),
    p("Qu'est-ce qui s'est passé ?", {
      definition: "pour demander l'histoire d'un accident",
      definitionPt: 'Você encontra o amigo com o braço enfaixado.',
      translationPt: 'o que aconteceu?', english: 'What happened?', topics: ['communication'],
      example: { text: "Oh, ton bras ! Qu'est-ce qui s'est ____ ?", answer: 'passé', wrong: ['passer', 'pensé', 'poussé'], pt: 'Ah, o seu braço! O que aconteceu?' },
      explanation: {
        lead: '**Se passer** é "acontecer". No presente, **qu\'est-ce qui se passe ?**',
        blocks: [
          block('O que está acontecendo?', 'Agora, e antes.', [
            ["qu'est-ce qui se **passe** ?", 'o que está acontecendo?', 'kɛs ki sə pas'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('mont-tremblant-location', 'La location de skis', {
      cefr: 'B1',
      summaryPt: 'Na loja de aluguel: o capacete, os patins pequenos e o preço do equipamento',
      topics: ['sports', 'money'],
      dialogue: {
        scene: 'Tu loues du matériel dans une petite boutique de la station.',
        scenePt: 'Você aluga material numa lojinha da estação.',
        partner: { name: 'Blaise, loueur de skis', icon: '🧑🏼‍🔧' },
        turns: [
          { speaker: 'them', text: 'Salut ! Première fois à la montagne ?', pt: 'Oi! Primeira vez na montanha?' },
          { speaker: 'you', text: "Oui. Je n'ai jamais ____ de ma vie.", answer: 'skié', wrong: ['skient', 'skier', 'skions'], pt: 'É. Eu nunca esquiei na vida.' },
          { speaker: 'them', text: 'Ah, un aventurier ! On va te trouver tout ça.', pt: 'Ah, um aventureiro! Vamos achar tudo para você.' },
          { speaker: 'you', text: 'Et ça coûte combien ?', pt: 'E quanto custa?', wrong: ['Et ça coûte quanto dinheiro ?', 'Et combien coûte-tu ?', 'Et quel est le coût que ça ?'] },
          { speaker: 'them', text: "Regarde l'affiche, là.", pt: 'Olhe o cartaz ali.' },
          { speaker: 'you', text: "D'accord : l'____ complet coûte cinquante dollars.", answer: 'équipement', wrong: ['équipements', 'équipe', 'équipage'], pt: 'Certo: o equipamento completo custa cinquenta dólares.' },
          { speaker: 'them', text: "C'est ça. Avec un chapeau dur pour la tête !", pt: 'Isso. Com um chapéu duro para a cabeça!' },
          { speaker: 'you', text: 'Je sais. Le ____ est obligatoire.', answer: 'casque', wrong: ['casques', 'case', 'masque'], pt: 'Eu sei. O capacete é obrigatório.' },
          { speaker: 'them', text: 'Bien. Et ces longues planches, elles te vont ?', pt: 'Bom. E estas pranchas compridas, servem em você?' },
          { speaker: 'you', text: 'Euh... Mes ____ sont trop longs.', answer: 'skis', wrong: ['ski', 'soirs', 'soifs'], pt: 'Ãh... Os meus esquis são compridos demais.' },
          { speaker: 'them', text: 'Prends celles des enfants, alors !', pt: 'Então pegue as das crianças!' },
        ],
      },
    }),
    frenchDialogue('mont-tremblant-infirmerie', "À l'infirmerie", {
      cefr: 'B1',
      summaryPt: 'Depois do tombo: o tornozelo torcido, a dor e o repouso',
      topics: ['health', 'sports'],
      dialogue: {
        scene: 'Tu as fait une chute, et une infirmière regarde ton pied.',
        scenePt: 'Você levou um tombo, e uma enfermeira olha o seu pé.',
        partner: { name: 'Capucine, infirmière de la station', icon: '👩🏼‍⚕️' },
        turns: [
          { speaker: 'them', text: 'Bonjour. Encore un accident ! Racontez-moi.', pt: 'Bom dia. Mais um acidente! Conte.' },
          { speaker: 'you', text: 'Je me suis ____ la cheville.', answer: 'tordu', wrong: ['tord', 'tordre', 'tords'], pt: 'Eu torci o tornozelo.' },
          { speaker: 'them', text: 'Voyons. Enlevez la chaussette, doucement.', pt: 'Vamos ver. Tire a meia, devagar.' },
          { speaker: 'you', text: 'Ma ____ est toute bleue.', answer: 'cheville', wrong: ['chevilles', 'chemise', 'chèvre'], pt: 'O meu tornozelo está todo roxo.' },
          { speaker: 'them', text: "Oui, elle a une belle couleur. Et là, si j'appuie ?", pt: 'É, está com uma cor bonita. E aqui, se eu aperto?' },
          { speaker: 'you', text: 'Aïe ! Ça fait ____ ici.', answer: 'mal', wrong: ['malade', 'mauvais', 'pire'], pt: 'Ai! Dói aqui.' },
          { speaker: 'them', text: 'Rien de cassé. Deux jours sans bouger.', pt: 'Nada quebrado. Dois dias sem se mexer.' },
          { speaker: 'you', text: 'Super ! On ira ____ demain matin.', answer: 'skier', wrong: ['skiions', 'skient', 'skie'], pt: 'Que bom! A gente vai esquiar amanhã de manhã.' },
          { speaker: 'them', text: 'Ah non ! Demain, vous restez au chalet.', pt: 'Ah, não! Amanhã, o senhor fica no chalé.' },
          { speaker: 'you', text: "D'accord. Il me faut une autre ____.", answer: 'couverture', wrong: ['couvertures', 'ouverture', 'couleur'], pt: 'Certo. Preciso de mais um cobertor.' },
          { speaker: 'them', text: 'Voilà. Et un chocolat chaud pour le courage.', pt: 'Aqui está. E um chocolate quente para dar coragem.' },
        ],
      },
    }),
    frenchDialogue('mont-tremblant-cheminee', 'La soirée au chalet', {
      cefr: 'B1',
      summaryPt: 'Ao pé do fogo: a lenha, o gato e a neve que cai',
      topics: ['home', 'nature'],
      dialogue: {
        scene: 'Le soir, tu bavardes avec le propriétaire du chalet.',
        scenePt: 'À noite, você conversa com o dono do chalé.',
        partner: { name: 'Adélard, propriétaire du chalet', icon: '🧔🏻‍♂️' },
        turns: [
          { speaker: 'them', text: 'Entre vite ! Quel froid !', pt: 'Entre logo! Que frio!' },
          { speaker: 'you', text: 'Moins trente ? Ça ____ !', answer: 'caille', wrong: ['taille', 'gèlent', 'froid'], pt: 'Menos trinta? Está um gelo!' },
          { speaker: 'them', text: "Mets-toi à l'aise. Tu veux m'aider avec le feu ?", pt: 'Fique à vontade. Quer me ajudar com o fogo?' },
          { speaker: 'you', text: 'Bien sûr. Je coupe du bois ?', pt: 'Claro. Corto lenha?', wrong: ['Bien sûr. Je coupe du bois avec ?', 'Bien sûr. Je vais couper le lenha ?', 'Bien sûr. Je coupe bois ?'] },
          { speaker: 'them', text: "Non, c'est déjà fait. Regarde qui est là.", pt: 'Não, já está feito. Olhe quem está ali.' },
          { speaker: 'you', text: 'Oh ! Le chat dort devant la ____.', answer: 'cheminée', wrong: ['cheminées', 'chemin', 'chemise'], pt: 'Ah! O gato dorme em frente à lareira.' },
          { speaker: 'them', text: "Il y passe tout l'hiver. Il est comme toi ?", pt: 'Passa o inverno inteiro ali. Ele é como você?' },
          { speaker: 'you', text: 'Oui ! Je suis brésilien et très ____.', answer: 'frileux', wrong: ['frileuse', 'frileuses', 'frère'], pt: 'É! Eu sou brasileiro e muito friorento.' },
          { speaker: 'them', text: 'Ha ha ! Et ce chalet te plaît ?', pt: 'Ha, ha! E este chalé agrada você?' },
          { speaker: 'you', text: 'Beaucoup. Le ____ sent le café et le feu.', answer: 'chalet', wrong: ['chalets', 'chaleur', 'chat'], pt: 'Muito. O chalé cheira a café e a fogo.' },
          { speaker: 'them', text: "C'est le plus beau compliment. Bonne nuit !", pt: 'É o elogio mais bonito. Boa noite!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Première leçon avec Solveig, en bas de la piste verte.',
      scenePt: 'Primeira aula com a Solveig, embaixo da pista verde.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Debout ! Tu as déjà skié, au moins ?', pt: 'De pé! Você já esquiou, pelo menos?' },
        { speaker: 'you', text: 'Non. Je suis ____, ne riez pas !', answer: 'débutant', wrong: ['débutants', 'début', 'dent'], pt: 'Não. Sou iniciante, não riam!' },
        { speaker: 'them', text: 'Je ne ris jamais avant midi. Allez, descends !', pt: 'Eu nunca rio antes do meio-dia. Vamos, desça!' },
        { speaker: 'you', text: "____ ! C'est ma première descente.", answer: 'Doucement', wrong: ['Douce', 'Rapidement', 'Doux'], pt: 'Devagar! É a minha primeira descida.' },
        { speaker: 'them', text: "Bon. Commençons par le plus important : t'arrêter.", pt: 'Bom. Vamos começar pelo mais importante: parar.' },
        { speaker: 'you', text: 'Bonne idée. Comment on fait pour ____ ?', answer: 'freiner', wrong: ['freine', 'freinons', 'freinez'], pt: 'Boa ideia. Como se faz para frear?' },
        { speaker: 'them', text: 'Les pieds en triangle. Et le corps, il fait quoi ?', pt: 'Os pés em triângulo. E o corpo, faz o quê?' },
        { speaker: 'you', text: 'Je sais : pliez les ____ !', answer: 'genoux', wrong: ['genou', 'gens', 'genres'], pt: 'Eu sei: dobrem os joelhos!' },
        { speaker: 'them', text: 'Voilà ! Pas mal pour un Brésilien.', pt: 'Isso! Nada mau para um brasileiro.' },
        { speaker: 'you', text: '____ y est, je tiens debout !', answer: 'Ça', wrong: ['Ce', 'On', 'Il'], pt: 'Pronto, consegui ficar de pé!' },
        { speaker: 'them', text: 'Bravo ! Et maintenant, on va sur la noire ?', pt: 'Parabéns! E agora, vamos para a preta?' },
        { speaker: 'you', text: 'Non ! Cette piste est trop ____ pour moi.', answer: 'raide', wrong: ['raides', 'rapide', 'racine'], pt: 'Não! Esta pista é íngreme demais para mim.' },
        { speaker: 'them', text: 'Je plaisante. Oh, attention à cette petite !', pt: 'Estou brincando. Ih, cuidado com aquela pequena!' },
        { speaker: 'you', text: "Incroyable ! Une enfant de six ans m'a ____ !", answer: 'dépassé', wrong: ['dépasser', 'dépassons', 'dépassez'], pt: 'Incrível! Uma menina de seis anos me ultrapassou!' },
        { speaker: 'them', text: 'Elle a trois ans de métier. Et toi, ça va ?', pt: 'Ela tem três anos de profissão. E você, está bem?' },
        { speaker: 'you', text: "Une pause, s'il te plaît ! Je n'en ____ plus.", answer: 'peux', wrong: ['veux', 'peut', 'fais'], pt: 'Uma pausa, por favor! Não aguento mais.' },
        { speaker: 'them', text: "D'accord. Cinq minutes, pas une de plus.", pt: 'Certo. Cinco minutos, nem um a mais.' },
      ],
    },
    {
      scene: "Solveig t'invite à monter en haut de la montagne, et le vent se lève.",
      scenePt: 'A Solveig convida você a subir ao alto da montanha, e o vento começa.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Alors, cette montagne, elle te plaît ?', pt: 'E então, gosta desta montanha?' },
        { speaker: 'you', text: 'Oui ! La vue est ____.', answer: 'spectaculaire', wrong: ['spectaculaires', 'spectacle', 'spectateur'], pt: 'Gosto! A vista é espetacular.' },
        { speaker: 'them', text: 'Et encore, tu ne vois pas tout.', pt: 'E olhe que você não está vendo tudo.' },
        { speaker: 'you', text: "C'est vrai. Un brouillard ____ cache la montagne.", answer: 'épais', wrong: ['épaisse', 'épaisses', 'épuisé'], pt: 'É verdade. Uma neblina espessa esconde a montanha.' },
        { speaker: 'them', text: 'Tu as bien fermé ton manteau ?', pt: 'Fechou bem o casaco?' },
        { speaker: 'you', text: "Oui, mais j'ai les pieds ____ !", answer: 'glacés', wrong: ['glacé', 'glacée', 'glacière'], pt: 'Fechei, mas estou com os pés gelados!' },
        { speaker: 'them', text: "Il fallait mieux t'habiller, mon pauvre !", pt: 'Precisava ter se agasalhado melhor, coitado!' },
        { speaker: 'you', text: "Je sais. Et j'ai perdu un ____.", answer: 'gant', wrong: ['gants', 'géant', 'gare'], pt: 'Eu sei. E perdi uma luva.' },
        { speaker: 'them', text: 'Prends les miens. On va passer près des sapins.', pt: 'Pegue as minhas. Vamos passar perto dos pinheiros.' },
        { speaker: 'you', text: "C'est dangereux ? Il y a un risque d'____.", answer: 'avalanche', wrong: ['avalanches', 'avance', 'avenue'], pt: 'É perigoso? Há risco de avalanche.' },
        { speaker: 'them', text: "Pas aujourd'hui. Mais reste derrière moi.", pt: 'Hoje não. Mas fique atrás de mim.' },
        { speaker: 'you', text: "D'accord. Je suis ____ avant la descente.", answer: 'nerveux', wrong: ['nerveuse', 'nerveuses', 'neveu'], pt: 'Certo. Estou nervoso antes da descida.' },
        { speaker: 'them', text: "C'est normal. La peur, ça protège.", pt: 'É normal. O medo protege.' },
        { speaker: 'you', text: "Et toi, tu n'as jamais peur ? Il a eu une ____ sans gravité.", answer: 'chute', wrong: ['chutes', 'chose', 'chat'], pt: 'E você, nunca tem medo? Ele teve uma queda sem gravidade.' },
        { speaker: 'them', text: 'Qui ? Ton ami Adélard ? Il court déjà !', pt: 'Quem? O seu amigo Adélard? Ele já está correndo!' },
        { speaker: 'you', text: 'Tant mieux ! Ferme la porte, on ____ ici !', answer: 'gèle', wrong: ['gelions', 'gèlent', 'geler'], pt: 'Que bom! Feche a porta, a gente está congelando aqui!' },
        { speaker: 'them', text: 'Allez, on descend. Un chocolat nous attend.', pt: 'Vamos descer. Um chocolate nos espera.' },
      ],
    },
    {
      scene: 'Dernier jour : Solveig décide si tu mérites ton diplôme de la neige.',
      scenePt: 'Último dia: a Solveig decide se você merece o seu diploma da neve.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Voilà la dernière descente. Laquelle tu choisis ?', pt: 'Esta é a última descida. Qual você escolhe?' },
        { speaker: 'you', text: 'Pas la noire ! La ____ verte est la plus facile.', answer: 'piste', wrong: ['pistes', 'piège', 'pitié'], pt: 'A preta, não! A pista verde é a mais fácil.' },
        { speaker: 'them', text: 'Ah non, tu la connais par cœur !', pt: 'Ah, não, essa você conhece de cor!' },
        { speaker: 'you', text: "La piste verte ? C'est du ____ !", answer: 'gâteau', wrong: ['château', 'bateau', 'sucre'], pt: 'A pista verde? É moleza!' },
        { speaker: 'them', text: 'Justement ! On prend la bleue. Règle numéro un ?', pt: 'Por isso mesmo! Vamos na azul. Regra número um?' },
        { speaker: 'you', text: "N'____ pas dans les virages !", answer: 'accélère', wrong: ['accélérions', 'accélèrent', 'accélérer'], pt: 'Não acelere nas curvas!' },
        { speaker: 'them', text: 'Et numéro deux ? Ton équipement ?', pt: 'E número dois? O seu equipamento?' },
        { speaker: 'you', text: 'Facile : le ____ est obligatoire.', answer: 'casque', wrong: ['casques', 'casquette', 'carte'], pt: 'Fácil: o capacete é obrigatório.' },
        { speaker: 'them', text: "Bien. Ton ami là-bas n'a pas d'écharpe. Dis-lui !", pt: 'Bom. O seu amigo ali está sem cachecol. Diga a ele!' },
        { speaker: 'you', text: 'Hé ! Mets une ____ !', answer: 'écharpe', wrong: ['écharpes', 'échange', 'écart'], pt: 'Ei! Ponha um cachecol!' },
        { speaker: 'them', text: 'Parfait. Allez, trois, deux, un... Regarde, tu glisses !', pt: 'Perfeito. Vamos, três, dois, um... Olhe, você está deslizando!' },
        { speaker: 'you', text: 'Attention, ça ____ ! Il y a un arbre !', answer: 'dérape', wrong: ['dérapes', 'dérapent', 'déraper'], pt: 'Cuidado, está derrapando! Tem uma árvore!' },
        { speaker: 'them', text: "Bravo, tu m'as sauvé la vie !", pt: 'Parabéns, você me salvou a vida!' },
        { speaker: 'you', text: 'Oh là là, mon cœur a ____.', answer: 'accéléré', wrong: ['accélérez', 'accélérions', 'accélèrent'], pt: 'Nossa, o meu coração acelerou.' },
        { speaker: 'them', text: 'Le mien aussi. Et ta famille, elle viendra ici un jour ?', pt: 'O meu também. E a sua família, vai vir aqui um dia?' },
        { speaker: 'you', text: "J'espère ! Toute la famille est ____.", answer: 'sportive', wrong: ['sportif', 'sportifs', 'spectacle'], pt: 'Tomara! A família inteira é esportiva.' },
        { speaker: 'them', text: 'Alors je les attends. On fête ton diplôme ce soir ?', pt: 'Então espero todos. Vamos comemorar o seu diploma hoje à noite?' },
        { speaker: 'you', text: 'On se retrouve au coin du ____ ?', answer: 'feu', wrong: ['fou', 'jeu', 'four'], pt: 'A gente se encontra ao pé do fogo?' },
        { speaker: 'them', text: 'Avec du chocolat. Tu as gagné !', pt: 'Com chocolate. Você ganhou!' },
      ],
    },
  ],
}
