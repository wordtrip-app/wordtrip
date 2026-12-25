import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 10: Natal. Parties and friends: singing, dancing, invitations, football, the days of the
// weekend, and the small words that give a conversation its rhythm.

const s = frenchSense('A1')

export const phase10: Phase = {
  id: 'fr:a1:10',
  number: 10,
  cefr: 'A1',
  city: 'Natal',
  region: 'RN',
  arrival: 'Buggy na duna, forró na praça e aniversário na areia. Em Natal você convida, canta, dança e solta o primeiro "d\'accord" sem pensar.',
  senses: [
    s('danser', 'verb', {
      definition: 'bouger son corps sur la musique',
      definitionPt: 'mover o corpo no ritmo da música',
      translationPt: 'dançar', english: 'to dance', topics: ['hobbies', 'actions'],
      examples: [
        x('Tu ____ avec moi ?', 'danses', 'Você dança comigo?'),
        x("Ils ont ____ jusqu'à minuit.", 'dansé', 'Eles dançaram até meia-noite.', 'pc'),
        x('Ma tante ____ très bien le forró.', 'danse', 'Minha tia dança forró muito bem.'),
      ],
      explanation: {
        lead: '**Danser** é "dançar". O **"an"** soa pelo nariz e o **"s"** soa "ss".',
        blocks: [
          block('Dançar um ritmo', 'O francês põe o artigo.', [
            ['**danser le** tango', 'dançar tango'],
          ]),
          block('O bailarino', 'A profissão vem do verbo.', [
            ['un **danseur**', 'um dançarino'],
            ['une **danseuse**', 'uma dançarina'],
          ]),
        ],
      },
    }),
    s('chanter', 'verb', {
      definition: 'faire de la musique avec sa voix',
      definitionPt: 'fazer música com a voz',
      translationPt: 'cantar', english: 'to sing', topics: ['hobbies', 'actions'],
      examples: [
        x('Elle ____ sous la douche.', 'chante', 'Ela canta no chuveiro.'),
        x('On va ____ pour ton anniversaire.', 'chanter', 'A gente vai cantar no seu aniversário.', 'inf'),
        x("Les oiseaux ____ à l'aube.", 'chantent', 'Os pássaros cantam ao amanhecer.'),
      ],
      explanation: {
        lead: '**Chanter** é "cantar". Onde o português tem "ca", o francês muitas vezes tem **"cha"**.',
        blocks: [
          block('O truque do "ca"', 'Funciona em muitas palavras.', [
            ['**cha**nter', 'cantar'],
            ['**cha**que', 'cada'],
            ['**cha**mp', 'campo'],
          ]),
          block('Quem canta', 'A pessoa que vive disso.', [
            ['un **chanteur**', 'um cantor'],
            ['une **chanteuse**', 'uma cantora'],
          ]),
        ],
      },
    }),
    s('fêter', 'verb', {
      definition: 'faire quelque chose de spécial pour un grand jour',
      definitionPt: 'fazer algo especial para um grande dia',
      translationPt: 'comemorar', english: 'to celebrate', topics: ['hobbies', 'people'],
      examples: [
        x('On ____ ses trente ans samedi.', 'fête', 'A gente comemora os trinta anos dela no sábado.'),
        x('Ils ____ la victoire dans la rue.', 'fêtent', 'Eles comemoram a vitória na rua.'),
        x('Nous avons ____ Noël à Natal.', 'fêté', 'Nós comemoramos o Natal em Natal.', 'pc'),
      ],
      explanation: {
        lead: '**Fêter** é "comemorar". Vem de **fête** (festa).',
        blocks: [
          block('A festa e o verbo', 'O chapéu continua no lugar do "s".', [
            ['une **fête**', 'uma festa'],
            ['**fêter** son anniversaire', 'comemorar o aniversário'],
          ]),
        ],
      },
    }),
    s('raconter', 'verb', {
      definition: 'dire une histoire avec des mots',
      definitionPt: 'dizer uma história com palavras',
      translationPt: 'contar (uma história)', english: 'to tell (a story)', topics: ['communication'],
      examples: [
        x('____-moi ton voyage !', 'Raconte', 'Conte-me a sua viagem!', 'i'),
        x('Mon grand-père ____ toujours la même blague.', 'raconte', 'Meu avô sempre conta a mesma piada.'),
        x('Elle nous a ____ son rêve.', 'raconté', 'Ela nos contou o sonho dela.', 'pc'),
      ],
      explanation: {
        lead: '**Raconter** é contar uma história. Contar números é **compter**.',
        blocks: [
          block('Contar história ou contar dinheiro?', 'Dois verbos, uma tradução.', [
            ['je **raconte** une histoire', 'eu conto uma história'],
            ["je **compte** l'argent", 'eu conto o dinheiro'],
          ]),
        ],
      },
    }),
    s('rêver', 'verb', {
      definition: "voir des images pendant qu'on dort ; aussi, désirer beaucoup",
      definitionPt: 'ver imagens enquanto se dorme; também, desejar muito',
      translationPt: 'sonhar', english: 'to dream', topics: ['feelings'],
      examples: [
        x("Je ____ d'une maison sur la dune.", 'rêve', 'Eu sonho com uma casa na duna.'),
        x('Tu as ____ de quoi cette nuit ?', 'rêvé', 'Com o que você sonhou esta noite?', 'pc'),
        x('Les enfants ____ de devenir pilotes.', 'rêvent', 'As crianças sonham em ser pilotos.'),
      ],
      explanation: {
        lead: '**Rêver** é "sonhar". Sonha-se **de** alguma coisa, e não "com".',
        blocks: [
          block('Sonhar com: de', 'A palavrinha é diferente do português.', [
            ['je **rêve de** toi', 'eu sonho com você'],
          ]),
          block('O sonho e o pesadelo', 'Os dois substantivos.', [
            ['un **rêve**', 'um sonho'],
            ['un **cauchemar**', 'um pesadelo'],
          ]),
        ],
      },
    }),
    s('envoyer', 'verb', {
      definition: 'faire partir un message ou un colis',
      definitionPt: 'fazer partir uma mensagem ou um pacote',
      translationPt: 'enviar, mandar', english: 'to send', topics: ['communication'],
      antonym: ['recevoir', 'receber'],
      examples: [
        x("J'____ une photo à ma mère.", 'envoie', 'Eu mando uma foto para a minha mãe.'),
        x('Il a ____ les invitations hier.', 'envoyé', 'Ele mandou os convites ontem.', 'pc'),
        x("____-moi l'adresse, s'il vous plaît.", 'Envoyez', 'Mande-me o endereço, por favor.', 'i'),
      ],
      explanation: {
        lead: '**Envoyer** é "enviar". O "y" vira "i" antes de final mudo.',
        blocks: [
          block('Y ou i?', 'Com nous e vous, o "y" fica.', [
            ["j'envo**i**e", 'eu envio'],
            ['vous envo**y**ez', 'vocês enviam'],
          ]),
          block('Mandar mensagem', 'O francês diz "enviar uma mensagem".', [
            ['**envoie**-moi un message', 'me manda uma mensagem'],
          ]),
        ],
      },
    }),
    s('recevoir', 'verb', {
      definition: 'avoir un cadeau, une lettre ou des invités',
      definitionPt: 'ter um presente, uma carta ou convidados que chegam',
      translationPt: 'receber, ganhar', english: 'to receive', topics: ['people', 'communication'],
      antonym: ['envoyer', 'enviar'],
      examples: [
        x('Elle ____ beaucoup de cadeaux.', 'reçoit', 'Ela ganha muitos presentes.'),
        x("J'ai ____ ton message ce matin.", 'reçu', 'Recebi a sua mensagem hoje de manhã.', 'pc'),
        x('Ils ____ des amis samedi.', 'reçoivent', 'Eles recebem amigos no sábado.'),
      ],
      explanation: {
        lead: '**Recevoir** é "receber" e também "ganhar" um presente.',
        blocks: [
          block('O "ç" segura o som de "s"', 'Antes de "o" e "u", o "c" precisa da cedilha.', [
            ['je re**ç**ois', 'eu recebo'],
            ["j'ai re**ç**u", 'eu recebi'],
            ['nous re**c**evons', 'nós recebemos'],
          ]),
        ],
      },
    }),
    s('appeler', 'verb', {
      definition: "téléphoner à quelqu'un ; aussi, donner un nom",
      definitionPt: 'telefonar para alguém; também, dar um nome',
      translationPt: 'ligar, chamar', english: 'to call', topics: ['communication'],
      examples: [
        x("Je t'____ dans une heure.", 'appelle', 'Eu te ligo daqui a uma hora.'),
        x('On ____ ce chien Buggy.', 'appelle', 'A gente chama este cachorro de Buggy.'),
        x('Vous avez ____ un taxi ?', 'appelé', 'Vocês chamaram um táxi?', 'pc'),
      ],
      explanation: {
        lead: '**Appeler** é "chamar" e "ligar" para alguém. É o verbo de "je m\'appelle".',
        blocks: [
          block('Eu me chamo', 'A primeira frase de todo curso.', [
            ["je m'**appelle** Manon", 'eu me chamo Manon'],
          ]),
          block('Um "l" ou dois?', 'Dobra quando o final é mudo.', [
            ["j'appe**ll**e", 'eu ligo'],
            ['nous appe**l**ons', 'nós ligamos'],
          ]),
        ],
      },
    }),
    s('espérer', 'verb', {
      definition: "croire qu'une bonne chose va arriver",
      definitionPt: 'acreditar que uma coisa boa vai acontecer',
      translationPt: 'esperar (ter esperança)', english: 'to hope', topics: ['feelings'],
      examples: [
        x("J'____ que tu viens à la fête.", 'espère', 'Espero que você venha à festa.'),
        x('Nous ____ gagner ce match.', 'espérons', 'Nós esperamos ganhar esta partida.'),
        x('Ils ____ une bonne nouvelle.', 'espèrent', 'Eles esperam uma boa notícia.'),
      ],
      explanation: {
        lead: '**Espérer** é ter esperança. Esperar o ônibus é **attendre**.',
        blocks: [
          block('Dois "esperar"', 'O português usa um verbo só; o francês, dois.', [
            ["j'**espère** que oui", 'espero que sim'],
            ["j'**attends** le bus", 'eu espero o ônibus'],
          ]),
        ],
      },
    }),
    s("s'amuser", 'verb', {
      definition: 'passer un bon moment en jouant ou en riant',
      definitionPt: 'passar um bom momento brincando ou rindo',
      translationPt: 'divertir-se', english: 'to have fun', topics: ['hobbies', 'feelings'],
      antonym: ["s'ennuyer", 'entediar-se'],
      examples: [
        x("On s'____ bien ici !", 'amuse', 'A gente se diverte muito aqui!'),
        x("Les enfants s'____ sur la dune.", 'amusent', 'As crianças se divertem na duna.'),
        x('Vous vous êtes bien ____ ?', 'amusés', 'Vocês se divertiram bastante?', 'pc'),
      ],
      explanation: {
        lead: '**S\'amuser** é "divertir-se". O **"s"** do meio soa "z".',
        blocks: [
          block('Divirta-se!', 'O que se diz a quem vai sair.', [
            ['**amuse**-toi bien !', 'divirta-se!'],
            ['**amusez**-vous bien !', 'divirtam-se!'],
          ]),
          block('Engraçado, divertido', 'O adjetivo vem do verbo.', [
            ["c'est **amusant**", 'é divertido'],
          ]),
        ],
      },
    }),
    s('lancer', 'verb', {
      definition: 'envoyer un objet avec la main',
      definitionPt: 'mandar um objeto com a mão',
      translationPt: 'jogar, lançar', english: 'to throw', topics: ['actions', 'sports'],
      antonym: ['attraper', 'pegar no ar'],
      examples: [
        x('____-moi le ballon !', 'Lance', 'Jogue a bola para mim!', 'i'),
        x("Il ____ une pierre dans l'eau.", 'lance', 'Ele joga uma pedra na água.'),
        x("Ils ont ____ leurs chapeaux en l'air.", 'lancé', 'Eles jogaram os chapéus para o alto.', 'pc'),
      ],
      explanation: {
        lead: '**Lancer** é jogar uma coisa com a mão. Jogar bola ou cartas é **jouer**.',
        blocks: [
          block('Jogar e jogar', 'Dois verbos para o nosso "jogar".', [
            ['je **lance** le ballon', 'eu jogo a bola (para alguém)'],
            ['je **joue** au foot', 'eu jogo futebol'],
          ]),
          block('A cedilha de nous', 'Antes de "o", aparece o **"ç"**.', [
            ['nous lan**ç**ons', 'nós jogamos'],
          ]),
        ],
      },
    }),
    s('surtout', 'adverb', {
      definition: 'plus que tout le reste',
      definitionPt: 'mais que todo o resto',
      translationPt: 'principalmente, sobretudo', english: 'especially', topics: ['descriptions'],
      examples: [
        x("J'aime ____ la musique du soir.", 'surtout', 'Eu gosto principalmente da música da noite.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x('Il danse, ____ le samedi.', 'surtout', 'Ele dança, principalmente aos sábados.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x("N'oublie ____ pas le gâteau !", 'surtout', 'Não se esqueça do bolo de jeito nenhum!', 'i', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Surtout** é "sobretudo". Por dentro: sur (sobre) + tout (tudo).',
        blocks: [
          block('Com uma ordem negativa, dá força', 'É um "de jeito nenhum".', [
            ['**surtout** pas !', 'de jeito nenhum!'],
          ]),
          block('Principalmente', 'O uso mais comum.', [
            ['**surtout** toi', 'principalmente você'],
          ]),
        ],
      },
    }),
    s('vraiment', 'adverb', {
      definition: 'en vérité, beaucoup',
      definitionPt: 'de verdade, muito',
      translationPt: 'realmente, mesmo', english: 'really', topics: ['descriptions'],
      examples: [
        x('Tu chantes ____ bien.', 'vraiment', 'Você canta bem mesmo.', 'p', { wrong: ['personne', 'où', 'rien'] }),
        x("C'est ____ gentil, merci !", 'vraiment', 'É muita gentileza, obrigado!', 'p', { wrong: ['personne', 'où', 'jamais'] }),
        x('Il a ____ sauté de la dune ?', 'vraiment', 'Ele pulou mesmo da duna?', 'pc', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Vraiment** é "realmente". Vem de **vrai** (verdadeiro).',
        blocks: [
          block('É mesmo?', 'Sozinha, mostra surpresa.', [
            ['**vraiment** ?', 'é mesmo?'],
          ]),
          block('Verdade e mentira', 'O par de onde a palavra vem.', [
            ["c'est **vrai**", 'é verdade'],
            ["c'est **faux**", 'é falso'],
          ]),
        ],
      },
    }),
    s('tellement', 'adverb', {
      definition: 'très, à un degré très grand',
      definitionPt: 'muito, num grau muito alto',
      translationPt: 'tão, tanto', english: 'so, so much', topics: ['descriptions'],
      synonyms: { si: 'tão' },
      examples: [
        x('Il fait ____ chaud ici !', 'tellement', 'Faz tanto calor aqui!', 'p', { wrong: ['personne', 'où', 'rien'] }),
        x('Je suis ____ contente de te voir.', 'tellement', 'Estou tão contente em te ver.', 'p', { wrong: ['personne', 'où', 'rien'] }),
        x("Elle a ____ ri qu'elle pleure.", 'tellement', 'Ela riu tanto que está chorando.', 'pc', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Tellement** é "tão" e "tanto" ao mesmo tempo. O francês não separa.',
        blocks: [
          block('Tão e tanto', 'Antes de qualidade ou depois de verbo.', [
            ['**tellement** beau', 'tão bonito'],
            ["je t'aime **tellement**", 'eu te amo tanto'],
          ]),
          block('Tanto + coisa: com de', 'Como beaucoup de.', [
            ['**tellement de** monde', 'tanta gente'],
          ]),
          block('Não muito', 'Resposta morna, muito comum.', [
            ['pas **tellement**', 'não muito'],
          ]),
        ],
      },
    }),
    s('salut', 'interjection', {
      definition: 'mot pour dire bonjour ou au revoir à un ami',
      definitionPt: 'palavra para dizer oi ou tchau a um amigo',
      translationPt: 'oi; tchau', english: 'hi; bye', topics: ['greetings'],
      examples: [
        x('____ Karim, ça va ?', 'Salut', 'Oi, Karim, tudo bem?', 'p', { wrong: ['Pardon', 'Très', 'Personne'] }),
        x('Bon, ____, à demain !', 'salut', 'Bom, tchau, até amanhã!', 'p', { wrong: ['très', 'personne', 'jamais'] }),
        x('____ tout le monde !', 'Salut', 'Oi, pessoal!', 'p', { wrong: ['Très', 'Jamais', 'Où'] }),
      ],
      explanation: {
        lead: '**Salut** serve para chegar e para ir embora, só entre amigos.',
        blocks: [
          block('Com quem usar', 'Para um desconhecido, prefira bonjour.', [
            ['**salut** !', 'oi! ou tchau!'],
            ['**bonjour**, madame', 'bom dia, senhora'],
          ]),
          block('O "t" é mudo', 'Soa "sa-lü", com o biquinho do "u".', [
            ['**salut**, les amis !', 'oi, amigos!'],
          ]),
        ],
      },
    }),
    s('pardon', 'interjection', {
      definition: "mot pour s'excuser ou pour demander de passer",
      definitionPt: 'palavra para se desculpar ou para pedir passagem',
      translationPt: 'desculpe; com licença', english: 'sorry; excuse me', topics: ['greetings'],
      examples: [
        x('____, je ne vous ai pas vu.', 'Pardon', 'Desculpe, eu não vi o senhor.', 'p', { wrong: ['Salut', 'Très', 'Personne'] }),
        x('____, je voudrais passer.', 'Pardon', 'Com licença, eu queria passar.', 'p', { wrong: ['Très', 'Personne', 'Jamais'] }),
        x("Oh, ____, c'est votre chaise ?", 'pardon', 'Ah, desculpe, esta cadeira é sua?', 'p', { wrong: ['très', 'personne', 'jamais'] }),
      ],
      explanation: {
        lead: '**Pardon** é "desculpe" e "com licença". Resolve esbarrão, fila e corredor.',
        blocks: [
          block('Desculpar-se: qual escolher?', 'Do mais leve ao mais sentido.', [
            ['**pardon**', 'desculpe (um esbarrão)'],
            ['je suis **désolé**', 'sinto muito'],
          ]),
          block('Não entendeu? Pergunte', 'Com voz de pergunta, pede para repetir.', [
            ['**pardon** ?', 'como?'],
          ]),
        ],
      },
    }),
    s("d'accord", 'adverb', {
      definition: 'mot pour dire oui à une idée',
      definitionPt: 'palavra para dizer sim a uma ideia',
      translationPt: 'de acordo, está bem', english: 'OK, agreed', topics: ['communication'],
      examples: [
        x('On part à huit heures ? ____ !', "D'accord", 'A gente sai às oito? Está bem!', 'p', { wrong: ['Personne', 'Très', 'Jamais'] }),
        x('Je ne suis pas ____ avec toi.', "d'accord", 'Eu não concordo com você.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x('Ils sont ____ pour samedi.', "d'accord", 'Eles concordam com o sábado.', 'p', { wrong: ['personne', 'très', 'rien'] }),
      ],
      explanation: {
        lead: '**D\'accord** é o "está bem" francês. Vem de "de acordo".',
        blocks: [
          block("Concordar: être d'accord", 'O francês "está de acordo".', [
            ["je suis **d'accord**", 'eu concordo'],
            ["je **ne** suis **pas d'accord**", 'eu não concordo'],
          ]),
          block('Na mensagem, vira "d\'ac"', 'A versão curta entre amigos.', [
            ["ok, **d'accord** !", 'ok, combinado!'],
          ]),
        ],
      },
    }),
    s('fête', 'noun', {
      definition: 'moment où on danse et on mange entre amis',
      definitionPt: 'momento em que se dança e se come entre amigos',
      translationPt: 'festa', english: 'party', gender: 'f', topics: ['hobbies', 'people'],
      examples: [
        x('La ____ commence à vingt heures.', 'fête', 'A festa começa às oito da noite.'),
        x('Bonne ____, maman !', 'fête', 'Feliz dia das mães, mamãe!'),
        x('Les ____ de juin sont très belles.', 'fêtes', 'As festas de junho são muito bonitas.'),
      ],
      explanation: {
        lead: '**Fête** é "festa". O chapéu do **"ê"** está no lugar do "s".',
        blocks: [
          block('O "s" que virou chapéu', 'Você já conhece vários.', [
            ['f**ê**te', 'festa'],
            ['for**ê**t', 'floresta'],
            ['h**ô**pital', 'hospital'],
          ]),
          block('Boas festas', 'O voto de dezembro.', [
            ['bonnes **fêtes** !', 'boas festas!'],
          ]),
        ],
      },
    }),
    s('musique', 'noun', {
      definition: 'art des sons',
      definitionPt: 'arte dos sons',
      translationPt: 'música', english: 'music', gender: 'f', topics: ['music'],
      examples: [
        x('La ____ est trop forte !', 'musique', 'A música está alta demais!'),
        x('Il écoute de la ____ en conduisant.', 'musique', 'Ele ouve música dirigindo.'),
        x("Je n'aime pas ces ____ tristes.", 'musiques', 'Eu não gosto destas músicas tristes.'),
      ],
      explanation: {
        lead: '**Musique** é a música em geral. Uma música para cantar é **chanson**.',
        blocks: [
          block('Música ou canção?', '"Minha música favorita" é chanson.', [
            ["j'aime la **musique**", 'eu gosto de música'],
            ['ma **chanson** préférée', 'minha música favorita'],
          ]),
          block('Ouvir música', 'Com "de la", porque não se conta.', [
            ['écouter **de la musique**', 'ouvir música'],
          ]),
        ],
      },
    }),
    s('chanson', 'noun', {
      definition: "texte qu'on chante",
      definitionPt: 'texto que se canta',
      translationPt: 'canção, música', english: 'song', gender: 'f', topics: ['music'],
      examples: [
        x('Cette ____ me rappelle mon père.', 'chanson', 'Esta música me lembra o meu pai.'),
        x('Vous connaissez une ____ française ?', 'chanson', 'Vocês conhecem uma música francesa?'),
        x("Il écrit des ____ d'amour.", 'chansons', 'Ele escreve canções de amor.'),
      ],
      explanation: {
        lead: '**Chanson** é "canção". O "ca" virou **"cha"**, como em chanter.',
        blocks: [
          block('Do verbo à canção', 'A família toda.', [
            ['**chanter**', 'cantar'],
            ['une **chanson**', 'uma canção'],
            ['un **chanteur**', 'um cantor'],
          ]),
        ],
      },
    }),
    s('film', 'noun', {
      definition: "histoire en images qu'on regarde sur un écran",
      definitionPt: 'história em imagens que se vê numa tela',
      translationPt: 'filme', english: 'movie', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Ce ____ dure trois heures.', 'film', 'Este filme dura três horas.'),
        x('On regarde un ____ ce soir ?', 'film', 'A gente vê um filme hoje à noite?'),
        x('Elle adore les vieux ____.', 'films', 'Ela adora filmes antigos.'),
      ],
      explanation: {
        lead: '**Film** é "filme". O francês usa **regarder** em casa e **voir** no cinema.',
        blocks: [
          block('Ver um filme', 'Os dois verbos aparecem.', [
            ['**regarder** un film', 'ver um filme (em casa)'],
            ['aller **voir** un film', 'ir ver um filme'],
          ]),
          block('Com voz original', 'Procure a sigla no cartaz.', [
            ['en **version originale**', 'no idioma original'],
          ]),
        ],
      },
    }),
    s('cinéma', 'noun', {
      definition: 'salle où on voit des films',
      definitionPt: 'sala onde se veem filmes',
      translationPt: 'cinema', english: 'movie theater', gender: 'm', topics: ['hobbies', 'places'],
      examples: [
        x('Il y a un ____ près de la place.', 'cinéma', 'Tem um cinema perto da praça.'),
        x('Tu viens au ____ avec nous ?', 'cinéma', 'Você vem ao cinema com a gente?'),
        x('Les ____ sont pleins le dimanche.', 'cinémas', 'Os cinemas ficam cheios aos domingos.'),
      ],
      explanation: {
        lead: '**Cinéma** é "cinema". A invenção é francesa, dos irmãos Lumière.',
        blocks: [
          block('Ir ao cinema', 'Com **"au"**.', [
            ['aller **au cinéma**', 'ir ao cinema'],
          ]),
          block('Ciné', 'Os franceses cortam a palavra.', [
            ['on va au **ciné** ?', 'vamos ao cinema? (informal)'],
          ]),
        ],
      },
    }),
    s('jeu', 'noun', {
      definition: "activité pour s'amuser, avec des règles",
      definitionPt: 'atividade para se divertir, com regras',
      translationPt: 'jogo', english: 'game', gender: 'm', topics: ['hobbies', 'sports'],
      examples: [
        x('Ce ____ a des règles simples.', 'jeu', 'Este jogo tem regras simples.'),
        x('On fait un ____ pendant le trajet ?', 'jeu', 'A gente faz um jogo durante o trajeto?'),
        x('Mon fils adore les ____ vidéo.', 'jeux', 'Meu filho adora videogame.'),
      ],
      explanation: {
        lead: '**Jeu** é "jogo". Soa como o "je" (eu), só que mais longo. O plural ganha "x".',
        blocks: [
          block('Jogo ou partida?', 'Uma partida de futebol é match.', [
            ['un **jeu** de cartes', 'um jogo de cartas'],
            ['un **match** de foot', 'um jogo de futebol'],
          ]),
          block('Jogos Olímpicos', 'A sigla é JO.', [
            ['les **Jeux** olympiques', 'os Jogos Olímpicos', 'le ʒøz‿ɔlɛ̃pik'],
          ]),
        ],
      },
    }),
    s('équipe', 'noun', {
      definition: 'groupe de personnes qui jouent ou travaillent ensemble',
      definitionPt: 'grupo de pessoas que jogam ou trabalham juntas',
      translationPt: 'time, equipe', english: 'team', gender: 'f', topics: ['sports', 'work'],
      examples: [
        x('Notre ____ joue en vert.', 'équipe', 'Nosso time joga de verde.'),
        x('Elle travaille dans une bonne ____.', 'équipe', 'Ela trabalha numa boa equipe.'),
        x('Les deux ____ entrent sur le terrain.', 'équipes', 'Os dois times entram em campo.'),
      ],
      explanation: {
        lead: '**Équipe** é "equipe" e também "time" de futebol.',
        blocks: [
          block('A seleção', 'Na França, diz-se "equipe da França".', [
            ["l'**équipe** de France", 'a seleção francesa'],
          ]),
          block('Trabalho em equipe', 'Igual ao português.', [
            ["un travail d'**équipe**", 'um trabalho em equipe'],
          ]),
        ],
      },
    }),
    s('match', 'noun', {
      definition: 'jeu entre deux équipes ou deux joueurs',
      definitionPt: 'jogo entre dois times ou dois jogadores',
      translationPt: 'partida, jogo', english: 'match, game', gender: 'm', topics: ['sports'],
      examples: [
        x('Le ____ commence dans cinq minutes.', 'match', 'O jogo começa em cinco minutos.'),
        x('On a gagné le ____ deux à zéro.', 'match', 'A gente ganhou o jogo de dois a zero.', 'pc'),
        x('Il ne rate aucun de leurs ____.', 'matchs', 'Ele não perde nenhum dos jogos deles.'),
      ],
      explanation: {
        lead: '**Match** é a partida esportiva. Veio do inglês, e soa "mátch".',
        blocks: [
          block('Empate', 'O francês diz "jogo nulo".', [
            ['un **match** nul', 'um empate'],
          ]),
          block('Dizer o placar', 'Com **"à"** no meio.', [
            ['deux **à** un', 'dois a um'],
          ]),
        ],
      },
    }),
    s('ballon', 'noun', {
      definition: 'objet rond et assez grand pour jouer',
      definitionPt: 'objeto redondo e bem grande para jogar',
      translationPt: 'bola (grande)', english: 'ball', gender: 'm', topics: ['sports'],
      examples: [
        x("Le ____ est tombé dans l'eau.", 'ballon', 'A bola caiu na água.', 'pc'),
        x('Passe-moi le ____ !', 'ballon', 'Passe a bola para mim!', 'i'),
        x('Il y a des ____ de toutes les couleurs.', 'ballons', 'Tem balões de todas as cores.'),
      ],
      explanation: {
        lead: '**Ballon** é bola grande, de futebol ou de praia. A pequena é **balle**.',
        blocks: [
          block('Grande ou pequena?', 'Depende do tamanho.', [
            ['un **ballon** de foot', 'uma bola de futebol'],
            ['une **balle** de tennis', 'uma bola de tênis'],
          ]),
          block('Balão de festa', 'A mesma palavra serve.', [
            ['un **ballon** rouge', 'um balão vermelho'],
          ]),
        ],
      },
    }),
    s('journal', 'noun', {
      definition: 'papier avec les nouvelles du jour ; aussi, les nouvelles à la télé',
      definitionPt: 'papel com as notícias do dia; também, as notícias na TV',
      translationPt: 'jornal', english: 'newspaper; news', gender: 'm', topics: ['communication'],
      examples: [
        x('Il lit le ____ au petit déjeuner.', 'journal', 'Ele lê o jornal no café da manhã.'),
        x('On parle de nous dans le ____ !', 'journal', 'Falam da gente no jornal!'),
        x("Ces ____ sont d'hier.", 'journaux', 'Estes jornais são de ontem.'),
      ],
      explanation: {
        lead: '**Journal** é "jornal". Por dentro tem **jour** (dia).',
        blocks: [
          block('Plural em "-aux"', 'Como cheval e hôpital.', [
            ['un journ**al**', 'um jornal'],
            ['des journ**aux**', 'jornais'],
          ]),
          block('Diário', 'O caderno secreto também é journal.', [
            ['un **journal** intime', 'um diário', 'œ̃ ʒuʁnal ɛ̃tim'],
          ]),
        ],
      },
    }),
    s('téléphone', 'noun', {
      definition: "appareil pour parler avec quelqu'un qui est loin",
      definitionPt: 'aparelho para falar com alguém que está longe',
      translationPt: 'telefone', english: 'phone', gender: 'm', topics: ['communication'],
      examples: [
        x("Mon ____ n'a plus de batterie.", 'téléphone', 'Meu telefone está sem bateria.'),
        x('Elle est encore au ____.', 'téléphone', 'Ela ainda está ao telefone.'),
        x('Éteignez vos ____, le film commence.', 'téléphones', 'Desliguem os telefones, o filme vai começar.', 'i'),
      ],
      explanation: {
        lead: '**Téléphone** é "telefone". O **"ph"** soa "f".',
        blocks: [
          block('Celular', 'O nome completo é "portable" (portátil).', [
            ['mon **portable**', 'o meu celular'],
          ]),
          block('Meu número', 'Os franceses dizem de dois em dois algarismos.', [
            ['mon **numéro** de téléphone', 'o meu número de telefone'],
          ]),
        ],
      },
    }),
    s('message', 'noun', {
      definition: "petit texte qu'on envoie",
      definitionPt: 'pequeno texto que se envia',
      translationPt: 'mensagem', english: 'message', gender: 'm', topics: ['communication'],
      examples: [
        x("J'ai un ____ de Manon.", 'message', 'Tem uma mensagem da Manon para mim.'),
        x('Laissez un ____ après le bip.', 'message', 'Deixe uma mensagem depois do bipe.', 'i'),
        x('Tes ____ me font rire.', 'messages', 'Suas mensagens me fazem rir.'),
      ],
      explanation: {
        lead: '**Message** é "mensagem", mas é masculino: un message.',
        blocks: [
          block('Palavras em "-age"', 'São masculinas, ao contrário das nossas em "-agem".', [
            ['**un** mess**age**', 'uma mensagem'],
            ['**un** voy**age**', 'uma viagem'],
            ['**un** gar**age**', 'uma garagem'],
          ]),
        ],
      },
    }),
    s('anniversaire', 'noun', {
      definition: 'jour où on a un an de plus',
      definitionPt: 'dia em que se faz um ano a mais',
      translationPt: 'aniversário', english: 'birthday', gender: 'm', topics: ['time', 'people'],
      examples: [
        x('Joyeux ____, Karim !', 'anniversaire', 'Feliz aniversário, Karim!'),
        x('Mon ____ tombe un lundi.', 'anniversaire', 'Meu aniversário cai numa segunda.'),
        x("Elle n'oublie jamais les ____.", 'anniversaires', 'Ela nunca esquece os aniversários.'),
      ],
      explanation: {
        lead: '**Anniversaire** é "aniversário". Sai no parabéns, com a mesma melodia do nosso.',
        blocks: [
          block('Feliz aniversário', 'Duas formas de dizer.', [
            ['joyeux **anniversaire** !', 'feliz aniversário!', 'ʒwajøz‿anivɛʁsɛʁ'],
            ['bon **anniversaire** !', 'feliz aniversário!', 'bɔn‿anivɛʁsɛʁ'],
          ]),
          block('Presente de aniversário', 'Com **"d\'"**.', [
            ["un cadeau d'**anniversaire**", 'um presente de aniversário'],
          ]),
        ],
      },
    }),
    s('gâteau', 'noun', {
      definition: 'dessert sucré avec de la farine et des œufs',
      definitionPt: 'sobremesa doce com farinha e ovos',
      translationPt: 'bolo', english: 'cake', gender: 'm', topics: ['food'],
      examples: [
        x('Qui veut du ____ ?', 'gâteau', 'Quem quer bolo?'),
        x('Elle fait un ____ à la noix de coco.', 'gâteau', 'Ela faz um bolo de coco.'),
        x('Ces petits ____ sont pour toi.', 'gâteaux', 'Estes bolinhos são para você.'),
      ],
      explanation: {
        lead: '**Gâteau** é "bolo". O plural ganha um "x" mudo.',
        blocks: [
          block('Uma fatia de bolo', 'O francês diz "parte".', [
            ['une **part** de gâteau', 'uma fatia de bolo'],
          ]),
          block('É moleza!', 'A expressão fala de bolo, como no inglês.', [
            ["c'est du **gâteau** !", 'é moleza!'],
          ]),
        ],
      },
    }),
    s('invité', 'noun', {
      definition: 'personne qui vient à une fête ou à un repas',
      definitionPt: 'pessoa que vem a uma festa ou a uma refeição',
      translationPt: 'convidado', english: 'guest', gender: 'm', topics: ['people'],
      examples: [
        x('Le premier ____ arrive déjà.', 'invité', 'O primeiro convidado já está chegando.'),
        x('Il y a trente ____ sur la plage.', 'invités', 'Tem trinta convidados na praia.'),
        x('Chaque ____ apporte une boisson.', 'invité', 'Cada convidado traz uma bebida.'),
      ],
      explanation: {
        lead: '**Invité** é "convidado". Vem do verbo inviter.',
        blocks: [
          block('O convidado e o convite', 'A segunda palavra termina em "-tion".', [
            ['un **invité**', 'um convidado'],
            ['une **invitation**', 'um convite'],
          ]),
          block('Convidado mulher', 'Só a escrita muda.', [
            ['une **invitée**', 'uma convidada'],
          ]),
        ],
      },
    }),
    s('groupe', 'noun', {
      definition: 'plusieurs personnes ensemble',
      definitionPt: 'várias pessoas juntas',
      translationPt: 'grupo; banda', english: 'group; band', gender: 'm', topics: ['people', 'music'],
      examples: [
        x('Un ____ de touristes prend des photos.', 'groupe', 'Um grupo de turistas tira fotos.'),
        x('Mon frère joue dans un ____ de rock.', 'groupe', 'Meu irmão toca numa banda de rock.'),
        x('Les ____ partent avec un guide.', 'groupes', 'Os grupos saem com um guia.'),
      ],
      explanation: {
        lead: '**Groupe** é "grupo" e também "banda" de música.',
        blocks: [
          block('Banda de música', 'Não diga "bande": é turma ou gangue.', [
            ['un **groupe** de musique', 'uma banda'],
            ["une **bande** d'amis", 'uma turma de amigos'],
          ]),
        ],
      },
    }),
    s('bar', 'noun', {
      definition: 'endroit où on boit un verre',
      definitionPt: 'lugar onde se toma um drinque',
      translationPt: 'bar', english: 'bar', gender: 'm', topics: ['places'],
      examples: [
        x('Le ____ de la plage ferme tard.', 'bar', 'O bar da praia fecha tarde.'),
        x('On se retrouve au ____ ?', 'bar', 'A gente se encontra no bar?'),
        x('Il y a beaucoup de ____ dans cette rue.', 'bars', 'Tem muitos bares nesta rua.'),
      ],
      explanation: {
        lead: '**Bar** é "bar", igual ao português. O "r" se ouve.',
        blocks: [
          block('Bar ou café?', 'No café também há cerveja, e no bar também há café.', [
            ['au **bar**', 'no bar'],
            ['au **café**', 'na cafeteria'],
          ]),
          block('Tomar um drinque', 'O francês toma "um copo".', [
            ['boire un **verre**', 'tomar um drinque'],
          ]),
        ],
      },
    }),
    s('samedi', 'noun', {
      definition: 'jour entre vendredi et dimanche',
      definitionPt: 'dia entre a sexta e o domingo',
      translationPt: 'sábado', english: 'Saturday', gender: 'm', topics: ['time'],
      examples: [
        x('On se voit ____ ?', 'samedi', 'A gente se vê no sábado?'),
        x('Le ____, il joue au foot.', 'samedi', 'Aos sábados, ele joga futebol.'),
        x("Tous les ____, c'est la fête ici.", 'samedis', 'Todo sábado tem festa aqui.'),
      ],
      explanation: {
        lead: '**Samedi** é "sábado". Sozinho, quer dizer "neste sábado"; não existe "no".',
        blocks: [
          block('Um sábado ou todo sábado?', 'O artigo muda o sentido.', [
            ['**samedi**, je danse', 'neste sábado, eu danço'],
            ['**le samedi**, je danse', 'aos sábados, eu danço'],
          ]),
          block('Dias da semana', 'São masculinos e começam com minúscula.', [
            ['de lundi à **samedi**', 'de segunda a sábado'],
          ]),
        ],
      },
    }),
    s('dimanche', 'noun', {
      definition: 'jour entre samedi et lundi',
      definitionPt: 'dia entre o sábado e a segunda',
      translationPt: 'domingo', english: 'Sunday', gender: 'm', topics: ['time'],
      examples: [
        x('Le ____, on mange chez ma mère.', 'dimanche', 'Aos domingos, a gente come na casa da minha mãe.'),
        x('Le marché ferme ____.', 'dimanche', 'A feira fecha neste domingo.'),
        x('Nos ____ sont très calmes.', 'dimanches', 'Nossos domingos são muito tranquilos.'),
      ],
      explanation: {
        lead: '**Dimanche** é "domingo". É o único dia que não termina em **"-di"**.',
        blocks: [
          block('Os dias', '"Di" quer dizer "dia" em latim.', [
            ['lun**di**', 'segunda'],
            ['same**di**', 'sábado'],
            ['**di**manche', 'domingo'],
          ]),
          block('Bom domingo!', 'Os franceses desejam isso até na padaria.', [
            ['bon **dimanche** !', 'bom domingo!'],
          ]),
        ],
      },
    }),
    s('lundi', 'noun', {
      definition: 'premier jour de la semaine de travail',
      definitionPt: 'primeiro dia da semana de trabalho',
      translationPt: 'segunda-feira', english: 'Monday', gender: 'm', topics: ['time'],
      examples: [
        x('Le musée est fermé le ____.', 'lundi', 'O museu fecha às segundas.'),
        x('____, je commence le régime !', 'Lundi', 'Segunda-feira eu começo a dieta!'),
        x("Je n'aime pas les ____.", 'lundis', 'Eu não gosto das segundas-feiras.'),
      ],
      explanation: {
        lead: '**Lundi** é "segunda-feira": o dia da lua (**lune**).',
        blocks: [
          block('Os dias e os planetas', 'O francês guardou os nomes antigos.', [
            ['**lun**di', 'segunda (Lua)'],
            ['**mar**di', 'terça (Marte)'],
            ['**vendre**di', 'sexta (Vênus)'],
          ]),
          block('Até segunda!', 'Na sexta, no trabalho.', [
            ['à **lundi** !', 'até segunda!'],
          ]),
        ],
      },
    }),
    s('rendez-vous', 'noun', {
      definition: "moment fixé pour voir quelqu'un",
      definitionPt: 'momento marcado para ver alguém',
      translationPt: 'encontro; hora marcada', english: 'appointment; date', gender: 'm', topics: ['people', 'time'],
      examples: [
        x("J'ai ____ chez le dentiste.", 'rendez-vous', 'Tenho hora marcada no dentista.'),
        x("C'est leur premier ____.", 'rendez-vous', 'É o primeiro encontro deles.'),
        x('Elle a trois ____ lundi.', 'rendez-vous', 'Ela tem três compromissos na segunda.'),
      ],
      explanation: {
        lead: '**Rendez-vous** é qualquer encontro marcado: com médico, cliente ou namorado.',
        blocks: [
          block('Marcar hora', 'O verbo é prendre.', [
            ['prendre **rendez-vous**', 'marcar uma hora'],
            ["j'ai **rendez-vous**", 'eu tenho hora marcada'],
          ]),
          block('Não é "encontro por acaso"', 'Para isso, o francês diz "rencontre".', [
            ['une **rencontre**', 'um encontro (casual)'],
          ]),
        ],
      },
    }),
    s('besoin', 'noun', {
      definition: 'chose nécessaire',
      definitionPt: 'coisa necessária',
      translationPt: 'necessidade', english: 'need', gender: 'm', topics: ['feelings'],
      examples: [
        x("J'ai ____ d'un verre d'eau.", 'besoin', 'Eu preciso de um copo de água.'),
        x("Tu as ____ d'aide ?", 'besoin', 'Você precisa de ajuda?'),
        x('Le bébé a des ____ simples.', 'besoins', 'O bebê tem necessidades simples.'),
      ],
      explanation: {
        lead: 'Com avoir, **besoin** vira o nosso "precisar": avoir besoin de.',
        blocks: [
          block('Precisar de', 'O francês "tem necessidade de".', [
            ["j'**ai besoin de** toi", 'eu preciso de você'],
            ["j'**ai besoin de** dormir", 'eu preciso dormir'],
          ]),
          block('Não precisa', 'Resposta educada a uma oferta.', [
            ['pas **besoin**, merci', 'não precisa, obrigado'],
          ]),
        ],
      },
    }),
    s('drôle', 'adjective', {
      definition: 'qui fait rire ; aussi, bizarre',
      definitionPt: 'que faz rir; também, esquisito',
      translationPt: 'engraçado', english: 'funny', topics: ['descriptions'],
      antonym: ['sérieux', 'sério'],
      examples: [
        x('Ton cousin est très ____.', 'drôle', 'Seu primo é muito engraçado.'),
        x('Elle raconte des histoires ____.', 'drôles', 'Ela conta histórias engraçadas.'),
        x('Il y a un ____ de bruit ici.', 'drôle', 'Tem um barulho esquisito aqui.'),
      ],
      explanation: {
        lead: '**Drôle** é "engraçado". O chapéu deixa o **"ô"** fechado.',
        blocks: [
          block('Drôle de: esquisito', 'Antes do substantivo e com **"de"**, o sentido muda.', [
            ['un film **drôle**', 'um filme engraçado'],
            ['un **drôle de** film', 'um filme esquisito'],
          ]),
        ],
      },
    }),
    s('triste', 'adjective', {
      definition: 'qui a envie de pleurer',
      definitionPt: 'que tem vontade de chorar',
      translationPt: 'triste', english: 'sad', topics: ['feelings'],
      antonym: ['content', 'contente'],
      examples: [
        x('Pourquoi es-tu ____ ?', 'triste', 'Por que você está triste?'),
        x('Ce sont des chansons ____.', 'tristes', 'São músicas tristes.'),
        x('La fin du film est ____.', 'triste', 'O fim do filme é triste.'),
      ],
      explanation: {
        lead: '**Triste** é "triste", igual ao português. O "e" final não se ouve.',
        blocks: [
          block('Triste e contente', 'O par de opostos.', [
            ['je suis **triste**', 'estou triste'],
            ['je suis **content**', 'estou contente'],
          ]),
        ],
      },
    }),
    s('célèbre', 'adjective', {
      definition: 'que tout le monde connaît',
      definitionPt: 'que todo mundo conhece',
      translationPt: 'famoso', english: 'famous', topics: ['descriptions', 'people'],
      antonym: ['inconnu', 'desconhecido'],
      examples: [
        x('Ce chanteur est ____ au Brésil.', 'célèbre', 'Este cantor é famoso no Brasil.'),
        x('Natal a des dunes ____.', 'célèbres', 'Natal tem dunas famosas.'),
        x('Elle veut devenir ____.', 'célèbre', 'Ela quer ficar famosa.'),
      ],
      explanation: {
        lead: '**Célèbre** é "famoso". O primeiro acento é fechado, o segundo é aberto.',
        blocks: [
          block('Dois acentos, dois sons', '"Ê" e depois "é".', [
            ['c**é**l**è**bre', 'famoso'],
          ]),
          block('Famoso por: pour', 'Igual ao português.', [
            ['**célèbre pour** ses plages', 'famoso pelas praias'],
          ]),
        ],
      },
    }),
    s('désolé', 'adjective', {
      definition: "triste d'avoir fait une erreur ou de dire non",
      definitionPt: 'triste por ter cometido um erro ou por dizer não',
      translationPt: 'sinto muito, desculpe', english: 'sorry', topics: ['greetings', 'feelings'],
      examples: [
        x('Je suis ____, je suis en retard.', 'désolée', 'Sinto muito, estou atrasada.'),
        x("____, il n'y a plus de gâteau.", 'Désolé', 'Desculpe, não tem mais bolo.'),
        x('Nous sommes ____ pour le bruit.', 'désolés', 'Sentimos muito pelo barulho.'),
      ],
      explanation: {
        lead: '**Désolé** é "sinto muito". Mulher escreve com mais um "e"; o som é igual.',
        blocks: [
          block('Na conversa, basta uma palavra', 'O "je suis" some.', [
            ['**désolé** !', 'desculpe!'],
            ['**désolé** pour hier', 'desculpe por ontem'],
          ]),
        ],
      },
    }),
    s('génial', 'adjective', {
      definition: 'très, très bien',
      definitionPt: 'muito, muito bom',
      translationPt: 'genial, ótimo', english: 'great, awesome', topics: ['descriptions'],
      examples: [
        x('La fête était ____ !', 'géniale', 'A festa foi ótima!', 'im'),
        x('Tu as eu une idée ____.', 'géniale', 'Você teve uma ideia genial.', 'pc'),
        x('Tes amis sont ____.', 'géniaux', 'Seus amigos são ótimos.'),
      ],
      explanation: {
        lead: '**Génial** é o "que legal!" dos franceses. Usa-se muito mais que o nosso "genial".',
        blocks: [
          block('Que legal!', 'Resposta animada a uma boa notícia.', [
            ["c'est **génial** !", 'que legal!'],
          ]),
          block('Plural em "-aux"', 'Igual a journal e hôpital.', [
            ['un ami géni**al**', 'um amigo ótimo', 'œ̃n‿ami ʒenjal'],
            ['des amis géni**aux**', 'amigos ótimos'],
          ]),
        ],
      },
    }),
    s('meilleur', 'adjective', {
      definition: 'plus que bon',
      definitionPt: 'mais que bom',
      translationPt: 'melhor', english: 'better, best', topics: ['descriptions'],
      antonym: ['pire', 'pior'],
      examples: [
        x("C'est le ____ gâteau de la ville !", 'meilleur', 'É o melhor bolo da cidade!'),
        x('Elle est ma ____ amie.', 'meilleure', 'Ela é a minha melhor amiga.'),
        x('Leurs places sont ____ que les nôtres.', 'meilleures', 'Os lugares deles são melhores que os nossos.'),
      ],
      explanation: {
        lead: '**Meilleur** acompanha pessoa ou coisa. Com verbo, use mieux.',
        blocks: [
          block('Bon vira meilleur; bien vira mieux', 'Os dois são "melhor" em português.', [
            ['un **meilleur** film', 'um filme melhor'],
            ['il danse **mieux**', 'ele dança melhor'],
          ]),
          block('O melhor de todos', 'Basta pôr o artigo.', [
            ['**le meilleur**', 'o melhor'],
            ['**la meilleure**', 'a melhor'],
          ]),
        ],
      },
    }),
    s('possible', 'adjective', {
      definition: 'qui peut arriver ou se faire',
      definitionPt: 'que pode acontecer ou ser feito',
      translationPt: 'possível', english: 'possible', topics: ['descriptions'],
      antonym: ['impossible', 'impossível'],
      examples: [
        x("C'est ____ de changer de table ?", 'possible', 'É possível trocar de mesa?'),
        x('Viens le plus tôt ____.', 'possible', 'Venha o mais cedo que puder.', 'i'),
        x('Il y a deux dates ____.', 'possibles', 'Tem duas datas possíveis.'),
      ],
      explanation: {
        lead: '**Possible** é "possível". Serve também para um pedido educado.',
        blocks: [
          block('Pedir com jeito', 'Uma pergunta que abre portas.', [
            ["c'est **possible** ?", 'é possível?'],
          ]),
          block('O mais rápido possível', 'Igual ao português.', [
            ['le plus vite **possible**', 'o mais rápido possível'],
          ]),
        ],
      },
    }),
    s('impossible', 'adjective', {
      definition: "qu'on ne peut pas faire",
      definitionPt: 'que não se pode fazer',
      translationPt: 'impossível', english: 'impossible', topics: ['descriptions'],
      antonym: ['possible', 'possível'],
      examples: [
        x("Dormir avec ce bruit, c'est ____ !", 'impossible', 'Dormir com este barulho é impossível!'),
        x('Ses horaires sont ____.', 'impossibles', 'Os horários dele são impossíveis.'),
        x('Il est ____ de monter en voiture.', 'impossible', 'É impossível subir de carro.'),
      ],
      explanation: {
        lead: '**Impossible** é "impossível". O **"im"** soa pelo nariz: "ã-possibl".',
        blocks: [
          block('O "im" que nega', 'A mesma ideia do português.', [
            ['**possible**', 'possível'],
            ['**impossible**', 'impossível'],
          ]),
          block('Um ditado francês', 'Atribuído a Napoleão.', [
            ["**impossible** n'est pas français", 'para os franceses, nada é impossível'],
          ]),
        ],
      },
    }),
    s('fou', 'adjective', {
      definition: 'qui a perdu la raison',
      definitionPt: 'que perdeu a razão',
      translationPt: 'louco', english: 'crazy', topics: ['feelings', 'descriptions'],
      examples: [
        x('Tu es ____ de conduire si vite !', 'fou', 'Você é louco de dirigir tão rápido!'),
        x("C'est une idée complètement ____.", 'folle', 'É uma ideia completamente louca.'),
        x('Ils sont ____ de foot.', 'fous', 'Eles são loucos por futebol.'),
      ],
      explanation: {
        lead: '**Fou** é "louco". No feminino, muda bastante: **folle**.',
        blocks: [
          block('Fou e folle', 'Mesma família de "folia".', [
            ['il est **fou**', 'ele é louco'],
            ['elle est **folle**', 'ela é louca'],
          ]),
          block('Louco por: de', 'Outra palavrinha diferente do português.', [
            ['**fou de** joie', 'louco de alegria'],
            ['**fou de** toi', 'louco por você'],
          ]),
        ],
      },
    }),
    s('sûr', 'adjective', {
      definition: 'qui ne doute pas ; aussi, sans danger',
      definitionPt: 'que não duvida; também, sem perigo',
      translationPt: 'certo; seguro', english: 'sure; safe', topics: ['feelings', 'descriptions'],
      examples: [
        x("Tu es ____ que c'est ici ?", 'sûre', 'Você tem certeza de que é aqui?'),
        x('Cette plage est très ____.', 'sûre', 'Esta praia é muito segura.'),
        x('Ils sont ____ de gagner.', 'sûrs', 'Eles têm certeza de que vão ganhar.'),
      ],
      explanation: {
        lead: '**Sûr** é "certo" ou "seguro". O chapéu separa de **sur** (sobre): o som é igual.',
        blocks: [
          block('Ter certeza: être sûr', 'O francês "está seguro".', [
            ['je suis **sûr**', 'eu tenho certeza'],
          ]),
          block('Claro!', 'Uma das respostas mais usadas.', [
            ['bien **sûr** !', 'claro!'],
          ]),
        ],
      },
    }),
    s('différent', 'adjective', {
      definition: "qui n'est pas pareil",
      definitionPt: 'que não é igual',
      translationPt: 'diferente', english: 'different', topics: ['descriptions'],
      antonym: ['pareil', 'igual'],
      examples: [
        x('Mes deux frères sont très ____.', 'différents', 'Meus dois irmãos são muito diferentes.'),
        x('Chaque dune est ____.', 'différente', 'Cada duna é diferente.'),
        x('Ton accent est ____ du mien.', 'différent', 'Seu sotaque é diferente do meu.'),
      ],
      explanation: {
        lead: '**Différent** é "diferente". No masculino, o "t" é mudo.',
        blocks: [
          block('Diferente de: de', 'Com **"du"** e **"des"** quando há artigo.', [
            ['**différent de** toi', 'diferente de você'],
          ]),
          block('O "ent" que se ouve', 'Aqui soa "ã". No verbo com ils, o "-ent" é mudo.', [
            ['il est différ**ent**', 'ele é diferente'],
            ['ils dans**ent**', 'eles dançam'],
          ]),
        ],
      },
    }),
  ],
}
