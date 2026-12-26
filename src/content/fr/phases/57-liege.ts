import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 57: Liège. The Maigret trail: a detective story with waffles.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:07'].boss

export const phase57: Phase = {
  id: 'fr:b2:07',
  number: 57,
  cefr: 'B2',
  city: 'Liège',
  region: 'Bélgica',
  arrival: 'Chove fino, e todo mundo parece suspeito debaixo do guarda-chuva. O cheiro de waffle sobe a escadaria mais rápido que os turistas. Um homem de cachimbo anota a placa do micro-ônibus e não explica por quê.',
  senses: [
    s('enquêter', 'verb', {
      definition: 'chercher la vérité sur une affaire',
      definitionPt: 'procurar a verdade sobre um caso',
      translationPt: 'investigar', english: 'to investigate', topics: ['actions', 'work'],
      examples: [
        x('Il ____ sur un vol de gaufres.', 'enquête', 'Ele investiga um roubo de waffles.'),
        x("La police a ____ tout l'hiver.", 'enquêté', 'A polícia investigou o inverno todo.', 'pc'),
        x('Laissez-moi ____ en paix.', 'enquêter', 'Deixe-me investigar em paz.', 'inf'),
      ],
      explanation: {
        lead: "Pede **sur**: **enquêter sur quelqu'un**.",
        blocks: [
          block('Quem faz', 'Seu ofício.', [
            ['un **enquêteur**', 'um investigador'],
          ]),
        ],
      },
    }),
    s('interroger', 'verb', {
      definition: 'poser des questions à un suspect ou à un élève',
      definitionPt: 'fazer perguntas a um suspeito ou a um aluno',
      translationPt: 'interrogar', english: 'to question', topics: ['actions', 'communication'],
      examples: [
        x('On ____ le voisin du dessous.', 'interroge', 'Interrogam o vizinho de baixo.'),
        x("Le prof m'a ____ le jour de mon anniversaire !", 'interrogé', 'O professor me arguiu no dia do meu aniversário!', 'pc'),
        x("Nous allons ____ tout l'immeuble.", 'interroger', 'Vamos interrogar o prédio inteiro.', 'inf'),
      ],
      explanation: {
        lead: 'Na escola, **une interro** é uma prova-surpresa.',
        blocks: [
          block('Na escola', 'O pesadelo.', [
            ['une **interro** surprise', 'uma prova-surpresa'],
          ]),
        ],
      },
    }),
    s('nier', 'verb', {
      definition: "dire que ce n'est pas vrai",
      definitionPt: 'dizer que não é verdade',
      translationPt: 'negar', english: 'to deny', topics: ['communication'],
      antonym: ['avouer', 'confessar'],
      examples: [
        x('Il ____ tout, la bouche pleine de sucre.', 'nie', 'Ele nega tudo, com a boca cheia de açúcar.'),
        x('Elle a ____ pendant trois heures.', 'nié', 'Ela negou durante três horas.', 'pc'),
        x('Inutile de ____, on a une photo.', 'nier', 'Inútil negar, temos uma foto.', 'inf'),
      ],
      explanation: {
        lead: 'Curto e perigoso. Negar um pedido é outro verbo: **refuser**.',
        blocks: [
          block('Negar um pedido', 'Não é mentira.', [
            ['il **refuse** de payer', 'ele se nega a pagar'],
          ]),
        ],
      },
    }),
    s('résoudre', 'verb', {
      definition: 'trouver la solution',
      definitionPt: 'achar a solução',
      translationPt: 'resolver', english: 'to solve', topics: ['actions'],
      examples: [
        x("Il ____ l'affaire en mâchant.", 'résout', 'Ele resolve o caso mastigando.'),
        x('Le mystère est ____ !', 'résolu', 'O mistério está resolvido!', 'pc'),
        x('Comment ____ cette énigme ?', 'résoudre', 'Como resolver este enigma?', 'inf'),
      ],
      explanation: {
        lead: '**Je résous**, **il résout**, **nous résolvons**, **résolu**.',
        blocks: [
          block('De Ano-Novo', 'O nome.', [
            ['une bonne **résolution**', 'uma boa resolução'],
          ]),
        ],
      },
    }),
    s('détective', 'noun', {
      definition: 'personne privée payée pour chercher la vérité',
      definitionPt: 'pessoa particular paga para procurar a verdade',
      translationPt: 'detetive', english: 'detective', gender: 'm', topics: ['work'],
      examples: [
        x('La ____ suit le mari en trottinette.', 'détective', 'A detetive segue o marido de patinete.'),
        x("Un ____ privé coûte cent euros l'heure.", 'détective', 'Um detetive particular custa cem euros por hora.'),
        x("Deux ____ se suivent l'un l'autre.", 'détectives', 'Dois detetives se seguem um ao outro.'),
      ],
      explanation: {
        lead: '**Un détective privé**: particular. O da polícia é **un inspecteur**.',
        blocks: [
          block('Particular', 'O adjetivo vem depois.', [
            ['une affaire **privée**', 'um assunto particular'],
          ]),
        ],
      },
    }),
    s('commissaire', 'noun', {
      definition: 'chef dans la police',
      definitionPt: 'chefe na polícia',
      translationPt: 'delegado, comissário', english: 'police superintendent', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ réfléchit en fumant.', 'commissaire', 'O comissário pensa fumando.'),
        x('La ____ déteste les lundis.', 'commissaire', 'A delegada detesta segundas-feiras.'),
        x('Trois ____ pour une bicyclette volée !', 'commissaires', 'Três delegados para uma bicicleta roubada!'),
      ],
      explanation: {
        lead: 'O mais famoso é **le commissaire Maigret**, com cachimbo e cerveja.',
        blocks: [
          block('Em 75 romances', 'O filho da cidade.', [
            ['le **commissaire** Maigret', 'o comissário Maigret'],
          ]),
        ],
      },
    }),
    s('inspecteur', 'noun', {
      definition: 'personne qui contrôle ou qui enquête',
      definitionPt: 'pessoa que controla ou investiga',
      translationPt: 'inspetor', english: 'inspector', gender: 'm', topics: ['work'],
      examples: [
        x("L'____ mange une gaufre par indice.", 'inspecteur', 'O inspetor come um waffle por pista.'),
        x('Une ____ visite les cuisines.', 'inspectrice', 'Uma inspetora visita as cozinhas.'),
        x('Des ____ fouillent le jardin.', 'inspecteurs', 'Inspetores reviram o jardim.'),
      ],
      explanation: {
        lead: 'Feminino **inspectrice**. Também existe o dos impostos.',
        blocks: [
          block('Outro temido', 'Sem cachimbo.', [
            ["l'**inspecteur** des impôts", 'o fiscal da Receita'],
          ]),
        ],
      },
    }),
    s('suspect', 'noun', {
      definition: "personne qu'on croit coupable",
      definitionPt: 'pessoa que se acredita ser culpada',
      translationPt: 'suspeito', english: 'suspect', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ a les mains collantes.', 'suspect', 'O suspeito está com as mãos grudentas.'),
        x('Tous les ____ sont dans le salon.', 'suspects', 'Todos os suspeitos estão na sala.'),
        x('La ____ demande un avocat et un thé.', 'suspecte', 'A suspeita pede um advogado e um chá.'),
      ],
      explanation: {
        lead: 'No masculino, "c" e "t" costumam ser mudos: "süs-pé". No feminino, ouvem-se.',
        blocks: [
          block('Como adjetivo', 'Pacote na estação.', [
            ['un colis **suspect**', 'um pacote suspeito'],
          ]),
        ],
      },
    }),
    s('meurtre', 'noun', {
      definition: "fait de tuer quelqu'un",
      definitionPt: 'ato de matar alguém',
      translationPt: 'assassinato', english: 'murder', gender: 'm', topics: ['actions'],
      examples: [
        x("Un ____ à l'heure du thé, quel manque de goût !", 'meurtre', 'Um assassinato na hora do chá, que falta de gosto!'),
        x('Le ____ a eu lieu dans la bibliothèque.', 'meurtre', 'O assassinato aconteceu na biblioteca.', 'pc'),
        x('Trois ____, un seul chapeau.', 'meurtres', 'Três assassinatos, um só chapéu.'),
      ],
      explanation: {
        lead: 'Quem comete é **un meurtrier**, **une meurtrière**.',
        blocks: [
          block('A janelinha', 'No castelo, para atirar.', [
            ['une **meurtrière**', 'uma seteira'],
          ]),
        ],
      },
    }),
    s('témoignage', 'noun', {
      definition: 'ce que raconte une personne qui a vu ou entendu',
      definitionPt: 'o que conta uma pessoa que viu ou ouviu',
      translationPt: 'depoimento, testemunho', english: 'testimony', gender: 'm', topics: ['communication'],
      examples: [
        x('Son ____ change toutes les heures.', 'témoignage', 'O depoimento dele muda de hora em hora.'),
        x('Merci pour votre ____, madame.', 'témoignage', 'Obrigado pelo seu depoimento, senhora.'),
        x('Deux ____, deux couleurs de voiture.', 'témoignages', 'Dois depoimentos, duas cores de carro.'),
      ],
      explanation: {
        lead: 'De **témoin**, a testemunha: masculino, até para mulher.',
        blocks: [
          block('Quem viu', 'Também no casamento!', [
            ['elle est **témoin** du mariage', 'ela é madrinha (testemunha) do casamento'],
          ]),
        ],
      },
    }),
    s('alibi', 'noun', {
      definition: "preuve qu'on était ailleurs",
      definitionPt: 'prova de que se estava em outro lugar',
      translationPt: 'álibi', english: 'alibi', gender: 'm', topics: ['communication'],
      examples: [
        x("J'ai un ____ : je dormais.", 'alibi', 'Eu tenho um álibi: estava dormindo.'),
        x('Son ____ ne tient pas debout.', 'alibi', 'O álibi dele não para em pé.'),
        x('Leurs ____ sont trop parfaits.', 'alibis', 'Os álibis deles são perfeitos demais.'),
      ],
      explanation: {
        lead: 'Do latim "em outro lugar". Gato como álibi não vale.',
        blocks: [
          block('Outro lugar', 'A palavra francesa.', [
            ["j'étais **ailleurs**", 'eu estava em outro lugar'],
          ]),
        ],
      },
    }),
    s('mobile', 'noun', {
      definition: "raison d'un crime ; aussi, téléphone portable",
      definitionPt: 'razão de um crime; também, telefone celular',
      translationPt: 'motivo, celular', english: 'motive', gender: 'm', topics: ['communication'],
      examples: [
        x('Quel est le ____ ? La faim.', 'mobile', 'Qual é o motivo? A fome.'),
        x('On cherche le ____ du voleur.', 'mobile', 'Procuramos o motivo do ladrão.'),
        x("Deux ____ possibles : l'argent ou l'amour.", 'mobiles', 'Dois motivos possíveis: o dinheiro ou o amor.'),
      ],
      explanation: {
        lead: "Romance policial tem três: **le mobile**, **l'arme**, **l'occasion**.",
        blocks: [
          block('No berço', 'Outro mobile.', [
            ['un **mobile** au-dessus du lit', 'um móbile em cima do berço'],
          ]),
        ],
      },
    }),
    s('complice', 'noun', {
      definition: 'personne qui aide à faire quelque chose de mal',
      definitionPt: 'pessoa que ajuda a fazer algo de errado',
      translationPt: 'cúmplice', english: 'accomplice', gender: 'm', topics: ['people'],
      examples: [
        x('Son ____ conduisait la voiture.', 'complice', 'O cúmplice dele dirigia o carro.', 'im'),
        x('Elle a dénoncé ses ____.', 'complices', 'Ela denunciou os cúmplices.', 'pc'),
        x('Tu seras mon ____ pour la surprise.', 'complice', 'Você vai ser meu cúmplice na surpresa.', 'f'),
      ],
      explanation: {
        lead: 'Entre amigos é elogio: **un sourire complice**.',
        blocks: [
          block('Sem crime', 'O adjetivo carinhoso.', [
            ['un regard **complice**', 'um olhar cúmplice'],
          ]),
        ],
      },
    }),
    s('interrogatoire', 'noun', {
      definition: 'longue série de questions de la police',
      definitionPt: 'longa série de perguntas da polícia',
      translationPt: 'interrogatório', english: 'interrogation', gender: 'm', topics: ['communication', 'work'],
      examples: [
        x("L'____ dure depuis midi.", 'interrogatoire', 'O interrogatório dura desde o meio-dia.'),
        x('Mon premier dîner chez elle : un ____ !', 'interrogatoire', 'O meu primeiro jantar na casa dela: um interrogatório!'),
        x('Les ____ donnent soif.', 'interrogatoires', 'Interrogatórios dão sede.'),
      ],
      explanation: {
        lead: '**-oire** = "-ório", e aqui é masculino.',
        blocks: [
          block('-oire', 'A lista cresce.', [
            ['un territ**oire**, un laborat**oire**', 'um território, um laboratório'],
          ]),
        ],
      },
    }),
    s('commissariat', 'noun', {
      definition: 'bureau de la police en ville',
      definitionPt: 'escritório da polícia na cidade',
      translationPt: 'delegacia', english: 'police station', gender: 'm', topics: ['places'],
      examples: [
        x('Le ____ sent le café froid.', 'commissariat', 'A delegacia cheira a café frio.'),
        x("On m'a volé mon vélo devant le ____.", 'commissariat', 'Roubaram a minha bicicleta na frente da delegacia.', 'pc'),
        x('Deux ____ ferment la nuit.', 'commissariats', 'Duas delegacias fecham à noite.'),
      ],
      explanation: {
        lead: 'No campo não há **commissariat**, e sim **la gendarmerie**.',
        blocks: [
          block('Fora da cidade', 'Outros uniformes.', [
            ['la **gendarmerie**', 'a polícia do interior'],
          ]),
        ],
      },
    }),
    s('menotte', 'noun', {
      definition: "bracelet de métal pour les mains d'un prisonnier",
      definitionPt: 'pulseira de metal para as mãos de um preso',
      translationPt: 'algema', english: 'handcuff', gender: 'f', topics: ['work'],
      examples: [
        x('Les ____ sont trop grandes pour lui.', 'menottes', 'As algemas são grandes demais para ele.'),
        x('Il a perdu la clé des ____.', 'menottes', 'Ele perdeu a chave das algemas.', 'pc'),
        x('Une ____ pend au radiateur.', 'menotte', 'Uma algema está pendurada no aquecedor.'),
      ],
      explanation: {
        lead: '**Menotte** é também a mãozinha de um bebê: a mãozinha virou algema.',
        blocks: [
          block('De bebê', 'A outra, fofa.', [
            ['une petite **menotte**', 'uma mãozinha de bebê'],
          ]),
        ],
      },
    }),
    s('pipe', 'noun', {
      definition: 'objet pour fumer du tabac',
      definitionPt: 'objeto para fumar tabaco',
      translationPt: 'cachimbo', english: 'pipe', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Sa ____ est éteinte depuis 1998.', 'pipe', 'O cachimbo dele está apagado desde 1998.'),
        x('Une ____ oubliée, voilà notre indice.', 'pipe', 'Um cachimbo esquecido, eis a nossa pista.'),
        x('Il collectionne les ____ en bois.', 'pipes', 'Ele coleciona cachimbos de madeira.'),
      ],
      explanation: {
        lead: "O quadro de Magritte, belga, diz: **Ceci n'est pas une pipe**.",
        blocks: [
          block('O quadro', '"Isto não é um cachimbo."', [
            ["ceci n'est pas une **pipe**", 'isto não é um cachimbo'],
          ]),
        ],
      },
    }),
    s('imperméable', 'noun', {
      definition: 'manteau contre la pluie',
      definitionPt: 'casaco contra a chuva',
      translationPt: 'capa de chuva', english: 'raincoat', gender: 'm', topics: ['clothes'],
      examples: [
        x('Un homme en ____ vous observe.', 'imperméable', 'Um homem de capa de chuva observa você.'),
        x('Son ____ est plein de taches de sucre.', 'imperméable', 'A capa de chuva dele está cheia de manchas de açúcar.'),
        x('Les ____ beiges se ressemblent tous.', 'imperméables', 'As capas de chuva bege são todas parecidas.'),
      ],
      explanation: {
        lead: 'Também é adjetivo: que não deixa passar água.',
        blocks: [
          block('Curto', 'Como se diz de verdade.', [
            ['prends ton **imper** !', 'pegue a sua capa!'],
          ]),
        ],
      },
    }),
    s('gaufre', 'noun', {
      definition: 'gâteau à petits carrés, mangé chaud',
      definitionPt: 'bolo de quadradinhos, comido quente',
      translationPt: 'waffle', english: 'waffle', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ de Liège a des morceaux de sucre.', 'gaufre', 'O waffle de Liège tem pedaços de açúcar.'),
        x("Un indice, une ____ : c'est la règle.", 'gaufre', 'Uma pista, um waffle: é a regra.'),
        x('Deux ____ nature, sans crème.', 'gaufres', 'Dois waffles simples, sem creme.'),
      ],
      explanation: {
        lead: 'A de Liège é redonda e densa; a de Bruxelas, retangular e leve. Não confunda na frente deles!',
        blocks: [
          block('A forma', 'O aparelho.', [
            ['un **gaufrier**', 'uma máquina de waffle'],
          ]),
        ],
      },
    }),
    s('marche', 'noun', {
      definition: "partie d'un escalier ; aussi, fait d'aller à pied",
      definitionPt: 'parte de uma escada; também, ato de andar a pé',
      translationPt: 'degrau, caminhada', english: 'step, walk', gender: 'f', topics: ['home', 'sports'],
      examples: [
        x('Il y a trois cent soixante-quatorze ____ !', 'marches', 'São trezentos e setenta e quatro degraus!'),
        x('Attention à la ____ !', 'marche', 'Cuidado com o degrau!'),
        x('Une heure de ____ sous la pluie.', 'marche', 'Uma hora de caminhada debaixo de chuva.'),
      ],
      n: 2, // Same id as marché without the accents.
      explanation: {
        lead: 'A feira é **le marché**, com acento. O degrau, **la marche**.',
        blocks: [
          block('Marcha ou feira', 'Um acento.', [
            ['le **marché** du dimanche', 'a feira de domingo'],
          ]),
        ],
      },
    }),
    s('raccourci', 'noun', {
      definition: 'chemin plus court',
      definitionPt: 'caminho mais curto',
      translationPt: 'atalho', english: 'shortcut', gender: 'm', topics: ['transport', 'places'],
      antonym: ['détour', 'desvio'],
      examples: [
        x('Il connaît un ____ par les toits.', 'raccourci', 'Ele conhece um atalho pelos telhados.'),
        x('Ton ____ nous a coûté une heure.', 'raccourci', 'O seu atalho nos custou uma hora.', 'pc'),
        x('Les ____ du clavier me sauvent.', 'raccourcis', 'Os atalhos do teclado me salvam.'),
      ],
      explanation: {
        lead: 'De **court**. Só o som "kur" já dá a ideia: "ra-kur-ssi".',
        blocks: [
          block('O verbo', 'No alfaiate.', [
            ['**raccourcir** une robe', 'encurtar um vestido'],
          ]),
        ],
      },
    }),
    s('détour', 'noun', {
      definition: 'chemin plus long',
      definitionPt: 'caminho mais longo',
      translationPt: 'desvio, volta', english: 'detour', gender: 'm', topics: ['transport', 'places'],
      antonym: ['raccourci', 'atalho'],
      examples: [
        x('Faisons un ____ par la boulangerie.', 'détour', 'Vamos fazer um desvio pela padaria.', 'i'),
        x('Ce village vaut le ____.', 'détour', 'Esta cidadezinha vale o desvio.'),
        x('Parle sans ____, je suis pressé.', 'détours', 'Fale sem rodeios, estou com pressa.', 'i'),
      ],
      explanation: {
        lead: 'No guia de viagem, **vaut le détour** é um grande elogio.',
        blocks: [
          block('No guia', 'Duas estrelas.', [
            ['ça vaut le **détour**', 'vale a visita'],
          ]),
        ],
      },
    }),
    s('soupçon', 'noun', {
      definition: "idée que quelqu'un est coupable ; aussi, très petite quantité",
      definitionPt: 'ideia de que alguém é culpado; também, quantidade muito pequena',
      translationPt: 'suspeita, pitada', english: 'suspicion', gender: 'm', topics: ['communication', 'food'],
      examples: [
        x("J'ai un ____, mais pas de preuve.", 'soupçon', 'Tenho uma suspeita, mas nenhuma prova.'),
        x('Un ____ de cannelle dans la pâte.', 'soupçon', 'Uma pitada de canela na massa.'),
        x('Les ____ tombent sur le pâtissier.', 'soupçons', 'As suspeitas recaem sobre o confeiteiro.'),
      ],
      explanation: {
        lead: 'O cedilha faz o "s": "sup-ssõ". O verbo é **soupçonner**.',
        blocks: [
          block('Sopa?', 'Não tem nada a ver.', [
            ["**soupçonner** quelqu'un", 'suspeitar de alguém'],
          ]),
        ],
      },
    }),
    s('aveu', 'noun', {
      definition: "fait de dire qu'on est coupable",
      definitionPt: 'ato de dizer que se é culpado',
      translationPt: 'confissão', english: 'confession', gender: 'm', topics: ['communication'],
      examples: [
        x('Son ____ tient en deux mots.', 'aveu', 'A confissão dele cabe em duas palavras.'),
        x('Il est passé aux ____ vers minuit.', 'aveux', 'Ele confessou por volta da meia-noite.', 'pc'),
        x("Un ____ : c'est moi qui ai mangé la dernière.", 'aveu', 'Uma confissão: quem comeu o último fui eu.'),
      ],
      explanation: {
        lead: 'Plural em "-x". A polícia espera **des aveux complets**.',
        blocks: [
          block('O verbo', 'Mais usado.', [
            ['**avouer** la vérité', 'confessar a verdade'],
          ]),
        ],
      },
    }),
    s('enquête', 'noun', {
      definition: 'recherche de la vérité par la police ou par des questions',
      definitionPt: 'busca da verdade pela polícia ou por perguntas',
      translationPt: 'investigação, pesquisa', english: 'investigation, survey', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x("L'____ avance d'une gaufre par jour.", 'enquête', 'A investigação avança um waffle por dia.'),
        x('Une ____ sur les habitudes des clients.', 'enquête', 'Uma pesquisa sobre os hábitos dos clientes.'),
        x('Toutes les ____ mènent au port.', 'enquêtes', 'Todas as investigações levam ao porto.'),
      ],
      explanation: {
        lead: 'Policial ou de opinião. A de opinião também se chama **un sondage**.',
        blocks: [
          block('De opinião', 'Cinco minutinhos?', [
            ['un **sondage** par téléphone', 'uma pesquisa por telefone'],
          ]),
        ],
      },
    }),
    s('intuition', 'noun', {
      definition: 'impression de savoir sans preuve',
      definitionPt: 'sensação de saber sem prova',
      translationPt: 'intuição', english: 'intuition', gender: 'f', topics: ['feelings'],
      examples: [
        x('Mon ____ me dit : le jardinier.', 'intuition', 'A minha intuição me diz: o jardineiro.'),
        x('Fiez-vous à votre ____.', 'intuition', 'Confie na sua intuição.', 'i'),
        x('Ses ____ arrivent toujours trop tard.', 'intuitions', 'As intuições dele sempre chegam tarde demais.'),
      ],
      explanation: {
        lead: '"tui" soa "tü-i", juntinho: "ẽ-tü-i-ssiõ".',
        blocks: [
          block('Faro', 'O nariz de novo.', [
            ['avoir du **flair**', 'ter faro'],
          ]),
        ],
      },
    }),
    s('perspicace', 'adjective', {
      definition: 'qui comprend vite ce qui est caché',
      definitionPt: 'que entende rápido o que está escondido',
      translationPt: 'perspicaz', english: 'perceptive', topics: ['people', 'descriptions'],
      examples: [
        x('Tu es ____ ce matin !', 'perspicace', 'Você está perspicaz esta manhã!'),
        x('Une vieille dame très ____.', 'perspicace', 'Uma senhora muito perspicaz.'),
        x('Des lecteurs ____ ont trouvé avant lui.', 'perspicaces', 'Leitores perspicazes descobriram antes dele.', 'pc'),
      ],
      explanation: {
        lead: '"-ace" soa "ass". O nome é **la perspicacité**.',
        blocks: [
          block('Mais simples', 'Do dia a dia.', [
            ['un esprit **vif**', 'uma mente rápida'],
          ]),
        ],
      },
    }),
    s('logique', 'adjective', {
      definition: 'qui suit la raison',
      definitionPt: 'que segue a razão',
      translationPt: 'lógico', english: 'logical', topics: ['descriptions', 'communication'],
      examples: [
        x("C'est ____ : il a la clé.", 'logique', 'É lógico: ele tem a chave.'),
        x("Sa réponse n'est pas ____.", 'logique', 'A resposta dele não é lógica.'),
        x('Des étapes ____, une fin absurde.', 'logiques', 'Etapas lógicas, um fim absurdo.'),
      ],
      explanation: {
        lead: 'Como nome, feminino: **la logique**.',
        blocks: [
          block('Resposta curta', 'Quando tudo se encaixa.', [
            ['**logique** !', 'óbvio!'],
          ]),
        ],
      },
    }),
    s('déduire', 'verb', {
      definition: "trouver par le raisonnement ; aussi, enlever d'une somme",
      definitionPt: 'descobrir pelo raciocínio; também, tirar de uma soma',
      translationPt: 'deduzir', english: 'to deduce, to deduct', topics: ['actions', 'money'],
      examples: [
        x("J'en ____ que vous mentez.", 'déduis', 'Deduzo daí que o senhor está mentindo.'),
        x("Il a ____ tout ça d'un cheveu !", 'déduit', 'Ele deduziu tudo isso de um fio de cabelo!', 'pc'),
        x('On peut ____ le repas des impôts ?', 'déduire', 'Dá para deduzir a refeição dos impostos?', 'inf'),
      ],
      explanation: {
        lead: 'Família de **conduire**: **je déduis**, **déduit**.',
        blocks: [
          block('A família', 'Todos iguais.', [
            ['tra**duire**, pro**duire**, ré**duire**', 'traduzir, produzir, reduzir'],
          ]),
        ],
      },
    }),
    s('déduction', 'noun', {
      definition: 'conclusion trouvée par le raisonnement',
      definitionPt: 'conclusão achada pelo raciocínio',
      translationPt: 'dedução', english: 'deduction', gender: 'f', topics: ['communication', 'money'],
      examples: [
        x('Belle ____, mais fausse.', 'déduction', 'Bela dedução, mas errada.'),
        x('Une simple ____, mon cher.', 'déduction', 'Uma simples dedução, meu caro.'),
        x('Ses ____ commencent toujours par « tiens ».', 'déductions', 'As deduções dele sempre começam com "olha só".'),
      ],
      explanation: {
        lead: 'Também a dos impostos: **une déduction fiscale**.',
        blocks: [
          block('Outra vizinha', 'Só muda o começo.', [
            ['une ré**duction**', 'um desconto'],
          ]),
        ],
      },
    }),
    s('arrestation', 'noun', {
      definition: 'fait de prendre un suspect',
      definitionPt: 'ato de pegar um suspeito',
      translationPt: 'prisão, detenção', english: 'arrest', gender: 'f', topics: ['work'],
      examples: [
        x("L'____ a eu lieu au rayon confiture.", 'arrestation', 'A prisão aconteceu na seção de geleias.', 'pc'),
        x('Six ____ en une nuit.', 'arrestations', 'Seis prisões numa noite.'),
        x("Vous êtes en état d'____ !", 'arrestation', 'O senhor está preso!'),
      ],
      explanation: {
        lead: 'É o ato. O lugar é **la prison**. De **arrêter**, que também é prender.',
        blocks: [
          block('Prender', 'O verbo de dois sentidos.', [
            ["la police l'a **arrêté**", 'a polícia o prendeu'],
          ]),
        ],
      },
    }),
    s('filature', 'noun', {
      definition: "fait de suivre quelqu'un en secret",
      definitionPt: 'ato de seguir alguém em segredo',
      translationPt: 'perseguição discreta, campana', english: 'shadowing', gender: 'f', topics: ['work'],
      examples: [
        x('Une ____ en minibus jaune ? Pas discret.', 'filature', 'Uma perseguição num micro-ônibus amarelo? Nada discreto.'),
        x("La ____ s'arrête devant une pâtisserie.", 'filature', 'A perseguição para na frente de uma confeitaria.'),
        x("Il a perdu l'homme après deux ____.", 'filatures', 'Ele perdeu o homem depois de duas perseguições.', 'pc'),
      ],
      explanation: {
        lead: 'De **filer**, seguir ou fiar. Também é a fábrica de fios!',
        blocks: [
          block('Filar', 'Gíria: ir embora.', [
            ['je **file** !', 'estou indo nessa!'],
          ]),
        ],
      },
    }),
    s('cadavre', 'noun', {
      definition: "corps d'une personne morte",
      definitionPt: 'corpo de uma pessoa morta',
      translationPt: 'cadáver', english: 'corpse', gender: 'm', topics: ['health'],
      examples: [
        x('Le ____ a bougé ! Ah non, il dormait.', 'cadavre', 'O cadáver se mexeu! Ah, não, ele estava dormindo.', 'pc'),
        x('Pas de ____, pas de crime.', 'cadavre', 'Sem cadáver, sem crime.'),
        x('Deux ____ de bouteilles sur la table.', 'cadavres', 'Duas garrafas mortas (vazias) em cima da mesa.'),
      ],
      explanation: {
        lead: 'Na gíria, garrafa vazia também é **un cadavre**.',
        blocks: [
          block('O jogo', 'Dos surrealistas.', [
            ['un **cadavre** exquis', 'um cadáver delicado (jogo de escrever a muitas mãos)'],
          ]),
        ],
      },
    }),
    s('assassin', 'noun', {
      definition: 'personne qui tue volontairement',
      definitionPt: 'pessoa que mata de propósito',
      translationPt: 'assassino', english: 'murderer', gender: 'm', topics: ['people'],
      examples: [
        x("L'____ est toujours le majordome.", 'assassin', 'O assassino é sempre o mordomo.'),
        x('Un ____ ne laisse pas ses lunettes.', 'assassin', 'Um assassino não deixa os óculos para trás.'),
        x('Les ____ du roman portent des gants.', 'assassins', 'Os assassinos do romance usam luvas.'),
      ],
      explanation: {
        lead: 'Quatro "s" em dois pares: a-**ss**a-**ss**in.',
        blocks: [
          block('O verbo', 'Mais forte que **tuer**.', [
            ['il a été **assassiné**', 'ele foi assassinado'],
          ]),
        ],
      },
    }),
    s('balle', 'noun', {
      definition: "petite boule pour jouer ; aussi, projectile d'une arme",
      definitionPt: 'bolinha para jogar; também, projétil de uma arma',
      translationPt: 'bola, bala', english: 'ball, bullet', gender: 'f', topics: ['sports'],
      examples: [
        x('La ____ a traversé le chapeau.', 'balle', 'A bala atravessou o chapéu.', 'pc'),
        x('Le chien rapporte la ____ au suspect.', 'balle', 'O cachorro devolve a bolinha ao suspeito.'),
        x('Deux ____ de tennis dans la poche.', 'balles', 'Duas bolas de tênis no bolso.'),
      ],
      explanation: {
        lead: 'Pequena é **une balle**; grande, **un ballon**. A bala doce é **un bonbon**.',
        blocks: [
          block('Três balas', 'Bola grande e doce.', [
            ['un **ballon**, un **bonbon**', 'uma bola, uma bala (doce)'],
          ]),
        ],
      },
    }),
    s('poison', 'noun', {
      definition: 'produit qui tue ou rend malade',
      definitionPt: 'produto que mata ou faz adoecer',
      translationPt: 'veneno', english: 'poison', gender: 'm', topics: ['health'],
      examples: [
        x('Le ____ était dans la confiture.', 'poison', 'O veneno estava na geleia.', 'im'),
        x('Un ____ sans goût ni odeur.', 'poison', 'Um veneno sem gosto nem cheiro.'),
        x('Elle connaît tous les ____ du jardin.', 'poisons', 'Ela conhece todos os venenos do jardim.'),
      ],
      explanation: {
        lead: 'Um "s" só! **Poisson**, com dois, é peixe. Pedir errado no restaurante assusta.',
        blocks: [
          block('No restaurante', 'Atenção ao "s".', [
            ["du **poisson**, s'il vous plaît", 'peixe, por favor'],
          ]),
        ],
      },
    }),
    s('aveugle', 'adjective', {
      definition: 'qui ne voit pas',
      definitionPt: 'que não vê',
      translationPt: 'cego', english: 'blind', topics: ['health', 'descriptions'],
      examples: [
        x('Le seul témoin est ____.', 'aveugle', 'A única testemunha é cega.'),
        x('Une confiance ____ dans son chien.', 'aveugle', 'Uma confiança cega no seu cachorro.'),
        x('Des rendez-vous ____, quelle idée !', 'aveugles', 'Encontros às cegas, que ideia!'),
      ],
      explanation: {
        lead: 'Do latim, "sem olhos". **À l\'aveugle**: às cegas.',
        blocks: [
          block('Às cegas', 'Vinho ou queijo.', [
            ["goûter à l'**aveugle**", 'provar às cegas'],
          ]),
        ],
      },
    }),
    s('élucider', 'verb', {
      definition: 'rendre clair un mystère',
      definitionPt: 'tornar claro um mistério',
      translationPt: 'elucidar, esclarecer', english: 'to clear up', topics: ['actions'],
      examples: [
        x("Il a ____ l'affaire en dormant.", 'élucidé', 'Ele esclareceu o caso dormindo.', 'pc'),
        x('Elle ____ un crime par semaine.', 'élucide', 'Ela esclarece um crime por semana.'),
        x('Reste à ____ le vol du parapluie.', 'élucider', 'Falta esclarecer o roubo do guarda-chuva.', 'inf'),
      ],
      explanation: {
        lead: 'Palavra de jornal e de romance policial. A luz latina está dentro.',
        blocks: [
          block('Simples', 'Para o dia a dia.', [
            ["c'est **clair** !", 'está claro!'],
          ]),
        ],
      },
    }),
    s('conclusion', 'noun', {
      definition: "ce qu'on pense à la fin d'un raisonnement",
      definitionPt: 'o que se pensa no fim de um raciocínio',
      translationPt: 'conclusão', english: 'conclusion', gender: 'f', topics: ['communication'],
      examples: [
        x('Ne tirez pas de ____ trop vite.', 'conclusions', 'Não tire conclusões rápido demais.', 'i'),
        x('Ma ____ : il pleut trop ici.', 'conclusion', 'A minha conclusão: chove demais aqui.'),
        x('En ____, le chat est innocent.', 'conclusion', 'Em conclusão, o gato é inocente.'),
      ],
      explanation: {
        lead: '**Tirer des conclusions**, tirar conclusões, igual a nós.',
        blocks: [
          block('O verbo', 'Negócio fechado.', [
            ['marché **conclu** !', 'negócio fechado!'],
          ]),
        ],
      },
    }),
    s('reconstitution', 'noun', {
      definition: 'fait de refaire une scène pour la comprendre',
      definitionPt: 'ato de refazer uma cena para entendê-la',
      translationPt: 'reconstituição', english: 'reconstruction', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ a lieu sous la pluie.', 'reconstitution', 'A reconstituição acontece debaixo de chuva.'),
        x('Pour la ____, tu joues le mort.', 'reconstitution', 'Na reconstituição, você faz o morto.'),
        x('Les ____ historiques attirent du monde.', 'reconstitutions', 'As reconstituições históricas atraem muita gente.'),
      ],
      explanation: {
        lead: 'Do verbo **reconstituer**. Comprida, mas só há "ti-tü" no meio.',
        blocks: [
          block('Montar de novo', 'O verbo.', [
            ['**reconstituer** un puzzle', 'montar um quebra-cabeça'],
          ]),
        ],
      },
    }),
    s('invraisemblable', 'adjective', {
      definition: 'difficile à croire',
      definitionPt: 'difícil de acreditar',
      translationPt: 'inverossímil, inacreditável', english: 'unlikely, incredible', topics: ['descriptions'],
      antonym: ['vraisemblable', 'verossímil'],
      examples: [
        x('Une histoire ____, donc vraie.', 'invraisemblable', 'Uma história inverossímil, portanto verdadeira.'),
        x('Il porte un chapeau ____.', 'invraisemblable', 'Ele usa um chapéu inacreditável.'),
        x('Des excuses ____, mais drôles.', 'invraisemblables', 'Desculpas inacreditáveis, mas engraçadas.'),
      ],
      explanation: {
        lead: 'Desmonte: **in** + **vrai** + **semblable**, "não parece verdade".',
        blocks: [
          block('Peça por peça', 'O meio já serve sozinho.', [
            ["c'est **vrai**, ça **semble** vrai", 'é verdade, parece verdade'],
          ]),
        ],
      },
    }),
    s('concierge', 'noun', {
      definition: 'personne qui garde un immeuble',
      definitionPt: 'pessoa que cuida de um prédio',
      translationPt: 'zelador, porteiro', english: 'caretaker', gender: 'm', topics: ['home', 'work'],
      examples: [
        x('La ____ sait tout sur tout le monde.', 'concierge', 'A zeladora sabe tudo de todo mundo.'),
        x('Le ____ a entendu un bruit à minuit.', 'concierge', 'O porteiro ouviu um barulho à meia-noite.', 'pc'),
        x('Les ____ parisiens disparaissent.', 'concierges', 'Os porteiros parisienses estão desaparecendo.'),
      ],
      explanation: {
        lead: "Fofoqueiro? **C'est une vraie concierge !**",
        blocks: [
          block('Fofoca', 'O que circula na escada.', [
            ['des **ragots**', 'fofocas'],
          ]),
        ],
      },
    }),
    s('brouiller', 'verb', {
      definition: 'rendre confus ; aussi, mélanger (des œufs)',
      definitionPt: 'tornar confuso; também, misturar (ovos)',
      translationPt: 'embaralhar, mexer', english: 'to blur, to scramble', topics: ['actions', 'food'],
      examples: [
        x('La pluie a ____ les traces.', 'brouillé', 'A chuva embaralhou as pistas.', 'pc'),
        x('Il ____ les cartes et sourit.', 'brouille', 'Ele embaralha as cartas e sorri.'),
        x("Tu veux me ____ l'esprit ?", 'brouiller', 'Você quer me confundir?', 'inf'),
      ],
      explanation: {
        lead: '**Des œufs brouillés**: ovos mexidos. **Se brouiller**: brigar.',
        blocks: [
          block('No café da manhã', 'Pista falsa.', [
            ['des œufs **brouillés**', 'ovos mexidos'],
          ]),
        ],
      },
    }),
    s('sueur', 'noun', {
      definition: 'eau qui sort de la peau quand on a chaud',
      definitionPt: 'água que sai da pele quando se tem calor',
      translationPt: 'suor', english: 'sweat', gender: 'f', topics: ['health'],
      examples: [
        x('La ____ coule sur le front du suspect.', 'sueur', 'O suor escorre pela testa do suspeito.'),
        x("J'ai eu des ____ froides.", 'sueurs', 'Suei frio.', 'pc'),
        x("À la ____ de son front, il monte l'escalier.", 'sueur', 'Com o suor do seu rosto, ele sobe a escada.'),
      ],
      explanation: {
        lead: 'Feminino em francês. O verbo é **transpirer** ou **suer**.',
        blocks: [
          block('O verbo', 'Mais educado.', [
            ['je **transpire** beaucoup', 'eu transpiro muito'],
          ]),
        ],
      },
    }),
    s('tueur', 'noun', {
      definition: 'personne qui tue',
      definitionPt: 'pessoa que mata',
      translationPt: 'matador, assassino', english: 'killer', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ a laissé une plume.', 'tueur', 'O matador deixou uma pena.', 'pc'),
        x('Un ____ à gages allergique au sang.', 'tueur', 'Um matador de aluguel alérgico a sangue.'),
        x('Les ____ de moustiques sont en promotion.', 'tueurs', 'Os matadores de mosquito estão em promoção.'),
      ],
      explanation: {
        lead: 'De **tuer**. Em série: **un tueur en série**.',
        blocks: [
          block('Matar o tempo', 'Este é inocente.', [
            ['**tuer** le temps', 'matar o tempo'],
          ]),
        ],
      },
    }),
    s('flic', 'noun', {
      definition: 'policier (mot familier)',
      definitionPt: 'policial (palavra informal)',
      translationPt: 'tira, policial', english: 'cop', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Un ____ en civil mange des frites.', 'flic', 'Um policial à paisana come batatas fritas.'),
        x('Les ____ sont arrivés après la pluie.', 'flics', 'Os tiras chegaram depois da chuva.', 'pc'),
        x('Mon oncle était ____ à Liège.', 'flic', 'O meu tio era policial em Liège.', 'im'),
      ],
      explanation: {
        lead: "Informal: na frente deles, diga **monsieur l'agent**.",
        blocks: [
          block('Na frente dele', 'Melhor assim.', [
            ["bonjour, monsieur l'**agent**", 'bom dia, seu guarda'],
          ]),
        ],
      },
    }),
    s('méchant', 'adjective', {
      definition: 'qui veut faire du mal',
      definitionPt: 'que quer fazer mal',
      translationPt: 'mau, malvado', english: 'mean', topics: ['people', 'descriptions'],
      antonym: ['gentil', 'gentil'],
      examples: [
        x("Il a l'air ____, mais il pleure aux mariages.", 'méchant', 'Ele parece mau, mas chora em casamentos.'),
        x('Une ____ petite phrase.', 'méchante', 'Uma frasezinha maldosa.'),
        x("Les ____ garçons de l'histoire.", 'méchants', 'Os meninos maus da história.'),
      ],
      explanation: {
        lead: 'Placa de portão: **chien méchant**, "cão bravo".',
        blocks: [
          block('No portão', 'Não entre.', [
            ['**chien** méchant', 'cão bravo'],
          ]),
        ],
      },
    }),
    s('pistolet', 'noun', {
      definition: "petite arme qui se tient d'une main",
      definitionPt: 'arma pequena que se segura com uma mão',
      translationPt: 'pistola', english: 'gun', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ était en chocolat.', 'pistolet', 'A pistola era de chocolate.', 'im'),
        x('Il pose son ____ à eau.', 'pistolet', 'Ele larga a pistola de água.'),
        x('Des ____ anciens derrière la vitre.', 'pistolets', 'Pistolas antigas atrás do vidro.'),
      ],
      explanation: {
        lead: 'Na Bélgica, **un pistolet** é um pãozinho redondo! Peça sem medo na padaria.',
        blocks: [
          block('Na padaria belga', 'Só aqui.', [
            ['un **pistolet** au fromage', 'um pãozinho com queijo'],
          ]),
        ],
      },
    }),
    s('criminel', 'noun', {
      definition: 'personne qui a fait quelque chose de très grave',
      definitionPt: 'pessoa que fez algo muito grave',
      translationPt: 'criminoso', english: 'criminal', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ revient toujours sur les lieux.', 'criminel', 'O criminoso sempre volta ao local.'),
        x('Une ____ au sourire charmant.', 'criminelle', 'Uma criminosa de sorriso encantador.'),
        x('Les ____ ont aussi une maman.', 'criminels', 'Os criminosos também têm mãe.'),
      ],
      explanation: {
        lead: 'Feminino **criminelle**. Também é adjetivo: **une affaire criminelle**.',
        blocks: [
          block('O delito', 'A raiz.', [
            ['un **crime** parfait', 'um crime perfeito'],
          ]),
        ],
      },
    }),
    s('accident', 'noun', {
      definition: 'événement malheureux et imprévu',
      definitionPt: 'acontecimento infeliz e imprevisto',
      translationPt: 'acidente', english: 'accident', gender: 'm', topics: ['transport', 'health'],
      examples: [
        x("C'était un ____, je le jure !", 'accident', 'Foi um acidente, eu juro!', 'im'),
        x('Un ____ de trottinette sur les pavés.', 'accident', 'Um acidente de patinete nos paralelepípedos.'),
        x("Il y a moins d'____ ce mois-ci.", 'accidents', 'Há menos acidentes este mês.'),
      ],
      explanation: {
        lead: 'O primeiro "c" soa "k", o segundo "s": "ak-ssi-dã".',
        blocks: [
          block('Por acaso', 'Sem batida.', [
            ['par **accident**', 'sem querer'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Pris la main dans le sac', {
      definition: "attrapé pendant qu'on fait quelque chose d'interdit",
      definitionPt: 'A boca cheia de açúcar, a mão dentro da caixa.',
      translationPt: 'pego com a boca na botija', english: 'Caught red-handed', topics: ['actions'],
      example: { text: 'Et voilà le voleur, pris la main dans le ____ !', answer: 'sac', wrong: ['sacs', 'bac', 'sec'], pt: 'E aqui está o ladrão, pego com a boca na botija!' },
      explanation: {
        lead: 'Nós pegamos pela boca; eles, pela mão no saco.',
        blocks: [
          block('Flagrante', 'No tribunal.', [
            ['en **flagrant** délit', 'em flagrante delito'],
          ]),
        ],
      },
    }),
    p("Avoir la puce à l'oreille", {
      definition: 'commencer à se douter de quelque chose',
      definitionPt: 'O recibo não bate com a história dele.',
      translationPt: 'ficar com a pulga atrás da orelha', english: 'To smell a rat', topics: ['communication'],
      example: { text: "Ce détail devrait vous mettre la ____ à l'oreille.", answer: 'puce', wrong: ['puces', 'pouce', 'plume'], pt: 'Esse detalhe deveria deixar o senhor com a pulga atrás da orelha.' },
      explanation: {
        lead: 'Quase igual! A pulga deles fica **na** orelha.',
        blocks: [
          block('Pulga ou chip', 'No celular.', [
            ['la **puce** du téléphone', 'o chip do celular'],
          ]),
        ],
      },
    }),
    p("Mener l'enquête", {
      definition: 'chercher soi-même la vérité',
      definitionPt: 'Sumiu um iogurte da geladeira do escritório. Alguém vai pagar.',
      translationPt: 'investigar o caso', english: 'To lead the investigation', topics: ['work'],
      example: { text: "Quelqu'un a mangé mon yaourt : je vais mener l'____.", answer: 'enquête', wrong: ['enquêtes', 'requête', 'enquêter'], pt: 'Alguém comeu o meu iogurte: vou investigar.' },
      explanation: {
        lead: '**Mener** é conduzir. Também: **mener une vie calme**.',
        blocks: [
          block('Conduzir', 'Outro uso.', [
            ['**mener** une double vie', 'levar uma vida dupla'],
          ]),
        ],
      },
    }),
    p('Avoir un cadavre dans le placard', {
      definition: 'cacher un secret honteux',
      definitionPt: 'Família perfeita, sorrisos perfeitos, e uma gaveta trancada.',
      translationPt: 'ter um esqueleto no armário', english: 'To have a skeleton in the closet', topics: ['communication'],
      example: { text: 'Toute famille peut avoir un ____ dans le placard.', answer: 'cadavre', wrong: ['cadavres', 'cadre', 'cadeau'], pt: 'Toda família pode ter um esqueleto no armário.' },
      explanation: {
        lead: 'O nosso já virou osso; o deles ainda está fresco.',
        blocks: [
          block('O móvel', 'Sem surpresas.', [
            ['un **placard** de cuisine', 'um armário de cozinha'],
          ]),
        ],
      },
    }),
    p('Être dans de beaux draps', {
      definition: 'avoir de gros problèmes',
      definitionPt: 'A polícia bate na porta, e a cozinha está cheia de waffles roubados.',
      translationPt: 'estar em maus lençóis', english: 'To be in a fine mess', topics: ['feelings'],
      example: { text: "Sans alibi, tu risques d'être dans de beaux ____.", answer: 'draps', wrong: ['drap', 'drapeaux', 'bras'], pt: 'Sem álibi, você corre o risco de ficar em maus lençóis.' },
      explanation: {
        lead: 'Os nossos são maus; os deles são belos, com ironia.',
        blocks: [
          block('Lençol', 'Limpo.', [
            ['changer les **draps**', 'trocar os lençóis'],
          ]),
        ],
      },
    }),
    p('Chercher midi à quatorze heures', {
      definition: 'compliquer ce qui est simple',
      definitionPt: 'A porta estava aberta, mas ele procura um túnel secreto.',
      translationPt: 'procurar pelo em ovo', english: 'To overcomplicate things', topics: ['communication', 'time'],
      example: { text: "C'est le chat, ne va pas chercher ____ à quatorze heures.", answer: 'midi', wrong: ['minuit', 'mardi', 'demi'], pt: 'Foi o gato, não vá procurar pelo em ovo.' },
      explanation: {
        lead: 'Meio-dia às duas da tarde: não está lá, desista.',
        blocks: [
          block('A hora', 'De almoço.', [
            ['il est **midi** pile', 'é meio-dia em ponto'],
          ]),
        ],
      },
    }),
    p('Suivre à la trace', {
      definition: "suivre quelqu'un grâce aux signes qu'il laisse",
      definitionPt: 'Migalha, migalha, migalha... até o parque.',
      translationPt: 'seguir o rastro', english: 'To track down', topics: ['actions'],
      example: { text: 'Avec tout ce sucre, on peut le suivre à la ____ !', answer: 'trace', wrong: ['traces', 'tasse', 'place'], pt: 'Com todo esse açúcar, dá para seguir o rastro dele!' },
      explanation: {
        lead: '**Une trace**: rastro, pegada, marca de copo na mesa.',
        blocks: [
          block('Na mesa', 'A marca.', [
            ['une **trace** de café', 'uma marca de café'],
          ]),
        ],
      },
    }),
    p('Élémentaire, mon cher Watson !', {
      definition: "c'est très facile à deviner",
      definitionPt: 'Botas molhadas, guarda-chuva seco: ele veio de táxi.',
      translationPt: 'elementar, meu caro Watson!', english: 'Elementary, my dear Watson!', topics: ['communication'],
      example: { text: 'Il est venu en taxi. ____, mon cher Watson !', answer: 'Élémentaire', wrong: ['éléments', 'élégant', 'alimentaire'], pt: 'Ele veio de táxi. Elementar, meu caro Watson!' },
      explanation: {
        lead: 'O detetive é inglês, mas a frase viaja bem. Ele nunca a disse nos livros!',
        blocks: [
          block('Escola', 'Também se usa.', [
            ["l'école **élémentaire**", 'o ensino fundamental'],
          ]),
        ],
      },
    }),
    p("L'affaire est dans le sac", {
      definition: "c'est gagné, le succès est sûr",
      definitionPt: 'Falta só assinar, e todos já sorriem.',
      translationPt: 'está no papo', english: "It's in the bag", topics: ['work'],
      example: { text: "Il a tout avoué : l'____ est dans le sac !", answer: 'affaire', wrong: ['affaires', 'faire', 'affiche'], pt: 'Ele confessou tudo: está no papo!' },
      explanation: {
        lead: 'Igual ao inglês. E ao nosso papo, que também guarda.',
        blocks: [
          block('Pechincha', 'Outra affaire.', [
            ['une bonne **affaire**', 'um bom negócio'],
          ]),
        ],
      },
    }),
    p('Noyer le poisson', {
      definition: 'parler beaucoup pour éviter la vraie question',
      definitionPt: 'Perguntaram onde ele estava. Ele fala do tempo há dez minutos.',
      translationPt: 'enrolar, desconversar', english: 'To muddy the waters', topics: ['communication'],
      example: { text: 'Répondez, au lieu de noyer le ____ !', answer: 'poisson', wrong: ['poissons', 'poison', 'buisson'], pt: 'Responda, em vez de enrolar!' },
      explanation: {
        lead: 'Afogar um peixe: trabalho longo e sem resultado.',
        blocks: [
          block('Afogar-se', 'Com o "y" que soa.', [
            ["se **noyer** dans un verre d'eau", "afogar-se em copo d'água"],
          ]),
        ],
      },
    }),
    p('Tirer les vers du nez', {
      definition: "faire parler quelqu'un petit à petit",
      definitionPt: 'Um café, um waffle, um elogio, e ele começa a contar.',
      translationPt: 'arrancar a verdade aos poucos', english: 'To worm it out of someone', topics: ['communication'],
      example: { text: 'Avec une gaufre, on va lui tirer les ____ du nez.', answer: 'vers', wrong: ['verre', 'verts', 'ver'], pt: 'Com um waffle, a gente vai arrancar a verdade dele.' },
      explanation: {
        lead: 'Tirar os vermes do nariz: feio, mas funciona.',
        blocks: [
          block('Cinco no mesmo som', '"Vér".', [
            ['**vers**, **vert**, **verre**, **ver**', 'em direção a, verde, vidro, verme'],
          ]),
        ],
      },
    }),
    p('Passer aux aveux', {
      definition: "finir par dire qu'on est coupable",
      definitionPt: "Duas da manhã. Ele suspira e pede um copo d'água.",
      translationPt: 'confessar', english: 'To come clean', topics: ['communication'],
      example: { text: "Bon, je vais passer aux ____ : c'était moi.", answer: 'aveux', wrong: ['aveu', 'neveux', 'adieux'], pt: 'Bom, vou confessar: fui eu.' },
      explanation: {
        lead: '**Passer à** alguma coisa: mudar de fase.',
        blocks: [
          block('Mudar de fase', 'Na mesa.', [
            ['**passer** à table', 'ir para a mesa (ou, na gíria, confessar!)'],
          ]),
        ],
      },
    }),
    p('Faire la lumière sur quelque chose', {
      definition: 'expliquer ce qui était caché',
      definitionPt: 'Vinte anos depois, reabriram a caixa de provas.',
      translationPt: 'esclarecer algo', english: 'To shed light on something', topics: ['communication'],
      example: { text: "Ce témoin va faire la ____ sur toute l'affaire.", answer: 'lumière', wrong: ['lumières', 'rivière', 'première'], pt: 'Esta testemunha vai esclarecer o caso todo.' },
      explanation: {
        lead: 'Nós lançamos luz; eles a fazem.',
        blocks: [
          block('Luz', 'Do quarto.', [
            ['éteins la **lumière**', 'apague a luz'],
          ]),
        ],
      },
    }),
    p('Blanc comme neige', {
      definition: 'tout à fait innocent',
      definitionPt: 'Mãos limpas, consciência limpa, e um sorriso um pouco grande demais.',
      translationPt: 'inocente, com a ficha limpa', english: 'Pure as the driven snow', topics: ['communication'],
      example: { text: 'Fouillez-moi : je suis blanc comme ____ !', answer: 'neige', wrong: ['neiges', 'nage', 'nuage'], pt: 'Pode me revistar: sou inocente!' },
      explanation: {
        lead: 'A cor da neve, a da ficha limpa. Desconfie de quem diz isso cedo demais.',
        blocks: [
          block('Neve', 'O de sempre.', [
            ['il **neige** !', 'está nevando!'],
          ]),
        ],
      },
    }),
    p('Ne pas y aller par quatre chemins', {
      definition: 'dire les choses directement',
      definitionPt: 'Sem bom-dia, sem café: "Foi você?"',
      translationPt: 'ir direto ao ponto', english: 'Not to beat around the bush', topics: ['communication'],
      example: { text: "L'inspecteur aime ne pas y aller par quatre ____.", answer: 'chemins', wrong: ['chemin', 'cheminées', 'chevaux'], pt: 'O inspetor gosta de ir direto ao ponto.' },
      explanation: {
        lead: 'Um caminho só, o mais curto.',
        blocks: [
          block('Caminho', 'Na trilha.', [
            ["c'est sur mon **chemin**", 'é no meu caminho'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('liege-gaufres', 'Le voleur de gaufres', {
      cefr: 'B2',
      summaryPt: 'Na escadaria: sumiram seis waffles e você é o suspeito',
      topics: ['communication', 'food'],
      dialogue: {
        scene: 'Une marchande a perdu six gaufres. Elle te regarde bizarrement.',
        scenePt: 'Uma vendedora perdeu seis waffles. Ela olha para você de um jeito estranho.',
        partner: { name: 'Rosalie, marchande de gaufres', icon: '🧇' },
        turns: [
          { speaker: 'them', text: 'Vous, là ! Montrez-moi vos mains.', pt: 'Você aí! Me mostre as mãos.' },
          { speaker: 'you', text: 'Mes mains ? Pourquoi, madame ?', pt: 'As minhas mãos? Por quê, senhora?', wrong: ['Mes mains ? Parce que, madame ?', 'Mon mains ? Pourquoi, madame ?', 'Mes main ? Pourquoi, madame ?'] },
          { speaker: 'them', text: 'Six gaufres disparues ! Et il y a du sucre sur votre pull.', pt: 'Seis waffles desaparecidos! E há açúcar no seu suéter.' },
          { speaker: 'you', text: "C'est du sucre d'hier ! J'ai un ____ : je dormais.", answer: 'alibi', wrong: ['alibis', 'algue', 'album'], pt: 'É açúcar de ontem! Eu tenho um álibi: estava dormindo.' },
          { speaker: 'them', text: "À trois heures de l'après-midi ? Avec cette pluie ?", pt: 'Às três da tarde? Com esta chuva?' },
          { speaker: 'you', text: 'Justement, il pleuvait. Le ____ a entendu un bruit à minuit.', answer: 'concierge', wrong: ['concierges', 'conscience', 'concert'], pt: 'Pois é, estava chovendo. O porteiro ouviu um barulho à meia-noite.' },
          { speaker: 'them', text: 'Quel bruit ? Il est quinze heures, pas minuit !', pt: 'Que barulho? São três da tarde, não meia-noite!' },
          { speaker: 'you', text: 'Pardon, je lis trop de romans policiers.', pt: 'Desculpe, eu leio romances policiais demais.', wrong: ['Pardon, je lis trop de roman policiers.', 'Pardon, je lit trop de romans policiers.', 'Pardon, je lis trop romans policiers.'] },
          { speaker: 'them', text: 'Hmm. Alors aidez-moi. Regardez, des miettes !', pt: 'Hum. Então me ajude. Olhe, migalhas!' },
          { speaker: 'you', text: 'Avec tout ce sucre, on peut le suivre à la ____ !', answer: 'trace', wrong: ['traces', 'tasse', 'place'], pt: 'Com todo esse açúcar, dá para seguir o rastro dele!' },
          { speaker: 'them', text: "Elles montent l'escalier. Allez-y, moi, j'ai mal au genou.", pt: 'Elas sobem a escada. Vá, eu estou com dor no joelho.' },
          { speaker: 'you', text: 'Il y a trois cent soixante-quatorze ____ ! Vous plaisantez ?', answer: 'marches', wrong: ['marche', 'matchs', 'marques'], pt: 'São trezentos e setenta e quatro degraus! A senhora está brincando?' },
          { speaker: 'them', text: 'Une gaufre gratuite en haut !', pt: 'Um waffle de graça lá em cima!' },
          { speaker: 'you', text: "J'y vais ! Oh... il y a un chien, ici.", pt: 'Estou indo! Oh... há um cachorro aqui.', wrong: ['Je vais y ! Oh... il y a un chien, ici.', "J'y vas ! Oh... il y a un chien, ici.", "J'y vais ! Oh... il est un chien, ici."] },
          { speaker: 'them', text: "Un gros chien roux ? Avec l'air content ?", pt: 'Um cachorro grande e ruivo? Com cara de contente?' },
          { speaker: 'you', text: 'Très content. Et voilà le voleur, pris la main dans le ____ !', answer: 'sac', wrong: ['sacs', 'bac', 'sec'], pt: 'Muito contente. E aqui está o ladrão, pego com a boca na botija!' },
          { speaker: 'them', text: "Baptiste ! C'est le chien du commissaire !", pt: 'Baptiste! É o cachorro do comissário!' },
          { speaker: 'you', text: 'Son ____ conduisait la voiture.', answer: 'complice', wrong: ['complices', 'couple', 'compte'], pt: 'O cúmplice dele dirigia o carro.' },
          { speaker: 'them', text: 'La voiture de police ? Ha ha ! Descendez, je vous offre deux gaufres.', pt: 'A viatura da polícia? Ha, ha! Desça, eu lhe dou dois waffles.' },
          { speaker: 'you', text: 'Deux ____ nature, sans crème. Et une pour Baptiste !', answer: 'gaufres', wrong: ['gaufre', 'gares', 'gauches'], pt: 'Dois waffles simples, sem creme. E um para Baptiste!' },
          { speaker: 'them', text: 'Jamais de la vie ! Il a eu son dîner.', pt: 'De jeito nenhum! Ele já jantou.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "L'inspecteur Lambert croit que tout le monde ment. Toi, tu penses qu'il faut faire confiance aux gens.",
      scenePt: 'O inspetor Lambert acredita que todo mundo mente. Você acha que é preciso confiar nas pessoas.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Vous avez répondu « bonjour » bien vite. Pourquoi ?', pt: 'Você respondeu "bom dia" depressa demais. Por quê?' },
        { speaker: 'you', text: 'Parce que je suis poli, inspecteur !', pt: 'Porque sou educado, inspetor!', wrong: ['Pourquoi je suis poli, inspecteur !', 'Parce que je suis polis, inspecteur !', "Parce que j'ai poli, inspecteur !"] },
        { speaker: 'them', text: "C'est ce que disent les coupables. Une gaufre ?", pt: 'É o que dizem os culpados. Um waffle?' },
        { speaker: 'you', text: "Merci ! Un ____ de cannelle dans la pâte. C'est délicieux.", answer: 'soupçon', wrong: ['soupçons', 'solution', 'source'], pt: 'Obrigado! Uma pitada de canela na massa. Está uma delícia.' },
        { speaker: 'them', text: 'Tout le monde ment. Ma mère disait que la soupe était bonne.', pt: 'Todo mundo mente. A minha mãe dizia que a sopa estava boa.' },
        { speaker: 'you', text: "Ça, ce n'est pas mentir, c'est aimer !", pt: 'Isso não é mentir, é amar!', wrong: ["Ça, ce est pas mentir, c'est aimer !", "Ça, ce n'est pas menti, c'est aimé !", "Ça, ce n'est pas de mentir, c'est aime !"] },
        { speaker: 'them', text: "Jolie phrase. Et le voisin qui jure qu'il dormait ?", pt: 'Bela frase. E o vizinho que jura que estava dormindo?' },
        { speaker: 'you', text: 'Ne tirez pas de ____ trop vite. Il dormait peut-être !', answer: 'conclusions', wrong: ['conclusion', 'cousins', 'conditions'], pt: 'Não tire conclusões rápido demais. Talvez ele estivesse dormindo!' },
        { speaker: 'them', text: "En trente ans, j'ai vu deux personnes honnêtes.", pt: 'Em trinta anos, vi duas pessoas honestas.' },
        { speaker: 'you', text: 'Et vous les avez crues ?', pt: 'E o senhor acreditou nelas?', wrong: ['Et vous les avez cru ?', 'Et vous leur avez crues ?', 'Et vous les avez croire ?'] },
        { speaker: 'them', text: "Non. J'ai passé trois mois à les suivre.", pt: 'Não. Passei três meses seguindo as duas.' },
        { speaker: 'you', text: "La ____ s'arrête devant une pâtisserie.", answer: 'filature', wrong: ['filatures', 'fissure', 'fille'], pt: 'A perseguição para na frente de uma confeitaria.' },
        { speaker: 'them', text: 'Comment le savez-vous ?! Oui, elles adoraient les éclairs.', pt: 'Como você sabe?! Sim, elas adoravam bombas de chocolate.' },
        { speaker: 'you', text: 'Il est venu en taxi. ____, mon cher Watson !', answer: 'Élémentaire', wrong: ['éléments', 'élégant', 'alimentaire'], pt: 'Ele veio de táxi. Elementar, meu caro Watson!' },
        { speaker: 'them', text: "Watson ? Je m'appelle Lambert. Quel taxi ?", pt: 'Watson? Eu me chamo Lambert. Que táxi?' },
        { speaker: 'you', text: 'Laissez. Faites confiance une fois, juste pour voir.', pt: 'Deixe para lá. Confie uma vez, só para ver.', wrong: ['Laissez. Faire confiance une fois, juste pour voir.', 'Laissez. Faites confiance un fois, juste pour voir.', 'Laissez. Fais confiance une fois, juste pour voyez.'] },
        { speaker: 'them', text: "D'accord. Je vous confie ma pipe. Elle a cinquante ans.", pt: 'Está bem. Vou confiar a você o meu cachimbo. Ele tem cinquenta anos.' },
        { speaker: 'you', text: 'Fouillez-moi : je suis blanc comme ____ !', answer: 'neige', wrong: ['neiges', 'nage', 'nuage'], pt: 'Pode me revistar: sou inocente!' },
        { speaker: 'them', text: 'Bien sûr, ma pipe est déjà dans votre main !', pt: 'Claro, o meu cachimbo já está na sua mão!' },
        { speaker: 'you', text: 'Fiez-vous à votre ____. Elle va vous revenir.', answer: 'intuition', wrong: ['intuitions', 'invention', 'inspiration'], pt: 'Confie na sua intuição. Ele vai voltar para o senhor.' },
        { speaker: 'them', text: "Le premier qui ne court pas. J'écris « trois » dans mon carnet.", pt: 'O primeiro que não sai correndo. Vou escrever "três" na minha caderneta.' },
      ],
    },
    {
      scene: "Le parapluie de l'inspecteur a disparu au commissariat. Il accuse tout le monde, et toi, tu enquêtes.",
      scenePt: 'O guarda-chuva do inspetor sumiu na delegacia. Ele acusa todo mundo, e você investiga.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Un vol ! Ici ! Dans mon commissariat ! Mon parapluie !', pt: 'Um roubo! Aqui! Na minha delegacia! O meu guarda-chuva!' },
        { speaker: 'you', text: "Du calme. Quelqu'un a mangé mon yaourt : je vais mener l'____.", answer: 'enquête', wrong: ['enquêtes', 'requête', 'enquêter'], pt: 'Calma. Alguém comeu o meu iogurte: vou investigar.' },
        { speaker: 'them', text: "Quel yaourt ?! On parle d'un parapluie noir.", pt: 'Que iogurte?! Estamos falando de um guarda-chuva preto.' },
        { speaker: 'you', text: 'Où étiez-vous à midi ?', pt: 'Onde o senhor estava ao meio-dia?', wrong: ['Où êtes-vous à midi hier ?', 'Ou étiez-vous à midi ?', 'Où était-vous à midi ?'] },
        { speaker: 'them', text: "Moi ? Vous m'interrogez, moi ?", pt: 'Eu? Você está me interrogando, a mim?' },
        { speaker: 'you', text: 'Tous les ____ sont dans le salon. Et vous aussi.', answer: 'suspects', wrong: ['suspect', 'sujets', 'sucres'], pt: 'Todos os suspeitos estão na sala. E o senhor também.' },
        { speaker: 'them', text: "J'étais à la boulangerie. Il pleuvait.", pt: 'Eu estava na padaria. Estava chovendo.' },
        { speaker: 'you', text: 'Il pleuvait, donc vous aviez un parapluie.', pt: 'Estava chovendo, então o senhor tinha um guarda-chuva.', wrong: ['Il pleuvait, donc vous aurez un parapluie.', 'Il pleuvait, donc vous avez eu une parapluie.', 'Il pleuvait, donc vous aviez une parapluie.'] },
        { speaker: 'them', text: 'Oui, le mien. Et alors ? Je suis rentré... mouillé.', pt: 'Sim, o meu. E daí? Voltei... molhado.' },
        { speaker: 'you', text: 'Mouillé ? Une histoire ____, donc vraie.', answer: 'invraisemblable', wrong: ['invraisemblables', 'invisible', 'incroyable'], pt: 'Molhado? Uma história inverossímil, portanto verdadeira.' },
        { speaker: 'them', text: 'Vous êtes étrange. Mais continuez.', pt: 'Você é estranho. Mas continue.' },
        { speaker: 'you', text: "Vous n'aviez donc plus de parapluie en rentrant !", pt: 'Então o senhor já não tinha guarda-chuva na volta!', wrong: ["Vous n'aviez donc plus parapluie en rentrant !", "Vous n'aviez donc plus de parapluie en rentré !", "Vous n'avez aviez donc plus de parapluie en rentrant !"] },
        { speaker: 'them', text: 'Vous voulez dire que mon parapluie est...', pt: 'Você quer dizer que o meu guarda-chuva está...' },
        { speaker: 'you', text: "C'est le chat, ne va pas chercher ____ à quatorze heures.", answer: 'midi', wrong: ['minuit', 'mardi', 'demi'], pt: 'Foi o gato, não vá procurar pelo em ovo.' },
        { speaker: 'them', text: "Le chat ? Il n'y a pas de chat au commissariat !", pt: 'O gato? Não há gato na delegacia!' },
        { speaker: 'you', text: "C'est une expression ! Il est resté à la boulangerie.", pt: 'É uma expressão! Ele ficou na padaria.', wrong: ["C'est une expression ! Il a resté à la boulangerie.", "C'est un expression ! Il est resté à la boulangerie.", "C'est une expression ! Il est rester à la boulangerie."] },
        { speaker: 'them', text: 'Je téléphone... Allô ? Un parapluie noir ? Oui... Merci.', pt: 'Vou ligar... Alô? Um guarda-chuva preto? Sim... Obrigado.' },
        { speaker: 'you', text: 'Alors, inspecteur ? Qui est le coupable ?', pt: 'E então, inspetor? Quem é o culpado?', wrong: ['Alors, inspecteur ? Que est le coupable ?', 'Alors, inspecteur ? Qui est la coupable homme ?', 'Alors, inspecteur ? Quel est-il coupable ?'] },
        { speaker: 'them', text: "N'en parlez à personne. Pas même à ma mère.", pt: 'Não conte a ninguém. Nem à minha mãe.' },
        { speaker: 'you', text: "Bon, je vais passer aux ____ : c'était moi.", answer: 'aveux', wrong: ['aveu', 'neveux', 'adieux'], pt: 'Bom, vou confessar: fui eu.' },
        { speaker: 'them', text: "Vous ? Non, moi ! Bon. C'était moi. Une gaufre pour votre silence ?", pt: 'Você? Não, eu! Bom. Fui eu. Um waffle pelo seu silêncio?' },
        { speaker: 'you', text: 'Deux, avec du sucre. Le mystère est ____ !', answer: 'résolu', wrong: ['résout', 'résoudre', 'résous'], pt: 'Dois, com açúcar. O mistério está resolvido!' },
        { speaker: 'them', text: 'Affaire classée. Et je paie, pour une fois.', pt: 'Caso encerrado. E eu pago, pelo menos desta vez.' },
      ],
    },
  ],
}
