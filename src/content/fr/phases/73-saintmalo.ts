import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 73: Saint-Malo. The corsair port: boats, storms and boarding.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:23'].boss

export const phase73: Phase = {
  id: 'fr:b2:23',
  number: 73,
  cefr: 'B2',
  city: 'Saint-Malo',
  region: 'França',
  arrival: 'As ondas batem na muralha e molham quem ri. Uma mulher de chapéu de três bicos exige ver os documentos do micro-ônibus, com carimbo. Pirata? Nunca mais diga essa palavra aqui.',
  senses: [
    s('aborder', 'verb', {
      definition: "attaquer un bateau en montant dessus ; aussi, commencer à parler d'un sujet ou à quelqu'un",
      definitionPt: 'atacar um barco subindo nele; também, começar a falar de um assunto ou com alguém',
      translationPt: 'abordar', english: 'to board, to approach', topics: ['actions', 'communication'],
      examples: [
        x('On ____ ! Après signature du contrat.', 'aborde', 'Vamos abordar! Depois da assinatura do contrato.'),
        x("Il m'a ____ pour me demander l'heure. Classique.", 'abordée', 'Ele me abordou para perguntar as horas. Clássico.', 'pc'),
        x('Comment ____ le sujet du loyer ?', 'aborder', 'Como abordar o assunto do aluguel?', 'inf'),
      ],
      explanation: {
        lead: '**À** + **bord**: ir para o bordo do outro. De navio, de assunto ou de gente.',
        blocks: [
          block('O começo', 'À primeira vista.', [
            ['au premier **abord**', 'à primeira vista'],
          ]),
        ],
      },
    }),
    s('larguer', 'verb', {
      definition: "détacher les cordes d'un bateau ; aussi, quitter son amoureux (familier)",
      definitionPt: 'soltar as cordas de um barco; também, deixar o namorado (informal)',
      translationPt: 'soltar, dar o fora em', english: 'to cast off, to dump', topics: ['actions', 'feelings'],
      examples: [
        x('____ tout, on part pour Rio !', 'Larguez', 'Soltem tudo, vamos partir para o Rio!', 'i'),
        x("Elle l'a ____ par télégramme.", 'largué', 'Ela deu o fora nele por telegrama.', 'pc'),
        x('Il vient de se faire ____, donne-lui du cidre.', 'larguer', 'Ele acabou de levar um fora, dê sidra a ele.', 'inf'),
      ],
      explanation: {
        lead: '**Je suis largué**: estou perdidinho, não entendi nada.',
        blocks: [
          block('Na aula', 'Subjuntivo, por exemplo.', [
            ['je suis complètement **largué**', 'estou boiando'],
          ]),
        ],
      },
    }),
    s('attaquer', 'verb', {
      definition: "commencer un combat contre quelqu'un",
      definitionPt: 'começar um combate contra alguém',
      translationPt: 'atacar', english: 'to attack', topics: ['actions'],
      antonym: ['défendre', 'defender'],
      examples: [
        x("On ____ à l'aube, après le café.", 'attaque', 'A gente ataca ao amanhecer, depois do café.'),
        x('Une mouette a ____ mon sandwich.', 'attaqué', 'Uma gaivota atacou o meu sanduíche.', 'pc'),
        x('On peut ____ le dessert ?', 'attaquer', 'Podemos atacar a sobremesa?', 'inf'),
      ],
      explanation: {
        lead: 'Vale para inimigo, trabalho e bolo. Na justiça: **attaquer en justice**.',
        blocks: [
          block('Na mesa', 'Garfo na mão.', [
            ['on **attaque** ?', 'vamos atacar?'],
          ]),
        ],
      },
    }),
    s('corsaire', 'noun', {
      definition: "marin qui attaquait les bateaux ennemis avec l'accord du roi",
      definitionPt: 'marinheiro que atacava os barcos inimigos com autorização do rei',
      translationPt: 'corsário', english: 'privateer', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ paie ses impôts, lui.', 'corsaire', 'O corsário paga os seus impostos, ele sim.'),
        x("Surcouf, ____ célèbre, n'aimait pas l'école.", 'corsaire', 'Surcouf, corsário famoso, não gostava da escola.', 'im'),
        x('Les ____ partageaient tout avec le roi.', 'corsaires', 'Os corsários dividiam tudo com o rei.', 'im'),
      ],
      explanation: {
        lead: 'Funcionário público com espada. A autorização: **la lettre de marque**.',
        blocks: [
          block('A calça', 'Até o joelho!', [
            ['un pantalon **corsaire**', 'uma calça corsário'],
          ]),
        ],
      },
    }),
    s('pirate', 'noun', {
      definition: 'bandit de la mer',
      definitionPt: 'bandido do mar',
      translationPt: 'pirata', english: 'pirate', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ a perdu son œil au tricot.', 'pirate', 'O pirata perdeu o olho no tricô.', 'pc'),
        x('Une ____ de six ans exige du chocolat.', 'pirate', 'Uma pirata de seis anos exige chocolate.'),
        x("Les ____ n'ont pas de tampon officiel.", 'pirates', 'Os piratas não têm carimbo oficial.'),
      ],
      explanation: {
        lead: 'Nunca diga à Capitã Jeanne. Do computador: **un pirate informatique**, hacker.',
        blocks: [
          block('Na internet', 'Sem tapa-olho.', [
            ['**pirater** un compte', 'hackear uma conta'],
          ]),
        ],
      },
    }),
    s('butin', 'noun', {
      definition: 'ce que les voleurs ou les soldats emportent',
      definitionPt: 'o que os ladrões ou soldados levam',
      translationPt: 'butim, saque', english: 'loot', gender: 'm', topics: ['money'],
      examples: [
        x('Le ____ : trois bagues et un jambon.', 'butin', 'O saque: três anéis e um presunto.'),
        x('On partage le ____, sans oublier le roi.', 'butin', 'A gente divide o saque, sem esquecer o rei.'),
        x('De beaux ____ enterrés, dit la légende.', 'butins', 'Belos saques enterrados, diz a lenda.'),
      ],
      explanation: {
        lead: 'Pai de **butiner**, que você viu em Valensole: a abelha é uma pequena corsária.',
        blocks: [
          block('A abelha', 'Saque doce.', [
            ["l'abeille **butine**", 'a abelha colhe néctar'],
          ]),
        ],
      },
    }),
    s('coffre', 'noun', {
      definition: "grande boîte solide pour garder des choses ; aussi, arrière d'une voiture",
      definitionPt: 'caixa grande e sólida para guardar coisas; também, parte de trás de um carro',
      translationPt: 'baú, porta-malas', english: 'chest, trunk', gender: 'm', topics: ['home', 'transport'],
      examples: [
        x('Le ____ est plein de factures.', 'coffre', 'O baú está cheio de contas a pagar.'),
        x('Mets les valises dans le ____.', 'coffre', 'Ponha as malas no porta-malas.', 'i'),
        x('Trois ____ sans clé, trop de clés dans ma poche.', 'coffres', 'Três baús sem chave, chaves demais no meu bolso.'),
      ],
      explanation: {
        lead: 'No banco: **un coffre-fort**, cofre-forte. E voz potente: **avoir du coffre** !',
        blocks: [
          block('Voz', 'A de Édith Piaf.', [
            ['elle a du **coffre**', 'ela tem um vozeirão'],
          ]),
        ],
      },
    }),
    s('sabre', 'noun', {
      definition: 'épée courbe',
      definitionPt: 'espada curva',
      translationPt: 'sabre', english: 'sabre', gender: 'm', topics: ['clothes'],
      examples: [
        x('Le ____ sert à couper le gâteau.', 'sabre', 'O sabre serve para cortar o bolo.'),
        x('Range ton ____, on est à table.', 'sabre', 'Guarde o sabre, estamos à mesa.', 'i'),
        x('Deux ____ croisés sur le drapeau.', 'sabres', 'Dois sabres cruzados na bandeira.'),
      ],
      explanation: {
        lead: 'Garrafa de champanhe aberta no golpe: **sabrer le champagne** !',
        blocks: [
          block('Na festa', 'Longe das crianças.', [
            ['**sabrer** le champagne', 'abrir o champanhe com sabre'],
          ]),
        ],
      },
    }),
    s('matelot', 'noun', {
      definition: 'marin simple, sans grade',
      definitionPt: 'marinheiro simples, sem patente',
      translationPt: 'marujo', english: 'sailor', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ lave le pont en chantant faux.', 'matelot', 'O marujo lava o convés cantando desafinado.'),
        x('Un ____ amoureux dans chaque port.', 'matelot', 'Um marujo apaixonado em cada porto.'),
        x('Les ____ dorment dans des hamacs.', 'matelots', 'Os marujos dormem em redes.'),
      ],
      explanation: {
        lead: 'Do holandês "companheiro de cama": dividiam a rede em turnos! No mar, **le pont** é o convés.',
        blocks: [
          block('O convés', 'Não é ponte!', [
            ['tout le monde sur le **pont** !', 'todos no convés!'],
          ]),
        ],
      },
    }),
    s('mât', 'noun', {
      definition: 'grand poteau qui porte les voiles',
      definitionPt: 'poste grande que segura as velas',
      translationPt: 'mastro', english: 'mast', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ craque, le capitaine sourit.', 'mât', 'O mastro range, o capitão sorri.'),
        x('Il grimpe au ____ pour avoir du réseau.', 'mât', 'Ele sobe no mastro para ter sinal.'),
        x("Trois ____ à l'horizon : amis ou ennemis ?", 'mâts', 'Três mastros no horizonte: amigos ou inimigos?'),
      ],
      explanation: {
        lead: '"T" mudo: "má", como **ma** e **m\'as**. Um navio: **un trois-mâts**.',
        blocks: [
          block('Mesmo som', 'No bolso ou no barco.', [
            ['**ma** corde, le **mât**', 'minha corda, o mastro'],
          ]),
        ],
      },
    }),
    s('cale', 'noun', {
      definition: "partie basse d'un bateau où l'on met les marchandises",
      definitionPt: 'parte baixa de um barco onde se põem as mercadorias',
      translationPt: 'porão (de navio)', english: 'hold', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ sent le poisson et la liberté.', 'cale', 'O porão cheira a peixe e a liberdade.'),
        x('Un chat clandestin dort dans la ____.', 'cale', 'Um gato clandestino dorme no porão.'),
        x('Les ____ sont pleines de morue.', 'cales', 'Os porões estão cheios de bacalhau.'),
      ],
      explanation: {
        lead: 'Porão de casa: **la cave**. Sem dinheiro, na gíria: **être à fond de cale**.',
        blocks: [
          block('De casa', 'Vinhos e aranhas.', [
            ['la **cave** de la maison', 'o porão da casa'],
          ]),
        ],
      },
    }),
    s('gouvernail', 'noun', {
      definition: 'pièce qui sert à diriger un bateau',
      definitionPt: 'peça que serve para dirigir um barco',
      translationPt: 'leme', english: 'rudder', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ est bloqué : on fait des ronds.', 'gouvernail', 'O leme travou: estamos andando em círculos.'),
        x('Tiens le ____, je finis mon cidre.', 'gouvernail', 'Segure o leme, vou terminar a minha sidra.', 'i'),
        x("Sans ____, l'équipage vote.", 'gouvernail', 'Sem leme, a tripulação vota.'),
      ],
      explanation: {
        lead: 'Do mesmo **gouverner** dos presidentes: dirigir o navio, dirigir o país. A roda: **la barre**.',
        blocks: [
          block('Quem manda', 'Mãos firmes.', [
            ['tenir la **barre**', 'estar no comando'],
          ]),
        ],
      },
    }),
    s('digue', 'noun', {
      definition: 'mur qui protège la terre contre la mer',
      definitionPt: 'muro que protege a terra contra o mar',
      translationPt: 'dique, quebra-mar', english: 'sea wall', gender: 'f', topics: ['places', 'nature'],
      examples: [
        x('On marche sur la ____ à marée haute.', 'digue', 'A gente anda no quebra-mar na maré alta.'),
        x('La ____ a tenu, mes cheveux non.', 'digue', 'O quebra-mar aguentou, o meu cabelo não.', 'pc'),
        x('Les ____ sont bordées de gros troncs.', 'digues', 'Os diques são cercados de troncos grossos.'),
      ],
      explanation: {
        lead: 'Os troncos na praia quebram as ondas: três mil, há séculos! **Les brise-lames**.',
        blocks: [
          block('Quebra-ondas', 'Troncos em fila.', [
            ['un **brise**-lames', 'um quebra-mar'],
          ]),
        ],
      },
    }),
    s('mouette', 'noun', {
      definition: 'oiseau blanc de la mer, au cri fort',
      definitionPt: 'ave branca do mar, de grito forte',
      translationPt: 'gaivota', english: 'seagull', gender: 'f', topics: ['animals'],
      examples: [
        x("La ____ vole une gaufre et s'excuse peu.", 'mouette', 'A gaivota rouba um waffle e quase não se desculpa.'),
        x('Une ____ sur chaque lampadaire.', 'mouette', 'Uma gaivota em cada poste.'),
        x("Les ____ rient, c'est leur métier.", 'mouettes', 'As gaivotas riem, é a profissão delas.'),
      ],
      explanation: {
        lead: 'A grandalhona e folgada é **un goéland**. **La mouette rieuse** ri mesmo.',
        blocks: [
          block('A grandalhona', 'Esconda a batata frita.', [
            ['un **goéland** voleur', 'uma gaivotona ladra'],
          ]),
        ],
      },
    }),
    s('perroquet', 'noun', {
      definition: 'oiseau coloré qui répète les mots',
      definitionPt: 'ave colorida que repete as palavras',
      translationPt: 'papagaio', english: 'parrot', gender: 'm', topics: ['animals'],
      examples: [
        x('Le ____ connaît tous les gros mots.', 'perroquet', 'O papagaio conhece todos os palavrões.'),
        x("Un ____ sur l'épaule, une tache sur la veste.", 'perroquet', 'Um papagaio no ombro, uma mancha no casaco.'),
        x('Deux ____ répètent la même dispute.', 'perroquets', 'Dois papagaios repetem a mesma briga.'),
      ],
      explanation: {
        lead: 'Também um drinque verde: pastis com hortelã! No Brasil, o nosso ganha um pé.',
        blocks: [
          block('Decorar sem entender', 'Não faça isso com o francês.', [
            ['répéter comme un **perroquet**', 'repetir como um papagaio'],
          ]),
        ],
      },
    }),
    s('cidre', 'noun', {
      definition: 'boisson alcoolisée à base de pommes',
      definitionPt: 'bebida alcoólica à base de maçã',
      translationPt: 'sidra', english: 'cider', gender: 'm', topics: ['food'],
      examples: [
        x('Un ____ brut dans un bol, à la bretonne.', 'cidre', 'Uma sidra seca numa tigela, à moda bretã.'),
        x('Du ____ doux pour le mousse.', 'cidre', 'Sidra doce para o grumete.'),
        x('Trois ____, et le port tourne.', 'cidres', 'Três sidras, e o porto gira.'),
      ],
      explanation: {
        lead: 'Em tigela, **la bolée**! O par oficial: **une crêpe et une bolée**.',
        blocks: [
          block('Na tigela', 'Com crepe.', [
            ['une **bolée** de cidre', 'uma tigela de sidra'],
          ]),
        ],
      },
    }),
    s('breton', 'adjective', {
      definition: "de la région de l'ouest de la France, au bord de la mer",
      definitionPt: 'da região oeste da França, à beira-mar',
      translationPt: 'bretão', english: 'Breton', topics: ['places', 'people'],
      examples: [
        x('Un gâteau ____ : du beurre, puis du beurre.', 'breton', 'Um bolo bretão: manteiga, depois manteiga.'),
        x('Une pluie ____ ne mouille que les autres.', 'bretonne', 'Uma chuva bretã só molha os outros.'),
        x('Des mots ____ dans la chanson : kenavo !', 'bretons', 'Palavras bretãs na música: kenavo!'),
      ],
      explanation: {
        lead: 'Língua celta, prima do galês. **Kenavo**: tchau! E a bandeira está em todo lugar.',
        blocks: [
          block('O ditado', 'Resposta aos turistas.', [
            ['il pleut, mais il fait **beau** plusieurs fois par jour', 'chove, mas faz sol várias vezes por dia'],
          ]),
        ],
      },
    }),
    s('redoutable', 'adjective', {
      definition: "qui fait peur parce qu'il est très fort",
      definitionPt: 'que dá medo porque é muito forte',
      translationPt: 'temível', english: 'formidable', topics: ['descriptions', 'people'],
      examples: [
        x('Une capitaine ____ et très polie.', 'redoutable', 'Uma capitã temível e muito educada.'),
        x('Son arme ____ : le silence.', 'redoutable', 'A arma temível dela: o silêncio.'),
        x('Des vagues ____ en septembre.', 'redoutables', 'Ondas temíveis em setembro.'),
      ],
      explanation: {
        lead: 'De **redouter**, temer. No inglês **redoubtable** é o mesmo.',
        blocks: [
          block('O verbo', 'O exame, por exemplo.', [
            ["je **redoute** l'examen", 'temo a prova'],
          ]),
        ],
      },
    }),
    s('avide', 'adjective', {
      definition: "qui veut trop une chose, surtout l'argent",
      definitionPt: 'que quer demais uma coisa, principalmente dinheiro',
      translationPt: 'ávido, ganancioso', english: 'greedy', topics: ['descriptions', 'people'],
      antonym: ['généreux', 'generoso'],
      examples: [
        x('Un pirate ____ garde même les miettes.', 'avide', 'Um pirata ganancioso guarda até as migalhas.'),
        x('Elle est ____ de nouvelles du large.', 'avide', 'Ela é ávida por notícias do alto-mar.'),
        x('Des mains ____ sur la carte au trésor.', 'avides', 'Mãos ávidas no mapa do tesouro.'),
      ],
      explanation: {
        lead: 'Com **de**. Sem o "a", vira **vide**, vazio. É o que sobra depois dele.',
        blocks: [
          block('Vazio', 'O cofre.', [
            ['le coffre est **vide**', 'o baú está vazio'],
          ]),
        ],
      },
    }),
    s('sanglant', 'adjective', {
      definition: 'avec beaucoup de sang',
      definitionPt: 'com muito sangue',
      translationPt: 'sangrento', english: 'bloody', topics: ['descriptions'],
      examples: [
        x('Un combat ____ pour la dernière crêpe.', 'sanglant', 'Um combate sangrento pelo último crepe.'),
        x('Une histoire ____, racontée au goûter.', 'sanglante', 'Uma história sangrenta, contada no lanche da tarde.'),
        x('Des mots ____ entre deux amiraux.', 'sanglants', 'Palavras cruéis entre dois almirantes.'),
      ],
      explanation: {
        lead: 'Bife é **saignant**, lábio também; batalha é **sanglant**. O mesmo sangue.',
        blocks: [
          block('O bife', 'No restaurante.', [
            ['un steak **saignant**', 'um bife malpassado'],
          ]),
        ],
      },
    }),
    s('chanceux', 'adjective', {
      definition: 'qui a de la chance',
      definitionPt: 'que tem sorte',
      translationPt: 'sortudo', english: 'lucky', topics: ['people', 'descriptions'],
      antonym: ['malchanceux', 'azarado'],
      examples: [
        x('Un marin ____ : il ne sait pas nager.', 'chanceux', 'Um marinheiro sortudo: ele não sabe nadar.'),
        x('Tu es ____, le vent a tourné.', 'chanceuse', 'Você é sortuda, o vento virou.'),
        x('Les ____ ont vu un dauphin.', 'chanceux', 'Os sortudos viram um golfinho.', 'pc'),
      ],
      explanation: {
        lead: 'No dia a dia, prefere-se o verbo: **avoir de la chance**. **Quel veinard !**',
        blocks: [
          block('Gíria', 'Com inveja amigável.', [
            ['quel **veinard** !', 'que sortudo!'],
          ]),
        ],
      },
    }),
    s('maritime', 'adjective', {
      definition: 'qui concerne la mer',
      definitionPt: 'que diz respeito ao mar',
      translationPt: 'marítimo', english: 'maritime', topics: ['nature', 'transport'],
      examples: [
        x('Un musée ____ où tout balance un peu.', 'maritime', 'Um museu marítimo onde tudo balança um pouco.'),
        x("Une gare ____ pour l'Angleterre.", 'maritime', 'Uma estação marítima para a Inglaterra.'),
        x('Des pins ____ couchés par le vent.', 'maritimes', 'Pinheiros-marítimos deitados pelo vento.'),
      ],
      explanation: {
        lead: 'Terra e mar juntos na mesma palavra? **Le trait de côte**, que muda a cada maré.',
        blocks: [
          block('Navio, não trem', 'Fila de carros.', [
            ['prendre le **ferry**', 'pegar a balsa'],
          ]),
        ],
      },
    }),
    s('bagarreur', 'noun', {
      definition: 'personne qui aime se battre',
      definitionPt: 'pessoa que gosta de brigar',
      translationPt: 'brigão', english: 'brawler', gender: 'm', topics: ['people'],
      examples: [
        x('Ce ____ tricote le soir.', 'bagarreur', 'Esse brigão faz tricô à noite.'),
        x('Une ____ de vingt centimètres : ma chatte.', 'bagarreuse', 'Uma brigona de vinte centímetros: a minha gata.'),
        x('Les ____ dorment dans la cale.', 'bagarreurs', 'Os brigões dormem no porão.'),
      ],
      explanation: {
        lead: 'De **bagarre**, que você viu em Marselha. Feminino **-euse**.',
        blocks: [
          block('O verbo', 'Não na escola!', [
            ['se **bagarrer** pour rien', 'brigar por nada'],
          ]),
        ],
      },
    }),
    s('rebelle', 'adjective', {
      definition: "qui refuse d'obéir",
      definitionPt: 'que se recusa a obedecer',
      translationPt: 'rebelde', english: 'rebellious', topics: ['people', 'descriptions'],
      antonym: ['obéissant', 'obediente'],
      examples: [
        x('Un cheveu ____ a gagné la bataille.', 'rebelle', 'Um fio rebelde ganhou a batalha.', 'pc'),
        x('Une province ____ et têtue.', 'rebelle', 'Uma província rebelde e teimosa.'),
        x('Des matelots ____ réclament du fromage.', 'rebelles', 'Marujos rebeldes exigem queijo.'),
      ],
      explanation: {
        lead: 'Igual nos dois gêneros. O verbo: **se rebeller**; o nome: **la rébellion**, com acento!',
        blocks: [
          block('Mecha', 'Cabelo de manhã.', [
            ['une mèche **rebelle**', 'uma mecha rebelde'],
          ]),
        ],
      },
    }),
    s('abordage', 'noun', {
      definition: "attaque d'un bateau en montant à bord",
      definitionPt: 'ataque a um barco subindo a bordo',
      translationPt: 'abordagem', english: 'boarding', gender: 'm', topics: ['actions', 'transport'],
      examples: [
        x("À l'____ ! En file indienne, s'il vous plaît.", 'abordage', 'Ao ataque! Em fila indiana, por favor.'),
        x("L'____ a duré moins que la réunion.", 'abordage', 'A abordagem durou menos que a reunião.', 'pc'),
        x('Trois ____ et pas une égratignure.', 'abordages', 'Três abordagens e nem um arranhão.'),
      ],
      explanation: {
        lead: "O grito: **à l'abordage !** Hoje serve para o bufê do hotel.",
        blocks: [
          block('Diante do bufê', 'Prato na mão.', [
            ["à l'**abordage** !", 'ao ataque!'],
          ]),
        ],
      },
    }),
    s('mutinerie', 'noun', {
      definition: 'révolte de marins ou de soldats contre leur chef',
      definitionPt: 'revolta de marinheiros ou soldados contra o chefe',
      translationPt: 'motim', english: 'mutiny', gender: 'f', topics: ['people', 'actions'],
      examples: [
        x('Une ____ pour une histoire de soupe.', 'mutinerie', 'Um motim por causa de uma sopa.'),
        x('La ____ a voté contre elle-même.', 'mutinerie', 'O motim votou contra si mesmo.', 'pc'),
        x('Les ____ commencent à voix basse.', 'mutineries', 'Os motins começam em voz baixa.'),
      ],
      explanation: {
        lead: 'Quem participa: **un mutin**. Mas **un sourire mutin** é travesso!',
        blocks: [
          block('Travesso', 'Nada de revolta.', [
            ['un sourire **mutin**', 'um sorriso travesso'],
          ]),
        ],
      },
    }),
    s('cap', 'noun', {
      definition: "direction d'un bateau ; aussi, pointe de terre dans la mer",
      definitionPt: 'direção de um barco; também, ponta de terra no mar',
      translationPt: 'rumo, cabo', english: 'course, cape', gender: 'm', topics: ['transport', 'nature'],
      examples: [
        x('Changez de ____, il y a un café à droite.', 'cap', 'Mudem de rumo, tem um café à direita.', 'i'),
        x('On passe le ____ Fréhel au soleil levant.', 'cap', 'A gente passa o cabo Fréhel ao nascer do sol.'),
        x('Deux ____ plus loin, la pluie.', 'caps', 'Dois cabos adiante, a chuva.'),
      ],
      explanation: {
        lead: '**Mettre le cap sur**: rumar para. **T\'es cap ?**: "você tem coragem?"',
        blocks: [
          block('Desafio', 'De criança.', [
            ["t'es **cap** ou pas **cap** ?", 'você topa ou não topa?'],
          ]),
        ],
      },
    }),
    s('longue-vue', 'noun', {
      definition: 'instrument pour voir loin en mer',
      definitionPt: 'instrumento para ver longe no mar',
      translationPt: 'luneta', english: 'spyglass', gender: 'f', topics: ['transport'],
      examples: [
        x('Dans la ____, je vois ton œil.', 'longue-vue', 'Na luneta, estou vendo o seu olho.'),
        x('Sa ____ ne quitte pas la plage.', 'longue-vue', 'A luneta dele não sai da praia.'),
        x('Deux ____ et une seule baleine.', 'longues-vues', 'Duas lunetas e uma só baleia.'),
      ],
      explanation: {
        lead: 'No plural, os dois mudam. De teatro ou corrida: **des jumelles**, binóculo... e gêmeas!',
        blocks: [
          block('Gêmeas', 'Um par.', [
            ['des **jumelles**', 'um binóculo (ou gêmeas)'],
          ]),
        ],
      },
    }),
    s('embruns', 'noun', {
      definition: "petites gouttes d'eau de mer dans le vent",
      definitionPt: 'gotinhas de água do mar no vento',
      translationPt: 'borrifos do mar, maresia', english: 'sea spray', gender: 'm', topics: ['nature'],
      examples: [
        x('Les ____ salent les lunettes et les lèvres.', 'embruns', 'Os borrifos salgam os óculos e os lábios.'),
        x("Un café, des ____, et rien d'autre.", 'embruns', 'Um café, borrifos do mar, e mais nada.'),
        x('Sous les ____, elle signe un traité.', 'embruns', 'Debaixo dos borrifos, ela assina um tratado.'),
      ],
      explanation: {
        lead: "Quase sempre no plural. O cheiro do mar: **l'air marin** ou **l'air iodé**.",
        blocks: [
          block('O cheiro', 'Encha os pulmões.', [
            ["l'air **iodé**", 'a maresia'],
          ]),
        ],
      },
    }),
    s('jambe de bois', 'noun', {
      definition: "membre artificiel d'un vieux marin",
      definitionPt: 'membro artificial de um velho marinheiro',
      translationPt: 'perna de pau', english: 'wooden leg', gender: 'f', topics: ['health', 'clothes'],
      examples: [
        x('Sa ____ cache une bouteille.', 'jambe de bois', 'A perna de pau dele esconde uma garrafa.'),
        x('Une ____ sur du carrelage : toc, toc.', 'jambe de bois', 'Uma perna de pau no piso: toc, toc.'),
        x('Deux ____ et il danse encore.', 'jambes de bois', 'Duas pernas de pau e ele ainda dança.'),
      ],
      explanation: {
        lead: 'Inútil: **un cautère sur une jambe de bois**, curativo em perna de pau.',
        blocks: [
          block('Inútil', 'Imagem perfeita.', [
            ['ça ne sert à **rien**', 'não serve para nada'],
          ]),
        ],
      },
    }),
    s('poupe', 'noun', {
      definition: "arrière d'un bateau",
      definitionPt: 'parte de trás de um barco',
      translationPt: 'popa', english: 'stern', gender: 'f', topics: ['transport'],
      antonym: ['proue', 'proa'],
      examples: [
        x("La ____ porte son nom en lettres d'or.", 'poupe', 'A popa traz o nome dele em letras de ouro.'),
        x("Il dort à la ____, à l'abri du vent.", 'poupe', 'Ele dorme na popa, ao abrigo do vento.'),
        x('Des lanternes à la ____ pour la fête.', 'poupe', 'Lanternas na popa para a festa.'),
      ],
      explanation: {
        lead: 'Você já teve **le vent en poupe** em Mônaco: vento por trás empurra.',
        blocks: [
          block('Vento em popa', 'Tudo dá certo.', [
            ['avoir le vent en **poupe**', 'ir de vento em popa'],
          ]),
        ],
      },
    }),
    s('proue', 'noun', {
      definition: "avant d'un bateau",
      definitionPt: 'parte da frente de um barco',
      translationPt: 'proa', english: 'bow', gender: 'f', topics: ['transport'],
      antonym: ['poupe', 'popa'],
      examples: [
        x('À la ____, les bras ouverts, comme au cinéma.', 'proue', 'Na proa, de braços abertos, como no cinema.'),
        x('Une sirène en bois sous la ____.', 'proue', 'Uma sereia de madeira debaixo da proa.'),
        x('Deux ____ se touchent, deux excuses.', 'proues', 'Duas proas se tocam, duas desculpas.'),
      ],
      explanation: {
        lead: '**Une figure de proue**: a escultura da frente e o líder de um movimento.',
        blocks: [
          block('Líder', 'Rosto da causa.', [
            ['une figure de **proue**', 'uma figura de proa'],
          ]),
        ],
      },
    }),
    s('amiral', 'noun', {
      definition: "chef d'une armée sur la mer",
      definitionPt: 'chefe de um exército no mar',
      translationPt: 'almirante', english: 'admiral', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("L'____ a le mal de mer, chut.", 'amiral', 'O almirante enjoa no mar, psiu.'),
        x('Un ____ à la retraite dirige la chorale.', 'amiral', 'Um almirante aposentado dirige o coral.'),
        x('Les ____ se saluent, les flottes attendent.', 'amiraux', 'Os almirantes se cumprimentam, as frotas esperam.'),
      ],
      explanation: {
        lead: 'Do árabe **amir**, comandante. Plural **amiraux**. O carro-chefe: **le navire amiral**.',
        blocks: [
          block('Também a loja', 'A principal da marca.', [
            ['le navire **amiral**', 'o carro-chefe'],
          ]),
        ],
      },
    }),
    s('flotte', 'noun', {
      definition: 'ensemble de bateaux ; aussi, eau (familier)',
      definitionPt: 'conjunto de barcos; também, água (informal)',
      translationPt: 'frota, água', english: 'fleet, water', gender: 'f', topics: ['transport', 'nature'],
      examples: [
        x('La ____ part à la marée de cinq heures.', 'flotte', 'A frota parte com a maré das cinco.'),
        x('Il tombe de la ____ depuis mardi !', 'flotte', 'Está caindo água desde terça!'),
        x('Deux ____ ennemies, un même brouillard.', 'flottes', 'Duas frotas inimigas, um mesmo nevoeiro.'),
      ],
      explanation: {
        lead: 'Na gíria, água: da torneira ou do céu. **Flotter**: boiar e... chover!',
        blocks: [
          block('Chove', 'Bretanha pura.', [
            ['il **flotte** !', 'está chovendo!'],
          ]),
        ],
      },
    }),
    s('cordage', 'noun', {
      definition: "grosse corde d'un bateau",
      definitionPt: 'corda grossa de um barco',
      translationPt: 'cabo, cordame', english: 'rope', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ brûle les mains du nouveau.', 'cordage', 'O cabo queima as mãos do novato.'),
        x('Il se balance au ____ et rate le bateau.', 'cordage', 'Ele se balança no cabo e erra o barco.'),
        x('Des ____ roulés comme des escargots.', 'cordages', 'Cabos enrolados como caracóis.'),
      ],
      explanation: {
        lead: 'Superstição: em navio não se diz **corde**, a da forca! Cada uma tem um nome.',
        blocks: [
          block('Nem coelho', 'Outra palavra proibida a bordo.', [
            ['le **lapin** porte malheur en mer', 'coelho dá azar no mar'],
          ]),
        ],
      },
    }),
    s('nœud', 'noun', {
      definition: "corde passée dans une boucle et serrée ; aussi, vitesse d'un bateau",
      definitionPt: 'corda passada num laço e apertada; também, velocidade de um barco',
      translationPt: 'nó', english: 'knot', gender: 'm', topics: ['clothes', 'transport'],
      examples: [
        x('Un ____ marin pour fermer mon sac de chips.', 'nœud', 'Um nó de marinheiro para fechar o meu saco de batatinhas.'),
        x('Le ferry file à vingt ____.', 'nœuds', 'A balsa corre a vinte nós.'),
        x("J'ai un ____ dans la gorge.", 'nœud', 'Estou com um nó na garganta.'),
      ],
      explanation: {
        lead: 'O "d" é mudo e "œu" soa "ê" fechado: "nê". A gravata-borboleta: **un nœud papillon**!',
        blocks: [
          block('A gravata', 'Borboleta de novo.', [
            ['un **nœud** papillon', 'uma gravata-borboleta'],
          ]),
        ],
      },
    }),
    s('moussaillon', 'noun', {
      definition: 'très jeune marin (familier)',
      definitionPt: 'marinheiro muito jovem (informal)',
      translationPt: 'grumete', english: 'cabin boy', gender: 'm', topics: ['people', 'work'],
      examples: [
        x("Le ____ épluche et rêve d'être capitaine.", 'moussaillon', 'O grumete descasca batatas e sonha em ser capitão.'),
        x('Alors, ____, on a peur des vagues ?', 'moussaillon', 'E então, grumete, está com medo das ondas?'),
        x('Deux ____ ont caché le sabre du chef.', 'moussaillons', 'Dois grumetes esconderam o sabre do chefe.', 'pc'),
      ],
      explanation: {
        lead: 'De **mousse**: aqui o garoto do navio, e não a de chocolate!',
        blocks: [
          block('A de chocolate', 'Mais gostosa.', [
            ['une **mousse** au chocolat', 'uma musse de chocolate'],
          ]),
        ],
      },
    }),
    s('tatouage', 'noun', {
      definition: "dessin à l'encre sous la peau",
      definitionPt: 'desenho a tinta debaixo da pele',
      translationPt: 'tatuagem', english: 'tattoo', gender: 'm', topics: ['clothes'],
      examples: [
        x('Son ____ dit « maman » avec une faute.', 'tatouage', 'A tatuagem dele diz "mamãe" com um erro.'),
        x("Un ____ d'ancre sur le bras de mamie.", 'tatouage', 'Uma tatuagem de âncora no braço da vovó.'),
        x('Ses ____ racontent ses ports.', 'tatouages', 'As tatuagens dele contam os portos por onde passou.'),
      ],
      explanation: {
        lead: 'Do taitiano **tatau**, trazido pelos marinheiros. Arrependeu? Laser.',
        blocks: [
          block('O verbo', 'Dói um pouco.', [
            ['se faire **tatouer**', 'fazer uma tatuagem'],
          ]),
        ],
      },
    }),
    s('bandeau', 'noun', {
      definition: "bande de tissu sur l'œil ou autour de la tête",
      definitionPt: 'faixa de tecido no olho ou em volta da cabeça',
      translationPt: 'tapa-olho, faixa', english: 'eye patch, headband', gender: 'm', topics: ['clothes'],
      examples: [
        x("Le ____ change d'œil selon les jours.", 'bandeau', 'O tapa-olho troca de olho conforme o dia.'),
        x('Un ____ rose pour courir sur la digue.', 'bandeau', 'Uma faixa rosa para correr no quebra-mar.'),
        x("Des ____ publicitaires sur l'écran.", 'bandeaux', 'Faixas publicitárias na tela.'),
      ],
      explanation: {
        lead: 'Truque real: um olho no escuro já enxerga dentro do porão!',
        blocks: [
          block('A da justiça', 'Nos olhos dela.', [
            ['les yeux **bandés**', 'de olhos vendados'],
          ]),
        ],
      },
    }),
    s('crochet', 'noun', {
      definition: 'pièce de métal courbe ; aussi, tricot avec une seule aiguille ; aussi, détour',
      definitionPt: 'peça curva de metal; também, tricô com uma só agulha; também, desvio',
      translationPt: 'gancho, crochê', english: 'hook, crochet', gender: 'm', topics: ['clothes', 'home'],
      examples: [
        x('Avec son ____, il se gratte prudemment.', 'crochet', 'Com o gancho, ele se coça com cuidado.'),
        x('Une couverture au ____ pour le perroquet.', 'crochet', 'Uma manta de crochê para o papagaio.'),
        x('On fait un ____ par la crêperie.', 'crochet', 'A gente faz um desvio pela creperia.'),
      ],
      explanation: {
        lead: 'Capitão Gancho é **le capitaine Crochet**! Na escrita, **les crochets** são os colchetes.',
        blocks: [
          block('O vilão', 'Tique, taque.', [
            ['le capitaine **Crochet**', 'o Capitão Gancho'],
          ]),
        ],
      },
    }),
    s('embarcation', 'noun', {
      definition: 'petit bateau',
      definitionPt: 'barco pequeno',
      translationPt: 'embarcação', english: 'small boat', gender: 'f', topics: ['transport'],
      examples: [
        x('Une ____ pour six, on est onze.', 'embarcation', 'Uma embarcação para seis, somos onze.'),
        x("L'____ prend l'eau, prends un seau.", 'embarcation', 'A embarcação está fazendo água, pegue um balde.'),
        x('Des ____ colorées dorment sur le sable.', 'embarcations', 'Embarcações coloridas dormem na areia.'),
      ],
      explanation: {
        lead: "De **barque**. No aeroporto: **l'embarquement**, porta 12.",
        blocks: [
          block('No aeroporto', 'Última chamada.', [
            ["la porte d'**embarquement**", 'o portão de embarque'],
          ]),
        ],
      },
    }),
    s('chavirer', 'verb', {
      definition: "se retourner dans l'eau, pour un bateau",
      definitionPt: 'virar na água, no caso de um barco',
      translationPt: 'virar, emborcar', english: 'to capsize', topics: ['transport', 'nature'],
      examples: [
        x('La barque ____ au premier éternuement.', 'chavire', 'O barco vira no primeiro espirro.'),
        x('On a ____ à deux mètres du port.', 'chaviré', 'A gente virou a dois metros do porto.', 'pc'),
        x('Son regard me fait ____.', 'chavirer', 'O olhar dele me desnorteia.', 'inf'),
      ],
      explanation: {
        lead: 'No coração também: **chaviré**, de pernas para o ar.',
        blocks: [
          block('Apaixonado', 'Sem colete.', [
            ["j'ai le cœur **chaviré**", 'estou de coração revirado'],
          ]),
        ],
      },
    }),
    s('noyade', 'noun', {
      definition: "mort dans l'eau parce qu'on ne peut plus respirer",
      definitionPt: 'morte na água porque não se consegue mais respirar',
      translationPt: 'afogamento', english: 'drowning', gender: 'f', topics: ['health', 'nature'],
      examples: [
        x('Il a évité la ____ grâce à un tonneau.', 'noyade', 'Ele evitou o afogamento graças a um barril.', 'pc'),
        x('Les ____ arrivent souvent en silence.', 'noyades', 'Os afogamentos muitas vezes acontecem em silêncio.'),
        x('Apprends les gestes contre la ____.', 'noyade', 'Aprenda os gestos contra o afogamento.', 'i'),
      ],
      explanation: {
        lead: 'Do verbo **se noyer**. Você já viu **noyer le poisson** com o detetive!',
        blocks: [
          block("Em copo d'água", 'Igual a nós.', [
            ["se **noyer** dans un verre d'eau", "afogar-se num copo d'água"],
          ]),
        ],
      },
    }),
    s('bâbord', 'noun', {
      definition: "côté gauche d'un bateau, quand on regarde devant",
      definitionPt: 'lado esquerdo de um barco, olhando para a frente',
      translationPt: 'bombordo', english: 'port side', gender: 'm', topics: ['transport', 'places'],
      antonym: ['tribord', 'estibordo'],
      examples: [
        x('Terre à ____ ! Non, une baleine !', 'bâbord', 'Terra a bombordo! Não, uma baleia!'),
        x('Penche-toi à ____, doucement.', 'bâbord', 'Incline-se a bombordo, devagar.', 'i'),
        x('Une lumière rouge brille à ____.', 'bâbord', 'Uma luz vermelha brilha a bombordo.'),
      ],
      explanation: {
        lead: 'Truque francês: **batterie**, "ba-tri". **Ba**bord à esquerda, **tri**bord à direita!',
        blocks: [
          block('O truque', 'Olhando para a frente.', [
            ['**ba**-**tri**', 'esquerda-direita'],
          ]),
        ],
      },
    }),
    s('tribord', 'noun', {
      definition: "côté droit d'un bateau, quand on regarde devant",
      definitionPt: 'lado direito de um barco, olhando para a frente',
      translationPt: 'estibordo', english: 'starboard', gender: 'm', topics: ['transport', 'places'],
      antonym: ['bâbord', 'bombordo'],
      examples: [
        x("Un iceberg à ____, et l'orchestre joue.", 'tribord', 'Um iceberg a estibordo, e a orquestra toca.'),
        x('Tout le monde à ____, le bateau penche !', 'tribord', 'Todo mundo a estibordo, o barco está adernando!'),
        x('Les cabines de ____ voient le coucher du soleil.', 'tribord', 'As cabines de estibordo veem o pôr do sol.'),
      ],
      explanation: {
        lead: 'Luz verde deste lado, vermelha do outro. Assim, à noite, ninguém bate.',
        blocks: [
          block('Virar tudo', 'Direção total.', [
            ['la barre à **tribord** toute !', 'leme todo a estibordo!'],
          ]),
        ],
      },
    }),
    s("s'évader", 'verb', {
      definition: "s'enfuir de prison ; aussi, oublier la routine",
      definitionPt: 'fugir da prisão; também, esquecer a rotina',
      translationPt: 'fugir, evadir-se', english: 'to escape', topics: ['actions'],
      examples: [
        x("Il s'____ par la fenêtre, comme le dimanche.", 'évade', 'Ele foge pela janela, como todo domingo.'),
        x('Trois homards se sont ____ de la cuisine.', 'évadés', 'Três lagostas fugiram da cozinha.', 'pc'),
        x("Lire, c'est s'____ sans payer l'hôtel.", 'évader', 'Ler é escapar sem pagar hotel.', 'inf'),
      ],
      explanation: {
        lead: "Imposto também: **l'évasion fiscale**. A poética: **une évasion**, na agência de viagens.",
        blocks: [
          block('Fiscal', 'Com sotaque de ilha.', [
            ["l'**évasion** fiscale", 'a evasão fiscal'],
          ]),
        ],
      },
    }),
    s('plancher', 'noun', {
      definition: 'sol en bois',
      definitionPt: 'chão de madeira',
      translationPt: 'assoalho', english: 'floor', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ de la cabine est toujours mouillé.', 'plancher', 'O assoalho da cabine está sempre molhado.'),
        x('Il cache la carte sous le ____.', 'plancher', 'Ele esconde o mapa debaixo do assoalho.'),
        x('Les vieux ____ trahissent les voleurs.', 'planchers', 'Os assoalhos velhos entregam os ladrões.'),
      ],
      explanation: {
        lead: 'De **planche**. Terra firme, com humor: **le plancher des vaches**!',
        blocks: [
          block('Terra firme', 'Depois da tempestade.', [
            ['le **plancher** des vaches', 'a terra firme'],
          ]),
        ],
      },
    }),
    s('balancer', 'verb', {
      definition: "faire bouger d'un côté à l'autre ; aussi, jeter ou dénoncer (familier)",
      definitionPt: 'fazer mexer de um lado para o outro; também, jogar fora ou denunciar (informal)',
      translationPt: 'balançar, jogar, dedurar', english: 'to swing, to chuck', topics: ['actions'],
      examples: [
        x('La vague ____ le bateau et la soupe.', 'balance', 'A onda balança o barco e a sopa.'),
        x('Il a ____ son téléphone à la mer.', 'balancé', 'Ele jogou o celular no mar.', 'pc'),
        x("Qui m'a ____ au capitaine ?", 'balancé', 'Quem me dedurou para o capitão?', 'pc'),
      ],
      explanation: {
        lead: '**Une balance** é uma balança; na gíria, um dedo-duro!',
        blocks: [
          block('Dedo-duro', 'Todo navio tem um.', [
            ["c'est une **balance**", 'é um dedo-duro'],
          ]),
        ],
      },
    }),
    s('pendre', 'verb', {
      definition: 'accrocher en haut ; aussi, tuer avec une corde',
      definitionPt: 'prender no alto; também, matar com uma corda',
      translationPt: 'pendurar, enforcar', english: 'to hang', topics: ['actions'],
      examples: [
        x('Des filets ____ au soleil.', 'pendent', 'Redes de pesca estão penduradas ao sol.'),
        x("On ne l'a pas ____, il a trop fait rire.", 'pendu', 'Não o enforcaram, ele fez rir demais.', 'pc'),
        x('Va ____ ta veste mouillée près du feu.', 'pendre', 'Vá pendurar o casaco molhado perto do fogo.', 'inf'),
      ],
      explanation: {
        lead: 'O jogo da forca: **le pendu**. E **pendre la crémaillère**, a festa da casa nova!',
        blocks: [
          block('O jogo', 'Uma letra por vez.', [
            ['jouer au **pendu**', 'brincar de forca'],
          ]),
        ],
      },
    }),
    s('pillage', 'noun', {
      definition: "vol de tout ce qu'il y a dans un lieu",
      definitionPt: 'roubo de tudo o que há num lugar',
      translationPt: 'saque, pilhagem', english: 'looting', gender: 'm', topics: ['actions', 'money'],
      examples: [
        x('Le ____ du buffet a duré six minutes.', 'pillage', 'O saque do bufê durou seis minutos.', 'pc'),
        x('Pas de ____ avant le tampon, règle numéro un.', 'pillage', 'Nada de saque antes do carimbo, regra número um.'),
        x('Après les ____, la ville a construit un mur.', 'pillages', 'Depois dos saques, a cidade construiu um muro.', 'pc'),
      ],
      explanation: {
        lead: 'De **piller**, que você viu em Carcassonne. **-age** no fim: masculino.',
        blocks: [
          block('-age', 'Quase todos masculinos.', [
            ['**le** voy**age**, **le** from**age**', 'a viagem, o queijo'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p("Mettre le grappin sur quelqu'un", {
      definition: "s'emparer d'une personne ou d'une chose (familier)",
      definitionPt: 'Ela o viu na festa. Dez minutos depois, dançavam.',
      translationPt: 'fisgar alguém', english: "To get one's hooks into someone", topics: ['people', 'feelings'],
      example: { text: "Une veuve riche veut mettre le ____ sur l'amiral.", answer: 'grappin', wrong: ['grappe', 'grappins', 'chagrin'], pt: 'Uma viúva rica quer fisgar o almirante.' },
      explanation: {
        lead: '**Le grappin**: o gancho de abordagem que puxa o navio para perto.',
        blocks: [
          block('O gancho', 'Joga e puxa.', [
            ['lancer le **grappin**', 'lançar o gancho'],
          ]),
        ],
      },
    }),
    p('Mener sa barque', {
      definition: 'bien diriger ses affaires tout seul',
      definitionPt: 'Loja pequena, três funcionários, nenhuma dívida.',
      translationPt: 'tocar o próprio barco', english: "To run one's own ship", topics: ['work'],
      example: { text: 'À vingt ans, Jeanne savait déjà mener sa ____.', answer: 'barque', wrong: ['marque', 'barques', 'banque'], pt: 'Aos vinte anos, Jeanne já sabia tocar o próprio barco.' },
      explanation: {
        lead: 'Vida, loja ou família: quem segura o remo?',
        blocks: [
          block('Os remos', 'Braços fortes.', [
            ['prendre les **rames**', 'pegar os remos'],
          ]),
        ],
      },
    }),
    p('Après moi, le déluge !', {
      definition: 'peu importe ce qui arrive après mon départ',
      definitionPt: 'Gastou tudo, trancou a porta e saiu assobiando.',
      translationPt: 'depois de mim, o dilúvio!', english: 'After me, the flood!', topics: ['feelings'],
      example: { text: 'Il a mangé tout le stock : après moi, le ____ !', answer: 'déluge', wrong: ['délire', 'défilé', 'délai'], pt: 'Ele comeu o estoque todo: depois de mim, o dilúvio!' },
      explanation: {
        lead: 'Frase atribuída a Luís XV e a Madame de Pompadour. A conta chegou em 1789.',
        blocks: [
          block('A arca', 'O que veio depois.', [
            ["l'**arche** de Noé", 'a arca de Noé'],
          ]),
        ],
      },
    }),
    p("Lever l'ancre", {
      definition: 'partir, pour un bateau ou une personne',
      definitionPt: 'Conta paga, casaco no ombro, última olhada no mar.',
      translationPt: 'levantar âncora, partir', english: 'To set off', topics: ['transport', 'actions'],
      example: { text: "Il est minuit, il faut lever l'____.", answer: 'ancre', wrong: ['encre', 'entre', 'ancres'], pt: 'É meia-noite, é hora de levantar âncora.' },
      explanation: {
        lead: '**Ancre**, âncora, e **encre**, tinta: mesmo som!',
        blocks: [
          block('Mesmo som', 'Um molha, a outra segura.', [
            ["l'**encre** et l'**ancre**", 'a tinta e a âncora'],
          ]),
        ],
      },
    }),
    p('Naviguer à vue', {
      definition: 'avancer sans plan précis',
      definitionPt: 'Sem mapa, sem previsão. Só a próxima curva.',
      translationPt: 'ir tateando, sem planejamento', english: 'To play it by ear', topics: ['actions', 'transport'],
      example: { text: 'Sans budget, on est forcés de naviguer à ____.', answer: 'vue', wrong: ['vie', 'rue', 'vues'], pt: 'Sem orçamento, a gente é obrigado a ir tateando.' },
      explanation: {
        lead: 'O marinheiro sem instrumentos olha a costa. Muitos governos também.',
        blocks: [
          block('O contrário', 'Estrelas e contas.', [
            ['suivre un **plan**', 'seguir um plano'],
          ]),
        ],
      },
    }),
    p('Prendre le large', {
      definition: "partir loin ; aussi, s'enfuir",
      definitionPt: 'O garçom vira as costas. A cadeira está vazia.',
      translationPt: 'dar no pé, fazer-se ao mar', english: 'To take off', topics: ['actions', 'transport'],
      example: { text: 'À la vue du contrat, le pirate a préféré prendre le ____.', answer: 'large', wrong: ['larges', 'charge', 'gage'], pt: 'Ao ver o contrato, o pirata preferiu dar no pé.' },
      explanation: {
        lead: '**Le large** é o alto-mar. **Au large !**: afaste-se!',
        blocks: [
          block('Largo', 'O adjetivo.', [
            ['une rue très **large**', 'uma rua muito larga'],
          ]),
        ],
      },
    }),
    p('Être à la dérive', {
      definition: 'ne plus contrôler sa vie ou sa direction',
      definitionPt: 'Sem remo, sem vela, sem telefone.',
      translationPt: 'estar à deriva', english: 'To be adrift', topics: ['feelings'],
      example: { text: 'Depuis la mutinerie, le bateau semble être à la ____.', answer: 'dérive', wrong: ['dérives', 'arrivée', 'délivre'], pt: 'Desde o motim, o barco parece estar à deriva.' },
      explanation: {
        lead: 'Igual a nós, no mar e na vida.',
        blocks: [
          block('O pedaço que desvia', 'Também na conversa.', [
            ['une **dérive** dangereuse', 'um desvio perigoso'],
          ]),
        ],
      },
    }),
    p('Garder le cap', {
      definition: 'continuer dans la même direction malgré les difficultés',
      definitionPt: 'Vento contra, chuva de lado, café frio. E ela sorri.',
      translationPt: 'manter o rumo', english: 'To stay the course', topics: ['actions'],
      example: { text: 'Encore sept villes : il faut garder le ____ !', answer: 'cap', wrong: ['cape', 'caps', 'camp'], pt: 'Faltam sete cidades: é preciso manter o rumo!' },
      explanation: {
        lead: 'Diga isso a si mesmo toda vez que o subjuntivo aparecer.',
        blocks: [
          block('Para onde?', 'Paris está perto.', [
            ['**cap** sur Paris !', 'rumo a Paris!'],
          ]),
        ],
      },
    }),
    p('Une bouteille à la mer', {
      definition: 'un message envoyé sans savoir qui va répondre',
      definitionPt: 'Um papel, uma rolha, uma onda. E esperar.',
      translationPt: 'uma mensagem na garrafa', english: 'A message in a bottle', topics: ['communication'],
      example: { text: "Cette lettre, c'est une ____ à la mer.", answer: 'bouteille', wrong: ['bouteilles', 'corbeille', 'bataille'], pt: 'Esta carta é uma mensagem na garrafa.' },
      explanation: {
        lead: 'Hoje: o e-mail sem resposta, o post de madrugada.',
        blocks: [
          block('Resposta?', 'Quem sabe um dia.', [
            ['**attendre** une réponse', 'esperar uma resposta'],
          ]),
        ],
      },
    }),
    p('Mal de mer', {
      definition: 'envie de vomir à cause des mouvements du bateau',
      definitionPt: 'Rosto verde, mão na boca, olho no horizonte.',
      translationPt: 'enjoo do mar', english: 'Seasickness', topics: ['health', 'transport'],
      example: { text: "L'amiral cache son ____ de mer derrière un éventail.", answer: 'mal', wrong: ['malle', 'mat', 'maux'], pt: 'O almirante esconde o enjoo atrás de um leque.' },
      explanation: {
        lead: 'Terra firme também tem: **le mal du pays**, saudade de casa!',
        blocks: [
          block('Saudade de casa', 'Sem remédio.', [
            ['avoir le **mal** du pays', 'ter saudade de casa'],
          ]),
        ],
      },
    }),
    p('Tenir la barre', {
      definition: 'diriger et garder le contrôle',
      definitionPt: 'Trinta anos de tempestade, e ela não solta.',
      translationPt: 'estar no comando', english: 'To be at the helm', topics: ['work', 'actions'],
      example: { text: "Quand tout va mal, quelqu'un doit tenir la ____.", answer: 'barre', wrong: ['barres', 'bar', 'bière'], pt: 'Quando tudo vai mal, alguém tem de estar no comando.' },
      explanation: {
        lead: 'Muitas barras: a do leme, a de chocolate, a do tribunal.',
        blocks: [
          block('De chocolate', 'Sempre bem-vinda.', [
            ['une **barre** de chocolat', 'uma barra de chocolate'],
          ]),
        ],
      },
    }),
    p('Rester en rade', {
      definition: 'être abandonné ou en panne (familier)',
      definitionPt: 'O ônibus foi embora. A sua mala também.',
      translationPt: 'ficar na mão', english: 'To be left stranded', topics: ['transport', 'feelings'],
      example: { text: 'Sans essence, on va rester en ____.', answer: 'rade', wrong: ['rate', 'raide', 'radis'], pt: 'Sem gasolina, a gente vai ficar na mão.' },
      explanation: {
        lead: '**Une rade** é uma baía onde os navios esperam. Às vezes, para sempre.',
        blocks: [
          block('Na França inteira', 'A de Brest é a mais famosa.', [
            ['la **rade** de Brest', 'a baía de Brest'],
          ]),
        ],
      },
    }),
    p('Arriver à bon port', {
      definition: 'arriver à destination sans problème',
      definitionPt: 'Mala inteira, dentes no lugar, ninguém faltando.',
      translationPt: 'chegar são e salvo ao destino', english: 'To arrive safely', topics: ['transport'],
      example: { text: 'Avec cette carte, on devrait arriver à bon ____.', answer: 'port', wrong: ['porte', 'ports', 'corps'], pt: 'Com este mapa, a gente deve chegar ao destino são e salvo.' },
      explanation: {
        lead: 'Vale para carta, encomenda, gente. E micro-ônibus.',
        blocks: [
          block('Encomenda', 'Alívio na portaria.', [
            ['le colis est **arrivé** !', 'a encomenda chegou!'],
          ]),
        ],
      },
    }),
    p('Avoir le pied marin', {
      definition: 'ne pas être malade en bateau',
      definitionPt: 'Ondas de quatro metros, e ele descasca uma laranja.',
      translationPt: 'não enjoar no mar', english: 'To have good sea legs', topics: ['transport'],
      example: { text: 'Pour servir la soupe ici, il faut avoir le ____ marin.', answer: 'pied', wrong: ['lit', 'pieds', 'bien'], pt: 'Para servir sopa aqui, é preciso não enjoar no mar.' },
      explanation: {
        lead: 'O pé se acostuma. A cabeça, com sorte.',
        blocks: [
          block('Chorão', 'Um pé em terra...', [
            ['mettre **pied** à terre', 'desembarcar'],
          ]),
        ],
      },
    }),
    p('Qui vole un œuf vole un bœuf', {
      definition: 'celui qui vole une petite chose volera une grande',
      definitionPt: 'Ontem, uma bala. Hoje, a bicicleta.',
      translationPt: 'quem rouba um tostão rouba um milhão', english: "Give him an inch, he'll take a mile", topics: ['people'],
      example: { text: 'Rends-moi ce biscuit : qui vole un ____ vole un bœuf !', answer: 'œuf', wrong: ['œil', 'œufs', 'neuf'], pt: 'Devolva esse biscoito: quem rouba um tostão rouba um milhão!' },
      explanation: {
        lead: 'A rima: **un œuf**, **un bœuf**. No plural o "f" some: **des œufs** soa "dê-zê"!',
        blocks: [
          block('Singular e plural', 'Escute a diferença.', [
            ['un **œuf**, des **œufs**', 'um ovo, ovos'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('saintmalo-tatouage', 'Le tatouage du port', {
      cefr: 'B2',
      summaryPt: 'No porto: uma âncora, uma agulha e um erro de grafia',
      topics: ['clothes', 'people'],
      dialogue: {
        scene: 'Une tatoueuse prépare son encre. Tu es déjà assis.',
        scenePt: 'Uma tatuadora prepara a tinta. Você já está sentado.',
        partner: { name: 'Maëlle, tatoueuse du port', icon: '⚓' },
        turns: [
          { speaker: 'them', text: 'Alors, une ancre, comme tout le monde ?', pt: 'Então, uma âncora, como todo mundo?' },
          { speaker: 'you', text: 'Non, un petit bus jaune.', pt: 'Não, um pequeno ônibus amarelo.', wrong: ['Non, un petit bus jeune.', 'Non, une petite bus jaune.', 'Non, un petite bus jaune.'] },
          { speaker: 'them', text: "Un bus ? En trente ans, c'est mon premier bus. Où ça ?", pt: 'Um ônibus? Em trinta anos, é o meu primeiro. Onde?' },
          { speaker: 'you', text: 'Sur le bras. Ça fait mal ?', pt: 'No braço. Dói?', wrong: ['Sur le bras. Ça fais mal ?', 'Sur la bras. Ça fait mal ?', 'Sur le bras. Ça est mal ?'] },
          { speaker: 'them', text: "Moins qu'une mouette en colère. Bouge pas.", pt: 'Menos que uma gaivota brava. Não se mexa.' },
          { speaker: 'you', text: "La ____ vole une gaufre et s'excuse peu. Je connais la douleur !", answer: 'mouette', wrong: ['mouettes', 'moquette', 'moment'], pt: 'A gaivota rouba um waffle e quase não se desculpa. Eu conheço a dor!' },
          { speaker: 'them', text: "Ha ha ! Elle s'appelle Brigitte. Elle vole tout le monde.", pt: 'Ha, ha! Ela se chama Brigitte. Rouba todo mundo.' },
          { speaker: 'you', text: "Son ____ dit « maman » avec une faute. C'est toi qui l'as fait ?", answer: 'tatouage', wrong: ['tatouages', 'table', 'taille'], pt: 'A tatuagem dele diz "mamãe" com um erro. Foi você que fez?' },
          { speaker: 'them', text: 'Jamais ! Enfin... une fois. Il a deux mamans, maintenant : « maman » et « manman ».', pt: 'Nunca! Quer dizer... uma vez. Agora ele tem duas mães: "maman" e "manman".' },
          { speaker: 'you', text: 'Alors, pas de texte pour moi, merci !', pt: 'Então, nada de texto para mim, obrigado!', wrong: ['Alors, pas du texte pour moi, merci !', 'Alors, pas de texte pour je, merci !', 'Alors, pas de textes par moi, merci !'] },
          { speaker: 'them', text: "Même pas « Je garde le cap » ? C'est joli.", pt: 'Nem "Mantenho o rumo"? É bonito.' },
          { speaker: 'you', text: 'Encore sept villes : il faut garder le ____ !', answer: 'cap', wrong: ['cape', 'caps', 'camp'], pt: 'Faltam sete cidades: é preciso manter o rumo!' },
          { speaker: 'them', text: 'Sept ? Tu vas à Paris ! Je mets un petit vent derrière le bus.', pt: 'Sete? Você vai a Paris! Vou pôr um ventinho atrás do ônibus.' },
          { speaker: 'you', text: "La ____ porte son nom en lettres d'or. Et moi, j'ai du vent !", answer: 'poupe', wrong: ['poupes', 'poulpe', 'poule'], pt: 'A popa traz o nome dele em letras de ouro. E eu tenho vento!' },
          { speaker: 'them', text: 'Voilà, fini. Regarde.', pt: 'Pronto, acabou. Olhe.' },
          { speaker: 'you', text: 'Il a quatre roues et un sourire ?', pt: 'Ele tem quatro rodas e um sorriso?', wrong: ['Il a quatre roue et un sourire ?', 'Il est quatre roues et un sourire ?', 'Il a quatre roues et une sourire ?'] },
          { speaker: 'them', text: 'Un bus sans sourire, ça porte malheur en mer. Quarante euros.', pt: 'Ônibus sem sorriso dá azar no mar. Quarenta euros.' },
          { speaker: 'you', text: 'Mets les valises dans le ____. Mon portefeuille y est !', answer: 'coffre', wrong: ['coffres', 'coffret', 'colère'], pt: 'Ponha as malas no porta-malas. A minha carteira está lá!' },
          { speaker: 'them', text: "Au bout de la digue. Tu l'as laissé ouvert, avec Brigitte ?!", pt: 'No fim do quebra-mar. Você o deixou aberto, com a Brigitte?!' },
          { speaker: 'you', text: "J'y cours ! Elle a déjà mangé mes clés ?", pt: 'Vou correndo! Ela já comeu as minhas chaves?', wrong: ["J'y cours ! Elle a déjà manger mes clés ?", "J'en cours ! Elle a déjà mangé mes clés ?", "J'y cours ! Elle est déjà mangé mes clés ?"] },
          { speaker: 'them', text: 'Va, je garde ton chapeau. Et cache ta gaufre : Brigitte arrive.', pt: 'Vá, fico com o seu chapéu. E esconda o waffle: a Brigitte está chegando.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "La capitaine Jeanne affirme qu'un corsaire n'est pas un voleur. Toi, tu n'es pas convaincu.",
      scenePt: 'A capitã Jeanne afirma que um corsário não é um ladrão. Você não está convencido.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Pirate ?! Qui a dit « pirate » ? J'ai une lettre du roi, signée, datée, tamponnée !", pt: 'Pirata?! Quem disse "pirata"? Tenho uma carta do rei, assinada, datada, carimbada!' },
        { speaker: 'you', text: 'Mais vous prenez quand même les bateaux des autres.', pt: 'Mas a senhora toma os barcos dos outros mesmo assim.', wrong: ['Mais vous prend quand même les bateaux des autres.', 'Mais vous prenez quand même les bateaux des autre.', 'Mais vous prenez quand même les bateau des autres.'] },
        { speaker: 'them', text: 'Avec un formulaire ! En trois exemplaires ! Un voleur remplit-il un formulaire ?', pt: 'Com um formulário! Em três vias! Por acaso ladrão preenche formulário?' },
        { speaker: 'you', text: "Les ____ n'ont pas de tampon officiel. C'est la seule différence ?", answer: 'pirates', wrong: ['pirate', 'pistes', 'pilotes'], pt: 'Os piratas não têm carimbo oficial. Essa é a única diferença?' },
        { speaker: 'them', text: 'La grande différence ! Le pirate vole pour lui. Moi, pour la France.', pt: 'A grande diferença! O pirata rouba para ele. Eu, para a França.' },
        { speaker: 'you', text: 'Les ____ partageaient tout avec le roi. Et le reste ?', answer: 'corsaires', wrong: ['corsaire', 'commissaires', 'cordages'], pt: 'Os corsários dividiam tudo com o rei. E o resto?' },
        { speaker: 'them', text: 'Le reste ? Des frais. Les voiles, le cidre, le perroquet.', pt: 'O resto? Despesas. As velas, a sidra, o papagaio.' },
        { speaker: 'you', text: "Et le capitaine anglais, il était d'accord ?", pt: 'E o capitão inglês, ele estava de acordo?', wrong: ["Et la capitaine anglais, il était d'accord ?", "Et le capitaine anglais, il avait d'accord ?", "Et le capitaine anglais, il est été d'accord ?"] },
        { speaker: 'them', text: "Il a signé un reçu ! Très poliment. Sous mon sabre, c'est vrai.", pt: 'Ele assinou um recibo! Muito educadamente. Debaixo do meu sabre, é verdade.' },
        { speaker: 'you', text: 'Rends-moi ce biscuit : qui vole un ____ vole un bœuf !', answer: 'œuf', wrong: ['œil', 'œufs', 'neuf'], pt: 'Devolva esse biscoito: quem rouba um tostão rouba um milhão!' },
        { speaker: 'them', text: "Garde-le, ton biscuit ! Et les banques, aujourd'hui ? Elles ont aussi des contrats.", pt: 'Pode ficar com o seu biscoito! E os bancos de hoje? Eles também têm contratos.' },
        { speaker: 'you', text: 'Un pirate ____ garde même les miettes. Elles, elles gardent même les stylos.', answer: 'avide', wrong: ['avides', 'avion', 'avis'], pt: 'Um pirata ganancioso guarda até as migalhas. Eles guardam até as canetas.' },
        { speaker: 'them', text: 'Ha ! Avec une petite chaîne ! Tu vois, je suis plus honnête.', pt: 'Ha! Com uma correntinha! Está vendo, sou mais honesta.' },
        { speaker: 'you', text: 'Un papier ne rend pas tout juste.', pt: 'Um papel não torna tudo justo.', wrong: ['Un papier ne rends pas tout juste.', 'Une papier ne rend pas tout juste.', 'Un papier rend ne pas tout juste.'] },
        { speaker: 'them', text: 'Tu parles comme mon frère. Il est juge, le pauvre.', pt: 'Você fala como o meu irmão. Ele é juiz, coitado.' },
        { speaker: 'you', text: 'Son arme ____ : le silence. Vous ne dites plus rien ?', answer: 'redoutable', wrong: ['redoutables', 'rentable', 'responsable'], pt: 'A arma temível dela: o silêncio. A senhora não diz mais nada?' },
        { speaker: 'them', text: '... Le roi disait ça aussi, une fois. Le lendemain, il a tamponné.', pt: '... O rei também disse isso uma vez. No dia seguinte, ele carimbou.' },
        { speaker: 'you', text: "Donc, on peut signer n'importe quoi ?", pt: 'Então dá para assinar qualquer coisa?', wrong: ["Donc, on peut signer n'importe que ?", "Donc, on peux signer n'importe quoi ?", "Donc, on peut signe n'importe quoi ?"] },
        { speaker: 'them', text: "Non ! Pas la traîtrise, pas les orphelins, pas le dimanche. C'est MON règlement.", pt: 'Não! Nada de traição, nada de órfãos, nada aos domingos. É o MEU regulamento.' },
        { speaker: 'you', text: 'On partage le ____, sans oublier le roi. Et les orphelins ?', answer: 'butin', wrong: ['butins', 'but', 'lutin'], pt: 'A gente divide o saque, sem esquecer o rei. E os órfãos?' },
        { speaker: 'them', text: "Un dixième pour l'hospice. Demande à la ville ! Alors, écris ta loi. Un vrai corsaire respecte un bon contrat.", pt: 'Um décimo para o asilo. Pergunte à cidade! Então escreva a sua lei. Um corsário de verdade respeita um bom contrato.' },
      ],
    },
    {
      scene: "L'équipage de Jeanne prépare une mutinerie à cause des crêpes. Tu négocies avant la tempête.",
      scenePt: 'A tripulação de Jeanne prepara um motim por causa dos crepes. Você negocia antes da tempestade.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Douze matelots assis sur le pont, les bras croisés. Pour des crêpes !', pt: 'Doze marujos sentados no convés, de braços cruzados. Por causa de crepes!' },
        { speaker: 'you', text: "Une ____ pour une histoire de soupe. Celle-ci, c'est plus sucré.", answer: 'mutinerie', wrong: ['mutineries', 'musée', 'musique'], pt: 'Um motim por causa de uma sopa. Este aqui é mais doce.' },
        { speaker: 'them', text: 'Ils veulent du chocolat. Le règlement dit : beurre et sucre, article six.', pt: 'Eles querem chocolate. O regulamento diz: manteiga e açúcar, artigo seis.' },
        { speaker: 'you', text: "On ne peut pas changer l'article six ?", pt: 'Não dá para mudar o artigo seis?', wrong: ["On ne peux pas changer l'article six ?", "On ne peut pas change l'article six ?", "On peut ne pas changer l'article six ?"] },
        { speaker: 'them', text: "Changer un contrat en mer ?! ... Ça s'est fait. Une fois. En 1756.", pt: 'Mudar um contrato no mar?! ... Já aconteceu. Uma vez. Em 1756.' },
        { speaker: 'you', text: 'Les ____ salent les lunettes et les lèvres. La tempête arrive, capitaine !', answer: 'embruns', wrong: ['embarquement', 'embrouille', 'empreinte'], pt: 'Os borrifos salgam os óculos e os lábios. A tempestade está chegando, capitã!' },
        { speaker: 'them', text: "Le cuisinier dit qu'il ne touchera plus une poêle.", pt: 'O cozinheiro diz que não vai mais tocar numa frigideira.' },
        { speaker: 'you', text: "Sans ____, l'équipage vote. Et nous, on n'a pas le temps.", answer: 'gouvernail', wrong: ['gouvernails', 'gouverneur', 'gouvernement'], pt: 'Sem leme, a tripulação vota. E a gente não tem tempo.' },
        { speaker: 'them', text: "Bon ! Qu'est-ce que tu proposes ?", pt: 'Está bem! O que você propõe?' },
        { speaker: 'you', text: 'Du chocolat le dimanche, et une signature.', pt: 'Chocolate aos domingos, e uma assinatura.', wrong: ['Du chocolat le dimanche, et un signature.', 'De chocolat le dimanche, et une signature.', 'Du chocolat la dimanche, et une signature.'] },
        { speaker: 'them', text: 'Le dimanche... Et en cas de victoire ?', pt: 'Aos domingos... E em caso de vitória?' },
        { speaker: 'you', text: 'Un ____ brut dans un bol, à la bretonne. Pour tout le monde !', answer: 'cidre', wrong: ['cidres', 'cierge', 'cime'], pt: 'Uma sidra seca numa tigela, à moda bretã. Para todo mundo!' },
        { speaker: 'them', text: 'Même les vaincus ? Tu es généreux, toi.', pt: 'Até para os vencidos? Você é generoso, hein.' },
        { speaker: 'you', text: 'Les ____ dorment dans des hamacs. On dort mieux le ventre plein.', answer: 'matelots', wrong: ['matelot', 'maillots', 'matériels'], pt: 'Os marujos dormem em redes. A gente dorme melhor de barriga cheia.' },
        { speaker: 'them', text: "Tu entends ce silence ? Ils réfléchissent. C'est rare.", pt: 'Está ouvindo esse silêncio? Eles estão pensando. É raro.' },
        { speaker: 'you', text: "Quand tout va mal, quelqu'un doit tenir la ____.", answer: 'barre', wrong: ['barres', 'bar', 'bière'], pt: 'Quando tudo vai mal, alguém tem de estar no comando.' },
        { speaker: 'them', text: 'Ils se lèvent ! Le cuisinier a repris sa poêle !', pt: 'Estão se levantando! O cozinheiro pegou a frigideira de novo!' },
        { speaker: 'you', text: "Le ____ craque, le capitaine sourit. C'est bon signe ?", answer: 'mât', wrong: ['mâts', 'matin', 'match'], pt: 'O mastro range, o capitão sorri. É um bom sinal?' },
        { speaker: 'them', text: 'Excellent ! Tous à vos postes ! Et toi, garde le contrat au sec.', pt: 'Excelente! Todos aos seus postos! E você, mantenha o contrato seco.' },
        { speaker: 'you', text: 'Il est déjà un peu mouillé, mais signé.', pt: 'Já está um pouco molhado, mas assinado.', wrong: ['Il a déjà un peu mouillé, mais signé.', 'Il est déjà un peu mouiller, mais signé.', 'Il est déjà une peu mouillé, mais signé.'] },
        { speaker: 'them', text: "Signé, c'est l'essentiel. Moussaillon, tu iras loin.", pt: 'Assinado, é o essencial. Grumete, você vai longe.' },
      ],
    },
  ],
}
