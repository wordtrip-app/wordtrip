import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 74: Mont-Saint-Michel. The abbey: tides, monks and silence.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:24'].boss

export const phase74: Phase = {
  id: 'fr:b2:24',
  number: 74,
  cefr: 'B2',
  city: 'Mont-Saint-Michel',
  region: 'França',
  arrival: 'Uma montanha de pedra sai do mar, com um anjo dourado na ponta. A maré sobe na velocidade de um cavalo, dizem. O micro-ônibus estaciona longe, por prudência, e um monge já está contando a terceira história.',
  senses: [
    s('méditer', 'verb', {
      definition: 'réfléchir longtemps et en silence',
      definitionPt: 'refletir por muito tempo e em silêncio',
      translationPt: 'meditar', english: 'to meditate', topics: ['actions', 'feelings'],
      examples: [
        x('Il ____ sur le prix du parking.', 'médite', 'Ele medita sobre o preço do estacionamento.'),
        x("J'ai ____ dix minutes, dont neuf de sommeil.", 'médité', 'Meditei dez minutos, nove deles dormindo.', 'pc'),
        x("On ne peut pas ____ à côté d'un âne.", 'méditer', 'Não dá para meditar ao lado de um jumento.', 'inf'),
      ],
      explanation: {
        lead: 'Com **sur**: **méditer sur la vie**. O nome: **la méditation**.',
        blocks: [
          block('O nome', '"-tion" soa "ciõ".', [
            ['une séance de **méditation**', 'uma sessão de meditação'],
          ]),
        ],
      },
    }),
    s("s'enliser", 'verb', {
      definition: "s'enfoncer dans la boue ou dans une situation",
      definitionPt: 'afundar na lama ou numa situação',
      translationPt: 'atolar, afundar', english: 'to get stuck', topics: ['nature', 'actions'],
      examples: [
        x("Le bus s'____, le conducteur chante.", 'enlise', 'O ônibus atola, o motorista canta.'),
        x("On s'est ____ jusqu'aux genoux.", 'enlisés', 'A gente atolou até os joelhos.', 'pc'),
        x("La réunion commence à s'____.", 'enliser', 'A reunião está começando a empacar.', 'inf'),
      ],
      explanation: {
        lead: 'De areia ou de papelada. O que salva: não se mexer demais.',
        blocks: [
          block('Afundar', 'Um pouco mais simples.', [
            ["je m'**enfonce** !", 'estou afundando!'],
          ]),
        ],
      },
    }),
    s('jeûner', 'verb', {
      definition: 'ne rien manger pendant un moment, souvent par religion',
      definitionPt: 'não comer nada por um tempo, muitas vezes por religião',
      translationPt: 'jejuar', english: 'to fast', topics: ['food', 'health'],
      examples: [
        x('Frère Anselme ____ entre deux omelettes.', 'jeûne', 'O irmão Anselme jejua entre duas omeletes.'),
        x('Il a ____ trois jours et rêvé de pain.', 'jeûné', 'Ele jejuou três dias e sonhou com pão.', 'pc'),
        x('Je veux bien ____, après le dessert.', 'jeûner', 'Aceito jejuar, depois da sobremesa.', 'inf'),
      ],
      explanation: {
        lead: 'Por isso **déjeuner**: **dé-** + **jeûner**, quebrar o jejum! Um perdeu o chapéu.',
        blocks: [
          block('Quebrar o jejum', 'Já ao meio-dia.', [
            ['**déjeuner** en famille', 'almoçar em família'],
          ]),
        ],
      },
    }),
    s("s'engloutir", 'verb', {
      definition: "disparaître au fond de l'eau ou du sable",
      definitionPt: 'desaparecer no fundo da água ou da areia',
      translationPt: 'ser engolido, submergir', english: 'to be swallowed up', topics: ['nature'],
      examples: [
        x("Une charrette s'est ____ dans la baie.", 'engloutie', 'Uma carroça foi engolida pela baía.', 'pc'),
        x("Le village s'____ un peu chaque année.", 'engloutit', 'A vila é engolida um pouco a cada ano.'),
        x("On a vu un chapeau s'____.", 'engloutir', 'A gente viu um chapéu ser engolido.', 'inf'),
      ],
      explanation: {
        lead: 'Sem o "se", é devorar: **engloutir une pizza**. Cidade perdida: **la cité engloutie**.',
        blocks: [
          block('Devorar', 'Em dois minutos.', [
            ['**engloutir** une pizza', 'devorar uma pizza'],
          ]),
        ],
      },
    }),
    s('monastère', 'noun', {
      definition: 'maison où vivent des moines',
      definitionPt: 'casa onde vivem monges',
      translationPt: 'mosteiro', english: 'monastery', gender: 'm', topics: ['home', 'places'],
      examples: [
        x('Le ____ ferme à neuf heures, Dieu aussi.', 'monastère', 'O mosteiro fecha às nove, Deus também.'),
        x('Un ____ au sommet, et mille marches.', 'monastère', 'Um mosteiro lá no alto, e mil degraus.'),
        x('Les ____ faisaient la meilleure bière.', 'monastères', 'Os mosteiros faziam a melhor cerveja.', 'im'),
      ],
      explanation: {
        lead: 'Aqui é **une abbaye**, dirigida por um **abbé**. Para as freiras: **un couvent**.',
        blocks: [
          block('O daqui', '"A-bê-í".', [
            ["l'**abbaye** du Mont", 'a abadia do monte'],
          ]),
        ],
      },
    }),
    s('cloître', 'noun', {
      definition: "jardin carré entouré d'arcades dans une abbaye",
      definitionPt: 'jardim quadrado cercado de arcadas numa abadia',
      translationPt: 'claustro', english: 'cloister', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ flotte entre ciel et mer.', 'cloître', 'O claustro flutua entre céu e mar.'),
        x('On marche en silence dans le ____, sauf Anselme.', 'cloître', 'A gente anda em silêncio no claustro, exceto Anselme.'),
        x("Des ____ pleins d'ombre et de roses.", 'cloîtres', 'Claustros cheios de sombra e de rosas.'),
      ],
      explanation: {
        lead: 'Trancar-se em casa: **se cloîtrer**. Muita gente aprendeu o verbo em 2020.',
        blocks: [
          block('Em casa', 'De pijama.', [
            ['rester **cloîtré** chez soi', 'ficar trancado em casa'],
          ]),
        ],
      },
    }),
    s('chapelle', 'noun', {
      definition: 'petite église',
      definitionPt: 'igrejinha',
      translationPt: 'capela', english: 'chapel', gender: 'f', topics: ['places', 'home'],
      examples: [
        x('Une ____ pour deux personnes et une bougie.', 'chapelle', 'Uma capela para duas pessoas e uma vela.'),
        x('La ____ est à marée haute, revenez demain.', 'chapelle', 'A capela está cercada pela maré alta, volte amanhã.'),
        x('Les ____ sont fraîches en août.', 'chapelles', 'As capelas são frescas em agosto.'),
      ],
      explanation: {
        lead: 'Da capinha, **la chape**, de São Martinho, guardada como relíquia. O grupinho fechado também!',
        blocks: [
          block('A mais famosa', 'Vitrais do chão ao teto.', [
            ['la Sainte-**Chapelle**', 'a Sainte-Chapelle'],
          ]),
        ],
      },
    }),
    s('nef', 'noun', {
      definition: "partie centrale d'une église",
      definitionPt: 'parte central de uma igreja',
      translationPt: 'nave (de igreja)', english: 'nave', gender: 'f', topics: ['home'],
      examples: [
        x('Dans la ____, un murmure devient un concert.', 'nef', 'Na nave, um murmúrio vira um concerto.'),
        x('La ____ est vide, à part un pigeon pieux.', 'nef', 'A nave está vazia, fora um pombo devoto.'),
        x("Deux ____ construites l'une sur l'autre.", 'nefs', 'Duas naves construídas uma sobre a outra.'),
      ],
      explanation: {
        lead: 'Do latim "navio": o teto é um casco virado! No português, a mesma ideia.',
        blocks: [
          block('O navio', 'De verdade.', [
            ['un **navire** renversé', 'um navio virado'],
          ]),
        ],
      },
    }),
    s('clocher', 'noun', {
      definition: "tour d'une église où sont les cloches",
      definitionPt: 'torre de uma igreja onde ficam os sinos',
      translationPt: 'campanário', english: 'bell tower', gender: 'm', topics: ['home', 'places'],
      examples: [
        x("Le ____ sonne treize coups, Anselme s'est trompé.", 'clocher', 'O campanário bate treze vezes, Anselme se enganou.'),
        x('On voit le ____ avant le village.', 'clocher', 'A gente vê o campanário antes da vila.'),
        x('Des ____ dans la brume, comme des mâts.', 'clochers', 'Campanários na bruma, como mastros.'),
      ],
      explanation: {
        lead: '**Une querelle de clocher**: rixa boba entre vizinhos. O verbo **clocher**: estar errado!',
        blocks: [
          block('Tem algo errado', 'Parece um sino rachado.', [
            ['il y a quelque chose qui **cloche**', 'tem alguma coisa errada'],
          ]),
        ],
      },
    }),
    s('archange', 'noun', {
      definition: 'ange important, comme saint Michel',
      definitionPt: 'anjo importante, como São Miguel',
      translationPt: 'arcanjo', english: 'archangel', gender: 'm', topics: ['people'],
      examples: [
        x("L'____ tient l'épée et le paratonnerre.", 'archange', 'O arcanjo segura a espada e o para-raios.'),
        x('Un ____ doré tourne le dos aux touristes.', 'archange', 'Um arcanjo dourado dá as costas aos turistas.'),
        x('Trois ____, et un seul a sa montagne.', 'archanges', 'Três arcanjos, e só um tem a sua montanha.'),
      ],
      explanation: {
        lead: '"Ch" soa "k": "ar-kãj". E o do topo serve mesmo de para-raios!',
        blocks: [
          block('O outro "ch"', 'O pequeno, comum.', [
            ['un **ange** gardien', 'um anjo da guarda'],
          ]),
        ],
      },
    }),
    s('dragon', 'noun', {
      definition: 'animal imaginaire qui crache du feu',
      definitionPt: 'animal imaginário que cospe fogo',
      translationPt: 'dragão', english: 'dragon', gender: 'm', topics: ['animals'],
      examples: [
        x("Le ____ sous le pied de saint Michel a l'air fatigué.", 'dragon', 'O dragão debaixo do pé de São Miguel parece cansado.'),
        x("Un ____ enrhumé, c'est un incendie.", 'dragon', 'Um dragão resfriado é um incêndio.'),
        x('Des ____ sculptés jusque sous les bancs.', 'dragons', 'Dragões esculpidos até debaixo dos bancos.'),
      ],
      explanation: {
        lead: 'Pessoa autoritária na portaria também: **un vrai dragon**. O soldado a cavalo, idem.',
        blocks: [
          block('Na portaria', 'Não peça favor.', [
            ['la concierge est un vrai **dragon**', 'a zeladora é uma fera'],
          ]),
        ],
      },
    }),
    s('dévotion', 'noun', {
      definition: 'grand amour religieux ; aussi, attachement total',
      definitionPt: 'grande amor religioso; também, apego total',
      translationPt: 'devoção', english: 'devotion', gender: 'f', topics: ['feelings'],
      examples: [
        x('Sa ____ au chocolat est sincère.', 'dévotion', 'A devoção dele ao chocolate é sincera.'),
        x('Un acte de ____ : monter à genoux.', 'dévotion', 'Um ato de devoção: subir de joelhos.'),
        x("Les ____ du matin finissent à l'odeur du pain.", 'dévotions', 'As devoções da manhã acabam com o cheiro do pão.'),
      ],
      explanation: {
        lead: 'Aqui vêm peregrinos há mil e trezentos anos, a pé, pela areia.',
        blocks: [
          block('O pé na areia', 'Ainda hoje, com guia.', [
            ['traverser la **baie** pieds nus', 'atravessar a baía descalço'],
          ]),
        ],
      },
    }),
    s('confession', 'noun', {
      definition: "fait d'avouer ses fautes",
      definitionPt: 'ato de confessar os seus erros',
      translationPt: 'confissão', english: 'confession', gender: 'f', topics: ['communication'],
      examples: [
        x('Sa ____ a duré deux repas.', 'confession', 'A confissão dele durou duas refeições.', 'pc'),
        x("Une petite ____ : j'ai mangé ta part.", 'confession', 'Uma pequena confissão: comi a sua parte.'),
        x('Les ____ sont secrètes, sauf avec Anselme.', 'confessions', 'As confissões são secretas, exceto com Anselme.'),
      ],
      explanation: {
        lead: '**On lui donnerait le bon Dieu sans confession**: tem uma carinha de santo!',
        blocks: [
          block('Carinha de santo', 'O gato, por exemplo.', [
            ["avoir l'air d'un **ange**", 'ter cara de santo'],
          ]),
        ],
      },
    }),
    s('sable mouvant', 'noun', {
      definition: "sol mou où l'on s'enfonce",
      definitionPt: 'solo mole onde a gente afunda',
      translationPt: 'areia movediça', english: 'quicksand', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ a gardé ma chaussure droite.', 'sable mouvant', 'A areia movediça ficou com o meu sapato direito.', 'pc'),
        x("Ne bouge plus, c'est du ____ !", 'sable mouvant', 'Não se mexa, é areia movediça!', 'i'),
        x("Les ____ n'aiment pas les pressés.", 'sables mouvants', 'As areias movediças não gostam de apressados.'),
      ],
      explanation: {
        lead: 'Do verbo antigo **mouvoir**, mexer. Deite-se para trás: é assim que se escapa!',
        blocks: [
          block('Também na vida', 'Terreno perigoso.', [
            ['un terrain **mouvant**', 'um terreno incerto'],
          ]),
        ],
      },
    }),
    s('mouton', 'noun', {
      definition: 'animal qui donne de la laine',
      definitionPt: 'animal que dá lã',
      translationPt: 'carneiro, ovelha', english: 'sheep', gender: 'm', topics: ['animals', 'food'],
      examples: [
        x("Le ____ mange de l'herbe salée, le chanceux.", 'mouton', 'O carneiro come capim salgado, sortudo.'),
        x("Un ____ noir par famille, c'est la règle.", 'mouton', 'Uma ovelha negra por família, é a regra.'),
        x('Les ____ ont priorité, et ils le savent.', 'moutons', 'As ovelhas têm preferência, e sabem disso.'),
      ],
      explanation: {
        lead: 'Aqui eles pastam em campos que o mar cobre: **les prés-salés**. Já nascem temperados!',
        blocks: [
          block('A expressão', 'Volte ao tema.', [
            ['**revenons** à nos **moutons**', 'voltemos ao assunto'],
          ]),
        ],
      },
    }),
    s('agneau', 'noun', {
      definition: 'petit de la brebis',
      definitionPt: 'filhote da ovelha',
      translationPt: 'cordeiro', english: 'lamb', gender: 'm', topics: ['animals', 'food'],
      examples: [
        x("L'____ saute partout, sauf dans l'enclos.", 'agneau', 'O cordeiro pula por todo lado, menos no cercado.'),
        x('Un ____ suit frère Anselme comme un chien.', 'agneau', 'Um cordeiro segue o irmão Anselme como um cachorro.'),
        x('Des ____ de deux jours tiennent déjà debout.', 'agneaux', 'Cordeiros de dois dias já ficam em pé.'),
      ],
      explanation: {
        lead: 'Som "a-nhô". A mãe é **la brebis**, o pai, **le bélier**.',
        blocks: [
          block('A mãe', '"Brë-bi".', [
            ['la **brebis** cherche son petit', 'a ovelha procura o filhote'],
          ]),
        ],
      },
    }),
    s('omelette', 'noun', {
      definition: 'œufs battus cuits à la poêle',
      definitionPt: 'ovos batidos feitos na frigideira',
      translationPt: 'omelete', english: 'omelet', gender: 'f', topics: ['food'],
      examples: [
        x("L'____ du Mont coûte un bras.", 'omelette', 'A omelete do monte custa os olhos da cara.'),
        x('Une ____ haute comme un chapeau.', 'omelette', 'Uma omelete alta como um chapéu.'),
        x('Trois ____, douze œufs, un silence.', 'omelettes', 'Três omeletes, doze ovos, um silêncio.'),
      ],
      explanation: {
        lead: 'Você já disse que não se faz uma sem quebrar os ovos. Aqui, a da Mère Poulard é batida até virar espuma.',
        blocks: [
          block('Ovos', 'Por conta da casa.', [
            ['battre les **œufs**', 'bater os ovos'],
          ]),
        ],
      },
    }),
    s('manuscrit', 'noun', {
      definition: "livre écrit à la main ; aussi, texte d'un auteur",
      definitionPt: 'livro escrito à mão; também, texto de um autor',
      translationPt: 'manuscrito', english: 'manuscript', gender: 'm', topics: ['communication', 'hobbies'],
      examples: [
        x('Le ____ a mille ans et une tache de soupe.', 'manuscrit', 'O manuscrito tem mil anos e uma mancha de sopa.'),
        x('Il a envoyé son ____ à douze éditeurs.', 'manuscrit', 'Ele enviou o manuscrito a doze editoras.', 'pc'),
        x('Des ____ sauvés de la mer en charrette.', 'manuscrits', 'Manuscritos salvos do mar numa carroça.'),
      ],
      explanation: {
        lead: '**Main** + **écrit**, em latim. Hoje: **tapuscrit** é o batido à máquina.',
        blocks: [
          block('À mão', 'Tente uma página.', [
            ['écrit à la **main**', 'escrito à mão'],
          ]),
        ],
      },
    }),
    s('enluminure', 'noun', {
      definition: 'dessin coloré dans un livre du Moyen Âge',
      definitionPt: 'desenho colorido num livro da Idade Média',
      translationPt: 'iluminura', english: 'illumination', gender: 'f', topics: ['hobbies'],
      examples: [
        x("Dans l'____, un lapin attaque un chevalier.", 'enluminure', 'Na iluminura, um coelho ataca um cavaleiro.'),
        x("Une ____ à l'or, grande comme un ongle.", 'enluminure', 'Uma iluminura a ouro, do tamanho de uma unha.'),
        x('Les ____ brillent encore, le moine non.', 'enluminures', 'As iluminuras ainda brilham, o monge não.'),
      ],
      explanation: {
        lead: 'Tem **lumière** dentro: iluminar a página com ouro. E coelhos assassinos, de verdade!',
        blocks: [
          block('A luz', 'A raiz.', [
            ["la **lumière** de l'or", 'a luz do ouro'],
          ]),
        ],
      },
    }),
    s('copiste', 'noun', {
      definition: 'moine qui recopiait les livres',
      definitionPt: 'monge que copiava os livros',
      translationPt: 'copista', english: 'scribe', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("Le ____ a écrit « j'ai froid » dans la marge.", 'copiste', 'O copista escreveu "estou com frio" na margem.', 'pc'),
        x('Un ____ distrait a inventé un saint.', 'copiste', 'Um copista distraído inventou um santo.', 'pc'),
        x("Les ____ se plaignaient de l'encre et du chat.", 'copistes', 'Os copistas se queixavam da tinta e do gato.', 'im'),
      ],
      explanation: {
        lead: 'Existe um manuscrito com patinhas de gato em tinta. Mil anos depois, igual ao teclado.',
        blocks: [
          block('Copiar', 'Na prova, proibido.', [
            ['**copier** sur son voisin', 'colar do vizinho'],
          ]),
        ],
      },
    }),
    s('parchemin', 'noun', {
      definition: "peau d'animal préparée pour écrire",
      definitionPt: 'pele de animal preparada para escrever',
      translationPt: 'pergaminho', english: 'parchment', gender: 'm', topics: ['communication'],
      examples: [
        x('Le ____ craque quand on le déroule.', 'parchemin', 'O pergaminho estala quando a gente o desenrola.'),
        x('Une Bible en ____ : trois cents moutons.', 'parchemin', 'Uma Bíblia em pergaminho: trezentos carneiros.'),
        x('Des ____ roulés dans une boîte à biscuits.', 'parchemins', 'Pergaminhos enrolados numa lata de biscoito.'),
      ],
      explanation: {
        lead: 'De **Pergame**, cidade grega. Pele velha e seca: **une peau parcheminée**.',
        blocks: [
          block('Pele seca', 'Do capitão.', [
            ['un visage **parcheminé**', 'um rosto enrugado'],
          ]),
        ],
      },
    }),
    s('mystique', 'adjective', {
      definition: 'qui cherche une union avec Dieu ou un secret',
      definitionPt: 'que busca uma união com Deus ou um segredo',
      translationPt: 'místico', english: 'mystical', topics: ['descriptions', 'feelings'],
      examples: [
        x('Une lumière ____ ou un lampadaire ?', 'mystique', 'Uma luz mística ou um poste?'),
        x('Un silence ____ avant la première cloche.', 'mystique', 'Um silêncio místico antes do primeiro sino.'),
        x('Des visions ____, après trois jours sans manger.', 'mystiques', 'Visões místicas, depois de três dias sem comer.'),
      ],
      explanation: {
        lead: 'Com "y", como **mystère**. Falso perigo: **une mystification** é uma pegadinha.',
        blocks: [
          block('O mistério', 'Com "y".', [
            ["c'est un **mystère**", 'é um mistério'],
          ]),
        ],
      },
    }),
    s('spirituel', 'adjective', {
      definition: "qui concerne l'âme ; aussi, drôle et intelligent",
      definitionPt: 'que diz respeito à alma; também, engraçado e inteligente',
      translationPt: 'espiritual, espirituoso', english: 'spiritual, witty', topics: ['descriptions', 'feelings'],
      antonym: ['matériel', 'material'],
      examples: [
        x('Un voyage ____ avec le wifi gratuit.', 'spirituel', 'Uma viagem espiritual com wi-fi grátis.'),
        x("Une remarque ____ fait rire l'abbé.", 'spirituelle', 'Uma observação espirituosa faz o abade rir.'),
        x('Des chants ____ à cinq heures du matin.', 'spirituels', 'Cantos espirituais às cinco da manhã.'),
      ],
      explanation: {
        lead: "Dois em um: da alma e da graça! **Avoir de l'esprit** é ter humor fino.",
        blocks: [
          block('Humor fino', 'Não é fantasma.', [
            ["avoir de l'**esprit**", 'ser espirituoso'],
          ]),
        ],
      },
    }),
    s('austère', 'adjective', {
      definition: 'très simple et sévère',
      definitionPt: 'muito simples e severo',
      translationPt: 'austero', english: 'austere', topics: ['descriptions', 'people'],
      antonym: ['luxueux', 'luxuoso'],
      examples: [
        x('Une chambre ____ : un lit, une croix, un clou.', 'austère', 'Um quarto austero: uma cama, uma cruz, um prego.'),
        x('Un moine ____ qui sourit aux chats.', 'austère', 'Um monge austero que sorri para os gatos.'),
        x('Des repas ____, sauf le dimanche.', 'austères', 'Refeições austeras, exceto aos domingos.'),
      ],
      explanation: {
        lead: "O nome assusta os jornais: **l'austérité**, corte de gastos.",
        blocks: [
          block('No jornal', 'Aperte o cinto.', [
            ["un plan d'**austérité**", 'um plano de austeridade'],
          ]),
        ],
      },
    }),
    s('recueilli', 'adjective', {
      definition: 'silencieux et concentré, comme en prière',
      definitionPt: 'silencioso e concentrado, como em oração',
      translationPt: 'recolhido, absorto', english: 'contemplative', topics: ['descriptions', 'feelings'],
      examples: [
        x('Un visage ____ : il pense au déjeuner.', 'recueilli', 'Um rosto recolhido: ele está pensando no almoço.'),
        x('Une foule ____ sous la pluie fine.', 'recueillie', 'Uma multidão em recolhimento debaixo da chuva fina.'),
        x('Des pèlerins ____ et leurs bâtons.', 'recueillis', 'Peregrinos absortos e os seus cajados.'),
      ],
      explanation: {
        lead: 'De **recueillir**: juntar, recolher. Também um bicho abandonado: **recueillir un chat**.',
        blocks: [
          block('Um bicho', 'Ele escolheu você.', [
            ['**recueillir** un chat perdu', 'acolher um gato perdido'],
          ]),
        ],
      },
    }),
    s('escarpé', 'adjective', {
      definition: 'très en pente, difficile à monter',
      definitionPt: 'muito inclinado, difícil de subir',
      translationPt: 'íngreme, escarpado', english: 'steep', topics: ['nature', 'descriptions'],
      antonym: ['plat', 'plano'],
      examples: [
        x('Un chemin ____ entre les boutiques.', 'escarpé', 'Um caminho íngreme entre as lojas.'),
        x('La rue est si ____ que les chats prennent le bus.', 'escarpée', 'A rua é tão íngreme que os gatos pegam o ônibus.'),
        x('Des rochers ____ où nichent les mouettes.', 'escarpés', 'Rochedos escarpados onde as gaivotas fazem ninho.'),
      ],
      explanation: {
        lead: 'Nada a ver com **un escarpin**, sapato de salto. Aliás: não venha com eles.',
        blocks: [
          block('Nos pés', 'Má ideia aqui.', [
            ['des **escarpins**', 'sapatos de salto'],
          ]),
        ],
      },
    }),
    s('clergé', 'noun', {
      definition: 'ensemble des prêtres et des religieux',
      definitionPt: 'conjunto dos padres e religiosos',
      translationPt: 'clero', english: 'clergy', gender: 'm', topics: ['people'],
      examples: [
        x("Le ____ ne payait pas d'impôts.", 'clergé', 'O clero não pagava impostos.', 'im'),
        x('Un membre du ____ en trottinette.', 'clergé', 'Um membro do clero de patinete.'),
        x("Le haut ____ mangeait dans de l'argent.", 'clergé', 'O alto clero comia em prata.', 'im'),
      ],
      explanation: {
        lead: 'A sociedade antiga em três: **clergé**, **noblesse** e **tiers état**, que pagava tudo.',
        blocks: [
          block('Quem paga', 'O povo.', [
            ['le **tiers** état', 'o terceiro estado'],
          ]),
        ],
      },
    }),
    s('ermite', 'noun', {
      definition: 'personne qui vit seule, loin de tout',
      definitionPt: 'pessoa que vive só, longe de tudo',
      translationPt: 'eremita', english: 'hermit', gender: 'm', topics: ['people'],
      examples: [
        x("L'____ a trois mille abonnés.", 'ermite', 'O eremita tem três mil seguidores.'),
        x('Un ____ sur un rocher, avec une jolie cave.', 'ermite', 'Um eremita num rochedo, com uma bela adega.'),
        x('Vivre en ____ pendant les soldes.', 'ermite', 'Viver como eremita durante as liquidações.'),
      ],
      explanation: {
        lead: "O caranguejo da concha emprestada: **le bernard-l'ermite**. Um tal de Bernard!",
        blocks: [
          block('Na praia', 'Inquilino de concha.', [
            ["un **bernard-l'ermite**", 'um caranguejo-ermitão'],
          ]),
        ],
      },
    }),
    s('curé', 'noun', {
      definition: "prêtre d'une petite ville",
      definitionPt: 'padre de uma cidadezinha',
      translationPt: 'pároco, padre', english: 'parish priest', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ joue avant-centre le dimanche.', 'curé', 'O padre joga de centroavante aos domingos.'),
        x('Le ____ a béni le bus, qui a démarré.', 'curé', 'O padre benzeu o ônibus, que deu partida.', 'pc'),
        x('Deux ____ se disputent une cloche.', 'curés', 'Dois padres disputam um sino.'),
      ],
      n: 2, // Same id as cure without the accents.
      explanation: {
        lead: 'Sem acento é **la cure**, que você viu em Nice. Cuidado com o acento!',
        blocks: [
          block('Prefere-se', 'O nome geral.', [
            ['un **prêtre**', 'um padre'],
          ]),
        ],
      },
    }),
    s('abbé', 'noun', {
      definition: "chef d'une communauté de moines",
      definitionPt: 'chefe de uma comunidade de monges',
      translationPt: 'abade', english: 'abbot', gender: 'm', topics: ['people', 'work'],
      examples: [
        x("L'____ compte les moines et les confitures.", 'abbé', 'O abade conta os monges e as geleias.'),
        x('Un ____ construit une prison sans le savoir.', 'abbé', 'Um abade constrói uma prisão sem saber.'),
        x('Les ____ du Mont étaient puissants.', 'abbés', 'Os abades do monte eram poderosos.', 'im'),
      ],
      explanation: {
        lead: "Famoso na França: **l'abbé Pierre**, das campanhas pelos sem-teto. A mulher: **une abbesse**.",
        blocks: [
          block('A mulher', 'E uma estação de metrô em Montmartre!', [
            ['la station **Abbesses**', 'a estação Abbesses'],
          ]),
        ],
      },
    }),
    s('chasteté', 'noun', {
      definition: 'fait de ne pas avoir de vie sexuelle',
      definitionPt: 'fato de não ter vida sexual',
      translationPt: 'castidade', english: 'chastity', gender: 'f', topics: ['people'],
      examples: [
        x('Vœu de ____, de pauvreté et de silence.', 'chasteté', 'Voto de castidade, de pobreza e de silêncio.'),
        x("La ____, dit Anselme, et surtout le silence, c'est dur.", 'chasteté', 'A castidade, diz Anselme, e principalmente o silêncio, é duro.'),
        x('Il a choisi la ____ et le fromage.', 'chasteté', 'Ele escolheu a castidade e o queijo.', 'pc'),
      ],
      explanation: {
        lead: 'Outra em **-té**. O adjetivo: **chaste**. Os votos se dizem **des vœux**, como os de Ano-Novo!',
        blocks: [
          block('Os votos', 'Dois tipos.', [
            ['mes meilleurs **vœux** !', 'feliz Ano-Novo!'],
          ]),
        ],
      },
    }),
    s('psaume', 'noun', {
      definition: 'chant religieux de la Bible',
      definitionPt: 'canto religioso da Bíblia',
      translationPt: 'salmo', english: 'psalm', gender: 'm', topics: ['music'],
      examples: [
        x('Un ____ chanté faux touche aussi le ciel.', 'psaume', 'Um salmo desafinado também toca o céu.'),
        x("Le ____ vingt-trois : « L'Éternel est mon berger. »", 'psaume', 'O salmo vinte e três: "O Senhor é o meu pastor."'),
        x('Cent cinquante ____ par semaine, par cœur.', 'psaumes', 'Cento e cinquenta salmos por semana, de cor.'),
      ],
      explanation: {
        lead: '"P" pronunciado: "psôm". O coral de monges: **le chant grégorien**.',
        blocks: [
          block('O canto', 'Sem instrumento nenhum.', [
            ['le chant **grégorien**', 'o canto gregoriano'],
          ]),
        ],
      },
    }),
    s('procession', 'noun', {
      definition: 'défilé religieux',
      definitionPt: 'desfile religioso',
      translationPt: 'procissão', english: 'procession', gender: 'f', topics: ['people', 'hobbies'],
      examples: [
        x('La ____ avance, la mer aussi.', 'procession', 'A procissão avança, o mar também.'),
        x('Une ____ de fourmis vers la confiture.', 'procession', 'Uma procissão de formigas para a geleia.'),
        x('Les ____ traversaient la baie avec des bougies.', 'processions', 'As procissões atravessavam a baía com velas.', 'im'),
      ],
      explanation: {
        lead: 'Seis da tarde, fila no pedágio: **une procession de voitures**.',
        blocks: [
          block('Um por um', 'Paciência.', [
            ['à la queue **leu leu**', 'em fila indiana'],
          ]),
        ],
      },
    }),
    s('paroisse', 'noun', {
      definition: "quartier dépendant d'une église",
      definitionPt: 'bairro que depende de uma igreja',
      translationPt: 'paróquia', english: 'parish', gender: 'f', topics: ['places', 'people'],
      examples: [
        x('La ____ organise un loto endiablé.', 'paroisse', 'A paróquia organiza um bingo animadíssimo.'),
        x('Dans ma ____, tout le monde chante trop vite.', 'paroisse', 'Na minha paróquia, todo mundo canta rápido demais.'),
        x('Trois ____ pour un seul curé fatigué.', 'paroisses', 'Três paróquias para um só padre cansado.'),
      ],
      explanation: {
        lead: '**Prêcher pour sa paroisse**: puxar a sardinha para a própria brasa.',
        blocks: [
          block('A sardinha', 'Todo vendedor.', [
            ['prêcher pour sa **paroisse**', 'puxar a brasa para a sua sardinha'],
          ]),
        ],
      },
    }),
    s('enfer', 'noun', {
      definition: 'lieu de souffrance après la mort ; aussi, situation terrible',
      definitionPt: 'lugar de sofrimento depois da morte; também, situação terrível',
      translationPt: 'inferno', english: 'hell', gender: 'm', topics: ['feelings'],
      antonym: ['paradis', 'paraíso'],
      examples: [
        x("L'____, c'est les autres, dit Sartre dans le métro.", 'enfer', 'O inferno são os outros, diz Sartre no metrô.'),
        x("Une chaleur d'____ dans la sacristie.", 'enfer', 'Um calor infernal na sacristia.'),
        x("Mon voisin apprend la batterie : l'____ !", 'enfer', 'O meu vizinho está aprendendo bateria: o inferno!'),
      ],
      explanation: {
        lead: '"Ã-fér". Gíria: **c\'est d\'enfer !** é um elogio!',
        blocks: [
          block('Elogio', 'Contrário do susto.', [
            ["une soirée d'**enfer** !", 'uma festa sensacional!'],
          ]),
        ],
      },
    }),
    s('démon', 'noun', {
      definition: 'esprit du mal',
      definitionPt: 'espírito do mal',
      translationPt: 'demônio', english: 'demon', gender: 'm', topics: ['people'],
      examples: [
        x('Un petit ____ vert dans la marge du livre.', 'démon', 'Um demoniozinho verde na margem do livro.'),
        x("Le ____ de minuit : l'envie de fromage.", 'démon', 'O demônio da meia-noite: a vontade de queijo.'),
        x('Il lutte contre ses ____, et contre le réveil.', 'démons', 'Ele luta contra os seus demônios, e contra o despertador.'),
      ],
      explanation: {
        lead: '**Le démon de midi**: a crise dos quarenta! Moto, namorada nova...',
        blocks: [
          block('Crise da meia-idade', 'Compra uma moto.', [
            ['le **démon** de midi', 'a crise da meia-idade'],
          ]),
        ],
      },
    }),
    s('Bible', 'noun', {
      definition: 'livre sacré des chrétiens',
      definitionPt: 'livro sagrado dos cristãos',
      translationPt: 'Bíblia', english: 'Bible', gender: 'f', topics: ['people', 'communication'],
      examples: [
        x('La ____ de mamie est pleine de fleurs séchées.', 'Bible', 'A Bíblia da vovó está cheia de flores secas.'),
        x('Une ____ copiée à la main en quinze mois.', 'Bible', 'Uma Bíblia copiada à mão em quinze meses.'),
        x("Ce livre de cuisine, c'est ma ____.", 'Bible', 'Este livro de receitas é a minha Bíblia.'),
      ],
      explanation: {
        lead: 'Quer dizer "livros", no plural, em grego. De lá vem **bibliothèque**.',
        blocks: [
          block('Livros', 'A família.', [
            ['une **bibliothèque**', 'uma biblioteca'],
          ]),
        ],
      },
    }),
    s('sermon', 'noun', {
      definition: 'discours religieux ; aussi, longue leçon de morale',
      definitionPt: 'discurso religioso; também, longa lição de moral',
      translationPt: 'sermão', english: 'sermon', gender: 'm', topics: ['communication'],
      examples: [
        x('Le ____ dure, un bébé proteste.', 'sermon', 'O sermão está demorando, um bebê protesta.'),
        x("J'ai eu droit à un ____ sur mes chaussettes.", 'sermon', 'Ganhei um sermão sobre as minhas meias.', 'pc'),
        x("Les ____ d'Anselme finissent en recette.", 'sermons', 'Os sermões de Anselme terminam em receita.'),
      ],
      explanation: {
        lead: 'Igual a nós, na igreja e em casa. O verbo: **sermonner**.',
        blocks: [
          block('Em casa', 'De braços cruzados.', [
            ['épargne-moi ton **sermon** !', 'me poupe do sermão!'],
          ]),
        ],
      },
    }),
    s('baptiser', 'verb', {
      definition: "donner un nom à un enfant avec de l'eau ; aussi, nommer",
      definitionPt: 'dar um nome a uma criança com água; também, nomear',
      translationPt: 'batizar', english: 'to baptize', topics: ['actions', 'family'],
      examples: [
        x('On ____ le bébé, il crie en latin.', 'baptise', 'A gente batiza o bebê, ele grita em latim.'),
        x('Ils ont ____ le bus « Miel ».', 'baptisé', 'Eles batizaram o ônibus de "Mel".', 'pc'),
        x('Il aime ____ ses plantes.', 'baptiser', 'Ele gosta de batizar as plantas.', 'inf'),
      ],
      explanation: {
        lead: '"P" mudo: "ba-ti-zê"! Também em **baptême**: "ba-tém".',
        blocks: [
          block('O "p" fantasma', 'Escrito, nunca dito.', [
            ['le **baptême** du bus', 'o batismo do ônibus'],
          ]),
        ],
      },
    }),
    s('athée', 'noun', {
      definition: 'personne qui ne croit pas en Dieu',
      definitionPt: 'pessoa que não acredita em Deus',
      translationPt: 'ateu', english: 'atheist', gender: 'm', topics: ['people'],
      antonym: ['croyant', 'crente'],
      examples: [
        x('Un ____ et un moine partagent une omelette.', 'athée', 'Um ateu e um monge dividem uma omelete.'),
        x('Une ____ qui adore les cathédrales.', 'athée', 'Uma ateia que adora catedrais.'),
        x('Les ____ aussi disent « mon Dieu ! ».', 'athées', 'Os ateus também dizem "meu Deus!".'),
      ],
      explanation: {
        lead: 'Termina em **-ée** no masculino também: **un athée**. Em dúvida: **agnostique**.',
        blocks: [
          block('Em dúvida', 'Nem sim nem não.', [
            ['je suis **agnostique**', 'sou agnóstico'],
          ]),
        ],
      },
    }),
    s('théologie', 'noun', {
      definition: 'étude de Dieu et de la religion',
      definitionPt: 'estudo de Deus e da religião',
      translationPt: 'teologia', english: 'theology', gender: 'f', topics: ['work'],
      examples: [
        x('Dix ans de ____ pour dire : « je ne sais pas ».', 'théologie', 'Dez anos de teologia para dizer: "não sei".'),
        x('La ____ et la cuisine demandent de la patience.', 'théologie', 'A teologia e a cozinha pedem paciência.'),
        x('Il a quitté la ____ pour les crêpes.', 'théologie', 'Ele largou a teologia pelos crepes.', 'pc'),
      ],
      explanation: {
        lead: '**-logie**: o estudo de. **Biologie**, **psychologie**, e até **œnologie**, a do barão.',
        blocks: [
          block('A do barão', '"Ê-no-lo-ji".', [
            ["l'**œnologie**", 'a enologia'],
          ]),
        ],
      },
    }),
    s('enterrer', 'verb', {
      definition: 'mettre un mort ou un objet sous la terre',
      definitionPt: 'pôr um morto ou um objeto debaixo da terra',
      translationPt: 'enterrar', english: 'to bury', topics: ['actions'],
      antonym: ['déterrer', 'desenterrar'],
      examples: [
        x('Le chien ____ ma télécommande.', 'enterre', 'O cachorro enterra o meu controle remoto.'),
        x("On l'a ____ avec sa pipe.", 'enterré', 'Ele foi enterrado com o cachimbo.', 'pc'),
        x('On ne va pas ____ ce projet sans gâteau.', 'enterrer', 'Não vamos enterrar este projeto sem bolo.', 'inf'),
      ],
      explanation: {
        lead: 'Despedida de solteiro: **enterrer sa vie de garçon**! A cerimônia: **un enterrement**.',
        blocks: [
          block('Despedida de solteiro', 'Sem terra nenhuma.', [
            ['**enterrer** sa vie de garçon', 'fazer despedida de solteiro'],
          ]),
        ],
      },
    }),
    s('malédiction', 'noun', {
      definition: 'paroles qui portent malheur',
      definitionPt: 'palavras que trazem desgraça',
      translationPt: 'maldição', english: 'curse', gender: 'f', topics: ['communication', 'feelings'],
      antonym: ['bénédiction', 'bênção'],
      examples: [
        x("Une ____ frappe l'imprimante du bureau.", 'malédiction', 'Uma maldição atinge a impressora do escritório.'),
        x("La ____ du dernier biscuit : personne n'ose.", 'malédiction', 'A maldição do último biscoito: ninguém ousa.'),
        x('Des ____ gravées sur les livres volés.', 'malédictions', 'Maldições gravadas nos livros roubados.'),
      ],
      explanation: {
        lead: 'Os copistas escreviam mesmo maldições contra ladrões de livros! O verbo: **maudire**.',
        blocks: [
          block('O verbo', 'Segunda, sete da manhã.', [
            ['**maudit** réveil !', 'maldito despertador!'],
          ]),
        ],
      },
    }),
    s('temple', 'noun', {
      definition: 'bâtiment religieux, surtout antique ou protestant',
      definitionPt: 'construção religiosa, principalmente antiga ou protestante',
      translationPt: 'templo', english: 'temple', gender: 'm', topics: ['home', 'places'],
      examples: [
        x('Un ____ grec avec vue sur le supermarché.', 'temple', 'Um templo grego com vista para o supermercado.'),
        x('Le stade est son ____, le hot-dog son repas sacré.', 'temple', 'O estádio é o templo dele, o cachorro-quente é a refeição sagrada.'),
        x('Des ____ cachés dans la jungle.', 'temples', 'Templos escondidos na selva.'),
      ],
      explanation: {
        lead: 'Na França, os protestantes vão ao **temple**; os católicos, à **église**.',
        blocks: [
          block('O das compras', 'No sábado.', [
            ['un **temple** de la consommation', 'um templo do consumo'],
          ]),
        ],
      },
    }),
    s('superstition', 'noun', {
      definition: 'croyance à la chance ou au malheur sans raison',
      definitionPt: 'crença na sorte ou no azar sem razão',
      translationPt: 'superstição', english: 'superstition', gender: 'f', topics: ['feelings'],
      examples: [
        x("Par ____, il ne pose jamais le pain à l'envers.", 'superstition', 'Por superstição, ele nunca põe o pão de cabeça para baixo.'),
        x('Une ____ de marin : pas de lapin à bord.', 'superstition', 'Uma superstição de marinheiro: nada de coelho a bordo.'),
        x('Mes ____ me coûtent cher en sel.', 'superstitions', 'As minhas superstições me custam caro em sal.'),
      ],
      explanation: {
        lead: 'Pão virado é francês: era o pão reservado ao carrasco. Vire de volta, rápido!',
        blocks: [
          block('Contra o azar', 'Dedos na madeira.', [
            ['**touchons** du bois !', 'vamos bater na madeira!'],
          ]),
        ],
      },
    }),
    s('tentation', 'noun', {
      definition: "envie de faire une chose qu'on ne devrait pas",
      definitionPt: 'vontade de fazer uma coisa que não se deveria',
      translationPt: 'tentação', english: 'temptation', gender: 'f', topics: ['feelings'],
      examples: [
        x('La ____ habite la vitrine du boulanger.', 'tentation', 'A tentação mora na vitrine do padeiro.'),
        x('Il a résisté à la ____, cinq secondes.', 'tentation', 'Ele resistiu à tentação, por cinco segundos.', 'pc'),
        x('Les ____ arrivent toujours à seize heures.', 'tentations', 'As tentações sempre chegam às quatro da tarde.'),
      ],
      explanation: {
        lead: 'De **tenter**: tentar nos dois sentidos. **Ça me tente !**: "me apetece!".',
        blocks: [
          block('Quer?', 'Resposta honesta.', [
            ['ça te **tente** ?', 'você topa? tem vontade?'],
          ]),
        ],
      },
    }),
    s('humilité', 'noun', {
      definition: 'qualité de celui qui ne se croit pas supérieur',
      definitionPt: 'qualidade de quem não se acha superior',
      translationPt: 'humildade', english: 'humility', gender: 'f', topics: ['people'],
      antonym: ['orgueil', 'orgulho'],
      examples: [
        x('Son ____ est la plus grande du monde, dit-il.', 'humilité', 'A humildade dele é a maior do mundo, diz ele.'),
        x("L'____ s'apprend en montant neuf cents marches.", 'humilité', 'A humildade se aprende subindo novecentos degraus.'),
        x('Avec ____, il accepte la deuxième part.', 'humilité', 'Com humildade, ele aceita o segundo pedaço.'),
      ],
      explanation: {
        lead: 'De **humus**, a terra. O contrário tem cara difícil: **l\'orgueil**, "or-gëi".',
        blocks: [
          block('O contrário', 'Desafio de ortografia.', [
            ["l'**orgueil**", 'o orgulho'],
          ]),
        ],
      },
    }),
    s('pasteur', 'noun', {
      definition: 'chef religieux protestant ; aussi, gardien de moutons (ancien)',
      definitionPt: 'líder religioso protestante; também, guardador de ovelhas (antigo)',
      translationPt: 'pastor', english: 'pastor', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ joue de la guitare électrique.', 'pasteur', 'O pastor toca guitarra elétrica.'),
        x('Une femme ____ marie deux boulangers.', 'pasteur', 'Uma pastora casa dois padeiros.'),
        x('Les ____ protestants peuvent se marier.', 'pasteurs', 'Os pastores protestantes podem se casar.'),
      ],
      explanation: {
        lead: 'O das ovelhas, hoje: **un berger**. E o do leite **pasteurisé** é Louis Pasteur!',
        blocks: [
          block('O das ovelhas', 'Com cachorro.', [
            ['un **berger** et son chien', 'um pastor e o seu cachorro'],
          ]),
        ],
      },
    }),
    s('chrétien', 'noun', {
      definition: 'personne qui croit en Jésus-Christ',
      definitionPt: 'pessoa que acredita em Jesus Cristo',
      translationPt: 'cristão', english: 'Christian', gender: 'm', topics: ['people'],
      examples: [
        x('Un ____ et un musulman gardent la même baie.', 'chrétien', 'Um cristão e um muçulmano cuidam da mesma baía.'),
        x('Une ____ orthodoxe allume une bougie.', 'chrétienne', 'Uma cristã ortodoxa acende uma vela.'),
        x('Les premiers ____ se cachaient sous Rome.', 'chrétiens', 'Os primeiros cristãos se escondiam debaixo de Roma.', 'im'),
      ],
      explanation: {
        lead: 'Sem maiúscula em francês, como as outras religiões: **chrétien, juif, musulman**.',
        blocks: [
          block('Sem maiúscula', 'A regra.', [
            ['**juif**, musulman, bouddhiste', 'judeu, muçulmano, budista'],
          ]),
        ],
      },
    }),
    s('bonté', 'noun', {
      definition: "qualité d'une personne qui fait le bien",
      definitionPt: 'qualidade de uma pessoa que faz o bem',
      translationPt: 'bondade', english: 'kindness', gender: 'f', topics: ['people', 'feelings'],
      antonym: ['méchanceté', 'maldade'],
      examples: [
        x("Sa ____ se mesure en parts d'omelette.", 'bonté', 'A bondade dele se mede em pedaços de omelete.'),
        x('____ divine ! Il a parlé quatre heures !', 'Bonté', 'Santo Deus! Ele falou por quatro horas!'),
        x('Par ____, elle a ri à sa blague.', 'bonté', 'Por bondade, ela riu da piada dele.', 'pc'),
      ],
      explanation: {
        lead: 'De **bon**, **bonne**. Outra: **beau**, **beauté**. Susto educado: **bonté divine !**',
        blocks: [
          block('Beleza', 'A mesma receita.', [
            ['la **beauté**', 'a beleza'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Avoir la foi', {
      definition: 'croire fermement en Dieu ou en quelque chose',
      definitionPt: 'Sem provas, sem mapa. E ela sobe sorrindo.',
      translationPt: 'ter fé', english: 'To have faith', topics: ['feelings'],
      example: { text: 'Pour monter là-haut en août, il faut avoir la ____.', answer: 'foi', wrong: ['fois', 'foie', 'loi'], pt: 'Para subir lá em agosto, é preciso ter fé.' },
      explanation: {
        lead: 'Os três sons iguais de Chamonix: **foi**, **foie**, **fois**.',
        blocks: [
          block('Piada pronta', 'Os três juntos.', [
            ['il était une **fois**, une marchande de **foie**', 'era uma vez uma vendedora de fígado'],
          ]),
        ],
      },
    }),
    p("S'en remettre à Dieu", {
      definition: 'laisser le Ciel ou le hasard décider',
      definitionPt: 'O freio falhou. Ele largou o volante e juntou as mãos.',
      translationPt: 'entregar nas mãos de Deus', english: "To leave it in God's hands", topics: ['feelings'],
      example: { text: "Le moteur fume : il ne reste qu'à s'en remettre à ____.", answer: 'Dieu', wrong: ['deux', 'lieu', 'Dieux'], pt: 'O motor está soltando fumaça: só resta entregar nas mãos de Deus.' },
      explanation: {
        lead: "Vale também para o mecânico: **je m'en remets à vous**.",
        blocks: [
          block('Ao especialista', 'Confie.', [
            ["je m'en **remets** à vous", 'deixo em suas mãos'],
          ]),
        ],
      },
    }),
    p('Faire vœu de silence', {
      definition: 'promettre de ne plus parler',
      definitionPt: 'Mão no coração, boca fechada. Por onze minutos.',
      translationPt: 'fazer voto de silêncio', english: 'To take a vow of silence', topics: ['communication'],
      example: { text: 'Anselme a tenté trois fois de faire ____ de silence.', answer: 'vœu', wrong: ['vœux', 'veut', 'peu'], pt: 'Anselme tentou três vezes fazer voto de silêncio.' },
      explanation: {
        lead: '**Vœu** soa como **veut**. Voto de urna é outro: **un vote**.',
        blocks: [
          block('Na urna', 'De quatro em quatro anos.', [
            ['un **vote** secret', 'um voto secreto'],
          ]),
        ],
      },
    }),
    p('Se retirer du monde', {
      definition: 'vivre loin des autres et de la société',
      definitionPt: 'Sem telefone, sem visitas. Uma horta e o vento.',
      translationPt: 'retirar-se do mundo', english: 'To withdraw from the world', topics: ['people'],
      example: { text: 'Il voulait se retirer du ____, mais pas sans son chat.', answer: 'monde', wrong: ['mode', 'montre', 'bond'], pt: 'Ele queria se retirar do mundo, mas não sem o gato.' },
      explanation: {
        lead: 'Multidão também: **il y a du monde**, está cheio!',
        blocks: [
          block('Multidão', 'Sábado no shopping.', [
            ['il y a du **monde** !', 'está cheio de gente!'],
          ]),
        ],
      },
    }),
    p('Être aux anges', {
      definition: 'être extrêmement heureux',
      definitionPt: 'Ganhou o anel, a moto e o cachorro. No mesmo dia.',
      translationPt: 'estar no céu', english: 'To be over the moon', topics: ['feelings'],
      example: { text: 'Avec cette omelette, tu vas être aux ____.', answer: 'anges', wrong: ['ange', 'angles', 'oranges'], pt: 'Com esta omelete, você vai estar no céu.' },
      explanation: {
        lead: 'Nuvenzinha, sétimo céu e agora anjos: a felicidade francesa mora no alto.',
        blocks: [
          block('O anjo distraído', 'Silêncio de repente numa conversa.', [
            ['un **ange** passe', '(silêncio constrangedor na conversa)'],
          ]),
        ],
      },
    }),
    p('Il ne faut pas réveiller le chat qui dort', {
      definition: 'il ne faut pas rappeler un vieux problème',
      definitionPt: '"E aquela dívida de 2009?" Shhh!',
      translationPt: 'não cutuque onça com vara curta', english: 'Let sleeping dogs lie', topics: ['communication'],
      example: { text: 'Ne parle pas du voisin : il ne faut pas réveiller le ____ qui dort.', answer: 'chat', wrong: ['chats', 'chaud', 'plat'], pt: 'Não fale do vizinho: não se cutuca onça com vara curta.' },
      explanation: {
        lead: 'Onça aqui, gato lá, cachorro em inglês. Cada um dorme com o seu bicho.',
        blocks: [
          block('Soa igual', 'O que você toma quando ele arranha.', [
            ['un **chat** dort au **chaud**', 'um gato dorme no quentinho'],
          ]),
        ],
      },
    }),
    p('Un ange gardien', {
      definition: 'une personne qui te protège toujours',
      definitionPt: 'A desconhecida segurou o seu braço. O carro passou.',
      translationPt: 'um anjo da guarda', english: 'A guardian angel', topics: ['people', 'feelings'],
      example: { text: 'Le mécanicien du village a été notre ____ gardien.', answer: 'ange', wrong: ['anges', 'angle', 'danger'], pt: 'O mecânico da vila foi o nosso anjo da guarda.' },
      explanation: {
        lead: 'O do monte é um arcanjo, com espada. O seu pode vir de guincho.',
        blocks: [
          block('Obrigado', 'Para quem ajudou.', [
            ['tu es un **ange** !', 'você é um anjo!'],
          ]),
        ],
      },
    }),
    p('Se donner corps et âme', {
      definition: 'travailler à une chose avec toute son énergie',
      definitionPt: 'Ela pinta de manhã, sonha com tinta e esquece o jantar.',
      translationPt: 'entregar-se de corpo e alma', english: "To give it one's all", topics: ['actions', 'feelings'],
      example: { text: 'Un copiste devait se donner corps et ____ à son livre.', answer: 'âme', wrong: ['âmes', 'arme', 'âne'], pt: 'Um copista tinha de se entregar de corpo e alma ao livro.' },
      explanation: {
        lead: '**L\'âme** tem chapéu e soa "ám". Do latim **anima**, a mesma do "animal".',
        blocks: [
          block('Nenhuma alma', 'Rua deserta.', [
            ['pas **âme** qui vive', 'nem uma viva alma'],
          ]),
        ],
      },
    }),
    p('Avoir voix au ciel', {
      definition: 'être écouté par Dieu, pour plaisanter',
      definitionPt: 'Ela rezou por sol. Olhe só o céu.',
      translationPt: 'ter linha direta com o céu', english: 'To have a direct line to heaven', topics: ['feelings'],
      example: { text: 'Il fait beau ? Anselme doit avoir voix au ____ !', answer: 'ciel', wrong: ['ciels', 'sel', 'miel'], pt: 'Está fazendo sol? Anselme deve ter linha direta com o céu!' },
      explanation: {
        lead: 'Brincadeira daqui. A oficial é **avoir voix au chapitre**, que você viu em Estrasburgo, das reuniões de monges!',
        blocks: [
          block('O capítulo', 'Era a sala dos monges.', [
            ['la salle du **chapitre**', 'a sala do capítulo'],
          ]),
        ],
      },
    }),
    p("L'enfer est pavé de bonnes intentions", {
      definition: 'vouloir bien faire peut finir mal',
      definitionPt: 'Ele só queria ajudar. A cozinha está em chamas.',
      translationPt: 'de boas intenções o inferno está cheio', english: 'The road to hell is paved with good intentions', topics: ['actions', 'feelings'],
      example: { text: "Il voulait t'aider ? L'____ est pavé de bonnes intentions !", answer: 'enfer', wrong: ['hiver', 'envers', 'envie'], pt: 'Ele queria ajudar você? De boas intenções o inferno está cheio!' },
      explanation: {
        lead: 'O deles é calçado, bem francês: com **pavés**, paralelepípedos.',
        blocks: [
          block('No chão', 'Adeus, saltos.', [
            ['les **pavés** de Paris', 'os paralelepípedos de Paris'],
          ]),
        ],
      },
    }),
    p("Marcher sur l'eau", {
      definition: "croire qu'on peut tout réussir ; aussi, être en grande réussite",
      definitionPt: 'Nove vitórias seguidas. Ele nem olha mais para o chão.',
      translationPt: 'achar que pode tudo, estar com tudo', english: 'To walk on water', topics: ['feelings'],
      example: { text: "Depuis sa promotion, elle croit marcher sur l'____.", answer: 'eau', wrong: ['eaux', 'os', 'haut'], pt: 'Desde a promoção, ela acha que pode tudo.' },
      explanation: {
        lead: 'Aqui, na maré baixa, quase dá. Confira o horário antes!',
        blocks: [
          block('O horário', 'Decida a sua vida.', [
            ["l'heure de la **marée**", 'o horário da maré'],
          ]),
        ],
      },
    }),
    p('Suivre le mouvement', {
      definition: 'faire comme les autres sans réfléchir',
      definitionPt: 'Todos viraram à esquerda. Você também. Ninguém sabe por quê.',
      translationPt: 'ir na onda', english: 'To go with the flow', topics: ['actions', 'people'],
      example: { text: 'Pas besoin de plan, il suffit de suivre le ____.', answer: 'mouvement', wrong: ['mouvements', 'moment', 'monument'], pt: 'Não precisa de mapa, basta ir na onda.' },
      explanation: {
        lead: 'Ovelhas fazem isso por profissão: **un comportement moutonnier**.',
        blocks: [
          block('Maria vai com as outras', 'A palavra vem do bicho.', [
            ['être un **mouton**', 'ser maria vai com as outras'],
          ]),
        ],
      },
    }),
    p('Être excommunié', {
      definition: "être rejeté d'un groupe",
      definitionPt: 'Ele disse que não gosta de queijo. Silêncio geral.',
      translationPt: 'ser excomungado, banido do grupo', english: 'To be excommunicated', topics: ['people'],
      example: { text: "Dis du mal du beurre, et tu risques d'être ____ !", answer: 'excommunié', wrong: ['excommunier', 'communié', 'exclusif'], pt: 'Fale mal da manteiga e você corre o risco de ser excomungado!' },
      explanation: {
        lead: 'Da igreja ao grupo da família: "saiu do grupo".',
        blocks: [
          block('No grupo', 'Hoje, com um clique.', [
            ["**exclure** quelqu'un du groupe", 'excluir alguém do grupo'],
          ]),
        ],
      },
    }),
    p('Prêcher dans le désert', {
      definition: "parler sans que personne n'écoute",
      definitionPt: '"Desçam da areia! A maré!" Eles tiram mais uma foto.',
      translationPt: 'falar às paredes', english: 'To preach to deaf ears', topics: ['communication'],
      example: { text: 'Avec les touristes en tongs, on finit par prêcher dans le ____.', answer: 'désert', wrong: ['dessert', 'déserts', 'concert'], pt: 'Com os turistas de chinelo, a gente acaba falando às paredes.' },
      explanation: {
        lead: 'De João Batista. Um "s" só: **désert**; com dois, **dessert**, que é ouvido.',
        blocks: [
          block('Um "s" ou dois?', 'Um é seco, o outro é doce.', [
            ['un **dessert** dans le **désert**', 'uma sobremesa no deserto'],
          ]),
        ],
      },
    }),
    p('Faute avouée est à moitié pardonnée', {
      definition: 'reconnaître son erreur aide à être excusé',
      definitionPt: '"Fui eu que quebrei o vaso." Ela suspira e sorri.',
      translationPt: 'erro confessado é meio perdoado', english: 'A fault confessed is half redressed', topics: ['communication', 'feelings'],
      example: { text: "Dis la vérité à l'abbé : faute avouée est à moitié ____.", answer: 'pardonnée', wrong: ['pardonner', 'abandonnée', 'pardonnés'], pt: 'Diga a verdade ao abade: erro confessado é meio perdoado.' },
      explanation: {
        lead: 'Rima nas duas metades: **avouée**, **pardonnée**. Fácil de decorar.',
        blocks: [
          block('De quem é a culpa?', 'Não minha!', [
            ["c'est ma **faute**", 'a culpa é minha'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('montsaintmichel-baie', 'La traversée de la baie', {
      cefr: 'B2',
      summaryPt: 'Na maré baixa: sete quilômetros descalço e um guia que ri do perigo',
      topics: ['nature', 'transport'],
      dialogue: {
        scene: "À marée basse, un guide t'emmène à pied dans la baie. L'eau remontera ce soir.",
        scenePt: 'Na maré baixa, um guia leva você a pé pela baía. A água vai subir à noite.',
        partner: { name: 'Ronan, guide de la baie', icon: '🥾' },
        turns: [
          { speaker: 'them', text: 'Enlevez vos chaussures. Et suivez mes pas. Exactement.', pt: 'Tire os sapatos. E siga os meus passos. Exatamente.' },
          { speaker: 'you', text: "Le ____ a gardé ma chaussure droite. Je n'en ai plus qu'une !", answer: 'sable mouvant', wrong: ['sables mouvants', 'sable', 'sabot'], pt: 'A areia movediça ficou com o meu sapato direito. Só me resta um!' },
          { speaker: 'them', text: "Déjà ? On est partis il y a deux minutes ! Bon, l'autre aussi, alors.", pt: 'Já? A gente saiu há dois minutos! Bom, então tire o outro também.' },
          { speaker: 'you', text: "C'est froid ! Et ça bouge sous mes pieds.", pt: 'Está frio! E está se mexendo debaixo dos meus pés.', wrong: ["C'est froid ! Et ça bouge sous mon pieds.", "C'est froide ! Et ça bouges sous mes pieds.", 'Est froid ! Et ça bouge sous mes pieds.'] },
          { speaker: 'them', text: "C'est normal. Tapez du pied : le sable devient liquide. Regardez.", pt: 'É normal. Bata o pé: a areia fica líquida. Olhe.' },
          { speaker: 'you', text: "On s'est ____ jusqu'aux genoux. Tirez-moi de là !", answer: 'enlisés', wrong: ['enlisions', 'enlisent', 'enlise'], pt: 'A gente atolou até os joelhos. Me tire daqui!' },
          { speaker: 'them', text: "Penchez-vous en arrière. Doucement. Une jambe, puis l'autre. Voilà.", pt: 'Incline-se para trás. Devagar. Uma perna, depois a outra. Pronto.' },
          { speaker: 'you', text: 'Et la mer, elle revient quand ?', pt: 'E o mar, volta quando?', wrong: ['Et la mer, elle reviens quand ?', 'Et la mer, elle revient combien ?', 'Et la mer, il revient quand ?'] },
          { speaker: 'them', text: 'Dans quatre heures. Vite. Comme un cheval, disent les vieux.', pt: 'Daqui a quatro horas. Rápido. Como um cavalo, dizem os velhos.' },
          { speaker: 'you', text: 'Un cheval qui court ou qui dort ?', pt: 'Um cavalo que corre ou que dorme?', wrong: ['Un cheval que court ou que dort ?', 'Un cheval qui cours ou qui dors ?', 'Un chevaux qui court ou qui dort ?'] },
          { speaker: 'them', text: 'Ha ha ! Un cheval pressé. Regardez là-bas : des touristes, sans guide.', pt: 'Ha, ha! Um cavalo com pressa. Olhe lá: turistas, sem guia.' },
          { speaker: 'you', text: 'Avec les touristes en tongs, on finit par prêcher dans le ____.', answer: 'désert', wrong: ['dessert', 'déserts', 'concert'], pt: 'Com os turistas de chinelo, a gente acaba falando às paredes.' },
          { speaker: 'them', text: "Je crie quand même. C'est mon métier. HÉ ! PAR ICI !", pt: 'Eu grito mesmo assim. É o meu trabalho. EI! POR AQUI!' },
          { speaker: 'you', text: 'Les ____ ont priorité, et ils le savent. Ils les suivent, au moins ?', answer: 'moutons', wrong: ['mouton', 'motos', 'mousquetons'], pt: 'As ovelhas têm preferência, e sabem disso. Pelo menos eles estão seguindo elas?' },
          { speaker: 'them', text: "Les moutons connaissent l'heure. Oui, ils les suivent ! Sauvés par des moutons.", pt: 'As ovelhas sabem o horário. Sim, estão seguindo! Salvos por ovelhas.' },
          { speaker: 'you', text: "La ____ est vide, à part un pigeon pieux. C'est là qu'on arrive ?", answer: 'nef', wrong: ['nefs', 'nerf', 'nez'], pt: 'A nave está vazia, fora um pombo devoto. É lá que a gente chega?' },
          { speaker: 'them', text: "Non, d'abord, l'omelette. Dieu comprend.", pt: 'Não, primeiro a omelete. Deus entende.' },
          { speaker: 'you', text: "L'____ du Mont coûte un bras. Je l'ai lu sur la carte !", answer: 'omelette', wrong: ['omelettes', 'ombre', 'assiette'], pt: 'A omelete do monte custa os olhos da cara. Eu li no cardápio!' },
          { speaker: 'them', text: "Quarante euros. Mais elle est légère comme l'écume.", pt: 'Quarenta euros. Mas é leve como a espuma do mar.' },
          { speaker: 'you', text: "Il a résisté à la ____, cinq secondes. Moi, je n'essaie même pas.", answer: 'tentation', wrong: ['tentations', 'tension', 'terrain'], pt: 'Ele resistiu à tentação, por cinco segundos. Eu nem tento.' },
          { speaker: 'them', text: "Ha ha ! Et ici, vous avez gagné l'appétit. Et perdu une chaussure.", pt: 'Ha, ha! E aqui você ganhou o apetite. E perdeu um sapato.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Frère Anselme pense que le silence est inutile. Toi, tu trouves que se taire fait du bien.',
      scenePt: 'O irmão Anselme acha que o silêncio é inútil. Você acha que calar faz bem.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Trois fois, j'ai promis de me taire. Trois fois ! La première a duré une soupe.", pt: 'Três vezes eu prometi me calar. Três vezes! A primeira durou uma sopa.' },
        { speaker: 'you', text: "Vœu de ____, de pauvreté et de silence. C'est beaucoup, non ?", answer: 'chasteté', wrong: ['chastetés', 'chaussette', 'charrette'], pt: 'Voto de castidade, de pobreza e de silêncio. É muita coisa, não?' },
        { speaker: 'them', text: 'Les deux premiers, facile ! Mais me taire... Un moine silencieux est un livre fermé.', pt: 'Os dois primeiros, fácil! Mas me calar... Um monge calado é um livro fechado.' },
        { speaker: 'you', text: 'Un livre fermé, on peut le lire plus tard.', pt: 'Um livro fechado, a gente pode ler mais tarde.', wrong: ['Un livre fermé, on peux le lire plus tard.', 'Un livre fermé, on peut lire le plus tard.', 'Une livre fermée, on peut le lire plus tard.'] },
        { speaker: 'them', text: "Oh ! C'est joli ! Attends, je le raconte à frère Paul. Et au facteur.", pt: 'Oh! Que bonito! Espere, vou contar ao irmão Paul. E ao carteiro.' },
        { speaker: 'you', text: "On ne peut pas ____ à côté d'un âne. Écoute la mer, une minute.", answer: 'méditer', wrong: ['médité', 'méditons', 'méditez'], pt: 'Não dá para meditar ao lado de um jumento. Escute o mar, um minuto.' },
        { speaker: 'them', text: "L'âne, c'est moi ? ... D'accord. Une minute. ... ... C'est long, une minute !", pt: 'O jumento sou eu? ... Está bem. Um minuto. ... ... Um minuto é muito tempo!' },
        { speaker: 'you', text: 'Tu as tenu onze secondes. Bravo.', pt: 'Você aguentou onze segundos. Parabéns.', wrong: ['Tu as tenir onze secondes. Bravo.', 'Tu es tenu onze secondes. Bravo.', 'Tu a tenu onze secondes. Bravo.'] },
        { speaker: 'them', text: 'Onze ! Mon record ! Mais dis-moi, sans mots, comment consoler un ami ?', pt: 'Onze! O meu recorde! Mas me diga, sem palavras, como consolar um amigo?' },
        { speaker: 'you', text: "Parfois, on s'assoit à côté de lui, c'est tout.", pt: 'Às vezes, a gente se senta ao lado dele, só isso.', wrong: ["Parfois, on s'assoit à côté de lui, c'est tous.", "Parfois, on assoit se à côté de lui, c'est tout.", "Parfois, on s'assois à côté de il, c'est tout."] },
        { speaker: 'them', text: "... Quand mon frère est mort, l'abbé a fait ça. Il n'a rien dit. J'avais oublié.", pt: '... Quando o meu irmão morreu, o abade fez isso. Não disse nada. Eu tinha esquecido.' },
        { speaker: 'you', text: "Un silence ____ avant la première cloche. C'est celui que je préfère.", answer: 'mystique', wrong: ['mystiques', 'mystère', 'mystérieux'], pt: 'Um silêncio místico antes do primeiro sino. É o meu preferido.' },
        { speaker: 'them', text: "Moi, j'aime la cloche. Mais avant... oui. Avant, il y a quelque chose.", pt: 'Eu gosto do sino. Mas antes... sim. Antes, tem alguma coisa.' },
        { speaker: 'you', text: 'Anselme a tenté trois fois de faire ____ de silence.', answer: 'vœu', wrong: ['vœux', 'veut', 'peu'], pt: 'Anselme tentou três vezes fazer voto de silêncio.' },
        { speaker: 'them', text: 'Et si je parle en dormant ? Ça compte ?', pt: 'E se eu falar dormindo? Conta?' },
        { speaker: 'you', text: "Non, là, c'est l'agneau qui écoute.", pt: 'Não, aí quem escuta é o cordeiro.', wrong: ["Non, là, c'est l'agneau que écoute.", "Non, là, c'est l'agneau qui écoutes.", "Non, là, est l'agneau qui écoute."] },
        { speaker: 'them', text: 'Une quatrième, alors ? Une heure. Non, une demi-heure !', pt: 'Uma quarta, então? Uma hora. Não, meia hora!' },
        { speaker: 'you', text: '____ divine ! Il a parlé quatre heures ! Commence par cinq minutes.', answer: 'Bonté', wrong: ['Bontés', 'Boîte', 'Botte'], pt: 'Santo Deus! Ele falou por quatro horas! Comece com cinco minutos.' },
        { speaker: 'them', text: "Ça aussi, c'est de la bonté. Tu as raison.", pt: 'Isso também é bondade. Você tem razão.' },
        { speaker: 'you', text: "L'____ s'apprend en montant neuf cents marches. Le silence aussi, peut-être.", answer: 'humilité', wrong: ['humilités', 'humidité', 'humoriste'], pt: 'A humildade se aprende subindo novecentos degraus. O silêncio também, talvez.' },
        { speaker: 'them', text: 'Cinq minutes. Avec toi, à côté. Et après, je te raconte tout.', pt: 'Cinco minutos. Com você, ao lado. E depois eu conto tudo.' },
      ],
    },
    {
      scene: 'La marée monte et des pèlerins veulent encore traverser à pied. Anselme et toi, vous les retenez.',
      scenePt: 'A maré está subindo e peregrinos ainda querem atravessar a pé. Anselme e você tentam segurá-los.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Ils sont quarante, avec des bannières, et ils n'écoutent pas ! Moi, j'ai déjà tout dit !", pt: 'São quarenta, com estandartes, e não escutam! Eu já disse tudo!' },
        { speaker: 'you', text: 'La ____ avance, la mer aussi. Parle moins et crie plus !', answer: 'procession', wrong: ['processions', 'pression', 'protection'], pt: 'A procissão avança, o mar também. Fale menos e grite mais!' },
        { speaker: 'them', text: 'Leur chef dit que Dieu ouvrira la mer.', pt: 'O chefe deles diz que Deus vai abrir o mar.' },
        { speaker: 'you', text: 'Dieu a aussi inventé les horaires de marée.', pt: 'Deus também inventou os horários da maré.', wrong: ['Dieu a aussi inventer les horaires de marée.', 'Dieu est aussi inventé les horaires de marée.', 'Dieu a aussi inventé les horaire de marée.'] },
        { speaker: 'them', text: "Ha ! Il réfléchit. Il dit qu'ils ont la foi.", pt: 'Ha! Ele está pensando. Diz que eles têm fé.' },
        { speaker: 'you', text: "Une charrette s'est ____ dans la baie. Elle avait la foi aussi ?", answer: 'engloutie', wrong: ['engloutissions', 'engloutissent', 'engloutit'], pt: 'Uma carroça foi engolida pela baía. Ela também tinha fé?' },
        { speaker: 'them', text: "Et un très bon cheval ! Une dame retire son pied de l'eau.", pt: 'E um cavalo muito bom! Uma senhora tirou o pé da água.' },
        { speaker: 'you', text: "Montre-leur l'eau, là, derrière eux.", pt: 'Mostre a água para eles, ali, atrás deles.', wrong: ["Montre-les l'eau, là, derrière eux.", "Montre-leur l'eau, là, derrière leur.", "Montres-leur l'eau, là, derrière ils."] },
        { speaker: 'them', text: "C'est vrai ! Je crie : « Derrière vous ! » Ils se retournent.", pt: 'É verdade! Vou gritar: "Atrás de vocês!". Eles estão se virando.' },
        { speaker: 'you', text: 'On voit le ____ avant le village. Dis-leur de le suivre !', answer: 'clocher', wrong: ['clochers', 'cloche', 'rocher'], pt: 'A gente vê o campanário antes da vila. Diga para eles o seguirem!' },
        { speaker: 'them', text: "Oh... L'eau est déjà aux genoux du dernier. Il recule !", pt: 'Oh... A água já está nos joelhos do último. Ele está recuando!' },
        { speaker: 'you', text: "Les ____ d'Anselme finissent en recette. On a combien de temps ?", answer: 'sermons', wrong: ['sermon', 'serments', 'serpents'], pt: 'Os sermões de Anselme terminam em receita. Quanto tempo a gente tem?' },
        { speaker: 'them', text: "Aujourd'hui, il finira en deux mots : MONTEZ VITE !", pt: 'Hoje ele vai terminar em duas palavras: SUBAM RÁPIDO!' },
        { speaker: 'you', text: 'La rue est si ____ que les chats prennent le bus. Mais elle est sèche !', answer: 'escarpée', wrong: ['escarpé', 'escarpés', 'escalier'], pt: 'A rua é tão íngreme que os gatos pegam o ônibus. Mas está seca!' },
        { speaker: 'them', text: 'Ils montent ! Quarante, et la bannière ! Le chef me serre la main.', pt: 'Estão subindo! Quarenta, e o estandarte! O chefe está apertando a minha mão.' },
        { speaker: 'you', text: 'Le mécanicien du village a été notre ____ gardien.', answer: 'ange', wrong: ['anges', 'angle', 'danger'], pt: 'O mecânico da vila foi o nosso anjo da guarda.' },
        { speaker: 'them', text: "Un mécanicien ? Ah ! Moi, c'est l'archange. Il a l'épée, j'ai la voix.", pt: 'Um mecânico? Ah! O meu é o arcanjo. Ele tem a espada, eu tenho a voz.' },
        { speaker: 'you', text: 'Ta voix a sauvé quarante personnes.', pt: 'A sua voz salvou quarenta pessoas.', wrong: ['Ton voix a sauvé quarante personnes.', 'Ta voix as sauvé quarante personnes.', 'Ta voix a sauver quarante personnes.'] },
        { speaker: 'them', text: 'Et la tienne aussi. On les fait manger, maintenant ?', pt: 'E a sua também. Vamos dar comida a eles agora?' },
        { speaker: 'you', text: 'Oui, vingt omelettes et des chaussettes sèches.', pt: 'Sim, vinte omeletes e meias secas.', wrong: ['Oui, vingts omelettes et des chaussettes sèches.', 'Oui, vingt omelettes et des chaussettes secs.', 'Oui, vingt omelettes et de chaussettes sèches.'] },
        { speaker: 'them', text: 'Tu vois ! Parler, ça sert ! ... Mais ce soir, je me tais. Cinq minutes.', pt: 'Está vendo! Falar serve! ... Mas hoje à noite eu me calo. Cinco minutos.' },
      ],
    },
  ],
}
