import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 14: Kourou. The rocket base: machines, science and numbers, what works and what doesn't, and
// how to suppose, imagine and announce.

const s = frenchSense('A2')

export const phase14: Phase = {
  id: 'fr:a2:02',
  number: 14,
  cefr: 'A2',
  city: 'Kourou',
  region: 'Guiana Francesa',
  arrival: 'De um lado a mata, do outro um foguete em pé esperando a contagem regressiva. Em Kourou você liga, desliga, aperta botões e aprende a dizer que deu certo, ou que não deu.',
  senses: [
    s('voler', 'verb', {
      definition: "aller dans l'air ; aussi, prendre ce qui est à un autre",
      definitionPt: 'ir pelo ar; também, pegar o que é de outro',
      translationPt: 'voar; roubar', english: 'to fly; to steal', topics: ['actions', 'transport'],
      examples: [
        x("L'avion ____ au-dessus de la forêt.", 'vole', 'O avião voa sobre a floresta.'),
        x("On m'a ____ mon vélo !", 'volé', 'Roubaram a minha bicicleta!', 'pc'),
        x('Les perroquets ____ par deux.', 'volent', 'Os papagaios voam em pares.'),
      ],
      explanation: {
        lead: '**Voler** é "voar" e também "roubar". O resto da frase explica.',
        blocks: [
          block('Voar ou roubar?', 'Quem rouba, rouba alguma coisa.', [
            ["l'oiseau **vole**", 'o pássaro voa'],
            ['il **vole** une pomme', 'ele rouba uma maçã'],
          ]),
          block('O voo e o roubo', 'O substantivo também é um só.', [
            ['un **vol** de nuit', 'um voo noturno'],
          ]),
        ],
      },
    }),
    s('allumer', 'verb', {
      definition: 'donner de la lumière ou du feu ; aussi, mettre une machine en marche',
      definitionPt: 'dar luz ou fogo; também, pôr uma máquina para funcionar',
      translationPt: 'acender; ligar', english: 'to light; to turn on', topics: ['actions', 'home'],
      antonym: ['éteindre', 'apagar'],
      examples: [
        x("____ la lampe, s'il te plaît.", 'Allume', 'Acenda a luz, por favor.', 'i'),
        x('Ils ____ les moteurs.', 'allument', 'Eles ligam os motores.'),
        x("J'ai ____ l'ordinateur.", 'allumé', 'Eu liguei o computador.', 'pc'),
      ],
      explanation: {
        lead: '**Allumer** é "acender" e "ligar" aparelhos. Por dentro tem **lum**, de lumière.',
        blocks: [
          block('Ligar aparelho, ligar para alguém', 'O português usa "ligar" para os dois.', [
            ["j'**allume** la télé", 'eu ligo a TV'],
            ["j'**appelle** ma mère", 'eu ligo para a minha mãe'],
          ]),
        ],
      },
    }),
    s('éteindre', 'verb', {
      definition: 'arrêter la lumière, le feu ou une machine',
      definitionPt: 'parar a luz, o fogo ou uma máquina',
      translationPt: 'apagar; desligar', english: 'to turn off; to put out', topics: ['actions', 'home'],
      antonym: ['allumer', 'acender'],
      examples: [
        x("N'oublie pas d'____ la lumière.", 'éteindre', 'Não se esqueça de apagar a luz.', 'inf'),
        x('Il ____ son téléphone au cinéma.', 'éteint', 'Ele desliga o telefone no cinema.'),
        x('Les pompiers ont ____ le feu.', 'éteint', 'Os bombeiros apagaram o fogo.', 'pc'),
      ],
      explanation: {
        lead: '**Éteindre** é "apagar" e "desligar". Lembre de "extintor".',
        blocks: [
          block('O "d" que some', 'Os verbos em **"-indre"** perdem o "d" quando mudam.', [
            ["j'étei**ns**", 'eu apago'],
            ['nous étei**gn**ons', 'nós apagamos'],
          ]),
        ],
      },
    }),
    s('réussir', 'verb', {
      definition: "arriver à faire ce qu'on voulait",
      definitionPt: 'chegar a fazer o que se queria',
      translationPt: 'conseguir, ter sucesso', english: 'to succeed', topics: ['actions'],
      antonym: ['échouer', 'fracassar'],
      examples: [
        x("Tu vas ____, j'en suis sûr.", 'réussir', 'Você vai conseguir, tenho certeza.', 'inf'),
        x('Elle ____ tous ses examens.', 'réussit', 'Ela passa em todas as provas.'),
        x('On a ____ !', 'réussi', 'A gente conseguiu!', 'pc'),
      ],
      explanation: {
        lead: '**Réussir** é "conseguir", "dar certo". Numa prova, é "passar".',
        blocks: [
          block('Conseguir fazer: à', 'O segundo verbo vem com **"à"**.', [
            ['je **réussis à** dormir', 'eu consigo dormir'],
          ]),
          block('Passar na prova', 'Cuidado: "passer un examen" é só fazer a prova.', [
            ['**réussir** un examen', 'passar numa prova', 'ʁeysiʁ œ̃n‿ɛɡzamɛ̃'],
            ['**passer** un examen', 'fazer uma prova', 'pase œ̃n‿ɛɡzamɛ̃'],
          ]),
        ],
      },
    }),
    s('imaginer', 'verb', {
      definition: "voir dans sa tête une chose qui n'est pas là",
      definitionPt: 'ver na cabeça uma coisa que não está ali',
      translationPt: 'imaginar', english: 'to imagine', topics: ['actions'],
      examples: [
        x('____ la Terre vue de la Lune !', 'Imagine', 'Imagine a Terra vista da Lua!', 'i'),
        x('Il ____ des machines impossibles.', 'imagine', 'Ele imagina máquinas impossíveis.'),
        x("Je n'avais jamais ____ ça.", 'imaginé', 'Eu nunca tinha imaginado isso.', 'pc'),
      ],
      explanation: {
        lead: '**Imaginer** é "imaginar". O **"im"** aqui soa "i-m", porque vem uma vogal depois.',
        blocks: [
          block('"Im" pelo nariz ou não?', 'Depende da letra seguinte.', [
            ['**im**possible', 'impossível'],
            ['**im**aginer', 'imaginar'],
          ]),
        ],
      },
    }),
    s('découvrir', 'verb', {
      definition: "trouver ce qu'on ne connaissait pas",
      definitionPt: 'achar o que não se conhecia',
      translationPt: 'descobrir', english: 'to discover', topics: ['actions'],
      examples: [
        x('On ____ une ville étonnante.', 'découvre', 'A gente descobre uma cidade surpreendente.'),
        x('Ils ont ____ une nouvelle étoile.', 'découvert', 'Eles descobriram uma estrela nova.', 'pc'),
        x('Venez ____ la base !', 'découvrir', 'Venham conhecer a base!', 'inf'),
      ],
      explanation: {
        lead: '**Découvrir** é "descobrir". Muda igual a ouvrir.',
        blocks: [
          block('Conhecer um lugar', 'Para turismo, o francês "descobre" a cidade.', [
            ['**découvrir** Paris', 'conhecer Paris'],
          ]),
          block('O "des-" que virou "dé-"', 'Compare.', [
            ['**dé**couvrir', 'descobrir'],
            ['**dé**faire', 'desfazer'],
          ]),
        ],
      },
    }),
    s('inventer', 'verb', {
      definition: "créer une chose qui n'était pas là avant",
      definitionPt: 'criar uma coisa que não estava ali antes',
      translationPt: 'inventar', english: 'to invent', topics: ['actions'],
      examples: [
        x('Qui a ____ la roue ?', 'inventé', 'Quem inventou a roda?', 'pc'),
        x('Il ____ toujours des excuses.', 'invente', 'Ele sempre inventa desculpas.'),
        x('Les enfants ____ un jeu.', 'inventent', 'As crianças inventam uma brincadeira.'),
      ],
      explanation: {
        lead: '**Inventer** é "inventar", objeto novo ou desculpa.',
        blocks: [
          block('A invenção', 'Mais uma palavra em "-tion".', [
            ['une **invention**', 'uma invenção'],
            ['un **inventeur**', 'um inventor'],
          ]),
        ],
      },
    }),
    s('fonctionner', 'verb', {
      definition: "faire son travail, en parlant d'une machine",
      definitionPt: 'fazer o seu trabalho, falando de uma máquina',
      translationPt: 'funcionar', english: 'to work, to function', topics: ['actions'],
      synonyms: { marcher: 'funcionar' },
      examples: [
        x('La climatisation ne ____ pas.', 'fonctionne', 'O ar-condicionado não funciona.'),
        x('Ça ____ avec le soleil.', 'fonctionne', 'Isso funciona com o sol.'),
        x('Les deux moteurs ____ bien.', 'fonctionnaient', 'Os dois motores funcionavam bem.', 'im'),
      ],
      explanation: {
        lead: '**Fonctionner** é "funcionar". Na conversa, usa-se mais **marcher**.',
        blocks: [
          block('Está quebrado', 'O papelzinho colado na máquina.', [
            ['ne **fonctionne** pas', 'não funciona'],
            ['**hors service**', 'fora de serviço'],
          ]),
        ],
      },
    }),
    s('appuyer', 'verb', {
      definition: 'pousser avec le doigt ou le pied',
      definitionPt: 'empurrar com o dedo ou o pé',
      translationPt: 'apertar, pressionar', english: 'to press', topics: ['actions'],
      examples: [
        x('____ sur le bouton rouge.', 'Appuyez', 'Aperte o botão vermelho.', 'i'),
        x('Il ____ trop fort.', 'appuie', 'Ele aperta forte demais.'),
        x("J'ai ____ sur le frein.", 'appuyé', 'Eu pisei no freio.', 'pc'),
      ],
      explanation: {
        lead: '**Appuyer** é "apertar" um botão. Pede sempre **sur**.',
        blocks: [
          block('Apertar o botão', 'O francês aperta "sobre" ele.', [
            ['**appuyer sur** un bouton', 'apertar um botão'],
          ]),
          block('Y ou i?', 'Antes de final mudo, vira "i".', [
            ["j'appu**i**e", 'eu aperto'],
            ['vous appu**y**ez', 'vocês apertam'],
          ]),
        ],
      },
    }),
    s('disparaître', 'verb', {
      definition: 'ne plus être visible',
      definitionPt: 'não ser mais visível',
      translationPt: 'desaparecer', english: 'to disappear', topics: ['actions'],
      antonym: ['apparaître', 'aparecer'],
      examples: [
        x('La fusée ____ dans les nuages.', 'disparaît', 'O foguete desaparece nas nuvens.'),
        x('Mes clés ont ____ !', 'disparu', 'Minhas chaves sumiram!', 'pc'),
        x('Ces oiseaux ____ peu à peu.', 'disparaissent', 'Estes pássaros desaparecem pouco a pouco.'),
      ],
      explanation: {
        lead: '**Disparaître** é "desaparecer", "sumir". Muda igual a connaître.',
        blocks: [
          block('O chapéu do "î"', 'Aparece só antes do "t".', [
            ['il dispara**î**t', 'ele desaparece'],
            ['ils dispara**iss**ent', 'eles desaparecem'],
          ]),
        ],
      },
    }),
    s('annoncer', 'verb', {
      definition: 'faire savoir une nouvelle à tout le monde',
      definitionPt: 'fazer todo mundo saber de uma notícia',
      translationPt: 'anunciar', english: 'to announce', topics: ['communication'],
      examples: [
        x('Le haut-parleur ____ le départ.', 'annonce', 'O alto-falante anuncia a partida.'),
        x('Ils ont ____ leur mariage.', 'annoncé', 'Eles anunciaram o casamento.', 'pc'),
        x('On ____ de la pluie pour lundi.', 'annonce', 'A previsão é de chuva para segunda.'),
      ],
      explanation: {
        lead: '**Annoncer** é "anunciar": uma notícia, a chuva, o trem.',
        blocks: [
          block('O anúncio', 'Os classificados são "pequenos anúncios".', [
            ['une **annonce**', 'um anúncio'],
            ['les petites **annonces**', 'os classificados', 'le pətitz‿anɔ̃s'],
          ]),
        ],
      },
    }),
    s('retrouver', 'verb', {
      definition: "avoir de nouveau ce qu'on avait perdu ; aussi, voir une personne à un rendez-vous",
      definitionPt: 'ter de novo o que se tinha perdido; também, ver uma pessoa num encontro marcado',
      translationPt: 'reencontrar, achar', english: 'to find again; to meet', topics: ['actions', 'people'],
      examples: [
        x("J'ai ____ mon carnet !", 'retrouvé', 'Achei a minha caderneta!', 'pc'),
        x('On se ____ devant la base ?', 'retrouve', 'A gente se encontra na frente da base?'),
        x('Elle ____ ses amis le jeudi.', 'retrouve', 'Ela encontra os amigos às quintas.'),
      ],
      explanation: {
        lead: '**Retrouver** é achar o que se perdeu e também encontrar-se com alguém.',
        blocks: [
          block('Vamos nos encontrar', 'A frase para marcar.', [
            ['on se **retrouve** où ?', 'onde a gente se encontra?'],
          ]),
          block('Trouver, retrouver, rencontrer', 'Achar, reencontrar, conhecer.', [
            ["j'ai **rencontré** Paul", 'eu conheci o Paul'],
            ["j'ai **retrouvé** Paul", 'eu reencontrei o Paul'],
          ]),
        ],
      },
    }),
    s('supposer', 'verb', {
      definition: "penser qu'une chose est vraie, sans être sûr",
      definitionPt: 'achar que uma coisa é verdade, sem ter certeza',
      translationPt: 'supor', english: 'to suppose', topics: ['actions'],
      examples: [
        x('Je ____ que tu as faim.', 'suppose', 'Suponho que você esteja com fome.'),
        x("Nous ____ qu'il est en retard.", 'supposons', 'Nós supomos que ele está atrasado.'),
        x('On a ____ le contraire.', 'supposé', 'A gente supôs o contrário.', 'pc'),
      ],
      explanation: {
        lead: '**Supposer** é "supor". É regular, bem mais fácil que o nosso.',
        blocks: [
          block('A família de poser', 'Nossos verbos em "-por" viram **"-poser"**.', [
            ['sup**poser**', 'supor'],
            ['pro**poser**', 'propor'],
            ['com**poser**', 'compor'],
          ]),
        ],
      },
    }),
    s("s'approcher", 'verb', {
      definition: 'venir plus près',
      definitionPt: 'vir mais perto',
      translationPt: 'aproximar-se', english: 'to come closer', topics: ['actions'],
      antonym: ["s'éloigner", 'afastar-se'],
      examples: [
        x('Ne vous ____ pas du moteur !', 'approchez', 'Não se aproximem do motor!', 'i'),
        x("Le chat s'____ sans bruit.", 'approche', 'O gato se aproxima sem barulho.'),
        x("Une tempête s'____.", 'approchait', 'Uma tempestade se aproximava.', 'im'),
      ],
      explanation: {
        lead: '**S\'approcher** é "aproximar-se". Por dentro tem **proche** (perto).',
        blocks: [
          block('Chegar perto de: de', 'Com **"du"** e **"des"** quando há artigo.', [
            ["je m'**approche de** la porte", 'eu me aproximo da porta'],
          ]),
          block('A família', 'Uma palavra ajuda a outra.', [
            ['**proche**', 'próximo'],
            ['**prochain**', 'próximo (da vez)'],
          ]),
        ],
      },
    }),
    s('autour', 'adverb', {
      definition: 'sur tous les côtés',
      definitionPt: 'por todos os lados',
      translationPt: 'em volta', english: 'around', topics: ['places'],
      examples: [
        x('La Lune tourne ____ de la Terre.', 'autour', 'A Lua gira em volta da Terra.', 'p', { wrong: ['personne', 'rien', 'très'] }),
        x('Il y a une clôture tout ____.', 'autour', 'Tem uma cerca em toda a volta.', 'p', { wrong: ['personne', 'rien', 'très'] }),
        x('Asseyez-vous ____ de la table.', 'autour', 'Sentem-se em volta da mesa.', 'i', { wrong: ['personne', 'rien', 'très'] }),
      ],
      explanation: {
        lead: '**Autour** é "em volta". Por dentro: au + tour (volta).',
        blocks: [
          block('Em volta de', 'Com **"de"**.', [
            ['**autour de** moi', 'em volta de mim'],
            ['**autour du** feu', 'em volta do fogo'],
          ]),
        ],
      },
    }),
    s('absolument', 'adverb', {
      definition: 'de façon totale, sans aucun doute',
      definitionPt: 'de forma total, sem nenhuma dúvida',
      translationPt: 'absolutamente, de qualquer jeito', english: 'absolutely', topics: ['descriptions'],
      examples: [
        x('Il faut ____ voir ça !', 'absolument', 'É preciso ver isso de qualquer jeito!', 'p', { wrong: ['personne', 'rien', 'où'] }),
        x("C'est ____ faux.", 'absolument', 'É absolutamente falso.', 'p', { wrong: ['personne', 'rien', 'où'] }),
        x('Tu dois ____ dormir.', 'absolument', 'Você tem que dormir sem falta.', 'p', { wrong: ['personne', 'rien', 'où'] }),
      ],
      explanation: {
        lead: '**Absolument** reforça. Com "é preciso", vira "sem falta".',
        blocks: [
          block('Claro que sim!', 'Sozinha, concorda com força, ao contrário do nosso "absolutamente".', [
            ['**absolument** !', 'com certeza!'],
            ['**absolument pas** !', 'de jeito nenhum!'],
          ]),
        ],
      },
    }),
    s('là-haut', 'adverb', {
      definition: 'dans un endroit élevé, au-dessus de nous',
      definitionPt: 'num lugar elevado, acima de nós',
      translationPt: 'lá em cima', english: 'up there', topics: ['places'],
      examples: [
        x('Il fait froid, ____ ?', 'là-haut', 'Faz frio lá em cima?', 'p', { wrong: ['personne', 'rien', 'très'] }),
        x("Regarde ____, c'est elle !", 'là-haut', 'Olhe lá em cima, é ela!', 'i', { wrong: ['personne', 'rien', 'très'] }),
        x('____, tout est silencieux.', 'Là-haut', 'Lá em cima, tudo é silencioso.', 'p', { wrong: ['Personne', 'Rien', 'Très'] }),
      ],
      explanation: {
        lead: '**Là-haut** é "lá em cima". O "h" de haut é mudo, mas não deixa juntar as palavras.',
        blocks: [
          block('Em cima e embaixo', 'Dentro de casa, usa-se en.', [
            ['**là-haut**', 'lá em cima (longe)'],
            ['**en haut**', 'em cima'],
            ['**en bas**', 'embaixo'],
          ]),
        ],
      },
    }),
    s('lorsque', 'conjunction', {
      definition: 'au moment où',
      definitionPt: 'no momento em que',
      translationPt: 'quando', english: 'when', topics: ['time'],
      synonyms: { quand: 'quando' },
      examples: [
        x('Le ciel tremble ____ la fusée part.', 'lorsque', 'O céu treme quando o foguete parte.', 'p', { wrong: ['ni', 'donc', 'mais'] }),
        x('____il pleut, on annule tout.', "Lorsqu'", 'Quando chove, cancela-se tudo.', 'p', { wrong: ["Qu'", "D'", "N'"] }),
        x('Appelez-nous ____ vous serez prêts.', 'lorsque', 'Ligue para nós quando estiverem prontos.', 'i', { wrong: ['ni', 'donc', 'mais'] }),
      ],
      explanation: {
        lead: '**Lorsque** é um "quando" mais escrito. Não serve para pergunta.',
        blocks: [
          block('Quand ou lorsque?', 'Na dúvida, quand funciona sempre.', [
            ['**quand** pars-tu ?', 'quando você parte?'],
            ['**lorsque** je pars…', 'quando eu parto…'],
          ]),
          block('Forma curta', "Antes de vogal, vira **lorsqu'**.", [
            ["**lorsqu'**il arrive", 'quando ele chega'],
          ]),
        ],
      },
    }),
    s('fusée', 'noun', {
      definition: "machine qui va dans l'espace",
      definitionPt: 'máquina que vai ao espaço',
      translationPt: 'foguete', english: 'rocket', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ décolle à vingt et une heures.', 'fusée', 'O foguete decola às nove da noite.'),
        x('Toute la ville regarde la ____.', 'fusée', 'A cidade toda olha o foguete.'),
        x("Ces ____ partent vers l'est.", 'fusées', 'Estes foguetes partem para o leste.'),
      ],
      explanation: {
        lead: '**Fusée** é "foguete" e é feminina. O **"s"** entre vogais soa "z".',
        blocks: [
          block('Palavras em "-ée"', 'Quase todas são femininas.', [
            ['une fus**ée**', 'um foguete'],
            ['une id**ée**', 'uma ideia'],
            ['une journ**ée**', 'um dia'],
          ]),
        ],
      },
    }),
    s('espace', 'noun', {
      definition: "ce qu'il y a autour de la Terre ; aussi, place libre",
      definitionPt: 'o que existe em volta da Terra; também, lugar livre',
      translationPt: 'espaço', english: 'space', gender: 'm', topics: ['nature'],
      examples: [
        x("Il rêve d'aller dans l'____.", 'espace', 'Ele sonha em ir ao espaço.'),
        x("Il y a de l'____ pour trois lits.", 'espace', 'Tem espaço para três camas.'),
        x('La ville a des ____ verts.', 'espaces', 'A cidade tem áreas verdes.'),
      ],
      explanation: {
        lead: '**Espace** é "espaço". Aqui o "es" ficou, sem virar "é".',
        blocks: [
          block('Espaço ou lugar?', 'Para caber alguém, use place.', [
            ['un **espace** vert', 'uma área verde', 'œ̃n‿ɛspas vɛʁ'],
            ['il y a de la **place**', 'tem lugar'],
          ]),
        ],
      },
    }),
    s('planète', 'noun', {
      definition: "grand objet rond qui tourne autour d'une étoile",
      definitionPt: 'grande objeto redondo que gira em volta de uma estrela',
      translationPt: 'planeta', english: 'planet', gender: 'f', topics: ['nature'],
      examples: [
        x('La Terre est une petite ____.', 'planète', 'A Terra é um planeta pequeno.'),
        x('Huit ____ tournent autour du Soleil.', 'planètes', 'Oito planetas giram em volta do Sol.'),
        x('Il faut protéger notre ____.', 'planète', 'É preciso proteger o nosso planeta.'),
      ],
      explanation: {
        lead: '**Planète** é "planeta", mas é **feminina**: une planète.',
        blocks: [
          block('Gênero trocado', 'Outras que mudam de lado.', [
            ['**une** planète', 'um planeta'],
            ['**une** minute', 'um minuto'],
            ['**un** voyage', 'uma viagem'],
          ]),
        ],
      },
    }),
    s('lune', 'noun', {
      definition: 'objet qui brille dans le ciel la nuit',
      definitionPt: 'objeto que brilha no céu à noite',
      translationPt: 'lua', english: 'moon', gender: 'f', topics: ['nature'],
      antonym: ['soleil', 'sol'],
      examples: [
        x('La ____ est pleine ce soir.', 'lune', 'A lua está cheia hoje.'),
        x('Il a marché sur la ____.', 'Lune', 'Ele andou na Lua.', 'pc'),
        x('Une nuit sans ____, sur la plage.', 'lune', 'Uma noite sem lua, na praia.'),
      ],
      explanation: {
        lead: '**Lune** é "lua". O **"u"** pede biquinho: "lün".',
        blocks: [
          block('Na lua', 'A expressão existe nas duas línguas.', [
            ['être dans la **lune**', 'estar no mundo da lua'],
          ]),
          block('Lua de mel', 'O francês também diz assim.', [
            ['la **lune** de miel', 'a lua de mel'],
          ]),
        ],
      },
    }),
    s('machine', 'noun', {
      definition: 'objet qui fait un travail',
      definitionPt: 'objeto que faz um trabalho',
      translationPt: 'máquina', english: 'machine', gender: 'f', topics: ['work', 'home'],
      examples: [
        x('Cette ____ fait trop de bruit.', 'machine', 'Esta máquina faz barulho demais.'),
        x('Je mets le linge dans la ____.', 'machine', 'Eu ponho a roupa na máquina.'),
        x('Les ____ travaillent la nuit.', 'machines', 'As máquinas trabalham à noite.'),
      ],
      explanation: {
        lead: '**Machine** é "máquina". O **"ch"** soa como em "chá".',
        blocks: [
          block('Máquina de quê?', 'Com **"à"**, vem para que ela serve.', [
            ['une **machine à** laver', 'uma máquina de lavar'],
            ['une **machine à** café', 'uma máquina de café'],
          ]),
        ],
      },
    }),
    s('moteur', 'noun', {
      definition: 'partie qui fait avancer une voiture',
      definitionPt: 'parte que faz um carro andar',
      translationPt: 'motor', english: 'engine, motor', gender: 'm', topics: ['transport'],
      examples: [
        x("Coupez le ____, s'il vous plaît.", 'moteur', 'Desligue o motor, por favor.', 'i'),
        x('Le ____ est trop chaud.', 'moteur', 'O motor está quente demais.'),
        x('Ce bateau a deux ____.', 'moteurs', 'Este barco tem dois motores.'),
      ],
      explanation: {
        lead: '**Moteur** é "motor". Desligar o motor é "cortar" o motor.',
        blocks: [
          block('Ligar e desligar', 'Com o carro, os verbos são outros.', [
            ['**démarrer** le moteur', 'ligar o motor'],
            ['**couper** le moteur', 'desligar o motor'],
          ]),
          block('Site de busca', 'É um "motor de pesquisa".', [
            ['un **moteur** de recherche', 'um site de busca'],
          ]),
        ],
      },
    }),
    s('bouton', 'noun', {
      definition: "petit objet qu'on pousse pour allumer ; aussi, objet qui ferme une chemise",
      definitionPt: 'pequeno objeto que se empurra para ligar; também, objeto que fecha uma camisa',
      translationPt: 'botão; espinha', english: 'button', gender: 'm', topics: ['home', 'clothes'],
      examples: [
        x('Le ____ vert ouvre la porte.', 'bouton', 'O botão verde abre a porta.'),
        x('Il manque un ____ à ma veste.', 'bouton', 'Falta um botão no meu casaco.'),
        x('Ne touche pas aux ____ !', 'boutons', 'Não mexa nos botões!', 'i'),
      ],
      explanation: {
        lead: '**Bouton** é "botão" de máquina e de roupa. Na pele, é "espinha".',
        blocks: [
          block('Três botões', 'O lugar explica.', [
            ['un **bouton** rouge', 'um botão vermelho'],
            ['un **bouton** sur le nez', 'uma espinha no nariz'],
          ]),
        ],
      },
    }),
    s('écran', 'noun', {
      definition: "partie d'un appareil où on voit les images",
      definitionPt: 'parte de um aparelho onde se veem as imagens',
      translationPt: 'tela', english: 'screen', gender: 'm', topics: ['home'],
      examples: [
        x("L'____ est noir, rien ne marche.", 'écran', 'A tela está preta, nada funciona.'),
        x('On suit le vol sur un grand ____.', 'écran', 'A gente acompanha o voo num telão.'),
        x("Trop d'____ fatiguent les yeux.", 'écrans', 'Telas demais cansam os olhos.'),
      ],
      explanation: {
        lead: '**Écran** é "tela" de TV, cinema, celular. A tela do pintor é **toile**.',
        blocks: [
          block('Protetor solar', 'É uma "tela" total contra o sol.', [
            ['un **écran** total', 'um protetor solar forte', 'œ̃n‿ekʁɑ̃ tɔtal'],
            ['de la **crème** solaire', 'protetor solar'],
          ]),
        ],
      },
    }),
    s('ordinateur', 'noun', {
      definition: 'machine pour écrire, calculer et aller sur Internet',
      definitionPt: 'máquina para escrever, calcular e entrar na internet',
      translationPt: 'computador', english: 'computer', gender: 'm', topics: ['work'],
      examples: [
        x('Mon ____ est lent.', 'ordinateur', 'Meu computador está lento.'),
        x('Elle travaille sur son ____.', 'ordinateur', 'Ela trabalha no computador.'),
        x('Les ____ calculent la route.', 'ordinateurs', 'Os computadores calculam a rota.'),
      ],
      explanation: {
        lead: '**Ordinateur** é "computador". É uma palavra francesa de verdade, sem inglês.',
        blocks: [
          block('Ordi', 'A versão curta que todos usam.', [
            ['mon **ordi**', 'o meu computador'],
          ]),
          block('Notebook', 'É o computador "portátil".', [
            ['un **ordinateur** portable', 'um notebook', 'œ̃n‿ɔʁdinatœʁ pɔʁtabl'],
          ]),
        ],
      },
    }),
    s('ingénieur', 'noun', {
      definition: 'personne qui dessine des machines ou des ponts',
      definitionPt: 'pessoa que projeta máquinas ou pontes',
      translationPt: 'engenheiro', english: 'engineer', gender: 'm', topics: ['work'],
      examples: [
        x('Sa fille est ____ à Kourou.', 'ingénieur', 'A filha dela é engenheira em Kourou.'),
        x("L'____ vérifie chaque pièce.", 'ingénieur', 'O engenheiro verifica cada peça.'),
        x("Les ____ n'ont pas dormi.", 'ingénieurs', 'Os engenheiros não dormiram.', 'pc'),
      ],
      explanation: {
        lead: '**Ingénieur** é "engenheiro". O **"g"** soa "j" e o "in" é nasal.',
        blocks: [
          block('Mulher engenheira', 'As duas formas existem.', [
            ['elle est **ingénieur**', 'ela é engenheira'],
            ['elle est **ingénieure**', 'ela é engenheira'],
          ]),
        ],
      },
    }),
    s('science', 'noun', {
      definition: 'étude du monde avec des expériences',
      definitionPt: 'estudo do mundo com experimentos',
      translationPt: 'ciência', english: 'science', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ avance vite.', 'science', 'A ciência avança rápido.'),
        x('Il est bon en ____.', 'sciences', 'Ele é bom em ciências.'),
        x("C'est une question de ____.", 'science', 'É uma questão de ciência.'),
      ],
      explanation: {
        lead: '**Science** é "ciência". O **"sc"** soa "s", e o **"ien"** soa "iã".',
        blocks: [
          block('Cientista', 'Em francês, é "científico".', [
            ['un **scientifique**', 'um cientista'],
          ]),
          block('Ficção científica', 'Os franceses encurtam para SF.', [
            ['la **science**-fiction', 'a ficção científica'],
          ]),
        ],
      },
    }),
    s('essai', 'noun', {
      definition: 'action de faire une première fois pour voir',
      definitionPt: 'ação de fazer uma primeira vez para ver',
      translationPt: 'teste, tentativa', english: 'test, try', gender: 'm', topics: ['actions'],
      examples: [
        x('Le premier ____ a raté.', 'essai', 'O primeiro teste falhou.', 'pc'),
        x("C'est ton dernier ____.", 'essai', 'É a sua última tentativa.'),
        x('Ils font des ____ avec le moteur.', 'essais', 'Eles fazem testes com o motor.'),
      ],
      explanation: {
        lead: '**Essai** é "tentativa" ou "teste". Vem de essayer.',
        blocks: [
          block('Período de teste', 'Vale para aplicativo e emprego.', [
            ['un **essai** gratuit', 'um teste grátis', 'œ̃n‿ɛsɛ ɡʁatɥi'],
            ["une période d'**essai**", 'um período de experiência'],
          ]),
        ],
      },
    }),
    s('succès', 'noun', {
      definition: 'bon résultat',
      definitionPt: 'bom resultado',
      translationPt: 'sucesso', english: 'success', gender: 'm', topics: ['work'],
      antonym: ['échec', 'fracasso'],
      examples: [
        x('Le vol est un ____ !', 'succès', 'O voo é um sucesso!'),
        x('Son premier film a eu du ____.', 'succès', 'O primeiro filme dela fez sucesso.', 'pc'),
        x('Ce groupe a eu trois grands ____.', 'succès', 'Esta banda teve três grandes sucessos.', 'pc'),
      ],
      explanation: {
        lead: '**Succès** é "sucesso". O **"cc"** soa "ks" e o "s" final é mudo.',
        blocks: [
          block('Fazer sucesso', 'O francês "tem" sucesso.', [
            ['avoir du **succès**', 'fazer sucesso'],
          ]),
        ],
      },
    }),
    s('échec', 'noun', {
      definition: 'mauvais résultat ; au pluriel, un jeu avec un roi et une reine',
      definitionPt: 'mau resultado; no plural, um jogo com um rei e uma rainha',
      translationPt: 'fracasso; xadrez', english: 'failure; chess', gender: 'm', topics: ['work', 'hobbies'],
      antonym: ['succès', 'sucesso'],
      examples: [
        x("Un ____ n'est pas la fin.", 'échec', 'Um fracasso não é o fim.'),
        x('Il joue aux ____ avec sa fille.', 'échecs', 'Ele joga xadrez com a filha.'),
        x('Après deux ____, ça a marché.', 'échecs', 'Depois de dois fracassos, deu certo.', 'pc'),
      ],
      explanation: {
        lead: '**Échec** é "fracasso". No plural, **les échecs** é o xadrez.',
        blocks: [
          block('Xeque-mate', 'O jogo explica a palavra: o rei perdeu.', [
            ['**échec** et mat', 'xeque-mate'],
            ['jouer aux **échecs**', 'jogar xadrez', 'ʒwe oz‿eʃɛk'],
          ]),
        ],
      },
    }),
    s('vitesse', 'noun', {
      definition: "rapidité d'un mouvement ; aussi, position du levier d'une voiture",
      definitionPt: 'rapidez de um movimento; também, posição da alavanca de um carro',
      translationPt: 'velocidade; marcha', english: 'speed; gear', gender: 'f', topics: ['transport'],
      examples: [
        x('Attention à la ____ !', 'vitesse', 'Cuidado com a velocidade!'),
        x('La fusée prend de la ____.', 'vitesse', 'O foguete ganha velocidade.'),
        x('Ma voiture a cinq ____.', 'vitesses', 'Meu carro tem cinco marchas.'),
      ],
      explanation: {
        lead: '**Vitesse** vem de **vite** (rápido). No carro, é também a marcha.',
        blocks: [
          block('A toda velocidade', 'Duas expressões do dia a dia.', [
            ['à toute **vitesse**', 'a toda velocidade'],
            ['en **vitesse**', 'às pressas'],
          ]),
          block('Limite', 'A placa redonda da estrada.', [
            ['la limite de **vitesse**', 'o limite de velocidade'],
          ]),
        ],
      },
    }),
    s('mètre', 'noun', {
      definition: 'cent centimètres',
      definitionPt: 'cem centímetros',
      translationPt: 'metro', english: 'meter', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Il mesure un ____ quatre-vingts.', 'mètre', 'Ele mede um metro e oitenta.'),
        x('La mairie est à deux cents ____.', 'mètres', 'A prefeitura fica a duzentos metros.'),
        x('Chaque ____ compte.', 'mètre', 'Cada metro conta.'),
      ],
      explanation: {
        lead: '**Mètre** é o metro de medir. O trem é **métro**, com outro acento.',
        blocks: [
          block('Mètre, métro, maître', 'Três parecidos.', [
            ['un **mètre**', 'um metro'],
            ['le **métro**', 'o metrô'],
            ['un **maître**', 'um mestre'],
          ]),
        ],
      },
    }),
    s('chiffre', 'noun', {
      definition: 'chacun des signes de 0 à 9',
      definitionPt: 'cada um dos sinais de 0 a 9',
      translationPt: 'algarismo, número', english: 'digit, figure', gender: 'm', topics: ['money'],
      examples: [
        x('Écrivez le prix en ____.', 'chiffres', 'Escreva o preço em algarismos.', 'i'),
        x('Le code a quatre ____.', 'chiffres', 'O código tem quatro algarismos.'),
        x('Le dernier ____ est un sept.', 'chiffre', 'O último algarismo é um sete.'),
      ],
      explanation: {
        lead: '**Chiffre** é o sinal escrito. **Nombre** é a quantidade, e **numéro** identifica.',
        blocks: [
          block('Os três', '10 tem dois algarismos e é um número só.', [
            ['un **chiffre**', 'um algarismo'],
            ['un **nombre**', 'um número (quantidade)'],
            ['un **numéro**', 'um número (de casa, de telefone)'],
          ]),
        ],
      },
    }),
    s('million', 'noun', {
      definition: 'mille fois mille',
      definitionPt: 'mil vezes mil',
      translationPt: 'milhão', english: 'million', gender: 'm', topics: ['money'],
      examples: [
        x('Le projet coûte dix ____.', 'millions', 'O projeto custa dez milhões.'),
        x('Un ____ de personnes regardent.', 'million', 'Um milhão de pessoas assistem.'),
        x("Il y a des ____ d'étoiles.", 'millions', 'Há milhões de estrelas.'),
      ],
      explanation: {
        lead: '**Million** é "milhão". O **"ill"** aqui soa "li": "mi-liõ".',
        blocks: [
          block('Milhão de: de', 'Como em português.', [
            ["un **million d'**euros", 'um milhão de euros', 'œ̃ miljɔ̃ døʁo'],
          ]),
          block('E bilhão?', 'Cuidado: billion, em francês, é trilhão.', [
            ['un **milliard**', 'um bilhão'],
          ]),
        ],
      },
    }),
    s('siècle', 'noun', {
      definition: 'cent ans',
      definitionPt: 'cem anos',
      translationPt: 'século', english: 'century', gender: 'm', topics: ['time'],
      examples: [
        x('Nous sommes au vingt et unième ____.', 'siècle', 'Nós estamos no século vinte e um.'),
        x('Ce fort a trois ____.', 'siècles', 'Este forte tem três séculos.'),
        x("Il y a un ____, c'était un marais.", 'siècle', 'Há um século, isto era um pântano.', 'im'),
      ],
      explanation: {
        lead: '**Siècle** é "século". O número vem antes, como "primeiro, segundo".',
        blocks: [
          block('Dizer o século', 'O francês usa o número em ordem.', [
            ['le vingtième **siècle**', 'o século vinte'],
          ]),
          block('Faz um século!', 'O exagero também existe.', [
            ['ça fait un **siècle** !', 'faz um século!'],
          ]),
        ],
      },
    }),
    s('résultat', 'noun', {
      definition: "ce qu'on obtient à la fin",
      definitionPt: 'o que se obtém no fim',
      translationPt: 'resultado', english: 'result', gender: 'm', topics: ['work', 'descriptions'],
      examples: [
        x("J'attends les ____ de l'examen.", 'résultats', 'Eu espero os resultados da prova.'),
        x('Le ____ est excellent.', 'résultat', 'O resultado é excelente.'),
        x('Quel est le ____ du match ?', 'résultat', 'Qual é o resultado do jogo?'),
      ],
      explanation: {
        lead: '**Résultat** é "resultado". O "t" final é mudo.',
        blocks: [
          block('Palavras em "-at"', 'O português termina em "-ado" ou "-ato".', [
            ['un résult**at**', 'um resultado'],
            ['un contr**at**', 'um contrato'],
          ]),
        ],
      },
    }),
    s('recherche', 'noun', {
      definition: 'action de chercher ; aussi, travail des scientifiques',
      definitionPt: 'ação de procurar; também, trabalho dos cientistas',
      translationPt: 'busca; pesquisa', english: 'search; research', gender: 'f', topics: ['work'],
      examples: [
        x('Elle fait de la ____ à Paris.', 'recherche', 'Ela faz pesquisa em Paris.'),
        x('La ____ du chien continue.', 'recherche', 'A busca pelo cachorro continua.'),
        x("Mes ____ n'ont rien donné.", 'recherches', 'Minhas buscas não deram em nada.', 'pc'),
      ],
      explanation: {
        lead: '**Recherche** é "pesquisa" ou "busca". Vem de chercher.',
        blocks: [
          block('Estar à procura de', 'Muito usado em anúncios.', [
            ['à la **recherche** de', 'à procura de'],
          ]),
          block('Pesquisar na internet', 'O francês "faz" uma pesquisa.', [
            ['faire une **recherche**', 'fazer uma pesquisa'],
          ]),
        ],
      },
    }),
    s('plan', 'noun', {
      definition: "idée organisée pour faire quelque chose ; aussi, carte d'une ville",
      definitionPt: 'ideia organizada para fazer algo; também, mapa de uma cidade',
      translationPt: 'plano; mapa', english: 'plan; map', gender: 'm', topics: ['work', 'places'],
      examples: [
        x("J'ai un ____ pour entrer.", 'plan', 'Eu tenho um plano para entrar.'),
        x('Vous avez un ____ de la ville ?', 'plan', 'O senhor tem um mapa da cidade?'),
        x('Nos ____ ont changé.', 'plans', 'Nossos planos mudaram.', 'pc'),
      ],
      explanation: {
        lead: '**Plan** é "plano" e também o mapa de cidade ou de metrô.',
        blocks: [
          block('Plan ou carte?', 'Cidade é plan; país é carte.', [
            ['un **plan** du métro', 'um mapa do metrô'],
            ['une **carte** de France', 'um mapa da França'],
          ]),
          block('Boa dica', 'Na gíria, um "bom plano" é uma boa oportunidade.', [
            ['un bon **plan**', 'uma boa dica'],
          ]),
        ],
      },
    }),
    s('mission', 'noun', {
      definition: "travail important donné à quelqu'un",
      definitionPt: 'trabalho importante dado a alguém',
      translationPt: 'missão', english: 'mission', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ dure six mois.', 'mission', 'A missão dura seis meses.'),
        x('____ accomplie, chef !', 'Mission', 'Missão cumprida, chefe!'),
        x('Ils préparent deux ____ vers la Lune.', 'missions', 'Eles preparam duas missões para a Lua.'),
      ],
      explanation: {
        lead: '**Mission** é "missão". O **"ss"** soa "s" e o fim soa "siõ".',
        blocks: [
          block('Palavras em "-sion"', 'São as nossas em "-são".', [
            ['une mis**sion**', 'uma missão'],
            ['une déci**sion**', 'uma decisão'],
          ]),
        ],
      },
    }),
    s('immense', 'adjective', {
      definition: 'très, très grand',
      definitionPt: 'muito, muito grande',
      translationPt: 'imenso', english: 'huge', topics: ['descriptions'],
      synonyms: { énorme: 'enorme' },
      examples: [
        x('La base est ____.', 'immense', 'A base é imensa.'),
        x("Ces portes ____ s'ouvrent seules.", 'immenses', 'Estas portas imensas se abrem sozinhas.'),
        x('Il a un talent ____.', 'immense', 'Ele tem um talento imenso.'),
      ],
      explanation: {
        lead: '**Immense** é "imenso". Com dois "m", o começo soa "i-m", sem nariz.',
        blocks: [
          block('Immense e énorme', 'Os dois exageram; immense é mais poético.', [
            ['un ciel **immense**', 'um céu imenso'],
            ['un sac **énorme**', 'uma bolsa enorme'],
          ]),
        ],
      },
    }),
    s('puissant', 'adjective', {
      definition: 'qui a beaucoup de force ou de pouvoir',
      definitionPt: 'que tem muita força ou poder',
      translationPt: 'potente, poderoso', english: 'powerful', topics: ['descriptions'],
      antonym: ['faible', 'fraco'],
      examples: [
        x('Ces moteurs sont très ____.', 'puissants', 'Estes motores são muito potentes.'),
        x("C'est une famille ____.", 'puissante', 'É uma família poderosa.'),
        x('Il faut un ordinateur ____.', 'puissant', 'É preciso um computador potente.'),
      ],
      explanation: {
        lead: '**Puissant** é "potente" e "poderoso". O **"ui"** é um som só, com biquinho.',
        blocks: [
          block('O substantivo', 'A potência e o poder.', [
            ['la **puissance**', 'a potência'],
          ]),
        ],
      },
    }),
    s('électrique', 'adjective', {
      definition: 'qui marche avec le courant',
      definitionPt: 'que funciona com a corrente',
      translationPt: 'elétrico', english: 'electric', topics: ['home'],
      examples: [
        x('Il roule en voiture ____.', 'électrique', 'Ele anda de carro elétrico.'),
        x('Le chauffage ____ coûte cher.', 'électrique', 'O aquecimento elétrico custa caro.'),
        x('Ces vélos sont ____.', 'électriques', 'Estas bicicletas são elétricas.'),
      ],
      explanation: {
        lead: '**Électrique** é "elétrico". O nosso "-ico" vira **"-ique"**.',
        blocks: [
          block('O "-ico" francês', 'Mais um final que dá palavras de graça.', [
            ['électr**ique**', 'elétrico'],
            ['mag**ique**', 'mágico'],
            ['fantast**ique**', 'fantástico'],
          ]),
        ],
      },
    }),
    s('incroyable', 'adjective', {
      definition: 'difficile à croire',
      definitionPt: 'difícil de acreditar',
      translationPt: 'incrível', english: 'incredible', topics: ['descriptions'],
      examples: [
        x("C'est ____, elle vole !", 'incroyable', 'É incrível, ela voa!'),
        x('Il raconte des histoires ____.', 'incroyables', 'Ele conta histórias incríveis.'),
        x('Quel bruit ____ !', 'incroyable', 'Que barulho incrível!'),
      ],
      explanation: {
        lead: '**Incroyable** é "incrível". Por dentro: in + croire (crer) + able.',
        blocks: [
          block('O "-ável" francês', 'Troque por **"-able"**.', [
            ['incroy**able**', 'incrível'],
            ['confort**able**', 'confortável'],
          ]),
        ],
      },
    }),
    s('proche', 'adjective', {
      definition: "qui n'est pas loin ; aussi, comme un ami ou un parent",
      definitionPt: 'que não está longe; também, como um amigo ou parente',
      translationPt: 'próximo', english: 'close, near', topics: ['places', 'people'],
      antonym: ['lointain', 'distante'],
      examples: [
        x("L'hôtel est ____ de la base.", 'proche', 'O hotel é próximo da base.'),
        x('Ils sont très ____.', 'proches', 'Eles são muito próximos.'),
        x('La station la plus ____ est à Cayenne.', 'proche', 'O posto mais próximo fica em Caiena.'),
      ],
      explanation: {
        lead: '**Proche** é "próximo" no espaço e no coração.',
        blocks: [
          block('Proche ou prochain?', 'Prochain é o próximo da fila ou do calendário.', [
            ['une ville **proche**', 'uma cidade próxima'],
            ['la **prochaine** ville', 'a próxima cidade'],
          ]),
          block('Os seus', 'No plural, são a família e os íntimos.', [
            ['mes **proches**', 'as pessoas próximas de mim'],
          ]),
        ],
      },
    }),
    s('prudent', 'adjective', {
      definition: 'qui fait attention au danger',
      definitionPt: 'que toma cuidado com o perigo',
      translationPt: 'prudente, cuidadoso', english: 'careful', topics: ['descriptions'],
      examples: [
        x('Soyez ____ sur la route.', 'prudents', 'Tomem cuidado na estrada.', 'i'),
        x('Elle est très ____.', 'prudente', 'Ela é muito prudente.'),
        x('Un pilote ____ vit longtemps.', 'prudent', 'Um piloto prudente vive muito.'),
      ],
      explanation: {
        lead: '**Prudent** é "cuidadoso", palavra bem comum. O "ent" soa "ã".',
        blocks: [
          block('Cuide-se!', 'O que as mães dizem na porta.', [
            ['sois **prudent** !', 'tome cuidado!'],
          ]),
        ],
      },
    }),
    s('précis', 'adjective', {
      definition: 'exact, avec des détails',
      definitionPt: 'exato, com detalhes',
      translationPt: 'preciso', english: 'precise', topics: ['descriptions'],
      antonym: ['vague', 'vago'],
      examples: [
        x('Il me faut une réponse ____.', 'précise', 'Preciso de uma resposta precisa.'),
        x('Le départ est à dix heures ____.', 'précises', 'A partida é às dez em ponto.'),
        x("Soyez plus ____, s'il vous plaît.", 'précis', 'Seja mais preciso, por favor.', 'i'),
      ],
      explanation: {
        lead: '**Précis** é "preciso" de exato. Precisar de algo é **avoir besoin de**.',
        blocks: [
          block('Em ponto', 'Com horas, no plural.', [
            ['à dix heures **précises**', 'às dez em ponto', 'a diz‿œʁ pʁesiz'],
          ]),
          block('"Eu preciso" é outra coisa', 'Não use précis.', [
            ["j'ai **besoin** d'aide", 'eu preciso de ajuda'],
          ]),
        ],
      },
    }),
    s('lointain', 'adjective', {
      definition: 'qui est à une grande distance',
      definitionPt: 'que está a uma grande distância',
      translationPt: 'distante', english: 'distant', topics: ['places'],
      antonym: ['proche', 'próximo'],
      examples: [
        x('On entend un bruit ____.', 'lointain', 'Ouve-se um barulho distante.'),
        x('Elle rêve de pays ____.', 'lointains', 'Ela sonha com países distantes.'),
        x("C'est une époque ____.", 'lointaine', 'É uma época distante.'),
      ],
      explanation: {
        lead: '**Lointain** é "distante". Vem de **loin** (longe).',
        blocks: [
          block('Loin ou lointain?', 'Loin acompanha verbo; lointain, substantivo.', [
            ["c'est **loin**", 'é longe'],
            ['un pays **lointain**', 'um país distante'],
          ]),
        ],
      },
    }),
    s('signal', 'noun', {
      definition: 'son ou lumière qui donne une information',
      definitionPt: 'som ou luz que dá uma informação',
      translationPt: 'sinal', english: 'signal', gender: 'm', topics: ['communication'],
      examples: [
        x('Attendez le ____ pour partir.', 'signal', 'Esperem o sinal para sair.', 'i'),
        x("Le ____ vient de l'espace.", 'signal', 'O sinal vem do espaço.'),
        x('Il voit des ____ de fumée.', 'signaux', 'Ele vê sinais de fumaça.'),
      ],
      explanation: {
        lead: '**Signal** é "sinal" combinado, de luz ou som. O **"gn"** soa "nh".',
        blocks: [
          block('Sinal, placa e semáforo', 'O português diz "sinal" para tudo.', [
            ['un **signal**', 'um sinal'],
            ['un **panneau**', 'uma placa'],
            ['un **feu** rouge', 'um sinal vermelho'],
          ]),
          block('Plural em "-aux"', 'Como journal e cheval.', [
            ['des sign**aux**', 'sinais'],
          ]),
        ],
      },
    }),
  ],
}
