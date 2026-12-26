import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 32: the Magdalen Islands. Wind, red cliffs, kites, storms and shipwrecks.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:08'].boss

export const phase32: Phase = {
  id: 'fr:b1:08',
  number: 32,
  cefr: 'B1',
  city: 'Ilhas da Madalena',
  region: 'Canadá',
  arrival: 'Falésias vermelhas, dunas compridas e um vento que leva o chapéu, a toalha e a conversa. Segure firme o que você disser.',
  senses: [
    s("s'envoler", 'verb', {
      definition: "partir dans l'air, comme un oiseau",
      definitionPt: 'sair pelo ar, como uma ave',
      translationPt: 'voar, levantar voo', english: 'to fly away', topics: ['actions'],
      examples: [
        x("Mon chapeau s'est ____ !", 'envolé', 'O meu chapéu voou!', 'pc'),
        x("Les oiseaux s'____ au moindre bruit.", 'envolent', 'As aves levantam voo ao menor barulho.'),
        x("Tiens bien la tente, elle va s'____ !", 'envoler', 'Segure bem a barraca, ela vai voar!', 'inf'),
      ],
      explanation: {
        lead: "**Voler** é voar; **s'envoler**, sair voando.",
        blocks: [
          block('Decolar', 'O avião usa outro verbo.', [
            ["l'avion **décolle**", 'o avião decola'],
          ]),
        ],
      },
    }),
    s('gonfler', 'verb', {
      definition: "remplir d'air",
      definitionPt: 'encher de ar',
      translationPt: 'encher, inflar, inchar', english: 'to inflate', topics: ['actions'],
      examples: [
        x('Le vent ____ les voiles.', 'gonfle', 'O vento enche as velas.'),
        x('Ma cheville a ____.', 'gonflé', 'O meu tornozelo inchou.', 'pc'),
        x('Il faut ____ le bateau.', 'gonfler', 'É preciso encher o bote.', 'inf'),
      ],
      explanation: {
        lead: '**Gonfler** vale para balão, pneu e tornozelo.',
        blocks: [
          block('Encher a paciência', 'Bem falado.', [
            ['tu me **gonfles** !', 'você me enche!'],
          ]),
        ],
      },
    }),
    s('balayer', 'verb', {
      definition: 'nettoyer le sol ; aussi, tout emporter',
      definitionPt: 'limpar o chão; também, levar tudo',
      translationPt: 'varrer', english: 'to sweep', topics: ['home', 'actions'],
      examples: [
        x('Le vent ____ la plage.', 'balaie', 'O vento varre a praia.'),
        x("J'ai ____ le sable de la cuisine.", 'balayé', 'Varri a areia da cozinha.', 'pc'),
        x("Tu peux ____ l'entrée ?", 'balayer', 'Você pode varrer a entrada?', 'inf'),
      ],
      explanation: {
        lead: 'O "y" vira "i" antes de som mudo: je bala**i**e, nous bala**y**ons.',
        blocks: [
          block('A vassoura', 'Sem ela, nada feito.', [
            ['un **balai**', 'uma vassoura'],
          ]),
        ],
      },
    }),
    s('déchirer', 'verb', {
      definition: 'mettre en morceaux un papier ou un tissu',
      definitionPt: 'pôr em pedaços um papel ou um tecido',
      translationPt: 'rasgar', english: 'to tear', topics: ['actions'],
      examples: [
        x('Le vent a ____ le drapeau.', 'déchiré', 'O vento rasgou a bandeira.', 'pc'),
        x('Elle ____ la lettre en deux.', 'déchire', 'Ela rasga a carta em duas.'),
        x('Attention, tu vas ____ ta manche.', 'déchirer', 'Cuidado, você vai rasgar a sua manga.', 'inf'),
      ],
      explanation: {
        lead: '**Déchirer** é "rasgar". Na gíria, **ça déchire !** é "é demais!".',
        blocks: [
          block('É demais!', 'Gíria positiva.', [
            ['ta musique **déchire** !', 'a sua música arrasa!'],
          ]),
        ],
      },
    }),
    s('redouter', 'verb', {
      definition: "avoir très peur d'une chose qui peut arriver",
      definitionPt: 'ter muito medo de uma coisa que pode acontecer',
      translationPt: 'temer', english: 'to dread', topics: ['feelings'],
      synonyms: { craindre: 'temer' },
      examples: [
        x('Les marins ____ cette côte.', 'redoutent', 'Os marinheiros temem esta costa.'),
        x('Je ____ ce moment.', 'redoutais', 'Eu temia este momento.', 'im'),
        x("Tout le monde ____ l'hiver.", 'redoute', 'Todo mundo teme o inverno.'),
      ],
      explanation: {
        lead: '**Redouter** é mais forte que **avoir peur**: um medo que espera.',
        blocks: [
          block('Medo em três graus', 'Do comum ao forte.', [
            ["j'ai **peur** du noir", 'tenho medo do escuro'],
            ["je **redoute** l'examen", 'estou apavorado com a prova'],
          ]),
        ],
      },
    }),
    s('affronter', 'verb', {
      definition: 'regarder un danger en face et se battre',
      definitionPt: 'olhar um perigo de frente e lutar',
      translationPt: 'enfrentar', english: 'to face', topics: ['actions'],
      examples: [
        x('Ils ____ la mer chaque jour.', 'affrontent', 'Eles enfrentam o mar todos os dias.'),
        x('Elle a ____ sa peur.', 'affronté', 'Ela enfrentou o seu medo.', 'pc'),
        x('Il faut ____ le problème.', 'affronter', 'É preciso enfrentar o problema.', 'inf'),
      ],
      explanation: {
        lead: '**Affronter** é "enfrentar", cara a cara. Não é "afrontar", que é insultar.',
        blocks: [
          block('Dois times', 'No esporte.', [
            ["les deux équipes s'**affrontent**", 'os dois times se enfrentam'],
          ]),
        ],
      },
    }),
    s('secouer', 'verb', {
      definition: 'bouger très fort dans tous les sens',
      definitionPt: 'mexer muito forte para todos os lados',
      translationPt: 'sacudir, abalar', english: 'to shake', topics: ['actions'],
      examples: [
        x('Le vent ____ les fenêtres.', 'secoue', 'O vento sacode as janelas.'),
        x('____ la serviette dehors !', 'Secoue', 'Sacuda a toalha lá fora!', 'i'),
        x('La nouvelle nous a ____.', 'secoués', 'A notícia nos abalou.', 'pc'),
      ],
      explanation: {
        lead: "**Secouer** é sacudir. No frasco de suco: **agiter avant d'ouvrir**.",
        blocks: [
          block('Mexa-se!', 'Com "se", é reagir.', [
            ['**secoue**-toi !', 'reaja!'],
          ]),
        ],
      },
    }),
    s('retenir', 'verb', {
      definition: 'tenir pour empêcher de partir ; aussi, garder en tête',
      definitionPt: 'segurar para impedir de ir; também, guardar na cabeça',
      translationPt: 'segurar, reter, memorizar', english: 'to hold back, to remember', topics: ['actions'],
      examples: [
        x('____ le chien !', 'Retiens', 'Segure o cachorro!', 'i'),
        x("Je n'ai pas ____ ton nom.", 'retenu', 'Eu não guardei o seu nome.', 'pc'),
        x('Une corde ____ le canot.', 'retient', 'Uma corda segura a canoa.'),
      ],
      explanation: {
        lead: '**Retenir** é segurar: uma pessoa, uma lágrima, um nome na memória.',
        blocks: [
          block('Prender a respiração', 'Mais um uso.', [
            ['**retiens** ta respiration', 'prenda a respiração'],
          ]),
        ],
      },
    }),
    s('égarer', 'verb', {
      definition: 'ne plus trouver une chose',
      definitionPt: 'não achar mais uma coisa',
      translationPt: 'perder, extraviar', english: 'to misplace', topics: ['actions'],
      synonyms: { perdre: 'perder' },
      examples: [
        x("J'ai ____ mes clés.", 'égaré', 'Perdi as minhas chaves.', 'pc'),
        x('Il ____ toujours ses papiers.', 'égare', 'Ele sempre perde os documentos.'),
        x("Un touriste s'est ____ dans les dunes.", 'égaré', 'Um turista se perdeu nas dunas.', 'pc'),
      ],
      explanation: {
        lead: '**Égarer** é perder por distração, e a coisa pode reaparecer.',
        blocks: [
          block('Perdido', 'Animais e bagagens.', [
            ['un chien **égaré**', 'um cachorro perdido'],
          ]),
        ],
      },
    }),
    s('couvrir', 'verb', {
      definition: 'mettre une chose sur une autre pour la protéger',
      definitionPt: 'pôr uma coisa sobre outra para protegê-la',
      translationPt: 'cobrir, agasalhar', english: 'to cover', topics: ['actions'],
      examples: [
        x('Le sable ____ la route.', 'couvre', 'A areia cobre a estrada.'),
        x('____-toi bien !', 'Couvre', 'Agasalhe-se bem!', 'i'),
        x('Elle a ____ le bateau.', 'couvert', 'Ela cobriu o barco.', 'pc'),
      ],
      explanation: {
        lead: '**Couvrir** segue **ouvrir**: je couvre, couvert.',
        blocks: [
          block('Pôr a mesa', 'O mesmo particípio, outra coisa.', [
            ['mettre le **couvert**', 'pôr a mesa'],
          ]),
        ],
      },
    }),
    s('repousser', 'verb', {
      definition: 'pousser loin de soi ; aussi, mettre à plus tard',
      definitionPt: 'empurrar para longe de si; também, deixar para mais tarde',
      translationPt: 'afastar, adiar', english: 'to push back, to postpone', topics: ['actions', 'time'],
      examples: [
        x('Le vent nous ____ vers la plage.', 'repousse', 'O vento nos empurra de volta para a praia.'),
        x('On a ____ le départ à lundi.', 'repoussé', 'Adiamos a partida para segunda.', 'pc'),
        x("Ils ont ____ l'ennemi.", 'repoussé', 'Eles repeliram o inimigo.', 'pc'),
      ],
      explanation: {
        lead: '**Repousser** é empurrar de volta: gente, inimigo ou data.',
        blocks: [
          block('Crescer de novo', 'O cabelo também "repousse".', [
            ['mes cheveux **repoussent**', 'o meu cabelo está crescendo de novo'],
          ]),
        ],
      },
    }),
    s('cependant', 'adverb', {
      definition: 'mot pour montrer une opposition',
      definitionPt: 'palavra para mostrar uma oposição',
      translationPt: 'no entanto', english: 'however', topics: ['communication'],
      synonyms: { pourtant: 'no entanto' },
      examples: [
        x('Il pleut. ____, on sort.', 'Cependant', 'Está chovendo. No entanto, a gente vai sair.', 'p', { wrong: ['Notamment', 'Jadis', 'Légèrement'] }),
        x("C'est beau, ____ il y a trop de vent.", 'cependant', 'É bonito, no entanto venta demais.', 'p', { wrong: ['notamment', 'ensuite', 'jadis'] }),
        x('Elle a ____ accepté.', 'cependant', 'Ela, no entanto, aceitou.', 'pc', { wrong: ['demain', 'rarement', 'également'] }),
      ],
      explanation: {
        lead: '**Cependant** é o "no entanto" da escrita. Na conversa, **mais** ou **pourtant**.',
        blocks: [
          block('Do falado ao escrito', 'A mesma oposição.', [
            ['**mais**', 'mas'],
            ['**pourtant**', 'mas, no entanto'],
            ['**cependant**', 'no entanto'],
          ]),
        ],
      },
    }),
    s('toutefois', 'adverb', {
      definition: 'mais, dans un style formel',
      definitionPt: 'mas, num estilo formal',
      translationPt: 'todavia', english: 'nevertheless', topics: ['communication'],
      synonyms: { cependant: 'no entanto' },
      examples: [
        x('Le bateau part ; ____, il aura du retard.', 'toutefois', 'O barco sai; todavia, vai atrasar.', 'f', { wrong: ['notamment', 'jadis', 'légèrement'] }),
        x("Je viens, si ____ tu es d'accord.", 'toutefois', 'Eu venho, se é que você concorda.', 'p', { wrong: ['jadis', 'légèrement', 'brusquement'] }),
        x("C'est cher. ____, ça vaut le coup.", 'Toutefois', 'É caro. Todavia, vale a pena.', 'p', { wrong: ['Jadis', 'Légèrement', 'Notamment'] }),
      ],
      explanation: {
        lead: '**Toutefois** é o "todavia" do francês, quase a mesma palavra.',
        blocks: [
          block('Montagem', 'Duas peças conhecidas.', [
            ['**toute** la nuit', 'a noite toda'],
            ['une **fois**', 'uma vez'],
          ]),
        ],
      },
    }),
    s('néanmoins', 'adverb', {
      definition: 'malgré cela',
      definitionPt: 'apesar disso',
      translationPt: 'contudo, ainda assim', english: 'nonetheless', topics: ['communication'],
      examples: [
        x('Il est fatigué, il continue ____.', 'néanmoins', 'Ele está cansado, ainda assim continua.', 'p', { wrong: ['jadis', 'légèrement', 'quelquefois'] }),
        x("C'est dangereux. ____, ils y vont.", 'Néanmoins', 'É perigoso. Ainda assim, eles vão.', 'p', { wrong: ['Jadis', 'Notamment', 'Forcément'] }),
        x('Elle a ____ raison.', 'néanmoins', 'Ela, contudo, tem razão.', 'p', { wrong: ['jadis', 'légèrement', 'brusquement'] }),
      ],
      explanation: {
        lead: '**Néant** é "nada": "nem por isso menos". Bem formal.',
        blocks: [
          block('Sem formalidade', 'Troque por esta.', [
            ['**quand même**', 'mesmo assim'],
          ]),
        ],
      },
    }),
    s('cerf-volant', 'noun', {
      definition: "jouet qui vole au bout d'un fil",
      definitionPt: 'brinquedo que voa na ponta de uma linha',
      translationPt: 'pipa', english: 'kite', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Mon ____ touche les nuages.', 'cerf-volant', 'A minha pipa toca nas nuvens.'),
        x('On fait voler un ____ sur la plage ?', 'cerf-volant', 'Vamos soltar pipa na praia?'),
        x('Ce ____ a une queue de dragon.', 'cerf-volant', 'Esta pipa tem um rabo de dragão.'),
      ],
      explanation: {
        lead: '"Cervo voador"! No plural, os dois mudam: **des cerfs-volants**.',
        blocks: [
          block('Dois bichos juntos', 'O cervo você já conhece.', [
            ['un **cerf**', 'um cervo'],
          ]),
        ],
      },
    }),
    s('dune', 'noun', {
      definition: 'petite montagne de sable',
      definitionPt: 'montanha pequena de areia',
      translationPt: 'duna', english: 'dune', gender: 'f', topics: ['nature'],
      examples: [
        x('Les enfants roulent dans les ____.', 'dunes', 'As crianças rolam nas dunas.'),
        x('La ____ protège le village.', 'dune', 'A duna protege a vila.'),
        x('Ne marchez pas sur la ____.', 'dune', 'Não andem na duna.', 'i'),
      ],
      explanation: {
        lead: '**Dune** tem o "u" de biquinho: "dün".',
        blocks: [
          block('"U" de biquinho', 'Boca de assobio, som de "i".', [
            ['la l**u**ne, une d**u**ne', 'a lua, uma duna'],
          ]),
        ],
      },
    }),
    s('argile', 'noun', {
      definition: "terre rouge ou grise qu'on utilise pour faire des pots",
      definitionPt: 'terra vermelha ou cinza que se usa para fazer potes',
      translationPt: 'argila, barro', english: 'clay', gender: 'f', topics: ['nature'],
      examples: [
        x('Les falaises sont en ____ rouge.', 'argile', 'As falésias são de argila vermelha.'),
        x('Elle fait des bols en ____.', 'argile', 'Ela faz tigelas de barro.'),
        x("L'____ colle aux chaussures.", 'argile', 'O barro gruda nos sapatos.'),
      ],
      explanation: {
        lead: '**Argile** é feminino, mesmo que o "l\'" esconda.',
        blocks: [
          block('O gênero escondido', 'O adjetivo revela.', [
            ["l'argile **verte**", 'a argila verde'],
          ]),
        ],
      },
    }),
    s('îlot', 'noun', {
      definition: 'toute petite île',
      definitionPt: 'ilha bem pequena',
      translationPt: 'ilhota', english: 'islet', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x("Personne n'habite sur cet ____.", 'îlot', 'Ninguém mora nesta ilhota.'),
        x("Des phoques dorment sur l'____.", 'îlot', 'Focas dormem na ilhota.'),
        x("On compte une dizaine d'____.", 'îlots', 'Contam-se umas dez ilhotas.'),
      ],
      explanation: {
        lead: '**-ot** diminui: **île**, ilha; **îlot**, ilhota. E é masculino!',
        blocks: [
          block('-ot = -ote, -ota', 'Mais um diminutivo.', [
            ['un chi**ot**', 'um filhote de cachorro'],
          ]),
        ],
      },
    }),
    s('rafale', 'noun', {
      definition: 'coup de vent très fort et très court',
      definitionPt: 'golpe de vento muito forte e muito curto',
      translationPt: 'rajada', english: 'gust', gender: 'f', topics: ['nature'],
      examples: [
        x('Une ____ a emporté la tente.', 'rafale', 'Uma rajada levou a barraca.', 'pc'),
        x('On attend des ____ à cent kilomètres.', 'rafales', 'Esperam-se rajadas de cem quilômetros por hora.'),
        x('Entre deux ____, il fait beau.', 'rafales', 'Entre duas rajadas, o tempo fica bom.'),
      ],
      explanation: {
        lead: '**Rafale** é rajada de vento, de tiro e de fotos.',
        blocks: [
          block('No celular', 'Fotos em sequência.', [
            ['le mode **rafale**', 'o modo de disparo contínuo'],
          ]),
        ],
      },
    }),
    s('marée', 'noun', {
      definition: 'mouvement de la mer qui monte et qui descend',
      definitionPt: 'movimento do mar que sobe e desce',
      translationPt: 'maré', english: 'tide', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ monte vite.', 'marée', 'A maré sobe rápido.'),
        x('On part avec la ____.', 'marée', 'A gente parte com a maré.'),
        x('Les grandes ____ cachent la plage.', 'marées', 'As grandes marés escondem a praia.'),
      ],
      explanation: {
        lead: '**Marée** é "maré", e **marée noire** é um vazamento de petróleo.',
        blocks: [
          block('Contra a maré', 'A mesma imagem.', [
            ['à contre-**courant**', 'contra a corrente'],
          ]),
        ],
      },
    }),
    s('algue', 'noun', {
      definition: 'plante qui vit dans la mer',
      definitionPt: 'planta que vive no mar',
      translationPt: 'alga', english: 'seaweed', gender: 'f', topics: ['nature', 'food'],
      examples: [
        x("L'____ a un goût de mer.", 'algue', 'A alga tem gosto de mar.'),
        x("La plage est couverte d'____.", 'algues', 'A praia está coberta de algas.'),
        x('Elle vend du savon aux ____.', 'algues', 'Ela vende sabonete de algas.'),
      ],
      explanation: {
        lead: '**Algue**: o "u" só protege o som de "g". Diga "alg".',
        blocks: [
          block('O "u" mudo', 'Depois de "g".', [
            ['la lan**gue**, une ba**gue**', 'a língua, um anel'],
          ]),
        ],
      },
    }),
    s('moule', 'noun', {
      definition: 'fruit de mer à deux parties noires',
      definitionPt: 'fruto do mar de duas partes pretas',
      translationPt: 'mexilhão', english: 'mussel', gender: 'f', topics: ['food'],
      examples: [
        x('On mange des ____ avec des frites.', 'moules', 'A gente come mexilhões com batata frita.'),
        x('Cette ____ est fermée, ne la mange pas.', 'moule', 'Este mexilhão está fechado, não o coma.', 'i'),
        x('Il ramasse des ____ à marée basse.', 'moules', 'Ele cata mexilhões na maré baixa.'),
      ],
      explanation: {
        lead: '**Une moule** é o mexilhão; **un moule** é a forma de bolo!',
        blocks: [
          block('O artigo manda', 'A receita também.', [
            ['**une** moule', 'um mexilhão'],
            ['**un** moule à gâteau', 'uma forma de bolo'],
          ]),
        ],
      },
    }),
    s('coquille', 'noun', {
      definition: "maison dure d'un œuf ou d'un animal de mer",
      definitionPt: 'casa dura de um ovo ou de um animal do mar',
      translationPt: 'concha, casca', english: 'shell', gender: 'f', topics: ['nature'],
      examples: [
        x("J'ai trouvé une ____ rose.", 'coquille', 'Achei uma concha rosa.', 'pc'),
        x("La ____ de l'œuf est cassée.", 'coquille', 'A casca do ovo está quebrada.'),
        x('Elle décore ses murs avec des ____.', 'coquilles', 'Ela enfeita as paredes com conchas.'),
      ],
      explanation: {
        lead: '**Coquille** é a concha, a casca do ovo e o erro de digitação.',
        blocks: [
          block('Vieira', 'O prato famoso.', [
            ['une **coquille** Saint-Jacques', 'uma vieira'],
          ]),
        ],
      },
    }),
    s('naufrage', 'noun', {
      definition: "accident d'un bateau qui coule",
      definitionPt: 'acidente de um navio que afunda',
      translationPt: 'naufrágio', english: 'shipwreck', gender: 'm', topics: ['transport', 'nature'],
      examples: [
        x('Il y a eu quatre cents ____ ici.', 'naufrages', 'Houve quatrocentos naufrágios aqui.', 'pc'),
        x('Le ____ a eu lieu en 1871.', 'naufrage', 'O naufrágio aconteceu em 1871.', 'pc'),
        x('Trois marins ont survécu au ____.', 'naufrage', 'Três marinheiros sobreviveram ao naufrágio.', 'pc'),
      ],
      explanation: {
        lead: '**Naufrage** é "naufrágio": em -age, masculino.',
        blocks: [
          block('Náufrago', 'A pessoa.', [
            ['un **naufragé**', 'um náufrago'],
          ]),
        ],
      },
    }),
    s('épave', 'noun', {
      definition: 'bateau mort au fond de la mer',
      definitionPt: 'navio morto no fundo do mar',
      translationPt: 'destroço, navio naufragado', english: 'wreck', gender: 'f', topics: ['transport'],
      examples: [
        x('Une ____ dort sous le sable.', 'épave', 'Um navio naufragado dorme embaixo da areia.'),
        x("On plonge pour voir l'____.", 'épave', 'A gente mergulha para ver o navio naufragado.'),
        x('Sa voiture est une ____.', 'épave', 'O carro dele é uma sucata.'),
      ],
      explanation: {
        lead: '**Épave** serve para o navio, o carro velho e, com pena, para gente.',
        blocks: [
          block('Primeiro um, depois o outro', 'Acidente e resto.', [
            ['le **naufrage**', 'o naufrágio'],
            ["l'**épave**", 'o que sobrou'],
          ]),
        ],
      },
    }),
    s('bouée', 'noun', {
      definition: 'objet qui flotte et qui aide à ne pas couler',
      definitionPt: 'objeto que boia e que ajuda a não afundar',
      translationPt: 'boia', english: 'buoy', gender: 'f', topics: ['transport', 'sports'],
      examples: [
        x('Lance-lui la ____ !', 'bouée', 'Jogue a boia para ele!', 'i'),
        x('Ne nagez pas après les ____.', 'bouées', 'Não nadem depois das boias.', 'i'),
        x('Ma fille a une ____ en forme de canard.', 'bouée', 'A minha filha tem uma boia em forma de pato.'),
      ],
      explanation: {
        lead: '**Bouée** é "boia". Diga "bu-ê".',
        blocks: [
          block('Salva-vidas', 'O nome completo.', [
            ['une **bouée** de sauvetage', 'uma boia salva-vidas'],
          ]),
        ],
      },
    }),
    s('crique', 'noun', {
      definition: 'petite plage cachée entre les rochers',
      definitionPt: 'praia pequena escondida entre os rochedos',
      translationPt: 'enseada', english: 'cove', gender: 'f', topics: ['nature', 'places'],
      examples: [
        x('On se baigne dans une ____ déserte.', 'crique', 'A gente toma banho de mar numa enseada deserta.'),
        x("La ____ est à l'abri du vent.", 'crique', 'A enseada é protegida do vento.'),
        x('Des pirates se cachaient dans ces ____.', 'criques', 'Piratas se escondiam nestas enseadas.', 'im'),
      ],
      explanation: {
        lead: '**Crique** é a prainha secreta. Maior que ela, **une baie**.',
        blocks: [
          block('Do menor ao maior', 'O mar entra na terra.', [
            ['une **crique**', 'uma enseada'],
            ['une **baie**', 'uma baía'],
            ['un **golfe**', 'um golfo'],
          ]),
        ],
      },
    }),
    s('lagune', 'noun', {
      definition: 'eau de mer calme, séparée par du sable',
      definitionPt: 'água de mar calma, separada por areia',
      translationPt: 'laguna', english: 'lagoon', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ brille au soleil.', 'lagune', 'A laguna brilha no sol.'),
        x('On fait du kayak sur la ____.', 'lagune', 'A gente anda de caiaque na laguna.'),
        x('Les ____ sont peu profondes.', 'lagunes', 'As lagunas são pouco profundas.'),
      ],
      explanation: {
        lead: '**Lagune** é "laguna", com o "u" de biquinho.',
        blocks: [
          block('Lagoa de coral', 'Outra palavra.', [
            ['un **lagon** bleu', 'uma lagoa azul (de coral)'],
          ]),
        ],
      },
    }),
    s('canot', 'noun', {
      definition: 'petit bateau léger',
      definitionPt: 'barco pequeno e leve',
      translationPt: 'canoa, bote', english: 'canoe, small boat', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ danse sur les vagues.', 'canot', 'A canoa dança nas ondas.'),
        x('Tout le monde dans les ____ !', 'canots', 'Todo mundo nos botes!'),
        x('Il répare son vieux ____.', 'canot', 'Ele conserta a sua velha canoa.'),
      ],
      explanation: {
        lead: '**Canot** é "canoa" no Canadá e "bote" na França. O "t" é mudo.',
        blocks: [
          block('Bote salva-vidas', 'No navio.', [
            ['un **canot** de sauvetage', 'um bote salva-vidas'],
          ]),
        ],
      },
    }),
    s('péninsule', 'noun', {
      definition: "terre entourée d'eau, sauf d'un côté",
      definitionPt: 'terra cercada de água, menos de um lado',
      translationPt: 'península', english: 'peninsula', gender: 'f', topics: ['nature', 'places'],
      examples: [
        x('On fait le tour de la ____.', 'péninsule', 'A gente dá a volta na península.'),
        x('La ____ est reliée par une route.', 'péninsule', 'A península está ligada por uma estrada.'),
        x('Le Portugal est sur une ____.', 'péninsule', 'Portugal fica numa península.'),
      ],
      explanation: {
        lead: '**Péninsule** traz **insule**, "ilha": quase uma ilha. Também **presqu\'île**.',
        blocks: [
          block('Quase ilha', 'O nome mais simples.', [
            ["une **presqu'île**", 'uma península'],
          ]),
        ],
      },
    }),
    s('averse', 'noun', {
      definition: 'pluie forte qui ne dure pas',
      definitionPt: 'chuva forte que não dura',
      translationPt: 'pancada de chuva', english: 'shower', gender: 'f', topics: ['nature'],
      examples: [
        x('Une ____ nous a surpris.', 'averse', 'Uma pancada de chuva nos surpreendeu.', 'pc'),
        x("Ce n'est qu'une ____, attendons.", 'averse', 'É só uma pancada de chuva, vamos esperar.', 'i'),
        x("Ils annoncent des ____ l'après-midi.", 'averses', 'Estão anunciando pancadas de chuva à tarde.'),
      ],
      explanation: {
        lead: '**Averse** é a chuva que cai de uma vez e passa.',
        blocks: [
          block('Três chuvas', 'Do pouco ao muito.', [
            ['une **goutte**', 'uma gota'],
            ['une **averse**', 'uma pancada'],
            ['un **orage**', 'um temporal'],
          ]),
        ],
      },
    }),
    s('grêle', 'noun', {
      definition: 'morceaux de glace qui tombent du ciel',
      definitionPt: 'pedaços de gelo que caem do céu',
      translationPt: 'granizo', english: 'hail', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ a cassé une vitre.', 'grêle', 'O granizo quebrou um vidro.', 'pc'),
        x('Il est tombé de la ____ cette nuit.', 'grêle', 'Caiu granizo esta noite.', 'pc'),
        x('La ____ fait un bruit terrible.', 'grêle', 'O granizo faz um barulho terrível.'),
      ],
      explanation: {
        lead: '**Grêle** é feminina: "a" granizo. Diga "grél".',
        blocks: [
          block('Gripe ou granizo?', 'Só uma letra.', [
            ['la **grippe**', 'a gripe'],
            ['la **grêle**', 'o granizo'],
          ]),
        ],
      },
    }),
    s('toit', 'noun', {
      definition: 'partie de la maison qui protège de la pluie',
      definitionPt: 'parte da casa que protege da chuva',
      translationPt: 'telhado, teto', english: 'roof', gender: 'm', topics: ['home'],
      examples: [
        x('Le vent a emporté le ____.', 'toit', 'O vento levou o telhado.', 'pc'),
        x('Le chat dort sur le ____.', 'toit', 'O gato dorme no telhado.'),
        x('Ici, les ____ sont rouges ou bleus.', 'toits', 'Aqui, os telhados são vermelhos ou azuis.'),
      ],
      explanation: {
        lead: '**Toit** soa igual a **toi**, "você": "tuá".',
        blocks: [
          block('Mesmo som', 'Um abriga, o outro escuta.', [
            ['un **toit**', 'um telhado'],
            ["c'est pour **toi**", 'é para você'],
          ]),
        ],
      },
    }),
    s('abondant', 'adjective', {
      definition: 'en très grande quantité',
      definitionPt: 'em quantidade muito grande',
      translationPt: 'abundante', english: 'abundant', topics: ['descriptions'],
      examples: [
        x('La pêche est ____ cette année.', 'abondante', 'A pesca está abundante este ano.'),
        x('De la neige ____ bloque la route.', 'abondante', 'Neve abundante bloqueia a estrada.'),
        x('On nous a servi un repas ____.', 'abondant', 'Serviram-nos uma refeição farta.', 'pc'),
      ],
      explanation: {
        lead: '**Abondant** é "abundante", com "o" no lugar do "u".',
        blocks: [
          block('À vontade', 'O jeito falado.', [
            ['il y en a **plein** !', 'tem um monte!'],
          ]),
        ],
      },
    }),
    s('venteux', 'adjective', {
      definition: 'où il y a beaucoup de vent',
      definitionPt: 'onde venta muito',
      translationPt: 'ventoso', english: 'windy', topics: ['nature', 'descriptions'],
      examples: [
        x("C'est l'endroit le plus ____ du pays.", 'venteux', 'É o lugar mais ventoso do país.'),
        x('Quelle journée ____ !', 'venteuse', 'Que dia ventoso!'),
        x('Les îles sont ____ en automne.', 'venteuses', 'As ilhas são ventosas no outono.'),
      ],
      explanation: {
        lead: 'Vem de **vent**. No feminino, **venteuse**.',
        blocks: [
          block('O tempo em -eux', 'Mais dois.', [
            ['un ciel nuag**eux**', 'um céu nublado'],
            ['un jour pluvi**eux**', 'um dia chuvoso'],
          ]),
        ],
      },
    }),
    s('humble', 'adjective', {
      definition: 'simple, qui ne se croit pas supérieur',
      definitionPt: 'simples, que não se acha superior',
      translationPt: 'humilde', english: 'humble', topics: ['descriptions', 'people'],
      antonym: ['orgueilleux', 'orgulhoso'],
      examples: [
        x("C'est un homme ____ et droit.", 'humble', 'É um homem humilde e correto.'),
        x('La mer rend ____.', 'humble', 'O mar deixa a gente humilde.'),
        x("Ils habitent d'____ maisons de bois.", 'humbles', 'Eles moram em humildes casas de madeira.'),
      ],
      explanation: {
        lead: '**Humble**: "œ̃bl", com o "um" nasal de **parfum**.',
        blocks: [
          block('Som "um"', 'Os dois juntos.', [
            ['un parf**um** h**um**ble', 'um perfume simples'],
          ]),
        ],
      },
    }),
    s('chaleureux', 'adjective', {
      definition: 'très gentil, qui accueille avec le cœur',
      definitionPt: 'muito gentil, que acolhe com o coração',
      translationPt: 'caloroso', english: 'warm', topics: ['descriptions', 'people'],
      antonym: ['froid', 'frio'],
      examples: [
        x('Merci pour cet accueil ____.', 'chaleureux', 'Obrigado por esta acolhida calorosa.'),
        x("Les gens d'ici sont ____.", 'chaleureux', 'As pessoas daqui são calorosas.'),
        x('Une voix ____ me répond.', 'chaleureuse', 'Uma voz calorosa me responde.'),
      ],
      explanation: {
        lead: 'Vem de **chaleur**, "calor", mas só para gente. Clima quente é **chaud**.',
        blocks: [
          block('Calor: dois adjetivos', 'Tempo ou abraço.', [
            ['un temps **chaud**', 'um tempo quente'],
            ['un accueil **chaleureux**', 'uma acolhida calorosa'],
          ]),
        ],
      },
    }),
    s('brutal', 'adjective', {
      definition: 'très violent ; aussi, soudain',
      definitionPt: 'muito violento; também, repentino',
      translationPt: 'brutal, brusco', english: 'brutal', topics: ['descriptions'],
      examples: [
        x('Le choc a été ____.', 'brutal', 'O choque foi brutal.', 'pc'),
        x("Une tempête ____ a frappé l'île.", 'brutale', 'Uma tempestade brutal atingiu a ilha.', 'pc'),
        x('Les changements de temps sont ____.', 'brutaux', 'As mudanças de tempo são bruscas.'),
      ],
      explanation: {
        lead: 'Plural **brutaux**, feminino **brutale**. O final se diz "ô".',
        blocks: [
          block('-al, -aux', 'De novo.', [
            ['un ami roy**al**, des amis roy**aux**', 'um amigo real, amigos reais'],
          ]),
        ],
      },
    }),
    s('intense', 'adjective', {
      definition: 'très fort',
      definitionPt: 'muito forte',
      translationPt: 'intenso', english: 'intense', topics: ['descriptions'],
      examples: [
        x('Le bleu du ciel est ____.', 'intense', 'O azul do céu é intenso.'),
        x('Une émotion ____ me prend.', 'intense', 'Uma emoção intensa toma conta de mim.'),
        x('Ce furent des jours ____.', 'intenses', 'Foram dias intensos.'),
      ],
      explanation: {
        lead: '**Intense** é igual para os dois gêneros. São dois nasais: "ẽ-tãs".',
        blocks: [
          block('Intensamente', 'O advérbio.', [
            ['vivre **intensément**', 'viver intensamente'],
          ]),
        ],
      },
    }),
    s('puissance', 'noun', {
      definition: 'très grande force',
      definitionPt: 'força muito grande',
      translationPt: 'potência, poder', english: 'power', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ du vent fait peur.', 'puissance', 'A força do vento assusta.'),
        x('Ce moteur a une belle ____.', 'puissance', 'Este motor tem uma bela potência.'),
        x('Les grandes ____ se réunissent.', 'puissances', 'As grandes potências se reúnem.'),
      ],
      explanation: {
        lead: '**Puissance** vem de **pouvoir** (que ele possa, **puisse**).',
        blocks: [
          block('Poderoso', 'O adjetivo.', [
            ['un moteur **puissant**', 'um motor potente'],
          ]),
        ],
      },
    }),
    s('chant', 'noun', {
      definition: 'musique faite avec la voix',
      definitionPt: 'música feita com a voz',
      translationPt: 'canto', english: 'singing, song', gender: 'm', topics: ['music'],
      examples: [
        x('Le ____ des sirènes attire les marins.', 'chant', 'O canto das sereias atrai os marinheiros.'),
        x('Elle prend des cours de ____.', 'chant', 'Ela faz aulas de canto.'),
        x('Les anciens ____ parlent de la mer.', 'chants', 'Os cantos antigos falam do mar.'),
      ],
      explanation: {
        lead: '**Chant** (canto) soa igual a **champ** (campo): "chã".',
        blocks: [
          block('Mesmo som', 'Voz ou trigo.', [
            ["un **chant** d'oiseau", 'um canto de pássaro'],
            ['un **champ** de blé', 'um campo de trigo'],
          ]),
        ],
      },
    }),
    s('refuge', 'noun', {
      definition: "endroit où l'on est à l'abri du danger",
      definitionPt: 'lugar onde se está a salvo do perigo',
      translationPt: 'refúgio', english: 'refuge', gender: 'm', topics: ['places'],
      examples: [
        x("L'église a servi de ____.", 'refuge', 'A igreja serviu de refúgio.', 'pc'),
        x('Cette crique est mon ____.', 'refuge', 'Esta enseada é o meu refúgio.'),
        x('Les ____ pour animaux sont pleins.', 'refuges', 'Os abrigos de animais estão cheios.'),
      ],
      explanation: {
        lead: '**Refuge** é "refúgio". O abrigo de cães também se chama assim.',
        blocks: [
          block('Refugiado', 'A pessoa.', [
            ['un **réfugié**', 'um refugiado'],
          ]),
        ],
      },
    }),
    s('solitaire', 'adjective', {
      definition: 'qui aime être seul ou qui vit seul',
      definitionPt: 'que gosta de ficar sozinho ou que vive sozinho',
      translationPt: 'solitário', english: 'solitary', topics: ['descriptions', 'feelings'],
      examples: [
        x('Le gardien mène une vie ____.', 'solitaire', 'O faroleiro leva uma vida solitária.'),
        x("C'est un arbre ____ sur la dune.", 'solitaire', 'É uma árvore solitária na duna.'),
        x('Les pêcheurs sont souvent ____.', 'solitaires', 'Os pescadores são muitas vezes solitários.'),
      ],
      explanation: {
        lead: '**Solitaire** é "solitário". O jogo de cartas sozinho também!',
        blocks: [
          block('Sozinho por opção', 'Compare.', [
            ['un homme **seul**', 'um homem sozinho'],
            ['un homme **solitaire**', 'um homem solitário'],
          ]),
        ],
      },
    }),
    s('féroce', 'adjective', {
      definition: 'très dangereux et cruel',
      definitionPt: 'muito perigoso e cruel',
      translationPt: 'feroz', english: 'fierce', topics: ['descriptions', 'animals'],
      examples: [
        x('Un vent ____ souffle depuis hier.', 'féroce', 'Um vento feroz sopra desde ontem.'),
        x("Ce chien a l'air ____, mais il est gentil.", 'féroce', 'Este cachorro parece feroz, mas é bonzinho.'),
        x('Des vagues ____ frappent la côte.', 'féroces', 'Ondas ferozes batem na costa.'),
      ],
      explanation: {
        lead: '**Féroce** é "feroz": o "ce" soa "ss".',
        blocks: [
          block('Fome feroz', 'Igual ao português.', [
            ['une faim **féroce**', 'uma fome feroz'],
          ]),
        ],
      },
    }),
    s('plaine', 'noun', {
      definition: 'grande terre plate',
      definitionPt: 'grande terra plana',
      translationPt: 'planície', english: 'plain', gender: 'f', topics: ['nature'],
      examples: [
        x('Le vent court sur la ____.', 'plaine', 'O vento corre pela planície.'),
        x("Rien n'arrête l'œil dans cette ____.", 'plaine', 'Nada para o olhar nesta planície.'),
        x('Les ____ du Canada sont immenses.', 'plaines', 'As planícies do Canadá são imensas.'),
      ],
      explanation: {
        lead: '**Plaine** (planície) soa igual a **pleine** (cheia): "plén".',
        blocks: [
          block('Mesmo som', 'Terra ou copo.', [
            ['la **plaine** est verte', 'a planície é verde'],
            ['la lune est **pleine**', 'a lua está cheia'],
          ]),
        ],
      },
    }),
    s('paille', 'noun', {
      definition: 'tige sèche du blé ; aussi, tube pour boire',
      definitionPt: 'haste seca do trigo; também, tubo para beber',
      translationPt: 'palha, canudo', english: 'straw', gender: 'f', topics: ['nature', 'food'],
      examples: [
        x('Elle porte un chapeau de ____.', 'paille', 'Ela usa um chapéu de palha.'),
        x("Je voudrais une ____, s'il vous plaît.", 'paille', 'Eu queria um canudo, por favor.', 'c'),
        x('Le chien dort dans la ____.', 'paille', 'O cachorro dorme na palha.'),
      ],
      explanation: {
        lead: '**Paille** é a palha e o canudo, que antes era de palha mesmo.',
        blocks: [
          block('Tirar no palitinho', 'O sorteio.', [
            ['tirer à la courte **paille**', 'tirar no palitinho'],
          ]),
        ],
      },
    }),
    s('bord', 'noun', {
      definition: "limite d'une chose ; aussi, intérieur d'un bateau",
      definitionPt: 'limite de uma coisa; também, o interior de um navio',
      translationPt: 'beira, borda, bordo', english: 'edge', gender: 'm', topics: ['places'],
      examples: [
        x("Ne t'approche pas du ____ !", 'bord', 'Não chegue perto da beira!', 'i'),
        x('On vit au ____ de la mer.', 'bord', 'A gente mora à beira-mar.'),
        x('Tout le monde à ____ !', 'bord', 'Todo mundo a bordo!'),
      ],
      explanation: {
        lead: '**Bord** é a beira e o bordo. O "d" é mudo.',
        blocks: [
          block('À beira de', 'Lugar e situação.', [
            ['au **bord** des larmes', 'à beira das lágrimas'],
          ]),
        ],
      },
    }),
    s('saluer', 'verb', {
      definition: 'dire bonjour ou au revoir de la main',
      definitionPt: 'dizer bom dia ou tchau com a mão',
      translationPt: 'cumprimentar', english: 'to greet', topics: ['greetings'],
      examples: [
        x('Tout le monde se ____ ici.', 'salue', 'Todo mundo se cumprimenta aqui.'),
        x('Il nous a ____ de loin.', 'salués', 'Ele nos cumprimentou de longe.', 'pc'),
        x('____ tes parents de ma part.', 'Salue', 'Mande lembranças minhas aos seus pais.', 'i'),
      ],
      explanation: {
        lead: '**Saluer** vem de **salut** ("oi" e "tchau").',
        blocks: [
          block('Oi e tchau', 'A palavra é uma só.', [
            ['**salut** !', 'oi! tchau!'],
          ]),
        ],
      },
    }),
    s('panique', 'noun', {
      definition: "peur très forte qui arrive d'un coup",
      definitionPt: 'medo muito forte que chega de uma vez',
      translationPt: 'pânico', english: 'panic', gender: 'f', topics: ['feelings'],
      examples: [
        x("Pas de ____, c'est juste le vent.", 'panique', 'Sem pânico, é só o vento.'),
        x('La ____ a gagné les passagers.', 'panique', 'O pânico tomou conta dos passageiros.', 'pc'),
        x("J'ai eu un moment de ____.", 'panique', 'Tive um momento de pânico.', 'pc'),
      ],
      explanation: {
        lead: '**Panique** é feminino: **la** panique.',
        blocks: [
          block('Crise de pânico', 'O gênero muda.', [
            ['une crise de **panique**', 'uma crise de pânico'],
          ]),
        ],
      },
    }),
    s('sommeil', 'noun', {
      definition: "état de quelqu'un qui dort, ou envie de dormir",
      definitionPt: 'estado de quem dorme, ou vontade de dormir',
      translationPt: 'sono', english: 'sleep', gender: 'm', topics: ['health'],
      examples: [
        x("J'ai ____, bonne nuit.", 'sommeil', 'Estou com sono, boa noite.'),
        x("Le vent m'a volé mon ____.", 'sommeil', 'O vento roubou o meu sono.', 'pc'),
        x('Ce chien a un ____ léger.', 'sommeil', 'Este cachorro tem um sono leve.'),
      ],
      explanation: {
        lead: '**Avoir sommeil** é "ter sono". O "eil" soa "éi".',
        blocks: [
          block('Sonho e sono', 'Parecidos só em português.', [
            ['le **sommeil**', 'o sono'],
            ['le **rêve**', 'o sonho'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Accroche-toi !', {
      definition: 'pour prévenir avant un moment difficile',
      definitionPt: 'O barco vai pular uma onda enorme.',
      translationPt: 'segure-se!', english: 'Hold on tight!', topics: ['communication', 'transport'],
      example: { text: 'Voilà une grosse vague ! ____-toi !', answer: 'Accroche', wrong: ['Accrocher', 'Croche', 'Approche'], pt: 'Aí vem uma onda grande! Segure-se!' },
      explanation: {
        lead: 'Com vous: **accrochez-vous**. Vale para o barco e para o último mês de estudo.',
        blocks: [
          block('Com calma', 'O contrário.', [
            ['**lâche** la corde', 'solte a corda'],
          ]),
        ],
      },
    }),
    p('À perte de vue', {
      definition: "si loin qu'on ne voit pas la fin",
      definitionPt: 'A praia continua até onde a vista alcança.',
      translationPt: 'a perder de vista', english: 'As far as the eye can see', topics: ['nature', 'places'],
      example: { text: 'Du sable, du sable à ____ de vue.', answer: 'perte', wrong: ['perdre', 'porte', 'perdu'], pt: 'Areia, areia a perder de vista.' },
      explanation: {
        lead: '**Perte** é "perda": a mesma imagem do português.',
        blocks: [
          block('Perda', 'A palavra sozinha.', [
            ['une **perte** de temps', 'uma perda de tempo'],
          ]),
        ],
      },
    }),
    p('Ça souffle !', {
      definition: "pour dire qu'il y a beaucoup de vent",
      definitionPt: 'O varal inteiro saiu voando.',
      translationPt: 'está ventando muito!', english: "It's blowing hard!", topics: ['nature'],
      example: { text: 'Ferme la fenêtre, ça ____ !', answer: 'souffle', wrong: ['souffre', 'siffle', 'soufflé'], pt: 'Feche a janela, está ventando muito!' },
      explanation: {
        lead: '**Souffler** é soprar: o "ça" é o vento, sem precisar de nome.',
        blocks: [
          block('O tempo com "ça"', 'Falado.', [
            ['ça **caille**', 'está um gelo'],
            ['ça **tape**', 'o sol está de rachar'],
          ]),
        ],
      },
    }),
    p('Au bout du monde', {
      definition: 'très, très loin de tout',
      definitionPt: 'Só há mar, areia e uma casa azul.',
      translationPt: 'no fim do mundo', english: 'At the end of the world', topics: ['places'],
      example: { text: 'Cette île est au ____ du monde.', answer: 'bout', wrong: ['but', 'boue', 'bord'], pt: 'Esta ilha fica no fim do mundo.' },
      explanation: {
        lead: '**Bout** é a ponta. O "t" é mudo, e soa igual a **boue** (lama).',
        blocks: [
          block('Bout', 'Outras pontas.', [
            ['un **bout** de pain', 'um pedaço de pão'],
          ]),
        ],
      },
    }),
    p('Tant pis', {
      definition: 'pour accepter une petite perte sans se plaindre',
      definitionPt: 'A pipa caiu no mar, e a água está gelada.',
      translationPt: 'paciência, azar', english: 'Oh well', topics: ['communication'],
      example: { text: 'Le chapeau est trop loin. Tant ____ !', answer: 'pis', wrong: ['mieux', 'puis', 'pire'], pt: 'O chapéu está longe demais. Paciência!' },
      explanation: {
        lead: '**Pis** é "pior": "tanto pior". Aceita o azar e segue em frente.',
        blocks: [
          block('Pis ou mieux', 'O par completo.', [
            ['tant **pis** !', 'paciência!'],
            ['tant **mieux** !', 'que bom!'],
          ]),
        ],
      },
    }),
    p('Contre vents et marées', {
      definition: 'malgré toutes les difficultés',
      definitionPt: 'Ela abriu a loja na ilha apesar de tudo.',
      translationPt: 'contra tudo e contra todos', english: 'Against all odds', topics: ['feelings'],
      example: { text: 'Ils ont construit cette maison contre vents et ____.', answer: 'marées', wrong: ['mariées', 'marins', 'mères'], pt: 'Eles construíram esta casa contra tudo e contra todos.' },
      explanation: {
        lead: '"Contra ventos e marés": nasceu no mar e serve para a vida.',
        blocks: [
          block('Apesar de', 'Sem poesia.', [
            ['**malgré** tout', 'apesar de tudo'],
          ]),
        ],
      },
    }),
    p('Il y a du monde', {
      definition: 'quand beaucoup de personnes sont là',
      definitionPt: 'O festival de castelos de areia lotou a praia.',
      translationPt: 'tem muita gente', english: "It's crowded", topics: ['places', 'people'],
      example: { text: 'Oh là là, il y a du ____ à la plage !', answer: 'monde', wrong: ['mondes', 'montre', 'moment'], pt: 'Nossa, tem muita gente na praia!' },
      explanation: {
        lead: '**Du monde** é "gente", não "do mundo". **Tout le monde** é "todo mundo".',
        blocks: [
          block('Muita gente', 'Mais ainda.', [
            ['il y a un **monde** fou', 'tem gente demais'],
          ]),
        ],
      },
    }),
    p('On se serre les coudes', {
      definition: "quand un groupe s'aide dans les moments difficiles",
      definitionPt: 'Depois da tempestade, os vizinhos consertam os telhados juntos.',
      translationPt: 'a gente se ajuda', english: 'We stick together', topics: ['people', 'communication'],
      example: { text: "L'hiver, sur l'île, on se serre les ____.", answer: 'coudes', wrong: ['couloirs', 'codes', 'cours'], pt: 'No inverno, na ilha, a gente se ajuda.' },
      explanation: {
        lead: '"A gente aperta os cotovelos": ombro com ombro, contra o frio.',
        blocks: [
          block('O corpo ajuda', 'Outra expressão com ele.', [
            ['donner un coup de **main**', 'dar uma mãozinha'],
          ]),
        ],
      },
    }),
    p('Le temps se gâte', {
      definition: 'quand le ciel devient mauvais',
      definitionPt: 'Nuvens pretas chegam do norte.',
      translationPt: 'o tempo está fechando', english: 'The weather is turning', topics: ['nature'],
      example: { text: 'Rentrons, le temps se ____.', answer: 'gâte', wrong: ['garde', 'cache', 'goûte'], pt: 'Vamos voltar, o tempo está fechando.' },
      explanation: {
        lead: '**Se gâter** é estragar, como uma fruta. **Gâter** alguém é mimar.',
        blocks: [
          block('Mimado', 'A criança "estragada".', [
            ['un enfant **gâté**', 'uma criança mimada'],
          ]),
        ],
      },
    }),
    p("Quoi qu'il arrive", {
      definition: 'pour une décision qui ne changera pas',
      definitionPt: 'É preciso chegar ao farol antes da noite.',
      translationPt: 'aconteça o que acontecer', english: 'No matter what', topics: ['communication'],
      example: { text: "Je veux voir ce phare, quoi qu'il ____ !", answer: 'arrive', wrong: ['arrivée', 'arriver', 'arrête'], pt: 'Quero ver este farol, aconteça o que acontecer!' },
      explanation: {
        lead: '**Quoi que** pede o subjuntivo, que aqui é igual ao presente.',
        blocks: [
          block('Quoi que…', 'O mesmo molde.', [
            ['**quoi** que tu dises', 'não importa o que você diga'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('iles-de-la-madeleine-cerf', 'Le cerf-volant', {
      cefr: 'B1',
      summaryPt: 'Na praia: a pipa de dragão, a rajada e o chapéu perdido',
      topics: ['hobbies', 'nature'],
      dialogue: {
        scene: 'Un garçon te prête son cerf-volant.',
        scenePt: 'Um menino empresta a pipa dele para você.',
        partner: { name: 'Loïc, neuf ans', icon: '🪁' },
        turns: [
          { speaker: 'them', text: "Tu veux essayer ? C'est un dragon !", pt: 'Quer experimentar? É um dragão!' },
          { speaker: 'you', text: 'Oui ! Ferme la fenêtre, ça ____ !', answer: 'souffle', wrong: ['souffre', 'siffle', 'soufflé'], pt: 'Quero! Feche a janela, está ventando muito!' },
          { speaker: 'them', text: 'Quelle fenêtre ? On est sur la plage !', pt: 'Que janela? A gente está na praia!' },
          { speaker: 'you', text: 'Ha ha, je parlais au monsieur. Allez, lance !', pt: 'Ha, ha, eu estava falando com aquele senhor. Vamos, jogue!', wrong: ['Ha ha, je parlait au monsieur. Allez, lance !', 'Ha ha, je parlais avec o monsieur. Allez, lance !', "Ha ha, j'ai parler au monsieur. Allez, lance !"] },
          { speaker: 'them', text: 'Tiens le fil. Plus haut, plus haut !', pt: 'Segure a linha. Mais alto, mais alto!' },
          { speaker: 'you', text: 'Regarde ! Mon ____ touche les nuages.', answer: 'cerf-volant', wrong: ['cerf-volants', 'cerf', 'enfant'], pt: 'Olhe! A minha pipa toca nas nuvens.' },
          { speaker: 'them', text: 'Attention, ça tire fort !', pt: 'Cuidado, puxa forte!' },
          { speaker: 'you', text: "Oh non ! Mon chapeau s'est ____ !", answer: 'envolé', wrong: ['envoler', 'envolons', 'envolez'], pt: 'Ah, não! O meu chapéu voou!' },
          { speaker: 'them', text: "Je cours le chercher ! Il est dans l'eau !", pt: 'Vou correndo buscar! Está na água!' },
          { speaker: 'you', text: 'Le chapeau est trop loin. Tant ____ !', answer: 'pis', wrong: ['mieux', 'puis', 'pire'], pt: 'O chapéu está longe demais. Paciência!' },
          { speaker: 'them', text: "D'accord. On t'en fera un en papier.", pt: 'Está bem. A gente faz um de papel para você.' },
          { speaker: 'you', text: 'Merci, mon ami. ____ tes parents de ma part.', answer: 'Salue', wrong: ['Saluez', 'Saluions', 'Saluent'], pt: 'Obrigado, meu amigo. Mande lembranças minhas aos seus pais.' },
          { speaker: 'them', text: 'Et toi, ton dragon ! Salut !', pt: 'E você, o seu dragão! Tchau!' },
        ],
      },
    }),
    frenchDialogue('iles-de-la-madeleine-moules', 'Les moules de Rolande', {
      cefr: 'B1',
      summaryPt: 'Na mesa da ilha: os mexilhões, o vento e a acolhida',
      topics: ['food', 'greetings'],
      dialogue: {
        scene: "Une pêcheuse t'invite à goûter ses fruits de mer.",
        scenePt: 'Uma pescadora convida você para provar os frutos do mar dela.',
        partner: { name: 'Rolande, pêcheuse', icon: '👩🏼‍🌾' },
        turns: [
          { speaker: 'them', text: "Entrez vous mettre à l'abri ! Vous avez faim ?", pt: 'Entre para se proteger! Está com fome?' },
          { speaker: 'you', text: 'Très faim ! Merci pour cet accueil ____.', answer: 'chaleureux', wrong: ['chaleureuse', 'chaleureuses', 'chaleur'], pt: 'Muita fome! Obrigado por esta acolhida calorosa.' },
          { speaker: 'them', text: "C'est normal, ici. Voilà, elles sont de ce matin.", pt: 'É normal aqui. Aqui estão, são de hoje de manhã.' },
          { speaker: 'you', text: 'Au Brésil aussi, on mange des ____ avec des frites.', answer: 'moules', wrong: ['moule', 'modèles', 'mondes'], pt: 'No Brasil também, a gente come mexilhões com batata frita.' },
          { speaker: 'them', text: "Avec des frites ? J'aime déjà ce pays !", pt: 'Com batata frita? Já gosto desse país!' },
          { speaker: 'you', text: "Celle-ci ne s'ouvre pas.", pt: 'Este aqui não se abre.', wrong: ["Celle-ci ne s'abre pas.", 'Ceci ne se ouvrir pas.', "Celui-ci ne s'ouvrent pas."] },
          { speaker: 'them', text: 'Alors non ! Vous seriez malade demain.', pt: 'Então não! Você ficaria doente amanhã.' },
          { speaker: 'you', text: "C'est vrai. Cette ____ est fermée, ne la mange pas.", answer: 'moule', wrong: ['moules', 'modèle', 'monde'], pt: 'É verdade. Este mexilhão está fechado, não o coma.' },
          { speaker: 'them', text: 'Voilà un élève sérieux. Et ce bruit, vous entendez ?', pt: 'Eis um aluno sério. E este barulho, está ouvindo?' },
          { speaker: 'you', text: "Pas de ____, c'est juste le vent.", answer: 'panique', wrong: ['paniques', 'panier', 'paille'], pt: 'Sem pânico, é só o vento.' },
          { speaker: 'them', text: 'Du vent, ça ? Attendez janvier !', pt: 'Isso, vento? Espere janeiro!' },
          { speaker: 'you', text: "L'hiver, sur l'île, on se serre les ____.", answer: 'coudes', wrong: ['couloirs', 'codes', 'cours'], pt: 'No inverno, na ilha, a gente se ajuda.' },
          { speaker: 'them', text: 'Exactement. Reprenez des moules !', pt: 'Exatamente. Repita os mexilhões!' },
        ],
      },
    }),
    frenchDialogue('iles-de-la-madeleine-epave', "L'épave sous le sable", {
      cefr: 'B1',
      summaryPt: 'Mergulho: o navio naufragado, a boia e a história de 1871',
      topics: ['transport', 'time'],
      dialogue: {
        scene: 'Une plongeuse te prépare pour ta première plongée.',
        scenePt: 'Uma mergulhadora prepara você para o primeiro mergulho.',
        partner: { name: 'Maude, plongeuse', icon: '🤿' },
        turns: [
          { speaker: 'them', text: "Prêt ? Aujourd'hui, on descend voir une vieille dame.", pt: 'Pronto? Hoje, vamos descer para ver uma velha senhora.' },
          { speaker: 'you', text: 'Je sais : une ____ dort sous le sable.', answer: 'épave', wrong: ['épaves', 'épaule', 'épice'], pt: 'Eu sei: um navio naufragado dorme embaixo da areia.' },
          { speaker: 'them', text: 'Un beau navire de bois. Tu connais son histoire ?', pt: 'Um belo navio de madeira. Conhece a história dele?' },
          { speaker: 'you', text: 'Un peu. Le ____ a eu lieu en 1871.', answer: 'naufrage', wrong: ['naufrages', 'nature', 'navire'], pt: 'Um pouco. O naufrágio aconteceu em 1871.' },
          { speaker: 'them', text: 'Oui, en août, un soir de tempête. Pauvres gens !', pt: 'É, em agosto, numa noite de tempestade. Coitados!' },
          { speaker: 'you', text: "Et quelqu'un est resté en vie ?", pt: 'E alguém ficou vivo?', wrong: ["Et quelqu'un est resté en viver ?", "Et quelqu'un a resté vivant-il ?", 'Et alguém est resté en vie ?'] },
          { speaker: 'them', text: "Je te laisse deviner. C'est écrit sur le mur.", pt: 'Deixo você adivinhar. Está escrito na parede.' },
          { speaker: 'you', text: 'Trois marins ont survécu au ____.', answer: 'naufrage', wrong: ['naufrages', 'nature', 'navire'], pt: 'Três marinheiros sobreviveram ao naufrágio.' },
          { speaker: 'them', text: "C'est ça. Bon, règle numéro un de la plage ?", pt: 'Isso. Bom, regra número um da praia?' },
          { speaker: 'you', text: 'Ne nagez pas après les ____.', answer: 'bouées', wrong: ['bouée', 'boues', 'bouches'], pt: 'Não nadem depois das boias.' },
          { speaker: 'them', text: 'Sauf avec moi ! Allez, respire et suis-moi.', pt: 'Menos comigo! Vamos, respire e me siga.' },
          { speaker: 'you', text: 'Attends ! Elle a ____ sa peur. Moi, pas encore !', answer: 'affronté', wrong: ['affrontons', 'affrontez', 'affrontions'], pt: 'Espere! Ela enfrentou o seu medo. Eu, ainda não!' },
          { speaker: 'them', text: 'Qui ça, elle ? Ta mère ? Alors fais comme elle !', pt: 'Ela quem? A sua mãe? Então faça como ela!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Cyprien te reçoit au phare un jour de grand vent.',
      scenePt: 'O Cyprien recebe você no farol num dia de vento forte.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Entrez vite, ou vous partez en Irlande !', pt: 'Entre logo, ou vai parar na Irlanda!' },
        { speaker: 'you', text: 'Quel vent ! Le vent ____ les fenêtres.', answer: 'secoue', wrong: ['secouer', 'secouons', 'secouez'], pt: 'Que vento! O vento sacode as janelas.' },
        { speaker: 'them', text: "Une petite brise. J'ai perdu trois chapeaux comme ça.", pt: 'Uma brisa. Já perdi três chapéus assim.' },
        { speaker: 'you', text: 'Et moi, une ____ a emporté la tente.', answer: 'rafale', wrong: ['rafales', 'rame', 'racine'], pt: 'E eu, uma rajada levou a barraca.' },
        { speaker: 'them', text: 'Elle est sûrement chez ma cousine. Et vous vivez où, maintenant ?', pt: 'Deve estar na casa da minha prima. E onde mora agora?' },
        { speaker: 'you', text: 'Dans un bus. Cette île est au ____ du monde.', answer: 'bout', wrong: ['but', 'boue', 'bord'], pt: 'Num ônibus. Esta ilha fica no fim do mundo.' },
        { speaker: 'them', text: "Le bout ? Non, c'est ici que ça commence !", pt: 'O fim? Não, é aqui que começa!' },
        { speaker: 'you', text: 'Vous êtes toujours seul ? Les pêcheurs sont souvent ____.', answer: 'solitaires', wrong: ['solitaire', 'solitude', 'solide'], pt: 'O senhor está sempre sozinho? Os pescadores são muitas vezes solitários.' },
        { speaker: 'them', text: "J'ai le vent, il parle beaucoup. Regardez là-bas.", pt: 'Tenho o vento, ele fala muito. Olhe ali.' },
        { speaker: 'you', text: "Des phoques dorment sur l'____.", answer: 'îlot', wrong: ['îlots', 'île', 'invité'], pt: 'Focas dormem na ilhota.' },
        { speaker: 'them', text: 'Ce sont mes voisins. Ils ne paient pas de loyer.', pt: 'São os meus vizinhos. Não pagam aluguel.' },
        { speaker: 'you', text: "Je peux monter au sommet ? Je veux voir ce phare, quoi qu'il ____ !", answer: 'arrive', wrong: ['arrivée', 'arriver', 'arrête'], pt: 'Posso subir ao topo? Quero ver este farol, aconteça o que acontecer!' },
        { speaker: 'them', text: 'Cent marches ! Et là-haut, vous ferez quoi ?', pt: 'Cem degraus! E lá em cima, vai fazer o quê?' },
        { speaker: 'you', text: 'Je regarderai la mer. Le bleu du ciel est ____.', answer: 'intense', wrong: ['intenses', 'incendie', 'insecte'], pt: 'Vou olhar o mar. O azul do céu é intenso.' },
        { speaker: 'them', text: 'Avant, buvez quelque chose de chaud.', pt: 'Antes, beba alguma coisa quente.' },
        { speaker: 'you', text: 'Merci. La ____ protège le village.', answer: 'dune', wrong: ['dunes', 'lune', 'ruine'], pt: 'Obrigado. A duna protege a vila.' },
        { speaker: 'them', text: 'Et moi, je protège les bateaux. Montez, et accrochez vos mots !', pt: 'E eu protejo os barcos. Suba, e amarre as suas palavras!' },
      ],
    },
    {
      scene: "Une tempête arrive, et Cyprien prépare l'île avec toi.",
      scenePt: 'Uma tempestade está chegando, e o Cyprien prepara a ilha com você.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Vous voyez ce ciel ? Je n'aime pas cette couleur.", pt: 'Está vendo este céu? Não gosto desta cor.' },
        { speaker: 'you', text: 'Moi non plus. Rentrons, le temps se ____.', answer: 'gâte', wrong: ['garde', 'cache', 'goûte'], pt: 'Eu também não. Vamos voltar, o tempo está fechando.' },
        { speaker: 'them', text: 'Pas tout de suite. Il faut attacher les bateaux.', pt: 'Agora não. É preciso amarrar os barcos.' },
        { speaker: 'you', text: "C'est fait. Une corde ____ le canot.", answer: 'retient', wrong: ['retiennent', 'retenu', 'retenir'], pt: 'Está feito. Uma corda segura a canoa.' },
        { speaker: 'them', text: 'Bien. Et le chien du voisin, où est-il ?', pt: 'Bom. E o cachorro do vizinho, onde está?' },
        { speaker: 'you', text: 'Là ! ____ le chien !', answer: 'Retiens', wrong: ['Retenir', 'Retenons', 'Retenez'], pt: 'Ali! Segure o cachorro!' },
        { speaker: 'them', text: "Je le tiens ! Aïe, qu'est-ce qui me tombe dessus ?", pt: 'Peguei! Ai, o que está caindo em mim?' },
        { speaker: 'you', text: 'De la glace ! La ____ fait un bruit terrible.', answer: 'grêle', wrong: ['grêles', 'grotte', 'groupe'], pt: 'Gelo! O granizo faz um barulho terrível.' },
        { speaker: 'them', text: 'Rentrons ! Le toit de Rolande est mal fixé.', pt: 'Vamos entrar! O telhado da Rolande está mal preso.' },
        { speaker: 'you', text: 'Trop tard... Le vent a emporté le ____.', answer: 'toit', wrong: ['toits', 'toile', 'tortue'], pt: 'Tarde demais... O vento levou o telhado.' },
        { speaker: 'them', text: 'Et elle, où est-elle ?', pt: 'E ela, onde está?' },
        { speaker: 'you', text: "Avec les autres. L'église a servi de ____.", answer: 'refuge', wrong: ['refuges', 'reste', 'requin'], pt: 'Com os outros. A igreja serviu de refúgio.' },
        { speaker: 'them', text: "Bon. Personne n'est blessé ?", pt: 'Bom. Ninguém se feriu?' },
        { speaker: 'you', text: 'Non, mais La ____ a gagné les passagers.', answer: 'panique', wrong: ['paniques', 'panier', 'paille'], pt: 'Não, mas O pânico tomou conta dos passageiros.' },
        { speaker: 'them', text: 'Quels passagers ? Le vent vous mélange les idées !', pt: 'Que passageiros? O vento está misturando as suas ideias!' },
        { speaker: 'you', text: "Je suis fatigué. J'ai ____, bonne nuit.", answer: 'sommeil', wrong: ['sommeils', 'soleil', 'sommet'], pt: 'Estou cansado. Estou com sono, boa noite.' },
        { speaker: 'them', text: 'Dormez. Moi, je garde la lumière.', pt: 'Durma. Eu cuido da luz.' },
      ],
    },
    {
      scene: "Le lendemain, la mer est calme, et Cyprien t'emmène voir les falaises rouges.",
      scenePt: 'No dia seguinte, o mar está calmo, e o Cyprien leva você para ver as falésias vermelhas.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Regardez l'île après la tempête. Elle est toute neuve.", pt: 'Olhe a ilha depois da tempestade. Está novinha.' },
        { speaker: 'you', text: "C'est beau. Le sable ____ la route.", answer: 'couvre', wrong: ['couvert', 'couvrir', 'couvrons'], pt: 'Está bonito. A areia cobre a estrada.' },
        { speaker: 'them', text: 'On ira à pied. Touchez ce mur rouge !', pt: 'Vamos a pé. Toque nesta parede vermelha!' },
        { speaker: 'you', text: "L'____ colle aux chaussures.", answer: 'argile', wrong: ['argiles', 'article', 'artiste'], pt: 'O barro gruda nos sapatos.' },
        { speaker: 'them', text: "Vous l'emportez chez vous, gratuit ! Et la vue ?", pt: 'Leva para casa, de graça! E a vista?' },
        { speaker: 'you', text: 'Du sable, du sable à ____ de vue.', answer: 'perte', wrong: ['perdre', 'porte', 'perdu'], pt: 'Areia, areia a perder de vista.' },
        { speaker: 'them', text: "Du sable ? Non, regardez mieux, c'est la mer.", pt: 'Areia? Não, olhe melhor, é o mar.' },
        { speaker: 'you', text: "On s'approche ?", pt: 'Vamos chegar perto?', wrong: ["On s'approchons ?", 'Nous approche ?', 'On se rapproches ?'] },
        { speaker: 'them', text: 'Un peu, mais la pierre tombe souvent.', pt: 'Um pouco, mas a pedra cai com frequência.' },
        { speaker: 'you', text: "D'accord. Ne t'approche pas du ____ !", answer: 'bord', wrong: ['bords', 'bois', 'bout'], pt: 'Certo. Não chegue perto da beira!' },
        { speaker: 'them', text: "C'est à moi de le dire ! Tenez, un trésor, par terre.", pt: 'Sou eu que devo dizer isso! Olhe, um tesouro, no chão.' },
        { speaker: 'you', text: "Oh ! J'ai trouvé une ____ rose.", answer: 'coquille', wrong: ['coquilles', 'coquillage', 'couple'], pt: 'Ah! Achei uma concha rosa.' },
        { speaker: 'them', text: "Mettez-la à l'oreille. On entend quoi ?", pt: 'Ponha no ouvido. O que se ouve?' },
        { speaker: 'you', text: 'La mer. La ____ du vent fait peur.', answer: 'puissance', wrong: ['puissances', 'naissance', 'puits'], pt: 'O mar. A força do vento assusta.' },
        { speaker: 'them', text: 'Il est resté dedans ! Et vous partez quand ?', pt: 'Ele ficou lá dentro! E quando você parte?' },
        { speaker: 'you', text: 'Pas encore. On a ____ le départ à lundi.', answer: 'repoussé', wrong: ['repoussez', 'repoussions', 'repoussent'], pt: 'Ainda não. Adiamos a partida para segunda.' },
        { speaker: 'them', text: 'Alors on a le temps. Et le bateau ?', pt: 'Então a gente tem tempo. E o barco?' },
        { speaker: 'you', text: 'Le bateau part ; ____, il aura du retard.', answer: 'toutefois', wrong: ['notamment', 'jadis', 'légèrement'], pt: 'O barco sai; todavia, vai atrasar.' },
        { speaker: 'them', text: 'Comme toujours ! Où allez-vous dormir ce soir ?', pt: 'Como sempre! Onde vai dormir hoje?' },
        { speaker: 'you', text: "Ici. La ____ est à l'abri du vent.", answer: 'crique', wrong: ['criques', 'crime', 'crabe'], pt: 'Aqui. A enseada é protegida do vento.' },
        { speaker: 'them', text: "Vous avez compris l'île. Bon vent, mon ami !", pt: 'Você entendeu a ilha. Bons ventos, meu amigo!' },
      ],
    },
  ],
}
