import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 40: Yamoussoukro. The enormous basilica in the savanna: sacred words, grandeur and a bell
// ringer full of confessions.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:16'].boss

export const phase40: Phase = {
  id: 'fr:b1:16',
  number: 40,
  cefr: 'B1',
  city: 'Yamoussoukro',
  region: 'Costa do Marfim',
  arrival: 'Avenidas de oito faixas, e nenhum carro. No fim delas, no meio das palmeiras, uma cúpula do tamanho de um delírio.',
  senses: [
    s('bénir', 'verb', {
      definition: 'demander à Dieu de protéger',
      definitionPt: 'pedir a Deus que proteja',
      translationPt: 'abençoar', english: 'to bless', topics: ['actions'],
      examples: [
        x('Le prêtre ____ les voitures aussi.', 'bénit', 'O padre abençoa os carros também.'),
        x('Il a ____ notre vieux bus.', 'béni', 'Ele abençoou o nosso velho micro-ônibus.', 'pc'),
        x('Que Dieu te ____ !', 'bénisse', 'Que Deus abençoe você!', 's'),
      ],
      explanation: {
        lead: 'Dois particípios: **béni** (abençoado) e **bénit** (bento, para água e pão).',
        blocks: [
          block('Água benta', 'Com "-te".', [
            ["de l'eau **bénite**", 'água benta'],
          ]),
        ],
      },
    }),
    s('sacrer', 'verb', {
      definition: 'rendre roi ou empereur dans une grande fête',
      definitionPt: 'tornar rei ou imperador numa grande festa',
      translationPt: 'coroar, sagrar', english: 'to crown', topics: ['actions'],
      synonyms: { couronner: 'coroar' },
      examples: [
        x('On ____ les rois à Reims.', 'sacrait', 'Os reis eram sagrados em Reims.', 'im'),
        x('Il a été ____ champion hier.', 'sacré', 'Ele foi sagrado campeão ontem.', 'pc'),
        x("Le pape va ____ l'empereur.", 'sacrer', 'O papa vai sagrar o imperador.', 'inf'),
      ],
      explanation: {
        lead: 'No esporte, o jornal adora: **sacré champion**.',
        blocks: [
          block('No esporte', 'Depois da final.', [
            ['**sacré** meilleur joueur', 'eleito melhor jogador'],
          ]),
        ],
      },
    }),
    s('bâtir', 'verb', {
      definition: 'construire une maison ou un mur',
      definitionPt: 'construir uma casa ou um muro',
      translationPt: 'edificar, erguer', english: 'to build', topics: ['actions'],
      antonym: ['détruire', 'destruir'],
      examples: [
        x('On a ____ cette église en trois ans.', 'bâti', 'Ergueram esta igreja em três anos.', 'pc'),
        x('Il ____ sa maison tout seul.', 'bâtit', 'Ele constrói a casa sozinho.'),
        x("Rome n'a pas été ____ en un jour.", 'bâtie', 'Roma não foi feita em um dia.', 'pc'),
      ],
      explanation: {
        lead: 'Como **finir**. O "â" esconde um "s": pense em "bastião".',
        blocks: [
          block('O nome', 'O prédio.', [
            ['un **bâtiment**', 'um prédio'],
          ]),
        ],
      },
    }),
    s('financer', 'verb', {
      definition: 'payer pour un projet',
      definitionPt: 'pagar por um projeto',
      translationPt: 'financiar', english: 'to finance', topics: ['money', 'actions'],
      examples: [
        x('Qui a ____ tout cela ?', 'financé', 'Quem financiou tudo isso?', 'pc'),
        x("La ville ____ l'école.", 'finance', 'A cidade financia a escola.'),
        x("Il cherche quelqu'un pour ____ son film.", 'financer', 'Ele procura alguém para financiar o filme.', 'inf'),
      ],
      explanation: {
        lead: '**Nous finançons**: cedilha antes do "o".',
        blocks: [
          block('Dinheiro público', 'O nome.', [
            ['le **financement**', 'o financiamento'],
          ]),
        ],
      },
    }),
    s('confesser', 'verb', {
      definition: "dire une faute qu'on a faite",
      definitionPt: 'dizer uma falta que se cometeu',
      translationPt: 'confessar', english: 'to confess', topics: ['actions', 'communication'],
      synonyms: { avouer: 'admitir' },
      examples: [
        x('Il ____ tout à ses cloches.', 'confesse', 'Ele confessa tudo aos seus sinos.'),
        x('Elle a ____ son mensonge.', 'confessé', 'Ela confessou a mentira.', 'pc'),
        x('Je dois te ____ une chose.', 'confesser', 'Preciso confessar uma coisa a você.', 'inf'),
      ],
      explanation: {
        lead: 'Na igreja, **se confesser**. Na polícia e entre amigos, **avouer**.',
        blocks: [
          block('Igreja ou delegacia', 'Dois verbos.', [
            ['il a **avoué**', 'ele confessou (o crime)'],
          ]),
        ],
      },
    }),
    s('chuchoter', 'verb', {
      definition: "parler très bas, à l'oreille",
      definitionPt: 'falar muito baixo, ao ouvido',
      translationPt: 'cochichar, sussurrar', english: 'to whisper', topics: ['actions', 'communication'],
      antonym: ['crier', 'gritar'],
      examples: [
        x('Pourquoi tu ____ ?', 'chuchotes', 'Por que você está cochichando?'),
        x('On a ____ sous le grand dôme.', 'chuchoté', 'A gente cochichou debaixo da grande cúpula.', 'pc'),
        x('Ici, il faut ____.', 'chuchoter', 'Aqui, é preciso sussurrar.', 'inf'),
      ],
      explanation: {
        lead: 'O som imita o cochicho: "chü-chô-tê".',
        blocks: [
          block('Psiu', 'O irmão curto.', [
            ['**chut** !', 'psiu!'],
          ]),
        ],
      },
    }),
    s('vouer', 'verb', {
      definition: 'donner tout son temps ou son amour à quelque chose',
      definitionPt: 'dar todo o seu tempo ou amor a algo',
      translationPt: 'dedicar, consagrar', english: 'to devote', topics: ['actions', 'feelings'],
      examples: [
        x('Il a ____ sa vie aux cloches.', 'voué', 'Ele dedicou a vida aos sinos.', 'pc'),
        x('Elle ____ une passion au jazz.', 'voue', 'Ela tem paixão por jazz.'),
        x("Ce projet est ____ à l'échec.", 'voué', 'Este projeto está fadado ao fracasso.'),
      ],
      explanation: {
        lead: '**Voué à l\'échec**: "fadado ao fracasso". De **vœu**, "voto".',
        blocks: [
          block('Voto e desejo', 'O nome da família.', [
            ['mes meilleurs **vœux**', 'os meus melhores votos'],
          ]),
        ],
      },
    }),
    s('basilique', 'noun', {
      definition: 'très grande église importante',
      definitionPt: 'igreja muito grande e importante',
      translationPt: 'basílica', english: 'basilica', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ est plus haute que Saint-Pierre.', 'basilique', 'A basílica é mais alta que a de São Pedro.'),
        x('On voit la ____ de très loin.', 'basilique', 'Vê-se a basílica de muito longe.'),
        x('Les ____ sont fraîches à midi.', 'basiliques', 'As basílicas são frescas ao meio-dia.'),
      ],
      explanation: {
        lead: '**Basilique** é a igreja; **basilic**, sem "-ue", é o manjericão!',
        blocks: [
          block('Igreja ou pesto', 'Soam iguais.', [
            ['une **basilique**', 'uma basílica'],
            ['du **basilic**', 'manjericão'],
          ]),
        ],
      },
    }),
    s('dôme', 'noun', {
      definition: "toit rond d'un grand bâtiment",
      definitionPt: 'teto redondo de um grande prédio',
      translationPt: 'cúpula, domo', english: 'dome', gender: 'm', topics: ['places'],
      examples: [
        x('Le ____ brille au-dessus des palmiers.', 'dôme', 'A cúpula brilha acima das palmeiras.'),
        x('Sous le ____, chaque mot résonne.', 'dôme', 'Debaixo da cúpula, cada palavra ecoa.'),
        x('Un oiseau vole dans le ____.', 'dôme', 'Um pássaro voa na cúpula.'),
      ],
      explanation: {
        lead: 'Por dentro, chama-se **la coupole**. Por fora, **le dôme**.',
        blocks: [
          block('Dentro e fora', 'Dois nomes.', [
            ['la **coupole**', 'a cúpula (por dentro)'],
          ]),
        ],
      },
    }),
    s('vitrail', 'noun', {
      definition: "fenêtre d'église faite de verres colorés",
      definitionPt: 'janela de igreja feita de vidros coloridos',
      translationPt: 'vitral', english: 'stained glass', gender: 'm', topics: ['places', 'hobbies'],
      examples: [
        x('Le ____ peint le sol en bleu.', 'vitrail', 'O vitral pinta o chão de azul.'),
        x("Un ____ montre l'architecte lui-même.", 'vitrail', 'Um vitral mostra o próprio arquiteto.'),
        x('Les ____ viennent de France.', 'vitraux', 'Os vitrais vêm da França.'),
      ],
      explanation: {
        lead: 'Plural **vitraux**: do grupo **travail**, **travaux**.',
        blocks: [
          block('-ail que vira -aux', 'Turma pequena.', [
            ['un trav**ail**, des trav**aux**', 'um trabalho, trabalhos'],
          ]),
        ],
      },
    }),
    s('colonne', 'noun', {
      definition: 'long pilier rond qui porte un toit',
      definitionPt: 'pilar redondo e comprido que segura um teto',
      translationPt: 'coluna', english: 'column', gender: 'f', topics: ['places'],
      examples: [
        x('Il y a un ascenseur dans une ____ !', 'colonne', 'Tem um elevador dentro de uma coluna!'),
        x('Trois cents ____ entourent la place.', 'colonnes', 'Trezentas colunas cercam a praça.'),
        x('Elle se cache derrière la ____.', 'colonne', 'Ela se esconde atrás da coluna.'),
      ],
      explanation: {
        lead: 'O "nn" soa um só. Coluna do corpo: **la colonne vertébrale**.',
        blocks: [
          block('Dor nas costas', 'Fala curta.', [
            ["j'ai mal au **dos**", 'estou com dor nas costas'],
          ]),
        ],
      },
    }),
    s('autel', 'noun', {
      definition: "table sacrée d'une église",
      definitionPt: 'mesa sagrada de uma igreja',
      translationPt: 'altar', english: 'altar', gender: 'm', topics: ['places'],
      examples: [
        x("L'____ est tout simple.", 'autel', 'O altar é bem simples.'),
        x("On a mis des fleurs sur l'____.", 'autel', 'Puseram flores no altar.', 'pc'),
        x("Les mariés avancent vers l'____.", 'autel', 'Os noivos avançam para o altar.'),
      ],
      explanation: {
        lead: '**Autel** (altar) e **hôtel** (hotel) soam iguais: "o-tél".',
        blocks: [
          block('Casar ou dormir', 'Só a escrita separa.', [
            ["devant l'**autel**", 'diante do altar'],
            ["devant l'**hôtel**", 'diante do hotel'],
          ]),
        ],
      },
    }),
    s('cierge', 'noun', {
      definition: "longue bougie d'église",
      definitionPt: 'vela comprida de igreja',
      translationPt: 'círio, vela', english: 'candle', gender: 'm', topics: ['places'],
      examples: [
        x('Elle allume un ____ pour sa mère.', 'cierge', 'Ela acende uma vela pela mãe.'),
        x('Le ____ est presque fini.', 'cierge', 'A vela está quase no fim.'),
        x('Cent ____ éclairent la chapelle.', 'cierges', 'Cem velas iluminam a capela.'),
      ],
      explanation: {
        lead: 'Em casa, no bolo e na falta de luz, é **une bougie**.',
        blocks: [
          block('Duas velas', 'Igreja ou aniversário.', [
            ['souffler les **bougies**', 'soprar as velinhas'],
          ]),
        ],
      },
    }),
    s('croix', 'noun', {
      definition: 'signe fait de deux lignes qui se coupent',
      definitionPt: 'sinal feito de duas linhas que se cortam',
      translationPt: 'cruz', english: 'cross', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Une ____ dorée domine la ville.', 'croix', 'Uma cruz dourada domina a cidade.'),
        x('Mets une ____ dans la bonne case.', 'croix', 'Ponha um X no quadrinho certo.', 'i'),
        x('Les ____ du cimetière sont blanches.', 'croix', 'As cruzes do cemitério são brancas.'),
      ],
      explanation: {
        lead: '**Croix** soa "cruá": o "x" é mudo e fica no plural.',
        blocks: [
          block('Pode desistir', 'Expressão falada.', [
            ['tu peux faire une **croix** dessus', 'pode tirar o cavalo da chuva'],
          ]),
        ],
      },
    }),
    s('prêtre', 'noun', {
      definition: 'homme qui dit la messe',
      definitionPt: 'homem que celebra a missa',
      translationPt: 'padre', english: 'priest', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ a une voix douce.', 'prêtre', 'O padre tem uma voz suave.'),
        x('Un ____ cherche ses lunettes.', 'prêtre', 'Um padre procura os óculos.'),
        x('Deux ____ jouent au foot dehors.', 'prêtres', 'Dois padres jogam futebol lá fora.'),
      ],
      explanation: {
        lead: 'O "^" guarda um "s": pense em "presbítero". Para falar com ele: **mon père**.',
        blocks: [
          block('Ao falar com ele', 'Como "padre" vem de pai.', [
            ['bonjour, mon **père**', 'bom dia, padre'],
          ]),
        ],
      },
    }),
    s('évêque', 'noun', {
      definition: "chef des prêtres d'une région",
      definitionPt: 'chefe dos padres de uma região',
      translationPt: 'bispo', english: 'bishop', gender: 'm', topics: ['people'],
      examples: [
        x("L'____ arrive dimanche.", 'évêque', 'O bispo chega domingo.'),
        x('Un ____ a pris la photo avec nous.', 'évêque', 'Um bispo tirou a foto com a gente.', 'pc'),
        x('Trois ____ mangent des glaces.', 'évêques', 'Três bispos tomam sorvete.'),
      ],
      explanation: {
        lead: 'No xadrez, o bispo é "o louco": **le fou**.',
        blocks: [
          block('No xadrez', 'Nada de bispo.', [
            ['le **fou**', 'o bispo (do xadrez)'],
          ]),
        ],
      },
    }),
    s('pape', 'noun', {
      definition: "chef de l'Église catholique",
      definitionPt: 'chefe da Igreja Católica',
      translationPt: 'papa', english: 'pope', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ est venu ici en 1990.', 'pape', 'O papa veio aqui em 1990.', 'pc'),
        x('La maison du ____ est toujours vide.', 'pape', 'A casa do papa está sempre vazia.'),
        x('Des ____ ont vécu en France.', 'papes', 'Papas viveram na França.', 'pc'),
      ],
      explanation: {
        lead: 'Um "p" a menos que **papa**, o papai.',
        blocks: [
          block('Papa ou papai', 'Cuidado na escrita.', [
            ['le **pape**', 'o papa'],
            ['mon **papa**', 'o meu papai'],
          ]),
        ],
      },
    }),
    s('messe', 'noun', {
      definition: "grande prière du dimanche à l'église",
      definitionPt: 'grande oração de domingo na igreja',
      translationPt: 'missa', english: 'mass', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ commence à neuf heures.', 'messe', 'A missa começa às nove.'),
        x('On chante beaucoup pendant la ____.', 'messe', 'Canta-se muito durante a missa.'),
        x('Après les ____, on danse sur la place.', 'messes', 'Depois das missas, dança-se na praça.'),
      ],
      explanation: {
        lead: 'Cochichar perto dos outros é "fazer missas baixas".',
        blocks: [
          block('Cochichos', 'Olhar feio incluído.', [
            ['arrêtez vos **messes** basses !', 'parem de cochichar!'],
          ]),
        ],
      },
    }),
    s('ange', 'noun', {
      definition: 'être du ciel, avec des ailes',
      definitionPt: 'ser do céu, com asas',
      translationPt: 'anjo', english: 'angel', gender: 'm', topics: ['people'],
      examples: [
        x('Un ____ de pierre garde la porte.', 'ange', 'Um anjo de pedra guarda a porta.'),
        x('Il dort comme un ____.', 'ange', 'Ele dorme como um anjo.'),
        x("Les ____ du plafond ont l'air fatigués.", 'anges', 'Os anjos do teto parecem cansados.'),
      ],
      explanation: {
        lead: 'Silêncio de repente na conversa? **Un ange passe.**',
        blocks: [
          block('Silêncio estranho', '"Passa um anjo".', [
            ['un **ange** passe...', 'que silêncio...'],
          ]),
        ],
      },
    }),
    s('saint', 'noun', {
      definition: "personne très bonne, reconnue par l'Église",
      definitionPt: 'pessoa muito boa, reconhecida pela Igreja',
      translationPt: 'santo', english: 'saint', gender: 'm', topics: ['people'],
      examples: [
        x('Ma grand-mère a un ____ pour chaque problème.', 'saint', 'A minha avó tem um santo para cada problema.'),
        x("Ce n'est pas un ____, mais il est gentil.", 'saint', 'Ele não é santo, mas é bonzinho.'),
        x('Les ____ du vitrail regardent en bas.', 'saints', 'Os santos do vitral olham para baixo.'),
      ],
      explanation: {
        lead: '**Saint**, **sain** (saudável) e **sein** (seio) soam iguais.',
        blocks: [
          block('Nos nomes de cidade', 'Com hífen.', [
            ['**Saint**-Louis, **Saint**-Malo', 'São Luís, Saint-Malo'],
          ]),
        ],
      },
    }),
    s('péché', 'noun', {
      definition: 'faute contre la loi de Dieu',
      definitionPt: 'falta contra a lei de Deus',
      translationPt: 'pecado', english: 'sin', gender: 'm', topics: ['feelings'],
      examples: [
        x('La gourmandise est un joli ____.', 'péché', 'A gula é um belo pecado.'),
        x("Il m'a raconté tous ses ____.", 'péchés', 'Ele me contou todos os seus pecados.', 'pc'),
        x('Ce gâteau est un ____ !', 'péché', 'Este bolo é um pecado!'),
      ],
      n: 2, // Same id as pêche without the accents.
      explanation: {
        lead: 'Um acento muda tudo: **péché** (pecado), **pêche** (pesca, pêssego).',
        blocks: [
          block('Pecado ou pêssego', 'Olho nos acentos.', [
            ['un **péché** mignon', 'um pontinho fraco'],
            ['une **pêche** mûre', 'um pêssego maduro'],
          ]),
        ],
      },
    }),
    s('âme', 'noun', {
      definition: "partie de nous qu'on ne voit pas, selon les religions",
      definitionPt: 'parte de nós que não se vê, segundo as religiões',
      translationPt: 'alma', english: 'soul', gender: 'f', topics: ['feelings'],
      examples: [
        x("Cette musique touche l'____.", 'âme', 'Esta música toca a alma.'),
        x("Il n'y a pas une ____ dans la rue.", 'âme', 'Não tem uma alma na rua.'),
        x("Elle a trouvé l'____ sœur.", 'âme', 'Ela encontrou a alma gêmea.', 'pc'),
      ],
      explanation: {
        lead: 'O "â" guarda o que sumiu do latim "anima".',
        blocks: [
          block('Alma gêmea', '"Alma irmã".', [
            ["l'**âme** sœur", 'a alma gêmea'],
          ]),
        ],
      },
    }),
    s('cloche', 'noun', {
      definition: "objet de métal qui sonne en haut de l'église",
      definitionPt: 'objeto de metal que toca no alto da igreja',
      translationPt: 'sino', english: 'bell', gender: 'f', topics: ['places', 'music'],
      examples: [
        x("La grande ____ s'appelle Marie-Louise.", 'cloche', 'O sino grande se chama Marie-Louise.'),
        x('Les ____ sonnent toutes les heures.', 'cloches', 'Os sinos tocam a cada hora.'),
        x('Il parle à ses ____.', 'cloches', 'Ele fala com os seus sinos.'),
      ],
      explanation: {
        lead: 'Na Páscoa francesa, quem traz os ovos são **les cloches**, não o coelho.',
        blocks: [
          block('Páscoa', 'Voltando de Roma.', [
            ['les **cloches** de Pâques', 'os sinos da Páscoa'],
          ]),
        ],
      },
    }),
    s('chœur', 'noun', {
      definition: 'groupe de personnes qui chantent ensemble',
      definitionPt: 'grupo de pessoas que cantam juntas',
      translationPt: 'coro, coral', english: 'choir', gender: 'm', topics: ['music'],
      examples: [
        x('Le ____ fait trembler les vitraux.', 'chœur', 'O coral faz os vitrais tremerem.'),
        x('Ma tante chante dans un ____.', 'chœur', 'A minha tia canta num coral.'),
        x('Deux ____ se répondent.', 'chœurs', 'Dois coros se respondem.'),
      ],
      explanation: {
        lead: '**Chœur** (coro) e **cœur** (coração) soam iguais.',
        blocks: [
          block('Em coro ou de cor', 'Duas expressões gêmeas.', [
            ['chanter en **chœur**', 'cantar em coro'],
            ['apprendre par **cœur**', 'aprender de cor'],
          ]),
        ],
      },
    }),
    s('hymne', 'noun', {
      definition: 'chant officiel ou religieux',
      definitionPt: 'canto oficial ou religioso',
      translationPt: 'hino', english: 'anthem', gender: 'm', topics: ['music'],
      examples: [
        x("On se lève pour l'____.", 'hymne', 'A gente se levanta para o hino.'),
        x('Cet ____ parle de paix.', 'hymne', 'Este hino fala de paz.'),
        x('Les ____ sont toujours trop hauts pour moi.', 'hymnes', 'Os hinos são sempre altos demais para mim.'),
      ],
      explanation: {
        lead: 'O da França é **La Marseillaise**. O "h" é mudo.',
        blocks: [
          block('O mais famoso', 'Nasceu em Estrasburgo.', [
            ['**La Marseillaise**', 'o hino da França'],
          ]),
        ],
      },
    }),
    s('orgue', 'noun', {
      definition: 'très grand instrument à tuyaux, dans les églises',
      definitionPt: 'instrumento muito grande de tubos, nas igrejas',
      translationPt: 'órgão (instrumento)', english: 'organ', gender: 'm', topics: ['music'],
      examples: [
        x("L'____ a deux mille tuyaux.", 'orgue', 'O órgão tem dois mil tubos.'),
        x("Un enfant s'endort au son de l'____.", 'orgue', 'Uma criança adormece ao som do órgão.'),
        x("Il répare l'____ avec du ruban.", 'orgue', 'Ele conserta o órgão com fita adesiva.'),
      ],
      explanation: {
        lead: 'O do corpo é outra palavra: **un organe**.',
        blocks: [
          block('Dois órgãos', 'Música ou medicina.', [
            ['un **orgue**', 'um órgão (de tubos)'],
            ['un **organe**', 'um órgão (do corpo)'],
          ]),
        ],
      },
    }),
    s('banc', 'noun', {
      definition: 'siège long pour plusieurs personnes',
      definitionPt: 'assento comprido para várias pessoas',
      translationPt: 'banco (assento)', english: 'bench', gender: 'm', topics: ['home'],
      examples: [
        x('Il reste une place sur ce ____.', 'banc', 'Resta um lugar neste banco.'),
        x("Les ____ ont l'air conditionné !", 'bancs', 'Os bancos têm ar-condicionado!'),
        x("Assieds-toi sur le ____, à l'ombre.", 'banc', 'Sente-se no banco, à sombra.', 'i'),
      ],
      explanation: {
        lead: '**Un banc** é para sentar; **une banque**, para guardar dinheiro.',
        blocks: [
          block('Dois bancos', 'Praça ou dinheiro.', [
            ['un **banc** public', 'um banco de praça'],
            ['une **banque**', 'um banco (de dinheiro)'],
          ]),
        ],
      },
    }),
    s('dépense', 'noun', {
      definition: "argent qu'on utilise pour acheter",
      definitionPt: 'dinheiro que se usa para comprar',
      translationPt: 'gasto, despesa', english: 'expense', gender: 'f', topics: ['money'],
      antonym: ['économie', 'economia'],
      examples: [
        x('Quelle ____ !', 'dépense', 'Que gasto!'),
        x('Je note mes ____ dans un cahier.', 'dépenses', 'Anoto os meus gastos num caderno.'),
        x("Cette ____ n'était pas nécessaire.", 'dépense', 'Este gasto não era necessário.', 'im'),
      ],
      explanation: {
        lead: 'O verbo é **dépenser**. Despensa da cozinha é **le garde-manger**.',
        blocks: [
          block('Falso amigo', 'A despensa.', [
            ['le **garde-manger**', 'a despensa'],
          ]),
        ],
      },
    }),
    s('orgueil', 'noun', {
      definition: 'opinion trop haute de soi-même',
      definitionPt: 'opinião alta demais de si mesmo',
      translationPt: 'orgulho', english: 'pride', gender: 'm', topics: ['feelings'],
      synonyms: { fierté: 'orgulho' }, antonym: ['modestie', 'modéstia'],
      examples: [
        x("Son ____ l'empêche de dire pardon.", 'orgueil', 'O orgulho o impede de pedir desculpas.'),
        x("C'est un monument à l'____, dit-on.", 'orgueil', 'É um monumento ao orgulho, dizem.'),
        x('Il a ravalé son ____.', 'orgueil', 'Ele engoliu o orgulho.', 'pc'),
      ],
      explanation: {
        lead: 'Orgulho ruim: **orgueil**. Orgulho bom: **fierté**.',
        blocks: [
          block('Dois orgulhos', 'Do filho ou de si mesmo.', [
            ['je suis **fier** de toi', 'tenho orgulho de você'],
          ]),
        ],
      },
    }),
    s('critique', 'noun', {
      definition: 'opinion qui dit ce qui ne va pas',
      definitionPt: 'opinião que diz o que não vai bem',
      translationPt: 'crítica', english: 'criticism', gender: 'f', topics: ['communication'],
      antonym: ['compliment', 'elogio'],
      examples: [
        x('Les ____ ont été dures.', 'critiques', 'As críticas foram duras.', 'pc'),
        x("J'accepte la ____, surtout avec du café.", 'critique', 'Aceito a crítica, sobretudo com café.'),
        x('Une bonne ____ aide à avancer.', 'critique', 'Uma boa crítica ajuda a avançar.'),
      ],
      explanation: {
        lead: '**La critique** é a crítica; **un critique**, a pessoa que critica.',
        blocks: [
          block('Pessoa ou texto', 'O artigo decide.', [
            ['**un** critique de cinéma', 'um crítico de cinema'],
          ]),
        ],
      },
    }),
    s('démesure', 'noun', {
      definition: "fait d'être beaucoup trop grand",
      definitionPt: 'fato de ser grande demais',
      translationPt: 'desmedida, exagero', english: 'excess', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Bienvenue au pays de la ____.', 'démesure', 'Bem-vindo à terra do exagero.'),
        x('Quelle ____, cette avenue vide !', 'démesure', 'Que exagero, esta avenida vazia!'),
        x('La ____ coûte cher.', 'démesure', 'O exagero custa caro.'),
      ],
      explanation: {
        lead: '**Dé-** + **mesure**: o que perdeu a medida.',
        blocks: [
          block('Na medida', 'O contrário útil.', [
            ['sur **mesure**', 'sob medida'],
          ]),
        ],
      },
    }),
    s('milliard', 'noun', {
      definition: 'mille millions',
      definitionPt: 'mil milhões',
      translationPt: 'bilhão', english: 'billion', gender: 'm', topics: ['descriptions', 'money'],
      examples: [
        x('On parle de cent ____ de francs.', 'milliards', 'Fala-se em cem bilhões de francos.'),
        x('Un ____ de fois merci !', 'milliard', 'Um bilhão de vezes obrigado!'),
        x("Huit ____ d'humains sur Terre.", 'milliards', 'Oito bilhões de humanos na Terra.'),
      ],
      explanation: {
        lead: 'Bilhão é **milliard**. **Un billion**, em francês, é um trilhão!',
        blocks: [
          block('A armadilha', 'Zeros a mais.', [
            ['un **milliard**', 'um bilhão'],
            ['un **billion**', 'um trilhão'],
          ]),
        ],
      },
    }),
    s('capitale', 'noun', {
      definition: 'ville où se trouve le gouvernement',
      definitionPt: 'cidade onde fica o governo',
      translationPt: 'capital', english: 'capital city', gender: 'f', topics: ['places'],
      examples: [
        x('Yamoussoukro est la ____, pas Abidjan !', 'capitale', 'Yamoussoukro é a capital, não Abidjan!'),
        x("La ____ dort l'après-midi.", 'capitale', 'A capital dorme à tarde.'),
        x("Je connais les ____ d'Afrique.", 'capitales', 'Conheço as capitais da África.'),
      ],
      explanation: {
        lead: '**La capitale** é cidade ou letra maiúscula; **le capital**, dinheiro.',
        blocks: [
          block('Dinheiro ou cidade', 'O gênero decide, como em português.', [
            ['**le** capital', 'o capital'],
            ['**la** capitale', 'a capital'],
          ]),
        ],
      },
    }),
    s('sacré', 'adjective', {
      definition: "qui a un lien avec Dieu ou qu'on doit respecter",
      definitionPt: 'que tem ligação com Deus ou que se deve respeitar',
      translationPt: 'sagrado', english: 'sacred', topics: ['descriptions'],
      examples: [
        x("C'est un lieu ____.", 'sacré', 'É um lugar sagrado.'),
        x('La sieste est ____ ici.', 'sacrée', 'A sesta é sagrada aqui.'),
        x("Ce ____ Anicet m'a encore fait rire !", 'sacré', 'Esse danado do Anicet me fez rir de novo!', 'pc'),
      ],
      explanation: {
        lead: 'Antes do nome, muda de sentido: "danado", "e tanto".',
        blocks: [
          block('Antes ou depois', 'Troca o sentido.', [
            ['un lieu **sacré**', 'um lugar sagrado'],
            ['une **sacrée** surprise', 'uma baita surpresa'],
          ]),
        ],
      },
    }),
    s('divin', 'adjective', {
      definition: 'de Dieu ; aussi, délicieux',
      definitionPt: 'de Deus; também, delicioso',
      translationPt: 'divino', english: 'divine', topics: ['descriptions'],
      examples: [
        x('Cette sauce est ____ !', 'divine', 'Este molho é divino!'),
        x('Il croit à la justice ____.', 'divine', 'Ele acredita na justiça divina.'),
        x("C'est un vin ____.", 'divin', 'É um vinho divino.'),
      ],
      explanation: {
        lead: 'Masculino nasal, "divã"; no feminino o "n" soa: **divine**, "divin".',
        blocks: [
          block('O nariz e o "n"', 'Compare.', [
            ['div**in**', 'divino', 'divɛ̃'],
            ['div**ine**', 'divina', 'divin'],
          ]),
        ],
      },
    }),
    s('démesuré', 'adjective', {
      definition: 'beaucoup trop grand',
      definitionPt: 'grande demais',
      translationPt: 'descomunal, exagerado', english: 'oversized', topics: ['descriptions'],
      synonyms: { énorme: 'enorme' },
      examples: [
        x('Le projet était ____.', 'démesuré', 'O projeto era descomunal.', 'im'),
        x('Elle a une ambition ____.', 'démesurée', 'Ela tem uma ambição descomunal.'),
        x('Ces portes ____ pèsent une tonne.', 'démesurées', 'Estas portas descomunais pesam uma tonelada.'),
      ],
      explanation: {
        lead: 'Da mesma família de **mesurer**, "medir".',
        blocks: [
          block('Quanto você mede?', 'A altura.', [
            ['tu **mesures** combien ?', 'quanto você mede?'],
          ]),
        ],
      },
    }),
    s('céleste', 'adjective', {
      definition: 'du ciel',
      definitionPt: 'do céu',
      translationPt: 'celeste, celestial', english: 'heavenly', topics: ['descriptions', 'nature'],
      examples: [
        x("Une musique ____ sort de l'orgue.", 'céleste', 'Uma música celestial sai do órgão.'),
        x('Le dôme montre la voûte ____.', 'céleste', 'A cúpula mostra a abóbada celeste.'),
        x('Des voix ____ répètent à côté.', 'célestes', 'Vozes celestiais ensaiam ao lado.'),
      ],
      explanation: {
        lead: 'Também nome de moça e da mulher do elefante Babar.',
        blocks: [
          block('O elefante de terno', 'Livro infantil.', [
            ['Babar et **Céleste**', 'Babar e Celeste'],
          ]),
        ],
      },
    }),
    s('seigneur', 'noun', {
      definition: 'autre nom de Dieu ; aussi, noble puissant du passé',
      definitionPt: 'outro nome de Deus; também, nobre poderoso do passado',
      translationPt: 'senhor', english: 'lord', gender: 'm', topics: ['people'],
      examples: [
        x('Merci, ____, il pleut enfin !', 'Seigneur', 'Obrigado, Senhor, até que enfim chove!'),
        x('Le ____ vivait dans ce château.', 'seigneur', 'O senhor vivia neste castelo.', 'im'),
        x('Les ____ levaient des impôts.', 'seigneurs', 'Os senhores cobravam impostos.', 'im'),
      ],
      explanation: {
        lead: 'Só para Deus e nobres. Para gente comum, **monsieur**.',
        blocks: [
          block('Dois senhores', 'Castelo ou calçada.', [
            ["**monsieur**, s'il vous plaît !", 'senhor, por favor!'],
          ]),
        ],
      },
    }),
    s('enterrement', 'noun', {
      definition: "cérémonie où l'on met un mort en terre",
      definitionPt: 'cerimônia em que se põe um morto na terra',
      translationPt: 'enterro', english: 'funeral', gender: 'm', topics: ['people'],
      examples: [
        x("L'____ a duré trois jours.", 'enterrement', 'O enterro durou três dias.', 'pc'),
        x('Ici, un ____ est aussi une fête.', 'enterrement', 'Aqui, um enterro é também uma festa.'),
        x('Les ____ rassemblent la famille.', 'enterrements', 'Os enterros reúnem a família.'),
      ],
      explanation: {
        lead: 'Dentro está **terre**. Despedida de solteiro? "Enterro da vida de rapaz".',
        blocks: [
          block('Despedida de solteiro', 'Sem cemitério.', [
            ['un **enterrement** de vie de garçon', 'uma despedida de solteiro'],
          ]),
        ],
      },
    }),
    s('cérémonie', 'noun', {
      definition: 'fête officielle avec des règles',
      definitionPt: 'festa oficial com regras',
      translationPt: 'cerimônia', english: 'ceremony', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ a duré quatre heures.', 'cérémonie', 'A cerimônia durou quatro horas.', 'pc'),
        x('Il pleure à toutes les ____.', 'cérémonies', 'Ele chora em todas as cerimônias.'),
        x('On mange après la ____.', 'cérémonie', 'A gente come depois da cerimônia.'),
      ],
      explanation: {
        lead: 'Sem cerimônia: **sans façon**, bem mais comum.',
        blocks: [
          block('Sem cerimônia', 'Convite simples.', [
            ['un dîner sans **façon**', 'um jantar sem cerimônia'],
          ]),
        ],
      },
    }),
    s('folie', 'noun', {
      definition: "état d'une personne folle ; aussi, idée pas raisonnable",
      definitionPt: 'estado de uma pessoa louca; também, ideia nada razoável',
      translationPt: 'loucura', english: 'madness', gender: 'f', topics: ['feelings'],
      antonym: ['raison', 'razão'],
      examples: [
        x("C'est de la ____ !", 'folie', 'É uma loucura!'),
        x('Il aime le chocolat à la ____.', 'folie', 'Ele ama chocolate loucamente.'),
        x('On a fait une petite ____ au marché.', 'folie', 'A gente fez uma loucurinha na feira.', 'pc'),
      ],
      explanation: {
        lead: 'No bem-me-quer francês: um pouco, muito, apaixonadamente, **à la folie**...',
        blocks: [
          block('Bem-me-quer', 'As pétalas.', [
            ["je t'aime à la **folie**", 'amo você loucamente'],
          ]),
        ],
      },
    }),
    s('grandeur', 'noun', {
      definition: 'qualité de ce qui est grand',
      definitionPt: 'qualidade do que é grande',
      translationPt: 'grandeza, tamanho', english: 'greatness', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ du lieu surprend.', 'grandeur', 'A grandeza do lugar surpreende.'),
        x("C'est une statue ____ nature.", 'grandeur', 'É uma estátua em tamanho natural.'),
        x('Il rêve de ____.', 'grandeur', 'Ele sonha com grandeza.'),
      ],
      explanation: {
        lead: 'Tamanho de roupa é **la taille**; de sapato, **la pointure**.',
        blocks: [
          block('Tamanhos', 'Cada um com seu nome.', [
            ['**grandeur** nature', 'em tamanho natural'],
          ]),
        ],
      },
    }),
    s('importance', 'noun', {
      definition: 'fait de compter beaucoup',
      definitionPt: 'fato de contar muito',
      translationPt: 'importância', english: 'importance', gender: 'f', topics: ['descriptions'],
      examples: [
        x("Cela n'a pas d'____.", 'importance', 'Isso não tem importância.'),
        x("Tu connais l'____ du silence ?", 'importance', 'Você conhece a importância do silêncio?'),
        x("Elle donne trop d'____ aux critiques.", 'importance', 'Ela dá importância demais às críticas.'),
      ],
      explanation: {
        lead: "A resposta gentil a um pedido de desculpas: **ça n'a pas d'importance**.",
        blocks: [
          block('Dar-se ares', 'De gente metida.', [
            ["se donner de l'**importance**", 'dar-se importância'],
          ]),
        ],
      },
    }),
    s('construction', 'noun', {
      definition: 'action de construire ; aussi, bâtiment',
      definitionPt: 'ação de construir; também, prédio',
      translationPt: 'construção', english: 'construction', gender: 'f', topics: ['places', 'work'],
      antonym: ['destruction', 'destruição'],
      examples: [
        x('La ____ a duré trois ans.', 'construction', 'A construção durou três anos.', 'pc'),
        x("C'est une ____ énorme.", 'construction', 'É uma construção enorme.'),
        x('Des ____ neuves entourent le lac.', 'constructions', 'Construções novas cercam o lago.'),
      ],
      explanation: {
        lead: 'Obra em andamento é **un chantier**; reforma, **des travaux**.',
        blocks: [
          block('Obras', 'O que se vê na rua.', [
            ['un **chantier**', 'um canteiro de obras'],
          ]),
        ],
      },
    }),
    s('but', 'noun', {
      definition: "ce qu'on veut atteindre ; aussi, point au foot",
      definitionPt: 'o que se quer alcançar; também, ponto no futebol',
      translationPt: 'objetivo, gol', english: 'goal', gender: 'm', topics: ['descriptions', 'sports'],
      examples: [
        x('Quel est le ____ de ton voyage ?', 'but', 'Qual é o objetivo da sua viagem?'),
        x('Quel beau ____ ! On a gagné !', 'but', 'Que belo gol! Ganhamos!', 'pc'),
        x('Il court sans ____.', 'but', 'Ele corre sem rumo.'),
      ],
      explanation: {
        lead: 'Uma palavra para gol e objetivo. Muita gente pronuncia o "t": "büt".',
        blocks: [
          block('O goleiro', 'O guarda do gol.', [
            ['le gardien de **but**', 'o goleiro'],
          ]),
        ],
      },
    }),
    s('volonté', 'noun', {
      definition: 'force de vouloir et de décider',
      definitionPt: 'força de querer e de decidir',
      translationPt: 'vontade, força de vontade', english: 'will', gender: 'f', topics: ['feelings'],
      examples: [
        x('Il a une ____ de fer.', 'volonté', 'Ele tem uma vontade de ferro.'),
        x('Avec de la ____, tout avance.', 'volonté', 'Com força de vontade, tudo avança.'),
        x('Elle a respecté ses dernières ____.', 'volontés', 'Ela respeitou as suas últimas vontades.', 'pc'),
      ],
      explanation: {
        lead: '**Volonté** é força; vontade de sorvete é **envie**.',
        blocks: [
          block('Duas vontades', 'Decisão ou desejo.', [
            ["j'ai **envie** d'une glace", 'estou com vontade de um sorvete'],
            ['des frites à **volonté**', 'batata frita à vontade'],
          ]),
        ],
      },
    }),
    s('luxueux', 'adjective', {
      definition: 'très beau et très cher',
      definitionPt: 'muito bonito e muito caro',
      translationPt: 'luxuoso', english: 'luxurious', topics: ['descriptions', 'money'],
      antonym: ['simple', 'simples'],
      examples: [
        x("L'hôtel est ____ et vide.", 'luxueux', 'O hotel é luxuoso e vazio.'),
        x("C'est une chapelle ____.", 'luxueuse', 'É uma capela luxuosa.'),
        x('Des tapis ____ couvrent le sol.', 'luxueux', 'Tapetes luxuosos cobrem o chão.'),
      ],
      explanation: {
        lead: 'De **le luxe**. Diga "lük-süê": o "x" soa "cs".',
        blocks: [
          block('Luxo', 'O nome.', [
            ['un hôtel de **luxe**', 'um hotel de luxo'],
          ]),
        ],
      },
    }),
    s('charité', 'noun', {
      definition: 'aide donnée aux pauvres',
      definitionPt: 'ajuda dada aos pobres',
      translationPt: 'caridade', english: 'charity', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x('Elle vit pour la ____.', 'charité', 'Ela vive para a caridade.'),
        x('On vend des gâteaux pour la ____.', 'charité', 'Vendem-se bolos para a caridade.'),
        x('Il refuse la ____ : il veut du travail.', 'charité', 'Ele recusa a caridade: quer trabalho.'),
      ],
      explanation: {
        lead: 'Provérbio: caridade bem ordenada começa por si mesmo.',
        blocks: [
          block('Provérbio', 'Desculpa para o último pedaço.', [
            ['**charité** bien ordonnée commence par soi-même', 'a caridade começa em casa'],
          ]),
        ],
      },
    }),
    s('pèlerin', 'noun', {
      definition: 'personne qui voyage vers un lieu sacré',
      definitionPt: 'pessoa que viaja para um lugar sagrado',
      translationPt: 'peregrino', english: 'pilgrim', gender: 'm', topics: ['people', 'transport'],
      examples: [
        x('Des ____ dorment dans le parc.', 'pèlerins', 'Peregrinos dormem no parque.'),
        x('Un ____ a marché quarante jours.', 'pèlerin', 'Um peregrino andou quarenta dias.', 'pc'),
        x('La basilique accueille les ____.', 'pèlerins', 'A basílica acolhe os peregrinos.'),
      ],
      explanation: {
        lead: 'A viagem é **un pèlerinage**. E tem o **faucon pèlerin**, o falcão.',
        blocks: [
          block('O caminho', 'Compostela a pé.', [
            ['un **pèlerinage**', 'uma peregrinação'],
          ]),
        ],
      },
    }),
    s('événement', 'noun', {
      definition: 'chose importante qui arrive',
      definitionPt: 'coisa importante que acontece',
      translationPt: 'acontecimento, evento', english: 'event', gender: 'm', topics: ['time'],
      examples: [
        x('La visite du pape a été un ____.', 'événement', 'A visita do papa foi um acontecimento.', 'pc'),
        x("Un orage, ici, c'est un ____.", 'événement', 'Aqui, uma tempestade é um acontecimento.'),
        x('On suit les ____ à la radio.', 'événements', 'A gente acompanha os acontecimentos no rádio.'),
      ],
      explanation: {
        lead: 'Escreve-se também **évènement**: as duas formas valem.',
        blocks: [
          block('Duas grafias', 'Mesma palavra.', [
            ['un é**v**énement, un év**è**nement', 'um evento'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p("Ça m'étonnerait", {
      definition: "quand on ne croit pas qu'une chose arrivera",
      definitionPt: 'Dizem que o papa volta no mês que vem.',
      translationPt: 'duvido muito', english: 'I doubt it', topics: ['communication'],
      example: { text: "Il va pleuvoir ? Ça m'____.", answer: 'étonnerait', wrong: ['étonnera', 'étonnant', 'éternuerait'], pt: 'Vai chover? Duvido muito.' },
      explanation: {
        lead: '"Isso me espantaria": um não muito educado.',
        blocks: [
          block('Sem me espantar', 'O contrário.', [
            ["ça ne m'**étonne** pas", 'não me surpreende'],
          ]),
        ],
      },
    }),
    p('En avoir le cœur net', {
      definition: 'vérifier pour ne plus douter',
      definitionPt: 'Dizem que cabe Paris inteira aqui dentro, e você quer medir.',
      translationPt: 'tirar a dúvida', english: 'to get to the bottom of it', topics: ['communication', 'feelings'],
      example: { text: "J'ai compté les colonnes, pour en avoir le cœur ____.", answer: 'net', wrong: ['neuf', 'nette', 'nu'], pt: 'Contei as colunas, para tirar a dúvida.' },
      explanation: {
        lead: '**Net** é "limpo, nítido", e o "t" se ouve.',
        blocks: [
          block('Nítido', 'Foto e lembrança.', [
            ['une photo **nette**', 'uma foto nítida'],
          ]),
        ],
      },
    }),
    p('Comme par hasard', {
      definition: 'quand une coïncidence semble suspecte',
      definitionPt: 'O padre tosse, e a caixa de doações aparece.',
      translationPt: 'por coincidência (com ironia)', english: 'What a coincidence', topics: ['communication'],
      example: { text: 'La messe finit, et comme par ____, la vendeuse arrive.', answer: 'hasard', wrong: ['hasards', 'blizzard', 'bazar'], pt: 'A missa acaba e, por coincidência, chega a vendedora.' },
      explanation: {
        lead: 'Falso amigo: **hasard** é acaso, não azar. Azar é **malchance**.',
        blocks: [
          block('Acaso ou azar', 'O falso amigo.', [
            ['par **hasard**', 'por acaso'],
            ['quelle **malchance** !', 'que azar!'],
          ]),
        ],
      },
    }),
    p("C'est plus fort que moi", {
      definition: "quand on ne peut pas s'empêcher de faire une chose",
      definitionPt: 'Você promete não rir na igreja...',
      translationPt: 'é mais forte do que eu', english: "I can't help it", topics: ['feelings'],
      example: { text: "Je ris toujours aux enterrements, c'est plus ____ que moi.", answer: 'fort', wrong: ['forte', 'fer', 'fou'], pt: 'Sempre rio nos enterros, é mais forte do que eu.' },
      explanation: {
        lead: 'Vale para o riso, o chocolate e a fofoca.',
        blocks: [
          block('Não consigo me segurar', 'Outra forma.', [
            ["je ne peux pas m'en **empêcher**", 'não consigo evitar'],
          ]),
        ],
      },
    }),
    p('Garder les pieds sur terre', {
      definition: 'rester simple et réaliste',
      definitionPt: 'O prefeito sonha com uma torre de um quilômetro.',
      translationPt: 'manter os pés no chão', english: "to keep one's feet on the ground", topics: ['feelings', 'descriptions'],
      example: { text: 'Il est célèbre, mais il garde les pieds sur ____.', answer: 'terre', wrong: ['terrain', 'tarte', 'mer'], pt: 'Ele é famoso, mas mantém os pés no chão.' },
      explanation: {
        lead: 'Igual ao nosso, com **terre** no lugar de chão.',
        blocks: [
          block('Nas nuvens', 'O contrário.', [
            ['avoir la tête dans les **nuages**', 'estar com a cabeça nas nuvens'],
          ]),
        ],
      },
    }),
    p("C'est la goutte d'eau", {
      definition: 'quand une petite chose de trop fait tout exploser',
      definitionPt: 'Depois do pneu, da chuva e da multa, acabou o café.',
      translationPt: "é a gota d'água", english: "That's the last straw", topics: ['feelings'],
      example: { text: "Encore une facture ! C'est la ____ d'eau !", answer: 'goutte', wrong: ['gorge', 'gouttes', 'goûter'], pt: "Mais uma conta! É a gota d'água!" },
      explanation: {
        lead: 'Completa: "a gota d\'água que faz o vaso transbordar".',
        blocks: [
          block('A frase inteira', 'O vaso.', [
            ["la **goutte** d'eau qui fait déborder le vase", 'a gota que faz o copo transbordar'],
          ]),
        ],
      },
    }),
    p('Entre nous', {
      definition: 'pour dire une chose en confidence',
      definitionPt: 'O sineiro olha para os lados e chega mais perto.',
      translationPt: 'cá entre nós', english: 'Between you and me', topics: ['communication'],
      example: { text: 'Entre ____, je dors pendant la messe.', answer: 'nous', wrong: ['vous', 'noix', 'nuit'], pt: 'Cá entre nós, eu durmo durante a missa.' },
      explanation: {
        lead: 'Curta e perfeita para começar uma confissão.',
        blocks: [
          block('Nem um pio', 'Depois do segredo.', [
            ['pas un **mot** !', 'nem uma palavra!'],
          ]),
        ],
      },
    }),
    p('Sauf erreur de ma part', {
      definition: "pour dire qu'on est presque sûr",
      definitionPt: 'Você acha que a missa é às nove, mas...',
      translationPt: 'se não me engano', english: "If I'm not mistaken", topics: ['communication', 'work'],
      example: { text: 'Sauf ____ de ma part, la messe est à neuf heures.', answer: 'erreur', wrong: ['horreur', 'erreurs', 'heure'], pt: 'Se não me engano, a missa é às nove.' },
      explanation: {
        lead: 'Ótima em e-mail. Falando, basta **si je ne me trompe pas**.',
        blocks: [
          block('Falado', 'Mais simples.', [
            ['si je ne me **trompe** pas', 'se não me engano'],
          ]),
        ],
      },
    }),
    p('Il y en a pour tous les goûts', {
      definition: 'quand le choix est très grand',
      definitionPt: 'Missa em francês, em baulê e com tambor.',
      translationPt: 'tem para todos os gostos', english: "There's something for everyone", topics: ['descriptions'],
      example: { text: 'Du jazz, du rap, des hymnes : il y en a pour tous les ____.', answer: 'goûts', wrong: ['coûts', 'goût', 'égouts'], pt: 'Jazz, rap, hinos: tem para todos os gostos.' },
      explanation: {
        lead: '**Goût** é gosto. O "^" é o "s" que sumiu, de novo.',
        blocks: [
          block('Provérbio', 'Não se discute.', [
            ['des **goûts** et des couleurs, on ne discute pas', 'gosto não se discute'],
          ]),
        ],
      },
    }),
    p('Rien que ça !', {
      definition: 'pour montrer sa surprise devant une chose énorme',
      definitionPt: '"Construíram a maior igreja do mundo em três anos."',
      translationPt: 'só isso! (com ironia)', english: 'Is that all!', topics: ['communication', 'feelings'],
      example: { text: 'Sept mille places assises ? Rien que ____ !', answer: 'ça', wrong: ['ce', 'cela', 'sa'], pt: 'Sete mil lugares sentados? Só isso!' },
      explanation: {
        lead: '**Rien que** quer dizer "só": **rien que toi**, "só você".',
        blocks: [
          block('Só...', 'O molde.', [
            ['**rien que** pour toi', 'só para você'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('yamoussoukro-ascenseur', "L'ascenseur dans la colonne", {
      cefr: 'B1',
      summaryPt: 'Na basílica: o elevador escondido, a cúpula e os números impossíveis',
      topics: ['places', 'descriptions'],
      dialogue: {
        scene: "Une guide t'emmène dans une colonne de la basilique.",
        scenePt: 'Uma guia leva você para dentro de uma coluna da basílica.',
        partner: { name: 'Affoué, guide', icon: '⛪' },
        turns: [
          { speaker: 'them', text: 'Par ici ! On va monter.', pt: 'Por aqui! Vamos subir.' },
          { speaker: 'you', text: "Par l'escalier ?", pt: 'Pela escada?', wrong: ["Par l'escalier de monter ?", "Pour l'escalier par ?", 'Par la escalier ?'] },
          { speaker: 'them', text: 'Non ! Poussez cette porte.', pt: 'Não! Empurre esta porta.' },
          { speaker: 'you', text: 'Oh ! Il y a un ascenseur dans une ____ !', answer: 'colonne', wrong: ['colonnes', 'colonie', 'couronne'], pt: 'Ah! Tem um elevador dentro de uma coluna!' },
          { speaker: 'them', text: 'Et il est plus grand que mon salon.', pt: 'E ele é maior que a minha sala.' },
          { speaker: 'you', text: 'Sept mille places assises ? Rien que ____ !', answer: 'ça', wrong: ['ce', 'cela', 'sa'], pt: 'Sete mil lugares sentados? Só isso!' },
          { speaker: 'them', text: "Et encore, vous n'avez pas vu le dôme. Regardez en bas !", pt: 'E isso porque não viu a cúpula. Olhe para baixo!' },
          { speaker: 'you', text: 'Waouh ! Le ____ peint le sol en bleu.', answer: 'vitrail', wrong: ['vitraux', 'village', 'visage'], pt: 'Uau! O vitral pinta o chão de azul.' },
          { speaker: 'them', text: "Il y en a trente-six. Vous voyez l'homme à genoux ?", pt: 'São trinta e seis. Está vendo o homem de joelhos?' },
          { speaker: 'you', text: "Oui. C'est un saint ?", pt: 'Estou. É um santo?', wrong: ["Oui. C'est un sein ?", "Oui. C'est une saint ?", 'Oui. Il est un saints ?'] },
          { speaker: 'them', text: "C'est le président ! Il a payé, il est sur la photo.", pt: 'É o presidente! Ele pagou, ele está na foto.' },
          { speaker: 'you', text: "Quelle ____ ! Et les gens étaient d'accord ?", answer: 'dépense', wrong: ['dépenses', 'démesure', 'réponse'], pt: 'Que gasto! E as pessoas concordavam?' },
          { speaker: 'them', text: 'Les uns disaient : un hôpital ! Les autres : une merveille !', pt: 'Uns diziam: um hospital! Outros: uma maravilha!' },
        ],
      },
    }),
    frenchDialogue('yamoussoukro-choeur', 'Le chœur du dimanche', {
      cefr: 'B1',
      summaryPt: 'No ensaio do coral: a tia, o hino alto demais e o cochicho',
      topics: ['music', 'communication'],
      dialogue: {
        scene: "Une chanteuse du chœur te fait une place à côté d'elle.",
        scenePt: 'Uma cantora do coral abre um lugar para você ao lado dela.',
        partner: { name: 'Akissi, chanteuse', icon: '👩🏾‍🎤' },
        turns: [
          { speaker: 'them', text: 'Tu es basse ou ténor ?', pt: 'Você é baixo ou tenor?' },
          { speaker: 'you', text: 'Euh... Je chante sous la douche.', pt: 'É... Eu canto no chuveiro.', wrong: ['Euh... Je chante sur la douche.', 'Euh... Je chante sous le douche.', 'Euh... Je chanter sous la douche.'] },
          { speaker: 'them', text: 'Ténor, alors ! Ouvre la bouche et suis-moi.', pt: 'Tenor, então! Abra a boca e me siga.' },
          { speaker: 'you', text: 'Mais je ne connais pas les paroles !', pt: 'Mas não conheço a letra!', wrong: ['Mais je ne sais pas les mots de chanson !', 'Mais je ne connais pas la paroles !', 'Mais je ne connaît pas les paroles !'] },
          { speaker: 'them', text: 'Personne ne les connaît. On dit « la la la » avec foi.', pt: 'Ninguém conhece. A gente diz "lá lá lá" com fé.' },
          { speaker: 'you', text: "D'accord ! Le ____ fait trembler les vitraux.", answer: 'chœur', wrong: ['chœurs', 'chaleur', 'charmeur'], pt: 'Certo! O coral faz os vitrais tremerem.' },
          { speaker: 'them', text: 'Et la semaine dernière, une chauve-souris est tombée !', pt: 'E na semana passada, caiu um morcego!' },
          { speaker: 'you', text: 'Les ____ sont toujours trop hauts pour moi.', answer: 'hymnes', wrong: ['hymne', 'hommes', 'chaînes'], pt: 'Os hinos são sempre altos demais para mim.' },
          { speaker: 'them', text: 'Alors, bouge les lèvres et souris !', pt: 'Então mexa os lábios e sorria!' },
          { speaker: 'you', text: 'Ici, il faut ____. Le prêtre arrive !', answer: 'chuchoter', wrong: ['chuchote', 'chuchotons', 'chuchotez'], pt: 'Aqui, é preciso sussurrar. O padre está vindo!' },
          { speaker: 'them', text: "C'est mon cousin. Lui aussi, il fait « la la la » !", pt: 'É o meu primo. Ele também faz "lá lá lá"!' },
          { speaker: 'you', text: 'Quelle famille ! Et après, on mange ?', pt: 'Que família! E depois, a gente come?', wrong: ['Quel famille ! Et après, on mange ?', 'Quelle famille ! Et après, on manger ?', 'Quelle famille ! Et puis après de, on mange ?'] },
          { speaker: 'them', text: 'Attiéké et poisson, pour cent personnes !', pt: 'Attiéké e peixe, para cem pessoas!' },
        ],
      },
    }),
    frenchDialogue('yamoussoukro-crocos', 'Les crocodiles du palais', {
      cefr: 'B1',
      summaryPt: 'No lago do palácio: a hora do almoço, o turista distraído e a contagem',
      topics: ['animals', 'places'],
      dialogue: {
        scene: 'Un gardien nourrit les crocodiles du président.',
        scenePt: 'Um guarda alimenta os crocodilos do presidente.',
        partner: { name: 'Kouadio, gardien du lac', icon: '🐊' },
        turns: [
          { speaker: 'them', text: "Pas plus près, s'il vous plaît !", pt: 'Não chegue mais perto, por favor!' },
          { speaker: 'you', text: 'Bien sûr ! Ils sont combien ?', pt: 'Claro! Quantos são?', wrong: ['Bien sûr ! Elles sont combien crocodiles ?', 'Bien sûr ! Ils ont combien ?', 'Bien sûre ! Ils sont comment ?'] },
          { speaker: 'them', text: 'Hier, vingt-deux. Je compte les touristes aussi.', pt: 'Ontem, vinte e dois. Conto os turistas também.' },
          { speaker: 'you', text: "Et il en manque un aujourd'hui ?", pt: 'E falta um hoje?', wrong: ["Et il manque un en aujourd'hui ?", "Et il en manquer un aujourd'hui ?", "Et elle en manque un aujourd'hui ?"] },
          { speaker: 'them', text: "Le vieux s'appelle Commandant. Il est doux comme un ange.", pt: 'O velho se chama Comandante. É manso como um anjo.' },
          { speaker: 'you', text: 'Un ange ? Avec ces dents-là ?', pt: 'Um anjo? Com aqueles dentes?', wrong: ['Un ange ? Avec ce dents-là ?', 'Une ange ? Avec ces dents-là ?', 'Un ange ? Avec cette dents-là ?'] },
          { speaker: 'them', text: 'Il ne mange que le mercredi.', pt: 'Ele só come às quartas.' },
          { speaker: 'you', text: 'Et on est quel jour ?', pt: 'E que dia é hoje?', wrong: ['Et on est quelle jour ?', 'Et on a quel jour ?', "Et c'est quel jour on ?"] },
          { speaker: 'them', text: 'Mercredi. Reculez doucement.', pt: 'Quarta. Recue devagar.' },
          { speaker: 'you', text: 'Merci ! Je préfère les cloches de la basilique.', pt: 'Obrigado! Prefiro os sinos da basílica.', wrong: ['Merci ! Je préfère les cloches du basilique.', 'Merci ! Je préfère les poches de la basilique.', 'Merci ! Je préférer les cloches de la basilique.'] },
          { speaker: 'them', text: 'Tout le monde dit ça, le mercredi !', pt: 'Todo mundo diz isso às quartas!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Frère Anicet, le sonneur, te laisse sonner la grande cloche.',
      scenePt: 'O Irmão Anicet, o sineiro, deixa você tocar o sino grande.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Montez, montez ! Il n'y a que deux cent dix marches.", pt: 'Suba, suba! São só duzentos e dez degraus.' },
        { speaker: 'you', text: "Deux cent dix ? Et l'ascenseur ?", pt: 'Duzentos e dez? E o elevador?', wrong: ['Deux cent dix ? Et la ascenseur ?', "Deux cent dix ? Est l'ascenseur ?", 'Deux cent dix ? Et le ascenseur ?'] },
        { speaker: 'them', text: 'En panne depuis lundi. Dieu aime les mollets solides.', pt: 'Quebrado desde segunda. Deus gosta de panturrilhas firmes.' },
        { speaker: 'you', text: 'Enfin en haut ! Laquelle est la vôtre ?', pt: 'Até que enfim, no alto! Qual é o seu?', wrong: ['Enfin en haut ! Lequel est la vôtre ?', 'Enfin en haut ! Laquelle est votre ?', 'Enfin on haut ! Laquelle est le vôtre ?'] },
        { speaker: 'them', text: "La plus grosse. Je m'occupe d'elle depuis trente ans.", pt: 'O maior. Cuido dele há trinta anos.' },
        { speaker: 'you', text: "Vous lui parlez, on m'a dit !", pt: 'O senhor fala com ele, me disseram!', wrong: ["Vous le parlez, on m'a dit !", "Vous lui parlez, on m'a dire !", "Vous parlez-lui, on m'a dit !"] },
        { speaker: 'them', text: "Elle, au moins, elle m'écoute. Vous voulez sonner ?", pt: 'Ele, pelo menos, me escuta. Quer tocar?' },
        { speaker: 'you', text: "Moi ? C'est un honneur !", pt: 'Eu? É uma honra!', wrong: ["Moi ? C'est une honneur !", "Moi ? C'est un horreur !", "Moi ? C'est honneur un !"] },
        { speaker: 'them', text: 'Tirez fort... Lâchez ! LÂCHEZ !', pt: 'Puxe com força... Solte! SOLTE!' },
        { speaker: 'you', text: 'Aaah ! Je vole !', pt: 'Aaah! Estou voando!', wrong: ['Aaah ! Je voler !', 'Aaah ! Je vole-moi !', 'Aaah ! Je suis vole !'] },
        { speaker: 'them', text: 'Un ange de plus ! Redescendez doucement.', pt: 'Mais um anjo! Desça devagar.' },
        { speaker: 'you', text: 'Un ____ de pierre garde la porte. Et moi, je garde le plafond !', answer: 'ange', wrong: ['anges', 'angle', 'âne'], pt: 'Um anjo de pedra guarda a porta. E eu guardo o teto!' },
        { speaker: 'them', text: 'Vous avez sonné treize heures. Il est onze heures.', pt: 'O senhor tocou treze horas. São onze.' },
        { speaker: 'you', text: "Pardon ! C'était ma première cloche.", pt: 'Desculpe! Foi o meu primeiro sino.', wrong: ["Pardon ! C'était mon première cloche.", "Pardon ! C'était ma premier cloche.", "Pardon ! C'était ma première poche."] },
        { speaker: 'them', text: 'Toute la ville va déjeuner trop tôt. Merci, mon ami !', pt: 'A cidade inteira vai almoçar cedo demais. Obrigado, meu amigo!' },
        { speaker: 'you', text: "Cela n'a pas d'____. On a tous faim !", answer: 'importance', wrong: ['importances', 'impôt', 'image'], pt: 'Isso não tem importância. Todos estamos com fome!' },
        { speaker: 'them', text: "Amen ! Descendons avant l'évêque.", pt: 'Amém! Vamos descer antes do bispo.' },
      ],
    },
    {
      scene: 'Frère Anicet a une confession à te faire, assis au dernier rang.',
      scenePt: 'O Irmão Anicet tem uma confissão a fazer a você, sentado na última fila.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Approchez. J'ai fait une chose terrible.", pt: 'Chegue mais perto. Fiz uma coisa terrível.' },
        { speaker: 'you', text: "Pourquoi tu ____ ? Il n'y a personne ici !", answer: 'chuchotes', wrong: ['chuchote', 'chuchoter', 'chuchotons'], pt: 'Por que você está cochichando? Não tem ninguém aqui!' },
        { speaker: 'them', text: "Les statues écoutent. Voilà : j'ai mangé le gâteau de l'évêque.", pt: 'As estátuas escutam. É o seguinte: comi o bolo do bispo.' },
        { speaker: 'you', text: 'La gourmandise est un joli ____.', answer: 'péché', wrong: ['péchés', 'pêcheur', 'père'], pt: 'A gula é um belo pecado.' },
        { speaker: 'them', text: 'Il était au chocolat. Avec son nom dessus !', pt: 'Era de chocolate. Com o nome dele em cima!' },
        { speaker: 'you', text: "Oh ! C'est de la ____ !", answer: 'folie', wrong: ['folies', 'force', 'foule'], pt: 'Ah! É uma loucura!' },
        { speaker: 'them', text: "Et j'ai accusé le chat.", pt: 'E acusei o gato.' },
        { speaker: 'you', text: "Pauvre bête ! Et l'évêque vous a cru ?", pt: 'Coitado do bicho! E o bispo acreditou no senhor?', wrong: ["Pauvre bête ! Et l'évêque vous a croire ?", "Pauvre bête ! Et l'évêque a vous cru ?", "Pauvre tête ! Et l'évêque vous a cru ?"] },
        { speaker: 'them', text: 'Tout de suite. Le chat avait du chocolat sur le nez.', pt: 'Na hora. O gato estava com chocolate no focinho.' },
        { speaker: 'you', text: "Dites la vérité à l'évêque. Il va rire !", pt: 'Diga a verdade ao bispo. Ele vai rir!', wrong: ["Dis la vérité à l'évêque. Il vous rire !", 'Dites la vérité au évêque. Il va rire !', "Dites la vérité à l'évêque. Il va riez !"] },
        { speaker: 'them', text: 'Il ne rit jamais. Il a même oublié comment on fait.', pt: 'Ele nunca ri. Até esqueceu como se faz.' },
        { speaker: 'you', text: 'Il dort comme un ____. Le chat, je veux dire !', answer: 'ange', wrong: ['anges', 'angle', 'âne'], pt: 'Ele dorme como um anjo. O gato, quero dizer!' },
        { speaker: 'them', text: 'Pauvre chat, puni sans croquettes !', pt: 'Coitado do gato, de castigo sem ração!' },
        { speaker: 'you', text: 'On vend des gâteaux pour la ____. Achetez-en un pour lui !', answer: 'charité', wrong: ['charités', 'chaîne', 'charrette'], pt: 'Vendem-se bolos para a caridade. Compre um para ele!' },
        { speaker: 'them', text: 'Pour le chat ?', pt: 'Para o gato?' },
        { speaker: 'you', text: "Pour l'évêque ! Et un poisson pour le chat.", pt: 'Para o bispo! E um peixe para o gato.', wrong: ['Pour le évêque ! Et un poisson pour le chat.', "Pour l'évêque ! Et un poison pour le chat.", "Pour l'évêque ! Et une poisson pour la chat."] },
        { speaker: 'them', text: "Vous me sauvez l'âme. Et je garde une part pour nous !", pt: 'O senhor salva a minha alma. E guardo um pedaço para nós!' },
      ],
    },
    {
      scene: 'Le soir, sous le dôme, Frère Anicet et toi, vous parlez de la grandeur.',
      scenePt: 'À noite, debaixo da cúpula, você e o Irmão Anicet conversam sobre a grandeza.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Dix-huit mille places. Le dimanche, on est trois cents.', pt: 'Dezoito mil lugares. No domingo, somos trezentos.' },
        { speaker: 'you', text: 'La ____ du lieu surprend. Et le silence aussi.', answer: 'grandeur', wrong: ['grandeurs', 'grange', 'grand-mère'], pt: 'A grandeza do lugar surpreende. E o silêncio também.' },
        { speaker: 'them', text: 'Le président voulait la plus haute croix du monde.', pt: 'O presidente queria a cruz mais alta do mundo.' },
        { speaker: 'you', text: "Le projet était ____. Vous n'êtes pas d'accord ?", answer: 'démesuré', wrong: ['démesurée', 'démesurés', 'désolé'], pt: 'O projeto era descomunal. O senhor não concorda?' },
        { speaker: 'them', text: 'Le matin, je le critique. Le soir, avec cette lumière, je lui pardonne.', pt: 'De manhã, eu o critico. À noite, com esta luz, eu o perdoo.' },
        { speaker: 'you', text: "Je comprends. J'accepte la ____, surtout avec du café.", answer: 'critique', wrong: ['critiques', 'crique', 'croisière'], pt: 'Entendo. Aceito a crítica, sobretudo com café.' },
        { speaker: 'them', text: 'Alors, buvons-en un ! Vous savez ce qui est vraiment grand ?', pt: 'Então vamos tomar um! Sabe o que é grande de verdade?' },
        { speaker: 'you', text: "L'architecte ? Le pape ?", pt: 'O arquiteto? O papa?', wrong: ['La architecte ? Le pape ?', "L'architecture ? Le pape ?", "L'architecte ? La pape ?"] },
        { speaker: 'them', text: 'Non. La femme qui nettoie sept mille sièges, chaque lundi.', pt: 'Não. A mulher que limpa sete mil assentos, toda segunda.' },
        { speaker: 'you', text: "Toute seule ? Comment elle s'appelle ?", pt: 'Sozinha? Como ela se chama?', wrong: ["Tout seule ? Comment elle s'appelle ?", 'Toute seule ? Comment elle appelle ?', "Toute seule ? Combien elle s'appelle ?"] },
        { speaker: 'them', text: 'Marie-Louise. Comme ma cloche.', pt: 'Marie-Louise. Como o meu sino.' },
        { speaker: 'you', text: 'La cloche porte son nom ?', pt: 'O sino tem o nome dela?', wrong: ['La cloche porter son nom ?', 'La cloche porte sa nom ?', 'La poche porte son nom ?'] },
        { speaker: 'them', text: 'Bien sûr ! Les présidents ont des vitraux, elle a une cloche.', pt: 'Claro! Os presidentes têm vitrais, ela tem um sino.' },
        { speaker: 'you', text: "C'est la plus belle histoire de la basilique.", pt: 'É a história mais bonita da basílica.', wrong: ["C'est le plus belle histoire de la basilique.", "C'est la plus beau histoire de la basilique.", "C'est la plus belle histoire du basilique."] },
        { speaker: 'them', text: 'Racontez-la ! Et bonne route vers Abidjan.', pt: 'Conte-a! E boa viagem para Abidjan.' },
        { speaker: 'you', text: "Merci, Frère Anicet. Les ____ ont l'air conditionné ! Quelle chance !", answer: 'bancs', wrong: ['banc', 'bandes', 'bars'], pt: 'Obrigado, Irmão Anicet. Os bancos têm ar-condicionado! Que sorte!' },
        { speaker: 'them', text: 'Écoutez, elle dit au revoir ! Treize fois, en votre honneur.', pt: 'Escute, ele está dizendo tchau! Treze vezes, em sua homenagem.' },
      ],
    },
  ],
}
