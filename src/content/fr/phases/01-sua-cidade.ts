import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 1: the traveler's home city. The 50 senses are among the most frequent words of French
// (verbs, connectors, everyday nouns), whatever the other courses teach. The sentences are
// original; at most half of them may repeat an idea of the English or Spanish course (docs/08).

const s = frenchSense('A1')

export const phase01: Phase = {
  id: 'fr:a1:01',
  number: 1,
  cefr: 'A1',
  city: 'Sua cidade',
  region: '',
  arrival: 'Nova viagem, novo idioma! Antes de pegar a estrada para o Sul, aprenda 50 das palavras que mais aparecem em qualquer conversa em francês.',
  senses: [
    // Verbs
    s('être', 'verb', {
      definition: 'avoir une identité, une origine ou un état',
      definitionPt: 'ter uma identidade, uma origem ou um estado',
      translationPt: 'ser, estar', english: 'to be', topics: ['actions'],
      examples: [
        x('Je ____ brésilien, et toi ?', 'suis', 'Eu sou brasileiro, e você?'),
        x('Nous ____ en retard pour le dîner.', 'sommes', 'Nós estamos atrasados para o jantar.'),
        x('Tes lunettes ____ sur ta tête !', 'sont', 'Seus óculos estão na sua cabeça!'),
      ],
      explanation: {
        lead: 'O português tem dois verbos, "ser" e "estar". O francês tem um só: **être** serve para os dois.',
        blocks: [
          block('Ser e estar no mesmo verbo', 'O contexto mostra qual é. Origem e profissão pedem "ser"; cansaço e lugar pedem "estar".', [
            ['je **suis** brésilien', 'eu sou brasileiro'],
            ['je **suis** fatigué', 'eu estou cansado'],
          ]),
          block('Escritas diferentes, mesmo som', 'Em **"es"** e **"est"**, as consoantes do fim são mudas. As duas formas soam como o "é" do português.', [
            ['tu **es** là', 'você está aí'],
            ['il **est** là', 'ele está aí'],
          ]),
        ],
      },
    }),
    s('avoir', 'verb', {
      definition: 'posséder quelque chose ; sert aussi à dire son âge',
      definitionPt: 'possuir algo; também serve para dizer a idade',
      translationPt: 'ter', english: 'to have', topics: ['actions'],
      synonyms: { posséder: 'possuir' },
      examples: [
        x("J'____ deux frères et une sœur.", 'ai', 'Eu tenho dois irmãos e uma irmã.'),
        x('Ma grand-mère ____ quatre-vingts ans.', 'a', 'Minha avó tem oitenta anos.'),
        x('Vous ____ une table pour trois personnes ?', 'avez', 'Vocês têm uma mesa para três pessoas?'),
      ],
      explanation: {
        lead: '**Avoir** é "ter", mas aparece em várias frases em que o português usa "estar com".',
        blocks: [
          block('Fome, sede, frio e medo', 'Em português, estamos com fome. Em francês, **temos** fome, e sem artigo.', [
            ["j'**ai** faim", 'eu estou com fome'],
            ["j'**ai** froid", 'eu estou com frio'],
          ]),
          block('A idade também se tem', 'Como em português, a idade usa "ter". Mas a palavra "ans" (anos) é obrigatória.', [
            ['elle **a** vingt ans', 'ela tem vinte anos'],
          ]),
        ],
      },
    }),
    s('faire', 'verb', {
      definition: 'réaliser une activité ou créer quelque chose',
      definitionPt: 'realizar uma atividade ou criar algo',
      translationPt: 'fazer', english: 'to do, to make', topics: ['actions'],
      synonyms: { réaliser: 'realizar' },
      examples: [
        x("Qu'est-ce que tu ____ ce soir ?", 'fais', 'O que você vai fazer hoje à noite?'),
        x('Mon oncle ____ du pain chaque matin.', 'fait', 'Meu tio faz pão toda manhã.'),
        x('Les enfants ____ un château de sable.', 'font', 'As crianças fazem um castelo de areia.'),
      ],
      explanation: {
        lead: '**Faire** é "fazer" e também aparece quando se fala do clima e de esportes.',
        blocks: [
          block('Uma forma que foge da regra', 'Com vous, quase todo verbo termina em **"-ez"**. Só três fogem disso: faire, dire e être.', [
            ['vous **faites**', 'você faz; vocês fazem'],
            ['vous **dites**', 'você diz; vocês dizem'],
            ['vous **êtes**', 'você é; vocês são'],
          ]),
          block('O clima com "il fait"', 'Para dizer como está o tempo, use **"il fait"**. O "il" não é ninguém: só ocupa o lugar do sujeito.', [
            ['il **fait** chaud', 'está calor'],
            ['il **fait** froid', 'está frio'],
          ]),
        ],
      },
    }),
    s('dire', 'verb', {
      definition: 'exprimer quelque chose avec des mots',
      definitionPt: 'expressar algo com palavras',
      translationPt: 'dizer', english: 'to say, to tell', topics: ['communication'],
      examples: [
        x('Comment on ____ « saudade » en français ?', 'dit', 'Como se diz "saudade" em francês?'),
        x('Vous ____ la même chose tous les jours.', 'dites', 'Vocês dizem a mesma coisa todos os dias.'),
        x("J'ai ____ non au vendeur.", 'dit', 'Eu disse não ao vendedor.', 'pc'),
      ],
      explanation: {
        lead: '**Dire** é "dizer". Não confunda com parler, que é "falar" uma língua ou conversar.',
        blocks: [
          block('A pergunta que salva a viagem', 'Decore a frase inteira e troque só a palavra do fim.', [
            ['comment on **dit** « obrigado » ?', 'como se diz "obrigado"?'],
          ]),
          block('Vous dites, sem "-ez"', 'É uma das três exceções, com vous faites e vous êtes.', [
            ["qu'est-ce que vous **dites** ?", 'o que você está dizendo?'],
          ]),
        ],
      },
    }),
    s('aller', 'verb', {
      definition: "se déplacer d'ici vers un autre endroit",
      definitionPt: 'deslocar-se daqui para outro lugar',
      translationPt: 'ir', english: 'to go', topics: ['actions', 'transport'],
      antonym: ['venir', 'vir'],
      examples: [
        x('Je ____ à la plage en bus.', 'vais', 'Eu vou à praia de ônibus.'),
        x('Comment ça ____ ce matin ?', 'va', 'Como vão as coisas esta manhã?'),
        x('Elles sont ____ au cinéma hier soir.', 'allées', 'Elas foram ao cinema ontem à noite.', 'pc'),
      ],
      explanation: {
        lead: '**Aller** é "ir" e serve também para falar do futuro e perguntar "tudo bem?".',
        blocks: [
          block('Futuro fácil', 'Junte **aller** e outro verbo no infinitivo, como o nosso "vou comer".', [
            ['je **vais** manger', 'eu vou comer'],
            ['on **va** partir', 'a gente vai embora'],
          ]),
          block('No passado, usa être', 'Dizemos "eu fui"; o francês diz "je suis allé". A palavra combina com a pessoa, mas o som não muda.', [
            ['il est all**é**', 'ele foi'],
            ['elle est all**ée**', 'ela foi'],
          ]),
        ],
      },
    }),
    s('pouvoir', 'verb', {
      definition: "être capable de faire une chose ou en avoir la permission",
      definitionPt: 'ser capaz de fazer uma coisa ou ter permissão para isso',
      translationPt: 'poder, conseguir', english: 'can', topics: ['actions'],
      examples: [
        x("Tu ____ ouvrir la porte, s'il te plaît ?", 'peux', 'Você pode abrir a porta, por favor?'),
        x('Nous ne ____ pas entrer sans billet.', 'pouvons', 'Nós não podemos entrar sem ingresso.'),
        x('Mes voisins ____ garder le chat.', 'peuvent', 'Meus vizinhos podem cuidar do gato.'),
      ],
      explanation: {
        lead: '**Pouvoir** é "poder" e também "conseguir". Vem sempre com outro verbo no infinitivo.',
        blocks: [
          block('O som de "eu"', 'Esse som não existe em português. Diga "ê" com a boca arredondada de quem vai dizer "ô".', [
            ['je p**eu**x', 'eu posso'],
            ['un p**eu**', 'um pouco'],
          ]),
          block('Pedir com educação', 'Troque "peux" por **"pourrais"** e o pedido fica mais gentil, como "poderia".', [
            ["tu **peux** m'aider ?", 'você pode me ajudar?'],
            ["vous **pourriez** m'aider ?", 'o senhor poderia me ajudar?'],
          ]),
        ],
      },
    }),
    s('voir', 'verb', {
      definition: 'percevoir avec les yeux',
      definitionPt: 'perceber com os olhos',
      translationPt: 'ver', english: 'to see', topics: ['actions'],
      synonyms: { regarder: 'olhar' },
      examples: [
        x('De ma chambre, je ____ la tour.', 'vois', 'Do meu quarto, eu vejo a torre.'),
        x('Vous ____ le petit bateau là-bas ?', 'voyez', 'Vocês veem o barquinho lá longe?'),
        x('On a ____ un dauphin ce matin !', 'vu', 'A gente viu um golfinho hoje de manhã!', 'pc'),
      ],
      explanation: {
        lead: '**Voir** é "ver" com os olhos. "Olhar", de propósito, é regarder.',
        blocks: [
          block('"oi" soa "uá"', 'Sempre que vir **"oi"** em francês, leia "uá".', [
            ['je v**oi**s', 'eu vejo'],
            ['tr**oi**s', 'três'],
            ['n**oi**r', 'preto'],
          ]),
          block('Ver ou olhar?', 'A diferença é a mesma do português.', [
            ['je **vois** la mer', 'eu vejo o mar'],
            ['je **regarde** la mer', 'eu olho o mar'],
          ]),
        ],
      },
    }),
    s('vouloir', 'verb', {
      definition: 'avoir envie de quelque chose',
      definitionPt: 'ter vontade de algo',
      translationPt: 'querer', english: 'to want', topics: ['feelings'],
      synonyms: { désirer: 'desejar' },
      examples: [
        x("Je ____ un croissant et un jus d'orange.", 'veux', 'Eu quero um croissant e um suco de laranja.'),
        x('Elle ____ apprendre la guitare.', 'veut', 'Ela quer aprender violão.'),
        x('Vous ____ du fromage sur les pâtes ?', 'voulez', 'Vocês querem queijo no macarrão?'),
      ],
      explanation: {
        lead: '**Vouloir** é "querer". Num pedido, je veux soa como ordem.',
        blocks: [
          block('Para pedir algo, use "je voudrais"', 'É o nosso "eu queria": a forma educada em loja, café e hotel.', [
            ['je **voudrais** un café', 'eu queria um café'],
            ['je **voudrais** payer', 'eu queria pagar'],
          ]),
          block('Três escritas, um som', 'Os finais **"-x"** e **"-t"** são mudos.', [
            ['je veu**x**', 'eu quero'],
            ['il veu**t**', 'ele quer'],
          ]),
        ],
      },
    }),
    s('savoir', 'verb', {
      definition: 'avoir une information dans la tête ou avoir appris à faire quelque chose',
      definitionPt: 'ter uma informação na cabeça ou ter aprendido a fazer algo',
      translationPt: 'saber', english: 'to know', topics: ['actions'],
      antonym: ['ignorer', 'ignorar, não saber'],
      examples: [
        x('Je ne ____ pas où est mon portable.', 'sais', 'Eu não sei onde está meu celular.'),
        x('Ton père ____ cuisiner le poisson ?', 'sait', 'Seu pai sabe cozinhar peixe?'),
        x('Elles ____ déjà la nouvelle.', 'savent', 'Elas já sabem a notícia.'),
      ],
      explanation: {
        lead: 'Existem dois verbos para "saber e conhecer": **savoir** e **connaître**.',
        blocks: [
          block('Savoir: informação e habilidade', 'Use para um fato ou para algo que você aprendeu a fazer.', [
            ['je **sais** nager', 'eu sei nadar'],
            ['je ne **sais** pas', 'eu não sei'],
          ]),
          block('Connaître: pessoas e lugares', 'Para gente e cidades, o verbo é outro.', [
            ['je **connais** Paul', 'eu conheço o Paul'],
          ]),
        ],
      },
    }),
    s('venir', 'verb', {
      definition: "arriver à l'endroit où est la personne qui parle",
      definitionPt: 'chegar ao lugar onde está a pessoa que fala',
      translationPt: 'vir', english: 'to come', topics: ['actions', 'transport'],
      antonym: ['aller', 'ir'],
      examples: [
        x('Tu ____ avec nous au marché ?', 'viens', 'Você vem com a gente à feira?'),
        x('Ce vin ____ de Bordeaux.', 'vient', 'Este vinho vem de Bordeaux.'),
        x('Mes cousins sont ____ à Noël.', 'venus', 'Meus primos vieram no Natal.', 'pc'),
      ],
      explanation: {
        lead: '**Venir** é "vir". Com "de" e outro verbo, ganha um sentido novo: "acabar de".',
        blocks: [
          block('De onde se vem', 'A palavrinha **"de"** mostra a origem.', [
            ['je **viens** du Brésil', 'eu venho do Brasil'],
          ]),
          block('Acabar de fazer', '**Venir de** + verbo no infinitivo fala de algo que aconteceu agora mesmo.', [
            ['je **viens de** manger', 'eu acabei de comer'],
            ['il **vient de** partir', 'ele acabou de sair'],
          ]),
        ],
      },
    }),
    s('prendre', 'verb', {
      definition: 'mettre quelque chose dans sa main ; utiliser un transport',
      definitionPt: 'pôr algo na mão; usar um transporte',
      translationPt: 'pegar; tomar', english: 'to take', topics: ['actions', 'transport'],
      antonym: ['donner', 'dar'],
      examples: [
        x('Je ____ le métro à huit heures.', 'prends', 'Eu pego o metrô às oito horas.'),
        x('On ____ un taxi ou on marche ?', 'prend', 'A gente pega um táxi ou vai a pé?'),
        x("J'ai ____ ton parapluie, désolé.", 'pris', 'Peguei o seu guarda-chuva, desculpe.', 'pc'),
      ],
      explanation: {
        lead: '**Prendre** é "pegar" e também serve para comida, bebida e transporte.',
        blocks: [
          block('Pedir no café', 'Para comer ou beber algo, é o verbo mais usado, como o nosso "tomar".', [
            ['je **prends** un café', 'eu vou tomar um café'],
          ]),
          block('O "d" some no plural', 'Com nous, vous e ils, a escrita perde o **"d"** e o som muda.', [
            ['il pre**nd**', 'ele pega'],
            ['ils pre**nn**ent', 'eles pegam'],
          ]),
        ],
      },
    }),
    s('parler', 'verb', {
      definition: 'utiliser sa voix pour communiquer',
      definitionPt: 'usar a voz para se comunicar',
      translationPt: 'falar', english: 'to speak, to talk', topics: ['communication'],
      synonyms: { discuter: 'conversar' },
      examples: [
        x('Le guide ____ quatre langues.', 'parle', 'O guia fala quatro línguas.'),
        x('Vous ____ trop vite pour moi.', 'parlez', 'Você fala rápido demais para mim.'),
        x('Nous avons ____ de toi hier.', 'parlé', 'Nós falamos de você ontem.', 'pc'),
      ],
      explanation: {
        lead: 'Muitas formas se escrevem diferente e soam **iguais**. Aqui, seis escritas viram só dois sons.',
        blocks: [
          block('Som 1: termina no "l"', 'Os finais **"-e"**, **"-es"** e **"-ent"** são mudos. Pelo som, quem mostra a pessoa é a palavra da frente: je, tu, ils.', [
            ['je parl**e**', 'eu falo'],
            ['tu parl**es**', 'você fala (informal)'],
            ['ils parl**ent**', 'eles falam'],
          ]),
          block('Som 2: termina em "ê"', 'Os finais **"-er"**, **"-ez"** e **"-é"** têm o mesmo som, como o "ê" de "você".', [
            ['parl**er**', 'falar'],
            ['vous parl**ez**', 'o senhor fala; vocês falam'],
            ["j'ai parl**é**", 'eu falei'],
          ]),
        ],
      },
    }),
    s('aimer', 'verb', {
      definition: "avoir de l'affection pour quelqu'un ou du goût pour quelque chose",
      definitionPt: 'ter afeto por alguém ou gosto por alguma coisa',
      translationPt: 'gostar de; amar', english: 'to like, to love', topics: ['feelings'],
      synonyms: { adorer: 'adorar' }, antonym: ['détester', 'detestar'],
      examples: [
        x("J'____ la pluie quand je suis à la maison.", 'aime', 'Eu gosto da chuva quando estou em casa.'),
        x('Tu ____ le chocolat noir ?', 'aimes', 'Você gosta de chocolate amargo?'),
        x('Mes parents ____ danser le dimanche.', 'aiment', 'Meus pais gostam de dançar aos domingos.'),
      ],
      explanation: {
        lead: '**Aimer** quer dizer "gostar" e também "amar". O sentido depende do que vem depois.',
        blocks: [
          block('Gostar de uma coisa: sem o "de"', 'Em português, gostamos **de** café. Em francês, o "de" não aparece: depois de aimer vem direto o artigo **"le"**, **"la"** ou **"les"**.', [
            ["j'aime **le** café", 'eu gosto de café'],
            ["j'aime **la** plage", 'eu gosto de praia'],
          ]),
          block('Com pessoas: amar ou gostar', 'Sozinho, je t\'aime é uma declaração de amor. Com **"bien"** no fim, fica mais leve: é carinho de amigo.', [
            ["je t'aime", 'eu te amo'],
            ["je t'aime **bien**", 'eu gosto de você'],
          ]),
        ],
      },
    }),
    s('habiter', 'verb', {
      definition: 'avoir sa maison quelque part',
      definitionPt: 'ter a sua casa em algum lugar',
      translationPt: 'morar', english: 'to live', topics: ['actions', 'home'],
      synonyms: { vivre: 'viver, morar' },
      examples: [
        x("J'____ à côté de la gare.", 'habite', 'Eu moro ao lado da estação.'),
        x('Où est-ce que vous ____ ?', 'habitez', 'Onde vocês moram?'),
        x('Ses grands-parents ____ à la campagne.', 'habitent', 'Os avós dela moram no campo.'),
      ],
      explanation: {
        lead: '**Habiter** é "morar". A palavrinha que vem depois muda conforme o lugar.',
        blocks: [
          block('Cidade com "à"', 'Antes do nome de uma cidade, use **"à"**.', [
            ["j'habite **à** Curitiba", 'eu moro em Curitiba'],
          ]),
          block('País com "en" ou "au"', 'País feminino leva **"en"**; masculino leva **"au"**.', [
            ["j'habite **au** Brésil", 'eu moro no Brasil'],
            ['elle habite **en** France', 'ela mora na França'],
          ]),
        ],
      },
    }),
    s("s'appeler", 'verb', {
      definition: 'avoir un nom',
      definitionPt: 'ter um nome',
      translationPt: 'chamar-se', english: 'to be called', topics: ['people', 'greetings'],
      examples: [
        x("Bonjour, je m'____ Camille.", 'appelle', 'Bom dia, eu me chamo Camille.'),
        x("Comment tu t'____ ?", 'appelles', 'Como você se chama?'),
        x("Mes filles s'____ Jade et Inès.", 'appellent', 'Minhas filhas se chamam Jade e Inès.'),
      ],
      explanation: {
        lead: 'Este verbo se escreve ora com dois **"l"**, ora com um só. Quem decide é o final da palavra: ele é mudo ou se ouve?',
        blocks: [
          block('Final mudo: dois "l"', 'As letras **"-e"**, **"-es"** e **"-ent"** no fim do verbo não têm som. A palavra termina no som do "l".', [
            ["je m'appe**ll**e", 'eu me chamo'],
            ["tu t'appe**ll**es", 'você se chama (informal)'],
            ["elles s'appe**ll**ent", 'elas se chamam'],
          ]),
          block('Final que se ouve: um "l" só', 'Com nous e vous, o final tem som: **"-ons"** soa "õ" e **"-ez"** soa "ê".', [
            ['nous nous appe**l**ons', 'nós nos chamamos'],
            ['vous vous appe**l**ez', 'o senhor se chama; vocês se chamam'],
          ]),
        ],
      },
    }),
    // Pronouns
    s('je', 'pronoun', {
      definition: 'la personne qui parle',
      definitionPt: 'a pessoa que fala',
      translationPt: 'eu', english: 'I', topics: ['people'],
      examples: [
        x('____ travaille dans une librairie.', 'Je', 'Eu trabalho em uma livraria.', 'p', { wrong: ['Tu', 'Vous', 'Nous'] }),
        x('Toi, tu chantes ; moi, ____ danse.', 'je', 'Você canta; eu danço.', 'p', { wrong: ['tu', 'vous', 'nous'] }),
        x('____ai soif !', "J'", 'Estou com sede!', 'p', { wrong: ["N'", "S'", "D'"] }),
      ],
      explanation: {
        lead: 'Em português, dizemos "falo" sem o "eu". Em francês, o **je** é obrigatório, porque o verbo sozinho não mostra a pessoa.',
        blocks: [
          block("Antes de vogal: j'", 'O **"e"** cai e entra um apóstrofo. As duas palavras se leem como uma só.', [
            ['**je** parle', 'eu falo'],
            ["**j'**habite ici", 'eu moro aqui'],
          ]),
        ],
      },
    }),
    s('tu', 'pronoun', {
      definition: "la personne à qui on parle, quand c'est un ami ou quelqu'un de la famille",
      definitionPt: 'a pessoa com quem se fala, quando é um amigo ou alguém da família',
      translationPt: 'você, tu (informal)', english: 'you', topics: ['people'],
      examples: [
        x('____ as quel âge ?', 'Tu', 'Quantos anos você tem?', 'p', { wrong: ['Vous', 'Il', 'Elle'] }),
        x('Est-ce que ____ viens demain ?', 'tu', 'Você vem amanhã?', 'p', { wrong: ['vous', 'nous', 'ça'] }),
        x('Si ____ veux, on part.', 'tu', 'Se você quiser, a gente vai embora.', 'p', { wrong: ['vous', 'elle', 'nous'] }),
      ],
      explanation: {
        lead: 'O francês separa dois jeitos de dizer "você": **tu** e **vous**.',
        blocks: [
          block('Tu: gente próxima', 'Use com amigos, família, crianças e colegas da sua idade.', [
            ['**tu** viens ?', 'você vem?'],
          ]),
          block('Vous: respeito', 'Com quem você não conhece, comece por vous. A pessoa avisa quando puder mudar.', [
            ['**vous** venez ?', 'o senhor vem?'],
          ]),
        ],
      },
    }),
    s('vous', 'pronoun', {
      definition: 'la personne à qui on parle avec respect, ou plusieurs personnes',
      definitionPt: 'a pessoa com quem se fala com respeito, ou várias pessoas',
      translationPt: 'o senhor, a senhora; vocês', english: 'you (formal, plural)', topics: ['people'],
      examples: [
        x('Bonjour madame, ____ cherchez quelque chose ?', 'vous', 'Bom dia, a senhora procura alguma coisa?', 'p', { wrong: ['tu', 'elle', 'nous'] }),
        x('Les amis, ____ êtes prêts ?', 'vous', 'Amigos, vocês estão prontos?', 'p', { wrong: ['ils', 'nous', 'tu'] }),
        x("____ avez l'heure, monsieur ?", 'Vous', 'O senhor tem horas?', 'p', { wrong: ['Tu', 'Il', 'Nous'] }),
      ],
      explanation: {
        lead: '**Vous** tem dois usos: uma pessoa que se trata com respeito, ou várias pessoas.',
        blocks: [
          block('O verbo é sempre o mesmo', 'Seja uma pessoa ou dez, o verbo termina quase sempre em **"-ez"**.', [
            ['**vous** parl**ez** français ?', 'o senhor fala francês?; vocês falam francês?'],
          ]),
          block('O "s" que acorda', 'O **"s"** é mudo, mas soa "z" quando a palavra seguinte começa com vogal.', [
            ['**vous** parlez', 'você fala'],
            ['**vous** avez', 'você tem'],
          ]),
        ],
      },
    }),
    s('on', 'pronoun', {
      definition: 'les gens en général, ou « nous » dans la conversation',
      definitionPt: 'as pessoas em geral, ou "nós" na conversa',
      translationPt: 'a gente', english: 'we, one', topics: ['people'],
      synonyms: { nous: 'nós' },
      examples: [
        x('Ce soir, ____ mange une pizza.', 'on', 'Hoje à noite, a gente come uma pizza.', 'p', { wrong: ['tu', 'vous', 'nous'] }),
        x('En France, ____ dîne vers huit heures.', 'on', 'Na França, a gente janta por volta das oito.', 'p', { wrong: ['ils', 'tu', 'vous'] }),
        x('Marc et moi, ____ va au stade.', 'on', 'Marc e eu, a gente vai ao estádio.', 'p', { wrong: ['nous', 'je', 'ils'] }),
      ],
      explanation: {
        lead: '**On** é o nosso "a gente". Na conversa, aparece muito mais do que nous.',
        blocks: [
          block('Quer dizer "nós", mas o verbo é o de "il"', 'É igual ao português: "a gente vai", e não "a gente vamos".', [
            ['**on** va au cinéma', 'a gente vai ao cinema'],
            ['**on** mange ici', 'a gente come aqui'],
          ]),
          block('O mesmo que "se"', 'Também fala das pessoas em geral.', [
            ['**on** parle français ici', 'aqui se fala francês'],
          ]),
        ],
      },
    }),
    s('ça', 'pronoun', {
      definition: "la chose qu'on montre ou dont on parle",
      definitionPt: 'a coisa que se mostra ou da qual se fala',
      translationPt: 'isso, isto', english: 'that, this', topics: ['communication'],
      synonyms: { cela: 'isso (mais formal)' },
      examples: [
        x("C'est combien, ____ ?", 'ça', 'Quanto é isso?', 'p', { wrong: ['très', 'où', 'avec'] }),
        x('____ marche, à demain !', 'Ça', 'Combinado, até amanhã!', 'p', { wrong: ['Je', 'Nous', 'Tu'] }),
        x("Je n'aime pas ____.", 'ça', 'Eu não gosto disso.', 'p', { wrong: ['je', 'tu', 'on'] }),
      ],
      explanation: {
        lead: '**Ça** é "isso" ou "isto". O gancho embaixo do "c" (a cedilha) avisa que o som é de "s".',
        blocks: [
          block('O cumprimento de todo dia', 'A pergunta e a resposta são iguais. Só o tom da voz muda.', [
            ['**ça** va ?', 'tudo bem?'],
            ['**ça** va !', 'tudo bem!'],
          ]),
          block('Apontar sem saber o nome', 'Mostre a coisa com o dedo e diga ça.', [
            ['je voudrais **ça**', 'eu queria isso'],
          ]),
        ],
      },
    }),
    // Connectors
    s('et', 'conjunction', {
      definition: 'mot qui ajoute une chose à une autre',
      definitionPt: 'palavra que soma uma coisa a outra',
      translationPt: 'e', english: 'and', topics: ['communication'],
      examples: [
        x("Un café ____ deux thés, s'il vous plaît.", 'et', 'Um café e dois chás, por favor.', 'p', { wrong: ['dans', 'très', 'où'] }),
        x('Elle chante ____ il joue du piano.', 'et', 'Ela canta e ele toca piano.', 'p', { wrong: ['avec', 'pour', 'très'] }),
        x('Le sel ____ le poivre sont sur la table.', 'et', 'O sal e a pimenta estão na mesa.', 'p', { wrong: ['mais', 'dans', 'pour'] }),
      ],
      explanation: {
        lead: '**Et** é "e". A escrita tem "t", mas o som é só "ê".',
        blocks: [
          block('O "t" nunca soa', 'Nem mesmo antes de vogal.', [
            ['toi **et** moi', 'você e eu'],
            ['un homme **et** une femme', 'um homem e uma mulher'],
          ]),
          block('Não confunda com "est"', '**Est** (é, está) tem som mais aberto, como "é".', [
            ['il **est** grand', 'ele é alto'],
          ]),
        ],
      },
    }),
    s('mais', 'conjunction', {
      definition: 'mot qui montre une différence ou un problème',
      definitionPt: 'palavra que mostra uma diferença ou um problema',
      translationPt: 'mas', english: 'but', topics: ['communication'],
      examples: [
        x('Il fait beau, ____ il y a du vent.', 'mais', 'O tempo está bonito, mas está ventando.', 'p', { wrong: ['avec', 'pour', 'sans'] }),
        x('La chambre est petite ____ jolie.', 'mais', 'O quarto é pequeno, mas bonito.', 'p', { wrong: ['sans', 'où', 'dans'] }),
        x('Je voudrais venir, ____ je travaille.', 'mais', 'Eu queria ir, mas vou trabalhar.', 'p', { wrong: ['avec', 'sans', 'très'] }),
      ],
      explanation: {
        lead: 'Esta palavra engana: **mais** quer dizer "mas" e soa "mé".',
        blocks: [
          block('"Mas" e "mais"', 'Para o nosso "mais", a palavra é **plus**.', [
            ['petit **mais** joli', 'pequeno, mas bonito'],
            ['**plus** grand', 'maior (mais grande)'],
          ]),
        ],
      },
    }),
    s('parce que', 'conjunction', {
      definition: 'réponse à la question « pourquoi ? »',
      definitionPt: 'resposta à pergunta "por quê?"',
      translationPt: 'porque', english: 'because', topics: ['communication'],
      synonyms: { car: 'pois' },
      examples: [
        x('Je reste au lit ____ je suis malade.', 'parce que', 'Eu fico na cama porque estou doente.', 'p', { wrong: ['avec', 'pour', 'sans'] }),
        x('On rit ____ le film est drôle.', 'parce que', 'A gente ri porque o filme é engraçado.', 'p', { wrong: ['où', 'sans', 'avec'] }),
        x('Prends un manteau ____il fait froid.', "parce qu'", 'Leve um casaco porque está frio.', 'i', { wrong: ["avec l'", "sans l'", "jusqu'"] }),
      ],
      explanation: {
        lead: 'Pergunta e resposta usam palavras diferentes, como em português.',
        blocks: [
          block('Pourquoi pergunta, parce que responde', 'Uma puxa a outra na conversa.', [
            ['**pourquoi** tu ris ?', 'por que você está rindo?'],
            ["**parce que** c'est drôle", 'porque é engraçado'],
          ]),
          block('Antes de vogal, encurta', 'O **"e"** de "que" cai: **parce qu\'**.', [
            ["**parce qu'**il pleut", 'porque está chovendo'],
          ]),
        ],
      },
    }),
    s('avec', 'preposition', {
      definition: "en compagnie de quelqu'un ; en utilisant quelque chose",
      definitionPt: 'em companhia de alguém; usando alguma coisa',
      translationPt: 'com', english: 'with', topics: ['communication'],
      antonym: ['sans', 'sem'],
      examples: [
        x('Je dîne ____ ma tante ce soir.', 'avec', 'Eu janto com a minha tia hoje à noite.', 'p', { wrong: ['mais', 'dans', 'où'] }),
        x("Un thé ____ du citron, s'il vous plaît.", 'avec', 'Um chá com limão, por favor.', 'p', { wrong: ['où', 'dans', 'très'] }),
        x('Il écrit toujours ____ un stylo rouge.', 'avec', 'Ele sempre escreve com uma caneta vermelha.', 'p', { wrong: ['mais', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Avec** é "com". O "c" do fim soa como "k", então a palavra termina seca: "avék".',
        blocks: [
          block('Companhia e ingrediente', 'Serve para pessoas e para o que vem junto na comida.', [
            ['je viens **avec** toi', 'eu vou com você'],
            ['un café **avec** du lait', 'um café com leite'],
          ]),
          block('Não existe "comigo"', 'Use avec e a pessoa: **moi**, **toi**, **nous**.', [
            ['**avec** moi', 'comigo'],
            ['**avec** nous', 'conosco'],
          ]),
        ],
      },
    }),
    s('sans', 'preposition', {
      definition: "mot pour ce qui manque, pour ce qu'on n'a pas",
      definitionPt: 'palavra para o que falta, para o que não se tem',
      translationPt: 'sem', english: 'without', topics: ['communication'],
      antonym: ['avec', 'com'],
      examples: [
        x('Une pizza ____ oignons, merci.', 'sans', 'Uma pizza sem cebola, obrigado.', 'p', { wrong: ['dans', 'où', 'mais'] }),
        x('Il est sorti ____ son manteau.', 'sans', 'Ele saiu sem o casaco.', 'pc', { wrong: ['très', 'et', 'où'] }),
        x('Je ne peux pas lire ____ mes lunettes.', 'sans', 'Eu não consigo ler sem os meus óculos.', 'p', { wrong: ['où', 'et', 'mais'] }),
      ],
      explanation: {
        lead: '**Sans** é "sem", o contrário de avec.',
        blocks: [
          block('Som pelo nariz', 'As letras **"an"** soam como "ã", só que mais aberto. O "n" e o "s" do fim não se ouvem.', [
            ['**sans** sucre', 'sem açúcar'],
            ['**sans** toi', 'sem você'],
          ]),
          block('O "s" que acorda', 'Antes de vogal, o "s" soa "z".', [
            ['**sans** eau', 'sem água'],
          ]),
        ],
      },
    }),
    s('dans', 'preposition', {
      definition: "à l'intérieur de ; aussi, après un certain temps",
      definitionPt: 'no interior de; também, depois de certo tempo',
      translationPt: 'em, dentro de', english: 'in', topics: ['places', 'time'],
      examples: [
        x('Le lait est ____ le frigo.', 'dans', 'O leite está na geladeira.', 'p', { wrong: ['et', 'très', 'mais'] }),
        x('Il y a un chat ____ le jardin.', 'dans', 'Tem um gato no jardim.', 'p', { wrong: ['très', 'où', 'mais'] }),
        x('Le train part ____ dix minutes.', 'dans', 'O trem sai daqui a dez minutos.', 'p', { wrong: ['et', 'mais', 'où'] }),
      ],
      explanation: {
        lead: '**Dans** é "dentro de" e também fala do futuro.',
        blocks: [
          block('Lugar: dentro de algo', 'Use para o que está no interior: casa, bolsa, rua, carro.', [
            ['**dans** la maison', 'dentro da casa'],
            ['**dans** mon sac', 'na minha bolsa'],
          ]),
          block('Tempo: daqui a', 'Com horas ou dias, dans conta a partir de agora.', [
            ['**dans** dix minutes', 'daqui a dez minutos', 'dɑ̃ di minyt'],
            ['**dans** deux jours', 'daqui a dois dias'],
          ]),
        ],
      },
    }),
    s('pour', 'preposition', {
      definition: 'mot qui indique le but ou la personne qui reçoit',
      definitionPt: 'palavra que indica o objetivo ou a pessoa que recebe',
      translationPt: 'para', english: 'for, to', topics: ['communication'],
      examples: [
        x('Ce cadeau est ____ toi.', 'pour', 'Este presente é para você.', 'p', { wrong: ['mais', 'et', 'où'] }),
        x("J'étudie ____ devenir médecin.", 'pour', 'Eu estudo para ser médico.', 'p', { wrong: ['avec', 'et', 'dans'] }),
        x("Une chambre ____ deux nuits, s'il vous plaît.", 'pour', 'Um quarto para duas noites, por favor.', 'p', { wrong: ['et', 'mais', 'où'] }),
      ],
      explanation: {
        lead: '**Pour** é "para": a quem se destina algo ou com que objetivo.',
        blocks: [
          block('Para alguém ou para fazer algo', 'Os dois usos são iguais aos do português.', [
            ["c'est **pour** toi", 'é para você'],
            ['**pour** manger', 'para comer'],
          ]),
          block('Ir para um lugar não usa pour', 'Com aller, a palavra é **à**, ou **en** com país feminino.', [
            ['je vais **à** Paris', 'eu vou para Paris'],
          ]),
        ],
      },
    }),
    // Adverbs
    s('pas', 'adverb', {
      definition: 'mot qui rend la phrase négative, avec « ne »',
      definitionPt: 'palavra que deixa a frase negativa, junto com "ne"',
      translationPt: 'não (com ne)', english: 'not', topics: ['communication'],
      examples: [
        x('Je ne fume ____.', 'pas', 'Eu não fumo.', 'p', { wrong: ['très', 'où', 'et'] }),
        x("Il n'y a ____ de place.", 'pas', 'Não tem lugar.', 'p', { wrong: ['très', 'bien', 'où'] }),
        x("Ce n'est ____ loin.", 'pas', 'Não é longe.', 'p', { wrong: ['où', 'ici', 'aussi'] }),
      ],
      explanation: {
        lead: 'Para dizer "não" numa frase, o francês usa duas palavras: **ne** antes do verbo e **pas** depois.',
        blocks: [
          block('O verbo fica no meio', 'Pense num sanduíche: ne + verbo + pas.', [
            ['je **ne** fume **pas**', 'eu não fumo'],
            ["il **n'**est **pas** là", 'ele não está'],
          ]),
          block('Na conversa, o "ne" some', 'Falando, quase todo mundo diz só o **pas**.', [
            ['je fume **pas**', 'eu não fumo (informal)'],
          ]),
        ],
      },
    }),
    s('très', 'adverb', {
      definition: 'mot qui donne plus de force à un adjectif',
      definitionPt: 'palavra que dá mais força a um adjetivo',
      translationPt: 'muito (com adjetivo)', english: 'very', topics: ['descriptions'],
      examples: [
        x('Cette soupe est ____ chaude.', 'très', 'Esta sopa está muito quente.', 'p', { wrong: ['ici', 'où', 'non'] }),
        x('Tu danses ____ bien !', 'très', 'Você dança muito bem!', 'p', { wrong: ['où', 'ici', 'non'] }),
        x('Mon sac est ____ lourd.', 'très', 'Minha bolsa está muito pesada.', 'p', { wrong: ['où', 'non', 'avec'] }),
      ],
      explanation: {
        lead: 'O nosso "muito" tem duas traduções. **Très** acompanha adjetivos e advérbios.',
        blocks: [
          block('Muito + qualidade: très', 'Quando a palavra seguinte descreve algo.', [
            ['**très** chaud', 'muito quente'],
            ['**très** bien', 'muito bem'],
          ]),
          block('Muito + coisa: beaucoup de', 'Quando a palavra seguinte é um substantivo.', [
            ['**beaucoup de** soupe', 'muita sopa'],
          ]),
        ],
      },
    }),
    s('bien', 'adverb', {
      definition: 'comme il faut, de façon positive',
      definitionPt: 'como deve ser, de forma positiva',
      translationPt: 'bem', english: 'well', topics: ['descriptions', 'feelings'],
      antonym: ['mal', 'mal'],
      examples: [
        x('Elle dort ____ à la montagne.', 'bien', 'Ela dorme bem na montanha.', 'p', { wrong: ['très', 'où', 'et'] }),
        x('Tout va ____, merci.', 'bien', 'Está tudo bem, obrigado.', 'p', { wrong: ['très', 'où', 'pas'] }),
        x('Ce pantalon te va ____.', 'bien', 'Esta calça fica bem em você.', 'p', { wrong: ['où', 'très', 'et'] }),
      ],
      explanation: {
        lead: '**Bien** é "bem" e **bon** é "bom". A diferença é a mesma do português.',
        blocks: [
          block('Bien acompanha o verbo', 'Diz como a ação é feita.', [
            ['elle dort **bien**', 'ela dorme bem'],
          ]),
          block('Bon acompanha a coisa', 'Diz como a coisa é.', [
            ['un **bon** lit', 'uma cama boa'],
          ]),
        ],
      },
    }),
    s('aussi', 'adverb', {
      definition: 'également, de la même façon',
      definitionPt: 'igualmente, da mesma forma',
      translationPt: 'também', english: 'also, too', topics: ['communication'],
      synonyms: { également: 'igualmente, também' },
      examples: [
        x('Moi ____, je suis fatigué.', 'aussi', 'Eu também estou cansado.', 'p', { wrong: ['très', 'où', 'ici'] }),
        x('Il parle ____ italien.', 'aussi', 'Ele também fala italiano.', 'p', { wrong: ['très', 'où', 'avec'] }),
        x('Ma sœur vient ____ ?', 'aussi', 'Minha irmã também vem?', 'p', { wrong: ['très', 'où', 'et'] }),
      ],
      explanation: {
        lead: '**Aussi** é "também". Dentro da palavra, os dois "s" têm som de "s", e **"au"** soa "ô".',
        blocks: [
          block('Eu também', 'A resposta curta usa moi, e não je.', [
            ['moi **aussi** !', 'eu também!'],
          ]),
          block('Eu também não', 'Quando a frase é negativa, a palavra muda.', [
            ['moi **non plus**', 'eu também não'],
          ]),
        ],
      },
    }),
    s('maintenant', 'adverb', {
      definition: 'en ce moment',
      definitionPt: 'neste momento',
      translationPt: 'agora', english: 'now', topics: ['time'],
      antonym: ['plus tard', 'mais tarde'],
      examples: [
        x('On mange ____ ou après le film ?', 'maintenant', 'A gente come agora ou depois do filme?', 'p', { wrong: ['très', 'où', 'pas'] }),
        x('____, tout est clair.', 'Maintenant', 'Agora está tudo claro.', 'p', { wrong: ['Très', 'Où', 'Pas'] }),
        x('Il pleut moins ____.', 'maintenant', 'Chove menos agora.', 'p', { wrong: ['très', 'où', 'pas'] }),
      ],
      explanation: {
        lead: '**Maintenant** é "agora". A palavra é comprida, mas se fala em duas partes: "mãt-nã".',
        blocks: [
          block('Lembre de "manter"', 'As duas palavras têm a mesma origem: o que se tem na mão neste momento.', [
            ['viens **maintenant**', 'venha agora'],
            ['et **maintenant** ?', 'e agora?'],
          ]),
          block('O "t" do fim é mudo', 'Em **"-ant"**, só se ouve a vogal pelo nariz.', [
            ['un enf**ant**', 'uma criança'],
          ]),
        ],
      },
    }),
    s('ici', 'adverb', {
      definition: "à l'endroit où je suis",
      definitionPt: 'no lugar onde estou',
      translationPt: 'aqui', english: 'here', topics: ['places'],
      antonym: ['là-bas', 'lá'],
      examples: [
        x('On est bien ____ !', 'ici', 'A gente está bem aqui!', 'p', { wrong: ['très', 'où', 'et'] }),
        x("Signez ____, s'il vous plaît.", 'ici', 'Assine aqui, por favor.', 'i', { wrong: ['où', 'très', 'non'] }),
        x("Il n'y a pas d'hôtel ____.", 'ici', 'Não tem hotel aqui.', 'p', { wrong: ['très', 'où', 'et'] }),
      ],
      explanation: {
        lead: '**Ici** é "aqui". O "c" antes de "i" tem som de "s".',
        blocks: [
          block('Aqui e lá', 'Os três lugares, do mais perto ao mais longe.', [
            ['**ici**', 'aqui'],
            ['**là**', 'aí; lá'],
            ['**là-bas**', 'lá longe'],
          ]),
        ],
      },
    }),
    s('toujours', 'adverb', {
      definition: 'à chaque moment, tout le temps',
      definitionPt: 'a cada momento, o tempo todo',
      translationPt: 'sempre', english: 'always', topics: ['time'],
      antonym: ['jamais', 'nunca'],
      examples: [
        x('Elle arrive ____ en avance.', 'toujours', 'Ela sempre chega adiantada.', 'p', { wrong: ['où', 'très', 'non'] }),
        x('Le musée est ____ fermé le lundi.', 'toujours', 'O museu está sempre fechado às segundas.', 'p', { wrong: ['où', 'non', 'avec'] }),
        x("J'ai ____ une pomme dans mon sac.", 'toujours', 'Eu sempre tenho uma maçã na bolsa.', 'p', { wrong: ['très', 'où', 'non'] }),
      ],
      explanation: {
        lead: '**Toujours** é "sempre". Por dentro dela há "tous" (todos) e "jours" (dias).',
        blocks: [
          block('Depois do verbo', 'Em português, "sempre" vem antes. Em francês, vem depois.', [
            ['il chante **toujours**', 'ele sempre canta'],
          ]),
          block('Às vezes, "ainda"', 'Quando algo não terminou, a tradução muda.', [
            ['il dort **toujours**', 'ele ainda está dormindo'],
          ]),
        ],
      },
    }),
    s('où', 'adverb', {
      definition: 'mot pour demander un lieu',
      definitionPt: 'palavra para perguntar um lugar',
      translationPt: 'onde, aonde', english: 'where', topics: ['places', 'communication'],
      examples: [
        x('____ sont les toilettes ?', 'Où', 'Onde fica o banheiro?', 'p', { wrong: ['Qui', 'Avec', 'Pour'] }),
        x('Tu vas ____ cet été ?', 'où', 'Aonde você vai neste verão?', 'p', { wrong: ['qui', 'très', 'et'] }),
        x('Je ne sais pas ____ il habite.', 'où', 'Eu não sei onde ele mora.', 'p', { wrong: ['qui', 'avec', 'très'] }),
      ],
      explanation: {
        lead: 'O acento muda a palavra, mas não o som.',
        blocks: [
          block('Com acento, "onde"; sem acento, "ou"', 'As duas soam "u". A frase mostra qual é.', [
            ['**où** es-tu ?', 'onde você está?', 'u ɛ ty'],
            ['thé **ou** café ?', 'chá ou café?'],
          ]),
          block('Onde e aonde', 'O francês usa **où** para os dois.', [
            ['**où** vas-tu ?', 'aonde você vai?'],
          ]),
        ],
      },
    }),
    s("aujourd'hui", 'adverb', {
      definition: 'le jour où nous sommes',
      definitionPt: 'o dia em que estamos',
      translationPt: 'hoje', english: 'today', topics: ['time'],
      antonym: ['hier', 'ontem'],
      examples: [
        x("____, c'est mon anniversaire !", "Aujourd'hui", 'Hoje é meu aniversário!', 'p', { wrong: ['Très', 'Où', 'Avec'] }),
        x('Il fait chaud ____.', "aujourd'hui", 'Está calor hoje.', 'p', { wrong: ['où', 'très', 'avec'] }),
        x('Le magasin est fermé ____.', "aujourd'hui", 'A loja está fechada hoje.', 'p', { wrong: ['où', 'très', 'avec'] }),
      ],
      explanation: {
        lead: 'A palavra parece difícil, mas se fala em três pedaços: "ô", "jur" e "duí".',
        blocks: [
          block('Os três dias', 'Aprenda junto com os vizinhos.', [
            ['**hier**', 'ontem'],
            ["**aujourd'hui**", 'hoje'],
            ['**demain**', 'amanhã'],
          ]),
          block('O som "ui"', 'Em **"hui"**, a boca faz bico de "u" e corre para o "i". O mesmo som está em "nuit" (noite) e "huit" (oito).', [
            ['la n**ui**t', 'a noite'],
          ]),
        ],
      },
    }),
    // Nouns
    s('jour', 'noun', {
      definition: 'période de vingt-quatre heures',
      definitionPt: 'período de vinte e quatro horas',
      translationPt: 'dia', english: 'day', gender: 'm', topics: ['time'],
      antonym: ['nuit', 'noite'],
      examples: [
        x('Il y a sept ____ dans une semaine.', 'jours', 'Uma semana tem sete dias.'),
        x('Quel ____ sommes-nous ?', 'jour', 'Que dia é hoje?'),
        x('Un ____, je visiterai Paris.', 'jour', 'Um dia, vou visitar Paris.', 'f'),
      ],
      explanation: {
        lead: '**Jour** é "dia". Você já conhece a palavra de bonjour: bon (bom) + jour (dia).',
        blocks: [
          block('Bonjour vale até o fim da tarde', 'Diferente do nosso "bom dia". À noite, a palavra é bonsoir.', [
            ['**bonjour** !', 'bom dia!; boa tarde!'],
            ['**bonsoir** !', 'boa noite! (ao chegar)'],
          ]),
          block('No plural, o som não muda', 'O **"s"** é mudo. Quem avisa que é plural é a palavra da frente.', [
            ['un **jour**', 'um dia'],
            ['deux **jours**', 'dois dias'],
          ]),
        ],
      },
    }),
    s('homme', 'noun', {
      definition: 'personne adulte de sexe masculin',
      definitionPt: 'pessoa adulta do sexo masculino',
      translationPt: 'homem', english: 'man', gender: 'm', topics: ['people'],
      antonym: ['femme', 'mulher'],
      examples: [
        x('Un ____ attend devant la porte.', 'homme', 'Um homem espera na frente da porta.'),
        x('Deux ____ poussent la voiture.', 'hommes', 'Dois homens empurram o carro.'),
        x('Les ____ de ma famille sont grands.', 'hommes', 'Os homens da minha família são altos.'),
      ],
      explanation: {
        lead: '**Homme** é "homem". O "h" é mudo, então a palavra começa pelo som de "ó".',
        blocks: [
          block('O artigo encurta', 'Diante de vogal ou de "h" mudo, "le" vira **"l\'"**.', [
            ["**l'**homme", 'o homem'],
          ]),
          block('No plural, aparece um "z"', 'O "s" de "les" soa "z" e gruda na palavra.', [
            ['**les** hommes', 'os homens'],
            ['**des** hommes', 'homens'],
          ]),
        ],
      },
    }),
    s('femme', 'noun', {
      definition: "personne adulte de sexe féminin ; aussi, l'épouse",
      definitionPt: 'pessoa adulta do sexo feminino; também, a esposa',
      translationPt: 'mulher; esposa', english: 'woman; wife', gender: 'f', topics: ['people', 'family'],
      synonyms: { épouse: 'esposa' }, antonym: ['homme', 'homem'],
      examples: [
        x("Cette ____ est pilote d'avion.", 'femme', 'Esta mulher é piloto de avião.'),
        x("Ma ____ travaille à l'hôpital.", 'femme', 'Minha esposa trabalha no hospital.'),
        x("Trois ____ dirigent l'entreprise.", 'femmes', 'Três mulheres dirigem a empresa.'),
      ],
      explanation: {
        lead: 'Aqui a escrita engana: o primeiro **"e"** soa "a". Diga "fam".',
        blocks: [
          block('Mulher e esposa', 'A mesma palavra serve para as duas. Com "ma" (minha), é esposa.', [
            ['une **femme**', 'uma mulher'],
            ['ma **femme**', 'minha esposa'],
          ]),
        ],
      },
    }),
    s('maison', 'noun', {
      definition: 'bâtiment où vit une famille',
      definitionPt: 'construção onde mora uma família',
      translationPt: 'casa', english: 'house, home', gender: 'f', topics: ['home'],
      examples: [
        x('Leur ____ a des volets bleus.', 'maison', 'A casa deles tem venezianas azuis.'),
        x('Je rentre à la ____ vers minuit.', 'maison', 'Eu volto para casa por volta da meia-noite.'),
        x('Les ____ de cette rue sont anciennes.', 'maisons', 'As casas desta rua são antigas.'),
      ],
      explanation: {
        lead: '**Maison** é "casa". O **"ai"** soa "é", e o **"s"** entre vogais soa "z".',
        blocks: [
          block('Em casa e para casa', 'Os dois se dizem **à la maison**.', [
            ['je suis **à la maison**', 'eu estou em casa'],
            ['je vais **à la maison**', 'eu vou para casa'],
          ]),
          block('Na casa de alguém: chez', 'Com o nome da pessoa, não se usa maison.', [
            ['**chez** Paul', 'na casa do Paul'],
          ]),
        ],
      },
    }),
    s('chose', 'noun', {
      definition: "objet ou idée qu'on ne nomme pas",
      definitionPt: 'objeto ou ideia que não se nomeia',
      translationPt: 'coisa', english: 'thing', gender: 'f', topics: ['communication'],
      synonyms: { truc: 'troço, negócio (informal)' },
      examples: [
        x("J'ai une ____ à te dire.", 'chose', 'Eu tenho uma coisa para te dizer.'),
        x('Tu as trop de ____ dans ton sac.', 'choses', 'Você tem coisas demais na bolsa.'),
        x("C'est la même ____.", 'chose', 'É a mesma coisa.'),
      ],
      explanation: {
        lead: '**Chose** é "coisa". O **"ch"** soa como em "chá".',
        blocks: [
          block('Alguma coisa', 'Junte com "quelque" para falar de algo sem dizer o quê.', [
            ['**quelque chose**', 'alguma coisa'],
            ['**autre chose** ?', 'mais alguma coisa? (na loja)'],
          ]),
        ],
      },
    }),
    s('enfant', 'noun', {
      definition: 'personne très jeune ; un fils ou une fille',
      definitionPt: 'pessoa muito jovem; um filho ou uma filha',
      translationPt: 'criança; filho', english: 'child', gender: 'm', topics: ['people', 'family'],
      antonym: ['adulte', 'adulto'],
      examples: [
        x('Ils ont trois ____.', 'enfants', 'Eles têm três filhos.'),
        x('Un ____ joue avec un ballon.', 'enfant', 'Uma criança brinca com uma bola.'),
        x('Les ____ dorment déjà.', 'enfants', 'As crianças já estão dormindo.'),
      ],
      explanation: {
        lead: '**Enfant** é "criança" e também "filho". Os dois sons **"en"** e **"an"** são iguais, pelo nariz.',
        blocks: [
          block('Menino ou menina', 'A palavra não muda. Só o artigo mostra.', [
            ['**un** enfant', 'uma criança (menino)'],
            ['**une** enfant', 'uma criança (menina)'],
          ]),
          block('Plural com "z"', 'O "s" de "les" gruda na vogal.', [
            ['**les** enfants', 'as crianças'],
          ]),
        ],
      },
    }),
    s('ami', 'noun', {
      definition: 'personne en qui on a confiance et avec qui on sort',
      definitionPt: 'pessoa em quem se confia e com quem se sai',
      translationPt: 'amigo', english: 'friend', gender: 'm', topics: ['people'],
      synonyms: { copain: 'amigo, colega (informal)' }, antonym: ['ennemi', 'inimigo'],
      examples: [
        x('Mon ____ Hugo est musicien.', 'ami', 'Meu amigo Hugo é músico.'),
        x("J'invite mes ____ samedi.", 'amis', 'Eu convido meus amigos no sábado.'),
        x('Tu es un vrai ____.', 'ami', 'Você é um amigo de verdade.'),
      ],
      explanation: {
        lead: '**Ami** é "amigo", e "amie" é "amiga". As duas têm o mesmo som.',
        blocks: [
          block('Mon, até para amiga', 'Diante de vogal, o "ma" (minha) vira **"mon"**, para as palavras não se chocarem.', [
            ['**mon** ami', 'meu amigo'],
            ['**mon** amie', 'minha amiga'],
          ]),
        ],
      },
    }),
    s('nom', 'noun', {
      definition: 'mot qui sert à appeler une personne ou une chose',
      definitionPt: 'palavra que serve para chamar uma pessoa ou uma coisa',
      translationPt: 'nome; sobrenome', english: 'name', gender: 'm', topics: ['people'],
      examples: [
        x('Quel est ton ____ ?', 'nom', 'Qual é o seu nome?'),
        x('Écrivez votre ____ ici.', 'nom', 'Escreva o seu nome aqui.', 'i'),
        x("J'oublie toujours les ____.", 'noms', 'Eu sempre esqueço os nomes.'),
      ],
      explanation: {
        lead: '**Nom** é "nome". Em documento, cuidado: é o **sobrenome**.',
        blocks: [
          block('Nom e prénom', 'Na ficha do hotel, os dois aparecem lado a lado.', [
            ['**nom**', 'sobrenome'],
            ['**prénom**', 'primeiro nome'],
          ]),
          block('Mesmo som que "não"', '**Nom** e **non** (não) soam iguais, pelo nariz.', [
            ['mon **nom**', 'meu nome'],
            ['ah **non** !', 'ah, não!'],
          ]),
        ],
      },
    }),
    s('temps', 'noun', {
      definition: "ce qu'on mesure avec une montre ; aussi, la pluie ou le soleil",
      definitionPt: 'o que se mede com um relógio; também, a chuva ou o sol',
      translationPt: 'tempo', english: 'time; weather', gender: 'm', topics: ['time', 'nature'],
      examples: [
        x("Je n'ai pas le ____ de déjeuner.", 'temps', 'Eu não tenho tempo de almoçar.', 'p', { wrong: ['jour', 'nom', 'pain'] }),
        x('Quel ____ fait-il à Lyon ?', 'temps', 'Como está o tempo em Lyon?', 'p', { wrong: ['jour', 'nom', 'pain'] }),
        x('Il me faut du ____ pour finir.', 'temps', 'Eu preciso de tempo para terminar.', 'p', { wrong: ['jour', 'nom', 'pain'] }),
      ],
      explanation: {
        lead: '**Temps** é "tempo", nos dois sentidos: o do relógio e o do clima.',
        blocks: [
          block('Relógio ou céu?', 'O verbo ajuda a entender qual é.', [
            ["je n'ai pas le **temps**", 'eu não tenho tempo'],
            ['quel **temps** fait-il ?', 'como está o tempo?'],
          ]),
          block('Muitas letras, um som só', 'O **"p"** e o **"s"** são mudos, e **"em"** soa pelo nariz, como "an".', [
            ['le **temps**', 'o tempo'],
          ]),
        ],
      },
    }),
    s('ville', 'noun', {
      definition: "endroit avec beaucoup de rues et d'habitants",
      definitionPt: 'lugar com muitas ruas e muitos habitantes',
      translationPt: 'cidade', english: 'city', gender: 'f', topics: ['places'],
      antonym: ['campagne', 'campo'],
      examples: [
        x('Cette ____ a trois ponts.', 'ville', 'Esta cidade tem três pontes.'),
        x("J'aime marcher dans les vieilles ____.", 'villes', 'Eu gosto de andar pelas cidades antigas.'),
        x('La ____ est calme le dimanche.', 'ville', 'A cidade é calma aos domingos.'),
      ],
      explanation: {
        lead: '**Ville** é "cidade". Não confunda com village, que é "vila" ou "povoado".',
        blocks: [
          block('Aqui, "ll" soa "l"', 'Quase sempre **"ill"** soa como o "i" de "pai". Esta palavra é uma exceção.', [
            ['la v**ill**e', 'a cidade'],
            ['la fam**ill**e', 'a família'],
          ]),
          block('"No centro"', 'É uma expressão muito útil para pedir informação.', [
            ['le **centre-ville**', 'o centro da cidade'],
          ]),
        ],
      },
    }),
    // Adjectives
    s('petit', 'adjective', {
      definition: "qui n'a pas une taille importante",
      definitionPt: 'que não tem um tamanho importante',
      translationPt: 'pequeno', english: 'small, little', topics: ['descriptions'],
      antonym: ['grand', 'grande'],
      examples: [
        x("Un ____ café, s'il vous plaît.", 'petit', 'Um café pequeno, por favor.'),
        x('Ma cuisine est ____.', 'petite', 'Minha cozinha é pequena.'),
        x('Ces chaussures sont trop ____.', 'petites', 'Estes sapatos são pequenos demais.'),
      ],
      explanation: {
        lead: 'No fim da palavra, a consoante costuma ser muda. O **"e"** do feminino faz essa consoante aparecer no som.',
        blocks: [
          block('Masculino: o "t" final é mudo', 'Escreve-se com **"t"**, mas a palavra termina no som do "i".', [
            ['un peti**t** café', 'um café pequeno'],
          ]),
          block('Feminino: o "t" se ouve', 'O **"e"** do fim não tem som próprio. Ele só avisa: pronuncie o "t".', [
            ['une peti**te** maison', 'uma casa pequena'],
          ]),
        ],
      },
    }),
    s('grand', 'adjective', {
      definition: 'de haute taille ; important',
      definitionPt: 'de tamanho alto; importante',
      translationPt: 'grande; alto', english: 'big, tall', topics: ['descriptions'],
      antonym: ['petit', 'pequeno'],
      examples: [
        x('Paris est une ____ ville.', 'grande', 'Paris é uma cidade grande.'),
        x('Mon fils est déjà ____.', 'grand', 'Meu filho já é alto.'),
        x('Ils ont deux ____ chiens.', 'grands', 'Eles têm dois cachorros grandes.'),
      ],
      explanation: {
        lead: '**Grand** é "grande" e, com pessoas, "alto". Costuma vir antes do substantivo.',
        blocks: [
          block('O "d" que aparece', 'No masculino, o **"d"** é mudo. No feminino, ele se ouve.', [
            ['un gran**d** lit', 'uma cama grande'],
            ['une gran**de** ville', 'uma cidade grande'],
          ]),
          block('Altura', 'Para dizer quem é alto, é a mesma palavra.', [
            ['il est **grand**', 'ele é alto'],
          ]),
        ],
      },
    }),
    s('bon', 'adjective', {
      definition: 'agréable au goût ; de qualité',
      definitionPt: 'agradável ao paladar; de qualidade',
      translationPt: 'bom', english: 'good', topics: ['descriptions', 'food'],
      antonym: ['mauvais', 'ruim, mau'],
      examples: [
        x('Cette tarte est très ____ !', 'bonne', 'Esta torta está muito boa!'),
        x("C'est un ____ restaurant.", 'bon', 'É um bom restaurante.'),
        x("Elle a de ____ notes à l'école.", 'bonnes', 'Ela tem boas notas na escola.'),
      ],
      explanation: {
        lead: '**Bon** é "bom". No feminino, o som muda bastante.',
        blocks: [
          block('Masculino pelo nariz, feminino com "n"', 'Em "bon", o "n" não se pronuncia. Em "bonne", ele se ouve.', [
            ['un **bon** café', 'um bom café'],
            ['une **bonne** idée', 'uma boa ideia'],
          ]),
          block('Desejar algo a alguém', 'Bon e bonne abrem muitos votos.', [
            ['**bon** voyage !', 'boa viagem!'],
            ['**bonne** nuit !', 'boa noite! (ao ir dormir)'],
          ]),
        ],
      },
    }),
    s('nouveau', 'adjective', {
      definition: 'qui existe depuis peu de temps',
      definitionPt: 'que existe há pouco tempo',
      translationPt: 'novo', english: 'new', topics: ['descriptions'],
      antonym: ['ancien', 'antigo'],
      examples: [
        x("C'est mon ____ vélo.", 'nouveau', 'É a minha bicicleta nova.'),
        x('Tu as vu sa ____ voiture ?', 'nouvelle', 'Você viu o carro novo dele?', 'pc'),
        x('Il a un ____ ordinateur.', 'nouvel', 'Ele tem um computador novo.'),
      ],
      explanation: {
        lead: '**Nouveau** é "novo" e tem três formas no singular.',
        blocks: [
          block('Antes de vogal: nouvel', 'O masculino ganha um "l" para as palavras não se chocarem. Soa igual ao feminino.', [
            ['un **nouveau** vélo', 'uma bicicleta nova'],
            ['un **nouvel** ami', 'um amigo novo'],
            ['une **nouvelle** voiture', 'um carro novo'],
          ]),
        ],
      },
    }),
  ],
}
