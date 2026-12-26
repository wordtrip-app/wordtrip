import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 48: Lake Assal. The lowest point of Africa: salt, blinding light, fifty degrees and dry
// jokes.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:24'].boss

export const phase48: Phase = {
  id: 'fr:b1:24',
  number: 48,
  cefr: 'B1',
  city: 'Lago Assal',
  region: 'Djibuti',
  arrival: 'A estrada desce, desce, passa o nível do mar e continua descendo. Lá embaixo, um lago turquesa com borda branca. Não é neve. O termômetro ri de você.',
  senses: [
    s('évaporer', 'verb', {
      definition: "avec « se », devenir de l'air, pour l'eau",
      definitionPt: 'com "se", virar ar, para a água',
      translationPt: 'evaporar', english: 'to evaporate', topics: ['nature'],
      examples: [
        x("L'eau s'____, le sel reste.", 'évapore', 'A água evapora, o sal fica.'),
        x("Mon café s'est ____ !", 'évaporé', 'O meu café evaporou!', 'pc'),
        x('Le soleil fait ____ le lac.', 'évaporer', 'O sol faz o lago evaporar.', 'inf'),
      ],
      explanation: {
        lead: 'Com "se": **l\'eau s\'évapore**. Dentro está **vapeur**, o vapor.',
        blocks: [
          block('Sumiu', 'Do lago ao salário.', [
            ["mon salaire s'est **évaporé**", 'o meu salário evaporou'],
          ]),
        ],
      },
    }),
    s('saler', 'verb', {
      definition: 'mettre du sel',
      definitionPt: 'pôr sal',
      translationPt: 'salgar', english: 'to salt', topics: ['actions', 'food'],
      examples: [
        x('Ici, inutile de ____ la soupe.', 'saler', 'Aqui, não adianta salgar a sopa.', 'inf'),
        x('Il ____ toujours trop.', 'sale', 'Ele sempre salga demais.'),
        x('Tu as ____ mon café !', 'salé', 'Você pôs sal no meu café!', 'pc'),
      ],
      explanation: {
        lead: 'Conta "salgada" também existe: **une addition salée**.',
        blocks: [
          block('No restaurante caro', 'Dói igual.', [
            ['une addition **salée**', 'uma conta salgada'],
          ]),
        ],
      },
    }),
    s('lécher', 'verb', {
      definition: 'passer la langue sur quelque chose',
      definitionPt: 'passar a língua em algo',
      translationPt: 'lamber', english: 'to lick', topics: ['actions'],
      examples: [
        x('La chèvre ____ le rocher.', 'lèche', 'A cabra lambe a rocha.'),
        x("Il a ____ son doigt : c'est salé !", 'léché', 'Ele lambeu o dedo: é salgado!', 'pc'),
        x('Ne ____ pas le métal !', 'lèche', 'Não lamba o metal!', 'i'),
      ],
      explanation: {
        lead: 'Muda o acento: **je lèche**, **nous léchons**. Ver vitrines é "lamber vitrines"!',
        blocks: [
          block('Sem comprar nada', 'Esporte de sábado.', [
            ['faire du **lèche**-vitrine', 'olhar vitrines'],
          ]),
        ],
      },
    }),
    s('transpirer', 'verb', {
      definition: "perdre de l'eau par la peau quand on a chaud",
      definitionPt: 'perder água pela pele quando se tem calor',
      translationPt: 'suar', english: 'to sweat', topics: ['actions', 'home'],
      examples: [
        x('Je ____ même des oreilles.', 'transpire', 'Estou suando até nas orelhas.'),
        x('On a ____ tout le café.', 'transpiré', 'A gente suou o café todo.', 'pc'),
        x('Il est bon de ____.', 'transpirer', 'É bom suar.', 'inf'),
      ],
      explanation: {
        lead: 'Mais fino que **suer**. Notícia que "transpira" vazou.',
        blocks: [
          block('Vazou', 'No jornal.', [
            ["rien n'a **transpiré**", 'nada vazou'],
          ]),
        ],
      },
    }),
    s('cristal', 'noun', {
      definition: 'pierre transparente et brillante ; aussi, verre très fin',
      definitionPt: 'pedra transparente e brilhante; também, vidro muito fino',
      translationPt: 'cristal', english: 'crystal', gender: 'm', topics: ['nature'],
      examples: [
        x('Un ____ de sel grand comme ma main.', 'cristal', 'Um cristal de sal do tamanho da minha mão.'),
        x('Les ____ craquent sous les pieds.', 'cristaux', 'Os cristais estalam debaixo dos pés.'),
        x('Un verre en ____, ici ? Tu rêves !', 'cristal', 'Uma taça de cristal, aqui? Você está sonhando!'),
      ],
      explanation: {
        lead: 'Plural **cristaux**: **-al** vira **-aux**, quase sempre.',
        blocks: [
          block('-al, -aux', 'A regra geral.', [
            ['un anim**al**, des anim**aux**', 'um animal, animais'],
          ]),
        ],
      },
    }),
    s('croûte', 'noun', {
      definition: "partie dure à l'extérieur",
      definitionPt: 'parte dura do lado de fora',
      translationPt: 'crosta, casca', english: 'crust', gender: 'f', topics: ['descriptions', 'food'],
      examples: [
        x('La ____ de sel porte un homme, pas un bus !', 'croûte', 'A crosta de sal aguenta um homem, não um ônibus!'),
        x("J'aime la ____ du pain.", 'croûte', 'Gosto da casca do pão.'),
        x('La ____ est tombée, la peau est neuve.', 'croûte', 'A casquinha caiu, a pele está nova.', 'pc'),
      ],
      explanation: {
        lead: 'Do pão, do sal, da ferida, da Terra. Na gíria, **casser la croûte** é comer.',
        blocks: [
          block('Lanchar', '"Quebrar a casca".', [
            ['casser la **croûte**', 'fazer um lanche'],
          ]),
        ],
      },
    }),
    s('désertique', 'adjective', {
      definition: 'du désert ou comme lui',
      definitionPt: 'do deserto ou como ele',
      translationPt: 'desértico', english: 'desert-like', topics: ['nature', 'descriptions'],
      examples: [
        x("C'est un paysage ____.", 'désertique', 'É uma paisagem desértica.'),
        x('Le climat ____ fatigue les moteurs.', 'désertique', 'O clima desértico cansa os motores.'),
        x('Ces plaines ____ ont leur beauté.', 'désertiques', 'Estas planícies desérticas têm a sua beleza.'),
      ],
      explanation: {
        lead: '**Désert** + **-ique**. Lugar vazio de gente é só **désert**.',
        blocks: [
          block('Vazio ou de areia', 'Dois adjetivos.', [
            ['une rue **déserte**', 'uma rua deserta'],
          ]),
        ],
      },
    }),
    s('aveuglant', 'adjective', {
      definition: "si brillant qu'on ne voit plus rien",
      definitionPt: 'tão brilhante que não se vê mais nada',
      translationPt: 'ofuscante', english: 'blinding', topics: ['descriptions'],
      examples: [
        x('La lumière est ____.', 'aveuglante', 'A luz é ofuscante.'),
        x('Le sel est ____ à midi.', 'aveuglant', 'O sal é ofuscante ao meio-dia.'),
        x('Des reflets ____ montent du lac.', 'aveuglants', 'Reflexos ofuscantes sobem do lago.'),
      ],
      explanation: {
        lead: 'De **aveugle**, "cego": luz que cega.',
        blocks: [
          block('Cego', 'Pessoa ou amor.', [
            ["l'amour est **aveugle**", 'o amor é cego'],
          ]),
        ],
      },
    }),
    s('turquoise', 'adjective', {
      definition: 'bleu-vert, comme certaines mers',
      definitionPt: 'azul-esverdeado, como certos mares',
      translationPt: 'turquesa', english: 'turquoise', topics: ['descriptions'],
      examples: [
        x("L'eau est ____, mais ne la bois pas !", 'turquoise', 'A água é turquesa, mas não a beba!'),
        x('Il a peint sa porte en bleu ____.', 'turquoise', 'Ele pintou a porta de azul-turquesa.', 'pc'),
        x('Un lac ____ au milieu du noir.', 'turquoise', 'Um lago turquesa no meio do preto.'),
      ],
      explanation: {
        lead: 'Vem de "turca": a pedra chegava pela Turquia.',
        blocks: [
          block('A pedra', 'Também é nome.', [
            ['une bague avec une **turquoise**', 'um anel com uma turquesa'],
          ]),
        ],
      },
    }),
    s('hydrater', 'verb', {
      definition: "donner de l'eau au corps ou à la peau",
      definitionPt: 'dar água ao corpo ou à pele',
      translationPt: 'hidratar', english: 'to hydrate', topics: ['actions', 'home'],
      examples: [
        x('____-toi toutes les dix minutes !', 'Hydrate', 'Hidrate-se a cada dez minutos!', 'i'),
        x('Cette crème ____ la peau.', 'hydrate', 'Este creme hidrata a pele.'),
        x('Il faut ____ aussi les chameaux.', 'hydrater', 'É preciso hidratar também os camelos.', 'inf'),
      ],
      explanation: {
        lead: 'O contrário mora aqui: **se déshydrater**.',
        blocks: [
          block('O perigo', 'Sinal: dor de cabeça.', [
            ['être **déshydraté**', 'estar desidratado'],
          ]),
        ],
      },
    }),
    s('bidon', 'noun', {
      definition: "gros récipient pour l'eau ou l'essence",
      definitionPt: 'recipiente grande para água ou gasolina',
      translationPt: 'galão, garrafão', english: 'jerrycan', gender: 'm', topics: ['descriptions', 'transport'],
      examples: [
        x("Il reste un ____ d'eau.", 'bidon', 'Resta um galão de água.'),
        x('Le ____ est vide, qui a bu ?', 'bidon', 'O galão está vazio, quem bebeu?'),
        x('Attache les ____ sur le toit.', 'bidons', 'Prenda os galões no teto.', 'i'),
      ],
      explanation: {
        lead: "Na gíria, coisa falsa: **c'est bidon !** E barriga: **mon bidon**.",
        blocks: [
          block('Conversa fiada', 'Desculpa esfarrapada.', [
            ['une excuse **bidon**', 'uma desculpa furada'],
          ]),
        ],
      },
    }),
    s('goutte', 'noun', {
      definition: 'très petite quantité de liquide',
      definitionPt: 'quantidade muito pequena de líquido',
      translationPt: 'gota', english: 'drop', gender: 'f', topics: ['nature'],
      examples: [
        x('Une ____ tombe, et disparaît.', 'goutte', 'Uma gota cai e some.'),
        x("Je n'ai plus une ____ d'eau.", 'goutte', 'Não tenho mais uma gota de água.'),
        x('Mettez deux ____ dans chaque œil.', 'gouttes', 'Pingue duas gotas em cada olho.', 'i'),
      ],
      explanation: {
        lead: 'Muito parecidos: "como duas gotas d\'água", igualzinho.',
        blocks: [
          block('Cara de um', 'Focinho do outro.', [
            ["comme deux **gouttes** d'eau", "como duas gotas d'água"],
          ]),
        ],
      },
    }),
    s('thermomètre', 'noun', {
      definition: 'appareil qui mesure la température',
      definitionPt: 'aparelho que mede a temperatura',
      translationPt: 'termômetro', english: 'thermometer', gender: 'm', topics: ['nature', 'home'],
      examples: [
        x('Le ____ monte à cinquante !', 'thermomètre', 'O termômetro sobe a cinquenta!'),
        x('Notre ____ a démissionné.', 'thermomètre', 'O nosso termômetro pediu demissão.', 'pc'),
        x('Les ____ fondent, dit Abdou.', 'thermomètres', 'Os termômetros derretem, diz o Abdou.'),
      ],
      explanation: {
        lead: 'Sempre com "th" mudo de "h": "ter-mo-métr".',
        blocks: [
          block('Medindo', 'No verão.', [
            ['il fait combien au **thermomètre** ?', 'quanto marca o termômetro?'],
          ]),
        ],
      },
    }),
    s('évaporation', 'noun', {
      definition: "passage de l'eau du liquide à l'air",
      definitionPt: 'passagem da água do líquido para o ar',
      translationPt: 'evaporação', english: 'evaporation', gender: 'f', topics: ['nature'],
      examples: [
        x("L'____ laisse une croûte blanche.", 'évaporation', 'A evaporação deixa uma crosta branca.'),
        x("Avec l'____, le lac baisse.", 'évaporation', 'Com a evaporação, o lago baixa.'),
        x("L'____ est plus rapide que ma soif.", 'évaporation', 'A evaporação é mais rápida que a minha sede.'),
      ],
      explanation: {
        lead: '**-ation** é sempre feminino, e soa "a-siõ".',
        blocks: [
          block('-ation', 'Do verbo ao nome.', [
            ['évapor**er**, évapor**ation**', 'evaporar, evaporação'],
          ]),
        ],
      },
    }),
    s('altitude', 'noun', {
      definition: 'hauteur par rapport à la mer',
      definitionPt: 'altura em relação ao mar',
      translationPt: 'altitude', english: 'altitude', gender: 'f', topics: ['nature'],
      examples: [
        x('On est à une ____ de moins cent cinquante !', 'altitude', 'A gente está a uma altitude de menos cento e cinquenta!'),
        x("L'air manque en ____.", 'altitude', 'Falta ar em altitude.'),
        x('Ces ____ donnent mal à la tête.', 'altitudes', 'Essas altitudes dão dor de cabeça.'),
      ],
      explanation: {
        lead: 'Altura de gente é **la taille**; de prédio, **la hauteur**.',
        blocks: [
          block('Três alturas', 'Montanha, muro, pessoa.', [
            ['la **hauteur** du mur', 'a altura do muro'],
            ['ta **taille**', 'a sua altura'],
          ]),
        ],
      },
    }),
    s('continent', 'noun', {
      definition: "très grande terre, comme l'Afrique",
      definitionPt: 'terra muito grande, como a África',
      translationPt: 'continente', english: 'continent', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x("C'est le point le plus bas du ____.", 'continent', 'É o ponto mais baixo do continente.'),
        x('Le ____ se coupe en deux, ici.', 'continent', 'O continente se divide em dois aqui.'),
        x('On a traversé trois ____ ?', 'continents', 'A gente atravessou três continentes?', 'pc'),
      ],
      explanation: {
        lead: 'O "t" final é mudo: "cõ-ti-nã". África, em francês: **le continent**, sem mais.',
        blocks: [
          block('Os cinco', 'Todos femininos.', [
            ["l'**Afrique**, l'**Europe**, l'**Asie**", 'a África, a Europa, a Ásia'],
          ]),
        ],
      },
    }),
    s('faille', 'noun', {
      definition: 'longue ouverture dans la terre ; aussi, point faible',
      definitionPt: 'abertura comprida na terra; também, ponto fraco',
      translationPt: 'falha (geológica)', english: 'fault, rift', gender: 'f', topics: ['nature'],
      examples: [
        x("La ____ s'ouvre de deux centimètres par an.", 'faille', 'A falha se abre dois centímetros por ano.'),
        x('Un pied de chaque côté de la ____ !', 'faille', 'Um pé de cada lado da falha!'),
        x('Son histoire est pleine de ____.', 'failles', 'A história dele é cheia de falhas.'),
      ],
      explanation: {
        lead: 'Diga "fái". Da mesma origem de **faillir**, "falhar".',
        blocks: [
          block('Sem erro', 'Elogio sólido.', [
            ['une mémoire sans **faille**', 'uma memória infalível'],
          ]),
        ],
      },
    }),
    s('minéral', 'noun', {
      definition: 'matière de la terre, comme le sel ou le fer',
      definitionPt: 'matéria da terra, como o sal ou o ferro',
      translationPt: 'mineral', english: 'mineral', gender: 'm', topics: ['nature'],
      examples: [
        x('Le sel est un ____.', 'minéral', 'O sal é um mineral.'),
        x('Ces ____ brillent la nuit.', 'minéraux', 'Estes minerais brilham à noite.'),
        x('Quel est ce ____ vert ?', 'minéral', 'Qual é este mineral verde?'),
      ],
      explanation: {
        lead: 'Plural **minéraux**. No restaurante: **une eau minérale**.',
        blocks: [
          block('Pedindo água', 'Com ou sem gás.', [
            ['une eau **minérale** gazeuse', 'uma água mineral com gás'],
          ]),
        ],
      },
    }),
    s('extraire', 'verb', {
      definition: "faire sortir une chose de la terre ou d'un corps",
      definitionPt: 'fazer sair uma coisa da terra ou de um corpo',
      translationPt: 'extrair', english: 'to extract', topics: ['actions', 'work'],
      examples: [
        x('On ____ le sel à la main.', 'extrait', 'O sal é extraído à mão.'),
        x('Le dentiste a ____ ma dent.', 'extrait', 'O dentista extraiu o meu dente.', 'pc'),
        x("C'est difficile à ____.", 'extraire', 'É difícil de extrair.', 'inf'),
      ],
      explanation: {
        lead: "Como **distraire**: **j'extrais**, **nous extrayons**, **extrait**.",
        blocks: [
          block('Trecho', 'O nome.', [
            ['un **extrait** du livre', 'um trecho do livro'],
          ]),
        ],
      },
    }),
    s('exporter', 'verb', {
      definition: 'vendre un produit dans un autre pays',
      definitionPt: 'vender um produto em outro país',
      translationPt: 'exportar', english: 'to export', topics: ['money', 'work'],
      antonym: ['importer', 'importar'],
      examples: [
        x('Djibouti ____ du sel.', 'exporte', 'O Djibuti exporta sal.'),
        x("On ____ ce sel jusqu'en Éthiopie.", 'exportait', 'Exportava-se este sal até a Etiópia.', 'im'),
        x("Il rêve d'____ ses blagues.", 'exporter', 'Ele sonha em exportar as suas piadas.', 'inf'),
      ],
      explanation: {
        lead: 'Também no computador: **exporter un fichier**.',
        blocks: [
          block('No menu do programa', 'Os dois sentidos.', [
            ['**importer**, **exporter**', 'importar, exportar'],
          ]),
        ],
      },
    }),
    s('richesse', 'noun', {
      definition: "grande quantité d'argent ou de bonnes choses",
      definitionPt: 'grande quantidade de dinheiro ou de coisas boas',
      translationPt: 'riqueza', english: 'wealth', gender: 'f', topics: ['money'],
      antonym: ['pauvreté', 'pobreza'],
      examples: [
        x('Le sel était une ____.', 'richesse', 'O sal era uma riqueza.', 'im'),
        x("La vraie ____, c'est l'ombre.", 'richesse', 'A verdadeira riqueza é a sombra.'),
        x('Les ____ du pays sont sous la terre.', 'richesses', 'As riquezas do país estão debaixo da terra.'),
      ],
      explanation: {
        lead: '**Riche** + **-esse**, o nosso "-eza". Salário vem de sal!',
        blocks: [
          block('-esse é -eza', 'Dupla pronta.', [
            ['la rich**esse**, la trist**esse**', 'a riqueza, a tristeza'],
          ]),
        ],
      },
    }),
    s('exploitation', 'noun', {
      definition: "action de tirer profit d'une chose ; aussi, ferme",
      definitionPt: 'ação de tirar proveito de uma coisa; também, fazenda',
      translationPt: 'exploração, propriedade agrícola', english: 'mining, farm', gender: 'f', topics: ['work'],
      examples: [
        x("L'____ du sel est très ancienne.", 'exploitation', 'A exploração do sal é muito antiga.'),
        x('Son père a une petite ____.', 'exploitation', 'O pai dele tem uma pequena propriedade agrícola.'),
        x("C'est de l'____, pas un travail !", 'exploitation', 'Isso é exploração, não trabalho!'),
      ],
      explanation: {
        lead: '**Exploiter** é tirar proveito; **explorer** é explorar um lugar.',
        blocks: [
          block('Dois explorar', 'Mina ou selva.', [
            ['**explorer** une île', 'explorar uma ilha'],
            ['**exploiter** une mine', 'explorar uma mina'],
          ]),
        ],
      },
    }),
    s('pelle', 'noun', {
      definition: 'outil plat pour déplacer la terre ou le sel',
      definitionPt: 'ferramenta plana para mover terra ou sal',
      translationPt: 'pá', english: 'shovel', gender: 'f', topics: ['work'],
      examples: [
        x('Prends la ____, je prends la photo !', 'pelle', 'Pegue a pá, eu tiro a foto!', 'i'),
        x('Sa ____ brille comme un miroir.', 'pelle', 'A pá dele brilha como um espelho.'),
        x('Les ____ sont dans le camion.', 'pelles', 'As pás estão no caminhão.'),
      ],
      explanation: {
        lead: 'Em quantidade: **à la pelle**. Cair de cara: "pegar uma pá".',
        blocks: [
          block('Aos montes', 'Medida de sal.', [
            ['des touristes à la **pelle**', 'turistas aos montes'],
          ]),
        ],
      },
    }),
    s('chargement', 'noun', {
      definition: "ce qu'un camion ou un chameau transporte",
      definitionPt: 'o que um caminhão ou camelo transporta',
      translationPt: 'carga, carregamento', english: 'load', gender: 'm', topics: ['transport', 'work'],
      examples: [
        x('Le ____ pèse cent kilos.', 'chargement', 'A carga pesa cem quilos.'),
        x('On a perdu la moitié du ____.', 'chargement', 'A gente perdeu metade da carga.', 'pc'),
        x('Trois ____ partent chaque nuit.', 'chargements', 'Três carregamentos partem toda noite.'),
      ],
      explanation: {
        lead: 'Na tela do celular, é a barrinha: **chargement en cours**.',
        blocks: [
          block('Na tela', 'A rodinha que gira.', [
            ['**chargement** en cours...', 'carregando...'],
          ]),
        ],
      },
    }),
    s('bâche', 'noun', {
      definition: 'grande toile qui protège de la pluie ou du soleil',
      definitionPt: 'tecido grande que protege da chuva ou do sol',
      translationPt: 'lona', english: 'tarp', gender: 'f', topics: ['transport', 'home'],
      examples: [
        x('On déjeune sous la ____.', 'bâche', 'A gente almoça debaixo da lona.'),
        x("La ____ s'est envolée !", 'bâche', 'A lona saiu voando!', 'pc'),
        x('Des ____ bleues couvrent le sel.', 'bâches', 'Lonas azuis cobrem o sal.'),
      ],
      explanation: {
        lead: 'O "â" é longo. No futebol e no caminhão.',
        blocks: [
          block('Proteger', 'O verbo.', [
            ['**bâcher** le camion', 'cobrir o caminhão com lona'],
          ]),
        ],
      },
    }),
    s('crampe', 'noun', {
      definition: 'douleur soudaine dans un muscle',
      definitionPt: 'dor repentina num músculo',
      translationPt: 'cãibra', english: 'cramp', gender: 'f', topics: ['home'],
      examples: [
        x("J'ai une ____ !", 'crampe', 'Estou com cãibra!'),
        x('Mange une banane contre les ____.', 'crampes', 'Coma uma banana contra as cãibras.', 'i'),
        x("La ____ m'a pris dans la montée.", 'crampe', 'A cãibra me pegou na subida.', 'pc'),
      ],
      explanation: {
        lead: 'Cãibra é falta de sal. Aqui, sal não falta!',
        blocks: [
          block('Onde dói', 'Com "à".', [
            ['une **crampe** au pied', 'uma cãibra no pé'],
          ]),
        ],
      },
    }),
    s('malaise', 'noun', {
      definition: "moment où l'on se sent mal",
      definitionPt: 'momento em que a pessoa se sente mal',
      translationPt: 'mal-estar', english: 'faintness', gender: 'm', topics: ['home'],
      examples: [
        x('Il a eu un ____ au soleil.', 'malaise', 'Ele teve um mal-estar no sol.', 'pc'),
        x('Sa blague a jeté un ____.', 'malaise', 'A piada dele criou um mal-estar.', 'pc'),
        x("Ce ____ passe avec de l'eau.", 'malaise', 'Este mal-estar passa com água.'),
      ],
      explanation: {
        lead: 'Do corpo ou da conversa: silêncio constrangido também é **un malaise**.',
        blocks: [
          block('Que climão!', 'Entre jovens.', [
            ['**malaise**...', 'que climão...'],
          ]),
        ],
      },
    }),
    s('insolation', 'noun', {
      definition: 'maladie de celui qui reste trop au soleil',
      definitionPt: 'doença de quem fica demais no sol',
      translationPt: 'insolação', english: 'sunstroke', gender: 'f', topics: ['home'],
      examples: [
        x("Mets ton chapeau, ou c'est l'____ !", 'insolation', 'Ponha o chapéu, senão é insolação!', 'i'),
        x('Il a attrapé une ____.', 'insolation', 'Ele pegou uma insolação.', 'pc'),
        x("L'____ donne de la fièvre.", 'insolation', 'A insolação dá febre.'),
      ],
      explanation: {
        lead: 'Só o rosto vermelho é **un coup de soleil**.',
        blocks: [
          block('Queimadura', '"Golpe de sol".', [
            ['un **coup** de soleil', 'uma queimadura de sol'],
          ]),
        ],
      },
    }),
    s('souffrance', 'noun', {
      definition: 'grande douleur du corps ou du cœur',
      definitionPt: 'dor grande do corpo ou do coração',
      translationPt: 'sofrimento', english: 'suffering', gender: 'f', topics: ['home', 'feelings'],
      examples: [
        x('La ____ se lit sur son visage.', 'souffrance', 'O sofrimento se lê no rosto dele.'),
        x('Quelle ____, cette marche !', 'souffrance', 'Que sofrimento, esta caminhada!'),
        x('Ses ____ sont finies.', 'souffrances', 'Os sofrimentos dele acabaram.'),
      ],
      explanation: {
        lead: 'No correio, um pacote **en souffrance** está só esperando o dono.',
        blocks: [
          block('No correio', 'O pacote sofre?', [
            ['un colis en **souffrance**', 'um pacote à espera de retirada'],
          ]),
        ],
      },
    }),
    s('limite', 'noun', {
      definition: "ligne qu'on ne doit pas dépasser",
      definitionPt: 'linha que não se deve ultrapassar',
      translationPt: 'limite', english: 'limit', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Je suis à la ____ !', 'limite', 'Estou no limite!'),
        x('Ma patience a des ____.', 'limites', 'A minha paciência tem limites.'),
        x('La ____ est marquée par une corde.', 'limite', 'O limite é marcado por uma corda.'),
      ],
      explanation: {
        lead: 'Feminino: **la limite**. Prazo: **date limite**.',
        blocks: [
          block('Prazo e validade', 'No iogurte.', [
            ['la date **limite**', 'o prazo, a data de validade'],
          ]),
        ],
      },
    }),
    s('endurance', 'noun', {
      definition: "capacité de résister longtemps à l'effort",
      definitionPt: 'capacidade de resistir muito tempo ao esforço',
      translationPt: 'resistência, fôlego', english: 'endurance', gender: 'f', topics: ['sports', 'home'],
      examples: [
        x('Ces hommes ont une ____ incroyable.', 'endurance', 'Estes homens têm uma resistência incrível.'),
        x("L'____ se travaille.", 'endurance', 'A resistência se treina.'),
        x("C'est une épreuve d'____.", 'endurance', 'É uma prova de resistência.'),
      ],
      explanation: {
        lead: 'Do verbo **endurer**, "aguentar". Nas pistas: as 24 Horas de Le Mans.',
        blocks: [
          block('A corrida', 'Um dia inteiro ao volante.', [
            ['les 24 **Heures** du Mans', 'as 24 Horas de Le Mans', 'le vɛ̃tkatʁ œʁ dy mɑ̃'],
          ]),
        ],
      },
    }),
    s('excès', 'noun', {
      definition: 'quantité trop grande',
      definitionPt: 'quantidade grande demais',
      translationPt: 'excesso', english: 'excess', gender: 'm', topics: ['descriptions'],
      antonym: ['manque', 'falta'],
      examples: [
        x("L'____ de sel est mauvais.", 'excès', 'O excesso de sal faz mal.'),
        x('Après les ____ des fêtes, on marche.', 'excès', 'Depois dos excessos das festas, a gente caminha.'),
        x('Il a payé pour ____ de vitesse.', 'excès', 'Ele pagou por excesso de velocidade.', 'pc'),
      ],
      explanation: {
        lead: 'O "s" é mudo: "éc-sé". E **un accès** é um acesso.',
        blocks: [
          block('Na multa', 'O motivo clássico.', [
            ['un **excès** de vitesse', 'excesso de velocidade'],
          ]),
        ],
      },
    }),
    s('manque', 'noun', {
      definition: 'fait de ne pas avoir assez',
      definitionPt: 'fato de não ter o bastante',
      translationPt: 'falta', english: 'lack', gender: 'm', topics: ['descriptions'],
      antonym: ['excès', 'excesso'],
      examples: [
        x("Le ____ d'eau est le vrai danger.", 'manque', 'A falta de água é o verdadeiro perigo.'),
        x("C'est un ____ de respect !", 'manque', 'É uma falta de respeito!'),
        x("Par ____ de temps, on n'a pas dormi.", 'manque', 'Por falta de tempo, a gente não dormiu.', 'pc'),
      ],
      explanation: {
        lead: 'O verbo é ao contrário: **tu me manques**, "sinto a sua falta".',
        blocks: [
          block('Saudade', 'Você falta a mim.', [
            ['tu me **manques**', 'sinto a sua falta'],
          ]),
        ],
      },
    }),
    s('littéralement', 'adverb', {
      definition: 'exactement, au sens propre des mots',
      definitionPt: 'exatamente, no sentido próprio das palavras',
      translationPt: 'literalmente', english: 'literally', topics: ['communication'],
      examples: [
        x('Mes chaussures ont ____ fondu.', 'littéralement', 'Os meus sapatos literalmente derreteram.', 'pc', { wrong: ['calmement', 'prudemment', 'jadis'] }),
        x('Je meurs de soif, ____ !', 'littéralement', 'Estou morrendo de sede, literalmente!', 'p', { wrong: ['calmement', 'prudemment', 'bruyamment'] }),
        x('On marche ____ sur du sel.', 'littéralement', 'A gente anda literalmente sobre sal.', 'p', { wrong: ['bruyamment', 'prudemment', 'jadis'] }),
      ],
      explanation: {
        lead: 'Dois "t", um "l": **littéral**. Como em português, todo mundo exagera.',
        blocks: [
          block('No sentido figurado', 'O contrário.', [
            ['au sens **figuré**', 'no sentido figurado'],
          ]),
        ],
      },
    }),
    s('carrément', 'adverb', {
      definition: 'totalement, sans hésiter, en français parlé',
      definitionPt: 'totalmente, sem hesitar, no francês falado',
      translationPt: 'simplesmente, com certeza', english: 'totally', topics: ['descriptions', 'communication'],
      examples: [
        x("C'est ____ une autre planète !", 'carrément', 'É simplesmente outro planeta!', 'p', { wrong: ['calmement', 'prudemment', 'jadis'] }),
        x('Tu viens ? — ____ !', 'Carrément', 'Você vem? — Com certeza!', 'p', { wrong: ['Jadis', 'Hélas', 'Bruyamment'] }),
        x('Il a ____ léché le lac.', 'carrément', 'Ele simplesmente lambeu o lago.', 'pc', { wrong: ['jadis', 'calmement', 'prudemment'] }),
      ],
      explanation: {
        lead: 'De **carré**, "quadrado": direto, sem rodeio.',
        blocks: [
          block('Quadrado', 'A forma.', [
            ['un **carré** de chocolat', 'um quadradinho de chocolate'],
          ]),
        ],
      },
    }),
    s('hostile', 'adjective', {
      definition: "qui n'accueille pas bien, comme un ennemi",
      definitionPt: 'que não acolhe bem, como um inimigo',
      translationPt: 'hostil', english: 'hostile', topics: ['descriptions'],
      antonym: ['accueillant', 'acolhedor'],
      examples: [
        x("C'est un endroit ____ à la vie.", 'hostile', 'É um lugar hostil à vida.'),
        x('La foule était ____.', 'hostile', 'A multidão estava hostil.', 'im'),
        x('Des conditions ____, mais quel ciel !', 'hostiles', 'Condições hostis, mas que céu!'),
      ],
      explanation: {
        lead: 'O "h" é mudo: **un hôte hostile**, um anfitrião nada simpático.',
        blocks: [
          block('Anfitrião', 'O bom.', [
            ['notre **hôte**', 'o nosso anfitrião'],
          ]),
        ],
      },
    }),
    s('lunaire', 'adjective', {
      definition: 'de la Lune ou comme elle',
      definitionPt: 'da Lua ou como ela',
      translationPt: 'lunar', english: 'lunar', topics: ['nature', 'descriptions'],
      antonym: ['solaire', 'solar'],
      examples: [
        x("C'est un décor ____.", 'lunaire', 'É um cenário lunar.'),
        x('Le silence ____ fait du bien.', 'lunaire', 'O silêncio lunar faz bem.'),
        x('Sa réponse était ____ !', 'lunaire', 'A resposta dele foi sem pé nem cabeça!', 'im'),
      ],
      explanation: {
        lead: 'Na gíria atual, situação **lunaire** é absurda, de outro planeta.',
        blocks: [
          block('Absurdo', 'Do planeta para a reunião.', [
            ["c'est **lunaire** !", 'é surreal!'],
          ]),
        ],
      },
    }),
    s('extrême', 'adjective', {
      definition: 'au plus haut degré',
      definitionPt: 'no mais alto grau',
      translationPt: 'extremo', english: 'extreme', topics: ['descriptions'],
      antonym: ['modéré', 'moderado'],
      examples: [
        x('Une chaleur ____, même pour lui.', 'extrême', 'Um calor extremo, até para ele.'),
        x('Il fait du sport ____.', 'extrême', 'Ele pratica esporte radical.'),
        x("Des températures ____ toute l'année.", 'extrêmes', 'Temperaturas extremas o ano todo.'),
      ],
      explanation: {
        lead: 'O "^" cai no advérbio: **extrêmement** fica, mas **extrémité** troca de acento.',
        blocks: [
          block('Esporte radical', 'A expressão.', [
            ['un sport **extrême**', 'um esporte radical'],
          ]),
        ],
      },
    }),
    s('salin', 'adjective', {
      definition: 'qui contient du sel',
      definitionPt: 'que contém sal',
      translationPt: 'salino', english: 'saline', topics: ['nature', 'descriptions'],
      antonym: ['doux', 'doce'],
      examples: [
        x("L'eau ____ brûle les yeux.", 'saline', 'A água salina arde nos olhos.'),
        x('Un vent ____ souffle du lac.', 'salin', 'Um vento salino sopra do lago.'),
        x('Ce lac est dix fois plus ____ que la mer.', 'salin', 'Este lago é dez vezes mais salino que o mar.'),
      ],
      explanation: {
        lead: 'Lugar onde se colhe o sal: **un marais salant**, uma salina.',
        blocks: [
          block('Salina', 'Na França, em Guérande.', [
            ['les **marais** salants', 'as salinas'],
          ]),
        ],
      },
    }),
    s('mortel', 'adjective', {
      definition: 'qui peut tuer ; aussi, super, en français parlé',
      definitionPt: 'que pode matar; também, incrível, na gíria',
      translationPt: 'mortal, letal', english: 'deadly', topics: ['descriptions'],
      antonym: ['inoffensif', 'inofensivo'],
      examples: [
        x('Sans eau, ce lieu est ____.', 'mortel', 'Sem água, este lugar é mortal.'),
        x("Attention, c'est une dose ____.", 'mortelle', 'Cuidado, é uma dose letal.'),
        x('Ce concert était ____ !', 'mortel', 'Aquele show foi do outro mundo!', 'im'),
      ],
      explanation: {
        lead: 'Veneno, reunião chata e festa boa: tudo **mortel**. O tom decide.',
        blocks: [
          block('Tédio', 'Bocejos.', [
            ['un ennui **mortel**', 'um tédio mortal'],
          ]),
        ],
      },
    }),
    s('stérile', 'adjective', {
      definition: 'où rien ne pousse ; aussi, sans microbes',
      definitionPt: 'onde nada cresce; também, sem micróbios',
      translationPt: 'estéril', english: 'sterile', topics: ['nature', 'home'],
      antonym: ['fertile', 'fértil'],
      examples: [
        x('La terre est ____ autour du lac.', 'stérile', 'A terra é estéril em volta do lago.'),
        x('Utilisez une aiguille ____.', 'stérile', 'Use uma agulha estéril.', 'i'),
        x("C'est un débat ____.", 'stérile', 'É um debate estéril.'),
      ],
      explanation: {
        lead: 'Terra, seringa e discussão de internet.',
        blocks: [
          block('Sem fim', 'Debate de bar.', [
            ['une discussion **stérile**', 'uma discussão inútil'],
          ]),
        ],
      },
    }),
    s('inhabité', 'adjective', {
      definition: 'où personne ne vit',
      definitionPt: 'onde ninguém mora',
      translationPt: 'desabitado', english: 'uninhabited', topics: ['places', 'descriptions'],
      antonym: ['habité', 'habitado'],
      examples: [
        x('La rive est ____.', 'inhabitée', 'A margem é desabitada.'),
        x("C'est un coin ____ du monde.", 'inhabité', 'É um canto desabitado do mundo.'),
        x('Des îles ____ flottent au loin.', 'inhabitées', 'Ilhas desabitadas flutuam ao longe.'),
      ],
      explanation: {
        lead: 'Falso amigo do inglês *inhabited*: lá, quer dizer "habitado"!',
        blocks: [
          block('Prefixo in-', 'Em francês, nega.', [
            ['**in**connu, **in**visible', 'desconhecido, invisível'],
          ]),
        ],
      },
    }),
    s('étendue', 'noun', {
      definition: "grande surface ; aussi, importance d'une chose",
      definitionPt: 'superfície grande; também, tamanho de uma coisa',
      translationPt: 'extensão', english: 'expanse', gender: 'f', topics: ['nature', 'descriptions'],
      examples: [
        x("Une ____ blanche jusqu'à l'horizon.", 'étendue', 'Uma extensão branca até o horizonte.'),
        x("On ne connaît pas l'____ des dégâts.", 'étendue', 'Não se conhece a extensão dos estragos.'),
        x('Ces ____ vides me calment.', 'étendues', 'Estas extensões vazias me acalmam.'),
      ],
      explanation: {
        lead: 'Do verbo **étendre**, "estender": também a roupa no varal.',
        blocks: [
          block('Estender roupa', 'No varal.', [
            ['**étendre** le linge', 'estender a roupa'],
          ]),
        ],
      },
    }),
    s('total', 'adjective', {
      definition: 'entier, complet',
      definitionPt: 'inteiro, completo',
      translationPt: 'total', english: 'total', topics: ['descriptions'],
      antonym: ['partiel', 'parcial'],
      examples: [
        x("C'est le silence ____.", 'total', 'É o silêncio total.'),
        x('La surprise est ____.', 'totale', 'A surpresa é total.'),
        x('Les frais ____ sont écrits en bas.', 'totaux', 'As despesas totais estão escritas embaixo.'),
      ],
      explanation: {
        lead: 'Plural masculino **totaux**. Começo de frase falado: **total**, "resultado:".',
        blocks: [
          block('Resultado...', 'Resumindo a tragédia.', [
            ['**total**, on a raté le train', 'resultado: perdemos o trem'],
          ]),
        ],
      },
    }),
    s('extraordinaire', 'adjective', {
      definition: 'vraiment pas comme les autres',
      definitionPt: 'mesmo diferente dos outros',
      translationPt: 'extraordinário', english: 'extraordinary', topics: ['descriptions'],
      antonym: ['ordinaire', 'comum'],
      examples: [
        x("C'est un endroit ____.", 'extraordinaire', 'É um lugar extraordinário.'),
        x('Il a une mémoire ____.', 'extraordinaire', 'Ele tem uma memória extraordinária.'),
        x("Rien d'____, dit-il, juste cinquante degrés.", 'extraordinaire', 'Nada de extraordinário, diz ele, só cinquenta graus.'),
      ],
      explanation: {
        lead: "Depois de **rien**, **quelque chose** e **quelqu'un**, vem **de**: **rien d'extraordinaire**.",
        blocks: [
          block('Algo de bom', 'O molde.', [
            ['quelque chose **de** bon', 'algo de bom'],
          ]),
        ],
      },
    }),
    s('méthode', 'noun', {
      definition: 'façon organisée de faire une chose',
      definitionPt: 'jeito organizado de fazer uma coisa',
      translationPt: 'método', english: 'method', gender: 'f', topics: ['work', 'descriptions'],
      examples: [
        x("Ma ____ : à l'ombre, sans bouger.", 'méthode', 'O meu método: na sombra, sem se mexer.'),
        x('Cette ____ a mille ans.', 'méthode', 'Este método tem mil anos.'),
        x('Il y a plusieurs ____ pour apprendre.', 'méthodes', 'Há vários métodos para aprender.'),
      ],
      explanation: {
        lead: 'Feminino: **une méthode**. Livro de idiomas também.',
        blocks: [
          block('Descartes', 'Francês e metódico.', [
            ['« Discours de la **méthode** »', '"Discurso do Método"'],
          ]),
        ],
      },
    }),
    s('expert', 'noun', {
      definition: 'personne qui connaît très bien un sujet',
      definitionPt: 'pessoa que conhece muito bem um assunto',
      translationPt: 'especialista, perito', english: 'expert', gender: 'm', topics: ['people', 'work'],
      antonym: ['débutant', 'iniciante'],
      examples: [
        x("L'____ goûte le sel, les yeux fermés.", 'expert', 'O especialista prova o sal de olhos fechados.'),
        x("C'est une ____ du désert.", 'experte', 'Ela é uma especialista em deserto.'),
        x("Les ____ ne sont pas d'accord.", 'experts', 'Os especialistas não estão de acordo.'),
      ],
      explanation: {
        lead: 'Feminino **experte**: o "t" se ouve. No masculino, é mudo: "éks-pér".',
        blocks: [
          block('Masculino mudo', 'Feminino que fala.', [
            ['exper**t**, exper**te**', 'especialista', 'ɛkspɛʁ, ɛkspɛʁt'],
          ]),
        ],
      },
    }),
    s('vierge', 'adjective', {
      definition: 'jamais touché ou utilisé',
      definitionPt: 'nunca tocado ou usado',
      translationPt: 'virgem, em branco', english: 'untouched', topics: ['nature', 'descriptions'],
      examples: [
        x("C'est une terre ____.", 'vierge', 'É uma terra virgem.'),
        x('Donne-moi une page ____.', 'vierge', 'Me dê uma página em branco.', 'i'),
        x('Des forêts ____, il en reste peu.', 'vierges', 'Florestas virgens, restam poucas.'),
      ],
      explanation: {
        lead: 'Azeite, floresta, papel e signo: **je suis Vierge**.',
        blocks: [
          block('Azeite', 'No rótulo.', [
            ["huile d'olive **vierge** extra", 'azeite de oliva extravirgem'],
          ]),
        ],
      },
    }),
    s('absence', 'noun', {
      definition: 'fait de ne pas être là',
      definitionPt: 'fato de não estar ali',
      translationPt: 'ausência, falta', english: 'absence', gender: 'f', topics: ['descriptions', 'time'],
      antonym: ['présence', 'presença'],
      examples: [
        x("L'____ d'ombre est totale.", 'absence', 'A ausência de sombra é total.'),
        x('En ton ____, le chat a tout mangé.', 'absence', 'Na sua ausência, o gato comeu tudo.', 'pc'),
        x('Trois ____, et on appelle les parents.', 'absences', 'Três faltas, e chamam-se os pais.'),
      ],
      explanation: {
        lead: 'Falta na escola: **une absence**. Quem falta está **absent**.',
        blocks: [
          block('Provérbio', 'De quem não veio se fala mal.', [
            ['les **absents** ont toujours tort', 'quem não está nunca tem razão'],
          ]),
        ],
      },
    }),
    s('chauffer', 'verb', {
      definition: 'rendre ou devenir chaud',
      definitionPt: 'tornar ou ficar quente',
      translationPt: 'esquentar', english: 'to heat up', topics: ['actions'],
      antonym: ['refroidir', 'esfriar'],
      examples: [
        x('Le moteur ____ !', 'chauffe', 'O motor está esquentando!'),
        x("On a ____ l'eau au soleil.", 'chauffé', 'A gente esquentou a água no sol.', 'pc'),
        x('Laisse ____ la voiture.', 'chauffer', 'Deixe o carro esquentar.', 'inf'),
      ],
      explanation: {
        lead: '**Ça chauffe !** é também "a coisa está esquentando": lá vem briga.',
        blocks: [
          block('Vai ter briga', 'Sem termômetro.', [
            ['ça va **chauffer** !', 'a coisa vai esquentar!'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Un froid de loup, une chaleur de four', {
      definition: 'pour parler du temps extrême',
      definitionPt: 'No deserto, o dia e a noite não se conhecem.',
      translationPt: 'um frio de rachar, um calor de forno', english: 'freezing cold, boiling hot', topics: ['nature'],
      example: { text: 'Ici, le jour, il fait une chaleur de ____ !', answer: 'four', wrong: ['fort', 'fours', 'tour'], pt: 'Aqui, de dia, faz um calor de forno!' },
      explanation: {
        lead: 'Lobo para o frio, forno para o calor. E o pato? **Un froid de canard**.',
        blocks: [
          block('Fornada', 'Quentinho da padaria.', [
            ['sortir du **four**', 'sair do forno'],
          ]),
        ],
      },
    }),
    p("C'est le bouquet !", {
      definition: "quand un problème s'ajoute aux autres",
      definitionPt: 'Motor quente, pneu mole, e agora a lona voou.',
      translationPt: 'era só o que faltava!', english: 'That takes the cake!', topics: ['feelings'],
      example: { text: "Et maintenant, plus d'eau ? C'est le ____ !", answer: 'bouquet', wrong: ['bouquets', 'paquet', 'bouchon'], pt: 'E agora, acabou a água? Era só o que faltava!' },
      explanation: {
        lead: 'O **bouquet** é o gran finale dos fogos de artifício: a cereja do desastre.',
        blocks: [
          block('Fogos', 'De onde vem.', [
            ["le **feu** d'artifice", 'os fogos de artifício'],
          ]),
        ],
      },
    }),
    p('Avec un grain de sel', {
      definition: 'sans tout croire',
      definitionPt: 'O Abdou jura que nadou com um dromedário.',
      translationPt: 'com um pé atrás', english: 'with a grain of salt', topics: ['communication'],
      example: { text: "Les histoires d'Abdou, prends-les avec un ____ de sel.", answer: 'grain', wrong: ['grains', 'train', 'main'], pt: 'As histórias do Abdou, ouça com um pé atrás.' },
      explanation: {
        lead: 'Sal tempera a sopa e a mentira.',
        blocks: [
          block('Meter o bedelho', '"Pôr o seu grão de sal".', [
            ['mettre son **grain** de sel', 'dar palpite, meter a colher'],
          ]),
        ],
      },
    }),
    p('Je suis en nage', {
      definition: 'quand on transpire beaucoup',
      definitionPt: 'Cinco passos fora do micro-ônibus.',
      translationPt: 'estou encharcado de suor', english: "I'm drenched in sweat", topics: ['home'],
      example: { text: 'Cinq minutes dehors, et je suis en ____.', answer: 'nage', wrong: ['neige', 'nages', 'nuage'], pt: 'Cinco minutos lá fora, e estou encharcado de suor.' },
      explanation: {
        lead: 'Nadar em suor. Sem piscina.',
        blocks: [
          block('Suando', 'O verbo falado.', [
            ['je **sue** à grosses gouttes', 'estou suando em bicas'],
          ]),
        ],
      },
    }),
    p('Il ne manquait plus que ça', {
      definition: 'quand un nouveau problème arrive',
      definitionPt: 'O camelo sentou em cima da sua mochila.',
      translationPt: 'só faltava essa', english: "That's all we needed", topics: ['feelings'],
      example: { text: 'Une tempête de sable ? Il ne ____ plus que ça.', answer: 'manquait', wrong: ['manque', 'manger', 'marquait'], pt: 'Uma tempestade de areia? Só faltava essa.' },
      explanation: {
        lead: "Sempre com um suspiro. Irmã de **c'est le bouquet**.",
        blocks: [
          block('O suspiro', 'Antes da frase.', [
            ['et **voilà**...', 'e pronto...'],
          ]),
        ],
      },
    }),
    p("Mettre de l'eau dans son vin", {
      definition: 'devenir plus modéré, accepter un compromis',
      definitionPt: 'Os dois sócios discutem o preço da carga.',
      translationPt: 'baixar a bola, ceder um pouco', english: 'to tone it down', topics: ['communication'],
      example: { text: "Il criait, mais il a mis de l'eau dans son ____.", answer: 'vin', wrong: ['vent', 'vins', 'bain'], pt: 'Ele gritava, mas baixou a bola.' },
      explanation: {
        lead: 'Vinho com água é mais fraco: a opinião também.',
        blocks: [
          block('Vinho', 'Som nasal.', [
            ['un verre de **vin**', 'uma taça de vinho'],
          ]),
        ],
      },
    }),
    p('À consommer avec modération', {
      definition: 'pour conseiller de ne pas exagérer',
      definitionPt: 'Está escrito na garrafa, e no saco de sal também.',
      translationPt: 'consumir com moderação', english: 'Use in moderation', topics: ['food', 'home'],
      example: { text: 'Ce sel est très fort, à consommer avec ____.', answer: 'modération', wrong: ['opération', 'génération', 'moderne'], pt: 'Este sal é muito forte, consumir com moderação.' },
      explanation: {
        lead: 'Aviso obrigatório nas propagandas de bebida na França.',
        blocks: [
          block('No rótulo', 'A frase inteira.', [
            ["l'abus d'alcool est **dangereux**", 'o abuso de álcool é perigoso'],
          ]),
        ],
      },
    }),
    p('Sec comme un coup de trique', {
      definition: "très maigre, ou sans une goutte d'eau",
      definitionPt: 'O velho Abdou bebe três copos de chá e nada mais.',
      translationPt: 'seco como um bacalhau', english: 'dry as a bone', topics: ['descriptions'],
      example: { text: 'Mon gâteau est ____ comme un coup de trique !', answer: 'sec', wrong: ['sèche', 'secs', 'suc'], pt: 'O meu bolo está seco como um bacalhau!' },
      explanation: {
        lead: '**Une trique** é um porrete: seco, duro, sem conversa.',
        blocks: [
          block('Só com água', 'Outro seco.', [
            ['à **sec**', 'sem água, sem dinheiro'],
          ]),
        ],
      },
    }),
    p('Ça se mérite', {
      definition: 'quand un bon résultat demande un effort',
      definitionPt: 'Duas horas de calor por cinco minutos de vista.',
      translationPt: 'é para quem merece', english: 'You have to earn it', topics: ['feelings'],
      example: { text: 'Un lac comme ça, ça se ____ !', answer: 'mérite', wrong: ['méritent', 'imite', 'mérité'], pt: 'Um lago assim é para quem merece!' },
      explanation: {
        lead: '**Mériter** é merecer. O selo diz: **bien mérité**.',
        blocks: [
          block('Merecido', 'Com a perna esticada.', [
            ['un repos bien **mérité**', 'um descanso merecido'],
          ]),
        ],
      },
    }),
    p("C'est pas la mer à boire", {
      definition: "quand une tâche n'est pas si difficile",
      definitionPt: '"São só dois quilômetros até o carro."',
      translationPt: 'não é nenhum bicho de sete cabeças', english: "It's not that hard", topics: ['descriptions'],
      example: { text: "Remplir dix sacs, c'est pas la ____ à boire !", answer: 'mer', wrong: ['mère', 'mers', 'mort'], pt: 'Encher dez sacos não é nenhum bicho de sete cabeças!' },
      explanation: {
        lead: '"Não é beber o mar": e este aqui é dez vezes mais salgado.',
        blocks: [
          block('Mar e mãe', 'Soam iguais, com "maire", o prefeito.', [
            ['la **mer**, la **mère**, le **maire**', 'o mar, a mãe, o prefeito'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('lac-assal-bapteme', 'Flotter sans nager', {
      cefr: 'B1',
      summaryPt: 'No lago: o banho que não afunda, o arranhão e a água para enxaguar',
      topics: ['nature', 'home'],
      dialogue: {
        scene: "Une guide te donne des sandales avant de te laisser entrer dans l'eau.",
        scenePt: 'Uma guia dá sandálias a você antes de deixar você entrar na água.',
        partner: { name: 'Kadra, guide du lac', icon: '🩴' },
        turns: [
          { speaker: 'them', text: 'Garde les sandales, le sel coupe !', pt: 'Fique de sandálias, o sal corta!' },
          { speaker: 'you', text: "D'accord... Oh ! Je flotte !", pt: 'Certo... Ah! Estou boiando!', wrong: ["D'accord... Oh ! Je flotter !", "D'accord... Oh ! Je flûte !", "D'accord... Oh ! Je me flotte !"] },
          { speaker: 'them', text: 'Tout le monde flotte. Même les pierres, presque.', pt: 'Todo mundo boia. Até as pedras, quase.' },
          { speaker: 'you', text: "Ce lac est dix fois plus ____ que la mer. C'est vrai ?", answer: 'salin', wrong: ['saline', 'salins', 'sapin'], pt: 'Este lago é dez vezes mais salino que o mar. É verdade?' },
          { speaker: 'them', text: "Vrai. Surtout, ne mets pas la tête sous l'eau.", pt: "É. E, principalmente, não ponha a cabeça debaixo d'água." },
          { speaker: 'you', text: 'Trop tard ! Mes yeux !', pt: 'Tarde demais! Os meus olhos!', wrong: ['Trop tard ! Mes œils !', 'Trop tard ! Mon yeux !', 'Trop tarde ! Mes yeux !'] },
          { speaker: 'them', text: "Vite, de l'eau douce ! Voilà. Ça va mieux ?", pt: 'Rápido, água doce! Pronto. Está melhor?' },
          { speaker: 'you', text: "Oui. Beurk, j'en ai bu un peu !", pt: 'Estou. Eca, bebi um pouco!', wrong: ["Oui. Beurk, j'ai en bu un peu !", "Oui. Beurk, j'en ai boire un peu !", "Oui. Beurk, j'en suis bu un peu !"] },
          { speaker: 'them', text: 'Tout le monde goûte. Personne ne recommence.', pt: 'Todo mundo prova. Ninguém repete.' },
          { speaker: 'you', text: "Les ____ craquent sous les pieds. C'est joli.", answer: 'cristaux', wrong: ['cristal', 'cris', 'crises'], pt: 'Os cristais estalam debaixo dos pés. É bonito.' },
          { speaker: 'them', text: 'Prends-en un petit en souvenir. Un seul !', pt: 'Leve um pequeno de lembrança. Um só!' },
        ],
      },
    }),
    frenchDialogue('lac-assal-moteur', 'Le moteur chauffe', {
      cefr: 'B1',
      summaryPt: 'Na descida: o termômetro, a sombra de lona e o motor de mau humor',
      topics: ['transport', 'nature'],
      dialogue: {
        scene: "Le bus jaune fume, et un chauffeur de camion s'arrête.",
        scenePt: 'O micro-ônibus amarelo solta fumaça, e um caminhoneiro para.',
        partner: { name: 'Omar, chauffeur de camion', icon: '🚚' },
        turns: [
          { speaker: 'them', text: 'Problème, mon ami ?', pt: 'Problema, meu amigo?' },
          { speaker: 'you', text: 'Le moteur ____ ! Et moi aussi.', answer: 'chauffe', wrong: ['chauffons', 'chauffez', 'chauffions'], pt: 'O motor está esquentando! E eu também.' },
          { speaker: 'them', text: 'Normal, il est midi. Personne ne roule à midi !', pt: 'Normal, é meio-dia. Ninguém dirige ao meio-dia!' },
          { speaker: 'you', text: 'Le ____ monte à cinquante !', answer: 'thermomètre', wrong: ['thermomètres', 'théâtre', 'tempête'], pt: 'O termômetro sobe a cinquenta!' },
          { speaker: 'them', text: 'Alors, on attend. Aide-moi, on installe la bâche.', pt: 'Então, a gente espera. Me ajude a montar a lona.' },
          { speaker: 'you', text: "Voilà. Il reste un ____ d'eau.", answer: 'bidon', wrong: ['bidons', 'bijou', 'bilan'], pt: 'Pronto. Resta um galão de água.' },
          { speaker: 'them', text: 'Moitié pour toi, moitié pour le moteur.', pt: 'Metade para você, metade para o motor.' },
          { speaker: 'you', text: 'Et lui, il boit en premier ?', pt: 'E ele bebe primeiro?', wrong: ['Et lui, il boit en première ?', 'Et lui, il boire en premier ?', 'Et il, il boit en premier ?'] },
          { speaker: 'them', text: 'Toujours ! Sans lui, tu marches.', pt: 'Sempre! Sem ele, você anda a pé.' },
          { speaker: 'you', text: "C'est logique. Tu transportes quoi ?", pt: 'Faz sentido. Você transporta o quê?', wrong: ["C'est logique. Tu transporter quoi ?", "C'est logique. Tu transportes qui chose ?", "C'est logiciel. Tu transportes quoi ?"] },
          { speaker: 'them', text: 'Du sel ! Devine qui a oublié le sien à la maison, pour les œufs...', pt: 'Sal! Adivinhe quem esqueceu o seu em casa, para os ovos...' },
        ],
      },
    }),
    frenchDialogue('lac-assal-faille', 'Un pied sur chaque continent', {
      cefr: 'B1',
      summaryPt: 'Na falha: a rachadura, os dois centímetros e o oceano de amanhã',
      topics: ['nature', 'time'],
      dialogue: {
        scene: 'Un géologue mesure une grande ouverture dans la terre.',
        scenePt: 'Um geólogo mede uma grande abertura na terra.',
        partner: { name: 'Idriss, géologue', icon: '🧭' },
        turns: [
          { speaker: 'them', text: 'Stop ! Regarde où tu poses les pieds.', pt: 'Pare! Olhe onde você põe os pés.' },
          { speaker: 'you', text: "Oh ! C'est profond ! C'est quoi ?", pt: 'Ah! É fundo! O que é?', wrong: ["Oh ! C'est profonde ! C'est quoi ?", "Oh ! C'est profond ! C'est qui ?", "Oh ! Ce profond ! C'est quoi ?"] },
          { speaker: 'them', text: "L'Afrique, à gauche. L'Arabie, à droite.", pt: 'A África, à esquerda. A Arábia, à direita.' },
          { speaker: 'you', text: "Le ____ se coupe en deux, ici. C'est ça ?", answer: 'continent', wrong: ['continents', 'conteneur', 'couvent'], pt: 'O continente se divide em dois aqui. É isso?' },
          { speaker: 'them', text: "Exactement. Doucement, mais sans s'arrêter.", pt: 'Exatamente. Devagar, mas sem parar.' },
          { speaker: 'you', text: 'Un pied de chaque côté de la ____ ! Prends la photo !', answer: 'faille', wrong: ['failles', 'famille', 'fille'], pt: 'Um pé de cada lado da falha! Tire a foto!' },
          { speaker: 'them', text: 'Voilà ! Un jour, il y aura un océan ici.', pt: 'Pronto! Um dia, vai ter um oceano aqui.' },
          { speaker: 'you', text: 'Quand ? Je dois garer le bus plus loin ?', pt: 'Quando? Preciso estacionar o micro-ônibus mais longe?', wrong: ['Quand ? Je dois gare le bus plus loin ?', 'Quant ? Je dois garer le bus plus loin ?', 'Quand ? Je doit garer le bus plus loin ?'] },
          { speaker: 'them', text: "Dans dix millions d'années. Tu as le temps d'un thé.", pt: 'Daqui a dez milhões de anos. Você tem tempo para um chá.' },
          { speaker: 'you', text: 'Avec plaisir ! Avec du sucre, alors.', pt: 'Com prazer! Com açúcar, então.', wrong: ['Avec plaisir ! Avec de sucre, alors.', 'Avec plaisir ! Avec du sucré, alors.', 'Avec plaisir ! Avec la sucre, alors.'] },
          { speaker: 'them', text: "Trois cuillères, c'est la science !", pt: 'Três colheres, é a ciência!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Abdou, le marchand de sel, te fait travailler une heure au bord du lac.',
      scenePt: 'O Abdou, o mercador de sal, põe você para trabalhar uma hora à beira do lago.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Bienvenue au frigo de l'Afrique. Il est en panne.", pt: 'Bem-vindo à geladeira da África. Está quebrada.' },
        { speaker: 'you', text: "Une ____ blanche jusqu'à l'horizon. On dirait de la neige.", answer: 'étendue', wrong: ['étendues', 'étude', 'étoile'], pt: 'Uma extensão branca até o horizonte. Parece neve.' },
        { speaker: 'them', text: 'Alors, fais un bonhomme de neige. Voilà ta pelle.', pt: 'Então, faça um boneco de neve. Aqui está a sua pá.' },
        { speaker: 'you', text: 'On ____ le sel à la main. Vraiment ?', answer: 'extrait', wrong: ['extrayons', 'extrayez', 'extrayions'], pt: 'O sal é extraído à mão. É mesmo?' },
        { speaker: 'them', text: 'Non, à la main, et avec le dos. Surtout le dos.', pt: 'Não, com a mão e com as costas. Sobretudo com as costas.' },
        { speaker: 'you', text: "Aïe ! J'ai une ____ !", answer: 'crampe', wrong: ['crampes', 'crime', 'crabe'], pt: 'Ai! Estou com cãibra!' },
        { speaker: 'them', text: 'Mange un peu de sel. Il y en a, je crois.', pt: 'Coma um pouco de sal. Acho que tem.' },
        { speaker: 'you', text: 'Très drôle, Abdou. Je ____ même des oreilles.', answer: 'transpire', wrong: ['transpirez', 'transpirions', 'transpirent'], pt: 'Muito engraçado, Abdou. Estou suando até nas orelhas.' },
        { speaker: 'them', text: "C'est bon signe. Le jour où tu ne transpires plus, on creuse un trou.", pt: 'É bom sinal. No dia em que você não suar mais, a gente cava um buraco.' },
        { speaker: 'you', text: "Il faut ____ aussi les chameaux. Et moi, d'abord !", answer: 'hydrater', wrong: ['hydrate', 'hydratons', 'hydratez'], pt: 'É preciso hidratar também os camelos. E eu, primeiro!' },
        { speaker: 'them', text: 'Deux sacs sur dix. À ce rythme, on finit en juin.', pt: 'Dois sacos de dez. Nesse ritmo, a gente termina em junho.' },
        { speaker: 'you', text: 'Tu fais ça depuis longtemps ?', pt: 'Você faz isso há muito tempo?', wrong: ['Tu fait ça depuis longtemps ?', 'Tu as fait ça il y a longtemps depuis ?', 'Tu fais ça pendant longtemps depuis ?'] },
        { speaker: 'them', text: "Depuis que le lac était un verre d'eau.", pt: "Desde que o lago era um copo d'água." },
        { speaker: 'you', text: "Remplir dix sacs, c'est pas la ____ à boire !", answer: 'mer', wrong: ['mère', 'mers', 'mort'], pt: 'Encher dez sacos não é nenhum bicho de sete cabeças!' },
        { speaker: 'them', text: 'Voilà ! Tu fais déjà mes blagues. Tu es engagé.', pt: 'Pronto! Você já está fazendo as minhas piadas. Está contratado.' },
        { speaker: 'you', text: 'Et mon salaire ? Ne dis pas « du sel » !', pt: 'E o meu salário? Não diga "sal"!', wrong: ['Et ma salaire ? Ne dis pas « du sel » !', 'Et mon salaire ? Ne dire pas « du sel » !', 'Et mon salé ? Ne dis pas « du sel » !'] },
        { speaker: 'them', text: "J'allais dire « du poivre », mais je n'en ai pas.", pt: 'Eu ia dizer "pimenta", mas não tenho.' },
      ],
    },
    {
      scene: 'Abdou raconte la route du sel, en marchant à côté de sa caravane.',
      scenePt: 'O Abdou conta a rota do sal, caminhando ao lado da sua caravana.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Cinq jours jusqu'en Éthiopie. Sans radio, il y a moi.", pt: 'Cinco dias até a Etiópia. Sem rádio, tem eu.' },
        { speaker: 'you', text: 'Le ____ pèse cent kilos. Et il ne se plaint pas ?', answer: 'chargement', wrong: ['chargements', 'changement', 'charmeur'], pt: 'A carga pesa cem quilos. E ele não reclama?' },
        { speaker: 'them', text: 'Il se plaint, mais en chameau. Je ne traduis pas.', pt: 'Reclama, mas em camelês. Não traduzo.' },
        { speaker: 'you', text: 'Le sel valait cher, avant ?', pt: 'O sal valia caro, antes?', wrong: ['Le sel valait chère, avant ?', 'Le selle valait cher, avant ?', 'Le sel vaut cher, avant ?'] },
        { speaker: 'them', text: "Plus que l'or. Mon grand-père a acheté ma grand-mère avec dix sacs.", pt: 'Mais que ouro. O meu avô comprou a minha avó com dez sacos.' },
        { speaker: 'you', text: "Quoi ? C'est vrai ?", pt: 'O quê? É verdade?', wrong: ["Quoi ? C'est vraie ?", "Qui ? C'est vrai ?", 'Quoi ? Ce vrai ?'] },
        { speaker: 'them', text: "Non. Elle l'a acheté, lui. Avec onze.", pt: 'Não. Ela é que o comprou. Com onze.' },
        { speaker: 'you', text: "Ha ha ! La vraie ____, c'est l'ombre.", answer: 'richesse', wrong: ['richesses', 'rivière', 'princesse'], pt: 'Ha, ha! A verdadeira riqueza é a sombra.' },
        { speaker: 'them', text: "Tu deviens sage. C'est la chaleur.", pt: 'Você está ficando sábio. É o calor.' },
        { speaker: 'you', text: 'Ces plaines ____ ont leur beauté. Je comprends que tu restes.', answer: 'désertiques', wrong: ['désertique', 'désert', 'dernier'], pt: 'Estas planícies desérticas têm a sua beleza. Entendo por que você fica.' },
        { speaker: 'them', text: "J'ai essayé la ville. Trop d'ombre, on ne voit rien.", pt: 'Tentei a cidade. Sombra demais, não se vê nada.' },
        { speaker: 'you', text: 'Ces hommes ont une ____ incroyable. Et tes chameaux aussi.', answer: 'endurance', wrong: ['endurances', 'enfance', 'enfant'], pt: 'Estes homens têm uma resistência incrível. E os seus camelos também.' },
        { speaker: 'them', text: "Eux, c'est de la patience. Moi, c'est l'habitude.", pt: 'Neles, é paciência. Em mim, é costume.' },
        { speaker: 'you', text: "C'est le silence ____. C'est beau, la nuit ici.", answer: 'total', wrong: ['totale', 'totaux', 'tortue'], pt: 'É o silêncio total. É bonita, a noite aqui.' },
        { speaker: 'them', text: "Écoute bien. C'est le bruit de personne qui parle. J'adore.", pt: 'Escute bem. É o som de ninguém falando. Adoro.' },
        { speaker: 'you', text: 'Chut, alors. Bonne nuit, Abdou.', pt: 'Psiu, então. Boa noite, Abdou.', wrong: ['Chut, alors. Bon nuit, Abdou.', 'Chute, alors. Bonne nuit, Abdou.', 'Chut, alors. Bonne huit, Abdou.'] },
        { speaker: 'them', text: 'Ne ronfle pas trop fort, il y a des voisins. À cent kilomètres.', pt: 'Não ronque muito alto, tem vizinhos. A cem quilômetros.' },
      ],
    },
    {
      scene: 'Le vent se lève, le bus est loin, et Abdou garde son calme.',
      scenePt: 'O vento se levanta, o micro-ônibus está longe, e o Abdou mantém a calma.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Tiens, un peu d'air frais. À quarante-huit degrés.", pt: 'Olhe, um ventinho fresco. A quarenta e oito graus.' },
        { speaker: 'you', text: 'Une tempête de sable ? Il ne ____ plus que ça.', answer: 'manquait', wrong: ['manque', 'manger', 'marquait'], pt: 'Uma tempestade de areia? Só faltava essa.' },
        { speaker: 'them', text: "Ne t'inquiète pas. J'ai un plan. S'asseoir.", pt: 'Não se preocupe. Tenho um plano. Sentar.' },
        { speaker: 'you', text: "S'asseoir ? C'est tout ?", pt: 'Sentar? Só isso?', wrong: ["S'assis ? C'est tout ?", "S'asseoir ? C'est tous ?", "Se asseoir ? C'est tout ?"] },
        { speaker: 'them', text: "Derrière le chameau. C'est un mur avec des opinions.", pt: 'Atrás do camelo. É uma parede com opiniões.' },
        { speaker: 'you', text: "La ____ s'est envolée !", answer: 'bâche', wrong: ['bâches', 'babouche', 'baie'], pt: 'A lona saiu voando!' },
        { speaker: 'them', text: 'Elle va en Éthiopie sans payer. Bois un peu.', pt: 'Está indo para a Etiópia sem pagar. Beba um pouco.' },
        { speaker: 'you', text: "Je n'ai plus une ____ d'eau. Abdou, c'est grave !", answer: 'goutte', wrong: ['gouttes', 'goût', 'gourde'], pt: 'Não tenho mais uma gota de água. Abdou, é grave!' },
        { speaker: 'them', text: "J'ai enterré un bidon ici, en 1998.", pt: 'Enterrei um galão aqui, em 1998.' },
        { speaker: 'you', text: 'En 1998 ? Et tu sais où ?', pt: 'Em 1998? E sabe onde?', wrong: ['En 1998 ? Et tu sais ou ?', 'En 1998 ? Et tu connais où ?', 'En 1998 ? Est tu sais où ?'] },
        { speaker: 'them', text: 'Sous toi. Tu es assis dessus.', pt: 'Debaixo de você. Está sentado em cima.' },
        { speaker: 'you', text: 'Tu es incroyable ! Aide-moi à creuser !', pt: 'Você é incrível! Me ajude a cavar!', wrong: ['Tu es incroyable ! Aide-moi de creuse !', 'Tu es incroyable ! Aide-me à creuser !', 'Tu as incroyable ! Aide-moi à creuser !'] },
        { speaker: 'them', text: "La méthode, mon ami. On enterre l'eau quand on n'a pas soif.", pt: 'Método, meu amigo. A gente enterra a água quando não está com sede.' },
        { speaker: 'you', text: 'Elle a quel goût ?', pt: 'Que gosto ela tem?', wrong: ['Elle a quelle goût ?', 'Elle est quel goût ?', 'Elle a quel coût ?'] },
        { speaker: 'them', text: 'Un peu vieille, mais bonne année.', pt: 'Um pouco velha, mas boa safra.' },
        { speaker: 'you', text: 'Regarde, le vent est tombé ! On rentre ?', pt: 'Olhe, o vento parou! Vamos voltar?', wrong: ['Regarde, le vent est tombée ! On rentre ?', 'Regarde, la vent est tombé ! On rentre ?', 'Regarde, le vent a tombé ! On rentre ?'] },
        { speaker: 'them', text: 'On rentre. Et ce soir, je cuisine. Sans sel, pour changer.', pt: 'Vamos. E hoje à noite, eu cozinho. Sem sal, para variar.' },
      ],
    },
  ],
}
