import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 75: Étretat. The cliffs: a gentleman burglar, painters and secrets.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:25'].boss

export const phase75: Phase = {
  id: 'fr:b2:25',
  number: 75,
  cefr: 'B2',
  city: 'Étretat',
  region: 'França',
  arrival: 'As falésias brancas formam um arco sobre o mar, e uma agulha de pedra guarda segredos. No para-brisa do micro-ônibus aparece um bilhete perfumado: "Volante devolvido. Feio demais. A."',
  senses: [
    s('cambrioler', 'verb', {
      definition: 'voler dans une maison',
      definitionPt: 'roubar numa casa',
      translationPt: 'assaltar (casa), arrombar', english: 'to burgle', topics: ['actions'],
      examples: [
        x('Il ____ en chaussettes, par politesse.', 'cambriole', 'Ele assalta de meias, por educação.'),
        x('On nous a ____, il a fait la vaisselle.', 'cambriolés', 'Assaltaram a nossa casa, ele lavou a louça.', 'pc'),
        x('On ne va pas ____ une grand-mère !', 'cambrioler', 'Não vamos assaltar uma avó!', 'inf'),
      ],
      explanation: {
        lead: 'Só casas e lojas. Na rua é **voler**. Quem faz: **un cambrioleur**.',
        blocks: [
          block('Quem faz', 'De luvas.', [
            ['un **cambrioleur** élégant', 'um ladrão elegante'],
          ]),
        ],
      },
    }),
    s('dérober', 'verb', {
      definition: 'voler (mot élégant)',
      definitionPt: 'roubar (palavra elegante)',
      translationPt: 'furtar', english: 'to steal', topics: ['actions'],
      examples: [
        x('Il ____ un collier et laisse une rose.', 'dérobe', 'Ele furta um colar e deixa uma rosa.'),
        x("On lui a ____ un baiser sous l'arche.", 'dérobé', 'Furtaram dele um beijo debaixo do arco.', 'pc'),
        x('Son regard se ____ à la question.', 'dérobe', 'O olhar dele foge da pergunta.'),
      ],
      explanation: {
        lead: 'Também **se dérober**, escapulir. **Un escalier dérobé** é uma escada secreta!',
        blocks: [
          block('A escada', 'Atrás da estante.', [
            ['un escalier **dérobé**', 'uma escada secreta'],
          ]),
        ],
      },
    }),
    s('déjouer', 'verb', {
      definition: 'faire échouer un plan',
      definitionPt: 'fazer um plano fracassar',
      translationPt: 'frustrar, driblar', english: 'to foil', topics: ['actions'],
      examples: [
        x('Une vieille dame ____ le vol avec son sac.', 'déjoue', 'Uma velhinha frustra o roubo com a bolsa.'),
        x("Le chat a ____ l'alarme.", 'déjoué', 'O gato driblou o alarme.', 'pc'),
        x('Pour ____ un piège, regarde ses pieds.', 'déjouer', 'Para escapar de uma armadilha, olhe para os pés.', 'inf'),
      ],
      explanation: {
        lead: '**Dé-** + **jouer**: desfazer o jogo do outro.',
        blocks: [
          block('O jogo', 'O verbo dentro.', [
            ["**jouer** un tour à quelqu'un", 'pregar uma peça em alguém'],
          ]),
        ],
      },
    }),
    s('éroder', 'verb', {
      definition: 'user peu à peu, comme la mer use la pierre',
      definitionPt: 'gastar aos poucos, como o mar gasta a pedra',
      translationPt: 'erodir, corroer', english: 'to erode', topics: ['nature'],
      examples: [
        x('La mer ____ la falaise, grain par grain.', 'érode', 'O mar corrói a falésia, grão por grão.'),
        x('Le vent a ____ le visage de la statue.', 'érodé', 'O vento corroeu o rosto da estátua.', 'pc'),
        x('Le doute peut ____ une amitié.', 'éroder', 'A dúvida pode corroer uma amizade.', 'inf'),
      ],
      explanation: {
        lead: "O nome: **l'érosion**. Nas falésias, fique longe da borda: ela cai mesmo!",
        blocks: [
          block('A placa', 'Leve a sério.', [
            ["risque d'**éboulement**", 'risco de desmoronamento'],
          ]),
        ],
      },
    }),
    s('se briser', 'verb', {
      definition: 'se casser en morceaux',
      definitionPt: 'quebrar-se em pedaços',
      translationPt: 'quebrar-se, partir-se', english: 'to shatter', topics: ['actions', 'feelings'],
      examples: [
        x("Les vagues se ____ sur l'Aiguille.", 'brisent', 'As ondas quebram na Agulha.'),
        x("Le miroir s'est ____ : sept ans de malheur.", 'brisé', 'O espelho se quebrou: sete anos de azar.', 'pc'),
        x('Attention, ce vase va se ____ !', 'briser', 'Cuidado, este vaso vai quebrar!', 'inf'),
      ],
      explanation: {
        lead: 'Mais poético que **se casser**. Do frio: **briser la glace**, quebrar o gelo.',
        blocks: [
          block('Quebrar o gelo', 'Uma piada basta.', [
            ['**briser** la glace', 'quebrar o gelo'],
          ]),
        ],
      },
    }),
    s('craie', 'noun', {
      definition: 'pierre blanche et tendre ; aussi, bâton pour écrire au tableau',
      definitionPt: 'pedra branca e mole; também, bastão para escrever no quadro',
      translationPt: 'giz, greda', english: 'chalk', gender: 'f', topics: ['nature', 'work'],
      examples: [
        x('Une falaise en ____, un tableau géant.', 'craie', 'Uma falésia de giz, um quadro gigante.'),
        x('La ____ grince, toute la classe grimace.', 'craie', 'O giz range, a turma toda faz careta.'),
        x('Trois ____ de couleur dans sa poche.', 'craies', 'Três gizes de cor no bolso dele.'),
      ],
      explanation: {
        lead: 'Período dos dinossauros: **le Crétacé**, da mesma greda!',
        blocks: [
          block('No quadro', 'Sem tecla para apagar.', [
            ['écrire à la **craie**', 'escrever com giz'],
          ]),
        ],
      },
    }),
    s('arche', 'noun', {
      definition: 'grand arc de pierre ; aussi, bateau de Noé',
      definitionPt: 'grande arco de pedra; também, barco de Noé',
      translationPt: 'arco, arca', english: 'arch, ark', gender: 'f', topics: ['nature', 'home'],
      examples: [
        x("L'____ ressemble à un éléphant qui boit.", 'arche', 'O arco parece um elefante bebendo.'),
        x("L'____ de Noé avait-elle un étage pour les girafes ?", 'arche', 'A arca de Noé tinha um andar para as girafas?', 'im'),
        x('Trois ____, trois photos identiques.', 'arches', 'Três arcos, três fotos iguais.'),
      ],
      explanation: {
        lead: 'Feminina! O escritor Maupassant viu ali um elefante com a tromba na água.',
        blocks: [
          block('Em Paris', 'Quadrada e moderna.', [
            ['la Grande **Arche**', 'o Grande Arco de La Défense'],
          ]),
        ],
      },
    }),
    s('écume', 'noun', {
      definition: 'mousse blanche sur les vagues',
      definitionPt: 'espuma branca nas ondas',
      translationPt: 'espuma (do mar)', english: 'foam', gender: 'f', topics: ['nature'],
      examples: [
        x("L'____ mange les traces de pas.", 'écume', 'A espuma come as pegadas.'),
        x("Il a de l'____ dans la moustache.", 'écume', 'Ele está com espuma no bigode.'),
        x("Un cheval blanc d'____.", 'écume', 'Um cavalo branco de espuma.'),
      ],
      explanation: {
        lead: "Boris Vian escreveu **L'Écume des jours**, triste e lindo. Na cerveja é **la mousse**.",
        blocks: [
          block('Na cerveja', 'Dois dedos.', [
            ['la **mousse** de la bière', 'a espuma da cerveja'],
          ]),
        ],
      },
    }),
    s('repaire', 'noun', {
      definition: 'lieu où se cachent des bandits ou des animaux',
      definitionPt: 'lugar onde se escondem bandidos ou animais',
      translationPt: 'covil, esconderijo', english: 'hideout', gender: 'm', topics: ['home', 'places'],
      examples: [
        x('Le ____ a une belle cheminée et le wifi.', 'repaire', 'O covil tem uma bela lareira e wi-fi.'),
        x('Ce bar est un ____ de poètes.', 'repaire', 'Este bar é um covil de poetas.'),
        x('Des ____ creusés dans la falaise.', 'repaires', 'Esconderijos escavados na falésia.'),
      ],
      explanation: {
        lead: 'Mesmo som de **un repère**, ponto de referência. O **rendez-vous** pode ser nos dois.',
        blocks: [
          block('Mesmo som', 'Um se esconde, o outro aparece.', [
            ['un **repère** sur la carte', 'um ponto de referência no mapa'],
          ]),
        ],
      },
    }),
    s('monocle', 'noun', {
      definition: 'verre pour un seul œil',
      definitionPt: 'lente para um só olho',
      translationPt: 'monóculo', english: 'monocle', gender: 'm', topics: ['clothes'],
      examples: [
        x('Son ____ tombe dans la soupe quand il ment.', 'monocle', 'O monóculo dele cai na sopa quando ele mente.'),
        x('Un ____, un sourire, une fausse identité.', 'monocle', 'Um monóculo, um sorriso, uma identidade falsa.'),
        x('Des ____ pour toute la famille, quelle idée.', 'monocles', 'Monóculos para a família toda, que ideia.'),
      ],
      explanation: {
        lead: '**Mono-** + **oculus**, olho em latim. Com dois: **des binocles**, dito dos óculos por brincadeira!',
        blocks: [
          block('Brincadeira', 'Onde estão os seus?', [
            ['où sont mes **binocles** ?', 'cadê os meus óculos?'],
          ]),
        ],
      },
    }),
    s('cape', 'noun', {
      definition: 'grand vêtement sans manches porté sur les épaules',
      definitionPt: 'grande roupa sem mangas usada nos ombros',
      translationPt: 'capa', english: 'cape', gender: 'f', topics: ['clothes'],
      examples: [
        x('La ____ vole au vent, le héros éternue.', 'cape', 'A capa voa ao vento, o herói espirra.'),
        x('Il oublie sa ____ chez le comte.', 'cape', 'Ele esquece a capa na casa do conde.'),
        x('Des ____ noires doublées de rouge.', 'capes', 'Capas pretas forradas de vermelho.'),
      ],
      explanation: {
        lead: "**Un film de cape et d'épée**: de mosqueteiros! **Rire sous cape**: rir por dentro.",
        blocks: [
          block('Rir por dentro', 'Mão na boca.', [
            ['rire sous **cape**', 'rir disfarçadamente'],
          ]),
        ],
      },
    }),
    s('chapeau haut-de-forme', 'noun', {
      definition: 'coiffure noire, haute et ronde, très élégante',
      definitionPt: 'cobertura de cabeça preta, alta e redonda, muito elegante',
      translationPt: 'cartola', english: 'top hat', gender: 'm', topics: ['clothes'],
      examples: [
        x('Un lapin sort du ____.', 'chapeau haut-de-forme', 'Um coelho sai da cartola.'),
        x('Son ____ ne passe pas la porte.', 'chapeau haut-de-forme', 'A cartola dele não passa pela porta.'),
        x('Il range les bijoux dans son ____.', 'chapeau haut-de-forme', 'Ele guarda as joias na cartola.'),
      ],
      explanation: {
        lead: 'Na conversa, só **un haut-de-forme**. "Alto de forma": bem descrito.',
        blocks: [
          block('Curto', 'O do mágico.', [
            ['un **haut-de-forme**', 'uma cartola'],
          ]),
        ],
      },
    }),
    s('déguisement', 'noun', {
      definition: "vêtements pour ressembler à quelqu'un d'autre",
      definitionPt: 'roupas para se parecer com outra pessoa',
      translationPt: 'disfarce, fantasia', english: 'disguise, costume', gender: 'm', topics: ['clothes'],
      examples: [
        x('Son ____ de prêtre a trop de poches.', 'déguisement', 'O disfarce de padre dele tem bolsos demais.'),
        x('Un ____ de carotte pour le bal.', 'déguisement', 'Uma fantasia de cenoura para o baile.'),
        x('Ses vingt ____ tiennent dans une valise.', 'déguisements', 'Os vinte disfarces dele cabem numa mala.'),
      ],
      explanation: {
        lead: 'Fantasia da imaginação é **la fantaisie**; a do carnaval, **un déguisement**.',
        blocks: [
          block('No carnaval', 'De quê?', [
            ['se **déguiser** en pirate', 'fantasiar-se de pirata'],
          ]),
        ],
      },
    }),
    s('chevalet', 'noun', {
      definition: 'support en bois pour peindre un tableau',
      definitionPt: 'suporte de madeira para pintar um quadro',
      translationPt: 'cavalete', english: 'easel', gender: 'm', topics: ['hobbies', 'home'],
      examples: [
        x("Le ____ s'envole, le peintre court.", 'chevalet', 'O cavalete sai voando, o pintor corre.'),
        x('Monet a posé son ____ ici, sous la pluie.', 'chevalet', 'Monet pôs o cavalete aqui, debaixo de chuva.', 'pc'),
        x("Douze ____ alignés devant l'Aiguille.", 'chevalets', 'Doze cavaletes alinhados na frente da Agulha.'),
      ],
      explanation: {
        lead: '"Cavalinho", como em português. Monet quase se afogou aqui: a maré levou tudo!',
        blocks: [
          block('O animal', 'O pai do pequeno.', [
            ['un **cheval** de bois', 'um cavalo de pau'],
          ]),
        ],
      },
    }),
    s('impressionniste', 'adjective', {
      definition: 'qui peint la lumière avec de petites touches',
      definitionPt: 'que pinta a luz com pequenos toques',
      translationPt: 'impressionista', english: 'impressionist', topics: ['hobbies', 'descriptions'],
      examples: [
        x("Un tableau ____, de près, c'est de la soupe.", 'impressionniste', 'Um quadro impressionista, de perto, é uma sopa.'),
        x("La lumière ____ d'un soir de juin.", 'impressionniste', 'A luz impressionista de uma noite de junho.'),
        x('Des peintres ____ refusés partout.', 'impressionnistes', 'Pintores impressionistas recusados em todo lugar.'),
      ],
      explanation: {
        lead: 'Era zombaria! Um crítico riu do quadro **Impression, soleil levant**, de Monet.',
        blocks: [
          block('O quadro', 'A piada virou museu.', [
            ['**Impression**, soleil levant', 'Impressão, sol nascente'],
          ]),
        ],
      },
    }),
    s('nuance', 'noun', {
      definition: 'petite différence de couleur ou de sens',
      definitionPt: 'pequena diferença de cor ou de sentido',
      translationPt: 'nuance, tom', english: 'shade, nuance', gender: 'f', topics: ['descriptions', 'communication'],
      examples: [
        x('Toutes les ____ de gris, et un parapluie rouge.', 'nuances', 'Todos os tons de cinza, e um guarda-chuva vermelho.'),
        x('Il emprunte, il ne vole pas : la ____ compte.', 'nuance', 'Ele pega emprestado, não rouba: a nuance conta.'),
        x('Une réponse sans ____ : jamais.', 'nuance', 'Uma resposta sem nuance: nunca.'),
      ],
      explanation: {
        lead: 'De **nue**, nuvem: as cores que mudam no céu. Você já esteve **dans les nuages**.',
        blocks: [
          block('Com cuidado', 'Para concordar pela metade.', [
            ['oui, mais avec une **nuance**', 'sim, mas com uma ressalva'],
          ]),
        ],
      },
    }),
    s('insaisissable', 'adjective', {
      definition: "qu'on ne peut pas attraper",
      definitionPt: 'que não se consegue pegar',
      translationPt: 'inapreensível', english: 'elusive', topics: ['descriptions', 'people'],
      examples: [
        x('Un voleur ____, sauf par sa mère.', 'insaisissable', 'Um ladrão impossível de pegar, exceto pela mãe.'),
        x('Une odeur ____ de violette.', 'insaisissable', 'Um cheiro de violeta impossível de definir.'),
        x('Des chats ____ le jour du vétérinaire.', 'insaisissables', 'Gatos impossíveis de pegar no dia do veterinário.'),
      ],
      explanation: {
        lead: '**in-** + **saisir** + **-able**. Desmonte e leia: não-agarrar-possível.',
        blocks: [
          block('Agarrar', 'No ar.', [
            ["**saisir** l'occasion", 'agarrar a oportunidade'],
          ]),
        ],
      },
    }),
    s('astucieux', 'adjective', {
      definition: "malin et plein d'idées",
      definitionPt: 'esperto e cheio de ideias',
      translationPt: 'astuto, engenhoso', english: 'clever', topics: ['people', 'descriptions'],
      antonym: ['naïf', 'ingênuo'],
      examples: [
        x('Un plan ____ avec une échelle et un chien.', 'astucieux', 'Um plano engenhoso com uma escada e um cachorro.'),
        x('Une cachette ____ : le congélateur.', 'astucieuse', 'Um esconderijo engenhoso: o congelador.'),
        x('Des enfants ____ ont trouvé la clé.', 'astucieux', 'Crianças astutas acharam a chave.', 'pc'),
      ],
      explanation: {
        lead: 'O nome: **une astuce**, o truquezinho que resolve. Bem positivo em francês!',
        blocks: [
          block('O truque', 'Da internet.', [
            ['une **astuce** de grand-mère', 'um truque de avó'],
          ]),
        ],
      },
    }),
    s('audacieux', 'adjective', {
      definition: 'qui ose prendre des risques',
      definitionPt: 'que ousa correr riscos',
      translationPt: 'audacioso', english: 'daring', topics: ['people', 'descriptions'],
      antonym: ['timide', 'tímido'],
      examples: [
        x('Un vol ____ en plein déjeuner.', 'audacieux', 'Um roubo audacioso em pleno almoço.'),
        x('Une cravate ____, avec des homards.', 'audacieuse', 'Uma gravata audaciosa, com lagostas.'),
        x('Des peintres ____ sur la falaise mouillée.', 'audacieux', 'Pintores audaciosos na falésia molhada.'),
      ],
      explanation: {
        lead: "Danton, em 1792: **de l'audace, encore de l'audace, toujours de l'audace !**",
        blocks: [
          block('Danton', 'De punho no ar.', [
            ["de l'**audace** !", 'audácia!'],
          ]),
        ],
      },
    }),
    s('crayeux', 'adjective', {
      definition: 'blanc et friable comme la pierre des falaises',
      definitionPt: 'branco e quebradiço como a pedra das falésias',
      translationPt: 'gredoso, cor de giz', english: 'chalky', topics: ['descriptions', 'nature'],
      examples: [
        x('Un sol ____ où la vigne sourit.', 'crayeux', 'Um solo gredoso onde a videira sorri.'),
        x('Une peau ____ de vampire en vacances.', 'crayeuse', 'Uma pele cor de giz de vampiro em férias.'),
        x('Des doigts ____ de professeur.', 'crayeux', 'Dedos de professor sujos de giz.'),
      ],
      explanation: {
        lead: 'De **craie**. O lápis **un crayon** nasceu da mesma pedra!',
        blocks: [
          block('O lápis', 'Parente branco.', [
            ['un **crayon** à papier', 'um lápis'],
          ]),
        ],
      },
    }),
    s('changeant', 'adjective', {
      definition: "qui n'est jamais pareil",
      definitionPt: 'que nunca é igual',
      translationPt: 'instável, mutável', english: 'changeable', topics: ['descriptions', 'nature'],
      antonym: ['stable', 'estável'],
      examples: [
        x('Un ciel ____ : Monet a fait cinquante toiles.', 'changeant', 'Um céu instável: Monet fez cinquenta telas.', 'pc'),
        x('Une humeur ____ comme la marée.', 'changeante', 'Um humor instável como a maré.'),
        x("Des reflets ____ sur l'eau.", 'changeants', 'Reflexos mutáveis na água.'),
      ],
      explanation: {
        lead: 'O "e" fica para guardar o som de "j": **changeant**, como **nous mangeons**.',
        blocks: [
          block('O "e" que protege', 'Sem ele, viraria "g" duro.', [
            ['nous man**ge**ons', 'nós comemos'],
          ]),
        ],
      },
    }),
    s('introuvable', 'adjective', {
      definition: "qu'on ne peut pas trouver",
      definitionPt: 'que não se pode achar',
      translationPt: 'impossível de achar', english: 'nowhere to be found', topics: ['descriptions'],
      examples: [
        x('Le collier est ____, le chat aussi.', 'introuvable', 'Ninguém acha o colar, nem o gato.'),
        x('Une édition ____, en vente au marché.', 'introuvable', 'Uma edição raríssima, à venda na feira.'),
        x('Mes lunettes sont ____, je les porte.', 'introuvables', 'Os meus óculos sumiram, estou com eles no rosto.'),
      ],
      explanation: {
        lead: 'Mais uma vez **in-** + verbo + **-able**. Agora invente: **immangeable**, intragável.',
        blocks: [
          block('Intragável', 'A sopa da cantina.', [
            ['une soupe im**mangeable**', 'uma sopa intragável'],
          ]),
        ],
      },
    }),
    s('plagier', 'verb', {
      definition: "copier l'œuvre d'un autre",
      definitionPt: 'copiar a obra de outro',
      translationPt: 'plagiar', english: 'to plagiarize', topics: ['hobbies', 'actions'],
      examples: [
        x('Un poète ____ la lune depuis trois mille ans.', 'plagie', 'Os poetas plagiam a lua há três mil anos.'),
        x('Il a ____ le menu du concurrent, fautes comprises.', 'plagié', 'Ele plagiou o cardápio do concorrente, com os erros.', 'pc'),
        x('Interdit de ____ mon voisin.', 'plagier', 'Proibido plagiar o meu vizinho.', 'inf'),
      ],
      explanation: {
        lead: 'O nome: **un plagiat**, com "t" mudo. O que faz: **un plagiaire**.',
        blocks: [
          block('O nome', 'Na faculdade, custa caro.', [
            ["c'est du **plagiat** !", 'é plágio!'],
          ]),
        ],
      },
    }),
    s('passage secret', 'noun', {
      definition: 'couloir caché derrière un mur',
      definitionPt: 'corredor escondido atrás de uma parede',
      translationPt: 'passagem secreta', english: 'secret passage', gender: 'm', topics: ['home', 'places'],
      examples: [
        x('Un ____ derrière les confitures.', 'passage secret', 'Uma passagem secreta atrás das geleias.'),
        x('Le ____ sent la mer et la souris.', 'passage secret', 'A passagem secreta cheira a mar e a rato.'),
        x('Des ____ que tout le village connaît.', 'passages secrets', 'Passagens secretas que a vila toda conhece.'),
      ],
      explanation: {
        lead: 'Em Paris, **un passage** é uma galeria coberta do século 19, com vitrines lindas.',
        blocks: [
          block('Em Paris', 'Para dias de chuva.', [
            ['un **passage** couvert', 'uma galeria coberta'],
          ]),
        ],
      },
    }),
    s('déchiffrer', 'verb', {
      definition: 'réussir à lire un code ou une mauvaise écriture',
      definitionPt: 'conseguir ler um código ou uma letra ruim',
      translationPt: 'decifrar', english: 'to decipher', topics: ['communication', 'actions'],
      examples: [
        x('Elle ____ le message avec un miroir.', 'déchiffre', 'Ela decifra a mensagem com um espelho.'),
        x('On a ____ sa signature après une heure.', 'déchiffré', 'Deciframos a assinatura dele depois de uma hora.', 'pc'),
        x("Il faut ____ l'ordonnance du docteur.", 'déchiffrer', 'É preciso decifrar a receita do médico.', 'inf'),
      ],
      explanation: {
        lead: 'De **chiffre**, algarismo: os códigos eram de números. Champollion, francês, decifrou os hieróglifos!',
        blocks: [
          block('O algarismo', 'De zero a nove.', [
            ['un numéro à dix **chiffres**', 'um número de dez algarismos'],
          ]),
        ],
      },
    }),
    s('gentleman', 'noun', {
      definition: 'homme très poli et élégant',
      definitionPt: 'homem muito educado e elegante',
      translationPt: 'cavalheiro', english: 'gentleman', gender: 'm', topics: ['people'],
      examples: [
        x('Un vrai ____ remet le tableau droit.', 'gentleman', 'Um verdadeiro cavalheiro endireita o quadro.'),
        x('Ce ____ a tenu la porte au policier.', 'gentleman', 'Esse cavalheiro segurou a porta para o policial.', 'pc'),
        x('Il vole en ____, jamais avant dix heures.', 'gentleman', 'Ele rouba como um cavalheiro, nunca antes das dez.'),
      ],
      explanation: {
        lead: 'Arsène Lupin, de 1905: **gentleman-cambrioleur**. O livro que não sai de moda.',
        blocks: [
          block('O título', 'Cartão de visita.', [
            ['**gentleman**-cambrioleur', 'ladrão de casaca'],
          ]),
        ],
      },
    }),
    s('cambriolage', 'noun', {
      definition: 'vol dans une maison',
      definitionPt: 'roubo numa casa',
      translationPt: 'assalto (a casa), arrombamento', english: 'burglary', gender: 'm', topics: ['actions'],
      examples: [
        x("Le ____ parfait : personne ne l'a remarqué.", 'cambriolage', 'O assalto perfeito: ninguém percebeu.', 'pc'),
        x("Un ____ sans désordre, avec un mot d'excuse.", 'cambriolage', 'Um assalto sem bagunça, com um pedido de desculpas.'),
        x('Les ____ augmentent pendant les vacances.', 'cambriolages', 'Os arrombamentos aumentam nas férias.'),
      ],
      explanation: {
        lead: 'O bilhete no hall do prédio: **attention aux cambriolages**. Feche as duas voltas!',
        blocks: [
          block('Na portaria', 'Ao sair.', [
            ['fermer à **double** tour', 'trancar com duas voltas'],
          ]),
        ],
      },
    }),
    s('filou', 'noun', {
      definition: 'petit voleur malin ; aussi, enfant malicieux',
      definitionPt: 'ladrãozinho esperto; também, criança travessa',
      translationPt: 'malandro', english: 'rascal', gender: 'm', topics: ['people'],
      examples: [
        x("Ce ____ m'a vendu ma propre bicyclette.", 'filou', 'Esse malandro me vendeu a minha própria bicicleta.', 'pc'),
        x('Petit ____, tu as encore pris un bonbon !', 'filou', 'Malandrinho, você pegou mais uma bala!', 'pc'),
        x('Les ____ sourient toujours trop.', 'filous', 'Os malandros sempre sorriem demais.'),
      ],
      explanation: {
        lead: 'Plural com "s". Até iogurte de criança já teve esse nome: **Petits Filous**!',
        blocks: [
          block('Parecido', 'Você viu em Marselha.', [
            ['un petit **voyou**', 'um malandrinho'],
          ]),
        ],
      },
    }),
    s('bijoutier', 'noun', {
      definition: 'personne qui vend des bagues et des colliers',
      definitionPt: 'pessoa que vende anéis e colares',
      translationPt: 'joalheiro', english: 'jeweler', gender: 'm', topics: ['work', 'clothes'],
      examples: [
        x('Le ____ pleure devant la vitrine vide.', 'bijoutier', 'O joalheiro chora na frente da vitrine vazia.'),
        x('Une ____ reconnaît le faux au bruit.', 'bijoutière', 'Uma joalheira reconhece o falso pelo som.'),
        x("Les ____ dorment d'un œil.", 'bijoutiers', 'Os joalheiros dormem com um olho só.'),
      ],
      explanation: {
        lead: 'A loja: **une bijouterie**. Plural de **bijou**: **bijoux**, com "x", um dos sete.',
        blocks: [
          block('Os sete', 'Cantiga da escola.', [
            ['bijou**x**, caillou**x**, chou**x**', 'joias, pedras, repolhos'],
          ]),
        ],
      },
    }),
    s('perle', 'noun', {
      definition: 'petite boule blanche des huîtres',
      definitionPt: 'bolinha branca das ostras',
      translationPt: 'pérola', english: 'pearl', gender: 'f', topics: ['clothes'],
      examples: [
        x("Une ____ dans l'huître, une dent en moins.", 'perle', 'Uma pérola na ostra, um dente a menos.'),
        x('Cette nounou est une ____.', 'perle', 'Essa babá é uma joia.'),
        x('Un collier de ____ rendu avec un petit mot.', 'perles', 'Um colar de pérolas devolvido com um bilhete.'),
      ],
      explanation: {
        lead: 'Também as gafes dos alunos: **les perles du bac**, coletadas todo ano!',
        blocks: [
          block('As gafes', '"Napoleão inventou o conhaque."', [
            ['les **perles** du bac', 'as pérolas do vestibular'],
          ]),
        ],
      },
    }),
    s('coffret', 'noun', {
      definition: 'petite boîte pour des bijoux ou un cadeau',
      definitionPt: 'caixinha para joias ou um presente',
      translationPt: 'estojo, caixinha', english: 'small box, case', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ contient une bague ou des dents.', 'coffret', 'O estojo contém um anel ou dentes.'),
        x('Un ____ de six chocolats, il en reste un.', 'coffret', 'Uma caixinha de seis chocolates, sobrou um.'),
        x('Des ____ cadeaux partout en décembre.', 'coffrets', 'Caixas de presente por toda parte em dezembro.'),
      ],
      explanation: {
        lead: '**Coffre** + **-et**, pequeno. Você viu o grande em Saint-Malo.',
        blocks: [
          block('-et, pequeno', 'Masculino de "-ette".', [
            ['un jardin**et**', 'um jardinzinho'],
          ]),
        ],
      },
    }),
    s('loupe', 'noun', {
      definition: 'verre qui fait voir plus gros',
      definitionPt: 'vidro que faz ver maior',
      translationPt: 'lupa', english: 'magnifying glass', gender: 'f', topics: ['work'],
      examples: [
        x('À la ____, la perle est en plastique.', 'loupe', 'Com a lupa, a pérola é de plástico.'),
        x('La ____ montre une empreinte de confiture.', 'loupe', 'A lupa mostra uma impressão digital de geleia.'),
        x('Deux ____, et il ne voit toujours rien.', 'loupes', 'Duas lupas, e ele continua sem ver nada.'),
      ],
      explanation: {
        lead: "Na gíria, **louper** é perder ou errar: **j'ai loupé le train** !",
        blocks: [
          block('Perder', 'Por um minuto.', [
            ["j'ai **loupé** le bus", 'perdi o ônibus'],
          ]),
        ],
      },
    }),
    s('flagrant', 'adjective', {
      definition: 'tout à fait visible, sans aucun doute',
      definitionPt: 'totalmente visível, sem nenhuma dúvida',
      translationPt: 'flagrante, evidente', english: 'blatant', topics: ['descriptions'],
      examples: [
        x('Un mensonge ____, avec du chocolat aux lèvres.', 'flagrant', 'Uma mentira evidente, com chocolate nos lábios.'),
        x('Une différence ____ de taille : trois mètres.', 'flagrante', 'Uma diferença flagrante de tamanho: três metros.'),
        x('Des erreurs ____ dans le faux tableau.', 'flagrantes', 'Erros evidentes no quadro falso.'),
      ],
      explanation: {
        lead: 'Da polícia: **en flagrant délit**, "com a mão na massa". Cheiroso é **fragrant**, só em livro.',
        blocks: [
          block('Na massa', 'Mão no pote.', [
            ['pris en **flagrant** délit', 'pego em flagrante'],
          ]),
        ],
      },
    }),
    s('démasquer', 'verb', {
      definition: "découvrir qui est vraiment quelqu'un",
      definitionPt: 'descobrir quem alguém é de verdade',
      translationPt: 'desmascarar', english: 'to unmask', topics: ['actions'],
      examples: [
        x("L'enfant ____ le faux père Noël à ses baskets.", 'démasque', 'A criança desmascara o falso Papai Noel pelos tênis.'),
        x("On l'a ____ à cause de son parfum.", 'démasqué', 'Ele foi desmascarado por causa do perfume.', 'pc'),
        x('Pour ____ Arsène, offre-lui du mauvais vin.', 'démasquer', 'Para desmascarar Arsène, ofereça um vinho ruim a ele.', 'inf'),
      ],
      explanation: {
        lead: '**Dé-** + **masque**. Tirar a própria máscara: **se démasquer**, muitas vezes sem querer.',
        blocks: [
          block('A raiz', 'De veludo.', [
            ['un **masque** noir', 'uma máscara preta'],
          ]),
        ],
      },
    }),
    s('prudence', 'noun', {
      definition: 'attention pour éviter le danger',
      definitionPt: 'cuidado para evitar o perigo',
      translationPt: 'prudência', english: 'caution', gender: 'f', topics: ['actions'],
      antonym: ['imprudence', 'imprudência'],
      examples: [
        x('____ ! Le bord de la falaise est fragile.', 'Prudence', 'Cuidado! A borda da falésia é frágil.'),
        x('Par ____, elle cache ses bijoux dans les pâtes.', 'prudence', 'Por prudência, ela esconde as joias no macarrão.'),
        x('La ____ lui a conseillé de sourire.', 'prudence', 'A prudência o aconselhou a sorrir.', 'pc'),
      ],
      explanation: {
        lead: 'Ditado: **prudence est mère de sûreté**. No Brasil, vira "o seguro morreu de velho".',
        blocks: [
          block('O ditado', 'Mãe de quem?', [
            ['**prudence** est mère de sûreté', 'o cuidado evita o perigo'],
          ]),
        ],
      },
    }),
    s('méfait', 'noun', {
      definition: 'mauvaise action ou effet nuisible',
      definitionPt: 'má ação ou efeito nocivo',
      translationPt: 'delito, malfeito', english: 'misdeed', gender: 'm', topics: ['actions'],
      antonym: ['bienfait', 'benefício'],
      examples: [
        x('Son dernier ____ : un vase, laid, rendu lundi.', 'méfait', 'O último delito dele: um vaso, feio, devolvido na segunda.'),
        x('Les ____ du soleil sur un nez normand.', 'méfaits', 'Os malefícios do sol num nariz normando.'),
        x("Il signe chaque ____ d'un A majuscule.", 'méfait', 'Ele assina cada delito com um A maiúsculo.'),
      ],
      explanation: {
        lead: 'Oposto de **bienfait**, que o barão ensinou. **Bien** e **mé-**: o bem e o mal.',
        blocks: [
          block('mé-', 'O lado ruim.', [
            ['un **mé**content', 'um descontente'],
          ]),
        ],
      },
    }),
    s('clair-obscur', 'noun', {
      definition: "contraste de lumière et d'ombre dans un tableau",
      definitionPt: 'contraste de luz e sombra num quadro',
      translationPt: 'claro-escuro', english: 'chiaroscuro', gender: 'm', topics: ['hobbies'],
      examples: [
        x("Dans le ____, on ne voit qu'une main.", 'clair-obscur', 'No claro-escuro, a gente só vê uma mão.'),
        x("Un ____ dû à une panne d'électricité.", 'clair-obscur', 'Um claro-escuro causado por falta de luz.'),
        x('Le ____ flatte tous les visages.', 'clair-obscur', 'O claro-escuro favorece todos os rostos.'),
      ],
      explanation: {
        lead: 'De Caravaggio e do seu jantar à luz de velas. Também um olhar: nem bom nem mau, como Arsène.',
        blocks: [
          block('Escuro', 'No dia a dia.', [
            ['il fait **sombre** ici', 'está escuro aqui'],
          ]),
        ],
      },
    }),
    s('aquarelle', 'noun', {
      definition: "peinture faite avec beaucoup d'eau",
      definitionPt: 'pintura feita com muita água',
      translationPt: 'aquarela', english: 'watercolor', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Une ____ sous la pluie se finit toute seule.', 'aquarelle', 'Uma aquarela na chuva se termina sozinha.'),
        x('Son ____ montre une vache ou un nuage.', 'aquarelle', 'A aquarela dela mostra uma vaca ou uma nuvem.'),
        x('Des ____ à dix euros sur la digue.', 'aquarelles', 'Aquarelas por dez euros no quebra-mar.'),
      ],
      explanation: {
        lead: "Quase igual à nossa, com **-elle**. A grossa, a óleo: **une peinture à l'huile**.",
        blocks: [
          block('A óleo', 'Seca em seis meses.', [
            ["une peinture à l'**huile**", 'uma pintura a óleo'],
          ]),
        ],
      },
    }),
    s('éblouissement', 'noun', {
      definition: "gêne des yeux à cause d'une lumière forte ; aussi, admiration",
      definitionPt: 'incômodo nos olhos por causa de uma luz forte; também, admiração',
      translationPt: 'ofuscamento, deslumbramento', english: 'dazzlement', gender: 'm', topics: ['feelings', 'health'],
      examples: [
        x("L'____ du blanc : mets tes lunettes.", 'éblouissement', 'O ofuscamento do branco: ponha os óculos.'),
        x('Quel ____, la première fois !', 'éblouissement', 'Que deslumbramento, a primeira vez!'),
        x('Un ____, et le voleur est passé.', 'éblouissement', 'Um ofuscamento, e o ladrão passou.', 'pc'),
      ],
      explanation: {
        lead: 'De **éblouir**, ofuscar e maravilhar. O sol e a beleza fazem o mesmo.',
        blocks: [
          block('O verbo', 'Pisque.', [
            ["tu m'as **ébloui** !", 'você me deslumbrou!'],
          ]),
        ],
      },
    }),
    s('ricaner', 'verb', {
      definition: 'rire de façon moqueuse ou bête',
      definitionPt: 'rir de modo zombeteiro ou bobo',
      translationPt: 'rir com deboche', english: 'to snigger', topics: ['feelings'],
      examples: [
        x('Le méchant ____, puis il tousse.', 'ricane', 'O vilão ri com deboche, depois tosse.'),
        x('Les mouettes ont ____ toute la soirée.', 'ricané', 'As gaivotas riram com deboche a noite toda.', 'pc'),
        x("Arrête de ____, c'est mon vrai nez.", 'ricaner', 'Pare de rir, é o meu nariz de verdade.', 'inf'),
      ],
      explanation: {
        lead: 'Todo risinho tem verbo: **sourire**, **rigoler**, **glousser** (galinha), **ricaner** (vilão).',
        blocks: [
          block('A galinha', 'Mão na boca.', [
            ['**glousser** comme une poule', 'dar risadinhas'],
          ]),
        ],
      },
    }),
    s('stupéfait', 'adjective', {
      definition: 'très étonné, qui ne peut plus parler',
      definitionPt: 'muito espantado, que não consegue mais falar',
      translationPt: 'estupefato', english: 'stunned', topics: ['feelings'],
      examples: [
        x('Le gardien, ____, salue le voleur.', 'stupéfait', 'O guarda, estupefato, cumprimenta o ladrão.'),
        x('Elle est ____ : il a rendu le parapluie.', 'stupéfaite', 'Ela está estupefata: ele devolveu o guarda-chuva.'),
        x('Des témoins ____ et un chien ravi.', 'stupéfaits', 'Testemunhas estupefatas e um cachorro encantado.'),
      ],
      explanation: {
        lead: 'Mesma família de **stupéfiant**: "incrível"... e "droga", nos jornais!',
        blocks: [
          block('Incrível', 'Ou droga, na polícia.', [
            ["c'est **stupéfiant** !", 'é espantoso!'],
          ]),
        ],
      },
    }),
    s('berner', 'verb', {
      definition: "tromper quelqu'un en se moquant de lui",
      definitionPt: 'enganar alguém zombando dele',
      translationPt: 'tapear', english: 'to fool', topics: ['actions'],
      examples: [
        x('Il a ____ trois inspecteurs avec une moustache.', 'berné', 'Ele tapeou três inspetores com um bigode.', 'pc'),
        x('On ne ____ pas une grand-mère normande.', 'berne', 'Não se tapeia uma avó normanda.'),
        x("Tu t'es fait ____ par un pigeon ?", 'berner', 'Você foi tapeado por um pombo?', 'inf'),
      ],
      explanation: {
        lead: 'Antes, jogavam a pessoa para o alto num cobertor, **la berne**, por diversão!',
        blocks: [
          block('A bandeira', 'Outra palavra igual.', [
            ['le drapeau est en **berne**', 'a bandeira está a meio mastro'],
          ]),
        ],
      },
    }),
    s('bredouille', 'adjective', {
      definition: 'qui revient sans rien',
      definitionPt: 'que volta sem nada',
      translationPt: 'de mãos vazias', english: 'empty-handed', topics: ['descriptions'],
      examples: [
        x('La police repart ____, avec un autographe.', 'bredouille', 'A polícia vai embora de mãos vazias, com um autógrafo.'),
        x('Trois voleurs ____ devant un coffre ouvert.', 'bredouilles', 'Três ladrões de mãos vazias na frente de um cofre aberto.'),
        x("Je rentre ____ : il n'y avait plus de pain.", 'bredouille', 'Volto de mãos vazias: não tinha mais pão.'),
      ],
      explanation: {
        lead: 'Você viu a expressão em Chamonix: **rentrer bredouille**. O verbo **bredouiller** é gaguejar.',
        blocks: [
          block('Gaguejar', 'Diante do guarda.', [
            ['il **bredouille** une excuse', 'ele balbucia uma desculpa'],
          ]),
        ],
      },
    }),
    s('prétexte', 'noun', {
      definition: 'fausse raison donnée pour cacher la vraie',
      definitionPt: 'razão falsa dada para esconder a verdadeira',
      translationPt: 'pretexto', english: 'excuse, pretext', gender: 'm', topics: ['communication'],
      examples: [
        x("Sous ____ de lire l'heure, il prend la montre.", 'prétexte', 'A pretexto de ver as horas, ele leva o relógio.'),
        x('Un ____ pour revenir : son parapluie oublié.', 'prétexte', 'Um pretexto para voltar: o guarda-chuva esquecido.'),
        x('Tous les ____ sont bons pour un café.', 'prétextes', 'Todo pretexto é bom para um café.'),
      ],
      explanation: {
        lead: 'Cuidado: **sous prétexte de** + infinitivo ou **que** + frase.',
        blocks: [
          block('A desculpa honesta', 'Sem mentira.', [
            ['une bonne **excuse**', 'uma boa desculpa'],
          ]),
        ],
      },
    }),
    s('complicité', 'noun', {
      definition: 'entente secrète entre deux personnes',
      definitionPt: 'entendimento secreto entre duas pessoas',
      translationPt: 'cumplicidade', english: 'complicity', gender: 'f', topics: ['feelings', 'people'],
      examples: [
        x('Un regard de ____ entre la dame et le voleur.', 'complicité', 'Um olhar de cumplicidade entre a senhora e o ladrão.'),
        x("Arrêté pour ____, le perroquet n'a rien dit.", 'complicité', 'Preso por cumplicidade, o papagaio não disse nada.', 'pc'),
        x('La ____ des vieux couples : un sourcil suffit.', 'complicité', 'A cumplicidade dos casais antigos: basta uma sobrancelha.'),
      ],
      explanation: {
        lead: 'No crime e no amor. A pessoa: **un complice**.',
        blocks: [
          block('A pessoa', 'Assobia na esquina.', [
            ['mon **complice** de toujours', 'meu cúmplice de sempre'],
          ]),
        ],
      },
    }),
    s('coffre-fort', 'noun', {
      definition: "meuble de métal très solide pour l'argent",
      definitionPt: 'móvel de metal muito sólido para o dinheiro',
      translationPt: 'cofre', english: 'safe', gender: 'm', topics: ['home', 'money'],
      examples: [
        x('Le ____ cachait des biscuits.', 'coffre-fort', 'O cofre escondia biscoitos.', 'im'),
        x("Son ____ s'ouvre avec la date de Noël.", 'coffre-fort', 'O cofre dele abre com a data do Natal.'),
        x('Deux ____, et la clé sous le tapis.', 'coffres-forts', 'Dois cofres, e a chave debaixo do tapete.'),
      ],
      explanation: {
        lead: 'Os dois mudam: **des coffres-forts**. A do senha: **la combinaison**, igual à do mergulhador!',
        blocks: [
          block('A senha', 'Encoste o ouvido.', [
            ['la **combinaison** du coffre', 'a combinação do cofre'],
          ]),
        ],
      },
    }),
    s('tromperie', 'noun', {
      definition: "fait de tromper quelqu'un",
      definitionPt: 'ato de enganar alguém',
      translationPt: 'enganação, fraude', english: 'deception', gender: 'f', topics: ['actions'],
      antonym: ['honnêteté', 'honestidade'],
      examples: [
        x("Une ____ sur le fromage, c'est grave.", 'tromperie', 'Uma fraude no queijo é coisa grave.'),
        x('Sa ____ tenait à une moustache collée.', 'tromperie', 'A enganação dele dependia de um bigode colado.', 'im'),
        x("Il n'y a pas ____ : c'est écrit « faux ».", 'tromperie', 'Não há enganação: está escrito "falso".'),
      ],
      explanation: {
        lead: 'De **tromper**. O "se" muda tudo: **se tromper** é errar, sem maldade.',
        blocks: [
          block('Sem maldade', 'Número errado.', [
            ['je me suis **trompé**', 'eu me enganei'],
          ]),
        ],
      },
    }),
    s('méfiance', 'noun', {
      definition: 'fait de ne pas avoir confiance',
      definitionPt: 'fato de não ter confiança',
      translationPt: 'desconfiança', english: 'distrust', gender: 'f', topics: ['feelings'],
      antonym: ['confiance', 'confiança'],
      examples: [
        x('Avec ____, elle compte ses petites cuillères.', 'méfiance', 'Com desconfiança, ela conta as colherzinhas.'),
        x('____ ! Il est trop poli.', 'Méfiance', 'Desconfie! Ele é educado demais.'),
        x('Sa ____ fond devant un bouquet.', 'méfiance', 'A desconfiança dela derrete diante de um buquê.'),
      ],
      explanation: {
        lead: 'Confia: **confiance**; desconfia por instinto: **méfiance**; com motivo: **défiance**.',
        blocks: [
          block('O verbo', 'Com "de".', [
            ['**méfie**-toi des sourires', 'desconfie dos sorrisos'],
          ]),
        ],
      },
    }),
    s('filer', 'verb', {
      definition: "partir vite (familier) ; aussi, suivre quelqu'un en secret",
      definitionPt: 'ir embora rápido (informal); também, seguir alguém em segredo',
      translationPt: 'sair voando, seguir', english: 'to dash off, to tail', topics: ['actions'],
      examples: [
        x('Il est minuit, je ____ !', 'file', 'É meia-noite, vou voando!'),
        x("Un inspecteur l'a ____ jusqu'à la crêperie.", 'filé', 'Um inspetor o seguiu até a creperia.', 'pc'),
        x('Vous feriez mieux de ____ avant la marée.', 'filer', 'É melhor vocês saírem voando antes da maré.', 'inf'),
      ],
      explanation: {
        lead: 'E dar: **file-moi dix balles** ("me passa dez paus"). De inglês: **filer à l\'anglaise**, sair de fininho!',
        blocks: [
          block('Meia-calça também', 'Desfiou!', [
            ['mon collant a **filé**', 'minha meia-calça desfiou'],
          ]),
        ],
      },
    }),
    s('escroc', 'noun', {
      definition: 'personne qui trompe les gens pour leur argent',
      definitionPt: 'pessoa que engana os outros por dinheiro',
      translationPt: 'golpista, vigarista', english: 'crook', gender: 'm', topics: ['people', 'money'],
      examples: [
        x("L'____ a vendu la tour Eiffel, deux fois !", 'escroc', 'O golpista vendeu a torre Eiffel, duas vezes!', 'pc'),
        x("Un ____ avec d'excellentes références.", 'escroc', 'Um golpista com excelentes referências.'),
        x('Les ____ appellent mamie, elle leur parle deux heures.', 'escrocs', 'Os golpistas ligam para a vovó, ela fala com eles por duas horas.'),
      ],
      explanation: {
        lead: 'Verdade: Victor Lustig, em 1925, "vendeu" a torre como ferro-velho! O "c" final é mudo.',
        blocks: [
          block('O golpe', 'Leia as letras miúdas.', [
            ['une **escroquerie**', 'um golpe'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Avoir le beau rôle', {
      definition: 'avoir la position la plus agréable dans une situation',
      definitionPt: 'Ele aparece no fim, sorri e recebe os aplausos.',
      translationPt: 'ficar com o papel bonito', english: 'To come out looking good', topics: ['people'],
      example: { text: 'Arsène vole, mais il aime avoir le beau ____.', answer: 'rôle', wrong: ['drôle', 'rôles', 'rond'], pt: 'Arsène rouba, mas gosta de ficar com o papel bonito.' },
      explanation: {
        lead: 'Do teatro de Avignon para a vida: quem ficou com o papel feio?',
        blocks: [
          block('De novo o teatro', 'Trocar de papel.', [
            ['inverser les **rôles**', 'inverter os papéis'],
          ]),
        ],
      },
    }),
    p('Cousu de fil blanc', {
      definition: "trop visible pour tromper quelqu'un",
      definitionPt: '"O cachorro comeu a chave, senhor guarda."',
      translationPt: 'que não engana ninguém, mal disfarçado', english: 'Blindingly obvious', topics: ['communication', 'descriptions'],
      example: { text: 'Votre mensonge est ____ de fil blanc.', answer: 'cousu', wrong: ['cousues', 'couché', 'cousine'], pt: 'A sua mentira não engana ninguém.' },
      explanation: {
        lead: 'Costurado com linha branca num pano escuro: todo mundo vê.',
        blocks: [
          block('Costurar', 'A agulha, a de verdade.', [
            ['une **aiguille** et du fil', 'uma agulha e linha'],
          ]),
        ],
      },
    }),
    p('Se faire la malle', {
      definition: 'partir en cachette (familier)',
      definitionPt: 'Cama feita, janela aberta, corda de lençóis.',
      translationPt: 'dar no pé', english: 'To do a runner', topics: ['actions'],
      example: { text: "Le gardien dort : c'est le moment de se faire la ____.", answer: 'malle', wrong: ['mâle', 'malles', 'balle'], pt: 'O guarda está dormindo: é hora de dar no pé.' },
      explanation: {
        lead: '**La malle** era o baú de viagem. Hoje, **la valise**.',
        blocks: [
          block('A mala', 'Fechada com os joelhos.', [
            ['faire sa **valise**', 'fazer a mala'],
          ]),
        ],
      },
    }),
    p("S'en laver les mains", {
      definition: "refuser d'être responsable",
      definitionPt: '"Eu avisei. Agora é com vocês."',
      translationPt: 'lavar as mãos', english: "To wash one's hands of it", topics: ['actions'],
      example: { text: "Si tu gardes la montre, moi, je m'en lave les ____.", answer: 'mains', wrong: ['main', 'pains', 'matins'], pt: 'Se você ficar com o relógio, eu lavo as minhas mãos.' },
      explanation: {
        lead: 'Pôncio Pilatos, nas duas línguas. E de verdade, antes do jantar.',
        blocks: [
          block('De verdade', 'Com sabão de Marselha.', [
            ['**lave**-toi les mains !', 'lave as mãos!'],
          ]),
        ],
      },
    }),
    p('Se faire avoir', {
      definition: 'être trompé (familier)',
      definitionPt: 'A bolsa era de "couro". Derreteu na chuva.',
      translationPt: 'cair num golpe, ser passado para trás', english: 'To be had', topics: ['actions'],
      example: { text: 'Cent euros ce parapluie ? Tu viens de te faire ____ !', answer: 'avoir', wrong: ['voir', 'savoir', 'asseoir'], pt: 'Cem euros este guarda-chuva? Você acaba de ser passado para trás!' },
      explanation: {
        lead: '**Je me suis fait avoir !**: a frase de todo turista em algum momento.',
        blocks: [
          block('De todo turista', 'Com a mão na testa.', [
            ['je me suis fait **avoir** !', 'caí direitinho!'],
          ]),
        ],
      },
    }),
    p('Promis, juré, craché !', {
      definition: "je te le promets vraiment (langage d'enfant)",
      definitionPt: 'Dedo cruzado, mão no coração, cuspe no chão.',
      translationPt: 'juro por tudo que é mais sagrado!', english: 'Cross my heart and hope to die!', topics: ['communication'],
      example: { text: "Je l'ai rendu, ce collier ! ____, juré, craché !", answer: 'Promis', wrong: ['Prix', 'Permis', 'Remis'], pt: 'Eu devolvi esse colar! Juro por tudo que é mais sagrado!' },
      explanation: {
        lead: 'Crianças cospem mesmo. Adultos, só dizem.',
        blocks: [
          block('Sério', 'Olhe nos olhos.', [
            ['je te le **jure**', 'eu juro'],
          ]),
        ],
      },
    }),
    p("Clair comme de l'eau de roche", {
      definition: 'très facile à comprendre',
      definitionPt: 'Pegada, chapéu, bilhete assinado. Dúvida?',
      translationPt: 'claro como água', english: 'Crystal clear', topics: ['communication', 'descriptions'],
      example: { text: "Le voleur, c'est lui ; c'est clair comme de l'eau de ____.", answer: 'roche', wrong: ['poche', 'roches', 'proche'], pt: 'O ladrão é ele; está claro como água.' },
      explanation: {
        lead: 'A água deles sai da pedra, fresquinha. Você já conhece **ça saute aux yeux**.',
        blocks: [
          block('Tão claro quanto', 'Sem sol nenhum.', [
            ['il fait encore **jour**', 'ainda está claro'],
          ]),
        ],
      },
    }),
    p('Entrer comme dans un moulin', {
      definition: 'entrer dans un lieu sans aucun contrôle',
      definitionPt: 'Porta aberta, ninguém na recepção, bolo na mesa.',
      translationPt: 'entrar como se fosse a casa da sogra', english: 'To walk in as you please', topics: ['actions', 'home'],
      example: { text: "Ce musée n'a pas de gardien, on peut entrer comme dans un ____.", answer: 'moulin', wrong: ['mouton', 'moulins', 'magasin'], pt: 'Este museu não tem guarda, dá para entrar como se fosse a casa da sogra.' },
      explanation: {
        lead: 'No moinho, todos entravam com o seu trigo, sem bater. No Brasil, quem deixa a porta aberta é a sogra.',
        blocks: [
          block('O de café', 'Barulho das sete.', [
            ['un **moulin** à café', 'um moedor de café'],
          ]),
        ],
      },
    }),
    p("Prendre la poudre d'escampette", {
      definition: "s'enfuir rapidement",
      definitionPt: 'A sirene toca. Dois degraus por vez. Fim.',
      translationPt: 'dar no pé, sumir no mundo', english: "To take to one's heels", topics: ['actions'],
      example: { text: "À la vue de l'inspecteur, il a dû prendre la ____ d'escampette.", answer: 'poudre', wrong: ['poule', 'poudres', 'foudre'], pt: 'Ao ver o inspetor, ele teve de sumir no mundo.' },
      explanation: {
        lead: '**Escampette** só existe aqui: do velho "escampar". É a terceira **poudre** da sua coleção.',
        blocks: [
          block('A coleção', 'Você já viu estas duas.', [
            ['la **poudre** aux yeux', 'areia nos olhos'],
          ]),
        ],
      },
    }),
    p("Faire porter le chapeau à quelqu'un", {
      definition: 'accuser une autre personne à sa place',
      definitionPt: 'Foi ele. Mas o bilhete diz que foi o jardineiro.',
      translationPt: 'jogar a culpa em alguém', english: 'To let someone else take the rap', topics: ['actions', 'people'],
      example: { text: 'Arsène refuse de faire porter le ____ à un innocent.', answer: 'chapeau', wrong: ['château', 'chapeaux', 'chameau'], pt: 'Arsène se recusa a jogar a culpa num inocente.' },
      explanation: {
        lead: 'Mais um chapéu! Aqui ele pesa: é a culpa.',
        blocks: [
          block('Os outros chapéus', 'Elogio de três letras.', [
            ['**chapeau** !', 'parabéns! tiro o chapéu!'],
          ]),
        ],
      },
    }),
    p('Avoir les doigts crochus', {
      definition: "aimer trop l'argent et le garder",
      definitionPt: 'Ele conta as moedas do troco. Duas vezes.',
      translationPt: 'ser unha de fome', english: 'To be grasping', topics: ['money', 'people'],
      example: { text: 'Le notaire a les ____ crochus : il garde même les enveloppes.', answer: 'doigts', wrong: ['toits', 'droits', 'doigt'], pt: 'O tabelião é unha de fome: guarda até os envelopes.' },
      explanation: {
        lead: 'Dedos em gancho, feito a mão do capitão **Crochet**. Nós olhamos para as unhas.',
        blocks: [
          block('O contrário', 'Gasta até o que não tem.', [
            ['un panier **percé**', 'um gastador'],
          ]),
        ],
      },
    }),
    p('Tel est pris qui croyait prendre', {
      definition: 'celui qui voulait tromper est trompé',
      definitionPt: 'Ele roubou a carteira. Dentro, um bilhete: "Sorria."',
      translationPt: 'o feitiço virou contra o feiticeiro', english: 'The biter bit', topics: ['actions'],
      example: { text: 'Il a volé une fausse perle : tel est ____ qui croyait prendre !', answer: 'pris', wrong: ['prix', 'prise', 'appris'], pt: 'Ele roubou uma pérola falsa: o feitiço virou contra o feiticeiro!' },
      explanation: {
        lead: 'La Fontaine de novo: o rato quis comer a ostra, e ela fechou.',
        blocks: [
          block('A mesma peça', 'Parente próximo.', [
            ["l'arroseur **arrosé**", 'o caçador caçado'],
          ]),
        ],
      },
    }),
    p('Ni une ni deux', {
      definition: 'tout de suite, sans hésiter',
      definitionPt: 'A porta abriu. Ele já estava lá dentro.',
      translationPt: 'sem pensar duas vezes', english: 'Without a second thought', topics: ['time', 'actions'],
      example: { text: 'La fenêtre était ouverte ; ni une ni ____, il est entré.', answer: 'deux', wrong: ['dieux', 'doux', 'trois'], pt: 'A janela estava aberta; sem pensar duas vezes, ele entrou.' },
      explanation: {
        lead: 'Um, dois e nem isso: a decisão veio antes da conta.',
        blocks: [
          block('Contar', 'Para as crianças.', [
            ["je compte jusqu'à **trois** !", 'vou contar até três!'],
          ]),
        ],
      },
    }),
    p("Avoir l'âme d'un poète", {
      definition: 'être sensible et rêveur',
      definitionPt: 'Ele parou o assalto para olhar o pôr do sol.',
      translationPt: 'ter alma de poeta', english: 'To have the soul of a poet', topics: ['people', 'feelings'],
      example: { text: "Pour rendre un tableau triste, il faut avoir l'âme d'un ____.", answer: 'poète', wrong: ['poètes', 'poire', 'poêle'], pt: 'Para devolver um quadro triste, é preciso ter alma de poeta.' },
      explanation: {
        lead: 'A alma, você viu no monte. Se chora com propaganda, a sua está em dia.',
        blocks: [
          block('E o verso', 'Tente um.', [
            ['écrire un **poème**', 'escrever um poema'],
          ]),
        ],
      },
    }),
    p("Le vol à l'étalage", {
      definition: 'fait de voler dans un magasin',
      definitionPt: 'Três queijos debaixo do casaco. Um deles caiu.',
      translationPt: 'furto em loja', english: 'Shoplifting', topics: ['money', 'actions'],
      example: { text: "Arsène trouve le vol à l'____ très vulgaire.", answer: 'étalage', wrong: ['étages', 'étalages', 'élevage'], pt: 'Arsène acha o furto em loja muito vulgar.' },
      explanation: {
        lead: "**L'étalage** é a vitrine cheia. **Étaler sa science**: exibir o que sabe.",
        blocks: [
          block('Exibido', 'Cita três livros por frase.', [
            ['**étaler** sa science', 'exibir os seus conhecimentos'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('etretat-peintre', 'Le faux Monet', {
      cefr: 'B2',
      summaryPt: 'Na praia: um quadro molhado e uma oferta suspeita',
      topics: ['hobbies', 'money'],
      dialogue: {
        scene: 'Sur la plage, un homme te propose un tableau, à voix basse.',
        scenePt: 'Na praia, um homem oferece um quadro para você, em voz baixa.',
        partner: { name: 'Octave, vendeur de tableaux', icon: '🖼️' },
        turns: [
          { speaker: 'them', text: 'Psst ! Un Monet. Un vrai. Pour vous, deux cents euros.', pt: 'Psiu! Um Monet. Verdadeiro. Para o senhor, duzentos euros.' },
          { speaker: 'you', text: 'Une ____ sous la pluie se finit toute seule. Il pleut sur votre Monet !', answer: 'aquarelle', wrong: ['aquarelles', 'quenelle', 'tourelle'], pt: 'Uma aquarela na chuva se termina sozinha. Está chovendo no seu Monet!' },
          { speaker: 'them', text: "C'est voulu ! C'est... impressionniste.", pt: 'É de propósito! É... impressionista.' },
          { speaker: 'you', text: 'Il est signé « Monnet », avec deux n.', pt: 'Está assinado "Monnet", com dois "n".', wrong: ['Il est signé « Monnet », avec deux ennes n.', 'Il a signé « Monnet », avec deux n.', 'Il est signe « Monnet », avec deux n.'] },
          { speaker: 'them', text: 'Les grands artistes font des fautes. Cent cinquante.', pt: 'Os grandes artistas cometem erros. Cento e cinquenta.' },
          { speaker: 'you', text: "____ ! Il est trop poli. Ma mère me l'a appris.", answer: 'Méfiance', wrong: ['Méfiances', 'Menace', 'Mélange'], pt: 'Desconfie! Ele é educado demais. A minha mãe me ensinou isso.' },
          { speaker: 'them', text: 'Votre mère est sage. Cent, et le chevalet en cadeau.', pt: 'A sua mãe é sábia. Cem, e o cavalete de presente.' },
          { speaker: 'you', text: 'La ____ montre une empreinte de confiture. De fraise, je crois.', answer: 'loupe', wrong: ['loupes', 'loup', 'loge'], pt: 'A lupa mostra uma impressão digital de geleia. De morango, eu acho.' },
          { speaker: 'them', text: "... C'est mon goûter. Bon. Vous êtes de la police ?", pt: '... É o meu lanche. Bom. O senhor é da polícia?' },
          { speaker: 'you', text: 'Non, je conduis un bus jaune.', pt: 'Não, eu dirijo um ônibus amarelo.', wrong: ['Non, je conduit un bus jaune.', 'Non, je conduis un bus jeune.', 'Non, je conduire un bus jaune.'] },
          { speaker: 'them', text: "Ah ! Le volant moche ! Mon cousin Arsène m'en a parlé.", pt: 'Ah! O volante feio! O meu primo Arsène me falou dele.' },
          { speaker: 'you', text: 'Votre cousin ? Un voleur ____, sauf par sa mère.', answer: 'insaisissable', wrong: ['insaisissables', 'invisible', 'invraisemblable'], pt: 'Seu primo? Um ladrão impossível de pegar, exceto pela mãe.' },
          { speaker: 'them', text: "Ma tante, oui ! Elle lui a pris l'oreille au marché.", pt: 'A minha tia, isso! Ela o pegou pela orelha na feira.' },
          { speaker: 'you', text: 'Votre mensonge est ____ de fil blanc.', answer: 'cousu', wrong: ['cousues', 'couché', 'cousine'], pt: 'A sua mentira não engana ninguém.' },
          { speaker: 'them', text: 'Lequel ? Le Monet, le cousin ou le chevalet ?', pt: 'Qual? O Monet, o primo ou o cavalete?' },
          { speaker: 'you', text: 'Tout. Mais votre vache est très jolie.', pt: 'Tudo. Mas a sua vaca é muito bonita.', wrong: ['Tout. Mais votre vache est très joli.', 'Tous. Mais votre vache est très jolie.', 'Tout. Mais vos vache est très jolie.'] },
          { speaker: 'them', text: "C'est un nuage ! ... Vraiment ? Elle vous plaît ?", pt: 'É uma nuvem! ... É mesmo? Gostou?' },
          { speaker: 'you', text: "Pour rendre un tableau triste, il faut avoir l'âme d'un ____.", answer: 'poète', wrong: ['poètes', 'poire', 'poêle'], pt: 'Para devolver um quadro triste, é preciso ter alma de poeta.' },
          { speaker: 'them', text: "Moi ? Je pleure devant les couchers de soleil. C'est mauvais pour les affaires.", pt: 'Eu? Eu choro diante do pôr do sol. É ruim para os negócios.' },
          { speaker: 'you', text: 'Alors, vendez vos vrais tableaux !', pt: 'Então venda os seus quadros verdadeiros!', wrong: ['Alors, vendez vos vraies tableaux !', 'Alors, vendez vos vrais tableau !', 'Alors, vendre vos vrais tableaux !'] },
          { speaker: 'them', text: "Personne ne m'a jamais dit ça. Tenez, cadeau. Signez-la vous-même.", pt: 'Ninguém nunca me disse isso. Tome, é presente. Assine o senhor mesmo.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Arsène soutient qu'un vol élégant n'est pas un crime. Toi, tu crois à l'honnêteté.",
      scenePt: 'Arsène sustenta que um roubo elegante não é crime. Você acredita na honestidade.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Votre volant, cher ami. Je vous l'ai rendu. Pardonnez-moi, il était affreux.", pt: 'O seu volante, caro amigo. Eu devolvi. Me perdoe, era horroroso.' },
        { speaker: 'you', text: "Vous m'avez quand même volé, monsieur.", pt: 'Mesmo assim o senhor me roubou.', wrong: ["Vous m'avez quand même voler, monsieur.", "Vous m'êtes quand même volé, monsieur.", "Vous avez m'quand même volé, monsieur."] },
        { speaker: 'them', text: "Emprunté ! Le comte, lui, a vingt pendules. Il n'en regarde aucune.", pt: 'Peguei emprestado! Já o conde tem vinte relógios de parede. Não olha para nenhum.' },
        { speaker: 'you', text: 'Il emprunte, il ne vole pas : la ____ compte. Pas devant un juge !', answer: 'nuance', wrong: ['nuances', 'nuage', 'chance'], pt: 'Ele pega emprestado, não rouba: a nuance conta. Não diante de um juiz!' },
        { speaker: 'them', text: "Le juge ? Je lui ai laissé sa montre. Elle est laide, mais elle est à l'heure.", pt: 'O juiz? Deixei o relógio dele. É feio, mas está certo.' },
        { speaker: 'you', text: "Un ____ avec d'excellentes références. C'est ce que vous êtes ?", answer: 'escroc', wrong: ['escrocs', 'escrime', 'esprit'], pt: 'Um golpista com excelentes referências. É isso que o senhor é?' },
        { speaker: 'them', text: "Ah non ! L'escroc ment. Moi, je signe. Et sans faute d'orthographe.", pt: 'Ah, não! O golpista mente. Eu assino. E sem erro de ortografia.' },
        { speaker: 'you', text: 'Et la vieille dame, son collier ?', pt: 'E a velhinha, o colar dela?', wrong: ['Et la vieille dame, sa collier ?', 'Et la vieux dame, son collier ?', 'Et la vieille dame, leur collier ?'] },
        { speaker: 'them', text: "Rendu ! C'était son seul bijou. J'ai laissé une rose. Et réparé le fermoir.", pt: 'Devolvi! Era a única joia dela. Deixei uma rosa. E consertei o fecho.' },
        { speaker: 'you', text: 'Le ____ pleure devant la vitrine vide. Vous lui avez laissé une rose aussi ?', answer: 'bijoutier', wrong: ['bijoutiers', 'bijou', 'biologie'], pt: 'O joalheiro chora na frente da vitrine vazia. O senhor deixou uma rosa para ele também?' },
        { speaker: 'them', text: 'Il pleure très bien : il est assuré trois fois.', pt: 'Ele chora muito bem: tem três apólices.' },
        { speaker: 'you', text: "Si tu gardes la montre, moi, je m'en lave les ____.", answer: 'mains', wrong: ['main', 'pains', 'matins'], pt: 'Se você ficar com o relógio, eu lavo as minhas mãos.' },
        { speaker: 'them', text: 'La montre du phare ? Touché. Mais avouez : le monde est plus beau avec un peu de mystère.', pt: 'O relógio do farol? Boa. Mas confesse: o mundo é mais bonito com um pouco de mistério.' },
        { speaker: 'you', text: 'Avec du mystère, oui. Avec mes affaires, non.', pt: 'Com mistério, sim. Com as minhas coisas, não.', wrong: ['Avec du mystère, oui. Avec mon affaires, non.', 'Avec de mystère, oui. Avec mes affaires, non.', 'Avec du mystère, oui. Avec mes affaire, non.'] },
        { speaker: 'them', text: 'Même un petit briquet ?', pt: 'Nem um isqueirinho?' },
        { speaker: 'you', text: 'Même un briquet. Il était à mon père.', pt: 'Nem um isqueiro. Era do meu pai.', wrong: ['Même un briquet. Il était à mon père de.', 'Même une briquet. Il était à mon père.', 'Même un briquet. Il a été à ma père.'] },
        { speaker: 'them', text: "Quelle phrase ! Je vais la voler. Pardon : l'emprunter.", pt: 'Que frase! Vou roubá-la. Desculpe: pegar emprestada.' },
        { speaker: 'you', text: 'Un vrai ____ remet le tableau droit. Commencez donc par le mien.', answer: 'gentleman', wrong: ['gentlemans', 'genre', 'gestuelle'], pt: 'Um verdadeiro cavalheiro endireita o quadro. Então comece pelo meu.' },
        { speaker: 'them', text: 'Et si je rendais tout ? Que ferais-je de mes nuits ?', pt: 'E se eu devolvesse tudo? O que eu faria das minhas noites?' },
        { speaker: 'you', text: 'Des enfants ____ ont trouvé la clé. Donnez-leur des leçons de magie !', answer: 'astucieux', wrong: ['astucieuse', 'astucieuses', 'astuce'], pt: 'Crianças astutas acharam a chave. Dê aulas de mágica para elas!' },
        { speaker: 'them', text: "Tiens, tiens... J'y penserai. Et votre tableau ? La vache ? Elle est déjà droite. C'est le mur qui penche.", pt: 'Ora, ora... Vou pensar. E o seu quadro? A vaca? Já está reto. Quem está torta é a parede.' },
      ],
    },
    {
      scene: "Une perle a disparu à l'hôtel et tout le monde accuse Arsène. Pour une fois, il est innocent. Tu l'aides à le prouver.",
      scenePt: 'Uma pérola sumiu no hotel e todos acusam Arsène. Desta vez, ele é inocente. Você o ajuda a provar isso.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "C'est une honte ! Moi, voler une perle fausse ? Ma réputation est finie !", pt: 'É uma vergonha! Eu, roubar uma pérola falsa? A minha reputação acabou!' },
        { speaker: 'you', text: "À la ____, la perle est en plastique. Vous l'aviez vu ?", answer: 'loupe', wrong: ['loupes', 'loup', 'loge'], pt: 'Com a lupa, a pérola é de plástico. O senhor tinha visto?' },
        { speaker: 'them', text: "À dix mètres ! Dans le noir ! Mais ils disent que j'étais là.", pt: 'A dez metros! No escuro! Mas dizem que eu estava lá.' },
        { speaker: 'you', text: 'Et où étiez-vous hier soir ?', pt: 'E onde o senhor estava ontem à noite?', wrong: ['Et où étiez-vous hier soirée ?', 'Et où êtes-vous hier soir ?', 'Et où étaient-vous hier soir ?'] },
        { speaker: 'them', text: "Chez ma mère. Je faisais la vaisselle. C'est pire que la prison.", pt: 'Na casa da minha mãe. Lavando a louça. É pior que a cadeia.' },
        { speaker: 'you', text: "Un ____ pour revenir : son parapluie oublié. C'est le vôtre, dans l'entrée ?", answer: 'prétexte', wrong: ['prétextes', 'présence', 'prêtre'], pt: 'Um pretexto para voltar: o guarda-chuva esquecido. É o seu, na entrada?' },
        { speaker: 'them', text: 'Jamais ! Le mien a une poignée en argent. Celui-là est un piège !', pt: 'Nunca! O meu tem cabo de prata. Aquele é uma armadilha!' },
        { speaker: 'you', text: "Un ____ derrière les confitures. Quelqu'un est passé par là !", answer: 'passage secret', wrong: ['passages secrets', 'passager', 'passeport'], pt: 'Uma passagem secreta atrás das geleias. Alguém passou por ali!' },
        { speaker: 'them', text: 'Regardez, il y a des miettes. Et des petites traces rondes.', pt: 'Olhe, tem migalhas. E umas marquinhas redondas.' },
        { speaker: 'you', text: 'Trop petites pour un homme.', pt: 'Pequenas demais para um homem.', wrong: ['Trop petits pour un homme.', 'Très petites pour un homme de.', 'Trop petites par un homme.'] },
        { speaker: 'them', text: "Un enfant ? Non... Il y a quatre pattes ! Le chat de l'hôtel !", pt: 'Uma criança? Não... São quatro patas! O gato do hotel!' },
        { speaker: 'you', text: "Des chats ____ le jour du vétérinaire. C'est quel jour, aujourd'hui ?", answer: 'insaisissables', wrong: ['insaisissable', 'invisible', 'invraisemblable'], pt: 'Gatos impossíveis de pegar no dia do veterinário. Que dia é hoje?' },
        { speaker: 'them', text: 'Mardi. Et le vétérinaire vient le mardi ! Il a caché la perle pour se venger !', pt: 'Terça. E o veterinário vem às terças! Ele escondeu a pérola para se vingar!' },
        { speaker: 'you', text: "Le ____ contient une bague ou des dents. C'est son panier ?", answer: 'coffret', wrong: ['coffrets', 'coffre', 'coffre-fort'], pt: 'O estojo contém um anel ou dentes. É o cesto dele?' },
        { speaker: 'them', text: "Une perle, deux dents et ma cravate de 2015 ! C'est un maître !", pt: 'Uma pérola, dois dentes e a minha gravata de 2015! É um mestre!' },
        { speaker: 'you', text: 'Il a volé une fausse perle : tel est ____ qui croyait prendre !', answer: 'pris', wrong: ['prix', 'prise', 'appris'], pt: 'Ele roubou uma pérola falsa: o feitiço virou contra o feiticeiro!' },
        { speaker: 'them', text: "Volé par un chat... Je l'engage. Quel salaire, à votre avis ?", pt: 'Roubado por um gato... Vou contratá-lo. Que salário, na sua opinião?' },
        { speaker: 'you', text: 'Des sardines, et une rose de temps en temps.', pt: 'Sardinhas, e uma rosa de vez em quando.', wrong: ['Des sardines, et une rose de temps au temps.', 'De sardines, et une rose de temps en temps.', 'Des sardines, et un rose de temps en temps.'] },
        { speaker: 'them', text: 'Et les clients ? Ils me doivent des excuses !', pt: 'E os hóspedes? Eles me devem desculpas!' },
        { speaker: 'you', text: 'Des témoins ____ et un chien ravi. Ils applaudissent !', answer: 'stupéfaits', wrong: ['stupéfait', 'stupéfaite', 'stupide'], pt: 'Testemunhas estupefatas e um cachorro encantado. Estão aplaudindo!' },
        { speaker: 'them', text: "Il signera d'une patte. Merci, mon ami. Vérifiez votre volant.", pt: 'Ele vai assinar com a pata. Obrigado, meu amigo. Confira o seu volante.' },
      ],
    },
  ],
}
