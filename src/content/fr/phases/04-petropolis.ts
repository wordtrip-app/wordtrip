import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 4: Petrópolis. The palace and its rooms, school words (read, write, answer), buying, and the
// adjectives that come before the noun.

const s = frenchSense('A1')

export const phase04: Phase = {
  id: 'fr:a1:04',
  number: 4,
  cefr: 'A1',
  city: 'Petrópolis',
  region: 'RJ',
  arrival: 'A serra sobe em curvas até o palácio do imperador. Em Petrópolis você abre portas, lê cartas antigas e aprende a comprar sem gastar a coroa.',
  senses: [
    s('ouvrir', 'verb', {
      definition: "faire qu'une porte ne soit plus fermée",
      definitionPt: 'fazer com que uma porta não fique mais fechada',
      translationPt: 'abrir', english: 'to open', topics: ['actions', 'home'],
      antonym: ['fermer', 'fechar'],
      examples: [
        x("J'____ la fenêtre pour respirer.", 'ouvre', 'Eu abro a janela para respirar.'),
        x('Le palais ____ à dix heures.', 'ouvre', 'O palácio abre às dez horas.'),
        x('Qui a ____ cette boîte ?', 'ouvert', 'Quem abriu esta caixa?', 'pc'),
      ],
      explanation: {
        lead: '**Ouvrir** é "abrir". Termina em "-ir", mas no presente muda como os verbos em "-er".',
        blocks: [
          block('Finais de "parler"', 'Por isso é j\'ouvre, e não "j\'ouvris".', [
            ["j'**ouvre**", 'eu abro'],
            ['vous **ouvrez**', 'o senhor abre'],
          ]),
          block('Aberto', 'A palavra da placa na porta da loja.', [
            ["c'est **ouvert**", 'está aberto'],
            ["c'est **fermé**", 'está fechado'],
          ]),
        ],
      },
    }),
    s('fermer', 'verb', {
      definition: 'bloquer une entrée avec sa porte ou sa clé',
      definitionPt: 'bloquear uma entrada com a sua porta ou a sua chave',
      translationPt: 'fechar', english: 'to close', topics: ['actions', 'home'],
      antonym: ['ouvrir', 'abrir'],
      examples: [
        x('____ la porte, le chien va sortir !', 'Ferme', 'Feche a porta, o cachorro vai sair!', 'i'),
        x('Les magasins ____ à midi.', 'ferment', 'As lojas fecham ao meio-dia.'),
        x("J'ai ____ le gaz avant de partir.", 'fermé', 'Eu fechei o gás antes de sair.', 'pc'),
      ],
      explanation: {
        lead: '**Fermer** é "fechar". Não confunda com "firmar".',
        blocks: [
          block('Trancar', 'Para dizer que usou a chave, acrescente "à clé".', [
            ['**fermer** à clé', 'trancar'],
          ]),
          block('Abre e fecha', 'A pergunta que evita a viagem perdida.', [
            ['vous **fermez** à quelle heure ?', 'a que horas vocês fecham?'],
          ]),
        ],
      },
    }),
    s('entrer', 'verb', {
      definition: "aller à l'intérieur",
      definitionPt: 'ir para dentro',
      translationPt: 'entrar', english: 'to enter, to come in', topics: ['actions', 'places'],
      antonym: ['sortir', 'sair'],
      examples: [
        x('Le chat ____ par la fenêtre.', 'entre', 'O gato entra pela janela.'),
        x('____, je vous en prie.', 'Entrez', 'Entre, por favor.', 'i'),
        x('Nous sommes ____ dans le palais.', 'entrés', 'Nós entramos no palácio.', 'pc'),
      ],
      explanation: {
        lead: '**Entrer** é "entrar". No passado, usa être, como os outros verbos de ir e vir.',
        blocks: [
          block('Entrar em: dans', 'O lugar vem com **"dans"**.', [
            ["j'**entre dans** la salle", 'eu entro na sala'],
          ]),
          block('Entrar ou voltar para casa?', 'Com um "r" na frente, muda de sentido.', [
            ['**entrer**', 'entrar'],
            ['**rentrer**', 'voltar para casa'],
          ]),
        ],
      },
    }),
    s('finir', 'verb', {
      definition: "arriver au bout d'une chose",
      definitionPt: 'chegar ao fim de uma coisa',
      translationPt: 'terminar, acabar', english: 'to finish', topics: ['actions', 'time'],
      synonyms: { terminer: 'terminar' }, antonym: ['commencer', 'começar'],
      examples: [
        x('Je ____ mon livre ce soir.', 'finis', 'Eu termino o meu livro hoje à noite.'),
        x('Vous ____ à quelle heure ?', 'finissez', 'A que horas vocês terminam?'),
        x('La visite ____ dans la salle du trône.', 'finit', 'A visita termina na sala do trono.'),
      ],
      explanation: {
        lead: '**Finir** é o modelo de um grupo grande de verbos em "-ir": choisir, guérir, remplir.',
        blocks: [
          block('Aparece um "-iss-" no plural', 'Com nous, vous e ils, a palavra cresce.', [
            ['je fin**is**', 'eu termino'],
            ['nous fin**iss**ons', 'nós terminamos'],
            ['ils fin**iss**ent', 'eles terminam'],
          ]),
          block('Acabou!', 'Serve para fim de filme, de comida e de namoro.', [
            ["c'est **fini** !", 'acabou!'],
          ]),
        ],
      },
    }),
    s('perdre', 'verb', {
      definition: 'ne plus savoir où est une chose ; aussi, ne pas gagner',
      definitionPt: 'não saber mais onde está uma coisa; também, não ganhar',
      translationPt: 'perder', english: 'to lose', topics: ['actions'],
      antonym: ['trouver', 'encontrar'],
      examples: [
        x('Il ____ toujours ses clés.', 'perd', 'Ele sempre perde as chaves.'),
        x('Tu ____ ton temps avec ce jeu.', 'perds', 'Você perde seu tempo com este jogo.'),
        x('Nous avons ____ le match hier.', 'perdu', 'Nós perdemos o jogo ontem.', 'pc'),
      ],
      explanation: {
        lead: '**Perdre** é "perder": objeto, jogo, tempo ou caminho.',
        blocks: [
          block('Estou perdido!', 'A frase de emergência na rua, com être.', [
            ['je suis **perdu**', 'estou perdido'],
            ['je suis **perdue**', 'estou perdida'],
          ]),
          block('O "d" mudo', 'No singular, ele não se ouve.', [
            ['je per**ds**', 'eu perco'],
            ['ils per**d**ent', 'eles perdem'],
          ]),
        ],
      },
    }),
    s('acheter', 'verb', {
      definition: "donner de l'argent pour avoir une chose",
      definitionPt: 'dar dinheiro para ter uma coisa',
      translationPt: 'comprar', english: 'to buy', topics: ['money'],
      antonym: ['vendre', 'vender'],
      examples: [
        x("J'____ des timbres au tabac.", 'achète', 'Eu compro selos na tabacaria.'),
        x('Vous ____ votre pain où ?', 'achetez', 'Onde a senhora compra o pão?'),
        x('On a ____ une vieille lampe.', 'acheté', 'A gente comprou uma luminária antiga.', 'pc'),
      ],
      explanation: {
        lead: '**Acheter** é "comprar". Um acento aparece e some conforme o final da palavra.',
        blocks: [
          block('Final mudo: "è"', 'O som fica aberto, como em "é".', [
            ["j'ach**è**te", 'eu compro'],
            ['ils ach**è**tent', 'eles compram'],
          ]),
          block('Final que se ouve: "e"', 'Aí o "e" quase desaparece: "ax-tê".', [
            ['vous ach**e**tez', 'o senhor compra'],
          ]),
        ],
      },
    }),
    s('payer', 'verb', {
      definition: "donner l'argent d'un achat",
      definitionPt: 'dar o dinheiro de uma compra',
      translationPt: 'pagar', english: 'to pay', topics: ['money'],
      examples: [
        x('Je ____ le dîner ce soir.', 'paie', 'Eu pago o jantar hoje.'),
        x('Vous ____ par carte ?', 'payez', 'O senhor paga com cartão?'),
        x('Qui a ____ les billets ?', 'payé', 'Quem pagou os ingressos?', 'pc'),
      ],
      explanation: {
        lead: '**Payer** é "pagar". O **"y"** vira **"i"** quando o final é mudo.',
        blocks: [
          block('Y ou i?', 'Na fala, pouca diferença. Na escrita, siga o som do fim.', [
            ['je pa**i**e', 'eu pago'],
            ['nous pa**y**ons', 'nós pagamos'],
          ]),
          block('Dinheiro ou cartão', 'As duas respostas que o vendedor espera.', [
            ['**payer** en liquide', 'pagar em dinheiro'],
            ['**payer** par carte', 'pagar com cartão'],
          ]),
        ],
      },
    }),
    s('montrer', 'verb', {
      definition: "faire voir une chose à quelqu'un",
      definitionPt: 'fazer alguém ver uma coisa',
      translationPt: 'mostrar', english: 'to show', topics: ['actions', 'communication'],
      antonym: ['cacher', 'esconder'],
      examples: [
        x('Le guide nous ____ la couronne.', 'montre', 'O guia nos mostra a coroa.'),
        x('____-moi vos papiers.', 'Montrez', 'Mostre-me os seus documentos.', 'i'),
        x('Elles ____ leurs photos à tout le monde.', 'montrent', 'Elas mostram as fotos para todo mundo.'),
      ],
      explanation: {
        lead: '**Montrer** é "mostrar". Falta o "s" do português, e o "on" soa pelo nariz.',
        blocks: [
          block('Pode me mostrar?', 'Na loja ou com um mapa na mão.', [
            ['vous pouvez me **montrer** ?', 'o senhor pode me mostrar?'],
          ]),
          block('Um parente: a montre', 'O relógio de pulso "mostra" as horas.', [
            ['une **montre**', 'um relógio de pulso'],
          ]),
        ],
      },
    }),
    s('répondre', 'verb', {
      definition: 'parler ou écrire après une question',
      definitionPt: 'falar ou escrever depois de uma pergunta',
      translationPt: 'responder', english: 'to answer', topics: ['communication'],
      antonym: ['demander', 'perguntar'],
      examples: [
        x('Tu ne ____ jamais à mes messages.', 'réponds', 'Você nunca responde às minhas mensagens.'),
        x('Elle ____ en français, bravo !', 'répond', 'Ela responde em francês, parabéns!'),
        x('Ils ont ____ à toutes les questions.', 'répondu', 'Eles responderam a todas as perguntas.', 'pc'),
      ],
      explanation: {
        lead: '**Répondre** é "responder". O "res-" do português virou **"ré-"**.',
        blocks: [
          block('Atender o telefone', 'Também se usa este verbo.', [
            ['**réponds** au téléphone !', 'atenda o telefone!'],
          ]),
          block('Sempre com "à"', 'O que se responde vem com **"à"**.', [
            ['je **réponds à** la question', 'eu respondo à pergunta'],
          ]),
        ],
      },
    }),
    s('lire', 'verb', {
      definition: 'regarder des lettres et les comprendre',
      definitionPt: 'olhar letras e entendê-las',
      translationPt: 'ler', english: 'to read', topics: ['actions', 'hobbies'],
      antonym: ['écrire', 'escrever'],
      examples: [
        x('Je ____ toujours avant de dormir.', 'lis', 'Eu sempre leio antes de dormir.'),
        x('Les élèves ____ un poème.', 'lisent', 'Os alunos leem um poema.'),
        x('Tu as ____ le menu ?', 'lu', 'Você leu o cardápio?', 'pc'),
      ],
      explanation: {
        lead: '**Lire** é "ler". Soa "lir", com o "r" raspando na garganta.',
        blocks: [
          block('Li, lido: lu', 'O particípio é curtinho e tem o "u" de bico.', [
            ["j'ai **lu** ce livre", 'eu li este livro'],
          ]),
          block('Ela lê, eles leem', 'O **"s"** aparece no plural e soa "z".', [
            ['elle li**t**', 'ela lê'],
            ['elles li**s**ent', 'elas leem'],
          ]),
        ],
      },
    }),
    s('écrire', 'verb', {
      definition: 'faire des lettres et des mots avec un stylo',
      definitionPt: 'fazer letras e palavras com uma caneta',
      translationPt: 'escrever', english: 'to write', topics: ['communication'],
      antonym: ['lire', 'ler'],
      examples: [
        x("J'____ une carte à ma tante.", 'écris', 'Eu escrevo um cartão para a minha tia.'),
        x("Comment ça s'____ ?", 'écrit', 'Como se escreve isso?'),
        x("L'empereur ____ beaucoup.", 'écrivait', 'O imperador escrevia muito.', 'im'),
      ],
      explanation: {
        lead: '**Écrire** é "escrever". O "es-" do português virou **"é-"**, como em école.',
        blocks: [
          block('Como se escreve?', 'A pergunta perfeita para quem está aprendendo.', [
            ["comment ça s'**écrit** ?", 'como se escreve isso?'],
          ]),
          block('O "v" do plural', 'Ele aparece com nous, vous e ils.', [
            ["j'écri**s**", 'eu escrevo'],
            ['nous écri**v**ons', 'nós escrevemos'],
          ]),
        ],
      },
    }),
    s('ensemble', 'adverb', {
      definition: "l'un avec l'autre",
      definitionPt: 'um com o outro',
      translationPt: 'juntos, junto', english: 'together', topics: ['people'],
      antonym: ['séparément', 'separadamente'],
      examples: [
        x('Nous déjeunons ____ le jeudi.', 'ensemble', 'Nós almoçamos juntos às quintas.', 'p', { wrong: ['personne', 'rien', 'où'] }),
        x('Vous êtes venus ____ ?', 'ensemble', 'Vocês vieram juntos?', 'pc', { wrong: ['personne', 'très', 'rien'] }),
        x('On chante tous ____ !', 'ensemble', 'Vamos cantar todos juntos!', 'p', { wrong: ['rien', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Ensemble** é "juntos" e nunca muda: nem feminino, nem plural.',
        blocks: [
          block('Sem "s" no fim', 'Mesmo falando de várias pessoas.', [
            ['ils vivent **ensemble**', 'eles moram juntos'],
            ['elles vivent **ensemble**', 'elas moram juntas'],
          ]),
          block('Na hora da conta', 'O garçom vai perguntar se é tudo junto.', [
            ['vous payez **ensemble** ?', 'vocês pagam juntos?'],
          ]),
        ],
      },
    }),
    s('presque', 'adverb', {
      definition: 'pas tout à fait, mais il manque peu',
      definitionPt: 'não totalmente, mas falta pouco',
      translationPt: 'quase', english: 'almost', topics: ['descriptions'],
      examples: [
        x('Il est ____ midi.', 'presque', 'É quase meio-dia.', 'p', { wrong: ['personne', 'où', 'rien'] }),
        x('Le verre est ____ vide.', 'presque', 'O copo está quase vazio.', 'p', { wrong: ['personne', 'rien', 'où'] }),
        x('Elle a ____ trente ans.', 'presque', 'Ela tem quase trinta anos.', 'p', { wrong: ['personne', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Presque** é "quase". Todas as letras se ouvem, menos o "ue": "présk".',
        blocks: [
          block('Antes do que falta', 'Vem logo antes da palavra, como em português.', [
            ['**presque** fini', 'quase terminado'],
          ]),
          block('Quase nada, quase nunca', 'Junte com rien e jamais.', [
            ['**presque** rien', 'quase nada'],
            ['**presque** jamais', 'quase nunca'],
          ]),
        ],
      },
    }),
    s('assez', 'adverb', {
      definition: 'ni trop ni pas beaucoup, juste bien',
      definitionPt: 'nem demais nem pouco, na medida',
      translationPt: 'bastante, suficiente', english: 'enough; quite', topics: ['descriptions'],
      examples: [
        x('Tu as ____ mangé ?', 'assez', 'Você comeu o suficiente?', 'pc', { wrong: ['personne', 'rien de', 'où'] }),
        x('Ce lit est ____ grand pour deux.', 'assez', 'Esta cama é grande o suficiente para dois.', 'p', { wrong: ['personne', 'où', 'rien'] }),
        x("Je n'ai pas ____ d'argent.", 'assez', 'Eu não tenho dinheiro suficiente.', 'p', { wrong: ['très', 'personne', 'rien'] }),
      ],
      explanation: {
        lead: '**Assez** é "o suficiente". Também pode ser "bem" ou "bastante", mais fraco que très.',
        blocks: [
          block('Com substantivo: assez de', 'O "de" aparece antes da coisa.', [
            ['**assez de** place', 'lugar suficiente'],
            ["**assez d'**eau", 'água suficiente'],
          ]),
          block('Chega!', 'Quem perdeu a paciência diz isto.', [
            ["ça suffit, c'est **assez** !", 'chega, já basta!'],
          ]),
        ],
      },
    }),
    s('moins', 'adverb', {
      definition: 'en plus petite quantité',
      definitionPt: 'em menor quantidade',
      translationPt: 'menos', english: 'less', topics: ['descriptions'],
      antonym: ['plus', 'mais'],
      examples: [
        x('Ce vin est ____ cher.', 'moins', 'Este vinho é menos caro.', 'p', { wrong: ['où', 'personne', 'rien'] }),
        x('Parle ____, écoute mieux.', 'moins', 'Fale menos, escute melhor.', 'i', { wrong: ['très', 'personne', 'où'] }),
        x('Il y a ____ de monde le lundi.', 'moins', 'Tem menos gente às segundas.', 'p', { wrong: ['très', 'personne', 'où'] }),
      ],
      explanation: {
        lead: '**Moins** é "menos". O **"oin"** soa "uã", pelo nariz: "muã".',
        blocks: [
          block('Comparar', 'Menos… que se faz com "que", sem "do".', [
            ["**moins** cher **que** l'hôtel", 'menos caro que o hotel'],
          ]),
          block('As horas', 'O francês diz as horas "menos" os minutos que faltam.', [
            ['deux heures **moins** dix', 'dez para as duas', 'døz‿œʁ mwɛ̃ dis'],
            ['au **moins**', 'pelo menos'],
          ]),
        ],
      },
    }),
    s('plus', 'adverb', {
      definition: 'en quantité supérieure',
      definitionPt: 'em quantidade superior',
      translationPt: 'mais', english: 'more', topics: ['descriptions'],
      antonym: ['moins', 'menos'],
      examples: [
        x("Parlez ____ lentement, s'il vous plaît.", 'plus', 'Fale mais devagar, por favor.', 'i', { wrong: ['où', 'personne', 'rien'] }),
        x('Ma valise est ____ petite que la tienne.', 'plus', 'Minha mala é menor que a sua.', 'p', { wrong: ['où', 'personne', 'rien'] }),
        x('Je veux ____ de pain.', 'plus', 'Eu quero mais pão.', 'p', { wrong: ['très', 'où', 'personne'] }),
      ],
      explanation: {
        lead: '**Plus** é "mais". O "s" às vezes se ouve e às vezes não.',
        blocks: [
          block('Comparar: "plü"', 'Antes de uma qualidade que começa com consoante, o "s" é mudo.', [
            ['**plus** grand', 'maior'],
            ['**plus** petit', 'menor'],
          ]),
          block('Mais quantidade: "plüss"', 'Quando é "mais" de alguma coisa, muita gente pronuncia o "s".', [
            ['un peu **plus**', 'um pouco mais', 'œ̃ pø plys'],
          ]),
          block('Ne… plus é o contrário: "não mais"', 'Na negação, o "s" é sempre mudo.', [
            ['je **ne** fume **plus**', 'eu não fumo mais'],
          ]),
        ],
      },
    }),
    s('vite', 'adverb', {
      definition: 'avec rapidité, en peu de temps',
      definitionPt: 'com rapidez, em pouco tempo',
      translationPt: 'rápido, depressa', english: 'fast, quickly', topics: ['descriptions', 'time'],
      synonyms: { rapidement: 'rapidamente' }, antonym: ['lentement', 'devagar'],
      examples: [
        x('Ne mange pas si ____ !', 'vite', 'Não coma tão rápido!', 'i', { wrong: ['personne', 'où', 'trop de'] }),
        x('Viens ____, le film commence !', 'vite', 'Venha rápido, o filme está começando!', 'i', { wrong: ['personne', 'rien', 'où'] }),
        x('Les guides marchent trop ____.', 'vite', 'Os guias andam rápido demais.', 'p', { wrong: ['personne', 'rien', 'très'] }),
      ],
      explanation: {
        lead: '**Vite** é "depressa", para como se faz algo. Todas as letras se ouvem, menos o "e": "vit".',
        blocks: [
          block('Rápido: dois jeitos', '**Vite** acompanha o verbo; **rapide** acompanha a coisa.', [
            ['il court **vite**', 'ele corre rápido'],
            ['un train **rapide**', 'um trem rápido'],
          ]),
          block('Depressa!', 'Sozinha, é uma ordem.', [
            ['**vite** !', 'depressa!'],
          ]),
        ],
      },
    }),
    s('contre', 'preposition', {
      definition: 'en opposition avec ; aussi, touchant une chose',
      definitionPt: 'em oposição a; também, encostado em uma coisa',
      translationPt: 'contra', english: 'against', topics: ['communication'],
      antonym: ['pour', 'a favor de'],
      examples: [
        x('Je suis ____ cette idée.', 'contre', 'Eu sou contra esta ideia.', 'p', { wrong: ['très', 'où', 'et'] }),
        x("Mets l'échelle ____ le mur.", 'contre', 'Ponha a escada contra a parede.', 'i', { wrong: ['où', 'très', 'et'] }),
        x('Le Brésil joue ____ la France.', 'contre', 'O Brasil joga contra a França.', 'p', { wrong: ['où', 'très', 'mais'] }),
      ],
      explanation: {
        lead: '**Contre** é "contra", quase igual ao português.',
        blocks: [
          block('Contra ou a favor', 'O contrário é pour, "para".', [
            ['je suis **contre**', 'eu sou contra'],
            ['je suis **pour**', 'eu sou a favor'],
          ]),
          block('Remédio contra algo', 'Na farmácia, diga o problema depois de contre.', [
            ['un sirop **contre** la toux', 'um xarope contra a tosse'],
          ]),
        ],
      },
    }),
    s('depuis', 'preposition', {
      definition: "à partir d'un moment du passé et jusqu'à maintenant",
      definitionPt: 'a partir de um momento do passado e até agora',
      translationPt: 'desde, há', english: 'since, for', topics: ['time'],
      examples: [
        x("J'attends ____ vingt minutes.", 'depuis', 'Estou esperando há vinte minutos.', 'p', { wrong: ['où', 'très', 'contre'] }),
        x('Il pleut ____ lundi.', 'depuis', 'Está chovendo desde segunda-feira.', 'p', { wrong: ['où', 'contre', 'très'] }),
        x('Elle vit ici ____ toujours.', 'depuis', 'Ela mora aqui desde sempre.', 'p', { wrong: ['où', 'très', 'contre'] }),
      ],
      explanation: {
        lead: '**Depuis** é "desde" e também "há" tanto tempo. O francês usa a mesma palavra.',
        blocks: [
          block('Desde quando ou há quanto tempo', 'Um dia ou uma quantidade: tanto faz.', [
            ['**depuis** hier', 'desde ontem'],
            ['**depuis** deux ans', 'há dois anos'],
          ]),
          block('O verbo fica no presente', 'Como em português: "moro aqui há dois anos".', [
            ["j'habite ici **depuis** mai", 'eu moro aqui desde maio'],
          ]),
        ],
      },
    }),
    s('donc', 'conjunction', {
      definition: 'mot qui montre le résultat',
      definitionPt: 'palavra que mostra o resultado',
      translationPt: 'portanto, então', english: 'so, therefore', topics: ['communication'],
      synonyms: { alors: 'então' },
      examples: [
        x('Je suis malade, ____ je reste au lit.', 'donc', 'Estou doente, então fico na cama.', 'p', { wrong: ['où', 'contre', 'entre'] }),
        x("Il n'y a plus de bus, ____ on marche.", 'donc', 'Não tem mais ônibus, então a gente vai a pé.', 'p', { wrong: ['où', 'entre', 'contre'] }),
        x("C'est fermé, ____ on revient demain.", 'donc', 'Está fechado, então a gente volta amanhã.', 'p', { wrong: ['contre', 'où', 'entre'] }),
      ],
      explanation: {
        lead: '**Donc** liga a causa ao resultado: "por isso, então". O "c" se ouve: "dõk".',
        blocks: [
          block('Donc ou alors?', 'As duas são "então". **Donc** é mais lógica; **alors** é mais de conversa.', [
            ['il pleut, **donc** je reste', 'está chovendo, portanto eu fico'],
          ]),
          block('Penso, logo existo', 'A frase do filósofo Descartes, em francês, usa donc.', [
            ['je pense, **donc** je suis', 'penso, logo existo'],
          ]),
        ],
      },
    }),
    s('porte', 'noun', {
      definition: "ce qu'on ouvre pour entrer dans une pièce",
      definitionPt: 'o que se abre para entrar num cômodo',
      translationPt: 'porta', english: 'door', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ du palais est énorme.', 'porte', 'A porta do palácio é enorme.'),
        x('On frappe à la ____.', 'porte', 'Estão batendo na porta.'),
        x('Fermez les ____, il fait froid.', 'portes', 'Fechem as portas, está frio.', 'i'),
      ],
      explanation: {
        lead: '**Porte** é "porta". O "e" do fim é mudo, então termina no "t": "pórt".',
        blocks: [
          block('Portão de embarque', 'No aeroporto, porta é portão.', [
            ['**porte** numéro cinq', 'portão número cinco'],
          ]),
          block('Bater na porta', 'O francês "bate à porta".', [
            ['on frappe à la **porte**', 'estão batendo na porta'],
          ]),
        ],
      },
    }),
    s('main', 'noun', {
      definition: 'partie du corps qui a cinq doigts',
      definitionPt: 'parte do corpo que tem cinco dedos',
      translationPt: 'mão', english: 'hand', gender: 'f', topics: ['health'],
      examples: [
        x('Donne-moi la ____ pour traverser.', 'main', 'Me dê a mão para atravessar.', 'i'),
        x('Lavez-vous les ____ avant de manger.', 'mains', 'Lavem as mãos antes de comer.', 'i'),
        x('Il écrit de la ____ gauche.', 'main', 'Ele escreve com a mão esquerda.'),
      ],
      explanation: {
        lead: '**Main** é "mão". O **"ain"** soa pelo nariz, entre "ã" e "é": "mẽ".',
        blocks: [
          block('Muita coisa vem de main', '"Agora" e "amanhã" têm sons parecidos, mas este é o da mão.', [
            ['la **main**', 'a mão'],
            ['de**main**', 'amanhã'],
          ]),
          block('Feito à mão', 'Você vai ler nas lojas de lembranças.', [
            ['fait **main**', 'feito à mão'],
          ]),
        ],
      },
    }),
    s('livre', 'noun', {
      definition: 'pages avec une histoire ou des informations',
      definitionPt: 'páginas com uma história ou informações',
      translationPt: 'livro', english: 'book', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Ce ____ ancien est en latin.', 'livre', 'Este livro antigo é em latim.'),
        x('Elle a mille ____ chez elle.', 'livres', 'Ela tem mil livros em casa.'),
        x("J'ai laissé mon ____ dans le train.", 'livre', 'Eu deixei o meu livro no trem.', 'pc'),
      ],
      explanation: {
        lead: '**Livre** é "livro". Falso amigo: não quer dizer "livre", que é **libre**.',
        blocks: [
          block('Livro ou livre?', 'Uma letra separa os dois: "v" e "b".', [
            ['un li**v**re', 'um livro'],
            ['une place li**b**re', 'um lugar livre'],
          ]),
          block('Biblioteca e livraria', 'Outro par que engana.', [
            ['la **bibliothèque**', 'a biblioteca'],
            ['la **librairie**', 'a livraria'],
          ]),
        ],
      },
    }),
    s('mot', 'noun', {
      definition: 'groupe de lettres qui a un sens',
      definitionPt: 'grupo de letras que tem um sentido',
      translationPt: 'palavra', english: 'word', gender: 'm', topics: ['communication'],
      examples: [
        x('Que veut dire ce ____ ?', 'mot', 'O que quer dizer esta palavra?'),
        x("J'apprends cinq ____ par jour.", 'mots', 'Eu aprendo cinco palavras por dia.'),
        x('Il est parti sans un ____.', 'mot', 'Ele foi embora sem uma palavra.', 'pc'),
      ],
      explanation: {
        lead: '**Mot** é "palavra". O "t" é mudo: diga "mô".',
        blocks: [
          block('Lembre de "mote"', 'As duas palavras são parentes.', [
            ['un **mot** nouveau', 'uma palavra nova'],
          ]),
          block('Palavra falada: parole', '**Mot** é a palavra escrita ou do dicionário. **Parole** é a fala, a promessa ou a letra da música.', [
            ["les **paroles** d'une chanson", 'a letra de uma música'],
          ]),
        ],
      },
    }),
    s('roi', 'noun', {
      definition: 'homme qui porte une couronne et dirige un pays',
      definitionPt: 'homem que usa coroa e dirige um país',
      translationPt: 'rei', english: 'king', gender: 'm', topics: ['people'],
      antonym: ['reine', 'rainha'],
      examples: [
        x('Le ____ habitait dans ce château.', 'roi', 'O rei morava neste castelo.', 'im'),
        x("La France n'a plus de ____.", 'roi', 'A França não tem mais rei.'),
        x('Les ____ de France sont à Saint-Denis.', 'rois', 'Os reis da França estão em Saint-Denis.'),
      ],
      explanation: {
        lead: '**Roi** é "rei". O **"oi"** soa "uá": diga "ruá".',
        blocks: [
          block('Rei e rainha', 'A escrita dos dois é bem diferente.', [
            ['le **roi**', 'o rei'],
            ['la **reine**', 'a rainha'],
          ]),
          block('O bolo de janeiro', 'Na França, quem acha a surpresa escondida no bolo de Reis vira rei por um dia.', [
            ['la galette des **rois**', 'o bolo de Reis'],
          ]),
        ],
      },
    }),
    s('école', 'noun', {
      definition: 'bâtiment où les enfants apprennent',
      definitionPt: 'prédio onde as crianças aprendem',
      translationPt: 'escola', english: 'school', gender: 'f', topics: ['places', 'work'],
      examples: [
        x("L'____ finit à seize heures.", 'école', 'A escola termina às quatro da tarde.'),
        x('Mon ____ est près du palais.', 'école', 'Minha escola fica perto do palácio.'),
        x('Il y a deux ____ dans le quartier.', 'écoles', 'Tem duas escolas no bairro.'),
      ],
      explanation: {
        lead: '**École** é "escola". O "es-" do português virou **"é-"**.',
        blocks: [
          block('O truque do "é"', 'Troque o "é" por "es" e adivinhe a palavra.', [
            ["l'**é**cole", 'a escola'],
            ['**é**trange', 'estranho'],
            ["l'**é**tat", 'o estado'],
          ]),
          block('Mon école, e não "ma"', 'É feminina, mas começa com vogal.', [
            ['**mon** école', 'minha escola'],
          ]),
        ],
      },
    }),
    s('histoire', 'noun', {
      definition: "récit d'événements vrais ou inventés",
      definitionPt: 'relato de acontecimentos verdadeiros ou inventados',
      translationPt: 'história', english: 'story; history', gender: 'f', topics: ['communication', 'hobbies'],
      examples: [
        x('Raconte-moi une ____ !', 'histoire', 'Me conta uma história!', 'i'),
        x("L'____ de ce palais est triste.", 'histoire', 'A história deste palácio é triste.'),
        x('Elle invente des ____ pour ses enfants.', 'histoires', 'Ela inventa histórias para os filhos.'),
      ],
      explanation: {
        lead: '**Histoire** é "história": a da escola e a de ninar. O "h" é mudo: "is-tuár".',
        blocks: [
          block('Uma história ou a História', 'O contexto mostra. A matéria da escola usa "l\'".', [
            ['une **histoire** drôle', 'uma história engraçada'],
            ["l'**histoire** du Brésil", 'a história do Brasil'],
          ]),
          block('Confusão', 'No plural, "faire des histoires" é criar caso.', [
            ["ne fais pas d'**histoires** !", 'não crie caso!'],
          ]),
        ],
      },
    }),
    s('question', 'noun', {
      definition: 'phrase pour avoir une information',
      definitionPt: 'frase para obter uma informação',
      translationPt: 'pergunta', english: 'question', gender: 'f', topics: ['communication'],
      antonym: ['réponse', 'resposta'],
      examples: [
        x("J'ai une ____ sur les horaires.", 'question', 'Eu tenho uma pergunta sobre os horários.'),
        x("C'est une bonne ____ !", 'question', 'É uma boa pergunta!'),
        x('Il pose trop de ____.', 'questions', 'Ele faz perguntas demais.'),
      ],
      explanation: {
        lead: '**Question** é "pergunta". O **"qu"** soa "k": "kes-tiõ".',
        blocks: [
          block('Fazer uma pergunta: poser', 'O francês "pousa" uma pergunta, em vez de fazer.', [
            ['je peux **poser** une question ?', 'posso fazer uma pergunta?'],
          ]),
          block('De jeito nenhum!', 'Uma expressão forte para dizer não.', [
            ['pas **question** !', 'nem pensar!'],
          ]),
        ],
      },
    }),
    s('idée', 'noun', {
      definition: 'ce qui vient dans la tête',
      definitionPt: 'o que vem à cabeça',
      translationPt: 'ideia', english: 'idea', gender: 'f', topics: ['communication'],
      examples: [
        x("J'ai une ____ pour ce soir.", 'idée', 'Tenho uma ideia para hoje à noite.'),
        x('Quelle bonne ____ !', 'idée', 'Que boa ideia!'),
        x('Mon fils a toujours des ____ folles.', 'idées', 'Meu filho sempre tem ideias malucas.'),
      ],
      explanation: {
        lead: '**Idée** é "ideia". Termina em **"-ée"**, que soa só "ê".',
        blocks: [
          block('Não faço ideia', 'A frase é quase igual, com avoir.', [
            ['aucune **idée**', 'não faço ideia'],
          ]),
          block('Palavras em "-ée"', 'Quase todas são femininas.', [
            ['une id**ée**', 'uma ideia'],
            ['une journ**ée**', 'um dia (inteiro)'],
          ]),
        ],
      },
    }),
    s('pays', 'noun', {
      definition: 'grand territoire avec un gouvernement',
      definitionPt: 'grande território com um governo',
      translationPt: 'país', english: 'country', gender: 'm', topics: ['places'],
      examples: [
        x('Le Brésil est un ____ immense.', 'pays', 'O Brasil é um país imenso.'),
        x('Quel ____ voulez-vous visiter ?', 'pays', 'Que país o senhor quer visitar?'),
        x('Ils connaissent vingt ____.', 'pays', 'Eles conhecem vinte países.'),
      ],
      explanation: {
        lead: '**Pays** tem um som inesperado: "pê-í", em duas partes. O "s" é mudo.',
        blocks: [
          block('Igual no plural', 'Só a palavra da frente avisa.', [
            ['un **pays**', 'um país'],
            ['des **pays**', 'países'],
          ]),
          block('Masculino ou feminino?', 'Os terminados em **"-e"** costumam ser femininos.', [
            ['**le** Brésil', 'o Brasil'],
            ['**la** France', 'a França'],
          ]),
        ],
      },
    }),
    s('argent', 'noun', {
      definition: 'pièces et billets pour payer',
      definitionPt: 'moedas e notas para pagar',
      translationPt: 'dinheiro', english: 'money', gender: 'm', topics: ['money'],
      synonyms: { fric: 'grana (informal)' },
      examples: [
        x("Je n'ai pas d'____ sur moi.", 'argent', 'Não tenho dinheiro comigo.'),
        x('Elle garde son ____ à la banque.', 'argent', 'Ela guarda o dinheiro no banco.'),
        x("L'____ ne fait pas le bonheur.", 'argent', 'Dinheiro não traz felicidade.'),
      ],
      explanation: {
        lead: '**Argent** é "dinheiro" e também "prata". Por isso a Argentina tem esse nome.',
        blocks: [
          block('Dinheiro na mão', 'Para notas e moedas, diga "liquide" ou "espèces".', [
            ["j'ai de l'**argent**", 'eu tenho dinheiro'],
            ['en **liquide**', 'em dinheiro vivo'],
          ]),
          block('Prata', 'Joia e medalha também usam a palavra.', [
            ['une bague en **argent**', 'um anel de prata'],
          ]),
        ],
      },
    }),
    s('année', 'noun', {
      definition: 'douze mois, de janvier à décembre',
      definitionPt: 'doze meses, de janeiro a dezembro',
      translationPt: 'ano', english: 'year', gender: 'f', topics: ['time'],
      synonyms: { an: 'ano' },
      examples: [
        x('Cette ____, je visite la France.', 'année', 'Este ano, eu visito a França.'),
        x('Bonne ____ à tous !', 'année', 'Feliz ano novo a todos!'),
        x('Le musée a ouvert dans les ____ quarenta.', 'années', 'O museu abriu nos anos quarenta.', 'pc'),
      ],
      explanation: {
        lead: 'O francês tem duas palavras para "ano": **an** e **année**.',
        blocks: [
          block('An: para contar', 'Idade e quantidade usam an, depois do número.', [
            ["j'ai trente **ans**", 'eu tenho trinta anos'],
            ['dans deux **ans**', 'daqui a dois anos'],
          ]),
          block('Année: o ano inteiro', 'Com cette, bonne e toute, use année.', [
            ['cette **année**', 'este ano'],
            ['bonne **année** !', 'feliz ano novo!'],
          ]),
        ],
      },
    }),
    s('musée', 'noun', {
      definition: 'lieu où on regarde des tableaux et des objets anciens',
      definitionPt: 'lugar onde se olham quadros e objetos antigos',
      translationPt: 'museu', english: 'museum', gender: 'm', topics: ['places', 'hobbies'],
      examples: [
        x('Le ____ est gratuit le dimanche.', 'musée', 'O museu é grátis aos domingos.'),
        x('On met des chaussons dans ce ____.', 'musée', 'A gente põe pantufas neste museu.'),
        x('Paris a plus de cent ____.', 'musées', 'Paris tem mais de cem museus.'),
      ],
      explanation: {
        lead: '**Musée** é "museu". Termina em **"-ée"**, mas é masculino: uma exceção.',
        blocks: [
          block('Masculino, mesmo com "-ée"', 'São poucos: musée e lycée são os mais comuns.', [
            ['**le** musée', 'o museu'],
            ['**le** lycée', 'a escola de ensino médio'],
          ]),
          block('O "s" soa "z"', 'Está entre duas vogais.', [
            ['un mu**s**ée', 'um museu'],
          ]),
        ],
      },
    }),
    s('chambre', 'noun', {
      definition: 'pièce où il y a un lit',
      definitionPt: 'cômodo onde tem uma cama',
      translationPt: 'quarto', english: 'bedroom, room', gender: 'f', topics: ['home', 'places'],
      examples: [
        x("La ____ de l'impératrice est rose.", 'chambre', 'O quarto da imperatriz é cor-de-rosa.'),
        x('Vous avez une ____ libre ?', 'chambre', 'O senhor tem um quarto livre?'),
        x("Il y a trois ____ à l'étage.", 'chambres', 'Tem três quartos no andar de cima.'),
      ],
      explanation: {
        lead: '**Chambre** é só o quarto de dormir. Lembre de "câmara".',
        blocks: [
          block('Quarto, sala, cômodo', 'Cada um tem a sua palavra.', [
            ['une **chambre**', 'um quarto'],
            ['un **salon**', 'uma sala de estar'],
            ['une **pièce**', 'um cômodo'],
          ]),
          block('No hotel', 'Diga para quantas pessoas ou noites.', [
            ['une **chambre** double', 'um quarto de casal'],
          ]),
        ],
      },
    }),
    s('clé', 'noun', {
      definition: 'petit objet en métal pour une porte',
      definitionPt: 'pequeno objeto de metal para uma porta',
      translationPt: 'chave', english: 'key', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ est sous le tapis.', 'clé', 'A chave está embaixo do tapete.'),
        x("J'ai perdu les ____ de la voiture.", 'clés', 'Eu perdi as chaves do carro.', 'pc'),
        x('Rendez la ____ à la réception.', 'clé', 'Devolva a chave na recepção.', 'i'),
      ],
      explanation: {
        lead: '**Clé** é "chave". Você também vai ver escrito **clef**, com o mesmo som.',
        blocks: [
          block('Onde o português tem "ch"', 'Em várias palavras, o francês guardou uma consoante com "l".', [
            ['la **cl**é', 'a chave'],
            ['la **pl**uie', 'a chuva'],
            ['la **fl**amme', 'a chama'],
          ]),
          block('Pen drive', 'É a "chave USB".', [
            ['une **clé** USB', 'um pen drive', 'yn kle yɛsbe'],
          ]),
        ],
      },
    }),
    s('lettre', 'noun', {
      definition: "papier écrit qu'on envoie ; aussi, signe comme A ou B",
      definitionPt: 'papel escrito que se envia; também, sinal como A ou B',
      translationPt: 'carta; letra', english: 'letter', gender: 'f', topics: ['communication'],
      examples: [
        x("J'ai reçu une ____ de Belgique.", 'lettre', 'Eu recebi uma carta da Bélgica.', 'pc'),
        x('Mon prénom a cinq ____.', 'lettres', 'Meu nome tem cinco letras.'),
        x("Le musée garde les ____ de l'empereur.", 'lettres', 'O museu guarda as cartas do imperador.'),
      ],
      explanation: {
        lead: '**Lettre** é "carta" e também "letra". Carta de baralho é outra palavra: carte.',
        blocks: [
          block('Carta e letra', 'A frase mostra qual é.', [
            ['écrire une **lettre**', 'escrever uma carta'],
            ['la **lettre** B', 'a letra B', 'la lɛtʁ be'],
          ]),
          block('Cuidado com carte', 'Ela parece "carta", mas é cartão, mapa ou cardápio.', [
            ['une **carte**', 'um cartão; um mapa'],
          ]),
        ],
      },
    }),
    s('photo', 'noun', {
      definition: 'image faite avec un appareil ou un téléphone',
      definitionPt: 'imagem feita com uma câmera ou um telefone',
      translationPt: 'foto', english: 'photo', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Tu peux prendre une ____ de nous ?', 'photo', 'Você pode tirar uma foto da gente?'),
        x('Ces ____ ont cent ans.', 'photos', 'Estas fotos têm cem anos.'),
        x('Sur la ____, elle porte un chapeau.', 'photo', 'Na foto, ela está de chapéu.'),
      ],
      explanation: {
        lead: '**Photo** é "foto". O **"ph"** soa "f", como no português antigo.',
        blocks: [
          block('Tirar foto: prendre', 'O francês "pega" uma foto.', [
            ['**prendre** une photo', 'tirar uma foto'],
          ]),
          block('Pode fotografar?', 'Pergunte antes, no museu ou na igreja.', [
            ['les **photos** sont autorisées ?', 'pode tirar fotos?'],
          ]),
        ],
      },
    }),
    s('côté', 'noun', {
      definition: "partie droite ou gauche d'une chose",
      definitionPt: 'parte direita ou esquerda de uma coisa',
      translationPt: 'lado', english: 'side', gender: 'm', topics: ['places'],
      examples: [
        x('Assieds-toi de ce ____.', 'côté', 'Sente-se deste lado.', 'i'),
        x("La boulangerie est à ____ de l'église.", 'côté', 'A padaria fica ao lado da igreja.'),
        x('Il y a des arbres des deux ____.', 'côtés', 'Tem árvores dos dois lados.'),
      ],
      explanation: {
        lead: '**Côté** é "lado". A expressão "à côté de" é das mais úteis para achar lugares.',
        blocks: [
          block('Ao lado de', 'Decore como uma palavra só.', [
            ['**à côté de** la gare', 'ao lado da estação'],
            ['**à côté du** café', 'ao lado do café'],
          ]),
          block('Os acentos importam', 'Sem eles, viram outras palavras.', [
            ['le **côté**', 'o lado'],
            ['la **côte**', 'a costa; o litoral'],
          ]),
        ],
      },
    }),
    s('raison', 'noun', {
      definition: "explication d'une action",
      definitionPt: 'explicação de uma ação',
      translationPt: 'razão, motivo', english: 'reason', gender: 'f', topics: ['communication'],
      examples: [
        x('Pour quelle ____ pars-tu ?', 'raison', 'Por qual razão você vai embora?'),
        x('Tu as ____, il fait froid.', 'raison', 'Você tem razão, está frio.'),
        x('Il a de bonnes ____ de rester.', 'raisons', 'Ele tem bons motivos para ficar.'),
      ],
      explanation: {
        lead: '**Raison** é "razão". O **"ai"** soa "é" e o "s" soa "z": "ré-zõ".',
        blocks: [
          block('Ter razão, estar errado', 'As duas usam avoir.', [
            ['tu as **raison**', 'você tem razão'],
            ['tu as **tort**', 'você está errado'],
          ]),
          block('Não confunda com raisin', 'Uma letra muda, e vira uva.', [
            ['la rais**on**', 'a razão'],
            ['le rais**in**', 'a uva'],
          ]),
        ],
      },
    }),
    s('place', 'noun', {
      definition: "espace libre ; aussi, grand espace au milieu d'une ville",
      definitionPt: 'espaço livre; também, grande espaço no meio de uma cidade',
      translationPt: 'lugar; praça', english: 'seat; square', gender: 'f', topics: ['places'],
      examples: [
        x('Cette ____ est prise ?', 'place', 'Este lugar está ocupado?'),
        x('Il y a un marché sur la ____.', 'place', 'Tem uma feira na praça.'),
        x('Je voudrais deux ____ pour ce soir.', 'places', 'Eu queria dois lugares para hoje à noite.'),
      ],
      explanation: {
        lead: '**Place** é o lugar onde alguém senta e também a praça. Não serve para "lugar" em geral.',
        blocks: [
          block('Assento, ingresso e praça', 'Os três sentidos aparecem numa viagem.', [
            ['une **place** libre', 'um lugar livre'],
            ['la **place** du village', 'a praça da vila'],
          ]),
          block('Lugar em geral: endroit', 'Para "um lugar bonito", mude a palavra.', [
            ['un bel **endroit**', 'um lugar bonito'],
          ]),
        ],
      },
    }),
    s('vieux', 'adjective', {
      definition: "qui a beaucoup d'années",
      definitionPt: 'que tem muitos anos',
      translationPt: 'velho', english: 'old', topics: ['descriptions'],
      antonym: ['jeune', 'jovem'],
      examples: [
        x('Mon chien est ____ et fatigué.', 'vieux', 'Meu cachorro é velho e cansado.'),
        x('Cette ____ maison a un fantôme.', 'vieille', 'Esta casa velha tem um fantasma.'),
        x("C'est un ____ ami de mon père.", 'vieil', 'É um velho amigo do meu pai.'),
      ],
      explanation: {
        lead: '**Vieux** é "velho" e tem três formas no singular, como beau e nouveau.',
        blocks: [
          block('Vieux, vieil, vieille', 'Antes de vogal, o masculino soa igual ao feminino: "viéi".', [
            ['un **vieux** livre', 'um livro velho'],
            ['un **vieil** homme', 'um homem velho'],
            ['une **vieille** femme', 'uma mulher velha'],
          ]),
          block('Com pessoas, seja gentil', '"Vieux" pode soar rude. Prefira "âgé" (de idade).', [
            ['une personne **âgée**', 'uma pessoa idosa'],
          ]),
        ],
      },
    }),
    s('autre', 'adjective', {
      definition: 'différent, pas le même',
      definitionPt: 'diferente, não o mesmo',
      translationPt: 'outro', english: 'other', topics: ['descriptions'],
      antonym: ['même', 'mesmo'],
      examples: [
        x('Je voudrais une ____ serviette.', 'autre', 'Eu queria outra toalha.', 'p', { wrong: ['même', 'vieux', 'seul'] }),
        x('Les ____ chambres sont plus claires.', 'autres', 'Os outros quartos são mais claros.', 'p', { wrong: ['même', 'seuls', 'vieux'] }),
        x('Viens un ____ jour.', 'autre', 'Venha outro dia.', 'i', { wrong: ['même', 'chaque', 'vieille'] }),
      ],
      explanation: {
        lead: '**Autre** é "outro" e "outra". Precisa de "un" ou "une" na frente.',
        blocks: [
          block('Com o artigo', 'Dizemos "outro café". O francês diz "um outro café".', [
            ['un **autre** café', 'outro café'],
            ['une **autre** fois', 'outra vez'],
          ]),
          block('Os outros', 'Só o plural muda, com um "s" mudo.', [
            ['les **autres**', 'os outros'],
          ]),
        ],
      },
    }),
    s('premier', 'adjective', {
      definition: 'avant tous les autres',
      definitionPt: 'antes de todos os outros',
      translationPt: 'primeiro', english: 'first', topics: ['descriptions', 'time'],
      antonym: ['dernier', 'último'],
      examples: [
        x("C'est ma ____ visite à Petrópolis.", 'première', 'É a minha primeira visita a Petrópolis.'),
        x('Le ____ train part à cinq heures.', 'premier', 'O primeiro trem sai às cinco horas.'),
        x('Les ____ jours sont difficiles.', 'premiers', 'Os primeiros dias são difíceis.'),
      ],
      explanation: {
        lead: '**Premier** é "primeiro". O "r" é mudo no masculino e se ouve no feminino.',
        blocks: [
          block('Masculino e feminino', '"Premiê" e "premiér".', [
            ['le **premier** jour', 'o primeiro dia'],
            ['la **première** fois', 'a primeira vez'],
          ]),
          block('Datas', 'Só o dia primeiro usa esta palavra. Os outros são números comuns.', [
            ['le **premier** mai', 'primeiro de maio'],
            ['le **deux** mai', 'dois de maio'],
          ]),
        ],
      },
    }),
    s('dernier', 'adjective', {
      definition: 'après tous les autres',
      definitionPt: 'depois de todos os outros',
      translationPt: 'último; passado', english: 'last', topics: ['descriptions', 'time'],
      antonym: ['premier', 'primeiro'],
      examples: [
        x('Le ____ bus est à minuit.', 'dernier', 'O último ônibus é à meia-noite.'),
        x("J'étais à Rio la semaine ____.", 'dernière', 'Eu estava no Rio na semana passada.', 'im'),
        x('Ce sont les ____ billets.', 'derniers', 'São os últimos ingressos.'),
      ],
      explanation: {
        lead: '**Dernier** é "último" e também "passado". O lugar na frase decide.',
        blocks: [
          block('Antes: último', 'O que fecha uma lista.', [
            ['le **dernier** métro', 'o último metrô'],
          ]),
          block('Depois: passado', 'Com semana, mês e ano.', [
            ["l'année **dernière**", 'o ano passado'],
            ['lundi **dernier**', 'segunda passada'],
          ]),
        ],
      },
    }),
    s('important', 'adjective', {
      definition: 'qui compte beaucoup',
      definitionPt: 'que conta muito',
      translationPt: 'importante', english: 'important', topics: ['descriptions'],
      examples: [
        x("C'est un jour ____ pour nous.", 'important', 'É um dia importante para nós.'),
        x('Cette réunion est très ____.', 'importante', 'Esta reunião é muito importante.'),
        x('Il range ses papiers ____ ici.', 'importants', 'Ele guarda os documentos importantes aqui.'),
      ],
      explanation: {
        lead: '**Important** é igual ao português, mas o "-ant" soa pelo nariz e o "t" é mudo.',
        blocks: [
          block('O feminino acorda o "t"', 'Só então ele se ouve.', [
            ['un rôle import**ant**', 'um papel importante'],
            ['une date import**ante**', 'uma data importante'],
          ]),
          block('Não faz mal', '"Ce n\'est pas important" tranquiliza alguém.', [
            ["ce n'est pas **important**", 'não é importante'],
          ]),
        ],
      },
    }),
    s('long', 'adjective', {
      definition: 'qui a une grande distance ou qui dure beaucoup',
      definitionPt: 'que tem uma grande distância ou que dura muito',
      translationPt: 'comprido, longo', english: 'long', topics: ['descriptions'],
      antonym: ['court', 'curto'],
      examples: [
        x('La liste des rois est très ____.', 'longue', 'A lista dos reis é muito comprida.'),
        x("C'est un ____ voyage en bus.", 'long', 'É uma longa viagem de ônibus.'),
        x('Elle a les cheveux ____.', 'longs', 'Ela tem cabelo comprido.'),
      ],
      explanation: {
        lead: 'Falso amigo: **long** é "comprido", e não "longe". Longe é **loin**.',
        blocks: [
          block('Comprido ou longe?', 'Compare os dois.', [
            ['un pont **long**', 'uma ponte comprida'],
            ["c'est **loin**", 'é longe'],
          ]),
          block('Feminino: longue', 'Entra um "u" para o "g" continuar forte.', [
            ['une **longue** robe', 'um vestido longo'],
          ]),
        ],
      },
    }),
    s('vrai', 'adjective', {
      definition: "qui n'est pas une invention",
      definitionPt: 'que não é uma invenção',
      translationPt: 'verdadeiro, de verdade', english: 'true, real', topics: ['communication', 'descriptions'],
      antonym: ['faux', 'falso'],
      examples: [
        x('Cette histoire est ____.', 'vraie', 'Esta história é verdadeira.'),
        x("C'est ____, tu pars demain ?", 'vrai', 'É verdade que você vai embora amanhã?'),
        x('Ce sont de ____ amis.', 'vrais', 'São amigos de verdade.'),
      ],
      explanation: {
        lead: '**Vrai** é "verdadeiro". O **"ai"** soa "é": diga "vré".',
        blocks: [
          block('É verdade!', 'Em português, usamos o substantivo. O francês usa o adjetivo.', [
            ["c'est **vrai** !", 'é verdade!'],
            ["c'est **faux** !", 'é mentira!; está errado!'],
          ]),
          block('Verdadeiro, antes do substantivo', 'Dá a ideia de "de verdade".', [
            ['un **vrai** palais', 'um palácio de verdade'],
          ]),
        ],
      },
    }),
    s('prêt', 'adjective', {
      definition: 'qui peut commencer ou partir tout de suite',
      definitionPt: 'que pode começar ou partir agora mesmo',
      translationPt: 'pronto', english: 'ready', topics: ['descriptions', 'actions'],
      examples: [
        x('Le dîner est ____ !', 'prêt', 'O jantar está pronto!'),
        x('Vous êtes ____ ? On y va !', 'prêts', 'Vocês estão prontos? Vamos!'),
        x("Ma valise n'est pas encore ____.", 'prête', 'Minha mala ainda não está pronta.'),
      ],
      explanation: {
        lead: '**Prêt** é "pronto". O "t" é mudo, e soa igual a **près** (perto).',
        blocks: [
          block('Pronto para: à', 'O verbo vem depois de **"à"**.', [
            ['je suis **prêt à** partir', 'estou pronto para ir'],
          ]),
          block('Pronta', 'No feminino, o "t" se ouve.', [
            ['elle est **prête**', 'ela está pronta'],
          ]),
          block('Roupa pronta', 'Você conhece a expressão das lojas de moda.', [
            ['le **prêt**-à-porter', 'a roupa pronta', 'lə pʁɛtapɔʁte'],
          ]),
        ],
      },
    }),
    s('même', 'adjective', {
      definition: 'pas différent, pareil',
      definitionPt: 'não diferente, igual',
      translationPt: 'mesmo', english: 'same', topics: ['descriptions'],
      antonym: ['autre', 'outro'],
      examples: [
        x('Nous avons le ____ âge.', 'même', 'Nós temos a mesma idade.', 'p', { wrong: ['premier', 'seul', 'tout'] }),
        x("Elle porte la ____ robe qu'hier.", 'même', 'Ela está com o mesmo vestido de ontem.', 'p', { wrong: ['chère', 'seule', 'vraie'] }),
        x('Ils ont les ____ yeux verts.', 'mêmes', 'Eles têm os mesmos olhos verdes.', 'p', { wrong: ['autres', 'seuls', 'toutes'] }),
      ],
      explanation: {
        lead: '**Même** é "mesmo" e "mesma". O chapéu do **"ê"** esconde o "s" do português.',
        blocks: [
          block('O mesmo, a mesma', 'O adjetivo não muda no feminino: só o artigo.', [
            ['le **même** jour', 'o mesmo dia'],
            ['la **même** rue', 'a mesma rua'],
          ]),
          block('Até, inclusive', 'Antes de outra palavra, muda de sentido.', [
            ['**même** moi', 'até eu'],
          ]),
        ],
      },
    }),
    s('cher', 'adjective', {
      definition: "qui coûte beaucoup d'argent",
      definitionPt: 'que custa muito dinheiro',
      translationPt: 'caro', english: 'expensive', topics: ['money', 'descriptions'],
      antonym: ['bon marché', 'barato'],
      examples: [
        x("C'est trop ____ pour moi.", 'cher', 'É caro demais para mim.'),
        x('Les hôtels sont ____ en juillet.', 'chers', 'Os hotéis são caros em julho.'),
        x('Cette bague est très ____.', 'chère', 'Este anel é muito caro.'),
      ],
      explanation: {
        lead: '**Cher** é "caro", no preço e no carinho. Aqui o "r" do fim se ouve: "chér".',
        blocks: [
          block('Caro ou querido?', 'Depois do verbo, é o preço. Antes do nome, é carinho.', [
            ["c'est **cher**", 'é caro'],
            ['**cher** Paul', 'querido Paul'],
          ]),
          block('Barato não tem uma palavra só', 'O francês diz "bon marché" ou "não caro".', [
            ["ce n'est pas **cher**", 'é barato'],
          ]),
        ],
      },
    }),
  ],
}
