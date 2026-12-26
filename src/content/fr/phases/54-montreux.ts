import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 54: Montreux. The jazz festival: instruments, the stage, fans and moods.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:04'].boss

export const phase54: Phase = {
  id: 'fr:b2:04',
  number: 54,
  cefr: 'B2',
  city: 'Montreux',
  region: 'Suíça',
  arrival: 'Um saxofone toca na beira do lago, e até os patos nadam no ritmo. O micro-ônibus estaciona ao lado de um caminhão cheio de instrumentos. Hoje alguém importante vai se atrasar.',
  senses: [
    s('improviser', 'verb', {
      definition: 'créer sur le moment, sans préparer',
      definitionPt: 'criar na hora, sem preparar',
      translationPt: 'improvisar', english: 'to improvise', topics: ['music', 'actions'],
      examples: [
        x('Le pianiste ____ depuis une heure.', 'improvise', 'O pianista improvisa há uma hora.'),
        x('On a ____ un lit avec des manteaux.', 'improvisé', 'A gente improvisou uma cama com casacos.', 'pc'),
        x('Elle sait ____ un dîner avec trois œufs.', 'improviser', 'Ela sabe improvisar um jantar com três ovos.', 'inf'),
      ],
      explanation: {
        lead: 'Serve para o jazz, para a cozinha e para a vida.',
        blocks: [
          block('O nome', 'Na hora do solo.', [
            ['une **improvisation**', 'uma improvisação'],
          ]),
        ],
      },
    }),
    s('composer', 'verb', {
      definition: 'écrire de la musique ; aussi, taper un numéro',
      definitionPt: 'escrever música; também, digitar um número',
      translationPt: 'compor, discar', english: 'to compose', topics: ['music', 'actions'],
      examples: [
        x('Elle ____ sous la douche.', 'compose', 'Ela compõe no chuveiro.'),
        x('Il a ____ trois opéras.', 'composé', 'Ele compôs três óperas.', 'pc'),
        x('____ le code de la porte.', 'Composez', 'Digite o código da porta.', 'i'),
      ],
      explanation: {
        lead: 'Código de porta ou de cartão também se **compose**.',
        blocks: [
          block('Quem faz', 'Do verbo.', [
            ['un **compositeur**, une **compositrice**', 'um compositor, uma compositora'],
          ]),
        ],
      },
    }),
    s('hurler', 'verb', {
      definition: 'crier très fort',
      definitionPt: 'gritar muito alto',
      translationPt: 'berrar, uivar', english: 'to yell', topics: ['communication', 'animals'],
      synonyms: { crier: 'gritar' }, antonym: ['chuchoter', 'cochichar'],
      examples: [
        x('Le public ____ son nom.', 'hurle', 'O público berra o nome dela.'),
        x('Le loup ____ à la lune.', 'hurle', 'O lobo uiva para a lua.'),
        x("J'ai ____ en voyant l'araignée.", 'hurlé', 'Berrei quando vi a aranha.', 'pc'),
      ],
      explanation: {
        lead: '"H" aspirado: **je hurle**, sem apóstrofo.',
        blocks: [
          block('Quadro ou grito', 'O nome.', [
            ['un **hurlement**', 'um berro, um uivo'],
          ]),
        ],
      },
    }),
    s('emprisonner', 'verb', {
      definition: "enfermer quelqu'un derrière des murs",
      definitionPt: 'trancar alguém atrás de muros',
      translationPt: 'aprisionar, prender', english: 'to imprison', topics: ['actions'],
      antonym: ['libérer', 'libertar'],
      examples: [
        x('Le duc a ____ un moine ici.', 'emprisonné', 'O duque aprisionou um monge aqui.', 'pc'),
        x('On ne peut pas ____ la musique.', 'emprisonner', 'Não se pode aprisionar a música.', 'inf'),
        x('La glace ____ le bateau.', 'emprisonne', 'O gelo aprisiona o barco.'),
      ],
      explanation: {
        lead: 'Dentro está **prison**. O castelo de Chillon, ao lado, foi uma.',
        blocks: [
          block('A palavra dentro', 'Você já conhece.', [
            ['aller en **prison**', 'ir para a prisão'],
          ]),
        ],
      },
    }),
    s('gémir', 'verb', {
      definition: 'faire un petit bruit triste ou de douleur',
      definitionPt: 'fazer um barulhinho triste ou de dor',
      translationPt: 'gemer', english: 'to moan', topics: ['communication', 'feelings'],
      examples: [
        x('Le vent ____ dans le château.', 'gémit', 'O vento geme no castelo.'),
        x('Il a ____ toute la nuit pour un rhume !', 'gémi', 'Ele gemeu a noite toda por causa de um resfriado!', 'pc'),
        x('Arrête de ____ et prends ta guitare.', 'gémir', 'Pare de gemer e pegue o violão.', 'inf'),
      ],
      explanation: {
        lead: 'Segue **finir**: **je gémis**, **nous gémissons**.',
        blocks: [
          block('O nome', 'O som.', [
            ['un **gémissement**', 'um gemido'],
          ]),
        ],
      },
    }),
    s('cachot', 'noun', {
      definition: 'petite prison sombre',
      definitionPt: 'pequena prisão escura',
      translationPt: 'masmorra, calabouço', english: 'dungeon', gender: 'm', topics: ['places', 'home'],
      examples: [
        x('Le ____ donne sur le lac.', 'cachot', 'O calabouço dá para o lago.'),
        x('Ces ____ sont froids et humides.', 'cachots', 'Estas masmorras são frias e úmidas.'),
        x("Ma chambre d'hôtel est un vrai ____ !", 'cachot', 'O meu quarto de hotel é uma verdadeira masmorra!'),
      ],
      explanation: {
        lead: 'Lembra **cacher**, esconder. O "t" é mudo.',
        blocks: [
          block('Da mesma família', 'Também esconde.', [
            ['une **cachette**', 'um esconderijo'],
          ]),
        ],
      },
    }),
    s('note', 'noun', {
      definition: "son en musique ; aussi, chiffre à l'école ou facture",
      definitionPt: 'som na música; também, número na escola ou conta',
      translationPt: 'nota, conta', english: 'note', gender: 'f', topics: ['music', 'money'],
      examples: [
        x('Cette ____ est trop haute pour moi.', 'note', 'Esta nota é alta demais para mim.'),
        x("La ____, s'il vous plaît !", 'note', 'A conta, por favor!'),
        x('Elle a de bonnes ____ en maths.', 'notes', 'Ela tem boas notas em matemática.'),
      ],
      explanation: {
        lead: 'Música, escola, bilhete ou conta de hotel.',
        blocks: [
          block('As sete', 'Dó é **do** ou **ut**.', [
            ['do, ré, mi, fa, **sol**, la, si', 'dó, ré, mi, fá, sol, lá, si'],
          ]),
        ],
      },
    }),
    s('gamme', 'noun', {
      definition: 'suite de sons du plus bas au plus haut ; aussi, série de produits',
      definitionPt: 'sequência de sons do mais baixo ao mais alto; também, linha de produtos',
      translationPt: 'escala, linha', english: 'scale, range', gender: 'f', topics: ['music', 'money'],
      examples: [
        x("Le voisin répète ses ____ à l'aube.", 'gammes', 'O vizinho ensaia as escalas ao amanhecer.'),
        x('La ____ commence par do.', 'gamme', 'A escala começa pelo dó.'),
        x('Un hôtel haut de ____.', 'gamme', 'Um hotel de alto padrão.'),
      ],
      explanation: {
        lead: '**Haut de gamme**: de alto padrão. **Bas de gamme**: barato.',
        blocks: [
          block('Na loja', 'Os dois extremos.', [
            ['un piano bas de **gamme**', 'um piano baratinho'],
          ]),
        ],
      },
    }),
    s('partition', 'noun', {
      definition: 'feuille où la musique est écrite',
      definitionPt: 'folha onde a música está escrita',
      translationPt: 'partitura', english: 'sheet music', gender: 'f', topics: ['music'],
      examples: [
        x('Le vent a volé ma ____.', 'partition', 'O vento roubou a minha partitura.', 'pc'),
        x('Il joue sans ____.', 'partition', 'Ele toca sem partitura.'),
        x('Ces ____ ont deux cents ans.', 'partitions', 'Estas partituras têm duzentos anos.'),
      ],
      explanation: {
        lead: 'Quem é de informática vai pensar no disco: também se diz assim.',
        blocks: [
          block('Ler música', 'Um verbo só.', [
            ['**lire** une partition', 'ler uma partitura'],
          ]),
        ],
      },
    }),
    s('trompettiste', 'noun', {
      definition: 'personne qui joue de la trompette',
      definitionPt: 'pessoa que toca trompete',
      translationPt: 'trompetista', english: 'trumpeter', gender: 'm', topics: ['music', 'people', 'work'],
      examples: [
        x('Le ____ gonfle ses joues.', 'trompettiste', 'O trompetista infla as bochechas.'),
        x('Une ____ de quinze ans fait pleurer la salle.', 'trompettiste', 'Uma trompetista de quinze anos faz a plateia chorar.'),
        x("Deux ____ réveillent l'hôtel.", 'trompettistes', 'Dois trompetistas acordam o hotel.'),
      ],
      explanation: {
        lead: '**-iste** serve para ele e para ela.',
        blocks: [
          block('-iste', 'O molde do músico.', [
            ['un **pianiste**, un **violoniste**', 'um pianista, um violinista'],
          ]),
        ],
      },
    }),
    s('batteur', 'noun', {
      definition: 'musicien qui tape sur des tambours',
      definitionPt: 'músico que bate em tambores',
      translationPt: 'baterista', english: 'drummer', gender: 'm', topics: ['music', 'people', 'work'],
      examples: [
        x('Le ____ a cassé sa chaise.', 'batteur', 'O baterista quebrou a cadeira.', 'pc'),
        x('Un bon ____ ne regarde pas ses mains.', 'batteur', 'Um bom baterista não olha para as mãos.'),
        x('Les ____ ont toujours chaud.', 'batteurs', 'Os bateristas sempre têm calor.'),
      ],
      explanation: {
        lead: 'De **battre**. Na cozinha, **un batteur** é a batedeira!',
        blocks: [
          block('Bateria de quê?', 'Tocar ou carregar.', [
            ['jouer de la **batterie**', 'tocar bateria'],
          ]),
        ],
      },
    }),
    s('basse', 'noun', {
      definition: 'guitare à quatre cordes et au son profond',
      definitionPt: 'guitarra de quatro cordas e som profundo',
      translationPt: 'baixo', english: 'bass', gender: 'f', topics: ['music', 'hobbies'],
      examples: [
        x('La ____ fait trembler le plancher.', 'basse', 'O baixo faz o chão tremer.'),
        x('Il joue de la ____ dans deux groupes.', 'basse', 'Ele toca baixo em duas bandas.'),
        x('Ses vieilles ____ valent une fortune.', 'basses', 'Os baixos velhos dele valem uma fortuna.'),
      ],
      explanation: {
        lead: 'Feminino em francês! Quem toca é **un bassiste**.',
        blocks: [
          block('Os três primos', 'Tamanhos diferentes.', [
            ['la **contrebasse**', 'o contrabaixo'],
          ]),
        ],
      },
    }),
    s('micro', 'noun', {
      definition: 'appareil pour parler ou chanter plus fort',
      definitionPt: 'aparelho para falar ou cantar mais alto',
      translationPt: 'microfone', english: 'microphone', gender: 'm', topics: ['music'],
      examples: [
        x('Le ____ est ouvert, attention !', 'micro', 'O microfone está aberto, cuidado!'),
        x('Elle a jeté son ____ dans la foule.', 'micro', 'Ela jogou o microfone na multidão.', 'pc'),
        x('Deux ____, une seule chanteuse.', 'micros', 'Dois microfones, uma só cantora.'),
      ],
      explanation: {
        lead: 'Curto de **microphone**. Na fala, só **micro**.',
        blocks: [
          block('Curtinhas', 'Palavras cortadas.', [
            ['le **resto**, le **frigo**', 'o restaurante, a geladeira'],
          ]),
        ],
      },
    }),
    s('haut-parleur', 'noun', {
      definition: "appareil d'où sort le son",
      definitionPt: 'aparelho de onde sai o som',
      translationPt: 'alto-falante', english: 'loudspeaker', gender: 'm', topics: ['music'],
      examples: [
        x('Le ____ crache de la fumée.', 'haut-parleur', 'O alto-falante está soltando fumaça.'),
        x("On a caché un ____ dans l'arbre.", 'haut-parleur', 'Esconderam um alto-falante na árvore.', 'pc'),
        x('Les ____ sont devant la scène.', 'haut-parleurs', 'Os alto-falantes ficam na frente do palco.'),
      ],
      explanation: {
        lead: 'No plural só o segundo ganha "s": **des haut-parleurs**.',
        blocks: [
          block('Hoje também', 'A caixinha de som.', [
            ['une **enceinte** Bluetooth', 'uma caixa de som Bluetooth', 'yn ɑ̃sɛ̃t blutus'],
          ]),
        ],
      },
    }),
    s('tournée', 'noun', {
      definition: "voyage d'un artiste ; aussi, boissons payées à tous",
      definitionPt: 'viagem de um artista; também, bebidas pagas a todos',
      translationPt: 'turnê, rodada', english: 'tour', gender: 'f', topics: ['music', 'food'],
      examples: [
        x('Elle est en ____ depuis mars.', 'tournée', 'Ela está em turnê desde março.'),
        x("C'est ma ____ !", 'tournée', 'Esta rodada é por minha conta!'),
        x('Ses ____ finissent toujours ici.', 'tournées', 'As turnês dela sempre acabam aqui.'),
      ],
      explanation: {
        lead: "No bar, **c'est ma tournée** faz amigos na hora.",
        blocks: [
          block('O carteiro', 'Também faz a dele.', [
            ['la **tournée** du facteur', 'a ronda do carteiro'],
          ]),
        ],
      },
    }),
    s('ovation', 'noun', {
      definition: 'longs applaudissements du public',
      definitionPt: 'longos aplausos do público',
      translationPt: 'ovação', english: 'ovation', gender: 'f', topics: ['music', 'feelings'],
      examples: [
        x('Une ____ de dix minutes !', 'ovation', 'Uma ovação de dez minutos!'),
        x('Le public lui a fait une ____.', 'ovation', 'O público fez uma ovação para ela.', 'pc'),
        x("Il rêve d'____, mais il chante faux.", 'ovations', 'Ele sonha com ovações, mas canta desafinado.'),
      ],
      explanation: {
        lead: 'De pé é em inglês mesmo: **une standing ovation**.',
        blocks: [
          block('Aplaudir', 'O verbo com "pp".', [
            ['**applaudir** debout', 'aplaudir de pé'],
          ]),
        ],
      },
    }),
    s('refrain', 'noun', {
      definition: "partie d'une chanson qui revient",
      definitionPt: 'parte de uma canção que volta',
      translationPt: 'refrão', english: 'chorus', gender: 'm', topics: ['music'],
      examples: [
        x('Tout le monde chante le ____.', 'refrain', 'Todo mundo canta o refrão.'),
        x('Ce ____ ne me quitte plus !', 'refrain', 'Esse refrão não sai mais da minha cabeça!'),
        x('Des ____ faciles à retenir.', 'refrains', 'Refrões fáceis de guardar.'),
      ],
      explanation: {
        lead: 'Som: "rö-frẽ". Também é a ladainha de alguém.',
        blocks: [
          block('Que ladainha!', 'Sempre a mesma história.', [
            ["c'est toujours le même **refrain** !", 'é sempre a mesma ladainha!'],
          ]),
        ],
      },
    }),
    s('couplet', 'noun', {
      definition: "partie d'une chanson qui change",
      definitionPt: 'parte de uma canção que muda',
      translationPt: 'estrofe', english: 'verse', gender: 'm', topics: ['music'],
      examples: [
        x("J'oublie toujours le deuxième ____.", 'couplet', 'Eu sempre esqueço a segunda estrofe.'),
        x('Le premier ____ parle de sa mère.', 'couplet', 'A primeira estrofe fala da mãe dela.'),
        x("Trois ____ et un refrain, c'est prêt.", 'couplets', 'Três estrofes e um refrão, e está pronto.'),
      ],
      explanation: {
        lead: 'Estrofe de canção. Na poesia, diz-se **une strophe**.',
        blocks: [
          block('Na poesia', 'Sem música.', [
            ['une **strophe** de quatre vers', 'uma estrofe de quatro versos'],
          ]),
        ],
      },
    }),
    s('mélodie', 'noun', {
      definition: "suite de sons qu'on peut chanter",
      definitionPt: 'sequência de sons que se pode cantar',
      translationPt: 'melodia', english: 'melody', gender: 'f', topics: ['music'],
      examples: [
        x("Cette ____ vient d'un vieux film.", 'mélodie', 'Esta melodia vem de um filme antigo.'),
        x('Il siffle une ____ triste.', 'mélodie', 'Ele assobia uma melodia triste.'),
        x('Ses ____ sentent la pluie.', 'mélodies', 'As melodias dela têm cheiro de chuva.'),
      ],
      explanation: {
        lead: 'O adjetivo é **mélodieux**. Mais falado: **un air**.',
        blocks: [
          block('Um ar de quê?', 'A palavra curta.', [
            ['un **air** connu', 'uma melodia conhecida'],
          ]),
        ],
      },
    }),
    s('rythmé', 'adjective', {
      definition: 'qui donne envie de bouger',
      definitionPt: 'que dá vontade de se mexer',
      translationPt: 'ritmado, animado', english: 'rhythmic', topics: ['music', 'descriptions'],
      examples: [
        x('Une chanson ____ pour se réveiller.', 'rythmée', 'Uma canção animada para acordar.'),
        x('Le début est lent, la fin est ____.', 'rythmée', 'O começo é lento, o fim é animado.'),
        x('Des journées bien ____.', 'rythmées', 'Dias bem movimentados.'),
      ],
      explanation: {
        lead: 'O nome é **le rythme**: "h" depois do "t" e um "y" só.',
        blocks: [
          block('O nome', 'O mais difícil é escrever.', [
            ['avoir le **rythme** dans la peau', 'ter o ritmo no sangue'],
          ]),
        ],
      },
    }),
    s('mélancolique', 'adjective', {
      definition: 'triste et doux à la fois',
      definitionPt: 'triste e doce ao mesmo tempo',
      translationPt: 'melancólico', english: 'melancholy', topics: ['feelings', 'music'],
      examples: [
        x('Le saxophone a un son ____.', 'mélancolique', 'O saxofone tem um som melancólico.'),
        x('Les dimanches ____ au bord du lac.', 'mélancoliques', 'Os domingos melancólicos à beira do lago.'),
        x('Il devient ____ après deux verres.', 'mélancolique', 'Ele fica melancólico depois de dois copos.'),
      ],
      explanation: {
        lead: 'O nome: **la mélancolie**. O primo do jazz: **avoir le cafard**.',
        blocks: [
          block('Estar na fossa', 'Literalmente, "ter a barata".', [
            ["j'ai le **cafard**", 'estou na fossa'],
          ]),
        ],
      },
    }),
    s('brumeux', 'adjective', {
      definition: 'plein de brouillard léger ; aussi, pas clair',
      definitionPt: 'cheio de névoa leve; também, pouco claro',
      translationPt: 'enevoado, nebuloso', english: 'misty', topics: ['nature', 'descriptions'],
      examples: [
        x('Un matin ____ sur le lac.', 'brumeux', 'Uma manhã enevoada sobre o lago.'),
        x('Mes souvenirs de cette nuit sont ____.', 'brumeux', 'As minhas lembranças daquela noite são nebulosas.'),
        x('Une voix ____, pleine de secrets.', 'brumeuse', 'Uma voz enevoada, cheia de segredos.'),
      ],
      explanation: {
        lead: 'De **la brume**, a névoa. Feminino **brumeuse**.',
        blocks: [
          block('Névoa ou neblina', 'Leve ou forte.', [
            ['la **brume**, le **brouillard**', 'a névoa, a neblina'],
          ]),
        ],
      },
    }),
    s('assourdissant', 'adjective', {
      definition: "si fort qu'on n'entend plus rien",
      definitionPt: 'tão alto que não se ouve mais nada',
      translationPt: 'ensurdecedor', english: 'deafening', topics: ['descriptions', 'music'],
      examples: [
        x('Un bruit ____ vient du garage.', 'assourdissant', 'Um barulho ensurdecedor vem da garagem.'),
        x("La musique est ____, j'adore !", 'assourdissante', 'A música está ensurdecedora, adoro!'),
        x("Des cris ____ à l'entrée.", 'assourdissants', 'Gritos ensurdecedores na entrada.'),
      ],
      explanation: {
        lead: 'Dentro está **sourd**, surdo.',
        blocks: [
          block('A raiz', 'Curta.', [
            ["il est **sourd** d'une oreille", 'ele é surdo de um ouvido'],
          ]),
        ],
      },
    }),
    s('harmonieux', 'adjective', {
      definition: 'dont les parties vont bien ensemble',
      definitionPt: 'cujas partes combinam bem',
      translationPt: 'harmonioso', english: 'harmonious', topics: ['music', 'descriptions'],
      examples: [
        x('Leurs voix sont ____.', 'harmonieuses', 'As vozes deles são harmoniosas.'),
        x('Un mélange ____ de jazz et de fromage.', 'harmonieux', 'Uma mistura harmoniosa de jazz e queijo.'),
        x("Leur couple n'est pas très ____.", 'harmonieux', 'O casal deles não é muito harmonioso.'),
      ],
      explanation: {
        lead: '"H" mudo aqui: **l\'harmonie**. Feminino **harmonieuse**.',
        blocks: [
          block('O nome', 'Som e paz.', [
            ['vivre en **harmonie**', 'viver em harmonia'],
          ]),
        ],
      },
    }),
    s('enroué', 'adjective', {
      definition: 'qui a la voix abîmée par un rhume ou des cris',
      definitionPt: 'que está com a voz estragada por resfriado ou gritos',
      translationPt: 'rouco', english: 'hoarse', topics: ['health', 'descriptions'],
      examples: [
        x('Je suis ____ depuis le concert.', 'enroué', 'Estou rouco desde o show.'),
        x('La chanteuse est ____, catastrophe !', 'enrouée', 'A cantora está rouca, que catástrofe!'),
        x("D'une voix ____, il commande un thé.", 'enrouée', 'Com a voz rouca, ele pede um chá.'),
      ],
      explanation: {
        lead: 'É rouco por um tempo. Voz grossa de nascença é **rauque**.',
        blocks: [
          block('Remédio', 'Da avó.', [
            ['du **miel** pour la gorge', 'mel para a garganta'],
          ]),
        ],
      },
    }),
    s('rauque', 'adjective', {
      definition: 'qui a un son bas et rude',
      definitionPt: 'que tem um som baixo e áspero',
      translationPt: 'rouco, áspero', english: 'husky', topics: ['descriptions', 'music'],
      examples: [
        x('Sa voix ____ fait son charme.', 'rauque', 'A voz rouca dela é o seu charme.'),
        x('Un rire ____ vient du fond du bar.', 'rauque', 'Uma risada rouca vem do fundo do bar.'),
        x('Ses chansons ont des accents ____.', 'rauques', 'As canções dela têm tons ásperos.'),
      ],
      explanation: {
        lead: 'Soa "rók", como o rock!',
        blocks: [
          block('Rouco de nascença ou de gripe', 'Compare.', [
            ['une voix **enrouée**', 'uma voz rouca (de gripe)'],
          ]),
        ],
      },
    }),
    s('coulisse', 'noun', {
      definition: 'partie cachée derrière la scène',
      definitionPt: 'parte escondida atrás do palco',
      translationPt: 'bastidor', english: 'backstage', gender: 'f', topics: ['music', 'places'],
      examples: [
        x('Elle attend dans la ____.', 'coulisse', 'Ela espera no bastidor.'),
        x("On m'a perdu dans les ____.", 'coulisses', 'Fui perdido nos bastidores.', 'pc'),
        x('Les ____ sentent le café et la peur.', 'coulisses', 'Os bastidores cheiram a café e medo.'),
      ],
      explanation: {
        lead: 'Quase sempre no plural: **les coulisses**. Uma porta de correr é **coulissante**.',
        blocks: [
          block('Porta', 'Que desliza.', [
            ['une porte **coulissante**', 'uma porta de correr'],
          ]),
        ],
      },
    }),
    s('solo', 'noun', {
      definition: 'partie jouée par un seul musicien',
      definitionPt: 'parte tocada por um só músico',
      translationPt: 'solo', english: 'solo', gender: 'm', topics: ['music'],
      examples: [
        x('Son ____ a duré vingt minutes.', 'solo', 'O solo dele durou vinte minutos.', 'pc'),
        x('Un ____ de batterie, à cette heure ?', 'solo', 'Um solo de bateria, a esta hora?'),
        x('Elle voyage en ____.', 'solo', 'Ela viaja sozinha.'),
      ],
      explanation: {
        lead: '**En solo**: sozinho. **En duo**, a dois.',
        blocks: [
          block('Viagem', 'Sem companhia.', [
            ['partir en **solo**', 'partir sozinho'],
          ]),
        ],
      },
    }),
    s('duo', 'noun', {
      definition: 'deux personnes qui chantent ou travaillent ensemble',
      definitionPt: 'duas pessoas que cantam ou trabalham juntas',
      translationPt: 'dueto, dupla', english: 'duet', gender: 'm', topics: ['music', 'people'],
      examples: [
        x('On chante un ____ ?', 'duo', 'Vamos cantar um dueto?'),
        x('Ce ____ se déteste hors de scène.', 'duo', 'Essa dupla se odeia fora do palco.'),
        x("Les plus beaux ____ parlent d'amour.", 'duos', 'Os mais belos duetos falam de amor.'),
      ],
      explanation: {
        lead: 'Duas pessoas: **un duo**. Três: **un trio**.',
        blocks: [
          block('E três', 'Também na música.', [
            ['un **trio** de jazz', 'um trio de jazz'],
          ]),
        ],
      },
    }),
    s('romancier', 'noun', {
      definition: 'auteur de longues histoires inventées',
      definitionPt: 'autor de longas histórias inventadas',
      translationPt: 'romancista', english: 'novelist', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x('Le ____ a vécu quarante ans ici.', 'romancier', 'O romancista viveu quarenta anos aqui.', 'pc'),
        x('Une ____ écrit au fond du café.', 'romancière', 'Uma romancista escreve no fundo do café.'),
        x('Les ____ volent des bouts de vie.', 'romanciers', 'Os romancistas roubam pedaços de vida.'),
      ],
      explanation: {
        lead: 'De **roman**, romance (o livro). O de amor é **une romance**.',
        blocks: [
          block('O livro', 'Não é necessariamente de amor.', [
            ['un **roman** policier', 'um romance policial'],
          ]),
        ],
      },
    }),
    s('admirateur', 'noun', {
      definition: "personne qui trouve quelqu'un formidable",
      definitionPt: 'pessoa que acha alguém formidável',
      translationPt: 'admirador', english: 'admirer', gender: 'm', topics: ['people', 'music'],
      examples: [
        x('Un ____ secret lui envoie du fromage.', 'admirateur', 'Um admirador secreto manda queijo para ela.'),
        x("Ses ____ campent devant l'hôtel.", 'admirateurs', 'Os admiradores dela acampam na frente do hotel.'),
        x('Je suis votre plus grande ____ !', 'admiratrice', 'Eu sou a sua maior admiradora!'),
      ],
      explanation: {
        lead: 'Feminino **admiratrice**, no molde **-teur, -trice**.',
        blocks: [
          block('O verbo', 'De longe.', [
            ['**admirer** la vue', 'admirar a vista'],
          ]),
        ],
      },
    }),
    s('autographe', 'noun', {
      definition: "signature d'une personne célèbre",
      definitionPt: 'assinatura de uma pessoa famosa',
      translationPt: 'autógrafo', english: 'autograph', gender: 'm', topics: ['music', 'people'],
      examples: [
        x('Un ____, là, sur mon plâtre !', 'autographe', 'Um autógrafo, aqui, no meu gesso!'),
        x('Elle signe des ____ en mangeant.', 'autographes', 'Ela dá autógrafos enquanto come.'),
        x('Cet ____ vaut plus que ma voiture.', 'autographe', 'Este autógrafo vale mais que o meu carro.'),
      ],
      explanation: {
        lead: '"ph" soa "f": "ô-tô-graf". Masculino.',
        blocks: [
          block('Hoje', 'O autógrafo moderno.', [
            ["un **selfie**, s'il vous plaît !", 'uma selfie, por favor!'],
          ]),
        ],
      },
    }),
    s('délire', 'noun', {
      definition: 'grande joie folle ; aussi, idées confuses pendant la fièvre',
      definitionPt: 'grande alegria louca; também, ideias confusas durante a febre',
      translationPt: 'delírio', english: 'frenzy', gender: 'm', topics: ['feelings', 'health'],
      examples: [
        x('Le public est en ____.', 'délire', 'O público está em delírio.'),
        x('Quel ____, cette soirée !', 'délire', 'Que loucura, essa festa!'),
        x('La fièvre lui donne des ____.', 'délires', 'A febre provoca delírios nele.'),
      ],
      explanation: {
        lead: 'Gíria: **c\'est quoi ce délire ?**, "que loucura é essa?".',
        blocks: [
          block('Entre amigos', 'Informal.', [
            ['un **délire** entre potes', 'uma doideira entre amigos'],
          ]),
        ],
      },
    }),
    s('album', 'noun', {
      definition: 'disque de plusieurs chansons ; aussi, livre de photos',
      definitionPt: 'disco com várias canções; também, livro de fotos',
      translationPt: 'álbum', english: 'album', gender: 'm', topics: ['music', 'hobbies'],
      examples: [
        x('Son premier ____ date de 1971.', 'album', 'O primeiro álbum dela é de 1971.'),
        x("On regarde l'____ de famille.", 'album', 'Olhamos o álbum de família.'),
        x('Il a tous ses ____ en vinyle.', 'albums', 'Ele tem todos os álbuns dela em vinil.'),
      ],
      explanation: {
        lead: '"-um" soa "óm": "al-bóm".',
        blocks: [
          block('Ouro', 'Vende muito.', [
            ["un disque d'**or**", 'um disco de ouro'],
          ]),
        ],
      },
    }),
    s('studio', 'noun', {
      definition: "salle pour enregistrer ; aussi, logement d'une pièce",
      definitionPt: 'sala para gravar; também, moradia de um cômodo',
      translationPt: 'estúdio, quitinete', english: 'studio', gender: 'm', topics: ['music', 'home'],
      examples: [
        x('Ils enregistrent dans un ____ sans fenêtre.', 'studio', 'Eles gravam num estúdio sem janela.'),
        x('Je loue un ____ de douze mètres carrés.', 'studio', 'Alugo uma quitinete de doze metros quadrados.'),
        x('Deux ____ ont brûlé cette année-là.', 'studios', 'Dois estúdios pegaram fogo naquele ano.', 'pc'),
      ],
      explanation: {
        lead: 'No anúncio de aluguel, é a quitinete.',
        blocks: [
          block('Som', 'O verbo.', [
            ['**enregistrer** une chanson', 'gravar uma canção'],
          ]),
        ],
      },
    }),
    s('vedette', 'noun', {
      definition: 'artiste très connu ; aussi, petit bateau rapide',
      definitionPt: 'artista muito conhecido; também, barco pequeno e rápido',
      translationPt: 'estrela, lancha', english: 'star', gender: 'f', topics: ['music', 'people'],
      examples: [
        x('La ____ a deux heures de retard.', 'vedette', 'A estrela está duas horas atrasada.'),
        x('Il se prend pour une ____.', 'vedette', 'Ele se acha uma estrela.'),
        x('Les ____ traversent le lac.', 'vedettes', 'As lanchas atravessam o lago.'),
      ],
      explanation: {
        lead: 'Sempre feminino, mesmo para um homem: **il est la vedette**.',
        blocks: [
          block('Mais usado hoje', 'Do céu.', [
            ['une **star** de cinéma', 'uma estrela de cinema'],
          ]),
        ],
      },
    }),
    s('fan', 'noun', {
      definition: 'personne qui aime beaucoup un artiste ou une équipe',
      definitionPt: 'pessoa que gosta muito de um artista ou de um time',
      translationPt: 'fã', english: 'fan', gender: 'm', topics: ['music', 'people'],
      examples: [
        x('Un ____ a dormi sur le trottoir.', 'fan', 'Um fã dormiu na calçada.', 'pc'),
        x('Je suis ____ de votre fromage !', 'fan', 'Sou fã do seu queijo!'),
        x('Ses ____ connaissent toutes les paroles.', 'fans', 'Os fãs dela sabem todas as letras.'),
      ],
      explanation: {
        lead: 'Soa à inglesa: "fan", com o "n" dito. **Un** ou **une fan**.',
        blocks: [
          block('Mais curto', 'Depois de um nome.', [
            ['un **fan** club', 'um fã-clube'],
          ]),
        ],
      },
    }),
    s('surdité', 'noun', {
      definition: 'fait de ne pas entendre',
      definitionPt: 'fato de não ouvir',
      translationPt: 'surdez', english: 'deafness', gender: 'f', topics: ['health'],
      examples: [
        x("Sa ____ ne l'empêche pas de danser.", 'surdité', 'A surdez não impede que ela dance.'),
        x('Beethoven a composé malgré sa ____.', 'surdité', 'Beethoven compôs apesar da surdez.', 'pc'),
        x('La ____ du chef est sélective.', 'surdité', 'A surdez do chefe é seletiva.'),
      ],
      explanation: {
        lead: 'De **sourd**: o "ou" vira "u". Só existe no singular, na prática.',
        blocks: [
          block('Falar com as mãos', 'Uma língua completa.', [
            ['la langue des **signes**', 'a língua de sinais'],
          ]),
        ],
      },
    }),
    s('humeur', 'noun', {
      definition: 'façon dont on se sent un jour',
      definitionPt: 'jeito como a gente se sente num dia',
      translationPt: 'humor', english: 'mood', gender: 'f', topics: ['feelings'],
      examples: [
        x('Elle est de bonne ____ ce matin.', 'humeur', 'Ela está de bom humor esta manhã.'),
        x('Quelle mauvaise ____ !', 'humeur', 'Que mau humor!'),
        x('Ses ____ changent comme le ciel.', 'humeurs', 'Os humores dela mudam como o céu.'),
      ],
      explanation: {
        lead: 'Humor de piada é **l\'humour**, com "ou": outra palavra!',
        blocks: [
          block('Uma letra muda tudo', 'Compare.', [
            ["avoir de l'**humour**", 'ter senso de humor'],
          ]),
        ],
      },
    }),
    s('enchanté', 'adjective', {
      definition: 'très content ; aussi, magique',
      definitionPt: 'muito contente; também, mágico',
      translationPt: 'encantado, muito prazer', english: 'delighted', topics: ['feelings', 'greetings'],
      examples: [
        x('____ de vous connaître !', 'Enchanté', 'Muito prazer em conhecer o senhor!'),
        x('Elle est ____ de sa chambre.', 'enchantée', 'Ela está encantada com o quarto.'),
        x('Une forêt ____ derrière le château.', 'enchantée', 'Uma floresta encantada atrás do castelo.'),
      ],
      explanation: {
        lead: 'A mulher escreve **enchantée**; o som é igual.',
        blocks: [
          block('De Mozart', 'A ópera.', [
            ['La Flûte **enchantée**', 'A Flauta Mágica'],
          ]),
        ],
      },
    }),
    s('interrompre', 'verb', {
      definition: "arrêter quelqu'un ou quelque chose au milieu",
      definitionPt: 'parar alguém ou algo no meio',
      translationPt: 'interromper', english: 'to interrupt', topics: ['actions', 'communication'],
      antonym: ['continuer', 'continuar'],
      examples: [
        x("Ne m'____ pas pendant mon solo !", 'interromps', 'Não me interrompa durante o meu solo!', 'i'),
        x("L'orage a ____ le concert.", 'interrompu', 'A tempestade interrompeu o show.', 'pc'),
        x('Il faut ____ la réunion.', 'interrompre', 'É preciso interromper a reunião.', 'inf'),
      ],
      explanation: {
        lead: 'Como **rompre**: **il interrompt**, com "t" no fim.',
        blocks: [
          block('O botão', 'Está dentro.', [
            ["l'**interrupteur** de la lampe", 'o interruptor da luz'],
          ]),
        ],
      },
    }),
    s('brancher', 'verb', {
      definition: 'mettre dans la prise électrique',
      definitionPt: 'pôr na tomada elétrica',
      translationPt: 'ligar na tomada, conectar', english: 'to plug in', topics: ['actions', 'home'],
      antonym: ['débrancher', 'tirar da tomada'],
      examples: [
        x('____ la guitare et recule !', 'Branche', 'Ligue a guitarra e se afaste!', 'i'),
        x("Il a ____ l'ampli sur le frigo.", 'branché', 'Ele ligou o amplificador na geladeira.', 'pc'),
        x('On ne sait pas où ____ ce câble.', 'brancher', 'Não sabemos onde ligar este cabo.', 'inf'),
      ],
      explanation: {
        lead: 'De **branche**, galho. Lugar da moda é **un bar branché**.',
        blocks: [
          block('Na moda', 'Gíria já madura.', [
            ['un quartier **branché**', 'um bairro descolado'],
          ]),
        ],
      },
    }),
    s('aigu', 'adjective', {
      definition: 'qui a un son très haut ; aussi, très fort (douleur)',
      definitionPt: 'que tem um som muito alto; também, muito forte (dor)',
      translationPt: 'agudo', english: 'high-pitched, acute', topics: ['music', 'health'],
      antonym: ['grave', 'grave'],
      examples: [
        x('Un son ____ sort du micro.', 'aigu', 'Um som agudo sai do microfone.'),
        x('Sa voix est trop ____ pour le jazz.', 'aiguë', 'A voz dele é aguda demais para o jazz.'),
        x('Des douleurs ____ au genou.', 'aiguës', 'Dores agudas no joelho.'),
      ],
      explanation: {
        lead: 'Feminino **aiguë**, com trema: "e-gü", nos dois.',
        blocks: [
          block('O acento', 'Este você já usa.', [
            ["l'accent **aigu** : é", 'o acento agudo: é'],
          ]),
        ],
      },
    }),
    s('instrumental', 'adjective', {
      definition: 'sans voix, seulement avec des musiciens qui jouent',
      definitionPt: 'sem voz, só com músicos tocando',
      translationPt: 'instrumental', english: 'instrumental', topics: ['music'],
      examples: [
        x('La version ____ est plus jolie.', 'instrumentale', 'A versão instrumental é mais bonita.'),
        x('Un morceau ____ de neuf minutes.', 'instrumental', 'Uma peça instrumental de nove minutos.'),
        x('Deux titres ____ ferment le disque.', 'instrumentaux', 'Duas faixas instrumentais fecham o disco.'),
      ],
      explanation: {
        lead: 'Mais um **-al, -aux**. O nome: **un instrument**.',
        blocks: [
          block('Lembra?', 'A dupla.', [
            ['un anim**al**, des anim**aux**', 'um animal, animais'],
          ]),
        ],
      },
    }),
    s('barreau', 'noun', {
      definition: "barre de métal d'une fenêtre ou d'une cage",
      definitionPt: 'barra de metal de uma janela ou de uma gaiola',
      translationPt: 'barra, grade', english: 'bar', gender: 'm', topics: ['places', 'home'],
      examples: [
        x('Il regarde le lac entre les ____.', 'barreaux', 'Ele olha o lago por entre as grades.'),
        x("Un ____ de l'échelle est cassé.", 'barreau', 'Um degrau da escada de mão está quebrado.'),
        x('Les ____ sont vieux de six siècles.', 'barreaux', 'As grades têm seis séculos.'),
      ],
      explanation: {
        lead: '**Derrière les barreaux**: atrás das grades. **Le barreau** é também a ordem dos advogados.',
        blocks: [
          block('Preso', 'Nos jornais.', [
            ['derrière les **barreaux**', 'atrás das grades'],
          ]),
        ],
      },
    }),
    s('geôlier', 'noun', {
      definition: 'homme qui garde les prisonniers',
      definitionPt: 'homem que vigia os presos',
      translationPt: 'carcereiro', english: 'jailer', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ joue du saxophone la nuit.', 'geôlier', 'O carcereiro toca saxofone à noite.'),
        x('Les ____ ont perdu la clé.', 'geôliers', 'Os carcereiros perderam a chave.', 'pc'),
        x('Mon chat est un ____ sévère.', 'geôlier', 'O meu gato é um carcereiro severo.'),
      ],
      explanation: {
        lead: 'Soa "jô-liê": o "e" só serve para o "g" soar "j".',
        blocks: [
          block('O mesmo truque', '"E" que não se ouve.', [
            ['la **geôle**', 'o cárcere'],
          ]),
        ],
      },
    }),
    s('oppression', 'noun', {
      definition: "fait de traiter durement et d'empêcher d'être libre",
      definitionPt: 'fato de tratar com dureza e impedir a liberdade',
      translationPt: 'opressão', english: 'oppression', gender: 'f', topics: ['people', 'feelings'],
      antonym: ['liberté', 'liberdade'],
      examples: [
        x("Le blues est né de l'____.", 'oppression', 'O blues nasceu da opressão.', 'pc'),
        x("Ils ont fui l'____.", 'oppression', 'Eles fugiram da opressão.', 'pc'),
        x("Une sensation d'____ dans la poitrine.", 'oppression', 'Uma sensação de opressão no peito.'),
      ],
      explanation: {
        lead: 'O blues e o jazz nasceram de quem não tinha voz.',
        blocks: [
          block('O verbo', 'Pesado.', [
            ['**opprimer** un peuple', 'oprimir um povo'],
          ]),
        ],
      },
    }),
    s('ambiance', 'noun', {
      definition: "air général d'un lieu ou d'une fête",
      definitionPt: 'ar geral de um lugar ou de uma festa',
      translationPt: 'clima, ambiente', english: 'atmosphere', gender: 'f', topics: ['feelings', 'places'],
      examples: [
        x('Quelle ____ dans ce bar !', 'ambiance', 'Que clima neste bar!'),
        x("Baisse la lumière, pour l'____.", 'ambiance', 'Baixe a luz, para dar um clima.', 'i'),
        x('Il aime les ____ calmes.', 'ambiances', 'Ele gosta de ambientes calmos.'),
      ],
      explanation: {
        lead: 'Som: "ã-biãss". **Il y a de l\'ambiance !**: está animado!',
        blocks: [
          block('Ironia', 'Quando a festa está morta.', [
            ["bonjour l'**ambiance** !", 'que climão!'],
          ]),
        ],
      },
    }),
    s('impression', 'noun', {
      definition: "ce qu'on ressent sans être sûr ; aussi, fait de mettre sur papier",
      definitionPt: 'o que se sente sem ter certeza; também, ato de pôr no papel',
      translationPt: 'impressão', english: 'impression', gender: 'f', topics: ['feelings', 'communication'],
      examples: [
        x("J'ai l'____ de te connaître.", 'impression', 'Tenho a impressão de conhecer você.'),
        x('Elle fait bonne ____.', 'impression', 'Ela causa boa impressão.'),
        x('Des ____ en couleur, dix francs !', 'impressions', 'Impressões em cores, dez francos!'),
      ],
      explanation: {
        lead: 'Como nós: papel ou sentimento, a mesma palavra.',
        blocks: [
          block('Déjà-vu', 'Também é francês!', [
            ['une **impression** de déjà-vu', 'uma impressão de já ter visto'],
          ]),
        ],
      },
    }),
    s('effet', 'noun', {
      definition: 'ce qui est produit par une cause',
      definitionPt: 'o que é produzido por uma causa',
      translationPt: 'efeito', english: 'effect', gender: 'm', topics: ['communication', 'music'],
      antonym: ['cause', 'causa'],
      examples: [
        x('Le thé fait enfin ____.', 'effet', 'O chá finalmente faz efeito.'),
        x('Quel ____ sur le public !', 'effet', 'Que efeito sobre o público!'),
        x('Il adore les ____ spéciaux.', 'effets', 'Ele adora os efeitos especiais.'),
      ],
      explanation: {
        lead: 'Você já usa: **en effet**, "de fato".',
        blocks: [
          block('De fato', 'Concordar com estilo.', [
            ["en **effet**, c'est vrai", 'de fato, é verdade'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Faire un tabac', {
      definition: 'avoir un énorme succès',
      definitionPt: 'Os ingressos acabaram em quatro minutos.',
      translationPt: 'fazer o maior sucesso', english: 'To be a smash hit', topics: ['music'],
      example: { text: 'Sa nouvelle chanson va faire un ____ !', answer: 'tabac', wrong: ['tabacs', 'tapis', 'tableau'], pt: 'A nova canção dela vai fazer o maior sucesso!' },
      explanation: {
        lead: 'Nada a ver com fumar. **Le tabac** é também a loja que vende selos.',
        blocks: [
          block('Na rua', 'A placa vermelha.', [
            ['un bureau de **tabac**', 'uma tabacaria'],
          ]),
        ],
      },
    }),
    p('Faire un bide', {
      definition: "n'avoir aucun succès",
      definitionPt: 'Ele contou a piada. Silêncio. Um grilo.',
      translationPt: 'ser um fiasco', english: 'To bomb', topics: ['music'],
      example: { text: 'Mon solo a peur de faire un ____.', answer: 'bide', wrong: ['vide', 'bides', 'tabac'], pt: 'O meu solo está com medo de ser um fiasco.' },
      explanation: {
        lead: '**Le bide** é a barriga, na gíria: caiu de barriga.',
        blocks: [
          block('Barriga', 'O sentido do corpo.', [
            ['il a du **bide**', 'ele tem barriga'],
          ]),
        ],
      },
    }),
    p('Aller plus vite que la musique', {
      definition: 'vouloir tout faire trop vite',
      definitionPt: 'Ele mal aprendeu três acordes e já quer turnê.',
      translationPt: 'pôr o carro na frente dos bois', english: 'To get ahead of oneself', topics: ['music', 'time'],
      example: { text: "Une tournée ? N'allons pas plus vite que la ____.", answer: 'musique', wrong: ['musiques', 'musicien', 'magique'], pt: 'Uma turnê? Não vamos pôr o carro na frente dos bois.' },
      explanation: {
        lead: 'Quem corre mais que a música sai do ritmo.',
        blocks: [
          block('Os bois', 'Também existe.', [
            ['mettre la **charrue** avant les bœufs', 'pôr o arado na frente dos bois'],
          ]),
        ],
      },
    }),
    p('Mettre un bémol', {
      definition: 'rendre une affirmation moins forte',
      definitionPt: 'Você gostou de tudo, menos de uma coisinha.',
      translationPt: 'fazer uma ressalva', english: 'To add a caveat', topics: ['communication', 'music'],
      example: { text: "Bravo ! Je veux juste mettre un ____ : c'était long.", answer: 'bémol', wrong: ['bémols', 'bol', 'dièse'], pt: 'Parabéns! Só quero fazer uma ressalva: foi longo.' },
      explanation: {
        lead: '**Le bémol** baixa a nota meio tom. E o elogio também.',
        blocks: [
          block('Os dois sinais', 'Na partitura.', [
            ['**bémol** ou dièse ?', 'bemol ou sustenido?'],
          ]),
        ],
      },
    }),
    p('Accorder ses violons', {
      definition: "se mettre d'accord avant de parler",
      definitionPt: 'Cada um conta a história de um jeito diferente.',
      translationPt: 'combinar a versão', english: "To get one's story straight", topics: ['communication'],
      example: { text: 'Tu dis lundi, elle dit mardi. Accordez vos ____ !', answer: 'violons', wrong: ['violon', 'violents', 'accords'], pt: 'Você diz segunda, ela diz terça. Combinem a versão!' },
      explanation: {
        lead: '**Accorder** um instrumento é afinar.',
        blocks: [
          block('Afinar', 'O verbo do músico.', [
            ['**accorder** une guitare', 'afinar um violão'],
          ]),
        ],
      },
    }),
    p('Avoir la voix qui porte', {
      definition: "parler de façon qu'on entend de loin",
      definitionPt: 'Do outro lado do lago, dá para ouvir ela pedir o café.',
      translationPt: 'ter a voz que vai longe', english: 'To have a voice that carries', topics: ['music', 'communication'],
      example: { text: 'Pas besoin de micro, elle a la ____ qui porte !', answer: 'voix', wrong: ['voie', 'vois', 'voit'], pt: 'Não precisa de microfone, a voz dela vai longe!' },
      explanation: {
        lead: '**Porter**, aqui, é alcançar longe, não carregar.',
        blocks: [
          block('Três iguais no som', 'Só a escrita muda.', [
            ['la **voix**, la **voie**, je **vois**', 'a voz, a via, eu vejo'],
          ]),
        ],
      },
    }),
    p('Et tout le tralala', {
      definition: 'et toutes les choses inutiles qui vont avec',
      definitionPt: 'Tapete vermelho, champanhe, fotógrafos, pombas brancas...',
      translationPt: 'e todo aquele auê', english: 'And all that jazz', topics: ['music', 'descriptions'],
      example: { text: 'Un concert avec fumée, danseurs et tout le ____.', answer: 'tralala', wrong: ['tralalas', 'tatami', 'travail'], pt: 'Um show com fumaça, dançarinos e todo aquele auê.' },
      explanation: {
        lead: 'Do som que se canta quando se esquece a letra.',
        blocks: [
          block('Sem auê', 'Festa simples.', [
            ['un mariage sans **tralala**', 'um casamento sem frescura'],
          ]),
        ],
      },
    }),
    p('Rester sans voix', {
      definition: 'être trop surpris pour parler',
      definitionPt: 'Ela terminou a canção, e ninguém conseguiu dizer nada.',
      translationPt: 'ficar sem palavras', english: 'To be left speechless', topics: ['feelings'],
      example: { text: 'Devant ce lac, on peut rester sans ____.', answer: 'voix', wrong: ['voie', 'mot', 'choix'], pt: 'Diante desse lago, a gente pode ficar sem palavras.' },
      explanation: {
        lead: 'Nós perdemos as palavras; eles, a voz inteira.',
        blocks: [
          block('Sinônimo', 'De boca aberta.', [
            ['rester **bouche** bée', 'ficar boquiaberto'],
          ]),
        ],
      },
    }),
    p('Tomber dans les pommes', {
      definition: "perdre connaissance d'un coup",
      definitionPt: 'Muito calor, muita gente, e o fã foi ao chão.',
      translationPt: 'desmaiar', english: 'To pass out', topics: ['health'],
      example: { text: 'Il fait si chaud que je vais tomber dans les ____.', answer: 'pommes', wrong: ['pomme', 'paumes', 'pompes'], pt: 'Está tão quente que eu vou desmaiar.' },
      explanation: {
        lead: "Ninguém sabe por que maçãs. A palavra séria é **s'évanouir**.",
        blocks: [
          block('No médico', 'A versão séria.', [
            ["elle s'est **évanouie**", 'ela desmaiou'],
          ]),
        ],
      },
    }),
    p('Se faire désirer', {
      definition: 'se faire attendre exprès',
      definitionPt: 'Oito e meia, nove, nove e meia, e nada da cantora.',
      translationPt: 'fazer charme, fazer-se esperar', english: 'To keep people waiting on purpose', topics: ['people', 'time'],
      example: { text: 'Une star doit savoir se faire ____.', answer: 'désirer', wrong: ['désire', 'désiré', 'dessiner'], pt: 'Uma estrela tem de saber se fazer esperar.' },
      explanation: {
        lead: '**Faire** + infinitivo com **se**: provocar isso nos outros.',
        blocks: [
          block('O mesmo molde', 'Outra dupla.', [
            ['se faire **comprendre**', 'fazer-se entender'],
          ]),
        ],
      },
    }),
    p('Avoir le trac', {
      definition: 'avoir peur avant de passer devant un public',
      definitionPt: 'Mãos molhadas, joelhos bambos, cinco minutos para entrar.',
      translationPt: 'estar com frio na barriga', english: 'To have stage fright', topics: ['feelings', 'music'],
      example: { text: 'Même après cinquante ans, on peut avoir le ____.', answer: 'trac', wrong: ['truc', 'tracs', 'trou'], pt: 'Mesmo depois de cinquenta anos, dá para ter frio na barriga.' },
      explanation: {
        lead: 'Medo de palco, de prova e de falar francês.',
        blocks: [
          block('Medo comum', 'O de sempre.', [
            ['avoir **peur** du noir', 'ter medo do escuro'],
          ]),
        ],
      },
    }),
    p("Être sur la même longueur d'onde", {
      definition: 'se comprendre très bien',
      definitionPt: 'Os dois começaram a mesma nota sem se olhar.',
      translationPt: 'estar na mesma sintonia', english: 'To be on the same wavelength', topics: ['communication', 'people'],
      example: { text: "Avec mon batteur, on est sur la même ____ d'onde.", answer: 'longueur', wrong: ['longueurs', 'langueur', 'largeur'], pt: 'Com o meu baterista, a gente está na mesma sintonia.' },
      explanation: {
        lead: "**Longueur d'onde**: comprimento de onda, do rádio.",
        blocks: [
          block('Onda', 'De água ou de rádio.', [
            ['une **onde** radio', 'uma onda de rádio'],
          ]),
        ],
      },
    }),
    p('En avant la musique !', {
      definition: 'allez, on commence !',
      definitionPt: 'Luzes apagadas, instrumentos ligados, um olhar.',
      translationPt: 'que comecem os trabalhos!', english: "Let's get this show on the road!", topics: ['music', 'actions'],
      example: { text: 'Tout le monde est prêt ? En avant la ____ !', answer: 'musique', wrong: ['musiques', 'musicale', 'masque'], pt: 'Todo mundo pronto? Que comecem os trabalhos!' },
      explanation: {
        lead: 'Serve para começar show, mudança ou faxina.',
        blocks: [
          block('Para a frente', 'Sem música.', [
            ['en **avant** !', 'para a frente!'],
          ]),
        ],
      },
    }),
    p('Être né sous une bonne étoile', {
      definition: 'avoir toujours de la chance',
      definitionPt: 'Perdeu o avião, e o avião nem decolou.',
      translationPt: 'nascer com a estrela boa, ter sorte', english: 'To be born under a lucky star', topics: ['feelings', 'people'],
      example: { text: 'Tu dois être né sous une bonne ____ !', answer: 'étoile', wrong: ['étoiles', 'toile', 'école'], pt: 'Você deve ter nascido com a estrela boa!' },
      explanation: {
        lead: 'E dormir ao ar livre é **dormir à la belle étoile**.',
        blocks: [
          block('A outra estrela', 'Você já viu no deserto.', [
            ['dormir à la belle **étoile**', 'dormir ao relento'],
          ]),
        ],
      },
    }),
    p('Partir en fumée', {
      definition: 'disparaître, être détruit par le feu ou par la malchance',
      definitionPt: 'O cassino, os instrumentos, o contrato: nada sobrou.',
      translationPt: 'virar fumaça', english: 'To go up in smoke', topics: ['nature', 'actions'],
      example: { text: "J'ai vu tous mes projets partir en ____.", answer: 'fumée', wrong: ['fumées', 'fumer', 'famille'], pt: 'Vi todos os meus projetos virarem fumaça.' },
      explanation: {
        lead: 'Aqui foi de verdade: o cassino, em 1971.',
        blocks: [
          block('Fumaça e fogo', 'O resto você sabe.', [
            ["la **fumée** sur l'eau", 'a fumaça sobre a água'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('montreux-coulisses', 'Dix minutes avant le concert', {
      cefr: 'B2',
      summaryPt: 'Nos bastidores: a guitarra sumiu e o público espera',
      topics: ['music', 'feelings'],
      dialogue: {
        scene: 'En cherchant ta place, tu ouvres la mauvaise porte : te voilà dans les coulisses.',
        scenePt: 'Procurando o seu lugar, você abre a porta errada: e aí está você, nos bastidores.',
        partner: { name: 'Milo, trompettiste', icon: '🎺' },
        turns: [
          { speaker: 'them', text: 'Enfin ! Tu es le nouveau guitariste ?', pt: 'Finalmente! Você é o novo guitarrista?' },
          { speaker: 'you', text: 'Moi ? Non, je cherche le siège vingt-deux.', pt: 'Eu? Não, estou procurando a poltrona vinte e dois.', wrong: ['Moi ? Non, je cherche la siège vingt-deux.', 'Moi ? Non, je cherches le siège vingt-deux.', 'Je ? Non, je cherche le siège vingt-deux.'] },
          { speaker: 'them', text: 'Tu as deux mains, ça suffit. Tu joues quoi ?', pt: 'Você tem duas mãos, já basta. Você toca o quê?' },
          { speaker: 'you', text: 'Trois accords, et encore. Il joue sans ____.', answer: 'partition', wrong: ['partitions', 'pantalon', 'papillon'], pt: 'Três acordes, e olhe lá. Ele toca sem partitura.' },
          { speaker: 'them', text: "Parfait, nous non plus ! C'est du jazz.", pt: 'Perfeito, nós também não! É jazz.' },
          { speaker: 'you', text: 'Même après cinquante ans, on peut avoir le ____.', answer: 'trac', wrong: ['truc', 'tracs', 'trou'], pt: 'Mesmo depois de cinquenta anos, dá para ter frio na barriga.' },
          { speaker: 'them', text: 'Normal. Moi, je vomis avant chaque concert depuis vingt ans.', pt: 'Normal. Eu vomito antes de cada show há vinte anos.' },
          { speaker: 'you', text: 'Merci, ça me rassure beaucoup !', pt: 'Obrigado, isso me tranquiliza muito!', wrong: ['Merci, ça me rassures beaucoup !', 'Merci, ça moi rassure beaucoup !', 'Merci, ça me rassure très !'] },
          { speaker: 'them', text: "Lady Blue n'est pas là. Elle est toujours en retard.", pt: 'Lady Blue não chegou. Ela sempre se atrasa.' },
          { speaker: 'you', text: 'Une star doit savoir se faire ____.', answer: 'désirer', wrong: ['désire', 'désiré', 'dessiner'], pt: 'Uma estrela tem de saber se fazer esperar.' },
          { speaker: 'them', text: 'Tu entends le public ? Ils tapent des pieds.', pt: 'Está ouvindo o público? Estão batendo os pés.' },
          { speaker: 'you', text: 'Le public ____ son nom. Il faut commencer !', answer: 'hurle', wrong: ['hurler', 'hurlons', 'hurlez'], pt: 'O público berra o nome dela. É preciso começar!' },
          { speaker: 'them', text: 'Prends ce micro. Dis quelque chose !', pt: 'Pegue este microfone. Diga alguma coisa!' },
          { speaker: 'you', text: 'Bonsoir, Montreux ! Vous allez bien ?', pt: 'Boa noite, Montreux! Tudo bem com vocês?', wrong: ['Bonsoir, Montreux ! Vous aller bien ?', 'Bonsoir, Montreux ! Vous êtes bien allés ?', 'Bonne nuit, Montreux ! Vous allez bien ?'] },
          { speaker: 'them', text: 'Ils répondent ! Continue !', pt: 'Eles responderam! Continue!' },
          { speaker: 'you', text: '____ la guitare et recule !', answer: 'Branche', wrong: ['Branchent', 'Brancher', 'Branchons'], pt: 'Ligue a guitarra e se afaste!' },
          { speaker: 'them', text: "C'est branché ! Un, deux, trois...", pt: 'Está ligada! Um, dois, três...' },
          { speaker: 'you', text: 'Un ____ de batterie, à cette heure ? Les pauvres voisins !', answer: 'solo', wrong: ['solos', 'sol', 'soleil'], pt: 'Um solo de bateria, a esta hora? Coitados dos vizinhos!' },
          { speaker: 'them', text: 'Regarde le public ! Personne ne part.', pt: 'Olhe o público! Ninguém está indo embora.' },
          { speaker: 'you', text: 'Quelle ____ dans ce bar !', answer: 'ambiance', wrong: ['ambiances', 'ambulance', 'amande'], pt: 'Que clima neste bar!' },
          { speaker: 'them', text: "C'est une scène, pas un bar ! Et voilà Lady Blue.", pt: 'Isto é um palco, não um bar! E aí vem a Lady Blue.' },
          { speaker: 'you', text: 'Ouf ! Siège vingt-deux, me voilà.', pt: 'Ufa! Poltrona vinte e dois, aqui vou eu.', wrong: ['Ouf ! Siège vingt-deux, je voilà.', 'Ouf ! Siège vingt-deux, voilà moi.', 'Ouf ! Siège vingt-deux, me voici là.'] },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Lady Blue pense que les chansons tristes sont les seules vraies chansons. Toi, tu défends la joie.',
      scenePt: 'Lady Blue acha que as canções tristes são as únicas canções de verdade. Você defende a alegria.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Assieds-toi, mon chou. Personne n'a jamais pleuré sur une chanson gaie.", pt: 'Sente-se, meu bem. Ninguém nunca chorou com uma canção alegre.' },
        { speaker: 'you', text: 'Justement ! Une chanson ____ pour se réveiller.', answer: 'rythmée', wrong: ['rythmé', 'rythmés', 'athée'], pt: 'Pois é! Uma canção animada para acordar.' },
        { speaker: 'them', text: 'Pour se réveiller, il y a le café.', pt: 'Para acordar, existe o café.' },
        { speaker: 'you', text: 'Il devient ____ après deux verres. Et après, il rentre chez lui.', answer: 'mélancolique', wrong: ['mélancoliques', 'métallique', 'mélodie'], pt: 'Ele fica melancólico depois de dois copos. E depois ele volta para casa.' },
        { speaker: 'them', text: 'Ha ! Tu parles de mon ex-mari.', pt: 'Ha! Você está falando do meu ex-marido.' },
        { speaker: 'you', text: 'Pardon ! Je parlais des clients du bar.', pt: 'Desculpe! Eu estava falando dos clientes do bar.', wrong: ['Pardon ! Je parlait des clients du bar.', 'Pardon ! Je parlais de les clients du bar.', "Pardon ! J'ai parlais des clients du bar."] },
        { speaker: 'them', text: 'Le blues vient de loin, tu sais. Il vient de la douleur.', pt: 'O blues vem de longe, sabe. Ele vem da dor.' },
        { speaker: 'you', text: "Le blues est né de l'____. Mais il fait aussi danser !", answer: 'oppression', wrong: ['oppressions', 'opposition', 'opération'], pt: 'O blues nasceu da opressão. Mas também faz dançar!' },
        { speaker: 'them', text: "Hmm. Continue, tu m'intéresses.", pt: 'Hum. Continue, está me interessando.' },
        { speaker: 'you', text: 'Chez moi, on danse sur des paroles très tristes.', pt: 'Na minha terra, a gente dança com letras muito tristes.', wrong: ['Chez moi, on danses sur des paroles très tristes.', 'Chez moi, on danse sur des paroles très triste.', 'Chez je, on danse sur des paroles très tristes.'] },
        { speaker: 'them', text: 'Danser en pleurant ? Voilà du grand art.', pt: 'Dançar chorando? Isso sim é grande arte.' },
        { speaker: 'you', text: "Avec mon batteur, on est sur la même ____ d'onde.", answer: 'longueur', wrong: ['longueurs', 'langueur', 'largeur'], pt: 'Com o meu baterista, a gente está na mesma sintonia.' },
        { speaker: 'them', text: 'Ne me vole pas mon batteur, toi !', pt: 'Não me roube o meu baterista, hein!' },
        { speaker: 'you', text: 'Il siffle une ____ triste. Et moi, je tape des mains.', answer: 'mélodie', wrong: ['mélodies', 'mémoire', 'méthode'], pt: 'Ele assobia uma melodia triste. E eu bato palmas.' },
        { speaker: 'them', text: 'Comme ça ? Tu tapes à côté du temps, mon chou.', pt: 'Assim? Você está batendo fora do tempo, meu bem.' },
        { speaker: 'you', text: 'On a ____ un lit avec des manteaux. Pardon, mauvaise phrase !', answer: 'improvisé', wrong: ['improviser', 'improvisons', 'improvisez'], pt: 'A gente improvisou uma cama com casacos. Desculpe, frase errada!' },
        { speaker: 'them', text: "Mais non, c'est du jazz ! On garde tout.", pt: 'Imagine, isso é jazz! A gente aproveita tudo.' },
        { speaker: 'you', text: 'Alors, une chanson triste, mais rythmée ?', pt: 'Então, uma canção triste, mas animada?', wrong: ['Alors, une chanson triste, mais rythmé ?', 'Alors, un chanson triste, mais rythmée ?', 'Alors, une chanson tristes, mais rythmées ?'] },
        { speaker: 'them', text: 'Deux couplets tristes, un refrain gai. Pas plus.', pt: 'Duas estrofes tristes, um refrão alegre. Mais que isso, não.' },
        { speaker: 'you', text: "Tout le monde chante le ____. C'est lui qui reste !", answer: 'refrain', wrong: ['refrains', 'retraite', 'requin'], pt: 'Todo mundo canta o refrão. É ele que fica!' },
        { speaker: 'them', text: 'Marché conclu. Mais le dernier mot sera triste.', pt: 'Negócio fechado. Mas a última palavra será triste.' },
      ],
    },
    {
      scene: "Le concert commence dans une heure, et Lady Blue n'a plus de voix. Tu dois trouver une solution avec elle.",
      scenePt: 'O show começa em uma hora, e Lady Blue está sem voz. Você precisa achar uma solução com ela.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Kof, kof... C'est fini, mon chou. Annule tout.", pt: 'Cof, cof... Acabou, meu bem. Cancele tudo.' },
        { speaker: 'you', text: 'La chanteuse est ____, catastrophe ! Pas de panique, il reste une heure.', answer: 'enrouée', wrong: ['enroué', 'enroués', 'énorme'], pt: 'A cantora está rouca, que catástrofe! Calma, ainda resta uma hora.' },
        { speaker: 'them', text: "Une heure ? J'ai une grenouille dans la gorge !", pt: 'Uma hora? Estou com um sapo na garganta!' },
        { speaker: 'you', text: 'Un chat, vous voulez dire. Du thé au miel ?', pt: 'A senhora quer dizer um gato. Chá com mel?', wrong: ['Un chat, vous veux dire. Du thé au miel ?', 'Un chat, vous voulez dire. De la thé au miel ?', 'Un chat, vous voulez dites. Du thé à le miel ?'] },
        { speaker: 'them', text: 'Du thé ! En 1971, on buvait autre chose.', pt: 'Chá! Em 1971, a gente bebia outra coisa.' },
        { speaker: 'you', text: 'Le thé fait enfin ____. Vous parlez déjà mieux !', answer: 'effet', wrong: ['effets', 'effort', 'effondrement'], pt: 'O chá finalmente faz efeito. A senhora já está falando melhor!' },
        { speaker: 'them', text: 'Mais les aigus, impossible.', pt: 'Mas os agudos, impossível.' },
        { speaker: 'you', text: 'La ____ commence par do. On descend tout de deux tons !', answer: 'gamme', wrong: ['gammes', 'gare', 'gauche'], pt: 'A escala começa pelo dó. A gente baixa tudo dois tons!' },
        { speaker: 'them', text: 'Plus bas ? Avec cette voix de camion ?', pt: 'Mais grave? Com esta voz de caminhão?' },
        { speaker: 'you', text: 'Sa voix ____ fait son charme. Le public va adorer.', answer: 'rauque', wrong: ['rauques', 'rapide', 'raquette'], pt: 'A voz rouca dela é o seu charme. O público vai adorar.' },
        { speaker: 'them', text: 'Flatteur. Et si elle casse au milieu ?', pt: 'Bajulador. E se ela falhar no meio?' },
        { speaker: 'you', text: 'Alors, le public chantera avec vous.', pt: 'Então o público vai cantar com a senhora.', wrong: ['Alors, le public chanteras avec vous.', 'Alors, le public va chantera avec vous.', 'Alors, le public chantera avec tu.'] },
        { speaker: 'them', text: 'Ils connaissent les paroles ?', pt: 'Eles conhecem a letra?' },
        { speaker: 'you', text: 'Ses ____ connaissent toutes les paroles. Je les ai entendus sur le quai.', answer: 'fans', wrong: ['fan', 'façons', 'faims'], pt: 'Os fãs dela sabem todas as letras. Eu ouvi no cais.' },
        { speaker: 'them', text: 'Même mes vieux disques ?', pt: 'Até os meus discos velhos?' },
        { speaker: 'you', text: 'Il a tous ses ____ en vinyle. Le monsieur du premier rang !', answer: 'albums', wrong: ['album', 'algues', 'alarmes'], pt: 'Ele tem todos os álbuns dela em vinil. O senhor da primeira fila!' },
        { speaker: 'them', text: "Lui ? C'est mon ex-mari, encore.", pt: 'Ele? É o meu ex-marido, de novo.' },
        { speaker: 'you', text: 'Alors, chantez-lui la plus triste.', pt: 'Então cante para ele a mais triste.', wrong: ['Alors, chantez-le la plus triste.', 'Alors, chanter-lui la plus triste.', 'Alors, chantez-lui la plus tristes.'] },
        { speaker: 'them', text: "Oh, je t'aime, toi. Donne-moi mes lunettes.", pt: 'Ah, eu adoro você. Me dê os meus óculos.' },
        { speaker: 'you', text: 'Tout le monde est prêt ? En avant la ____ !', answer: 'musique', wrong: ['musiques', 'musicale', 'masque'], pt: 'Todo mundo pronto? Que comecem os trabalhos!' },
        { speaker: 'them', text: 'Écoute-les ! Ils sont déjà debout.', pt: 'Escute só! Já estão de pé.' },
        { speaker: 'you', text: "Une ____ de dix minutes ! Et vous n'avez pas encore commencé.", answer: 'ovation', wrong: ['ovations', 'location', 'station'], pt: 'Uma ovação de dez minutos! E a senhora ainda nem começou.' },
        { speaker: 'them', text: 'Ce soir, je chante pour les enroués du monde entier.', pt: 'Esta noite eu canto para os roucos do mundo inteiro.' },
      ],
    },
  ],
}
