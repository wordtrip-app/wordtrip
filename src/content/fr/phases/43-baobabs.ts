import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 43: the Avenue of the Baobabs. Thousand-year-old trees, beliefs, farming and the environment
// under threat.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:19'].boss

export const phase43: Phase = {
  id: 'fr:b1:19',
  number: 43,
  cefr: 'B1',
  city: 'Avenida dos Baobás',
  region: 'Madagascar',
  arrival: 'Uma estrada de terra vermelha e, dos dois lados, árvores que parecem plantadas de cabeça para baixo. Até o micro-ônibus baixa os faróis, por respeito.',
  senses: [
    s('enraciner', 'verb', {
      definition: 'fixer profondément dans la terre',
      definitionPt: 'fixar profundamente na terra',
      translationPt: 'enraizar', english: 'to root', topics: ['actions', 'nature'],
      examples: [
        x("L'arbre s'____ où il peut.", 'enracine', 'A árvore se enraíza onde pode.'),
        x('Cette idée est bien ____ ici.', 'enracinée', 'Esta ideia está bem enraizada aqui.'),
        x("Il s'est ____ dans ce village.", 'enraciné', 'Ele criou raízes neste vilarejo.', 'pc'),
      ],
      explanation: {
        lead: 'Dentro está **racine**, "raiz".',
        blocks: [
          block('Raiz', 'Da árvore, do dente, da matemática.', [
            ['la **racine** carrée', 'a raiz quadrada'],
          ]),
        ],
      },
    }),
    s('stocker', 'verb', {
      definition: 'garder en quantité pour plus tard',
      definitionPt: 'guardar em quantidade para mais tarde',
      translationPt: 'armazenar', english: 'to store', topics: ['actions'],
      examples: [
        x("Le baobab ____ cent mille litres d'eau.", 'stocke', 'O baobá armazena cem mil litros de água.'),
        x('On a ____ le riz sous le toit.', 'stocké', 'O arroz foi armazenado debaixo do teto.', 'pc'),
        x('Où peut-on ____ tout ça ?', 'stocker', 'Onde a gente pode armazenar tudo isso?', 'inf'),
      ],
      explanation: {
        lead: 'Do inglês *stock*. Na loja: **en stock**, "em estoque".',
        blocks: [
          block('Acabou', 'Na loja.', [
            ["c'est en rupture de **stock**", 'está em falta'],
          ]),
        ],
      },
    }),
    s('vieillir', 'verb', {
      definition: "prendre de l'âge",
      definitionPt: 'ganhar idade',
      translationPt: 'envelhecer', english: 'to grow old', topics: ['actions', 'time'],
      antonym: ['rajeunir', 'rejuvenescer'],
      examples: [
        x('Les baobabs ____ lentement.', 'vieillissent', 'Os baobás envelhecem devagar.'),
        x("Tu n'as pas ____ !", 'vieilli', 'Você não envelheceu!', 'pc'),
        x("J'aimerais ____ ici.", 'vieillir', 'Eu gostaria de envelhecer aqui.', 'inf'),
      ],
      explanation: {
        lead: 'Adjetivo + **-ir** = "ficar": **vieux** → **vieillir**, **grand** → **grandir**.',
        blocks: [
          block('Verbos de ficar', 'O adjetivo dentro.', [
            ['rouge, **rougir**', 'vermelho, ficar vermelho'],
          ]),
        ],
      },
    }),
    s('tronc', 'noun', {
      definition: "partie de l'arbre entre la terre et les branches",
      definitionPt: 'parte da árvore entre a terra e os galhos',
      translationPt: 'tronco', english: 'trunk', gender: 'm', topics: ['nature'],
      examples: [
        x('Il faut dix personnes pour entourer ce ____.', 'tronc', 'São necessárias dez pessoas para abraçar este tronco.'),
        x("Le ____ est creux et plein d'eau.", 'tronc', 'O tronco é oco e cheio de água.'),
        x('Des ____ rouges dans la lumière du soir.', 'troncs', 'Troncos vermelhos na luz do entardecer.'),
      ],
      explanation: {
        lead: 'O "c" é mudo: "trõ". Também é a caixa de esmolas da igreja.',
        blocks: [
          block('Estação comum', 'Matérias de todos.', [
            ['le **tronc** commun', 'o ciclo básico'],
          ]),
        ],
      },
    }),
    s('baobab', 'noun', {
      definition: "arbre énorme d'Afrique et de Madagascar",
      definitionPt: 'árvore enorme da África e de Madagascar',
      translationPt: 'baobá', english: 'baobab', gender: 'm', topics: ['nature'],
      examples: [
        x('Un ____ peut vivre deux mille ans.', 'baobab', 'Um baobá pode viver dois mil anos.'),
        x("Les ____ ont l'air plantés à l'envers.", 'baobabs', 'Os baobás parecem plantados ao contrário.'),
        x('Le Petit Prince avait peur des ____.', 'baobabs', 'O Pequeno Príncipe tinha medo dos baobás.', 'im'),
      ],
      explanation: {
        lead: 'O "b" final se ouve: "ba-ô-báb".',
        blocks: [
          block('No planeta do Pequeno Príncipe', 'O vilão era ele.', [
            ['arracher les **baobabs**', 'arrancar os baobás'],
          ]),
        ],
      },
    }),
    s('écorce', 'noun', {
      definition: "peau dure d'un arbre",
      definitionPt: 'pele dura de uma árvore',
      translationPt: 'casca (de árvore)', english: 'bark', gender: 'f', topics: ['nature'],
      examples: [
        x("L'____ sert à faire des cordes.", 'écorce', 'A casca serve para fazer cordas.'),
        x("L'____ repousse, l'arbre pardonne.", 'écorce', 'A casca cresce de novo, a árvore perdoa.'),
        x("Les ____ d'orange parfument le thé.", 'écorces', 'As cascas de laranja perfumam o chá.'),
      ],
      explanation: {
        lead: 'Casca de ovo é **coquille**; de banana, **peau**; de pão, **croûte**.',
        blocks: [
          block('Quatro cascas', 'O português usa uma só.', [
            ['la **peau** de banane', 'a casca de banana'],
            ["la **coquille** d'œuf", 'a casca de ovo'],
          ]),
        ],
      },
    }),
    s('zébu', 'noun', {
      definition: "vache à bosse d'Afrique et d'Asie",
      definitionPt: 'vaca com corcova da África e da Ásia',
      translationPt: 'zebu', english: 'zebu', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ tire la charrette.', 'zébu', 'O zebu puxa a carroça.'),
        x('Un mariage vaut trois ____.', 'zébus', 'Um casamento vale três zebus.'),
        x('Ce ____ ne laisse passer personne.', 'zébu', 'Este zebu não deixa ninguém passar.'),
      ],
      explanation: {
        lead: 'Metade do gado brasileiro tem esse avô.',
        blocks: [
          block('Parentes', 'A família do pasto.', [
            ['la **vache**, le **bœuf**, le **taureau**', 'a vaca, o boi, o touro'],
          ]),
        ],
      },
    }),
    s('coucher du soleil', 'noun', {
      definition: 'moment où le jour finit',
      definitionPt: 'momento em que o dia acaba',
      translationPt: 'pôr do sol', english: 'sunset', gender: 'm', topics: ['nature', 'time'],
      antonym: ['lever du soleil', 'nascer do sol'],
      examples: [
        x('Le ____ dure cinq minutes.', 'coucher du soleil', 'O pôr do sol dura cinco minutos.'),
        x('On ne parle pas pendant le ____.', 'coucher du soleil', 'Não se fala durante o pôr do sol.'),
        x('Ce ____ vaut le voyage.', 'coucher du soleil', 'Este pôr do sol vale a viagem.'),
      ],
      explanation: {
        lead: 'O sol "se deita", como a gente. De manhã, **se levanta**: **le lever du soleil**.',
        blocks: [
          block('Deitar e levantar', 'Do sol e da gente.', [
            ['le **lever** du soleil', 'o nascer do sol'],
          ]),
        ],
      },
    }),
    s('tombe', 'noun', {
      definition: "endroit où l'on met un mort",
      definitionPt: 'lugar onde se põe um morto',
      translationPt: 'túmulo', english: 'tomb', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ est peinte de couleurs vives.', 'tombe', 'O túmulo é pintado de cores vivas.'),
        x('Ils apportent du rhum sur la ____.', 'tombe', 'Eles levam rum ao túmulo.'),
        x('Les ____ sont plus solides que les maisons.', 'tombes', 'Os túmulos são mais resistentes que as casas.'),
      ],
      explanation: {
        lead: '**La tombe** é o túmulo; **il tombe**, "ele cai": soam iguais.',
        blocks: [
          block('Boca de siri', 'Guarda segredo.', [
            ['muet comme une **tombe**', 'mudo como um túmulo'],
          ]),
        ],
      },
    }),
    s('rite', 'noun', {
      definition: "suite de gestes d'une religion ou d'une tradition",
      definitionPt: 'sequência de gestos de uma religião ou tradição',
      translationPt: 'rito, ritual', english: 'ritual', gender: 'm', topics: ['people'],
      examples: [
        x("C'est un ____ pour remercier les ancêtres.", 'rite', 'É um rito para agradecer aos antepassados.'),
        x('Chaque famille a ses ____.', 'rites', 'Cada família tem os seus ritos.'),
        x('Le café du matin est mon ____.', 'rite', 'O café da manhã é o meu ritual.'),
      ],
      explanation: {
        lead: '**Rite** de passagem: **un rite de passage**.',
        blocks: [
          block('Na passagem', 'Da infância à vida adulta.', [
            ['un **rite** de passage', 'um rito de passagem'],
          ]),
        ],
      },
    }),
    s('croyance', 'noun', {
      definition: 'chose à laquelle on croit',
      definitionPt: 'coisa em que se acredita',
      translationPt: 'crença', english: 'belief', gender: 'f', topics: ['people', 'feelings'],
      examples: [
        x("C'est une vieille ____ du village.", 'croyance', 'É uma velha crença do vilarejo.'),
        x('Je respecte toutes les ____.', 'croyances', 'Respeito todas as crenças.'),
        x("Selon la ____, un esprit vit dans l'arbre.", 'croyance', 'Segundo a crença, um espírito mora na árvore.'),
      ],
      explanation: {
        lead: 'De **croire**, "acreditar": **je crois**, **nous croyons**.',
        blocks: [
          block('Quem crê', 'O adjetivo.', [
            ['je suis **croyant**', 'tenho fé, sou religioso'],
          ]),
        ],
      },
    }),
    s('millénaire', 'adjective', {
      definition: 'qui a mille ans ou plus',
      definitionPt: 'que tem mil anos ou mais',
      translationPt: 'milenar', english: 'thousand-year-old', topics: ['time', 'descriptions'],
      examples: [
        x('Voici un arbre ____.', 'millénaire', 'Aqui está uma árvore milenar.'),
        x("C'est une tradition ____.", 'millénaire', 'É uma tradição milenar.'),
        x('Ces géants ____ meurent de chaleur.', 'millénaires', 'Estes gigantes milenares morrem de calor.'),
      ],
      explanation: {
        lead: 'Também é nome: **un millénaire** são mil anos.',
        blocks: [
          block('Contando o tempo', 'De dez a mil.', [
            ['un **siècle**, un **millénaire**', 'um século, um milênio'],
          ]),
        ],
      },
    }),
    s('menacé', 'adjective', {
      definition: 'en danger de disparaître',
      definitionPt: 'em perigo de desaparecer',
      translationPt: 'ameaçado', english: 'threatened', topics: ['nature', 'descriptions'],
      examples: [
        x("C'est une espèce ____.", 'menacée', 'É uma espécie ameaçada.'),
        x('Le lac est ____ par le sable.', 'menacé', 'O lago está ameaçado pela areia.'),
        x('Six sortes de baobabs sont ____.', 'menacées', 'Seis tipos de baobá estão ameaçados.'),
      ],
      explanation: {
        lead: 'O verbo é **menacer**. "Ameaçado de extinção" tem fórmula pronta.',
        blocks: [
          block('Extinção', 'A fórmula dos documentários.', [
            ['en voie de **disparition**', 'em extinção'],
          ]),
        ],
      },
    }),
    s('climat', 'noun', {
      definition: "temps habituel d'une région",
      definitionPt: 'tempo de costume de uma região',
      translationPt: 'clima', english: 'climate', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ change plus vite que nous.', 'climat', 'O clima muda mais rápido que nós.'),
        x('Un ____ chaud et sec.', 'climat', 'Um clima quente e seco.'),
        x('Le ____ de la réunion était froid.', 'climat', 'O clima da reunião era frio.', 'im'),
      ],
      explanation: {
        lead: 'O "t" é mudo. O tempo de hoje é **le temps**, ou **la météo**.',
        blocks: [
          block('Clima ou tempo', 'Do ano ou do dia.', [
            ['le **climat** du pays', 'o clima do país'],
            ["le **temps** d'aujourd'hui", 'o tempo de hoje'],
          ]),
        ],
      },
    }),
    s('environnement', 'noun', {
      definition: 'nature autour de nous',
      definitionPt: 'natureza em volta de nós',
      translationPt: 'meio ambiente', english: 'environment', gender: 'm', topics: ['nature'],
      examples: [
        x("Protéger l'____, c'est se protéger.", 'environnement', 'Proteger o meio ambiente é se proteger.'),
        x('Il grandit dans un ____ calme.', 'environnement', 'Ele cresce num ambiente calmo.'),
        x("Elle étudie l'____ à la fac.", 'environnement', 'Ela estuda meio ambiente na faculdade.'),
      ],
      explanation: {
        lead: 'Escreve-se com um "n" antes do "-ement" que ninguém ouve: **environ** + **nement**.',
        blocks: [
          block('Ecológico', 'O adjetivo da moda.', [
            ['**écolo**', 'ecológico, ecologista'],
          ]),
        ],
      },
    }),
    s('conséquence', 'noun', {
      definition: "ce qui arrive à cause d'une action",
      definitionPt: 'o que acontece por causa de uma ação',
      translationPt: 'consequência', english: 'consequence', gender: 'f', topics: ['descriptions'],
      antonym: ['cause', 'causa'],
      examples: [
        x('Chaque arbre coupé a une ____.', 'conséquence', 'Cada árvore cortada tem uma consequência.'),
        x('Les ____ sont graves.', 'conséquences', 'As consequências são graves.'),
        x('Il assume les ____.', 'conséquences', 'Ele assume as consequências.'),
      ],
      explanation: {
        lead: '**En conséquence**, no papel; falando, **du coup**.',
        blocks: [
          block('Então...', 'O tique dos franceses.', [
            ['**du coup**, on fait quoi ?', 'então, a gente faz o quê?'],
          ]),
        ],
      },
    }),
    s('pollution', 'noun', {
      definition: "saleté dans l'air, l'eau ou la terre",
      definitionPt: 'sujeira no ar, na água ou na terra',
      translationPt: 'poluição', english: 'pollution', gender: 'f', topics: ['nature'],
      examples: [
        x("La ____ n'est pas encore arrivée ici.", 'pollution', 'A poluição ainda não chegou aqui.', 'pc'),
        x('Il dénonce la ____ de la rivière.', 'pollution', 'Ele denuncia a poluição do rio.'),
        x('La ____ lumineuse cache les étoiles.', 'pollution', 'A poluição luminosa esconde as estrelas.'),
      ],
      explanation: {
        lead: 'Verbo **polluer**; adjetivo **pollué**, "poluído".',
        blocks: [
          block('Poluído', 'No boletim do ar.', [
            ["l'air est **pollué**", 'o ar está poluído'],
          ]),
        ],
      },
    }),
    s('disparition', 'noun', {
      definition: 'fait de ne plus être là',
      definitionPt: 'fato de não estar mais ali',
      translationPt: 'desaparecimento, extinção', english: 'disappearance', gender: 'f', topics: ['nature', 'descriptions'],
      antonym: ['apparition', 'aparição'],
      examples: [
        x('La ____ des forêts inquiète.', 'disparition', 'O desaparecimento das florestas preocupa.'),
        x('Ces oiseaux sont en voie de ____.', 'disparition', 'Estas aves estão em extinção.'),
        x('Sa ____ reste un mystère.', 'disparition', 'O desaparecimento dele continua um mistério.'),
      ],
      explanation: {
        lead: 'De **disparaître**. Em notícia de luto, quer dizer "falecimento".',
        blocks: [
          block('Falecimento', 'Palavra suave.', [
            ["la **disparition** d'un artiste", 'o falecimento de um artista'],
          ]),
        ],
      },
    }),
    s('agriculture', 'noun', {
      definition: 'travail de la terre pour produire à manger',
      definitionPt: 'trabalho da terra para produzir comida',
      translationPt: 'agricultura', english: 'agriculture', gender: 'f', topics: ['work', 'nature'],
      examples: [
        x("L'____ nourrit tout le village.", 'agriculture', 'A agricultura alimenta o vilarejo inteiro.'),
        x("Il a quitté la ville pour l'____.", 'agriculture', 'Ele trocou a cidade pela agricultura.', 'pc'),
        x("L'____ manque d'eau.", 'agriculture', 'Falta água para a agricultura.'),
      ],
      explanation: {
        lead: 'Quem trabalha: **un agriculteur**, **une agricultrice**.',
        blocks: [
          block('Orgânico', 'Na embalagem.', [
            ["l'**agriculture** biologique", 'a agricultura orgânica'],
          ]),
        ],
      },
    }),
    s('champ', 'noun', {
      definition: "grande terre où l'on cultive",
      definitionPt: 'terra grande em que se cultiva',
      translationPt: 'campo, plantação', english: 'field', gender: 'm', topics: ['nature', 'work'],
      examples: [
        x('Le ____ est prêt pour la pluie.', 'champ', 'O campo está pronto para a chuva.'),
        x('Des ____ de riz très verts.', 'champs', 'Plantações de arroz bem verdes.'),
        x('On marche à travers ____.', 'champs', 'A gente anda no meio das plantações.'),
      ],
      explanation: {
        lead: 'O "p" é mudo. Na avenida mais famosa: **les Champs-Élysées**.',
        blocks: [
          block('A avenida', 'Os campos do paraíso grego.', [
            ['les **Champs**-Élysées', 'a Champs-Élysées', 'le ʃɑ̃z‿elize'],
          ]),
        ],
      },
    }),
    s('semer', 'verb', {
      definition: 'mettre des graines dans la terre',
      definitionPt: 'pôr sementes na terra',
      translationPt: 'semear, plantar', english: 'to sow', topics: ['actions', 'nature'],
      antonym: ['récolter', 'colher'],
      examples: [
        x('On ____ après la première pluie.', 'sème', 'A gente semeia depois da primeira chuva.'),
        x('Il a ____ du maïs.', 'semé', 'Ele plantou milho.', 'pc'),
        x('Il faut ____ pour récolter.', 'semer', 'É preciso semear para colher.', 'inf'),
      ],
      explanation: {
        lead: "Na gíria policial, **semer quelqu'un** é despistar alguém.",
        blocks: [
          block('Provérbio', 'Tempestade à vista.', [
            ['qui **sème** le vent récolte la tempête', 'quem semeia vento colhe tempestade'],
          ]),
        ],
      },
    }),
    s('culture', 'noun', {
      definition: "plantes qu'on fait pousser ; aussi, arts et savoirs",
      definitionPt: 'plantas que se fazem crescer; também, artes e saberes',
      translationPt: 'cultivo, cultura', english: 'crop, culture', gender: 'f', topics: ['nature', 'hobbies'],
      examples: [
        x('La ____ du riz demande de la patience.', 'culture', 'O cultivo do arroz exige paciência.'),
        x("J'aime la ____ malgache.", 'culture', 'Gosto da cultura malgaxe.'),
        x('Les ____ souffrent de la chaleur.', 'cultures', 'As plantações sofrem com o calor.'),
      ],
      explanation: {
        lead: 'Um provérbio malvado compara cultura a geleia.',
        blocks: [
          block('Geleia', 'Quanto menos se tem, mais se espalha.', [
            ["la **culture**, c'est comme la confiture", 'cultura é como geleia'],
          ]),
        ],
      },
    }),
    s('élevage', 'noun', {
      definition: 'travail de nourrir et de garder des animaux',
      definitionPt: 'trabalho de alimentar e cuidar de animais',
      translationPt: 'criação (de animais)', english: 'farming, breeding', gender: 'm', topics: ['animals', 'work'],
      examples: [
        x("L'____ de zébus est une fierté.", 'élevage', 'A criação de zebus é um orgulho.'),
        x('Il a un petit ____ de poules.', 'élevage', 'Ele tem uma pequena criação de galinhas.'),
        x("Les ____ demandent beaucoup d'eau.", 'élevages', 'As criações exigem muita água.'),
      ],
      explanation: {
        lead: 'De **élever**, "criar": bichos ou filhos.',
        blocks: [
          block('Criar', 'Os dois sentidos.', [
            ['**élever** trois enfants', 'criar três filhos'],
          ]),
        ],
      },
    }),
    s('bétail', 'noun', {
      definition: 'animaux de la ferme, comme les vaches',
      definitionPt: 'animais da fazenda, como as vacas',
      translationPt: 'gado', english: 'cattle', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ boit avant les hommes.', 'bétail', 'O gado bebe antes dos homens.'),
        x('On compte le ____ chaque soir.', 'bétail', 'Conta-se o gado toda noite.'),
        x('Le voleur de ____ court toujours.', 'bétail', 'O ladrão de gado ainda está à solta.'),
      ],
      explanation: {
        lead: 'Sempre no singular: **le bétail**. O "-ail" soa "ái".',
        blocks: [
          block('Rima', 'Todas em "ái".', [
            ['le trav**ail**, le dét**ail**', 'o trabalho, o detalhe'],
          ]),
        ],
      },
    }),
    s('charbon', 'noun', {
      definition: "matière noire qu'on brûle pour cuisiner",
      definitionPt: 'matéria preta que se queima para cozinhar',
      translationPt: 'carvão', english: 'charcoal', gender: 'm', topics: ['nature'],
      examples: [
        x('On coupe les arbres pour faire du ____.', 'charbon', 'Cortam-se as árvores para fazer carvão.'),
        x('Un sac de ____ coûte deux euros.', 'charbon', 'Um saco de carvão custa dois euros.'),
        x('Dessine avec un bout de ____.', 'charbon', 'Desenhe com um pedaço de carvão.', 'i'),
      ],
      explanation: {
        lead: 'Na gíria, "ir ao carvão" é encarar o trabalho duro.',
        blocks: [
          block('Pegar no pesado', 'Alguém tem que ir.', [
            ['aller au **charbon**', 'encarar o batente'],
          ]),
        ],
      },
    }),
    s('hache', 'noun', {
      definition: 'outil pour couper le bois',
      definitionPt: 'ferramenta para cortar madeira',
      translationPt: 'machado', english: 'axe', gender: 'f', topics: ['work'],
      examples: [
        x('La ____ reste dans la maison.', 'hache', 'O machado fica em casa.'),
        x('Un seul coup de ____ suffit.', 'hache', 'Um só golpe de machado basta.'),
        x('Ils ont posé leurs ____.', 'haches', 'Eles largaram os machados.', 'pc'),
      ],
      explanation: {
        lead: 'O "h" é "aspirado": **la hache**, sem apóstrofo. E a letra "h" se chama assim: "ache".',
        blocks: [
          block('Fazer as pazes', 'Como nos filmes.', [
            ['enterrer la **hache** de guerre', 'enterrar o machado de guerra'],
          ]),
        ],
      },
    }),
    s('scie', 'noun', {
      definition: 'outil avec des dents pour couper',
      definitionPt: 'ferramenta com dentes para cortar',
      translationPt: 'serra', english: 'saw', gender: 'f', topics: ['work'],
      examples: [
        x('Le bruit de la ____ fait fuir les oiseaux.', 'scie', 'O barulho da serra espanta os pássaros.'),
        x("Prête-moi ta ____, s'il te plaît.", 'scie', 'Me empreste a sua serra, por favor.', 'i'),
        x('Les ____ électriques sont interdites.', 'scies', 'As serras elétricas são proibidas.'),
      ],
      explanation: {
        lead: 'O "sc" soa "s": **scie** e **si** são iguais.',
        blocks: [
          block('O filme', 'De terror.', [
            ['« Massacre à la tronçonneuse »', '"O Massacre da **Serra** Elétrica"'],
          ]),
        ],
      },
    }),
    s('majestueux', 'adjective', {
      definition: 'grand et beau comme un roi',
      definitionPt: 'grande e bonito como um rei',
      translationPt: 'majestoso', english: 'majestic', topics: ['descriptions'],
      examples: [
        x('Quel arbre ____ !', 'majestueux', 'Que árvore majestosa!'),
        x('La vue est ____.', 'majestueuse', 'A vista é majestosa.'),
        x('Des troncs ____ bordent la route.', 'majestueux', 'Troncos majestosos ladeiam a estrada.'),
      ],
      explanation: {
        lead: 'De **majesté**. Ao rei: **Votre Majesté**.',
        blocks: [
          block('Ao rei', 'E à avó, às vezes.', [
            ['Votre **Majesté**', 'Vossa Majestade'],
          ]),
        ],
      },
    }),
    s('vénérable', 'adjective', {
      definition: 'très vieux et respecté',
      definitionPt: 'muito velho e respeitado',
      translationPt: 'venerável', english: 'venerable', topics: ['descriptions'],
      examples: [
        x("Un ____ baobab garde l'entrée.", 'vénérable', 'Um venerável baobá guarda a entrada.'),
        x("Il a l'âge ____ de cent deux ans.", 'vénérable', 'Ele tem a idade venerável de cento e dois anos.'),
        x('Ces ____ murs ont des oreilles.', 'vénérables', 'Estas veneráveis paredes têm ouvidos.'),
      ],
      explanation: {
        lead: 'Também ironia carinhosa, para o carro velho do tio.',
        blocks: [
          block('O micro-ônibus', 'Elogio merecido.', [
            ['notre **vénérable** bus', 'o nosso venerável micro-ônibus'],
          ]),
        ],
      },
    }),
    s('centenaire', 'adjective', {
      definition: 'qui a cent ans ou plus',
      definitionPt: 'que tem cem anos ou mais',
      translationPt: 'centenário', english: 'hundred-year-old', topics: ['time', 'descriptions'],
      examples: [
        x('Une tortue ____ dort au soleil.', 'centenaire', 'Uma tartaruga centenária dorme no sol.'),
        x('Son grand-père est ____.', 'centenaire', 'O avô dela é centenário.'),
        x('Ces arbres ____ sont des enfants, ici.', 'centenaires', 'Estas árvores centenárias são crianças, aqui.'),
      ],
      explanation: {
        lead: '**Cent** + **-enaire**. Como nome, é a festa dos cem anos.',
        blocks: [
          block('A festa', 'Cem velinhas.', [
            ['fêter le **centenaire**', 'comemorar o centenário'],
          ]),
        ],
      },
    }),
    s('desséché', 'adjective', {
      definition: 'qui a perdu toute son eau',
      definitionPt: 'que perdeu toda a sua água',
      translationPt: 'ressecado', english: 'dried-up', topics: ['descriptions', 'nature'],
      examples: [
        x('La terre est ____.', 'desséchée', 'A terra está ressecada.'),
        x('Un lac ____ brille au loin.', 'desséché', 'Um lago ressecado brilha ao longe.'),
        x("J'ai les lèvres ____.", 'desséchées', 'Estou com os lábios ressecados.'),
      ],
      explanation: {
        lead: 'Dentro está **sèche**. Mais forte que **sec**.',
        blocks: [
          block('Do seco ao ressecado', 'Dois graus.', [
            ['**sec**, puis **desséché**', 'seco, depois ressecado'],
          ]),
        ],
      },
    }),
    s('fertile', 'adjective', {
      definition: 'qui donne beaucoup de plantes',
      definitionPt: 'que dá muitas plantas',
      translationPt: 'fértil', english: 'fertile', topics: ['nature', 'descriptions'],
      antonym: ['stérile', 'estéril'],
      examples: [
        x('La terre rouge est ____.', 'fertile', 'A terra vermelha é fértil.'),
        x('Il a une imagination ____.', 'fertile', 'Ele tem uma imaginação fértil.'),
        x("Des vallées ____ nourrissent l'île.", 'fertiles', 'Vales férteis alimentam a ilha.'),
      ],
      explanation: {
        lead: 'Uma forma só: **un sol fertile**, **une terre fertile**.',
        blocks: [
          block('Cheio de emoção', 'Figurado.', [
            ['une journée **fertile** en émotions', 'um dia cheio de emoções'],
          ]),
        ],
      },
    }),
    s('changement', 'noun', {
      definition: 'fait de devenir différent',
      definitionPt: 'fato de ficar diferente',
      translationPt: 'mudança', english: 'change', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Le ____ commence chez soi.', 'changement', 'A mudança começa em casa.'),
        x('Il y a un ____ de programme.', 'changement', 'Tem uma mudança de programação.'),
        x("Je n'aime pas les ____.", 'changements', 'Não gosto de mudanças.'),
      ],
      explanation: {
        lead: 'Mudança de casa é outra: **un déménagement**.',
        blocks: [
          block('Duas mudanças', 'De vida ou de móveis.', [
            ['un **changement**', 'uma mudança'],
            ['un **déménagement**', 'uma mudança de casa'],
          ]),
        ],
      },
    }),
    s('réduire', 'verb', {
      definition: 'rendre plus petit',
      definitionPt: 'tornar menor',
      translationPt: 'reduzir', english: 'to reduce', topics: ['actions'],
      antonym: ['augmenter', 'aumentar'],
      examples: [
        x('Il faut ____ nos déchets.', 'réduire', 'É preciso reduzir o nosso lixo.', 'inf'),
        x('On a ____ le feu.', 'réduit', 'A gente reduziu o fogo.', 'pc'),
        x('Le gouvernement ____ les prix.', 'réduit', 'O governo reduz os preços.'),
      ],
      explanation: {
        lead: 'Como **conduire**: **je réduis**, **nous réduisons**, **réduit**.',
        blocks: [
          block('Desconto', 'O nome que alegra.', [
            ['une **réduction**', 'um desconto'],
          ]),
        ],
      },
    }),
    s('préserver', 'verb', {
      definition: 'garder en bon état, protéger',
      definitionPt: 'manter em bom estado, proteger',
      translationPt: 'preservar', english: 'to preserve', topics: ['actions', 'nature'],
      examples: [
        x('On ____ cette allée depuis 2007.', 'préserve', 'Esta avenida é preservada desde 2007.'),
        x('Le froid ____ les aliments.', 'préserve', 'O frio preserva os alimentos.'),
        x('Il faut ____ ces arbres.', 'préserver', 'É preciso preservar estas árvores.', 'inf'),
      ],
      explanation: {
        lead: 'Falso amigo: **préservatif** é camisinha, não conservante!',
        blocks: [
          block('Conservante', 'A palavra certa no supermercado.', [
            ['sans **conservateurs**', 'sem conservantes'],
          ]),
        ],
      },
    }),
    s('recycler', 'verb', {
      definition: "transformer un vieil objet pour l'utiliser encore",
      definitionPt: 'transformar um objeto velho para usá-lo de novo',
      translationPt: 'reciclar', english: 'to recycle', topics: ['actions', 'nature'],
      antonym: ['jeter', 'jogar fora'],
      examples: [
        x('On ____ tout ici, même les boîtes.', 'recycle', 'Aqui a gente recicla tudo, até as latas.'),
        x('Elle a ____ un pneu en chaussures.', 'recyclé', 'Ela reciclou um pneu em sapatos.', 'pc'),
        x('Tu peux ____ ce papier.', 'recycler', 'Você pode reciclar este papel.', 'inf'),
      ],
      explanation: {
        lead: 'O "y" soa "i". Presente reciclado: **recycler un cadeau**.',
        blocks: [
          block('A lixeira amarela', 'Na França, é a da reciclagem.', [
            ['la poubelle **jaune**', 'a lixeira de recicláveis'],
          ]),
        ],
      },
    }),
    s('gaspiller', 'verb', {
      definition: 'utiliser trop et mal',
      definitionPt: 'usar demais e mal',
      translationPt: 'desperdiçar', english: 'to waste', topics: ['actions', 'money'],
      antonym: ['économiser', 'economizar'],
      examples: [
        x("Ne ____ pas l'eau !", 'gaspille', 'Não desperdice água!', 'i'),
        x('On ____ trop de nourriture.', 'gaspille', 'A gente desperdiça comida demais.'),
        x('Il a ____ son argent.', 'gaspillé', 'Ele desperdiçou o dinheiro.', 'pc'),
      ],
      explanation: {
        lead: 'O "-ill-" soa "i": "gas-pi-iê". Nome: **le gaspillage**.',
        blocks: [
          block('Ganhando tempo', 'Quem perde, **perd**.', [
            ['**perdre** son temps', 'perder tempo'],
          ]),
        ],
      },
    }),
    s('améliorer', 'verb', {
      definition: 'rendre meilleur',
      definitionPt: 'tornar melhor',
      translationPt: 'melhorar', english: 'to improve', topics: ['actions'],
      examples: [
        x("J'____ mon français chaque jour.", 'améliore', 'Melhoro o meu francês a cada dia.'),
        x('On a ____ la route.', 'amélioré', 'Melhoraram a estrada.', 'pc'),
        x("Le temps va s'____.", 'améliorer', 'O tempo vai melhorar.', 'inf'),
      ],
      explanation: {
        lead: 'Melhorar sozinho pede "se": **ça s\'améliore**.',
        blocks: [
          block('Está melhorando', 'No boletim médico e no céu.', [
            ["ça s'**améliore** !", 'está melhorando!'],
          ]),
        ],
      },
    }),
    s('agir', 'verb', {
      definition: 'faire quelque chose, ne pas seulement parler',
      definitionPt: 'fazer algo, não só falar',
      translationPt: 'agir', english: 'to act', topics: ['actions'],
      antonym: ['attendre', 'esperar'],
      examples: [
        x('Il faut ____ maintenant.', 'agir', 'É preciso agir agora.', 'inf'),
        x('Ce médicament ____ vite.', 'agit', 'Este remédio age rápido.'),
        x('Elle a ____ avec courage.', 'agi', 'Ela agiu com coragem.', 'pc'),
      ],
      explanation: {
        lead: 'Como **finir**. E com "se": **il s\'agit de**, "trata-se de".',
        blocks: [
          block('Trata-se de...', 'Para começar bonito.', [
            ["il s'**agit** de quoi ?", 'do que se trata?'],
          ]),
        ],
      },
    }),
    s('cesser', 'verb', {
      definition: "s'arrêter de faire",
      definitionPt: 'parar de fazer',
      translationPt: 'cessar, parar', english: 'to cease', topics: ['actions'],
      synonyms: { arrêter: 'parar' },
      examples: [
        x('La pluie a ____.', 'cessé', 'A chuva parou.', 'pc'),
        x('Il ne ____ de parler.', 'cesse', 'Ele não para de falar.'),
        x('____ de couper les arbres !', 'Cessez', 'Parem de cortar as árvores!', 'i'),
      ],
      explanation: {
        lead: 'Mais elegante que **arrêter**. **Sans cesse**: "sem parar".',
        blocks: [
          block('Sem parar', 'Muito útil.', [
            ['sans **cesse**', 'sem parar'],
          ]),
        ],
      },
    }),
    s('terrain', 'noun', {
      definition: 'morceau de terre ; aussi, endroit pour jouer',
      definitionPt: 'pedaço de terra; também, lugar para jogar',
      translationPt: 'terreno, campo', english: 'land, field', gender: 'm', topics: ['places', 'sports'],
      examples: [
        x('Ce ____ appartient au village.', 'terrain', 'Este terreno pertence ao vilarejo.'),
        x('Les joueurs entrent sur le ____.', 'terrain', 'Os jogadores entram em campo.'),
        x('Les ____ vides se transforment en jardins.', 'terrains', 'Os terrenos vazios viram hortas.'),
      ],
      explanation: {
        lead: 'Carro 4x4: **un tout-terrain**, "todo terreno".',
        blocks: [
          block('Fora de estrada', 'O nosso micro-ônibus.', [
            ['un véhicule tout-**terrain**', 'um veículo off-road'],
          ]),
        ],
      },
    }),
    s('campagne', 'noun', {
      definition: 'région loin des villes ; aussi, action pour convaincre',
      definitionPt: 'região longe das cidades; também, ação para convencer',
      translationPt: 'campo, campanha', english: 'countryside', gender: 'f', topics: ['places'],
      antonym: ['ville', 'cidade'],
      examples: [
        x('La vie à la ____ commence tôt.', 'campagne', 'A vida no campo começa cedo.'),
        x('Une ____ pour sauver les arbres.', 'campagne', 'Uma campanha para salvar as árvores.'),
        x("On passe l'été à la ____.", 'campagne', 'A gente passa o verão no campo.'),
      ],
      explanation: {
        lead: 'No campo: **à la campagne**; na montanha: **à la montagne**.',
        blocks: [
          block('Aonde ir', 'Três férias.', [
            ['à la **mer**, à la **montagne**, à la **campagne**', 'na praia, na montanha, no campo'],
          ]),
        ],
      },
    }),
    s('chasseur', 'noun', {
      definition: 'homme qui tue des animaux sauvages',
      definitionPt: 'homem que mata animais selvagens',
      translationPt: 'caçador', english: 'hunter', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ est devenu guide.', 'chasseur', 'O caçador virou guia.', 'pc'),
        x('Un vieux ____ connaît la forêt.', 'chasseur', 'Um velho caçador conhece a floresta.'),
        x("Les ____ n'entrent plus ici.", 'chasseurs', 'Os caçadores não entram mais aqui.'),
      ],
      explanation: {
        lead: "De **chasser**. Caçar com lentes: **un chasseur d'images**.",
        blocks: [
          block('Tesouro', 'Outra caça.', [
            ['une **chasse** au trésor', 'uma caça ao tesouro'],
          ]),
        ],
      },
    }),
    s('souci', 'noun', {
      definition: 'petit problème qui inquiète',
      definitionPt: 'probleminha que preocupa',
      translationPt: 'preocupação, problema', english: 'worry', gender: 'm', topics: ['feelings'],
      examples: [
        x("J'ai un petit ____ avec le bus.", 'souci', 'Estou com um probleminha no micro-ônibus.'),
        x('Ne te fais pas de ____ !', 'souci', 'Não se preocupe!', 'i'),
        x('Il a beaucoup de ____ en ce moment.', 'soucis', 'Ele está com muitas preocupações no momento.'),
      ],
      explanation: {
        lead: 'Preocupar-se: **se faire du souci**.',
        blocks: [
          block('Lembra?', 'Já apareceu na estrada.', [
            ['pas de **souci** !', 'sem problema!'],
          ]),
        ],
      },
    }),
    s('défense', 'noun', {
      definition: "action de protéger ; aussi, longue dent d'éléphant",
      definitionPt: 'ação de proteger; também, dente comprido de elefante',
      translationPt: 'defesa', english: 'defense', gender: 'f', topics: ['actions', 'animals'],
      antonym: ['attaque', 'ataque'],
      examples: [
        x('Il a pris la ____ des arbres.', 'défense', 'Ele tomou a defesa das árvores.', 'pc'),
        x("Il est écrit : « ____ d'entrer ».", 'Défense', 'Está escrito: "Proibido entrar".'),
        x("Les ____ de l'éléphant sont en ivoire.", 'défenses', 'As presas do elefante são de marfim.'),
      ],
      explanation: {
        lead: 'Em placa, **défense de** é proibição: **défense de fumer**.',
        blocks: [
          block('Na placa', 'Não é "defesa de fumar".', [
            ['**défense** de fumer', 'proibido fumar'],
          ]),
        ],
      },
    }),
    s('équilibre', 'noun', {
      definition: 'état de ce qui ne tombe pas',
      definitionPt: 'estado do que não cai',
      translationPt: 'equilíbrio', english: 'balance', gender: 'm', topics: ['descriptions'],
      examples: [
        x("La nature cherche l'____.", 'équilibre', 'A natureza busca o equilíbrio.'),
        x("Il a perdu l'____.", 'équilibre', 'Ele perdeu o equilíbrio.', 'pc'),
        x('Ces ____ sont fragiles.', 'équilibres', 'Estes equilíbrios são frágeis.'),
      ],
      explanation: {
        lead: 'Palíndromo não é, mas quase dança na boca: "ê-ki-líbr".',
        blocks: [
          block('O adjetivo', 'No prato e na vida.', [
            ['un repas **équilibré**', 'uma refeição equilibrada'],
          ]),
        ],
      },
    }),
    s('mille', 'adjective', {
      definition: 'dix fois cent',
      definitionPt: 'dez vezes cem',
      translationPt: 'mil', english: 'thousand', topics: ['descriptions', 'money'],
      examples: [
        x('Cet arbre a ____ ans.', 'mille', 'Esta árvore tem mil anos.'),
        x('Il y a ____ façons de le dire.', 'mille', 'Há mil maneiras de dizer isso.'),
        x('Deux ____ personnes vivent ici.', 'mille', 'Duas mil pessoas moram aqui.'),
      ],
      explanation: {
        lead: '**Mille** nunca ganha "s": **deux mille**. Mas **deux millions** ganha.',
        blocks: [
          block('Com "s" ou sem', 'A pegadinha do ditado.', [
            ['trois **mille**', 'três mil'],
            ['trois **millions**', 'três milhões'],
          ]),
        ],
      },
    }),
    s('nombreux', 'adjective', {
      definition: 'en grande quantité',
      definitionPt: 'em grande quantidade',
      translationPt: 'numeroso, muitos', english: 'numerous', topics: ['descriptions'],
      antonym: ['rare', 'raro'],
      examples: [
        x('Les touristes sont ____ ce soir.', 'nombreux', 'Os turistas são muitos esta noite.'),
        x("Il vient d'une famille ____.", 'nombreuse', 'Ele vem de uma família numerosa.'),
        x('De ____ oiseaux dorment ici.', 'nombreux', 'Muitos pássaros dormem aqui.'),
      ],
      explanation: {
        lead: 'Antes do nome, com **de**: **de nombreux amis**, "muitos amigos".',
        blocks: [
          block('Boas-vindas', 'No convite.', [
            ['venez **nombreux** !', 'venham todos!'],
          ]),
        ],
      },
    }),
    s('menace', 'noun', {
      definition: 'parole ou chose qui annonce un danger',
      definitionPt: 'palavra ou coisa que anuncia um perigo',
      translationPt: 'ameaça', english: 'threat', gender: 'f', topics: ['descriptions', 'feelings'],
      examples: [
        x('Le feu est la première ____.', 'menace', 'O fogo é a primeira ameaça.'),
        x('Il a reçu des ____.', 'menaces', 'Ele recebeu ameaças.', 'pc'),
        x("C'est une promesse, pas une ____.", 'menace', 'É uma promessa, não uma ameaça.'),
      ],
      explanation: {
        lead: 'Verbo **menacer**, com cedilha: **nous menaçons**.',
        blocks: [
          block('O céu', 'Nuvens pretas.', [
            ['le ciel est **menaçant**', 'o céu está ameaçador'],
          ]),
        ],
      },
    }),
    s('domaine', 'noun', {
      definition: "grande terre d'un propriétaire ; aussi, sujet qu'on connaît",
      definitionPt: 'terra grande de um proprietário; também, assunto que se conhece',
      translationPt: 'propriedade, área', english: 'field, estate', gender: 'm', topics: ['places', 'work'],
      examples: [
        x('Ce ____ produit du vin.', 'domaine', 'Esta propriedade produz vinho.'),
        x("Les arbres, c'est mon ____.", 'domaine', 'Árvores são a minha área.'),
        x('Dans ce ____, elle est la meilleure.', 'domaine', 'Nessa área, ela é a melhor.'),
      ],
      explanation: {
        lead: 'Na internet: **un nom de domaine**. Falso amigo: o domingo é **dimanche**.',
        blocks: [
          block('Não é comigo', 'Com elegância.', [
            ["ce n'est pas mon **domaine**", 'não é a minha área'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Il ne faut pas pousser !', {
      definition: "quand quelqu'un exagère",
      definitionPt: 'O turista quer subir no baobá para a foto.',
      translationPt: 'também não é para tanto!', english: "That's going too far!", topics: ['communication'],
      example: { text: "Dormir dans l'arbre sacré ? Il ne faut pas ____ !", answer: 'pousser', wrong: ['passer', 'poussez', 'tousser'], pt: 'Dormir na árvore sagrada? Também não é para tanto!' },
      explanation: {
        lead: 'A versão completa empurra a avó nas urtigas.',
        blocks: [
          block('A versão completa', 'Pobre avó!', [
            ['faut pas **pousser** mémé dans les orties !', 'não força a barra!'],
          ]),
        ],
      },
    }),
    p("Au pied de l'arbre", {
      definition: 'juste en bas du tronc',
      definitionPt: 'O guardião conta histórias sempre no mesmo lugar.',
      translationPt: 'ao pé da árvore', english: 'at the foot of the tree', topics: ['places', 'nature'],
      example: { text: "Je t'attends au ____ de l'arbre.", answer: 'pied', wrong: ['pieds', 'pierre', 'pis'], pt: 'Espero você ao pé da árvore.' },
      explanation: {
        lead: 'Vale para montanha, torre e escada: **au pied de**.',
        blocks: [
          block('Ao pé da...', 'Troque o fim.', [
            ['au **pied** de la tour', 'ao pé da torre'],
          ]),
        ],
      },
    }),
    p('Toucher du bois', {
      definition: 'pour éviter la malchance',
      definitionPt: '"Nunca furamos um pneu", você diz, e se arrepende.',
      translationPt: 'bater na madeira', english: 'to knock on wood', topics: ['feelings'],
      example: { text: 'Pas de panne depuis Abidjan, je touche du ____ !', answer: 'bois', wrong: ['bas', 'boire', 'bon'], pt: 'Nenhuma pane desde Abidjan, bato na madeira!' },
      explanation: {
        lead: 'O francês **toca** a madeira; o brasileiro bate.',
        blocks: [
          block('Dar azar', 'O que se evita.', [
            ['ça porte **malheur**', 'dá azar'],
          ]),
        ],
      },
    }),
    p('Une fois pour toutes', {
      definition: 'pour finir définitivement une question',
      definitionPt: 'Pela décima vez perguntam se pode subir na árvore.',
      translationPt: 'de uma vez por todas', english: 'once and for all', topics: ['time', 'communication'],
      example: { text: 'Je le dis une fois pour ____ : on ne coupe pas !', answer: 'toutes', wrong: ['tous', 'tout', 'tôt'], pt: 'Digo de uma vez por todas: não se corta!' },
      explanation: {
        lead: '**Toutes** no feminino, porque **fois** é feminino.',
        blocks: [
          block('Uma vez ou outra', 'Mais vezes.', [
            ['**une fois** de temps en temps', 'de vez em quando'],
          ]),
        ],
      },
    }),
    p('Ça ne pousse pas sur les arbres', {
      definition: "pour dire qu'une chose est rare ou chère",
      definitionPt: 'O neto pede mais dinheiro para o sorvete.',
      translationPt: 'não dá em árvore', english: "It doesn't grow on trees", topics: ['money'],
      example: { text: "L'argent, ça ne ____ pas sur les arbres.", answer: 'pousse', wrong: ['passe', 'pousser', 'pouce'], pt: 'Dinheiro não dá em árvore.' },
      explanation: {
        lead: '**Pousser** é empurrar, e também "crescer", para planta e cabelo.',
        blocks: [
          block('Dois "pousser"', 'Porta ou cabelo.', [
            ['**pousser** la porte', 'empurrar a porta'],
            ['mes cheveux **poussent**', 'o meu cabelo está crescendo'],
          ]),
        ],
      },
    }),
    p('Revenons à nos moutons', {
      definition: 'pour revenir au sujet',
      definitionPt: 'A conversa foi dos baobás ao futebol.',
      translationPt: 'voltando ao assunto', english: "Let's get back to the point", topics: ['communication'],
      example: { text: 'Bon, revenons à nos ____ : cet arbre a mille ans.', answer: 'moutons', wrong: ['mouton', 'montons', 'boutons'], pt: 'Bom, voltando ao assunto: esta árvore tem mil anos.' },
      explanation: {
        lead: 'Vem de uma comédia de 1460: o juiz já não aguentava mais e queria falar dos carneiros.',
        blocks: [
          block('Carneiros', 'Também as nuvens e as ondinhas.', [
            ['un **mouton**', 'um carneiro'],
          ]),
        ],
      },
    }),
    p('Chaque geste compte', {
      definition: 'pour dire que les petites actions sont utiles',
      definitionPt: 'Alguém planta uma muda do tamanho de um dedo.',
      translationPt: 'cada gesto conta', english: 'Every little bit helps', topics: ['nature'],
      example: { text: 'Plante un arbre, chaque ____ compte.', answer: 'geste', wrong: ['gestes', 'gérer', 'veste'], pt: 'Plante uma árvore, cada gesto conta.' },
      explanation: {
        lead: 'Frase de campanha ecológica, e de avó com luz acesa.',
        blocks: [
          block('Apagar a luz', 'O gesto número um.', [
            ['**éteins** la lumière !', 'apague a luz!'],
          ]),
        ],
      },
    }),
    p("À l'ombre", {
      definition: 'pas au soleil',
      definitionPt: 'São onze da manhã, e a pedra já queima.',
      translationPt: 'na sombra', english: 'in the shade', topics: ['nature'],
      example: { text: "Viens t'asseoir à l'____.", answer: 'ombre', wrong: ['ambre', 'nombre', 'ombres'], pt: 'Venha se sentar na sombra.' },
      explanation: {
        lead: "Na gíria, **mettre à l'ombre** é pôr na cadeia!",
        blocks: [
          block('Sombra e sol', 'Os dois lados.', [
            ['au **soleil**', 'no sol'],
          ]),
        ],
      },
    }),
    p('Il était moins une !', {
      definition: 'quand on évite un problème de justesse',
      definitionPt: 'O galho caiu onde você estava há dois segundos.',
      translationPt: 'foi por um triz!', english: 'That was close!', topics: ['feelings', 'time'],
      example: { text: 'Le zébu a freiné, il était ____ une !', answer: 'moins', wrong: ['mois', 'moine', 'main'], pt: 'O zebu freou, foi por um triz!' },
      explanation: {
        lead: '"Faltava um minuto": o relógio quase bateu.',
        blocks: [
          block('Outra forma', 'Mesma respiração.', [
            ["on l'a échappé **belle** !", 'escapamos por pouco!'],
          ]),
        ],
      },
    }),
    p('Ça ne mange pas de pain', {
      definition: 'pour une action qui ne coûte rien',
      definitionPt: 'O guardião pede que você cumprimente a árvore.',
      translationPt: 'não custa nada', english: "It can't hurt", topics: ['communication'],
      example: { text: 'Dis bonjour au baobab, ça ne mange pas de ____.', answer: 'pain', wrong: ['vin', 'bain', 'pin'], pt: 'Diga bom dia ao baobá, não custa nada.' },
      explanation: {
        lead: '"Não come pão": não gasta nada, então tente.',
        blocks: [
          block('Tentar', 'Mesma ideia.', [
            ["ça ne coûte rien d'**essayer**", 'não custa tentar'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('baobabs-zebu', 'Le zébu au milieu de la route', {
      cefr: 'B1',
      summaryPt: 'Na estrada de terra: o zebu, o criador e a negociação da passagem',
      topics: ['animals', 'transport'],
      dialogue: {
        scene: 'Un zébu bloque le bus jaune, et son propriétaire arrive.',
        scenePt: 'Um zebu bloqueia o micro-ônibus amarelo, e o dono dele chega.',
        partner: { name: 'Hery, éleveur', icon: '🐂' },
        turns: [
          { speaker: 'them', text: 'Bonjour ! Vous avez rencontré Président.', pt: 'Bom dia! Vocês conheceram o Presidente.' },
          { speaker: 'you', text: "Bonjour. Ce ____ ne laisse passer personne. C'est normal ?", answer: 'zébu', wrong: ['zébus', 'début', 'feu'], pt: 'Bom dia. Este zebu não deixa ninguém passar. É normal?' },
          { speaker: 'them', text: "Très. C'est l'heure de sa sieste.", pt: 'Muito. É a hora da sesta dele.' },
          { speaker: 'you', text: 'Et si je klaxonne ?', pt: 'E se eu buzinar?', wrong: ['Et si je klaxonner ?', 'Et se je klaxonne ?', 'Et si je klaxonnes ?'] },
          { speaker: 'them', text: "Il croit que c'est une chanson, et il reste.", pt: 'Ele acha que é uma música e fica.' },
          { speaker: 'you', text: "Alors, qu'est-ce qu'il faut faire ?", pt: 'Então, o que é preciso fazer?', wrong: ["Alors, qu'est-ce qui faut faire ?", "Alors, qu'est-ce qu'il faux faire ?", "Alors, qu'est-ce qu'il faut fait ?"] },
          { speaker: 'them', text: "Lui dire « s'il te plaît ». En malgache : « azafady ».", pt: 'Diga "por favor" a ele. Em malgaxe: "azafady".' },
          { speaker: 'you', text: 'Azafady, Président ! Oh, il se lève !', pt: 'Azafady, Presidente! Ah, ele está se levantando!', wrong: ['Azafady, Président ! Oh, il se lave !', 'Azafady, Président ! Oh, elle se lève !', 'Azafady, Président ! Oh, il se lever !'] },
          { speaker: 'them', text: 'Il aime les gens polis. Vous allez voir les baobabs ?', pt: 'Ele gosta de gente educada. Vocês vão ver os baobás?' },
          { speaker: 'you', text: 'Oui, pour le soir. Ce ____ vaut le voyage.', answer: 'coucher du soleil', wrong: ['couchers du soleil', 'couverture', 'conseil'], pt: 'Vamos, para o fim da tarde. Este pôr do sol vale a viagem.' },
          { speaker: 'them', text: 'Alors, dépêchez-vous. Il part dans une heure, lui !', pt: 'Então, se apressem. O sol vai embora em uma hora!' },
          { speaker: 'you', text: 'Au revoir ! Et merci, Président !', pt: 'Tchau! E obrigado, Presidente!', wrong: ['Au revoir ! Et merci, Présidente !', 'À voir ! Et merci, Président !', 'Au revoir ! Et mercie, Président !'] },
          { speaker: 'them', text: 'Veloma ! Ça veut dire : au revoir !', pt: 'Veloma! Quer dizer: tchau!' },
        ],
      },
    }),
    frenchDialogue('baobabs-pepiniere', 'La petite forêt', {
      cefr: 'B1',
      summaryPt: 'No viveiro: a muda do tamanho de um dedo e o plano para daqui a mil anos',
      topics: ['nature', 'work'],
      dialogue: {
        scene: 'Une jeune femme plante des baobabs minuscules.',
        scenePt: 'Uma moça planta baobás minúsculos.',
        partner: { name: 'Voahangy, jardinière', icon: '🌱' },
        turns: [
          { speaker: 'them', text: 'Attention où tu marches ! Tu as failli écraser la forêt !', pt: 'Cuidado onde pisa! Você quase esmagou a floresta!' },
          { speaker: 'you', text: 'Quelle forêt ? Je ne vois rien !', pt: 'Que floresta? Não estou vendo nada!', wrong: ['Quelle forêt ? Je ne vois riens !', 'Quel forêt ? Je ne vois rien !', 'Quelle forêt ? Je ne voit rien !'] },
          { speaker: 'them', text: 'Là, ces petites feuilles. Ce sont des baobabs !', pt: 'Ali, aquelas folhinhas. São baobás!' },
          { speaker: 'you', text: "C'est minuscule ! Un ____ peut vivre deux mille ans.", answer: 'baobab', wrong: ['baobabs', 'bateau', 'bambou'], pt: 'É minúsculo! Um baobá pode viver dois mil anos.' },
          { speaker: 'them', text: "Celui-là a trois mois. Il est plein d'avenir !", pt: 'Este tem três meses. Tem um grande futuro!' },
          { speaker: 'you', text: 'Tu ne les verras jamais grands.', pt: 'Você nunca vai vê-los grandes.', wrong: ['Tu ne les vois jamais grandir hier.', 'Tu ne leur verras jamais grands.', 'Tu ne les verra jamais grands.'] },
          { speaker: 'them', text: "Non. Mais ma grand-mère non plus n'a pas planté les siens pour elle.", pt: 'Não. Mas a minha avó também não plantou os dela para si mesma.' },
          { speaker: 'you', text: "C'est beau. Je peux en planter un ?", pt: 'É bonito. Posso plantar um?', wrong: ["C'est beau. Je peux planter en un ?", "C'est beau. Je peux en plante un ?", "C'est beau. Je peux y planter un ?"] },
          { speaker: 'them', text: 'Tiens ! Fais un trou avec ton doigt.', pt: 'Tome! Faça um buraco com o dedo.' },
          { speaker: 'you', text: 'Voilà, il est dans la terre !', pt: 'Pronto, está na terra!', wrong: ['Voilà, il est dans le terre !', 'Voilà, il a dans la terre !', 'Voilà, elle est dans la terre !'] },
          { speaker: 'them', text: 'Donne-lui un nom, ça lui fait du bien.', pt: 'Dê um nome a ele, faz bem para ele.' },
          { speaker: 'you', text: 'Petit Bus. À dans mille ans, Petit Bus !', pt: 'Micrinho. Até daqui a mil anos, Micrinho!', wrong: ['Petit Bus. À dans mille an, Petit Bus !', 'Petite Bus. À dans mille ans, Petit Bus !', 'Petit Bus. À dans mil ans, Petit Bus !'] },
          { speaker: 'them', text: "J'arroserai pour toi demain !", pt: 'Amanhã eu rego por você!' },
        ],
      },
    }),
    frenchDialogue('baobabs-coucher', 'Le coucher du soleil', {
      cefr: 'B1',
      summaryPt: 'Na alameda: o silêncio, a foto e o sorvete do vendedor',
      topics: ['time', 'nature'],
      dialogue: {
        scene: 'Tout le monde attend la lumière rouge entre les arbres.',
        scenePt: 'Todo mundo espera a luz vermelha entre as árvores.',
        partner: { name: 'Tojo, vendeur de glaces', icon: '🍦' },
        turns: [
          { speaker: 'them', text: 'Glace au baobab ! Glace au baobab !', pt: 'Sorvete de baobá! Sorvete de baobá!' },
          { speaker: 'you', text: "De baobab ? C'est bon ?", pt: 'De baobá? É bom?', wrong: ["De baobab ? C'est bonne ?", "De baobab ? C'est bien goût ?", 'De baobab ? Ce bon ?'] },
          { speaker: 'them', text: 'Acide et doux, comme la vie. Goûtez !', pt: 'Azedo e doce, como a vida. Prove!' },
          { speaker: 'you', text: "Mmm ! J'en veux deux.", pt: 'Hum! Quero dois.', wrong: ['Mmm ! Je veux en deux.', "Mmm ! J'en veux de.", 'Mmm ! Je veux y deux.'] },
          { speaker: 'them', text: 'Voilà. Et maintenant, plus un mot.', pt: 'Aqui estão. E agora, nem mais uma palavra.' },
          { speaker: 'you', text: 'Pourquoi ? On ne parle pas pendant le ____.', answer: 'coucher du soleil', wrong: ['couchers du soleil', 'couverture', 'conseil'], pt: 'Por quê? Não se fala durante o pôr do sol.' },
          { speaker: 'them', text: 'Exactement. Même moi, je me tais.', pt: 'Exatamente. Até eu fico calado.' },
          { speaker: 'you', text: "Oh... Des ____ rouges dans la lumière du soir. C'est magnifique.", answer: 'troncs', wrong: ['tronc', 'trous', 'trucs'], pt: 'Ah... Troncos vermelhos na luz do entardecer. É magnífico.' },
          { speaker: 'them', text: 'Chut !', pt: 'Psiu!' },
          { speaker: 'you', text: "Pardon. Je n'ai pas pu me taire.", pt: 'Desculpe. Não consegui ficar calado.', wrong: ["Pardon. Je n'ai pas pu me tais.", "Pardon. Je n'ai pas peu me taire.", 'Pardon. Je ne suis pas pu me taire.'] },
          { speaker: 'them', text: "Personne ne peut. C'est fini... Glace au baobab !", pt: 'Ninguém consegue. Acabou... Sorvete de baobá!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Dadabe Rakoto, le gardien, te présente ses arbres un par un.',
      scenePt: 'O Dadabe Rakoto, o guardião, apresenta a você as suas árvores, uma por uma.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Celui-ci, c'est Grand-mère. Dis-lui bonjour.", pt: 'Esta é a Avó. Diga bom dia a ela.' },
        { speaker: 'you', text: "Bonjour, Grand-mère ! Les ____ ont l'air plantés à l'envers.", answer: 'baobabs', wrong: ['baobab', 'bambous', 'babouches'], pt: 'Bom dia, Avó! Os baobás parecem plantados ao contrário.' },
        { speaker: 'them', text: "Un dieu fâché l'a planté la tête en bas, dit-on.", pt: 'Dizem que um deus zangado a plantou de cabeça para baixo.' },
        { speaker: 'you', text: 'Il faut dix personnes pour entourer ce ____. On essaie ?', answer: 'tronc', wrong: ['troncs', 'trou', 'truc'], pt: 'São necessárias dez pessoas para abraçar este tronco. Vamos tentar?' },
        { speaker: 'them', text: 'Avec toi, moi et le vendeur de glaces, il en manque sept.', pt: 'Com você, eu e o vendedor de sorvete, faltam sete.' },
        { speaker: 'you', text: "Et qu'est-ce qu'il y a dedans ?", pt: 'E o que tem dentro?', wrong: ["Et qu'est-ce qui il y a dedans ?", "Et qu'est-ce qu'il y a dans ?", "Et qui est-ce qu'il y a dedans ?"] },
        { speaker: 'them', text: 'Écoute, tape doucement...', pt: 'Escute, bata de leve...' },
        { speaker: 'you', text: "Le baobab ____ cent mille litres d'eau. C'est une piscine !", answer: 'stocke', wrong: ['stocker', 'stockons', 'stockez'], pt: 'O baobá armazena cem mil litros de água. É uma piscina!' },
        { speaker: 'them', text: 'Une gourde pour cent ans. Et regarde la peau.', pt: 'Um cantil para cem anos. E olhe a pele.' },
        { speaker: 'you', text: "L'____ sert à faire des cordes. Et ça ne lui fait pas mal ?", answer: 'écorce', wrong: ['écorces', 'école', 'écharpe'], pt: 'A casca serve para fazer cordas. E não dói nela?' },
        { speaker: 'them', text: 'Elle repousse en deux ans. Grand-mère est généreuse.', pt: 'Ela cresce de novo em dois anos. A Avó é generosa.' },
        { speaker: 'you', text: 'Et si je monte dessus, pour la photo ?', pt: 'E se eu subir nela, para a foto?', wrong: ['Et si je monte dessous, pour la photo ?', 'Et si je monter dessus, pour la photo ?', 'Et si je monte dessus, pour le photo ?'] },
        { speaker: 'them', text: 'Tu monterais sur ta grand-mère, toi ?', pt: 'Você subiria na sua avó?' },
        { speaker: 'you', text: 'Pardon, Grand-mère. Les baobabs ____ lentement.', answer: 'vieillissent', wrong: ['vieilli', 'vieillir', 'vieillis'], pt: 'Desculpe, Avó. Os baobás envelhecem devagar.' },
        { speaker: 'them', text: "Et moi aussi ! J'ai quatre-vingt-deux ans, je suis un bébé, ici.", pt: 'E eu também! Tenho oitenta e dois anos, aqui sou um bebê.' },
        { speaker: 'you', text: 'Un bébé avec une belle barbe !', pt: 'Um bebê com uma bela barba!', wrong: ['Un bébé avec un beau barbe !', 'Un bébé avec une beau barbe !', 'Une bébé avec un belle barbe !'] },
        { speaker: 'them', text: 'Elle aussi, elle repousse. Viens, je te présente les Amoureux.', pt: 'Ela também cresce de novo. Venha, vou apresentar os Namorados.' },
      ],
    },
    {
      scene: "Des bûcherons arrivent avec des haches, et Dadabe Rakoto te demande de l'aider.",
      scenePt: 'Lenhadores chegam com machados, e o Dadabe Rakoto pede a sua ajuda.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Ils viennent pour le bois. Reste près de moi.', pt: 'Eles vêm pela madeira. Fique perto de mim.' },
        { speaker: 'you', text: "On coupe les arbres pour faire du ____. C'est pour ça ?", answer: 'charbon', wrong: ['charbons', 'chanson', 'champion'], pt: 'Cortam-se as árvores para fazer carvão. É por isso?' },
        { speaker: 'them', text: 'Oui. Ils ont faim, ils ne sont pas méchants.', pt: 'É. Eles têm fome, não são maus.' },
        { speaker: 'you', text: 'Six sortes de baobabs sont ____. Il faut leur dire !', answer: 'menacées', wrong: ['menacé', 'menacée', 'ménage'], pt: 'Seis tipos de baobá estão ameaçados. É preciso dizer a eles!' },
        { speaker: 'them', text: 'Dis-le, toi. Moi, ils connaissent déjà ma chanson.', pt: 'Diga você. A minha história eles já conhecem.' },
        { speaker: 'you', text: "Messieurs, un arbre coupé, c'est fini.", pt: 'Senhores, uma árvore cortada, acabou.', wrong: ["Messieurs, une arbre coupé, c'est fini.", "Messieurs, un arbre couper, c'est fini.", "Monsieurs, un arbre coupé, c'est fini."] },
        { speaker: 'them', text: 'Bien. Continue, ils écoutent.', pt: 'Bem. Continue, eles estão ouvindo.' },
        { speaker: 'you', text: 'Un arbre debout, les touristes le paient chaque soir.', pt: 'Uma árvore de pé, os turistas pagam por ela toda noite.', wrong: ['Un arbre debout, les touristes le paie chaque soir.', 'Un arbre de boue, les touristes le paient chaque soir.', 'Un arbre debout, les touristes lui paient chaque soir.'] },
        { speaker: 'them', text: 'Celui de droite baisse sa hache !', pt: 'O da direita está abaixando o machado!' },
        { speaker: 'you', text: 'Le ____ est devenu guide. Vous aussi, vous pouvez !', answer: 'chasseur', wrong: ['chasseurs', 'chaleur', 'charmeur'], pt: 'O caçador virou guia. Vocês também podem!' },
        { speaker: 'them', text: "C'est vrai ! J'ai chassé trente ans avant de garder.", pt: 'É verdade! Cacei trinta anos antes de guardar.' },
        { speaker: 'you', text: 'Et il y a du travail à la petite forêt.', pt: 'E tem trabalho na florestinha.', wrong: ['Et il y a du travaille à la petite forêt.', 'Et il y a de travail à la petite forêt.', 'Et il y a du travail à la petit forêt.'] },
        { speaker: 'them', text: 'Voahangy cherche des bras, justement.', pt: 'A Voahangy está mesmo procurando braços.' },
        { speaker: 'you', text: 'Ils ont posé leurs ____. On a réussi !', answer: 'haches', wrong: ['hache', 'haines', 'bâches'], pt: 'Eles largaram os machados. Conseguimos!' },
        { speaker: 'them', text: "Aujourd'hui, oui. Demain, il faudra recommencer.", pt: 'Hoje, sim. Amanhã, vai ser preciso começar de novo.' },
        { speaker: 'you', text: 'Il faut ____ maintenant. Et toujours.', answer: 'agir', wrong: ['agissons', 'agissez', 'agissions'], pt: 'É preciso agir agora. E sempre.' },
        { speaker: 'them', text: 'Tu parles comme un baobab, mon petit.', pt: 'Você fala como um baobá, meu pequeno.' },
      ],
    },
    {
      scene: 'La nuit tombe, et Dadabe Rakoto te confie un secret de la forêt.',
      scenePt: 'A noite cai, e o Dadabe Rakoto confia a você um segredo da floresta.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Les touristes partis, les arbres parlent.', pt: 'Quando os turistas vão embora, as árvores falam.' },
        { speaker: 'you', text: "Selon la ____, un esprit vit dans l'arbre. C'est vrai ?", answer: 'croyance', wrong: ['croyances', 'crabe', 'crayon'], pt: 'Segundo a crença, um espírito mora na árvore. É verdade?' },
        { speaker: 'them', text: 'Vrai ou pas, on lui laisse un peu de miel.', pt: 'Verdade ou não, a gente deixa um pouco de mel para ele.' },
        { speaker: 'you', text: 'Je peux lui en donner aussi ?', pt: 'Posso dar um pouco a ele também?', wrong: ['Je peux lui y donner aussi ?', 'Je peux en lui donner aussi ?', 'Je peux le en donner aussi ?'] },
        { speaker: 'them', text: 'Vas-y. Pose-le au pied, doucement.', pt: 'Vá. Ponha ao pé dela, devagar.' },
        { speaker: 'you', text: 'Voilà. Chaque famille a ses ____. Chez moi, on touche du bois.', answer: 'rites', wrong: ['rite', 'rives', 'risques'], pt: 'Pronto. Cada família tem os seus ritos. Na minha terra, a gente bate na madeira.' },
        { speaker: 'them', text: "Ici, c'est le bois qui te touche !", pt: 'Aqui, é a madeira que toca você!' },
        { speaker: 'you', text: 'Le ____ change plus vite que nous. Ça vous fait peur ?', answer: 'climat', wrong: ['climats', 'client', 'clarinette'], pt: 'O clima muda mais rápido que nós. Isso dá medo no senhor?' },
        { speaker: 'them', text: "Oui. Trois géants sont tombés, l'an dernier. De soif.", pt: 'Dá. Três gigantes caíram no ano passado. De sede.' },
        { speaker: 'you', text: 'Les ____ sont graves. Que peut-on faire ?', answer: 'conséquences', wrong: ['conséquence', 'consciences', 'confiances'], pt: 'As consequências são graves. O que a gente pode fazer?' },
        { speaker: 'them', text: 'Planter. Raconter. Et boire moins vite que la terre.', pt: 'Plantar. Contar. E beber mais devagar que a terra.' },
        { speaker: 'you', text: "J'ai planté un petit, cet après-midi.", pt: 'Plantei um pequeno, esta tarde.', wrong: ["J'ai planter un petit, cet après-midi.", "J'ai planté un petit, ce après-midi.", 'Je suis planté un petit, cet après-midi.'] },
        { speaker: 'them', text: "Je sais. Grand-mère me l'a dit. Elle est contente.", pt: 'Eu sei. A Avó me contou. Ela está contente.' },
        { speaker: 'you', text: 'Le ____ dure cinq minutes. Et ce silence, toute la nuit.', answer: 'coucher du soleil', wrong: ['couchers du soleil', 'couverture', 'conseil'], pt: 'O pôr do sol dura cinco minutos. E este silêncio, a noite toda.' },
        { speaker: 'them', text: 'Tu as compris. Rentre dormir, et marche doucement : la forêt pousse.', pt: 'Você entendeu. Vá dormir, e ande devagar: a floresta está crescendo.' },
        { speaker: 'you', text: 'Bonne nuit, Dadabe. Et bonne nuit, Grand-mère !', pt: 'Boa noite, Dadabe. E boa noite, Avó!', wrong: ['Bon nuit, Dadabe. Et bon nuit, Grand-mère !', 'Bonne nuit, Dadabe. Et bonne nuit, Grand-père mère !', 'Bonne huit, Dadabe. Et bonne huit, Grand-mère !'] },
        { speaker: 'them', text: 'Tu as entendu ? Elle a répondu.', pt: 'Ouviu? Ela respondeu.' },
      ],
    },
  ],
}
