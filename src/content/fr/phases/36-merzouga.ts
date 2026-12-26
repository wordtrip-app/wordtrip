import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 36: Merzouga. The first big desert night: camels, dunes, mint tea, stars and stories by the
// embers.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:12'].boss

export const phase36: Phase = {
  id: 'fr:b1:12',
  number: 36,
  cefr: 'B1',
  city: 'Merzouga',
  region: 'Marrocos',
  arrival: 'O asfalto acaba e a areia começa, assim, sem aviso. O micro-ônibus para na beira das dunas, e agora quem dirige é o camelo.',
  senses: [
    s('errer', 'verb', {
      definition: "marcher sans savoir où l'on va",
      definitionPt: 'andar sem saber aonde se vai',
      translationPt: 'vagar, perambular', english: 'to wander', topics: ['actions'],
      examples: [
        x('On peut ____ des jours dans les dunes.', 'errer', 'A gente pode vagar dias nas dunas.', 'inf'),
        x('Une chèvre ____ près du puits.', 'erre', 'Uma cabra vaga perto do poço.'),
        x('Ils ont ____ toute la nuit.', 'erré', 'Eles vagaram a noite toda.', 'pc'),
      ],
      explanation: {
        lead: '**Errer** é vagar sem rumo. Não é "errar": isso é **se tromper**.',
        blocks: [
          block('Falso amigo', 'Errar e vagar.', [
            ['je me suis **trompé**', 'eu errei'],
            ["j'ai **erré**", 'eu vaguei'],
          ]),
        ],
      },
    }),
    s('dresser', 'verb', {
      definition: 'mettre debout ; aussi, apprendre à un animal à obéir',
      definitionPt: 'pôr de pé; também, ensinar um animal a obedecer',
      translationPt: 'armar, adestrar', english: 'to set up', topics: ['actions'],
      examples: [
        x('On ____ la tente avant la nuit.', 'dresse', 'A gente arma a barraca antes da noite.'),
        x('Il a ____ ce chameau lui-même.', 'dressé', 'Ele mesmo adestrou este camelo.', 'pc'),
        x('Il faut ____ la table pour douze.', 'dresser', 'É preciso pôr a mesa para doze.', 'inf'),
      ],
      explanation: {
        lead: '**Dresser** é pôr de pé: tenda, mesa, orelhas. E adestrar bicho.',
        blocks: [
          block('Orelha em pé', 'De curiosidade.', [
            ["**dresser** l'oreille", 'aguçar os ouvidos'],
          ]),
        ],
      },
    }),
    s('réchauffer', 'verb', {
      definition: 'rendre chaud de nouveau',
      definitionPt: 'tornar quente de novo',
      translationPt: 'aquecer, esquentar', english: 'to warm up', topics: ['actions', 'food'],
      antonym: ['refroidir', 'esfriar'],
      examples: [
        x('Le feu nous ____.', 'réchauffe', 'O fogo nos aquece.'),
        x("J'ai ____ la soupe.", 'réchauffé', 'Esquentei a sopa.', 'pc'),
        x('Viens te ____ !', 'réchauffer', 'Venha se aquecer!', 'inf'),
      ],
      explanation: {
        lead: '**Chauffer** é esquentar; **réchauffer**, esquentar de novo.',
        blocks: [
          block('O planeta também', 'Nos jornais.', [
            ['le **réchauffement** climatique', 'o aquecimento global'],
          ]),
        ],
      },
    }),
    s('rafraîchir', 'verb', {
      definition: 'rendre plus frais',
      definitionPt: 'tornar mais fresco',
      translationPt: 'refrescar', english: 'to cool down', topics: ['actions', 'nature'],
      examples: [
        x("Le thé chaud ____, c'est vrai !", 'rafraîchit', 'Chá quente refresca, é verdade!'),
        x("Le soir, l'air se ____.", 'rafraîchit', 'À noite, o ar refresca.'),
        x("On va se ____ à l'oasis.", 'rafraîchir', 'A gente vai se refrescar no oásis.', 'inf'),
      ],
      explanation: {
        lead: 'Vem de **frais**, feminino **fraîche**.',
        blocks: [
          block('No calor', 'O que se pede.', [
            ['une boisson **fraîche**', 'uma bebida gelada'],
          ]),
        ],
      },
    }),
    s("s'allonger", 'verb', {
      definition: 'se mettre sur le dos, sur un lit ou par terre',
      definitionPt: 'pôr-se de costas, numa cama ou no chão',
      translationPt: 'deitar-se', english: 'to lie down', topics: ['actions'],
      synonyms: { 'se coucher': 'deitar-se' },
      examples: [
        x("On s'____ sur le sable tiède.", 'allonge', 'A gente se deita na areia morna.'),
        x('Je me suis ____ pour voir les étoiles.', 'allongé', 'Eu me deitei para ver as estrelas.', 'pc'),
        x("Tu peux t'____ ici.", 'allonger', 'Você pode se deitar aqui.', 'inf'),
      ],
      explanation: {
        lead: "**S'allonger** é esticar o corpo; **se coucher** é também ir dormir.",
        blocks: [
          block('Espichar', 'Dentro está "longo".', [
            ['une nuit **longue**', 'uma noite longa'],
          ]),
        ],
      },
    }),
    s('guider', 'verb', {
      definition: "montrer le chemin à quelqu'un",
      definitionPt: 'mostrar o caminho a alguém',
      translationPt: 'guiar', english: 'to guide', topics: ['actions', 'transport'],
      examples: [
        x('Les étoiles nous ____.', 'guident', 'As estrelas nos guiam.'),
        x('Elle a ____ la caravane.', 'guidé', 'Ela guiou a caravana.', 'pc'),
        x("Je vais te ____ jusqu'au camp.", 'guider', 'Vou guiar você até o acampamento.', 'inf'),
      ],
      explanation: {
        lead: 'Para carro, o francês usa **conduire**. **Guider** é mostrar o caminho.',
        blocks: [
          block('Dirigir ou guiar', 'Volante ou estrela.', [
            ['**conduire** une voiture', 'dirigir um carro'],
          ]),
        ],
      },
    }),
    s('survivre', 'verb', {
      definition: 'rester en vie malgré le danger',
      definitionPt: 'ficar vivo apesar do perigo',
      translationPt: 'sobreviver', english: 'to survive', topics: ['actions', 'home'],
      antonym: ['mourir', 'morrer'],
      examples: [
        x('On ne ____ pas longtemps sans eau.', 'survit', 'Não se sobrevive muito tempo sem água.'),
        x('Il a ____ à trois tempêtes.', 'survécu', 'Ele sobreviveu a três tempestades.', 'pc'),
        x("Pour ____, bois avant d'avoir soif.", 'survivre', 'Para sobreviver, beba antes de ter sede.', 'inf'),
      ],
      explanation: {
        lead: "Igual a **vivre**: **je survis**, **j'ai survécu**. E pede **à**.",
        blocks: [
          block('Viver e sobreviver', 'O particípio estranho.', [
            ["j'ai **vécu**", 'vivi'],
            ["j'ai **survécu**", 'sobrevivi'],
          ]),
        ],
      },
    }),
    s('économiser', 'verb', {
      definition: 'utiliser moins pour garder',
      definitionPt: 'usar menos para guardar',
      translationPt: 'economizar', english: 'to save', topics: ['money', 'actions'],
      antonym: ['gaspiller', 'desperdiçar'],
      examples: [
        x('Ici, on ____ chaque goutte.', 'économise', 'Aqui, a gente economiza cada gota.'),
        x("J'ai ____ un an pour ce voyage.", 'économisé', 'Economizei um ano para esta viagem.', 'pc'),
        x("Il faut ____ l'eau.", 'économiser', 'É preciso economizar água.', 'inf'),
      ],
      explanation: {
        lead: 'Vale para água, dinheiro e forças. Dinheiro: **faire des économies**.',
        blocks: [
          block('Poupança', 'O substantivo no plural.', [
            ['faire des **économies**', 'juntar dinheiro'],
          ]),
        ],
      },
    }),
    s('scintiller', 'verb', {
      definition: 'briller avec de petits mouvements de lumière',
      definitionPt: 'brilhar com pequenos movimentos de luz',
      translationPt: 'cintilar', english: 'to twinkle', topics: ['actions', 'nature'],
      examples: [
        x('Mille étoiles ____ au-dessus de nous.', 'scintillent', 'Mil estrelas cintilam acima de nós.'),
        x('Le sable ____ au soleil.', 'scintille', 'A areia cintila no sol.'),
        x('Ses yeux ____ de joie.', 'scintillaient', 'Os olhos dela cintilavam de alegria.', 'im'),
      ],
      explanation: {
        lead: 'Aqui o "-ill-" soa "il" + "i": **scintille** é "sãtíi".',
        blocks: [
          block('Brilhos do francês', 'Do fraco ao forte.', [
            ['**briller**', 'brilhar'],
            ['**éblouir**', 'ofuscar'],
          ]),
        ],
      },
    }),
    s('sitôt', 'adverb', {
      definition: 'immédiatement après',
      definitionPt: 'imediatamente depois',
      translationPt: 'assim que, logo que', english: 'as soon as', topics: ['time'],
      examples: [
        x('____ le soleil couché, il fait froid.', 'Sitôt', 'Assim que o sol se põe, faz frio.', 'p', { wrong: ['Jadis', 'Hélas', 'Souvent'] }),
        x('____ arrivés, on boit le thé.', 'Sitôt', 'Assim que chegamos, tomamos o chá.', 'p', { wrong: ['Jamais', 'Jadis', 'Hélas'] }),
        x('____ le thé fini, on repart.', 'Sitôt', 'Assim que o chá acaba, a gente parte de novo.', 'p', { wrong: ['Souvent', 'Hélas', 'Jadis'] }),
      ],
      explanation: {
        lead: '**Sitôt dit, sitôt fait**: dito e feito.',
        blocks: [
          block('Não tão cedo', 'Com "pas de".', [
            ['je ne reviens pas de **sitôt**', 'não volto tão cedo'],
          ]),
        ],
      },
    }),
    s('désert', 'noun', {
      definition: 'région très sèche où presque rien ne pousse',
      definitionPt: 'região muito seca onde quase nada cresce',
      translationPt: 'deserto', english: 'desert', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x('Le ____ est froid la nuit.', 'désert', 'O deserto é frio à noite.'),
        x("On n'entend rien dans le ____.", 'désert', 'Não se ouve nada no deserto.'),
        x('Les ____ avancent chaque année.', 'déserts', 'Os desertos avançam a cada ano.'),
      ],
      explanation: {
        lead: 'Um "s" é deserto; dois são sobremesa: **dessert**.',
        blocks: [
          block('Areia ou doce', 'O som do "s" muda.', [
            ['le dé**s**ert', 'o deserto', 'lə dezɛʁ'],
            ['le de**ss**ert', 'a sobremesa', 'lə desɛʁ'],
          ]),
        ],
      },
    }),
    s('chameau', 'noun', {
      definition: 'grand animal du désert, avec une ou deux bosses',
      definitionPt: 'grande animal do deserto, com uma ou duas corcovas',
      translationPt: 'camelo', english: 'camel', gender: 'm', topics: ['animals', 'transport'],
      examples: [
        x("Mon ____ s'appelle Bob Marley.", 'chameau', 'O meu camelo se chama Bob Marley.'),
        x("Le ____ se lève par l'arrière, accroche-toi !", 'chameau', 'O camelo se levanta por trás, segure-se!'),
        x("Les ____ boivent cent litres d'un coup.", 'chameaux', 'Os camelos bebem cem litros de uma vez.'),
      ],
      explanation: {
        lead: 'Plural **chameaux**. O de uma corcova é **un dromadaire**, mas todos dizem **chameau**.',
        blocks: [
          block('Uma ou duas corcovas', 'Para o purista.', [
            ['un **dromadaire**', 'um dromedário'],
          ]),
        ],
      },
    }),
    s('caravane', 'noun', {
      definition: 'groupe qui traverse le désert ensemble',
      definitionPt: 'grupo que atravessa o deserto junto',
      translationPt: 'caravana, trailer', english: 'caravan', gender: 'f', topics: ['transport'],
      examples: [
        x("La ____ part avant l'aube.", 'caravane', 'A caravana parte antes do amanhecer.'),
        x('Trente chameaux forment la ____.', 'caravane', 'Trinta camelos formam a caravana.'),
        x("Les ____ portaient de l'or et du sel.", 'caravanes', 'As caravanas levavam ouro e sal.', 'im'),
      ],
      explanation: {
        lead: 'Na estrada, **une caravane** é também o trailer puxado por carro.',
        blocks: [
          block('O provérbio', 'Ladre quem ladrar.', [
            ['les chiens aboient, la **caravane** passe', 'os cães ladram e a caravana passa'],
          ]),
        ],
      },
    }),
    s('oasis', 'noun', {
      definition: "endroit du désert avec de l'eau et des arbres",
      definitionPt: 'lugar do deserto com água e árvores',
      translationPt: 'oásis', english: 'oasis', gender: 'f', topics: ['nature', 'places'],
      examples: [
        x("L'____ est à deux heures de marche.", 'oasis', 'O oásis fica a duas horas de caminhada.'),
        x("Des palmiers entourent l'____.", 'oasis', 'Palmeiras cercam o oásis.'),
        x('On dort dans une ____ verte.', 'oasis', 'A gente dorme num oásis verde.'),
      ],
      explanation: {
        lead: '**Oasis** é feminino, e o "s" final soa: **une oasis**.',
        blocks: [
          block('Troca de gênero', 'Masculino em português.', [
            ['une **oasis**', 'um oásis'],
          ]),
        ],
      },
    }),
    s('nomade', 'noun', {
      definition: 'personne qui se déplace toujours, sans maison fixe',
      definitionPt: 'pessoa que sempre se desloca, sem casa fixa',
      translationPt: 'nômade', english: 'nomad', gender: 'm', topics: ['people', 'transport'],
      examples: [
        x('Les ____ suivent la pluie.', 'nomades', 'Os nômades seguem a chuva.'),
        x('Une famille de ____ nous invite.', 'nomades', 'Uma família de nômades nos convida.'),
        x('Ce ____ parle cinq langues.', 'nomade', 'Este nômade fala cinco línguas.'),
      ],
      explanation: {
        lead: 'Vale para homem e mulher: **un** ou **une nomade**. Igual a você, de micro-ônibus.',
        blocks: [
          block('Nômade digital', 'Com laptop.', [
            ['un **nomade** numérique', 'um nômade digital'],
          ]),
        ],
      },
    }),
    s('guide', 'noun', {
      definition: 'personne qui montre le chemin ; aussi, livre de voyage',
      definitionPt: 'pessoa que mostra o caminho; também, livro de viagem',
      translationPt: 'guia', english: 'guide', gender: 'm', topics: ['work', 'transport'],
      examples: [
        x('La ____ lit le ciel comme un livre.', 'guide', 'A guia lê o céu como um livro.'),
        x('Sans ____, on est perdus.', 'guide', 'Sem guia, estamos perdidos.'),
        x("Le ____ dit qu'il y a un restaurant ici.", 'guide', 'O guia diz que tem um restaurante aqui.'),
      ],
      explanation: {
        lead: '**Un guide** ou **une guide**: pessoa. O livro é sempre **un guide**.',
        blocks: [
          block('O livro vermelho', 'De restaurantes.', [
            ['le **Guide** Michelin', 'o Guia Michelin'],
          ]),
        ],
      },
    }),
    s('gourde', 'noun', {
      definition: 'bouteille solide pour voyager',
      definitionPt: 'garrafa resistente para viajar',
      translationPt: 'cantil', english: 'water bottle', gender: 'f', topics: ['transport'],
      examples: [
        x('Remplis ta ____ ici.', 'gourde', 'Encha o seu cantil aqui.', 'i'),
        x('Ma ____ est vide.', 'gourde', 'O meu cantil está vazio.'),
        x('Prenez deux ____ par personne.', 'gourdes', 'Levem dois cantis por pessoa.', 'i'),
      ],
      explanation: {
        lead: '**Gourde** é o cantil. Não é "gorda": isso é **grosse**.',
        blocks: [
          block('Boba', 'Na gíria, sem maldade.', [
            ['quelle **gourde** !', 'que tonta!'],
          ]),
        ],
      },
    }),
    s('sécheresse', 'noun', {
      definition: 'longue période sans pluie',
      definitionPt: 'longo período sem chuva',
      translationPt: 'seca', english: 'drought', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ dure depuis six ans.', 'sécheresse', 'A seca dura há seis anos.'),
        x('Les palmiers souffrent de la ____.', 'sécheresse', 'As palmeiras sofrem com a seca.'),
        x('Après la ____, la pluie est une fête.', 'sécheresse', 'Depois da seca, a chuva é uma festa.'),
      ],
      explanation: {
        lead: 'De **sec**, "seco", feminino **sèche**.',
        blocks: [
          block('Do adjetivo', 'Com acento agudo no nome.', [
            ['du bois **sec**', 'lenha seca'],
          ]),
        ],
      },
    }),
    s('mirage', 'noun', {
      definition: "image d'eau qui n'existe pas, dans la chaleur",
      definitionPt: 'imagem de água que não existe, no calor',
      translationPt: 'miragem', english: 'mirage', gender: 'm', topics: ['nature'],
      examples: [
        x('Ce lac est un ____.', 'mirage', 'Este lago é uma miragem.'),
        x("J'ai vu un café... c'était un ____.", 'mirage', 'Vi um café... era uma miragem.', 'im'),
        x('Les ____ disparaissent quand on approche.', 'mirages', 'As miragens somem quando a gente se aproxima.'),
      ],
      explanation: {
        lead: '**-age** é masculino em francês: **un mirage**, uma miragem.',
        blocks: [
          block('-age troca de gênero', 'Quase sempre.', [
            ['un voy**age**, un from**age**', 'uma viagem, um queijo'],
          ]),
        ],
      },
    }),
    s('turban', 'noun', {
      definition: "long tissu qu'on met autour de la tête",
      definitionPt: 'tecido comprido que se põe em volta da cabeça',
      translationPt: 'turbante', english: 'turban', gender: 'm', topics: ['clothes'],
      examples: [
        x('Le ____ protège du sable.', 'turban', 'O turbante protege da areia.'),
        x("Itto m'a fait un ____ bleu.", 'turban', 'A Itto me fez um turbante azul.', 'pc'),
        x('Mes ____ tombent toujours.', 'turbans', 'Os meus turbantes sempre caem.'),
      ],
      explanation: {
        lead: 'Cinco metros de pano contra sol, areia e frio.',
        blocks: [
          block('Azul do deserto', 'O tom dos tuaregues.', [
            ['un **turban** bleu', 'um turbante azul'],
          ]),
        ],
      },
    }),
    s('thé', 'noun', {
      definition: 'boisson chaude faite avec des feuilles',
      definitionPt: 'bebida quente feita com folhas',
      translationPt: 'chá', english: 'tea', gender: 'm', topics: ['food'],
      examples: [
        x('Encore un peu de ____ ?', 'thé', 'Mais um pouco de chá?'),
        x('Le premier ____ est fort comme la vie.', 'thé', 'O primeiro chá é forte como a vida.'),
        x('On verse le ____ de très haut.', 'thé', 'O chá é servido bem do alto.'),
      ],
      explanation: {
        lead: '**Thé** é chá de verdade. De ervas, é **une tisane** ou **une infusion**.',
        blocks: [
          block('Chá de camomila', 'Não é "thé".', [
            ['une **tisane** à la camomille', 'um chá de camomila'],
          ]),
        ],
      },
    }),
    s('menthe', 'noun', {
      definition: 'plante verte au goût très frais',
      definitionPt: 'planta verde de gosto muito fresco',
      translationPt: 'hortelã, menta', english: 'mint', gender: 'f', topics: ['food', 'nature'],
      examples: [
        x('Un thé à la ____, bien sucré !', 'menthe', 'Um chá de hortelã, bem doce!'),
        x("La ____ pousse dans l'oasis.", 'menthe', 'A hortelã cresce no oásis.'),
        x('Ça sent bon la ____.', 'menthe', 'Está um cheiro bom de hortelã.'),
      ],
      explanation: {
        lead: 'O **"th"** é só "t": **menthe** soa "mãt".',
        blocks: [
          block('Sabor', 'Sempre com "à la".', [
            ['un thé à la **menthe**', 'um chá de hortelã'],
          ]),
        ],
      },
    }),
    s('datte', 'noun', {
      definition: 'fruit très sucré du palmier',
      definitionPt: 'fruta muito doce da palmeira',
      translationPt: 'tâmara', english: 'date (fruit)', gender: 'f', topics: ['food'],
      examples: [
        x("Goûte cette ____, c'est du miel !", 'datte', 'Prove esta tâmara, é puro mel!', 'i'),
        x('On offre des ____ aux invités.', 'dattes', 'Oferecem-se tâmaras aos convidados.'),
        x('La ____ pousse au soleil.', 'datte', 'A tâmara cresce no sol.'),
      ],
      explanation: {
        lead: '**Datte** (tâmara) e **date** (data) soam iguais.',
        blocks: [
          block('Data ou tâmara', 'Só um "t" a mais.', [
            ['la **date** du jour', 'a data de hoje'],
            ['une **datte** sucrée', 'uma tâmara doce'],
          ]),
        ],
      },
    }),
    s('scorpion', 'noun', {
      definition: 'petit animal du désert avec un poison dans la queue',
      definitionPt: 'pequeno animal do deserto com veneno no rabo',
      translationPt: 'escorpião', english: 'scorpion', gender: 'm', topics: ['animals'],
      examples: [
        x('Secoue tes chaussures : il y a des ____ !', 'scorpions', 'Sacuda os seus sapatos: há escorpiões!', 'i'),
        x('Un ____ dort sous la pierre.', 'scorpion', 'Um escorpião dorme debaixo da pedra.'),
        x('Itto a pris le ____ avec deux bâtons.', 'scorpion', 'A Itto pegou o escorpião com dois pauzinhos.', 'pc'),
      ],
      explanation: {
        lead: 'O signo também: **je suis Scorpion**, sou de Escorpião.',
        blocks: [
          block('Qual é o seu signo?', 'Sem artigo.', [
            ['je suis **Scorpion**', 'sou de Escorpião'],
          ]),
        ],
      },
    }),
    s('lézard', 'noun', {
      definition: 'petit animal à longue queue qui aime le soleil',
      definitionPt: 'pequeno animal de rabo comprido que gosta de sol',
      translationPt: 'lagarto', english: 'lizard', gender: 'm', topics: ['animals'],
      examples: [
        x('Un ____ nage dans le sable.', 'lézard', 'Um lagarto nada na areia.'),
        x('Le ____ a perdu sa queue.', 'lézard', 'O lagarto perdeu o rabo.', 'pc'),
        x('Les ____ sortent à midi.', 'lézards', 'Os lagartos saem ao meio-dia.'),
      ],
      explanation: {
        lead: '**Lézarder** é ficar ao sol sem fazer nada.',
        blocks: [
          block('Lagartear', 'Um verbo de férias.', [
            ['**lézarder** au soleil', 'lagartear ao sol'],
          ]),
        ],
      },
    }),
    s('immensité', 'noun', {
      definition: "espace si grand qu'on n'en voit pas la fin",
      definitionPt: 'espaço tão grande que não se vê o fim',
      translationPt: 'imensidão', english: 'vastness', gender: 'f', topics: ['nature', 'descriptions'],
      examples: [
        x('Quelle ____ !', 'immensité', 'Que imensidão!'),
        x('On se sent petit devant cette ____.', 'immensité', 'A gente se sente pequeno diante desta imensidão.'),
        x("L'____ du ciel me fait rêver.", 'immensité', 'A imensidão do céu me faz sonhar.'),
      ],
      explanation: {
        lead: "**-ité** é feminino: **l'immensité**, **la liberté**, **la beauté**.",
        blocks: [
          block('-té é feminino', 'Quase sempre.', [
            ['la liber**té**', 'a liberdade'],
          ]),
        ],
      },
    }),
    s('empreinte', 'noun', {
      definition: 'marque laissée par un pied ou un doigt',
      definitionPt: 'marca deixada por um pé ou um dedo',
      translationPt: 'pegada, impressão', english: 'footprint', gender: 'f', topics: ['nature'],
      examples: [
        x('Le vent efface nos ____.', 'empreintes', 'O vento apaga as nossas pegadas.'),
        x("Cette ____ est celle d'un renard.", 'empreinte', 'Esta pegada é de uma raposa.'),
        x('Suis les ____ du chameau.', 'empreintes', 'Siga as pegadas do camelo.', 'i'),
      ],
      explanation: {
        lead: 'Do pé na areia ao dedo na tela do celular.',
        blocks: [
          block('Impressões digitais', 'Da polícia ao telefone.', [
            ['les **empreintes** digitales', 'as impressões digitais'],
          ]),
        ],
      },
    }),
    s('braise', 'noun', {
      definition: 'bois rouge et brûlant, sans flammes',
      definitionPt: 'madeira vermelha e muito quente, sem chamas',
      translationPt: 'brasa', english: 'embers', gender: 'f', topics: ['nature', 'home'],
      examples: [
        x('Le pain cuit sous la ____.', 'braise', 'O pão assa debaixo da brasa.'),
        x('Souffle sur la ____.', 'braise', 'Sopre a brasa.', 'i'),
        x('Les ____ éclairent les visages.', 'braises', 'As brasas iluminam os rostos.'),
      ],
      explanation: {
        lead: '**Braise** é "brasa", no singular ou no plural.',
        blocks: [
          block('Churrasco', 'O cheiro do domingo.', [
            ['du poulet **braisé**', 'frango na brasa'],
          ]),
        ],
      },
    }),
    s('éternel', 'adjective', {
      definition: 'qui ne finit jamais',
      definitionPt: 'que nunca acaba',
      translationPt: 'eterno', english: 'eternal', topics: ['time', 'descriptions'],
      examples: [
        x('Les dunes semblent ____.', 'éternelles', 'As dunas parecem eternas.'),
        x('Ce silence paraît ____.', 'éternel', 'Este silêncio parece eterno.'),
        x('Une amitié ____ est née ici.', 'éternelle', 'Uma amizade eterna nasceu aqui.', 'pc'),
      ],
      explanation: {
        lead: 'Masculino e feminino soam iguais: **éternel**, **éternelle**.',
        blocks: [
          block('A Cidade Eterna', 'Roma.', [
            ['la Ville **éternelle**', 'a Cidade Eterna'],
          ]),
        ],
      },
    }),
    s('aride', 'adjective', {
      definition: 'si sec que presque rien ne pousse',
      definitionPt: 'tão seco que quase nada cresce',
      translationPt: 'árido', english: 'arid', topics: ['nature', 'descriptions'],
      examples: [
        x('Cette terre est ____.', 'aride', 'Esta terra é árida.'),
        x('On traverse une région ____.', 'aride', 'A gente atravessa uma região árida.'),
        x('Même un sol ____ cache de la vie.', 'aride', 'Até um solo árido esconde vida.'),
      ],
      explanation: {
        lead: '**Aride** serve para os dois gêneros, como todo adjetivo em "-e".',
        blocks: [
          block('Árido ou úmido', 'Os opostos.', [
            ['un climat **aride**', 'um clima árido'],
            ['un climat **humide**', 'um clima úmido'],
          ]),
        ],
      },
    }),
    s('infini', 'adjective', {
      definition: 'sans limite, sans fin',
      definitionPt: 'sem limite, sem fim',
      translationPt: 'infinito', english: 'endless', topics: ['descriptions'],
      examples: [
        x('Le ciel est ____ ici.', 'infini', 'O céu é infinito aqui.'),
        x('Il a une patience ____.', 'infinie', 'Ele tem uma paciência infinita.'),
        x('Les dunes sont ____.', 'infinies', 'As dunas são infinitas.'),
      ],
      explanation: {
        lead: "**Infini** e **infinie** soam iguais. Também é nome: **l'infini**.",
        blocks: [
          block('O símbolo', 'O oito deitado.', [
            ["l'**infini**", 'o infinito'],
          ]),
        ],
      },
    }),
    s('doré', 'adjective', {
      definition: "de la couleur de l'or",
      definitionPt: 'da cor do ouro',
      translationPt: 'dourado', english: 'golden', topics: ['descriptions'],
      examples: [
        x('Le sable devient ____ le matin.', 'doré', 'A areia fica dourada de manhã.'),
        x('La lumière ____ réveille le camp.', 'dorée', 'A luz dourada acorda o acampamento.'),
        x('Ces pains sont bien ____.', 'dorés', 'Estes pães estão bem dourados.'),
      ],
      explanation: {
        lead: 'Vem de **or**, "ouro". Pão assado também fica **doré**.',
        blocks: [
          block('Ouro ou dourado', 'O nome e a cor.', [
            ['une bague en **or**', 'um anel de ouro'],
          ]),
        ],
      },
    }),
    s('poser', 'verb', {
      definition: 'mettre quelque chose sur une surface',
      definitionPt: 'colocar algo sobre uma superfície',
      translationPt: 'pousar, colocar', english: 'to put down', topics: ['actions'],
      antonym: ['prendre', 'pegar'],
      examples: [
        x('____ ton sac dans la tente.', 'Pose', 'Ponha a sua mochila na barraca.', 'i'),
        x('Je peux te ____ une question ?', 'poser', 'Posso fazer uma pergunta a você?', 'inf'),
        x('Il a ____ la théière sur le feu.', 'posé', 'Ele pôs o bule no fogo.', 'pc'),
      ],
      explanation: {
        lead: 'Pergunta em francês não se faz, se "pousa": **poser une question**.',
        blocks: [
          block('Fazer uma pergunta', 'Nunca com "faire".', [
            ['**poser** une question', 'fazer uma pergunta'],
          ]),
        ],
      },
    }),
    s('selle', 'noun', {
      definition: "siège qu'on met sur un cheval ou un chameau",
      definitionPt: 'assento que se põe num cavalo ou camelo',
      translationPt: 'sela, selim', english: 'saddle', gender: 'f', topics: ['transport'],
      examples: [
        x("La ____ n'est pas très confortable.", 'selle', 'A sela não é muito confortável.'),
        x('Attache ton sac à la ____.', 'selle', 'Prenda a sua mochila na sela.', 'i'),
        x('Les ____ sont couvertes de tapis.', 'selles', 'As selas são cobertas de tapetes.'),
      ],
      explanation: {
        lead: '**Selle** de cavalo, de camelo e de bicicleta. **Sel**, sem "-le", é "sal".',
        blocks: [
          block('Sela ou sal', 'Soam iguais!', [
            ['une **selle**', 'uma sela'],
            ['du **sel**', 'sal'],
          ]),
        ],
      },
    }),
    s('compagnie', 'noun', {
      definition: "présence de quelqu'un ; aussi, entreprise",
      definitionPt: 'presença de alguém; também, empresa',
      translationPt: 'companhia', english: 'company', gender: 'f', topics: ['people', 'work'],
      examples: [
        x('Merci pour la ____.', 'compagnie', 'Obrigado pela companhia.'),
        x('Cette chèvre me tient ____.', 'compagnie', 'Esta cabra me faz companhia.'),
        x('Il y a deux ____ de bus.', 'compagnies', 'Há duas companhias de ônibus.'),
      ],
      explanation: {
        lead: '"Fazer companhia" é **tenir compagnie**: segurar, não fazer.',
        blocks: [
          block('Fazer companhia', 'Com "tenir".', [
            ['tu me **tiens** compagnie ?', 'você me faz companhia?'],
          ]),
        ],
      },
    }),
    s('univers', 'noun', {
      definition: 'tout ce qui existe : étoiles, planètes, nous',
      definitionPt: 'tudo o que existe: estrelas, planetas, nós',
      translationPt: 'universo', english: 'universe', gender: 'm', topics: ['nature'],
      examples: [
        x("L'____ est très vieux.", 'univers', 'O universo é muito velho.'),
        x("Sommes-nous seuls dans l'____ ?", 'univers', 'Estamos sozinhos no universo?'),
        x("D'ici, on voit tout l'____.", 'univers', 'Daqui, a gente vê o universo inteiro.'),
      ],
      explanation: {
        lead: 'O "s" final é mudo: "üni-vér".',
        blocks: [
          block('Mundo de alguém', 'Também figurado.', [
            ["c'est mon **univers**", 'é o meu mundo'],
          ]),
        ],
      },
    }),
    s('destin', 'noun', {
      definition: 'ce qui est écrit pour notre vie, selon certains',
      definitionPt: 'o que está escrito para a nossa vida, segundo alguns',
      translationPt: 'destino', english: 'destiny', gender: 'm', topics: ['time'],
      examples: [
        x("C'est le ____ qui t'envoie.", 'destin', 'É o destino que manda você.'),
        x('Elle croit au ____.', 'destin', 'Ela acredita no destino.'),
        x('On choisit un peu son ____.', 'destin', 'A gente escolhe um pouco o seu destino.'),
      ],
      explanation: {
        lead: '**Destin** é sina. O destino da passagem é **la destination**.',
        blocks: [
          block('Dois destinos', 'Sina ou aeroporto.', [
            ['mon **destin**', 'o meu destino'],
            ['ma **destination**', 'o meu destino de viagem'],
          ]),
        ],
      },
    }),
    s('conte', 'noun', {
      definition: 'histoire imaginaire, souvent pour les enfants',
      definitionPt: 'história imaginária, muitas vezes para crianças',
      translationPt: 'conto', english: 'tale', gender: 'm', topics: ['hobbies', 'communication'],
      examples: [
        x('Raconte-nous un ____ du désert.', 'conte', 'Conte para a gente um conto do deserto.', 'i'),
        x('Ce ____ a mille ans.', 'conte', 'Este conto tem mil anos.'),
        x('Les ____ commencent par « il était une fois ».', 'contes', 'Os contos começam com "era uma vez".'),
      ],
      explanation: {
        lead: 'Três gêmeos de som: **conte** (conto), **compte** (conta) e **comte** (conde).',
        blocks: [
          block('Conto de fadas', 'O começo de sempre.', [
            ['un **conte** de fées', 'um conto de fadas'],
          ]),
        ],
      },
    }),
    s('berger', 'noun', {
      definition: 'homme qui garde les moutons ou les chèvres',
      definitionPt: 'homem que cuida das ovelhas ou cabras',
      translationPt: 'pastor', english: 'shepherd', gender: 'm', topics: ['work', 'animals'],
      examples: [
        x('Le ____ compte ses chèvres.', 'berger', 'O pastor conta as suas cabras.'),
        x('Un jeune ____ joue de la flûte.', 'berger', 'Um jovem pastor toca flauta.'),
        x('Les ____ connaissent tous les puits.', 'bergers', 'Os pastores conhecem todos os poços.'),
      ],
      explanation: {
        lead: 'Feminino **bergère**. O pastor de igreja é **le pasteur**.',
        blocks: [
          block('A estrela do pastor', 'Vênus, a primeira a acender.', [
            ["l'étoile du **berger**", "a estrela-d'alva"],
          ]),
        ],
      },
    }),
    s('sensation', 'noun', {
      definition: "ce qu'on sent dans son corps",
      definitionPt: 'o que se sente no corpo',
      translationPt: 'sensação', english: 'sensation', gender: 'f', topics: ['feelings', 'home'],
      examples: [
        x('Quelle ____ de liberté !', 'sensation', 'Que sensação de liberdade!'),
        x("J'ai la ____ de flotter.", 'sensation', 'Tenho a sensação de flutuar.'),
        x('Il aime les ____ fortes.', 'sensations', 'Ele gosta de emoções fortes.'),
      ],
      explanation: {
        lead: '**-tion** soa "siõ" e é feminino.',
        blocks: [
          block('Adrenalina', 'Montanha-russa e afins.', [
            ['des **sensations** fortes', 'emoções fortes'],
          ]),
        ],
      },
    }),
    s('nourriture', 'noun', {
      definition: "tout ce qu'on mange",
      definitionPt: 'tudo o que se come',
      translationPt: 'comida, alimento', english: 'food', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ est cuite dans le sable.', 'nourriture', 'A comida é assada na areia.'),
        x('On a de la ____ pour trois jours.', 'nourriture', 'A gente tem comida para três dias.'),
        x('Les chèvres cherchent leur ____.', 'nourriture', 'As cabras procuram o seu alimento.'),
      ],
      explanation: {
        lead: 'Vem de **nourrir**, "alimentar". Na conversa, é **la bouffe**.',
        blocks: [
          block('Gíria da comida', 'Entre amigos.', [
            ['de la bonne **bouffe**', 'comida boa'],
          ]),
        ],
      },
    }),
    s('poignée', 'noun', {
      definition: "ce qu'on tient dans une main fermée",
      definitionPt: 'o que se segura numa mão fechada',
      translationPt: 'punhado, maçaneta', english: 'handful', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Mets une ____ de menthe.', 'poignée', 'Ponha um punhado de hortelã.', 'i'),
        x('Il reste une ____ de dattes.', 'poignée', 'Resta um punhado de tâmaras.'),
        x("On se salue d'une ____ de main.", 'poignée', 'A gente se cumprimenta com um aperto de mão.'),
      ],
      explanation: {
        lead: 'De **poing**, "punho". Também é a maçaneta da porta.',
        blocks: [
          block('Aperto de mão', 'O cumprimento formal.', [
            ['une **poignée** de main', 'um aperto de mão'],
          ]),
        ],
      },
    }),
    s('réveil', 'noun', {
      definition: "moment où l'on ouvre les yeux ; appareil qui sonne le matin",
      definitionPt: 'momento em que se abrem os olhos; aparelho que toca de manhã',
      translationPt: 'despertar, despertador', english: 'alarm clock', gender: 'm', topics: ['time', 'home'],
      examples: [
        x('Le ____ est à quatre heures !', 'réveil', 'O despertar é às quatro!'),
        x("Mon ____, c'est le chameau.", 'réveil', 'O meu despertador é o camelo.'),
        x("J'ai cassé mon ____.", 'réveil', 'Quebrei o meu despertador.', 'pc'),
      ],
      explanation: {
        lead: '**Réveil** soa "revéi": o "-eil" é "éi".',
        blocks: [
          block('O mesmo final', 'Também no sol.', [
            ['le sol**eil**', 'o sol'],
          ]),
        ],
      },
    }),
    s('jeûne', 'noun', {
      definition: "période où l'on ne mange pas",
      definitionPt: 'período em que não se come',
      translationPt: 'jejum', english: 'fasting', gender: 'm', topics: ['food'],
      examples: [
        x('Le ____ finit au coucher du soleil.', 'jeûne', 'O jejum acaba ao pôr do sol.'),
        x('Pendant le ____, il travaille la nuit.', 'jeûne', 'Durante o jejum, ele trabalha à noite.'),
        x('Des dattes, et le ____ est terminé.', 'jeûne', 'Umas tâmaras, e o jejum acabou.'),
      ],
      explanation: {
        lead: '**Jeûne** (jejum) tem chapéu; **jeune** (jovem), não.',
        blocks: [
          block('Café da manhã', 'O jejum que se quebra.', [
            ['le petit-dé**jeuner**', 'o café da manhã'],
          ]),
        ],
      },
    }),
    s('honneur', 'noun', {
      definition: "sentiment d'être respecté ; grand respect",
      definitionPt: 'sentimento de ser respeitado; grande respeito',
      translationPt: 'honra', english: 'honor', gender: 'm', topics: ['feelings'],
      examples: [
        x("C'est un ____ de manger avec vous.", 'honneur', 'É uma honra comer com vocês.'),
        x("Elle a donné sa parole d'____.", 'honneur', 'Ela deu a sua palavra de honra.', 'pc'),
        x('On fait ____ au repas.', 'honneur', 'A gente faz jus à refeição.'),
      ],
      explanation: {
        lead: 'Masculino: **un honneur**. O "h" é mudo: "o-nör".',
        blocks: [
          block('Em homenagem', 'Muito usado.', [
            ['en ton **honneur**', 'em sua homenagem'],
          ]),
        ],
      },
    }),
    s('seconde', 'noun', {
      definition: "soixantième partie d'une minute",
      definitionPt: 'sexagésima parte de um minuto',
      translationPt: 'segundo', english: 'second', gender: 'f', topics: ['time'],
      examples: [
        x('Attends une ____ !', 'seconde', 'Espere um segundo!', 'i'),
        x('Le soleil disparaît en dix ____.', 'secondes', 'O sol some em dez segundos.'),
        x('Cette ____ a changé ma vie.', 'seconde', 'Este segundo mudou a minha vida.', 'pc'),
      ],
      explanation: {
        lead: 'Escreve-se "c", fala-se "g": **seconde** soa "sögõd".',
        blocks: [
          block('O "c" que soa "g"', 'Só nesta família.', [
            ['la **seconde** fois', 'a segunda vez'],
          ]),
        ],
      },
    }),
    s('position', 'noun', {
      definition: "endroit exact, ou façon d'être placé",
      definitionPt: 'lugar exato, ou jeito de estar colocado',
      translationPt: 'posição', english: 'position', gender: 'f', topics: ['places'],
      examples: [
        x('Donne-moi ta ____ exacte.', 'position', 'Me dê a sua posição exata.', 'i'),
        x("Je change de ____ : j'ai mal au dos.", 'position', 'Mudo de posição: estou com dor nas costas.'),
        x('La ____ des étoiles change.', 'position', 'A posição das estrelas muda.'),
      ],
      explanation: {
        lead: '**Position** no mapa, no corpo e na opinião.',
        blocks: [
          block('Trocar de lado', 'Em debate.', [
            ['prendre **position**', 'tomar posição'],
          ]),
        ],
      },
    }),
    s('direction', 'noun', {
      definition: "côté vers où l'on va",
      definitionPt: 'lado para onde se vai',
      translationPt: 'direção', english: 'direction', gender: 'f', topics: ['places', 'transport'],
      examples: [
        x('Tu es sûr de la ____ ?', 'direction', 'Você tem certeza da direção?'),
        x('Toutes les ____ se ressemblent.', 'directions', 'Todas as direções se parecem.'),
        x('Dans quelle ____ est le puits ?', 'direction', 'Em que direção fica o poço?'),
      ],
      explanation: {
        lead: 'No metrô, a linha se escolhe pelo fim: **direction Nation**.',
        blocks: [
          block('Quem manda', 'Também é a diretoria.', [
            ['parler à la **direction**', 'falar com a diretoria'],
          ]),
        ],
      },
    }),
    s('campement', 'noun', {
      definition: "endroit où l'on dort sous des tentes",
      definitionPt: 'lugar onde se dorme em barracas',
      translationPt: 'acampamento', english: 'camp', gender: 'm', topics: ['places'],
      examples: [
        x('Le ____ est derrière la dune.', 'campement', 'O acampamento fica atrás da duna.'),
        x('Le feu brûle au milieu du ____.', 'campement', 'O fogo arde no meio do acampamento.'),
        x('Les nomades démontent le ____.', 'campement', 'Os nômades desmontam o acampamento.'),
      ],
      explanation: {
        lead: '**Campement** é o lugar armado; **le camping**, o de férias, com chuveiro.',
        blocks: [
          block('Com chuveiro', 'Férias na França.', [
            ['un **camping** au bord de la mer', 'um camping à beira-mar'],
          ]),
        ],
      },
    }),
    s('rosée', 'noun', {
      definition: "petites gouttes d'eau du matin sur les plantes",
      definitionPt: 'gotinhas de água da manhã nas plantas',
      translationPt: 'orvalho', english: 'dew', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ brille sur la tente.', 'rosée', 'O orvalho brilha na barraca.'),
        x('Le scarabée boit la ____.', 'rosée', 'O escaravelho bebe o orvalho.'),
        x('Il y a de la ____, même ici !', 'rosée', 'Tem orvalho, até aqui!'),
      ],
      explanation: {
        lead: '**Rosée** é o orvalho; **rosé**, o vinho; **rose**, a flor e a cor.',
        blocks: [
          block('Rosé', 'Sem o "-e".', [
            ['un verre de **rosé**', 'uma taça de vinho rosé'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('À la belle étoile', {
      definition: 'dehors, sans tente',
      definitionPt: 'Está calor na barraca, e alguém puxa o colchão para fora.',
      translationPt: 'ao relento, sob as estrelas', english: 'under the stars', topics: ['nature', 'time'],
      example: { text: 'Ce soir, on dort à la belle ____.', answer: 'étoile', wrong: ['étoiles', 'toile', 'lune'], pt: 'Esta noite, a gente dorme sob as estrelas.' },
      explanation: {
        lead: '"À bela estrela": o hotel de mil estrelas.',
        blocks: [
          block('Avaliação do hotel', 'Uma ou mil.', [
            ['un hôtel cinq **étoiles**', 'um hotel cinco estrelas'],
          ]),
        ],
      },
    }),
    p('Je meurs de soif', {
      definition: 'quand on a très envie de boire',
      definitionPt: 'Você acaba de subir a duna mais alta.',
      translationPt: 'estou morrendo de sede', english: "I'm dying of thirst", topics: ['home', 'food'],
      example: { text: 'Vite, ta gourde, je meurs de ____ !', answer: 'soif', wrong: ['froid', 'faim', 'seuil'], pt: 'Rápido, o seu cantil, estou morrendo de sede!' },
      explanation: {
        lead: 'Troque a última palavra: de **faim**, de **froid**, de **peur**.',
        blocks: [
          block('Morrer de tudo', 'Um molde pronto.', [
            ['je meurs de **faim**', 'estou morrendo de fome'],
          ]),
        ],
      },
    }),
    p('Fais de beaux rêves', {
      definition: 'pour souhaiter une bonne nuit',
      definitionPt: 'O fogo apaga e cada um vai para o seu colchão.',
      translationPt: 'tenha bons sonhos', english: 'Sweet dreams', topics: ['greetings', 'time'],
      example: { text: 'Bonne nuit, fais de beaux ____.', answer: 'rêves', wrong: ['rêve', 'rives', 'rouges'], pt: 'Boa noite, tenha bons sonhos.' },
      explanation: {
        lead: 'Para um grupo: **faites de beaux rêves**.',
        blocks: [
          block('Boa noite', 'Só para dormir.', [
            ['bonne **nuit**', 'boa noite (ao dormir)'],
            ['bonne **soirée**', 'boa noite (ao sair)'],
          ]),
        ],
      },
    }),
    p('Il fait un froid de canard', {
      definition: 'quand il fait très froid',
      definitionPt: 'São três da manhã no deserto, sem casaco.',
      translationPt: 'faz um frio de rachar', english: "It's freezing", topics: ['nature'],
      example: { text: 'Prends ta couverture, il fait un froid de ____.', answer: 'canard', wrong: ['cafard', 'canards', 'renard'], pt: 'Pegue o seu cobertor, está um frio de rachar.' },
      explanation: {
        lead: '"Frio de pato": é quando se caçavam os patos, parados no lago gelado.',
        blocks: [
          block('E no calor?', 'O contrário.', [
            ['il fait une chaleur à **crever**', 'está um calor de matar'],
          ]),
        ],
      },
    }),
    p("C'est tombé du ciel", {
      definition: 'quand une chose arrive au bon moment',
      definitionPt: 'Acabou a água, e aparece um pastor com um cantil.',
      translationPt: 'caiu do céu', english: "It's a godsend", topics: ['time', 'feelings'],
      example: { text: "Ton thé, c'est tombé du ____ !", answer: 'ciel', wrong: ['sel', 'cil', 'ciels'], pt: 'O seu chá caiu do céu!' },
      explanation: {
        lead: 'Igual ao português, estrela por estrela.',
        blocks: [
          block('Cair das nuvens', 'É levar um susto.', [
            ['je suis tombé des **nues**', 'caí das nuvens'],
          ]),
        ],
      },
    }),
    p('On se repose un peu ?', {
      definition: 'pour proposer une pause',
      definitionPt: 'Todos suam, e o camelo também.',
      translationPt: 'vamos descansar um pouco?', english: 'Shall we rest a bit?', topics: ['communication', 'home'],
      example: { text: 'Je suis fatigué, on se ____ un peu ?', answer: 'repose', wrong: ['reposer', 'reposent', 'repousse'], pt: 'Estou cansado, vamos descansar um pouco?' },
      explanation: {
        lead: '**On** + presente com pergunta = "vamos...?".',
        blocks: [
          block('Sugestões prontas', 'O mesmo molde.', [
            ['on **mange** ?', 'vamos comer?'],
          ]),
        ],
      },
    }),
    p('Il fait bon ici', {
      definition: 'quand la température est agréable',
      definitionPt: 'O sol baixou e o ar está perfeito.',
      translationPt: 'está gostoso aqui', english: "It's nice here", topics: ['nature'],
      example: { text: 'Sous les palmiers, il fait ____.', answer: 'bon', wrong: ['bien', 'bonne', 'beau'], pt: 'Debaixo das palmeiras, está gostoso.' },
      explanation: {
        lead: '**Il fait bon**: nem frio nem calor. **Il fait beau** é céu azul.',
        blocks: [
          block('Bom ou bonito', 'Corpo ou céu.', [
            ['il fait **bon**', 'a temperatura está gostosa'],
            ['il fait **beau**', 'o tempo está bonito'],
          ]),
        ],
      },
    }),
    p('Laisse-moi deviner', {
      definition: "avant de dire ce qu'on imagine",
      definitionPt: 'O guia sorri, com as mãos atrás das costas.',
      translationPt: 'deixa eu adivinhar', english: 'Let me guess', topics: ['communication'],
      example: { text: 'Laisse-moi ____ : encore du thé ?', answer: 'deviner', wrong: ['devenir', 'devine', 'devoir'], pt: 'Deixa eu adivinhar: mais chá?' },
      explanation: {
        lead: '**Deviner** é adivinhar; **devenir**, virar, tornar-se. Trocam-se só as vogais.',
        blocks: [
          block('Adivinha!', 'No imperativo.', [
            ['**devine** qui est là !', 'adivinha quem está aí!'],
          ]),
        ],
      },
    }),
    p('Ça me change les idées', {
      definition: 'quand une activité fait oublier les problèmes',
      definitionPt: 'Sem celular, sem trânsito, sem chefe.',
      translationPt: 'isso me distrai', english: 'It takes my mind off things', topics: ['feelings'],
      example: { text: 'Marcher ici, ça me change les ____.', answer: 'idées', wrong: ['idée', 'îles', 'aides'], pt: 'Andar aqui me distrai.' },
      explanation: {
        lead: '"Muda as minhas ideias": areja a cabeça, não a opinião.',
        blocks: [
          block('Mudar de opinião', 'É outra coisa.', [
            ["j'ai changé d'**avis**", 'mudei de ideia'],
          ]),
        ],
      },
    }),
    p('Dormir à poings fermés', {
      definition: 'pour un sommeil très profond',
      definitionPt: 'O camelo grita, o vento uiva, e o colega nem se mexe.',
      translationPt: 'dormir como uma pedra', english: 'to sleep like a log', topics: ['home'],
      example: { text: 'Il dort à poings ____.', answer: 'fermés', wrong: ['fermé', 'fermiers', 'formés'], pt: 'Ele dorme como uma pedra.' },
      explanation: {
        lead: '"De punhos fechados", como um bebê.',
        blocks: [
          block('Outra comparação', 'De bicho.', [
            ['dormir comme un **loir**', 'dormir como um arganaz'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('merzouga-chameau', 'Mon premier chameau', {
      cefr: 'B1',
      summaryPt: 'Na beira da duna: como subir, o nome do camelo e o turbante',
      topics: ['animals', 'transport'],
      dialogue: {
        scene: "Un guide t'aide à monter sur ton chameau.",
        scenePt: 'Um guia ajuda você a montar no seu camelo.',
        partner: { name: 'Hassan, guide de caravane', icon: '🐪' },
        turns: [
          { speaker: 'them', text: 'Voilà ton ami pour trois jours !', pt: 'Aqui está o seu amigo por três dias!' },
          { speaker: 'you', text: "Bonjour, toi ! Il s'appelle comment ?", pt: 'Oi, você! Como ele se chama?', wrong: ['Bonjour, toi ! Il appelle comment ?', "Bonjour, toi ! Il s'appelle combien ?", 'Bonjour, toi ! Il est appelé qui ?'] },
          { speaker: 'them', text: 'Bob Marley. À cause des cheveux.', pt: 'Bob Marley. Por causa do cabelo.' },
          { speaker: 'you', text: "Enchanté, Bob ! La ____ n'est pas très confortable.", answer: 'selle', wrong: ['selles', 'sel', 'salle'], pt: 'Prazer, Bob! A sela não é muito confortável.' },
          { speaker: 'them', text: "Tu vas t'habituer. Monte, doucement !", pt: 'Você vai se acostumar. Suba, devagar!' },
          { speaker: 'you', text: 'Voilà, je suis assis. Et maintenant ?', pt: 'Pronto, estou sentado. E agora?', wrong: ["Voilà, je suis s'assis. Et maintenant ?", "Voilà, j'ai assis. Et maintenant ?", 'Voilà, je suis assis. Et maintien ?'] },
          { speaker: 'them', text: "Il se lève par l'arrière. Attention... hop !", pt: 'Ele se levanta por trás. Cuidado... upa!' },
          { speaker: 'you', text: 'Oh là là ! Quelle ____ de liberté !', answer: 'sensation', wrong: ['sensations', 'sentier', 'semaine'], pt: 'Uau! Que sensação de liberdade!' },
          { speaker: 'them', text: "Tu n'es pas tombé, bravo ! Prends ce tissu bleu.", pt: 'Você não caiu, parabéns! Pegue este pano azul.' },
          { speaker: 'you', text: 'Pour la tête ? Mes ____ tombent toujours.', answer: 'turbans', wrong: ['turban', 'tuiles', 'trains'], pt: 'Para a cabeça? Os meus turbantes sempre caem.' },
          { speaker: 'them', text: 'Je vais te montrer. Là, tu es beau !', pt: 'Vou mostrar. Pronto, você está bonito!' },
          { speaker: 'you', text: 'Merci, Hassan. Dans quelle ____ est le puits ?', answer: 'direction', wrong: ['directions', 'directeur', 'création'], pt: 'Obrigado, Hassan. Em que direção fica o poço?' },
          { speaker: 'them', text: "Demande à Bob. C'est lui qui conduit !", pt: 'Pergunte ao Bob. É ele que dirige!' },
        ],
      },
    }),
    frenchDialogue('merzouga-theiere', 'Trois verres de thé', {
      cefr: 'B1',
      summaryPt: 'Na tenda da família nômade: o chá, as tâmaras e a honra da casa',
      topics: ['food', 'greetings'],
      dialogue: {
        scene: "Une famille de nomades t'invite sous sa tente.",
        scenePt: 'Uma família nômade convida você para a tenda dela.',
        partner: { name: 'Rkia, nomade', icon: '🫖' },
        turns: [
          { speaker: 'them', text: 'Entre, entre ! Tu dois avoir soif.', pt: 'Entre, entre! Você deve estar com sede.' },
          { speaker: 'you', text: 'Bonjour, madame. Vite, ta gourde, je meurs de ____ !', answer: 'soif', wrong: ['froid', 'faim', 'seuil'], pt: 'Bom dia, senhora. Rápido, o seu cantil, estou morrendo de sede!' },
          { speaker: 'them', text: 'Alors, un verre. Il est très chaud.', pt: 'Então, um copo. Está bem quente.' },
          { speaker: 'you', text: "Oh, c'est bon ! Ça sent bon la ____.", answer: 'menthe', wrong: ['menthes', 'mètre', 'mère'], pt: 'Ah, que bom! Está um cheiro bom de hortelã.' },
          { speaker: 'them', text: "C'est la mienne, de l'oasis. Et mange, mange !", pt: 'É a minha, do oásis. E coma, coma!' },
          { speaker: 'you', text: "Merci. C'est un ____ de manger avec vous.", answer: 'honneur', wrong: ['honneurs', 'bonheur', 'conteur'], pt: 'Obrigado. É uma honra comer com vocês.' },
          { speaker: 'them', text: "L'honneur est pour nous. Goûte ça.", pt: 'A honra é nossa. Prove isto.' },
          { speaker: 'you', text: "C'est du miel ? Ah non, c'est une datte !", pt: 'É mel? Ah, não, é uma tâmara!', wrong: ["C'est du miel ? Ah non, c'est une date de jour !", "C'est de miel ? Ah non, c'est un datte !", "C'est le mieux ? Ah non, c'est une datte !"] },
          { speaker: 'them', text: 'Le premier thé est fort comme la vie. Voici le deuxième.', pt: 'O primeiro chá é forte como a vida. Aqui está o segundo.' },
          { speaker: 'you', text: 'Laisse-moi ____ : encore du thé ?', answer: 'deviner', wrong: ['devenir', 'devine', 'devoir'], pt: 'Deixa eu adivinhar: mais chá?' },
          { speaker: 'them', text: "Bien sûr ! Le deuxième est doux comme l'amour.", pt: 'Claro! O segundo é doce como o amor.' },
          { speaker: 'you', text: 'Et le troisième ?', pt: 'E o terceiro?', wrong: ['Et le troisième fois ?', 'Et la troisième thé ?', 'Et le trois ?'] },
          { speaker: 'them', text: 'Le troisième, tu le bois sans parler, et tu regardes le sable.', pt: 'O terceiro, você bebe sem falar, olhando a areia.' },
        ],
      },
    }),
    frenchDialogue('merzouga-scarabee', 'Le réveil de Bob', {
      cefr: 'B1',
      summaryPt: 'Quatro da manhã: o frio, os sapatos e o nascer do sol na duna',
      topics: ['time', 'nature'],
      dialogue: {
        scene: "Il est quatre heures, et quelqu'un secoue ta tente.",
        scenePt: 'São quatro horas, e alguém sacode a sua barraca.',
        partner: { name: 'Moha, cuisinier du camp', icon: '🍳' },
        turns: [
          { speaker: 'them', text: "Debout ! Le soleil n'attend personne !", pt: 'De pé! O sol não espera ninguém!' },
          { speaker: 'you', text: 'Déjà ? Prends ta couverture, il fait un froid de ____.', answer: 'canard', wrong: ['cafard', 'canards', 'renard'], pt: 'Já? Pegue o seu cobertor, está um frio de rachar.' },
          { speaker: 'them', text: 'Mets ton manteau et bois ça. Et tes chaussures...', pt: 'Vista o casaco e beba isto. E os seus sapatos...' },
          { speaker: 'you', text: 'Je sais, je les secoue ! Un ____ dort sous la pierre.', answer: 'scorpion', wrong: ['scorpions', 'sculpture', 'accordéon'], pt: 'Eu sei, eu sacudo! Um escorpião dorme debaixo da pedra.' },
          { speaker: 'them', text: 'Exactement. Hier, il y en avait un dans ma casserole !', pt: 'Exatamente. Ontem, tinha um na minha panela!' },
          { speaker: 'you', text: "Dans la casserole ? On a de la ____ pour trois jours. Sans lui, j'espère !", answer: 'nourriture', wrong: ['nourritures', 'voiture', 'courrier'], pt: 'Na panela? A gente tem comida para três dias. Sem ele, espero!' },
          { speaker: 'them', text: 'Sans lui, promis. Allez, on monte !', pt: 'Sem ele, prometo. Vamos, subindo!' },
          { speaker: 'you', text: "Regarde, un petit renard est passé ! Cette ____ est celle d'un renard.", answer: 'empreinte', wrong: ['empreintes', 'employé', 'empereur'], pt: 'Olhe, uma raposinha passou! Esta pegada é de uma raposa.' },
          { speaker: 'them', text: 'Tu apprends vite. Et voilà le soleil !', pt: 'Você aprende rápido. E aí está o sol!' },
          { speaker: 'you', text: "Le sable devient ____ le matin. C'est magnifique.", answer: 'doré', wrong: ['dorée', 'dorés', 'doué'], pt: 'A areia fica dourada de manhã. É magnífico.' },
          { speaker: 'them', text: 'Je le vois chaque jour, et je pleure chaque jour.', pt: 'Vejo todo dia, e choro todo dia.' },
          { speaker: 'you', text: "C'est le sable dans tes yeux, Moha !", pt: 'É a areia nos seus olhos, Moha!', wrong: ["C'est le sable dans ton yeux, Moha !", "C'est la sable dans tes yeux, Moha !", "C'est le sable dans tes œils, Moha !"] },
          { speaker: 'them', text: 'Chut ! Ne le dis à personne.', pt: 'Psiu! Não conte a ninguém.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Guide Itto te lance un défi : retrouver le campement en lisant les étoiles.',
      scenePt: 'A Guia Itto lança um desafio: achar o acampamento lendo as estrelas.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Éteins ta lampe. Que vois-tu ?', pt: 'Apague a lanterna. O que você vê?' },
        { speaker: 'you', text: "Mille étoiles ____ au-dessus de nous. C'est incroyable.", answer: 'scintillent', wrong: ['scintille', 'scintiller', 'scintillons'], pt: 'Mil estrelas cintilam acima de nós. É incrível.' },
        { speaker: 'them', text: 'Maintenant, cherche celle qui ne bouge pas.', pt: 'Agora, procure a que não se mexe.' },
        { speaker: 'you', text: 'La ____ des étoiles change. Mais celle-là, non !', answer: 'position', wrong: ['positions', 'potion', 'poisson'], pt: 'A posição das estrelas muda. Mas aquela, não!' },
        { speaker: 'them', text: "Bravo ! C'est l'étoile du Nord. Le camp est de quel côté ?", pt: 'Muito bem! É a estrela do Norte. De que lado fica o acampamento?' },
        { speaker: 'you', text: 'Le ____ est derrière la dune. Je crois.', answer: 'campement', wrong: ['campements', 'camionnette', 'camion'], pt: 'O acampamento fica atrás da duna. Acho.' },
        { speaker: 'them', text: 'Tu crois ou tu sais ? Il y a cent dunes.', pt: 'Acha ou sabe? Há cem dunas.' },
        { speaker: 'you', text: 'Toutes les ____ se ressemblent. Au secours !', answer: 'directions', wrong: ['direction', 'directeurs', 'dictionnaires'], pt: 'Todas as direções se parecem. Socorro!' },
        { speaker: 'them', text: 'Respire. Tes pieds, tes yeux, ton nez.', pt: 'Respire. Os seus pés, os seus olhos, o seu nariz.' },
        { speaker: 'you', text: 'Mon nez... Ça sent le pain ! Le pain cuit sous la ____.', answer: 'braise', wrong: ['braises', 'bras', 'branche'], pt: 'O meu nariz... Está com cheiro de pão! O pão assa debaixo da brasa.' },
        { speaker: 'them', text: 'Très bien ! Et les traces par terre ?', pt: 'Muito bem! E as marcas no chão?' },
        { speaker: 'you', text: 'Le vent efface nos ____. Mais je vois celles de Bob !', answer: 'empreintes', wrong: ['empreinte', 'employés', 'empereurs'], pt: 'O vento apaga as nossas pegadas. Mas estou vendo as do Bob!' },
        { speaker: 'them', text: "Un pied de chameau, c'est une assiette. Marche !", pt: 'Uma pata de camelo é um prato. Ande!' },
        { speaker: 'you', text: 'On monte encore ? Je suis fatigué, on se ____ un peu ?', answer: 'repose', wrong: ['reposer', 'reposent', 'repousse'], pt: 'Vamos subir mais? Estou cansado, vamos descansar um pouco?' },
        { speaker: 'them', text: "Une minute. Écoute... Rien. C'est beau, non ?", pt: 'Um minuto. Escute... Nada. É bonito, não?' },
        { speaker: 'you', text: 'Ce silence paraît ____. Je vois la lumière du feu, là-bas !', answer: 'éternel', wrong: ['éternelle', 'éternels', 'étranger'], pt: 'Este silêncio parece eterno. Estou vendo a luz do fogo, lá longe!' },
        { speaker: 'them', text: 'Voilà. Tu peux dire que tu connais le ciel... un peu.', pt: 'Pronto. Você pode dizer que conhece o céu... um pouco.' },
      ],
    },
    {
      scene: "Le soir, au coin du feu, Guide Itto et toi, vous parlez de l'univers.",
      scenePt: 'À noite, ao pé do fogo, você e a Guia Itto conversam sobre o universo.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Approche, les nuits sont froides ici.', pt: 'Chegue mais perto, as noites são frias aqui.' },
        { speaker: 'you', text: 'Merci. Le feu nous ____.', answer: 'réchauffe', wrong: ['réchauffez', 'réchauffions', 'réchauffent'], pt: 'Obrigado. O fogo nos aquece.' },
        { speaker: 'them', text: 'Ma grand-mère disait : le feu est un ami qui parle peu.', pt: 'A minha avó dizia: o fogo é um amigo que fala pouco.' },
        { speaker: 'you', text: 'Elle était nomade, elle aussi ?', pt: 'Ela também era nômade?', wrong: ['Elle était nomade, elle si ?', 'Elle a été nomade, il aussi ?', 'Elle étais nomade, elle aussi ?'] },
        { speaker: 'them', text: 'Toute sa vie. Quarante enfants et petits-enfants, et pas une porte.', pt: 'A vida toda. Quarenta filhos e netos, e nenhuma porta.' },
        { speaker: 'you', text: "Les ____ suivent la pluie. C'est ça ?", answer: 'nomades', wrong: ['nomade', 'noms', 'nords'], pt: 'Os nômades seguem a chuva. É isso?' },
        { speaker: 'them', text: "La pluie, et l'herbe. Et toi, qu'est-ce que tu suis ?", pt: 'A chuva e o capim. E você, segue o quê?' },
        { speaker: 'you', text: 'Un vieux bus jaune et une carte. Tu crois au destin ?', pt: 'Um velho ônibus amarelo e um mapa. Você acredita no destino?', wrong: ['Un bus vieux jaune et une carte. Tu crois le destin ?', 'Un vieux bus jaune et une carte. Tu crois dans destin ?', 'Un vieux jaune bus et une lettre. Tu crois au destin ?'] },
        { speaker: 'them', text: "Moi ? J'y crois le soir. Le matin, je regarde la carte.", pt: 'Eu? Acredito à noite. De manhã, olho o mapa.' },
        { speaker: 'you', text: "Sommes-nous seuls dans l'____ ?", answer: 'univers', wrong: ['hiver', 'anniversaire', 'usine'], pt: 'Estamos sozinhos no universo?' },
        { speaker: 'them', text: "Je l'ai demandé à une étoile. Elle n'a pas répondu.", pt: 'Perguntei a uma estrela. Ela não respondeu.' },
        { speaker: 'you', text: 'On se sent petit devant cette ____.', answer: 'immensité', wrong: ['immensités', 'immeuble', 'identité'], pt: 'A gente se sente pequeno diante desta imensidão.' },
        { speaker: 'them', text: 'Petit, oui. Mais assis à la meilleure place !', pt: 'Pequeno, sim. Mas sentado no melhor lugar!' },
        { speaker: 'you', text: "C'est vrai. Raconte-nous un ____ du désert.", answer: 'conte', wrong: ['contes', 'côté', 'congé'], pt: 'É verdade. Conte para a gente um conto do deserto.' },
        { speaker: 'them', text: 'Il était une fois une dune qui voulait voir la mer...', pt: 'Era uma vez uma duna que queria ver o mar...' },
        { speaker: 'you', text: "Et le vent l'a aidée ?", pt: 'E o vento a ajudou?', wrong: ["Et le vent l'a aidé elle ?", "Et la vent l'a aidée ?", 'Et le vent a la aidée ?'] },
        { speaker: 'them', text: 'Grain par grain. Elle marche encore, et on dort dessus. Bonne nuit !', pt: 'Grão a grão. Ela ainda está andando, e a gente dorme em cima. Boa noite!' },
        { speaker: 'you', text: 'Bonne nuit, fais de beaux ____. Et la dune aussi !', answer: 'rêves', wrong: ['rêve', 'rives', 'rouges'], pt: 'Boa noite, tenha bons sonhos. E a duna também!' },
        { speaker: 'them', text: 'Elle rêve de vagues, comme toujours.', pt: 'Ela sonha com ondas, como sempre.' },
      ],
    },
    {
      scene: "Au milieu du désert, il ne reste qu'une gourde. Guide Itto t'apprend à survivre.",
      scenePt: 'No meio do deserto, só resta um cantil. A Guia Itto ensina você a sobreviver.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Le puits est sec. Ne panique pas.', pt: 'O poço está seco. Não entre em pânico.' },
        { speaker: 'you', text: 'Ma ____ est vide. Et la tienne ?', answer: 'gourde', wrong: ['gourdes', 'gorge', 'goût'], pt: 'O meu cantil está vazio. E o seu?' },
        { speaker: 'them', text: 'À moitié pleine. Alors, première règle ?', pt: 'Pela metade. Então, primeira regra?' },
        { speaker: 'you', text: 'Ici, on ____ chaque goutte.', answer: 'économise', wrong: ['économiser', 'économisons', 'économisez'], pt: 'Aqui, a gente economiza cada gota.' },
        { speaker: 'them', text: 'Parfait. Et on ne parle pas pour rien.', pt: 'Perfeito. E não se fala à toa.' },
        { speaker: 'you', text: 'Regarde ! Ce lac est un ____. Ou pas ?', answer: 'mirage', wrong: ['mirages', 'miracle', 'minaret'], pt: 'Olhe! Este lago é uma miragem. Ou não?' },
        { speaker: 'them', text: "C'en est un. Un vrai lac a des oiseaux.", pt: 'É uma, sim. Lago de verdade tem pássaros.' },
        { speaker: 'you', text: "D'accord. L'____ est à deux heures de marche.", answer: 'oasis', wrong: ['avis', 'occasion', 'ami'], pt: 'Certo. O oásis fica a duas horas de caminhada.' },
        { speaker: 'them', text: "À deux heures, oui. Mais pas à midi ! On attend l'ombre.", pt: 'A duas horas, sim. Mas não ao meio-dia! Vamos esperar a sombra.' },
        { speaker: 'you', text: "Je peux m'allonger sous le chameau ?", pt: 'Posso me deitar debaixo do camelo?', wrong: ["Je peux s'allonger sous le chameau ?", "Je peux m'allonger dessous le chameau ?", "Je peux m'allonge sous le chameau ?"] },
        { speaker: 'them', text: "C'est la meilleure ombre du monde. Demande-lui d'abord.", pt: 'É a melhor sombra do mundo. Peça a ele primeiro.' },
        { speaker: 'you', text: "Il a dit oui ! Et lui, il n'a pas soif ?", pt: 'Ele disse que sim! E ele, não está com sede?', wrong: ["Il a dit oui ! Et lui, il n'est pas soif ?", "Il a dit si ! Et il, il n'a pas soif ?", "Il a dit oui ! Et lui, il n'a pas de la soif ?"] },
        { speaker: 'them', text: 'Il a bu cent litres hier. Il se moque de nous.', pt: 'Ele bebeu cem litros ontem. Está rindo da gente.' },
        { speaker: 'you', text: "Itto, quelqu'un arrive avec de l'eau ! Les ____ connaissent tous les puits.", answer: 'bergers', wrong: ['berger', 'bébés', 'beurres'], pt: 'Itto, está vindo alguém com água! Os pastores conhecem todos os poços.' },
        { speaker: 'them', text: "Et moi, je l'appelais depuis une heure, avec mon miroir.", pt: 'E eu o chamava há uma hora, com o meu espelho.' },
        { speaker: 'you', text: "Ton thé, c'est tombé du ____ ! Merci, monsieur !", answer: 'ciel', wrong: ['sel', 'cil', 'ciels'], pt: 'O seu chá caiu do céu! Obrigado, senhor!' },
        { speaker: 'them', text: "Le ciel aide ceux qui ont un miroir. Bois avant d'avoir soif !", pt: 'O céu ajuda quem tem um espelho. Beba antes de ter sede!' },
      ],
    },
  ],
}
