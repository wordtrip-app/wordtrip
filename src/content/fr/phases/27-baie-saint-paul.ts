import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 27: Baie-Saint-Paul. The village of artists: galleries, paint, inspiration and opinions
// about art.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:03'].boss

export const phase27: Phase = {
  id: 'fr:b1:03',
  number: 27,
  cefr: 'B1',
  city: 'Baie-Saint-Paul',
  region: 'Canadá',
  arrival: 'Uma vila com mais galerias que padarias. Os quadros estão tortos, a tinta ainda está fresca e todo mundo tem uma opinião.',
  senses: [
    s('sculpter', 'verb', {
      definition: 'donner une forme à la pierre ou au bois',
      definitionPt: 'dar uma forma à pedra ou à madeira',
      translationPt: 'esculpir', english: 'to sculpt', topics: ['actions', 'hobbies'],
      examples: [
        x('Il ____ des ours dans le bois.', 'sculpte', 'Ele esculpe ursos na madeira.'),
        x('Elle a ____ cette statue en un mois.', 'sculpté', 'Ela esculpiu esta estátua em um mês.', 'pc'),
        x("J'aimerais ____ la glace.", 'sculpter', 'Eu gostaria de esculpir o gelo.', 'inf'),
      ],
      explanation: {
        lead: '**Sculpter** é "esculpir". O "p" não se diz: "skul-tê".',
        blocks: [
          block('O "p" mudo', 'O mesmo silêncio em outras palavras.', [
            ['com**p**ter', 'contar'],
            ['le ba**p**tême', 'o batismo'],
          ]),
        ],
      },
    }),
    s('encadrer', 'verb', {
      definition: 'mettre une image dans un cadre',
      definitionPt: 'pôr uma imagem numa moldura',
      translationPt: 'emoldurar, enquadrar', english: 'to frame', topics: ['actions', 'home'],
      examples: [
        x('On ____ les photos de famille.', 'encadre', 'A gente emoldura as fotos de família.'),
        x('Tu devrais ____ ce dessin.', 'encadrer', 'Você deveria emoldurar este desenho.', 'inf'),
        x('Elle a ____ sa première toile.', 'encadré', 'Ela emoldurou a sua primeira tela.', 'pc'),
      ],
      explanation: {
        lead: '**Encadrer** é pôr num **cadre**. No trabalho, é orientar uma equipe.',
        blocks: [
          block('Não suportar alguém', 'Gíria divertida: nem numa moldura.', [
            ["je ne peux pas l'**encadrer**", 'não suporto ele'],
          ]),
        ],
      },
    }),
    s('photographier', 'verb', {
      definition: 'prendre une image avec un appareil',
      definitionPt: 'tirar uma imagem com um aparelho',
      translationPt: 'fotografar', english: 'to photograph', topics: ['actions', 'hobbies'],
      examples: [
        x('Je ____ les portes des maisons.', 'photographie', 'Eu fotografo as portas das casas.'),
        x('On ne peut pas ____ ici.', 'photographier', 'Não se pode fotografar aqui.', 'inf'),
        x('Elle ____ son mari chaque matin.', 'photographiait', 'Ela fotografava o marido toda manhã.', 'im'),
      ],
      explanation: {
        lead: '**Photographier** existe, mas na conversa se diz **prendre en photo**.',
        blocks: [
          block('Mais comum', 'O jeito do dia a dia.', [
            ['**prendre** une photo', 'tirar uma foto'],
          ]),
        ],
      },
    }),
    s('exposer', 'verb', {
      definition: 'montrer des tableaux au public',
      definitionPt: 'mostrar quadros ao público',
      translationPt: 'expor', english: 'to exhibit', topics: ['actions', 'work'],
      examples: [
        x('Elle ____ à Montréal cet été.', 'expose', 'Ela expõe em Montreal neste verão.'),
        x('Il a ____ vingt photos.', 'exposé', 'Ele expôs vinte fotos.', 'pc'),
        x("Je rêve d'____ ici un jour.", 'exposer', 'Sonho em expor aqui um dia.', 'inf'),
      ],
      explanation: {
        lead: '**Exposer** é "expor". O "s" entre vogais soa "z".',
        blocks: [
          block('Estar exposto a', 'Também ao sol.', [
            ['**exposé** au soleil', 'exposto ao sol'],
          ]),
        ],
      },
    }),
    s('inspirer', 'verb', {
      definition: 'donner des idées à un artiste',
      definitionPt: 'dar ideias a um artista',
      translationPt: 'inspirar', english: 'to inspire', topics: ['feelings', 'actions'],
      examples: [
        x("Ce paysage m'____.", 'inspire', 'Esta paisagem me inspira.'),
        x('Le fleuve a ____ beaucoup de peintres.', 'inspiré', 'O rio inspirou muitos pintores.', 'pc'),
        x('____, puis soufflez.', 'Inspirez', 'Inspire, depois solte o ar.', 'i'),
      ],
      explanation: {
        lead: '**Inspirer** é ter ideia e também puxar o ar, como em português.',
        blocks: [
          block('Isso não me anima', 'Uso irônico.', [
            ["ça ne m'**inspire** pas", 'isso não me anima'],
          ]),
        ],
      },
    }),
    s('imiter', 'verb', {
      definition: "faire comme quelqu'un",
      definitionPt: 'fazer como alguém',
      translationPt: 'imitar', english: 'to imitate', topics: ['actions'],
      synonyms: { copier: 'copiar' },
      examples: [
        x('Il ____ la voix du président.', 'imite', 'Ele imita a voz do presidente.'),
        x('Les enfants nous ____.', 'imitent', 'As crianças nos imitam.'),
        x("Tout le monde a essayé d'____ Picasso.", 'imiter', 'Todo mundo tentou imitar Picasso.', 'inf'),
      ],
      explanation: {
        lead: '**Imiter** é "imitar". O imitador é **un imitateur**.',
        blocks: [
          block('Quem imita', 'A profissão do humorista.', [
            ['un **imitateur**', 'um imitador'],
          ]),
        ],
      },
    }),
    s('apprécier', 'verb', {
      definition: 'aimer une chose et voir sa valeur',
      definitionPt: 'gostar de uma coisa e ver o seu valor',
      translationPt: 'apreciar, gostar de', english: 'to appreciate', topics: ['feelings'],
      synonyms: { aimer: 'gostar' },
      examples: [
        x("J'____ beaucoup votre aide.", 'apprécie', 'Agradeço muito a sua ajuda.'),
        x("Elle n'a pas ____ ma blague.", 'apprécié', 'Ela não gostou da minha piada.', 'pc'),
        x('On ____ le calme du village.', 'apprécie', 'A gente gosta da calma da vila.'),
      ],
      explanation: {
        lead: '**Apprécier** é gostar com respeito. Para pessoas, é mais frio que **aimer**.',
        blocks: [
          block('A escada do gostar', 'Do morno ao quente.', [
            ["je l'**apprécie**", 'eu gosto dele, o respeito'],
            ["je l'**aime bien**", 'eu gosto dele'],
            ["je l'**aime**", 'eu o amo'],
          ]),
        ],
      },
    }),
    s('exprimer', 'verb', {
      definition: "dire ou montrer ce qu'on sent",
      definitionPt: 'dizer ou mostrar o que se sente',
      translationPt: 'expressar', english: 'to express', topics: ['communication', 'feelings'],
      examples: [
        x('Ses tableaux ____ la joie.', 'expriment', 'Os quadros dela expressam alegria.'),
        x("J'ai du mal à m'____ en français.", 'exprimer', 'Tenho dificuldade para me expressar em francês.', 'inf'),
        x('Il a ____ son désaccord.', 'exprimé', 'Ele expressou a sua discordância.', 'pc'),
      ],
      explanation: {
        lead: '**Exprimer** é "exprimir", expressar. Espremer uma laranja é **presser**.',
        blocks: [
          block('Exprimir e espremer', 'O português confunde; o francês separa.', [
            ['**exprimer** une idée', 'expressar uma ideia'],
            ['**presser** un citron', 'espremer um limão'],
          ]),
        ],
      },
    }),
    s('tracer', 'verb', {
      definition: 'dessiner une ligne',
      definitionPt: 'desenhar uma linha',
      translationPt: 'traçar', english: 'to trace, to draw', topics: ['actions'],
      examples: [
        x('____ un cercle au crayon.', 'Tracez', 'Trace um círculo a lápis.', 'i'),
        x('Il ____ la route sur la carte.', 'trace', 'Ele traça o caminho no mapa.'),
        x('Elle a ____ une ligne parfaite.', 'tracé', 'Ela traçou uma linha perfeita.', 'pc'),
      ],
      explanation: {
        lead: '**Tracer** é "traçar". Na gíria, é ir embora voando.',
        blocks: [
          block('Gíria', 'Quem corre "traça" a estrada.', [
            ['allez, je **trace** !', 'bom, vou nessa!'],
          ]),
        ],
      },
    }),
    s('effacer', 'verb', {
      definition: 'faire disparaître un dessin ou un mot',
      definitionPt: 'fazer sumir um desenho ou uma palavra',
      translationPt: 'apagar', english: 'to erase', topics: ['actions'],
      synonyms: { écrire: 'escrever' },
      examples: [
        x('____ tout et recommence.', 'Efface', 'Apague tudo e recomece.', 'i'),
        x("J'ai ____ ton message sans le lire.", 'effacé', 'Apaguei a sua mensagem sem ler.', 'pc'),
        x('La pluie ____ la craie.', 'effacera', 'A chuva vai apagar o giz.', 'f'),
      ],
      explanation: {
        lead: '**Effacer** é apagar o que está escrito. Apagar a luz é **éteindre**.',
        blocks: [
          block('Apagar: dois verbos', 'Texto ou luz.', [
            ['**effacer** un message', 'apagar uma mensagem'],
            ['**éteindre** la lumière', 'apagar a luz'],
          ]),
        ],
      },
    }),
    s('décorer', 'verb', {
      definition: 'rendre un lieu plus beau',
      definitionPt: 'deixar um lugar mais bonito',
      translationPt: 'decorar, enfeitar', english: 'to decorate', topics: ['actions', 'home'],
      examples: [
        x('On ____ le sapin ce soir.', 'décore', 'Vamos enfeitar o pinheiro hoje à noite.'),
        x('Elle a ____ sa chambre en bleu.', 'décoré', 'Ela decorou o quarto de azul.', 'pc'),
        x('Ils veulent ____ la galerie.', 'décorer', 'Eles querem decorar a galeria.', 'inf'),
      ],
      explanation: {
        lead: '**Décorer** é enfeitar. Decorar um texto é **apprendre par cœur**.',
        blocks: [
          block('Decorar: dois sentidos', 'O francês não mistura.', [
            ['**décorer** un gâteau', 'decorar um bolo'],
            ['**apprendre** par cœur', 'decorar um texto'],
          ]),
        ],
      },
    }),
    s('copier', 'verb', {
      definition: 'refaire la même chose',
      definitionPt: 'refazer a mesma coisa',
      translationPt: 'copiar', english: 'to copy', topics: ['actions'],
      synonyms: { imiter: 'imitar' },
      examples: [
        x('Il a ____ un tableau célèbre.', 'copié', 'Ele copiou um quadro famoso.', 'pc'),
        x('Ne ____ pas sur ton voisin !', 'copie', 'Não copie do seu vizinho!', 'i'),
        x('Je ____ la recette dans mon cahier.', 'copie', 'Eu copio a receita no meu caderno.'),
      ],
      explanation: {
        lead: '**Copier** é "copiar". Colar na prova também é **copier**.',
        blocks: [
          block('Ctrl+C, Ctrl+V', 'Igual no computador.', [
            ['**copier-coller**', 'copiar e colar'],
          ]),
        ],
      },
    }),
    s('critiquer', 'verb', {
      definition: 'dire ce qui est mauvais dans une chose',
      definitionPt: 'dizer o que há de ruim numa coisa',
      translationPt: 'criticar', english: 'to criticize', topics: ['communication'],
      antonym: ['féliciter', 'parabenizar'],
      examples: [
        x('Arrête de tout ____ !', 'critiquer', 'Pare de criticar tudo!', 'inf'),
        x("Le journal ____ l'exposition.", 'critique', 'O jornal critica a exposição.'),
        x('Elle a ____ mes couleurs.', 'critiqué', 'Ela criticou as minhas cores.', 'pc'),
      ],
      explanation: {
        lead: '**Critiquer** é "criticar". O "qu" mantém o som de "k".',
        blocks: [
          block('Quem critica', 'O mesmo nome para a pessoa e para o texto.', [
            ["un **critique** d'art", 'um crítico de arte'],
            ['une **critique** dure', 'uma crítica dura'],
          ]),
        ],
      },
    }),
    s('particulièrement', 'adverb', {
      definition: 'plus que les autres',
      definitionPt: 'mais do que os outros',
      translationPt: 'especialmente', english: 'particularly', topics: ['descriptions'],
      synonyms: { surtout: 'sobretudo' },
      examples: [
        x("J'aime ____ ce tableau.", 'particulièrement', 'Gosto especialmente deste quadro.', 'p', { wrong: ['rarement', 'rapidement', 'à peine'] }),
        x('Il fait ____ froid ce matin.', 'particulièrement', 'Está especialmente frio esta manhã.', 'p', { wrong: ['lentement', 'rarement', 'bientôt'] }),
        x('Rien de ____ nouveau.', 'particulièrement', 'Nada de especialmente novo.', 'p', { wrong: ['lentement', 'rapidement', 'rarement'] }),
      ],
      explanation: {
        lead: '**Particulièrement** é "em especial". É comprido, mas o som é regular.',
        blocks: [
          block('En particulier', 'A versão curta.', [
            ["j'aime tout, **en particulier** le bleu", 'gosto de tudo, em especial do azul', 'ʒɛm tu ɑ̃ paʁtikylje lə blø'],
          ]),
        ],
      },
    }),
    s('sincèrement', 'adverb', {
      definition: 'en disant la vérité du cœur',
      definitionPt: 'dizendo a verdade do coração',
      translationPt: 'sinceramente', english: 'sincerely', topics: ['communication', 'feelings'],
      examples: [
        x("____, je n'aime pas ce tableau.", 'Sincèrement', 'Sinceramente, eu não gosto deste quadro.', 'p', { wrong: ['Lentement', 'Rarement', 'Autrefois'] }),
        x('Je vous remercie ____.', 'sincèrement', 'Eu lhe agradeço sinceramente.', 'p', { wrong: ['rarement', 'ailleurs', 'dehors'] }),
        x('Il a répondu ____.', 'sincèrement', 'Ele respondeu com sinceridade.', 'pc', { wrong: ['bientôt', 'ailleurs', 'également'] }),
      ],
      explanation: {
        lead: '**Sincèrement** abre a opinião honesta. Também fecha cartas.',
        blocks: [
          block('Para ser sincero', 'Outros inícios.', [
            ['**franchement**, non', 'francamente, não'],
            ['pour être **honnête**', 'para ser honesto'],
          ]),
        ],
      },
    }),
    s('également', 'adverb', {
      definition: 'aussi, dans un style plus formel',
      definitionPt: 'também, num estilo mais formal',
      translationPt: 'igualmente, também', english: 'also, equally', topics: ['communication'],
      synonyms: { aussi: 'também' },
      examples: [
        x('Elle peint et elle écrit ____.', 'également', 'Ela pinta e também escreve.', 'p', { wrong: ['autrefois', 'lentement', 'à peine'] }),
        x('Nous vendons ____ des affiches.', 'également', 'Nós vendemos cartazes também.', 'p', { wrong: ['à peine', 'lentement', 'autrefois'] }),
        x('Partagez le gâteau ____.', 'également', 'Dividam o bolo igualmente.', 'i', { wrong: ['autrefois', 'bientôt', 'particulièrement'] }),
      ],
      explanation: {
        lead: '**Également** é o "também" de placa, e-mail e notícia. Na fala, **aussi**.',
        blocks: [
          block('Resposta educada', 'A quem deseja um bom dia.', [
            ['vous **également** !', 'igualmente!'],
          ]),
        ],
      },
    }),
    s('atelier', 'noun', {
      definition: 'lieu où un artiste ou un artisan travaille',
      definitionPt: 'lugar onde um artista ou artesão trabalha',
      translationPt: 'ateliê, oficina', english: 'studio, workshop', gender: 'm', topics: ['places', 'work'],
      examples: [
        x('Son ____ sent la peinture.', 'atelier', 'O ateliê dela cheira a tinta.'),
        x('Je suis un ____ de dessin.', 'atelier', 'Eu faço uma oficina de desenho.'),
        x('Les ____ sont ouverts au public.', 'ateliers', 'Os ateliês estão abertos ao público.'),
      ],
      explanation: {
        lead: '**Atelier** foi para o português inteiro. É o ateliê e também a oficina, a aula prática.',
        blocks: [
          block('Curso prático', 'O sentido moderno.', [
            ['un **atelier** de cuisine', 'uma oficina de culinária'],
          ]),
        ],
      },
    }),
    s('peintre', 'noun', {
      definition: 'artiste qui fait des tableaux',
      definitionPt: 'artista que faz quadros',
      translationPt: 'pintor', english: 'painter', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Ce ____ travaille la nuit.', 'peintre', 'Este pintor trabalha à noite.'),
        x('Mon voisin est ____ en bâtiment.', 'peintre', 'O meu vizinho é pintor de paredes.'),
        x('Les ____ aiment cette lumière.', 'peintres', 'Os pintores gostam desta luz.'),
      ],
      explanation: {
        lead: '**Peintre** é o artista e também o de parede.',
        blocks: [
          block('Três da família', 'O mesmo "ein" nasal.', [
            ['**peindre**, la **peinture**, un **peintre**', 'pintar, a pintura, um pintor'],
          ]),
        ],
      },
    }),
    s('toile', 'noun', {
      definition: 'tissu sur lequel on peint ; aussi, le tableau',
      definitionPt: 'tecido sobre o qual se pinta; também, o quadro',
      translationPt: 'tela', english: 'canvas', gender: 'f', topics: ['hobbies'],
      examples: [
        x('La ____ est encore blanche.', 'toile', 'A tela ainda está branca.'),
        x('Il a brûlé trois de ses ____.', 'toiles', 'Ele queimou três das suas telas.', 'pc'),
        x('Une ____ de ce peintre coûte une fortune.', 'toile', 'Uma tela deste pintor custa uma fortuna.'),
      ],
      explanation: {
        lead: "**Toile** é a tela de pintura. A do celular é **l'écran**.",
        blocks: [
          block('Teia', 'A tela da aranha.', [
            ["une **toile** d'araignée", 'uma teia de aranha'],
          ]),
        ],
      },
    }),
    s('pinceau', 'noun', {
      definition: 'outil avec des poils pour peindre',
      definitionPt: 'ferramenta com pelos para pintar',
      translationPt: 'pincel', english: 'paintbrush', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Lave tes ____ !', 'pinceaux', 'Lave os seus pincéis!', 'i'),
        x('Le ____ a laissé un poil.', 'pinceau', 'O pincel deixou um pelo.', 'pc'),
        x('Il me faut un ____ plus fin.', 'pinceau', 'Preciso de um pincel mais fino.'),
      ],
      explanation: {
        lead: '**-eau** no singular, **-eaux** no plural, com o mesmo som "ô".',
        blocks: [
          block('-eau = -el', 'Troque o final.', [
            ['un châ**teau**, un pin**ceau**', 'um cast**elo**, um pinc**el**'],
          ]),
        ],
      },
    }),
    s('cadre', 'noun', {
      definition: "bois ou métal autour d'un tableau",
      definitionPt: 'madeira ou metal em volta de um quadro',
      translationPt: 'moldura, quadro', english: 'frame', gender: 'm', topics: ['home', 'hobbies'],
      examples: [
        x('Le ____ est plus cher que le tableau.', 'cadre', 'A moldura é mais cara que o quadro.'),
        x('On vit dans un beau ____.', 'cadre', 'A gente vive num belo cenário.'),
        x('Ces ____ sont tous tordus.', 'cadres', 'Estas molduras estão todas tortas.'),
      ],
      explanation: {
        lead: '**Cadre** é a moldura. No trabalho, **un cadre** é um executivo.',
        blocks: [
          block('Quadro: duas palavras', 'A pintura e a borda dela.', [
            ['un **tableau**', 'um quadro'],
            ['un **cadre**', 'uma moldura'],
          ]),
        ],
      },
    }),
    s('galerie', 'noun', {
      definition: "lieu où l'on montre et vend des tableaux",
      definitionPt: 'lugar onde se mostram e vendem quadros',
      translationPt: 'galeria', english: 'gallery', gender: 'f', topics: ['places', 'hobbies'],
      examples: [
        x('La ____ ouvre à dix heures.', 'galerie', 'A galeria abre às dez.'),
        x('Il y a une ____ à chaque coin de rue.', 'galerie', 'Tem uma galeria em cada esquina.'),
        x("Ces ____ vendent de l'art local.", 'galeries', 'Estas galerias vendem arte local.'),
      ],
      explanation: {
        lead: '**Galerie** é "galeria": arte, loja ou túnel.',
        blocks: [
          block('O maior endereço', 'Loja famosa de Paris.', [
            ['les **Galeries** Lafayette', 'as Galerias Lafayette'],
          ]),
        ],
      },
    }),
    s('modèle', 'noun', {
      definition: "personne qu'on peint ; aussi, exemple à suivre",
      definitionPt: 'pessoa que se pinta; também, exemplo a seguir',
      translationPt: 'modelo', english: 'model', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x('Le ____ ne doit pas bouger.', 'modèle', 'O modelo não pode se mexer.'),
        x('Ma mère est mon ____.', 'modèle', 'A minha mãe é o meu modelo.'),
        x('Ils ont changé les ____ cette année.', 'modèles', 'Eles mudaram os modelos este ano.', 'pc'),
      ],
      explanation: {
        lead: '**Modèle** é masculino mesmo para uma mulher. A de passarela é **un mannequin**.',
        blocks: [
          block('Manequim', 'O francês usa para gente viva.', [
            ['elle est **mannequin**', 'ela é modelo de passarela'],
          ]),
        ],
      },
    }),
    s('sculpture', 'noun', {
      definition: "objet d'art en pierre, en bois ou en métal",
      definitionPt: 'objeto de arte em pedra, madeira ou metal',
      translationPt: 'escultura', english: 'sculpture', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Cette ____ pèse une tonne.', 'sculpture', 'Esta escultura pesa uma tonelada.'),
        x('Il fait des ____ de glace.', 'sculptures', 'Ele faz esculturas de gelo.'),
        x('La ____ demande de la force.', 'sculpture', 'A escultura exige força.'),
      ],
      explanation: {
        lead: '**Sculpture**: o "p" é mudo, como em **sculpter**.',
        blocks: [
          block('Quem faz', 'O artista.', [
            ['un **sculpteur**', 'um escultor'],
          ]),
        ],
      },
    }),
    s('œuvre', 'noun', {
      definition: "travail d'un artiste",
      definitionPt: 'trabalho de um artista',
      translationPt: 'obra', english: 'work of art', gender: 'f', topics: ['hobbies'],
      examples: [
        x("C'est l'____ de toute une vie.", 'œuvre', 'É a obra de uma vida inteira.'),
        x('Ne touchez pas les ____ !', 'œuvres', 'Não toquem nas obras!', 'i'),
        x('Cette ____ parle de la mer.', 'œuvre', 'Esta obra fala do mar.'),
      ],
      explanation: {
        lead: '**Œuvre** é a obra de arte. A obra na rua são **les travaux**.',
        blocks: [
          block('Obra: duas palavras', 'Museu ou poeira.', [
            ["une **œuvre** d'art", 'uma obra de arte'],
            ['des **travaux** dans la rue', 'uma obra na rua'],
          ]),
        ],
      },
    }),
    s('collection', 'noun', {
      definition: "ensemble d'objets réunis avec amour",
      definitionPt: 'conjunto de objetos reunidos com amor',
      translationPt: 'coleção', english: 'collection', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Il a une ____ de timbres.', 'collection', 'Ele tem uma coleção de selos.'),
        x('La ____ du musée est immense.', 'collection', 'A coleção do museu é imensa.'),
        x('Les nouvelles ____ sortent en mars.', 'collections', 'As novas coleções saem em março.'),
      ],
      explanation: {
        lead: '**-tion** é o "-ção" do português: a troca mais útil do francês.',
        blocks: [
          block('-tion = -ção', 'Quase sempre funciona.', [
            ['une na**tion**, une émo**tion**', 'uma na**ção**, uma emo**ção**'],
          ]),
        ],
      },
    }),
    s('talent', 'noun', {
      definition: 'don naturel pour faire une chose',
      definitionPt: 'dom natural para fazer uma coisa',
      translationPt: 'talento', english: 'talent', gender: 'm', topics: ['descriptions', 'hobbies'],
      examples: [
        x('Tu as beaucoup de ____ !', 'talent', 'Você tem muito talento!'),
        x('Son ____ vient de sa grand-mère.', 'talent', 'O talento dela vem da avó.'),
        x('Cette école cherche de jeunes ____.', 'talents', 'Esta escola procura jovens talentos.'),
      ],
      explanation: {
        lead: '**Talent**: o final é nasal, "talã", com o "t" mudo.',
        blocks: [
          block('Talentoso', 'O francês tem um adjetivo próximo.', [
            ['elle est **talentueuse**', 'ela é talentosa'],
          ]),
        ],
      },
    }),
    s('style', 'noun', {
      definition: 'manière personnelle de faire',
      definitionPt: 'maneira pessoal de fazer',
      translationPt: 'estilo', english: 'style', gender: 'm', topics: ['descriptions', 'clothes'],
      examples: [
        x('Chaque peintre a son ____.', 'style', 'Cada pintor tem o seu estilo.'),
        x("J'aime ton ____ !", 'style', 'Gosto do seu estilo!'),
        x('Elle mélange tous les ____.', 'styles', 'Ela mistura todos os estilos.'),
      ],
      explanation: {
        lead: '**Style** sem "e" na frente, como **stable** e **station**.',
        blocks: [
          block('Tipo assim', 'Na gíria, "style" virou vírgula.', [
            ['un truc **style** pirate', 'um negócio tipo pirata'],
          ]),
        ],
      },
    }),
    s('inspiration', 'noun', {
      definition: 'idée qui vient tout à coup à un artiste',
      definitionPt: 'ideia que vem de repente a um artista',
      translationPt: 'inspiração', english: 'inspiration', gender: 'f', topics: ['feelings', 'hobbies'],
      examples: [
        x("L'____ vient en marchant.", 'inspiration', 'A inspiração vem caminhando.'),
        x("Je manque d'____ ce matin.", 'inspiration', 'Estou sem inspiração esta manhã.'),
        x('Elle trouve son ____ dans la forêt.', 'inspiration', 'Ela encontra a sua inspiração na floresta.'),
      ],
      explanation: {
        lead: '**Inspiration** é "inspiração": em francês, "faltar" é **manquer de**.',
        blocks: [
          block('Sem alguma coisa', 'manquer de + coisa.', [
            ['je **manque** de temps', 'estou sem tempo'],
          ]),
        ],
      },
    }),
    s('imagination', 'noun', {
      definition: "capacité d'inventer des images dans sa tête",
      definitionPt: 'capacidade de inventar imagens na cabeça',
      translationPt: 'imaginação', english: 'imagination', gender: 'f', topics: ['feelings'],
      examples: [
        x('Quelle ____ !', 'imagination', 'Que imaginação!'),
        x('Les enfants ont une ____ sans limites.', 'imagination', 'As crianças têm uma imaginação sem limites.'),
        x("C'est le fruit de ton ____.", 'imagination', 'É fruto da sua imaginação.'),
      ],
      explanation: {
        lead: '**Imagination** vem de **image**. O "g" soa como em "gelo".',
        blocks: [
          block('Imagine!', 'Um pedido que vira surpresa.', [
            ['**imagine** un peu !', 'imagine só!'],
          ]),
        ],
      },
    }),
    s('beauté', 'noun', {
      definition: 'qualité de ce qui est beau',
      definitionPt: 'qualidade do que é belo',
      translationPt: 'beleza', english: 'beauty', gender: 'f', topics: ['descriptions'],
      examples: [
        x("La ____ du paysage m'a fait pleurer.", 'beauté', 'A beleza da paisagem me fez chorar.', 'pc'),
        x("C'est une question de ____, pas de prix.", 'beauté', 'É uma questão de beleza, não de preço.'),
        x('Les ____ de la région sont cachées.', 'beautés', 'As belezas da região estão escondidas.'),
      ],
      explanation: {
        lead: '**Beauté**: o "eau" soa "ô". O final **-té** é o "-dade" ou o "-eza".',
        blocks: [
          block('-té = -dade', 'Muitas são femininas.', [
            ['la liber**té**, la quali**té**', 'a liber**dade**, a quali**dade**'],
          ]),
        ],
      },
    }),
    s('création', 'noun', {
      definition: 'action de faire une chose nouvelle',
      definitionPt: 'ação de fazer uma coisa nova',
      translationPt: 'criação', english: 'creation', gender: 'f', topics: ['hobbies', 'actions'],
      examples: [
        x('Voici ma dernière ____.', 'création', 'Aqui está a minha última criação.'),
        x("La ____ d'un tableau prend des mois.", 'création', 'A criação de um quadro leva meses.'),
        x('Ses ____ sont portées par les stars.', 'créations', 'As criações dela são usadas pelas estrelas.'),
      ],
      explanation: {
        lead: '**Création** é "criação". Criação de animais é **l\'élevage**.',
        blocks: [
          block('Criação: duas palavras', 'Arte ou fazenda.', [
            ["la **création** d'une robe", 'a criação de um vestido'],
            ['un **élevage** de poules', 'uma criação de galinhas'],
          ]),
        ],
      },
    }),
    s('portrait', 'noun', {
      definition: "image du visage d'une personne",
      definitionPt: 'imagem do rosto de uma pessoa',
      translationPt: 'retrato', english: 'portrait', gender: 'm', topics: ['hobbies', 'people'],
      examples: [
        x('Elle a fait mon ____ en cinq minutes.', 'portrait', 'Ela fez o meu retrato em cinco minutos.', 'pc'),
        x('Ce ____ ne me ressemble pas !', 'portrait', 'Este retrato não se parece comigo!'),
        x('Les ____ nous regardent.', 'portraits', 'Os retratos nos olham.'),
      ],
      explanation: {
        lead: '**Portrait** é "retrato". O **-ait** final soa "é".',
        blocks: [
          block('Cara de um, focinho do outro', 'A expressão francesa.', [
            ["c'est le **portrait** de son père", 'é a cara do pai'],
          ]),
        ],
      },
    }),
    s('ligne', 'noun', {
      definition: 'trait long et fin',
      definitionPt: 'traço longo e fino',
      translationPt: 'linha', english: 'line', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Suivez la ____ rouge.', 'ligne', 'Siga a linha vermelha.', 'i'),
        x('La ____ de métro est fermée.', 'ligne', 'A linha de metrô está fechada.'),
        x('Il manque deux ____ à la fin.', 'lignes', 'Faltam duas linhas no fim.'),
      ],
      explanation: {
        lead: '**Ligne** termina com o som de "nh", só que sem vogal depois.',
        blocks: [
          block('On-line', 'O francês diz "na linha".', [
            ['acheter en **ligne**', 'comprar on-line'],
          ]),
        ],
      },
    }),
    s('trait', 'noun', {
      definition: 'marque faite avec un crayon',
      definitionPt: 'marca feita com um lápis',
      translationPt: 'traço', english: 'stroke, line', gender: 'm', topics: ['hobbies'],
      examples: [
        x('En trois ____, il dessine un chat.', 'traits', 'Com três traços, ele desenha um gato.'),
        x('Tire un ____ sous le titre.', 'trait', 'Faça um traço embaixo do título.', 'i'),
        x('Elle a les ____ fatigués.', 'traits', 'Ela está com o rosto cansado.'),
      ],
      explanation: {
        lead: '**Trait** é o traço do lápis e, no plural, os traços do rosto.',
        blocks: [
          block('Traço e tracejado', 'O hífen também.', [
            ["un **trait** d'union", 'um hífen'],
          ]),
        ],
      },
    }),
    s('forme', 'noun', {
      definition: "aspect d'une chose, vu de l'extérieur",
      definitionPt: 'aspecto de uma coisa, visto de fora',
      translationPt: 'forma', english: 'shape', gender: 'f', topics: ['descriptions'],
      examples: [
        x("Ce nuage a la ____ d'un cheval.", 'forme', 'Esta nuvem tem a forma de um cavalo.'),
        x('Les ____ simples sont difficiles.', 'formes', 'As formas simples são difíceis.'),
        x('Tu es en pleine ____ !', 'forme', 'Você está em plena forma!'),
      ],
      explanation: {
        lead: '**Forme** é a forma. **Être en forme** é estar disposto.',
        blocks: [
          block('Estar bem', 'Resposta animada.', [
            ['je suis en **forme**', 'estou bem disposto'],
          ]),
        ],
      },
    }),
    s('outil', 'noun', {
      definition: 'objet pour travailler avec les mains',
      definitionPt: 'objeto para trabalhar com as mãos',
      translationPt: 'ferramenta', english: 'tool', gender: 'm', topics: ['work'],
      examples: [
        x('Range tes ____.', 'outils', 'Guarde as suas ferramentas.', 'i'),
        x("Le meilleur ____, c'est l'œil.", 'outil', 'A melhor ferramenta é o olho.'),
        x('Un bon ____ dure toute la vie.', 'outil', 'Uma boa ferramenta dura a vida toda.'),
      ],
      explanation: {
        lead: '**Outil**: o "l" final não se ouve, "u-ti".',
        blocks: [
          block('"L" mudo', 'Poucas palavras são assim.', [
            ['genti**l**, le sourci**l**', 'gentil, a sobrancelha'],
          ]),
        ],
      },
    }),
    s('crayon', 'noun', {
      definition: 'petit bâton pour écrire ou dessiner',
      definitionPt: 'bastãozinho para escrever ou desenhar',
      translationPt: 'lápis', english: 'pencil', gender: 'm', topics: ['hobbies', 'work'],
      examples: [
        x('Tu as un ____ ?', 'crayon', 'Você tem um lápis?'),
        x('Il dessine toujours au ____.', 'crayon', 'Ele sempre desenha a lápis.'),
        x('Elle offre des ____ de couleur.', 'crayons', 'Ela dá lápis de cor.'),
      ],
      explanation: {
        lead: '**Crayon** é "lápis". Giz de cera é **un crayon de cire**, ou "pastel".',
        blocks: [
          block('Lápis e caneta', 'O par do estojo.', [
            ['un **crayon**', 'um lápis'],
            ['un **stylo**', 'uma caneta'],
          ]),
        ],
      },
    }),
    s('encre', 'noun', {
      definition: 'liquide de couleur pour écrire',
      definitionPt: 'líquido colorido para escrever',
      translationPt: 'tinta (de escrever)', english: 'ink', gender: 'f', topics: ['hobbies'],
      examples: [
        x("Il n'y a plus d'____ dans l'imprimante.", 'encre', 'Não tem mais tinta na impressora.'),
        x("Une goutte d'____ est tombée.", 'encre', 'Caiu uma gota de tinta.', 'pc'),
        x('Ces ____ viennent du Japon.', 'encres', 'Estas tintas vêm do Japão.'),
      ],
      explanation: {
        lead: '**Encre** é a tinta da caneta. A de parede e quadro é **la peinture**.',
        blocks: [
          block('Tinta: duas palavras', 'Escrever ou pintar.', [
            ["de l'**encre** bleue", 'tinta azul de caneta'],
            ['de la **peinture** bleue', 'tinta azul de parede'],
          ]),
        ],
      },
    }),
    s('affiche', 'noun', {
      definition: 'grande feuille collée au mur pour annoncer',
      definitionPt: 'folha grande colada na parede para anunciar',
      translationPt: 'cartaz, pôster', english: 'poster', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Une ____ annonce la fête.', 'affiche', 'Um cartaz anuncia a festa.'),
        x("J'ai trois ____ de cinéma chez moi.", 'affiches', 'Tenho três pôsteres de cinema em casa.'),
        x("Le film est encore à l'____.", 'affiche', 'O filme ainda está em cartaz.'),
      ],
      explanation: {
        lead: '**Affiche** é "cartaz". Em cartaz se diz igual: **à l\'affiche**.',
        blocks: [
          block('Exibir', 'O verbo da família.', [
            ["l'écran **affiche** une erreur", 'a tela mostra um erro'],
          ]),
        ],
      },
    }),
    s('exposition', 'noun', {
      definition: "événement où l'on montre des œuvres",
      definitionPt: 'evento em que se mostram obras',
      translationPt: 'exposição', english: 'exhibition', gender: 'f', topics: ['hobbies'],
      examples: [
        x("L'____ finit dimanche.", 'exposition', 'A exposição termina domingo.'),
        x('Il y a une ____ de photos.', 'exposition', 'Tem uma exposição de fotos.'),
        x('Les ____ gratuites attirent du monde.', 'expositions', 'As exposições gratuitas atraem gente.'),
      ],
      explanation: {
        lead: 'Na conversa, corta-se no meio: **une expo**.',
        blocks: [
          block('Palavras cortadas', 'O francês adora.', [
            ['une **expo**, un **resto**, un **ciné**', 'uma exposição, um restaurante, um cinema'],
          ]),
        ],
      },
    }),
    s('auteur', 'noun', {
      definition: 'personne qui a écrit un livre ou fait une œuvre',
      definitionPt: 'pessoa que escreveu um livro ou fez uma obra',
      translationPt: 'autor', english: 'author', gender: 'm', topics: ['people', 'hobbies'],
      examples: [
        x("L'____ signe ses livres.", 'auteur', 'O autor autografa os livros.'),
        x("Qui est l'____ de cette photo ?", 'auteur', 'Quem é o autor desta foto?'),
        x('Les ____ québécois sont drôles.', 'auteurs', 'Os autores quebequenses são engraçados.'),
      ],
      explanation: {
        lead: '**Auteur** é "autor". No feminino, usa-se **autrice** ou **auteure**.',
        blocks: [
          block('Direitos autorais', 'O nome oficial.', [
            ["les droits d'**auteur**", 'os direitos autorais'],
          ]),
        ],
      },
    }),
    s('artistique', 'adjective', {
      definition: "qui parle de l'art",
      definitionPt: 'que fala da arte',
      translationPt: 'artístico', english: 'artistic', topics: ['hobbies', 'descriptions'],
      examples: [
        x('Elle a un vrai sens ____.', 'artistique', 'Ela tem um verdadeiro senso artístico.'),
        x("C'est un projet ____.", 'artistique', 'É um projeto artístico.'),
        x('Leurs goûts ____ sont opposés.', 'artistiques', 'Os gostos artísticos deles são opostos.'),
      ],
      explanation: {
        lead: '**-ique** é o "-ico" do português, e vale para os dois gêneros.',
        blocks: [
          block('-ique = -ico, -ica', 'Uma forma só.', [
            ['magn**ifique**, automat**ique**', 'magnífico, automático'],
          ]),
        ],
      },
    }),
    s('coloré', 'adjective', {
      definition: 'avec beaucoup de teintes vives',
      definitionPt: 'com muitos tons vivos',
      translationPt: 'colorido', english: 'colorful', topics: ['descriptions'],
      examples: [
        x('Les maisons sont très ____.', 'colorées', 'As casas são muito coloridas.'),
        x('Il porte un pull ____.', 'coloré', 'Ele usa um suéter colorido.'),
        x('Une foule ____ remplit la rue.', 'colorée', 'Uma multidão colorida enche a rua.'),
      ],
      explanation: {
        lead: '**Coloré** é "colorido", sem o "id" do meio.',
        blocks: [
          block('A cor', 'O substantivo é feminino.', [
            ['de quelle **couleur** ?', 'de que cor?'],
          ]),
        ],
      },
    }),
    s('pâle', 'adjective', {
      definition: 'très clair, presque blanc',
      definitionPt: 'muito claro, quase branco',
      translationPt: 'pálido', english: 'pale', topics: ['descriptions'],
      antonym: ['vif', 'vivo'],
      examples: [
        x('Tu es ____, tu te sens bien ?', 'pâle', 'Você está pálido, está se sentindo bem?'),
        x("Le ciel est d'un bleu ____.", 'pâle', 'O céu está de um azul pálido.'),
        x("Des joues ____ en hiver, c'est normal.", 'pâles', 'Bochechas pálidas no inverno, é normal.'),
      ],
      explanation: {
        lead: '**Pâle** é "pálido". Com cores, serve de "claro".',
        blocks: [
          block('Cor invariável', 'Cor composta não muda no feminino.', [
            ['des robes bleu **pâle**', 'vestidos azul-claros'],
          ]),
        ],
      },
    }),
    s('délicat', 'adjective', {
      definition: 'fin et fragile ; aussi, difficile',
      definitionPt: 'fino e frágil; também, difícil',
      translationPt: 'delicado', english: 'delicate', topics: ['descriptions'],
      examples: [
        x('Ces fleurs sont très ____.', 'délicates', 'Estas flores são muito delicadas.'),
        x("C'est un sujet ____.", 'délicat', 'É um assunto delicado.'),
        x('Elle a une main ____.', 'délicate', 'Ela tem uma mão delicada.'),
      ],
      explanation: {
        lead: '**Délicat** vale para a flor e para o assunto difícil, como em português.',
        blocks: [
          block('Assunto delicado', 'Para começar com jeito.', [
            ['la situation est **délicate**', 'a situação é delicada'],
          ]),
        ],
      },
    }),
    s('doué', 'adjective', {
      definition: 'qui a beaucoup de talent',
      definitionPt: 'que tem muito talento',
      translationPt: 'talentoso, bom em', english: 'gifted', topics: ['descriptions'],
      examples: [
        x('Elle est ____ en dessin.', 'douée', 'Ela é boa em desenho.'),
        x('Je ne suis pas ____ pour les langues.', 'doué', 'Eu não levo jeito para línguas.'),
        x('Vos élèves sont très ____.', 'doués', 'Os seus alunos são muito talentosos.'),
      ],
      explanation: {
        lead: '**Doué** vem de **don**, "dom". Pede **en** ou **pour**.',
        blocks: [
          block('Levar jeito', 'Com a preposição certa.', [
            ['**doué en** maths', 'bom em matemática'],
            ['**doué pour** la musique', 'com jeito para a música'],
          ]),
        ],
      },
    }),
    s('unique', 'adjective', {
      definition: 'qui est seul de son espèce',
      definitionPt: 'que é o só da sua espécie',
      translationPt: 'único', english: 'unique', topics: ['descriptions'],
      examples: [
        x('Chaque pièce est ____.', 'unique', 'Cada peça é única.'),
        x('Je suis fille ____.', 'unique', 'Eu sou filha única.'),
        x('Ce sont des moments ____.', 'uniques', 'São momentos únicos.'),
      ],
      explanation: {
        lead: '**Unique** é "único". Mão única no trânsito é **sens unique**.',
        blocks: [
          block('Na placa', 'Olhe antes de entrar.', [
            ['rue à sens **unique**', 'rua de mão única'],
          ]),
        ],
      },
    }),
    s('vif', 'adjective', {
      definition: "plein d'énergie, avec beaucoup de lumière",
      definitionPt: 'cheio de energia, com muita luz',
      translationPt: 'vivo, esperto', english: 'bright, lively', topics: ['descriptions'],
      antonym: ['pâle', 'pálido'],
      examples: [
        x("J'aime les couleurs ____.", 'vives', 'Gosto de cores vivas.'),
        x("Un rouge ____ attire l'œil.", 'vif', 'Um vermelho vivo chama a atenção.'),
        x("C'est un enfant très ____.", 'vif', 'É um menino muito esperto.'),
      ],
      explanation: {
        lead: '**Vif** é "vivo" de energia. Estar vivo, não morto, é **vivant**.',
        blocks: [
          block('Vivo: duas palavras', 'Cor ou vida.', [
            ['une couleur **vive**', 'uma cor viva'],
            ['il est **vivant** !', 'ele está vivo!'],
          ]),
        ],
      },
    }),
    s('abstrait', 'adjective', {
      definition: 'qui ne montre pas une chose réelle',
      definitionPt: 'que não mostra uma coisa real',
      translationPt: 'abstrato', english: 'abstract', topics: ['descriptions', 'hobbies'],
      antonym: ['concret', 'concreto'],
      examples: [
        x("Je ne comprends rien à l'art ____.", 'abstrait', 'Eu não entendo nada de arte abstrata.'),
        x('Ses toiles sont de plus en plus ____.', 'abstraites', 'As telas dela são cada vez mais abstratas.'),
        x("C'est une idée trop ____.", 'abstraite', 'É uma ideia abstrata demais.'),
      ],
      explanation: {
        lead: '**Abstrait** termina em "é" aberto; no feminino, **abstraite**, o "t" aparece.',
        blocks: [
          block('A consoante acorda', 'O "e" do feminino liga o som.', [
            ['petit, peti**te**', 'pequeno, pequena'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('À mon avis', {
      definition: "pour dire ce qu'on pense",
      definitionPt: 'A dona da galeria pergunta o que você achou.',
      translationPt: 'na minha opinião', english: 'In my opinion', topics: ['communication'],
      example: { text: "À mon ____, ce tableau est à l'envers.", answer: 'avis', wrong: ['ami', 'avion', 'opinion'], pt: 'Na minha opinião, este quadro está de cabeça para baixo.' },
      explanation: {
        lead: '**Avis** é "opinião". Com o "s" mudo: "a-vi".',
        blocks: [
          block('Dar opinião', 'Três portas de entrada.', [
            ['**selon** moi', 'segundo eu'],
            ['je **trouve** que', 'eu acho que'],
          ]),
        ],
      },
    }),
    p('Ça me plaît', {
      definition: 'quand on aime une chose',
      definitionPt: 'O quadro azul mexe com você.',
      translationPt: 'eu gosto disso, me agrada', english: 'I like it', topics: ['communication', 'feelings'],
      example: { text: "C'est bizarre, mais ça me ____.", answer: 'plaît', wrong: ['plein', 'pleut', 'plaire'], pt: 'É estranho, mas eu gosto.' },
      explanation: {
        lead: 'Em francês, a coisa agrada a você: **ça me plaît**, "isso me agrada".',
        blocks: [
          block('Gostou?', 'A pergunta do vendedor.', [
            ['ça vous **plaît** ?', 'o senhor gosta?', 'sa vu plɛ'],
          ]),
        ],
      },
    }),
    p('Ça saute aux yeux', {
      definition: 'pour une chose très évidente',
      definitionPt: 'Todo mundo vê que a moldura está torta.',
      translationPt: 'está na cara', english: "It's obvious", topics: ['communication'],
      example: { text: 'Le cadre est tordu, ça saute aux ____ !', answer: 'yeux', wrong: ['œil', 'pieds', 'oreilles'], pt: 'A moldura está torta, está na cara!' },
      explanation: {
        lead: 'Ao pé da letra, "isso pula nos olhos". O português diz "salta aos olhos".',
        blocks: [
          block('Olho, olhos', 'O plural mais estranho do francês.', [
            ['un **œil**, des **yeux**', 'um olho, olhos', 'œ̃n‿œj, dez‿jø'],
          ]),
        ],
      },
    }),
    p('Chacun ses goûts', {
      definition: 'pour respecter ce que les autres aiment',
      definitionPt: 'O seu amigo amou a estátua que você achou horrível.',
      translationPt: 'gosto não se discute', english: 'To each his own', topics: ['communication'],
      example: { text: 'Tu aimes cette statue ? Chacun ses ____ !', answer: 'goûts', wrong: ['gouttes', 'jeux', 'cours'], pt: 'Você gosta desta estátua? Gosto não se discute!' },
      explanation: {
        lead: '"Cada um os seus gostos". O provérbio inteiro fala também de cores.',
        blocks: [
          block('O provérbio', 'Igual ao português.', [
            ['des **goûts** et des couleurs', 'gosto e cor não se discutem'],
          ]),
        ],
      },
    }),
    p("Tu as l'œil", {
      definition: "pour quelqu'un qui remarque tout",
      definitionPt: 'Você percebeu a assinatura escondida no quadro.',
      translationPt: 'você tem olho bom', english: 'You have a good eye', topics: ['communication'],
      example: { text: "Tu as vu la signature ? Tu as l'____ !", answer: 'œil', wrong: ['yeux', 'ail', 'oreille'], pt: 'Você viu a assinatura? Você tem olho bom!' },
      explanation: {
        lead: "**Avoir l'œil** é notar o que os outros não veem.",
        blocks: [
          block('Dar uma olhada', 'O golpe de olho.', [
            ["jette un coup d'**œil**", 'dê uma olhada'],
          ]),
        ],
      },
    }),
    p("Je n'y connais rien", {
      definition: "pour dire qu'on ne sait rien sur un sujet",
      definitionPt: 'Pedem a sua opinião sobre arte abstrata.',
      translationPt: 'não entendo nada disso', english: 'I know nothing about it', topics: ['communication'],
      example: { text: "L'art moderne ? Je n'y ____ rien.", answer: 'connais', wrong: ['connaître', 'connu', 'sais'], pt: 'Arte moderna? Não entendo nada disso.' },
      explanation: {
        lead: '**S\'y connaître** é entender de um assunto. O **y** é "disso".',
        blocks: [
          block('Entendo do assunto', 'O contrário.', [
            ["je m'y **connais**", 'eu entendo disso'],
          ]),
        ],
      },
    }),
    p('Fait main', {
      definition: "pour un objet qui ne vient pas d'une machine",
      definitionPt: 'A etiqueta do vaso explica o preço.',
      translationPt: 'feito à mão', english: 'Handmade', topics: ['hobbies', 'money'],
      example: { text: "Ce bol est cher parce qu'il est fait ____.", answer: 'main', wrong: ['mains', 'matin', 'pied'], pt: 'Esta tigela é cara porque é feita à mão.' },
      explanation: {
        lead: 'Sem preposição: **fait main**, "feito mão". **Fait maison** é "caseiro".',
        blocks: [
          block('Etiquetas que vendem', 'A mesma estrutura.', [
            ['**fait** maison', 'feito em casa'],
          ]),
        ],
      },
    }),
    p("Ça n'a pas de prix", {
      definition: "pour une chose qu'on ne vendrait jamais",
      definitionPt: 'Você pergunta quanto vale o retrato da avó.',
      translationPt: 'isso não tem preço', english: "It's priceless", topics: ['money', 'feelings'],
      example: { text: "Le portrait de ma grand-mère ? Ça n'a pas de ____.", answer: 'prix', wrong: ['prise', 'pris', 'pire'], pt: 'O retrato da minha avó? Isso não tem preço.' },
      explanation: {
        lead: '**Prix** é o preço e o prêmio. O "x" é mudo.',
        blocks: [
          block('Prix: duas coisas', 'O contexto decide.', [
            ['le **prix** du café', 'o preço do café'],
            ['gagner un **prix**', 'ganhar um prêmio'],
          ]),
        ],
      },
    }),
    p('Je dois avouer', {
      definition: 'pour commencer à dire une vérité un peu gênante',
      definitionPt: 'Você não entendeu nada da exposição.',
      translationPt: 'devo confessar', english: 'I must admit', topics: ['communication'],
      example: { text: "Je ____ avouer que je n'ai rien compris.", answer: 'dois', wrong: ['doigts', 'doit', 'devoir'], pt: 'Devo confessar que não entendi nada.' },
      explanation: {
        lead: '**Avouer** é "admitir". A frase prepara uma verdade incômoda.',
        blocks: [
          block('Admitir', 'Outro começo parecido.', [
            ['je le **reconnais**', 'eu reconheço isso'],
          ]),
        ],
      },
    }),
    p('Ça me rappelle quelque chose', {
      definition: 'quand on a déjà vu ou entendu une chose',
      definitionPt: 'O desenho da casa parece a rua da sua infância.',
      translationPt: 'isso me lembra alguma coisa', english: 'It reminds me of something', topics: ['communication', 'feelings'],
      example: { text: 'Cette maison bleue... ça me ____ quelque chose.', answer: 'rappelle', wrong: ['appelle', 'rappelons', 'remarque'], pt: 'Esta casa azul... isso me lembra alguma coisa.' },
      explanation: {
        lead: '**Rappeler** é "lembrar" alguém de algo; também é ligar de volta.',
        blocks: [
          block('Lembrar: dois verbos', 'De novo e ao telefone.', [
            ['je te **rappelle**', 'eu ligo de volta'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('baie-saint-paul-portrait', 'Le portrait de cinq minutes', {
      cefr: 'B1',
      summaryPt: 'Na praça: o retrato que não se parece com você e a tinta fresca',
      topics: ['hobbies', 'people'],
      dialogue: {
        scene: 'Sur la place, un artiste te propose de te dessiner.',
        scenePt: 'Na praça, um artista se oferece para desenhar você.',
        partner: { name: 'Octave, portraitiste', icon: '🧑🏻‍🎨' },
        turns: [
          { speaker: 'them', text: "Assieds-toi, je te dessine ! C'est rapide.", pt: 'Sente-se, eu desenho você! É rápido.' },
          { speaker: 'you', text: "D'accord. Je peux bouger ?", pt: 'Certo. Posso me mexer?', wrong: ["D'accord. Je peux me mexer ?", "D'accord. Peux-je bouger moi ?", "D'accord. Je peux bouge ?"] },
          { speaker: 'them', text: 'Surtout pas !', pt: 'De jeito nenhum!' },
          { speaker: 'you', text: 'Je comprends, le ____ ne doit pas bouger.', answer: 'modèle', wrong: ['modèles', 'mode', 'moule'], pt: 'Entendi, o modelo não pode se mexer.' },
          { speaker: 'them', text: "Voilà, c'est fini. Alors ?", pt: 'Pronto, acabou. E aí?' },
          { speaker: 'you', text: 'Euh... Ce ____ ne me ressemble pas !', answer: 'portrait', wrong: ['portraits', 'porte', 'port'], pt: 'Ãh... Este retrato não se parece comigo!' },
          { speaker: 'them', text: "C'est de l'art moderne, mon ami !", pt: 'É arte moderna, meu amigo!' },
          { speaker: 'you', text: "Ah... Je ne comprends rien à l'art ____.", answer: 'abstrait', wrong: ['abstraite', 'abstraits', 'abri'], pt: 'Ah... Eu não entendo nada de arte abstrata.' },
          { speaker: 'them', text: "Je l'ai fait avec trois lignes et beaucoup d'amour.", pt: 'Fiz com três linhas e muito amor.' },
          { speaker: 'you', text: "C'est bizarre, mais ça me ____.", answer: 'plaît', wrong: ['plein', 'pleut', 'plaire'], pt: 'É estranho, mas eu gosto.' },
          { speaker: 'them', text: "Alors je te l'offre. Reviens demain, je ferai tes oreilles.", pt: 'Então é presente. Volte amanhã, eu faço as suas orelhas.' },
        ],
      },
    }),
    frenchDialogue('baie-saint-paul-atelier', 'La porte ouverte', {
      cefr: 'B1',
      summaryPt: 'Visita ao ateliê: o cheiro de tinta, os pincéis e o urso de madeira',
      topics: ['hobbies', 'places'],
      dialogue: {
        scene: 'Une artiste laisse sa porte ouverte, et tu entres.',
        scenePt: 'Uma artista deixa a porta aberta, e você entra.',
        partner: { name: 'Blandine, artiste', icon: '👩🏻‍🎨' },
        turns: [
          { speaker: 'them', text: 'Entrez, entrez ! Attention à la peinture.', pt: 'Entre, entre! Cuidado com a tinta.' },
          { speaker: 'you', text: "Merci. Ce paysage m'____.", answer: 'inspire', wrong: ['inspirent', 'inspirer', 'inspirons'], pt: 'Obrigado. Esta paisagem me inspira.' },
          { speaker: 'them', text: "Moi aussi. J'habite ici pour cette fenêtre.", pt: 'A mim também. Moro aqui por causa desta janela.' },
          { speaker: 'you', text: 'Et vous vendez ces ours ?', pt: 'E a senhora vende estes ursos?', wrong: ['Et vous vendez ces os ?', 'Et vous vendre ces ours ?', 'Et vous vendez cettes ours ?'] },
          { speaker: 'them', text: 'Ils sont à mon frère. Il passe ses nuits là-dessus.', pt: 'São do meu irmão. Ele passa as noites nisso.' },
          { speaker: 'you', text: "C'est beau ! Vos élèves sont très ____.", answer: 'doués', wrong: ['doué', 'douée', 'doux'], pt: 'Que bonito! Os seus alunos são muito talentosos.' },
          { speaker: 'them', text: 'Merci. Et vous, vous dessinez ?', pt: 'Obrigada. E você, desenha?' },
          { speaker: 'you', text: "Un peu. Je manque d'____ ce matin.", answer: 'inspiration', wrong: ['inspirations', 'insolation', 'inondation'], pt: 'Um pouco. Estou sem inspiração esta manhã.' },
          { speaker: 'them', text: 'Marchez au bord du fleuve ! Prenez ça avec vous.', pt: 'Caminhe na beira do rio! Leve isto com você.' },
          { speaker: 'you', text: 'Oh, merci ! Il me faut un ____ plus fin.', answer: 'pinceau', wrong: ['pinceaux', 'pied', 'piste'], pt: 'Ah, obrigado! Preciso de um pincel mais fino.' },
          { speaker: 'them', text: 'Prenez les deux. Et revenez me montrer !', pt: 'Leve os dois. E volte para me mostrar!' },
        ],
      },
    }),
    frenchDialogue('baie-saint-paul-affiche', "L'affiche de la fête", {
      cefr: 'B1',
      summaryPt: 'Na rua: o cartaz, a exposição de fotos e a loja de molduras',
      topics: ['hobbies', 'time'],
      dialogue: {
        scene: 'Tu aides un voisin à coller une affiche.',
        scenePt: 'Você ajuda um vizinho a colar um cartaz.',
        partner: { name: 'Fernand, organisateur de la fête', icon: '🧓🏼' },
        turns: [
          { speaker: 'them', text: "Tenez bien ce coin ! C'est droit ?", pt: 'Segure bem este canto! Está reto?' },
          { speaker: 'you', text: "Presque. C'est pour quoi ?", pt: 'Quase. É para quê?', wrong: ["Presque. C'est par quoi ?", "Presque. C'est pour que ?", "Presque. C'est pourquoi quoi ?"] },
          { speaker: 'them', text: 'Pour samedi ! On sera dehors toute la nuit.', pt: 'Para sábado! Vamos ficar na rua a noite toda.' },
          { speaker: 'you', text: 'Super ! Il y a une ____ de photos.', answer: 'exposition', wrong: ['expositions', 'exploitation', 'position'], pt: 'Que legal! Tem uma exposição de fotos.' },
          { speaker: 'them', text: 'Oui, sur la place. Et moi, je vends des tableaux.', pt: 'Tem, na praça. E eu vendo quadros.' },
          { speaker: 'you', text: 'Et celui-ci ? Le ____ est plus cher que le tableau.', answer: 'cadre', wrong: ['cadres', 'café', 'carte'], pt: 'E este? A moldura é mais cara que o quadro.' },
          { speaker: 'them', text: 'Ha ha ! Chut, ne le dites à personne.', pt: 'Ha, ha! Psiu, não conte a ninguém.' },
          { speaker: 'you', text: "À mon ____, ce tableau est à l'envers.", answer: 'avis', wrong: ['ami', 'avion', 'opinion'], pt: 'Na minha opinião, este quadro está de cabeça para baixo.' },
          { speaker: 'them', text: "Vraiment ? Ah, c'est pour ça que personne ne l'achète !", pt: 'É mesmo? Ah, é por isso que ninguém compra!' },
          { speaker: 'you', text: "Tu as vu la signature ? Tu as l'____ !", answer: 'œil', wrong: ['yeux', 'ail', 'oreille'], pt: 'Você viu a assinatura? Você tem olho bom!' },
          { speaker: 'them', text: "Quelle signature ? Mon Dieu, c'est un vrai !", pt: 'Que assinatura? Meu Deus, é um verdadeiro!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Dame Florida te fait visiter sa galerie, où tout est accroché de travers.',
      scenePt: 'A Dona Florida mostra a galeria dela, onde tudo está pendurado torto.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Bonsoir. On ne dit rien avant de bien regarder.', pt: 'Boa noite. Não se diz nada antes de olhar bem.' },
        { speaker: 'you', text: "D'accord. J'aime ____ ce tableau.", answer: 'particulièrement', wrong: ['rarement', 'rapidement', 'à peine'], pt: 'Certo. Gosto especialmente deste quadro.' },
        { speaker: 'them', text: 'Tout le monde dit ça. Et vous remarquez quoi ?', pt: 'Todo mundo diz isso. E o que você nota?' },
        { speaker: 'you', text: 'Le cadre est tordu, ça saute aux ____ !', answer: 'yeux', wrong: ['œil', 'pieds', 'oreilles'], pt: 'A moldura está torta, está na cara!' },
        { speaker: 'them', text: "Enfin quelqu'un qui regarde ! Et ces fleurs ?", pt: 'Finalmente alguém que olha! E estas flores?' },
        { speaker: 'you', text: 'Elles sont belles. Ces fleurs sont très ____.', answer: 'délicates', wrong: ['délicat', 'délicate', 'délice'], pt: 'São bonitas. Estas flores são muito delicadas.' },
        { speaker: 'them', text: 'Elles sont en papier. Et la grande pierre, là-bas ?', pt: 'São de papel. E a pedra grande, ali?' },
        { speaker: 'you', text: 'Oh ! Cette ____ pèse une tonne.', answer: 'sculpture', wrong: ['sculptures', 'culture', 'science'], pt: 'Ah! Esta escultura pesa uma tonelada.' },
        { speaker: 'them', text: 'Une tonne et demie. Elle a cassé mon escalier.', pt: 'Uma tonelada e meia. Quebrou a minha escada.' },
        { speaker: 'you', text: 'Et elle raconte quoi ? Cette ____ parle de la mer.', answer: 'œuvre', wrong: ['œuvres', 'beurre', 'œuf'], pt: 'E conta o quê? Esta obra fala do mar.' },
        { speaker: 'them', text: "Pas mal. Vous touchez avec les yeux, j'espère.", pt: 'Nada mau. Você toca com os olhos, espero.' },
        { speaker: 'you', text: 'Bien sûr. Ne touchez pas les ____ !', answer: 'œuvres', wrong: ['œuvre', 'œufs', 'beurres'], pt: 'Claro. Não toquem nas obras!' },
        { speaker: 'them', text: "Exact, c'est écrit partout. Et vous, vous peignez ?", pt: 'Exato, está escrito em todo lugar. E você, pinta?' },
        { speaker: 'you', text: "Non. L'art moderne ? Je n'y ____ rien.", answer: 'connais', wrong: ['connaître', 'connu', 'sais'], pt: 'Não. Arte moderna? Não entendo nada disso.' },
        { speaker: 'them', text: "Tant mieux. Les experts m'ennuient.", pt: 'Melhor. Os especialistas me entediam.' },
        { speaker: 'you', text: "Et vous ? Je rêve d'____ ici un jour.", answer: 'exposer', wrong: ['expose', 'exposons', 'exposez'], pt: 'E a senhora? Sonho em expor aqui um dia.' },
        { speaker: 'them', text: 'Un jour, peut-être. Apportez-moi quelque chose de beau.', pt: 'Um dia, talvez. Traga-me alguma coisa bonita.' },
      ],
    },
    {
      scene: 'Dame Florida veut te vendre un tableau très cher, et tu négocies.',
      scenePt: 'A Dona Florida quer vender a você um quadro muito caro, e você negocia.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Regardez cette merveille. Dix mille dollars.', pt: 'Olhe esta maravilha. Dez mil dólares.' },
        { speaker: 'you', text: 'Dix mille ! La ____ est encore blanche.', answer: 'toile', wrong: ['toiles', 'tonne', 'toit'], pt: 'Dez mil! A tela ainda está branca.' },
        { speaker: 'them', text: "Justement ! C'est l'hiver. Vous ne sentez pas le froid ?", pt: 'Por isso mesmo! É o inverno. Não sente o frio?' },
        { speaker: 'you', text: "Je ____ avouer que je n'ai rien compris.", answer: 'dois', wrong: ['doigts', 'doit', 'devoir'], pt: 'Devo confessar que não entendi nada.' },
        { speaker: 'them', text: 'Bon. Et celui-là, avec le chat ?', pt: 'Bom. E aquele, com o gato?' },
        { speaker: 'you', text: "J'aime mieux. En trois ____, il dessine un chat.", answer: 'traits', wrong: ['trait', 'traites', 'trains'], pt: 'Gosto mais. Com três traços, ele desenha um gato.' },
        { speaker: 'them', text: "Trois ! C'est le génie. Et ces couleurs ?", pt: 'Três! É a genialidade. E estas cores?' },
        { speaker: 'you', text: "Parfait : j'aime les couleurs ____.", answer: 'vives', wrong: ['vif', 'vive', 'vie'], pt: 'Perfeito: gosto de cores vivas.' },
        { speaker: 'them', text: 'Il est à vous pour cinq cents.', pt: 'É seu por quinhentos.' },
        { speaker: 'you', text: "Trop cher. ____, je n'aime pas ce tableau.", answer: 'Sincèrement', wrong: ['Lentement', 'Rarement', 'Autrefois'], pt: 'Caro demais. Sinceramente, eu não gosto deste quadro.' },
        { speaker: 'them', text: "Vous changez d'avis comme de chemise !", pt: 'Você muda de opinião como quem troca de camisa!' },
        { speaker: 'you', text: 'Tu aimes cette statue ? Chacun ses ____ !', answer: 'goûts', wrong: ['gouttes', 'jeux', 'cours'], pt: 'Você gosta desta estátua? Gosto não se discute!' },
        { speaker: 'them', text: 'Non, je la déteste. Bon, deux cents, avec le cadre.', pt: 'Não, eu detesto. Bom, duzentos, com a moldura.' },
        { speaker: 'you', text: "Et qui l'a fait ? Ce ____ travaille la nuit.", answer: 'peintre', wrong: ['peintres', 'peinture', 'peine'], pt: 'E quem fez? Este pintor trabalha à noite.' },
        { speaker: 'them', text: 'Je dors le jour, moi, alors je ne sais rien.', pt: 'Eu durmo de dia, então não sei de nada.' },
        { speaker: 'you', text: 'Et si je fais le même ? Je ____ la recette dans mon cahier.', answer: 'copie', wrong: ['copier', 'copions', 'copiez'], pt: 'E se eu fizer um igual? Eu copio a receita no meu caderno.' },
        { speaker: 'them', text: 'Quelle recette ? Vous êtes fatigué, mon ami.', pt: 'Que receita? Você está cansado, meu amigo.' },
        { speaker: 'you', text: 'Oui ! Tu es en pleine ____ !', answer: 'forme', wrong: ['formes', 'force', 'forêt'], pt: 'Estou! Você está em plena forma!' },
        { speaker: 'them', text: "Toujours. Cent dollars, et n'en parlons plus !", pt: 'Sempre. Cem dólares, e não se fala mais nisso!' },
      ],
    },
    {
      scene: "Dernier soir : Dame Florida prépare sa fête et te demande de l'aide.",
      scenePt: 'Última noite: a Dona Florida prepara a festa e pede a sua ajuda.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Ah, vous voilà ! Tout est à refaire.', pt: 'Ah, aí está você! É preciso refazer tudo.' },
        { speaker: 'you', text: 'Pas de panique. Ils veulent ____ la galerie.', answer: 'décorer', wrong: ['décorent', 'décore', 'décorons'], pt: 'Sem pânico. Eles querem decorar a galeria.' },
        { speaker: 'them', text: 'Oui, mais avec goût ! Vous avez de quoi écrire ?', pt: 'É, mas com bom gosto! Tem com que escrever?' },
        { speaker: 'you', text: 'Moi, non. Tu as un ____ ?', answer: 'crayon', wrong: ['crayons', 'création', 'crabe'], pt: 'Eu, não. Você tem um lápis?' },
        { speaker: 'them', text: "Tenez. Faites une belle affiche pour l'entrée.", pt: 'Tome. Faça um belo cartaz para a entrada.' },
        { speaker: 'you', text: 'Voilà : une ____ annonce la fête.', answer: 'affiche', wrong: ['affiches', 'affaire', 'officier'], pt: 'Pronto: um cartaz anuncia a festa.' },
        { speaker: 'them', text: "Une fête, une fête ! Mettez aussi l'heure.", pt: 'Uma festa, uma festa! Ponha também a hora.' },
        { speaker: 'you', text: "D'accord : la ____ ouvre à dix heures.", answer: 'galerie', wrong: ['galeries', 'gare', 'gauche'], pt: 'Certo: a galeria abre às dez.' },
        { speaker: 'them', text: "Non, ce soir, c'est à vingt heures ! Recommencez.", pt: 'Não, hoje é às vinte horas! Recomece.' },
        { speaker: 'you', text: 'Tant pis ! ____ tout et recommence.', answer: 'Efface', wrong: ['Effaçons', 'Effacez', 'Effacions'], pt: 'Paciência! Apague tudo e recomece.' },
        { speaker: 'them', text: "C'est à moi que vous parlez ? Quel caractère !", pt: 'É comigo que você está falando? Que gênio!' },
        { speaker: 'you', text: "Pardon ! J'____ beaucoup votre aide.", answer: 'apprécie', wrong: ['appréciions', 'apprécient', 'apprécier'], pt: 'Desculpe! Agradeço muito a sua ajuda.' },
        { speaker: 'them', text: 'Je préfère ça. Et ce vieux visage au mur, combien ?', pt: 'Assim é melhor. E este rosto velho na parede, quanto?' },
        { speaker: 'you', text: "Le portrait de ma grand-mère ? Ça n'a pas de ____.", answer: 'prix', wrong: ['prise', 'pris', 'pire'], pt: 'O retrato da minha avó? Isso não tem preço.' },
        { speaker: 'them', text: 'Bien répondu ! Vous dites toujours la vérité ?', pt: 'Boa resposta! Você sempre diz a verdade?' },
        { speaker: 'you', text: "J'essaie. J'ai du mal à m'____ en français.", answer: 'exprimer', wrong: ['expriment', 'exprime', 'exprimons'], pt: 'Eu tento. Tenho dificuldade para me expressar em francês.' },
        { speaker: 'them', text: "Pas ce soir. Et ma plus belle pièce, vous l'avez vue ?", pt: 'Hoje não. E a minha peça mais bonita, você viu?' },
        { speaker: 'you', text: "Oui. La ____ du paysage m'a fait pleurer.", answer: 'beauté', wrong: ['beautés', 'bébé', 'beurre'], pt: 'Vi. A beleza da paisagem me fez chorar.' },
        { speaker: 'them', text: 'Alors gardez-la. Elle est à vous.', pt: 'Então fique com ela. É sua.' },
      ],
    },
  ],
}
