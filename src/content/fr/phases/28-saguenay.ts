import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 28: Saguenay. The fjord: kayaks, cliffs, forest animals, silence and echo.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:04'].boss

export const phase28: Phase = {
  id: 'fr:b1:04',
  number: 28,
  cefr: 'B1',
  city: 'Saguenay',
  region: 'Canadá',
  arrival: 'As paredes do fiorde caem retas na água preta. Você grita "bonjour", e alguém responde. Era você mesmo.',
  senses: [
    s('ramer', 'verb', {
      definition: 'faire avancer une barque avec les bras',
      definitionPt: 'fazer um barco avançar com os braços',
      translationPt: 'remar', english: 'to row', topics: ['sports', 'actions'],
      examples: [
        x('On ____ depuis deux heures.', 'rame', 'A gente está remando há duas horas.'),
        x('Il faut ____ ensemble !', 'ramer', 'É preciso remar juntos!', 'inf'),
        x('Tu ____ dans le mauvais sens.', 'ramais', 'Você estava remando no sentido errado.', 'im'),
      ],
      explanation: {
        lead: '**Ramer** é "remar". Na gíria, é também ralar, penar para conseguir algo.',
        blocks: [
          block('Na gíria', 'Quem sofre para fazer algo "rema".', [
            ['je **rame** en maths', 'estou penando em matemática'],
          ]),
        ],
      },
    }),
    s('camper', 'verb', {
      definition: 'dormir dehors dans une petite maison de tissu',
      definitionPt: 'dormir ao ar livre numa casinha de tecido',
      translationPt: 'acampar', english: 'to camp', topics: ['hobbies', 'nature'],
      examples: [
        x("On ____ au bord de l'eau.", 'campe', 'A gente acampa na beira da água.'),
        x('Interdit de ____ ici.', 'camper', 'Proibido acampar aqui.', 'inf'),
        x('Nous ____ près de la falaise.', 'camperons', 'Vamos acampar perto da falésia.', 'f'),
      ],
      explanation: {
        lead: '**Camper** é "acampar": o francês não usa o "a" inicial.',
        blocks: [
          block('Ir acampar', 'O jeito mais falado usa a palavra inglesa.', [
            ['faire du **camping**', 'acampar'],
          ]),
        ],
      },
    }),
    s('explorer', 'verb', {
      definition: 'visiter un lieu inconnu avec curiosité',
      definitionPt: 'visitar um lugar desconhecido com curiosidade',
      translationPt: 'explorar', english: 'to explore', topics: ['actions', 'places'],
      examples: [
        x('Nous ____ le fjord en kayak.', 'explorons', 'Nós exploramos o fiorde de caiaque.'),
        x("Personne n'a ____ cette grotte.", 'exploré', 'Ninguém explorou esta caverna.', 'pc'),
        x("J'ai envie d'____ la forêt.", 'explorer', 'Estou com vontade de explorar a floresta.', 'inf'),
      ],
      explanation: {
        lead: '**Explorer** é descobrir lugares. Explorar gente é **exploiter**.',
        blocks: [
          block('Explorar: dois verbos', 'Aventura ou injustiça.', [
            ['**explorer** une île', 'explorar uma ilha'],
            ['**exploiter** les ouvriers', 'explorar os operários'],
          ]),
        ],
      },
    }),
    s('atteindre', 'verb', {
      definition: 'arriver à un point difficile',
      definitionPt: 'chegar a um ponto difícil',
      translationPt: 'alcançar, atingir', english: 'to reach', topics: ['actions'],
      examples: [
        x('On ____ le sommet à midi.', 'atteint', 'A gente alcança o cume ao meio-dia.'),
        x('Elle a ____ son but.', 'atteint', 'Ela atingiu o seu objetivo.', 'pc'),
        x("Je n'arrive pas à ____ la branche.", 'atteindre', 'Não consigo alcançar o galho.', 'inf'),
      ],
      explanation: {
        lead: '**Atteindre** segue **peindre**: nous atteignons, com "nh".',
        blocks: [
          block('Fora do alcance', 'A expressão usa outra palavra.', [
            ['hors de **portée**', 'fora de alcance'],
          ]),
        ],
      },
    }),
    s('contempler', 'verb', {
      definition: 'regarder longtemps avec admiration',
      definitionPt: 'olhar por muito tempo com admiração',
      translationPt: 'contemplar', english: 'to gaze at', topics: ['actions'],
      synonyms: { regarder: 'olhar' },
      examples: [
        x('Il ____ le coucher de soleil.', 'contemple', 'Ele contempla o pôr do sol.'),
        x('Je pourrais ____ ce fjord pendant des heures.', 'contempler', 'Eu poderia contemplar este fiorde por horas.', 'inf'),
        x('Nous avons ____ les étoiles.', 'contemplé', 'Contemplamos as estrelas.', 'pc'),
      ],
      explanation: {
        lead: '**Contempler** é olhar sem pressa. O "em" soa nasal, "ã".',
        blocks: [
          block('Do rápido ao demorado', 'Três jeitos de olhar.', [
            ['**voir**', 'ver'],
            ['**regarder**', 'olhar'],
            ['**contempler**', 'contemplar'],
          ]),
        ],
      },
    }),
    s('creuser', 'verb', {
      definition: 'faire un trou dans la terre',
      definitionPt: 'fazer um buraco na terra',
      translationPt: 'cavar, escavar', english: 'to dig', topics: ['actions', 'nature'],
      examples: [
        x('Le chien ____ dans le jardin.', 'creuse', 'O cachorro cava no jardim.'),
        x('La glace a ____ cette vallée.', 'creusé', 'O gelo escavou este vale.', 'pc'),
        x('Aide-moi à ____ un trou.', 'creuser', 'Me ajude a cavar um buraco.', 'inf'),
      ],
      explanation: {
        lead: '**Creuser** vem de **creux**, "oco". Também é estudar um assunto a fundo.',
        blocks: [
          block('Isso dá fome', 'O estômago também é cavado.', [
            ['la marche, ça **creuse** !', 'caminhar dá fome!'],
          ]),
        ],
      },
    }),
    s("s'éloigner", 'verb', {
      definition: "aller plus loin d'un lieu",
      definitionPt: 'ir para mais longe de um lugar',
      translationPt: 'se afastar', english: 'to move away', topics: ['actions'],
      antonym: ["s'approcher", 'se aproximar'],
      examples: [
        x('Ne vous ____ pas du groupe.', 'éloignez', 'Não se afastem do grupo.', 'i'),
        x("Le canot s'____ de la rive.", 'éloigne', 'A canoa se afasta da margem.'),
        x("L'ours s'est ____ tout seul.", 'éloigné', 'O urso se afastou sozinho.', 'pc'),
      ],
      explanation: {
        lead: 'Dentro de **s\'éloigner** está **loin**, "longe": ir para longe.',
        blocks: [
          block('Perto e longe', 'O par inteiro.', [
            ["je m'**approche**", 'eu me aproximo'],
            ["je m'**éloigne**", 'eu me afasto'],
          ]),
        ],
      },
    }),
    s('résonner', 'verb', {
      definition: 'faire un bruit qui dure, comme dans une église vide',
      definitionPt: 'fazer um barulho que dura, como numa igreja vazia',
      translationPt: 'ressoar, ecoar', english: 'to resonate', topics: ['actions'],
      examples: [
        x('Ma voix ____ entre les montagnes.', 'résonne', 'A minha voz ecoa entre as montanhas.'),
        x('Les pas ____ dans la grotte.', 'résonnaient', 'Os passos ecoavam na caverna.', 'im'),
        x('On entend ____ les cloches.', 'résonner', 'Ouve-se os sinos ressoarem.', 'inf'),
      ],
      explanation: {
        lead: '**Résonner** (ecoar) soa igual a **raisonner** (raciocinar).',
        blocks: [
          block('Mesmo som', 'Só a escrita separa.', [
            ['la voix **résonne**', 'a voz ecoa'],
            ['il **raisonne** bien', 'ele raciocina bem'],
          ]),
        ],
      },
    }),
    s("s'abriter", 'verb', {
      definition: 'se protéger de la pluie ou du vent',
      definitionPt: 'se proteger da chuva ou do vento',
      translationPt: 'se abrigar', english: 'to take shelter', topics: ['actions', 'nature'],
      examples: [
        x("On s'____ sous un rocher.", 'abrite', 'A gente se abriga embaixo de um rochedo.'),
        x("Où est-ce qu'on peut s'____ ?", 'abriter', 'Onde a gente pode se abrigar?', 'inf'),
        x('____-vous, il va pleuvoir !', 'Abritez', 'Abriguem-se, vai chover!', 'i'),
      ],
      explanation: {
        lead: '**S\'abriter** é "se abrigar". O substantivo é **un abri**.',
        blocks: [
          block('Embaixo de quê?', 'Com "de", contra algo.', [
            ["s'**abriter** du vent", 'abrigar-se do vento'],
          ]),
        ],
      },
    }),
    s("s'enfoncer", 'verb', {
      definition: "aller vers le fond ou vers l'intérieur",
      definitionPt: 'ir para o fundo ou para dentro',
      translationPt: 'afundar, embrenhar-se', english: 'to sink, to go deeper', topics: ['actions'],
      examples: [
        x("Mes bottes s'____ dans la boue.", 'enfoncent', 'As minhas botas afundam na lama.'),
        x("Le sentier s'____ dans la forêt.", 'enfonce', 'A trilha se embrenha na floresta.'),
        x("Il s'est ____ jusqu'aux genoux.", 'enfoncé', 'Ele afundou até os joelhos.', 'pc'),
      ],
      explanation: {
        lead: "**S'enfoncer** é ir entrando: na lama, na mata, nos problemas.",
        blocks: [
          block('Pregar um prego', 'Sem o "se".', [
            ['**enfoncer** un clou', 'enfiar um prego'],
          ]),
        ],
      },
    }),
    s('se perdre', 'verb', {
      definition: "ne plus savoir où l'on est",
      definitionPt: 'não saber mais onde se está',
      translationPt: 'se perder', english: 'to get lost', topics: ['places'],
      examples: [
        x("On s'est ____ dans la forêt.", 'perdus', 'A gente se perdeu na floresta.', 'pc'),
        x('Avec cette carte, tu ne te ____ pas.', 'perdras', 'Com este mapa, você não vai se perder.', 'f'),
        x("J'ai peur de me ____.", 'perdre', 'Tenho medo de me perder.', 'inf'),
      ],
      explanation: {
        lead: '**Se perdre** é perder a si mesmo. Muda como **perdre**.',
        blocks: [
          block('Estou perdido', 'A frase do turista.', [
            ['je suis **perdu**', 'estou perdido'],
          ]),
        ],
      },
    }),
    s('dominer', 'verb', {
      definition: 'être plus haut ou plus fort que les autres',
      definitionPt: 'ser mais alto ou mais forte que os outros',
      translationPt: 'dominar', english: 'to dominate', topics: ['actions'],
      examples: [
        x('La statue ____ le fjord.', 'domine', 'A estátua domina o fiorde.'),
        x('Notre équipe a ____ le match.', 'dominé', 'O nosso time dominou o jogo.', 'pc'),
        x('Il faut ____ sa peur.', 'dominer', 'É preciso dominar o medo.', 'inf'),
      ],
      explanation: {
        lead: '**Dominer** é "dominar". Uma casa que "domina" o vale tem vista para ele.',
        blocks: [
          block('Dominar um idioma', 'Aí o verbo é outro.', [
            ['**maîtriser** le français', 'dominar o francês'],
          ]),
        ],
      },
    }),
    s('éclairer', 'verb', {
      definition: 'donner de la lumière',
      definitionPt: 'dar luz',
      translationPt: 'iluminar', english: 'to light up', topics: ['actions', 'home'],
      examples: [
        x('La lune ____ le lac.', 'éclaire', 'A lua ilumina o lago.'),
        x("Cette lampe n'____ pas beaucoup.", 'éclaire', 'Esta lanterna não ilumina muito.'),
        x("Tu peux m'____ ?", 'éclairer', 'Você pode iluminar para mim?', 'inf'),
      ],
      explanation: {
        lead: '**Éclairer** vem de **clair**, "claro". Acender é **allumer**.',
        blocks: [
          block('Acender e iluminar', 'Um depois do outro.', [
            ["j'**allume** la lampe", 'eu acendo a luminária'],
            ['la lampe **éclaire**', 'a luminária ilumina'],
          ]),
        ],
      },
    }),
    s('profondément', 'adverb', {
      definition: "jusqu'au fond",
      definitionPt: 'até o fundo',
      translationPt: 'profundamente', english: 'deeply', topics: ['descriptions'],
      examples: [
        x('Respire ____.', 'profondément', 'Respire profundamente.', 'i', { wrong: ['rarement', 'sincèrement', 'également'] }),
        x("L'ours dort ____.", 'profondément', 'O urso dorme profundamente.', 'p', { wrong: ['sincèrement', 'rapidement', 'directement'] }),
        x('Je suis ____ touché.', 'profondément', 'Estou profundamente comovido.', 'p', { wrong: ['rapidement', 'lentement', 'ensemble'] }),
      ],
      explanation: {
        lead: '**Profond** ganha um "é" no advérbio: **profondément**.',
        blocks: [
          block('-ément', 'Outros com esse acento.', [
            ['**énormément**', 'enormemente'],
            ['**forcément**', 'necessariamente'],
          ]),
        ],
      },
    }),
    s('tranquillement', 'adverb', {
      definition: 'avec calme, sans se presser',
      definitionPt: 'com calma, sem pressa',
      translationPt: 'tranquilamente', english: 'calmly', topics: ['descriptions', 'feelings'],
      synonyms: { calmement: 'calmamente' },
      examples: [
        x('Le castor nage ____.', 'tranquillement', 'O castor nada tranquilamente.', 'p', { wrong: ['récemment', 'autrefois', 'sincèrement'] }),
        x("On marche ____ le long de l'eau.", 'tranquillement', 'A gente anda tranquilamente ao longo da água.', 'p', { wrong: ['sincèrement', 'récemment', 'à peine'] }),
        x('Mange ____, on a le temps.', 'tranquillement', 'Coma com calma, a gente tem tempo.', 'i', { wrong: ['récemment', 'autrefois', 'également'] }),
      ],
      explanation: {
        lead: 'Em **tranquille**, o "ille" soa "il", e não "iy". É exceção, como **ville** e **mille**.',
        blocks: [
          block('Três exceções', 'Todas com som de "l".', [
            ['une **ville**, **mille**, **tranquille**', 'uma cidade, mil, tranquilo'],
          ]),
        ],
      },
    }),
    s('au-dessous', 'adverb', {
      definition: "plus bas qu'une chose",
      definitionPt: 'mais baixo que uma coisa',
      translationPt: 'abaixo, embaixo', english: 'below', topics: ['places'],
      antonym: ['au-dessus', 'acima'],
      examples: [
        x('Il fait dix degrés ____ de zéro.', 'au-dessous', 'Está dez graus abaixo de zero.', 'p', { wrong: ['ailleurs', 'autour', 'au milieu'] }),
        x('Nous sommes ici, et le lac est ____.', 'au-dessous', 'Nós estamos aqui, e o lago fica embaixo.', 'p', { wrong: ['avant', 'ensuite', 'parfois'] }),
        x("L'eau est claire, et on voit les poissons ____.", 'au-dessous', 'A água é clara, e dá para ver os peixes embaixo.', 'p', { wrong: ['avant', 'ensuite', 'parfois'] }),
      ],
      explanation: {
        lead: '**Au-dessous** é "abaixo de" algo; **dessous** sozinho é "embaixo".',
        blocks: [
          block('Temperatura', 'Abaixo e acima de zero.', [
            ['**au-dessous** de zéro', 'abaixo de zero'],
            ['**au-dessus** de zéro', 'acima de zero'],
          ]),
        ],
      },
    }),
    s('kayak', 'noun', {
      definition: 'petit bateau étroit pour une ou deux personnes',
      definitionPt: 'barco pequeno e estreito para uma ou duas pessoas',
      translationPt: 'caiaque', english: 'kayak', gender: 'm', topics: ['sports', 'transport'],
      examples: [
        x("Mon ____ prend l'eau !", 'kayak', 'O meu caiaque está fazendo água!'),
        x('On loue des ____ à la journée.', 'kayaks', 'Alugamos caiaques por dia.'),
        x('Le ____ est rouge, comme ça on te voit.', 'kayak', 'O caiaque é vermelho, assim a gente vê você.'),
      ],
      explanation: {
        lead: '**Kayak** é uma palavra inuíte, do povo do norte do Canadá.',
        blocks: [
          block('Praticar', 'Com "faire du".', [
            ['faire du **kayak**', 'andar de caiaque'],
          ]),
        ],
      },
    }),
    s('rame', 'noun', {
      definition: 'long morceau de bois pour faire avancer une barque',
      definitionPt: 'pedaço comprido de madeira para fazer um barco avançar',
      translationPt: 'remo', english: 'oar', gender: 'f', topics: ['sports', 'transport'],
      examples: [
        x("J'ai laissé tomber une ____ !", 'rame', 'Deixei cair um remo!', 'pc'),
        x("Prends les ____, c'est ton tour.", 'rames', 'Pegue os remos, é a sua vez.', 'i'),
        x('Avec une seule ____, on tourne en rond.', 'rame', 'Com um remo só, a gente anda em círculos.'),
      ],
      explanation: {
        lead: '**Rame** é "remo", mas feminino. É também a composição do metrô.',
        blocks: [
          block('No metrô', 'O mesmo nome.', [
            ['une **rame** de métro', 'um trem de metrô'],
          ]),
        ],
      },
    }),
    s('falaise', 'noun', {
      definition: "haut mur de pierre au bord de l'eau",
      definitionPt: 'muro alto de pedra na beira da água',
      translationPt: 'falésia, penhasco', english: 'cliff', gender: 'f', topics: ['nature'],
      examples: [
        x("La ____ tombe droit dans l'eau.", 'falaise', 'A falésia cai reta na água.'),
        x('Les ____ font trois cents mètres.', 'falaises', 'As falésias têm trezentos metros.'),
        x("N'approche pas de la ____ !", 'falaise', 'Não chegue perto da falésia!', 'i'),
      ],
      explanation: {
        lead: '**Falaise** é "falésia". O "ai" soa "é" e o "s", "z".',
        blocks: [
          block('Outras alturas', 'Do monte à montanha.', [
            ['une **colline**', 'uma colina'],
            ['une **falaise**', 'uma falésia'],
          ]),
        ],
      },
    }),
    s('rocher', 'noun', {
      definition: 'très grande pierre',
      definitionPt: 'pedra muito grande',
      translationPt: 'rochedo, rocha', english: 'rock', gender: 'm', topics: ['nature'],
      examples: [
        x('Assieds-toi sur ce ____.', 'rocher', 'Sente-se nesta rocha.', 'i'),
        x('Le ____ est couvert de glace.', 'rocher', 'O rochedo está coberto de gelo.'),
        x('Des phoques dorment sur les ____.', 'rochers', 'Focas dormem nos rochedos.'),
      ],
      explanation: {
        lead: '**Rocher** é um rochedo que se vê e se escala. A matéria é **la roche**.',
        blocks: [
          block('Doce de chocolate', 'Um bombom com cara de pedra.', [
            ['un **rocher** au chocolat', 'um bombom tipo rochedo'],
          ]),
        ],
      },
    }),
    s('écho', 'noun', {
      definition: 'son qui revient après avoir touché une montagne',
      definitionPt: 'som que volta depois de bater numa montanha',
      translationPt: 'eco', english: 'echo', gender: 'm', topics: ['nature'],
      examples: [
        x("Écoute l'____ !", 'écho', 'Escute o eco!', 'i'),
        x("L'____ répète tout deux fois.", 'écho', 'O eco repete tudo duas vezes.'),
        x('On a crié, et les ____ ont répondu.', 'échos', 'A gente gritou, e os ecos responderam.', 'pc'),
      ],
      explanation: {
        lead: '**Écho** se diz "ekô": o "ch" soa "k", como em palavras gregas.',
        blocks: [
          block('"Ch" com som de "k"', 'São poucas.', [
            ['un **ch**œur, un or**ch**estre', 'um coro, uma orquestra'],
          ]),
        ],
      },
    }),
    s('sapin', 'noun', {
      definition: "arbre de montagne, toujours vert, qu'on décore à Noël",
      definitionPt: 'árvore de montanha, sempre verde, que se enfeita no Natal',
      translationPt: 'pinheiro, abeto', english: 'fir tree', gender: 'm', topics: ['nature'],
      examples: [
        x('La forêt de ____ sent bon.', 'sapins', 'A floresta de pinheiros cheira bem.'),
        x('Un ____ est tombé sur le sentier.', 'sapin', 'Um pinheiro caiu na trilha.', 'pc'),
        x('Le ____ de Noël est déjà prêt.', 'sapin', 'A árvore de Natal já está pronta.'),
      ],
      explanation: {
        lead: '**Sapin** não tem nada a ver com "sapinho"! O final é o nasal "ẽ".',
        blocks: [
          block('Não é sapo', 'Compare.', [
            ['un **sapin**', 'um pinheiro'],
            ['un **crapaud**', 'um sapo'],
          ]),
        ],
      },
    }),
    s('écureuil', 'noun', {
      definition: 'petit animal roux à longue queue qui mange des noix',
      definitionPt: 'animal pequeno e ruivo de rabo comprido que come nozes',
      translationPt: 'esquilo', english: 'squirrel', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ a volé mon sandwich.', 'écureuil', 'Um esquilo roubou o meu sanduíche.', 'pc'),
        x("L'____ cache ses noix.", 'écureuil', 'O esquilo esconde as nozes.'),
        x("Les ____ n'ont pas peur de nous.", 'écureuils', 'Os esquilos não têm medo da gente.'),
      ],
      explanation: {
        lead: '**Écureuil** é famoso por ser difícil: "e-ku-róy". Vá sem medo.',
        blocks: [
          block('O som "óy"', 'Escrito -euil ou -ueil.', [
            ["un faut**euil**, l'acc**ueil**", 'uma poltrona, a recepção'],
          ]),
        ],
      },
    }),
    s('ours', 'noun', {
      definition: "grand animal de la forêt qui dort tout l'hiver",
      definitionPt: 'animal grande da floresta que dorme o inverno inteiro',
      translationPt: 'urso', english: 'bear', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ a mangé notre miel.', 'ours', 'Um urso comeu o nosso mel.', 'pc'),
        x('Les ____ dorment en hiver.', 'ours', 'Os ursos dormem no inverno.'),
        x('Si tu vois un ____, ne cours pas.', 'ours', 'Se você vir um urso, não corra.', 'i'),
      ],
      explanation: {
        lead: '**Ours** tem o "s" sonoro: "urs", no singular e no plural.',
        blocks: [
          block('Ursinho', 'O brinquedo.', [
            ['un **ours** en peluche', 'um urso de pelúcia'],
          ]),
        ],
      },
    }),
    s('loup', 'noun', {
      definition: 'animal sauvage qui ressemble à un grand chien',
      definitionPt: 'animal selvagem que parece um cachorro grande',
      translationPt: 'lobo', english: 'wolf', gender: 'm', topics: ['animals'],
      examples: [
        x('On entend un ____ au loin.', 'loup', 'Ouve-se um lobo ao longe.'),
        x('Les ____ vivent en famille.', 'loups', 'Os lobos vivem em família.'),
        x('Le ____ du conte avait très faim.', 'loup', 'O lobo do conto estava com muita fome.', 'im'),
      ],
      explanation: {
        lead: '**Loup**: o "p" é mudo, "lu". Feminino: **louve**.',
        blocks: [
          block('Fome de lobo', 'Igual ao português.', [
            ["j'ai une faim de **loup**", 'estou com uma fome de lobo', 'ʒe yn fɛ̃ də lu'],
          ]),
        ],
      },
    }),
    s('renard', 'noun', {
      definition: 'animal roux et malin avec une belle queue',
      definitionPt: 'animal ruivo e esperto com um rabo bonito',
      translationPt: 'raposa', english: 'fox', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ traverse la route la nuit.', 'renard', 'A raposa atravessa a estrada à noite.'),
        x('Un petit ____ nous regarde.', 'renard', 'Uma raposinha nos olha.'),
        x('Les ____ viennent près des maisons.', 'renards', 'As raposas vêm perto das casas.'),
      ],
      explanation: {
        lead: '**Renard** é masculino, mas em português é "a raposa".',
        blocks: [
          block('O Pequeno Príncipe', 'Personagem famoso.', [
            ['le **renard** et le petit prince', 'a raposa e o pequeno príncipe'],
          ]),
        ],
      },
    }),
    s('cerf', 'noun', {
      definition: 'grand animal de la forêt avec des bois sur la tête',
      definitionPt: 'animal grande da floresta com galhos na cabeça',
      translationPt: 'cervo, veado', english: 'deer, stag', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ boit au bord du lac.', 'cerf', 'Um cervo bebe na beira do lago.'),
        x('Le ____ a disparu entre les arbres.', 'cerf', 'O cervo sumiu entre as árvores.', 'pc'),
        x('En automne, les ____ se battent.', 'cerfs', 'No outono, os cervos brigam.'),
      ],
      explanation: {
        lead: '**Cerf** se diz "sér": o "f" é mudo.',
        blocks: [
          block('Os chifres', 'Em francês, são "madeira".', [
            ['les **bois** du cerf', 'os chifres do cervo'],
          ]),
        ],
      },
    }),
    s('tente', 'noun', {
      definition: 'petite maison de tissu pour dormir dehors',
      definitionPt: 'casinha de tecido para dormir ao ar livre',
      translationPt: 'barraca', english: 'tent', gender: 'f', topics: ['hobbies', 'nature'],
      examples: [
        x('On monte la ____ avant la nuit.', 'tente', 'A gente arma a barraca antes da noite.'),
        x('Il pleut dans ma ____ !', 'tente', 'Está chovendo na minha barraca!'),
        x('Les ____ sont au bord du lac.', 'tentes', 'As barracas ficam na beira do lago.'),
      ],
      explanation: {
        lead: '**Tente** soa igual a **tante**, a tia. Cuidado: dormir na tente, não na tante!',
        blocks: [
          block('Mesmo som', 'O contexto salva.', [
            ['je dors dans la **tente**', 'eu durmo na barraca'],
            ['je dors chez ma **tante**', 'eu durmo na casa da minha tia'],
          ]),
        ],
      },
    }),
    s('lampe', 'noun', {
      definition: 'objet qui donne de la lumière',
      definitionPt: 'objeto que dá luz',
      translationPt: 'lâmpada, lanterna, luminária', english: 'lamp', gender: 'f', topics: ['home', 'hobbies'],
      examples: [
        x('Où est la ____ de poche ?', 'lampe', 'Onde está a lanterna?'),
        x('La ____ ne marche plus.', 'lampe', 'A luminária não funciona mais.'),
        x('Éteins les ____ avant de dormir.', 'lampes', 'Apague as luminárias antes de dormir.', 'i'),
      ],
      explanation: {
        lead: '**Lampe** é a luminária. A lâmpada que se troca é **une ampoule**.',
        blocks: [
          block('Lanterna', '"Lâmpada de bolso".', [
            ['une **lampe** de poche', 'uma lanterna'],
          ]),
        ],
      },
    }),
    s('allumette', 'noun', {
      definition: 'petit bout de bois pour faire du feu',
      definitionPt: 'pedacinho de madeira para fazer fogo',
      translationPt: 'fósforo', english: 'match', gender: 'f', topics: ['home', 'hobbies'],
      examples: [
        x('Il me reste une ____.', 'allumette', 'Só me resta um fósforo.'),
        x('Les ____ sont mouillées.', 'allumettes', 'Os fósforos estão molhados.'),
        x("Tu as une boîte d'____ ?", 'allumettes', 'Você tem uma caixa de fósforos?'),
      ],
      explanation: {
        lead: '**Allumette** vem de **allumer**, "acender", com o **-ette** de coisa pequena.',
        blocks: [
          block('Batata palito', 'Fininha como um fósforo.', [
            ['des pommes **allumettes**', 'batatas palito'],
          ]),
        ],
      },
    }),
    s('canne', 'noun', {
      definition: 'bâton pour marcher ou pour attraper des poissons',
      definitionPt: 'bastão para andar ou para pegar peixes',
      translationPt: 'bengala, vara', english: 'cane, rod', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Prends ta ____ à pêche.', 'canne', 'Pegue a sua vara de pescar.', 'i'),
        x('Mon grand-père marche avec une ____.', 'canne', 'O meu avô anda com uma bengala.'),
        x('Les ____ sont dans le canot.', 'cannes', 'As varas estão na canoa.'),
      ],
      explanation: {
        lead: '**Canne** é a bengala, a vara de pescar e também a cana-de-açúcar.',
        blocks: [
          block('Três varas', 'Todas compridas.', [
            ['la **canne** à pêche', 'a vara de pescar'],
            ['la **canne** à sucre', 'a cana-de-açúcar'],
          ]),
        ],
      },
    }),
    s('boussole', 'noun', {
      definition: 'objet qui montre le nord',
      definitionPt: 'objeto que mostra o norte',
      translationPt: 'bússola', english: 'compass', gender: 'f', topics: ['hobbies', 'transport'],
      examples: [
        x('La ____ montre le nord.', 'boussole', 'A bússola mostra o norte.'),
        x('Sans ____, on est perdus.', 'boussole', 'Sem bússola, a gente está perdido.'),
        x("J'ai mis la ____ dans ma poche.", 'boussole', 'Pus a bússola no bolso.', 'pc'),
      ],
      explanation: {
        lead: '**Boussole**: "ou" soa "u", e o "ss", "s".',
        blocks: [
          block('Perder o rumo', 'Expressão divertida.', [
            ['perdre la **boussole**', 'perder o juízo'],
          ]),
        ],
      },
    }),
    s('aube', 'noun', {
      definition: 'moment où le jour commence',
      definitionPt: 'momento em que o dia começa',
      translationPt: 'amanhecer, aurora', english: 'dawn', gender: 'f', topics: ['time', 'nature'],
      antonym: ['crépuscule', 'crepúsculo'],
      examples: [
        x("On part à l'____.", 'aube', 'A gente sai ao amanhecer.'),
        x("L'____ est rose sur le fjord.", 'aube', 'O amanhecer é cor-de-rosa no fiorde.'),
        x("J'aime le silence de l'____.", 'aube', 'Gosto do silêncio do amanhecer.'),
      ],
      explanation: {
        lead: '**Aube** se diz "ôb". É a primeira luz, antes do sol.',
        blocks: [
          block('A ordem do dia', 'Da luz ao sol.', [
            ["l'**aube**", 'o amanhecer'],
            ['le **lever** du soleil', 'o nascer do sol'],
          ]),
        ],
      },
    }),
    s('vallée', 'noun', {
      definition: 'terre basse entre deux montagnes',
      definitionPt: 'terra baixa entre duas montanhas',
      translationPt: 'vale', english: 'valley', gender: 'f', topics: ['nature'],
      examples: [
        x('La rivière traverse la ____.', 'vallée', 'O rio atravessa o vale.'),
        x('Dans la ____, il fait plus chaud.', 'vallée', 'No vale, faz mais calor.'),
        x('Ces ____ étaient sous la glace.', 'vallées', 'Estes vales estavam sob o gelo.', 'im'),
      ],
      explanation: {
        lead: '**Vallée** é "vale" e termina em **-ée**, feminino.',
        blocks: [
          block('-ée feminino', 'A maioria é assim.', [
            ["la journ**ée**, l'ann**ée**", 'o dia, o ano'],
          ]),
        ],
      },
    }),
    s('abri', 'noun', {
      definition: "endroit où l'on est protégé",
      definitionPt: 'lugar onde se está protegido',
      translationPt: 'abrigo', english: 'shelter', gender: 'm', topics: ['places'],
      examples: [
        x('Cherchons un ____ avant la pluie.', 'abri', 'Vamos procurar um abrigo antes da chuva.', 'i'),
        x("L'____ est derrière les sapins.", 'abri', 'O abrigo fica atrás dos pinheiros.'),
        x("Tu es à l'____ ici.", 'abri', 'Você está protegido aqui.'),
      ],
      explanation: {
        lead: '**Abri** é "abrigo". **Être à l\'abri** é estar protegido.',
        blocks: [
          block('No ponto de ônibus', 'O telhadinho tem nome.', [
            ['un **abri**bus', 'um ponto de ônibus coberto'],
          ]),
        ],
      },
    }),
    s('profondeur', 'noun', {
      definition: "distance jusqu'au fond",
      definitionPt: 'distância até o fundo',
      translationPt: 'profundidade', english: 'depth', gender: 'f', topics: ['descriptions', 'nature'],
      examples: [
        x("La ____ de l'eau est impressionnante.", 'profondeur', 'A profundidade da água é impressionante.'),
        x('Il plonge à vingt mètres de ____.', 'profondeur', 'Ele mergulha a vinte metros de profundidade.'),
        x('Des poissons étranges vivent dans les ____.', 'profondeurs', 'Peixes estranhos vivem nas profundezas.'),
      ],
      explanation: {
        lead: '**Profondeur** vem de **profond**. As palavras em **-eur** de medida são femininas.',
        blocks: [
          block('Medidas em -eur', 'Todas com "la".', [
            ['la larg**eur**, la longu**eur**', 'a largura, o comprimento'],
          ]),
        ],
      },
    }),
    s('hauteur', 'noun', {
      definition: 'distance entre le bas et le haut',
      definitionPt: 'distância entre a parte de baixo e a de cima',
      translationPt: 'altura', english: 'height', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Quelle est la ____ de cette statue ?', 'hauteur', 'Qual é a altura desta estátua?'),
        x('La ____ me donne le vertige.', 'hauteur', 'A altura me dá vertigem.'),
        x('La maison est sur les ____.', 'hauteurs', 'A casa fica no alto.'),
      ],
      explanation: {
        lead: '**Hauteur** tem "h" que não junta: **la hauteur**, nunca "l\'hauteur".',
        blocks: [
          block('Altura de gente', 'Para pessoas, a palavra é outra.', [
            ['quelle est ta **taille** ?', 'qual é a sua altura?'],
          ]),
        ],
      },
    }),
    s('solitude', 'noun', {
      definition: "état d'une personne qui est seule",
      definitionPt: 'estado de uma pessoa que está só',
      translationPt: 'solidão', english: 'solitude', gender: 'f', topics: ['feelings'],
      examples: [
        x("J'aime la ____ du matin.", 'solitude', 'Gosto da solidão da manhã.'),
        x('La ____ lui pèse.', 'solitude', 'A solidão pesa para ele.'),
        x('On trouve ici une ____ totale.', 'solitude', 'Aqui se encontra uma solidão total.'),
      ],
      explanation: {
        lead: '**Solitude** cobre a solidão boa e a ruim. O contexto dá o tom.',
        blocks: [
          block('Sozinho', 'O adjetivo do dia a dia.', [
            ['je suis **seul**', 'estou sozinho'],
          ]),
        ],
      },
    }),
    s('vertige', 'noun', {
      definition: 'peur ou malaise quand on est très haut',
      definitionPt: 'medo ou mal-estar quando se está muito alto',
      translationPt: 'vertigem', english: 'vertigo', gender: 'm', topics: ['health', 'feelings'],
      examples: [
        x("J'ai le ____ !", 'vertige', 'Estou com vertigem!'),
        x('Le pont me donne le ____.', 'vertige', 'A ponte me dá vertigem.'),
        x('Elle a eu des ____ toute la journée.', 'vertiges', 'Ela teve tonturas o dia todo.', 'pc'),
      ],
      explanation: {
        lead: '**Avoir le vertige** é ter medo de altura.',
        blocks: [
          block('Tontura', 'Outra maneira.', [
            ["j'ai la tête qui **tourne**", 'estou tonto'],
          ]),
        ],
      },
    }),
    s('écart', 'noun', {
      definition: 'distance ou différence entre deux choses',
      definitionPt: 'distância ou diferença entre duas coisas',
      translationPt: 'distância, diferença', english: 'gap', gender: 'm', topics: ['descriptions'],
      examples: [
        x("L'____ entre les deux rochers est étroit.", 'écart', 'O vão entre os dois rochedos é estreito.'),
        x("Il vit à l'____ du village.", 'écart', 'Ele mora afastado da vila.'),
        x('Les ____ de température sont énormes.', 'écarts', 'As diferenças de temperatura são enormes.'),
      ],
      explanation: {
        lead: '**Écart** é o espaço que separa. **À l\'écart** é "à parte, afastado".',
        blocks: [
          block('Afastar', 'O verbo.', [
            ['**écarte** les jambes', 'afaste as pernas'],
          ]),
        ],
      },
    }),
    s('boue', 'noun', {
      definition: "terre mélangée avec de l'eau",
      definitionPt: 'terra misturada com água',
      translationPt: 'lama', english: 'mud', gender: 'f', topics: ['nature'],
      examples: [
        x('Mes chaussures sont pleines de ____.', 'boue', 'Os meus sapatos estão cheios de lama.'),
        x('La ____ glisse, attention !', 'boue', 'A lama escorrega, cuidado!'),
        x('Les enfants jouent dans la ____.', 'boue', 'As crianças brincam na lama.'),
      ],
      explanation: {
        lead: '**Boue** soa igual a **bout**, "ponta": "bu".',
        blocks: [
          block('Mesmo som', 'Dois mundos.', [
            ['la **boue**', 'a lama'],
            ['le **bout** du chemin', 'o fim do caminho'],
          ]),
        ],
      },
    }),
    s('piège', 'noun', {
      definition: 'objet caché pour attraper un animal',
      definitionPt: 'objeto escondido para pegar um animal',
      translationPt: 'armadilha', english: 'trap', gender: 'm', topics: ['nature'],
      examples: [
        x('Un renard est pris au ____.', 'piège', 'Uma raposa está presa na armadilha.'),
        x("C'est un ____ à touristes !", 'piège', 'É uma armadilha para turistas!'),
        x('Ne tombe pas dans le ____.', 'piège', 'Não caia na armadilha.', 'i'),
      ],
      explanation: {
        lead: '**Piège** é a armadilha de caça e a pegadinha da prova.',
        blocks: [
          block('Pergunta traiçoeira', 'Na escola.', [
            ['une question **piège**', 'uma pegadinha'],
          ]),
        ],
      },
    }),
    s('vertical', 'adjective', {
      definition: 'qui va de haut en bas, tout droit',
      definitionPt: 'que vai de cima para baixo, reto',
      translationPt: 'vertical', english: 'vertical', topics: ['descriptions'],
      antonym: ['horizontal', 'horizontal'],
      examples: [
        x('Le mur du fjord est ____.', 'vertical', 'A parede do fiorde é vertical.'),
        x('Trace une ligne ____.', 'verticale', 'Trace uma linha vertical.', 'i'),
        x('Les falaises sont presque ____.', 'verticales', 'As falésias são quase verticais.'),
      ],
      explanation: {
        lead: 'Plural masculino em **-aux**: **verticaux**. O feminino é regular.',
        blocks: [
          block('-al vira -aux', 'No plural masculino.', [
            ['un journ**al**, des journ**aux**', 'um jornal, jornais'],
          ]),
        ],
      },
    }),
    s('obscur', 'adjective', {
      definition: "où il n'y a presque pas de lumière",
      definitionPt: 'onde quase não há luz',
      translationPt: 'escuro, obscuro', english: 'dark', topics: ['descriptions'],
      synonyms: { sombre: 'escuro' }, antonym: ['clair', 'claro'],
      examples: [
        x('La forêt est ____ même à midi.', 'obscure', 'A floresta é escura até ao meio-dia.'),
        x('Un coin ____ me fait peur.', 'obscur', 'Um canto escuro me dá medo.'),
        x("C'est une histoire assez ____.", 'obscure', 'É uma história bem obscura.'),
      ],
      explanation: {
        lead: '**Obscur** é mais literário. No dia a dia, **sombre**.',
        blocks: [
          block('Escuro', 'Lugar e hora.', [
            ['il fait **noir**', 'está escuro'],
            ['une pièce **sombre**', 'um cômodo escuro'],
          ]),
        ],
      },
    }),
    s('glacial', 'adjective', {
      definition: 'très froid, qui fait mal à la peau',
      definitionPt: 'muito frio, que dói na pele',
      translationPt: 'glacial', english: 'freezing', topics: ['nature', 'descriptions'],
      examples: [
        x('Un vent ____ souffle du nord.', 'glacial', 'Um vento glacial sopra do norte.'),
        x("L'eau du fjord est ____.", 'glaciale', 'A água do fiorde é glacial.'),
        x('On nous a fait un accueil ____.', 'glacial', 'Tivemos uma recepção glacial.', 'pc'),
      ],
      explanation: {
        lead: '**Glacial** vale para o vento e para uma pessoa antipática, como em português.',
        blocks: [
          block('Gelado: dois graus', 'Um objeto, um clima.', [
            ['une boisson **glacée**', 'uma bebida gelada'],
            ['un vent **glacial**', 'um vento glacial'],
          ]),
        ],
      },
    }),
    s('vaste', 'adjective', {
      definition: 'très grand, en surface',
      definitionPt: 'muito grande, em superfície',
      translationPt: 'vasto', english: 'vast', topics: ['descriptions'],
      antonym: ['petit', 'pequeno'],
      examples: [
        x('Le parc est ____ et sauvage.', 'vaste', 'O parque é vasto e selvagem.'),
        x('De ____ forêts couvrent le pays.', 'vastes', 'Vastas florestas cobrem o país.'),
        x("C'est un ____ sujet !", 'vaste', 'É um assunto e tanto!'),
      ],
      explanation: {
        lead: '**Vaste** costuma vir antes do substantivo: **une vaste plaine**.',
        blocks: [
          block('Antes ou depois?', 'Os de tamanho vêm antes.', [
            ['un **grand** lac', 'um lago grande'],
          ]),
        ],
      },
    }),
    s('paisible', 'adjective', {
      definition: 'calme, sans bruit ni problème',
      definitionPt: 'calmo, sem barulho nem problema',
      translationPt: 'tranquilo, sossegado', english: 'peaceful', topics: ['descriptions', 'feelings'],
      examples: [
        x("C'est un coin très ____.", 'paisible', 'É um canto muito sossegado.'),
        x('Ils mènent une vie ____.', 'paisible', 'Eles levam uma vida tranquila.'),
        x('Les nuits sont ____ ici.', 'paisibles', 'As noites são tranquilas aqui.'),
      ],
      explanation: {
        lead: 'Dentro de **paisible** está **paix**, "paz".',
        blocks: [
          block('Paz', 'A raiz.', [
            ['laisse-moi en **paix** !', 'me deixe em paz!'],
          ]),
        ],
      },
    }),
    s('muet', 'adjective', {
      definition: 'qui ne parle pas ou ne fait aucun son',
      definitionPt: 'que não fala ou não faz nenhum som',
      translationPt: 'mudo', english: 'silent, mute', topics: ['descriptions', 'communication'],
      examples: [
        x('Le guide reste ____ devant la vue.', 'muet', 'O guia fica mudo diante da vista.'),
        x('Le « p » de « loup » est ____.', 'muet', 'O "p" de "loup" é mudo.'),
        x('Elle était ____ de surprise.', 'muette', 'Ela estava muda de surpresa.', 'im'),
      ],
      explanation: {
        lead: '**Muet** vira **muette**: agora o "t" se ouve.',
        blocks: [
          block('Cinema mudo', 'Uma expressão pronta.', [
            ['un film **muet**', 'um filme mudo'],
          ]),
        ],
      },
    }),
    s('isolé', 'adjective', {
      definition: 'loin de tout et de tous',
      definitionPt: 'longe de tudo e de todos',
      translationPt: 'isolado', english: 'isolated', topics: ['places', 'descriptions'],
      examples: [
        x('Leur cabane est ____.', 'isolée', 'A cabana deles é isolada.'),
        x('Un village ____ vit de la pêche.', 'isolé', 'Uma aldeia isolada vive da pesca.'),
        x("On se sent ____ l'hiver.", 'isolés', 'A gente se sente isolado no inverno.'),
      ],
      explanation: {
        lead: '**Isolé** vem do italiano **isola**, "ilha": sozinho como uma ilha.',
        blocks: [
          block('Isolar a casa', 'Contra o frio.', [
            ['la maison est mal **isolée**', 'a casa tem pouco isolamento térmico'],
          ]),
        ],
      },
    }),
    s('sain', 'adjective', {
      definition: 'bon pour le corps ou en bonne santé',
      definitionPt: 'bom para o corpo ou com boa saúde',
      translationPt: 'saudável, são', english: 'healthy', topics: ['health', 'descriptions'],
      antonym: ['malade', 'doente'],
      examples: [
        x("L'air d'ici est très ____.", 'sain', 'O ar daqui é muito saudável.'),
        x('Elle mange des choses ____.', 'saines', 'Ela come coisas saudáveis.'),
        x('On est rentrés ____ et saufs.', 'sains', 'A gente voltou são e salvo.', 'pc'),
      ],
      explanation: {
        lead: '**Sain** soa igual a **saint**, o santo, e **sein**, o seio.',
        blocks: [
          block('São e salvo', 'O português tem a mesma dupla.', [
            ['**sain** et sauf', 'são e salvo', 'sɛ̃ e sof'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p("Il n'y a pas un chat", {
      definition: 'quand un lieu est tout à fait vide',
      definitionPt: 'A praia do fiorde está completamente deserta.',
      translationPt: 'não tem ninguém', english: "There isn't a soul", topics: ['places'],
      example: { text: "La plage est vide, il n'y a pas un ____.", answer: 'chat', wrong: ['chien', 'chats', 'loup'], pt: 'A praia está vazia, não tem ninguém.' },
      explanation: {
        lead: '"Não tem um gato": o português diz "não tem uma alma viva".',
        blocks: [
          block('Nem viva alma', 'A mesma ideia sem bicho.', [
            ["il n'y a **personne**", 'não tem ninguém'],
          ]),
        ],
      },
    }),
    p('Ne bouge pas !', {
      definition: "pour demander à quelqu'un de rester où il est",
      definitionPt: 'Há um animal enorme atrás do seu amigo.',
      translationPt: 'não se mexa!', english: "Don't move!", topics: ['communication'],
      example: { text: 'Il y a un ours derrière toi. Ne ____ pas !', answer: 'bouge', wrong: ['bouger', 'bouche', 'bougez'], pt: 'Tem um urso atrás de você. Não se mexa!' },
      explanation: {
        lead: 'Na fala, o **ne** cai: **bouge pas !** Também é "espere aí".',
        blocks: [
          block('Já volto', 'O mesmo pedido, sem urso.', [
            ["**bouge** pas, j'arrive", 'espere aí, já vou'],
          ]),
        ],
      },
    }),
    p('À bout de souffle', {
      definition: "quand on a couru et qu'on respire mal",
      definitionPt: 'Você subiu a trilha correndo e não consegue falar.',
      translationPt: 'sem fôlego', english: 'Out of breath', topics: ['health'],
      example: { text: 'Attends-moi, je suis à bout de ____ !', answer: 'souffle', wrong: ['souffre', 'sel', 'soufre'], pt: 'Me espere, estou sem fôlego!' },
      explanation: {
        lead: '"No fim do sopro". É também o título de um filme famoso, **Acossado**.',
        blocks: [
          block('No fim de', 'À bout de + coisa.', [
            ['à **bout** de forces', 'sem forças'],
          ]),
        ],
      },
    }),
    p("On n'y voit rien", {
      definition: "quand il fait trop noir ou qu'il y a de la brume",
      definitionPt: 'A lanterna apagou no meio da floresta.',
      translationPt: 'não dá para ver nada', english: "You can't see a thing", topics: ['communication'],
      example: { text: "Allume la lampe, on n'y ____ rien !", answer: 'voit', wrong: ['vois', 'vient', 'voix'], pt: 'Acenda a lanterna, não dá para ver nada!' },
      explanation: {
        lead: 'O **y** quer dizer "ali". Na fala: "on y voit rien".',
        blocks: [
          block('Ver bem', 'O contrário.', [
            ['ici, on y **voit** mieux', 'aqui dá para ver melhor'],
          ]),
        ],
      },
    }),
    p('Ça vaut la peine', {
      definition: "quand une chose difficile mérite l'effort",
      definitionPt: 'A trilha é longa, mas a vista compensa.',
      translationPt: 'vale a pena', english: "It's worth the effort", topics: ['communication'],
      example: { text: "C'est loin, mais ça vaut la ____.", answer: 'peine', wrong: ['pine', 'panne', 'plaine'], pt: 'É longe, mas vale a pena.' },
      explanation: {
        lead: 'Igual ao português, palavra por palavra. **Peine** é "pena" e também "tristeza".',
        blocks: [
          block('Não precisa', 'A mesma palavra.', [
            ["ce n'est pas la **peine**", 'não precisa'],
          ]),
        ],
      },
    }),
    p('En pleine nature', {
      definition: 'loin des villes, entre les arbres et les animaux',
      definitionPt: 'A cabana fica a três horas da estrada.',
      translationPt: 'no meio da natureza', english: 'In the middle of nowhere', topics: ['nature', 'places'],
      example: { text: 'On a dormi en pleine ____.', answer: 'nature', wrong: ['naturel', 'nourriture', 'natation'], pt: 'A gente dormiu no meio da natureza.' },
      explanation: {
        lead: '**En plein** é "bem no meio de".',
        blocks: [
          block('Bem no meio', 'O mesmo começo.', [
            ['en **plein** hiver', 'em pleno inverno'],
            ['en **plein** milieu', 'bem no meio'],
          ]),
        ],
      },
    }),
    p('Tôt ou tard', {
      definition: 'pour une chose qui arrivera sûrement',
      definitionPt: 'Seu amigo não quer admitir que se perdeu.',
      translationPt: 'mais cedo ou mais tarde', english: 'Sooner or later', topics: ['time'],
      example: { text: 'On trouvera le chemin, tôt ou ____.', answer: 'tard', wrong: ['retard', 'toujours', 'hier'], pt: 'A gente vai achar o caminho, mais cedo ou mais tarde.' },
      explanation: {
        lead: 'Em francês, basta "cedo ou tarde", sem o "mais".',
        blocks: [
          block('Melhor tarde', 'Provérbio conhecido.', [
            ['mieux vaut **tard** que jamais', 'antes tarde do que nunca'],
          ]),
        ],
      },
    }),
    p('Fais comme chez toi', {
      definition: "pour mettre un invité à l'aise",
      definitionPt: 'Você entra na cabana do guarda-florestal.',
      translationPt: 'sinta-se em casa', english: 'Make yourself at home', topics: ['home', 'greetings'],
      example: { text: 'Entre, prends une chaise, fais comme chez ____ !', answer: 'toi', wrong: ['tu', 'soi', 'toit'], pt: 'Entre, pegue uma cadeira, sinta-se em casa!' },
      explanation: {
        lead: '"Faça como na sua casa". Com vous: **faites comme chez vous**.',
        blocks: [
          block('Na casa de', 'Chez + pessoa.', [
            ['**chez** moi', 'na minha casa'],
          ]),
        ],
      },
    }),
    p('Ça me donne la chair de poule', {
      definition: 'quand une chose nous fait frissonner',
      definitionPt: 'O uivo do lobo arrepia até a nuca.',
      translationPt: 'isso me dá arrepios', english: 'It gives me goosebumps', topics: ['feelings'],
      example: { text: 'Ce cri dans la nuit me donne la chair de ____.', answer: 'poule', wrong: ['coq', 'poulet', 'boule'], pt: 'Este grito na noite me dá arrepios.' },
      explanation: {
        lead: '"Carne de galinha": o arrepio parece a pele da galinha depenada.',
        blocks: [
          block('Frio ou emoção', 'Vale para os dois.', [
            ["j'ai la chair de **poule**", 'estou arrepiado'],
          ]),
        ],
      },
    }),
    p("C'est calme ici", {
      definition: "pour parler d'un lieu sans bruit",
      definitionPt: 'Você chega ao acampamento e só ouve o vento.',
      translationPt: 'aqui é sossegado', english: "It's quiet here", topics: ['places'],
      example: { text: "Pas une voiture, pas un bruit : c'est ____ ici.", answer: 'calme', wrong: ['calmement', 'clame', 'chaud'], pt: 'Nem um carro, nem um barulho: aqui é sossegado.' },
      explanation: {
        lead: '**Calme** é "calmo": o "l" se ouve.',
        blocks: [
          block('O calmo', 'Também é substantivo.', [
            ["j'ai besoin de **calme**", 'preciso de sossego'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('saguenay-kayak', 'La location de kayaks', {
      cefr: 'B1',
      summaryPt: 'Na beira do fiorde: o caiaque, o remo perdido e a água gelada',
      topics: ['sports', 'nature'],
      dialogue: {
        scene: 'Tu loues un kayak à une femme très calme.',
        scenePt: 'Você aluga um caiaque com uma mulher muito calma.',
        partner: { name: 'Maïté, loueuse de kayaks', icon: '🛟' },
        turns: [
          { speaker: 'them', text: "Bonjour ! C'est pour une heure ou pour la vie ?", pt: 'Bom dia! É por uma hora ou pela vida toda?' },
          { speaker: 'you', text: 'Juste une heure.', pt: 'Só uma hora.', wrong: ['Juste un heure.', 'Justement une heure.', 'Juste une temps.'] },
          { speaker: 'them', text: 'Sage décision. Voilà le vôtre, il flotte presque toujours.', pt: 'Sábia decisão. Aqui está o seu, ele boia quase sempre.' },
          { speaker: 'you', text: "Presque ? Mon ____ prend l'eau !", answer: 'kayak', wrong: ['kayaks', 'paysage', 'pays'], pt: 'Quase? O meu caiaque está fazendo água!' },
          { speaker: 'them', text: "Ah, ce n'est rien, une petite goutte. Et l'eau, elle est bonne ?", pt: 'Ah, não é nada, uma gotinha. E a água, está boa?' },
          { speaker: 'you', text: "Non ! L'eau du fjord est ____.", answer: 'glaciale', wrong: ['glacial', 'glaciaux', 'glace'], pt: 'Não! A água do fiorde é glacial.' },
          { speaker: 'them', text: 'Alors ne tombez pas. Pourquoi vous tournez comme ça ?', pt: 'Então não caia. Por que está girando assim?' },
          { speaker: 'you', text: "J'ai laissé tomber une ____ !", answer: 'rame', wrong: ['rames', 'raquette', 'jambe'], pt: 'Deixei cair um remo!' },
          { speaker: 'them', text: "Je le vois, il part vers l'Europe !", pt: 'Estou vendo, está indo para a Europa!' },
          { speaker: 'you', text: 'Et maintenant ? Avec une seule ____, on tourne en rond.', answer: 'rame', wrong: ['rames', 'raquette', 'jambe'], pt: 'E agora? Com um remo só, a gente anda em círculos.' },
          { speaker: 'them', text: 'Restez là, je viens vous chercher !', pt: 'Fique aí, vou buscar você!' },
        ],
      },
    }),
    frenchDialogue('saguenay-camp', 'Le feu de camp', {
      cefr: 'B1',
      summaryPt: 'No acampamento: os fósforos molhados, o esquilo ladrão e as estrelas',
      topics: ['hobbies', 'animals'],
      dialogue: {
        scene: 'Tu passes la nuit dehors avec une campeuse très organisée.',
        scenePt: 'Você passa a noite ao ar livre com uma campista muito organizada.',
        partner: { name: 'Zélie, campeuse', icon: '👩🏽‍🦰' },
        turns: [
          { speaker: 'them', text: "J'ai le bois et la viande. Tu fais le feu ?", pt: 'Tenho a lenha e a carne. Você faz o fogo?' },
          { speaker: 'you', text: 'Euh... Les ____ sont mouillées.', answer: 'allumettes', wrong: ['allumette', 'lunettes', 'assiettes'], pt: 'Ãh... Os fósforos estão molhados.' },
          { speaker: 'them', text: "Encore toi avec la rivière ! J'en ai d'autres.", pt: 'De novo você com o rio! Eu tenho outros.' },
          { speaker: 'you', text: 'Merci. Et on mange quoi ?', pt: 'Obrigado. E a gente come o quê?', wrong: ['Merci. Et on mange que ?', 'Merci. Et on manger quoi ?', 'Merci. Et quoi que mange-t-on ?'] },
          { speaker: 'them', text: 'Du pain et du fromage. Tu avais un repas, toi, non ?', pt: 'Pão e queijo. Você tinha uma refeição, não tinha?' },
          { speaker: 'you', text: 'Oui, mais Un ____ a volé mon sandwich.', answer: 'écureuil', wrong: ['écureuils', 'école', 'écran'], pt: 'Tinha, mas Um esquilo roubou o meu sanduíche.' },
          { speaker: 'them', text: 'Ha ha ! Il court encore. Et tu dors où ?', pt: 'Ha, ha! Ele ainda está correndo. E onde você dorme?' },
          { speaker: 'you', text: 'Là, au sec. Enfin... Il pleut dans ma ____ !', answer: 'tente', wrong: ['tentes', 'tête', 'terre'], pt: 'Ali, no seco. Quer dizer... Está chovendo na minha barraca!' },
          { speaker: 'them', text: 'Pas possible ! Viens, il y a de la place dans la mienne.', pt: 'Não é possível! Venha, tem lugar na minha.' },
          { speaker: 'you', text: 'Merci ! Tu es vraiment gentille.', pt: 'Obrigado! Você é muito gentil.', wrong: ['Merci ! Tu es vraiment gentil femme.', 'Merci ! Tu es bien gentilment.', 'Merci ! Tu as vraiment gentille.'] },
          { speaker: 'them', text: 'Et demain, on part tôt.', pt: 'E amanhã, a gente sai cedo.' },
        ],
      },
    }),
    frenchDialogue('saguenay-foret', 'Perdus dans la forêt', {
      cefr: 'B1',
      summaryPt: 'Na mata: a bússola, a trilha que se embrenha e o frio na barriga',
      topics: ['nature', 'transport'],
      dialogue: {
        scene: 'Avec un ami, tu cherches le chemin du retour.',
        scenePt: 'Com um amigo, você procura o caminho de volta.',
        partner: { name: 'Isidore, compagnon de marche', icon: '🧢' },
        turns: [
          { speaker: 'them', text: "Je crois qu'on est déjà passés par ici.", pt: 'Acho que a gente já passou por aqui.' },
          { speaker: 'you', text: "Oh non... On s'est ____ dans la forêt.", answer: 'perdus', wrong: ['perdu', 'perdre', 'perds'], pt: 'Ah, não... A gente se perdeu na floresta.' },
          { speaker: 'them', text: "Mais non ! J'ai toujours su où j'allais.", pt: 'Que nada! Eu sempre soube aonde ia.' },
          { speaker: 'you', text: "Alors, c'est par où ? Sans ____, on est perdus.", answer: 'boussole', wrong: ['boussoles', 'bouteille', 'bouche'], pt: 'Então, é por onde? Sem bússola, a gente está perdido.' },
          { speaker: 'them', text: 'Suivons ce petit chemin.', pt: 'Vamos seguir este caminhozinho.' },
          { speaker: 'you', text: "Pas question ! Le sentier s'____ dans la forêt.", answer: 'enfonce', wrong: ['enfoncez', 'enfoncions', 'enfoncent'], pt: 'Nem pensar! A trilha se embrenha na floresta.' },
          { speaker: 'them', text: 'Tu as entendu ? On dirait un animal.', pt: 'Ouviu isso? Parece um animal.' },
          { speaker: 'you', text: 'Ce cri dans la nuit me donne la chair de ____.', answer: 'poule', wrong: ['coq', 'poulet', 'boule'], pt: 'Este grito na noite me dá arrepios.' },
          { speaker: 'them', text: "Ne t'inquiète pas, c'est mon ventre.", pt: 'Não se preocupe, é a minha barriga.' },
          { speaker: 'you', text: "Marchons, alors. Allume la lampe, on n'y ____ rien !", answer: 'voit', wrong: ['vois', 'vient', 'voix'], pt: 'Vamos andar, então. Acenda a lanterna, não dá para ver nada!' },
          { speaker: 'them', text: "Regarde, une lumière ! C'est le chalet !", pt: 'Olhe, uma luz! É o chalé!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Ulric, le garde forestier, t'accueille au bord du fjord et teste l'écho.",
      scenePt: 'O Ulric, guarda-florestal, recebe você na beira do fiorde e testa o eco.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Chut ! Tu l'entends ?", pt: 'Psiu! Está ouvindo?' },
        { speaker: 'you', text: "Non. Pas une voiture, pas un bruit : c'est ____ ici.", answer: 'calme', wrong: ['calmement', 'clame', 'chaud'], pt: 'Não. Nem um carro, nem um barulho: aqui é sossegado.' },
        { speaker: 'them', text: 'Alors crie ton nom, très fort !', pt: 'Então grite o seu nome, bem alto!' },
        { speaker: 'you', text: 'Ohé ! Ma voix ____ entre les montagnes.', answer: 'résonne', wrong: ['résonnons', 'résonnez', 'résonnions'], pt: 'Ei! A minha voz ecoa entre as montanhas.' },
        { speaker: 'them', text: 'Tu vois, il est poli, il répond toujours.', pt: 'Viu, ele é educado, responde sempre.' },
        { speaker: 'you', text: "C'est vrai, l'____ répète tout deux fois.", answer: 'écho', wrong: ['échos', 'échec', 'écharpe'], pt: 'É verdade, o eco repete tudo duas vezes.' },
        { speaker: 'them', text: 'Trois fois, le dimanche. Et ce mur de pierre, il te plaît ?', pt: 'Três vezes, aos domingos. E este muro de pedra, gosta?' },
        { speaker: 'you', text: 'Il est incroyable. Les ____ font trois cents mètres.', answer: 'falaises', wrong: ['falaise', 'farines', 'familles'], pt: 'É incrível. As falésias têm trezentos metros.' },
        { speaker: 'them', text: "Et autant sous l'eau ! Approche, viens voir.", pt: 'E outro tanto embaixo da água! Chegue perto, venha ver.' },
        { speaker: 'you', text: "Non, merci. J'ai le ____ !", answer: 'vertige', wrong: ['vertiges', 'vérité', 'verre'], pt: 'Não, obrigado. Estou com vertigem!' },
        { speaker: 'them', text: 'Alors assieds-toi. La montagne ne va pas partir.', pt: 'Então sente-se. A montanha não vai embora.' },
        { speaker: 'you', text: 'Merci. Je pourrais ____ ce fjord pendant des heures.', answer: 'contempler', wrong: ['contemple', 'contemplons', 'contemplez'], pt: 'Obrigado. Eu poderia contemplar este fiorde por horas.' },
        { speaker: 'them', text: 'Moi, je le fais depuis trente ans.', pt: 'Eu faço isso há trinta anos.' },
        { speaker: 'you', text: "Et vous vivez seul ? J'aime la ____ du matin.", answer: 'solitude', wrong: ['solitudes', 'société', 'soupe'], pt: 'E o senhor vive sozinho? Gosto da solidão da manhã.' },
        { speaker: 'them', text: "Moi aussi. L'après-midi, je parle aux sapins.", pt: 'Eu também. À tarde, eu converso com os pinheiros.' },
        { speaker: 'you', text: 'Et ils répondent ? La forêt de ____ sent bon.', answer: 'sapins', wrong: ['sapin', 'saisons', 'salles'], pt: 'E eles respondem? A floresta de pinheiros cheira bem.' },
        { speaker: 'them', text: "C'est leur façon de dire bonjour. Reviens demain !", pt: 'É o jeito deles de dizer bom dia. Volte amanhã!' },
      ],
    },
    {
      scene: 'Ulric te guide dans la forêt à la recherche des animaux.',
      scenePt: 'O Ulric guia você na floresta à procura dos animais.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Marche sans bruit. Ici, tout le monde nous regarde.', pt: 'Ande sem barulho. Aqui, todo mundo nos olha.' },
        { speaker: 'you', text: 'Oh ! Un petit ____ nous regarde.', answer: 'renard', wrong: ['renards', 'retard', 'repas'], pt: 'Ah! Uma raposinha nos olha.' },
        { speaker: 'them', text: "C'est Gaspard. Il veut ton fromage. Et plus loin ?", pt: 'É o Gaspard. Ele quer o seu queijo. E mais longe?' },
        { speaker: 'you', text: 'Là-bas, un ____ boit au bord du lac.', answer: 'cerf', wrong: ['cerfs', 'ceinture', 'mer'], pt: 'Ali, um cervo bebe na beira do lago.' },
        { speaker: 'them', text: 'Magnifique. Et cet hiver, qui dort ici, à ton avis ?', pt: 'Magnífico. E no inverno, quem dorme aqui, na sua opinião?' },
        { speaker: 'you', text: 'Je sais : les ____ dorment en hiver.', answer: 'ours', wrong: ['cours', 'ouvrier', 'outil'], pt: 'Eu sei: os ursos dormem no inverno.' },
        { speaker: 'them', text: 'Oui, mais on est en été...', pt: 'É, mas estamos no verão...' },
        { speaker: 'you', text: "Et s'il y en a un ? Si tu vois un ____, ne cours pas.", answer: 'ours', wrong: ['ouvrier', 'outil', 'secours'], pt: 'E se houver um? Se você vir um urso, não corra.' },
        { speaker: 'them', text: 'Voilà la bonne règle. Tu entends ce cri ?', pt: 'Essa é a regra certa. Está ouvindo este uivo?' },
        { speaker: 'you', text: 'Oui... On entend un ____ au loin.', answer: 'loup', wrong: ['loups', 'loi', 'coup'], pt: 'Estou... Ouve-se um lobo ao longe.' },
        { speaker: 'them', text: 'Il appelle sa famille. Il pleut, tu as froid ?', pt: 'Ele está chamando a família. Está chovendo, está com frio?' },
        { speaker: 'you', text: "Un peu. Où est-ce qu'on peut s'____ ?", answer: 'abriter', wrong: ['abritent', 'abrite', 'abritons'], pt: 'Um pouco. Onde a gente pode se abrigar?' },
        { speaker: 'them', text: 'Suis-moi. Attention où tu mets les pieds !', pt: 'Siga-me. Cuidado onde põe os pés!' },
        { speaker: 'you', text: 'Trop tard ! Mes chaussures sont pleines de ____.', answer: 'boue', wrong: ['boues', 'bout', 'bouche'], pt: 'Tarde demais! Os meus sapatos estão cheios de lama.' },
        { speaker: 'them', text: "Ha ha ! C'est le cadeau de la forêt. Plus vite !", pt: 'Ha, ha! É o presente da floresta. Mais rápido!' },
        { speaker: 'you', text: 'Attends-moi, je suis à bout de ____ !', answer: 'souffle', wrong: ['souffre', 'sel', 'soufre'], pt: 'Me espere, estou sem fôlego!' },
        { speaker: 'them', text: 'On y est. Entre, il y a du feu.', pt: 'Chegamos. Entre, tem fogo.' },
      ],
    },
    {
      scene: "Dernière nuit au fjord : Ulric propose une expédition à l'aube.",
      scenePt: 'Última noite no fiorde: o Ulric propõe uma expedição ao amanhecer.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Demain, je te montre un secret. Tu es prêt ?', pt: 'Amanhã, eu mostro um segredo a você. Está pronto?' },
        { speaker: 'you', text: "Oui ! On part à l'____.", answer: 'aube', wrong: ['aubes', 'auteur', 'automne'], pt: 'Estou! A gente sai ao amanhecer.' },
        { speaker: 'them', text: 'Non, avant ! À quatre heures. On prendra deux bateaux.', pt: 'Não, antes! Às quatro horas. Vamos pegar dois barcos.' },
        { speaker: 'you', text: "D'accord. Nous ____ le fjord en kayak.", answer: 'explorons', wrong: ['explorez', 'explorent', 'explore'], pt: 'Certo. Nós exploramos o fiorde de caiaque.' },
        { speaker: 'them', text: 'Et au fond, il y a une grotte derrière la cascade.', pt: 'E no fundo, tem uma caverna atrás da cachoeira.' },
        { speaker: 'you', text: "Une grotte ! Personne n'a ____ cette grotte.", answer: 'exploré', wrong: ['explorer', 'explorons', 'explorez'], pt: 'Uma caverna! Ninguém explorou esta caverna.' },
        { speaker: 'them', text: "Personne, sauf ma grand-mère. C'est un long chemin.", pt: 'Ninguém, menos a minha avó. É um caminho longo.' },
        { speaker: 'you', text: "C'est loin, mais ça vaut la ____.", answer: 'peine', wrong: ['pine', 'panne', 'plaine'], pt: 'É longe, mas vale a pena.' },
        { speaker: 'them', text: "J'aime entendre ça. Et si la nuit tombe ?", pt: 'Gosto de ouvir isso. E se anoitecer?' },
        { speaker: 'you', text: 'Regardez, la lune ____ le lac.', answer: 'éclaire', wrong: ['éclairez', 'éclairions', 'éclairent'], pt: 'Olhe, a lua ilumina o lago.' },
        { speaker: 'them', text: "C'est ma lampe préférée. Tu as pris de quoi manger ?", pt: 'É a minha lanterna preferida. Trouxe comida?' },
        { speaker: 'you', text: 'Du poisson, peut-être. Les ____ sont dans le canot.', answer: 'cannes', wrong: ['canne', 'cabines', 'cafés'], pt: 'Peixe, talvez. As varas estão na canoa.' },
        { speaker: 'them', text: 'Bien. Et ne pars jamais seul devant.', pt: 'Bom. E nunca vá sozinho na frente.' },
        { speaker: 'you', text: "Promis. Le canot s'____ de la rive.", answer: 'éloigne', wrong: ['éloignent', 'éloigner', 'éloignons'], pt: 'Prometido. A canoa se afasta da margem.' },
        { speaker: 'them', text: 'Je le vois ! Vite, attrape la corde !', pt: 'Estou vendo! Rápido, pegue a corda!' },
        { speaker: 'you', text: "Je l'ai ! On trouvera le chemin, tôt ou ____.", answer: 'tard', wrong: ['retard', 'toujours', 'hier'], pt: 'Peguei! A gente vai achar o caminho, mais cedo ou mais tarde.' },
        { speaker: 'them', text: "Ça, c'est l'esprit du fjord. Bonne nuit, voyageur.", pt: 'Esse é o espírito do fiorde. Boa noite, viajante.' },
      ],
    },
  ],
}
