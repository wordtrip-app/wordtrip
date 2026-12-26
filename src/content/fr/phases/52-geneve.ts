import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 52: Geneva. Diplomacy: negotiations, treaties, neutrality and the art of agreeing.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:02'].boss

export const phase52: Phase = {
  id: 'fr:b2:02',
  number: 52,
  cefr: 'B2',
  city: 'Genebra',
  region: 'Suíça',
  arrival: "O jato d'água molha o micro-ônibus, que agradece o banho. Nesta cidade, até os cisnes parecem estar negociando alguma coisa. Fale baixo e chegue na hora.",
  senses: [
    s('déclarer', 'verb', {
      definition: 'dire de façon officielle',
      definitionPt: 'dizer de forma oficial',
      translationPt: 'declarar', english: 'to declare', topics: ['communication'],
      examples: [
        x("Le ministre ____ qu'il a faim.", 'déclare', 'O ministro declara que está com fome.'),
        x('Ils ont ____ la guerre aux moustiques.', 'déclaré', 'Eles declararam guerra aos mosquitos.', 'pc'),
        x('Vous devez ____ ce fromage à la douane.', 'déclarer', 'O senhor deve declarar este queijo na alfândega.', 'inf'),
      ],
      explanation: {
        lead: 'Você já disse **rien à déclarer** na alfândega!',
        blocks: [
          block('Declaração', 'De amor ou de imposto.', [
            ["une **déclaration** d'amour", 'uma declaração de amor'],
          ]),
        ],
      },
    }),
    s('consulter', 'verb', {
      definition: "demander un avis ; aussi, regarder pour s'informer",
      definitionPt: 'pedir uma opinião; também, olhar para se informar',
      translationPt: 'consultar', english: 'to consult', topics: ['actions', 'communication'],
      examples: [
        x('____ un médecin avant de partir.', 'Consultez', 'Consulte um médico antes de partir.', 'i'),
        x('Elle ____ sa montre toutes les minutes.', 'consulte', 'Ela consulta o relógio a cada minuto.'),
        x("On n'a pas ____ les voisins.", 'consulté', 'Não consultaram os vizinhos.', 'pc'),
      ],
      explanation: {
        lead: 'Médico, dicionário ou celular: tudo se **consulte**.',
        blocks: [
          block('Horário do médico', 'Na porta.', [
            ['heures de **consultation**', 'horário de atendimento'],
          ]),
        ],
      },
    }),
    s('interpréter', 'verb', {
      definition: 'expliquer le sens ; aussi, jouer un rôle ou un morceau',
      definitionPt: 'explicar o sentido; também, fazer um papel ou tocar uma peça',
      translationPt: 'interpretar', english: 'to interpret', topics: ['communication', 'music'],
      examples: [
        x('Elle ____ le silence du président.', 'interprète', 'Ela interpreta o silêncio do presidente.'),
        x('Comment ____ ce sourire ?', 'interpréter', 'Como interpretar este sorriso?', 'inf'),
        x('Il a mal ____ mes gestes.', 'interprété', 'Ele interpretou mal os meus gestos.', 'pc'),
      ],
      explanation: {
        lead: "**L'interprète** traduz falando; **le traducteur**, escrevendo.",
        blocks: [
          block('Quem faz', 'Nos fones de ouvido da reunião.', [
            ['une **interprète** de conférence', 'uma intérprete de conferência'],
          ]),
        ],
      },
    }),
    s('apaiser', 'verb', {
      definition: 'rendre plus calme',
      definitionPt: 'tornar mais calmo',
      translationPt: 'acalmar, apaziguar', english: 'to soothe', topics: ['actions', 'feelings'],
      synonyms: { calmer: 'acalmar' },
      examples: [
        x('Sa voix ____ tout le monde.', 'apaise', 'A voz dela acalma todo mundo.'),
        x('Un chocolat a ____ les ministres.', 'apaisé', 'Um chocolate acalmou os ministros.', 'pc'),
        x('Il faut ____ les esprits.', 'apaiser', 'É preciso acalmar os ânimos.', 'inf'),
      ],
      explanation: {
        lead: 'Dentro está **paix**, paz.',
        blocks: [
          block('A raiz', 'Uma palavra curta e importante.', [
            ['faire la **paix**', 'fazer as pazes'],
          ]),
        ],
      },
    }),
    s('débattre', 'verb', {
      definition: 'échanger des idées opposées',
      definitionPt: 'trocar ideias opostas',
      translationPt: 'debater', english: 'to debate', topics: ['communication'],
      examples: [
        x('Ils ____ depuis trois jours.', 'débattent', 'Eles debatem há três dias.'),
        x('On a ____ du menu.', 'débattu', 'Debatemos o cardápio.', 'pc'),
        x("Je n'ai pas envie de ____ ce soir.", 'débattre', 'Não estou com vontade de debater esta noite.', 'inf'),
      ],
      explanation: {
        lead: 'Como **battre**. **Prix à débattre**, no anúncio, é "preço a combinar".',
        blocks: [
          block('No anúncio', 'Bicicleta usada.', [
            ['prix à **débattre**', 'preço a combinar'],
          ]),
        ],
      },
    }),
    s('ratifier', 'verb', {
      definition: 'confirmer un texte officiel par un vote ou une signature',
      definitionPt: 'confirmar um texto oficial com voto ou assinatura',
      translationPt: 'ratificar', english: 'to ratify', topics: ['actions', 'work'],
      examples: [
        x('Vingt pays ont ____ le texte.', 'ratifié', 'Vinte países ratificaram o texto.', 'pc'),
        x('Le parlement doit ____ cette loi.', 'ratifier', 'O parlamento precisa ratificar esta lei.', 'inf'),
        x('La Suisse ____, mais prend son temps.', 'ratifie', 'A Suíça ratifica, mas sem pressa.'),
      ],
      explanation: {
        lead: 'Primeiro se assina; depois, em casa, se **ratifie**.',
        blocks: [
          block('A ordem', 'Do papel à lei.', [
            ['signer, puis **ratifier**', 'assinar, depois ratificar'],
          ]),
        ],
      },
    }),
    s('accord', 'noun', {
      definition: 'fait de penser ou de décider la même chose',
      definitionPt: 'fato de pensar ou decidir a mesma coisa',
      translationPt: 'acordo', english: 'agreement', gender: 'm', topics: ['communication'],
      antonym: ['désaccord', 'desacordo'],
      examples: [
        x('Enfin un ____, à quatre heures du matin !', 'accord', 'Até que enfim um acordo, às quatro da manhã!'),
        x('Les ____ se signent avec un beau stylo.', 'accords', 'Os acordos se assinam com uma caneta bonita.'),
        x('Il joue trois ____ à la guitare.', 'accords', 'Ele toca três acordes no violão.'),
      ],
      explanation: {
        lead: 'Você diz **d\'accord** desde o A1: "de acordo".',
        blocks: [
          block('O de sempre', 'Agora você vê a palavra dentro.', [
            ["d'**accord** !", 'está bem!'],
          ]),
        ],
      },
    }),
    s('conflit', 'noun', {
      definition: 'lutte ou grande dispute',
      definitionPt: 'luta ou grande briga',
      translationPt: 'conflito', english: 'conflict', gender: 'm', topics: ['communication', 'people'],
      antonym: ['paix', 'paz'],
      examples: [
        x('Le ____ dure depuis dix ans.', 'conflit', 'O conflito dura há dez anos.'),
        x('Elle évite les ____ au bureau.', 'conflits', 'Ela evita conflitos no escritório.'),
        x('Un ____ entre voisins, pour un arbre.', 'conflit', 'Um conflito entre vizinhos, por causa de uma árvore.'),
      ],
      explanation: {
        lead: 'O "t" é mudo: "kõ-fli".',
        blocks: [
          block('Agenda cheia', 'Não é briga.', [
            ["un **conflit** d'intérêts", 'um conflito de interesses'],
          ]),
        ],
      },
    }),
    s('nation', 'noun', {
      definition: 'peuple qui forme un pays',
      definitionPt: 'povo que forma um país',
      translationPt: 'nação', english: 'nation', gender: 'f', topics: ['people', 'places'],
      examples: [
        x('Cent quatre-vingt-treize ____, une seule machine à café.', 'nations', 'Cento e noventa e três nações, uma só máquina de café.'),
        x('Toute la ____ regarde le match.', 'nation', 'A nação inteira assiste ao jogo.'),
        x('Une ____ de montagnes et de banques.', 'nation', 'Uma nação de montanhas e bancos.'),
      ],
      explanation: {
        lead: 'A **ONU** em francês é a mesma sigla: lê-se "ô-nu".',
        blocks: [
          block('ONU', 'As bandeiras na entrada.', [
            ['les **Nations** unies', 'as Nações Unidas'],
          ]),
        ],
      },
    }),
    s('gouvernement', 'noun', {
      definition: 'groupe qui dirige un pays',
      definitionPt: 'grupo que dirige um país',
      translationPt: 'governo', english: 'government', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ a changé hier.', 'gouvernement', 'O governo mudou ontem.', 'pc'),
        x('Deux ____ se parlent enfin.', 'gouvernements', 'Dois governos finalmente conversam.'),
        x('Le ____ promet moins de papiers.', 'gouvernement', 'O governo promete menos papelada.'),
      ],
      explanation: {
        lead: 'Em francês sobra um "e" no meio: gouvern**e**ment.',
        blocks: [
          block('Governar', 'O verbo.', [
            ['**gouverner** un pays', 'governar um país'],
          ]),
        ],
      },
    }),
    s('ministre', 'noun', {
      definition: 'membre qui dirige un domaine, comme la santé',
      definitionPt: 'membro que dirige uma área, como a saúde',
      translationPt: 'ministro', english: 'minister', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('La ____ arrive à vélo.', 'ministre', 'A ministra chega de bicicleta.'),
        x('Les ____ sortent par la porte de derrière.', 'ministres', 'Os ministros saem pela porta dos fundos.'),
        x('Le ____ a oublié son discours.', 'ministre', 'O ministro esqueceu o discurso.', 'pc'),
      ],
      explanation: {
        lead: '**Le** ou **la ministre**. O chefe deles na França: **le Premier ministre**.',
        blocks: [
          block('O chefe', 'Com maiúscula no "P".', [
            ['le Premier **ministre**', 'o primeiro-ministro'],
          ]),
        ],
      },
    }),
    s('ambassadeur', 'noun', {
      definition: "personne qui représente son pays à l'étranger",
      definitionPt: 'pessoa que representa o seu país no exterior',
      translationPt: 'embaixador', english: 'ambassador', gender: 'm', topics: ['people', 'work'],
      examples: [
        x("L'____ parle six langues.", 'ambassadeur', 'O embaixador fala seis línguas.'),
        x('Les ____ ont bien mangé.', 'ambassadeurs', 'Os embaixadores comeram bem.', 'pc'),
        x('Il est ____ du bon café.', 'ambassadeur', 'Ele é embaixador do bom café.'),
      ],
      explanation: {
        lead: "Feminino **ambassadrice**. Onde trabalha: **l'ambassade**.",
        blocks: [
          block('Perdeu o passaporte?', 'Corra para lá.', [
            ["l'**ambassade** du Brésil", 'a embaixada do Brasil'],
          ]),
        ],
      },
    }),
    s('organisation', 'noun', {
      definition: 'groupe avec un but commun ; aussi, façon de préparer',
      definitionPt: 'grupo com um objetivo comum; também, jeito de preparar',
      translationPt: 'organização', english: 'organization', gender: 'f', topics: ['work'],
      examples: [
        x("L'____ a son siège ici.", 'organisation', 'A organização tem a sede aqui.'),
        x('Quelle ____, bravo !', 'organisation', 'Que organização, parabéns!'),
        x('Quarante ____ partagent ce parking.', 'organisations', 'Quarenta organizações dividem este estacionamento.'),
      ],
      explanation: {
        lead: 'Com "s" no meio: organi**s**ation, som de "z".',
        blocks: [
          block('O verbo', 'Para festa e bagunça.', [
            ['**organiser** une fête', 'organizar uma festa'],
          ]),
        ],
      },
    }),
    s('réfugié', 'noun', {
      definition: 'personne qui a dû fuir son pays',
      definitionPt: 'pessoa que teve de fugir do seu país',
      translationPt: 'refugiado', english: 'refugee', gender: 'm', topics: ['people'],
      examples: [
        x('Les ____ attendent leurs papiers.', 'réfugiés', 'Os refugiados esperam os documentos.'),
        x('Un ____ enseigne la cuisine de chez lui.', 'réfugié', 'Um refugiado ensina a cozinha da terra dele.'),
        x('Elle aide un ____ à trouver un appartement.', 'réfugié', 'Ela ajuda um refugiado a encontrar um apartamento.'),
      ],
      explanation: {
        lead: 'Feminino **réfugiée**. O lugar seguro: **un refuge**.',
        blocks: [
          block('O verbo', 'Da chuva também.', [
            ['se **réfugier** sous un arbre', 'refugiar-se debaixo de uma árvore'],
          ]),
        ],
      },
    }),
    s('humanitaire', 'adjective', {
      definition: 'qui aide les gens en danger',
      definitionPt: 'que ajuda as pessoas em perigo',
      translationPt: 'humanitário', english: 'humanitarian', topics: ['people', 'descriptions'],
      examples: [
        x("L'aide ____ arrive par avion.", 'humanitaire', 'A ajuda humanitária chega de avião.'),
        x('Il travaille pour une association ____.', 'humanitaire', 'Ele trabalha para uma associação humanitária.'),
        x('Trois camions ____ traversent la frontière.', 'humanitaires', 'Três caminhões humanitários atravessam a fronteira.'),
      ],
      explanation: {
        lead: 'A Cruz Vermelha nasceu aqui, em 1863.',
        blocks: [
          block('Nascida em Genebra', 'A bandeira suíça ao contrário.', [
            ['la Croix-**Rouge**', 'a Cruz Vermelha'],
          ]),
        ],
      },
    }),
    s('diplomatie', 'noun', {
      definition: 'art de régler les problèmes entre pays, ou sans vexer personne',
      definitionPt: 'arte de resolver problemas entre países, ou sem ofender ninguém',
      translationPt: 'diplomacia', english: 'diplomacy', gender: 'f', topics: ['communication', 'people'],
      examples: [
        x('Il a dit non avec ____.', 'diplomatie', 'Ele disse não com diplomacia.', 'pc'),
        x('La ____ demande de la patience et du café.', 'diplomatie', 'A diplomacia exige paciência e café.'),
        x('Sans ____, pas de paix.', 'diplomatie', 'Sem diplomacia, não há paz.'),
      ],
      explanation: {
        lead: 'O "t" soa "s": "di-plo-ma-ssi".',
        blocks: [
          block('"-tie" com som de "ssi"', 'A mesma regra.', [
            ['la démocra**tie**', 'a democracia'],
          ]),
        ],
      },
    }),
    s('neutre', 'adjective', {
      definition: 'qui ne prend pas parti',
      definitionPt: 'que não toma partido',
      translationPt: 'neutro', english: 'neutral', topics: ['descriptions', 'communication'],
      examples: [
        x('La Suisse est restée ____.', 'neutre', 'A Suíça permaneceu neutra.', 'pc'),
        x('Je suis ____, je mange chez les deux.', 'neutre', 'Sou neutro, como na casa dos dois.'),
        x('Des couleurs ____, pour ne fâcher personne.', 'neutres', 'Cores neutras, para não irritar ninguém.'),
      ],
      explanation: {
        lead: 'Vale para país, juiz, sabonete e parede bege.',
        blocks: [
          block('Terreno neutro', 'Onde ninguém joga em casa.', [
            ['un terrain **neutre**', 'um campo neutro'],
          ]),
        ],
      },
    }),
    s('neutralité', 'noun', {
      definition: 'fait de ne pas prendre parti',
      definitionPt: 'fato de não tomar partido',
      translationPt: 'neutralidade', english: 'neutrality', gender: 'f', topics: ['people', 'descriptions'],
      examples: [
        x('La ____ suisse date de 1815.', 'neutralité', 'A neutralidade suíça é de 1815.'),
        x('Gardez votre ____, même devant le dessert.', 'neutralité', 'Mantenha a sua neutralidade, mesmo diante da sobremesa.', 'i'),
        x('Sa ____ agace ses deux sœurs.', 'neutralité', 'A neutralidade dele irrita as duas irmãs.'),
      ],
      explanation: {
        lead: '**-ité**, "-idade", feminino: a mesma chave de sempre.',
        blocks: [
          block('Mais uma', 'Tudo o que termina assim.', [
            ['la tranquill**ité**', 'a tranquilidade'],
          ]),
        ],
      },
    }),
    s('discours', 'noun', {
      definition: "texte qu'on dit devant un public",
      definitionPt: 'texto que se diz diante de um público',
      translationPt: 'discurso', english: 'speech', gender: 'm', topics: ['communication'],
      examples: [
        x('Son ____ a duré deux heures.', 'discours', 'O discurso dele durou duas horas.', 'pc'),
        x("Pas de grands ____, s'il te plaît.", 'discours', 'Nada de grandes discursos, por favor.'),
        x('Elle répète son ____ devant le chat.', 'discours', 'Ela ensaia o discurso diante do gato.'),
      ],
      explanation: {
        lead: 'O "s" final já está no singular e é mudo.',
        blocks: [
          block('Fazer um discurso', 'Em casamento.', [
            ['**faire** un discours', 'fazer um discurso'],
          ]),
        ],
      },
    }),
    s('débat', 'noun', {
      definition: "échange d'idées opposées",
      definitionPt: 'troca de ideias opostas',
      translationPt: 'debate', english: 'debate', gender: 'm', topics: ['communication'],
      examples: [
        x('Le ____ est clos, allons manger.', 'débat', 'O debate está encerrado, vamos comer.'),
        x('Les ____ à la télé finissent en cris.', 'débats', 'Os debates na TV acabam em gritos.'),
        x('Ouvrons le ____ !', 'débat', 'Vamos abrir o debate!', 'i'),
      ],
      explanation: {
        lead: 'Do verbo **débattre**. O "t" é mudo.',
        blocks: [
          block('Sem dúvida', 'Quando está tudo certo.', [
            ["il n'y a pas de **débat**", 'não há discussão'],
          ]),
        ],
      },
    }),
    s('séance', 'noun', {
      definition: "temps d'une réunion ou d'un spectacle",
      definitionPt: 'tempo de uma reunião ou de um espetáculo',
      translationPt: 'sessão', english: 'session', gender: 'f', topics: ['time', 'work'],
      examples: [
        x('La ____ est ouverte !', 'séance', 'Está aberta a sessão!'),
        x('On va à la ____ de vingt heures ?', 'séance', 'Vamos à sessão das oito da noite?'),
        x('Les ____ du matin sont calmes.', 'séances', 'As sessões da manhã são calmas.'),
      ],
      explanation: {
        lead: 'No cinema, na ONU ou no psicólogo: sempre **une séance**.',
        blocks: [
          block('Agora mesmo', 'Expressão antiga.', [
            ['**séance** tenante', 'na mesma hora'],
          ]),
        ],
      },
    }),
    s('délégation', 'noun', {
      definition: 'groupe envoyé pour représenter un pays',
      definitionPt: 'grupo enviado para representar um país',
      translationPt: 'delegação', english: 'delegation', gender: 'f', topics: ['people', 'work'],
      examples: [
        x('La ____ brésilienne danse déjà.', 'délégation', 'A delegação brasileira já está dançando.'),
        x("Deux ____ refusent de s'asseoir.", 'délégations', 'Duas delegações se recusam a sentar.'),
        x('Une ____ de cinq personnes et un perroquet.', 'délégation', 'Uma delegação de cinco pessoas e um papagaio.'),
      ],
      explanation: {
        lead: 'Cada membro é **un délégué**, **une déléguée**. Na escola, é o representante de turma!',
        blocks: [
          block('Na escola', 'Eleito pelos colegas.', [
            ['le **délégué** de classe', 'o representante de turma'],
          ]),
        ],
      },
    }),
    s('compromis', 'noun', {
      definition: 'solution où chacun laisse un peu',
      definitionPt: 'solução em que cada um cede um pouco',
      translationPt: 'meio-termo, acordo', english: 'compromise', gender: 'm', topics: ['communication'],
      examples: [
        x('On a trouvé un ____.', 'compromis', 'Encontramos um meio-termo.', 'pc'),
        x('Le ____ : fondue le lundi, pizza le mardi.', 'compromis', 'O meio-termo: fondue na segunda, pizza na terça.'),
        x('Le couple vit de petits ____.', 'compromis', 'O casal vive de pequenos acordos.'),
      ],
      explanation: {
        lead: 'Falso amigo! Compromisso na agenda é **un rendez-vous** ou **un engagement**.',
        blocks: [
          block('Compromisso', 'O da agenda.', [
            ["j'ai un **rendez-vous**", 'tenho um compromisso'],
          ]),
        ],
      },
    }),
    s('décision', 'noun', {
      definition: 'choix fait après avoir réfléchi',
      definitionPt: 'escolha feita depois de pensar',
      translationPt: 'decisão', english: 'decision', gender: 'f', topics: ['actions', 'communication'],
      examples: [
        x('Prendre une ____ à jeun ? Jamais.', 'décision', 'Tomar uma decisão em jejum? Nunca.'),
        x('Ta ____ me surprend.', 'décision', 'A sua decisão me surpreende.'),
        x('Les ____ se prennent à la pause.', 'décisions', 'As decisões se tomam no intervalo.'),
      ],
      explanation: {
        lead: 'Como em português, toma-se: **prendre une décision**.',
        blocks: [
          block('O verbo', 'O de todo dia.', [
            ["j'ai **décidé** de rester", 'decidi ficar'],
          ]),
        ],
      },
    }),
    s('majorité', 'noun', {
      definition: 'plus grand nombre ; aussi, âge de dix-huit ans',
      definitionPt: 'maior número; também, idade de dezoito anos',
      translationPt: 'maioria, maioridade', english: 'majority', gender: 'f', topics: ['people'],
      antonym: ['minorité', 'minoria'],
      examples: [
        x('La ____ a dit oui.', 'majorité', 'A maioria disse sim.', 'pc'),
        x('La ____ des gens préfère le chocolat.', 'majorité', 'A maioria das pessoas prefere chocolate.'),
        x('Elle fête sa ____ samedi.', 'majorité', 'Ela festeja a maioridade no sábado.'),
      ],
      explanation: {
        lead: 'Uma palavra para duas nossas: maioria e maioridade.',
        blocks: [
          block('Quase sempre', 'Mais usado na fala.', [
            ['**la plupart** des gens', 'a maioria das pessoas'],
          ]),
        ],
      },
    }),
    s('veto', 'noun', {
      definition: 'droit de dire non et de tout bloquer',
      definitionPt: 'direito de dizer não e bloquear tudo',
      translationPt: 'veto', english: 'veto', gender: 'm', topics: ['communication', 'people'],
      examples: [
        x('Un seul pays a mis son ____.', 'veto', 'Um único país pôs o seu veto.', 'pc'),
        x('Maman a un droit de ____ sur le menu.', 'veto', 'A mamãe tem direito de veto sobre o cardápio.'),
        x('Encore un ____, et je rentre.', 'veto', 'Mais um veto, e eu vou embora.'),
      ],
      explanation: {
        lead: '**Mettre son veto à** algo. Em latim: "eu proíbo".',
        blocks: [
          block('Cuidado!', 'Com acento, é outra coisa.', [
            ['le **véto** du chien', 'o vet do cachorro'],
          ]),
        ],
      },
    }),
    s('convention', 'noun', {
      definition: 'accord officiel ; aussi, habitude acceptée par tous',
      definitionPt: 'acordo oficial; também, hábito aceito por todos',
      translationPt: 'convenção', english: 'convention', gender: 'f', topics: ['communication', 'people'],
      examples: [
        x('Les ____ de Genève protègent les blessés.', 'conventions', 'As Convenções de Genebra protegem os feridos.'),
        x('Cette ____ a changé le monde.', 'convention', 'Esta convenção mudou o mundo.', 'pc'),
        x('Il se moque des ____.', 'conventions', 'Ele não liga para as convenções.'),
      ],
      explanation: {
        lead: 'As de Genebra são quatro e protegem quem não luta mais.',
        blocks: [
          block('Combinado', 'O verbo da família.', [
            ['comme **convenu**', 'como combinado'],
          ]),
        ],
      },
    }),
    s('désaccord', 'noun', {
      definition: "différence d'opinion",
      definitionPt: 'diferença de opinião',
      translationPt: 'desacordo, divergência', english: 'disagreement', gender: 'm', topics: ['communication'],
      antonym: ['accord', 'acordo'],
      examples: [
        x('Nous avons un petit ____.', 'désaccord', 'Temos uma pequena divergência.'),
        x('Le ____ porte sur une virgule.', 'désaccord', 'O desacordo é por causa de uma vírgula.'),
        x("Malgré nos ____, je t'estime.", 'désaccords', 'Apesar das nossas divergências, eu estimo você.'),
      ],
      explanation: {
        lead: '**dés-** é o nosso "des-". Diante de vogal, soa "z".',
        blocks: [
          block('Discordar', 'Do jeito educado.', [
            ["je ne suis pas d'**accord**", 'não concordo'],
          ]),
        ],
      },
    }),
    s('malentendu', 'noun', {
      definition: "erreur parce qu'on a mal compris",
      definitionPt: 'erro porque se entendeu mal',
      translationPt: 'mal-entendido', english: 'misunderstanding', gender: 'm', topics: ['communication'],
      examples: [
        x("C'est un ____, monsieur le juge !", 'malentendu', 'É um mal-entendido, senhor juiz!'),
        x('Un ____ a failli tout gâcher.', 'malentendu', 'Um mal-entendido quase estragou tudo.', 'pc'),
        x('La politesse évite les ____.', 'malentendus', 'A educação evita mal-entendidos.'),
      ],
      explanation: {
        lead: '**Mal** + **entendu** (ouvido): ouviu mal, entendeu errado.',
        blocks: [
          block('Peça por peça', 'Junto e sem hífen.', [
            ["j'ai **mal entendu**", 'ouvi mal'],
          ]),
        ],
      },
    }),
    s('ponctuel', 'adjective', {
      definition: "qui arrive à l'heure",
      definitionPt: 'que chega na hora',
      translationPt: 'pontual', english: 'punctual', topics: ['time', 'descriptions'],
      examples: [
        x('Les trains suisses sont ____.', 'ponctuels', 'Os trens suíços são pontuais.'),
        x('Sois ____, pour une fois.', 'ponctuel', 'Seja pontual, pelo menos uma vez.', 'i'),
        x('Une ambassadrice toujours ____.', 'ponctuelle', 'Uma embaixadora sempre pontual.'),
      ],
      explanation: {
        lead: 'Feminino **ponctuelle**. O elogio máximo na Suíça.',
        blocks: [
          block('Na hora', 'O dia a dia.', [
            ["être à l'**heure**", 'chegar na hora'],
          ]),
        ],
      },
    }),
    s('horloger', 'noun', {
      definition: 'personne qui fait ou répare des montres',
      definitionPt: 'pessoa que faz ou conserta relógios',
      translationPt: 'relojoeiro', english: 'watchmaker', gender: 'm', topics: ['work'],
      examples: [
        x("L'____ travaille avec une loupe.", 'horloger', 'O relojoeiro trabalha com uma lupa.'),
        x("Un ____ n'est jamais en retard.", 'horloger', 'Um relojoeiro nunca se atrasa.'),
        x('Des ____ de cinq générations.', 'horlogers', 'Relojoeiros de cinco gerações.'),
      ],
      explanation: {
        lead: 'De **horloge**, o relógio de parede. O de pulso é **une montre**.',
        blocks: [
          block('Relógio ou relógio?', 'Parede ou pulso.', [
            ['une **montre** suisse', 'um relógio (de pulso) suíço'],
          ]),
        ],
      },
    }),
    s('jet', 'noun', {
      definition: 'eau qui sort avec force ; aussi, avion rapide',
      definitionPt: 'água que sai com força; também, avião rápido',
      translationPt: 'jato', english: 'jet', gender: 'm', topics: ['nature', 'transport'],
      examples: [
        x("Le ____ d'eau monte à cent quarante mètres.", 'jet', "O jato d'água sobe a cento e quarenta metros."),
        x("On les a mouillés d'un seul ____.", 'jet', 'Foram molhados com um só jato.', 'pc'),
        x("Des ____ privés dorment à l'aéroport.", 'jets', 'Jatos particulares dormem no aeroporto.'),
      ],
      explanation: {
        lead: 'A água diz-se "jê"; o avião, à inglesa, "djét". A mesma escrita.',
        blocks: [
          block('Rascunho', 'O que sai de uma vez.', [
            ['le premier **jet** du texte', 'o primeiro rascunho do texto', 'lə pʁəmje ʒɛ dy tɛkst'],
          ]),
        ],
      },
    }),
    s('mondial', 'adjective', {
      definition: 'du monde entier',
      definitionPt: 'do mundo inteiro',
      translationPt: 'mundial', english: 'worldwide', topics: ['places', 'descriptions'],
      examples: [
        x('La paix ____, et un café, merci.', 'mondiale', 'A paz mundial e um café, obrigado.'),
        x("C'est un problème ____.", 'mondial', 'É um problema mundial.'),
        x('Les marchés ____ ouvrent bientôt.', 'mondiaux', 'Os mercados mundiais abrem em breve.'),
      ],
      explanation: {
        lead: 'Masculino plural **mondiaux**. A Copa é **la Coupe du monde**, ou **le Mondial**.',
        blocks: [
          block('-al, -aux', 'A regra de sempre.', [
            ['un journ**al**, des journ**aux**', 'um jornal, jornais'],
          ]),
        ],
      },
    }),
    s('international', 'adjective', {
      definition: 'entre plusieurs pays',
      definitionPt: 'entre vários países',
      translationPt: 'internacional', english: 'international', topics: ['places', 'descriptions'],
      examples: [
        x('Une réunion ____ sans interprète !', 'internationale', 'Uma reunião internacional sem intérprete!'),
        x('Le droit ____ est un métier.', 'international', 'O direito internacional é uma profissão.'),
        x('Des vols ____ partent toute la nuit.', 'internationaux', 'Voos internacionais partem a noite toda.'),
      ],
      explanation: {
        lead: 'Som: "ẽ-ter-na-ssio-nal", com "tion" soando "ssiõ".',
        blocks: [
          block('No aeroporto', 'Duas placas.', [
            ['national ou **international** ?', 'nacional ou internacional?'],
          ]),
        ],
      },
    }),
    s('en revanche', 'adverb', {
      definition: "mais, au contraire, d'un autre côté",
      definitionPt: 'mas, ao contrário, por outro lado',
      translationPt: 'em compensação, por outro lado', english: 'on the other hand', topics: ['communication'],
      examples: [
        x('Il est lent. ____, il est sûr.', 'En revanche', 'Ele é lento. Em compensação, é seguro.', 'p', { wrong: ['Par exemple', 'En général', 'Tout à coup'] }),
        x("J'aime le thé ; ____, je déteste le café froid.", 'en revanche', 'Gosto de chá; por outro lado, detesto café frio.', 'p', { wrong: ['par exemple', 'en général', 'tout à coup'] }),
        x('Le texte est long. ____, il est clair.', 'En revanche', 'O texto é longo. Em compensação, é claro.', 'p', { wrong: ['Par exemple', 'Tout à coup', 'En général'] }),
      ],
      explanation: {
        lead: 'Bom para argumentar: concede um ponto e apresenta outro.',
        blocks: [
          block('Ferramentas de debate', 'Vizinhos.', [
            ['**par contre**', 'já, por outro lado (falado)'],
          ]),
        ],
      },
    }),
    s('négociation', 'noun', {
      definition: 'discussion pour trouver un accord',
      definitionPt: 'discussão para chegar a um acordo',
      translationPt: 'negociação', english: 'negotiation', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x("La ____ avance d'un millimètre.", 'négociation', 'A negociação avança um milímetro.'),
        x('Les ____ reprennent après la sieste.', 'négociations', 'As negociações recomeçam depois da sesta.'),
        x('Chaque ____ commence par un sourire.', 'négociation', 'Toda negociação começa com um sorriso.'),
      ],
      explanation: {
        lead: 'De **négocier**, que você viu em Casablanca.',
        blocks: [
          block('No mercado', 'Você já faz isso.', [
            ['**négocier** le prix', 'negociar o preço'],
          ]),
        ],
      },
    }),
    s('conférence', 'noun', {
      definition: 'réunion ou exposé devant un public',
      definitionPt: 'reunião ou palestra diante de um público',
      translationPt: 'conferência, palestra', english: 'conference', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x('La ____ parle de la paix.', 'conférence', 'A conferência fala da paz.'),
        x("Il s'est endormi pendant sa propre ____.", 'conférence', 'Ele dormiu durante a própria palestra.', 'pc'),
        x('Des ____ à neuf heures, un dimanche !', 'conférences', 'Palestras às nove, num domingo!'),
      ],
      explanation: {
        lead: 'Uma palestra também é **une conférence**.',
        blocks: [
          block('De imprensa', 'Com microfones.', [
            ['une **conférence** de presse', 'uma entrevista coletiva'],
          ]),
        ],
      },
    }),
    s('intermédiaire', 'noun', {
      definition: 'personne qui aide deux autres à communiquer',
      definitionPt: 'pessoa que ajuda outras duas a se comunicar',
      translationPt: 'intermediário', english: 'go-between', gender: 'm', topics: ['people', 'communication'],
      examples: [
        x("Je sers d'____ entre mon père et mon frère.", 'intermédiaire', 'Sirvo de intermediário entre o meu pai e o meu irmão.'),
        x('Les ____ coûtent cher.', 'intermédiaires', 'Os intermediários custam caro.'),
        x('Achetez sans ____ !', 'intermédiaire', 'Compre sem intermediário!', 'i'),
      ],
      explanation: {
        lead: '**Par l\'intermédiaire de**: "por meio de".',
        blocks: [
          block('Por meio de', 'Bom em carta formal.', [
            ["par l'**intermédiaire** d'un ami", 'por meio de um amigo'],
          ]),
        ],
      },
    }),
    s('commission', 'noun', {
      definition: "groupe chargé d'étudier une question ; aussi, pourcentage gagné",
      definitionPt: 'grupo encarregado de estudar uma questão; também, porcentagem ganha',
      translationPt: 'comissão', english: 'commission', gender: 'f', topics: ['work', 'money'],
      examples: [
        x('La ____ a encore commandé des sandwichs.', 'commission', 'A comissão pediu sanduíches de novo.', 'pc'),
        x('Il touche une ____ de dix pour cent.', 'commission', 'Ele recebe uma comissão de dez por cento.'),
        x('Deux ____ étudient la même feuille.', 'commissions', 'Duas comissões estudam a mesma folha.'),
      ],
      explanation: {
        lead: 'No plural e com **faire**, é "fazer as comprinhas", sobretudo na Suíça.',
        blocks: [
          block('Na Suíça', 'Ir ao mercado.', [
            ['faire les **commissions**', 'fazer as compras'],
          ]),
        ],
      },
    }),
    s('lequel', 'pronoun', {
      definition: 'mot pour choisir entre plusieurs, ou pour reprendre un nom',
      definitionPt: 'palavra para escolher entre vários, ou retomar um nome',
      translationPt: 'qual, o qual', english: 'which one', topics: ['communication'],
      examples: [
        x('Deux stylos : ____ est à toi ?', 'lequel', 'Duas canetas: qual é a sua?', 'p', { wrong: ['quoi', 'quel', 'dont'] }),
        x('Le lac sur ____ on navigue est profond.', 'lequel', 'O lago no qual navegamos é profundo.', 'p', { wrong: ['quoi', 'que', 'dont'] }),
        x('Il y a trois trains, mais ____ prendre ?', 'lequel', 'Há três trens, mas qual pegar?', 'p', { wrong: ['quoi', 'quel', 'dont'] }),
      ],
      explanation: {
        lead: '**Quel** + nome: **quel stylo ?** Sem o nome: **lequel ?** Muda como artigo: **laquelle**, **lesquels**.',
        blocks: [
          block('Com ou sem o nome', 'Compare.', [
            ['**quel** stylo ?', 'que caneta?'],
            ['**lequel** ?', 'qual?'],
          ]),
        ],
      },
    }),
    s('cela', 'pronoun', {
      definition: 'cette chose, ce fait',
      definitionPt: 'essa coisa, esse fato',
      translationPt: 'isso, isto', english: 'that, this', topics: ['communication'],
      synonyms: { ça: 'isso' },
      examples: [
        x('____ ne vous regarde pas.', 'Cela', 'Isso não é da sua conta.', 'p', { wrong: ['Celui', 'Dont', 'Lequel'] }),
        x('Après ____, il a quitté la salle.', 'cela', 'Depois disso, ele deixou a sala.', 'pc', { wrong: ['celui', 'dont', 'lequel'] }),
        x('Je ne savais pas ____.', 'cela', 'Eu não sabia disso.', 'im', { wrong: ['celui', 'dont', 'lequel'] }),
      ],
      explanation: {
        lead: 'É o **ça** de gravata: o mesmo sentido, na escrita e nas falas formais.',
        blocks: [
          block('De gravata ou de chinelo', 'A mesma frase.', [
            ["**ça** m'est égal", 'tanto faz'],
            ["**cela** m'est égal", 'isso me é indiferente'],
          ]),
        ],
      },
    }),
    s('admettre', 'verb', {
      definition: 'accepter comme vrai',
      definitionPt: 'aceitar como verdade',
      translationPt: 'admitir', english: 'to admit', topics: ['actions', 'communication'],
      examples: [
        x("J'____ que tu as raison.", 'admets', 'Admito que você tem razão.'),
        x('Il a ____ son erreur, enfin.', 'admis', 'Ele admitiu o erro, finalmente.', 'pc'),
        x("Il faut ____ que c'est beau.", 'admettre', 'É preciso admitir que é bonito.', 'inf'),
      ],
      explanation: {
        lead: 'Como **mettre**. Ser aprovado num concurso: **être admis**.',
        blocks: [
          block('Na lista', 'O dia do resultado.', [
            ['**admis** !', 'aprovado!'],
          ]),
        ],
      },
    }),
    s('insister', 'verb', {
      definition: 'répéter une demande, ne pas lâcher',
      definitionPt: 'repetir um pedido, não largar',
      translationPt: 'insistir', english: 'to insist', topics: ['actions', 'communication'],
      examples: [
        x("N'____ pas, c'est non.", 'insiste', 'Não insista, a resposta é não.', 'i'),
        x("J'____ : c'est moi qui paie.", 'insiste', 'Faço questão: quem paga sou eu.'),
        x('Elle a ____, et ça a marché.', 'insisté', 'Ela insistiu, e deu certo.', 'pc'),
      ],
      explanation: {
        lead: 'Na hora de pagar a conta, **j\'insiste** é "faço questão".',
        blocks: [
          block('Sobre algo', 'Dar ênfase.', [
            ["j'**insiste** sur ce point", 'insisto neste ponto'],
          ]),
        ],
      },
    }),
    s('reformuler', 'verb', {
      definition: "dire la même chose avec d'autres mots",
      definitionPt: 'dizer a mesma coisa com outras palavras',
      translationPt: 'reformular', english: 'to rephrase', topics: ['communication'],
      examples: [
        x('Pouvez-vous ____ la question ?', 'reformuler', 'O senhor pode reformular a pergunta?', 'inf'),
        x('Je ____ : votre plan est nul.', 'reformule', 'Reformulo: o seu plano é uma porcaria.'),
        x("L'ambassadrice a tout ____.", 'reformulé', 'A embaixadora reformulou tudo.', 'pc'),
      ],
      explanation: {
        lead: 'Frase que salva quem estuda língua: peça sem vergonha.',
        blocks: [
          block('Pedir ajuda', 'Outra frase útil.', [
            ['vous pouvez **répéter** ?', 'pode repetir?'],
          ]),
        ],
      },
    }),
    s('unanime', 'adjective', {
      definition: "sur quoi tout le monde est d'accord",
      definitionPt: 'em que todo mundo concorda',
      translationPt: 'unânime', english: 'unanimous', topics: ['descriptions', 'communication'],
      examples: [
        x('Le vote est ____ : on fait une pause.', 'unanime', 'A votação é unânime: vamos fazer uma pausa.'),
        x('La critique est ____.', 'unanime', 'A crítica é unânime.'),
        x('Ils sont ____ sur le fromage.', 'unanimes', 'Eles são unânimes sobre o queijo.'),
      ],
      explanation: {
        lead: 'De "uma só alma" em latim. O advérbio: **à l\'unanimité**.',
        blocks: [
          block('No resultado', 'Todos os votos.', [
            ["élu à l'**unanimité**", 'eleito por unanimidade'],
          ]),
        ],
      },
    }),
    s('entente', 'noun', {
      definition: 'bonne relation entre personnes ou pays',
      definitionPt: 'boa relação entre pessoas ou países',
      translationPt: 'entendimento, harmonia', english: 'understanding', gender: 'f', topics: ['communication', 'people'],
      examples: [
        x("L'____ entre eux est parfaite.", 'entente', 'O entendimento entre eles é perfeito.'),
        x('Une ____ secrète, bien sûr.', 'entente', 'Um acordo secreto, claro.'),
        x('La bonne ____ règne à la cantine.', 'entente', 'A boa harmonia reina no refeitório.'),
      ],
      explanation: {
        lead: "De **s'entendre bien**, dar-se bem.",
        blocks: [
          block('Dar-se bem', 'O verbo da amizade.', [
            ["on **s'entend** bien", 'a gente se dá bem'],
          ]),
        ],
      },
    }),
    s('tension', 'noun', {
      definition: 'climat difficile entre des gens ; aussi, pression du sang',
      definitionPt: 'clima difícil entre pessoas; também, pressão do sangue',
      translationPt: 'tensão, pressão', english: 'tension', gender: 'f', topics: ['communication', 'health'],
      examples: [
        x('La ____ monte autour de la table.', 'tension', 'A tensão sobe em volta da mesa.'),
        x('Le médecin prend ma ____.', 'tension', 'O médico mede a minha pressão.'),
        x("Il y a des ____ dans l'équipe.", 'tensions', 'Há tensões na equipe.'),
      ],
      explanation: {
        lead: 'No médico, **la tension** é a pressão arterial.',
        blocks: [
          block('No consultório', 'Muito comum.', [
            ["j'ai de la **tension**", 'tenho pressão alta'],
          ]),
        ],
      },
    }),
    s('provisoire', 'adjective', {
      definition: "qui ne dure qu'un temps",
      definitionPt: 'que dura só um tempo',
      translationPt: 'provisório', english: 'temporary', topics: ['time', 'descriptions'],
      antonym: ['définitif', 'definitivo'],
      examples: [
        x('Une solution ____ depuis 1994.', 'provisoire', 'Uma solução provisória desde 1994.'),
        x("C'est un accord ____.", 'provisoire', 'É um acordo provisório.'),
        x('Des bureaux ____, disent-ils.', 'provisoires', 'Escritórios provisórios, dizem eles.'),
      ],
      explanation: {
        lead: '**-oire** = "-ório": provis**oire**, laborat**oire**, obligat**oire**.',
        blocks: [
          block('-oire', 'Troca pronta.', [
            ["c'est obligat**oire**", 'é obrigatório'],
          ]),
        ],
      },
    }),
    s('quelconque', 'adjective', {
      definition: "n'importe lequel ; aussi, sans intérêt",
      definitionPt: 'não importa qual; também, sem graça',
      translationPt: 'qualquer, sem graça', english: 'any, ordinary', topics: ['descriptions'],
      examples: [
        x('Donnez-moi une raison ____.', 'quelconque', 'Dê-me uma razão qualquer.', 'i'),
        x('Le repas était ____.', 'quelconque', 'A refeição era sem graça.', 'im'),
        x('Pour des motifs ____, il est parti.', 'quelconques', 'Por motivos quaisquer, ele foi embora.', 'pc'),
      ],
      explanation: {
        lead: 'Depois do nome. Sozinho, com **être**, é "comum, sem graça".',
        blocks: [
          block('Mais usado', 'Antes do nome.', [
            ["**n'importe quel** jour", 'qualquer dia'],
          ]),
        ],
      },
    }),
    s('reprendre', 'verb', {
      definition: 'recommencer ; aussi, prendre encore',
      definitionPt: 'recomeçar; também, pegar de novo',
      translationPt: 'retomar, pegar mais', english: 'to resume', topics: ['actions'],
      antonym: ['arrêter', 'parar'],
      examples: [
        x('La réunion ____ à quinze heures.', 'reprend', 'A reunião recomeça às quinze horas.'),
        x('Tu ____ du gâteau ?', 'reprends', 'Vai querer mais bolo?'),
        x('On a ____ la route après la pluie.', 'repris', 'Retomamos a estrada depois da chuva.', 'pc'),
      ],
      explanation: {
        lead: 'Como **prendre**. Este é o *to resume* do inglês!',
        blocks: [
          block('Fôlego', 'Depois da corrida.', [
            ['**reprendre** son souffle', 'recuperar o fôlego'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p("Mettre de l'huile sur le feu", {
      definition: 'rendre une dispute encore pire',
      definitionPt: 'Eles estavam quase calmos, e alguém falou do passado.',
      translationPt: 'jogar lenha na fogueira', english: 'To add fuel to the fire', topics: ['communication'],
      example: { text: "Tais-toi, tu mets de l'____ sur le feu !", answer: 'huile', wrong: ['huiles', 'eau', 'île'], pt: 'Cale-se, você está jogando lenha na fogueira!' },
      explanation: {
        lead: 'Nós pomos lenha; eles, óleo. O fogo é o mesmo.',
        blocks: [
          block('O contrário', 'Bombeiro da conversa.', [
            ['**calmer** le jeu', 'acalmar os ânimos'],
          ]),
        ],
      },
    }),
    p('Couper la poire en deux', {
      definition: 'choisir une solution au milieu',
      definitionPt: 'Um quer cem, o outro oferece sessenta.',
      translationPt: 'rachar a diferença, ceder dos dois lados', english: 'To meet halfway', topics: ['communication', 'money'],
      example: { text: 'Allez, on coupe la ____ en deux !', answer: 'poire', wrong: ['poires', 'boire', 'foire'], pt: 'Vamos, cada um cede um pouco!' },
      explanation: {
        lead: 'Uma pera, duas metades iguais, ninguém reclama.',
        blocks: [
          block('Fruta da discórdia', 'A outra expressão.', [
            ['la **pomme** de discorde', 'o pomo da discórdia'],
          ]),
        ],
      },
    }),
    p('Mettre cartes sur table', {
      definition: 'parler sans rien cacher',
      definitionPt: 'Depois de três horas de rodeios.',
      translationPt: 'pôr as cartas na mesa', english: "To lay one's cards on the table", topics: ['communication'],
      example: { text: 'Assez joué, mettons ____ sur table.', answer: 'cartes', wrong: ['carte', 'cadres', 'tartes'], pt: 'Chega de jogo, vamos pôr as cartas na mesa.' },
      explanation: {
        lead: 'Em francês, sem artigo: **cartes sur table**.',
        blocks: [
          block('Jogar às claras', 'A outra carta.', [
            ['jouer franc **jeu**', 'jogar limpo'],
          ]),
        ],
      },
    }),
    p('Tourner autour du pot', {
      definition: "ne pas dire tout de suite ce qu'on veut",
      definitionPt: 'Ele fala do tempo, da família, do trânsito...',
      translationPt: 'fazer rodeios', english: 'To beat around the bush', topics: ['communication'],
      example: { text: 'Arrête de tourner autour du ____ et dis-le !', answer: 'pot', wrong: ['pote', 'bout', 'port'], pt: 'Pare de fazer rodeios e diga logo!' },
      explanation: {
        lead: 'Quem ronda a panela quer comer, mas não pede.',
        blocks: [
          block('Sem rodeios', 'Direto.', [
            ['aller droit au **but**', 'ir direto ao ponto'],
          ]),
        ],
      },
    }),
    p('Donner sa parole', {
      definition: 'promettre de façon solennelle',
      definitionPt: 'Aperto de mão, olho no olho.',
      translationPt: 'dar a palavra', english: "To give one's word", topics: ['communication'],
      example: { text: "Je vous donne ma ____, rien ne sortira d'ici.", answer: 'parole', wrong: ['paroles', 'parler', 'parade'], pt: 'Dou-lhe a minha palavra, nada vai sair daqui.' },
      explanation: {
        lead: "Palavra de honra: **parole d'honneur**.",
        blocks: [
          block('Sem voz', 'Quem não cumpre.', [
            ['un homme de **parole**', 'um homem de palavra'],
          ]),
        ],
      },
    }),
    p("Trouver un terrain d'entente", {
      definition: "arriver à se mettre d'accord",
      definitionPt: 'Os dois vizinhos dividiram a sombra da árvore.',
      translationPt: 'chegar a um entendimento', english: 'To find common ground', topics: ['communication'],
      example: { text: "Avec du chocolat, on trouve toujours un ____ d'entente.", answer: 'terrain', wrong: ['terrains', 'terrasse', 'train'], pt: 'Com chocolate, sempre se chega a um entendimento.' },
      explanation: {
        lead: 'O terreno é o lugar onde os dois podem ficar em pé.',
        blocks: [
          block('Terreno', 'O de verdade.', [
            ['un **terrain** de foot', 'um campo de futebol'],
          ]),
        ],
      },
    }),
    p('Mettre les pieds dans le plat', {
      definition: "parler d'un sujet gênant sans tact",
      definitionPt: '"E a sua ex-mulher, como vai?"',
      translationPt: 'dar um fora, meter os pés pelas mãos', english: "To put one's foot in it", topics: ['communication'],
      example: { text: "J'ai encore mis les ____ dans le plat !", answer: 'pieds', wrong: ['pied', 'bras', 'nids'], pt: 'Dei outro fora!' },
      explanation: {
        lead: 'Imagine alguém pisando na travessa do jantar.',
        blocks: [
          block('Gafe', 'Em uma palavra.', [
            ['faire une **gaffe**', 'dar um fora'],
          ]),
        ],
      },
    }),
    p('Prendre des gants', {
      definition: 'parler avec précaution pour ne pas blesser',
      definitionPt: 'Você vai dizer ao chefe que o plano é ruim.',
      translationPt: 'ir com jeito, pisar em ovos', english: 'To handle with kid gloves', topics: ['communication'],
      example: { text: 'Avec lui, il faut prendre des ____.', answer: 'gants', wrong: ['gant', 'grands', 'dents'], pt: 'Com ele, é preciso ir com jeito.' },
      explanation: {
        lead: 'Luvas para tocar em assunto delicado.',
        blocks: [
          block('Sem luvas', 'O contrário.', [
            ['sans prendre de **gants**', 'sem dó nem piedade'],
          ]),
        ],
      },
    }),
    p('Jouer la montre', {
      definition: 'gagner du temps exprès',
      definitionPt: 'O time está ganhando e demora no lateral.',
      translationPt: 'ganhar tempo, enrolar', english: 'To run out the clock', topics: ['time'],
      example: { text: 'Il joue la ____ en attendant midi.', answer: 'montre', wrong: ['montres', 'monstre', 'montagne'], pt: 'Ele está ganhando tempo enquanto espera o meio-dia.' },
      explanation: {
        lead: 'Do futebol para a diplomacia, sem escala.',
        blocks: [
          block('Contra o relógio', 'Pressa de verdade.', [
            ['une course contre la **montre**', 'uma corrida contra o relógio'],
          ]),
        ],
      },
    }),
    p('Les murs ont des oreilles', {
      definition: "attention, quelqu'un peut nous entendre",
      definitionPt: 'O garçom limpa a mesma mesa há dez minutos.',
      translationPt: 'as paredes têm ouvidos', english: 'Walls have ears', topics: ['communication'],
      example: { text: 'Moins fort : les murs ont des ____ !', answer: 'oreilles', wrong: ['oreille', 'oreillers', 'abeilles'], pt: 'Mais baixo: as paredes têm ouvidos!' },
      explanation: {
        lead: '**Oreille** é a orelha e o ouvido: uma palavra só.',
        blocks: [
          block('Falar baixo', 'O que se faz então.', [
            ["parler à l'**oreille**", 'falar ao pé do ouvido'],
          ]),
        ],
      },
    }),
    p("Faire d'une mouche un éléphant", {
      definition: 'rendre énorme un petit problème',
      definitionPt: 'Uma vírgula fora do lugar, e já chamaram o ministro.',
      translationPt: "fazer tempestade em copo d'água", english: 'To make a mountain out of a molehill', topics: ['communication', 'animals'],
      example: { text: "Une virgule ! Tu fais d'une ____ un éléphant.", answer: 'mouche', wrong: ['bouche', 'mouches', 'moule'], pt: "Uma vírgula! Você faz tempestade em copo d'água." },
      explanation: {
        lead: "De mosca a elefante. Também existe **une tempête dans un verre d'eau**.",
        blocks: [
          block("O copo d'água", 'Quase igual ao nosso.', [
            ["une tempête dans un **verre** d'eau", "uma tempestade num copo d'água"],
          ]),
        ],
      },
    }),
    p("Il n'est pire sourd que celui qui ne veut pas entendre", {
      definition: "quand quelqu'un refuse d'écouter",
      definitionPt: 'Ele tapa os ouvidos e cantarola.',
      translationPt: 'o pior surdo é o que não quer ouvir', english: 'There are none so deaf as those who will not hear', topics: ['communication'],
      example: { text: "Laisse : il n'est pire ____ que celui qui ne veut pas entendre.", answer: 'sourd', wrong: ['sourds', 'souris', 'lourd'], pt: 'Deixe: o pior surdo é o que não quer ouvir.' },
      explanation: {
        lead: '**Il n\'est pire** é francês antigo para "não há pior".',
        blocks: [
          block('Hoje se diria', 'A versão simples.', [
            ["il n'y a pas **pire**", 'não há pior'],
          ]),
        ],
      },
    }),
    p('Qui ne dit mot consent', {
      definition: "se taire, c'est être d'accord",
      definitionPt: 'Ninguém respondeu, então ele pegou o último chocolate.',
      translationPt: 'quem cala consente', english: 'Silence is consent', topics: ['communication'],
      example: { text: 'Personne ne répond ? Qui ne dit ____ consent !', answer: 'mot', wrong: ['mots', 'moi', 'bot'], pt: 'Ninguém responde? Quem cala consente!' },
      explanation: {
        lead: '**Ne dire mot**: não dizer palavra. Só o **ne**, sem **pas**.',
        blocks: [
          block('Sem palavra', 'Outra parecida.', [
            ['sans dire un **mot**', 'sem dizer uma palavra'],
          ]),
        ],
      },
    }),
    p('Faire table rase', {
      definition: 'tout oublier et repartir de zéro',
      definitionPt: 'Rasgaram as dez versões e pegaram uma folha branca.',
      translationPt: 'começar do zero', english: 'To make a clean sweep', topics: ['actions'],
      example: { text: 'Faisons ____ rase du passé et parlons du dessert.', answer: 'table', wrong: ['tables', 'sable', 'câble'], pt: 'Vamos esquecer o passado e falar da sobremesa.' },
      explanation: {
        lead: 'A mesa raspada, limpa. **Ras** é "rente".',
        blocks: [
          block('Rente', 'Lembra do rio?', [
            ["au **ras** de l'eau", 'rente à água'],
          ]),
        ],
      },
    }),
    p('Serrer la main', {
      definition: "se dire bonjour ou conclure un accord d'un geste",
      definitionPt: 'As câmeras esperam. Os dois dão um passo.',
      translationPt: 'apertar a mão', english: 'To shake hands', topics: ['greetings'],
      example: { text: 'Après dix ans, ils veulent enfin se ____ la main !', answer: 'serrer', wrong: ['serrent', 'serré', 'servir'], pt: 'Depois de dez anos, finalmente querem apertar as mãos!' },
      explanation: {
        lead: 'Entre amigos, **la bise**; em negócios, **serrer la main**.',
        blocks: [
          block('Apertado', 'O adjetivo.', [
            ['un café **serré**', 'um café forte e curto'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('geneve-badge', 'Le mauvais badge', {
      cefr: 'B2',
      summaryPt: 'Na entrada da ONU: o crachá trocado e um discurso inesperado',
      topics: ['communication', 'work'],
      dialogue: {
        scene: "À l'entrée, on te donne par erreur le badge d'un ambassadeur.",
        scenePt: 'Na entrada, dão a você por engano o crachá de um embaixador.',
        partner: { name: 'Léa, interprète', icon: '🎧' },
        turns: [
          { speaker: 'them', text: "Monsieur l'ambassadeur ! Vite, on n'attend que vous.", pt: 'Senhor embaixador! Rápido, só falta o senhor.' },
          { speaker: 'you', text: "C'est un ____, monsieur le juge ! Enfin, madame !", answer: 'malentendu', wrong: ['malentendus', 'manteau', 'marteau'], pt: 'É um mal-entendido, senhor juiz! Quer dizer, senhora!' },
          { speaker: 'them', text: 'Pas le temps. Vous parlez dans cinq minutes.', pt: 'Não há tempo. O senhor fala em cinco minutos.' },
          { speaker: 'you', text: 'Moi ? Je cherchais les toilettes !', pt: 'Eu? Eu estava procurando o banheiro!', wrong: ['Moi ? Je cherchait les toilettes !', 'Me ? Je cherchais les toilettes !', 'Moi ? Je cherchais la toilette publiques !'] },
          { speaker: 'them', text: 'Quel humour ! Voici votre place. Et votre discours ?', pt: 'Que humor! Aqui está o seu lugar. E o seu discurso?' },
          { speaker: 'you', text: "Pas de grands ____, s'il te plaît. Trois phrases, c'est bien ?", answer: 'discours', wrong: ['disque', 'directeur', 'discipline'], pt: 'Nada de grandes discursos, por favor. Três frases está bom?' },
          { speaker: 'them', text: "Trois ? Personne n'a jamais fait ça. Ils vont vous adorer.", pt: 'Três? Ninguém nunca fez isso. Eles vão adorar o senhor.' },
          { speaker: 'you', text: 'De quoi parle-t-on, exactement ?', pt: 'Do que estamos falando, exatamente?', wrong: ['De quoi parle-t-on, exacte ?', 'De que parle-t-on, exactement ?', 'Quoi parle-t-on de, exactement ?'] },
          { speaker: 'them', text: "D'une virgule. Depuis onze ans.", pt: 'De uma vírgula. Há onze anos.' },
          { speaker: 'you', text: "Une virgule ! Tu fais d'une ____ un éléphant.", answer: 'mouche', wrong: ['bouche', 'mouches', 'moule'], pt: "Uma vírgula! Você faz tempestade em copo d'água." },
          { speaker: 'them', text: 'Dites-le comme ça ! Deux ministres ne se parlent plus.', pt: 'Diga assim mesmo! Dois ministros não se falam mais.' },
          { speaker: 'you', text: 'Et si on enlève toute la phrase ?', pt: 'E se a gente tirar a frase inteira?', wrong: ['Et si on enlève tout la phrase ?', 'Et si on enlever toute la phrase ?', 'Et si on enlèves toute le phrase ?'] },
          { speaker: 'them', text: "Oh... Personne n'y a pensé en onze ans.", pt: 'Oh... Ninguém pensou nisso em onze anos.' },
          { speaker: 'you', text: 'Sans la phrase, plus de virgule. Je suis ____, je mange chez les deux.', answer: 'neutre', wrong: ['neutres', 'neutralité', 'nerf'], pt: 'Sem a frase, acabou a vírgula. Sou neutro, como na casa dos dois.' },
          { speaker: 'them', text: 'Ils se lèvent ! Ils applaudissent !', pt: 'Estão se levantando! Estão aplaudindo!' },
          { speaker: 'you', text: 'Enfin un ____, à quatre heures du matin ! Euh, il est quelle heure ?', answer: 'accord', wrong: ['accords', 'accordéon', 'acier'], pt: 'Até que enfim um acordo, às quatro da manhã! É... que horas são?' },
          { speaker: 'them', text: "Midi ! Mais qui est l'homme qui court là-bas ?", pt: 'Meio-dia! Mas quem é aquele homem correndo?' },
          { speaker: 'you', text: "Je crois que c'est le vrai ambassadeur. Sois ____, pour une fois.", answer: 'ponctuel', wrong: ['ponctuelle', 'ponctuels', 'porte'], pt: 'Acho que é o embaixador de verdade. Seja pontual, pelo menos uma vez.' },
          { speaker: 'them', text: 'Il vous serre la main ! Il dit merci.', pt: 'Ele está apertando a sua mão! Está agradecendo.' },
          { speaker: 'you', text: 'De rien ! Et maintenant, où sont les toilettes ?', pt: 'De nada! E agora, onde é o banheiro?', wrong: ['De rien ! Et maintenant, où est les toilettes ?', 'De rien ! Et maintenant, ou sont les toilettes ?', 'Pour rien ! Et maintenant, où sont le toilettes ?'] },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "L'ambassadrice Keller te demande ton avis : faut-il toujours chercher un compromis ? Tu n'en es pas sûr.",
      scenePt: 'A embaixadora Keller pede a sua opinião: é preciso sempre buscar um meio-termo? Você não tem certeza.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Asseyez-vous. Thé ou café ? Moi, je sers toujours les deux.', pt: 'Sente-se. Chá ou café? Eu sempre sirvo os dois.' },
        { speaker: 'you', text: "Le ____ : fondue le lundi, pizza le mardi. C'est votre style !", answer: 'compromis', wrong: ['compagnie', 'complot', 'comportement'], pt: 'O meio-termo: fondue na segunda, pizza na terça. É o seu estilo!' },
        { speaker: 'them', text: 'Exactement. Chacun perd un peu, tout le monde rentre chez soi.', pt: 'Exatamente. Cada um perde um pouco, todo mundo volta para casa.' },
        { speaker: 'you', text: "D'accord, mais si une personne a tort et l'autre raison ?", pt: 'Certo, mas e se uma pessoa estiver errada e a outra certa?', wrong: ["D'accord, mais si une personne est tort et l'autre raison ?", "D'accord, mais si une personne a tort et l'autre a raisonné ?", "D'accord, mais si une personne a tort et l'autre est raison ?"] },
        { speaker: 'them', text: "Chacun pense avoir raison. C'est là que je travaille.", pt: 'Cada um acha que tem razão. É aí que eu trabalho.' },
        { speaker: 'you', text: 'Parfois, il faut choisir. Assez joué, mettons ____ sur table.', answer: 'cartes', wrong: ['carte', 'cadres', 'tartes'], pt: 'Às vezes, é preciso escolher. Chega de jogo, vamos pôr as cartas na mesa.' },
        { speaker: 'them', text: "Vous êtes direct ! Un diplomate dirait : « C'est une idée intéressante. »", pt: 'Você é direto! Um diplomata diria: "É uma ideia interessante."' },
        { speaker: 'you', text: 'Je ____ : votre plan est nul.', answer: 'reformule', wrong: ['reformuler', 'reformulons', 'reformulez'], pt: 'Reformulo: o seu plano é uma porcaria.' },
        { speaker: 'them', text: 'Ha ha ! Voilà la version sans gants.', pt: 'Ha, ha! Essa é a versão sem luvas.' },
        { speaker: 'you', text: "La politesse, c'est bien. Le texte est long. ____, il est clair.", answer: 'En revanche', wrong: ['Par exemple', 'Tout à coup', 'En général'], pt: 'A educação é boa. O texto é longo. Em compensação, é claro.' },
        { speaker: 'them', text: 'Un texte clair fâche. Un texte flou se signe.', pt: 'Um texto claro irrita. Um texto vago se assina.' },
        { speaker: 'you', text: 'Et après, personne ne le respecte !', pt: 'E depois, ninguém o respeita!', wrong: ['Et après, personne ne le respectent !', 'Et après, personne le ne respecte !', 'Et puis, personne ne lui respecte !'] },
        { speaker: 'them', text: "Touché. J'ai signé un texte flou en 1994.", pt: 'Touché. Assinei um texto vago em 1994.' },
        { speaker: 'you', text: "Une solution ____ depuis 1994. C'était vous ?", answer: 'provisoire', wrong: ['provisoires', 'prospère', 'propriétaire'], pt: 'Uma solução provisória desde 1994. Foi a senhora?' },
        { speaker: 'them', text: "C'était moi. J'en rougis encore.", pt: 'Fui eu. Ainda fico vermelha.' },
        { speaker: 'you', text: "Il a ____ son erreur, enfin. C'est déjà beaucoup !", answer: 'admis', wrong: ['admettez', 'admettions', 'admettent'], pt: 'Ele admitiu o erro, finalmente. Já é muito!' },
        { speaker: 'them', text: "Je n'ai jamais dit cela en public.", pt: 'Eu nunca disse isso em público.' },
        { speaker: 'you', text: "Je vous donne ma ____, rien ne sortira d'ici.", answer: 'parole', wrong: ['paroles', 'parler', 'parade'], pt: 'Dou-lhe a minha palavra, nada vai sair daqui.' },
        { speaker: 'them', text: 'Merci. Et vous, vous cédez parfois ?', pt: 'Obrigada. E você, às vezes cede?' },
        { speaker: 'you', text: "Sur le menu, oui. Sur l'essentiel, non.", pt: 'No cardápio, sim. No essencial, não.', wrong: ["Sur le menu, oui. Sur l'essentielle, non.", "Sous le menu, oui. Sous l'essentiel, non.", "Sur la menu, oui. Sur l'essentiel, no."] },
        { speaker: 'them', text: 'Voilà une phrase que je vais voler pour mon prochain discours.', pt: 'Essa é uma frase que vou roubar para o meu próximo discurso.' },
      ],
    },
    {
      scene: "Deux voisins se disputent un arbre planté entre leurs jardins, et l'ambassadrice te laisse mener la négociation.",
      scenePt: 'Dois vizinhos disputam uma árvore plantada entre os jardins deles, e a embaixadora deixa você conduzir a negociação.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Aujourd'hui, c'est vous le médiateur. Je prends des notes.", pt: 'Hoje, o mediador é você. Eu tomo notas.' },
        { speaker: 'you', text: 'La ____ est ouverte ! Qui commence ?', answer: 'séance', wrong: ['séances', 'semaine', 'service'], pt: 'Está aberta a sessão! Quem começa?' },
        { speaker: 'them', text: "Monsieur Roux dit que l'arbre lui vole le soleil.", pt: 'O senhor Roux diz que a árvore rouba o sol dele.' },
        { speaker: 'you', text: 'Et la voisine, elle répond quoi ?', pt: 'E a vizinha, o que responde?', wrong: ['Et la voisine, elle répondre quoi ?', 'Et la voisine, elle réponds quoi ?', 'Et le voisine, elle répond quoi ?'] },
        { speaker: 'them', text: "Que son grand-père l'a planté, et qu'elle y a une cabane.", pt: 'Que o avô dela a plantou, e que ela tem uma cabana lá.' },
        { speaker: 'you', text: 'Un ____ entre voisins, pour un arbre. Il a quel âge, cet arbre ?', answer: 'conflit', wrong: ['conflits', 'confort', 'confetti'], pt: 'Um conflito entre vizinhos, por causa de uma árvore. Que idade tem essa árvore?' },
        { speaker: 'them', text: "Cent ans. Monsieur Roux crie qu'il va le couper !", pt: 'Cem anos. O senhor Roux está gritando que vai cortá-la!' },
        { speaker: 'you', text: "Tais-toi, tu mets de l'____ sur le feu !", answer: 'huile', wrong: ['huiles', 'eau', 'île'], pt: 'Cale-se, você está jogando lenha na fogueira!' },
        { speaker: 'them', text: 'Bien. Il se tait. Il mange un chocolat.', pt: 'Muito bem. Ele se calou. Está comendo um chocolate.' },
        { speaker: 'you', text: 'Un chocolat a ____ les ministres.', answer: 'apaisé', wrong: ['apaisent', 'apaiser', 'apaisons'], pt: 'Um chocolate acalmou os ministros.' },
        { speaker: 'them', text: "C'est ma technique. Et maintenant ?", pt: 'É a minha técnica. E agora?' },
        { speaker: 'you', text: 'Monsieur, à quelle heure voulez-vous du soleil ?', pt: 'Senhor, a que horas quer sol?', wrong: ['Monsieur, à quel heure voulez-vous du soleil ?', 'Monsieur, à quelle heure veut-vous du soleil ?', 'Monsieur, quelle heure voulez-vous de soleil ?'] },
        { speaker: 'them', text: 'Il dit : le matin, pour ses tomates.', pt: 'Ele diz: de manhã, por causa dos tomates.' },
        { speaker: 'you', text: "On coupe deux branches, pas l'arbre. Ta ____ me surprend.", answer: 'décision', wrong: ['décisions', 'dessin', 'dévotion'], pt: 'Cortamos dois galhos, não a árvore. A sua decisão me surpreende.' },
        { speaker: 'them', text: "La voisine hésite. C'est la branche de sa cabane...", pt: 'A vizinha hesita. É o galho da cabana...' },
        { speaker: 'you', text: 'Allez, on coupe la ____ en deux !', answer: 'poire', wrong: ['poires', 'boire', 'foire'], pt: 'Vamos, cada um cede um pouco!' },
        { speaker: 'them', text: "Quelle poire ? C'est un cerisier.", pt: 'Que pera? É uma cerejeira.' },
        { speaker: 'you', text: "C'est une expression ! Une branche, et des tomates pour elle !", pt: 'É uma expressão! Um galho, e tomates para ela!', wrong: ["C'est un expression ! Une branche, et des tomates pour elle !", "C'est une expression ! Une branche, et des tomates pour il !", "C'est une expression ! Un branche, et de tomates pour elle !"] },
        { speaker: 'them', text: 'Ils se regardent. Elle sourit. Lui aussi, presque.', pt: 'Eles se olham. Ela sorri. Ele também, quase.' },
        { speaker: 'you', text: "Ils sont ____ sur le fromage. C'est bon signe !", answer: 'unanimes', wrong: ['unanime', 'univers', 'unité'], pt: 'Eles são unânimes sobre o queijo. É um bom sinal!' },
        { speaker: 'them', text: 'Ils se serrent la main ! Onze ans de dispute, fini.', pt: 'Estão apertando as mãos! Onze anos de briga, acabou.' },
        { speaker: 'you', text: "Avec du chocolat, on trouve toujours un ____ d'entente.", answer: 'terrain', wrong: ['terrains', 'terrasse', 'train'], pt: 'Com chocolate, sempre se chega a um entendimento.' },
        { speaker: 'them', text: 'Vous pouvez garder mon bureau. Moi, je vais au soleil.', pt: 'Pode ficar com a minha sala. Eu vou tomar sol.' },
      ],
    },
  ],
}
