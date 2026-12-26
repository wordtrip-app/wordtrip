import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 53: Lausanne. The Olympic capital: training, competition, winning and losing.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:03'].boss

export const phase53: Phase = {
  id: 'fr:b2:03',
  number: 53,
  cefr: 'B2',
  city: 'Lausanne',
  region: 'Suíça',
  arrival: 'A cidade inteira é uma ladeira, e as pessoas sobem correndo, sorrindo. O micro-ônibus sobe também, bufando mais que todo mundo. Na porta do museu, uma chama que nunca se apaga.',
  senses: [
    s("s'échauffer", 'verb', {
      definition: 'préparer son corps avant le sport',
      definitionPt: 'preparar o corpo antes do esporte',
      translationPt: 'aquecer-se', english: 'to warm up', topics: ['actions', 'sports'],
      examples: [
        x("On s'____ dix minutes.", 'échauffe', 'A gente se aquece por dez minutos.'),
        x("Je me suis ____ dans l'escalier.", 'échauffé', 'Eu me aqueci na escada.', 'pc'),
        x("Il faut s'____ avant de courir.", 'échauffer', 'É preciso se aquecer antes de correr.', 'inf'),
      ],
      explanation: {
        lead: 'De **chaud**, quente. Aquecer comida é **réchauffer**.',
        blocks: [
          block('No micro-ondas', 'O outro aquecer.', [
            ['**réchauffer** la soupe', 'esquentar a sopa'],
          ]),
        ],
      },
    }),
    s("s'étirer", 'verb', {
      definition: 'allonger ses bras et ses jambes',
      definitionPt: 'esticar os braços e as pernas',
      translationPt: 'alongar-se, espreguiçar-se', english: 'to stretch', topics: ['actions', 'home'],
      examples: [
        x("Le chat s'____ au soleil.", 'étire', 'O gato se espreguiça ao sol.'),
        x("Elle s'est ____ après la course.", 'étirée', 'Ela se alongou depois da corrida.', 'pc'),
        x('____-toi, tu es tout raide !', 'Étire', 'Alongue-se, você está todo duro!', 'i'),
      ],
      explanation: {
        lead: 'Esporte e preguiça usam o mesmo verbo.',
        blocks: [
          block('A aula', 'Substantivo.', [
            ['faire des **étirements**', 'fazer alongamentos'],
          ]),
        ],
      },
    }),
    s('participer', 'verb', {
      definition: 'prendre part à une activité',
      definitionPt: 'tomar parte numa atividade',
      translationPt: 'participar', english: 'to take part', topics: ['actions', 'people'],
      examples: [
        x('Tout le village ____.', 'participe', 'A cidadezinha inteira participa.'),
        x("J'ai ____ à la course en tongs.", 'participé', 'Participei da corrida de chinelo.', 'pc'),
        x('Tu veux ____ ?', 'participer', 'Você quer participar?', 'inf'),
      ],
      explanation: {
        lead: 'Pede **à**: **participer à une course**.',
        blocks: [
          block('A frase olímpica', 'De Pierre de Coubertin.', [
            ["l'important, c'est de **participer**", 'o importante é participar'],
          ]),
        ],
      },
    }),
    s('remporter', 'verb', {
      definition: 'gagner un prix ou une épreuve',
      definitionPt: 'ganhar um prêmio ou uma prova',
      translationPt: 'vencer, levar', english: 'to win', topics: ['actions', 'sports'],
      synonyms: { gagner: 'ganhar' }, antonym: ['perdre', 'perder'],
      examples: [
        x('Elle ____ la première place.', 'remporte', 'Ela leva o primeiro lugar.'),
        x('Le petit pays a ____ deux matchs.', 'remporté', 'O país pequeno venceu dois jogos.', 'pc'),
        x('Il veut ____ la coupe.', 'remporter', 'Ele quer vencer a copa.', 'inf'),
      ],
      explanation: {
        lead: 'Mais jornalístico que **gagner**: só para prêmios e provas.',
        blocks: [
          block('Sucesso', 'Outra coisa que se leva.', [
            ['**remporter** un grand succès', 'fazer um grande sucesso'],
          ]),
        ],
      },
    }),
    s('championnat', 'noun', {
      definition: 'série de matchs pour trouver le meilleur',
      definitionPt: 'série de jogos para achar o melhor',
      translationPt: 'campeonato', english: 'championship', gender: 'm', topics: ['sports'],
      examples: [
        x('Le ____ commence samedi.', 'championnat', 'O campeonato começa sábado.'),
        x('Deux ____ de suite, bravo !', 'championnats', 'Dois campeonatos seguidos, parabéns!'),
        x("C'est le ____ du monde de sieste.", 'championnat', 'É o campeonato mundial de soneca.'),
      ],
      explanation: {
        lead: 'De **champion**. O final **-at** é mudo: "xã-pió-ná".',
        blocks: [
          block('Final "-at"', 'Mais um.', [
            ['un candid**at**', 'um candidato'],
          ]),
        ],
      },
    }),
    s('athlète', 'noun', {
      definition: 'personne qui fait du sport à haut niveau',
      definitionPt: 'pessoa que pratica esporte em alto nível',
      translationPt: 'atleta', english: 'athlete', gender: 'm', topics: ['sports', 'people'],
      examples: [
        x('Les ____ dorment dix heures par nuit.', 'athlètes', 'Os atletas dormem dez horas por noite.'),
        x('Une ____ mange quatre bananes devant moi.', 'athlète', 'Uma atleta come quatro bananas na minha frente.'),
        x('Cet ____ saute deux mètres.', 'athlète', 'Este atleta salta dois metros.'),
      ],
      explanation: {
        lead: '**Un** ou **une athlète**, com "th" que soa só "t".',
        blocks: [
          block('O esporte', 'Correr, saltar, lançar.', [
            ["faire de l'**athlétisme**", 'praticar atletismo'],
          ]),
        ],
      },
    }),
    s('médaille', 'noun', {
      definition: 'objet rond en métal donné au meilleur',
      definitionPt: 'objeto redondo de metal dado ao melhor',
      translationPt: 'medalha', english: 'medal', gender: 'f', topics: ['sports'],
      examples: [
        x('La ____ pèse un demi-kilo.', 'médaille', 'A medalha pesa meio quilo.'),
        x('Il mord sa ____ pour la photo.', 'médaille', 'Ele morde a medalha para a foto.'),
        x('Trois ____ en un jour !', 'médailles', 'Três medalhas em um dia!'),
      ],
      explanation: {
        lead: 'Bronze, prata, ouro: **bronze**, **argent**, **or**.',
        blocks: [
          block('O outro lado', 'Nem tudo é bom.', [
            ['le revers de la **médaille**', 'o outro lado da moeda'],
          ]),
        ],
      },
    }),
    s('podium', 'noun', {
      definition: 'petite scène pour les trois premiers',
      definitionPt: 'pequeno palco para os três primeiros',
      translationPt: 'pódio', english: 'podium', gender: 'm', topics: ['sports'],
      examples: [
        x('Il pleure sur le ____.', 'podium', 'Ele chora no pódio.'),
        x('Sa sœur est montée sur le ____ aussi.', 'podium', 'A irmã dele também subiu ao pódio.', 'pc'),
        x('Le ____ est trop haut pour elle.', 'podium', 'O pódio é alto demais para ela.'),
      ],
      explanation: {
        lead: 'O "-um" soa "óm": "pô-dióm", como em **album** e **aquarium**.',
        blocks: [
          block('-um', 'Palavras do latim.', [
            ['un aquari**um**', 'um aquário'],
          ]),
        ],
      },
    }),
    s('record', 'noun', {
      definition: 'meilleur résultat jamais obtenu',
      definitionPt: 'melhor resultado já obtido',
      translationPt: 'recorde', english: 'record', gender: 'm', topics: ['sports'],
      examples: [
        x('Elle bat le ____ du monde.', 'record', 'Ela bate o recorde mundial.'),
        x('Un ____ de chaleur, encore.', 'record', 'Um recorde de calor, mais um.'),
        x('Ses ____ datent de 1988.', 'records', 'Os recordes dele são de 1988.'),
      ],
      explanation: {
        lead: 'Como nós, **battre un record**. O "d" é mudo.',
        blocks: [
          block('Num tempo recorde', 'Vem depois do nome.', [
            ['en un temps **record**', 'em tempo recorde'],
          ]),
        ],
      },
    }),
    s('stade', 'noun', {
      definition: 'grand lieu pour le sport ; aussi, étape',
      definitionPt: 'grande lugar para o esporte; também, etapa',
      translationPt: 'estádio, estágio', english: 'stadium', gender: 'm', topics: ['sports', 'places'],
      examples: [
        x('Le ____ est plein à craquer.', 'stade', 'O estádio está lotado.'),
        x('On court autour du ____.', 'stade', 'A gente corre em volta do estádio.'),
        x("À ce ____, je préfère m'asseoir.", 'stade', 'A esta altura, prefiro me sentar.'),
      ],
      explanation: {
        lead: 'Estágio na empresa é outra coisa: **un stage**!',
        blocks: [
          block('Uma letra', 'Cuidado.', [
            ['un **stage** en entreprise', 'um estágio numa empresa'],
          ]),
        ],
      },
    }),
    s('compétition', 'noun', {
      definition: 'épreuve entre plusieurs sportifs ou équipes',
      definitionPt: 'prova entre vários esportistas ou equipes',
      translationPt: 'competição', english: 'competition', gender: 'f', topics: ['sports'],
      examples: [
        x('La ____ est ouverte à tous.', 'compétition', 'A competição é aberta a todos.'),
        x('Il adore la ____, même au petit-déjeuner.', 'compétition', 'Ele adora competição, até no café da manhã.'),
        x('Entre deux ____, elle tricote.', 'compétitions', 'Entre duas competições, ela faz tricô.'),
      ],
      explanation: {
        lead: 'Soa "kõ-pê-ti-ssiõ": quatro letras "ti" e um "s".',
        blocks: [
          block('Empresas', 'Outro tipo de disputa.', [
            ['la **concurrence** entre magasins', 'a concorrência entre lojas'],
          ]),
        ],
      },
    }),
    s('arbitre', 'noun', {
      definition: 'personne qui fait respecter les règles du jeu',
      definitionPt: 'pessoa que faz respeitar as regras do jogo',
      translationPt: 'árbitro, juiz', english: 'referee', gender: 'm', topics: ['sports', 'people'],
      examples: [
        x("L'____ a oublié son sifflet.", 'arbitre', 'O juiz esqueceu o apito.', 'pc'),
        x("On n'insulte pas l'____ !", 'arbitre', 'Não se xinga o juiz!'),
        x('Les ____ courent autant que les joueurs.', 'arbitres', 'Os árbitros correm tanto quanto os jogadores.'),
      ],
      explanation: {
        lead: 'No tribunal é **un juge**; no campo, **un arbitre**.',
        blocks: [
          block('Filosofia', 'Outra expressão.', [
            ['le libre **arbitre**', 'o livre-arbítrio'],
          ]),
        ],
      },
    }),
    s('piscine', 'noun', {
      definition: 'bassin pour nager',
      definitionPt: 'tanque para nadar',
      translationPt: 'piscina', english: 'swimming pool', gender: 'f', topics: ['sports', 'places'],
      examples: [
        x('La ____ est chauffée, enfin, un peu.', 'piscine', 'A piscina é aquecida, quer dizer, um pouco.'),
        x('Ils plongent dans la ____ à six heures.', 'piscine', 'Eles mergulham na piscina às seis.'),
        x('Les ____ ferment en août, bizarre.', 'piscines', 'As piscinas fecham em agosto, que estranho.'),
      ],
      explanation: {
        lead: '"sc" soa "s": "pi-ssin". Dentro há **pisc-**, o peixe do latim.',
        blocks: [
          block('Touca', 'Obrigatória na França.', [
            ['un **bonnet** de bain', 'uma touca de natação'],
          ]),
        ],
      },
    }),
    s('judo', 'noun', {
      definition: 'sport de combat japonais',
      definitionPt: 'esporte de combate japonês',
      translationPt: 'judô', english: 'judo', gender: 'm', topics: ['sports'],
      examples: [
        x('Elle est ceinture noire de ____.', 'judo', 'Ela é faixa preta de judô.'),
        x('Le ____ apprend à tomber.', 'judo', 'O judô ensina a cair.'),
        x('On fait du ____ sur le sable.', 'judo', 'A gente pratica judô na areia.'),
      ],
      explanation: {
        lead: '**Faire du judo**. A França é uma potência no esporte.',
        blocks: [
          block('Quem pratica', 'Homem ou mulher.', [
            ['un **judoka**, une **judoka**', 'um judoca, uma judoca'],
          ]),
        ],
      },
    }),
    s('escrime', 'noun', {
      definition: 'sport avec une épée légère',
      definitionPt: 'esporte com uma espada leve',
      translationPt: 'esgrima', english: 'fencing', gender: 'f', topics: ['sports'],
      examples: [
        x("L'____ demande de la vitesse.", 'escrime', 'A esgrima exige velocidade.'),
        x("Ils se sont connus à un cours d'____.", 'escrime', 'Eles se conheceram numa aula de esgrima.', 'pc'),
        x("Elle fait de l'____ avec une baguette.", 'escrime', 'Ela faz esgrima com uma baguete.'),
      ],
      explanation: {
        lead: 'Os árbitros de esgrima falam francês no mundo inteiro: **En garde ! Allez !**',
        blocks: [
          block('As ordens', 'Iguais em Tóquio e em Paris.', [
            ['en **garde** ! Prêts ? Allez !', 'em guarda! Prontos? Já!'],
          ]),
        ],
      },
    }),
    s('marathon', 'noun', {
      definition: 'course à pied de quarante-deux kilomètres',
      definitionPt: 'corrida a pé de quarenta e dois quilômetros',
      translationPt: 'maratona', english: 'marathon', gender: 'm', topics: ['sports'],
      examples: [
        x('Il court le ____ en costume de canard.', 'marathon', 'Ele corre a maratona fantasiado de pato.'),
        x('Mon premier ____ a duré six heures.', 'marathon', 'A minha primeira maratona durou seis horas.', 'pc'),
        x('Les ____ se préparent en hiver.', 'marathons', 'As maratonas se preparam no inverno.'),
      ],
      explanation: {
        lead: 'Masculino, ao contrário do português. Também de séries!',
        blocks: [
          block('No sofá', 'Sem suar.', [
            ['un **marathon** de films', 'uma maratona de filmes'],
          ]),
        ],
      },
    }),
    s('sprint', 'noun', {
      definition: "dernière partie très rapide d'une course",
      definitionPt: 'última parte muito rápida de uma corrida',
      translationPt: 'arrancada, tiro curto', english: 'sprint', gender: 'm', topics: ['sports'],
      examples: [
        x('Tout se joue au ____.', 'sprint', 'Tudo se decide na arrancada final.'),
        x('Quel ____ pour attraper le bus !', 'sprint', 'Que corrida para pegar o ônibus!'),
        x('Il fait dix ____ chaque matin.', 'sprints', 'Ele faz dez tiros toda manhã.'),
      ],
      explanation: {
        lead: 'Do inglês, com o "t" bem dito.',
        blocks: [
          block('Reta final', 'Do trabalho também.', [
            ['la dernière ligne **droite**', 'a reta final'],
          ]),
        ],
      },
    }),
    s('relais', 'noun', {
      definition: "course où l'on passe un bâton ; aussi, remplacement",
      definitionPt: 'corrida em que se passa um bastão; também, substituição',
      translationPt: 'revezamento', english: 'relay', gender: 'm', topics: ['sports'],
      examples: [
        x('On a perdu au ____ : le bâton est tombé !', 'relais', 'Perdemos no revezamento: o bastão caiu!', 'pc'),
        x('Je conduis, puis tu prends le ____.', 'relais', 'Eu dirijo, depois você assume.'),
        x('Le ____ quatre fois cent mètres.', 'relais', 'O revezamento quatro por cem metros.'),
      ],
      explanation: {
        lead: '**Prendre le relais**: assumir o lugar de quem cansou.',
        blocks: [
          block('Parada antiga', 'Onde se trocavam os cavalos.', [
            ['un **relais** de poste', 'uma estalagem de correio'],
          ]),
        ],
      },
    }),
    s('haltère', 'noun', {
      definition: 'barre lourde pour les bras',
      definitionPt: 'barra pesada para os braços',
      translationPt: 'haltere', english: 'dumbbell', gender: 'm', topics: ['sports'],
      examples: [
        x('Il lève un ____ de vingt kilos.', 'haltère', 'Ele levanta um haltere de vinte quilos.'),
        x('Mes ____ servent à bloquer la porte.', 'haltères', 'Os meus halteres servem para segurar a porta.'),
        x('Pose cet ____, tu vas te faire mal !', 'haltère', 'Largue esse haltere, você vai se machucar!', 'i'),
      ],
      explanation: {
        lead: 'Masculino, apesar do "-e". "H" mudo: **l\'haltère**.',
        blocks: [
          block('O esporte', 'Força bruta.', [
            ["l'**haltérophilie**", 'o halterofilismo'],
          ]),
        ],
      },
    }),
    s('plongeon', 'noun', {
      definition: "saut dans l'eau, la tête la première",
      definitionPt: 'salto na água, de cabeça',
      translationPt: 'mergulho, salto', english: 'dive', gender: 'm', topics: ['sports'],
      examples: [
        x('Son ____ a mouillé tout le jury.', 'plongeon', 'O mergulho dele molhou o júri todo.', 'pc'),
        x('Un ____ de dix mètres, les yeux fermés.', 'plongeon', 'Um salto de dez metros, de olhos fechados.'),
        x('Les ____ sont interdits ici.', 'plongeons', 'Os mergulhos são proibidos aqui.'),
      ],
      explanation: {
        lead: 'Mergulho com tanque é **la plongée**; o salto, **le plongeon**.',
        blocks: [
          block('Dois mergulhos', 'Fundo ou salto.', [
            ['la **plongée** sous-marine', 'o mergulho submarino'],
          ]),
        ],
      },
    }),
    s('muscle', 'noun', {
      definition: 'partie du corps qui fait bouger',
      definitionPt: 'parte do corpo que faz mexer',
      translationPt: 'músculo', english: 'muscle', gender: 'm', topics: ['health', 'sports'],
      examples: [
        x("J'ai mal à des ____ inconnus.", 'muscles', 'Estou com dor em músculos desconhecidos.'),
        x('Le cœur est un ____.', 'muscle', 'O coração é um músculo.'),
        x('Il montre ses ____ à la glace.', 'muscles', 'Ele mostra os músculos ao espelho.'),
      ],
      explanation: {
        lead: 'Soa "müskl": o "c" se ouve.',
        blocks: [
          block('Dor do dia seguinte', 'O preço.', [
            ["j'ai des **courbatures**", 'estou com dor muscular'],
          ]),
        ],
      },
    }),
    s('performance', 'noun', {
      definition: 'résultat obtenu dans une épreuve',
      definitionPt: 'resultado obtido numa prova',
      translationPt: 'desempenho', english: 'performance', gender: 'f', topics: ['sports', 'work'],
      examples: [
        x('Quelle ____ à quatre-vingts ans !', 'performance', 'Que desempenho aos oitenta anos!'),
        x("Ses ____ s'améliorent.", 'performances', 'Os desempenhos dela melhoram.'),
        x("La ____ de l'équipe a déçu.", 'performance', 'O desempenho da equipe decepcionou.', 'pc'),
      ],
      explanation: {
        lead: 'Soa quase tudo: "pér-fór-mãss".',
        blocks: [
          block('O adjetivo', 'Para pessoa e máquina.', [
            ['un moteur **performant**', 'um motor de alto desempenho'],
          ]),
        ],
      },
    }),
    s('revanche', 'noun', {
      definition: 'nouvelle partie pour le perdant',
      definitionPt: 'nova partida para o perdedor',
      translationPt: 'revanche', english: 'rematch', gender: 'f', topics: ['sports'],
      examples: [
        x('Je veux ma ____ !', 'revanche', 'Quero a minha revanche!'),
        x('La ____ aura lieu dimanche.', 'revanche', 'A revanche será no domingo.', 'f'),
        x('Il a pris sa ____ sur la vie.', 'revanche', 'Ele deu a volta por cima na vida.', 'pc'),
      ],
      explanation: {
        lead: 'Você já conhece **en revanche** e **à charge de revanche**.',
        blocks: [
          block('Três caras', 'Uma só palavra.', [
            ['la **belle**', 'a negra, o desempate'],
          ]),
        ],
      },
    }),
    s('olympique', 'adjective', {
      definition: 'des Jeux qui ont lieu tous les quatre ans',
      definitionPt: 'dos Jogos que acontecem a cada quatro anos',
      translationPt: 'olímpico', english: 'Olympic', topics: ['sports'],
      examples: [
        x('Le musée ____ est au bord du lac.', 'olympique', 'O museu olímpico fica à beira do lago.'),
        x('Une piscine ____ fait cinquante mètres.', 'olympique', 'Uma piscina olímpica tem cinquenta metros.'),
        x('Les anneaux ____ sont cinq.', 'olympiques', 'Os anéis olímpicos são cinco.'),
      ],
      explanation: {
        lead: '**Les Jeux olympiques**, ou **les JO**: "ji-ô".',
        blocks: [
          block('A sigla', 'Todo mundo diz assim.', [
            ["les **JO** d'hiver", 'as Olimpíadas de Inverno'],
          ]),
        ],
      },
    }),
    s('discipline', 'noun', {
      definition: "règles qu'on suit ; aussi, sorte de sport",
      definitionPt: 'regras que se seguem; também, tipo de esporte',
      translationPt: 'disciplina, modalidade', english: 'discipline', gender: 'f', topics: ['sports', 'work'],
      examples: [
        x('Il manque de ____ le lundi.', 'discipline', 'Falta disciplina a ele na segunda.'),
        x('Quarante ____ cette année.', 'disciplines', 'Quarenta modalidades este ano.'),
        x('La ____ commence au réveil.', 'discipline', 'A disciplina começa ao acordar.'),
      ],
      explanation: {
        lead: '"sc" soa "s": "di-ssi-plin".',
        blocks: [
          block('O adjetivo', 'Elogio de treinador.', [
            ['une élève **disciplinée**', 'uma aluna disciplinada'],
          ]),
        ],
      },
    }),
    s('dopage', 'noun', {
      definition: 'fait de prendre des produits interdits pour gagner',
      definitionPt: 'fato de tomar produtos proibidos para ganhar',
      translationPt: 'doping', english: 'doping', gender: 'm', topics: ['sports', 'health'],
      examples: [
        x('Le ____ a détruit sa carrière.', 'dopage', 'O doping destruiu a carreira dele.', 'pc'),
        x('Un test de ____ à cinq heures du matin.', 'dopage', 'Um teste de doping às cinco da manhã.'),
        x("Du café, ce n'est pas du ____ !", 'dopage', 'Café não é doping!'),
      ],
      explanation: {
        lead: '**-age** faz nome masculino a partir do verbo: **doper**, **dopage**.',
        blocks: [
          block('-age', 'O molde.', [
            ['laver, le lav**age**', 'lavar, a lavagem'],
          ]),
        ],
      },
    }),
    s('endurant', 'adjective', {
      definition: 'qui peut faire un effort très long',
      definitionPt: 'que consegue fazer um esforço muito longo',
      translationPt: 'resistente', english: 'tireless', topics: ['sports', 'descriptions'],
      examples: [
        x('Ce bus est lent, mais ____.', 'endurant', 'Este micro-ônibus é lento, mas resistente.'),
        x('Une coureuse très ____.', 'endurante', 'Uma corredora muito resistente.'),
        x('Les ânes sont ____.', 'endurants', 'Os burros são resistentes.'),
      ],
      explanation: {
        lead: 'O nome é **l\'endurance**. Como **dur**, a raiz é "durar".',
        blocks: [
          block('O nome', 'Fôlego de sobra.', [
            ["une course d'**endurance**", 'uma corrida de resistência'],
          ]),
        ],
      },
    }),
    s('musclé', 'adjective', {
      definition: 'qui a le corps fort et ferme',
      definitionPt: 'que tem o corpo forte e firme',
      translationPt: 'musculoso', english: 'muscular', topics: ['descriptions', 'health'],
      examples: [
        x('Le nageur est très ____.', 'musclé', 'O nadador é muito musculoso.'),
        x('Elle a les jambes ____.', 'musclées', 'Ela tem pernas musculosas.'),
        x('Un débat un peu ____, ce soir.', 'musclé', 'Um debate um pouco agressivo, esta noite.'),
      ],
      explanation: {
        lead: 'Uma conversa **musclée** é dura, quase uma briga.',
        blocks: [
          block('Fortinho', 'Gíria.', [
            ['il est **costaud**', 'ele é parrudo'],
          ]),
        ],
      },
    }),
    s('imbattable', 'adjective', {
      definition: "qu'on ne peut pas vaincre",
      definitionPt: 'que não se pode vencer',
      translationPt: 'imbatível', english: 'unbeatable', topics: ['descriptions', 'sports'],
      examples: [
        x('Ma grand-mère est ____ aux cartes.', 'imbattable', 'A minha avó é imbatível nas cartas.'),
        x('Des prix ____ !', 'imbattables', 'Preços imbatíveis!'),
        x('Il se croit ____.', 'imbattable', 'Ele se acha imbatível.'),
      ],
      explanation: {
        lead: '**im** + **battre** + **able**.',
        blocks: [
          block('O verbo', 'Está no meio.', [
            ['**battre** un adversaire', 'vencer um adversário'],
          ]),
        ],
      },
    }),
    s('favori', 'adjective', {
      definition: "qu'on préfère ; aussi, qui a le plus de chances de gagner",
      definitionPt: 'que se prefere; também, que tem mais chances de ganhar',
      translationPt: 'favorito', english: 'favorite', topics: ['descriptions', 'sports'],
      synonyms: { préféré: 'preferido' },
      examples: [
        x("C'est ma chanson ____.", 'favorite', 'É a minha canção favorita.'),
        x('Mon sport ____ : regarder les autres.', 'favori', 'O meu esporte favorito: olhar os outros.'),
        x('Les équipes ____ ont perdu.', 'favorites', 'As equipes favoritas perderam.', 'pc'),
      ],
      explanation: {
        lead: 'Feminino **favorite**, com um "t" que aparece do nada.',
        blocks: [
          block('Na internet', 'A estrelinha.', [
            ['ajouter aux **favoris**', 'adicionar aos favoritos'],
          ]),
        ],
      },
    }),
    s('moyenne', 'noun', {
      definition: 'chiffre au milieu de plusieurs résultats',
      definitionPt: 'número no meio de vários resultados',
      translationPt: 'média', english: 'average', gender: 'f', topics: ['descriptions', 'work'],
      examples: [
        x('En ____, il court une heure.', 'moyenne', 'Em média, ele corre uma hora.'),
        x("J'ai eu la ____, ouf !", 'moyenne', 'Consegui a média, ufa!', 'pc'),
        x('Ses ____ baissent au printemps.', 'moyennes', 'As médias dele caem na primavera.'),
      ],
      explanation: {
        lead: 'Na escola francesa a nota vai até 20, e a média é 10.',
        blocks: [
          block('Nota francesa', 'De zero a vinte.', [
            ['**dix** sur vingt', 'dez de vinte'],
          ]),
        ],
      },
    }),
    s('chronomètre', 'noun', {
      definition: 'montre qui mesure un temps court',
      definitionPt: 'relógio que mede um tempo curto',
      translationPt: 'cronômetro', english: 'stopwatch', gender: 'm', topics: ['sports', 'time'],
      examples: [
        x('Le ____ ne ment pas.', 'chronomètre', 'O cronômetro não mente.'),
        x('Elle regarde son ____ même au restaurant.', 'chronomètre', 'Ela olha o cronômetro até no restaurante.'),
        x('Deux ____, deux temps différents.', 'chronomètres', 'Dois cronômetros, dois tempos diferentes.'),
      ],
      explanation: {
        lead: 'Na fala, vira **le chrono**. O "ch" soa "k".',
        blocks: [
          block('Curto', 'Como diz o treinador.', [
            ['top **chrono** !', 'valendo!'],
          ]),
        ],
      },
    }),
    s('élan', 'noun', {
      definition: "mouvement avant de sauter ou d'agir",
      definitionPt: 'movimento antes de saltar ou de agir',
      translationPt: 'impulso, embalo', english: 'momentum', gender: 'm', topics: ['sports', 'actions'],
      examples: [
        x('Prends ton ____ et saute !', 'élan', 'Tome impulso e pule!', 'i'),
        x('Il a perdu son ____ en regardant la foule.', 'élan', 'Ele perdeu o embalo ao olhar para a multidão.', 'pc'),
        x('Un ____ de générosité, ça surprend.', 'élan', 'Um impulso de generosidade, isso surpreende.'),
      ],
      explanation: {
        lead: 'Também é um animal: o alce! Mesma escrita, mesmo som.',
        blocks: [
          block('Impulso ou bicho', 'No Canadá, cuidado na estrada.', [
            ['un **élan** traverse la route', 'um alce atravessa a estrada'],
          ]),
        ],
      },
    }),
    s('battu', 'adjective', {
      definition: "qui n'a pas gagné ; aussi, frappé",
      definitionPt: 'que não ganhou; também, batido',
      translationPt: 'derrotado, batido', english: 'beaten', topics: ['descriptions', 'sports'],
      antonym: ['vainqueur', 'vencedor'],
      examples: [
        x("L'équipe ____ offre le dîner.", 'battue', 'A equipe derrotada paga o jantar.'),
        x('Je ne me sens pas ____.', 'battu', 'Não me sinto derrotado.'),
        x('Des œufs ____ avec du sucre.', 'battus', 'Ovos batidos com açúcar.'),
      ],
      explanation: {
        lead: 'Particípio de **battre**. Terra batida, ovo batido, time batido.',
        blocks: [
          block('Roland-Garros', 'O chão laranja.', [
            ['la terre **battue**', 'o saibro'],
          ]),
        ],
      },
    }),
    s('rival', 'noun', {
      definition: 'personne qui veut la même chose que vous',
      definitionPt: 'pessoa que quer a mesma coisa que você',
      translationPt: 'rival', english: 'rival', gender: 'm', topics: ['people', 'sports'],
      examples: [
        x('Mon ____ est aussi mon voisin.', 'rival', 'O meu rival é também meu vizinho.'),
        x('Les deux ____ boivent une bière ensemble.', 'rivaux', 'Os dois rivais tomam uma cerveja juntos.'),
        x("Elle n'a plus de ____.", 'rivales', 'Ela não tem mais rivais.'),
      ],
      explanation: {
        lead: 'Plural **rivaux**, feminino **rivale**.',
        blocks: [
          block('Sem igual', 'Elogio.', [
            ['une cuisine sans **rivale**', 'uma cozinha sem rival'],
          ]),
        ],
      },
    }),
    s('concurrent', 'noun', {
      definition: 'personne qui participe à la même épreuve',
      definitionPt: 'pessoa que participa da mesma prova',
      translationPt: 'concorrente', english: 'competitor', gender: 'm', topics: ['sports', 'work'],
      examples: [
        x('Un ____ a pris un taxi !', 'concurrent', 'Um concorrente pegou um táxi!', 'pc'),
        x('Les ____ se saluent.', 'concurrents', 'Os concorrentes se cumprimentam.'),
        x("Le magasin d'en face est notre ____.", 'concurrent', 'A loja da frente é nossa concorrente.'),
      ],
      explanation: {
        lead: 'Vale para corrida e para comércio.',
        blocks: [
          block('Preço baixo', 'Na publicidade.', [
            ['un prix **concurrentiel**', 'um preço competitivo'],
          ]),
        ],
      },
    }),
    s('échauffement', 'noun', {
      definition: 'exercices faits avant le sport',
      definitionPt: 'exercícios feitos antes do esporte',
      translationPt: 'aquecimento', english: 'warm-up', gender: 'm', topics: ['sports'],
      examples: [
        x("L'____ m'a déjà fatigué.", 'échauffement', 'O aquecimento já me cansou.', 'pc'),
        x("Pas d'____, pas de course !", 'échauffement', 'Sem aquecimento, nada de corrida!'),
        x('Des ____ à six heures du matin.', 'échauffements', 'Aquecimentos às seis da manhã.'),
      ],
      explanation: {
        lead: "Do verbo **s'échauffer**. O do planeta é **le réchauffement**.",
        blocks: [
          block('Dois aquecimentos', 'Corpo ou clima.', [
            ['le **réchauffement** climatique', 'o aquecimento global'],
          ]),
        ],
      },
    }),
    s('vestiaire', 'noun', {
      definition: "pièce où l'on change de vêtements",
      definitionPt: 'sala onde se troca de roupa',
      translationPt: 'vestiário', english: 'locker room', gender: 'm', topics: ['sports', 'places'],
      examples: [
        x('Le ____ sent la chaussette.', 'vestiaire', 'O vestiário cheira a meia.'),
        x('On chante dans les ____.', 'vestiaires', 'A gente canta nos vestiários.'),
        x('Laissez votre manteau au ____.', 'vestiaire', 'Deixe o casaco na chapelaria.', 'i'),
      ],
      explanation: {
        lead: 'No teatro, é onde se deixa o casaco.',
        blocks: [
          block('Orgulho de lado', 'Sentido figurado.', [
            ['laisser son orgueil au **vestiaire**', 'deixar o orgulho do lado de fora'],
          ]),
        ],
      },
    }),
    s('licence', 'noun', {
      definition: 'carte pour faire un sport ; aussi, diplôme',
      definitionPt: 'carteirinha para praticar um esporte; também, diploma',
      translationPt: 'carteirinha, licenciatura', english: 'license', gender: 'f', topics: ['sports', 'work'],
      examples: [
        x('Il me faut une ____ pour nager ici.', 'licence', 'Preciso de uma carteirinha para nadar aqui.'),
        x('Elle a une ____ de français.', 'licence', 'Ela tem graduação em francês.'),
        x('Le club vend des ____ à la journée.', 'licences', 'O clube vende carteirinhas por dia.'),
      ],
      explanation: {
        lead: 'Na universidade francesa, **la licence** são os três primeiros anos.',
        blocks: [
          block('A escada', 'Depois dela.', [
            ['**licence**, master, doctorat', 'graduação, mestrado, doutorado', 'lisɑ̃s mastɛʁ dɔktɔʁa'],
          ]),
        ],
      },
    }),
    s('haleine', 'noun', {
      definition: 'air qui sort de la bouche',
      definitionPt: 'ar que sai da boca',
      translationPt: 'hálito, fôlego', english: 'breath', gender: 'f', topics: ['health'],
      examples: [
        x('Mon chien a mauvaise ____.', 'haleine', 'O meu cachorro tem mau hálito.'),
        x("Je suis hors d'____ !", 'haleine', 'Estou sem fôlego!'),
        x('Un travail de longue ____.', 'haleine', 'Um trabalho de longo fôlego.'),
      ],
      explanation: {
        lead: "Você viu **à bout de souffle**; **hors d'haleine** é o mesmo.",
        blocks: [
          block('Suspense', 'Filme bom.', [
            ['tenir en **haleine**', 'manter em suspense'],
          ]),
        ],
      },
    }),
    s('surpasser', 'verb', {
      definition: 'faire mieux que les autres',
      definitionPt: 'fazer melhor que os outros',
      translationPt: 'superar', english: 'to surpass', topics: ['actions', 'sports'],
      examples: [
        x("Tu t'es ____, ce gâteau est divin !", 'surpassé', 'Você se superou, este bolo está divino!', 'pc'),
        x('Elle veut ____ sa sœur.', 'surpasser', 'Ela quer superar a irmã.', 'inf'),
        x('Il ____ tous ses rivaux.', 'surpasse', 'Ele supera todos os rivais.'),
      ],
      explanation: {
        lead: 'Com **se**, é superar a si mesmo: o melhor elogio.',
        blocks: [
          block('Sinônimo', 'Bem parecido.', [
            ['se **dépasser**', 'superar os próprios limites'],
          ]),
        ],
      },
    }),
    s('persister', 'verb', {
      definition: 'continuer malgré les difficultés',
      definitionPt: 'continuar apesar das dificuldades',
      translationPt: 'persistir', english: 'to persist', topics: ['actions'],
      examples: [
        x('La douleur ____.', 'persiste', 'A dor persiste.'),
        x('Je ____ et je signe !', 'persiste', 'Repito e confirmo!'),
        x('Si la fièvre ____, appelle-moi.', 'persistait', 'Se a febre persistisse, me ligue.', 'im'),
      ],
      explanation: {
        lead: '**Je persiste et signe** é a fórmula de quem não volta atrás.',
        blocks: [
          block('Dela vem...', 'O adjetivo.', [
            ['une odeur **persistante**', 'um cheiro persistente'],
          ]),
        ],
      },
    }),
    s('soutenu', 'adjective', {
      definition: 'qui dure avec force ; aussi, très soigné',
      definitionPt: 'que dura com força; também, muito cuidado',
      translationPt: 'intenso, constante, formal', english: 'sustained', topics: ['descriptions', 'communication'],
      examples: [
        x('Un rythme ____ pendant deux heures.', 'soutenu', 'Um ritmo intenso durante duas horas.'),
        x('Il parle dans une langue ____.', 'soutenue', 'Ele fala numa linguagem formal.'),
        x('Merci pour vos efforts ____.', 'soutenus', 'Obrigado pelos seus esforços constantes.'),
      ],
      explanation: {
        lead: 'Nos dicionários, **soutenu** marca palavra formal; **familier**, a de casa.',
        blocks: [
          block('Na página do dicionário', 'Os três andares.', [
            ['familier, courant, **soutenu**', 'informal, corrente, formal'],
          ]),
        ],
      },
    }),
    s('physique', 'adjective', {
      definition: 'du corps',
      definitionPt: 'do corpo',
      translationPt: 'físico', english: 'physical', topics: ['health', 'descriptions'],
      antonym: ['mental', 'mental'],
      examples: [
        x('Un métier très ____.', 'physique', 'Uma profissão muito física.'),
        x("L'éducation ____ me faisait peur.", 'physique', 'A educação física me dava medo.', 'im'),
        x('Des exercices ____ tous les jours.', 'physiques', 'Exercícios físicos todos os dias.'),
      ],
      explanation: {
        lead: '**Le physique** é a aparência; **la physique**, a ciência!',
        blocks: [
          block('Aparência ou ciência', 'O artigo decide.', [
            ['la **physique**', 'a física (ciência)'],
          ]),
        ],
      },
    }),
    s('mental', 'adjective', {
      definition: "de l'esprit",
      definitionPt: 'da mente',
      translationPt: 'mental', english: 'mental', topics: ['health', 'descriptions'],
      antonym: ['physique', 'físico'],
      examples: [
        x("C'est un blocage ____.", 'mental', 'É um bloqueio mental.'),
        x('La force ____ fait la différence.', 'mentale', 'A força mental faz a diferença.'),
        x('Les efforts ____ donnent faim.', 'mentaux', 'Os esforços mentais dão fome.'),
      ],
      explanation: {
        lead: 'Como nome, **le mental** é a força da cabeça de um atleta.',
        blocks: [
          block('Conta de cabeça', 'Sem calculadora.', [
            ['le calcul **mental**', 'o cálculo mental'],
          ]),
        ],
      },
    }),
    s('concourir', 'verb', {
      definition: 'participer à une épreuve pour gagner',
      definitionPt: 'participar de uma prova para ganhar',
      translationPt: 'concorrer, competir', english: 'to compete', topics: ['actions', 'sports'],
      examples: [
        x('Il ____ pour le Brésil.', 'concourt', 'Ele compete pelo Brasil.'),
        x('Elle a ____ avec une cheville tordue.', 'concouru', 'Ela competiu com o tornozelo torcido.', 'pc'),
        x('Cent villes veulent ____.', 'concourir', 'Cem cidades querem concorrer.', 'inf'),
      ],
      explanation: {
        lead: "Igual a **courir**: **je concours**, **j'ai concouru**.",
        blocks: [
          block('O nome', 'De beleza ou de emprego público.', [
            ['un **concours**', 'um concurso'],
          ]),
        ],
      },
    }),
    s('qualifier', 'verb', {
      definition: 'donner le droit de continuer une compétition ; aussi, décrire',
      definitionPt: 'dar o direito de continuar numa competição; também, descrever',
      translationPt: 'classificar, qualificar', english: 'to qualify', topics: ['actions', 'sports'],
      antonym: ['éliminer', 'eliminar'],
      examples: [
        x('On est ____ !', 'qualifiés', 'Estamos classificados!', 'pc'),
        x('Ce but ____ la Belgique.', 'qualifie', 'Este gol classifica a Bélgica.'),
        x('Comment ____ cette soupe ?', 'qualifier', 'Como qualificar esta sopa?', 'inf'),
      ],
      explanation: {
        lead: '**Se qualifier pour la finale**: classificar-se.',
        blocks: [
          block('Quem não passa', 'O outro lado.', [
            ['ils sont **éliminés**', 'eles estão eliminados'],
          ]),
        ],
      },
    }),
    s('inférieur', 'adjective', {
      definition: 'plus bas ou moins bon',
      definitionPt: 'mais baixo ou menos bom',
      translationPt: 'inferior', english: 'lower, inferior', topics: ['descriptions'],
      antonym: ['supérieur', 'superior'],
      examples: [
        x('Ton temps est ____ au mien.', 'inférieur', 'O seu tempo é inferior ao meu.'),
        x('La lèvre ____ tremble.', 'inférieure', 'O lábio inferior treme.'),
        x('Ils nous croient ____, tant mieux !', 'inférieurs', 'Eles acham que somos inferiores, melhor ainda!'),
      ],
      explanation: {
        lead: 'Pede **à**: **inférieur à**. O sinal "<" se lê assim!',
        blocks: [
          block('Na matemática', 'Dois é menor que três.', [
            ['deux est **inférieur** à trois', 'dois é menor que três'],
          ]),
        ],
      },
    }),
    s('cerveau', 'noun', {
      definition: 'organe qui sert à penser',
      definitionPt: 'órgão que serve para pensar',
      translationPt: 'cérebro', english: 'brain', gender: 'm', topics: ['health'],
      examples: [
        x('Mon ____ est encore au lit.', 'cerveau', 'O meu cérebro ainda está na cama.'),
        x('Le ____ adore le sucre.', 'cerveau', 'O cérebro adora açúcar.'),
        x("Deux ____ valent mieux qu'un.", 'cerveaux', 'Dois cérebros valem mais que um.'),
      ],
      explanation: {
        lead: 'O chefe do plano também: **le cerveau de la bande**.',
        blocks: [
          block('Lavagem', 'Igual ao português.', [
            ['un lavage de **cerveau**', 'uma lavagem cerebral'],
          ]),
        ],
      },
    }),
    s('encourager', 'verb', {
      definition: "donner du courage à quelqu'un",
      definitionPt: 'dar coragem a alguém',
      translationPt: 'incentivar, torcer por', english: 'to encourage', topics: ['actions', 'feelings'],
      antonym: ['décourager', 'desanimar'],
      examples: [
        x('La foule ____ le dernier.', 'encourage', 'A multidão torce pelo último.'),
        x("Merci de m'avoir ____.", 'encouragé', 'Obrigado por me incentivar.', 'pc'),
        x("Viens m'____ demain !", 'encourager', 'Venha torcer por mim amanhã!', 'inf'),
      ],
      explanation: {
        lead: 'O grito é **Allez !** ou **Allez les Bleus !**',
        blocks: [
          block('Na torcida', 'O grito da seleção francesa.', [
            ['**allez** les Bleus !', 'vai, França!'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Allez, courage !', {
      definition: "pour donner de la force à quelqu'un",
      definitionPt: 'O último corredor passa, vermelho feito um tomate.',
      translationPt: 'vamos, força!', english: 'Come on, keep it up!', topics: ['sports', 'feelings'],
      example: { text: 'Plus que cent mètres. Allez, ____ !', answer: 'courage', wrong: ['courageux', 'encourage', 'courant'], pt: 'Só mais cem metros. Vamos, força!' },
      explanation: {
        lead: 'Serve para corrida, prova e segunda-feira.',
        blocks: [
          block('Boa sorte', 'Na despedida.', [
            ['bon **courage** !', 'força! boa sorte!'],
          ]),
        ],
      },
    }),
    p('Mouiller le maillot', {
      definition: 'faire de vrais efforts',
      definitionPt: 'Ele correu os noventa minutos e saiu carregado.',
      translationPt: 'suar a camisa', english: "To put one's back into it", topics: ['sports'],
      example: { text: 'Il a perdu, mais il a voulu mouiller le ____.', answer: 'maillot', wrong: ['maillots', 'médaille', 'maillon'], pt: 'Ele perdeu, mas quis suar a camisa.' },
      explanation: {
        lead: '**Maillot** é a camisa do time e também o traje de banho.',
        blocks: [
          block('Na praia', 'O mesmo nome.', [
            ['un **maillot** de bain', 'um traje de banho'],
          ]),
        ],
      },
    }),
    p('Avoir un coup de pompe', {
      definition: 'se sentir soudain très fatigué',
      definitionPt: 'São três da tarde, e as pernas não respondem.',
      translationPt: 'bater o cansaço', english: 'To hit the wall', topics: ['health'],
      example: { text: "J'ai un gros coup de ____ après le déjeuner.", answer: 'pompe', wrong: ['pompes', 'pomme', 'bombe'], pt: 'Bate um cansaço enorme depois do almoço.' },
      explanation: {
        lead: 'Uma bomba que tira o ar de você, em vez de pôr.',
        blocks: [
          block('Exercício', 'No plural, muda.', [
            ['faire des **pompes**', 'fazer flexões'],
          ]),
        ],
      },
    }),
    p('Passer le flambeau', {
      definition: "laisser sa place à quelqu'un de plus jeune",
      definitionPt: 'A campeã entrega a chama a uma menina.',
      translationPt: 'passar o bastão', english: 'To pass the torch', topics: ['sports'],
      example: { text: 'Il est temps de passer le ____.', answer: 'flambeau', wrong: ['flambé', 'drapeau', 'flamme'], pt: 'É hora de passar o bastão.' },
      explanation: {
        lead: '**Flambeau** é a tocha. Em Portugal e no Brasil, bastão ou bandeira.',
        blocks: [
          block('A tocha', 'De quatro em quatro anos.', [
            ['la **flamme** olympique', 'a chama olímpica'],
          ]),
        ],
      },
    }),
    p('À vos marques, prêts, partez !', {
      definition: 'pour lancer une course',
      definitionPt: 'Os atletas se abaixam e seguram a respiração.',
      translationPt: 'preparar, apontar, já!', english: 'Ready, set, go!', topics: ['sports'],
      example: { text: 'Tous en ligne ! À vos marques, ____, partez !', answer: 'prêts', wrong: ['près', 'prêtes', 'prix'], pt: 'Todos em fila! Preparar, apontar, já!' },
      explanation: {
        lead: '**Marques** são as marcas no chão, atrás da linha.',
        blocks: [
          block('Contagem', 'Outro jeito.', [
            ['trois, deux, un, **partez** !', 'três, dois, um, já!'],
          ]),
        ],
      },
    }),
    p('Battre à plate couture', {
      definition: 'gagner de très loin',
      definitionPt: 'Sete a zero, e o jogo mal começou.',
      translationPt: 'dar uma surra, golear', english: 'To beat hands down', topics: ['sports'],
      example: { text: 'Aux cartes, mamie veut nous battre à plate ____.', answer: 'couture', wrong: ['coutures', 'culture', 'voiture'], pt: 'Nas cartas, a vovó quer nos dar uma surra.' },
      explanation: {
        lead: '**Couture** é costura: as costuras da roupa amassadas pela surra.',
        blocks: [
          block('Costura', 'O sentido calmo.', [
            ['un cours de **couture**', 'uma aula de costura'],
          ]),
        ],
      },
    }),
    p('Coiffer au poteau', {
      definition: "gagner juste avant l'arrivée",
      definitionPt: 'Ela passou o rival a dois metros da linha.',
      translationPt: 'passar na reta final', english: 'To pip at the post', topics: ['sports'],
      example: { text: "Se faire coiffer au ____, c'est cruel !", answer: 'poteau', wrong: ['poteaux', 'bateau', 'poterie'], pt: 'Ser ultrapassado na linha de chegada é cruel!' },
      explanation: {
        lead: '**Le poteau** é o poste da chegada nas corridas de cavalo.',
        blocks: [
          block('Pentear', 'O verbo de sempre.', [
            ['se faire **coiffer**', 'ir ao cabeleireiro'],
          ]),
        ],
      },
    }),
    p('Déclarer forfait', {
      definition: 'abandonner avant ou pendant une épreuve',
      definitionPt: 'Ele torceu o pé no aquecimento.',
      translationPt: 'desistir, dar WO', english: 'To drop out', topics: ['sports'],
      example: { text: "Je déclare ____ : j'ai trop mangé.", answer: 'forfait', wrong: ['parfait', 'forêt', 'effort'], pt: 'Eu desisto: comi demais.' },
      explanation: {
        lead: 'Atenção: **un forfait** também é um pacote ou plano de celular!',
        blocks: [
          block('No celular', 'O outro forfait.', [
            ['un **forfait** illimité', 'um plano ilimitado'],
          ]),
        ],
      },
    }),
    p('Avoir plusieurs cordes à son arc', {
      definition: 'savoir faire beaucoup de choses',
      definitionPt: 'Ela corre, nada, canta e conserta motor.',
      translationPt: 'ter muitas cartas na manga, ser versátil', english: "To have many strings to one's bow", topics: ['people', 'work'],
      example: { text: 'Médecin et champion ? Il a plusieurs ____ à son arc !', answer: 'cordes', wrong: ['corde', 'cartes', 'portes'], pt: 'Médico e campeão? Ele é versátil!' },
      explanation: {
        lead: 'Arco com várias cordas: se uma arrebenta, há outra.',
        blocks: [
          block('Corda', 'A comum.', [
            ['sauter à la **corde**', 'pular corda'],
          ]),
        ],
      },
    }),
    p('Partir de rien', {
      definition: 'réussir sans argent ni aide au début',
      definitionPt: 'Ela treinava num estacionamento, de tênis emprestado.',
      translationPt: 'começar do nada', english: 'To start from nothing', topics: ['people'],
      example: { text: 'Elle est fière de partir de ____.', answer: 'rien', wrong: ['bien', 'rein', 'non'], pt: 'Ela tem orgulho de começar do nada.' },
      explanation: {
        lead: '**De rien** sozinho é "de nada"; aqui, é "do nada".',
        blocks: [
          block('De nada', 'A outra.', [
            ['merci ! — de **rien** !', 'obrigado! de nada!'],
          ]),
        ],
      },
    }),
    p('Placer la barre haut', {
      definition: 'se donner un but difficile',
      definitionPt: 'No primeiro dia, ela já fala em medalha de ouro.',
      translationPt: 'pôr o sarrafo lá em cima', english: 'To set the bar high', topics: ['sports', 'work'],
      example: { text: 'Vingt mots par jour ? Tu places la ____ haut !', answer: 'barre', wrong: ['bar', 'barres', 'barbe'], pt: 'Vinte palavras por dia? Você pôs o sarrafo lá em cima!' },
      explanation: {
        lead: 'Do salto em altura: a barra sobe.',
        blocks: [
          block('Mais alto', 'O verbo.', [
            ['**monter** la barre', 'elevar o nível'],
          ]),
        ],
      },
    }),
    p('Repousser ses limites', {
      definition: "faire plus que ce qu'on croyait possible",
      definitionPt: 'Mais uma volta, com as pernas tremendo.',
      translationPt: 'superar os próprios limites', english: "To push one's limits", topics: ['sports'],
      example: { text: 'Ici, on apprend à repousser ses ____.', answer: 'limites', wrong: ['limite', 'lignes', 'visites'], pt: 'Aqui, a gente aprende a superar os próprios limites.' },
      explanation: {
        lead: '**Repousser**: empurrar para mais longe.',
        blocks: [
          block('Adiar', 'O mesmo verbo.', [
            ['**repousser** un rendez-vous', 'adiar um compromisso'],
          ]),
        ],
      },
    }),
    p("Ne pas arriver à la cheville de quelqu'un", {
      definition: "être très loin du niveau d'une autre personne",
      definitionPt: 'O novato se compara com a campeã.',
      translationPt: 'não chegar aos pés de alguém', english: 'Not to hold a candle to someone', topics: ['people', 'sports'],
      example: { text: 'Au judo, personne ne lui arrive à la ____.', answer: 'cheville', wrong: ['chevilles', 'cheval', 'famille'], pt: 'No judô, ninguém chega aos pés dela.' },
      explanation: {
        lead: 'Nós paramos nos pés; o francês, no tornozelo.',
        blocks: [
          block('Cabeça inchada', 'Outra com tornozelo.', [
            ['avoir les **chevilles** qui enflent', 'ficar convencido'],
          ]),
        ],
      },
    }),
    p('Avoir du cran', {
      definition: 'être très courageux',
      definitionPt: 'Ela sobe na plataforma de dez metros aos nove anos.',
      translationPt: 'ter peito, ter coragem', english: 'To have guts', topics: ['people', 'feelings'],
      example: { text: 'Sauter de là ? Il faut du ____ !', answer: 'cran', wrong: ['crans', 'crâne', 'grand'], pt: 'Pular dali? É preciso ter peito!' },
      explanation: {
        lead: '**Un cran** é também o furo do cinto e o entalhe da serra.',
        blocks: [
          block('No cinto', 'Depois do jantar.', [
            ['un **cran** de plus', 'mais um furo (no cinto)'],
          ]),
        ],
      },
    }),
    p('En avoir sous le pied', {
      definition: "avoir encore de l'énergie en réserve",
      definitionPt: 'Ela termina sorrindo, sem uma gota de suor.',
      translationPt: 'ter fôlego de sobra', english: 'To have something left in the tank', topics: ['sports'],
      example: { text: 'Vingt kilomètres, et elle en a encore sous le ____ !', answer: 'pied', wrong: ['pieds', 'lit', 'pouce'], pt: 'Vinte quilômetros, e ela ainda tem fôlego de sobra!' },
      explanation: {
        lead: 'O pé do acelerador: ainda dá para pisar mais.',
        blocks: [
          block('Pisar fundo', 'No carro.', [
            ['**appuyer** sur le champignon', 'pisar fundo'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('lausanne-footing', 'Courir avec Zoé', {
      cefr: 'B2',
      summaryPt: 'No parque: o aquecimento, a ladeira e um sorvete como medalha',
      topics: ['sports', 'health'],
      dialogue: {
        scene: 'Une coureuse te propose un petit footing autour du lac.',
        scenePt: 'Uma corredora convida você para uma corridinha em volta do lago.',
        partner: { name: 'Zoé, marathonienne', icon: '🏃🏼‍♀️' },
        turns: [
          { speaker: 'them', text: "Tu viens ? C'est tout petit, dix kilomètres.", pt: 'Você vem? É bem pouquinho, dez quilômetros.' },
          { speaker: 'you', text: "Dix ? Moi, je cours jusqu'au frigo, d'habitude.", pt: 'Dez? Eu costumo correr até a geladeira.', wrong: ["Dix ? Moi, je cours jusqu'à le frigo, d'habitude.", "Dix ? Moi, je courir jusqu'au frigo, d'habitude.", "Dix ? Moi, je cours jusqu'au frigo, d'habit."] },
          { speaker: 'them', text: "Parfait, tu as de l'expérience ! On commence doucement.", pt: 'Perfeito, você tem experiência! Vamos começar devagar.' },
          { speaker: 'you', text: "L'____ m'a déjà fatigué.", answer: 'échauffement', wrong: ['échauffements', 'écharpe', 'échange'], pt: 'O aquecimento já me cansou.' },
          { speaker: 'them', text: "On n'a fait que lever les bras ! Allez, on part.", pt: 'A gente só levantou os braços! Vamos, partiu.' },
          { speaker: 'you', text: 'Tous en ligne ! À vos marques, ____, partez !', answer: 'prêts', wrong: ['près', 'prêtes', 'prix'], pt: 'Todos em fila! Preparar, apontar, já!' },
          { speaker: 'them', text: "On n'est que deux, mais j'aime ton énergie.", pt: 'Somos só dois, mas gosto da sua energia.' },
          { speaker: 'you', text: 'Pourquoi toute cette ville est-elle en pente ?', pt: 'Por que esta cidade toda é em ladeira?', wrong: ['Pourquoi toute cette ville est-il en pente ?', 'Pourquoi tout cette ville est-elle en pente ?', 'Parce que toute cette ville est-elle en pente ?'] },
          { speaker: 'them', text: 'Pour nous faire de belles jambes ! Ça va ?', pt: 'Para a gente ficar com pernas bonitas! Tudo bem?' },
          { speaker: 'you', text: "Je suis hors d'____ ! Et je vois double.", answer: 'haleine', wrong: ['haleines', 'haltère', 'hameçon'], pt: 'Estou sem fôlego! E estou vendo tudo em dobro.' },
          { speaker: 'them', text: "Respire. Parle-moi d'autre chose. Ton sport ?", pt: 'Respire. Me fale de outra coisa. O seu esporte?' },
          { speaker: 'you', text: 'Mon sport ____ : regarder les autres.', answer: 'favori', wrong: ['favorite', 'favoris', 'façon'], pt: 'O meu esporte favorito: olhar os outros.' },
          { speaker: 'them', text: 'Ha ha ! Alors regarde-moi monter cette côte.', pt: 'Ha, ha! Então me olhe subir esta ladeira.' },
          { speaker: 'you', text: 'Mon ____ est encore au lit. Et mes jambes aussi !', answer: 'cerveau', wrong: ['cerveaux', 'cerf-volant', 'céramique'], pt: 'O meu cérebro ainda está na cama. E as minhas pernas também!' },
          { speaker: 'them', text: 'Tu parles, donc tu respires. Plus que cent mètres !', pt: 'Se está falando, está respirando. Só mais cem metros!' },
          { speaker: 'you', text: 'Tu as dit ça il y a trois kilomètres !', pt: 'Você disse isso há três quilômetros!', wrong: ['Tu as dit ça il y a trois kilomètre !', 'Tu es dit ça il y a trois kilomètres !', 'Tu as dis ça il fait trois kilomètres depuis !'] },
          { speaker: 'them', text: "C'est ma technique. Regarde, le lac ! On est arrivés.", pt: 'É a minha técnica. Olhe, o lago! Chegamos.' },
          { speaker: 'you', text: "Déjà ? J'ai mal à des ____ inconnus. Mais je suis fier !", answer: 'muscles', wrong: ['muscle', 'musées', 'mules'], pt: 'Já? Estou com dor em músculos desconhecidos. Mas estou orgulhoso!' },
          { speaker: 'them', text: 'Tu as mérité une médaille.', pt: 'Você mereceu uma medalha.' },
          { speaker: 'you', text: 'À la fraise ou au chocolat ?', pt: 'De morango ou de chocolate?', wrong: ['À la fraise ou à le chocolat ?', 'Au fraise ou au chocolat ?', 'De la fraise ou de chocolat ?'] },
          { speaker: 'them', text: 'Une glace ? Attention, demain on fait vingt kilomètres !', pt: 'Um sorvete? Cuidado, amanhã são vinte quilômetros!' },
          { speaker: 'you', text: "Je déclare ____ : j'ai trop mangé.", answer: 'forfait', wrong: ['parfait', 'forêt', 'effort'], pt: 'Eu desisto: comi demais.' },
          { speaker: 'them', text: 'On dit tous ça le premier jour. À demain, six heures !', pt: 'Todo mundo diz isso no primeiro dia. Até amanhã, às seis!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "La coach Favre pense qu'il faut toujours gagner. Toi, tu défends le plaisir de jouer.",
      scenePt: 'A treinadora Favre acha que é preciso ganhar sempre. Você defende o prazer de jogar.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Dix secondes de retard. Tu as une excuse ?', pt: 'Dez segundos de atraso. Tem uma desculpa?' },
        { speaker: 'you', text: 'Elle regarde son ____ même au restaurant. Bonjour quand même !', answer: 'chronomètre', wrong: ['chronomètres', 'chimère', 'chambre'], pt: 'Ela olha o cronômetro até no restaurante. Bom dia assim mesmo!' },
        { speaker: 'them', text: 'Bonjour. Dans la vie, il y a les premiers et les autres.', pt: 'Bom dia. Na vida, há os primeiros e os outros.' },
        { speaker: 'you', text: "Et les autres, ils s'amusent, peut-être !", pt: 'E os outros talvez se divirtam!', wrong: ["Et les autres, ils s'amuse, peut-être !", 'Et les autres, ils se amusent, peut être !', "Et les autre, ils s'amusent, peut-être !"] },
        { speaker: 'them', text: "S'amuser ? J'ai pleuré tous les jours pendant quatre ans.", pt: 'Divertir-se? Eu chorei todos os dias durante quatro anos.' },
        { speaker: 'you', text: 'Et votre prix ? La ____ pèse un demi-kilo.', answer: 'médaille', wrong: ['médailles', 'merveille', 'métal'], pt: 'E o seu prêmio? A medalha pesa meio quilo.' },
        { speaker: 'them', text: 'Un demi-kilo de bonheur. Pendant deux semaines.', pt: 'Meio quilo de felicidade. Durante duas semanas.' },
        { speaker: 'you', text: "Deux semaines pour quatre ans, c'est peu, non ?", pt: 'Duas semanas para quatro anos é pouco, não?', wrong: ["Deux semaines par quatre ans, c'est peu, non ?", "Deux semaine pour quatre ans, c'est peu, non ?", "Deux semaines pour quatre ans, c'est un peu, non ?"] },
        { speaker: 'them', text: 'Tu touches un point sensible. Mais sans but, on dort au lit.', pt: 'Você tocou num ponto sensível. Mas, sem meta, a gente fica na cama.' },
        { speaker: 'you', text: "Je suis d'accord avec le but. La ____ commence au réveil.", answer: 'discipline', wrong: ['disciplines', 'diplôme', 'discrimination'], pt: 'Concordo com a meta. A disciplina começa ao acordar.' },
        { speaker: 'them', text: 'Ah ! Tu vois. Dormir, manger, courir.', pt: 'Ah! Viu só? Dormir, comer, correr.' },
        { speaker: 'you', text: "Tout le village ____. C'est ça, le sport aussi.", answer: 'participe', wrong: ['participer', 'participons', 'participez'], pt: 'A cidadezinha inteira participa. O esporte também é isso.' },
        { speaker: 'them', text: 'Au village, le dernier arrive après le dîner.', pt: 'Na cidadezinha, o último chega depois do jantar.' },
        { speaker: 'you', text: "La foule ____ le dernier. C'est lui, le vrai héros !", answer: 'encourage', wrong: ['encouragions', 'encouragent', 'encourager'], pt: 'A multidão torce pelo último. Ele é o verdadeiro herói!' },
        { speaker: 'them', text: 'Mon père était toujours dernier. Il chantait.', pt: 'O meu pai era sempre o último. Ele cantava.' },
        { speaker: 'you', text: 'Alors, vous savez de quoi je parle.', pt: 'Então a senhora sabe do que estou falando.', wrong: ['Alors, vous savez de que je parle.', 'Alors, vous savez quoi je parle.', 'Alors, vous connaissez de quoi je parle.'] },
        { speaker: 'them', text: 'Peut-être. Mais moi, je veux toujours gagner.', pt: 'Talvez. Mas eu sempre quero ganhar.' },
        { speaker: 'you', text: 'Vingt mots par jour ? Tu places la ____ haut !', answer: 'barre', wrong: ['bar', 'barres', 'barbe'], pt: 'Vinte palavras por dia? Você pôs o sarrafo lá em cima!' },
        { speaker: 'them', text: 'Quel rapport avec les mots ?', pt: 'O que as palavras têm a ver com isso?' },
        { speaker: 'you', text: "Apprendre une langue, c'est un marathon, pas un sprint.", pt: 'Aprender uma língua é uma maratona, não um tiro curto.', wrong: ["Apprendre une langue, c'est une marathon, pas un sprint.", "Apprendre une langue, c'est un marathon, pas une sprinte.", "Apprendre un langue, c'est un marathon, pas un sprint."] },
        { speaker: 'them', text: "Alors on se comprend. Demain, tu arrives à l'heure, et on rit cinq minutes.", pt: 'Então nos entendemos. Amanhã você chega na hora, e a gente ri cinco minutos.' },
      ],
    },
    {
      scene: 'Une jeune athlète a peur du plongeon de dix mètres. La coach veut la forcer, et toi, tu cherches une autre méthode.',
      scenePt: 'Uma jovem atleta tem medo do salto de dez metros. A treinadora quer forçá-la, e você procura outro método.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Elle est là-haut depuis vingt minutes. Elle va sauter, un point c'est tout.", pt: 'Ela está lá em cima há vinte minutos. Ela vai pular, e ponto final.' },
        { speaker: 'you', text: "Attendez. C'est un blocage ____.", answer: 'mental', wrong: ['mentale', 'mentaux', 'métal'], pt: 'Espere. É um bloqueio mental.' },
        { speaker: 'them', text: 'Dans mon temps, on nous poussait !', pt: 'No meu tempo, nos empurravam!' },
        { speaker: 'you', text: 'Et vous avez aimé ça ?', pt: 'E a senhora gostou disso?', wrong: ['Et vous avez aimer ça ?', 'Et vous êtes aimé ça ?', 'Et vous avez aimée ça-là ?'] },
        { speaker: 'them', text: "J'ai détesté. J'ai mordu mon entraîneur.", pt: 'Detestei. Mordi o meu treinador.' },
        { speaker: 'you', text: "Alors, on change de méthode. Elle s'appelle comment ?", pt: 'Então vamos mudar de método. Como ela se chama?', wrong: ["Alors, on change la méthode de. Elle s'appelle comment ?", "Alors, on changent de méthode. Elle s'appelle comment ?", "Alors, on change de méthode. Elle s'appeler comment ?"] },
        { speaker: 'them', text: 'Inès. Elle a gagné trois championnats, et elle tremble.', pt: 'Inès. Ela ganhou três campeonatos e está tremendo.' },
        { speaker: 'you', text: 'Inès ! Sauter de là ? Il faut du ____ !', answer: 'cran', wrong: ['crans', 'crâne', 'grand'], pt: 'Inès! Pular dali? É preciso ter peito!' },
        { speaker: 'them', text: 'Elle répond : « Et si je tombe mal ? »', pt: 'Ela responde: "E se eu cair mal?"' },
        { speaker: 'you', text: 'Le ____ apprend à tomber. Tu es championne de ça aussi !', answer: 'judo', wrong: ['judos', 'jus', 'juge'], pt: 'O judô ensina a cair. Você é campeã disso também!' },
        { speaker: 'them', text: "Elle rit ! Elle avance d'un pas.", pt: 'Ela riu! Deu um passo à frente.' },
        { speaker: 'you', text: 'Respire. Prends ton ____ et saute !', answer: 'élan', wrong: ['élans', 'plan', 'élégance'], pt: 'Respire. Tome impulso e pule!' },
        { speaker: 'them', text: 'Elle demande si toi, tu as déjà sauté.', pt: 'Ela pergunta se você já pulou.' },
        { speaker: 'you', text: 'Jamais ! Mais si tu sautes, je saute après toi.', pt: 'Nunca! Mas, se você pular, eu pulo depois.', wrong: ['Jamais ! Mais si tu sauteras, je saute après toi.', 'Jamais ! Mais si tu sautes, je saute après tu.', 'Jamais ! Mais si tu saute, je sautes après toi.'] },
        { speaker: 'them', text: 'Tu es sérieux ? En jean ?', pt: 'É sério? De calça jeans?' },
        { speaker: 'you', text: "Sérieux. Deux ____ valent mieux qu'un. Le mien dit non !", answer: 'cerveaux', wrong: ['cerveau', 'cerf-volants', 'céramiques'], pt: 'É sério. Dois cérebros valem mais que um. O meu diz que não!' },
        { speaker: 'them', text: 'Elle se penche... Elle plonge ! Magnifique !', pt: 'Ela se inclina... Mergulhou! Magnífico!' },
        { speaker: 'you', text: "Tu t'es ____, ce gâteau est divin !", answer: 'surpassé', wrong: ['surpasser', 'surpassons', 'surpassez'], pt: 'Você se superou, este bolo está divino!' },
        { speaker: 'them', text: 'Quel gâteau ? Tu as faim, toi. À ton tour !', pt: 'Que bolo? Você está com fome. Agora é a sua vez!' },
        { speaker: 'you', text: 'Je vais mourir ! Coach, tenez mon téléphone.', pt: 'Eu vou morrer! Treinadora, segure o meu celular.', wrong: ['Je vais mort ! Coach, tenez mon téléphone.', 'Je vais mourir ! Coach, tenir mon téléphone.', 'Je vas mourir ! Coach, tenez mon téléphone.'] },
        { speaker: 'them', text: 'Trois, deux, un...', pt: 'Três, dois, um...' },
        { speaker: 'you', text: 'Son ____ a mouillé tout le jury.', answer: 'plongeon', wrong: ['plongeons', 'plongée', 'plage'], pt: 'O mergulho dele molhou o júri todo.' },
        { speaker: 'them', text: 'Moi aussi, je suis mouillée ! Neuf sur dix pour le courage, deux pour le style.', pt: 'Eu também estou molhada! Nove de dez pela coragem, dois pelo estilo.' },
      ],
    },
  ],
}
