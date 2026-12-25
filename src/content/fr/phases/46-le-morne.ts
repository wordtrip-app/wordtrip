import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 46: Le Morne. The mountain where runaway slaves hid: escape, memory and freedom.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:22'].boss

export const phase46: Phase = {
  id: 'fr:b1:22',
  number: 46,
  cefr: 'B1',
  city: 'Le Morne',
  region: 'Maurício',
  arrival: 'Uma montanha enorme cai direto no mar turquesa. Lá de cima, um dia, alguém escolheu ser livre. O micro-ônibus desliga o rádio.',
  senses: [
    s('escalader', 'verb', {
      definition: 'monter sur une montagne ou un mur avec les mains et les pieds',
      definitionPt: 'subir uma montanha ou um muro com as mãos e os pés',
      translationPt: 'escalar', english: 'to climb', topics: ['actions', 'sports'],
      examples: [
        x("On ____ la montagne à l'aube.", 'escalade', 'A gente escala a montanha ao amanhecer.'),
        x('Ils ont ____ cette paroi pieds nus.', 'escaladé', 'Eles escalaram este paredão descalços.', 'pc'),
        x("Impossible d'____ ce mur !", 'escalader', 'Impossível escalar este muro!', 'inf'),
      ],
      explanation: {
        lead: "O esporte, com corda e magnésio, é **l'escalade**, feminino.",
        blocks: [
          block('Esporte', 'Na academia também.', [
            ["faire de l'**escalade**", 'praticar escalada'],
          ]),
        ],
      },
    }),
    s('se souvenir', 'verb', {
      definition: 'garder le passé en tête',
      definitionPt: 'guardar o passado na cabeça',
      translationPt: 'lembrar-se', english: 'to remember', topics: ['actions', 'time'],
      synonyms: { 'se rappeler': 'lembrar' }, antonym: ['oublier', 'esquecer'],
      examples: [
        x('Je me ____ de chaque nom.', 'souviens', 'Eu me lembro de cada nome.'),
        x('Tu te ____ de Dakar ?', 'souviens', 'Você se lembra de Dacar?'),
        x("Il faut se ____ d'eux.", 'souvenir', 'É preciso se lembrar deles.', 'inf'),
      ],
      explanation: {
        lead: '**Se souvenir de** pede **de**; **se rappeler**, não.',
        blocks: [
          block('Com "de" ou sem', 'Dois verbos para lembrar.', [
            ['je me souviens **de** toi', 'eu me lembro de você'],
            ['je me rappelle ton nom', 'eu lembro o seu nome'],
          ]),
        ],
      },
    }),
    s('capturer', 'verb', {
      definition: 'prendre et garder un homme ou un animal',
      definitionPt: 'pegar e prender um homem ou um animal',
      translationPt: 'capturar', english: 'to capture', topics: ['actions'],
      antonym: ['libérer', 'libertar'],
      examples: [
        x('On les ____ avec des chiens.', 'capturait', 'Eram capturados com cachorros.', 'im'),
        x('Le photographe ____ la lumière.', 'capture', 'O fotógrafo captura a luz.'),
        x("Personne n'a pu la ____.", 'capturer', 'Ninguém conseguiu capturá-la.', 'inf'),
      ],
      explanation: {
        lead: "Do pirata ao celular: **une capture d'écran** é um print.",
        blocks: [
          block('Print', 'No celular.', [
            ["une **capture** d'écran", 'uma captura de tela'],
          ]),
        ],
      },
    }),
    s('poursuivre', 'verb', {
      definition: "courir derrière quelqu'un ; aussi, continuer",
      definitionPt: 'correr atrás de alguém; também, continuar',
      translationPt: 'perseguir, prosseguir', english: 'to chase', topics: ['actions'],
      examples: [
        x('Les soldats les ____.', 'poursuivent', 'Os soldados os perseguem.'),
        x('Il a ____ son rêve.', 'poursuivi', 'Ele perseguiu o seu sonho.', 'pc'),
        x("On ____ notre route vers l'est.", 'poursuit', 'A gente prossegue a viagem para o leste.'),
      ],
      explanation: {
        lead: '**Pour** + **suivre**, "seguir": **je poursuis**, **j\'ai poursuivi**.',
        blocks: [
          block('Prosseguir', 'No palestrante.', [
            ['**poursuivons** !', 'continuemos!'],
          ]),
        ],
      },
    }),
    s('rattraper', 'verb', {
      definition: 'arriver à rejoindre ; aussi, réparer un retard',
      definitionPt: 'conseguir alcançar; também, compensar um atraso',
      translationPt: 'alcançar, recuperar', english: 'to catch up with', topics: ['actions'],
      examples: [
        x('Cours, ils vont nous ____ !', 'rattraper', 'Corra, eles vão nos alcançar!', 'inf'),
        x('Il a ____ son retard.', 'rattrapé', 'Ele recuperou o atraso.', 'pc'),
        x('Vas-y, je te ____ !', 'rattrape', 'Vá, eu alcanço você!'),
      ],
      explanation: {
        lead: '**Attraper** é pegar; **rattraper**, alcançar quem está na frente.',
        blocks: [
          block('Desculpa de goleiro', 'Bola que escapou.', [
            ['**rattraper** le ballon', 'agarrar a bola que escapava'],
          ]),
        ],
      },
    }),
    s('se révolter', 'verb', {
      definition: "refuser d'obéir et se battre contre l'injustice",
      definitionPt: 'recusar-se a obedecer e lutar contra a injustiça',
      translationPt: 'revoltar-se', english: 'to rebel', topics: ['actions', 'feelings'],
      antonym: ['obéir', 'obedecer'],
      examples: [
        x('Un jour, ils se sont ____.', 'révoltés', 'Um dia, eles se revoltaram.', 'pc'),
        x("Elle se ____ contre l'injustice.", 'révolte', 'Ela se revolta contra a injustiça.'),
        x('On ne peut pas se ____ tout seul.', 'révolter', 'Não dá para se revoltar sozinho.', 'inf'),
      ],
      explanation: {
        lead: 'Com "se" é agir; **ça me révolte** é "isso me revolta".',
        blocks: [
          block('Isso me revolta', 'Sem pegar em armas.', [
            ['ça me **révolte** !', 'isso me revolta!'],
          ]),
        ],
      },
    }),
    s('renoncer', 'verb', {
      definition: 'arrêter de vouloir quelque chose',
      definitionPt: 'parar de querer algo',
      translationPt: 'desistir, renunciar', english: 'to give up', topics: ['actions'],
      antonym: ['persister', 'persistir'],
      examples: [
        x("Elle n'a jamais ____.", 'renoncé', 'Ela nunca desistiu.', 'pc'),
        x('Je ____ au dessert, pas au voyage.', 'renonce', 'Desisto da sobremesa, não da viagem.'),
        x('Ne ____ pas à tes rêves.', 'renonce', 'Não desista dos seus sonhos.', 'i'),
      ],
      explanation: {
        lead: 'Pede **à**: **renoncer à**. Mais falado: **laisser tomber**.',
        blocks: [
          block('Falado', 'Deixar pra lá.', [
            ["j'**abandonne** !", 'desisto!'],
          ]),
        ],
      },
    }),
    s('abolir', 'verb', {
      definition: 'supprimer une loi ou une pratique',
      definitionPt: 'suprimir uma lei ou uma prática',
      translationPt: 'abolir', english: 'to abolish', topics: ['actions'],
      antonym: ['établir', 'estabelecer'],
      examples: [
        x("On a ____ l'esclavage ici en 1835.", 'aboli', 'A escravidão foi abolida aqui em 1835.', 'pc'),
        x('Il veut ____ les lundis.', 'abolir', 'Ele quer abolir as segundas-feiras.', 'inf'),
        x('Cette loi ____ la peine de mort.', 'abolit', 'Esta lei abole a pena de morte.'),
      ],
      explanation: {
        lead: 'Como **finir**. A França aboliu a pena de morte só em 1981.',
        blocks: [
          block('O nome', 'Nas aulas de história.', [
            ["l'**abolition**", 'a abolição'],
          ]),
        ],
      },
    }),
    s('témoigner', 'verb', {
      definition: "dire ce qu'on a vu ou vécu",
      definitionPt: 'dizer o que se viu ou viveu',
      translationPt: 'testemunhar, dar depoimento', english: 'to testify', topics: ['actions', 'communication'],
      examples: [
        x('Une vieille femme ____ devant la caméra.', 'témoigne', 'Uma senhora idosa dá o seu depoimento à câmera.'),
        x('Il a ____ au procès.', 'témoigné', 'Ele testemunhou no processo.', 'pc'),
        x('Ces pierres ____ du passé.', 'témoignent', 'Estas pedras são testemunhas do passado.'),
      ],
      explanation: {
        lead: 'A pessoa é **un témoin**, também o padrinho de casamento.',
        blocks: [
          block('Padrinho', 'No civil francês.', [
            ['mon **témoin** de mariage', 'o meu padrinho de casamento'],
          ]),
        ],
      },
    }),
    s('hélas', 'interjection', {
      definition: 'pour exprimer la tristesse ou le regret',
      definitionPt: 'para expressar tristeza ou pesar',
      translationPt: 'infelizmente, ai de mim', english: 'alas', topics: ['feelings', 'communication'],
      antonym: ['heureusement', 'felizmente'],
      examples: [
        x('____, ils ne savaient pas la nouvelle.', 'Hélas', 'Infelizmente, eles não sabiam da notícia.', 'im', { wrong: ['Chut', 'Bravo', 'Aïe'] }),
        x('Il est trop tard, ____ !', 'hélas', 'É tarde demais, infelizmente!', 'p', { wrong: ['bravo', 'chut', 'youpi'] }),
        x('____ ! la montagne garde son secret.', 'Hélas', 'Ai de mim! a montanha guarda o seu segredo.', 'p', { wrong: ['Chut', 'Bravo', 'Youpi'] }),
      ],
      explanation: {
        lead: 'O "s" final se ouve: "ê-lás". O "h" é mudo.',
        blocks: [
          block('Do dia a dia', 'O irmão comum.', [
            ['**malheureusement**', 'infelizmente'],
          ]),
        ],
      },
    }),
    s('paroi', 'noun', {
      definition: "côté droit et haut d'une montagne",
      definitionPt: 'lado reto e alto de uma montanha',
      translationPt: 'paredão', english: 'rock face', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ tombe droit dans la mer.', 'paroi', 'O paredão cai direto no mar.'),
        x('Des oiseaux vivent dans la ____.', 'paroi', 'Aves vivem no paredão.'),
        x('Les ____ de la grotte sont humides.', 'parois', 'As paredes da gruta são úmidas.'),
      ],
      explanation: {
        lead: 'Parede de casa é **mur**. **Paroi** é de montanha, gruta ou garrafa.',
        blocks: [
          block('Três paredes', 'Casa, rua, montanha.', [
            ['un **mur**', 'um muro, uma parede'],
          ]),
        ],
      },
    }),
    s('fouet', 'noun', {
      definition: 'longue corde de cuir pour frapper ; aussi, outil de cuisine',
      definitionPt: 'corda comprida de couro para bater; também, ferramenta de cozinha',
      translationPt: 'chicote, batedor', english: 'whip', gender: 'm', topics: ['descriptions', 'food'],
      examples: [
        x('Le ____ du musée fait froid dans le dos.', 'fouet', 'O chicote do museu dá calafrios.'),
        x('Bats les œufs avec un ____.', 'fouet', 'Bata os ovos com um batedor.', 'i'),
        x("Le bruit des ____ s'entendait au loin.", 'fouets', 'O barulho dos chicotes se ouvia ao longe.', 'im'),
      ],
      explanation: {
        lead: 'Do terror à cozinha. Chantilly é **crème fouettée**.',
        blocks: [
          block('Na cozinha', 'Final feliz.', [
            ['de la crème **fouettée**', 'creme batido'],
          ]),
        ],
      },
    }),
    s('maître', 'noun', {
      definition: 'homme qui commande ; aussi, professeur des petits',
      definitionPt: 'homem que manda; também, professor dos pequenos',
      translationPt: 'senhor, dono, mestre', english: 'master', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ possédait deux cents personnes.', 'maître', 'O senhor possuía duzentas pessoas.', 'im'),
        x("Ce chien n'obéit qu'à son ____.", 'maître', 'Este cachorro só obedece ao dono.'),
        x('Il est ____ de son destin.', 'maître', 'Ele é dono do seu destino.'),
      ],
      explanation: {
        lead: 'Para o advogado francês: **Maître Dupont**. Na escola, **le maître**, **la maîtresse**.',
        blocks: [
          block('Autocontrole', 'Dono de si.', [
            ['rester **maître** de soi', 'manter o autocontrole'],
          ]),
        ],
      },
    }),
    s('plantation', 'noun', {
      definition: "grand domaine où l'on cultive une seule plante",
      definitionPt: 'grande propriedade em que se cultiva uma só planta',
      translationPt: 'plantação, engenho', english: 'plantation', gender: 'f', topics: ['work', 'nature'],
      examples: [
        x("La ____ de canne allait jusqu'à la mer.", 'plantation', 'A plantação de cana ia até o mar.', 'im'),
        x('Ils ont fui la ____ la nuit.', 'plantation', 'Eles fugiram da plantação à noite.', 'pc'),
        x('Des ____ de thé couvrent les collines.', 'plantations', 'Plantações de chá cobrem as colinas.'),
      ],
      explanation: {
        lead: 'Cana é **canne**; o açúcar dela, **sucre de canne**.',
        blocks: [
          block('Na garrafa', 'O caldo que virou rum.', [
            ['du **rhum**', 'rum'],
          ]),
        ],
      },
    }),
    s('propriété', 'noun', {
      definition: "maison ou terre qui appartient à quelqu'un",
      definitionPt: 'casa ou terra que pertence a alguém',
      translationPt: 'propriedade', english: 'property', gender: 'f', topics: ['places', 'home'],
      examples: [
        x('____ privée, demi-tour !', 'Propriété', 'Propriedade privada, meia-volta!'),
        x("Un homme n'est la ____ de personne.", 'propriété', 'Um homem não é propriedade de ninguém.'),
        x('Il loue sa ____ aux touristes.', 'propriété', 'Ele aluga a propriedade aos turistas.'),
      ],
      explanation: {
        lead: 'O dono: **le propriétaire**; o asseio: **la propreté**. Quase iguais!',
        blocks: [
          block('Quase gêmeas', 'Um "i" e um acento.', [
            ['la **propriété**', 'a propriedade'],
            ['la **propreté**', 'a limpeza'],
          ]),
        ],
      },
    }),
    s('fuite', 'noun', {
      definition: "action de partir vite pour échapper ; aussi, trou d'où l'eau sort",
      definitionPt: 'ação de sair rápido para escapar; também, buraco por onde a água sai',
      translationPt: 'fuga, vazamento', english: 'escape, leak', gender: 'f', topics: ['actions', 'home'],
      examples: [
        x('La ____ a duré trois nuits.', 'fuite', 'A fuga durou três noites.', 'pc'),
        x("Il y a une ____ sous l'évier.", 'fuite', 'Tem um vazamento embaixo da pia.'),
        x('Leurs ____ étaient bien préparées.', 'fuites', 'As fugas deles eram bem preparadas.', 'im'),
      ],
      explanation: {
        lead: 'De **fuir**. Do quilombo ao encanador.',
        blocks: [
          block('Chame o encanador', 'Socorro doméstico.', [
            ["une **fuite** d'eau", 'um vazamento de água'],
          ]),
        ],
      },
    }),
    s('fugitif', 'noun', {
      definition: "personne qui s'est échappée",
      definitionPt: 'pessoa que escapou',
      translationPt: 'fugitivo', english: 'fugitive', gender: 'm', topics: ['people'],
      antonym: ['gardien', 'guarda'],
      examples: [
        x('Les ____ vivaient là-haut.', 'fugitifs', 'Os fugitivos viviam lá em cima.', 'im'),
        x('On a caché un ____ dans la grotte.', 'fugitif', 'Esconderam um fugitivo na gruta.', 'pc'),
        x('Le ____ a laissé une seule trace.', 'fugitif', 'O fugitivo deixou uma só pista.', 'pc'),
      ],
      explanation: {
        lead: 'Aqui se diz também **un marron**, como o nosso "quilombola".',
        blocks: [
          block('Marrom ou quilombola', 'A mesma palavra.', [
            ['un esclave **marron**', 'um escravo fugido'],
          ]),
        ],
      },
    }),
    s('traître', 'noun', {
      definition: 'personne qui trompe ses amis',
      definitionPt: 'pessoa que engana os amigos',
      translationPt: 'traidor', english: 'traitor', gender: 'm', topics: ['people'],
      antonym: ['fidèle', 'fiel'],
      examples: [
        x('Un ____ a montré le chemin.', 'traître', 'Um traidor mostrou o caminho.', 'pc'),
        x('Sale ____ ! Tu as mangé mon dessert !', 'traître', 'Seu traidor! Você comeu a minha sobremesa!', 'pc'),
        x("Il n'y avait pas de ____ parmi eux.", 'traîtres', 'Não havia traidores entre eles.', 'im'),
      ],
      explanation: {
        lead: 'Feminino **traîtresse**, como **maître**, **maîtresse**.',
        blocks: [
          block('Pelas costas', 'Golpe baixo.', [
            ['un coup en **traître**', 'um golpe pelas costas'],
          ]),
        ],
      },
    }),
    s('poursuite', 'noun', {
      definition: "action de courir derrière quelqu'un",
      definitionPt: 'ação de correr atrás de alguém',
      translationPt: 'perseguição', english: 'chase', gender: 'f', topics: ['actions'],
      examples: [
        x("La ____ s'arrête au bord du vide.", 'poursuite', 'A perseguição para na beira do vazio.'),
        x('Une ____ en voiture, comme au cinéma !', 'poursuite', 'Uma perseguição de carro, como no cinema!'),
        x("Ils sont à la ____ d'un voleur.", 'poursuite', 'Eles estão atrás de um ladrão.'),
      ],
      explanation: {
        lead: 'No plural, é da justiça: **des poursuites**, um processo.',
        blocks: [
          block('No tribunal', 'Sério agora.', [
            ['engager des **poursuites**', 'abrir um processo'],
          ]),
        ],
      },
    }),
    s('cachette', 'noun', {
      definition: 'endroit secret pour se mettre ou mettre une chose',
      definitionPt: 'lugar secreto para se pôr ou pôr uma coisa',
      translationPt: 'esconderijo', english: 'hiding place', gender: 'f', topics: ['places'],
      examples: [
        x('Leur ____ était parfaite.', 'cachette', 'O esconderijo deles era perfeito.', 'im'),
        x("J'ai trouvé ta ____ de chocolat !", 'cachette', 'Achei o seu esconderijo de chocolate!', 'pc'),
        x('La montagne est pleine de ____.', 'cachettes', 'A montanha é cheia de esconderijos.'),
      ],
      explanation: {
        lead: '**En cachette**: "às escondidas".',
        blocks: [
          block('Às escondidas', 'Com o chocolate.', [
            ['manger en **cachette**', 'comer escondido'],
          ]),
        ],
      },
    }),
    s('révolte', 'noun', {
      definition: 'action de se battre contre celui qui commande',
      definitionPt: 'ação de lutar contra quem manda',
      translationPt: 'revolta', english: 'revolt', gender: 'f', topics: ['people', 'actions'],
      antonym: ['soumission', 'submissão'],
      examples: [
        x('La ____ a commencé dans les champs.', 'révolte', 'A revolta começou nas plantações.', 'pc'),
        x('Un vent de ____ souffle.', 'révolte', 'Sopra um vento de revolta.'),
        x('Les ____ étaient punies de mort.', 'révoltes', 'As revoltas eram punidas com a morte.', 'im'),
      ],
      explanation: {
        lead: 'Menor que **une révolution**, maior que uma greve.',
        blocks: [
          block('Resposta ao rei', 'Em 14 de julho de 1789.', [
            ["« C'est une **révolte** ? — Non, une révolution ! »", '"É uma revolta? — Não, uma revolução!"'],
          ]),
        ],
      },
    }),
    s('rêve', 'noun', {
      definition: "images qu'on voit en dormant ; aussi, grand désir",
      definitionPt: 'imagens que se veem dormindo; também, grande desejo',
      translationPt: 'sonho', english: 'dream', gender: 'm', topics: ['feelings'],
      antonym: ['cauchemar', 'pesadelo'],
      examples: [
        x("J'ai fait un drôle de ____.", 'rêve', 'Tive um sonho estranho.', 'pc'),
        x('Leur ____ était simple : être libres.', 'rêve', 'O sonho deles era simples: ser livres.', 'im'),
        x('Suis tes ____, même en montée.', 'rêves', 'Siga os seus sonhos, mesmo na subida.', 'i'),
      ],
      explanation: {
        lead: 'Sonho se "faz": **faire un rêve**. O doce da padaria é **un beignet**.',
        blocks: [
          block('Sonho bom, sonho ruim', 'O par da noite.', [
            ['un **cauchemar**', 'um pesadelo'],
          ]),
        ],
      },
    }),
    s('désir', 'noun', {
      definition: 'forte envie',
      definitionPt: 'vontade forte',
      translationPt: 'desejo', english: 'desire', gender: 'm', topics: ['feelings'],
      examples: [
        x('Le ____ de liberté était plus fort.', 'désir', 'O desejo de liberdade era mais forte.', 'im'),
        x('Vos ____ sont des ordres.', 'désirs', 'Os seus desejos são ordens.'),
        x('Il a perdu tout ____ de partir.', 'désir', 'Ele perdeu todo o desejo de partir.', 'pc'),
      ],
      explanation: {
        lead: '**Désir** é forte, quase romântico. Vontade de sorvete é **envie**.',
        blocks: [
          block('No comércio', 'O garçom fino.', [
            ['vous **désirez** ?', 'o que deseja?'],
          ]),
        ],
      },
    }),
    s('héritage', 'noun', {
      definition: 'ce que laissent les morts à leur famille',
      definitionPt: 'o que os mortos deixam à família',
      translationPt: 'herança', english: 'inheritance', gender: 'm', topics: ['family', 'money'],
      examples: [
        x('La musique est leur plus bel ____.', 'héritage', 'A música é a herança mais bonita deles.'),
        x('Il a reçu une montre en ____.', 'héritage', 'Ele recebeu um relógio de herança.', 'pc'),
        x('Ces ____ divisent les familles.', 'héritages', 'Essas heranças dividem as famílias.'),
      ],
      explanation: {
        lead: "**L'héritage** é masculino. Quem recebe: **l'héritier**, **l'héritière**.",
        blocks: [
          block('Herdar', 'O verbo com "de".', [
            ["**hériter** d'une maison", 'herdar uma casa'],
          ]),
        ],
      },
    }),
    s('descendant', 'noun', {
      definition: 'enfant, petit-enfant et tous ceux qui suivent',
      definitionPt: 'filho, neto e todos os que vêm depois',
      translationPt: 'descendente', english: 'descendant', gender: 'm', topics: ['family', 'people'],
      antonym: ['ancêtre', 'antepassado'],
      examples: [
        x('Je suis un ____ de marrons.', 'descendant', 'Sou descendente de quilombolas.'),
        x('Leurs ____ vivent encore ici.', 'descendants', 'Os descendentes deles ainda vivem aqui.'),
        x('Le dernier ____ garde le tambour.', 'descendant', 'O último descendente guarda o tambor.'),
      ],
      explanation: {
        lead: 'Feminino **descendante**. É quem "desce" de alguém na árvore.',
        blocks: [
          block('Para cima e para baixo', 'Na árvore da família.', [
            ['les **ancêtres**', 'os antepassados'],
          ]),
        ],
      },
    }),
    s('vengeance', 'noun', {
      definition: "action de rendre le mal qu'on nous a fait",
      definitionPt: 'ação de devolver o mal que nos fizeram',
      translationPt: 'vingança', english: 'revenge', gender: 'f', topics: ['feelings'],
      antonym: ['pardon', 'perdão'],
      examples: [
        x('Ils voulaient la liberté, pas la ____.', 'vengeance', 'Eles queriam a liberdade, não a vingança.', 'im'),
        x('Sa ____ : une chanson sur son ex.', 'vengeance', 'A vingança dela: uma música sobre o ex.'),
        x("La ____ n'a rendu personne heureux.", 'vengeance', 'A vingança não fez ninguém feliz.', 'pc'),
      ],
      explanation: {
        lead: 'O "e" depois do "g" só guarda o som de "j": "vã-jãs".',
        blocks: [
          block('Provérbio', 'Receita fria.', [
            ['la **vengeance** est un plat qui se mange froid', 'a vingança é um prato que se come frio'],
          ]),
        ],
      },
    }),
    s('trahison', 'noun', {
      definition: "action de tromper quelqu'un qui a confiance",
      definitionPt: 'ação de enganar quem confia',
      translationPt: 'traição', english: 'betrayal', gender: 'f', topics: ['feelings', 'people'],
      antonym: ['fidélité', 'fidelidade'],
      examples: [
        x('Une ____ a tout perdu.', 'trahison', 'Uma traição pôs tudo a perder.', 'pc'),
        x('Manger sans moi ? Quelle ____ !', 'trahison', 'Comer sem mim? Que traição!'),
        x("Il n'a pas pardonné ces ____.", 'trahisons', 'Ele não perdoou essas traições.', 'pc'),
      ],
      explanation: {
        lead: 'Do verbo **trahir**. O "s" entre vogais soa "z".',
        blocks: [
          block('-ison e -ição', 'Família sonora.', [
            ['la tra**hison**, la pr**ison**', 'a traição, a prisão'],
          ]),
        ],
      },
    }),
    s('sacrifice', 'noun', {
      definition: 'fait de donner une chose importante pour une autre',
      definitionPt: 'fato de dar uma coisa importante por outra',
      translationPt: 'sacrifício', english: 'sacrifice', gender: 'm', topics: ['feelings'],
      examples: [
        x('Son ____ a sauvé les autres.', 'sacrifice', 'O sacrifício dela salvou os outros.', 'pc'),
        x('Se lever à cinq heures, quel ____ !', 'sacrifice', 'Levantar às cinco, que sacrifício!'),
        x('Mes parents ont fait des ____.', 'sacrifices', 'Os meus pais fizeram sacrifícios.', 'pc'),
      ],
      explanation: {
        lead: '**-ice** = "-ício": **sacrifice**, **exercice**, **service**.',
        blocks: [
          block('Masculinos em -ice', 'Quase sempre.', [
            ['un serv**ice**, un exerc**ice**', 'um serviço, um exercício'],
          ]),
        ],
      },
    }),
    s('désespéré', 'adjective', {
      definition: "qui n'a plus d'espoir",
      definitionPt: 'que não tem mais esperança',
      translationPt: 'desesperado', english: 'desperate', topics: ['feelings'],
      examples: [
        x('Ils étaient ____.', 'désespérés', 'Eles estavam desesperados.', 'im'),
        x("C'est un cas ____ !", 'désespéré', 'É um caso perdido!'),
        x('Elle a lancé un appel ____.', 'désespéré', 'Ela lançou um apelo desesperado.', 'pc'),
      ],
      explanation: {
        lead: '**Dés-** + **espoir**: sem esperança. Mais grave que em português.',
        blocks: [
          block('Esperança', 'O que falta.', [
            ['garder **espoir**', 'manter a esperança'],
          ]),
        ],
      },
    }),
    s('interdit', 'adjective', {
      definition: "qu'on n'a pas le droit de faire",
      definitionPt: 'que não se tem o direito de fazer',
      translationPt: 'proibido', english: 'forbidden', topics: ['descriptions'],
      antonym: ['permis', 'permitido'],
      examples: [
        x('Parler leur langue était ____.', 'interdit', 'Falar a língua deles era proibido.', 'im'),
        x("C'est une zone ____.", 'interdite', 'É uma zona proibida.'),
        x('Des livres ____ circulaient.', 'interdits', 'Livros proibidos circulavam.', 'im'),
      ],
      explanation: {
        lead: 'Na placa, vem com infinitivo: **interdit de fumer**.',
        blocks: [
          block('Sentido proibido', 'Na rua de mão única.', [
            ['sens **interdit**', 'contramão'],
          ]),
        ],
      },
    }),
    s('noble', 'adjective', {
      definition: "grand et digne ; aussi, d'une famille de seigneurs",
      definitionPt: 'grande e digno; também, de uma família de senhores',
      translationPt: 'nobre', english: 'noble', topics: ['descriptions', 'people'],
      examples: [
        x("C'est un geste ____.", 'noble', 'É um gesto nobre.'),
        x("Il vient d'une famille ____.", 'noble', 'Ele vem de uma família nobre.'),
        x('Des bois ____ poussent ici.', 'nobles', 'Madeiras nobres crescem aqui.'),
      ],
      explanation: {
        lead: 'Uma forma para os dois gêneros. Também é nome: **un noble**.',
        blocks: [
          block('Nobreza obriga', 'A expressão que viajou.', [
            ['**noblesse** oblige', 'nobreza obriga'],
          ]),
        ],
      },
    }),
    s('misérable', 'adjective', {
      definition: 'très pauvre ou très malheureux',
      definitionPt: 'muito pobre ou muito infeliz',
      translationPt: 'miserável', english: 'miserable', topics: ['descriptions', 'money'],
      examples: [
        x('Ils vivaient dans des cases ____.', 'misérables', 'Eles viviam em cabanas miseráveis.', 'im'),
        x('Je me sens ____ avec ce rhume.', 'misérable', 'Eu me sinto miserável com este resfriado.'),
        x('Un salaire ____ !', 'misérable', 'Um salário miserável!'),
      ],
      explanation: {
        lead: 'O romance de Victor Hugo: **Les Misérables**, 1862.',
        blocks: [
          block('O livro', 'Mais de mil páginas.', [
            ['« Les **Misérables** »', '"Os Miseráveis"'],
          ]),
        ],
      },
    }),
    s('victorieux', 'adjective', {
      definition: 'qui a gagné',
      definitionPt: 'que venceu',
      translationPt: 'vitorioso', english: 'victorious', topics: ['descriptions', 'sports'],
      antonym: ['vaincu', 'vencido'],
      examples: [
        x("L'équipe ____ fait le tour du terrain.", 'victorieuse', 'O time vitorioso dá a volta no campo.'),
        x('Il est sorti ____ du combat.', 'victorieux', 'Ele saiu vitorioso do combate.', 'pc'),
        x('Des chants ____ montent du port.', 'victorieux', 'Cantos vitoriosos sobem do porto.'),
      ],
      explanation: {
        lead: 'De **victoire**: **-eux**, **-euse**, como sempre.',
        blocks: [
          block('Vitória', 'O nome.', [
            ['**victoire** !', 'vitória!'],
          ]),
        ],
      },
    }),
    s('injustice', 'noun', {
      definition: "ce qui n'est pas juste",
      definitionPt: 'o que não é justo',
      translationPt: 'injustiça', english: 'injustice', gender: 'f', topics: ['feelings'],
      antonym: ['justice', 'justiça'],
      examples: [
        x("Elle ne supporte pas l'____.", 'injustice', 'Ela não suporta a injustiça.'),
        x('Quelle ____, il a eu la plus grande part !', 'injustice', 'Que injustiça, ele ficou com o pedaço maior!', 'pc'),
        x('Ces ____ ont une histoire.', 'injustices', 'Estas injustiças têm uma história.'),
      ],
      explanation: {
        lead: '**-ice** aqui é feminino: **une injustice**, como **la justice**.',
        blocks: [
          block('Não é justo!', 'Grito universal das crianças.', [
            ["c'est pas **juste** !", 'não é justo!'],
          ]),
        ],
      },
    }),
    s('abolition', 'noun', {
      definition: "fin d'une loi ou d'une pratique",
      definitionPt: 'fim de uma lei ou de uma prática',
      translationPt: 'abolição', english: 'abolition', gender: 'f', topics: ['time', 'people'],
      examples: [
        x("L'____ est fêtée le 1er février.", 'abolition', 'A abolição é celebrada em 1º de fevereiro.'),
        x("Les soldats venaient annoncer l'____.", 'abolition', 'Os soldados vinham anunciar a abolição.', 'im'),
        x("Après l'____, il fallait tout construire.", 'abolition', 'Depois da abolição, era preciso construir tudo.', 'im'),
      ],
      explanation: {
        lead: 'Aqui, 1835. No Brasil, 1888: o último das Américas.',
        blocks: [
          block('Data', 'Feriado na ilha.', [
            ["le jour de l'**abolition**", 'o dia da abolição'],
          ]),
        ],
      },
    }),
    s('obliger', 'verb', {
      definition: 'rendre une action nécessaire, sans choix',
      definitionPt: 'tornar uma ação necessária, sem escolha',
      translationPt: 'obrigar', english: 'to oblige', topics: ['actions'],
      antonym: ['autoriser', 'autorizar'],
      examples: [
        x('On les ____ à changer de nom.', 'obligeait', 'Eram obrigados a mudar de nome.', 'im'),
        x("Rien ne t'____ à venir.", 'oblige', 'Nada obriga você a vir.'),
        x('La pluie nous a ____ à rentrer.', 'obligés', 'A chuva nos obrigou a voltar.', 'pc'),
      ],
      explanation: {
        lead: '**Obliger à** + infinitivo; **être obligé de** + infinitivo.',
        blocks: [
          block('"À" ou "de"', 'Ativo e passivo.', [
            ['je suis **obligé** de partir', 'sou obrigado a ir'],
          ]),
        ],
      },
    }),
    s('forcer', 'verb', {
      definition: 'obliger sans laisser le choix ; aussi, ouvrir en cassant',
      definitionPt: 'obrigar sem deixar escolha; também, abrir quebrando',
      translationPt: 'forçar', english: 'to force', topics: ['actions'],
      examples: [
        x('Ne ____ pas, la clé va casser !', 'force', 'Não force, a chave vai quebrar!', 'i'),
        x("On m'a ____ à chanter.", 'forcé', 'Me forçaram a cantar.', 'pc'),
        x('Personne ne peut te ____.', 'forcer', 'Ninguém pode forçar você.', 'inf'),
      ],
      explanation: {
        lead: 'Com cedilha: **nous forçons**. Exagerar: **forcer sur** alguma coisa.',
        blocks: [
          block('Exagerar na dose', 'No sal ou no rum.', [
            ['**forcer** sur le rhum', 'exagerar no rum'],
          ]),
        ],
      },
    }),
    s('briser', 'verb', {
      definition: 'casser en morceaux, souvent au sens figuré',
      definitionPt: 'quebrar em pedaços, muitas vezes no sentido figurado',
      translationPt: 'quebrar, romper', english: 'to break', topics: ['actions', 'feelings'],
      synonyms: { casser: 'quebrar' }, antonym: ['réparer', 'consertar'],
      examples: [
        x('Ils ont ____ leurs chaînes.', 'brisé', 'Eles quebraram as suas correntes.', 'pc'),
        x('Tu me ____ le cœur !', 'brises', 'Você parte o meu coração!'),
        x('Le vent peut ____ une branche.', 'briser', 'O vento pode quebrar um galho.', 'inf'),
      ],
      explanation: {
        lead: 'Copo se **casse**; coração, silêncio e corrente se **brisent**.',
        blocks: [
          block('Quebrar com poesia', 'Ou sem.', [
            ['**casser** un verre', 'quebrar um copo'],
            ['**briser** le silence', 'quebrar o silêncio'],
          ]),
        ],
      },
    }),
    s('commettre', 'verb', {
      definition: 'faire une mauvaise action',
      definitionPt: 'fazer uma má ação',
      translationPt: 'cometer', english: 'to commit', topics: ['actions'],
      examples: [
        x('Il a ____ une erreur.', 'commis', 'Ele cometeu um erro.', 'pc'),
        x('Ils ____ des crimes au nom de la loi.', 'commettaient', 'Eles cometiam crimes em nome da lei.', 'im'),
        x('Tout le monde peut ____ une faute.', 'commettre', 'Todo mundo pode cometer uma falta.', 'inf'),
      ],
      explanation: {
        lead: "Como **mettre**: **je commets**, **j'ai commis**.",
        blocks: [
          block('Erros', 'O mais comum.', [
            ['**faire** une erreur', 'cometer um erro'],
          ]),
        ],
      },
    }),
    s('trahir', 'verb', {
      definition: "tromper quelqu'un qui a confiance",
      definitionPt: 'enganar quem confia',
      translationPt: 'trair', english: 'to betray', topics: ['actions', 'feelings'],
      examples: [
        x('Un bruit les a ____.', 'trahis', 'Um barulho os traiu.', 'pc'),
        x('Je ne ____ jamais ton secret.', 'trahirai', 'Nunca vou trair o seu segredo.', 'f'),
        x('Ses yeux la ____ : elle rit.', 'trahissent', 'Os olhos dela a traem: ela está rindo.'),
      ],
      explanation: {
        lead: 'Como **finir**: **je trahis**, **nous trahissons**.',
        blocks: [
          block('Traição de casal', 'Outro verbo.', [
            ['**tromper** son mari', 'trair o marido'],
          ]),
        ],
      },
    }),
    s('supplier', 'verb', {
      definition: 'demander avec force, presque à genoux',
      definitionPt: 'pedir com força, quase de joelhos',
      translationPt: 'suplicar, implorar', english: 'to beg', topics: ['actions', 'communication'],
      examples: [
        x("Je t'en ____, attends-moi !", 'supplie', 'Eu imploro, me espere!'),
        x('Elle a ____ le gardien.', 'supplié', 'Ela implorou ao guarda.', 'pc'),
        x('Inutile de me ____ !', 'supplier', 'Não adianta me implorar!', 'inf'),
      ],
      explanation: {
        lead: "Fórmula pronta: **je t'en supplie**, **je vous en supplie**.",
        blocks: [
          block('Por favor, por favor!', 'Do educado ao desesperado.', [
            ["je t'en **prie**, je t'en **supplie**", 'por favor, eu imploro'],
          ]),
        ],
      },
    }),
    s('condamner', 'verb', {
      definition: "punir par la justice ; aussi, dire qu'une chose est mauvaise",
      definitionPt: 'punir pela justiça; também, dizer que uma coisa é ruim',
      translationPt: 'condenar', english: 'to sentence', topics: ['actions'],
      antonym: ['acquitter', 'absolver'],
      examples: [
        x("Le juge l'a ____ à deux ans.", 'condamné', 'O juiz o condenou a dois anos.', 'pc'),
        x("On ____ ces crimes aujourd'hui.", 'condamne', 'Hoje, condenam-se esses crimes.'),
        x("L'histoire va les ____.", 'condamner', 'A história vai condená-los.', 'inf'),
      ],
      explanation: {
        lead: 'O "m" é mudo: "cõ-da-nê". Mesmo caso: **automne**, "ô-tón".',
        blocks: [
          block('O "m" calado', 'Antes do "n".', [
            ["l'auto**mn**e", 'o outono'],
          ]),
        ],
      },
    }),
    s('haine', 'noun', {
      definition: "sentiment très fort contre quelqu'un",
      definitionPt: 'sentimento muito forte contra alguém',
      translationPt: 'ódio', english: 'hatred', gender: 'f', topics: ['feelings'],
      antonym: ['amour', 'amor'],
      examples: [
        x('La ____ fatigue plus que la marche.', 'haine', 'O ódio cansa mais que a caminhada.'),
        x("Il n'y a pas de ____ dans sa voix.", 'haine', 'Não há ódio na voz dela.'),
        x('Ils ont répondu à la ____ par la danse.', 'haine', 'Eles responderam ao ódio com a dança.', 'pc'),
      ],
      explanation: {
        lead: 'O "h" é aspirado: **la haine**, sem apóstrofo. O verbo é **haïr**.',
        blocks: [
          block('O filme', 'Paris, 1995.', [
            ['« La **Haine** »', '"O Ódio"'],
          ]),
        ],
      },
    }),
    s('chagrin', 'noun', {
      definition: 'grande tristesse',
      definitionPt: 'grande tristeza',
      translationPt: 'desgosto, mágoa', english: 'grief', gender: 'm', topics: ['feelings'],
      antonym: ['joie', 'alegria'],
      examples: [
        x('Elle chante son ____.', 'chagrin', 'Ela canta a sua mágoa.'),
        x("J'ai eu un gros ____ d'amour.", 'chagrin', 'Tive uma grande desilusão amorosa.', 'pc'),
        x('Les petits ____ passent avec un gâteau.', 'chagrins', 'As pequenas tristezas passam com um bolo.'),
      ],
      explanation: {
        lead: 'Falso amigo do inglês: *chagrin* lá é constrangimento.',
        blocks: [
          block('Dor de amor', 'Assunto de canção.', [
            ["un **chagrin** d'amour", 'uma desilusão amorosa'],
          ]),
        ],
      },
    }),
    s('fusil', 'noun', {
      definition: 'longue arme à feu',
      definitionPt: 'arma de fogo comprida',
      translationPt: 'fuzil, espingarda', english: 'rifle', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Le soldat a baissé son ____.', 'fusil', 'O soldado baixou o fuzil.', 'pc'),
        x('Un vieux ____ est accroché au mur.', 'fusil', 'Uma espingarda velha está pendurada na parede.'),
        x('Contre les ____, ils avaient la montagne.', 'fusils', 'Contra os fuzis, eles tinham a montanha.', 'im'),
      ],
      explanation: {
        lead: 'O "l" é mudo: "fü-zi". Como **gentil** e **outil**.',
        blocks: [
          block('O "l" que não se ouve', 'Turma pequena.', [
            ['un out**il**, gent**il**', 'uma ferramenta, gentil'],
          ]),
        ],
      },
    }),
    s('période', 'noun', {
      definition: 'morceau de temps',
      definitionPt: 'pedaço de tempo',
      translationPt: 'período, época', english: 'period', gender: 'f', topics: ['time'],
      examples: [
        x("C'est une ____ sombre de l'histoire.", 'période', 'É um período sombrio da história.'),
        x("J'ai traversé une ____ difficile.", 'période', 'Passei por uma época difícil.', 'pc'),
        x('Entre deux ____ de pluie, on marche.', 'périodes', 'Entre dois períodos de chuva, a gente anda.'),
      ],
      explanation: {
        lead: 'Feminino: **une période**, um período.',
        blocks: [
          block('Troca de gênero', 'Mais uma.', [
            ['**une** période, **une** méthode', 'um período, um método'],
          ]),
        ],
      },
    }),
    s('survivant', 'noun', {
      definition: 'personne restée en vie après un drame',
      definitionPt: 'pessoa que ficou viva depois de uma tragédia',
      translationPt: 'sobrevivente', english: 'survivor', gender: 'm', topics: ['people'],
      antonym: ['victime', 'vítima'],
      examples: [
        x("Une ____ a raconté l'histoire.", 'survivante', 'Uma sobrevivente contou a história.', 'pc'),
        x('Il y a eu peu de ____.', 'survivants', 'Houve poucos sobreviventes.', 'pc'),
        x("Le ____ n'a plus jamais parlé.", 'survivant', 'O sobrevivente nunca mais falou.', 'pc'),
      ],
      explanation: {
        lead: 'De **survivre**. Feminino **survivante**.',
        blocks: [
          block('Do verbo ao nome', 'O "-ant".', [
            ['**vivre**, **vivant**', 'viver, vivo'],
          ]),
        ],
      },
    }),
    s('malheureux', 'adjective', {
      definition: "très triste ; aussi, qui n'a pas de chance",
      definitionPt: 'muito triste; também, que não tem sorte',
      translationPt: 'infeliz', english: 'unhappy', topics: ['feelings'],
      antonym: ['heureux', 'feliz'],
      examples: [
        x('Il est ____ sans elle.', 'malheureux', 'Ele é infeliz sem ela.'),
        x("C'est une ____ erreur.", 'malheureuse', 'É um erro infeliz.'),
        x('Ne sois pas ____, on reviendra !', 'malheureux', 'Não fique triste, a gente vai voltar!', 'i'),
      ],
      explanation: {
        lead: '**Mal** + **heureux**. O advérbio: **malheureusement**.',
        blocks: [
          block('Provérbio de azarado', 'No jogo e no amor.', [
            ['**malheureux** au jeu, heureux en amour', 'azar no jogo, sorte no amor'],
          ]),
        ],
      },
    }),
    s('évasion', 'noun', {
      definition: "fait de s'échapper d'une prison ; aussi, changement d'air",
      definitionPt: 'fato de escapar de uma prisão; também, mudança de ares',
      translationPt: 'fuga, evasão', english: 'escape', gender: 'f', topics: ['actions', 'transport'],
      examples: [
        x("L'____ a eu lieu une nuit sans lune.", 'évasion', 'A fuga aconteceu numa noite sem lua.', 'pc'),
        x('La lecture est une ____.', 'évasion', 'A leitura é uma evasão.'),
        x('Ses ____ sont célèbres.', 'évasions', 'As fugas dele são famosas.'),
      ],
      explanation: {
        lead: "O verbo é **s'évader**: da cadeia ou do escritório.",
        blocks: [
          block('Mudar de ares', 'Slogan de agência de viagem.', [
            ["un week-end d'**évasion**", 'um fim de semana para fugir de tudo'],
          ]),
        ],
      },
    }),
    s('céder', 'verb', {
      definition: 'accepter après avoir résisté ; aussi, se casser sous le poids',
      definitionPt: 'aceitar depois de resistir; também, quebrar com o peso',
      translationPt: 'ceder', english: 'to yield', topics: ['actions'],
      antonym: ['résister', 'resistir'],
      examples: [
        x("Elle n'a pas ____.", 'cédé', 'Ela não cedeu.', 'pc'),
        x('La branche ____ sous son poids.', 'cède', 'O galho cede com o peso dele.'),
        x('Il faut parfois ____.', 'céder', 'Às vezes é preciso ceder.', 'inf'),
      ],
      explanation: {
        lead: 'No trânsito: **cédez le passage**, "dê a preferência".',
        blocks: [
          block('A placa', 'Triângulo de ponta-cabeça.', [
            ['**cédez** le passage', 'dê a preferência'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Plutôt mourir que...', {
      definition: 'pour refuser une chose de toutes ses forces',
      definitionPt: 'O capitão propõe descer pela trilha fácil.',
      translationPt: 'prefiro morrer a...', english: "I'd rather die than...", topics: ['feelings'],
      example: { text: '____ mourir que renoncer maintenant !', answer: 'Plutôt', wrong: ['Plus tôt', 'Presque', 'Plusieurs'], pt: 'Prefiro morrer a desistir agora!' },
      explanation: {
        lead: 'Séria aqui, exagerada no resto: **plutôt mourir que manger ça !**',
        blocks: [
          block('De preferência', 'A palavra sozinha.', [
            ['**plutôt** du thé', 'chá, de preferência'],
          ]),
        ],
      },
    }),
    p("N'oublie jamais", {
      definition: 'pour demander de garder une chose en mémoire',
      definitionPt: 'Ela aponta para o alto da montanha.',
      translationPt: 'nunca se esqueça', english: 'Never forget', topics: ['time', 'feelings'],
      example: { text: "N'____ jamais d'où tu viens.", answer: 'oublie', wrong: ['oublier', 'oubliées', 'habille'], pt: 'Nunca se esqueça de onde você vem.' },
      explanation: {
        lead: '**Jamais** toma o lugar do **pas**: **ne... jamais**.',
        blocks: [
          block('Nunca mais', 'Duas palavras.', [
            ['plus **jamais** ça !', 'isso, nunca mais!'],
          ]),
        ],
      },
    }),
    p('Prendre ses jambes à son cou', {
      definition: 'partir en courant très vite',
      definitionPt: 'Um porco selvagem sai da mata.',
      translationPt: 'dar no pé, sair correndo', english: "to take to one's heels", topics: ['actions'],
      example: { text: "J'ai vu le singe et j'ai pris mes ____ à mon cou.", answer: 'jambes', wrong: ['jambe', 'jambon', 'chambres'], pt: 'Vi o macaco e saí correndo.' },
      explanation: {
        lead: '"Pegar as pernas no pescoço": imagine a cena.',
        blocks: [
          block('Cair fora', 'Falado.', [
            ['**filer** en douce', 'sair de fininho'],
          ]),
        ],
      },
    }),
    p("Se jeter à l'eau", {
      definition: 'oser faire une chose qui fait peur',
      definitionPt: 'Primeira vez que você fala francês diante de todos.',
      translationPt: 'criar coragem, se arriscar', english: 'to take the plunge', topics: ['feelings', 'actions'],
      example: { text: "Allez, je me jette à l'____ : je chante !", answer: 'eau', wrong: ['haut', 'os', 'au'], pt: 'Vamos, vou criar coragem: eu canto!' },
      explanation: {
        lead: 'Serve para pedir em casamento, cantar e falar francês.',
        blocks: [
          block('Coragem!', 'O empurrão.', [
            ['**lance**-toi !', 'vai, se joga!'],
          ]),
        ],
      },
    }),
    p("C'est dur à avaler", {
      definition: 'quand une vérité est difficile à accepter',
      definitionPt: 'A guia conta como a história terminou.',
      translationPt: 'é difícil de engolir', english: "It's hard to swallow", topics: ['feelings'],
      example: { text: "Une telle injustice, c'est dur à ____.", answer: 'avaler', wrong: ['avale', 'aveugle', 'appeler'], pt: 'Uma injustiça dessas é difícil de engolir.' },
      explanation: {
        lead: 'Igual ao português, da garganta à alma.',
        blocks: [
          block('Engolir em seco', 'Sapo francês.', [
            ['**avaler** des couleuvres', 'engolir sapo'],
          ]),
        ],
      },
    }),
    p('Mettre le doigt dessus', {
      definition: 'trouver exactement le problème ou le mot',
      definitionPt: 'Você não lembra o nome da flor, está na ponta da língua...',
      translationPt: 'acertar em cheio, identificar', english: "to put one's finger on it", topics: ['communication'],
      example: { text: "C'est la peur ! Tu as mis le ____ dessus.", answer: 'doigt', wrong: ['droit', 'doigts', 'toit'], pt: 'É o medo! Você acertou em cheio.' },
      explanation: {
        lead: 'Diga "duá": o "g" e o "t" são mudos.',
        blocks: [
          block('Na ponta da língua', 'Quando a palavra foge.', [
            ["je l'ai sur le bout de la **langue**", 'está na ponta da língua'],
          ]),
        ],
      },
    }),
    p('Haut les cœurs !', {
      definition: 'pour donner du courage à un groupe',
      definitionPt: 'Metade da subida, e as pernas pedem para parar.',
      translationPt: 'coragem, pessoal!', english: 'Take heart!', topics: ['feelings'],
      example: { text: 'Encore cent mètres, haut les ____ !', answer: 'cœurs', wrong: ['cœur', 'chœurs', 'corps'], pt: 'Mais cem metros, coragem, pessoal!' },
      explanation: {
        lead: '"Corações ao alto!", como na missa.',
        blocks: [
          block('Coragem', 'Uma palavra basta.', [
            ['**courage** !', 'força!'],
          ]),
        ],
      },
    }),
    p('Se faire la belle', {
      definition: "s'échapper, en français parlé",
      definitionPt: 'O papagaio achou a gaiola aberta.',
      translationPt: 'fugir, dar o fora', english: 'to break out', topics: ['actions'],
      example: { text: "Le perroquet s'est fait la ____ cette nuit !", answer: 'belle', wrong: ['beau', 'balle', 'belles'], pt: 'O papagaio fugiu esta noite!' },
      explanation: {
        lead: 'Gíria de cadeia: "fazer-se a bela" é a fuga.',
        blocks: [
          block('Escapulir', 'Da reunião.', [
            ["s'**éclipser**", 'sair de fininho'],
          ]),
        ],
      },
    }),
    p('Tourner la page', {
      definition: 'laisser le passé et continuer',
      definitionPt: 'Ela guarda as fotos e abre a janela.',
      translationPt: 'virar a página', english: 'to turn the page', topics: ['feelings', 'time'],
      example: { text: "On n'oublie pas, mais il faut ____ la page.", answer: 'tourner', wrong: ['tourne', 'trouver', 'tournée'], pt: 'A gente não esquece, mas é preciso virar a página.' },
      explanation: {
        lead: 'Livro e vida, como em português.',
        blocks: [
          block('Novo capítulo', 'A continuação.', [
            ['un nouveau **chapitre**', 'um novo capítulo'],
          ]),
        ],
      },
    }),
    p("C'est plus facile à dire qu'à faire", {
      definition: 'quand un conseil est difficile à suivre',
      definitionPt: '"É só subir", disse a capitã.',
      translationPt: 'falar é fácil', english: 'Easier said than done', topics: ['communication'],
      example: { text: "Ne pas regarder en bas ? C'est plus facile à ____ qu'à faire !", answer: 'dire', wrong: ['dis', 'dite', 'lire'], pt: 'Não olhar para baixo? Falar é fácil!' },
      explanation: {
        lead: '**Facile à** + infinitivo: "fácil de".',
        blocks: [
          block('Fácil de', 'A preposição muda.', [
            ['**facile** à comprendre', 'fácil de entender'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('le-morne-sentier', 'Le sentier du matin', {
      cefr: 'B1',
      summaryPt: 'Na subida: a corda, o paredão e o café lá de cima',
      topics: ['sports', 'nature'],
      dialogue: {
        scene: "Un guide t'attend au pied de la montagne avec une corde.",
        scenePt: 'Um guia espera você ao pé da montanha com uma corda.',
        partner: { name: 'Yan, guide', icon: '🧗🏾' },
        turns: [
          { speaker: 'them', text: 'Tu as de bonnes chaussures ?', pt: 'Você está com bons sapatos?' },
          { speaker: 'you', text: "Oui. On ____ la montagne à l'aube.", answer: 'escalade', wrong: ['escaladez', 'escaladions', 'escaladent'], pt: 'Estou. A gente escala a montanha ao amanhecer.' },
          { speaker: 'them', text: "À l'aube, oui, avant la chaleur. Voilà la corde.", pt: 'Ao amanhecer, sim, antes do calor. Aqui está a corda.' },
          { speaker: 'you', text: 'La ____ tombe droit dans la mer. On passe par où ?', answer: 'paroi', wrong: ['parois', 'patron', 'parole'], pt: 'O paredão cai direto no mar. Por onde a gente passa?' },
          { speaker: 'them', text: 'Par là, entre les deux rochers. Ne regarde pas en bas.', pt: 'Por ali, entre as duas rochas. Não olhe para baixo.' },
          { speaker: 'you', text: "Ne pas regarder en bas ? C'est plus facile à ____ qu'à faire !", answer: 'dire', wrong: ['dis', 'dite', 'lire'], pt: 'Não olhar para baixo? Falar é fácil!' },
          { speaker: 'them', text: 'Pose ton pied ici. Voilà ! Tu vois, tu y arrives.', pt: 'Ponha o pé aqui. Pronto! Viu, você consegue.' },
          { speaker: 'you', text: 'Attends ! Mes jambes tremblent.', pt: 'Espere! As minhas pernas estão tremendo.', wrong: ['Attends ! Mon jambes tremblent.', 'Attends ! Mes jambes tremble.', 'Attends ! Mes jambons tremblent.'] },
          { speaker: 'them', text: 'Respire. La montagne ne part pas.', pt: 'Respire. A montanha não vai embora.' },
          { speaker: 'you', text: 'Voilà, ça va mieux. Je continue !', pt: 'Pronto, estou melhor. Vou continuar!', wrong: ['Voilà, ça va meilleur. Je continue !', 'Voilà, ça va mieux. Je continuer !', 'Voilà, ça vont mieux. Je continue !'] },
          { speaker: 'them', text: 'On y est ! Regarde ce bleu.', pt: 'Chegamos! Olhe este azul.' },
          { speaker: 'you', text: 'Oh... Je comprends pourquoi ils sont montés ici.', pt: 'Ah... Entendo por que eles subiram até aqui.', wrong: ['Oh... Je comprendre pourquoi ils sont montés ici.', 'Oh... Je comprends parce que ils sont montés ici.', 'Oh... Je comprends pourquoi ils ont montés ici.'] },
          { speaker: 'them', text: "Du café ? J'ai une bouteille chaude dans mon sac.", pt: 'Café? Tenho uma garrafa quente na mochila.' },
        ],
      },
    }),
    frenchDialogue('le-morne-sega', 'Le séga sur la plage', {
      cefr: 'B1',
      summaryPt: 'Na praia: o tambor, a dança proibida e a saia que gira',
      topics: ['music', 'time'],
      dialogue: {
        scene: 'Des musiciens chauffent leurs tambours près du feu.',
        scenePt: 'Músicos esquentam os tambores perto do fogo.',
        partner: { name: 'Clency, musicien', icon: '🏖️' },
        turns: [
          { speaker: 'them', text: 'Approche, le tambour a besoin de chaleur, comme toi !', pt: 'Chegue mais perto, o tambor precisa de calor, como você!' },
          { speaker: 'you', text: "C'est quoi, cette musique ?", pt: 'Que música é esta?', wrong: ["C'est quoi, ce musique ?", "C'est qui, cette musique ?", 'Ce quoi, cette musique ?'] },
          { speaker: 'them', text: 'Le séga. Nos ancêtres le dansaient en secret.', pt: 'O sega. Os nossos antepassados o dançavam em segredo.' },
          { speaker: 'you', text: 'En secret ? Pourquoi ?', pt: 'Em segredo? Por quê?', wrong: ['En secret ? Parce que ?', 'En secrète ? Pourquoi ?', 'Dans secret ? Pourquoi ?'] },
          { speaker: 'them', text: "C'était interdit. Alors, ils dansaient sans lever les pieds, sans bruit.", pt: 'Era proibido. Então, dançavam sem levantar os pés, sem barulho.' },
          { speaker: 'you', text: "Le ____ de liberté était plus fort. C'est incroyable.", answer: 'désir', wrong: ['désirs', 'dessin', 'désert'], pt: 'O desejo de liberdade era mais forte. É incrível.' },
          { speaker: 'them', text: 'La chanson est triste, et tout le monde sourit.', pt: 'A canção é triste, e todo mundo sorri.' },
          { speaker: 'you', text: 'Elle chante son ____. Elle a une voix magnifique.', answer: 'chagrin', wrong: ['chagrins', 'champion', 'chemin'], pt: 'Ela canta a sua mágoa. Ela tem uma voz magnífica.' },
          { speaker: 'them', text: "C'est ma mère ! Allez, danse, glisse les pieds.", pt: 'É a minha mãe! Vamos, dance, deslize os pés.' },
          { speaker: 'you', text: 'Comme ça ? Le sable est chaud !', pt: 'Assim? A areia está quente!', wrong: ['Comme ça ? La sable est chaude !', 'Comme ça ? Le sable est chaude !', 'Comment ça ? Le sable a chaud !'] },
          { speaker: 'them', text: "Parfait ! Voilà deux cents ans d'histoire dans tes pieds.", pt: 'Perfeito! Aí estão duzentos anos de história nos seus pés.' },
          { speaker: 'you', text: 'La musique est leur plus bel ____. Merci de le partager.', answer: 'héritage', wrong: ['héritages', 'herbe', 'hésitation'], pt: 'A música é a herança mais bonita deles. Obrigado por compartilhá-la.' },
          { speaker: 'them', text: 'Il est plus beau quand on danse à deux cents !', pt: 'Ela é mais bonita quando a gente dança em duzentos!' },
        ],
      },
    }),
    frenchDialogue('le-morne-fuite', "Une fuite sous l'évier", {
      cefr: 'B1',
      summaryPt: 'Na pousada: a água, o balde e as duas fugas',
      topics: ['home', 'communication'],
      dialogue: {
        scene: "Il y a de l'eau partout dans ta cuisine, et la propriétaire arrive.",
        scenePt: 'Tem água por toda parte na sua cozinha, e a dona chega.',
        partner: { name: 'Madame Ramgoolam, hôtesse', icon: '🪣' },
        turns: [
          { speaker: 'them', text: "Bonjour ! Vous m'avez appelée ?", pt: 'Bom dia! O senhor me chamou?' },
          { speaker: 'you', text: "Oui, c'est urgent ! Il y a une ____ sous l'évier.", answer: 'fuite', wrong: ['fuites', 'fusée', 'fumée'], pt: 'Chamei, é urgente! Tem um vazamento embaixo da pia.' },
          { speaker: 'them', text: 'Encore ? Cet évier me déteste. Prenez ce seau.', pt: 'De novo? Esta pia me odeia. Pegue este balde.' },
          { speaker: 'you', text: 'Je le mets où ?', pt: 'Onde eu o ponho?', wrong: ['Je la mets où ?', 'Je mets-le où ?', 'Je le mets ou ?'] },
          { speaker: 'them', text: "Dessous. Moi, je ferme l'eau... Oh ! Un crabe !", pt: 'Embaixo. Eu fecho a água... Ah! Um caranguejo!' },
          { speaker: 'you', text: "Un crabe ? C'est lui, le coupable !", pt: 'Um caranguejo? O culpado é ele!', wrong: ["Une crabe ? C'est lui, le coupable !", "Un crabe ? C'est lui, la coupable !", "Un crêpe ? C'est lui, le coupable !"] },
          { speaker: 'them', text: 'Il habite ici depuis longtemps. Je le mets dehors, il revient.', pt: 'Ele mora aqui há muito tempo. Eu o ponho para fora, ele volta.' },
          { speaker: 'you', text: 'Il est chez lui, alors !', pt: 'Então ele está em casa!', wrong: ['Il est chez il, alors !', 'Il est à la chez lui, alors !', 'Il a chez lui, alors !'] },
          { speaker: 'them', text: "Voilà, c'est réparé. Un peu de tissu, et ça tient.", pt: 'Pronto, está consertado. Um pouco de pano, e aguenta.' },
          { speaker: 'you', text: 'Vous êtes une championne ! Je vous fais un thé ?', pt: 'A senhora é uma campeã! Faço um chá para a senhora?', wrong: ['Vous êtes un championne ! Je vous fais un thé ?', 'Vous êtes une championne ! Je vous faire un thé ?', 'Vous êtes une champignon ! Je vous fais un thé ?'] },
          { speaker: 'them', text: 'Avec plaisir. Et une feuille de salade pour le crabe !', pt: 'Com prazer. E uma folha de alface para o caranguejo!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "La capitaine Solitude te guide jusqu'au sommet et te raconte l'histoire de la montagne.",
      scenePt: 'A capitã Solitude guia você até o topo e conta a história da montanha.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Ici, on ne monte pas pour la photo. On monte pour eux.', pt: 'Aqui, ninguém sobe pela foto. A gente sobe por eles.' },
        { speaker: 'you', text: "Les ____ vivaient là-haut. C'est ça ?", answer: 'fugitifs', wrong: ['fugitif', 'fuites', 'fusils'], pt: 'Os fugitivos viviam lá em cima. É isso?' },
        { speaker: 'them', text: 'Oui. Des hommes, des femmes, des enfants, dans ces grottes.', pt: 'É. Homens, mulheres, crianças, nestas grutas.' },
        { speaker: 'you', text: 'Et personne ne les trouvait ?', pt: 'E ninguém os encontrava?', wrong: ['Et personne ne leur trouvait ?', 'Et personne les ne trouvait ?', 'Et aucun personne ne les trouvait ?'] },
        { speaker: 'them', text: 'Il y avait un seul passage, plus étroit que tes épaules.', pt: 'Havia uma só passagem, mais estreita que os seus ombros.' },
        { speaker: 'you', text: 'Leur ____ était parfaite. Et la nuit, ils descendaient ?', answer: 'cachette', wrong: ['cachettes', 'carotte', 'camionnette'], pt: 'O esconderijo deles era perfeito. E à noite, eles desciam?' },
        { speaker: 'them', text: "Pour l'eau, les fruits, et parfois un frère à libérer.", pt: 'Pela água, pelas frutas e, às vezes, por um irmão a libertar.' },
        { speaker: 'you', text: 'Les ____ étaient punies de mort. Quel courage !', answer: 'révoltes', wrong: ['révolte', 'récoltes', 'révolutions'], pt: 'As revoltas eram punidas com a morte. Que coragem!' },
        { speaker: 'them', text: 'Un jour, des soldats sont montés avec une bonne nouvelle.', pt: 'Um dia, soldados subiram com uma boa notícia.' },
        { speaker: 'you', text: "Les soldats venaient annoncer l'____. Alors, ils étaient libres !", answer: 'abolition', wrong: ['abolitions', 'addition', 'exposition'], pt: 'Os soldados vinham anunciar a abolição. Então, eles estavam livres!' },
        { speaker: 'them', text: 'Oui. Mais ils ont vu les fusils, et pas la nouvelle.', pt: 'Estavam. Mas viram os fuzis, e não a notícia.' },
        { speaker: 'you', text: 'Oh non... Ils ont sauté ?', pt: 'Ah, não... Eles pularam?', wrong: ['Oh non... Ils ont sauter ?', 'Oh non... Ils sont sauté ?', 'Oh non... Elles a sauté ?'] },
        { speaker: 'them', text: "C'est ce qu'on raconte. Plutôt la mer que les chaînes.", pt: 'É o que se conta. Antes o mar que as correntes.' },
        { speaker: 'you', text: "Il faut se ____ d'eux. Je raconterai leur histoire.", answer: 'souvenir', wrong: ['souvient', 'souvenu', 'souviens'], pt: 'É preciso se lembrar deles. Vou contar a história deles.' },
        { speaker: 'them', text: 'Merci. Mets ta main sur la pierre. Elle est chaude, tu sens ?', pt: 'Obrigada. Ponha a mão na pedra. Está quente, sente?' },
        { speaker: 'you', text: 'Oui. On dirait un cœur.', pt: 'Sinto. Parece um coração.', wrong: ['Oui. On dirait une cœur.', 'Oui. On dire un cœur.', 'Oui. On dirait un chœur.'] },
        { speaker: 'them', text: "C'est le leur. Redescendons doucement.", pt: 'É o deles. Vamos descer devagar.' },
      ],
    },
    {
      scene: 'La capitaine Solitude te demande ce que veut dire « être libre ».',
      scenePt: 'A capitã Solitude pergunta o que quer dizer "ser livre".',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Assieds-toi. Question difficile : c'est quoi, la liberté ?", pt: 'Sente-se. Pergunta difícil: o que é a liberdade?' },
        { speaker: 'you', text: 'Choisir sa route, je crois. Même une mauvaise route.', pt: 'Escolher a sua estrada, acho. Mesmo uma estrada ruim.', wrong: ['Choisir sa route, je crois. Même un mauvais route.', 'Choisis sa route, je crois. Même une mauvaise route.', 'Choisir son route, je crois. Même une mauvaise route.'] },
        { speaker: 'them', text: 'Pas mal. Ma grand-mère disait : « garder son nom ».', pt: 'Nada mal. A minha avó dizia: "guardar o seu nome".' },
        { speaker: 'you', text: "On les ____ à changer de nom. C'est terrible.", answer: 'obligeait', wrong: ['obligions', 'obligent', 'obligé'], pt: 'Eram obrigados a mudar de nome. É terrível.' },
        { speaker: 'them', text: 'Alors ils se le disaient tout bas, la nuit, pour ne pas le perdre.', pt: 'Então eles o diziam baixinho, à noite, para não perdê-lo.' },
        { speaker: 'you', text: 'Leurs ____ vivent encore ici. Avec leurs vrais noms ?', answer: 'descendants', wrong: ['descendant', 'descentes', 'desserts'], pt: 'Os descendentes deles ainda vivem aqui. Com os nomes verdadeiros?' },
        { speaker: 'them', text: "Certains, oui. D'autres en ont choisi un. Moi, c'est Solitude.", pt: 'Alguns, sim. Outros escolheram um. O meu é Solitude.' },
        { speaker: 'you', text: "C'est un geste ____. Pourquoi ce nom ?", answer: 'noble', wrong: ['nobles', 'nomade', 'nombreux'], pt: 'É um gesto nobre. Por que esse nome?' },
        { speaker: 'them', text: "Celui d'une femme de Guadeloupe. Elle s'est battue, enceinte.", pt: 'O de uma mulher de Guadalupe. Ela lutou, grávida.' },
        { speaker: 'you', text: "Elle n'a jamais ____. Quelle force !", answer: 'renoncé', wrong: ['renoncez', 'renoncions', 'renoncent'], pt: 'Ela nunca desistiu. Que força!' },
        { speaker: 'them', text: "Aucune des deux. Et toi, à quoi tu n'as pas renoncé ?", pt: 'Nenhuma das duas. E você, do que não desistiu?' },
        { speaker: 'you', text: 'À ce voyage. Et au français, même le subjonctif !', pt: 'Desta viagem. E do francês, até do subjuntivo!', wrong: ['À cette voyage. Et au français, même le subjonctif !', 'De ce voyage. Et au français, même la subjonctif !', 'À ce voyage. Et à le français, même le subjonctif !'] },
        { speaker: 'them', text: 'Ha ! Alors, tu es plus courageux que moi.', pt: 'Ha! Então você é mais corajoso que eu.' },
        { speaker: 'you', text: 'Non, vous êtes montée ici mille fois !', pt: 'Não, a senhora subiu aqui mil vezes!', wrong: ['Non, vous êtes monter ici mille fois !', 'Non, vous avez montée ici mille fois !', 'Non, vous êtes montée ici mil fois !'] },
        { speaker: 'them', text: "Presque, c'est déjà beaucoup. Regarde, la mer change de couleur.", pt: 'Quase já é muito. Olhe, o mar está mudando de cor.' },
        { speaker: 'you', text: 'Leur ____ était simple : être libres. On a de la chance.', answer: 'rêve', wrong: ['rêves', 'réveil', 'reste'], pt: 'O sonho deles era simples: ser livres. A gente tem sorte.' },
        { speaker: 'them', text: 'On a surtout un devoir : ne pas dormir sur cette chance.', pt: 'A gente tem sobretudo um dever: não dormir em cima dessa sorte.' },
      ],
    },
    {
      scene: "Un vieux tambour a été volé au musée, et la capitaine Solitude mène l'enquête.",
      scenePt: 'Um tambor antigo foi roubado do museu, e a capitã Solitude investiga.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Le tambour de 1835 ! Envolé cette nuit !', pt: 'O tambor de 1835! Sumiu esta noite!' },
        { speaker: 'you', text: 'Volé ? Mais par qui ?', pt: 'Roubado? Mas por quem?', wrong: ['Volée ? Mais par quoi ?', 'Voler ? Mais par qui ?', 'Volé ? Mais pour que ?'] },
        { speaker: 'them', text: 'Il y a des traces de pieds nus près de la porte.', pt: 'Há pegadas de pés descalços perto da porta.' },
        { speaker: 'you', text: 'La montagne est pleine de ____. On commence où ?', answer: 'cachettes', wrong: ['cachette', 'carottes', 'camionnettes'], pt: 'A montanha é cheia de esconderijos. Por onde a gente começa?' },
        { speaker: 'them', text: "Par l'oreille. Tais-toi et écoute.", pt: 'Pelo ouvido. Fique quieto e escute.' },
        { speaker: 'you', text: "J'entends... un tambour ! Sur la plage !", pt: 'Estou ouvindo... um tambor! Na praia!', wrong: ["J'attends... un tambour ! Sur la plage !", "J'entends... une tambour ! Sur la plage !", "J'entends... un tambour ! Sous le plage !"] },
        { speaker: 'them', text: 'Cours ! Il ne faut pas le perdre !', pt: 'Corra! Não podemos perdê-lo!' },
        { speaker: 'you', text: "J'arrive ! Ils sont à la ____ d'un voleur.", answer: 'poursuite', wrong: ['poursuites', 'pourboire', 'porte'], pt: 'Já vou! Eles estão atrás de um ladrão.' },
        { speaker: 'them', text: "C'est... mon neveu Ludo ! Dix ans et déjà voleur !", pt: 'É... o meu sobrinho Ludo! Dez anos e já ladrão!' },
        { speaker: 'you', text: 'Attendez ! Regardez-le jouer.', pt: 'Espere! Olhe ele tocar.', wrong: ['Attendez ! Regardez-lui jouer.', 'Attendez ! Regardez-le joue.', 'Attendre ! Regardez-le jouer.'] },
        { speaker: 'them', text: "Il joue le rythme de ma grand-mère. Qui te l'a appris ?", pt: 'Ele está tocando o ritmo da minha avó. Quem ensinou a você?' },
        { speaker: 'you', text: 'Il dit que le tambour voulait sortir.', pt: 'Ele disse que o tambor queria sair.', wrong: ['Il dit que la tambour voulait sortir.', 'Il dit que le tambour voulait sorti.', 'Il dire que le tambour voulait sortir.'] },
        { speaker: 'them', text: "Voilà la réponse d'un marron !", pt: 'Eis a resposta de um quilombola!' },
        { speaker: 'you', text: 'Et vous allez le punir ?', pt: 'E a senhora vai castigá-lo?', wrong: ['Et vous allez lui punir ?', 'Et vous aller le punir ?', 'Et vous allez punir-le ?'] },
        { speaker: 'them', text: 'Condamné à jouer tous les dimanches, devant le musée.', pt: 'Condenado a tocar todo domingo, na frente do museu.' },
        { speaker: 'you', text: "C'est une belle punition ! Je peux danser ?", pt: 'É um belo castigo! Posso dançar?', wrong: ["C'est un belle punition ! Je peux danser ?", "C'est une belle punition ! Je peut danser ?", "C'est une beau punition ! Je peux danser ?"] },
        { speaker: 'them', text: 'Tu dois ! La montagne nous regarde.', pt: 'Você deve! A montanha está olhando para nós.' },
      ],
    },
  ],
}
