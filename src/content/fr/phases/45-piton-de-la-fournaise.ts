import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 45: Piton de la Fournaise. An active volcano: lava, sensors, forecasts, alerts and calm
// nerves.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:21'].boss

export const phase45: Phase = {
  id: 'fr:b1:21',
  number: 45,
  cefr: 'B1',
  city: 'Piton de la Fournaise',
  region: 'Reunião',
  arrival: 'A estrada atravessa um planeta vermelho, sem uma árvore. No fim dela, uma montanha respira. O micro-ônibus pede para estacionar de ré.',
  senses: [
    s('jaillir', 'verb', {
      definition: 'sortir avec force, pour un liquide ou le feu',
      definitionPt: 'sair com força, para um líquido ou o fogo',
      translationPt: 'jorrar', english: 'to gush', topics: ['actions', 'nature'],
      examples: [
        x('La lave ____ à cent mètres !', 'jaillit', 'A lava jorra a cem metros!'),
        x('Une idée a ____ sous la douche.', 'jailli', 'Uma ideia brotou no chuveiro.', 'pc'),
        x("L'eau va ____ de la roche.", 'jaillir', 'A água vai jorrar da rocha.', 'inf'),
      ],
      explanation: {
        lead: 'Como **finir**. O "-ill-" soa "i": "ja-iír".',
        blocks: [
          block('Faísca', 'A da discussão.', [
            ['faire **jaillir** des étincelles', 'soltar faíscas'],
          ]),
        ],
      },
    }),
    s('gronder', 'verb', {
      definition: 'faire un bruit sourd et long ; aussi, parler fort à un enfant',
      definitionPt: 'fazer um barulho surdo e longo; também, falar bravo com uma criança',
      translationPt: 'roncar, dar bronca', english: 'to rumble', topics: ['actions', 'nature'],
      examples: [
        x('La montagne ____ depuis ce matin.', 'gronde', 'A montanha ronca desde hoje de manhã.'),
        x("Ma mère m'a ____.", 'grondé', 'A minha mãe me deu bronca.', 'pc'),
        x("On entend l'orage ____.", 'gronder', 'Ouve-se a tempestade roncar.', 'inf'),
      ],
      explanation: {
        lead: 'Vulcão, trovão e mãe: o mesmo verbo.',
        blocks: [
          block('Levar bronca', 'Do lado de quem ouve.', [
            ['se faire **gronder**', 'levar bronca'],
          ]),
        ],
      },
    }),
    s('fumer', 'verb', {
      definition: 'faire de la fumée ; aussi, prendre une cigarette',
      definitionPt: 'fazer fumaça; também, usar um cigarro',
      translationPt: 'soltar fumaça, fumar', english: 'to smoke', topics: ['actions', 'home'],
      examples: [
        x('Le sol ____ encore.', 'fume', 'O chão ainda solta fumaça.'),
        x('Il a arrêté de ____.', 'fumer', 'Ele parou de fumar.', 'inf'),
        x('Le volcan a ____ toute la semaine.', 'fumé', 'O vulcão soltou fumaça a semana toda.', 'pc'),
      ],
      explanation: {
        lead: 'Peixe e presunto também: **du saumon fumé**.',
        blocks: [
          block('Defumado', 'No café da manhã chique.', [
            ['du saumon **fumé**', 'salmão defumado'],
          ]),
        ],
      },
    }),
    s('refroidir', 'verb', {
      definition: 'rendre ou devenir plus froid',
      definitionPt: 'tornar ou ficar mais frio',
      translationPt: 'esfriar', english: 'to cool', topics: ['actions'],
      antonym: ['réchauffer', 'aquecer'],
      examples: [
        x('La lave met des mois à ____.', 'refroidir', 'A lava leva meses para esfriar.', 'inf'),
        x('Ton café ____ !', 'refroidit', 'O seu café está esfriando!'),
        x("L'air a ____ d'un coup.", 'refroidi', 'O ar esfriou de repente.', 'pc'),
      ],
      explanation: {
        lead: '**Froid** dentro de um verbo: **re** + **froid** + **ir**.',
        blocks: [
          block('Tomar frio', '"Pegar frio".', [
            ['attraper **froid**', 'pegar um resfriado'],
          ]),
        ],
      },
    }),
    s('évacuer', 'verb', {
      definition: "faire sortir tout le monde d'un lieu dangereux",
      definitionPt: 'fazer todos saírem de um lugar perigoso',
      translationPt: 'evacuar', english: 'to evacuate', topics: ['actions'],
      examples: [
        x('On ____ le village par prudence.', 'évacue', 'O vilarejo está sendo evacuado por prudência.'),
        x('Ils ont ____ trois cents personnes.', 'évacué', 'Eles evacuaram trezentas pessoas.', 'pc'),
        x('Il faut ____ le parking.', 'évacuer', 'É preciso evacuar o estacionamento.', 'inf'),
      ],
      explanation: {
        lead: 'No alto-falante, é a palavra que se obedece sem discutir.',
        blocks: [
          block('No prédio', 'Olhe o mapa na porta.', [
            ["le plan d'**évacuation**", 'o plano de evacuação'],
          ]),
        ],
      },
    }),
    s('alerter', 'verb', {
      definition: "prévenir d'un danger",
      definitionPt: 'avisar de um perigo',
      translationPt: 'alertar', english: 'to alert', topics: ['actions', 'communication'],
      examples: [
        x("Les capteurs ____ l'équipe.", 'alertent', 'Os sensores alertam a equipe.'),
        x('Une vieille dame a ____ les pompiers.', 'alerté', 'Uma senhora alertou os bombeiros.', 'pc'),
        x('Qui va ____ les touristes ?', 'alerter', 'Quem vai alertar os turistas?', 'inf'),
      ],
      explanation: {
        lead: 'Do italiano *all\'erta*: "de pé!".',
        blocks: [
          block('Em alerta', 'O estado.', [
            ['être en **alerte**', 'estar em alerta'],
          ]),
        ],
      },
    }),
    s('surveiller', 'verb', {
      definition: 'regarder avec attention pour éviter un problème',
      definitionPt: 'olhar com atenção para evitar um problema',
      translationPt: 'vigiar', english: 'to monitor', topics: ['actions'],
      examples: [
        x('Elle ____ le volcan jour et nuit.', 'surveille', 'Ela vigia o vulcão dia e noite.'),
        x('Tu peux ____ mon sac ?', 'surveiller', 'Você pode vigiar a minha bolsa?', 'inf'),
        x('On a ____ le lait... et il a débordé.', 'surveillé', 'A gente vigiou o leite... e ele derramou.', 'pc'),
      ],
      explanation: {
        lead: 'Na praia: **baignade surveillée**, "banho vigiado", tem salva-vidas.',
        blocks: [
          block('Placa boa', 'Pode nadar.', [
            ['plage **surveillée**', 'praia com salva-vidas'],
          ]),
        ],
      },
    }),
    s('lave', 'noun', {
      definition: "roche liquide et brûlante qui sort d'un volcan",
      definitionPt: 'rocha líquida e muito quente que sai de um vulcão',
      translationPt: 'lava', english: 'lava', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ coule vers la mer.', 'lave', 'A lava corre para o mar.'),
        x('La ____ a coupé la route.', 'lave', 'A lava cortou a estrada.', 'pc'),
        x('On marche sur de la vieille ____.', 'lave', 'A gente anda em lava antiga.'),
      ],
      explanation: {
        lead: 'Atenção: **il lave** é "ele lava". Nada a ver com o vulcão!',
        blocks: [
          block('Louça ou vulcão', 'Mesma escrita.', [
            ['il **lave** les assiettes', 'ele lava os pratos'],
            ['un fleuve de **lave**', 'um rio de lava'],
          ]),
        ],
      },
    }),
    s('cratère', 'noun', {
      definition: "grand trou en haut d'un volcan",
      definitionPt: 'grande buraco no alto de um vulcão',
      translationPt: 'cratera', english: 'crater', gender: 'm', topics: ['nature'],
      examples: [
        x('On fait le tour du ____.', 'cratère', 'A gente dá a volta na cratera.'),
        x('Le ____ a trois cents mètres de profondeur.', 'cratère', 'A cratera tem trezentos metros de profundidade.'),
        x('La Lune est pleine de ____.', 'cratères', 'A Lua é cheia de crateras.'),
      ],
      explanation: {
        lead: 'Masculino: **un cratère**, uma cratera.',
        blocks: [
          block('Troca de gênero', 'Mais um para a lista.', [
            ['**un** cratère, **un** masque', 'uma cratera, uma máscara'],
          ]),
        ],
      },
    }),
    s('cendre', 'noun', {
      definition: 'poudre grise qui reste après le feu',
      definitionPt: 'pó cinza que sobra depois do fogo',
      translationPt: 'cinza', english: 'ash', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ couvre les voitures.', 'cendre', 'A cinza cobre os carros.'),
        x('Il y a de la ____ dans mon café.', 'cendre', 'Tem cinza no meu café.'),
        x('Les ____ sont encore chaudes.', 'cendres', 'As cinzas ainda estão quentes.'),
      ],
      explanation: {
        lead: 'Cinderela vem daí: **Cendrillon**, a menina das cinzas.',
        blocks: [
          block('Gata Borralheira', 'O nome francês.', [
            ['**Cendrillon** et sa chaussure', 'a Cinderela e o seu sapato'],
          ]),
        ],
      },
    }),
    s('roche', 'noun', {
      definition: 'matière dure de la terre',
      definitionPt: 'matéria dura da terra',
      translationPt: 'rocha', english: 'rock', gender: 'f', topics: ['nature'],
      examples: [
        x('Cette ____ a dix ans, elle est toute jeune.', 'roche', 'Esta rocha tem dez anos, é novinha.'),
        x("La ____ flotte ! C'est une pierre ponce.", 'roche', 'A rocha boia! É uma pedra-pomes.'),
        x('Des ____ noires brillent au soleil.', 'roches', 'Rochas pretas brilham no sol.'),
      ],
      explanation: {
        lead: '**Roche** é o material; **un rocher**, o pedregulho onde se senta.',
        blocks: [
          block('Claro como água', '"Claro como água de rocha".', [
            ["clair comme de l'eau de **roche**", 'claro como água'],
          ]),
        ],
      },
    }),
    s('éruption', 'noun', {
      definition: 'moment où un volcan lance du feu',
      definitionPt: 'momento em que um vulcão lança fogo',
      translationPt: 'erupção', english: 'eruption', gender: 'f', topics: ['nature'],
      examples: [
        x("L'____ a commencé à minuit.", 'éruption', 'A erupção começou à meia-noite.', 'pc'),
        x('Deux ____ par an, en moyenne.', 'éruptions', 'Duas erupções por ano, em média.'),
        x("Toute l'île monte voir l'____.", 'éruption', 'A ilha inteira sobe para ver a erupção.'),
      ],
      explanation: {
        lead: 'Um "r" a menos que em português: **éruption**.',
        blocks: [
          block('Na pele', 'Também coça.', [
            ['une **éruption** de boutons', 'uma erupção de espinhas'],
          ]),
        ],
      },
    }),
    s('magma', 'noun', {
      definition: 'roche liquide sous la terre',
      definitionPt: 'rocha líquida debaixo da terra',
      translationPt: 'magma', english: 'magma', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ monte doucement.', 'magma', 'O magma sobe devagar.'),
        x('Sous nos pieds, il y a du ____.', 'magma', 'Debaixo dos nossos pés, tem magma.'),
        x('Le ____ cherche une sortie.', 'magma', 'O magma procura uma saída.'),
      ],
      explanation: {
        lead: 'Dentro da terra é **magma**; fora, vira **lave**.',
        blocks: [
          block('Mesma sopa', 'Dois endereços.', [
            ['le **magma** devient de la **lave**', 'o magma vira lava'],
          ]),
        ],
      },
    }),
    s('prédire', 'verb', {
      definition: 'dire ce qui va arriver',
      definitionPt: 'dizer o que vai acontecer',
      translationPt: 'prever', english: 'to predict', topics: ['actions', 'time'],
      examples: [
        x('On ne peut pas tout ____.', 'prédire', 'Não se pode prever tudo.', 'inf'),
        x("Elle a ____ l'éruption à une heure près.", 'prédit', 'Ela previu a erupção com uma hora de diferença.', 'pc'),
        x('Les capteurs ____ une nuit agitée.', 'prédisent', 'Os sensores preveem uma noite agitada.'),
      ],
      explanation: {
        lead: 'Como **dire**, mas com **vous**: **vous prédisez**, não "prédites".',
        blocks: [
          block('Previsão do tempo', 'Outra palavra.', [
            ['les **prévisions** météo', 'a previsão do tempo'],
          ]),
        ],
      },
    }),
    s('paniquer', 'verb', {
      definition: "avoir si peur qu'on ne réfléchit plus",
      definitionPt: 'ter tanto medo que não se pensa mais',
      translationPt: 'entrar em pânico', english: 'to panic', topics: ['actions', 'feelings'],
      examples: [
        x('Ne ____ pas !', 'paniquez', 'Não entrem em pânico!', 'i'),
        x('Il a ____ au premier bruit.', 'paniqué', 'Ele entrou em pânico no primeiro barulho.', 'pc'),
        x("Je ____ dès qu'il faut parler en public.", 'panique', 'Entro em pânico quando preciso falar em público.'),
      ],
      explanation: {
        lead: 'De Pã, o deus que assustava os rebanhos. Nome: **la panique**.',
        blocks: [
          block('Calma, pessoal', 'Frase de elevador.', [
            ['pas de **panique** !', 'sem pânico!'],
          ]),
        ],
      },
    }),
    s('se précipiter', 'verb', {
      definition: 'courir ou agir trop vite',
      definitionPt: 'correr ou agir rápido demais',
      translationPt: 'precipitar-se, correr', english: 'to rush', topics: ['actions'],
      examples: [
        x('Tout le monde se ____ à la fenêtre.', 'précipite', 'Todo mundo corre para a janela.'),
        x('Je me suis ____ pour la photo.', 'précipité', 'Corri para tirar a foto.', 'pc'),
        x('Il ne faut pas se ____.', 'précipiter', 'Não é preciso se precipitar.', 'inf'),
      ],
      explanation: {
        lead: 'Nome: **la précipitation**, a pressa. No plural, é chuva.',
        blocks: [
          block('No boletim do tempo', 'Plural molhado.', [
            ['de fortes **précipitations**', 'chuvas fortes'],
          ]),
        ],
      },
    }),
    s('interdire', 'verb', {
      definition: "dire que c'est défendu",
      definitionPt: 'dizer que não pode',
      translationPt: 'proibir', english: 'to forbid', topics: ['actions', 'communication'],
      antonym: ['autoriser', 'autorizar'],
      examples: [
        x("Le préfet ____ l'accès au cratère.", 'interdit', 'O governador proíbe o acesso à cratera.'),
        x("On m'a ____ de fumer ici.", 'interdit', 'Proibiram-me de fumar aqui.', 'pc'),
        x("Je t'____ de monter seul !", 'interdis', 'Proíbo você de subir sozinho!'),
      ],
      explanation: {
        lead: '**Interdire à** alguém **de** fazer. Placa: **interdit**.',
        blocks: [
          block('Na placa', 'O que mais se lê.', [
            ['accès **interdit**', 'acesso proibido'],
          ]),
        ],
      },
    }),
    s('autoriser', 'verb', {
      definition: 'donner la permission',
      definitionPt: 'dar permissão',
      translationPt: 'autorizar, permitir', english: 'to authorize', topics: ['actions', 'communication'],
      antonym: ['interdire', 'proibir'],
      examples: [
        x('Le parc ____ les visites le matin.', 'autorise', 'O parque autoriza as visitas de manhã.'),
        x('Elle nous a ____ à entrer.', 'autorisés', 'Ela nos autorizou a entrar.', 'pc'),
        x("Tu vas l'____ à partir ?", 'autoriser', 'Você vai autorizar a saída dele?', 'inf'),
      ],
      explanation: {
        lead: '**Autoriser à** + infinitivo; **interdire de** + infinitivo.',
        blocks: [
          block('"À" ou "de"', 'As duas placas.', [
            ['autorisé **à** entrer', 'autorizado a entrar'],
            ["interdit **d'**entrer", 'proibido entrar'],
          ]),
        ],
      },
    }),
    s('calmer', 'verb', {
      definition: 'rendre moins agité',
      definitionPt: 'deixar menos agitado',
      translationPt: 'acalmar', english: 'to calm', topics: ['actions', 'feelings'],
      antonym: ['énerver', 'irritar'],
      examples: [
        x('Sa voix ____ tout le monde.', 'calme', 'A voz dela acalma todo mundo.'),
        x("____-toi, ce n'est que de la fumée.", 'Calme', 'Acalme-se, é só fumaça.', 'i'),
        x("Le thé m'a ____.", 'calmé', 'O chá me acalmou.', 'pc'),
      ],
      explanation: {
        lead: 'Com "se": **se calmer**. Também a dor: **un calmant**.',
        blocks: [
          block('Pedido', 'Entre amigos.', [
            ['on se **calme** !', 'vamos nos acalmar!'],
          ]),
        ],
      },
    }),
    s('rassurer', 'verb', {
      definition: "enlever la peur de quelqu'un",
      definitionPt: 'tirar o medo de alguém',
      translationPt: 'tranquilizar', english: 'to reassure', topics: ['actions', 'feelings'],
      antonym: ['inquiéter', 'preocupar'],
      examples: [
        x('Tu me ____ !', 'rassures', 'Você me tranquiliza!'),
        x('Elle a ____ les enfants.', 'rassuré', 'Ela tranquilizou as crianças.', 'pc'),
        x("Pour vous ____, j'ai un casque.", 'rassurer', 'Para tranquilizar vocês, tenho um capacete.', 'inf'),
      ],
      explanation: {
        lead: 'Dentro está **sûr**, "seguro".',
        blocks: [
          block('Fique tranquilo', 'Formal.', [
            ['**rassurez**-vous', 'fique tranquilo'],
          ]),
        ],
      },
    }),
    s('alerte', 'noun', {
      definition: "signal qui prévient d'un danger",
      definitionPt: 'sinal que avisa de um perigo',
      translationPt: 'alerta', english: 'alert', gender: 'f', topics: ['communication'],
      examples: [
        x("L'____ est passée au rouge.", 'alerte', 'O alerta passou para vermelho.', 'pc'),
        x("Fausse ____, c'était la cafetière !", 'alerte', 'Alarme falso, era a cafeteira!', 'im'),
        x('Trois ____ dans la même nuit.', 'alertes', 'Três alertas na mesma noite.'),
      ],
      explanation: {
        lead: 'Feminino: **une alerte**. O contrário de susto: **fausse alerte**.',
        blocks: [
          block('Alarme falso', 'Suspiro coletivo.', [
            ['fausse **alerte** !', 'alarme falso!'],
          ]),
        ],
      },
    }),
    s('risqué', 'adjective', {
      definition: 'avec du danger',
      definitionPt: 'com perigo',
      translationPt: 'arriscado', english: 'risky', topics: ['descriptions'],
      antonym: ['sûr', 'seguro'],
      examples: [
        x("C'est trop ____ ce soir.", 'risqué', 'É arriscado demais esta noite.'),
        x("C'est une idée ____.", 'risquée', 'É uma ideia arriscada.'),
        x('Il aime les paris ____.', 'risqués', 'Ele gosta de apostas arriscadas.'),
      ],
      explanation: {
        lead: 'Nome **risque**, verbo **risquer**: "correr o risco de".',
        blocks: [
          block('Pode acontecer', 'Verbo muito falado.', [
            ['il **risque** de pleuvoir', 'pode ser que chova'],
          ]),
        ],
      },
    }),
    s('séisme', 'noun', {
      definition: 'quand la terre tremble',
      definitionPt: 'quando a terra treme',
      translationPt: 'terremoto, sismo', english: 'earthquake', gender: 'm', topics: ['nature'],
      examples: [
        x("Le ____ a réveillé toute l'île.", 'séisme', 'O terremoto acordou a ilha inteira.', 'pc'),
        x('On enregistre cent petits ____ par jour.', 'séismes', 'Registram-se cem pequenos sismos por dia.'),
        x('Ce ____ était de force deux.', 'séisme', 'Este sismo foi de força dois.', 'im'),
      ],
      explanation: {
        lead: 'No jornal, **séisme**; na conversa, **tremblement de terre**.',
        blocks: [
          block('Falado', '"Tremor de terra".', [
            ['un **tremblement** de terre', 'um terremoto'],
          ]),
        ],
      },
    }),
    s('secousse', 'noun', {
      definition: 'mouvement brusque et fort',
      definitionPt: 'movimento brusco e forte',
      translationPt: 'tremor, solavanco', english: 'jolt', gender: 'f', topics: ['nature'],
      examples: [
        x('Tu as senti la ____ ?', 'secousse', 'Você sentiu o tremor?', 'pc'),
        x('La première ____ a cassé un verre.', 'secousse', 'O primeiro tremor quebrou um copo.', 'pc'),
        x("Encore trois ____, et tout s'arrête.", 'secousses', 'Mais três tremores, e tudo para.'),
      ],
      explanation: {
        lead: 'Do verbo **secouer**, "sacudir".',
        blocks: [
          block('Sacudir', 'Tapete ou preguiçoso.', [
            ['**secouer** un tapis', 'sacudir um tapete'],
          ]),
        ],
      },
    }),
    s('gaz', 'noun', {
      definition: "matière comme l'air, ni solide ni liquide",
      definitionPt: 'matéria como o ar, nem sólida nem líquida',
      translationPt: 'gás', english: 'gas', gender: 'm', topics: ['nature', 'home'],
      examples: [
        x("Ce ____ sent l'œuf pourri.", 'gaz', 'Este gás tem cheiro de ovo podre.'),
        x('Ferme le ____ avant de sortir.', 'gaz', 'Desligue o gás antes de sair.', 'i'),
        x('Des ____ sortent de la fissure.', 'gaz', 'Gases saem da fissura.'),
      ],
      explanation: {
        lead: 'O "z" se ouve: "gáz". No plural, não muda.',
        blocks: [
          block('Água com gás', 'No restaurante.', [
            ["de l'eau **gazeuse**", 'água com gás'],
          ]),
        ],
      },
    }),
    s('soufre', 'noun', {
      definition: 'matière jaune qui sent mauvais',
      definitionPt: 'matéria amarela que cheira mal',
      translationPt: 'enxofre', english: 'sulfur', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ pique les yeux.', 'soufre', 'O enxofre arde nos olhos.'),
        x('La roche est jaune de ____.', 'soufre', 'A rocha está amarela de enxofre.'),
        x('Ça sent le ____, reculez !', 'soufre', 'Está cheirando a enxofre, afastem-se!'),
      ],
      explanation: {
        lead: 'Um "f": **le soufre** (enxofre); dois: **il souffre** (ele sofre).',
        blocks: [
          block('Um "f" ou dois', 'Soam iguais.', [
            ['du **soufre**', 'enxofre'],
            ['il **souffre**', 'ele sofre'],
          ]),
        ],
      },
    }),
    s('fissure', 'noun', {
      definition: 'petite ouverture longue dans un mur ou une roche',
      definitionPt: 'pequena abertura comprida numa parede ou rocha',
      translationPt: 'fissura, rachadura', english: 'crack', gender: 'f', topics: ['nature'],
      examples: [
        x('De la fumée sort de la ____.', 'fissure', 'Sai fumaça da fissura.'),
        x('Une ____ traverse le mur.', 'fissure', 'Uma rachadura atravessa a parede.'),
        x("Les ____ s'ouvrent pendant la nuit.", 'fissures', 'As fissuras se abrem durante a noite.'),
      ],
      explanation: {
        lead: 'Dois "s": som de "s". O verbo é **se fissurer**.',
        blocks: [
          block('Mais funda', 'Do vulcão à geleira.', [
            ['une **crevasse**', 'uma fenda'],
          ]),
        ],
      },
    }),
    s('crise', 'noun', {
      definition: 'moment très difficile',
      definitionPt: 'momento muito difícil',
      translationPt: 'crise', english: 'crisis', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Elle gère la ____ avec du café.', 'crise', 'Ela administra a crise com café.'),
        x('On a eu une ____ de rire.', 'crise', 'A gente teve um ataque de riso.', 'pc'),
        x('Les ____ ne préviennent pas.', 'crises', 'As crises não avisam.'),
      ],
      explanation: {
        lead: 'Ataque de riso, de choro, de nervos: tudo **crise**.',
        blocks: [
          block('Ataque', 'De quê?', [
            ['une **crise** cardiaque', 'um ataque cardíaco'],
          ]),
        ],
      },
    }),
    s('capteur', 'noun', {
      definition: 'petit appareil qui mesure des changements',
      definitionPt: 'aparelhinho que mede mudanças',
      translationPt: 'sensor', english: 'sensor', gender: 'm', topics: ['work', 'descriptions'],
      examples: [
        x('Cent ____ écoutent la montagne.', 'capteurs', 'Cem sensores escutam a montanha.'),
        x('Ce ____ a brûlé hier.', 'capteur', 'Este sensor queimou ontem.', 'pc'),
        x('Le ____ mesure la chaleur du sol.', 'capteur', 'O sensor mede o calor do chão.'),
      ],
      explanation: {
        lead: 'De **capter**, "captar": sinal, atenção, vibração.',
        blocks: [
          block('Do mesmo verbo', 'No celular.', [
            ['ça ne **capte** pas', 'está sem sinal'],
          ]),
        ],
      },
    }),
    s('volcanologue', 'noun', {
      definition: 'personne qui étudie les volcans',
      definitionPt: 'pessoa que estuda os vulcões',
      translationPt: 'vulcanólogo', english: 'volcanologist', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('La ____ dort trois heures par nuit.', 'volcanologue', 'A vulcanóloga dorme três horas por noite.'),
        x("Un ____ sans casque, c'est rare.", 'volcanologue', 'Um vulcanólogo sem capacete é raro.'),
        x('Les ____ descendent dans le cratère.', 'volcanologues', 'Os vulcanólogos descem na cratera.'),
      ],
      explanation: {
        lead: '**-logue** é "-logo": **psychologue**, **biologue**, **archéologue**.',
        blocks: [
          block('-logue', 'Quem estuda.', [
            ['un psycho**logue**', 'um psicólogo'],
          ]),
        ],
      },
    }),
    s('information', 'noun', {
      definition: "ce qu'on apprend sur un sujet",
      definitionPt: 'o que se fica sabendo sobre um assunto',
      translationPt: 'informação', english: 'information', gender: 'f', topics: ['communication'],
      examples: [
        x('Je cherche une ____.', 'information', 'Estou procurando uma informação.'),
        x('Les ____ arrivent en direct.', 'informations', 'As informações chegam ao vivo.'),
        x('Cette ____ est fausse.', 'information', 'Esta informação é falsa.'),
      ],
      explanation: {
        lead: 'No plural e encurtado, é o noticiário: **les infos**.',
        blocks: [
          block('O jornal da TV', 'Às oito da noite.', [
            ['regarder les **infos**', 'assistir ao noticiário'],
          ]),
        ],
      },
    }),
    s('incandescent', 'adjective', {
      definition: "si chaud qu'il brille",
      definitionPt: 'tão quente que brilha',
      translationPt: 'incandescente', english: 'glowing', topics: ['descriptions', 'nature'],
      examples: [
        x('Une rivière ____ descend la nuit.', 'incandescente', 'Um rio incandescente desce à noite.'),
        x('Le métal est ____.', 'incandescent', 'O metal está incandescente.'),
        x('Des pierres ____ volent.', 'incandescentes', 'Pedras incandescentes voam.'),
      ],
      explanation: {
        lead: 'Dentro, a família de **chandelle**, a vela: tudo o que brilha queimando.',
        blocks: [
          block('Vela', 'A prima suave.', [
            ['un dîner aux **chandelles**', 'um jantar à luz de velas'],
          ]),
        ],
      },
    }),
    s('inquiétant', 'adjective', {
      definition: "qui donne de l'inquiétude",
      definitionPt: 'que dá preocupação',
      translationPt: 'preocupante', english: 'worrying', topics: ['feelings', 'descriptions'],
      antonym: ['rassurant', 'tranquilizador'],
      examples: [
        x('Ce silence est ____.', 'inquiétant', 'Este silêncio é preocupante.'),
        x('La situation devient ____.', 'inquiétante', 'A situação está ficando preocupante.'),
        x('Des bruits ____ montent du sol.', 'inquiétants', 'Barulhos preocupantes sobem do chão.'),
      ],
      explanation: {
        lead: '**Inquiet** é quem se preocupa; **inquiétant**, o que preocupa.',
        blocks: [
          block('Quem e o quê', 'O final decide.', [
            ['je suis **inquiet**', 'estou preocupado'],
            ["c'est **inquiétant**", 'é preocupante'],
          ]),
        ],
      },
    }),
    s('imprévisible', 'adjective', {
      definition: "qu'on ne peut pas prévoir",
      definitionPt: 'que não se pode prever',
      translationPt: 'imprevisível', english: 'unpredictable', topics: ['descriptions'],
      antonym: ['prévisible', 'previsível'],
      examples: [
        x('Ce volcan est ____.', 'imprévisible', 'Este vulcão é imprevisível.'),
        x('Ma tante est ____.', 'imprévisible', 'A minha tia é imprevisível.'),
        x('Des vents ____ soufflent là-haut.', 'imprévisibles', 'Ventos imprevisíveis sopram lá em cima.'),
      ],
      explanation: {
        lead: '**im** + **pré** + **vis** + **ible**: não-antes-ver-ível. Igualzinho.',
        blocks: [
          block('Um imprevisto', 'O nome.', [
            ["j'ai eu un **imprévu**", 'tive um imprevisto'],
          ]),
        ],
      },
    }),
    s('menaçant', 'adjective', {
      definition: 'qui annonce un danger',
      definitionPt: 'que anuncia um perigo',
      translationPt: 'ameaçador', english: 'threatening', topics: ['descriptions'],
      examples: [
        x('Le ciel est ____.', 'menaçant', 'O céu está ameaçador.'),
        x("Une ombre ____ approche... c'est un chat.", 'menaçante', 'Uma sombra ameaçadora se aproxima... é um gato.'),
        x('Il a envoyé des messages ____.', 'menaçants', 'Ele mandou mensagens ameaçadoras.', 'pc'),
      ],
      explanation: {
        lead: 'A cedilha mantém o som de "s" antes do "a": **menaçant**.',
        blocks: [
          block('Cedilha', 'Antes de "a", "o", "u".', [
            ['**ça**, gar**ço**n, re**çu**', 'isso, rapaz, recibo'],
          ]),
        ],
      },
    }),
    s('toxique', 'adjective', {
      definition: 'qui contient du poison',
      definitionPt: 'que contém veneno',
      translationPt: 'tóxico', english: 'toxic', topics: ['descriptions', 'home'],
      examples: [
        x('Ces gaz sont ____.', 'toxiques', 'Estes gases são tóxicos.'),
        x('Une fumée ____ sort du trou.', 'toxique', 'Uma fumaça tóxica sai do buraco.'),
        x("J'ai quitté une relation ____.", 'toxique', 'Saí de uma relação tóxica.', 'pc'),
      ],
      explanation: {
        lead: 'O "x" soa "cs". De gás a namoro, o mesmo adjetivo.',
        blocks: [
          block('Prefixo in-', 'Fumaça demais.', [
            ['être **intoxiqué**', 'estar intoxicado'],
          ]),
        ],
      },
    }),
    s('rassurant', 'adjective', {
      definition: 'qui enlève la peur',
      definitionPt: 'que tira o medo',
      translationPt: 'tranquilizador', english: 'reassuring', topics: ['feelings', 'descriptions'],
      antonym: ['inquiétant', 'preocupante'],
      examples: [
        x('Ta voix est très ____.', 'rassurante', 'A sua voz é muito tranquilizadora.'),
        x('Le rapport est ____.', 'rassurant', 'O relatório é tranquilizador.'),
        x('Des chiffres ____, enfin !', 'rassurants', 'Números tranquilizadores, enfim!'),
      ],
      explanation: {
        lead: 'O **-ant** é o nosso "-ante" e "-dor": **rassurant**, **amusant**.',
        blocks: [
          block('-ant', 'Adjetivos que fazem algo.', [
            ['amus**ant**, intéress**ant**', 'divertido, interessante'],
          ]),
        ],
      },
    }),
    s('violemment', 'adverb', {
      definition: 'avec beaucoup de force',
      definitionPt: 'com muita força',
      translationPt: 'violentamente', english: 'violently', topics: ['descriptions'],
      antonym: ['doucement', 'suavemente'],
      examples: [
        x("La porte s'est fermée ____.", 'violemment', 'A porta se fechou violentamente.', 'pc', { wrong: ['jadis', 'étroitement', 'drôlement'] }),
        x('Le sol tremble ____.', 'violemment', 'O chão treme violentamente.', 'p', { wrong: ['jadis', 'drôlement', 'récemment'] }),
        x('Il a réagi ____.', 'violemment', 'Ele reagiu violentamente.', 'pc', { wrong: ['jadis', 'à peine', 'drôlement'] }),
      ],
      explanation: {
        lead: 'Escreve-se "-emment", soa "amã": "violamã".',
        blocks: [
          block('A regra do som', 'Todos em "amã".', [
            ['réc**emment**, prud**emment**', 'recentemente, prudentemente'],
          ]),
        ],
      },
    }),
    s('prudemment', 'adverb', {
      definition: 'en faisant attention',
      definitionPt: 'com cuidado',
      translationPt: 'prudentemente, com cuidado', english: 'carefully', topics: ['descriptions'],
      antonym: ['imprudemment', 'imprudentemente'],
      examples: [
        x('Avancez ____, ça glisse.', 'prudemment', 'Avancem com cuidado, está escorregando.', 'i', { wrong: ['violemment', 'drôlement', 'bruyamment'] }),
        x('Elle conduit ____.', 'prudemment', 'Ela dirige com cuidado.', 'p', { wrong: ['violemment', 'drôlement', 'jadis'] }),
        x('Ils se sont approchés ____.', 'prudemment', 'Eles se aproximaram com cuidado.', 'pc', { wrong: ['violemment', 'jadis', 'énormément'] }),
      ],
      explanation: {
        lead: 'De **prudent**: também com som "amã".',
        blocks: [
          block('Avó na estrada', 'Conselho de sempre.', [
            ['sois **prudent** !', 'tenha cuidado!'],
          ]),
        ],
      },
    }),
    s('calmement', 'adverb', {
      definition: "sans s'énerver",
      definitionPt: 'sem se irritar',
      translationPt: 'calmamente', english: 'calmly', topics: ['descriptions', 'feelings'],
      antonym: ['nerveusement', 'nervosamente'],
      examples: [
        x('Descendez ____ vers le bus.', 'calmement', 'Desçam calmamente até o ônibus.', 'i', { wrong: ['violemment', 'bruyamment', 'jadis'] }),
        x('Elle a parlé ____ à la radio.', 'calmement', 'Ela falou calmamente no rádio.', 'pc', { wrong: ['violemment', 'bruyamment', 'énormément'] }),
        x('Il boit son thé ____.', 'calmement', 'Ele toma o chá calmamente.', 'p', { wrong: ['violemment', 'énormément', 'bruyamment'] }),
      ],
      explanation: {
        lead: '**Calme** já termina em "-e": basta colar **-ment**.',
        blocks: [
          block('Regra simples', 'Adjetivo em "-e" + ment.', [
            ['facile, facile**ment**', 'fácil, facilmente'],
          ]),
        ],
      },
    }),
    s('fureur', 'noun', {
      definition: 'colère très forte',
      definitionPt: 'raiva muito forte',
      translationPt: 'fúria', english: 'fury', gender: 'f', topics: ['feelings'],
      examples: [
        x('Le volcan est en ____.', 'fureur', 'O vulcão está em fúria.'),
        x('Cette chanson fait ____.', 'fureur', 'Esta música está fazendo furor.'),
        x('La ____ de la mer impressionne.', 'fureur', 'A fúria do mar impressiona.'),
      ],
      explanation: {
        lead: '**Faire fureur**, "fazer furor": estar na moda.',
        blocks: [
          block('O adjetivo', 'Vermelho de raiva.', [
            ['il est **furieux**', 'ele está furioso'],
          ]),
        ],
      },
    }),
    s('randonneur', 'noun', {
      definition: 'personne qui marche dans la nature',
      definitionPt: 'pessoa que anda na natureza',
      translationPt: 'trilheiro, caminhante', english: 'hiker', gender: 'm', topics: ['sports', 'people'],
      examples: [
        x('Deux ____ sont encore là-haut !', 'randonneurs', 'Dois trilheiros ainda estão lá em cima!'),
        x('Un ____ a perdu son chapeau.', 'randonneur', 'Um trilheiro perdeu o chapéu.', 'pc'),
        x('Les ____ partent à deux heures du matin.', 'randonneurs', 'Os trilheiros partem às duas da manhã.'),
      ],
      explanation: {
        lead: 'Feminino **randonneuse**. Quem faz **une randonnée**, ou **une rando**.',
        blocks: [
          block('Trilha', 'A palavra curta.', [
            ['faire une **rando**', 'fazer uma trilha'],
          ]),
        ],
      },
    }),
    s('journaliste', 'noun', {
      definition: 'personne qui écrit ou parle dans les médias',
      definitionPt: 'pessoa que escreve ou fala na mídia',
      translationPt: 'jornalista', english: 'journalist', gender: 'm', topics: ['work', 'communication'],
      examples: [
        x("Un ____ m'a pris pour un expert.", 'journaliste', 'Um jornalista achou que eu era especialista.', 'pc'),
        x('La ____ recule en parlant.', 'journaliste', 'A jornalista recua enquanto fala.'),
        x('Les ____ sont arrivés avant la lave.', 'journalistes', 'Os jornalistas chegaram antes da lava.', 'pc'),
      ],
      explanation: {
        lead: '**Un** ou **une journaliste**: "-iste" serve aos dois.',
        blocks: [
          block('-iste', 'Como "-ista".', [
            ['un art**iste**, un dent**iste**', 'um artista, um dentista'],
          ]),
        ],
      },
    }),
    s('émission', 'noun', {
      definition: 'programme de radio ou de télé',
      definitionPt: 'programa de rádio ou de TV',
      translationPt: 'programa (de TV)', english: 'show, program', gender: 'f', topics: ['communication', 'hobbies'],
      examples: [
        x("L'____ passe à vingt heures.", 'émission', 'O programa passa às oito da noite.'),
        x("J'écoute une ____ sur les volcans.", 'émission', 'Escuto um programa sobre vulcões.'),
        x('Ces ____ sont en direct.', 'émissions', 'Estes programas são ao vivo.'),
      ],
      explanation: {
        lead: 'Programa de TV é **émission**; de computador, **logiciel** ou **programme**.',
        blocks: [
          block('Emissões', 'O outro sentido, de gás.', [
            ['les **émissions** de CO₂', 'as emissões de CO₂', 'lez‿emisjɔ̃ də se o dø'],
          ]),
        ],
      },
    }),
    s('reportage', 'noun', {
      definition: 'film ou article sur un sujet réel',
      definitionPt: 'filme ou artigo sobre um assunto real',
      translationPt: 'reportagem', english: 'news report', gender: 'm', topics: ['communication', 'hobbies'],
      examples: [
        x('Ils tournent un ____ sur le volcan.', 'reportage', 'Eles estão fazendo uma reportagem sobre o vulcão.'),
        x("Ce ____ m'a fait pleurer.", 'reportage', 'Esta reportagem me fez chorar.', 'pc'),
        x('Elle prépare ses ____ seule.', 'reportages', 'Ela prepara as reportagens sozinha.'),
      ],
      explanation: {
        lead: 'Masculino, como todo **-age**: **un reportage**.',
        blocks: [
          block('Repórter', 'A pessoa.', [
            ['un grand **reporter**', 'um repórter especial'],
          ]),
        ],
      },
    }),
    s('pression', 'noun', {
      definition: 'force qui appuie ; aussi, stress',
      definitionPt: 'força que aperta; também, estresse',
      translationPt: 'pressão', english: 'pressure', gender: 'f', topics: ['descriptions', 'feelings'],
      examples: [
        x('La ____ monte sous la montagne.', 'pression', 'A pressão sobe debaixo da montanha.'),
        x('Ne me mets pas la ____ !', 'pression', 'Não me pressione!', 'i'),
        x('Il travaille bien sous ____.', 'pression', 'Ele trabalha bem sob pressão.'),
      ],
      explanation: {
        lead: 'No bar, **une pression** é um chope!',
        blocks: [
          block('No bar', 'Outra pressão.', [
            ["une **pression**, s'il vous plaît", 'um chope, por favor'],
          ]),
        ],
      },
    }),
    s('urgent', 'adjective', {
      definition: "qu'il faut faire tout de suite",
      definitionPt: 'que é preciso fazer já',
      translationPt: 'urgente', english: 'urgent', topics: ['time', 'descriptions'],
      examples: [
        x("C'est ____ !", 'urgent', 'É urgente!'),
        x("J'ai un message ____.", 'urgent', 'Tenho uma mensagem urgente.'),
        x('Aucune affaire ____ avant dix heures.', 'urgente', 'Nenhum assunto urgente antes das dez.'),
      ],
      explanation: {
        lead: 'Hospital: **les urgences**, o pronto-socorro.',
        blocks: [
          block('Pronto-socorro', 'Sempre no plural.', [
            ['aller aux **urgences**', 'ir ao pronto-socorro'],
          ]),
        ],
      },
    }),
    s('condition', 'noun', {
      definition: 'chose nécessaire pour une autre ; aussi, état',
      definitionPt: 'coisa necessária para outra; também, estado',
      translationPt: 'condição', english: 'condition', gender: 'f', topics: ['descriptions', 'communication'],
      examples: [
        x("J'accepte, à une ____.", 'condition', 'Aceito, com uma condição.'),
        x('Les ____ sont bonnes pour monter.', 'conditions', 'As condições estão boas para subir.'),
        x('Il est en bonne ____ physique.', 'condition', 'Ele está em boa condição física.'),
      ],
      explanation: {
        lead: '**À condition de** + infinitivo; **à condition que** + subjuntivo.',
        blocks: [
          block('Com a condição de', 'O molde.', [
            ['à **condition** de revenir tôt', 'com a condição de voltar cedo'],
          ]),
        ],
      },
    }),
    s('priorité', 'noun', {
      definition: 'ce qui passe avant le reste',
      definitionPt: 'o que vem antes do resto',
      translationPt: 'prioridade', english: 'priority', gender: 'f', topics: ['descriptions', 'time'],
      examples: [
        x("La ____, c'est de sauver les gens.", 'priorité', 'A prioridade é salvar as pessoas.'),
        x('Le bus a la ____.', 'priorité', 'O ônibus tem a preferência.'),
        x('Tu dois choisir tes ____.', 'priorités', 'Você deve escolher as suas prioridades.'),
      ],
      explanation: {
        lead: 'No trânsito francês, quem vem da direita passa: **priorité à droite**.',
        blocks: [
          block('Preferência', 'A regra que assusta.', [
            ['**priorité** à droite', 'preferência à direita'],
          ]),
        ],
      },
    }),
    s('hélicoptère', 'noun', {
      definition: 'appareil volant avec de grandes pales',
      definitionPt: 'aparelho voador com grandes hélices',
      translationPt: 'helicóptero', english: 'helicopter', gender: 'm', topics: ['transport'],
      examples: [
        x("L'____ tourne autour du cratère.", 'hélicoptère', 'O helicóptero gira em volta da cratera.'),
        x('Un ____ a sauvé les randonneurs.', 'hélicoptère', 'Um helicóptero salvou os trilheiros.', 'pc'),
        x('Les ____ livrent les villages de montagne.', 'hélicoptères', 'Os helicópteros abastecem os vilarejos da montanha.'),
      ],
      explanation: {
        lead: '"H" mudo: **l\'hélicoptère**. Na fala: **l\'hélico**.',
        blocks: [
          block('Encurtado', 'Todo mundo diz.', [
            ['un **hélico**', 'um helicóptero'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Restez calmes !', {
      definition: 'pour éviter la panique dans un groupe',
      definitionPt: 'O chão treme e o copo dança na mesa.',
      translationPt: 'mantenham a calma!', english: 'Stay calm!', topics: ['communication', 'feelings'],
      example: { text: 'Restez ____ et suivez-moi !', answer: 'calmes', wrong: ['calmer', 'calme', 'calmement'], pt: 'Mantenham a calma e me sigam!' },
      explanation: {
        lead: 'Para uma pessoa só: **reste calme**.',
        blocks: [
          block('Em perigo', 'Outra ordem útil.', [
            ['ne **bougez** pas !', 'não se mexam!'],
          ]),
        ],
      },
    }),
    p("Il n'y a pas de quoi paniquer", {
      definition: "pour rassurer quelqu'un",
      definitionPt: 'O sensor apita, e a doutora continua tomando café.',
      translationPt: 'não há motivo para pânico', english: "There's nothing to panic about", topics: ['feelings'],
      example: { text: "Une petite secousse, il n'y a pas de quoi ____.", answer: 'paniquer', wrong: ['panique', 'paniquez', 'piquer'], pt: 'Um tremorzinho, não há motivo para pânico.' },
      explanation: {
        lead: '**Il n\'y a pas de quoi** + verbo: "não há motivo para". Sozinho: "de nada".',
        blocks: [
          block('De nada', 'A versão curta.', [
            ["merci ! **il n'y a pas de quoi**", 'obrigado! de nada'],
          ]),
        ],
      },
    }),
    p("C'est la goutte de trop", {
      definition: 'quand on ne supporte plus la situation',
      definitionPt: 'Três alertas, duas horas de sono e agora a cafeteira quebrou.',
      translationPt: 'já é demais', english: "It's one too many", topics: ['feelings'],
      example: { text: "Plus de café ? C'est la ____ de trop !", answer: 'goutte', wrong: ['gouttes', 'goût', 'route'], pt: 'Acabou o café? Já é demais!' },
      explanation: {
        lead: "Prima da gota d'água que faz o copo transbordar.",
        blocks: [
          block('De mais', '"Trop" no fim da frase.', [
            ["j'ai mangé une crêpe de **trop**", 'comi um crepe a mais'],
          ]),
        ],
      },
    }),
    p("On n'est jamais trop prudent", {
      definition: 'pour justifier une précaution',
      definitionPt: 'Você leva dois capacetes, só por garantia.',
      translationPt: 'todo cuidado é pouco', english: 'You can never be too careful', topics: ['communication'],
      example: { text: "Prends deux lampes, on n'est jamais trop ____.", answer: 'prudent', wrong: ['prudemment', 'prudence', 'pédant'], pt: 'Leve duas lanternas, todo cuidado é pouco.' },
      explanation: {
        lead: 'Ao pé da letra: "nunca se é prudente demais".',
        blocks: [
          block('Melhor prevenir', 'O provérbio irmão.', [
            ['mieux vaut prévenir que **guérir**', 'melhor prevenir que remediar'],
          ]),
        ],
      },
    }),
    p('Marcher sur des œufs', {
      definition: 'parler ou agir avec beaucoup de précaution',
      definitionPt: 'A chefe acordou de mau humor.',
      translationPt: 'pisar em ovos', english: 'to walk on eggshells', topics: ['communication', 'feelings'],
      example: { text: 'Avec elle, le matin, je marche sur des ____.', answer: 'œufs', wrong: ['bœufs', 'yeux', 'œuf'], pt: 'Com ela, de manhã, piso em ovos.' },
      explanation: {
        lead: 'Olho no som: **un œuf** tem "f"; **des œufs** soa só "ö".',
        blocks: [
          block('Um ovo, dois ovos', 'O "f" que some.', [
            ['un **œuf**', 'um ovo', 'œ̃n œf'],
            ['des **œufs**', 'ovos', 'dez ø'],
          ]),
        ],
      },
    }),
    p('Être sur les nerfs', {
      definition: 'être très tendu et fatigué',
      definitionPt: 'Ninguém dorme desde o primeiro tremor.',
      translationPt: 'estar com os nervos à flor da pele', english: 'to be on edge', topics: ['feelings'],
      example: { text: "Toute l'équipe est sur les ____.", answer: 'nerfs', wrong: ['nerf', 'neufs', 'mers'], pt: 'A equipe inteira está com os nervos à flor da pele.' },
      explanation: {
        lead: 'O "f" de **nerf** é mudo: "nér".',
        blocks: [
          block('Irritar', 'Do mesmo nervo.', [
            ["tu m'**énerves** !", 'você me irrita!'],
          ]),
        ],
      },
    }),
    p('Sain et sauf', {
      definition: 'vivant et sans blessure',
      definitionPt: 'Os dois trilheiros descem, cobertos de cinza.',
      translationPt: 'são e salvo', english: 'safe and sound', topics: ['home'],
      example: { text: 'Tout le groupe est rentré, sain et ____ !', answer: 'sauf', wrong: ['saufs', 'sauve', 'seul'], pt: 'O grupo inteiro voltou, são e salvo!' },
      explanation: {
        lead: 'Concorda: **sains et saufs**, **saine et sauve**.',
        blocks: [
          block('No feminino', 'As duas mudam.', [
            ['elle est **saine** et **sauve**', 'ela está sã e salva'],
          ]),
        ],
      },
    }),
    p('Le calme avant la tempête', {
      definition: 'quand la tranquillité annonce un problème',
      definitionPt: 'O vulcão parou de roncar, e isso é o que assusta.',
      translationPt: 'a calma antes da tempestade', english: 'the calm before the storm', topics: ['nature', 'time'],
      example: { text: "Ce silence, c'est le calme avant la ____.", answer: 'tempête', wrong: ['température', 'tempêtes', 'tempe'], pt: 'Este silêncio é a calma antes da tempestade.' },
      explanation: {
        lead: 'O provérbio promete também o contrário.',
        blocks: [
          block('Depois da chuva', 'O lado bom.', [
            ['après la pluie, le beau **temps**', 'depois da tempestade, vem a bonança'],
          ]),
        ],
      },
    }),
    p("J'ai eu chaud !", {
      definition: 'quand on a échappé à un danger',
      definitionPt: 'Uma pedra caiu exatamente onde você estava.',
      translationPt: 'passei um sufoco!', english: 'That was a close call!', topics: ['feelings'],
      example: { text: "La pierre est tombée à un mètre, j'ai eu ____ !", answer: 'chaud', wrong: ['froid', 'chaude', 'chou'], pt: 'A pedra caiu a um metro, passei um sufoco!' },
      explanation: {
        lead: '**J\'ai chaud** é "estou com calor"; no passado, é "escapei por pouco".',
        blocks: [
          block('Calor ou susto', 'O tempo do verbo decide.', [
            ["j'ai **chaud**", 'estou com calor'],
          ]),
        ],
      },
    }),
    p('En direct', {
      definition: 'au moment où cela se passe',
      definitionPt: 'A jornalista fala com a lava atrás dela.',
      translationPt: 'ao vivo', english: 'live', topics: ['communication', 'time'],
      example: { text: "On regarde l'éruption en ____.", answer: 'direct', wrong: ['directe', 'indirect', 'droit'], pt: 'A gente assiste à erupção ao vivo.' },
      explanation: {
        lead: 'Show ao vivo é **un concert**; gravação de show, **en live**.',
        blocks: [
          block('Gravado', 'O contrário.', [
            ['en **différé**', 'gravado'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('piton-de-la-fournaise-depart', 'Deux heures du matin', {
      cefr: 'B1',
      summaryPt: 'No estacionamento: a lanterna, a roupa de frio e as regras da guia',
      topics: ['sports', 'nature'],
      dialogue: {
        scene: 'Une guide prépare ton groupe pour monter au volcan la nuit.',
        scenePt: 'Uma guia prepara o seu grupo para subir ao vulcão à noite.',
        partner: { name: 'Lucie, guide de montagne', icon: '🔦' },
        turns: [
          { speaker: 'them', text: "Bonjour à tous ! Qui a pris de l'eau ?", pt: 'Bom dia a todos! Quem trouxe água?' },
          { speaker: 'you', text: 'Moi ! Deux litres, et deux lampes.', pt: 'Eu! Dois litros e duas lanternas.', wrong: ['Moi ! Deux litre, et deux lampes.', 'Moi ! Deux livres, et deux lampes.', 'Je ! Deux litres, et deux lampes.'] },
          { speaker: 'them', text: 'Parfait. Là-haut, il fait cinq degrés.', pt: 'Perfeito. Lá em cima, faz cinco graus.' },
          { speaker: 'you', text: 'Cinq ? Sur un volcan ?', pt: 'Cinco? Num vulcão?', wrong: ['Cinq ? Sous un volcan ?', 'Cinq ? Sur une volcan ?', 'Saint ? Sur un volcan ?'] },
          { speaker: 'them', text: 'Eh oui ! Il brûle en bas, il gèle en haut.', pt: 'Pois é! Ele queima embaixo e congela em cima.' },
          { speaker: 'you', text: 'Les ____ sont bonnes pour monter.', answer: 'conditions', wrong: ['condition', 'collections', 'constructions'], pt: 'As condições estão boas para subir.' },
          { speaker: 'them', text: 'Très bonnes. On suit les marques blanches, toujours.', pt: 'Muito boas. A gente segue as marcas brancas, sempre.' },
          { speaker: 'you', text: "D'accord. Et si je perds le groupe ?", pt: 'Certo. E se eu me perder do grupo?', wrong: ["D'accord. Et si je perdre le groupe ?", "D'accord. Et si je perds la groupe ?", "D'accord. Et se je perds le groupe ?"] },
          { speaker: 'them', text: 'Tu ne bouges plus, et tu siffles. Regarde, le voilà !', pt: 'Não se mexa mais, e assobie. Olhe, lá está ele!' },
          { speaker: 'you', text: "Le sol ____ encore. C'est normal ?", answer: 'fume', wrong: ['fumons', 'fumez', 'fumions'], pt: 'O chão ainda solta fumaça. É normal?' },
          { speaker: 'them', text: "S'il ne fumait pas, là, je m'inquiéterais.", pt: 'Se ele não soltasse fumaça, aí eu me preocuparia.' },
          { speaker: 'you', text: 'Alors, on y va ! Je suis juste derrière toi.', pt: 'Então vamos! Estou bem atrás de você.', wrong: ['Alors, on y va ! Je suis juste derrière tu.', 'Alors, on y aller ! Je suis juste derrière toi.', 'Alors, on y va ! Je suis juste dernier toi.'] },
        ],
      },
    }),
    frenchDialogue('piton-de-la-fournaise-interview', 'Le faux expert', {
      cefr: 'B1',
      summaryPt: 'Na estrada: a jornalista, o ao vivo e a confusão com o colete',
      topics: ['communication', 'work'],
      dialogue: {
        scene: 'Une journaliste te prend pour un scientifique.',
        scenePt: 'Uma jornalista acha que você é cientista.',
        partner: { name: 'Émilie, journaliste', icon: '🎙️' },
        turns: [
          { speaker: 'them', text: 'Monsieur, vous êtes volcanologue ?', pt: 'O senhor é vulcanólogo?' },
          { speaker: 'you', text: 'Non, je suis en vacances !', pt: 'Não, estou de férias!', wrong: ['Non, je suis en vacance !', "Non, j'ai en vacances !", 'Non, je suis aux vacances !'] },
          { speaker: 'them', text: 'Trop tard, on est en direct dans trois, deux...', pt: 'Tarde demais, entramos ao vivo em três, dois...' },
          { speaker: 'you', text: 'Euh... La montagne ____ depuis ce matin.', answer: 'gronde', wrong: ['grondions', 'grondent', 'gronder'], pt: 'É... A montanha ronca desde hoje de manhã.' },
          { speaker: 'them', text: "Et c'est inquiétant ?", pt: 'E é preocupante?' },
          { speaker: 'you', text: 'Pour moi, oui ! Pour elle, non.', pt: 'Para mim, sim! Para ela, não.', wrong: ['Pour moi, oui ! Pour il, non.', 'Pour je, oui ! Pour elle, non.', 'Par moi, si ! Par elle, non.'] },
          { speaker: 'them', text: '« Elle » ? La montagne ? Que conseillez-vous aux habitants ?', pt: '"Ela"? A montanha? O que aconselha aos moradores?' },
          { speaker: 'you', text: "D'écouter la docteure Payet, pas moi !", pt: 'Que escutem a doutora Payet, não a mim!', wrong: ["D'écouter la docteure Payet, pas je !", 'De écouter la docteure Payet, pas moi !', "D'écoute la docteure Payet, pas moi !"] },
          { speaker: 'them', text: 'Très sage ! Et derrière vous, ce rouge ?', pt: 'Muito sábio! E atrás do senhor, esse vermelho?' },
          { speaker: 'you', text: 'Le coucher de soleil ? Non... La ____ coule vers la mer.', answer: 'lave', wrong: ['laves', 'lampe', 'laine'], pt: 'O pôr do sol? Não... A lava corre para o mar.' },
          { speaker: 'them', text: 'Magnifique ! Merci, professeur !', pt: 'Magnífico! Obrigada, professor!' },
          { speaker: 'you', text: "Un ____ m'a pris pour un expert. Et j'ai aimé ça !", answer: 'journaliste', wrong: ['journalistes', 'journal', 'journée'], pt: 'Um jornalista achou que eu era especialista. E eu gostei!' },
        ],
      },
    }),
    frenchDialogue('piton-de-la-fournaise-cendre', 'De la cendre dans le café', {
      cefr: 'B1',
      summaryPt: 'Na pousada: a cinza, o rádio e a dona que já viu trinta erupções',
      topics: ['home', 'communication'],
      dialogue: {
        scene: "La patronne de l'auberge balaie son jardin tout gris.",
        scenePt: 'A dona da pousada varre o jardim todo cinza.',
        partner: { name: 'Marie-Ange, aubergiste', icon: '🧹' },
        turns: [
          { speaker: 'them', text: 'Bien dormi, malgré le bruit ?', pt: 'Dormiu bem, apesar do barulho?' },
          { speaker: 'you', text: 'Pas trop. La première ____ a cassé un verre.', answer: 'secousse', wrong: ['secousses', 'secours', 'seconde'], pt: 'Mais ou menos. O primeiro tremor quebrou um copo.' },
          { speaker: 'them', text: 'Le bleu ? Il était laid. Merci, le volcan !', pt: 'O azul? Era feio. Obrigada, vulcão!' },
          { speaker: 'you', text: "Il y a de la ____ dans mon café. C'est normal ?", answer: 'cendre', wrong: ['cendres', 'centre', 'ceinture'], pt: 'Tem cinza no meu café. É normal?' },
          { speaker: 'them', text: 'Ça donne du goût ! Je vous en refais un.', pt: 'Dá sabor! Vou fazer outro.' },
          { speaker: 'you', text: "Vous n'avez pas peur, vous ?", pt: 'A senhora não tem medo?', wrong: ["Vous n'avez pas de la peur, vous ?", "Vous n'êtes pas peur, vous ?", "Vous n'avez pas père, vous ?"] },
          { speaker: 'them', text: "J'en ai vu trente, des éruptions. Celui-ci est poli : il coule de l'autre côté.", pt: 'Já vi trinta erupções. Este é educado: escorre para o outro lado.' },
          { speaker: 'you', text: 'Tu me ____ !', answer: 'rassures', wrong: ['rassurer', 'rassure', 'rassurons'], pt: 'Você me tranquiliza!' },
          { speaker: 'them', text: 'Et puis, la terre noire donne les meilleures tomates.', pt: 'Além disso, a terra preta dá os melhores tomates.' },
          { speaker: 'you', text: "Alors, une omelette aux tomates, s'il vous plaît !", pt: 'Então, uma omelete de tomate, por favor!', wrong: ["Alors, un omelette aux tomates, s'il vous plaît !", "Alors, une omelette à les tomates, s'il vous plaît !", 'Alors, une omelette aux tomates, si vous plaît !'] },
          { speaker: 'them', text: 'Sans cendre, promis !', pt: 'Sem cinza, prometo!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "La docteure Payet surveille le volcan depuis trois jours et te demande de l'aider.",
      scenePt: 'A doutora Payet vigia o vulcão há três dias e pede a sua ajuda.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Enfin quelqu'un ! Vous savez faire du café ?", pt: 'Enfim, alguém! Você sabe fazer café?' },
        { speaker: 'you', text: 'Oui, docteure ! Très fort ?', pt: 'Sei, doutora! Bem forte?', wrong: ['Oui, docteure ! Très forte café ?', 'Oui, docteure ! Très fer ?', 'Oui, docteure ! Trop de fort ?'] },
        { speaker: 'them', text: 'Trois jours sans dormir. Regardez cet écran.', pt: 'Três dias sem dormir. Olhe esta tela.' },
        { speaker: 'you', text: "Cent ____ écoutent la montagne. C'est le numéro sept qui bouge ?", answer: 'capteurs', wrong: ['capteur', 'cartes', 'carrefours'], pt: 'Cem sensores escutam a montanha. É o número sete que está se mexendo?' },
        { speaker: 'them', text: 'Exact ! Comptez les secousses, je ferme les yeux deux minutes.', pt: 'Exato! Conte os tremores, vou fechar os olhos por dois minutos.' },
        { speaker: 'you', text: 'Une... deux... douze ! Docteure !', pt: 'Um... dois... doze! Doutora!', wrong: ['Un... de... douze ! Docteure !', 'Une... deux... douce ! Docteure !', 'Une... deux... deuze ! Docteure !'] },
        { speaker: 'them', text: 'Douze ? En combien de temps ?', pt: 'Doze? Em quanto tempo?' },
        { speaker: 'you', text: 'En une minute ! Le ____ cherche une sortie.', answer: 'magma', wrong: ['magmas', 'magie', 'madame'], pt: 'Em um minuto! O magma procura uma saída.' },
        { speaker: 'them', text: 'Il court, là ! Appelez le parc, vite.', pt: 'Agora ele está correndo! Ligue para o parque, rápido.' },
        { speaker: 'you', text: "Allô, le parc ? C'est ____ !", answer: 'urgent', wrong: ['urgente', 'urgents', 'urgence'], pt: 'Alô, é do parque? É urgente!' },
        { speaker: 'them', text: 'Dites-leur : on ferme tout. Il reste du monde là-haut ?', pt: 'Diga a eles: fechamos tudo. Ainda tem gente lá em cima?' },
        { speaker: 'you', text: 'Deux ____ sont encore là-haut !', answer: 'randonneurs', wrong: ['randonneur', 'randonnées', 'raisons'], pt: 'Dois trilheiros ainda estão lá em cima!' },
        { speaker: 'them', text: "Alors, l'hélicoptère d'abord, le café ensuite.", pt: 'Então, primeiro o helicóptero, depois o café.' },
        { speaker: 'you', text: "La ____, c'est de sauver les gens. J'appelle.", answer: 'priorité', wrong: ['priorités', 'propriété', 'prière'], pt: 'A prioridade é salvar as pessoas. Vou ligar.' },
        { speaker: 'them', text: 'Vous apprenez vite. Et ne tremblez pas, la montagne le fait pour vous.', pt: 'Você aprende rápido. E não trema, a montanha faz isso por você.' },
        { speaker: 'you', text: 'Docteure ? Des ____ sortent de la fissure.', answer: 'gaz', wrong: ['gare', 'gant', 'gauche'], pt: 'Doutora? Gases saem da fissura.' },
        { speaker: 'them', text: "Alors, c'est le moment... Regardez ! Le voilà qui s'ouvre !", pt: 'Então chegou a hora... Olhe! Lá está ele se abrindo!' },
      ],
    },
    {
      scene: "L'éruption commence, et la docteure Payet doit parler à la radio.",
      scenePt: 'A erupção começa, e a doutora Payet precisa falar no rádio.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Micro ouvert dans une minute. Que dit-on d'abord ?", pt: 'Microfone aberto em um minuto. O que se diz primeiro?' },
        { speaker: 'you', text: 'Restez ____ et suivez-moi !', answer: 'calmes', wrong: ['calmer', 'calme', 'calmement'], pt: 'Mantenham a calma e me sigam!' },
        { speaker: 'them', text: 'Très bien. Pas de mots compliqués. Et ensuite ?', pt: 'Muito bem. Nada de palavras complicadas. E depois?' },
        { speaker: 'you', text: "On ____ le village par prudence. C'est clair, non ?", answer: 'évacue', wrong: ['évacuer', 'évacuons', 'évacuez'], pt: 'O vilarejo está sendo evacuado por prudência. Está claro, não?' },
        { speaker: 'them', text: 'Oui. Et surtout, pas de curieux sur la route.', pt: 'Está. E, principalmente, nada de curiosos na estrada.' },
        { speaker: 'you', text: "Le préfet ____ l'accès au cratère. Je l'écris.", answer: 'interdit', wrong: ['interdire', 'interdis', 'interdisons'], pt: 'O governador proíbe o acesso à cratera. Vou anotar.' },
        { speaker: 'them', text: 'Et si on nous demande quand ça finira ?', pt: 'E se perguntarem quando vai acabar?' },
        { speaker: 'you', text: "On ne peut pas tout ____. C'est honnête.", answer: 'prédire', wrong: ['prédisions', 'prédisent', 'prédit'], pt: 'Não se pode prever tudo. É honesto.' },
        { speaker: 'them', text: "J'aime cette phrase. Quoi, encore une secousse ?", pt: 'Gosto dessa frase. O quê, mais um tremor?' },
        { speaker: 'you', text: "Ça va, c'est mon ventre. J'ai faim.", pt: 'Tudo bem, é a minha barriga. Estou com fome.', wrong: ["Ça va, c'est mon vent. J'ai faim.", "Ça va, c'est ma ventre. J'ai faim.", "Ça va, c'est mon ventre. Je suis faim."] },
        { speaker: 'them', text: 'Ha ha ! Micro ouvert... Bonsoir à toutes et à tous.', pt: 'Ha, ha! Microfone aberto... Boa noite a todas e a todos.' },
        { speaker: 'you', text: 'Vous avez parlé comme une grand-mère. Bravo !', pt: 'A senhora falou como uma avó. Parabéns!', wrong: ['Vous avez parler comme une grand-mère. Bravo !', 'Vous avez parlé comment une grand-mère. Bravo !', 'Vous êtes parlé comme une grand-mère. Bravo !'] },
        { speaker: 'them', text: "J'avais les mains qui tremblaient. Et les randonneurs ?", pt: 'As minhas mãos estavam tremendo. E os trilheiros?' },
        { speaker: 'you', text: 'Tout le groupe est rentré, sain et ____ !', answer: 'sauf', wrong: ['saufs', 'sauve', 'seul'], pt: 'O grupo inteiro voltou, são e salvo!' },
        { speaker: 'them', text: 'Alors, maintenant, je peux pleurer cinq minutes.', pt: 'Então, agora, posso chorar cinco minutos.' },
        { speaker: 'you', text: "Je vous garde l'écran, docteure.", pt: 'Eu cuido da tela para a senhora, doutora.', wrong: ["Je vous garder l'écran, docteure.", "Je vous regarde l'écran, docteure.", 'Je vous garde la écran, docteure.'] },
        { speaker: 'them', text: 'Non. Venez plutôt le voir, il est superbe.', pt: 'Não. Venha é vê-lo, ele está magnífico.' },
      ],
    },
    {
      scene: 'La nuit, la docteure Payet et toi regardez la lave descendre vers la mer.',
      scenePt: 'À noite, você e a doutora Payet olham a lava descer para o mar.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Quarante ans de métier, et j'ai encore la chair de poule.", pt: 'Quarenta anos de profissão, e ainda fico arrepiada.' },
        { speaker: 'you', text: "Une rivière ____ descend la nuit. C'est de l'or !", answer: 'incandescente', wrong: ['incandescent', 'incandescents', 'innocent'], pt: 'Um rio incandescente desce à noite. É ouro!' },
        { speaker: 'them', text: 'De la roche, à mille cent degrés. Ne touchez pas !', pt: 'Rocha, a mil e cem graus. Não toque!' },
        { speaker: 'you', text: "Vous l'avez déjà touchée ?", pt: 'A senhora já tocou nela?', wrong: ["Vous l'avez déjà toucher ?", 'Vous la avez déjà touchée ?', "Vous l'êtes déjà touchée ?"] },
        { speaker: 'them', text: "Avec une cuillère. J'ai perdu la cuillère.", pt: 'Com uma colher. Perdi a colher.' },
        { speaker: 'you', text: "Toute l'île monte voir l'____. C'est une fête !", answer: 'éruption', wrong: ['éruptions', 'érosion', 'éducation'], pt: 'A ilha inteira sobe para ver a erupção. É uma festa!' },
        { speaker: 'them', text: "Oui. Ici, on n'a pas peur de lui. On le respecte.", pt: 'É. Aqui, ninguém tem medo dele. A gente o respeita.' },
        { speaker: 'you', text: 'Ce volcan est ____. Comme un ami difficile.', answer: 'imprévisible', wrong: ['imprévisibles', 'impossible', 'immeuble'], pt: 'Este vulcão é imprevisível. Como um amigo difícil.' },
        { speaker: 'them', text: 'Exactement ! Et il nous offre de la terre neuve.', pt: 'Exatamente! E ele nos dá terra nova.' },
        { speaker: 'you', text: 'De la terre neuve ? Où ça ?', pt: 'Terra nova? Onde?', wrong: ['De la terre neuf ? Où ça ?', 'De la terre neuve ? Ou ça ?', 'Du terre neuve ? Où ça ?'] },
        { speaker: 'them', text: "Là, dans la mer. L'île a gagné trente hectares, en 2007.", pt: 'Ali, no mar. A ilha ganhou trinta hectares em 2007.' },
        { speaker: 'you', text: 'La lave met des mois à ____. Et après, il y a des fleurs ?', answer: 'refroidir', wrong: ['refroidis', 'refroidissons', 'refroidissez'], pt: 'A lava leva meses para esfriar. E depois, nascem flores?' },
        { speaker: 'them', text: "Une fougère, d'abord. Toute petite, dans une fissure.", pt: 'Primeiro, uma samambaia. Bem pequena, numa fissura.' },
        { speaker: 'you', text: "C'est la plus belle chose que j'ai entendue.", pt: 'É a coisa mais bonita que já ouvi.', wrong: ["C'est la plus belle chose que j'ai attendue.", "C'est la plus beau chose que j'ai entendue.", "C'est le plus belle chose que j'ai entendue."] },
        { speaker: 'them', text: "Alors, allez dormir. Demain, l'île sera plus grande.", pt: 'Então, vá dormir. Amanhã, a ilha vai estar maior.' },
        { speaker: 'you', text: 'Et vous, vous ne dormez pas ?', pt: 'E a senhora, não dorme?', wrong: ['Et vous, vous ne dormir pas ?', 'Et vous, vous ne dormez plus pas ?', "Et vous, vous n'êtes dormi pas ?"] },
        { speaker: 'them', text: "Lui d'abord. On s'endort toujours ensemble.", pt: 'Ele primeiro. A gente sempre adormece junto.' },
      ],
    },
  ],
}
