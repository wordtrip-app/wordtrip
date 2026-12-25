import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 39: Dakar. Gorée island and its memory, griots, dance, and traditional wrestling in the
// arena.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:15'].boss

export const phase39: Phase = {
  id: 'fr:b1:15',
  number: 39,
  cefr: 'B1',
  city: 'Dakar',
  region: 'Senegal',
  arrival: 'Dacar buzina, dança e vende manga pela janela do micro-ônibus. No mar em frente, a ilha de Gorée guarda silêncio.',
  senses: [
    s('vibrer', 'verb', {
      definition: 'bouger très vite, par petits mouvements',
      definitionPt: 'mexer-se muito rápido, em pequenos movimentos',
      translationPt: 'vibrar', english: 'to vibrate', topics: ['actions'],
      examples: [
        x('Le sol ____ sous les tambours.', 'vibre', 'O chão vibra debaixo dos tambores.'),
        x('Mon téléphone a ____ toute la nuit.', 'vibré', 'O meu telefone vibrou a noite toda.', 'pc'),
        x('Sa voix fait ____ la salle.', 'vibrer', 'A voz dela faz a sala vibrar.', 'inf'),
      ],
      explanation: {
        lead: 'Vale para corda, celular e coração.',
        blocks: [
          block('Modo silencioso', 'O nome.', [
            ['en mode **vibreur**', 'no modo vibrar'],
          ]),
        ],
      },
    }),
    s('rassembler', 'verb', {
      definition: 'mettre ensemble des gens ou des choses',
      definitionPt: 'pôr juntas pessoas ou coisas',
      translationPt: 'reunir, juntar', english: 'to gather', topics: ['actions', 'people'],
      synonyms: { réunir: 'reunir' },
      examples: [
        x('Le tambour ____ tout le quartier.', 'rassemble', 'O tambor reúne o bairro inteiro.'),
        x("On s'est ____ sur la plage.", 'rassemblés', 'A gente se reuniu na praia.', 'pc'),
        x('Il faut ____ nos affaires.', 'rassembler', 'É preciso juntar as nossas coisas.', 'inf'),
      ],
      explanation: {
        lead: 'Dentro está **ensemble**, "junto". Dois "s": som de "s".',
        blocks: [
          block('Parecido, mas não é', 'Um "r" e um sentido.', [
            ['**ressembler** à son père', 'parecer-se com o pai'],
            ['**rassembler** la famille', 'reunir a família'],
          ]),
        ],
      },
    }),
    s('réagir', 'verb', {
      definition: 'répondre à un événement par une action',
      definitionPt: 'responder a um acontecimento com uma ação',
      translationPt: 'reagir', english: 'to react', topics: ['actions'],
      examples: [
        x('Le public ____ à chaque geste.', 'réagit', 'O público reage a cada gesto.'),
        x('Elle a mal ____ à la nouvelle.', 'réagi', 'Ela reagiu mal à notícia.', 'pc'),
        x("Il faut ____ vite dans l'arène.", 'réagir', 'É preciso reagir rápido na arena.', 'inf'),
      ],
      explanation: {
        lead: 'Como **finir**: **je réagis**, **nous réagissons**.',
        blocks: [
          block('A reação', 'O nome.', [
            ['une **réaction** rapide', 'uma reação rápida'],
          ]),
        ],
      },
    }),
    s('enchaîner', 'verb', {
      definition: "attacher avec une chaîne ; aussi, faire des choses l'une après l'autre",
      definitionPt: 'prender com corrente; também, fazer coisas uma depois da outra',
      translationPt: 'acorrentar, emendar', english: 'to chain', topics: ['actions'],
      examples: [
        x('Le DJ ____ les chansons.', 'enchaîne', 'O DJ emenda as músicas.'),
        x('Ici, on ____ des innocents.', 'enchaînait', 'Aqui, acorrentavam-se inocentes.', 'im'),
        x('Elle a ____ trois danses.', 'enchaîné', 'Ela emendou três danças.', 'pc'),
      ],
      explanation: {
        lead: 'Dentro está **chaîne**, "corrente". O tom muda conforme a frase.',
        blocks: [
          block('Solto', 'O contrário.', [
            ['**déchaîné**', 'desenfreado'],
          ]),
        ],
      },
    }),
    s('déporter', 'verb', {
      definition: 'emmener des gens de force dans un autre pays',
      definitionPt: 'levar pessoas à força para outro país',
      translationPt: 'deportar', english: 'to deport', topics: ['actions', 'people'],
      examples: [
        x("On a ____ des millions d'Africains.", 'déporté', 'Deportaram milhões de africanos.', 'pc'),
        x("On les ____ vers l'Amérique.", 'déportait', 'Eram deportados para a América.', 'im'),
        x('Des familles entières ont été ____.', 'déportées', 'Famílias inteiras foram deportadas.', 'pc'),
      ],
      explanation: {
        lead: 'Palavra pesada em francês: lembra a escravidão e a guerra.',
        blocks: [
          block('O nome', 'Nos museus.', [
            ['la **déportation**', 'a deportação'],
          ]),
        ],
      },
    }),
    s('honorer', 'verb', {
      definition: "montrer du respect à quelqu'un",
      definitionPt: 'mostrar respeito a alguém',
      translationPt: 'honrar, homenagear', english: 'to honor', topics: ['actions', 'feelings'],
      examples: [
        x('Cette statue ____ la liberté.', 'honore', 'Esta estátua homenageia a liberdade.'),
        x('On ____ les anciens avec une chanson.', 'honore', 'A gente homenageia os anciãos com uma canção.'),
        x('Il a ____ sa promesse.', 'honoré', 'Ele honrou a sua promessa.', 'pc'),
      ],
      explanation: {
        lead: '**Honorer** tem um "n"; **honneur** tem dois. Coisas do francês.',
        blocks: [
          block('Um "n" ou dois', 'A família.', [
            ['ho**nn**eur, ho**n**orer', 'honra, honrar'],
          ]),
        ],
      },
    }),
    s('rompre', 'verb', {
      definition: 'casser, ou finir une relation',
      definitionPt: 'quebrar, ou terminar uma relação',
      translationPt: 'romper', english: 'to break up', topics: ['actions', 'feelings'],
      examples: [
        x('Elle a ____ avec lui hier.', 'rompu', 'Ela terminou com ele ontem.', 'pc'),
        x('Un cri ____ le silence.', 'rompt', 'Um grito rompe o silêncio.'),
        x('Il faut ____ cette chaîne.', 'rompre', 'É preciso romper esta corrente.', 'inf'),
      ],
      explanation: {
        lead: 'Namoro: **rompre avec quelqu\'un**. O "p" de **rompt** é mudo.',
        blocks: [
          block('A separação', 'O nome.', [
            ['une **rupture**', 'um rompimento'],
          ]),
        ],
      },
    }),
    s('dénoncer', 'verb', {
      definition: "dire publiquement qu'une chose est mauvaise",
      definitionPt: 'dizer publicamente que uma coisa é ruim',
      translationPt: 'denunciar', english: 'to denounce', topics: ['actions', 'communication'],
      examples: [
        x("Ce rappeur ____ l'injustice.", 'dénonce', 'Este rapper denuncia a injustiça.'),
        x("Un voisin l'a ____.", 'dénoncé', 'Um vizinho o denunciou.', 'pc'),
        x('Les journaux ____ la pollution.', 'dénoncent', 'Os jornais denunciam a poluição.'),
      ],
      explanation: {
        lead: '**Nous dénonçons**: cedilha antes de "o" e "a".',
        blocks: [
          block('A cedilha salva o som', 'Como em "commencer".', [
            ['nous dénon**ç**ons', 'nós denunciamos'],
          ]),
        ],
      },
    }),
    s('affirmer', 'verb', {
      definition: "dire avec force qu'une chose est vraie",
      definitionPt: 'dizer com força que uma coisa é verdade',
      translationPt: 'afirmar', english: 'to assert', topics: ['communication'],
      antonym: ['nier', 'negar'],
      examples: [
        x("Il ____ qu'il n'a jamais perdu.", 'affirme', 'Ele afirma que nunca perdeu.'),
        x('Elle a ____ le contraire.', 'affirmé', 'Ela afirmou o contrário.', 'pc'),
        x("Je peux l'____ : il ment.", 'affirmer', 'Posso afirmar: ele está mentindo.', 'inf'),
      ],
      explanation: {
        lead: 'Mais forte que **dire**, mais fraco que provar.',
        blocks: [
          block('Impor-se', 'Com "se".', [
            ["elle s'**affirme**", 'ela está se impondo'],
          ]),
        ],
      },
    }),
    s('lutter', 'verb', {
      definition: "se battre contre quelqu'un ou quelque chose",
      definitionPt: 'bater-se contra alguém ou algo',
      translationPt: 'lutar', english: 'to struggle', topics: ['actions', 'sports'],
      examples: [
        x('Mame Coumba ____ depuis ses dix ans.', 'lutte', 'A Mame Coumba luta desde os dez anos.'),
        x('Ils ont ____ pour leur liberté.', 'lutté', 'Eles lutaram pela sua liberdade.', 'pc'),
        x('Je ____ contre le sommeil.', 'lutte', 'Estou lutando contra o sono.'),
      ],
      explanation: {
        lead: '**Lutter contre** o sono, a injustiça, o vizinho de 120 quilos.',
        blocks: [
          block('Contra ou por', 'As duas preposições.', [
            ['lutter **contre**', 'lutar contra'],
            ['lutter **pour**', 'lutar por'],
          ]),
        ],
      },
    }),
    s('mémoire', 'noun', {
      definition: 'capacité de se rappeler le passé',
      definitionPt: 'capacidade de lembrar o passado',
      translationPt: 'memória', english: 'memory', gender: 'f', topics: ['time'],
      examples: [
        x("L'île garde la ____ des absents.", 'mémoire', 'A ilha guarda a memória dos ausentes.'),
        x('Tu as une bonne ____ !', 'mémoire', 'Você tem boa memória!'),
        x("Je n'ai plus de ____ sur mon téléphone.", 'mémoire', 'Não tenho mais memória no meu celular.'),
      ],
      explanation: {
        lead: 'Feminino: **la mémoire**. No masculino, **un mémoire** é um trabalho de faculdade.',
        blocks: [
          block('De cabeça', 'Sem consultar.', [
            ['jouer de **mémoire**', 'tocar de cor'],
          ]),
        ],
      },
    }),
    s('chaîne', 'noun', {
      definition: "suite d'anneaux de métal ; aussi, station de télé",
      definitionPt: 'sequência de elos de metal; também, emissora de TV',
      translationPt: 'corrente, canal', english: 'chain, channel', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Le musée montre les ____ des esclaves.', 'chaînes', 'O museu mostra as correntes dos escravizados.'),
        x("Change de ____, c'est l'heure du combat !", 'chaîne', 'Mude de canal, está na hora da luta!', 'i'),
        x('Il porte une ____ en argent.', 'chaîne', 'Ele usa uma corrente de prata.'),
      ],
      explanation: {
        lead: '**Chaîne** (corrente) e **chêne** (carvalho) soam iguais.',
        blocks: [
          block('Na TV e na internet', 'Também o YouTube.', [
            ['ma **chaîne** YouTube', 'o meu canal no YouTube'],
          ]),
        ],
      },
    }),
    s('traite', 'noun', {
      definition: "commerce d'êtres humains",
      definitionPt: 'comércio de seres humanos',
      translationPt: 'tráfico (de pessoas)', english: 'slave trade', gender: 'f', topics: ['time', 'people'],
      examples: [
        x('La ____ a duré plus de trois siècles.', 'traite', 'O tráfico durou mais de três séculos.', 'pc'),
        x('Des ports entiers vivaient de la ____.', 'traite', 'Portos inteiros viviam do tráfico.', 'im'),
        x("On étudie la ____ à l'école.", 'traite', 'Estuda-se o tráfico na escola.'),
      ],
      explanation: {
        lead: 'Tráfico de drogas é outra palavra: **le trafic**.',
        blocks: [
          block('Dois tráficos', 'Pessoas ou drogas.', [
            ['le **trafic** de drogue', 'o tráfico de drogas'],
          ]),
        ],
      },
    }),
    s('cellule', 'noun', {
      definition: "petite pièce d'une prison ; aussi, plus petite partie du corps",
      definitionPt: 'quarto pequeno de prisão; também, a menor parte do corpo',
      translationPt: 'cela, célula', english: 'cell', gender: 'f', topics: ['places', 'home'],
      examples: [
        x('Trente personnes dans cette ____.', 'cellule', 'Trinta pessoas nesta cela.'),
        x("La ____ n'a pas de fenêtre.", 'cellule', 'A cela não tem janela.'),
        x('Notre corps a des milliards de ____.', 'cellules', 'O nosso corpo tem bilhões de células.'),
      ],
      explanation: {
        lead: 'Cela e célula, tudo **cellule**. O telefone é **un portable**.',
        blocks: [
          block('Celular', 'Sem relação com cela.', [
            ['mon **portable**', 'o meu celular'],
          ]),
        ],
      },
    }),
    s('plaque', 'noun', {
      definition: 'morceau plat de métal avec un texte',
      definitionPt: 'pedaço plano de metal com um texto',
      translationPt: 'placa', english: 'plaque', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Une ____ rappelle leurs noms.', 'plaque', 'Uma placa lembra os nomes deles.'),
        x('Lis la ____ à voix haute.', 'plaque', 'Leia a placa em voz alta.', 'i'),
        x('La ____ de notre bus est brésilienne.', 'plaque', 'A placa do nosso micro-ônibus é brasileira.'),
      ],
      explanation: {
        lead: "Do carro: **plaque d'immatriculation**. De trânsito: **panneau**.",
        blocks: [
          block('Três placas', 'Cada uma com seu nome.', [
            ['un **panneau**', 'uma placa de trânsito'],
          ]),
        ],
      },
    }),
    s('hommage', 'noun', {
      definition: "signe de respect pour quelqu'un",
      definitionPt: 'sinal de respeito por alguém',
      translationPt: 'homenagem', english: 'tribute', gender: 'm', topics: ['feelings'],
      examples: [
        x('Un ____ silencieux.', 'hommage', 'Uma homenagem silenciosa.'),
        x('On rend ____ aux ancêtres.', 'hommage', 'A gente presta homenagem aos antepassados.'),
        x('Les ____ arrivent du monde entier.', 'hommages', 'As homenagens chegam do mundo inteiro.'),
      ],
      explanation: {
        lead: 'Prestar homenagem: **rendre hommage à**.',
        blocks: [
          block('-age masculino', 'Mais um.', [
            ['**un** hommage', 'uma homenagem'],
          ]),
        ],
      },
    }),
    s('larme', 'noun', {
      definition: 'goutte qui sort des yeux quand on pleure',
      definitionPt: 'gota que sai dos olhos quando se chora',
      translationPt: 'lágrima', english: 'tear', gender: 'f', topics: ['feelings'],
      examples: [
        x('Une ____ coule sur sa joue.', 'larme', 'Uma lágrima corre pelo rosto dela.'),
        x('Il a ri aux ____.', 'larmes', 'Ele riu até chorar.', 'pc'),
        x("J'ai les ____ aux yeux.", 'larmes', 'Estou com lágrimas nos olhos.'),
      ],
      explanation: {
        lead: "Uma letra separa **larme** (lágrima) de **l'arme** (a arma): só o apóstrofo!",
        blocks: [
          block('De tanto rir', 'A expressão.', [
            ['rire aux **larmes**', 'chorar de rir'],
          ]),
        ],
      },
    }),
    s('respect', 'noun', {
      definition: 'sentiment qui fait bien traiter les autres',
      definitionPt: 'sentimento que faz tratar bem os outros',
      translationPt: 'respeito', english: 'respect', gender: 'm', topics: ['feelings', 'people'],
      examples: [
        x('Un peu de ____ !', 'respect', 'Um pouco de respeito!'),
        x('Les lutteurs se saluent avec ____.', 'respect', 'Os lutadores se cumprimentam com respeito.'),
        x("J'ai beaucoup de ____ pour elle.", 'respect', 'Tenho muito respeito por ela.'),
      ],
      explanation: {
        lead: 'Diga "respé": o "ct" final é mudo.',
        blocks: [
          block('Entre jovens', 'Sozinho, é aplauso.', [
            ['**respect** !', 'tiro o chapéu!'],
          ]),
        ],
      },
    }),
    s('dignité', 'noun', {
      definition: 'valeur de chaque personne, qui mérite le respect',
      definitionPt: 'valor de cada pessoa, que merece respeito',
      translationPt: 'dignidade', english: 'dignity', gender: 'f', topics: ['feelings', 'people'],
      examples: [
        x('Personne ne peut nous prendre notre ____.', 'dignité', 'Ninguém pode tirar a nossa dignidade.'),
        x('Il a perdu, mais avec ____.', 'dignité', 'Ele perdeu, mas com dignidade.', 'pc'),
        x('Ils ont gardé leur ____.', 'dignité', 'Eles mantiveram a sua dignidade.', 'pc'),
      ],
      explanation: {
        lead: '**-té** = "-dade", e feminino: **dignité**, **liberté**.',
        blocks: [
          block('O "gn"', 'Soa como o nosso "nh".', [
            ['di**gn**ité, monta**gn**e', 'dignidade, montanha'],
          ]),
        ],
      },
    }),
    s('génération', 'noun', {
      definition: 'ensemble des gens du même âge',
      definitionPt: 'conjunto das pessoas da mesma idade',
      translationPt: 'geração', english: 'generation', gender: 'f', topics: ['people', 'time'],
      examples: [
        x('Trois ____ vivent sous ce toit.', 'générations', 'Três gerações vivem debaixo deste teto.'),
        x('Ma ____ écoutait des cassettes.', 'génération', 'A minha geração ouvia fitas cassete.', 'im'),
        x('Cette ____ veut tout changer.', 'génération', 'Esta geração quer mudar tudo.'),
      ],
      explanation: {
        lead: 'Entre pais e filhos adolescentes, existe **le conflit de générations**.',
        blocks: [
          block('Herança', 'Como passa.', [
            ['de père en **fils**', 'de pai para filho'],
          ]),
        ],
      },
    }),
    s('griot', 'noun', {
      definition: "poète et musicien qui garde l'histoire, en Afrique",
      definitionPt: 'poeta e músico que guarda a história, na África',
      translationPt: 'griô', english: 'griot', gender: 'm', topics: ['people', 'music'],
      examples: [
        x('Le ____ connaît le nom de tous les rois.', 'griot', 'O griô conhece o nome de todos os reis.'),
        x('Quand un ____ meurt, une bibliothèque brûle.', 'griot', 'Quando um griô morre, uma biblioteca pega fogo.'),
        x('Les ____ chantent aux mariages.', 'griots', 'Os griôs cantam nos casamentos.'),
      ],
      explanation: {
        lead: 'Feminino **griotte**, que também é uma cereja ácida.',
        blocks: [
          block('Cereja', 'O mesmo nome.', [
            ['une **griotte**', 'uma cereja ácida'],
          ]),
        ],
      },
    }),
    s('percussion', 'noun', {
      definition: "instrument qu'on frappe",
      definitionPt: 'instrumento em que se bate',
      translationPt: 'percussão', english: 'percussion', gender: 'f', topics: ['music'],
      examples: [
        x('Les ____ mènent la danse.', 'percussions', 'As percussões comandam a dança.'),
        x('Il joue des ____ sur une casserole.', 'percussions', 'Ele toca percussão numa panela.'),
        x("Cette ____ s'appelle le sabar.", 'percussion', 'Esta percussão se chama sabar.'),
      ],
      explanation: {
        lead: 'Quase sempre no plural: **les percussions**.',
        blocks: [
          block('O músico', 'Quem bate.', [
            ['un **percussionniste**', 'um percussionista'],
          ]),
        ],
      },
    }),
    s('danse', 'noun', {
      definition: 'art de bouger sur la musique',
      definitionPt: 'arte de se mexer com a música',
      translationPt: 'dança', english: 'dance', gender: 'f', topics: ['music', 'hobbies'],
      examples: [
        x('La ____ commence dans les épaules.', 'danse', 'A dança começa nos ombros.'),
        x('Chaque ethnie a sa ____.', 'danse', 'Cada etnia tem a sua dança.'),
        x("Tu m'accordes cette ____ ?", 'danse', 'Você me concede esta dança?'),
      ],
      explanation: {
        lead: 'Com "s" em francês: **danse**, **danser**. "Dance" é inglês.',
        blocks: [
          block('Aula', 'O que se faz às terças.', [
            ['un cours de **danse**', 'uma aula de dança'],
          ]),
        ],
      },
    }),
    s('rap', 'noun', {
      definition: "musique où l'on parle en rythme",
      definitionPt: 'música em que se fala no ritmo',
      translationPt: 'rap', english: 'rap', gender: 'm', topics: ['music'],
      examples: [
        x('Le ____ sénégalais parle en wolof.', 'rap', 'O rap senegalês fala em wolof.'),
        x('Mon fils écrit du ____ sur les murs.', 'rap', 'O meu filho escreve rap nas paredes.'),
        x('Ce ____ a réveillé tout le pays.', 'rap', 'Este rap acordou o país inteiro.', 'pc'),
      ],
      explanation: {
        lead: 'A França é o segundo país do rap. Fazer rap é **rapper**.',
        blocks: [
          block('Quem faz', 'Dois gêneros.', [
            ['un **rappeur**, une **rappeuse**', 'um rapper, uma rapper'],
          ]),
        ],
      },
    }),
    s('lutte', 'noun', {
      definition: "sport où l'on doit faire tomber l'autre ; aussi, combat pour une idée",
      definitionPt: 'esporte em que se deve derrubar o outro; também, combate por uma ideia',
      translationPt: 'luta', english: 'wrestling, struggle', gender: 'f', topics: ['sports'],
      examples: [
        x('La ____ remplit plus de stades que le foot.', 'lutte', 'A luta enche mais estádios que o futebol.'),
        x('La ____ a duré onze secondes.', 'lutte', 'A luta durou onze segundos.', 'pc'),
        x("C'est une ____ de tous les jours.", 'lutte', 'É uma luta de todo dia.'),
      ],
      explanation: {
        lead: 'No Senegal, **la lutte** é rainha: areia, tambores e amuletos.',
        blocks: [
          block('Luta de boxe', 'Outro nome.', [
            ['un **combat** de boxe', 'uma luta de boxe'],
          ]),
        ],
      },
    }),
    s('lutteur', 'noun', {
      definition: 'sportif qui combat à mains nues',
      definitionPt: 'esportista que combate sem armas',
      translationPt: 'lutador', english: 'wrestler', gender: 'm', topics: ['sports', 'people'],
      examples: [
        x('Le ____ danse avant de combattre.', 'lutteur', 'O lutador dança antes de combater.'),
        x('Ce ____ pèse cent quarante kilos.', 'lutteur', 'Este lutador pesa cento e quarenta quilos.'),
        x("Les ____ s'entraînent sur la plage.", 'lutteurs', 'Os lutadores treinam na praia.'),
      ],
      explanation: {
        lead: 'Feminino **lutteuse**: Mame Coumba é uma, e das boas.',
        blocks: [
          block('Troca de final', '-eur, -euse.', [
            ['un lutt**eur**, une lutt**euse**', 'um lutador, uma lutadora'],
          ]),
        ],
      },
    }),
    s('arène', 'noun', {
      definition: "lieu rond où l'on combat devant le public",
      definitionPt: 'lugar redondo em que se combate diante do público',
      translationPt: 'arena', english: 'arena', gender: 'f', topics: ['sports', 'places'],
      examples: [
        x("L'____ est pleine depuis midi.", 'arène', 'A arena está cheia desde o meio-dia.'),
        x("Personne ne parle dans l'____.", 'arène', 'Ninguém fala na arena.'),
        x("Le sable de l'____ est brûlant.", 'arène', 'A areia da arena está ardendo.'),
      ],
      explanation: {
        lead: 'Uma romana, com ruínas, vai no plural: **les arènes de Nîmes**.',
        blocks: [
          block('Vista de cima', 'Ruínas de verão.', [
            ['les **arènes** de Nîmes', 'a arena de Nîmes'],
          ]),
        ],
      },
    }),
    s('défaite', 'noun', {
      definition: 'fait de perdre un match ou une guerre',
      definitionPt: 'fato de perder um jogo ou uma guerra',
      translationPt: 'derrota', english: 'defeat', gender: 'f', topics: ['sports'],
      antonym: ['victoire', 'vitória'],
      examples: [
        x('Chaque ____ est un professeur.', 'défaite', 'Cada derrota é um professor.'),
        x("Il n'accepte pas sa ____.", 'défaite', 'Ele não aceita a derrota.'),
        x('Après trois ____, elle a gagné.', 'défaites', 'Depois de três derrotas, ela ganhou.', 'pc'),
      ],
      explanation: {
        lead: 'Vem de **défaire**, "desfazer".',
        blocks: [
          block('Mau perdedor', 'Sempre tem um.', [
            ['un mauvais **perdant**', 'um mau perdedor'],
          ]),
        ],
      },
    }),
    s('adversaire', 'noun', {
      definition: 'personne contre qui on joue',
      definitionPt: 'pessoa contra quem se joga',
      translationPt: 'adversário', english: 'opponent', gender: 'm', topics: ['sports', 'people'],
      antonym: ['partenaire', 'parceiro'],
      examples: [
        x('Regarde ton ____ dans les yeux.', 'adversaire', 'Olhe o seu adversário nos olhos.', 'i'),
        x('Son ____ a glissé.', 'adversaire', 'O adversário dela escorregou.', 'pc'),
        x('Les ____ se serrent la main.', 'adversaires', 'Os adversários se dão as mãos.'),
      ],
      explanation: {
        lead: 'Igual para homem e mulher: **un** ou **une adversaire**.',
        blocks: [
          block('Ao contrário', 'Quem joga com você.', [
            ['mon **partenaire**', 'o meu parceiro'],
          ]),
        ],
      },
    }),
    s('entraînement', 'noun', {
      definition: 'exercices pour devenir meilleur',
      definitionPt: 'exercícios para ficar melhor',
      translationPt: 'treino', english: 'training', gender: 'm', topics: ['sports'],
      examples: [
        x("L'____ commence à six heures.", 'entraînement', 'O treino começa às seis.'),
        x('Sans ____, pas de victoire.', 'entraînement', 'Sem treino, não tem vitória.'),
        x('Ses ____ sont terribles.', 'entraînements', 'Os treinos dela são terríveis.'),
      ],
      explanation: {
        lead: "Do verbo **s'entraîner**. O treinador é **l'entraîneur**.",
        blocks: [
          block('Quem apita', 'O chefe do treino.', [
            ["l'**entraîneur**", 'o treinador'],
          ]),
        ],
      },
    }),
    s('digne', 'adjective', {
      definition: 'qui mérite le respect',
      definitionPt: 'que merece respeito',
      translationPt: 'digno', english: 'worthy', topics: ['descriptions'],
      examples: [
        x("C'est un homme ____.", 'digne', 'É um homem digno.'),
        x('Elle est ____ de confiance.', 'digne', 'Ela é digna de confiança.'),
        x('Les vaincus restent ____.', 'dignes', 'Os vencidos continuam dignos.'),
      ],
      explanation: {
        lead: '**Digne de** + nome: "digno de". O "gn" soa "nh".',
        blocks: [
          block('Só do filme', 'Muito usado.', [
            ["**digne** d'un film", 'digno de um filme'],
          ]),
        ],
      },
    }),
    s('douloureux', 'adjective', {
      definition: 'qui fait mal',
      definitionPt: 'que dói',
      translationPt: 'doloroso', english: 'painful', topics: ['home', 'feelings'],
      examples: [
        x("C'est un souvenir ____.", 'douloureux', 'É uma lembrança dolorosa.'),
        x('La visite est ____, mais nécessaire.', 'douloureuse', 'A visita é dolorosa, mas necessária.'),
        x("J'ai le genou ____.", 'douloureux', 'Estou com o joelho dolorido.'),
      ],
      explanation: {
        lead: 'De **douleur**, "dor". Do corpo e da alma.',
        blocks: [
          block('A conta', 'Piada de restaurante.', [
            ["la **douloureuse**, s'il vous plaît !", 'a dolorosa, por favor!'],
          ]),
        ],
      },
    }),
    s('tragique', 'adjective', {
      definition: 'très triste, avec une fin terrible',
      definitionPt: 'muito triste, com um fim terrível',
      translationPt: 'trágico', english: 'tragic', topics: ['descriptions', 'feelings'],
      antonym: ['comique', 'cômico'],
      examples: [
        x("C'est une histoire ____.", 'tragique', 'É uma história trágica.'),
        x('La fin est ____.', 'tragique', 'O fim é trágico.'),
        x('Ces événements ____ ont changé le monde.', 'tragiques', 'Estes acontecimentos trágicos mudaram o mundo.', 'pc'),
      ],
      explanation: {
        lead: "E para acalmar alguém: **ce n'est pas tragique !**",
        blocks: [
          block('Não é o fim do mundo', 'Copo quebrado.', [
            ["ce n'est pas **tragique**", 'não é tão grave'],
          ]),
        ],
      },
    }),
    s('collectif', 'adjective', {
      definition: 'fait par un groupe, ou pour tous',
      definitionPt: 'feito por um grupo, ou para todos',
      translationPt: 'coletivo', english: 'collective', topics: ['people', 'descriptions'],
      antonym: ['individuel', 'individual'],
      examples: [
        x("C'est un travail ____.", 'collectif', 'É um trabalho coletivo.'),
        x('La mémoire ____ est fragile.', 'collective', 'A memória coletiva é frágil.'),
        x('Le foot est un sport ____.', 'collectif', 'O futebol é um esporte coletivo.'),
      ],
      explanation: {
        lead: '**-if** vira **-ive**: **collectif**, **collective**.',
        blocks: [
          block('Transporte coletivo', 'Em francês, "em comum".', [
            ['les transports **en commun**', 'o transporte coletivo'],
          ]),
        ],
      },
    }),
    s('solidaire', 'adjective', {
      definition: 'qui aide les autres du groupe',
      definitionPt: 'que ajuda os outros do grupo',
      translationPt: 'solidário', english: 'supportive', topics: ['people', 'feelings'],
      antonym: ['égoïste', 'egoísta'],
      examples: [
        x('Les voisins sont très ____.', 'solidaires', 'Os vizinhos são muito solidários.'),
        x('Une équipe ____ gagne plus souvent.', 'solidaire', 'Uma equipe solidária ganha mais vezes.'),
        x('Il est resté ____ de son ami.', 'solidaire', 'Ele ficou solidário com o amigo.', 'pc'),
      ],
      explanation: {
        lead: '**Solidaire** ajuda; **solitaire** está só. Uma letra, dois mundos.',
        blocks: [
          block('Uma letra só', '"d" ou "t".', [
            ['soli**d**aire', 'solidário'],
            ['soli**t**aire', 'solitário'],
          ]),
        ],
      },
    }),
    s('honte', 'noun', {
      definition: "sentiment d'avoir mal agi ou d'être ridicule",
      definitionPt: 'sentimento de ter agido mal ou de ser ridículo',
      translationPt: 'vergonha', english: 'shame', gender: 'f', topics: ['feelings'],
      antonym: ['fierté', 'orgulho'],
      examples: [
        x("J'ai ____ de ma danse.", 'honte', 'Tenho vergonha da minha dança.'),
        x("Il n'y a pas de ____ à perdre.", 'honte', 'Não é vergonha perder.'),
        x('Quelle ____, cette histoire !', 'honte', 'Que vergonha, essa história!'),
      ],
      explanation: {
        lead: 'Ter vergonha: **avoir honte**, sem artigo.',
        blocks: [
          block('Que mico!', 'Entre jovens.', [
            ['la **honte** !', 'que mico!'],
          ]),
        ],
      },
    }),
    s('dame', 'noun', {
      definition: 'femme, dit avec politesse',
      definitionPt: 'mulher, dito com educação',
      translationPt: 'senhora, dama', english: 'lady', gender: 'f', topics: ['people'],
      examples: [
        x("Une vieille ____ m'a pris la main.", 'dame', 'Uma velha senhora pegou a minha mão.', 'pc'),
        x('Cette ____ est une championne !', 'dame', 'Esta senhora é uma campeã!'),
        x('Les ____ portent des robes blanches.', 'dames', 'As senhoras usam vestidos brancos.'),
      ],
      explanation: {
        lead: 'Educado: **une dame**, e não "une femme", diante dela.',
        blocks: [
          block('Notre-Dame', 'A Senhora mais famosa.', [
            ['**Notre-Dame** de Paris', 'Nossa Senhora de Paris'],
          ]),
        ],
      },
    }),
    s('pitié', 'noun', {
      definition: "tristesse devant le malheur d'un autre",
      definitionPt: 'tristeza diante da infelicidade de outro',
      translationPt: 'pena, piedade', english: 'pity', gender: 'f', topics: ['feelings'],
      examples: [
        x("____, je n'en peux plus !", 'Pitié', 'Piedade, não aguento mais!'),
        x("Je n'ai pas besoin de ta ____.", 'pitié', 'Não preciso da sua pena.'),
        x('Ce chien me fait ____.', 'pitié', 'Este cachorro me dá pena.'),
      ],
      explanation: {
        lead: 'Dar pena: **faire pitié**. Pena de ave é **une plume**.',
        blocks: [
          block('Duas penas', 'Dó ou pássaro.', [
            ['il me fait **pitié**', 'ele me dá pena'],
            ["une **plume** d'oiseau", 'uma pena de ave'],
          ]),
        ],
      },
    }),
    s('regard', 'noun', {
      definition: 'façon de regarder',
      definitionPt: 'jeito de olhar',
      translationPt: 'olhar', english: 'look, gaze', gender: 'm', topics: ['feelings'],
      examples: [
        x("Son ____ fait peur à l'autre.", 'regard', 'O olhar dela dá medo no outro.'),
        x('Ils échangent un ____.', 'regard', 'Eles trocam um olhar.'),
        x("Tous les ____ sont sur l'arène.", 'regards', 'Todos os olhares estão na arena.'),
      ],
      explanation: {
        lead: 'O verbo é **regarder**. O "d" do nome é mudo: "rögár".',
        blocks: [
          block('Num relance', 'Rapidinho.', [
            ['un simple **regard**', 'um simples olhar'],
          ]),
        ],
      },
    }),
    s('cri', 'noun', {
      definition: 'son très fort de la voix',
      definitionPt: 'som muito forte da voz',
      translationPt: 'grito', english: 'shout', gender: 'm', topics: ['communication'],
      examples: [
        x('Un ____ de joie traverse la ville.', 'cri', 'Um grito de alegria atravessa a cidade.'),
        x("Elle pousse un ____ avant d'attaquer.", 'cri', 'Ela solta um grito antes de atacar.'),
        x("On entend des ____ d'enfants.", 'cris', 'Ouvem-se gritos de crianças.'),
      ],
      explanation: {
        lead: 'Grito se "empurra": **pousser un cri**.',
        blocks: [
          block('Soltar um grito', 'Nunca com "faire".', [
            ['**pousser** un cri', 'soltar um grito'],
          ]),
        ],
      },
    }),
    s('sort', 'noun', {
      definition: "ce qui arrive à quelqu'un sans qu'il le choisisse ; aussi, action magique",
      definitionPt: 'o que acontece a alguém sem que escolha; também, ação mágica',
      translationPt: 'sorte, feitiço', english: 'fate, spell', gender: 'm', topics: ['time'],
      examples: [
        x('Le ____ en a décidé ainsi.', 'sort', 'O destino decidiu assim.', 'pc'),
        x('On ne connaît pas le ____ de ces familles.', 'sort', 'Não se conhece o destino dessas famílias.'),
        x('Il a jeté un ____ à son rival.', 'sort', 'Ele jogou um feitiço no rival.', 'pc'),
      ],
      explanation: {
        lead: 'Boa sorte não é **sort**: é **chance**. **Bonne chance !**',
        blocks: [
          block('Duas sortes', 'Destino ou boa estrela.', [
            ['tirer au **sort**', 'sortear'],
            ['avoir de la **chance**', 'ter sorte'],
          ]),
        ],
      },
    }),
    s('conscience', 'noun', {
      definition: 'sentiment du bien et du mal ; aussi, fait de se rendre compte',
      definitionPt: 'sentimento do bem e do mal; também, fato de se dar conta',
      translationPt: 'consciência', english: 'conscience', gender: 'f', topics: ['feelings'],
      examples: [
        x("J'ai la ____ tranquille.", 'conscience', 'Estou com a consciência tranquila.'),
        x("On prend ____ de l'histoire ici.", 'conscience', 'Aqui a gente toma consciência da história.'),
        x('Écoute ta ____.', 'conscience', 'Escute a sua consciência.', 'i'),
      ],
      explanation: {
        lead: 'Tomar consciência: **prendre conscience de**.',
        blocks: [
          block('Consciência pesada', 'Quem deve.', [
            ['avoir mauvaise **conscience**', 'estar com a consciência pesada'],
          ]),
        ],
      },
    }),
    s('valeur', 'noun', {
      definition: 'ce que vaut une chose ; aussi, principe important',
      definitionPt: 'o que uma coisa vale; também, princípio importante',
      translationPt: 'valor', english: 'value', gender: 'f', topics: ['money', 'feelings'],
      examples: [
        x('Cet objet a une grande ____.', 'valeur', 'Este objeto tem grande valor.'),
        x('Quelle est la ____ de ce bijou ?', 'valeur', 'Qual é o valor desta joia?'),
        x("Mon père m'a transmis ses ____.", 'valeurs', 'O meu pai me transmitiu os seus valores.', 'pc'),
      ],
      explanation: {
        lead: 'Feminino: **la valeur**. Do verbo **valoir**.',
        blocks: [
          block('-eur abstrato é feminino', 'Troca de gênero.', [
            ['**la** val**eur**, **la** coul**eur**', 'o valor, a cor'],
          ]),
        ],
      },
    }),
    s('sentiment', 'noun', {
      definition: "ce qu'on éprouve dans son cœur",
      definitionPt: 'o que se tem no coração',
      translationPt: 'sentimento', english: 'feeling', gender: 'm', topics: ['feelings'],
      examples: [
        x('Un ____ étrange me prend.', 'sentiment', 'Um sentimento estranho me toma.'),
        x('Il cache ses ____.', 'sentiments', 'Ele esconde os seus sentimentos.'),
        x("C'est un ____ difficile à expliquer.", 'sentiment', 'É um sentimento difícil de explicar.'),
      ],
      explanation: {
        lead: 'No fim de carta formal, os franceses ainda mandam **sentiments**.',
        blocks: [
          block('Fim de carta', 'Fórmula antiga.', [
            ['mes meilleurs **sentiments**', 'os meus melhores votos'],
          ]),
        ],
      },
    }),
    s('pensée', 'noun', {
      definition: "idée qu'on a dans la tête",
      definitionPt: 'ideia que se tem na cabeça',
      translationPt: 'pensamento', english: 'thought', gender: 'f', topics: ['feelings'],
      examples: [
        x('Ma ____ va vers eux.', 'pensée', 'O meu pensamento vai para eles.'),
        x('Une ____ pour ta grand-mère.', 'pensée', 'Um pensamento para a sua avó.'),
        x('Il est perdu dans ses ____.', 'pensées', 'Ele está perdido nos seus pensamentos.'),
      ],
      explanation: {
        lead: '**Pensée** é também o amor-perfeito, a flor.',
        blocks: [
          block('A flor', 'Mesmo nome.', [
            ['un bouquet de **pensées**', 'um buquê de amores-perfeitos'],
          ]),
        ],
      },
    }),
    s('réalité', 'noun', {
      definition: 'ce qui existe vraiment',
      definitionPt: 'o que existe de verdade',
      translationPt: 'realidade', english: 'reality', gender: 'f', topics: ['descriptions'],
      antonym: ['rêve', 'sonho'],
      examples: [
        x('La ____ dépasse le film.', 'réalité', 'A realidade supera o filme.'),
        x('En ____, elle a soixante ans.', 'réalité', 'Na realidade, ela tem sessenta anos.'),
        x('Ce rêve est devenu ____.', 'réalité', 'Este sonho virou realidade.', 'pc'),
      ],
      explanation: {
        lead: '**En réalité**: "na verdade". Mais curto: **en fait**.',
        blocks: [
          block('Na verdade', 'O campeão da conversa.', [
            ['en **fait**', 'na verdade'],
          ]),
        ],
      },
    }),
    s('champion', 'noun', {
      definition: 'personne qui a gagné tous les combats',
      definitionPt: 'pessoa que ganhou todos os combates',
      translationPt: 'campeão', english: 'champion', gender: 'm', topics: ['sports', 'people'],
      examples: [
        x('Le ____ entre, et les tambours explosent.', 'champion', 'O campeão entra, e os tambores explodem.'),
        x('La ____ porte un collier de coquillages.', 'championne', 'A campeã usa um colar de conchas.'),
        x('Les ____ aussi ont peur.', 'champions', 'Os campeões também têm medo.'),
      ],
      explanation: {
        lead: 'Feminino **championne**. Cuidado: **champignon** é cogumelo!',
        blocks: [
          block('Não confunda', 'No pódio ou no prato.', [
            ['un **champion**', 'um campeão'],
            ['un **champignon**', 'um cogumelo'],
          ]),
        ],
      },
    }),
    s('combat', 'noun', {
      definition: 'lutte entre deux personnes ou deux groupes',
      definitionPt: 'luta entre duas pessoas ou dois grupos',
      translationPt: 'combate', english: 'fight', gender: 'm', topics: ['sports'],
      examples: [
        x('Le ____ a duré onze secondes.', 'combat', 'O combate durou onze segundos.', 'pc'),
        x("C'est le ____ de sa vie.", 'combat', 'É o combate da vida dela.'),
        x('Après les ____, on mange ensemble.', 'combats', 'Depois dos combates, a gente come junto.'),
      ],
      explanation: {
        lead: 'O "t" é mudo: "kõ-bá". O verbo é **combattre**, com dois "t".',
        blocks: [
          block('Um "t" ou dois', 'Nome e verbo.', [
            ['le comba**t**, comba**tt**re', 'o combate, combater'],
          ]),
        ],
      },
    }),
    s('respectueux', 'adjective', {
      definition: 'qui montre du respect',
      definitionPt: 'que mostra respeito',
      translationPt: 'respeitoso', english: 'respectful', topics: ['feelings', 'people'],
      examples: [
        x('Un silence ____ remplit la cour.', 'respectueux', 'Um silêncio respeitoso enche o pátio.'),
        x('Sois ____ avec les anciens.', 'respectueux', 'Seja respeitoso com os anciãos.', 'i'),
        x('Une foule ____ attend dehors.', 'respectueuse', 'Uma multidão respeitosa espera lá fora.'),
      ],
      explanation: {
        lead: 'Em **respect** o "ct" é mudo; aqui, o "t" se ouve.',
        blocks: [
          block('O "t" aparece', 'Do nome ao adjetivo.', [
            ['**respect**', 'respeito'],
            ['**respectueux**', 'respeitoso'],
          ]),
        ],
      },
    }),
    s('sincère', 'adjective', {
      definition: "qui dit ce qu'il pense vraiment",
      definitionPt: 'que diz o que pensa de verdade',
      translationPt: 'sincero', english: 'sincere', topics: ['feelings', 'people'],
      antonym: ['hypocrite', 'hipócrita'],
      examples: [
        x("Merci, c'est un compliment ____.", 'sincère', 'Obrigado, é um elogio sincero.'),
        x('Sois ____ : je danse mal ?', 'sincère', 'Seja sincero: eu danço mal?', 'i'),
        x('Leurs excuses étaient ____.', 'sincères', 'As desculpas deles eram sinceras.', 'im'),
      ],
      explanation: {
        lead: 'Igual para os dois gêneros: **sincère**.',
        blocks: [
          block('Meus pêsames', 'Fórmula fixa.', [
            ['mes **sincères** condoléances', 'os meus sinceros pêsames'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Que le meilleur gagne !', {
      definition: 'avant un match, pour les deux côtés',
      definitionPt: 'Os dois lutadores se cumprimentam na areia.',
      translationPt: 'que vença o melhor!', english: 'May the best man win!', topics: ['sports'],
      example: { text: 'Serrez-vous la main, et que le meilleur ____ !', answer: 'gagne', wrong: ['gagner', 'gagnes', 'gare'], pt: 'Apertem as mãos, e que vença o melhor!' },
      explanation: {
        lead: '**Que** + verbo é um desejo: "que vença".',
        blocks: [
          block('Desejos com "que"', 'No teatro e no estádio.', [
            ['que la fête **commence** !', 'que comece a festa!'],
          ]),
        ],
      },
    }),
    p('Ça fait réfléchir', {
      definition: 'quand une chose nous fait penser',
      definitionPt: 'Você sai da casa de Gorée em silêncio.',
      translationPt: 'isso faz pensar', english: 'It makes you think', topics: ['feelings'],
      example: { text: 'Cette petite porte, ça fait ____.', answer: 'réfléchir', wrong: ['réfléchit', 'rafraîchir', 'fléchir'], pt: 'Esta portinha faz pensar.' },
      explanation: {
        lead: '**Faire** + verbo = provocar: **faire rire**, **faire pleurer**.',
        blocks: [
          block('Fazer...', 'O molde.', [
            ['ça fait **peur**', 'dá medo'],
          ]),
        ],
      },
    }),
    p('Il ne faut pas oublier', {
      definition: 'pour rappeler une chose importante',
      definitionPt: 'O guia aponta os nomes na parede.',
      translationPt: 'é preciso não esquecer', english: 'We must not forget', topics: ['time', 'communication'],
      example: { text: "Il ne faut pas ____ : c'est notre histoire.", answer: 'oublier', wrong: ['oublié', 'oubliez', 'publier'], pt: 'É preciso não esquecer: é a nossa história.' },
      explanation: {
        lead: '**Il ne faut pas** é proibição: "não se deve".',
        blocks: [
          block('Duas negações', 'Proibir ou dispensar.', [
            ['il ne **faut** pas', 'não se deve'],
            ["ce n'est pas **la peine**", 'não precisa'],
          ]),
        ],
      },
    }),
    p('Sans rancune ?', {
      definition: 'pour rester amis après une dispute',
      definitionPt: 'Vocês acabaram de lutar, e você perdeu.',
      translationPt: 'sem ressentimento?', english: 'No hard feelings?', topics: ['feelings', 'sports'],
      example: { text: 'Bien joué ! Sans ____ ?', answer: 'rancune', wrong: ['raison', 'rancunes', 'lacune'], pt: 'Boa jogada! Sem ressentimento?' },
      explanation: {
        lead: 'A resposta é a mesma frase, com um aperto de mão.',
        blocks: [
          block('A resposta', 'Fazendo as pazes.', [
            ['sans **rancune** !', 'sem ressentimento!'],
          ]),
        ],
      },
    }),
    p('Je suis à bout de forces', {
      definition: "quand on n'a plus d'énergie",
      definitionPt: 'Terceiro treino do dia, na areia fofa.',
      translationPt: 'estou sem forças', english: "I'm exhausted", topics: ['home', 'sports'],
      example: { text: 'Arrête, je suis à bout de ____ !', answer: 'forces', wrong: ['force', 'forts', 'fosses'], pt: 'Pare, estou sem forças!' },
      explanation: {
        lead: '**À bout de** é "no fim de": de fôlego, de forças, de paciência.',
        blocks: [
          block('Sem paciência', 'Cuidado com quem diz.', [
            ['je suis à **bout**', 'estou no limite'],
          ]),
        ],
      },
    }),
    p('Relève-toi !', {
      definition: "pour encourager quelqu'un qui est tombé",
      definitionPt: 'O amigo está com a cara na areia.',
      translationPt: 'levante-se!', english: 'Get back up!', topics: ['sports', 'actions'],
      example: { text: "Tu n'as pas perdu, ____-toi !", answer: 'relève', wrong: ['relevé', 'relèvent', 'reste'], pt: 'Você não perdeu, levante-se!' },
      explanation: {
        lead: '**Se lever** é se levantar; **se relever**, depois de cair.',
        blocks: [
          block('De manhã ou depois do tombo', 'Um "re-" a mais.', [
            ['**lève**-toi, il est tard', 'levante-se, está tarde'],
          ]),
        ],
      },
    }),
    p('Je te tire mon chapeau', {
      definition: "pour montrer de l'admiration",
      definitionPt: 'Ela derrubou um gigante em onze segundos.',
      translationPt: 'tiro o chapéu para você', english: 'Hats off to you', topics: ['feelings'],
      example: { text: 'Quel combat ! Je te tire mon ____.', answer: 'chapeau', wrong: ['château', 'chameau', 'chapeaux'], pt: 'Que combate! Tiro o chapéu para você.' },
      explanation: {
        lead: 'Uma palavra só também basta: **chapeau !**',
        blocks: [
          block('Curto', 'Só o chapéu.', [
            ['**chapeau** !', 'parabéns!'],
          ]),
        ],
      },
    }),
    p('Du fond du cœur', {
      definition: 'avec une grande sincérité',
      definitionPt: 'Você se despede de quem abriu a casa para você.',
      translationPt: 'do fundo do coração', english: 'from the bottom of my heart', topics: ['feelings'],
      example: { text: 'Merci, du fond du ____.', answer: 'cœur', wrong: ['chœur', 'cœurs', 'corps'], pt: 'Obrigado, do fundo do coração.' },
      explanation: {
        lead: '**Cœur**: o "œ" é uma letra só, dita "ö" com a boca meio aberta.',
        blocks: [
          block('Coração na boca', 'Outra expressão.', [
            ['avoir bon **cœur**', 'ter bom coração'],
          ]),
        ],
      },
    }),
    p('À armes égales', {
      definition: 'avec les mêmes chances pour les deux',
      definitionPt: 'Mesmo peso, mesma idade, mesma areia.',
      translationPt: 'em pé de igualdade', english: 'on equal terms', topics: ['sports'],
      example: { text: 'Cette fois, on lutte à armes ____.', answer: 'égales', wrong: ['égaux', 'égale', 'légales'], pt: 'Desta vez, a gente luta em pé de igualdade.' },
      explanation: {
        lead: '**Arme** é "arma": com armas iguais.',
        blocks: [
          block('Dá na mesma', 'A palavra "igual".', [
            ["ça m'est **égal**", 'para mim tanto faz'],
          ]),
        ],
      },
    }),
    p('On remet ça ?', {
      definition: 'pour proposer de recommencer',
      definitionPt: 'Você perdeu e já quer a revanche.',
      translationPt: 'vamos de novo?', english: 'Shall we go again?', topics: ['communication', 'sports'],
      example: { text: 'Onze secondes ? On ____ ça !', answer: 'remet', wrong: ['remette', 'met', 'remettre'], pt: 'Onze segundos? Vamos de novo!' },
      explanation: {
        lead: 'Vale para luta, café e cerveja: "a gente põe de novo".',
        blocks: [
          block('A revanche', 'O nome.', [
            ['je veux ma **revanche**', 'quero a revanche'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('dakar-goree', 'La maison de Gorée', {
      cefr: 'B1',
      summaryPt: 'Na ilha da memória: as correntes, a porta e a placa com os nomes',
      topics: ['time', 'feelings'],
      dialogue: {
        scene: "Un guide t'accueille à l'entrée de la maison.",
        scenePt: 'Um guia recebe você na entrada da casa.',
        partner: { name: 'Monsieur Ndiaye, guide de Gorée', icon: '🏛️' },
        turns: [
          { speaker: 'them', text: 'Bienvenue. Ici, on parle doucement.', pt: 'Bem-vindo. Aqui, a gente fala baixo.' },
          { speaker: 'you', text: "Bonjour, monsieur. C'était quoi, cette pièce ?", pt: 'Bom dia, senhor. O que era esta sala?', wrong: ["Bonjour, monsieur. C'était qui, cette pièce ?", "Bonjour, monsieur. C'était quoi, cet pièce ?", "Bonjour, monsieur. C'était que, cette pièce ?"] },
          { speaker: 'them', text: 'On y enfermait des hommes, debout, pendant des semaines.', pt: 'Trancavam-se homens ali, de pé, durante semanas.' },
          { speaker: 'you', text: "La ____ n'a pas de fenêtre. C'est terrible.", answer: 'cellule', wrong: ['cellules', 'ceinture', 'centre'], pt: 'A cela não tem janela. É terrível.' },
          { speaker: 'them', text: 'Et les enfants étaient à côté, séparés de leurs mères.', pt: 'E as crianças ficavam ao lado, separadas das mães.' },
          { speaker: 'you', text: 'Cette petite porte, ça fait ____.', answer: 'réfléchir', wrong: ['réfléchit', 'rafraîchir', 'fléchir'], pt: 'Esta portinha faz pensar.' },
          { speaker: 'them', text: "Voici la porte. Après elle, il n'y a que la mer.", pt: 'Aqui está a porta. Depois dela, só há o mar.' },
          { speaker: 'you', text: "La ____ a duré plus de trois siècles. Je l'ai lu sur le mur.", answer: 'traite', wrong: ['traites', 'trait', 'train'], pt: 'O tráfico durou mais de três séculos. Li na parede.' },
          { speaker: 'them', text: 'Beaucoup sont partis vers le Brésil. Vous le saviez ?', pt: 'Muitos partiram para o Brasil. O senhor sabia?' },
          { speaker: 'you', text: "Oui. L'île garde la ____ des absents. Nous aussi.", answer: 'mémoire', wrong: ['mémoires', 'mère', 'mètre'], pt: 'Sabia. A ilha guarda a memória dos ausentes. Nós também.' },
          { speaker: 'them', text: 'Alors, vous êtes ici chez vous, un peu.', pt: 'Então, o senhor está em casa aqui, um pouco.' },
          { speaker: 'you', text: 'Merci, du fond du ____.', answer: 'cœur', wrong: ['chœur', 'cœurs', 'corps'], pt: 'Obrigado, do fundo do coração.' },
          { speaker: 'them', text: 'Revenez, et racontez.', pt: 'Volte, e conte.' },
        ],
      },
    }),
    frenchDialogue('dakar-griot', 'Le griot qui savait mon nom', {
      cefr: 'B1',
      summaryPt: 'No casamento: o griô, a árvore da família e a dança que começa nos ombros',
      topics: ['people', 'music'],
      dialogue: {
        scene: 'Tu es invité à un mariage, et un griot vient vers toi.',
        scenePt: 'Você é convidado de um casamento, e um griô vem até você.',
        partner: { name: 'Sory, griot', icon: '🪘' },
        turns: [
          { speaker: 'them', text: 'Ton nom, voyageur ! Je vais te chanter ta famille.', pt: 'O seu nome, viajante! Vou cantar a sua família para você.' },
          { speaker: 'you', text: 'Vous connaissez ma famille ?', pt: 'O senhor conhece a minha família?', wrong: ['Vous savez ma famille ?', 'Vous connaissent ma famille ?', 'Vous connaissez mon famille ?'] },
          { speaker: 'them', text: "Je connais toutes les familles. J'en invente un peu, aussi.", pt: 'Conheço todas as famílias. Também invento um pouco.' },
          { speaker: 'you', text: "Ha ha ! Le ____ connaît le nom de tous les rois. C'est vrai ?", answer: 'griot', wrong: ['griots', 'grotte', 'graine'], pt: 'Ha, ha! O griô conhece o nome de todos os reis. É verdade?' },
          { speaker: 'them', text: 'De quarante rois ! Et leurs chevaux.', pt: 'De quarenta reis! E dos cavalos deles.' },
          { speaker: 'you', text: 'Vous avez appris avec votre père ?', pt: 'O senhor aprendeu com o seu pai?', wrong: ['Vous avez apprendre avec votre père ?', 'Vous avez appris avec votre frère de père ?', 'Vous êtes appris avec votre père ?'] },
          { speaker: 'them', text: 'Mon père, son père, et le père de son père. Maintenant, danse !', pt: 'O meu pai, o pai dele, e o pai do pai dele. Agora, dance!' },
          { speaker: 'you', text: "Oh non... J'ai ____ de ma danse.", answer: 'honte', wrong: ['hontes', 'homme', 'hôtel'], pt: 'Ah, não... Tenho vergonha da minha dança.' },
          { speaker: 'them', text: "La honte, c'est de rester assis. Écoute tes pieds !", pt: 'Vergonha é ficar sentado. Escute os seus pés!' },
          { speaker: 'you', text: 'Comme ça ? La ____ commence dans les épaules.', answer: 'danse', wrong: ['danses', 'danger', 'datte'], pt: 'Assim? A dança começa nos ombros.' },
          { speaker: 'them', text: "Oui, les épaules ! Regarde, la mariée t'applaudit !", pt: 'Isso, os ombros! Olhe, a noiva está aplaudindo você!' },
          { speaker: 'you', text: "Le tambour ____ tout le quartier. J'adore Dakar !", answer: 'rassemble', wrong: ['rassemblons', 'rassemblez', 'rassemblions'], pt: 'O tambor reúne o bairro inteiro. Adoro Dacar!' },
          { speaker: 'them', text: "Et Dakar t'a déjà donné un nom : Épaules-de-bois !", pt: 'E Dacar já deu um nome a você: Ombros de Pau!' },
        ],
      },
    }),
    frenchDialogue('dakar-studio', 'Le studio de rap', {
      cefr: 'B1',
      summaryPt: 'No estúdio do bairro: a rima, a denúncia e o celular que vibra',
      topics: ['music', 'communication'],
      dialogue: {
        scene: 'Une rappeuse te fait écouter sa nouvelle chanson.',
        scenePt: 'Uma rapper mostra a você a sua música nova.',
        partner: { name: 'Ndèye, rappeuse', icon: '🎤' },
        turns: [
          { speaker: 'them', text: 'Mets le casque. Dis-moi ce que tu en penses.', pt: 'Ponha o fone. Me diga o que você acha.' },
          { speaker: 'you', text: 'Waouh ! Le sol ____ sous les tambours.', answer: 'vibre', wrong: ['vibrer', 'vibrons', 'vibrez'], pt: 'Uau! O chão vibra debaixo dos tambores.' },
          { speaker: 'them', text: "C'est un sabar, un tambour d'ici. Et les paroles ?", pt: 'É um sabar, um tambor daqui. E a letra?' },
          { speaker: 'you', text: 'Tu parles de quoi, dans cette chanson ?', pt: 'Você fala de quê nesta música?', wrong: ['Tu parles de qui chose, dans cette chanson ?', 'Tu parle de quoi, dans ce chanson ?', 'Tu parles quoi de, dans cette chanson ?'] },
          { speaker: 'them', text: "Des filles qui veulent finir l'école.", pt: 'Das meninas que querem terminar a escola.' },
          { speaker: 'you', text: "C'est une ____ de tous les jours. C'est fort.", answer: 'lutte', wrong: ['luttes', 'lutteur', 'lunettes'], pt: 'É uma luta de todo dia. É forte.' },
          { speaker: 'them', text: "Et c'est la mienne. Ma mère n'a pas pu étudier.", pt: 'E é a minha. A minha mãe não pôde estudar.' },
          { speaker: 'you', text: 'Elle est fière de toi ?', pt: 'Ela tem orgulho de você?', wrong: ['Elle est fier de toi ?', 'Elle a fierté toi ?', 'Elle est fière à toi ?'] },
          { speaker: 'them', text: 'Elle danse sur mes chansons, dans la cuisine !', pt: 'Ela dança as minhas músicas, na cozinha!' },
          { speaker: 'you', text: 'Quel combat ! Je te tire mon ____.', answer: 'chapeau', wrong: ['château', 'chameau', 'chapeaux'], pt: 'Que combate! Tiro o chapéu para você.' },
          { speaker: 'them', text: 'Merci ! Tu veux enregistrer un cri, pour le début ?', pt: 'Obrigada! Quer gravar um grito para o começo?' },
          { speaker: 'you', text: "Moi ? D'accord... Aaaah !", pt: 'Eu? Está bem... Aaaah!', wrong: ["Moi ? D'accord... Aïe, non pas ça moi !", "Je ? D'accord... Aaaah !", 'Moi ? De accord... Aaaah !'] },
          { speaker: 'them', text: 'Parfait ! On dirait une chèvre, mais une chèvre sincère.', pt: 'Perfeito! Parece uma cabra, mas uma cabra sincera.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Mame Coumba, soixante ans et jamais battue, te donne ta première leçon de lutte.',
      scenePt: 'A Mame Coumba, sessenta anos e nunca vencida, dá a você a primeira aula de luta.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Alors, c'est toi, le petit du bus ? Approche !", pt: 'Então é você, o pequeno do micro-ônibus? Chegue mais perto!' },
        { speaker: 'you', text: 'Bonjour, madame. La ____ porte un collier de coquillages.', answer: 'championne', wrong: ['champion', 'chemins', 'chansons'], pt: 'Bom dia, senhora. A campeã usa um colar de conchas.' },
        { speaker: 'them', text: "Il me protège. Et toi, qu'est-ce qui te protège ?", pt: 'Ele me protege. E você, o que protege você?' },
        { speaker: 'you', text: 'Euh... Ma crème solaire ?', pt: 'É... O meu protetor solar?', wrong: ['Euh... Mon crème solaire ?', 'Euh... Ma crème soleil de la peau ?', 'Euh... Moi crème solaire ?'] },
        { speaker: 'them', text: 'Ha ! Pose tes pieds dans le sable. Règle numéro un ?', pt: 'Ha! Ponha os pés na areia. Regra número um?' },
        { speaker: 'you', text: 'Regarde ton ____ dans les yeux.', answer: 'adversaire', wrong: ['adversaires', 'anniversaire', 'adresse'], pt: 'Olhe o seu adversário nos olhos.' },
        { speaker: 'them', text: 'Non, pas mes pieds, mes yeux ! Prêt ? Hop !', pt: 'Não, nos meus pés não, nos meus olhos! Pronto? Upa!' },
        { speaker: 'you', text: "Aïe ! C'était quoi, ça ?", pt: 'Ai! O que foi isso?', wrong: ["Aïe ! C'était qui, ça ?", "Aïe ! C'est était quoi, ça ?", "Aïe ! Ça était quoi, c'est ?"] },
        { speaker: 'them', text: "Deux secondes. C'est ton premier combat, et ta première défaite.", pt: 'Dois segundos. É o seu primeiro combate, e a sua primeira derrota.' },
        { speaker: 'you', text: "J'ai du sable dans la bouche ! On recommence ?", pt: 'Estou com areia na boca! Vamos de novo?', wrong: ["J'ai de la sable dans la bouche ! On recommence ?", "J'ai du sable dans la bouche ! On recommencer ?", 'Je suis du sable dans la bouche ! On recommence ?'] },
        { speaker: 'them', text: "J'aime ça ! Encore. Un, deux...", pt: 'Gosto disso! De novo. Um, dois...' },
        { speaker: 'you', text: "____, je n'en peux plus !", answer: 'Pitié', wrong: ['Pitiés', 'Piste', 'Piège'], pt: 'Piedade, não aguento mais!' },
        { speaker: 'them', text: "Pas de pitié dans l'arène, mais il y a du thé après.", pt: 'Sem piedade na arena, mas depois tem chá.' },
        { speaker: 'you', text: 'Ses ____ sont terribles. Vous faites ça tous les jours ?', answer: 'entraînements', wrong: ['entraînement', 'enterrements', 'entrepôts'], pt: 'Os treinos dela são terríveis. A senhora faz isso todo dia?' },
        { speaker: 'them', text: 'Tous les jours, depuis cinquante ans. Et je cuisine pour douze !', pt: 'Todo dia, há cinquenta anos. E cozinho para doze!' },
        { speaker: 'you', text: 'Arrête, je suis à bout de ____ !', answer: 'forces', wrong: ['force', 'forts', 'fosses'], pt: 'Pare, estou sem forças!' },
        { speaker: 'them', text: 'Alors on commence enfin à travailler !', pt: 'Então, enfim, começamos a trabalhar!' },
      ],
    },
    {
      scene: "Le jour du combat, Mame Coumba parle avec toi avant d'entrer dans l'arène.",
      scenePt: 'No dia do combate, a Mame Coumba conversa com você antes de entrar na arena.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Tu entends ? Cinquante mille personnes.', pt: 'Está ouvindo? Cinquenta mil pessoas.' },
        { speaker: 'you', text: "L'____ est pleine depuis midi. Vous avez peur ?", answer: 'arène', wrong: ['arènes', 'argent', 'arbre'], pt: 'A arena está cheia desde o meio-dia. Está com medo?' },
        { speaker: 'them', text: "Toujours. Celui qui n'a pas peur dort, ou il ment.", pt: 'Sempre. Quem não tem medo está dormindo, ou mentindo.' },
        { speaker: 'you', text: 'Votre adversaire est jeune ?', pt: 'A sua adversária é jovem?', wrong: ['Votre adversaire est jeûne ?', 'Vos adversaire est jeune ?', 'Votre adversaire a jeune ?'] },
        { speaker: 'them', text: 'Vingt-cinq ans. Et elle a gagné douze fois.', pt: 'Vinte e cinco anos. E já ganhou doze vezes.' },
        { speaker: 'you', text: "C'est le ____ de sa vie. Pour elle aussi !", answer: 'combat', wrong: ['combats', 'courant', 'contrat'], pt: 'É o combate da vida dela. Para ela também!' },
        { speaker: 'them', text: "C'est pourquoi je la respecte. Tiens mon collier.", pt: 'É por isso que eu a respeito. Segure o meu colar.' },
        { speaker: 'you', text: "C'est un grand honneur, Mame Coumba.", pt: 'É uma grande honra, Mame Coumba.', wrong: ["C'est une grande honneur, Mame Coumba.", "C'est un grande honneur, Mame Coumba.", "C'est un grand honte, Mame Coumba."] },
        { speaker: 'them', text: "Mon griot va chanter mon nom. Après, plus rien n'existe.", pt: 'O meu griô vai cantar o meu nome. Depois, nada mais existe.' },
        { speaker: 'you', text: 'Le ____ danse avant de combattre. Vous aussi ?', answer: 'lutteur', wrong: ['lutteurs', 'lutte', 'lunettes'], pt: 'O lutador dança antes de combater. A senhora também?' },
        { speaker: 'them', text: "Bien sûr ! La danse dit à l'autre : je suis là.", pt: 'Claro! A dança diz à outra: estou aqui.' },
        { speaker: 'you', text: 'Serrez-vous la main, et que le meilleur ____ !', answer: 'gagne', wrong: ['gagner', 'gagnes', 'gare'], pt: 'Apertem as mãos, e que vença o melhor!' },
        { speaker: 'them', text: 'La meilleure, mon petit ! La meilleure !', pt: 'A melhor, meu pequeno! A melhor!' },
        { speaker: 'you', text: "Pardon ! Son ____ fait peur à l'autre.", answer: 'regard', wrong: ['regards', 'retard', 'renard'], pt: 'Desculpe! O olhar dela dá medo no outro.' },
        { speaker: 'them', text: 'Et mon sourire encore plus. À tout de suite !', pt: 'E o meu sorriso mais ainda. Até já!' },
        { speaker: 'you', text: "Les lutteurs se saluent avec ____. C'est beau à voir.", answer: 'respect', wrong: ['respects', 'reste', 'résultat'], pt: 'Os lutadores se cumprimentam com respeito. É bonito de ver.' },
        { speaker: 'them', text: 'Et maintenant, silence... et tambours !', pt: 'E agora, silêncio... e tambores!' },
      ],
    },
    {
      scene: 'Mame Coumba a gagné, et vous marchez ensemble au bord de la mer.',
      scenePt: 'A Mame Coumba ganhou, e vocês caminham juntos à beira-mar.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Onze secondes ! Mes genoux vont se plaindre onze jours.', pt: 'Onze segundos! Os meus joelhos vão reclamar onze dias.' },
        { speaker: 'you', text: "C'est incroyable ! La ____ a duré onze secondes.", answer: 'lutte', wrong: ['luttes', 'lutteur', 'lunettes'], pt: 'É incrível! A luta durou onze segundos.' },
        { speaker: 'them', text: "Merci. Mais regarde l'île, là-bas.", pt: 'Obrigada. Mas olhe a ilha, lá longe.' },
        { speaker: 'you', text: "Gorée. J'y suis allé hier.", pt: 'Gorée. Fui lá ontem.', wrong: ["Gorée. J'ai allé là hier.", "Gorée. J'y suis aller hier.", 'Gorée. Je suis y allé hier.'] },
        { speaker: 'them', text: "Moi, j'y vais avant chaque combat.", pt: 'Eu vou lá antes de cada combate.' },
        { speaker: 'you', text: 'Pour prier ? On rend ____ aux ancêtres.', answer: 'hommage', wrong: ['hommages', 'homme', 'homard'], pt: 'Para rezar? A gente presta homenagem aos antepassados.' },
        { speaker: 'them', text: 'Oui. Ils ont lutté plus que moi, et sans applaudissements.', pt: 'É. Eles lutaram mais do que eu, e sem aplausos.' },
        { speaker: 'you', text: "Ils ont ____ pour leur liberté. On me l'a raconté.", answer: 'lutté', wrong: ['luttez', 'luttions', 'luttent'], pt: 'Eles lutaram pela sua liberdade. Me contaram.' },
        { speaker: 'them', text: 'Et certains dansent encore, chez toi, au Brésil.', pt: 'E alguns ainda dançam, na sua terra, no Brasil.' },
        { speaker: 'you', text: "C'est vrai ! Nos tambours se ressemblent.", pt: 'É verdade! Os nossos tambores se parecem.', wrong: ["C'est vrai ! Nos tambours se rassemblent.", "C'est vrai ! Notre tambours se ressemblent.", "C'est vrai ! Nos tambours s'en ressemble."] },
        { speaker: 'them', text: 'Ils sont cousins, mon petit. La mer sépare, le tambour réunit.', pt: 'São primos, meu pequeno. O mar separa, o tambor une.' },
        { speaker: 'you', text: "J'ai les ____ aux yeux. C'est le vent, je crois.", answer: 'larmes', wrong: ['larme', 'lampes', 'laines'], pt: 'Estou com lágrimas nos olhos. É o vento, acho.' },
        { speaker: 'them', text: 'Bien sûr, le vent... Il fait souvent ça, ici.', pt: 'Claro, o vento... Ele faz muito isso aqui.' },
        { speaker: 'you', text: 'Chaque ____ est un professeur. Et la victoire ?', answer: 'défaite', wrong: ['défaites', 'départ', 'détail'], pt: 'Cada derrota é um professor. E a vitória?' },
        { speaker: 'them', text: 'Une bonne élève. Allez, rentre avec moi : il y a du riz pour treize !', pt: 'Uma boa aluna. Vamos, venha comigo: tem arroz para treze!' },
        { speaker: 'you', text: 'Avec plaisir ! Je peux porter vos affaires ?', pt: 'Com prazer! Posso levar as suas coisas?', wrong: ['Avec plaisir ! Je peut porter vos affaires ?', 'Avec plaisir ! Je peux porter votre affaires ?', 'Avec plaisir ! Je peux porte vos affaires ?'] },
        { speaker: 'them', text: 'Ton entraînement continue, alors. Le sac pèse vingt kilos !', pt: 'Então o seu treino continua. A bolsa pesa vinte quilos!' },
      ],
    },
  ],
}
