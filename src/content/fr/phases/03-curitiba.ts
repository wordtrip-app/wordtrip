import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 3: Curitiba. The family, people, work and the clock, with the words that say how often and
// how much (jamais, encore, trop, beaucoup).

const s = frenchSense('A1')

export const phase03: Phase = {
  id: 'fr:a1:03',
  number: 3,
  cefr: 'A1',
  city: 'Curitiba',
  region: 'PR',
  arrival: 'Em Curitiba faz frio de manhã, calor ao meio-dia e chuva à tarde. Vista um casaco: hoje você fala da família, do trabalho e das horas, com um café quente na mão.',
  senses: [
    s('comprendre', 'verb', {
      definition: "voir clairement le sens d'une chose",
      definitionPt: 'ver claramente o sentido de uma coisa',
      translationPt: 'entender, compreender', english: 'to understand', topics: ['communication'],
      examples: [
        x('Je ne ____ pas cette phrase.', 'comprends', 'Eu não entendo esta frase.'),
        x('Vous ____ le portugais ?', 'comprenez', 'O senhor entende português?'),
        x('Mes élèves ont tout ____.', 'compris', 'Meus alunos entenderam tudo.', 'pc'),
      ],
      explanation: {
        lead: '**Comprendre** é "entender". É o verbo prendre com "com-" na frente, e muda igual a ele.',
        blocks: [
          block('Pedir ajuda', 'São as frases para quando o francês corre rápido demais.', [
            ['je ne **comprends** pas', 'eu não entendo'],
            ['vous **comprenez** ?', 'o senhor entende?'],
          ]),
          block('Entendi!', 'O passado curto confirma que ficou claro.', [
            ["j'ai **compris** !", 'entendi!'],
          ]),
        ],
      },
    }),
    s('demander', 'verb', {
      definition: "poser une question ou dire ce qu'on veut",
      definitionPt: 'fazer uma pergunta ou dizer o que se quer',
      translationPt: 'perguntar; pedir', english: 'to ask', topics: ['communication'],
      antonym: ['répondre', 'responder'],
      examples: [
        x('____ le chemin à cet homme.', 'Demande', 'Pergunte o caminho a esse homem.', 'i'),
        x("Elle ____ toujours l'addition trop tôt.", 'demande', 'Ela sempre pede a conta cedo demais.'),
        x("Ils ____ de l'aide aux voisins.", 'demandent', 'Eles pedem ajuda aos vizinhos.'),
      ],
      explanation: {
        lead: 'Falso amigo: **demander** é só "pedir" ou "perguntar". Não tem a força de "demandar".',
        blocks: [
          block('Pedir e perguntar', 'O que você pede vem direto. A pessoa vem com **"à"**.', [
            ["je **demande** l'addition", 'eu peço a conta'],
            ['je **demande** à Paul', 'eu pergunto ao Paul'],
          ]),
          block('Será que…?', 'Com **"se"**, é perguntar a si mesmo.', [
            ['je me **demande** pourquoi', 'eu me pergunto por quê'],
          ]),
        ],
      },
    }),
    s('mettre', 'verb', {
      definition: "placer une chose quelque part ; aussi, s'habiller avec",
      definitionPt: 'colocar uma coisa em algum lugar; também, vestir',
      translationPt: 'pôr, colocar; vestir', english: 'to put; to put on', topics: ['actions', 'clothes'],
      synonyms: { poser: 'pousar, pôr' }, antonym: ['enlever', 'tirar'],
      examples: [
        x('Je ____ mon écharpe, il neige.', 'mets', 'Eu ponho o cachecol, está nevando.'),
        x('Tu ____ trop de sel dans la soupe.', 'mets', 'Você põe sal demais na sopa.'),
        x('Où est-ce que tu as ____ les clés ?', 'mis', 'Onde você pôs as chaves?', 'pc'),
      ],
      explanation: {
        lead: '**Mettre** é "pôr" e também "vestir": roupa, sapato, óculos.',
        blocks: [
          block('Vestir uma peça', 'Em português também dizemos "põe o casaco".', [
            ['je **mets** mon manteau', 'eu ponho o meu casaco'],
          ]),
          block('Um "t" ou dois', 'No singular, as consoantes do fim são mudas: "mé". No plural, o "t" se ouve.', [
            ['il me**t**', 'ele põe'],
            ['ils me**tt**ent', 'eles põem'],
          ]),
        ],
      },
    }),
    s('sortir', 'verb', {
      definition: 'aller dehors ; aussi, faire la fête',
      definitionPt: 'ir para fora; também, ir se divertir',
      translationPt: 'sair', english: 'to go out', topics: ['actions'],
      antonym: ['entrer', 'entrar'],
      examples: [
        x('On ____ ce soir ?', 'sort', 'Vamos sair hoje à noite?'),
        x("Les enfants ____ de l'école à midi.", 'sortent', 'As crianças saem da escola ao meio-dia.'),
        x('Elle est ____ sans son parapluie.', 'sortie', 'Ela saiu sem o guarda-chuva.', 'pc'),
      ],
      explanation: {
        lead: '**Sortir** é "sair", para a rua ou para a festa. Lembra "sortear", mas não tem nada a ver.',
        blocks: [
          block('O "t" some no singular', 'Fica só no plural, e aí ele se ouve.', [
            ['je sor**s**', 'eu saio'],
            ['ils sor**tent**', 'eles saem'],
          ]),
          block('Saída', 'A placa que você vai ver em todo lugar vem deste verbo.', [
            ['la **sortie**', 'a saída'],
          ]),
        ],
      },
    }),
    s('chercher', 'verb', {
      definition: 'essayer de trouver',
      definitionPt: 'tentar encontrar',
      translationPt: 'procurar', english: 'to look for', topics: ['actions'],
      antonym: ['trouver', 'encontrar'],
      examples: [
        x('Je ____ une pharmacie ouverte.', 'cherche', 'Estou procurando uma farmácia aberta.'),
        x("Qu'est-ce que vous ____ ?", 'cherchez', 'O que a senhora está procurando?'),
        x('Il ____ du travail à Lille.', 'cherche', 'Ele procura trabalho em Lille.'),
      ],
      explanation: {
        lead: '**Chercher** é "procurar". Os dois **"ch"** soam como em "chá".',
        blocks: [
          block('Sem "por"', 'O que se procura vem direto depois do verbo.', [
            ['je **cherche** la gare', 'estou procurando a estação'],
          ]),
          block('Buscar alguém', 'Junto com aller, vira "ir buscar".', [
            ['je vais **chercher** Marie', 'eu vou buscar a Marie'],
          ]),
        ],
      },
    }),
    s('aider', 'verb', {
      definition: "faire quelque chose pour quelqu'un qui a un problème",
      definitionPt: 'fazer algo por alguém que tem um problema',
      translationPt: 'ajudar', english: 'to help', topics: ['actions', 'people'],
      examples: [
        x("Tu peux m'____ avec ce sac ?", 'aider', 'Você pode me ajudar com esta bolsa?', 'inf'),
        x("Ma fille m'____ dans le jardin.", 'aide', 'Minha filha me ajuda no jardim.'),
        x('Ces notes vont vous ____.', 'aider', 'Estas anotações vão ajudar vocês.', 'inf'),
      ],
      explanation: {
        lead: '**Aider** é "ajudar". O **"ai"** soa como "ê" ou "é".',
        blocks: [
          block('Oferecer e pedir ajuda', 'Decore as duas frases.', [
            ['je peux vous **aider** ?', 'posso ajudar o senhor?'],
            ["vous pouvez m'**aider** ?", 'o senhor pode me ajudar?'],
          ]),
          block('Socorro!', 'Num perigo, o grito usa a palavra parente.', [
            ["à l'**aide** !", 'socorro!'],
          ]),
        ],
      },
    }),
    s('travailler', 'verb', {
      definition: "faire son métier pour gagner de l'argent",
      definitionPt: 'exercer a sua profissão para ganhar dinheiro',
      translationPt: 'trabalhar', english: 'to work', topics: ['work'],
      synonyms: { bosser: 'trampar (informal)' },
      examples: [
        x('Mon père ____ dans une banque.', 'travaille', 'Meu pai trabalha num banco.'),
        x('Nous ne ____ pas le lundi.', 'travaillons', 'Nós não trabalhamos às segundas.'),
        x('Vous ____ depuis quand ici ?', 'travaillez', 'Desde quando a senhora trabalha aqui?'),
      ],
      explanation: {
        lead: '**Travailler** é "trabalhar". O **"aill"** soa como "ai": "tra-vai-ê".',
        blocks: [
          block('Profissão e lugar', '"Comme" traz a profissão; "dans", o tipo de lugar.', [
            ['je **travaille** comme guide', 'eu trabalho como guia'],
            ['je **travaille** dans un hôtel', 'eu trabalho num hotel'],
          ]),
          block('Estudar em casa também é travailler', 'Um estudante que revisa a matéria diz isso.', [
            ['elle **travaille** son français', 'ela estuda o francês dela'],
          ]),
        ],
      },
    }),
    s('écouter', 'verb', {
      definition: 'utiliser ses oreilles avec attention',
      definitionPt: 'usar os ouvidos com atenção',
      translationPt: 'escutar, ouvir', english: 'to listen to', topics: ['actions', 'music'],
      examples: [
        x("J'____ la radio dans la cuisine.", 'écoute', 'Eu escuto rádio na cozinha.'),
        x('____ bien, je répète une fois.', 'Écoutez', 'Escutem bem, eu vou repetir uma vez.', 'i'),
        x("Tu n'____ jamais tes parents !", 'écoutes', 'Você nunca escuta os seus pais!'),
      ],
      explanation: {
        lead: '**Écouter** é "escutar", de propósito. "Ouvir" sem querer é entendre.',
        blocks: [
          block('Sem "a"', 'O que se escuta vem direto depois do verbo.', [
            ["j'**écoute** de la musique", 'eu escuto música'],
          ]),
          block('O "es" que virou "é"', 'Muitas palavras com "es" em português começam com **"é"** em francês.', [
            ['**é**couter', 'escutar'],
            ["l'**é**cole", 'a escola'],
          ]),
        ],
      },
    }),
    s('entendre', 'verb', {
      definition: 'recevoir un son par les oreilles',
      definitionPt: 'receber um som pelos ouvidos',
      translationPt: 'ouvir', english: 'to hear', topics: ['actions'],
      examples: [
        x("J'____ la pluie sur le toit.", 'entends', 'Eu ouço a chuva no telhado.'),
        x('Allô ? Je ne vous ____ pas bien !', 'entends', 'Alô? Não estou ouvindo bem o senhor!'),
        x('On a ____ un bruit bizarre.', 'entendu', 'A gente ouviu um barulho estranho.', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: **entendre** é "ouvir". Para "entender", use comprendre.',
        blocks: [
          block('Ouvir ou entender?', 'No telefone, a diferença é grande.', [
            ["je n'**entends** pas", 'eu não ouço'],
            ['je ne **comprends** pas', 'eu não entendo'],
          ]),
          block('Combinado!', '"Bien entendu" quer dizer "é claro".', [
            ['bien **entendu** !', 'é claro!', 'bjɛ̃n‿ɑ̃tɑ̃dy'],
          ]),
        ],
      },
    }),
    s('arriver', 'verb', {
      definition: "être enfin à l'endroit où on va ; aussi, se passer",
      definitionPt: 'estar enfim no lugar aonde se vai; também, acontecer',
      translationPt: 'chegar; acontecer', english: 'to arrive; to happen', topics: ['actions', 'transport'],
      antonym: ['partir', 'ir embora'],
      examples: [
        x('Le train ____ quai numéro deux.', 'arrive', 'O trem chega na plataforma dois.'),
        x('Nous ____ dans cinq minutes !', 'arrivons', 'Nós chegamos em cinco minutos!'),
        x('Mes tantes sont ____ hier.', 'arrivées', 'Minhas tias chegaram ontem.', 'pc'),
      ],
      explanation: {
        lead: '**Arriver** é "chegar" e também "acontecer". No passado, usa être.',
        blocks: [
          block('Já vou!', 'O francês diz "eu chego" quando está a caminho.', [
            ["j'**arrive** !", 'já vou!'],
          ]),
          block('Acontecer', 'Com "ça", fala de algo que ocorre.', [
            ['ça **arrive**', 'acontece'],
          ]),
        ],
      },
    }),
    s('commencer', 'verb', {
      definition: "faire la première partie d'une chose",
      definitionPt: 'fazer a primeira parte de uma coisa',
      translationPt: 'começar', english: 'to start, to begin', topics: ['actions', 'time'],
      antonym: ['finir', 'terminar'],
      examples: [
        x('Le cours ____ à huit heures.', 'commence', 'A aula começa às oito horas.'),
        x('Nous ____ par la soupe.', 'commençons', 'Nós começamos pela sopa.'),
        x('Il a ____ à neiger ce matin.', 'commencé', 'Começou a nevar hoje de manhã.', 'pc'),
      ],
      explanation: {
        lead: '**Commencer** é "começar". Com nous, o "c" ganha um gancho para continuar soando "s".',
        blocks: [
          block('O gancho do "ç"', 'Antes de "o" e "a", o "c" sozinho teria som de "k".', [
            ['je commen**c**e', 'eu começo'],
            ['nous commen**ç**ons', 'nós começamos'],
          ]),
          block('Começar a fazer', 'Igual ao português: com **"à"**.', [
            ['il **commence à** pleuvoir', 'está começando a chover'],
          ]),
        ],
      },
    }),
    s('ils', 'pronoun', {
      definition: 'mot pour des hommes ou un groupe avec un homme',
      definitionPt: 'palavra para homens ou um grupo com um homem',
      translationPt: 'eles', english: 'they', topics: ['people'],
      antonym: ['elles', 'elas'],
      examples: [
        x('Où sont tes frères ? ____ sont au stade.', 'Ils', 'Onde estão os seus irmãos? Eles estão no estádio.', 'p', { wrong: ['Il', 'Elles', 'Vous'] }),
        x('Luc et Emma, ____ habitent où ?', 'ils', 'Luc e Emma, onde eles moram?', 'p', { wrong: ['elles', 'nous', 'il'] }),
        x('____ ont une grande maison à Metz.', 'Ils', 'Eles têm uma casa grande em Metz.', 'p', { wrong: ['Il', 'Nous', 'Elle'] }),
      ],
      explanation: {
        lead: '**Ils** é "eles". Soa igual a "il", porque o **"s"** é mudo.',
        blocks: [
          block('Como saber se é um ou vários?', 'Muitas vezes, só pelo contexto. Antes de vogal, o "s" ajuda: soa "z".', [
            ['**il** aime', 'ele gosta'],
            ['**ils** aiment', 'eles gostam'],
          ]),
          block('São ou têm?', 'Um som separa os dois verbos: "s" para être, "z" para avoir.', [
            ['ils **sont**', 'eles são'],
            ['ils **ont**', 'eles têm'],
          ]),
        ],
      },
    }),
    s('leur', 'adjective', {
      definition: 'à eux ou à elles',
      definitionPt: 'que é de várias pessoas de quem se fala',
      translationPt: 'deles, delas', english: 'their', topics: ['family', 'people'],
      examples: [
        x('Les voisins vendent ____ voiture.', 'leur', 'Os vizinhos estão vendendo o carro deles.', 'p', { wrong: ['leurs', 'son', 'mes'] }),
        x('Ils aiment beaucoup ____ petits-enfants.', 'leurs', 'Eles amam muito os netos deles.', 'p', { wrong: ['leur', 'son', 'sa'] }),
        x('Elles ont oublié ____ gants ici.', 'leurs', 'Elas esqueceram as luvas delas aqui.', 'pc', { wrong: ['leur', 'sa', 'son'] }),
      ],
      explanation: {
        lead: '**Leur** é "deles" ou "delas". Vem antes da coisa e só muda no plural.',
        blocks: [
          block('Uma coisa ou várias', 'O **"s"** aparece quando eles têm mais de uma. O som é igual.', [
            ['**leur** maison', 'a casa deles'],
            ['**leurs** enfants', 'os filhos deles'],
          ]),
          block('Son ou leur?', '**Son** é de uma pessoa só; **leur** é de várias.', [
            ['**son** chien', 'o cachorro dele'],
            ['**leur** chien', 'o cachorro deles'],
          ]),
        ],
      },
    }),
    s('notre', 'adjective', {
      definition: 'à nous',
      definitionPt: 'que é da gente',
      translationPt: 'nosso, nossa', english: 'our', topics: ['family', 'people'],
      examples: [
        x('____ appartement est au troisième étage.', 'Notre', 'O nosso apartamento fica no terceiro andar.', 'p', { wrong: ['Nos', 'Mes', 'Leurs'] }),
        x('Voici ____ fille, Camille.', 'notre', 'Esta é a nossa filha, Camille.', 'p', { wrong: ['nos', 'mon', 'tes'] }),
        x('____ amis arrivent demain.', 'Nos', 'Nossos amigos chegam amanhã.', 'p', { wrong: ['Notre', 'Mon', 'Ta'] }),
      ],
      explanation: {
        lead: '**Notre** serve para "nosso" e "nossa". O plural é **nos**.',
        blocks: [
          block('Uma coisa ou várias', 'O gênero não importa: só a quantidade.', [
            ['**notre** mère', 'nossa mãe'],
            ['**nos** parents', 'nossos pais'],
          ]),
          block('Sem o "o" na frente', 'Dizemos "o nosso carro". O francês nunca põe artigo.', [
            ['**notre** voiture', 'o nosso carro'],
          ]),
        ],
      },
    }),
    s('votre', 'adjective', {
      definition: 'à vous',
      definitionPt: 'que é do senhor ou de vocês',
      translationPt: 'seu, sua (do senhor, de vocês)', english: 'your (formal)', topics: ['family', 'people'],
      examples: [
        x("____ passeport, s'il vous plaît.", 'Votre', 'Seu passaporte, por favor.', 'p', { wrong: ['Vos', 'Mes', 'Leurs'] }),
        x("J'aime beaucoup ____ idée, madame.", 'votre', 'Gosto muito da sua ideia, senhora.', 'p', { wrong: ['vos', 'tes', 'leurs'] }),
        x('____ enfants sont très polis.', 'Vos', 'Os seus filhos são muito educados.', 'p', { wrong: ['Votre', 'Ton', 'Sa'] }),
      ],
      explanation: {
        lead: '**Votre** é "seu" de quem você trata por vous. O plural é **vos**.',
        blocks: [
          block('Formal e informal', 'A escolha é a mesma de tu e vous.', [
            ['**votre** nom ?', 'o seu nome? (com respeito)'],
            ['**ton** nom ?', 'o seu nome? (informal)'],
          ]),
          block('Várias coisas: vos', 'Vale para masculino e feminino.', [
            ['**vos** clés', 'as suas chaves'],
          ]),
        ],
      },
    }),
    s('rien', 'pronoun', {
      definition: 'pas une seule chose',
      definitionPt: 'nem uma única coisa',
      translationPt: 'nada', english: 'nothing', topics: ['communication'],
      antonym: ['tout', 'tudo'],
      examples: [
        x("Il n'y a ____ dans le frigo.", 'rien', 'Não tem nada na geladeira.', 'p', { wrong: ['personne', 'jamais', 'très'] }),
        x('Je ne vois ____ sans mes lunettes.', 'rien', 'Eu não vejo nada sem os meus óculos.', 'p', { wrong: ['très', 'où', 'personne'] }),
        x("Ce n'est ____, ne pleure pas.", 'rien', 'Não é nada, não chore.', 'i', { wrong: ['jamais', 'personne', 'où'] }),
      ],
      explanation: {
        lead: '**Rien** é "nada". Na frase, vem com **ne**, e o "pas" desaparece.',
        blocks: [
          block('Ne + verbo + rien', 'Rien ocupa o lugar do pas. Nunca use os dois juntos.', [
            ['je **ne** veux **rien**', 'eu não quero nada'],
          ]),
          block('De nada', 'É a resposta mais comum a merci.', [
            ['de **rien** !', 'de nada!'],
          ]),
        ],
      },
    }),
    s('quelque chose', 'pronoun', {
      definition: 'un objet ou une idée, sans dire le nom',
      definitionPt: 'um objeto ou uma ideia, sem dizer o nome',
      translationPt: 'alguma coisa, algo', english: 'something', topics: ['communication'],
      antonym: ['rien', 'nada'],
      examples: [
        x('Tu veux boire ____ ?', 'quelque chose', 'Você quer beber alguma coisa?', 'p', { wrong: ['personne', 'jamais', 'comment'] }),
        x("J'ai ____ dans l'œil.", 'quelque chose', 'Tenho alguma coisa no olho.', 'p', { wrong: ["quelqu'un", 'personne', 'combien'] }),
        x('Il y a ____ de bizarre ici.', 'quelque chose', 'Tem alguma coisa estranha aqui.', 'p', { wrong: ["quelqu'un", 'jamais', 'comment'] }),
      ],
      explanation: {
        lead: '**Quelque chose** é "alguma coisa". Na pergunta e na afirmação, é ela; na negação, use rien.',
        blocks: [
          block('Algo + qualidade: com "de"', 'O adjetivo vem depois de **"de"** e fica no masculino.', [
            ['**quelque chose de** bon', 'alguma coisa gostosa'],
          ]),
          block('Alguma coisa ou nada', 'As duas são contrárias.', [
            ['tu vois **quelque chose** ?', 'você está vendo alguma coisa?'],
            ['je ne vois **rien**', 'não vejo nada'],
          ]),
        ],
      },
    }),
    s("quelqu'un", 'pronoun', {
      definition: 'une personne, sans dire qui',
      definitionPt: 'uma pessoa, sem dizer quem',
      translationPt: 'alguém', english: 'someone', topics: ['people'],
      antonym: ['personne', 'ninguém'],
      examples: [
        x('____ frappe à la porte.', "Quelqu'un", 'Alguém está batendo na porta.', 'p', { wrong: ['Personne', 'Rien', 'Pourquoi'] }),
        x('Tu connais ____ à Curitiba ?', "quelqu'un", 'Você conhece alguém em Curitiba?', 'p', { wrong: ['rien', 'combien', 'quoi'] }),
        x('Je cherche ____ qui parle anglais.', "quelqu'un", 'Procuro alguém que fale inglês.', 'p', { wrong: ['quelque chose', 'où', 'rien'] }),
      ],
      explanation: {
        lead: '**Quelqu\'un** é "alguém". É a junção de "quelque" (algum) e "un" (um).',
        blocks: [
          block('Tem alguém aí?', 'A pergunta para uma loja vazia ou uma porta fechada.', [
            ["il y a **quelqu'un** ?", 'tem alguém aí?'],
          ]),
          block('O contrário: personne', 'Alguém e ninguém, lado a lado.', [
            ["**quelqu'un** vient", 'alguém vem'],
            ['**personne** ne vient', 'ninguém vem'],
          ]),
        ],
      },
    }),
    s('personne', 'pronoun', {
      definition: 'pas un seul être humain',
      definitionPt: 'nem um único ser humano',
      translationPt: 'ninguém', english: 'nobody', topics: ['people'],
      antonym: ["quelqu'un", 'alguém'],
      examples: [
        x("Il n'y a ____ dans la rue.", 'personne', 'Não tem ninguém na rua.', 'p', { wrong: ['rien', 'jamais', 'très'] }),
        x('____ ne répond au téléphone.', 'Personne', 'Ninguém atende o telefone.', 'p', { wrong: ['Rien', 'Jamais', "Quelqu'un"] }),
        x('Je ne connais ____ à cette fête.', 'personne', 'Eu não conheço ninguém nesta festa.', 'p', { wrong: ['rien', 'jamais', 'où'] }),
      ],
      explanation: {
        lead: 'Sozinha e com **ne**, **personne** é "ninguém". Com artigo, "une personne" é "uma pessoa".',
        blocks: [
          block('Um artigo muda tudo', 'Repare no "une".', [
            ['je ne vois **personne**', 'não vejo ninguém'],
            ['je vois **une personne**', 'vejo uma pessoa'],
          ]),
          block('Ninguém no começo da frase', 'O **"ne"** continua lá, antes do verbo.', [
            ['**personne ne** sait', 'ninguém sabe'],
          ]),
        ],
      },
    }),
    s('jamais', 'adverb', {
      definition: 'pas une seule fois',
      definitionPt: 'nem uma única vez',
      translationPt: 'nunca', english: 'never', topics: ['time'],
      antonym: ['toujours', 'sempre'],
      examples: [
        x('Je ne mange ____ de viande.', 'jamais', 'Eu nunca como carne.', 'p', { wrong: ['très', 'où', 'personne'] }),
        x("Elle n'est ____ en retard.", 'jamais', 'Ela nunca está atrasada.', 'p', { wrong: ['rien', 'où', 'personne'] }),
        x('On ne sait ____ !', 'jamais', 'Nunca se sabe!', 'p', { wrong: ['très', 'personne', 'où'] }),
      ],
      explanation: {
        lead: '**Jamais** é "nunca". Entra no lugar do pas, depois do verbo.',
        blocks: [
          block('Ne + verbo + jamais', 'O verbo fica no meio.', [
            ['je **ne** fume **jamais**', 'eu nunca fumo'],
          ]),
          block('De vez em quando a nunca', 'Uma escadinha de frequência.', [
            ['**toujours**', 'sempre'],
            ['**souvent**', 'muitas vezes'],
            ['**jamais**', 'nunca'],
          ]),
        ],
      },
    }),
    s('encore', 'adverb', {
      definition: 'une fois de plus ; aussi, sans avoir fini',
      definitionPt: 'mais uma vez; também, sem ter terminado',
      translationPt: 'ainda; de novo', english: 'still; again', topics: ['time'],
      examples: [
        x('Il pleut ____ ce matin.', 'encore', 'Está chovendo de novo hoje de manhã.', 'p', { wrong: ['très', 'où', 'personne'] }),
        x('Tu as ____ faim ?', 'encore', 'Você ainda está com fome?', 'p', { wrong: ['où', 'personne', 'beaucoup de'] }),
        x("Elle n'est pas ____ là.", 'encore', 'Ela ainda não chegou.', 'p', { wrong: ['très', 'jamais', 'où'] }),
      ],
      explanation: {
        lead: '**Encore** tem dois sentidos: "ainda" e "de novo". A frase mostra qual é.',
        blocks: [
          block('Ainda', 'Algo continua.', [
            ['il dort **encore**', 'ele ainda está dormindo'],
            ['pas **encore**', 'ainda não'],
          ]),
          block('De novo, mais um', 'Algo se repete.', [
            ['**encore** un café', 'mais um café'],
            ['**encore** toi !', 'você de novo!'],
          ]),
        ],
      },
    }),
    s('déjà', 'adverb', {
      definition: 'avant ce moment, plus tôt que prévu',
      definitionPt: 'antes deste momento, mais cedo que o previsto',
      translationPt: 'já', english: 'already', topics: ['time'],
      examples: [
        x('Le musée est ____ fermé.', 'déjà', 'O museu já está fechado.', 'p', { wrong: ['où', 'personne', 'jamais de'] }),
        x('Tu pars ____ ?', 'déjà', 'Você já vai embora?', 'p', { wrong: ['très', 'personne', 'rien'] }),
        x("J'ai ____ vu ce film deux fois.", 'déjà', 'Eu já vi este filme duas vezes.', 'pc', { wrong: ['très', 'où', 'personne'] }),
      ],
      explanation: {
        lead: '**Déjà** é "já". Você conhece de "déjà-vu", que quer dizer "já visto".',
        blocks: [
          block('Depois do verbo', 'Em português, "já" vem antes. Em francês, vem depois ou no meio do passado.', [
            ['il dort **déjà**', 'ele já está dormindo'],
            ["j'ai **déjà** mangé", 'eu já comi'],
          ]),
          block('Já ou ainda não', 'A resposta negativa é pas encore.', [
            ['tu as fini ? pas **encore**', 'você terminou? ainda não'],
          ]),
        ],
      },
    }),
    s('trop', 'adverb', {
      definition: 'plus que nécessaire',
      definitionPt: 'mais que o necessário',
      translationPt: 'demais, muito', english: 'too, too much', topics: ['descriptions'],
      antonym: ['peu', 'pouco'],
      examples: [
        x('Cette valise est ____ lourde.', 'trop', 'Esta mala está pesada demais.', 'p', { wrong: ['où', 'jamais de', 'personne'] }),
        x('Tu travailles ____, repose-toi !', 'trop', 'Você trabalha demais, descanse!', 'i', { wrong: ['très', 'où', 'personne'] }),
        x('Il y a ____ de bruit ici.', 'trop', 'Tem barulho demais aqui.', 'p', { wrong: ['très', 'où', 'personne'] }),
      ],
      explanation: {
        lead: '**Trop** é "demais", mais do que devia. O "p" do fim é mudo: diga "trô".',
        blocks: [
          block('Antes da qualidade', 'Em português, "demais" vem depois. Em francês, vem antes.', [
            ['**trop** cher', 'caro demais'],
          ]),
          block('Com substantivo: trop de', 'O "de" não muda para masculino, feminino ou plural.', [
            ['**trop de** sucre', 'açúcar demais'],
            ['**trop de** voitures', 'carros demais'],
          ]),
        ],
      },
    }),
    s('beaucoup', 'adverb', {
      definition: 'en grande quantité',
      definitionPt: 'em grande quantidade',
      translationPt: 'muito', english: 'a lot, much', topics: ['descriptions'],
      antonym: ['peu', 'pouco'],
      examples: [
        x('Ils voyagent ____ en hiver.', 'beaucoup', 'Eles viajam muito no inverno.', 'p', { wrong: ['très', 'où', 'personne'] }),
        x("J'ai ____ de choses à faire.", 'beaucoup', 'Eu tenho muitas coisas para fazer.', 'p', { wrong: ['très', 'où', 'personne'] }),
        x('Merci ____ pour votre accueil !', 'beaucoup', 'Muito obrigado pela recepção!', 'p', { wrong: ['très', 'trop de', 'où'] }),
      ],
      explanation: {
        lead: '**Beaucoup** é "muito" com verbo e com substantivo. Soa "bô-cu", com o "p" mudo.',
        blocks: [
          block('Com verbo', 'Vem depois dele, sozinho.', [
            ["je t'aime **beaucoup**", 'eu gosto muito de você'],
          ]),
          block('Com substantivo: beaucoup de', 'Vale para "muito, muita, muitos e muitas".', [
            ['**beaucoup de** gens', 'muita gente'],
            ["**beaucoup d'**eau", 'muita água'],
          ]),
          block('Com qualidade, use très', 'Nunca diga "beaucoup beau".', [
            ['**très** beau', 'muito bonito'],
          ]),
        ],
      },
    }),
    s('après', 'adverb', {
      definition: 'plus tard, à la suite',
      definitionPt: 'mais tarde, em seguida',
      translationPt: 'depois', english: 'after, later', topics: ['time'],
      antonym: ['avant', 'antes'],
      examples: [
        x("On mange d'abord, et ____, on sort.", 'après', 'A gente come primeiro e depois sai.', 'p', { wrong: ['très', 'jamais de', 'personne'] }),
        x('____ le travail, elle va à la piscine.', 'Après', 'Depois do trabalho, ela vai à piscina.', 'p', { wrong: ['Très', 'Personne', 'Où'] }),
        x('Prends un café ____ le dessert.', 'après', 'Tome um café depois da sobremesa.', 'i', { wrong: ['très', 'où', 'personne'] }),
      ],
      explanation: {
        lead: '**Après** é "depois". Em francês, não leva "de" antes do substantivo.',
        blocks: [
          block('Depois de: sem "de"', 'A coisa vem direto.', [
            ['**après** le dîner', 'depois do jantar'],
          ]),
          block('A tarde está aqui dentro', '"Après-midi" é "depois do meio-dia".', [
            ["l'**après-midi**", 'a tarde'],
          ]),
        ],
      },
    }),
    s('avant', 'adverb', {
      definition: 'plus tôt, dans le passé',
      definitionPt: 'mais cedo, no passado',
      translationPt: 'antes', english: 'before', topics: ['time'],
      antonym: ['après', 'depois'],
      examples: [
        x('____, cette rue était calme.', 'Avant', 'Antes, esta rua era calma.', 'im', { wrong: ['Très', 'Personne', 'Rien'] }),
        x('Lave tes mains ____ le repas.', 'avant', 'Lave as mãos antes da refeição.', 'i', { wrong: ['très', 'où', 'personne'] }),
        x('Je veux finir ____ vendredi.', 'avant', 'Eu quero terminar antes de sexta-feira.', 'p', { wrong: ['très', 'personne', 'où'] }),
      ],
      explanation: {
        lead: '**Avant** é "antes". O **"-ant"** soa pelo nariz, e o "t" é mudo.',
        blocks: [
          block('Com substantivo: sem "de"', 'Igual a après.', [
            ['**avant** midi', 'antes do meio-dia'],
          ]),
          block('Com verbo: avant de', 'Aí o "de" aparece.', [
            ['**avant de** partir', 'antes de ir embora'],
          ]),
        ],
      },
    }),
    s('peut-être', 'adverb', {
      definition: "c'est possible, mais on n'est pas sûr",
      definitionPt: 'é possível, mas não se tem certeza',
      translationPt: 'talvez', english: 'maybe', topics: ['communication'],
      examples: [
        x('Il va ____ pleuvoir.', 'peut-être', 'Talvez chova.', 'p', { wrong: ['très', 'où', 'personne'] }),
        x('Tu viens dimanche ? ____.', 'Peut-être', 'Você vem domingo? Talvez.', 'p', { wrong: ['Très', 'Où', 'Personne'] }),
        x('Elle est ____ malade.', 'peut-être', 'Talvez ela esteja doente.', 'p', { wrong: ['où', 'personne', 'pourquoi'] }),
      ],
      explanation: {
        lead: '**Peut-être** é "talvez". Por dentro, é "pode ser": peut (pode) + être (ser).',
        blocks: [
          block('Fica depois do verbo', 'E o verbo não muda. Nada de subjuntivo, como em "talvez chova".', [
            ['il dort **peut-être**', 'talvez ele esteja dormindo'],
          ]),
          block('Com e sem o tracinho', 'Sem ele, é o verbo mesmo: "pode ser".', [
            ['**peut-être**', 'talvez'],
            ['ça **peut être** beau', 'isso pode ser bonito'],
          ]),
        ],
      },
    }),
    s('alors', 'adverb', {
      definition: 'dans ce cas',
      definitionPt: 'nesse caso',
      translationPt: 'então', english: 'so, then', topics: ['communication'],
      synonyms: { donc: 'portanto' },
      examples: [
        x('Tu as froid ? ____, ferme la fenêtre.', 'Alors', 'Está com frio? Então feche a janela.', 'i', { wrong: ['Très', 'Personne', 'Où'] }),
        x('____, on commence ?', 'Alors', 'Então, vamos começar?', 'p', { wrong: ['Très', 'Personne', 'Rien'] }),
        x('Il était malade, ____ il est resté chez lui.', 'alors', 'Ele estava doente, então ficou em casa.', 'pc', { wrong: ['très', 'personne', 'où'] }),
      ],
      explanation: {
        lead: '**Alors** é "então". O "s" é mudo: diga "a-lór".',
        blocks: [
          block('Puxar conversa', 'No começo da frase, chama a atenção, como o nosso "e aí?".', [
            ['**alors**, ça va ?', 'e aí, tudo bem?'],
            ['et **alors** ?', 'e daí?'],
          ]),
          block('Consequência', 'Mostra o que acontece por causa de algo.', [
            ['il pleut, **alors** je reste', 'está chovendo, então eu fico'],
          ]),
        ],
      },
    }),
    s('chez', 'preposition', {
      definition: "dans la maison ou le magasin de quelqu'un",
      definitionPt: 'na casa ou na loja de alguém',
      translationPt: 'na casa de', english: "at someone's place", topics: ['places', 'home'],
      examples: [
        x('Ce soir, on dîne ____ mes parents.', 'chez', 'Hoje à noite, a gente janta na casa dos meus pais.', 'p', { wrong: ['où', 'et', 'très'] }),
        x('Je dois aller ____ le dentiste.', 'chez', 'Eu tenho que ir ao dentista.', 'p', { wrong: ['et', 'où', 'très'] }),
        x('Tu restes ____ toi demain ?', 'chez', 'Você fica em casa amanhã?', 'p', { wrong: ['et', 'mais', 'où'] }),
      ],
      explanation: {
        lead: '**Chez** não existe em português: é "na casa de" e também "no" ou "na" para profissionais. Soa "chê".',
        blocks: [
          block('Casa de alguém', 'Depois vem a pessoa, sem "de".', [
            ['**chez** moi', 'na minha casa'],
            ['**chez** Marie', 'na casa da Marie'],
          ]),
          block('Médico, padeiro, cabeleireiro', 'Você vai "chez" a pessoa, não ao lugar.', [
            ['**chez** le médecin', 'no médico'],
            ['**chez** le coiffeur', 'no cabeleireiro'],
          ]),
        ],
      },
    }),
    s('entre', 'preposition', {
      definition: 'au milieu de deux choses ou de deux moments',
      definitionPt: 'no meio de duas coisas ou de dois momentos',
      translationPt: 'entre', english: 'between', topics: ['places', 'time'],
      examples: [
        x('La banque est ____ la poste et le café.', 'entre', 'O banco fica entre o correio e o café.', 'p', { wrong: ['très', 'où', 'personne'] }),
        x('Je suis libre ____ midi et deux heures.', 'entre', 'Estou livre entre meio-dia e duas horas.', 'p', { wrong: ['où', 'très', 'pour'] }),
        x('____ nous, ce plat est mauvais.', 'Entre', 'Cá entre nós, este prato é ruim.', 'p', { wrong: ['Où', 'Très', 'Mais'] }),
      ],
      explanation: {
        lead: '**Entre** é igual ao português na escrita e no sentido. Só o som muda: "ãtr".',
        blocks: [
          block('Cá entre nós', 'A expressão é quase a mesma.', [
            ['**entre** nous', 'cá entre nós'],
          ]),
          block('Entre o meio-dia e as duas', 'É o horário de almoço francês. Muita loja fecha.', [
            ['**entre** midi et deux', 'na hora do almoço'],
          ]),
        ],
      },
    }),
    s('père', 'noun', {
      definition: 'homme qui a un enfant',
      definitionPt: 'homem que tem um filho',
      translationPt: 'pai', english: 'father', gender: 'm', topics: ['family'],
      synonyms: { papa: 'papai' }, antonym: ['mère', 'mãe'],
      examples: [
        x('Mon ____ répare des vélos.', 'père', 'Meu pai conserta bicicletas.'),
        x('Le ____ de Léa est très grand.', 'père', 'O pai da Léa é muito alto.'),
        x("Les ____ attendent devant l'école.", 'pères', 'Os pais esperam na frente da escola.'),
      ],
      explanation: {
        lead: '**Père** é "pai". Só o homem: "pais" (pai e mãe) se diz **parents**.',
        blocks: [
          block('Pais: pai e mãe', 'Cuidado com o plural.', [
            ['mes **parents**', 'meus pais'],
            ['mes **grands-parents**', 'meus avós'],
          ]),
          block('Jeito carinhoso', 'É como a criança chama.', [
            ['**papa** !', 'papai!'],
          ]),
        ],
      },
    }),
    s('mère', 'noun', {
      definition: 'femme qui a un enfant',
      definitionPt: 'mulher que tem um filho',
      translationPt: 'mãe', english: 'mother', gender: 'f', topics: ['family'],
      synonyms: { maman: 'mamãe' }, antonym: ['père', 'pai'],
      examples: [
        x('Ma ____ lit le journal au lit.', 'mère', 'Minha mãe lê o jornal na cama.'),
        x('La ____ de Paul est avocate.', 'mère', 'A mãe do Paul é advogada.'),
        x('Les ____ discutent dans le parc.', 'mères', 'As mães conversam no parque.'),
      ],
      explanation: {
        lead: '**Mère** é "mãe". Soa igual a **mer** (mar).',
        blocks: [
          block('Mãe ou mar?', 'O "ma" ajuda: ninguém diz "minha mar".', [
            ['ma **mère**', 'minha mãe'],
            ['la **mer**', 'o mar'],
          ]),
          block('Jeito carinhoso', 'Você ouve isto em toda pracinha.', [
            ['**maman** !', 'mamãe!'],
          ]),
        ],
      },
    }),
    s('frère', 'noun', {
      definition: 'garçon qui a les mêmes parents',
      definitionPt: 'menino que tem os mesmos pais',
      translationPt: 'irmão', english: 'brother', gender: 'm', topics: ['family'],
      antonym: ['sœur', 'irmã'],
      examples: [
        x('Mon ____ joue de la batterie.', 'frère', 'Meu irmão toca bateria.'),
        x("J'ai deux ____ plus jeunes.", 'frères', 'Eu tenho dois irmãos mais novos.'),
        x("Le petit ____ d'Anna a trois ans.", 'frère', 'O irmãozinho da Anna tem três anos.'),
      ],
      explanation: {
        lead: '**Frère** é "irmão". Lembre de "frei", que tem a mesma origem.',
        blocks: [
          block('Mais novo e mais velho', 'O francês diz "pequeno irmão" e "grande irmão".', [
            ['mon petit **frère**', 'meu irmão mais novo'],
            ['mon grand **frère**', 'meu irmão mais velho'],
          ]),
          block('Irmãos e irmãs', '"Irmãos" para homens e mulheres juntos precisa das duas palavras.', [
            ['des **frères** et sœurs', 'irmãos (homens e mulheres)'],
          ]),
        ],
      },
    }),
    s('sœur', 'noun', {
      definition: 'fille qui a les mêmes parents',
      definitionPt: 'menina que tem os mesmos pais',
      translationPt: 'irmã', english: 'sister', gender: 'f', topics: ['family'],
      antonym: ['frère', 'irmão'],
      examples: [
        x('Ma ____ apprend le japonais.', 'sœur', 'Minha irmã está aprendendo japonês.'),
        x('Tu as des ____ ?', 'sœurs', 'Você tem irmãs?'),
        x('Sa ____ habite à côté de la gare.', 'sœur', 'A irmã dele mora ao lado da estação.'),
      ],
      explanation: {
        lead: '**Sœur** é "irmã". As letras "o" e "e" aparecem grudadas: **œ**.',
        blocks: [
          block('O som de "œu"', 'É um "é" com a boca arredondada. O mesmo som está em "heure" (hora).', [
            ['ma s**œu**r', 'minha irmã'],
            ['une h**eu**re', 'uma hora'],
          ]),
          block('Digitar o "œ"', 'No teclado, pode escrever "oe". O app aceita.', [
            ['la **sœur** de Paul', 'a irmã do Paul'],
          ]),
        ],
      },
    }),
    s('fils', 'noun', {
      definition: 'enfant de sexe masculin, pour ses parents',
      definitionPt: 'criança do sexo masculino, para os pais',
      translationPt: 'filho', english: 'son', gender: 'm', topics: ['family'],
      antonym: ['fille', 'filha'],
      examples: [
        x('Leur ____ étudie la médecine.', 'fils', 'O filho deles estuda medicina.'),
        x('Mon ____ a peur du noir.', 'fils', 'Meu filho tem medo do escuro.'),
        x('Nos deux ____ partagent une chambre.', 'fils', 'Nossos dois filhos dividem um quarto.'),
      ],
      explanation: {
        lead: '**Fils** é "filho". A escrita engana: o "l" é mudo e o "s" se ouve. Diga "fiss".',
        blocks: [
          block('Igual no singular e no plural', 'Só a palavra da frente muda.', [
            ['mon **fils**', 'meu filho'],
            ['mes **fils**', 'meus filhos'],
          ]),
          block('Tem filhos?', 'Para perguntar por filhos em geral, use enfants.', [
            ['vous avez des **enfants** ?', 'o senhor tem filhos?'],
          ]),
        ],
      },
    }),
    s('fille', 'noun', {
      definition: 'enfant de sexe féminin',
      definitionPt: 'criança do sexo feminino',
      translationPt: 'filha; menina', english: 'daughter; girl', gender: 'f', topics: ['family', 'people'],
      antonym: ['garçon', 'menino'],
      examples: [
        x('Notre ____ adore les chevaux.', 'fille', 'Nossa filha adora cavalos.'),
        x('Une petite ____ chante dans le bus.', 'fille', 'Uma menininha canta no ônibus.'),
        x('Les ____ jouent au football.', 'filles', 'As meninas jogam futebol.'),
      ],
      explanation: {
        lead: '**Fille** é "filha" e também "menina". O final **"-ille"** soa "íi": "fíi".',
        blocks: [
          block('Filha ou menina?', 'Com "ma", "ta" ou "sa", é filha.', [
            ['ma **fille**', 'minha filha'],
            ['une **fille**', 'uma menina'],
          ]),
          block('Cuidado com o tom', 'Para uma mulher, prefira femme. Para uma criança, diga "petite fille".', [
            ['une petite **fille**', 'uma menininha'],
          ]),
        ],
      },
    }),
    s('famille', 'noun', {
      definition: 'parents, enfants, grands-parents, cousins',
      definitionPt: 'pais, filhos, avós, primos',
      translationPt: 'família', english: 'family', gender: 'f', topics: ['family'],
      examples: [
        x('Toute la ____ vient à Noël.', 'famille', 'A família toda vem no Natal.'),
        x("C'est une photo de ma ____.", 'famille', 'É uma foto da minha família.'),
        x('Deux ____ vivent dans cet immeuble.', 'familles', 'Duas famílias moram neste prédio.'),
      ],
      explanation: {
        lead: '**Famille** é "família". O **"ille"** do fim soa como o "i" de "pai".',
        blocks: [
          block('Em família', 'Sem artigo, diz que se faz algo com os parentes.', [
            ['un repas en **famille**', 'uma refeição em família'],
          ]),
          block('Nome de família', 'É o jeito completo de dizer "sobrenome".', [
            ['le nom de **famille**', 'o sobrenome'],
          ]),
        ],
      },
    }),
    s('gens', 'noun', {
      definition: 'les hommes et les femmes en général',
      definitionPt: 'os homens e as mulheres em geral',
      translationPt: 'pessoas, gente', english: 'people', gender: 'm', topics: ['people'],
      examples: [
        x('Il y a beaucoup de ____ au marché.', 'gens', 'Tem muita gente na feira.'),
        x("Les ____ d'ici sont sympathiques.", 'gens', 'As pessoas daqui são simpáticas.'),
        x('Je connais des ____ très drôles.', 'gens', 'Eu conheço pessoas muito engraçadas.'),
      ],
      explanation: {
        lead: '**Gens** é "gente", mas sempre no **plural** em francês. Soa "jã".',
        blocks: [
          block('O verbo vai para o plural', 'Dizemos "a gente é"; o francês diz "les gens sont".', [
            ['les **gens** sont gentils', 'as pessoas são gentis'],
          ]),
          block('Não é o nosso "a gente"', '"A gente" no sentido de "nós" é on.', [
            ['**on** part', 'a gente vai embora'],
            ['les **gens** partent', 'as pessoas vão embora'],
          ]),
        ],
      },
    }),
    s('travail', 'noun', {
      definition: "activité qui permet de gagner de l'argent",
      definitionPt: 'atividade que permite ganhar dinheiro',
      translationPt: 'trabalho', english: 'work, job', gender: 'm', topics: ['work'],
      synonyms: { boulot: 'trampo (informal)' },
      examples: [
        x('Mon ____ commence à sept heures.', 'travail', 'Meu trabalho começa às sete horas.'),
        x('Elle cherche un nouveau ____.', 'travail', 'Ela procura um trabalho novo.'),
        x('Attention, ____ sur la route !', 'travaux', 'Cuidado, obras na estrada!'),
      ],
      explanation: {
        lead: '**Travail** é "trabalho". O final **"-ail"** soa "ai".',
        blocks: [
          block('Um plural especial', '"Travaux" quer dizer "obras". Você vai ver muito na estrada.', [
            ['le **travail**', 'o trabalho'],
            ['les **travaux**', 'as obras'],
          ]),
          block('No trabalho e ao trabalho', 'A mesma expressão serve para os dois.', [
            ['je suis au **travail**', 'estou no trabalho'],
            ['je vais au **travail**', 'vou ao trabalho'],
          ]),
        ],
      },
    }),
    s('rue', 'noun', {
      definition: "chemin d'une ville, avec des maisons",
      definitionPt: 'caminho de uma cidade, com casas',
      translationPt: 'rua', english: 'street', gender: 'f', topics: ['places'],
      examples: [
        x('Cette ____ est très étroite.', 'rue', 'Esta rua é muito estreita.'),
        x('Il habite dans la ____ du marché.', 'rue', 'Ele mora na rua do mercado.'),
        x('Les ____ sont vides le matin.', 'rues', 'As ruas ficam vazias de manhã.'),
      ],
      explanation: {
        lead: '**Rue** é "rua". O "u" é aquele de bico: boca de "u", língua de "i".',
        blocks: [
          block('Na rua: dans la', 'Dizemos "na rua"; o francês diz "dentro da rua".', [
            ['**dans la** rue', 'na rua'],
          ]),
          block('Endereço: o número vem antes', 'E o nome da rua não leva vírgula nem "de".', [
            ['dix, **rue** Pasteur', 'rua Pasteur, 10', 'dis ʁy pastœʁ'],
          ]),
        ],
      },
    }),
    s('heure', 'noun', {
      definition: 'soixante minutes',
      definitionPt: 'sessenta minutos',
      translationPt: 'hora', english: 'hour', gender: 'f', topics: ['time'],
      examples: [
        x('Quelle ____ est-il ?', 'heure', 'Que horas são?'),
        x('Le voyage dure trois ____.', 'heures', 'A viagem dura três horas.'),
        x('On se retrouve à une ____.', 'heure', 'A gente se encontra à uma hora.'),
      ],
      explanation: {
        lead: '**Heure** é "hora". O "h" é mudo e **"eu"** é um "é" de boca arredondada.',
        blocks: [
          block('Dizer as horas', 'Sempre com "il est", no singular, e a palavra heure não some.', [
            ['il est deux **heures**', 'são duas horas'],
            ['il est une **heure**', 'é uma hora'],
          ]),
          block('Na hora e atrasado', 'Duas expressões úteis para viajar.', [
            ["à l'**heure**", 'na hora'],
            ['en **retard**', 'atrasado'],
          ]),
        ],
      },
    }),
    s('semaine', 'noun', {
      definition: 'sept jours, du lundi au dimanche',
      definitionPt: 'sete dias, de segunda a domingo',
      translationPt: 'semana', english: 'week', gender: 'f', topics: ['time'],
      examples: [
        x('Je pars la ____ prochaine.', 'semaine', 'Eu viajo na semana que vem.'),
        x('Il reste deux ____ à Curitiba.', 'semaines', 'Ele fica duas semanas em Curitiba.'),
        x('En ____, je me lève à six heures.', 'semaine', 'Durante a semana, eu me levanto às seis.'),
      ],
      explanation: {
        lead: '**Semaine** é "semana". O **"ai"** soa "é": "se-mén".',
        blocks: [
          block('Passada e próxima', 'A qualidade vem depois.', [
            ['la **semaine** dernière', 'a semana passada'],
            ['la **semaine** prochaine', 'a semana que vem'],
          ]),
          block('Fim de semana', 'O francês usa a palavra inglesa.', [
            ['le **week-end**', 'o fim de semana'],
          ]),
        ],
      },
    }),
    s('moment', 'noun', {
      definition: 'petite partie du temps',
      definitionPt: 'pequena parte do tempo',
      translationPt: 'momento', english: 'moment', gender: 'm', topics: ['time'],
      synonyms: { instant: 'instante' },
      examples: [
        x('Un ____, je cherche mes clés.', 'moment', 'Um momento, estou procurando as minhas chaves.'),
        x("Ce n'est pas le bon ____.", 'moment', 'Não é o momento certo.'),
        x('Nous avons passé de bons ____.', 'moments', 'Nós passamos bons momentos.', 'pc'),
      ],
      explanation: {
        lead: '**Moment** é "momento". O **"-ent"** soa "ã", porque aqui não é verbo.',
        blocks: [
          block('Mudo ou pelo nariz?', 'Em verbo com ils, **"-ent"** é mudo. Em substantivo, soa "ã".', [
            ['un mom**ent**', 'um momento'],
            ['ils parl**ent**', 'eles falam'],
          ]),
          block('Neste momento', 'Serve para o que está acontecendo.', [
            ['en ce **moment**', 'neste momento'],
          ]),
        ],
      },
    }),
    s('problème', 'noun', {
      definition: 'situation difficile à régler',
      definitionPt: 'situação difícil de resolver',
      translationPt: 'problema', english: 'problem', gender: 'm', topics: ['communication'],
      examples: [
        x('Il y a un ____ avec la douche.', 'problème', 'Tem um problema com o chuveiro.'),
        x("Pas de ____, je m'en occupe.", 'problème', 'Sem problema, eu cuido disso.'),
        x("Ils ont des ____ d'argent.", 'problèmes', 'Eles têm problemas de dinheiro.'),
      ],
      explanation: {
        lead: '**Problème** é masculino, como em português. O **"è"** soa "é".',
        blocks: [
          block('Sem problema!', 'A resposta tranquila para quase tudo.', [
            ['pas de **problème** !', 'sem problema!'],
          ]),
          block('Avisar no hotel', 'Diga o que está ruim com "avec".', [
            ["j'ai un **problème** avec la clé", 'estou com um problema com a chave'],
          ]),
        ],
      },
    }),
    s('tête', 'noun', {
      definition: 'partie du corps au-dessus du cou',
      definitionPt: 'parte do corpo acima do pescoço',
      translationPt: 'cabeça', english: 'head', gender: 'f', topics: ['health'],
      examples: [
        x("J'ai mal à la ____.", 'tête', 'Estou com dor de cabeça.'),
        x('Mets un bonnet sur ta ____.', 'tête', 'Ponha um gorro na cabeça.', 'i'),
        x("Ces statues n'ont plus de ____.", 'tête', 'Estas estátuas não têm mais cabeça.'),
      ],
      explanation: {
        lead: '**Tête** é "cabeça". Lembre de "testa": o chapéu do **"ê"** ficou no lugar de um "s" antigo.',
        blocks: [
          block('O chapéu que esconde um "s"', 'Este truque ajuda com muitas palavras.', [
            ['la t**ê**te', 'a cabeça (testa)'],
            ['la f**ê**te', 'a festa'],
            ['la for**ê**t', 'a floresta'],
          ]),
          block('Dor: avoir mal à', 'O francês "tem mal" na parte do corpo.', [
            ["j'ai **mal à la tête**", 'estou com dor de cabeça'],
          ]),
        ],
      },
    }),
    s('café', 'noun', {
      definition: "boisson noire et chaude ; aussi, l'endroit où on la boit",
      definitionPt: 'bebida preta e quente; também, o lugar onde se bebe',
      translationPt: 'café', english: 'coffee; café', gender: 'm', topics: ['food', 'places'],
      examples: [
        x('Un ____ sans sucre, merci.', 'café', 'Um café sem açúcar, obrigado.'),
        x('Le ____ du coin ouvre à six heures.', 'café', 'O café da esquina abre às seis horas.'),
        x('On a bu trois ____ ce matin.', 'cafés', 'A gente bebeu três cafés hoje de manhã.', 'pc'),
      ],
      explanation: {
        lead: '**Café** é igual ao português: a bebida e o lugar.',
        blocks: [
          block('O que pedir', 'Se você pedir só "un café", vem um expresso pequeno.', [
            ['un **café**', 'um expresso'],
            ['un **café** crème', 'um café com leite'],
          ]),
          block('Café da manhã é outra coisa', 'Chama-se "pequeno almoço", como em Portugal.', [
            ['le petit **déjeuner**', 'o café da manhã'],
          ]),
        ],
      },
    }),
    s('froid', 'adjective', {
      definition: 'avec une température basse',
      definitionPt: 'com uma temperatura baixa',
      translationPt: 'frio', english: 'cold', topics: ['descriptions', 'nature'],
      antonym: ['chaud', 'quente'],
      examples: [
        x("L'eau du lac est trop ____.", 'froide', 'A água do lago está fria demais.'),
        x('Il fait ____ dans cette chambre.', 'froid', 'Está frio neste quarto.'),
        x("J'ai les mains ____.", 'froides', 'Minhas mãos estão frias.'),
      ],
      explanation: {
        lead: '**Froid** é "frio". O "d" é mudo, e **"oi"** soa "uá": "fruá".',
        blocks: [
          block('Três frases, três verbos', 'O clima usa faire, a pessoa usa avoir e a coisa usa être.', [
            ['il fait **froid**', 'está frio (o clima)'],
            ["j'ai **froid**", 'estou com frio'],
            ['le café est **froid**', 'o café está frio'],
          ]),
          block('No feminino, o "d" se ouve', 'O "e" acorda a consoante.', [
            ['une nuit froi**de**', 'uma noite fria'],
          ]),
        ],
      },
    }),
    s('chaud', 'adjective', {
      definition: 'avec une température haute',
      definitionPt: 'com uma temperatura alta',
      translationPt: 'quente', english: 'hot, warm', topics: ['descriptions', 'nature'],
      antonym: ['froid', 'frio'],
      examples: [
        x("Attention, l'assiette est ____ !", 'chaude', 'Cuidado, o prato está quente!'),
        x('Je voudrais un chocolat ____.', 'chaud', 'Eu queria um chocolate quente.'),
        x('Mes chaussettes ____ sont dans le sac.', 'chaudes', 'Minhas meias quentes estão na bolsa.'),
      ],
      explanation: {
        lead: '**Chaud** é "quente". Soa "chô", com o "d" mudo.',
        blocks: [
          block('Calor também é chaud', 'O clima usa faire; a pessoa usa avoir.', [
            ['il fait **chaud**', 'está calor'],
            ["j'ai **chaud**", 'estou com calor'],
          ]),
          block('Feminino', 'Agora o "d" se ouve: "chôd".', [
            ['une boisson **chaude**', 'uma bebida quente'],
          ]),
        ],
      },
    }),
    s('jeune', 'adjective', {
      definition: "qui n'a pas beaucoup d'années",
      definitionPt: 'que não tem muitos anos',
      translationPt: 'jovem', english: 'young', topics: ['descriptions', 'people'],
      antonym: ['vieux', 'velho'],
      examples: [
        x('Ma prof est très ____.', 'jeune', 'Minha professora é muito jovem.'),
        x('Un ____ homme aide la vieille dame.', 'jeune', 'Um rapaz ajuda a senhora idosa.'),
        x('Ces arbres sont encore ____.', 'jeunes', 'Estas árvores ainda são jovens.'),
      ],
      explanation: {
        lead: '**Jeune** é "jovem". Vale para homem e mulher, sem mudar.',
        blocks: [
          block('Rapaz, moça e jovens', 'As expressões usam a palavra antes do substantivo.', [
            ['un **jeune** homme', 'um rapaz'],
            ['une **jeune** femme', 'uma moça'],
            ['les **jeunes**', 'os jovens'],
          ]),
          block('Mais novo, mais velho', 'Para comparar irmãos ou amigos.', [
            ['plus **jeune** que moi', 'mais novo que eu'],
          ]),
        ],
      },
    }),
    s('seul', 'adjective', {
      definition: 'sans autre personne',
      definitionPt: 'sem outra pessoa',
      translationPt: 'sozinho; único', english: 'alone; only', topics: ['descriptions', 'feelings'],
      antonym: ['ensemble', 'juntos'],
      examples: [
        x('Elle voyage toujours ____.', 'seule', 'Ela sempre viaja sozinha.'),
        x('Je mange ____ ce soir.', 'seul', 'Eu vou comer sozinho hoje à noite.'),
        x("C'est la ____ rue sans voitures.", 'seule', 'É a única rua sem carros.'),
      ],
      explanation: {
        lead: '**Seul** muda de sentido conforme o lugar: depois do verbo é "sozinho"; antes do substantivo é "único".',
        blocks: [
          block('Sozinho', 'Combina com a pessoa, mas o som não muda.', [
            ['il est **seul**', 'ele está sozinho'],
            ['elle est **seule**', 'ela está sozinha'],
          ]),
          block('Único', 'Vem na frente.', [
            ['un **seul** jour', 'um único dia'],
          ]),
        ],
      },
    }),
  ],
}
