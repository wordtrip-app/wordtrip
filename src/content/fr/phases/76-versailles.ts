import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 76: Versailles. The court: kings, etiquette, flattery and revolution.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:26'].boss

export const phase76: Phase = {
  id: 'fr:b2:26',
  number: 76,
  cefr: 'B2',
  city: 'Versalhes',
  region: 'França',
  arrival: 'Tanto dourado que o micro-ônibus pede óculos escuros. São setecentos cômodos, dois mil anos de fofoca e uma marquesa que corrige a sua reverência antes de dizer bom dia.',
  senses: [
    s("s'incliner", 'verb', {
      definition: 'baisser la tête par respect ; aussi, accepter sa défaite',
      definitionPt: 'abaixar a cabeça por respeito; também, aceitar a derrota',
      translationPt: 'curvar-se', english: 'to bow', topics: ['actions'],
      examples: [
        x("On s'____, puis on cherche ses lunettes.", 'incline', 'A gente se curva, depois procura os óculos.'),
        x("Paris s'est ____ trois à un.", 'incliné', 'Paris perdeu por três a um.', 'pc'),
        x("Il refuse de s'____ devant un caniche.", 'incliner', 'Ele se recusa a se curvar diante de um poodle.', 'inf'),
      ],
      explanation: {
        lead: "Nos jornais esportivos, quem perde **s'incline**: derrota com elegância!",
        blocks: [
          block('Só o objeto', 'A torre de Pisa.', [
            ['une tour **inclinée**', 'uma torre inclinada'],
          ]),
        ],
      },
    }),
    s('flatter', 'verb', {
      definition: 'dire des compliments exagérés pour plaire',
      definitionPt: 'fazer elogios exagerados para agradar',
      translationPt: 'bajular, lisonjear', english: 'to flatter', topics: ['communication'],
      examples: [
        x('Il ____ la marquise, elle compte les adjectifs.', 'flatte', 'Ele bajula a marquesa, ela conta os adjetivos.'),
        x('Cette robe vous ____, la lumière aussi.', 'flatte', 'Este vestido a favorece, a luz também.'),
        x("On l'a trop ____, il ne passe plus la porte.", 'flatté', 'Bajularam demais, ele não passa mais pela porta.', 'pc'),
      ],
      explanation: {
        lead: "Também passar a mão num cavalo: **flatter l'encolure**. A ideia é a mesma!",
        blocks: [
          block('De resposta', 'Com um sorrisinho.', [
            ['je suis **flatté**', 'fico lisonjeado'],
          ]),
        ],
      },
    }),
    s('comploter', 'verb', {
      definition: "préparer en secret un plan contre quelqu'un",
      definitionPt: 'preparar em segredo um plano contra alguém',
      translationPt: 'conspirar, tramar', english: 'to plot', topics: ['actions'],
      examples: [
        x('Deux ducs ____ derrière un rideau trop court.', 'complotent', 'Dois duques conspiram atrás de uma cortina curta demais.'),
        x("Qu'est-ce que vous ____, les enfants ?", 'complotez', 'O que vocês estão tramando, crianças?'),
        x('Ils ont ____ pour une place à table.', 'comploté', 'Eles conspiraram por um lugar à mesa.', 'pc'),
      ],
      explanation: {
        lead: 'Quem vê isso em toda parte: **un complotiste**. A Terra dele é plana.',
        blocks: [
          block('A Terra plana', 'No almoço de família.', [
            ['mon oncle est **complotiste**', 'meu tio acredita em teorias da conspiração'],
          ]),
        ],
      },
    }),
    s('intriguer', 'verb', {
      definition: 'rendre curieux ; aussi, manœuvrer en secret',
      definitionPt: 'deixar curioso; também, manobrar em segredo',
      translationPt: 'intrigar', english: 'to intrigue', topics: ['feelings', 'actions'],
      examples: [
        x("Cette porte sans poignée m'____.", 'intrigue', 'Esta porta sem maçaneta me intriga.'),
        x('Elle a ____ dix ans pour un fauteuil.', 'intrigué', 'Ela fez intrigas por dez anos por uma poltrona.', 'pc'),
        x('Il aime ____ les gens avec une vieille clé.', 'intriguer', 'Ele gosta de intrigar as pessoas com uma chave velha.', 'inf'),
      ],
      explanation: {
        lead: 'Enredo do romance: **une intrigue**. Ela prende até o fim.',
        blocks: [
          block('O enredo', 'Sem contar o final!', [
            ["l'**intrigue** du film", 'o enredo do filme'],
          ]),
        ],
      },
    }),
    s('guillotiner', 'verb', {
      definition: 'couper la tête avec une machine',
      definitionPt: 'cortar a cabeça com uma máquina',
      translationPt: 'guilhotinar', english: 'to guillotine', topics: ['actions'],
      examples: [
        x('On a ____ le roi en janvier 1793.', 'guillotiné', 'O rei foi guilhotinado em janeiro de 1793.', 'pc'),
        x("Personne n'aime ____ avant midi.", 'guillotiner', 'Ninguém gosta de guilhotinar antes do meio-dia.', 'inf'),
        x("La machine de l'imprimeur ____ le papier.", 'guillotine', 'A máquina do gráfico guilhotina o papel.'),
      ],
      explanation: {
        lead: 'Doutor Guillotin era contra a pena de morte! Queria só que doesse menos. Que azar de nome.',
        blocks: [
          block('O papel', 'Hoje, só na gráfica.', [
            ['couper à la **guillotine**', 'cortar na guilhotina'],
          ]),
        ],
      },
    }),
    s('exiger', 'verb', {
      definition: 'demander avec force, sans accepter de refus',
      definitionPt: 'pedir com força, sem aceitar recusa',
      translationPt: 'exigir', english: 'to demand', topics: ['actions', 'communication'],
      examples: [
        x('La marquise ____ trois révérences et un biscuit.', 'exige', 'A marquesa exige três reverências e um biscoito.'),
        x('Il a ____ une table près de la cheminée.', 'exigé', 'Ele exigiu uma mesa perto da lareira.', 'pc'),
        x("On ne peut pas ____ d'un chat qu'il attende.", 'exiger', 'Não se pode exigir de um gato que espere.', 'inf'),
      ],
      explanation: {
        lead: "Pede subjuntivo: **j'exige que tu viennes**. Com **-g-**: **nous exigeons**.",
        blocks: [
          block('O subjuntivo', 'Dedo na mesa.', [
            ["j'exige que tu **sois** là", 'exijo que você esteja lá'],
          ]),
        ],
      },
    }),
    s('abdiquer', 'verb', {
      definition: 'quitter le pouvoir, pour un roi',
      definitionPt: 'deixar o poder, no caso de um rei',
      translationPt: 'abdicar', english: 'to abdicate', topics: ['actions'],
      examples: [
        x('Le roi ____ et ouvre une crêperie.', 'abdique', 'O rei abdica e abre uma creperia.'),
        x('Napoléon a ____ deux fois.', 'abdiqué', 'Napoleão abdicou duas vezes.', 'pc'),
        x("Papa refuse d'____ la télécommande.", 'abdiquer', 'O papai se recusa a abdicar do controle remoto.', 'inf'),
      ],
      explanation: {
        lead: "Também desistir, na fala nobre: **je n'abdique jamais**.",
        blocks: [
          block('Desistir', 'Mais simples.', [
            ["je n'**abandonne** pas", 'eu não desisto'],
          ]),
        ],
      },
    }),
    s('courtisan', 'noun', {
      definition: 'noble qui vivait près du roi pour lui plaire',
      definitionPt: 'nobre que vivia perto do rei para agradá-lo',
      translationPt: 'cortesão', english: 'courtier', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ rit avant la fin de la blague.', 'courtisan', 'O cortesão ri antes do fim da piada.'),
        x('Un ____ a acheté le droit de tenir la chemise.', 'courtisan', 'Um cortesão comprou o direito de segurar a camisa.', 'pc'),
        x('Dix mille ____, et si peu de toilettes.', 'courtisans', 'Dez mil cortesãos, e tão poucos banheiros.'),
      ],
      explanation: {
        lead: 'Verdade: disputava-se a honra de entregar a camisa ao rei! Feminino **courtisane** é outra coisa: amante paga.',
        blocks: [
          block('O verbo', 'Com flores.', [
            ['**courtiser** une dame', 'cortejar uma senhora'],
          ]),
        ],
      },
    }),
    s('révérence', 'noun', {
      definition: 'salut en pliant les genoux',
      definitionPt: 'cumprimento dobrando os joelhos',
      translationPt: 'reverência', english: 'curtsy, bow', gender: 'f', topics: ['greetings'],
      examples: [
        x('Plus bas, la ____, je vois encore vos yeux.', 'révérence', 'Mais baixa, a reverência, ainda estou vendo os seus olhos.'),
        x('Une ____ et un genou qui craque.', 'révérence', 'Uma reverência e um joelho que estala.'),
        x('Trois ____ pour traverser le salon.', 'révérences', 'Três reverências para atravessar o salão.'),
      ],
      explanation: {
        lead: '**Tirer sa révérence**: retirar-se com elegância... ou morrer.',
        blocks: [
          block('Sair de cena', 'Com classe.', [
            ['**tirer** sa révérence', 'sair de cena'],
          ]),
        ],
      },
    }),
    s('noblesse', 'noun', {
      definition: 'classe des ducs et des comtes',
      definitionPt: 'classe dos duques e condes',
      translationPt: 'nobreza', english: 'nobility', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ dormait debout, pour être vue.', 'noblesse', 'A nobreza dormia em pé, para ser vista.', 'im'),
        x("La ____ d'un geste ne s'achète pas.", 'noblesse', 'A nobreza de um gesto não se compra.'),
        x('Toute la ____ attend que le roi finisse sa soupe.', 'noblesse', 'Toda a nobreza espera o rei terminar a sopa.'),
      ],
      explanation: {
        lead: '**Noblesse oblige**: a nobreza obriga. Hoje se diz ao pagar a conta dos outros.',
        blocks: [
          block('Pagar a conta', 'Com um suspiro.', [
            ['**noblesse** oblige', 'posição tem as suas obrigações'],
          ]),
        ],
      },
    }),
    s('trône', 'noun', {
      definition: "siège d'un roi ; aussi, toilettes (humour)",
      definitionPt: 'assento de um rei; também, privada (humor)',
      translationPt: 'trono', english: 'throne', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ était en argent, puis il a fondu.', 'trône', 'O trono era de prata, depois derreteu.', 'im'),
        x('Papi est sur le ____, attends dix minutes.', 'trône', 'O vovô está no trono, espere dez minutos.'),
        x('Deux héritiers, un seul ____, trop de couteaux.', 'trône', 'Dois herdeiros, um só trono, facas demais.'),
      ],
      explanation: {
        lead: 'Luís XIV mandou derreter a mobília de prata para pagar as guerras!',
        blocks: [
          block('Humor de banheiro', 'Igual a nós.', [
            ['il est sur le **trône**', 'ele está no trono (no banheiro)'],
          ]),
        ],
      },
    }),
    s('sceptre', 'noun', {
      definition: "bâton décoré, signe du pouvoir d'un roi",
      definitionPt: 'bastão enfeitado, sinal do poder de um rei',
      translationPt: 'cetro', english: 'scepter', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Le ____ sert aussi à gratter le dos.', 'sceptre', 'O cetro serve também para coçar as costas.'),
        x('Un ____ en bois doré, dit le guide, déçu.', 'sceptre', 'Um cetro de madeira dourada, diz o guia, decepcionado.'),
        x('Deux ____ sur le tableau, un par main.', 'sceptres', 'Dois cetros no quadro, um em cada mão.'),
      ],
      explanation: {
        lead: '"Sc" soa "s": "séptr". Como **scène** e **science**.',
        blocks: [
          block('"sc" = "s"', 'Leia em voz alta.', [
            ['une **sc**ène de **sc**ience', 'uma cena de ciência'],
          ]),
        ],
      },
    }),
    s('monarchie', 'noun', {
      definition: 'système avec un roi ou une reine',
      definitionPt: 'sistema com um rei ou uma rainha',
      translationPt: 'monarquia', english: 'monarchy', gender: 'f', topics: ['people'],
      antonym: ['république', 'república'],
      examples: [
        x('La ____ a perdu la tête en 1793.', 'monarchie', 'A monarquia perdeu a cabeça em 1793.', 'pc'),
        x('Une ____ domestique : le chat règne.', 'monarchie', 'Uma monarquia doméstica: o gato reina.'),
        x("Les ____ d'Europe aiment les chapeaux.", 'monarchies', 'As monarquias da Europa gostam de chapéus.'),
      ],
      explanation: {
        lead: '"Ch" de chuva: "mo-nar-chi". Todos os sistemas em **-ie** são femininos: **démocratie** soa "-ci".',
        blocks: [
          block('-cratie', 'O poder de.', [
            ['la **démocratie**', 'a democracia'],
          ]),
        ],
      },
    }),
    s('république', 'noun', {
      definition: 'pays dirigé par un président élu',
      definitionPt: 'país dirigido por um presidente eleito',
      translationPt: 'república', english: 'republic', gender: 'f', topics: ['people'],
      antonym: ['monarchie', 'monarquia'],
      examples: [
        x('La ____ a cinq numéros et un drapeau.', 'République', 'A República tem cinco números e uma bandeira.'),
        x('Vive la ____ ! crie le perroquet du duc.', 'République', 'Viva a República! grita o papagaio do duque.'),
        x('Une ____ de douze habitants et un âne.', 'république', 'Uma república de doze habitantes e um jumento.'),
      ],
      explanation: {
        lead: 'A França está na **Cinquième République**, desde 1958. O rosto dela: **Marianne**.',
        blocks: [
          block('O rosto', 'Nos selos e nas prefeituras.', [
            ['**Marianne** et son bonnet rouge', 'Marianne e o seu barrete vermelho'],
          ]),
        ],
      },
    }),
    s('brioche', 'noun', {
      definition: 'pain sucré au beurre ; aussi, petit ventre rond (familier)',
      definitionPt: 'pão doce com manteiga; também, barriguinha redonda (informal)',
      translationPt: 'brioche, barriguinha', english: 'brioche', gender: 'f', topics: ['food'],
      examples: [
        x('Une ____ tiède, et la révolution attendra.', 'brioche', 'Um brioche morno, e a revolução pode esperar.'),
        x('Il prend de la ____ depuis son mariage.', 'brioche', 'Ele está criando barriga desde o casamento.'),
        x('Des ____ à la cour, du pain rare en ville.', 'brioches', 'Brioches na corte, pão raro na cidade.'),
      ],
      explanation: {
        lead: "**Qu'ils mangent de la brioche !** Maria Antonieta nunca disse isso. Fake news de 1789!",
        blocks: [
          block('A barriguinha', 'Com carinho.', [
            ['prendre de la **brioche**', 'criar barriga'],
          ]),
        ],
      },
    }),
    s('poudre', 'noun', {
      definition: 'matière en grains très fins',
      definitionPt: 'matéria em grãos muito finos',
      translationPt: 'pó, pólvora', english: 'powder', gender: 'f', topics: ['clothes', 'descriptions'],
      examples: [
        x("La ____ des perruques fait éternuer l'orchestre.", 'poudre', 'O pó das perucas faz a orquestra espirrar.'),
        x('Un baril de ____ et une allumette : non.', 'poudre', 'Um barril de pólvora e um fósforo: não.'),
        x('Des ____ blanches pour cacher les boutons.', 'poudres', 'Pós brancos para esconder as espinhas.'),
      ],
      explanation: {
        lead: "Quarta aparição! **Aux yeux**, **d'escampette**, **ne pas avoir inventé la poudre**... Agora só ela.",
        blocks: [
          block('Rumor rápido', 'Como um rastilho.', [
            ['comme une traînée de **poudre**', 'como rastilho de pólvora'],
          ]),
        ],
      },
    }),
    s('corset', 'noun', {
      definition: 'sous-vêtement très serré à la taille',
      definitionPt: 'roupa de baixo muito apertada na cintura',
      translationPt: 'espartilho', english: 'corset', gender: 'm', topics: ['clothes'],
      examples: [
        x('Dans ce ____, je ris par petits morceaux.', 'corset', 'Neste espartilho, eu rio aos pedacinhos.'),
        x('Son ____ a craqué au dessert.', 'corset', 'O espartilho dela estourou na sobremesa.', 'pc'),
        x("Les ____ faisaient s'évanouir tout le salon.", 'corsets', 'Os espartilhos faziam o salão inteiro desmaiar.', 'im'),
      ],
      explanation: {
        lead: 'De **corps**, corpo. Coco Chanel jogou fora. Obrigado, Coco!',
        blocks: [
          block('Hoje', 'Só um risco: rir.', [
            ['une ceinture trop **serrée**', 'um cinto apertado demais'],
          ]),
        ],
      },
    }),
    s('dorure', 'noun', {
      definition: "fine couche d'or sur un objet",
      definitionPt: 'fina camada de ouro num objeto',
      translationPt: 'douração, dourado', english: 'gilding', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ part, le bois apparaît.', 'dorure', 'O dourado sai, a madeira aparece.'),
        x("Trop de ____, j'ai mal aux yeux.", 'dorures', 'Dourado demais, estou com dor nos olhos.'),
        x('Un œuf battu pour la ____ de la brioche.', 'dorure', 'Um ovo batido para dourar o brioche.'),
      ],
      explanation: {
        lead: 'Na padaria também se doura: com gema! **Dorer** ao sol é bronzear.',
        blocks: [
          block('Ao sol', 'Na Promenade.', [
            ['se faire **dorer** au soleil', 'torrar no sol'],
          ]),
        ],
      },
    }),
    s('jardinier', 'noun', {
      definition: "personne qui s'occupe des plantes d'un parc",
      definitionPt: 'pessoa que cuida das plantas de um parque',
      translationPt: 'jardineiro', english: 'gardener', gender: 'm', topics: ['work', 'nature'],
      examples: [
        x('Le ____ taille un cône, pas un rêve.', 'jardinier', 'O jardineiro poda um cone, não um sonho.'),
        x('Une ____ parle aux roses et insulte les limaces.', 'jardinière', 'Uma jardineira fala com as rosas e xinga as lesmas.'),
        x('Les ____ du roi changeaient les fleurs la nuit.', 'jardiniers', 'Os jardineiros do rei trocavam as flores à noite.', 'im'),
      ],
      explanation: {
        lead: 'O gênio daqui: Le Nôtre. Prato: **une jardinière de légumes**.',
        blocks: [
          block('O prato', 'Verdura em cubinhos.', [
            ['une **jardinière** de légumes', 'legumes salteados'],
          ]),
        ],
      },
    }),
    s('haie', 'noun', {
      definition: 'mur de plantes ; aussi, obstacle de course',
      definitionPt: 'muro de plantas; também, obstáculo de corrida',
      translationPt: 'cerca viva, barreira', english: 'hedge, hurdle', gender: 'f', topics: ['nature', 'sports'],
      examples: [
        x("Derrière la ____, quelqu'un dit du mal de vous.", 'haie', 'Atrás da cerca viva, alguém fala mal da senhora.'),
        x("Une ____ d'honneur pour les mariés trempés.", 'haie', 'Uma guarda de honra para os noivos encharcados.'),
        x('Le cent dix mètres ____, avec une perruque !', 'haies', 'Os cento e dez metros com barreiras, de peruca!'),
      ],
      explanation: {
        lead: '"H" aspirado, soa "é". Só a letra e o contexto a separam de **est**.',
        blocks: [
          block('Honra', 'Espadas cruzadas.', [
            ["une **haie** d'honneur", 'um corredor de honra'],
          ]),
        ],
      },
    }),
    s('orangerie', 'noun', {
      definition: "bâtiment où l'on garde les arbres fruitiers l'hiver",
      definitionPt: 'construção onde se guardam as árvores frutíferas no inverno',
      translationPt: 'estufa de laranjeiras', english: 'orangery', gender: 'f', topics: ['home', 'nature'],
      examples: [
        x("L'____ sent Noël en plein février.", 'orangerie', 'A estufa cheira a Natal em pleno fevereiro.'),
        x("Mille arbres en pot passent l'hiver à l'____.", 'orangerie', 'Mil árvores em vasos passam o inverno na estufa.'),
        x('Des bals se donnaient dans les ____.', 'orangeries', 'Davam-se bailes nas estufas.', 'im'),
      ],
      explanation: {
        lead: "Em Paris, no **musée de l'Orangerie** moram as ninfeias gigantes de Monet.",
        blocks: [
          block('Em Paris', 'Sente-se no meio da sala.', [
            ['les **Nymphéas** de Monet', 'as Ninfeias de Monet'],
          ]),
        ],
      },
    }),
    s('guillotine', 'noun', {
      definition: 'machine de la Révolution qui coupait les têtes',
      definitionPt: 'máquina da Revolução que cortava cabeças',
      translationPt: 'guilhotina', english: 'guillotine', gender: 'f', topics: ['people'],
      examples: [
        x("La ____ a travaillé jusqu'en 1977.", 'guillotine', 'A guilhotina trabalhou até 1977.', 'pc'),
        x('Une fenêtre à ____ : attention aux doigts.', 'guillotine', 'Uma janela de guilhotina: cuidado com os dedos.'),
        x('Des ____ miniatures vendues comme jouets, si !', 'guillotines', 'Guilhotinas em miniatura vendidas como brinquedo, sim!'),
      ],
      explanation: {
        lead: '1977, mesmo ano do primeiro **Star Wars**! A pena de morte acabou em 1981.',
        blocks: [
          block('O apelido', 'Humor da época.', [
            ['le rasoir **national**', 'a navalha nacional'],
          ]),
        ],
      },
    }),
    s('flatterie', 'noun', {
      definition: 'compliment exagéré pour obtenir quelque chose',
      definitionPt: 'elogio exagerado para conseguir algo',
      translationPt: 'bajulação', english: 'flattery', gender: 'f', topics: ['communication'],
      examples: [
        x('La ____ ouvre les portes et ferme les yeux.', 'flatterie', 'A bajulação abre as portas e fecha os olhos.'),
        x('Pas de ____, madame, juste la vérité : vous brillez.', 'flatterie', 'Nada de bajulação, senhora, só a verdade: a senhora brilha.'),
        x("Ses ____ sentent la demande d'argent.", 'flatteries', 'As bajulações dele cheiram a pedido de dinheiro.'),
      ],
      explanation: {
        lead: 'A raposa ao corvo de La Fontaine: "todo adulador vive à custa de quem o escuta".',
        blocks: [
          block('O corvo', 'Adeus, queijo.', [
            ['le **corbeau** et le renard', 'o corvo e a raposa'],
          ]),
        ],
      },
    }),
    s('hypocrite', 'adjective', {
      definition: 'qui cache ses vrais sentiments',
      definitionPt: 'que esconde os seus verdadeiros sentimentos',
      translationPt: 'hipócrita', english: 'hypocritical', topics: ['people', 'descriptions'],
      antonym: ['sincère', 'sincero'],
      examples: [
        x('Un sourire ____, avec toutes les dents.', 'hypocrite', 'Um sorriso hipócrita, com todos os dentes.'),
        x('Une lettre ____ de quatre pages.', 'hypocrite', 'Uma carta hipócrita de quatro páginas.'),
        x('Des larmes ____ devant le testament.', 'hypocrites', 'Lágrimas hipócritas diante do testamento.'),
      ],
      explanation: {
        lead: 'Em grego, era simplesmente "ator". O personagem: **Tartuffe**, de Molière.',
        blocks: [
          block('O personagem', 'Molière teve problemas por ele.', [
            ['quel **tartuffe** !', 'que hipócrita!'],
          ]),
        ],
      },
    }),
    s('absolu', 'adjective', {
      definition: 'total, sans aucune limite',
      definitionPt: 'total, sem nenhum limite',
      translationPt: 'absoluto', english: 'absolute', topics: ['descriptions'],
      antonym: ['relatif', 'relativo'],
      examples: [
        x('Un roi ____, sauf devant sa mère.', 'absolu', 'Um rei absoluto, exceto diante da mãe.'),
        x('Un silence ____, puis un petit rot.', 'absolu', 'Um silêncio absoluto, depois um arrotinho.'),
        x('La priorité ____ : le goûter.', 'absolue', 'A prioridade absoluta: o lanche da tarde.'),
      ],
      explanation: {
        lead: "Luís XIV: **l'État, c'est moi !** Também ele nunca disse. Mas pensava.",
        blocks: [
          block('A frase', 'Peito estufado.', [
            ["l'**État**, c'est moi !", 'o Estado sou eu!'],
          ]),
        ],
      },
    }),
    s('arrogant', 'adjective', {
      definition: "qui montre qu'il se croit supérieur",
      definitionPt: 'que mostra que se acha superior',
      translationPt: 'arrogante', english: 'arrogant', topics: ['people', 'descriptions'],
      antonym: ['humble', 'humilde'],
      examples: [
        x('Un comte ____ demande sa chaise au mur.', 'arrogant', 'Um conde arrogante pede a cadeira à parede.'),
        x('Sa réponse ____ a coûté un château.', 'arrogante', 'A resposta arrogante dele custou um castelo.', 'pc'),
        x("Des paons ____ occupent l'escalier.", 'arrogants', 'Pavões arrogantes ocupam a escadaria.'),
      ],
      explanation: {
        lead: 'Irmão de **prétentieux**, de Chambord. Na gíria: **il se la pète**!',
        blocks: [
          block('Gíria', 'Óculos escuros à noite.', [
            ['il se la **pète** !', 'ele se acha!'],
          ]),
        ],
      },
    }),
    s('capricieux', 'adjective', {
      definition: "qui change d'envie tout le temps",
      definitionPt: 'que muda de vontade o tempo todo',
      translationPt: 'caprichoso, birrento', english: 'temperamental', topics: ['people', 'descriptions'],
      antonym: ['stable', 'estável'],
      examples: [
        x('Un prince ____ veut de la neige en juillet.', 'capricieux', 'Um príncipe caprichoso quer neve em julho.'),
        x('Une fontaine ____ : elle arrose les ministres.', 'capricieuse', 'Uma fonte caprichosa: ela molha os ministros.'),
        x('Des ascenseurs ____ depuis 1920.', 'capricieux', 'Elevadores temperamentais desde 1920.'),
      ],
      explanation: {
        lead: 'Falso amigo: caprichoso em português pode ser cuidadoso, que é **soigneux**!',
        blocks: [
          block('Cuidadoso', 'O elogio certo.', [
            ['un travail **soigné**', 'um trabalho caprichado'],
          ]),
        ],
      },
    }),
    s('ingrat', 'adjective', {
      definition: 'qui ne dit jamais merci ; aussi, pénible',
      definitionPt: 'que nunca agradece; também, penoso',
      translationPt: 'ingrato', english: 'ungrateful', topics: ['people', 'descriptions'],
      antonym: ['reconnaissant', 'grato'],
      examples: [
        x('Un neveu ____ revend les pulls tricotés.', 'ingrat', 'Um sobrinho ingrato revende os suéteres tricotados.'),
        x('Une tâche ____ : cirer 357 miroirs.', 'ingrate', 'Uma tarefa ingrata: polir 357 espelhos.'),
        x('Des chats ____, et pourtant aimés.', 'ingrats', 'Gatos ingratos, e mesmo assim amados.'),
      ],
      explanation: {
        lead: "A adolescência, com espinhas e tudo: **l'âge ingrat**.",
        blocks: [
          block('Treze anos', 'Porta batendo.', [
            ["l'âge **ingrat**", 'a idade ingrata'],
          ]),
        ],
      },
    }),
    s('souverain', 'noun', {
      definition: "roi ou reine d'un pays",
      definitionPt: 'rei ou rainha de um país',
      translationPt: 'soberano', english: 'sovereign', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ se lève devant cent personnes.', 'souverain', 'O soberano se levanta diante de cem pessoas.'),
        x('Une ____ sans royaume mais avec un chien.', 'souveraine', 'Uma soberana sem reino, mas com um cachorro.'),
        x("Les ____ s'écrivaient « mon frère ».", 'souverains', 'Os soberanos se escreviam "meu irmão".', 'im'),
      ],
      explanation: {
        lead: 'Adjetivo também: **un mépris souverain**, desprezo do alto do trono.',
        blocks: [
          block('O dinheiro também', 'O fundo do país.', [
            ['un fonds **souverain**', 'um fundo soberano'],
          ]),
        ],
      },
    }),
    s('complot', 'noun', {
      definition: "plan secret contre quelqu'un",
      definitionPt: 'plano secreto contra alguém',
      translationPt: 'complô, conspiração', english: 'conspiracy', gender: 'm', topics: ['actions'],
      examples: [
        x('Le ____ a échoué : tout le monde bavardait.', 'complot', 'O complô fracassou: todo mundo tagarelava.', 'pc'),
        x('Un ____ pour voler la dernière part.', 'complot', 'Um complô para roubar o último pedaço.'),
        x('Il voit des ____ dans son horoscope.', 'complots', 'Ele vê conspirações no horóscopo.'),
      ],
      explanation: {
        lead: 'A palavra vem de "multidão apertada". Teoria: **la théorie du complot**.',
        blocks: [
          block('Do tio', 'A Lua era um estúdio.', [
            ['la **théorie** du complot', 'a teoria da conspiração'],
          ]),
        ],
      },
    }),
    s('règne', 'noun', {
      definition: 'période où un roi gouverne',
      definitionPt: 'período em que um rei governa',
      translationPt: 'reinado, reino', english: 'reign', gender: 'm', topics: ['time'],
      examples: [
        x('Un ____ de soixante-douze ans, et douze bains.', 'règne', 'Um reinado de setenta e dois anos, e doze banhos.'),
        x('Sous son ____, on mangeait froid.', 'règne', 'No reinado dele, comia-se frio.', 'im'),
        x('Le ____ animal et ses petits rois à moustaches.', 'règne', 'O reino animal e os seus reizinhos de bigode.'),
      ],
      explanation: {
        lead: 'O tempo é **le règne**; o território, **le royaume**. Luís XIV: recorde da Europa!',
        blocks: [
          block('O território', 'De conto de fadas.', [
            ['un petit **royaume**', 'um pequeno reino'],
          ]),
        ],
      },
    }),
    s('privilégié', 'adjective', {
      definition: "qui a des avantages que les autres n'ont pas",
      definitionPt: 'que tem vantagens que os outros não têm',
      translationPt: 'privilegiado', english: 'privileged', topics: ['people', 'descriptions'],
      examples: [
        x('Un endroit ____ : à côté du radiateur.', 'privilégié', 'Um lugar privilegiado: ao lado do aquecedor.'),
        x('Une classe ____ qui ne payait rien.', 'privilégiée', 'Uma classe privilegiada que não pagava nada.', 'im'),
        x('Quelques ____ voyaient le roi en pantoufles.', 'privilégiés', 'Alguns privilegiados viam o rei de pantufas.', 'im'),
      ],
      explanation: {
        lead: 'Escreve-se com dois "i" e nenhum "e" no meio, como em português: pri-vi-lé.',
        blocks: [
          block('Hoje', 'Contando a sorte.', [
            ['je me sens **privilégié**', 'eu me sinto privilegiado'],
          ]),
        ],
      },
    }),
    s('Majesté', 'noun', {
      definition: 'titre pour parler à un roi ou à une reine',
      definitionPt: 'título para falar com um rei ou uma rainha',
      translationPt: 'Majestade', english: 'Majesty', gender: 'f', topics: ['greetings'],
      examples: [
        x('Votre ____ a un peu de sauce au menton.', 'Majesté', 'Vossa Majestade está com um pouco de molho no queixo.'),
        x('Sa ____ le Chat ne reçoit pas le matin.', 'Majesté', 'Sua Majestade, o Gato, não recebe de manhã.'),
        x('Leurs ____ ont oublié les billets.', 'Majestés', 'Suas Majestades esqueceram os ingressos.', 'pc'),
      ],
      explanation: {
        lead: 'Verbo na terceira pessoa: **Votre Majesté est servie**. E é feminino até para o rei.',
        blocks: [
          block('Ao rei', 'Coma antes que esfrie.', [
            ['Votre **Majesté** est servie', 'o jantar está servido, Majestade'],
          ]),
        ],
      },
    }),
    s('comte', 'noun', {
      definition: 'homme noble, au-dessus du vicomte',
      definitionPt: 'homem nobre, acima do visconde',
      translationPt: 'conde', english: 'count', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ danse comme une armoire.', 'comte', 'O conde dança como um armário.'),
        x('Un ____ ruiné vend ses fourchettes une à une.', 'comte', 'Um conde arruinado vende os garfos um por um.'),
        x('Les ____ arrivent avant les comptes à payer.', 'comtes', 'Os condes chegam antes das contas a pagar.'),
      ],
      explanation: {
        lead: 'Três com o mesmo som: **comte**, conde; **compte**, conta; **conte**, conto!',
        blocks: [
          block('Trio', 'Escolha pela frase.', [
            ['le **comte** fait ses **comptes**', 'o conde faz as suas contas'],
          ]),
        ],
      },
    }),
    s('duc', 'noun', {
      definition: 'noble le plus important après le prince',
      definitionPt: 'nobre mais importante depois do príncipe',
      translationPt: 'duque', english: 'duke', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ passe avant, son ventre aussi.', 'duc', 'O duque passa na frente, a barriga também.'),
        x("Un ____ s'est battu pour un tabouret.", 'duc', 'Um duque brigou por um banquinho.', 'pc'),
        x('Deux ____ dans un carrosse, trop de plumes.', 'ducs', 'Dois duques numa carruagem, penas demais.'),
      ],
      explanation: {
        lead: 'Verdade: sentar num banquinho diante da rainha era privilégio de duquesa! O pássaro **grand-duc** você já viu.',
        blocks: [
          block('O pássaro', 'Orelhas de duque.', [
            ['le **hibou** grand-duc', 'o corujão'],
          ]),
        ],
      },
    }),
    s('marquis', 'noun', {
      definition: 'noble entre le duc et le comte',
      definitionPt: 'nobre entre o duque e o conde',
      translationPt: 'marquês', english: 'marquis', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ a perdu son château aux dés.', 'marquis', 'O marquês perdeu o castelo nos dados.', 'pc'),
        x('Un faux ____, de vraies dettes.', 'marquis', 'Um falso marquês, dívidas verdadeiras.'),
        x('Trois ____ ridicules chez Molière.', 'marquis', 'Três marqueses ridículos em Molière.'),
      ],
      explanation: {
        lead: 'O feminino, **la marquise**, é também a marquise do prédio, contra a chuva!',
        blocks: [
          block('Contra a chuva', 'No ponto de ônibus.', [
            ["s'abriter sous la **marquise**", 'abrigar-se debaixo da marquise'],
          ]),
        ],
      },
    }),
    s('baron', 'noun', {
      definition: 'noble sous le vicomte ; aussi, homme puissant',
      definitionPt: 'nobre abaixo do visconde; também, homem poderoso',
      translationPt: 'barão', english: 'baron', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ tousse avant chaque mensonge.', 'baron', 'O barão tosse antes de cada mentira.'),
        x('Un ____ de la presse et ses trois téléphones.', 'baron', 'Um barão da imprensa e os seus três telefones.'),
        x("Les ____ s'assoient au bout de la table.", 'barons', 'Os barões se sentam na ponta da mesa.'),
      ],
      explanation: {
        lead: 'Um você conhece, o de nariz fino de Bordeaux. Feminino: **la baronne**.',
        blocks: [
          block('O feminino', 'Dois "n".', [
            ['une vieille **baronne**', 'uma velha baronesa'],
          ]),
        ],
      },
    }),
    s('favorite', 'noun', {
      definition: 'femme préférée du roi',
      definitionPt: 'mulher preferida do rei',
      translationPt: 'favorita', english: 'favorite, royal mistress', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ choisit les ministres et les rideaux.', 'favorite', 'A favorita escolhe os ministros e as cortinas.'),
        x("Une ____ tombée en disgrâce, à cause d'une soupe.", 'favorite', 'Uma favorita caída em desgraça, por causa de uma sopa.'),
        x('Les ____ avaient leur propre escalier.', 'favorites', 'As favoritas tinham a sua própria escada.', 'im'),
      ],
      explanation: {
        lead: 'A mais famosa: Madame de Pompadour, a do dilúvio. No esporte: **le favori**, **la favorite**.',
        blocks: [
          block('No esporte', 'Aposte nela.', [
            ['elle est **favorite** de la course', 'ela é a favorita da corrida'],
          ]),
        ],
      },
    }),
    s('exiler', 'verb', {
      definition: "obliger quelqu'un à quitter son pays",
      definitionPt: 'obrigar alguém a deixar o seu país',
      translationPt: 'exilar', english: 'to exile', topics: ['actions'],
      examples: [
        x("Le roi l'____ à la campagne, sans perruque.", 'exile', 'O rei o exila no campo, sem peruca.'),
        x("Victor Hugo s'est ____ sur une île.", 'exilé', 'Victor Hugo se exilou numa ilha.', 'pc'),
        x("On va t'____ au bout de la table.", 'exiler', 'Vamos exilar você na ponta da mesa.', 'inf'),
      ],
      explanation: {
        lead: 'O nome: **l\'exil**, com "l" pronunciado. Castigo real: viver longe de Versalhes!',
        blocks: [
          block('O nome', 'Dezenove anos, para Hugo.', [
            ['vivre en **exil**', 'viver no exílio'],
          ]),
        ],
      },
    }),
    s('barricade', 'noun', {
      definition: 'mur fait de pavés et de meubles pour bloquer une rue',
      definitionPt: 'muro feito de paralelepípedos e móveis para bloquear uma rua',
      translationPt: 'barricada', english: 'barricade', gender: 'f', topics: ['places', 'actions'],
      examples: [
        x("Une ____ de matelas, et personne n'ose sauter.", 'barricade', 'Uma barricada de colchões, e ninguém ousa pular.'),
        x('Gavroche chante sur la ____.', 'barricade', 'Gavroche canta em cima da barricada.'),
        x('Des ____ en 1830, en 1848, en 1968.', 'barricades', 'Barricadas em 1830, em 1848, em 1968.'),
      ],
      explanation: {
        lead: 'Eram barricas cheias de terra: **barriques**, as do barão! Esporte parisiense.',
        blocks: [
          block('De lado oposto', 'Uma questão, dois campos.', [
            ["de l'autre côté de la **barricade**", 'do outro lado da trincheira'],
          ]),
        ],
      },
    }),
    s('constitution', 'noun', {
      definition: "texte des lois principales d'un pays ; aussi, force du corps",
      definitionPt: 'texto das leis principais de um país; também, força do corpo',
      translationPt: 'constituição', english: 'constitution', gender: 'f', topics: ['people', 'health'],
      examples: [
        x('La ____ tient dans une poche de manteau.', 'Constitution', 'A Constituição cabe num bolso de casaco.'),
        x('Une ____ de fer, malgré les éclairs.', 'constitution', 'Uma constituição de ferro, apesar das bombas de chocolate.'),
        x('On a changé de ____ quinze fois environ.', 'constitution', 'A gente mudou de constituição umas quinze vezes.', 'pc'),
      ],
      explanation: {
        lead: 'Francês brinca com isso: na biblioteca, ela fica com as revistas, porque muda toda hora!',
        blocks: [
          block('A piada', 'Estante das revistas.', [
            ['une nouvelle **constitution** ?', 'mais uma constituição?'],
          ]),
        ],
      },
    }),
    s('décret', 'noun', {
      definition: "décision officielle d'un gouvernement",
      definitionPt: 'decisão oficial de um governo',
      translationPt: 'decreto', english: 'decree', gender: 'm', topics: ['work'],
      examples: [
        x('Par ____, la sieste devient obligatoire.', 'décret', 'Por decreto, a soneca se torna obrigatória.'),
        x('Un ____ sur la longueur des plumes.', 'décret', 'Um decreto sobre o comprimento das penas.'),
        x('Les ____ pleuvent, personne ne les lit.', 'décrets', 'Os decretos chovem, ninguém lê.'),
      ],
      explanation: {
        lead: 'Decidir sozinho: **décréter**. "Decretou que não gosta de peixe": **il a décrété...**',
        blocks: [
          block('Em casa', 'Aos três anos.', [
            ["il a **décrété** qu'il n'aimait plus la soupe", 'ele decretou que não gosta mais de sopa'],
          ]),
        ],
      },
    }),
    s('décapiter', 'verb', {
      definition: "couper la tête de quelqu'un",
      definitionPt: 'cortar a cabeça de alguém',
      translationPt: 'decapitar', english: 'to behead', topics: ['actions'],
      examples: [
        x('La Révolution ____, puis elle débat.', 'décapite', 'A Revolução decapita, depois debate.'),
        x('Un enfant a ____ le bonhomme de neige.', 'décapité', 'Uma criança decapitou o boneco de neve.', 'pc'),
        x('Le jardinier vient ____ les tulipes fanées.', 'décapiter', 'O jardineiro vem decapitar as tulipas murchas.', 'inf'),
      ],
      explanation: {
        lead: 'Tem **caput**, cabeça em latim, a mesma de **capital** e **capitaine**.',
        blocks: [
          block('A família da cabeça', 'Quem está no topo.', [
            ['la **capitale** et le **capitaine**', 'a capital e o capitão'],
          ]),
        ],
      },
    }),
    s('convoiter', 'verb', {
      definition: 'désirer très fort ce qui est à un autre',
      definitionPt: 'desejar muito o que é de outro',
      translationPt: 'cobiçar', english: 'to covet', topics: ['feelings'],
      examples: [
        x('Tout le monde ____ ce fauteuil.', 'convoite', 'Todo mundo cobiça essa poltrona.'),
        x('Il a ____ ma place dès le premier jour.', 'convoité', 'Ele cobiçou o meu lugar desde o primeiro dia.', 'pc'),
        x('Tu ne vas pas ____ la brioche du voisin.', 'convoiter', 'Você não vai cobiçar o brioche do vizinho.', 'inf'),
      ],
      explanation: {
        lead: 'O nome: **la convoitise**. É assunto de dois dos dez mandamentos.',
        blocks: [
          block('O nome', 'Olhos na vitrine.', [
            ['un regard de **convoitise**', 'um olhar de cobiça'],
          ]),
        ],
      },
    }),
    s('protocole', 'noun', {
      definition: "règles d'une cérémonie officielle",
      definitionPt: 'regras de uma cerimônia oficial',
      translationPt: 'protocolo', english: 'protocol', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ interdit de rire avant le roi.', 'protocole', 'O protocolo proíbe rir antes do rei.'),
        x("Au diable le ____, j'enlève mes chaussures !", 'protocole', 'Ao diabo com o protocolo, vou tirar os sapatos!'),
        x('Selon le ____, le chien passe troisième.', 'protocole', 'Segundo o protocolo, o cachorro passa em terceiro.'),
      ],
      explanation: {
        lead: 'Na repartição, protocolo de entrega é **un accusé de réception**.',
        blocks: [
          block('Na repartição', 'Guarde o papelzinho.', [
            ['un **accusé** de réception', 'um protocolo de recebimento'],
          ]),
        ],
      },
    }),
    s('comtesse', 'noun', {
      definition: "femme noble, épouse d'un comte",
      definitionPt: 'mulher nobre, esposa de um conde',
      translationPt: 'condessa', english: 'countess', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ cache des chocolats dans son éventail.', 'comtesse', 'A condessa esconde chocolates no leque.'),
        x('Une ____ pieds nus dans la fontaine.', 'comtesse', 'Uma condessa descalça na fonte.'),
        x('Deux ____ avec la même robe : la guerre.', 'comtesses', 'Duas condessas com o mesmo vestido: a guerra.'),
      ],
      explanation: {
        lead: '**-esse** para nobres: **princesse**, **duchesse**. E para animais: **tigresse**!',
        blocks: [
          block('-esse', 'Coroa ou garras.', [
            ['une **duchesse** et une **tigresse**', 'uma duquesa e uma tigresa'],
          ]),
        ],
      },
    }),
    s('faveur', 'noun', {
      definition: "service qu'on accorde à quelqu'un",
      definitionPt: 'coisa boa que se concede a alguém',
      translationPt: 'favor, graça', english: 'favor', gender: 'f', topics: ['communication'],
      examples: [
        x('Une ____, marquise : cachez-moi du duc !', 'faveur', 'Um favor, marquesa: me esconda do duque!'),
        x('Le score est en ____ des bleus.', 'faveur', 'O placar está a favor dos azuis.'),
        x('Ses ____ coûtent cher et ne durent pas.', 'faveurs', 'Os favores dele custam caro e não duram.'),
      ],
      explanation: {
        lead: 'No dia a dia, um favor é **un service**: **tu peux me rendre un service ?**',
        blocks: [
          block('No dia a dia', 'A pergunta certa.', [
            ['tu peux me rendre un **service** ?', 'pode me fazer um favor?'],
          ]),
        ],
      },
    }),
    s('sacre', 'noun', {
      definition: "cérémonie où l'on couronne un roi",
      definitionPt: 'cerimônia em que se coroa um rei',
      translationPt: 'sagração, coroação', english: 'coronation', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ a duré six heures, la couronne pesait.', 'sacre', 'A sagração durou seis horas, a coroa pesava.', 'pc'),
        x('Au ____, Napoléon a pris la couronne lui-même.', 'sacre', 'Na sagração, Napoleão pegou a coroa ele mesmo.', 'pc'),
        x('Le ____ du printemps a fini en bagarre.', 'Sacre', 'A Sagração da Primavera acabou em briga.', 'pc'),
      ],
      explanation: {
        lead: 'Era em Reims, de óleo sagrado. No Quebec, **un sacre** é um palavrão de igreja: **tabarnak !**',
        blocks: [
          block('No Quebec', 'Não repita para o padre.', [
            ['**tabarnak** !', '(palavrão quebequense)'],
          ]),
        ],
      },
    }),
    s('domination', 'noun', {
      definition: 'pouvoir total sur les autres',
      definitionPt: 'poder total sobre os outros',
      translationPt: 'dominação, domínio', english: 'domination', gender: 'f', topics: ['actions'],
      examples: [
        x('La ____ du chat sur la maison est complète.', 'domination', 'O domínio do gato sobre a casa é completo.'),
        x('Une ____ totale au babyfoot.', 'domination', 'Um domínio total no pebolim.'),
        x('Sous la ____ romaine, on avait des bains chauds.', 'domination', 'Sob o domínio romano, a gente tinha banhos quentes.', 'im'),
      ],
      explanation: {
        lead: 'No esporte: **dominer le match**. O jogo **les dominos** vem da capa dos padres!',
        blocks: [
          block('No esporte', 'Setenta por cento de posse.', [
            ['**dominer** le match', 'dominar o jogo'],
          ]),
        ],
      },
    }),
    s('élite', 'noun', {
      definition: 'petit groupe des meilleurs ou des plus puissants',
      definitionPt: 'pequeno grupo dos melhores ou mais poderosos',
      translationPt: 'elite', english: 'elite', gender: 'f', topics: ['people'],
      examples: [
        x("L'____ boit le café, le petit doigt en l'air.", 'élite', 'A elite toma café com o dedinho levantado.'),
        x("Un tireur d'____ à la fête foraine.", 'élite', 'Um atirador de elite no parque de diversões.'),
        x('Les ____ prennent rarement le bus, dommage.', 'élites', 'As elites raramente pegam ônibus, que pena.'),
      ],
      explanation: {
        lead: 'De **élire**, eleger: os escolhidos. O mesmo pai de **élu** e **élection**.',
        blocks: [
          block('Escolhidos', 'Pelo voto, desta vez.', [
            ['les **élus** de la ville', 'os eleitos da cidade'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p("Changer son fusil d'épaule", {
      definition: "changer d'avis ou de méthode",
      definitionPt: 'Plano A falhou. Ele nem piscou.',
      translationPt: 'mudar de estratégia', english: 'To change tack', topics: ['actions'],
      example: { text: "La flatterie ne marche pas, il faut changer son ____ d'épaule.", answer: 'fusil', wrong: ['fusils', 'fusée', 'profil'], pt: 'A bajulação não funciona, é preciso mudar de estratégia.' },
      explanation: {
        lead: 'Muda o ombro, não a arma. Você, com sotaque ruim, sorria.',
        blocks: [
          block('A cobertura', 'Outra arma, na cozinha.', [
            ['un **fusil** à couteaux', 'um afiador de facas'],
          ]),
        ],
      },
    }),
    p('Faire courbette', {
      definition: 'se montrer trop poli pour plaire à un supérieur',
      definitionPt: 'Ele se dobra tanto que perde a peruca.',
      translationPt: 'puxar o saco', english: 'To bow and scrape', topics: ['people', 'greetings'],
      example: { text: 'Le comte a fait ____ devant le chien du roi.', answer: 'courbette', wrong: ['courbe', 'corvette', 'couchette'], pt: 'O conde puxou o saco do cachorro do rei.' },
      explanation: {
        lead: 'Curva de cavalo, depois de cortesão. Entre jovens, **un lèche-bottes**!',
        blocks: [
          block('Lambe-botas', 'Todo escritório tem.', [
            ['quel **lèche**-bottes !', 'que puxa-saco!'],
          ]),
        ],
      },
    }),
    p('Avoir la cote', {
      definition: 'être très apprécié en ce moment (familier)',
      definitionPt: 'Todos querem sentar ao lado dela hoje.',
      translationPt: 'estar em alta', english: 'To be popular', topics: ['people'],
      example: { text: 'Souris au bon moment et tu vas avoir la ____.', answer: 'cote', wrong: ['côte', 'cotes', 'code'], pt: 'Sorria na hora certa e você vai ficar em alta.' },
      explanation: {
        lead: 'Da Bolsa: cotação alta! Sem chapéu: **la côte**, com ele, é costa e costela.',
        blocks: [
          block('A costela', 'Com chapéu.', [
            ['une **côte** de bœuf', 'uma costela de boi'],
          ]),
        ],
      },
    }),
    p("Être dans les petits papiers de quelqu'un", {
      definition: "avoir la faveur d'une personne importante",
      definitionPt: 'O ministro sorri para você. Só para você.',
      translationPt: 'estar nas boas graças de alguém', english: "To be in someone's good books", topics: ['people'],
      example: { text: 'Offre-lui un éventail, si tu veux être dans ses petits ____.', answer: 'papiers', wrong: ['papier', 'panier', 'pompiers'], pt: 'Dê um leque a ela, se quiser estar nas boas graças dela.' },
      explanation: {
        lead: 'A marquesa tem uma listinha. Reze para estar no papel certo.',
        blocks: [
          block('Os documentos', 'Outros papéis, do guarda.', [
            ["vos **papiers**, s'il vous plaît", 'os seus documentos, por favor'],
          ]),
        ],
      },
    }),
    p('Il faut que jeunesse se passe', {
      definition: 'il faut pardonner les folies des jeunes',
      definitionPt: 'Cabelo azul, moto barulhenta, poesia no muro.',
      translationPt: 'a juventude tem de aproveitar', english: 'Boys will be boys', topics: ['people', 'time'],
      example: { text: 'Il danse dans la fontaine : il faut que ____ se passe.', answer: 'jeunesse', wrong: ['jeune', 'justesse', 'vieillesse'], pt: 'Ele está dançando na fonte: a juventude tem de aproveitar.' },
      explanation: {
        lead: 'Frase de avó diante do vaso quebrado. Subjuntivo antigo, sem artigo.',
        blocks: [
          block('O contrário', 'Se a juventude soubesse...', [
            ['si **jeunesse** savait...', 'ah, se a juventude soubesse...'],
          ]),
        ],
      },
    }),
    p('Prendre la Bastille', {
      definition: 'renverser le pouvoir ou réussir un grand coup',
      definitionPt: 'Mil contra um portão. O portão perdeu.',
      translationPt: 'tomar a Bastilha, derrubar o poder', english: 'To storm the Bastille', topics: ['actions'],
      example: { text: 'On ne va pas prendre la ____ pour un café froid !', answer: 'Bastille', wrong: ['bastilles', 'Bataille', 'famille'], pt: 'Não vamos tomar a Bastilha por causa de um café frio!' },
      explanation: {
        lead: '14 de julho de 1789: só havia sete presos lá dentro. É o feriado nacional.',
        blocks: [
          block('O feriado', 'Bombeiros dançam!', [
            ['le bal des **pompiers**', 'o baile dos bombeiros'],
          ]),
        ],
      },
    }),
    p('Après la pluie, le beau temps', {
      definition: 'les bons moments reviennent toujours',
      definitionPt: 'Ela chorou, dormiu, abriu a cortina. Azul.',
      translationPt: 'depois da tempestade vem a bonança', english: 'Every cloud has a silver lining', topics: ['nature', 'feelings'],
      example: { text: 'Ne pleure plus : après la ____, le beau temps.', answer: 'pluie', wrong: ['pluies', 'plume', 'fuite'], pt: 'Não chore mais: depois da tempestade vem a bonança.' },
      explanation: {
        lead: 'Título de um livro da Condessa de Ségur, lido por gerações de crianças.',
        blocks: [
          block('A chuva', 'Leve isto.', [
            ['prends ton **parapluie**', 'leve o guarda-chuva'],
          ]),
        ],
      },
    }),
    p("Avoir une dent contre quelqu'un", {
      definition: 'garder de la colère contre une personne',
      definitionPt: 'Faz nove anos. Ela ainda serve o chá frio para ele.',
      translationPt: 'ter birra de alguém, guardar rancor', english: 'To have a grudge against someone', topics: ['feelings'],
      example: { text: 'La marquise semble avoir une ____ contre le cardinal.', answer: 'dent', wrong: ['dents', 'gant', 'don'], pt: 'A marquesa parece guardar rancor do cardeal.' },
      explanation: {
        lead: 'Um dente só, mas afiado. **Garder un chien de sa chienne** é a versão feroz.',
        blocks: [
          block('Fome de leão', 'Mais dentes.', [
            ['avoir les **dents** longues', 'ser muito ambicioso'],
          ]),
        ],
      },
    }),
    p('Et patati, et patata', {
      definition: 'et ainsi de suite, en parlant sans arrêt',
      definitionPt: 'Meia hora ao telefone. Você só disse "hum".',
      translationPt: 'e blá-blá-blá', english: 'And blah blah blah', topics: ['communication'],
      example: { text: 'Il raconte sa vie, et patati, et ____.', answer: 'patata', wrong: ['patate', 'banana', 'pyjama'], pt: 'Ele conta a vida dele, e blá-blá-blá.' },
      explanation: {
        lead: 'Imita o som de quem não para. Não tem batata nenhuma, que é **patate**.',
        blocks: [
          block('A batata', 'Ou um bobo, na gíria.', [
            ['une **patate** douce', 'uma batata-doce'],
          ]),
        ],
      },
    }),
    p("Se faire tirer l'oreille", {
      definition: "se faire prier longtemps avant d'accepter",
      definitionPt: '"Cante!" "Não..." "Vai!" "Bom, só três músicas."',
      translationPt: 'fazer-se de rogado', english: 'To need a lot of persuading', topics: ['actions'],
      example: { text: "Le duc paie toujours, mais il aime se faire tirer l'____.", answer: 'oreille', wrong: ['oreilles', 'oreiller', 'orteil'], pt: 'O duque sempre paga, mas gosta de se fazer de rogado.' },
      explanation: {
        lead: 'Puxão de orelha literal, no Direito antigo: levavam a testemunha pela orelha!',
        blocks: [
          block('O travesseiro', 'Uma letra a mais.', [
            ['dormir sur ses deux **oreilles**', 'dormir tranquilo'],
          ]),
        ],
      },
    }),
    p('Laver son linge sale en famille', {
      definition: 'régler les problèmes privés entre proches',
      definitionPt: 'Portas fechadas. Todos sorriem de novo para as visitas.',
      translationPt: 'roupa suja se lava em casa', english: "Don't air your dirty laundry in public", topics: ['family', 'communication'],
      example: { text: 'À la cour, personne ne sait laver son ____ sale en famille.', answer: 'linge', wrong: ['linges', 'singe', 'ligne'], pt: 'Na corte, ninguém sabe lavar roupa suja em casa.' },
      explanation: {
        lead: 'Atribuída a Napoleão. **Le linge** é a roupa de casa e a que se lava.',
        blocks: [
          block('Lavar', 'A máquina.', [
            ['un lave-**linge**', 'uma máquina de lavar roupa'],
          ]),
        ],
      },
    }),
    p('Au grand dam de', {
      definition: "au grand regret de quelqu'un",
      definitionPt: 'Tiraram o bufê. A condessa enxugou os olhos.',
      translationPt: 'para grande desgosto de', english: 'Much to the dismay of', topics: ['feelings'],
      example: { text: 'Le bal est annulé, au grand ____ de la comtesse.', answer: 'dam', wrong: ['dame', 'dans', 'dent'], pt: 'O baile foi cancelado, para grande desgosto da condessa.' },
      explanation: {
        lead: '**Dam** só vive aqui: "dano" em francês velho. Soa "dam" ou "dã".',
        blocks: [
          block('O parente vivo', 'Com vidro quebrado.', [
            ['des **dommages**', 'danos'],
          ]),
        ],
      },
    }),
    p('Donner carte blanche', {
      definition: "laisser quelqu'un décider librement",
      definitionPt: '"Faça como quiser. Não me conte o preço."',
      translationPt: 'dar carta branca', english: 'To give carte blanche', topics: ['work'],
      example: { text: 'Le roi a voulu donner ____ blanche au jardinier.', answer: 'carte', wrong: ['cartes', 'quarte', 'tarte'], pt: 'O rei quis dar carta branca ao jardineiro.' },
      explanation: {
        lead: 'A folha assinada em branco. O inglês nem traduziu: **carte blanche**.',
        blocks: [
          block('No restaurante', 'Ou no mapa.', [
            ["la **carte**, s'il vous plaît", 'o cardápio, por favor'],
          ]),
        ],
      },
    }),
    p('Se perdre en courbettes', {
      definition: 'être beaucoup trop poli',
      definitionPt: '"Depois do senhor." "Não, depois do senhor!" A porta fecha.',
      translationPt: 'desmanchar-se em salamaleques', english: 'To be overly polite', topics: ['greetings'],
      example: { text: 'Deux marquis se perdent en ____ devant la porte.', answer: 'courbettes', wrong: ['courbette', 'courgettes', 'cordelettes'], pt: 'Dois marqueses se desmancham em salamaleques na porta.' },
      explanation: {
        lead: 'Enquanto isso, o conde entrou. Na fila do café, igualzinho.',
        blocks: [
          block('Você primeiro', 'Basta uma vez.', [
            ['après **vous** !', 'o senhor primeiro!'],
          ]),
        ],
      },
    }),
    p('Les absents ont toujours tort', {
      definition: "on critique celui qui n'est pas là",
      definitionPt: 'Ele faltou à reunião. Adivinhe quem fez tudo errado.',
      translationPt: 'quem não está não se defende', english: 'The absent are always in the wrong', topics: ['communication', 'people'],
      example: { text: "Le baron n'est pas venu : les ____ ont toujours tort.", answer: 'absents', wrong: ['absent', 'accents', 'avocats'], pt: 'O barão não veio: quem não está não se defende.' },
      explanation: {
        lead: 'Por isso ninguém saía de Versalhes: sair era virar assunto.',
        blocks: [
          block('Na chamada', 'Dedo levantado.', [
            ['**absent** ou présent ?', 'ausente ou presente?'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('versailles-reverence', 'La leçon de révérence', {
      cefr: 'B2',
      summaryPt: 'No palácio: uma dobradinha de joelhos, um leque e uma câimbra',
      topics: ['greetings', 'clothes'],
      dialogue: {
        scene: 'Dans la galerie, un maître de danse corrige ton salut.',
        scenePt: 'Na galeria, um mestre de dança corrige o seu cumprimento.',
        partner: { name: 'Florimond, maître de danse', icon: '🕺🏻' },
        turns: [
          { speaker: 'them', text: "Un pied derrière. L'autre devant. Le dos droit. Et on descend.", pt: 'Um pé atrás. O outro na frente. As costas retas. E descendo.' },
          { speaker: 'you', text: "Une ____ et un genou qui craque. C'est grave, docteur ?", answer: 'révérence', wrong: ['révérences', 'réserve', 'revanche'], pt: 'Uma reverência e um joelho que estala. É grave, doutor?' },
          { speaker: 'them', text: "Je suis maître de danse ! Mais oui, c'est grave. On recommence.", pt: 'Sou mestre de dança! Mas sim, é grave. De novo.' },
          { speaker: 'you', text: "Je descends jusqu'où ?", pt: 'Até onde eu desço?', wrong: ["Je descend jusqu'où ?", "Je descends jusqu'à où ?", "Je descends jusqu'ou ?"] },
          { speaker: 'them', text: "Jusqu'à voir vos chaussures. Pour un duc, jusqu'à les sentir.", pt: 'Até ver os seus sapatos. Para um duque, até sentir o cheiro deles.' },
          { speaker: 'you', text: "Selon le ____, le chien passe troisième. C'est vrai ?", answer: 'protocole', wrong: ['protocoles', 'prototype', 'protection'], pt: 'Segundo o protocolo, o cachorro passa em terceiro. É verdade?' },
          { speaker: 'them', text: 'Quatrième, maintenant. Il a mordu un baron. Le bras, plus rond !', pt: 'Quarto, agora. Ele mordeu um barão. O braço, mais redondo!' },
          { speaker: 'you', text: "J'ai mal partout. On fait une pause ?", pt: 'Estou todo dolorido. Vamos fazer uma pausa?', wrong: ["J'ai mal partout. On fait un pause ?", "J'ai mal par tout. On fais une pause ?", 'Je suis mal partout. On fait une pause ?'] },
          { speaker: 'them', text: 'Louis XIV dansait quatre heures par jour. En talons rouges !', pt: 'Luís XIV dançava quatro horas por dia. De salto vermelho!' },
          { speaker: 'you', text: "La ____ dormait debout, pour être vue. Et pour s'asseoir ?", answer: 'noblesse', wrong: ['noblesses', 'nomade', 'note'], pt: 'A nobreza dormia em pé, para ser vista. E para se sentar?' },
          { speaker: 'them', text: "S'asseoir ? Devant le roi ? Malheureux ! Souriez, il arrive.", pt: 'Sentar? Na frente do rei? Infeliz! Sorria, ele está chegando.' },
          { speaker: 'you', text: "On s'____, puis on cherche ses lunettes. Où sont-elles tombées ?", answer: 'incline', wrong: ['inclinez', 'inclinions', 'inclinent'], pt: 'A gente se curva, depois procura os óculos. Onde eles caíram?' },
          { speaker: 'them', text: "Sous le pied d'une comtesse. Ne bougez pas ! Trop tard. Crac.", pt: 'Debaixo do pé de uma condessa. Não se mexa! Tarde demais. Crac.' },
          { speaker: 'you', text: 'La ____ cache des chocolats dans son éventail. Je peux en avoir un ?', answer: 'comtesse', wrong: ['comtesses', 'commerce', 'coulisse'], pt: 'A condessa esconde chocolates no leque. Posso ganhar um?' },
          { speaker: 'them', text: 'Elle vous en offre deux. Vous avez la cote, dites donc !', pt: 'Ela oferece dois. O senhor está em alta, hein!' },
          { speaker: 'you', text: 'Deux marquis se perdent en ____ devant la porte.', answer: 'courbettes', wrong: ['courbette', 'courgettes', 'cordelettes'], pt: 'Dois marqueses se desmancham em salamaleques na porta.' },
          { speaker: 'them', text: "Et personne ne passe depuis midi. C'est ça, Versailles.", pt: 'E ninguém passa desde o meio-dia. Versalhes é isso.' },
          { speaker: 'you', text: 'Une dernière fois, et je vais manger.', pt: 'Uma última vez, e vou comer.', wrong: ['Un dernier fois, et je vais manger.', 'Une dernière fois, et je vais mange.', 'Une dernière fois, et je va manger.'] },
          { speaker: 'them', text: "Un sourire, d'abord. Pas celui-là. Un sourire de cour.", pt: 'Primeiro, um sorriso. Esse não. Um sorriso de corte.' },
          { speaker: 'you', text: "Dans ce ____, je ris par petits morceaux. C'est à qui, d'ailleurs ?", answer: 'corset', wrong: ['corsets', 'corde', 'course'], pt: 'Neste espartilho, eu rio aos pedacinhos. Aliás, é de quem?' },
          { speaker: 'them', text: 'À moi. Rendez-le-moi ce soir. Parfait ! Presque humain. Vous direz que je suis votre maître ? Non ? Merci.', pt: 'Meu. Me devolva hoje à noite. Perfeito! Quase humano. O senhor vai dizer que sou o seu mestre? Não? Obrigado.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'La marquise de Pontchartrain dit que la politesse vaut mieux que la franchise. Toi, tu préfères les gens directs.',
      scenePt: 'A Marquesa de Pontchartrain diz que a polidez vale mais que a franqueza. Você prefere pessoas diretas.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Trop vite, la révérence. Trop fort, le bonjour. Et on ne dit pas « je veux ».', pt: 'Rápida demais, a reverência. Alto demais, o bom-dia. E não se diz "eu quero".' },
        { speaker: 'you', text: "Je voudrais un verre d'eau, madame la marquise.", pt: 'Eu gostaria de um copo de água, senhora marquesa.', wrong: ["Je voudrait un verre d'eau, madame la marquise.", "Je voudrai un verre d'eau, madame la marquise.", "Je voudrais un verre de l'eau, madame la marquise."] },
        { speaker: 'them', text: 'Ah ! Le conditionnel ! Quelle caresse. Vous voyez ? La politesse ouvre tout.', pt: 'Ah! O condicional! Que carícia. Está vendo? A polidez abre tudo.' },
        { speaker: 'you', text: 'La ____ ouvre les portes et ferme les yeux. Moi, je préfère la vérité.', answer: 'flatterie', wrong: ['flatteries', 'flotte', 'fleuve'], pt: 'A bajulação abre as portas e fecha os olhos. Eu prefiro a verdade.' },
        { speaker: 'them', text: "La vérité ? Au duc de Brézy, je devrais dire qu'il danse comme une armoire ?", pt: 'A verdade? Eu deveria dizer ao duque de Brézy que ele dança como um armário?' },
        { speaker: 'you', text: 'Gentiment, oui. Il pourrait prendre des cours.', pt: 'Com gentileza, sim. Ele poderia fazer aulas.', wrong: ['Gentiment, oui. Il pourrais prendre des cours.', 'Gentilment, oui. Il pourrait prendre des cours.', 'Gentiment, oui. Il pourrait prend des cours.'] },
        { speaker: 'them', text: 'Il a deux mille soldats, mon ami. On ne dit pas « armoire » à deux mille soldats.', pt: 'Ele tem dois mil soldados, meu amigo. Não se diz "armário" a dois mil soldados.' },
        { speaker: 'you', text: "Un sourire ____, avec toutes les dents. C'est ça, la cour ?", answer: 'hypocrite', wrong: ['hypocrites', 'hypothèse', 'hypothermie'], pt: 'Um sorriso hipócrita, com todos os dentes. A corte é isso?' },
        { speaker: 'them', text: "C'est ça, la paix. Trente ans sans duel dans mon salon.", pt: 'A paz é isso. Trinta anos sem duelo no meu salão.' },
        { speaker: 'you', text: 'Mais à une amie, vous dites la vérité ?', pt: 'Mas a uma amiga, a senhora diz a verdade?', wrong: ['Mais à une amie, vous disez la vérité ?', 'Mais à un amie, vous dites la vérité ?', 'Mais à une amie, vous dites le vérité ?'] },
        { speaker: 'them', text: "... Je n'ai eu qu'une amie. Elle m'a dit que je parlais trop. Je l'ai exilée.", pt: '... Só tive uma amiga. Ela me disse que eu falava demais. Eu a exilei.' },
        { speaker: 'you', text: "On va t'____ au bout de la table. C'était trop sévère, non ?", answer: 'exiler', wrong: ['exile', 'exilons', 'exilez'], pt: 'Vamos exilar você na ponta da mesa. Foi severo demais, não?' },
        { speaker: 'them', text: 'Au bout de la table ? À trois cents lieues ! Je lui écris encore, sans envoyer.', pt: 'Na ponta da mesa? A trezentas léguas! Ainda escrevo para ela, sem enviar.' },
        { speaker: 'you', text: 'Il danse dans la fontaine : il faut que ____ se passe.', answer: 'jeunesse', wrong: ['jeune', 'justesse', 'vieillesse'], pt: 'Ele está dançando na fonte: a juventude tem de aproveitar.' },
        { speaker: 'them', text: 'Une fontaine ? Elle aussi, elle dansait dans les fontaines ! Comment le savez-vous ?', pt: 'Uma fonte? Ela também dançava nas fontes! Como sabe disso?' },
        { speaker: 'you', text: 'Envoyez une lettre. Franche et polie.', pt: 'Mande uma carta. Franca e polida.', wrong: ['Envoyez une lettre. Franc et polie.', 'Envoyer une lettre. Franche et polie.', 'Envoyez un lettre. Franche et polie.'] },
        { speaker: 'them', text: '« Chère amie, vous aviez raison. Je voudrais vous revoir. » Au conditionnel ?', pt: '"Querida amiga, a senhora tinha razão. Eu gostaria de revê-la." No condicional?' },
        { speaker: 'you', text: 'Ne pleure plus : après la ____, le beau temps.', answer: 'pluie', wrong: ['pluies', 'plume', 'fuite'], pt: 'Não chore mais: depois da tempestade vem a bonança.' },
        { speaker: 'them', text: 'Le beau temps... Elle disait toujours ça, sous son parapluie jaune.', pt: 'O bom tempo... Ela sempre dizia isso, debaixo do guarda-chuva amarelo.' },
        { speaker: 'you', text: 'Jaune ? Alors, je la conduirai ici en bus.', pt: 'Amarelo? Então eu a trago aqui de ônibus.', wrong: ['Jaune ? Alors, je la conduirait ici en bus.', 'Jaune ? Alors, je le conduirai ici en bus.', 'Jaune ? Alors, je conduirai la ici en bus.'] },
        { speaker: 'them', text: "Je ne pleure pas. C'est la poudre. Votre verre d'eau, monsieur.", pt: 'Não estou chorando. É o pó. O seu copo de água, senhor.' },
      ],
    },
    {
      scene: "Deux ducs veulent la même chaise au dîner et la marquise craint un scandale. Tu l'aides à trouver une solution.",
      scenePt: 'Dois duques querem a mesma cadeira no jantar, e a marquesa teme um escândalo. Você a ajuda a achar uma solução.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Chut. Derrière l'éventail. Le duc rouge et le duc bleu veulent la chaise à droite du roi.", pt: 'Psiu. Atrás do leque. O duque vermelho e o duque azul querem a cadeira à direita do rei.' },
        { speaker: 'you', text: "Un ____ s'est battu pour un tabouret. Ça recommence ?", answer: 'duc', wrong: ['ducs', 'duo', 'dune'], pt: 'Um duque brigou por um banquinho. Vai começar de novo?' },
        { speaker: 'them', text: "C'étaient eux ! Le tabouret est mort. Il me faut une idée avant la soupe.", pt: 'Eram eles! O banquinho morreu. Preciso de uma ideia antes da sopa.' },
        { speaker: 'you', text: 'Le roi a deux côtés, madame.', pt: 'O rei tem dois lados, senhora.', wrong: ['Le roi a deux côté, madame.', 'Le roi est deux côtés, madame.', 'Le roi a deux côtes, madame.'] },
        { speaker: 'them', text: "À gauche, c'est la reine. Personne ne bouge la reine.", pt: 'À esquerda fica a rainha. Ninguém mexe na rainha.' },
        { speaker: 'you', text: "Un ____ pour voler la dernière part. On pourrait s'en servir ?", answer: 'complot', wrong: ['complots', 'couplet', 'complice'], pt: 'Um complô para roubar o último pedaço. Dá para aproveitar isso?' },
        { speaker: 'them', text: 'La dernière part de brioche ! Continuez, parlez plus bas.', pt: 'O último pedaço de brioche! Continue, fale mais baixo.' },
        { speaker: 'you', text: 'Dites que la bonne chaise est près de la brioche.', pt: 'Diga que a cadeira boa fica perto do brioche.', wrong: ['Dites que la bon chaise est près de la brioche.', 'Dites que la bonne chaise est prêt de la brioche.', 'Disez que la bonne chaise est près de la brioche.'] },
        { speaker: 'them', text: 'Oh ! Le duc rouge est gourmand. Je murmure... Il change de couleur !', pt: 'Oh! O duque vermelho é guloso. Estou cochichando... Ele mudou de cor!' },
        { speaker: 'you', text: 'Tout le monde ____ ce fauteuil. Dites-lui ça aussi.', answer: 'convoite', wrong: ['convoitez', 'convoitions', 'convoitent'], pt: 'Todo mundo cobiça essa poltrona. Diga isso a ele também.' },
        { speaker: 'them', text: "C'est fait. Il court ! Discrètement. Avec des coudes.", pt: 'Feito. Ele está correndo! Discretamente. Com os cotovelos.' },
        { speaker: 'you', text: "Derrière la ____, quelqu'un dit du mal de vous. Le bleu a tout entendu ?", answer: 'haie', wrong: ['haies', 'haine', 'hache'], pt: 'Atrás da cerca viva, alguém fala mal da senhora. O azul ouviu tudo?' },
        { speaker: 'them', text: 'Hélas, oui ! Il veut la brioche, maintenant !', pt: 'Infelizmente, sim! Agora ele quer o brioche!' },
        { speaker: 'you', text: 'Alors, coupez-la en deux. Et gardez la chaise vide.', pt: 'Então corte-o ao meio. E deixe a cadeira vazia.', wrong: ['Alors, coupez-le en deux. Et gardez la chaise vide.', 'Alors, coupez-la en deux. Et gardez la chaise vides.', 'Alors, coupez-la au deux. Et gardez la chaise vide.'] },
        { speaker: 'them', text: 'Vide ? À droite du roi ? ... Le chien ! Il était troisième !', pt: 'Vazia? À direita do rei? ... O cachorro! Ele era o terceiro!' },
        { speaker: 'you', text: 'Sa ____ le Chat ne reçoit pas le matin. Et le chien ?', answer: 'Majesté', wrong: ['Majestés', 'Majorité', 'Masse'], pt: 'Sua Majestade, o Gato, não recebe de manhã. E o cachorro?' },
        { speaker: 'them', text: "Parfait, le chat dort. Le chien s'assoit... Le roi rit ! Tout le monde rit.", pt: 'Perfeito, o gato está dormindo. O cachorro se sentou... O rei está rindo! Todo mundo está rindo.' },
        { speaker: 'you', text: 'Le roi a voulu donner ____ blanche au jardinier.', answer: 'carte', wrong: ['cartes', 'quarte', 'tarte'], pt: 'O rei quis dar carta branca ao jardineiro.' },
        { speaker: 'them', text: 'Et voilà deux ducs qui partagent une brioche. Un miracle.', pt: 'E ali estão dois duques dividindo um brioche. Um milagre.' },
        { speaker: 'you', text: "Le ____ se lève devant cent personnes. Tout le monde l'imite ?", answer: 'souverain', wrong: ['souverains', 'souvenir', 'souffrance'], pt: 'O soberano se levanta diante de cem pessoas. Todo mundo imita?' },
        { speaker: 'them', text: 'Bien sûr, debout ! Carte blanche, monsieur, dès ce soir. Vous êtes dans mes petits papiers.', pt: 'Claro, de pé! Carta branca, senhor, a partir de hoje. Está nas minhas boas graças.' },
      ],
    },
  ],
}
