import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 47: La Digue. No cars, only bicycles: granite rocks, giant tortoises, honeymooners and slow
// life.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:23'].boss

export const phase47: Phase = {
  id: 'fr:b1:23',
  number: 47,
  cefr: 'B1',
  city: 'La Digue',
  region: 'Seicheles',
  arrival: 'Aqui quase não existe carro. O micro-ônibus fica no porto, ofendido, e a volta à ilha é de bicicleta, na velocidade da tartaruga.',
  senses: [
    s('pédaler', 'verb', {
      definition: 'faire avancer un vélo avec les pieds',
      definitionPt: 'fazer uma bicicleta andar com os pés',
      translationPt: 'pedalar', english: 'to pedal', topics: ['actions', 'sports'],
      examples: [
        x('____, sinon tu tombes !', 'Pédale', 'Pedale, senão você cai!', 'i'),
        x("On a ____ jusqu'à la plage.", 'pédalé', 'A gente pedalou até a praia.', 'pc'),
        x("J'adore ____ sous la pluie.", 'pédaler', 'Adoro pedalar na chuva.', 'inf'),
      ],
      explanation: {
        lead: 'Se virar sem sair do lugar é "pedalar na chucrute".',
        blocks: [
          block('Patinar sem sair do lugar', 'Expressão engraçada.', [
            ['**pédaler** dans la choucroute', 'patinar, não sair do lugar'],
          ]),
        ],
      },
    }),
    s('se garer', 'verb', {
      definition: "mettre son véhicule quelque part et s'arrêter",
      definitionPt: 'pôr o seu veículo em algum lugar e parar',
      translationPt: 'estacionar', english: 'to park', topics: ['actions', 'transport'],
      examples: [
        x('Où peut-on se ____ ?', 'garer', 'Onde a gente pode estacionar?', 'inf'),
        x('Je me suis ____ sous un cocotier. Erreur !', 'garé', 'Estacionei debaixo de um coqueiro. Erro!', 'pc'),
        x("Elle se ____ devant l'école.", 'gare', 'Ela estaciona na frente da escola.'),
      ],
      explanation: {
        lead: 'Em Abidjan você **garait** o ônibus. Com "se", quem estaciona sou eu.',
        blocks: [
          block('Na placa', 'Lembra do nome oficial?', [
            ['**stationnement** gratuit', 'estacionamento grátis'],
          ]),
        ],
      },
    }),
    s('pondre', 'verb', {
      definition: 'faire un œuf, pour un animal',
      definitionPt: 'fazer um ovo, para um animal',
      translationPt: 'botar (ovo), desovar', english: 'to lay', topics: ['actions', 'animals'],
      examples: [
        x('La tortue ____ sur la plage.', 'pond', 'A tartaruga desova na praia.'),
        x('La poule a ____ dans mon panier.', 'pondu', 'A galinha botou um ovo na minha cesta.', 'pc'),
        x('Elle revient toujours ____ ici.', 'pondre', 'Ela sempre volta para desovar aqui.', 'inf'),
      ],
      explanation: {
        lead: 'Na gíria, também se "bota" um relatório ou um texto.',
        blocks: [
          block('Parir um texto', 'Humor de escritório.', [
            ['**pondre** un rapport', 'parir um relatório'],
          ]),
        ],
      },
    }),
    s('pédale', 'noun', {
      definition: "partie du vélo où l'on met le pied",
      definitionPt: 'parte da bicicleta em que se põe o pé',
      translationPt: 'pedal', english: 'pedal', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ gauche fait du bruit.', 'pédale', 'O pedal esquerdo faz barulho.'),
        x("J'ai perdu une ____ !", 'pédale', 'Perdi um pedal!', 'pc'),
        x('Appuie sur la ____ de frein.', 'pédale', 'Pise no pedal do freio.', 'i'),
      ],
      explanation: {
        lead: 'Feminino. "Perder os pedais" é se atrapalhar todo.',
        blocks: [
          block('Atrapalhar-se', 'Sem bicicleta.', [
            ['perdre les **pédales**', 'perder o controle, se atrapalhar'],
          ]),
        ],
      },
    }),
    s('guidon', 'noun', {
      definition: "partie du vélo qu'on tient avec les mains",
      definitionPt: 'parte da bicicleta que se segura com as mãos',
      translationPt: 'guidom', english: 'handlebar', gender: 'm', topics: ['transport'],
      examples: [
        x('Tiens bien le ____ !', 'guidon', 'Segure bem o guidom!', 'i'),
        x('Un oiseau dort sur mon ____.', 'guidon', 'Um passarinho dorme no meu guidom.'),
        x('Les ____ sont trop hauts.', 'guidons', 'Os guidons são altos demais.'),
      ],
      explanation: {
        lead: 'De **guider**, "guiar". No carro, é **le volant**.',
        blocks: [
          block('Bicicleta ou carro', 'Dois jeitos de guiar.', [
            ['le **volant**', 'o volante'],
          ]),
        ],
      },
    }),
    s('roue', 'noun', {
      definition: 'cercle qui tourne et fait avancer un véhicule',
      definitionPt: 'círculo que gira e faz um veículo andar',
      translationPt: 'roda', english: 'wheel', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ avant est tordue.', 'roue', 'A roda da frente está torta.'),
        x("Un vélo à trois ____, c'est plus sûr !", 'roues', 'Uma bicicleta de três rodas é mais segura!'),
        x('La ____ tourne, mon ami.', 'roue', 'A roda gira, meu amigo.'),
      ],
      explanation: {
        lead: 'Rueda, roda, **roue**: soa "ru". Não confunda com **rue**, "rü".',
        blocks: [
          block('Roue ou rue', 'A boca muda.', [
            ['la **roue**', 'a roda', 'la ʁu'],
            ['la **rue**', 'a rua', 'la ʁy'],
          ]),
        ],
      },
    }),
    s('pneu', 'noun', {
      definition: 'partie en caoutchouc autour de la roue',
      definitionPt: 'parte de borracha em volta da roda',
      translationPt: 'pneu', english: 'tire', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ est complètement à plat.', 'pneu', 'O pneu está completamente vazio.'),
        x('Tu as un ____ de rechange ?', 'pneu', 'Você tem um pneu reserva?'),
        x('Gonfle les ____ avant de partir.', 'pneus', 'Encha os pneus antes de sair.', 'i'),
      ],
      explanation: {
        lead: 'Diga o "p": "pnö". Plural **pneus**, com "s".',
        blocks: [
          block('Estepe', 'A roda de socorro.', [
            ['la roue de **secours**', 'o estepe'],
          ]),
        ],
      },
    }),
    s('frein', 'noun', {
      definition: "partie qui sert à ralentir et à s'arrêter",
      definitionPt: 'parte que serve para diminuir a velocidade e parar',
      translationPt: 'freio', english: 'brake', gender: 'm', topics: ['transport'],
      examples: [
        x('Mes ____ crient plus fort que moi.', 'freins', 'Os meus freios gritam mais alto que eu.'),
        x('Le ____ arrière ne marche pas.', 'frein', 'O freio de trás não funciona.'),
        x('Serre le ____ !', 'frein', 'Aperte o freio!', 'i'),
      ],
      explanation: {
        lead: 'De **freiner**. Sem limites é "sem freio".',
        blocks: [
          block('A mil', 'Expressão de motorista.', [
            ['à fond, sans **frein**', 'a toda, sem freio'],
          ]),
        ],
      },
    }),
    s('sonnette', 'noun', {
      definition: 'petit objet qui sonne, sur un vélo ou une porte',
      definitionPt: 'objetinho que toca, numa bicicleta ou porta',
      translationPt: 'campainha', english: 'bell', gender: 'f', topics: ['transport', 'home'],
      examples: [
        x("Un coup de ____, et la tortue s'écarte... en une heure.", 'sonnette', 'Um toque de campainha, e a tartaruga sai da frente... em uma hora.'),
        x('La ____ de la porte est cassée.', 'sonnette', 'A campainha da porta está quebrada.'),
        x('Les ____ remplacent les klaxons.', 'sonnettes', 'As campainhas substituem as buzinas.'),
      ],
      explanation: {
        lead: 'Do verbo **sonner**. **Un serpent à sonnette** é a cascavel.',
        blocks: [
          block('Cascavel', 'Campainha perigosa.', [
            ['un serpent à **sonnette**', 'uma cascavel'],
          ]),
        ],
      },
    }),
    s('bicyclette', 'noun', {
      definition: 'autre nom du vélo',
      definitionPt: 'outro nome da bicicleta',
      translationPt: 'bicicleta', english: 'bicycle', gender: 'f', topics: ['transport'],
      synonyms: { vélo: 'bicicleta' },
      examples: [
        x('Hortense a la même ____ depuis 1974.', 'bicyclette', 'A Hortense tem a mesma bicicleta desde 1974.'),
        x("On fait le tour de l'île à ____.", 'bicyclette', 'A gente dá a volta na ilha de bicicleta.'),
        x('Des ____ de toutes les couleurs.', 'bicyclettes', 'Bicicletas de todas as cores.'),
      ],
      explanation: {
        lead: 'Mais antiga e poética. No dia a dia, **le vélo**.',
        blocks: [
          block('A canção', 'Yves Montand, 1968.', [
            ['« À **bicyclette** »', '"De bicicleta"'],
          ]),
        ],
      },
    }),
    s('pompe', 'noun', {
      definition: "appareil pour faire entrer de l'air ou sortir de l'eau",
      definitionPt: 'aparelho para pôr ar ou tirar água',
      translationPt: 'bomba (de ar, de água)', english: 'pump', gender: 'f', topics: ['transport'],
      examples: [
        x("Passe-moi la ____, s'il te plaît.", 'pompe', 'Me passe a bomba, por favor.', 'i'),
        x("La ____ du village donne de l'eau douce.", 'pompe', 'A bomba do vilarejo dá água doce.'),
        x('Les ____ à essence sont fermées.', 'pompes', 'As bombas de gasolina estão fechadas.'),
      ],
      explanation: {
        lead: 'Na gíria, **des pompes** são sapatos ou flexões.',
        blocks: [
          block('Na academia', 'Flexões de braço.', [
            ['faire des **pompes**', 'fazer flexões'],
          ]),
        ],
      },
    }),
    s('carapace', 'noun', {
      definition: 'maison dure que la tortue porte sur son dos',
      definitionPt: 'casa dura que a tartaruga leva nas costas',
      translationPt: 'casco, carapaça', english: 'shell', gender: 'f', topics: ['animals'],
      examples: [
        x('Sa ____ a cent ans.', 'carapace', 'O casco dela tem cem anos.'),
        x('Elle rentre la tête dans sa ____.', 'carapace', 'Ela enfia a cabeça no casco.'),
        x('Les ____ sentent tout, même une main.', 'carapaces', 'Os cascos sentem tudo, até uma mão.'),
      ],
      explanation: {
        lead: 'A concha da praia é outra: **un coquillage**.',
        blocks: [
          block('Três conchas', 'Tartaruga, praia, ovo.', [
            ['un **coquillage**', 'uma concha'],
          ]),
        ],
      },
    }),
    s('granit', 'noun', {
      definition: 'roche très dure avec de petits points',
      definitionPt: 'rocha muito dura com pontinhos',
      translationPt: 'granito', english: 'granite', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ devient rose au soleil.', 'granit', 'O granito fica cor-de-rosa no sol.'),
        x('Ces rochers de ____ ressemblent à des éléphants.', 'granit', 'Estas rochas de granito parecem elefantes.'),
        x('Une table en ____ pèse une tonne.', 'granit', 'Uma mesa de granito pesa uma tonelada.'),
      ],
      explanation: {
        lead: 'Escreve-se também **granite**. Nas duas, o "t" se ouve.',
        blocks: [
          block('Coração duro', 'Quase de pedra.', [
            ['un cœur de **granit**', 'um coração de pedra'],
          ]),
        ],
      },
    }),
    s('bloc', 'noun', {
      definition: "gros morceau d'une matière dure",
      definitionPt: 'pedaço grande de uma matéria dura',
      translationPt: 'bloco', english: 'block', gender: 'm', topics: ['nature'],
      examples: [
        x('La mer sculpte ces ____.', 'blocs', 'O mar esculpe estes blocos.'),
        x('Un ____ de glace fond dans le seau.', 'bloc', 'Um bloco de gelo derrete no balde.'),
        x("J'écris tout dans mon ____-notes.", 'bloc', 'Escrevo tudo no meu bloco de notas.'),
      ],
      explanation: {
        lead: 'Bloco de notas: **bloc-notes**. O de Carnaval não existe lá!',
        blocks: [
          block('Em bloco', 'Tudo ou nada.', [
            ['refuser en **bloc**', 'recusar tudo de uma vez'],
          ]),
        ],
      },
    }),
    s('location', 'noun', {
      definition: 'action de louer',
      definitionPt: 'ação de alugar',
      translationPt: 'aluguel, locação', english: 'rental', gender: 'f', topics: ['transport', 'money'],
      examples: [
        x('La ____ coûte dix euros par jour.', 'location', 'O aluguel custa dez euros por dia.'),
        x('Où est la ____ de vélos ?', 'location', 'Onde fica o aluguel de bicicletas?'),
        x('Les ____ sont complètes en août.', 'locations', 'As casas de aluguel estão lotadas em agosto.'),
      ],
      explanation: {
        lead: 'Falso amigo do inglês: *location* é "lugar"; aqui, é aluguel.',
        blocks: [
          block('Aluguel do mês', 'Lembra?', [
            ['le **loyer**', 'o aluguel (o valor mensal)'],
          ]),
        ],
      },
    }),
    s('virage', 'noun', {
      definition: 'endroit où la route tourne',
      definitionPt: 'lugar onde a estrada vira',
      translationPt: 'curva', english: 'bend', gender: 'm', topics: ['transport'],
      examples: [
        x('Attention, ____ et tortue !', 'virage', 'Cuidado, curva e tartaruga!'),
        x('Il a pris le ____ trop vite.', 'virage', 'Ele fez a curva rápido demais.', 'pc'),
        x("Après trois ____, c'est la plage.", 'virages', 'Depois de três curvas, é a praia.'),
      ],
      explanation: {
        lead: 'De **virer**. Curva de corpo ou de gráfico é **une courbe**.',
        blocks: [
          block('Curva no papel', 'Outra palavra.', [
            ['une **courbe**', 'uma curva (de gráfico)'],
          ]),
        ],
      },
    }),
    s('descente', 'noun', {
      definition: 'chemin qui va vers le bas',
      definitionPt: 'caminho que vai para baixo',
      translationPt: 'descida', english: 'descent', gender: 'f', topics: ['transport'],
      antonym: ['montée', 'subida'],
      examples: [
        x('Enfin une ____ !', 'descente', 'Até que enfim, uma descida!'),
        x('La ____ est rapide, serre les freins.', 'descente', 'A descida é rápida, aperte os freios.'),
        x('Je préfère les ____.', 'descentes', 'Prefiro as descidas.'),
      ],
      explanation: {
        lead: 'Quem bebe muito "tem uma bela descida".',
        blocks: [
          block('Bom de copo', 'Humor de bar.', [
            ['quelle **descente** !', 'como bebe!'],
          ]),
        ],
      },
    }),
    s('montée', 'noun', {
      definition: 'chemin qui va vers le haut',
      definitionPt: 'caminho que vai para cima',
      translationPt: 'subida', english: 'climb', gender: 'f', topics: ['transport'],
      antonym: ['descente', 'descida'],
      examples: [
        x('Cette ____ ne finit jamais.', 'montée', 'Esta subida nunca acaba.'),
        x('On pousse le vélo dans la ____.', 'montée', 'A gente empurra a bicicleta na subida.'),
        x('Les ____ font de belles jambes.', 'montées', 'As subidas deixam as pernas bonitas.'),
      ],
      explanation: {
        lead: 'Na estrada, ladeira é **une côte**. **Montée** é o ato de subir.',
        blocks: [
          block('Ladeira', 'A palavra do ciclista.', [
            ['une **côte** très raide', 'uma ladeira muito íngreme'],
          ]),
        ],
      },
    }),
    s('crever', 'verb', {
      definition: 'avoir un trou dans un pneu ; aussi, mourir, en français parlé',
      definitionPt: 'ter um furo no pneu; também, morrer, no francês falado',
      translationPt: 'furar, morrer (gíria)', english: 'to get a flat', topics: ['actions', 'transport'],
      examples: [
        x('On a ____ au premier virage !', 'crevé', 'O pneu furou na primeira curva!', 'pc'),
        x('Je ____ de chaud !', 'crève', 'Estou morrendo de calor!'),
        x('Ces épines vont ____ tes pneus.', 'crever', 'Estes espinhos vão furar os seus pneus.', 'inf'),
      ],
      explanation: {
        lead: 'Pneu, planta e gente cansada. Com gente, é forte: só entre amigos.',
        blocks: [
          block('Furou!', 'O socorro.', [
            ["j'ai un pneu **crevé**", 'estou com um pneu furado'],
          ]),
        ],
      },
    }),
    s('regonfler', 'verb', {
      definition: "remettre de l'air dans quelque chose",
      definitionPt: 'pôr ar de novo em algo',
      translationPt: 'encher de novo', english: 'to pump up', topics: ['actions', 'transport'],
      examples: [
        x('Je ____ le pneu tous les matins.', 'regonfle', 'Encho o pneu toda manhã.'),
        x('Il a ____ le ballon.', 'regonflé', 'Ele encheu a bola de novo.', 'pc'),
        x('On peut ____ ici ?', 'regonfler', 'Dá para encher aqui?', 'inf'),
      ],
      explanation: {
        lead: 'Também a moral: **regonfler le moral**, "levantar o ânimo".',
        blocks: [
          block('Ânimo', 'Bomba de alegria.', [
            ['ça me **regonfle** le moral', 'isso me levanta o astral'],
          ]),
        ],
      },
    }),
    s('âgé', 'adjective', {
      definition: "qui a beaucoup d'années",
      definitionPt: 'que tem muitos anos',
      translationPt: 'idoso', english: 'elderly', topics: ['descriptions', 'time'],
      antonym: ['jeune', 'jovem'],
      examples: [
        x('La tortue la plus ____ a cent vingt ans.', 'âgée', 'A tartaruga mais idosa tem cento e vinte anos.'),
        x('Un homme ____ vend des cocos.', 'âgé', 'Um homem idoso vende cocos.'),
        x('Les personnes ____ dansent mieux que nous.', 'âgées', 'Os idosos dançam melhor que nós.'),
      ],
      explanation: {
        lead: 'Mais educado que **vieux**. **Âgé de** diz a idade: **âgé de dix ans**.',
        blocks: [
          block('Com respeito', 'No metrô.', [
            ['les personnes **âgées**', 'os idosos'],
          ]),
        ],
      },
    }),
    s('patient', 'adjective', {
      definition: "qui sait attendre sans s'énerver",
      definitionPt: 'que sabe esperar sem se irritar',
      translationPt: 'paciente', english: 'patient', topics: ['descriptions', 'feelings'],
      antonym: ['impatient', 'impaciente'],
      examples: [
        x('Sois ____, elle traverse.', 'patient', 'Seja paciente, ela está atravessando.', 'i'),
        x('Hortense est la femme la plus ____ du monde.', 'patiente', 'A Hortense é a mulher mais paciente do mundo.'),
        x('Des amis ____ corrigent mon accent.', 'patients', 'Amigos pacientes corrigem o meu sotaque.'),
      ],
      explanation: {
        lead: 'Diga "pa-siã": o "ti" soa "si". Também é o doente do médico.',
        blocks: [
          block('No consultório', 'O nome.', [
            ['les **patients** du docteur', 'os pacientes do doutor'],
          ]),
        ],
      },
    }),
    s('lisse', 'adjective', {
      definition: 'sans trous ni plis, doux au toucher',
      definitionPt: 'sem buracos nem dobras, macio ao toque',
      translationPt: 'liso', english: 'smooth', topics: ['descriptions'],
      antonym: ['rugueux', 'áspero'],
      examples: [
        x('Le rocher est ____ comme un œuf.', 'lisse', 'A rocha é lisa como um ovo.'),
        x('Elle a les cheveux ____.', 'lisses', 'Ela tem o cabelo liso.'),
        x('La mer est ____ ce matin.', 'lisse', 'O mar está liso hoje de manhã.'),
      ],
      explanation: {
        lead: 'Sem dinheiro não é "liso": é **fauché**.',
        blocks: [
          block('Liso de grana', 'Lembra da gíria?', [
            ['je suis **fauché**', 'estou liso, sem dinheiro'],
          ]),
        ],
      },
    }),
    s('poli', 'adjective', {
      definition: 'qui dit bonjour et merci ; aussi, rendu brillant',
      definitionPt: 'que diz bom dia e obrigado; também, que ficou brilhante',
      translationPt: 'educado, polido', english: 'polite', topics: ['descriptions', 'people'],
      examples: [
        x('Sois ____ avec la tortue.', 'poli', 'Seja educado com a tartaruga.', 'i'),
        x("C'est une pierre ____ par la mer.", 'polie', 'É uma pedra polida pelo mar.'),
        x('Des enfants ____, ça existe !', 'polis', 'Crianças educadas existem!'),
      ],
      explanation: {
        lead: 'Do gesto à pedra. O nome é **la politesse**.',
        blocks: [
          block('O contrário', 'Bronca fina.', [
            ['quel **malpoli** !', 'que mal-educado!'],
          ]),
        ],
      },
    }),
    s('coco', 'noun', {
      definition: 'gros fruit dur du cocotier, avec du lait dedans',
      definitionPt: 'fruta grande e dura do coqueiro, com leite dentro',
      translationPt: 'coco', english: 'coconut', gender: 'm', topics: ['food'],
      examples: [
        x("Un ____ bien frais, s'il vous plaît.", 'coco', 'Um coco bem gelado, por favor.'),
        x('Le ____ est tombé à côté de moi !', 'coco', 'O coco caiu do meu lado!', 'pc'),
        x('Ces ____ pèsent deux kilos.', 'cocos', 'Estes cocos pesam dois quilos.'),
      ],
      explanation: {
        lead: 'Inteiro: **noix de coco**, "noz de coco". Mon **coco**, "meu querido".',
        blocks: [
          block('Carinho', 'Para criança e galinha.', [
            ['ça va, mon **coco** ?', 'tudo bem, meu fofo?'],
          ]),
        ],
      },
    }),
    s('cocotier', 'noun', {
      definition: 'grand arbre des plages tropicales',
      definitionPt: 'árvore alta das praias tropicais',
      translationPt: 'coqueiro', english: 'coconut tree', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ penche vers la mer.', 'cocotier', 'O coqueiro se inclina para o mar.'),
        x('Ne te gare jamais sous un ____.', 'cocotier', 'Nunca estacione debaixo de um coqueiro.', 'i'),
        x("Les ____ donnent peu d'ombre.", 'cocotiers', 'Os coqueiros dão pouca sombra.'),
      ],
      explanation: {
        lead: 'Fruta + **-ier** = árvore: **pommier**, **bananier**, **cocotier**.',
        blocks: [
          block('Fruta e pé', 'Regra pronta.', [
            ['la pomme, le pomm**ier**', 'a maçã, a macieira'],
          ]),
        ],
      },
    }),
    s('glacière', 'noun', {
      definition: 'boîte qui garde les boissons froides',
      definitionPt: 'caixa que mantém as bebidas geladas',
      translationPt: 'caixa térmica, isopor', english: 'cooler', gender: 'f', topics: ['home', 'food'],
      examples: [
        x('La ____ pèse plus lourd que moi.', 'glacière', 'A caixa térmica pesa mais que eu.'),
        x('Il reste du jus dans la ____.', 'glacière', 'Ainda tem suco no isopor.'),
        x("Mets les ____ à l'ombre.", 'glacières', 'Ponha as caixas térmicas na sombra.', 'i'),
      ],
      explanation: {
        lead: 'De **glace**, "gelo". A do Polo Sul é **un glacier**.',
        blocks: [
          block('Isopor ou geleira', 'Uma letra e um gênero.', [
            ['une **glacière**', 'uma caixa térmica'],
            ['un **glacier**', 'uma geleira, um sorveteiro'],
          ]),
        ],
      },
    }),
    s('pique-nique', 'noun', {
      definition: 'repas dehors, assis par terre',
      definitionPt: 'refeição ao ar livre, sentado no chão',
      translationPt: 'piquenique', english: 'picnic', gender: 'm', topics: ['food', 'hobbies'],
      examples: [
        x('Le ____ est prêt !', 'pique-nique', 'O piquenique está pronto!'),
        x('Des crabes ont attaqué notre ____.', 'pique-nique', 'Caranguejos atacaram o nosso piquenique.', 'pc'),
        x('On fait des ____ tous les dimanches.', 'pique-niques', 'A gente faz piqueniques todo domingo.'),
      ],
      explanation: {
        lead: 'A palavra nasceu na França: **piquer** (beliscar) + **nique** (coisinha).',
        blocks: [
          block('Palavras que viajaram', 'Do francês para nós.', [
            ['un **buffet**, un **menu**', 'um bufê, um menu'],
          ]),
        ],
      },
    }),
    s('balade', 'noun', {
      definition: 'promenade tranquille, pour le plaisir',
      definitionPt: 'passeio tranquilo, por prazer',
      translationPt: 'passeio, volta', english: 'stroll', gender: 'f', topics: ['hobbies'],
      synonyms: { promenade: 'passeio' },
      examples: [
        x('On fait une ____ à vélo ?', 'balade', 'Vamos dar uma volta de bicicleta?'),
        x('Quelle belle ____ !', 'balade', 'Que belo passeio!'),
        x('Ses ____ durent toute la journée.', 'balades', 'Os passeios dela duram o dia inteiro.'),
      ],
      explanation: {
        lead: 'Um "l": **balade** (passeio); dois: **ballade** (canção lenta). Soam iguais.',
        blocks: [
          block('Um "l" ou dois', 'Andar ou cantar.', [
            ['une **balade**', 'um passeio'],
            ['une **ballade**', 'uma balada (canção)'],
          ]),
        ],
      },
    }),
    s('flâner', 'verb', {
      definition: 'marcher lentement, sans but, pour le plaisir',
      definitionPt: 'andar devagar, sem rumo, por prazer',
      translationPt: 'passear à toa, flanar', english: 'to stroll', topics: ['actions', 'hobbies'],
      antonym: ['se dépêcher', 'apressar-se'],
      examples: [
        x('On ____ entre les rochers.', 'flâne', 'A gente passeia à toa entre as rochas.'),
        x("J'ai ____ toute la matinée.", 'flâné', 'Flanei a manhã inteira.', 'pc'),
        x("J'aime ____ sans montre.", 'flâner', 'Gosto de andar à toa sem relógio.', 'inf'),
      ],
      explanation: {
        lead: 'A arte parisiense de andar sem chegar. Quem faz: **un flâneur**.',
        blocks: [
          block('O artista', 'Baudelaire era um.', [
            ['un **flâneur**', 'um andarilho por prazer'],
          ]),
        ],
      },
    }),
    s('détendre', 'verb', {
      definition: 'rendre moins serré ou moins nerveux',
      definitionPt: 'deixar menos apertado ou menos nervoso',
      translationPt: 'relaxar', english: 'to relax', topics: ['actions', 'feelings'],
      antonym: ['tendre', 'esticar'],
      examples: [
        x('____-toi, on est en vacances !', 'Détends', 'Relaxe, estamos de férias!', 'i'),
        x('La mer me ____.', 'détend', 'O mar me relaxa.'),
        x('Un bain va te ____.', 'détendre', 'Um banho vai relaxar você.', 'inf'),
      ],
      explanation: {
        lead: 'Como **vendre**: **je me détends**, **je me suis détendu**. Lembra de **la détente**?',
        blocks: [
          block('Relaxado', 'O estado.', [
            ['je suis **détendu**', 'estou relaxado'],
          ]),
        ],
      },
    }),
    s('tranquillité', 'noun', {
      definition: 'calme, absence de bruit et de problèmes',
      definitionPt: 'calma, ausência de barulho e de problemas',
      translationPt: 'tranquilidade', english: 'peace and quiet', gender: 'f', topics: ['feelings'],
      antonym: ['agitation', 'agitação'],
      examples: [
        x("Ici, la ____ n'a pas de prix.", 'tranquillité', 'Aqui, a tranquilidade não tem preço.'),
        x('Un coq trouble notre ____.', 'tranquillité', 'Um galo perturba a nossa tranquilidade.'),
        x('Elle aime sa ____.', 'tranquillité', 'Ela gosta da sua tranquilidade.'),
      ],
      explanation: {
        lead: 'Aqui o "-ill-" soa "il": "trã-ki-li-tê". Como em **ville** e **mille**.',
        blocks: [
          block('"-ill-" que soa "il"', 'São três famílias.', [
            ['tranqu**ille**, v**ille**, m**ille**', 'tranquilo, cidade, mil'],
          ]),
        ],
      },
    }),
    s('lune de miel', 'noun', {
      definition: 'voyage après le mariage',
      definitionPt: 'viagem depois do casamento',
      translationPt: 'lua de mel', english: 'honeymoon', gender: 'f', topics: ['feelings', 'transport'],
      examples: [
        x('Ils sont en ____.', 'lune de miel', 'Eles estão em lua de mel.'),
        x('Notre ____ a commencé sous la pluie.', 'lune de miel', 'A nossa lua de mel começou debaixo de chuva.', 'pc'),
        x('Trente ans, et toujours en ____ !', 'lune de miel', 'Trinta anos, e ainda em lua de mel!'),
      ],
      explanation: {
        lead: 'Palavra por palavra, igual: **lune** + **de** + **miel**.',
        blocks: [
          block('Pombinhos', 'Olhe-os na praia.', [
            ['les **amoureux**', 'os namorados, os pombinhos'],
          ]),
        ],
      },
    }),
    s('fiancé', 'noun', {
      definition: 'homme qui a promis de se marier',
      definitionPt: 'homem que prometeu se casar',
      translationPt: 'noivo', english: 'fiancé', gender: 'm', topics: ['people', 'feelings'],
      examples: [
        x('Mon ____ a peur des tortues.', 'fiancé', 'O meu noivo tem medo de tartarugas.'),
        x('Sa ____ pédale plus vite que lui.', 'fiancée', 'A noiva dele pedala mais rápido que ele.'),
        x('Les ____ ont perdu les bagues !', 'fiancés', 'Os noivos perderam as alianças!', 'pc'),
      ],
      explanation: {
        lead: 'Só até o altar: no dia do casamento, são **le marié** e **la mariée**.',
        blocks: [
          block('Noivos em dois tempos', 'Antes e no dia.', [
            ['la **fiancée**', 'a noiva (antes)'],
            ['la **mariée**', 'a noiva (no dia)'],
          ]),
        ],
      },
    }),
    s('rencontre', 'noun', {
      definition: "fait de voir quelqu'un, par hasard ou pour la première fois",
      definitionPt: 'fato de ver alguém, por acaso ou pela primeira vez',
      translationPt: 'encontro', english: 'encounter', gender: 'f', topics: ['people'],
      examples: [
        x('Quelle ____ incroyable !', 'rencontre', 'Que encontro incrível!'),
        x('Notre ____ date de 1980.', 'rencontre', 'O nosso encontro é de 1980.'),
        x("J'aime les ____ de voyage.", 'rencontres', 'Gosto dos encontros de viagem.'),
      ],
      explanation: {
        lead: 'Por acaso: **une rencontre**. Marcado: **un rendez-vous**.',
        blocks: [
          block('Marcado ou por acaso', 'Na agenda ou no destino.', [
            ['un **rendez-vous**', 'um encontro marcado'],
          ]),
        ],
      },
    }),
    s('épouser', 'verb', {
      definition: "se marier avec quelqu'un",
      definitionPt: 'casar-se com alguém',
      translationPt: 'casar com', english: 'to marry', topics: ['actions', 'people'],
      antonym: ['divorcer', 'divorciar-se'],
      examples: [
        x("Tu veux m'____ ?", 'épouser', 'Quer casar comigo?', 'inf'),
        x('Elle a ____ son voisin.', 'épousé', 'Ela se casou com o vizinho.', 'pc'),
        x('Il ____ sa belle demain.', 'épouse', 'Ele se casa com a sua amada amanhã.'),
      ],
      explanation: {
        lead: 'Sem "com": **épouser quelqu\'un**; mas **se marier avec quelqu\'un**.',
        blocks: [
          block('Com ou sem "avec"', 'Dois verbos.', [
            ['je me marie **avec** toi', 'caso com você'],
            ["je t'**épouse**", 'caso com você'],
          ]),
        ],
      },
    }),
    s('romantique', 'adjective', {
      definition: "qui parle d'amour et fait rêver",
      definitionPt: 'que fala de amor e faz sonhar',
      translationPt: 'romântico', english: 'romantic', topics: ['feelings', 'descriptions'],
      examples: [
        x('Un coucher de soleil ____.', 'romantique', 'Um pôr do sol romântico.'),
        x('Mon mari est ____ une fois par an.', 'romantique', 'O meu marido é romântico uma vez por ano.'),
        x('Ces dîners ____ attirent les moustiques.', 'romantiques', 'Estes jantares românticos atraem mosquitos.'),
      ],
      explanation: {
        lead: '**-ique** serve aos dois gêneros. **Un romantique** é também a pessoa.',
        blocks: [
          block('Incurável', 'Tem em toda turma.', [
            ['un **romantique** incurable', 'um romântico incurável'],
          ]),
        ],
      },
    }),
    s('inoubliable', 'adjective', {
      definition: "qu'on gardera toujours en mémoire",
      definitionPt: 'que ficará para sempre na memória',
      translationPt: 'inesquecível', english: 'unforgettable', topics: ['descriptions', 'feelings'],
      examples: [
        x("C'était un voyage ____.", 'inoubliable', 'Foi uma viagem inesquecível.', 'im'),
        x('Une chute ____, surtout pour mon genou.', 'inoubliable', 'Uma queda inesquecível, sobretudo para o meu joelho.'),
        x('Merci pour ces jours ____.', 'inoubliables', 'Obrigado por estes dias inesquecíveis.'),
      ],
      explanation: {
        lead: '**in** + **oublier** + **able**: três peças, uma palavra.',
        blocks: [
          block('Montando palavras', '"In-" + verbo + "-able".', [
            ['in**croy**able, im**mange**able', 'incrível, impossível de comer'],
          ]),
        ],
      },
    }),
    s('mardi', 'noun', {
      definition: 'jour entre lundi et mercredi',
      definitionPt: 'dia entre segunda e quarta',
      translationPt: 'terça-feira', english: 'Tuesday', gender: 'm', topics: ['time'],
      examples: [
        x("____, on fait le tour de l'île.", 'Mardi', 'Na terça, a gente dá a volta na ilha.'),
        x('Le ____, le bateau ne vient pas.', 'mardi', 'Às terças, o barco não vem.'),
        x('À ____ !', 'mardi', 'Até terça!'),
      ],
      explanation: {
        lead: 'Sem "feira" nem número: é o dia de Marte.',
        blocks: [
          block('Terça-feira gorda', 'Carnaval.', [
            ['**Mardi** gras', 'terça-feira de Carnaval'],
          ]),
        ],
      },
    }),
    s('mercredi', 'noun', {
      definition: 'jour entre mardi et jeudi',
      definitionPt: 'dia entre terça e quinta',
      translationPt: 'quarta-feira', english: 'Wednesday', gender: 'm', topics: ['time'],
      examples: [
        x('Le bateau revient ____.', 'mercredi', 'O barco volta quarta-feira.'),
        x('Le ____, les enfants jouent.', 'mercredi', 'Às quartas, as crianças brincam.'),
        x("On s'est rencontrés un ____.", 'mercredi', 'A gente se conheceu numa quarta.', 'pc'),
      ],
      explanation: {
        lead: 'Dia de Mercúrio. E um disfarce educado para um palavrão famoso!',
        blocks: [
          block('Droga!', 'Versão para crianças.', [
            ['**mercredi** !', 'ora bolas!'],
          ]),
        ],
      },
    }),
    s('jeudi', 'noun', {
      definition: 'jour entre mercredi et vendredi',
      definitionPt: 'dia entre quarta e sexta',
      translationPt: 'quinta-feira', english: 'Thursday', gender: 'm', topics: ['time'],
      examples: [
        x('____ soir, il y a un concert.', 'Jeudi', 'Quinta à noite, tem um show.'),
        x('Il travaille du lundi au ____.', 'jeudi', 'Ele trabalha de segunda a quinta.'),
        x("Le ____, c'est poisson grillé.", 'jeudi', 'Quinta é dia de peixe grelhado.'),
      ],
      explanation: {
        lead: 'Dia de Júpiter. Nunca? "Na semana das quatro quintas-feiras"!',
        blocks: [
          block('Dia de São Nunca', 'Versão francesa.', [
            ['la semaine des quatre **jeudis**', 'no dia de São Nunca'],
          ]),
        ],
      },
    }),
    s('vendredi', 'noun', {
      definition: 'jour entre jeudi et samedi',
      definitionPt: 'dia entre quinta e sábado',
      translationPt: 'sexta-feira', english: 'Friday', gender: 'm', topics: ['time'],
      examples: [
        x('Enfin ____ !', 'vendredi', 'Até que enfim, sexta!'),
        x('On se marie ____.', 'vendredi', 'A gente se casa na sexta.'),
        x('Le ____, il ferme plus tôt.', 'vendredi', 'Às sextas, ele fecha mais cedo.'),
      ],
      explanation: {
        lead: 'Dia de Vênus. E o amigo de Robinson Crusoé, também em português.',
        blocks: [
          block('Azar ou sorte', 'Os franceses jogam na loteria.', [
            ['**vendredi** treize', 'sexta-feira treze'],
          ]),
        ],
      },
    }),
    s('midi', 'noun', {
      definition: 'douze heures, au milieu de la journée',
      definitionPt: 'doze horas, no meio do dia',
      translationPt: 'meio-dia', english: 'noon', gender: 'm', topics: ['time'],
      antonym: ['minuit', 'meia-noite'],
      examples: [
        x('On mange à ____ pile.', 'midi', 'A gente come ao meio-dia em ponto.'),
        x("Il est ____, cherchons de l'ombre.", 'midi', 'É meio-dia, vamos procurar sombra.'),
        x('À ____, la plage est vide.', 'midi', 'Ao meio-dia, a praia fica vazia.'),
      ],
      explanation: {
        lead: '**Le Midi**, com maiúscula, é o sul da França.',
        blocks: [
          block('O Sul', 'Onde o sol bate.', [
            ["l'accent du **Midi**", 'o sotaque do sul da França'],
          ]),
        ],
      },
    }),
    s('relation', 'noun', {
      definition: 'lien entre des personnes ou des choses',
      definitionPt: 'ligação entre pessoas ou coisas',
      translationPt: 'relação, relacionamento', english: 'relationship', gender: 'f', topics: ['people'],
      examples: [
        x('Une ____, ça se cultive.', 'relation', 'Um relacionamento se cultiva.'),
        x('Ils ont une bonne ____.', 'relation', 'Eles têm uma boa relação.'),
        x('Elle a des ____ au port.', 'relations', 'Ela tem contatos no porto.'),
      ],
      explanation: {
        lead: 'No plural, também são os contatos: gente influente.',
        blocks: [
          block('Pistolão', 'Quem conhece alguém.', [
            ['avoir des **relations**', 'ter contatos'],
          ]),
        ],
      },
    }),
    s('passion', 'noun', {
      definition: "amour très fort pour quelqu'un ou quelque chose",
      definitionPt: 'amor muito forte por alguém ou algo',
      translationPt: 'paixão', english: 'passion', gender: 'f', topics: ['feelings', 'hobbies'],
      examples: [
        x("Le vélo, c'est sa ____.", 'passion', 'A bicicleta é a paixão dela.'),
        x('Il parle de cocos avec ____.', 'passion', 'Ele fala de cocos com paixão.'),
        x("J'ai deux ____ : dormir et manger.", 'passions', 'Tenho duas paixões: dormir e comer.'),
      ],
      explanation: {
        lead: 'E o maracujá é **le fruit de la passion**!',
        blocks: [
          block('Maracujá', 'Direto do Brasil.', [
            ['un jus de fruit de la **passion**', 'um suco de maracujá'],
          ]),
        ],
      },
    }),
    s('époux', 'noun', {
      definition: 'mari, en langue officielle',
      definitionPt: 'marido, na linguagem oficial',
      translationPt: 'esposo', english: 'husband, spouse', gender: 'm', topics: ['people', 'family'],
      synonyms: { mari: 'marido' },
      examples: [
        x('Son ____ porte la glacière.', 'époux', 'O esposo dela carrega a caixa térmica.'),
        x('Les jeunes ____ dansent sur le sable.', 'époux', 'Os recém-casados dançam na areia.'),
        x("Mon ____ ronfle, c'est officiel.", 'époux', 'O meu esposo ronca, é oficial.'),
      ],
      explanation: {
        lead: 'Feminino **épouse**. No dia a dia, **mari** e **femme**.',
        blocks: [
          block('No cartório ou em casa', 'Escolha o tom.', [
            ['mon **mari**, ma **femme**', 'o meu marido, a minha mulher'],
          ]),
        ],
      },
    }),
    s('fatiguer', 'verb', {
      definition: 'faire perdre des forces',
      definitionPt: 'fazer perder forças',
      translationPt: 'cansar', english: 'to tire', topics: ['actions', 'home'],
      antonym: ['reposer', 'descansar'],
      examples: [
        x('Cette montée me ____ !', 'fatigue', 'Esta subida me cansa!'),
        x("Le voyage l'a ____.", 'fatiguée', 'A viagem a cansou.', 'pc'),
        x('Tu vas te ____ pour rien.', 'fatiguer', 'Você vai se cansar à toa.', 'inf'),
      ],
      explanation: {
        lead: 'Pessoa chata também: **tu me fatigues !**',
        blocks: [
          block('Você me cansa!', 'De irmão para irmão.', [
            ['tu me **fatigues** !', 'você me cansa!'],
          ]),
        ],
      },
    }),
    s('récupérer', 'verb', {
      definition: 'reprendre ses forces, ou une chose perdue',
      definitionPt: 'retomar as forças, ou uma coisa perdida',
      translationPt: 'recuperar-se, pegar de volta', english: 'to recover', topics: ['actions', 'home'],
      examples: [
        x('Il faut deux jours pour ____.', 'récupérer', 'São necessários dois dias para se recuperar.', 'inf'),
        x("J'ai ____ mon chapeau dans l'arbre.", 'récupéré', 'Peguei o meu chapéu de volta na árvore.', 'pc'),
        x('Je ____ les vélos à cinq heures.', 'récupère', 'Pego as bicicletas às cinco.'),
      ],
      explanation: {
        lead: 'Muda o acento: **je récupère**, **nous récupérons**. Sem "se".',
        blocks: [
          block('Buscar os filhos', 'Fala do dia a dia.', [
            ["**récupérer** les enfants à l'école", 'buscar as crianças na escola'],
          ]),
        ],
      },
    }),
    s('disputer', 'verb', {
      definition: 'jouer un match ; avec « se », parler avec colère',
      definitionPt: 'jogar uma partida; com "se", falar com raiva',
      translationPt: 'disputar, brigar (se)', english: 'to argue', topics: ['actions', 'communication'],
      examples: [
        x('Ils se ____ pour la dernière glace.', 'disputent', 'Eles brigam pelo último sorvete.'),
        x("On s'est ____ à cause de la carte.", 'disputés', 'A gente brigou por causa do mapa.', 'pc'),
        x('Les deux équipes ____ la finale.', 'disputent', 'Os dois times disputam a final.'),
      ],
      explanation: {
        lead: 'Brigar com palavras é **se disputer**; com socos, **se battre**.',
        blocks: [
          block('Briga', 'O nome.', [
            ['une **dispute**', 'uma briga, uma discussão'],
          ]),
        ],
      },
    }),
    s('merveilleux', 'adjective', {
      definition: "si beau qu'on n'y croit pas",
      definitionPt: 'tão bonito que não se acredita',
      translationPt: 'maravilhoso', english: 'wonderful', topics: ['descriptions', 'feelings'],
      antonym: ['horrible', 'horrível'],
      examples: [
        x('Quel endroit ____ !', 'merveilleux', 'Que lugar maravilhoso!'),
        x('Une journée ____, malgré la chute.', 'merveilleuse', 'Um dia maravilhoso, apesar da queda.'),
        x('Vous êtes ____, tous les deux.', 'merveilleux', 'Vocês são maravilhosos, os dois.'),
      ],
      explanation: {
        lead: 'Do nome **une merveille**. Alice também esteve lá.',
        blocks: [
          block('Alice', 'O país.', [
            ['Alice au pays des **merveilles**', 'Alice no País das Maravilhas'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('À la queue leu leu', {
      definition: "l'un derrière l'autre",
      definitionPt: 'Dez bicicletas na trilha estreita.',
      translationPt: 'em fila indiana', english: 'in single file', topics: ['descriptions'],
      example: { text: 'Le chemin est étroit, avancez à la ____ leu leu.', answer: 'queue', wrong: ['quai', 'que', 'queues'], pt: 'O caminho é estreito, avancem em fila indiana.' },
      explanation: {
        lead: '**Leu** é "lobo" em francês antigo: lobos em fila, um atrás do rabo do outro.',
        blocks: [
          block('Fazer fila', 'No banco e na padaria.', [
            ['faire la **queue**', 'fazer fila'],
          ]),
        ],
      },
    }),
    p('Rien ne presse', {
      definition: "pour dire qu'on a tout le temps",
      definitionPt: 'O barco só sai amanhã, e a tartaruga está atravessando.',
      translationPt: 'não há pressa', english: "There's no rush", topics: ['time'],
      example: { text: 'Finis ton coco, rien ne ____.', answer: 'presse', wrong: ['pressé', 'prise', 'presque'], pt: 'Termine o seu coco, não há pressa.' },
      explanation: {
        lead: 'Lema da ilha. **Presser** aqui é "apressar".',
        blocks: [
          block('Vá com calma', 'Provérbio lento.', [
            ['qui va **lentement** va sûrement', 'devagar se vai ao longe'],
          ]),
        ],
      },
    }),
    p('Vive les vacances !', {
      definition: 'pour montrer sa joie de ne pas travailler',
      definitionPt: 'Celular desligado, pé na areia.',
      translationPt: 'viva as férias!', english: 'Hooray for vacation!', topics: ['hobbies', 'feelings'],
      example: { text: 'Plus de réveil ! Vive les ____ !', answer: 'vacances', wrong: ['vacance', 'vaches', 'avances'], pt: 'Chega de despertador! Viva as férias!' },
      explanation: {
        lead: '**Vive** + nome: **vive la France**, **vive les mariés**.',
        blocks: [
          block('Viva!', 'Troque o nome.', [
            ['**vive** les mariés !', 'viva os noivos!'],
          ]),
        ],
      },
    }),
    p('Coup de foudre', {
      definition: 'amour dès la première seconde',
      definitionPt: 'Eles se viram na balsa e já dividiram o mesmo coco.',
      translationPt: 'amor à primeira vista', english: 'love at first sight', topics: ['feelings'],
      example: { text: 'Entre eux, ça a été le coup de ____.', answer: 'foudre', wrong: ['poudre', 'foule', 'fourche'], pt: 'Entre eles, foi amor à primeira vista.' },
      explanation: {
        lead: '**Foudre** é o raio: caiu, acabou. Vale também para casa e sapato.',
        blocks: [
          block('O raio de verdade', 'Tempestade.', [
            ['la **foudre** est tombée', 'caiu um raio'],
          ]),
        ],
      },
    }),
    p('En roue libre', {
      definition: 'sans pédaler ; aussi, sans contrôle',
      definitionPt: 'Descida longa, pés no ar.',
      translationPt: 'na banguela, sem controle', english: 'coasting', topics: ['transport'],
      example: { text: 'Dans la descente, je me laisse aller en roue ____.', answer: 'libre', wrong: ['livre', 'fibre', 'libres'], pt: 'Na descida, eu me deixo levar na banguela.' },
      explanation: {
        lead: 'Político que fala sem pensar também está **en roue libre**.',
        blocks: [
          block('Livre', 'Lugar e pessoa.', [
            ['tu es **libre** ce soir ?', 'você está livre hoje à noite?'],
          ]),
        ],
      },
    }),
    p('Qui va à la chasse perd sa place', {
      definition: 'quand on perd son siège en se levant',
      definitionPt: 'Você levantou para pegar água, e alguém deitou na sua toalha.',
      translationPt: 'foi ao ar, perdeu o lugar', english: 'Move your feet, lose your seat', topics: ['communication'],
      example: { text: 'Mon hamac ! Tant pis : qui va à la ____ perd sa place.', answer: 'chasse', wrong: ['classe', 'chaise', 'châsse'], pt: 'A minha rede! Paciência: foi ao ar, perdeu o lugar.' },
      explanation: {
        lead: 'Rima em francês e em português: **chasse**, **place**; ar, lugar.',
        blocks: [
          block('A resposta', 'Para recuperar o lugar.', [
            ['qui **revient** trouve un chien', '"quem volta encontra um cachorro"'],
          ]),
        ],
      },
    }),
    p('Ça roule tout seul', {
      definition: 'quand une chose avance sans effort',
      definitionPt: 'Bicicleta nova, estrada plana, vento a favor.',
      translationPt: 'vai que é uma beleza', english: "It's smooth sailing", topics: ['descriptions'],
      example: { text: 'Avec ce vélo, ça ____ tout seul !', answer: 'roule', wrong: ['rouler', 'rôle', 'poule'], pt: 'Com esta bicicleta, vai que é uma beleza!' },
      explanation: {
        lead: 'Lembra de **ça roule !**, "beleza!"? Aqui, até sozinho.',
        blocks: [
          block('Sem esforço', 'Para tarefas.', [
            ["c'est du **gâteau**", 'é moleza'],
          ]),
        ],
      },
    }),
    p('Dire oui pour la vie', {
      definition: 'se marier',
      definitionPt: 'Descalços na areia, com a tartaruga de testemunha.',
      translationPt: 'dizer sim para sempre', english: 'to say yes for life', topics: ['feelings', 'people'],
      example: { text: 'Vendredi, ils vont dire ____ pour la vie.', answer: 'oui', wrong: ['ouïe', 'oie', 'huit'], pt: 'Na sexta, eles vão dizer sim para sempre.' },
      explanation: {
        lead: '**Oui** soa "uí", e nunca se liga à palavra de trás: **le oui**.',
        blocks: [
          block('Sim, aceito', 'No cartório.', [
            ['**oui**, je le veux', 'sim, eu aceito'],
          ]),
        ],
      },
    }),
    p('Se dégourdir les jambes', {
      definition: 'marcher un peu après être resté assis',
      definitionPt: 'Três horas de balsa sentado.',
      translationPt: 'esticar as pernas', english: "to stretch one's legs", topics: ['home'],
      example: { text: 'Arrêtons-nous pour nous dégourdir les ____.', answer: 'jambes', wrong: ['jambe', 'jambon', 'chambres'], pt: 'Vamos parar para esticar as pernas.' },
      explanation: {
        lead: '**Gourd** é "dormente": tirar a dormência.',
        blocks: [
          block('Formigamento', 'Quando a perna dorme.', [
            ["j'ai des **fourmis** dans les jambes", 'estou com formigamento nas pernas'],
          ]),
        ],
      },
    }),
    p("Il n'y a pas le feu !", {
      definition: "pour dire à quelqu'un de ne pas se presser",
      definitionPt: 'O marido buzina, a mulher ainda procura o chapéu.',
      translationPt: 'calma, não precisa correr!', english: "Where's the fire?", topics: ['time', 'communication'],
      example: { text: "J'arrive, il n'y a pas le ____ !", answer: 'feu', wrong: ['fou', 'peu', 'jeu'], pt: 'Já vou, calma!' },
      explanation: {
        lead: "A versão suíça completa: **il n'y a pas le feu au lac !**",
        blocks: [
          block('No lago', 'Humor suíço.', [
            ["il n'y a pas le feu au **lac** !", 'a pressa é inimiga!'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('la-digue-location', 'La location de vélos', {
      cefr: 'B1',
      summaryPt: 'No porto: a escolha da bicicleta, o freio que grita e a hora de devolver',
      topics: ['transport', 'money'],
      dialogue: {
        scene: "Tu loues un vélo pour faire le tour de l'île.",
        scenePt: 'Você aluga uma bicicleta para dar a volta na ilha.',
        partner: { name: 'Barnabé, loueur de vélos', icon: '🚲' },
        turns: [
          { speaker: 'them', text: 'Bienvenue ! Vous voulez rouler combien de temps ?', pt: 'Bem-vindo! Quer pedalar quanto tempo?' },
          { speaker: 'you', text: 'Toute la journée. La ____ coûte dix euros par jour.', answer: 'location', wrong: ['locations', 'locataire', 'camion'], pt: 'O dia inteiro. O aluguel custa dez euros por dia.' },
          { speaker: 'them', text: 'Oui, avec le panier et le sourire. Celui-là est bien.', pt: 'Isso, com a cesta e o sorriso. Aquele é bom.' },
          { speaker: 'you', text: "Je l'essaie. Aïe ! Mes ____ crient plus fort que moi.", answer: 'freins', wrong: ['frein', 'frères', 'fruits'], pt: 'Vou experimentar. Ai! Os meus freios gritam mais alto que eu.' },
          { speaker: 'them', text: "C'est normal, comme ça tout le monde vous entend !", pt: 'É normal, assim todo mundo ouve você!' },
          { speaker: 'you', text: 'La ____ gauche fait du bruit. Il y en a un autre ?', answer: 'pédale', wrong: ['pédales', 'peuple', 'pelle'], pt: 'O pedal esquerdo faz barulho. Tem outra?' },
          { speaker: 'them', text: 'Le rouge. Mais il est vieux et têtu.', pt: 'A vermelha. Mas é velha e teimosa.' },
          { speaker: 'you', text: 'Comme notre bus ! Je le prends.', pt: 'Como o nosso micro-ônibus! Vou levar.', wrong: ['Comme notre bus ! Je la prends le.', 'Comme nos bus ! Je le prends.', 'Comme notre bus ! Je le prend.'] },
          { speaker: 'them', text: 'Voilà la pompe, on ne sait jamais.', pt: 'Aqui está a bomba, nunca se sabe.' },
          { speaker: 'you', text: 'Merci. Il y a des cadenas ?', pt: 'Obrigado. Tem cadeado?', wrong: ['Merci. Il y a de cadenas ?', 'Merci. Il a des cadenas ?', 'Merci. Il y a des cadeaux ?'] },
          { speaker: 'them', text: 'Un cadenas ? Ici ? Pour quoi faire ? Et si une tortue traverse...', pt: 'Cadeado? Aqui? Para quê? E se uma tartaruga atravessar...' },
          { speaker: 'you', text: "J'attends, je sais. Rien ne presse !", pt: 'Eu espero, eu sei. Não há pressa!', wrong: ["J'entends, je sais. Rien ne presse !", "J'attends, je connais. Rien ne presse !", "J'attends, je sais. Rien ne pressé !"] },
        ],
      },
    }),
    frenchDialogue('la-digue-creve', 'Un pneu crevé', {
      cefr: 'B1',
      summaryPt: 'Na curva: o furo, o socorro e o piquenique dividido',
      topics: ['transport', 'food'],
      dialogue: {
        scene: "Ton pneu a crevé, et un couple s'arrête pour t'aider.",
        scenePt: 'O seu pneu furou, e um casal para para ajudar.',
        partner: { name: 'Inès, jeune mariée', icon: '👰🏽' },
        turns: [
          { speaker: 'them', text: "Ça va ? Tu as l'air triste, sous ton cocotier.", pt: 'Tudo bem? Você parece triste debaixo do seu coqueiro.' },
          { speaker: 'you', text: "Mon vélo aussi ! J'ai roulé sur une épine.", pt: 'A minha bicicleta também! Passei por cima de um espinho.', wrong: ["Mon vélo aussi ! J'ai roulé sous une épine.", "Ma vélo aussi ! J'ai roulé sur une épine.", 'Mon vélo aussi ! Je suis roulé sur une épine.'] },
          { speaker: 'them', text: 'On a une pompe ! Paul, la pompe !', pt: 'A gente tem uma bomba! Paul, a bomba!' },
          { speaker: 'you', text: 'Merci ! Je ____ de chaud !', answer: 'crève', wrong: ['crever', 'crevons', 'crevez'], pt: 'Obrigado! Estou morrendo de calor!' },
          { speaker: 'them', text: "Il faut mettre ça sur le trou, d'abord. Paul est doué... parfois.", pt: 'Primeiro, precisa pôr isto no furo. O Paul leva jeito... às vezes.' },
          { speaker: 'you', text: 'Vous êtes en vacances ?', pt: 'Vocês estão de férias?', wrong: ['Vous êtes en vacance ?', 'Vous avez en vacances ?', 'Vous êtes dans vacances ?'] },
          { speaker: 'them', text: "En voyage de noces ! On s'est mariés mardi.", pt: 'Em viagem de núpcias! A gente se casou na terça.' },
          { speaker: 'you', text: 'Félicitations ! Et déjà mécaniciens !', pt: 'Parabéns! E já mecânicos!', wrong: ['Félicitation ! Et jadis mécaniciens !', 'Félicitations ! Et déjà mécanicien les !', 'Félicitations ! Et déjà médicaments !'] },
          { speaker: 'them', text: 'Ha ha ! Tu manges avec nous ? On a trop de tout.', pt: 'Ha, ha! Você come com a gente? Temos demais de tudo.' },
          { speaker: 'you', text: "Avec plaisir ! J'apporte les cocos.", pt: 'Com prazer! Eu levo os cocos.', wrong: ["Avec plaisir ! J'apporter les cocos.", 'Avec plaisir ! Je porte à les cocos.', "Avec plaisir ! J'apporte les coqs."] },
          { speaker: 'them', text: 'Attention, il y a un crabe dans la glacière.', pt: 'Cuidado, tem um caranguejo no isopor.' },
          { speaker: 'you', text: 'Des crabes ont attaqué notre ____.', answer: 'pique-nique', wrong: ['pique-niques', 'piqûre', 'pierre'], pt: 'Caranguejos atacaram o nosso piquenique.' },
          { speaker: 'them', text: 'Celui-là est un invité, alors !', pt: 'Este é convidado, então!' },
        ],
      },
    }),
    frenchDialogue('la-digue-tortue', 'La doyenne', {
      cefr: 'B1',
      summaryPt: 'No parque: a tartaruga de cento e vinte anos, a folha e a foto',
      topics: ['animals', 'time'],
      dialogue: {
        scene: "Une soigneuse te présente la plus vieille tortue de l'île.",
        scenePt: 'Uma tratadora apresenta a você a tartaruga mais velha da ilha.',
        partner: { name: 'Mirella, soigneuse', icon: '🍃' },
        turns: [
          { speaker: 'them', text: 'Voici Joséphine. Elle est née en 1906.', pt: 'Esta é a Joséphine. Ela nasceu em 1906.' },
          { speaker: 'you', text: "Bonjour, madame ! La tortue la plus ____ a cent vingt ans. C'est elle ?", answer: 'âgée', wrong: ['âgé', 'âgés', 'agité'], pt: 'Bom dia, senhora! A tartaruga mais idosa tem cento e vinte anos. É ela?' },
          { speaker: 'them', text: 'Oui ! Elle a connu trois rois et zéro voiture.', pt: 'É! Ela conheceu três reis e zero carro.' },
          { speaker: 'you', text: 'Je peux toucher sa carapace ?', pt: 'Posso tocar no casco dela?', wrong: ['Je peux toucher son carapace ?', 'Je peut toucher sa carapace ?', 'Je peux touche sa carapace ?'] },
          { speaker: 'them', text: 'Doucement, oui. Elle le sent, tu sais.', pt: 'Com cuidado, sim. Ela sente, sabia?' },
          { speaker: 'you', text: "Les ____ sentent tout, même une main. C'est vrai ?", answer: 'carapaces', wrong: ['carapace', 'caravanes', 'canapés'], pt: 'Os cascos sentem tudo, até uma mão. É verdade?' },
          { speaker: 'them', text: 'Vrai ! Gratte-lui le cou, elle adore ça.', pt: 'Verdade! Coce o pescoço dela, ela adora.' },
          { speaker: 'you', text: 'Elle ferme les yeux ! Elle a des enfants ?', pt: 'Ela está fechando os olhos! Ela tem filhos?', wrong: ['Elle ferme les œils ! Elle a des enfants ?', 'Elle ferme les yeux ! Elle est des enfants ?', 'Elle fermer les yeux ! Elle a des enfants ?'] },
          { speaker: 'them', text: 'Des centaines. Elle ne se rappelle pas les prénoms.', pt: 'Centenas. Ela não lembra os nomes.' },
          { speaker: 'you', text: 'Elle revient toujours ____ ici. Même à son âge ?', answer: 'pondre', wrong: ['pondez', 'pondions', 'pondent'], pt: 'Ela sempre volta para desovar aqui. Até na idade dela?' },
          { speaker: 'them', text: 'Même à son âge ! Tiens, donne-lui cette feuille.', pt: 'Até na idade dela! Tome, dê esta folha a ela.' },
          { speaker: 'you', text: 'Voilà... Oh, elle a mangé ma carte !', pt: 'Aqui... Ah, ela comeu o meu mapa!', wrong: ['Voilà... Oh, elle est mangé ma carte !', 'Voilà... Oh, elle a mangé mon carte !', 'Voilà... Oh, elle a manger ma carte !'] },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Hortense, la cycliste la plus lente de l'île, te propose une course.",
      scenePt: 'A Hortense, a ciclista mais lenta da ilha, propõe uma corrida a você.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'On fait la course ? Le dernier arrivé gagne !', pt: 'Vamos apostar corrida? Quem chegar por último ganha!' },
        { speaker: 'you', text: "Le dernier ? Je n'ai jamais fait ça !", pt: 'Por último? Nunca fiz isso!', wrong: ["Le dernier ? Je n'ai jamais faire ça !", "La dernier ? Je n'ai jamais fait ça !", "Le dernier ? Je n'ai toujours fait ça !"] },
        { speaker: 'them', text: "C'est tout un art. Un, deux, trois... stop !", pt: 'É toda uma arte. Um, dois, três... pare!' },
        { speaker: 'you', text: 'Cette ____ ne finit jamais. On est partis ?', answer: 'montée', wrong: ['montées', 'montre', 'monstre'], pt: 'Esta subida nunca acaba. A gente já saiu?' },
        { speaker: 'them', text: "Tu as déjà avancé d'un mètre ! Trop rapide.", pt: 'Você já andou um metro! Rápido demais.' },
        { speaker: 'you', text: 'Finis ton coco, rien ne ____.', answer: 'presse', wrong: ['pressé', 'prise', 'presque'], pt: 'Termine o seu coco, não há pressa.' },
        { speaker: 'them', text: 'Voilà, tu as compris ! Regarde la mer, à droite.', pt: 'Isso, você entendeu! Olhe o mar, à direita.' },
        { speaker: 'you', text: 'Ces rochers de ____ ressemblent à des éléphants. Je vois la trompe !', answer: 'granit', wrong: ['granits', 'grange', 'graine'], pt: 'Estas rochas de granito parecem elefantes. Estou vendo a tromba!' },
        { speaker: 'them', text: "Et l'œil ! En vélo rapide, on ne les voit jamais.", pt: 'E o olho! De bicicleta rápida, ninguém nunca vê.' },
        { speaker: 'you', text: 'Attention, une tortue nous double !', pt: 'Cuidado, uma tartaruga está nos ultrapassando!', wrong: ['Attention, une tortue nous doubler !', 'Attention, un tortue nous double !', 'Attention, une tortue nous doublent !'] },
        { speaker: 'them', text: "C'est Joséphine. Elle triche, elle est pressée.", pt: 'É a Joséphine. Ela está trapaceando, está com pressa.' },
        { speaker: 'you', text: "Un coup de ____, et la tortue s'écarte... en une heure. Je sonne ?", answer: 'sonnette', wrong: ['sonnettes', 'société', 'sommet'], pt: 'Um toque de campainha, e a tartaruga sai da frente... em uma hora. Toco?' },
        { speaker: 'them', text: 'Surtout pas ! Elle se vexe.', pt: 'De jeito nenhum! Ela se ofende.' },
        { speaker: 'you', text: 'On arrive quand ?', pt: 'Quando a gente chega?', wrong: ['On arrive quant ?', 'On arriver quand ?', 'On arrive combien ?'] },
        { speaker: 'them', text: 'Demain. Ou jeudi. Tu as apporté à manger ?', pt: 'Amanhã. Ou quinta. Trouxe comida?' },
        { speaker: 'you', text: 'Il reste du jus dans la ____. Et deux cocos.', answer: 'glacière', wrong: ['glacières', 'glace', 'gloire'], pt: 'Ainda tem suco no isopor. E dois cocos.' },
        { speaker: 'them', text: 'Alors, on a déjà gagné tous les deux !', pt: 'Então, nós dois já ganhamos!' },
      ],
    },
    {
      scene: 'Hortense te raconte sa lune de miel, assise sur un bloc de granit.',
      scenePt: 'A Hortense conta a você a lua de mel dela, sentada num bloco de granito.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "J'avais vingt ans, et ce vélo était neuf.", pt: 'Eu tinha vinte anos, e esta bicicleta era nova.' },
        { speaker: 'you', text: 'En 1974 ? Il est plus vieux que moi !', pt: 'Em 1974? É mais velha que eu!', wrong: ['En 1974 ? Il est plus vieux de moi !', 'En 1974 ? Il a plus vieux que moi !', 'En 1974 ? Il est plus vieille que moi !'] },
        { speaker: 'them', text: "Mieux que moi ! Je l'ai rencontré ici, dans ce virage.", pt: 'Melhor que eu! Eu o conheci aqui, nesta curva.' },
        { speaker: 'you', text: 'Qui ça ? Ton mari ?', pt: 'Quem? O seu marido?', wrong: ['Quoi ça ? Ton mari ?', 'Qui ça ? Ta mari ?', 'Qui ça ? Ton marié ?'] },
        { speaker: 'them', text: "Non, un arbre. Mon mari m'a aidée à me relever !", pt: 'Não, uma árvore. O meu marido me ajudou a levantar!' },
        { speaker: 'you', text: "Le coup de foudre ! Et le coup de l'arbre.", pt: 'Amor à primeira vista! E a pancada da árvore.', wrong: ["Le coup de poudre ! Et le coup de l'arbre.", "Le cou de foudre ! Et le cou de l'arbre.", "La coup de foudre ! Et la coup de l'arbre."] },
        { speaker: 'them', text: 'Oui, dans tous les sens du mot. Il était boulanger.', pt: 'É, em todos os sentidos. Ele era padeiro.' },
        { speaker: 'you', text: 'Quelle ____ incroyable ! Et après ?', answer: 'rencontre', wrong: ['rencontres', 'récolte', 'réponse'], pt: 'Que encontro incrível! E depois?' },
        { speaker: 'them', text: "Trois jours plus tard, il a dit : « Tu veux m'épouser ? »", pt: 'Três dias depois, ele disse: "Quer casar comigo?"' },
        { speaker: 'you', text: 'Trois jours ? Et toi, tu as répondu quoi ?', pt: 'Três dias? E você, o que respondeu?', wrong: ['Trois jour ? Et toi, tu as répondu quoi ?', 'Trois jours ? Et toi, tu as répondre quoi ?', 'Trois jours ? Et toi, tu es répondu quoi ?'] },
        { speaker: 'them', text: "« Rien ne presse. » On s'est mariés quatre ans après.", pt: '"Não há pressa." A gente se casou quatro anos depois.' },
        { speaker: 'you', text: 'Mon mari est ____ une fois par an. Et le tien ?', answer: 'romantique', wrong: ['romantiques', 'roman', 'route'], pt: 'O meu marido é romântico uma vez por ano. E o seu?' },
        { speaker: 'them', text: "Tous les matins, il m'apportait le pain à vélo. Chaud.", pt: 'Toda manhã, ele me trazia o pão de bicicleta. Quentinho.' },
        { speaker: 'you', text: "C'est merveilleux. Il est où, maintenant ?", pt: 'É maravilhoso. Onde ele está agora?', wrong: ["C'est merveille. Il est où, maintenant ?", "C'est merveilleux. Il est ou, maintenant ?", "C'est merveilleuse. Il a où, maintenant ?"] },
        { speaker: 'them', text: 'À la maison, il dort. Il pédale trop vite, il est toujours fatigué !', pt: 'Em casa, dormindo. Ele pedala rápido demais, está sempre cansado!' },
        { speaker: 'you', text: "Alors, il a besoin d'une balade avec toi.", pt: 'Então, ele precisa de um passeio com você.', wrong: ['Alors, il a besoin une balade avec toi.', "Alors, il est besoin d'une balade avec toi.", "Alors, il a besoin d'un balade avec toi."] },
        { speaker: 'them', text: "Et moi, je flâne. C'est le secret, mon petit.", pt: 'E eu passeio à toa. É esse o segredo, meu pequeno.' },
      ],
    },
    {
      scene: 'Hortense organise le mariage le plus lent du monde, et il manque un témoin.',
      scenePt: 'A Hortense organiza o casamento mais lento do mundo, e falta uma testemunha.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Catastrophe ! Le témoin est parti par le bateau de midi.', pt: 'Catástrofe! O padrinho foi embora no barco do meio-dia.' },
        { speaker: 'you', text: 'Et les bagues ? Les ____ ont perdu les bagues !', answer: 'fiancés', wrong: ['fiancé', 'filles', 'fins'], pt: 'E as alianças? Os noivos perderam as alianças!' },
        { speaker: 'them', text: 'Et ça aussi ! Les bagues étaient sur la carapace de Joséphine.', pt: 'E isso também! As alianças estavam no casco da Joséphine.' },
        { speaker: 'you', text: 'Elle ne peut pas être loin !', pt: 'Ela não pode estar longe!', wrong: ['Elle ne peut pas est loin !', 'Elle ne peut pas être loins !', 'Elle ne pas peut être loin !'] },
        { speaker: 'them', text: 'Il y a deux heures, elle était là. Donc, elle est... là, derrière toi.', pt: 'Há duas horas, ela estava ali. Então, ela está... ali, atrás de você.' },
        { speaker: 'you', text: 'Sois ____, elle traverse. Et voilà les bagues !', answer: 'patient', wrong: ['patiente', 'patients', 'patience'], pt: 'Seja paciente, ela está atravessando. E aqui estão as alianças!' },
        { speaker: 'them', text: 'Ouf ! Maintenant, le témoin. Tu as une chemise propre ?', pt: 'Ufa! Agora, o padrinho. Você tem uma camisa limpa?' },
        { speaker: 'you', text: 'Moi, témoin ? Je les connais depuis ce matin !', pt: 'Eu, padrinho? Eu os conheço desde hoje de manhã!', wrong: ['Moi, témoin ? Je leur connais depuis ce matin !', 'Moi, témoin ? Je les connaît depuis ce matin !', 'Moi, témoin ? Je les connais il y a ce matin !'] },
        { speaker: 'them', text: "Ils t'ont réparé ton pneu, vous êtes de la famille !", pt: 'Eles consertaram o seu pneu, vocês são da família!' },
        { speaker: 'you', text: "D'accord ! Je mets ma plus belle chemise.", pt: 'Está bem! Vou pôr a minha camisa mais bonita.', wrong: ["D'accord ! Je mets mon plus belle chemise.", "D'accord ! Je mettre ma plus belle chemise.", "D'accord ! Je mets ma plus beau chemise."] },
        { speaker: 'them', text: 'Chut, ça commence. Ils disent oui...', pt: 'Psiu, está começando. Estão dizendo sim...' },
        { speaker: 'you', text: 'Quel endroit ____ ! Je pleure un peu.', answer: 'merveilleux', wrong: ['merveilleuse', 'merveilleuses', 'merveille'], pt: 'Que lugar maravilhoso! Estou chorando um pouco.' },
        { speaker: 'them', text: "C'est le vent, on dit ça ici. Et maintenant, la danse !", pt: 'É o vento, a gente diz isso aqui. E agora, a dança!' },
        { speaker: 'you', text: 'Les personnes ____ dansent mieux que nous. Tu danses avec moi ?', answer: 'âgées', wrong: ['âgé', 'âgée', 'agent'], pt: 'Os idosos dançam melhor que nós. Você dança comigo?' },
        { speaker: 'them', text: 'Lentement, alors. Très lentement.', pt: 'Devagar, então. Bem devagar.' },
        { speaker: 'you', text: "Merci, Hortense. C'était un voyage ____.", answer: 'inoubliable', wrong: ['inoubliables', 'incroyable', 'inutile'], pt: 'Obrigado, Hortense. Foi uma viagem inesquecível.' },
        { speaker: 'them', text: 'Reviens quand tu veux. On sera encore en train de danser !', pt: 'Volte quando quiser. A gente ainda vai estar dançando!' },
      ],
    },
  ],
}
