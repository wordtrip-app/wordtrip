import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 34: Casablanca. The great mosque by the sea, business, contracts and traffic jams.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:10'].boss

export const phase34: Phase = {
  id: 'fr:b1:10',
  number: 34,
  cefr: 'B1',
  city: 'Casablanca',
  region: 'Marrocos',
  arrival: 'Do frio para o calor, num voo só. Uma mesquita com os pés no mar, táxis vermelhos por todo lado e gente fechando negócio em três idiomas.',
  senses: [
    s('négocier', 'verb', {
      definition: 'discuter pour arriver à un accord',
      definitionPt: 'discutir para chegar a um acordo',
      translationPt: 'negociar', english: 'to negotiate', topics: ['money', 'work'],
      examples: [
        x('Elle ____ en trois langues.', 'négocie', 'Ela negocia em três línguas.'),
        x('On a ____ pendant six heures.', 'négocié', 'Negociamos durante seis horas.', 'pc'),
        x('Le prix se ____.', 'négocie', 'O preço é negociável.'),
      ],
      explanation: {
        lead: '**Négocier** é "negociar" contratos. No mercado, é **marchander**.',
        blocks: [
          block('Homem de negócios', 'A família.', [
            ["un homme d'**affaires**", 'um homem de negócios'],
          ]),
        ],
      },
    }),
    s('investir', 'verb', {
      definition: "mettre de l'argent dans un projet pour en gagner plus",
      definitionPt: 'pôr dinheiro num projeto para ganhar mais',
      translationPt: 'investir', english: 'to invest', topics: ['money'],
      examples: [
        x('Ils ____ dans le port.', 'investissent', 'Eles investem no porto.'),
        x("J'ai ____ toutes mes économies.", 'investi', 'Investi todas as minhas economias.', 'pc'),
        x('Il faut ____ dans la jeunesse.', 'investir', 'É preciso investir na juventude.', 'inf'),
      ],
      explanation: {
        lead: '**Investir** segue **finir**: nous investissons.',
        blocks: [
          block('Investimento', 'O substantivo é diferente.', [
            ['un **investissement**', 'um investimento'],
          ]),
        ],
      },
    }),
    s('embaucher', 'verb', {
      definition: "donner un travail à quelqu'un",
      definitionPt: 'dar um trabalho a alguém',
      translationPt: 'contratar', english: 'to hire', topics: ['work'],
      antonym: ['licencier', 'demitir'],
      examples: [
        x("L'usine ____ cent personnes.", 'embauche', 'A fábrica está contratando cem pessoas.'),
        x("On m'a ____ hier !", 'embauchée', 'Fui contratada ontem!', 'pc'),
        x('Ils veulent ____ un architecte.', 'embaucher', 'Eles querem contratar um arquiteto.', 'inf'),
      ],
      explanation: {
        lead: '**Embaucher** é contratar gente. Para um serviço ou show, **engager**.',
        blocks: [
          block('Entrevista de emprego', 'A frase completa.', [
            ["un entretien d'**embauche**", 'uma entrevista de emprego'],
          ]),
        ],
      },
    }),
    s('licencier', 'verb', {
      definition: "dire à un employé qu'il n'a plus de travail",
      definitionPt: 'dizer a um empregado que ele não tem mais trabalho',
      translationPt: 'demitir', english: 'to lay off', topics: ['work'],
      antonym: ['embaucher', 'contratar'],
      examples: [
        x("Ils ont ____ la moitié de l'équipe.", 'licencié', 'Eles demitiram metade da equipe.', 'pc'),
        x('On ne ____ pas sans raison.', 'licencie', 'Não se demite sem motivo.'),
        x('Il a peur de se faire ____.', 'licencier', 'Ele tem medo de ser demitido.', 'inf'),
      ],
      explanation: {
        lead: '**Licencier** é o termo da carta. Na boca do povo, **virer**.',
        blocks: [
          block('Mandar embora', 'Falado.', [
            ["il s'est fait **virer**", 'ele foi mandado embora'],
          ]),
        ],
      },
    }),
    s('développer', 'verb', {
      definition: 'rendre une chose plus grande ou plus forte',
      definitionPt: 'deixar uma coisa maior ou mais forte',
      translationPt: 'desenvolver', english: 'to develop', topics: ['actions', 'work'],
      examples: [
        x('La ville ____ ses transports.', 'développe', 'A cidade está desenvolvendo os seus transportes.'),
        x('Il a ____ une application.', 'développé', 'Ele desenvolveu um aplicativo.', 'pc'),
        x('On veut ____ le quartier.', 'développer', 'A gente quer desenvolver o bairro.', 'inf'),
      ],
      explanation: {
        lead: '**Développer** tem um "l" e dois "p". Vale para cidade, projeto e fotos antigas.',
        blocks: [
          block('Desenvolvimento', 'O substantivo.', [
            ['le **développement** durable', 'o desenvolvimento sustentável'],
          ]),
        ],
      },
    }),
    s('produire', 'verb', {
      definition: 'faire des choses pour les vendre',
      definitionPt: 'fazer coisas para vender',
      translationPt: 'produzir', english: 'to produce', topics: ['work'],
      examples: [
        x('Le Maroc ____ des oranges.', 'produit', 'Marrocos produz laranjas.'),
        x('Cette usine a ____ mille voitures.', 'produit', 'Esta fábrica produziu mil carros.', 'pc'),
        x("Un accident s'est ____ ici.", 'produit', 'Um acidente aconteceu aqui.', 'pc'),
      ],
      explanation: {
        lead: '**Produire** segue **conduire**. **Se produire** é "acontecer".',
        blocks: [
          block('Acontecer', 'O uso com "se".', [
            ['ça ne se **produira** plus', 'isso não vai mais acontecer'],
          ]),
        ],
      },
    }),
    s('gérer', 'verb', {
      definition: "s'occuper d'un commerce ou d'un budget",
      definitionPt: 'cuidar de um negócio ou de um orçamento',
      translationPt: 'administrar, gerir', english: 'to manage', topics: ['work', 'money'],
      examples: [
        x('Elle ____ trois hôtels.', 'gère', 'Ela administra três hotéis.'),
        x("J'ai mal ____ mon temps.", 'géré', 'Administrei mal o meu tempo.', 'pc'),
        x("T'inquiète, je ____ !", 'gère', 'Relaxa, eu dou conta!'),
      ],
      explanation: {
        lead: '**Gérer** é administrar. Na gíria, **je gère** é "deixa comigo".',
        blocks: [
          block('Gerente', 'A pessoa.', [
            ['un **gérant** de magasin', 'um gerente de loja'],
          ]),
        ],
      },
    }),
    s('fonder', 'verb', {
      definition: 'créer une ville ou une entreprise',
      definitionPt: 'criar uma cidade ou uma empresa',
      translationPt: 'fundar', english: 'to found', topics: ['actions', 'work'],
      examples: [
        x('Son père a ____ la banque.', 'fondé', 'O pai dela fundou o banco.', 'pc'),
        x('Ils rêvent de ____ une famille.', 'fonder', 'Eles sonham em formar uma família.', 'inf'),
        x("On ____ beaucoup d'espoir sur elle.", 'fonde', 'A gente deposita muita esperança nela.'),
      ],
      explanation: {
        lead: '**Fonder** é "fundar". Não confunda com **fondre**, "derreter".',
        blocks: [
          block('Fundar ou derreter?', 'O presente engana.', [
            ['il **fonde** une école', 'ele funda uma escola'],
            ['la neige **fond**', 'a neve derrete'],
          ]),
        ],
      },
    }),
    s('réaliser', 'verb', {
      definition: 'rendre un rêve réel ; aussi, comprendre tout à coup',
      definitionPt: 'tornar um sonho real; também, entender de repente',
      translationPt: 'realizar, perceber', english: 'to achieve, to realize', topics: ['actions'],
      examples: [
        x('Elle a ____ son rêve.', 'réalisé', 'Ela realizou o seu sonho.', 'pc'),
        x('Je ____ que je suis en retard.', 'réalise', 'Percebo que estou atrasado.'),
        x('Ce projet sera difficile à ____.', 'réaliser', 'Este projeto vai ser difícil de realizar.', 'inf'),
      ],
      explanation: {
        lead: '**Réaliser** é tornar real, dirigir um filme e, no uso atual, "se dar conta".',
        blocks: [
          block('Cinema', 'O diretor.', [
            ['un **réalisateur**', 'um diretor de cinema'],
          ]),
        ],
      },
    }),
    s('atterrir', 'verb', {
      definition: 'toucher le sol, pour un avion',
      definitionPt: 'tocar o chão, para um avião',
      translationPt: 'pousar, aterrissar', english: 'to land', topics: ['transport'],
      antonym: ['décoller', 'decolar'],
      examples: [
        x("L'avion ____ à midi.", 'atterrit', 'O avião pousa ao meio-dia.'),
        x('On a ____ sous la pluie.', 'atterri', 'A gente pousou na chuva.', 'pc'),
        x('Préparez-vous à ____.', 'atterrir', 'Preparem-se para pousar.', 'inf'),
      ],
      explanation: {
        lead: '**Atterrir** tem **terre** dentro: tocar a terra.',
        blocks: [
          block('Decolar e pousar', 'O par do avião.', [
            ["l'avion **décolle**", 'o avião decola'],
            ["l'avion **atterrit**", 'o avião pousa'],
          ]),
        ],
      },
    }),
    s("s'agenouiller", 'verb', {
      definition: 'se mettre par terre sur les genoux',
      definitionPt: 'pôr-se no chão sobre os joelhos',
      translationPt: 'ajoelhar-se', english: 'to kneel', topics: ['actions'],
      examples: [
        x("Les hommes s'____ sur le tapis.", 'agenouillent', 'Os homens se ajoelham no tapete.'),
        x("Il s'est ____ pour la demander en mariage.", 'agenouillé', 'Ele se ajoelhou para pedi-la em casamento.', 'pc'),
        x("On doit s'____ ici ?", 'agenouiller', 'É preciso se ajoelhar aqui?', 'inf'),
      ],
      explanation: {
        lead: "**S'agenouiller** vem de **genou**: pôr os joelhos no chão.",
        blocks: [
          block('De joelhos', 'A posição.', [
            ['à **genoux** !', 'de joelhos!'],
          ]),
        ],
      },
    }),
    s('extrêmement', 'adverb', {
      definition: 'vraiment très',
      definitionPt: 'realmente muito',
      translationPt: 'extremamente', english: 'extremely', topics: ['descriptions'],
      examples: [
        x('Ce minaret est ____ haut.', 'extrêmement', 'Este minarete é extremamente alto.', 'p', { wrong: ['également', 'rarement', 'récemment'] }),
        x('Il fait ____ chaud à midi.', 'extrêmement', 'Faz um calor extremo ao meio-dia.', 'p', { wrong: ['récemment', 'lentement', 'également'] }),
        x('Vous êtes ____ gentille.', 'extrêmement', 'A senhora é extremamente gentil.', 'p', { wrong: ['jadis', 'récemment', 'rapidement'] }),
      ],
      explanation: {
        lead: '**Extrêmement** vem de **extrême**: repare no "ê".',
        blocks: [
          block('Muito, em três graus', 'Do normal ao máximo.', [
            ['**très** cher', 'muito caro'],
            ['**extrêmement** cher', 'caríssimo'],
          ]),
        ],
      },
    }),
    s('actuellement', 'adverb', {
      definition: 'en ce moment',
      definitionPt: 'neste momento',
      translationPt: 'atualmente, no momento', english: 'currently', topics: ['time'],
      synonyms: { maintenant: 'agora' }, antonym: ['autrefois', 'antigamente'],
      examples: [
        x('Je suis ____ en réunion.', 'actuellement', 'No momento, estou em reunião.', 'p', { wrong: ['jadis', 'autrefois', 'bientôt'] }),
        x("____, la ville a trois millions d'habitants.", 'Actuellement', 'Atualmente, a cidade tem três milhões de habitantes.', 'p', { wrong: ['Jadis', 'Brusquement', 'Autrefois'] }),
        x("Il n'y a personne ____.", 'actuellement', 'Não tem ninguém no momento.', 'p', { wrong: ['jadis', 'brusquement', 'légèrement'] }),
      ],
      explanation: {
        lead: '**Actuellement** é "atualmente", como em português. Só o inglês é que muda.',
        blocks: [
          block('Para quem fala inglês', 'Falso amigo deles, não nosso.', [
            ['**en fait**', 'na verdade'],
          ]),
        ],
      },
    }),
    s('récemment', 'adverb', {
      definition: 'il y a peu de temps',
      definitionPt: 'há pouco tempo',
      translationPt: 'recentemente', english: 'recently', topics: ['time'],
      synonyms: { dernièrement: 'ultimamente' },
      examples: [
        x("J'ai ____ changé de travail.", 'récemment', 'Mudei de trabalho recentemente.', 'pc', { wrong: ['demain', 'bientôt', 'désormais'] }),
        x("Tu l'as vue ____ ?", 'récemment', 'Você a viu recentemente?', 'pc', { wrong: ['demain', 'bientôt', 'désormais'] }),
        x('Le port a ____ doublé.', 'récemment', 'O porto dobrou recentemente.', 'pc', { wrong: ['bientôt', 'demain', 'jamais'] }),
      ],
      explanation: {
        lead: 'Escreve-se com "emm", mas soa "amã": "ressamã".',
        blocks: [
          block('Outra maneira', 'Mais falada.', [
            ['il y a **peu** de temps', 'há pouco tempo'],
          ]),
        ],
      },
    }),
    s('certainement', 'adverb', {
      definition: 'sans doute possible',
      definitionPt: 'sem dúvida possível',
      translationPt: 'certamente', english: 'certainly', topics: ['communication'],
      synonyms: { sûrement: 'com certeza' },
      examples: [
        x('Il est ____ en route.', 'certainement', 'Ele certamente está a caminho.', 'p', { wrong: ['lentement', 'rarement', 'jadis'] }),
        x('« Un café ? — ____, monsieur. »', 'Certainement', '"Um café? — Certamente, senhor."', 'p', { wrong: ['Récemment', 'Jadis', 'Lentement'] }),
        x('Vous avez ____ raison.', 'certainement', 'O senhor certamente tem razão.', 'p', { wrong: ['récemment', 'brusquement', 'jadis'] }),
      ],
      explanation: {
        lead: '**Certainement** responde sim com elegância. **Certainement pas !** é um "não" forte.',
        blocks: [
          block('Sim e não', 'As duas pontas.', [
            ['**certainement** pas !', 'de jeito nenhum!'],
          ]),
        ],
      },
    }),
    s('mosquée', 'noun', {
      definition: 'lieu de prière des musulmans',
      definitionPt: 'lugar de oração dos muçulmanos',
      translationPt: 'mesquita', english: 'mosque', gender: 'f', topics: ['places'],
      examples: [
        x("La ____ est au bord de l'océan.", 'mosquée', 'A mesquita fica na beira do oceano.'),
        x('On enlève ses chaussures à la ____.', 'mosquée', 'Tiram-se os sapatos na mesquita.'),
        x('Les vieilles ____ sont magnifiques.', 'mosquées', 'As mesquitas antigas são magníficas.'),
      ],
      explanation: {
        lead: '**Mosquée** é "mesquita": -ée no fim, feminina.',
        blocks: [
          block('Casas de oração', 'Três religiões.', [
            ['une **mosquée**, une **église**, une **synagogue**', 'uma mesquita, uma igreja, uma sinagoga'],
          ]),
        ],
      },
    }),
    s('minaret', 'noun', {
      definition: "haute tour d'où l'on appelle à prier",
      definitionPt: 'torre alta de onde se chama para rezar',
      translationPt: 'minarete', english: 'minaret', gender: 'm', topics: ['places'],
      examples: [
        x('Le ____ mesure deux cents mètres.', 'minaret', 'O minarete mede duzentos metros.'),
        x('Un chant monte du ____.', 'minaret', 'Um canto sobe do minarete.'),
        x('On voit les ____ depuis la mer.', 'minarets', 'Veem-se os minaretes do mar.'),
      ],
      explanation: {
        lead: '**Minaret** é "minarete", com o "t" mudo.',
        blocks: [
          block('Quem chama', 'O chamado cinco vezes ao dia.', [
            ["l'**appel** à la prière", 'o chamado para a oração'],
          ]),
        ],
      },
    }),
    s('prière', 'noun', {
      definition: "paroles qu'on dit à Dieu",
      definitionPt: 'palavras que se dizem a Deus',
      translationPt: 'oração, prece', english: 'prayer', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ dure dix minutes.', 'prière', 'A oração dura dez minutos.'),
        x('Il fait ses ____ cinq fois par jour.', 'prières', 'Ele faz as suas orações cinco vezes por dia.'),
        x('« ____ de ne pas toucher. »', 'Prière', '"Favor não tocar."'),
      ],
      explanation: {
        lead: '**Prière** é oração. Nas placas, **prière de** é "favor".',
        blocks: [
          block('Na placa', 'O pedido educado.', [
            ['**prière** de fermer la porte', 'favor fechar a porta'],
          ]),
        ],
      },
    }),
    s('religion', 'noun', {
      definition: 'ensemble de croyances sur Dieu',
      definitionPt: 'conjunto de crenças sobre Deus',
      translationPt: 'religião', english: 'religion', gender: 'f', topics: ['communication', 'people'],
      examples: [
        x('Quelle est ta ____ ?', 'religion', 'Qual é a sua religião?'),
        x('On ne parle ni de ____ ni de politique.', 'religion', 'Não se fala nem de religião nem de política.'),
        x('Trois ____ vivent dans ce quartier.', 'religions', 'Três religiões convivem neste bairro.'),
      ],
      explanation: {
        lead: '**Religion** é "religião". Escreve-se sem "ã": o "on" já é nasal.',
        blocks: [
          block('O verbo de quem crê', 'Do mais simples.', [
            ['**croire** en Dieu', 'acreditar em Deus'],
          ]),
        ],
      },
    }),
    s('marbre', 'noun', {
      definition: 'pierre belle et froide pour les palais',
      definitionPt: 'pedra bonita e fria para os palácios',
      translationPt: 'mármore', english: 'marble', gender: 'm', topics: ['home', 'descriptions'],
      examples: [
        x('Le sol est en ____ blanc.', 'marbre', 'O chão é de mármore branco.'),
        x('Le ____ garde la fraîcheur.', 'marbre', 'O mármore guarda o frescor.'),
        x("Ces ____ viennent d'Agadir.", 'marbres', 'Estes mármores vêm de Agadir.'),
      ],
      explanation: {
        lead: '**Marbre** é "mármore", bem encolhido.',
        blocks: [
          block('Ficar impassível', 'Rosto de pedra.', [
            ['rester de **marbre**', 'não demonstrar emoção'],
          ]),
        ],
      },
    }),
    s('mosaïque', 'noun', {
      definition: 'dessin fait de petits morceaux colorés',
      definitionPt: 'desenho feito de pedacinhos coloridos',
      translationPt: 'mosaico', english: 'mosaic', gender: 'f', topics: ['hobbies', 'home'],
      examples: [
        x('Chaque ____ est faite à la main.', 'mosaïque', 'Cada mosaico é feito à mão.'),
        x('Les ____ couvrent les murs.', 'mosaïques', 'Os mosaicos cobrem as paredes.'),
        x('La ville est une ____ de cultures.', 'mosaïque', 'A cidade é um mosaico de culturas.'),
      ],
      explanation: {
        lead: '**Mosaïque** é feminino, e o **"ï"** separa os sons: "mo-za-ík".',
        blocks: [
          block('O trema', 'Dois pontinhos separam as vogais.', [
            ['na**ï**f, ma**ï**s', 'ingênuo, milho'],
          ]),
        ],
      },
    }),
    s('plafond', 'noun', {
      definition: "partie haute d'une pièce, au-dessus de la tête",
      definitionPt: 'parte alta de um cômodo, acima da cabeça',
      translationPt: 'teto', english: 'ceiling', gender: 'm', topics: ['home'],
      antonym: ['sol', 'chão'],
      examples: [
        x("Le ____ s'ouvre sur le ciel.", 'plafond', 'O teto se abre para o céu.'),
        x('Il y a une tache au ____.', 'plafond', 'Tem uma mancha no teto.'),
        x('Les ____ sont en bois sculpté.', 'plafonds', 'Os tetos são de madeira esculpida.'),
      ],
      explanation: {
        lead: '**Plafond** é o teto, por dentro; o telhado, por fora, é **le toit**.',
        blocks: [
          block('Teto ou telhado?', 'Dentro e fora.', [
            ['le **plafond** est blanc', 'o teto é branco'],
            ['le **toit** est rouge', 'o telhado é vermelho'],
          ]),
        ],
      },
    }),
    s('coupole', 'noun', {
      definition: 'toit rond, comme une demi-boule',
      definitionPt: 'telhado redondo, como meia bola',
      translationPt: 'cúpula', english: 'dome', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ brille au soleil.', 'coupole', 'A cúpula brilha no sol.'),
        x('Sous la ____, on entend tout.', 'coupole', 'Embaixo da cúpula, ouve-se tudo.'),
        x("L'architecte dessine deux ____.", 'coupoles', 'O arquiteto desenha duas cúpulas.'),
      ],
      explanation: {
        lead: '**Coupole** vem de **coupe**, "taça": uma taça virada.',
        blocks: [
          block('Taça', 'A palavra dentro.', [
            ['une **coupe** de champagne', 'uma taça de champanhe'],
          ]),
        ],
      },
    }),
    s('entreprise', 'noun', {
      definition: 'société qui fabrique ou vend quelque chose',
      definitionPt: 'sociedade que fabrica ou vende alguma coisa',
      translationPt: 'empresa', english: 'company', gender: 'f', topics: ['work'],
      examples: [
        x('Il a créé son ____ à vingt ans.', 'entreprise', 'Ele criou a sua empresa aos vinte anos.', 'pc'),
        x('Cette ____ vend des tapis.', 'entreprise', 'Esta empresa vende tapetes.'),
        x('Les petites ____ paient trop.', 'entreprises', 'As pequenas empresas pagam demais.'),
      ],
      explanation: {
        lead: '**Entreprise** é a "empresa". Pessoalmente, os franceses dizem **ma boîte**.',
        blocks: [
          block('Minha firma', 'Gíria de escritório.', [
            ['je déteste ma **boîte**', 'odeio a minha firma'],
          ]),
        ],
      },
    }),
    s('directeur', 'noun', {
      definition: 'homme qui dirige un bureau ou une école',
      definitionPt: 'homem que dirige um escritório ou uma escola',
      translationPt: 'diretor', english: 'director', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ arrive toujours en retard.', 'directeur', 'O diretor sempre chega atrasado.'),
        x("J'ai rendez-vous avec le ____.", 'directeur', 'Tenho uma reunião com o diretor.'),
        x('Les ____ déjeunent ensemble.', 'directeurs', 'Os diretores almoçam juntos.'),
      ],
      explanation: {
        lead: '**Directeur** vira **directrice** no feminino.',
        blocks: [
          block('-teur, -trice', 'O par se repete.', [
            ['un ac**teur**, une ac**trice**', 'um ator, uma atriz'],
          ]),
        ],
      },
    }),
    s('secrétaire', 'noun', {
      definition: 'personne qui répond au téléphone et classe les papiers',
      definitionPt: 'pessoa que atende o telefone e arquiva os papéis',
      translationPt: 'secretário, secretária', english: 'secretary', gender: 'f', topics: ['work', 'people'],
      examples: [
        x('La ____ sait tout.', 'secrétaire', 'A secretária sabe tudo.'),
        x('Laissez le message à ma ____.', 'secrétaire', 'Deixe o recado com a minha secretária.', 'i'),
        x('Les ____ parlent quatre langues.', 'secrétaires', 'As secretárias falam quatro línguas.'),
      ],
      explanation: {
        lead: '**Secrétaire** guarda um **secret**. A forma é igual para homem e mulher.',
        blocks: [
          block('O segredo na palavra', 'Quem guarda.', [
            ['un **secret**', 'um segredo'],
          ]),
        ],
      },
    }),
    s('réunion', 'noun', {
      definition: 'moment où des gens parlent ensemble au travail',
      definitionPt: 'momento em que as pessoas conversam juntas no trabalho',
      translationPt: 'reunião', english: 'meeting', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ commence à neuf heures.', 'réunion', 'A reunião começa às nove.'),
        x('Encore une ____ inutile !', 'réunion', 'Mais uma reunião inútil!'),
        x('Je déteste les ____ du lundi.', 'réunions', 'Odeio as reuniões de segunda.'),
      ],
      explanation: {
        lead: '**Réunion** é a reunião e também o nome de uma ilha francesa no Índico.',
        blocks: [
          block('Também uma ilha', 'Com maiúscula.', [
            ["l'île de la **Réunion**", 'a ilha da Reunião'],
          ]),
        ],
      },
    }),
    s('contrat', 'noun', {
      definition: "papier qu'on signe pour un accord",
      definitionPt: 'papel que se assina para um acordo',
      translationPt: 'contrato', english: 'contract', gender: 'm', topics: ['work'],
      examples: [
        x('Lisez bien le ____ avant de signer.', 'contrat', 'Leia bem o contrato antes de assinar.', 'i'),
        x('Mon ____ finit en juin.', 'contrat', 'O meu contrato acaba em junho.'),
        x('Ils ont signé deux ____.', 'contrats', 'Eles assinaram dois contratos.', 'pc'),
      ],
      explanation: {
        lead: '**Contrat** é "contrato", com o "t" mudo.',
        blocks: [
          block('Emprego', 'Os dois tipos franceses.', [
            ['un **CDI**', 'um contrato sem prazo', 'œ̃ se de i'],
            ['un **CDD**', 'um contrato com prazo', 'œ̃ se de de'],
          ]),
        ],
      },
    }),
    s('dossier', 'noun', {
      definition: 'ensemble de papiers sur un sujet',
      definitionPt: 'conjunto de papéis sobre um assunto',
      translationPt: 'dossiê, pasta, processo', english: 'file, folder', gender: 'm', topics: ['work'],
      examples: [
        x('Votre ____ est incomplet.', 'dossier', 'O seu processo está incompleto.'),
        x('Le ____ rouge est urgent.', 'dossier', 'A pasta vermelha é urgente.'),
        x('Elle classe les ____ par date.', 'dossiers', 'Ela arquiva as pastas por data.'),
      ],
      explanation: {
        lead: '**Dossier** é a pasta de papel, a do computador e o processo.',
        blocks: [
          block('No computador', 'Pasta e arquivo.', [
            ['un **dossier**', 'uma pasta'],
            ['un **fichier**', 'um arquivo'],
          ]),
        ],
      },
    }),
    s('avenue', 'noun', {
      definition: 'très grande rue avec des arbres',
      definitionPt: 'rua muito grande com árvores',
      translationPt: 'avenida', english: 'avenue', gender: 'f', topics: ['places'],
      examples: [
        x("Cette ____ va jusqu'à la mer.", 'avenue', 'Esta avenida vai até o mar.'),
        x("Les palmiers bordent l'____.", 'avenue', 'As palmeiras margeiam a avenida.'),
        x('Les ____ sont pleines à six heures.', 'avenues', 'As avenidas ficam cheias às seis.'),
      ],
      explanation: {
        lead: '**Avenue** é "avenida". A mais famosa: **l\'avenue des Champs-Élysées**.',
        blocks: [
          block('Das menores às maiores', 'As ruas.', [
            ['une **ruelle**, une **rue**, une **avenue**', 'uma viela, uma rua, uma avenida'],
          ]),
        ],
      },
    }),
    s('trottoir', 'noun', {
      definition: "partie de la rue où l'on marche",
      definitionPt: 'parte da rua onde se anda',
      translationPt: 'calçada', english: 'sidewalk', gender: 'm', topics: ['places'],
      examples: [
        x('Marche sur le ____ !', 'trottoir', 'Ande na calçada!', 'i'),
        x('Le ____ est plein de motos.', 'trottoir', 'A calçada está cheia de motos.'),
        x('Les ____ sont trop étroits.', 'trottoirs', 'As calçadas são estreitas demais.'),
      ],
      explanation: {
        lead: '**Trottoir** vem de **trotter**, andar em passinhos rápidos.',
        blocks: [
          block('Patinete', 'O brinquedo da calçada.', [
            ['une **trottinette**', 'um patinete'],
          ]),
        ],
      },
    }),
    s('embouteillage', 'noun', {
      definition: "trop de voitures, et plus rien n'avance",
      definitionPt: 'carros demais, e nada mais anda',
      translationPt: 'engarrafamento', english: 'traffic jam', gender: 'm', topics: ['transport'],
      examples: [
        x('On est bloqués dans un ____.', 'embouteillage', 'Estamos presos num engarrafamento.'),
        x("L'____ fait trois kilomètres.", 'embouteillage', 'O engarrafamento tem três quilômetros.'),
        x("J'évite les ____ du soir.", 'embouteillages', 'Eu evito os engarrafamentos da noite.'),
      ],
      explanation: {
        lead: '**Embouteillage** vem de **bouteille**: os carros presos no gargalo.',
        blocks: [
          block('Mais curto', 'A palavra do rádio.', [
            ['un **bouchon**', 'um engarrafamento (e uma rolha)'],
          ]),
        ],
      },
    }),
    s('circulation', 'noun', {
      definition: 'mouvement des voitures dans la rue',
      definitionPt: 'movimento dos carros na rua',
      translationPt: 'trânsito, circulação', english: 'traffic', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ est folle ici.', 'circulation', 'O trânsito é uma loucura aqui.'),
        x('Un policier règle la ____.', 'circulation', 'Um policial controla o trânsito.'),
        x('La ____ du sang est normale.', 'circulation', 'A circulação do sangue está normal.'),
      ],
      explanation: {
        lead: '**Circulation** é o trânsito e a do sangue.',
        blocks: [
          block('Circulando!', 'O policial diz.', [
            ["**circulez**, il n'y a rien à voir !", 'circulando, não há nada para ver!'],
          ]),
        ],
      },
    }),
    s('taxi', 'noun', {
      definition: "voiture avec chauffeur qu'on paie au trajet",
      definitionPt: 'carro com motorista que se paga por trajeto',
      translationPt: 'táxi', english: 'taxi', gender: 'm', topics: ['transport'],
      examples: [
        x('Appelle un petit ____ rouge.', 'taxi', 'Chame um táxi pequeno vermelho.', 'i'),
        x('Les ____ sont partagés ici.', 'taxis', 'Os táxis são compartilhados aqui.'),
        x('Il a oublié son chapeau dans le ____.', 'taxi', 'Ele esqueceu o chapéu no táxi.', 'pc'),
      ],
      explanation: {
        lead: 'Em Marrocos há o **petit taxi**, da cidade, e o **grand taxi**, da estrada.',
        blocks: [
          block('Dois tamanhos', 'O destino decide.', [
            ['un petit **taxi**', 'um táxi da cidade'],
            ['un grand **taxi**', 'um táxi de estrada'],
          ]),
        ],
      },
    }),
    s('conducteur', 'noun', {
      definition: 'personne au volant',
      definitionPt: 'pessoa ao volante',
      translationPt: 'motorista, condutor', english: 'driver', gender: 'm', topics: ['transport', 'people'],
      examples: [
        x('Le ____ chante en conduisant.', 'conducteur', 'O motorista canta enquanto dirige.'),
        x('Un bon ____ garde son calme.', 'conducteur', 'Um bom motorista mantém a calma.'),
        x('Les ____ klaxonnent sans arrêt.', 'conducteurs', 'Os motoristas buzinam sem parar.'),
      ],
      explanation: {
        lead: '**Conducteur** é quem dirige; **un chauffeur** dirige como profissão.',
        blocks: [
          block('Dois motoristas', 'Volante ou profissão.', [
            ['un **conducteur** de voiture', 'um motorista de carro'],
            ['un **chauffeur** de taxi', 'um motorista de táxi'],
          ]),
        ],
      },
    }),
    s('piéton', 'noun', {
      definition: 'personne qui marche dans la rue',
      definitionPt: 'pessoa que anda na rua',
      translationPt: 'pedestre', english: 'pedestrian', gender: 'm', topics: ['transport', 'people'],
      examples: [
        x('Les ____ traversent en courant.', 'piétons', 'Os pedestres atravessam correndo.'),
        x('Laissez passer le ____ !', 'piéton', 'Deixe o pedestre passar!', 'i'),
        x('Un ____ a toujours raison.', 'piéton', 'Um pedestre sempre tem razão.'),
      ],
      explanation: {
        lead: '**Piéton** vem de **pied**: quem vai a pé.',
        blocks: [
          block('Faixa de pedestres', 'O francês diz "passagem".', [
            ['un **passage piéton**', 'uma faixa de pedestres'],
          ]),
        ],
      },
    }),
    s('économie', 'noun', {
      definition: "production et argent d'un pays",
      definitionPt: 'produção e dinheiro de um país',
      translationPt: 'economia', english: 'economy', gender: 'f', topics: ['money'],
      examples: [
        x("L'____ du pays se porte bien.", 'économie', 'A economia do país vai bem.'),
        x("Elle a étudié l'____.", 'économie', 'Ela estudou economia.', 'pc'),
        x('Il a perdu toutes ses ____.', 'économies', 'Ele perdeu todas as suas economias.', 'pc'),
      ],
      explanation: {
        lead: 'No plural, **les économies** são o dinheiro guardado.',
        blocks: [
          block('Guardar dinheiro', 'Com faire.', [
            ['faire des **économies**', 'economizar'],
          ]),
        ],
      },
    }),
    s('profit', 'noun', {
      definition: 'argent gagné dans une affaire',
      definitionPt: 'dinheiro ganho num negócio',
      translationPt: 'lucro', english: 'profit', gender: 'm', topics: ['money'],
      examples: [
        x("Le ____ n'est pas tout.", 'profit', 'O lucro não é tudo.'),
        x('Ils partagent les ____.', 'profits', 'Eles dividem os lucros.'),
        x("L'entreprise fait peu de ____.", 'profit', 'A empresa dá pouco lucro.'),
      ],
      explanation: {
        lead: '**Profit** é "lucro" e "proveito": **tirer profit de**.',
        blocks: [
          block('Aproveitar', 'O verbo que você já usa.', [
            ['**profite** bien !', 'aproveite bastante!'],
          ]),
        ],
      },
    }),
    s('budget', 'noun', {
      definition: 'argent prévu pour un projet',
      definitionPt: 'dinheiro previsto para um projeto',
      translationPt: 'orçamento', english: 'budget', gender: 'm', topics: ['money'],
      examples: [
        x('Quel est votre ____ ?', 'budget', 'Qual é o seu orçamento?'),
        x('Le ____ est déjà dépassé.', 'budget', 'O orçamento já estourou.'),
        x('On vote les ____ en décembre.', 'budgets', 'Os orçamentos são votados em dezembro.'),
      ],
      explanation: {
        lead: '**Budget** foi ao inglês e voltou. Diga "büd-jê".',
        blocks: [
          block('Orçamento de conserto', 'O papel com o preço é outro.', [
            ['un **devis**', 'um orçamento (de serviço)'],
          ]),
        ],
      },
    }),
    s('impôt', 'noun', {
      definition: "argent qu'on paie à l'État",
      definitionPt: 'dinheiro que se paga ao Estado',
      translationPt: 'imposto', english: 'tax', gender: 'm', topics: ['money'],
      examples: [
        x('Je paie mes ____ en avril.', 'impôts', 'Pago os meus impostos em abril.'),
        x('Cet ____ est injuste.', 'impôt', 'Este imposto é injusto.'),
        x("L'____ augmente chaque année.", 'impôt', 'O imposto aumenta todo ano.'),
      ],
      explanation: {
        lead: 'O **"ô"** esconde o "s" de "imposto".',
        blocks: [
          block('O chapéu e o "s"', 'Outra vez.', [
            ["la c**ô**te, l'h**ô**pital", 'a co**s**ta, o ho**s**pital'],
          ]),
        ],
      },
    }),
    s('aéroport', 'noun', {
      definition: "lieu d'où partent les avions",
      definitionPt: 'lugar de onde partem os aviões',
      translationPt: 'aeroporto', english: 'airport', gender: 'm', topics: ['transport', 'places'],
      examples: [
        x("L'____ est à trente minutes.", 'aéroport', 'O aeroporto fica a trinta minutos.'),
        x("On se retrouve à l'____.", 'aéroport', 'A gente se encontra no aeroporto.'),
        x('Les ____ se ressemblent tous.', 'aéroports', 'Os aeroportos são todos parecidos.'),
      ],
      explanation: {
        lead: '**Aéroport** separa "a-é-ro-pór". O "t" é mudo.',
        blocks: [
          block('Avião', 'A família do ar.', [
            ['un **avion**', 'um avião'],
          ]),
        ],
      },
    }),
    s('architecte', 'noun', {
      definition: 'personne qui dessine des bâtiments',
      definitionPt: 'pessoa que desenha prédios',
      translationPt: 'arquiteto', english: 'architect', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("L'____ adore les tours.", 'architecte', 'O arquiteto adora torres.'),
        x('Ma cousine est ____.', 'architecte', 'A minha prima é arquiteta.'),
        x('Trois ____ ont dessiné ce pont.', 'architectes', 'Três arquitetos desenharam esta ponte.', 'pc'),
      ],
      explanation: {
        lead: '**Architecte** tem som de "ch" e vale para homem e mulher.',
        blocks: [
          block('A arte', 'O substantivo.', [
            ["l'**architecture**", 'a arquitetura'],
          ]),
        ],
      },
    }),
    s('économique', 'adjective', {
      definition: "de l'argent du pays ; aussi, qui coûte peu",
      definitionPt: 'do dinheiro do país; também, que custa pouco',
      translationPt: 'econômico', english: 'economic, economical', topics: ['money', 'descriptions'],
      examples: [
        x('La crise ____ est finie.', 'économique', 'A crise econômica acabou.'),
        x('Cette voiture est très ____.', 'économique', 'Este carro é muito econômico.'),
        x('Il lit les pages ____.', 'économiques', 'Ele lê as páginas de economia.'),
      ],
      explanation: {
        lead: '**Économique** tem os dois sentidos do português.',
        blocks: [
          block('Classe econômica', 'No avião.', [
            ['en classe **économique**', 'na classe econômica'],
          ]),
        ],
      },
    }),
    s('commercial', 'adjective', {
      definition: 'qui concerne la vente',
      definitionPt: 'que diz respeito à venda',
      translationPt: 'comercial', english: 'commercial', topics: ['money', 'work'],
      examples: [
        x("C'est un quartier ____.", 'commercial', 'É um bairro comercial.'),
        x('Le centre ____ ferme tard.', 'commercial', 'O shopping fecha tarde.'),
        x('Ils ont signé un accord ____.', 'commercial', 'Eles assinaram um acordo comercial.', 'pc'),
      ],
      explanation: {
        lead: '**Centre commercial** é "shopping". Plural: **commerciaux**.',
        blocks: [
          block('Comercial de TV', 'É outra palavra.', [
            ['une **publicité**', 'um comercial, uma propaganda'],
          ]),
        ],
      },
    }),
    s('musulman', 'adjective', {
      definition: "de la religion de l'islam",
      definitionPt: 'da religião do islã',
      translationPt: 'muçulmano', english: 'Muslim', topics: ['communication', 'people'],
      examples: [
        x('Le Maroc est un pays ____.', 'musulman', 'Marrocos é um país muçulmano.'),
        x("C'est une fête ____.", 'musulmane', 'É uma festa muçulmana.'),
        x('Mes voisins sont ____.', 'musulmans', 'Os meus vizinhos são muçulmanos.'),
      ],
      explanation: {
        lead: '**Musulman** se diz "mü-zül-mã". Sem maiúscula para religião.',
        blocks: [
          block('Três religiões', 'Todas com minúscula.', [
            ['**musulman**, **chrétien**, **juif**', 'muçulmano, cristão, judeu'],
          ]),
        ],
      },
    }),
    s('prospère', 'adjective', {
      definition: 'riche, où les affaires vont bien',
      definitionPt: 'rico, onde os negócios vão bem',
      translationPt: 'próspero', english: 'prosperous', topics: ['money', 'descriptions'],
      antonym: ['pauvre', 'pobre'],
      examples: [
        x("C'est une ville ____.", 'prospère', 'É uma cidade próspera.'),
        x('Son commerce est très ____.', 'prospère', 'O comércio dele é muito próspero.'),
        x('Ces années étaient ____.', 'prospères', 'Estes anos eram prósperos.', 'im'),
      ],
      explanation: {
        lead: '**Prospère** é "próspero"; o acento muda de lugar.',
        blocks: [
          block('Adeus, ano velho', 'Os votos franceses.', [
            ['bonne année et bonne **santé** !', 'feliz ano novo e muita saúde!'],
          ]),
        ],
      },
    }),
    s('responsable', 'adjective', {
      definition: "qui doit s'occuper d'une chose et répondre d'elle",
      definitionPt: 'que deve cuidar de uma coisa e responder por ela',
      translationPt: 'responsável', english: 'responsible', topics: ['work', 'people'],
      examples: [
        x('Qui est ____ ici ?', 'responsable', 'Quem é o responsável aqui?'),
        x("Elle est ____ de l'équipe.", 'responsable', 'Ela é responsável pela equipe.'),
        x('Soyons ____ !', 'responsables', 'Sejamos responsáveis!', 'i'),
      ],
      explanation: {
        lead: '**Responsable de**: em francês, com "de", e não "por".',
        blocks: [
          block('De, e não "por"', 'Cuidado.', [
            ['**responsable de** la sécurité', 'responsável pela segurança'],
          ]),
        ],
      },
    }),
    s('compliqué', 'adjective', {
      definition: 'difficile à comprendre ou à faire',
      definitionPt: 'difícil de entender ou de fazer',
      translationPt: 'complicado', english: 'complicated', topics: ['descriptions'],
      antonym: ['simple', 'simples'],
      examples: [
        x("C'est ____ à expliquer.", 'compliqué', 'É complicado de explicar.'),
        x('Une affaire ____ occupe la banque.', 'compliquée', 'Um caso complicado ocupa o banco.'),
        x('Pourquoi les papiers sont si ____ ?', 'compliqués', 'Por que os papéis são tão complicados?'),
      ],
      explanation: {
        lead: "**C'est compliqué** serve até para o namoro, como nas redes sociais.",
        blocks: [
          block('Status', 'A frase famosa.', [
            ["c'est **compliqué** entre nous", 'as coisas entre nós são complicadas'],
          ]),
        ],
      },
    }),
    s('efficace', 'adjective', {
      definition: 'qui donne de bons résultats',
      definitionPt: 'que dá bons resultados',
      translationPt: 'eficaz, eficiente', english: 'effective, efficient', topics: ['descriptions', 'work'],
      examples: [
        x('Ce remède est ____.', 'efficace', 'Este remédio é eficaz.'),
        x('Notre secrétaire est très ____.', 'efficace', 'A nossa secretária é muito eficiente.'),
        x('Il faut des transports ____.', 'efficaces', 'É preciso transportes eficientes.'),
      ],
      explanation: {
        lead: '**Efficace** cobre "eficaz" e "eficiente" com uma palavra só.',
        blocks: [
          block('O substantivo', 'Tudo junto também.', [
            ["l'**efficacité**", 'a eficácia, a eficiência'],
          ]),
        ],
      },
    }),
    s('financier', 'adjective', {
      definition: "qui concerne l'argent",
      definitionPt: 'que diz respeito ao dinheiro',
      translationPt: 'financeiro', english: 'financial', topics: ['money'],
      examples: [
        x('Ils ont des problèmes ____.', 'financiers', 'Eles têm problemas financeiros.'),
        x('Le centre ____ est au nord.', 'financier', 'O centro financeiro fica ao norte.'),
        x('On demande une aide ____.', 'financière', 'A gente pede uma ajuda financeira.'),
      ],
      explanation: {
        lead: '**Financier** vira **financière**. É também um bolinho em forma de barra de ouro.',
        blocks: [
          block('O bolinho', 'Doce de banqueiro.', [
            ['un **financier** aux amandes', 'um bolinho de amêndoas'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Marché conclu !', {
      definition: "quand les deux personnes sont d'accord sur une affaire",
      definitionPt: 'Vocês apertam as mãos depois de duas horas.',
      translationPt: 'negócio fechado!', english: "It's a deal!", topics: ['money', 'communication'],
      example: { text: 'Trois mille dirhams ? ____ conclu !', answer: 'Marché', wrong: ['Marche', 'Marchand', 'Marcher'], pt: 'Três mil dirhams? Negócio fechado!' },
      explanation: {
        lead: '**Conclu** é "concluído": o mercado está fechado, o aperto de mão também.',
        blocks: [
          block('Combinado', 'Entre amigos.', [
            ['ça **marche** !', 'combinado!'],
          ]),
        ],
      },
    }),
    p("Le temps, c'est de l'argent", {
      definition: "pour dire qu'il ne faut pas perdre une minute",
      definitionPt: 'A arquiteta olha o relógio pela terceira vez.',
      translationPt: 'tempo é dinheiro', english: 'Time is money', topics: ['time', 'money'],
      example: { text: "Dépêchez-vous : le temps, c'est de l'____ !", answer: 'argent', wrong: ['argile', 'or', 'accident'], pt: 'Apressem-se: tempo é dinheiro!' },
      explanation: {
        lead: 'Em francês, com artigo e **c\'est**: "o tempo, isso é dinheiro".',
        blocks: [
          block('Argent', 'Dinheiro e prata.', [
            ['une bague en **argent**', 'um anel de prata'],
          ]),
        ],
      },
    }),
    p('Je vous rappelle', {
      definition: 'pour finir un appel et parler plus tard',
      definitionPt: 'O telefone toca no meio da reunião.',
      translationPt: 'eu ligo de volta', english: "I'll call you back", topics: ['communication'],
      example: { text: 'Je suis en réunion, je vous ____.', answer: 'rappelle', wrong: ['appelle', 'rappelez', 'rapporte'], pt: 'Estou em reunião, eu ligo de volta.' },
      explanation: {
        lead: '**Re-** + **appeler**: ligar de novo. O "l" dobra: rappe**ll**e.',
        blocks: [
          block('Ao telefone', 'Mais frases.', [
            ['ne **quittez** pas', 'não desligue'],
            ["c'est de la part de **qui** ?", 'quem está falando?'],
          ]),
        ],
      },
    }),
    p("C'est noté", {
      definition: "pour dire qu'on a bien enregistré une information",
      definitionPt: 'A secretária confirma o horário.',
      translationPt: 'anotado', english: 'Noted', topics: ['communication', 'work'],
      example: { text: "Jeudi à dix heures ? C'est ____ !", answer: 'noté', wrong: ['note', 'noter', 'notre'], pt: 'Quinta às dez? Anotado!' },
      explanation: {
        lead: 'Fecha o assunto com eficiência.',
        blocks: [
          block('Entendido', 'Outros fechos.', [
            ["c'est **compris**", 'entendido'],
            ["c'est **fait**", 'está feito'],
          ]),
        ],
      },
    }),
    p("De quoi s'agit-il ?", {
      definition: "pour demander le sujet d'une réunion",
      definitionPt: 'Chamam você à sala do diretor.',
      translationPt: 'do que se trata?', english: 'What is it about?', topics: ['communication'],
      example: { text: "Une réunion ? De quoi s'____-il ?", answer: 'agit', wrong: ['agir', 'agite', 'va'], pt: 'Uma reunião? Do que se trata?' },
      explanation: {
        lead: '**Il s\'agit de** é "trata-se de". Mais simples: **c\'est à propos de quoi ?**',
        blocks: [
          block('Trata-se de', 'A resposta.', [
            ["il s'**agit** du contrat", 'trata-se do contrato'],
          ]),
        ],
      },
    }),
    p('Prenez place', {
      definition: "pour inviter quelqu'un à s'asseoir, avec politesse",
      definitionPt: 'O diretor aponta a cadeira.',
      translationPt: 'sente-se, por favor', english: 'Have a seat', topics: ['greetings'],
      example: { text: 'Bonjour, prenez ____, je vous en prie.', answer: 'place', wrong: ['plage', 'plate', 'glace'], pt: 'Bom dia, sente-se, por favor.' },
      explanation: {
        lead: 'Mais elegante que **asseyez-vous**.',
        blocks: [
          block('Lugar', 'A palavra tem mil usos.', [
            ["il n'y a plus de **place**", 'não tem mais lugar'],
          ]),
        ],
      },
    }),
    p("C'est hors de question", {
      definition: 'pour refuser très fort',
      definitionPt: 'Pedem mais dois andares sem pagar nada.',
      translationPt: 'está fora de questão', english: "It's out of the question", topics: ['communication'],
      example: { text: "Vingt pour cent de plus ? C'est hors de ____ !", answer: 'question', wrong: ['réponse', 'questions', 'quartier'], pt: 'Vinte por cento a mais? Está fora de questão!' },
      explanation: {
        lead: 'Igual ao português. Mais curto: **pas question !**',
        blocks: [
          block('Não, em três tons', 'Do suave ao forte.', [
            ['je ne **crois** pas', 'acho que não'],
            ['pas **question** !', 'nem pensar!'],
          ]),
        ],
      },
    }),
    p('Le jeu en vaut la chandelle', {
      definition: 'quand le résultat mérite le risque',
      definitionPt: 'O projeto é caro, mas pode dar muito certo.',
      translationPt: 'vale o risco', english: "It's worth the risk", topics: ['communication', 'money'],
      example: { text: "C'est risqué, mais le jeu en vaut la ____.", answer: 'chandelle', wrong: ['chaise', 'chance', 'chanson'], pt: 'É arriscado, mas vale o risco.' },
      explanation: {
        lead: 'Antigamente, a vela gasta no jogo custava dinheiro: tinha que valer.',
        blocks: [
          block('Vela', 'A palavra de hoje.', [
            ['une **bougie**', 'uma vela'],
          ]),
        ],
      },
    }),
    p('Ça avance ?', {
      definition: 'pour demander si un travail progresse',
      definitionPt: 'Você visita a obra depois de um mês.',
      translationPt: 'está andando?', english: "How's it coming along?", topics: ['communication', 'work'],
      example: { text: 'Et votre projet, ça ____ ?', answer: 'avance', wrong: ['avancer', 'avant', 'avancé'], pt: 'E o seu projeto, está andando?' },
      explanation: {
        lead: 'Resposta honesta: **doucement** ("devagar").',
        blocks: [
          block('Respostas', 'Escolha a sua.', [
            ['ça **avance** bien', 'está andando bem'],
            ["ça n'**avance** pas", 'não anda'],
          ]),
        ],
      },
    }),
    p('Chaque chose en son temps', {
      definition: 'pour dire de ne pas tout faire à la fois',
      definitionPt: 'Você quer ver a mesquita, o porto e o mercado antes do almoço.',
      translationPt: 'cada coisa a seu tempo', english: 'All in good time', topics: ['time'],
      example: { text: "D'abord le café. Chaque ____ en son temps !", answer: 'chose', wrong: ['choses', 'cause', 'chance'], pt: 'Primeiro o café. Cada coisa a seu tempo!' },
      explanation: {
        lead: 'Provérbio calmo contra a pressa.',
        blocks: [
          block('Uma por vez', 'Outra maneira.', [
            ['une **chose** à la fois', 'uma coisa de cada vez'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('casablanca-taxi', 'Le petit taxi rouge', {
      cefr: 'B1',
      summaryPt: 'No táxi: o engarrafamento, os pedestres e o motorista cantor',
      topics: ['transport', 'communication'],
      dialogue: {
        scene: "Tu prends un taxi à l'heure de pointe.",
        scenePt: 'Você pega um táxi na hora do rush.',
        partner: { name: 'Hicham, chauffeur de taxi', icon: '🚕' },
        turns: [
          { speaker: 'them', text: 'Bonjour ! On va où, mon ami ?', pt: 'Bom dia! Vamos aonde, meu amigo?' },
          { speaker: 'you', text: 'À la gare. Je suis pressé !', pt: 'À estação. Estou com pressa!', wrong: ['Au gare. Je suis pressé !', "À la gare. J'ai pressé !", 'À la estación. Je suis presse !'] },
          { speaker: 'them', text: 'Pressé ? À cette heure ?', pt: 'Com pressa? A esta hora?' },
          { speaker: 'you', text: 'Oh non, les ____ sont pleines à six heures.', answer: 'avenues', wrong: ['avenue', 'avenirs', 'averses'], pt: 'Ah, não, as avenidas ficam cheias às seis.' },
          { speaker: 'them', text: 'Et voilà, plus rien ne bouge.', pt: 'E pronto, nada mais se mexe.' },
          { speaker: 'you', text: 'On est bloqués dans un ____.', answer: 'embouteillage', wrong: ['embouteillages', 'bouteille', 'employé'], pt: 'Estamos presos num engarrafamento.' },
          { speaker: 'them', text: 'Alors on chante ! Vous connaissez cette chanson ?', pt: 'Então vamos cantar! Conhece esta música?' },
          { speaker: 'you', text: 'Attention, devant ! Laissez passer le ____ !', answer: 'piéton', wrong: ['piétons', 'pied', 'pierre'], pt: 'Cuidado, na frente! Deixe o pedestre passar!' },
          { speaker: 'them', text: 'Il traverse sans regarder ! Quelle ville !', pt: 'Ele atravessa sem olhar! Que cidade!' },
          { speaker: 'you', text: 'La ____ est folle ici.', answer: 'circulation', wrong: ['circulations', 'citron', 'création'], pt: 'O trânsito é uma loucura aqui.' },
          { speaker: 'them', text: "Folle, mais je l'aime. Voilà la gare !", pt: 'Uma loucura, mas eu amo. Aqui está a estação!' },
          { speaker: 'you', text: 'Merci ! Un bon ____ garde son calme.', answer: 'conducteur', wrong: ['conducteurs', 'couleur', 'conteneur'], pt: 'Obrigado! Um bom motorista mantém a calma.' },
          { speaker: 'them', text: 'Et un bon client paie le double ! Je plaisante !', pt: 'E um bom cliente paga o dobro! Brincadeira!' },
        ],
      },
    }),
    frenchDialogue('casablanca-secretaire', 'La secrétaire', {
      cefr: 'B1',
      summaryPt: 'No escritório: o recado, a pasta e a reunião sem fim',
      topics: ['work', 'communication'],
      dialogue: {
        scene: "Tu attends le directeur d'une entreprise.",
        scenePt: 'Você espera o diretor de uma empresa.',
        partner: { name: 'Salma, secrétaire', icon: '👩🏽‍💻' },
        turns: [
          { speaker: 'them', text: 'Bonjour, monsieur. Vous désirez ?', pt: 'Bom dia, senhor. Pois não?' },
          { speaker: 'you', text: "J'ai rendez-vous avec le ____.", answer: 'directeur', wrong: ['directeurs', 'dieu', 'dimanche'], pt: 'Tenho uma reunião com o diretor.' },
          { speaker: 'them', text: "Il n'est pas libre pour l'instant.", pt: 'Ele não está livre no momento.' },
          { speaker: 'you', text: 'Encore ? Le ____ arrive toujours en retard.', answer: 'directeur', wrong: ['directeurs', 'dieu', 'dimanche'], pt: 'De novo? O diretor sempre chega atrasado.' },
          { speaker: 'them', text: "Je n'ai rien dit, mais je pense comme vous. Un café ?", pt: 'Eu não disse nada, mas penso como o senhor. Um café?' },
          { speaker: 'you', text: 'Oui, merci. Et mon dossier, il est prêt ?', pt: 'Sim, obrigado. E a minha pasta, está pronta?', wrong: ['Oui, merci. Et ma dossier, elle est prête ?', 'Oui, merci. Et mon dossier, il est prête ?', 'Oui, merci. Et mon dossiê, il est pronto ?'] },
          { speaker: 'them', text: 'Presque. Il manque une signature.', pt: 'Quase. Falta uma assinatura.' },
          { speaker: 'you', text: 'Pourquoi les papiers sont si ____ ?', answer: 'compliqués', wrong: ['compliqué', 'compliquée', 'complet'], pt: 'Por que os papéis são tão complicados?' },
          { speaker: 'them', text: "C'est un mystère. Ah, la porte s'ouvre ! Allez-y !", pt: 'É um mistério. Ah, a porta está se abrindo! Pode ir!' },
          { speaker: 'you', text: 'Merci ! Notre secrétaire est très ____.', answer: 'efficace', wrong: ['efficaces', 'effrayant', 'effort'], pt: 'Obrigado! A nossa secretária é muito eficiente.' },
          { speaker: 'them', text: 'Vous parlez de moi ? Dites-le au directeur !', pt: 'Está falando de mim? Diga isso ao diretor!' },
          { speaker: 'you', text: 'Bien sûr. La ____ sait tout.', answer: 'secrétaire', wrong: ['secrétaires', 'secret', 'semaine'], pt: 'Claro. A secretária sabe tudo.' },
          { speaker: 'them', text: 'Surtout où sont ses chocolats.', pt: 'Principalmente onde estão os chocolates dele.' },
        ],
      },
    }),
    frenchDialogue('casablanca-mosquee', "La mosquée au bord de l'eau", {
      cefr: 'B1',
      summaryPt: 'Na mesquita: os sapatos, o teto que se abre e o mármore',
      topics: ['places', 'communication'],
      dialogue: {
        scene: 'Un guide te fait visiter la grande mosquée.',
        scenePt: 'Um guia mostra a você a grande mesquita.',
        partner: { name: 'Idriss, guide de la mosquée', icon: '🕌' },
        turns: [
          { speaker: 'them', text: "Bienvenue. Vous savez ce qu'il faut faire à l'entrée ?", pt: 'Bem-vindo. Sabe o que é preciso fazer na entrada?' },
          { speaker: 'you', text: 'Oui. On enlève ses chaussures à la ____.', answer: 'mosquée', wrong: ['mosquées', 'mosaïque', 'moule'], pt: 'Sei. Tiram-se os sapatos na mesquita.' },
          { speaker: 'them', text: 'Exactement. Le sol est froid ?', pt: 'Exatamente. O chão está frio?' },
          { speaker: 'you', text: 'Un peu. Le sol est en ____ blanc.', answer: 'marbre', wrong: ['marbres', 'marché', 'marque'], pt: 'Um pouco. O chão é de mármore branco.' },
          { speaker: 'them', text: 'Il vient du sud du pays. Levez la tête, maintenant.', pt: 'Ele vem do sul do país. Agora levante a cabeça.' },
          { speaker: 'you', text: "Incroyable ! Le ____ s'ouvre sur le ciel.", answer: 'plafond', wrong: ['plafonds', 'plan', 'plaine'], pt: 'Incrível! O teto se abre para o céu.' },
          { speaker: 'them', text: "En trois minutes. Et la tour, vous l'avez vue ?", pt: 'Em três minutos. E a torre, o senhor viu?' },
          { speaker: 'you', text: 'Le ____ mesure deux cents mètres.', answer: 'minaret', wrong: ['minarets', 'minute', 'milieu'], pt: 'O minarete mede duzentos metros.' },
          { speaker: 'them', text: "C'est l'une des plus hautes du monde.", pt: 'É uma das mais altas do mundo.' },
          { speaker: 'you', text: "Et ces hommes, là-bas ? Les hommes s'____ sur le tapis.", answer: 'agenouillent', wrong: ['agenouille', 'agenouiller', 'agenouillons'], pt: 'E aqueles homens, ali? Os homens se ajoelham no tapete.' },
          { speaker: 'them', text: "Oui, c'est l'heure. Parlons plus bas.", pt: 'É, está na hora. Vamos falar mais baixo.' },
          { speaker: 'you', text: "La ____ dure dix minutes. J'attendrai dehors.", answer: 'prière', wrong: ['prières', 'prince', 'princesse'], pt: 'A oração dura dez minutos. Vou esperar lá fora.' },
          { speaker: 'them', text: 'Merci. Votre respect nous touche.', pt: 'Obrigado. O seu respeito nos toca.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Madame Benjelloun te reçoit au quarantième étage, téléphone à l'oreille.",
      scenePt: 'A senhora Benjelloun recebe você no quadragésimo andar, telefone na orelha.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Non, non et non ! Pardon, asseyez-vous. Le trafic était bon ?', pt: 'Não, não e não! Desculpe, sente-se. O trânsito estava bom?' },
        { speaker: 'you', text: "Terrible ! L'____ fait trois kilomètres.", answer: 'embouteillage', wrong: ['embouteillages', 'employé', 'empereur'], pt: 'Terrível! O engarrafamento tem três quilômetros.' },
        { speaker: 'them', text: 'Comme tous les matins. Vous venez pour mon projet ?', pt: 'Como toda manhã. Veio por causa do meu projeto?' },
        { speaker: 'you', text: "Oui. Une réunion ? De quoi s'____-il ?", answer: 'agit', wrong: ['agir', 'agite', 'va'], pt: 'Vim. Uma reunião? Do que se trata?' },
        { speaker: 'them', text: "D'une tour ! Avec un jardin sur le toit. Regardez !", pt: 'De uma torre! Com um jardim no telhado. Olhe!' },
        { speaker: 'you', text: "L'architecte dessine deux ____. Pourquoi deux ?", answer: 'coupoles', wrong: ['coupole', 'couples', 'couronnes'], pt: 'O arquiteto desenha duas cúpulas. Por que duas?' },
        { speaker: 'them', text: "Parce qu'une seule, c'est triste. Et ici, le hall.", pt: 'Porque uma só é triste. E aqui, a entrada.' },
        { speaker: 'you', text: "C'est beau ! Chaque ____ est faite à la main.", answer: 'mosaïque', wrong: ['mosaïques', 'moustique', 'mosquée'], pt: 'Que bonito! Cada mosaico é feito à mão.' },
        { speaker: 'them', text: 'Naturellement. Ma grand-mère refuse les machines.', pt: 'Naturalmente. A minha avó não aceita máquinas.' },
        { speaker: 'you', text: 'Et ça coûte combien ? Le ____ est déjà dépassé.', answer: 'budget', wrong: ['budgets', 'bûche', 'bus'], pt: 'E quanto custa? O orçamento já estourou.' },
        { speaker: 'them', text: 'Chut ! Ne le dites pas à la banque.', pt: 'Psiu! Não conte ao banco.' },
        { speaker: 'you', text: 'Vous connaissez beaucoup de gens ! Elle ____ en trois langues.', answer: 'négocie', wrong: ['négociez', 'négociions', 'négocient'], pt: 'A senhora conhece muita gente! Ela negocia em três línguas.' },
        { speaker: 'them', text: 'Moi ? Quatre, avec les mains. Ah, encore le téléphone !', pt: 'Eu? Quatro, com as mãos. Ah, o telefone de novo!' },
        { speaker: 'you', text: 'Je suis en réunion, je vous ____.', answer: 'rappelle', wrong: ['appelle', 'rappelez', 'rapporte'], pt: 'Estou em reunião, eu ligo de volta.' },
        { speaker: 'them', text: 'Bien dit ! Mon assistant ne sait pas faire ça. On continue ?', pt: 'Muito bem! O meu assistente não sabe fazer isso. Continuamos?' },
        { speaker: 'you', text: "D'abord le café. Chaque ____ en son temps !", answer: 'chose', wrong: ['choses', 'cause', 'chance'], pt: 'Primeiro o café. Cada coisa a seu tempo!' },
        { speaker: 'them', text: 'Du café ? Avec du sucre, alors.', pt: 'Café? Então com açúcar.' },
      ],
    },
    {
      scene: 'Madame Benjelloun veut te vendre un appartement, et tu discutes le contrat.',
      scenePt: 'A senhora Benjelloun quer vender um apartamento a você, e vocês discutem o contrato.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Vue sur la mer, deux chambres, une affaire !', pt: 'Vista para o mar, dois quartos, uma pechincha!' },
        { speaker: 'you', text: "Lisez bien le ____ avant de signer. C'est ma mère qui le dit.", answer: 'contrat', wrong: ['contrats', 'couteau', 'courant'], pt: 'Leia bem o contrato antes de assinar. É a minha mãe que diz.' },
        { speaker: 'them', text: 'Votre mère est sage. Voilà, page douze.', pt: 'A sua mãe é sábia. Aqui está, página doze.' },
        { speaker: 'you', text: "C'est long. C'est ____ à expliquer.", answer: 'compliqué', wrong: ['compliquée', 'compliqués', 'complet'], pt: 'É comprido. É complicado de explicar.' },
        { speaker: 'them', text: "Mais non ! Vous payez, je construis. C'est simple.", pt: 'Que nada! O senhor paga, eu construo. É simples.' },
        { speaker: 'you', text: 'Et si ça ne va pas ? Qui est ____ ici ?', answer: 'responsable', wrong: ['responsables', 'réponse', 'repos'], pt: 'E se não der certo? Quem é o responsável aqui?' },
        { speaker: 'them', text: 'Moi, de la première pierre à la dernière. Vingt pour cent de plus pour la vue ?', pt: 'Eu, da primeira pedra à última. Vinte por cento a mais pela vista?' },
        { speaker: 'you', text: "Vingt pour cent de plus ? C'est hors de ____ !", answer: 'question', wrong: ['réponse', 'questions', 'quartier'], pt: 'Vinte por cento a mais? Está fora de questão!' },
        { speaker: 'them', text: "J'aime les clients difficiles ! Dix ?", pt: 'Gosto de clientes difíceis! Dez?' },
        { speaker: 'you', text: "Le prix se ____. C'est vous qui l'avez dit.", answer: 'négocie', wrong: ['négocient', 'négocier', 'négocions'], pt: 'O preço é negociável. Foi a senhora que disse.' },
        { speaker: 'them', text: 'Touché ! Et votre banque, elle dit quoi ?', pt: 'Touché! E o seu banco, o que diz?' },
        { speaker: 'you', text: "Euh... C'est risqué, mais le jeu en vaut la ____.", answer: 'chandelle', wrong: ['chaise', 'chance', 'chanson'], pt: 'Ãh... É arriscado, mas vale o risco.' },
        { speaker: 'them', text: 'Vous parlez comme un architecte. Cinq, et je vous offre le thé.', pt: 'O senhor fala como um arquiteto. Cinco, e o chá é por minha conta.' },
        { speaker: 'you', text: "J'hésite. Il a perdu toutes ses ____. Mon oncle, je veux dire.", answer: 'économies', wrong: ['économie', 'écoles', 'écrivains'], pt: 'Estou em dúvida. Ele perdeu todas as suas economias. O meu tio, quer dizer.' },
        { speaker: 'them', text: 'Pauvre oncle ! Zéro, alors. Prix de famille.', pt: 'Coitado do tio! Então, zero. Preço de família.' },
        { speaker: 'you', text: 'Trois mille dirhams ? ____ conclu !', answer: 'Marché', wrong: ['Marche', 'Marchand', 'Marcher'], pt: 'Três mil dirhams? Negócio fechado!' },
        { speaker: 'them', text: "Trois mille ? C'est le prix de la porte ! Vous me faites rire.", pt: 'Três mil? Isso é o preço da porta! O senhor me faz rir.' },
      ],
    },
    {
      scene: 'Dernier rendez-vous avec Madame Benjelloun, sur le chantier au bord de la mer.',
      scenePt: 'Último encontro com a senhora Benjelloun, na obra à beira-mar.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Mettez ce casque. Vous n'êtes plus un touriste.", pt: 'Ponha este capacete. O senhor não é mais turista.' },
        { speaker: 'you', text: 'Merci. Et votre projet, ça ____ ?', answer: 'avance', wrong: ['avancer', 'avant', 'avancé'], pt: 'Obrigado. E o seu projeto, está andando?' },
        { speaker: 'them', text: 'Regardez : dix étages en trois mois !', pt: 'Olhe: dez andares em três meses!' },
        { speaker: 'you', text: 'Vous êtes ____ gentille. Vous me montrez tout !', answer: 'extrêmement', wrong: ['jadis', 'récemment', 'rapidement'], pt: 'A senhora é extremamente gentil. A senhora me mostra tudo!' },
        { speaker: 'them', text: "Je suis fière, c'est tout. Et ce chant, vous l'entendez ?", pt: 'Estou orgulhosa, só isso. E este canto, está ouvindo?' },
        { speaker: 'you', text: 'Oui. Un chant monte du ____.', answer: 'minaret', wrong: ['minarets', 'minute', 'milieu'], pt: 'Estou. Um canto sobe do minarete.' },
        { speaker: 'them', text: 'On arrête les machines, par respect. Asseyons-nous.', pt: 'A gente para as máquinas, por respeito. Vamos nos sentar.' },
        { speaker: 'you', text: 'Et vous, petite, vous vouliez faire quoi ?', pt: 'E a senhora, quando pequena, o que queria fazer?', wrong: ['Et vous, petite, vous voulez fait quoi ?', 'Et vous, petite, vous voulait faire quoi ?', 'Et vous, pequena, vous vouliez faire quoi ?'] },
        { speaker: 'them', text: 'Dessiner des gratte-ciel. On riait de moi.', pt: 'Desenhar arranha-céus. Riam de mim.' },
        { speaker: 'you', text: "Et regardez ! L'____ adore les tours.", answer: 'architecte', wrong: ['architectes', 'archipel', 'article'], pt: 'E olhe só! O arquiteto adora torres.' },
        { speaker: 'them', text: 'Surtout celle-ci. Et vous, votre voyage continue ?', pt: 'Principalmente esta. E a sua viagem, continua?' },
        { speaker: 'you', text: "Oui, vers Fez. L'____ est à trente minutes.", answer: 'aéroport', wrong: ['aéroports', 'effort', 'argent'], pt: 'Continua, para Fez. O aeroporto fica a trinta minutos.' },
        { speaker: 'them', text: 'Une heure, avec cette circulation ! Partez tôt.', pt: 'Uma hora, com este trânsito! Saia cedo.' },
        { speaker: 'you', text: 'Je ____ que je suis en retard.', answer: 'réalise', wrong: ['réaliser', 'réalisons', 'réalisez'], pt: 'Percebo que estou atrasado.' },
        { speaker: 'them', text: "Je vous l'avais dit ! Quelqu'un vous conduit ?", pt: 'Eu avisei! Alguém leva o senhor?' },
        { speaker: 'you', text: 'Appelle un petit ____ rouge. Comme vous dites toujours.', answer: 'taxi', wrong: ['taxis', 'table', 'tasse'], pt: 'Chame um táxi pequeno vermelho. Como a senhora sempre diz.' },
        { speaker: 'them', text: 'Voilà qui est fait. Un dernier conseil : rêvez grand !', pt: 'Está feito. Um último conselho: sonhe grande!' },
        { speaker: 'you', text: 'Comme vous. Elle a ____ son rêve. Je parle de vous !', answer: 'réalisé', wrong: ['réalisons', 'réalisez', 'réalisions'], pt: 'Como a senhora. Ela realizou o seu sonho. Estou falando da senhora!' },
        { speaker: 'them', text: 'Alors revenez pour la tour. Il y aura une fête.', pt: 'Então volte para a torre. Vai ter festa.' },
      ],
    },
  ],
}
