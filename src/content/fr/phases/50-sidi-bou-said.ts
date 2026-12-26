import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 50: Sidi Bou Saïd. The blue and white terrace: last talk before the ship to Europe, looking
// back on the journey.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:26'].boss

export const phase50: Phase = {
  id: 'fr:b1:26',
  number: 50,
  cefr: 'B1',
  city: 'Sidi Bou Saïd',
  region: 'Tunísia',
  arrival: 'Paredes brancas, portas azuis, cheiro de jasmim. Lá embaixo, o golfo, e o navio que vai levar você à Europa. O micro-ônibus tomou banho para a ocasião.',
  senses: [
    s('siroter', 'verb', {
      definition: 'boire lentement, par petites gorgées',
      definitionPt: 'beber devagar, em golinhos',
      translationPt: 'bebericar', english: 'to sip', topics: ['actions', 'food'],
      examples: [
        x('On ____ un thé aux amandes.', 'sirote', 'A gente beberica um chá de amêndoas.'),
        x('Il a ____ son café pendant deux heures.', 'siroté', 'Ele bebericou o café durante duas horas.', 'pc'),
        x("J'aime ____ devant la mer.", 'siroter', 'Gosto de bebericar diante do mar.', 'inf'),
      ],
      explanation: {
        lead: 'De **sirop**, "xarope": doce e devagar.',
        blocks: [
          block('De uma vez', 'O contrário.', [
            ['boire **cul sec**', 'virar o copo'],
          ]),
        ],
      },
    }),
    s('savourer', 'verb', {
      definition: 'manger, boire ou vivre une chose avec plaisir',
      definitionPt: 'comer, beber ou viver uma coisa com prazer',
      translationPt: 'saborear', english: 'to savor', topics: ['actions', 'food'],
      examples: [
        x('____ cette dernière soirée.', 'Savoure', 'Saboreie esta última noite.', 'i'),
        x("J'ai ____ chaque gorgée.", 'savouré', 'Saboreei cada gole.', 'pc'),
        x('Elle ____ le silence.', 'savoure', 'Ela saboreia o silêncio.'),
      ],
      explanation: {
        lead: 'De **saveur**, "sabor". Vale para doce, vitória e domingo.',
        blocks: [
          block('Sabores', 'Na sorveteria, porém...', [
            ['quel **parfum** ?', 'qual sabor? (de sorvete)'],
          ]),
        ],
      },
    }),
    s('repeindre', 'verb', {
      definition: 'mettre une nouvelle couleur sur un mur',
      definitionPt: 'pôr uma cor nova numa parede',
      translationPt: 'pintar de novo', english: 'to repaint', topics: ['actions', 'home'],
      examples: [
        x('On ____ la porte chaque printemps.', 'repeint', 'A porta é repintada toda primavera.'),
        x('Ils ont ____ toute la rue en blanc.', 'repeint', 'Eles pintaram a rua toda de branco.', 'pc'),
        x('Il faut ____ le bus !', 'repeindre', 'É preciso repintar o micro-ônibus!', 'inf'),
      ],
      explanation: {
        lead: 'Como **teindre**, de Fez: **je repeins**, **nous repeignons**, **repeint**.',
        blocks: [
          block('De novo', 'O "re-" pronto.', [
            ['**re**faire, **re**lire, **re**voir', 'refazer, reler, rever'],
          ]),
        ],
      },
    }),
    s('accomplir', 'verb', {
      definition: 'réussir à finir une chose importante',
      definitionPt: 'conseguir terminar uma coisa importante',
      translationPt: 'realizar, cumprir', english: 'to accomplish', topics: ['actions'],
      antonym: ['échouer', 'fracassar'],
      examples: [
        x('Tu as ____ la moitié du voyage !', 'accompli', 'Você cumpriu mais da metade da viagem!', 'pc'),
        x('Il ____ sa promesse.', 'accomplit', 'Ele cumpre a sua promessa.'),
        x('On peut ____ de grandes choses.', 'accomplir', 'Podemos realizar grandes coisas.', 'inf'),
      ],
      explanation: {
        lead: 'Como **finir**. Mais solene que **faire**.',
        blocks: [
          block('Missão cumprida', 'Frase de filme.', [
            ['mission **accomplie** !', 'missão cumprida!'],
          ]),
        ],
      },
    }),
    s('conclure', 'verb', {
      definition: 'finir un texte, un discours ou une affaire',
      definitionPt: 'terminar um texto, discurso ou negócio',
      translationPt: 'concluir', english: 'to conclude', topics: ['actions', 'communication'],
      antonym: ['commencer', 'começar'],
      examples: [
        x('Je ____ avec un merci.', 'conclus', 'Concluo com um obrigado.'),
        x('Ils ont ____ un accord.', 'conclu', 'Eles fecharam um acordo.', 'pc'),
        x('Pour ____, buvons un thé.', 'conclure', 'Para concluir, vamos tomar um chá.', 'inf'),
      ],
      explanation: {
        lead: 'Particípio **conclu**, sem "s". Lembra de **marché conclu** em Casablanca?',
        blocks: [
          block('Fechado!', 'A mão estendida.', [
            ['marché **conclu** !', 'negócio fechado!'],
          ]),
        ],
      },
    }),
    s('résumer', 'verb', {
      definition: "dire l'essentiel en peu de mots",
      definitionPt: 'dizer o essencial em poucas palavras',
      translationPt: 'resumir', english: 'to sum up', topics: ['actions', 'communication'],
      examples: [
        x('Comment ____ cinquante villes ?', 'résumer', 'Como resumir cinquenta cidades?', 'inf'),
        x('Il a tout ____ en un mot : « Encore ! »', 'résumé', 'Ele resumiu tudo numa palavra: "Mais!"', 'pc'),
        x('Je ____ : on part demain.', 'résume', 'Resumindo: partimos amanhã.'),
      ],
      explanation: {
        lead: 'Falso amigo do inglês *to resume*, "retomar".',
        blocks: [
          block('O resumo', 'Masculino.', [
            ['un **résumé** du film', 'um resumo do filme'],
          ]),
        ],
      },
    }),
    s('bref', 'adjective', {
      definition: 'court, qui dure peu',
      definitionPt: 'curto, que dura pouco',
      translationPt: 'breve', english: 'brief', topics: ['time', 'descriptions'],
      synonyms: { court: 'curto' }, antonym: ['long', 'longo'],
      examples: [
        x('Soyez ____, le bateau part !', 'bref', 'Seja breve, o barco está saindo!', 'i'),
        x("C'était une visite trop ____.", 'brève', 'Foi uma visita breve demais.', 'im'),
        x('Nos adieux ont été ____.', 'brefs', 'As nossas despedidas foram breves.', 'pc'),
      ],
      explanation: {
        lead: 'Feminino **brève**: o "f" vira "v". Sozinho no começo da frase, **bref** é "enfim".',
        blocks: [
          block('"F" que vira "v"', 'A mesma troca.', [
            ['neu**f**, neu**v**e', 'novo, nova'],
          ]),
        ],
      },
    }),
    s('dorénavant', 'adverb', {
      definition: 'à partir de maintenant',
      definitionPt: 'a partir de agora',
      translationPt: 'de agora em diante, doravante', english: 'from now on', topics: ['time'],
      synonyms: { désormais: 'doravante' },
      examples: [
        x('____, je parle français avec mon chat.', 'Dorénavant', 'De agora em diante, falo francês com o meu gato.', 'p', { wrong: ['Jadis', 'Récemment', 'Hélas'] }),
        x('Le café ouvre ____ à sept heures.', 'dorénavant', 'O café agora abre às sete.', 'p', { wrong: ['jadis', 'récemment', 'bruyamment'] }),
        x('____, plus de peur !', 'Dorénavant', 'De agora em diante, chega de medo!', 'p', { wrong: ['Jadis', 'Hélas', 'Récemment'] }),
      ],
      explanation: {
        lead: 'Igual a **désormais**, um pouco mais oficial.',
        blocks: [
          block('Do francês antigo', 'Quatro peças coladas.', [
            ["d'**ore** en **avant**", '"desta hora em diante"'],
          ]),
        ],
      },
    }),
    s('bougainvillier', 'noun', {
      definition: 'plante grimpante aux fleurs roses ou violettes',
      definitionPt: 'trepadeira de flores rosas ou roxas',
      translationPt: 'primavera, buganvília', english: 'bougainvillea', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ a mangé le balcon.', 'bougainvillier', 'A primavera engoliu a sacada.', 'pc'),
        x('Un ____ rose sur un mur blanc.', 'bougainvillier', 'Uma primavera cor-de-rosa numa parede branca.'),
        x('Les ____ viennent du Brésil !', 'bougainvilliers', 'As buganvílias vêm do Brasil!'),
      ],
      explanation: {
        lead: 'Bougainville, o navegador, levou-a do Rio de Janeiro para a França em 1768.',
        blocks: [
          block('Conterrânea', 'Uma brasileira no Mediterrâneo.', [
            ['une fleur **brésilienne**', 'uma flor brasileira'],
          ]),
        ],
      },
    }),
    s('jasmin', 'noun', {
      definition: 'petite fleur blanche au parfum très doux',
      definitionPt: 'florzinha branca de perfume muito suave',
      translationPt: 'jasmim', english: 'jasmine', gender: 'm', topics: ['nature'],
      examples: [
        x('Un vieil homme vend du ____ sur la place.', 'jasmin', 'Um velho vende jasmim na praça.'),
        x("Il porte un ____ derrière l'oreille.", 'jasmin', 'Ele usa um jasmim atrás da orelha.'),
        x("Ces ____ s'ouvrent le soir.", 'jasmins', 'Estes jasmins se abrem à noite.'),
      ],
      explanation: {
        lead: '"-in" nasal: "jas-mã". Na Tunísia, um raminho na orelha diz se você está solteiro.',
        blocks: [
          block('Chá', 'O perfume no copo.', [
            ['un thé au **jasmin**', 'um chá de jasmim'],
          ]),
        ],
      },
    }),
    s('terrasse', 'noun', {
      definition: "partie d'un café dehors ; aussi, toit plat",
      definitionPt: 'parte de um café ao ar livre; também, telhado plano',
      translationPt: 'terraço, mesinhas na calçada', english: 'terrace', gender: 'f', topics: ['places', 'food'],
      examples: [
        x('On prend un verre en ____ ?', 'terrasse', 'Vamos tomar algo nas mesinhas de fora?'),
        x('La ____ regarde tout le golfe.', 'terrasse', 'O terraço dá para o golfo inteiro.'),
        x('Les ____ se remplissent au coucher du soleil.', 'terrasses', 'Os terraços se enchem ao pôr do sol.'),
      ],
      explanation: {
        lead: 'Paris tem milhares. Sentar fora: **en terrasse**.',
        blocks: [
          block('Onde sentar', 'O garçom pergunta.', [
            ['en salle ou en **terrasse** ?', 'dentro ou fora?'],
          ]),
        ],
      },
    }),
    s('amande', 'noun', {
      definition: 'fruit sec, ovale et brun',
      definitionPt: 'fruto seco, oval e marrom',
      translationPt: 'amêndoa', english: 'almond', gender: 'f', topics: ['food'],
      examples: [
        x('Il y a des ____ dans le thé !', 'amandes', 'Tem amêndoas no chá!'),
        x('Elle a les yeux en ____.', 'amande', 'Ela tem olhos amendoados.'),
        x('Une ____ est tombée au fond du verre.', 'amande', 'Uma amêndoa caiu no fundo do copo.', 'pc'),
      ],
      explanation: {
        lead: '**Amande** (amêndoa) e **amende** (multa) soam iguais!',
        blocks: [
          block('Doce ou caro', 'Uma letra.', [
            ['une **amande** grillée', 'uma amêndoa torrada'],
            ['une **amende** de cent euros', 'uma multa de cem euros', 'yn amɑ̃d də sɑ̃t‿øʁo'],
          ]),
        ],
      },
    }),
    s('beignet', 'noun', {
      definition: "gâteau rond frit dans l'huile",
      definitionPt: 'bolinho redondo frito no óleo',
      translationPt: 'sonho, bolinho frito', english: 'doughnut', gender: 'm', topics: ['food'],
      examples: [
        x('Le ____ est brûlant, souffle !', 'beignet', 'O bolinho está pelando, sopre!'),
        x("Encore un ____, s'il vous plaît.", 'beignet', 'Mais um bolinho, por favor.'),
        x("J'ai du sucre des ____ sur le nez.", 'beignets', 'Estou com açúcar dos bolinhos no nariz.'),
      ],
      explanation: {
        lead: 'Aqui ele se chama **bambaloni**. O nosso "sonho" de padaria é um desses.',
        blocks: [
          block('Sonho de padaria', 'Não é "rêve".', [
            ['un **beignet** à la confiture', 'um sonho com geleia'],
          ]),
        ],
      },
    }),
    s('céramique', 'noun', {
      definition: 'objet ou carreau de terre cuite décoré',
      definitionPt: 'objeto ou azulejo de barro cozido decorado',
      translationPt: 'cerâmica', english: 'ceramic', gender: 'f', topics: ['hobbies', 'home'],
      examples: [
        x('La ____ bleue répond à la mer.', 'céramique', 'A cerâmica azul responde ao mar.'),
        x('Elle suit un cours de ____.', 'céramique', 'Ela faz um curso de cerâmica.'),
        x("Des ____ décorent l'escalier.", 'céramiques', 'Cerâmicas decoram a escada.'),
      ],
      explanation: {
        lead: '**Poterie** é a peça de barro simples; **céramique**, a arte inteira.',
        blocks: [
          block('Azulejo', 'Na cozinha.', [
            ['un **carreau** de céramique', 'um azulejo'],
          ]),
        ],
      },
    }),
    s('escalier', 'noun', {
      definition: 'marches pour monter ou descendre',
      definitionPt: 'degraus para subir ou descer',
      translationPt: 'escada', english: 'stairs', gender: 'm', topics: ['home'],
      examples: [
        x("L'____ descend jusqu'au port.", 'escalier', 'A escada desce até o porto.'),
        x("Monte l'____, la vue est en haut.", 'escalier', 'Suba a escada, a vista está lá em cima.', 'i'),
        x("Ces ____ n'en finissent pas !", 'escaliers', 'Estas escadas não acabam nunca!'),
      ],
      explanation: {
        lead: 'No singular, é a escada inteira. O degrau é **la marche**.',
        blocks: [
          block('Resposta atrasada', 'A que só vem na saída.', [
            ["l'esprit d'**escalier**", 'pensar na resposta perfeita tarde demais'],
          ]),
        ],
      },
    }),
    s('golfe', 'noun', {
      definition: 'grande partie de mer qui entre dans la terre',
      definitionPt: 'grande parte de mar que entra na terra',
      translationPt: 'golfo', english: 'gulf', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x('Le ____ de Tunis brille sous nos pieds.', 'golfe', 'O golfo de Túnis brilha aos nossos pés.'),
        x('Des bateaux traversent le ____.', 'golfe', 'Barcos atravessam o golfo.'),
        x('Tous les ____ ont leur légende.', 'golfes', 'Todos os golfos têm a sua lenda.'),
      ],
      explanation: {
        lead: 'Com "-e", o mar; sem "-e", o esporte: **le golf**. Soam iguais.',
        blocks: [
          block('Mar ou bolinha', 'Um "e".', [
            ['le **golfe**', 'o golfo'],
            ['le **golf**', 'o golfe'],
          ]),
        ],
      },
    }),
    s('ferry', 'noun', {
      definition: 'grand bateau pour les gens et les voitures',
      definitionPt: 'barco grande para pessoas e carros',
      translationPt: 'balsa, ferry', english: 'ferry', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ part à huit heures.', 'ferry', 'O ferry sai às oito.'),
        x('Notre bus tient dans le ____.', 'ferry', 'O nosso micro-ônibus cabe no ferry.'),
        x("Les ____ relient Tunis à l'Europe.", 'ferries', 'Os ferries ligam Túnis à Europa.'),
      ],
      explanation: {
        lead: 'Do inglês. Plural: **ferries** ou **ferrys**. Em francês puro, **un bac** (de rio).',
        blocks: [
          block('De rio', 'Pequeno, de uma margem à outra.', [
            ['prendre le **bac**', 'pegar a balsa'],
          ]),
        ],
      },
    }),
    s('adieu', 'noun', {
      definition: 'dernier au revoir',
      definitionPt: 'última despedida',
      translationPt: 'adeus', english: 'farewell', gender: 'm', topics: ['greetings', 'feelings'],
      examples: [
        x("Ce n'est pas un ____.", 'adieu', 'Não é um adeus.'),
        x('Leurs ____ ont duré une heure.', 'adieux', 'As despedidas deles duraram uma hora.', 'pc'),
        x('Il déteste les ____.', 'adieux', 'Ele detesta despedidas.'),
      ],
      explanation: {
        lead: 'De **à Dieu**: só para sempre. Plural **adieux**, com "x".',
        blocks: [
          block('Tchau ou adeus', 'Cuidado com o drama.', [
            ['au **revoir** !', 'tchau, até a próxima!'],
          ]),
        ],
      },
    }),
    s('promesse', 'noun', {
      definition: 'parole donnée',
      definitionPt: 'palavra dada',
      translationPt: 'promessa', english: 'promise', gender: 'f', topics: ['communication'],
      examples: [
        x('Une ____ est une dette.', 'promesse', 'Promessa é dívida.'),
        x('Il a tenu toutes ses ____.', 'promesses', 'Ele cumpriu todas as suas promessas.', 'pc'),
        x('Je ne fais pas de ____ à minuit.', 'promesses', 'Não faço promessas à meia-noite.'),
      ],
      explanation: {
        lead: 'Cumprir promessa: **tenir une promesse**, "segurar".',
        blocks: [
          block('Prometido é prometido', 'Das crianças.', [
            ['chose **promise**, chose due', 'promessa é dívida'],
          ]),
        ],
      },
    }),
    s('bilan', 'noun', {
      definition: "résumé de ce qu'on a fait, en bien et en mal",
      definitionPt: 'resumo do que se fez, de bom e de ruim',
      translationPt: 'balanço', english: 'assessment', gender: 'm', topics: ['work', 'time'],
      examples: [
        x('Faisons le ____ du voyage.', 'bilan', 'Vamos fazer o balanço da viagem.', 'i'),
        x('Le ____ est positif : zéro lion sur nous.', 'bilan', 'O balanço é positivo: nenhum leão nos comeu.'),
        x("Les ____ de fin d'année m'ennuient.", 'bilans', 'Os balanços de fim de ano me entediam.'),
      ],
      explanation: {
        lead: 'De contador, de médico e de fim de ano. O exame geral: **un bilan de santé**.',
        blocks: [
          block('Check-up', 'No médico.', [
            ['un **bilan** de santé', 'um check-up'],
          ]),
        ],
      },
    }),
    s('progrès', 'noun', {
      definition: 'fait de devenir meilleur',
      definitionPt: 'fato de ficar melhor',
      translationPt: 'progresso', english: 'progress', gender: 'm', topics: ['communication', 'work'],
      examples: [
        x("Tu as fait d'énormes ____ !", 'progrès', 'Você fez um progresso enorme!', 'pc'),
        x('Le ____ ne va pas en ligne droite.', 'progrès', 'O progresso não anda em linha reta.'),
        x('On voit tes ____ chaque jour.', 'progrès', 'A gente vê o seu progresso a cada dia.'),
      ],
      explanation: {
        lead: 'O "s" é mudo e não muda no plural. Fazer progresso: **faire des progrès**, no plural.',
        blocks: [
          block('No boletim', 'Do professor bonzinho.', [
            ['en **progrès** !', 'melhorando!'],
          ]),
        ],
      },
    }),
    s('diplôme', 'noun', {
      definition: 'papier officiel après des études',
      definitionPt: 'papel oficial depois dos estudos',
      translationPt: 'diploma', english: 'diploma', gender: 'm', topics: ['work'],
      examples: [
        x('Elle a accroché son ____ dans la cuisine.', 'diplôme', 'Ela pendurou o diploma na cozinha.', 'pc'),
        x('Il lui faut un ____ pour ce poste.', 'diplôme', 'Ele precisa de um diploma para esta vaga.'),
        x('Les ____ ne disent pas tout.', 'diplômes', 'Os diplomas não dizem tudo.'),
      ],
      explanation: {
        lead: 'Os de francês para estrangeiros: **DELF** e **DALF**. O seu nível agora: DELF B1!',
        blocks: [
          block('O exame', 'Vale para a vida toda.', [
            ['passer le **DELF** B1', 'fazer o DELF B1', 'pase lə dɛlf be œ̃'],
          ]),
        ],
      },
    }),
    s('récompense', 'noun', {
      definition: "ce qu'on reçoit pour un effort",
      definitionPt: 'o que se recebe por um esforço',
      translationPt: 'recompensa', english: 'reward', gender: 'f', topics: ['feelings'],
      antonym: ['punition', 'castigo'],
      examples: [
        x('Ta ____ : un beignet au miel.', 'récompense', 'A sua recompensa: um bolinho com mel.'),
        x('La vue est une belle ____.', 'récompense', 'A vista é uma bela recompensa.'),
        x('On offre une ____ pour ce chat perdu.', 'récompense', 'Oferece-se uma recompensa por este gato perdido.'),
      ],
      explanation: {
        lead: 'Do verbo **récompenser**. Os prêmios do cinema: **les récompenses**.',
        blocks: [
          block('O prêmio', 'Do cinema francês.', [
            ['un **César**', 'um César (o Oscar francês)'],
          ]),
        ],
      },
    }),
    s('accent', 'noun', {
      definition: "façon de prononcer d'une région ; aussi, signe sur une lettre",
      definitionPt: 'jeito de pronunciar de uma região; também, sinal numa letra',
      translationPt: 'sotaque, acento', english: 'accent', gender: 'm', topics: ['communication'],
      examples: [
        x("J'adore ton ____ !", 'accent', 'Adoro o seu sotaque!'),
        x('Il manque un ____ sur le « e ».', 'accent', 'Falta um acento no "e".'),
        x('Il imite tous les ____.', 'accents', 'Ele imita todos os sotaques.'),
      ],
      explanation: {
        lead: 'Uma palavra para sotaque e acento gráfico: **aigu**, **grave**, **circonflexe**.',
        blocks: [
          block('Os três chapéus', 'Do "e".', [
            ['é **aigu**, è **grave**, ê **circonflexe**', 'agudo, grave, circunflexo'],
          ]),
        ],
      },
    }),
    s('vocabulaire', 'noun', {
      definition: "ensemble des mots qu'on connaît",
      definitionPt: 'conjunto das palavras que se conhece',
      translationPt: 'vocabulário', english: 'vocabulary', gender: 'm', topics: ['communication'],
      examples: [
        x('Ton ____ a doublé !', 'vocabulaire', 'O seu vocabulário dobrou!', 'pc'),
        x('Un ____ riche ouvre des portes.', 'vocabulaire', 'Um vocabulário rico abre portas.'),
        x('Je note le ____ dans un cahier bleu.', 'vocabulaire', 'Anoto o vocabulário num caderno azul.'),
      ],
      explanation: {
        lead: '**-aire** = "-ário": **vocabulaire**, **dictionnaire**, **anniversaire**.',
        blocks: [
          block('-aire', 'Troca pronta.', [
            ['un diction**naire**', 'um dicionário'],
          ]),
        ],
      },
    }),
    s('conversation', 'noun', {
      definition: 'échange de paroles entre des personnes',
      definitionPt: 'troca de palavras entre pessoas',
      translationPt: 'conversa', english: 'conversation', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ dure depuis le thé.', 'conversation', 'A conversa dura desde o chá.'),
        x('On a eu une longue ____.', 'conversation', 'A gente teve uma longa conversa.', 'pc'),
        x('Ses ____ finissent en chanson.', 'conversations', 'As conversas dela terminam em canção.'),
      ],
      explanation: {
        lead: 'Puxar conversa: **engager la conversation**.',
        blocks: [
          block('Puxar conversa', 'No trem.', [
            ['**engager** la conversation', 'puxar conversa'],
          ]),
        ],
      },
    }),
    s('bavardage', 'noun', {
      definition: 'conversation sans importance',
      definitionPt: 'conversa sem importância',
      translationPt: 'bate-papo, tagarelice', english: 'chatter', gender: 'm', topics: ['communication'],
      examples: [
        x('Assez de ____, on embarque !', 'bavardage', 'Chega de bate-papo, vamos embarcar!'),
        x('Leur ____ me berce.', 'bavardage', 'A tagarelice deles me embala.'),
        x('Trop de ____, dit le professeur.', 'bavardages', 'Conversa demais, diz o professor.'),
      ],
      explanation: {
        lead: 'Do verbo **bavarder**, de Marrakech. No boletim escolar, sempre no plural.',
        blocks: [
          block('No boletim', 'Clássico.', [
            ['**bavardages** en classe', 'conversas em aula'],
          ]),
        ],
      },
    }),
    s('prononciation', 'noun', {
      definition: 'façon de dire les sons',
      definitionPt: 'jeito de dizer os sons',
      translationPt: 'pronúncia', english: 'pronunciation', gender: 'f', topics: ['communication'],
      examples: [
        x('Ta ____ est claire.', 'prononciation', 'A sua pronúncia é clara.'),
        x('La ____ de ce mot est difficile.', 'prononciation', 'A pronúncia desta palavra é difícil.'),
        x('Deux ____ sont possibles.', 'prononciations', 'Duas pronúncias são possíveis.'),
      ],
      explanation: {
        lead: 'Cuidado: **prononcer**, mas **prononciation**, sem o segundo "on" que muita gente põe.',
        blocks: [
          block('O verbo', 'Para perguntar.', [
            ['ça se **prononce** comment ?', 'como se pronuncia?'],
          ]),
        ],
      },
    }),
    s('fluide', 'adjective', {
      definition: 'qui coule facilement, sans arrêt',
      definitionPt: 'que corre facilmente, sem parar',
      translationPt: 'fluido', english: 'smooth', topics: ['descriptions', 'communication'],
      examples: [
        x('Ton français est plus ____.', 'fluide', 'O seu francês está mais fluido.'),
        x('La circulation est ____, quel miracle !', 'fluide', 'O trânsito está fluido, que milagre!'),
        x('Des gestes ____ versent le thé.', 'fluides', 'Gestos fluidos servem o chá.'),
      ],
      explanation: {
        lead: 'Fluente se diz de outro jeito: **parler couramment**.',
        blocks: [
          block('Fluente', 'Não use "fluide" para gente.', [
            ['je parle **couramment**', 'falo fluentemente'],
          ]),
        ],
      },
    }),
    s('couramment', 'adverb', {
      definition: 'sans difficulté, pour une langue ; aussi, souvent',
      definitionPt: 'sem dificuldade, para uma língua; também, com frequência',
      translationPt: 'fluentemente', english: 'fluently', topics: ['communication'],
      examples: [
        x("Elle parle ____ l'arabe.", 'couramment', 'Ela fala árabe fluentemente.', 'p', { wrong: ['dorénavant', 'jadis', 'brusquement'] }),
        x('Un jour, tu parleras ____ !', 'couramment', 'Um dia, você vai falar fluentemente!', 'f', { wrong: ['jadis', 'récemment', 'violemment'] }),
        x("Ce mot s'emploie ____.", 'couramment', 'Esta palavra é usada com frequência.', 'p', { wrong: ['jadis', 'violemment', 'récemment'] }),
      ],
      explanation: {
        lead: 'De **courant**: a língua que corre. Dois "m", som "amã".',
        blocks: [
          block('No currículo', 'A escada das línguas.', [
            ['**courant**, **bilingue**', 'fluente, bilíngue'],
          ]),
        ],
      },
    }),
    s('poésie', 'noun', {
      definition: 'art des vers ; aussi, beauté',
      definitionPt: 'arte dos versos; também, beleza',
      translationPt: 'poesia', english: 'poetry', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ est écrite sur les murs.', 'poésie', 'A poesia está escrita nas paredes.'),
        x('Il apprend une ____ par cœur.', 'poésie', 'Ele aprende um poema de cor.'),
        x('Quelle ____, ce bleu !', 'poésie', 'Que poesia, este azul!'),
      ],
      explanation: {
        lead: '**La poésie** é a arte; na escola, também o poema. Fora dela: **un poème**.',
        blocks: [
          block('O texto', 'Masculino em francês também.', [
            ['un **poème** de Prévert', 'um poema de Prévert'],
          ]),
        ],
      },
    }),
    s('poète', 'noun', {
      definition: 'personne qui écrit des vers',
      definitionPt: 'pessoa que escreve versos',
      translationPt: 'poeta', english: 'poet', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Un ____ vivait dans cette rue.', 'poète', 'Um poeta vivia nesta rua.', 'im'),
        x('Cette ____ lit en arabe et en français.', 'poète', 'Esta poeta lê em árabe e em francês.'),
        x('Les ____ boivent trop de café.', 'poètes', 'Os poetas bebem café demais.'),
      ],
      explanation: {
        lead: '**Un** ou **une poète**. **Poétesse** existe, mas anda saindo de moda.',
        blocks: [
          block('Com os pés na lua', 'De quem sonha.', [
            ["c'est un **poète**", 'é um sonhador'],
          ]),
        ],
      },
    }),
    s('azur', 'noun', {
      definition: 'bleu clair du ciel ou de la mer',
      definitionPt: 'azul-claro do céu ou do mar',
      translationPt: 'azul-celeste', english: 'azure', gender: 'm', topics: ['nature', 'descriptions'],
      examples: [
        x("Le ciel est d'____.", 'azur', 'O céu está azul-celeste.'),
        x("Des portes couleur d'____.", 'azur', 'Portas da cor do céu.'),
        x("L'____ de la mer me manquera.", 'azur', 'O azul do mar vai me fazer falta.', 'f'),
      ],
      explanation: {
        lead: 'Palavra de poeta, e de uma costa famosa entre Nice e Cannes.',
        blocks: [
          block('A costa', 'O sul chique.', [
            ["la Côte d'**Azur**", 'a Riviera Francesa'],
          ]),
        ],
      },
    }),
    s('éclatant', 'adjective', {
      definition: 'très brillant ou très vif',
      definitionPt: 'muito brilhante ou muito vivo',
      translationPt: 'brilhante, radiante', english: 'dazzling', topics: ['descriptions'],
      antonym: ['terne', 'sem brilho'],
      examples: [
        x("Les murs sont d'un blanc ____.", 'éclatant', 'As paredes são de um branco radiante.'),
        x('Elle a un sourire ____.', 'éclatant', 'Ela tem um sorriso radiante.'),
        x("C'est une victoire ____.", 'éclatante', 'É uma vitória brilhante.'),
      ],
      explanation: {
        lead: 'Do verbo **éclater**, "estourar": branco que explode.',
        blocks: [
          block('Estourar', 'De rir ou de verdade.', [
            ['**éclater** de rire', 'cair na gargalhada'],
          ]),
        ],
      },
    }),
    s('blanchi', 'adjective', {
      definition: 'devenu blanc, ou peint en blanc',
      definitionPt: 'que ficou branco, ou pintado de branco',
      translationPt: 'embranquecido, caiado', english: 'whitewashed', topics: ['descriptions'],
      examples: [
        x('Des murs ____ sous le soleil.', 'blanchis', 'Paredes caiadas debaixo do sol.'),
        x('Ses cheveux ____ lui vont bien.', 'blanchis', 'O cabelo embranquecido lhe cai bem.'),
        x('La façade ____ fait mal aux yeux.', 'blanchie', 'A fachada caiada faz doer os olhos.'),
      ],
      explanation: {
        lead: 'De **blanchir**, "ficar branco". Dinheiro sujo também se **blanchit**!',
        blocks: [
          block('Lavar dinheiro', 'O crime.', [
            ["**blanchir** de l'argent", 'lavar dinheiro'],
          ]),
        ],
      },
    }),
    s('fleuri', 'adjective', {
      definition: 'couvert de fleurs',
      definitionPt: 'coberto de flores',
      translationPt: 'florido', english: 'in bloom', topics: ['descriptions', 'nature'],
      examples: [
        x('Une fenêtre ____ nous sourit.', 'fleurie', 'Uma janela florida sorri para nós.'),
        x('Le balcon est tout ____.', 'fleuri', 'A sacada está toda florida.'),
        x('Elle porte des robes ____.', 'fleuries', 'Ela usa vestidos floridos.'),
      ],
      explanation: {
        lead: 'Vilarejo com placa de florzinhas na França é **village fleuri**.',
        blocks: [
          block('Boca suja', 'Linguagem "florida".', [
            ['un langage **fleuri**', 'uma linguagem cheia de palavrões'],
          ]),
        ],
      },
    }),
    s('pittoresque', 'adjective', {
      definition: "si joli qu'on veut le peindre",
      definitionPt: 'tão bonito que dá vontade de pintar',
      translationPt: 'pitoresco', english: 'picturesque', topics: ['descriptions', 'places'],
      examples: [
        x("C'est la rue la plus ____ du pays.", 'pittoresque', 'É a rua mais pitoresca do país.'),
        x('Un village ____ au-dessus de la mer.', 'pittoresque', 'Um vilarejo pitoresco acima do mar.'),
        x('Il a des amis ____.', 'pittoresques', 'Ele tem amigos pitorescos.'),
      ],
      explanation: {
        lead: 'Palavra de cartão-postal. Igual nos dois gêneros.',
        blocks: [
          block('No cartão', 'Para a família.', [
            ['une **carte** postale', 'um cartão-postal'],
          ]),
        ],
      },
    }),
    s('nostalgie', 'noun', {
      definition: 'tristesse douce quand on pense au passé',
      definitionPt: 'tristeza doce quando se pensa no passado',
      translationPt: 'nostalgia', english: 'nostalgia', gender: 'f', topics: ['feelings'],
      examples: [
        x("J'ai déjà la ____ de l'Afrique.", 'nostalgie', 'Já estou com saudade da África.'),
        x('Cette chanson est pleine de ____.', 'nostalgie', 'Esta canção é cheia de nostalgia.'),
        x('La ____ a un parfum de jasmin.', 'nostalgie', 'A nostalgia tem perfume de jasmim.'),
      ],
      explanation: {
        lead: 'O mais perto de "saudade" que o francês chega. O Zafy guardou a palavra original!',
        blocks: [
          block('Saudade de alguém', 'O verbo ao contrário.', [
            ['tu me **manques**', 'estou com saudade de você'],
          ]),
        ],
      },
    }),
    s('satisfait', 'adjective', {
      definition: 'content du résultat',
      definitionPt: 'contente com o resultado',
      translationPt: 'satisfeito', english: 'satisfied', topics: ['feelings'],
      antonym: ['déçu', 'decepcionado'],
      examples: [
        x('Je suis ____ de mon travail.', 'satisfait', 'Estou satisfeito com o meu trabalho.'),
        x('Elle est ____ de sa nouvelle porte.', 'satisfaite', 'Ela está satisfeita com a porta nova.'),
        x('Des clients ____ reviennent.', 'satisfaits', 'Clientes satisfeitos voltam.'),
      ],
      explanation: {
        lead: 'Pede **de**: **satisfait de**. No feminino, o "t" se ouve.',
        blocks: [
          block('Na loja', 'A promessa.', [
            ['**satisfait** ou remboursé', 'satisfação garantida ou seu dinheiro de volta'],
          ]),
        ],
      },
    }),
    s('bilingue', 'adjective', {
      definition: 'qui parle deux langues',
      definitionPt: 'que fala duas línguas',
      translationPt: 'bilíngue', english: 'bilingual', topics: ['communication', 'descriptions'],
      examples: [
        x('Tante Zohra est ____.', 'bilingue', 'A Tante Zohra é bilíngue.'),
        x('Un dictionnaire ____ tient dans ma poche.', 'bilingue', 'Um dicionário bilíngue cabe no meu bolso.'),
        x('Des enfants ____ traduisent pour leurs parents.', 'bilingues', 'Crianças bilíngues traduzem para os pais.'),
      ],
      explanation: {
        lead: 'Dois **bi-**, três **tri-**: **trilingue**. E quem estuda três... é você.',
        blocks: [
          block('Quantas línguas?', 'Suba a escada.', [
            ['**tri**lingue, **poly**glotte', 'trilíngue, poliglota'],
          ]),
        ],
      },
    }),
    s('final', 'adjective', {
      definition: 'dernier, à la fin',
      definitionPt: 'último, no fim',
      translationPt: 'final', english: 'final', topics: ['time', 'descriptions'],
      examples: [
        x("C'est l'épreuve ____ du B1 !", 'finale', 'É a prova final do B1!'),
        x("Le point ____, c'est pour plus tard.", 'final', 'O ponto final fica para mais tarde.'),
        x('Voici les résultats ____.', 'finals', 'Aqui estão os resultados finais.'),
      ],
      explanation: {
        lead: 'Plural **finals** (ou **finaux**). O jogo decisivo: **la finale**.',
        blocks: [
          block('O jogo', 'Feminino, com "-e".', [
            ['la **finale** de la Coupe du monde', 'a final da Copa do Mundo'],
          ]),
        ],
      },
    }),
    s('reconnaissant', 'adjective', {
      definition: 'qui veut dire merci',
      definitionPt: 'que quer dizer obrigado',
      translationPt: 'grato, agradecido', english: 'grateful', topics: ['feelings'],
      antonym: ['ingrat', 'ingrato'],
      examples: [
        x('Je vous suis très ____.', 'reconnaissant', 'Sou muito grato a vocês.'),
        x('Elle est ____ envers ses professeurs.', 'reconnaissante', 'Ela é grata aos seus professores.'),
        x('Des voyageurs ____ laissent un mot.', 'reconnaissants', 'Viajantes agradecidos deixam um bilhete.'),
      ],
      explanation: {
        lead: 'De **reconnaître**, "reconhecer": quem agradece reconhece.',
        blocks: [
          block('Em carta', 'Fórmula útil.', [
            ['je vous serais **reconnaissant** de...', 'eu ficaria grato se...'],
          ]),
        ],
      },
    }),
    s('impatient', 'adjective', {
      definition: "qui n'aime pas attendre",
      definitionPt: 'que não gosta de esperar',
      translationPt: 'impaciente, ansioso', english: 'impatient', topics: ['feelings'],
      antonym: ['patient', 'paciente'],
      examples: [
        x("Je suis ____ de voir l'Europe !", 'impatient', 'Estou ansioso para ver a Europa!'),
        x('Ne sois pas si ____.', 'impatiente', 'Não seja tão impaciente.', 'i'),
        x('Les passagers ____ font la queue.', 'impatients', 'Os passageiros impacientes fazem fila.'),
      ],
      explanation: {
        lead: 'Bom ou ruim: **impatient de** + infinitivo é "ansioso para".',
        blocks: [
          block('Mal posso esperar', 'A frase falada.', [
            ["j'ai **hâte** !", 'mal posso esperar!'],
          ]),
        ],
      },
    }),
    s('réfléchi', 'adjective', {
      definition: "qui pense avant d'agir",
      definitionPt: 'que pensa antes de agir',
      translationPt: 'ponderado, sensato', english: 'thoughtful', topics: ['descriptions', 'people'],
      antonym: ['impulsif', 'impulsivo'],
      examples: [
        x("C'est une décision ____.", 'réfléchie', 'É uma decisão pensada.'),
        x('Il est devenu plus ____.', 'réfléchi', 'Ele ficou mais ponderado.', 'pc'),
        x('Des gens ____ parlent peu.', 'réfléchis', 'Pessoas ponderadas falam pouco.'),
      ],
      explanation: {
        lead: 'Do verbo **réfléchir**. Na gramática: **verbe réfléchi**, o do "se".',
        blocks: [
          block('Pensando bem', 'Muda de ideia.', [
            ['tout bien **réfléchi**', 'pensando bem'],
          ]),
        ],
      },
    }),
    s('épreuve', 'noun', {
      definition: 'examen, ou moment difficile',
      definitionPt: 'exame, ou momento difícil',
      translationPt: 'prova, provação', english: 'test, ordeal', gender: 'f', topics: ['work', 'feelings'],
      examples: [
        x("La dernière ____ t'attend au port.", 'épreuve', 'A última prova espera você no porto.'),
        x('Ils ont surmonté cette ____ ensemble.', 'épreuve', 'Eles superaram esta provação juntos.', 'pc'),
        x('Les ____ commencent à neuf heures.', 'épreuves', 'As provas começam às nove.'),
      ],
      explanation: {
        lead: 'Prova de crime é **une preuve**, sem "é-". Prova de escola, também **un contrôle**.',
        blocks: [
          block('Prova ou prova', 'Escola ou polícia.', [
            ['une **épreuve**', 'uma prova (exame)'],
            ['une **preuve**', 'uma prova (evidência)'],
          ]),
        ],
      },
    }),
    s('embarquement', 'noun', {
      definition: "moment où l'on monte dans un bateau ou un avion",
      definitionPt: 'momento em que se sobe num barco ou avião',
      translationPt: 'embarque', english: 'boarding', gender: 'm', topics: ['transport'],
      examples: [
        x("L'____ commence dans une heure.", 'embarquement', 'O embarque começa em uma hora.'),
        x("Porte d'____ numéro cinq.", 'embarquement', 'Portão de embarque número cinco.'),
        x('Tous les ____ sont en retard.', 'embarquements', 'Todos os embarques estão atrasados.'),
      ],
      explanation: {
        lead: 'Dentro está **barque**, o botinho de Ganvié.',
        blocks: [
          block('No bolso', 'Não perca!', [
            ["la carte d'**embarquement**", 'o cartão de embarque'],
          ]),
        ],
      },
    }),
    s('traversée', 'noun', {
      definition: "voyage d'un bord de mer à l'autre",
      definitionPt: 'viagem de uma margem do mar à outra',
      translationPt: 'travessia', english: 'crossing', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ dure une nuit.', 'traversée', 'A travessia dura uma noite.'),
        x("Pendant la ____, on ne voit que l'eau.", 'traversée', 'Durante a travessia, só se vê água.'),
        x('Combien de ____ déjà ?', 'traversées', 'Quantas travessias já?'),
      ],
      explanation: {
        lead: 'De **traverser**. Passar "uma travessia do deserto" é ter anos difíceis.',
        blocks: [
          block('Fase ruim', 'De artista e político.', [
            ['une **traversée** du désert', 'uma longa fase ruim'],
          ]),
        ],
      },
    }),
    s('suite', 'noun', {
      definition: 'ce qui vient après',
      definitionPt: 'o que vem depois',
      translationPt: 'continuação, sequência', english: 'rest, sequel', gender: 'f', topics: ['time'],
      antonym: ['début', 'começo'],
      examples: [
        x('La ____ du voyage est en Europe.', 'suite', 'A continuação da viagem é na Europa.'),
        x('Vivement la ____ !', 'suite', 'Que venha logo a continuação!'),
        x("Attendez la ____ de l'histoire.", 'suite', 'Esperem a continuação da história.', 'i'),
      ],
      explanation: {
        lead: '**Tout de suite** (já), **et ainsi de suite** (e assim por diante).',
        blocks: [
          block('E assim por diante', 'Fecha qualquer lista.', [
            ['et ainsi de **suite**', 'e assim por diante'],
          ]),
        ],
      },
    }),
    s('présent', 'noun', {
      definition: 'maintenant, entre hier et demain',
      definitionPt: 'agora, entre ontem e amanhã',
      translationPt: 'presente', english: 'present', gender: 'm', topics: ['time'],
      antonym: ['passé', 'passado'],
      examples: [
        x('Vis dans le ____ !', 'présent', 'Viva no presente!', 'i'),
        x('Le ____ sent le café.', 'présent', 'O presente cheira a café.'),
        x("Jusqu'à ____, tout va bien.", 'présent', 'Até agora, tudo vai bem.'),
      ],
      explanation: {
        lead: 'Presente de aniversário é **un cadeau**. **Présent** é o tempo.',
        blocks: [
          block('Dois presentes', 'Relógio ou laço de fita.', [
            ['le **présent**', 'o presente (tempo)'],
            ['un **cadeau**', 'um presente (lembrança)'],
          ]),
        ],
      },
    }),
    s('certain', 'adjective', {
      definition: 'sans aucun doute, sûr',
      definitionPt: 'sem dúvida nenhuma, seguro',
      translationPt: 'certo, seguro', english: 'certain', topics: ['communication', 'descriptions'],
      synonyms: { sûr: 'certo' },
      examples: [
        x('Je suis ____ de revenir.', 'certain', 'Tenho certeza de que vou voltar.'),
        x('Elle en est ____ : tu vas réussir.', 'certaine', 'Ela tem certeza: você vai conseguir.'),
        x("Dans ____ cafés, on lit l'avenir.", 'certains', 'Em certos cafés, lê-se o futuro.'),
      ],
      explanation: {
        lead: 'Ter certeza é **être certain**, "estar certo". Antes do nome: "certos", "alguns".',
        blocks: [
          block('Antes ou depois', 'Muda o sentido.', [
            ['un **certain** charme', 'um certo charme'],
            ['un succès **certain**', 'um sucesso garantido'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Mission accomplie', {
      definition: 'quand un travail important est fini',
      definitionPt: 'Cinquenta cidades, e o micro-ônibus ainda anda.',
      translationPt: 'missão cumprida', english: 'Mission accomplished', topics: ['feelings', 'work'],
      example: { text: 'On a fini le B1, mission ____ !', answer: 'accomplie', wrong: ['accompli', 'compliquée', 'accomplir'], pt: 'A gente terminou o B1, missão cumprida!' },
      explanation: {
        lead: '**Mission** é feminino: **accomplie**, com "-e".',
        blocks: [
          block('Missão impossível', 'O filme.', [
            ['« **Mission** impossible »', '"Missão Impossível"'],
          ]),
        ],
      },
    }),
    p('Tu as fait du chemin', {
      definition: "pour dire que quelqu'un a beaucoup progressé",
      definitionPt: 'Ela lembra do seu primeiro "bonjour".',
      translationPt: 'você já percorreu um longo caminho', english: "You've come a long way", topics: ['communication', 'feelings'],
      example: { text: 'Du « bonjour » au subjonctif, tu as fait du ____ !', answer: 'chemin', wrong: ['chemins', 'cheminée', 'chien'], pt: 'Do "bonjour" ao subjuntivo, você já percorreu um longo caminho!' },
      explanation: {
        lead: 'Caminho na estrada e na vida.',
        blocks: [
          block('Passo a passo', 'O caminho começa.', [
            ['**pas** à pas', 'passo a passo'],
          ]),
        ],
      },
    }),
    p("Je n'en crois pas mes oreilles", {
      definition: 'quand on entend une chose surprenante',
      definitionPt: 'O garçom elogia o seu francês.',
      translationPt: 'não acredito no que estou ouvindo', english: "I can't believe my ears", topics: ['feelings'],
      example: { text: "Il parle français ! Je n'en crois pas mes ____ !", answer: 'oreilles', wrong: ['oreille', 'oreillers', 'abeilles'], pt: 'Ele fala francês! Não acredito no que estou ouvindo!' },
      explanation: {
        lead: "Com os olhos também: **je n'en crois pas mes yeux**.",
        blocks: [
          block('Com os olhos', 'Para o que se vê.', [
            ["je n'en crois pas mes **yeux** !", 'não acredito no que estou vendo!'],
          ]),
        ],
      },
    }),
    p('La boucle est bouclée', {
      definition: 'quand on revient au point de départ',
      definitionPt: 'A flor do terraço é brasileira, como você.',
      translationPt: 'fechou-se o ciclo', english: "We've come full circle", topics: ['time'],
      example: { text: 'Du Brésil au Brésil : la ____ est bouclée.', answer: 'boucle', wrong: ['bouche', 'boucles', 'poule'], pt: 'Do Brasil ao Brasil: fechou-se o ciclo.' },
      explanation: {
        lead: '**Boucle** é fivela, laço, cacho e brinco: tudo o que dá a volta.',
        blocks: [
          block('Coisas redondas', 'A mesma palavra.', [
            ["des **boucles** d'oreilles", 'brincos'],
          ]),
        ],
      },
    }),
    p("Ce n'est qu'un au revoir", {
      definition: "pour consoler quelqu'un avant de partir",
      definitionPt: 'Ela enxuga os olhos com o avental azul.',
      translationPt: 'é só um até logo', english: "It's not goodbye forever", topics: ['greetings', 'feelings'],
      example: { text: "Ne pleure pas, ce n'est qu'un au ____.", answer: 'revoir', wrong: ['voir', 'recevoir', 'reverra'], pt: 'Não chore, é só um até logo.' },
      explanation: {
        lead: 'Título da valsa da despedida, a do Ano-Novo inglês, em francês.',
        blocks: [
          block('A valsa', 'De mãos dadas.', [
            ["**ce n'est que**... = **seulement**", 'é só...'],
          ]),
        ],
      },
    }),
    p("J'ai hâte d'y être", {
      definition: 'quand on attend un moment avec impatience',
      definitionPt: 'O navio apita lá embaixo.',
      translationPt: 'mal posso esperar para chegar lá', english: "I can't wait to be there", topics: ['feelings', 'time'],
      example: { text: "L'Europe demain ! J'ai ____ d'y être !", answer: 'hâte', wrong: ['haute', 'halte', 'tâche'], pt: 'Europa amanhã! Mal posso esperar para chegar lá!' },
      explanation: {
        lead: '**Hâte** tem "h" aspirado: **la hâte**. O "^" guarda o "s" de *haste*.',
        blocks: [
          block('Ansioso para...', 'Com "de" + verbo.', [
            ["j'ai **hâte** de te voir", 'mal posso esperar para ver você'],
          ]),
        ],
      },
    }),
    p('Au plaisir !', {
      definition: 'pour dire au revoir de façon aimable',
      definitionPt: 'O dono do café acena da porta.',
      translationPt: 'até a próxima!', english: 'Until next time!', topics: ['greetings'],
      example: { text: 'Merci pour le thé, et au ____ !', answer: 'plaisir', wrong: ['plaisirs', 'plaire', 'plaisant'], pt: 'Obrigado pelo chá, e até a próxima!' },
      explanation: {
        lead: 'Encurtado de **au plaisir de vous revoir**, "ao prazer de revê-lo".',
        blocks: [
          block('A frase inteira', 'Formal.', [
            ['au **plaisir** de vous revoir', 'será um prazer revê-lo'],
          ]),
        ],
      },
    }),
    p('Tout est bien qui finit bien', {
      definition: 'quand une histoire se termine bien',
      definitionPt: 'Perderam as passagens, acharam as passagens.',
      translationPt: 'tudo está bem quando acaba bem', english: "All's well that ends well", topics: ['time', 'feelings'],
      example: { text: 'Les billets étaient dans la théière : tout est bien qui ____ bien.', answer: 'finit', wrong: ['finir', 'fini', 'finis'], pt: 'As passagens estavam no bule: tudo está bem quando acaba bem.' },
      explanation: {
        lead: 'Shakespeare escreveu, os franceses adotaram.',
        blocks: [
          block('Final feliz', 'Do cinema.', [
            ['une fin **heureuse**', 'um final feliz'],
          ]),
        ],
      },
    }),
    p('Garde le meilleur pour la fin', {
      definition: 'pour dire que la meilleure chose vient en dernier',
      definitionPt: 'Um último bolinho, o de mel, no fundo do prato.',
      translationPt: 'deixe o melhor para o fim', english: 'Save the best for last', topics: ['food', 'time'],
      example: { text: 'Paris ? On garde le ____ pour la fin.', answer: 'meilleur', wrong: ['mieux', 'meilleurs', 'millier'], pt: 'Paris? A gente deixa o melhor para o fim.' },
      explanation: {
        lead: '**Le meilleur** (adjetivo) e **le mieux** (advérbio): aqui é nome, com **meilleur**.',
        blocks: [
          block('Melhor e melhor', 'Coisa ou jeito.', [
            ["c'est le **meilleur** gâteau", 'é o melhor bolo'],
            ['je chante **mieux**', 'canto melhor'],
          ]),
        ],
      },
    }),
    p('En route pour de nouvelles aventures', {
      definition: 'pour partir vers la suite avec enthousiasme',
      definitionPt: 'O motor pega de primeira, coisa rara.',
      translationPt: 'rumo a novas aventuras', english: 'Off to new adventures', topics: ['transport', 'feelings'],
      example: { text: 'Attache ta ceinture : en route pour de nouvelles ____ !', answer: 'aventures', wrong: ['aventure', 'avenues', 'ouvertures'], pt: 'Aperte o cinto: rumo a novas aventuras!' },
      explanation: {
        lead: '**De nouvelles**, e não "des nouvelles": o adjetivo veio antes do nome.',
        blocks: [
          block('"Des" que vira "de"', 'Antes do adjetivo.', [
            ['**de** beaux souvenirs', 'belas lembranças'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('sidi-bou-said-beignets', 'Les bambalonis brûlants', {
      cefr: 'B1',
      summaryPt: 'Na ruela: o bolinho, o açúcar no nariz e o segredo da massa',
      topics: ['food', 'places'],
      dialogue: {
        scene: "Un marchand fait tourner un beignet dans l'huile.",
        scenePt: 'Um vendedor gira um bolinho no óleo.',
        partner: { name: 'Sami, marchand de beignets', icon: '🍩' },
        turns: [
          { speaker: 'them', text: "Attention, il sort de l'huile !", pt: 'Cuidado, acabou de sair do óleo!' },
          { speaker: 'you', text: "Encore un ____, s'il vous plaît.", answer: 'beignet', wrong: ['beignets', 'berger', 'bébé'], pt: 'Mais um bolinho, por favor.' },
          { speaker: 'them', text: 'Encore ? Tu en as déjà mangé deux !', pt: 'Mais um? Você já comeu dois!' },
          { speaker: 'you', text: 'Le premier était pour la photo.', pt: 'O primeiro foi para a foto.', wrong: ['La première était pour la photo.', 'Le premier était par la photo.', 'Le premier étais pour la photo.'] },
          { speaker: 'them', text: 'Et le deuxième ?', pt: 'E o segundo?' },
          { speaker: 'you', text: "Pour le plaisir ! Je l'ai mangé trop vite.", pt: 'Por prazer! Comi rápido demais.', wrong: ["Pour le plaisir ! Je l'ai manger trop vite.", "Pour la plaisir ! Je l'ai mangé trop vite.", "Pour le plaisir ! Je l'ai mangé trop ville."] },
          { speaker: 'them', text: "Celui-ci, c'est pour quoi, alors ?", pt: 'E este é para quê, então?' },
          { speaker: 'you', text: "Pour le bilan ! Trois, c'est la bonne note.", pt: 'Para o balanço! Três é a nota certa.', wrong: ["Pour la bilan ! Trois, c'est la bonne note.", "Pour le bilan ! Trois, c'est le bon note.", "Pour le bilan ! Trois, c'est la bonne notre."] },
          { speaker: 'them', text: 'Ha ha ! Tu as du sucre partout.', pt: 'Ha, ha! Você está todo sujo de açúcar.' },
          { speaker: 'you', text: "J'ai du sucre des ____ sur le nez. Ça se voit ?", answer: 'beignets', wrong: ['beignet', 'bergers', 'bébés'], pt: 'Estou com açúcar dos bolinhos no nariz. Dá para ver?' },
          { speaker: 'them', text: 'Toute la rue le voit. Tiens, une serviette, et bon voyage !', pt: 'A rua toda está vendo. Tome, um guardanapo, e boa viagem!' },
        ],
      },
    }),
    frenchDialogue('sidi-bou-said-porte', 'Repeindre la porte', {
      cefr: 'B1',
      summaryPt: 'Na ladeira: o azul certo, o pincel e a tinta no micro-ônibus',
      topics: ['home', 'descriptions'],
      dialogue: {
        scene: 'Une voisine te demande de tenir son pot de peinture.',
        scenePt: 'Uma vizinha pede que você segure a lata de tinta dela.',
        partner: { name: 'Madame Slim, voisine', icon: '🖌️' },
        turns: [
          { speaker: 'them', text: 'Jeune homme, tenez-moi ça une minute !', pt: 'Rapaz, segure isto um minuto!' },
          { speaker: 'you', text: "Avec plaisir. C'est toujours le même bleu ?", pt: 'Com prazer. É sempre o mesmo azul?', wrong: ["Avec plaisir. C'est toujours la même bleu ?", "Avec plaisir. C'est jamais le même bleu ?", "Avec plaisir. C'est toujours le même blouse ?"] },
          { speaker: 'them', text: "Toujours ! C'est la règle, ici, depuis cent ans.", pt: 'Sempre! É a regra aqui, há cem anos.' },
          { speaker: 'you', text: 'Ils ont ____ toute la rue en blanc. Même vous ?', answer: 'repeint', wrong: ['repeindre', 'repeins', 'repeignons'], pt: 'Eles pintaram a rua toda de branco. Até a senhora?' },
          { speaker: 'them', text: 'Surtout moi ! À genoux, avec un pinceau de deux centimètres.', pt: 'Principalmente eu! De joelhos, com um pincel de dois centímetros.' },
          { speaker: 'you', text: "Les murs sont d'un blanc ____. C'est magnifique.", answer: 'éclatant', wrong: ['éclatante', 'éclatants', 'écran'], pt: 'As paredes são de um branco radiante. É magnífico.' },
          { speaker: 'them', text: 'Il faut des lunettes de soleil pour habiter ici.', pt: 'É preciso óculos de sol para morar aqui.' },
          { speaker: 'you', text: "Oh non ! J'ai du bleu sur mon bus !", pt: 'Ah, não! Tem azul no meu micro-ônibus!', wrong: ["Oh non ! J'ai du bleu sous mon bus !", 'Oh non ! Je suis du bleu sur mon bus !', "Oh non ! J'ai de bleu sur mon bus !"] },
          { speaker: 'them', text: 'Très joli ! Il est du village, maintenant.', pt: 'Muito bonito! Agora ele é do vilarejo.' },
          { speaker: 'you', text: 'Il faut ____ le bus !', answer: 'repeindre', wrong: ['repeins', 'repeignons', 'repeignez'], pt: 'É preciso repintar o micro-ônibus!' },
          { speaker: 'them', text: "Jaune et bleu ? Jamais ! Laissez la tache, c'est un souvenir.", pt: 'Amarelo e azul? Nunca! Deixe a mancha, é uma lembrança.' },
        ],
      },
    }),
    frenchDialogue('sidi-bou-said-jasmin', 'Le vendeur de jasmin', {
      cefr: 'B1',
      summaryPt: 'No terraço: o raminho atrás da orelha e o que ele quer dizer',
      topics: ['nature', 'communication'],
      dialogue: {
        scene: 'Un vieil homme te tend un petit bouquet blanc.',
        scenePt: 'Um senhor idoso estende a você um buquezinho branco.',
        partner: { name: 'Am Hédi, vendeur de jasmin', icon: '🌼' },
        turns: [
          { speaker: 'them', text: 'Un machmoum, mon fils ? Sens-moi ça.', pt: 'Um machmoum, meu filho? Sinta só este cheiro.' },
          { speaker: 'you', text: 'Quel parfum ! Il se porte comment ?', pt: 'Que perfume! Como se usa?', wrong: ['Quelle parfum ! Il se porte comment ?', 'Quel parfum ! Il se porte combien ?', 'Quel parfum ! Il se porter comment ?'] },
          { speaker: 'them', text: "Derrière l'oreille. Mais attention au côté !", pt: 'Atrás da orelha. Mas cuidado com o lado!' },
          { speaker: 'you', text: 'Pourquoi ? Il y a un secret ?', pt: 'Por quê? Tem um segredo?', wrong: ['Parce que ? Il y a un secret ?', 'Pourquoi ? Il y a une secrète ?', 'Pourquoi ? Il a un secret ?'] },
          { speaker: 'them', text: "À droite, tu es pris. À gauche, tu cherches l'amour !", pt: 'À direita, você é comprometido. À esquerda, está procurando amor!' },
          { speaker: 'you', text: "Et sur le nez, c'est quoi ?", pt: 'E no nariz, o que é?', wrong: ["Et sur la nez, c'est quoi ?", "Et sur le né, c'est quoi ?", "Et sous le nez, c'est qui ?"] },
          { speaker: 'them', text: 'Sur le nez, tu es un touriste ! Ha ha !', pt: 'No nariz, você é turista! Ha, ha!' },
          { speaker: 'you', text: "Ces ____ s'ouvrent le soir. C'est vrai ?", answer: 'jasmins', wrong: ['jasmin', 'jardins', 'jambes'], pt: 'Estes jasmins se abrem à noite. É verdade?' },
          { speaker: 'them', text: "Vrai. Je les cueille à l'aube, fermés, et ils s'ouvrent pour vous.", pt: 'É. Eu os colho ao amanhecer, fechados, e eles se abrem para vocês.' },
          { speaker: 'you', text: 'Vous parlez comme un poète.', pt: 'O senhor fala como um poeta.', wrong: ['Vous parlez comment un poète.', 'Vous parler comme un poète.', 'Vous parlez comme un poésie.'] },
          { speaker: 'them', text: "Le poète, c'est la fleur. Moi, je fais la livraison.", pt: 'O poeta é a flor. Eu só faço a entrega.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Tante Zohra t'invite à sa table et fait le bilan de ton voyage.",
      scenePt: 'A Tante Zohra convida você para a mesa dela e faz o balanço da sua viagem.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Assieds-toi, mon petit. Raconte-moi tout, depuis le début.', pt: 'Sente-se, meu pequeno. Me conte tudo, desde o começo.' },
        { speaker: 'you', text: 'Tout ? Comment ____ cinquante villes ?', answer: 'résumer', wrong: ['résumions', 'résument', 'résume'], pt: 'Tudo? Como resumir cinquenta cidades?' },
        { speaker: 'them', text: "Par une ville que tu n'as pas aimée.", pt: 'Por uma cidade de que você não gostou.' },
        { speaker: 'you', text: 'Aucune ! Mais au lac Assal, mes chaussures ont fondu.', pt: 'Nenhuma! Mas no lago Assal, os meus sapatos derreteram.', wrong: ['Aucun ! Mais au lac Assal, mes chaussures ont fondu.', 'Aucune ! Mais au lac Assal, mes chaussures ont fondre.', 'Aucune ! Mais à le lac Assal, mes chaussures sont fondu.'] },
        { speaker: 'them', text: 'Ha ha ! Et la plus belle rencontre ?', pt: 'Ha, ha! E o encontro mais bonito?' },
        { speaker: 'you', text: 'Un lion qui avait peur de moi.', pt: 'Um leão que tinha medo de mim.', wrong: ['Un lion que avait peur de moi.', 'Une lion qui avait peur de moi.', 'Un lion qui avait peur de je.'] },
        { speaker: 'them', text: 'Un lion ! Et ton français, tu te souviens de ton premier mot ?', pt: 'Um leão! E o seu francês, lembra da sua primeira palavra?' },
        { speaker: 'you', text: "« Bonjour ». Je l'ai dit à une chaise.", pt: '"Bonjour". Eu disse a uma cadeira.', wrong: ['« Bonjour ». Je le dit à une chaise.', "« Bonjour ». Je l'ai dit à une chose de chaise.", "« Bonjour ». Je l'ai dire à une chaise."] },
        { speaker: 'them', text: 'À une chaise ! Et maintenant, tu me fais rire. Quel chemin !', pt: 'A uma cadeira! E agora, você me faz rir. Que caminho!' },
        { speaker: 'you', text: "Et mon accent ? Il s'entend encore ?", pt: 'E o meu sotaque? Ainda dá para ouvir?', wrong: ["Et ma accent ? Il s'entend encore ?", "Et mon accident ? Il s'entend encore ?", "Et mon accent ? Il s'attend encore ?"] },
        { speaker: 'them', text: "Bien sûr ! Ne le perds jamais, c'est ta maison de poche.", pt: 'Claro! Nunca o perca, é a sua casa de bolso.' },
        { speaker: 'you', text: "Encore un ____, s'il vous plaît.", answer: 'beignet', wrong: ['beignets', 'berger', 'bébé'], pt: 'Mais um bolinho, por favor.' },
        { speaker: 'them', text: "Prends, prends ! Tu l'as mérité, ville après ville.", pt: 'Pegue, pegue! Você mereceu, cidade por cidade.' },
        { speaker: 'you', text: "La ____ regarde tout le golfe. On voit déjà l'Europe ?", answer: 'terrasse', wrong: ['terrasses', 'terre', 'terrain'], pt: 'O terraço dá para o golfo inteiro. Já dá para ver a Europa?' },
        { speaker: 'them', text: "Pas encore. Mais les jours clairs, on voit bien l'espoir.", pt: 'Ainda não. Mas, nos dias claros, dá para ver bem a esperança.' },
        { speaker: 'you', text: 'Le ____ ne va pas en ligne droite. Le mien fait des zigzags.', answer: 'progrès', wrong: ['projet', 'prière', 'prêtre'], pt: 'O progresso não anda em linha reta. O meu anda em zigue-zague.' },
        { speaker: 'them', text: "Comme toutes les belles routes ! Et maintenant, qu'est-ce que tu veux ?", pt: 'Como todas as belas estradas! E agora, o que você quer?' },
        { speaker: 'you', text: 'Voir Paris, et tout comprendre !', pt: 'Ver Paris e entender tudo!', wrong: ['Voir Paris, et tout comprends !', 'Voire Paris, et toute comprendre !', 'Vois Paris, et tous comprendre !'] },
        { speaker: 'them', text: 'Tout comprendre ? Même les Parisiens ne se comprennent pas !', pt: 'Entender tudo? Nem os parisienses se entendem!' },
      ],
    },
    {
      scene: 'Tante Zohra lit ton avenir dans le café, et son café est très bavard.',
      scenePt: 'A Tante Zohra lê o seu futuro no café, e o café dela é muito tagarela.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Bois, laisse un peu au fond, et retourne la tasse.', pt: 'Beba, deixe um pouco no fundo e vire a xícara.' },
        { speaker: 'you', text: "Voilà. Qu'est-ce que tu vois ?", pt: 'Pronto. O que você está vendo?', wrong: ["Voilà. Qu'est-ce qui tu vois ?", "Voilà. Qu'est-ce que tu voir ?", "Voilà. Qu'est-ce que tu voix ?"] },
        { speaker: 'them', text: "Attends... Je vois de l'eau. Beaucoup d'eau.", pt: 'Espere... Vejo água. Muita água.' },
        { speaker: 'you', text: "La ____ dure une nuit. C'est facile !", answer: 'traversée', wrong: ['traversées', 'tresse', 'traître'], pt: 'A travessia dura uma noite. É fácil!' },
        { speaker: 'them', text: 'Chut ! Je vois aussi un volcan, de la neige et un fromage.', pt: 'Psiu! Vejo também um vulcão, neve e um queijo.' },
        { speaker: 'you', text: 'Un fromage ? Grand comment ?', pt: 'Um queijo? De que tamanho?', wrong: ['Une fromage ? Grand comment ?', 'Un fromage ? Grand combien ?', 'Un fromage ? Grande comment ?'] },
        { speaker: 'them', text: 'Grand comme une roue. Et une tour en fer, tout au bout.', pt: 'Do tamanho de uma roda. E uma torre de ferro, bem no fim.' },
        { speaker: 'you', text: 'La tour Eiffel ! Et qui est avec moi ?', pt: 'A Torre Eiffel! E quem está comigo?', wrong: ['Le tour Eiffel ! Et qui est avec moi ?', 'La tour Eiffel ! Et qui a avec moi ?', 'La tour Eiffel ! Et que est avec moi ?'] },
        { speaker: 'them', text: 'Quatre hommes avec des chapeaux à plumes. Bizarre.', pt: 'Quatro homens com chapéus de plumas. Esquisito.' },
        { speaker: 'you', text: "La dernière ____ t'attend au port. C'est écrit, ça aussi ?", answer: 'épreuve', wrong: ['épreuves', 'preuve', 'époque'], pt: 'A última prova espera você no porto. Isso também está escrito?' },
        { speaker: 'them', text: 'Oui, en petit, à côté du sucre.', pt: 'Está, em letra miúda, ao lado do açúcar.' },
        { speaker: 'you', text: 'Je vais réussir ?', pt: 'Eu vou conseguir?', wrong: ['Je vais réussis ?', 'Je vais réussir-moi ?', 'Je va réussir ?'] },
        { speaker: 'them', text: 'Le café ne répond pas à ça. Moi, si : oui !', pt: 'Isso o café não responde. Eu, sim: vai!' },
        { speaker: 'you', text: 'Merci ! Je préfère ta réponse au café.', pt: 'Obrigado! Prefiro a sua resposta à do café.', wrong: ['Merci ! Je préférer ta réponse au café.', 'Merci ! Je préfère ton réponse au café.', 'Merci ! Je préfère ta répondre au café.'] },
        { speaker: 'them', text: "Et maintenant, lave la tasse. L'avenir, ça tache.", pt: 'E agora, lave a xícara. O futuro mancha.' },
        { speaker: 'you', text: 'Et toi, tu lis ton avenir aussi ?', pt: 'E você, também lê o seu futuro?', wrong: ['Et toi, tu lit ton avenir aussi ?', 'Et toi, tu lis ta avenir aussi ?', 'Et tu, toi lis ton avenir aussi ?'] },
        { speaker: 'them', text: 'Le mien dit toujours la même chose : « Encore un café ! »', pt: 'O meu diz sempre a mesma coisa: "Mais um café!"' },
        { speaker: 'you', text: 'Ses ____ finissent en chanson. Tu chantes ?', answer: 'conversations', wrong: ['conversation', 'constructions', 'collections'], pt: 'As conversas dela terminam em canção. Você canta?' },
        { speaker: 'them', text: 'Seulement quand le café est bon. Écoute...', pt: 'Só quando o café está bom. Escute...' },
      ],
    },
    {
      scene: 'Le ferry siffle, et Tante Zohra te fait ses adieux.',
      scenePt: 'O ferry apita, e a Tante Zohra se despede de você.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Déjà huit heures... Tu as tes billets ?', pt: 'Já são oito horas... Está com as passagens?' },
        { speaker: 'you', text: 'Mes billets ! Ils étaient sur la table !', pt: 'As minhas passagens! Estavam na mesa!', wrong: ['Mes billets ! Ils était sur la table !', 'Mes billets ! Elles étaient sur la table !', 'Mon billets ! Ils étaient sur la table !'] },
        { speaker: 'them', text: 'Regarde dans la théière. Mon chat range tout là-dedans.', pt: 'Olhe no bule. O meu gato guarda tudo lá dentro.' },
        { speaker: 'you', text: 'Les voilà ! Ils sentent la menthe.', pt: 'Aqui estão! Estão com cheiro de hortelã.', wrong: ['Les voilà ! Ils sent la menthe.', 'Leurs voilà ! Ils sentent la menthe.', 'Les voilà ! Ils sentent le menthe.'] },
        { speaker: 'them', text: 'Tiens, des amandes pour la route, et un pot de bleu.', pt: 'Tome, amêndoas para a viagem, e uma lata de azul.' },
        { speaker: 'you', text: 'Merci pour tout. Le thé, les histoires, le café...', pt: 'Obrigado por tudo. O chá, as histórias, o café...', wrong: ['Merci par tout. Le thé, les histoires, le café...', 'Merci pour tous. Le thé, les histoire, le café...', 'Merci pour tout. La thé, les histoires, le café...'] },
        { speaker: 'them', text: 'Pas de grands mots, je vais pleurer dans mon tablier.', pt: 'Nada de palavras bonitas, vou chorar no meu avental.' },
        { speaker: 'you', text: "Ce n'est pas un ____.", answer: 'adieu', wrong: ['adieux', 'dieu', 'adresse'], pt: 'Não é um adeus.' },
        { speaker: 'them', text: "Non. C'est une virgule. Tu écriras la suite là-bas.", pt: 'Não. É uma vírgula. Você vai escrever a continuação lá.' },
        { speaker: 'you', text: "J'ai déjà la ____ de l'Afrique. Et de tes beignets.", answer: 'nostalgie', wrong: ['nostalgies', 'nomade', 'noix'], pt: 'Já estou com saudade da África. E dos seus bolinhos.' },
        { speaker: 'them', text: 'Emporte-la avec toi, elle ne prend pas de place.', pt: 'Leve-a com você, ela não ocupa espaço.' },
        { speaker: 'you', text: "Je t'enverrai une carte de Paris.", pt: 'Vou mandar um cartão de Paris para você.', wrong: ['Je te enverrai une carte de Paris.', "Je t'enverrai un carte de Paris.", "Je t'envoyer une carte de Paris."] },
        { speaker: 'them', text: 'Avec la tour, et sans fautes ! Promis ?', pt: 'Com a torre, e sem erros! Promete?' },
        { speaker: 'you', text: 'Promis ! Une ____ est une dette.', answer: 'promesse', wrong: ['promesses', 'professeur', 'princesse'], pt: 'Prometo! Promessa é dívida.' },
        { speaker: 'them', text: "File ! Et dis bonjour à l'Europe, de la part de l'Afrique.", pt: 'Corra! E dê um bom-dia à Europa, da parte da África.' },
        { speaker: 'you', text: 'Au revoir, Tante Zohra ! Garde-moi un beignet !', pt: 'Tchau, Tante Zohra! Guarde um bolinho para mim!', wrong: ['Au revoir, Tante Zohra ! Garde-me un beignet !', 'Au revoir, Tante Zohra ! Garder-moi un beignet !', 'Au revoir, Tante Zohra ! Regarde-moi un beignet !'] },
        { speaker: 'them', text: 'Deux ! Le deuxième sera pour la photo.', pt: 'Dois! O segundo vai ser para a foto.' },
        { speaker: 'you', text: 'Attache ta ceinture : en route pour de nouvelles ____ !', answer: 'aventures', wrong: ['aventure', 'avenues', 'ouvertures'], pt: 'Aperte o cinto: rumo a novas aventuras!' },
        { speaker: 'them', text: "Et n'oublie pas : ici, la porte est bleue, et toujours ouverte.", pt: 'E não se esqueça: aqui, a porta é azul e está sempre aberta.' },
      ],
    },
  ],
}
