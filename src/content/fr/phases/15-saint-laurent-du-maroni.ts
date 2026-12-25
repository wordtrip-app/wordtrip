import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 15: Saint-Laurent-du-Maroni. The old prison camp: crimes and judges, truth and lies, and the
// first stories told in the past with the imparfait.

const s = frenchSense('A2')

export const phase15: Phase = {
  id: 'fr:a2:03',
  number: 15,
  cefr: 'A2',
  city: 'Saint-Laurent-du-Maroni',
  region: 'Guiana Francesa',
  arrival: 'Um portão enorme na beira do rio, celas vazias e nomes riscados na parede. Em Saint-Laurent você ouve histórias de fuga e aprende a contar, em francês, como eram as coisas antigamente.',
  senses: [
    s('tuer', 'verb', {
      definition: 'faire mourir',
      definitionPt: 'fazer morrer',
      translationPt: 'matar', english: 'to kill', topics: ['actions'],
      examples: [
        x('Ce poison ____ les rats.', 'tue', 'Este veneno mata os ratos.'),
        x('La fièvre ____ beaucoup de prisonniers.', 'tuait', 'A febre matava muitos prisioneiros.', 'im'),
        x("Il n'a ____ personne.", 'tué', 'Ele não matou ninguém.', 'pc'),
      ],
      explanation: {
        lead: '**Tuer** é "matar". Soa "tü-ê", com biquinho no **"u"**.',
        blocks: [
          block('O exagero', 'Como em português, usa-se brincando.', [
            ['tu me **tues** !', 'você me mata! (de rir)'],
          ]),
        ],
      },
    }),
    s('punir', 'verb', {
      definition: "donner une peine à quelqu'un qui a mal agi",
      definitionPt: 'dar uma pena a quem agiu mal',
      translationPt: 'punir, castigar', english: 'to punish', topics: ['actions'],
      examples: [
        x('On ____ les hommes pour rien.', 'punissait', 'Puniam os homens por nada.', 'im'),
        x('Ma mère ne me ____ jamais.', 'punit', 'Minha mãe nunca me castiga.'),
        x('Ils sont ____ sans dessert.', 'punis', 'Eles estão de castigo, sem sobremesa.'),
      ],
      explanation: {
        lead: '**Punir** é "punir". Segue o modelo de finir: nous punissons.',
        blocks: [
          block('De castigo', 'A criança francesa "está punida".', [
            ['tu es **puni** !', 'você está de castigo!'],
          ]),
        ],
      },
    }),
    s('enfermer', 'verb', {
      definition: "mettre quelqu'un dans un lieu d'où il ne peut pas sortir",
      definitionPt: 'pôr alguém num lugar de onde não pode sair',
      translationPt: 'prender, trancar', english: 'to lock up', topics: ['actions'],
      antonym: ['libérer', 'soltar'],
      examples: [
        x('On les ____ dès la nuit.', 'enfermait', 'Eles eram trancados assim que anoitecia.', 'im'),
        x("J'ai ____ le chat par erreur.", 'enfermé', 'Eu tranquei o gato sem querer.', 'pc'),
        x("Elle s'____ dans sa chambre.", 'enferme', 'Ela se tranca no quarto.'),
      ],
      explanation: {
        lead: '**Enfermer** é "trancar". Por dentro: en + fermer (fechar). Nada a ver com "enfermo".',
        blocks: [
          block('Enfermo é malade', 'O falso amigo clássico.', [
            ['il est **enfermé**', 'ele está trancado'],
            ['il est **malade**', 'ele está doente'],
          ]),
        ],
      },
    }),
    s('fuir', 'verb', {
      definition: 'partir vite pour éviter un danger',
      definitionPt: 'ir embora depressa para evitar um perigo',
      translationPt: 'fugir', english: 'to flee', topics: ['actions'],
      synonyms: { "s'échapper": 'escapar' },
      examples: [
        x('Les animaux ____ le feu.', 'fuient', 'Os animais fogem do fogo.'),
        x("Il a ____ pendant l'orage.", 'fui', 'Ele fugiu durante a tempestade.', 'pc'),
        x('Ne ____ pas, je veux parler !', 'fuis', 'Não fuja, eu quero conversar!', 'i'),
      ],
      explanation: {
        lead: '**Fuir** é "fugir". O que está vazando também "foge": uma torneira, por exemplo.',
        blocks: [
          block('Fugir ou vazar?', 'Pessoa ou água.', [
            ['il **fuit** la ville', 'ele foge da cidade'],
            ['le robinet **fuit**', 'a torneira está vazando'],
          ]),
        ],
      },
    }),
    s('libérer', 'verb', {
      definition: 'rendre la liberté',
      definitionPt: 'devolver a liberdade',
      translationPt: 'soltar, libertar', english: 'to free', topics: ['actions'],
      antonym: ['enfermer', 'trancar'],
      examples: [
        x("Le juge ____ l'homme.", 'libère', 'O juiz solta o homem.'),
        x('Ils ont été ____ en 1953.', 'libérés', 'Eles foram libertados em 1953.', 'pc'),
        x('____ le passage !', 'Libérez', 'Liberem a passagem!', 'i'),
      ],
      explanation: {
        lead: '**Libérer** é "soltar", "libertar". Vem da mesma família de libre.',
        blocks: [
          block('Ficar livre', 'Para a agenda, usa-se com "me".', [
            ['je me **libère** à midi', 'eu fico livre ao meio-dia'],
          ]),
        ],
      },
    }),
    s('accuser', 'verb', {
      definition: "dire que quelqu'un a fait quelque chose de mal",
      definitionPt: 'dizer que alguém fez algo de mau',
      translationPt: 'acusar', english: 'to accuse', topics: ['communication'],
      antonym: ['défendre', 'defender'],
      examples: [
        x("Tout le monde l'____.", 'accuse', 'Todo mundo o acusa.'),
        x("On m'a ____ sans preuve.", 'accusé', 'Fui acusado sem provas.', 'pc'),
        x('Ils ____ toujours le même homme.', 'accusent', 'Eles sempre acusam o mesmo homem.'),
      ],
      explanation: {
        lead: '**Accuser** é "acusar". O **"cc"** antes de "u" soa um "k" só.',
        blocks: [
          block('Acusar de', 'Com **"de"**, como em português.', [
            ["on l'**accuse de** vol", 'acusam ele de roubo'],
          ]),
        ],
      },
    }),
    s('avouer', 'verb', {
      definition: "dire qu'on a fait une faute",
      definitionPt: 'dizer que se cometeu uma falta',
      translationPt: 'confessar', english: 'to confess', topics: ['communication'],
      antonym: ['nier', 'negar'],
      examples: [
        x("J'____, c'est moi !", 'avoue', 'Confesso, fui eu!'),
        x('Il a tout ____ au gardien.', 'avoué', 'Ele confessou tudo ao guarda.', 'pc'),
        x("Elle n'____ jamais ses erreurs.", 'avouait', 'Ela nunca admitia os erros.', 'im'),
      ],
      explanation: {
        lead: '**Avouer** é "confessar". Não tem nada a ver com "avô".',
        blocks: [
          block('Admito que…', 'Na conversa, é só uma forma de reconhecer.', [
            ["j'**avoue**", 'admito, tenho que concordar'],
          ]),
        ],
      },
    }),
    s('juger', 'verb', {
      definition: "décider si quelqu'un a bien ou mal agi",
      definitionPt: 'decidir se alguém agiu bem ou mal',
      translationPt: 'julgar', english: 'to judge', topics: ['actions'],
      examples: [
        x('Ne me ____ pas trop vite.', 'juge', 'Não me julgue tão depressa.', 'i'),
        x('Le tribunal ____ dix hommes par jour.', 'jugeait', 'O tribunal julgava dez homens por dia.', 'im'),
        x("On l'a ____ à Paris.", 'jugé', 'Ele foi julgado em Paris.', 'pc'),
      ],
      explanation: {
        lead: '**Juger** é "julgar". Antes de "a" e "o", ganha um "e": nous jugeons.',
        blocks: [
          block('O "e" que segura o som', 'Sem ele, o "g" soaria duro.', [
            ['nous ju**ge**ons', 'nós julgamos'],
          ]),
        ],
      },
    }),
    s('mentir', 'verb', {
      definition: 'ne pas dire ce qui est vrai',
      definitionPt: 'não dizer o que é verdade',
      translationPt: 'mentir', english: 'to lie', topics: ['communication'],
      examples: [
        x('Tu ____, je le vois dans tes yeux.', 'mens', 'Você está mentindo, eu vejo nos seus olhos.'),
        x('Il a ____ sur son âge.', 'menti', 'Ele mentiu sobre a idade.', 'pc'),
        x('Les photos ne ____ pas.', 'mentent', 'As fotos não mentem.'),
      ],
      explanation: {
        lead: '**Mentir** é "mentir". No singular, perde o "t": je mens.',
        blocks: [
          block('Je mens, ils mentent', 'Igual a partir e sortir.', [
            ['je **mens**', 'eu minto'],
            ['ils **mentent**', 'eles mentem'],
          ]),
          block('Mentir para: à', 'A pessoa vem com **"à"**, ou vira "me", "te", "lui".', [
            ["il **m'a menti**", 'ele mentiu para mim'],
          ]),
        ],
      },
    }),
    s('souffrir', 'verb', {
      definition: 'avoir mal, dans son corps ou dans son coeur',
      definitionPt: 'sentir dor, no corpo ou no coração',
      translationPt: 'sofrer', english: 'to suffer', topics: ['health', 'feelings'],
      examples: [
        x('Il ____ du dos.', 'souffre', 'Ele sofre das costas.'),
        x('Ces hommes ont beaucoup ____.', 'souffert', 'Estes homens sofreram muito.', 'pc'),
        x('Je ne veux pas le voir ____.', 'souffrir', 'Eu não quero vê-lo sofrer.', 'inf'),
      ],
      explanation: {
        lead: '**Souffrir** é "sofrer". Muda como ouvrir: je souffre, j\'ai souffert.',
        blocks: [
          block('Sofrer de: de', 'Para doença ou lugar do corpo.', [
            ['je **souffre de** la chaleur', 'eu sofro com o calor'],
          ]),
        ],
      },
    }),
    s('défendre', 'verb', {
      definition: 'protéger contre une attaque ; aussi, interdire',
      definitionPt: 'proteger contra um ataque; também, proibir',
      translationPt: 'defender; proibir', english: 'to defend; to forbid', topics: ['actions'],
      antonym: ['attaquer', 'atacar'],
      examples: [
        x('Son avocate le ____ bien.', 'défend', 'A advogada o defende bem.'),
        x('Je te ____ de sortir !', 'défends', 'Eu te proíbo de sair!'),
        x("Il s'est ____ tout seul.", 'défendu', 'Ele se defendeu sozinho.', 'pc'),
      ],
      explanation: {
        lead: '**Défendre** é "defender" e também "proibir".',
        blocks: [
          block('Proibido fumar', 'A placa antiga ainda existe.', [
            ['**défense** de fumer', 'proibido fumar'],
          ]),
          block('Defender ou proibir?', '"Défendre de" + verbo é proibir.', [
            ['je te **défends de** crier', 'eu te proíbo de gritar'],
          ]),
        ],
      },
    }),
    s('jurer', 'verb', {
      definition: 'promettre de façon très sérieuse ; aussi, dire des gros mots',
      definitionPt: 'prometer de forma muito séria; também, dizer palavrões',
      translationPt: 'jurar; falar palavrão', english: 'to swear', topics: ['communication'],
      examples: [
        x('Je te ____, je dis la vérité.', 'jure', 'Eu te juro, estou dizendo a verdade.'),
        x('Il a ____ sur la tête de sa mère.', 'juré', 'Ele jurou pela mãe.', 'pc'),
        x('Elle ____ quand elle conduit.', 'jure', 'Ela fala palavrão quando dirige.'),
      ],
      explanation: {
        lead: '**Jurer** é "jurar" e também "falar palavrão".',
        blocks: [
          block('Eu juro!', 'Muito comum entre amigos.', [
            ['je te **jure** !', 'eu juro!'],
          ]),
          block('Palavrão', 'Ao pé da letra, "palavra grossa".', [
            ['un gros **mot**', 'um palavrão'],
          ]),
        ],
      },
    }),
    s('empêcher', 'verb', {
      definition: 'rendre une action impossible',
      definitionPt: 'tornar uma ação impossível',
      translationPt: 'impedir', english: 'to prevent', topics: ['actions'],
      antonym: ['permettre', 'permitir'],
      examples: [
        x('La pluie nous ____ de sortir.', 'empêche', 'A chuva nos impede de sair.'),
        x('Les murs ____ toute fuite.', 'empêchaient', 'Os muros impediam qualquer fuga.', 'im'),
        x("Rien ne m'a ____ de venir.", 'empêché', 'Nada me impediu de vir.', 'pc'),
      ],
      explanation: {
        lead: '**Empêcher** é "impedir". O **"ê"** soa aberto, "é".',
        blocks: [
          block('Impedir de: de', 'Antes do verbo.', [
            ["ça m'**empêche de** dormir", 'isso não me deixa dormir'],
          ]),
        ],
      },
    }),
    s('pardonner', 'verb', {
      definition: "oublier le mal que quelqu'un a fait",
      definitionPt: 'esquecer o mal que alguém fez',
      translationPt: 'perdoar', english: 'to forgive', topics: ['feelings', 'communication'],
      examples: [
        x('Je te ____, mais ne recommence pas.', 'pardonne', 'Eu te perdoo, mas não faça de novo.'),
        x('Elle ne lui a jamais ____.', 'pardonné', 'Ela nunca o perdoou.', 'pc'),
        x('____-moi, madame.', 'Pardonnez', 'Perdoe-me, senhora.', 'i'),
      ],
      explanation: {
        lead: '**Pardonner** é "perdoar". Você já conhece **pardon**, que vem daqui.',
        blocks: [
          block('Perdoar a alguém', 'A pessoa vem com **"à"**.', [
            ['je **pardonne à** Paul', 'eu perdoo o Paul'],
          ]),
        ],
      },
    }),
    s("s'échapper", 'verb', {
      definition: "sortir d'un endroit où on était enfermé",
      definitionPt: 'sair de um lugar onde se estava trancado',
      translationPt: 'escapar, fugir', english: 'to escape', topics: ['actions'],
      synonyms: { fuir: 'fugir' },
      examples: [
        x("Papillon a réussi à s'____.", 'échapper', 'Papillon conseguiu escapar.', 'inf'),
        x("Le perroquet s'est ____ !", 'échappé', 'O papagaio fugiu!', 'pc'),
        x("Beaucoup s'____ par le fleuve.", 'échappaient', 'Muitos fugiam pelo rio.', 'im'),
      ],
      explanation: {
        lead: '**S\'échapper** é "escapar". Mais um **"é"** no lugar do "es".',
        blocks: [
          block('Escapar de: de', 'O lugar vem com **"de"**.', [
            ["**s'échapper de** prison", 'fugir da prisão'],
          ]),
        ],
      },
    }),
    s('autrefois', 'adverb', {
      definition: 'dans le passé, il y a longtemps',
      definitionPt: 'no passado, há muito tempo',
      translationPt: 'antigamente', english: 'in the past', topics: ['time'],
      antonym: ["aujourd'hui", 'hoje'],
      examples: [
        x('____, cette ville était une prison.', 'Autrefois', 'Antigamente, esta cidade era uma prisão.', 'im', { wrong: ['Personne', 'Très', 'Où'] }),
        x('Les gens voyageaient ____ en bateau.', 'autrefois', 'As pessoas antigamente viajavam de barco.', 'im', { wrong: ['personne', 'très', 'où'] }),
        x('Il y avait ____ un pont ici.', 'autrefois', 'Antigamente havia uma ponte aqui.', 'im', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Autrefois** é "antigamente". Por dentro: autre (outra) + fois (vez).',
        blocks: [
          block('O tempo do antigamente', 'Pede o imparfait, o nosso "eu era, eu fazia".', [
            ['**autrefois**, je fum**ais**', 'antigamente, eu fumava'],
            ['**autrefois**, il y av**ait**…', 'antigamente, havia…'],
          ]),
        ],
      },
    }),
    s('malheureusement', 'adverb', {
      definition: "mot pour dire qu'une chose est triste",
      definitionPt: 'palavra para dizer que uma coisa é triste',
      translationPt: 'infelizmente', english: 'unfortunately', topics: ['descriptions', 'feelings'],
      antonym: ['heureusement', 'felizmente'],
      examples: [
        x('____, le musée est fermé.', 'Malheureusement', 'Infelizmente, o museu está fechado.', 'p', { wrong: ['Personne', 'Très', 'Où'] }),
        x('Il est ____ trop tard.', 'malheureusement', 'Infelizmente é tarde demais.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x("Personne ne l'a cru, ____.", 'malheureusement', 'Ninguém acreditou nele, infelizmente.', 'pc', { wrong: ['très', 'où', 'rien'] }),
      ],
      explanation: {
        lead: '**Malheureusement** é "infelizmente". Parece longa, mas é só montar.',
        blocks: [
          block('Peça por peça', 'Do feliz ao infelizmente.', [
            ['**heureux**', 'feliz'],
            ['**mal**heureux', 'infeliz'],
            ['**mal**heureuse**ment**', 'infelizmente'],
          ]),
        ],
      },
    }),
    s('parmi', 'preposition', {
      definition: "au milieu d'un groupe",
      definitionPt: 'no meio de um grupo',
      translationPt: 'entre (vários)', english: 'among', topics: ['places'],
      examples: [
        x('Il y avait des poètes ____ eux.', 'parmi', 'Havia poetas entre eles.', 'im', { wrong: ['depuis', 'malgré', 'sans'] }),
        x('Choisis un livre ____ ceux-là.', 'parmi', 'Escolha um livro entre aqueles.', 'i', { wrong: ['depuis', 'malgré', 'sous'] }),
        x('Elle est ____ les meilleures.', 'parmi', 'Ela está entre as melhores.', 'p', { wrong: ['depuis', 'malgré', 'sans'] }),
      ],
      explanation: {
        lead: '**Parmi** é "entre muitos". Entre dois, use **entre**.',
        blocks: [
          block('Parmi ou entre?', 'Conte quantos são.', [
            ['**parmi** les élèves', 'entre os alunos'],
            ['**entre** toi et moi', 'entre mim e você'],
          ]),
        ],
      },
    }),
    s('ni', 'conjunction', {
      definition: 'mot pour ajouter une deuxième négation',
      definitionPt: 'palavra para acrescentar uma segunda negação',
      translationPt: 'nem', english: 'neither, nor', topics: ['descriptions'],
      examples: [
        x('Il est parti sans argent ____ bagages.', 'ni', 'Ele foi embora sem dinheiro nem bagagem.', 'pc', { wrong: ['car', 'mais', 'quand'] }),
        x('Je ne bois pas de café ____ de thé.', 'ni', 'Eu não bebo café nem chá.', 'p', { wrong: ['car', 'mais', 'quand'] }),
        x("Ce n'est pas bon ____ mauvais.", 'ni', 'Não é bom nem ruim.', 'p', { wrong: ['car', 'quand', 'donc'] }),
      ],
      explanation: {
        lead: '**Ni** é "nem". Em geral vem em dupla, e o verbo leva só o **ne**.',
        blocks: [
          block('Nem um, nem outro', 'A dupla mais comum.', [
            ["**ni** l'un **ni** l'autre", 'nem um, nem outro'],
          ]),
          block('Nem eu', 'Aí a palavra é outra.', [
            ['moi **non plus**', 'nem eu'],
          ]),
        ],
      },
    }),
    s('prison', 'noun', {
      definition: 'bâtiment où on enferme les criminels',
      definitionPt: 'prédio onde se trancam os criminosos',
      translationPt: 'prisão, cadeia', english: 'prison', gender: 'f', topics: ['places'],
      examples: [
        x('Il a passé vingt ans en ____.', 'prison', 'Ele passou vinte anos na prisão.', 'pc'),
        x('La ____ est devenue un musée.', 'prison', 'A prisão virou museu.', 'pc'),
        x('Il y avait deux ____ sur le fleuve.', 'prisons', 'Havia duas prisões à beira do rio.', 'im'),
      ],
      explanation: {
        lead: '**Prison** é "prisão". O **"s"** soa "z" e o fim é nasal: "pri-zõ".',
        blocks: [
          block('Na cadeia: en', 'Sem artigo.', [
            ['**en prison**', 'na cadeia'],
          ]),
          block('Bagne', 'A colônia penal da Guiana tinha nome próprio.', [
            ['le **bagne**', 'o presídio colonial'],
          ]),
        ],
      },
    }),
    s('prisonnier', 'noun', {
      definition: 'homme qui vit dans une cellule',
      definitionPt: 'homem que vive numa cela',
      translationPt: 'prisioneiro, preso', english: 'prisoner', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ écrit à sa mère.', 'prisonnier', 'O prisioneiro escreve para a mãe.'),
        x('Les ____ construisaient des routes.', 'prisonniers', 'Os prisioneiros construíam estradas.', 'im'),
        x('Un ____ a dessiné ce bateau.', 'prisonnier', 'Um preso desenhou este barco.', 'pc'),
      ],
      explanation: {
        lead: '**Prisonnier** é "prisioneiro", com dois "n". O "r" final é mudo.',
        blocks: [
          block('O "-eiro" francês', 'Vira **"-ier"**.', [
            ['prisonn**ier**', 'prisioneiro'],
            ['prem**ier**', 'primeiro'],
            ['janv**ier**', 'janeiro'],
          ]),
        ],
      },
    }),
    s('crime', 'noun', {
      definition: 'acte très grave, puni par la justice',
      definitionPt: 'ato muito grave, punido pela justiça',
      translationPt: 'crime', english: 'crime', gender: 'm', topics: ['work'],
      examples: [
        x('Quel était son ____ ?', 'crime', 'Qual era o crime dele?', 'im'),
        x('Il a avoué trois ____.', 'crimes', 'Ele confessou três crimes.', 'pc'),
        x("Voler du pain, c'est un ____ ?", 'crime', 'Roubar pão é crime?'),
      ],
      explanation: {
        lead: '**Crime** é "crime". Em francês, a palavra faz pensar logo em assassinato.',
        blocks: [
          block('Crime ou delito?', 'Um furto é só "délit".', [
            ['un **crime**', 'um crime grave'],
            ['un **délit**', 'um delito'],
          ]),
        ],
      },
    }),
    s('loi', 'noun', {
      definition: 'règle écrite pour tout un pays',
      definitionPt: 'regra escrita para um país inteiro',
      translationPt: 'lei', english: 'law', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ est la même pour tous.', 'loi', 'A lei é a mesma para todos.'),
        x('Cette ____ existait encore en 1938.', 'loi', 'Esta lei ainda existia em 1938.', 'im'),
        x('Les députés votent les ____.', 'lois', 'Os deputados votam as leis.'),
      ],
      explanation: {
        lead: '**Loi** é "lei". Soa "luá": o nosso "ei" virou muitas vezes **"oi"**.',
        blocks: [
          block('De "ei" para "oi"', 'O padrão ajuda a reconhecer.', [
            ['la **loi**', 'a lei'],
            ['le **roi**', 'o rei'],
          ]),
        ],
      },
    }),
    s('juge', 'noun', {
      definition: 'personne qui décide au tribunal',
      definitionPt: 'pessoa que decide no tribunal',
      translationPt: 'juiz', english: 'judge', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ entre, tout le monde se lève.', 'juge', 'O juiz entra, todo mundo se levanta.'),
        x('Elle est ____ à Cayenne.', 'juge', 'Ela é juíza em Caiena.'),
        x("Les ____ n'écoutaient pas les pauvres.", 'juges', 'Os juízes não ouviam os pobres.', 'im'),
      ],
      explanation: {
        lead: '**Juge** é "juiz" e "juíza". Vale para homem e mulher.',
        blocks: [
          block('O juiz do futebol é outro', 'Quem apita o jogo é arbitre.', [
            ['le **juge**', 'o juiz (do tribunal)'],
            ["l'**arbitre**", 'o juiz (do jogo)'],
          ]),
        ],
      },
    }),
    s('avocat', 'noun', {
      definition: 'personne qui défend au tribunal ; aussi, fruit vert',
      definitionPt: 'pessoa que defende no tribunal; também, fruta verde',
      translationPt: 'advogado; abacate', english: 'lawyer; avocado', gender: 'm', topics: ['work', 'food'],
      examples: [
        x('Il me faut un bon ____.', 'avocat', 'Eu preciso de um bom advogado.'),
        x("Une salade d'____, s'il vous plaît.", 'avocat', 'Uma salada de abacate, por favor.'),
        x('Les ____ sont mûrs en août.', 'avocats', 'Os abacates ficam maduros em agosto.'),
      ],
      explanation: {
        lead: '**Avocat** é "advogado" e "abacate". O prato ou o tribunal explica.',
        blocks: [
          block('Advogada', 'Com "e" no fim, é só a profissão.', [
            ['une **avocate**', 'uma advogada'],
            ['un **avocat** mûr', 'um abacate maduro', 'œ̃n‿avɔka myʁ'],
          ]),
        ],
      },
    }),
    s('preuve', 'noun', {
      definition: "chose qui montre qu'un fait est vrai",
      definitionPt: 'coisa que mostra que um fato é verdadeiro',
      translationPt: 'prova', english: 'proof', gender: 'f', topics: ['work'],
      examples: [
        x('Tu as une ____ ?', 'preuve', 'Você tem uma prova?'),
        x('La lettre était la seule ____.', 'preuve', 'A carta era a única prova.', 'im'),
        x('Il manque des ____.', 'preuves', 'Faltam provas.'),
      ],
      explanation: {
        lead: '**Preuve** é a prova de um fato. Prova de escola é **examen**.',
        blocks: [
          block('Duas provas', 'O português usa a mesma palavra.', [
            ['une **preuve**', 'uma prova (de um fato)'],
            ['un **examen**', 'uma prova (da escola)', 'œ̃n‿ɛɡzamɛ̃'],
          ]),
        ],
      },
    }),
    s('vérité', 'noun', {
      definition: 'ce qui est vrai',
      definitionPt: 'o que é verdadeiro',
      translationPt: 'verdade', english: 'truth', gender: 'f', topics: ['communication'],
      antonym: ['mensonge', 'mentira'],
      examples: [
        x('Dis-moi la ____.', 'vérité', 'Me diga a verdade.', 'i'),
        x('Personne ne savait la ____.', 'vérité', 'Ninguém sabia a verdade.', 'im'),
        x('Il y a des ____ qui font mal.', 'vérités', 'Há verdades que doem.'),
      ],
      explanation: {
        lead: '**Vérité** é "verdade". Mais uma em **"-té"**.',
        blocks: [
          block('Vrai e vérité', '"É verdade" usa o adjetivo.', [
            ["c'est **vrai**", 'é verdade'],
            ['la **vérité**', 'a verdade'],
          ]),
          block('Para dizer a verdade', 'Abre uma confissão.', [
            ['à vrai **dire**', 'para dizer a verdade'],
          ]),
        ],
      },
    }),
    s('mensonge', 'noun', {
      definition: 'chose fausse dite exprès',
      definitionPt: 'coisa falsa dita de propósito',
      translationPt: 'mentira', english: 'lie', gender: 'm', topics: ['communication'],
      antonym: ['vérité', 'verdade'],
      examples: [
        x("C'est un ____ !", 'mensonge', 'É mentira!'),
        x('Ses ____ ont tout détruit.', 'mensonges', 'As mentiras dele destruíram tudo.', 'pc'),
        x('Elle a dit un petit ____.', 'mensonge', 'Ela contou uma mentirinha.', 'pc'),
      ],
      explanation: {
        lead: '**Mensonge** é "mentira", mas é **masculino**: un mensonge.',
        blocks: [
          block('Quem mente', 'O verbo é mentir.', [
            ['un **menteur**', 'um mentiroso'],
            ['une **menteuse**', 'uma mentirosa'],
          ]),
        ],
      },
    }),
    s('voleur', 'noun', {
      definition: "homme qui prend ce qui n'est pas à lui",
      definitionPt: 'homem que pega o que não é dele',
      translationPt: 'ladrão', english: 'thief', gender: 'm', topics: ['people'],
      examples: [
        x('Au ____ !', 'voleur', 'Pega ladrão!'),
        x('Le ____ est entré par la fenêtre.', 'voleur', 'O ladrão entrou pela janela.', 'pc'),
        x('Les ____ de poules allaient au bagne.', 'voleurs', 'Os ladrões de galinha iam para o presídio.', 'im'),
      ],
      explanation: {
        lead: '**Voleur** é "ladrão". Vem de voler, o "roubar", e não o "voar".',
        blocks: [
          block('Pega ladrão!', 'O grito é curto.', [
            ['au **voleur** !', 'pega ladrão!'],
          ]),
        ],
      },
    }),
    s('victime', 'noun', {
      definition: "personne qui a souffert d'un accident ou d'un crime",
      definitionPt: 'pessoa que sofreu um acidente ou um crime',
      translationPt: 'vítima', english: 'victim', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ a tout raconté.', 'victime', 'A vítima contou tudo.', 'pc'),
        x("L'accident a fait deux ____.", 'victimes', 'O acidente fez duas vítimas.', 'pc'),
        x("Il était ____ d'une injustice.", 'victime', 'Ele era vítima de uma injustiça.', 'im'),
      ],
      explanation: {
        lead: '**Victime** é "vítima" e é sempre feminina, mesmo para um homem.',
        blocks: [
          block('Vítima de: de', 'Como em português.', [
            ["**victime d'**un vol", 'vítima de um roubo'],
          ]),
        ],
      },
    }),
    s('témoin', 'noun', {
      definition: "personne qui a vu ce qui s'est passé",
      definitionPt: 'pessoa que viu o que aconteceu',
      translationPt: 'testemunha', english: 'witness', gender: 'm', topics: ['people'],
      examples: [
        x('Vous êtes le seul ____.', 'témoin', 'O senhor é a única testemunha.'),
        x('Les ____ ne disaient rien.', 'témoins', 'As testemunhas não diziam nada.', 'im'),
        x('Elle est ____ à mon mariage.', 'témoin', 'Ela é madrinha do meu casamento.'),
      ],
      explanation: {
        lead: '**Témoin** é "testemunha" e é masculino. No casamento, é o padrinho.',
        blocks: [
          block('Do tribunal ao altar', 'A mesma pessoa assina os papéis.', [
            ['un **témoin** de mariage', 'um padrinho de casamento'],
          ]),
        ],
      },
    }),
    s('mur', 'noun', {
      definition: "côté d'une pièce ou d'une maison, en pierre par exemple",
      definitionPt: 'lado de um cômodo ou de uma casa, de pedra, por exemplo',
      translationPt: 'parede, muro', english: 'wall', gender: 'm', topics: ['home'],
      examples: [
        x('Il comptait les jours sur le ____.', 'mur', 'Ele contava os dias na parede.', 'im'),
        x('Les ____ sont blancs.', 'murs', 'As paredes são brancas.'),
        x('Un chat dort sur le ____.', 'mur', 'Um gato dorme em cima do muro.'),
      ],
      explanation: {
        lead: '**Mur** é "muro" e também "parede". O francês não separa.',
        blocks: [
          block('De dentro e de fora', 'O contexto explica.', [
            ['le **mur** de la chambre', 'a parede do quarto'],
            ['le **mur** du jardin', 'o muro do jardim'],
          ]),
          block('As paredes têm ouvidos', 'O ditado é igual.', [
            ['les **murs** ont des oreilles', 'as paredes têm ouvidos'],
          ]),
        ],
      },
    }),
    s('gardien', 'noun', {
      definition: 'homme qui surveille un lieu',
      definitionPt: 'homem que vigia um lugar',
      translationPt: 'guarda, vigia; goleiro', english: 'guard; goalkeeper', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ a perdu ses clés.', 'gardien', 'O guarda perdeu as chaves.', 'pc'),
        x('Le ____ a arrêté le ballon !', 'gardien', 'O goleiro pegou a bola!', 'pc'),
        x('Les ____ avaient peur aussi.', 'gardiens', 'Os guardas também tinham medo.', 'im'),
      ],
      explanation: {
        lead: '**Gardien** é o "guarda" de um lugar. No futebol, é o goleiro.',
        blocks: [
          block('Goleiro', 'O nome completo é "guarda do gol".', [
            ['un **gardien** de but', 'um goleiro'],
          ]),
        ],
      },
    }),
    s('peine', 'noun', {
      definition: 'punition décidée par un juge ; aussi, tristesse',
      definitionPt: 'punição decidida por um juiz; também, tristeza',
      translationPt: 'pena; tristeza', english: 'sentence; sorrow', gender: 'f', topics: ['feelings', 'work'],
      examples: [
        x('Sa ____ était de cinq ans.', 'peine', 'A pena dele era de cinco anos.', 'im'),
        x('Ça me fait de la ____.', 'peine', 'Isso me deixa triste.'),
        x("Ce n'est pas la ____ de crier.", 'peine', 'Não precisa gritar.'),
      ],
      explanation: {
        lead: '**Peine** é "pena" do juiz e "tristeza". Pena de pássaro é **plume**.',
        blocks: [
          block('Vale a pena', 'Quase igual ao português.', [
            ['ça vaut la **peine**', 'vale a pena'],
            ["ce n'est pas la **peine**", 'não precisa'],
          ]),
        ],
      },
    }),
    s('justice', 'noun', {
      definition: 'respect de ce qui est juste ; aussi, les tribunaux',
      definitionPt: 'respeito ao que é justo; também, os tribunais',
      translationPt: 'justiça', english: 'justice', gender: 'f', topics: ['work'],
      examples: [
        x('Ils demandaient ____.', 'justice', 'Eles pediam justiça.', 'im'),
        x('La ____ est parfois lente.', 'justice', 'A justiça às vezes é lenta.'),
        x('Il croit en la ____.', 'justice', 'Ele acredita na justiça.'),
      ],
      explanation: {
        lead: '**Justice** é "justiça". O nosso "-iça" vira **"-ice"**.',
        blocks: [
          block('Injusto', 'O "in-" nega nas duas línguas.', [
            ["c'est **injuste** !", 'é injusto!'],
          ]),
        ],
      },
    }),
    s('soldat', 'noun', {
      definition: 'homme qui fait la guerre',
      definitionPt: 'homem que faz a guerra',
      translationPt: 'soldado', english: 'soldier', gender: 'm', topics: ['work'],
      examples: [
        x('Un jeune ____ surveille la porte.', 'soldat', 'Um jovem soldado vigia a porta.'),
        x('Les ____ marchaient en silence.', 'soldats', 'Os soldados marchavam em silêncio.', 'im'),
        x('Mon grand-père était ____.', 'soldat', 'Meu avô era soldado.', 'im'),
      ],
      explanation: {
        lead: '**Soldat** é "soldado". O "t" final é mudo.',
        blocks: [
          block('Sem artigo na profissão', 'Como sempre.', [
            ['il est **soldat**', 'ele é soldado'],
          ]),
        ],
      },
    }),
    s('arme', 'noun', {
      definition: 'objet pour attaquer ou se défendre',
      definitionPt: 'objeto para atacar ou se defender',
      translationPt: 'arma', english: 'weapon', gender: 'f', topics: ['work'],
      examples: [
        x("Il n'avait pas d'____.", 'arme', 'Ele não tinha arma.', 'im'),
        x('Posez vos ____ !', 'armes', 'Larguem as armas!', 'i'),
        x('Les mots sont son ____.', 'arme', 'As palavras são a arma dela.'),
      ],
      explanation: {
        lead: '**Arme** é "arma". O começo já diz tudo; o "e" final é mudo.',
        blocks: [
          block('Arma branca', 'A mesma cor nas duas línguas.', [
            ['une **arme** blanche', 'uma arma branca'],
          ]),
        ],
      },
    }),
    s('époque', 'noun', {
      definition: 'période du passé',
      definitionPt: 'período do passado',
      translationPt: 'época', english: 'time, era', gender: 'f', topics: ['time'],
      examples: [
        x("À cette ____, il n'y avait pas de pont.", 'époque', 'Naquela época, não havia ponte.', 'im'),
        x("C'était une ____ difficile.", 'époque', 'Era uma época difícil.', 'im'),
        x("Ces meubles sont d'____.", 'époque', 'Estes móveis são de época.'),
      ],
      explanation: {
        lead: '**Époque** é "época". Abre muitas histórias, junto com o imparfait.',
        blocks: [
          block('Naquela época', 'O começo de quase toda lembrança.', [
            ['à cette **époque**', 'naquela época', 'a sɛt‿epɔk'],
            ["à l'**époque**", 'na época'],
          ]),
        ],
      },
    }),
    s('faute', 'noun', {
      definition: "erreur dans un texte ; aussi, responsabilité d'une mauvaise chose",
      definitionPt: 'erro num texto; também, responsabilidade por uma coisa ruim',
      translationPt: 'erro; culpa', english: 'mistake; fault', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x("Ce n'est pas ma ____ !", 'faute', 'Não é minha culpa!'),
        x('Il y a trois ____ dans ta lettre.', 'fautes', 'Tem três erros na sua carta.'),
        x("C'était la ____ du gardien.", 'faute', 'A culpa era do guarda.', 'im'),
      ],
      explanation: {
        lead: '**Faute** é "erro" de escrita e "culpa". Falta de alguma coisa é **manque**.',
        blocks: [
          block('De quem é a culpa?', 'Pergunta e resposta.', [
            ["c'est ma **faute**", 'a culpa é minha'],
            ["c'est de ta **faute**", 'é culpa sua'],
          ]),
          block('No futebol', 'Aí, sim, é "falta".', [
            ['**faute** !', 'falta!'],
          ]),
        ],
      },
    }),
    s('cas', 'noun', {
      definition: 'situation, exemple particulier',
      definitionPt: 'situação, exemplo particular',
      translationPt: 'caso', english: 'case', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Dans ce ____, je pars.', 'cas', 'Nesse caso, eu vou embora.'),
        x('Le médecin a vu trois ____ ce matin.', 'cas', 'O médico viu três casos hoje de manhã.', 'pc'),
        x("C'est un ____ rare.", 'cas', 'É um caso raro.'),
      ],
      explanation: {
        lead: '**Cas** é "caso". O "s" é mudo e o plural é igual.',
        blocks: [
          block('Em todo caso', 'Frases prontas para a conversa.', [
            ['en tout **cas**', 'em todo caso'],
            ['au **cas** où', 'caso precise'],
          ]),
        ],
      },
    }),
    s('état', 'noun', {
      definition: "façon d'être d'une chose ; avec une majuscule, le gouvernement",
      definitionPt: 'modo de estar de uma coisa; com maiúscula, o governo',
      translationPt: 'estado', english: 'state', gender: 'm', topics: ['descriptions', 'work'],
      examples: [
        x('La cellule est en mauvais ____.', 'état', 'A cela está em mau estado.'),
        x("L'____ a réparé le camp.", 'État', 'O Estado restaurou o campo.', 'pc'),
        x('Dans quel ____ tu es !', 'état', 'Em que estado você está!'),
      ],
      explanation: {
        lead: '**État** é "estado" de uma coisa e "Estado" com maiúscula. O **"é"** é o velho "es".',
        blocks: [
          block('Os Estados Unidos', 'O país também se escreve assim.', [
            ['les **États**-Unis', 'os Estados Unidos', 'lez‿etazyni'],
          ]),
        ],
      },
    }),
    s('coupable', 'adjective', {
      definition: 'qui a commis un crime ou une faute',
      definitionPt: 'que cometeu um crime ou uma falta',
      translationPt: 'culpado', english: 'guilty', topics: ['work', 'descriptions'],
      antonym: ['innocent', 'inocente'],
      examples: [
        x("Il n'est pas ____.", 'coupable', 'Ele não é culpado.'),
        x('Les vrais ____ sont partis.', 'coupables', 'Os verdadeiros culpados foram embora.', 'pc'),
        x('Elle se sentait ____.', 'coupable', 'Ela se sentia culpada.', 'im'),
      ],
      explanation: {
        lead: '**Coupable** é "culpado". O "l" do português virou **"ou"**.',
        blocks: [
          block('Culpado de', 'Com **"de"**.', [
            ['**coupable de** vol', 'culpado de roubo'],
          ]),
        ],
      },
    }),
    s('innocent', 'adjective', {
      definition: "qui n'a rien fait de mal",
      definitionPt: 'que não fez nada de mal',
      translationPt: 'inocente', english: 'innocent', topics: ['work', 'descriptions'],
      antonym: ['coupable', 'culpado'],
      examples: [
        x('Beaucoup étaient ____.', 'innocents', 'Muitos eram inocentes.', 'im'),
        x("Elle a dit qu'elle était ____.", 'innocente', 'Ela disse que era inocente.', 'im'),
        x("Cet homme est ____, j'en suis sûr.", 'innocent', 'Este homem é inocente, tenho certeza.'),
      ],
      explanation: {
        lead: '**Innocent** é "inocente", com dois "n". Aqui o "in" não é nasal.',
        blocks: [
          block('Masculino e feminino', 'O "t" acorda.', [
            ['il est **innocent**', 'ele é inocente'],
            ['elle est **innocente**', 'ela é inocente'],
          ]),
        ],
      },
    }),
    s('cruel', 'adjective', {
      definition: 'qui aime faire souffrir',
      definitionPt: 'que gosta de fazer sofrer',
      translationPt: 'cruel', english: 'cruel', topics: ['descriptions'],
      antonym: ['gentil', 'gentil'],
      examples: [
        x('Le directeur était un homme ____.', 'cruel', 'O diretor era um homem cruel.', 'im'),
        x('La vie était ____ ici.', 'cruelle', 'A vida era cruel aqui.', 'im'),
        x('Les enfants sont parfois ____.', 'cruels', 'As crianças às vezes são cruéis.'),
      ],
      explanation: {
        lead: '**Cruel** é "cruel". O feminino dobra o "l": cruelle.',
        blocks: [
          block('Do masculino ao feminino', 'O som não muda.', [
            ['un jeu **cruel**', 'um jogo cruel'],
            ['une vie **cruelle**', 'uma vida cruel'],
          ]),
        ],
      },
    }),
    s('dur', 'adjective', {
      definition: "qui n'est pas mou ; aussi, difficile",
      definitionPt: 'que não é mole; também, difícil',
      translationPt: 'duro', english: 'hard', topics: ['descriptions'],
      antonym: ['mou', 'mole'],
      examples: [
        x('Leur lit était en bois ____.', 'dur', 'A cama deles era de madeira dura.', 'im'),
        x('Le travail est très ____.', 'dur', 'O trabalho é muito duro.'),
        x('La vie est ____, mais belle.', 'dure', 'A vida é dura, mas bela.'),
      ],
      explanation: {
        lead: '**Dur** é "duro" nos dois sentidos. O **"u"** pede biquinho.',
        blocks: [
          block('Trabalhar duro', 'Aqui a palavra não muda.', [
            ['il travaille **dur**', 'ele trabalha duro'],
          ]),
          block('Ovo cozido', 'É o ovo "duro".', [
            ['un œuf **dur**', 'um ovo cozido'],
          ]),
        ],
      },
    }),
    s('terrible', 'adjective', {
      definition: 'qui fait très peur ou très mal',
      definitionPt: 'que dá muito medo ou faz muito mal',
      translationPt: 'terrível', english: 'terrible', topics: ['descriptions'],
      examples: [
        x('La chaleur était ____.', 'terrible', 'O calor era terrível.', 'im'),
        x('Ils ont vécu des années ____.', 'terribles', 'Eles viveram anos terríveis.', 'pc'),
        x("Ce film n'est pas ____.", 'terrible', 'Este filme não é lá essas coisas.'),
      ],
      explanation: {
        lead: '**Terrible** é "terrível". Com pas, quer dizer "não é grande coisa".',
        blocks: [
          block('Pas terrible', 'Uma crítica educada e muito comum.', [
            ["c'est pas **terrible**", 'não é lá essas coisas'],
          ]),
        ],
      },
    }),
    s('horrible', 'adjective', {
      definition: 'très laid ou très mauvais',
      definitionPt: 'muito feio ou muito ruim',
      translationPt: 'horrível', english: 'horrible', topics: ['descriptions'],
      examples: [
        x('Quelle odeur ____ !', 'horrible', 'Que cheiro horrível!'),
        x('La nourriture était ____.', 'horrible', 'A comida era horrível.', 'im'),
        x("J'ai vu des images ____.", 'horribles', 'Eu vi imagens horríveis.', 'pc'),
      ],
      explanation: {
        lead: '**Horrible** é "horrível". O "h" é mudo e a palavra se junta à anterior.',
        blocks: [
          block('O nosso "-ível"', 'Vira **"-ible"**.', [
            ['horr**ible**', 'horrível'],
            ['poss**ible**', 'possível'],
            ['terr**ible**', 'terrível'],
          ]),
        ],
      },
    }),
    s('humain', 'adjective', {
      definition: 'qui concerne les hommes et les femmes ; aussi, bon avec les autres',
      definitionPt: 'que diz respeito aos homens e às mulheres; também, bom com os outros',
      translationPt: 'humano', english: 'human', topics: ['people', 'descriptions'],
      examples: [
        x('Le corps ____ a ses limites.', 'humain', 'O corpo humano tem os seus limites.'),
        x("C'est une erreur ____.", 'humaine', 'É um erro humano.'),
        x("Leurs conditions n'étaient pas ____.", 'humaines', 'As condições deles não eram humanas.', 'im'),
      ],
      explanation: {
        lead: '**Humain** é "humano". O **"ain"** é nasal, como em pain e main.',
        blocks: [
          block('Nasal ou não', 'No feminino, o "n" se ouve.', [
            ['le corps **humain**', 'o corpo humano'],
            ['la vie **humaine**', 'a vida humana'],
          ]),
        ],
      },
    }),
    s('injuste', 'adjective', {
      definition: 'contraire à ce qui est bien et égal pour tous',
      definitionPt: 'contrário ao que é certo e igual para todos',
      translationPt: 'injusto', english: 'unfair', topics: ['descriptions'],
      antonym: ['juste', 'justo'],
      examples: [
        x("C'est ____, j'étais là avant !", 'injuste', 'É injusto, eu estava aqui antes!', 'im'),
        x('Des lois ____ les gardaient ici.', 'injustes', 'Leis injustas os mantinham aqui.', 'im'),
        x('La punition est ____.', 'injuste', 'O castigo é injusto.'),
      ],
      explanation: {
        lead: '**Injuste** é "injusto": juste com "in-" na frente, nasal.',
        blocks: [
          block('O contrário com "in-"', 'Três pares úteis.', [
            ['juste, **in**juste', 'justo, injusto'],
            ['utile, **in**utile', 'útil, inútil'],
            ['connu, **in**connu', 'conhecido, desconhecido'],
          ]),
        ],
      },
    }),
    s('pire', 'adjective', {
      definition: 'plus mauvais',
      definitionPt: 'mais ruim',
      translationPt: 'pior', english: 'worse, worst', topics: ['descriptions'],
      antonym: ['meilleur', 'melhor'],
      examples: [
        x("C'était la ____ cellule du camp.", 'pire', 'Era a pior cela do campo.', 'im'),
        x('Le silence est ____ que le bruit.', 'pire', 'O silêncio é pior que o barulho.'),
        x('Mes ____ souvenirs sont là.', 'pires', 'Minhas piores lembranças estão ali.'),
      ],
      explanation: {
        lead: '**Pire** é "pior". É o contrário de meilleur e não muda no feminino.',
        blocks: [
          block('Pior e melhor', 'Com o artigo, é o extremo.', [
            ['**le pire** jour', 'o pior dia'],
            ['**le meilleur** jour', 'o melhor dia'],
          ]),
          block('Pior que isso', 'Para aumentar uma reclamação.', [
            ["c'est encore **pire** !", 'é ainda pior!'],
          ]),
        ],
      },
    }),
  ],
}
