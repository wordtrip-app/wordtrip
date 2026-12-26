import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 65: Nice. Sun, sea and the hospital: health words on the Riviera.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:15'].boss

export const phase65: Phase = {
  id: 'fr:b2:15',
  number: 65,
  cefr: 'B2',
  city: 'Nice',
  region: 'França',
  arrival: 'O mar é de um azul que parece exagero, e as cadeiras são da mesma cor. Uma senhora de chapéu enorme observa o micro-ônibus e recomenda vitamina C. Ninguém aqui tem pressa, só protetor solar.',
  senses: [
    s('se baigner', 'verb', {
      definition: "entrer dans l'eau pour le plaisir",
      definitionPt: 'entrar na água por prazer',
      translationPt: 'tomar banho de mar, nadar', english: 'to go for a swim', topics: ['sports', 'nature'],
      examples: [
        x('On se ____ même en janvier.', 'baigne', 'A gente toma banho de mar até em janeiro.'),
        x("Elle s'est ____ avec son chapeau.", 'baignée', 'Ela entrou no mar de chapéu.', 'pc'),
        x('Il est interdit de se ____ ici.', 'baigner', 'É proibido entrar na água aqui.', 'inf'),
      ],
      explanation: {
        lead: 'Mar ou piscina. No chuveiro é **se doucher**.',
        blocks: [
          block('Na placa', 'Bandeira vermelha.', [
            ['**baignade** interdite', 'proibido nadar'],
          ]),
        ],
      },
    }),
    s('rajeunir', 'verb', {
      definition: 'devenir ou paraître plus jeune',
      definitionPt: 'ficar ou parecer mais jovem',
      translationPt: 'rejuvenescer', english: 'to look younger', topics: ['health', 'time'],
      antonym: ['vieillir', 'envelhecer'],
      examples: [
        x('Ce chapeau te ____ de dix ans.', 'rajeunit', 'Esse chapéu rejuvenesce você dez anos.'),
        x("La mer l'a ____.", 'rajeunie', 'O mar a rejuvenesceu.', 'pc'),
        x('Rien ne fait ____ comme une danse.', 'rajeunir', 'Nada rejuvenesce como uma dança.', 'inf'),
      ],
      explanation: {
        lead: 'Você já viu: **ça ne nous rajeunit pas**, "como o tempo passa!".',
        blocks: [
          block('Lembra?', 'Ao ver o sobrinho de barba.', [
            ['ça ne nous **rajeunit** pas !', 'estamos ficando velhos!'],
          ]),
        ],
      },
    }),
    s('guérir', 'verb', {
      definition: "retrouver la santé ou la rendre à quelqu'un",
      definitionPt: 'recuperar a saúde ou devolvê-la a alguém',
      translationPt: 'curar, sarar', english: 'to heal', topics: ['health'],
      examples: [
        x('Le soleil ____ presque tout.', 'guérit', 'O sol cura quase tudo.'),
        x('Il a ____ en trois jours.', 'guéri', 'Ele sarou em três dias.', 'pc'),
        x('On ne peut pas ____ un fan de pétanque.', 'guérir', 'Não se pode curar um fã de petanca.', 'inf'),
      ],
      explanation: {
        lead: 'Uma palavra para curar e sarar. Segue **finir**.',
        blocks: [
          block('O nome', 'Que ela venha logo.', [
            ['une **guérison** rapide', 'uma recuperação rápida'],
          ]),
        ],
      },
    }),
    s('maigrir', 'verb', {
      definition: 'perdre du poids',
      definitionPt: 'perder peso',
      translationPt: 'emagrecer', english: 'to lose weight', topics: ['health', 'descriptions'],
      antonym: ['grossir', 'engordar'],
      examples: [
        x("J'ai ____ d'un kilo, puis j'ai vu une socca.", 'maigri', 'Emagreci um quilo, depois vi uma socca.', 'pc'),
        x('Le chien ____, pas son maître.', 'maigrit', 'O cachorro emagrece, o dono não.'),
        x('Elle ne veut pas ____, elle veut dîner.', 'maigrir', 'Ela não quer emagrecer, quer jantar.', 'inf'),
      ],
      explanation: {
        lead: 'Do adjetivo **maigre**, magro. Alguns adjetivos viram verbo com **-ir**.',
        blocks: [
          block('Adjetivo + -ir', 'Cor também.', [
            ['rouge, **rougir**', 'vermelho, ficar vermelho'],
          ]),
        ],
      },
    }),
    s('grossir', 'verb', {
      definition: 'prendre du poids',
      definitionPt: 'ganhar peso',
      translationPt: 'engordar', english: 'to gain weight', topics: ['health', 'descriptions'],
      antonym: ['maigrir', 'emagrecer'],
      examples: [
        x("On ____ rien qu'à regarder la vitrine.", 'grossit', 'A gente engorda só de olhar a vitrine.'),
        x("Le chat a ____, c'est la voisine.", 'grossi', 'O gato engordou, é culpa da vizinha.', 'pc'),
        x('Je ne veux pas ____ avant la plage.', 'grossir', 'Não quero engordar antes da praia.', 'inf'),
      ],
      explanation: {
        lead: '**Un verre grossissant** é uma lente de aumento: faz tudo **grossir**.',
        blocks: [
          block('O par', 'Muda só o adjetivo de dentro.', [
            ['**gros**, gross**ir**', 'gordo, engordar'],
          ]),
        ],
      },
    }),
    s('se promener', 'verb', {
      definition: 'marcher pour le plaisir',
      definitionPt: 'andar por prazer',
      translationPt: 'passear', english: 'to stroll', topics: ['actions', 'hobbies'],
      examples: [
        x('Elle se ____ sans but.', 'promène', 'Ela passeia sem destino.'),
        x("On s'est ____ jusqu'au port.", 'promenés', 'Passeamos até o porto.', 'pc'),
        x('Viens te ____ au soleil.', 'promener', 'Venha passear ao sol.', 'inf'),
      ],
      explanation: {
        lead: 'Acento que vira: **je me promène**, **nous nous promenons**. Com o cachorro: **promener le chien**.',
        blocks: [
          block('Quatro patas', 'Sem o "se".', [
            ['**promener** le chien', 'passear com o cachorro'],
          ]),
        ],
      },
    }),
    s('promenade', 'noun', {
      definition: 'petite marche pour le plaisir',
      definitionPt: 'pequena caminhada por prazer',
      translationPt: 'passeio', english: 'stroll', gender: 'f', topics: ['actions', 'places'],
      examples: [
        x('Une ____ par jour, dit Colette.', 'promenade', 'Um passeio por dia, diz Colette.'),
        x('La ____ des Anglais fait sept kilomètres.', 'Promenade', 'A Promenade des Anglais tem sete quilômetros.'),
        x('Nos ____ finissent toujours par une glace.', 'promenades', 'Os nossos passeios sempre terminam num sorvete.'),
      ],
      explanation: {
        lead: 'A avenida de Nice foi paga por ingleses friorentos, daí o nome.',
        blocks: [
          block('Os moradores', 'Ninguém diz o nome inteiro.', [
            ['courir sur la **Prom**', 'correr na Prom', 'kuʁiʁ syʁ la pʁɔm'],
          ]),
        ],
      },
    }),
    s('galet', 'noun', {
      definition: "pierre ronde et lisse au bord de l'eau",
      definitionPt: 'pedra redonda e lisa na beira da água',
      translationPt: 'seixo', english: 'pebble', gender: 'm', topics: ['nature'],
      examples: [
        x('Pas de sable, que des ____ !', 'galets', 'Nada de areia, só seixos!'),
        x("J'ai un ____ dans ma chaussure.", 'galet', 'Tenho um seixo no sapato.'),
        x('Les ____ chantent quand la vague part.', 'galets', 'Os seixos cantam quando a onda recua.'),
      ],
      explanation: {
        lead: 'Levar um para casa é proibido, e a multa existe mesmo!',
        blocks: [
          block('Dor nos pés', 'Leve calçado.', [
            ['des chaussures de **plage**', 'sapatilhas de praia'],
          ]),
        ],
      },
    }),
    s('crème solaire', 'noun', {
      definition: 'produit qui protège la peau du soleil',
      definitionPt: 'produto que protege a pele do sol',
      translationPt: 'protetor solar', english: 'sunscreen', gender: 'f', topics: ['health', 'nature'],
      examples: [
        x('Remets de la ____, tu es rose.', 'crème solaire', 'Passe mais protetor solar, você está cor-de-rosa.', 'i'),
        x('La ____ pique les yeux.', 'crème solaire', 'O protetor solar arde nos olhos.'),
        x('Deux ____ pour une seule épaule.', 'crèmes solaires', 'Dois protetores solares para um só ombro.'),
      ],
      explanation: {
        lead: 'A nota de proteção: **indice cinquante**, fator cinquenta.',
        blocks: [
          block('No rótulo', 'O número.', [
            ['**indice** cinquante', 'fator cinquenta'],
          ]),
        ],
      },
    }),
    s('coup de soleil', 'noun', {
      definition: 'brûlure de la peau à la plage',
      definitionPt: 'queimadura da pele na praia',
      translationPt: 'queimadura de sol', english: 'sunburn', gender: 'm', topics: ['health'],
      examples: [
        x('Un ____ en forme de livre.', 'coup de soleil', 'Uma queimadura de sol em forma de livro.'),
        x('Mon ____ pique sous la chemise.', 'coup de soleil', 'A minha queimadura de sol arde debaixo da camisa.'),
        x('Les ____ ne bronzent pas, ils pèlent.', 'coups de soleil', 'Queimaduras de sol não bronzeiam, descascam.'),
      ],
      explanation: {
        lead: 'Mais um **coup de**: de sol, de telefone, de cabeça, de vento.',
        blocks: [
          block('Insolação', 'Mais grave.', [
            ['une **insolation**', 'uma insolação'],
          ]),
        ],
      },
    }),
    s('méduse', 'noun', {
      definition: 'animal mou de la mer qui pique',
      definitionPt: 'animal mole do mar que queima',
      translationPt: 'água-viva', english: 'jellyfish', gender: 'f', topics: ['animals', 'nature'],
      examples: [
        x('Une ____ ! Tout le monde dehors !', 'méduse', 'Uma água-viva! Todo mundo para fora!'),
        x('Les ____ adorent la crème solaire, dirait-on.', 'méduses', 'As águas-vivas parecem adorar protetor solar.'),
        x('La ____ est belle, de loin.', 'méduse', 'A água-viva é bonita, de longe.'),
      ],
      explanation: {
        lead: 'Da Medusa grega: os tentáculos lembram as cobras. **Médusé** é petrificado de espanto.',
        blocks: [
          block('De queixo caído', 'Virou pedra.', [
            ['il est resté **médusé**', 'ele ficou petrificado'],
          ]),
        ],
      },
    }),
    s('baignade', 'noun', {
      definition: 'fait de nager pour le plaisir',
      definitionPt: 'ato de nadar por prazer',
      translationPt: 'banho de mar', english: 'swimming', gender: 'f', topics: ['sports', 'nature'],
      examples: [
        x("La ____ est surveillée jusqu'à dix-neuf heures.", 'baignade', 'O banho de mar tem salva-vidas até as sete da noite.'),
        x("Une ____ à l'aube, seule avec les mouettes.", 'baignade', 'Um banho de mar ao amanhecer, só com as gaivotas.'),
        x("Les ____ d'hiver réveillent les os.", 'baignades', 'Os banhos de mar no inverno acordam os ossos.'),
      ],
      explanation: {
        lead: 'Bandeira verde: pode. Laranja: cuidado. Vermelha: **baignade interdite**.',
        blocks: [
          block('Bandeira', 'A cor manda.', [
            ['le **drapeau** est rouge', 'a bandeira está vermelha'],
          ]),
        ],
      },
    }),
    s('retraité', 'noun', {
      definition: 'personne âgée qui ne travaille plus',
      definitionPt: 'pessoa de idade que não trabalha mais',
      translationPt: 'aposentado', english: 'retiree', gender: 'm', topics: ['people', 'work'],
      examples: [
        x("Le ____ n'a jamais une minute !", 'retraité', 'O aposentado nunca tem um minuto livre!'),
        x('Une ____ bat tout le monde au volley.', 'retraitée', 'Uma aposentada ganha de todo mundo no vôlei.'),
        x("Les ____ occupent les chaises dès l'aube.", 'retraités', 'Os aposentados ocupam as cadeiras desde o amanhecer.'),
      ],
      n: 2, // Same id as retraite without the accents.
      explanation: {
        lead: 'De **la retraite**, aposentadoria. Estar aposentado: **être à la retraite**.',
        blocks: [
          block('O sonho', 'Ou um retiro.', [
            ['partir à la **retraite**', 'aposentar-se'],
          ]),
        ],
      },
    }),
    s('dentier', 'noun', {
      definition: "fausses dents qu'on enlève la nuit",
      definitionPt: 'dentes falsos que se tiram à noite',
      translationPt: 'dentadura', english: 'dentures', gender: 'm', topics: ['health'],
      examples: [
        x('Son ____ sourit dans un verre.', 'dentier', 'A dentadura dele sorri dentro de um copo.'),
        x('Papi a perdu son ____ dans la vague !', 'dentier', 'O vovô perdeu a dentadura na onda!', 'pc'),
        x('Deux ____ identiques, quelle confusion.', 'dentiers', 'Duas dentaduras iguais, que confusão.'),
      ],
      explanation: {
        lead: '**Dent** + **-ier**. Quem faz **les dents** direitas: **le dentiste**.',
        blocks: [
          block('A palavra dentro', 'Trinta e duas, com sorte.', [
            ['se brosser les **dents**', 'escovar os dentes'],
          ]),
        ],
      },
    }),
    s('ride', 'noun', {
      definition: "ligne sur la peau qui vient avec l'âge",
      definitionPt: 'linha na pele que vem com a idade',
      translationPt: 'ruga', english: 'wrinkle', gender: 'f', topics: ['health'],
      examples: [
        x('Chaque ____ a son histoire.', 'ride', 'Cada ruga tem a sua história.'),
        x("Cette ____, c'est mon fils aîné.", 'ride', 'Esta ruga é o meu filho mais velho.'),
        x('Des ____ de rire autour des yeux.', 'rides', 'Rugas de tanto rir em volta dos olhos.'),
      ],
      explanation: {
        lead: 'Na água também: o vento faz **des rides** no lago.',
        blocks: [
          block('Não envelheceu', 'Elogio a um filme.', [
            ["ce film n'a pas pris une **ride**", 'este filme não envelheceu nada'],
          ]),
        ],
      },
    }),
    s('poumon', 'noun', {
      definition: 'organe pour respirer',
      definitionPt: 'órgão para respirar',
      translationPt: 'pulmão', english: 'lung', gender: 'm', topics: ['health'],
      examples: [
        x("Remplis tes ____ d'air marin.", 'poumons', 'Encha os pulmões de ar marinho.', 'i'),
        x('Le ____ gauche est plus petit.', 'poumon', 'O pulmão esquerdo é menor.'),
        x('Il crie à pleins ____ : « Glaces ! »', 'poumons', 'Ele grita a plenos pulmões: "Sorvete!"'),
      ],
      explanation: {
        lead: 'Sem "l" no começo: o latim **pulmo** perdeu o dele no caminho.',
        blocks: [
          block('Alto', 'Igual ao nosso.', [
            ['crier à pleins **poumons**', 'gritar a plenos pulmões'],
          ]),
        ],
      },
    }),
    s('foie', 'noun', {
      definition: 'organe qui filtre le sang ; aussi, viande',
      definitionPt: 'órgão que filtra o sangue; também, carne',
      translationPt: 'fígado', english: 'liver', gender: 'm', topics: ['health', 'food'],
      examples: [
        x('Mon ____ demande des vacances.', 'foie', 'O meu fígado pede férias.'),
        x('Le ____ gras divise les tables.', 'foie', 'O foie gras divide as mesas.'),
        x('Des ____ de volaille dans la salade.', 'foies', 'Fígados de frango na salada.'),
      ],
      explanation: {
        lead: 'Som "fuá", igual a **foi** e **fois**. Você já treinou em Chamonix.',
        blocks: [
          block('Crise francesa', 'Comeu demais.', [
            ['une crise de **foie**', 'uma indigestão'],
          ]),
        ],
      },
    }),
    s('nerf', 'noun', {
      definition: 'fil du corps qui porte les messages',
      definitionPt: 'fio do corpo que leva as mensagens',
      translationPt: 'nervo', english: 'nerve', gender: 'm', topics: ['health', 'feelings'],
      examples: [
        x('Le ____ est coincé, ne bougez plus.', 'nerf', 'O nervo está preso, não se mexa mais.'),
        x('Il me tape sur les ____ !', 'nerfs', 'Ele me dá nos nervos!'),
        x("Elle a des ____ d'acier.", 'nerfs', 'Ela tem nervos de aço.'),
      ],
      explanation: {
        lead: 'O "f" é mudo: "nér".',
        blocks: [
          block('O adjetivo', 'Antes da injeção.', [
            ['je suis **nerveux**', 'estou nervoso'],
          ]),
        ],
      },
    }),
    s('régime', 'noun', {
      definition: 'façon de manger pour maigrir ; aussi, façon de gouverner',
      definitionPt: 'jeito de comer para emagrecer; também, jeito de governar',
      translationPt: 'dieta, regime', english: 'diet', gender: 'm', topics: ['health', 'food'],
      examples: [
        x('Mon ____ commence lundi. Quel lundi ?', 'régime', 'A minha dieta começa segunda. Que segunda?'),
        x('Un ____ sans sel, sans sucre, sans joie.', 'régime', 'Uma dieta sem sal, sem açúcar, sem alegria.'),
        x('Les ____ tombent, les bananes aussi.', 'régimes', 'Os regimes caem, as bananas também.'),
      ],
      explanation: {
        lead: '**Un régime de bananes** é um cacho de bananas! E no carro, **le régime** é a rotação.',
        blocks: [
          block('Na bananeira', 'Que dieta!', [
            ['un **régime** de bananes', 'um cacho de bananas'],
          ]),
        ],
      },
    }),
    s('ordonnance', 'noun', {
      definition: 'papier du médecin avec les médicaments',
      definitionPt: 'papel do médico com os remédios',
      translationPt: 'receita médica', english: 'prescription', gender: 'f', topics: ['health'],
      examples: [
        x("Sans ____, pas d'antibiotique.", 'ordonnance', 'Sem receita, nada de antibiótico.'),
        x("L'____ dit : mer, socca, sieste.", 'ordonnance', 'A receita diz: mar, socca, soneca.'),
        x('Personne ne lit les ____ du docteur Blanc.', 'ordonnances', 'Ninguém consegue ler as receitas do doutor Blanc.'),
      ],
      explanation: {
        lead: 'Receita de bolo é **une recette**; de médico, **une ordonnance**.',
        blocks: [
          block('De bolo', 'Não troque.', [
            ['une **recette** de gâteau', 'uma receita de bolo'],
          ]),
        ],
      },
    }),
    s('pilule', 'noun', {
      definition: 'petit médicament rond à avaler',
      definitionPt: 'remedinho redondo para engolir',
      translationPt: 'pílula', english: 'pill', gender: 'f', topics: ['health'],
      examples: [
        x('Une ____ rose le matin, une bleue le soir.', 'pilule', 'Uma pílula rosa de manhã, uma azul à noite.'),
        x('La ____ est difficile à avaler, comme la facture.', 'pilule', 'A pílula é difícil de engolir, como a conta.'),
        x("Trois ____ et un grand verre d'eau.", 'pilules', 'Três pílulas e um copo grande de água.'),
      ],
      explanation: {
        lead: 'Sozinha, **la pilule** é a anticoncepcional. Comprimido: **un comprimé**.',
        blocks: [
          block('Na farmácia', 'O mais comum.', [
            ['un **comprimé** par jour', 'um comprimido por dia'],
          ]),
        ],
      },
    }),
    s('pharmacien', 'noun', {
      definition: 'personne qui vend les médicaments',
      definitionPt: 'pessoa que vende os remédios',
      translationPt: 'farmacêutico', english: 'pharmacist', gender: 'm', topics: ['work', 'health'],
      examples: [
        x('Le ____ reconnaît aussi les champignons !', 'pharmacien', 'O farmacêutico também reconhece cogumelos!'),
        x('Une ____ me conseille du miel.', 'pharmacienne', 'Uma farmacêutica me aconselha mel.'),
        x("Les ____ lisent l'écriture des médecins.", 'pharmaciens', 'Os farmacêuticos leem a letra dos médicos.'),
      ],
      explanation: {
        lead: 'É verdade: na França, leva-se o cogumelo do bosque para ele conferir!',
        blocks: [
          block('A cruz verde', 'Piscando na esquina.', [
            ['la **pharmacie** de garde', 'a farmácia de plantão'],
          ]),
        ],
      },
    }),
    s('chirurgien', 'noun', {
      definition: 'médecin qui opère',
      definitionPt: 'médico que opera',
      translationPt: 'cirurgião', english: 'surgeon', gender: 'm', topics: ['work', 'health'],
      examples: [
        x('Le ____ écoute du jazz en opérant.', 'chirurgien', 'O cirurgião ouve jazz enquanto opera.'),
        x('Une ____ aux mains très calmes.', 'chirurgienne', 'Uma cirurgiã de mãos muito calmas.'),
        x('Deux ____ et douze heures de travail.', 'chirurgiens', 'Dois cirurgiões e doze horas de trabalho.'),
      ],
      explanation: {
        lead: 'Trava-língua: "chi-rür-jiẽ". O dentista também é **chirurgien-dentiste**.',
        blocks: [
          block('A especialidade', 'Do nariz ao joelho.', [
            ['la **chirurgie** esthétique', 'a cirurgia plástica'],
          ]),
        ],
      },
    }),
    s('opération', 'noun', {
      definition: "fait d'ouvrir le corps pour soigner ; aussi, calcul",
      definitionPt: 'ato de abrir o corpo para tratar; também, cálculo',
      translationPt: 'cirurgia, operação', english: 'surgery, operation', gender: 'f', topics: ['health'],
      examples: [
        x("L'____ a duré vingt minutes.", 'opération', 'A cirurgia durou vinte minutos.', 'pc'),
        x("Avant l'____, rien à manger, hélas.", 'opération', 'Antes da cirurgia, nada de comer, infelizmente.'),
        x('Les quatre ____ se font au tableau.', 'opérations', 'As quatro operações são feitas no quadro.'),
      ],
      explanation: {
        lead: "**Par l'opération du Saint-Esprit**: por milagre, com ironia.",
        blocks: [
          block('Louça lavada?', 'Como por milagre.', [
            ["par l'**opération** du Saint-Esprit", 'por obra do Espírito Santo'],
          ]),
        ],
      },
    }),
    s('convalescence', 'noun', {
      definition: 'temps de repos après une maladie',
      definitionPt: 'tempo de descanso depois de uma doença',
      translationPt: 'convalescença', english: 'recovery', gender: 'f', topics: ['health', 'time'],
      examples: [
        x('Une ____ face à la mer, je signe !', 'convalescence', 'Uma convalescença de frente para o mar, eu topo!'),
        x('Sa ____ dure depuis trois étés.', 'convalescence', 'A convalescença dele dura há três verões.'),
        x('Pendant la ____, elle apprend le portugais.', 'convalescence', 'Durante a convalescença, ela aprende português.'),
      ],
      explanation: {
        lead: 'Nice cresceu assim: gente rica do norte vinha tossir ao sol.',
        blocks: [
          block('Melhoras', 'Num cartão.', [
            ['bon **rétablissement** !', 'melhoras!'],
          ]),
        ],
      },
    }),
    s('rhume', 'noun', {
      definition: 'petite maladie qui fait couler le nez',
      definitionPt: 'pequena doença que faz o nariz escorrer',
      translationPt: 'resfriado', english: 'cold', gender: 'm', topics: ['health'],
      examples: [
        x('Un ____ en plein août, quelle honte.', 'rhume', 'Um resfriado em pleno agosto, que vergonha.'),
        x("J'ai attrapé un ____ à l'hôtel climatisé.", 'rhume', 'Peguei um resfriado no hotel com ar-condicionado.', 'pc'),
        x('Les ____ passent, les mouchoirs restent.', 'rhumes', 'Os resfriados passam, os lenços ficam.'),
      ],
      explanation: {
        lead: '**Le rhum**, sem "e", é a bebida: alguns tratam um com o outro.',
        blocks: [
          block('Na garrafa', 'Uma letra.', [
            ['un **rhum** vieux', 'um rum envelhecido'],
          ]),
        ],
      },
    }),
    s('toux', 'noun', {
      definition: 'bruit de la gorge quand on est malade',
      definitionPt: 'barulho da garganta quando se está doente',
      translationPt: 'tosse', english: 'cough', gender: 'f', topics: ['health'],
      examples: [
        x('Sa ____ réveille le port.', 'toux', 'A tosse dele acorda o porto.'),
        x('Un sirop contre la ____.', 'toux', 'Um xarope contra a tosse.'),
        x("Une petite ____ pour attirer l'attention.", 'toux', 'Uma tossidinha para chamar a atenção.'),
      ],
      explanation: {
        lead: 'Feminino, "x" mudo: "tu". O verbo é **tousser**.',
        blocks: [
          block('O verbo', 'Tape a boca.', [
            ['il **tousse** toute la nuit', 'ele tosse a noite toda'],
          ]),
        ],
      },
    }),
    s('confetti', 'noun', {
      definition: "petit rond de papier qu'on lance",
      definitionPt: 'rodinha de papel que se joga',
      translationPt: 'confete', english: 'confetti', gender: 'm', topics: ['hobbies'],
      examples: [
        x("Un ____ dans la soupe : c'est Carnaval.", 'confetti', 'Um confete na sopa: é Carnaval.'),
        x('Des ____ jusque dans les oreilles.', 'confettis', 'Confetes até dentro dos ouvidos.'),
        x("On ramasse les ____ jusqu'à Pâques.", 'confettis', 'A gente recolhe confetes até a Páscoa.'),
      ],
      explanation: {
        lead: 'Nice tem um dos maiores carnavais do mundo, com batalha de flores.',
        blocks: [
          block('A batalha', 'De mimosas!', [
            ['la **bataille** de fleurs', 'a batalha de flores'],
          ]),
        ],
      },
    }),
    s('socca', 'noun', {
      definition: 'grande crêpe de farine de pois chiches',
      definitionPt: 'crepe grande de farinha de grão-de-bico',
      translationPt: 'socca (crepe de grão-de-bico)', english: 'chickpea pancake', gender: 'f', topics: ['food'],
      examples: [
        x('Une ____ brûlante, du poivre, et la mer.', 'socca', 'Uma socca pelando, pimenta e o mar.'),
        x('La ____ se mange avec les doigts.', 'socca', 'A socca se come com os dedos.'),
        x('Deux ____ et deux verres de rosé.', 'soccas', 'Duas soccas e duas taças de rosé.'),
      ],
      explanation: {
        lead: 'Prato de rua de Nice. Peça **bien cuite**, com muita pimenta-do-reino.',
        blocks: [
          block('Salada', 'A outra filha da cidade.', [
            ['une salade **niçoise**', 'uma salada niçoise'],
          ]),
        ],
      },
    }),
    s('reposé', 'adjective', {
      definition: "qui n'est plus fatigué",
      definitionPt: 'que não está mais cansado',
      translationPt: 'descansado', english: 'rested', topics: ['health', 'descriptions'],
      antonym: ['fatigué', 'cansado'],
      examples: [
        x("Tu as l'air ____, c'est la mer.", 'reposé', 'Você parece descansado, é o mar.'),
        x('Elle est revenue ____ et bronzée.', 'reposée', 'Ela voltou descansada e bronzeada.', 'pc'),
        x('Des visages ____ après la sieste.', 'reposés', 'Rostos descansados depois da soneca.'),
      ],
      explanation: {
        lead: '**À tête reposée**: com calma, depois de descansar a cabeça.',
        blocks: [
          block('Com calma', 'Para decidir.', [
            ['à tête **reposée**', 'de cabeça fria, com calma'],
          ]),
        ],
      },
    }),
    s('ridé', 'adjective', {
      definition: "couvert de petites lignes à cause de l'âge",
      definitionPt: 'coberto de linhazinhas por causa da idade',
      translationPt: 'enrugado', english: 'wrinkled', topics: ['descriptions', 'health'],
      antonym: ['lisse', 'liso'],
      examples: [
        x("Un visage ____ et des yeux d'enfant.", 'ridé', 'Um rosto enrugado e olhos de criança.'),
        x("Mes doigts sont tout ____, je sors de l'eau.", 'ridés', 'Os meus dedos estão todos enrugados, vou sair da água.'),
        x('Une pomme ____ oubliée dans le sac.', 'ridée', 'Uma maçã enrugada esquecida na bolsa.'),
      ],
      explanation: {
        lead: 'O que as enche ou disfarça: **une crème antirides**.',
        blocks: [
          block('Na farmácia', 'Promessas em pote.', [
            ['une crème anti**rides**', 'um creme antirrugas'],
          ]),
        ],
      },
    }),
    s('ambulance', 'noun', {
      definition: 'voiture qui transporte les malades',
      definitionPt: 'carro que transporta os doentes',
      translationPt: 'ambulância', english: 'ambulance', gender: 'f', topics: ['transport', 'health'],
      examples: [
        x("L'____ roule sur le trottoir.", 'ambulance', 'A ambulância anda pela calçada.'),
        x('On a appelé une ____ pour une méduse.', 'ambulance', 'Chamaram uma ambulância por causa de uma água-viva.', 'pc'),
        x('Deux ____ devant la salle de zumba.', 'ambulances', 'Duas ambulâncias na frente da sala de zumba.'),
      ],
      explanation: {
        lead: 'O número: **le quinze**, 15, do SAMU, a origem do nosso SAMU!',
        blocks: [
          block('O número', 'Anote de verdade.', [
            ['appelez le **quinze** !', 'ligue para o quinze!'],
          ]),
        ],
      },
    }),
    s('infirmier', 'noun', {
      definition: 'personne qui soigne les malades avec le médecin',
      definitionPt: 'pessoa que cuida dos doentes com o médico',
      translationPt: 'enfermeiro', english: 'nurse', gender: 'm', topics: ['work', 'health'],
      examples: [
        x("L'____ pique sans prévenir.", 'infirmier', 'O enfermeiro espeta sem avisar.'),
        x('Une ____ chante du Piaf la nuit.', 'infirmière', 'Uma enfermeira canta Piaf à noite.'),
        x('Les ____ courent, les patients attendent.', 'infirmiers', 'Os enfermeiros correm, os pacientes esperam.'),
      ],
      explanation: {
        lead: 'Na França, eles também atendem em casa, de carrinho, às sete da manhã.',
        blocks: [
          block('Só um pouquinho', 'A mentira branca.', [
            ['ça ne fait pas **mal**', 'não dói'],
          ]),
        ],
      },
    }),
    s('symptôme', 'noun', {
      definition: "signe d'une maladie",
      definitionPt: 'sinal de uma doença',
      translationPt: 'sintoma', english: 'symptom', gender: 'm', topics: ['health'],
      examples: [
        x('Premier ____ : il chante sous la douche.', 'symptôme', 'Primeiro sintoma: ele canta no chuveiro.'),
        x('Quels sont vos ____ ?', 'symptômes', 'Quais são os seus sintomas?'),
        x('Le ____ disparaît le vendredi soir.', 'symptôme', 'O sintoma desaparece na sexta à noite.'),
      ],
      explanation: {
        lead: 'Masculino, como em português. O chapéu alonga o "ô".',
        blocks: [
          block('O jeito simples', 'O que o médico pergunta.', [
            ['où avez-vous **mal** ?', 'onde dói?'],
          ]),
        ],
      },
    }),
    s('diagnostic', 'noun', {
      definition: 'nom que le médecin donne à la maladie',
      definitionPt: 'nome que o médico dá à doença',
      translationPt: 'diagnóstico', english: 'diagnosis', gender: 'm', topics: ['health', 'communication'],
      examples: [
        x('Le ____ tombe : trop de travail.', 'diagnostic', 'Sai o diagnóstico: trabalho demais.'),
        x('Colette fait un ____ par chapeau.', 'diagnostic', 'Colette faz um diagnóstico por chapéu.'),
        x('Deux médecins, deux ____.', 'diagnostics', 'Dois médicos, dois diagnósticos.'),
      ],
      explanation: {
        lead: '"gn" aqui soa "g-n" separado: "di-ag-nós-tik". Exceção!',
        blocks: [
          block('"g-n"', 'Não é "nh".', [
            ['un dia**gn**ostic', 'um diagnóstico'],
          ]),
        ],
      },
    }),
    s('contagieux', 'adjective', {
      definition: "qui passe d'une personne à l'autre",
      definitionPt: 'que passa de uma pessoa para outra',
      translationPt: 'contagioso', english: 'contagious', topics: ['health', 'descriptions'],
      examples: [
        x('Reste là-bas, je suis ____ !', 'contagieux', 'Fique aí, estou contagioso!', 'i'),
        x('Sa bonne humeur est ____.', 'contagieuse', 'O bom humor dela é contagiante.'),
        x('Des bâillements ____ en réunion.', 'contagieux', 'Bocejos contagiosos na reunião.'),
      ],
      explanation: {
        lead: 'Doença ou riso: uma palavra só. O verbo é **contaminer**.',
        blocks: [
          block('Bocejo', 'O mais contagioso.', [
            ['**bâiller** devant tout le monde', 'bocejar na frente de todo mundo'],
          ]),
        ],
      },
    }),
    s('soulager', 'verb', {
      definition: 'rendre la douleur moins forte',
      definitionPt: 'tornar a dor menos forte',
      translationPt: 'aliviar', english: 'to relieve', topics: ['health', 'feelings'],
      examples: [
        x('La glace ____ mon genou.', 'soulage', 'O gelo alivia o meu joelho.'),
        x("Je suis ____, ce n'était qu'un rêve.", 'soulagé', 'Estou aliviado, foi só um sonho.'),
        x('Un mot gentil peut ____.', 'soulager', 'Uma palavra gentil pode aliviar.', 'inf'),
      ],
      explanation: {
        lead: 'O suspiro que acompanha: **ouf !** O nome: **le soulagement**.',
        blocks: [
          block('Ufa', 'Três letras.', [
            ['**ouf**, quel soulagement !', 'ufa, que alívio!'],
          ]),
        ],
      },
    }),
    s('cicatrice', 'noun', {
      definition: 'marque laissée par une blessure',
      definitionPt: 'marca deixada por uma ferida',
      translationPt: 'cicatriz', english: 'scar', gender: 'f', topics: ['health'],
      examples: [
        x("Cette ____, c'est un requin. Enfin, un vélo.", 'cicatrice', 'Esta cicatriz foi um tubarão. Quer dizer, uma bicicleta.'),
        x('La ____ disparaît avec le temps.', 'cicatrice', 'A cicatriz some com o tempo.'),
        x("Il compte ses ____ à l'apéro.", 'cicatrices', 'Ele conta as cicatrizes na hora do aperitivo.'),
      ],
      explanation: {
        lead: 'O verbo é **cicatriser**: vale para pele e coração.',
        blocks: [
          block('O verbo', 'Dê tempo.', [
            ['la plaie **cicatrise**', 'a ferida está cicatrizando'],
          ]),
        ],
      },
    }),
    s('bandage', 'noun', {
      definition: "tissu autour d'une blessure",
      definitionPt: 'tecido em volta de uma ferida',
      translationPt: 'atadura, faixa', english: 'bandage', gender: 'm', topics: ['health'],
      examples: [
        x('Le ____ est plus grand que la blessure.', 'bandage', 'A atadura é maior que a ferida.'),
        x('Change ton ____ tous les jours.', 'bandage', 'Troque a atadura todos os dias.', 'i'),
        x('Avec ses ____, on dirait une momie.', 'bandages', 'Com as ataduras, ele parece uma múmia.'),
      ],
      explanation: {
        lead: 'O pequeno, adesivo: **un pansement**, "band-aid".',
        blocks: [
          block('O pequenino', 'Na bolsa de toda mãe.', [
            ['un **pansement** à fleurs', 'um band-aid de florzinhas'],
          ]),
        ],
      },
    }),
    s('consultation', 'noun', {
      definition: 'rendez-vous avec un médecin',
      definitionPt: 'encontro com um médico',
      translationPt: 'consulta', english: 'consultation', gender: 'f', topics: ['health'],
      examples: [
        x('La ____ dure sept minutes.', 'consultation', 'A consulta dura sete minutos.'),
        x('Colette donne des ____ sur la plage.', 'consultations', 'Colette dá consultas na praia.'),
        x('Une ____ gratuite : arrêtez le café.', 'consultation', 'Uma consulta de graça: pare com o café.'),
      ],
      explanation: {
        lead: 'Marcar: **prendre rendez-vous**. No Brasil "consulta"; aqui, **un rendez-vous** serve.',
        blocks: [
          block('Marcar', 'Ao telefone.', [
            ['je voudrais prendre **rendez-vous**', 'gostaria de marcar uma consulta'],
          ]),
        ],
      },
    }),
    s('vaccin', 'noun', {
      definition: "piqûre qui protège d'une maladie",
      definitionPt: 'injeção que protege de uma doença',
      translationPt: 'vacina', english: 'vaccine', gender: 'm', topics: ['health'],
      examples: [
        x("Le ____ contre le lundi n'existe pas.", 'vaccin', 'A vacina contra segunda-feira não existe.'),
        x('Pasteur a testé son ____ en 1885.', 'vaccin', 'Pasteur testou a sua vacina em 1885.', 'pc'),
        x('Mes ____ sont à jour, docteur.', 'vaccins', 'As minhas vacinas estão em dia, doutor.'),
      ],
      explanation: {
        lead: 'Masculino! E "cc" soa "ks": "vak-ssẽ". Vem de **vache**, vaca, de verdade.',
        blocks: [
          block('A vaca', 'A primeira vacina veio dela.', [
            ['la **vache** a sauvé des vies', 'a vaca salvou vidas'],
          ]),
        ],
      },
    }),
    s('vitamine', 'noun', {
      definition: 'substance des fruits, bonne pour la santé',
      definitionPt: 'substância das frutas, boa para a saúde',
      translationPt: 'vitamina', english: 'vitamin', gender: 'f', topics: ['health', 'food'],
      examples: [
        x("Une orange, c'est de la ____ pure.", 'vitamine', 'Uma laranja é vitamina pura.'),
        x('Les ____ sont dans la peau, dit mamie.', 'vitamines', 'As vitaminas estão na casca, diz a vovó.'),
        x('Le soleil donne de la ____ D.', 'vitamine', 'O sol dá vitamina D.'),
      ],
      explanation: {
        lead: 'A bebida batida com leite não é **vitamine**, é **un milk-shake** ou **un smoothie**.',
        blocks: [
          block('No copo', 'Peça assim.', [
            ['un **smoothie** à la banane', 'uma vitamina de banana', 'œ̃ smusi a la banan'],
          ]),
        ],
      },
    }),
    s('hanche', 'noun', {
      definition: 'partie du corps entre la taille et la jambe',
      definitionPt: 'parte do corpo entre a cintura e a perna',
      translationPt: 'quadril', english: 'hip', gender: 'f', topics: ['health'],
      examples: [
        x('Ma ____ annonce la pluie.', 'hanche', 'O meu quadril anuncia a chuva.'),
        x('Elle danse avec une ____ toute neuve.', 'hanche', 'Ela dança com um quadril novinho.'),
        x('Les mains sur les ____, elle attend.', 'hanches', 'Com as mãos nos quadris, ela espera.'),
      ],
      explanation: {
        lead: '"H" aspirado: **la hanche**, sem elisão.',
        blocks: [
          block('A pose', 'De quem vai dar bronca.', [
            ['les mains sur les **hanches**', 'as mãos na cintura'],
          ]),
        ],
      },
    }),
    s('articulation', 'noun', {
      definition: 'endroit où deux os se rejoignent',
      definitionPt: 'lugar onde dois ossos se juntam',
      translationPt: 'articulação', english: 'joint', gender: 'f', topics: ['health'],
      examples: [
        x("L'____ du genou grince.", 'articulation', 'A articulação do joelho range.'),
        x('Le froid réveille mes ____.', 'articulations', 'O frio acorda as minhas articulações.'),
        x('Il fait craquer ses ____, quelle horreur !', 'articulations', 'Ele estala as articulações, que horror!'),
      ],
      explanation: {
        lead: 'Falar claro também é **articuler**: "abra a boca!".',
        blocks: [
          block('Fale claro', 'O professor pede.', [
            ["**articule**, s'il te plaît !", 'pronuncie direito, por favor!'],
          ]),
        ],
      },
    }),
    s('cure', 'noun', {
      definition: "traitement de plusieurs jours, souvent avec de l'eau",
      definitionPt: 'tratamento de vários dias, muitas vezes com água',
      translationPt: 'tratamento, temporada de spa', english: 'treatment', gender: 'f', topics: ['health'],
      examples: [
        x('Une ____ de sommeil, voilà mon projet.', 'cure', 'Uma temporada de sono, esse é o meu projeto.'),
        x('Elle fait une ____ de fruits en mai.', 'cure', 'Ela faz um tratamento de frutas em maio.'),
        x('Les ____ thermales sont remboursées, si, si.', 'cures', 'Os tratamentos termais são reembolsados, é sério.'),
      ],
      explanation: {
        lead: 'Falso amigo: a cura é **la guérison**; **la cure** é o tratamento.',
        blocks: [
          block('Nem ligo', 'Expressão antiga.', [
            ["je n'en ai **cure**", 'não me importo nem um pouco'],
          ]),
        ],
      },
    }),
    s('bain', 'noun', {
      definition: "fait de se laver ou de se plonger dans l'eau",
      definitionPt: 'ato de se lavar ou de mergulhar na água',
      translationPt: 'banho', english: 'bath', gender: 'm', topics: ['home', 'health'],
      examples: [
        x('Un ____ chaud, et fermez la porte.', 'bain', 'Um banho quente, e fechem a porta.'),
        x('Il fait trop chaud, vite, un ____ de mer !', 'bain', 'Está quente demais, rápido, um banho de mar!'),
        x("Les ____ d'algues sentent la soupe.", 'bains', 'Os banhos de algas cheiram a sopa.'),
      ],
      explanation: {
        lead: 'De chuveiro é **une douche**. **Être dans le bain**: já estar enturmado.',
        blocks: [
          block('De roupa', 'Na mala.', [
            ['un maillot de **bain**', 'um traje de banho'],
          ]),
        ],
      },
    }),
    s('aspirine', 'noun', {
      definition: 'médicament contre le mal de tête',
      definitionPt: 'remédio contra dor de cabeça',
      translationPt: 'aspirina', english: 'aspirin', gender: 'f', topics: ['health'],
      examples: [
        x('Une ____ et du silence, merci.', 'aspirine', 'Uma aspirina e silêncio, obrigado.'),
        x("L'____ vient d'un arbre, le saule.", 'aspirine', 'A aspirina vem de uma árvore, o salgueiro.'),
        x('Il blanchit comme une ____ !', 'aspirine', 'Ele fica branco feito uma aspirina!'),
      ],
      explanation: {
        lead: "Branco de praia? **Blanc comme un cachet d'aspirine** é a piada.",
        blocks: [
          block('Primeiro dia de praia', 'Branco assim.', [
            ["blanc comme un **cachet** d'aspirine", 'branco feito papel'],
          ]),
        ],
      },
    }),
    s('grippe', 'noun', {
      definition: "maladie d'hiver avec fièvre",
      definitionPt: 'doença de inverno com febre',
      translationPt: 'gripe', english: 'flu', gender: 'f', topics: ['health'],
      examples: [
        x("La ____ a vidé l'école.", 'grippe', 'A gripe esvaziou a escola.', 'pc'),
        x("Un homme avec la ____, c'est un drame.", 'grippe', 'Um homem com gripe é um drama.'),
        x("Trois ____ en un hiver, j'abandonne.", 'grippes', 'Três gripes num inverno, eu desisto.'),
      ],
      explanation: {
        lead: '**Prendre en grippe**: pegar implicância com alguém.',
        blocks: [
          block('Implicância', 'Sem febre.', [
            ["le prof l'a pris en **grippe**", 'o professor pegou implicância com ele'],
          ]),
        ],
      },
    }),
    s('saigner', 'verb', {
      definition: 'perdre du sang',
      definitionPt: 'perder sangue',
      translationPt: 'sangrar', english: 'to bleed', topics: ['health'],
      examples: [
        x("Je ____ du nez, ce n'est rien.", 'saigne', 'Estou com o nariz sangrando, não é nada.'),
        x('Le genou a ____, puis on a repris le jeu.', 'saigné', 'O joelho sangrou, depois retomamos o jogo.', 'pc'),
        x('Ça va ____ ce soir au loto !', 'saigner', 'Vai correr sangue hoje à noite no bingo!', 'inf'),
      ],
      explanation: {
        lead: 'De **sang**, sangue. Você viu o bife **saignant** em Lyon: "sangrando".',
        blocks: [
          block('O nariz', 'O verbo pede "du".', [
            ['**saigner** du nez', 'sangrar pelo nariz'],
          ]),
        ],
      },
    }),
    s('poitrine', 'noun', {
      definition: 'partie du corps devant les poumons',
      definitionPt: 'parte do corpo na frente dos pulmões',
      translationPt: 'peito', english: 'chest', gender: 'f', topics: ['health'],
      examples: [
        x('Une douleur dans la ____ : appelez le quinze !', 'poitrine', 'Uma dor no peito: ligue para o quinze!'),
        x('Il gonfle la ____ sur la plage.', 'poitrine', 'Ele estufa o peito na praia.'),
        x('La ____ de porc grille doucement.', 'poitrine', 'A barriga de porco grelha devagar.'),
      ],
      explanation: {
        lead: 'Também é o busto. De frango é **le blanc de poulet**.',
        blocks: [
          block('No açougue', 'Peito de frango.', [
            ['un **blanc** de poulet', 'um peito de frango'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Prendre soin de soi', {
      definition: 'faire attention à sa santé et à son bien-être',
      definitionPt: 'Chapéu, água, caminhada e nenhuma má notícia.',
      translationPt: 'cuidar de si', english: 'To take care of oneself', topics: ['health'],
      example: { text: 'Mange, marche, ris : il faut prendre ____ de soi.', answer: 'soin', wrong: ['soins', 'loin', 'sein'], pt: 'Coma, ande, ria: é preciso cuidar de si.' },
      explanation: {
        lead: 'Fim de e-mail entre amigos: **prends soin de toi**.',
        blocks: [
          block('Despedida', 'Com carinho.', [
            ['prends **soin** de toi', 'cuide-se'],
          ]),
        ],
      },
    }),
    p('Avoir une santé de fer', {
      definition: 'être rarement malade',
      definitionPt: 'Oitenta e nove anos, um mergulho por dia, nenhum remédio.',
      translationPt: 'ter uma saúde de ferro', english: 'To have an iron constitution', topics: ['health'],
      example: { text: 'Colette nage en janvier, elle doit avoir une santé de ____.', answer: 'fer', wrong: ['fers', 'mer', 'verre'], pt: 'Colette nada em janeiro, ela deve ter uma saúde de ferro.' },
      explanation: {
        lead: 'Igual a nós, palavra por palavra.',
        blocks: [
          block('De ferro', 'A mão do chefe.', [
            ['une main de **fer**', 'uma mão de ferro'],
          ]),
        ],
      },
    }),
    p('Être en pleine forme', {
      definition: 'se sentir très bien physiquement',
      definitionPt: 'Dormiu nove horas, acordou cantando.',
      translationPt: 'estar em plena forma', english: 'To be in great shape', topics: ['health'],
      example: { text: 'Une semaine ici, et on peut être en pleine ____.', answer: 'forme', wrong: ['formes', 'foule', 'ferme'], pt: 'Uma semana aqui, e dá para ficar em plena forma.' },
      explanation: {
        lead: '**Forme** é o preparo do corpo. **La forme ?**: "e aí, tudo em cima?".',
        blocks: [
          block('Oi!', 'Bem informal.', [
            ['la **forme** ?', 'tudo em cima?'],
          ]),
        ],
      },
    }),
    p('Avoir une petite mine', {
      definition: "avoir l'air fatigué ou malade",
      definitionPt: 'Olheiras, bochecha branca, voz fraquinha.',
      translationPt: 'estar com cara de doente', english: 'To look peaky', topics: ['health'],
      example: { text: 'Tu travailles trop, tu commences à avoir une petite ____.', answer: 'mine', wrong: ['mines', 'mille', 'main'], pt: 'Você trabalha demais, está ficando com cara de doente.' },
      explanation: {
        lead: '**La mine** é a cara. Boa: **avoir bonne mine**. Também é a grafite do lápis.',
        blocks: [
          block('Boa cara', 'O elogio de Colette.', [
            ['tu as bonne **mine** !', 'você está com uma cara ótima!'],
          ]),
        ],
      },
    }),
    p('Attraper froid', {
      definition: "devenir malade parce qu'on n'est pas assez couvert",
      definitionPt: 'Cabelo molhado, janela aberta, vento do mar.',
      translationPt: 'pegar um resfriado', english: 'To catch a cold', topics: ['health'],
      example: { text: 'Mets une veste, tu vas attraper ____ !', answer: 'froid', wrong: ['froide', 'frais', 'fois'], pt: 'Vista uma jaqueta, você vai pegar um resfriado!' },
      explanation: {
        lead: "Os franceses culpam sempre o mesmo: **le courant d'air**, a corrente de ar.",
        blocks: [
          block('A culpada', 'Feche a janela!', [
            ["un **courant** d'air", 'uma corrente de ar'],
          ]),
        ],
      },
    }),
    p("Se faire un sang d'encre", {
      definition: 'être très inquiet',
      definitionPt: 'Meia-noite, o filho não ligou, o jantar esfriou.',
      translationPt: 'morrer de preocupação', english: 'To be worried sick', topics: ['feelings'],
      example: { text: "Appelle ta mère, elle va se faire un sang d'____.", answer: 'encre', wrong: ['ancre', 'entre', 'encres'], pt: 'Ligue para a sua mãe, ela vai morrer de preocupação.' },
      explanation: {
        lead: 'Tanta angústia que o sangue fica preto como tinta.',
        blocks: [
          block('Mais leve', 'O de todo dia.', [
            ["ne t'**inquiète** pas", 'não se preocupe'],
          ]),
        ],
      },
    }),
    p('Tomber malade', {
      definition: 'commencer à avoir une maladie',
      definitionPt: 'Domingo, ótimo. Segunda, prova. Segunda, febre.',
      translationPt: 'ficar doente', english: 'To fall ill', topics: ['health'],
      example: { text: 'Il a le don de tomber ____ le lundi.', answer: 'malade', wrong: ['malades', 'malle', 'maladie'], pt: 'Ele tem o dom de ficar doente às segundas.' },
      explanation: {
        lead: 'Eles caem doentes, caem apaixonados, caem de sono.',
        blocks: [
          block('Também se cai', 'De amor.', [
            ['**tomber** amoureux', 'apaixonar-se'],
          ]),
        ],
      },
    }),
    p('Avoir du souffle', {
      definition: 'respirer facilement pendant un effort ; aussi, oser',
      definitionPt: 'Aos oitenta, sobe a colina do castelo conversando.',
      translationPt: 'ter fôlego', english: 'To have stamina', topics: ['health'],
      example: { text: "Monter au château demande d'avoir du ____.", answer: 'souffle', wrong: ['souffles', 'souple', 'siffle'], pt: 'Subir ao castelo exige ter fôlego.' },
      explanation: {
        lead: 'Sem ele, **à bout de souffle**, o filme de Godard. No Brasil, "Acossado".',
        blocks: [
          block('Segundo fôlego', 'Do atleta e do projeto.', [
            ['un second **souffle**', 'um novo fôlego'],
          ]),
        ],
      },
    }),
    p('Prendre un bain de soleil', {
      definition: "s'allonger dehors pour se réchauffer ou bronzer",
      definitionPt: 'Cadeira azul, chapéu, livro no rosto.',
      translationPt: 'tomar banho de sol', english: 'To sunbathe', topics: ['nature', 'health'],
      example: { text: 'Entre midi et deux, on va prendre un bain de ____.', answer: 'soleil', wrong: ['sommeil', 'soleils', 'sol'], pt: 'Na hora do almoço, a gente vai tomar banho de sol.' },
      explanation: {
        lead: 'Pare antes do **coup de soleil**. A diferença são vinte minutos.',
        blocks: [
          block('De multidão', 'Do político.', [
            ['un **bain** de foule', 'um banho de multidão'],
          ]),
        ],
      },
    }),
    p('Le rire est le meilleur des remèdes', {
      definition: 'la joie fait du bien à la santé',
      definitionPt: 'O hospital inteiro ouve a piada do quarto doze.',
      translationPt: 'rir é o melhor remédio', english: 'Laughter is the best medicine', topics: ['health', 'feelings'],
      example: { text: 'Raconte encore : le ____ est le meilleur des remèdes !', answer: 'rire', wrong: ['rires', 'rive', 'cire'], pt: 'Conte de novo: rir é o melhor remédio!' },
      explanation: {
        lead: '**Le rire** nome; **rire** verbo. O remédio não pede receita.',
        blocks: [
          block('Morrer de', 'Sem ambulância.', [
            ['mourir de **rire**', 'morrer de rir'],
          ]),
        ],
      },
    }),
    p('Ménager sa monture', {
      definition: 'garder ses forces pour aller loin',
      definitionPt: 'A subida é longa. Colette anda devagar e conversa.',
      translationPt: 'ir com calma para chegar longe', english: 'To pace oneself', topics: ['actions'],
      example: { text: 'À mon âge, on apprend à ménager sa ____.', answer: 'monture', wrong: ['montures', 'montre', 'moitié'], pt: 'Na minha idade, a gente aprende a ir com calma para chegar longe.' },
      explanation: {
        lead: 'Do ditado: **qui veut voyager loin ménage sa monture**. A montaria é você.',
        blocks: [
          block('Nos óculos', 'Outra **monture**.', [
            ['la **monture** des lunettes', 'a armação dos óculos'],
          ]),
        ],
      },
    }),
    p('Mieux vaut prévenir que guérir', {
      definition: "il faut éviter le problème avant qu'il arrive",
      definitionPt: 'Guarda-sol, água, chapéu, e o remédio na bolsa.',
      translationPt: 'é melhor prevenir do que remediar', english: 'Better safe than sorry', topics: ['health'],
      example: { text: 'Mets de la crème : mieux vaut ____ que guérir.', answer: 'prévenir', wrong: ['parvenir', 'provenir', 'prévoir'], pt: 'Passe protetor: é melhor prevenir do que remediar.' },
      explanation: {
        lead: '**Prévenir** também é avisar: **préviens-moi !**, "me avise!".',
        blocks: [
          block('Avisar', 'O outro sentido.', [
            ["tu m'as **prévenu** trop tard", 'você me avisou tarde demais'],
          ]),
        ],
      },
    }),
    p('Avoir la tête qui tourne', {
      definition: 'sentir que tout bouge autour de soi',
      definitionPt: 'Sol, rosé e nenhum almoço.',
      translationPt: 'estar tonto', english: 'To feel dizzy', topics: ['health'],
      example: { text: "Assieds-toi à l'ombre si tu as la ____ qui tourne.", answer: 'tête', wrong: ['têtes', 'tante', 'fête'], pt: 'Sente-se à sombra se estiver tonto.' },
      explanation: {
        lead: "Quem gira é a cabeça, ou o mundo: **j'ai la tête qui tourne**.",
        blocks: [
          block('Vertigem', 'Lá do alto.', [
            ['avoir le **vertige**', 'ter vertigem'],
          ]),
        ],
      },
    }),
    p('Ne pas être dans son assiette', {
      definition: 'ne pas se sentir bien ce jour-là',
      definitionPt: 'Ele nem reclamou do café. Algo está errado.',
      translationPt: 'não estar muito bem', english: 'To feel under the weather', topics: ['health'],
      example: { text: 'Il ne finit pas sa socca, il ne doit pas être dans son ____.', answer: 'assiette', wrong: ['assiettes', 'cassette', 'recette'], pt: 'Ele não termina a socca, não deve estar muito bem.' },
      explanation: {
        lead: 'Aqui **assiette** é o antigo "jeito de sentar no cavalo", e não o prato.',
        blocks: [
          block('O prato', 'O de sempre.', [
            ['une **assiette** de pâtes', 'um prato de massa'],
          ]),
        ],
      },
    }),
    p('Être sur pied', {
      definition: 'être guéri et de nouveau actif',
      definitionPt: 'Segunda na cama, quinta na praia.',
      translationPt: 'estar recuperado', english: "To be back on one's feet", topics: ['health'],
      example: { text: 'Avec ce sirop, vous allez vite être sur ____.', answer: 'pied', wrong: ['pieds', 'lit', 'plage'], pt: 'Com este xarope, o senhor logo vai estar recuperado.' },
      explanation: {
        lead: 'Também serve para criar algo: **mettre sur pied un projet**.',
        blocks: [
          block('Criar', 'Do zero.', [
            ['mettre un projet sur **pied**', 'montar um projeto'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('nice-meduse', 'La méduse et le vinaigre', {
      cefr: 'B2',
      summaryPt: 'Na praia: uma queimadura, três receitas de avó e um salva-vidas',
      topics: ['health', 'nature'],
      dialogue: {
        scene: 'Une petite baignade, un grand cri. Un maître-nageur arrive en courant.',
        scenePt: 'Um banhinho de mar, um grito enorme. Um salva-vidas chega correndo.',
        partner: { name: 'Bruno, maître-nageur', icon: '🏐' },
        turns: [
          { speaker: 'them', text: "Qu'est-ce qui se passe ? Vous êtes blessé ?", pt: 'O que aconteceu? Está ferido?' },
          { speaker: 'you', text: "Une ____ ! Tout le monde dehors ! Elle m'a eu au pied.", answer: 'méduse', wrong: ['méduses', 'messe', 'meule'], pt: 'Uma água-viva! Todo mundo para fora! Ela me pegou no pé.' },
          { speaker: 'them', text: "Asseyez-vous. Montrez-moi. Ah oui, c'est rouge.", pt: 'Sente-se. Me mostre. Ah, sim, está vermelho.' },
          { speaker: 'you', text: 'Ça brûle ! Je vais mourir ?', pt: 'Está ardendo! Eu vou morrer?', wrong: ['Ça brûles ! Je vais mourir ?', 'Ça brûle ! Je vais mort ?', 'Ça brûle ! Je vas mourir ?'] },
          { speaker: 'them', text: "Un jour, oui. Pas aujourd'hui. De l'eau de mer, d'abord.", pt: 'Um dia, sim. Hoje, não. Primeiro, água do mar.' },
          { speaker: 'you', text: "On a appelé une ____ pour une méduse. J'exagère un peu ?", answer: 'ambulance', wrong: ['ambulances', 'ambiance', 'amande'], pt: 'Chamaram uma ambulância por causa de uma água-viva. Estou exagerando um pouco?' },
          { speaker: 'them', text: "Une dame l'a fait hier. Pour un galet.", pt: 'Uma senhora fez isso ontem. Por causa de um seixo.' },
          { speaker: 'you', text: 'Une autre dame me dit : du vinaigre !', pt: 'Outra senhora está me dizendo: vinagre!', wrong: ['Une autre dame dit me : du vinaigre !', 'Un autre dame me dit : du vinaigre !', 'Une autre dame me dire : du vinaigre !'] },
          { speaker: 'them', text: 'Et la troisième dira du sable chaud. Vous êtes à Nice.', pt: 'E a terceira vai dizer areia quente. Você está em Nice.' },
          { speaker: 'you', text: 'Une ____ brûlante, du poivre, et la mer. Ça, ça me guérirait.', answer: 'socca', wrong: ['soccas', 'souci', 'soldat'], pt: 'Uma socca pelando, pimenta e o mar. Isso sim me curaria.' },
          { speaker: 'them', text: 'Voilà, vous allez mieux ! On met de la crème.', pt: 'Pronto, você está melhor! Vamos passar pomada.' },
          { speaker: 'you', text: "Je suis ____, ce n'était qu'un rêve. Merci, Bruno !", answer: 'soulagé', wrong: ['soulagez', 'soulagions', 'soulagent'], pt: 'Estou aliviado, foi só um sonho. Obrigado, Bruno!' },
          { speaker: 'them', text: 'Un rêve ? Non, la méduse était bien vraie !', pt: 'Um sonho? Não, a água-viva era de verdade!' },
          { speaker: 'you', text: 'Je peux me baigner encore ?', pt: 'Posso entrar na água de novo?', wrong: ['Je peux me baigne encore ?', 'Je peut me baigner encore ?', 'Je me peux baigner encore ?'] },
          { speaker: 'them', text: "Demain. Aujourd'hui, chaise bleue et chapeau.", pt: 'Amanhã. Hoje, cadeira azul e chapéu.' },
          { speaker: 'you', text: 'Mets de la crème : mieux vaut ____ que guérir.', answer: 'prévenir', wrong: ['parvenir', 'provenir', 'prévoir'], pt: 'Passe protetor: é melhor prevenir do que remediar.' },
          { speaker: 'them', text: 'Et la prochaine fois, regardez le drapeau.', pt: 'E da próxima vez, olhe a bandeira.' },
          { speaker: 'you', text: 'Il était vert ! La ____ pique les yeux.', answer: 'crème solaire', wrong: ['crèmes solaires', 'crevette', 'croisière'], pt: 'Estava verde! O protetor solar arde nos olhos.' },
          { speaker: 'them', text: 'Elle vous a prescrit ça, Madame Colette ? Je le savais.', pt: 'Foi a Madame Colette que receitou isso? Eu sabia.' },
          { speaker: 'you', text: "Elle m'attend. Colette donne des ____ sur la plage.", answer: 'consultations', wrong: ['consultation', 'constitutions', 'constructions'], pt: 'Ela está me esperando. Colette dá consultas na praia.' },
          { speaker: 'them', text: "Alors, courage. La méduse, à côté, c'était facile.", pt: 'Então, força. Perto disso, a água-viva foi moleza.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Madame Colette croit que le soleil et la conversation remplacent les médecins. Toi, tu es plus prudent.',
      scenePt: 'Madame Colette acha que o sol e a conversa substituem os médicos. Você é mais prudente.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Assieds-toi, la bleue de gauche. Tire la langue. Hmm. Trop de travail.', pt: 'Sente-se, na azul da esquerda. Mostre a língua. Hum. Trabalho demais.' },
        { speaker: 'you', text: "Vous n'êtes pas médecin, madame Colette !", pt: 'A senhora não é médica, madame Colette!', wrong: ["Vous n'êtes pas médecine, madame Colette !", "Vous n'avez pas médecin, madame Colette !", 'Vous êtes ne pas médecin, madame Colette !'] },
        { speaker: 'them', text: "Depuis 1968, personne ne s'est plaint. Ton ordonnance ?", pt: 'Desde 1968, ninguém reclamou. A sua receita?' },
        { speaker: 'you', text: "L'____ dit : mer, socca, sieste. Je la connais déjà !", answer: 'ordonnance', wrong: ['ordonnances', 'orange', 'ordre'], pt: 'A receita diz: mar, socca, soneca. Eu já conheço!' },
        { speaker: 'them', text: 'Tu vois, tu guéris. Les médecins donnent des pilules, moi des chaises.', pt: 'Está vendo, você está sarando. Os médicos dão pílulas; eu, cadeiras.' },
        { speaker: 'you', text: 'Une chaise ne remplace pas un vaccin.', pt: 'Uma cadeira não substitui uma vacina.', wrong: ['Une chaise ne remplace pas une vaccin.', 'Une chaise ne remplaces pas un vaccin.', 'Une chaise ne remplace pas de vaccin.'] },
        { speaker: 'them', text: 'Les vaccins, je les ai tous. Je suis folle, pas idiote.', pt: 'Vacinas eu tenho todas. Sou louca, não idiota.' },
        { speaker: 'you', text: 'Colette nage en janvier, elle doit avoir une santé de ____.', answer: 'fer', wrong: ['fers', 'mer', 'verre'], pt: 'Colette nada em janeiro, ela deve ter uma saúde de ferro.' },
        { speaker: 'them', text: 'Le bain de janvier ! Trois minutes. Et je crie en niçois.', pt: 'O banho de janeiro! Três minutos. E grito em niçois.' },
        { speaker: 'you', text: "Mais si quelqu'un a mal à la poitrine ?", pt: 'Mas e se alguém estiver com dor no peito?', wrong: ["Mais si quelqu'un est mal à la poitrine ?", "Mais si quelqu'un a mal au poitrine ?", "Mais si quelqu'un avoir mal à la poitrine ?"] },
        { speaker: 'them', text: 'Là, je ne parle plus : je téléphone. Au quinze.', pt: 'Aí eu paro de falar: eu ligo. Para o quinze.' },
        { speaker: 'you', text: 'Une ____ me conseille du miel. Et vous, vous y allez ?', answer: 'pharmacienne', wrong: ['pharmacien', 'pharaons', 'phrases'], pt: 'Uma farmacêutica me aconselha mel. E a senhora, vai lá?' },
        { speaker: 'them', text: 'Chaque mardi ! Il est veuf et il aime les cartes.', pt: 'Toda terça! Ele é viúvo e gosta de baralho.' },
        { speaker: 'you', text: 'Alors, vous soignez surtout la solitude...', pt: 'Então a senhora trata principalmente a solidão...', wrong: ['Alors, vous soigner surtout la solitude...', 'Alors, vous soignez surtout le solitude...', 'Alors, vous soignez partout la solitude...'] },
        { speaker: 'them', text: 'Exactement ! On soigne la grippe avec des pilules, la solitude avec des chaises.', pt: 'Exatamente! Gripe se trata com pílula; solidão, com cadeira.' },
        { speaker: 'you', text: 'Une ____ face à la mer, je signe ! Une chaise ET un médecin.', answer: 'convalescence', wrong: ['convalescences', 'conscience', 'conséquence'], pt: 'Uma convalescença de frente para o mar, eu topo! Uma cadeira E um médico.' },
        { speaker: 'them', text: "Accordé. Mais la chaise d'abord : le médecin a trois mois d'attente.", pt: 'Aceito. Mas primeiro a cadeira: o médico tem três meses de espera.' },
        { speaker: 'you', text: 'Raconte encore : le ____ est le meilleur des remèdes !', answer: 'rire', wrong: ['rires', 'rive', 'cire'], pt: 'Conte de novo: rir é o melhor remédio!' },
        { speaker: 'them', text: 'Et ta journée de demain ? Du travail, encore ?', pt: 'E o seu dia de amanhã? Trabalho, de novo?' },
        { speaker: 'you', text: 'Non. Une ____ par jour, dit Colette.', answer: 'promenade', wrong: ['promenades', 'promesse', 'présence'], pt: 'Não. Um passeio por dia, diz Colette.' },
        { speaker: 'them', text: 'Voilà ta première phrase niçoise. Demain, même chaise.', pt: 'Essa é a sua primeira frase de Nice. Amanhã, a mesma cadeira.' },
      ],
    },
    {
      scene: "Un ami de Colette refuse d'aller à l'hôpital pour sa hanche. Elle te demande de le convaincre.",
      scenePt: 'Um amigo de Colette se recusa a ir ao hospital por causa do quadril. Ela pede que você o convença.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Marcel boite depuis Noël, et il dit que tout va bien.', pt: 'Marcel está mancando desde o Natal e diz que está tudo bem.' },
        { speaker: 'you', text: 'Marcel, où avez-vous mal ?', pt: 'Marcel, onde dói?', wrong: ['Marcel, où êtes-vous mal ?', 'Marcel, ou avez-vous mal ?', 'Marcel, où avez-vous le mal de ?'] },
        { speaker: 'them', text: 'Il dit : « Nulle part. Enfin, partout. »', pt: 'Ele diz: "Em lugar nenhum. Quer dizer, em todo lugar."' },
        { speaker: 'you', text: 'Elle danse avec une ____ toute neuve. Ma voisine, je vous le jure.', answer: 'hanche', wrong: ['hanches', 'hache', 'haine'], pt: 'Ela dança com um quadril novinho. A minha vizinha, eu juro.' },
        { speaker: 'them', text: 'Il demande quel âge elle a.', pt: 'Ele está perguntando a idade dela.' },
        { speaker: 'you', text: 'Quatre-vingt-quatre ans, et elle danse le jeudi !', pt: 'Oitenta e quatro anos, e ela dança às quintas!', wrong: ['Quatre-vingt-quatre an, et elle danse le jeudi !', 'Quatre-vingts-quatre ans, et elle danse la jeudi !', 'Quatre-vingt-quatre ans, et elle danses le jeudi !'] },
        { speaker: 'them', text: 'Son œil brille. Mais il a peur du chirurgien.', pt: 'O olho dele brilhou. Mas ele tem medo do cirurgião.' },
        { speaker: 'you', text: "Une ____ aux mains très calmes. On me l'a dit.", answer: 'chirurgienne', wrong: ['chirurgien', 'chrétiens', 'chiens'], pt: 'Uma cirurgiã de mãos muito calmas. Foi o que me disseram.' },
        { speaker: 'them', text: "Il demande si on mange bien, à l'hôpital.", pt: 'Ele está perguntando se a comida do hospital é boa.' },
        { speaker: 'you', text: 'Non. Mais madame Colette vous apportera des soccas.', pt: 'Não. Mas a madame Colette vai levar soccas para o senhor.', wrong: ['Non. Mais madame Colette vous apporteras des soccas.', 'Non. Mais madame Colette apportera vous des soccas.', 'Non. Mais madame Colette vous apportera de soccas.'] },
        { speaker: 'them', text: 'Moi ?! Bon. Une par jour. Avec du poivre.', pt: 'Eu?! Bom. Uma por dia. Com pimenta.' },
        { speaker: 'you', text: "L'____ a duré vingt minutes. Pour son mari !", answer: 'opération', wrong: ['opérations', 'oppression', 'opposition'], pt: 'A cirurgia durou vinte minutos. A do marido dela!' },
        { speaker: 'them', text: "Vingt minutes ? Il croyait qu'on y restait un mois.", pt: 'Vinte minutos? Ele achava que a gente ficava um mês.' },
        { speaker: 'you', text: 'Avec ce sirop, vous allez vite être sur ____.', answer: 'pied', wrong: ['pieds', 'lit', 'plage'], pt: 'Com este xarope, o senhor logo vai estar recuperado.' },
        { speaker: 'them', text: 'Quel sirop ? Il se lève... Il cherche son chapeau !', pt: 'Que xarope? Ele está se levantando... Está procurando o chapéu!' },
        { speaker: 'you', text: 'On vous accompagne. En bus jaune !', pt: 'Nós acompanhamos o senhor. De ônibus amarelo!', wrong: ['On vous accompagnes. En bus jaune !', 'On accompagne vous. En bus jaune !', 'On vous accompagnent. En bus jaune !'] },
        { speaker: 'them', text: "Il veut savoir si l'infirmière est jolie.", pt: 'Ele quer saber se a enfermeira é bonita.' },
        { speaker: 'you', text: 'Une ____ chante du Piaf la nuit. À vous de voir !', answer: 'infirmière', wrong: ['infirmier', 'intérieurs', 'informations'], pt: 'Uma enfermeira canta Piaf à noite. O senhor que veja!' },
        { speaker: 'them', text: 'Il met son manteau. Il hésite encore...', pt: 'Ele está vestindo o casaco. Ainda hesita...' },
        { speaker: 'you', text: "L'____ du genou grince. Il faut la réparer, Marcel.", answer: 'articulation', wrong: ['articulations', 'arrestation', 'article'], pt: 'A articulação do joelho range. Precisa consertar, Marcel.' },
        { speaker: 'them', text: 'Il court ! Enfin, il boite plus vite. Tu as ton diplôme.', pt: 'Ele está correndo! Quer dizer, mancando mais rápido. Você ganhou o diploma.' },
      ],
    },
  ],
}
