import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 59: Brussels. The Atomium and comic strips: science, the body and drawing.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:09'].boss

export const phase59: Phase = {
  id: 'fr:b2:09',
  number: 59,
  cefr: 'B2',
  city: 'Bruxelas',
  region: 'Bélgica',
  arrival: 'Nove bolas de aço brilham no céu, como um átomo que comeu demais. Nas paredes das casas, heróis de quadrinhos fogem de vilões do tamanho de um prédio. O micro-ônibus pisca os faróis: alguém o desenhou num muro.',
  senses: [
    s('capter', 'verb', {
      definition: 'recevoir un signal ; aussi, comprendre (familier)',
      definitionPt: 'receber um sinal; também, entender (informal)',
      translationPt: 'captar, pegar (sinal)', english: 'to pick up', topics: ['actions', 'communication'],
      examples: [
        x("Je ne ____ pas dans l'ascenseur.", 'capte', 'Não pega sinal no elevador.'),
        x("L'antenne a ____ un message étrange.", 'capté', 'A antena captou uma mensagem estranha.', 'pc'),
        x("On peut ____ la radio belge d'ici.", 'capter', 'Dá para captar a rádio belga daqui.', 'inf'),
      ],
      explanation: {
        lead: 'Gíria dos jovens: **t\'as capté ?**, "sacou?".',
        blocks: [
          block('Sem sinal', 'No celular.', [
            ["il n'y a pas de **réseau**", 'não tem sinal'],
          ]),
        ],
      },
    }),
    s('modifier', 'verb', {
      definition: 'changer un peu quelque chose',
      definitionPt: 'mudar um pouco alguma coisa',
      translationPt: 'modificar', english: 'to modify', topics: ['actions'],
      examples: [
        x('____ votre mot de passe.', 'Modifiez', 'Modifique a sua senha.', 'i'),
        x('On a ____ le héros : il est chauve.', 'modifié', 'Modificamos o herói: ele é careca.', 'pc'),
        x('Le savant ____ sa machine chaque nuit.', 'modifie', 'O cientista modifica a máquina toda noite.'),
      ],
      explanation: {
        lead: 'Verbos em **-ifier** = "-ificar": **simplifier**, **vérifier**.',
        blocks: [
          block('-ifier', 'Troca pronta.', [
            ['simpl**ifier**, just**ifier**', 'simplificar, justificar'],
          ]),
        ],
      },
    }),
    s('expérimenter', 'verb', {
      definition: 'essayer pour voir le résultat',
      definitionPt: 'tentar para ver o resultado',
      translationPt: 'experimentar, testar', english: 'to experiment', topics: ['actions', 'work'],
      examples: [
        x('Il ____ sur ses propres cheveux.', 'expérimente', 'Ele faz testes no próprio cabelo.'),
        x('On a ____ six recettes.', 'expérimenté', 'Testamos seis receitas.', 'pc'),
        x('Il faut ____ sans tout casser.', 'expérimenter', 'É preciso experimentar sem quebrar tudo.', 'inf'),
      ],
      explanation: {
        lead: 'De roupa é **essayer**; de comida, **goûter**. Este é o do laboratório.',
        blocks: [
          block('Três "experimentar"', 'Roupa, comida, ciência.', [
            ['**essayer** un pantalon', 'experimentar uma calça'],
          ]),
        ],
      },
    }),
    s('combiner', 'verb', {
      definition: 'mettre ensemble pour faire autre chose',
      definitionPt: 'pôr junto para fazer outra coisa',
      translationPt: 'combinar, misturar', english: 'to combine', topics: ['actions'],
      examples: [
        x('Elle ____ la chimie et le chocolat.', 'combine', 'Ela combina química e chocolate.'),
        x('Ils ont ____ leurs forces.', 'combiné', 'Eles uniram as forças.', 'pc'),
        x('Comment ____ travail et sieste ?', 'combiner', 'Como combinar trabalho e soneca?', 'inf'),
      ],
      explanation: {
        lead: "Combinar com um amigo é outro verbo: **se mettre d'accord**. E roupas **vont ensemble**.",
        blocks: [
          block('Roupa', 'Esta gravata...', [
            ['ça **va** bien **ensemble**', 'combina bem'],
          ]),
        ],
      },
    }),
    s('biologie', 'noun', {
      definition: 'science des êtres vivants',
      definitionPt: 'ciência dos seres vivos',
      translationPt: 'biologia', english: 'biology', gender: 'f', topics: ['work', 'nature'],
      examples: [
        x('Elle enseigne la ____ avec des frites.', 'biologie', 'Ela ensina biologia com batatas fritas.'),
        x('Le prof de ____ a peur des souris.', 'biologie', 'O professor de biologia tem medo de camundongos.'),
        x('La ____ du poulpe est fascinante.', 'biologie', 'A biologia do polvo é fascinante.'),
      ],
      explanation: {
        lead: '**-logie** = "-logia"; quem estuda é **un biologiste** ou **un biologue**.',
        blocks: [
          block('Nos mercados', 'Curto, mas outra coisa.', [
            ['des légumes **bio**', 'verduras orgânicas'],
          ]),
        ],
      },
    }),
    s('fragment', 'noun', {
      definition: "petit morceau d'une chose cassée",
      definitionPt: 'pedacinho de uma coisa quebrada',
      translationPt: 'fragmento', english: 'fragment', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Un ____ de météorite sur la cheminée.', 'fragment', 'Um fragmento de meteorito em cima da lareira.'),
        x('On a trouvé des ____ du vase.', 'fragments', 'Encontramos fragmentos do vaso.', 'pc'),
        x("Je n'ai lu qu'un ____ de l'histoire.", 'fragment', 'Só li um fragmento da história.', 'pc'),
      ],
      explanation: {
        lead: 'Mais simples: **un morceau**, **un bout**, **un éclat** (de vidro).',
        blocks: [
          block('De vidro', 'Cuidado com os pés.', [
            ['un **éclat** de verre', 'um caco de vidro'],
          ]),
        ],
      },
    }),
    s('veine', 'noun', {
      definition: 'petit tuyau qui ramène le sang au cœur',
      definitionPt: 'tubinho que leva o sangue de volta ao coração',
      translationPt: 'veia', english: 'vein', gender: 'f', topics: ['health'],
      examples: [
        x('On voit ses ____ bleues.', 'veines', 'Dá para ver as veias azuis dela.'),
        x("L'infirmier cherche une ____.", 'veine', 'O enfermeiro procura uma veia.'),
        x('Tu as gagné ? Quelle ____ !', 'veine', 'Você ganhou? Que sorte!', 'pc'),
      ],
      explanation: {
        lead: 'Na gíria, **avoir de la veine** é ter sorte; **déveine**, azar.',
        blocks: [
          block('Sorte', 'Gíria antiga e viva.', [
            ['un sacré **veinard**', 'um baita sortudo'],
          ]),
        ],
      },
    }),
    s('artère', 'noun', {
      definition: 'gros tuyau qui part du cœur ; aussi, grande rue',
      definitionPt: 'tubo grosso que sai do coração; também, rua grande',
      translationPt: 'artéria', english: 'artery', gender: 'f', topics: ['health', 'places'],
      examples: [
        x("L'____ principale est fermée au trafic.", 'artère', 'A artéria principal está fechada ao trânsito.'),
        x('Le fromage bouche les ____, dit-on.', 'artères', 'O queijo entope as artérias, dizem.'),
        x('Le sang court dans les ____.', 'artères', 'O sangue corre nas artérias.'),
      ],
      explanation: {
        lead: 'Corpo e cidade, a mesma palavra nos dois idiomas.',
        blocks: [
          block('A que volta', 'O par.', [
            ['les veines et les **artères**', 'as veias e as artérias'],
          ]),
        ],
      },
    }),
    s('respiration', 'noun', {
      definition: "fait de faire entrer et sortir l'air",
      definitionPt: 'ato de fazer o ar entrar e sair',
      translationPt: 'respiração', english: 'breathing', gender: 'f', topics: ['health'],
      examples: [
        x("Retiens ta ____, on passe sous l'eau.", 'respiration', "Prenda a respiração, vamos passar debaixo d'água.", 'i'),
        x('Sa ____ ralentit, il dort.', 'respiration', 'A respiração dele fica mais lenta, ele está dormindo.'),
        x('Trois grandes ____ et on y va.', 'respirations', 'Três respirações profundas e vamos lá.'),
      ],
      explanation: {
        lead: 'Artificial, na praia: **le bouche-à-bouche**.',
        blocks: [
          block('Boca a boca', 'Também é propaganda!', [
            ['le **bouche-à-oreille**', 'a propaganda boca a boca'],
          ]),
        ],
      },
    }),
    s('réflexe', 'noun', {
      definition: 'mouvement du corps fait sans réfléchir',
      definitionPt: 'movimento do corpo feito sem pensar',
      translationPt: 'reflexo', english: 'reflex', gender: 'm', topics: ['health'],
      examples: [
        x("Quel ____, tu as rattrapé l'œuf !", 'réflexe', 'Que reflexo, você pegou o ovo no ar!', 'pc'),
        x("Mon premier ____, c'est de manger.", 'réflexe', 'O meu primeiro reflexo é comer.'),
        x('Les ____ diminuent le lundi matin.', 'réflexes', 'Os reflexos diminuem na segunda de manhã.'),
      ],
      explanation: {
        lead: 'Reflexo no espelho é **un reflet**. O do corpo, **un réflexe**.',
        blocks: [
          block('No espelho', 'A outra palavra.', [
            ['mon **reflet** dans la vitrine', 'o meu reflexo na vitrine'],
          ]),
        ],
      },
    }),
    s('squelette', 'noun', {
      definition: 'ensemble des os du corps',
      definitionPt: 'conjunto dos ossos do corpo',
      translationPt: 'esqueleto', english: 'skeleton', gender: 'm', topics: ['health'],
      examples: [
        x("Le ____ de la classe s'appelle Oscar.", 'squelette', 'O esqueleto da classe se chama Oscar.'),
        x('Un bébé a un ____ souple.', 'squelette', 'Um bebê tem um esqueleto flexível.'),
        x('Deux ____ dansent sur la couverture.', 'squelettes', 'Dois esqueletos dançam na capa.'),
      ],
      explanation: {
        lead: 'Termina em "-ette", mas é masculino: uma exceção famosa!',
        blocks: [
          block('Dentro dele', 'O singular soa "ós", o plural soa "ô".', [
            ['un **os**, des **os**', 'um osso, ossos'],
          ]),
        ],
      },
    }),
    s('crâne', 'noun', {
      definition: 'os de la tête',
      definitionPt: 'osso da cabeça',
      translationPt: 'crânio', english: 'skull', gender: 'm', topics: ['health'],
      examples: [
        x('Il a le ____ rasé.', 'crâne', 'Ele tem a cabeça raspada.'),
        x("J'ai mal au ____ depuis hier.", 'crâne', 'Estou com dor de cabeça desde ontem.'),
        x('Des ____ en chocolat dans la vitrine.', 'crânes', 'Crânios de chocolate na vitrine.'),
      ],
      explanation: {
        lead: 'Informal: **mal au crâne** é dor de cabeça.',
        blocks: [
          block('Pôr na cabeça', 'O verbo do estudante.', [
            ['se **bourrer** le crâne', 'entupir a cabeça de informação'],
          ]),
        ],
      },
    }),
    s('coude', 'noun', {
      definition: 'milieu du bras, où il se plie',
      definitionPt: 'meio do braço, onde ele dobra',
      translationPt: 'cotovelo', english: 'elbow', gender: 'm', topics: ['health'],
      examples: [
        x('Enlève tes ____ de la table !', 'coudes', 'Tire os cotovelos da mesa!', 'i'),
        x("Elle m'a donné un coup de ____.", 'coude', 'Ela me deu uma cotovelada.', 'pc'),
        x("Mon ____ a renversé l'encre.", 'coude', 'O meu cotovelo derrubou a tinta.', 'pc'),
      ],
      explanation: {
        lead: '**Se serrer les coudes**: ajudar-se. **Lever le coude**: beber.',
        blocks: [
          block('Juntos', 'Cotovelo com cotovelo.', [
            ['se serrer les **coudes**', 'unir-se nas horas difíceis'],
          ]),
        ],
      },
    }),
    s('scientifique', 'noun', {
      definition: 'personne qui fait de la recherche',
      definitionPt: 'pessoa que faz pesquisa',
      translationPt: 'cientista', english: 'scientist', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ parle à ses plantes.', 'scientifique', 'O cientista fala com as plantas dele.'),
        x("Une ____ explique l'atome avec des oranges.", 'scientifique', 'Uma cientista explica o átomo com laranjas.'),
        x("Les ____ ne sont jamais d'accord.", 'scientifiques', 'Os cientistas nunca concordam.'),
      ],
      explanation: {
        lead: 'Nome e adjetivo: **une preuve scientifique**.',
        blocks: [
          block('Adjetivo', 'A mesma palavra.', [
            ['une revue **scientifique**', 'uma revista científica'],
          ]),
        ],
      },
    }),
    s('atomique', 'adjective', {
      definition: "de l'atome",
      definitionPt: 'do átomo',
      translationPt: 'atômico', english: 'atomic', topics: ['descriptions'],
      examples: [
        x('Le modèle ____ fait cent mètres.', 'atomique', 'O modelo atômico tem cem metros.'),
        x('Une énergie ____ le matin, très faible.', 'atomique', 'Uma energia atômica de manhã, muito fraca.'),
        x('Des héros ____ en collant.', 'atomiques', 'Heróis atômicos de malha justa.'),
      ],
      explanation: {
        lead: 'O **Atomium** é um cristal de ferro aumentado 165 bilhões de vezes.',
        blocks: [
          block('O átomo', 'De onde tudo sai.', [
            ['un **atome** de fer', 'um átomo de ferro'],
          ]),
        ],
      },
    }),
    s('microscope', 'noun', {
      definition: 'appareil pour voir les choses minuscules',
      definitionPt: 'aparelho para ver as coisas minúsculas',
      translationPt: 'microscópio', english: 'microscope', gender: 'm', topics: ['work'],
      examples: [
        x('Au ____, le sucre est magnifique.', 'microscope', 'No microscópio, o açúcar é magnífico.'),
        x("Le ____ coûte plus cher que l'école.", 'microscope', 'O microscópio custa mais caro que a escola.'),
        x('Deux ____ pour trente élèves.', 'microscopes', 'Dois microscópios para trinta alunos.'),
      ],
      explanation: {
        lead: '**Micro-** pequeno, **télé-** longe: **microscope**, **télescope**.',
        blocks: [
          block('Para longe', 'O irmão.', [
            ['un **télescope**', 'um telescópio'],
          ]),
        ],
      },
    }),
    s('bande dessinée', 'noun', {
      definition: 'histoire racontée en images et en bulles',
      definitionPt: 'história contada em imagens e balões',
      translationPt: 'história em quadrinhos', english: 'comic book', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Une ____ par jour, docteur.', 'bande dessinée', 'Um quadrinho por dia, doutor.'),
        x('Il apprend le français dans une ____.', 'bande dessinée', 'Ele aprende francês num quadrinho.'),
        x('Les ____ couvrent les murs.', 'bandes dessinées', 'Os quadrinhos cobrem as paredes.'),
      ],
      explanation: {
        lead: 'Todos dizem **une BD**: "bê-dê". Aqui é arte séria: a nona!',
        blocks: [
          block('Curto', 'Como todo mundo fala.', [
            ['lire une **BD** au lit', 'ler um quadrinho na cama', 'liʁ yn bede o li'],
          ]),
        ],
      },
    }),
    s('dessinateur', 'noun', {
      definition: 'personne qui fait des images au crayon',
      definitionPt: 'pessoa que faz imagens a lápis',
      translationPt: 'desenhista', english: 'illustrator', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x("Le ____ a de l'encre sur le nez.", 'dessinateur', 'O desenhista está com tinta no nariz.'),
        x('Une ____ croque les passants.', 'dessinatrice', 'Uma desenhista retrata os passantes.'),
        x('Les ____ travaillent la nuit.', 'dessinateurs', 'Os desenhistas trabalham à noite.'),
      ],
      explanation: {
        lead: 'Feminino **dessinatrice**. Quem escreve a história: **le scénariste**.',
        blocks: [
          block('A dupla', 'Um escreve, outro desenha.', [
            ['le **scénariste**', 'o roteirista'],
          ]),
        ],
      },
    }),
    s('humoriste', 'noun', {
      definition: 'personne qui fait rire par métier',
      definitionPt: 'pessoa que faz rir por profissão',
      translationPt: 'humorista', english: 'comedian', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("L'____ ne rit jamais chez lui.", 'humoriste', 'O humorista nunca ri em casa.'),
        x('Une ____ belge se moque des Français.', 'humoriste', 'Uma humorista belga zomba dos franceses.'),
        x('Deux ____ partagent la scène.', 'humoristes', 'Dois humoristas dividem o palco.'),
      ],
      explanation: {
        lead: 'Os franceses contam piadas de belgas; os belgas, de franceses. Empate.',
        blocks: [
          block('A piada', 'Belga, claro.', [
            ['une **blague** belge', 'uma piada de belga'],
          ]),
        ],
      },
    }),
    s('éditeur', 'noun', {
      definition: 'entreprise ou personne qui publie des livres',
      definitionPt: 'empresa ou pessoa que publica livros',
      translationPt: 'editora, editor', english: 'publisher', gender: 'm', topics: ['work'],
      examples: [
        x('Son ____ attend la fin depuis trois ans.', 'éditeur', 'A editora dele espera o final há três anos.'),
        x('Six ____ ont dit non.', 'éditeurs', 'Seis editoras disseram não.', 'pc'),
        x("L'____ adore le squelette.", 'éditrice', 'A editora adora o esqueleto.'),
      ],
      explanation: {
        lead: "A casa é **une maison d'édition**. Vendedor de livros: **un libraire**.",
        blocks: [
          block('Na loja', 'Outra profissão.', [
            ['la **libraire** du quartier', 'a livreira do bairro'],
          ]),
        ],
      },
    }),
    s('bulle', 'noun', {
      definition: "petite boule d'air ; aussi, espace où l'on écrit les paroles d'un personnage",
      definitionPt: 'bolinha de ar; também, espaço onde se escrevem as falas de um personagem',
      translationPt: 'bolha, balão', english: 'bubble', gender: 'f', topics: ['hobbies', 'food'],
      examples: [
        x('La ____ est vide : il ne sait pas quoi dire.', 'bulle', 'O balão está vazio: ele não sabe o que dizer.'),
        x("De l'eau avec ou sans ____ ?", 'bulles', 'Água com ou sem gás?'),
        x('Les enfants courent après les ____ de savon.', 'bulles', 'As crianças correm atrás das bolhas de sabão.'),
      ],
      explanation: {
        lead: 'No bar: **avec bulles** é com gás. E champanhe também é **des bulles**.',
        blocks: [
          block('De sabão', 'Só alegria.', [
            ['une **bulle** de savon', 'uma bolha de sabão'],
          ]),
        ],
      },
    }),
    s('magicien', 'noun', {
      definition: 'personne qui fait des tours incroyables',
      definitionPt: 'pessoa que faz truques incríveis',
      translationPt: 'mágico', english: 'magician', gender: 'm', topics: ['work', 'hobbies'],
      examples: [
        x("Le ____ a fait disparaître l'addition.", 'magicien', 'O mágico fez a conta desaparecer.', 'pc'),
        x('Une ____ scie son mari en deux.', 'magicienne', 'Uma mágica serra o marido ao meio.'),
        x('Les ____ ne disent jamais comment.', 'magiciens', 'Os mágicos nunca dizem como.'),
      ],
      explanation: {
        lead: '**-icien**: **musicien**, **mécanicien**, **magicien**.',
        blocks: [
          block('-icien', 'O ofício no fim.', [
            ['un mécan**icien**', 'um mecânico'],
          ]),
        ],
      },
    }),
    s('rayon', 'noun', {
      definition: "ligne de lumière ; aussi, partie d'un magasin",
      definitionPt: 'linha de luz; também, parte de uma loja',
      translationPt: 'raio, seção', english: 'ray, aisle', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x("Un ____ de soleil sur l'acier.", 'rayon', 'Um raio de sol no aço.'),
        x('Le ____ fromages est au fond.', 'rayon', 'A seção de queijos fica no fundo.'),
        x('Il passe des ____ X lundi.', 'rayons', 'Ele vai fazer raio X na segunda.'),
      ],
      explanation: {
        lead: "No supermercado, pergunte: **c'est à quel rayon ?**",
        blocks: [
          block('Não é minha área', 'Expressão.', [
            ["ce n'est pas mon **rayon**", 'não é a minha praia'],
          ]),
        ],
      },
    }),
    s('atome', 'noun', {
      definition: 'très petite partie de la matière',
      definitionPt: 'parte muito pequena da matéria',
      translationPt: 'átomo', english: 'atom', gender: 'm', topics: ['nature', 'work'],
      examples: [
        x("L'____ est presque vide, comme mon frigo.", 'atome', 'O átomo é quase vazio, como a minha geladeira.'),
        x('Un ____ de fer, mais géant !', 'atome', 'Um átomo de ferro, só que gigante!'),
        x('Neuf ____ reliés par des tubes.', 'atomes', 'Nove átomos ligados por tubos.'),
      ],
      explanation: {
        lead: 'Ter **des atomes crochus** com alguém é ter afinidade!',
        blocks: [
          block('Afinidade', 'Átomos com ganchinhos.', [
            ['on a des **atomes** crochus', 'a gente se dá bem logo de cara'],
          ]),
        ],
      },
    }),
    s('laboratoire', 'noun', {
      definition: "lieu où l'on fait des recherches",
      definitionPt: 'lugar onde se fazem pesquisas',
      translationPt: 'laboratório', english: 'laboratory', gender: 'm', topics: ['work', 'places'],
      examples: [
        x('Le ____ sent la frite brûlée.', 'laboratoire', 'O laboratório cheira a batata frita queimada.'),
        x('On ne mange pas dans le ____ !', 'laboratoire', 'Não se come no laboratório!'),
        x('Deux ____ partagent une cafetière.', 'laboratoires', 'Dois laboratórios dividem uma cafeteira.'),
      ],
      explanation: {
        lead: 'Na fala, **le labo**, com o "o" do fim, como nós.',
        blocks: [
          block('Curto', 'Como dizem os cientistas.', [
            ['je suis au **labo**', 'estou no laboratório'],
          ]),
        ],
      },
    }),
    s('expérience', 'noun', {
      definition: "essai scientifique ; aussi, ce qu'on a vécu et appris",
      definitionPt: 'teste científico; também, o que se viveu e aprendeu',
      translationPt: 'experiência', english: 'experiment, experience', gender: 'f', topics: ['work', 'actions'],
      examples: [
        x("L'____ a raté, on recommence.", 'expérience', 'A experiência falhou, vamos recomeçar.', 'pc'),
        x("Elle a vingt ans d'____.", 'expérience', 'Ela tem vinte anos de experiência.'),
        x('Ses ____ réveillent les voisins.', 'expériences', 'As experiências dele acordam os vizinhos.'),
      ],
      explanation: {
        lead: 'Uma palavra para o laboratório e para a vida, como em português.',
        blocks: [
          block('No currículo', 'A linha mais lida.', [
            ['**expérience** professionnelle', 'experiência profissional'],
          ]),
        ],
      },
    }),
    s('théorie', 'noun', {
      definition: 'explication générale, pas toujours prouvée',
      definitionPt: 'explicação geral, nem sempre provada',
      translationPt: 'teoria', english: 'theory', gender: 'f', topics: ['work', 'communication'],
      antonym: ['pratique', 'prática'],
      examples: [
        x("J'ai une ____ sur les chaussettes perdues.", 'théorie', 'Tenho uma teoria sobre as meias perdidas.'),
        x('En ____, ça marche.', 'théorie', 'Na teoria, funciona.'),
        x('Vos ____ tiennent en deux bulles.', 'théories', 'As suas teorias cabem em dois balões.'),
      ],
      explanation: {
        lead: '"th" soa "t": "tê-ó-ri". **En théorie**, na teoria.',
        blocks: [
          block('O par', 'Quase nunca combinam.', [
            ['en théorie et en **pratique**', 'na teoria e na prática'],
          ]),
        ],
      },
    }),
    s('hypothèse', 'noun', {
      definition: "idée qu'on doit encore vérifier",
      definitionPt: 'ideia que ainda se deve verificar',
      translationPt: 'hipótese', english: 'hypothesis', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x('Mon ____ : le chat a débranché la machine.', 'hypothèse', 'A minha hipótese: o gato desligou a máquina.'),
        x("C'est juste une ____.", 'hypothèse', 'É só uma hipótese.'),
        x('Trois ____, aucune réponse.', 'hypothèses', 'Três hipóteses, nenhuma resposta.'),
      ],
      explanation: {
        lead: 'Sem "h" no som: **l\'hypothèse**, "i-pô-téz".',
        blocks: [
          block('E se...', 'O jeito simples.', [
            ['et **si** on essayait ?', 'e se a gente tentasse?'],
          ]),
        ],
      },
    }),
    s('futur', 'noun', {
      definition: 'temps qui vient après maintenant',
      definitionPt: 'tempo que vem depois de agora',
      translationPt: 'futuro', english: 'future', gender: 'm', topics: ['time'],
      antonym: ['passé', 'passado'],
      examples: [
        x('Le ____ de 1958 avait des voitures volantes.', 'futur', 'O futuro de 1958 tinha carros voadores.', 'im'),
        x('Elle lit mon ____ dans une frite.', 'futur', 'Ela lê o meu futuro numa batata frita.'),
        x('Il écrit des ____ très sombres.', 'futurs', 'Ele escreve futuros muito sombrios.'),
      ],
      explanation: {
        lead: "O futuro da vida é também **l'avenir**. Os dois servem.",
        blocks: [
          block('O que vem', '"À venir".', [
            ["penser à l'**avenir**", 'pensar no futuro'],
          ]),
        ],
      },
    }),
    s('parlement', 'noun', {
      definition: "lieu où l'on discute et fait les lois",
      definitionPt: 'lugar onde se discutem e fazem as leis',
      translationPt: 'parlamento', english: 'parliament', gender: 'm', topics: ['places', 'people'],
      examples: [
        x('Le ____ européen est à deux pas.', 'Parlement', 'O Parlamento Europeu fica a dois passos.'),
        x('Un ____ vide un vendredi soir.', 'parlement', 'Um parlamento vazio numa sexta à noite.'),
        x('Deux ____ pour un petit pays.', 'parlements', 'Dois parlamentos para um país pequeno.'),
      ],
      explanation: {
        lead: 'De **parler**: o lugar onde se fala. Muito.',
        blocks: [
          block('O verbo dentro', 'Sem votação.', [
            ['**parler** pendant des heures', 'falar durante horas'],
          ]),
        ],
      },
    }),
    s('élection', 'noun', {
      definition: "choix d'une personne par le vote",
      definitionPt: 'escolha de uma pessoa pelo voto',
      translationPt: 'eleição', english: 'election', gender: 'f', topics: ['people', 'communication'],
      examples: [
        x("L'____ a lieu dimanche.", 'élection', 'A eleição é no domingo.'),
        x("Il a perdu l'____ d'une voix.", 'élection', 'Ele perdeu a eleição por um voto.', 'pc'),
        x('Les ____ vident les cafés.', 'élections', 'As eleições esvaziam os cafés.'),
      ],
      explanation: {
        lead: 'Do verbo **élire**. As francesas são sempre num domingo.',
        blocks: [
          block('Dois domingos', 'Quase sempre.', [
            ['le premier **tour**', 'o primeiro turno'],
          ]),
        ],
      },
    }),
    s('vote', 'noun', {
      definition: 'choix exprimé dans une réunion ou une élection',
      definitionPt: 'escolha expressa numa reunião ou eleição',
      translationPt: 'voto, votação', english: 'vote', gender: 'm', topics: ['people', 'communication'],
      examples: [
        x('Le ____ est secret, arrête de regarder !', 'vote', 'O voto é secreto, pare de olhar!'),
        x('Après le ____, on mange.', 'vote', 'Depois da votação, a gente come.'),
        x('Deux ____ pour la pizza, un contre.', 'votes', 'Dois votos a favor da pizza, um contra.'),
      ],
      explanation: {
        lead: 'Contando votos, diz-se **une voix**: "trois voix pour".',
        blocks: [
          block('Contagem', 'Voz que conta.', [
            ['trois **voix** contre deux', 'três votos contra dois'],
          ]),
        ],
      },
    }),
    s('parti', 'noun', {
      definition: 'groupe politique',
      definitionPt: 'grupo político',
      translationPt: 'partido', english: 'party', gender: 'm', topics: ['people'],
      examples: [
        x('Son ____ a trois membres et un chat.', 'parti', 'O partido dele tem três membros e um gato.'),
        x('Deux ____ refusent de se parler.', 'partis', 'Dois partidos se recusam a conversar.'),
        x('Elle a quitté le ____ hier.', 'parti', 'Ela deixou o partido ontem.', 'pc'),
      ],
      explanation: {
        lead: '**Parti** partido; **partie** parte ou partida; **part** pedaço. Três primos!',
        blocks: [
          block('Três primos', 'Só um "e" de diferença.', [
            ['une **partie** de cartes', 'uma partida de cartas'],
          ]),
        ],
      },
    }),
    s('politique', 'noun', {
      definition: 'façon de diriger un pays ; aussi, débats autour du pouvoir',
      definitionPt: 'jeito de dirigir um país; também, debates em torno do poder',
      translationPt: 'política', english: 'politics', gender: 'f', topics: ['people', 'communication'],
      examples: [
        x('Pas de ____ à table !', 'politique', 'Nada de política na mesa!'),
        x("La ____ l'ennuie, les frites non.", 'politique', 'A política o entedia, as batatas fritas não.'),
        x('Des ____ très différentes.', 'politiques', 'Políticas muito diferentes.'),
      ],
      explanation: {
        lead: 'A pessoa é **un homme politique**, **une femme politique**.',
        blocks: [
          block('A pessoa', 'Três palavras.', [
            ['une femme **politique**', 'uma política (pessoa)'],
          ]),
        ],
      },
    }),
    s('voter', 'verb', {
      definition: 'donner son choix dans une élection',
      definitionPt: 'dar a sua escolha numa eleição',
      translationPt: 'votar', english: 'to vote', topics: ['actions', 'people'],
      examples: [
        x('Je ____ pour la sieste obligatoire.', 'vote', 'Voto na soneca obrigatória.'),
        x('Tu as ____ ce matin ?', 'voté', 'Você votou esta manhã?', 'pc'),
        x('Ici, il est obligatoire de ____.', 'voter', 'Aqui é obrigatório votar.', 'inf'),
      ],
      explanation: {
        lead: 'Votar **em** alguém: **voter pour**. Na Bélgica é obrigatório; na França, não.',
        blocks: [
          block('Na urna', 'Quando o papel cai, dizem...', [
            ['a **voté** !', 'votou!'],
          ]),
        ],
      },
    }),
    s('élire', 'verb', {
      definition: 'choisir par un vote',
      definitionPt: 'escolher por votação',
      translationPt: 'eleger', english: 'to elect', topics: ['actions', 'people'],
      examples: [
        x('Ils ont ____ un clown, et il travaille bien.', 'élu', 'Eles elegeram um palhaço, e ele trabalha bem.', 'pc'),
        x('Qui va-t-on ____ ?', 'élire', 'Quem vamos eleger?', 'inf'),
        x('On ____ la meilleure frite du pays.', 'élit', 'Elege-se a melhor batata frita do país.'),
      ],
      explanation: {
        lead: "Como **lire**: **j'élis**, **élu**. **Un élu** é um político eleito.",
        blocks: [
          block('Ele também', 'No filme, "o escolhido".', [
            ["tu es l'**élu**", 'você é o escolhido'],
          ]),
        ],
      },
    }),
    s('gouverner', 'verb', {
      definition: 'diriger un pays',
      definitionPt: 'dirigir um país',
      translationPt: 'governar', english: 'to govern', topics: ['actions', 'people'],
      examples: [
        x("____, c'est choisir.", 'Gouverner', 'Governar é escolher.', 'inf'),
        x('Elle ____ avec un crayon rouge.', 'gouverne', 'Ela governa com um lápis vermelho.'),
        x('Il a ____ sans dormir.', 'gouverné', 'Ele governou sem dormir.', 'pc'),
      ],
      explanation: {
        lead: 'De barco também: **le gouvernail** é o leme.',
        blocks: [
          block('No barco', 'Onde tudo começou.', [
            ['tenir le **gouvernail**', 'segurar o leme'],
          ]),
        ],
      },
    }),
    s('démocratie', 'noun', {
      definition: 'système où le peuple choisit',
      definitionPt: 'sistema em que o povo escolhe',
      translationPt: 'democracia', english: 'democracy', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ commence au conseil de classe.', 'démocratie', 'A democracia começa no conselho de classe.'),
        x("Chez moi, ce n'est pas une ____, dit maman.", 'démocratie', 'Aqui em casa não é uma democracia, diz a mamãe.'),
        x("De jeunes ____ votent aujourd'hui.", 'démocraties', 'Jovens democracias votam hoje.'),
      ],
      explanation: {
        lead: '"tie" soa "ssi": "dê-mô-kra-ssi".',
        blocks: [
          block('Quem defende', 'O "t" volta a ser "t".', [
            ['un **démocrate**', 'um democrata'],
          ]),
        ],
      },
    }),
    s('citoyen', 'noun', {
      definition: 'personne qui a des droits dans un pays',
      definitionPt: 'pessoa que tem direitos num país',
      translationPt: 'cidadão', english: 'citizen', gender: 'm', topics: ['people'],
      examples: [
        x('Chaque ____ reçoit deux enveloppes.', 'citoyen', 'Cada cidadão recebe dois envelopes.'),
        x('Une ____ pose la bonne question.', 'citoyenne', 'Uma cidadã faz a pergunta certa.'),
        x('Les ____ font la queue sous la pluie.', 'citoyens', 'Os cidadãos fazem fila debaixo de chuva.'),
      ],
      explanation: {
        lead: '"si-tua-iẽ". O hino francês começa a gritar: **Aux armes, citoyens !**',
        blocks: [
          block('No hino', 'A Marselhesa.', [
            ['aux armes, **citoyens** !', 'às armas, cidadãos!'],
          ]),
        ],
      },
    }),
    s('candidat', 'noun', {
      definition: 'personne qui veut être choisie',
      definitionPt: 'pessoa que quer ser escolhida',
      translationPt: 'candidato', english: 'candidate', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ serre trois cents mains.', 'candidat', 'O candidato aperta trezentas mãos.'),
        x('Une ____ promet des frites gratuites.', 'candidate', 'Uma candidata promete batatas fritas de graça.'),
        x('Dix ____, une seule chaise.', 'candidats', 'Dez candidatos, uma só cadeira.'),
      ],
      explanation: {
        lead: 'Para emprego também. O "t" só soa no feminino: **candidate**.',
        blocks: [
          block('Emprego', 'O que se manda.', [
            ['envoyer sa **candidature**', 'mandar a candidatura'],
          ]),
        ],
      },
    }),
    s('député', 'noun', {
      definition: 'personne élue qui vote les lois',
      definitionPt: 'pessoa eleita que vota as leis',
      translationPt: 'deputado', english: 'deputy', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ dort au troisième rang.', 'député', 'O deputado dorme na terceira fila.'),
        x('Une ____ arrive en trottinette.', 'députée', 'Uma deputada chega de patinete.'),
        x('Les ____ votent à main levée.', 'députés', 'Os deputados votam de mão levantada.'),
      ],
      explanation: {
        lead: "Trabalha **à l'Assemblée nationale**, em Paris.",
        blocks: [
          block('Onde', 'Os 577 estão lá.', [
            ["l'**Assemblée** nationale", 'a Assembleia Nacional'],
          ]),
        ],
      },
    }),
    s('opposition', 'noun', {
      definition: "ceux qui sont contre ; aussi, fait d'être contre",
      definitionPt: 'os que são contra; também, fato de ser contra',
      translationPt: 'oposição', english: 'opposition', gender: 'f', topics: ['people', 'communication'],
      examples: [
        x("L'____ a crié, puis elle a ri.", 'opposition', 'A oposição gritou, depois riu.', 'pc'),
        x('Il vit en ____ avec sa montre.', 'opposition', 'Ele vive em oposição ao relógio.'),
        x('Aucune ____ ? Alors, adopté !', 'opposition', 'Nenhuma oposição? Então, aprovado!'),
      ],
      explanation: {
        lead: 'Perdeu o cartão? **Faire opposition** é bloqueá-lo no banco.',
        blocks: [
          block('Cartão perdido', 'Ligue já.', [
            ['faire **opposition**', 'bloquear o cartão'],
          ]),
        ],
      },
    }),
    s('découverte', 'noun', {
      definition: 'chose trouvée pour la première fois',
      definitionPt: 'coisa achada pela primeira vez',
      translationPt: 'descoberta', english: 'discovery', gender: 'f', topics: ['work', 'actions'],
      examples: [
        x('Quelle ____ : de la mayonnaise !', 'découverte', 'Que descoberta: maionese!'),
        x('Une ____ faite par hasard.', 'découverte', 'Uma descoberta feita por acaso.'),
        x('Ses ____ tiennent dans un carnet.', 'découvertes', 'As descobertas dela cabem numa caderneta.'),
      ],
      explanation: {
        lead: 'Do verbo **découvrir**: tirar a coberta. **À la découverte de**, nos guias.',
        blocks: [
          block('No guia', 'Título de passeio.', [
            ['à la **découverte** de Bruxelles', 'descobrindo Bruxelas'],
          ]),
        ],
      },
    }),
    s('choc', 'noun', {
      definition: 'rencontre brutale entre deux corps ; aussi, forte émotion',
      definitionPt: 'encontro brutal entre dois corpos; também, emoção forte',
      translationPt: 'choque', english: 'shock', gender: 'm', topics: ['actions', 'feelings'],
      examples: [
        x('Le ____ a fait trembler la boule.', 'choc', 'O choque fez a bola tremer.', 'pc'),
        x("En voyant le prix, j'ai eu un ____.", 'choc', 'Quando vi o preço, levei um choque.', 'pc'),
        x('Des ____ de cultures à chaque repas.', 'chocs', 'Choques de culturas em cada refeição.'),
      ],
      explanation: {
        lead: 'Choque elétrico é outra coisa: **une décharge**, **un coup de jus**.',
        blocks: [
          block('Na tomada', 'Cuidado!', [
            ['prendre un coup de **jus**', 'levar um choque elétrico'],
          ]),
        ],
      },
    }),
    s('formulaire', 'noun', {
      definition: 'papier avec des cases à remplir',
      definitionPt: 'papel com espaços para preencher',
      translationPt: 'formulário', english: 'form', gender: 'm', topics: ['work', 'communication'],
      examples: [
        x('Remplissez ce ____ en trois langues.', 'formulaire', 'Preencha este formulário em três línguas.', 'i'),
        x('Il manque un ____, comme toujours.', 'formulaire', 'Falta um formulário, como sempre.'),
        x('Les ____ se perdent entre deux étages.', 'formulaires', 'Os formulários se perdem entre dois andares.'),
      ],
      explanation: {
        lead: 'Preencher é **remplir**: o mesmo que encher um copo.',
        blocks: [
          block('Encher', 'Copo ou papel.', [
            ['**remplir** un verre', 'encher um copo'],
          ]),
        ],
      },
    }),
    s('boule', 'noun', {
      definition: 'objet tout rond',
      definitionPt: 'objeto todo redondo',
      translationPt: 'bola', english: 'ball', gender: 'f', topics: ['descriptions', 'hobbies'],
      examples: [
        x("Neuf ____ d'acier brillent au soleil.", 'boules', 'Nove bolas de aço brilham ao sol.'),
        x('Une ____ de glace à la violette.', 'boule', 'Uma bola de sorvete de violeta.'),
        x('Il se met en ____ quand il a peur.', 'boule', 'Ele se encolhe todo quando tem medo.'),
      ],
      explanation: {
        lead: 'No sul, **jouer aux boules** é jogar petanca. Aguarde Marselha!',
        blocks: [
          block('Raiva', 'Encolhido ou furioso.', [
            ['ça me met en **boule** !', 'isso me deixa furioso!'],
          ]),
        ],
      },
    }),
    s('calculer', 'verb', {
      definition: 'trouver un résultat avec des chiffres',
      definitionPt: 'achar um resultado com números',
      translationPt: 'calcular', english: 'to calculate', topics: ['actions', 'work'],
      examples: [
        x("Il ____ le prix d'une frite.", 'calcule', 'Ele calcula o preço de uma batata frita.'),
        x("J'ai mal ____ mon coup.", 'calculé', 'Calculei mal a jogada.', 'pc'),
        x('Un enfant sait ____ ça.', 'calculer', 'Uma criança sabe calcular isso.', 'inf'),
      ],
      explanation: {
        lead: 'Gíria: **il ne m\'a pas calculé** é "nem me deu bola".',
        blocks: [
          block('Gíria', 'Ignorado.', [
            ["il ne m'a pas **calculé**", 'ele nem me deu bola'],
          ]),
        ],
      },
    }),
    s('démontrer', 'verb', {
      definition: 'prouver par un raisonnement',
      definitionPt: 'provar por um raciocínio',
      translationPt: 'demonstrar', english: 'to demonstrate', topics: ['actions', 'communication'],
      examples: [
        x('Elle ____ que deux et deux font quatre.', 'démontre', 'Ela demonstra que dois e dois são quatro.'),
        x("Cela a ____ une seule chose : j'ai faim.", 'démontré', 'Isso demonstrou uma só coisa: estou com fome.', 'pc'),
        x('Ce film veut ____ trop de choses.', 'démontrer', 'Este filme quer demonstrar coisas demais.', 'inf'),
      ],
      explanation: {
        lead: 'Dentro está **montrer**, mostrar. Mostrar com lógica.',
        blocks: [
          block('Só mostrar', 'Sem prova.', [
            ['**montre**-moi !', 'me mostre!'],
          ]),
        ],
      },
    }),
    s('frite', 'noun', {
      definition: "morceau de pomme de terre cuit dans l'huile",
      definitionPt: 'pedaço de batata cozido no óleo',
      translationPt: 'batata frita', english: 'French fry', gender: 'f', topics: ['food'],
      examples: [
        x('La ____ est belge, ne discutez pas !', 'frite', 'A batata frita é belga, não discuta!'),
        x('Un cornet de ____ à minuit.', 'frites', 'Um cone de batatas fritas à meia-noite.'),
        x('Une seule ____, je te jure !', 'frite', 'Uma só batata frita, eu juro!'),
      ],
      explanation: {
        lead: '**Avoir la frite** é estar cheio de energia. **Avoir la pêche** também.',
        blocks: [
          block('Cheio de energia', 'Batata ou pêssego.', [
            ["j'ai la **frite** !", 'estou com tudo!'],
          ]),
        ],
      },
    }),
    s('absurde', 'adjective', {
      definition: "qui n'a aucun sens",
      definitionPt: 'que não tem sentido nenhum',
      translationPt: 'absurdo', english: 'absurd', topics: ['descriptions'],
      examples: [
        x('Une question ____ mérite une bonne réponse.', 'absurde', 'Uma pergunta absurda merece uma boa resposta.'),
        x("C'est ____, et pourtant ça marche.", 'absurde', 'É absurdo, e mesmo assim funciona.'),
        x('Des lois ____ mais très belges.', 'absurdes', 'Leis absurdas, mas muito belgas.'),
      ],
      explanation: {
        lead: 'O belga adora: Magritte pintou uma maçã no lugar de um rosto.',
        blocks: [
          block('Sem sentido', 'Mais simples.', [
            ["ça n'a aucun **sens**", 'não faz nenhum sentido'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Couper le souffle', {
      definition: 'étonner très fort par sa beauté',
      definitionPt: 'A porta do elevador abre lá em cima, e ninguém fala.',
      translationPt: 'tirar o fôlego', english: "To take one's breath away", topics: ['feelings'],
      example: { text: "D'ici, la vue va te couper le ____.", answer: 'souffle', wrong: ['souffles', 'soufflet', 'siffle'], pt: 'Daqui, a vista vai tirar o seu fôlego.' },
      explanation: {
        lead: 'O adjetivo feito dela: **à couper le souffle**.',
        blocks: [
          block('Adjetivo comprido', 'Cartão-postal.', [
            ['une vue à **couper** le souffle', 'uma vista de tirar o fôlego'],
          ]),
        ],
      },
    }),
    p('Être sur des charbons ardents', {
      definition: "attendre avec beaucoup d'anxiété",
      definitionPt: 'O editor prometeu ligar às três. São cinco.',
      translationPt: 'estar numa ansiedade só', english: 'To be on tenterhooks', topics: ['feelings'],
      example: { text: 'Dis-moi la fin, je déteste être sur des ____ ardents !', answer: 'charbons', wrong: ['charbon', 'chardons', 'cartons'], pt: 'Conte o final, detesto ficar nessa ansiedade!' },
      explanation: {
        lead: 'Em cima de brasas, ninguém fica parado.',
        blocks: [
          block('Carvão', 'Para o churrasco.', [
            ['un sac de **charbon**', 'um saco de carvão'],
          ]),
        ],
      },
    }),
    p('Tiré par les cheveux', {
      definition: 'peu logique, difficile à croire',
      definitionPt: 'O herói sobrevive porque um pombo passou na hora.',
      translationPt: 'forçado, sem pé nem cabeça', english: 'Far-fetched', topics: ['descriptions'],
      example: { text: 'Ton scénario est un peu tiré par les ____ !', answer: 'cheveux', wrong: ['cheveu', 'chevaux', 'chevreau'], pt: 'O seu roteiro está meio forçado!' },
      explanation: {
        lead: 'A explicação só vem puxada pelo cabelo.',
        blocks: [
          block('Cavalos', 'Uma letra e muito pelo.', [
            ['des **chevaux**, des **cheveux**', 'cavalos, cabelos'],
          ]),
        ],
      },
    }),
    p('Garder la tête froide', {
      definition: 'rester calme dans une situation difficile',
      definitionPt: 'O reator apita, a luz pisca, e ela toma o chá.',
      translationPt: 'manter a cabeça fria', english: 'To keep a cool head', topics: ['feelings'],
      example: { text: 'Tout sonne ! Il faut garder la ____ froide.', answer: 'tête', wrong: ['têtes', 'fête', 'tôt'], pt: 'Tudo está apitando! É preciso manter a cabeça fria.' },
      explanation: {
        lead: 'Igual a nós. O pé frio, ao contrário, é só pé frio.',
        blocks: [
          block('De cabeça quente', 'O outro lado.', [
            ['sur un coup de **tête**', 'por impulso'],
          ]),
        ],
      },
    }),
    p('Avoir un train de retard', {
      definition: 'être le dernier à apprendre une nouvelle',
      definitionPt: '"O rei casou!" "Sim, em 1999."',
      translationPt: 'estar por fora, chegar atrasado na notícia', english: 'To be behind the times', topics: ['communication'],
      example: { text: "Tu viens de l'apprendre ? Tu as un ____ de retard !", answer: 'train', wrong: ['trains', 'terrain', 'grain'], pt: 'Você soube agora? Está por fora!' },
      explanation: {
        lead: 'O trem da notícia já passou, e você ficou na plataforma.',
        blocks: [
          block('Na estação', 'Atraso de verdade.', [
            ['un **train** en retard', 'um trem atrasado'],
          ]),
        ],
      },
    }),
    p('Avoir la tête dans les nuages', {
      definition: 'penser toujours à autre chose',
      definitionPt: 'Ela pôs o celular na geladeira e o leite na bolsa.',
      translationPt: 'viver no mundo da lua', english: "To have one's head in the clouds", topics: ['people'],
      example: { text: 'Un inventeur peut avoir la tête dans les ____.', answer: 'nuages', wrong: ['nuage', 'images', 'nages'], pt: 'Um inventor pode viver no mundo da lua.' },
      explanation: {
        lead: 'Nas nuvens, e não na lua. Mas **être dans la lune** também existe.',
        blocks: [
          block('Na lua', 'A nossa, em francês.', [
            ['être dans la **lune**', 'estar no mundo da lua'],
          ]),
        ],
      },
    }),
    p('Avoir voix au chapitre', {
      definition: 'avoir le droit de donner son avis',
      definitionPt: 'Na reunião, só a estagiária não pode falar.',
      translationPt: 'ter direito a opinar', english: 'To have a say', topics: ['communication', 'people'],
      example: { text: 'Ici, chaque citoyen veut avoir voix au ____.', answer: 'chapitre', wrong: ['chapitres', 'pupitre', 'chapeau'], pt: 'Aqui, cada cidadão quer ter direito a opinar.' },
      explanation: {
        lead: '**Le chapitre** era a reunião dos monges: só alguns tinham voz.',
        blocks: [
          block('De livro', 'O capítulo comum.', [
            ['le dernier **chapitre**', 'o último capítulo'],
          ]),
        ],
      },
    }),
    p('Avoir un trou de mémoire', {
      definition: "oublier d'un coup ce qu'on sait bien",
      definitionPt: 'O ator abre a boca. Silêncio. Alguém tosse.',
      translationPt: 'ter um branco', english: "To have one's mind go blank", topics: ['communication'],
      example: { text: "Je viens d'avoir un trou de ____ : ton nom ?", answer: 'mémoire', wrong: ['mémoires', 'mémoriser', 'manoir'], pt: 'Acabei de ter um branco: o seu nome?' },
      explanation: {
        lead: 'Nós vemos um branco; eles caem num buraco.',
        blocks: [
          block('Buraco', 'Na meia.', [
            ['un **trou** dans la chaussette', 'um furo na meia'],
          ]),
        ],
      },
    }),
    p('Voir trente-six chandelles', {
      definition: 'être sonné après un coup sur la tête',
      definitionPt: 'A bola de aço era baixa demais, e ele, alto demais.',
      translationPt: 'ver estrelas', english: 'To see stars', topics: ['health'],
      example: { text: "Aïe ! Cette poutre m'a fait voir trente-six ____.", answer: 'chandelles', wrong: ['chandelle', 'chandails', 'étoiles'], pt: 'Ai! Essa viga me fez ver estrelas.' },
      explanation: {
        lead: 'Nos quadrinhos desenham estrelas; na frase, velas. **Trente-six** é "um monte".',
        blocks: [
          block('Trinta e seis', 'Número de "muitos".', [
            ["il n'y a pas **trente-six** solutions", 'não há mil soluções'],
          ]),
        ],
      },
    }),
    p('Faire froid dans le dos', {
      definition: 'donner très peur',
      definitionPt: 'No porão do cientista, uma luz verde e uma risada.',
      translationPt: 'dar calafrios', english: "To send shivers down one's spine", topics: ['feelings'],
      example: { text: 'Ce rire a de quoi faire froid dans le ____.', answer: 'dos', wrong: ['dose', 'doux', 'dès'], pt: 'Essa risada é de dar calafrios.' },
      explanation: {
        lead: '**Dos** com "s" mudo: "dô". O frio sobe pelas costas.',
        blocks: [
          block('Costas', 'Na mala.', [
            ['un sac à **dos**', 'uma mochila'],
          ]),
        ],
      },
    }),
    p('Faire la une', {
      definition: "être le sujet principal d'un journal",
      definitionPt: 'A foto dele, enorme, em todas as bancas.',
      translationPt: 'ser manchete', english: 'To make the headlines', topics: ['communication'],
      example: { text: 'Un robot qui vend des frites, ça va faire la ____ !', answer: 'une', wrong: ['un', 'lune', 'unie'], pt: 'Um robô que vende batata frita vai ser manchete!' },
      explanation: {
        lead: '**La une** é a página um. Sem elisão: **la une**, nunca "l\'une".',
        blocks: [
          block('Também na TV', 'O canal número um.', [
            ['regarder la **Une**', 'assistir ao canal 1'],
          ]),
        ],
      },
    }),
    p('Se creuser la tête', {
      definition: 'réfléchir très fort pour trouver une idée',
      definitionPt: 'Três cafés, folha em branco, lápis mordido.',
      translationPt: 'quebrar a cabeça', english: "To rack one's brains", topics: ['communication'],
      example: { text: 'Je dois me creuser la ____ pour la dernière case.', answer: 'tête', wrong: ['têtes', 'terre', 'bête'], pt: 'Tenho de quebrar a cabeça para o último quadrinho.' },
      explanation: {
        lead: 'Nós quebramos; eles cavam, à procura de uma ideia.',
        blocks: [
          block('Cavar', 'No jardim.', [
            ['**creuser** un trou', 'cavar um buraco'],
          ]),
        ],
      },
    }),
    p('Prendre la tangente', {
      definition: 'partir discrètement pour éviter un problème',
      definitionPt: 'A reunião vai começar, e a cadeira dele já está vazia.',
      translationPt: 'sair de fininho', english: 'To slip away', topics: ['actions'],
      example: { text: 'Quand le débat commence, il préfère prendre la ____.', answer: 'tangente', wrong: ['tangentes', 'tante', 'détente'], pt: 'Quando o debate começa, ele prefere sair de fininho.' },
      explanation: {
        lead: 'Da geometria: a reta que toca o círculo e vai embora.',
        blocks: [
          block('Outra fuga', 'Que os franceses atribuem aos ingleses.', [
            ["filer à l'**anglaise**", 'sair à francesa'],
          ]),
        ],
      },
    }),
    p('Ne pas avoir inventé la poudre', {
      definition: 'ne pas être très intelligent',
      definitionPt: 'Ele empurra a porta. Está escrito "puxe".',
      translationPt: 'não ser nenhum gênio', english: 'Not to be the sharpest tool in the shed', topics: ['people'],
      example: { text: "Il est gentil, mais il n'a pas inventé la ____.", answer: 'poudre', wrong: ['poudres', 'foudre', 'poutre'], pt: 'Ele é gentil, mas não é nenhum gênio.' },
      explanation: {
        lead: 'A pólvora já estava inventada, e não foi por ele.',
        blocks: [
          block('Pó', 'Outros usos.', [
            ['du lait en **poudre**', 'leite em pó'],
          ]),
        ],
      },
    }),
    p('Le savant fou', {
      definition: 'un inventeur génial mais dangereux dans les histoires',
      definitionPt: 'Cabelo em pé, jaleco queimado, risada sozinha.',
      translationPt: 'o cientista maluco', english: 'The mad scientist', topics: ['hobbies', 'people'],
      example: { text: "Le ____ fou de la page six, c'est mon voisin !", answer: 'savant', wrong: ['savon', 'vivant', 'savants'], pt: 'O cientista maluco da página seis é o meu vizinho!' },
      explanation: {
        lead: '**Savant** já foi o nome de todo cientista; hoje é quase só de desenho.',
        blocks: [
          block('Sabão', 'Uma vogal.', [
            ['du **savon** de Marseille', 'sabão de Marselha'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('bruxelles-atelier', 'Le héros a ton visage', {
      cefr: 'B2',
      summaryPt: 'No ateliê: posar para um desenhista tem os seus riscos',
      topics: ['hobbies', 'health'],
      dialogue: {
        scene: 'Un dessinateur te croise dans la rue et te trouve « parfait ».',
        scenePt: 'Um desenhista cruza com você na rua e acha você "perfeito".',
        partner: { name: 'Hugo, dessinateur', icon: '✏️' },
        turns: [
          { speaker: 'them', text: 'Ne bouge plus ! Tu es exactement mon personnage.', pt: 'Não se mexa! Você é exatamente o meu personagem.' },
          { speaker: 'you', text: 'Le héros ? Je suis flatté !', pt: 'O herói? Que honra!', wrong: ['Le héros ? Je suis flatter !', "L'héros ? Je suis flatté !", "Le héros ? J'ai flatté !"] },
          { speaker: 'them', text: 'Euh... on verra. Assieds-toi là, menton levé.', pt: 'É... vamos ver. Sente-se ali, queixo para cima.' },
          { speaker: 'you', text: "Comme ça ? J'ai déjà mal au cou !", pt: 'Assim? Já estou com dor no pescoço!', wrong: ['Comme ça ? Je déjà ai mal au cou !', "Comme ça ? J'ai déjà mal à le cou !", "Comme ça ? J'ai déjà mal au coup !"] },
          { speaker: 'them', text: "Souffre en silence, c'est de l'art. Raconte, tu fais quoi dans la vie ?", pt: 'Sofra em silêncio, isto é arte. Conte, o que você faz da vida?' },
          { speaker: 'you', text: "J'apprends le français et je conduis un minibus.", pt: 'Aprendo francês e dirijo um micro-ônibus.', wrong: ["J'apprend le français et je conduis un minibus.", "J'apprends le français et je conduit un minibus.", "J'apprends la français et je conduis un minibus."] },
          { speaker: 'them', text: 'Parfait ! Dans la BD, tu conduis un sous-marin.', pt: 'Perfeito! No quadrinho, você dirige um submarino.' },
          { speaker: 'you', text: "Un cornet de ____ à minuit. C'est pour le sous-marin.", answer: 'frites', wrong: ['frite', 'frères', 'fruits'], pt: 'Um cone de batatas fritas à meia-noite. É para o submarino.' },
          { speaker: 'them', text: "Pas mal, l'idée ! Je la note.", pt: 'Nada mal, a ideia! Vou anotar.' },
          { speaker: 'you', text: 'Pourquoi tu me dessines sans cheveux ?', pt: 'Por que você está me desenhando sem cabelo?', wrong: ['Pourquoi tu me dessine sans cheveux ?', 'Pourquoi tu dessines moi sans cheveux ?', 'Pourquoi tu me dessines sans cheveu longs ?'] },
          { speaker: 'them', text: "C'est... une question de style.", pt: 'É... uma questão de estilo.' },
          { speaker: 'you', text: "On a ____ le héros : il est chauve. C'est ça ?", answer: 'modifié', wrong: ['modifier', 'modifions', 'modifiez'], pt: 'Modificamos o herói: ele é careca. É isso?' },
          { speaker: 'them', text: 'Voilà ! Et il a un petit chat blanc sur les genoux.', pt: 'Isso! E tem um gatinho branco no colo.' },
          { speaker: 'you', text: 'Attends... Comme ça ? Mouah ha ha !', pt: 'Espere... Assim? Mua ha ha!', wrong: ['Attendre... Comme ça ? Mouah ha ha !', 'Attends... Comme-ci ça ? Mouah ha ha !', 'Attend... Comment ça ? Mouah ha ha !'] },
          { speaker: 'them', text: 'Parfait, ce rire ! Encore une fois !', pt: 'Perfeita, essa risada! Mais uma vez!' },
          { speaker: 'you', text: "Hugo... je suis le méchant, n'est-ce pas ?", pt: 'Hugo... eu sou o vilão, não é?', wrong: ["Hugo... je suis le méchant, n'est pas ?", "Hugo... j'ai le méchant, n'est-ce pas ?", "Hugo... je suis la méchant, n'est-ce pas ?"] },
          { speaker: 'them', text: "Le meilleur de toute la série ! Tout le monde t'aimera.", pt: 'O melhor da série inteira! Todo mundo vai amar você.' },
          { speaker: 'you', text: 'Un robot qui vend des frites, ça va faire la ____ !', answer: 'une', wrong: ['un', 'lune', 'unie'], pt: 'Um robô que vende batata frita vai ser manchete!' },
          { speaker: 'them', text: 'Un robot ? Oh ! Le méchant vend des frites. Génial !', pt: 'Um robô? Oh! O vilão vende batata frita. Genial!' },
          { speaker: 'you', text: 'Je veux dix pour cent et une page signée.', pt: 'Quero dez por cento e uma página assinada.', wrong: ['Je veux dix par cent et une page signée.', 'Je veut dix pour cent et une page signée.', 'Je veux dix pour cent et une page signé.'] },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Le professeur Bulle affirme que la science est plus importante que l'imagination. Toi, tu crois qu'elles marchent ensemble.",
      scenePt: 'O professor Bulle afirma que a ciência é mais importante que a imaginação. Você acha que as duas andam juntas.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Une hypothèse par matin ! Aujourd'hui : les rêves ne servent à rien.", pt: 'Uma hipótese por manhã! Hoje: os sonhos não servem para nada.' },
        { speaker: 'you', text: 'Vous plaisantez ? Vous dessinez des BD !', pt: 'O senhor está brincando? O senhor desenha quadrinhos!', wrong: ['Vous plaisanter ? Vous dessinez des BD !', 'Vous plaisantez ? Vous dessinent des BD !', 'Vous plaisantez ? Vous dessinez de BD !'] },
        { speaker: 'them', text: "Le dimanche seulement. C'est pour me reposer.", pt: 'Só aos domingos. É para descansar.' },
        { speaker: 'you', text: "Vos ____ tiennent en deux bulles. C'est de l'imagination, ça !", answer: 'théories', wrong: ['théorie', 'théologies', 'théâtres'], pt: 'As suas teorias cabem em dois balões. Isso é imaginação!' },
        { speaker: 'them', text: 'Des bulles, oui. Avec des chiffres dedans !', pt: 'Balões, sim. Com números dentro!' },
        { speaker: 'you', text: "Et la fusée, qui l'a imaginée en premier ?", pt: 'E o foguete, quem imaginou primeiro?', wrong: ["Et la fusée, qui l'a imaginé en premier ?", "Et la fusée, que l'a imaginée en premier ?", "Et la fusée, qui a l'imaginée en premier ?"] },
        { speaker: 'them', text: 'Un écrivain... Jules Verne. Hum. Une coïncidence !', pt: 'Um escritor... Júlio Verne. Hum. Uma coincidência!' },
        { speaker: 'you', text: 'Au ____, le sucre est magnifique. Regardez-le comme un enfant.', answer: 'microscope', wrong: ['microscopes', 'miracle', 'micro'], pt: 'No microscópio, o açúcar é magnífico. Olhe para ele como uma criança.' },
        { speaker: 'them', text: "Je l'ai déjà fait. J'ai vu une ville avec des ponts.", pt: 'Já fiz isso. Vi uma cidade com pontes.' },
        { speaker: 'you', text: 'Une ville ! Un inventeur peut avoir la tête dans les ____.', answer: 'nuages', wrong: ['nuage', 'images', 'nages'], pt: 'Uma cidade! Um inventor pode viver no mundo da lua.' },
        { speaker: 'them', text: 'Les nuages ? De la vapeur. Bon, et parfois un lapin.', pt: 'As nuvens? Vapor. Bom, e às vezes um coelho.' },
        { speaker: 'you', text: 'Vous voyez ! Les ____ ne disent jamais comment. Vous, vous expliquez.', answer: 'magiciens', wrong: ['magicien', 'magasins', 'mairies'], pt: 'Está vendo! Os mágicos nunca dizem como. O senhor explica.' },
        { speaker: 'them', text: "J'explique, oui. Avec des petits dessins...", pt: 'Explico, sim. Com desenhinhos...' },
        { speaker: 'you', text: "Une ____ explique l'atome avec des oranges. C'était vous, l'idée ?", answer: 'scientifique', wrong: ['scientifiques', 'science', 'scène'], pt: 'Uma cientista explica o átomo com laranjas. A ideia foi do senhor?' },
        { speaker: 'them', text: "Mon atome en oranges ! Mes étudiants l'ont mangé.", pt: 'O meu átomo de laranjas! Os meus alunos o comeram.' },
        { speaker: 'you', text: "Mais ils n'ont jamais oublié la leçon !", pt: 'Mas nunca esqueceram a lição!', wrong: ["Mais ils n'ont jamais oublier la leçon !", "Mais ils ont jamais n'oublié la leçon !", "Mais ils n'ont jamais oubliés la leçon !"] },
        { speaker: 'them', text: 'La leçon, non. Le ménage, si. Il y avait du jus partout.', pt: 'A lição, não. A faxina, sim. Tinha suco por toda parte.' },
        { speaker: 'you', text: "L'____ a raté, on recommence. Avec des pommes, cette fois !", answer: 'expérience', wrong: ['expériences', 'extérieur', 'expertise'], pt: 'A experiência falhou, vamos recomeçar. Com maçãs, desta vez!' },
        { speaker: 'them', text: 'Hypothèse modifiée : un rêve, plus une preuve, égale une fusée.', pt: 'Hipótese modificada: um sonho mais uma prova é igual a um foguete.' },
        { speaker: 'you', text: 'Ils ont ____ leurs forces. Vous tenez votre prochaine page !', answer: 'combiné', wrong: ['combinions', 'combinent', 'combiner'], pt: 'Eles uniram as forças. Aí está a sua próxima página!' },
        { speaker: 'them', text: 'Et la prochaine expérience. Tenez-moi ce crayon.', pt: 'E a próxima experiência. Segure este lápis para mim.' },
      ],
    },
    {
      scene: "La machine du professeur s'emballe pendant la visite d'une classe. Il faut décider vite, et ensemble.",
      scenePt: 'A máquina do professor dispara durante a visita de uma turma. É preciso decidir rápido, e juntos.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Pas de panique ! Enfin... un peu. Le bouton rouge est tombé.', pt: 'Calma! Quer dizer... um pouco de pânico. O botão vermelho caiu.' },
        { speaker: 'you', text: 'Tout sonne ! Il faut garder la ____ froide.', answer: 'tête', wrong: ['têtes', 'fête', 'tôt'], pt: 'Tudo está apitando! É preciso manter a cabeça fria.' },
        { speaker: 'them', text: 'Oui. Froide. La machine, elle, est à cent degrés.', pt: 'Sim. Fria. Já a máquina está a cem graus.' },
        { speaker: 'you', text: "Mon ____ : le chat a débranché la machine. D'abord, les enfants dehors !", answer: 'hypothèse', wrong: ['hypothèses', 'hypothermie', 'hymne'], pt: 'A minha hipótese: o gato desligou a máquina. Primeiro, as crianças para fora!' },
        { speaker: 'them', text: 'Oui ! Et donnez-leur les BD. Le chat aussi, dehors.', pt: 'Sim! E dê os quadrinhos a elas. O gato também, para fora.' },
        { speaker: 'you', text: "C'est fait. Quelle est la formule pour l'arrêter ?", pt: 'Pronto. Qual é a fórmula para pará-la?', wrong: ["C'est fait. Quelle est la formule pour lui arrêter ?", "C'est fait. Quel est la formule pour l'arrêter ?", "C'est faire. Quelle est la formule pour l'arrêter ?"] },
        { speaker: 'them', text: 'Sur ce papier. Ah. Il y a une tache dessus.', pt: 'Neste papel. Ah. Há uma mancha em cima.' },
        { speaker: 'you', text: "C'est de la mayonnaise ! On ne lit que « tirez ».", pt: 'É maionese! Só dá para ler "puxe".', wrong: ["C'est du mayonnaise ! On ne lit que « tirez ».", "C'est de la mayonnaise ! On ne lire que « tirez ».", "C'est de la mayonnaise ! On lit ne que « tirez »."] },
        { speaker: 'them', text: "Tirez ou retirez ? Ce n'est pas la même chose !", pt: 'Puxe ou retire? Não é a mesma coisa!' },
        { speaker: 'you', text: "Mon premier ____, c'est de manger. Pardon, je réfléchis mal.", answer: 'réflexe', wrong: ['réflexes', 'refuge', 'remède'], pt: 'O meu primeiro reflexo é comer. Desculpe, não estou pensando direito.' },
        { speaker: 'them', text: "Moi aussi, j'ai faim ! C'est la peur.", pt: 'Eu também estou com fome! É o medo.' },
        { speaker: 'you', text: 'Et si on coupait simplement le courant ?', pt: 'E se a gente simplesmente cortasse a luz?', wrong: ['Et si on couperait simplement le courant ?', 'Et si on coupait simple le courant ?', 'Et si on coupe simplement le courante ?'] },
        { speaker: 'them', text: "Le courant... Vingt ans d'études, et je n'y ai pas pensé.", pt: 'A luz... Vinte anos de estudos, e não pensei nisso.' },
        { speaker: 'you', text: "L'____ est presque vide, comme mon frigo. Enfin, je crois...", answer: 'atome', wrong: ['atomes', 'athée', 'arôme'], pt: 'O átomo é quase vazio, como a minha geladeira. Quer dizer, eu acho...' },
        { speaker: 'them', text: 'Pas le moment ! Clic. Silence. On est vivants !', pt: 'Não é hora disso! Clique. Silêncio. Estamos vivos!' },
        { speaker: 'you', text: 'Trois grandes ____ et on y va.', answer: 'respirations', wrong: ['respiration', 'relations', 'répétitions'], pt: 'Três respirações profundas e vamos lá.' },
        { speaker: 'them', text: 'Un, deux... Les enfants applaudissent !', pt: 'Um, dois... As crianças estão aplaudindo!' },
        { speaker: 'you', text: 'Je dois me creuser la ____ pour la dernière case.', answer: 'tête', wrong: ['têtes', 'terre', 'bête'], pt: 'Tenho de quebrar a cabeça para o último quadrinho.' },
        { speaker: 'them', text: 'Dessinez ça : le héros débranche la prise !', pt: 'Desenhe isto: o herói tira a máquina da tomada!' },
        { speaker: 'you', text: "Ce n'est pas très héroïque, mais c'est vrai.", pt: 'Não é muito heroico, mas é verdade.', wrong: ["Ce n'est pas très héroïque, mais c'est vraie.", "Ce est n'est pas très héroïque, mais c'est vrai.", "Ce n'est pas très héros, mais c'est vrai."] },
        { speaker: 'them', text: 'La science, mon ami : simple, vraie, et un peu brûlée.', pt: 'A ciência, meu amigo: simples, verdadeira e um pouco queimada.' },
      ],
    },
  ],
}
