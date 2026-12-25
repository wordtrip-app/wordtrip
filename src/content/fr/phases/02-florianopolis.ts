import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 2: Florianópolis. The little words that hold every sentence (le, un, de, à, que, qui…), the
// first possessives and question words, and the beach.

const s = frenchSense('A1')

export const phase02: Phase = {
  id: 'fr:a1:02',
  number: 2,
  cefr: 'A1',
  city: 'Florianópolis',
  region: 'SC',
  arrival: 'O micro-ônibus cruza a ponte Hercílio Luz com o mar dos dois lados. Hoje você aprende as palavrinhas que seguram qualquer frase, com os pés na areia.',
  senses: [
    s('devoir', 'verb', {
      definition: 'être obligé de faire une chose',
      definitionPt: 'ser obrigado a fazer uma coisa',
      translationPt: 'dever, ter que', english: 'must, to have to', topics: ['actions'],
      examples: [
        x('Je ____ rendre les clés avant midi.', 'dois', 'Eu tenho que devolver as chaves antes do meio-dia.'),
        x('Tu ____ fermer la fenêtre, il pleut.', 'dois', 'Você tem que fechar a janela, está chovendo.'),
        x('Les pêcheurs ____ se lever tôt.', 'doivent', 'Os pescadores têm que acordar cedo.'),
      ],
      explanation: {
        lead: '**Devoir** é "dever" e também o nosso "ter que". Vem direto antes de outro verbo.',
        blocks: [
          block('Obrigação sem o "que"', 'Em português, há um "que" no meio. Em francês, não: devoir e o verbo no infinitivo.', [
            ['je **dois** partir', 'eu tenho que ir embora'],
            ['tu **dois** manger', 'você tem que comer'],
          ]),
          block('Dívida', 'Com dinheiro, é o nosso "dever" mesmo.', [
            ['je te **dois** dix euros', 'eu te devo dez euros', 'ʒə tə dwa diz‿øʁo'],
          ]),
        ],
      },
    }),
    s('croire', 'verb', {
      definition: 'avoir une opinion ou tenir une chose pour vraie',
      definitionPt: 'ter uma opinião ou ter uma coisa como verdadeira',
      translationPt: 'acreditar, achar', english: 'to believe, to think', topics: ['communication', 'feelings'],
      synonyms: { penser: 'pensar, achar' },
      examples: [
        x('Je ____ que la plage est à gauche.', 'crois', 'Eu acho que a praia fica à esquerda.'),
        x('Tu ____ encore au père Noël ?', 'crois', 'Você ainda acredita em Papai Noel?'),
        x('Mes parents ne me ____ jamais.', 'croient', 'Meus pais nunca acreditam em mim.'),
      ],
      explanation: {
        lead: '**Croire** é "acreditar" e, na conversa, também "achar".',
        blocks: [
          block('Eu acho que sim', 'São respostas prontas, com **"oui"** ou **"non"** no fim.', [
            ['je **crois** que oui', 'eu acho que sim'],
            ['je **crois** que non', 'eu acho que não'],
          ]),
          block('Som "uá" de novo', 'O **"oi"** soa "uá": diga "cruá". As letras do fim são mudas.', [
            ['je cr**oi**s', 'eu acredito'],
            ['ils cr**oi**ent', 'eles acreditam'],
          ]),
        ],
      },
    }),
    s('penser', 'verb', {
      definition: 'utiliser sa tête, avoir une idée',
      definitionPt: 'usar a cabeça, ter uma ideia',
      translationPt: 'pensar', english: 'to think', topics: ['actions'],
      synonyms: { réfléchir: 'refletir' },
      examples: [
        x('Je ____ souvent à notre voyage.', 'pense', 'Eu penso muito na nossa viagem.'),
        x("Qu'est-ce que vous ____ de ce vin ?", 'pensez', 'O que o senhor acha deste vinho?'),
        x('Elle ____ acheter un vélo.', 'pense', 'Ela pensa em comprar uma bicicleta.'),
      ],
      explanation: {
        lead: '**Penser** é "pensar". A palavrinha que vem depois muda o sentido.',
        blocks: [
          block('Penser à: ter alguém na cabeça', 'O português diz "pensar **em**"; o francês diz "penser **à**".', [
            ['je pense **à** toi', 'eu penso em você'],
          ]),
          block('Penser de: dar opinião', 'Serve para perguntar o que alguém acha.', [
            ['tu penses quoi **de** ce film ?', 'o que você acha deste filme?'],
          ]),
        ],
      },
    }),
    s('attendre', 'verb', {
      definition: "rester au même endroit jusqu'à l'arrivée de quelqu'un ou de quelque chose",
      definitionPt: 'ficar no mesmo lugar até a chegada de alguém ou de algo',
      translationPt: 'esperar', english: 'to wait', topics: ['actions', 'time'],
      examples: [
        x("J'____ le bus depuis une heure.", 'attends', 'Estou esperando o ônibus há uma hora.'),
        x("Vous ____ quelqu'un ?", 'attendez', 'O senhor está esperando alguém?'),
        x('On a ____ le coucher du soleil.', 'attendu', 'A gente esperou o pôr do sol.', 'pc'),
      ],
      explanation: {
        lead: 'Esta palavra engana: **attendre** não é "atender". É "esperar".',
        blocks: [
          block('Esperar alguém: sem "por"', 'A pessoa ou a coisa vem direto depois do verbo.', [
            ["j'**attends** Paul", 'eu estou esperando o Paul'],
            ["j'**attends** le bus", 'eu estou esperando o ônibus'],
          ]),
          block('Pedir um momento', 'A forma com vous serve para qualquer pessoa na rua.', [
            ['**attends** !', 'espera! (informal)'],
            ['**attendez** !', 'espere!'],
          ]),
        ],
      },
    }),
    s('passer', 'verb', {
      definition: "aller d'un côté à l'autre ; aussi, utiliser son temps",
      definitionPt: 'ir de um lado para o outro; também, usar o seu tempo',
      translationPt: 'passar', english: 'to pass; to spend (time)', topics: ['actions', 'time'],
      examples: [
        x('Le tramway ____ devant ma porte.', 'passe', 'O bonde passa na frente da minha porta.'),
        x('On ____ nos vacances en Bretagne.', 'passe', 'A gente passa as férias na Bretanha.'),
        x('Les heures ____ vite ici.', 'passent', 'As horas passam rápido aqui.'),
      ],
      explanation: {
        lead: '**Passer** é "passar", quase igual ao português, com o mesmo uso para lugar e para tempo.',
        blocks: [
          block('Aconteceu algo?', 'Com **"se"**, vira "acontecer". É a pergunta para saber o que houve.', [
            ["qu'est-ce qui se **passe** ?", 'o que está acontecendo?'],
          ]),
          block('Falso amigo: passar numa prova', '"Passer un examen" é só **fazer** a prova. Passar mesmo é "réussir".', [
            ['je **passe** un examen', 'eu vou fazer uma prova'],
          ]),
        ],
      },
    }),
    s('rester', 'verb', {
      definition: "ne pas partir d'un endroit",
      definitionPt: 'não sair de um lugar',
      translationPt: 'ficar', english: 'to stay', topics: ['actions', 'places'],
      antonym: ['partir', 'ir embora'],
      examples: [
        x("Nous ____ trois jours sur l'île.", 'restons', 'Nós ficamos três dias na ilha.'),
        x('____ ici, je reviens !', 'Reste', 'Fica aqui, eu já volto!', 'i'),
        x('Il ____ deux places dans la voiture.', 'reste', 'Restam dois lugares no carro.'),
      ],
      explanation: {
        lead: '**Rester** é "ficar" num lugar. Lembra "restar", e às vezes é isso mesmo.',
        blocks: [
          block('Ficar num lugar', 'Não use rester para "ficar triste" ou "ficar rico": isso é outro verbo.', [
            ['je **reste** à la maison', 'eu fico em casa'],
          ]),
          block('"Il reste": ainda tem', 'Com "il", quer dizer que sobrou algo.', [
            ['il **reste** du pain ?', 'ainda tem pão?'],
          ]),
        ],
      },
    }),
    s('regarder', 'verb', {
      definition: "poser les yeux sur quelqu'un ou quelque chose",
      definitionPt: 'pôr os olhos em alguém ou em algo',
      translationPt: 'olhar; assistir', english: 'to look at, to watch', topics: ['actions'],
      synonyms: { observer: 'observar' },
      examples: [
        x('____ ces vagues !', 'Regarde', 'Olha essas ondas!', 'i'),
        x('Mon fils ____ un dessin animé.', 'regarde', 'Meu filho está assistindo a um desenho animado.'),
        x('Vous ____ toujours votre portable.', 'regardez', 'Você está sempre olhando o celular.'),
      ],
      explanation: {
        lead: '**Regarder** é "olhar" e também "assistir". Um verbo só para os dois.',
        blocks: [
          block('Sem "para" nem "a"', 'O que se olha vem direto depois do verbo.', [
            ['je **regarde** la mer', 'eu olho para o mar'],
            ['je **regarde** un film', 'eu assisto a um filme'],
          ]),
          block('Só olhando, obrigado', 'É a frase para o vendedor da loja.', [
            ['je **regarde**, merci', 'estou só olhando, obrigado'],
          ]),
        ],
      },
    }),
    s('trouver', 'verb', {
      definition: "voir enfin ce qu'on a perdu ; aussi, avoir une opinion",
      definitionPt: 'ver enfim o que se perdeu; também, ter uma opinião',
      translationPt: 'encontrar, achar', english: 'to find', topics: ['actions'],
      antonym: ['perdre', 'perder'],
      examples: [
        x('Je ne ____ pas mes sandales.', 'trouve', 'Eu não encontro as minhas sandálias.'),
        x('Vous ____ cette robe jolie ?', 'trouvez', 'A senhora acha este vestido bonito?'),
        x("J'ai ____ un coquillage rose.", 'trouvé', 'Eu encontrei uma concha rosa.', 'pc'),
      ],
      explanation: {
        lead: '**Trouver** tem os dois sentidos do nosso "achar": encontrar e ter opinião.',
        blocks: [
          block('Encontrar', 'O que se procurava aparece.', [
            ["j'ai **trouvé** la clé", 'eu achei a chave'],
          ]),
          block('Dar opinião', 'Diga o que é e, depois, a qualidade.', [
            ['je **trouve** ça beau', 'eu acho isso bonito'],
          ]),
        ],
      },
    }),
    s('donner', 'verb', {
      definition: "passer une chose à quelqu'un, sans demander d'argent",
      definitionPt: 'passar uma coisa a alguém, sem pedir dinheiro',
      translationPt: 'dar', english: 'to give', topics: ['actions'],
      synonyms: { offrir: 'oferecer, dar de presente' }, antonym: ['prendre', 'pegar'],
      examples: [
        x('Tu me ____ ton numéro ?', 'donnes', 'Você me dá o seu número?'),
        x('Ce pommier ____ beaucoup de fruits.', 'donne', 'Esta macieira dá muitas frutas.'),
        x('Ils ont ____ leurs vieux jouets.', 'donné', 'Eles deram os brinquedos velhos deles.', 'pc'),
      ],
      explanation: {
        lead: '**Donner** é "dar". Lembre de "doar", que vem da mesma palavra.',
        blocks: [
          block('Me dá, por favor', 'A palavra "moi" vem depois do verbo, com um tracinho.', [
            ['**donne**-moi la main', 'me dá a mão'],
            ['**donnez**-moi un kilo de pommes', 'me dê um quilo de maçãs'],
          ]),
        ],
      },
    }),
    s('partir', 'verb', {
      definition: 'quitter un endroit',
      definitionPt: 'deixar um lugar',
      translationPt: 'partir, ir embora', english: 'to leave', topics: ['actions', 'transport'],
      antonym: ['rester', 'ficar'],
      examples: [
        x('Le bateau ____ à six heures.', 'part', 'O barco parte às seis horas.'),
        x('Vous ____ déjà ? Il est tôt !', 'partez', 'Vocês já vão embora? É cedo!'),
        x('Ma voisine est ____ en Italie.', 'partie', 'Minha vizinha foi para a Itália.', 'pc'),
      ],
      explanation: {
        lead: '**Partir** é "ir embora" ou "viajar". Não serve para "partir em pedaços".',
        blocks: [
          block('No passado, usa être', 'O final muda com a pessoa, mas o som continua igual.', [
            ['il est part**i**', 'ele foi embora'],
            ['elle est part**ie**', 'ela foi embora'],
          ]),
          block('Ir embora ou só ir?', 'Partir é deixar o lugar. Para dizer aonde se vai, use aller.', [
            ['je **pars**', 'eu vou embora'],
            ['je **vais** au marché', 'eu vou à feira'],
          ]),
        ],
      },
    }),
    s('il', 'pronoun', {
      definition: 'mot pour un homme ou une chose au masculin',
      definitionPt: 'palavra para um homem ou uma coisa no masculino',
      translationPt: 'ele', english: 'he, it', topics: ['people'],
      antonym: ['elle', 'ela'],
      examples: [
        x('Mon frère ? ____ dort encore.', 'Il', 'Meu irmão? Ele ainda está dormindo.', 'p', { wrong: ['Elle', 'Vous', 'Tu'] }),
        x('Paul est absent, ____ est malade.', 'il', 'Paul está ausente, ele está doente.', 'p', { wrong: ['elle', 'je', 'vous'] }),
        x('____ neige sur les montagnes.', 'Il', 'Está nevando nas montanhas.', 'p', { wrong: ['Je', 'Tu', 'Nous'] }),
      ],
      explanation: {
        lead: '**Il** é "ele", para pessoa, animal ou coisa. E às vezes não é ninguém.',
        blocks: [
          block('Coisas também são "il" ou "elle"', 'Depende do gênero da palavra em francês.', [
            ['le train ? **il** arrive', 'o trem? ele está chegando'],
          ]),
          block('O "il" vazio do clima', 'O português não usa sujeito em "está chovendo". O francês precisa pôr um "il".', [
            ['**il** pleut', 'está chovendo'],
            ['**il** fait beau', 'o tempo está bonito'],
          ]),
        ],
      },
    }),
    s('elle', 'pronoun', {
      definition: 'mot pour une femme ou une chose au féminin',
      definitionPt: 'palavra para uma mulher ou uma coisa no feminino',
      translationPt: 'ela', english: 'she, it', topics: ['people'],
      antonym: ['il', 'ele'],
      examples: [
        x('Ma sœur est dentiste, ____ travaille ici.', 'elle', 'Minha irmã é dentista, ela trabalha aqui.', 'p', { wrong: ['il', 'tu', 'nous'] }),
        x('Où est la clé ? ____ est sur la porte.', 'Elle', 'Onde está a chave? Ela está na porta.', 'p', { wrong: ['Il', 'Vous', 'Tu'] }),
        x("Julie m'attend, je dîne avec ____.", 'elle', 'A Julie está me esperando, vou jantar com ela.', 'p', { wrong: ['je', 'tu', 'il'] }),
      ],
      explanation: {
        lead: '**Elle** é "ela", para pessoa ou coisa feminina.',
        blocks: [
          block('Depois de avec, pour e sans', '"Ela" não muda. Já o "ele" vira **"lui"**.', [
            ['avec **elle**', 'com ela'],
            ['avec **lui**', 'com ele'],
          ]),
          block('Elle e elles soam iguais', 'O **"s"** do plural é mudo. O verbo ou o contexto ajuda.', [
            ['**elle** parle', 'ela fala'],
            ['**elles** parlent', 'elas falam'],
          ]),
        ],
      },
    }),
    s('nous', 'pronoun', {
      definition: 'moi et une ou plusieurs autres personnes',
      definitionPt: 'eu e uma ou várias outras pessoas',
      translationPt: 'nós', english: 'we, us', topics: ['people'],
      synonyms: { on: 'a gente' },
      examples: [
        x('____ cherchons un hôtel tranquille.', 'Nous', 'Nós procuramos um hotel tranquilo.', 'p', { wrong: ['Ils', 'Vous', 'On'] }),
        x('Viens avec ____, il y a de la place.', 'nous', 'Venha com a gente, tem lugar.', 'i', { wrong: ['je', 'tu', 'il'] }),
        x('Elle ____ invite à dîner samedi.', 'nous', 'Ela nos convida para jantar no sábado.', 'p', { wrong: ['je', 'tu', 'il'] }),
      ],
      explanation: {
        lead: '**Nous** é "nós" e também "nos" e "conosco". Uma palavra para tudo.',
        blocks: [
          block('O verbo termina em "-ons"', 'É o sinal de nous, e soa "õ".', [
            ['**nous** parl**ons**', 'nós falamos'],
            ['**nous** habit**ons** ici', 'nós moramos aqui'],
          ]),
          block('Na conversa, "on"', 'Entre amigos, o francês prefere **on**, como o nosso "a gente".', [
            ['**on** y va ?', 'vamos?'],
          ]),
        ],
      },
    }),
    s('moi', 'pronoun', {
      definition: 'la personne qui parle, après « avec » ou « pour »',
      definitionPt: 'a pessoa que fala, depois de "com" ou "para"',
      translationPt: 'eu, mim', english: 'me', topics: ['people'],
      antonym: ['toi', 'você'],
      examples: [
        x('Ce café est pour ____ ?', 'moi', 'Este café é para mim?', 'p', { wrong: ['je', 'tu', 'il'] }),
        x('Tu viens chez ____ ce soir ?', 'moi', 'Você vem à minha casa hoje à noite?', 'p', { wrong: ['je', 'tu', 'il'] }),
        x('____, je préfère le thé.', 'Moi', 'Eu prefiro chá.', 'p', { wrong: ['Toi', 'Lui', 'Vous'] }),
      ],
      explanation: {
        lead: '**Moi** é o "eu" que aparece sozinho ou depois de outra palavra. **Je** só aparece antes do verbo.',
        blocks: [
          block('Depois de pour, avec e chez', 'É o nosso "mim".', [
            ['pour **moi**', 'para mim'],
            ['chez **moi**', 'na minha casa'],
          ]),
          block('Para dar força', 'O francês gosta de dizer os dois: moi, je. É como o nosso "eu, eu prefiro".', [
            ['**moi**, je reste', 'eu fico'],
            ["c'est **moi**", 'sou eu'],
          ]),
        ],
      },
    }),
    s('toi', 'pronoun', {
      definition: "la personne qui écoute, quand c'est un ami",
      definitionPt: 'a pessoa que escuta, quando é um amigo',
      translationPt: 'você, ti', english: 'you (informal)', topics: ['people'],
      antonym: ['moi', 'eu'],
      examples: [
        x('Et ____, tu fais quoi demain ?', 'toi', 'E você, o que vai fazer amanhã?', 'p', { wrong: ['je', 'il', 'moi'] }),
        x("J'ai une surprise pour ____.", 'toi', 'Tenho uma surpresa para você.', 'p', { wrong: ['tu', 'je', 'il'] }),
        x('Je suis plus grand que ____.', 'toi', 'Eu sou mais alto que você.', 'p', { wrong: ['tu', 'je', 'te'] }),
      ],
      explanation: {
        lead: '**Toi** é o "você" que aparece sozinho ou depois de outra palavra. **Tu** só aparece antes do verbo.',
        blocks: [
          block('Devolver a pergunta', 'É a resposta mais útil da conversa.', [
            ['ça va, et **toi** ?', 'tudo bem, e você?'],
            ['ça va, et **vous** ?', 'tudo bem, e o senhor?'],
          ]),
          block('Com respeito', 'Com quem você trata por vous, a palavra continua sendo vous.', [
            ['pour **toi**', 'para você (informal)'],
            ['pour **vous**', 'para o senhor'],
          ]),
        ],
      },
    }),
    s('qui', 'pronoun', {
      definition: "mot pour demander le nom d'une personne",
      definitionPt: 'palavra para perguntar o nome de uma pessoa',
      translationPt: 'quem; que', english: 'who; that', topics: ['communication', 'people'],
      examples: [
        x('____ a mangé mon gâteau ?', 'Qui', 'Quem comeu o meu bolo?', 'pc', { wrong: ['Où', 'Quand', 'Comment'] }),
        x("C'est ____, sur la photo ?", 'qui', 'Quem é, na foto?', 'p', { wrong: ['où', 'quand', 'très'] }),
        x("J'ai un ami ____ vit au Canada.", 'qui', 'Eu tenho um amigo que mora no Canadá.', 'p', { wrong: ['où', 'quand', 'quoi'] }),
      ],
      explanation: {
        lead: '**Qui** é "quem" nas perguntas. No meio da frase, é "que". Soa "ki".',
        blocks: [
          block('Pergunta: quem', 'Sempre fala de pessoa.', [
            ['**qui** est-ce ?', 'quem é?'],
            ["c'est **qui** ?", 'quem é? (informal)'],
          ]),
          block('Meio da frase: que', 'Use qui quando logo depois vem o verbo.', [
            ["l'ami **qui** habite ici", 'o amigo que mora aqui'],
          ]),
        ],
      },
    }),
    s('que', 'conjunction', {
      definition: "mot qui relie deux parties d'une phrase",
      definitionPt: 'palavra que liga duas partes de uma frase',
      translationPt: 'que', english: 'that', topics: ['communication'],
      examples: [
        x('Je crois ____ Marie est contente.', 'que', 'Eu acho que a Marie está contente.', 'p', { wrong: ['où', 'mais', 'qui'] }),
        x('Il dit ____il est malade.', "qu'", 'Ele diz que está doente.', 'p', { wrong: ["s'", "d'", "parce qu'"] }),
        x('Voici le livre ____ je lis.', 'que', 'Aqui está o livro que eu leio.', 'p', { wrong: ['qui', 'où', 'quand'] }),
      ],
      explanation: {
        lead: '**Que** é o nosso "que" no meio da frase. Em francês, ele nunca pode faltar.',
        blocks: [
          block("Antes de vogal: qu'", 'O **"e"** cai.', [
            ['je crois **que** oui', 'eu acho que sim'],
            ["je crois **qu'**il dort", 'eu acho que ele está dormindo'],
          ]),
          block('Que ou qui?', 'Depois de **que** vem uma pessoa. Depois de **qui** vem o verbo.', [
            ['le livre **que** je lis', 'o livro que eu leio'],
            ['le livre **qui** est là', 'o livro que está ali'],
          ]),
        ],
      },
    }),
    s('quoi', 'pronoun', {
      definition: "mot pour demander le nom d'une chose",
      definitionPt: 'palavra para perguntar o nome de uma coisa',
      translationPt: 'o quê', english: 'what', topics: ['communication'],
      examples: [
        x('Tu fais ____ ce week-end ?', 'quoi', 'O que você vai fazer neste fim de semana?', 'p', { wrong: ['qui', 'comment', 'et'] }),
        x('À ____ tu penses ?', 'quoi', 'Em que você está pensando?', 'p', { wrong: ['je', 'où', 'que'] }),
        x("C'est ____, ce bruit ?", 'quoi', 'O que é esse barulho?', 'p', { wrong: ['que', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Quoi** é "o quê". Na conversa, vai no fim da pergunta.',
        blocks: [
          block('Informal e formal', 'As duas perguntas são certas. A primeira é para amigos; a segunda serve com todo mundo.', [
            ['tu fais **quoi** ?', 'o que você está fazendo? (informal)'],
            ["**qu'est-ce que** vous faites ?", 'o que o senhor está fazendo?'],
          ]),
          block('Não entendeu?', '"Quoi ?" sozinho soa brusco, como "hein?". Prefira pardon.', [
            ['**pardon** ?', 'desculpe, como?'],
          ]),
        ],
      },
    }),
    s('le', 'adjective', {
      definition: 'indique une personne ou une chose déjà connue',
      definitionPt: 'indica uma pessoa ou uma coisa já conhecida',
      translationPt: 'o, a, os, as', english: 'the', topics: ['communication'],
      antonym: ['un', 'um'],
      examples: [
        x('____ facteur passe à dix heures.', 'Le', 'O carteiro passa às dez horas.', 'p', { wrong: ['La', 'Les', 'Une'] }),
        x("J'adore ____ musique brésilienne.", 'la', 'Eu adoro a música brasileira.', 'p', { wrong: ['le', 'les', 'un'] }),
        x('____avion part dans une heure.', "L'", 'O avião parte daqui a uma hora.', 'p', { wrong: ['Le', 'La', 'Les'] }),
      ],
      explanation: {
        lead: 'O francês tem quatro formas para "o, a, os, as": **le**, **la**, **l\'** e **les**.',
        blocks: [
          block('Masculino e feminino', "**Le** para masculino, **la** para feminino. Antes de vogal, os dois viram **l'**.", [
            ['**le** soleil', 'o sol'],
            ['**la** mer', 'o mar (feminino em francês)'],
            ["**l'**eau", 'a água'],
          ]),
          block('Plural: les, para todos', 'Soa "lê". O **"s"** só aparece, com som de "z", antes de vogal.', [
            ['**les** plages', 'as praias'],
            ['**les** amis', 'os amigos'],
          ]),
        ],
      },
    }),
    s('un', 'adjective', {
      definition: "mot devant ce qu'on ne connaît pas encore",
      definitionPt: 'palavra antes do que ainda não se conhece',
      translationPt: 'um, uma', english: 'a, an', topics: ['communication'],
      antonym: ['le', 'o'],
      examples: [
        x('Il y a ____ chien sur la plage.', 'un', 'Tem um cachorro na praia.', 'p', { wrong: ['une', 'des', 'les'] }),
        x('Tu veux ____ glace au citron ?', 'une', 'Você quer um sorvete de limão?', 'p', { wrong: ['un', 'des', 'le'] }),
        x("J'ai acheté ____ cartes postales.", 'des', 'Eu comprei cartões-postais.', 'pc', { wrong: ['un', 'une', 'la'] }),
      ],
      explanation: {
        lead: '**Un** é "um", **une** é "uma" e **des** é o plural dos dois.',
        blocks: [
          block('Un pelo nariz, une com "n"', 'Em "un", a vogal sai pelo nariz. Em "une", o "n" se ouve.', [
            ['**un** café', 'um café'],
            ['**une** table', 'uma mesa'],
          ]),
          block('Des: o plural que o português não usa', 'Dizemos "comprei maçãs". O francês precisa pôr "des" antes.', [
            ["j'ai **des** amis ici", 'eu tenho amigos aqui'],
          ]),
        ],
      },
    }),
    s('de', 'preposition', {
      definition: "montre l'origine ou la personne à qui est une chose",
      definitionPt: 'mostra a origem ou a pessoa a quem pertence uma coisa',
      translationPt: 'de', english: 'of, from', topics: ['communication'],
      examples: [
        x("C'est le vélo ____ ma sœur.", 'de', 'É a bicicleta da minha irmã.', 'p', { wrong: ['avec', 'dans', 'pour'] }),
        x('Nous arrivons ____ Toulouse.', 'de', 'Nós estamos chegando de Toulouse.', 'p', { wrong: ['et', 'où', 'mais'] }),
        x('Il boit un verre ____eau.', "d'", 'Ele bebe um copo de água.', 'p', { wrong: ["l'", "qu'", "s'"] }),
      ],
      explanation: {
        lead: '**De** é o nosso "de", mas ele muda de forma com a palavra seguinte.',
        blocks: [
          block("Antes de vogal: d'", 'O **"e"** cai.', [
            ['une tasse **de** thé', 'uma xícara de chá'],
            ["un verre **d'**eau", 'um copo de água'],
          ]),
          block('Do e dos', 'De + le vira **du**. De + les vira **des**. "Da" fica separado: **de la**.', [
            ['le prix **du** billet', 'o preço da passagem'],
            ['la clé **de la** chambre', 'a chave do quarto'],
          ]),
        ],
      },
    }),
    s('à', 'preposition', {
      definition: "montre où on va, où on est ou l'heure",
      definitionPt: 'mostra aonde se vai, onde se está ou a hora',
      translationPt: 'a, em', english: 'at, to', topics: ['places', 'time'],
      examples: [
        x('Je travaille ____ Marseille.', 'à', 'Eu trabalho em Marselha.', 'p', { wrong: ['et', 'de', 'mais'] }),
        x('Le film commence ____ neuf heures.', 'à', 'O filme começa às nove horas.', 'p', { wrong: ['où', 'de', 'très'] }),
        x('Donne ce livre ____ ton père.', 'à', 'Dê este livro ao seu pai.', 'i', { wrong: ['et', 'où', 'mais'] }),
      ],
      explanation: {
        lead: '**À**, com acento, é "a" ou "em". Sem acento, **a** é o verbo avoir ("tem"). O som é igual.',
        blocks: [
          block('Ao e aos', 'À + le vira **au**. À + les vira **aux**. "À la" fica separado. **Au** e **aux** soam "ô".', [
            ['je vais **au** marché', 'eu vou à feira'],
            ['je vais **à la** plage', 'eu vou à praia'],
          ]),
          block('Sabor e tipo', 'Comida "de" alguma coisa usa à, e não de.', [
            ['une glace **au** chocolat', 'um sorvete de chocolate'],
          ]),
        ],
      },
    }),
    s('en', 'preposition', {
      definition: 'mot pour les pays au féminin, les mois et les transports',
      definitionPt: 'palavra para os países no feminino, os meses e os transportes',
      translationPt: 'em, de', english: 'in, by', topics: ['places', 'time', 'transport'],
      examples: [
        x('Elle étudie ____ Belgique.', 'en', 'Ela estuda na Bélgica.', 'p', { wrong: ['au', 'où', 'très'] }),
        x('Mon anniversaire est ____ mai.', 'en', 'Meu aniversário é em maio.', 'p', { wrong: ['à', 'où', 'très'] }),
        x("On voyage ____ train, c'est plus calme.", 'en', 'A gente viaja de trem, é mais tranquilo.', 'p', { wrong: ['à', 'sur', 'où'] }),
      ],
      explanation: {
        lead: '**En** é "em", mas sem artigo depois. Soa pelo nariz, como "an".',
        blocks: [
          block('Países femininos e meses', 'Quase todo país que termina em **"-e"** é feminino e leva en.', [
            ['**en** France', 'na França'],
            ['**en** juin', 'em junho'],
          ]),
          block('De carro, de trem', 'Quando você viaja dentro do transporte, é en.', [
            ['**en** voiture', 'de carro'],
            ['**en** avion', 'de avião'],
          ]),
        ],
      },
    }),
    s('sur', 'preposition', {
      definition: "en contact avec la partie haute d'une chose",
      definitionPt: 'em contato com a parte alta de uma coisa',
      translationPt: 'sobre, em cima de', english: 'on', topics: ['places'],
      antonym: ['sous', 'embaixo de'],
      examples: [
        x('Tes clés sont ____ la table.', 'sur', 'Suas chaves estão em cima da mesa.', 'p', { wrong: ['et', 'où', 'mais'] }),
        x('Il y a du sable ____ mes pieds.', 'sur', 'Tem areia nos meus pés.', 'p', { wrong: ['où', 'et', 'très'] }),
        x("C'est un film ____ l'océan.", 'sur', 'É um filme sobre o oceano.', 'p', { wrong: ['où', 'et', 'mais'] }),
      ],
      explanation: {
        lead: '**Sur** é "em cima de" e também "sobre" um assunto, como em português.',
        blocks: [
          block('Um acento muda tudo', '**Sur** é "sobre". **Sûr**, com acento, é "certo, seguro". O som é igual.', [
            ['**sur** la table', 'em cima da mesa'],
            ['je suis **sûr**', 'eu tenho certeza'],
          ]),
          block('O som "u" francês', 'Faça bico de "u" e tente dizer "i". Esse som está em sur, tu e une.', [
            ['s**u**r', 'sobre'],
            ['t**u**', 'você'],
          ]),
        ],
      },
    }),
    s('non', 'adverb', {
      definition: 'réponse négative',
      definitionPt: 'resposta negativa',
      translationPt: 'não', english: 'no', topics: ['communication'],
      antonym: ['oui', 'sim'],
      examples: [
        x("____, merci, je n'ai plus faim.", 'Non', 'Não, obrigado, não estou mais com fome.', 'p', { wrong: ['Très', 'Où', 'Oui'] }),
        x('Tu viens, oui ou ____ ?', 'non', 'Você vem, sim ou não?', 'p', { wrong: ['pas', 'où', 'très'] }),
        x('Elle a dit ____ trois fois.', 'non', 'Ela disse não três vezes.', 'pc', { wrong: ['pas', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Non** é o "não" da resposta. No meio da frase, o "não" é **ne… pas**.',
        blocks: [
          block('Resposta: non', 'Vem sozinho, antes da vírgula.', [
            ['**non**, merci', 'não, obrigado'],
          ]),
          block('Frase negativa: ne e pas', 'O "não" abraça o verbo.', [
            ['**non**, je **ne** veux **pas**', 'não, eu não quero'],
          ]),
        ],
      },
    }),
    s('oui', 'adverb', {
      definition: 'réponse positive',
      definitionPt: 'resposta positiva',
      translationPt: 'sim', english: 'yes', topics: ['communication'],
      synonyms: { ouais: 'é, aham (informal)' }, antonym: ['non', 'não'],
      examples: [
        x('____, bien sûr !', 'Oui', 'Sim, claro!', 'p', { wrong: ['Non', 'Où', 'Très'] }),
        x('Elle a répondu ____ tout de suite.', 'oui', 'Ela respondeu sim na hora.', 'pc', { wrong: ['où', 'très', 'ici'] }),
        x('Je pense que ____.', 'oui', 'Eu acho que sim.', 'p', { wrong: ['pas', 'très', 'sans'] }),
      ],
      explanation: {
        lead: '**Oui** é "sim". Soa como "uí". Em francês, ele aparece mais que o nosso "sim".',
        blocks: [
          block('Responder com oui, e não com o verbo', 'À pergunta "você quer?", nós dizemos "quero". O francês diz só oui.', [
            ['tu veux un café ? **oui**, merci', 'você quer um café? quero, obrigado'],
          ]),
          block('Quando a pergunta é negativa: si', 'Para dizer "sim" contra um "não", a palavra muda.', [
            ['tu ne viens pas ? **si** !', 'você não vem? vou, sim!'],
          ]),
        ],
      },
    }),
    s('ou', 'conjunction', {
      definition: 'mot qui donne un choix',
      definitionPt: 'palavra que dá uma escolha',
      translationPt: 'ou', english: 'or', topics: ['communication'],
      examples: [
        x('Vous préférez la mer ____ la montagne ?', 'ou', 'Vocês preferem o mar ou a montanha?', 'p', { wrong: ['mais', 'avec', 'dans'] }),
        x('Un ____ deux sucres ?', 'ou', 'Um ou dois torrões de açúcar?', 'p', { wrong: ['mais', 'dans', 'avec'] }),
        x("On mange dehors ____ à l'intérieur ?", 'ou', 'A gente come fora ou dentro?', 'p', { wrong: ['dans', 'avec', 'pour'] }),
      ],
      explanation: {
        lead: '**Ou** é "ou", mas soa só "u". Não se ouve o "o".',
        blocks: [
          block('Sem acento, "ou"; com acento, "onde"', 'O som é o mesmo.', [
            ['thé **ou** café ?', 'chá ou café?'],
            ['**où** est le café ?', 'onde fica o café?'],
          ]),
          block('As letras "ou" soam "u"', 'Isso vale para qualquer palavra.', [
            ['v**ou**s', 'vocês'],
            ['r**ou**ge', 'vermelho'],
          ]),
        ],
      },
    }),
    s('si', 'conjunction', {
      definition: 'mot qui montre une condition',
      definitionPt: 'palavra que mostra uma condição',
      translationPt: 'se', english: 'if', topics: ['communication'],
      examples: [
        x('Viens ____ tu veux.', 'si', 'Venha se você quiser.', 'i', { wrong: ['et', 'où', 'mais'] }),
        x('____ tu as froid, prends mon pull.', 'Si', 'Se você está com frio, pegue o meu suéter.', 'i', { wrong: ['Mais', 'Où', 'Et'] }),
        x('Je reste ____il pleut.', "s'", 'Eu fico se chover.', 'p', { wrong: ["qu'", "d'", "l'"] }),
      ],
      explanation: {
        lead: '**Si** é "se", para uma condição. Também é um "sim" especial.',
        blocks: [
          block("Antes de il: s'il", 'O **"i"** só cai diante de "il" e "ils". Está em "por favor", que é "se isso lhe agrada".', [
            ["**s'il** vous plaît", 'por favor'],
            ['**si** elle vient', 'se ela vier'],
          ]),
          block('Si: o "sim" que contradiz', 'Responde a uma pergunta negativa.', [
            ["tu n'as pas faim ? **si** !", 'você não está com fome? estou, sim!'],
          ]),
        ],
      },
    }),
    s('quand', 'adverb', {
      definition: 'mot pour demander le moment',
      definitionPt: 'palavra para perguntar o momento',
      translationPt: 'quando', english: 'when', topics: ['time', 'communication'],
      examples: [
        x('____ est-ce que tu pars ?', 'Quand', 'Quando você vai embora?', 'p', { wrong: ['Qui', 'Où', 'Très'] }),
        x('Elle arrive ____, ta cousine ?', 'quand', 'Quando chega a sua prima?', 'p', { wrong: ['qui', 'très', 'avec'] }),
        x("____ j'étais petit, je vivais ici.", 'Quand', 'Quando eu era pequeno, morava aqui.', 'im', { wrong: ['Où', 'Qui', 'Avec'] }),
      ],
      explanation: {
        lead: '**Quand** é "quando", na pergunta e no meio da frase. O "d" é mudo: diga "cã".',
        blocks: [
          block('Diante de vogal, soa "t"', 'O "d" acorda, mas com som de "t".', [
            ['**quand** tu veux', 'quando você quiser'],
            ['**quand** il pleut', 'quando chove'],
          ]),
          block('Desde quando e até quando', 'Junte com outra palavrinha.', [
            ['depuis **quand** ?', 'desde quando?'],
          ]),
        ],
      },
    }),
    s('comment', 'adverb', {
      definition: 'mot pour demander la façon de faire',
      definitionPt: 'palavra para perguntar o jeito de fazer',
      translationPt: 'como', english: 'how', topics: ['communication'],
      examples: [
        x('____ tu vas au travail ?', 'Comment', 'Como você vai para o trabalho?', 'p', { wrong: ['Qui', 'Que', 'Très'] }),
        x('On ouvre ça ____ ?', 'comment', 'Como se abre isso?', 'p', { wrong: ['très', 'qui', 'avec'] }),
        x("____ s'appelle ta fille ?", 'Comment', 'Como se chama a sua filha?', 'p', { wrong: ['Où', 'Quand', 'Qui'] }),
      ],
      explanation: {
        lead: '**Comment** é "como" nas perguntas. O "t" do fim é mudo.',
        blocks: [
          block('Perguntar "tudo bem?" com respeito', 'Aqui o "t" acorda e gruda em "allez".', [
            ['**comment** ça va ?', 'como vai? (informal)'],
            ['**comment** allez-vous ?', 'como vai o senhor?', 'kɔmɑ̃t‿alevu'],
          ]),
          block('Comment pergunta, comme compara', '"Como" de comparação é outra palavra: **comme**.', [
            ['**comment** tu fais ?', 'como você faz?'],
            ['**comme** moi', 'como eu'],
          ]),
        ],
      },
    }),
    s('pourquoi', 'adverb', {
      definition: 'mot pour demander la raison',
      definitionPt: 'palavra para perguntar o motivo',
      translationPt: 'por que', english: 'why', topics: ['communication'],
      antonym: ['parce que', 'porque'],
      examples: [
        x('____ tu pleures ?', 'Pourquoi', 'Por que você está chorando?', 'p', { wrong: ['Qui', 'Où', 'Combien'] }),
        x('Je ne sais pas ____ il est fâché.', 'pourquoi', 'Eu não sei por que ele está bravo.', 'p', { wrong: ['qui', 'combien', 'où'] }),
        x("____ pas ? C'est une bonne idée !", 'Pourquoi', 'Por que não? É uma boa ideia!', 'p', { wrong: ['Quand', 'Où', 'Comment'] }),
      ],
      explanation: {
        lead: '**Pourquoi** é "por que", sempre junto e com uma escrita só.',
        blocks: [
          block('A palavra por dentro', 'É pour (para) + quoi (o quê): "para quê".', [
            ['**pourquoi** ?', 'por quê?'],
            ['**pourquoi** pas ?', 'por que não?'],
          ]),
          block('A resposta', 'Começa com parce que.', [
            ["**parce que** j'ai faim", 'porque estou com fome'],
          ]),
        ],
      },
    }),
    s('combien', 'adverb', {
      definition: 'mot pour demander le nombre ou le prix',
      definitionPt: 'palavra para perguntar o número ou o preço',
      translationPt: 'quanto, quantos', english: 'how much, how many', topics: ['money', 'communication'],
      examples: [
        x('____ coûte ce maillot ?', 'Combien', 'Quanto custa este maiô?', 'p', { wrong: ['Qui', 'Où', 'Quand'] }),
        x('Tu as ____ de cousins ?', 'combien', 'Quantos primos você tem?', 'p', { wrong: ['très', 'où', 'qui'] }),
        x('Ça fait ____ en tout ?', 'combien', 'Quanto dá no total?', 'p', { wrong: ['quand', 'où', 'qui'] }),
      ],
      explanation: {
        lead: '**Combien** é "quanto" e "quantos". Não muda nunca, nem no feminino.',
        blocks: [
          block('Perguntar o preço', 'A frase curta resolve em qualquer lugar.', [
            ["c'est **combien** ?", 'quanto é?'],
          ]),
          block('Quantos: com "de"', 'Antes da coisa que se conta, ponha **"de"**.', [
            ['**combien de** jours ?', 'quantos dias?'],
            ["**combien d'**heures ?", 'quantas horas?'],
          ]),
        ],
      },
    }),
    s('mon', 'adjective', {
      definition: 'à moi, qui est à la personne qui parle',
      definitionPt: 'que é da pessoa que fala',
      translationPt: 'meu, minha', english: 'my', topics: ['family', 'people'],
      examples: [
        x("J'ai perdu ____ chapeau de paille.", 'mon', 'Eu perdi o meu chapéu de palha.', 'pc', { wrong: ['ma', 'mes', 'ta'] }),
        x('____ mère nage tous les jours.', 'Ma', 'Minha mãe nada todos os dias.', 'p', { wrong: ['Mon', 'Mes', 'Ton'] }),
        x('____ valises sont dans le hall.', 'Mes', 'Minhas malas estão no saguão.', 'p', { wrong: ['Mon', 'Ma', 'Ta'] }),
      ],
      explanation: {
        lead: '**Mon** é "meu", **ma** é "minha" e **mes** é o plural dos dois. Nunca há artigo antes.',
        blocks: [
          block('Combina com a coisa', 'Como em português, importa o gênero do que se tem.', [
            ['**mon** père', 'meu pai'],
            ['**ma** mère', 'minha mãe'],
            ['**mes** parents', 'meus pais'],
          ]),
          block('Mon diante de vogal', 'Até com palavra feminina, para o som correr melhor.', [
            ['**mon** école', 'minha escola'],
          ]),
        ],
      },
    }),
    s('ton', 'adjective', {
      definition: 'à toi, qui est à la personne qui écoute',
      definitionPt: 'que é da pessoa que escuta',
      translationPt: 'seu, sua (de você)', english: 'your (informal)', topics: ['family', 'people'],
      examples: [
        x('____ portable sonne !', 'Ton', 'Seu celular está tocando!', 'p', { wrong: ['Ta', 'Tes', 'Ma'] }),
        x('Comment va ____ famille ?', 'ta', 'Como vai a sua família?', 'p', { wrong: ['ton', 'tes', 'mon'] }),
        x('Mets ____ lunettes de soleil.', 'tes', 'Ponha os seus óculos de sol.', 'i', { wrong: ['ton', 'ta', 'ma'] }),
      ],
      explanation: {
        lead: '**Ton**, **ta** e **tes** são "seu, sua, seus" de quem você trata por tu.',
        blocks: [
          block('Informal e com respeito', 'Com quem você trata por vous, é **votre**.', [
            ['**ton** nom', 'seu nome (informal)'],
            ['**votre** nom', 'seu nome (com respeito)'],
          ]),
          block('Som igual ao de "mon"', 'Mude só a primeira letra: mon e ton, ma e ta, mes e tes.', [
            ['**ta** maison', 'sua casa'],
            ['**tes** amis', 'seus amigos'],
          ]),
        ],
      },
    }),
    s('son', 'adjective', {
      definition: 'à lui ou à elle',
      definitionPt: 'dele ou dela',
      translationPt: 'seu, sua (dele, dela)', english: 'his, her', topics: ['family', 'people'],
      examples: [
        x('Lucie cherche ____ chat.', 'son', 'A Lucie procura o gato dela.', 'p', { wrong: ['sa', 'ses', 'ma'] }),
        x('Il lave ____ voiture le dimanche.', 'sa', 'Ele lava o carro dele aos domingos.', 'p', { wrong: ['son', 'ses', 'mon'] }),
        x('Elle invite ____ voisins au barbecue.', 'ses', 'Ela convida os vizinhos dela para o churrasco.', 'p', { wrong: ['son', 'sa', 'ma'] }),
      ],
      explanation: {
        lead: '**Son**, **sa** e **ses** são "dele" ou "dela". A palavra não diz se o dono é homem ou mulher.',
        blocks: [
          block('Combina com a coisa, não com o dono', '"Son chat" pode ser o gato dele ou o gato dela. A frase mostra.', [
            ['**son** chat', 'o gato dele; o gato dela'],
            ['**sa** voiture', 'o carro dele; o carro dela'],
          ]),
          block('Cuidado com o nosso "seu"', 'Para "seu" de "você", use ton ou votre.', [
            ['**ses** parents', 'os pais dele; os pais dela'],
          ]),
        ],
      },
    }),
    s('ce', 'adjective', {
      definition: 'montre une personne ou une chose proche',
      definitionPt: 'mostra uma pessoa ou uma coisa próxima',
      translationPt: 'este, esse', english: 'this, that', topics: ['places', 'communication'],
      examples: [
        x('____ marché ouvre à sept heures.', 'Ce', 'Esta feira abre às sete horas.', 'p', { wrong: ['Cette', 'Ces', 'Une'] }),
        x('____ plage est immense.', 'Cette', 'Esta praia é imensa.', 'p', { wrong: ['Ce', 'Ces', 'Un'] }),
        x('____ bateaux viennent du Portugal.', 'Ces', 'Estes barcos vêm de Portugal.', 'p', { wrong: ['Ce', 'Cette', 'Un'] }),
      ],
      explanation: {
        lead: '**Ce** é "este" e "esse". O francês não separa os dois.',
        blocks: [
          block('As quatro formas', '**Cet** existe só para masculino antes de vogal, e soa igual a **cette**.', [
            ['**ce** soir', 'hoje à noite'],
            ['**cet** homme', 'este homem'],
            ['**cette** femme', 'esta mulher'],
            ['**ces** enfants', 'estas crianças'],
          ]),
          block('Na frente de tempo', 'Ce matin, ce soir e cette nuit falam de hoje.', [
            ['**ce** matin', 'hoje de manhã'],
          ]),
        ],
      },
    }),
    s('tout', 'adjective', {
      definition: 'complet, sans rien laisser',
      definitionPt: 'completo, sem deixar nada',
      translationPt: 'todo, tudo', english: 'all, every', topics: ['descriptions'],
      examples: [
        x('Il a plu ____ la nuit.', 'toute', 'Choveu a noite toda.', 'pc', { wrong: ['tout', 'tous', 'toutes'] }),
        x('____ mes cousins habitent au Québec.', 'Tous', 'Todos os meus primos moram no Quebec.', 'p', { wrong: ['Tout', 'Toute', 'Toutes'] }),
        x('Merci, ____ est parfait.', 'tout', 'Obrigado, está tudo perfeito.', 'p', { wrong: ['toute', 'tous', 'toutes'] }),
      ],
      explanation: {
        lead: '**Tout** é "tudo" e "todo". Tem quatro formas: tout, toute, tous e toutes.',
        blocks: [
          block('Todo dia ou o dia todo?', 'No plural é "todos os"; no singular é "inteiro".', [
            ['**tous** les jours', 'todos os dias'],
            ['**toute** la journée', 'o dia todo'],
          ]),
          block('Frases prontas', 'Todo mundo usa estas todos os dias.', [
            ['**tout** le monde', 'todo mundo'],
            ["c'est **tout**", 'é só isso'],
          ]),
        ],
      },
    }),
    s('eau', 'noun', {
      definition: 'liquide clair qui tombe du ciel et remplit les mers',
      definitionPt: 'líquido claro que cai do céu e enche os mares',
      translationPt: 'água', english: 'water', gender: 'f', topics: ['food', 'nature'],
      examples: [
        x("L'____ est froide ce matin.", 'eau', 'A água está fria hoje de manhã.'),
        x("Une bouteille d'____, s'il vous plaît.", 'eau', 'Uma garrafa de água, por favor.'),
        x("Les plantes ont besoin d'____.", 'eau', 'As plantas precisam de água.'),
      ],
      explanation: {
        lead: 'Três letras e um som só: **"eau"** soa "ô". Este grupo aparece em muitas palavras.',
        blocks: [
          block('O mesmo som em outras palavras', 'Sempre que vir **"eau"** ou **"au"**, diga "ô".', [
            ["l'**eau**", 'a água'],
            ['un bat**eau**', 'um barco'],
          ]),
          block('No restaurante, de graça', 'Peça a jarra de água da torneira. É comum e não custa nada.', [
            ["une carafe d'**eau**", 'uma jarra de água'],
            ["de l'**eau** gazeuse", 'água com gás'],
          ]),
        ],
      },
    }),
    s('mer', 'noun', {
      definition: 'grande étendue salée, bleue ou verte',
      definitionPt: 'grande extensão salgada, azul ou verde',
      translationPt: 'mar', english: 'sea', gender: 'f', topics: ['nature', 'places'],
      synonyms: { océan: 'oceano' },
      examples: [
        x("La ____ est calme aujourd'hui.", 'mer', 'O mar está calmo hoje.'),
        x('Nous habitons près de la ____.', 'mer', 'Nós moramos perto do mar.'),
        x('Les ____ chaudes ont plus de poissons.', 'mers', 'Os mares quentes têm mais peixes.'),
      ],
      explanation: {
        lead: 'Em francês, o mar é **feminino**: la mer.',
        blocks: [
          block('Três palavras com o mesmo som', 'Mer, mère e maire soam iguais. O artigo e a frase ajudam.', [
            ['la **mer**', 'o mar'],
            ['la **mère**', 'a mãe'],
          ]),
          block('Frutos do mar', 'É o prato que você vai ver nos cardápios do litoral.', [
            ['les fruits de **mer**', 'os frutos do mar'],
          ]),
        ],
      },
    }),
    s('plage', 'noun', {
      definition: "bord de l'océan couvert de sable",
      definitionPt: 'beira do oceano coberta de areia',
      translationPt: 'praia', english: 'beach', gender: 'f', topics: ['nature', 'places'],
      examples: [
        x('On va à la ____ à pied.', 'plage', 'A gente vai à praia a pé.'),
        x('Les ____ du nord sont sauvages.', 'plages', 'As praias do norte são selvagens.'),
        x('Il y a un concert sur la ____.', 'plage', 'Tem um show na praia.'),
      ],
      explanation: {
        lead: '**Plage** é "praia". O **"g"** antes de **"e"** soa como o nosso "j".',
        blocks: [
          block('Na praia e à praia', 'Para ir, é **à la**. Para dizer o que acontece em cima da areia, é **sur la**.', [
            ['je vais **à la** plage', 'eu vou à praia'],
            ['il dort **sur la** plage', 'ele dorme na praia'],
          ]),
        ],
      },
    }),
    s('soleil', 'noun', {
      definition: 'étoile qui donne la lumière du jour',
      definitionPt: 'estrela que dá a luz do dia',
      translationPt: 'sol', english: 'sun', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ se couche derrière la colline.', 'soleil', 'O sol se põe atrás do morro.'),
        x('Ne reste pas au ____ !', 'soleil', 'Não fique no sol!', 'i'),
        x('Il y a du ____ cet après-midi.', 'soleil', 'Tem sol hoje à tarde.'),
      ],
      explanation: {
        lead: '**Soleil** é "sol". O final **"-eil"** soa como "éi".',
        blocks: [
          block('Está fazendo sol', 'Use "il y a du", como "tem sol".', [
            ['il y a du **soleil**', 'está fazendo sol'],
          ]),
          block('O mesmo final em outras palavras', 'O "l" não se ouve: só o "i" curtinho.', [
            ['le sol**eil**', 'o sol'],
            ['le somm**eil**', 'o sono'],
          ]),
        ],
      },
    }),
    s('nuit', 'noun', {
      definition: 'moment où il fait noir et où on dort',
      definitionPt: 'momento em que está escuro e em que se dorme',
      translationPt: 'noite', english: 'night', gender: 'f', topics: ['time'],
      antonym: ['jour', 'dia'],
      examples: [
        x('La ____, on entend les vagues.', 'nuit', 'À noite, a gente ouve as ondas.'),
        x("Une chambre pour deux ____, s'il vous plaît.", 'nuits', 'Um quarto para duas noites, por favor.'),
        x("Il travaille de ____ à l'hôpital.", 'nuit', 'Ele trabalha à noite no hospital.'),
      ],
      explanation: {
        lead: 'Para o francês, **nuit** é a hora de dormir. A noite de jantar e sair é **soir**.',
        blocks: [
          block('Bonne nuit só na hora de dormir', 'Para chegar a um lugar à noite, diga bonsoir.', [
            ['**bonne nuit** !', 'boa noite! (vou dormir)'],
            ['**bonsoir** !', 'boa noite! (cheguei)'],
          ]),
          block('Hoje à noite', 'Se for para sair, é ce soir. Cette nuit é de madrugada.', [
            ['ce **soir**', 'hoje à noite'],
            ['cette **nuit**', 'esta madrugada'],
          ]),
        ],
      },
    }),
    s('matin', 'noun', {
      definition: 'première partie de la journée',
      definitionPt: 'primeira parte do dia',
      translationPt: 'manhã', english: 'morning', gender: 'm', topics: ['time'],
      antonym: ['soir', 'noite'],
      examples: [
        x('Le ____, je bois du thé.', 'matin', 'De manhã, eu bebo chá.'),
        x('Le bateau part demain ____.', 'matin', 'O barco sai amanhã de manhã.'),
        x('Tous les ____, elle court sur la plage.', 'matins', 'Todas as manhãs, ela corre na praia.'),
      ],
      explanation: {
        lead: '**Matin** é "manhã" e é masculino. O final **"-in"** soa pelo nariz, entre "ã" e "é".',
        blocks: [
          block('De manhã: só com "le"', 'Não precisa de "de". O artigo já diz que é um costume.', [
            ['**le** matin', 'de manhã'],
            ['**ce** matin', 'hoje de manhã'],
          ]),
          block('As partes do dia', 'Aprenda as três juntas.', [
            ['le **matin**', 'a manhã'],
            ["l'**après-midi**", 'a tarde'],
            ['le **soir**', 'a noite'],
          ]),
        ],
      },
    }),
    s('soir', 'noun', {
      definition: 'fin de la journée, avant de dormir',
      definitionPt: 'fim do dia, antes de dormir',
      translationPt: 'noite', english: 'evening', gender: 'm', topics: ['time'],
      antonym: ['matin', 'manhã'],
      examples: [
        x('Le ____, nous mangeons sur la terrasse.', 'soir', 'À noite, nós comemos no terraço.'),
        x('On se voit samedi ____ ?', 'soir', 'A gente se vê sábado à noite?'),
        x('Tous les ____, il appelle sa mère.', 'soirs', 'Todas as noites, ele liga para a mãe.'),
      ],
      explanation: {
        lead: '**Soir** é o começo da noite, até a hora de dormir. Está dentro de bonsoir.',
        blocks: [
          block('Bonsoir ao chegar, bonne soirée ao sair', 'São duas saudações diferentes.', [
            ['**bonsoir** !', 'boa noite! (ao chegar)'],
            ['bonne **soirée** !', 'boa noite! (ao se despedir)'],
          ]),
          block('Dia + soir', 'Basta juntar as palavras, sem "à" nem "de".', [
            ['demain **soir**', 'amanhã à noite'],
          ]),
        ],
      },
    }),
    s('vie', 'noun', {
      definition: 'temps entre la naissance et la mort',
      definitionPt: 'tempo entre o nascimento e a morte',
      translationPt: 'vida', english: 'life', gender: 'f', topics: ['people'],
      antonym: ['mort', 'morte'],
      examples: [
        x("La ____ est belle au bord de l'océan.", 'vie', 'A vida é bela à beira do oceano.'),
        x('Elle a passé toute sa ____ ici.', 'vie', 'Ela passou a vida toda aqui.', 'pc'),
        x('Les chats ont sept ____, dit-on.', 'vies', 'Os gatos têm sete vidas, dizem.'),
      ],
      explanation: {
        lead: '**Vie** é "vida". O "e" do fim é mudo: diga só "vi".',
        blocks: [
          block('É a vida', 'Esta frase francesa ficou famosa no mundo todo.', [
            ["c'est la **vie**", 'é a vida'],
          ]),
          block('Custo de vida', 'Com "cher" (caro), fala do preço das coisas.', [
            ['la **vie** est chère', 'a vida está cara'],
          ]),
        ],
      },
    }),
    s('monsieur', 'noun', {
      definition: 'mot poli pour parler à un homme',
      definitionPt: 'palavra educada para falar com um homem',
      translationPt: 'senhor', english: 'sir, Mr.', gender: 'm', topics: ['greetings', 'people'],
      antonym: ['madame', 'senhora'],
      examples: [
        x('Bonjour ____, je cherche la gare.', 'monsieur', 'Bom dia, senhor, estou procurando a estação.'),
        x("Un ____ attend à l'accueil.", 'monsieur', 'Um senhor está esperando na recepção.'),
        x('Ces ____ veulent deux cafés.', 'messieurs', 'Estes senhores querem dois cafés.'),
      ],
      explanation: {
        lead: '**Monsieur** é "senhor". A escrita engana muito: diga "me-siô".',
        blocks: [
          block('Sempre depois de bonjour', 'Para os franceses, bonjour sozinho parece incompleto com um desconhecido.', [
            ['bonjour **monsieur**', 'bom dia, senhor'],
          ]),
          block('Um plural diferente', 'O começo "mon" (meu) também muda e vira "mes".', [
            ['**monsieur**', 'senhor'],
            ['**messieurs**', 'senhores'],
          ]),
        ],
      },
    }),
    s('madame', 'noun', {
      definition: 'mot poli pour parler à une femme',
      definitionPt: 'palavra educada para falar com uma mulher',
      translationPt: 'senhora', english: "ma'am, Mrs.", gender: 'f', topics: ['greetings', 'people'],
      antonym: ['monsieur', 'senhor'],
      examples: [
        x("Pardon ____, c'est votre sac ?", 'madame', 'Com licença, senhora, esta bolsa é sua?'),
        x('____ Dupont est professeure.', 'Madame', 'A senhora Dupont é professora.'),
        x('Bonsoir ____, une table pour quatre ?', 'mesdames', 'Boa noite, senhoras, uma mesa para quatro?'),
      ],
      explanation: {
        lead: '**Madame** é "senhora". Use com qualquer mulher adulta que você não conhece.',
        blocks: [
          block('Com o sobrenome, sem artigo', 'Dizemos "a senhora Dupont". O francês tira o "a".', [
            ['**madame** Dupont', 'a senhora Dupont'],
          ]),
          block('Plural: mesdames', 'O "ma" (minha) vira "mes" (minhas).', [
            ['**mesdames** et messieurs', 'senhoras e senhores'],
          ]),
        ],
      },
    }),
    s('merci', 'interjection', {
      definition: 'mot poli quand on reçoit quelque chose',
      definitionPt: 'palavra educada quando se recebe algo',
      translationPt: 'obrigado, obrigada', english: 'thank you', topics: ['greetings'],
      examples: [
        x('____ pour les fleurs !', 'Merci', 'Obrigado pelas flores!', 'p', { wrong: ['Pardon', 'Bonjour', 'Salut'] }),
        x("Non ____, je n'ai pas soif.", 'merci', 'Não, obrigado, não estou com sede.', 'p', { wrong: ['bonjour', 'pardon', 'salut'] }),
        x('____ beaucoup, vous êtes gentil.', 'Merci', 'Muito obrigado, o senhor é gentil.', 'p', { wrong: ['Bonjour', 'Pardon', 'Salut'] }),
      ],
      explanation: {
        lead: '**Merci** é "obrigado" e não muda: homem e mulher dizem igual.',
        blocks: [
          block('Merci pour', 'Diga pelo que você agradece com **"pour"**.', [
            ['**merci** pour tout', 'obrigado por tudo'],
            ['**merci** beaucoup', 'muito obrigado'],
          ]),
          block('A resposta: de nada', 'A primeira é informal; a segunda é mais educada.', [
            ['de **rien**', 'de nada'],
            ['je vous en **prie**', 'não há de quê'],
          ]),
        ],
      },
    }),
    s('bonjour', 'interjection', {
      definition: 'mot pour saluer pendant la journée',
      definitionPt: 'palavra para cumprimentar durante o dia',
      translationPt: 'bom dia, boa tarde, olá', english: 'hello, good morning', topics: ['greetings'],
      synonyms: { salut: 'oi' }, antonym: ['au revoir', 'tchau'],
      examples: [
        x("____, une baguette, s'il vous plaît.", 'Bonjour', 'Bom dia, uma baguete, por favor.', 'p', { wrong: ['Merci', 'Au revoir', 'Pardon'] }),
        x('____ à tous et bienvenue !', 'Bonjour', 'Bom dia a todos e bem-vindos!', 'p', { wrong: ['Merci', 'Pardon', 'De rien'] }),
        x('Dis ____ à la dame, Hugo.', 'bonjour', 'Diga bom dia para a moça, Hugo.', 'i', { wrong: ['merci', 'pardon', 'salut'] }),
      ],
      explanation: {
        lead: '**Bonjour** vale de manhã e à tarde. É a palavra mais importante da viagem.',
        blocks: [
          block('Antes de qualquer pedido', 'Na França, pedir algo sem dizer bonjour é falta de educação, até na padaria.', [
            ["**bonjour**, un café, s'il vous plaît", 'bom dia, um café, por favor'],
          ]),
          block('Bonjour, bonsoir e salut', 'Mude conforme a hora e a intimidade.', [
            ['**bonsoir**', 'boa noite (ao chegar)'],
            ['**salut**', 'oi; tchau (entre amigos)'],
          ]),
        ],
      },
    }),
    s('beau', 'adjective', {
      definition: 'très agréable à regarder',
      definitionPt: 'muito agradável de olhar',
      translationPt: 'bonito, belo', english: 'beautiful, handsome', topics: ['descriptions'],
      synonyms: { joli: 'bonito' }, antonym: ['laid', 'feio'],
      examples: [
        x('Quel ____ coucher de soleil !', 'beau', 'Que pôr do sol bonito!'),
        x('Cette île est vraiment ____.', 'belle', 'Esta ilha é bonita mesmo.'),
        x('Il a de ____ yeux verts.', 'beaux', 'Ele tem belos olhos verdes.'),
      ],
      explanation: {
        lead: '**Beau** é "bonito" e muda bastante: beau, bel, belle, beaux, belles.',
        blocks: [
          block('Masculino e feminino', '**Beau** soa "bô". **Belle** soa "bél".', [
            ['un **beau** jour', 'um belo dia'],
            ['une **belle** ville', 'uma cidade bonita'],
            ['un **bel** homme', 'um homem bonito'],
          ]),
          block('O tempo está bonito', 'Com "il fait", a palavra fala do clima.', [
            ['il fait **beau**', 'o tempo está bonito'],
          ]),
        ],
      },
    }),
  ],
}
