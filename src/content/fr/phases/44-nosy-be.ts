import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 44: Nosy Be. Lemurs, vanilla, snorkelling and doing absolutely nothing in a hammock.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:20'].boss

export const phase44: Phase = {
  id: 'fr:b1:20',
  number: 44,
  cefr: 'B1',
  city: 'Nosy Be',
  region: 'Madagascar',
  arrival: 'Uma balsa pequena, um cheiro de baunilha, e a praia. O micro-ônibus estaciona na sombra, e alguém de olhos laranja já está sentado no teto.',
  senses: [
    s('bondir', 'verb', {
      definition: 'sauter avec force',
      definitionPt: 'pular com força',
      translationPt: 'saltar, dar um pulo', english: 'to leap', topics: ['actions'],
      examples: [
        x("Zafy ____ d'arbre en arbre.", 'bondit', 'O Zafy salta de árvore em árvore.'),
        x("J'ai ____ de joie !", 'bondi', 'Dei um pulo de alegria!', 'pc'),
        x('Le chat va ____ sur la souris.', 'bondir', 'O gato vai saltar sobre o rato.', 'inf'),
      ],
      explanation: {
        lead: 'Mais forte que **sauter**. O nome é **un bond**. Nada a ver com James Bond.',
        blocks: [
          block('Dar bolo', 'Lembra do coelho?', [
            ['faire faux **bond**', 'deixar na mão, furar'],
          ]),
        ],
      },
    }),
    s('gratter', 'verb', {
      definition: 'passer les ongles sur la peau',
      definitionPt: 'passar as unhas na pele',
      translationPt: 'coçar, arranhar', english: 'to scratch', topics: ['actions', 'home'],
      examples: [
        x('Le sel me ____.', 'gratte', 'O sal está me coçando.'),
        x("Il s'est ____ la tête.", 'gratté', 'Ele coçou a cabeça.', 'pc'),
        x("Ne te ____ pas, c'est pire !", 'gratte', 'Não se coce, é pior!', 'i'),
      ],
      explanation: {
        lead: 'Coçar-se: **se gratter**. O que coça: **ça gratte**. Lembra do **gratte-ciel**?',
        blocks: [
          block('Guitarra', 'Gíria de músico.', [
            ['une **gratte**', 'um violão'],
          ]),
        ],
      },
    }),
    s('dorer', 'verb', {
      definition: "rendre de la couleur de l'or",
      definitionPt: 'deixar da cor do ouro',
      translationPt: 'dourar', english: 'to brown', topics: ['actions', 'food'],
      examples: [
        x('Le poisson ____ sur le feu.', 'dore', 'O peixe doura no fogo.'),
        x('Le soleil a ____ sa peau.', 'doré', 'O sol dourou a pele dela.', 'pc'),
        x('Laisse ____ les oignons.', 'dorer', 'Deixe as cebolas dourarem.', 'inf'),
      ],
      explanation: {
        lead: 'Na praia ou na frigideira. A cor é **doré**.',
        blocks: [
          block('Na receita', 'Fogo baixo.', [
            ['faire **dorer** les oignons', 'dourar as cebolas'],
          ]),
        ],
      },
    }),
    s('bronzer', 'verb', {
      definition: 'prendre une peau plus foncée au soleil',
      definitionPt: 'ficar com a pele mais escura no sol',
      translationPt: 'bronzear-se', english: 'to tan', topics: ['actions', 'home'],
      examples: [
        x('Je ne ____ pas, je rougis.', 'bronze', 'Eu não me bronzeio, fico vermelho.'),
        x('Tu as bien ____ !', 'bronzé', 'Você se bronzeou bem!', 'pc'),
        x('Elle va ____ sur le toit.', 'bronzer', 'Ela vai se bronzear no terraço.', 'inf'),
      ],
      explanation: {
        lead: 'Sem "se": **je bronze**, "eu me bronzeio".',
        blocks: [
          block('Um filme', 'O clube de férias dos anos 70.', [
            ['« Les **Bronzés** »', '"Os Bronzeados"'],
          ]),
        ],
      },
    }),
    s('masser', 'verb', {
      definition: "presser le corps de quelqu'un avec les mains pour le détendre",
      definitionPt: 'apertar o corpo de alguém com as mãos para relaxar',
      translationPt: 'massagear, fazer massagem', english: 'to massage', topics: ['actions', 'home'],
      examples: [
        x('Elle ____ les pieds des touristes.', 'masse', 'Ela massageia os pés dos turistas.'),
        x("Il m'a ____ le dos.", 'massé', 'Ele me fez massagem nas costas.', 'pc'),
        x('Tu sais ____ ?', 'masser', 'Você sabe fazer massagem?', 'inf'),
      ],
      explanation: {
        lead: 'O nome é **un massage**, masculino. Quem faz: **un masseur**, **une masseuse**.',
        blocks: [
          block('No cardápio do hotel', 'Muito pedido.', [
            ["un **massage** à l'huile de coco", 'uma massagem com óleo de coco'],
          ]),
        ],
      },
    }),
    s('lémurien', 'noun', {
      definition: 'animal de Madagascar aux grands yeux',
      definitionPt: 'animal de Madagascar de olhos grandes',
      translationPt: 'lêmure', english: 'lemur', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ est assis dans mon hamac.', 'lémurien', 'O lêmure está sentado na minha rede.'),
        x("Un ____ m'a volé ma banane.", 'lémurien', 'Um lêmure roubou a minha banana.', 'pc'),
        x("Les ____ ne vivent qu'ici.", 'lémuriens', 'Os lêmures só vivem aqui.'),
      ],
      explanation: {
        lead: 'De **lemures**, os fantasmas dos romanos: olhos grandes, à noite, na floresta...',
        blocks: [
          block('Parentesco', 'Longe, mas é.', [
            ['un cousin du **singe**', 'um primo do macaco'],
          ]),
        ],
      },
    }),
    s('vanille', 'noun', {
      definition: 'petite gousse noire qui parfume les desserts',
      definitionPt: 'pequena fava preta que perfuma as sobremesas',
      translationPt: 'baunilha', english: 'vanilla', gender: 'f', topics: ['food', 'nature'],
      examples: [
        x("Toute l'île sent la ____.", 'vanille', 'A ilha inteira cheira a baunilha.'),
        x("Une glace à la ____, s'il vous plaît.", 'vanille', 'Um sorvete de baunilha, por favor.'),
        x('On marie la fleur de ____ à la main.', 'vanille', 'A flor da baunilha é polinizada à mão.'),
      ],
      explanation: {
        lead: 'Diga "vaníi": o "-ille" soa "i". Sabor: **à la vanille**.',
        blocks: [
          block('Rima', 'Mesmo som final.', [
            ['la fam**ille**, la van**ille**', 'a família, a baunilha'],
          ]),
        ],
      },
    }),
    s('cacao', 'noun', {
      definition: 'poudre brune qui donne le chocolat',
      definitionPt: 'pó marrom que dá o chocolate',
      translationPt: 'cacau', english: 'cocoa', gender: 'm', topics: ['food'],
      examples: [
        x('Le ____ sèche au soleil.', 'cacao', 'O cacau seca no sol.'),
        x('Il boit son ____ sans sucre.', 'cacao', 'Ele toma o cacau sem açúcar.'),
        x('Ce chocolat a 80 % de ____.', 'cacao', 'Este chocolate tem 80% de cacau.'),
      ],
      explanation: {
        lead: 'Diga "cacaô": as duas vogais finais se ouvem.',
        blocks: [
          block('Quentinho', 'No inverno.', [
            ['un **chocolat** chaud', 'um chocolate quente'],
          ]),
        ],
      },
    }),
    s('parasol', 'noun', {
      definition: 'grand parapluie contre le soleil',
      definitionPt: 'guarda-chuva grande contra o sol',
      translationPt: 'guarda-sol', english: 'beach umbrella', gender: 'm', topics: ['hobbies', 'home'],
      examples: [
        x('Zafy dort sur le ____.', 'parasol', 'O Zafy dorme em cima do guarda-sol.'),
        x('Il nous faut un ____ !', 'parasol', 'Precisamos de um guarda-sol!'),
        x("Les ____ s'envolent avec le vent.", 'parasols', 'Os guarda-sóis voam com o vento.'),
      ],
      explanation: {
        lead: '**Para-** protege: sol, chuva, queda.',
        blocks: [
          block('A família do "para-"', 'Contra tudo.', [
            ['un **para**pluie, un **para**chute', 'um guarda-chuva, um paraquedas'],
          ]),
        ],
      },
    }),
    s('hamac', 'noun', {
      definition: 'lit de tissu suspendu entre deux arbres',
      definitionPt: 'cama de tecido pendurada entre duas árvores',
      translationPt: 'rede (de dormir)', english: 'hammock', gender: 'm', topics: ['home', 'hobbies'],
      examples: [
        x("Mon bureau, c'est ce ____.", 'hamac', 'O meu escritório é esta rede.'),
        x('Le ____ se balance doucement.', 'hamac', 'A rede balança devagar.'),
        x('Deux ____ entre trois palmiers.', 'hamacs', 'Duas redes entre três palmeiras.'),
      ],
      explanation: {
        lead: 'O "h" é aspirado: **le hamac**. O "c" se ouve.',
        blocks: [
          block('Três redes', 'Dormir, pescar, navegar.', [
            ['un **hamac**, un **filet**, un **réseau**', 'rede de dormir, de pesca, de internet'],
          ]),
        ],
      },
    }),
    s('crème', 'noun', {
      definition: 'produit doux pour la peau ; aussi, partie grasse du lait',
      definitionPt: 'produto macio para a pele; também, parte gorda do leite',
      translationPt: 'creme', english: 'cream', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('Mets de la ____, tu es tout rouge !', 'crème', 'Passe creme, você está todo vermelho!', 'i'),
        x("J'ai oublié la ____ solaire.", 'crème', 'Esqueci o protetor solar.', 'pc'),
        x("Ces ____ coûtent plus cher que l'hôtel.", 'crèmes', 'Estes cremes custam mais que o hotel.'),
      ],
      explanation: {
        lead: 'Feminino: **la crème**. No café: **un crème**, café com leite.',
        blocks: [
          block('O melhor do melhor', 'A nata.', [
            ['la **crème** de la crème', 'a nata da nata'],
          ]),
        ],
      },
    }),
    s('corail', 'noun', {
      definition: 'petit animal marin qui forme des rochers colorés',
      definitionPt: 'animalzinho marinho que forma rochas coloridas',
      translationPt: 'coral', english: 'coral', gender: 'm', topics: ['nature', 'animals'],
      examples: [
        x('Ne marche pas sur le ____ !', 'corail', 'Não pise no coral!', 'i'),
        x('Le ____ est vivant.', 'corail', 'O coral é vivo.'),
        x('Les ____ blanchissent avec la chaleur.', 'coraux', 'Os corais ficam brancos com o calor.'),
      ],
      explanation: {
        lead: 'Plural **coraux**, como **vitraux** e **travaux**.',
        blocks: [
          block('Família -ail, -aux', 'Mais um.', [
            ['un cor**ail**, des cor**aux**', 'um coral, corais'],
          ]),
        ],
      },
    }),
    s('tuba', 'noun', {
      definition: "tube pour respirer sous l'eau ; aussi, gros instrument",
      definitionPt: "tubo para respirar debaixo d'água; também, instrumento grande",
      translationPt: 'snorkel, tuba', english: 'snorkel', gender: 'm', topics: ['sports', 'music'],
      examples: [
        x("Mon ____ est plein d'eau !", 'tuba', 'O meu snorkel está cheio de água!'),
        x('Prends le masque et le ____.', 'tuba', 'Pegue a máscara e o snorkel.', 'i'),
        x('Il joue du ____ dans la fanfare.', 'tuba', 'Ele toca tuba na fanfarra.'),
      ],
      explanation: {
        lead: 'Na loja: **masque, tuba et palmes**, o kit completo.',
        blocks: [
          block('O kit', 'Três peças.', [
            ['masque, **tuba** et palmes', 'máscara, snorkel e nadadeiras'],
          ]),
        ],
      },
    }),
    s('plongée', 'noun', {
      definition: "sport où l'on va sous l'eau",
      definitionPt: "esporte em que se vai debaixo d'água",
      translationPt: 'mergulho', english: 'diving', gender: 'f', topics: ['sports', 'nature'],
      examples: [
        x('La ____ commence à neuf heures.', 'plongée', 'O mergulho começa às nove.'),
        x('Il fait de la ____ depuis dix ans.', 'plongée', 'Ele mergulha há dez anos.'),
        x('Après deux ____, on dort bien.', 'plongées', 'Depois de dois mergulhos, dorme-se bem.'),
      ],
      explanation: {
        lead: 'Mergulhar de uma pedra é **plonger**. Lavar louça no restaurante, **faire la plonge**!',
        blocks: [
          block('Lavar pratos', 'Primeiro emprego clássico.', [
            ['faire la **plonge**', 'lavar pratos (em restaurante)'],
          ]),
        ],
      },
    }),
    s('griffe', 'noun', {
      definition: "ongle pointu d'un animal",
      definitionPt: 'unha pontuda de um animal',
      translationPt: 'garra, unha', english: 'claw', gender: 'f', topics: ['animals'],
      examples: [
        x("Il s'accroche avec ses ____.", 'griffes', 'Ele se agarra com as unhas.'),
        x('Une ____ a percé ma valise.', 'griffe', 'Uma garra furou a minha mala.', 'pc'),
        x('Le chat sort ses ____.', 'griffes', 'O gato põe as garras de fora.'),
      ],
      explanation: {
        lead: 'Também é a marca de um estilista: a "assinatura" na roupa.',
        blocks: [
          block('Marca de luxo', 'A nossa "grife" veio daí.', [
            ['une grande **griffe**', 'uma grande grife'],
          ]),
        ],
      },
    }),
    s('poil', 'noun', {
      definition: 'petit fil qui pousse sur la peau',
      definitionPt: 'fiozinho que cresce na pele',
      translationPt: 'pelo', english: 'hair, fur', gender: 'm', topics: ['animals', 'home'],
      examples: [
        x('Il y a des ____ dans mon café !', 'poils', 'Tem pelos no meu café!'),
        x('Son ____ est doux et roux.', 'poil', 'O pelo dele é macio e ruivo.'),
        x('Un ____ de barbe est tombé.', 'poil', 'Caiu um pelo da barba.', 'pc'),
      ],
      explanation: {
        lead: 'Cabelo da cabeça é **cheveu**. **À poil**, na gíria, é "pelado".',
        blocks: [
          block('Preguiçoso', 'Um pelo na palma da mão.', [
            ['avoir un **poil** dans la main', 'ser preguiçoso'],
          ]),
        ],
      },
    }),
    s('patte', 'noun', {
      definition: "jambe ou pied d'un animal",
      definitionPt: 'perna ou pé de um animal',
      translationPt: 'pata', english: 'paw', gender: 'f', topics: ['animals'],
      examples: [
        x('Il me tend la ____.', 'patte', 'Ele me estende a pata.'),
        x('Le crabe a perdu une ____.', 'patte', 'O caranguejo perdeu uma pata.', 'pc'),
        x('Bas les ____ !', 'pattes', 'Tire a mão daí!'),
      ],
      explanation: {
        lead: 'Um "t" a mais que **pâte** (massa), e "a" mais curto.',
        blocks: [
          block('Pata ou massa', 'Bicho ou pizza.', [
            ['une **patte** de chat', 'uma pata de gato'],
            ['la **pâte** à pizza', 'a massa da pizza'],
          ]),
        ],
      },
    }),
    s('fourrure', 'noun', {
      definition: "peau d'un animal couverte de poils",
      definitionPt: 'pele de animal coberta de pelos',
      translationPt: 'pelagem, pele', english: 'fur', gender: 'f', topics: ['animals', 'clothes'],
      examples: [
        x('Sa ____ sèche au soleil.', 'fourrure', 'A pelagem dele seca no sol.'),
        x('Quelle ____ douce !', 'fourrure', 'Que pelagem macia!'),
        x('Je ne porte pas de ____.', 'fourrure', 'Não uso pele.'),
      ],
      explanation: {
        lead: 'No bazar: **fausse fourrure**, pele falsa. Ainda bem.',
        blocks: [
          block('Fofinha', 'A preferida dos bichos.', [
            ['une **fausse** fourrure', 'uma pele sintética'],
          ]),
        ],
      },
    }),
    s('curieusement', 'adverb', {
      definition: "d'une façon étrange, qui surprend",
      definitionPt: 'de um jeito estranho, que surpreende',
      translationPt: 'curiosamente', english: 'curiously', topics: ['descriptions', 'communication'],
      examples: [
        x('____, ma mangue a disparu.', 'Curieusement', 'Curiosamente, a minha manga sumiu.', 'pc', { wrong: ['Violemment', 'Énormément', 'Prudemment'] }),
        x('Il me regarde ____.', 'curieusement', 'Ele me olha de um jeito curioso.', 'p', { wrong: ['énormément', 'récemment', 'jadis'] }),
        x("____, personne n'a rien vu.", 'Curieusement', 'Curiosamente, ninguém viu nada.', 'pc', { wrong: ['Énormément', 'Prudemment', 'Violemment'] }),
      ],
      explanation: {
        lead: 'Do feminino **curieuse** + **-ment**.',
        blocks: [
          block('De onde vem', 'Sempre do feminino.', [
            ['**heureuse**, **heureusement**', 'feliz, felizmente'],
          ]),
        ],
      },
    }),
    s('paresseux', 'adjective', {
      definition: "qui n'aime pas travailler",
      definitionPt: 'que não gosta de trabalhar',
      translationPt: 'preguiçoso', english: 'lazy', topics: ['descriptions', 'people'],
      antonym: ['travailleur', 'trabalhador'],
      examples: [
        x('Je suis ____ en vacances.', 'paresseux', 'Sou preguiçoso nas férias.'),
        x("C'est une journée ____.", 'paresseuse', 'É um dia preguiçoso.'),
        x("Zafy n'est pas ____, il économise.", 'paresseux', 'O Zafy não é preguiçoso, ele economiza.'),
      ],
      explanation: {
        lead: 'Como nome, é o bicho-preguiça: **un paresseux**.',
        blocks: [
          block('O bicho', 'Pendurado e feliz.', [
            ["un **paresseux** dans l'arbre", 'um bicho-preguiça na árvore'],
          ]),
        ],
      },
    }),
    s('gourmand', 'adjective', {
      definition: 'qui aime manger de bonnes choses',
      definitionPt: 'que gosta de comer coisas boas',
      translationPt: 'guloso', english: 'fond of food', topics: ['descriptions', 'food'],
      examples: [
        x('Il est ____, cache tes bananes !', 'gourmand', 'Ele é guloso, esconda as suas bananas!'),
        x('Ma fille est très ____.', 'gourmande', 'A minha filha é muito gulosa.'),
        x('Les lémuriens sont ____ de fleurs.', 'gourmands', 'Os lêmures são gulosos por flores.'),
      ],
      explanation: {
        lead: 'É quase elogio. **Café gourmand**: café com minissobremesas.',
        blocks: [
          block('No restaurante', 'Peça sem culpa.', [
            ['un café **gourmand**', 'um café com docinhos'],
          ]),
        ],
      },
    }),
    s('joueur', 'adjective', {
      definition: "qui aime s'amuser",
      definitionPt: 'que gosta de se divertir',
      translationPt: 'brincalhão', english: 'playful', topics: ['descriptions', 'animals'],
      antonym: ['sérieux', 'sério'],
      examples: [
        x('Ce petit animal est très ____.', 'joueur', 'Este bichinho é muito brincalhão.'),
        x('Elle est ____, ta chatte !', 'joueuse', 'A sua gata é brincalhona!'),
        x('Des dauphins ____ suivent le bateau.', 'joueurs', 'Golfinhos brincalhões seguem o barco.'),
      ],
      explanation: {
        lead: 'Como nome, **un joueur** é o jogador.',
        blocks: [
          block('Jogador', 'Do campo ou do cassino.', [
            ['un **joueur** de foot', 'um jogador de futebol'],
          ]),
        ],
      },
    }),
    s('endémique', 'adjective', {
      definition: "qui n'existe que dans une région",
      definitionPt: 'que só existe numa região',
      translationPt: 'endêmico', english: 'endemic', topics: ['nature', 'animals'],
      examples: [
        x("C'est une espèce ____.", 'endémique', 'É uma espécie endêmica.'),
        x("Ce lézard est ____ de l'île.", 'endémique', 'Este lagarto é endêmico da ilha.'),
        x('La paresse est ____ ici.', 'endémique', 'A preguiça é endêmica aqui.'),
      ],
      explanation: {
        lead: 'Em Madagascar, nove em cada dez animais são assim.',
        blocks: [
          block('Só aqui', 'O molde.', [
            ['une plante **endémique** de Madagascar', 'uma planta endêmica de Madagascar'],
          ]),
        ],
      },
    }),
    s('apprivoiser', 'verb', {
      definition: "rendre un animal sauvage doux avec l'homme",
      definitionPt: 'tornar um animal selvagem manso com o homem',
      translationPt: 'domesticar, cativar', english: 'to tame', topics: ['actions', 'animals'],
      examples: [
        x("On n'____ pas Zafy, c'est lui qui choisit.", 'apprivoise', 'Ninguém domestica o Zafy, é ele que escolhe.'),
        x('Il a ____ un perroquet.', 'apprivoisé', 'Ele domesticou um papagaio.', 'pc'),
        x('Il faut du temps pour ____ un renard.', 'apprivoiser', 'É preciso tempo para cativar uma raposa.', 'inf'),
      ],
      explanation: {
        lead: 'É o verbo da raposa do Pequeno Príncipe: "criar laços".',
        blocks: [
          block('A raposa', 'A frase famosa.', [
            ["« S'il te plaît... **apprivoise**-moi ! »", '"Por favor... cativa-me!"'],
          ]),
        ],
      },
    }),
    s('câlin', 'noun', {
      definition: 'geste tendre avec les bras',
      definitionPt: 'gesto carinhoso com os braços',
      translationPt: 'abraço, carinho', english: 'cuddle', gender: 'm', topics: ['feelings'],
      examples: [
        x('Fais-moi un ____ !', 'câlin', 'Me dê um abraço!', 'i'),
        x('Il adore les ____ du matin.', 'câlins', 'Ele adora os carinhos da manhã.'),
        x("Un ____ vaut mieux qu'un médicament.", 'câlin', 'Um abraço vale mais que um remédio.'),
      ],
      explanation: {
        lead: 'Abraço de carinho. O de amigos, com tapinha nas costas: **une accolade**.',
        blocks: [
          block('Nem todo mundo se abraça', 'O francês prefere beijinho.', [
            ['faire la **bise**', 'cumprimentar com beijinhos'],
          ]),
        ],
      },
    }),
    s('douche', 'noun', {
      definition: 'eau qui tombe sur le corps pour se laver',
      definitionPt: 'água que cai no corpo para se lavar',
      translationPt: 'chuveiro, banho', english: 'shower', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ est froide, bonne chance !', 'douche', 'O chuveiro é frio, boa sorte!'),
        x("Je prends une ____ et j'arrive.", 'douche', 'Vou tomar um banho e já vou.'),
        x('Les ____ sont derrière les palmiers.', 'douches', 'Os chuveiros ficam atrás das palmeiras.'),
      ],
      explanation: {
        lead: 'Tomar banho: **prendre une douche**. De banheira: **un bain**.',
        blocks: [
          block('Banho de quê?', 'Chuveiro, banheira, mar.', [
            ['prendre un **bain**', 'tomar banho de banheira'],
          ]),
        ],
      },
    }),
    s('maillot', 'noun', {
      definition: 'vêtement pour nager ; aussi, chemise de sport',
      definitionPt: 'roupa para nadar; também, camisa de esporte',
      translationPt: 'maiô, sunga, camisa (de time)', english: 'swimsuit', gender: 'm', topics: ['clothes', 'sports'],
      examples: [
        x('Mon ____ est encore mouillé.', 'maillot', 'A minha sunga ainda está molhada.'),
        x("N'oublie pas ton ____ !", 'maillot', 'Não esqueça a sua roupa de banho!', 'i'),
        x('Le ____ jaune est au premier du Tour.', 'maillot', 'A camisa amarela é do primeiro do Tour.'),
      ],
      explanation: {
        lead: 'Inteiro: **maillot de bain**, para homem e mulher.',
        blocks: [
          block('A mais famosa', 'De bicicleta.', [
            ['le **maillot** jaune', 'a camisa amarela (do Tour de France)'],
          ]),
        ],
      },
    }),
    s('sieste', 'noun', {
      definition: 'petit sommeil après le déjeuner',
      definitionPt: 'soninho depois do almoço',
      translationPt: 'sesta, soneca', english: 'nap', gender: 'f', topics: ['home', 'time'],
      examples: [
        x('La ____ est obligatoire.', 'sieste', 'A soneca é obrigatória.'),
        x("J'ai fait une ____ de trois heures.", 'sieste', 'Tirei uma soneca de três horas.', 'pc'),
        x('Il vit entre deux ____.', 'siestes', 'Ele vive entre duas sonecas.'),
      ],
      explanation: {
        lead: 'Tirar uma soneca: **faire la sieste**, "fazer".',
        blocks: [
          block('Fazer, não tirar', 'Mais uma com "faire".', [
            ['**faire** la sieste', 'tirar uma soneca'],
          ]),
        ],
      },
    }),
    s('détente', 'noun', {
      definition: 'moment de repos et de calme',
      definitionPt: 'momento de descanso e calma',
      translationPt: 'descontração, relaxamento', english: 'relaxation', gender: 'f', topics: ['feelings', 'hobbies'],
      antonym: ['stress', 'estresse'],
      examples: [
        x('Un peu de ____, enfin !', 'détente', 'Um pouco de relaxamento, enfim!'),
        x('La ____ est un travail sérieux.', 'détente', 'Relaxar é um trabalho sério.'),
        x("Il y a un espace ____ à l'hôtel.", 'détente', 'Tem uma área de lazer no hotel.'),
      ],
      explanation: {
        lead: 'O verbo é **se détendre**. Também é o gatilho da arma!',
        blocks: [
          block('Lento para entender', '"Duro no gatilho".', [
            ['être dur à la **détente**', 'demorar a entender'],
          ]),
        ],
      },
    }),
    s('lèvre', 'noun', {
      definition: 'bord rouge de la bouche',
      definitionPt: 'borda vermelha da boca',
      translationPt: 'lábio', english: 'lip', gender: 'f', topics: ['home'],
      examples: [
        x("J'ai les ____ sèches.", 'lèvres', 'Estou com os lábios secos.'),
        x("Il s'est mordu la ____.", 'lèvre', 'Ele mordeu o lábio.', 'pc'),
        x('Elle a du chocolat sur les ____.', 'lèvres', 'Ela está com chocolate nos lábios.'),
      ],
      explanation: {
        lead: 'Um "v" separa **lèvre** (lábio), **livre** (livro) e **lièvre** (lebre).',
        blocks: [
          block('Batom', '"Vermelho para lábios".', [
            ['du **rouge** à lèvres', 'batom'],
          ]),
        ],
      },
    }),
    s('transpiration', 'noun', {
      definition: 'eau qui sort de la peau quand il fait chaud',
      definitionPt: 'água que sai da pele quando faz calor',
      translationPt: 'suor, transpiração', english: 'sweat', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ coule dans mon dos.', 'transpiration', 'O suor escorre pelas minhas costas.'),
        x('Ce tissu absorbe la ____.', 'transpiration', 'Este tecido absorve o suor.'),
        x("C'est de la ____, pas de la pluie !", 'transpiration', 'É suor, não chuva!'),
      ],
      explanation: {
        lead: 'Falando, **la sueur**. O verbo é **transpirer**.',
        blocks: [
          block('Suor frio', 'De susto.', [
            ["j'ai des **sueurs** froides", 'estou suando frio'],
          ]),
        ],
      },
    }),
    s('piqûre', 'noun', {
      definition: "trace laissée par un insecte ; aussi, acte de l'infirmière",
      definitionPt: 'marca deixada por um inseto; também, ato da enfermeira',
      translationPt: 'picada, injeção', english: 'insect bite', gender: 'f', topics: ['home'],
      examples: [
        x("J'ai douze ____ sur une jambe !", 'piqûres', 'Estou com doze picadas numa perna!'),
        x('La ____ ne fait pas mal, promis.', 'piqûre', 'A injeção não dói, prometo.'),
        x("C'est une ____ de moustique.", 'piqûre', 'É uma picada de mosquito.'),
      ],
      explanation: {
        lead: 'Mordida é **morsure**; picada, **piqûre**, do verbo **piquer**.',
        blocks: [
          block('Quem morde e quem pica', 'Dentes ou ferrão.', [
            ['une **morsure** de chien', 'uma mordida de cachorro'],
          ]),
        ],
      },
    }),
    s('allergie', 'noun', {
      definition: 'réaction du corps à une chose',
      definitionPt: 'reação do corpo a uma coisa',
      translationPt: 'alergia', english: 'allergy', gender: 'f', topics: ['home'],
      examples: [
        x("J'ai une ____ aux fruits de mer.", 'allergie', 'Tenho alergia a frutos do mar.'),
        x('Mon ____ revient chaque printemps.', 'allergie', 'A minha alergia volta toda primavera.'),
        x('Vous avez des ____ ?', 'allergies', 'O senhor tem alergias?'),
      ],
      explanation: {
        lead: 'Tão útil quanto: **je suis allergique à...**, com **à**.',
        blocks: [
          block('No restaurante', 'Decore esta.', [
            ['je suis **allergique** aux arachides', 'sou alérgico a amendoim'],
          ]),
        ],
      },
    }),
    s('démangeaison', 'noun', {
      definition: 'envie de se gratter',
      definitionPt: 'vontade de se coçar',
      translationPt: 'coceira', english: 'itch', gender: 'f', topics: ['home'],
      examples: [
        x('Quelle ____ !', 'démangeaison', 'Que coceira!'),
        x('Cette crème calme les ____.', 'démangeaisons', 'Este creme alivia a coceira.'),
        x("La ____ m'a réveillé.", 'démangeaison', 'A coceira me acordou.', 'pc'),
      ],
      explanation: {
        lead: 'Do verbo **démanger**: tem **manger** dentro, a pele "se come".',
        blocks: [
          block('Estar louco para...', 'Coceira na língua.', [
            ['la langue me **démange**', 'estou louco para contar'],
          ]),
        ],
      },
    }),
    s('drôlement', 'adverb', {
      definition: 'très, beaucoup, en français parlé',
      definitionPt: 'muito, no francês falado',
      translationPt: 'muito, pra caramba', english: 'really', topics: ['descriptions'],
      examples: [
        x("C'est ____ bon !", 'drôlement', 'É bom pra caramba!', 'p', { wrong: ['récemment', 'jadis', 'brusquement'] }),
        x('Elle est ____ belle, cette plage.', 'drôlement', 'É muito bonita, esta praia.', 'p', { wrong: ['jadis', 'brusquement', 'récemment'] }),
        x('Il fait ____ chaud.', 'drôlement', 'Está fazendo um calor danado.', 'p', { wrong: ['brusquement', 'récemment', 'jadis'] }),
      ],
      explanation: {
        lead: 'De **drôle**, "engraçado"; mas aqui só reforça.',
        blocks: [
          block('Engraçado ou estranho', 'Antes do nome, muda.', [
            ["une **drôle** d'idée", 'uma ideia estranha'],
          ]),
        ],
      },
    }),
    s('délice', 'noun', {
      definition: 'chose très bonne à manger ou à vivre',
      definitionPt: 'coisa muito boa de comer ou de viver',
      translationPt: 'delícia', english: 'delight', gender: 'm', topics: ['food', 'feelings'],
      examples: [
        x('Ce gâteau à la vanille est un ____.', 'délice', 'Este bolo de baunilha é uma delícia.'),
        x('Quel ____, cette ombre !', 'délice', 'Que delícia, esta sombra!'),
        x('Goûte ce ____ !', 'délice', 'Prove esta delícia!', 'i'),
      ],
      explanation: {
        lead: 'Masculino, ao contrário do português: **un délice**.',
        blocks: [
          block('O adjetivo', 'Para o cozinheiro.', [
            ["c'est **délicieux** !", 'está delicioso!'],
          ]),
        ],
      },
    }),
    s('chair', 'noun', {
      definition: "partie molle du corps ou d'un fruit",
      definitionPt: 'parte mole do corpo ou de uma fruta',
      translationPt: 'carne, polpa', english: 'flesh', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('La ____ de la mangue est orange.', 'chair', 'A polpa da manga é laranja.'),
        x("J'ai la ____ de poule.", 'chair', 'Estou arrepiado.'),
        x('Il est là, en ____ et en os.', 'chair', 'Ele está aí, em carne e osso.'),
      ],
      explanation: {
        lead: 'Carne de comer é **la viande**. **Chair** soa como **cher** e **chère**.',
        blocks: [
          block('Arrepio', '"Carne de galinha".', [
            ['la **chair** de poule', 'a pele arrepiada'],
          ]),
        ],
      },
    }),
    s('bouquet', 'noun', {
      definition: 'groupe de fleurs attachées ensemble',
      definitionPt: 'grupo de flores presas juntas',
      translationPt: 'buquê', english: 'bouquet', gender: 'm', topics: ['nature'],
      examples: [
        x("Il m'a offert un ____ de feuilles.", 'bouquet', 'Ele me deu um buquê de folhas.', 'pc'),
        x('Quel ____ magnifique !', 'bouquet', 'Que buquê magnífico!'),
        x('Le marché vend des ____ de vanille.', 'bouquets', 'O mercado vende buquês de baunilha.'),
      ],
      explanation: {
        lead: 'O "t" é mudo. Também é o cheiro do vinho.',
        blocks: [
          block('O cúmulo!', 'Ironia.', [
            ["ça, c'est le **bouquet** !", 'só faltava essa!'],
          ]),
        ],
      },
    }),
    s('bêtise', 'noun', {
      definition: "chose idiote qu'on dit ou qu'on fait",
      definitionPt: 'coisa boba que se diz ou se faz',
      translationPt: 'besteira, travessura', english: 'silly thing', gender: 'f', topics: ['communication', 'actions'],
      examples: [
        x('Zafy fait encore des ____.', 'bêtises', 'O Zafy está fazendo travessuras de novo.'),
        x('Ne dis pas de ____ !', 'bêtises', 'Não diga besteira!', 'i'),
        x("C'est la plus belle ____ de ma vie.", 'bêtise', 'É a besteira mais bonita da minha vida.'),
      ],
      explanation: {
        lead: 'De **bête**, "bicho" e "bobo". O "^" guarda o "s" de "besta".',
        blocks: [
          block('Bobo', 'Vale para todos.', [
            ['que tu es **bête** !', 'como você é bobo!'],
          ]),
        ],
      },
    }),
    s('suspendre', 'verb', {
      definition: "accrocher en l'air ; aussi, arrêter pour un moment",
      definitionPt: 'prender no ar; também, parar por um momento',
      translationPt: 'pendurar, suspender', english: 'to hang', topics: ['actions'],
      examples: [
        x('On ____ le hamac ici ?', 'suspend', 'A gente pendura a rede aqui?'),
        x('Il a ____ son sac à une branche.', 'suspendu', 'Ele pendurou a mochila num galho.', 'pc'),
        x('Ils vont ____ le match.', 'suspendre', 'Eles vão suspender o jogo.', 'inf'),
      ],
      explanation: {
        lead: 'Roupa no armário também: **accrocher** ou **suspendre**.',
        blocks: [
          block('Pendurar', 'O mais comum.', [
            ['**accrocher** un tableau', 'pendurar um quadro'],
          ]),
        ],
      },
    }),
    s('bruyamment', 'adverb', {
      definition: 'en faisant beaucoup de bruit',
      definitionPt: 'fazendo muito barulho',
      translationPt: 'ruidosamente', english: 'loudly', topics: ['descriptions'],
      antonym: ['silencieusement', 'silenciosamente'],
      examples: [
        x('Il mange ____ une carotte.', 'bruyamment', 'Ele come uma cenoura fazendo barulho.', 'p', { wrong: ['jadis', 'drôlement', 'à peine'] }),
        x("Les singes crient ____ à l'aube.", 'bruyamment', 'Os macacos gritam ruidosamente ao amanhecer.', 'p', { wrong: ['drôlement', 'jadis', 'à peine'] }),
        x('Mon voisin dort ____.', 'bruyamment', 'O meu vizinho dorme ruidosamente.', 'p', { wrong: ['à peine', 'drôlement', 'jadis'] }),
      ],
      explanation: {
        lead: '**-ant** vira **-amment**: **bruyant**, **bruyamment**. Soa "amã".',
        blocks: [
          block('Regra do -mment', 'Vale para "-ant" e "-ent".', [
            ['cour**ant**, cour**amment**', 'corrente, correntemente'],
          ]),
        ],
      },
    }),
    s('agile', 'adjective', {
      definition: 'qui bouge vite et bien',
      definitionPt: 'que se mexe rápido e bem',
      translationPt: 'ágil', english: 'agile', topics: ['descriptions'],
      antonym: ['lourd', 'pesado'],
      examples: [
        x('Il est ____ comme un singe.', 'agile', 'Ele é ágil como um macaco.'),
        x('Ses doigts ____ ouvrent mon sac.', 'agiles', 'Os dedos ágeis dele abrem a minha mochila.'),
        x('Ma grand-mère est encore ____.', 'agile', 'A minha avó ainda é ágil.'),
      ],
      explanation: {
        lead: 'Uma forma para os dois gêneros: **agile**.',
        blocks: [
          block('Agilidade', 'O nome em "-ité".', [
            ['avec **agilité**', 'com agilidade'],
          ]),
        ],
      },
    }),
    s('exotique', 'adjective', {
      definition: "qui vient d'un pays lointain",
      definitionPt: 'que vem de um país distante',
      translationPt: 'exótico', english: 'exotic', topics: ['descriptions'],
      examples: [
        x("Pour eux, c'est moi qui suis ____.", 'exotique', 'Para eles, o exótico sou eu.'),
        x('Des fruits ____ : une pomme !', 'exotiques', 'Frutas exóticas: uma maçã!'),
        x('Elle porte un parfum ____.', 'exotique', 'Ela usa um perfume exótico.'),
      ],
      explanation: {
        lead: 'Na França, **fruits exotiques** são manga e abacaxi. No Brasil, é o contrário!',
        blocks: [
          block('No mercado francês', 'Prateleira da saudade.', [
            ['les fruits **exotiques**', 'as frutas tropicais'],
          ]),
        ],
      },
    }),
    s('sensible', 'adjective', {
      definition: 'qui sent tout très fort',
      definitionPt: 'que sente tudo muito forte',
      translationPt: 'sensível', english: 'sensitive', topics: ['feelings', 'descriptions'],
      examples: [
        x("J'ai la peau ____.", 'sensible', 'Tenho a pele sensível.'),
        x("C'est un garçon ____.", 'sensible', 'É um rapaz sensível.'),
        x('Les coraux sont ____ à la chaleur.', 'sensibles', 'Os corais são sensíveis ao calor.'),
      ],
      explanation: {
        lead: 'Falso amigo do inglês: *sensible* em inglês é "sensato".',
        blocks: [
          block('Sensato', 'A palavra certa.', [
            ['une personne **raisonnable**', 'uma pessoa sensata'],
          ]),
        ],
      },
    }),
    s('déjeuner', 'noun', {
      definition: 'repas de midi',
      definitionPt: 'refeição do meio-dia',
      translationPt: 'almoço', english: 'lunch', gender: 'm', topics: ['food', 'time'],
      examples: [
        x('Le ____ est servi sur la plage.', 'déjeuner', 'O almoço é servido na praia.'),
        x('On se voit au ____ ?', 'déjeuner', 'A gente se vê no almoço?'),
        x("Ses ____ durent jusqu'à quatre heures.", 'déjeuners', 'Os almoços dela duram até as quatro.'),
      ],
      explanation: {
        lead: 'Também é verbo: **déjeuner**, "almoçar". Pequeno, é o café: **petit déjeuner**.',
        blocks: [
          block('No Quebec é diferente', 'Lá, "déjeuner" é o café da manhã.', [
            ['le **dîner**', 'o jantar (na França), o almoço (no Quebec)'],
          ]),
        ],
      },
    }),
    s('bien-être', 'noun', {
      definition: "état du corps et de l'esprit quand tout va bien",
      definitionPt: 'estado do corpo e da mente quando tudo vai bem',
      translationPt: 'bem-estar', english: 'well-being', gender: 'm', topics: ['home', 'feelings'],
      examples: [
        x('Le ____ commence par une sieste.', 'bien-être', 'O bem-estar começa por uma soneca.'),
        x('Ce massage est un moment de ____.', 'bien-être', 'Esta massagem é um momento de bem-estar.'),
        x('Elle travaille pour le ____ des animaux.', 'bien-être', 'Ela trabalha pelo bem-estar dos animais.'),
      ],
      explanation: {
        lead: '**Bien** + **être**: "bem-ser", porque o francês não separa ser e estar.',
        blocks: [
          block('Ser e estar', 'Um verbo só.', [
            ['je **suis** ici, je **suis** bien', 'estou aqui, estou bem'],
          ]),
        ],
      },
    }),
    s('chouette', 'adjective', {
      definition: 'très bien, sympa, en français parlé',
      definitionPt: 'muito bom, legal, no francês falado',
      translationPt: 'legal, bacana', english: 'great', topics: ['descriptions', 'feelings'],
      synonyms: { sympa: 'legal' },
      examples: [
        x("C'est ____ ici !", 'chouette', 'É legal aqui!'),
        x('On a passé une ____ journée.', 'chouette', 'A gente passou um dia bacana.', 'pc'),
        x('Tes amis sont vraiment ____.', 'chouettes', 'Os seus amigos são muito legais.'),
      ],
      explanation: {
        lead: 'Como nome, **une chouette** é uma coruja.',
        blocks: [
          block('A coruja', 'Mesma palavra, com penas.', [
            ["une **chouette** dans l'arbre", 'uma coruja na árvore'],
          ]),
        ],
      },
    }),
    s('mouvement', 'noun', {
      definition: 'fait de bouger',
      definitionPt: 'fato de se mexer',
      translationPt: 'movimento', english: 'movement', gender: 'm', topics: ['actions'],
      examples: [
        x('Pas un ____, il te regarde !', 'mouvement', 'Nem um movimento, ele está olhando você!'),
        x("Le ____ des vagues m'endort.", 'mouvement', 'O movimento das ondas me dá sono.'),
        x('Ses ____ sont lents.', 'mouvements', 'Os movimentos dele são lentos.'),
      ],
      explanation: {
        lead: 'Do verbo **mouvoir**, que ninguém usa: diga **bouger**.',
        blocks: [
          block('Não se mexa!', 'Para a foto.', [
            ['ne **bouge** plus !', 'não se mexa mais!'],
          ]),
        ],
      },
    }),
    s('réjouir', 'verb', {
      definition: 'rendre très content',
      definitionPt: 'deixar muito contente',
      translationPt: 'alegrar', english: 'to delight', topics: ['feelings'],
      antonym: ['attrister', 'entristecer'],
      examples: [
        x('Cette nouvelle me ____ !', 'réjouit', 'Esta notícia me alegra!'),
        x('Je me ____ de te voir.', 'réjouis', 'Fico feliz de ver você.'),
        x('Rien ne peut le ____.', 'réjouir', 'Nada consegue alegrá-lo.', 'inf'),
      ],
      explanation: {
        lead: 'Dentro está **joie**... quase: **jouir**, "gozar". Como **finir**.',
        blocks: [
          block('Em carta', 'Formal e simpático.', [
            ['je me **réjouis** de vous rencontrer', 'fico feliz em conhecê-lo'],
          ]),
        ],
      },
    }),
    s('remuer', 'verb', {
      definition: 'faire bouger ; aussi, mélanger',
      definitionPt: 'fazer mexer; também, misturar',
      translationPt: 'mexer', english: 'to stir', topics: ['actions', 'food'],
      examples: [
        x('Il ____ la queue.', 'remue', 'Ele abana o rabo.'),
        x('____ la sauce, elle brûle !', 'Remue', 'Mexa o molho, está queimando!', 'i'),
        x('La mer nous a bien ____.', 'remués', 'O mar nos sacudiu bastante.', 'pc'),
      ],
      explanation: {
        lead: 'Cachorro contente **remue la queue**. Cozinheiro, a panela.',
        blocks: [
          block('Esforçar-se', '"Mexer céu e terra".', [
            ['**remuer** ciel et terre', 'mover céus e terras'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Ne rien faire', {
      definition: 'se reposer complètement',
      definitionPt: 'O plano do dia é a rede, depois a outra rede.',
      translationPt: 'não fazer nada', english: 'to do nothing', topics: ['home', 'hobbies'],
      example: { text: "Aujourd'hui, j'ai décidé de ne ____ faire.", answer: 'rien', wrong: ['bien', 'riens', 'reine'], pt: 'Hoje, decidi não fazer nada.' },
      explanation: {
        lead: 'Antes do infinitivo, **ne rien** fica junto: **ne rien faire**, **ne rien dire**.',
        blocks: [
          block('Negação junta', 'Antes do verbo.', [
            ['ne **pas** courir', 'não correr'],
          ]),
        ],
      },
    }),
    p('Ça gratte !', {
      definition: 'quand la peau nous dérange',
      definitionPt: 'Doze picadas e areia na sunga.',
      translationPt: 'está coçando!', english: 'It itches!', topics: ['home'],
      example: { text: 'Ne touche pas, mais ça ____ !', answer: 'gratte', wrong: ['grattes', 'grotte', 'gâte'], pt: 'Não mexa, mas está coçando!' },
      explanation: {
        lead: '**Ça** + verbo descreve o que se sente: **ça pique**, **ça brûle**.',
        blocks: [
          block('O que você sente', 'Para a farmácia.', [
            ['ça **pique**, ça **brûle**', 'arde, queima'],
          ]),
        ],
      },
    }),
    p('Ça se mange ?', {
      definition: 'pour savoir si on peut manger une chose',
      definitionPt: 'A vendedora oferece uma fruta roxa com espinhos.',
      translationPt: 'isso se come?', english: 'Can you eat this?', topics: ['food'],
      example: { text: "C'est quoi, cette chose ? Ça se ____ ?", answer: 'mange', wrong: ['manger', 'manque', 'mangue'], pt: 'O que é esta coisa? Isso se come?' },
      explanation: {
        lead: '**Ça se** + verbo: o que se costuma fazer: **ça se dit**, **ça se fait**.',
        blocks: [
          block('Isso se faz?', 'Regra de boas maneiras.', [
            ['ça ne se **fait** pas !', 'isso não se faz!'],
          ]),
        ],
      },
    }),
    p("J'ai la flemme", {
      definition: "quand on n'a pas envie de faire un effort",
      definitionPt: 'O mercado fica a cinco minutos, mas a rede balança tão bem.',
      translationPt: 'estou com preguiça', english: "I can't be bothered", topics: ['feelings'],
      example: { text: "Vas-y sans moi, j'ai la ____.", answer: 'flemme', wrong: ['flamme', 'ferme', 'femme'], pt: 'Vá sem mim, estou com preguiça.' },
      explanation: {
        lead: 'Falado. **La flemme !** sozinho já recusa qualquer convite.',
        blocks: [
          block('Preguiçoso', 'A pessoa.', [
            ['un **flemmard**', 'um preguiçoso'],
          ]),
        ],
      },
    }),
    p('Profites-en !', {
      definition: "pour dire à quelqu'un de bien utiliser un moment",
      definitionPt: 'Último dia de praia antes do vulcão.',
      translationPt: 'aproveite!', english: 'Make the most of it!', topics: ['feelings'],
      example: { text: 'Tu es en vacances, ____-en !', answer: 'profites', wrong: ['profite', 'profiter', 'profit'], pt: 'Você está de férias, aproveite!' },
      explanation: {
        lead: 'Antes de **en**, o imperativo ganha "s": **profite**, mas **profites-en**.',
        blocks: [
          block('O "s" do som', 'Também com "y".', [
            ['**vas**-y !', 'vai!'],
          ]),
        ],
      },
    }),
    p('Se la couler douce', {
      definition: 'vivre sans effort, tranquillement',
      definitionPt: 'Rede, coco, soneca, coco.',
      translationPt: 'levar a vida na maciota', english: 'to take it easy', topics: ['feelings', 'home'],
      example: { text: 'Depuis trois jours, Zafy se la coule ____.', answer: 'douce', wrong: ['doux', 'douche', 'rouge'], pt: 'Há três dias, o Zafy leva a vida na maciota.' },
      explanation: {
        lead: '"Deixá-la correr mansa": a vida, como um rio calmo.',
        blocks: [
          block('A boa vida', 'Outra expressão.', [
            ['la belle **vie** !', 'que vidão!'],
          ]),
        ],
      },
    }),
    p("C'est pas moi !", {
      definition: "pour dire qu'on n'est pas coupable",
      definitionPt: 'A manga sumiu, e tem alguém de boca cheia.',
      translationPt: 'não fui eu!', english: "It wasn't me!", topics: ['communication'],
      example: { text: "La mangue ? C'est pas ____ ! C'est le lémurien !", answer: 'moi', wrong: ['mois', 'mais', 'me'], pt: 'A manga? Não fui eu! Foi o lêmure!' },
      explanation: {
        lead: 'Sem passado: o francês diz "não é eu", mesmo para ontem.',
        blocks: [
          block('Quem foi?', 'A pergunta e a resposta.', [
            ["c'est **qui** ? c'est **lui** !", 'quem foi? foi ele!'],
          ]),
        ],
      },
    }),
    p('Avoir un poil dans la main', {
      definition: 'être très paresseux',
      definitionPt: 'Ele muda de sombra, mas não de posição.',
      translationPt: 'ser muito preguiçoso', english: 'to be bone idle', topics: ['descriptions', 'home'],
      example: { text: 'Il ne fait jamais la vaisselle, il a un ____ dans la main !', answer: 'poil', wrong: ['poils', 'poêle', 'point'], pt: 'Ele nunca lava a louça, é muito preguiçoso!' },
      explanation: {
        lead: 'De tão parada, a mão criou pelo.',
        blocks: [
          block('Mão na massa', 'O contrário.', [
            ['se retrousser les **manches**', 'arregaçar as mangas'],
          ]),
        ],
      },
    }),
    p('À poil !', {
      definition: 'sans aucun vêtement, en français parlé',
      definitionPt: 'A onda levou a sunga.',
      translationPt: 'pelado!', english: 'Naked!', topics: ['clothes'],
      example: { text: 'Une vague a pris mon maillot, je suis à ____ !', answer: 'poil', wrong: ['poils', 'pied', 'poêle'], pt: 'Uma onda levou a minha sunga, estou pelado!' },
      explanation: {
        lead: 'Só entre amigos. No museu e no médico: **nu**, **nue**.',
        blocks: [
          block('Na praia', 'A placa que avisa.', [
            ['une plage **naturiste**', 'uma praia de nudismo'],
          ]),
        ],
      },
    }),
    p('Tout doux !', {
      definition: 'pour calmer un animal ou une personne',
      definitionPt: 'O lêmure segura a sua orelha com as duas mãos.',
      translationPt: 'calma, calminha!', english: 'Easy, easy!', topics: ['communication', 'animals'],
      example: { text: "Tout ____, Zafy, c'est mon oreille !", answer: 'doux', wrong: ['douce', 'doute', 'doigt'], pt: 'Calminha, Zafy, é a minha orelha!' },
      explanation: {
        lead: 'Para cavalo, cachorro, lêmure e cunhado.',
        blocks: [
          block('Devagar', 'O primo.', [
            ['tout **doucement**', 'bem devagarinho'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('nosy-be-plongee', 'Masque et tuba', {
      cefr: 'B1',
      summaryPt: 'No barco: a máscara, o coral vivo e a tartaruga',
      topics: ['sports', 'nature'],
      dialogue: {
        scene: 'Une monitrice te prépare pour ta première plongée.',
        scenePt: 'Uma instrutora prepara você para o seu primeiro mergulho.',
        partner: { name: 'Soa, monitrice de plongée', icon: '🤿' },
        turns: [
          { speaker: 'them', text: 'Crache dans ton masque !', pt: 'Cuspa na sua máscara!' },
          { speaker: 'you', text: 'Pardon ? Dans mon masque ?', pt: 'Como? Na minha máscara?', wrong: ['Pardon ? Dans ma masque ?', 'Pardon ? Sur dans mon masque ?', 'Pardon ? Dans mon masqué ?'] },
          { speaker: 'them', text: 'Oui, comme ça, il ne fait pas de buée. Et respire par la bouche.', pt: 'É, assim ela não embaça. E respire pela boca.' },
          { speaker: 'you', text: "Glou... Mon ____ est plein d'eau !", answer: 'tuba', wrong: ['tubas', 'turban', 'tuile'], pt: 'Glub... O meu snorkel está cheio de água!' },
          { speaker: 'them', text: 'Souffle fort ! Voilà. Tu vois ces couleurs ?', pt: 'Sopre forte! Pronto. Está vendo estas cores?' },
          { speaker: 'you', text: "Ne marche pas sur le ____ ! J'ai compris !", answer: 'corail', wrong: ['coraux', 'copain', 'courant'], pt: 'Não pise no coral! Entendi!' },
          { speaker: 'them', text: 'Bravo. Il a mis cent ans à pousser. Regarde derrière toi !', pt: 'Muito bem. Ele levou cem anos para crescer. Olhe atrás de você!' },
          { speaker: 'you', text: 'Une tortue ! Elle est énorme !', pt: 'Uma tartaruga! É enorme!', wrong: ['Un tortue ! Elle est énorme !', 'Une tortue ! Elle a énorme !', 'Une torture ! Elle est énorme !'] },
          { speaker: 'them', text: 'Tout doux, on ne la touche pas.', pt: 'Calminha, a gente não toca nela.' },
          { speaker: 'you', text: 'Les coraux sont ____ à la chaleur. Et les tortues aussi ?', answer: 'sensibles', wrong: ['sensible', 'sentier', 'semaine'], pt: 'Os corais são sensíveis ao calor. E as tartarugas também?' },
          { speaker: 'them', text: 'Tout le monde, ici, même moi !', pt: 'Todo mundo, aqui, até eu!' },
          { speaker: 'you', text: 'Merci, Soa ! On recommence demain ?', pt: 'Obrigado, Soa! Vamos de novo amanhã?', wrong: ['Merci, Soa ! On recommencer demain ?', 'Merci, Soa ! On recommence hier ?', 'Merci, Soa ! On commence re demain ?'] },
        ],
      },
    }),
    frenchDialogue('nosy-be-vanille', 'La main qui marie les fleurs', {
      cefr: 'B1',
      summaryPt: 'Na plantação de baunilha: a flor, a paciência e o preço da fava',
      topics: ['nature', 'food'],
      dialogue: {
        scene: 'Une vieille femme travaille dans la forêt de vanille.',
        scenePt: 'Uma senhora idosa trabalha na floresta de baunilha.',
        partner: { name: 'Neny Vola, planteuse', icon: '🌼' },
        turns: [
          { speaker: 'them', text: "Viens voir ! Cette fleur s'ouvre un seul matin.", pt: 'Venha ver! Esta flor só abre uma manhã.' },
          { speaker: 'you', text: 'Un seul ? Et après ?', pt: 'Uma só? E depois?', wrong: ['Une seul ? Et après ?', 'Un seul ? Est après ?', 'Un sel ? Et après ?'] },
          { speaker: 'them', text: "Après, c'est fini. Alors, je la marie, avec cette épine.", pt: 'Depois, acabou. Então, eu a polinizo, com este espinho.' },
          { speaker: 'you', text: 'On marie la fleur de ____ à la main. Je ne savais pas !', answer: 'vanille', wrong: ['vanilles', 'valise', 'vallée'], pt: 'A flor da baunilha é polinizada à mão. Eu não sabia!' },
          { speaker: 'them', text: 'Un enfant a trouvé le geste, à La Réunion. Il avait douze ans.', pt: 'Uma criança descobriu o gesto, na Reunião. Tinha doze anos.' },
          { speaker: 'you', text: "Et quand est-ce qu'on la mange ?", pt: 'E quando a gente come?', wrong: ['Et quand est-ce qui on la mange ?', "Et quand est-ce qu'on le mange elle ?", "Et quant est-ce qu'on la mange ?"] },
          { speaker: 'them', text: 'Dans un an et demi ! Sens celle-ci.', pt: 'Daqui a um ano e meio! Cheire esta.' },
          { speaker: 'you', text: 'Oh, ça sent le gâteau de ma grand-mère !', pt: 'Ah, está com cheiro do bolo da minha avó!', wrong: ['Oh, ça sent la gâteau de ma grand-mère !', 'Oh, ça sens le gâteau de ma grand-mère !', 'Oh, ça sent le gâteau de mon grand-mère !'] },
          { speaker: 'them', text: "Elle vaut plus cher que l'argent. Je dors avec !", pt: 'Vale mais que a prata. Eu durmo com ela!' },
          { speaker: 'you', text: 'Avec la vanille ? Tu dois faire de beaux rêves !', pt: 'Com a baunilha? Você deve ter bons sonhos!', wrong: ['Avec la vanille ? Tu dois faire beaux des rêves !', 'Avec le vanille ? Tu dois faire de beaux rêves !', 'Avec la vanille ? Tu doit faire de beaux rêves !'] },
          { speaker: 'them', text: 'Je rêve de voleurs. Mais ils sentent bon !', pt: 'Sonho com ladrões. Mas eles são cheirosos!' },
        ],
      },
    }),
    frenchDialogue('nosy-be-pharmacie', 'Douze piqûres', {
      cefr: 'B1',
      summaryPt: 'Na farmácia: a coceira, o protetor solar e o remédio da avó',
      topics: ['home', 'feelings'],
      dialogue: {
        scene: 'Tu entres dans la petite pharmacie du port.',
        scenePt: 'Você entra na farmacinha do porto.',
        partner: { name: 'Madame Rivo, pharmacienne', icon: '💊' },
        turns: [
          { speaker: 'them', text: 'Oh là là ! Vous êtes bien rouge !', pt: 'Nossa! O senhor está bem vermelho!' },
          { speaker: 'you', text: 'Je ne ____ pas, je rougis.', answer: 'bronze', wrong: ['bronzer', 'bronzons', 'bronzez'], pt: 'Eu não me bronzeio, fico vermelho.' },
          { speaker: 'them', text: 'Et ces bras ? Les moustiques vous aiment.', pt: 'E esses braços? Os mosquitos amam o senhor.' },
          { speaker: 'you', text: "J'ai douze ____ sur une jambe ! Et sur l'autre, seize !", answer: 'piqûres', wrong: ['piqûre', 'pierres', 'pistes'], pt: 'Estou com doze picadas numa perna! E na outra, dezesseis!' },
          { speaker: 'them', text: 'Vous avez une allergie ?', pt: 'O senhor tem alguma alergia?' },
          { speaker: 'you', text: 'Seulement au travail, en ce moment.', pt: 'Só ao trabalho, no momento.', wrong: ['Seulement du travail, en ce moment.', 'Seulement au travail, dans ce moment.', 'Seulement au travaille, en ce moment.'] },
          { speaker: 'them', text: 'Ha ha ! Cette crème, trois fois par jour.', pt: 'Ha, ha! Este creme, três vezes ao dia.' },
          { speaker: 'you', text: "Merci. La ____ m'a réveillé. À trois heures !", answer: 'démangeaison', wrong: ['démangeaisons', 'demande', 'dessin'], pt: 'Obrigado. A coceira me acordou. Às três!' },
          { speaker: 'them', text: 'Et surtout, ne vous grattez pas.', pt: 'E, principalmente, não se coce.' },
          { speaker: 'you', text: "Je ne peux pas m'en empêcher !", pt: 'Não consigo evitar!', wrong: ["Je ne peux pas me l'empêcher !", "Je ne peux pas m'en empêche !", "Je ne peut pas m'en empêcher !"] },
          { speaker: 'them', text: 'Alors, mettez des gants. Ou un lémurien sur les mains !', pt: 'Então ponha luvas. Ou um lêmure nas mãos!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Zafy, le lémurien qui vole les accents, est assis sur ton bus.',
      scenePt: 'O Zafy, o lêmure que rouba sotaques, está sentado no seu micro-ônibus.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Oh là là, quelle belle voiture ! Je la prends.', pt: 'Uau, que carro bonito! Vou ficar com ele.' },
        { speaker: 'you', text: "Eh ! C'est mon bus ! Tu parles ?", pt: 'Ei! É o meu micro-ônibus! Você fala?', wrong: ["Eh ! C'est ma bus ! Tu parles ?", "Eh ! C'est mon bus ! Tu parle ?", 'Eh ! Ce mon bus ! Tu parles ?'] },
        { speaker: 'them', text: "Je parle comme toi, comme lui, comme tout le monde. J'ai volé cent accents !", pt: 'Falo como você, como ele, como todo mundo. Roubei cem sotaques!' },
        { speaker: 'you', text: '____, ma mangue a disparu. Une idée ?', answer: 'Curieusement', wrong: ['Violemment', 'Énormément', 'Prudemment'], pt: 'Curiosamente, a minha manga sumiu. Alguma ideia?' },
        { speaker: 'them', text: 'Une mangue ? Quelle mangue ? Burp.', pt: 'Uma manga? Que manga? Burp.' },
        { speaker: 'you', text: "Il y a des ____ dans mon café ! C'est toi, le voleur !", answer: 'poils', wrong: ['poil', 'poids', 'points'], pt: 'Tem pelos no meu café! O ladrão é você!' },
        { speaker: 'them', text: "C'est pas moi ! C'est ma cousine.", pt: 'Não fui eu! Foi a minha prima.' },
        { speaker: 'you', text: 'Et ma casquette, sur ta tête ?', pt: 'E o meu boné, na sua cabeça?', wrong: ['Et mon casquette, sur ta tête ?', 'Et ma casquette, sur ton tête ?', 'Et ma casquette, sous ta tête ?'] },
        { speaker: 'them', text: 'Elle me va mieux. Allez, on fait un échange.', pt: 'Fica melhor em mim. Vamos fazer uma troca.' },
        { speaker: 'you', text: "Mon bureau, c'est ce ____. Tu veux l'essayer ?", answer: 'hamac', wrong: ['hamacs', 'hache', 'chameau'], pt: 'O meu escritório é esta rede. Quer experimentar?' },
        { speaker: 'them', text: 'Hmm, confortable ! Et toi, tu dors où ?', pt: 'Hum, confortável! E você, dorme onde?' },
        { speaker: 'you', text: "Le ____ est assis dans mon hamac. C'est ça, ma vie ?", answer: 'lémurien', wrong: ['lémuriens', 'lettre', 'légume'], pt: 'O lêmure está sentado na minha rede. É essa a minha vida?' },
        { speaker: 'them', text: "Oui, et c'est chouette ! Donne-moi un mot nouveau.", pt: 'É, e é legal! Me dê uma palavra nova.' },
        { speaker: 'you', text: '« Saudade ». Il est à toi.', pt: '"Saudade". É sua.', wrong: ['« Saudade ». Il est de toi.', '« Saudade ». Il est à te.', '« Saudade ». Il a à toi.'] },
        { speaker: 'them', text: 'Sau-da-de... Celui-là, je le garde. Tiens, ta casquette.', pt: 'Sau-da-de... Essa eu vou guardar. Tome, o seu boné.' },
        { speaker: 'you', text: 'Merci ! Fais-moi un ____ !', answer: 'câlin', wrong: ['câlins', 'camion', 'cabine'], pt: 'Obrigado! Me dê um abraço!' },
        { speaker: 'them', text: 'Un seul. Et je garde la mangue.', pt: 'Só um. E fico com a manga.' },
      ],
    },
    {
      scene: "Zafy t'enseigne l'art de ne rien faire, dans un hamac.",
      scenePt: 'O Zafy ensina a você a arte de não fazer nada, numa rede.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Première leçon : ferme les yeux.', pt: 'Primeira lição: feche os olhos.' },
        { speaker: 'you', text: "D'accord. Voilà, je ne vois plus rien.", pt: 'Certo. Pronto, não vejo mais nada.', wrong: ["D'accord. Voilà, je ne vois plus riens.", "D'accord. Voilà, je ne voir plus rien.", "D'accord. Voilà, je ne vois pas plus rien."] },
        { speaker: 'them', text: 'Très bien ! Tu es doué. Deuxième leçon ?', pt: 'Muito bem! Você leva jeito. Segunda lição?' },
        { speaker: 'you', text: 'La ____ est obligatoire.', answer: 'sieste', wrong: ['siestes', 'siècle', 'siège'], pt: 'A soneca é obrigatória.' },
        { speaker: 'them', text: 'Et la troisième : on mange. Bouge la main... lentement.', pt: 'E a terceira: a gente come. Mexa a mão... devagar.' },
        { speaker: 'you', text: 'La ____ de la mangue est orange. Hmm !', answer: 'chair', wrong: ['chairs', 'chaîne', 'chaise'], pt: 'A polpa da manga é laranja. Hum!' },
        { speaker: 'them', text: 'Tu as bougé trop vite ! Zéro.', pt: 'Você se mexeu rápido demais! Zero.' },
        { speaker: 'you', text: "Le ____ des vagues m'endort. C'est mieux ?", answer: 'mouvement', wrong: ['mouvements', 'moment', 'modèle'], pt: 'O movimento das ondas me dá sono. Está melhor?' },
        { speaker: 'them', text: "Beaucoup mieux. Ton chef t'appelle, tu réponds ?", pt: 'Muito melhor. O seu chefe liga, você atende?' },
        { speaker: 'you', text: "Je n'ai pas de chef. J'ai un bus.", pt: 'Não tenho chefe. Tenho um micro-ônibus.', wrong: ["Je n'ai pas un chef de. J'ai un bus.", "Je n'ai pas de chef. Je suis un bus.", "Je n'ai pas du chef. J'ai une bus."] },
        { speaker: 'them', text: 'Magnifique ! Et demain, tu fais quoi ?', pt: 'Magnífico! E amanhã, você faz o quê?' },
        { speaker: 'you', text: 'Demain, je monte sur un volcan.', pt: 'Amanhã, vou subir num vulcão.', wrong: ['Demain, je monter sur un volcan.', 'Demain, je monte sous un volcan.', 'Demain, je monte sur une volcan.'] },
        { speaker: 'them', text: 'Un volcan ? Quelle horreur ! Le travail te reprend.', pt: 'Um vulcão? Que horror! O trabalho está pegando você de novo.' },
        { speaker: 'you', text: "Je suis ____ en vacances. Demain, c'est fini.", answer: 'paresseux', wrong: ['paresseuse', 'paresseuses', 'pareil'], pt: 'Sou preguiçoso nas férias. Amanhã, acabou.' },
        { speaker: 'them', text: 'Alors, encore une heure. Pousse-toi, je viens.', pt: 'Então, mais uma hora. Chegue para lá, vou entrar.' },
        { speaker: 'you', text: "Un ____ vaut mieux qu'un médicament. Eh, tu es doux !", answer: 'câlin', wrong: ['câlins', 'camion', 'cabine'], pt: 'Um abraço vale mais que um remédio. Ei, você é macio!' },
        { speaker: 'them', text: "Ne le dis à personne. J'ai une réputation.", pt: 'Não conte a ninguém. Tenho uma reputação.' },
      ],
    },
    {
      scene: "La nuit, Zafy organise un grand jeu d'accents avec les animaux de la forêt.",
      scenePt: 'À noite, o Zafy organiza um grande jogo de sotaques com os animais da floresta.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Silence ! Le concours commence. À toi, le voyageur !', pt: 'Silêncio! O concurso vai começar. Sua vez, viajante!' },
        { speaker: 'you', text: "Moi ? Je n'ai que mon accent brésilien.", pt: 'Eu? Só tenho o meu sotaque brasileiro.', wrong: ["Moi ? J'ai que n'ai mon accent brésilien.", "Moi ? Je n'ai que mon accident brésilien.", "Moi ? Je n'ai que ma accent brésilien."] },
        { speaker: 'them', text: "Fais l'accent du Québec !", pt: 'Faça o sotaque do Quebec!' },
        { speaker: 'you', text: "Euh... « C'est l'fun en masse ! »", pt: 'É... "É divertido demais!"', wrong: ["Euh... « C'est la fun en masse ! »", "Euh... « C'est l'fin en masse ! »", "Euh... « C'est l'fun en messe ! »"] },
        { speaker: 'them', text: 'Pas mal ! Le crabe applaudit... avec une patte.', pt: 'Nada mal! O caranguejo está aplaudindo... com uma pata.' },
        { speaker: 'you', text: 'Le crabe a perdu une ____. Bravo, le crabe !', answer: 'patte', wrong: ['pattes', 'page', 'patin'], pt: 'O caranguejo perdeu uma pata. Parabéns, caranguejo!' },
        { speaker: 'them', text: 'À moi ! Écoute : Paris, Dakar, La Réunion, en une phrase !', pt: 'Minha vez! Escute: Paris, Dacar, Reunião, numa frase só!' },
        { speaker: 'you', text: "C'est ____ bon ! Comment tu fais ?", answer: 'drôlement', wrong: ['récemment', 'jadis', 'brusquement'], pt: 'É bom pra caramba! Como você faz?' },
        { speaker: 'them', text: "J'écoute. Je me cache et j'écoute. Tu peux le faire aussi.", pt: 'Eu escuto. Eu me escondo e escuto. Você também consegue.' },
        { speaker: 'you', text: 'Mais moi, je ne sais pas sauter dans les arbres.', pt: 'Mas eu não sei pular nas árvores.', wrong: ['Mais moi, je ne sais pas saute dans les arbres.', 'Mais moi, je ne connais pas sauter dans les arbres.', 'Mais moi, je ne sais pas sauter dans les arbre.'] },
        { speaker: 'them', text: "Ha ha ! L'oreille n'a pas besoin de bondir.", pt: 'Ha, ha! O ouvido não precisa saltar.' },
        { speaker: 'you', text: "C'est une espèce ____. Je parle de ton humour !", answer: 'endémique', wrong: ['endémiques', 'ennemi', 'énorme'], pt: 'É uma espécie endêmica. Estou falando do seu humor!' },
        { speaker: 'them', text: 'Très drôle. Le gagnant est... moi !', pt: 'Muito engraçado. O vencedor é... eu!' },
        { speaker: 'you', text: 'Encore ? Et le deuxième prix ?', pt: 'De novo? E o segundo prêmio?', wrong: ['Encore ? Et la deuxième prix ?', 'Encore ? Et le deuxième pris ?', 'Encore ? Et le deux prix ?'] },
        { speaker: 'them', text: 'Une banane. Un peu mangée.', pt: 'Uma banana. Um pouco comida.' },
        { speaker: 'you', text: "Merci, champion. C'est un grand honneur.", pt: 'Obrigado, campeão. É uma grande honra.', wrong: ["Merci, champion. C'est une grande honneur.", "Merci, champignon. C'est un grand honneur.", "Merci, champion. C'est un grand horreur."] },
        { speaker: 'them', text: "Et toi, garde ton accent. C'est le seul que je n'arrive pas à voler !", pt: 'E você, guarde o seu sotaque. É o único que não consigo roubar!' },
      ],
    },
  ],
}
