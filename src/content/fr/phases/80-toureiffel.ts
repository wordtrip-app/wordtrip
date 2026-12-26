import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 80: the Eiffel Tower. The end of the road: wishes, stories and connectors.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:30'].boss

export const phase80: Phase = {
  id: 'fr:b2:30',
  number: 80,
  cefr: 'B2',
  city: 'Torre Eiffel',
  region: 'França',
  arrival: 'Fim da estrada. O micro-ônibus amarelo, coberto de poeira de quatro continentes, estaciona debaixo de dez mil toneladas de renda de ferro. São oito em ponto. A torre começa a brilhar. É para você.',
  senses: [
    s('ériger', 'verb', {
      definition: 'construire un monument, le dresser',
      definitionPt: 'construir um monumento, levantá-lo',
      translationPt: 'erguer, erigir', english: 'to erect', topics: ['actions', 'home'],
      antonym: ['démolir', 'demolir'],
      examples: [
        x('On ____ la tour, Paris signe une pétition contre.', 'érige', 'Erguem a torre, Paris assina um abaixo-assinado contra.'),
        x('Ils ont ____ trois cents mètres en deux ans.', 'érigé', 'Eles ergueram trezentos metros em dois anos.', 'pc'),
        x("Pour ____ une statue, il faut d'abord un pigeon.", 'ériger', 'Para erguer uma estátua, é preciso primeiro um pombo.', 'inf'),
      ],
      explanation: {
        lead: 'Verdade: artistas famosos a chamaram de "lampadário trágico". Maupassant almoçava nela: único lugar de onde não a via!',
        blocks: [
          block('Em princípio', 'Mudou de ideia?', [
            ['**ériger** en règle', 'transformar em regra'],
          ]),
        ],
      },
    }),
    s('illuminer', 'verb', {
      definition: 'éclairer fortement',
      definitionPt: 'clarear fortemente',
      translationPt: 'iluminar', english: 'to light up', topics: ['actions', 'descriptions'],
      examples: [
        x('Vingt mille ampoules ____ la nuit, cinq minutes par heure.', 'illuminent', 'Vinte mil lâmpadas iluminam a noite, cinco minutos por hora.'),
        x('Ton arrivée a ____ sa journée.', 'illuminé', 'A sua chegada iluminou o dia dela.', 'pc'),
        x('Un sourire peut ____ un guichet.', 'illuminer', 'Um sorriso pode iluminar um guichê.', 'inf'),
      ],
      explanation: {
        lead: 'A festa das luzes: **les illuminations de Noël**. O maluco cheio de ideias: **un illuminé**.',
        blocks: [
          block('Em dezembro', 'Pescoço para trás.', [
            ['les **illuminations** de Noël', 'as luzes de Natal'],
          ]),
        ],
      },
    }),
    s('féliciter', 'verb', {
      definition: "dire « bravo » à quelqu'un",
      definitionPt: 'dizer "parabéns" a alguém',
      translationPt: 'parabenizar', english: 'to congratulate', topics: ['greetings', 'communication'],
      antonym: ['critiquer', 'criticar'],
      examples: [
        x("Toute l'équipe te ____, même le pigeon.", 'félicite', 'A equipe toda parabeniza você, até o pombo.'),
        x("On m'a ____ en trois langues.", 'félicité', 'Fui parabenizado em três línguas.', 'pc'),
        x('Je tiens à ____ ton courage et tes pneus.', 'féliciter', 'Faço questão de parabenizar a sua coragem e os seus pneus.', 'inf'),
      ],
      explanation: {
        lead: 'O grito: **félicitations !** Hoje, é para você.',
        blocks: [
          block('Para você', 'Merecido.', [
            ['**félicitations** !', 'parabéns!'],
          ]),
        ],
      },
    }),
    s('rivet', 'noun', {
      definition: 'clou de métal qui unit deux plaques pour toujours',
      definitionPt: 'prego de metal que une duas placas para sempre',
      translationPt: 'rebite', english: 'rivet', gender: 'm', topics: ['work'],
      examples: [
        x("Ce ____ s'appelle Marcel, dit Gustave.", 'rivet', 'Este rebite se chama Marcel, diz Gustave.'),
        x('Un ____ chauffé au rouge, puis frappé à quatre.', 'rivet', 'Um rebite aquecido até ficar vermelho, depois batido por quatro pessoas.'),
        x('Deux millions et demi de ____, et il les salue.', 'rivets', 'Dois milhões e meio de rebites, e ele os cumprimenta.'),
      ],
      explanation: {
        lead: 'O "t" é mudo: "ri-vê". O verbo: **river**. Grudado na tela: **rivé à son écran**.',
        blocks: [
          block('Grudado', 'Nem pisca.', [
            ["les yeux **rivés** sur l'écran", 'os olhos grudados na tela'],
          ]),
        ],
      },
    }),
    s('panorama', 'noun', {
      definition: 'large vue sur un paysage',
      definitionPt: 'vista ampla de uma paisagem',
      translationPt: 'panorama', english: 'panorama', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x('Le ____ vaut les mille six cent soixante-cinq marches.', 'panorama', 'O panorama vale os mil seiscentos e sessenta e cinco degraus.'),
        x('Un ____ de toits gris et de cheminées roses.', 'panorama', 'Um panorama de telhados cinza e chaminés cor-de-rosa.'),
        x("J'ai vu des ____, mais celui-ci me voit aussi.", 'panoramas', 'Já vi panoramas, mas este também me vê.', 'pc'),
      ],
      explanation: {
        lead: 'Masculino com "-a", como **un pyjama**, **un cinéma**. Exceções simpáticas.',
        blocks: [
          block('Mais um em -a', 'De bolinhas.', [
            ['un **pyjama** à pois', 'um pijama de bolinhas'],
          ]),
        ],
      },
    }),
    s("feu d'artifice", 'noun', {
      definition: 'spectacle de lumières qui explosent dans le ciel',
      definitionPt: 'espetáculo de luzes que explodem no céu',
      translationPt: 'fogos de artifício', english: 'fireworks', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ part de la tour, le chien part sous le lit.', "feu d'artifice", 'Os fogos saem da torre, o cachorro vai para debaixo da cama.'),
        x("Un ____ vu d'un balcon, à dix sur une chaise.", "feu d'artifice", 'Fogos de artifício vistos de uma sacada, dez pessoas numa cadeira.'),
        x('Les ____ du quatorze juillet font « oh ! ».', "feux d'artifice", 'Os fogos do quatorze de julho fazem "oh!".'),
      ],
      explanation: {
        lead: 'Singular em francês: um só fogo! No final, o grito é sempre **oh, la belle bleue !**',
        blocks: [
          block('O grito', 'Existe também a vermelha.', [
            ['oh, la belle **bleue** !', 'oh, que azul linda!'],
          ]),
        ],
      },
    }),
    s('bisou', 'noun', {
      definition: 'petit geste tendre des lèvres sur la joue',
      definitionPt: 'pequeno gesto carinhoso dos lábios na bochecha',
      translationPt: 'beijinho', english: 'little kiss', gender: 'm', topics: ['greetings', 'feelings'],
      examples: [
        x('Un ____ sur le front, et au lit.', 'bisou', 'Um beijinho na testa, e cama.'),
        x("Fais un ____ à ta mère, elle t'attend.", 'bisou', 'Dê um beijinho na sua mãe, ela está esperando você.', 'i'),
        x('Gros ____ de Paris, signé : le bus.', 'bisous', 'Beijão de Paris, assinado: o ônibus.'),
      ],
      explanation: {
        lead: 'Fim de mensagem de amigo: **bisous !** Mais curto ainda: **biz**. Para o chefe, não.',
        blocks: [
          block('No fim da mensagem', 'Para o chefe: "cordialement".', [
            ['gros **bisous**', 'um beijão'],
          ]),
        ],
      },
    }),
    s('fiançailles', 'noun', {
      definition: 'promesse officielle de mariage',
      definitionPt: 'promessa oficial de casamento',
      translationPt: 'noivado', english: 'engagement', gender: 'f', topics: ['family', 'feelings'],
      antonym: ['rupture', 'término'],
      examples: [
        x('Les ____ ont duré douze ans, il réfléchissait.', 'fiançailles', 'O noivado durou doze anos, ele estava pensando.', 'pc'),
        x('Des ____ au deuxième étage, à côté des frites.', 'fiançailles', 'Um noivado no segundo andar, ao lado das batatas fritas.'),
        x('Après les ____, elle a caché la bague au chien.', 'fiançailles', 'Depois do noivado, ela escondeu o anel do cachorro.', 'pc'),
      ],
      explanation: {
        lead: 'Sempre plural. Os noivos: **le fiancé, la fiancée**. No dia do casamento: **le marié, la mariée**.',
        blocks: [
          block('Os noivos', 'Nervosos.', [
            ['mon **fiancé**, ma **fiancée**', 'meu noivo, minha noiva'],
          ]),
        ],
      },
    }),
    s('aboutissement', 'noun', {
      definition: "résultat final d'un long travail",
      definitionPt: 'resultado final de um longo trabalho',
      translationPt: 'coroamento, resultado', english: 'culmination', gender: 'm', topics: ['work', 'time'],
      antonym: ['début', 'começo'],
      examples: [
        x("L'____ de quatre-vingts villes et de mille gaffes.", 'aboutissement', 'O coroamento de oitenta cidades e mil gafes.'),
        x("Ce gâteau est l'____ de ma carrière.", 'aboutissement', 'Este bolo é o coroamento da minha carreira.'),
        x("Chaque pont est l'____ d'une dispute.", 'aboutissement', 'Cada ponte é o resultado de uma briga.'),
      ],
      explanation: {
        lead: 'De **bout**, a ponta, e do verbo **aboutir**, chegar lá. Você chegou.',
        blocks: [
          block('Dar em algo', 'A rua sem saída, não.', [
            ['les efforts ont **abouti**', 'os esforços deram resultado'],
          ]),
        ],
      },
    }),
    s('destination', 'noun', {
      definition: "lieu où l'on va",
      definitionPt: 'lugar para onde se vai',
      translationPt: 'destino', english: 'destination', gender: 'f', topics: ['transport', 'places'],
      antonym: ['départ', 'partida'],
      examples: [
        x("Quelle est votre ____ ? — Encore, s'il vous plaît.", 'destination', 'Qual é o seu destino? — De novo, por favor.'),
        x('La ____ compte moins que les sandwichs.', 'destination', 'O destino importa menos que os sanduíches.'),
        x('Tant de ____ sur ce panneau, et une seule valise.', 'destinations', 'Tantos destinos neste painel, e uma mala só.'),
      ],
      explanation: {
        lead: 'O destino da sorte é outro: **le destin**. O das malas é **la destination**.',
        blocks: [
          block('A sorte', 'Está escrito.', [
            ["c'est le **destin** !", 'é o destino!'],
          ]),
        ],
      },
    }),
    s('arrivée', 'noun', {
      definition: "moment ou endroit où l'on finit un trajet",
      definitionPt: 'momento ou lugar em que se termina um trajeto',
      translationPt: 'chegada', english: 'arrival', gender: 'f', topics: ['time', 'transport'],
      antonym: ['départ', 'partida'],
      examples: [
        x("À l'____, personne ne parle, tout le monde sourit.", 'arrivée', 'Na chegada, ninguém fala, todo mundo sorri.'),
        x('Une ____ en retard, mais avec du fromage.', 'arrivée', 'Uma chegada atrasada, mas com queijo.'),
        x('Le tableau des ____ affiche ton nom.', 'arrivées', 'O painel das chegadas mostra o seu nome.'),
      ],
      explanation: {
        lead: "Em corrida, **la ligne d'arrivée**. Aqui, é um quadradinho de sombra debaixo do ferro.",
        blocks: [
          block('Na corrida', 'Braços para o alto.', [
            ["la **ligne** d'arrivée", 'a linha de chegada'],
          ]),
        ],
      },
    }),
    s('voyageur', 'noun', {
      definition: "personne qui se déplace d'un pays à l'autre",
      definitionPt: 'pessoa que se desloca de um país a outro',
      translationPt: 'viajante', english: 'traveller', gender: 'm', topics: ['transport', 'people'],
      examples: [
        x('Le ____ a deux chaussettes et mille histoires.', 'voyageur', 'O viajante tem duas meias e mil histórias.'),
        x('Une ____ envoie des cartes à son propre chat.', 'voyageuse', 'Uma viajante manda cartões para o próprio gato.'),
        x('Les ____ pour Marseille ? Trop tard !', 'voyageurs', 'Os viajantes para Marselha? Tarde demais!'),
      ],
      explanation: {
        lead: 'No começo, você era **un touriste**. A diferença? Umas quatro mil palavras.',
        blocks: [
          block('O aviso do trem', 'Lembra da gare de Lyon?', [
            ["en **voiture**, s'il vous plaît !", 'todos a bordo, por favor!'],
          ]),
        ],
      },
    }),
    s('défi', 'noun', {
      definition: "chose difficile qu'on décide de réussir",
      definitionPt: 'coisa difícil que se decide conseguir',
      translationPt: 'desafio', english: 'challenge', gender: 'm', topics: ['actions'],
      examples: [
        x('Un ____ : dire « serrurerie » sans tomber.', 'défi', 'Um desafio: dizer "serrurerie" sem cair.'),
        x('Relève le ____, commande en français !', 'défi', 'Aceite o desafio, peça em francês!', 'i'),
        x("Les ____ d'hier sont tes blagues d'aujourd'hui.", 'défis', 'Os desafios de ontem são as suas piadas de hoje.'),
      ],
      explanation: {
        lead: '**Lancer un défi**, lançar; **relever un défi**, aceitar. Desafiar sem frustrar, como nesta viagem.',
        blocks: [
          block('O verbo', 'Olho no olho.', [
            ['je te **défie** !', 'eu desafio você!'],
          ]),
        ],
      },
    }),
    s('emblème', 'noun', {
      definition: 'objet ou image qui représente un groupe ou un pays',
      definitionPt: 'objeto ou imagem que representa um grupo ou um país',
      translationPt: 'emblema', english: 'emblem', gender: 'm', topics: ['communication'],
      examples: [
        x("La tour est l'____ de Paris, le coq a râlé.", 'emblème', 'A torre é o emblema de Paris, o galo resmungou.', 'pc'),
        x('Un ____ cousu sur la veste, un peu de travers.', 'emblème', 'Um emblema costurado no paletó, meio torto.'),
        x('Des ____ royaux partout, même sur les poubelles.', 'emblèmes', 'Emblemas reais por toda parte, até nas lixeiras.'),
      ],
      explanation: {
        lead: 'Os da França: o galo, Marianne, a bandeira, a flor-de-lis dos reis. E a baguete, extraoficial.',
        blocks: [
          block('Nas camisas', 'Canta com os pés na lama.', [
            ['le **coq** gaulois', 'o galo gaulês'],
          ]),
        ],
      },
    }),
    s('emblématique', 'adjective', {
      definition: 'qui représente parfaitement un lieu ou une époque',
      definitionPt: 'que representa perfeitamente um lugar ou uma época',
      translationPt: 'emblemático', english: 'iconic', topics: ['descriptions'],
      examples: [
        x("Un café ____ où personne n'a de place.", 'emblématique', 'Um café emblemático onde ninguém acha lugar.'),
        x('Une chanson ____, le bus chante faux.', 'emblématique', 'Uma canção emblemática, o ônibus canta desafinado.'),
        x('Des monuments ____ en porte-clés.', 'emblématiques', 'Monumentos emblemáticos em chaveiro.'),
      ],
      explanation: {
        lead: 'Chaveiro: **un porte-clés**, "porta-chaves". Cinco por um euro no Trocadéro.',
        blocks: [
          block('No Trocadéro', 'Tilintando.', [
            ['cinq **porte-clés** pour un euro', 'cinco chaveiros por um euro'],
          ]),
        ],
      },
    }),
    s('émerveillé', 'adjective', {
      definition: "plein d'admiration, comme un enfant",
      definitionPt: 'cheio de admiração, como uma criança',
      translationPt: 'maravilhado', english: 'amazed', topics: ['feelings'],
      antonym: ['déçu', 'decepcionado'],
      examples: [
        x("Il reste ____ devant l'ascenseur.", 'émerveillé', 'Ele fica maravilhado diante do elevador.'),
        x('Une grand-mère ____ applaudit les ampoules.', 'émerveillée', 'Uma avó maravilhada aplaude as lâmpadas.'),
        x('Des yeux ____, de sept à cent sept ans.', 'émerveillés', 'Olhos maravilhados, dos sete aos cento e sete anos.'),
      ],
      explanation: {
        lead: 'Dentro mora **merveille**, a maravilha. As sete do mundo: **les sept merveilles du monde**.',
        blocks: [
          block('A maravilha', 'Conte nos dedos.', [
            ['la huitième **merveille** du monde', 'a oitava maravilha do mundo'],
          ]),
        ],
      },
    }),
    s('parisien', 'adjective', {
      definition: 'de la capitale de la France',
      definitionPt: 'da capital da França',
      translationPt: 'parisiense', english: 'Parisian', topics: ['places', 'people'],
      examples: [
        x('Un matin ____ : gris, café, klaxon, amour.', 'parisien', 'Uma manhã parisiense: cinza, café, buzina, amor.'),
        x('Une terrasse ____ grande comme un timbre.', 'parisienne', 'Uma varanda de café parisiense do tamanho de um selo.'),
        x('Des pigeons ____, donc pressés.', 'parisiens', 'Pombos parisienses, portanto apressados.'),
      ],
      explanation: {
        lead: 'O sanduíche clássico, manteiga e presunto: **un parisien**! Povo com maiúscula: **les Parisiens**.',
        blocks: [
          block('O sanduíche', 'Baguete, manteiga, presunto.', [
            ['un **jambon-beurre**', 'um sanduíche de presunto e manteiga'],
          ]),
        ],
      },
    }),
    s('à jamais', 'adverb', {
      definition: 'pour toujours',
      definitionPt: 'para sempre',
      translationPt: 'para sempre', english: 'forever', topics: ['time'],
      examples: [
        x('Leurs noms sont gravés ____ dans le fer.', 'à jamais', 'Os nomes deles estão gravados para sempre no ferro.', 'p', { wrong: ['parfois', 'à peine', 'hier'] }),
        x('Cette ville reste ____ un peu la mienne.', 'à jamais', 'Esta cidade continua para sempre um pouco minha.', 'p', { wrong: ['hier', 'trop tôt', 'la veille'] }),
        x('« ____ », dit le cadenas du pont.', 'À jamais', '"Para sempre", diz o cadeado da ponte.', 'p', { wrong: ['À demain', 'À midi', 'À table'] }),
      ],
      explanation: {
        lead: 'Cuidado: **jamais** sozinho é nunca; **à jamais** é para sempre! Uma letrinha muda tudo.',
        blocks: [
          block('Uma vez por todas', 'Promessa dupla.', [
            ['**à tout jamais**', 'para todo o sempre'],
          ]),
        ],
      },
    }),
    s('mousquetaire', 'noun', {
      definition: "soldat du roi, armé d'une épée",
      definitionPt: 'soldado do rei, armado de espada',
      translationPt: 'mosqueteiro', english: 'musketeer', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ salue avec son chapeau, la plume tombe.', 'mousquetaire', 'O mosqueteiro cumprimenta com o chapéu, a pluma cai.'),
        x('Un ____ de plus, et le titre était juste.', 'mousquetaire', 'Mais um mosqueteiro, e o título estaria certo.', 'im'),
        x('Trois ____, mais ils sont quatre : comptez !', 'mousquetaires', 'Três mosqueteiros, mas eles são quatro: conte!'),
      ],
      explanation: {
        lead: "D'Artagnan existiu! Da Gasconha, como o Cyrano. Ele espera você, com três amigos, ao pé da torre.",
        blocks: [
          block('O lema', 'Espadas ao alto.', [
            ['**un** pour tous, tous pour **un** !', 'um por todos, todos por um!', 'œ̃ puʁ tus tus puʁ œ̃'],
          ]),
        ],
      },
    }),
    s('demander en mariage', 'expression', {
      definition: 'proposer à la personne aimée de devenir son époux ou son épouse',
      definitionPt: 'propor à pessoa amada que se torne esposo ou esposa',
      translationPt: 'pedir em casamento', english: 'to propose', topics: ['feelings', 'family'],
      examples: [
        x('Il veut la ____ tout en haut, et il a le vertige.', 'demander en mariage', 'Ele quer pedi-la em casamento lá no alto, e tem vertigem.', 'p', { wrong: ['laisser tomber', 'prendre en photo', 'mettre à la porte'] }),
        x('Ose le ____ avant le dessert.', 'demander en mariage', 'Ouse pedi-lo em casamento antes da sobremesa.', 'p', { wrong: ['faire attendre', 'mettre en colère', 'laisser payer'] }),
        x("On s'est fait ____ entre deux pigeons.", 'demander en mariage', 'Fomos pedidos em casamento entre dois pombos.', 'p', { wrong: ['prendre en photo', 'voler', 'mettre à la porte'] }),
      ],
      explanation: {
        lead: 'Gustave já viu nove mil pedidos. Dois anéis caíram. Um "não", ele não comenta.',
        blocks: [
          block('A pergunta', 'Um joelho no chão.', [
            ["veux-tu m'**épouser** ?", 'quer se casar comigo?'],
          ]),
        ],
      },
    }),
    s('antenne', 'noun', {
      definition: 'tige qui envoie ou reçoit des ondes ; organe des insectes',
      definitionPt: 'haste que envia ou recebe ondas; órgão dos insetos',
      translationPt: 'antena', english: 'antenna', gender: 'f', topics: ['home', 'animals'],
      examples: [
        x("L'____ a sauvé la tour, merci la radio !", 'antenne', 'A antena salvou a torre, obrigado, rádio!', 'pc'),
        x('Une ____ tordue, et la télé parle russe.', 'antenne', 'Uma antena torta, e a TV fala russo.'),
        x('Le papillon replie ses ____ et dort.', 'antennes', 'A borboleta dobra as antenas e dorme.'),
      ],
      explanation: {
        lead: "Sem ela, a torre teria sido desmontada em 1909! No estúdio: **à l'antenne**, no ar.",
        blocks: [
          block('No ar', 'Luz vermelha.', [
            ["on est à l'**antenne** !", 'estamos no ar!'],
          ]),
        ],
      },
    }),
    s('lendemain', 'noun', {
      definition: 'jour qui suit',
      definitionPt: 'dia que segue',
      translationPt: 'dia seguinte', english: 'the next day', gender: 'm', topics: ['time'],
      antonym: ['veille', 'véspera'],
      examples: [
        x('Le ____, il a tout relu depuis la ville 1.', 'lendemain', 'No dia seguinte, ele releu tudo desde a cidade 1.', 'pc'),
        x('Pense au ____, mais finis ta crêpe.', 'lendemain', 'Pense no dia seguinte, mas termine o crepe.', 'i'),
        x('Des ____ qui chantent, promet le discours.', 'lendemains', 'Amanhãs que cantam, promete o discurso.'),
      ],
      explanation: {
        lead: '**Demain** se conta de hoje; **le lendemain**, de qualquer outro dia. Primo de **la veille**.',
        blocks: [
          block('Não deixe', 'O provérbio.', [
            ['ne remets pas au **lendemain**...', 'não deixe para amanhã...'],
          ]),
        ],
      },
    }),
    s('vœu', 'noun', {
      definition: "désir qu'on espère voir se réaliser",
      definitionPt: 'desejo que se espera ver realizado',
      translationPt: 'desejo, voto', english: 'wish', gender: 'm', topics: ['feelings'],
      examples: [
        x('Fais un ____, et ne le dis pas au pigeon.', 'vœu', 'Faça um desejo, e não conte ao pombo.', 'i'),
        x('Son ____ : une place assise dans le métro.', 'vœu', 'O desejo dele: um lugar sentado no metrô.'),
        x('Meilleurs ____ ! crie la carte, en février.', 'vœux', 'Feliz ano novo!, grita o cartão, em fevereiro.'),
      ],
      explanation: {
        lead: 'Os cartões de ano novo podem chegar até 31 de janeiro. Mais tarde, só com desculpas.',
        blocks: [
          block('Em janeiro', 'Até o dia 31.', [
            ['meilleurs **vœux** !', 'feliz ano novo!'],
          ]),
        ],
      },
    }),
    s('parvenir', 'verb', {
      definition: 'réussir après des efforts ; arriver',
      definitionPt: 'conseguir depois de esforços; chegar',
      translationPt: 'conseguir, chegar', english: 'to manage, to reach', topics: ['actions'],
      antonym: ['échouer', 'fracassar'],
      examples: [
        x('Elle ____ à dormir sous la tour qui clignote.', 'parvient', 'Ela consegue dormir debaixo da torre que pisca.'),
        x("Ta lettre m'est ____ avec six timbres et une tache.", 'parvenue', 'A sua carta me chegou com seis selos e uma mancha.', 'pc'),
        x('Pour y ____, une ville par semaine suffit.', 'parvenir', 'Para conseguir isso, uma cidade por semana basta.', 'inf'),
      ],
      explanation: {
        lead: 'Segue **venir**, com **être**: **je suis parvenu à**. O novo-rico: **un parvenu**.',
        blocks: [
          block('O novo-rico', 'Torneiras de ouro.', [
            ['un **parvenu**', 'um novo-rico'],
          ]),
        ],
      },
    }),
    s('persévérer', 'verb', {
      definition: 'continuer malgré les difficultés',
      definitionPt: 'continuar apesar das dificuldades',
      translationPt: 'perseverar', english: 'to persevere', topics: ['actions'],
      antonym: ['abandonner', 'desistir'],
      examples: [
        x('Il ____, le jambon aussi, ils arriveront.', 'persévère', 'Ele persevera, o presunto também, eles vão chegar.'),
        x('Tu as ____ même le dimanche soir.', 'persévéré', 'Você perseverou até no domingo à noite.', 'pc'),
        x("____, c'est tomber une fois de moins que l'escalier.", 'Persévérer', 'Perseverar é cair uma vez a menos que a escada.', 'inf'),
      ],
      explanation: {
        lead: 'Quem ouviu "non !" oitenta vezes e voltou sabe conjugar este verbo de olhos fechados.',
        blocks: [
          block('A qualidade', 'A sua.', [
            ['ta **persévérance** paie', 'a sua perseverança compensa'],
          ]),
        ],
      },
    }),
    s('aventureux', 'adjective', {
      definition: 'qui aime prendre des risques',
      definitionPt: 'que gosta de correr riscos',
      translationPt: 'aventureiro', english: 'adventurous', topics: ['people', 'descriptions'],
      antonym: ['prudent', 'prudente'],
      examples: [
        x('Un cuisinier ____ met de la moutarde dans la mousse.', 'aventureux', 'Um cozinheiro aventureiro põe mostarda na musse.'),
        x('Une grand-mère ____ en deux-chevaux.', 'aventureuse', 'Uma avó aventureira num Citroën 2CV.'),
        x('Des voyageurs ____ et un bus sans clim.', 'aventureux', 'Viajantes aventureiros e um ônibus sem ar-condicionado.'),
      ],
      explanation: {
        lead: 'Quem vive disso é **un aventurier**. O adjetivo serve para gente, planos e receitas.',
        blocks: [
          block('O substantivo', 'Chapéu e chicote.', [
            ['un **aventurier**', 'um aventureiro'],
          ]),
        ],
      },
    }),
    s('réussite', 'noun', {
      definition: 'bon résultat ; aussi, jeu de cartes solitaire',
      definitionPt: 'bom resultado; também, jogo de cartas de uma pessoa só',
      translationPt: 'sucesso, paciência (jogo)', english: 'success', gender: 'f', topics: ['work'],
      antonym: ['échec', 'fracasso'],
      examples: [
        x('Sa ____ sent la sueur et le café.', 'réussite', 'O sucesso dela tem cheiro de suor e de café.'),
        x('Une ____, ce soufflé, prends vite la photo !', 'réussite', 'Um sucesso, este suflê, tire logo a foto!'),
        x('Papi fait des ____ et triche contre lui-même.', 'réussites', 'O vovô joga paciência e trapaceia contra si mesmo.'),
      ],
      explanation: {
        lead: 'Segundo falso amigo do nosso "êxito": **réussir** é conseguir; **succès** é o do palco.',
        blocks: [
          block('Bom proveito', 'Do trabalho.', [
            ['la clé de la **réussite**', 'a chave do sucesso'],
          ]),
        ],
      },
    }),
    s('conquête', 'noun', {
      definition: 'fait de prendre un pays ou un cœur',
      definitionPt: 'ato de tomar um país ou um coração',
      translationPt: 'conquista', english: 'conquest', gender: 'f', topics: ['actions', 'feelings'],
      antonym: ['défaite', 'derrota'],
      examples: [
        x('La ____ du sommet, version ascenseur.', 'conquête', 'A conquista do topo, versão elevador.'),
        x("À la ____ de Paris, avec un plan à l'envers.", 'conquête', 'À conquista de Paris, com um mapa de cabeça para baixo.'),
        x('Il compte ses ____ : deux villes et un croissant.', 'conquêtes', 'Ele conta as conquistas: duas cidades e um croissant.'),
      ],
      explanation: {
        lead: 'Segundo Guilherme, o da Normandia: **Guillaume le Conquérant**. Você fez o caminho ao contrário.',
        blocks: [
          block('O verbo', 'Segue acquérir.', [
            ['un public **conquis**', 'um público conquistado'],
          ]),
        ],
      },
    }),
    s('exaucer', 'verb', {
      definition: 'réaliser un souhait ou une prière',
      definitionPt: 'realizar um desejo ou uma prece',
      translationPt: 'atender (um desejo), realizar', english: 'to grant', topics: ['actions', 'feelings'],
      antonym: ['refuser', 'recusar'],
      examples: [
        x('La fée ____ trois souhaits, taxes comprises.', 'exauce', 'A fada realiza três desejos, impostos incluídos.'),
        x('Le ciel a ____ le jardinier, pas le marié.', 'exaucé', 'O céu atendeu o jardineiro, mas não o noivo.', 'pc'),
        x('Qui peut ____ un souhait de sieste ?', 'exaucer', 'Quem pode realizar um desejo de soneca?', 'inf'),
      ],
      explanation: {
        lead: 'Escreve-se com "au"! Quase igual, **exhausser** é levantar um muro. Peça direito à fada.',
        blocks: [
          block('O gênio', 'Esfregue a lâmpada.', [
            ['le **génie** de la lampe', 'o gênio da lâmpada'],
          ]),
        ],
      },
    }),
    s('époustouflant', 'adjective', {
      definition: "si étonnant qu'on ne respire plus",
      definitionPt: 'tão impressionante que a gente para de respirar',
      translationPt: 'de tirar o fôlego', english: 'breathtaking', topics: ['descriptions'],
      antonym: ['banal', 'banal'],
      examples: [
        x('Un final ____, même le chien a applaudi.', 'époustouflant', 'Um final de tirar o fôlego, até o cachorro aplaudiu.', 'pc'),
        x('Une vue ____ derrière une poubelle.', 'époustouflante', 'Uma vista de tirar o fôlego atrás de uma lixeira.'),
        x('Des progrès ____ depuis « bonjour ».', 'époustouflants', 'Progressos impressionantes desde o "bonjour".'),
      ],
      explanation: {
        lead: 'A palavra já deixa sem ar: "ê-pus-tu-flã". Diga rápido, três vezes.',
        blocks: [
          block('Sem ar', 'Depois de 1.665 degraus.', [
            ['je suis à bout de **souffle**', 'estou sem fôlego'],
          ]),
        ],
      },
    }),
    s('trajectoire', 'noun', {
      definition: 'chemin suivi par une chose ou une personne',
      definitionPt: 'caminho seguido por uma coisa ou pessoa',
      translationPt: 'trajetória', english: 'trajectory', gender: 'f', topics: ['actions', 'time'],
      examples: [
        x('La ____ du croissant finit dans la Seine.', 'trajectoire', 'A trajetória do croissant termina no Sena.'),
        x('Une ____ pleine de détours et de fromages.', 'trajectoire', 'Uma trajetória cheia de desvios e de queijos.'),
        x('Leurs ____ se croisent sous la tour.', 'trajectoires', 'As trajetórias deles se cruzam debaixo da torre.'),
      ],
      explanation: {
        lead: 'A sua: Brasil, Caribe, África, Suíça, Paris. Nenhum GPS faria melhor.',
        blocks: [
          block('O desvio', 'Com pão de queijo.', [
            ['faire un **détour**', 'fazer um desvio'],
          ]),
        ],
      },
    }),
    s('recommencer', 'verb', {
      definition: 'faire encore une fois depuis le début',
      definitionPt: 'fazer mais uma vez desde o início',
      translationPt: 'recomeçar', english: 'to start over', topics: ['actions', 'time'],
      antonym: ['arrêter', 'parar'],
      examples: [
        x("La tour s'éteint, puis ____ à briller.", 'recommence', 'A torre se apaga, depois recomeça a brilhar.'),
        x("J'ai ____ le livre, il finit pareil.", 'recommencé', 'Recomecei o livro, termina igual.', 'pc'),
        x('Et si on pouvait tout ____ ?', 'recommencer', 'E se a gente pudesse recomeçar tudo?', 'inf'),
      ],
      explanation: {
        lead: '**Re-** + **commencer**, com "ç" em **nous recommençons**. Os cards antigos também recomeçam: é a revisão!',
        blocks: [
          block('Outra vez!', 'O pedido das crianças.', [
            ['**encore** ! **encore** !', 'de novo! de novo!'],
          ]),
        ],
      },
    }),
    s('éternité', 'noun', {
      definition: 'temps qui ne finit jamais',
      definitionPt: 'tempo que nunca acaba',
      translationPt: 'eternidade', english: 'eternity', gender: 'f', topics: ['time'],
      antonym: ['instant', 'instante'],
      examples: [
        x('Une ____ entre deux métros : quatre minutes.', 'éternité', 'Uma eternidade entre dois metrôs: quatro minutos.'),
        x("Promis pour l'____, ou jusqu'à dimanche.", 'éternité', 'Prometido para a eternidade, ou até domingo.'),
        x("L'____, c'est long, surtout vers la fin.", 'éternité', 'A eternidade é longa, principalmente perto do fim.'),
      ],
      explanation: {
        lead: 'Último exemplo: piada famosa, atribuída a Woody Allen e a Kafka. Ambos teriam tempo para discutir.',
        blocks: [
          block('Faz tempo', 'Abraço apertado.', [
            ['ça fait une **éternité** !', 'faz uma eternidade!'],
          ]),
        ],
      },
    }),
    s('quoique', 'conjunction', {
      definition: 'même si, malgré le fait que',
      definitionPt: 'mesmo que, apesar do fato de',
      translationPt: 'embora', english: 'although', topics: ['communication'],
      examples: [
        x("Il monte à pied, ____ l'ascenseur soit vide.", 'quoique', 'Ele sobe a pé, embora o elevador esteja vazio.', 'p', { wrong: ['parce que', 'pour que', 'dès que'] }),
        x("C'est fini, ____... encore une crêpe ?", 'quoique', 'Acabou, se bem que... mais um crepe?', 'p', { wrong: ['pourvu que', 'dès que', 'afin que'] }),
        x('____ fatiguée, elle danse sous les ampoules.', 'Quoique', 'Embora cansada, ela dança debaixo das lâmpadas.', 'p', { wrong: ['Parce que', 'Pour que', 'Dès que'] }),
      ],
      explanation: {
        lead: "Pede subjuntivo: **quoiqu'il soit**. Separado, muda: **quoi que tu dises**, o que quer que você diga.",
        blocks: [
          block('Separado', 'Dois sentidos, um som.', [
            ['**quoi que** tu dises', 'o que quer que você diga'],
          ]),
        ],
      },
    }),
    s('afin que', 'conjunction', {
      definition: 'pour obtenir un résultat (suivi du subjonctif)',
      definitionPt: 'para obter um resultado (seguido do subjuntivo)',
      translationPt: 'a fim de que', english: 'so that', topics: ['communication'],
      examples: [
        x('Il parle bas ____ le bébé dorme.', 'afin que', 'Ele fala baixo a fim de que o bebê durma.', 'p', { wrong: ['bien que', 'parce que', 'tandis que'] }),
        x('Gustave éclaire la marche ____ tu ne tombes pas.', 'afin que', 'Gustave ilumina o degrau a fim de que você não caia.', 'p', { wrong: ['bien que', "jusqu'à ce que", 'tandis que'] }),
        x('____ tout brille, on change une ampoule par jour.', 'Afin que', 'Para que tudo brilhe, troca-se uma lâmpada por dia.', 'p', { wrong: ['Bien que', 'Quoique', 'Tandis que'] }),
      ],
      explanation: {
        lead: 'O gêmeo elegante de **pour que**. Mesmo sujeito? Infinitivo: **afin de dormir**.',
        blocks: [
          block('Mesmo sujeito', 'Mais curto.', [
            ['**afin de** mieux voir', 'a fim de ver melhor'],
          ]),
        ],
      },
    }),
    s('tandis que', 'conjunction', {
      definition: "pendant qu'une autre chose se passe ; au contraire",
      definitionPt: 'enquanto outra coisa acontece; ao contrário',
      translationPt: 'enquanto, ao passo que', english: 'while, whereas', topics: ['communication', 'time'],
      examples: [
        x('Il prend des notes ____ le guide éternue.', 'tandis que', 'Ele toma notas enquanto o guia espirra.', 'p', { wrong: ['afin que', 'quoique', 'pour que'] }),
        x('Elle aime le sommet, ____ lui préfère le banc.', 'tandis que', 'Ela gosta do topo, ao passo que ele prefere o banco.', 'p', { wrong: ['parce que', 'afin que', 'pourvu que'] }),
        x('____ la ville dort, Gustave serre un boulon.', 'Tandis que', 'Enquanto a cidade dorme, Gustave aperta um parafuso.', 'p', { wrong: ['Afin que', 'Pourvu que', 'Pour que'] }),
      ],
      explanation: {
        lead: 'O "s" quase sempre se cala: "tã-di kë". Mais leve: **pendant que**. Para opor: **alors que**.',
        blocks: [
          block('Mais leve', 'O da escola.', [
            ['**pendant que** tu dormais', 'enquanto você dormia'],
          ]),
        ],
      },
    }),
    s('pourvu que', 'conjunction', {
      definition: 'espérons que ; aussi, à condition que',
      definitionPt: 'tomara que; também, contanto que',
      translationPt: 'tomara que, contanto que', english: "let's hope, provided that", topics: ['communication', 'feelings'],
      examples: [
        x("____ l'ascenseur marche !", 'Pourvu que', 'Tomara que o elevador funcione!', 'p', { wrong: ['Bien que', 'Tandis que', 'Quoique'] }),
        x('Emmène ton chien, ____ personne ne le sache.', 'pourvu que', 'Leve o seu cachorro, contanto que ninguém saiba.', 'i', { wrong: ['quoique', 'tandis que', 'parce que'] }),
        x('____ ça dure, disait la mère de Napoléon.', 'Pourvu que', 'Tomara que dure, dizia a mãe de Napoleão.', 'im', { wrong: ['Tandis que', 'Bien que', 'Quoique'] }),
      ],
      explanation: {
        lead: 'Letizia, a mãe de Napoleão, dizia com sotaque corso. Não durou, mas ela tinha avisado.',
        blocks: [
          block('Dedos cruzados', 'Subjuntivo sempre.', [
            ["**pourvu qu'**il fasse beau !", 'tomara que faça sol!'],
          ]),
        ],
      },
    }),
    s('quiconque', 'pronoun', {
      definition: "toute personne qui, n'importe qui",
      definitionPt: 'toda pessoa que, qualquer um',
      translationPt: 'quem quer que, qualquer um', english: 'whoever, anyone', topics: ['people'],
      examples: [
        x('____ parle à Marcel devient son ami.', 'Quiconque', 'Quem quer que fale com Marcel vira amigo dele.', 'p', { wrong: ['Personne', 'Aucun', 'Certains'] }),
        x('Il danse mieux que ____ sur ce palier.', 'quiconque', 'Ele dança melhor que qualquer um neste andar.', 'p', { wrong: ['certains', 'chacune', 'laquelle'] }),
        x('Une prime à ____ trouvera la bague.', 'quiconque', 'Uma recompensa a quem quer que encontre o anel.', 'p', { wrong: ['aucun', 'rien', 'laquelle'] }),
      ],
      explanation: {
        lead: 'Só no singular. Nas leis e nas lendas: **quiconque entrera...** Trema, viajante!',
        blocks: [
          block('No dia a dia', 'Sem capa nem espada.', [
            ["n'**importe qui**", 'qualquer um'],
          ]),
        ],
      },
    }),
    s('auquel', 'pronoun', {
      definition: 'à celui-là, dans une question ou une phrase longue',
      definitionPt: 'àquele, numa pergunta ou frase longa',
      translationPt: 'ao qual', english: 'to which', topics: ['communication'],
      examples: [
        x('Le jour ____ je pense, il pleuvait.', 'auquel', 'O dia em que estou pensando, chovia.', 'im', { wrong: ['laquelle', 'quiconque', 'desquelles'] }),
        x('Voici le guichet ____ il faut sourire.', 'auquel', 'Este é o guichê para o qual é preciso sorrir.', 'p', { wrong: ['laquelle', 'quelque', 'lesquelles'] }),
        x('____ de ces ponts as-tu dit adieu ?', 'Auquel', 'A qual destas pontes você disse adeus?', 'pc', { wrong: ['Quiconque', 'Laquelle', 'Auxquelles'] }),
      ],
      explanation: {
        lead: '**À** + **lequel**. No feminino não funde: **à laquelle**. No plural: **auxquels**, **auxquelles**.',
        blocks: [
          block('O feminino', 'Duas palavras.', [
            ['la ville **à laquelle** je pense', 'a cidade em que penso'],
          ]),
        ],
      },
    }),
    s('quelque', 'adjective', {
      definition: 'un certain, un peu de',
      definitionPt: 'algum, um pouco de',
      translationPt: 'algum', english: 'some', topics: ['descriptions'],
      examples: [
        x('____ chose brille au fond du sac.', 'Quelque', 'Alguma coisa brilha no fundo da bolsa.', 'p', { wrong: ['Aucune', 'Chaque', 'Toute'] }),
        x('Il reste ____ espoir et deux olives.', 'quelque', 'Resta alguma esperança e duas azeitonas.', 'p', { wrong: ['chaque', 'aucun', 'tous'] }),
        x('____ rivets plus tard, on est amis.', 'Quelques', 'Alguns rebites mais tarde, somos amigos.', 'p', { wrong: ['Aucuns', 'Chaque', 'Tous'] }),
      ],
      explanation: {
        lead: "Você usa desde A1: **quelque chose**, **quelqu'un**, **quelques**. Agora conhece a mãe deles.",
        blocks: [
          block('Algum lugar', 'Entre 1 e 80.', [
            ['**quelque** part', 'em algum lugar'],
          ]),
        ],
      },
    }),
    s('justement', 'adverb', {
      definition: 'exactement, juste à ce moment',
      definitionPt: 'exatamente, bem nesse momento',
      translationPt: 'justamente', english: 'precisely', topics: ['communication'],
      examples: [
        x('On parlait ____ de toi et du fromage.', 'justement', 'A gente estava falando justamente de você e do queijo.', 'im', { wrong: ['jamais', 'rarement', 'ailleurs'] }),
        x("Il pleut ? ____, j'ai vendu mon parapluie.", 'Justement', 'Está chovendo? Justo agora que vendi o meu guarda-chuva.', 'p', { wrong: ['Jamais', 'Ailleurs', 'Heureusement'] }),
        x("C'est ____ ce rivet que je cherchais.", 'justement', 'É justamente este rebite que eu procurava.', 'im', { wrong: ['rarement', 'ailleurs', 'autrefois'] }),
      ],
      explanation: {
        lead: 'Na discussão, vira o jogo: **justement !**, "exatamente por isso!". Gustave adora.',
        blocks: [
          block('Virar o jogo', 'Dedo no ar.', [
            ['ah, mais **justement** !', 'ah, mas é justamente isso!'],
          ]),
        ],
      },
    }),
    s('signifier', 'verb', {
      definition: 'avoir comme sens, vouloir dire',
      definitionPt: 'ter como sentido, querer dizer',
      translationPt: 'significar', english: 'to mean', topics: ['communication'],
      examples: [
        x('Ce feu rouge ____ « accélère » pour mon oncle.', 'signifie', 'Este sinal vermelho significa "acelere" para o meu tio.'),
        x("Qu'ont ____ ces quatre-vingts villes pour toi ?", 'signifié', 'O que significaram essas oitenta cidades para você?', 'pc'),
        x('Un silence peut ____ oui, ou « je mâche ».', 'signifier', 'Um silêncio pode significar sim, ou "estou mastigando".', 'inf'),
      ],
      explanation: {
        lead: 'Mais comum na fala: **vouloir dire**. "O que quer dizer?" você já pergunta há oitenta cidades.',
        blocks: [
          block('Na fala', 'A primeira pergunta de todas.', [
            ["qu'est-ce que ça **veut** dire ?", 'o que isso quer dizer?'],
          ]),
        ],
      },
    }),
    s('dès que', 'conjunction', {
      definition: "aussitôt qu'une chose arrive",
      definitionPt: 'logo que uma coisa acontece',
      translationPt: 'assim que', english: 'as soon as', topics: ['time'],
      examples: [
        x('____ ça brille, tout le monde se tait.', 'Dès que', 'Assim que brilha, todo mundo se cala.', 'p', { wrong: ['Bien que', 'Afin que', 'Quoique'] }),
        x('Écris-moi ____ tu passes le pont.', 'dès que', 'Me escreva assim que passar a ponte.', 'i', { wrong: ['bien que', 'quoique', 'afin que'] }),
        x("Il pleure ____ l'accordéon commence.", 'dès que', 'Ele chora assim que o acordeão começa.', 'p', { wrong: ['bien que', 'afin que', 'quoique'] }),
      ],
      explanation: {
        lead: 'Só **dès**, com hora ou lugar: **dès huit heures**, já a partir das oito.',
        blocks: [
          block('Já a partir de', 'Cedo!', [
            ['**dès** demain', 'já a partir de amanhã'],
          ]),
        ],
      },
    }),
    s('à condition que', 'conjunction', {
      definition: 'seulement si',
      definitionPt: 'só se',
      translationPt: 'contanto que, desde que', english: 'provided that', topics: ['communication'],
      examples: [
        x('Je monte, ____ tu ne lâches pas ma main.', 'à condition que', 'Eu subo, contanto que você não solte a minha mão.', 'p', { wrong: ['tandis que', 'parce que', 'bien que'] }),
        x('Le chien entre, ____ son maître porte un nœud.', 'à condition que', 'O cachorro entra, desde que o dono use um laço.', 'p', { wrong: ['bien que', 'tandis que', 'quoique'] }),
        x('On rentre, ____ ce soit pour repartir.', 'à condition que', 'A gente volta para casa, desde que seja para partir de novo.', 'p', { wrong: ['bien que', 'tandis que', 'parce que'] }),
      ],
      explanation: {
        lead: 'Contrato com subjuntivo. Mesmo sujeito: **à condition de**. Sem contrato: **sans condition**.',
        blocks: [
          block('Mesmo sujeito', 'Mais curto.', [
            ['**à condition de** réserver', 'desde que se reserve'],
          ]),
        ],
      },
    }),
    s('bien que', 'conjunction', {
      definition: 'malgré le fait que',
      definitionPt: 'apesar do fato de',
      translationPt: 'embora, ainda que', english: 'although, even though', topics: ['communication'],
      examples: [
        x('____ la route finisse, le voyage continue.', 'Bien que', 'Embora a estrada termine, a viagem continua.', 'p', { wrong: ['Parce que', 'Dès que', 'Afin que'] }),
        x('Il sourit, ____ ses pieds fument.', 'bien que', 'Ele sorri, embora os pés estejam soltando fumaça.', 'p', { wrong: ['parce que', 'afin que', 'pourvu que'] }),
        x('____ petit, le bus a traversé la moitié du monde.', 'Bien que', 'Embora pequeno, o ônibus atravessou meio mundo.', 'pc', { wrong: ['Parce que', 'Dès que', 'Afin que'] }),
      ],
      explanation: {
        lead: 'Subjuntivo, sempre. O mesmo com **quoique**, mais raro na fala. Na rua: **même si**, sem subjuntivo!',
        blocks: [
          block('Na rua', 'Sem subjuntivo, que alívio.', [
            ["**même si** c'est loin", 'mesmo que seja longe'],
          ]),
        ],
      },
    }),
    s('surmonter', 'verb', {
      definition: 'réussir à passer une difficulté',
      definitionPt: 'conseguir passar por uma dificuldade',
      translationPt: 'superar', english: 'to overcome', topics: ['actions', 'feelings'],
      antonym: ['échouer', 'fracassar'],
      examples: [
        x('Elle ____ sa peur, une marche à la fois.', 'surmonte', 'Ela supera o medo, um degrau de cada vez.'),
        x('Tu as ____ le subjonctif, le reste est facile.', 'surmonté', 'Você superou o subjuntivo, o resto é fácil.', 'pc'),
        x('Pour ____ un chagrin : soupe, amis, marche.', 'surmonter', 'Para superar uma tristeza: sopa, amigos, caminhada.', 'inf'),
      ],
      explanation: {
        lead: '**Sur** + **monter**: subir em cima do problema. E olhar a vista.',
        blocks: [
          block('Insuperável?', 'Nada é.', [
            ['un obstacle **surmontable**', 'um obstáculo superável'],
          ]),
        ],
      },
    }),
    s('récit', 'noun', {
      definition: 'histoire racontée',
      definitionPt: 'história contada',
      translationPt: 'relato, narrativa', english: 'account, story', gender: 'm', topics: ['communication'],
      examples: [
        x('Son ____ dure plus longtemps que le voyage.', 'récit', 'O relato dele dura mais que a viagem.'),
        x('Un ____ avec un bus, un pneu et un baiser.', 'récit', 'Uma história com um ônibus, um pneu e um beijo.'),
        x('Les ____ de voyage grossissent, comme les poissons.', 'récits', 'Os relatos de viagem aumentam, como os peixes.'),
      ],
      explanation: {
        lead: 'Do verbo **réciter**. O seu está no Diário: folheie. A primeira página diz "bonjour".',
        blocks: [
          block('Era uma vez', 'Todo relato começa assim.', [
            ['il était une **fois**...', 'era uma vez...'],
          ]),
        ],
      },
    }),
    s('accueil', 'noun', {
      definition: "manière de recevoir quelqu'un ; aussi, bureau à l'entrée",
      definitionPt: 'maneira de receber alguém; também, balcão na entrada',
      translationPt: 'acolhida, recepção', english: 'welcome, reception', gender: 'm', topics: ['greetings', 'places'],
      examples: [
        x('Un ____ si chaud que la glace a fondu.', 'accueil', 'Uma acolhida tão calorosa que o sorvete derreteu.', 'pc'),
        x("Demandez à l'____, ils savent tout, sauf l'heure.", 'accueil', 'Pergunte na recepção, eles sabem tudo, menos a hora.', 'i'),
        x("L'____ des Parisiens ? Un sourire, bien caché.", 'accueil', 'A acolhida dos parisienses? Um sorriso, bem escondido.'),
      ],
      explanation: {
        lead: '"A-kœy". O "u" antes do "e", como em **cueillir** e **orgueil**. No site: **page d\'accueil**.',
        blocks: [
          block('No site', 'O botão da casinha.', [
            ["la page d'**accueil**", 'a página inicial'],
          ]),
        ],
      },
    }),
    s('prétendre', 'verb', {
      definition: 'affirmer une chose, vraie ou pas',
      definitionPt: 'afirmar uma coisa, verdadeira ou não',
      translationPt: 'afirmar, alegar', english: 'to claim', topics: ['communication'],
      examples: [
        x("Il ____ connaître Marcel depuis l'école.", 'prétend', 'Ele afirma conhecer Marcel desde a escola.'),
        x("Elle a ____ que l'ascenseur était timide.", 'prétendu', 'Ela alegou que o elevador era tímido.', 'pc'),
        x("On ne va pas ____ que c'était facile.", 'prétendre', 'Não vamos afirmar que foi fácil.', 'inf'),
      ],
      explanation: {
        lead: "Último falso amigo da viagem: não é pretender! Pretender é **avoir l'intention de**.",
        blocks: [
          block('O verdadeiro "pretender"', 'Plano na mão.', [
            ["j'ai l'**intention** de revenir", 'pretendo voltar'],
          ]),
        ],
      },
    }),
    s('laquelle', 'pronoun', {
      definition: 'quelle chose ou personne, au féminin',
      definitionPt: 'que coisa ou pessoa, no feminino',
      translationPt: 'qual, a qual', english: 'which one', topics: ['communication'],
      examples: [
        x('De ces rues, ____ mène à la tour ?', 'laquelle', 'Destas ruas, qual leva à torre?', 'p', { wrong: ['auquel', 'lesquels', 'quiconque'] }),
        x('____ de ces langues parles-tu en rêvant ?', 'Laquelle', 'Qual dessas línguas você fala sonhando?', 'p', { wrong: ['Quiconque', 'Auquel', 'Lesquels'] }),
        x('La valise dans ____ dort le chat est la mienne.', 'laquelle', 'A mala na qual o gato dorme é a minha.', 'p', { wrong: ['auquel', 'lequel', 'lesquels'] }),
      ],
      explanation: {
        lead: 'Você já a usou perguntando "qual delas?". **Lequel, laquelle, lesquels, lesquelles**: artigo colado em **quel**.',
        blocks: [
          block('Os quatro irmãos', 'Escolha.', [
            ['**lequel**, **laquelle**, **lesquels**, **lesquelles**', 'qual, quais'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p("Vouloir, c'est pouvoir", {
      definition: 'avec de la volonté, on réussit',
      definitionPt: 'Zero francês em casa. Hoje, discute com o porteiro.',
      translationPt: 'querer é poder', english: "Where there's a will, there's a way", topics: ['actions'],
      example: { text: "Quatre-vingts villes en bus ! ____, c'est pouvoir.", answer: 'Vouloir', wrong: ['Voulant', 'Voler', 'Vouloirs'], pt: 'Oitenta cidades de ônibus! Querer é poder.' },
      explanation: {
        lead: 'Igual ao nosso, com uma vírgula para respirar. Você provou que é verdade.',
        blocks: [
          block('A sua força', 'Teimosia de primeira.', [
            ['une **volonté** de fer', 'uma vontade de ferro'],
          ]),
        ],
      },
    }),
    p('Qui vivra verra', {
      definition: 'on saura plus tard ce qui va se passer',
      definitionPt: '"E depois de Paris?" O viajante dobra o mapa.',
      translationPt: 'quem viver verá', english: 'Time will tell', topics: ['time'],
      example: { text: 'La prochaine route ? Qui ____ verra.', answer: 'vivra', wrong: ['vivre', 'verrat', 'vivant'], pt: 'A próxima estrada? Quem viver verá.' },
      explanation: {
        lead: 'Dois futuros irregulares em três palavras: **vivra**, **verra**. Que bela despedida da gramática.',
        blocks: [
          block('Os dois verbos', 'Ver e viver.', [
            ['je **vivrai**, je **verrai**', 'viverei, verei'],
          ]),
        ],
      },
    }),
    p('Croiser les doigts', {
      definition: 'espérer très fort que ça marche',
      definitionPt: 'Joelho no chão, caixinha aberta. A praça prende a respiração.',
      translationPt: 'cruzar os dedos', english: "To keep one's fingers crossed", topics: ['feelings'],
      example: { text: 'Il va la demander en mariage, il faut croiser les ____.', answer: 'doigts', wrong: ['droits', 'doigt', 'toits'], pt: 'Ele vai pedi-la em casamento, é preciso cruzar os dedos.' },
      explanation: {
        lead: 'Mesmos dedos, mesma torcida. O palavrão da sorte, **merde !**, fica para o teatro.',
        blocks: [
          block('Um dedo de', 'Medida francesa de vinho.', [
            ['un **doigt** de vin', 'um dedo de vinho'],
          ]),
        ],
      },
    }),
    p('Décrocher la lune', {
      definition: "réussir l'impossible, ou offrir l'impossible à quelqu'un",
      definitionPt: 'A escada mais alta de Paris e um laço de fita.',
      translationPt: 'dar o céu e as estrelas, alcançar o impossível', english: 'To reach for the moon', topics: ['actions', 'feelings'],
      example: { text: 'Pour elle, il voudrait décrocher la ____.', answer: 'lune', wrong: ['laine', 'une', 'lunes'], pt: 'Para ela, ele queria dar o céu e as estrelas.' },
      explanation: {
        lead: '**Décrocher**: tirar do gancho, a lua como um casaco. A 300 metros, já é meio caminho.',
        blocks: [
          block('O gancho', 'Também do telefone.', [
            ['**décrocher** le téléphone', 'atender o telefone'],
          ]),
        ],
      },
    }),
    p('Avoir des étoiles dans les yeux', {
      definition: "être plein de joie et d'admiration",
      definitionPt: 'Oito em ponto. A menina larga o sorvete.',
      translationPt: 'ter os olhos brilhando', english: 'To be starry-eyed', topics: ['feelings'],
      example: { text: "Quand la tour s'allume, même Gustave semble avoir des ____ dans les yeux.", answer: 'étoiles', wrong: ['toiles', 'étoile', 'étables'], pt: 'Quando a torre se acende, até Gustave parece estar com os olhos brilhando.' },
      explanation: {
        lead: 'Não são estrelas: são vinte mil lâmpadas. Ou os seus olhos.',
        blocks: [
          block('A avenida', 'Doze ruas em estrela.', [
            ["la place de l'**Étoile**", 'a praça da Estrela'],
          ]),
        ],
      },
    }),
    p("Paris ne s'est pas fait en un jour", {
      definition: 'les grandes choses demandent du temps',
      definitionPt: 'Dois anos de obra, dois milhões e meio de rebites.',
      translationPt: 'Roma não se fez em um dia', english: "Rome wasn't built in a day", topics: ['time'],
      example: { text: "Un mot après l'autre : Paris ne s'est pas ____ en un jour.", answer: 'fait', wrong: ['faite', 'faire', 'fête'], pt: 'Uma palavra depois da outra: Roma não se fez em um dia.' },
      explanation: {
        lead: 'Nós dizemos Roma; os parisienses, claro, dizem Paris. Roma nem ficou sabendo.',
        blocks: [
          block('A outra', 'Também existe.', [
            ["**Rome** ne s'est pas faite en un jour", 'Roma não se fez em um dia'],
          ]),
        ],
      },
    }),
    p('Les doigts dans le nez', {
      definition: 'très facilement (familier)',
      definitionPt: 'Mil seiscentos e sessenta e cinco degraus, assobiando.',
      translationPt: 'com o pé nas costas', english: "With one's eyes closed", topics: ['descriptions'],
      example: { text: 'Commander un café en français ? Les doigts dans le ____ !', answer: 'nez', wrong: ['né', 'nid', 'net'], pt: 'Pedir um café em francês? Com o pé nas costas!' },
      explanation: {
        lead: 'Nós usamos o pé, eles usam o nariz. Nenhum dos dois é recomendado no restaurante.',
        blocks: [
          block('Na primeira cidade', 'Lembra?', [
            ["un **café**, s'il vous plaît", 'um café, por favor'],
          ]),
        ],
      },
    }),
    p('Être au septième ciel', {
      definition: 'être au comble du bonheur',
      definitionPt: 'Ela disse sim há três dias. Ele ainda põe sal no café.',
      translationPt: 'estar no sétimo céu', english: 'To be in seventh heaven', topics: ['feelings'],
      example: { text: 'Depuis le « oui », il semble être au septième ____.', answer: 'ciel', wrong: ['sel', 'cieux', 'étage'], pt: 'Desde o "sim", ele parece estar no sétimo céu.' },
      explanation: {
        lead: 'Sete andares de céu, como para nós. O elevador da torre só vai até o terceiro.',
        blocks: [
          block('Os andares', 'Aqui se conta diferente: o térreo é zero.', [
            ['au troisième **étage**', 'no terceiro andar'],
          ]),
        ],
      },
    }),
    p("Tant qu'à faire", {
      definition: "puisqu'on y est, autant en profiter",
      definitionPt: 'Já subiram até o segundo andar. O elevador do topo está ali.',
      translationPt: 'já que estamos aqui', english: "While we're at it", topics: ['communication'],
      example: { text: "Montons au sommet, tant qu'à ____ !", answer: 'faire', wrong: ['fait', 'fer', 'foire'], pt: 'Vamos subir ao topo, já que estamos aqui!' },
      explanation: {
        lead: 'Frase de quem para no meio do caminho e pede a sobremesa. Sem tradução exata, mas com espírito igual.',
        blocks: [
          block('Também', 'Mão no cardápio.', [
            ['**autant** en profiter', 'melhor aproveitar'],
          ]),
        ],
      },
    }),
    p('Verser une petite larme', {
      definition: 'pleurer un peu, avec émotion',
      definitionPt: 'O motor desliga. Silêncio. Alguém procura um lenço.',
      translationPt: 'deixar cair uma lágrima', english: 'To shed a tear', topics: ['feelings'],
      example: { text: 'À la fin du voyage, on a le droit de verser une petite ____.', answer: 'larme', wrong: ['lame', 'larmes', 'arme'], pt: 'No fim da viagem, a gente tem o direito de deixar cair uma lágrima.' },
      explanation: {
        lead: 'Gustave guarda lenços no bolso esquerdo. E parafusos no direito. Já trocou os dois.',
        blocks: [
          block('De alegria', 'O melhor tipo.', [
            ['des **larmes** de joie', 'lágrimas de alegria'],
          ]),
        ],
      },
    }),
    p('Prendre la clé des champs', {
      definition: "partir librement, s'en aller",
      definitionPt: 'A gaiola aberta. O escritório vazio. O sol lá fora.',
      translationPt: 'ganhar o mundo, dar no pé', english: 'To take off, to run away', topics: ['transport'],
      example: { text: 'À peine garé, ce bus rêve déjà de prendre la clé des ____.', answer: 'champs', wrong: ['chants', 'camps', 'chambres'], pt: 'Mal estacionou, este ônibus já sonha em ganhar o mundo.' },
      explanation: {
        lead: 'A chave dos campos abre tudo. A avenida aqui ao lado são **les Champs-Élysées**!',
        blocks: [
          block('Ao lado', 'Os campos dos heróis.', [
            ['les **Champs**-Élysées', 'a avenida Champs-Élysées'],
          ]),
        ],
      },
    }),
    p("À cœur vaillant, rien d'impossible", {
      definition: 'avec du courage, on peut tout réussir',
      definitionPt: 'Lama, polvo, tempestade, subjuntivo. E ele chegou.',
      translationPt: 'para quem tem coragem, nada é impossível', english: 'Nothing is impossible to a willing heart', topics: ['feelings'],
      example: { text: "Ce bus a escaladé les Alpes : à cœur ____, rien d'impossible !", answer: 'vaillant', wrong: ['brillant', 'vaillants', 'vivant'], pt: 'Este ônibus escalou os Alpes: para quem tem coragem, nada é impossível!' },
      explanation: {
        lead: 'Lema de Jacques Cœur, um mercador de Bourges: ele brincou com o próprio sobrenome!',
        blocks: [
          block('O valente', 'O alfaiate do conto.', [
            ['le **vaillant** petit tailleur', 'o alfaiate valente'],
          ]),
        ],
      },
    }),
    p('À la bonne heure !', {
      definition: "c'est très bien, tant mieux",
      definitionPt: '"Vou ficar mais uma noite!" Gustave tira o quepe.',
      translationPt: 'que ótimo!', english: "Well done!, That's great!", topics: ['greetings'],
      example: { text: 'Vous restez dîner ? À la bonne ____ !', answer: 'heure', wrong: ['heures', 'erreur', 'sœur'], pt: 'Vocês ficam para jantar? Que ótimo!' },
      explanation: {
        lead: 'Antiga e elegante. Falso eco do nosso "na hora certa": aqui, é só alegria.',
        blocks: [
          block('Na hora', 'Nem um minuto depois.', [
            ["arriver à l'**heure**", 'chegar na hora'],
          ]),
        ],
      },
    }),
    p('Le meilleur pour la fin', {
      definition: 'on garde la chose la plus belle pour terminer',
      definitionPt: 'O último bombom da caixa. Recheio de caramelo.',
      translationPt: 'o melhor fica para o final', english: 'Save the best for last', topics: ['time'],
      example: { text: "On monte tout en haut : j'ai gardé le ____ pour la fin !", answer: 'meilleur', wrong: ['mieux', 'meilleure', 'meuble'], pt: 'Vamos lá para o alto: guardei o melhor para o final!' },
      explanation: {
        lead: '**Meilleur**, e não "plus bon": você aprendeu lá atrás. O melhor card também ficou para o fim.',
        blocks: [
          block('Aliás', 'A resposta do café.', [
            ["c'est le **meilleur** !", 'é o melhor!'],
          ]),
        ],
      },
    }),
    p('Vive la vie !', {
      definition: 'on crie sa joie de vivre',
      definitionPt: 'Fogos, música, gente estranha se abraçando.',
      translationPt: 'viva a vida!', english: 'Hurray for life!', topics: ['feelings'],
      example: { text: 'Minuit, la tour brille, et la foule crie : « Vive la ____ ! »', answer: 'vie', wrong: ['ville', 'vue', 'vis'], pt: 'Meia-noite, a torre brilha, e a multidão grita: "Viva a vida!"' },
      explanation: {
        lead: 'A última expressão da viagem. **Vive** tudo: a França, os noivos, as férias, você.',
        blocks: [
          block('Os noivos', 'Arroz no ar.', [
            ['**vive** les mariés !', 'vivam os noivos!'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('toureiffel-banc', 'Le dernier banc', {
      cefr: 'B2',
      summaryPt: 'Debaixo da torre: um banco, um crepe e alguém que está começando',
      topics: ['transport', 'feelings'],
      dialogue: {
        scene: 'Sous la tour, une jeune voyageuse te demande comment tu as appris le français.',
        scenePt: 'Debaixo da torre, uma jovem viajante pergunta como você aprendeu francês.',
        partner: { name: 'Louison, routarde', icon: '🌠' },
        turns: [
          { speaker: 'them', text: "Pardon, ce bus jaune, il est à vous ? Il a l'air d'avoir fait le tour du monde.", pt: 'Desculpe, aquele ônibus amarelo é seu? Parece que deu a volta ao mundo.' },
          { speaker: 'you', text: '____ petit, le bus a traversé la moitié du monde. Il est très fier.', answer: 'Bien que', wrong: ['Parce que', 'Dès que', 'Afin que'], pt: 'Embora pequeno, o ônibus atravessou meio mundo. Está muito orgulhoso.' },
          { speaker: 'them', text: "Et vous parlez français avec tout le monde ! Vous l'avez appris où ?", pt: 'E você fala francês com todo mundo! Onde aprendeu?' },
          { speaker: 'you', text: "Sur la route, une ville après l'autre.", pt: 'Na estrada, uma cidade depois da outra.', wrong: ["Sur la route, une ville après l'autres.", "Sur le route, une ville après l'autre.", 'Sur la route, une ville après autre.'] },
          { speaker: 'them', text: "Moi, je commence l'espagnol demain. J'ai peur d'avoir l'air bête.", pt: 'Eu começo espanhol amanhã. Tenho medo de parecer boba.' },
          { speaker: 'you', text: "Les ____ d'hier sont tes blagues d'aujourd'hui. Tu vas adorer.", answer: 'défis', wrong: ['défi', 'désirs', 'deuils'], pt: 'Os desafios de ontem são as suas piadas de hoje. Você vai adorar.' },
          { speaker: 'them', text: "Facile à dire ! Et si j'oublie tout ?", pt: 'Fácil falar! E se eu esquecer tudo?' },
          { speaker: 'you', text: "Tu oublieras, puis tu reviendras. C'est normal.", pt: 'Você vai esquecer, depois vai voltar. É normal.', wrong: ["Tu oublieras, puis tu revenir. C'est normal.", "Tu oublierai, puis tu reviendras. C'est normal.", "Tu oublieras, puis tu revenais. C'est normal."] },
          { speaker: 'them', text: "Vous avez eu envie d'arrêter, parfois ?", pt: 'Você teve vontade de parar, às vezes?' },
          { speaker: 'you', text: "____, c'est tomber une fois de moins que l'escalier. Je suis tombé souvent !", answer: 'Persévérer', wrong: ['Persévérons', 'Persévérez', 'Persévérions'], pt: 'Perseverar é cair uma vez a menos que a escada. Eu caí muitas vezes!' },
          { speaker: 'them', text: 'Ha ha ! Et la ville la plus belle ?', pt: 'Ha, ha! E a cidade mais bonita?' },
          { speaker: 'you', text: "Celle où j'ai compris ma première blague.", pt: 'Aquela em que entendi a minha primeira piada.', wrong: ["Celui où j'ai compris ma première blague.", "Celle où j'ai compris mon premier blague.", "Celle où j'ai comprendre ma première blague."] },
          { speaker: 'them', text: "Vous l'avez racontée à quelqu'un ?", pt: 'Você contou para alguém?' },
          { speaker: 'you', text: 'Les ____ de voyage grossissent, comme les poissons. Elle est très longue, maintenant.', answer: 'récits', wrong: ['récit', 'recettes', 'récoltes'], pt: 'Os relatos de viagem aumentam, como os peixes. Agora ela está bem comprida.' },
          { speaker: 'them', text: 'Vous avez un conseil pour moi ? Un seul.', pt: 'Você tem um conselho para mim? Um só.' },
          { speaker: 'you', text: "Un mot après l'autre : Paris ne s'est pas ____ en un jour.", answer: 'fait', wrong: ['faite', 'faire', 'fête'], pt: 'Uma palavra depois da outra: Roma não se fez em um dia.' },
          { speaker: 'them', text: "Je l'écris dans mon carnet. Oh, regardez, elle s'allume !", pt: 'Vou escrever no meu caderno. Oh, olhe, está acendendo!' },
          { speaker: 'you', text: '____ ça brille, tout le monde se tait. Écoute...', answer: 'Dès que', wrong: ['Bien que', 'Afin que', 'Quoique'], pt: 'Assim que brilha, todo mundo se cala. Escute...' },
          { speaker: 'them', text: "... C'est vrai. Même les vendeurs de porte-clés.", pt: '... É verdade. Até os vendedores de chaveiro.' },
          { speaker: 'you', text: 'Tiens, prends ce porte-clés. Il porte chance.', pt: 'Tome, fique com este chaveiro. Ele dá sorte.', wrong: ['Tiens, prendre ce porte-clés. Il porte chance.', 'Tiens, prends cette porte-clés. Il porte chance.', 'Tiens, prends ce porte-clés. Il portes chance.'] },
          { speaker: 'them', text: "Pour de vrai ? Mais il vient d'où ?", pt: 'De verdade? Mas de onde ele é?' },
          { speaker: 'you', text: "D'une petite ville du Brésil, comme moi.", pt: 'De uma cidadezinha do Brasil, como eu.', wrong: ["D'un petite ville du Brésil, comme moi.", "D'une petite ville de Brésil, comme moi.", "D'une petite ville du Brésil, comme je."] },
          { speaker: 'them', text: "Merci ! Je le garderai jusqu'à ma dernière ville.", pt: 'Obrigada! Vou guardá-lo até a minha última cidade.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Gustave affirme que le but d'un voyage est l'arrivée. Toi, tu penses que c'est le chemin.",
      scenePt: 'Gustave afirma que o objetivo de uma viagem é a chegada. Você acha que é o caminho.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Trois cents mètres ! Pendant deux ans, les ouvriers n'ont rêvé que du sommet. L'arrivée, voilà tout.", pt: 'Trezentos metros! Durante dois anos, os operários só sonharam com o topo. A chegada, só isso.' },
        { speaker: 'you', text: "La ____ compte moins que les sandwichs. C'est mon avis.", answer: 'destination', wrong: ['destinations', 'délégation', 'dessinateur'], pt: 'O destino importa menos que os sanduíches. É a minha opinião.' },
        { speaker: 'them', text: 'Des sandwichs ! Devant ma tour ! Et sans arrivée, on tourne en rond.', pt: 'Sanduíches! Diante da minha torre! E sem chegada a gente anda em círculos.' },
        { speaker: 'you', text: 'On peut tourner en rond et être heureux.', pt: 'Dá para andar em círculos e ser feliz.', wrong: ['On peut tourne en rond et être heureux.', 'On peux tourner en rond et être heureux.', 'On peut tourner en rond et est heureux.'] },
        { speaker: 'them', text: '... Le manège, là-bas, dirait la même chose. Continuez.', pt: '... O carrossel ali diria a mesma coisa. Continue.' },
        { speaker: 'you', text: 'Ce que je raconte, ce sont les pannes.', pt: 'O que eu conto são os enguiços.', wrong: ['Ce qui je raconte, ce sont les pannes.', 'Ce que je raconter, ce sont les pannes.', "Ce que je raconte, c'est sont les pannes."] },
        { speaker: 'them', text: "Les pannes ? Personne n'encadre une panne !", pt: 'Os enguiços? Ninguém emoldura um enguiço!' },
        { speaker: 'you', text: 'Une ____ pleine de détours et de fromages. Je ne changerais rien.', answer: 'trajectoire', wrong: ['trajectoires', 'trajet', 'trottoir'], pt: 'Uma trajetória cheia de desvios e de queijos. Eu não mudaria nada.' },
        { speaker: 'them', text: 'Moi, je serre des boulons. Le même chemin, chaque matin, depuis quarante ans.', pt: 'Eu aperto parafusos. O mesmo caminho, toda manhã, há quarenta anos.' },
        { speaker: 'you', text: 'Et vous connaissez chaque rivet par son nom.', pt: 'E o senhor conhece cada rebite pelo nome.', wrong: ['Et vous connaissez chaque rivets par son nom.', 'Et vous savez chaque rivet par son nom.', 'Et vous connaissez chaque rivet par leur nom.'] },
        { speaker: 'them', text: "Marcel, Odette, le petit Jules... C'est vrai. Je n'ai jamais fini.", pt: 'Marcel, Odette, o pequeno Jules... É verdade. Nunca terminei.' },
        { speaker: 'you', text: "Il monte à pied, ____ l'ascenseur soit vide. Vous le faites exprès ?", answer: 'quoique', wrong: ['parce que', 'pour que', 'dès que'], pt: 'Ele sobe a pé, embora o elevador esteja vazio. O senhor faz isso de propósito?' },
        { speaker: 'them', text: "... L'escalier me raconte la journée. L'ascenseur ne dit que « ding ».", pt: '... A escada me conta o dia. O elevador só diz "ding".' },
        { speaker: 'you', text: 'Vous voyez ? Vous aimez le chemin, vous aussi.', pt: 'Está vendo? O senhor também gosta do caminho.', wrong: ['Vous voyez ? Vous aimez la chemin, vous aussi.', 'Vous voyez ? Vous aimer le chemin, vous aussi.', 'Vous voyez ? Vous aimez le chemin, vous non plus.'] },
        { speaker: 'them', text: 'Mais il faut un sommet, sinon, où regarder ?', pt: 'Mas é preciso um topo, senão, para onde olhar?' },
        { speaker: 'you', text: "À l'____, personne ne parle, tout le monde sourit. C'est beau aussi, je l'admets.", answer: 'arrivée', wrong: ['arrivées', 'arrière', 'araignée'], pt: 'Na chegada, ninguém fala, todo mundo sorri. Também é bonito, admito.' },
        { speaker: 'them', text: "Alors, disons : le chemin pour les jambes, l'arrivée pour les yeux.", pt: 'Então digamos: o caminho para as pernas, a chegada para os olhos.' },
        { speaker: 'you', text: "Montons au sommet, tant qu'à ____ !", answer: 'faire', wrong: ['fait', 'fer', 'foire'], pt: 'Vamos subir ao topo, já que estamos aqui!' },
        { speaker: 'them', text: "Au sommet ? Maintenant ? L'ascenseur est fermé.", pt: 'Ao topo? Agora? O elevador está fechado.' },
        { speaker: 'you', text: 'Tant mieux, le chemin sera plus long.', pt: 'Melhor ainda, o caminho vai ser mais longo.', wrong: ['Tant meilleur, le chemin sera plus long.', 'Tant mieux, le chemin sera plus longue.', 'Tant mieux, le chemin serait plus long que.'] },
        { speaker: 'them', text: 'À pied, bien sûr. Mille six cent soixante-cinq marches. Je vous présenterai Marcel.', pt: 'A pé, claro. Mil seiscentos e sessenta e cinco degraus. Vou apresentar o Marcel.' },
      ],
    },
    {
      scene: "Un couple veut se fiancer en haut de la tour, mais l'ascenseur est en panne. Tu aides Gustave à trouver un plan.",
      scenePt: 'Um casal quer ficar noivo no alto da torre, mas o elevador enguiçou. Você ajuda Gustave a achar um plano.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "L'ascenseur boude ! Et le jeune homme a la bague dans une main et le vertige dans l'autre.", pt: 'O elevador está emburrado! E o rapaz tem o anel numa mão e a vertigem na outra.' },
        { speaker: 'you', text: "____ l'ascenseur marche ! Il reste combien de temps ?", answer: 'Pourvu que', wrong: ['Bien que', 'Tandis que', 'Quoique'], pt: 'Tomara que o elevador funcione! Quanto tempo resta?' },
        { speaker: 'them', text: "La tour s'illumine dans vingt minutes. Il voulait ce moment-là.", pt: 'A torre se ilumina em vinte minutos. Ele queria esse momento.' },
        { speaker: 'you', text: "Et le premier étage, par l'escalier ?", pt: 'E o primeiro andar, pela escada?', wrong: ["Et le première étage, par l'escalier ?", "Et le premier étage, pour l'escalier ?", "Et le premier étage, par l'escalière ?"] },
        { speaker: 'them', text: "Trois cents marches. La demoiselle a des talons. Elle croit qu'on va manger une glace.", pt: 'Trezentos degraus. A moça está de salto. Ela acha que vão tomar um sorvete.' },
        { speaker: 'you', text: "Elle ____ sa peur, une marche à la fois. Et lui aussi, je l'espère.", answer: 'surmonte', wrong: ['surmonter', 'surmontons', 'surmontez'], pt: 'Ela supera o medo, um degrau de cada vez. E ele também, espero.' },
        { speaker: 'them', text: 'Il est vert. Tenez-le par le bras, je passe devant avec la lampe.', pt: 'Ele está verde. Segure-o pelo braço, eu vou na frente com a lanterna.' },
        { speaker: 'you', text: 'Respirez, et regardez seulement mes chaussures.', pt: 'Respire, e olhe só para os meus sapatos.', wrong: ['Respirer, et regardez seulement mes chaussures.', 'Respirez, et regardez seulement mon chaussures.', 'Respirez, et regardez seul mes chaussures.'] },
        { speaker: 'them', text: 'Cent marches ! Deux cents ! La demoiselle demande où sont les glaces.', pt: 'Cem degraus! Duzentos! A moça pergunta onde estão os sorvetes.' },
        { speaker: 'you', text: "Dites-lui qu'elles sont au premier.", pt: 'Diga a ela que estão no primeiro andar.', wrong: ["Dites-la qu'elles sont au premier.", "Dites-lui qu'elle sont au premier.", 'Dites-lui que elles sont au premier.'] },
        { speaker: 'them', text: "Trois cents ! On y est ! Plus qu'une minute ! Il a perdu la bague ?!", pt: 'Trezentos! Chegamos! Falta um minuto! Ele perdeu o anel?!' },
        { speaker: 'you', text: "____ chose brille au fond du sac. C'est elle ! Je l'ai !", answer: 'Quelque', wrong: ['Aucune', 'Chaque', 'Toute'], pt: 'Alguma coisa brilha no fundo da bolsa. É ele! Peguei!' },
        { speaker: 'them', text: 'Donnez ! Vite ! Il est à genoux ! Marcel, tiens-toi bien !', pt: 'Me dê! Rápido! Ele está de joelhos! Marcel, comporte-se!' },
        { speaker: 'you', text: 'Il va la demander en mariage, il faut croiser les ____.', answer: 'doigts', wrong: ['droits', 'doigt', 'toits'], pt: 'Ele vai pedi-la em casamento, é preciso cruzar os dedos.' },
        { speaker: 'them', text: "Silence... La tour s'allume... Elle pleure... Elle rit...", pt: 'Silêncio... A torre se acende... Ela está chorando... Está rindo...' },
        { speaker: 'you', text: 'Alors ? Elle a dit quoi ?', pt: 'E então? O que ela disse?', wrong: ['Alors ? Elle a dit que ?', 'Alors ? Elle est dit quoi ?', 'Alors ? Elle a dite quoi ?'] },
        { speaker: 'them', text: 'OUI ! Elle a dit oui ! Et ensuite : « Et ma glace ? »', pt: 'SIM! Ela disse sim! E em seguida: "E o meu sorvete?"' },
        { speaker: 'you', text: 'Vous restez dîner ? À la bonne ____ !', answer: 'heure', wrong: ['heures', 'erreur', 'sœur'], pt: 'Vocês ficam para jantar? Que ótimo!' },
        { speaker: 'them', text: "On dîne tous les quatre, sur le palier ! L'ascenseur repart, le traître.", pt: 'Nós quatro vamos jantar no andar! O elevador voltou a funcionar, o traidor.' },
        { speaker: 'you', text: "Le ____ part de la tour, le chien part sous le lit. On l'entend d'ici, ce soir !", answer: "feu d'artifice", wrong: ["feux d'artifice", 'feuille', 'fenêtre'], pt: 'Os fogos saem da torre, o cachorro vai para debaixo da cama. Dá para ouvir daqui, esta noite!' },
        { speaker: 'them', text: "Il n'y en avait pas de prévu. C'est votre bus, je crois. Il klaxonne de joie.", pt: 'Não havia fogos previstos. É o seu ônibus, acho. Está buzinando de alegria.' },
      ],
    },
    {
      scene: "En haut de la tour, Gustave te pose la dernière question du voyage : « Qu'est-ce que cette route a changé pour toi ? »",
      scenePt: 'No alto da torre, Gustave faz a última pergunta da viagem: "O que esta estrada mudou para você?"',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Nous y voilà. Le vent, les toits, la Seine. Je pose toujours une question ici. Une seule.', pt: 'Chegamos. O vento, os telhados, o Sena. Sempre faço uma pergunta aqui. Uma só.' },
        { speaker: 'you', text: "J'ai vu des ____, mais celui-ci me voit aussi. Je vous écoute.", answer: 'panoramas', wrong: ['panorama', 'pantomimes', 'paradis'], pt: 'Já vi panoramas, mas este também me vê. Estou ouvindo.' },
        { speaker: 'them', text: "Au début du chemin, tu ne savais dire que « bonjour ». Qu'est-ce que cette route a changé pour toi ?", pt: 'No começo do caminho, você só sabia dizer "bonjour". O que esta estrada mudou para você?' },
        { speaker: 'you', text: "Avant, j'avais peur de me tromper.", pt: 'Antes, eu tinha medo de errar.', wrong: ["Avant, j'ai peur de me tromper.", "Avant, j'avais peur de se tromper.", "Avant, j'avais peur à me tromper."] },
        { speaker: 'them', text: 'Et maintenant ?', pt: 'E agora?' },
        { speaker: 'you', text: 'Maintenant, je me trompe et je continue.', pt: 'Agora, eu erro e continuo.', wrong: ['Maintenant, je se trompe et je continue.', 'Maintenant, je me trompe et je continues.', 'Maintenant, je me tromper et je continue.'] },
        { speaker: 'them', text: "Ha ! C'est la phrase la plus française que j'aie entendue aujourd'hui.", pt: 'Ha! É a frase mais francesa que ouvi hoje.' },
        { speaker: 'you', text: 'Des progrès ____ depuis « bonjour ». Enfin, je crois !', answer: 'époustouflants', wrong: ['époustouflant', 'époustouflante', 'épuisant'], pt: 'Progressos impressionantes desde o "bonjour". Quer dizer, eu acho!' },
        { speaker: 'them', text: "Je confirme. Et les gens ? Tu en gardes quelqu'un ?", pt: 'Confirmo. E as pessoas? Você guarda alguém?' },
        { speaker: 'you', text: 'Oui. Je parle avec eux dans ma tête.', pt: 'Guardo. Falo com eles na minha cabeça.', wrong: ['Oui. Je parle avec ils dans ma tête.', 'Oui. Je parle avec eux dans mon tête.', 'Oui. Je parler avec eux dans ma tête.'] },
        { speaker: 'them', text: 'En français ?', pt: 'Em francês?' },
        { speaker: 'you', text: 'Oui. Même quand je rêve.', pt: 'Sim. Até quando sonho.', wrong: ['Oui. Même quand je rêver.', 'Oui. Même quand je rêves.', 'Oui. Même quand je me rêve.'] },
        { speaker: 'them', text: 'Alors, la langue est à toi. Personne ne pourra te la reprendre, pas même le subjonctif.', pt: 'Então a língua é sua. Ninguém poderá tomá-la de você, nem o subjuntivo.' },
        { speaker: 'you', text: 'Cette ville reste ____ un peu la mienne. Vous aussi, Gustave.', answer: 'à jamais', wrong: ['hier', 'trop tôt', 'la veille'], pt: 'Esta cidade continua para sempre um pouco minha. O senhor também, Gustave.' },
        { speaker: 'them', text: "Attends, j'ai du vent dans l'œil. Dans les deux yeux. Ce vent...", pt: 'Espere, entrou vento no meu olho. Nos dois olhos. Esse vento...' },
        { speaker: 'you', text: 'À la fin du voyage, on a le droit de verser une petite ____.', answer: 'larme', wrong: ['lame', 'larmes', 'arme'], pt: 'No fim da viagem, a gente tem o direito de deixar cair uma lágrima.' },
        { speaker: 'them', text: "Il y a quatre messieurs en bas, avec des épées et des chapeaux à plumes. Ils t'attendent.", pt: 'Há quatro senhores lá embaixo, com espadas e chapéus de pluma. Estão esperando você.' },
        { speaker: 'you', text: 'Trois ____, mais ils sont quatre : comptez ! Je les entends rire.', answer: 'mousquetaires', wrong: ['mousquetaire', 'moustiquaires', 'mousquetons'], pt: 'Três mosqueteiros, mas eles são quatro: conte! Estou ouvindo a risada deles.' },
        { speaker: 'them', text: "Ils voudront vérifier que tu n'as rien oublié. Tu n'as pas peur ?", pt: 'Vão querer verificar se você não esqueceu nada. Não está com medo?' },
        { speaker: 'you', text: "Un peu. Mais j'ai appris à aimer ça.", pt: 'Um pouco. Mas aprendi a gostar disso.', wrong: ["Un peu. Mais j'ai apprendre à aimer ça.", "Un peu. Mais j'ai appris aimer ça.", 'Un peu. Mais je suis appris à aimer ça.'] },
        { speaker: 'them', text: "Alors, descends. Et quand tu auras fini, reviens me voir. Marcel t'aura gardé une place.", pt: 'Então desça. E, quando terminar, volte para me ver. O Marcel terá guardado um lugar para você.' },
        { speaker: 'you', text: '____ la route finisse, le voyage continue. Merci pour tout.', answer: 'Bien que', wrong: ['Parce que', 'Dès que', 'Afin que'], pt: 'Embora a estrada termine, a viagem continua. Obrigado por tudo.' },
        { speaker: 'them', text: "Merci à toi. La nuit est à nous. Bonjour... c'est toujours par là que ça commence.", pt: 'Obrigado a você. A noite é nossa. Bonjour... é sempre por aí que tudo começa.' },
      ],
    },
  ],
}
