import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 77: Montmartre. The hill of painters: love, cabaret and bohemian life.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:27'].boss

export const phase77: Phase = {
  id: 'fr:b2:27',
  number: 77,
  cefr: 'B2',
  city: 'Montmartre',
  region: 'França',
  arrival: 'Escadas, videiras, um moinho e dez pintores oferecendo o seu retrato. Paris está lá embaixo, inteira. O micro-ônibus sobe a ladeira devagar e sai com cara de quem quer posar.',
  senses: [
    s('esquisser', 'verb', {
      definition: 'dessiner vite les grandes lignes',
      definitionPt: 'desenhar rápido as linhas principais',
      translationPt: 'esboçar', english: 'to sketch', topics: ['hobbies', 'actions'],
      examples: [
        x('Il ____ ton portrait, sans le menton.', 'esquisse', 'Ele esboça o seu retrato, sem o queixo.'),
        x('Elle a ____ un sourire, puis un non.', 'esquissé', 'Ela esboçou um sorriso, depois um não.', 'pc'),
        x("J'aime ____ les gens dans le métro.", 'esquisser', 'Gosto de esboçar as pessoas no metrô.', 'inf'),
      ],
      explanation: {
        lead: 'Sorriso e passo de dança também se esboçam, como em português.',
        blocks: [
          block('No salão', 'Tímido, mas foi.', [
            ['**esquisser** un pas de danse', 'ensaiar um passo de dança'],
          ]),
        ],
      },
    }),
    s('croquer', 'verb', {
      definition: 'mordre dans une chose dure ; aussi, dessiner vite',
      definitionPt: 'morder uma coisa dura; também, desenhar rápido',
      translationPt: 'morder, rabiscar', english: 'to crunch, to sketch', topics: ['actions', 'food'],
      examples: [
        x('Adam ____ la pomme, on connaît la suite.', 'croque', 'Adão morde a maçã, a gente conhece o resto.'),
        x("Elle m'a ____ en trois traits.", 'croqué', 'Ela me desenhou em três traços.', 'pc'),
        x('Ce bébé est à ____ !', 'croquer', 'Este bebê é uma gracinha, dá vontade de morder!', 'inf'),
      ],
      explanation: {
        lead: 'O sanduíche nasceu num café em 1910: **le croque-monsieur**. Com ovo em cima? **Madame**!',
        blocks: [
          block('No café', 'Com chapéu de ovo.', [
            ['un **croque**-madame', 'um croque-madame'],
          ]),
        ],
      },
    }),
    s('séduire', 'verb', {
      definition: "plaire à quelqu'un et le charmer",
      definitionPt: 'agradar a alguém e encantá-lo',
      translationPt: 'seduzir', english: 'to seduce', topics: ['feelings', 'actions'],
      examples: [
        x('Il ____ les clientes et leurs maris.', 'séduit', 'Ele seduz as clientes e os maridos delas.'),
        x("Cette rue m'a ____ en une minute.", 'séduit', 'Esta rua me seduziu em um minuto.', 'pc'),
        x('Pour ____, il récite la carte des vins.', 'séduire', 'Para seduzir, ele recita a carta de vinhos.', 'inf'),
      ],
      explanation: {
        lead: 'Segue **conduire**: **je séduis**, **séduit**. Uma ideia também seduz: **ça me séduit**.',
        blocks: [
          block('Uma ideia', 'Sem batom.', [
            ['ce projet me **séduit**', 'gostei desse projeto'],
          ]),
        ],
      },
    }),
    s('draguer', 'verb', {
      definition: "essayer de plaire à quelqu'un (familier)",
      definitionPt: 'tentar agradar a alguém (informal)',
      translationPt: 'paquerar, dar em cima', english: 'to hit on', topics: ['feelings'],
      examples: [
        x('Il ____ même au supermarché, rayon fromages.', 'drague', 'Ele paquera até no supermercado, na seção de queijos.'),
        x("On m'a ____ avec un poème de Prévert.", 'dragué', 'Deram em cima de mim com um poema de Prévert.', 'pc'),
        x('Tu ne vas pas ____ le dentiste !', 'draguer', 'Você não vai dar em cima do dentista!', 'inf'),
      ],
      explanation: {
        lead: 'Antes era limpar o fundo do rio com rede. Peixe ou namorada, vale o que vier.',
        blocks: [
          block('O especialista', 'Camisa aberta.', [
            ['un gros **dragueur**', 'um paquerador inveterado'],
          ]),
        ],
      },
    }),
    s('vivoter', 'verb', {
      definition: "vivre avec très peu d'argent",
      definitionPt: 'viver com muito pouco dinheiro',
      translationPt: 'sobreviver com pouco, ir levando', english: 'to scrape by', topics: ['money', 'actions'],
      examples: [
        x('Le peintre ____ de portraits de chiens.', 'vivote', 'O pintor vai levando com retratos de cachorros.'),
        x('Ils ont ____ dix ans sous ce toit.', 'vivoté', 'Eles foram levando por dez anos debaixo deste teto.', 'pc'),
        x("Je préfère ____ ici que m'ennuyer ailleurs.", 'vivoter', 'Prefiro viver com pouco aqui a me entediar em outro lugar.', 'inf'),
      ],
      explanation: {
        lead: '**-oter** diminui o verbo: **vivre**, **vivoter**; **tousser**, **toussoter**.',
        blocks: [
          block('-oter, pequenininho', 'Tosse de reunião.', [
            ['**toussoter** poliment', 'tossir de leve, com educação'],
          ]),
        ],
      },
    }),
    s('croquis', 'noun', {
      definition: 'dessin rapide',
      definitionPt: 'desenho rápido',
      translationPt: 'croqui, esboço', english: 'quick sketch', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Un ____ sur la nappe a payé le dîner.', 'croquis', 'Um croqui na toalha pagou o jantar.', 'pc'),
        x('Le ____ est meilleur que le tableau.', 'croquis', 'O croqui é melhor que o quadro.'),
        x("Trois ____ d'un chat qui refuse de poser.", 'croquis', 'Três croquis de um gato que se recusa a posar.'),
      ],
      explanation: {
        lead: '"S" mudo: "krô-ki". Do verbo **croquer**. A explicação de caneta: **je te fais un croquis ?**',
        blocks: [
          block('Desenhar para explicar', 'Ironia fina.', [
            ['tu veux un **dessin** ?', 'quer que eu desenhe?'],
          ]),
        ],
      },
    }),
    s('caricature', 'noun', {
      definition: 'portrait qui exagère les défauts pour faire rire',
      definitionPt: 'retrato que exagera os defeitos para fazer rir',
      translationPt: 'caricatura', english: 'caricature', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Sur ma ____, je suis un nez avec des pieds.', 'caricature', 'Na minha caricatura, sou um nariz com pés.'),
        x('Une ____ à vingt euros, dispute comprise.', 'caricature', 'Uma caricatura por vinte euros, briga incluída.'),
        x('Des ____ de ministres dans tout le bistrot.', 'caricatures', 'Caricaturas de ministros pelo bistrô todo.'),
      ],
      explanation: {
        lead: 'De uma palavra italiana: "carregar". O desenhista carrega na tinta e no queixo.',
        blocks: [
          block('Quem faz', 'Sem piedade.', [
            ['un **caricaturiste** de rue', 'um caricaturista de rua'],
          ]),
        ],
      },
    }),
    s('palette', 'noun', {
      definition: 'planche où le peintre mélange ses couleurs',
      definitionPt: 'tábua onde o pintor mistura as cores',
      translationPt: 'paleta', english: 'palette', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Sa ____ ressemble à un accident de pizza.', 'palette', 'A paleta dele parece um acidente de pizza.'),
        x('Une ____ de gris pour peindre lundi.', 'palette', 'Uma paleta de cinzas para pintar a segunda-feira.'),
        x("Des ____ sèches au mur de l'atelier.", 'palettes', 'Paletas secas na parede do ateliê.'),
      ],
      explanation: {
        lead: 'No açougue: **la palette de porc**. No depósito, o estrado de madeira: **une palette** também!',
        blocks: [
          block('No depósito', 'Vira sofá na varanda.', [
            ['un canapé en **palettes**', 'um sofá de paletes'],
          ]),
        ],
      },
    }),
    s('butte', 'noun', {
      definition: 'petite colline',
      definitionPt: 'pequena colina',
      translationPt: 'colina, outeiro', english: 'hill', gender: 'f', topics: ['places', 'nature'],
      examples: [
        x('La ____ se mérite : deux cents marches.', 'Butte', 'A colina se conquista: duzentos degraus.'),
        x('Une ____ de terre au milieu du jardin.', 'butte', 'Um montinho de terra no meio do jardim.'),
        x('Les ____ de Paris avaient des moulins.', 'buttes', 'As colinas de Paris tinham moinhos.', 'im'),
      ],
      explanation: {
        lead: 'Aqui, com maiúscula, só existe uma: **la Butte**, Montmartre. "But" soa igual a **but**, gol, com "t".',
        blocks: [
          block('Contra problemas', 'Bater de frente.', [
            ['être en **butte** aux critiques', 'ser alvo de críticas'],
          ]),
        ],
      },
    }),
    s('danseuse', 'noun', {
      definition: 'femme dont le métier est de danser',
      definitionPt: 'mulher cuja profissão é dançar',
      translationPt: 'dançarina', english: 'dancer', gender: 'f', topics: ['work', 'hobbies'],
      examples: [
        x('La ____ lève la jambe plus haut que le lustre.', 'danseuse', 'A dançarina levanta a perna mais alto que o lustre.'),
        x('Une ____ de Degas remet son chausson.', 'danseuse', 'Uma bailarina de Degas ajeita a sapatilha.'),
        x('Les ____ mangent des frites après minuit.', 'danseuses', 'As dançarinas comem batata frita depois da meia-noite.'),
      ],
      explanation: {
        lead: 'Pedalar em pé na bicicleta: **en danseuse**! Os ciclistas de Bruges adoram.',
        blocks: [
          block('De bicicleta', 'Na subida.', [
            ['monter en **danseuse**', 'subir pedalando em pé'],
          ]),
        ],
      },
    }),
    s('cancan', 'noun', {
      definition: "danse rapide où l'on lève les jambes ; au pluriel, ragots",
      definitionPt: 'dança rápida em que se levantam as pernas; no plural, fofocas',
      translationPt: 'cancã, fofocas', english: 'cancan', gender: 'm', topics: ['hobbies', 'communication'],
      examples: [
        x('Le ____ a fait trembler les verres et les maris.', 'cancan', 'O cancã fez tremer os copos e os maridos.', 'pc'),
        x("Un ____ sans entraînement, puis l'hôpital.", 'cancan', 'Um cancã sem treino, depois o hospital.'),
        x('Les ____ du quartier arrivent avant le pain.', 'cancans', 'As fofocas do bairro chegam antes do pão.'),
      ],
      explanation: {
        lead: 'Completo: **le French cancan**. O pato também: **coin-coin**, e fofoca como ele.',
        blocks: [
          block('Fofocar', 'Na escada.', [
            ["**cancaner** dans l'escalier", 'fofocar na escada'],
          ]),
        ],
      },
    }),
    s('absinthe', 'noun', {
      definition: 'alcool vert très fort des artistes',
      definitionPt: 'bebida verde muito forte dos artistas',
      translationPt: 'absinto', english: 'absinthe', gender: 'f', topics: ['food'],
      examples: [
        x("L'____ était surnommée « la fée verte ».", 'absinthe', 'O absinto era apelidado de "a fada verde".', 'im'),
        x("Une ____, et le moulin s'est mis à parler.", 'absinthe', 'Um absinto, e o moinho começou a falar.', 'pc'),
        x("On versait l'____ sur un sucre.", 'absinthe', 'Derramava-se o absinto sobre um cubo de açúcar.', 'im'),
      ],
      explanation: {
        lead: 'Feminina. Proibida em 1915, liberada em 2011. O pastis de Marselha nasceu para substituí-la.',
        blocks: [
          block('O apelido', 'Asas incluídas.', [
            ['la **fée** verte', 'a fada verde'],
          ]),
        ],
      },
    }),
    s('ivrogne', 'noun', {
      definition: 'personne qui boit trop, tout le temps',
      definitionPt: 'pessoa que bebe demais, o tempo todo',
      translationPt: 'bêbado, beberrão', english: 'drunkard', gender: 'm', topics: ['people'],
      examples: [
        x("L'____ discute avec un réverbère très patient.", 'ivrogne', 'O bêbado conversa com um poste muito paciente.'),
        x('Un vieil ____ connaissait tout Verlaine.', 'ivrogne', 'Um velho beberrão sabia Verlaine inteiro.', 'im'),
        x('Les ____ chantent, la lune applaudit.', 'ivrognes', 'Os bêbados cantam, a lua aplaude.'),
      ],
      explanation: {
        lead: "**Ivre** é estado, passa; **ivrogne** é hábito. Promessa de bêbado: **serment d'ivrogne**.",
        blocks: [
          block('A promessa', 'Amanhã eu paro.', [
            ["un serment d'**ivrogne**", 'uma promessa de bêbado'],
          ]),
        ],
      },
    }),
    s('bistrot', 'noun', {
      definition: 'petit café ou restaurant simple',
      definitionPt: 'pequeno café ou restaurante simples',
      translationPt: 'bistrô, boteco', english: 'bistro', gender: 'm', topics: ['food', 'places'],
      examples: [
        x('Au ____, le patron connaît mes chagrins.', 'bistrot', 'No bistrô, o dono conhece as minhas tristezas.'),
        x('Un ____ de quatre tables et une ardoise.', 'bistrot', 'Um bistrô de quatro mesas e uma lousa.'),
        x("Les ____ ferment, la rue s'éteint.", 'bistrots', 'Os bistrôs fecham, a rua se apaga.'),
      ],
      explanation: {
        lead: 'Lenda da Butte: soldados russos, em 1814, gritavam "bistro!", rápido! Linda e falsa.',
        blocks: [
          block('Na lousa', 'O prato do dia.', [
            ['le **plat** du jour', 'o prato do dia'],
          ]),
        ],
      },
    }),
    s('funiculaire', 'noun', {
      definition: 'petit train tiré par un câble sur une pente',
      definitionPt: 'trenzinho puxado por um cabo numa ladeira',
      translationPt: 'funicular', english: 'funicular', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ coûte un ticket de métro.', 'funiculaire', 'O funicular custa um bilhete de metrô.'),
        x('Un ____ en panne, bonjour les mollets.', 'funiculaire', 'Um funicular enguiçado, olá, panturrilhas.'),
        x("Les vieux ____ marchaient à l'eau.", 'funiculaires', 'Os funiculares antigos funcionavam a água.', 'im'),
      ],
      explanation: {
        lead: 'Economize: um bilhete ou duzentos e vinte e dois degraus.',
        blocks: [
          block('Ou a pé', 'Suas pernas decidem.', [
            ['monter à **pied**', 'subir a pé'],
          ]),
        ],
      },
    }),
    s('bohème', 'adjective', {
      definition: 'qui vit libre et sans règles, comme un artiste',
      definitionPt: 'que vive livre e sem regras, como um artista',
      translationPt: 'boêmio', english: 'bohemian', topics: ['descriptions', 'people'],
      examples: [
        x('Une vie ____, sans horaire ni chauffage.', 'bohème', 'Uma vida boêmia, sem horário nem aquecimento.'),
        x('Un quartier ____ aux loyers très bourgeois.', 'bohème', 'Um bairro boêmio com aluguéis bem burgueses.'),
        x('Des amis ____ et des chaises dépareillées.', 'bohèmes', 'Amigos boêmios e cadeiras descombinadas.'),
      ],
      explanation: {
        lead: 'Aznavour cantou aqui: **La Bohème**. E o burguês moderninho é **un bobo**!',
        blocks: [
          block('Bourgeois + bohème', 'De bicicleta e com queijo caro.', [
            ['un **bobo** parisien', 'um hipster parisiense de bairro chique'],
          ]),
        ],
      },
    }),
    s('amant', 'noun', {
      definition: "homme qui a une relation secrète avec quelqu'un ; aussi, amoureux",
      definitionPt: 'homem que tem uma relação secreta com alguém; também, apaixonado',
      translationPt: 'amante', english: 'lover', gender: 'm', topics: ['people', 'feelings'],
      examples: [
        x("L'____ est dans le placard, le mari dans la cuisine.", 'amant', 'O amante está no armário, o marido na cozinha.'),
        x("Son ____ écrivait mieux qu'il n'embrassait.", 'amant', 'O amante dela escrevia melhor do que beijava.', 'im'),
        x('Deux ____ sous un pont, la pluie complice.', 'amants', 'Dois amantes debaixo de uma ponte, a chuva cúmplice.'),
      ],
      explanation: {
        lead: 'A mulher é **une maîtresse**, a mesma palavra de professora! Contexto, por favor.',
        blocks: [
          block('Professora ou...', 'Depende da frase.', [
            ["la **maîtresse** d'école", 'a professora'],
          ]),
        ],
      },
    }),
    s('baiser', 'noun', {
      definition: "fait de poser ses lèvres sur quelqu'un",
      definitionPt: 'ato de pôr os lábios em alguém',
      translationPt: 'beijo', english: 'kiss', gender: 'm', topics: ['feelings'],
      examples: [
        x('Un ____ volé sous le réverbère.', 'baiser', 'Um beijo roubado debaixo do poste.'),
        x('Le ____ de Rodin a froid, il est en marbre.', 'Baiser', 'O Beijo de Rodin está com frio, é de mármore.'),
        x('Des ____ au bas de la lettre.', 'baisers', 'Beijos no fim da carta.'),
      ],
      explanation: {
        lead: 'PERIGO: como verbo, hoje é vulgar! Diga **embrasser**. Só o nome é inocente.',
        blocks: [
          block('O verbo seguro', 'Que já quis dizer abraçar.', [
            ["**embrasser** quelqu'un", 'beijar alguém'],
          ]),
        ],
      },
    }),
    s('jalousie', 'noun', {
      definition: 'peur de perdre la personne aimée ; aussi, envie',
      definitionPt: 'medo de perder a pessoa amada; também, inveja',
      translationPt: 'ciúme, inveja', english: 'jealousy', gender: 'f', topics: ['feelings'],
      antonym: ['confiance', 'confiança'],
      examples: [
        x('Sa ____ fouille les poches de mon manteau.', 'jalousie', 'O ciúme dele vasculha os bolsos do meu casaco.'),
        x('Une crise de ____ pour un pinceau prêté.', 'jalousie', 'Uma crise de ciúme por um pincel emprestado.'),
        x('Les petites ____ entre peintres font les grands musées.', 'jalousies', 'Os ciuminhos entre pintores fazem os grandes museus.'),
      ],
      explanation: {
        lead: 'A persiana também: **une jalousie**! Por ela, vê-se sem ser visto.',
        blocks: [
          block('A persiana', 'Um olho entre as lâminas.', [
            ['regarder par la **jalousie**', 'olhar pela persiana'],
          ]),
        ],
      },
    }),
    s('rupture', 'noun', {
      definition: "fin d'une relation ; aussi, fait de se casser",
      definitionPt: 'fim de uma relação; também, ato de se romper',
      translationPt: 'término, ruptura', english: 'breakup', gender: 'f', topics: ['feelings'],
      examples: [
        x('Après la ____, elle a repeint la cuisine.', 'rupture', 'Depois do término, ela pintou a cozinha.', 'pc'),
        x('Une ____ par texto, avec deux fautes.', 'rupture', 'Um término por mensagem, com dois erros.'),
        x('Toutes ses ____ ont une chanson.', 'ruptures', 'Todos os términos dele têm uma música.'),
      ],
      explanation: {
        lead: 'Produto esgotado: **en rupture de stock**. O coração, às vezes, idem.',
        blocks: [
          block('O verbo', 'Na chuva, de preferência.', [
            ['ils ont **rompu**', 'eles terminaram'],
          ]),
        ],
      },
    }),
    s('muse', 'noun', {
      definition: 'personne qui inspire un artiste',
      definitionPt: 'pessoa que inspira um artista',
      translationPt: 'musa', english: 'muse', gender: 'f', topics: ['people', 'hobbies'],
      examples: [
        x('La ____ a froid et réclame une pause.', 'muse', 'A musa está com frio e exige uma pausa.'),
        x('Sa ____ lui envoie la facture.', 'muse', 'A musa dele manda a conta.'),
        x('Neuf ____ grecques, et pas une seule cuisinière.', 'muses', 'Nove musas gregas, e nenhuma cozinheira.'),
      ],
      explanation: {
        lead: 'Elas moram no **musée**: a palavra quer dizer "casa das musas". Suzette mudou-se para o ateliê.',
        blocks: [
          block('Nove', 'A da história.', [
            ["**Clio**, la muse de l'histoire", 'Clio, a musa da história'],
          ]),
        ],
      },
    }),
    s('misère', 'noun', {
      definition: 'très grande pauvreté',
      definitionPt: 'pobreza muito grande',
      translationPt: 'miséria', english: 'extreme poverty', gender: 'f', topics: ['money'],
      antonym: ['richesse', 'riqueza'],
      examples: [
        x("La ____ semblait belle, vue de l'atelier d'en face.", 'misère', 'A miséria parecia bonita, vista do ateliê da frente.', 'im'),
        x('Il gagne une ____, mais il la peint bien.', 'misère', 'Ele ganha uma miséria, mas a pinta bem.'),
        x('Les petites ____ du matin : plus de café.', 'misères', 'As pequenas misérias da manhã: acabou o café.'),
      ],
      explanation: {
        lead: 'Os miseráveis de Victor Hugo: **Les Misérables**. **Faire des misères**: atormentar alguém.',
        blocks: [
          block('Atormentar', 'Irmão mais velho.', [
            ['il me fait des **misères**', 'ele vive me atormentando'],
          ]),
        ],
      },
    }),
    s('célébrité', 'noun', {
      definition: "fait d'être très connu ; aussi, personne connue",
      definitionPt: 'fato de ser muito conhecido; também, pessoa conhecida',
      translationPt: 'fama, celebridade', english: 'fame, celebrity', gender: 'f', topics: ['people'],
      antonym: ['anonymat', 'anonimato'],
      examples: [
        x("La ____ arrive souvent après l'enterrement.", 'célébrité', 'A fama muitas vezes chega depois do enterro.'),
        x('Une ____ achète du dentifrice, scandale !', 'célébrité', 'Uma celebridade compra pasta de dente, escândalo!'),
        x('Des ____ sur le mur, signées au feutre.', 'célébrités', 'Celebridades na parede, autografadas com canetinha.'),
      ],
      explanation: {
        lead: 'Van Gogh vendeu quase nada em vida. No Brasil: "famoso quem?".',
        blocks: [
          block('De um dia', 'Warhol: quinze minutos.', [
            ['quinze minutes de **gloire**', 'quinze minutos de fama'],
          ]),
        ],
      },
    }),
    s('sulfureux', 'adjective', {
      definition: 'qui choque par son côté sexuel ou dangereux',
      definitionPt: 'que choca pelo lado sexual ou perigoso',
      translationPt: 'escandaloso, polêmico', english: 'scandalous', topics: ['descriptions', 'people'],
      examples: [
        x('Un roman ____ caché dans la Bible.', 'sulfureux', 'Um romance escandaloso escondido na Bíblia.'),
        x('Une réputation ____, et un chat obèse.', 'sulfureuse', 'Uma reputação escandalosa, e um gato obeso.'),
        x("Des affiches ____ pour l'époque : un genou !", 'sulfureuses', 'Cartazes escandalosos para a época: um joelho!'),
      ],
      explanation: {
        lead: 'Do **soufre**, enxofre, cheiro do diabo! Tudo faz sentido.',
        blocks: [
          block('O enxofre', 'Fósforo riscado.', [
            ['ça sent le **soufre**', 'cheira a enxofre (é perigoso)'],
          ]),
        ],
      },
    }),
    s('maudit', 'adjective', {
      definition: 'frappé par le malheur ou rejeté de tous',
      definitionPt: 'atingido pela desgraça ou rejeitado por todos',
      translationPt: 'maldito', english: 'cursed', topics: ['descriptions'],
      antonym: ['béni', 'abençoado'],
      examples: [
        x('Un poète ____ cherche une chambre avec balcon.', 'maudit', 'Um poeta maldito procura um quarto com sacada.'),
        x('Cette chaise est ____, tout le monde tombe.', 'maudite', 'Esta cadeira é amaldiçoada, todo mundo cai.'),
        x('Ces ____ escaliers, encore cent marches !', 'maudits', 'Essas malditas escadas, mais cem degraus!'),
      ],
      explanation: {
        lead: 'Verlaine criou a expressão em 1884: **les poètes maudits**: Rimbaud, Mallarmé...',
        blocks: [
          block('Verlaine', 'Gênio e desastre.', [
            ['un poète **maudit**', 'um poeta maldito'],
          ]),
        ],
      },
    }),
    s('fauché', 'adjective', {
      definition: 'sans argent (familier)',
      definitionPt: 'sem dinheiro (informal)',
      translationPt: 'duro, sem grana', english: 'broke', topics: ['money'],
      antonym: ['riche', 'rico'],
      examples: [
        x("Je suis ____, mais j'ai un joli chapeau.", 'fauché', 'Estou duro, mas tenho um chapéu bonito.'),
        x('Une danseuse ____ paie en pirouettes.', 'fauchée', 'Uma dançarina sem grana paga em piruetas.'),
        x('Les peintres ____ mangeaient au Lapin Agile.', 'fauchés', 'Os pintores sem grana comiam no Lapin Agile.', 'im'),
      ],
      explanation: {
        lead: 'Do verbo de Valensole, ceifar: **fauché comme les blés**. Você já é íntimo.',
        blocks: [
          block('O cabaré', 'O coelho da placa pula de uma panela.', [
            ['au **Lapin** Agile', 'no Lapin Agile (o Coelho Ágil)'],
          ]),
        ],
      },
    }),
    s('ressemblant', 'adjective', {
      definition: "qui a l'air du modèle, pour un portrait",
      definitionPt: 'que se parece com o modelo, no caso de um retrato',
      translationPt: 'parecido, fiel', english: 'lifelike', topics: ['descriptions', 'hobbies'],
      examples: [
        x("C'est ____, hélas, dit la cliente.", 'ressemblant', 'Está parecido, infelizmente, diz a cliente.'),
        x("Une photo très ____ de mon frère, ou d'un phoque.", 'ressemblante', 'Uma foto muito parecida com o meu irmão, ou com uma foca.'),
        x('Des portraits peu ____, mais flatteurs.', 'ressemblants', 'Retratos pouco fiéis, mas lisonjeiros.'),
      ],
      explanation: {
        lead: "De **ressembler à**. Dois iguaizinhos: **comme deux gouttes d'eau**.",
        blocks: [
          block('Iguaizinhos', 'Gota e gota.', [
            ["se ressembler comme deux **gouttes** d'eau", 'ser cara de um, focinho do outro'],
          ]),
        ],
      },
    }),
    s('raté', 'adjective', {
      definition: "mal réussi ; aussi, qui n'a pas réussi sa vie",
      definitionPt: 'malfeito; também, que não teve sucesso na vida',
      translationPt: 'fracassado, malsucedido', english: 'failed', topics: ['descriptions', 'people'],
      antonym: ['réussi', 'bem-sucedido'],
      examples: [
        x('Un gâteau ____ devient un tableau moderne.', 'raté', 'Um bolo que deu errado vira um quadro moderno.'),
        x('Une coupe de cheveux ____, vite, un béret !', 'ratée', 'Um corte de cabelo que deu errado, rápido, uma boina!'),
        x('Des artistes ____ et des critiques aussi.', 'ratés', 'Artistas fracassados, e críticos também.'),
      ],
      explanation: {
        lead: 'De **rater**: perder o trem e errar o bolo. Trem, **train raté**; prova, **examen raté**.',
        blocks: [
          block('Quase!', 'Por um segundo.', [
            ['**raté** !', 'errou!'],
          ]),
        ],
      },
    }),
    s('nocturne', 'adjective', {
      definition: 'qui se passe quand il fait noir',
      definitionPt: 'que acontece quando está escuro',
      translationPt: 'noturno', english: 'night-time', topics: ['time', 'descriptions'],
      antonym: ['diurne', 'diurno'],
      examples: [
        x('Un marché ____, des lampes et des secrets.', 'nocturne', 'Uma feira noturna, lâmpadas e segredos.'),
        x('La vie ____ fatigue surtout le matin.', 'nocturne', 'A vida noturna cansa principalmente de manhã.'),
        x('Des oiseaux ____ et des danseuses.', 'nocturnes', 'Aves noturnas e dançarinas.'),
      ],
      explanation: {
        lead: '**Une nocturne**: a noite em que o museu fecha mais tarde. Chopin escreveu **des nocturnes**.',
        blocks: [
          block('No museu', 'Toda sexta.', [
            ['le musée ouvre en **nocturne**', 'o museu abre à noite'],
          ]),
        ],
      },
    }),
    s('pavé', 'noun', {
      definition: 'bloc de pierre pour les rues ; aussi, livre très épais',
      definitionPt: 'bloco de pedra para as ruas; também, livro muito grosso',
      translationPt: 'paralelepípedo, calhamaço', english: 'cobblestone', gender: 'm', topics: ['places'],
      examples: [
        x('Un ____ mouillé et trois touristes par terre.', 'pavé', 'Um paralelepípedo molhado e três turistas no chão.'),
        x('Lire ce ____ ? Mille pages sans un baiser !', 'pavé', 'Ler esse calhamaço? Mil páginas sem um beijo!'),
        x('Sous les ____, la plage !', 'pavés', 'Debaixo do calçamento, a praia!'),
      ],
      explanation: {
        lead: 'Último exemplo: muro de maio de 1968. Eles arrancavam as pedras e achavam areia!',
        blocks: [
          block('Causar alvoroço', 'Splash.', [
            ['jeter un **pavé** dans la mare', 'pôr a boca no trombone'],
          ]),
        ],
      },
    }),
    s('réverbère', 'noun', {
      definition: 'lampe de rue ancienne',
      definitionPt: 'lâmpada de rua antiga',
      translationPt: 'poste de luz, lampião', english: 'street lamp', gender: 'm', topics: ['places'],
      examples: [
        x('Un ____ éclaire deux amoureux et un chien.', 'réverbère', 'Um lampião ilumina dois namorados e um cachorro.'),
        x("L'allumeur de ____ n'a pas le temps de dormir.", 'réverbères', 'O acendedor de lampiões não tem tempo de dormir.'),
        x('Sous le ____, elle relit la lettre.', 'réverbère', 'Debaixo do poste, ela relê a carta.'),
      ],
      explanation: {
        lead: 'Lembra do acendedor em **Le Petit Prince**? O poste moderno é **un lampadaire**.',
        blocks: [
          block('Moderno', 'Também na sala.', [
            ['un **lampadaire**', 'um poste de luz (ou abajur de pé)'],
          ]),
        ],
      },
    }),
    s('chansonnier', 'noun', {
      definition: 'artiste qui chante des textes drôles sur la politique',
      definitionPt: 'artista que canta textos engraçados sobre política',
      translationPt: 'cantor satírico', english: 'satirical singer', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('Le ____ rime « ministre » avec « sinistre ».', 'chansonnier', 'O cantor satírico rima "ministro" com "sinistro".'),
        x('Un ____ de quatre-vingts ans insulte la salle, ravie.', 'chansonnier', 'Um cantor satírico de oitenta anos xinga a plateia, encantada.'),
        x('Les ____ craignaient la police plus que la toux.', 'chansonniers', 'Os cantores satíricos temiam a polícia mais que a tosse.', 'im'),
      ],
      explanation: {
        lead: 'No Quebec é outra coisa: quem canta sucessos no bar, com violão.',
        blocks: [
          block('O nome da música', 'Refrão pronto.', [
            ['une **chanson** à texte', 'uma canção de letra forte'],
          ]),
        ],
      },
    }),
    s('provocant', 'adjective', {
      definition: 'qui cherche une réaction, surtout de désir ou de colère',
      definitionPt: 'que busca uma reação, principalmente de desejo ou raiva',
      translationPt: 'provocante, provocador', english: 'provocative', topics: ['descriptions', 'people'],
      examples: [
        x("Un regard ____ par-dessus l'éventail.", 'provocant', 'Um olhar provocante por cima do leque.'),
        x("Une question ____ : et si c'était laid ?", 'provocante', 'Uma pergunta provocadora: e se fosse feio?'),
        x("Des tableaux ____ accrochés dans l'entrée de tante Odile.", 'provocants', 'Quadros provocantes pendurados na entrada da tia Odile.'),
      ],
      explanation: {
        lead: 'Adjetivo com "c"; o verbo no gerúndio, com "qu": **en provoquant**. Ortografia provocante!',
        blocks: [
          block('Verbo ou adjetivo?', 'Só o ditado sabe.', [
            ['en **provoquant** le public', 'provocando o público'],
          ]),
        ],
      },
    }),
    s('liaison', 'noun', {
      definition: 'relation amoureuse secrète ; aussi, son entre deux mots',
      definitionPt: 'relação amorosa secreta; também, som entre duas palavras',
      translationPt: 'caso, ligação', english: 'affair, link', gender: 'f', topics: ['feelings', 'communication'],
      examples: [
        x('Leur ____ a duré un été et douze lettres.', 'liaison', 'O caso deles durou um verão e doze cartas.', 'pc'),
        x("N'oublie pas la ____ : les amis.", 'liaison', 'Não esqueça a ligação: "lê-zami".', 'i'),
        x('Des ____ dangereuses, surtout pour la perruque.', 'liaisons', 'Ligações perigosas, principalmente para a peruca.'),
      ],
      explanation: {
        lead: 'Em francês, até as palavras têm casos! Proibida depois de **et**: nunca "ê-tami".',
        blocks: [
          block('O livro', 'De Laclos, de 1782.', [
            ['Les **Liaisons** dangereuses', 'As Ligações Perigosas'],
          ]),
        ],
      },
    }),
    s('infidèle', 'adjective', {
      definition: 'qui trompe la personne aimée',
      definitionPt: 'que trai a pessoa amada',
      translationPt: 'infiel', english: 'unfaithful', topics: ['people', 'feelings'],
      antonym: ['fidèle', 'fiel'],
      examples: [
        x('Un mari ____ rentre avec le mauvais parapluie.', 'infidèle', 'Um marido infiel volta com o guarda-chuva errado.'),
        x('Une mémoire ____ embellit les étés.', 'infidèle', 'Uma memória infiel embeleza os verões.'),
        x('Des lecteurs ____ au journal du quartier.', 'infidèles', 'Leitores infiéis ao jornal do bairro.'),
      ],
      explanation: {
        lead: 'O verbo é **tromper**, o de Arsène: enganar serve para carteira e coração.',
        blocks: [
          block('O verbo', 'Batom na gola.', [
            ['il la **trompe**', 'ele a trai'],
          ]),
        ],
      },
    }),
    s('divorce', 'noun', {
      definition: "fin légale d'un mariage",
      definitionPt: 'fim legal de um casamento',
      translationPt: 'divórcio', english: 'divorce', gender: 'm', topics: ['family', 'feelings'],
      antonym: ['mariage', 'casamento'],
      examples: [
        x("Un ____ à l'amiable, sauf pour le chien.", 'divorce', 'Um divórcio amigável, exceto pelo cachorro.'),
        x('Après le ____, ils dansent mieux ensemble.', 'divorce', 'Depois do divórcio, eles dançam melhor juntos.'),
        x('Trois ____ et toujours romantique.', 'divorces', 'Três divórcios e ainda romântico.'),
      ],
      explanation: {
        lead: 'Entre a opinião pública e o governo também: **le divorce** saiu do cartório.',
        blocks: [
          block('O advogado', 'Leva a metade.', [
            ['demander le **divorce**', 'pedir o divórcio'],
          ]),
        ],
      },
    }),
    s('divorcer', 'verb', {
      definition: 'mettre fin à son mariage par la loi',
      definitionPt: 'pôr fim ao casamento pela lei',
      translationPt: 'divorciar-se', english: 'to get divorced', topics: ['family', 'actions'],
      antonym: ['se marier', 'casar-se'],
      examples: [
        x('Ils ____, mais ils gardent le même coiffeur.', 'divorcent', 'Eles estão se divorciando, mas mantêm o mesmo cabeleireiro.'),
        x('Elle a ____ un mardi et fêté ça mercredi.', 'divorcé', 'Ela se divorciou numa terça e festejou na quarta.', 'pc'),
        x('Il voudrait ____ de son banquier.', 'divorcer', 'Ele gostaria de se divorciar do gerente do banco.', 'inf'),
      ],
      explanation: {
        lead: "Sem **se** e com **de**: **divorcer de quelqu'un**. Casar tem: **se marier avec**.",
        blocks: [
          block('Estado civil', 'No formulário.', [
            ['**divorcé**, deux enfants', 'divorciado, dois filhos'],
          ]),
        ],
      },
    }),
    s('tendresse', 'noun', {
      definition: 'amour doux et calme',
      definitionPt: 'amor doce e calmo',
      translationPt: 'ternura', english: 'tenderness', gender: 'f', topics: ['feelings'],
      antonym: ['froideur', 'frieza'],
      examples: [
        x('Un geste de ____ : la dernière frite.', 'tendresse', 'Um gesto de ternura: a última batata frita.'),
        x('Il parle à son vélo avec ____.', 'tendresse', 'Ele fala com a bicicleta com ternura.'),
        x('Un peu de ____ avant les impôts.', 'tendresse', 'Um pouco de ternura antes dos impostos.'),
      ],
      explanation: {
        lead: 'De **tendre**, macio: serve para o coração e para o bife!',
        blocks: [
          block('O bife', 'Dois sentidos, um garfo.', [
            ['une viande **tendre**', 'uma carne macia'],
          ]),
        ],
      },
    }),
    s('affection', 'noun', {
      definition: "sentiment doux pour quelqu'un ; aussi, maladie",
      definitionPt: 'sentimento doce por alguém; também, doença',
      translationPt: 'afeto, afecção', english: 'affection', gender: 'f', topics: ['feelings', 'health'],
      examples: [
        x('Son ____ se mange : elle cuisine pour vingt.', 'affection', 'O afeto dela se come: ela cozinha para vinte.'),
        x("J'ai beaucoup d'____ pour ce vieux canapé.", 'affection', 'Tenho muito carinho por este sofá velho.'),
        x('Une ____ de la peau due au soleil.', 'affection', 'Uma afecção da pele causada pelo sol.'),
      ],
      explanation: {
        lead: 'Do carinho à dermatologia, igual ao nosso. O adjetivo: **affectueux**.',
        blocks: [
          block('O adjetivo', 'Lambe até o cotovelo.', [
            ['un chien très **affectueux**', 'um cachorro muito carinhoso'],
          ]),
        ],
      },
    }),
    s('chéri', 'noun', {
      definition: 'mot tendre pour la personne aimée',
      definitionPt: 'palavra carinhosa para a pessoa amada',
      translationPt: 'querido, amor', english: 'darling', gender: 'm', topics: ['feelings'],
      examples: [
        x('____, tu as mis le chat au four ? — Le plat, pardon.', 'Chéri', 'Amor, você pôs o gato no forno? — A travessa, desculpe.', 'pc'),
        x('Ma ____, ton train part dans deux minutes.', 'chérie', 'Minha querida, o seu trem sai em dois minutos.'),
        x('Mes ____, à table !', 'chéris', 'Meus queridos, para a mesa!'),
      ],
      explanation: {
        lead: 'Falso amigo do inglês: cereja, **cherry**, é **cerise**. Outros carinhos: **mon chou**, meu repolho!',
        blocks: [
          block('Meu repolho', 'Sério.', [
            ['mon petit **chou**', 'meu docinho'],
          ]),
        ],
      },
    }),
    s('fêtard', 'noun', {
      definition: 'personne qui aime sortir et danser toute la nuit',
      definitionPt: 'pessoa que gosta de sair e dançar a noite toda',
      translationPt: 'festeiro, baladeiro', english: 'party animal', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ croise le boulanger, chacun dit bonjour.', 'fêtard', 'O baladeiro cruza com o padeiro, um cumprimenta o outro.'),
        x('Une ____ dort debout dans le funiculaire.', 'fêtarde', 'Uma baladeira dorme em pé no funicular.'),
        x('Les ____ cherchent un kebab et la vérité.', 'fêtards', 'Os baladeiros procuram um kebab e a verdade.'),
      ],
      explanation: {
        lead: '**-ard**, aquele que critica: **vantard**, **fêtard**, **chauffard** (barbeiro ao volante).',
        blocks: [
          block('No volante', 'Buzinando.', [
            ['quel **chauffard** !', 'que barbeiro!'],
          ]),
        ],
      },
    }),
    s('flirter', 'verb', {
      definition: 'jouer à se plaire, sans être sérieux',
      definitionPt: 'brincar de se agradar, sem levar a sério',
      translationPt: 'flertar', english: 'to flirt', topics: ['feelings'],
      examples: [
        x('Elle ____ avec le serveur et avec le découvert.', 'flirte', 'Ela flerta com o garçom e com o cheque especial.'),
        x("Ils ont ____ tout l'été, en vélo.", 'flirté', 'Eles flertaram o verão inteiro, de bicicleta.', 'pc'),
        x('Il aime ____ avec le danger et la crème.', 'flirter', 'Ele gosta de flertar com o perigo e o creme.', 'inf'),
      ],
      explanation: {
        lead: 'Fala-se "flërtê". Lenda: o inglês teria vindo de **conter fleurette**, "contar florzinhas".',
        blocks: [
          block('Contar florzinhas', 'Elegante e antigo.', [
            ['conter **fleurette**', 'galantear'],
          ]),
        ],
      },
    }),
    s('célibat', 'noun', {
      definition: "état d'une personne qui n'est pas mariée",
      definitionPt: 'estado de uma pessoa que não é casada',
      translationPt: 'vida de solteiro, celibato', english: 'single life', gender: 'm', topics: ['family', 'people'],
      antonym: ['mariage', 'casamento'],
      examples: [
        x("Le ____, c'est tout le lit et tout le fromage.", 'célibat', 'A vida de solteiro é a cama toda e o queijo todo.'),
        x('Après dix ans de ____, il repasse une chemise.', 'célibat', 'Depois de dez anos solteiro, ele passa uma camisa.'),
        x('Son ____ inquiète surtout sa mère.', 'célibat', 'A solteirice dele preocupa principalmente a mãe.'),
      ],
      explanation: {
        lead: 'A pessoa: **un célibataire**. O campeão da festa: **un célibataire endurci**, solteirão convicto.',
        blocks: [
          block('Convicto', '"Endurecido".', [
            ['un **célibataire** endurci', 'um solteirão convicto'],
          ]),
        ],
      },
    }),
    s('séducteur', 'noun', {
      definition: 'homme qui aime plaire et charmer',
      definitionPt: 'homem que gosta de agradar e encantar',
      translationPt: 'sedutor', english: 'charmer', gender: 'm', topics: ['people', 'feelings'],
      examples: [
        x('Le ____ a oublié mon nom, pas mon chapeau.', 'séducteur', 'O sedutor esqueceu o meu nome, mas não o meu chapéu.', 'pc'),
        x('Une ____ de soixante-dix ans gagne aux échecs.', 'séductrice', 'Uma sedutora de setenta anos ganha no xadrez.'),
        x('Les ____ sentent tous la même lotion.', 'séducteurs', 'Os sedutores têm todos o mesmo cheiro de loção.'),
      ],
      explanation: {
        lead: 'O lendário: **un don Juan**. O de cinema mudo: **un latin lover**, em italiano mesmo.',
        blocks: [
          block('O lendário', 'Mil e três, só na Espanha.', [
            ["c'est un vrai don **Juan**", 'ele é um dom-juan', 'sɛt‿œ̃ vʁɛ dɔ̃ ʒɥɑ̃'],
          ]),
        ],
      },
    }),
    s('ravir', 'verb', {
      definition: 'faire très plaisir ; aussi, enlever (littéraire)',
      definitionPt: 'dar muito prazer; também, raptar (literário)',
      translationPt: 'encantar, arrebatar', english: 'to delight', topics: ['feelings', 'actions'],
      examples: [
        x('Cette couleur te va à ____.', 'ravir', 'Essa cor fica linda em você.', 'inf'),
        x('Le spectacle a ____ même le videur.', 'ravi', 'O espetáculo encantou até o segurança.', 'pc'),
        x('Ta visite me ____, ton gâteau aussi.', 'ravit', 'A sua visita me encanta, o seu bolo também.'),
      ],
      explanation: {
        lead: 'No dia a dia, o particípio: **ravi !** é o "muito prazer" de quem gostou mesmo.',
        blocks: [
          block('Prazer', 'Aperto de mão.', [
            ['**ravi** de vous rencontrer', 'muito prazer em conhecê-lo'],
          ]),
        ],
      },
    }),
    s('scandale', 'noun', {
      definition: 'affaire qui choque tout le monde',
      definitionPt: 'caso que choca todo mundo',
      translationPt: 'escândalo', english: 'scandal', gender: 'm', topics: ['communication'],
      examples: [
        x('Un ____ : elle peint des hommes nus !', 'scandale', 'Um escândalo: ela pinta homens nus!'),
        x('Il fait un ____ pour une soupe tiède.', 'scandale', 'Ele faz um escândalo por causa de uma sopa morna.'),
        x("Les ____ d'hier sont les cartes postales d'aujourd'hui.", 'scandales', 'Os escândalos de ontem são os cartões-postais de hoje.'),
      ],
      explanation: {
        lead: '**Succès de scandale**: quanto mais chocava, mais vendia. A Olympia de Manet, por exemplo.',
        blocks: [
          block('Vende bem', 'Fila na porta.', [
            ['un succès de **scandale**', 'um sucesso pelo escândalo'],
          ]),
        ],
      },
    }),
    s('fréquenter', 'verb', {
      definition: "aller souvent dans un lieu ou voir souvent quelqu'un",
      definitionPt: 'ir muito a um lugar ou ver muito alguém',
      translationPt: 'frequentar', english: 'to hang out with', topics: ['people', 'places'],
      examples: [
        x('Elle ____ des poètes et un plombier riche.', 'fréquente', 'Ela anda com poetas e um encanador rico.'),
        x('Il a trop ____ ce bistrot, sa chaise a sa forme.', 'fréquenté', 'Ele frequentou demais este bistrô, a cadeira tem a forma dele.', 'pc'),
        x("Ma mère m'interdit de ____ des musiciens.", 'fréquenter', 'A minha mãe me proíbe de andar com músicos.', 'inf'),
      ],
      explanation: {
        lead: 'Vale para gente! E, antigamente, era namorar: **ils se fréquentent**.',
        blocks: [
          block('Más companhias', 'Tia preocupada.', [
            ['de mauvaises **fréquentations**', 'más companhias'],
          ]),
        ],
      },
    }),
    s('passionné', 'adjective', {
      definition: "plein d'amour ou d'enthousiasme",
      definitionPt: 'cheio de amor ou entusiasmo',
      translationPt: 'apaixonado', english: 'passionate', topics: ['feelings', 'people'],
      antonym: ['indifférent', 'indiferente'],
      examples: [
        x('Un baiser ____ interrompu par un éternuement.', 'passionné', 'Um beijo apaixonado interrompido por um espirro.'),
        x('Elle est ____ de timbres et de tango.', 'passionnée', 'Ela é apaixonada por selos e por tango.'),
        x('Des lettres ____, retrouvées dans un mur.', 'passionnées', 'Cartas apaixonadas, achadas dentro de uma parede.'),
      ],
      explanation: {
        lead: 'Pelo assunto: **passionné de**. Por pessoa: **amoureux de**. Não troque no jantar!',
        blocks: [
          block('Por pessoa', 'Flores.', [
            ['je suis **amoureux** de toi', 'estou apaixonado por você'],
          ]),
        ],
      },
    }),
    s('irrésistible', 'adjective', {
      definition: 'à quoi on ne peut pas dire non',
      definitionPt: 'a que não se consegue dizer não',
      translationPt: 'irresistível', english: 'irresistible', topics: ['descriptions', 'feelings'],
      examples: [
        x('Une envie ____ de monter sur scène.', 'irrésistible', 'Uma vontade irresistível de subir ao palco.'),
        x('Son accent est ____, ses blagues, moins.', 'irrésistible', 'O sotaque dele é irresistível, as piadas, nem tanto.'),
        x('Des vitrines ____ et un compte vide.', 'irrésistibles', 'Vitrines irresistíveis e uma conta vazia.'),
      ],
      explanation: {
        lead: '**in-** vira **ir-** diante de "r": **irréel**, **irrégulier**. Dois "r", um som.',
        blocks: [
          block('in- + r', 'A mesma troca nossa.', [
            ['un verbe **ir**régulier', 'um verbo irregular'],
          ]),
        ],
      },
    }),
    s('ambigu', 'adjective', {
      definition: 'qui a plusieurs sens possibles',
      definitionPt: 'que tem vários sentidos possíveis',
      translationPt: 'ambíguo', english: 'ambiguous', topics: ['descriptions', 'communication'],
      antonym: ['clair', 'claro'],
      examples: [
        x("Un sourire ____ vaut mieux qu'un oui trop rapide.", 'ambigu', 'Um sorriso ambíguo vale mais que um sim rápido demais.'),
        x('Une phrase ____ et deux divorces.', 'ambiguë', 'Uma frase ambígua e dois divórcios.'),
        x('Des signes ____ : il a gardé mon écharpe.', 'ambigus', 'Sinais ambíguos: ele ficou com o meu cachecol.'),
      ],
      explanation: {
        lead: 'O trema no feminino avisa: pronuncie o "u"! **ambiguë**: "ã-bi-gü".',
        blocks: [
          block('O trema', 'Como em Noël.', [
            ['ambigu, ambigu**ë**', 'ambíguo, ambígua'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p("Vivre d'amour et d'eau fraîche", {
      definition: "vivre sans s'inquiéter de l'argent, par amour",
      definitionPt: 'Geladeira vazia, dois travesseiros, muita risada.',
      translationPt: 'viver de amor e brisa', english: 'To live on love alone', topics: ['feelings'],
      example: { text: "À vingt ans, on pouvait vivre d'amour et d'eau ____.", answer: 'fraîche', wrong: ['frais', 'froide', 'franche'], pt: 'Aos vinte anos, dava para viver de amor e brisa.' },
      explanation: {
        lead: 'Eles têm água fresca; nós, só a brisa. Ninguém tem aluguel.',
        blocks: [
          block('O amor', 'No plural, poeticamente, vira feminino!', [
            ['un **amour**, de belles **amours**', 'um amor, belos amores'],
          ]),
        ],
      },
    }),
    p('Loin des yeux, loin du cœur', {
      definition: "on oublie ceux qu'on ne voit plus",
      definitionPt: 'A primeira semana, dez cartas. Depois, um postal.',
      translationPt: 'o que os olhos não veem, o coração não sente', english: 'Out of sight, out of mind', topics: ['feelings'],
      example: { text: 'Écris-moi : loin des ____, loin du cœur.', answer: 'yeux', wrong: ['œil', 'jeux', 'cieux'], pt: 'Me escreva: longe dos olhos, longe do coração.' },
      explanation: {
        lead: 'Também dizemos "longe dos olhos, longe do coração". Igualzinho.',
        blocks: [
          block('Um só', 'O singular não se parece.', [
            ['un **œil**, deux **yeux**', 'um olho, dois olhos'],
          ]),
        ],
      },
    }),
    p('Un nom à coucher dehors', {
      definition: 'un nom très difficile à dire ou à retenir',
      definitionPt: 'Doze consoantes, duas vogais. O carteiro desistiu.',
      translationPt: 'um nome impossível de falar', english: "A name that's a mouthful", topics: ['people'],
      example: { text: "Ce peintre a un nom à ____ dehors, on l'appelle Kiki.", answer: 'coucher', wrong: ['couché', 'cacher', 'toucher'], pt: 'Este pintor tem um nome impossível de falar, a gente o chama de Kiki.' },
      explanation: {
        lead: '"De dormir na rua": nome estranho não ganhava vaga na hospedaria.',
        blocks: [
          block('Dormir fora', 'Você já fez no deserto.', [
            ['**coucher** à la belle étoile', 'dormir ao relento'],
          ]),
        ],
      },
    }),
    p('Se mettre la corde au cou', {
      definition: 'se marier, pour plaisanter',
      definitionPt: 'O amigo olha para o anel e balança a cabeça.',
      translationPt: 'se enforcar (casar)', english: 'To tie the knot', topics: ['feelings'],
      example: { text: 'À cinquante ans, il a décidé de se mettre la ____ au cou.', answer: 'corde', wrong: ['cordes', 'carte', 'code'], pt: 'Aos cinquenta anos, ele decidiu se enforcar.' },
      explanation: {
        lead: 'Forca nas duas línguas! Em inglês, só um nó. Solteirões, esses poetas.',
        blocks: [
          block('Um "p" de diferença', 'Golpe ou pescoço?', [
            ['un **coup** sur le **cou**', 'um golpe no pescoço'],
          ]),
        ],
      },
    }),
    p('Faire tourner la tête', {
      definition: "rendre quelqu'un fou d'amour",
      definitionPt: 'Ela passou. O pintor pintou o céu de laranja.',
      translationPt: 'fazer perder a cabeça', english: "To turn someone's head", topics: ['feelings'],
      example: { text: 'Suzette a su ____ tourner la tête de tout Montmartre.', answer: 'faire', wrong: ['fait', 'fer', 'foire'], pt: 'Suzette soube fazer Montmartre inteiro perder a cabeça.' },
      explanation: {
        lead: "Piaf cantou: **tu me fais tourner la tête, mon manège à moi c'est toi**.",
        blocks: [
          block('Piaf', 'O carrossel é você.', [
            ["mon **manège** à moi, c'est toi", 'o meu carrossel é você'],
          ]),
        ],
      },
    }),
    p("Avoir le béguin pour quelqu'un", {
      definition: "être un peu amoureux de quelqu'un (familier)",
      definitionPt: 'Ele compra pão três vezes por dia. A padeira sorri.',
      translationPt: 'ter uma quedinha por alguém', english: 'To have a crush on someone', topics: ['feelings'],
      example: { text: 'Je crois que le facteur a le ____ pour toi.', answer: 'béguin', wrong: ['requin', 'bégonia', 'besoin'], pt: 'Acho que o carteiro tem uma quedinha por você.' },
      explanation: {
        lead: '**Le béguin** era a touca das freiras de Bruges: a paixão cobre a cabeça!',
        blocks: [
          block('O começo', 'O raio de Taormina.', [
            ['un **coup** de foudre', 'amor à primeira vista'],
          ]),
        ],
      },
    }),
    p('Avoir un faible pour', {
      definition: 'aimer particulièrement une chose ou une personne',
      definitionPt: 'Dez quadros iguais. Você volta sempre para o mesmo.',
      translationPt: 'ter um fraco por', english: 'To have a soft spot for', topics: ['feelings'],
      example: { text: 'Suzette avoue avoir un ____ pour les peintres maladroits.', answer: 'faible', wrong: ['faibles', 'fable', 'câble'], pt: 'Suzette confessa ter um fraco por pintores desajeitados.' },
      explanation: {
        lead: 'Fraco, mas de amor. O adjetivo é o mesmo: **je suis faible en maths**.',
        blocks: [
          block('O contrário', 'Onde você brilha.', [
            ["c'est mon point **fort**", 'é o meu ponto forte'],
          ]),
        ],
      },
    }),
    p("Passer du coq à l'âne", {
      definition: 'changer de sujet sans raison',
      definitionPt: '"O aluguel subiu. Você gosta de polvo?"',
      translationPt: 'pular de um assunto para outro', english: 'To jump from one subject to another', topics: ['communication'],
      example: { text: "Avec le vin, on commence à passer du coq à l'____.", answer: 'âne', wrong: ['âme', 'ange', 'un'], pt: 'Com o vinho, a gente começa a pular de um assunto para outro.' },
      explanation: {
        lead: 'Aqui o burro tem fama: um deles pintou com o rabo e foi elogiado!',
        blocks: [
          block('O quadro', 'Assinado: Boronali.', [
            ["l'**âne** a peint avec sa queue", 'o burro pintou com o rabo'],
          ]),
        ],
      },
    }),
    p('Ne pas faire dans la dentelle', {
      definition: 'agir sans délicatesse',
      definitionPt: 'Ela disse: "Está horrível. Refaça tudo."',
      translationPt: 'não ter meias palavras', english: 'To not pull any punches', topics: ['communication', 'actions'],
      example: { text: 'Suzette a dit « raté » : elle ne sait pas faire dans la ____.', answer: 'dentelle', wrong: ['dent', 'dentelles', 'vaisselle'], pt: 'Suzette disse "fracasso": ela não sabe ter meias palavras.' },
      explanation: {
        lead: '**La dentelle** é a renda, trabalho delicado. Você a viu em Bruges.',
        blocks: [
          block('A renda', 'Um fio por vez.', [
            ['un col en **dentelle**', 'uma gola de renda'],
          ]),
        ],
      },
    }),
    p("Avoir un cœur d'artichaut", {
      definition: 'tomber amoureux très facilement',
      definitionPt: 'Segunda, Ana. Terça, Léa. Quarta, a moça do metrô.',
      translationPt: 'ser namoradeiro, apaixonar-se por todos', english: 'To fall in love easily', topics: ['feelings'],
      example: { text: "Il aime tout le monde, il doit avoir un cœur d'____.", answer: 'artichaut', wrong: ['artiste', 'haricot', 'abricot'], pt: 'Ele ama todo mundo, deve se apaixonar por qualquer um.' },
      explanation: {
        lead: 'O ditado: coração de alcachofra, **une feuille pour tout le monde**: uma folha para cada um!',
        blocks: [
          block('Uma folha', 'Com manteiga.', [
            ['une **feuille** pour tout le monde', 'uma folha para cada um'],
          ]),
        ],
      },
    }),
    p('Mener une double vie', {
      definition: "cacher à ses proches une partie importante de ce qu'on fait",
      definitionPt: 'De dia, contador. À noite, plumas e salto.',
      translationPt: 'levar uma vida dupla', english: 'To lead a double life', topics: ['people'],
      example: { text: 'Le notaire danse le cancan : il semble mener une double ____.', answer: 'vie', wrong: ['ville', 'vue', 'vis'], pt: 'O tabelião dança cancã: ele parece levar uma vida dupla.' },
      explanation: {
        lead: 'Num bairro de cabarés, quase todo contador tem plumas no armário.',
        blocks: [
          block('A vida em rosa', 'Piaf outra vez.', [
            ['la **vie** en rose', 'a vida cor-de-rosa'],
          ]),
        ],
      },
    }),
    p('Que dalle', {
      definition: 'rien du tout (familier)',
      definitionPt: 'Cavalete, chuva, oito horas. Vendas: zero.',
      translationPt: 'nada, necas', english: 'Nothing at all', topics: ['money'],
      example: { text: "J'ai peint toute la semaine et vendu que ____ !", answer: 'dalle', wrong: ['salle', 'date', 'balle'], pt: 'Pintei a semana toda e vendi necas!' },
      explanation: {
        lead: 'Gíria velha. Você já viu **avoir la dalle**, estar com fome. Nada e fome andam juntos.',
        blocks: [
          block('Sem gíria', 'Para o fiscal.', [
            ['rien du **tout**', 'absolutamente nada'],
          ]),
        ],
      },
    }),
    p('Une vie de bohème', {
      definition: "une vie d'artiste, libre et pauvre",
      definitionPt: 'Sopa de ontem, violão, sete amigos no chão.',
      translationPt: 'uma vida de boêmio', english: 'A bohemian life', topics: ['people', 'hobbies'],
      example: { text: 'Une vie de ____, ça commence sans chauffage.', answer: 'bohème', wrong: ['poème', 'problème', 'Bohême'], pt: 'Uma vida de boêmio começa sem aquecimento.' },
      explanation: {
        lead: 'Aznavour: **la bohème, ça voulait dire on est heureux**. Um acento: **Bohême**, com chapéu, é a região tcheca!',
        blocks: [
          block('Aznavour', 'Afine a voz.', [
            ['ça voulait dire on est **heureux**', 'queria dizer que a gente era feliz'],
          ]),
        ],
      },
    }),
    p("C'est la vie !", {
      definition: "on n'y peut rien, il faut accepter",
      definitionPt: 'O sorvete caiu. O pombo agradece.',
      translationPt: 'é a vida!', english: "That's life!", topics: ['feelings'],
      example: { text: "Le tableau est tombé dans la soupe : c'est la ____ !", answer: 'vie', wrong: ['vue', 'ville', 'vigne'], pt: 'O quadro caiu na sopa: é a vida!' },
      explanation: {
        lead: 'Todo mundo conhece a frase antes de estudar francês. Agora ela é sua, com ombros e tudo.',
        blocks: [
          block('Com ombros', 'Levante os dois.', [
            ['que **voulez**-vous ?', 'fazer o quê?'],
          ]),
        ],
      },
    }),
    p("En pincer pour quelqu'un", {
      definition: "être amoureux de quelqu'un (familier)",
      definitionPt: 'Ele nem gosta de pintura. Está na terceira aula.',
      translationPt: 'estar caidinho por alguém', english: 'To have the hots for someone', topics: ['feelings'],
      example: { text: 'Le serveur semble en ____ pour la danseuse.', answer: 'pincer', wrong: ['pincé', 'placer', 'penser'], pt: 'O garçom parece estar caidinho pela dançarina.' },
      explanation: {
        lead: '**Pincer** é beliscar. O coração, desta vez, e não a bochecha.',
        blocks: [
          block('Beliscar', 'É sonho?', [
            ['**pince**-moi, je rêve !', 'me belisque, estou sonhando!'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('montmartre-portrait', 'Le portrait à dix euros', {
      cefr: 'B2',
      summaryPt: 'Na praça: um banquinho, um lápis e um nariz polêmico',
      topics: ['hobbies', 'people'],
      dialogue: {
        scene: 'Place du Tertre, un dessinateur te fait asseoir avant que tu dises oui.',
        scenePt: 'Na praça do Tertre, um desenhista faz você se sentar antes de dizer sim.',
        partner: { name: 'Ferdinand, portraitiste', icon: '🖍️' },
        turns: [
          { speaker: 'them', text: 'Ne bougez plus ! Quel profil ! Dix euros.', pt: 'Não se mexa! Que perfil! Dez euros.' },
          { speaker: 'you', text: "Je suis ____, mais j'ai un joli chapeau. Cinq, ça irait ?", answer: 'fauché', wrong: ['fauchée', 'fauchés', 'faute'], pt: 'Estou duro, mas tenho um chapéu bonito. Cinco, serve?' },
          { speaker: 'them', text: 'Le chapeau est inclus dans les dix. Regardez le moulin.', pt: 'O chapéu está incluído nos dez. Olhe para o moinho.' },
          { speaker: 'you', text: 'Lequel ? Il y en a deux.', pt: 'Qual? Tem dois.', wrong: ['Laquelle ? Il y en a deux.', 'Lequel ? Il y a en deux.', 'Lequel ? Il en y a deux.'] },
          { speaker: 'them', text: 'Celui qui ne tourne pas. Vous êtes en couple ? Ça se voit au sourcil.', pt: 'O que não gira. Você tem namorada? Dá para ver pela sobrancelha.' },
          { speaker: 'you', text: "Le ____, c'est tout le lit et tout le fromage. Dessinez aussi le fromage !", answer: 'célibat', wrong: ['célibats', 'célébrité', 'climat'], pt: 'A vida de solteiro é a cama toda e o queijo todo. Desenhe o queijo também!' },
          { speaker: 'them', text: "Ha ha ! Le fromage, c'est deux euros de plus.", pt: 'Ha, ha! O queijo são mais dois euros.' },
          { speaker: 'you', text: 'Un ____ volé sous le réverbère. Vous les avez vus, derrière moi ?', answer: 'baiser', wrong: ['baisers', 'baie', 'base'], pt: 'Um beijo roubado debaixo do poste. O senhor viu os dois, atrás de mim?' },
          { speaker: 'them', text: 'Je les vois tous les jours. Ce ne sont jamais les mêmes. Voilà, fini !', pt: 'Vejo todo dia. Nunca são os mesmos. Pronto, acabei!' },
          { speaker: 'you', text: "Sur ma ____, je suis un nez avec des pieds. C'est vraiment moi, ça ?", answer: 'caricature', wrong: ['caricatures', 'calcaire', 'carte'], pt: 'Na minha caricatura, sou um nariz com pés. Sou eu mesmo, isto?' },
          { speaker: 'them', text: "J'ai dessiné votre personnalité. Elle a un nez.", pt: 'Desenhei a sua personalidade. Ela tem nariz.' },
          { speaker: 'you', text: 'Ma mère va pleurer.', pt: 'A minha mãe vai chorar.', wrong: ['Mon mère va pleurer.', 'Ma mère va pleure.', 'Ma mère vas pleurer.'] },
          { speaker: 'them', text: 'De joie ! Pour cinq euros, je peux raccourcir.', pt: 'De alegria! Por cinco euros, posso encurtar.' },
          { speaker: 'you', text: 'Sous les ____, la plage ! Je connais la suite : on paie !', answer: 'pavés', wrong: ['pavé', 'pages', 'papes'], pt: 'Debaixo do calçamento, a praia! Conheço o resto: a gente paga!' },
          { speaker: 'them', text: "Pas encore ! Il manque les oreilles. Les oreilles, c'est l'âme.", pt: 'Ainda não! Faltam as orelhas. As orelhas são a alma.' },
          { speaker: 'you', text: "Faites-les petites, s'il vous plaît.", pt: 'Faça-as pequenas, por favor.', wrong: ["Faites-les petits, s'il vous plaît.", "Faites-elles petites, s'il vous plaît.", "Fais-les petites, s'il vous plaît."] },
          { speaker: 'them', text: "Vous avez de l'esprit ! Tenez, le nez est gratuit.", pt: 'Você tem humor! Tome, o nariz é grátis.' },
          { speaker: 'you', text: "C'est ____, hélas, dit la cliente. Je le garde quand même.", answer: 'ressemblant', wrong: ['ressemblante', 'ressemblants', 'règlement'], pt: 'Está parecido, infelizmente, diz a cliente. Vou ficar com ele mesmo assim.' },
          { speaker: 'them', text: 'Mettez-le au-dessus de la cheminée. Contre les voleurs.', pt: 'Ponha em cima da lareira. Contra ladrões.' },
          { speaker: 'you', text: "Le tableau est tombé dans la soupe : c'est la ____ !", answer: 'vie', wrong: ['vue', 'ville', 'vigne'], pt: 'O quadro caiu na sopa: é a vida!' },
          { speaker: 'them', text: 'Dans la soupe ? Alors, il est signé Ferdinand et poireau. Bonne route !', pt: 'Na sopa? Então está assinado: Ferdinand e alho-poró. Boa viagem!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Suzette dit qu'un beau tableau n'a pas besoin de ressembler à la réalité. Toi, tu aimes reconnaître les choses.",
      scenePt: 'Suzette diz que um quadro bonito não precisa parecer com a realidade. Você gosta de reconhecer as coisas.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Regarde. Dis-moi ce que tu vois. Et ne dis pas « c'est joli ».", pt: 'Olhe. Diga o que você vê. E não diga "é bonito".' },
        { speaker: 'you', text: 'Je vois une tache rouge et une tache bleue.', pt: 'Vejo uma mancha vermelha e uma mancha azul.', wrong: ['Je vois une tâche rouge et une tâche bleue.', 'Je voit une tache rouge et une tache bleue.', 'Je vois un tache rouge et un tache bleue.'] },
        { speaker: 'them', text: "C'est ma mère. En colère. À table.", pt: 'É a minha mãe. Brava. À mesa.' },
        { speaker: 'you', text: "Un gâteau ____ devient un tableau moderne. C'est peut-être un gâteau ?", answer: 'raté', wrong: ['ratée', 'ratés', 'rame'], pt: 'Um bolo que deu errado vira um quadro moderno. Talvez seja um bolo?' },
        { speaker: 'them', text: 'Ha ! Un gâteau ! Et alors ? Le gâteau aussi raconte quelque chose.', pt: 'Ha! Um bolo! E daí? O bolo também conta alguma coisa.' },
        { speaker: 'you', text: "Mais comment je sais que c'est votre mère ?", pt: 'Mas como eu sei que é a sua mãe?', wrong: ["Mais comment je sais que c'est vos mère ?", "Mais comment je connais que c'est votre mère ?", 'Mais comment je sais que est votre mère ?'] },
        { speaker: 'them', text: 'Tu sens la peur ? Voilà. Une photo te montrerait son chignon. Moi, je te montre sa voix.', pt: 'Está sentindo medo? Pronto. Uma foto mostraria o coque dela. Eu mostro a voz.' },
        { speaker: 'you', text: 'Le ____ est meilleur que le tableau. Là, je la reconnais !', answer: 'croquis', wrong: ['crique', 'croix', 'croûte'], pt: 'O croqui é melhor que o quadro. Ali eu a reconheço!' },
        { speaker: 'them', text: "Le croquis, c'était pour me souvenir. Le tableau, c'est pour oublier.", pt: 'O croqui era para lembrar. O quadro é para esquecer.' },
        { speaker: 'you', text: 'La ____ a froid et réclame une pause. On vous peignait comment, vous ?', answer: 'muse', wrong: ['muses', 'musée', 'mule'], pt: 'A musa está com frio e exige uma pausa. E como pintavam a senhora?' },
        { speaker: 'them', text: "Toujours belle ! Toujours triste ! Je riais tout le temps, et personne ne l'a peint.", pt: 'Sempre bonita! Sempre triste! Eu ria o tempo todo, e ninguém pintou isso.' },
        { speaker: 'you', text: 'Alors, eux non plus ne montraient pas la réalité.', pt: 'Então eles também não mostravam a realidade.', wrong: ['Alors, eux non aussi ne montraient pas la réalité.', 'Alors, ils non plus ne montraient pas la réalité.', 'Alors, eux non plus ne montrait pas la réalité.'] },
        { speaker: 'them', text: '... Oh. Tu viens de gagner un verre. Continue.', pt: '... Oh. Você acaba de ganhar uma taça. Continue.' },
        { speaker: 'you', text: "Un sourire ____ vaut mieux qu'un oui trop rapide. Et votre rouge, il me sourit un peu.", answer: 'ambigu', wrong: ['ambiguë', 'ambigus', 'ambitieux'], pt: 'Um sorriso ambíguo vale mais que um sim rápido demais. E o seu vermelho sorri um pouco para mim.' },
        { speaker: 'them', text: "Il te sourit ? Alors, elle n'est plus en colère. C'est toi qui finis le tableau.", pt: 'Sorri para você? Então ela não está mais brava. É você que termina o quadro.' },
        { speaker: 'you', text: 'Suzette a dit « raté » : elle ne sait pas faire dans la ____.', answer: 'dentelle', wrong: ['dent', 'dentelles', 'vaisselle'], pt: 'Suzette disse "fracasso": ela não sabe ter meias palavras.' },
        { speaker: 'them', text: "Raté, c'était celui de mon mari. Il peignait des pommes. Très ressemblantes. Quel ennui.", pt: 'Fracasso era o do meu marido. Ele pintava maçãs. Muito fiéis. Que tédio.' },
        { speaker: 'you', text: "Moi, j'aime bien les pommes.", pt: 'Eu gosto de maçãs.', wrong: ["Moi, j'aime bien des pommes.", 'Moi, je aime bien les pommes.', "Moi, j'aimes bien les pommes."] },
        { speaker: 'them', text: 'Les pommes, on les mange ! Un tableau, on le digère.', pt: 'Maçã a gente come! Quadro a gente digere.' },
        { speaker: 'you', text: "Cette rue m'a ____ en une minute. Un tableau peut faire pareil.", answer: 'séduit', wrong: ['séduisez', 'séduisions', 'séduisent'], pt: 'Esta rua me seduziu em um minuto. Um quadro pode fazer o mesmo.' },
        { speaker: 'them', text: "Alors, je t'en peindrai une. Tu la reconnaîtras... à l'odeur.", pt: 'Então vou pintar uma para você. Você vai reconhecer... pelo cheiro.' },
      ],
    },
    {
      scene: "Une galerie refuse d'exposer Suzette parce que « les muses ne peignent pas ». Tu la défends devant le directeur.",
      scenePt: 'Uma galeria se recusa a expor Suzette porque "musas não pintam". Você a defende diante do diretor.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Il a dit : « Posez, madame, c'est ce que vous faites le mieux. » Tiens-moi, je vais le mordre.", pt: 'Ele disse: "Pose, senhora, é o que faz de melhor". Me segure, vou mordê-lo.' },
        { speaker: 'you', text: "Un ____ : elle peint des hommes nus ! C'est ça, son problème ?", answer: 'scandale', wrong: ['scandales', 'scène', 'science'], pt: 'Um escândalo: ela pinta homens nus! É esse o problema dele?' },
        { speaker: 'them', text: 'Eux nous peignent nues depuis mille ans ! Il devient rouge. Parle-lui, toi.', pt: 'Eles nos pintam nuas há mil anos! Ele está ficando vermelho. Fale você com ele.' },
        { speaker: 'you', text: 'Monsieur, vous avez regardé ses tableaux ?', pt: 'O senhor olhou os quadros dela?', wrong: ['Monsieur, vous avez regarder ses tableaux ?', 'Monsieur, vous êtes regardé ses tableaux ?', 'Monsieur, vous avez regardé ses tableau ?'] },
        { speaker: 'them', text: "Il dit que non. Qu'il n'a pas besoin.", pt: 'Ele diz que não. Que não precisa.' },
        { speaker: 'you', text: "Une question ____ : et si c'était laid ? Regardez d'abord.", answer: 'provocante', wrong: ['provocant', 'provocants', 'protocole'], pt: 'Uma pergunta provocadora: e se fosse feio? Olhe primeiro.' },
        { speaker: 'them', text: "Il soupire. Il s'approche. Il met ses lunettes... Il ne parle plus.", pt: 'Ele suspira. Aproxima-se. Põe os óculos... Não fala mais.' },
        { speaker: 'you', text: "Un baiser ____ interrompu par un éternuement. C'est mon préféré.", answer: 'passionné', wrong: ['passionnée', 'passionnés', 'passion'], pt: 'Um beijo apaixonado interrompido por um espirro. É o meu preferido.' },
        { speaker: 'them', text: "Il a ri ! L'éternuement l'a fait rire ! Il demande le prix.", pt: 'Ele riu! O espirro o fez rir! Está perguntando o preço.' },
        { speaker: 'you', text: 'Le double, puisque les muses ne peignent pas.', pt: 'O dobro, já que musas não pintam.', wrong: ['La double, puisque les muses ne peignent pas.', 'Le double, puisque les muses ne peint pas.', 'Le double, puisque les muses peignent ne pas.'] },
        { speaker: 'them', text: 'Le double ! Tu négocies comme ma concierge ! Il accepte... pour trois tableaux !', pt: 'O dobro! Você negocia como a minha zeladora! Ele aceitou... por três quadros!' },
        { speaker: 'you', text: "La ____ arrive souvent après l'enterrement. Pour vous, c'est avant !", answer: 'célébrité', wrong: ['célébrités', 'célibat', 'centre'], pt: 'A fama muitas vezes chega depois do enterro. Para a senhora, foi antes!' },
        { speaker: 'them', text: 'Avant, pendant et après, mon petit ! Il rit encore.', pt: 'Antes, durante e depois, meu bem! Ele está rindo de novo.' },
        { speaker: 'you', text: 'Il faut fêter ça au bistrot !', pt: 'É preciso festejar isso no bistrô!', wrong: ['Il faut fête ça au bistrot !', 'Il faut fêter ça à le bistrot !', 'Il faut fêter cette au bistrot !'] },
        { speaker: 'them', text: 'Je suis vivante et exposée ! Il propose un titre : « La muse qui peint ».', pt: 'Estou viva e exposta! Ele propõe um título: "A musa que pinta".' },
        { speaker: 'you', text: 'Non. Mettez simplement son nom.', pt: 'Não. Ponha simplesmente o nome dela.', wrong: ['Non. Mettez simple son nom.', 'Non. Mettre simplement son nom.', 'Non. Mettez simplement sa nom.'] },
        { speaker: 'them', text: 'Il hésite... Il prend une craie. Il écrit : S, U, Z...', pt: 'Ele hesita... Pega um giz. Está escrevendo: S, U, Z...' },
        { speaker: 'you', text: "Plus grand, s'il vous plaît !", pt: 'Maior, por favor!', wrong: ["Plus grande, s'il vous plaît !", "Plus gros grand, s'il vous plaît !", "Très plus grand, s'il vous plaît !"] },
        { speaker: 'them', text: "... Mon nom. En grand. Sans « muse ». Personne n'y avait pensé.", pt: '... O meu nome. Grande. Sem "musa". Ninguém tinha pensado nisso.' },
        { speaker: 'you', text: 'Suzette a su ____ tourner la tête de tout Montmartre.', answer: 'faire', wrong: ['fait', 'fer', 'foire'], pt: 'Suzette soube fazer Montmartre inteiro perder a cabeça.' },
        { speaker: 'them', text: "La tienne aussi, non ? Allez, assieds-toi. Cette fois, c'est toi qui poses.", pt: 'A sua também, não? Vamos, sente-se. Desta vez, quem posa é você.' },
      ],
    },
  ],
}
