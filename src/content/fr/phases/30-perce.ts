import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 30: Percé. The pierced rock: seabirds, erosion, shapes and a very stubborn bird counter.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:06'].boss

export const phase30: Phase = {
  id: 'fr:b1:06',
  number: 30,
  cefr: 'B1',
  city: 'Percé',
  region: 'Canadá',
  arrival: 'Um rochedo do tamanho de um navio, com um buraco no meio. O mar cavou a janela, e agora milhares de aves moram no telhado.',
  senses: [
    s('percer', 'verb', {
      definition: 'faire un trou dans une chose',
      definitionPt: 'fazer um furo numa coisa',
      translationPt: 'furar, perfurar', english: 'to pierce', topics: ['actions'],
      examples: [
        x('La mer a ____ le rocher.', 'percé', 'O mar furou o rochedo.', 'pc'),
        x('Le soleil ____ les nuages.', 'perce', 'O sol fura as nuvens.'),
        x("Elle s'est fait ____ les oreilles.", 'percer', 'Ela furou as orelhas.', 'inf'),
      ],
      explanation: {
        lead: '**Percer** é "furar". Um artista que **perce** começa a fazer sucesso.',
        blocks: [
          block('Estourar', 'Para cantores e atores.', [
            ['ce chanteur va **percer**', 'este cantor vai estourar'],
          ]),
        ],
      },
    }),
    s("s'écrouler", 'verb', {
      definition: "tomber d'un seul coup, en morceaux",
      definitionPt: 'cair de uma vez, em pedaços',
      translationPt: 'desabar', english: 'to collapse', topics: ['actions'],
      synonyms: { tomber: 'cair' },
      examples: [
        x("Une arche s'est ____ en 1845.", 'écroulée', 'Um arco desabou em 1845.', 'pc'),
        x("Le vieux mur va s'____.", 'écrouler', 'O muro velho vai desabar.', 'inf'),
        x("Le soir, je m'____ sur le lit.", 'écroule', 'À noite, eu desabo na cama.'),
      ],
      explanation: {
        lead: "**S'écrouler** vale para paredes, cansaço e risadas.",
        blocks: [
          block('De rir', 'Também se desaba de rir.', [
            ["s'**écrouler** de rire", 'rolar de rir'],
          ]),
        ],
      },
    }),
    s('pencher', 'verb', {
      definition: "ne pas être droit, aller d'un côté",
      definitionPt: 'não estar reto, ir para um lado',
      translationPt: 'inclinar, estar torto', english: 'to lean', topics: ['actions', 'descriptions'],
      examples: [
        x('La tour ____ vers la mer.', 'penche', 'A torre se inclina para o mar.'),
        x('Ne te ____ pas trop !', 'penche', 'Não se incline demais!', 'i'),
        x('Il a ____ la tête pour mieux voir.', 'penché', 'Ele inclinou a cabeça para ver melhor.', 'pc'),
      ],
      explanation: {
        lead: '**Pencher** é "inclinar". A torre de Pisa é **la tour penchée**.',
        blocks: [
          block('Examinar um assunto', 'Debruçar-se sobre ele.', [
            ['se **pencher** sur un problème', 'debruçar-se sobre um problema'],
          ]),
        ],
      },
    }),
    s('nicher', 'verb', {
      definition: 'faire sa maison, pour un oiseau',
      definitionPt: 'fazer a sua casa, para uma ave',
      translationPt: 'fazer ninho', english: 'to nest', topics: ['actions', 'animals'],
      examples: [
        x("Des milliers d'oiseaux ____ ici.", 'nichent', 'Milhares de aves fazem ninho aqui.'),
        x('Un couple a ____ sous mon toit.', 'niché', 'Um casal fez ninho embaixo do meu telhado.', 'pc'),
        x('Ils aiment ____ en hauteur.', 'nicher', 'Eles gostam de fazer ninho no alto.', 'inf'),
      ],
      explanation: {
        lead: '**Nicher** vem de **nid**, "ninho". O "ch" soa como o nosso "ch".',
        blocks: [
          block('Caminha de cachorro', 'Da mesma família.', [
            ['la **niche** du chien', 'a casinha do cachorro'],
          ]),
        ],
      },
    }),
    s('lâcher', 'verb', {
      definition: 'arrêter de tenir une chose',
      definitionPt: 'parar de segurar uma coisa',
      translationPt: 'soltar, largar', english: 'to let go', topics: ['actions'],
      antonym: ['tenir', 'segurar'],
      examples: [
        x('Ne ____ pas ma main !', 'lâche', 'Não solte a minha mão!', 'i'),
        x("L'oiseau a ____ son poisson.", 'lâché', 'A ave largou o peixe.', 'pc'),
        x('Tu vas ____ ce téléphone ?', 'lâcher', 'Você vai largar esse telefone?', 'inf'),
      ],
      explanation: {
        lead: '**Lâcher** é "soltar". Cuidado: **un lâche** é "um covarde".',
        blocks: [
          block('Me deixe em paz', 'Bem falado.', [
            ['**lâche**-moi !', 'me larga!'],
          ]),
        ],
      },
    }),
    s('arracher', 'verb', {
      definition: 'enlever avec force',
      definitionPt: 'tirar com força',
      translationPt: 'arrancar', english: 'to tear off', topics: ['actions'],
      examples: [
        x('Le vent a ____ le panneau.', 'arraché', 'O vento arrancou a placa.', 'pc'),
        x("Le dentiste m'____ une dent demain.", 'arrache', 'O dentista me arranca um dente amanhã.'),
        x("N'____ pas les fleurs !", 'arrachez', 'Não arranquem as flores!', 'i'),
      ],
      explanation: {
        lead: '**Arracher** é tirar à força: dente, planta, papel.',
        blocks: [
          block('Vende como água', 'Uma expressão alegre.', [
            ["on se l'**arrache** !", 'está todo mundo disputando!'],
          ]),
        ],
      },
    }),
    s('ressentir', 'verb', {
      definition: 'avoir une émotion ou une sensation',
      definitionPt: 'ter uma emoção ou uma sensação',
      translationPt: 'sentir', english: 'to feel', topics: ['feelings'],
      synonyms: { sentir: 'sentir' },
      examples: [
        x('Je ____ une grande paix ici.', 'ressens', 'Sinto uma grande paz aqui.'),
        x("Qu'est-ce que tu as ____ ?", 'ressenti', 'O que você sentiu?', 'pc'),
        x('On ____ encore le froid.', 'ressentait', 'A gente ainda sentia o frio.', 'im'),
      ],
      explanation: {
        lead: '**Ressentir** é para emoções. **Sentir** também é "cheirar".',
        blocks: [
          block('Sentir: qual?', 'Nariz ou coração.', [
            ['ça **sent** le poisson', 'está cheirando a peixe'],
            ['je **ressens** de la joie', 'sinto alegria'],
          ]),
        ],
      },
    }),
    s('marquer', 'verb', {
      definition: 'laisser un signe ou un souvenir',
      definitionPt: 'deixar um sinal ou uma lembrança',
      translationPt: 'marcar', english: 'to mark', topics: ['actions'],
      examples: [
        x("Ce voyage m'a ____.", 'marqué', 'Esta viagem me marcou.', 'pc'),
        x('On ____ les oiseaux avec un anneau.', 'marque', 'Marcam-se as aves com um anel.'),
        x('Il a ____ deux buts.', 'marqué', 'Ele marcou dois gols.', 'pc'),
      ],
      explanation: {
        lead: '**Marquer** é "marcar": um gol, uma data, uma pessoa.',
        blocks: [
          block('Marcar encontro', 'Aí o verbo é outro.', [
            ['**prendre** rendez-vous', 'marcar um horário'],
          ]),
        ],
      },
    }),
    s('indiquer', 'verb', {
      definition: 'montrer le chemin ou une information',
      definitionPt: 'mostrar o caminho ou uma informação',
      translationPt: 'indicar', english: 'to indicate', topics: ['communication'],
      synonyms: { montrer: 'mostrar' },
      examples: [
        x('La flèche ____ la plage.', 'indique', 'A flecha indica a praia.'),
        x("Pouvez-vous m'____ la route ?", 'indiquer', 'O senhor pode me indicar o caminho?', 'inf'),
        x('Il nous a ____ un bon restaurant.', 'indiqué', 'Ele nos indicou um bom restaurante.', 'pc'),
      ],
      explanation: {
        lead: '**Indiquer** é apontar o caminho. Recomendar é mais **conseiller**.',
        blocks: [
          block('Salvo indicação contrária', 'Na placa e na receita.', [
            ['sauf **indication** contraire', 'salvo indicação contrária'],
          ]),
        ],
      },
    }),
    s('examiner', 'verb', {
      definition: "regarder de près avec beaucoup d'attention",
      definitionPt: 'olhar de perto com muita atenção',
      translationPt: 'examinar', english: 'to examine', topics: ['actions', 'health'],
      examples: [
        x('Le médecin ____ mon genou.', 'examine', 'O médico examina o meu joelho.'),
        x('On a ____ la pierre à la loupe.', 'examiné', 'Examinamos a pedra com a lupa.', 'pc'),
        x('Laissez-moi ____ cette plume.', 'examiner', 'Me deixe examinar esta pena.', 'inf'),
      ],
      explanation: {
        lead: '**Examiner**: o "x" entre vogais soa "gz".',
        blocks: [
          block('O "x" que soa "gz"', 'Em quase todo "ex-" + vogal.', [
            ['un e**x**emple, e**x**ister', 'um exemplo, existir'],
          ]),
        ],
      },
    }),
    s('consister', 'verb', {
      definition: 'être fait de quelque chose',
      definitionPt: 'ser feito de alguma coisa',
      translationPt: 'consistir', english: 'to consist', topics: ['descriptions'],
      examples: [
        x('Le jeu ____ à compter les oiseaux.', 'consiste', 'O jogo consiste em contar as aves.'),
        x('En quoi ____ votre travail ?', 'consiste', 'Em que consiste o seu trabalho?'),
        x('Le repas ____ en une soupe.', 'consistait', 'A refeição consistia numa sopa.', 'im'),
      ],
      explanation: {
        lead: '**Consister à** + verbo; **consister en** + coisa.',
        blocks: [
          block('À ou en?', 'Depende do que vem depois.', [
            ['ça **consiste à** attendre', 'consiste em esperar'],
          ]),
        ],
      },
    }),
    s('tenter', 'verb', {
      definition: 'essayer une chose difficile',
      definitionPt: 'experimentar uma coisa difícil',
      translationPt: 'tentar', english: 'to attempt', topics: ['actions'],
      synonyms: { essayer: 'tentar' },
      examples: [
        x('Je vais ____ ma chance.', 'tenter', 'Vou tentar a sorte.', 'inf'),
        x('Il a ____ de grimper sur le rocher.', 'tenté', 'Ele tentou subir no rochedo.', 'pc'),
        x('Cette glace me ____ !', 'tente', 'Este sorvete me tenta!'),
      ],
      explanation: {
        lead: '**Tenter** é tentar algo ousado e também dar vontade. No dia a dia, **essayer**.',
        blocks: [
          block('Topa?', 'O convite.', [
            ['ça te **tente** ?', 'você topa?'],
          ]),
        ],
      },
    }),
    s('autrement', 'adverb', {
      definition: "d'une autre manière ; aussi, sinon",
      definitionPt: 'de outra maneira; também, senão',
      translationPt: 'de outro jeito, senão', english: 'otherwise', topics: ['descriptions'],
      examples: [
        x('On peut le faire ____.', 'autrement', 'Dá para fazer de outro jeito.', 'p', { wrong: ['rarement', 'à peine', 'également'] }),
        x('Pars maintenant, ____ tu seras en retard.', 'autrement', 'Saia agora, senão vai chegar atrasado.', 'i', { wrong: ['légèrement', 'rarement', 'brusquement'] }),
        x("____ dit, c'est impossible.", 'Autrement', 'Em outras palavras, é impossível.', 'p', { wrong: ['Rarement', 'Légèrement', 'Brusquement'] }),
      ],
      explanation: {
        lead: '**Autre** + **-ment**: de outro jeito. No começo da frase, "senão".',
        blocks: [
          block('Ou seja', 'Uma expressão pronta.', [
            ['**autrement** dit', 'em outras palavras'],
          ]),
        ],
      },
    }),
    s('évidemment', 'adverb', {
      definition: "bien sûr, c'est clair",
      definitionPt: 'claro, está claro',
      translationPt: 'evidentemente, claro', english: 'obviously', topics: ['communication'],
      synonyms: { 'bien sûr': 'claro' },
      examples: [
        x('____, il a commencé à pleuvoir.', 'Évidemment', 'Claro, começou a chover.', 'pc', { wrong: ['Rarement', 'Autrefois', 'À peine'] }),
        x('Vous venez avec nous, ____ !', 'évidemment', 'Vocês vêm com a gente, claro!', 'p', { wrong: ['autrefois', 'rarement', 'à peine'] }),
        x('Il a ____ oublié son billet.', 'évidemment', 'É claro que ele esqueceu o bilhete.', 'pc', { wrong: ['rarement', 'également', 'demain'] }),
      ],
      explanation: {
        lead: 'Escreve-se com "e", mas se diz "evidamã".',
        blocks: [
          block('-emment = "amã"', 'O "e" engana.', [
            ['réc**emment**', 'recentemente'],
            ['fréqu**emment**', 'frequentemente'],
          ]),
        ],
      },
    }),
    s('légèrement', 'adverb', {
      definition: 'un tout petit peu',
      definitionPt: 'um pouquinho',
      translationPt: 'ligeiramente, levemente', english: 'slightly', topics: ['descriptions'],
      examples: [
        x('La tour penche ____.', 'légèrement', 'A torre se inclina levemente.', 'p', { wrong: ['autrefois', 'ensemble', 'récemment'] }),
        x('Il est ____ blessé.', 'légèrement', 'Ele está levemente ferido.', 'p', { wrong: ['autrefois', 'bientôt', 'ensemble'] }),
        x('Tournez la caméra ____.', 'légèrement', 'Vire a câmera ligeiramente.', 'i', { wrong: ['récemment', 'autrefois', 'bientôt'] }),
      ],
      explanation: {
        lead: 'Vem de **léger**, "leve", pelo feminino **légère**.',
        blocks: [
          block('Leve', 'O adjetivo.', [
            ['un repas **léger**', 'uma refeição leve'],
          ]),
        ],
      },
    }),
    s('forcément', 'adverb', {
      definition: 'de manière obligatoire ou logique',
      definitionPt: 'de maneira obrigatória ou lógica',
      translationPt: 'necessariamente, claro que', english: 'necessarily', topics: ['communication'],
      examples: [
        x("Ce n'est pas ____ vrai.", 'forcément', 'Não é necessariamente verdade.', 'p', { wrong: ['légèrement', 'brusquement', 'ensemble'] }),
        x("S'il pleut, il est ____ chez lui.", 'forcément', 'Se está chovendo, ele com certeza está em casa.', 'p', { wrong: ['légèrement', 'ensemble', 'brusquement'] }),
        x('Il y a ____ une explication.', 'forcément', 'Tem que haver uma explicação.', 'p', { wrong: ['légèrement', 'ensemble', 'lentement'] }),
      ],
      explanation: {
        lead: '**Pas forcément** é uma resposta inteira: "não necessariamente".',
        blocks: [
          block('Nem sempre', 'Bem útil na conversa.', [
            ['pas **forcément**', 'não necessariamente'],
          ]),
        ],
      },
    }),
    s('légende', 'noun', {
      definition: 'vieille histoire que tout le monde raconte',
      definitionPt: 'história antiga que todo mundo conta',
      translationPt: 'lenda', english: 'legend', gender: 'f', topics: ['communication'],
      examples: [
        x("Une ____ parle d'un bateau fantôme.", 'légende', 'Uma lenda fala de um navio fantasma.'),
        x('Il est devenu une ____ du sport.', 'légende', 'Ele virou uma lenda do esporte.', 'pc'),
        x('Les ____ naissent dans la brume.', 'légendes', 'As lendas nascem na neblina.'),
      ],
      explanation: {
        lead: '**Légende** é "lenda" e também a legenda de um mapa ou de uma foto.',
        blocks: [
          block('Legenda de filme', 'Outra palavra.', [
            ['des **sous-titres**', 'legendas de filme'],
          ]),
        ],
      },
    }),
    s('origine', 'noun', {
      definition: "point de départ d'une chose ou d'une personne",
      definitionPt: 'ponto de partida de uma coisa ou de uma pessoa',
      translationPt: 'origem', english: 'origin', gender: 'f', topics: ['people', 'descriptions'],
      examples: [
        x("Quelle est l'____ de ce nom ?", 'origine', 'Qual é a origem deste nome?'),
        x("Je suis d'____ brésilienne.", 'origine', 'Eu sou de origem brasileira.'),
        x('Elle cherche ses ____.', 'origines', 'Ela procura as suas origens.'),
      ],
      explanation: {
        lead: '**Origine** é feminina. **À l\'origine** é "originalmente".',
        blocks: [
          block('No começo de tudo', 'Para contar uma história.', [
            ["à l'**origine**, c'était une île", 'originalmente, era uma ilha'],
          ]),
        ],
      },
    }),
    s('détroit', 'noun', {
      definition: "passage d'eau étroit entre deux terres",
      definitionPt: 'passagem de água estreita entre duas terras',
      translationPt: 'estreito', english: 'strait', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x('Le ____ est difficile à traverser.', 'détroit', 'O estreito é difícil de atravessar.'),
        x('Des navires passent dans le ____.', 'détroit', 'Navios passam no estreito.'),
        x('Les ____ ont des courants forts.', 'détroits', 'Os estreitos têm correntes fortes.'),
      ],
      explanation: {
        lead: '**Détroit**: a cidade americana de Detroit foi fundada por franceses e tem esse nome.',
        blocks: [
          block('Estreito', 'O adjetivo.', [
            ['un passage **étroit**', 'uma passagem estreita'],
          ]),
        ],
      },
    }),
    s('rang', 'noun', {
      definition: 'ligne de personnes ou de choses ; aussi, position',
      definitionPt: 'linha de pessoas ou de coisas; também, posição',
      translationPt: 'fileira, posição', english: 'row, rank', gender: 'm', topics: ['descriptions', 'places'],
      examples: [
        x('On est assis au premier ____.', 'rang', 'A gente está sentado na primeira fileira.'),
        x('Mettez-vous en ____ !', 'rang', 'Façam fila!', 'i'),
        x('Les oiseaux dorment en ____ serrés.', 'rangs', 'As aves dormem em fileiras apertadas.'),
      ],
      explanation: {
        lead: '**Rang** é só um nasal: "rã". O "g" é mudo.',
        blocks: [
          block('Arrumar', 'A família da ordem.', [
            ['**ranger** sa chambre', 'arrumar o quarto'],
          ]),
        ],
      },
    }),
    s('plume', 'noun', {
      definition: "ce qui couvre le corps d'un oiseau",
      definitionPt: 'o que cobre o corpo de uma ave',
      translationPt: 'pena, pluma', english: 'feather', gender: 'f', topics: ['animals'],
      examples: [
        x('Une ____ blanche tombe du ciel.', 'plume', 'Uma pena branca cai do céu.'),
        x('Le bébé a encore des ____ grises.', 'plumes', 'O filhote ainda tem penas cinzas.'),
        x('Cette valise est légère comme une ____.', 'plume', 'Esta mala é leve como uma pena.'),
      ],
      explanation: {
        lead: '**Plume** é "pena" de ave e de escrever. Pena de dó é outra coisa.',
        blocks: [
          block('Que pena!', 'Sem ave nenhuma.', [
            ['quel **dommage** !', 'que pena!'],
          ]),
        ],
      },
    }),
    s('aile', 'noun', {
      definition: 'partie du corps qui sert à voler',
      definitionPt: 'parte do corpo que serve para voar',
      translationPt: 'asa', english: 'wing', gender: 'f', topics: ['animals', 'transport'],
      examples: [
        x("L'oiseau ouvre ses ____.", 'ailes', 'A ave abre as asas.'),
        x("Il s'est cassé une ____.", 'aile', 'Ele quebrou uma asa.', 'pc'),
        x("Mon siège est à côté de l'____.", 'aile', 'O meu assento é ao lado da asa.'),
      ],
      explanation: {
        lead: '**Aile** soa igual a **elle**: "él". Um voa, a outra é "ela".',
        blocks: [
          block('Mesmo som', 'Só a escrita separa.', [
            ['une **aile**', 'uma asa'],
            ['**elle** vole', 'ela voa'],
          ]),
        ],
      },
    }),
    s('nid', 'noun', {
      definition: "maison d'un oiseau",
      definitionPt: 'casa de uma ave',
      translationPt: 'ninho', english: 'nest', gender: 'm', topics: ['animals'],
      examples: [
        x('Il y a trois œufs dans le ____.', 'nid', 'Tem três ovos no ninho.'),
        x("Le ____ est fait de boue et d'herbe.", 'nid', 'O ninho é feito de lama e capim.'),
        x('On compte soixante mille ____ ici.', 'nids', 'Contam-se sessenta mil ninhos aqui.'),
      ],
      explanation: {
        lead: '**Nid** se diz só "ni": o "d" é mudo.',
        blocks: [
          block('Buraco na rua', 'O francês vê um ninho de galinha.', [
            ['un **nid-de-poule**', 'um buraco no asfalto'],
          ]),
        ],
      },
    }),
    s('gorge', 'noun', {
      definition: "partie du corps, à l'intérieur du cou",
      definitionPt: 'parte do corpo, dentro do pescoço',
      translationPt: 'garganta', english: 'throat', gender: 'f', topics: ['health'],
      examples: [
        x("J'ai mal à la ____.", 'gorge', 'Estou com dor de garganta.'),
        x('Un oiseau à la ____ rouge chante.', 'gorge', 'Um pássaro de garganta vermelha canta.'),
        x('La rivière passe dans des ____ profondes.', 'gorges', 'O rio passa por gargantas profundas.'),
      ],
      explanation: {
        lead: '**Gorge** é a garganta do corpo e a da montanha.',
        blocks: [
          block('Nó na garganta', 'A mesma imagem.', [
            ['la **gorge** serrée', 'com um nó na garganta'],
          ]),
        ],
      },
    }),
    s('érosion', 'noun', {
      definition: "travail lent de l'eau et du vent sur la pierre",
      definitionPt: 'trabalho lento da água e do vento sobre a pedra',
      translationPt: 'erosão', english: 'erosion', gender: 'f', topics: ['nature'],
      examples: [
        x("L'____ a dessiné ce rocher.", 'érosion', 'A erosão desenhou este rochedo.', 'pc'),
        x("L'____ mange la côte chaque hiver.", 'érosion', 'A erosão come a costa todo inverno.'),
        x("Rien n'arrête l'____.", 'érosion', 'Nada para a erosão.'),
      ],
      explanation: {
        lead: '**-sion** é o nosso "-são": érosion, décision.',
        blocks: [
          block('-sion = -são', 'O "s" entre vogais soa "z".', [
            ['une déci**sion**, une vi**sion**', 'uma deci**são**, uma vi**são**'],
          ]),
        ],
      },
    }),
    s('poids', 'noun', {
      definition: "ce qu'on lit sur la balance",
      definitionPt: 'o que se lê na balança',
      translationPt: 'peso', english: 'weight', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Le ____ du rocher est incroyable.', 'poids', 'O peso do rochedo é incrível.'),
        x("J'ai perdu du ____.", 'poids', 'Perdi peso.', 'pc'),
        x('Il soulève des ____ tous les matins.', 'poids', 'Ele levanta pesos toda manhã.'),
      ],
      explanation: {
        lead: '**Poids** soa "puá": o "d" e o "s" são mudos. Igual a **pois**, "ervilha", e **poix**.',
        blocks: [
          block('Engordar e emagrecer', 'Com a mesma palavra.', [
            ['prendre du **poids**', 'engordar'],
            ['perdre du **poids**', 'emagrecer'],
          ]),
        ],
      },
    }),
    s('épaisseur', 'noun', {
      definition: "mesure d'un mur ou d'un livre, de la face à l'arrière",
      definitionPt: 'medida de uma parede ou de um livro, da frente até atrás',
      translationPt: 'espessura, grossura', english: 'thickness', gender: 'f', topics: ['descriptions'],
      examples: [
        x("L'____ du mur est de deux mètres.", 'épaisseur', 'A espessura da parede é de dois metros.'),
        x("Quelle est l'____ de la glace ?", 'épaisseur', 'Qual é a espessura do gelo?'),
        x('Mets plusieurs ____ de vêtements.', 'épaisseurs', 'Vista várias camadas de roupa.', 'i'),
      ],
      explanation: {
        lead: 'Vem de **épais**. No frio, **des épaisseurs** são as camadas de roupa.',
        blocks: [
          block('As medidas', 'Todas femininas em -eur.', [
            ['la **profondeur**, la **hauteur**', 'a profundidade, a altura'],
          ]),
        ],
      },
    }),
    s('courbe', 'noun', {
      definition: 'ligne qui tourne',
      definitionPt: 'linha que vira',
      translationPt: 'curva', english: 'curve', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La plage forme une belle ____.', 'courbe', 'A praia forma uma bela curva.'),
        x('La ____ des prix monte.', 'courbe', 'A curva dos preços sobe.'),
        x("J'aime les ____ de cette route.", 'courbes', 'Gosto das curvas desta estrada.'),
      ],
      explanation: {
        lead: '**Courbe** é a curva do desenho e do gráfico. A da estrada é **un virage**.',
        blocks: [
          block('Curva: duas palavras', 'Papel ou volante.', [
            ['une **courbe**', 'uma curva (linha)'],
            ['un **virage** dangereux', 'uma curva perigosa'],
          ]),
        ],
      },
    }),
    s('angle', 'noun', {
      definition: 'point où deux lignes se rencontrent',
      definitionPt: 'ponto onde duas linhas se encontram',
      translationPt: 'ângulo, esquina', english: 'angle, corner', gender: 'm', topics: ['descriptions', 'places'],
      examples: [
        x('Prends la photo sous cet ____.', 'angle', 'Tire a foto deste ângulo.', 'i'),
        x("Le café est à l'____ de la rue.", 'angle', 'O café fica na esquina da rua.'),
        x('Un triangle a trois ____.', 'angles', 'Um triângulo tem três ângulos.'),
      ],
      explanation: {
        lead: '**Angle** é o ângulo e também a esquina.',
        blocks: [
          block('Esquina', 'Dois jeitos.', [
            ['au **coin** de la rue', 'na esquina'],
          ]),
        ],
      },
    }),
    s('base', 'noun', {
      definition: 'partie basse qui porte le reste',
      definitionPt: 'parte de baixo que sustenta o resto',
      translationPt: 'base', english: 'base', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ du rocher est très large.', 'base', 'A base do rochedo é muito larga.'),
        x('La farine est la ____ du pain.', 'base', 'A farinha é a base do pão.'),
        x('Tu as de bonnes ____ en français.', 'bases', 'Você tem uma boa base em francês.'),
      ],
      explanation: {
        lead: '**Base** é "base". No plural, **les bases** são o básico de um assunto.',
        blocks: [
          block('À base de', 'Na receita.', [
            ['un plat à **base** de riz', 'um prato à base de arroz'],
          ]),
        ],
      },
    }),
    s('merveille', 'noun', {
      definition: 'chose très belle qui étonne',
      definitionPt: 'coisa muito bonita que espanta',
      translationPt: 'maravilha', english: 'wonder', gender: 'f', topics: ['descriptions', 'feelings'],
      examples: [
        x('Ce rocher est une ____.', 'merveille', 'Este rochedo é uma maravilha.'),
        x('Quelle ____, ce gâteau !', 'merveille', 'Que maravilha, este bolo!'),
        x('Les sept ____ du monde.', 'merveilles', 'As sete maravilhas do mundo.'),
      ],
      explanation: {
        lead: '**Merveille**: "mer-véi". É a maravilha da Alice também.',
        blocks: [
          block('Alice', 'O título do livro.', [
            ['Alice au pays des **merveilles**', 'Alice no País das Maravilhas'],
          ]),
        ],
      },
    }),
    s('visiteur', 'noun', {
      definition: 'personne qui vient voir un lieu',
      definitionPt: 'pessoa que vem ver um lugar',
      translationPt: 'visitante', english: 'visitor', gender: 'm', topics: ['people', 'transport'],
      examples: [
        x('Les ____ arrivent à marée basse.', 'visiteurs', 'Os visitantes chegam na maré baixa.'),
        x('Chaque ____ reçoit un plan.', 'visiteur', 'Cada visitante recebe um mapa.'),
        x('Un ____ a oublié son chapeau.', 'visiteur', 'Um visitante esqueceu o chapéu.', 'pc'),
      ],
      explanation: {
        lead: '**Visiteur** é quem visita um lugar. Visita em casa são **des invités**.',
        blocks: [
          block('Verbo com cuidado', 'Visitar gente é outro verbo.', [
            ['**visiter** un musée', 'visitar um museu'],
            ['**rendre visite à** un ami', 'visitar um amigo'],
          ]),
        ],
      },
    }),
    s('barrière', 'noun', {
      definition: 'objet qui empêche de passer',
      definitionPt: 'objeto que impede de passar',
      translationPt: 'barreira, cerca', english: 'barrier, fence', gender: 'f', topics: ['places'],
      examples: [
        x('Ne passez pas la ____ !', 'barrière', 'Não passem da cerca!', 'i'),
        x('La ____ de la langue disparaît.', 'barrière', 'A barreira da língua desaparece.'),
        x('Des ____ protègent les nids.', 'barrières', 'Cercas protegem os ninhos.'),
      ],
      explanation: {
        lead: '**Barrière** é "barreira": -ière é o nosso "-eira".',
        blocks: [
          block('-ière = -eira', 'Outra chave.', [
            ['la rivi**ère**, la premi**ère**', 'a rib**eira**, a prim**eira**'],
          ]),
        ],
      },
    }),
    s('caméra', 'noun', {
      definition: 'appareil pour filmer',
      definitionPt: 'aparelho para filmar',
      translationPt: 'câmera, filmadora', english: 'video camera', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ filme les nids jour et nuit.', 'caméra', 'A câmera filma os ninhos dia e noite.'),
        x('Souris à la ____ !', 'caméra', 'Sorria para a câmera!', 'i'),
        x('Il y a des ____ partout.', 'caméras', 'Tem câmeras em todo lugar.'),
      ],
      explanation: {
        lead: 'Falso amigo: **caméra** só filma. A de fotos é **un appareil photo**.',
        blocks: [
          block('Foto ou vídeo?', 'O francês separa.', [
            ['une **caméra**', 'uma filmadora'],
            ['un **appareil photo**', 'uma máquina fotográfica'],
          ]),
        ],
      },
    }),
    s('trace', 'noun', {
      definition: "marque laissée par quelqu'un ou quelque chose",
      definitionPt: 'marca deixada por alguém ou alguma coisa',
      translationPt: 'rastro, vestígio', english: 'trace', gender: 'f', topics: ['nature'],
      examples: [
        x('Des ____ de pas traversent la plage.', 'traces', 'Pegadas atravessam a praia.'),
        x('Il a disparu sans laisser de ____.', 'trace', 'Ele desapareceu sem deixar rastro.', 'pc'),
        x("On suit la ____ de l'animal.", 'trace', 'A gente segue o rastro do animal.'),
      ],
      explanation: {
        lead: '**Trace** é o rastro. **Des traces de pas** são pegadas.',
        blocks: [
          block('Na embalagem', 'Aviso para alérgicos.', [
            ['peut contenir des **traces** de noix', 'pode conter traços de nozes'],
          ]),
        ],
      },
    }),
    s('matière', 'noun', {
      definition: "ce qui compose les choses ; aussi, cours à l'école",
      definitionPt: 'aquilo de que as coisas são feitas; também, aula na escola',
      translationPt: 'matéria, material', english: 'material, subject', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La pierre est une ____ vivante, pour lui.', 'matière', 'A pedra é uma matéria viva, para ele.'),
        x("Ma ____ préférée, c'est l'histoire.", 'matière', 'A minha matéria preferida é história.'),
        x('Ces ____ viennent de la mer.', 'matières', 'Estas matérias vêm do mar.'),
      ],
      explanation: {
        lead: '**Matière** é "matéria": a do universo e a da escola.',
        blocks: [
          block('Em matéria de', 'Igual ao português.', [
            ['en **matière** de cuisine', 'em matéria de cozinha'],
          ]),
        ],
      },
    }),
    s('masse', 'noun', {
      definition: 'grande quantité ou gros volume',
      definitionPt: 'grande quantidade ou grande volume',
      translationPt: 'massa', english: 'mass', gender: 'f', topics: ['descriptions'],
      examples: [
        x("Une ____ de pierre sort de l'eau.", 'masse', 'Uma massa de pedra sai da água.'),
        x('Le tourisme de ____ fatigue le village.', 'masse', 'O turismo de massa cansa a vila.'),
        x("De grandes ____ d'air froid arrivent.", 'masses', 'Grandes massas de ar frio chegam.'),
      ],
      explanation: {
        lead: '**Masse** é massa de volume. A de comer são **les pâtes**, e a de bolo, **la pâte**.',
        blocks: [
          block('Massa: três palavras', 'Física, macarrão, bolo.', [
            ["la **masse** d'un objet", 'a massa de um objeto'],
            ['des **pâtes** à la tomate', 'macarrão com tomate'],
            ['la **pâte** à pizza', 'a massa de pizza'],
          ]),
        ],
      },
    }),
    s('goéland', 'noun', {
      definition: 'grand oiseau de mer blanc et gris',
      definitionPt: 'ave marinha grande, branca e cinza',
      translationPt: 'gaivotão', english: 'seagull', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ a volé mes frites !', 'goéland', 'Um gaivotão roubou as minhas batatas fritas!', 'pc'),
        x('Les ____ crient toute la journée.', 'goélands', 'Os gaivotões gritam o dia todo.'),
        x("Ce ____ n'a peur de personne.", 'goéland', 'Este gaivotão não tem medo de ninguém.'),
      ],
      explanation: {
        lead: '**Goéland** é a gaivota grande; a pequena é **une mouette**.',
        blocks: [
          block('Duas gaivotas', 'A pequena ri, a grande rouba.', [
            ['une **mouette**', 'uma gaivota pequena'],
          ]),
        ],
      },
    }),
    s('pic', 'noun', {
      definition: "sommet pointu d'une montagne",
      definitionPt: 'cume pontudo de uma montanha',
      translationPt: 'pico', english: 'peak', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ est couvert de neige.', 'pic', 'O pico está coberto de neve.'),
        x('Des ____ entourent le village.', 'pics', 'Picos cercam a vila.'),
        x("C'est le ____ de la saison.", 'pic', 'É o pico da temporada.'),
      ],
      explanation: {
        lead: '**Pic** é o pico. **À pic** é "na vertical" e também "bem na hora".',
        blocks: [
          block('Bem na hora', 'Expressão boa.', [
            ['tu tombes à **pic** !', 'você chega bem na hora!'],
          ]),
        ],
      },
    }),
    s('vertigineux', 'adjective', {
      definition: "si haut qu'on a la tête qui tourne",
      definitionPt: 'tão alto que a cabeça roda',
      translationPt: 'vertiginoso', english: 'dizzying', topics: ['descriptions'],
      examples: [
        x('La vue du sommet est ____.', 'vertigineuse', 'A vista do cume é vertiginosa.'),
        x('Les prix montent à une vitesse ____.', 'vertigineuse', 'Os preços sobem numa velocidade vertiginosa.'),
        x('Un escalier ____ monte au phare.', 'vertigineux', 'Uma escada vertiginosa sobe ao farol.'),
      ],
      explanation: {
        lead: 'Vem de **vertige**. No feminino, **vertigineuse**.',
        blocks: [
          block('Família da tontura', 'Substantivo e adjetivo.', [
            ["j'ai le **vertige**", 'estou com vertigem'],
          ]),
        ],
      },
    }),
    s('creux', 'adjective', {
      definition: "vide à l'intérieur",
      definitionPt: 'vazio por dentro',
      translationPt: 'oco, fundo', english: 'hollow', topics: ['descriptions'],
      antonym: ['plein', 'cheio'],
      examples: [
        x('Le tronc est ____.', 'creux', 'O tronco é oco.'),
        x("J'ai le ventre ____.", 'creux', 'Estou de barriga vazia.'),
        x('Son discours était ____.', 'creux', 'O discurso dele era vazio.', 'im'),
      ],
      explanation: {
        lead: '**Creux** vira **creuse** no feminino. O verbo é **creuser**.',
        blocks: [
          block('Baixa temporada', 'As horas vazias.', [
            ['les heures **creuses**', 'os horários de pouco movimento'],
          ]),
        ],
      },
    }),
    s('frappant', 'adjective', {
      definition: "qui attire tout de suite l'attention",
      definitionPt: 'que chama logo a atenção',
      translationPt: 'impressionante, marcante', english: 'striking', topics: ['descriptions'],
      examples: [
        x('La ressemblance est ____ !', 'frappante', 'A semelhança é impressionante!'),
        x("Le plus ____, c'est le silence.", 'frappant', 'O mais marcante é o silêncio.'),
        x('Il a donné des exemples ____.', 'frappants', 'Ele deu exemplos marcantes.', 'pc'),
      ],
      explanation: {
        lead: 'Vem de **frapper**, "bater": bate nos olhos de quem vê.',
        blocks: [
          block('Bater na porta', 'O verbo.', [
            ['on **frappe** à la porte', 'estão batendo na porta'],
          ]),
        ],
      },
    }),
    s('calcaire', 'noun', {
      definition: 'pierre claire, faite de vieux coquillages',
      definitionPt: 'pedra clara, feita de conchas antigas',
      translationPt: 'calcário', english: 'limestone', gender: 'm', topics: ['nature'],
      examples: [
        x('Le rocher est en ____.', 'calcaire', 'O rochedo é de calcário.'),
        x("Il y a du ____ dans l'eau.", 'calcaire', 'Tem calcário na água.'),
        x("Ces ____ ont 375 millions d'années.", 'calcaires', 'Estes calcários têm 375 milhões de anos.'),
      ],
      explanation: {
        lead: '**Calcaire** é o calcário da pedra e o que entope a cafeteira.',
        blocks: [
          block('Na cozinha', 'Problema de chaleira.', [
            ['une bouilloire pleine de **calcaire**', 'uma chaleira cheia de calcário'],
          ]),
        ],
      },
    }),
    s('massif', 'adjective', {
      definition: 'gros, lourd et plein',
      definitionPt: 'grande, pesado e cheio',
      translationPt: 'maciço', english: 'massive, solid', topics: ['descriptions'],
      examples: [
        x('La table est en bois ____.', 'massif', 'A mesa é de madeira maciça.'),
        x("Une porte ____ ferme l'église.", 'massive', 'Uma porta maciça fecha a igreja.'),
        x('On attend une arrivée ____ de touristes.', 'massive', 'Espera-se uma chegada em massa de turistas.'),
      ],
      explanation: {
        lead: '**Massif** é "maciço". Também é um conjunto de montanhas.',
        blocks: [
          block('Ouro maciço', 'A mesma ideia.', [
            ["de l'or **massif**", 'ouro maciço'],
          ]),
        ],
      },
    }),
    s('célibataire', 'adjective', {
      definition: "qui n'est pas marié",
      definitionPt: 'que não é casado',
      translationPt: 'solteiro', english: 'single', topics: ['people'],
      antonym: ['marié', 'casado'],
      examples: [
        x('Il est ____ depuis toujours.', 'célibataire', 'Ele é solteiro desde sempre.'),
        x('Mes deux sœurs sont ____.', 'célibataires', 'As minhas duas irmãs são solteiras.'),
        x('Une mère ____ élève seule ses enfants.', 'célibataire', 'Uma mãe solteira cria os filhos sozinha.'),
      ],
      explanation: {
        lead: '**Célibataire** lembra "celibato", mas é só "solteiro".',
        blocks: [
          block('Estado civil', 'As caixinhas do formulário.', [
            ['**célibataire**, **marié**, **divorcé**', 'solteiro, casado, divorciado'],
          ]),
        ],
      },
    }),
    s('têtu', 'adjective', {
      definition: "qui ne change jamais d'avis",
      definitionPt: 'que nunca muda de opinião',
      translationPt: 'teimoso', english: 'stubborn', topics: ['descriptions', 'people'],
      examples: [
        x('Tu es ____ comme une mule !', 'têtu', 'Você é teimoso como uma mula!'),
        x('Ma grand-mère est très ____.', 'têtue', 'A minha avó é muito teimosa.'),
        x('Les goélands sont ____.', 'têtus', 'Os gaivotões são teimosos.'),
      ],
      explanation: {
        lead: '**Têtu** vem de **tête**, "cabeça": cabeçudo.',
        blocks: [
          block('Cabeça dura', 'O português também vê a cabeça.', [
            ['quelle **tête** de mule !', 'que cabeça dura!'],
          ]),
        ],
      },
    }),
    s('entier', 'adjective', {
      definition: 'complet, sans rien qui manque',
      definitionPt: 'completo, sem nada faltando',
      translationPt: 'inteiro', english: 'whole', topics: ['descriptions'],
      synonyms: { complet: 'completo' },
      examples: [
        x("J'ai mangé le gâteau ____.", 'entier', 'Comi o bolo inteiro.', 'pc'),
        x('Le monde ____ connaît ce rocher.', 'entier', 'O mundo inteiro conhece este rochedo.'),
        x("La colonie ____ s'envole.", 'entière', 'A colônia inteira levanta voo.'),
      ],
      explanation: {
        lead: '**Entier** vira **entière**. Leite integral é **du lait entier**.',
        blocks: [
          block('Integral', 'No mercado.', [
            ['du lait **entier**', 'leite integral'],
          ]),
        ],
      },
    }),
    s('double', 'adjective', {
      definition: 'deux fois plus grand ou deux fois répété',
      definitionPt: 'duas vezes maior ou repetido duas vezes',
      translationPt: 'duplo', english: 'double', topics: ['descriptions'],
      antonym: ['simple', 'simples'],
      examples: [
        x('Je voudrais un café ____.', 'double', 'Eu queria um café duplo.', 'c'),
        x('La rue est à ____ sens.', 'double', 'A rua é de mão dupla.'),
        x('Il mène une ____ vie.', 'double', 'Ele leva uma vida dupla.'),
      ],
      explanation: {
        lead: '**Double** é "duplo". **Le double** é "o dobro".',
        blocks: [
          block('O dobro', 'O substantivo.', [
            ['ça coûte le **double**', 'custa o dobro'],
          ]),
        ],
      },
    }),
    s('image', 'noun', {
      definition: "dessin, photo ou ce qu'on voit",
      definitionPt: 'desenho, foto ou o que se vê',
      translationPt: 'imagem', english: 'picture, image', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Cette ____ a fait le tour du monde.', 'image', 'Esta imagem rodou o mundo.', 'pc'),
        x("L'____ n'est pas claire.", 'image', 'A imagem não está nítida.'),
        x('Elle colle des ____ dans son cahier.', 'images', 'Ela cola figurinhas no caderno.'),
      ],
      explanation: {
        lead: '**Image** é "imagem": -age é o nosso "-agem", mas quase sempre masculino.',
        blocks: [
          block('-age = -agem', '"Image" é uma das poucas femininas.', [
            ['**un** voyage, **un** message', 'uma viagem, uma mensagem'],
            ['**une** image, **une** plage', 'uma imagem, uma praia'],
          ]),
        ],
      },
    }),
    s('zone', 'noun', {
      definition: "partie d'un lieu avec une fonction",
      definitionPt: 'parte de um lugar com uma função',
      translationPt: 'zona, área', english: 'area, zone', gender: 'f', topics: ['places'],
      examples: [
        x('Cette ____ est interdite.', 'zone', 'Esta área é proibida.'),
        x('On est dans une ____ sans réseau.', 'zone', 'A gente está numa área sem sinal.'),
        x('Les ____ rouges sont dangereuses.', 'zones', 'As áreas vermelhas são perigosas.'),
      ],
      explanation: {
        lead: '**Zone** é "zona" ou "área". O "o" é fechado, "zôn".',
        blocks: [
          block('Na estrada', 'Uma placa comum.', [
            ['**zone** de travaux', 'área de obras'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Ça se voit', {
      definition: 'pour une chose très claire',
      definitionPt: 'Você nota que ele ama aquelas aves.',
      translationPt: 'dá para ver, nota-se', english: 'You can tell', topics: ['communication'],
      example: { text: 'Vous aimez vos oiseaux, ça se ____.', answer: 'voit', wrong: ['vois', 'vu', 'voir'], pt: 'O senhor ama as suas aves, dá para ver.' },
      explanation: {
        lead: '"Isso se vê". Do mesmo jeito: **ça se fait**, "isso se faz".',
        blocks: [
          block('Ça se + verbo', 'Um molde útil.', [
            ['ça se **mange** ?', 'isso se come?'],
            ['ça se **dit** comment ?', 'como se diz isso?'],
          ]),
        ],
      },
    }),
    p('Il ne reste plus que', {
      definition: 'quand presque tout a disparu',
      definitionPt: 'O arco caiu, e agora só tem um.',
      translationPt: 'só resta', english: "There's only one left", topics: ['descriptions'],
      example: { text: 'Il ne reste ____ que ma patience.', answer: 'plus', wrong: ['pas', 'moins', 'peu'], pt: 'Só resta a minha paciência.' },
      explanation: {
        lead: '**Ne… plus que** é "não… mais que": só sobrou isso.',
        blocks: [
          block('Só', 'O irmão mais simples.', [
            ['il **ne** reste **que** deux nids', 'só restam dois ninhos'],
          ]),
        ],
      },
    }),
    p('Ça ne tient pas debout', {
      definition: 'pour une histoire impossible à croire',
      definitionPt: 'O homem diz que o rochedo fala à noite.',
      translationPt: 'isso não faz sentido nenhum', english: "That doesn't hold up", topics: ['communication'],
      example: { text: 'Un rocher qui parle ? Ça ne tient pas ____ !', answer: 'debout', wrong: ['assis', 'début', 'dehors'], pt: 'Um rochedo que fala? Isso não faz sentido nenhum!' },
      explanation: {
        lead: '"Isso não fica em pé": a história cai sozinha.',
        blocks: [
          block('De pé', 'A palavra literal.', [
            ['reste **debout**', 'fique de pé'],
          ]),
        ],
      },
    }),
    p('On verra bien', {
      definition: "pour attendre la suite sans s'inquiéter",
      definitionPt: 'Ninguém sabe se o barco sai com esse vento.',
      translationPt: 'vamos ver', english: "We'll see", topics: ['communication', 'time'],
      example: { text: 'Le bateau partira ? On ____ bien.', answer: 'verra', wrong: ['voit', 'vraiment', 'verrai'], pt: 'O barco vai sair? Vamos ver.' },
      explanation: {
        lead: '**Verra** é o futuro de **voir**. O **bien** aqui só dá calma.',
        blocks: [
          block('Viver para ver', 'O provérbio.', [
            ['qui vivra **verra**', 'quem viver verá'],
          ]),
        ],
      },
    }),
    p('Ça me dépasse', {
      definition: 'pour une chose impossible à comprendre',
      definitionPt: 'Você não entende como alguém conta sessenta mil aves.',
      translationPt: 'está além do que eu entendo', english: "It's beyond me", topics: ['communication'],
      example: { text: 'Compter des oiseaux pendant cinquante ans, ça me ____ !', answer: 'dépasse', wrong: ['dépense', 'passe', 'déplace'], pt: 'Contar aves durante cinquenta anos, isso está além do que eu entendo!' },
      explanation: {
        lead: '**Dépasser** é "ultrapassar": a coisa passa por cima da cabeça.',
        blocks: [
          block('Não entendo', 'Do simples ao forte.', [
            ['je ne **comprends** pas', 'não entendo'],
          ]),
        ],
      },
    }),
    p('À marée basse', {
      definition: "quand la mer s'est retirée",
      definitionPt: 'Você quer ir a pé até o rochedo.',
      translationPt: 'na maré baixa', english: 'At low tide', topics: ['nature', 'time'],
      example: { text: 'On peut y aller à pied à marée ____.', answer: 'basse', wrong: ['base', 'haut', 'passe'], pt: 'Dá para ir a pé na maré baixa.' },
      explanation: {
        lead: '**Marée** é "maré". Baixa é **basse**, alta é **haute**.',
        blocks: [
          block('Preamar', 'O contrário.', [
            ['à marée **haute**', 'na maré alta'],
          ]),
        ],
      },
    }),
    p('Et alors ?', {
      definition: "pour dire que ce n'est pas important",
      definitionPt: 'O gaivotão roubou o sanduíche, e o homem dá de ombros.',
      translationPt: 'e daí?', english: 'So what?', topics: ['communication'],
      example: { text: 'Il pleut ? Et ____ ? On sort quand même !', answer: 'alors', wrong: ['encore', 'après', 'aussi'], pt: 'Está chovendo? E daí? A gente sai assim mesmo!' },
      explanation: {
        lead: 'Com amigos, é "e daí?". O tom decide: curioso ou atrevido.',
        blocks: [
          block('E aí, o que aconteceu?', 'Com voz de curiosidade.', [
            ['et **alors**, raconte !', 'e aí, conte!'],
          ]),
        ],
      },
    }),
    p('Bref', {
      definition: 'pour finir vite une longue histoire',
      definitionPt: 'Você já falou dez minutos e quer resumir.',
      translationPt: 'enfim, resumindo', english: 'Long story short', topics: ['communication'],
      example: { text: '____, le goéland a mangé mon repas.', answer: 'Bref', wrong: ['Brève', 'Presque', 'Après'], pt: 'Resumindo, o gaivotão comeu a minha refeição.' },
      explanation: {
        lead: '**Bref** corta a conversa. É "breve" virando ponto final.',
        blocks: [
          block('Mais longo', 'A versão completa.', [
            ['en **bref**', 'em resumo'],
          ]),
        ],
      },
    }),
    p("Ce n'est pas mon truc", {
      definition: "pour une activité qu'on n'aime pas trop",
      definitionPt: 'Convidam você para escalar a falésia.',
      translationPt: 'não é a minha praia', english: "It's not my thing", topics: ['communication'],
      example: { text: "L'escalade ? Ce n'est pas mon ____.", answer: 'truc', wrong: ['trou', 'tour', 'sac'], pt: 'Escalada? Não é a minha praia.' },
      explanation: {
        lead: '**Truc** é "negócio, coisa", a palavra que salva quando falta outra.',
        blocks: [
          block('O coringa', 'Quando some a palavra.', [
            ["c'est quoi, ce **truc** ?", 'o que é esse negócio?'],
          ]),
        ],
      },
    }),
    p('Mine de rien', {
      definition: "sans en avoir l'air",
      definitionPt: 'Ele parece distraído, mas já contou tudo.',
      translationPt: 'como quem não quer nada', english: 'Without seeming to', topics: ['communication'],
      example: { text: 'Mine de ____, il a tout entendu.', answer: 'rien', wrong: ['bien', 'riz', 'loin'], pt: 'Como quem não quer nada, ele ouviu tudo.' },
      explanation: {
        lead: '**Mine** é a cara, a expressão: com cara de nada.',
        blocks: [
          block('Boa cara', 'A palavra sozinha.', [
            ['tu as bonne **mine** !', 'você está com uma cara boa!'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('perce-goeland', 'Le voleur de frites', {
      cefr: 'B1',
      summaryPt: 'Na praia: o gaivotão ladrão, a chuva e o "e daí?"',
      topics: ['food', 'animals'],
      dialogue: {
        scene: 'Tu manges des frites sur la plage, et une vendeuse rit.',
        scenePt: 'Você come batata frita na praia, e uma vendedora ri.',
        partner: { name: 'Ginette, vendeuse de frites', icon: '🍟' },
        turns: [
          { speaker: 'them', text: 'Attention à votre repas, monsieur !', pt: 'Cuidado com a sua comida, senhor!' },
          { speaker: 'you', text: 'Trop tard ! Un ____ a volé mes frites !', answer: 'goéland', wrong: ['goélands', 'géant', 'goût'], pt: 'Tarde demais! Um gaivotão roubou as minhas batatas fritas!' },
          { speaker: 'them', text: "C'est Napoléon. Il vient chaque jour à midi.", pt: 'É o Napoleão. Ele vem todo dia ao meio-dia.' },
          { speaker: 'you', text: "Ce ____ n'a peur de personne.", answer: 'goéland', wrong: ['goélands', 'géant', 'goût'], pt: 'Este gaivotão não tem medo de ninguém.' },
          { speaker: 'them', text: "Même pas de mon mari ! Je vous en donne d'autres ?", pt: 'Nem do meu marido! Quer mais algumas?' },
          { speaker: 'you', text: "Oui, s'il vous plaît. C'est combien ?", pt: 'Quero, por favor. Quanto é?', wrong: ["Oui, s'il vous plaît. Combien est ?", "Oui, s'il vous plaît. C'est quanto ?", "Oui, s'il vous plaît. Combien c'est que ?"] },
          { speaker: 'them', text: "Rien du tout, c'est Napoléon qui paie. Oh, une goutte !", pt: 'Nada, quem paga é o Napoleão. Ih, uma gota!' },
          { speaker: 'you', text: 'Il pleut ? Et ____ ? On sort quand même !', answer: 'alors', wrong: ['encore', 'après', 'aussi'], pt: 'Está chovendo? E daí? A gente sai assim mesmo!' },
          { speaker: 'them', text: "J'aime votre courage ! Vous allez voir le rocher ?", pt: 'Gosto da sua coragem! Vai ver o rochedo?' },
          { speaker: 'you', text: 'Oui. On peut y aller à pied à marée ____.', answer: 'basse', wrong: ['base', 'haut', 'passe'], pt: 'Vou. Dá para ir a pé na maré baixa.' },
          { speaker: 'them', text: "Alors courez ! L'eau monte dans une heure.", pt: 'Então corra! A água sobe em uma hora.' },
        ],
      },
    }),
    frenchDialogue('perce-guide', 'La pierre et la mer', {
      cefr: 'B1',
      summaryPt: 'Ao pé do rochedo: o calcário, o arco que caiu e o peso',
      topics: ['nature', 'descriptions'],
      dialogue: {
        scene: "Une jeune guide explique l'histoire du rocher.",
        scenePt: 'Uma jovem guia explica a história do rochedo.',
        partner: { name: 'Mirabelle, guide', icon: '🧕🏼' },
        turns: [
          { speaker: 'them', text: 'Touchez la pierre ! Vous savez en quoi elle est ?', pt: 'Toque na pedra! Sabe de que ela é?' },
          { speaker: 'you', text: 'Oui, le rocher est en ____.', answer: 'calcaire', wrong: ['calcaires', 'cascade', 'capitaine'], pt: 'Sei, o rochedo é de calcário.' },
          { speaker: 'them', text: "Bravo ! Et le trou, qui l'a fait ?", pt: 'Parabéns! E o buraco, quem fez?' },
          { speaker: 'you', text: 'Facile : la mer a ____ le rocher.', answer: 'percé', wrong: ['percions', 'percent', 'percer'], pt: 'Fácil: o mar furou o rochedo.' },
          { speaker: 'them', text: "Pendant des milliers d'années. Avant, il y en avait un autre.", pt: 'Durante milhares de anos. Antes, havia outro.' },
          { speaker: 'you', text: "Je l'ai lu : une arche s'est ____ en 1845.", answer: 'écroulée', wrong: ['écroulent', 'écroule', 'écrouler'], pt: 'Eu li: um arco desabou em 1845.' },
          { speaker: 'them', text: 'Exact, un matin de juin. Quel bruit !', pt: 'Exato, numa manhã de junho. Que barulho!' },
          { speaker: 'you', text: 'Et ce gros morceau tombera aussi ?', pt: 'E esse pedaço grande vai cair também?', wrong: ['Et ce gros morceau tomberas aussi ?', 'Et cette gros morceau tombera aussi ?', 'Et ce gros morceau va tombera aussi ?'] },
          { speaker: 'them', text: "Un jour, oui. Pas ce matin, j'espère !", pt: 'Um dia, vai. Hoje não, espero!' },
          { speaker: 'you', text: "Rien n'arrête l'____.", answer: 'érosion', wrong: ['érosions', 'exposition', 'erreur'], pt: 'Nada para a erosão.' },
          { speaker: 'them', text: 'Rien. Alors profitez de la photo !', pt: 'Nada. Então aproveite a foto!' },
        ],
      },
    }),
    frenchDialogue('perce-photo', 'Sous le bon angle', {
      cefr: 'B1',
      summaryPt: 'Na vista: a câmera, o ângulo e a semelhança',
      topics: ['hobbies', 'places'],
      dialogue: {
        scene: "Un photographe amateur te demande de l'aide.",
        scenePt: 'Um fotógrafo amador pede a sua ajuda.',
        partner: { name: 'Maurice, photographe du dimanche', icon: '🧑🏼‍🦳' },
        turns: [
          { speaker: 'them', text: 'Pardon, vous pouvez me prendre avec le rocher ?', pt: 'Com licença, pode tirar uma foto minha com o rochedo?' },
          { speaker: 'you', text: 'Bien sûr. Souris à la ____ !', answer: 'caméra', wrong: ['caméras', 'café', 'cadeau'], pt: 'Claro. Sorria para a câmera!' },
          { speaker: 'them', text: 'Je souris ! Et mon profil, il ressemble au rocher, non ?', pt: 'Estou sorrindo! E o meu perfil, parece o rochedo, não?' },
          { speaker: 'you', text: 'Oh ! La ressemblance est ____ !', answer: 'frappante', wrong: ['frappant', 'frappants', 'fromage'], pt: 'Ah! A semelhança é impressionante!' },
          { speaker: 'them', text: "Ma femme dit que c'est le nez. Montrez-moi !", pt: 'A minha mulher diz que é o nariz. Me mostre!' },
          { speaker: 'you', text: "Attendez... L'____ n'est pas claire.", answer: 'image', wrong: ['images', 'immeuble', 'imagination'], pt: 'Espere... A imagem não está nítida.' },
          { speaker: 'them', text: 'Alors on recommence. Un peu plus à gauche ?', pt: 'Então vamos de novo. Um pouco mais à esquerda?' },
          { speaker: 'you', text: 'Non. Prends la photo sous cet ____.', answer: 'angle', wrong: ['angles', 'année', 'ancre'], pt: 'Não. Tire a foto deste ângulo.' },
          { speaker: 'them', text: 'Vous êtes un professionnel ! Je recule encore ?', pt: 'Você é um profissional! Recuo mais?' },
          { speaker: 'you', text: 'Non ! ____, le goéland a mangé mon repas.', answer: 'Bref', wrong: ['Brève', 'Presque', 'Après'], pt: 'Não! Resumindo, o gaivotão comeu a minha refeição.' },
          { speaker: 'them', text: 'Mes frites ! Revenez, voleur !', pt: 'As minhas batatas! Volte aqui, ladrão!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Hyacinthe compte ses oiseaux et n'aime pas être interrompu.",
      scenePt: 'O Hyacinthe conta as aves dele e não gosta de ser interrompido.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Quarante mille huit cent douze... Chut ! Quarante mille...', pt: 'Quarenta mil oitocentas e doze... Psiu! Quarenta mil...' },
        { speaker: 'you', text: 'Pardon ! En quoi ____ votre travail ?', answer: 'consiste', wrong: ['consistent', 'consister', 'consistons'], pt: 'Desculpe! Em que consiste o seu trabalho?' },
        { speaker: 'them', text: "Je compte. Voilà, j'ai perdu ! On recommence à un.", pt: 'Eu conto. Pronto, me perdi! Vamos recomeçar do um.' },
        { speaker: 'you', text: 'Depuis 1974 ? Compter des oiseaux pendant cinquante ans, ça me ____ !', answer: 'dépasse', wrong: ['dépense', 'passe', 'déplace'], pt: 'Desde 1974? Contar aves durante cinquenta anos, isso está além do que eu entendo!' },
        { speaker: 'them', text: "Quelqu'un doit le faire. Vous voyez les nids ?", pt: 'Alguém tem que fazer. Está vendo os ninhos?' },
        { speaker: 'you', text: "Oui. Des milliers d'oiseaux ____ ici.", answer: 'nichent', wrong: ['nichions', 'niche', 'nicher'], pt: 'Estou. Milhares de aves fazem ninho aqui.' },
        { speaker: 'them', text: 'Soixante mille ! Et la nuit, savez-vous comment ils font ?', pt: 'Sessenta mil! E à noite, sabe como eles fazem?' },
        { speaker: 'you', text: 'Les oiseaux dorment en ____ serrés.', answer: 'rangs', wrong: ['rang', 'rames', 'sangs'], pt: 'As aves dormem em fileiras apertadas.' },
        { speaker: 'them', text: 'Comme des soldats. Tenez, regardez dans ce trou.', pt: 'Como soldados. Tome, olhe neste buraco.' },
        { speaker: 'you', text: 'Oh, il y a trois œufs dans le ____.', answer: 'nid', wrong: ['nids', 'nuit', 'pied'], pt: 'Ah, tem três ovos no ninho.' },
        { speaker: 'them', text: 'Ne touchez à rien ! Et ce petit, là ?', pt: 'Não toque em nada! E este pequeno, ali?' },
        { speaker: 'you', text: 'Il est drôle. Le bébé a encore des ____ grises.', answer: 'plumes', wrong: ['plume', 'pluies', 'plages'], pt: 'É engraçado. O filhote ainda tem penas cinzas.' },
        { speaker: 'them', text: "Il volera en septembre. Vous voulez entrer dans l'enclos ?", pt: 'Ele vai voar em setembro. Quer entrar no cercado?' },
        { speaker: 'you', text: 'Non, cette ____ est interdite.', answer: 'zone', wrong: ['zones', 'monde', 'tonne'], pt: 'Não, esta área é proibida.' },
        { speaker: 'them', text: "Enfin quelqu'un qui sait lire ! Vous avez soif ?", pt: 'Finalmente alguém que sabe ler! Está com sede?' },
        { speaker: 'you', text: 'Un peu. Je voudrais un café ____.', answer: 'double', wrong: ['doubles', 'doué', 'douleur'], pt: 'Um pouco. Eu queria um café duplo.' },
        { speaker: 'them', text: 'Du café ? Ici, on boit du thé et on compte !', pt: 'Café? Aqui a gente toma chá e conta!' },
      ],
    },
    {
      scene: 'Hyacinthe te raconte une légende que personne ne croit.',
      scenePt: 'O Hyacinthe conta a você uma lenda em que ninguém acredita.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Asseyez-vous. Cette nuit, le rocher va parler.', pt: 'Sente-se. Esta noite, o rochedo vai falar.' },
        { speaker: 'you', text: 'Un rocher qui parle ? Ça ne tient pas ____ !', answer: 'debout', wrong: ['assis', 'début', 'dehors'], pt: 'Um rochedo que fala? Isso não faz sentido nenhum!' },
        { speaker: 'them', text: "Il parle, je l'ai entendu ! Il connaît tous les secrets.", pt: 'Ele fala, eu ouvi! Conhece todos os segredos.' },
        { speaker: 'you', text: "Je sais que Une ____ parle d'un bateau fantôme.", answer: 'légende', wrong: ['légendes', 'légume', 'lettre'], pt: 'Eu sei que Uma lenda fala de um navio fantasma.' },
        { speaker: 'them', text: 'Celle-là est fausse. La mienne est vraie. Regardez là-haut !', pt: 'Essa é falsa. A minha é verdadeira. Olhe lá em cima!' },
        { speaker: 'you', text: 'Oh non ! Un ____ a volé mes frites !', answer: 'goéland', wrong: ['goélands', 'goélette', 'gobelet'], pt: 'Ah, não! Um gaivotão roubou as minhas batatas fritas!' },
        { speaker: 'them', text: "C'est un message ! Il dit qu'il va pleuvoir.", pt: 'É uma mensagem! Diz que vai chover.' },
        { speaker: 'you', text: 'Le bateau partira ? On ____ bien.', answer: 'verra', wrong: ['voit', 'vraiment', 'verrai'], pt: 'O barco vai sair? Vamos ver.' },
        { speaker: 'them', text: "Vous ne me croyez pas. Pourtant, j'ai des preuves.", pt: 'Você não acredita em mim. E olhe que tenho provas.' },
        { speaker: 'you', text: 'Montrez-les ! Laissez-moi ____ cette plume.', answer: 'examiner', wrong: ['examinons', 'examinez', 'examinions'], pt: 'Mostre! Me deixe examinar esta pena.' },
        { speaker: 'them', text: 'Attention, elle a cent ans. Alors ?', pt: 'Cuidado, tem cem anos. E então?' },
        { speaker: 'you', text: "Ce n'est pas ____ vrai.", answer: 'forcément', wrong: ['légèrement', 'brusquement', 'ensemble'], pt: 'Não é necessariamente verdade.' },
        { speaker: 'them', text: 'Tête de goéland ! Et les pas dans le sable, ce matin ?', pt: 'Cabeça de gaivotão! E os passos na areia, hoje de manhã?' },
        { speaker: 'you', text: 'Des ____ de pas traversent la plage. Ce sont les vôtres !', answer: 'traces', wrong: ['trace', 'trajets', 'trains'], pt: 'Pegadas atravessam a praia. São as suas!' },
        { speaker: 'them', text: 'Peut-être... Et si je dis que je ne dors jamais ?', pt: 'Talvez... E se eu disser que eu nunca durmo?' },
        { speaker: 'you', text: 'Tu es ____ comme une mule !', answer: 'têtu', wrong: ['têtue', 'têtus', 'tête'], pt: 'Você é teimoso como uma mula!' },
        { speaker: 'them', text: "C'est le plus beau compliment de l'été !", pt: 'É o elogio mais bonito do verão!' },
      ],
    },
    {
      scene: 'Le vent se lève, et Hyacinthe veut protéger sa colonie avant la nuit.',
      scenePt: 'O vento começa, e o Hyacinthe quer proteger a colônia dele antes da noite.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Vite, aidez-moi ! La tempête arrive.', pt: 'Rápido, me ajude! A tempestade está chegando.' },
        { speaker: 'you', text: 'Oh non ! Le vent a ____ le panneau.', answer: 'arraché', wrong: ['arrachons', 'arrachez', 'arrachions'], pt: 'Ah, não! O vento arrancou a placa.' },
        { speaker: 'them', text: 'Laissez-le. Il faut sauver les petits !', pt: 'Deixe para lá. É preciso salvar os filhotes!' },
        { speaker: 'you', text: "Celui-ci souffre. Il s'est cassé une ____.", answer: 'aile', wrong: ['ailes', 'ail', 'île'], pt: 'Este está sofrendo. Ele quebrou uma asa.' },
        { speaker: 'them', text: "Donnez-le-moi, tout doucement. Et tenez l'échelle !", pt: 'Me dê aqui, bem devagar. E segure a escada!' },
        { speaker: 'you', text: 'Je la tiens. Ne ____ pas ma main !', answer: 'lâche', wrong: ['lâchent', 'lâcher', 'lâchons'], pt: 'Estou segurando. Não solte a minha mão!' },
        { speaker: 'them', text: 'Je monte, mais elle bouge, cette échelle...', pt: 'Estou subindo, mas esta escada está balançando...' },
        { speaker: 'you', text: 'Attention ! Ne te ____ pas trop !', answer: 'penche', wrong: ['penchions', 'penchent', 'pencher'], pt: 'Cuidado! Não se incline demais!' },
        { speaker: 'them', text: "Voilà, j'ai fermé la porte. On peut descendre au village ?", pt: 'Pronto, fechei a porta. Dá para descer à vila?' },
        { speaker: 'you', text: 'Oui, mais pas par là. On peut le faire ____.', answer: 'autrement', wrong: ['rarement', 'à peine', 'également'], pt: 'Dá, mas não por ali. Dá para fazer de outro jeito.' },
        { speaker: 'them', text: "Vous connaissez mieux l'île que moi, maintenant !", pt: 'Você conhece a ilha melhor do que eu, agora!' },
        { speaker: 'you', text: 'Les ____ arrivent à marée basse. Moi, je reste.', answer: 'visiteurs', wrong: ['visiteur', 'visages', 'villes'], pt: 'Os visitantes chegam na maré baixa. Eu fico.' },
        { speaker: 'them', text: 'Vous êtes un vrai gardien. Écoutez... le vent tombe.', pt: 'Você é um verdadeiro guardião. Escute... o vento está parando.' },
        { speaker: 'you', text: 'Je ____ une grande paix ici.', answer: 'ressens', wrong: ['ressentez', 'ressentions', 'ressentent'], pt: 'Sinto uma grande paz aqui.' },
        { speaker: 'them', text: 'Moi aussi. Et maintenant... un, deux, trois...', pt: 'Eu também. E agora... um, dois, três...' },
        { speaker: 'you', text: 'Il ne reste ____ que ma patience.', answer: 'plus', wrong: ['pas', 'moins', 'peu'], pt: 'Só resta a minha paciência.' },
        { speaker: 'them', text: 'Et moi, soixante mille oiseaux. Bonne nuit !', pt: 'E a mim, sessenta mil aves. Boa noite!' },
      ],
    },
  ],
}
