import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 7: Jalapão. The road: driving, directions, transport, the landscape and the words that order
// a story (puis, ensuite, enfin).

const s = frenchSense('A1')

export const phase07: Phase = {
  id: 'fr:a1:07',
  number: 7,
  cefr: 'A1',
  city: 'Jalapão',
  region: 'TO',
  arrival: 'Estrada de areia, buriti no horizonte e nenhum posto por perto. No Jalapão você aprende a pedir direções, a descrever a paisagem e a não ficar sem gasolina.',
  senses: [
    s('suivre', 'verb', {
      definition: "aller derrière quelqu'un ou le long d'une route",
      definitionPt: 'ir atrás de alguém ou ao longo de uma estrada',
      translationPt: 'seguir', english: 'to follow', topics: ['actions', 'transport'],
      examples: [
        x("____ cette route jusqu'au village.", 'Suivez', 'Siga esta estrada até a vila.', 'i'),
        x('Le chien ____ la voiture.', 'suit', 'O cachorro segue o carro.'),
        x('Nous avons ____ le guide.', 'suivi', 'Nós seguimos o guia.', 'pc'),
      ],
      explanation: {
        lead: '**Suivre** é "seguir". Cuidado: "je suis" pode ser "eu sou" ou "eu sigo".',
        blocks: [
          block('Eu sou ou eu sigo?', 'A escrita e o som são iguais. O resto da frase decide.', [
            ['je **suis** brésilien', 'eu sou brasileiro'],
            ['je **suis** le guide', 'eu sigo o guia; eu sou o guia'],
          ]),
          block('Nas direções', 'O GPS fala assim.', [
            ['**suivez** la route', 'siga a estrada'],
          ]),
        ],
      },
    }),
    s('conduire', 'verb', {
      definition: "être au volant d'une voiture",
      definitionPt: 'estar ao volante de um carro',
      translationPt: 'dirigir', english: 'to drive', topics: ['transport', 'actions'],
      examples: [
        x('Je ____ depuis dix ans.', 'conduis', 'Eu dirijo há dez anos.'),
        x('Vous ____ trop vite !', 'conduisez', 'O senhor dirige rápido demais!'),
        x("C'est ma sœur qui ____ le minibus.", 'conduit', 'É a minha irmã que dirige o micro-ônibus.'),
      ],
      explanation: {
        lead: '**Conduire** é "dirigir" um carro. Lembre de "conduzir".',
        blocks: [
          block('Carteira de motorista', 'O francês diz "permissão de dirigir".', [
            ['le permis de **conduire**', 'a carteira de motorista'],
          ]),
          block('O "s" do plural', 'Com nous, vous e ils, ele aparece e soa "z".', [
            ['je condui**s**', 'eu dirijo'],
            ['nous condui**s**ons', 'nós dirigimos'],
          ]),
        ],
      },
    }),
    s('marcher', 'verb', {
      definition: 'avancer avec ses pieds ; aussi, fonctionner',
      definitionPt: 'avançar com os pés; também, funcionar',
      translationPt: 'andar, caminhar; funcionar', english: 'to walk; to work', topics: ['actions', 'sports'],
      antonym: ['courir', 'correr'],
      examples: [
        x('On ____ deux heures dans le sable.', 'marche', 'A gente anda duas horas na areia.'),
        x('Mon portable ne ____ plus.', 'marche', 'Meu celular não funciona mais.'),
        x('Vous ____ trop vite pour moi.', 'marchez', 'Vocês andam rápido demais para mim.'),
      ],
      explanation: {
        lead: '**Marcher** é "andar" a pé e também "funcionar". Só andar com as pernas, não de carro.',
        blocks: [
          block('Andar', '"Andar de carro" não usa este verbo.', [
            ['je **marche** beaucoup', 'eu ando muito'],
          ]),
          block('Funcionar', 'Para máquina, celular e até plano.', [
            ['ça **marche** ?', 'funciona?; combinado?'],
            ['ça ne **marche** pas', 'não funciona'],
          ]),
        ],
      },
    }),
    s('tourner', 'verb', {
      definition: 'prendre une autre direction ; aussi, faire un cercle',
      definitionPt: 'tomar outra direção; também, fazer um círculo',
      translationPt: 'virar; girar', english: 'to turn', topics: ['transport', 'actions'],
      examples: [
        x('____ à droite après le pont.', 'Tournez', 'Vire à direita depois da ponte.', 'i'),
        x('La Terre ____ autour du Soleil.', 'tourne', 'A Terra gira ao redor do Sol.'),
        x('Tu ____ à gauche au feu.', 'tournes', 'Você vira à esquerda no semáforo.'),
      ],
      explanation: {
        lead: '**Tourner** é "virar" numa rua e "girar". Lembre de "torno" e "torneira".',
        blocks: [
          block('Virar à direita e à esquerda', 'As direções vêm com **"à"**.', [
            ['**tournez** à droite', 'vire à direita'],
            ['**tournez** à gauche', 'vire à esquerda'],
          ]),
          block('Rodar um filme', 'O diretor "gira" um filme.', [
            ['**tourner** un film', 'rodar um filme'],
          ]),
        ],
      },
    }),
    s('arrêter', 'verb', {
      definition: 'ne plus avancer ou ne plus faire une chose',
      definitionPt: 'não avançar mais ou não fazer mais uma coisa',
      translationPt: 'parar', english: 'to stop', topics: ['actions'],
      antonym: ['continuer', 'continuar'],
      examples: [
        x("____ le moteur, s'il vous plaît.", 'Arrêtez', 'Desligue o motor, por favor.', 'i'),
        x('Il ____ de fumer ce mois-ci.', 'arrête', 'Ele para de fumar este mês.'),
        x("Le bus s'____ devant l'église.", 'arrête', 'O ônibus para na frente da igreja.'),
      ],
      explanation: {
        lead: '**Arrêter** é "parar". Com **"se"**, é parar de andar: a pessoa ou o veículo.',
        blocks: [
          block('Parar de fazer: arrêter de', 'O verbo seguinte fica no infinitivo.', [
            ['**arrête de** crier !', 'pare de gritar!'],
          ]),
          block('Ponto de ônibus', 'A palavra vem deste verbo.', [
            ["l'**arrêt** de bus", 'o ponto de ônibus'],
          ]),
        ],
      },
    }),
    s('monter', 'verb', {
      definition: 'aller vers le haut',
      definitionPt: 'ir para cima',
      translationPt: 'subir', english: 'to go up, to climb', topics: ['actions'],
      antonym: ['descendre', 'descer'],
      examples: [
        x('Nous ____ sur la dune.', 'montons', 'Nós subimos na duna.'),
        x('Il ____ dans le camion.', 'monte', 'Ele sobe no caminhão.'),
        x('Elle est ____ à pied.', 'montée', 'Ela subiu a pé.', 'pc'),
      ],
      explanation: {
        lead: '**Monter** é "subir". Lembre de "monte". Não é "montar" um móvel.',
        blocks: [
          block('Entrar no veículo: monter dans', 'Ônibus, trem e carro usam este verbo.', [
            ['**monter dans** le bus', 'subir no ônibus'],
          ]),
          block('Subir e descer', 'O par completo.', [
            ['je **monte**', 'eu subo'],
            ['je **descends**', 'eu desço'],
          ]),
        ],
      },
    }),
    s('descendre', 'verb', {
      definition: 'aller vers le bas',
      definitionPt: 'ir para baixo',
      translationPt: 'descer', english: 'to go down', topics: ['actions'],
      antonym: ['monter', 'subir'],
      examples: [
        x('Je ____ à la prochaine station.', 'descends', 'Eu desço na próxima estação.'),
        x('La route ____ vers la rivière.', 'descend', 'A estrada desce para o rio.'),
        x('Ils sont ____ de la montagne.', 'descendus', 'Eles desceram da montanha.', 'pc'),
      ],
      explanation: {
        lead: '**Descendre** é "descer". No singular, o "d" e o "s" são mudos: "dessã".',
        blocks: [
          block('Vou descer aqui', 'Para sair do ônibus cheio.', [
            ['je **descends** ici', 'eu desço aqui'],
          ]),
          block('Descer de: de', 'O veículo vem com **"de"**, que vira **"du"**.', [
            ['**descendre du** train', 'descer do trem'],
          ]),
        ],
      },
    }),
    s('traverser', 'verb', {
      definition: "passer de l'autre côté",
      definitionPt: 'passar para o outro lado',
      translationPt: 'atravessar', english: 'to cross', topics: ['actions', 'transport'],
      examples: [
        x('On ____ la rivière à pied.', 'traverse', 'A gente atravessa o rio a pé.'),
        x('Ne ____ pas au feu rouge !', 'traverse', 'Não atravesse no sinal vermelho!', 'i'),
        x('Ils ont ____ le désert en camion.', 'traversé', 'Eles atravessaram o deserto de caminhão.', 'pc'),
      ],
      explanation: {
        lead: '**Traverser** é "atravessar". Falta o "a" do começo.',
        blocks: [
          block('Sem "por"', 'O que se atravessa vem direto.', [
            ['**traverser** la rue', 'atravessar a rua'],
            ['**traverser** le pont', 'atravessar a ponte'],
          ]),
        ],
      },
    }),
    s('revenir', 'verb', {
      definition: 'être de nouveau ici',
      definitionPt: 'estar de novo aqui',
      translationPt: 'voltar', english: 'to come back', topics: ['actions'],
      antonym: ['partir', 'ir embora'],
      examples: [
        x('Je ____ dans cinq minutes.', 'reviens', 'Eu volto em cinco minutos.'),
        x("Le guide ____ avec de l'eau.", 'revient', 'O guia volta com água.'),
        x('Elles sont ____ hier soir.', 'revenues', 'Elas voltaram ontem à noite.', 'pc'),
      ],
      explanation: {
        lead: '**Revenir** é venir com "re-": "vir de novo". É voltar para **onde estou**.',
        blocks: [
          block('Três jeitos de voltar', 'O lugar decide o verbo.', [
            ['je **reviens**', 'eu volto (para cá)'],
            ['je **rentre**', 'eu volto para casa'],
            ["j'y **retourne**", 'eu volto para lá'],
          ]),
          block('Já volto', 'A frase para quem vai ali rapidinho.', [
            ['je **reviens** tout de suite', 'eu já volto'],
          ]),
        ],
      },
    }),
    s('rencontrer', 'verb', {
      definition: "voir quelqu'un par hasard ou pour la première fois",
      definitionPt: 'ver alguém por acaso ou pela primeira vez',
      translationPt: 'encontrar, conhecer', english: 'to meet', topics: ['people'],
      examples: [
        x('On ____ des gens gentils ici.', 'rencontre', 'A gente conhece pessoas gentis aqui.'),
        x("J'ai ____ ma femme à Lyon.", 'rencontré', 'Eu conheci a minha esposa em Lyon.', 'pc'),
        x('Tu veux ____ mes parents ?', 'rencontrer', 'Você quer conhecer os meus pais?', 'inf'),
      ],
      explanation: {
        lead: '**Rencontrer** é "conhecer" alguém ou cruzar com a pessoa. Para objetos, use trouver.',
        blocks: [
          block('Pessoa ou coisa?', 'O português usa "encontrar" para os dois.', [
            ["j'ai **rencontré** Paul", 'eu encontrei o Paul'],
            ["j'ai **trouvé** mes clés", 'eu encontrei as minhas chaves'],
          ]),
          block('Primeira vez', 'Quando ainda não se conheciam, é rencontrer.', [
            ["j'ai **rencontré** quelqu'un", 'eu conheci alguém'],
          ]),
        ],
      },
    }),
    s('visiter', 'verb', {
      definition: 'aller voir un lieu pour le découvrir',
      definitionPt: 'ir ver um lugar para descobri-lo',
      translationPt: 'visitar', english: 'to visit', topics: ['places', 'actions'],
      examples: [
        x("Nous ____ un village de l'intérieur.", 'visitons', 'Nós visitamos uma vila do interior.'),
        x('Vous avez ____ les cascades ?', 'visité', 'Vocês visitaram as cachoeiras?', 'pc'),
        x('Beaucoup de touristes ____ le parc.', 'visitent', 'Muitos turistas visitam o parque.'),
      ],
      explanation: {
        lead: '**Visiter** é só para **lugares**. Para pessoas, o francês diz "rendre visite à".',
        blocks: [
          block('Lugar ou pessoa?', 'Dizer "visiter ma mère" soa estranho.', [
            ['je **visite** Paris', 'eu visito Paris'],
            ['je **rends visite à** ma mère', 'eu visito a minha mãe'],
          ]),
        ],
      },
    }),
    s('rouler', 'verb', {
      definition: 'avancer sur des roues',
      definitionPt: 'avançar sobre rodas',
      translationPt: 'rodar, andar (de carro)', english: 'to drive, to roll', topics: ['transport'],
      examples: [
        x('Le minibus ____ sur le sable.', 'roule', 'O micro-ônibus roda na areia.'),
        x('Ne ____ pas la nuit.', 'roulez', 'Não dirijam à noite.', 'i'),
        x('On a ____ trois cents kilomètres.', 'roulé', 'A gente rodou trezentos quilômetros.', 'pc'),
      ],
      explanation: {
        lead: '**Rouler** é "andar" de carro, de moto ou de bicicleta. A pé, é marcher.',
        blocks: [
          block('Andar com rodas, andar com os pés', 'O português usa o mesmo verbo.', [
            ['la voiture **roule** vite', 'o carro anda rápido'],
            ['je **marche** vite', 'eu ando rápido'],
          ]),
          block('Devagar!', 'A placa das ruas com crianças.', [
            ['**roulez** doucement', 'dirija devagar'],
          ]),
        ],
      },
    }),
    s('puis', 'adverb', {
      definition: 'après cela',
      definitionPt: 'depois disso',
      translationPt: 'depois, em seguida', english: 'then', topics: ['time'],
      synonyms: { ensuite: 'em seguida' },
      examples: [
        x('Prends le pont, ____ tourne à gauche.', 'puis', 'Pegue a ponte, depois vire à esquerda.', 'i', { wrong: ['personne', 'où', 'très'] }),
        x('Il mange, ____ il dort.', 'puis', 'Ele come, depois dorme.', 'p', { wrong: ['personne', 'où', 'contre'] }),
        x('Vous voyez une église, ____ une école.', 'puis', 'Vocês veem uma igreja, depois uma escola.', 'p', { wrong: ['très', 'où', 'contre'] }),
      ],
      explanation: {
        lead: '**Puis** liga uma ação à seguinte, como "e depois". Vem no começo da segunda parte.',
        blocks: [
          block('Puis, ensuite, après', 'As três são "depois". **Puis** nunca fica no fim da frase.', [
            ['je mange, **puis** je pars', 'eu como, depois vou embora'],
            ['je pars **après**', 'eu vou embora depois'],
          ]),
          block('O som "ui"', 'Bico de "u" e corrida para o "i". O "s" é mudo.', [
            ['p**ui**s', 'depois'],
          ]),
        ],
      },
    }),
    s('ensuite', 'adverb', {
      definition: "juste après, dans l'ordre",
      definitionPt: 'logo depois, na ordem',
      translationPt: 'em seguida, depois', english: 'then, next', topics: ['time'],
      synonyms: { puis: 'depois' },
      examples: [
        x("D'abord la dune, ____ la cascade.", 'ensuite', 'Primeiro a duna, em seguida a cachoeira.', 'p', { wrong: ['personne', 'où', 'très'] }),
        x("Et ____, qu'est-ce qu'on fait ?", 'ensuite', 'E depois, o que a gente faz?', 'p', { wrong: ['personne', 'très', 'rien'] }),
        x('On traverse et ____ on tourne.', 'ensuite', 'A gente atravessa e em seguida vira.', 'p', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Ensuite** é "em seguida". Lembre de "suivre" (seguir): as duas são parentes.',
        blocks: [
          block('Contar em ordem', 'Três passos para qualquer história.', [
            ["**d'abord**", 'primeiro'],
            ['**ensuite**', 'em seguida'],
            ['**enfin**', 'por fim'],
          ]),
        ],
      },
    }),
    s('enfin', 'adverb', {
      definition: 'à la fin, après une longue attente',
      definitionPt: 'no final, depois de uma longa espera',
      translationPt: 'enfim, finalmente', english: 'finally', topics: ['time'],
      antonym: ["d'abord", 'primeiro'],
      examples: [
        x('Nous voilà ____ à la rivière !', 'enfin', 'Finalmente estamos no rio!', 'p', { wrong: ['personne', 'très', 'rien'] }),
        x("Il a ____ trouvé de l'essence.", 'enfin', 'Ele finalmente encontrou gasolina.', 'pc', { wrong: ['personne', 'très', 'où'] }),
        x('____, prenez la route de terre.', 'Enfin', 'Por fim, pegue a estrada de terra.', 'i', { wrong: ['Personne', 'Très', 'Où'] }),
      ],
      explanation: {
        lead: '**Enfin** é "enfim". Os dois sons são pelo nariz, mas diferentes: "ã-fẽ".',
        blocks: [
          block('Finalmente!', 'Alívio depois de esperar.', [
            ['**enfin** !', 'até que enfim!'],
          ]),
          block('O último da lista', 'Fecha uma sequência.', [
            ['**enfin**, tournez à droite', 'por fim, vire à direita'],
          ]),
        ],
      },
    }),
    s('lentement', 'adverb', {
      definition: 'sans aller vite',
      definitionPt: 'sem ir rápido',
      translationPt: 'devagar, lentamente', english: 'slowly', topics: ['descriptions'],
      antonym: ['vite', 'depressa'],
      examples: [
        x('Conduisez ____, il y a des vaches.', 'lentement', 'Dirija devagar, tem vacas.', 'i', { wrong: ['personne', 'où', 'très'] }),
        x('Vous pouvez parler plus ____ ?', 'lentement', 'O senhor pode falar mais devagar?', 'p', { wrong: ['personne', 'rien', 'où'] }),
        x('Le camion avance ____ dans le sable.', 'lentement', 'O caminhão avança devagar na areia.', 'p', { wrong: ['personne', 'très', 'rien'] }),
      ],
      explanation: {
        lead: '**Lentement** é "lentamente". O final "-ment" é o nosso "-mente".',
        blocks: [
          block('A frase que você mais vai usar', 'Peça sem vergonha.', [
            ["plus **lentement**, s'il vous plaît", 'mais devagar, por favor'],
          ]),
          block('De lent a lentement', 'Pegue o feminino e some "-ment".', [
            ['lent, len**te**, lente**ment**', 'lento, lenta, lentamente'],
          ]),
        ],
      },
    }),
    s('vers', 'preposition', {
      definition: 'en direction de ; aussi, à peu près à une heure',
      definitionPt: 'na direção de; também, mais ou menos a uma hora',
      translationPt: 'para, em direção a; por volta de', english: 'towards; around', topics: ['places', 'time'],
      examples: [
        x('Nous roulons ____ le nord.', 'vers', 'Nós vamos em direção ao norte.', 'p', { wrong: ['pendant', 'contre', 'sous'] }),
        x('Il arrive ____ sept heures.', 'vers', 'Ele chega por volta das sete horas.', 'p', { wrong: ['contre', 'sous', 'chez'] }),
        x("L'enfant court ____ sa mère.", 'vers', 'A criança corre na direção da mãe.', 'p', { wrong: ['pendant', 'très', 'depuis'] }),
      ],
      explanation: {
        lead: '**Vers** é "na direção de" e, com horas, "por volta de". O "s" é mudo.',
        blocks: [
          block('Direção', 'Indica para que lado, sem dizer que se chega lá.', [
            ['**vers** la mer', 'em direção ao mar'],
          ]),
          block('Hora aproximada', 'Quando não é exato.', [
            ['**vers** midi', 'por volta do meio-dia'],
          ]),
        ],
      },
    }),
    s('par', 'preposition', {
      definition: 'à travers un lieu ; aussi, montre le moyen',
      definitionPt: 'através de um lugar; também, mostra o meio',
      translationPt: 'por', english: 'by, through', topics: ['places', 'communication'],
      examples: [
        x('On passe ____ un petit village.', 'par', 'A gente passa por uma vila pequena.', 'p', { wrong: ['depuis', 'très', 'chez'] }),
        x('Je vous envoie la carte ____ mail.', 'par', 'Eu envio o mapa por e-mail.', 'p', { wrong: ['sous', 'contre', 'chez'] }),
        x('Il court trois fois ____ semaine.', 'par', 'Ele corre três vezes por semana.', 'p', { wrong: ['chez', 'sous', 'contre'] }),
      ],
      explanation: {
        lead: '**Par** é "por". Não confunda com **pour**, que é "para".',
        blocks: [
          block('Par ou pour?', 'Só a vogal muda, mas o sentido também.', [
            ['**par** ici', 'por aqui'],
            ['**pour** toi', 'para você'],
          ]),
          block('Vezes por dia, por semana', 'Sem artigo, como em português.', [
            ['deux fois **par** jour', 'duas vezes por dia'],
          ]),
        ],
      },
    }),
    s('route', 'noun', {
      definition: 'chemin pour les voitures entre deux villes',
      definitionPt: 'caminho para os carros entre duas cidades',
      translationPt: 'estrada', english: 'road', gender: 'f', topics: ['transport', 'places'],
      examples: [
        x('La ____ est longue et droite.', 'route', 'A estrada é longa e reta.'),
        x('Il y a une vache sur la ____ !', 'route', 'Tem uma vaca na estrada!'),
        x('Ces ____ sont en terre.', 'routes', 'Estas estradas são de terra.'),
      ],
      explanation: {
        lead: '**Route** é a estrada entre cidades. Dentro da cidade, é **rue**.',
        blocks: [
          block('Estrada, rodovia e rua', 'Cada uma tem o seu nome.', [
            ['une **route**', 'uma estrada'],
            ['une **autoroute**', 'uma rodovia'],
            ['une **rue**', 'uma rua'],
          ]),
          block('A caminho!', 'O grito de quem parte.', [
            ['en **route** !', 'vamos embora!'],
          ]),
        ],
      },
    }),
    s('chemin', 'noun', {
      definition: "passage pour aller d'un lieu à un autre",
      definitionPt: 'passagem para ir de um lugar a outro',
      translationPt: 'caminho', english: 'path, way', gender: 'm', topics: ['places'],
      examples: [
        x('Quel est le ____ pour la cascade ?', 'chemin', 'Qual é o caminho para a cachoeira?'),
        x('Nous avons perdu notre ____.', 'chemin', 'Nós perdemos o caminho.', 'pc'),
        x('Deux ____ mènent au lac.', 'chemins', 'Dois caminhos levam ao lago.'),
      ],
      explanation: {
        lead: '**Chemin** é "caminho". O "ch" soa como em "chá".',
        blocks: [
          block('Pedir informação', 'Uma frase educada para parar alguém.', [
            ['je cherche le **chemin** de la gare', 'estou procurando o caminho da estação'],
          ]),
          block('Trem: caminho de ferro', 'A expressão existe também em português.', [
            ['le **chemin** de fer', 'a ferrovia'],
          ]),
        ],
      },
    }),
    s('voiture', 'noun', {
      definition: 'véhicule avec quatre roues et un volant',
      definitionPt: 'veículo com quatro rodas e um volante',
      translationPt: 'carro', english: 'car', gender: 'f', topics: ['transport'],
      synonyms: { auto: 'carro' },
      examples: [
        x('Notre ____ est en panne.', 'voiture', 'Nosso carro está quebrado.'),
        x('Il lave sa ____ à la rivière.', 'voiture', 'Ele lava o carro no rio.'),
        x('Les ____ ne passent pas ici.', 'voitures', 'Os carros não passam aqui.'),
      ],
      explanation: {
        lead: 'Em francês, carro é **feminino**: une voiture.',
        blocks: [
          block('Uma, e não um', 'Cores e qualidades também vão para o feminino.', [
            ['**une** voiture blanch**e**', 'um carro branco'],
          ]),
          block('De carro', 'Sem artigo, com **"en"**.', [
            ['**en** voiture', 'de carro'],
          ]),
        ],
      },
    }),
    s('train', 'noun', {
      definition: 'véhicule long qui avance sur des rails',
      definitionPt: 'veículo comprido que anda sobre trilhos',
      translationPt: 'trem', english: 'train', gender: 'm', topics: ['transport'],
      examples: [
        x("Le ____ de nuit arrive à l'aube.", 'train', 'O trem noturno chega ao amanhecer.'),
        x('On prend le ____ pour Strasbourg.', 'train', 'A gente pega o trem para Estrasburgo.'),
        x("Les ____ sont à l'heure aujourd'hui.", 'trains', 'Os trens estão no horário hoje.'),
      ],
      explanation: {
        lead: '**Train** é "trem". O **"ain"** soa pelo nariz, como em pain e main.',
        blocks: [
          block('O trem-bala', 'A sigla que você vai ver em toda estação.', [
            ['le **TGV**', 'o trem de alta velocidade', 'lə teʒeve'],
          ]),
          block('Estar fazendo: en train de', 'Aqui o trem some: é ação em andamento.', [
            ['je suis **en train de** manger', 'eu estou comendo'],
          ]),
        ],
      },
    }),
    s('avion', 'noun', {
      definition: 'véhicule qui vole avec des ailes',
      definitionPt: 'veículo que voa com asas',
      translationPt: 'avião', english: 'plane', gender: 'm', topics: ['transport'],
      examples: [
        x("L'____ vole au-dessus des dunes.", 'avion', 'O avião voa por cima das dunas.'),
        x('Elle a peur en ____.', 'avion', 'Ela tem medo de avião.'),
        x('Deux ____ attendent sur la piste.', 'avions', 'Dois aviões esperam na pista.'),
      ],
      explanation: {
        lead: '**Avion** é "avião". Foi um francês, Clément Ader, quem criou a palavra.',
        blocks: [
          block('De avião', 'Com **"en"**, e o "n" gruda na vogal.', [
            ['**en** avion', 'de avião'],
          ]),
          block('Decolar e pousar', 'As duas palavras dos painéis.', [
            ["l'**avion** décolle", 'o avião decola'],
            ["l'**avion** atterrit", 'o avião pousa'],
          ]),
        ],
      },
    }),
    s('bus', 'noun', {
      definition: 'grand véhicule public dans une ville',
      definitionPt: 'veículo público grande numa cidade',
      translationPt: 'ônibus', english: 'bus', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ passe toutes les heures.', 'bus', 'O ônibus passa de hora em hora.'),
        x("J'attends le ____ sous un arbre.", 'bus', 'Eu espero o ônibus embaixo de uma árvore.'),
        x("Il n'y a que deux ____ par jour.", 'bus', 'Só tem dois ônibus por dia.'),
      ],
      explanation: {
        lead: '**Bus** é o ônibus da cidade. Aqui o "s" se ouve: "büss".',
        blocks: [
          block('Ônibus de viagem: car', 'Falso amigo do inglês: em francês, car não é carro.', [
            ['un **bus**', 'um ônibus urbano'],
            ['un **car**', 'um ônibus de viagem'],
          ]),
          block('De ônibus', 'Com **"en"**.', [
            ['**en** bus', 'de ônibus'],
          ]),
        ],
      },
    }),
    s('gare', 'noun', {
      definition: 'endroit où on prend le train',
      definitionPt: 'lugar onde se pega o trem',
      translationPt: 'estação (de trem)', english: 'train station', gender: 'f', topics: ['transport', 'places'],
      examples: [
        x('La ____ est au centre-ville.', 'gare', 'A estação fica no centro da cidade.'),
        x("Je t'attends devant la ____.", 'gare', 'Eu te espero na frente da estação.'),
        x('Paris a six grandes ____.', 'gares', 'Paris tem seis grandes estações.'),
      ],
      explanation: {
        lead: '**Gare** é a estação de trem. A do metrô se chama **station**.',
        blocks: [
          block('Trem, metrô e ônibus', 'Três palavras para "estação".', [
            ['la **gare**', 'a estação de trem'],
            ['la **station** de métro', 'a estação de metrô'],
            ['la **gare** routière', 'a rodoviária'],
          ]),
        ],
      },
    }),
    s('vélo', 'noun', {
      definition: 'véhicule à deux roues, sans moteur',
      definitionPt: 'veículo de duas rodas, sem motor',
      translationPt: 'bicicleta', english: 'bike', gender: 'm', topics: ['transport', 'sports'],
      examples: [
        x('Mon ____ a un pneu crevé.', 'vélo', 'Minha bicicleta está com um pneu furado.'),
        x('Elle va au travail à ____.', 'vélo', 'Ela vai ao trabalho de bicicleta.'),
        x('On loue des ____ au village.', 'vélos', 'A gente aluga bicicletas na vila.'),
      ],
      explanation: {
        lead: '**Vélo** é "bicicleta" e é masculino. Vem de "velocípede".',
        blocks: [
          block('De bicicleta: à', 'Quando você vai em cima, e não dentro, é **"à"**.', [
            ['**à** vélo', 'de bicicleta'],
            ['**à** pied', 'a pé'],
            ['**en** voiture', 'de carro'],
          ]),
        ],
      },
    }),
    s('camion', 'noun', {
      definition: 'gros véhicule pour les marchandises',
      definitionPt: 'veículo grande para as mercadorias',
      translationPt: 'caminhão', english: 'truck', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ transporte du sable.', 'camion', 'O caminhão transporta areia.'),
        x('Un ____ bloque la route.', 'camion', 'Um caminhão bloqueia a estrada.'),
        x('Les ____ roulent la nuit.', 'camions', 'Os caminhões rodam à noite.'),
      ],
      explanation: {
        lead: '**Camion** é "caminhão". O "-ion" soa "iõ": "ca-miõ".',
        blocks: [
          block('Bombeiros e mudança', 'O tipo vem com **"de"**.', [
            ['un **camion** de pompiers', 'um caminhão de bombeiros'],
          ]),
          block('Caminhão grande', 'O caminhoneiro diz "poids lourd", peso pesado.', [
            ['un poids **lourd**', 'uma carreta'],
          ]),
        ],
      },
    }),
    s('carte', 'noun', {
      definition: "dessin d'un pays ou d'une région ; aussi, menu ou rectangle en plastique",
      definitionPt: 'desenho de um país ou de uma região; também, cardápio ou retângulo de plástico',
      translationPt: 'mapa; cartão; cardápio', english: 'map; card', gender: 'f', topics: ['places', 'money'],
      examples: [
        x('La ____ montre toutes les pistes.', 'carte', 'O mapa mostra todas as trilhas.'),
        x('Je paie par ____.', 'carte', 'Eu pago com cartão.'),
        x('Tu joues aux ____ avec nous ?', 'cartes', 'Você joga cartas com a gente?'),
      ],
      explanation: {
        lead: '**Carte** é "mapa", "cartão", "cardápio" e carta de baralho. Carta de papel é **lettre**.',
        blocks: [
          block('No restaurante, cuidado!', '"Le menu" é a refeição completa com preço fixo. O cardápio é la carte.', [
            ["la **carte**, s'il vous plaît", 'o cardápio, por favor'],
            ['le **menu** du jour', 'a refeição do dia'],
          ]),
          block('Os cartões da viagem', 'O tipo vem depois.', [
            ['une **carte** bancaire', 'um cartão de banco'],
            ['une **carte** postale', 'um cartão-postal'],
          ]),
        ],
      },
    }),
    s('pont', 'noun', {
      definition: "construction pour passer au-dessus de l'eau",
      definitionPt: 'construção para passar por cima da água',
      translationPt: 'ponte', english: 'bridge', gender: 'm', topics: ['places'],
      examples: [
        x('Ce ____ est en bois.', 'pont', 'Esta ponte é de madeira.'),
        x('On passe le ____ à pied.', 'pont', 'A gente passa a ponte a pé.'),
        x('Les ____ de Paris sont magnifiques.', 'ponts', 'As pontes de Paris são magníficas.'),
      ],
      explanation: {
        lead: 'Em francês, ponte é **masculino**: un pont. O "t" é mudo.',
        blocks: [
          block('Um, e não uma', 'Guarde com o artigo.', [
            ['**le** pont', 'a ponte'],
          ]),
          block('Emendar o feriado', 'O francês "faz a ponte" entre o feriado e o fim de semana.', [
            ['faire le **pont**', 'emendar o feriado'],
          ]),
        ],
      },
    }),
    s('montagne', 'noun', {
      definition: 'très haute élévation de terre ou de roche',
      definitionPt: 'elevação muito alta de terra ou de rocha',
      translationPt: 'montanha', english: 'mountain', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ est rose au coucher du soleil.', 'montagne', 'A montanha fica rosa no pôr do sol.'),
        x("Ils passent l'hiver à la ____.", 'montagne', 'Eles passam o inverno na montanha.'),
        x('Il y a de la neige sur les ____.', 'montagnes', 'Tem neve nas montanhas.'),
      ],
      explanation: {
        lead: '**Montagne** é "montanha". O **"gn"** tem o som do nosso "nh".',
        blocks: [
          block('O "gn" é "nh"', 'Vale para muitas palavras.', [
            ['la monta**gn**e', 'a montanha'],
            ['la li**gn**e', 'a linha'],
          ]),
          block('Na praia e na serra', 'O francês passa férias "à la".', [
            ['**à la** montagne', 'na montanha'],
            ['**à la** mer', 'na praia'],
          ]),
        ],
      },
    }),
    s('rivière', 'noun', {
      definition: "cours d'eau qui va vers un autre plus grand",
      definitionPt: 'curso de água que vai para outro maior',
      translationPt: 'rio', english: 'river', gender: 'f', topics: ['nature'],
      examples: [
        x("L'eau de la ____ est transparente.", 'rivière', 'A água do rio é transparente.'),
        x('On se baigne dans la ____.', 'rivière', 'A gente toma banho no rio.'),
        x('Ces ____ naissent dans la montagne.', 'rivières', 'Estes rios nascem na montanha.'),
      ],
      explanation: {
        lead: '**Rivière** é "rio" e é feminina. O rio grande, que chega ao mar, é **fleuve**.',
        blocks: [
          block('Rivière ou fleuve?', 'O destino da água decide.', [
            ['une **rivière**', 'um rio (que cai em outro)'],
            ['un **fleuve**', 'um rio (que chega ao mar)'],
          ]),
        ],
      },
    }),
    s('sable', 'noun', {
      definition: 'petits grains jaunes, sur les plages et dans les déserts',
      definitionPt: 'pequenos grãos amarelos, nas praias e nos desertos',
      translationPt: 'areia', english: 'sand', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ est brûlant à midi.', 'sable', 'A areia queima ao meio-dia.'),
        x('Il y a du ____ dans mes chaussures.', 'sable', 'Tem areia nos meus sapatos.'),
        x('Les ____ du désert bougent avec le vent.', 'sables', 'As areias do deserto se movem com o vento.'),
      ],
      explanation: {
        lead: '**Sable** é "areia" e é masculino. Não confunda com "sabre".',
        blocks: [
          block('De areia: de sable', 'Castelo, duna e tempestade.', [
            ['un château de **sable**', 'um castelo de areia'],
            ['une dune de **sable**', 'uma duna de areia'],
          ]),
        ],
      },
    }),
    s('terre', 'noun', {
      definition: 'sol où poussent les plantes ; aussi, notre planète',
      definitionPt: 'chão onde crescem as plantas; também, o nosso planeta',
      translationPt: 'terra', english: 'earth, ground', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ est rouge dans cette région.', 'terre', 'A terra é vermelha nesta região.'),
        x('La ____ est ronde.', 'Terre', 'A Terra é redonda.'),
        x('Ils vendent leurs ____ à un voisin.', 'terres', 'Eles vendem as terras deles a um vizinho.'),
      ],
      explanation: {
        lead: '**Terre** é "terra", do chão ao planeta. O "rr" raspa na garganta.',
        blocks: [
          block('No chão: par terre', 'Para algo que caiu ou está no piso.', [
            ["c'est tombé **par terre**", 'caiu no chão'],
          ]),
          block('Batata: maçã da terra', 'O nome em francês é uma imagem.', [
            ['une pomme de **terre**', 'uma batata'],
          ]),
        ],
      },
    }),
    s('ciel', 'noun', {
      definition: 'espace bleu au-dessus de nos têtes',
      definitionPt: 'espaço azul acima das nossas cabeças',
      translationPt: 'céu', english: 'sky', gender: 'm', topics: ['nature'],
      examples: [
        x("Le ____ est plein d'étoiles.", 'ciel', 'O céu está cheio de estrelas.'),
        x("Il n'y a pas un nuage dans le ____.", 'ciel', 'Não tem uma nuvem no céu.'),
        x('Regarde ce ____ orange !', 'ciel', 'Olha este céu laranja!', 'i'),
      ],
      explanation: {
        lead: '**Ciel** é "céu". O "l" se ouve de verdade: "siél".',
        blocks: [
          block('Um plural poético', '"Cieux" é raro. Aparece em orações e poemas.', [
            ['le **ciel**', 'o céu'],
            ['les **cieux**', 'os céus'],
          ]),
          block('Arco-íris', 'O nome mostra onde ele aparece.', [
            ['un arc-en-**ciel**', 'um arco-íris'],
          ]),
        ],
      },
    }),
    s('étoile', 'noun', {
      definition: "point brillant qu'on voit la nuit",
      definitionPt: 'ponto brilhante que se vê à noite',
      translationPt: 'estrela', english: 'star', gender: 'f', topics: ['nature'],
      examples: [
        x('Cette ____ brille plus que les autres.', 'étoile', 'Esta estrela brilha mais que as outras.'),
        x('On compte les ____ sur le sable.', 'étoiles', 'A gente conta as estrelas deitado na areia.'),
        x("C'est un hôtel à trois ____.", 'étoiles', 'É um hotel de três estrelas.'),
      ],
      explanation: {
        lead: '**Étoile** é "estrela". O **"oi"** soa "uá": "ê-tuál".',
        blocks: [
          block('De novo o "é" no lugar de "es"', 'Como em école e écrire.', [
            ['une **é**toile', 'uma estrela'],
          ]),
          block('Estrela cadente', 'O francês diz "estrela que corre em fio".', [
            ['une **étoile** filante', 'uma estrela cadente'],
          ]),
        ],
      },
    }),
    s('vent', 'noun', {
      definition: 'air qui bouge',
      definitionPt: 'ar que se move',
      translationPt: 'vento', english: 'wind', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ soulève le sable.', 'vent', 'O vento levanta a areia.'),
        x('Il y a du ____ ce matin.', 'vent', 'Está ventando hoje de manhã.'),
        x('Les ____ du sud sont froids.', 'vents', 'Os ventos do sul são frios.'),
      ],
      explanation: {
        lead: '**Vent** é "vento". O "t" é mudo e **"en"** soa "ã".',
        blocks: [
          block('Está ventando', 'O francês não tem um verbo: usa "il y a".', [
            ['il y a **du vent**', 'está ventando'],
          ]),
          block('Três palavras iguais no som', 'Vent, vend e vends soam "vã".', [
            ['le **vent**', 'o vento'],
            ['il **vend**', 'ele vende'],
          ]),
        ],
      },
    }),
    s('pierre', 'noun', {
      definition: 'morceau dur de roche',
      definitionPt: 'pedaço duro de rocha',
      translationPt: 'pedra', english: 'stone', gender: 'f', topics: ['nature'],
      examples: [
        x('Une grosse ____ ferme le chemin.', 'pierre', 'Uma pedra grande fecha o caminho.'),
        x('Cette maison est en ____.', 'pierre', 'Esta casa é de pedra.'),
        x('Attention aux ____ sur la route.', 'pierres', 'Cuidado com as pedras na estrada.'),
      ],
      explanation: {
        lead: '**Pierre** é "pedra". É também um nome de homem: Pedro!',
        blocks: [
          block('Pedra e Pedro', 'O artigo ou a maiúscula mostra qual é.', [
            ['une **pierre**', 'uma pedra'],
            ['mon ami **Pierre**', 'meu amigo Pedro'],
          ]),
          block('Pedra preciosa', 'A Chapada e Minas são famosas por elas.', [
            ['une **pierre** précieuse', 'uma pedra preciosa'],
          ]),
        ],
      },
    }),
    s('droite', 'noun', {
      definition: 'côté opposé à gauche',
      definitionPt: 'lado oposto à esquerda',
      translationPt: 'direita', english: 'right', gender: 'f', topics: ['places'],
      antonym: ['gauche', 'esquerda'],
      examples: [
        x('Prenez la première rue à ____.', 'droite', 'Pegue a primeira rua à direita.', 'i'),
        x('La plage est sur votre ____.', 'droite', 'A praia fica à sua direita.'),
        x('Serrez à ____, un camion arrive !', 'droite', 'Encoste à direita, vem um caminhão!', 'i'),
      ],
      explanation: {
        lead: '**Droite** é "direita". Uma letra a menos e vira outra coisa: **tout droit** é "reto".',
        blocks: [
          block('Direita ou em frente?', 'O "t" que se ouve faz a diferença.', [
            ['à **droite**', 'à direita'],
            ['tout **droit**', 'em frente, reto'],
          ]),
          block('À direita de', 'Com **"de"** e o lugar.', [
            ['**à droite de** la gare', 'à direita da estação'],
          ]),
        ],
      },
    }),
    s('gauche', 'noun', {
      definition: 'côté du cœur',
      definitionPt: 'lado do coração',
      translationPt: 'esquerda', english: 'left', gender: 'f', topics: ['places'],
      antonym: ['droite', 'direita'],
      examples: [
        x("Tournez à ____ après l'école.", 'gauche', 'Vire à esquerda depois da escola.', 'i'),
        x('Le Jalapão est sur notre ____.', 'gauche', 'O Jalapão está à nossa esquerda.'),
        x('Elle écrit de la main ____.', 'gauche', 'Ela escreve com a mão esquerda.'),
      ],
      explanation: {
        lead: '**Gauche** é "esquerda". Soa "gôx".',
        blocks: [
          block('Lembre de "gauche na vida"', 'O poeta Drummond usou a palavra francesa: "Vai, Carlos! ser gauche na vida".', [
            ['à **gauche**', 'à esquerda'],
          ]),
          block('Esquerda, direita, em frente', 'O kit de sobrevivência.', [
            ['à **gauche**, à **droite**, tout **droit**', 'à esquerda, à direita, em frente'],
          ]),
        ],
      },
    }),
    s('village', 'noun', {
      definition: 'très petite ville, à la campagne',
      definitionPt: 'cidade muito pequena, no campo',
      translationPt: 'vila, povoado', english: 'village', gender: 'm', topics: ['places'],
      examples: [
        x('Le ____ a deux cents habitants.', 'village', 'O povoado tem duzentos habitantes.'),
        x("On achète de l'artisanat au ____.", 'village', 'A gente compra artesanato no povoado.'),
        x('Il y a trois ____ sur cette route.', 'villages', 'Tem três povoados nesta estrada.'),
      ],
      explanation: {
        lead: '**Village** é "vila" ou "povoado". Aqui também **"ll"** soa "l", como em ville.',
        blocks: [
          block('Do menor ao maior', 'Os três tamanhos.', [
            ['un **village**', 'um povoado'],
            ['une **ville**', 'uma cidade'],
            ['une **grande ville**', 'uma cidade grande'],
          ]),
        ],
      },
    }),
    s('essence', 'noun', {
      definition: "liquide qu'on met dans le moteur",
      definitionPt: 'líquido que se põe no motor',
      translationPt: 'gasolina', english: 'gas, petrol', gender: 'f', topics: ['transport'],
      examples: [
        x("Il n'y a plus d'____ !", 'essence', 'Acabou a gasolina!'),
        x("L'____ coûte cher ici.", 'essence', 'A gasolina é cara aqui.'),
        x("Une station d'____, enfin !", 'essence', 'Um posto de gasolina, finalmente!'),
      ],
      explanation: {
        lead: 'Falso amigo: no posto, **essence** é "gasolina".',
        blocks: [
          block('Gasolina ou diesel?', 'Errar custa o motor. Diesel é "gazole" ou "diesel".', [
            ["de l'**essence**", 'gasolina'],
            ['du **gazole**', 'diesel'],
          ]),
          block('Posto de gasolina', 'O nome mais comum é outro.', [
            ['une station-**service**', 'um posto de gasolina'],
          ]),
        ],
      },
    }),
    s('prochain', 'adjective', {
      definition: 'qui vient juste après',
      definitionPt: 'que vem logo depois',
      translationPt: 'próximo', english: 'next', topics: ['time'],
      antonym: ['dernier', 'último, passado'],
      examples: [
        x("On s'arrête au ____ village.", 'prochain', 'A gente para no próximo povoado.'),
        x('La semaine ____, je suis à Paris.', 'prochaine', 'Na semana que vem, eu estou em Paris.'),
        x('Les ____ jours seront chauds.', 'prochains', 'Os próximos dias serão quentes.', 'f'),
      ],
      explanation: {
        lead: '**Prochain** é "próximo" no tempo ou na fila. Perto no espaço é **proche**.',
        blocks: [
          block('Depois do tempo, antes do resto', 'Semana, mês e ano vêm primeiro.', [
            ["l'année **prochaine**", 'o ano que vem'],
            ['le **prochain** arrêt', 'a próxima parada'],
          ]),
          block('Até a próxima!', 'A despedida de quem vai voltar.', [
            ['à la **prochaine** !', 'até a próxima!'],
          ]),
        ],
      },
    }),
    s('haut', 'adjective', {
      definition: 'qui a une grande distance entre le pied et le sommet',
      definitionPt: 'que tem uma grande distância entre a base e o topo',
      translationPt: 'alto', english: 'high', topics: ['descriptions'],
      antonym: ['bas', 'baixo'],
      examples: [
        x('Cette dune est très ____.', 'haute', 'Esta duna é muito alta.'),
        x('Le mur est trop ____ pour lui.', 'haut', 'O muro é alto demais para ele.'),
        x('Les plus ____ montagnes sont blanches.', 'hautes', 'As montanhas mais altas são brancas.'),
      ],
      explanation: {
        lead: '**Haut** é "alto" para coisas. Para pessoas, use **grand**.',
        blocks: [
          block('Coisa alta ou pessoa alta?', 'O português usa a mesma palavra.', [
            ['un mur **haut**', 'um muro alto'],
            ['un homme **grand**', 'um homem alto'],
          ]),
          block('O "h" que não deixa encurtar', 'O "h" é mudo, mas aqui não existe "l\'haut".', [
            ['**le haut** de la page', 'o alto da página'],
            ['en **haut**', 'em cima, lá em cima', 'ɑ̃ o'],
          ]),
        ],
      },
    }),
    s('bas', 'adjective', {
      definition: 'près du sol',
      definitionPt: 'perto do chão',
      translationPt: 'baixo', english: 'low', topics: ['descriptions'],
      antonym: ['haut', 'alto'],
      examples: [
        x('Le plafond est trop ____.', 'bas', 'O teto é baixo demais.'),
        x('La rivière est ____ en août.', 'basse', 'O rio fica baixo em agosto.'),
        x('Les nuages sont ____ ce matin.', 'bas', 'As nuvens estão baixas hoje de manhã.'),
      ],
      explanation: {
        lead: '**Bas** é "baixo" para coisas. Pessoa baixa é **petit**. O "s" é mudo.',
        blocks: [
          block('Coisa baixa ou pessoa baixa?', 'Como em haut e grand.', [
            ['une table **basse**', 'uma mesa baixa'],
            ['un homme **petit**', 'um homem baixo'],
          ]),
          block('Em voz baixa', 'Aqui a palavra não muda.', [
            ['parler tout **bas**', 'falar baixinho'],
          ]),
        ],
      },
    }),
    s('rapide', 'adjective', {
      definition: 'qui va vite',
      definitionPt: 'que vai depressa',
      translationPt: 'rápido', english: 'fast', topics: ['descriptions'],
      antonym: ['lent', 'lento'],
      examples: [
        x('Ce chemin est plus ____.', 'rapide', 'Este caminho é mais rápido.'),
        x('Les chevaux sont très ____.', 'rapides', 'Os cavalos são muito rápidos.'),
        x('Je cherche une réponse ____.', 'rapide', 'Eu procuro uma resposta rápida.'),
      ],
      explanation: {
        lead: '**Rapide** descreve uma coisa rápida. Para dizer como se faz, use **vite**.',
        blocks: [
          block('Rapide ou vite?', 'O português diz "rápido" nos dois casos.', [
            ['une voiture **rapide**', 'um carro rápido'],
            ['elle roule **vite**', 'ele (o carro) anda rápido'],
          ]),
          block('Não muda no feminino', 'Termina em "e".', [
            ['un train **rapide**', 'um trem rápido'],
          ]),
        ],
      },
    }),
    s('lent', 'adjective', {
      definition: 'qui prend beaucoup de temps',
      definitionPt: 'que leva muito tempo',
      translationPt: 'lento', english: 'slow', topics: ['descriptions'],
      antonym: ['rapide', 'rápido'],
      examples: [
        x('Internet est ____ dans ce village.', 'lent', 'A internet é lenta neste povoado.'),
        x('La tortue est ____ sur la terre.', 'lente', 'A tartaruga é lenta na terra.'),
        x('Ces camions sont trop ____.', 'lents', 'Estes caminhões são lentos demais.'),
      ],
      explanation: {
        lead: '**Lent** é "lento". No masculino o "t" é mudo; no feminino ele se ouve.',
        blocks: [
          block('Lento e lenta', '"Lã" e "lãt".', [
            ['un bus **lent**', 'um ônibus lento'],
            ['une voiture **lente**', 'um carro lento'],
          ]),
        ],
      },
    }),
    s('dangereux', 'adjective', {
      definition: 'qui peut faire mal',
      definitionPt: 'que pode machucar',
      translationPt: 'perigoso', english: 'dangerous', topics: ['descriptions'],
      antonym: ['sûr', 'seguro'],
      examples: [
        x('Cette route est ____ la nuit.', 'dangereuse', 'Esta estrada é perigosa à noite.'),
        x("C'est ____ de nager ici ?", 'dangereux', 'É perigoso nadar aqui?'),
        x('Les serpents ne sont pas toujours ____.', 'dangereux', 'As cobras nem sempre são perigosas.'),
      ],
      explanation: {
        lead: '**Dangereux** é "perigoso". Vem de **danger** (perigo).',
        blocks: [
          block('Palavras em "-eux"', 'É o nosso "-oso". O feminino termina em **"-euse"**.', [
            ['danger**eux**', 'perigoso'],
            ['danger**euse**', 'perigosa'],
          ]),
          block('Perigo!', 'A placa que manda parar.', [
            ['**danger** !', 'perigo!'],
          ]),
        ],
      },
    }),
    s('sec', 'adjective', {
      definition: 'sans eau',
      definitionPt: 'sem água',
      translationPt: 'seco', english: 'dry', topics: ['descriptions'],
      antonym: ['mouillé', 'molhado'],
      examples: [
        x("L'air est très ____ en septembre.", 'sec', 'O ar é muito seco em setembro.'),
        x('Mets une chemise ____.', 'sèche', 'Vista uma camisa seca.', 'i'),
        x('Les feuilles ____ font du bruit.', 'sèches', 'As folhas secas fazem barulho.'),
      ],
      explanation: {
        lead: '**Sec** é "seco". O "c" se ouve no masculino e vira "ch" no feminino.',
        blocks: [
          block('Sec e sèche', '"Sék" e "séx".', [
            ['un vin **sec**', 'um vinho seco'],
            ['la peau **sèche**', 'a pele seca'],
          ]),
          block('Secador de cabelo', 'A palavra vem do verbo sécher.', [
            ['un **sèche**-cheveux', 'um secador de cabelo'],
          ]),
        ],
      },
    }),
    s('sauvage', 'adjective', {
      definition: 'qui vit dans la nature, loin des hommes',
      definitionPt: 'que vive na natureza, longe dos homens',
      translationPt: 'selvagem', english: 'wild', topics: ['nature', 'descriptions'],
      examples: [
        x("C'est une région ____.", 'sauvage', 'É uma região selvagem.'),
        x('On voit des animaux ____ ici.', 'sauvages', 'A gente vê animais selvagens aqui.'),
        x('Le camping ____ est interdit.', 'sauvage', 'O acampamento selvagem é proibido.'),
      ],
      explanation: {
        lead: '**Sauvage** é "selvagem". O **"au"** soa "ô" e o "g" soa "j".',
        blocks: [
          block('Onde o "l" virou "u"', 'Várias palavras fizeram esta troca.', [
            ['s**au**vage', 'selvagem'],
            ['**au**tre', 'outro'],
          ]),
          block('Animal selvagem ou de casa', 'O contrário é "domestique".', [
            ['un chat **sauvage**', 'um gato selvagem'],
          ]),
        ],
      },
    }),
    s('lourd', 'adjective', {
      definition: 'difficile à porter',
      definitionPt: 'difícil de carregar',
      translationPt: 'pesado', english: 'heavy', topics: ['descriptions'],
      antonym: ['léger', 'leve'],
      examples: [
        x('Ce sac est trop ____.', 'lourd', 'Esta bolsa está pesada demais.'),
        x('La valise ____ est à moi.', 'lourde', 'A mala pesada é minha.'),
        x('Ces pierres sont très ____.', 'lourdes', 'Estas pedras são muito pesadas.'),
      ],
      explanation: {
        lead: '**Lourd** é "pesado". Não tem nada a ver com "surdo" nem com "louro".',
        blocks: [
          block('Pesado e pesada', 'O "d" só se ouve no feminino.', [
            ['un sac **lourd**', 'uma bolsa pesada'],
            ['une valise **lourde**', 'uma mala pesada'],
          ]),
          block('Tempo abafado', 'Com "il fait", é aquele calor antes da chuva.', [
            ['il fait **lourd**', 'está abafado'],
          ]),
        ],
      },
    }),
  ],
}
