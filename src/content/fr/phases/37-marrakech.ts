import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 37: Marrakech. Jemaa el-Fna square: storytellers, snake charmers, juice stalls, tricks and
// jokes.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:13'].boss

export const phase37: Phase = {
  id: 'fr:b1:13',
  number: 37,
  cefr: 'B1',
  city: 'Marrakech',
  region: 'Marrocos',
  arrival: 'De dia, a praça é um estacionamento de suco de laranja. Quando o sol cai, vira um circo sem lona, e todo mundo quer a sua atenção.',
  senses: [
    s('charmer', 'verb', {
      definition: "plaire beaucoup à quelqu'un",
      definitionPt: 'agradar muito a alguém',
      translationPt: 'encantar', english: 'to charm', topics: ['actions', 'feelings'],
      synonyms: { séduire: 'seduzir' },
      examples: [
        x('Cette ville me ____.', 'charme', 'Esta cidade me encanta.'),
        x('Il ____ tout le monde avec ses histoires.', 'charme', 'Ele encanta todo mundo com as suas histórias.'),
        x('Elle nous a ____ en deux minutes.', 'charmés', 'Ela nos encantou em dois minutos.', 'pc'),
      ],
      explanation: {
        lead: '**Charmer** é encantar: gente, público ou serpente.',
        blocks: [
          block('O adjetivo', 'Elogio educado.', [
            ["c'est **charmant** !", 'é encantador!'],
          ]),
        ],
      },
    }),
    s('hypnotiser', 'verb', {
      definition: "endormir quelqu'un par le regard ou la voix",
      definitionPt: 'adormecer alguém pelo olhar ou pela voz',
      translationPt: 'hipnotizar', english: 'to hypnotize', topics: ['actions'],
      examples: [
        x('La flûte ____ le public.', 'hypnotise', 'A flauta hipnotiza o público.'),
        x('Il a ____ une poule !', 'hypnotisé', 'Ele hipnotizou uma galinha!', 'pc'),
        x("Ne le regarde pas, il va t'____.", 'hypnotiser', 'Não olhe para ele, vai hipnotizar você.', 'inf'),
      ],
      explanation: {
        lead: 'O **"h"** é mudo, e o "y" soa "i": "ipnotizê".',
        blocks: [
          block('Vidrado', 'No celular, por exemplo.', [
            ['**hypnotisé** par son téléphone', 'hipnotizado pelo celular'],
          ]),
        ],
      },
    }),
    s('mendier', 'verb', {
      definition: "demander de l'argent dans la rue",
      definitionPt: 'pedir dinheiro na rua',
      translationPt: 'mendigar', english: 'to beg', topics: ['actions', 'money'],
      examples: [
        x('Un vieil homme ____ près de la porte.', 'mendie', 'Um velho mendiga perto da porta.'),
        x('Ce singe ____ mieux que moi.', 'mendie', 'Este macaco mendiga melhor do que eu.'),
        x('Personne ne devrait ____ pour manger.', 'mendier', 'Ninguém deveria mendigar para comer.', 'inf'),
      ],
      explanation: {
        lead: 'Quem pede é **un mendiant**, **une mendiante**.',
        blocks: [
          block('Pedir esmola', 'Outra maneira.', [
            ['faire la **manche**', 'pedir dinheiro na rua'],
          ]),
        ],
      },
    }),
    s('arnaquer', 'verb', {
      definition: 'faire payer trop cher ou voler par la ruse',
      definitionPt: 'fazer pagar caro demais ou roubar com malícia',
      translationPt: 'dar golpe, enganar', english: 'to scam', topics: ['actions', 'money'],
      examples: [
        x("Ce taxi m'a ____ !", 'arnaqué', 'Este táxi me passou a perna!', 'pc'),
        x('Il ____ les touristes pressés.', 'arnaque', 'Ele engana os turistas apressados.'),
        x('On ne se laisse pas ____.', 'arnaquer', 'A gente não se deixa enganar.', 'inf'),
      ],
      explanation: {
        lead: 'Falado e muito útil. Mais educado: **tromper**.',
        blocks: [
          block('Para reclamar', 'Na hora da conta.', [
            ["c'est du **vol** !", 'isso é um roubo!'],
          ]),
        ],
      },
    }),
    s('exagérer', 'verb', {
      definition: 'dire plus que la vérité ; aussi, aller trop loin',
      definitionPt: 'dizer mais que a verdade; também, passar da conta',
      translationPt: 'exagerar', english: 'to exaggerate', topics: ['actions', 'communication'],
      examples: [
        x('Tu ____, comme toujours.', 'exagères', 'Você exagera, como sempre.'),
        x('Il a un peu ____ son histoire.', 'exagéré', 'Ele exagerou um pouco a história.', 'pc'),
        x('Sans ____, il a cent chats.', 'exagérer', 'Sem exagero, ele tem cem gatos.', 'inf'),
      ],
      explanation: {
        lead: 'Sozinho, vira bronca: **tu exagères !**, "você passou da conta!".',
        blocks: [
          block('Que folga!', 'Quando alguém abusa.', [
            ['là, tu **exagères** !', 'aí você passou da conta!'],
          ]),
        ],
      },
    }),
    s('amuser', 'verb', {
      definition: 'faire rire ou faire passer un bon moment',
      definitionPt: 'fazer rir ou fazer passar um bom momento',
      translationPt: 'divertir', english: 'to amuse', topics: ['actions', 'feelings'],
      antonym: ['ennuyer', 'entediar'],
      examples: [
        x('Ce clown ____ les petits.', 'amuse', 'Este palhaço diverte os pequenos.'),
        x("Ta blague m'a bien ____.", 'amusé', 'A sua piada me divertiu muito.', 'pc'),
        x("Les enfants s'____ sur la place.", 'amusent', 'As crianças se divertem na praça.'),
      ],
      explanation: {
        lead: 'Com "se": **s\'amuser**, "divertir-se".',
        blocks: [
          block('Que divertido', 'Atenção ao sentido.', [
            ["c'est **amusant** !", 'é divertido!'],
          ]),
        ],
      },
    }),
    s('cracher', 'verb', {
      definition: 'jeter un liquide par la bouche',
      definitionPt: 'lançar um líquido pela boca',
      translationPt: 'cuspir', english: 'to spit', topics: ['actions'],
      examples: [
        x('Il ____ du feu !', 'crache', 'Ele cospe fogo!'),
        x('Le bébé a ____ sa soupe.', 'craché', 'O bebê cuspiu a sopa.', 'pc'),
        x('Il est interdit de ____ par terre.', 'cracher', 'É proibido cuspir no chão.', 'inf'),
      ],
      explanation: {
        lead: 'Quem faz isso com fogo é **un cracheur de feu**.',
        blocks: [
          block('Cara de um', 'Focinho do outro.', [
            ["c'est son père tout **craché**", 'é a cara do pai'],
          ]),
        ],
      },
    }),
    s('tricher', 'verb', {
      definition: "ne pas respecter les règles d'un jeu",
      definitionPt: 'não respeitar as regras de um jogo',
      translationPt: 'trapacear, colar', english: 'to cheat', topics: ['actions', 'hobbies'],
      examples: [
        x("Tu ____, j'ai vu la carte !", 'triches', 'Você está trapaceando, eu vi a carta!'),
        x("Il a ____ à l'examen.", 'triché', 'Ele colou na prova.', 'pc'),
        x('On ne gagne rien à ____.', 'tricher', 'Não se ganha nada trapaceando.', 'inf'),
      ],
      explanation: {
        lead: 'No jogo e na prova: "colar" também é **tricher**.',
        blocks: [
          block('O trapaceiro', 'Para acusar o cunhado.', [
            ['**tricheur** !', 'trapaceiro!'],
          ]),
        ],
      },
    }),
    s('distraire', 'verb', {
      definition: "occuper l'esprit d'une façon agréable, ou le détourner",
      definitionPt: 'ocupar a mente de um jeito agradável, ou desviá-la',
      translationPt: 'distrair', english: 'to distract', topics: ['actions'],
      examples: [
        x('La musique me ____ du bruit.', 'distrait', 'A música me distrai do barulho.'),
        x("Il t'a ____, et ta montre a disparu.", 'distrait', 'Ele distraiu você, e o seu relógio sumiu.', 'pc'),
        x('Ce film va nous ____.', 'distraire', 'Este filme vai nos distrair.', 'inf'),
      ],
      explanation: {
        lead: '**Distrait** é também o adjetivo: a pessoa no mundo da lua.',
        blocks: [
          block('Lazer', 'O nome.', [
            ['les **distractions**', 'as distrações, o lazer'],
          ]),
        ],
      },
    }),
    s('bavarder', 'verb', {
      definition: 'parler longtemps, sans sujet important',
      definitionPt: 'falar muito tempo, sem assunto importante',
      translationPt: 'bater papo, tagarelar', english: 'to chat', topics: ['actions', 'communication'],
      examples: [
        x('Les marchands ____ entre eux.', 'bavardent', 'Os vendedores batem papo entre si.'),
        x("On a ____ jusqu'à minuit.", 'bavardé', 'A gente bateu papo até meia-noite.', 'pc'),
        x('Arrêtez de ____ !', 'bavarder', 'Parem de tagarelar!', 'inf'),
      ],
      explanation: {
        lead: 'Na escola, é a bronca mais ouvida da França.',
        blocks: [
          block('Falador', 'Com carinho ou sem.', [
            ['quelle **bavarde** !', 'que tagarela!'],
          ]),
        ],
      },
    }),
    s('conter', 'verb', {
      definition: 'dire une histoire à la manière des anciens',
      definitionPt: 'dizer uma história à maneira dos antigos',
      translationPt: 'contar, narrar', english: 'to tell', topics: ['actions', 'communication'],
      synonyms: { raconter: 'contar' },
      examples: [
        x("Il ____ la légende d'une princesse.", 'conte', 'Ele narra a lenda de uma princesa.'),
        x("On m'a ____ cette histoire à Fez.", 'conté', 'Contaram-me esta história em Fez.', 'pc'),
        x('Elle sait ____ comme personne.', 'conter', 'Ela sabe narrar como ninguém.', 'inf'),
      ],
      explanation: {
        lead: '**Conter** é literário. No dia a dia, use **raconter**.',
        blocks: [
          block('Contar história ou números', 'Soam iguais.', [
            ['**conter** une histoire', 'narrar uma história'],
            ["**compter** jusqu'à dix", 'contar até dez'],
          ]),
        ],
      },
    }),
    s('énormément', 'adverb', {
      definition: 'beaucoup, beaucoup',
      definitionPt: 'muito, muito',
      translationPt: 'muitíssimo, demais', english: 'tremendously', topics: ['descriptions'],
      examples: [
        x("J'ai ____ ri.", 'énormément', 'Eu ri demais.', 'pc', { wrong: ['jadis', 'étroitement', 'récemment'] }),
        x('Il y a ____ de monde ce soir.', 'énormément', 'Tem gente demais esta noite.', 'p', { wrong: ['étroitement', 'sitôt', 'jadis'] }),
        x('Ça me plaît ____ !', 'énormément', 'Isso me agrada muitíssimo!', 'p', { wrong: ['étroitement', 'jadis', 'récemment'] }),
      ],
      explanation: {
        lead: '**Énormément de** + nome: muito de alguma coisa.',
        blocks: [
          block('Do menor ao maior', 'A escada do "muito".', [
            ['**beaucoup**', 'muito'],
            ['**énormément**', 'muitíssimo'],
          ]),
        ],
      },
    }),
    s('charmeur', 'noun', {
      definition: 'personne qui sait plaire, ou qui fait danser les serpents',
      definitionPt: 'pessoa que sabe agradar, ou que faz as serpentes dançarem',
      translationPt: 'encantador', english: 'charmer', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ de serpents veut une photo payante.', 'charmeur', 'O encantador de serpentes quer uma foto paga.'),
        x('Ton oncle est un ____.', 'charmeur', 'O seu tio é um sedutor.'),
        x('Les ____ jouent de la flûte.', 'charmeurs', 'Os encantadores tocam flauta.'),
      ],
      explanation: {
        lead: 'Feminino **charmeuse**. Também é adjetivo: **un sourire charmeur**.',
        blocks: [
          block('Sorriso', 'Para os distraídos.', [
            ['un sourire **charmeur**', 'um sorriso sedutor'],
          ]),
        ],
      },
    }),
    s('conteur', 'noun', {
      definition: 'personne qui raconte des histoires au public',
      definitionPt: 'pessoa que narra histórias ao público',
      translationPt: 'contador de histórias', english: 'storyteller', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ parle avec les mains.', 'conteur', 'O contador de histórias fala com as mãos.'),
        x("On s'assoit autour du ____.", 'conteur', 'A gente se senta em volta do contador de histórias.'),
        x('Les vieux ____ ne lisent jamais.', 'conteurs', 'Os velhos contadores de histórias nunca leem.'),
      ],
      explanation: {
        lead: 'Feminino **conteuse**. O da luz, que soa igual, é **le compteur**.',
        blocks: [
          block('Mesmo som', 'Histórias ou quilômetros.', [
            ['un **conteur**', 'um contador de histórias'],
            ['un **compteur**', 'um medidor'],
          ]),
        ],
      },
    }),
    s('acrobate', 'noun', {
      definition: "artiste qui saute et tourne en l'air",
      definitionPt: 'artista que pula e gira no ar',
      translationPt: 'acrobata', english: 'acrobat', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Les ____ font une tour humaine.', 'acrobates', 'Os acrobatas fazem uma torre humana.'),
        x('Un ____ saute sur les mains.', 'acrobate', 'Um acrobata salta sobre as mãos.'),
        x("Cette ____ n'a peur de rien.", 'acrobate', 'Esta acrobata não tem medo de nada.'),
      ],
      explanation: {
        lead: '**Un** ou **une acrobate**: o nome não muda.',
        blocks: [
          block('O que ela faz', 'No plural.', [
            ['des **acrobaties**', 'acrobacias'],
          ]),
        ],
      },
    }),
    s('flûte', 'noun', {
      definition: "instrument où l'on souffle",
      definitionPt: 'instrumento em que se sopra',
      translationPt: 'flauta', english: 'flute', gender: 'f', topics: ['music'],
      examples: [
        x('Le serpent suit la ____ des yeux.', 'flûte', 'A serpente segue a flauta com os olhos.'),
        x("Elle joue de la ____ depuis l'école.", 'flûte', 'Ela toca flauta desde a escola.'),
        x("Sa ____ est en bois d'abricot.", 'flûte', 'A flauta dele é de madeira de damasco.'),
      ],
      explanation: {
        lead: '**Flûte !** é também um "puxa!" bem-comportado.',
        blocks: [
          block('Taça', 'Na festa.', [
            ['une **flûte** de champagne', 'uma taça de champanhe'],
          ]),
        ],
      },
    }),
    s('singe', 'noun', {
      definition: "animal malin qui ressemble à l'homme",
      definitionPt: 'animal esperto que se parece com o homem',
      translationPt: 'macaco', english: 'monkey', gender: 'm', topics: ['animals'],
      examples: [
        x("Le ____ m'a pris mes lunettes.", 'singe', 'O macaco pegou os meus óculos.', 'pc'),
        x('Ce ____ porte une petite veste.', 'singe', 'Este macaco usa um paletozinho.'),
        x('Les ____ vivent dans la montagne.', 'singes', 'Os macacos vivem na montanha.'),
      ],
      explanation: {
        lead: 'Um provérbio: macaco velho não aprende a fazer caretas.',
        blocks: [
          block('Macaco velho', 'Já sabe tudo.', [
            ["ce n'est pas à un vieux **singe** qu'on apprend à faire la grimace", 'macaco velho não mete a mão em cumbuca'],
          ]),
        ],
      },
    }),
    s('olive', 'noun', {
      definition: "petit fruit vert ou noir qui donne de l'huile",
      definitionPt: 'frutinha verde ou preta que dá azeite',
      translationPt: 'azeitona', english: 'olive', gender: 'f', topics: ['food'],
      examples: [
        x("Des montagnes d'____ !", 'olives', 'Montanhas de azeitonas!'),
        x("Encore une ____, et j'arrête.", 'olive', 'Só mais uma azeitona, e eu paro.'),
        x('Il goûte une ____ à chaque étal.', 'olive', 'Ele prova uma azeitona em cada barraca.'),
      ],
      explanation: {
        lead: '**Huile d\'olive** é o azeite: "óleo de azeitona".',
        blocks: [
          block('Azeite', 'Sem palavra própria.', [
            ["de l'huile d'**olive**", 'azeite de oliva'],
          ]),
        ],
      },
    }),
    s('brochette', 'noun', {
      definition: 'morceaux de viande sur un petit bâton, cuits au feu',
      definitionPt: 'pedaços de carne num palitinho, assados no fogo',
      translationPt: 'espetinho', english: 'skewer', gender: 'f', topics: ['food'],
      examples: [
        x("Trois ____ et une salade, s'il vous plaît.", 'brochettes', 'Três espetinhos e uma salada, por favor.'),
        x('La ____ de poulet est délicieuse.', 'brochette', 'O espetinho de frango está delicioso.'),
        x('Tiens, une ____ pour la route.', 'brochette', 'Tome, um espetinho para a viagem.', 'i'),
      ],
      explanation: {
        lead: 'O diminutivo **-ette** de **broche**, o espeto.',
        blocks: [
          block('Broche também', 'No vestido.', [
            ['une **broche** en or', 'um broche de ouro'],
          ]),
        ],
      },
    }),
    s('étal', 'noun', {
      definition: "table où l'on vend au marché",
      definitionPt: 'mesa em que se vende na feira',
      translationPt: 'banca, barraca', english: 'stall', gender: 'm', topics: ['money'],
      examples: [
        x("L'____ numéro 32 est le meilleur.", 'étal', 'A banca número 32 é a melhor.'),
        x("Le soir, cent ____ ouvrent d'un coup.", 'étals', 'À noite, cem bancas abrem de uma vez.'),
        x('Il décore son ____ avec des oranges.', 'étal', 'Ele decora a sua banca com laranjas.'),
      ],
      explanation: {
        lead: 'Exceção: plural **étals**, e não "étaux".',
        blocks: [
          block('Exceções em -als', 'Turma pequena.', [
            ['des ét**als**, des festiv**als**', 'bancas, festivais'],
          ]),
        ],
      },
    }),
    s('poignard', 'noun', {
      definition: 'petit couteau pointu pour se battre',
      definitionPt: 'faca pequena e pontuda para lutar',
      translationPt: 'punhal', english: 'dagger', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Ce ____ brillait dans une vitrine.', 'poignard', 'Este punhal brilhava numa vitrine.', 'im'),
        x('Il avale un ____ devant nous !', 'poignard', 'Ele engole um punhal na nossa frente!'),
        x('Les ____ du magicien sont faux.', 'poignards', 'Os punhais do mágico são falsos.'),
      ],
      explanation: {
        lead: 'De **poing**, "punho", como **poignée**.',
        blocks: [
          block('Pelas costas', 'Traição.', [
            ['un coup de **poignard** dans le dos', 'uma punhalada nas costas'],
          ]),
        ],
      },
    }),
    s('miroir', 'noun', {
      definition: "verre où l'on se voit",
      definitionPt: 'vidro em que a gente se vê',
      translationPt: 'espelho', english: 'mirror', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ est encadré de cuivre.', 'miroir', 'O espelho tem moldura de cobre.'),
        x('Regarde-toi dans le ____, avec ce chapeau !', 'miroir', 'Olhe-se no espelho com esse chapéu!', 'i'),
        x('Les ____ agrandissent la boutique.', 'miroirs', 'Os espelhos aumentam a loja.'),
      ],
      explanation: {
        lead: 'Cuidado: o do carro é **le rétroviseur**.',
        blocks: [
          block('Espelho, espelho meu', 'O conto.', [
            ['**miroir**, mon beau miroir', 'espelho, espelho meu'],
          ]),
        ],
      },
    }),
    s('fortune', 'noun', {
      definition: "très grande quantité d'argent",
      definitionPt: 'quantidade muito grande de dinheiro',
      translationPt: 'fortuna', english: 'fortune', gender: 'f', topics: ['money'],
      examples: [
        x('Ce tapis vaut une ____.', 'fortune', 'Este tapete vale uma fortuna.'),
        x('Il a fait ____ avec des oranges.', 'fortune', 'Ele fez fortuna com laranjas.', 'pc'),
        x('Elle a perdu sa ____ au jeu.', 'fortune', 'Ela perdeu a fortuna no jogo.', 'pc'),
      ],
      explanation: {
        lead: '**De fortune** é o contrário do luxo: improvisado.',
        blocks: [
          block('Improvisado', 'Falso rico.', [
            ['un lit de **fortune**', 'uma cama improvisada'],
          ]),
        ],
      },
    }),
    s('potion', 'noun', {
      definition: 'boisson magique, ou médicament à boire',
      definitionPt: 'bebida mágica, ou remédio de beber',
      translationPt: 'poção', english: 'potion', gender: 'f', topics: ['home'],
      examples: [
        x('Cette ____ soigne tout, dit-il.', 'potion', 'Esta poção cura tudo, diz ele.'),
        x('Ta ____ a un goût de chaussette.', 'potion', 'A sua poção tem gosto de meia.'),
        x('Il vend des ____ de toutes les couleurs.', 'potions', 'Ele vende poções de todas as cores.'),
      ],
      explanation: {
        lead: 'A do Astérix é a mais famosa da França.',
        blocks: [
          block('O gaulês', 'E a sua bebida.', [
            ['la **potion** magique', 'a poção mágica'],
          ]),
        ],
      },
    }),
    s('remède', 'noun', {
      definition: 'ce qui guérit une maladie',
      definitionPt: 'o que cura uma doença',
      translationPt: 'remédio', english: 'remedy', gender: 'm', topics: ['home'],
      examples: [
        x("C'est un vieux ____ de famille.", 'remède', 'É um velho remédio de família.'),
        x("Il n'y a pas de ____ contre l'amour.", 'remède', 'Não há remédio contra o amor.'),
        x('Les ____ de ma tante font peur.', 'remèdes', 'Os remédios da minha tia dão medo.'),
      ],
      explanation: {
        lead: '**Remède** é caseiro ou figurado. Na farmácia: **un médicament**.',
        blocks: [
          block('Farmácia ou avó', 'Escolha a palavra.', [
            ['un **médicament**', 'um remédio de farmácia'],
            ['un **remède** de grand-mère', 'um remédio caseiro'],
          ]),
        ],
      },
    }),
    s('guérisseur', 'noun', {
      definition: 'personne qui soigne sans être médecin',
      definitionPt: 'pessoa que cura sem ser médico',
      translationPt: 'curandeiro', english: 'healer', gender: 'm', topics: ['people', 'home'],
      examples: [
        x('Le ____ vend des herbes et des dents.', 'guérisseur', 'O curandeiro vende ervas e dentes.'),
        x('Ma voisine va chez un ____.', 'guérisseur', 'A minha vizinha vai a um curandeiro.'),
        x('Les ____ connaissent les plantes.', 'guérisseurs', 'Os curandeiros conhecem as plantas.'),
      ],
      explanation: {
        lead: 'De **guérir**, "curar" e "sarar". Feminino **guérisseuse**.',
        blocks: [
          block('Melhoras!', 'Do mesmo verbo.', [
            ['**guéris** vite !', 'melhore logo!'],
          ]),
        ],
      },
    }),
    s('arnaque', 'noun', {
      definition: 'vol par la ruse',
      definitionPt: 'roubo com malícia',
      translationPt: 'golpe, fraude', english: 'scam', gender: 'f', topics: ['money'],
      examples: [
        x("Trois euros l'olive ? C'est une ____ !", 'arnaque', 'Três euros a azeitona? É um golpe!'),
        x('Attention aux ____ en ligne.', 'arnaques', 'Cuidado com os golpes on-line.'),
        x('Son bracelet magique est une ____.', 'arnaque', 'A pulseira mágica dele é um golpe.'),
      ],
      explanation: {
        lead: 'Falado, mas até o jornal usa.',
        blocks: [
          block('Anúncio suspeito', 'Bom demais.', [
            ["ça sent l'**arnaque**", 'está com cara de golpe'],
          ]),
        ],
      },
    }),
    s('plaisanterie', 'noun', {
      definition: "chose qu'on dit pour rire",
      definitionPt: 'coisa que se diz para rir',
      translationPt: 'brincadeira, piada', english: 'joke', gender: 'f', topics: ['communication', 'feelings'],
      synonyms: { blague: 'piada' },
      examples: [
        x("Ce n'était qu'une ____.", 'plaisanterie', 'Era só uma brincadeira.', 'im'),
        x('Il ne comprend pas la ____.', 'plaisanterie', 'Ele não entende a brincadeira.'),
        x('Ses ____ font rire toute la place.', 'plaisanteries', 'As piadas dele fazem a praça inteira rir.'),
      ],
      explanation: {
        lead: 'De **plaisanter**, "brincar". Mais curta e falada: **une blague**.',
        blocks: [
          block('Sem brincadeira', 'Entre amigos.', [
            ['sans **blague** ?', 'sério mesmo?'],
          ]),
        ],
      },
    }),
    s('astuce', 'noun', {
      definition: 'petite idée intelligente qui aide',
      definitionPt: 'pequena ideia inteligente que ajuda',
      translationPt: 'dica, macete', english: 'trick', gender: 'f', topics: ['communication'],
      examples: [
        x("J'ai une ____ pour payer moins.", 'astuce', 'Tenho um macete para pagar menos.'),
        x("C'est quoi, l'____ ?", 'astuce', 'Qual é o macete?'),
        x('Ses ____ sont sur Internet.', 'astuces', 'As dicas dele estão na internet.'),
      ],
      explanation: {
        lead: '**Astuce** é o macete. A astúcia de raposa é **la ruse**.',
        blocks: [
          block('Esperto', 'O adjetivo.', [
            ["c'est **astucieux** !", 'que ideia boa!'],
          ]),
        ],
      },
    }),
    s('agité', 'adjective', {
      definition: 'qui bouge tout le temps',
      definitionPt: 'que se mexe o tempo todo',
      translationPt: 'agitado', english: 'restless', topics: ['descriptions', 'feelings'],
      antonym: ['calme', 'calmo'],
      examples: [
        x('Le singe est très ____ ce soir.', 'agité', 'O macaco está muito agitado esta noite.'),
        x('La mer est ____.', 'agitée', 'O mar está agitado.'),
        x("J'ai passé une nuit ____.", 'agitée', 'Passei uma noite agitada.', 'pc'),
      ],
      explanation: {
        lead: 'No fundo de alguns remédios: **agiter avant emploi**, "agite antes de usar".',
        blocks: [
          block('No rótulo', 'O verbo.', [
            ['**agiter** avant emploi', 'agitar antes de usar'],
          ]),
        ],
      },
    }),
    s('bruyant', 'adjective', {
      definition: 'qui fait beaucoup de bruit',
      definitionPt: 'que faz muito barulho',
      translationPt: 'barulhento', english: 'noisy', topics: ['descriptions'],
      antonym: ['silencieux', 'silencioso'],
      examples: [
        x("La place est ____ jusqu'à l'aube.", 'bruyante', 'A praça é barulhenta até o amanhecer.'),
        x('Quel quartier ____ !', 'bruyant', 'Que bairro barulhento!'),
        x('Mes voisins sont ____, mais gentils.', 'bruyants', 'Os meus vizinhos são barulhentos, mas gentis.'),
      ],
      explanation: {
        lead: 'De **bruit**, "barulho". Diga "brüi-iã".',
        blocks: [
          block('Do nome ao adjetivo', 'Troca "t" por "yant".', [
            ['du **bruit**', 'barulho'],
          ]),
        ],
      },
    }),
    s('joyeux', 'adjective', {
      definition: 'plein de joie',
      definitionPt: 'cheio de alegria',
      translationPt: 'alegre', english: 'joyful', topics: ['feelings', 'descriptions'],
      antonym: ['triste', 'triste'],
      examples: [
        x('Une foule ____ chante.', 'joyeuse', 'Uma multidão alegre canta.'),
        x("C'est un homme ____.", 'joyeux', 'É um homem alegre.'),
        x('____ anniversaire, Baraka !', 'Joyeux', 'Feliz aniversário, Baraka!'),
      ],
      explanation: {
        lead: '**-eux** vira **-euse**: **joyeux**, **joyeuse**.',
        blocks: [
          block('Votos', 'Nas festas.', [
            ['**joyeux** Noël !', 'feliz Natal!'],
          ]),
        ],
      },
    }),
    s('rusé', 'adjective', {
      definition: 'malin, qui sait tromper',
      definitionPt: 'esperto, que sabe enganar',
      translationPt: 'astuto', english: 'cunning', topics: ['descriptions', 'people'],
      antonym: ['naïf', 'ingênuo'],
      examples: [
        x('Il est ____ comme un renard.', 'rusé', 'Ele é astuto como uma raposa.'),
        x("Une marchande ____ m'a tout vendu.", 'rusée', 'Uma vendedora astuta me vendeu tudo.', 'pc'),
        x('Les singes sont plus ____ que nous.', 'rusés', 'Os macacos são mais astutos que nós.'),
      ],
      explanation: {
        lead: '**Rusé** tem uma pitada de malandragem; **malin** é só elogio.',
        blocks: [
          block('A raposa', 'Sempre ela.', [
            ['**rusé** comme un renard', 'astuto como uma raposa'],
          ]),
        ],
      },
    }),
    s('surprise', 'noun', {
      definition: "chose qu'on n'attendait pas",
      definitionPt: 'coisa que não se esperava',
      translationPt: 'surpresa', english: 'surprise', gender: 'f', topics: ['feelings'],
      examples: [
        x('Quelle bonne ____ !', 'surprise', 'Que boa surpresa!'),
        x('Il cache une ____ sous son chapeau.', 'surprise', 'Ele esconde uma surpresa debaixo do chapéu.'),
        x("J'adore les ____.", 'surprises', 'Adoro surpresas.'),
      ],
      explanation: {
        lead: '**Surprise** é o nome; surpreso é **surpris**.',
        blocks: [
          block('Surpreso', 'Sem o "-e".', [
            ['je suis **surpris**', 'estou surpreso'],
          ]),
        ],
      },
    }),
    s('habitude', 'noun', {
      definition: "ce qu'on fait souvent, presque sans penser",
      definitionPt: 'o que se faz com frequência, quase sem pensar',
      translationPt: 'hábito, costume', english: 'habit', gender: 'f', topics: ['time', 'actions'],
      examples: [
        x("C'est une vieille ____.", 'habitude', 'É um velho hábito.'),
        x("Comme d'____, il est en retard.", 'habitude', 'Como de costume, ele está atrasado.'),
        x("J'ai l'____ de me lever tôt.", 'habitude', 'Tenho o costume de me levantar cedo.'),
      ],
      explanation: {
        lead: "No café onde já conhecem você: **comme d'habitude**.",
        blocks: [
          block('O de sempre', 'Ao garçom.', [
            ["comme d'**habitude**, s'il vous plaît", 'o de sempre, por favor'],
          ]),
        ],
      },
    }),
    s('parole', 'noun', {
      definition: "ce qu'on dit ; aussi, promesse",
      definitionPt: 'o que se diz; também, promessa',
      translationPt: 'palavra, fala', english: 'word', gender: 'f', topics: ['communication'],
      examples: [
        x('Je te donne ma ____.', 'parole', 'Dou a você a minha palavra.'),
        x('Il a pris la ____ devant tous.', 'parole', 'Ele tomou a palavra diante de todos.', 'pc'),
        x('Tu connais les ____ de cette chanson ?', 'paroles', 'Você conhece a letra desta música?'),
      ],
      explanation: {
        lead: '**Parole** é a fala; **mot** é a palavra escrita, do dicionário.',
        blocks: [
          block('Duas palavras', 'Falada ou escrita.', [
            ['la **parole**', 'a palavra falada, a promessa'],
            ['un **mot** difficile', 'uma palavra difícil'],
          ]),
        ],
      },
    }),
    s('centre', 'noun', {
      definition: "milieu, ou partie principale d'une ville",
      definitionPt: 'meio, ou parte principal de uma cidade',
      translationPt: 'centro', english: 'center', gender: 'm', topics: ['places'],
      examples: [
        x('La place est au ____ de la vie.', 'centre', 'A praça fica no centro da vida.'),
        x('On va dans le ____ à pied.', 'centre', 'A gente vai ao centro a pé.'),
        x('Il y a des ____ commerciaux partout.', 'centres', 'Tem centros comerciais por toda parte.'),
      ],
      explanation: {
        lead: 'Centro da cidade: **le centre-ville**.',
        blocks: [
          block('Compras', 'O shopping.', [
            ['un **centre** commercial', 'um shopping'],
          ]),
        ],
      },
    }),
    s('soirée', 'noun', {
      definition: 'temps entre la fin du jour et la nuit ; aussi, fête',
      definitionPt: 'tempo entre o fim do dia e a noite; também, festa',
      translationPt: 'noite, festa', english: 'evening', gender: 'f', topics: ['time'],
      examples: [
        x('Bonne ____ à tous !', 'soirée', 'Boa noite a todos!'),
        x('La ____ commence avec les tambours.', 'soirée', 'A noite começa com os tambores.'),
        x('Elle organise des ____ chez elle.', 'soirées', 'Ela organiza festas em casa.'),
      ],
      explanation: {
        lead: '**Soir** é o momento; **soirée**, o tempo que dura.',
        blocks: [
          block('Pares iguais', 'O "-ée" que dura.', [
            ['le **jour**, la **journée**', 'o dia, o dia inteiro'],
            ['le **soir**, la **soirée**', 'a noite, a noite inteira'],
          ]),
        ],
      },
    }),
    s('illusion', 'noun', {
      definition: "chose qu'on croit voir, mais qui est fausse",
      definitionPt: 'coisa que se acredita ver, mas que é falsa',
      translationPt: 'ilusão', english: 'illusion', gender: 'f', topics: ['descriptions'],
      examples: [
        x("C'est une ____, il n'a rien coupé.", 'illusion', 'É uma ilusão, ele não cortou nada.'),
        x('Je me fais des ____.', 'illusions', 'Estou me iludindo.'),
        x("Quelle belle ____ d'optique !", 'illusion', 'Que bela ilusão de ótica!'),
      ],
      explanation: {
        lead: 'Iludir-se é **se faire des illusions**.',
        blocks: [
          block('Não se iluda', 'Conselho de amigo.', [
            ["ne te fais pas d'**illusions**", 'não se iluda'],
          ]),
        ],
      },
    }),
    s('habile', 'adjective', {
      definition: 'qui fait bien les choses avec ses mains ou sa tête',
      definitionPt: 'que faz bem as coisas com as mãos ou a cabeça',
      translationPt: 'habilidoso', english: 'skillful', topics: ['descriptions'],
      antonym: ['maladroit', 'desajeitado'],
      examples: [
        x('Ce magicien est très ____.', 'habile', 'Este mágico é muito habilidoso.'),
        x('Elle est ____ de ses mains.', 'habile', 'Ela é habilidosa com as mãos.'),
        x('Des voleurs ____ travaillent ici.', 'habiles', 'Ladrões habilidosos trabalham aqui.'),
      ],
      explanation: {
        lead: '**Habile** não muda no feminino. O contrário, **maladroit**, sim.',
        blocks: [
          block('Mão boa', 'Ou mão furada.', [
            ['il est **maladroit**', 'ele é desajeitado'],
          ]),
        ],
      },
    }),
    s('attirer', 'verb', {
      definition: 'faire venir vers soi',
      definitionPt: 'fazer vir para perto de si',
      translationPt: 'atrair', english: 'to attract', topics: ['actions'],
      examples: [
        x('Le bruit ____ les curieux.', 'attire', 'O barulho atrai os curiosos.'),
        x('La lumière a ____ un papillon.', 'attiré', 'A luz atraiu uma borboleta.', 'pc'),
        x("Il crie pour ____ l'attention.", 'attirer', 'Ele grita para chamar a atenção.', 'inf'),
      ],
      explanation: {
        lead: "Chamar a atenção: **attirer l'attention**. **Tirer** é puxar.",
        blocks: [
          block('Atraído', 'Também por gente.', [
            ["être **attiré** par quelqu'un", 'sentir atração por alguém'],
          ]),
        ],
      },
    }),
    s('entourer', 'verb', {
      definition: 'être tout autour',
      definitionPt: 'estar em toda a volta',
      translationPt: 'cercar, rodear', english: 'to surround', topics: ['actions'],
      examples: [
        x('Le public ____ le conteur.', 'entoure', 'O público cerca o contador de histórias.'),
        x('La place est ____ de cafés.', 'entourée', 'A praça é cercada de cafés.'),
        x('Les enfants ont ____ le singe.', 'entouré', 'As crianças rodearam o macaco.', 'pc'),
      ],
      explanation: {
        lead: 'Dentro está **tour**, "volta".',
        blocks: [
          block('As pessoas próximas', 'O nome.', [
            ['mon **entourage**', 'as pessoas próximas de mim'],
          ]),
        ],
      },
    }),
    s('applaudissement', 'noun', {
      definition: 'bruit des mains quand on aime un spectacle',
      definitionPt: 'barulho das mãos quando se gosta de um espetáculo',
      translationPt: 'aplauso', english: 'applause', gender: 'm', topics: ['feelings'],
      examples: [
        x("Un tonnerre d'____ !", 'applaudissements', 'Uma chuva de aplausos!'),
        x("Le premier ____ vient d'un enfant.", 'applaudissement', 'O primeiro aplauso vem de uma criança.'),
        x('Les ____ durent une minute.', 'applaudissements', 'Os aplausos duram um minuto.'),
      ],
      explanation: {
        lead: "Trovão onde nós temos salva: **un tonnerre d'applaudissements**.",
        blocks: [
          block('O verbo', 'E o pedido.', [
            ['**applaudissez** bien fort !', 'aplaudam bem forte!'],
          ]),
        ],
      },
    }),
    s('gosse', 'noun', {
      definition: 'enfant, en français parlé',
      definitionPt: 'criança, no francês falado',
      translationPt: 'moleque, guri', english: 'kid', gender: 'm', topics: ['people', 'family'],
      synonyms: { enfant: 'criança' },
      examples: [
        x('Les ____ courent partout.', 'gosses', 'Os moleques correm por toda parte.'),
        x('Ce ____ sait tout faire.', 'gosse', 'Este guri sabe fazer de tudo.'),
        x('Elle a trois ____.', 'gosses', 'Ela tem três filhos.'),
      ],
      explanation: {
        lead: 'Falado na França. No Quebec, é outra coisa: lá, evite!',
        blocks: [
          block('Outro falado', 'Este serve em todo lugar.', [
            ['un **gamin**', 'um garoto'],
          ]),
        ],
      },
    }),
    s('occasion', 'noun', {
      definition: 'moment favorable pour faire quelque chose',
      definitionPt: 'momento favorável para fazer algo',
      translationPt: 'ocasião, oportunidade', english: 'opportunity', gender: 'f', topics: ['time', 'money'],
      examples: [
        x("C'est l'____ ou jamais !", 'occasion', 'É agora ou nunca!'),
        x("J'ai raté une belle ____.", 'occasion', 'Perdi uma bela oportunidade.', 'pc'),
        x("Il achète une voiture d'____.", 'occasion', 'Ele compra um carro usado.'),
      ],
      explanation: {
        lead: '**D\'occasion** é "de segunda mão".',
        blocks: [
          block('Usado ou novo', 'Na loja.', [
            ["un vélo d'**occasion**", 'uma bicicleta usada'],
            ['un vélo **neuf**', 'uma bicicleta nova'],
          ]),
        ],
      },
    }),
    s('offre', 'noun', {
      definition: "ce qu'on propose",
      definitionPt: 'o que se propõe',
      translationPt: 'oferta, proposta', english: 'offer', gender: 'f', topics: ['money'],
      examples: [
        x("C'est ma dernière ____.", 'offre', 'É a minha última proposta.'),
        x("Ton ____ m'intéresse.", 'offre', 'A sua oferta me interessa.'),
        x('Des ____ comme ça, il y en a cent.', 'offres', 'Ofertas assim, há cem.'),
      ],
      explanation: {
        lead: 'De **offrir**, "oferecer" e "dar de presente".',
        blocks: [
          block('Emprego', 'Nos anúncios.', [
            ["une **offre** d'emploi", 'uma vaga de emprego'],
          ]),
        ],
      },
    }),
    s('lapin', 'noun', {
      definition: 'petit animal à longues oreilles',
      definitionPt: 'pequeno animal de orelhas compridas',
      translationPt: 'coelho', english: 'rabbit', gender: 'm', topics: ['animals'],
      examples: [
        x('Il sort un ____ de son chapeau.', 'lapin', 'Ele tira um coelho do chapéu.'),
        x("Le ____ a l'air fatigué du métier.", 'lapin', 'O coelho parece cansado da profissão.'),
        x('Des ____ blancs dorment dans la caisse.', 'lapins', 'Coelhos brancos dormem na caixa.'),
      ],
      explanation: {
        lead: 'Dar o bolo em alguém é "pôr um coelho".',
        blocks: [
          block('Levei um bolo', 'No encontro.', [
            ["il m'a posé un **lapin**", 'ele me deu o bolo'],
          ]),
        ],
      },
    }),
    s('truc', 'noun', {
      definition: 'chose dont on ne dit pas le nom ; aussi, secret de magicien',
      definitionPt: 'coisa de que não se diz o nome; também, segredo de mágico',
      translationPt: 'coisa, truque', english: 'thing, trick', gender: 'm', topics: ['communication'],
      examples: [
        x("C'est quoi, ce ____ ?", 'truc', 'O que é essa coisa?'),
        x('Le magicien ne montre pas son ____.', 'truc', 'O mágico não mostra o truque.'),
        x("J'ai deux ou trois ____ à acheter.", 'trucs', 'Tenho umas duas ou três coisas para comprar.'),
      ],
      explanation: {
        lead: 'A palavra mais útil do francês falado: serve para tudo.',
        blocks: [
          block('Sua irmã', 'Mesma função.', [
            ['un **machin**', 'um negócio, um treco'],
          ]),
        ],
      },
    }),
    s('cobra', 'noun', {
      definition: 'serpent dangereux qui se lève',
      definitionPt: 'serpente perigosa que se ergue',
      translationPt: 'naja', english: 'cobra', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ danse, ou il a peur ?', 'cobra', 'A naja está dançando ou com medo?'),
        x('Un ____ sort du panier.', 'cobra', 'Uma naja sai do cesto.'),
        x('Ne touche pas les ____ !', 'cobras', 'Não toque nas najas!', 'i'),
      ],
      explanation: {
        lead: '**Cobra** é só a naja, e masculino. Cobra em geral é **un serpent**.',
        blocks: [
          block('Cobra em português', 'A palavra viajou.', [
            ['un **serpent**', 'uma cobra'],
            ['un **cobra**', 'uma naja'],
          ]),
        ],
      },
    }),
    s('colère', 'noun', {
      definition: 'forte émotion quand une chose nous fâche',
      definitionPt: 'emoção forte quando algo nos irrita',
      translationPt: 'raiva', english: 'anger', gender: 'f', topics: ['feelings'],
      examples: [
        x('Il est rouge de ____.', 'colère', 'Ele está vermelho de raiva.'),
        x('Ne te mets pas en ____ !', 'colère', 'Não fique com raiva!', 'i'),
        x('Les ____ de Baraka durent dix secondes.', 'colères', 'As raivas do Baraka duram dez segundos.'),
      ],
      explanation: {
        lead: 'Estar com raiva: **être en colère**, "estar em cólera".',
        blocks: [
          block('Comigo?', 'Com "contre".', [
            ['tu es en **colère** contre moi ?', 'você está com raiva de mim?'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Il était une fois', {
      definition: 'pour commencer un conte',
      definitionPt: 'O contador de histórias bate palmas e todos se calam.',
      translationPt: 'era uma vez', english: 'Once upon a time', topics: ['communication', 'time'],
      example: { text: 'Il était une ____ un âne qui savait lire.', answer: 'fois', wrong: ['foi', 'foie', 'temps'], pt: 'Era uma vez um burro que sabia ler.' },
      explanation: {
        lead: 'Sempre no singular, mesmo com três porquinhos.',
        blocks: [
          block('O fim da história', 'A última frase.', [
            ['ils **vécurent** heureux', 'viveram felizes'],
          ]),
        ],
      },
    }),
    p('Sans blague ?', {
      definition: "pour montrer qu'on a du mal à croire",
      definitionPt: 'O amigo diz que o macaco sabe contar dinheiro.',
      translationPt: 'sério? não brinca!', english: 'No kidding?', topics: ['communication', 'feelings'],
      example: { text: 'Il parle huit langues, sans ____ ?', answer: 'blague', wrong: ['bague', 'blagues', 'plage'], pt: 'Ele fala oito línguas, sério?' },
      explanation: {
        lead: '**Blague** é a piada: "sem piada?".',
        blocks: [
          block('Falando sério', 'Para jurar.', [
            ['je ne **rigole** pas', 'não estou brincando'],
          ]),
        ],
      },
    }),
    p("C'est pas possible !", {
      definition: 'quand on est très surpris ou fâché',
      definitionPt: 'A moeda some da mão do mágico.',
      translationPt: 'não é possível!', english: 'No way!', topics: ['communication', 'feelings'],
      example: { text: "Encore disparu ? C'est pas ____ !", answer: 'possible', wrong: ['impossible', 'passible', 'facile'], pt: 'Sumiu de novo? Não é possível!' },
      explanation: {
        lead: "Falado: o **ne** cai. Escrito: **ce n'est pas possible**.",
        blocks: [
          block('O "ne" que some', 'Na fala, sempre.', [
            ['je sais **pas**', 'não sei'],
          ]),
        ],
      },
    }),
    p('Ne vous laissez pas avoir', {
      definition: "pour prévenir d'un piège",
      definitionPt: 'Um senhor avisa você em voz baixa, ao lado do jogo de cartas.',
      translationPt: 'não caia nessa', english: "Don't get fooled", topics: ['communication', 'money'],
      example: { text: "C'est un truc, ne vous ____ pas avoir.", answer: 'laissez', wrong: ['laisser', 'lassez', 'lisez'], pt: 'É um truque, não caia nessa.' },
      explanation: {
        lead: 'Com amigos: **ne te laisse pas avoir**.',
        blocks: [
          block('Lembra?', 'A irmã desta frase.', [
            ["on m'a **eu** !", 'me passaram a perna!'],
          ]),
        ],
      },
    }),
    p('Faites passer le chapeau', {
      definition: "pour demander de l'argent au public",
      definitionPt: 'O show terminou, e o artista tira o que tem na cabeça.',
      translationPt: 'passem o chapéu', english: 'Pass the hat around', topics: ['money', 'communication'],
      example: { text: 'Si vous avez aimé, faites passer le ____ !', answer: 'chapeau', wrong: ['château', 'chameau', 'chapeaux'], pt: 'Se gostaram, passem o chapéu!' },
      explanation: {
        lead: '**Faire passer** é passar adiante: chapéu, foto ou recado.',
        blocks: [
          block('Passe adiante', 'Também em família.', [
            ['fais **passer** le pain !', 'passe o pão!'],
          ]),
        ],
      },
    }),
    p('Tout le monde y trouve son compte', {
      definition: 'quand chacun est content du résultat',
      definitionPt: 'O artista ganha, o turista ri, o café enche.',
      translationPt: 'todo mundo sai ganhando', english: 'Everybody wins', topics: ['money', 'feelings'],
      example: { text: 'Une photo, une pièce : tout le monde y trouve son ____.', answer: 'compte', wrong: ['conte', 'comte', 'comptes'], pt: 'Uma foto, uma moeda: todo mundo sai ganhando.' },
      explanation: {
        lead: '"Cada um acha a sua conta": **compte**, com "mpt", mas só soa "cõt".',
        blocks: [
          block('Letras mudas', 'O "mp" sumiu da fala.', [
            ['un **compte** en banque', 'uma conta no banco'],
          ]),
        ],
      },
    }),
    p('À la surprise générale', {
      definition: "quand personne n'attendait cela",
      definitionPt: 'O coelho sai do chapéu e puxa o mágico.',
      translationPt: 'para surpresa de todos', english: "To everyone's surprise", topics: ['feelings'],
      example: { text: 'À la ____ générale, le singe a rendu les lunettes.', answer: 'surprise', wrong: ['surprises', 'surpris', 'prise'], pt: 'Para surpresa de todos, o macaco devolveu os óculos.' },
      explanation: {
        lead: 'Perfeita para dar emoção a qualquer história.',
        blocks: [
          block('Suspense', 'Antes dela.', [
            ['et **soudain**...', 'e de repente...'],
          ]),
        ],
      },
    }),
    p("C'est dans la poche", {
      definition: 'quand on est sûr de réussir',
      definitionPt: 'O preço baixou, o vendedor sorriu.',
      translationPt: 'está no papo', english: "It's in the bag", topics: ['feelings'],
      example: { text: "Encore un sourire, et c'est dans la ____ !", answer: 'poche', wrong: ['pêche', 'poches', 'proche'], pt: 'Mais um sorriso e está no papo!' },
      explanation: {
        lead: '"Está no bolso": já é seu.',
        blocks: [
          block('Conhecer de cor', 'O bolso outra vez.', [
            ['connaître comme sa **poche**', 'conhecer como a palma da mão'],
          ]),
        ],
      },
    }),
    p('Quel culot !', {
      definition: "quand quelqu'un ose trop",
      definitionPt: 'Ele pisa no seu pé e pede dinheiro.',
      translationPt: 'que cara de pau!', english: 'What a nerve!', topics: ['feelings', 'people'],
      example: { text: 'Il demande un pourboire pour la photo ratée ? Quel ____ !', answer: 'culot', wrong: ['cul', 'culotte', 'couloir'], pt: 'Ele pede gorjeta pela foto que saiu ruim? Que cara de pau!' },
      explanation: {
        lead: '**Avoir du culot** é ter coragem demais, ou vergonha de menos.',
        blocks: [
          block('Ter cara de pau', 'Às vezes, admiração.', [
            ['tu as du **culot** !', 'você tem coragem, hein!'],
          ]),
        ],
      },
    }),
    p("Je n'ai pas de monnaie", {
      definition: "quand on n'a que de gros billets",
      definitionPt: 'O músico estende o chapéu, e você só tem uma nota grande.',
      translationPt: 'não tenho trocado', english: "I don't have any change", topics: ['money'],
      example: { text: "Désolé, je n'ai pas de ____ sur moi.", answer: 'monnaie', wrong: ['moineau', 'monnaies', 'argent'], pt: 'Desculpe, não tenho trocado comigo.' },
      explanation: {
        lead: '**Monnaie** é troco; dinheiro é **argent**.',
        blocks: [
          block('Troco', 'No balcão.', [
            ['gardez la **monnaie**', 'fique com o troco'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('marrakech-photo', 'La photo qui coûte cher', {
      cefr: 'B1',
      summaryPt: 'Na praça: o macaco no ombro, o preço da foto e os óculos roubados',
      topics: ['money', 'animals'],
      dialogue: {
        scene: 'Un homme pose son singe sur ton épaule sans demander.',
        scenePt: 'Um homem põe o macaco no seu ombro sem pedir.',
        partner: { name: 'Larbi, dresseur de singe', icon: '🐒' },
        turns: [
          { speaker: 'them', text: 'Souriez ! Kiki adore les photos !', pt: 'Sorria! O Kiki adora fotos!' },
          { speaker: 'you', text: 'Il est mignon. Le singe est très ____ ce soir.', answer: 'agité', wrong: ['agitée', 'agités', 'âge'], pt: 'Ele é fofo. O macaco está muito agitado esta noite.' },
          { speaker: 'them', text: "C'est l'artiste en lui. Voilà ! Cent dirhams.", pt: 'É o artista dentro dele. Pronto! Cem dirhams.' },
          { speaker: 'you', text: "Cent ? Encore disparu ? C'est pas ____ !", answer: 'possible', wrong: ['impossible', 'passible', 'facile'], pt: 'Cem? Sumiu de novo? Não é possível!' },
          { speaker: 'them', text: 'Kiki a une famille, monsieur.', pt: 'O Kiki tem família, senhor.' },
          { speaker: 'you', text: 'Tu ____, comme toujours. Dix dirhams.', answer: 'exagères', wrong: ['exagérons', 'exagérez', 'exagérions'], pt: 'Você exagera, como sempre. Dez dirhams.' },
          { speaker: 'them', text: 'Dix ? Kiki, dis au revoir au monsieur.', pt: 'Dez? Kiki, diga tchau ao senhor.' },
          { speaker: 'you', text: "Eh ! Le ____ m'a pris mes lunettes.", answer: 'singe', wrong: ['singes', 'siège', 'signe'], pt: 'Ei! O macaco pegou os meus óculos.' },
          { speaker: 'them', text: 'Il les garde pour vous. Vingt, et il les rend.', pt: 'Ele está guardando para o senhor. Vinte, e ele devolve.' },
          { speaker: 'you', text: 'Il demande un pourboire pour la photo ratée ? Quel ____ ! Bon, voilà vingt.', answer: 'culot', wrong: ['cul', 'culotte', 'couloir'], pt: 'Ele pede gorjeta pela foto que saiu ruim? Que cara de pau! Está bem, aqui estão vinte.' },
          { speaker: 'them', text: 'Merci ! Kiki, les lunettes. Et la montre aussi.', pt: 'Obrigado! Kiki, os óculos. E o relógio também.' },
        ],
      },
    }),
    frenchDialogue('marrakech-souk32', "L'étal numéro 32", {
      cefr: 'B1',
      summaryPt: 'No jantar da praça: os espetinhos, a gritaria e a conta certa',
      topics: ['food', 'money'],
      dialogue: {
        scene: 'Un serveur court vers toi avec un menu.',
        scenePt: 'Um garçom corre até você com um cardápio.',
        partner: { name: "Rachid, serveur de l'étal 32", icon: '🍢' },
        turns: [
          { speaker: 'them', text: 'Par ici ! Le 32, le meilleur, garanti sans malade !', pt: 'Por aqui! O 32, o melhor, garantido sem doente!' },
          { speaker: 'you', text: "Votre voisin m'a dit la même chose !", pt: 'O seu vizinho me disse a mesma coisa!', wrong: ["Votre voisin m'a dit le même chose !", 'Votre voisin a me dit la même chose !', "Votre voisine m'a dit le même !"] },
          { speaker: 'them', text: 'Lui ? Son cuisinier mange chez nous !', pt: 'Ele? O cozinheiro dele come com a gente!' },
          { speaker: 'you', text: "D'accord, vous avez gagné. Trois ____ et une salade, s'il vous plaît.", answer: 'brochettes', wrong: ['brochette', 'branches', 'recettes'], pt: 'Certo, você ganhou. Três espetinhos e uma salada, por favor.' },
          { speaker: 'them', text: 'Tout de suite ! Et des olives, cadeau.', pt: 'Já vai! E azeitonas, de brinde.' },
          { speaker: 'you', text: "Des montagnes d'____ ! Merci !", answer: 'olives', wrong: ['olive', 'élèves', 'églises'], pt: 'Montanhas de azeitonas! Obrigado!' },
          { speaker: 'them', text: "Mangez, mangez. Vous aimez l'ambiance ?", pt: 'Coma, coma. Gosta do clima?' },
          { speaker: 'you', text: "Beaucoup. La place est ____ jusqu'à l'aube.", answer: 'bruyante', wrong: ['bruyant', 'bruyants', 'brûlant'], pt: 'Muito. A praça é barulhenta até o amanhecer.' },
          { speaker: 'them', text: "Jusqu'à ce que le dernier serveur perde sa voix.", pt: 'Até o último garçom perder a voz.' },
          { speaker: 'you', text: "L'addition, s'il vous plaît. Et sans surprise !", pt: 'A conta, por favor. E sem surpresa!', wrong: ["L'addition, s'il te plaît vous. Et sans surprise !", "La conte, s'il vous plaît. Et sans surprise !", "L'addition, s'il vous plaît. Et pas surpris !"] },
          { speaker: 'them', text: 'Soixante dirhams, le prix du menu. Je suis honnête, moi !', pt: 'Sessenta dirhams, o preço do cardápio. Eu sou honesto!' },
          { speaker: 'you', text: "C'est vrai. Quelle bonne ____ ! À demain !", answer: 'surprise', wrong: ['surprises', 'sucre', 'surface'], pt: 'É verdade. Que boa surpresa! Até amanhã!' },
          { speaker: 'them', text: 'Au 32 ! Pas au 31 !', pt: 'No 32! Não no 31!' },
        ],
      },
    }),
    frenchDialogue('marrakech-magicien', 'Le magicien et la pièce', {
      cefr: 'B1',
      summaryPt: 'Na roda do mágico: a moeda, o truque e o coelho cansado',
      topics: ['hobbies', 'feelings'],
      dialogue: {
        scene: 'Un magicien te choisit dans le public.',
        scenePt: 'Um mágico escolhe você na plateia.',
        partner: { name: 'Zakaria, magicien', icon: '🎩' },
        turns: [
          { speaker: 'them', text: 'Vous, là ! Prêtez-moi une pièce.', pt: 'Você aí! Me empreste uma moeda.' },
          { speaker: 'you', text: 'Voilà. Mais je veux la revoir !', pt: 'Aqui está. Mas quero vê-la de novo!', wrong: ['Voilà. Mais je veux le revoir !', 'Voilà. Mais je veux revoir-la !', 'Voilà. Mais je la veux au revoir !'] },
          { speaker: 'them', text: 'Bien sûr. Je souffle... et hop !', pt: 'Claro. Eu sopro... e pronto!' },
          { speaker: 'you', text: "Elle est où ? C'est quoi, ce ____ ?", answer: 'truc', wrong: ['trucs', 'trace', 'trou'], pt: 'Cadê ela? O que é essa coisa?' },
          { speaker: 'them', text: 'Une orange. Ouvrez-la, madame, monsieur !', pt: 'Uma laranja. Abram, senhoras e senhores!' },
          { speaker: 'you', text: 'Ma pièce est dedans ! Ce magicien est très ____.', answer: 'habile', wrong: ['habiles', 'habitude', 'habitant'], pt: 'A minha moeda está dentro! Este mágico é muito habilidoso.' },
          { speaker: 'them', text: 'Merci, merci ! Et maintenant, mon ami...', pt: 'Obrigado, obrigado! E agora, o meu amigo...' },
          { speaker: 'you', text: 'Il sort un ____ de son chapeau. Encore lui ?', answer: 'lapin', wrong: ['lapins', 'lait', 'laine'], pt: 'Ele tira um coelho do chapéu. Ele de novo?' },
          { speaker: 'them', text: 'Il fait trois spectacles par soir.', pt: 'Ele faz três shows por noite.' },
          { speaker: 'you', text: "Le ____ a l'air fatigué du métier. Donnez-lui une carotte !", answer: 'lapin', wrong: ['lapins', 'lait', 'laine'], pt: 'O coelho parece cansado da profissão. Dê uma cenoura a ele!' },
          { speaker: 'them', text: "Applaudissez-le, c'est le vrai magicien !", pt: 'Aplaudam, ele é que é o mágico de verdade!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Baraka passe le chapeau, puis il te demande de finir son histoire.',
      scenePt: 'O Baraka passa o chapéu e depois pede que você termine a história dele.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Approche ! L'histoire s'arrête au meilleur moment, comme toujours.", pt: 'Chegue mais perto! A história para no melhor momento, como sempre.' },
        { speaker: 'you', text: 'Et si je mets une pièce, elle continue ?', pt: 'E se eu puser uma moeda, ela continua?', wrong: ['Et si je mets une pièce, il continue ?', 'Et si je mettre une pièce, elle continue ?', 'Et si je mis un pièce, elle continue ?'] },
        { speaker: 'them', text: "Quel client intelligent ! Mais ce soir, c'est toi qui racontes.", pt: 'Que cliente inteligente! Mas esta noite é você que conta.' },
        { speaker: 'you', text: "Moi ? D'accord. Il était une ____ un âne qui savait lire.", answer: 'fois', wrong: ['foi', 'foie', 'temps'], pt: 'Eu? Está bem. Era uma vez um burro que sabia ler.' },
        { speaker: 'them', text: 'Un âne ! Tout le monde aime les ânes. Et que lisait-il ?', pt: 'Um burro! Todo mundo adora burros. E o que ele lia?' },
        { speaker: 'you', text: "Les menus de la place. L'____ numéro 32 est le meilleur.", answer: 'étal', wrong: ['étals', 'état', 'étage'], pt: 'Os cardápios da praça. A banca número 32 é a melhor.' },
        { speaker: 'them', text: 'Publicité ! Le 32 te paie ? Continue !', pt: 'Propaganda! O 32 está pagando você? Continue!' },
        { speaker: 'you', text: 'Un voleur arrive, il est ____ comme un renard.', answer: 'rusé', wrong: ['rusée', 'rusés', 'rue'], pt: 'Chega um ladrão, ele é astuto como uma raposa.' },
        { speaker: 'them', text: 'Ah, il faut toujours un renard. Que vole-t-il ?', pt: 'Ah, sempre é preciso uma raposa. O que ele rouba?' },
        { speaker: 'you', text: 'Le chapeau du conteur, avec toute sa fortune !', pt: 'O chapéu do contador, com toda a fortuna dele!', wrong: ['Le chapeau du conteur, avec tout sa fortune !', 'Le château du conteur, avec toute sa fortune !', 'La chapeau du conteur, avec toute son fortune !'] },
        { speaker: 'them', text: 'Mon chapeau ! Oh non, pas ça !', pt: 'O meu chapéu! Ah, não, isso não!' },
        { speaker: 'you', text: "Mais l'âne a tout lu, et il crie : trois euros l'olive ? C'est une ____ !", answer: 'arnaque', wrong: ['arnaquent', 'arnaquer', 'arnaquons'], pt: 'Mas o burro leu tudo e grita: três euros a azeitona? É um golpe!' },
        { speaker: 'them', text: 'Ha ha ! Un âne qui défend son étal !', pt: 'Ha, ha! Um burro que defende a sua banca!' },
        { speaker: 'you', text: 'À la ____ générale, le singe a rendu les lunettes.', answer: 'surprise', wrong: ['surprises', 'surpris', 'prise'], pt: 'Para surpresa de todos, o macaco devolveu os óculos.' },
        { speaker: 'them', text: 'Et les lunettes de qui ? Du voleur ?', pt: 'E os óculos de quem? Do ladrão?' },
        { speaker: 'you', text: "De l'âne ! Il en avait besoin pour lire.", pt: 'Do burro! Ele precisava deles para ler.', wrong: ["De l'âne ! Il en a besoin pour lisait.", 'Du âne ! Il en avait besoin pour lire.', "De l'âne ! Il les avait besoin pour lire."] },
        { speaker: 'them', text: 'Un âne à lunettes... Bravo ! Le chapeau est plein, et la moitié est pour toi !', pt: 'Um burro de óculos... Bravo! O chapéu está cheio, e a metade é sua!' },
      ],
    },
    {
      scene: 'Un charmeur de serpents a perdu son cobra, et Baraka a peur.',
      scenePt: 'Um encantador de serpentes perdeu a naja, e o Baraka está com medo.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Ne bouge pas. Il y a quelque chose sous mon tapis.', pt: 'Não se mexa. Tem alguma coisa debaixo do meu tapete.' },
        { speaker: 'you', text: 'Un ____ sort du panier. Regarde le sien, il est vide !', answer: 'cobra', wrong: ['cobras', 'cours', 'courant'], pt: 'Uma naja sai do cesto. Olhe o dele, está vazio!' },
        { speaker: 'them', text: "Je déteste ces animaux. Ils n'applaudissent jamais.", pt: 'Detesto esses animais. Eles nunca aplaudem.' },
        { speaker: 'you', text: "Normal, ils n'ont pas de mains !", pt: 'Normal, eles não têm mãos!', wrong: ["Normal, ils n'ont pas des mains !", "Normal, ils n'ont pas de main droites !", "Normal, il n'ont pas de mains !"] },
        { speaker: 'them', text: "Ce n'est pas le moment de rire ! Que fait-on ?", pt: 'Não é hora de rir! O que a gente faz?' },
        { speaker: 'you', text: 'Le serpent suit la ____ des yeux. Tu en as une ?', answer: 'flûte', wrong: ['flûtes', 'fleuve', 'faute'], pt: 'A serpente segue a flauta com os olhos. Você tem uma?' },
        { speaker: 'them', text: "J'ai un tambour et une très belle voix.", pt: 'Tenho um tambor e uma voz muito bonita.' },
        { speaker: 'you', text: 'Ah non, pas ta voix ! Ne te mets pas en ____ !', answer: 'colère', wrong: ['colères', 'commerce', 'couleur'], pt: 'Ah, não, a sua voz não! Não fique com raiva!' },
        { speaker: 'them', text: 'Je ne suis pas en colère, je suis vexé.', pt: 'Não estou com raiva, estou ofendido.' },
        { speaker: 'you', text: 'Chut ! Ça bouge... Le ____ de serpents veut une photo payante.', answer: 'charmeur', wrong: ['charmeurs', 'chaleur', 'chercheur'], pt: 'Psiu! Está se mexendo... O encantador de serpentes quer uma foto paga.' },
        { speaker: 'them', text: 'Une photo ? Maintenant ? Quel métier !', pt: 'Uma foto? Agora? Que profissão!' },
        { speaker: 'you', text: 'Attends, je soulève le tapis. Un, deux, trois !', pt: 'Espere, vou levantar o tapete. Um, dois, três!', wrong: ['Attends, je soulève la tapis. Un, deux, trois !', 'Attends, je lève-toi le tapis. Un, deux, trois !', 'Attends, je soulever le tapis. Un, deux, trois !'] },
        { speaker: 'them', text: 'Alors ? Je suis mort ?', pt: 'E então? Morri?' },
        { speaker: 'you', text: "C'est un chat ! Quelle bonne ____ !", answer: 'surprise', wrong: ['surprises', 'sucre', 'surface'], pt: 'É um gato! Que boa surpresa!' },
        { speaker: 'them', text: 'Un chat ? Et le cobra, alors ?', pt: 'Um gato? E a naja, então?' },
        { speaker: 'you', text: 'Il dort dans ton chapeau, Baraka.', pt: 'Está dormindo no seu chapéu, Baraka.', wrong: ['Elle dort dans ta chapeau, Baraka.', 'Il dors dans ton chapeau, Baraka.', 'Il dort dans ton château, Baraka.'] },
        { speaker: 'them', text: "Dans mon... Aaah ! Enfin un spectateur qui reste jusqu'au bout !", pt: 'No meu... Aaah! Enfim um espectador que fica até o fim!' },
      ],
    },
    {
      scene: "Fin de la nuit : Baraka t'apprend les secrets de la place.",
      scenePt: 'Fim da noite: o Baraka ensina a você os segredos da praça.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Assieds-toi. Tu as aimé la soirée ?', pt: 'Sente-se. Gostou da noite?' },
        { speaker: 'you', text: "J'ai ____ ri. Et j'ai mal aux pieds.", answer: 'énormément', wrong: ['jadis', 'étroitement', 'récemment'], pt: 'Eu ri demais. E estou com dor nos pés.' },
        { speaker: 'them', text: "Signe d'une bonne nuit. Tu veux connaître mes secrets ?", pt: 'Sinal de uma boa noite. Quer conhecer os meus segredos?' },
        { speaker: 'you', text: "Oui ! C'est quoi, l'____ ?", answer: 'astuce', wrong: ['astuces', 'assiette', 'article'], pt: 'Quero! Qual é o macete?' },
        { speaker: 'them', text: "Toujours s'arrêter avant la fin. Les gens reviennent.", pt: 'Sempre parar antes do fim. As pessoas voltam.' },
        { speaker: 'you', text: 'Tu es malin ! Tu racontes ici depuis longtemps ?', pt: 'Você é esperto! Conta histórias aqui há muito tempo?', wrong: ['Tu es malin ! Tu as raconté ici depuis longtemps ?', 'Tu es maligne ! Tu raconte ici depuis longtemps ?', 'Tu es malin ! Tu racontes ici il y a longtemps ?'] },
        { speaker: 'them', text: 'Quarante ans, et mon père avant moi.', pt: 'Quarenta anos, e o meu pai antes de mim.' },
        { speaker: 'you', text: 'Les vieux ____ ne lisent jamais. Toi non plus ?', answer: 'conteurs', wrong: ['conteur', 'conteneurs', 'cœurs'], pt: 'Os velhos contadores de histórias nunca leem. Você também não?' },
        { speaker: 'them', text: "Je ne sais pas lire, mais j'ai mille livres dans la tête.", pt: 'Não sei ler, mas tenho mil livros na cabeça.' },
        { speaker: 'you', text: "C'est magnifique. On m'a ____ cette histoire à Fez.", answer: 'conté', wrong: ['contons', 'contez', 'contions'], pt: 'É magnífico. Contaram-me esta história em Fez.' },
        { speaker: 'them', text: 'Alors ne la garde pas ! Une histoire gardée, elle meurt.', pt: 'Então não a guarde! História guardada morre.' },
        { speaker: 'you', text: 'Je te donne ma ____. Je vais la raconter partout.', answer: 'parole', wrong: ['paroles', 'paille', 'page'], pt: 'Dou a você a minha palavra. Vou contá-la por toda parte.' },
        { speaker: 'them', text: "À Dakar, à Tunis, à Paris... Et dis que c'est de Baraka !", pt: 'Em Dacar, em Túnis, em Paris... E diga que é do Baraka!' },
        { speaker: 'you', text: 'Promis. Et ce chapeau, tu me le vends ?', pt: 'Prometido. E este chapéu, você me vende?', wrong: ['Promis. Et ce chapeau, tu le me vends ?', 'Promis. Et cet chapeau, tu me le vends ?', 'Promis. Et ce chapeau, tu me vends le ?'] },
        { speaker: 'them', text: 'Jamais ! Mais toi, tu peux le faire passer.', pt: 'Nunca! Mas você pode passá-lo.' },
        { speaker: 'you', text: 'Si vous avez aimé, faites passer le ____ !', answer: 'chapeau', wrong: ['château', 'chameau', 'chapeaux'], pt: 'Se gostaram, passem o chapéu!' },
        { speaker: 'them', text: 'Voilà ! Une nouvelle voix est née sur la place.', pt: 'Pronto! Nasceu uma nova voz na praça.' },
      ],
    },
  ],
}
