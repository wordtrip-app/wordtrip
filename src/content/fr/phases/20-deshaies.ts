import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 20: Deshaies. The botanical garden: the family tree, growing up, getting married and caring
// for children, plants and love.

const s = frenchSense('A2')

export const phase20: Phase = {
  id: 'fr:a2:08',
  number: 20,
  cefr: 'A2',
  city: 'Deshaies',
  region: 'Guadalupe',
  arrival: 'Colibris, flores do tamanho de um prato e uma família inteira fazendo piquenique na sombra. Em Deshaies você conhece tios, primos e avós, e fala de amor em francês.',
  senses: [
    s('planter', 'verb', {
      definition: 'mettre une graine ou un arbre dans la terre',
      definitionPt: 'pôr uma semente ou uma árvore na terra',
      translationPt: 'plantar', english: 'to plant', topics: ['actions', 'nature'],
      examples: [
        x('On a ____ un manguier.', 'planté', 'A gente plantou uma mangueira.', 'pc'),
        x('Elle ____ des roses chaque année.', 'plante', 'Ela planta rosas todo ano.'),
        x('Mon grand-père ____ des bananes.', 'plantait', 'Meu avô plantava bananas.', 'im'),
      ],
      explanation: {
        lead: '**Planter** é "plantar". No computador, é "travar".',
        blocks: [
          block('Travou!', 'A gíria de escritório.', [
            ['mon ordinateur a **planté**', 'meu computador travou', 'mɔ̃n‿ɔʁdinatœʁ a plɑ̃te'],
          ]),
        ],
      },
    }),
    s('arroser', 'verb', {
      definition: "donner de l'eau aux fleurs",
      definitionPt: 'dar água às flores',
      translationPt: 'regar', english: 'to water', topics: ['actions', 'nature'],
      examples: [
        x("N'oublie pas d'____ les fleurs.", 'arroser', 'Não esqueça de regar as flores.', 'inf'),
        x('Il ____ le jardin le soir.', 'arrose', 'Ele rega o jardim à noite.'),
        x("J'ai trop ____ ce cactus.", 'arrosé', 'Eu reguei demais este cacto.', 'pc'),
      ],
      explanation: {
        lead: '**Arroser** é "regar". O "s" entre vogais soa "z".',
        blocks: [
          block('Comemorar bebendo', 'Na conversa, "regar" uma notícia é brindar.', [
            ["ça s'**arrose** !", 'isso merece um brinde!'],
          ]),
        ],
      },
    }),
    s('grandir', 'verb', {
      definition: 'devenir plus haut ou plus âgé',
      definitionPt: 'ficar mais alto ou mais velho',
      translationPt: 'crescer', english: 'to grow up', topics: ['actions', 'people'],
      examples: [
        x('Tu as ____ !', 'grandi', 'Você cresceu!', 'pc'),
        x('Les enfants ____ trop vite.', 'grandissent', 'As crianças crescem rápido demais.'),
        x("J'ai ____ à Pointe-à-Pitre.", 'grandi', 'Eu cresci em Pointe-à-Pitre.', 'pc'),
      ],
      explanation: {
        lead: '**Grandir** tem **grand** dentro: ficar grande. Segue finir.',
        blocks: [
          block('Do adjetivo ao verbo', 'A mesma receita, três vezes.', [
            ['grand, **grandir**', 'grande, crescer'],
            ['gros, **grossir**', 'gordo, engordar'],
            ['maigre, **maigrir**', 'magro, emagrecer'],
          ]),
        ],
      },
    }),
    s('naître', 'verb', {
      definition: 'commencer à vivre',
      definitionPt: 'começar a viver',
      translationPt: 'nascer', english: 'to be born', topics: ['actions', 'people'],
      antonym: ['mourir', 'morrer'],
      examples: [
        x('Je suis ____ en juillet.', 'né', 'Eu nasci em julho.', 'pc'),
        x('Le bébé va ____ ce mois-ci.', 'naître', 'O bebê vai nascer este mês.', 'inf'),
        x('Elles sont ____ le même jour.', 'nées', 'Elas nasceram no mesmo dia.', 'pc'),
      ],
      explanation: {
        lead: '**Naître** é "nascer". Quase sempre aparece no passado, com **être**.',
        blocks: [
          block('Onde você nasceu?', 'A mulher escreve née, com "e".', [
            ['je suis **né** au Brésil', 'eu nasci no Brasil (homem)'],
            ['je suis **née** au Brésil', 'eu nasci no Brasil (mulher)'],
          ]),
        ],
      },
    }),
    s('se marier', 'verb', {
      definition: 'devenir mari et femme',
      definitionPt: 'tornar-se marido e mulher',
      translationPt: 'casar-se', english: 'to get married', topics: ['actions', 'family'],
      antonym: ['divorcer', 'divorciar-se'],
      examples: [
        x('Ils se ____ samedi.', 'marient', 'Eles se casam no sábado.'),
        x("Ma sœur s'est ____ à la plage.", 'mariée', 'Minha irmã se casou na praia.', 'pc'),
        x('On va se ____ dans ce jardin.', 'marier', 'A gente vai se casar neste jardim.', 'inf'),
      ],
      explanation: {
        lead: '**Se marier** é "casar-se". Lembre: casser é quebrar.',
        blocks: [
          block('Casar com: avec', 'Como em português.', [
            ['elle **se marie avec** Paul', 'ela se casa com o Paul'],
          ]),
        ],
      },
    }),
    s('élever', 'verb', {
      definition: 'aider un enfant à grandir ; aussi, avoir des animaux de ferme',
      definitionPt: 'ajudar uma criança a crescer; também, ter animais de fazenda',
      translationPt: 'criar (filhos, bichos)', english: 'to raise', topics: ['actions', 'family'],
      examples: [
        x('Ma grand-mère a ____ six enfants.', 'élevé', 'Minha avó criou seis filhos.', 'pc'),
        x('Ils ____ des chèvres.', 'élèvent', 'Eles criam cabras.'),
        x('Elle ____ son fils toute seule.', 'élève', 'Ela cria o filho sozinha.'),
      ],
      explanation: {
        lead: '**Élever** é "criar" gente e bicho. Criar uma obra é **créer**.',
        blocks: [
          block('Bem-educado', 'Quem foi "bem criado".', [
            ['un enfant bien **élevé**', 'uma criança bem-educada', 'œ̃n‿ɑ̃fɑ̃ bjɛ̃n‿elve'],
          ]),
        ],
      },
    }),
    s('nourrir', 'verb', {
      definition: 'donner à manger',
      definitionPt: 'dar de comer',
      translationPt: 'alimentar', english: 'to feed', topics: ['actions', 'food'],
      examples: [
        x('Elle ____ les colibris à la main.', 'nourrit', 'Ela alimenta os colibris na mão.'),
        x('Ne ____ pas les animaux.', 'nourrissez', 'Não alimentem os animais.', 'i'),
        x('Ce jardin ____ toute la famille.', 'nourrit', 'Esta horta alimenta a família toda.'),
      ],
      explanation: {
        lead: '**Nourrir** é "alimentar". A comida é **la nourriture**.',
        blocks: [
          block('A família', 'Do verbo à babá.', [
            ['la **nourriture**', 'a comida'],
            ['une **nourrice**', 'uma babá'],
          ]),
        ],
      },
    }),
    s('caresser', 'verb', {
      definition: 'passer la main doucement sur la peau ou le poil',
      definitionPt: 'passar a mão de leve na pele ou no pelo',
      translationPt: 'acariciar, fazer carinho', english: 'to stroke, to pet', topics: ['actions', 'feelings'],
      examples: [
        x('Tu peux ____ le chat.', 'caresser', 'Você pode fazer carinho no gato.', 'inf'),
        x('Il lui ____ les cheveux.', 'caresse', 'Ele acaricia o cabelo dela.'),
        x('Le vent ____ les fleurs.', 'caressait', 'O vento acariciava as flores.', 'im'),
      ],
      explanation: {
        lead: '**Caresser** é "fazer carinho". O francês tem um verbo só para isso.',
        blocks: [
          block('Um carinho', 'O substantivo.', [
            ['une **caresse**', 'um carinho'],
          ]),
        ],
      },
    }),
    s('soigner', 'verb', {
      definition: "s'occuper d'un malade ; aussi, faire avec attention",
      definitionPt: 'cuidar de um doente; também, fazer com atenção',
      translationPt: 'cuidar, tratar', english: 'to treat, to care for', topics: ['health'],
      examples: [
        x('Le vétérinaire ____ mon perroquet.', 'soigne', 'O veterinário trata o meu papagaio.'),
        x("Elle s'est bien ____.", 'soignée', 'Ela se cuidou bem.', 'pc'),
        x('On ____ la fièvre avec des herbes.', 'soignait', 'Tratava-se a febre com ervas.', 'im'),
      ],
      explanation: {
        lead: '**Soigner** é "tratar" da saúde. O **"oign"** soa "uanh".',
        blocks: [
          block('Cuidar de uma criança', "Aí é s'occuper de.", [
            ['**soigner** un malade', 'tratar um doente'],
            ["**s'occuper d'**un enfant", 'cuidar de uma criança', 'sɔkype dœ̃n‿ɑ̃fɑ̃'],
          ]),
        ],
      },
    }),
    s('ressembler', 'verb', {
      definition: 'avoir presque le même visage ou la même forme',
      definitionPt: 'ter quase o mesmo rosto ou a mesma forma',
      translationPt: 'parecer-se com', english: 'to look like', topics: ['descriptions', 'family'],
      examples: [
        x('Tu ____ à ta mère.', 'ressembles', 'Você se parece com a sua mãe.'),
        x('Ils se ____ beaucoup.', 'ressemblent', 'Eles se parecem muito.'),
        x('Cette fleur ____ à un oiseau.', 'ressemble', 'Esta flor parece um pássaro.'),
      ],
      explanation: {
        lead: '**Ressembler** é "parecer-se com". A pessoa vem com **"à"**, e não "com".',
        blocks: [
          block('Parecer: sembler ou ressembler?', 'Um dá impressão; o outro compara.', [
            ['il **semble** triste', 'ele parece triste'],
            ['il **ressemble à** son père', 'ele se parece com o pai'],
          ]),
        ],
      },
    }),
    s("s'occuper", 'verb', {
      definition: "prendre soin de quelqu'un ou de quelque chose",
      definitionPt: 'tomar conta de alguém ou de alguma coisa',
      translationPt: 'cuidar de, ocupar-se', english: 'to take care of', topics: ['actions', 'family'],
      examples: [
        x("Je m'____ des enfants.", 'occupe', 'Eu cuido das crianças.'),
        x("Qui s'____ du jardin ?", 'occupe', 'Quem cuida do jardim?'),
        x("On s'est ____ de tout.", 'occupés', 'A gente cuidou de tudo.', 'pc'),
      ],
      explanation: {
        lead: '**S\'occuper de** é "cuidar de". Também é "deixa comigo".',
        blocks: [
          block('Deixa comigo!', 'A frase de quem resolve.', [
            ["je m'en **occupe** !", 'deixa comigo!', 'ʒə mɑ̃n‿ɔkyp'],
          ]),
        ],
      },
    }),
    s("s'inquiéter", 'verb', {
      definition: "avoir peur qu'il arrive quelque chose",
      definitionPt: 'ter medo de que aconteça alguma coisa',
      translationPt: 'preocupar-se', english: 'to worry', topics: ['feelings'],
      examples: [
        x("Ne t'____ pas, il va revenir.", 'inquiète', 'Não se preocupe, ele vai voltar.', 'i'),
        x("Sa mère s'____ pour rien.", 'inquiète', 'A mãe dele se preocupa à toa.'),
        x('Je me suis ____ toute la nuit.', 'inquiétée', 'Eu fiquei preocupada a noite toda.', 'pc'),
      ],
      explanation: {
        lead: '**S\'inquiéter** é "preocupar-se": perder a quietude.',
        blocks: [
          block('Relaxa!', 'Na conversa, o "ne" some. Entre jovens, vira uma palavra só.', [
            ["t'**inquiète** !", 'relaxa!', 'tɛ̃kjɛt'],
          ]),
        ],
      },
    }),
    s('prier', 'verb', {
      definition: 'parler à Dieu ; aussi, demander avec politesse',
      definitionPt: 'falar com Deus; também, pedir com educação',
      translationPt: 'rezar, orar', english: 'to pray', topics: ['actions'],
      examples: [
        x('Elle ____ chaque soir.', 'prie', 'Ela reza toda noite.'),
        x('Ils ont ____ pour le bébé.', 'prié', 'Eles rezaram pelo bebê.', 'pc'),
        x("Je vous ____ de m'excuser.", 'prie', 'Peço que me desculpe.'),
      ],
      explanation: {
        lead: '**Prier** é "rezar". É dele que vem a resposta a merci.',
        blocks: [
          block('De nada', 'A forma mais educada.', [
            ['je vous en **prie**', 'de nada, imagine', 'ʒə vuz‿ɑ̃ pʁi'],
          ]),
        ],
      },
    }),
    s('amener', 'verb', {
      definition: 'venir avec une personne',
      definitionPt: 'vir com uma pessoa',
      translationPt: 'trazer (alguém)', english: 'to bring (someone)', topics: ['actions'],
      antonym: ['emmener', 'levar (alguém)'],
      examples: [
        x('____ ton frère à la fête !', 'Amène', 'Traga o seu irmão para a festa!', 'i'),
        x('Il a ____ sa fiancée.', 'amené', 'Ele trouxe a noiva.', 'pc'),
        x("Elle ____ les enfants à l'école.", 'amène', 'Ela leva as crianças à escola.'),
      ],
      explanation: {
        lead: '**Amener** é "trazer" uma **pessoa**. Trazer uma coisa é **apporter**.',
        blocks: [
          block('Pessoa ou coisa?', 'O francês separa.', [
            ["j'**amène** ma sœur", 'eu trago a minha irmã'],
            ["j'**apporte** un gâteau", 'eu trago um bolo'],
          ]),
        ],
      },
    }),
    s('regretter', 'verb', {
      definition: "être triste d'avoir fait quelque chose ; aussi, sentir l'absence",
      definitionPt: 'ficar triste por ter feito alguma coisa; também, sentir a ausência',
      translationPt: 'arrepender-se; lamentar', english: 'to regret', topics: ['feelings'],
      examples: [
        x('Je ne ____ rien.', 'regrette', 'Eu não me arrependo de nada.'),
        x('Elle a ____ ses paroles.', 'regretté', 'Ela se arrependeu das palavras.', 'pc'),
        x("Nous ____, c'est complet.", 'regrettons', 'Lamentamos, está lotado.'),
      ],
      explanation: {
        lead: '**Regretter** é "arrepender-se", sem o "se". Édith Piaf canta exatamente isso.',
        blocks: [
          block('Non, rien de rien', 'O verso mais famoso.', [
            ['non, je ne **regrette** rien', 'não, não me arrependo de nada'],
          ]),
        ],
      },
    }),
    s('volontiers', 'adverb', {
      definition: 'avec plaisir',
      definitionPt: 'com prazer',
      translationPt: 'com prazer, de bom grado', english: 'gladly', topics: ['communication'],
      examples: [
        x('Un café ? ____ !', 'Volontiers', 'Um café? Com prazer!', 'p', { wrong: ['Personne', 'Jamais', 'Très'] }),
        x('Je reste ____ dîner.', 'volontiers', 'Eu fico com prazer para jantar.', 'p', { wrong: ['personne', 'où', 'très'] }),
        x('Elle parle ____ de ses plantes.', 'volontiers', 'Ela fala com gosto das plantas dela.', 'p', { wrong: ['personne', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Volontiers** é um "sim" simpático. O "s" é mudo: "vo-lõ-tiê".',
        blocks: [
          block('Aceitar com charme', 'Do simples ao caloroso.', [
            ['oui, **merci**', 'sim, obrigado'],
            ['**volontiers** !', 'com prazer!'],
          ]),
        ],
      },
    }),
    s('tant', 'adverb', {
      definition: 'en si grande quantité, si fort',
      definitionPt: 'em tão grande quantidade, tão forte',
      translationPt: 'tanto', english: 'so much', topics: ['descriptions'],
      examples: [
        x("Je t'aime ____ !", 'tant', 'Eu te amo tanto!', 'p', { wrong: ['personne', 'où', 'très'] }),
        x('Il a ____ plu cette année.', 'tant', 'Choveu tanto este ano.', 'pc', { wrong: ['personne', 'où', 'très'] }),
        x('Ne travaille pas ____ !', 'tant', 'Não trabalhe tanto!', 'i', { wrong: ['personne', 'où', 'très'] }),
      ],
      explanation: {
        lead: '**Tant** é "tanto". Soa igual a **temps** e **t\'en**.',
        blocks: [
          block('Melhor assim, pena', 'Duas respostas prontas.', [
            ['**tant** mieux !', 'melhor assim!'],
            ['**tant** pis !', 'paciência!'],
          ]),
          block('Tanto de', 'Antes de nome, com **"de"**.', [
            ['**tant de** fleurs', 'tantas flores'],
          ]),
        ],
      },
    }),
    s('enfance', 'noun', {
      definition: 'période de la vie avant douze ans',
      definitionPt: 'período da vida antes dos doze anos',
      translationPt: 'infância', english: 'childhood', gender: 'f', topics: ['family', 'time'],
      examples: [
        x("J'ai passé mon ____ ici.", 'enfance', 'Eu passei a infância aqui.', 'pc'),
        x("C'est un ami d'____.", 'enfance', 'É um amigo de infância.'),
        x('Son ____ a été heureuse.', 'enfance', 'A infância dele foi feliz.', 'pc'),
      ],
      explanation: {
        lead: '**Enfance** é "infância". Vem de **enfant**, e o começo é nasal.',
        blocks: [
          block('As idades', 'Três palavras em ordem.', [
            ["l'**enfance**", 'a infância'],
            ['la **jeunesse**', 'a juventude'],
            ['la **vieillesse**', 'a velhice'],
          ]),
        ],
      },
    }),
    s('bébé', 'noun', {
      definition: 'tout petit enfant',
      definitionPt: 'criança bem pequena',
      translationPt: 'bebê', english: 'baby', gender: 'm', topics: ['family'],
      examples: [
        x('Le ____ dort enfin.', 'bébé', 'O bebê dorme, até que enfim.'),
        x('Elle attend un ____.', 'bébé', 'Ela está esperando um bebê.'),
        x("Les ____ rient dans l'herbe.", 'bébés', 'Os bebês riem na grama.'),
      ],
      explanation: {
        lead: '**Bébé** é "bebê", com som fechado: "bê-bê". Sempre masculino.',
        blocks: [
          block('Grávida', 'O francês tem uma palavra que assusta.', [
            ['elle est **enceinte**', 'ela está grávida'],
          ]),
        ],
      },
    }),
    s('garçon', 'noun', {
      definition: "enfant qui n'est pas une fille",
      definitionPt: 'criança que não é menina',
      translationPt: 'menino', english: 'boy', gender: 'm', topics: ['people'],
      antonym: ['fille', 'menina'],
      examples: [
        x('Ce ____ adore les insectes.', 'garçon', 'Este menino adora insetos.'),
        x('Ils ont deux ____ et une fille.', 'garçons', 'Eles têm dois meninos e uma menina.'),
        x("C'est un ____ ou une fille ?", 'garçon', 'É menino ou menina?'),
      ],
      explanation: {
        lead: '**Garçon** é "menino". Não chame o garçom assim: hoje soa mal.',
        blocks: [
          block('Chamar o garçom', 'Use a palavra mágica.', [
            ["**s'il vous plaît** !", 'por favor! (para chamar)'],
          ]),
        ],
      },
    }),
    s('mari', 'noun', {
      definition: 'homme avec qui une femme est mariée',
      definitionPt: 'homem com quem uma mulher é casada',
      translationPt: 'marido', english: 'husband', gender: 'm', topics: ['family'],
      antonym: ['femme', 'esposa'],
      examples: [
        x('Mon ____ fait la cuisine.', 'mari', 'Meu marido cozinha.'),
        x('Son ____ est guadeloupéen.', 'mari', 'O marido dela é de Guadalupe.'),
        x('Les ____ attendent dehors.', 'maris', 'Os maridos esperam lá fora.'),
      ],
      explanation: {
        lead: '**Mari** é "marido". O nosso "-do" sumiu.',
        blocks: [
          block('Marido e mulher', 'Femme é "mulher" e "esposa".', [
            ['mon **mari**', 'o meu marido'],
            ['ma **femme**', 'a minha mulher'],
          ]),
        ],
      },
    }),
    s('oncle', 'noun', {
      definition: 'frère du père ou de la mère',
      definitionPt: 'irmão do pai ou da mãe',
      translationPt: 'tio', english: 'uncle', gender: 'm', topics: ['family'],
      antonym: ['tante', 'tia'],
      examples: [
        x('Mon ____ est jardinier.', 'oncle', 'Meu tio é jardineiro.'),
        x("J'ai trois ____ en Guadeloupe.", 'oncles', 'Eu tenho três tios em Guadalupe.'),
        x("L'____ Raymond raconte des blagues.", 'oncle', 'O tio Raymond conta piadas.'),
      ],
      explanation: {
        lead: '**Oncle** é "tio". O começo é nasal: "õkl".',
        blocks: [
          block('Titio', 'O jeito de criança.', [
            ['**tonton**', 'titio'],
          ]),
        ],
      },
    }),
    s('tante', 'noun', {
      definition: 'sœur du père ou de la mère',
      definitionPt: 'irmã do pai ou da mãe',
      translationPt: 'tia', english: 'aunt', gender: 'f', topics: ['family'],
      antonym: ['oncle', 'tio'],
      examples: [
        x('Ma ____ habite à Deshaies.', 'tante', 'Minha tia mora em Deshaies.'),
        x('Ses ____ parlent toutes en même temps.', 'tantes', 'As tias dela falam todas ao mesmo tempo.'),
        x("Ma ____ m'a appris le créole.", 'tante', 'Minha tia me ensinou crioulo.', 'pc'),
      ],
      explanation: {
        lead: '**Tante** é "tia". A titia é **tata** ou **tatie**.',
        blocks: [
          block('Titia', 'Como tonton para o tio.', [
            ['**tata**', 'titia'],
          ]),
        ],
      },
    }),
    s('cousin', 'noun', {
      definition: "fils de l'oncle",
      definitionPt: 'filho do tio',
      translationPt: 'primo', english: 'cousin', gender: 'm', topics: ['family'],
      examples: [
        x('Mon ____ a mon âge.', 'cousin', 'Meu primo tem a minha idade.'),
        x('Tous mes ____ sont venus.', 'cousins', 'Todos os meus primos vieram.', 'pc'),
        x("C'est le ____ de mon mari.", 'cousin', 'É o primo do meu marido.'),
      ],
      explanation: {
        lead: '**Cousin** é "primo". O "s" soa "z" e o fim é nasal.',
        blocks: [
          block('Prima', 'No feminino, o "n" se ouve.', [
            ['un **cousin**', 'um primo'],
            ['une **cousine**', 'uma prima'],
          ]),
        ],
      },
    }),
    s('grand-mère', 'noun', {
      definition: 'mère du père ou de la mère',
      definitionPt: 'mãe do pai ou da mãe',
      translationPt: 'avó', english: 'grandmother', gender: 'f', topics: ['family'],
      antonym: ['grand-père', 'avô'],
      examples: [
        x('Ma ____ connaît toutes les plantes.', 'grand-mère', 'Minha avó conhece todas as plantas.'),
        x('Sa ____ a quatre-vingt-dix ans.', 'grand-mère', 'A avó dela tem noventa anos.'),
        x('Nos ____ étaient amies.', 'grands-mères', 'Nossas avós eram amigas.', 'im'),
      ],
      explanation: {
        lead: '**Grand-mère** é "avó": a "grande mãe". O "d" é mudo.',
        blocks: [
          block('Vovó', 'O nome carinhoso.', [
            ['**mamie**', 'vovó'],
          ]),
        ],
      },
    }),
    s('grand-père', 'noun', {
      definition: 'père du père ou de la mère',
      definitionPt: 'pai do pai ou da mãe',
      translationPt: 'avô', english: 'grandfather', gender: 'm', topics: ['family'],
      antonym: ['grand-mère', 'avó'],
      examples: [
        x('Mon ____ a planté cet arbre.', 'grand-père', 'Meu avô plantou esta árvore.', 'pc'),
        x('Le ____ de Léa est pêcheur.', 'grand-père', 'O avô da Léa é pescador.'),
        x('Mes ____ ne se connaissaient pas.', 'grands-pères', 'Meus avôs não se conheciam.', 'im'),
      ],
      explanation: {
        lead: '**Grand-père** é "avô": o "grande pai".',
        blocks: [
          block('Vovô e os avós', 'O casal tem nome próprio.', [
            ['**papi**', 'vovô'],
            ['les **grands-parents**', 'os avós'],
          ]),
        ],
      },
    }),
    s('neveu', 'noun', {
      definition: 'fils du frère ou de la sœur',
      definitionPt: 'filho do irmão ou da irmã',
      translationPt: 'sobrinho', english: 'nephew', gender: 'm', topics: ['family'],
      antonym: ['nièce', 'sobrinha'],
      examples: [
        x('Mon ____ a cassé mon téléphone.', 'neveu', 'Meu sobrinho quebrou o meu telefone.', 'pc'),
        x("J'ai deux ____ jumeaux.", 'neveux', 'Eu tenho dois sobrinhos gêmeos.'),
        x('Elle garde son ____ le mercredi.', 'neveu', 'Ela cuida do sobrinho às quartas.'),
      ],
      explanation: {
        lead: '**Neveu** é "sobrinho". Plural com "x": neveux.',
        blocks: [
          block('Sobrinha', 'A palavra muda bastante.', [
            ['mon **neveu**', 'o meu sobrinho'],
            ['ma **nièce**', 'a minha sobrinha'],
          ]),
        ],
      },
    }),
    s('couple', 'noun', {
      definition: "deux personnes qui s'aiment ou qui vivent ensemble",
      definitionPt: 'duas pessoas que se amam ou que vivem juntas',
      translationPt: 'casal', english: 'couple', gender: 'm', topics: ['family'],
      examples: [
        x('Ce ____ danse sous les arbres.', 'couple', 'Este casal dança embaixo das árvores.'),
        x('Ils vivent en ____ depuis un an.', 'couple', 'Eles vivem juntos há um ano.'),
        x('Des ____ se promènent dans le jardin.', 'couples', 'Casais passeiam no jardim.'),
      ],
      explanation: {
        lead: '**Couple** é "casal". Um casal de coelhos também serve.',
        blocks: [
          block('Um ou dois?', 'O verbo fica no singular.', [
            ['le **couple** est heureux', 'o casal é feliz'],
          ]),
        ],
      },
    }),
    s('mariage', 'noun', {
      definition: 'cérémonie où deux personnes deviennent mari et femme',
      definitionPt: 'cerimônia em que duas pessoas se tornam marido e mulher',
      translationPt: 'casamento', english: 'wedding; marriage', gender: 'm', topics: ['family'],
      antonym: ['divorce', 'divórcio'],
      examples: [
        x('Le ____ a lieu dans le jardin.', 'mariage', 'O casamento acontece no jardim.'),
        x('Je suis invité à deux ____.', 'mariages', 'Estou convidado para dois casamentos.'),
        x('Leur ____ a duré vingt ans.', 'mariage', 'O casamento deles durou vinte anos.', 'pc'),
      ],
      explanation: {
        lead: '**Mariage** é "casamento", masculino e com **um "r" só**.',
        blocks: [
          block('Aniversário de casamento', 'Junta as duas palavras.', [
            ['un anniversaire de **mariage**', 'um aniversário de casamento'],
          ]),
        ],
      },
    }),
    s('naissance', 'noun', {
      definition: 'moment où un bébé commence sa vie',
      definitionPt: 'momento em que um bebê começa a vida',
      translationPt: 'nascimento', english: 'birth', gender: 'f', topics: ['family', 'time'],
      antonym: ['mort', 'morte'],
      examples: [
        x('Quelle est votre date de ____ ?', 'naissance', 'Qual é a sua data de nascimento?'),
        x('Il pesait trois kilos à la ____.', 'naissance', 'Ele pesava três quilos ao nascer.', 'im'),
        x('Les ____ sont rares au village.', 'naissances', 'Os nascimentos são raros no vilarejo.'),
      ],
      explanation: {
        lead: '**Naissance** é "nascimento", mas é feminina. Aparece em todo formulário.',
        blocks: [
          block('No formulário', 'Duas linhas que você vai preencher.', [
            ['date de **naissance**', 'data de nascimento'],
            ['lieu de **naissance**', 'local de nascimento'],
          ]),
        ],
      },
    }),
    s('jeunesse', 'noun', {
      definition: "période entre l'enfance et l'âge adulte",
      definitionPt: 'período entre a infância e a idade adulta',
      translationPt: 'juventude', english: 'youth', gender: 'f', topics: ['family', 'time'],
      antonym: ['vieillesse', 'velhice'],
      examples: [
        x('Dans sa ____, il était danseur.', 'jeunesse', 'Na juventude, ele era dançarino.', 'im'),
        x('La ____ passe vite.', 'jeunesse', 'A juventude passa rápido.'),
        x("C'est une photo de ma ____.", 'jeunesse', 'É uma foto da minha juventude.'),
      ],
      explanation: {
        lead: '**Jeunesse** é "juventude". Vem de **jeune** (jovem).',
        blocks: [
          block('Albergue', 'O nome guarda a palavra.', [
            ['une auberge de **jeunesse**', 'um albergue da juventude'],
          ]),
        ],
      },
    }),
    s('âge', 'noun', {
      definition: "nombre d'années de quelqu'un",
      definitionPt: 'número de anos de alguém',
      translationPt: 'idade', english: 'age', gender: 'm', topics: ['family', 'time'],
      examples: [
        x('Quel ____ as-tu ?', 'âge', 'Quantos anos você tem?'),
        x("Il a l'____ de mon père.", 'âge', 'Ele tem a idade do meu pai.'),
        x("Elle a appris à nager à l'____ de six ans.", 'âge', 'Ela aprendeu a nadar aos seis anos.', 'pc'),
      ],
      explanation: {
        lead: '**Âge** é "idade". Para perguntar os anos, é a palavra que você usa.',
        blocks: [
          block('Quantos anos?', 'A resposta usa ans.', [
            ['quel **âge** as-tu ?', 'quantos anos você tem?', 'kɛl‿ɑʒ a ty'],
            ["j'ai trente **ans**", 'tenho trinta anos', 'ʒe tʁɑ̃t‿ɑ̃'],
          ]),
        ],
      },
    }),
    s('papillon', 'noun', {
      definition: 'insecte aux grandes ailes de couleur',
      definitionPt: 'inseto de grandes asas coloridas',
      translationPt: 'borboleta', english: 'butterfly', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ jaune se pose sur la fleur.', 'papillon', 'Uma borboleta amarela pousa na flor.'),
        x('Les ____ vivent peu de temps.', 'papillons', 'As borboletas vivem pouco tempo.'),
        x("Elle a un ____ sur l'épaule.", 'papillon', 'Ela tem uma borboleta no ombro.'),
      ],
      explanation: {
        lead: '**Papillon** é "borboleta" e é masculino. Lembra o fugitivo de Saint-Laurent?',
        blocks: [
          block('Gravata e nado', 'O francês vê borboletas em mais lugares.', [
            ['un nœud **papillon**', 'uma gravata-borboleta'],
            ['nager le **papillon**', 'nadar borboleta'],
          ]),
        ],
      },
    }),
    s('abeille', 'noun', {
      definition: 'insecte qui fait du miel',
      definitionPt: 'inseto que faz mel',
      translationPt: 'abelha', english: 'bee', gender: 'f', topics: ['animals'],
      examples: [
        x("Une ____ m'a piqué !", 'abeille', 'Uma abelha me picou!', 'pc'),
        x('Les ____ adorent ce jardin.', 'abeilles', 'As abelhas adoram este jardim.'),
        x("L'____ vole de fleur en fleur.", 'abeille', 'A abelha voa de flor em flor.'),
      ],
      explanation: {
        lead: '**Abeille** é "abelha". O nosso "-elha" vira **"-eille"**.',
        blocks: [
          block('"-elha" e "-eille"', 'O par funciona de novo.', [
            ['une ab**eille**', 'uma abelha'],
            ['une or**eille**', 'uma orelha'],
            ['une bout**eille**', 'uma garrafa'],
          ]),
        ],
      },
    }),
    s('graine', 'noun', {
      definition: "petite partie d'une plante qu'on met en terre",
      definitionPt: 'pequena parte de uma planta que se põe na terra',
      translationPt: 'semente', english: 'seed', gender: 'f', topics: ['nature'],
      examples: [
        x('Mets la ____ dans la terre.', 'graine', 'Ponha a semente na terra.', 'i'),
        x('Les oiseaux mangent les ____.', 'graines', 'Os pássaros comem as sementes.'),
        x('Cette ____ vient du Brésil.', 'graine', 'Esta semente vem do Brasil.'),
      ],
      explanation: {
        lead: '**Graine** é "semente". Grão de café ou de arroz é **grain**.',
        blocks: [
          block('Grain ou graine?', 'Uma se come; a outra se planta.', [
            ['un **grain** de café', 'um grão de café'],
            ['une **graine** de tomate', 'uma semente de tomate'],
          ]),
        ],
      },
    }),
    s('parfum', 'noun', {
      definition: "bonne odeur ; aussi, goût d'une glace",
      definitionPt: 'cheiro bom; também, sabor de um sorvete',
      translationPt: 'perfume; sabor (de sorvete)', english: 'perfume; flavor', gender: 'm', topics: ['descriptions', 'food'],
      examples: [
        x('Quel est ce ____ ?', 'parfum', 'Que perfume é este?'),
        x('Quel ____ ? Coco ou mangue ?', 'parfum', 'Qual sabor? Coco ou manga?'),
        x('Les ____ du jardin changent le soir.', 'parfums', 'Os perfumes do jardim mudam à noite.'),
      ],
      explanation: {
        lead: '**Parfum** é "perfume" e também o "sabor" do sorvete. O "um" é nasal.',
        blocks: [
          block('Na sorveteria', 'A pergunta que vem depois das bolas.', [
            ['quel **parfum** ?', 'qual sabor?'],
          ]),
        ],
      },
    }),
    s('branche', 'noun', {
      definition: "bras d'un arbre",
      definitionPt: 'braço de uma árvore',
      translationPt: 'galho', english: 'branch', gender: 'f', topics: ['nature'],
      examples: [
        x('Un colibri dort sur la ____.', 'branche', 'Um colibri dorme no galho.'),
        x('La ____ a cassé.', 'branche', 'O galho quebrou.', 'pc'),
        x('Il coupe les ____ mortes.', 'branches', 'Ele corta os galhos secos.'),
      ],
      explanation: {
        lead: '**Branche** é "galho". Não confunda com **blanche** (branca).',
        blocks: [
          block('"R" ou "l"?', 'Uma letra só.', [
            ['une b**r**anche', 'um galho'],
            ['b**l**anche', 'branca'],
          ]),
        ],
      },
    }),
    s('bonheur', 'noun', {
      definition: "état d'une personne très heureuse",
      definitionPt: 'estado de uma pessoa muito feliz',
      translationPt: 'felicidade', english: 'happiness', gender: 'm', topics: ['feelings'],
      antonym: ['malheur', 'infelicidade'],
      examples: [
        x("Quel ____ d'être ici !", 'bonheur', 'Que felicidade estar aqui!'),
        x('Il cherche le ____.', 'bonheur', 'Ele procura a felicidade.'),
        x('Ce trèfle porte ____.', 'bonheur', 'Este trevo dá sorte.'),
      ],
      explanation: {
        lead: '**Bonheur** é "felicidade", masculino. Soa igual a "bonne heure".',
        blocks: [
          block('Dar sorte', 'O contrário de porter malheur.', [
            ['ça porte **bonheur**', 'isso dá sorte'],
          ]),
        ],
      },
    }),
    s('joie', 'noun', {
      definition: 'sentiment très agréable, envie de rire',
      definitionPt: 'sentimento muito agradável, vontade de rir',
      translationPt: 'alegria', english: 'joy', gender: 'f', topics: ['feelings'],
      antonym: ['tristesse', 'tristeza'],
      examples: [
        x('Elle pleure de ____.', 'joie', 'Ela chora de alegria.'),
        x('Quelle ____ de te voir !', 'joie', 'Que alegria te ver!'),
        x('Les petites ____ suffisent.', 'joies', 'As pequenas alegrias bastam.'),
      ],
      explanation: {
        lead: '**Joie** é "alegria". Soa "juá". Joia de usar no pescoço é outra coisa: **bijou**.',
        blocks: [
          block('Alegria de viver', 'A expressão correu o mundo.', [
            ['la **joie** de vivre', 'a alegria de viver'],
          ]),
        ],
      },
    }),
    s('confiance', 'noun', {
      definition: "sentiment qu'on peut croire quelqu'un",
      definitionPt: 'sentimento de que se pode acreditar em alguém',
      translationPt: 'confiança', english: 'trust', gender: 'f', topics: ['feelings'],
      examples: [
        x('Fais-moi ____.', 'confiance', 'Confie em mim.', 'i'),
        x('Il a perdu ma ____.', 'confiance', 'Ele perdeu a minha confiança.', 'pc'),
        x('Elle manque de ____ en elle.', 'confiance', 'Falta confiança nela mesma.'),
      ],
      explanation: {
        lead: '**Confiance** é "confiança". Para "confiar", o francês **faz** confiança.',
        blocks: [
          block('Confiar em', 'O verbo é faire, com **"à"**.', [
            ['je **fais confiance à** Paul', 'eu confio no Paul'],
          ]),
        ],
      },
    }),
    s('amoureux', 'adjective', {
      definition: "qui aime quelqu'un très fort",
      definitionPt: 'que ama alguém muito',
      translationPt: 'apaixonado', english: 'in love', topics: ['feelings', 'descriptions'],
      examples: [
        x('Je suis ____ de toi.', 'amoureux', 'Estou apaixonado por você.'),
        x('Elle est tombée ____.', 'amoureuse', 'Ela se apaixonou.', 'pc'),
        x("Ils sont ____ depuis l'école.", 'amoureux', 'Eles são apaixonados desde a escola.'),
      ],
      explanation: {
        lead: '**Amoureux** é "apaixonado". Por alguém: **de**, e não "por".',
        blocks: [
          block('Apaixonar-se', 'O francês "cai" apaixonado.', [
            ['tomber **amoureux**', 'apaixonar-se'],
          ]),
        ],
      },
    }),
    s('adorable', 'adjective', {
      definition: 'très gentil et très joli',
      definitionPt: 'muito gentil e muito bonito',
      translationPt: 'adorável, fofo', english: 'adorable', topics: ['descriptions'],
      examples: [
        x('Ce bébé est ____ !', 'adorable', 'Este bebê é um amor!'),
        x('Merci, tu es ____.', 'adorable', 'Obrigado, você é um amor.'),
        x('Leurs enfants sont ____.', 'adorables', 'Os filhos deles são adoráveis.'),
      ],
      explanation: {
        lead: '**Adorable** é "adorável". Serve para bebê, gato e quem faz um favor.',
        blocks: [
          block('Que amor!', 'O elogio mais fácil.', [
            ["c'est **adorable** !", 'que amor!'],
          ]),
        ],
      },
    }),
    s('mignon', 'adjective', {
      definition: 'petit et joli',
      definitionPt: 'pequeno e bonito',
      translationPt: 'fofo, bonitinho', english: 'cute', topics: ['descriptions'],
      antonym: ['laid', 'feio'],
      examples: [
        x('Il est trop ____, ce chien !', 'mignon', 'Este cachorro é fofo demais!'),
        x('Quelle fille ____ !', 'mignonne', 'Que menina bonitinha!'),
        x('Les petits chats sont ____.', 'mignons', 'Os gatinhos são fofos.'),
      ],
      explanation: {
        lead: '**Mignon** é "fofo". O filé-mignon é, então, o filé "bonitinho".',
        blocks: [
          block('Que fofo!', 'Os jovens usam trop no lugar de très.', [
            ['trop **mignon** !', 'que fofo!'],
          ]),
        ],
      },
    }),
    s('jaloux', 'adjective', {
      definition: "qui a peur de perdre l'amour ou qui veut ce que les autres ont",
      definitionPt: 'que tem medo de perder o amor ou que quer o que os outros têm',
      translationPt: 'ciumento; com inveja', english: 'jealous', topics: ['feelings', 'descriptions'],
      examples: [
        x('Il est ____ de mon frère.', 'jaloux', 'Ele tem ciúme do meu irmão.'),
        x("Elle n'est pas ____.", 'jalouse', 'Ela não é ciumenta.'),
        x('Ils étaient ____ de notre maison.', 'jaloux', 'Eles tinham inveja da nossa casa.', 'im'),
      ],
      explanation: {
        lead: '**Jaloux** é "ciumento" e "invejoso". O feminino é **jalouse**.',
        blocks: [
          block('Ciúme ou inveja?', 'O francês usa a mesma palavra.', [
            ['je suis **jaloux** !', 'que inveja! / estou com ciúme!'],
          ]),
        ],
      },
    }),
    s('sage', 'adjective', {
      definition: 'calme et obéissant ; aussi, qui réfléchit bien',
      definitionPt: 'calmo e obediente; também, que pensa bem',
      translationPt: 'comportado; sábio', english: 'good; wise', topics: ['descriptions', 'people'],
      examples: [
        x("Sois ____ à l'école.", 'sage', 'Comporte-se na escola.', 'i'),
        x('Les enfants ont été ____.', 'sages', 'As crianças se comportaram.', 'pc'),
        x("C'est une décision ____.", 'sage', 'É uma decisão sábia.'),
      ],
      explanation: {
        lead: '**Sage** é "comportado" para criança e "sábio" para adulto.',
        blocks: [
          block('O bebê é sábio?', 'Não: ele só não chora.', [
            ['un bébé **sage**', 'um bebê tranquilo'],
            ['un vieux **sage**', 'um velho sábio'],
          ]),
          block('Parteira', 'Ao pé da letra, a "mulher sábia".', [
            ['une **sage**-femme', 'uma parteira'],
          ]),
        ],
      },
    }),
    s('timide', 'adjective', {
      definition: "qui n'ose pas parler aux gens",
      definitionPt: 'que não tem coragem de falar com as pessoas',
      translationPt: 'tímido', english: 'shy', topics: ['people', 'descriptions'],
      examples: [
        x('Il est trop ____ pour danser.', 'timide', 'Ele é tímido demais para dançar.'),
        x('Mon cousin est très ____.', 'timide', 'Meu primo é muito tímido.'),
        x('Elles sont un peu ____.', 'timides', 'Elas são um pouco tímidas.'),
      ],
      explanation: {
        lead: '**Timide** é "tímido" e "tímida". Uma forma só para os dois.',
        blocks: [
          block('Sem diferença', 'Adjetivos em "-e" não mudam no feminino.', [
            ['il est **timide**', 'ele é tímido'],
            ['elle est **timide**', 'ela é tímida'],
          ]),
        ],
      },
    }),
    s('fidèle', 'adjective', {
      definition: 'qui ne trompe pas, qui reste ami',
      definitionPt: 'que não trai, que continua amigo',
      translationPt: 'fiel', english: 'faithful, loyal', topics: ['people', 'descriptions'],
      antonym: ['infidèle', 'infiel'],
      examples: [
        x('Son chien est très ____.', 'fidèle', 'O cachorro dele é muito fiel.'),
        x('Elle est ____ à ses amis.', 'fidèle', 'Ela é fiel aos amigos.'),
        x('Merci à nos clients ____.', 'fidèles', 'Obrigado aos nossos clientes fiéis.'),
      ],
      explanation: {
        lead: '**Fidèle** é "fiel". Junta-se com **"à"**.',
        blocks: [
          block('Cartão de fidelidade', 'A palavra do caixa.', [
            ['une carte de **fidélité**', 'um cartão de fidelidade'],
          ]),
        ],
      },
    }),
    s('violet', 'adjective', {
      definition: 'entre le bleu et le rouge',
      definitionPt: 'entre o azul e o vermelho',
      translationPt: 'roxo, violeta', english: 'purple', topics: ['descriptions'],
      examples: [
        x('Cette orchidée est ____.', 'violette', 'Esta orquídea é roxa.'),
        x('Le ciel devient ____.', 'violet', 'O céu fica roxo.'),
        x("J'adore ces fruits ____.", 'violets', 'Eu adoro estas frutas roxas.'),
      ],
      explanation: {
        lead: '**Violet** é "roxo". O feminino dobra o "t": violette.',
        blocks: [
          block('A flor', 'É o próprio feminino.', [
            ['une **violette**', 'uma violeta'],
          ]),
        ],
      },
    }),
    s('rose', 'adjective', {
      definition: 'entre le rouge et le blanc',
      definitionPt: 'entre o vermelho e o branco',
      translationPt: 'rosa, cor-de-rosa', english: 'pink', topics: ['descriptions'],
      examples: [
        x("Des flamants ____ marchent dans l'eau.", 'roses', 'Flamingos cor-de-rosa andam na água.'),
        x('Sa robe est ____.', 'rose', 'O vestido dela é rosa.'),
        x('Le bébé a les joues ____.', 'roses', 'O bebê tem as bochechas rosadas.'),
      ],
      explanation: {
        lead: '**Rose** é "rosa": a cor e a flor. O "s" soa "z".',
        blocks: [
          block('Cor ou flor?', 'O artigo separa.', [
            ['**le** rose', 'o rosa (cor)'],
            ['**la** rose', 'a rosa (flor)'],
          ]),
        ],
      },
    }),
    s('tendre', 'adjective', {
      definition: "doux et plein d'amour ; aussi, facile à couper (viande)",
      definitionPt: 'doce e cheio de amor; também, fácil de cortar (carne)',
      translationPt: 'carinhoso; macio', english: 'tender', topics: ['descriptions', 'feelings'],
      antonym: ['dur', 'duro'],
      examples: [
        x('Il est très ____ avec sa fille.', 'tendre', 'Ele é muito carinhoso com a filha.'),
        x('Cette viande est ____.', 'tendre', 'Esta carne é macia.'),
        x('Elle lui dit des mots ____.', 'tendres', 'Ela diz palavras carinhosas para ele.'),
      ],
      explanation: {
        lead: '**Tendre** é "carinhoso" e, no prato, "macio".',
        blocks: [
          block('Ternura', 'O substantivo.', [
            ['la **tendresse**', 'a ternura'],
          ]),
        ],
      },
    }),
  ],
}
