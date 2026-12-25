import type { Phase } from '../../types.ts'
import { block, frenchPhrase, frenchSense, x } from '../helpers.ts'

// City 23: Jacmel. Carnival masks and workshops: painting, theatre, drums, laughter and surprise,
// and more everyday phrases.

const s = frenchSense('A2')
const p = frenchPhrase('A2')

export const phase23: Phase = {
  id: 'fr:a2:11',
  number: 23,
  cefr: 'A2',
  city: 'Jacmel',
  region: 'Haiti',
  arrival: 'Dragões de papel, tambores e tinta fresca em todas as portas. Em Jacmel você se fantasia, ri, leva susto e aprende a falar de arte em francês.',
  senses: [
    s('peindre', 'verb', {
      definition: 'mettre de la couleur sur un mur ou une toile',
      definitionPt: 'pôr cor numa parede ou numa tela',
      translationPt: 'pintar', english: 'to paint', topics: ['actions', 'hobbies'],
      examples: [
        x("Il ____ des masques toute l'année.", 'peint', 'Ele pinta máscaras o ano todo.'),
        x('Elle a ____ sa porte en bleu.', 'peint', 'Ela pintou a porta de azul.', 'pc'),
        x('Nous ____ le dragon ce soir.', 'peignons', 'Nós vamos pintar o dragão hoje à noite.'),
      ],
      explanation: {
        lead: '**Peindre** é "pintar". O "d" some em quase tudo: je peins, nous peignons.',
        blocks: [
          block('Cuidado com o pente', 'Peigner é "pentear". No plural, os dois soam iguais.', [
            ['nous **peignons** un mur', 'nós pintamos uma parede'],
            ['nous nous **peignons**', 'nós nos penteamos'],
          ]),
        ],
      },
    }),
    s('dessiner', 'verb', {
      definition: 'faire une image avec un crayon',
      definitionPt: 'fazer uma imagem com um lápis',
      translationPt: 'desenhar', english: 'to draw', topics: ['actions', 'hobbies'],
      examples: [
        x('____-moi un mouton !', 'Dessine', 'Desenhe um carneiro para mim!', 'i'),
        x('Elle ____ un modèle sur du papier.', 'dessine', 'Ela desenha um modelo no papel.'),
        x("J'ai ____ mon propre masque.", 'dessiné', 'Eu desenhei a minha própria máscara.', 'pc'),
      ],
      explanation: {
        lead: '**Dessiner** é "desenhar". A frase do Pequeno Príncipe usa este verbo.',
        blocks: [
          block('Do Pequeno Príncipe', 'A frase mais famosa do livro.', [
            ['**dessine**-moi un mouton', 'desenhe um carneiro para mim'],
          ]),
        ],
      },
    }),
    s('coller', 'verb', {
      definition: 'fixer avec un produit spécial',
      definitionPt: 'prender com um produto especial',
      translationPt: 'colar', english: 'to glue, to stick', topics: ['actions'],
      antonym: ['décoller', 'descolar'],
      examples: [
        x('On ____ le papier en plusieurs fois.', 'colle', 'A gente cola o papel várias vezes.'),
        x("Tu as ____ une affiche à l'envers !", 'collé', 'Você colou um cartaz de cabeça para baixo!', 'pc'),
        x('Mes doigts ____ !', 'collent', 'Meus dedos estão grudando!'),
      ],
      explanation: {
        lead: '**Coller** é "colar" e "grudar". Colar na prova é outra história.',
        blocks: [
          block('Colar na prova', 'O francês diz "trapacear".', [
            ["**tricher** à l'examen", 'colar na prova', 'tʁiʃe a lɛɡzamɛ̃'],
          ]),
          block('Decolar', 'O avião se "descola" do chão.', [
            ["l'avion **décolle**", 'o avião decola'],
          ]),
        ],
      },
    }),
    s('se déguiser', 'verb', {
      definition: 'mettre un costume pour ressembler à un autre',
      definitionPt: 'pôr uma fantasia para parecer outro',
      translationPt: 'fantasiar-se', english: 'to dress up', topics: ['actions', 'clothes'],
      examples: [
        x('Je me ____ en pirate.', 'déguise', 'Eu me fantasio de pirata.'),
        x('Ils se sont ____ en fantômes.', 'déguisés', 'Eles se fantasiaram de fantasmas.', 'pc'),
        x('Tu te ____ en quoi ?', 'déguises', 'Você vai se fantasiar de quê?'),
      ],
      explanation: {
        lead: '**Se déguiser** é "fantasiar-se". Lembre de "disfarce".',
        blocks: [
          block('Fantasiar-se de: en', 'E não **"de"**.', [
            ['se **déguiser en** diable', 'fantasiar-se de diabo'],
          ]),
        ],
      },
    }),
    s('créer', 'verb', {
      definition: 'faire une chose nouvelle',
      definitionPt: 'fazer uma coisa nova',
      translationPt: 'criar', english: 'to create', topics: ['actions'],
      examples: [
        x('Il a ____ un monstre magnifique.', 'créé', 'Ele criou um monstro magnífico.', 'pc'),
        x('Les artisans ____ chaque pièce à la main.', 'créent', 'Os artesãos criam cada peça à mão.'),
        x('Elle aime ____ des robes.', 'créer', 'Ela gosta de criar vestidos.', 'inf'),
      ],
      explanation: {
        lead: '**Créer** é "criar". O feminino do particípio tem três "e": créée!',
        blocks: [
          block('Três verbos, três vogais', 'Não os misture.', [
            ['je **crée**', 'eu crio'],
            ['je **crie**', 'eu grito'],
            ['je **crois**', 'eu acredito'],
          ]),
        ],
      },
    }),
    s('applaudir', 'verb', {
      definition: 'taper dans ses mains pour dire bravo',
      definitionPt: 'bater palmas para dizer bravo',
      translationPt: 'aplaudir', english: 'to applaud', topics: ['actions'],
      examples: [
        x('Le public ____ debout.', 'applaudit', 'O público aplaude de pé.'),
        x('Tout le monde a ____.', 'applaudi', 'Todo mundo aplaudiu.', 'pc'),
        x('____ les danseurs !', 'Applaudissez', 'Aplaudam os dançarinos!', 'i'),
      ],
      explanation: {
        lead: '**Applaudir** é "aplaudir". Segue finir: nous applaudissons.',
        blocks: [
          block('Palmas!', 'O substantivo vem quase sempre no plural.', [
            ['des **applaudissements**', 'aplausos'],
          ]),
        ],
      },
    }),
    s('battre', 'verb', {
      definition: "donner des coups ; aussi, gagner contre quelqu'un",
      definitionPt: 'dar pancadas; também, ganhar de alguém',
      translationPt: 'bater; vencer', english: 'to beat', topics: ['actions', 'sports'],
      examples: [
        x('Son cœur ____ trop vite.', 'bat', 'O coração dele bate depressa demais.'),
        x('Ils ____ le tambour toute la nuit.', 'battent', 'Eles batem tambor a noite toda.'),
        x('On les a ____ trois à zéro.', 'battus', 'A gente ganhou deles de três a zero.', 'pc'),
      ],
      explanation: {
        lead: '**Battre** é "bater" e também "vencer". No singular, um "t" só: il bat.',
        blocks: [
          block('Bater na porta é outro', 'Quem bate à porta, "frappe".', [
            ['**battre** une équipe', 'vencer um time'],
            ['**frapper** à la porte', 'bater na porta'],
          ]),
        ],
      },
    }),
    s('sourire', 'verb', {
      definition: 'montrer sa joie avec la bouche, sans bruit',
      definitionPt: 'mostrar alegria com a boca, sem barulho',
      translationPt: 'sorrir', english: 'to smile', topics: ['feelings', 'actions'],
      antonym: ['pleurer', 'chorar'],
      examples: [
        x('____, je prends une photo !', 'Souris', 'Sorria, vou tirar uma foto!', 'i'),
        x('Elle me ____ sous son masque.', 'sourit', 'Ela sorri para mim por baixo da máscara.'),
        x('Le bébé a ____ !', 'souri', 'O bebê sorriu!', 'pc'),
      ],
      explanation: {
        lead: '**Sourire** é "sorrir": rire com "sou" (embaixo) na frente.',
        blocks: [
          block('Verbo e nome', 'Um sorriso se escreve igual ao verbo.', [
            ['un beau **sourire**', 'um belo sorriso'],
          ]),
          block('Souris é rato', 'O imperativo é idêntico ao bicho.', [
            ['une **souris**', 'um camundongo'],
          ]),
        ],
      },
    }),
    s('surprendre', 'verb', {
      definition: "étonner quelqu'un ; aussi, arriver sans prévenir",
      definitionPt: 'espantar alguém; também, chegar sem avisar',
      translationPt: 'surpreender', english: 'to surprise', topics: ['feelings'],
      examples: [
        x('Tu me ____ toujours.', 'surprends', 'Você sempre me surpreende.'),
        x("La fin m'a ____.", 'surpris', 'O final me surpreendeu.', 'pc'),
        x('Rien ne la ____.', 'surprend', 'Nada a surpreende.'),
      ],
      explanation: {
        lead: '**Surprendre** é "surpreender". Muda igual a prendre.',
        blocks: [
          block('Surpresa', 'Do verbo ao presente.', [
            ['une **surprise**', 'uma surpresa'],
            ['je suis **surpris**', 'estou surpreso'],
          ]),
        ],
      },
    }),
    s('se moquer', 'verb', {
      definition: "rire de quelqu'un, pas toujours gentiment",
      definitionPt: 'rir de alguém, nem sempre com gentileza',
      translationPt: 'zombar, caçoar', english: 'to make fun of', topics: ['communication'],
      examples: [
        x('Ne te ____ pas de mon accent !', 'moque', 'Não zombe do meu sotaque!', 'i'),
        x('Le carnaval se ____ des puissants.', 'moque', 'O carnaval zomba dos poderosos.'),
        x('Ils se sont ____ de lui.', 'moqués', 'Eles zombaram dele.', 'pc'),
      ],
      explanation: {
        lead: '**Se moquer de** é "zombar de". Um "s" separa a brincadeira da maldade.',
        blocks: [
          block('Tanto faz', 'Com ça e coisas, é "não ligo".', [
            ["je m'en **moque**", 'eu não ligo'],
          ]),
        ],
      },
    }),
    s("s'ennuyer", 'verb', {
      definition: 'trouver le temps long, sans rien à faire',
      definitionPt: 'achar que o tempo não passa, sem nada para fazer',
      translationPt: 'entediar-se', english: 'to be bored', topics: ['feelings'],
      antonym: ["s'amuser", 'divertir-se'],
      examples: [
        x("On ne s'____ jamais ici.", 'ennuie', 'A gente nunca fica entediado aqui.'),
        x('Je me suis ____ à la réunion.', 'ennuyé', 'Eu fiquei entediado na reunião.', 'pc'),
        x("Les enfants s'____ sans jeux.", 'ennuient', 'As crianças ficam entediadas sem jogos.'),
      ],
      explanation: {
        lead: '**S\'ennuyer** é "ficar entediado". O "y" vira "i": je m\'ennuie.',
        blocks: [
          block('Saudade?', '"S\'ennuyer de" alguém também é sentir falta, no Québec.', [
            ["je m'**ennuie**", 'estou entediado'],
          ]),
        ],
      },
    }),
    s('frapper', 'verb', {
      definition: 'donner un coup ; aussi, taper à la porte',
      definitionPt: 'dar uma pancada; também, bater à porta',
      translationPt: 'bater', english: 'to hit, to knock', topics: ['actions'],
      examples: [
        x("____ avant d'entrer.", 'Frappez', 'Bata antes de entrar.', 'i'),
        x('Il ____ sur le tambour.', 'frappe', 'Ele bate no tambor.'),
        x('On a ____ à la porte.', 'frappé', 'Bateram na porta.', 'pc'),
      ],
      explanation: {
        lead: '**Frapper** é "bater" com a mão, na porta ou em alguém.',
        blocks: [
          block('Quem é?', 'A resposta à batida.', [
            ['on **frappe** !', 'estão batendo!'],
            ['qui est **là** ?', 'quem é?'],
          ]),
        ],
      },
    }),
    s('deviner', 'verb', {
      definition: 'trouver la réponse sans la connaître',
      definitionPt: 'achar a resposta sem conhecê-la',
      translationPt: 'adivinhar', english: 'to guess', topics: ['actions'],
      examples: [
        x('____ qui est sous le masque !', 'Devine', 'Adivinhe quem está por baixo da máscara!', 'i'),
        x("J'avais ____ la fin.", 'deviné', 'Eu tinha adivinhado o final.', 'pc'),
        x('Vous ne ____ pas ?', 'devinez', 'Vocês não adivinham?'),
      ],
      explanation: {
        lead: '**Deviner** é "adivinhar". Uma **devinette** é uma adivinha.',
        blocks: [
          block('Adivinha!', 'Para começar uma fofoca.', [
            ['**devine** quoi !', 'adivinha só!'],
          ]),
        ],
      },
    }),
    s('organiser', 'verb', {
      definition: "préparer un événement ; aussi, mettre de l'ordre",
      definitionPt: 'preparar um evento; também, pôr ordem',
      translationPt: 'organizar', english: 'to organize', topics: ['actions', 'work'],
      examples: [
        x('Ils ____ un grand bal.', 'organisent', 'Eles organizam um grande baile.'),
        x('Elle a tout ____ en une semaine.', 'organisé', 'Ela organizou tudo em uma semana.', 'pc'),
        x('Tu peux ____ la fête ?', 'organiser', 'Você pode organizar a festa?', 'inf'),
      ],
      explanation: {
        lead: '**Organiser** é "organizar". O "s" soa "z".',
        blocks: [
          block('Bem organizado', 'Elogio para o chefe e para a mala.', [
            ['il est très **organisé**', 'ele é muito organizado', 'il ɛ tʁɛz‿ɔʁɡanize'],
          ]),
        ],
      },
    }),
    s('exprès', 'adverb', {
      definition: 'avec intention, pas par accident',
      definitionPt: 'com intenção, não por acidente',
      translationPt: 'de propósito', english: 'on purpose', topics: ['actions'],
      examples: [
        x("Pardon, je ne l'ai pas fait ____ !", 'exprès', 'Desculpe, não fiz de propósito!', 'pc', { wrong: ['personne', 'où', 'jamais'] }),
        x('Il chante faux ____.', 'exprès', 'Ele desafina de propósito.', 'p', { wrong: ['personne', 'où', 'très'] }),
        x('Je suis venu ____ pour toi.', 'exprès', 'Eu vim só por sua causa.', 'pc', { wrong: ['personne', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Exprès** é "de propósito". O "s" é mudo: "éks-prê".',
        blocks: [
          block('Trem expresso, café expresso', 'Sem acento, o "ss" soa.', [
            ['un café **express**', 'um café expresso', 'œ̃ kafe ɛkspʁɛs'],
          ]),
        ],
      },
    }),
    s('masque', 'noun', {
      definition: 'objet qui cache le visage',
      definitionPt: 'objeto que esconde o rosto',
      translationPt: 'máscara', english: 'mask', gender: 'm', topics: ['clothes'],
      examples: [
        x('Mon ____ est un tigre.', 'masque', 'Minha máscara é um tigre.'),
        x('Les ____ sèchent au soleil.', 'masques', 'As máscaras secam ao sol.'),
        x("Il porte un ____ à l'hôpital.", 'masque', 'Ele usa máscara no hospital.'),
      ],
      explanation: {
        lead: '**Masque** é "máscara", mas é masculino: un masque.',
        blocks: [
          block('De mergulho e de beleza', 'A mesma palavra.', [
            ['un **masque** de plongée', 'uma máscara de mergulho'],
          ]),
        ],
      },
    }),
    s('carnaval', 'noun', {
      definition: 'grande fête dans la rue, avant Pâques',
      definitionPt: 'grande festa na rua, antes da Páscoa',
      translationPt: 'carnaval', english: 'carnival', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Le ____ de Jacmel est célèbre.', 'carnaval', 'O carnaval de Jacmel é famoso.'),
        x('Tu viens au ____ avec nous ?', 'carnaval', 'Você vem para o carnaval com a gente?'),
        x("J'ai vu des ____ partout, mais celui-ci…", 'carnavals', 'Eu vi carnavais por todo lado, mas este…', 'pc'),
      ],
      explanation: {
        lead: '**Carnaval** é "carnaval". O plural foge à regra: **carnavals**, com "s".',
        blocks: [
          block('"-al" que não vira "-aux"', 'Só alguns.', [
            ['des carnav**als**', 'carnavais'],
            ['des b**als**', 'bailes'],
            ['des festiv**als**', 'festivais'],
          ]),
        ],
      },
    }),
    s('peinture', 'noun', {
      definition: 'art de faire un tableau ; aussi, produit de couleur',
      definitionPt: 'arte de fazer um quadro; também, produto de cor',
      translationPt: 'pintura; tinta', english: 'painting; paint', gender: 'f', topics: ['hobbies'],
      examples: [
        x("La ____ n'est pas sèche.", 'peinture', 'A tinta não está seca.'),
        x('Elle fait de la ____.', 'peinture', 'Ela pinta por hobby.'),
        x('Les ____ haïtiennes sont pleines de vie.', 'peintures', 'As pinturas haitianas são cheias de vida.'),
      ],
      explanation: {
        lead: '**Peinture** é "pintura" e também "tinta" de parede. Tinta de caneta é **encre**.',
        blocks: [
          block('Duas tintas', 'Uma no balde; a outra na caneta.', [
            ['un pot de **peinture**', 'uma lata de tinta'],
            ["de l'**encre**", 'tinta (de caneta)'],
          ]),
          block('Aviso no banco', 'Não se sente!', [
            ['**peinture** fraîche', 'tinta fresca'],
          ]),
        ],
      },
    }),
    s('artiste', 'noun', {
      definition: 'personne qui peint, chante ou joue',
      definitionPt: 'pessoa que pinta, canta ou atua',
      translationPt: 'artista', english: 'artist', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('Chaque ____ a son style.', 'artiste', 'Cada artista tem o seu estilo.'),
        x('Des ____ du monde entier viennent ici.', 'artistes', 'Artistas do mundo inteiro vêm aqui.'),
        x('Mon voisin est ____.', 'artiste', 'Meu vizinho é artista.'),
      ],
      explanation: {
        lead: '**Artiste** é "artista". Serve para homem e mulher.',
        blocks: [
          block('O "-ista" francês', 'Vira **"-iste"** e soa seco.', [
            ['art**iste**', 'artista'],
            ['dent**iste**', 'dentista'],
            ['tour**iste**', 'turista'],
          ]),
        ],
      },
    }),
    s('art', 'noun', {
      definition: 'création de belles choses, comme la peinture',
      definitionPt: 'criação de coisas belas, como a pintura',
      translationPt: 'arte', english: 'art', gender: 'm', topics: ['hobbies'],
      examples: [
        x("L'____ est partout dans la ville.", 'art', 'A arte está por toda parte na cidade.'),
        x("Il étudie l'histoire de l'____.", 'art', 'Ele estuda história da arte.'),
        x('La cuisine est un ____.', 'art', 'Cozinhar é uma arte.'),
      ],
      explanation: {
        lead: '**Art** é "arte", masculino e curto: o "t" é mudo, "ár".',
        blocks: [
          block('Belas-artes', 'No plural, com ligação.', [
            ['les beaux-**arts**', 'as belas-artes', 'le boz‿aʁ'],
          ]),
        ],
      },
    }),
    s('tableau', 'noun', {
      definition: 'peinture sur un mur ; aussi, grande surface pour écrire en classe',
      definitionPt: 'pintura numa parede; também, grande superfície para escrever na aula',
      translationPt: 'quadro', english: 'painting; board', gender: 'm', topics: ['hobbies', 'work'],
      examples: [
        x('Ce ____ coûte une fortune.', 'tableau', 'Este quadro custa uma fortuna.'),
        x('Écrivez la date au ____.', 'tableau', 'Escrevam a data no quadro.', 'i'),
        x('Il vend ses ____ dans la rue.', 'tableaux', 'Ele vende os quadros na rua.'),
      ],
      explanation: {
        lead: '**Tableau** é "quadro", o da parede e o da sala de aula.',
        blocks: [
          block('Painel', 'O do carro é o quadro "de bordo".', [
            ['le **tableau** de bord', 'o painel (do carro)'],
          ]),
        ],
      },
    }),
    s('dessin', 'noun', {
      definition: 'image faite au crayon',
      definitionPt: 'imagem feita a lápis',
      translationPt: 'desenho', english: 'drawing', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Son ____ est sur le frigo.', 'dessin', 'O desenho dele está na geladeira.'),
        x('Elle fait des ____ très drôles.', 'dessins', 'Ela faz desenhos muito engraçados.'),
        x('Ton ____ ressemble à un chien.', 'dessin', 'O seu desenho parece um cachorro.'),
      ],
      explanation: {
        lead: '**Dessin** é "desenho". Uma letra o separa de **dessein** (intenção).',
        blocks: [
          block('Desenho animado', 'O que as crianças pedem.', [
            ['un **dessin** animé', 'um desenho animado', 'œ̃ desɛ̃ anime'],
          ]),
        ],
      },
    }),
    s('tambour', 'noun', {
      definition: "instrument rond qu'on frappe avec les mains",
      definitionPt: 'instrumento redondo em que se bate com as mãos',
      translationPt: 'tambor', english: 'drum', gender: 'm', topics: ['music'],
      examples: [
        x('Le ____ appelle les danseurs.', 'tambour', 'O tambor chama os dançarinos.'),
        x('On entend des ____ au loin.', 'tambours', 'Ouvem-se tambores ao longe.'),
        x('Son père fabriquait des ____.', 'tambours', 'O pai dele fazia tambores.', 'im'),
      ],
      explanation: {
        lead: '**Tambour** é "tambor". O "o" virou **"ou"**, e o "am" é nasal.',
        blocks: [
          block('Sem alarde', 'O francês sai "sem tambor nem trombeta".', [
            ['sans **tambour** ni trompette', 'sem alarde'],
          ]),
        ],
      },
    }),
    s('rythme', 'noun', {
      definition: 'ordre des sons dans la musique ; aussi, vitesse',
      definitionPt: 'ordem dos sons na música; também, velocidade',
      translationPt: 'ritmo', english: 'rhythm', gender: 'm', topics: ['music'],
      examples: [
        x('Suis le ____ !', 'rythme', 'Siga o ritmo!', 'i'),
        x('Le ____ est de plus en plus rapide.', 'rythme', 'O ritmo está cada vez mais rápido.'),
        x("Ces ____ viennent d'Afrique.", 'rythmes', 'Estes ritmos vêm da África.'),
      ],
      explanation: {
        lead: '**Rythme** é "ritmo". Escreve-se com "y" e "th", mas soa "ritm".',
        blocks: [
          block('Do meu jeito', 'Cada um tem o seu.', [
            ['à mon **rythme**', 'no meu ritmo'],
          ]),
        ],
      },
    }),
    s('bal', 'noun', {
      definition: 'fête où on danse',
      definitionPt: 'festa onde se dança',
      translationPt: 'baile', english: 'ball, dance', gender: 'm', topics: ['hobbies', 'music'],
      examples: [
        x('Elle met sa robe pour le ____.', 'bal', 'Ela põe o vestido para o baile.'),
        x('Il y a un ____ masqué ce soir.', 'bal', 'Tem um baile de máscaras hoje à noite.'),
        x("Les ____ duraient jusqu'au matin.", 'bals', 'Os bailes duravam até de manhã.', 'im'),
      ],
      explanation: {
        lead: '**Bal** é "baile". Soa igual a **balle** (bola pequena, bala).',
        blocks: [
          block('Bal ou balle?', 'Uma se dança; a outra se joga.', [
            ['un **bal**', 'um baile'],
            ['une **balle** de tennis', 'uma bola de tênis'],
          ]),
        ],
      },
    }),
    s('foule', 'noun', {
      definition: 'beaucoup de gens au même endroit',
      definitionPt: 'muita gente no mesmo lugar',
      translationPt: 'multidão', english: 'crowd', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ danse dans la rue.', 'foule', 'A multidão dança na rua.'),
        x("Je t'ai perdu dans la ____.", 'foule', 'Eu te perdi na multidão.', 'pc'),
        x('Il a peur des ____.', 'foules', 'Ele tem medo de multidões.'),
      ],
      explanation: {
        lead: '**Foule** é "multidão". Soa "ful", igual ao começo de "fulano".',
        blocks: [
          block('Tem gente demais', 'O jeito falado.', [
            ['il y a un **monde** fou', 'está lotado de gente'],
          ]),
        ],
      },
    }),
    s('spectacle', 'noun', {
      definition: "ce qu'on regarde sur une scène",
      definitionPt: 'o que se vê num palco',
      translationPt: 'espetáculo, show', english: 'show', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Le ____ commence à vingt heures.', 'spectacle', 'O espetáculo começa às oito da noite.'),
        x('Quel ____ !', 'spectacle', 'Que espetáculo!'),
        x('Elle a joué dans dix ____.', 'spectacles', 'Ela atuou em dez espetáculos.', 'pc'),
      ],
      explanation: {
        lead: '**Spectacle** é "espetáculo". Começa direto no "s", sem o nosso "e".',
        blocks: [
          block('Sem o "e" na frente', 'Treine o "s" sozinho.', [
            ['**sp**ectacle', 'espetáculo'],
            ['**st**ade', 'estádio'],
          ]),
        ],
      },
    }),
    s('scène', 'noun', {
      definition: "partie du théâtre où on joue ; aussi, moment d'un film",
      definitionPt: 'parte do teatro onde se atua; também, momento de um filme',
      translationPt: 'palco; cena', english: 'stage; scene', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Elle monte sur ____.', 'scène', 'Ela sobe ao palco.'),
        x('Cette ____ me fait pleurer.', 'scène', 'Esta cena me faz chorar.'),
        x('On a coupé deux ____.', 'scènes', 'Cortaram duas cenas.', 'pc'),
      ],
      explanation: {
        lead: '**Scène** é "palco" e "cena". O "sc" soa só "s".',
        blocks: [
          block('Briga', 'Fazer uma "cena" é dar um escândalo.', [
            ['faire une **scène**', 'fazer um escândalo'],
          ]),
        ],
      },
    }),
    s('acteur', 'noun', {
      definition: 'homme qui joue dans un film',
      definitionPt: 'homem que atua num filme',
      translationPt: 'ator', english: 'actor', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('Cet ____ ne rit jamais.', 'acteur', 'Este ator nunca ri.'),
        x('Les ____ répètent la scène.', 'acteurs', 'Os atores ensaiam a cena.'),
        x("Il rêve d'être ____.", 'acteur', 'Ele sonha em ser ator.'),
      ],
      explanation: {
        lead: '**Acteur** é "ator". Atriz é **actrice**, com o "c" bem ouvido.',
        blocks: [
          block('"-teur" e "-trice"', 'O par de muitas profissões.', [
            ['un ac**teur**', 'um ator'],
            ['une ac**trice**', 'uma atriz', 'yn aktʁis'],
          ]),
        ],
      },
    }),
    s('diable', 'noun', {
      definition: 'être méchant avec des cornes, dans la religion',
      definitionPt: 'ser malvado com chifres, na religião',
      translationPt: 'diabo', english: 'devil', gender: 'm', topics: ['people'],
      examples: [
        x("Le ____ danse devant l'église.", 'diable', 'O diabo dança na frente da igreja.'),
        x('Des petits ____ courent partout.', 'diables', 'Diabinhos correm por todo lado.'),
        x('Où ____ est mon masque ?', 'diable', 'Onde diabos está a minha máscara?'),
      ],
      explanation: {
        lead: '**Diable** é "diabo". O "l" aparece, como em table.',
        blocks: [
          block('Muito longe', 'Mora-se "no diabo".', [
            ["c'est au **diable** !", 'é onde Judas perdeu as botas!'],
          ]),
        ],
      },
    }),
    s('fantôme', 'noun', {
      definition: 'mort qui revient faire peur aux vivants',
      definitionPt: 'morto que volta para assustar os vivos',
      translationPt: 'fantasma', english: 'ghost', gender: 'm', topics: ['people'],
      examples: [
        x('Il y a un ____ dans cette maison.', 'fantôme', 'Tem um fantasma nesta casa.'),
        x('Je ne crois pas aux ____.', 'fantômes', 'Eu não acredito em fantasmas.'),
        x('On dirait que tu as vu un ____.', 'fantôme', 'Parece que você viu um fantasma.'),
      ],
      explanation: {
        lead: '**Fantôme** é "fantasma". O **"ô"** guarda o "s" que sumiu.',
        blocks: [
          block('O chapéu e o "s"', 'Mais um par.', [
            ['fant**ô**me', 'fanta**s**ma'],
            ['h**ô**pital', 'ho**s**pital'],
          ]),
        ],
      },
    }),
    s('monstre', 'noun', {
      definition: 'animal ou être qui fait très peur',
      definitionPt: 'animal ou ser que dá muito medo',
      translationPt: 'monstro', english: 'monster', gender: 'm', topics: ['people', 'animals'],
      examples: [
        x('Le ____ a trois têtes.', 'monstre', 'O monstro tem três cabeças.'),
        x("J'ai un travail ____.", 'monstre', 'Eu tenho um trabalho monstruoso.'),
        x("Il n'y a pas de ____ sous le lit.", 'monstres', 'Não tem monstros embaixo da cama.'),
      ],
      explanation: {
        lead: '**Monstre** é "monstro". O **"on"** é nasal.',
        blocks: [
          block('Enorme', 'Na conversa, vem depois do nome.', [
            ['un succès **monstre**', 'um sucesso enorme'],
          ]),
        ],
      },
    }),
    s('reine', 'noun', {
      definition: 'femme du roi, ou femme qui dirige un pays',
      definitionPt: 'mulher do rei, ou mulher que governa um país',
      translationPt: 'rainha', english: 'queen', gender: 'f', topics: ['people'],
      antonym: ['roi', 'rei'],
      examples: [
        x('La ____ du carnaval arrive !', 'reine', 'A rainha do carnaval está chegando!'),
        x('Il y a eu des ____ très puissantes.', 'reines', 'Houve rainhas muito poderosas.', 'pc'),
        x('Ma mère est la ____ du gâteau.', 'reine', 'Minha mãe é a rainha do bolo.'),
      ],
      explanation: {
        lead: '**Reine** é "rainha". O **"ei"** soa "é": "rén".',
        blocks: [
          block('Rei e rainha', 'O casal do baralho e do xadrez.', [
            ['le **roi**', 'o rei'],
            ['la **reine**', 'a rainha'],
          ]),
          block('No baralho', 'A carta é a "dama".', [
            ['la **dame** de cœur', 'a dama de copas'],
          ]),
        ],
      },
    }),
    s('couronne', 'noun', {
      definition: "cercle d'or sur la tête d'un roi",
      definitionPt: 'círculo de ouro na cabeça de um rei',
      translationPt: 'coroa', english: 'crown', gender: 'f', topics: ['clothes'],
      examples: [
        x('Sa ____ est en papier doré.', 'couronne', 'A coroa dela é de papel dourado.'),
        x('Le roi a perdu sa ____.', 'couronne', 'O rei perdeu a coroa.', 'pc'),
        x('Des ____ de fleurs décorent la rue.', 'couronnes', 'Coroas de flores enfeitam a rua.'),
      ],
      explanation: {
        lead: '**Couronne** é "coroa". O nosso "-oa" vira **"-onne"**.',
        blocks: [
          block('Bolo de Reis', 'Quem acha a fava ganha a coroa.', [
            ['la galette des **rois**', 'o bolo de Reis'],
          ]),
        ],
      },
    }),
    s('magie', 'noun', {
      definition: 'art de faire des choses impossibles',
      definitionPt: 'arte de fazer coisas impossíveis',
      translationPt: 'magia, mágica', english: 'magic', gender: 'f', topics: ['hobbies'],
      examples: [
        x("C'est de la ____ !", 'magie', 'É mágica!'),
        x("La ____ de la nuit m'a surpris.", 'magie', 'A magia da noite me surpreendeu.', 'pc'),
        x('Il fait des tours de ____.', 'magie', 'Ele faz truques de mágica.'),
      ],
      explanation: {
        lead: '**Magie** é "magia" e "mágica", a do ilusionista.',
        blocks: [
          block('O mágico', 'Quem faz.', [
            ['un **magicien**', 'um mágico'],
          ]),
        ],
      },
    }),
    s('tradition', 'noun', {
      definition: "habitude ancienne d'un peuple",
      definitionPt: 'costume antigo de um povo',
      translationPt: 'tradição', english: 'tradition', gender: 'f', topics: ['people'],
      examples: [
        x("C'est une ____ de famille.", 'tradition', 'É uma tradição de família.'),
        x('Les ____ changent lentement.', 'traditions', 'As tradições mudam devagar.'),
        x('Par ____, on brûle les masques.', 'tradition', 'Por tradição, queimam-se as máscaras.'),
      ],
      explanation: {
        lead: '**Tradition** é "tradição". O **"-tion"** soa "ssiõ".',
        blocks: [
          block('"-ção" vira "-tion"', 'A regra que mais rende.', [
            ['tradi**tion**', 'tradição'],
            ['situa**tion**', 'situação'],
            ['solu**tion**', 'solução'],
          ]),
        ],
      },
    }),
    s('instrument', 'noun', {
      definition: 'objet pour faire de la musique',
      definitionPt: 'objeto para fazer música',
      translationPt: 'instrumento', english: 'instrument', gender: 'm', topics: ['music'],
      examples: [
        x("Tu joues d'un ____ ?", 'instrument', 'Você toca algum instrumento?'),
        x('Ces ____ sont en bambou.', 'instruments', 'Estes instrumentos são de bambu.'),
        x('Le tambour est un ____ ancien.', 'instrument', 'O tambor é um instrumento antigo.'),
      ],
      explanation: {
        lead: '**Instrument** é "instrumento". Tem dois sons nasais e o "t" mudo.',
        blocks: [
          block('Tocar: jouer de', 'Instrumento com **"de"**, esporte com **"à"**.', [
            ['jouer **du** piano', 'tocar piano'],
            ['jouer **au** foot', 'jogar futebol'],
          ]),
        ],
      },
    }),
    s('piano', 'noun', {
      definition: 'grand instrument avec des touches noires et blanches',
      definitionPt: 'grande instrumento com teclas pretas e brancas',
      translationPt: 'piano', english: 'piano', gender: 'm', topics: ['music'],
      examples: [
        x('Elle joue du ____ depuis toujours.', 'piano', 'Ela toca piano desde sempre.'),
        x('Le ____ est au fond du bar.', 'piano', 'O piano fica no fundo do bar.'),
        x('Il répare de vieux ____.', 'pianos', 'Ele conserta pianos velhos.'),
      ],
      explanation: {
        lead: '**Piano** é "piano". A força vai para o fim: "pia-nô".',
        blocks: [
          block('Devagar', 'Na conversa, "ir piano" é ir com calma.', [
            ['vas-y **piano**', 'vá com calma'],
          ]),
        ],
      },
    }),
    s('envie', 'noun', {
      definition: "désir d'avoir ou de faire quelque chose ; aussi, jalousie",
      definitionPt: 'desejo de ter ou de fazer alguma coisa; também, inveja',
      translationPt: 'vontade; inveja', english: 'desire, urge; envy', gender: 'f', topics: ['feelings'],
      examples: [
        x("J'ai ____ de danser !", 'envie', 'Estou com vontade de dançar!'),
        x("Tu as ____ d'une glace ?", 'envie', 'Você está com vontade de um sorvete?'),
        x("Ses voisins meurent d'____.", 'envie', 'Os vizinhos dela morrem de inveja.'),
      ],
      explanation: {
        lead: 'Falso amigo: **envie** é, quase sempre, "vontade". Enviar é **envoyer**.',
        blocks: [
          block('Estar com vontade de', 'Mais comum na conversa que vouloir.', [
            ["j'ai **envie de** dormir", 'estou com vontade de dormir'],
            ["j'ai **envie de** toi", 'eu te desejo'],
          ]),
        ],
      },
    }),
    s('type', 'noun', {
      definition: 'sorte, modèle ; aussi, homme, dans la langue familière',
      definitionPt: 'tipo, modelo; também, homem, na linguagem informal',
      translationPt: 'tipo; cara', english: 'type, kind; guy', gender: 'm', topics: ['people', 'descriptions'],
      examples: [
        x('Quel ____ de musique tu écoutes ?', 'type', 'Que tipo de música você escuta?'),
        x("C'est un ____ bien.", 'type', 'É um cara legal.'),
        x('Il y a trois ____ de masques.', 'types', 'Há três tipos de máscara.'),
      ],
      explanation: {
        lead: '**Type** é "tipo" e, na conversa, "cara", "sujeito".',
        blocks: [
          block('O cara', 'Do neutro ao informal.', [
            ['un **homme**', 'um homem'],
            ['un **type**', 'um cara'],
            ['un **mec**', 'um cara (mais informal)'],
          ]),
        ],
      },
    }),
    s('copain', 'noun', {
      definition: 'ami, dans la langue familière ; aussi, petit ami',
      definitionPt: 'amigo, na linguagem informal; também, namorado',
      translationPt: 'amigo, colega; namorado', english: 'buddy; boyfriend', gender: 'm', topics: ['people'],
      antonym: ['ennemi', 'inimigo'],
      examples: [
        x("C'est un ____ d'école.", 'copain', 'É um amigo da escola.'),
        x('Son ____ est musicien.', 'copain', 'O namorado dela é músico.'),
        x('Je sors avec des ____.', 'copains', 'Eu vou sair com uns amigos.'),
      ],
      explanation: {
        lead: '**Copain** é "amigo" na conversa. Com mon, costuma ser "namorado".',
        blocks: [
          block('Amigo ou namorado?', 'O possessivo entrega.', [
            ['**un** copain', 'um amigo'],
            ['**mon** copain', 'o meu namorado'],
          ]),
          block('Feminino', 'Amiga ou namorada.', [
            ['une **copine**', 'uma amiga'],
          ]),
        ],
      },
    }),
    s('blague', 'noun', {
      definition: 'histoire courte pour faire rire',
      definitionPt: 'história curta para fazer rir',
      translationPt: 'piada, brincadeira', english: 'joke', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Il raconte toujours la même ____.', 'blague', 'Ele sempre conta a mesma piada.'),
        x('Tes ____ sont nulles !', 'blagues', 'Suas piadas são péssimas!'),
        x("C'était une ____ !", 'blague', 'Era brincadeira!', 'im'),
      ],
      explanation: {
        lead: '**Blague** é "piada". O "u" só segura o "g" duro.',
        blocks: [
          block('Sério?!', 'Para quem não acredita.', [
            ['sans **blague** !', 'não brinca!'],
          ]),
        ],
      },
    }),
    s('effrayant', 'adjective', {
      definition: 'qui fait peur',
      definitionPt: 'que dá medo',
      translationPt: 'assustador', english: 'scary', topics: ['descriptions'],
      examples: [
        x('Ton masque est ____ !', 'effrayant', 'Sua máscara é assustadora!'),
        x('Quelle histoire ____ !', 'effrayante', 'Que história assustadora!'),
        x('Ses yeux étaient ____.', 'effrayants', 'Os olhos dele eram assustadores.', 'im'),
      ],
      explanation: {
        lead: '**Effrayant** é "assustador". Lembre do inglês "afraid": é da mesma família.',
        blocks: [
          block('Filme de terror', 'O francês diz "de medo" ou "de horror".', [
            ["un film d'**horreur**", 'um filme de terror', 'œ̃ film dɔʁœʁ'],
          ]),
        ],
      },
    }),
    s('magique', 'adjective', {
      definition: "qui semble venir d'un autre monde",
      definitionPt: 'que parece vir de outro mundo',
      translationPt: 'mágico', english: 'magical', topics: ['descriptions'],
      examples: [
        x('La nuit était ____.', 'magique', 'A noite estava mágica.', 'im'),
        x('Dis le mot ____ !', 'magique', 'Diga a palavrinha mágica!', 'i'),
        x('Ses potions ____ ne marchent pas.', 'magiques', 'As poções mágicas dele não funcionam.'),
      ],
      explanation: {
        lead: '**Magique** é "mágico" adjetivo. A pessoa é **magicien**.',
        blocks: [
          block('A palavrinha mágica', 'A resposta esperada.', [
            ["**s'il te plaît**", 'por favor'],
          ]),
        ],
      },
    }),
    s('bizarre', 'adjective', {
      definition: 'pas normal, étrange',
      definitionPt: 'que não é normal, estranho',
      translationPt: 'esquisito, estranho', english: 'weird, odd', topics: ['descriptions'],
      antonym: ['normal', 'normal'],
      examples: [
        x('Quel bruit ____ !', 'bizarre', 'Que barulho esquisito!'),
        x('Il a des idées ____.', 'bizarres', 'Ele tem ideias esquisitas.'),
        x("C'est ____, il n'est pas là.", 'bizarre', 'Que estranho, ele não está.'),
      ],
      explanation: {
        lead: '**Bizarre** é "esquisito", mais leve que o nosso "bizarro".',
        blocks: [
          block('Falso amigo: exquis', 'Não é "esquisito", é "delicioso".', [
            ["c'est **bizarre**", 'é esquisito'],
            ["c'est **exquis**", 'é delicioso', 'sɛt‿ɛkski'],
          ]),
        ],
      },
    }),
    s('gai', 'adjective', {
      definition: 'joyeux, plein de bonne humeur',
      definitionPt: 'alegre, cheio de bom humor',
      translationPt: 'alegre', english: 'cheerful', topics: ['feelings', 'descriptions'],
      antonym: ['triste', 'triste'],
      examples: [
        x('La musique est très ____.', 'gaie', 'A música é muito alegre.'),
        x('Il est toujours ____ le matin.', 'gai', 'Ele está sempre alegre de manhã.'),
        x("J'aime les couleurs ____.", 'gaies', 'Eu gosto de cores alegres.'),
      ],
      explanation: {
        lead: '**Gai** é "alegre". Para "gay", o francês escreve e fala **gay**.',
        blocks: [
          block('Joyeux ou gai?', 'Joyeux é o das festas.', [
            ['**joyeux** anniversaire !', 'feliz aniversário!', 'ʒwajøz‿anivɛʁsɛʁ'],
          ]),
        ],
      },
    }),
    s('populaire', 'adjective', {
      definition: 'aimé par beaucoup de gens ; aussi, du peuple',
      definitionPt: 'amado por muita gente; também, do povo',
      translationPt: 'popular', english: 'popular', topics: ['descriptions', 'people'],
      examples: [
        x('Cette fête est très ____.', 'populaire', 'Esta festa é muito popular.'),
        x("C'est un quartier ____.", 'populaire', 'É um bairro popular.'),
        x('Ses chansons sont ____ ici.', 'populaires', 'As músicas dela são populares aqui.'),
      ],
      explanation: {
        lead: '**Populaire** é "popular". O "-ar" vira **"-aire"**.',
        blocks: [
          block('"-ar" e "-aire"', 'Mais dois.', [
            ['popul**aire**', 'popular'],
            ['scol**aire**', 'escolar'],
            ['sol**aire**', 'solar'],
          ]),
        ],
      },
    }),
    s('laid', 'adjective', {
      definition: 'pas beau du tout',
      definitionPt: 'nem um pouco bonito',
      translationPt: 'feio', english: 'ugly', topics: ['descriptions'],
      antonym: ['beau', 'bonito'],
      examples: [
        x('Ce monstre est vraiment ____.', 'laid', 'Este monstro é feio mesmo.'),
        x('Cette statue est ____.', 'laide', 'Esta estátua é feia.'),
        x('Les masques les plus ____ gagnent.', 'laids', 'As máscaras mais feias ganham.'),
      ],
      explanation: {
        lead: '**Laid** é "feio". Na conversa, usa-se **moche**. O "d" é mudo.',
        blocks: [
          block('Feio e leite', 'Laid e lait soam iguais.', [
            ['il est **laid**', 'ele é feio'],
            ['du **lait**', 'leite'],
          ]),
        ],
      },
    }),
    s('original', 'adjective', {
      definition: "qui ne ressemble à rien d'autre ; aussi, qui est le premier",
      definitionPt: 'que não se parece com nada mais; também, que é o primeiro',
      translationPt: 'original', english: 'original', topics: ['descriptions'],
      examples: [
        x('Quel costume ____ !', 'original', 'Que fantasia original!'),
        x('La version ____ est en créole.', 'originale', 'A versão original é em crioulo.'),
        x('Ses idées sont ____.', 'originales', 'As ideias dela são originais.'),
      ],
      explanation: {
        lead: '**Original** é "original". O plural masculino é **originaux**.',
        blocks: [
          block('No cinema', 'VO é o som original, com legendas.', [
            ['en **VO**', 'legendado, no som original', 'ɑ̃ veo'],
          ]),
        ],
      },
    }),
    s('fantastique', 'adjective', {
      definition: 'formidable ; aussi, avec des êtres imaginaires',
      definitionPt: 'formidável; também, com seres imaginários',
      translationPt: 'fantástico', english: 'fantastic', topics: ['descriptions'],
      examples: [
        x("C'était une soirée ____ !", 'fantastique', 'Foi uma noite fantástica!', 'im'),
        x("J'écris des histoires ____.", 'fantastiques', 'Eu escrevo histórias fantásticas.'),
        x('Tu as été ____ sur scène.', 'fantastique', 'Você foi fantástico no palco.', 'pc'),
      ],
      explanation: {
        lead: '**Fantastique** é "fantástico". O começo é nasal: "fã-tas-tik".',
        blocks: [
          block('Elogios fortes', 'Escolha o seu.', [
            ['**génial** !', 'genial!'],
            ['**fantastique** !', 'fantástico!'],
            ['**incroyable** !', 'incrível!'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Ça te dit ?', {
      definition: 'pour proposer une sortie à un ami',
      definitionPt: 'para convidar um amigo para um programa',
      translationPt: 'topa? está a fim?', english: 'Are you up for it?', topics: ['communication', 'greetings'],
      example: { text: 'On va au bal ce soir, ça te ____ ?', answer: 'dit', wrong: ['parle', 'va', 'sait'], pt: 'Vamos ao baile hoje à noite, topa?' },
      explanation: {
        lead: 'Ao pé da letra, "isso te diz?". Para uma pessoa formal, **ça vous dit ?**',
        blocks: [
          block('Convite e resposta', 'O diálogo inteiro.', [
            ["ça te **dit** d'aller au bal ?", 'está a fim de ir ao baile?'],
            ['**carrément** !', 'com certeza! (informal)'],
          ]),
        ],
      },
    }),
    p("Je n'en reviens pas !", {
      definition: 'quand on est très étonné',
      definitionPt: 'quando se está muito espantado',
      translationPt: 'não acredito! estou pasmo!', english: "I can't believe it!", topics: ['feelings'],
      example: { text: "Il a gagné ? Je n'en ____ pas !", answer: 'reviens', wrong: ['retourne', 'rentre', 'rends'], pt: 'Ele ganhou? Não acredito!' },
      explanation: {
        lead: 'Ao pé da letra, "não volto disso": o susto te levou longe.',
        blocks: [
          block('No passado', 'Para contar o espanto depois.', [
            ["je n'en **revenais** pas", 'eu não acreditava', 'ʒə nɑ̃ ʁəvənɛ pa'],
          ]),
        ],
      },
    }),
    p('Tu plaisantes ?', {
      definition: "quand on ne croit pas ce qu'on entend",
      definitionPt: 'quando não se acredita no que se ouve',
      translationPt: 'você está brincando?', english: 'Are you kidding?', topics: ['communication', 'feelings'],
      example: { text: 'Deux cents euros ? Tu ____ ?', answer: 'plaisantes', wrong: ['proposes', 'devines', 'racontes'], pt: 'Duzentos euros? Você está brincando?' },
      explanation: {
        lead: 'Plaisanter é "brincar" com palavras. Brincar com brinquedo é **jouer**.',
        blocks: [
          block('Dois brincar', 'Um com a boca; o outro com as mãos.', [
            ['je **plaisante** !', 'estou brincando!'],
            ['les enfants **jouent**', 'as crianças brincam'],
          ]),
        ],
      },
    }),
    p('Laisse tomber !', {
      definition: "pour dire à un ami que ce n'est pas important",
      definitionPt: 'para dizer a um amigo que não é importante',
      translationPt: 'deixa pra lá!', english: 'Never mind!', topics: ['communication'],
      example: { text: "C'est trop compliqué. ____ tomber !", answer: 'Laisse', wrong: ['Donne', 'Mets', 'Pose'], pt: 'É complicado demais. Deixa pra lá!' },
      explanation: {
        lead: 'Ao pé da letra, "deixe cair".',
        blocks: [
          block('Deixar ou largar', 'Com uma pessoa, é terminar o namoro.', [
            ['**laisse** tomber', 'deixa pra lá'],
            ["elle l'a **laissé** tomber", 'ela largou dele'],
          ]),
        ],
      },
    }),
    p('Amuse-toi bien !', {
      definition: "pour quelqu'un qui part à une fête",
      definitionPt: 'para alguém que vai a uma festa',
      translationPt: 'divirta-se!', english: 'Have fun!', topics: ['greetings', 'feelings'],
      example: { text: 'Tu vas au carnaval ? ____-toi bien !', answer: 'Amuse', wrong: ['Dépêche', 'Trompe', 'Lève'], pt: 'Você vai ao carnaval? Divirta-se!' },
      explanation: {
        lead: "Vem de **s'amuser**. Para um grupo, diga **amusez-vous bien !**",
        blocks: [
          block('Bons desejos', 'O francês tem um para cada saída.', [
            ['**bon** courage !', 'boa sorte! (para algo difícil)'],
            ['**bonne** soirée !', 'boa noite! (para quem vai sair)'],
          ]),
        ],
      },
    }),
  ],
}
