import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 29: Tadoussac. Whale watching: binoculars, breath, silhouettes, scientists and the patience
// to wait.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:05'].boss

export const phase29: Phase = {
  id: 'fr:b1:05',
  number: 29,
  cefr: 'B1',
  city: 'Tadoussac',
  region: 'Canadá',
  arrival: 'Todo mundo em silêncio, binóculos na mão, olhando para a água. Alguém grita "là-bas!", e o mar inteiro respira.',
  senses: [
    s('observer', 'verb', {
      definition: 'regarder avec attention pour comprendre',
      definitionPt: 'olhar com atenção para entender',
      translationPt: 'observar', english: 'to observe', topics: ['actions'],
      examples: [
        x('On ____ les baleines depuis la rive.', 'observe', 'A gente observa as baleias da margem.'),
        x('Il a ____ le ciel toute la nuit.', 'observé', 'Ele observou o céu a noite toda.', 'pc'),
        x('____ bien sa queue.', 'Observez', 'Observem bem o rabo dela.', 'i'),
      ],
      explanation: {
        lead: '**Observer** é "observar". O "s" soa "s" mesmo: "obsser-vê".',
        blocks: [
          block('Reparar', 'Na conversa, observar é outro verbo.', [
            ['tu as **remarqué** ?', 'você reparou?'],
          ]),
        ],
      },
    }),
    s('apercevoir', 'verb', {
      definition: 'voir une chose pendant un court moment',
      definitionPt: 'ver uma coisa por um momento curto',
      translationPt: 'avistar, perceber', english: 'to catch sight of', topics: ['actions'],
      examples: [
        x("J'____ une ombre sous l'eau.", 'aperçois', 'Eu avisto uma sombra embaixo da água.'),
        x('On a ____ une queue au loin.', 'aperçu', 'A gente avistou uma cauda ao longe.', 'pc'),
        x("Elle s'est ____ de son erreur.", 'aperçue', 'Ela percebeu o seu erro.', 'pc'),
      ],
      explanation: {
        lead: "**Apercevoir** é ver de relance. **S'apercevoir de** é se dar conta.",
        blocks: [
          block('Dois usos', 'Com e sem "se".', [
            ["j'**aperçois** le phare", 'eu avisto o farol'],
            ["je m'**aperçois** que j'ai tort", 'eu percebo que estou errado'],
          ]),
        ],
      },
    }),
    s('surgir', 'verb', {
      definition: 'apparaître tout à coup',
      definitionPt: 'aparecer de repente',
      translationPt: 'surgir', english: 'to suddenly appear', topics: ['actions'],
      synonyms: { apparaître: 'aparecer' },
      examples: [
        x('Une baleine ____ devant nous !', 'surgit', 'Uma baleia surge na nossa frente!'),
        x('Un problème a ____ ce matin.', 'surgi', 'Um problema surgiu hoje de manhã.', 'pc'),
        x('Le navire va ____ de la brume.', 'surgir', 'O navio vai surgir da neblina.', 'inf'),
      ],
      explanation: {
        lead: '**Surgir** segue **finir**: nous surgissons.',
        blocks: [
          block('Aparecer: dois ritmos', 'Devagar ou de susto.', [
            ['**apparaître**', 'aparecer'],
            ['**surgir**', 'surgir do nada'],
          ]),
        ],
      },
    }),
    s('guetter', 'verb', {
      definition: 'attendre en regardant avec attention',
      definitionPt: 'esperar olhando com atenção',
      translationPt: 'espreitar, ficar de olho', english: 'to watch out for', topics: ['actions'],
      examples: [
        x('Tout le monde ____ la surface.', 'guette', 'Todo mundo fica de olho na superfície.'),
        x('Le chat ____ la souris.', 'guettait', 'O gato espreitava o rato.', 'im'),
        x('On va ____ leur arrivée.', 'guetter', 'A gente vai ficar de olho na chegada delas.', 'inf'),
      ],
      explanation: {
        lead: '**Guetter** é vigiar à espera de algo. O "u" é mudo: "guê-tê".',
        blocks: [
          block('Ficar de tocaia', 'O substantivo.', [
            ['faire le **guet**', 'ficar de vigia'],
          ]),
        ],
      },
    }),
    s('mesurer', 'verb', {
      definition: 'calculer la taille ou la longueur',
      definitionPt: 'calcular o tamanho ou o comprimento',
      translationPt: 'medir', english: 'to measure', topics: ['actions', 'descriptions'],
      examples: [
        x('Cette baleine ____ vingt mètres.', 'mesure', 'Esta baleia mede vinte metros.'),
        x("On a ____ la température de l'eau.", 'mesuré', 'A gente mediu a temperatura da água.', 'pc'),
        x('____ vos mots !', 'Mesurez', 'Meça as suas palavras!', 'i'),
      ],
      explanation: {
        lead: '**Mesurer** é "medir". Para a altura de uma pessoa, serve também.',
        blocks: [
          block('Quanto você mede?', 'A pergunta do médico.', [
            ['je **mesure** un mètre soixante-dix', 'eu tenho um metro e setenta'],
          ]),
        ],
      },
    }),
    s('souffler', 'verb', {
      definition: "faire sortir de l'air avec force",
      definitionPt: 'fazer sair ar com força',
      translationPt: 'soprar', english: 'to blow', topics: ['actions', 'nature'],
      examples: [
        x('La baleine ____ trois fois avant de plonger.', 'souffle', 'A baleia sopra três vezes antes de mergulhar.'),
        x('Elle a ____ ses bougies.', 'soufflé', 'Ela soprou as suas velas.', 'pc'),
        x('Laissez-moi ____ deux minutes.', 'souffler', 'Me deixe descansar dois minutos.', 'inf'),
      ],
      explanation: {
        lead: '**Souffler** é soprar e também "recuperar o fôlego". O **soufflé** é o prato "soprado".',
        blocks: [
          block('O vento', 'Mais um que sopra.', [
            ['le vent **souffle** fort', 'o vento sopra forte'],
          ]),
        ],
      },
    }),
    s('enregistrer', 'verb', {
      definition: 'garder un son, une image ou une information',
      definitionPt: 'guardar um som, uma imagem ou uma informação',
      translationPt: 'gravar, registrar', english: 'to record', topics: ['actions', 'communication'],
      examples: [
        x('Elle ____ le chant des baleines.', 'enregistre', 'Ela grava o canto das baleias.'),
        x("J'ai ____ ton numéro.", 'enregistré', 'Salvei o seu número.', 'pc'),
        x("N'oublie pas d'____ le document.", 'enregistrer', 'Não esqueça de salvar o documento.', 'inf'),
      ],
      explanation: {
        lead: '**Enregistrer** é gravar, salvar no computador e despachar a mala.',
        blocks: [
          block('No aeroporto', 'Outro "registro".', [
            ['**enregistrer** ses bagages', 'despachar as malas'],
          ]),
        ],
      },
    }),
    s('signaler', 'verb', {
      definition: "dire à quelqu'un qu'une chose existe ou arrive",
      definitionPt: 'dizer a alguém que uma coisa existe ou acontece',
      translationPt: 'avisar, comunicar', english: 'to report', topics: ['communication'],
      examples: [
        x('Le capitaine ____ un phoque à droite.', 'signale', 'O capitão avisa que há uma foca à direita.'),
        x('Il faut ____ les animaux blessés.', 'signaler', 'É preciso comunicar os animais feridos.', 'inf'),
        x('On nous a ____ un problème.', 'signalé', 'Fomos avisados de um problema.', 'pc'),
      ],
      explanation: {
        lead: '**Signaler** é "sinalizar", dar o aviso. O "gn" soa "nh".',
        blocks: [
          block('O sinal', 'O substantivo.', [
            ['donner le **signal**', 'dar o sinal'],
          ]),
        ],
      },
    }),
    s('repérer', 'verb', {
      definition: 'trouver une chose avec les yeux',
      definitionPt: 'achar uma coisa com os olhos',
      translationPt: 'localizar, identificar', english: 'to spot', topics: ['actions'],
      synonyms: { trouver: 'achar' },
      examples: [
        x('Tu as ____ la baleine blanche ?', 'repéré', 'Você localizou a baleia branca?', 'pc'),
        x('Je ____ toujours les bons cafés.', 'repère', 'Eu sempre acho os bons cafés.'),
        x('De loin, on la ____ à son souffle.', 'repérera', 'De longe, a gente vai localizá-la pelo sopro.', 'f'),
      ],
      explanation: {
        lead: '**Repérer** é achar no meio de muitos. **Un repère** é um ponto de referência.',
        blocks: [
          block('Ponto de referência', 'Para não se perder.', [
            ['un point de **repère**', 'um ponto de referência'],
          ]),
        ],
      },
    }),
    s('étonner', 'verb', {
      definition: 'causer une surprise',
      definitionPt: 'causar uma surpresa',
      translationPt: 'surpreender, espantar', english: 'to amaze', topics: ['feelings'],
      synonyms: { surprendre: 'surpreender' },
      examples: [
        x("Ta réponse m'____.", 'étonne', 'A sua resposta me surpreende.'),
        x("Ça ne m'____ pas.", 'étonnerait', 'Isso não me surpreenderia.', 'c'),
        x('Elle nous a tous ____.', 'étonnés', 'Ela surpreendeu todos nós.', 'pc'),
      ],
      explanation: {
        lead: '**Étonner** vem de "trovão": ficar como quem ouviu um trovão.',
        blocks: [
          block('Não me admira', 'Muito falado.', [
            ["ça ne m'**étonne** pas", 'isso não me admira'],
          ]),
        ],
      },
    }),
    s('soutenir', 'verb', {
      definition: "aider quelqu'un ou tenir une chose pour qu'elle ne tombe pas",
      definitionPt: 'ajudar alguém ou segurar uma coisa para que não caia',
      translationPt: 'apoiar, sustentar', english: 'to support', topics: ['actions'],
      examples: [
        x('La ville ____ les chercheurs.', 'soutient', 'A cidade apoia os pesquisadores.'),
        x("Merci de m'avoir ____.", 'soutenu', 'Obrigado por ter me apoiado.', 'pc'),
        x('Deux murs ____ le toit.', 'soutiennent', 'Duas paredes sustentam o telhado.'),
      ],
      explanation: {
        lead: '**Soutenir** segue **tenir**: je soutiens. O sutiã é **un soutien-gorge**!',
        blocks: [
          block('Apoio', 'O substantivo.', [
            ['tu as mon **soutien**', 'você tem o meu apoio'],
          ]),
        ],
      },
    }),
    s('aussitôt', 'adverb', {
      definition: 'tout de suite après',
      definitionPt: 'logo em seguida',
      translationPt: 'imediatamente, na mesma hora', english: 'right away', topics: ['time'],
      synonyms: { immédiatement: 'imediatamente' },
      examples: [
        x('Elle a plongé ____.', 'aussitôt', 'Ela mergulhou na mesma hora.', 'pc', { wrong: ['rarement', 'autrefois', 'également'] }),
        x('Le capitaine a ____ arrêté le moteur.', 'aussitôt', 'O capitão parou o motor na mesma hora.', 'pc', { wrong: ['demain', 'rarement', 'à peine'] }),
        x('Appelle-moi ____ arrivé.', 'aussitôt', 'Me ligue assim que chegar.', 'i', { wrong: ['rarement', 'parfois', 'ailleurs'] }),
      ],
      explanation: {
        lead: '**Aussi** + **tôt**, "tão cedo": na mesma hora.',
        blocks: [
          block('Assim que', 'Com "que" depois.', [
            ['**aussitôt que** possible', 'assim que possível'],
          ]),
        ],
      },
    }),
    s('quasiment', 'adverb', {
      definition: 'presque',
      definitionPt: 'quase',
      translationPt: 'praticamente, quase', english: 'practically', topics: ['descriptions'],
      synonyms: { presque: 'quase' },
      examples: [
        x('Le bateau est ____ vide.', 'quasiment', 'O barco está praticamente vazio.', 'p', { wrong: ['brusquement', 'ensemble', 'lentement'] }),
        x('On ne voit ____ rien.', 'quasiment', 'Não se vê praticamente nada.', 'p', { wrong: ['brusquement', 'récemment', 'ensuite'] }),
        x("J'ai ____ fini.", 'quasiment', 'Eu já quase terminei.', 'pc', { wrong: ['brusquement', 'demain', 'ailleurs'] }),
      ],
      explanation: {
        lead: '**Quasiment** é mais falado; **presque** serve em todo lugar.',
        blocks: [
          block('Quase caí', 'Com perigo, o verbo é outro.', [
            ["j'ai **failli** tomber", 'eu quase caí'],
          ]),
        ],
      },
    }),
    s('brusquement', 'adverb', {
      definition: 'tout à coup, avec force',
      definitionPt: 'de repente, com força',
      translationPt: 'bruscamente, de repente', english: 'abruptly', topics: ['time'],
      synonyms: { soudain: 'de repente' },
      examples: [
        x('La mer a changé ____.', 'brusquement', 'O mar mudou de repente.', 'pc', { wrong: ['rarement', 'également', 'à peine'] }),
        x("Il s'est levé ____.", 'brusquement', 'Ele se levantou bruscamente.', 'pc', { wrong: ['également', 'bientôt', 'quasiment'] }),
        x('Ne freine pas ____.', 'brusquement', 'Não freie bruscamente.', 'i', { wrong: ['également', 'quasiment', 'autrefois'] }),
      ],
      explanation: {
        lead: '**Brusquement** vem de **brusque**, "brusco": sem aviso.',
        blocks: [
          block('Sem aviso', 'Dois irmãos.', [
            ['**tout à coup**', 'de repente'],
            ['**soudain**', 'de repente'],
          ]),
        ],
      },
    }),
    s('baleine', 'noun', {
      definition: 'le plus gros animal de la mer',
      definitionPt: 'o maior animal do mar',
      translationPt: 'baleia', english: 'whale', gender: 'f', topics: ['animals'],
      examples: [
        x('La ____ dort en nageant.', 'baleine', 'A baleia dorme nadando.'),
        x('On a vu onze ____ ce matin.', 'baleines', 'A gente viu onze baleias hoje de manhã.', 'pc'),
        x('Une ____ a respiré à côté du bateau.', 'baleine', 'Uma baleia respirou ao lado do barco.', 'pc'),
      ],
      explanation: {
        lead: '**Baleine** é "baleia", com um "n" no lugar do "i" final.',
        blocks: [
          block('Gargalhada', 'Expressão antiga e simpática.', [
            ['rire comme une **baleine**', 'rir como uma baleia (às gargalhadas)'],
          ]),
        ],
      },
    }),
    s('queue', 'noun', {
      definition: 'partie du corps derrière un animal ; aussi, file de personnes',
      definitionPt: 'parte do corpo atrás de um animal; também, fila de pessoas',
      translationPt: 'cauda, rabo, fila', english: 'tail, line', gender: 'f', topics: ['animals'],
      examples: [
        x("Sa ____ frappe l'eau.", 'queue', 'A cauda dela bate na água.'),
        x('Il y a une longue ____ à la caisse.', 'queue', 'Tem uma fila comprida no caixa.'),
        x('Chaque baleine a une ____ différente.', 'queue', 'Cada baleia tem uma cauda diferente.'),
      ],
      explanation: {
        lead: '**Queue** se diz "kô", com boca de "ê". Rabo e fila: as duas ficam atrás.',
        blocks: [
          block('Fazer fila', 'A expressão pronta.', [
            ['faire la **queue**', 'fazer fila'],
          ]),
        ],
      },
    }),
    s('souffle', 'noun', {
      definition: 'air qui sort de la bouche ou du nez',
      definitionPt: 'ar que sai da boca ou do nariz',
      translationPt: 'sopro, fôlego', english: 'breath', gender: 'm', topics: ['health', 'nature'],
      examples: [
        x('On entend le ____ de la baleine.', 'souffle', 'Ouve-se o sopro da baleia.'),
        x('Retiens ton ____ !', 'souffle', 'Prenda a respiração!', 'i'),
        x('Un ____ monte à six mètres.', 'souffle', 'Um sopro sobe a seis metros.'),
      ],
      explanation: {
        lead: '**Souffle** é o ar que sai: sopro, fôlego, brisa.',
        blocks: [
          block('De tirar o fôlego', 'Cortar o sopro.', [
            ['une vue à couper le **souffle**', 'uma vista de tirar o fôlego'],
          ]),
        ],
      },
    }),
    s('jumelles', 'noun', {
      definition: 'objet pour voir de très loin avec les deux yeux',
      definitionPt: 'objeto para ver de muito longe com os dois olhos',
      translationPt: 'binóculo', english: 'binoculars', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Passe-moi les ____ !', 'jumelles', 'Me passe o binóculo!', 'i'),
        x('Avec ces ____, je vois tout.', 'jumelles', 'Com este binóculo, eu vejo tudo.'),
        x("J'ai oublié mes ____ au chalet.", 'jumelles', 'Esqueci o meu binóculo no chalé.', 'pc'),
      ],
      explanation: {
        lead: '**Jumelles** são "gêmeas": dois tubos iguais. Sempre no plural.',
        blocks: [
          block('Gêmeos', 'A mesma palavra para gente.', [
            ['des sœurs **jumelles**', 'irmãs gêmeas'],
            ['des frères **jumeaux**', 'irmãos gêmeos'],
          ]),
        ],
      },
    }),
    s('chercheur', 'noun', {
      definition: 'scientifique qui fait des études',
      definitionPt: 'cientista que faz estudos',
      translationPt: 'pesquisador', english: 'researcher', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Les ____ suivent la baleine depuis vingt ans.', 'chercheurs', 'Os pesquisadores seguem a baleia há vinte anos.'),
        x('Mon frère est ____ en biologie.', 'chercheur', 'O meu irmão é pesquisador em biologia.'),
        x('Un ____ note tout dans son carnet.', 'chercheur', 'Um pesquisador anota tudo no caderninho.'),
      ],
      explanation: {
        lead: '**Chercheur** vem de **chercher**, "procurar". No feminino, **chercheuse**.',
        blocks: [
          block('Pesquisa', 'O substantivo.', [
            ['la **recherche**', 'a pesquisa'],
          ]),
        ],
      },
    }),
    s('espèce', 'noun', {
      definition: "groupe d'animaux ou de plantes du même type",
      definitionPt: 'grupo de animais ou plantas do mesmo tipo',
      translationPt: 'espécie', english: 'species', gender: 'f', topics: ['animals', 'nature'],
      examples: [
        x('Treize ____ de baleines viennent ici.', 'espèces', 'Treze espécies de baleias vêm aqui.'),
        x('Cette ____ a presque disparu.', 'espèce', 'Esta espécie quase desapareceu.', 'pc'),
        x("C'est une ____ de petit dauphin.", 'espèce', 'É uma espécie de golfinho pequeno.'),
      ],
      explanation: {
        lead: '**Espèce** é "espécie", e também serve para xingar com carinho.',
        blocks: [
          block('Espèce de…!', 'Antes de um xingamento leve.', [
            ["**espèce** d'idiot !", 'seu idiota!'],
          ]),
        ],
      },
    }),
    s('phoque', 'noun', {
      definition: 'animal de mer qui dort sur les rochers',
      definitionPt: 'animal do mar que dorme nos rochedos',
      translationPt: 'foca', english: 'seal', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ nous regarde, curieux.', 'phoque', 'Uma foca nos olha, curiosa.'),
        x('Les ____ adorent le soleil.', 'phoques', 'As focas adoram o sol.'),
        x('Le bébé ____ appelle sa mère.', 'phoque', 'O filhote de foca chama a mãe.'),
      ],
      explanation: {
        lead: '**Phoque** é "foca", mas masculino. Quem fala inglês costuma rir do som.',
        blocks: [
          block('"Ph" = "f"', 'Sempre.', [
            ['une **ph**oto, un **ph**are', 'uma foto, um farol'],
          ]),
        ],
      },
    }),
    s('mammifère', 'noun', {
      definition: 'animal qui boit le lait de sa mère',
      definitionPt: 'animal que bebe o leite da mãe',
      translationPt: 'mamífero', english: 'mammal', gender: 'm', topics: ['animals'],
      examples: [
        x('La baleine est un ____, pas un poisson.', 'mammifère', 'A baleia é um mamífero, não um peixe.'),
        x("Ces ____ respirent de l'air.", 'mammifères', 'Estes mamíferos respiram ar.'),
        x("C'est le plus grand ____ du monde.", 'mammifère', 'É o maior mamífero do mundo.'),
      ],
      explanation: {
        lead: '**Mammifère** dobra o "m", mas o som é um só.',
        blocks: [
          block('-fère = -fero', 'A troca é direta.', [
            ['un somni**fère**', 'um soní**fero**'],
          ]),
        ],
      },
    }),
    s('croisière', 'noun', {
      definition: 'voyage de plaisir en bateau',
      definitionPt: 'viagem de lazer de navio',
      translationPt: 'cruzeiro, passeio de barco', english: 'cruise', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ dure trois heures.', 'croisière', 'O passeio de barco dura três horas.'),
        x('Ils ont gagné une ____.', 'croisière', 'Eles ganharam um cruzeiro.', 'pc'),
        x('Les ____ partent du quai.', 'croisières', 'Os passeios saem do cais.'),
      ],
      explanation: {
        lead: '**Croisière** vem de **croiser**, "cruzar" o mar.',
        blocks: [
          block('Ritmo de cruzeiro', 'Quando tudo engrena.', [
            ['un rythme de **croisière**', 'um ritmo constante'],
          ]),
        ],
      },
    }),
    s('gilet', 'noun', {
      definition: "vêtement sans manches qu'on porte sur le corps",
      definitionPt: 'roupa sem mangas que se usa no corpo',
      translationPt: 'colete', english: 'vest', gender: 'm', topics: ['clothes'],
      examples: [
        x('Mets ton ____ de sauvetage.', 'gilet', 'Ponha o seu colete salva-vidas.', 'i'),
        x('Ce ____ est trop grand pour moi.', 'gilet', 'Este colete é grande demais para mim.'),
        x('Les ____ sont sous les sièges.', 'gilets', 'Os coletes estão embaixo dos bancos.'),
      ],
      explanation: {
        lead: '**Gilet** é "colete". De lã e com botões, é o cardigã.',
        blocks: [
          block('No barco', 'O nome completo.', [
            ['un **gilet** de sauvetage', 'um colete salva-vidas'],
          ]),
        ],
      },
    }),
    s('observation', 'noun', {
      definition: 'action de regarder avec attention',
      definitionPt: 'ação de olhar com atenção',
      translationPt: 'observação', english: 'observation', gender: 'f', topics: ['actions'],
      examples: [
        x("L'____ demande du silence.", 'observation', 'A observação exige silêncio.'),
        x('Notez vos ____ ici.', 'observations', 'Anote as suas observações aqui.', 'i'),
        x("C'est le meilleur point d'____.", 'observation', 'É o melhor ponto de observação.'),
      ],
      explanation: {
        lead: '**Observation** serve para o olhar e para o comentário, como em português.',
        blocks: [
          block('Nada a declarar', 'Na reunião.', [
            ["pas d'**observation** ?", 'nenhuma observação?'],
          ]),
        ],
      },
    }),
    s('saut', 'noun', {
      definition: "action de s'élever du sol ou de l'eau d'un coup",
      definitionPt: 'ação de se erguer do chão ou da água de uma vez',
      translationPt: 'salto, pulo', english: 'leap, jump', gender: 'm', topics: ['actions', 'sports'],
      examples: [
        x('Quel ____ magnifique !', 'saut', 'Que salto magnífico!'),
        x("La baleine fait un ____ hors de l'eau.", 'saut', 'A baleia dá um salto para fora da água.'),
        x('Ses ____ font beaucoup de bruit.', 'sauts', 'Os saltos dela fazem muito barulho.'),
      ],
      explanation: {
        lead: '**Saut** soa igual a **seau** (balde) e **sot** (tolo): tudo "sô".',
        blocks: [
          block('Um pulinho', 'Uma visita rápida.', [
            ['je fais un **saut** chez toi', 'dou um pulo na sua casa'],
          ]),
        ],
      },
    }),
    s('étude', 'noun', {
      definition: 'travail pour comprendre un sujet',
      definitionPt: 'trabalho para entender um assunto',
      translationPt: 'estudo', english: 'study', gender: 'f', topics: ['work'],
      examples: [
        x("L'____ a duré dix ans.", 'étude', 'O estudo durou dez anos.', 'pc'),
        x('Elle a fini ses ____ à Montréal.', 'études', 'Ela terminou os estudos em Montreal.', 'pc'),
        x('Selon une ____, les baleines ont des accents.', 'étude', 'Segundo um estudo, as baleias têm sotaques.'),
      ],
      explanation: {
        lead: '**Étude** é feminino em francês. **Faire des études** é fazer faculdade.',
        blocks: [
          block('Fazer faculdade', 'O plural muda o sentido.', [
            ['je fais des **études** de droit', 'eu faço faculdade de direito'],
          ]),
        ],
      },
    }),
    s('donnée', 'noun', {
      definition: 'information utilisée dans une étude',
      definitionPt: 'informação usada num estudo',
      translationPt: 'dado', english: 'data', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x('Ces ____ sont secrètes.', 'données', 'Estes dados são secretos.'),
        x('Il manque une ____ dans le tableau.', 'donnée', 'Falta um dado na tabela.'),
        x('On compare les ____ de chaque été.', 'données', 'A gente compara os dados de cada verão.'),
      ],
      explanation: {
        lead: '**Données** é "dados" de informação. O dado de jogar é **un dé**.',
        blocks: [
          block('Dado: duas palavras', 'Planilha ou tabuleiro.', [
            ['des **données**', 'dados, informações'],
            ['un **dé**', 'um dado de jogar'],
          ]),
        ],
      },
    }),
    s('distance', 'noun', {
      definition: 'espace entre deux points',
      definitionPt: 'espaço entre dois pontos',
      translationPt: 'distância', english: 'distance', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Gardez une ____ de deux cents mètres.', 'distance', 'Mantenha uma distância de duzentos metros.', 'i'),
        x('À cette ____, on ne voit rien.', 'distance', 'A esta distância, não se vê nada.'),
        x('Elles parcourent de grandes ____.', 'distances', 'Elas percorrem grandes distâncias.'),
      ],
      explanation: {
        lead: '**Distance** é "distância": -ance é o nosso "-ância".',
        blocks: [
          block('-ance = -ância', 'Feminino nos dois idiomas.', [
            ["l'enf**ance**, la tolér**ance**", 'a inf**ância**, a toler**ância**'],
          ]),
        ],
      },
    }),
    s('silhouette', 'noun', {
      definition: 'forme sombre vue de loin',
      definitionPt: 'forma escura vista de longe',
      translationPt: 'silhueta, vulto', english: 'silhouette', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Une ____ passe sous le bateau.', 'silhouette', 'Um vulto passa embaixo do barco.'),
        x('Je reconnais sa ____ de loin.', 'silhouette', 'Reconheço a silhueta dela de longe.'),
        x('On devine des ____ dans la brume.', 'silhouettes', 'Adivinham-se vultos na neblina.'),
      ],
      explanation: {
        lead: '**Silhouette** vem de um ministro francês, Étienne de Silhouette. Diga "si-lu-ét".',
        blocks: [
          block('Som do "lh"', 'Aqui não é "lh" do português.', [
            ['une si**lh**ouette', 'uma si**lh**ueta'],
          ]),
        ],
      },
    }),
    s('instinct', 'noun', {
      definition: "ce qu'on fait sans réfléchir, de naissance",
      definitionPt: 'o que se faz sem pensar, de nascença',
      translationPt: 'instinto', english: 'instinct', gender: 'm', topics: ['animals', 'feelings'],
      examples: [
        x('Les baleines voyagent par ____.', 'instinct', 'As baleias viajam por instinto.'),
        x('Suis ton ____.', 'instinct', 'Siga o seu instinto.', 'i'),
        x('Son ____ ne se trompe jamais.', 'instinct', 'O instinto dela nunca se engana.'),
      ],
      explanation: {
        lead: '**Instinct** acaba no nasal: "ẽs-tẽ". O "ct" não se ouve.',
        blocks: [
          block('Instinto materno', 'O adjetivo depois.', [
            ["l'**instinct** maternel", 'o instinto materno'],
          ]),
        ],
      },
    }),
    s('géant', 'noun', {
      definition: 'personne ou chose très, très grande',
      definitionPt: 'pessoa ou coisa muito, muito grande',
      translationPt: 'gigante', english: 'giant', gender: 'm', topics: ['descriptions', 'people'],
      examples: [
        x('Ce ____ mange de tout petits animaux.', 'géant', 'Este gigante come animais bem pequenos.'),
        x('Les ____ de la mer passent en été.', 'géants', 'Os gigantes do mar passam no verão.'),
        x('À côté de lui, je me sens un ____.', 'géant', 'Ao lado dele, eu me sinto um gigante.'),
      ],
      explanation: {
        lead: '**Géant** é "gigante", e também adjetivo: **une vague géante**.',
        blocks: [
          block('Passo de gigante', 'A mesma imagem.', [
            ['à pas de **géant**', 'a passos de gigante'],
          ]),
        ],
      },
    }),
    s('patience', 'noun', {
      definition: "capacité d'attendre avec calme",
      definitionPt: 'capacidade de esperar com calma',
      translationPt: 'paciência', english: 'patience', gender: 'f', topics: ['feelings'],
      examples: [
        x('Il faut de la ____ pour voir une baleine.', 'patience', 'É preciso paciência para ver uma baleia.'),
        x('Ma ____ a des limites !', 'patience', 'A minha paciência tem limites!'),
        x('Merci pour votre ____.', 'patience', 'Obrigado pela sua paciência.'),
      ],
      explanation: {
        lead: '**Patience** se diz "passiãs": o "ti" soa "ss".',
        blocks: [
          block('"Ti" com som de "ss"', 'Antes de vogal.', [
            ['la pa**ti**ence, une na**ti**on', 'a paciência, uma nação'],
          ]),
        ],
      },
    }),
    s('présence', 'noun', {
      definition: "fait d'être là",
      definitionPt: 'fato de estar ali',
      translationPt: 'presença', english: 'presence', gender: 'f', topics: ['descriptions'],
      antonym: ['absence', 'ausência'],
      examples: [
        x('Sa ____ me rassure.', 'présence', 'A presença dela me tranquiliza.'),
        x("On sent la ____ d'un animal.", 'présence', 'Sente-se a presença de um animal.'),
        x('Votre ____ est obligatoire.', 'présence', 'A sua presença é obrigatória.'),
      ],
      explanation: {
        lead: '**Présence** é "presença": -ence é o nosso "-ença" ou "-ência".',
        blocks: [
          block('Presente', 'O adjetivo.', [
            ['je suis **présent**', 'eu estou presente'],
          ]),
        ],
      },
    }),
    s('troupeau', 'noun', {
      definition: "groupe d'animaux qui vivent ensemble",
      definitionPt: 'grupo de animais que vivem juntos',
      translationPt: 'rebanho, manada', english: 'herd', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ de moutons bloque la route.', 'troupeau', 'Um rebanho de ovelhas bloqueia a estrada.'),
        x('Le chien garde le ____.', 'troupeau', 'O cachorro guarda o rebanho.'),
        x('Les ____ rentrent le soir.', 'troupeaux', 'Os rebanhos voltam à noite.'),
      ],
      explanation: {
        lead: '**Troupeau** é de terra: vacas, ovelhas. Baleias vão em **groupe**.',
        blocks: [
          block('Bicho em grupo', 'Cada um com o seu.', [
            ['un **banc** de poissons', 'um cardume'],
            ['une **meute** de loups', 'uma alcateia'],
          ]),
        ],
      },
    }),
    s('comportement', 'noun', {
      definition: "manière d'agir",
      definitionPt: 'maneira de agir',
      translationPt: 'comportamento', english: 'behavior', gender: 'm', topics: ['actions', 'descriptions'],
      examples: [
        x('On étudie le ____ des baleines.', 'comportement', 'Estuda-se o comportamento das baleias.'),
        x("Ton ____ m'a surpris.", 'comportement', 'O seu comportamento me surpreendeu.', 'pc'),
        x('Certains ____ restent un mystère.', 'comportements', 'Alguns comportamentos continuam sendo um mistério.'),
      ],
      explanation: {
        lead: '**Comportement** é "comportamento". O verbo é **se comporter**.',
        blocks: [
          block('Comportar-se', 'Do mesmo jeito.', [
            ['il se **comporte** bien', 'ele se comporta bem'],
          ]),
        ],
      },
    }),
    s('protection', 'noun', {
      definition: 'action de défendre contre un danger',
      definitionPt: 'ação de defender contra um perigo',
      translationPt: 'proteção', english: 'protection', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ des baleines est une priorité.', 'protection', 'A proteção das baleias é uma prioridade.'),
        x('Sans ____, la peau brûle.', 'protection', 'Sem proteção, a pele queima.'),
        x('Cette loi offre plusieurs ____.', 'protections', 'Esta lei oferece várias proteções.'),
      ],
      explanation: {
        lead: '**Protection** é "proteção": repare no "ct", que o francês guarda.',
        blocks: [
          block('Protetor solar', 'Nome de farmácia.', [
            ['de la crème **solaire**', 'protetor solar'],
          ]),
        ],
      },
    }),
    s('détail', 'noun', {
      definition: "petite partie d'une chose",
      definitionPt: 'parte pequena de uma coisa',
      translationPt: 'detalhe', english: 'detail', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Chaque ____ compte.', 'détail', 'Cada detalhe conta.'),
        x('Raconte-moi tous les ____ !', 'détails', 'Me conte todos os detalhes!', 'i'),
        x("C'est un ____, oublie.", 'détail', 'É um detalhe, esqueça.', 'i'),
      ],
      explanation: {
        lead: '**Détail** é "detalhe": o "ail" soa "ai". Venda no varejo é **au détail**.',
        blocks: [
          block('Varejo e atacado', 'Comércio.', [
            ['vendre au **détail**', 'vender no varejo'],
          ]),
        ],
      },
    }),
    s('gigantesque', 'adjective', {
      definition: 'vraiment très grand',
      definitionPt: 'realmente muito grande',
      translationPt: 'gigantesco', english: 'gigantic', topics: ['descriptions'],
      synonyms: { énorme: 'enorme' },
      examples: [
        x('Sa bouche est ____.', 'gigantesque', 'A boca dela é gigantesca.'),
        x('Un navire ____ entre au port.', 'gigantesque', 'Um navio gigantesco entra no porto.'),
        x('Quelles nageoires ____ !', 'gigantesques', 'Que nadadeiras gigantescas!'),
      ],
      explanation: {
        lead: '**Gigantesque**: em francês, o sufixo **-esque** vale para os dois gêneros.',
        blocks: [
          block('-esque = -esco', 'A troca.', [
            ['pittor**esque**', 'pitor**esco**'],
          ]),
        ],
      },
    }),
    s('impressionnant', 'adjective', {
      definition: "qui provoque l'admiration",
      definitionPt: 'que provoca admiração',
      translationPt: 'impressionante', english: 'impressive', topics: ['descriptions', 'feelings'],
      examples: [
        x('Le bruit est ____.', 'impressionnant', 'O barulho é impressionante.'),
        x('Elle a une mémoire ____.', 'impressionnante', 'Ela tem uma memória impressionante.'),
        x('Ces chiffres sont ____.', 'impressionnants', 'Estes números são impressionantes.'),
      ],
      explanation: {
        lead: '**Impressionnant** dobra o "s" e o "n". O elogio certo para uma baleia.',
        blocks: [
          block('Impressionado', 'O outro lado.', [
            ['je suis **impressionné**', 'estou impressionado'],
          ]),
        ],
      },
    }),
    s('rare', 'adjective', {
      definition: "qu'on ne voit pas souvent",
      definitionPt: 'que não se vê com frequência',
      translationPt: 'raro', english: 'rare', topics: ['descriptions'],
      antonym: ['fréquent', 'frequente'],
      examples: [
        x("C'est une espèce très ____.", 'rare', 'É uma espécie muito rara.'),
        x('Les jours de soleil sont ____.', 'rares', 'Os dias de sol são raros.'),
        x('Quel moment ____ !', 'rare', 'Que momento raro!'),
      ],
      explanation: {
        lead: '**Rare** é "raro" e "rara". O advérbio é **rarement**.',
        blocks: [
          block('Raramente', 'Muito usado.', [
            ['je mange **rarement** de la viande', 'eu raramente como carne'],
          ]),
        ],
      },
    }),
    s('mystérieux', 'adjective', {
      definition: 'difficile à comprendre ou à expliquer',
      definitionPt: 'difícil de entender ou de explicar',
      translationPt: 'misterioso', english: 'mysterious', topics: ['descriptions'],
      examples: [
        x('Un son ____ monte du fond.', 'mystérieux', 'Um som misterioso sobe do fundo.'),
        x('La vie des baleines reste ____.', 'mystérieuse', 'A vida das baleias continua misteriosa.'),
        x("Tu es bien ____ aujourd'hui !", 'mystérieux', 'Você está bem misterioso hoje!'),
      ],
      explanation: {
        lead: '**-eux** vira **-euse**: mystérieux, mystérieuse.',
        blocks: [
          block('-eux = -oso', 'Uma chave para muitas.', [
            ['délici**eux**, curi**eux**', 'delici**oso**, curi**oso**'],
          ]),
        ],
      },
    }),
    s('gracieux', 'adjective', {
      definition: "qui bouge avec beaucoup d'élégance",
      definitionPt: 'que se move com muita elegância',
      translationPt: 'gracioso', english: 'graceful', topics: ['descriptions'],
      examples: [
        x('Pour son poids, elle est très ____.', 'gracieuse', 'Para o peso dela, é muito graciosa.'),
        x('Quel mouvement ____ !', 'gracieux', 'Que movimento gracioso!'),
        x('Les dauphins sont ____.', 'gracieux', 'Os golfinhos são graciosos.'),
      ],
      explanation: {
        lead: '**Gracieux** é "gracioso". **À titre gracieux** é "de graça", bem formal.',
        blocks: [
          block('De graça', 'O jeito normal.', [
            ["c'est **gratuit**", 'é de graça'],
          ]),
        ],
      },
    }),
    s('fascinant', 'adjective', {
      definition: "si intéressant qu'on ne peut pas arrêter de regarder",
      definitionPt: 'tão interessante que não se consegue parar de olhar',
      translationPt: 'fascinante', english: 'fascinating', topics: ['descriptions', 'feelings'],
      examples: [
        x("C'est un animal ____.", 'fascinant', 'É um animal fascinante.'),
        x('Votre travail est ____ !', 'fascinant', 'O seu trabalho é fascinante!'),
        x('Elle raconte des choses ____.', 'fascinantes', 'Ela conta coisas fascinantes.'),
      ],
      explanation: {
        lead: '**Fascinant** é "fascinante". O "sc" soa "s".',
        blocks: [
          block('-ant = -ante', 'Outra troca fácil.', [
            ['import**ant**, éléph**ant**', 'importante, elefante'],
          ]),
        ],
      },
    }),
    s('visible', 'adjective', {
      definition: "qu'on peut voir",
      definitionPt: 'que se pode ver',
      translationPt: 'visível', english: 'visible', topics: ['descriptions'],
      antonym: ['invisible', 'invisível'],
      examples: [
        x('Le phare est ____ de loin.', 'visible', 'O farol é visível de longe.'),
        x('Les baleines sont ____ en août.', 'visibles', 'As baleias são visíveis em agosto.'),
        x('La différence est à peine ____.', 'visible', 'A diferença mal é visível.'),
      ],
      explanation: {
        lead: '**Visible** é "visível". O contrário só ganha **in-**.',
        blocks: [
          block('In-, im-, ir-', 'O contrário, como no português.', [
            ['**im**possible, **ir**régulier', 'impossível, irregular'],
          ]),
        ],
      },
    }),
    s('invisible', 'adjective', {
      definition: 'que les yeux ne peuvent pas distinguer',
      definitionPt: 'que os olhos não conseguem distinguir',
      translationPt: 'invisível', english: 'invisible', topics: ['descriptions'],
      antonym: ['visible', 'visível'],
      examples: [
        x("Sous l'eau, elle devient ____.", 'invisible', 'Embaixo da água, ela fica invisível.'),
        x('Un fil ____ les relie.', 'invisible', 'Um fio invisível os liga.'),
        x('Les étoiles sont ____ ce soir.', 'invisibles', 'As estrelas estão invisíveis hoje à noite.'),
      ],
      explanation: {
        lead: '**Invisible**: o "in" antes de "v" é nasal, "ẽ".',
        blocks: [
          block('Quando o "in" não é nasal', 'Antes de vogal, o "n" soa.', [
            ['**in**utile', 'inútil'],
          ]),
        ],
      },
    }),
    s('immédiat', 'adjective', {
      definition: 'qui arrive tout de suite',
      definitionPt: 'que acontece já',
      translationPt: 'imediato', english: 'immediate', topics: ['time'],
      examples: [
        x('Le départ est ____.', 'immédiat', 'A partida é imediata.'),
        x('Il me faut une réponse ____.', 'immédiate', 'Preciso de uma resposta imediata.'),
        x('Leur succès a été ____.', 'immédiat', 'O sucesso deles foi imediato.', 'pc'),
      ],
      explanation: {
        lead: '**Immédiat** é "imediato". O "t" acorda no feminino, **immédiate**.',
        blocks: [
          block('Por enquanto', 'Uma expressão útil.', [
            ["dans l'**immédiat**", 'por enquanto'],
          ]),
        ],
      },
    }),
    s('majeur', 'adjective', {
      definition: 'très important ; aussi, qui a plus de dix-huit ans',
      definitionPt: 'muito importante; também, que tem mais de dezoito anos',
      translationPt: 'principal, maior de idade', english: 'major', topics: ['descriptions', 'people'],
      antonym: ['mineur', 'menor de idade'],
      examples: [
        x("C'est un problème ____.", 'majeur', 'É um problema grande.'),
        x('Tu es ____, tu décides.', 'majeur', 'Você é maior de idade, você decide.'),
        x("La raison ____, c'est l'argent.", 'majeure', 'A razão principal é o dinheiro.'),
      ],
      explanation: {
        lead: '**Majeur** é o "major" dos problemas e a maioridade das pessoas.',
        blocks: [
          block('O dedo', 'É também o dedo do meio.', [
            ['le **majeur**', 'o dedo médio'],
          ]),
        ],
      },
    }),
    s('attentif', 'adjective', {
      definition: 'qui écoute ou regarde bien',
      definitionPt: 'que escuta ou olha bem',
      translationPt: 'atento', english: 'attentive', topics: ['descriptions'],
      examples: [
        x('Soyez ____ au moindre bruit.', 'attentifs', 'Fiquem atentos ao menor barulho.', 'i'),
        x("C'est une élève très ____.", 'attentive', 'É uma aluna muito atenta.'),
        x('Il est ____ aux autres.', 'attentif', 'Ele é atento aos outros.'),
      ],
      explanation: {
        lead: '**Attentif** é "atento", com o final **-if** de sempre.',
        blocks: [
          block('Atenção!', 'O substantivo que salva vidas.', [
            ['**attention** à la marche !', 'cuidado com o degrau!'],
          ]),
        ],
      },
    }),
    s('conseil', 'noun', {
      definition: "ce qu'on dit à quelqu'un pour l'aider à choisir",
      definitionPt: 'o que se diz a alguém para ajudar a escolher',
      translationPt: 'conselho', english: 'advice', gender: 'm', topics: ['communication'],
      examples: [
        x("J'ai besoin d'un ____.", 'conseil', 'Preciso de um conselho.'),
        x('Suis les ____ du capitaine.', 'conseils', 'Siga os conselhos do capitão.', 'i'),
        x("Un bon ____ vaut de l'or.", 'conseil', 'Um bom conselho vale ouro.'),
      ],
      explanation: {
        lead: '**Conseil** é "conselho": o "eil" soa "éi".',
        blocks: [
          block('Aconselhar', 'O verbo você já conhece.', [
            ['je te **conseille** ce film', 'eu recomendo este filme a você'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Regarde là-bas !', {
      definition: 'pour montrer une chose au loin',
      definitionPt: 'Você vê um jato de água no horizonte.',
      translationPt: 'olhe ali!', english: 'Look over there!', topics: ['communication'],
      example: { text: "____ là-bas ! C'est elle !", answer: 'Regarde', wrong: ['Regarder', 'Garde', 'Retarde'], pt: 'Olhe ali! É ela!' },
      explanation: {
        lead: '**Là-bas** é "lá longe". O "s" é mudo.',
        blocks: [
          block('Aqui, ali, lá', 'Três distâncias.', [
            ['**ici**', 'aqui'],
            ['**là**', 'aí, ali'],
            ['**là-bas**', 'lá longe'],
          ]),
        ],
      },
    }),
    p("J'en ai le souffle coupé", {
      definition: 'quand une chose est trop belle ou surprenante',
      definitionPt: 'A baleia salta a dez metros do barco.',
      translationPt: 'fiquei sem ar', english: 'It takes my breath away', topics: ['feelings'],
      example: { text: "Quel saut ! J'en ai le ____ coupé.", answer: 'souffle', wrong: ['siffle', 'soufre', 'souffrant'], pt: 'Que salto! Fiquei sem ar.' },
      explanation: {
        lead: '"Tenho o fôlego cortado disso": a beleza corta a respiração.',
        blocks: [
          block('Sem palavras', 'Outra reação.', [
            ['je suis sans **voix**', 'estou sem palavras'],
          ]),
        ],
      },
    }),
    p("C'est la première fois", {
      definition: "pour une chose qu'on n'a jamais faite",
      definitionPt: 'Você nunca viu o mar assim.',
      translationPt: 'é a primeira vez', english: "It's the first time", topics: ['time'],
      example: { text: "C'est la ____ fois que je vois une baleine.", answer: 'première', wrong: ['premier', 'dernier', 'primaire'], pt: 'É a primeira vez que eu vejo uma baleia.' },
      explanation: {
        lead: '**Fois** é "vez", e o "s" não se ouve nem no singular.',
        blocks: [
          block('Vezes', 'Contar é fácil.', [
            ['une **fois**, deux **fois**', 'uma vez, duas vezes'],
          ]),
        ],
      },
    }),
    p("Il faut s'accrocher", {
      definition: "quand c'est difficile et qu'on doit continuer",
      definitionPt: 'O barco balança muito, e a espera é longa.',
      translationPt: 'tem que aguentar firme', english: 'You have to hang in there', topics: ['communication', 'feelings'],
      example: { text: "La mer est agitée, il faut s'____.", answer: 'accrocher', wrong: ['accroche', 'approcher', 'accrochez'], pt: 'O mar está agitado, tem que aguentar firme.' },
      explanation: {
        lead: '"É preciso se pendurar": segurar no corrimão ou não desistir.',
        blocks: [
          block('Não largue', 'O contrário é soltar.', [
            ['ne **lâche** rien !', 'não desista!'],
          ]),
        ],
      },
    }),
    p('Au large', {
      definition: 'en mer, loin de la côte',
      definitionPt: 'O capitão aponta para o horizonte.',
      translationPt: 'em alto-mar', english: 'Offshore', topics: ['transport', 'nature'],
      example: { text: 'Les baleines sont au ____ ce matin.', answer: 'large', wrong: ['long', 'larges', 'mer'], pt: 'As baleias estão em alto-mar hoje de manhã.' },
      explanation: {
        lead: 'Falso amigo: **large** é "largo". Ao mar, "au large" é longe da costa.',
        blocks: [
          block('Largo e longo', 'Não troque.', [
            ['une rue **large**', 'uma rua larga'],
            ['une rue **longue**', 'uma rua comprida'],
          ]),
        ],
      },
    }),
    p("En un clin d'œil", {
      definition: 'très vite, en une seconde',
      definitionPt: 'A baleia apareceu e já sumiu.',
      translationPt: 'num piscar de olhos', english: 'In the blink of an eye', topics: ['time'],
      example: { text: "Elle a disparu en un clin d'____.", answer: 'œil', wrong: ['yeux', 'ail', 'oreille'], pt: 'Ela desapareceu num piscar de olhos.' },
      explanation: {
        lead: "**Clin d'œil** é a piscada. A imagem é a mesma do português.",
        blocks: [
          block('Piscar', 'Com intenção.', [
            ["faire un **clin** d'œil", 'piscar o olho'],
          ]),
        ],
      },
    }),
    p('Comme prévu', {
      definition: 'quand tout arrive selon le plan',
      definitionPt: 'O barco volta às cinco, do jeito que estava no papel.',
      translationPt: 'como combinado', english: 'As planned', topics: ['time'],
      example: { text: 'On rentre à cinq heures, comme ____.', answer: 'prévu', wrong: ['prévue', 'prévoir', 'prix'], pt: 'A gente volta às cinco, como combinado.' },
      explanation: {
        lead: '**Prévu** vem de **prévoir**, "prever": como estava previsto.',
        blocks: [
          block('Tem planos?', 'A mesma palavra.', [
            ['tu as quelque chose de **prévu** ?', 'você tem algum plano?'],
          ]),
        ],
      },
    }),
    p("À vue d'œil", {
      definition: 'pour estimer sans mesurer, ou quand ça change vite',
      definitionPt: 'Você calcula o tamanho da baleia sem régua.',
      translationPt: 'a olho', english: 'Just by looking', topics: ['descriptions'],
      example: { text: "À vue d'____, elle fait quinze mètres.", answer: 'œil', wrong: ['yeux', 'oreille', 'orteil'], pt: 'A olho, ela tem uns quinze metros.' },
      explanation: {
        lead: 'Serve para calcular "a olho" e para o que muda "a olhos vistos".',
        blocks: [
          block('Mais ou menos', 'Outras estimativas.', [
            ['à peu **près**', 'mais ou menos'],
            ['**environ**', 'cerca de'],
          ]),
        ],
      },
    }),
    p("J'ai le mal de mer", {
      definition: 'quand le bateau nous rend malade',
      definitionPt: 'Seu rosto está verde, e o barco nem saiu.',
      translationPt: 'estou enjoado', english: "I'm seasick", topics: ['health', 'transport'],
      example: { text: "Arrêtez le bateau, j'ai le mal de ____ !", answer: 'mer', wrong: ['mère', 'maire', 'terre'], pt: 'Pare o barco, estou enjoado!' },
      explanation: {
        lead: '**Mer** (mar), **mère** (mãe) e **maire** (prefeito): o mesmo som.',
        blocks: [
          block('Outros males', 'A estrutura se repete.', [
            ['le mal du **pays**', 'a saudade de casa'],
            ['le mal de **dos**', 'a dor nas costas'],
          ]),
        ],
      },
    }),
    p('Ça ne court pas les rues', {
      definition: 'pour une chose peu commune',
      definitionPt: 'Um amigo diz que viu uma baleia azul.',
      translationPt: 'não se vê todo dia', english: "You don't see that every day", topics: ['communication'],
      example: { text: 'Une baleine bleue, ça ne ____ pas les rues !', answer: 'court', wrong: ['cours', 'courir', 'coule'], pt: 'Uma baleia-azul, isso não se vê todo dia!' },
      explanation: {
        lead: '"Isso não corre pelas ruas": o que é raro não anda por aí.',
        blocks: [
          block('É raro', 'Sem imagem.', [
            ["c'est plutôt **rare**", 'é bem raro'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('tadoussac-croisiere', 'À bord', {
      cefr: 'B1',
      summaryPt: 'No barco: o colete grande, o enjoo e a distância certa',
      topics: ['transport', 'nature'],
      dialogue: {
        scene: "Tu montes sur un bateau d'observation avec d'autres touristes.",
        scenePt: 'Você sobe num barco de observação com outros turistas.',
        partner: { name: 'Zacharie, matelot', icon: '🚤' },
        turns: [
          { speaker: 'them', text: "Bienvenue ! Tenez, c'est obligatoire.", pt: 'Bem-vindo! Tome, é obrigatório.' },
          { speaker: 'you', text: 'Merci. Ce ____ est trop grand pour moi.', answer: 'gilet', wrong: ['gilets', 'filet', 'billet'], pt: 'Obrigado. Este colete é grande demais para mim.' },
          { speaker: 'them', text: 'Tirez sur la corde, là. Voilà !', pt: 'Puxe a corda aqui. Pronto!' },
          { speaker: 'you', text: 'Et on revient à quelle heure ?', pt: 'E a que horas a gente volta?', wrong: ['Et on revient à quel heure ?', 'Et on revient quelles heures ?', "Et on revient à qu'heures ?"] },
          { speaker: 'them', text: 'Avant midi, si les baleines sont gentilles.', pt: 'Antes do meio-dia, se as baleias forem boazinhas.' },
          { speaker: 'you', text: "D'accord. La mer est agitée, il faut s'____.", answer: 'accrocher', wrong: ['accroche', 'approcher', 'accrochez'], pt: 'Certo. O mar está agitado, tem que aguentar firme.' },
          { speaker: 'them', text: 'Ha ha ! On est encore au port, vous savez.', pt: 'Ha, ha! A gente ainda está no porto, sabia?' },
          { speaker: 'you', text: "Déjà ? Arrêtez le bateau, j'ai le mal de ____ !", answer: 'mer', wrong: ['mère', 'maire', 'terre'], pt: 'Já? Pare o barco, estou enjoado!' },
          { speaker: 'them', text: "Regardez l'horizon, ça va passer. Tiens, à droite !", pt: 'Olhe o horizonte, vai passar. Olha lá, à direita!' },
          { speaker: 'you', text: 'Un ____ nous regarde, curieux.', answer: 'phoque', wrong: ['phoques', 'photo', 'phrase'], pt: 'Uma foca nos olha, curiosa.' },
          { speaker: 'them', text: "C'est Marcel. Il veut votre sandwich.", pt: 'É o Marcel. Ele quer o seu sanduíche.' },
        ],
      },
    }),
    frenchDialogue('tadoussac-chercheuse', 'Le carnet de la chercheuse', {
      cefr: 'B1',
      summaryPt: 'No museu das baleias: vinte anos de estudo, sotaques e o maior mamífero',
      topics: ['work', 'animals'],
      dialogue: {
        scene: "Au musée, une chercheuse t'explique son travail.",
        scenePt: 'No museu, uma pesquisadora explica o trabalho dela.',
        partner: { name: 'Noémie, chercheuse', icon: '👩🏻‍🔬' },
        turns: [
          { speaker: 'them', text: "Vous écoutez quoi, là ? C'est ma baleine préférée !", pt: 'O que está ouvindo aí? É a minha baleia preferida!' },
          { speaker: 'you', text: "C'est beau ! Un son ____ monte du fond.", answer: 'mystérieux', wrong: ['mystérieuse', 'mystérieuses', 'mystère'], pt: 'Que bonito! Um som misterioso sobe do fundo.' },
          { speaker: 'them', text: 'Elle chante pour ses amis, à cent kilomètres.', pt: 'Ela canta para os amigos, a cem quilômetros.' },
          { speaker: 'you', text: "Et vous l'étudiez depuis longtemps ? L'____ a duré dix ans.", answer: 'étude', wrong: ['études', 'été', 'étage'], pt: 'E a senhora a estuda há muito tempo? O estudo durou dez anos.' },
          { speaker: 'them', text: 'Non, vingt ! Et je ne sais presque rien.', pt: 'Não, vinte! E não sei quase nada.' },
          { speaker: 'you', text: "Mon fils demande si c'est un gros poisson.", pt: 'O meu filho pergunta se é um peixe grande.', wrong: ["Mon fils demande que c'est un gros poisson.", 'Mon fils demande si est un gros poisson.', "Mon fils pergunte si c'est un gros poisson."] },
          { speaker: 'them', text: 'Ah non ! Vous, vous savez ?', pt: 'Ah, não! O senhor sabe?' },
          { speaker: 'you', text: 'Oui. La baleine est un ____, pas un poisson.', answer: 'mammifère', wrong: ['mammifères', 'matière', 'manière'], pt: 'Sei. A baleia é um mamífero, não um peixe.' },
          { speaker: 'them', text: 'Bravo ! Et elles parlent presque comme nous.', pt: 'Parabéns! E elas falam quase como a gente.' },
          { speaker: 'you', text: "C'est vrai, selon une ____, les baleines ont des accents.", answer: 'étude', wrong: ['études', 'été', 'étage'], pt: 'É verdade, segundo um estudo, as baleias têm sotaques.' },
          { speaker: 'them', text: "C'est la mienne ! Vous l'avez lue ?", pt: 'É o meu! O senhor leu?' },
          { speaker: 'you', text: 'Bien sûr ! Votre travail est ____ !', answer: 'fascinant', wrong: ['fascinante', 'fascinants', 'facile'], pt: 'Claro! O seu trabalho é fascinante!' },
        ],
      },
    }),
    frenchDialogue('tadoussac-jumelles', 'Les jumelles oubliées', {
      cefr: 'B1',
      summaryPt: 'Nas pedras, esperando: o binóculo, a paciência e a baleia que surge',
      topics: ['nature', 'feelings'],
      dialogue: {
        scene: "Assis sur les rochers, tu attends à côté d'une vieille dame.",
        scenePt: 'Sentado nas pedras, você espera ao lado de uma senhora.',
        partner: { name: 'Simone, habituée des rochers', icon: '🧓🏻' },
        turns: [
          { speaker: 'them', text: 'Vous attendez depuis longtemps ?', pt: 'Está esperando há muito tempo?' },
          { speaker: 'you', text: 'Trois heures. Il faut de la ____ pour voir une baleine.', answer: 'patience', wrong: ['patiences', 'patin', 'pain'], pt: 'Três horas. É preciso paciência para ver uma baleia.' },
          { speaker: 'them', text: "Et de bons yeux ! Vous n'avez rien pour voir de loin ?", pt: 'E bons olhos! Não tem nada para ver de longe?' },
          { speaker: 'you', text: "Non. J'ai oublié mes ____ au chalet.", answer: 'jumelles', wrong: ['jus', 'juge', 'justice'], pt: 'Não. Esqueci o meu binóculo no chalé.' },
          { speaker: 'them', text: 'Prenez les miennes. Elles ont quarante ans.', pt: 'Pegue o meu. Tem quarenta anos.' },
          { speaker: 'you', text: 'Merci ! Avec ces ____, je vois tout.', answer: 'jumelles', wrong: ['jus', 'juge', 'justice'], pt: 'Obrigado! Com este binóculo, eu vejo tudo.' },
          { speaker: 'them', text: "Et là, à gauche, qu'est-ce que c'est ?", pt: 'E ali, à esquerda, o que é?' },
          { speaker: 'you', text: "J'____ une ombre sous l'eau.", answer: 'aperçois', wrong: ['apercevez', 'apercevions', 'aperçoivent'], pt: 'Eu avisto uma sombra embaixo da água.' },
          { speaker: 'them', text: 'Ne parlez plus. Attendez... attendez...', pt: 'Não fale mais. Espere... espere...' },
          { speaker: 'you', text: 'Oh ! Une baleine ____ devant nous !', answer: 'surgit', wrong: ['surgissent', 'surgi', 'surgir'], pt: 'Ah! Uma baleia surge na nossa frente!' },
          { speaker: 'them', text: 'Quarante ans que je viens, et je pleure encore.', pt: 'Faz quarenta anos que venho, e ainda choro.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "La docteure Bérangère t'emmène écouter les baleines, tôt le matin.",
      scenePt: 'A doutora Bérangère leva você para ouvir as baleias, de manhã cedo.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Montez, et pas un mot. Elles ont l'oreille fine.", pt: 'Suba, e nem uma palavra. Elas têm o ouvido apurado.' },
        { speaker: 'you', text: "D'accord. C'est la ____ fois que je vois une baleine.", answer: 'première', wrong: ['premier', 'dernier', 'primaire'], pt: 'Certo. É a primeira vez que eu vejo uma baleia.' },
        { speaker: 'them', text: 'Alors, ouvrez les yeux. Là, derrière la vague !', pt: 'Então abra os olhos. Ali, atrás da onda!' },
        { speaker: 'you', text: 'Où ? À cette ____, on ne voit rien.', answer: 'distance', wrong: ['distances', 'dimanche', 'diamant'], pt: 'Onde? A esta distância, não se vê nada.' },
        { speaker: 'them', text: 'Prenez ça. Et maintenant ?', pt: 'Tome isto. E agora?' },
        { speaker: 'you', text: "Je la vois ! Sa ____ frappe l'eau.", answer: 'queue', wrong: ['queues', 'qualité', 'quai'], pt: 'Estou vendo! A cauda dela bate na água.' },
        { speaker: 'them', text: "C'est Mathilde. Elle dit bonjour. Écoutez.", pt: 'É a Mathilde. Está dando bom dia. Escute.' },
        { speaker: 'you', text: 'On entend le ____ de la baleine.', answer: 'souffle', wrong: ['souffles', 'soufre', 'souffrance'], pt: 'Ouve-se o sopro da baleia.' },
        { speaker: 'them', text: 'Oui, trois fois, et après elle descend.', pt: 'É, três vezes, e depois ela desce.' },
        { speaker: 'you', text: 'Regardez ! Elle a plongé ____.', answer: 'aussitôt', wrong: ['rarement', 'autrefois', 'également'], pt: 'Olhe! Ela mergulhou na mesma hora.' },
        { speaker: 'them', text: 'Vingt minutes sans respirer. Et vous, combien ?', pt: 'Vinte minutos sem respirar. E o senhor, quanto?' },
        { speaker: 'you', text: 'Moi, vingt secondes. Elle a une mémoire ____.', answer: 'impressionnante', wrong: ['impressionnant', 'impressionnants', 'important'], pt: 'Eu, vinte segundos. Ela tem uma memória impressionante.' },
        { speaker: 'them', text: 'Oui, elle reconnaît tous les bateaux. Et sa taille ?', pt: 'É, ela reconhece todos os barcos. E o tamanho dela?' },
        { speaker: 'you', text: "À vue d'____, elle fait quinze mètres.", answer: 'œil', wrong: ['yeux', 'oreille', 'orteil'], pt: 'A olho, ela tem uns quinze metros.' },
        { speaker: 'them', text: "Dix-huit ! Mais c'est bien pour un débutant.", pt: 'Dezoito! Mas está bom para um iniciante.' },
        { speaker: 'you', text: 'Et le petit, là ? Une ____ passe sous le bateau.', answer: 'silhouette', wrong: ['silhouettes', 'silence', 'sieste'], pt: 'E o pequeno, ali? Um vulto passa embaixo do barco.' },
        { speaker: 'them', text: "Son bébé... Elle nous le présente. C'est très rare.", pt: 'O filhote dela... Ela está nos apresentando. É muito raro.' },
      ],
    },
    {
      scene: "La docteure Bérangère a besoin d'un assistant pour prendre des notes.",
      scenePt: 'A doutora Bérangère precisa de um assistente para fazer anotações.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Vous savez écrire vite ? Mon assistant est malade.', pt: 'Sabe escrever rápido? O meu assistente está doente.' },
        { speaker: 'you', text: 'Oui ! Je note quoi ?', pt: 'Sei! Anoto o quê?', wrong: ['Oui ! Je note que ?', 'Oui ! Je noter quoi ?', 'Oui ! Quoi que je note ?'] },
        { speaker: 'them', text: "Tout. L'heure, le vent, la couleur de l'eau.", pt: 'Tudo. A hora, o vento, a cor da água.' },
        { speaker: 'you', text: 'Je comprends. Chaque ____ compte.', answer: 'détail', wrong: ['détails', 'bétail', 'détroit'], pt: 'Entendi. Cada detalhe conta.' },
        { speaker: 'them', text: 'Exactement. Combien de sortes viennent dans ce fleuve ?', pt: 'Exatamente. Quantos tipos vêm a este rio?' },
        { speaker: 'you', text: 'Treize ____ de baleines viennent ici.', answer: 'espèces', wrong: ['espèce', 'espaces', 'essences'], pt: 'Treze espécies de baleias vêm aqui.' },
        { speaker: 'them', text: 'Vous avez lu le panneau, avouez ! Et celle-ci, sa longueur ?', pt: 'O senhor leu a placa, confesse! E esta aqui, o comprimento?' },
        { speaker: 'you', text: 'Cette baleine ____ vingt mètres.', answer: 'mesure', wrong: ['mesurent', 'mesurer', 'mesurons'], pt: 'Esta baleia mede vinte metros.' },
        { speaker: 'them', text: 'Écrivez-le. Et pourquoi elle saute, à votre avis ?', pt: 'Escreva. E por que ela salta, na sua opinião?' },
        { speaker: 'you', text: 'Je ne sais pas. Certains ____ restent un mystère.', answer: 'comportements', wrong: ['comportement', 'comptes', 'continents'], pt: 'Não sei. Alguns comportamentos continuam sendo um mistério.' },
        { speaker: 'them', text: 'Bonne réponse de scientifique !', pt: 'Boa resposta de cientista!' },
        { speaker: 'you', text: 'Docteure, il manque une ____ dans le tableau.', answer: 'donnée', wrong: ['données', 'douane', 'douanier'], pt: 'Doutora, falta um dado na tabela.' },
        { speaker: 'them', text: 'Aïe, la température ! Vite, le thermomètre.', pt: 'Ai, a temperatura! Rápido, o termômetro.' },
        { speaker: 'you', text: "C'est bon. On a ____ la température de l'eau.", answer: 'mesuré', wrong: ['mesurons', 'mesurez', 'mesurions'], pt: 'Pronto. A gente mediu a temperatura da água.' },
        { speaker: 'them', text: 'Parfait. Il est tard. Le capitaine veut rentrer.', pt: 'Perfeito. Está tarde. O capitão quer voltar.' },
        { speaker: 'you', text: 'On rentre à cinq heures, comme ____.', answer: 'prévu', wrong: ['prévue', 'prévoir', 'prix'], pt: 'A gente volta às cinco, como combinado.' },
        { speaker: 'them', text: 'Vous revenez demain ? Vous êtes engagé.', pt: 'O senhor volta amanhã? Está contratado.' },
        { speaker: 'you', text: 'Avec plaisir ! Suis ton ____. Et le vôtre est bon.', answer: 'instinct', wrong: ['instincts', 'instant', 'injustice'], pt: 'Com prazer! Siga o seu instinto. E o da senhora é bom.' },
        { speaker: 'them', text: "Il me dit surtout que j'ai faim. À table !", pt: 'Ele me diz principalmente que estou com fome. À mesa!' },
      ],
    },
    {
      scene: "Un touriste s'approche trop des baleines, et la docteure Bérangère se fâche.",
      scenePt: 'Um turista chega perto demais das baleias, e a doutora Bérangère fica brava.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Regardez ce bateau ! Il est fou, celui-là !', pt: 'Olhe aquele barco! Aquele ali é louco!' },
        { speaker: 'you', text: 'Hé, vous ! Gardez une ____ de deux cents mètres.', answer: 'distance', wrong: ['distances', 'dimanche', 'diamant'], pt: 'Ei, você! Mantenha uma distância de duzentos metros.' },
        { speaker: 'them', text: 'Il ne vous entend pas. Que fait la mère ?', pt: 'Ele não está ouvindo. O que a mãe faz?' },
        { speaker: 'you', text: "Elle s'éloigne. La mer a changé ____.", answer: 'brusquement', wrong: ['rarement', 'également', 'à peine'], pt: 'Ela está se afastando. O mar mudou de repente.' },
        { speaker: 'them', text: "Je n'aime pas ça. Appelez le port, tout de suite.", pt: 'Não gosto disso. Ligue para o porto, já.' },
        { speaker: 'you', text: 'Allô ? Il me faut une réponse ____.', answer: 'immédiate', wrong: ['immédiat', 'immédiats', 'immensité'], pt: 'Alô? Preciso de uma resposta imediata.' },
        { speaker: 'them', text: 'Dites-leur pourquoi !', pt: 'Diga a eles por quê!' },
        { speaker: 'you', text: 'La ____ des baleines est une priorité.', answer: 'protection', wrong: ['protections', 'prononciation', 'pression'], pt: 'A proteção das baleias é uma prioridade.' },
        { speaker: 'them', text: 'Bien parlé. Ils arrivent ?', pt: 'Falou bem. Eles estão vindo?' },
        { speaker: 'you', text: 'Oui. Oh non ! Une ____ a respiré à côté du bateau.', answer: 'baleine', wrong: ['baleines', 'ballon', 'baie'], pt: 'Estão. Ah, não! Uma baleia respirou ao lado do barco.' },
        { speaker: 'them', text: "Elle est curieuse. Elle n'a pas peur, cette fois.", pt: 'Ela é curiosa. Não está com medo, desta vez.' },
        { speaker: 'you', text: "Et l'homme, il fait quoi ? On ne voit ____ rien.", answer: 'quasiment', wrong: ['brusquement', 'récemment', 'ensuite'], pt: 'E o homem, o que faz? Não se vê praticamente nada.' },
        { speaker: 'them', text: 'Il a arrêté son moteur. Il a compris, je crois.', pt: 'Ele desligou o motor. Entendeu, eu acho.' },
        { speaker: 'you', text: 'Ouf ! Laissez-moi ____ deux minutes.', answer: 'souffler', wrong: ['soufflent', 'souffle', 'soufflons'], pt: 'Ufa! Me deixe descansar dois minutos.' },
        { speaker: 'them', text: "Vous l'avez bien mérité. Je vous dois un merci.", pt: 'O senhor mereceu. Eu lhe devo um obrigada.' },
        { speaker: 'you', text: "Alors, j'ai besoin d'un ____.", answer: 'conseil', wrong: ['conseils', 'cousin', 'congé'], pt: 'Então, preciso de um conselho.' },
        { speaker: 'them', text: 'Un seul : regardez longtemps, parlez peu. Et revenez.', pt: 'Um só: olhe muito, fale pouco. E volte.' },
      ],
    },
  ],
}
