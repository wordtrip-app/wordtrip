import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 78: Notre-Dame. The cathedral: fire, rebuilding and craftsmanship.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:28'].boss

export const phase78: Phase = {
  id: 'fr:b2:28',
  number: 78,
  cefr: 'B2',
  city: 'Notre-Dame',
  region: 'França',
  arrival: 'Os sinos tocam, e você sente no peito. A pedra está clara como no primeiro dia, há oitocentos anos. Um homem com serragem na barba bate no para-choque do micro-ônibus: "Isso aqui tem conserto".',
  senses: [
    s("s'effondrer", 'verb', {
      definition: "tomber d'un coup, pour un bâtiment ou une personne",
      definitionPt: 'cair de repente, no caso de uma construção ou pessoa',
      translationPt: 'desabar, desmoronar', english: 'to collapse', topics: ['actions', 'feelings'],
      examples: [
        x("La flèche s'est ____ à dix-neuf heures cinquante.", 'effondrée', 'A flecha desabou às dezenove e cinquenta.', 'pc'),
        x("Il s'____ sur le canapé après trois marches.", 'effondre', 'Ele desaba no sofá depois de três degraus.'),
        x("Le toit menace de s'____.", 'effondrer', 'O telhado ameaça desabar.', 'inf'),
      ],
      explanation: {
        lead: 'De **fond**, o fundo. Paris inteira viu a flecha cair, em silêncio, em 2019.',
        blocks: [
          block('Os preços também', 'No jornal econômico.', [
            ["les prix s'**effondrent**", 'os preços despencam'],
          ]),
        ],
      },
    }),
    s('reconstruire', 'verb', {
      definition: 'bâtir une nouvelle fois ce qui est détruit',
      definitionPt: 'erguer de novo o que foi destruído',
      translationPt: 'reconstruir', english: 'to rebuild', topics: ['actions', 'home'],
      antonym: ['détruire', 'destruir'],
      examples: [
        x('On ____ la charpente à la hache.', 'reconstruit', 'A gente reconstrói a estrutura do telhado a machado.'),
        x('Ils ont tout ____ en cinq ans.', 'reconstruit', 'Eles reconstruíram tudo em cinco anos.', 'pc'),
        x('Après le divorce, elle a dû se ____.', 'reconstruire', 'Depois do divórcio, ela teve de se reconstruir.', 'inf'),
      ],
      explanation: {
        lead: '**Re-** + **construire**. Prédio, cidade, gente. Segue **conduire**.',
        blocks: [
          block('O primeiro', 'Tijolo por tijolo.', [
            ['**construire** une maison', 'construir uma casa'],
          ]),
        ],
      },
    }),
    s('voûte', 'noun', {
      definition: 'plafond courbe en pierre',
      definitionPt: 'teto curvo de pedra',
      translationPt: 'abóbada', english: 'vault', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ a tenu, presque partout.', 'voûte', 'A abóbada aguentou, quase toda.', 'pc'),
        x("Un pigeon apprend l'orgue sous la ____.", 'voûte', 'Um pombo aprende órgão debaixo da abóbada.'),
        x('Les ____ renvoient mon éternuement six fois.', 'voûtes', 'As abóbadas devolvem o meu espirro seis vezes.'),
      ],
      explanation: {
        lead: 'A do céu: **la voûte céleste**. As costas de quem lê demais: **le dos voûté**.',
        blocks: [
          block('O céu', 'Deitado na grama.', [
            ['la **voûte** céleste', 'a abóbada celeste'],
          ]),
        ],
      },
    }),
    s('arc-boutant', 'noun', {
      definition: "grand bras de pierre qui soutient un mur de l'extérieur",
      definitionPt: 'grande braço de pedra que sustenta uma parede pelo lado de fora',
      translationPt: 'arcobotante', english: 'flying buttress', gender: 'm', topics: ['home'],
      examples: [
        x("L'____ ressemble à une patte d'araignée.", 'arc-boutant', 'O arcobotante parece uma pata de aranha.'),
        x("Sans ____, le mur s'ouvre comme un livre.", 'arc-boutant', 'Sem arcobotante, a parede se abre como um livro.'),
        x('Vingt-huit ____ autour du chœur, dit Quentin.', 'arcs-boutants', 'Vinte e oito arcobotantes em volta do coro, diz Quentin.'),
      ],
      explanation: {
        lead: '**Un arc** que empurra (**bouter**). Joana d\'Arc queria "bouter les Anglais hors de France"!',
        blocks: [
          block("Joana d'Arc", 'Expulsar, em francês velho.', [
            ['**bouter** les Anglais hors de France', 'expulsar os ingleses da França'],
          ]),
        ],
      },
    }),
    s('pilier', 'noun', {
      definition: 'grosse colonne qui porte un bâtiment ; aussi, personne essentielle',
      definitionPt: 'coluna grossa que sustenta uma construção; também, pessoa essencial',
      translationPt: 'pilar', english: 'pillar', gender: 'm', topics: ['home'],
      examples: [
        x("Derrière ce ____, on n'entend rien, mais on dort bien.", 'pilier', 'Atrás deste pilar, não se ouve nada, mas se dorme bem.'),
        x("Quentin est le ____ de l'équipe, et du café.", 'pilier', 'Quentin é o pilar da equipe, e do café.'),
        x('Les ____ noircis ont retrouvé leur blondeur.', 'piliers', 'Os pilares enegrecidos recuperaram o tom claro.', 'pc'),
      ],
      explanation: {
        lead: 'No rúgbi, um grandalhão. No bar: **un pilier de bar**, aquele que nunca sai do balcão.',
        blocks: [
          block('No balcão', 'Conhece todo mundo.', [
            ['un **pilier** de bar', 'um frequentador assíduo de bar'],
          ]),
        ],
      },
    }),
    s('gargouille', 'noun', {
      definition: "sculpture en forme de monstre qui rejette l'eau de pluie",
      definitionPt: 'escultura em forma de monstro que joga fora a água da chuva',
      translationPt: 'gárgula', english: 'gargoyle', gender: 'f', topics: ['home'],
      examples: [
        x('La ____ crache sur les touristes, avec précision.', 'gargouille', 'A gárgula cospe nos turistas, com precisão.'),
        x("Une ____ a perdu un nez dans l'orage.", 'gargouille', 'Uma gárgula perdeu o nariz na tempestade.', 'pc'),
        x('Les ____ bavardent quand il pleut.', 'gargouilles', 'As gárgulas tagarelam quando chove.'),
      ],
      explanation: {
        lead: 'De **gorge**, garganta. O barulho da água vira o da barriga: **gargouiller**, que você já viu.',
        blocks: [
          block('A barriga', 'Meio-dia no canteiro.', [
            ['ça **gargouille**', 'está roncando (a barriga)'],
          ]),
        ],
      },
    }),
    s('chimère', 'noun', {
      definition: 'monstre de pierre sans rôle utile ; aussi, rêve impossible',
      definitionPt: 'monstro de pedra sem função; também, sonho impossível',
      translationPt: 'quimera', english: 'chimera', gender: 'f', topics: ['home', 'feelings'],
      examples: [
        x('La ____ regarde Paris, la tête dans les mains.', 'chimère', 'A quimera olha Paris, com a cabeça nas mãos.'),
        x('Un appartement pas cher, quelle ____ !', 'chimère', 'Um apartamento barato, que quimera!'),
        x('Les ____ datent du dix-neuvième siècle seulement.', 'chimères', 'As quimeras são só do século dezenove.'),
      ],
      explanation: {
        lead: 'Se cospe água, é **gargouille**; se só assusta, **chimère**. O famoso pensativo é uma chimère!',
        blocks: [
          block('Sonhos', 'Dom Quixote entende.', [
            ['courir après des **chimères**', 'correr atrás de sonhos impossíveis'],
          ]),
        ],
      },
    }),
    s('bossu', 'noun', {
      definition: 'personne qui a le dos déformé',
      definitionPt: 'pessoa que tem as costas deformadas',
      translationPt: 'corcunda', english: 'hunchback', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ de Notre-Dame sonne les cloches et aime en silence.', 'bossu', 'O corcunda de Notre-Dame toca os sinos e ama em silêncio.'),
        x('Un ____ au grand cœur, dans un gros livre.', 'bossu', 'Um corcunda de grande coração, num livro grosso.'),
        x('Ils appelaient les ____ « porte-bonheur », quelle époque.', 'bossus', 'Chamavam os corcundas de "amuletos", que época.', 'im'),
      ],
      explanation: {
        lead: '**Une bosse** é a corcova, do camelo e do galo na testa! Nunca chame ninguém assim: é ofensivo.',
        blocks: [
          block('Riso contagioso', 'Expressão estranha, em uso.', [
            ['rire comme un **bossu**', 'rir a mais não poder'],
          ]),
        ],
      },
    }),
    s('bohémienne', 'noun', {
      definition: "femme d'un peuple voyageur, dans les vieux romans",
      definitionPt: 'mulher de um povo viajante, nos romances antigos',
      translationPt: 'cigana (termo antigo)', english: 'gypsy woman (old term)', gender: 'f', topics: ['people'],
      examples: [
        x("La ____ danse, Paris s'arrête.", 'bohémienne', 'A cigana dança, Paris para.'),
        x('Hugo appelle Esmeralda « la ____ ».', 'bohémienne', 'Hugo chama Esmeralda de "a cigana".'),
        x('Deux ____ et une chèvre savante.', 'bohémiennes', 'Duas ciganas e uma cabra sabida.'),
      ],
      explanation: {
        lead: 'Palavra de livro, hoje mal vista. Diga **les Roms** ou **les gens du voyage**.',
        blocks: [
          block('Hoje', 'O termo respeitoso.', [
            ['les gens du **voyage**', 'os povos viajantes'],
          ]),
        ],
      },
    }),
    s('parvis', 'noun', {
      definition: 'place devant une église',
      definitionPt: 'praça na frente de uma igreja',
      translationPt: 'adro', english: 'forecourt', gender: 'm', topics: ['places'],
      examples: [
        x('Sur le ____, tout le monde lève le nez.', 'parvis', 'No adro, todo mundo levanta o nariz.'),
        x('Un ____ plein de téléphones et de moineaux.', 'parvis', 'Um adro cheio de celulares e de pardais.'),
        x("Rendez-vous sur le ____, près de l'étoile de bronze.", 'parvis', 'Encontro no adro, perto da estrela de bronze.'),
      ],
      explanation: {
        lead: 'No chão está **le point zéro**: dele se contam todas as distâncias da França! Pise nele: dizem que você volta.',
        blocks: [
          block('O quilômetro zero', 'Um pé basta.', [
            ['le **point** zéro des routes de France', 'o marco zero das estradas da França'],
          ]),
        ],
      },
    }),
    s("couronne d'épines", 'noun', {
      definition: 'cercle de branches piquantes posé sur la tête de Jésus',
      definitionPt: 'círculo de ramos com espinhos posto na cabeça de Jesus',
      translationPt: 'coroa de espinhos', english: 'crown of thorns', gender: 'f', topics: ['clothes'],
      examples: [
        x('Les pompiers ont sauvé la ____.', "couronne d'épines", 'Os bombeiros salvaram a coroa de espinhos.', 'pc'),
        x('La ____ est montrée certains vendredis.', "couronne d'épines", 'A coroa de espinhos é exibida em algumas sextas.'),
        x('Une ____ contre un trésor : le roi a payé.', "couronne d'épines", 'Uma coroa de espinhos por um tesouro: o rei pagou.', 'pc'),
      ],
      explanation: {
        lead: 'São Luís pagou por ela mais que pela igreja que a abrigava. Um capelão entrou no fogo para buscá-la.',
        blocks: [
          block('Também no pé', 'Do roseiral.', [
            ['tirer une **épine** du pied', 'tirar um peso das costas de alguém'],
          ]),
        ],
      },
    }),
    s('échafaudage', 'noun', {
      definition: 'construction en métal pour travailler en hauteur',
      definitionPt: 'construção de metal para trabalhar no alto',
      translationPt: 'andaime', english: 'scaffolding', gender: 'm', topics: ['work', 'home'],
      examples: [
        x("L'____ a fondu et tenu, un miracle.", 'échafaudage', 'O andaime derreteu e aguentou, um milagre.', 'pc'),
        x("Du haut de l'____, Quentin déjeune avec les anges.", 'échafaudage', 'Do alto do andaime, Quentin almoça com os anjos.'),
        x("Des ____ cachent toujours ce qu'on vient voir.", 'échafaudages', 'Andaimes sempre escondem o que a gente vem ver.'),
      ],
      explanation: {
        lead: 'Regra de viagem: o monumento que você sonhou estará de andaime. **Échafauder** um plano: armar.',
        blocks: [
          block('Um plano', 'Na mesa do café.', [
            ['**échafauder** un plan', 'bolar um plano'],
          ]),
        ],
      },
    }),
    s('tailleur de pierre', 'noun', {
      definition: 'artisan qui coupe et sculpte des blocs pour bâtir',
      definitionPt: 'artesão que corta e esculpe blocos para construir',
      translationPt: 'canteiro (de pedra)', english: 'stonemason', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ cache un petit chat dans le mur.', 'tailleur de pierre', 'O canteiro esconde um gatinho na parede.'),
        x("Un ____ signe d'un trait discret.", 'tailleur de pierre', 'Um canteiro assina com um traço discreto.'),
        x("Les ____ ont des mains d'écorce.", 'tailleurs de pierre', 'Os canteiros têm mãos de casca de árvore.'),
      ],
      explanation: {
        lead: '**Un tailleur**, sozinho, corta tecido: o alfaiate. E é também o terninho feminino!',
        blocks: [
          block('O alfaiate', 'Alfinetes na boca.', [
            ['un **tailleur** sur mesure', 'um alfaiate sob medida'],
          ]),
        ],
      },
    }),
    s('donateur', 'noun', {
      definition: "personne qui offre de l'argent pour une cause",
      definitionPt: 'pessoa que oferece dinheiro para uma causa',
      translationPt: 'doador', english: 'donor', gender: 'm', topics: ['people', 'money'],
      examples: [
        x('Le ____ veut rester anonyme, mais pas trop.', 'donateur', 'O doador quer ficar anônimo, mas nem tanto.'),
        x('Une ____ de huit ans a vidé sa tirelire.', 'donatrice', 'Uma doadora de oito anos esvaziou o cofrinho.', 'pc'),
        x('Trois cent quarante mille ____, de cent cinquante pays.', 'donateurs', 'Trezentos e quarenta mil doadores, de cento e cinquenta países.'),
      ],
      explanation: {
        lead: 'De sangue é **un donneur**, **une donneuse**. Dinheiro doa, sangue dá.',
        blocks: [
          block('De sangue', 'Biscoito incluído.', [
            ['un **donneur** de sang', 'um doador de sangue'],
          ]),
        ],
      },
    }),
    s('chapitre', 'noun', {
      definition: "partie d'un livre",
      definitionPt: 'parte de um livro',
      translationPt: 'capítulo', english: 'chapter', gender: 'm', topics: ['communication'],
      examples: [
        x("Encore un ____, et j'éteins. Enfin, deux.", 'chapitre', 'Mais um capítulo e eu apago a luz. Quer dizer, dois.'),
        x("Un nouveau ____ s'ouvre, avec les cloches.", 'chapitre', 'Um novo capítulo se abre, com os sinos.'),
        x('Hugo consacre des ____ entiers à la pierre.', 'chapitres', 'Hugo dedica capítulos inteiros à pedra.'),
      ],
      explanation: {
        lead: 'Lembra dos monges? Na sala deles se lia um capítulo por dia: **avoir voix au chapitre**!',
        blocks: [
          block('Você sabe esta', 'Direito a voto.', [
            ['avoir voix au **chapitre**', 'ter direito a opinar'],
          ]),
        ],
      },
    }),
    s('gothique', 'adjective', {
      definition: 'du style des cathédrales aux grandes fenêtres pointues ; aussi, noir et mystérieux',
      definitionPt: 'do estilo das catedrais de grandes janelas pontudas; também, sombrio e misterioso',
      translationPt: 'gótico', english: 'Gothic', topics: ['descriptions', 'hobbies'],
      examples: [
        x('Un arc ____ pointe vers le ciel comme un doigt.', 'gothique', 'Um arco gótico aponta para o céu como um dedo.'),
        x('Une ado ____ photographie les monstres du toit.', 'gothique', 'Uma adolescente gótica fotografa os monstros do telhado.'),
        x('Des églises ____ nées autour de Paris.', 'gothiques', 'Igrejas góticas nascidas em volta de Paris.'),
      ],
      explanation: {
        lead: 'Era insulto! No Renascimento, "coisa de godos", de bárbaros. Como **impressionniste**.',
        blocks: [
          block('O estilo anterior', 'Paredes grossas, janelinhas.', [
            ["l'art **roman**", 'a arte românica'],
          ]),
        ],
      },
    }),
    s('bouleversé', 'adjective', {
      definition: 'très ému, touché au fond du cœur',
      definitionPt: 'muito emocionado, tocado no fundo do coração',
      translationPt: 'abalado', english: 'shaken', topics: ['feelings'],
      antonym: ['indifférent', 'indiferente'],
      examples: [
        x('Il est ____ et cherche ses clés partout.', 'bouleversé', 'Ele está abalado e procura as chaves por toda parte.'),
        x('Paris, ____, chantait sur les ponts.', 'bouleversée', 'Paris, abalada, cantava nas pontes.', 'im'),
        x('Des passants ____ se prenaient la main.', 'bouleversés', 'Passantes abalados se davam as mãos.', 'im'),
      ],
      explanation: {
        lead: 'O filme de Avignon era **bouleversant**; você sai **bouleversé**. **-ant** causa, **-é** sofre.',
        blocks: [
          block('Causa e efeito', 'Outro par.', [
            ["c'est fatig**ant**, je suis fatigu**é**", 'é cansativo, estou cansado'],
          ]),
        ],
      },
    }),
    s('noirci', 'adjective', {
      definition: 'devenu sombre à cause du feu ou de la saleté',
      definitionPt: 'que ficou escuro por causa do fogo ou da sujeira',
      translationPt: 'enegrecido', english: 'blackened', topics: ['descriptions'],
      antonym: ['blanchi', 'branqueado'],
      examples: [
        x('Un mur ____ par huit siècles de bougies.', 'noirci', 'Uma parede enegrecida por oito séculos de velas.'),
        x('Une statue ____ sourit sous la suie.', 'noircie', 'Uma estátua enegrecida sorri debaixo da fuligem.'),
        x('Des pages ____ de calculs et de café.', 'noircies', 'Páginas cobertas de cálculos e de café.'),
      ],
      explanation: {
        lead: '**Noir** + **-ir**: a receita que você sabe desde Nice: **rougir**, **grossir**, **noircir**.',
        blocks: [
          block('A receita', 'Pão esquecido.', [
            ['le pain a **noirci**', 'o pão ficou preto'],
          ]),
        ],
      },
    }),
    s('colossal', 'adjective', {
      definition: 'extrêmement grand',
      definitionPt: 'extremamente grande',
      translationPt: 'colossal', english: 'colossal', topics: ['descriptions'],
      antonym: ['minuscule', 'minúsculo'],
      examples: [
        x('Un travail ____ et une petite pause café.', 'colossal', 'Um trabalho colossal e uma pausinha para o café.'),
        x('Une somme ____ réunie en trois jours.', 'colossale', 'Uma soma colossal reunida em três dias.'),
        x('Des arbres ____ choisis un par un.', 'colossaux', 'Árvores colossais escolhidas uma por uma.'),
      ],
      explanation: {
        lead: 'Plural **colossaux**. Do Colosso de Rodes... e do Coliseu, vizinho dele!',
        blocks: [
          block('Mais um', 'Do tamanho do Coliseu.', [
            ['un appétit de **géant**', 'um apetite de gigante'],
          ]),
        ],
      },
    }),
    s('désastre', 'noun', {
      definition: 'événement terrible aux conséquences graves',
      definitionPt: 'acontecimento terrível de consequências graves',
      translationPt: 'desastre', english: 'disaster', gender: 'm', topics: ['feelings'],
      antonym: ['réussite', 'sucesso'],
      examples: [
        x('Le ____ a commencé par une alarme.', 'désastre', 'O desastre começou com um alarme.', 'pc'),
        x('Mon soufflé : un ____ en trois minutes.', 'désastre', 'O meu suflê: um desastre em três minutos.'),
        x('Après les ____, on compte les amis.', 'désastres', 'Depois dos desastres, a gente conta os amigos.'),
      ],
      explanation: {
        lead: '**Dés-** + **astre**: sem boa estrela! O contrário você viu: **né sous une bonne étoile**.',
        blocks: [
          block('Os astros', 'Leia o seu horóscopo.', [
            ['croire aux **astres**', 'acreditar nos astros'],
          ]),
        ],
      },
    }),
    s('prouesse', 'noun', {
      definition: 'action difficile faite avec talent',
      definitionPt: 'ação difícil feita com talento',
      translationPt: 'proeza', english: 'feat', gender: 'f', topics: ['actions'],
      examples: [
        x('Quelle ____ : mille chênes en deux ans !', 'prouesse', 'Que proeza: mil carvalhos em dois anos!'),
        x("La ____ du jour : personne n'est tombé.", 'prouesse', 'A proeza do dia: ninguém caiu.'),
        x('Ses ____ à la hache font taire le quartier.', 'prouesses', 'As proezas dele com o machado calam o bairro.'),
      ],
      explanation: {
        lead: 'De **preux**, o cavaleiro valente. Igual a **exploit**, mais nobre.',
        blocks: [
          block('O valente', 'Só em livros.', [
            ['un **preux** chevalier', 'um bravo cavaleiro'],
          ]),
        ],
      },
    }),
    s('inauguration', 'noun', {
      definition: "cérémonie d'ouverture",
      definitionPt: 'cerimônia de abertura',
      translationPt: 'inauguração', english: 'inauguration', gender: 'f', topics: ['people', 'work'],
      examples: [
        x("À l'____, le maire coupe le ruban et son doigt.", 'inauguration', 'Na inauguração, o prefeito corta a fita e o dedo.'),
        x("L'____ a eu lieu sous une pluie têtue.", 'inauguration', 'A inauguração aconteceu debaixo de uma chuva teimosa.', 'pc'),
        x('Il ne rate jamais les ____, ni les petits fours.', 'inaugurations', 'Ele nunca perde uma inauguração, nem os salgadinhos.'),
      ],
      explanation: {
        lead: 'Salgadinhos: **des petits fours**, "forninhos"! Já o **four** do teatro era fracasso.',
        blocks: [
          block('Os salgadinhos', 'O verdadeiro motivo.', [
            ['des petits **fours**', 'salgadinhos de festa'],
          ]),
        ],
      },
    }),
    s('don', 'noun', {
      definition: "chose qu'on offre ; aussi, talent naturel",
      definitionPt: 'coisa que se oferece; também, talento natural',
      translationPt: 'doação, dom', english: 'donation, gift', gender: 'm', topics: ['money', 'people'],
      examples: [
        x("Un ____ de deux euros, avec une lettre d'enfant.", 'don', 'Uma doação de dois euros, com uma carta de criança.'),
        x('Il a le ____ de parler au bois.', 'don', 'Ele tem o dom de falar com a madeira.'),
        x('Les ____ arrivaient du monde entier.', 'dons', 'As doações chegavam do mundo inteiro.', 'im'),
      ],
      explanation: {
        lead: 'Dois em um: o que se dá e o que se recebeu ao nascer. **Un donateur** dá o primeiro.',
        blocks: [
          block('De sangue', 'Um braço, um biscoito.', [
            ['le **don** du sang', 'a doação de sangue'],
          ]),
        ],
      },
    }),
    s('ravage', 'noun', {
      definition: 'grande destruction',
      definitionPt: 'grande destruição',
      translationPt: 'estrago, devastação', english: 'devastation', gender: 'm', topics: ['feelings'],
      examples: [
        x('Le ____ des flammes a duré une nuit.', 'ravage', 'A devastação das chamas durou uma noite.', 'pc'),
        x("Un goûter d'enfants : le ____ !", 'ravage', 'Uma festinha de crianças: a devastação!'),
        x('Son sourire fait des ____ à la cantine.', 'ravages', 'O sorriso dele faz estragos na cantina.'),
      ],
      explanation: {
        lead: '**Faire des ravages**: destruir... ou conquistar todos os corações do lugar!',
        blocks: [
          block('Conquistar', 'Sem fogo nenhum.', [
            ['faire des **ravages**', 'arrasar corações'],
          ]),
        ],
      },
    }),
    s('carboniser', 'verb', {
      definition: 'brûler complètement',
      definitionPt: 'queimar completamente',
      translationPt: 'carbonizar', english: 'to burn to a crisp', topics: ['actions'],
      examples: [
        x('Papa ____ les saucisses avec amour.', 'carbonise', 'O papai carboniza as linguiças com amor.'),
        x('Le feu a ____ la charpente.', 'carbonisé', 'O fogo carbonizou a estrutura do telhado.', 'pc'),
        x('On ne va pas ____ la tarte cette fois.', 'carboniser', 'Não vamos carbonizar a torta desta vez.', 'inf'),
      ],
      explanation: {
        lead: 'Exausto, na gíria: **je suis carbonisé**. Também **cramé**, queimado.',
        blocks: [
          block('Exausto', 'Sexta-feira.', [
            ['je suis **carbonisé**', 'estou um caco'],
          ]),
        ],
      },
    }),
    s('extincteur', 'noun', {
      definition: 'appareil rouge pour arrêter un feu',
      definitionPt: 'aparelho vermelho para apagar um fogo',
      translationPt: 'extintor', english: 'fire extinguisher', gender: 'm', topics: ['home'],
      examples: [
        x("L'____ a éteint le gâteau et les invités.", 'extincteur', 'O extintor apagou o bolo e os convidados.', 'pc'),
        x("Où est l'____ ? Derrière les cartons, bravo.", 'extincteur', 'Onde está o extintor? Atrás das caixas, parabéns.'),
        x("Deux ____ par étage, c'est la loi.", 'extincteurs', 'Dois extintores por andar, é a lei.'),
      ],
      explanation: {
        lead: 'O verbo é **éteindre**: luz, fogo e televisão.',
        blocks: [
          block('Apagar', 'Tudo com um verbo.', [
            ['**éteins** la lumière', 'apague a luz'],
          ]),
        ],
      },
    }),
    s('étinceler', 'verb', {
      definition: 'briller avec de petits éclats',
      definitionPt: 'brilhar com pequenos clarões',
      translationPt: 'cintilar, faiscar', english: 'to sparkle', topics: ['descriptions'],
      examples: [
        x('Le coq doré ____ tout en haut.', 'étincelle', 'O galo dourado cintila lá no alto.'),
        x('Ses yeux ont ____ : il y avait du dessert.', 'étincelé', 'Os olhos dela cintilaram: tinha sobremesa.', 'pc'),
        x('Les vitraux semblent ____ comme au premier jour.', 'étinceler', 'Os vitrais parecem cintilar como no primeiro dia.', 'inf'),
      ],
      explanation: {
        lead: 'De **étincelle**, a faísca. Dobra o "l" no presente: **il étincelle**. **Faire des étincelles** você já sabe.',
        blocks: [
          block('A faísca', 'Uma basta.', [
            ['une petite **étincelle**', 'uma faisquinha'],
          ]),
        ],
      },
    }),
    s('consoler', 'verb', {
      definition: "aider quelqu'un à être moins triste",
      definitionPt: 'ajudar alguém a ficar menos triste',
      translationPt: 'consolar', english: 'to comfort', topics: ['feelings'],
      examples: [
        x('Une dame inconnue ____ un pompier.', 'console', 'Uma senhora desconhecida consola um bombeiro.'),
        x("La glace m'a ____ mieux que mon psy.", 'consolé', 'O sorvete me consolou mais que o meu psicólogo.', 'pc'),
        x('Rien ne peut ____ un supporter de Marseille.', 'consoler', 'Nada consegue consolar um torcedor do Marselha.', 'inf'),
      ],
      explanation: {
        lead: 'Prêmio de consolação: **un lot de consolation**, na quermesse.',
        blocks: [
          block('Na quermesse', 'Um chaveiro.', [
            ['un lot de **consolation**', 'um prêmio de consolação'],
          ]),
        ],
      },
    }),
    s('deuil', 'noun', {
      definition: "tristesse et période après la mort de quelqu'un",
      definitionPt: 'tristeza e período depois da morte de alguém',
      translationPt: 'luto', english: 'mourning', gender: 'm', topics: ['feelings'],
      examples: [
        x('Il est en ____, parle-lui doucement.', 'deuil', 'Ele está de luto, fale com ele com carinho.'),
        x("Faire son ____ prend le temps qu'il faut.", 'deuil', 'Viver o luto leva o tempo que for preciso.'),
        x("Le quartier a porté le ____ d'une boulangerie.", 'deuil', 'O bairro ficou de luto por uma padaria.', 'pc'),
      ],
      explanation: {
        lead: '**Faire le deuil de** serve também para coisas: do emprego, do carro, do cabelo.',
        blocks: [
          block('Do cabelo', 'Boné ajuda.', [
            ["j'ai fait le **deuil** de mes cheveux", 'aceitei a perda do meu cabelo'],
          ]),
        ],
      },
    }),
    s('sangloter', 'verb', {
      definition: 'pleurer très fort, avec des secousses',
      definitionPt: 'chorar muito forte, com soluços',
      translationPt: 'soluçar (de chorar)', english: 'to sob', topics: ['feelings'],
      examples: [
        x('Elle ____ devant un film de chiens.', 'sanglote', 'Ela soluça diante de um filme de cachorro.'),
        x('Il a ____ en revoyant la nef.', 'sangloté', 'Ele soluçou ao rever a nave.', 'pc'),
        x("Arrête de ____, c'était un oignon !", 'sangloter', 'Pare de soluçar, era uma cebola!', 'inf'),
      ],
      explanation: {
        lead: 'O soluço de susto e comida é outro: **le hoquet**. Um copo de água não cura **un sanglot**.',
        blocks: [
          block('O outro soluço', 'Beba de cabeça para baixo.', [
            ["j'ai le **hoquet**", 'estou com soluço'],
          ]),
        ],
      },
    }),
    s('bénévole', 'noun', {
      definition: 'personne qui travaille sans être payée',
      definitionPt: 'pessoa que trabalha sem receber',
      translationPt: 'voluntário', english: 'volunteer', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ balaie en chantant du Brel.', 'bénévole', 'O voluntário varre cantando Brel.'),
        x('Une ____ guide en douze langues, dont les gestes.', 'bénévole', 'Uma voluntária guia em doze línguas, incluindo os gestos.'),
        x('Les ____ ont apporté de la soupe aux pompiers.', 'bénévoles', 'Os voluntários levaram sopa aos bombeiros.', 'pc'),
      ],
      explanation: {
        lead: 'Do latim "que quer bem". Falso amigo: **un volontaire** se oferece, mas pode ser pago!',
        blocks: [
          block('Quem levanta a mão', 'Silêncio na sala.', [
            ['y a-t-il un **volontaire** ?', 'alguém se oferece?'],
          ]),
        ],
      },
    }),
    s('relique', 'noun', {
      definition: 'objet sacré ayant appartenu à un saint',
      definitionPt: 'objeto sagrado que pertenceu a um santo',
      translationPt: 'relíquia', english: 'relic', gender: 'f', topics: ['people'],
      examples: [
        x('Une ____ dans une boîte en or, sous alarme.', 'relique', 'Uma relíquia numa caixa de ouro, com alarme.'),
        x('Mon vieux téléphone est une ____.', 'relique', 'O meu celular velho é uma relíquia.'),
        x('On se battait pour des ____ de dent.', 'reliques', 'As pessoas brigavam por relíquias de dente.', 'im'),
      ],
      explanation: {
        lead: 'Havia tantos dentes e dedos do mesmo santo que ele teria oito mãos.',
        blocks: [
          block('Guardada', 'Papel de seda.', [
            ['gardé comme une **relique**', 'guardado como uma relíquia'],
          ]),
        ],
      },
    }),
    s('solidité', 'noun', {
      definition: 'qualité de ce qui ne casse pas facilement',
      definitionPt: 'qualidade do que não quebra facilmente',
      translationPt: 'solidez', english: 'sturdiness', gender: 'f', topics: ['descriptions'],
      antonym: ['fragilité', 'fragilidade'],
      examples: [
        x('La ____ du chêne rassure Quentin et les pigeons.', 'solidité', 'A solidez do carvalho tranquiliza Quentin e os pombos.'),
        x('On teste la ____ du pont avec un éléphant.', 'solidité', 'A gente testa a solidez da ponte com um elefante.'),
        x('La ____ de leur amitié : trente ans de disputes.', 'solidité', 'A solidez da amizade deles: trinta anos de brigas.'),
      ],
      explanation: {
        lead: 'Dizem que já se testaram pontes com elefantes de circo! O adjetivo: **solide**.',
        blocks: [
          block('Forte', 'Copo que cai e não quebra.', [
            ["c'est du **solide** !", 'isso é coisa boa, resistente!'],
          ]),
        ],
      },
    }),
    s('effondrement', 'noun', {
      definition: "chute soudaine d'un bâtiment, d'un prix ou d'une personne",
      definitionPt: 'queda repentina de uma construção, um preço ou uma pessoa',
      translationPt: 'desabamento, colapso', english: 'collapse', gender: 'm', topics: ['actions', 'feelings'],
      examples: [
        x("L'____ de la flèche a fait crier la foule.", 'effondrement', 'O desabamento da flecha fez a multidão gritar.', 'pc'),
        x('Un ____ des ventes de parapluies en juillet.', 'effondrement', 'Um colapso das vendas de guarda-chuva em julho.'),
        x("Après l'____, un grand silence.", 'effondrement', 'Depois do desabamento, um grande silêncio.'),
      ],
      explanation: {
        lead: "**-ment**, masculino, de novo. Nervoso: **au bord de l'effondrement**.",
        blocks: [
          block('À beira', 'Durma um pouco.', [
            ["au bord de l'**effondrement**", 'à beira de um colapso'],
          ]),
        ],
      },
    }),
    s('émotion', 'noun', {
      definition: 'sentiment fort comme la joie ou la peur',
      definitionPt: 'sentimento forte como a alegria ou o medo',
      translationPt: 'emoção', english: 'emotion', gender: 'f', topics: ['feelings'],
      examples: [
        x("L'____ a cassé la voix du speaker.", 'émotion', 'A emoção embargou a voz do locutor.', 'pc'),
        x("Que d'____, je m'assois.", 'émotions', 'Quantas emoções, vou me sentar.'),
        x('Il cache ses ____ sous sa moustache.', 'émotions', 'Ele esconde as emoções debaixo do bigode.'),
      ],
      explanation: {
        lead: 'A família: **ému**, **émouvant**, **émouvoir** e, claro, **émoticône**.',
        blocks: [
          block('A família', 'Você já conhece dois.', [
            ["je suis **ému**, c'est **émouvant**", 'estou emocionado, é emocionante'],
          ]),
        ],
      },
    }),
    s('plomb', 'noun', {
      definition: 'métal gris très lourd',
      definitionPt: 'metal cinza muito pesado',
      translationPt: 'chumbo', english: 'lead', gender: 'm', topics: ['nature', 'work'],
      examples: [
        x('Quatre cents tonnes de ____ sur le toit.', 'plomb', 'Quatrocentas toneladas de chumbo no telhado.'),
        x("J'ai des jambes de ____ après l'escalier.", 'plomb', 'Estou com pernas de chumbo depois da escada.'),
        x('Les ____ ont sauté, plus de lumière !', 'plombs', 'Os fusíveis queimaram, acabou a luz!', 'pc'),
      ],
      explanation: {
        lead: 'Símbolo Pb, do latim **plumbum**. Quem mexia com ele nos canos: **le plombier**, o encanador!',
        blocks: [
          block('O encanador', 'Chega na quinta.', [
            ['appeler le **plombier**', 'chamar o encanador'],
          ]),
        ],
      },
    }),
    s('ferveur', 'noun', {
      definition: 'très grande émotion religieuse ou enthousiaste',
      definitionPt: 'emoção muito grande, religiosa ou entusiasmada',
      translationPt: 'fervor', english: 'fervor', gender: 'f', topics: ['feelings'],
      antonym: ['indifférence', 'indiferença'],
      examples: [
        x('Ils chantaient avec ____, à genoux sur le quai.', 'ferveur', 'Eles cantavam com fervor, de joelhos no cais.', 'im'),
        x('La ____ du stade ne connaît pas la pluie.', 'ferveur', 'O fervor do estádio não conhece chuva.'),
        x('Sa ____ pour le fromage est communicative.', 'ferveur', 'O fervor dele por queijo é contagiante.'),
      ],
      explanation: {
        lead: 'Tem fervura dentro: mesma raiz de ferver, em latim. O adjetivo: **fervent**.',
        blocks: [
          block('O adjetivo', 'De carteirinha.', [
            ['un **fervent** supporter', 'um torcedor fervoroso', 'œ̃ fɛʁvɑ̃ sypɔʁtɛʁ'],
          ]),
        ],
      },
    }),
    s('consacrer', 'verb', {
      definition: 'donner tout son temps à une chose ; aussi, rendre sacré',
      definitionPt: 'dar todo o seu tempo a uma coisa; também, tornar sagrado',
      translationPt: 'dedicar, consagrar', english: 'to devote', topics: ['actions', 'time'],
      examples: [
        x('Elle ____ ses dimanches aux vitraux.', 'consacre', 'Ela dedica os domingos aos vitrais.'),
        x('On a ____ le nouvel autel en décembre.', 'consacré', 'O novo altar foi consagrado em dezembro.', 'pc'),
        x('Je ne peux ____ que cinq minutes à ce drame.', 'consacrer', 'Só posso dedicar cinco minutos a este drama.', 'inf'),
      ],
      explanation: {
        lead: 'Com **à**: **consacrer du temps à**. Também sem religião: **un article consacré au fromage**.',
        blocks: [
          block('Reflexivo', 'De corpo e alma.', [
            ['se **consacrer** à son art', 'dedicar-se à sua arte'],
          ]),
        ],
      },
    }),
    s('sauvegarde', 'noun', {
      definition: 'protection ; aussi, copie de fichiers',
      definitionPt: 'proteção; também, cópia de arquivos',
      translationPt: 'proteção, backup', english: 'safeguard, backup', gender: 'f', topics: ['work'],
      examples: [
        x("La ____ des monuments coûte moins qu'un regret.", 'sauvegarde', 'A proteção dos monumentos custa menos que um arrependimento.'),
        x('Pas de ____ ? Adieu, thèse.', 'sauvegarde', 'Sem backup? Adeus, tese.'),
        x('Trois ____, et une sur papier.', 'sauvegardes', 'Três backups, e um em papel.'),
      ],
      explanation: {
        lead: 'Do computador à catedral: um scan 3D feito antes do incêndio ajudou na obra!',
        blocks: [
          block('O verbo', 'Aperte agora.', [
            ['**sauvegarde** ton fichier !', 'salve o seu arquivo!'],
          ]),
        ],
      },
    }),
    s('décombres', 'noun', {
      definition: "restes d'un bâtiment tombé",
      definitionPt: 'restos de uma construção caída',
      translationPt: 'escombros', english: 'rubble', gender: 'm', topics: ['home'],
      examples: [
        x('On a trouvé le coq dans les ____.', 'décombres', 'Acharam o galo nos escombros.', 'pc'),
        x('Des ____, une croix dorée brillait encore.', 'décombres', 'No meio dos escombros, uma cruz dourada ainda brilhava.', 'im'),
        x('Triés un par un, les ____ racontent le toit.', 'décombres', 'Separados um a um, os escombros contam o telhado.'),
      ],
      explanation: {
        lead: 'Só no plural. O galo da flecha, amassado, foi achado por um restaurador no dia seguinte!',
        blocks: [
          block('O que sobra de pequeno', 'Da mesa.', [
            ['des **miettes**', 'migalhas'],
          ]),
        ],
      },
    }),
    s('charpentier', 'noun', {
      definition: 'artisan qui fait les toits en bois',
      definitionPt: 'artesão que faz os telhados de madeira',
      translationPt: 'carpinteiro', english: 'carpenter', gender: 'm', topics: ['work', 'home'],
      examples: [
        x("Le ____ écoute l'arbre avant de couper.", 'charpentier', 'O carpinteiro escuta a árvore antes de cortar.'),
        x('Une ____ marche sur la poutre sans regarder.', 'charpentière', 'Uma carpinteira anda na viga sem olhar.'),
        x('Les ____ mesurent à la main, au pied et au nez.', 'charpentiers', 'Os carpinteiros medem com a mão, com o pé e com o nariz.'),
      ],
      explanation: {
        lead: 'Quem faz móveis é **un menuisier**. Quentin não gosta que confundam.',
        blocks: [
          block('Os móveis', 'Janelas e armários.', [
            ['un **menuisier**', 'um marceneiro'],
          ]),
        ],
      },
    }),
    s('renaître', 'verb', {
      definition: 'vivre une seconde fois ; aussi, reprendre des forces',
      definitionPt: 'viver uma segunda vez; também, recuperar as forças',
      translationPt: 'renascer', english: 'to be reborn', topics: ['actions', 'feelings'],
      antonym: ['mourir', 'morrer'],
      examples: [
        x("La cathédrale ____, plus blonde qu'avant.", 'renaît', 'A catedral renasce, mais clara que antes.'),
        x('Avec ce café, je me sens ____.', 'renaître', 'Com este café, eu me sinto renascer.', 'inf'),
        x('Le quartier ____ depuis le marché.', 'renaît', 'O bairro renasce desde que tem a feira.'),
      ],
      explanation: {
        lead: '**Re-** + **naître**. Primo de **la Renaissance**. Das cinzas: **renaître de ses cendres**, a fênix.',
        blocks: [
          block('A fênix', 'Penas novinhas.', [
            ['**renaître** de ses cendres', 'renascer das cinzas'],
          ]),
        ],
      },
    }),
    s('mobiliser', 'verb', {
      definition: 'réunir des gens ou des forces pour une cause',
      definitionPt: 'reunir pessoas ou forças para uma causa',
      translationPt: 'mobilizar', english: 'to mobilize', topics: ['actions', 'people'],
      examples: [
        x('Le chantier ____ mille artisans et six chats.', 'mobilise', 'A obra mobiliza mil artesãos e seis gatos.'),
        x("L'incendie a ____ six cents pompiers.", 'mobilisé', 'O incêndio mobilizou seiscentos bombeiros.', 'pc'),
        x('Il faut ____ toute la famille pour ce canapé.', 'mobiliser', 'É preciso mobilizar a família toda para este sofá.', 'inf'),
      ],
      explanation: {
        lead: 'De **mobile**, que se mexe. O contrário: **immobile**, a estátua viva da praça.',
        blocks: [
          block('Parado', 'Uma moeda, e ela pisca.', [
            ['rester **immobile**', 'ficar imóvel'],
          ]),
        ],
      },
    }),
    s('collecte', 'noun', {
      definition: "fait de réunir de l'argent ou des objets",
      definitionPt: 'ato de reunir dinheiro ou objetos',
      translationPt: 'arrecadação, coleta', english: 'collection, fundraiser', gender: 'f', topics: ['money', 'people'],
      examples: [
        x('La ____ a dépassé huit cents millions.', 'collecte', 'A arrecadação passou de oitocentos milhões.', 'pc'),
        x("Une ____ de pulls pour l'hiver.", 'collecte', 'Uma arrecadação de suéteres para o inverno.'),
        x("La ____ du verre se fait le lundi, à l'aube, avec bruit.", 'collecte', 'A coleta do vidro é às segundas, ao amanhecer, com barulho.'),
      ],
      explanation: {
        lead: 'Falso amigo: em coleção de selos é **une collection**. De lixo: **la collecte des déchets**.',
        blocks: [
          block('De selos', 'Do tio aposentado.', [
            ['une **collection** de timbres', 'uma coleção de selos'],
          ]),
        ],
      },
    }),
    s('maçon', 'noun', {
      definition: 'ouvrier qui construit des murs',
      definitionPt: 'operário que constrói paredes',
      translationPt: 'pedreiro', english: 'mason', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('Le ____ siffle, le mur monte droit.', 'maçon', 'O pedreiro assobia, a parede sobe reta.'),
        x('Une ____ monte un mur sans regarder son fil.', 'maçonne', 'Uma pedreira ergue uma parede sem olhar o prumo.'),
        x('Les ____ boivent leur café debout.', 'maçons', 'Os pedreiros tomam café em pé.'),
      ],
      explanation: {
        lead: 'Os "pedreiros livres": **les francs-maçons**. Avental, sim; reforma do banheiro, não.',
        blocks: [
          block('Os secretos', 'Aperto de mão especial.', [
            ['un **franc-maçon**', 'um maçom'],
          ]),
        ],
      },
    }),
    s('rebâtir', 'verb', {
      definition: 'construire encore ce qui était tombé',
      definitionPt: 'construir de novo o que tinha caído',
      translationPt: 'reconstruir', english: 'to build again', topics: ['actions', 'home'],
      antonym: ['détruire', 'destruir'],
      examples: [
        x("On ____ à l'identique, au clou près.", 'rebâtit', 'A gente reconstrói igualzinho, prego por prego.'),
        x('Saint-Malo fut ____ pierre par pierre.', 'rebâtie', 'Saint-Malo foi reconstruída pedra por pedra.'),
        x('Tout était à ____, même le moral.', 'rebâtir', 'Tudo estava por reconstruir, até o ânimo.', 'inf'),
      ],
      explanation: {
        lead: '**Bâtir** é mais solene que **construire**. Compare: **un bâtiment**, um prédio.',
        blocks: [
          block('Um prédio', 'Ande até a esquina.', [
            ['un **bâtiment** de six étages', 'um prédio de seis andares', 'œ̃ batimɑ̃ də siz‿etaʒ'],
          ]),
        ],
      },
    }),
    s('bourdon', 'noun', {
      definition: 'très grosse cloche au son grave ; aussi, gros insecte qui butine',
      definitionPt: 'sino enorme de som grave; também, inseto gordo que coleta néctar',
      translationPt: 'sino grande, mamangava', english: 'great bell, bumblebee', gender: 'm', topics: ['music', 'animals'],
      examples: [
        x('Le ____ sonne et mon ventre répond.', 'bourdon', 'O sino grande toca, e a minha barriga responde.'),
        x('Un ____ poilu dort dans la rose.', 'bourdon', 'Uma mamangava peluda dorme na rosa.'),
        x("Les deux ____ s'appellent Emmanuel et Marie.", 'bourdons', 'Os dois sinos grandes se chamam Emmanuel e Marie.'),
      ],
      explanation: {
        lead: 'Tristeza também: **avoir le bourdon**, estar na fossa. Emmanuel pesa treze toneladas!',
        blocks: [
          block('Na fossa', 'Domingo à noite.', [
            ['avoir le **bourdon**', 'estar na fossa'],
          ]),
        ],
      },
    }),
    s('stupeur', 'noun', {
      definition: 'très grand étonnement qui empêche de bouger',
      definitionPt: 'espanto muito grande que impede de se mexer',
      translationPt: 'estupor, espanto', english: 'stupor, shock', gender: 'f', topics: ['feelings'],
      examples: [
        x('____ : le toit brûle, en direct.', 'Stupeur', 'Espanto: o telhado está queimando, ao vivo.'),
        x('À la ____ générale, le timide chante.', 'stupeur', 'Para espanto geral, o tímido canta.'),
        x('Sa ____ a duré tout le dessert.', 'stupeur', 'O espanto dela durou a sobremesa inteira.', 'pc'),
      ],
      explanation: {
        lead: 'Depois da surpresa, **la surprise**; do susto, **la stupeur**. O adjetivo: **stupéfait**, de Étretat.',
        blocks: [
          block('O adjetivo', 'Boca aberta.', [
            ['**stupéfait** et muet', 'estupefato e mudo'],
          ]),
        ],
      },
    }),
    s('causer', 'verb', {
      definition: 'être la raison de quelque chose ; aussi, parler (familier)',
      definitionPt: 'ser a razão de alguma coisa; também, conversar (informal)',
      translationPt: 'causar, papear', english: 'to cause, to chat', topics: ['actions', 'communication'],
      examples: [
        x('Une étincelle peut ____ tout ça.', 'causer', 'Uma faísca pode causar tudo isso.', 'inf'),
        x("On ____ du temps, l'orage est arrivé.", 'causait', 'A gente papeava sobre o tempo, a tempestade chegou.', 'im'),
        x('Le chantier a ____ un bouchon historique.', 'causé', 'A obra causou um engarrafamento histórico.', 'pc'),
      ],
      explanation: {
        lead: 'No banco da praça, **causer** é papear. "Fale à vontade, não estou nem aí": **cause toujours !**',
        blocks: [
          block('Sem escutar', 'Olhando o celular.', [
            ['**cause** toujours !', 'pode falar, não estou nem aí!'],
          ]),
        ],
      },
    }),
    s('déborder', 'verb', {
      definition: 'dépasser le bord ; aussi, avoir trop de choses',
      definitionPt: 'passar da borda; também, ter coisas demais',
      translationPt: 'transbordar', english: 'to overflow', topics: ['actions'],
      examples: [
        x("Le lait ____ dès qu'on tourne le dos.", 'déborde', 'O leite transborda assim que a gente vira as costas.'),
        x("L'église a ____ jusque dans la rue.", 'débordé', 'A igreja transbordou até a rua.', 'pc'),
        x('Son cœur va ____, donne-lui un mouchoir.', 'déborder', 'O coração dele vai transbordar, dê um lenço a ele.', 'inf'),
      ],
      explanation: {
        lead: "Trabalho demais: **je suis débordé**. Você já ouviu isso, da gota d'água em Carcassonne.",
        blocks: [
          block('Sem tempo', 'Agenda vermelha.', [
            ['je suis **débordé** !', 'estou atolado de trabalho!'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Avoir le cœur gros', {
      definition: 'être triste, avoir envie de pleurer',
      definitionPt: 'A mala fechada. Um último olhar para o quarto.',
      translationPt: 'estar com o coração apertado', english: 'To have a heavy heart', topics: ['feelings'],
      example: { text: 'Devant les flammes, tout Paris semblait avoir le cœur ____.', answer: 'gros', wrong: ['gras', 'grosse', 'gris'], pt: 'Diante das chamas, Paris inteira parecia estar com o coração apertado.' },
      explanation: {
        lead: 'O deles incha, o nosso aperta. O nó na garganta é o mesmo.',
        blocks: [
          block('Sem raiva', 'Outro coração.', [
            ['avoir bon **cœur**', 'ter bom coração'],
          ]),
        ],
      },
    }),
    p('Remuer ciel et terre', {
      definition: 'tout essayer pour réussir',
      definitionPt: 'Cem ligações, dois ministros, um carvalho de duzentos anos.',
      translationPt: 'mover céus e terras', english: 'To move heaven and earth', topics: ['actions'],
      example: { text: 'Quentin a dû remuer ____ et terre pour trouver ce chêne.', answer: 'ciel', wrong: ['sel', 'cieux', 'cil'], pt: 'Quentin teve de mover céus e terras para achar este carvalho.' },
      explanation: {
        lead: 'Igual a nós. **Remuer** também a colher no café e o rabo do cachorro.',
        blocks: [
          block('O cachorro', 'Alegria pura.', [
            ['il **remue** la queue', 'ele abana o rabo'],
          ]),
        ],
      },
    }),
    p('Retrousser ses manches', {
      definition: 'se mettre au travail avec énergie',
      definitionPt: 'O choro passou. Café, martelo, às seis da manhã.',
      translationPt: 'arregaçar as mangas', english: "To roll up one's sleeves", topics: ['work'],
      example: { text: 'Assez pleuré, il faut retrousser ses ____.', answer: 'manches', wrong: ['manche', 'marches', 'hanches'], pt: 'Chega de chorar, é preciso arregaçar as mangas.' },
      explanation: {
        lead: '**La manche** é a manga; **le manche**, o cabo do martelo. As duas fazem falta aqui.',
        blocks: [
          block('O canal', 'E o mar também tem manga.', [
            ['la **Manche**', 'o Canal da Mancha'],
          ]),
        ],
      },
    }),
    p('Avoir les larmes aux yeux', {
      definition: 'être sur le point de pleurer',
      definitionPt: 'A porta se abre. O órgão começa.',
      translationPt: 'ter lágrimas nos olhos', english: "To have tears in one's eyes", topics: ['feelings'],
      example: { text: 'Même Quentin a fini par avoir les ____ aux yeux.', answer: 'larmes', wrong: ['armes', 'larme', 'lames'], pt: 'Até Quentin acabou com lágrimas nos olhos.' },
      explanation: {
        lead: 'Ele jura que era serragem. Todos os carpinteiros juram.',
        blocks: [
          block('A desculpa', 'Outra, da cozinha.', [
            ["c'est l'**oignon**", 'é a cebola'],
          ]),
        ],
      },
    }),
    p('Repartir à zéro', {
      definition: 'tout recommencer depuis le début',
      definitionPt: 'O caderno queimou. Ela comprou outro.',
      translationPt: 'recomeçar do zero', english: 'To start from scratch', topics: ['actions'],
      example: { text: 'Tout a brûlé, il a fallu repartir à ____.', answer: 'zéro', wrong: ['héros', 'zéros', 'zone'], pt: 'Tudo queimou, foi preciso recomeçar do zero.' },
      explanation: {
        lead: 'Aqui cai bem: **le point zéro** fica a dez passos da porta.',
        blocks: [
          block('Contagem', 'Também a nota temida.', [
            ['**zéro** faute !', 'nenhum erro!'],
          ]),
        ],
      },
    }),
    p('Tomber à genoux', {
      definition: "se retrouver d'un coup sur le sol par émotion ou par foi",
      definitionPt: 'Ela viu as chamas. As pernas não aguentaram.',
      translationPt: 'cair de joelhos', english: "To fall to one's knees", topics: ['feelings', 'actions'],
      example: { text: 'En revoyant la rosace, il a failli tomber à ____.', answer: 'genoux', wrong: ['genou', 'bijoux', 'cailloux'], pt: 'Ao rever a rosácea, ele quase caiu de joelhos.' },
      explanation: {
        lead: '**Genou, genoux**: mais um dos sete plurais em "x". A lista: joia, pedra, repolho, joelho, coruja, brinquedo, piolho.',
        blocks: [
          block('Lindo de cair', 'Exagero de loja.', [
            ['un prix à **genoux**', 'um preço de joelhos (baixíssimo)'],
          ]),
        ],
      },
    }),
    p('Garder espoir', {
      definition: 'continuer à croire que tout ira mieux',
      definitionPt: 'Entre as cinzas, uma vela ainda acesa.',
      translationPt: 'manter a esperança', english: 'To keep hope alive', topics: ['feelings'],
      example: { text: 'Il restait les murs : il fallait garder ____.', answer: 'espoir', wrong: ['espérer', 'espace', 'miroir'], pt: 'Restavam as paredes: era preciso manter a esperança.' },
      explanation: {
        lead: "Provérbio: **tant qu'il y a de la vie, il y a de l'espoir**.",
        blocks: [
          block('O provérbio', 'Enquanto há vida...', [
            ["tant qu'il y a de la vie, il y a de l'**espoir**", 'enquanto há vida, há esperança'],
          ]),
        ],
      },
    }),
    p('Se serrer les coudes', {
      definition: "s'aider les uns les autres dans une difficulté",
      definitionPt: 'Baldes de mão em mão. Ninguém pergunta o nome.',
      translationPt: 'unir-se, dar as mãos', english: 'To stick together', topics: ['people'],
      example: { text: 'Cette nuit-là, tout le quartier a dû se serrer les ____.', answer: 'coudes', wrong: ['coude', 'cordes', 'coups'], pt: 'Naquela noite, o bairro inteiro teve de se unir.' },
      explanation: {
        lead: 'Eles juntam os cotovelos, como a cordada de Chamonix. **Un pour tous...** você sabe.',
        blocks: [
          block('Dor de cotovelo?', 'Eles não têm! Lá é só ciúme.', [
            ['être **jaloux**', 'estar com dor de cotovelo'],
          ]),
        ],
      },
    }),
    p("Apporter sa pierre à l'édifice", {
      definition: 'participer à une œuvre commune, même un peu',
      definitionPt: 'Uma criança dá dois euros. Um rei dá um carvalho.',
      translationPt: 'dar a sua contribuição', english: "To do one's bit", topics: ['work', 'people'],
      example: { text: "Même le président a voulu apporter sa ____ à l'édifice.", answer: 'pierre', wrong: ['prière', 'pièce', 'bière'], pt: 'Até o presidente quis dar a sua contribuição.' },
      explanation: {
        lead: '"Trazer a sua pedra ao edifício". Aqui, ao pé da letra.',
        blocks: [
          block('Coração duro', 'A mesma matéria.', [
            ['un cœur de **pierre**', 'um coração de pedra'],
          ]),
        ],
      },
    }),
    p('Être au bout de ses peines', {
      definition: 'avoir enfin fini avec les difficultés',
      definitionPt: 'Última viga. Última assinatura. Uma cadeira, enfim.',
      translationPt: 'ter o sofrimento no fim', english: 'To be through the worst', topics: ['feelings'],
      example: { text: "Encore la peinture ! On est loin d'être au bout de ses ____.", answer: 'peines', wrong: ['peine', 'pannes', 'plaines'], pt: 'Ainda falta a pintura! O sofrimento está longe do fim.' },
      explanation: {
        lead: 'Quase sempre com **pas**: "você ainda não viu nada!".',
        blocks: [
          block('Vale a pena', 'A mesma palavra.', [
            ['ça vaut la **peine**', 'vale a pena'],
          ]),
        ],
      },
    }),
    p('Voir le bout du tunnel', {
      definition: 'sentir que la fin des difficultés approche',
      definitionPt: 'Sobrou uma viga. Alguém abre a janela.',
      translationPt: 'ver a luz no fim do túnel', english: 'To see the light at the end of the tunnel', topics: ['feelings'],
      example: { text: 'Après cinq ans de travaux, on commence à voir le bout du ____.', answer: 'tunnel', wrong: ['tonneau', 'canal', 'tunnels'], pt: 'Depois de cinco anos de obras, a gente começa a ver a luz no fim do túnel.' },
      explanation: {
        lead: 'Eles veem a ponta, nós vemos a luz. O trem, ninguém menciona.',
        blocks: [
          block('Sob o mar', 'Meia hora no escuro.', [
            ['le **tunnel** sous la Manche', 'o túnel sob o Canal da Mancha'],
          ]),
        ],
      },
    }),
    p('Rendre hommage à', {
      definition: "montrer son respect et son admiration pour quelqu'un",
      definitionPt: 'Dois mil artesãos na nave. Todos de pé, aplaudindo.',
      translationPt: 'homenagear', english: 'To pay tribute to', topics: ['greetings'],
      example: { text: 'La ville a voulu rendre ____ aux pompiers.', answer: 'hommage', wrong: ['homme', 'hommages', 'fromage'], pt: 'A cidade quis homenagear os bombeiros.' },
      explanation: {
        lead: '**Mes hommages, madame**: cumprimento de luvas brancas. A marquesa aprovaria.',
        blocks: [
          block('À antiga', 'Beijo na mão.', [
            ['mes **hommages**, madame', 'os meus respeitos, senhora'],
          ]),
        ],
      },
    }),
    p('Refaire surface', {
      definition: 'réapparaître après une longue absence',
      definitionPt: 'Ninguém a via desde 1789. Estava atrás do armário.',
      translationPt: 'reaparecer', english: 'To resurface', topics: ['actions'],
      example: { text: 'Une statue perdue vient de refaire ____ sous le chœur.', answer: 'surface', wrong: ['surfaces', 'terrasse', 'farce'], pt: 'Uma estátua perdida acaba de reaparecer debaixo do coro.' },
      explanation: {
        lead: 'Como o mergulhador. Nas escavações, acharam mesmo pedaços esquecidos há séculos!',
        blocks: [
          block('O supermercado', 'Grande superfície.', [
            ['une grande **surface**', 'um hipermercado'],
          ]),
        ],
      },
    }),
    p('Prendre son temps', {
      definition: 'faire les choses sans se presser',
      definitionPt: 'Um golpe. Uma pausa. Um olhar. Outro golpe.',
      translationPt: 'não ter pressa', english: "To take one's time", topics: ['time'],
      example: { text: 'Le chêne a deux cents ans, il sait prendre son ____.', answer: 'temps', wrong: ['tempes', 'vent', 'champ'], pt: 'O carvalho tem duzentos anos, ele sabe não ter pressa.' },
      explanation: {
        lead: 'O lema de Quentin... que terminou em cinco anos!',
        blocks: [
          block('Muito tempo', 'Só saudade.', [
            ['il y a **longtemps**', 'há muito tempo'],
          ]),
        ],
      },
    }),
    p('Jurer fidélité', {
      definition: 'promettre de rester loyal à une personne ou à une cause',
      definitionPt: 'Mão na madeira, chapéu na outra.',
      translationPt: 'jurar fidelidade', english: 'To swear loyalty', topics: ['feelings', 'communication'],
      example: { text: 'Devant la poutre, Quentin a voulu jurer ____ au métier.', answer: 'fidélité', wrong: ['fidèle', 'facilité', 'fidélités'], pt: 'Diante da viga, Quentin quis jurar fidelidade ao ofício.' },
      explanation: {
        lead: 'Serve para casamento, bandeira e padaria.',
        blocks: [
          block('Na padaria', 'Dez pães, um grátis.', [
            ['ma carte de **fidélité**', 'meu cartão fidelidade'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('notredame-chantier', "Sur l'échafaudage", {
      cefr: 'B2',
      summaryPt: 'No andaime: cinquenta metros de altura e um sanduíche de queijo',
      topics: ['work', 'home'],
      dialogue: {
        scene: 'Une maçonne te fait monter en haut du chantier pour la pause.',
        scenePt: 'Uma pedreira leva você ao alto da obra para o intervalo.',
        partner: { name: 'Aminata, maçonne', icon: '🧱' },
        turns: [
          { speaker: 'them', text: 'Mets le casque. Et ne regarde pas en bas. Voilà, tu regardes en bas.', pt: 'Ponha o capacete. E não olhe para baixo. Pronto, você está olhando.' },
          { speaker: 'you', text: "Du haut de l'____, Quentin déjeune avec les anges. Il n'a jamais peur ?", answer: 'échafaudage', wrong: ['échafaudages', 'échange', 'éclairage'], pt: 'Do alto do andaime, Quentin almoça com os anjos. Ele nunca tem medo?' },
          { speaker: 'them', text: 'Quentin ? Il a peur du dentiste. Ici, il danse.', pt: 'O Quentin? Ele tem medo do dentista. Aqui, ele dança.' },
          { speaker: 'you', text: 'On est à combien de mètres ?', pt: 'Estamos a quantos metros?', wrong: ['On est à combien des mètres ?', 'On est à combien de mètre ?', 'On a combien de mètres ?'] },
          { speaker: 'them', text: 'Cinquante. Sept étages de sueur. Tu veux du fromage ?', pt: 'Cinquenta. Sete andares de suor. Quer queijo?' },
          { speaker: 'you', text: "J'ai des jambes de ____ après l'escalier. Oui, merci !", answer: 'plomb', wrong: ['plombs', 'plombier', 'plume'], pt: 'Estou com pernas de chumbo depois da escada. Quero, obrigado!' },
          { speaker: 'them', text: "Assieds-toi sur la pierre neuve. C'est moi qui l'ai posée.", pt: 'Sente-se na pedra nova. Fui eu que coloquei.' },
          { speaker: 'you', text: "Le ____ cache un petit chat dans le mur. C'est vrai ?", answer: 'tailleur de pierre', wrong: ['tailleurs de pierre', 'taille', 'tablier'], pt: 'O canteiro esconde um gatinho na parede. É verdade?' },
          { speaker: 'them', text: 'Chut ! Oui. Il est là-haut, à gauche. Personne ne le sait.', pt: 'Psiu! É. Está lá em cima, à esquerda. Ninguém sabe.' },
          { speaker: 'you', text: 'Je le vois ! Il sourit !', pt: 'Estou vendo! Está sorrindo!', wrong: ['Je lui vois ! Il sourit !', 'Je le vois ! Il sourie !', 'Je le voit ! Il sourit !'] },
          { speaker: 'them', text: "Dans huit cents ans, quelqu'un le trouvera. Et il rira.", pt: 'Daqui a oitocentos anos, alguém vai achar. E vai rir.' },
          { speaker: 'you', text: "La ____ regarde Paris, la tête dans les mains. Elle s'ennuie, non ?", answer: 'chimère', wrong: ['chimères', 'chambre', 'chiffre'], pt: 'A quimera olha Paris, com a cabeça nas mãos. Ela está entediada, não?' },
          { speaker: 'them', text: "Elle attend l'heure du déjeuner, comme nous.", pt: 'Ela espera a hora do almoço, como nós.' },
          { speaker: 'you', text: "Les ____ bavardent quand il pleut. Et aujourd'hui ?", answer: 'gargouilles', wrong: ['gargouille', 'aiguilles', 'rouilles'], pt: 'As gárgulas tagarelam quando chove. E hoje?' },
          { speaker: 'them', text: "Aujourd'hui, il fait beau. Elles se taisent. Écoute.", pt: 'Hoje o tempo está bom. Elas estão caladas. Escute.' },
          { speaker: 'you', text: "Le ____ sonne et mon ventre répond. C'est énorme !", answer: 'bourdon', wrong: ['bourdons', 'bouton', 'bouchon'], pt: 'O sino grande toca, e a minha barriga responde. É enorme!' },
          { speaker: 'them', text: 'Emmanuel ! Midi. Treize tonnes de « bon appétit ».', pt: 'Emmanuel! Meio-dia. Treze toneladas de "bom apetite".' },
          { speaker: 'you', text: 'Je peux laisser quelque chose dans le mur ?', pt: 'Posso deixar alguma coisa na parede?', wrong: ['Je peux laisse quelque chose dans le mur ?', 'Je peux laisser quelque chose dans la mur ?', "Je peux laisser qu'elle chose dans le mur ?"] },
          { speaker: 'them', text: "Bien sûr. Tout le monde l'a fait. Moi, une recette de ma grand-mère.", pt: 'Claro. Todo mundo deixou. Eu, uma receita da minha avó.' },
          { speaker: 'you', text: "J'ai une photo du bus jaune.", pt: 'Tenho uma foto do ônibus amarelo.', wrong: ["J'ai une photo de le bus jaune.", "J'ai un photo du bus jaune.", "J'ai une photo du jaune bus."] },
          { speaker: 'them', text: 'Une photo du bus ? Donne. Derrière le petit chat. Pour dans huit cents ans.', pt: 'Uma foto do ônibus? Me dê. Atrás do gatinho. Para daqui a oitocentos anos.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Maître Quentin pense que seul le travail fait à la main a une âme. Toi, tu défends aussi les machines.',
      scenePt: 'Mestre Quentin acha que só o trabalho feito à mão tem alma. Você também defende as máquinas.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Tiens, touche cette poutre. Tu sens les coups de hache ? Une machine n'a pas de mains.", pt: 'Tome, toque nesta viga. Sente os golpes de machado? Uma máquina não tem mãos.' },
        { speaker: 'you', text: "C'est beau. Mais une scie irait plus vite.", pt: 'É bonito. Mas uma serra iria mais rápido.', wrong: ["C'est beau. Mais une scie va irait plus vite.", "C'est belle. Mais une scie irait plus vite.", "C'est beau. Mais un scie irait plus vite."] },
        { speaker: 'them', text: "Plus vite pour aller où ? Le bois n'est pas pressé.", pt: 'Mais rápido para ir aonde? A madeira não tem pressa.' },
        { speaker: 'you', text: 'Le chêne a deux cents ans, il sait prendre son ____.', answer: 'temps', wrong: ['tempes', 'vent', 'champ'], pt: 'O carvalho tem duzentos anos, ele sabe não ter pressa.' },
        { speaker: 'them', text: "Voilà ! Lui, il a compris. Et l'arbre se souvient de celui qui l'écoute.", pt: 'Isso! Ele entendeu. E a árvore se lembra de quem a escuta.' },
        { speaker: 'you', text: "La ____ des monuments coûte moins qu'un regret. Et le scanner, il a aidé, non ?", answer: 'sauvegarde', wrong: ['sauvegardes', 'sauveteur', 'samedi'], pt: 'A proteção dos monumentos custa menos que um arrependimento. E o scanner ajudou, não?' },
        { speaker: 'them', text: '... Le scanner. Hmm. Il a dessiné chaque poutre avant le feu. Sans lui...', pt: '... O scanner. Hum. Ele desenhou cada viga antes do fogo. Sem ele...' },
        { speaker: 'you', text: 'Sans lui, vous auriez travaillé dans le noir.', pt: 'Sem ele, o senhor teria trabalhado no escuro.', wrong: ['Sans lui, vous auriez travailler dans le noir.', 'Sans lui, vous seriez travaillé dans le noir.', 'Sans il, vous auriez travaillé dans le noir.'] },
        { speaker: 'them', text: 'Mon apprentie dit pareil. Elle a vingt ans, une hache et trois écrans.', pt: 'A minha aprendiz diz a mesma coisa. Tem vinte anos, um machado e três telas.' },
        { speaker: 'you', text: "Une ____ marche sur la poutre sans regarder. C'est elle ?", answer: 'charpentière', wrong: ['charpentier', 'charpentes', 'chantiers'], pt: 'Uma carpinteira anda na viga sem olhar. É ela?' },
        { speaker: 'them', text: "C'est elle. Elle programme le matin, elle taille l'après-midi. Je ne comprends rien au matin.", pt: 'É ela. Programa de manhã, talha à tarde. Não entendo nada da manhã.' },
        { speaker: 'you', text: 'Demandez-lui de vous montrer.', pt: 'Peça que ela mostre ao senhor.', wrong: ['Demandez-la de vous montrer.', 'Demandez-lui de vous montrez.', 'Demandez-lui à vous montrer.'] },
        { speaker: 'them', text: "Moi ? Avec une souris ? J'ai des doigts comme des saucisses.", pt: 'Eu? Com um mouse? Tenho dedos como linguiças.' },
        { speaker: 'you', text: "Même le président a voulu apporter sa ____ à l'édifice.", answer: 'pierre', wrong: ['prière', 'pièce', 'bière'], pt: 'Até o presidente quis dar a sua contribuição.' },
        { speaker: 'them', text: "Avec une truelle, oui, pas un clavier ! ... Bon. Je lui apprends le nœud, elle m'apprend la flèche.", pt: 'Com uma colher de pedreiro, sim, não um teclado! ... Bom. Eu ensino a ela o nó, ela me ensina a setinha.' },
        { speaker: 'you', text: "La cathédrale ____, plus blonde qu'avant. C'est grâce à vous deux.", answer: 'renaît', wrong: ['renu', 'renaître', 'renais'], pt: 'A catedral renasce, mais clara que antes. É graças a vocês dois.' },
        { speaker: 'them', text: 'Et si la machine fait tout, demain ? Qui saura tenir la hache ?', pt: 'E se amanhã a máquina fizer tudo? Quem vai saber segurar o machado?' },
        { speaker: 'you', text: 'Ceux que vous aurez formés.', pt: 'Aqueles que o senhor tiver formado.', wrong: ['Ceux que vous aurez former.', 'Celui que vous aurez formés.', 'Ceux qui vous aurez formés.'] },
        { speaker: 'them', text: "... Assieds-toi. Je suis un peu ému. C'est la sciure.", pt: '... Sente-se. Estou um pouco emocionado. É a serragem.' },
        { speaker: 'you', text: 'Quelle ____ : mille chênes en deux ans ! Machines et mains ensemble.', answer: 'prouesse', wrong: ['prouesses', 'promesse', 'professeur'], pt: 'Que proeza: mil carvalhos em dois anos! Máquinas e mãos juntas.' },
        { speaker: 'them', text: 'À nous mille. Tiens, garde ce copeau. Il a une âme. Même toi, tu la sens.', pt: 'A nós mil. Tome, guarde esta lasca. Ela tem alma. Até você sente.' },
      ],
    },
    {
      scene: "Le nouveau clocher doit être fini demain, mais il manque une poutre. Quentin et toi cherchez une solution avec l'équipe.",
      scenePt: 'O novo campanário tem de ficar pronto amanhã, mas falta uma viga. Quentin e você procuram uma solução com a equipe.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Une poutre ! Huit mètres ! Elle est restée en Normandie, avec le camion en panne !', pt: 'Uma viga! Oito metros! Ficou na Normandia, com o caminhão enguiçado!' },
        { speaker: 'you', text: "Le ____ siffle, le mur monte droit. Combien d'heures de route ?", answer: 'maçon', wrong: ['maçons', 'maison', 'matin'], pt: 'O pedreiro assobia, a parede sobe reta. Quantas horas de estrada?' },
        { speaker: 'them', text: 'Trois. Et le maire arrive à neuf heures, avec les ciseaux.', pt: 'Três. E o prefeito chega às nove, com a tesoura.' },
        { speaker: 'you', text: "J'ai un bus. Il est jaune, mais il roule.", pt: 'Eu tenho um ônibus. É amarelo, mas anda.', wrong: ["J'ai une bus. Il est jaune, mais il roule.", "J'ai un bus. Il a jaune, mais il roule.", "J'ai un bus. Il est jaune, mais il roules."] },
        { speaker: 'them', text: 'Huit mètres de chêne, dans un petit bus ?', pt: 'Oito metros de carvalho, num ônibus pequeno?' },
        { speaker: 'you', text: 'Quentin a dû remuer ____ et terre pour trouver ce chêne.', answer: 'ciel', wrong: ['sel', 'cieux', 'cil'], pt: 'Quentin teve de mover céus e terras para achar este carvalho.' },
        { speaker: 'them', text: 'Il est têtu, ce chêne ! Bon. On ouvre le toit. Il dépassera un peu.', pt: 'Ele é teimoso, esse carvalho! Bom. A gente abre o teto. Vai sobrar um pouco para fora.' },
        { speaker: 'you', text: "Il faut quelqu'un pour le tenir.", pt: 'Precisa de alguém para segurá-lo.', wrong: ["Il faut quelqu'un pour tenir le.", "Il faut quelqu'un pour le tient.", 'Il faut quelque un pour le tenir.'] },
        { speaker: 'them', text: "L'équipe entière monte ! Ils sont douze ! Tu entends ? Ils chantent !", pt: 'A equipe inteira está subindo! São doze! Está ouvindo? Estão cantando!' },
        { speaker: 'you', text: 'Le chantier ____ mille artisans et six chats. Les chats restent ici ?', answer: 'mobilise', wrong: ['mobilisons', 'mobilisez', 'mobilisions'], pt: 'A obra mobiliza mil artesãos e seis gatos. Os gatos ficam aqui?' },
        { speaker: 'them', text: 'Trop tard, il y en a deux dans le bus. Roule !', pt: 'Tarde demais, tem dois no ônibus. Acelera!' },
        { speaker: 'you', text: 'Cette nuit-là, tout le quartier a dû se serrer les ____.', answer: 'coudes', wrong: ['coude', 'cordes', 'coups'], pt: 'Naquela noite, o bairro inteiro teve de se unir.' },
        { speaker: 'them', text: 'Comme cette nuit-là. Oui. ... Il est huit heures. Elle est en place ! Elle ne bouge plus !', pt: 'Como naquela noite. Sim. ... São oito horas. Está no lugar! Não se mexe mais!' },
        { speaker: 'you', text: "À l'____, le maire coupe le ruban et son doigt. Attention à ses doigts, cette fois !", answer: 'inauguration', wrong: ['inaugurations', 'inspiration', 'inondation'], pt: 'Na inauguração, o prefeito corta a fita e o dedo. Cuidado com os dedos dele, desta vez!' },
        { speaker: 'them', text: "J'ai pris l'extincteur, des pansements, et un crayon. On est prêts à tout.", pt: 'Peguei o extintor, band-aids e um lápis. Estamos prontos para tudo.' },
        { speaker: 'you', text: "Que d'____, je m'assois. Et les cloches ?", answer: 'émotions', wrong: ['émotion', 'émissions', 'embarcations'], pt: 'Quantas emoções, vou me sentar. E os sinos?' },
        { speaker: 'them', text: 'Dans une minute. Le maire coupe... Il a coupé le ruban ! Rien que le ruban !', pt: 'Em um minuto. O prefeito está cortando... Cortou a fita! Só a fita!' },
        { speaker: 'you', text: 'Bravo ! On a réussi !', pt: 'Bravo! Conseguimos!', wrong: ['Bravo ! On est réussi !', 'Bravo ! On a réussir !', 'Bravo ! On as réussi !'] },
        { speaker: 'them', text: "L'équipe veut signer la poutre. Toi aussi. Tiens, mon crayon.", pt: 'A equipe quer assinar a viga. Você também. Tome, o meu lápis.' },
        { speaker: 'you', text: 'Une dame inconnue ____ un pompier. Vous pleurez, Maître ?', answer: 'console', wrong: ['consoler', 'consolons', 'consolez'], pt: 'Uma senhora desconhecida consola um bombeiro. Está chorando, Mestre?' },
        { speaker: 'them', text: "Écoute... Elles sonnent. C'est de la sciure, dans mon œil. De la sciure.", pt: 'Escute... Estão tocando. É serragem no meu olho. Serragem.' },
      ],
    },
  ],
}
