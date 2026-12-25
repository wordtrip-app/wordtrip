import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 16: Fort-de-France. The Schoelcher library: books, writers and opinions, lending and
// borrowing, and how to agree, argue and convince.

const s = frenchSense('A2')

export const phase16: Phase = {
  id: 'fr:a2:04',
  number: 16,
  cefr: 'A2',
  city: 'Fort-de-France',
  region: 'Martinica',
  arrival: 'Uma biblioteca inteira que viajou de navio, com cúpula de vidro e cheiro de papel antigo. Em Fort-de-France você empresta livros, troca opiniões e discute, com educação, em francês.',
  senses: [
    s('conseiller', 'verb', {
      definition: "dire à quelqu'un ce qu'il devrait faire",
      definitionPt: 'dizer a alguém o que ele deveria fazer',
      translationPt: 'aconselhar, recomendar', english: 'to advise', topics: ['communication'],
      antonym: ['déconseiller', 'desaconselhar'],
      examples: [
        x('Je te ____ ce roman.', 'conseille', 'Eu te recomendo este romance.'),
        x('Que me ____-vous ?', 'conseillez', 'O que a senhora me recomenda?'),
        x("Elle m'a ____ de lire Césaire.", 'conseillé', 'Ela me aconselhou a ler Césaire.', 'pc'),
      ],
      explanation: {
        lead: '**Conseiller** é "aconselhar" e "recomendar". O **"eill"** soa "éi".',
        blocks: [
          block('O que recomenda?', 'Funciona na livraria e no restaurante.', [
            ['que me **conseillez**-vous ?', 'o que me recomenda?'],
          ]),
          block('O conselho', 'O substantivo tem um "l" só.', [
            ['un **conseil**', 'um conselho'],
          ]),
        ],
      },
    }),
    s('emprunter', 'verb', {
      definition: 'prendre une chose et la rendre plus tard',
      definitionPt: 'pegar uma coisa e devolver depois',
      translationPt: 'pegar emprestado', english: 'to borrow', topics: ['actions'],
      antonym: ['prêter', 'emprestar'],
      examples: [
        x('Je peux ____ ton stylo ?', 'emprunter', 'Posso pegar a sua caneta emprestada?', 'inf'),
        x('Il ____ cinq livres par mois.', 'emprunte', 'Ele pega cinco livros emprestados por mês.'),
        x("J'ai ____ de l'argent à la banque.", 'emprunté', 'Eu peguei dinheiro emprestado no banco.', 'pc'),
      ],
      explanation: {
        lead: 'Cuidado: **emprunter** é **pegar** emprestado. Quem empresta, "prête".',
        blocks: [
          block('Quem dá e quem pega', 'O português se vira com "emprestar".', [
            ['je te **prête** mon livre', 'eu te empresto o meu livro'],
            ["je t'**emprunte** ton livre", 'eu pego o seu livro emprestado'],
          ]),
        ],
      },
    }),
    s('prêter', 'verb', {
      definition: 'donner une chose pour un temps',
      definitionPt: 'dar uma coisa por um tempo',
      translationPt: 'emprestar', english: 'to lend', topics: ['actions'],
      antonym: ['emprunter', 'pegar emprestado'],
      examples: [
        x('Tu me ____ ton parapluie ?', 'prêtes', 'Você me empresta o seu guarda-chuva?'),
        x('Elle ne ____ jamais ses livres.', 'prête', 'Ela nunca empresta os livros.'),
        x('On lui a ____ une voiture.', 'prêté', 'Emprestaram um carro para ele.', 'pc'),
      ],
      explanation: {
        lead: '**Prêter** é "emprestar" para alguém. É da família de "prestar".',
        blocks: [
          block('Me empresta?', 'O pedido mais simples.', [
            ['tu me **prêtes** ça ?', 'você me empresta isso?'],
          ]),
          block('Prêt: pronto ou empréstimo', 'A mesma escrita, dois sentidos.', [
            ['je suis **prêt**', 'eu estou pronto'],
            ['un **prêt**', 'um empréstimo'],
          ]),
        ],
      },
    }),
    s('rendre', 'verb', {
      definition: "donner une chose à la personne qui l'avait avant",
      definitionPt: 'dar uma coisa à pessoa que a tinha antes',
      translationPt: 'devolver', english: 'to give back', topics: ['actions'],
      examples: [
        x('Tu dois ____ ce livre lundi.', 'rendre', 'Você tem que devolver este livro na segunda.', 'inf'),
        x("Il ne m'a pas ____ mes clés.", 'rendu', 'Ele não me devolveu as chaves.', 'pc'),
        x('Ça me ____ fou !', 'rend', 'Isso me deixa louco!'),
      ],
      explanation: {
        lead: '**Rendre** é "devolver". Com um adjetivo, é "deixar" (louco, triste).',
        blocks: [
          block('Devolver ou deixar?', 'Olhe o que vem depois.', [
            ['je **rends** le livre', 'eu devolvo o livro'],
            ['ça me **rend** triste', 'isso me deixa triste'],
          ]),
        ],
      },
    }),
    s('traduire', 'verb', {
      definition: 'dire la même chose dans une autre langue',
      definitionPt: 'dizer a mesma coisa em outra língua',
      translationPt: 'traduzir', english: 'to translate', topics: ['communication', 'work'],
      examples: [
        x('Tu peux ____ cette phrase ?', 'traduire', 'Você pode traduzir esta frase?', 'inf'),
        x('Il ____ des poèmes du créole.', 'traduit', 'Ele traduz poemas do crioulo.'),
        x('Ce livre est ____ en dix langues.', 'traduit', 'Este livro está traduzido em dez línguas.'),
      ],
      explanation: {
        lead: '**Traduire** é "traduzir". O nosso "-duzir" vira **"-duire"**.',
        blocks: [
          block('O "-duzir" francês', 'Todos mudam igual a conduire.', [
            ['tra**duire**', 'traduzir'],
            ['pro**duire**', 'produzir'],
            ['ré**duire**', 'reduzir'],
          ]),
        ],
      },
    }),
    s('discuter', 'verb', {
      definition: "parler avec quelqu'un pour échanger des idées",
      definitionPt: 'falar com alguém para trocar ideias',
      translationPt: 'conversar, discutir', english: 'to discuss, to chat', topics: ['communication'],
      synonyms: { parler: 'falar' },
      examples: [
        x('On a ____ toute la nuit.', 'discuté', 'A gente conversou a noite toda.', 'pc'),
        x('Ils ____ de politique au café.', 'discutent', 'Eles conversam sobre política no café.'),
        x("J'aime ____ avec les lecteurs.", 'discuter', 'Eu gosto de conversar com os leitores.', 'inf'),
      ],
      explanation: {
        lead: 'Falso amigo: **discuter** é "conversar", sem briga. Brigar com palavras é **se disputer**.',
        blocks: [
          block('Conversa ou briga?', 'O português usa "discutir" quase só para a segunda.', [
            ['on **discute**', 'a gente conversa'],
            ['on se **dispute**', 'a gente briga'],
          ]),
        ],
      },
    }),
    s('convaincre', 'verb', {
      definition: "faire changer d'avis avec de bonnes raisons",
      definitionPt: 'fazer mudar de ideia com boas razões',
      translationPt: 'convencer', english: 'to convince', topics: ['communication'],
      examples: [
        x("Tu m'as ____, je lis ce livre.", 'convaincu', 'Você me convenceu, vou ler este livro.', 'pc'),
        x('Il est difficile à ____.', 'convaincre', 'Ele é difícil de convencer.', 'inf'),
        x('Ses arguments ne me ____ pas.', 'convainquent', 'Os argumentos dele não me convencem.'),
      ],
      explanation: {
        lead: '**Convaincre** é "convencer". O particípio é o mais usado: convaincu.',
        blocks: [
          block('O "c" que vira "qu"', 'Antes de vogal, no plural.', [
            ['il convain**c**', 'ele convence'],
            ['ils convain**qu**ent', 'eles convencem'],
          ]),
        ],
      },
    }),
    s('proposer', 'verb', {
      definition: 'offrir une idée',
      definitionPt: 'oferecer uma ideia',
      translationPt: 'propor, sugerir', english: 'to suggest', topics: ['communication'],
      examples: [
        x('Je ____ une pause.', 'propose', 'Eu proponho uma pausa.'),
        x('Elle nous a ____ un café.', 'proposé', 'Ela nos ofereceu um café.', 'pc'),
        x("Qu'est-ce que vous ____ ?", 'proposez', 'O que vocês sugerem?'),
      ],
      explanation: {
        lead: '**Proposer** é "propor", "sugerir" e "oferecer". É regular.',
        blocks: [
          block('Propor fazer: de', 'O verbo seguinte vem com **"de"**.', [
            ['je te **propose de** venir', 'eu te convido a vir'],
          ]),
        ],
      },
    }),
    s('intéresser', 'verb', {
      definition: 'donner envie de savoir plus',
      definitionPt: 'dar vontade de saber mais',
      translationPt: 'interessar', english: 'to interest', topics: ['feelings'],
      examples: [
        x("L'histoire m'____ beaucoup.", 'intéresse', 'A história me interessa muito.'),
        x('Ces livres ____ les enfants.', 'intéressent', 'Estes livros interessam às crianças.'),
        x("Ça ne l'a jamais ____.", 'intéressé', 'Isso nunca o interessou.', 'pc'),
      ],
      explanation: {
        lead: '**Intéresser** é "interessar". O começo é nasal: "ã-tê-ré-sê".',
        blocks: [
          block('Interessar-se por: à', 'O português diz "por"; o francês, **"à"**.', [
            ["je m'**intéresse à** l'art", 'eu me interesso por arte'],
          ]),
        ],
      },
    }),
    s('partager', 'verb', {
      definition: 'donner une partie à chacun ; aussi, avoir en commun',
      definitionPt: 'dar uma parte a cada um; também, ter em comum',
      translationPt: 'dividir, compartilhar', english: 'to share', topics: ['actions'],
      examples: [
        x("On ____ l'addition ?", 'partage', 'Vamos dividir a conta?'),
        x('Nous ____ le même avis.', 'partageons', 'Nós temos a mesma opinião.'),
        x('Il a ____ son pain avec moi.', 'partagé', 'Ele dividiu o pão comigo.', 'pc'),
      ],
      explanation: {
        lead: '**Partager** é "dividir" e "compartilhar". Por dentro tem **part** (parte).',
        blocks: [
          block('Dividir a conta', 'Comum entre amigos.', [
            ['on **partage** ?', 'vamos dividir?'],
          ]),
          block('Dividir na matemática', 'Aí o verbo é diviser.', [
            ['**diviser** par deux', 'dividir por dois'],
          ]),
        ],
      },
    }),
    s('adorer', 'verb', {
      definition: 'aimer énormément',
      definitionPt: 'gostar demais',
      translationPt: 'adorar', english: 'to love, to adore', topics: ['feelings'],
      antonym: ['détester', 'detestar'],
      examples: [
        x("J'____ l'odeur des vieux livres.", 'adore', 'Eu adoro o cheiro de livro velho.'),
        x('Ils ont ____ la fin.', 'adoré', 'Eles adoraram o final.', 'pc'),
        x('Les élèves ____ cette histoire.', 'adorent', 'Os alunos adoram esta história.'),
      ],
      explanation: {
        lead: '**Adorer** é "adorar", e o francês usa muito, até para um biscoito.',
        blocks: [
          block('Do menos ao mais', 'Cuidado: "aimer bien" é menos que "aimer".', [
            ["j'**aime bien**", 'eu gosto (um pouco)'],
            ["j'**aime**", 'eu gosto, eu amo'],
            ["j'**adore**", 'eu adoro'],
          ]),
        ],
      },
    }),
    s('détester', 'verb', {
      definition: 'ne pas aimer du tout',
      definitionPt: 'não gostar nem um pouco',
      translationPt: 'detestar', english: 'to hate', topics: ['feelings'],
      antonym: ['adorer', 'adorar'],
      examples: [
        x('Je ____ les fins tristes.', 'déteste', 'Eu detesto finais tristes.'),
        x("Il ____ lire à l'école.", 'détestait', 'Ele detestava ler na escola.', 'im'),
        x('Elles se ____ depuis toujours.', 'détestent', 'Elas se detestam desde sempre.'),
      ],
      explanation: {
        lead: '**Détester** é "detestar". Mais usado e mais leve que **haïr** (odiar).',
        blocks: [
          block('Detestar fazer', 'O segundo verbo vem direto.', [
            ['je **déteste** attendre', 'eu detesto esperar'],
          ]),
        ],
      },
    }),
    s('noter', 'verb', {
      definition: 'écrire pour ne pas oublier ; aussi, donner 8 sur 10 à un élève',
      definitionPt: 'escrever para não esquecer; também, dar 8 de 10 a um aluno',
      translationPt: 'anotar; dar nota', english: 'to write down; to grade', topics: ['work'],
      examples: [
        x("____ le titre, s'il vous plaît.", 'Notez', 'Anotem o título, por favor.', 'i'),
        x('Je ____ les mots nouveaux.', 'note', 'Eu anoto as palavras novas.'),
        x('Tu as ____ son adresse ?', 'noté', 'Você anotou o endereço dela?', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: **noter** é "anotar". "Notar" uma coisa é **remarquer**.',
        blocks: [
          block('Anotar ou notar?', 'Um usa a caneta; o outro, os olhos.', [
            ['je **note** la date', 'eu anoto a data'],
            ['je **remarque** la date', 'eu noto a data'],
          ]),
        ],
      },
    }),
    s('réfléchir', 'verb', {
      definition: 'penser longtemps avant de décider',
      definitionPt: 'pensar muito antes de decidir',
      translationPt: 'refletir, pensar bem', english: 'to think, to reflect', topics: ['actions'],
      examples: [
        x('Laisse-moi ____ un peu.', 'réfléchir', 'Me deixe pensar um pouco.', 'inf'),
        x('____ avant de répondre.', 'Réfléchissez', 'Pensem antes de responder.', 'i'),
        x("J'ai ____, c'est non.", 'réfléchi', 'Pensei bem, e é não.', 'pc'),
      ],
      explanation: {
        lead: '**Réfléchir** é "pensar bem". Segue finir: nous réfléchissons.',
        blocks: [
          block('Penser ou réfléchir?', 'Penser é ter uma ideia; réfléchir é gastar tempo nela.', [
            ['je **pense** à toi', 'eu penso em você'],
            ['je **réfléchis**', 'estou pensando'],
          ]),
          block('Pensar em: à', 'Com **"à"**, como penser.', [
            ['**réfléchir à** la question', 'pensar na questão'],
          ]),
        ],
      },
    }),
    s('selon', 'preposition', {
      definition: "d'après l'idée de quelqu'un",
      definitionPt: 'de acordo com a ideia de alguém',
      translationPt: 'segundo, de acordo com', english: 'according to', topics: ['communication'],
      examples: [
        x('____ moi, ce livre est génial.', 'Selon', 'Na minha opinião, este livro é ótimo.', 'p', { wrong: ['Sans', 'Chez', 'Sous'] }),
        x('____ la météo, il va pleuvoir.', 'Selon', 'Segundo a previsão, vai chover.', 'p', { wrong: ['Sans', 'Chez', 'Sous'] }),
        x('Le prix change ____ la taille.', 'selon', 'O preço muda conforme o tamanho.', 'p', { wrong: ['sans', 'chez', 'sous'] }),
      ],
      explanation: {
        lead: '**Selon** é "segundo", no sentido de "de acordo com". O segundo da fila é **deuxième**.',
        blocks: [
          block('Na minha opinião', 'Três formas de começar.', [
            ['**selon** moi', 'segundo eu, para mim'],
            ['à mon **avis**', 'na minha opinião'],
          ]),
        ],
      },
    }),
    s('car', 'conjunction', {
      definition: "mot pour donner la raison, surtout à l'écrit",
      definitionPt: 'palavra para dar a razão, principalmente na escrita',
      translationPt: 'pois', english: 'because, for', topics: ['communication'],
      synonyms: { 'parce que': 'porque' },
      examples: [
        x('Je lis peu, ____ je travaille beaucoup.', 'car', 'Eu leio pouco, pois trabalho muito.', 'p', { wrong: ['ni', 'donc', 'quand'] }),
        x('Parlez bas, ____ on lit ici.', 'car', 'Falem baixo, pois aqui se lê.', 'i', { wrong: ['ni', 'donc', 'quand'] }),
        x('Il est rentré, ____ il pleuvait.', 'car', 'Ele voltou para casa, pois chovia.', 'pc', { wrong: ['ni', 'donc', 'quand'] }),
      ],
      explanation: {
        lead: '**Car** é "pois". Fica mais na escrita; na conversa, use **parce que**.',
        blocks: [
          block('Nunca começa a resposta', 'Para responder a um "por quê?", só parce que.', [
            ['pourquoi ? **parce que** !', 'por quê? porque sim!'],
          ]),
          block('Outro car', 'O ônibus de viagem se escreve igual.', [
            ['un **car**', 'um ônibus de viagem'],
          ]),
        ],
      },
    }),
    s('dont', 'pronoun', {
      definition: 'mot qui veut dire « de qui » ou « de quoi »',
      definitionPt: 'palavra que quer dizer "de quem" ou "de que"',
      translationPt: 'de que, cujo', english: 'whose, of which', topics: ['descriptions'],
      examples: [
        x("C'est le livre ____ tout le monde parle.", 'dont', 'É o livro de que todo mundo fala.', 'p', { wrong: ['quoi', 'rien', 'quand'] }),
        x("L'auteur ____ j'ai oublié le nom.", 'dont', 'O autor de quem esqueci o nome.', 'pc', { wrong: ['quoi', 'rien', 'quand'] }),
        x("J'ai trouvé ce ____ tu as besoin.", 'dont', 'Achei aquilo de que você precisa.', 'pc', { wrong: ['quoi', 'rien', 'quand'] }),
      ],
      explanation: {
        lead: '**Dont** junta "de" com "que": o livro **de que** eu falo. O "t" é mudo.',
        blocks: [
          block('Com verbos que pedem "de"', 'Parler de, avoir besoin de, se souvenir de.', [
            ["l'homme **dont** je parle", 'o homem de quem eu falo'],
          ]),
          block('Cujo', 'Também faz o trabalho do nosso "cujo".', [
            ['une femme **dont** le fils est pilote', 'uma mulher cujo filho é piloto'],
          ]),
        ],
      },
    }),
    s('finalement', 'adverb', {
      definition: 'à la fin, après tout',
      definitionPt: 'no fim, depois de tudo',
      translationPt: 'no fim das contas', english: 'finally, in the end', topics: ['time'],
      examples: [
        x("____, j'ai choisi le poème.", 'Finalement', 'No fim, eu escolhi o poema.', 'pc', { wrong: ['Personne', 'Très', 'Où'] }),
        x('Il est ____ arrivé à midi.', 'finalement', 'Ele acabou chegando ao meio-dia.', 'pc', { wrong: ['personne', 'très', 'où'] }),
        x("Ce n'est pas si mal, ____.", 'finalement', 'Não é tão ruim, no fim das contas.', 'p', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Finalement** é "no fim das contas". Para "até que enfim!", use **enfin**.',
        blocks: [
          block('Finalement ou enfin?', 'Um conclui; o outro alivia.', [
            ['**finalement**, je reste', 'no fim, eu fico'],
            ['**enfin**, te voilà !', 'até que enfim você chegou!'],
          ]),
        ],
      },
    }),
    s('franchement', 'adverb', {
      definition: 'en disant la vérité, sans se cacher',
      definitionPt: 'dizendo a verdade, sem se esconder',
      translationPt: 'francamente, sinceramente', english: 'frankly', topics: ['communication'],
      examples: [
        x("____, je n'ai pas aimé.", 'Franchement', 'Sinceramente, eu não gostei.', 'pc', { wrong: ['Personne', 'Où', 'Rien'] }),
        x('Dis-moi ____ ce que tu penses.', 'franchement', 'Me diga sinceramente o que você pensa.', 'i', { wrong: ['personne', 'où', 'rien'] }),
        x("C'est ____ ennuyeux.", 'franchement', 'É chato mesmo.', 'p', { wrong: ['personne', 'où', 'rien'] }),
      ],
      explanation: {
        lead: '**Franchement** é "sinceramente". Vem de **franche**, feminino de franc (franco).',
        blocks: [
          block('Francamente!', 'Sozinha, reclama.', [
            ['**franchement** !', 'francamente!'],
          ]),
        ],
      },
    }),
    s('bibliothèque', 'noun', {
      definition: 'lieu où on lit et où on emprunte des livres ; aussi, meuble pour les livres',
      definitionPt: 'lugar onde se lê e se pegam livros; também, móvel para os livros',
      translationPt: 'biblioteca; estante', english: 'library; bookcase', gender: 'f', topics: ['places', 'home'],
      examples: [
        x('La ____ ferme à dix-huit heures.', 'bibliothèque', 'A biblioteca fecha às seis da tarde.'),
        x('Il a une ____ dans sa chambre.', 'bibliothèque', 'Ele tem uma estante no quarto.'),
        x('Les ____ sont gratuites ici.', 'bibliothèques', 'As bibliotecas são gratuitas aqui.'),
      ],
      explanation: {
        lead: '**Bibliothèque** é "biblioteca" e também a estante de livros.',
        blocks: [
          block('Biblioteca ou livraria?', 'Uma empresta; a outra vende.', [
            ['une **bibliothèque**', 'uma biblioteca'],
            ['une **librairie**', 'uma livraria'],
          ]),
          block('BU', 'A biblioteca da universidade vira sigla.', [
            ['la **BU**', 'a biblioteca da universidade', 'la bey'],
          ]),
        ],
      },
    }),
    s('roman', 'noun', {
      definition: 'longue histoire inventée, dans un livre',
      definitionPt: 'longa história inventada, num livro',
      translationPt: 'romance', english: 'novel', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Je lis un ____ policier.', 'roman', 'Estou lendo um romance policial.'),
        x('Son premier ____ se passe en Martinique.', 'roman', 'O primeiro romance dela se passa na Martinica.'),
        x("Il écrit des ____ d'amour.", 'romans', 'Ele escreve romances de amor.'),
      ],
      explanation: {
        lead: "**Roman** é o livro. O romance de namoro é **une histoire d'amour**.",
        blocks: [
          block('Livro ou namoro?', 'O português mistura os dois.', [
            ['un **roman**', 'um romance (livro)'],
            ["une histoire d'**amour**", 'um romance (amor)'],
          ]),
        ],
      },
    }),
    s('poème', 'noun', {
      definition: 'texte court avec des vers',
      definitionPt: 'texto curto com versos',
      translationPt: 'poema', english: 'poem', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Elle connaît ce ____ par cœur.', 'poème', 'Ela sabe este poema de cor.'),
        x("Il m'a écrit un ____.", 'poème', 'Ele me escreveu um poema.', 'pc'),
        x('Ces ____ parlent de la mer.', 'poèmes', 'Estes poemas falam do mar.'),
      ],
      explanation: {
        lead: '**Poème** é "poema". Quem escreve é **poète**; a arte é **poésie**.',
        blocks: [
          block('A família', 'Repare nos acentos.', [
            ['un po**è**me', 'um poema'],
            ['un po**è**te', 'um poeta'],
            ['la po**é**sie', 'a poesia'],
          ]),
        ],
      },
    }),
    s('écrivain', 'noun', {
      definition: 'personne qui écrit des livres',
      definitionPt: 'pessoa que escreve livros',
      translationPt: 'escritor', english: 'writer', gender: 'm', topics: ['work'],
      examples: [
        x('Cet ____ est né à Basse-Pointe.', 'écrivain', 'Este escritor nasceu em Basse-Pointe.', 'pc'),
        x('Elle veut devenir ____.', 'écrivain', 'Ela quer ser escritora.'),
        x('Les ____ se retrouvent au café.', 'écrivains', 'Os escritores se encontram no café.'),
      ],
      explanation: {
        lead: '**Écrivain** é "escritor". O fim é nasal, como em pain.',
        blocks: [
          block('Escritora', 'A forma feminina é bem usada hoje.', [
            ['une **écrivaine**', 'uma escritora'],
          ]),
        ],
      },
    }),
    s('page', 'noun', {
      definition: "un côté d'une feuille de livre",
      definitionPt: 'um lado de uma folha de livro',
      translationPt: 'página', english: 'page', gender: 'f', topics: ['work'],
      examples: [
        x('Tournez la ____.', 'page', 'Virem a página.', 'i'),
        x('Ce livre a mille ____ !', 'pages', 'Este livro tem mil páginas!'),
        x('Je me suis arrêté à la ____ vingt.', 'page', 'Eu parei na página vinte.', 'pc'),
      ],
      explanation: {
        lead: '**Page** é "página". É feminina, uma das poucas em "-age".',
        blocks: [
          block('Virar a página', 'Também para esquecer um amor.', [
            ['tourner la **page**', 'virar a página'],
          ]),
          block('Na internet', 'A página inicial é a de "acolhida".', [
            ["la **page** d'accueil", 'a página inicial'],
          ]),
        ],
      },
    }),
    s('titre', 'noun', {
      definition: "nom d'un livre ou d'un film",
      definitionPt: 'nome de um livro ou de um filme',
      translationPt: 'título', english: 'title', gender: 'm', topics: ['hobbies'],
      examples: [
        x("J'ai oublié le ____ du film.", 'titre', 'Esqueci o título do filme.', 'pc'),
        x('Un bon ____ fait vendre.', 'titre', 'Um bom título ajuda a vender.'),
        x('Les ____ sont sur la première page.', 'titres', 'Os títulos estão na primeira página.'),
      ],
      explanation: {
        lead: '**Titre** é "título". O "e" final não se ouve.',
        blocks: [
          block('Manchete', 'É o título "grande".', [
            ['les gros **titres**', 'as manchetes'],
          ]),
        ],
      },
    }),
    s('article', 'noun', {
      definition: 'texte dans un journal ; aussi, chose à vendre',
      definitionPt: 'texto num jornal; também, coisa à venda',
      translationPt: 'artigo', english: 'article; item', gender: 'm', topics: ['communication', 'money'],
      examples: [
        x('Elle a écrit un ____ sur la bibliothèque.', 'article', 'Ela escreveu um artigo sobre a biblioteca.', 'pc'),
        x("Cet ____ n'est pas en solde.", 'article', 'Este artigo não está em promoção.'),
        x('Les ____ sont le, la et les.', 'articles', 'Os artigos são le, la e les.'),
      ],
      explanation: {
        lead: '**Article** é "artigo": de jornal, de loja e de gramática.',
        blocks: [
          block('Le, la, les', 'Os artigos franceses que você já usa.', [
            ['**le** livre, **la** page', 'o livro, a página'],
          ]),
        ],
      },
    }),
    s('personnage', 'noun', {
      definition: "homme, femme ou animal d'une histoire",
      definitionPt: 'homem, mulher ou animal de uma história',
      translationPt: 'personagem', english: 'character', gender: 'm', topics: ['hobbies', 'people'],
      examples: [
        x('Quel ____ préfères-tu ?', 'personnage', 'Qual personagem você prefere?'),
        x('Le ____ principal est une grand-mère.', 'personnage', 'O personagem principal é uma avó.'),
        x('Les ____ meurent tous à la fin.', 'personnages', 'Os personagens morrem todos no final.'),
      ],
      explanation: {
        lead: '**Personnage** é "personagem", sempre **masculino**, mesmo para mulher.',
        blocks: [
          block('Personagem e pessoa', 'Um é de livro; a outra, da vida real.', [
            ['un **personnage**', 'um personagem'],
            ['une **personne**', 'uma pessoa'],
          ]),
        ],
      },
    }),
    s('avis', 'noun', {
      definition: "ce qu'on pense de quelque chose",
      definitionPt: 'o que se pensa de alguma coisa',
      translationPt: 'opinião', english: 'opinion', gender: 'm', topics: ['communication'],
      synonyms: { opinion: 'opinião' },
      examples: [
        x("À mon ____, c'est trop long.", 'avis', 'Na minha opinião, é longo demais.'),
        x("Elle a changé d'____.", 'avis', 'Ela mudou de ideia.', 'pc'),
        x("Lisez les ____ avant d'acheter.", 'avis', 'Leia as avaliações antes de comprar.', 'i'),
      ],
      explanation: {
        lead: 'Falso amigo: **avis** é "opinião". Um aviso é **un avertissement** ou une annonce.',
        blocks: [
          block('Dar a opinião', 'Comece por aqui.', [
            ['à mon **avis**', 'na minha opinião', 'a mɔ̃n‿avi'],
            ["je change d'**avis**", 'eu mudo de ideia'],
          ]),
        ],
      },
    }),
    s('opinion', 'noun', {
      definition: 'idée personnelle sur un sujet',
      definitionPt: 'ideia pessoal sobre um assunto',
      translationPt: 'opinião', english: 'opinion', gender: 'f', topics: ['communication'],
      synonyms: { avis: 'opinião' },
      examples: [
        x('Chacun a son ____.', 'opinion', 'Cada um tem a sua opinião.'),
        x('Quelle est votre ____ ?', 'opinion', 'Qual é a sua opinião?'),
        x('Leurs ____ sont très différentes.', 'opinions', 'As opiniões deles são muito diferentes.'),
      ],
      explanation: {
        lead: '**Opinion** é "opinião". Na conversa, **avis** é mais comum.',
        blocks: [
          block('Mon, e não ma', 'Antes de vogal, o feminino usa mon.', [
            ['**mon** opinion', 'a minha opinião'],
            ['**mon** amie', 'a minha amiga'],
          ]),
        ],
      },
    }),
    s('sujet', 'noun', {
      definition: 'chose dont on parle',
      definitionPt: 'coisa de que se fala',
      translationPt: 'assunto, tema', english: 'subject, topic', gender: 'm', topics: ['communication'],
      examples: [
        x('Quel est le ____ du livre ?', 'sujet', 'Qual é o tema do livro?'),
        x('Changeons de ____.', 'sujet', 'Vamos mudar de assunto.', 'i'),
        x("C'est un ____ difficile à table.", 'sujet', 'É um assunto difícil à mesa.'),
      ],
      explanation: {
        lead: '**Sujet** é "assunto". Não serve para "um sujeito" (um cara), que é **un type**.',
        blocks: [
          block('Sobre o quê?', 'Para escrever e-mails.', [
            ['au **sujet** de', 'a respeito de'],
          ]),
        ],
      },
    }),
    s('sens', 'noun', {
      definition: 'ce que veut dire un mot ; aussi, direction',
      definitionPt: 'o que uma palavra quer dizer; também, direção',
      translationPt: 'sentido', english: 'meaning; direction', gender: 'm', topics: ['communication', 'transport'],
      examples: [
        x('Je ne comprends pas le ____ de ce mot.', 'sens', 'Eu não entendo o sentido desta palavra.'),
        x("Ça n'a pas de ____ !", 'sens', 'Isso não faz sentido!'),
        x('La rue est à ____ unique.', 'sens', 'A rua é de mão única.'),
      ],
      explanation: {
        lead: '**Sens** é "sentido": de palavra, de rua e do corpo. O **"s"** final se ouve: "sãs".',
        blocks: [
          block('Fazer sentido', 'O francês "tem" sentido.', [
            ['ça a du **sens**', 'faz sentido'],
          ]),
          block('Na rua', 'A placa vermelha.', [
            ['**sens** interdit', 'contramão, proibido entrar'],
            ['**sens** unique', 'mão única'],
          ]),
        ],
      },
    }),
    s('phrase', 'noun', {
      definition: 'groupe de mots avec un sens complet',
      definitionPt: 'grupo de palavras com um sentido completo',
      translationPt: 'frase', english: 'sentence', gender: 'f', topics: ['communication'],
      examples: [
        x('Lis la ____ à voix haute.', 'phrase', 'Leia a frase em voz alta.', 'i'),
        x("Cette ____ n'a pas de verbe.", 'phrase', 'Esta frase não tem verbo.'),
        x('Il parle avec des ____ courtes.', 'phrases', 'Ele fala com frases curtas.'),
      ],
      explanation: {
        lead: '**Phrase** é "frase". O **"ph"** soa "f" e o "s" soa "z".',
        blocks: [
          block('Do menor ao maior', 'Três pedaços da língua.', [
            ['une **lettre**', 'uma letra'],
            ['un **mot**', 'uma palavra'],
            ['une **phrase**', 'uma frase'],
          ]),
        ],
      },
    }),
    s('dictionnaire', 'noun', {
      definition: 'livre qui explique les mots',
      definitionPt: 'livro que explica as palavras',
      translationPt: 'dicionário', english: 'dictionary', gender: 'm', topics: ['work'],
      examples: [
        x('Cherche dans le ____.', 'dictionnaire', 'Procure no dicionário.', 'i'),
        x('Mon ____ est dans mon téléphone.', 'dictionnaire', 'Meu dicionário está no telefone.'),
        x('Il collectionne les vieux ____.', 'dictionnaires', 'Ele coleciona dicionários antigos.'),
      ],
      explanation: {
        lead: '**Dictionnaire** é "dicionário". O "-ário" vira **"-aire"** mais uma vez.',
        blocks: [
          block('Dico', 'Os alunos encurtam assim.', [
            ['un **dico**', 'um dicionário (informal)'],
          ]),
        ],
      },
    }),
    s('silence', 'noun', {
      definition: 'absence de bruit',
      definitionPt: 'ausência de barulho',
      translationPt: 'silêncio', english: 'silence', gender: 'm', topics: ['descriptions'],
      antonym: ['bruit', 'barulho'],
      examples: [
        x("____, s'il vous plaît !", 'Silence', 'Silêncio, por favor!'),
        x("J'aime le ____ du matin.", 'silence', 'Eu gosto do silêncio da manhã.'),
        x('Elle lit en ____.', 'silence', 'Ela lê em silêncio.'),
      ],
      explanation: {
        lead: '**Silence** é "silêncio". O **"en"** é nasal: "si-lãs".',
        blocks: [
          block('Minuto de silêncio', 'A homenagem é igual.', [
            ['une minute de **silence**', 'um minuto de silêncio'],
          ]),
        ],
      },
    }),
    s('société', 'noun', {
      definition: 'ensemble des gens qui vivent ensemble ; aussi, entreprise',
      definitionPt: 'conjunto das pessoas que vivem juntas; também, empresa',
      translationPt: 'sociedade; empresa', english: 'society; company', gender: 'f', topics: ['people', 'work'],
      examples: [
        x('La ____ change vite.', 'société', 'A sociedade muda rápido.'),
        x('Il a créé sa propre ____.', 'société', 'Ele criou a própria empresa.', 'pc'),
        x('Deux ____ veulent ce terrain.', 'sociétés', 'Duas empresas querem este terreno.'),
      ],
      explanation: {
        lead: '**Société** é "sociedade" e também "empresa".',
        blocks: [
          block('Jogo de tabuleiro', 'O francês o chama de jogo "de sociedade".', [
            ['un jeu de **société**', 'um jogo de tabuleiro'],
          ]),
        ],
      },
    }),
    s('esprit', 'noun', {
      definition: "la pensée, l'intelligence ; aussi, fantôme",
      definitionPt: 'o pensamento, a inteligência; também, fantasma',
      translationPt: 'mente, espírito', english: 'mind; spirit', gender: 'm', topics: ['actions'],
      examples: [
        x("Il a l'____ ouvert.", 'esprit', 'Ele tem a mente aberta.'),
        x('Un ____ habite cette maison, dit-on.', 'esprit', 'Dizem que um espírito mora nesta casa.'),
        x('Les grands ____ se rencontrent !', 'esprits', 'Os grandes espíritos se encontram!'),
      ],
      explanation: {
        lead: '**Esprit** é "mente" e "espírito". O "t" final é mudo.',
        blocks: [
          block('Pensamos igual!', 'O que se diz quando duas pessoas têm a mesma ideia.', [
            ['les grands **esprits** se rencontrent', 'grandes mentes pensam igual', 'le ɡʁɑ̃z‿ɛspʁi sə ʁɑ̃kɔ̃tʁ'],
          ]),
        ],
      },
    }),
    s('façon', 'noun', {
      definition: 'manière de faire',
      definitionPt: 'modo de fazer',
      translationPt: 'jeito, maneira', english: 'way', gender: 'f', topics: ['descriptions'],
      examples: [
        x("J'aime sa ____ d'écrire.", 'façon', 'Eu gosto do jeito dela de escrever.'),
        x('Il y a deux ____ de lire ce texte.', 'façons', 'Há duas maneiras de ler este texto.'),
        x('De toute ____, il est trop tard.', 'façon', 'De qualquer jeito, é tarde demais.'),
      ],
      explanation: {
        lead: '**Façon** é "jeito", "maneira". A cedilha faz o "c" soar "s".',
        blocks: [
          block('De qualquer jeito', 'Fecha muita conversa.', [
            ['de toute **façon**', 'de qualquer jeito'],
          ]),
          block('De jeito nenhum', 'Outra frase pronta.', [
            ['en aucune **façon**', 'de jeito nenhum'],
          ]),
        ],
      },
    }),
    s('genre', 'noun', {
      definition: 'sorte, type ; aussi, masculin ou féminin',
      definitionPt: 'tipo, espécie; também, masculino ou feminino',
      translationPt: 'gênero, tipo', english: 'kind, genre; gender', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Quel ____ de livres aimes-tu ?', 'genre', 'De que tipo de livro você gosta?'),
        x("Ce n'est pas mon ____.", 'genre', 'Não faz o meu tipo.'),
        x('Le français a deux ____.', 'genres', 'O francês tem dois gêneros.'),
      ],
      explanation: {
        lead: '**Genre** é "tipo" e "gênero". Soa "jãr", quase numa sílaba só.',
        blocks: [
          block('Tipo assim', 'Os jovens usam igual ao nosso "tipo".', [
            ['il a **genre** vingt ans', 'ele tem tipo vinte anos', 'il a ʒɑ̃ʁ vɛ̃t‿ɑ̃'],
          ]),
        ],
      },
    }),
    s('stylo', 'noun', {
      definition: "objet pour écrire avec de l'encre",
      definitionPt: 'objeto para escrever com tinta',
      translationPt: 'caneta', english: 'pen', gender: 'm', topics: ['work'],
      examples: [
        x('Tu as un ____ ?', 'stylo', 'Você tem uma caneta?'),
        x("Ce ____ n'écrit plus.", 'stylo', 'Esta caneta não escreve mais.'),
        x('Elle a dix ____ dans son sac.', 'stylos', 'Ela tem dez canetas na bolsa.'),
      ],
      explanation: {
        lead: '**Stylo** é "caneta" e é masculino: un stylo.',
        blocks: [
          block('Caneta e lápis', 'Os dois são masculinos.', [
            ['un **stylo**', 'uma caneta'],
            ['un **crayon**', 'um lápis'],
          ]),
        ],
      },
    }),
    s('cours', 'noun', {
      definition: "leçon à l'école",
      definitionPt: 'lição na escola',
      translationPt: 'aula, curso', english: 'class, course', gender: 'm', topics: ['work'],
      examples: [
        x("J'ai ____ à huit heures.", 'cours', 'Eu tenho aula às oito.'),
        x('Le ____ de créole est complet.', 'cours', 'A aula de crioulo está lotada.'),
        x('Elle donne des ____ de piano.', 'cours', 'Ela dá aulas de piano.'),
      ],
      explanation: {
        lead: '**Cours** é "aula" e "curso". O "s" é mudo e existe até no singular.',
        blocks: [
          block('Três que soam igual', '"Cur", todos.', [
            ['un **cours**', 'uma aula'],
            ['la **cour**', 'o pátio'],
            ['**court**', 'curto'],
          ]),
          block('Durante', 'Com au, é "no decorrer".', [
            ["au **cours** de l'année", 'no decorrer do ano'],
          ]),
        ],
      },
    }),
    s('élève', 'noun', {
      definition: "enfant ou jeune qui va à l'école",
      definitionPt: 'criança ou jovem que vai à escola',
      translationPt: 'aluno', english: 'pupil, student', gender: 'm', topics: ['people', 'work'],
      antonym: ['professeur', 'professor'],
      examples: [
        x('Cet ____ pose de bonnes questions.', 'élève', 'Este aluno faz boas perguntas.'),
        x('Les ____ visitent la bibliothèque.', 'élèves', 'Os alunos visitam a biblioteca.'),
        x('Chaque ____ choisit un livre.', 'élève', 'Cada aluno escolhe um livro.'),
      ],
      explanation: {
        lead: '**Élève** é "aluno" e "aluna". O primeiro acento é fechado; o segundo, aberto.',
        blocks: [
          block('Aluno ou universitário?', 'Na universidade, é étudiant.', [
            ['un **élève**', 'um aluno'],
            ['un **étudiant**', 'um universitário'],
          ]),
        ],
      },
    }),
    s('point', 'noun', {
      definition: "petit signe rond à la fin d'une phrase ; aussi, ce qu'on gagne dans un jeu",
      definitionPt: 'pequeno sinal redondo no fim de uma frase; também, o que se ganha num jogo',
      translationPt: 'ponto', english: 'point; period', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Mettez un ____ à la fin.', 'point', 'Ponham um ponto no fim.', 'i'),
        x('Il nous manque deux ____.', 'points', 'Faltam dois pontos para nós.'),
        x("Sur ce ____, je suis d'accord.", 'point', 'Nesse ponto, eu concordo.'),
      ],
      explanation: {
        lead: '**Point** é "ponto". O **"oin"** soa "uã" e o "t" é mudo.',
        blocks: [
          block('Os sinais', 'Em francês, os dois últimos levam espaço antes.', [
            ['un **point**', 'um ponto'],
            ["un **point** d'interrogation", 'um ponto de interrogação', 'œ̃ pwɛ̃ dɛ̃teʁɔɡasjɔ̃'],
          ]),
          block('Ponto de vista', 'A expressão é igual.', [
            ['un **point** de vue', 'um ponto de vista'],
          ]),
        ],
      },
    }),
    s('intéressant', 'adjective', {
      definition: 'qui donne envie de savoir plus',
      definitionPt: 'que dá vontade de saber mais',
      translationPt: 'interessante', english: 'interesting', topics: ['descriptions'],
      antonym: ['ennuyeux', 'chato'],
      examples: [
        x('Ce livre est très ____.', 'intéressant', 'Este livro é muito interessante.'),
        x("C'est une question ____.", 'intéressante', 'É uma pergunta interessante.'),
        x('Il connaît des gens ____.', 'intéressants', 'Ele conhece pessoas interessantes.'),
      ],
      explanation: {
        lead: '**Intéressant** é "interessante". O "t" só se ouve no feminino.',
        blocks: [
          block('Um preço interessante', 'Para o vendedor, quer dizer "barato".', [
            ['un prix **intéressant**', 'um preço bom'],
          ]),
        ],
      },
    }),
    s('ennuyeux', 'adjective', {
      definition: "qui n'amuse pas et qui donne sommeil",
      definitionPt: 'que não diverte e dá sono',
      translationPt: 'chato, entediante', english: 'boring', topics: ['descriptions'],
      antonym: ['intéressant', 'interessante'],
      examples: [
        x('Le début est un peu ____.', 'ennuyeux', 'O começo é um pouco chato.'),
        x('Quelle soirée ____ !', 'ennuyeuse', 'Que noite chata!'),
        x('Les discours sont souvent ____.', 'ennuyeux', 'Os discursos muitas vezes são chatos.'),
      ],
      explanation: {
        lead: '**Ennuyeux** é "chato". O começo soa "ã-nüi", com biquinho.',
        blocks: [
          block('Chato na gíria', 'Muito comum, mas vulgar: use só entre amigos.', [
            ["c'est **chiant**", 'é um saco (vulgar)'],
            ["c'est **ennuyeux**", 'é chato'],
          ]),
        ],
      },
    }),
    s('classique', 'adjective', {
      definition: 'qui plaît depuis longtemps, traditionnel',
      definitionPt: 'que agrada há muito tempo, tradicional',
      translationPt: 'clássico', english: 'classic, classical', topics: ['descriptions'],
      examples: [
        x('Elle écoute de la musique ____.', 'classique', 'Ela ouve música clássica.'),
        x("C'est une erreur ____.", 'classique', 'É um erro clássico.'),
        x('Il préfère les auteurs ____.', 'classiques', 'Ele prefere os autores clássicos.'),
      ],
      explanation: {
        lead: '**Classique** é "clássico" e "clássica". O "-ico" virou **"-ique"**.',
        blocks: [
          block('Um clássico', 'Também é substantivo, para livro e para jogo.', [
            ['un **classique**', 'um clássico'],
          ]),
        ],
      },
    }),
    s('amusant', 'adjective', {
      definition: 'qui fait rire ou sourire',
      definitionPt: 'que faz rir ou sorrir',
      translationPt: 'divertido', english: 'fun, amusing', topics: ['descriptions'],
      synonyms: { drôle: 'engraçado' }, antonym: ['ennuyeux', 'chato'],
      examples: [
        x('Ce conte est très ____.', 'amusant', 'Este conto é muito divertido.'),
        x('Elle a une façon ____ de parler.', 'amusante', 'Ela tem um jeito divertido de falar.'),
        x('Tes amis sont ____.', 'amusants', 'Seus amigos são divertidos.'),
      ],
      explanation: {
        lead: '**Amusant** é "divertido". Vem de s\'amuser.',
        blocks: [
          block('Amusant ou drôle?', 'Drôle faz rir alto; amusant, sorrir.', [
            ['un jeu **amusant**', 'um jogo divertido'],
            ['un film **drôle**', 'um filme engraçado'],
          ]),
        ],
      },
    }),
    s('stupide', 'adjective', {
      definition: "qui n'est pas intelligent",
      definitionPt: 'que não é inteligente',
      translationPt: 'burro, idiota', english: 'stupid', topics: ['descriptions'],
      synonyms: { bête: 'bobo' }, antonym: ['intelligent', 'inteligente'],
      examples: [
        x("C'est une idée ____.", 'stupide', 'É uma ideia idiota.'),
        x('Je me sens ____.', 'stupide', 'Eu me sinto burro.'),
        x('Il pose des questions ____.', 'stupides', 'Ele faz perguntas idiotas.'),
      ],
      explanation: {
        lead: '**Stupide** é "burro". Falso amigo: não é "estúpido" de grosseiro.',
        blocks: [
          block('Burro ou grosso?', 'Quem é mal-educado é impoli.', [
            ['il est **stupide**', 'ele é burro'],
            ['il est **impoli**', 'ele é grosso'],
          ]),
        ],
      },
    }),
    s('silencieux', 'adjective', {
      definition: 'qui ne fait pas de bruit',
      definitionPt: 'que não faz barulho',
      translationPt: 'silencioso', english: 'silent, quiet', topics: ['descriptions'],
      antonym: ['bruyant', 'barulhento'],
      examples: [
        x('La salle est ____.', 'silencieuse', 'A sala está silenciosa.'),
        x('Son moteur est très ____.', 'silencieux', 'O motor dele é muito silencioso.'),
        x('Des lecteurs ____ tournent les pages.', 'silencieux', 'Leitores silenciosos viram as páginas.'),
      ],
      explanation: {
        lead: '**Silencieux** é "silencioso". O "-oso" vira **"-eux"**, e "-osa", **"-euse"**.',
        blocks: [
          block('No celular', 'A opção do botão lateral.', [
            ['en mode **silencieux**', 'no modo silencioso'],
          ]),
        ],
      },
    }),
    s('sérieux', 'adjective', {
      definition: 'qui ne rit pas, qui travaille bien',
      definitionPt: 'que não ri, que trabalha bem',
      translationPt: 'sério', english: 'serious', topics: ['descriptions'],
      antonym: ['drôle', 'engraçado'],
      examples: [
        x('Tu es ____ ou tu plaisantes ?', 'sérieux', 'Você está falando sério ou brincando?'),
        x("C'est une élève très ____.", 'sérieuse', 'É uma aluna muito aplicada.'),
        x('Ils prennent un air ____.', 'sérieux', 'Eles fazem cara de sério.'),
      ],
      explanation: {
        lead: '**Sérieux** é "sério". Para um aluno, é um elogio: aplicado.',
        blocks: [
          block('Sério?!', 'Entre amigos, mostra espanto.', [
            ['**sérieux** ?', 'sério?'],
          ]),
          block('Levar a sério', 'O francês põe "au".', [
            ['prendre au **sérieux**', 'levar a sério'],
          ]),
        ],
      },
    }),
    s('complet', 'adjective', {
      definition: 'avec toutes ses parties ; aussi, plein',
      definitionPt: 'com todas as suas partes; também, cheio',
      translationPt: 'completo; lotado', english: 'complete; full', topics: ['descriptions'],
      examples: [
        x("Il me manque un tome, ce n'est pas ____.", 'complet', 'Falta um volume, não está completo.'),
        x("L'histoire ____ est dans ce livre.", 'complète', 'A história completa está neste livro.'),
        x('Désolé, nous sommes ____.', 'complets', 'Desculpe, estamos lotados.'),
      ],
      explanation: {
        lead: '**Complet** é "completo" e "lotado". No feminino, ganha acento: complète.',
        blocks: [
          block('Complet e complète', 'O "t" acorda e o "e" abre.', [
            ['un hôtel compl**et**', 'um hotel lotado'],
            ['une liste compl**ète**', 'uma lista completa'],
          ]),
          block('Pão integral', 'É o pão "completo".', [
            ['du pain **complet**', 'pão integral'],
          ]),
        ],
      },
    }),
  ],
}
