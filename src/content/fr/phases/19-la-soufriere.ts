import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 19: La Soufrière. A hike to the volcano's summit: weather, seasons, effort and rest, and the
// living things met on the path.

const s = frenchSense('A2')

export const phase19: Phase = {
  id: 'fr:a2:07',
  number: 19,
  cefr: 'A2',
  city: 'La Soufrière',
  region: 'Guadalupe',
  arrival: 'Trilha escorregadia, neblina e um cheiro de ovo cozido que sobe do chão. Na La Soufrière você caminha, descansa e aprende a falar do tempo, que aqui muda a cada curva.',
  senses: [
    s('grimper', 'verb', {
      definition: 'monter avec les pieds et les mains',
      definitionPt: 'subir com os pés e as mãos',
      translationPt: 'escalar, subir', english: 'to climb', topics: ['actions', 'sports'],
      antonym: ['descendre', 'descer'],
      examples: [
        x('On ____ pendant deux heures.', 'grimpe', 'A gente sobe durante duas horas.'),
        x("Le chat a ____ dans l'arbre.", 'grimpé', 'O gato subiu na árvore.', 'pc'),
        x('Les prix ____ en été.', 'grimpent', 'Os preços sobem no verão.'),
      ],
      explanation: {
        lead: '**Grimper** é "subir" com esforço, usando pés e mãos. O **"im"** é nasal.',
        blocks: [
          block('Monter ou grimper?', 'Escada se sobe; árvore se escala.', [
            ["**monter** l'escalier", 'subir a escada'],
            ['**grimper** à un arbre', 'subir numa árvore', 'ɡʁɛ̃pe a œ̃n‿aʁbʁ'],
          ]),
        ],
      },
    }),
    s('avancer', 'verb', {
      definition: "aller vers l'avant",
      definitionPt: 'ir para a frente',
      translationPt: 'avançar', english: 'to move forward', topics: ['actions'],
      antonym: ['reculer', 'recuar'],
      examples: [
        x('____, ne restez pas là !', 'Avancez', 'Avancem, não fiquem aí!', 'i'),
        x('Nous ____ dans le brouillard.', 'avançons', 'Nós avançamos na neblina.'),
        x('Ma montre ____ de cinq minutes.', 'avance', 'Meu relógio está cinco minutos adiantado.'),
      ],
      explanation: {
        lead: '**Avancer** é "avançar". Com nous, o "c" ganha cedilha.',
        blocks: [
          block('Relógio adiantado', 'O relógio "avança" ou "retarda".', [
            ['elle **avance**', 'está adiantado'],
            ['elle **retarde**', 'está atrasado'],
          ]),
        ],
      },
    }),
    s('reculer', 'verb', {
      definition: "aller vers l'arrière",
      definitionPt: 'ir para trás',
      translationPt: 'recuar, dar ré', english: 'to move back', topics: ['actions'],
      antonym: ['avancer', 'avançar'],
      examples: [
        x('____ un peu, tu es trop près.', 'Recule', 'Recue um pouco, você está perto demais.', 'i'),
        x('La voiture ____ sans bruit.', 'reculait', 'O carro dava ré sem barulho.', 'im'),
        x("Il n'a pas ____ devant le danger.", 'reculé', 'Ele não recuou diante do perigo.', 'pc'),
      ],
      explanation: {
        lead: '**Reculer** é "recuar". Tire o susto: o "-cul-" ali não é palavrão.',
        blocks: [
          block('Para trás', 'O lugar e a direção.', [
            ['en **arrière**', 'para trás'],
            ['en **avant**', 'para a frente', 'ɑ̃n‿avɑ̃'],
          ]),
        ],
      },
    }),
    s('se reposer', 'verb', {
      definition: "s'arrêter pour ne plus être fatigué",
      definitionPt: 'parar para não ficar mais cansado',
      translationPt: 'descansar', english: 'to rest', topics: ['actions', 'health'],
      examples: [
        x('On se ____ cinq minutes ?', 'repose', 'Vamos descansar cinco minutos?'),
        x("____-toi, tu as l'air fatigué.", 'Repose', 'Descanse, você parece cansado.', 'i'),
        x("Elle s'est ____ à l'ombre.", 'reposée', 'Ela descansou na sombra.', 'pc'),
      ],
      explanation: {
        lead: '**Se reposer** é "descansar". O francês "repousa a si mesmo".',
        blocks: [
          block('Rester não é descansar', 'Falso amigo do inglês "rest".', [
            ['je **reste**', 'eu fico'],
            ['je me **repose**', 'eu descanso'],
          ]),
        ],
      },
    }),
    s('se dépêcher', 'verb', {
      definition: 'faire vite',
      definitionPt: 'fazer depressa',
      translationPt: 'apressar-se', english: 'to hurry', topics: ['actions', 'time'],
      examples: [
        x('____-vous, il va pleuvoir !', 'Dépêchez', 'Apressem-se, vai chover!', 'i'),
        x('Je me ____, attends-moi !', 'dépêche', 'Já estou indo rápido, me espere!'),
        x('Ils se sont ____ pour rien.', 'dépêchés', 'Eles se apressaram à toa.', 'pc'),
      ],
      explanation: {
        lead: '**Se dépêcher** é "apressar-se". Não tem nada a ver com pêcher (pescar).',
        blocks: [
          block('Anda logo!', 'O que toda mãe francesa grita.', [
            ['**dépêche-toi** !', 'anda logo!'],
          ]),
          block('Sem pressa', 'A resposta calma.', [
            ['prends ton **temps**', 'não tenha pressa'],
          ]),
        ],
      },
    }),
    s('enlever', 'verb', {
      definition: 'ôter un vêtement ou un objet',
      definitionPt: 'remover uma roupa ou um objeto',
      translationPt: 'tirar', english: 'to take off, to remove', topics: ['actions', 'clothes'],
      antonym: ['mettre', 'pôr'],
      examples: [
        x("____ tes bottes avant d'entrer.", 'Enlève', 'Tire as botas antes de entrar.', 'i'),
        x("J'ai ____ mon pull, il fait chaud.", 'enlevé', 'Tirei o suéter, está calor.', 'pc'),
        x('Elle ____ les feuilles du sentier.', 'enlève', 'Ela tira as folhas da trilha.'),
      ],
      explanation: {
        lead: '**Enlever** é "tirar". Não é "levar": levar uma coisa é **emporter**.',
        blocks: [
          block('Tirar ou levar?', 'Três verbos parecidos.', [
            ["j'**enlève** mon chapeau", 'eu tiro o chapéu'],
            ["j'**emporte** mon chapeau", 'eu levo o chapéu'],
          ]),
        ],
      },
    }),
    s('ralentir', 'verb', {
      definition: 'aller moins vite',
      definitionPt: 'ir menos depressa',
      translationPt: 'desacelerar, ir mais devagar', english: 'to slow down', topics: ['actions', 'transport'],
      antonym: ['accélérer', 'acelerar'],
      examples: [
        x('____, la route est mouillée.', 'Ralentis', 'Vá mais devagar, a estrada está molhada.', 'i'),
        x('Le groupe ____ dans la montée.', 'ralentit', 'O grupo diminui o ritmo na subida.'),
        x('La pluie nous a ____.', 'ralentis', 'A chuva nos atrasou.', 'pc'),
      ],
      explanation: {
        lead: '**Ralentir** tem **lent** (lento) dentro: ficar mais lento.',
        blocks: [
          block('Na estrada', 'A placa antes das obras.', [
            ['**ralentir**', 'devagar, reduza a velocidade'],
          ]),
        ],
      },
    }),
    s('respecter', 'verb', {
      definition: 'montrer de la considération ; aussi, suivre une règle',
      definitionPt: 'mostrar consideração; também, seguir uma regra',
      translationPt: 'respeitar', english: 'to respect', topics: ['actions'],
      examples: [
        x('____ la nature.', 'Respectez', 'Respeitem a natureza.', 'i'),
        x('Il ____ beaucoup son guide.', 'respecte', 'Ele respeita muito o guia.'),
        x("Tu n'as pas ____ les règles.", 'respecté', 'Você não respeitou as regras.', 'pc'),
      ],
      explanation: {
        lead: '**Respecter** é "respeitar". O "c" se ouve: "rés-pék-tê".',
        blocks: [
          block('O substantivo', 'Aqui o "ct" fica mudo.', [
            ['le **respect**', 'o respeito', 'lə ʁɛspɛ'],
          ]),
        ],
      },
    }),
    s('suffire', 'verb', {
      definition: 'être assez',
      definitionPt: 'ser o bastante',
      translationPt: 'bastar, ser suficiente', english: 'to be enough', topics: ['descriptions'],
      examples: [
        x('Une bouteille ____ pour deux.', 'suffit', 'Uma garrafa basta para dois.'),
        x('Ça ____ !', 'suffit', 'Chega!'),
        x('Deux heures ne ____ pas.', 'suffisent', 'Duas horas não bastam.'),
      ],
      explanation: {
        lead: '**Suffire** é "bastar". Quase só aparece com ça ou com coisas.',
        blocks: [
          block('Chega!', 'Para pôr fim a uma bagunça.', [
            ['ça **suffit** !', 'chega!'],
          ]),
          block('É só…', 'O jeito de dizer "basta fazer isso".', [
            ['il **suffit** de demander', 'é só pedir'],
          ]),
        ],
      },
    }),
    s('durer', 'verb', {
      definition: 'prendre un certain temps',
      definitionPt: 'levar um certo tempo',
      translationPt: 'durar', english: 'to last', topics: ['time'],
      examples: [
        x('La montée ____ une heure.', 'dure', 'A subida dura uma hora.'),
        x("L'orage a ____ toute la nuit.", 'duré', 'A tempestade durou a noite toda.', 'pc'),
        x('Rien ne ____ toujours.', 'dure', 'Nada dura para sempre.'),
      ],
      explanation: {
        lead: '**Durer** é "durar". É daqui que sai **pendant la durée** (durante).',
        blocks: [
          block('A duração', 'Pergunta de cinema e de voo.', [
            ['ça **dure** combien de temps ?', 'quanto tempo dura?'],
          ]),
        ],
      },
    }),
    s('se tromper', 'verb', {
      definition: 'faire une erreur',
      definitionPt: 'cometer um erro',
      translationPt: 'enganar-se, errar', english: 'to be wrong', topics: ['actions'],
      antonym: ['avoir raison', 'ter razão'],
      examples: [
        x("On s'est ____ de sentier.", 'trompés', 'A gente errou de trilha.', 'pc'),
        x("Tu te ____, c'est à gauche.", 'trompes', 'Você está enganado, é à esquerda.'),
        x('Tout le monde peut se ____.', 'tromper', 'Todo mundo pode errar.', 'inf'),
      ],
      explanation: {
        lead: '**Se tromper** é "enganar-se". Sem o "se", tromper é "trair".',
        blocks: [
          block('Um "se" que salva o casamento', 'Preste atenção nele.', [
            ['il **se trompe**', 'ele se engana'],
            ['il **trompe** sa femme', 'ele trai a mulher'],
          ]),
          block('Errar de: de', 'Sem artigo.', [
            ['**se tromper de** porte', 'errar de porta'],
          ]),
        ],
      },
    }),
    s('remarquer', 'verb', {
      definition: "voir une chose qu'on n'avait pas vue avant",
      definitionPt: 'ver uma coisa que não se tinha visto antes',
      translationPt: 'notar, reparar', english: 'to notice', topics: ['actions'],
      examples: [
        x('Tu as ____ cette odeur ?', 'remarqué', 'Você reparou neste cheiro?', 'pc'),
        x('Personne ne ____ le serpent.', 'remarque', 'Ninguém repara na cobra.'),
        x("Je n'avais rien ____.", 'remarqué', 'Eu não tinha notado nada.', 'pc'),
      ],
      explanation: {
        lead: '**Remarquer** é "notar", "reparar". Não é "remarcar", que é **reporter**.',
        blocks: [
          block('Notar, anotar, remarcar', 'Três verbos que o português embaralha.', [
            ['je **remarque**', 'eu noto'],
            ['je **note**', 'eu anoto'],
            ['je **reporte** le rendez-vous', 'eu remarco o encontro'],
          ]),
        ],
      },
    }),
    s('supporter', 'verb', {
      definition: 'accepter une chose difficile',
      definitionPt: 'aceitar uma coisa difícil',
      translationPt: 'aguentar, suportar', english: 'to stand, to bear', topics: ['feelings'],
      examples: [
        x('Je ne ____ pas les moustiques.', 'supporte', 'Eu não suporto mosquitos.'),
        x('Elle ____ bien le froid.', 'supporte', 'Ela aguenta bem o frio.'),
        x('Il a ____ la douleur.', 'supporté', 'Ele aguentou a dor.', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: **supporter** é "aguentar". Apoiar alguém é **soutenir**.',
        blocks: [
          block('Aguentar ou apoiar?', 'O inglês confunde os dois.', [
            ['je te **supporte**', 'eu te aguento'],
            ['je te **soutiens**', 'eu te apoio'],
          ]),
          block('Torcedor', 'O substantivo se diz quase em inglês.', [
            ['un **supporter**', 'um torcedor', 'œ̃ sypɔʁtɛʁ'],
          ]),
        ],
      },
    }),
    s('rarement', 'adverb', {
      definition: 'pas souvent, presque jamais',
      definitionPt: 'não com frequência, quase nunca',
      translationPt: 'raramente', english: 'rarely', topics: ['time'],
      antonym: ['souvent', 'muitas vezes'],
      examples: [
        x('Il pleut ____ en mars.', 'rarement', 'Raramente chove em março.', 'p', { wrong: ['personne', 'où', 'très'] }),
        x('On voit ____ le sommet.', 'rarement', 'Raramente se vê o topo.', 'p', { wrong: ['personne', 'où', 'très'] }),
        x('Je suis ____ malade.', 'rarement', 'Eu raramente fico doente.', 'p', { wrong: ['personne', 'où', 'rien'] }),
      ],
      explanation: {
        lead: '**Rarement** é "raramente". Fica logo depois do verbo.',
        blocks: [
          block('Do nunca ao sempre', 'A escada da frequência.', [
            ['**jamais**', 'nunca'],
            ['**rarement**', 'raramente'],
            ['**souvent**', 'muitas vezes'],
            ['**toujours**', 'sempre'],
          ]),
        ],
      },
    }),
    s('davantage', 'adverb', {
      definition: 'plus',
      definitionPt: 'mais, em maior quantidade',
      translationPt: 'mais (ainda)', english: 'more', topics: ['descriptions'],
      synonyms: { plus: 'mais' }, antonym: ['moins', 'menos'],
      examples: [
        x('Il faut boire ____ en montagne.', 'davantage', 'É preciso beber mais água na montanha.', 'p', { wrong: ['personne', 'où', 'très'] }),
        x("Je ne peux pas t'aider ____.", 'davantage', 'Eu não posso te ajudar mais que isso.', 'p', { wrong: ['personne', 'où', 'très'] }),
        x('Elle marche ____ que moi.', 'davantage', 'Ela anda mais do que eu.', 'p', { wrong: ['personne', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Davantage** é "mais", num tom cuidado. Na conversa, use **plus**.',
        blocks: [
          block('Falso parecido', '"Vantagem" é outra palavra.', [
            ['un **avantage**', 'uma vantagem'],
            ['**davantage**', 'mais'],
          ]),
        ],
      },
    }),
    s('au-dessus', 'adverb', {
      definition: 'plus haut',
      definitionPt: 'mais alto',
      translationPt: 'acima, em cima', english: 'above', topics: ['places'],
      antonym: ['au-dessous', 'abaixo'],
      examples: [
        x('Les nuages passent ____.', 'au-dessus', 'As nuvens passam por cima.', 'p', { wrong: ['personne', 'jamais', 'rien'] }),
        x("Il habite l'étage ____.", 'au-dessus', 'Ele mora no andar de cima.', 'p', { wrong: ['personne', 'jamais', 'très'] }),
        x('Le refuge est juste ____.', 'au-dessus', 'O abrigo fica logo acima.', 'p', { wrong: ['personne', 'jamais', 'rien'] }),
      ],
      explanation: {
        lead: '**Au-dessus** é "acima". O **"u"** com biquinho separa o alto do baixo.',
        blocks: [
          block('Dessus ou dessous?', 'Só a vogal muda. Ouça bem.', [
            ['au-dess**us**', 'acima'],
            ['au-dess**ous**', 'abaixo'],
          ]),
          block('Acima de: de', 'Quando você diz o quê.', [
            ['**au-dessus de** la mer', 'acima do mar', 'odəsy də la mɛʁ'],
          ]),
        ],
      },
    }),
    s('cascade', 'noun', {
      definition: "eau qui tombe d'un rocher ; aussi, action dangereuse au cinéma",
      definitionPt: 'água que cai de uma pedra; também, ação perigosa no cinema',
      translationPt: 'cachoeira', english: 'waterfall', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ fait cent mètres de haut.', 'cascade', 'A cachoeira tem cem metros de altura.'),
        x('On se baigne sous la ____.', 'cascade', 'A gente toma banho embaixo da cachoeira.'),
        x('Les ____ du Carbet sont superbes.', 'cascades', 'As cachoeiras do Carbet são lindas.'),
      ],
      explanation: {
        lead: '**Cascade** é "cachoeira". No cinema, é cena perigosa de dublê.',
        blocks: [
          block('Dublê', 'Quem se joga das "cascatas".', [
            ['un **cascadeur**', 'um dublê'],
          ]),
        ],
      },
    }),
    s('sentier', 'noun', {
      definition: 'petit chemin de montagne',
      definitionPt: 'pequeno caminho de montanha',
      translationPt: 'trilha', english: 'path, trail', gender: 'm', topics: ['places', 'nature'],
      examples: [
        x('Le ____ est fermé après la pluie.', 'sentier', 'A trilha fica fechada depois da chuva.'),
        x('Ce ____ mène à la cascade.', 'sentier', 'Esta trilha leva à cachoeira.'),
        x('Restez sur les ____.', 'sentiers', 'Fiquem nas trilhas.', 'i'),
      ],
      explanation: {
        lead: '**Sentier** é "trilha". O nosso "senda" é primo dele.',
        blocks: [
          block('Do menor ao maior', 'Por onde se anda.', [
            ['un **sentier**', 'uma trilha'],
            ['un **chemin**', 'um caminho'],
            ['une **route**', 'uma estrada'],
          ]),
        ],
      },
    }),
    s('sommet', 'noun', {
      definition: "point le plus haut d'une montagne",
      definitionPt: 'ponto mais alto de uma montanha',
      translationPt: 'topo, cume', english: 'summit, top', gender: 'm', topics: ['places', 'nature'],
      examples: [
        x('On est arrivés au ____ !', 'sommet', 'Chegamos ao topo!', 'pc'),
        x('Le ____ est dans les nuages.', 'sommet', 'O topo está nas nuvens.'),
        x('Ces ____ font plus de mille mètres.', 'sommets', 'Estes cumes têm mais de mil metros.'),
      ],
      explanation: {
        lead: '**Sommet** é "topo". Serve também para reunião de presidentes.',
        blocks: [
          block('Reunião de cúpula', 'O português diz "cúpula"; o francês, "cume".', [
            ['un **sommet** international', 'uma cúpula internacional', 'œ̃ sɔmɛ ɛ̃tɛʁnasjɔnal'],
          ]),
        ],
      },
    }),
    s('randonnée', 'noun', {
      definition: 'longue marche dans la nature',
      definitionPt: 'longa caminhada na natureza',
      translationPt: 'caminhada, trilha', english: 'hike', gender: 'f', topics: ['sports', 'nature'],
      examples: [
        x('Cette ____ dure trois heures.', 'randonnée', 'Esta caminhada dura três horas.'),
        x("On part en ____ à l'aube.", 'randonnée', 'A gente sai para caminhar ao amanhecer.'),
        x("J'adore les ____ en forêt.", 'randonnées', 'Eu adoro caminhadas na floresta.'),
      ],
      explanation: {
        lead: '**Randonnée** é a caminhada longa, com mochila. O francês é louco por isso.',
        blocks: [
          block('Rando', 'A forma curta de todo dia.', [
            ['faire une **rando**', 'fazer uma trilha'],
          ]),
        ],
      },
    }),
    s('botte', 'noun', {
      definition: 'chaussure haute contre la pluie',
      definitionPt: 'calçado alto contra a chuva',
      translationPt: 'bota', english: 'boot', gender: 'f', topics: ['clothes'],
      examples: [
        x('Mets tes ____, il y a de la boue.', 'bottes', 'Ponha as botas, tem lama.', 'i'),
        x("J'ai perdu une ____ dans l'eau.", 'botte', 'Perdi uma bota na água.', 'pc'),
        x('Ces ____ sont trop grandes.', 'bottes', 'Estas botas são grandes demais.'),
      ],
      explanation: {
        lead: '**Botte** é "bota". De trilha, a mais curta, é **chaussure de marche**.',
        blocks: [
          block('O Gato de Botas', 'O conto é francês!', [
            ['le Chat **botté**', 'o Gato de Botas'],
          ]),
        ],
      },
    }),
    s('pente', 'noun', {
      definition: 'terrain qui monte ou qui descend',
      definitionPt: 'terreno que sobe ou que desce',
      translationPt: 'ladeira, encosta', english: 'slope', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ est raide.', 'pente', 'A ladeira é íngreme.'),
        x('Il a glissé dans la ____.', 'pente', 'Ele escorregou na encosta.', 'pc'),
        x('Les ____ du volcan sont vertes.', 'pentes', 'As encostas do vulcão são verdes.'),
      ],
      explanation: {
        lead: '**Pente** é "ladeira". Pente de cabelo é **un peigne**.',
        blocks: [
          block('Pente ou peigne?', 'Um falso amigo para rir no espelho.', [
            ['une **pente**', 'uma ladeira'],
            ['un **peigne**', 'um pente'],
          ]),
        ],
      },
    }),
    s('brouillard', 'noun', {
      definition: 'nuage près du sol',
      definitionPt: 'nuvem perto do chão',
      translationPt: 'neblina, nevoeiro', english: 'fog', gender: 'm', topics: ['nature'],
      examples: [
        x('On ne voit rien dans le ____.', 'brouillard', 'Não dá para ver nada na neblina.'),
        x("Le ____ s'est levé.", 'brouillard', 'A neblina se dissipou.', 'pc'),
        x('Avec ce ____, on reste ici.', 'brouillard', 'Com esta neblina, a gente fica aqui.'),
      ],
      explanation: {
        lead: '**Brouillard** é "neblina". O **"ouill"** soa "ui": "bru-iár".',
        blocks: [
          block('Mais leve', 'A neblina fina é brume.', [
            ['la **brume**', 'a bruma, a névoa'],
          ]),
        ],
      },
    }),
    s('orage', 'noun', {
      definition: 'mauvais temps avec du bruit et de la lumière dans le ciel',
      definitionPt: 'mau tempo com barulho e luz no céu',
      translationPt: 'tempestade, temporal', english: 'thunderstorm', gender: 'm', topics: ['nature'],
      examples: [
        x('Un ____ arrive, descendons !', 'orage', 'Vem um temporal, vamos descer!'),
        x("L'____ a coupé le courant.", 'orage', 'A tempestade cortou a luz.', 'pc'),
        x('Le chien a peur des ____.', 'orages', 'O cachorro tem medo de trovoada.'),
      ],
      explanation: {
        lead: '**Orage** é o temporal com raio e trovão.',
        blocks: [
          block('O que vem junto', 'Som e luz.', [
            ['un **éclair**', 'um relâmpago'],
            ['le **tonnerre**', 'o trovão'],
          ]),
        ],
      },
    }),
    s('tempête', 'noun', {
      definition: 'vent très violent, sur mer ou sur terre',
      definitionPt: 'vento muito violento, no mar ou na terra',
      translationPt: 'tempestade, vendaval', english: 'storm', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ a détruit le pont.', 'tempête', 'A tempestade destruiu a ponte.', 'pc'),
        x("Une ____ approche de l'île.", 'tempête', 'Uma tempestade se aproxima da ilha.'),
        x('Les marins craignent les ____.', 'tempêtes', 'Os marinheiros temem as tempestades.'),
      ],
      explanation: {
        lead: '**Tempête** é a tempestade de vento. O **"ê"** soa aberto.',
        blocks: [
          block('Do vento ao furacão', 'Nas Antilhas, a palavra forte é outra.', [
            ['un **orage**', 'um temporal com raios'],
            ['une **tempête**', 'um vendaval'],
            ['un **cyclone**', 'um furacão'],
          ]),
        ],
      },
    }),
    s('température', 'noun', {
      definition: 'chaleur ou froid, en degrés',
      definitionPt: 'calor ou frio, em graus',
      translationPt: 'temperatura; febre', english: 'temperature', gender: 'f', topics: ['nature', 'health'],
      examples: [
        x('La ____ baisse vite là-haut.', 'température', 'A temperatura cai rápido lá em cima.'),
        x('Tu as de la ____ ?', 'température', 'Você está com febre?'),
        x('Les ____ sont douces en janvier.', 'températures', 'As temperaturas são amenas em janeiro.'),
      ],
      explanation: {
        lead: '**Température** é "temperatura". Avoir de la température é ter febre.',
        blocks: [
          block('Febre', 'Dois jeitos de dizer.', [
            ["j'ai de la **température**", 'estou com febre'],
            ["j'ai de la **fièvre**", 'estou com febre'],
          ]),
        ],
      },
    }),
    s('degré', 'noun', {
      definition: 'unité pour mesurer la chaleur',
      definitionPt: 'unidade para medir o calor',
      translationPt: 'grau', english: 'degree', gender: 'm', topics: ['nature'],
      examples: [
        x('Il fait trente ____ en bas.', 'degrés', 'Faz trinta graus lá embaixo.'),
        x('Il fait un ____ ce matin.', 'degré', 'Está um grau hoje de manhã.'),
        x("L'eau est à vingt-huit ____.", 'degrés', 'A água está a vinte e oito graus.'),
      ],
      explanation: {
        lead: '**Degré** é "grau". Degrau de escada é **une marche**.',
        blocks: [
          block('Grau ou degrau?', 'Cuidado com o parecido.', [
            ['un **degré**', 'um grau'],
            ['une **marche**', 'um degrau'],
          ]),
        ],
      },
    }),
    s('météo', 'noun', {
      definition: "informations sur le temps qu'il va faire",
      definitionPt: 'informações sobre o tempo que vai fazer',
      translationPt: 'previsão do tempo', english: 'weather forecast', gender: 'f', topics: ['nature'],
      examples: [
        x('Regarde la ____ avant de partir.', 'météo', 'Veja a previsão do tempo antes de sair.', 'i'),
        x('La ____ annonce de la pluie.', 'météo', 'A previsão anuncia chuva.'),
        x("La ____ s'est encore trompée !", 'météo', 'A previsão errou de novo!', 'pc'),
      ],
      explanation: {
        lead: '**Météo** é a previsão. O tempo lá fora é **le temps**.',
        blocks: [
          block('O tempo que passa e o que chove', 'Le temps serve para os dois.', [
            ['quel **temps** fait-il ?', 'como está o tempo?'],
            ["je n'ai pas le **temps**", 'eu não tenho tempo'],
          ]),
        ],
      },
    }),
    s('saison', 'noun', {
      definition: "une des quatre parties de l'année",
      definitionPt: 'uma das quatro partes do ano',
      translationPt: 'estação (do ano)', english: 'season', gender: 'f', topics: ['time', 'nature'],
      examples: [
        x('Quelle est ta ____ préférée ?', 'saison', 'Qual é a sua estação preferida?'),
        x('Il y a deux ____ aux Antilles.', 'saisons', 'Há duas estações nas Antilhas.'),
        x("C'est la ____ des mangues !", 'saison', 'É a época das mangas!'),
      ],
      explanation: {
        lead: '**Saison** é "estação" do ano. Estação de trem é **gare**.',
        blocks: [
          block('Estação: qual?', 'O português usa uma palavra para três.', [
            ['la **saison**', 'a estação do ano'],
            ['la **gare**', 'a estação de trem'],
            ['la **station** de métro', 'a estação de metrô'],
          ]),
          block('Nas Antilhas', 'Seca e chuvosa têm nome próprio.', [
            ['le **carême**', 'a estação seca'],
          ]),
        ],
      },
    }),
    s('printemps', 'noun', {
      definition: "période de l'année entre mars et juin, avec les fleurs",
      definitionPt: 'período do ano entre março e junho, com as flores',
      translationPt: 'primavera', english: 'spring', gender: 'm', topics: ['time', 'nature'],
      antonym: ['automne', 'outono'],
      examples: [
        x('Au ____, tout est vert.', 'printemps', 'Na primavera, tudo fica verde.'),
        x('Le ____ commence en mars en France.', 'printemps', 'A primavera começa em março na França.'),
        x("J'attends le ____ avec impatience.", 'printemps', 'Eu espero a primavera ansiosamente.'),
      ],
      explanation: {
        lead: '**Printemps** é "primavera", masculina: **le** printemps. O "ps" é mudo.',
        blocks: [
          block('Na primavera: au', 'Só ela usa au; as outras usam en.', [
            ['**au** printemps', 'na primavera'],
            ['**en** été', 'no verão', 'ɑ̃n‿ete'],
            ['**en** hiver', 'no inverno', 'ɑ̃n‿ivɛʁ'],
          ]),
        ],
      },
    }),
    s('automne', 'noun', {
      definition: "période de l'année entre septembre et décembre",
      definitionPt: 'período do ano entre setembro e dezembro',
      translationPt: 'outono', english: 'autumn', gender: 'm', topics: ['time', 'nature'],
      antonym: ['printemps', 'primavera'],
      examples: [
        x('En ____, les feuilles tombent.', 'automne', 'No outono, as folhas caem.'),
        x("L'____ à Paris est magnifique.", 'automne', 'O outono em Paris é magnífico.'),
        x("Il est né un jour d'____.", 'automne', 'Ele nasceu num dia de outono.', 'pc'),
      ],
      explanation: {
        lead: '**Automne** é "outono". O "m" é mudo: "ô-tón".',
        blocks: [
          block('Letra muda', 'Mais um "m" que não se ouve.', [
            ['auto**m**ne', 'outono'],
          ]),
        ],
      },
    }),
    s('hiver', 'noun', {
      definition: 'saison froide',
      definitionPt: 'estação fria',
      translationPt: 'inverno', english: 'winter', gender: 'm', topics: ['time', 'nature'],
      antonym: ['été', 'verão'],
      examples: [
        x("L'____, ici, il fait vingt-cinq degrés.", 'hiver', 'No inverno, aqui, faz vinte e cinco graus.'),
        x('Les touristes viennent en ____.', 'hiver', 'Os turistas vêm no inverno.'),
        x("Je n'ai jamais vu un vrai ____.", 'hiver', 'Eu nunca vi um inverno de verdade.', 'pc'),
      ],
      explanation: {
        lead: '**Hiver** é "inverno". O "h" é mudo e o "r" final se ouve.',
        blocks: [
          block('Férias de inverno', 'Os franceses vão esquiar.', [
            ["les sports d'**hiver**", 'os esportes de inverno'],
          ]),
        ],
      },
    }),
    s('source', 'noun', {
      definition: "endroit où l'eau sort de la terre ; aussi, origine d'une information",
      definitionPt: 'lugar onde a água sai da terra; também, origem de uma informação',
      translationPt: 'nascente; fonte', english: 'spring; source', gender: 'f', topics: ['nature', 'communication'],
      examples: [
        x("L'eau de cette ____ est chaude.", 'source', 'A água desta nascente é quente.'),
        x('La rivière prend sa ____ ici.', 'source', 'O rio nasce aqui.'),
        x('Quelles sont tes ____ ?', 'sources', 'Quais são as suas fontes?'),
      ],
      explanation: {
        lead: '**Source** é "nascente" de água e "fonte" de notícia. Fonte de praça é **fontaine**.',
        blocks: [
          block('Três fontes', 'A da montanha, a da praça, a da notícia.', [
            ['une **source**', 'uma nascente, uma fonte'],
            ['une **fontaine**', 'um chafariz'],
          ]),
        ],
      },
    }),
    s('herbe', 'noun', {
      definition: 'petite plante verte qui couvre le sol',
      definitionPt: 'plantinha verde que cobre o chão',
      translationPt: 'grama, erva', english: 'grass; herb', gender: 'f', topics: ['nature'],
      examples: [
        x("On s'assoit dans l'____.", 'herbe', 'A gente se senta na grama.'),
        x('Ces ____ soignent le rhume.', 'herbes', 'Estas ervas curam o resfriado.'),
        x("L'____ est encore mouillée.", 'herbe', 'A grama ainda está molhada.'),
      ],
      explanation: {
        lead: '**Herbe** é "grama". No plural, também as ervas da cozinha.',
        blocks: [
          block('Ervas daninhas', 'Para o francês, são "más".', [
            ['les mauvaises **herbes**', 'as ervas daninhas', 'le mɔvɛz‿ɛʁb'],
          ]),
        ],
      },
    }),
    s('plante', 'noun', {
      definition: 'être vivant avec des feuilles et des racines',
      definitionPt: 'ser vivo com folhas e raízes',
      translationPt: 'planta', english: 'plant', gender: 'f', topics: ['nature'],
      examples: [
        x('Cette ____ pousse sur le volcan.', 'plante', 'Esta planta cresce no vulcão.'),
        x("J'arrose mes ____ le soir.", 'plantes', 'Eu rego as minhas plantas à noite.'),
        x('Il connaît le nom de chaque ____.', 'plante', 'Ele sabe o nome de cada planta.'),
      ],
      explanation: {
        lead: '**Plante** é "planta" viva. A planta de uma casa é **un plan**.',
        blocks: [
          block('Planta e planta', 'O português usa a mesma palavra.', [
            ['une **plante**', 'uma planta (viva)'],
            ['un **plan**', 'uma planta (de casa), um plano'],
          ]),
        ],
      },
    }),
    s('insecte', 'noun', {
      definition: 'petit animal à six pattes',
      definitionPt: 'animalzinho de seis patas',
      translationPt: 'inseto', english: 'insect', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ bleu se pose sur ma main.', 'insecte', 'Um inseto azul pousa na minha mão.'),
        x('Les ____ adorent cette lampe.', 'insectes', 'Os insetos adoram esta lâmpada.'),
        x("Je n'aime pas les ____.", 'insectes', 'Eu não gosto de insetos.'),
      ],
      explanation: {
        lead: '**Insecte** é "inseto". O "c" se ouve: "ã-sékt".',
        blocks: [
          block('Bestiole', 'O jeito familiar de falar de qualquer bichinho.', [
            ['une **bestiole**', 'um bichinho'],
          ]),
        ],
      },
    }),
    s('moustique', 'noun', {
      definition: 'petit animal volant qui pique la peau',
      definitionPt: 'pequeno animal voador que pica a pele',
      translationPt: 'mosquito, pernilongo', english: 'mosquito', gender: 'm', topics: ['animals'],
      examples: [
        x("Un ____ m'a piqué.", 'moustique', 'Um mosquito me picou.', 'pc'),
        x('Il y a trop de ____ ce soir.', 'moustiques', 'Tem mosquito demais hoje à noite.'),
        x("Ce ____ m'empêche de dormir.", 'moustique', 'Este mosquito não me deixa dormir.'),
      ],
      explanation: {
        lead: '**Moustique** é "mosquito". O nosso "o" vira **"ou"** outra vez.',
        blocks: [
          block('Mosquiteiro', 'A rede em volta da cama.', [
            ['une **moustiquaire**', 'um mosquiteiro'],
          ]),
        ],
      },
    }),
    s('serpent', 'noun', {
      definition: 'animal long, sans pattes',
      definitionPt: 'animal comprido, sem patas',
      translationPt: 'cobra, serpente', english: 'snake', gender: 'm', topics: ['animals'],
      examples: [
        x("Il n'y a pas de ____ dangereux ici.", 'serpent', 'Não há cobra perigosa aqui.'),
        x('Un ____ dormait sur la pierre.', 'serpent', 'Uma cobra dormia na pedra.', 'im'),
        x('Il a peur des ____.', 'serpents', 'Ele tem medo de cobras.'),
      ],
      explanation: {
        lead: '**Serpent** é "cobra" e é masculino: un serpent.',
        blocks: [
          block('Cobra em francês', 'É só aquela que abre o pescoço, a naja.', [
            ['un **cobra**', 'uma naja'],
          ]),
        ],
      },
    }),
    s('paysage', 'noun', {
      definition: "partie de la nature qu'on voit d'un endroit",
      definitionPt: 'parte da natureza que se vê de um lugar',
      translationPt: 'paisagem', english: 'landscape', gender: 'm', topics: ['nature'],
      examples: [
        x('Quel ____ !', 'paysage', 'Que paisagem!'),
        x('Le ____ change à chaque virage.', 'paysage', 'A paisagem muda a cada curva.'),
        x('Elle peint des ____.', 'paysages', 'Ela pinta paisagens.'),
      ],
      explanation: {
        lead: '**Paysage** é "paisagem", mas é **masculino**. Dentro dele mora **pays**.',
        blocks: [
          block('Soletrando', 'O "ay" soa "êi": "pê-i-záj".', [
            ['un beau **paysage**', 'uma bela paisagem'],
          ]),
        ],
      },
    }),
    s('vue', 'noun', {
      definition: "ce qu'on voit d'un lieu ; aussi, le sens des yeux",
      definitionPt: 'o que se vê de um lugar; também, o sentido dos olhos',
      translationPt: 'vista; visão', english: 'view; sight', gender: 'f', topics: ['places', 'health'],
      examples: [
        x("D'ici, la ____ est superbe.", 'vue', 'Daqui, a vista é linda.'),
        x('Il a une mauvaise ____.', 'vue', 'Ele enxerga mal.'),
        x('On cherche une chambre avec ____.', 'vue', 'Procuramos um quarto com vista.'),
      ],
      explanation: {
        lead: '**Vue** é "vista" e "visão". Vem do particípio de voir: vu.',
        blocks: [
          block('Ponto de vista', 'Junta com point.', [
            ['un point de **vue**', 'um ponto de vista'],
            ['avec **vue** sur la mer', 'com vista para o mar'],
          ]),
        ],
      },
    }),
    s('énergie', 'noun', {
      definition: 'force pour agir ; aussi, électricité par exemple',
      definitionPt: 'força para agir; também, eletricidade, por exemplo',
      translationPt: 'energia', english: 'energy', gender: 'f', topics: ['health'],
      examples: [
        x("Je n'ai plus d'____.", 'énergie', 'Não tenho mais energia.'),
        x("Les bananes donnent de l'____.", 'énergie', 'Banana dá energia.'),
        x("Le volcan produit de l'____.", 'énergie', 'O vulcão produz energia.'),
      ],
      explanation: {
        lead: '**Énergie** é "energia". O **"gie"** soa "ji", com força no fim.',
        blocks: [
          block('Conta de luz', 'O francês fala em eletricidade.', [
            ["la facture d'**électricité**", 'a conta de luz'],
          ]),
        ],
      },
    }),
    s('effort', 'noun', {
      definition: 'travail du corps ou de la tête pour réussir',
      definitionPt: 'trabalho do corpo ou da cabeça para conseguir',
      translationPt: 'esforço', english: 'effort', gender: 'm', topics: ['sports', 'health'],
      examples: [
        x('Encore un petit ____ !', 'effort', 'Só mais um esforcinho!'),
        x("Il a fait beaucoup d'____.", 'efforts', 'Ele se esforçou muito.', 'pc'),
        x('Cette montée demande un gros ____.', 'effort', 'Esta subida exige um grande esforço.'),
      ],
      explanation: {
        lead: '**Effort** é "esforço". O "t" é mudo e o "r" se ouve.',
        blocks: [
          block('Esforçar-se', 'O francês "faz esforços".', [
            ['fais un **effort** !', 'esforce-se!', 'fɛ œ̃n‿efɔʁ'],
          ]),
        ],
      },
    }),
    s('repos', 'noun', {
      definition: 'moment sans travail ni sport',
      definitionPt: 'momento sem trabalho nem esporte',
      translationPt: 'descanso', english: 'rest', gender: 'm', topics: ['health'],
      antonym: ['travail', 'trabalho'],
      examples: [
        x('Tu as besoin de ____.', 'repos', 'Você precisa de descanso.'),
        x('Le lundi est son jour de ____.', 'repos', 'Segunda é o dia de folga dele.'),
        x('Le médecin conseille le ____.', 'repos', 'O médico recomenda repouso.'),
      ],
      explanation: {
        lead: '**Repos** é "descanso". O "s" é mudo: "re-pô".',
        blocks: [
          block('Dia de folga', 'O francês diz "dia de repouso".', [
            ['un jour de **repos**', 'um dia de folga'],
          ]),
        ],
      },
    }),
    s('glissant', 'adjective', {
      definition: "où on risque de tomber, quand c'est mouillé par exemple",
      definitionPt: 'onde se pode cair, quando está molhado, por exemplo',
      translationPt: 'escorregadio', english: 'slippery', topics: ['descriptions'],
      examples: [
        x('Attention, le sentier est ____.', 'glissant', 'Cuidado, a trilha está escorregadia.'),
        x('La route est ____ sous la pluie.', 'glissante', 'A estrada fica escorregadia na chuva.'),
        x('Ces pierres sont ____.', 'glissantes', 'Estas pedras são escorregadias.'),
      ],
      explanation: {
        lead: '**Glissant** vem de glisser: "que faz escorregar".',
        blocks: [
          block('O "-ant" que descreve', 'Do verbo ao adjetivo.', [
            ['gliss**ant**', 'escorregadio'],
            ['brûl**ant**', 'pelando'],
            ['intéress**ant**', 'interessante'],
          ]),
        ],
      },
    }),
    s('épuisé', 'adjective', {
      definition: 'très, très fatigué ; aussi, tout vendu',
      definitionPt: 'muito, muito cansado; também, todo vendido',
      translationPt: 'exausto; esgotado', english: 'exhausted; sold out', topics: ['health'],
      examples: [
        x('Je suis ____, arrêtons-nous.', 'épuisé', 'Estou exausto, vamos parar.'),
        x('Elle est rentrée ____.', 'épuisée', 'Ela voltou exausta.', 'pc'),
        x('Désolé, ce guide est ____.', 'épuisé', 'Desculpe, este guia está esgotado.'),
      ],
      explanation: {
        lead: '**Épuisé** é "exausto" e "esgotado". Vem de **puits** (poço): o poço secou.',
        blocks: [
          block('Do cansado ao exausto', 'A escada do cansaço.', [
            ['**fatigué**', 'cansado'],
            ['**crevé**', 'morto de cansaço (informal)'],
            ['**épuisé**', 'exausto'],
          ]),
        ],
      },
    }),
    s('gris', 'adjective', {
      definition: 'entre le noir et le blanc',
      definitionPt: 'entre o preto e o branco',
      translationPt: 'cinza', english: 'grey', topics: ['descriptions'],
      examples: [
        x('Le ciel est tout ____.', 'gris', 'O céu está todo cinza.'),
        x('Une fumée ____ sort du cratère.', 'grise', 'Uma fumaça cinza sai da cratera.'),
        x('Il a les cheveux ____.', 'gris', 'Ele tem cabelo grisalho.'),
      ],
      explanation: {
        lead: '**Gris** é "cinza". O "s" é mudo no masculino e soa "z" em grise.',
        blocks: [
          block('Cinza, a cinza', 'A cor é uma; o pó, outra.', [
            ['**gris**', 'cinza (cor)'],
            ['la **cendre**', 'a cinza (do fogo)'],
          ]),
        ],
      },
    }),
    s('naturel', 'adjective', {
      definition: 'qui vient de la nature',
      definitionPt: 'que vem da natureza',
      translationPt: 'natural', english: 'natural', topics: ['descriptions'],
      antonym: ['artificiel', 'artificial'],
      examples: [
        x('Cette piscine est ____.', 'naturelle', 'Esta piscina é natural.'),
        x("C'est un parc ____.", 'naturel', 'É um parque natural.'),
        x('Ses cheveux sont ____.', 'naturels', 'O cabelo dela é natural.'),
      ],
      explanation: {
        lead: '**Naturel** é "natural". O nosso "-al" às vezes vira **"-el"**.',
        blocks: [
          block('"-al" que vira "-el"', 'O feminino dobra o "l".', [
            ['natur**el**, natur**elle**', 'natural'],
            ['norm**al**, norm**ale**', 'normal'],
          ]),
        ],
      },
    }),
    s('pur', 'adjective', {
      definition: 'sans mélange, très propre',
      definitionPt: 'sem mistura, muito limpo',
      translationPt: 'puro', english: 'pure', topics: ['descriptions'],
      examples: [
        x("L'air est ____ là-haut.", 'pur', 'O ar é puro lá em cima.'),
        x("C'est de l'eau ____.", 'pure', 'É água pura.'),
        x('Ce jus est cent pour cent ____.', 'pur', 'Este suco é cem por cento puro.'),
      ],
      explanation: {
        lead: '**Pur** é "puro". O **"u"** pede biquinho e o "r" se ouve.',
        blocks: [
          block('Pura verdade', 'A expressão também existe.', [
            ["c'est la **pure** vérité", 'é a pura verdade'],
          ]),
        ],
      },
    }),
    s('agréable', 'adjective', {
      definition: 'qui fait plaisir',
      definitionPt: 'que dá prazer',
      translationPt: 'agradável', english: 'pleasant', topics: ['descriptions'],
      antonym: ['désagréable', 'desagradável'],
      examples: [
        x('Il y a un petit vent ____.', 'agréable', 'Tem um ventinho agradável.'),
        x('Nos voisins sont très ____.', 'agréables', 'Nossos vizinhos são muito agradáveis.'),
        x('Quelle soirée ____ !', 'agréable', 'Que noite agradável!'),
      ],
      explanation: {
        lead: '**Agréable** é "agradável". O nosso "-ável" vira **"-able"**.',
        blocks: [
          block('O "-ável" francês', 'Três para levar.', [
            ['agré**able**', 'agradável'],
            ['confort**able**', 'confortável'],
            ['ador**able**', 'adorável'],
          ]),
        ],
      },
    }),
    s('capable', 'adjective', {
      definition: 'qui peut faire quelque chose',
      definitionPt: 'que pode fazer alguma coisa',
      translationPt: 'capaz', english: 'able, capable', topics: ['descriptions'],
      antonym: ['incapable', 'incapaz'],
      examples: [
        x("Tu es ____ d'y arriver.", 'capable', 'Você é capaz de conseguir.'),
        x('Je ne suis pas ____ de courir.', 'capable', 'Eu não consigo correr.'),
        x('Ils sont ____ de tout !', 'capables', 'Eles são capazes de tudo!'),
      ],
      explanation: {
        lead: '**Capable** é "capaz". Depois vem **"de"**, igual ao português.',
        blocks: [
          block('Capaz de', 'Com verbo ou com coisa.', [
            ['**capable de** tout', 'capaz de tudo'],
          ]),
        ],
      },
    }),
  ],
}
