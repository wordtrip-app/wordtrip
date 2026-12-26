import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 79: the Louvre. Masterpieces, forgers and a guard who smiles sideways.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:29'].boss

export const phase79: Phase = {
  id: 'fr:b2:29',
  number: 79,
  cefr: 'B2',
  city: 'Louvre',
  region: 'França',
  arrival: 'Uma pirâmide de vidro no pátio de um palácio. Oito milhões de pessoas por ano, e todas perguntam a mesma coisa: "Cadê a Mona Lisa?" Uma guarda aponta para a esquerda. Ou estava rindo?',
  senses: [
    s('authentifier', 'verb', {
      definition: "vérifier qu'une œuvre est vraie",
      definitionPt: 'verificar que uma obra é verdadeira',
      translationPt: 'autenticar', english: 'to authenticate', topics: ['work', 'hobbies'],
      examples: [
        x("L'experte ____ le tableau, puis le vendeur transpire.", 'authentifie', 'A especialista autentica o quadro, e aí o vendedor começa a suar.'),
        x('Un laboratoire a ____ la signature.', 'authentifié', 'Um laboratório autenticou a assinatura.', 'pc'),
        x('On ne peut pas ____ un dessin de fourchette.', 'authentifier', 'Não dá para autenticar um desenho feito com garfo.', 'inf'),
      ],
      explanation: {
        lead: "Também no cartório: **un acte authentique**. E, no celular, a senha dupla: **l'authentification**.",
        blocks: [
          block('No celular', 'Seis números, trinta segundos.', [
            ["l'**authentification** à deux facteurs", 'a autenticação em dois fatores'],
          ]),
        ],
      },
    }),
    s('vernir', 'verb', {
      definition: "couvrir d'un liquide transparent et brillant",
      definitionPt: 'cobrir com um líquido transparente e brilhante',
      translationPt: 'envernizar', english: 'to varnish', topics: ['actions', 'hobbies'],
      examples: [
        x('Elle ____ la toile en retenant sa respiration.', 'vernit', 'Ela enverniza a tela prendendo a respiração.'),
        x('Il a ____ la table et sa manche.', 'verni', 'Ele envernizou a mesa e a própria manga.', 'pc'),
        x('Avant de ____, chasse les mouches.', 'vernir', 'Antes de envernizar, espante as moscas.', 'inf'),
      ],
      explanation: {
        lead: 'Quem tem sorte: **être verni**! O brilho nas unhas: **le vernis à ongles**.',
        blocks: [
          block('As unhas', 'Vermelho-Louvre.', [
            ['du **vernis** à ongles', 'esmalte de unhas'],
          ]),
        ],
      },
    }),
    s('nature morte', 'noun', {
      definition: 'tableau qui montre des fruits, des fleurs ou des objets',
      definitionPt: 'quadro que mostra frutas, flores ou objetos',
      translationPt: 'natureza-morta', english: 'still life', gender: 'f', topics: ['hobbies'],
      examples: [
        x('Cette ____ me donne faim.', 'nature morte', 'Esta natureza-morta me dá fome.'),
        x('Une ____ avec citron, poisson et mouche.', 'nature morte', 'Uma natureza-morta com limão, peixe e mosca.'),
        x('Les ____ ne bougent pas, le modèle idéal.', 'natures mortes', 'As naturezas-mortas não se mexem, o modelo ideal.'),
      ],
      explanation: {
        lead: 'Em inglês, o contrário: **still life**, "vida parada"! Pessimistas e otimistas diante da mesma pera.',
        blocks: [
          block('A pera', 'Também gíria para "trouxa".', [
            ['quelle **poire** !', 'que trouxa!'],
          ]),
        ],
      },
    }),
    s('momie', 'noun', {
      definition: 'corps mort conservé dans des bandes de tissu',
      definitionPt: 'corpo morto conservado em faixas de tecido',
      translationPt: 'múmia', english: 'mummy', gender: 'f', topics: ['people', 'hobbies'],
      examples: [
        x('La ____ a meilleure mine que moi ce matin.', 'momie', 'A múmia está com uma cara melhor que a minha hoje de manhã.'),
        x('Une ____ de chat, avec des oreilles pointues.', 'momie', 'Uma múmia de gato, com orelhas pontudas.'),
        x('Des ____ fatiguées de poser pour des selfies.', 'momies', 'Múmias cansadas de posar para selfies.'),
      ],
      explanation: {
        lead: 'Os egípcios mumificavam gatos, crocodilos e até lanches para o além. Sério.',
        blocks: [
          block('O verbo', 'Depois da praia, com frio.', [
            ['**momifié** dans sa serviette', 'mumificado na toalha'],
          ]),
        ],
      },
    }),
    s('hiéroglyphe', 'noun', {
      definition: "signe de l'écriture de l'Égypte ancienne",
      definitionPt: 'sinal da escrita do Egito antigo',
      translationPt: 'hieróglifo', english: 'hieroglyph', gender: 'm', topics: ['communication'],
      examples: [
        x('Ce ____ est un canard, ou un juron.', 'hiéroglyphe', 'Este hieróglifo é um pato, ou um palavrão.'),
        x('Un ____ effacé cache le nom du voleur.', 'hiéroglyphe', 'Um hieróglifo apagado esconde o nome do ladrão.'),
        x("Les ____ du médecin sur l'ordonnance.", 'hiéroglyphes', 'Os hieróglifos do médico na receita.'),
      ],
      explanation: {
        lead: 'Champollion, francês, os decifrou em 1822, gritou "consegui!" e desmaiou. Vale para letra ruim.',
        blocks: [
          block('O grito', 'E caiu duro.', [
            ["je tiens l'**affaire** !", 'consegui, peguei o jeito!'],
          ]),
        ],
      },
    }),
    s('pharaon', 'noun', {
      definition: "roi de l'Égypte ancienne",
      definitionPt: 'rei do Egito antigo',
      translationPt: 'faraó', english: 'pharaoh', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ voulait emporter son lit et ses bières.', 'pharaon', 'O faraó queria levar a cama e as cervejas dele.', 'im'),
        x("Un ____ au nez cassé garde l'escalier.", 'pharaon', 'Um faraó de nariz quebrado guarda a escada.'),
        x('Les ____ portaient une fausse barbe, même les femmes.', 'pharaons', 'Os faraós usavam barba postiça, até as mulheres.', 'im'),
      ],
      explanation: {
        lead: 'Verdade: Hatchepsout, mulher e faraó, usava barba postiça oficial. "Ph" é "f".',
        blocks: [
          block('Do tamanho de um faraó', 'Obra que nunca acaba.', [
            ['un chantier **pharaonique**', 'uma obra faraônica'],
          ]),
        ],
      },
    }),
    s("file d'attente", 'noun', {
      definition: 'ligne de gens qui patientent',
      definitionPt: 'linha de pessoas que esperam',
      translationPt: 'fila de espera', english: 'queue, line', gender: 'f', topics: ['time', 'places'],
      examples: [
        x('La ____ fait le tour de la pyramide.', "file d'attente", 'A fila de espera dá a volta na pirâmide.'),
        x("Dans la ____, un monsieur vend des parapluies, puis de l'eau.", "file d'attente", 'Na fila de espera, um senhor vende guarda-chuvas, depois água.'),
        x('Deux ____ : la longue, et la très longue.', "files d'attente", 'Duas filas de espera: a longa e a muito longa.'),
      ],
      explanation: {
        lead: 'No dia a dia, também **la queue**, o rabo! E o telefone: "vous êtes en **attente**".',
        blocks: [
          block('Fazer fila', 'Atrás de cem pessoas.', [
            ['faire la **queue**', 'fazer fila'],
          ]),
        ],
      },
    }),
    s('audioguide', 'noun', {
      definition: "appareil qui explique les œuvres à l'oreille",
      definitionPt: 'aparelho que explica as obras no ouvido',
      translationPt: 'audioguia', english: 'audio guide', gender: 'm', topics: ['hobbies', 'places'],
      examples: [
        x("L'____ parle encore quand je suis aux toilettes.", 'audioguide', 'O audioguia ainda fala quando estou no banheiro.'),
        x('Mon ____ est réglé en finnois, tant pis.', 'audioguide', 'O meu audioguia está em finlandês, paciência.'),
        x('Rendez vos ____ avant la sortie !', 'audioguides', 'Devolvam os audioguias antes da saída!', 'i'),
      ],
      explanation: {
        lead: 'Masculino, e "au" é "ô": "ô-djô-guid". Agora você pode deixar em francês!',
        blocks: [
          block('Coragem!', 'Você consegue.', [
            ["en **français**, s'il vous plaît", 'em francês, por favor'],
          ]),
        ],
      },
    }),
    s('faux', 'noun', {
      definition: 'œuvre imitée pour tromper',
      definitionPt: 'obra imitada para enganar',
      translationPt: 'falsificação', english: 'fake, forgery', gender: 'm', topics: ['hobbies', 'work'],
      antonym: ['original', 'original'],
      examples: [
        x('Ce Picasso est un ____, la peinture colle encore.', 'faux', 'Este Picasso é uma falsificação, a tinta ainda está grudando.'),
        x("Un ____ si beau que le musée l'a gardé.", 'faux', 'Uma falsificação tão bonita que o museu ficou com ela.', 'pc'),
        x('Dans la réserve dorment trois ____ célèbres.', 'faux', 'No depósito dormem três falsificações famosas.'),
      ],
      explanation: {
        lead: 'Já termina em "x": o plural não muda. E **la faux** é a foice, da Morte e do trigo!',
        blocks: [
          block('Falso no comércio', 'A bolsa de cinco euros.', [
            ['une **contrefaçon**', 'um produto falsificado'],
          ]),
        ],
      },
    }),
    s('copie', 'noun', {
      definition: 'objet qui imite un original',
      definitionPt: 'objeto que imita um original',
      translationPt: 'cópia', english: 'copy', gender: 'f', topics: ['hobbies', 'work'],
      antonym: ['original', 'original'],
      examples: [
        x('La ____ sourit plus que la vraie.', 'copie', 'A cópia sorri mais que a verdadeira.'),
        x('Une ____ sur soie, à dix euros, sur le quai.', 'copie', 'Uma cópia em seda, a dez euros, no cais.'),
        x('Des étudiants peignent des ____ devant les maîtres.', 'copies', 'Estudantes pintam cópias diante dos mestres.'),
      ],
      explanation: {
        lead: 'É também a folha da prova: **rendez vos copies !** Tremedeira garantida em toda a França.',
        blocks: [
          block('Na prova', 'Caneta na mesa.', [
            ['rendre une **copie** blanche', 'entregar a prova em branco'],
          ]),
        ],
      },
    }),
    s('faussaire', 'noun', {
      definition: 'personne qui fabrique de fausses œuvres',
      definitionPt: 'pessoa que fabrica obras falsas',
      translationPt: 'falsificador', english: 'forger', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ vieillit ses toiles dans le four à pizza.', 'faussaire', 'O falsificador envelhece as telas no forno de pizza.'),
        x("Une ____ de génie n'a jamais signé son nom.", 'faussaire', 'Uma falsificadora genial nunca assinou o próprio nome.', 'pc'),
        x('Deux ____ se vendent le même Monet.', 'faussaires', 'Dois falsificadores vendem um ao outro o mesmo Monet.'),
      ],
      explanation: {
        lead: 'A família de **faux**: **fausse**, **fausser**, **faussaire**. Conselho na cozinha: **un faux-filet** é carne de verdade!',
        blocks: [
          block('No açougue', 'Contrafilé, sem fraude.', [
            ['un **faux-filet** saignant', 'um contrafilé malpassado'],
          ]),
        ],
      },
    }),
    s('léguer', 'verb', {
      definition: 'donner ses biens par testament',
      definitionPt: 'dar os seus bens por testamento',
      translationPt: 'legar, deixar de herança', english: 'to bequeath', topics: ['money', 'family'],
      examples: [
        x('Elle ____ ses tableaux au musée et ses dettes au cousin.', 'lègue', 'Ela deixa os quadros para o museu e as dívidas para o primo.'),
        x('Il a ____ sa collection, moins un petit dessin.', 'légué', 'Ele deixou a coleção de herança, menos um desenhinho.', 'pc'),
        x('Je voudrais ____ mon canapé à la science.', 'léguer', 'Eu gostaria de legar o meu sofá à ciência.', 'inf'),
      ],
      explanation: {
        lead: 'Você já conhece a outra ponta: **hériter**. Entre os dois, um tabelião.',
        blocks: [
          block('A outra ponta', 'Lágrimas e contas.', [
            ["**hériter** d'un tableau", 'herdar um quadro'],
          ]),
        ],
      },
    }),
    s('légataire', 'noun', {
      definition: 'personne qui reçoit un bien par testament',
      definitionPt: 'pessoa que recebe um bem por testamento',
      translationPt: 'legatário, herdeiro', english: 'legatee', gender: 'm', topics: ['people', 'money'],
      examples: [
        x('Le ____ espérait un château, il reçoit une horloge.', 'légataire', 'O herdeiro esperava um castelo, recebe um relógio.'),
        x('Une ____ inconnue entre chez le notaire. Murmures.', 'légataire', 'Uma herdeira desconhecida entra no tabelião. Murmúrios.'),
        x('Les ____ sourient beaucoup trop.', 'légataires', 'Os herdeiros sorriem demais.'),
      ],
      explanation: {
        lead: 'Palavra de tabelião. O campeão: **le légataire universel**, que leva tudo.',
        blocks: [
          block('Leva tudo', 'O gato da marquesa.', [
            ['le **légataire** universel', 'o herdeiro universal'],
          ]),
        ],
      },
    }),
    s('énigmatique', 'adjective', {
      definition: 'difficile à comprendre, plein de mystère',
      definitionPt: 'difícil de entender, cheio de mistério',
      translationPt: 'enigmático', english: 'enigmatic', topics: ['descriptions'],
      antonym: ['clair', 'claro'],
      examples: [
        x('Un sourire ____, ou une rage de dents ?', 'énigmatique', 'Um sorriso enigmático ou uma dor de dente?'),
        x('Une réponse ____ : « Ça dépend du mardi. »', 'énigmatique', 'Uma resposta enigmática: "Depende da terça-feira".'),
        x('Des regards ____ au contrôle des billets.', 'énigmatiques', 'Olhares enigmáticos no controle dos ingressos.'),
      ],
      explanation: {
        lead: 'Truque de Leonardo: olhe para a boca, ela para de sorrir; olhe para os olhos, ela volta.',
        blocks: [
          block('A palavra', 'Do Sphinx.', [
            ['résoudre une **énigme**', 'resolver um enigma'],
          ]),
        ],
      },
    }),
    s('inestimable', 'adjective', {
      definition: 'qui vaut trop pour avoir un prix',
      definitionPt: 'que vale demais para ter um preço',
      translationPt: 'inestimável', english: 'priceless', topics: ['money', 'descriptions'],
      examples: [
        x('Un vase ____, et mon sac à dos qui se tourne.', 'inestimable', 'Um vaso inestimável, e a minha mochila que se vira.'),
        x('Une aide ____ : elle avait un plan du musée.', 'inestimable', 'Uma ajuda inestimável: ela tinha um mapa do museu.', 'im'),
        x('Des bijoux ____ volés en quelques minutes.', 'inestimables', 'Joias inestimáveis roubadas em poucos minutos.'),
      ],
      explanation: {
        lead: 'Notícia verdadeira: em outubro de 2025, ladrões levaram joias da Coroa daqui, em minutos, de escada!',
        blocks: [
          block('Sem preço, de outro jeito', 'Um abraço.', [
            ["ça n'a pas de **prix**", 'isso não tem preço'],
          ]),
        ],
      },
    }),
    s('contemporain', 'adjective', {
      definition: 'de notre époque',
      definitionPt: 'da nossa época',
      translationPt: 'contemporâneo', english: 'contemporary', topics: ['time', 'hobbies'],
      antonym: ['ancien', 'antigo'],
      examples: [
        x("L'art ____ : une banane scotchée au mur.", 'contemporain', 'A arte contemporânea: uma banana colada na parede com fita.'),
        x('Une pyramide ____ dans un palais royal.', 'contemporaine', 'Uma pirâmide contemporânea num palácio real.'),
        x('Des artistes ____ critiquent la banane.', 'contemporains', 'Artistas contemporâneos criticam a banana.'),
      ],
      explanation: {
        lead: 'A banana é real: chama-se Comedian e já foi vendida por milhões. E comida, duas vezes.',
        blocks: [
          block('Aprovar ou não', 'Mão no queixo.', [
            ["un musée d'art **contemporain**", 'um museu de arte contemporânea'],
          ]),
        ],
      },
    }),
    s('esquisse', 'noun', {
      definition: "première version rapide d'un dessin",
      definitionPt: 'primeira versão rápida de um desenho',
      translationPt: 'esboço', english: 'sketch', gender: 'f', topics: ['hobbies'],
      examples: [
        x("L'____ montre un chien, disparu ensuite.", 'esquisse', 'O esboço mostra um cachorro, que depois desapareceu.'),
        x("Une ____ au dos d'une facture d'épicerie.", 'esquisse', 'Um esboço no verso de uma conta de mercearia.'),
        x('Des ____ de mains, encore et encore.', 'esquisses', 'Esboços de mãos, mais e mais.'),
      ],
      explanation: {
        lead: 'Do verbo que Suzette ensinou. O raio X mostra as ideias das quais o pintor desistiu.',
        blocks: [
          block('O arrependimento', 'Termo de pintor: "um arrependimento".', [
            ['un **repentir** sous la peinture', 'uma correção debaixo da pintura'],
          ]),
        ],
      },
    }),
    s("chef-d'œuvre", 'noun', {
      definition: "la meilleure œuvre d'un artiste ; travail parfait",
      definitionPt: 'a melhor obra de um artista; trabalho perfeito',
      translationPt: 'obra-prima', english: 'masterpiece', gender: 'm', topics: ['hobbies', 'descriptions'],
      examples: [
        x('Un ____ derrière six cents téléphones.', "chef-d'œuvre", 'Uma obra-prima atrás de seiscentos celulares.'),
        x("Ta purée est un ____, je l'encadre.", "chef-d'œuvre", 'O seu purê é uma obra-prima, vou emoldurar.'),
        x('Les ____ se cachent dans les salles vides.', "chefs-d'œuvre", 'As obras-primas se escondem nas salas vazias.'),
      ],
      explanation: {
        lead: '"F" mudo aqui: "chê-dëvr"! No plural, só **chefs** ganha "s".',
        blocks: [
          block('O "f" mudo', 'A chave também não fala.', [
            ['une **clef**, une **clé**', 'uma chave, uma chave'],
          ]),
        ],
      },
    }),
    s('buste', 'noun', {
      definition: 'sculpture de la tête et des épaules ; aussi, haut du corps',
      definitionPt: 'escultura da cabeça e dos ombros; também, parte de cima do corpo',
      translationPt: 'busto', english: 'bust', gender: 'm', topics: ['hobbies', 'health'],
      examples: [
        x('Le ____ de César a perdu son nez, pas son orgueil.', 'buste', 'O busto de César perdeu o nariz, não o orgulho.', 'pc'),
        x('Un ____ sert de porte-chapeau chez tante Odile.', 'buste', 'Um busto serve de porta-chapéu na casa da tia Odile.'),
        x("Des ____ en rang, comme à l'arrêt de bus.", 'bustes', 'Bustos em fila, como no ponto de ônibus.'),
      ],
      explanation: {
        lead: 'Toda prefeitura francesa tem um: o de Marianne, você lembra?',
        blocks: [
          block('Na prefeitura', 'Já foi Brigitte Bardot.', [
            ['le **buste** de Marianne', 'o busto de Marianne'],
          ]),
        ],
      },
    }),
    s('sourcil', 'noun', {
      definition: "ligne de poils au-dessus de l'œil",
      definitionPt: 'linha de pelos acima do olho',
      translationPt: 'sobrancelha', english: 'eyebrow', gender: 'm', topics: ['health'],
      examples: [
        x("Elle n'a pas un seul ____, regarde bien !", 'sourcil', 'Ela não tem uma única sobrancelha, olhe bem!'),
        x("Mona lève un ____, le bruit s'arrête.", 'sourcil', 'Mona levanta uma sobrancelha, o barulho para.'),
        x('Il fronce les ____ devant le carré blanc.', 'sourcils', 'Ele franze a testa diante do quadrado branco.'),
      ],
      explanation: {
        lead: '"L" final mudo: "sur-si". Os cílios são **les cils**, com "l" que se ouve. Só o francês...',
        blocks: [
          block('Franzir', 'Desconfiança.', [
            ['froncer les **sourcils**', 'franzir a testa'],
          ]),
        ],
      },
    }),
    s('conservateur', 'noun', {
      definition: 'personne qui dirige une collection de musée ; aussi, personne opposée aux changements',
      definitionPt: 'pessoa que dirige uma coleção de museu; também, pessoa contrária a mudanças',
      translationPt: 'curador, conservador', english: 'curator', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("Le ____ parle aux tableaux, ils l'écoutent.", 'conservateur', 'O curador fala com os quadros, eles o escutam.'),
        x('La ____ mesure la lumière toutes les heures.', 'conservatrice', 'A curadora mede a luz de hora em hora.'),
        x('Les ____ ont voté contre la machine à café.', 'conservateurs', 'Os conservadores votaram contra a máquina de café.', 'pc'),
      ],
      explanation: {
        lead: 'Três em um: museu, política e lata! **Sans conservateurs** é o rótulo do iogurte.',
        blocks: [
          block('No rótulo', 'Letras miúdas.', [
            ['sans **conservateurs**', 'sem conservantes'],
          ]),
        ],
      },
    }),
    s('alarme', 'noun', {
      definition: 'signal sonore de danger ou de vol',
      definitionPt: 'sinal sonoro de perigo ou de roubo',
      translationPt: 'alarme', english: 'alarm', gender: 'f', topics: ['home'],
      examples: [
        x("L'____ sonne : une dame a touché Vénus.", 'alarme', 'O alarme toca: uma senhora encostou em Vênus.'),
        x('Une ____ sans pile garde le trésor.', 'alarme', 'Um alarme sem pilha guarda o tesouro.'),
        x('Des ____ partout, sauf sur le chocolat du bureau.', 'alarmes', 'Alarmes por toda parte, exceto no chocolate do escritório.'),
      ],
      explanation: {
        lead: 'Feminina! De **à l\'arme**, "às armas". O de acordar é outro: **le réveil**.',
        blocks: [
          block('Às armas', 'Origem militar.', [
            ["donner l'**alarme**", 'dar o alarme'],
          ]),
        ],
      },
    }),
    s('expertise', 'noun', {
      definition: 'examen fait par un spécialiste',
      definitionPt: 'exame feito por um especialista',
      translationPt: 'perícia, avaliação', english: 'appraisal', gender: 'f', topics: ['work'],
      examples: [
        x("L'____ conclut : table de 1987, pas de 1787.", 'expertise', 'A perícia conclui: mesa de 1987, não de 1787.'),
        x('Une ____ qui coûte plus que le vase.', 'expertise', 'Uma avaliação que custa mais que o vaso.'),
        x('Deux ____, trois avis.', 'expertises', 'Duas perícias, três opiniões.'),
      ],
      explanation: {
        lead: 'Falso amigo pela metade: antes do conhecimento, é o laudo, do carro batido ao Rembrandt.',
        blocks: [
          block('O perito', 'Do seguro também.', [
            ['un **expert** en assurances', 'um perito de seguros'],
          ]),
        ],
      },
    }),
    s('perspective', 'noun', {
      definition: "art de montrer la distance sur une surface ; aussi, idée de l'avenir",
      definitionPt: 'arte de mostrar a distância numa superfície; também, ideia do futuro',
      translationPt: 'perspectiva', english: 'perspective', gender: 'f', topics: ['hobbies', 'time'],
      examples: [
        x('Avec la ____, la route entre dans le mur.', 'perspective', 'Com a perspectiva, a estrada entra na parede.'),
        x("La ____ d'un déjeuner nous fait accélérer.", 'perspective', 'A perspectiva de um almoço nos faz acelerar.'),
        x('Ce métier offre peu de ____, mais beaucoup de chaises.', 'perspectives', 'Este trabalho oferece poucas perspectivas, mas muitas cadeiras.'),
      ],
      explanation: {
        lead: 'Alinhe-se no pátio: do Louvre à Défense, tudo em linha reta. **La perspective** ao ar livre!',
        blocks: [
          block('Em vista', 'Mala à mão.', [
            ['des vacances en **perspective**', 'férias à vista'],
          ]),
        ],
      },
    }),
    s('touristique', 'adjective', {
      definition: 'qui attire les voyageurs',
      definitionPt: 'que atrai os viajantes',
      translationPt: 'turístico', english: 'touristy', topics: ['descriptions', 'transport'],
      examples: [
        x('Un menu ____, photos floues incluses.', 'touristique', 'Um cardápio turístico, fotos borradas incluídas.'),
        x('Une ville ____ cherche un habitant.', 'touristique', 'Uma cidade turística procura um habitante.'),
        x('Des pièges ____ avec vue, je le savais.', 'touristiques', 'Armadilhas turísticas com vista, eu sabia.', 'im'),
      ],
      explanation: {
        lead: '**Piège à touristes**: cardápio em oito línguas e foto da comida. Fuja!',
        blocks: [
          block('Fuja', 'Preço da cadeira incluído.', [
            ['un **piège** à touristes', 'uma armadilha para turistas'],
          ]),
        ],
      },
    }),
    s('vernissage', 'noun', {
      definition: "fête d'ouverture d'une exposition",
      definitionPt: 'festa de abertura de uma exposição',
      translationPt: 'vernissage', english: 'private view, opening', gender: 'm', topics: ['hobbies', 'people'],
      examples: [
        x('Au ____, personne ne regarde les murs.', 'vernissage', 'No vernissage, ninguém olha para as paredes.'),
        x('Un ____ avec champagne tiède et foulards.', 'vernissage', 'Um vernissage com champanhe morno e lenços.'),
        x('Il vit de ____ en guise de dîners.', 'vernissages', 'Ele vive de vernissages em vez de jantares.'),
      ],
      explanation: {
        lead: 'Nesse dia, os pintores passavam a última camada de verniz. Hoje, só passam bandejas.',
        blocks: [
          block('Falar bonito', 'Com a taça na mão.', [
            ["c'est très... **intéressant**", 'é muito... interessante'],
          ]),
        ],
      },
    }),
    s('mécène', 'noun', {
      definition: 'personne riche qui aide les artistes',
      definitionPt: 'pessoa rica que ajuda os artistas',
      translationPt: 'mecenas', english: 'patron of the arts', gender: 'm', topics: ['people', 'money'],
      examples: [
        x('Un ____ paie le marbre et veut son nez dessus.', 'mécène', 'Um mecenas paga o mármore e quer o nariz dele ali.'),
        x('Une ____ discrète loge six peintres.', 'mécène', 'Uma mecenas discreta hospeda seis pintores.'),
        x('Sans ____, ce plafond serait blanc.', 'mécènes', 'Sem mecenas, este teto seria branco.'),
      ],
      explanation: {
        lead: 'De Mecenas, amigo rico dos poetas de Roma. "S" só no plural, em francês!',
        blocks: [
          block('A ação', 'Desconto no imposto.', [
            ["le **mécénat** d'entreprise", 'o patrocínio cultural de empresas'],
          ]),
        ],
      },
    }),
    s('acquérir', 'verb', {
      definition: "obtenir ou acheter quelque chose d'important",
      definitionPt: 'obter ou comprar algo importante',
      translationPt: 'adquirir', english: 'to acquire', topics: ['money', 'work'],
      antonym: ['vendre', 'vender'],
      examples: [
        x('Le musée ____ un Vermeer grand comme un cahier.', 'acquiert', 'O museu adquire um Vermeer do tamanho de um caderno.'),
        x('Elle a ____ une certaine patience avec les enfants.', 'acquis', 'Ela adquiriu uma certa paciência com as crianças.', 'pc'),
        x("Pour ____ ce château, vends l'autre.", 'acquérir', 'Para adquirir este castelo, venda o outro.', 'inf'),
      ],
      explanation: {
        lead: "Segue **conquérir**: **j'acquiers**, **acquis**. Provérbio: **bien mal acquis ne profite jamais**.",
        blocks: [
          block('O provérbio', 'O ladrão de 1911 concorda.', [
            ['bien mal **acquis** ne profite jamais', 'o que é mal adquirido não dura'],
          ]),
        ],
      },
    }),
    s('acquisition', 'noun', {
      definition: "fait d'obtenir ou d'acheter ; chose achetée",
      definitionPt: 'ato de obter ou comprar; coisa comprada',
      translationPt: 'aquisição', english: 'acquisition', gender: 'f', topics: ['money', 'work'],
      antonym: ['vente', 'venda'],
      examples: [
        x('Notre dernière ____ : un pied de Vénus.', 'acquisition', 'A nossa última aquisição: um pé de Vênus.'),
        x("L'____ d'une langue passe par les gaffes.", 'acquisition', 'A aquisição de uma língua passa pelas gafes.'),
        x('Les ____ récentes sont au sous-sol, avec les balais.', 'acquisitions', 'As aquisições recentes estão no subsolo, com as vassouras.'),
      ],
      explanation: {
        lead: 'A sua: quatro mil palavras. **Une belle acquisition**, diria o curador.',
        blocks: [
          block('Elogio', 'E sem alarme.', [
            ['une belle **acquisition**', 'uma bela aquisição'],
          ]),
        ],
      },
    }),
    s('estimer', 'verb', {
      definition: 'calculer la valeur ; aussi, respecter ; penser',
      definitionPt: 'calcular o valor; também, respeitar; achar',
      translationPt: 'avaliar, estimar', english: 'to estimate, to value', topics: ['money', 'feelings'],
      examples: [
        x('Il ____ la bague à mille euros, et le mariage à moins.', 'estime', 'Ele avalia o anel em mil euros, e o casamento em menos.'),
        x('On a ____ la foule à dix mille personnes.', 'estimé', 'Estimou-se a multidão em dez mil pessoas.', 'pc'),
        x("J'____ avoir assez marché pour un dessert.", 'estime', 'Acho que já andei o bastante para uma sobremesa.'),
      ],
      explanation: {
        lead: 'Três sentidos de elegância: avaliar, prezar e achar. **Je vous estime beaucoup.**',
        blocks: [
          block('Feliz por pouco', 'Só um dedo quebrado.', [
            ['**estimez**-vous heureux', 'dê-se por satisfeito'],
          ]),
        ],
      },
    }),
    s('craqueler', 'verb', {
      definition: 'couvrir de petites fentes',
      definitionPt: 'cobrir de pequenas fissuras',
      translationPt: 'rachar, craquelar', english: 'to crack', topics: ['actions', 'descriptions'],
      examples: [
        x('Le temps ____ la peinture et les genoux.', 'craquelle', 'O tempo racha a pintura e os joelhos.'),
        x('La chaleur a ____ le vernis.', 'craquelé', 'O calor rachou o verniz.', 'pc'),
        x("Un faux doit ____ juste ce qu'il faut.", 'craqueler', 'Uma falsificação deve rachar na medida certa.', 'inf'),
      ],
      explanation: {
        lead: 'Dobra o "l": **il craquelle**. O biscoito da Bretanha que faz isso na boca: **le craquelin**.',
        blocks: [
          block('As fissuras', 'Como lama seca.', [
            ['la peinture est **craquelée**', 'a pintura está rachada'],
          ]),
        ],
      },
    }),
    s('fresque', 'noun', {
      definition: 'grande peinture faite sur un mur',
      definitionPt: 'grande pintura feita numa parede',
      translationPt: 'afresco', english: 'fresco', gender: 'f', topics: ['hobbies'],
      examples: [
        x("Une ____ de dix mètres, et l'artiste a oublié un pied.", 'fresque', 'Um afresco de dez metros, e o artista esqueceu um pé.', 'pc'),
        x('Sur la ____, Vénus prépare son départ.', 'fresque', 'No afresco, Vênus prepara a partida.'),
        x('Des ____ romaines sauvées par la cendre.', 'fresques', 'Afrescos romanos salvos pela cinza.'),
      ],
      explanation: {
        lead: 'Do italiano "fresco": pinta-se na massa ainda úmida. Os muros de Bruxelas têm **des fresques** de BD.',
        blocks: [
          block('Na rua', 'Tintim na esquina.', [
            ['une **fresque** murale', 'um mural'],
          ]),
        ],
      },
    }),
    s('sarcophage', 'noun', {
      definition: 'cercueil de pierre des anciens',
      definitionPt: 'caixão de pedra dos antigos',
      translationPt: 'sarcófago', english: 'sarcophagus', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Le ____ pèse douze tonnes, bon courage aux voleurs.', 'sarcophage', 'O sarcófago pesa doze toneladas, boa sorte aos ladrões.'),
        x('Un ____ où deux époux sourient depuis 2500 ans.', 'sarcophage', 'Um sarcófago onde um casal sorri há 2.500 anos.'),
        x('Des ____ ouverts, et personne dedans.', 'sarcophages', 'Sarcófagos abertos, e ninguém dentro.'),
      ],
      explanation: {
        lead: 'Em grego, "comedor de carne"! O casal que sorri existe: **le sarcophage des Époux**, etrusco.',
        blocks: [
          block('Comedor de carne', 'O outro, vegetariano.', [
            ['**sarcophage** : « mangeur de chair »', 'sarcófago: "comedor de carne"'],
          ]),
        ],
      },
    }),
    s('autoportrait', 'noun', {
      definition: "tableau où l'artiste se représente lui-même",
      definitionPt: 'quadro em que o artista representa a si mesmo',
      translationPt: 'autorretrato', english: 'self-portrait', gender: 'm', topics: ['hobbies'],
      examples: [
        x('Son ____ a de meilleurs cheveux que lui.', 'autoportrait', 'O autorretrato dele tem cabelos melhores que ele.'),
        x('Un ____ par an, et les rides arrivent.', 'autoportrait', 'Um autorretrato por ano, e as rugas chegam.'),
        x('Les ____ de Rembrandt racontent toute une vie.', 'autoportraits', 'Os autorretratos de Rembrandt contam uma vida inteira.'),
      ],
      explanation: {
        lead: 'O de hoje, com o braço esticado: **un selfie**. No Quebec, claro: **un égoportrait**!',
        blocks: [
          block('No Quebec', 'Ego + retrato.', [
            ['un **égoportrait**', 'uma selfie'],
          ]),
        ],
      },
    }),
    s('guichetier', 'noun', {
      definition: 'employé qui vend des billets derrière une vitre',
      definitionPt: 'funcionário que vende ingressos atrás de um vidro',
      translationPt: 'bilheteiro', english: 'ticket clerk', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ dit « fermé » dans douze langues.', 'guichetier', 'O bilheteiro diz "fechado" em doze línguas.'),
        x("La ____ m'a rendu mon sourire et ma monnaie.", 'guichetière', 'A bilheteira me devolveu o sorriso e o troco.', 'pc'),
        x('Les ____ mangent à midi pile, courage.', 'guichetiers', 'Os bilheteiros comem ao meio-dia em ponto, coragem.'),
      ],
      explanation: {
        lead: 'De **guichet**, que você conhece. No jogo com tudo vendido: **à guichets fermés**.',
        blocks: [
          block('Tudo vendido', 'O sonho do teatro.', [
            ['jouer à **guichets** fermés', 'lotar a casa'],
          ]),
        ],
      },
    }),
    s('gratuité', 'noun', {
      definition: 'fait de ne rien coûter',
      definitionPt: 'fato de não custar nada',
      translationPt: 'gratuidade', english: 'free admission', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ du premier dimanche remplit la cour.', 'gratuité', 'A gratuidade do primeiro domingo enche o pátio.'),
        x('On demande la ____ pour les chiens savants.', 'gratuité', 'A gente pede a gratuidade para os cachorros sabidos.'),
        x('La ____ a un prix : trois heures debout.', 'gratuité', 'A gratuidade tem um preço: três horas em pé.'),
      ],
      explanation: {
        lead: 'De **gratuit**. No cartaz da loja: **offert**. Menores de dezoito não pagam aqui.',
        blocks: [
          block('No cartaz', 'Compre dois.', [
            ['le troisième est **offert**', 'o terceiro é grátis'],
          ]),
        ],
      },
    }),
    s('flash', 'noun', {
      definition: 'lumière brève pour les photos ; aussi, courte information',
      definitionPt: 'luz breve para as fotos; também, notícia curta',
      translationPt: 'flash', english: 'flash', gender: 'm', topics: ['hobbies', 'communication'],
      examples: [
        x('Un ____, et la statue a cligné des yeux.', 'flash', 'Um flash, e a estátua piscou.', 'pc'),
        x('Sans ____, monsieur ! Sans perche non plus !', 'flash', 'Sem flash, senhor! Sem pau de selfie também!'),
        x('Le ____ info de midi parle du vol.', 'flash', 'O boletim de notícias do meio-dia fala do roubo.'),
      ],
      explanation: {
        lead: 'O radar da estrada também: **se faire flasher**. A foto chega em casa com a multa.',
        blocks: [
          block('No radar', 'A foto mais cara da viagem.', [
            ['je me suis fait **flasher**', 'fui pego no radar'],
          ]),
        ],
      },
    }),
    s('affluence', 'noun', {
      definition: 'grand nombre de gens au même endroit',
      definitionPt: 'grande número de pessoas no mesmo lugar',
      translationPt: 'movimento, multidão', english: 'crowds', gender: 'f', topics: ['places', 'people'],
      examples: [
        x('Forte ____ devant la Joconde, désert chez les Hollandais.', 'affluence', 'Grande movimento diante da Mona Lisa, deserto na ala dos holandeses.'),
        x("L'____ baisse vers dix-huit heures, chut.", 'affluence', 'O movimento diminui por volta das dezoito horas, psiu.'),
        x("Aux heures d'____, tiens ton chapeau.", 'affluence', 'Nos horários de pico, segure o chapéu.', 'i'),
      ],
      explanation: {
        lead: 'Falso amigo: riqueza não, gente sim! De **affluer**, correr para o mesmo rio.',
        blocks: [
          block('O pico', 'Metrô das oito.', [
            ['aux heures de **pointe**', 'nos horários de pico'],
          ]),
        ],
      },
    }),
    s('bousculade', 'noun', {
      definition: 'foule où tout le monde se pousse',
      definitionPt: 'multidão em que todo mundo se empurra',
      translationPt: 'empurra-empurra', english: 'crush, scramble', gender: 'f', topics: ['people'],
      examples: [
        x("Dans la ____, j'ai perdu un bouton et gagné un parapluie.", 'bousculade', 'No empurra-empurra, perdi um botão e ganhei um guarda-chuva.', 'pc'),
        x('La ____ pour une photo floue.', 'bousculade', 'O empurra-empurra por uma foto borrada.'),
        x('Pas de ____ devant les Rubens, il y a de la place.', 'bousculades', 'Sem empurra-empurra diante dos Rubens, tem lugar.'),
      ],
      explanation: {
        lead: 'De **bousculer**, empurrar. Agenda cheia: **une semaine bousculée**.',
        blocks: [
          block('O verbo', 'E não pediu desculpa.', [
            ["il m'a **bousculé**", 'ele me empurrou'],
          ]),
        ],
      },
    }),
    s('détailler', 'verb', {
      definition: 'regarder ou décrire chaque petite partie',
      definitionPt: 'olhar ou descrever cada pequena parte',
      translationPt: 'detalhar, examinar', english: 'to detail, to scrutinize', topics: ['actions'],
      examples: [
        x('Mona me ____ des pieds à la tête.', 'détaille', 'Mona me examina dos pés à cabeça.'),
        x('Le guide a ____ chaque bouton du roi.', 'détaillé', 'O guia detalhou cada botão do rei.', 'pc'),
        x("Prends le temps de ____ l'arrière-plan.", 'détailler', 'Reserve um tempo para examinar o fundo.', 'inf'),
      ],
      explanation: {
        lead: 'A venda no varejo: **la vente au détail**. Pedacinho por pedacinho, literalmente.',
        blocks: [
          block('No varejo', 'Uma maçã só.', [
            ['vendre au **détail**', 'vender no varejo'],
          ]),
        ],
      },
    }),
    s('vandaliser', 'verb', {
      definition: 'abîmer un bien exprès',
      definitionPt: 'estragar um bem de propósito',
      translationPt: 'vandalizar', english: 'to vandalize', topics: ['actions'],
      antonym: ['protéger', 'proteger'],
      examples: [
        x('Un pigeon ____ la statue depuis 1889.', 'vandalise', 'Um pombo vandaliza a estátua desde 1889.'),
        x('On a ____ mon bonhomme de neige !', 'vandalisé', 'Vandalizaram o meu boneco de neve!', 'pc'),
        x("Personne n'oserait ____ sous les yeux de Mona.", 'vandaliser', 'Ninguém ousaria vandalizar debaixo dos olhos de Mona.', 'inf'),
      ],
      explanation: {
        lead: 'Dos vândalos, que saquearam Roma. A palavra **vandalisme** nasceu na Revolução Francesa!',
        blocks: [
          block('Os vândalos', 'Hoje, com spray.', [
            ['un acte de **vandalisme**', 'um ato de vandalismo'],
          ]),
        ],
      },
    }),
    s('vitrine', 'noun', {
      definition: "grande vitre où l'on expose des objets",
      definitionPt: 'grande vidro onde se expõem objetos',
      translationPt: 'vitrine', english: 'display case, shop window', gender: 'f', topics: ['places', 'money'],
      examples: [
        x("La ____ protège une couronne et beaucoup d'empreintes.", 'vitrine', 'A vitrine protege uma coroa e muitas marcas de dedo.'),
        x('Une ____ de Noël avec un train qui fume.', 'vitrine', 'Uma vitrine de Natal com um trem que solta fumaça.'),
        x('Lécher les ____ ne coûte rien.', 'vitrines', 'Olhar vitrines não custa nada.'),
      ],
      explanation: {
        lead: 'Último exemplo ao pé da letra: "lamber vitrines"! É o passeio olhando sem comprar.',
        blocks: [
          block('Só olhando', 'A resposta à vendedora.', [
            ['je **regarde**, merci', 'só estou olhando, obrigado'],
          ]),
        ],
      },
    }),
    s('restaurateur', 'noun', {
      definition: 'personne qui répare les œuvres ; aussi, patron de restaurant',
      definitionPt: 'pessoa que conserta as obras; também, dono de restaurante',
      translationPt: 'restaurador, dono de restaurante', english: 'restorer, restaurant owner', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ nettoie un ange au coton-tige.', 'restaurateur', 'O restaurador limpa um anjo com cotonete.'),
        x('Une ____ a trouvé un chat sous le saint.', 'restauratrice', 'Uma restauradora achou um gato debaixo do santo.', 'pc'),
        x("Les ____ du quartier vident l'eau et comptent les chaises.", 'restaurateurs', 'Os donos de restaurante do bairro tiram a água e contam as cadeiras.'),
      ],
      explanation: {
        lead: 'Restaura quadros ou estômagos! O primeiro **restaurant** era um caldo que restaurava as forças.',
        blocks: [
          block('Restaurar-se', 'Garfo na mão.', [
            ['se **restaurer**', 'comer alguma coisa'],
          ]),
        ],
      },
    }),
    s('inspecter', 'verb', {
      definition: 'examiner avec attention pour contrôler',
      definitionPt: 'examinar com atenção para controlar',
      translationPt: 'inspecionar', english: 'to inspect', topics: ['actions', 'work'],
      examples: [
        x('Elle ____ mon sac et trouve une baguette.', 'inspecte', 'Ela inspeciona a minha bolsa e acha uma baguete.'),
        x('Il a ____ la salle : rien, sauf une chaussure.', 'inspecté', 'Ele inspecionou a sala: nada, exceto um sapato.', 'pc'),
        x('Chaque soir, il faut ____ trente-cinq mille œuvres.', 'inspecter', 'Toda noite, é preciso inspecionar trinta e cinco mil obras.', 'inf'),
      ],
      explanation: {
        lead: 'Quem faz: **un inspecteur**, da polícia, da escola ou dos impostos. Sorria para os três.',
        blocks: [
          block('Os impostos', 'Café servido?', [
            ["l'**inspecteur** des impôts", 'o fiscal do imposto'],
          ]),
        ],
      },
    }),
    s('remarquable', 'adjective', {
      definition: "qui mérite d'être vu ou admiré",
      definitionPt: 'que merece ser visto ou admirado',
      translationPt: 'notável', english: 'remarkable', topics: ['descriptions'],
      antonym: ['banal', 'banal'],
      examples: [
        x('Un travail ____ pour un homme sans lunettes.', 'remarquable', 'Um trabalho notável para um homem sem óculos.'),
        x('Une collection ____ de petites cuillères.', 'remarquable', 'Uma coleção notável de colherinhas.'),
        x('Des progrès ____ : tu rêves en français.', 'remarquables', 'Progressos notáveis: você sonha em francês.'),
      ],
      explanation: {
        lead: 'De **remarquer**, notar. Elogio de professor: **remarquable** vence **très bien**.',
        blocks: [
          block('O comentário', 'Virou elogio ou queixa.', [
            ['faire une **remarque**', 'fazer uma observação'],
          ]),
        ],
      },
    }),
    s('reproduction', 'noun', {
      definition: "copie d'une œuvre ; aussi, fait d'avoir des petits",
      definitionPt: 'cópia de uma obra; também, ato de ter filhotes',
      translationPt: 'reprodução', english: 'reproduction', gender: 'f', topics: ['hobbies', 'nature'],
      antonym: ['original', 'original'],
      examples: [
        x('Une ____ de Monet au-dessus des toilettes.', 'reproduction', 'Uma reprodução de Monet em cima do vaso sanitário.'),
        x('La ____ des escargots prend douze heures.', 'reproduction', 'A reprodução dos caracóis leva doze horas.'),
        x('Des ____ en plâtre, un peu trop blanches.', 'reproductions', 'Reproduções em gesso, um pouco brancas demais.'),
      ],
      explanation: {
        lead: 'Do pôster ao coelho. No livro, o aviso: **reproduction interdite**.',
        blocks: [
          block('No livro', 'Os coelhos não leram.', [
            ['**reproduction** interdite', 'reprodução proibida'],
          ]),
        ],
      },
    }),
    s('splendide', 'adjective', {
      definition: "d'une grande beauté",
      definitionPt: 'de grande beleza',
      translationPt: 'esplêndido', english: 'splendid', topics: ['descriptions'],
      antonym: ['horrible', 'horrível'],
      examples: [
        x("Un plafond ____, et j'ai mal au cou.", 'splendide', 'Um teto esplêndido, e estou com dor no pescoço.'),
        x('Une journée ____ passée au sous-sol.', 'splendide', 'Um dia esplêndido passado no subsolo.'),
        x('Des couleurs ____ sous trois siècles de poussière.', 'splendides', 'Cores esplêndidas debaixo de três séculos de poeira.'),
      ],
      explanation: {
        lead: 'Os três degraus: **beau**, **superbe**, **splendide**. O último abre bem os braços.',
        blocks: [
          block('O esplendor', 'Do rei Sol.', [
            ['dans toute sa **splendeur**', 'em todo o seu esplendor'],
          ]),
        ],
      },
    }),
    s('emplacement', 'noun', {
      definition: 'endroit où se trouve ou se met une chose',
      definitionPt: 'lugar onde está ou se põe uma coisa',
      translationPt: 'localização, vaga', english: 'location, spot', gender: 'm', topics: ['places'],
      examples: [
        x("L'____ vide a attiré plus de monde que le tableau.", 'emplacement', 'O lugar vazio atraiu mais gente que o quadro.', 'pc'),
        x('Bel ____ : entre le café et les toilettes.', 'emplacement', 'Bela localização: entre o café e o banheiro.'),
        x('Des ____ réservés aux bus jaunes.', 'emplacements', 'Vagas reservadas para ônibus amarelos.'),
      ],
      explanation: {
        lead: 'Primeiro exemplo: verdade! Em 1911, filas para ver a parede sem a Mona Lisa.',
        blocks: [
          block('No camping', 'Perto do chuveiro.', [
            ['un **emplacement** de camping', 'uma vaga de camping'],
          ]),
        ],
      },
    }),
    s('chronologique', 'adjective', {
      definition: "dans l'ordre du temps",
      definitionPt: 'na ordem do tempo',
      translationPt: 'cronológico', english: 'chronological', topics: ['time'],
      examples: [
        x("L'ordre ____ commence toujours par un caillou.", 'chronologique', 'A ordem cronológica começa sempre com uma pedra.'),
        x('Une visite ____ : sept mille ans avant midi.', 'chronologique', 'Uma visita cronológica: sete mil anos antes do meio-dia.'),
        x('Des tableaux ____ que personne ne lit.', 'chronologiques', 'Tabelas cronológicas que ninguém lê.'),
      ],
      explanation: {
        lead: '"Ch" como "k": **chronique**, **chrétien**, **orchestre**. De Chronos, o tempo.',
        blocks: [
          block('O cronômetro', 'Corra.', [
            ['lancer le **chrono**', 'disparar o cronômetro'],
          ]),
        ],
      },
    }),
    s('considérer', 'verb', {
      definition: 'regarder comme ; aussi, examiner avec attention',
      definitionPt: 'ver como; também, examinar com atenção',
      translationPt: 'considerar', english: 'to consider', topics: ['actions', 'communication'],
      examples: [
        x('Mona ____ la question, puis le plafond.', 'considère', 'Mona considera a pergunta, depois o teto.'),
        x("On l'a ____ comme fou, puis comme un génie.", 'considéré', 'Ele foi considerado louco, depois gênio.', 'pc'),
        x('Il faut ____ le cadre aussi, il est cher.', 'considérer', 'É preciso considerar a moldura também, é cara.', 'inf'),
      ],
      explanation: {
        lead: 'Fim de carta oficial: **veuillez agréer l\'expression de ma considération distinguée**. Quer dizer "tchau".',
        blocks: [
          block('No fim da carta', 'Respire no meio.', [
            ['ma **considération** distinguée', 'os meus sentimentos de distinta consideração'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Rester bouche bée', {
      definition: "rester la bouche ouverte de surprise ou d'admiration",
      definitionPt: 'Entrou na sala. O sanduíche parou no ar.',
      translationPt: 'ficar boquiaberto', english: 'To be left open-mouthed', topics: ['feelings'],
      example: { text: 'Devant la Victoire, on ne peut que rester bouche ____.', answer: 'bée', wrong: ['bébé', 'baie', 'belle'], pt: 'Diante da Vitória, só dá para ficar boquiaberto.' },
      explanation: {
        lead: '**Béer** é estar aberto: verbo que só sobrou aqui. O queixo de outro: caiu.',
        blocks: [
          block('De queixo caído', 'Outra boca.', [
            ['**bouche** ouverte, comme un poisson', 'boca aberta, como um peixe'],
          ]),
        ],
      },
    }),
    p('Rire sous cape', {
      definition: 'se moquer en cachette, sans le montrer',
      definitionPt: 'O diretor tropeça. A guarda olha o teto, vermelha.',
      translationPt: 'rir por dentro, às escondidas', english: "To laugh up one's sleeve", topics: ['feelings'],
      example: { text: 'On croit Mona sérieuse, mais elle doit rire sous ____.', answer: 'cape', wrong: ['cap', 'capes', 'cave'], pt: 'Pensam que Mona é séria, mas ela deve estar rindo por dentro.' },
      explanation: {
        lead: 'Debaixo da capa ninguém vê. Os mosqueteiros também tinham uma!',
        blocks: [
          block('Capa e espada', "O gênero do D'Artagnan.", [
            ["un film de **cape** et d'épée", 'um filme de capa e espada'],
          ]),
        ],
      },
    }),
    p('Être aux premières loges', {
      definition: 'être très bien placé pour voir',
      definitionPt: 'O casal da frente briga. Você tem pipoca.',
      translationPt: 'estar de camarote', english: 'To have a ringside seat', topics: ['places'],
      example: { text: 'Assise près du tableau, Mona semble être aux premières ____.', answer: 'loges', wrong: ['loge', 'places', 'horloges'], pt: 'Sentada perto do quadro, Mona parece estar de camarote.' },
      explanation: {
        lead: 'Do teatro: **la loge** é o camarote. É também o camarim, e a portaria da zeladora!',
        blocks: [
          block('A zeladora', 'Sabe tudo.', [
            ['la **loge** de la concierge', 'a portaria da zeladora'],
          ]),
        ],
      },
    }),
    p('Rester de marbre', {
      definition: 'ne montrer aucune émotion',
      definitionPt: 'Piada, careta, dança. A guarda nem pisca.',
      translationPt: 'ficar impassível', english: 'To remain stony-faced', topics: ['feelings'],
      example: { text: "J'ai tout essayé, elle a réussi à rester de ____.", answer: 'marbre', wrong: ['arbre', 'marbres', 'marge'], pt: 'Tentei de tudo, ela conseguiu ficar impassível.' },
      explanation: {
        lead: 'Como as estátuas ao lado. **Être de glace**, de gelo, também serve.',
        blocks: [
          block('O mais frio', 'Olhar de inverno.', [
            ['rester de **glace**', 'ficar frio, indiferente'],
          ]),
        ],
      },
    }),
    p("Se payer la tête de quelqu'un", {
      definition: "se moquer de quelqu'un",
      definitionPt: '"O quadro verdadeiro está no banheiro." Você foi olhar.',
      translationPt: 'tirar sarro da cara de alguém', english: 'To make fun of someone', topics: ['communication'],
      example: { text: 'Ne souris pas comme ça, tu dois te ____ la tête du touriste.', answer: 'payer', wrong: ['paye', 'parier', 'payé'], pt: 'Não sorria assim, você deve estar tirando sarro da cara do turista.' },
      explanation: {
        lead: 'Eles compram a cabeça, nós tiramos sarro da cara.',
        blocks: [
          block('Você está brincando', 'Sobrancelha erguida.', [
            ['tu te **moques** de moi ?', 'está rindo da minha cara?'],
          ]),
        ],
      },
    }),
    p('En mettre plein la vue', {
      definition: 'impressionner les autres',
      definitionPt: 'Lustre, escada, ouro, trombetas. E era só o banheiro.',
      translationPt: 'impressionar, arrasar', english: 'To dazzle', topics: ['descriptions'],
      example: { text: 'Les rois savaient en mettre plein la ____.', answer: 'vue', wrong: ['vie', 'rue', 'vues'], pt: 'Os reis sabiam impressionar.' },
      explanation: {
        lead: '"Encher a vista". A nossa vista também se enche.',
        blocks: [
          block('Conhecer de vista', 'Só um aceno.', [
            ["connaître quelqu'un de **vue**", 'conhecer alguém de vista'],
          ]),
        ],
      },
    }),
    p('Ne pas en croire ses yeux', {
      definition: "être très étonné de ce qu'on voit",
      definitionPt: 'Atrás da porta, sozinha: a Mona Lisa. E mais ninguém.',
      translationPt: 'não acreditar no que vê', english: "To not believe one's eyes", topics: ['feelings'],
      example: { text: "La salle vide ! J'ai cru ne pas en croire mes ____.", answer: 'yeux', wrong: ['œil', 'jeux', 'vieux'], pt: 'A sala vazia! Não acreditei no que via.' },
      explanation: {
        lead: 'Ouvidos também: **ne pas en croire ses oreilles**.',
        blocks: [
          block('Com os ouvidos', 'Preço da água no café.', [
            ["je n'en crois pas mes **oreilles**", 'não acredito no que ouço'],
          ]),
        ],
      },
    }),
    p('Passer inaperçu', {
      definition: 'ne pas être remarqué',
      definitionPt: 'Terça de manhã, um avental branco. Ele sai com o quadro.',
      translationPt: 'passar despercebido', english: 'To go unnoticed', topics: ['descriptions'],
      example: { text: 'En blouse blanche, le voleur a pu passer ____.', answer: 'inaperçu', wrong: ['aperçu', 'imprévu', 'inaperçue'], pt: 'De avental branco, o ladrão pôde passar despercebido.' },
      explanation: {
        lead: 'Combina com quem passa: **elle passe inaperçue**. Foi assim em 1911!',
        blocks: [
          block('O verbo', 'De longe.', [
            ['**apercevoir** la tour au loin', 'avistar a torre ao longe'],
          ]),
        ],
      },
    }),
    p('Ne pas savoir où donner de la tête', {
      definition: 'avoir trop de choses à faire ou à voir',
      definitionPt: 'Trinta e cinco mil obras. Uma hora e meia. Um mapa rasgado.',
      translationPt: 'não saber por onde começar', english: 'To not know which way to turn', topics: ['feelings'],
      example: { text: 'Grecs, Égyptiens, café : on risque de ne pas savoir où donner de la ____.', answer: 'tête', wrong: ['bête', 'têtes', 'fête'], pt: 'Gregos, egípcios, café: a gente corre o risco de não saber por onde começar.' },
      explanation: {
        lead: 'Aqui, literal: a cada passo, a cabeça vira. Vale para o trabalho também.',
        blocks: [
          block('Por cabeça', 'Fila do bilhete.', [
            ['dix euros par **tête**', 'dez euros por cabeça'],
          ]),
        ],
      },
    }),
    p('Découvrir le pot aux roses', {
      definition: 'trouver la vérité cachée',
      definitionPt: 'Debaixo da tinta, a assinatura: "Made in 1987".',
      translationPt: 'descobrir a tramoia', english: 'To uncover the truth', topics: ['communication'],
      example: { text: 'Avec un simple coton-tige, elle a su découvrir le pot aux ____.', answer: 'roses', wrong: ['rosses', 'rousses', 'rose'], pt: 'Com um simples cotonete, ela soube descobrir a tramoia.' },
      explanation: {
        lead: 'O pote dos segredos, da Idade Média. O que havia dentro? Ninguém concorda.',
        blocks: [
          block('Os verdadeiros', 'Regue às quintas.', [
            ['un **pot** de fleurs', 'um vaso de flores'],
          ]),
        ],
      },
    }),
    p("C'est pas de la tarte", {
      definition: "c'est difficile (familier)",
      definitionPt: 'Oito milhões de visitantes, um esfregão.',
      translationPt: 'não é moleza', english: "It's no picnic", topics: ['descriptions'],
      example: { text: "Nettoyer un Rubens au coton-tige, c'est pas de la ____ !", answer: 'tarte', wrong: ['carte', 'tartes', 'tasse'], pt: 'Limpar um Rubens com cotonete não é moleza!' },
      explanation: {
        lead: "Sem o **ne**, como se fala. O fácil também é doce: **c'est du gâteau**.",
        blocks: [
          block('O contrário', 'Sobremesa de novo.', [
            ["c'est du **gâteau** !", 'é moleza!'],
          ]),
        ],
      },
    }),
    p('Avoir le sourire en coin', {
      definition: "sourire d'un seul côté, avec un air moqueur",
      definitionPt: '"Claro, senhor, o elevador fica no quinto andar."',
      translationPt: 'ter um sorriso maroto', english: 'To have a smirk', topics: ['feelings'],
      example: { text: 'Méfie-toi quand elle semble avoir le sourire en ____.', answer: 'coin', wrong: ['loin', 'coing', 'point'], pt: 'Desconfie quando ela parece estar com um sorriso maroto.' },
      explanation: {
        lead: '**Le coin** é a esquina e o canto. O café da esquina: **le café du coin**.',
        blocks: [
          block('A esquina', 'Seu escritório.', [
            ['le café du **coin**', 'o café da esquina'],
          ]),
        ],
      },
    }),
    p('Faire bande à part', {
      definition: "rester à l'écart du groupe",
      definitionPt: 'O grupo vai para a esquerda. Ele, para o café.',
      translationPt: 'ficar no seu canto, separado do grupo', english: 'To keep to oneself', topics: ['people'],
      example: { text: 'À chaque musée, tu finis par faire ____ à part.', answer: 'bande', wrong: ['blonde', 'bandes', 'banque'], pt: 'Em cada museu, você acaba se separando do grupo.' },
      explanation: {
        lead: 'Filme de Godard, 1964: três amigos atravessam o Louvre correndo, em nove minutos!',
        blocks: [
          block('A história em quadrinhos', 'Outra faixa.', [
            ['une **bande** dessinée', 'uma história em quadrinhos'],
          ]),
        ],
      },
    }),
    p("Ouvrir l'œil, et le bon", {
      definition: 'faire très attention',
      definitionPt: 'Turno da noite, trinta e cinco mil obras, um barulhinho.',
      translationPt: 'ficar de olho bem aberto', english: "To keep one's eyes peeled", topics: ['actions'],
      example: { text: "La nuit, au musée, il faut ouvrir l'____, et le bon.", answer: 'œil', wrong: ['yeux', 'œuf', 'œuvre'], pt: 'À noite, no museu, é preciso ficar de olho bem aberto.' },
      explanation: {
        lead: '"E o bom!": um dos dois é melhor. Mona usa os dois, e a sobrancelha.',
        blocks: [
          block('Não dormir', 'Noite de café.', [
            ["ne pas fermer l'**œil**", 'não pregar o olho'],
          ]),
        ],
      },
    }),
    p('Perdre le fil', {
      definition: 'ne plus savoir où on en est dans une histoire',
      definitionPt: '"Como eu dizia, o rei... Que rei?"',
      translationPt: 'perder o fio da meada', english: 'To lose the thread', topics: ['communication'],
      example: { text: 'Après le quatorzième Louis, on commence à ____ le fil.', answer: 'perdre', wrong: ['perte', 'perdu', 'prendre'], pt: 'Depois do décimo quarto Luís, a gente começa a perder o fio da meada.' },
      explanation: {
        lead: 'O fio de Ariadne, no labirinto. O Louvre também precisaria de um.',
        blocks: [
          block('No telefone', 'Antigo, com fio.', [
            ['un coup de **fil**', 'um telefonema'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('louvre-audioguide', 'Où est la Joconde ?', {
      cefr: 'B2',
      summaryPt: 'No museu: um audioguia teimoso e um atalho pelos egípcios',
      topics: ['places', 'hobbies'],
      dialogue: {
        scene: "Un étudiant qui copie un tableau t'aide à trouver ton chemin.",
        scenePt: 'Um estudante que copia um quadro ajuda você a achar o caminho.',
        partner: { name: 'Anatole, copiste', icon: '👨🏽‍🎨' },
        turns: [
          { speaker: 'them', text: "Tu tournes en rond ? C'est la quatrième fois que tu passes.", pt: 'Está andando em círculos? É a quarta vez que você passa.' },
          { speaker: 'you', text: 'Mon ____ est réglé en finnois, tant pis. Tu sais où est la Joconde ?', answer: 'audioguide', wrong: ['audioguides', 'autorité', 'audience'], pt: 'O meu audioguia está em finlandês, paciência. Você sabe onde está a Mona Lisa?' },
          { speaker: 'them', text: 'Tout droit, à gauche, deux escaliers, et tu suis le bruit.', pt: 'Reto, à esquerda, duas escadas, e siga o barulho.' },
          { speaker: 'you', text: 'Il y a beaucoup de monde ?', pt: 'Tem muita gente?', wrong: ['Il y a beaucoup du monde ?', 'Il a beaucoup de monde ?', 'Il y a beaucoup de le monde ?'] },
          { speaker: 'them', text: 'Une mer de téléphones. Elle est petite, en plus. Tu veux un raccourci ?', pt: 'Um mar de celulares. E ela é pequena, ainda por cima. Quer um atalho?' },
          { speaker: 'you', text: 'Avec plaisir. Par où ?', pt: 'Com prazer. Por onde?', wrong: ['Avec plaisir. Pour où ?', 'Avec plaisir. Par quand ?', 'Avec plaisir. Par quel ?'] },
          { speaker: 'them', text: "Par les Égyptiens. Personne n'y court.", pt: 'Pelos egípcios. Ninguém corre lá.' },
          { speaker: 'you', text: 'La ____ a meilleure mine que moi ce matin. Je vais me sentir chez moi.', answer: 'momie', wrong: ['momies', 'moitié', 'mobile'], pt: 'A múmia está com uma cara melhor que a minha hoje de manhã. Vou me sentir em casa.' },
          { speaker: 'them', text: 'Ha ha ! Dis bonjour au scribe. Il écoute depuis quatre mille ans.', pt: 'Ha, ha! Diga oi ao escriba. Ele escuta há quatro mil anos.' },
          { speaker: 'you', text: 'Ce ____ est un canard, ou un juron. Et toi, tu copies quoi ?', answer: 'hiéroglyphe', wrong: ['hiéroglyphes', 'pirogue', 'photographe'], pt: 'Este hieróglifo é um pato, ou um palavrão. E você, está copiando o quê?' },
          { speaker: 'them', text: 'Un Chardin. Une raie, des huîtres, un chat. Troisième mois.', pt: 'Um Chardin. Uma arraia, ostras, um gato. Terceiro mês.' },
          { speaker: 'you', text: "Cette ____ me donne faim. C'est normal ?", answer: 'nature morte', wrong: ['natures mortes', 'nature', 'natte'], pt: 'Esta natureza-morta me dá fome. É normal?' },
          { speaker: 'them', text: 'Très. Le chat aussi a faim, regarde-le.', pt: 'Muito. O gato também está com fome, olhe para ele.' },
          { speaker: 'you', text: 'Une ____ sur soie, à dix euros, sur le quai. La tienne est bien plus belle.', answer: 'copie', wrong: ['copies', 'copiste', 'couple'], pt: 'Uma cópia em seda, a dez euros, no cais. A sua é bem mais bonita.' },
          { speaker: 'them', text: 'Merci. Mais ne dis pas ça trop fort, le gardien compte mes pinceaux.', pt: 'Obrigado. Mas não diga isso alto, o guarda conta os meus pincéis.' },
          { speaker: 'you', text: 'Tu as le droit de la garder ?', pt: 'Você tem o direito de ficar com ela?', wrong: ['Tu as le droit de garder la ?', 'Tu es le droit de la garder ?', 'Tu as le droite de la garder ?'] },
          { speaker: 'them', text: "Oui, mais elle doit être plus petite ou plus grande que l'original. C'est la règle.", pt: 'Sim, mas ela tem de ser menor ou maior que o original. É a regra.' },
          { speaker: 'you', text: 'Les ____ se cachent dans les salles vides. Merci du conseil !', answer: "chefs-d'œuvre", wrong: ["chef-d'œuvre", 'chercheurs', 'chœurs'], pt: 'As obras-primas se escondem nas salas vazias. Obrigado pelo conselho!' },
          { speaker: 'them', text: "Reviens me dire si elle t'a souri.", pt: 'Volte para me dizer se ela sorriu para você.' },
          { speaker: 'you', text: "D'accord. À gauche des momies ?", pt: 'Combinado. À esquerda das múmias?', wrong: ["D'accord. À gauche de les momies ?", "D'accord. À la gauche les momies ?", "D'accord. À gauche des momie ?"] },
          { speaker: 'them', text: "Toujours à gauche. Sauf si tu veux finir au café. Alors, c'est à droite.", pt: 'Sempre à esquerda. A não ser que você queira terminar no café. Aí é à direita.' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Mona affirme que les musées doivent interdire les photos. Tu ne sais pas si elle plaisante, mais tu réponds sérieusement.',
      scenePt: 'Mona afirma que os museus devem proibir as fotos. Você não sabe se ela está brincando, mas responde a sério.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Six cents personnes. Combien ont regardé le tableau ? Trois. Dont un bébé. Je confisquerais tout.', pt: 'Seiscentas pessoas. Quantas olharam para o quadro? Três. Incluindo um bebê. Eu confiscaria tudo.' },
        { speaker: 'you', text: "Un ____ derrière six cents téléphones. C'est vrai que c'est triste.", answer: "chef-d'œuvre", wrong: ["chefs-d'œuvre", 'chèvre', 'chercheur'], pt: 'Uma obra-prima atrás de seiscentos celulares. É verdade que é triste.' },
        { speaker: 'them', text: "Vous me donnez raison ? C'est moins drôle.", pt: 'Está me dando razão? Assim perde a graça.' },
        { speaker: 'you', text: 'Attendez. Ma mère ne peut pas voyager.', pt: 'Espere. A minha mãe não pode viajar.', wrong: ['Attendez. Ma mère peut ne pas voyager.', 'Attendre. Ma mère ne peut pas voyager.', 'Attendez. Ma mère ne peux pas voyager.'] },
        { speaker: 'them', text: 'Et alors ? Il y a des cartes postales.', pt: 'E daí? Existem cartões-postais.' },
        { speaker: 'you', text: 'Sur ma photo, il y a aussi mon sourire.', pt: 'Na minha foto está também o meu sorriso.', wrong: ['Sur ma photo, il y a aussi ma sourire.', 'Sur mon photo, il y a aussi mon sourire.', 'Sur ma photo, il a aussi mon sourire.'] },
        { speaker: 'them', text: 'Hmm. Votre sourire à côté du sien. Concurrence déloyale.', pt: 'Hum. O seu sorriso ao lado do dela. Concorrência desleal.' },
        { speaker: 'you', text: "Sans ____, monsieur ! Sans perche non plus ! Ça, je suis d'accord.", answer: 'flash', wrong: ['flashs', 'flair', 'flamme'], pt: 'Sem flash, senhor! Sem pau de selfie também! Com isso eu concordo.' },
        { speaker: 'them', text: "Le flash abîme, la perche assomme. J'ai perdu un collègue. Au café, il va bien.", pt: 'O flash estraga, o pau de selfie nocauteia. Perdi um colega. Está no café, vai bem.' },
        { speaker: 'you', text: 'Vous plaisantez ?', pt: 'Está brincando?', wrong: ['Vous plaisanter ?', 'Vous êtes plaisantez ?', 'Tu plaisantez ?'] },
        { speaker: 'them', text: 'Est-ce que je souris ?', pt: 'Eu estou sorrindo?' },
        { speaker: 'you', text: 'Un sourire ____, ou une rage de dents ? Je ne sais pas, justement !', answer: 'énigmatique', wrong: ['énigmatiques', 'endémique', 'énigme'], pt: 'Um sorriso enigmático ou uma dor de dente? É justamente isso que não sei!' },
        { speaker: 'them', text: 'Bien répondu. Que proposez-vous, alors ?', pt: 'Boa resposta. O que propõe, então?' },
        { speaker: 'you', text: "D'abord regarder, ensuite une seule photo.", pt: 'Primeiro olhar, depois uma única foto.', wrong: ["D'abord regarder, ensuite un seul photo.", "D'abord regardez, ensuite une seule photo.", "D'abord regarder, ensuite une seul photo."] },
        { speaker: 'them', text: 'Et qui va vérifier, si je dors ?', pt: 'E quem vai fiscalizar, se eu dormir?' },
        { speaker: 'you', text: 'Personne. Il faut leur faire confiance.', pt: 'Ninguém. É preciso confiar neles.', wrong: ['Personne. Il faut les faire confiance.', 'Personne. Il faut leur fait confiance.', 'Personne. Il faut faire leur confiance.'] },
        { speaker: 'them', text: "Confiance... Quel mot moderne. Une minute de regard par photo. Comme un péage. J'aime.", pt: 'Confiança... Que palavra moderna. Um minuto de olhar por foto. Como um pedágio. Gostei.' },
        { speaker: 'you', text: "Une ____ de Monet au-dessus des toilettes. Je l'ai prise ici, je l'avoue.", answer: 'reproduction', wrong: ['reproductions', 'révolution', 'réaction'], pt: 'Uma reprodução de Monet em cima do vaso sanitário. Foi tirada aqui, confesso.' },
        { speaker: 'them', text: 'Au-dessus des... Monsieur Monet serait... flatté. Je crois.', pt: 'Em cima do... O senhor Monet ficaria... lisonjeado. Acho.' },
        { speaker: 'you', text: 'Méfie-toi quand elle semble avoir le sourire en ____.', answer: 'coin', wrong: ['loin', 'coing', 'point'], pt: 'Desconfie quando ela parece estar com um sorriso maroto.' },
        { speaker: 'them', text: 'Moi ? Jamais. Une minute. Regardez-la. Je compte.', pt: 'Eu? Nunca. Um minuto. Olhe para ela. Estou contando.' },
      ],
    },
    {
      scene: "Une alarme a sonné et le public panique. Mona te demande d'aider à calmer un groupe.",
      scenePt: 'Um alarme tocou e o público entra em pânico. Mona pede que você ajude a acalmar um grupo.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Vous parlez français ? Parfait. Je garde le tableau, vous gardez le groupe.', pt: 'Você fala francês? Perfeito. Eu cuido do quadro, você cuida do grupo.' },
        { speaker: 'you', text: "L'____ sonne : une dame a touché Vénus. Ce n'est rien de grave !", answer: 'alarme', wrong: ['alarmes', 'alerte', 'algue'], pt: 'O alarme toca: uma senhora encostou em Vênus. Não é nada grave!' },
        { speaker: 'them', text: 'Vénus se porte bien. Dites-le-leur. Lentement.', pt: 'Vênus passa bem. Diga isso a eles. Devagar.' },
        { speaker: 'you', text: 'Mesdames et messieurs, restez calmes.', pt: 'Senhoras e senhores, fiquem calmos.', wrong: ['Mesdames et messieurs, rester calmes.', 'Mesdames et messieurs, restez calme.', 'Mesdames et messieurs, reste calmes.'] },
        { speaker: 'them', text: 'Un monsieur demande si on vole la Joconde.', pt: 'Um senhor pergunta se estão roubando a Mona Lisa.' },
        { speaker: 'you', text: "L'____ vide a attiré plus de monde que le tableau. C'était en 1911, monsieur.", answer: 'emplacement', wrong: ['emplacements', 'embarquement', 'emblème'], pt: 'O lugar vazio atraiu mais gente que o quadro. Foi em 1911, senhor.' },
        { speaker: 'them', text: "Ne lui donnez pas d'idées ! Une dame court. Arrêtez-la avec politesse.", pt: 'Não lhe dê ideias! Uma senhora está correndo. Pare-a com educação.' },
        { speaker: 'you', text: "Madame, la sortie est de l'autre côté.", pt: 'Senhora, a saída é do outro lado.', wrong: ["Madame, la sortie est de l'autre côte.", "Madame, le sortie est de l'autre côté.", "Madame, la sortie est à l'autre côté."] },
        { speaker: 'them', text: "Elle dit que vous avez l'air d'un guide. Le bus jaune sur votre chemise, sans doute.", pt: 'Ela diz que você tem cara de guia. O ônibus amarelo na sua camisa, com certeza.' },
        { speaker: 'you', text: 'Je leur dis de me suivre, alors ?', pt: 'Digo a eles que me sigam, então?', wrong: ['Je les dis de me suivre, alors ?', 'Je leurs dis de me suivre, alors ?', 'Je leur dis de me suivez, alors ?'] },
        { speaker: 'them', text: "Tous. Même le monsieur en short, c'est notre mécène. Comptez-le deux fois.", pt: 'Todos. Até o senhor de short, é o nosso mecenas. Conte-o duas vezes.' },
        { speaker: 'you', text: "La ____ pour une photo floue. Avancez doucement, s'il vous plaît !", answer: 'bousculade', wrong: ['bousculades', 'boussole', 'bouche'], pt: 'O empurra-empurra por uma foto borrada. Avancem devagar, por favor!' },
        { speaker: 'them', text: "Ils avancent. En ligne. Je n'ai jamais vu ça. Un mardi !", pt: 'Estão avançando. Em fila. Nunca vi isso. Numa terça!' },
        { speaker: 'you', text: 'Racontez-leur une histoire, ça aide.', pt: 'Conte uma história a eles, ajuda.', wrong: ['Racontez-les une histoire, ça aide.', 'Racontez-leurs une histoire, ça aide.', 'Raconter-leur une histoire, ça aide.'] },
        { speaker: 'them', text: "Moi ? Bon. « Il était une fois un voleur en blouse blanche... » Ils s'assoient !", pt: 'Eu? Bom. "Era uma vez um ladrão de avental branco..." Estão se sentando!' },
        { speaker: 'you', text: 'Devant la Victoire, on ne peut que rester bouche ____.', answer: 'bée', wrong: ['bébé', 'baie', 'belle'], pt: 'Diante da Vitória, só dá para ficar boquiaberto.' },
        { speaker: 'them', text: "L'alarme s'est arrêtée. Quel dommage, j'arrivais au passage du placard.", pt: 'O alarme parou. Que pena, eu estava chegando à parte do armário.' },
        { speaker: 'you', text: 'Un travail ____ pour un homme sans lunettes. Vous êtes une vraie conteuse.', answer: 'remarquable', wrong: ['remarquables', 'responsable', 'rentable'], pt: 'Um trabalho notável para um homem sem óculos. A senhora é uma verdadeira contadora de histórias.' },
        { speaker: 'them', text: "J'ai mes lunettes dans la poche. Tenez, passez devant la corde. Cinq secondes, seul avec elle.", pt: 'Os meus óculos estão no bolso. Tome, passe a corda. Cinco segundos, só você e ela.' },
        { speaker: 'you', text: "Elle m'a souri ! Vous aussi !", pt: 'Ela sorriu para mim! A senhora também!', wrong: ["Elle m'a souris ! Vous aussi !", "Elle m'a sourit ! Vous aussi !", 'Elle me a souri ! Vous aussi !'] },
        { speaker: 'them', text: 'Prouvez-le. Sans photo.', pt: 'Prove. Sem foto.' },
      ],
    },
  ],
}
