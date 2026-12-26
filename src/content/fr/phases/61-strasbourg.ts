import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 61: Strasbourg. The Christmas market: lights, gingerbread and a very serious court.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:11'].boss

export const phase61: Phase = {
  id: 'fr:b2:11',
  number: 61,
  cefr: 'B2',
  city: 'Estrasburgo',
  region: 'França',
  arrival: 'Cheiro de canela, luzes por toda parte e um frio que morde as orelhas. O micro-ônibus ganhou uma guirlanda e está insuportável de tão vaidoso. Na porta da catedral, um duende carrega um processo.',
  senses: [
    s('plaider', 'verb', {
      definition: "défendre quelqu'un devant un juge",
      definitionPt: 'defender alguém diante de um juiz',
      translationPt: 'advogar, pleitear', english: 'to plead', topics: ['communication', 'work'],
      examples: [
        x('Il ____ pour un lutin gourmand.', 'plaide', 'Ele advoga em favor de um duende guloso.'),
        x('Elle a ____ deux heures sans boire.', 'plaidé', 'Ela defendeu a causa por duas horas sem beber água.', 'pc'),
        x('Je vais ____ coupable, pour le gâteau.', 'plaider', 'Vou me declarar culpado, no caso do bolo.', 'inf'),
      ],
      explanation: {
        lead: '**Plaider coupable**: declarar-se culpado. O discurso é **la plaidoirie**.',
        blocks: [
          block('Culpado', 'Com migalhas na barba.', [
            ['je **plaide** coupable', 'eu me declaro culpado'],
          ]),
        ],
      },
    }),
    s('acquitter', 'verb', {
      definition: 'déclarer non coupable ; aussi, payer',
      definitionPt: 'declarar não culpado; também, pagar',
      translationPt: 'absolver, quitar', english: 'to acquit', topics: ['actions', 'communication'],
      antonym: ['condamner', 'condenar'],
      examples: [
        x('Le jury ____ le père Noël !', 'acquitte', 'O júri absolve o Papai Noel!'),
        x("On l'a ____ faute de preuves.", 'acquitté', 'Ele foi absolvido por falta de provas.', 'pc'),
        x('Il faut ____ la facture avant lundi.', 'acquitter', 'É preciso quitar a conta antes de segunda.', 'inf'),
      ],
      explanation: {
        lead: 'Livre no tribunal ou livre da dívida: nos dois casos, alívio.',
        blocks: [
          block('Pago', 'No recibo.', [
            ['facture **acquittée**', 'fatura quitada'],
          ]),
        ],
      },
    }),
    s('garantir', 'verb', {
      definition: "promettre que c'est vrai ou que ça marchera",
      definitionPt: 'prometer que é verdade ou que vai funcionar',
      translationPt: 'garantir', english: 'to guarantee', topics: ['actions', 'communication'],
      examples: [
        x("Je te ____ qu'il va neiger.", 'garantis', 'Eu lhe garanto que vai nevar.'),
        x('La loi ____ ce droit.', 'garantit', 'A lei garante esse direito.'),
        x("On m'a ____ que le jouet parlait.", 'garanti', 'Garantiram para mim que o brinquedo falava.', 'pc'),
      ],
      explanation: {
        lead: 'Segue **finir**. No produto: **sous garantie**, na garantia.',
        blocks: [
          block('Quebrou?', 'Procure o papel.', [
            ["c'est encore sous **garantie** ?", 'ainda está na garantia?'],
          ]),
        ],
      },
    }),
    s('guirlande', 'noun', {
      definition: 'longue décoration de lumières ou de papier',
      definitionPt: 'enfeite comprido de luzes ou de papel',
      translationPt: 'guirlanda, pisca-pisca', english: 'garland', gender: 'f', topics: ['home'],
      examples: [
        x('Une ____ clignote sur le minibus.', 'guirlande', 'Um pisca-pisca brilha no micro-ônibus.'),
        x('Le chat a mangé la ____.', 'guirlande', 'O gato comeu a guirlanda.', 'pc'),
        x('Des ____ traversent toutes les rues.', 'guirlandes', 'Guirlandas atravessam todas as ruas.'),
      ],
      explanation: {
        lead: 'A de porta, redonda, é **une couronne**. **La guirlande** é comprida.',
        blocks: [
          block('Na porta', 'Também é a do rei.', [
            ['une **couronne** de Noël', 'uma guirlanda de porta'],
          ]),
        ],
      },
    }),
    s('bougie', 'noun', {
      definition: "objet en cire qu'on allume",
      definitionPt: 'objeto de cera que se acende',
      translationPt: 'vela', english: 'candle', gender: 'f', topics: ['home'],
      examples: [
        x('Souffle les ____ et fais un vœu !', 'bougies', 'Sopre as velinhas e faça um pedido!', 'i'),
        x('La ____ sent la cannelle.', 'bougie', 'A vela tem cheiro de canela.'),
        x('Une ____ par dimanche avant Noël.', 'bougie', 'Uma vela por domingo antes do Natal.'),
      ],
      explanation: {
        lead: 'Lembra **trente-six chandelles**? **Chandelle** é a vela antiga. Do carro, também: **une bougie**.',
        blocks: [
          block('No motor', 'Outra vela.', [
            ['changer les **bougies** du moteur', 'trocar as velas do motor'],
          ]),
        ],
      },
    }),
    s("pain d'épices", 'noun', {
      definition: 'gâteau brun au miel et à la cannelle',
      definitionPt: 'bolo escuro de mel e canela',
      translationPt: 'pão de mel', english: 'gingerbread', gender: 'm', topics: ['food'],
      examples: [
        x('Un juge en ____, délicieux.', "pain d'épices", 'Um juiz de pão de mel, delicioso.'),
        x("Ce ____ a la forme d'un cœur.", "pain d'épices", 'Este pão de mel tem forma de coração.'),
        x('Elle construit une maison en ____.', "pain d'épices", 'Ela constrói uma casa de pão de mel.'),
      ],
      explanation: {
        lead: '**Épices**: especiarias. Sem gengibre obrigatório, ao contrário do inglês.',
        blocks: [
          block('Especiarias', 'Na feira.', [
            ["un mélange d'**épices**", 'uma mistura de especiarias'],
          ]),
        ],
      },
    }),
    s('cannelle', 'noun', {
      definition: 'épice brune au goût doux',
      definitionPt: 'especiaria marrom de sabor doce',
      translationPt: 'canela', english: 'cinnamon', gender: 'f', topics: ['food'],
      examples: [
        x('La rue entière sent la ____.', 'cannelle', 'A rua inteira cheira a canela.'),
        x('Un soupçon de ____ sur la pomme.', 'cannelle', 'Uma pitada de canela na maçã.'),
        x('Des étoiles à la ____ tout juste cuites.', 'cannelle', 'Estrelas de canela recém-assadas.'),
      ],
      explanation: {
        lead: 'A canela da perna é **le tibia**. Só a da cozinha é **cannelle**.',
        blocks: [
          block('Na perna', 'Bateu na mesa?', [
            ["j'ai mal au **tibia**", 'estou com dor na canela'],
          ]),
        ],
      },
    }),
    s('vin chaud', 'noun', {
      definition: "boisson d'hiver rouge, sucrée et épicée",
      definitionPt: 'bebida de inverno vermelha, doce e com especiarias',
      translationPt: 'vinho quente, quentão', english: 'mulled wine', gender: 'm', topics: ['food'],
      examples: [
        x('Un ____, et je ne sens plus mes joues.', 'vin chaud', 'Um vinho quente, e não sinto mais as bochechas.'),
        x('Le ____ se boit dans une tasse rouge.', 'vin chaud', 'O vinho quente se bebe numa caneca vermelha.'),
        x('Trois ____ et un chocolat pour le conducteur.', 'vins chauds', 'Três vinhos quentes e um chocolate para o motorista.'),
      ],
      explanation: {
        lead: 'A caneca paga-se à parte: é **la consigne**, devolvida no fim.',
        blocks: [
          block('Devolva a caneca', 'E receba a moeda.', [
            ['la **consigne** : deux euros', 'o depósito: dois euros'],
          ]),
        ],
      },
    }),
    s('crèche', 'noun', {
      definition: 'petite scène de la naissance de Jésus ; aussi, garde pour bébés',
      definitionPt: 'pequena cena do nascimento de Jesus; também, lugar que cuida de bebês',
      translationPt: 'presépio, creche', english: 'nativity scene, daycare', gender: 'f', topics: ['family', 'home'],
      examples: [
        x("Quelqu'un a volé l'âne de la ____.", 'crèche', 'Alguém roubou o burro do presépio.', 'pc'),
        x('Le bébé va à la ____ à huit heures.', 'crèche', 'O bebê vai para a creche às oito.'),
        x('Les ____ de Provence ont cent personnages.', 'crèches', 'Os presépios da Provença têm cem personagens.'),
      ],
      explanation: {
        lead: 'Presépio e creche são a mesma palavra: um bercinho, afinal.',
        blocks: [
          block('Vaga', 'A batalha dos pais.', [
            ['une place en **crèche**', 'uma vaga na creche'],
          ]),
        ],
      },
    }),
    s('père Noël', 'noun', {
      definition: 'vieux monsieur en rouge qui apporte les cadeaux',
      definitionPt: 'velhinho de vermelho que traz os presentes',
      translationPt: 'Papai Noel', english: 'Santa Claus', gender: 'm', topics: ['people', 'family'],
      examples: [
        x("Le ____ est accusé d'excès de vitesse.", 'père Noël', 'O Papai Noel é acusado de excesso de velocidade.'),
        x('Tu crois encore au ____ ?', 'père Noël', 'Você ainda acredita em Papai Noel?'),
        x('Un ____ coincé dans la cheminée appelle au secours.', 'père Noël', 'Um Papai Noel preso na chaminé pede socorro.'),
      ],
      explanation: {
        lead: '**Croire au père Noël**: ser ingênuo. Na Alsácia, quem traz os doces é são Nicolau.',
        blocks: [
          block('Concorrente', 'No dia 6 de dezembro.', [
            ['la Saint-**Nicolas**', 'a festa de São Nicolau'],
          ]),
        ],
      },
    }),
    s('lutin', 'noun', {
      definition: 'petit être magique qui aide ou fait des bêtises',
      definitionPt: 'pequeno ser mágico que ajuda ou faz bagunça',
      translationPt: 'duende', english: 'elf', gender: 'm', topics: ['people'],
      examples: [
        x('Un ____ a caché mes clés.', 'lutin', 'Um duende escondeu as minhas chaves.', 'pc'),
        x('Les ____ demandent trente-cinq heures par semaine.', 'lutins', 'Os duendes pedem trinta e cinco horas por semana.'),
        x('Déguisée en ____, elle dirige la circulation.', 'lutin', 'Fantasiada de duende, ela dirige o trânsito.'),
      ],
      explanation: {
        lead: 'Trabalham para o Papai Noel. E fazem greve, porque são franceses.',
        blocks: [
          block('Greve', 'Tradição nacional.', [
            ['les lutins sont en **grève**', 'os duendes estão em greve'],
          ]),
        ],
      },
    }),
    s('réveillon', 'noun', {
      definition: 'grand repas de la nuit du 24 ou du 31 décembre',
      definitionPt: 'grande refeição da noite de 24 ou 31 de dezembro',
      translationPt: 'ceia de Natal, réveillon', english: 'Christmas Eve dinner', gender: 'm', topics: ['food', 'time'],
      examples: [
        x('Le ____ finit toujours à trois heures.', 'réveillon', 'A ceia sempre acaba às três.'),
        x('Deux ____ en une semaine, mon pauvre foie !', 'réveillons', 'Duas ceias numa semana, coitado do meu fígado!'),
        x('Que mange-t-on au ____ ?', 'réveillon', 'O que se come na ceia?'),
      ],
      explanation: {
        lead: 'No Brasil, só 31. Na França, há dois: **de Noël** e **de la Saint-Sylvestre**.',
        blocks: [
          block('Dia 31', 'O nome do santo.', [
            ['la **Saint-Sylvestre**', 'a noite de 31 de dezembro'],
          ]),
        ],
      },
    }),
    s('veille', 'noun', {
      definition: "jour d'avant",
      definitionPt: 'dia anterior',
      translationPt: 'véspera', english: 'eve', gender: 'f', topics: ['time'],
      antonym: ['lendemain', 'dia seguinte'],
      examples: [
        x('La ____ de Noël, tout le monde court.', 'veille', 'Na véspera de Natal, todo mundo corre.'),
        x('Il a préparé ses valises la ____.', 'veille', 'Ele fez as malas na véspera.', 'pc'),
        x('La ____ du procès, le témoin a disparu.', 'veille', 'Na véspera do julgamento, a testemunha sumiu.', 'pc'),
      ],
      explanation: {
        lead: 'Televisão que dorme mas não apaga está **en veille**.',
        blocks: [
          block('Luzinha vermelha', 'Modo de espera.', [
            ['la télé est en **veille**', 'a TV está em modo de espera'],
          ]),
        ],
      },
    }),
    s('jouet', 'noun', {
      definition: 'objet pour les jeux des enfants',
      definitionPt: 'objeto para as brincadeiras das crianças',
      translationPt: 'brinquedo', english: 'toy', gender: 'm', topics: ['family', 'hobbies'],
      examples: [
        x("Ce ____ fait un bruit horrible, je l'adore.", 'jouet', 'Este brinquedo faz um barulho horrível, eu adoro.'),
        x('Des ____ en bois, sans écran ni pile.', 'jouets', 'Brinquedos de madeira, sem tela nem pilha.'),
        x('Mon ancien ____ vaut cent euros !', 'jouet', 'O meu antigo brinquedo vale cem euros!'),
      ],
      explanation: {
        lead: 'Do verbo **jouer**. Sem o "t", **joue** é a bochecha.',
        blocks: [
          block('A bochecha', 'Duas letras a menos.', [
            ['des **joues** rouges', 'bochechas vermelhas'],
          ]),
        ],
      },
    }),
    s('ruban', 'noun', {
      definition: 'bande de tissu fine pour décorer',
      definitionPt: 'tira fina de tecido para enfeitar',
      translationPt: 'fita, laço', english: 'ribbon', gender: 'm', topics: ['clothes', 'home'],
      examples: [
        x('Un ____ doré autour du dossier.', 'ruban', 'Uma fita dourada em volta do dossiê.'),
        x('Le maire coupe le ____ trois fois, pour la photo.', 'ruban', 'O prefeito corta a fita três vezes, para a foto.'),
        x('Elle a des ____ plein les cheveux.', 'rubans', 'Ela tem o cabelo cheio de fitas.'),
      ],
      explanation: {
        lead: 'Fita adesiva: **du ruban adhésif**, ou, para todos, **du scotch**!',
        blocks: [
          block('Durex', 'Nada a ver com uísque.', [
            ['passe-moi le **scotch**', 'me passe o durex'],
          ]),
        ],
      },
    }),
    s('cathédrale', 'noun', {
      definition: "la plus grande église d'une ville",
      definitionPt: 'a maior igreja de uma cidade',
      translationPt: 'catedral', english: 'cathedral', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ est rose, regarde bien.', 'cathédrale', 'A catedral é cor-de-rosa, olhe bem.'),
        x('Des ____ de lumière chaque hiver.', 'cathédrales', 'Catedrais de luz todo inverno.'),
        x('Derrière la ____, on vend des saucisses.', 'cathédrale', 'Atrás da catedral, vendem-se salsichas.'),
      ],
      explanation: {
        lead: 'Por mais de duzentos anos, esta foi a construção mais alta do mundo.',
        blocks: [
          block('Menor que ela', 'Uma por aldeia.', [
            ['une **église**', 'uma igreja'],
          ]),
        ],
      },
    }),
    s('rosace', 'noun', {
      definition: 'grande fenêtre ronde de cathédrale',
      definitionPt: 'grande janela redonda de catedral',
      translationPt: 'rosácea', english: 'rose window', gender: 'f', topics: ['places', 'descriptions'],
      examples: [
        x('La ____ colorie le sol.', 'rosace', 'A rosácea colore o chão.'),
        x('Quinze mètres de verre : quelle ____ !', 'rosace', 'Quinze metros de vidro: que rosácea!'),
        x('Les ____ racontent des histoires sans mots.', 'rosaces', 'As rosáceas contam histórias sem palavras.'),
      ],
      explanation: {
        lead: 'De **rose**: uma flor de pedra e vidro.',
        blocks: [
          block('O vidro', 'Colorido.', [
            ['un **vitrail**, des vitr**aux**', 'um vitral, vitrais'],
          ]),
        ],
      },
    }),
    s('tribunal', 'noun', {
      definition: 'lieu où un juge rend la justice',
      definitionPt: 'lugar onde um juiz faz justiça',
      translationPt: 'tribunal', english: 'court', gender: 'm', topics: ['places', 'work'],
      examples: [
        x('Silence dans le ____ !', 'tribunal', 'Silêncio no tribunal!'),
        x('Le ____ sent le pain chaud.', 'tribunal', 'O tribunal cheira a pão quente.'),
        x('Les ____ ferment à Noël, sauf celui-ci.', 'tribunaux', 'Os tribunais fecham no Natal, menos este.'),
      ],
      explanation: {
        lead: 'Plural **tribunaux**. **Porter devant les tribunaux**: levar à Justiça.',
        blocks: [
          block('-al, -aux', 'Você já sabe de olhos fechados.', [
            ['un loc**al**, des loc**aux**', 'um local, locais'],
          ]),
        ],
      },
    }),
    s('procès', 'noun', {
      definition: 'jugement devant un tribunal',
      definitionPt: 'julgamento diante de um tribunal',
      translationPt: 'processo, julgamento', english: 'trial', gender: 'm', topics: ['communication', 'work'],
      examples: [
        x("Le ____ du siècle : qui a mangé l'étoile ?", 'procès', 'O julgamento do século: quem comeu a estrela?'),
        x('Il fait des ____ à tout le quartier.', 'procès', 'Ele processa o bairro inteiro.'),
        x('Le ____ commence par un chocolat chaud.', 'procès', 'O julgamento começa com um chocolate quente.'),
      ],
      explanation: {
        lead: 'Processo de fabricação é outro: **un procédé**, **un processus**.',
        blocks: [
          block('Na fábrica', 'Sem juiz.', [
            ['un long **processus**', 'um longo processo'],
          ]),
        ],
      },
    }),
    s('égalité', 'noun', {
      definition: "fait d'avoir les mêmes droits ; aussi, même score",
      definitionPt: 'fato de ter os mesmos direitos; também, mesmo placar',
      translationPt: 'igualdade, empate', english: 'equality', gender: 'f', topics: ['people', 'communication'],
      examples: [
        x("L'____ entre les enfants commence au dessert.", 'égalité', 'A igualdade entre as crianças começa na sobremesa.'),
        x('Deux à deux : ____ !', 'égalité', 'Dois a dois: empate!'),
        x("Ils défilent pour l'____.", 'égalité', 'Eles desfilam pela igualdade.'),
      ],
      explanation: {
        lead: 'O meio do lema: **Liberté, Égalité, Fraternité**.',
        blocks: [
          block('Nas fachadas', 'De toda prefeitura.', [
            ['liberté, **égalité**, fraternité', 'liberdade, igualdade, fraternidade'],
          ]),
        ],
      },
    }),
    s('plaignant', 'noun', {
      definition: 'personne qui porte plainte',
      definitionPt: 'pessoa que dá queixa',
      translationPt: 'queixoso, autor da ação', english: 'plaintiff', gender: 'm', topics: ['communication', 'people'],
      examples: [
        x('Le ____ a sept ans et une moustache en chocolat.', 'plaignant', 'O queixoso tem sete anos e um bigode de chocolate.'),
        x('La ____ réclame son bonhomme de neige.', 'plaignante', 'A queixosa reclama o boneco de neige dela.'),
        x('Les ____ sont venus avec leurs parents.', 'plaignants', 'Os queixosos vieram com os pais.', 'pc'),
      ],
      explanation: {
        lead: 'De **plaindre**: **porter plainte** é dar queixa.',
        blocks: [
          block('Na delegacia', 'A frase pronta.', [
            ['je veux porter **plainte**', 'quero dar queixa'],
          ]),
        ],
      },
    }),
    s('équitable', 'adjective', {
      definition: 'juste pour tout le monde',
      definitionPt: 'justo para todo mundo',
      translationPt: 'justo, equitativo', english: 'fair', topics: ['descriptions', 'money'],
      antonym: ['injuste', 'injusto'],
      examples: [
        x('Un partage ____ : six pour toi, six pour moi.', 'équitable', 'Uma divisão justa: seis para você, seis para mim.'),
        x('Du café ____ au marché.', 'équitable', 'Café de comércio justo na feira.'),
        x("Des règles ____, voilà ce qu'ils veulent.", 'équitables', 'Regras justas, é isso que eles querem.'),
      ],
      explanation: {
        lead: '**Le commerce équitable**, na etiqueta do café e do chocolate.',
        blocks: [
          block('Na etiqueta', 'Comércio justo.', [
            ['le commerce **équitable**', 'o comércio justo'],
          ]),
        ],
      },
    }),
    s('laïque', 'adjective', {
      definition: 'indépendant de la religion',
      definitionPt: 'independente da religião',
      translationPt: 'laico', english: 'secular', topics: ['descriptions', 'people'],
      antonym: ['religieux', 'religioso'],
      examples: [
        x("L'école publique est ____.", 'laïque', 'A escola pública é laica.'),
        x('Un mariage ____ sous les guirlandes.', 'laïque', 'Um casamento laico debaixo das guirlandas.'),
        x('Des fêtes ____ avec un sapin quand même.', 'laïques', 'Festas laicas, mas com pinheiro mesmo assim.'),
      ],
      explanation: {
        lead: 'O trema separa: "la-ik". O nome, **la laïcité**, é assunto de todo jantar francês.',
        blocks: [
          block('O tema quente', 'Desde a lei de 1905.', [
            ['la **laïcité**', 'a laicidade do Estado'],
          ]),
        ],
      },
    }),
    s('féerique', 'adjective', {
      definition: 'beau comme dans un conte de fées',
      definitionPt: 'bonito como num conto de fadas',
      translationPt: 'mágico, de conto de fadas', english: 'magical', topics: ['descriptions', 'feelings'],
      examples: [
        x('La place est ____ sous la neige.', 'féerique', 'A praça fica mágica debaixo da neve.'),
        x('Un décor ____ et des pieds gelés.', 'féerique', 'Um cenário de conto de fadas e pés congelados.'),
        x('Des vitrines ____, des prix aussi.', 'féeriques', 'Vitrines de contos de fadas, os preços também.'),
      ],
      explanation: {
        lead: 'Da palavra **fée**, fada. Diz-se "fê-e-rik" ou "fê-rik".',
        blocks: [
          block('A fada', 'Uma sílaba só.', [
            ['la **fée** du logis', 'a fada do lar'],
          ]),
        ],
      },
    }),
    s('scintillant', 'adjective', {
      definition: 'qui brille par petits éclats',
      definitionPt: 'que brilha em pequenos lampejos',
      translationPt: 'cintilante', english: 'sparkling', topics: ['descriptions'],
      examples: [
        x('Une robe ____ au tribunal ? Pourquoi pas.', 'scintillante', 'Um vestido cintilante no tribunal? Por que não?'),
        x('Le sapin ____ mesure trente mètres.', 'scintillant', 'O pinheiro cintilante tem trinta metros.'),
        x('Des yeux ____ devant les jouets.', 'scintillants', 'Olhos cintilantes diante dos brinquedos.'),
      ],
      explanation: {
        lead: '"sc" soa "s", e "ill" soa "i": "ssẽ-ti-iã".',
        blocks: [
          block('O verbo', 'Das estrelas.', [
            ['les étoiles **scintillent**', 'as estrelas cintilam'],
          ]),
        ],
      },
    }),
    s('cigogne', 'noun', {
      definition: 'grand oiseau blanc qui apporte les bébés',
      definitionPt: 'grande ave branca que traz os bebês',
      translationPt: 'cegonha', english: 'stork', gender: 'f', topics: ['animals'],
      examples: [
        x('Une ____ dort sur la cheminée.', 'cigogne', 'Uma cegonha dorme em cima da chaminé.'),
        x('En Alsace, les ____ sont des vedettes.', 'cigognes', 'Na Alsácia, as cegonhas são estrelas.'),
        x("La ____ s'est trompée de maison !", 'cigogne', 'A cegonha errou de casa!', 'pc'),
      ],
      explanation: {
        lead: '"gn" soa "nh": "si-gónh". É o símbolo da região.',
        blocks: [
          block('O que ela traz', 'Dizem.', [
            ['la cigogne apporte un **bébé**', 'a cegonha traz um bebê'],
          ]),
        ],
      },
    }),
    s('discrimination', 'noun', {
      definition: 'fait de traiter moins bien un groupe de gens',
      definitionPt: 'fato de tratar pior um grupo de pessoas',
      translationPt: 'discriminação', english: 'discrimination', gender: 'f', topics: ['people', 'communication'],
      examples: [
        x('Aucune ____ à la table des desserts.', 'discrimination', 'Nenhuma discriminação na mesa de sobremesas.'),
        x('La loi punit la ____.', 'discrimination', 'A lei pune a discriminação.'),
        x('Elle lutte contre toutes les ____.', 'discriminations', 'Ela luta contra todas as discriminações.'),
      ],
      explanation: {
        lead: "O contrário bom: **l'égalité des chances**, igualdade de oportunidades.",
        blocks: [
          block('Oportunidade', 'Sem sorte nenhuma envolvida.', [
            ["l'égalité des **chances**", 'a igualdade de oportunidades'],
          ]),
        ],
      },
    }),
    s('universel', 'adjective', {
      definition: 'qui vaut pour tout le monde, partout',
      definitionPt: 'que vale para todo mundo, em todo lugar',
      translationPt: 'universal', english: 'universal', topics: ['descriptions'],
      examples: [
        x('Le chocolat est un langage ____.', 'universel', 'O chocolate é uma linguagem universal.'),
        x('Une vérité ____ : il manque toujours une pile.', 'universelle', 'Uma verdade universal: sempre falta uma pilha.'),
        x('Des droits ____, signés à Paris.', 'universels', 'Direitos universais, assinados em Paris.'),
      ],
      explanation: {
        lead: "Declaração de 1948: **la Déclaration universelle des droits de l'homme**.",
        blocks: [
          block('A de 1948', 'Assinada em Paris.', [
            ["les **droits** de l'homme", 'os direitos humanos'],
          ]),
        ],
      },
    }),
    s('persécution', 'noun', {
      definition: 'fait de faire souffrir un groupe sans arrêt',
      definitionPt: 'ato de fazer um grupo sofrer sem parar',
      translationPt: 'perseguição', english: 'persecution', gender: 'f', topics: ['people', 'actions'],
      examples: [
        x('Ils ont fui la ____ par le Rhin.', 'persécution', 'Eles fugiram da perseguição pelo Reno.', 'pc'),
        x('Les ____ ont duré un siècle.', 'persécutions', 'As perseguições duraram um século.', 'pc'),
        x("Lundi, sept heures : c'est de la ____ !", 'persécution', 'Segunda, sete horas: isso é perseguição!'),
      ],
      explanation: {
        lead: 'Perseguição de carro é outra: **une poursuite**.',
        blocks: [
          block('De carro', 'No cinema.', [
            ['une course-**poursuite**', 'uma perseguição de carros'],
          ]),
        ],
      },
    }),
    s('innocence', 'noun', {
      definition: "fait de n'être pas coupable ; aussi, pureté d'un enfant",
      definitionPt: 'fato de não ser culpado; também, pureza de uma criança',
      translationPt: 'inocência', english: 'innocence', gender: 'f', topics: ['communication', 'people'],
      antonym: ['culpabilité', 'culpa'],
      examples: [
        x('Il jure son ____, la barbe pleine de miettes.', 'innocence', 'Ele jura inocência, com a barba cheia de migalhas.'),
        x('Quelle ____ dans ce regard !', 'innocence', 'Quanta inocência nesse olhar!'),
        x('On doit prouver son ____ ? Non, le contraire.', 'innocence', 'É preciso provar a inocência? Não, o contrário.'),
      ],
      explanation: {
        lead: 'Na lei: **la présomption d\'innocence**. Dois "n" no começo.',
        blocks: [
          block('Na lei', 'Até prova em contrário.', [
            ['**présumé** innocent', 'presumido inocente'],
          ]),
        ],
      },
    }),
    s('condamnation', 'noun', {
      definition: "décision du juge contre quelqu'un",
      definitionPt: 'decisão do juiz contra alguém',
      translationPt: 'condenação', english: 'conviction', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('La ____ : trois jours sans chocolat.', 'condamnation', 'A condenação: três dias sem chocolate.'),
        x('Le père Noël risque une ____.', 'condamnation', 'O Papai Noel corre o risco de uma condenação.'),
        x('Deux ____ avant midi, elle est sévère.', 'condamnations', 'Duas condenações antes do meio-dia, ela é severa.'),
      ],
      explanation: {
        lead: 'O "m" não se ouve: "kõ-da-na-ssiõ". Como em **automne**.',
        blocks: [
          block('"M" mudo', 'Outra do clube.', [
            ["l'auto**mn**e", 'o outono'],
          ]),
        ],
      },
    }),
    s('infraction', 'noun', {
      definition: 'fait de ne pas respecter une règle',
      definitionPt: 'ato de não respeitar uma regra',
      translationPt: 'infração', english: 'offense', gender: 'f', topics: ['communication'],
      examples: [
        x('Garer un traîneau ici est une ____.', 'infraction', 'Estacionar um trenó aqui é uma infração.'),
        x('Première ____ : simple sourire.', 'infraction', 'Primeira infração: um simples sorriso.'),
        x('Il a commis douze ____ en une nuit.', 'infractions', 'Ele cometeu doze infrações numa noite.', 'pc'),
      ],
      explanation: {
        lead: 'Escala da lei: **une infraction**, **un délit**, **un crime**.',
        blocks: [
          block('A escada', 'Do leve ao grave.', [
            ['un **délit**, un **crime**', 'um delito, um crime'],
          ]),
        ],
      },
    }),
    s('amende', 'noun', {
      definition: "argent à payer quand on n'a pas respecté la loi",
      definitionPt: 'dinheiro a pagar quando não se respeitou a lei',
      translationPt: 'multa', english: 'fine', gender: 'f', topics: ['money', 'communication'],
      examples: [
        x('Une ____ pour avoir dit « tu » au juge !', 'amende', 'Uma multa por ter dito "tu" ao juiz!'),
        x("J'ai payé l'____ en biscuits.", 'amende', 'Paguei a multa em biscoitos.', 'pc'),
        x('Les ____ tombent comme la neige.', 'amendes', 'As multas caem como a neve.'),
      ],
      explanation: {
        lead: 'A do limpador de para-brisa: **un PV**. Amêndoa é **une amande**, com "a"!',
        blocks: [
          block('Uma vogal', 'Multa ou amêndoa.', [
            ['une **amande** grillée', 'uma amêndoa torrada'],
          ]),
        ],
      },
    }),
    s('législation', 'noun', {
      definition: "ensemble des lois d'un pays",
      definitionPt: 'conjunto das leis de um país',
      translationPt: 'legislação', english: 'legislation', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('La ____ sur les rennes est floue.', 'législation', 'A legislação sobre renas é vaga.'),
        x('Selon la ____, il faut une ceinture.', 'législation', 'Segundo a legislação, é preciso cinto.'),
        x('Des ____ différentes de chaque côté du pont.', 'législations', 'Legislações diferentes de cada lado da ponte.'),
      ],
      explanation: {
        lead: 'Do outro lado do Reno já é Alemanha: uma ponte, duas leis.',
        blocks: [
          block('A palavra curta', 'A raiz.', [
            ["c'est la **loi**", 'é a lei'],
          ]),
        ],
      },
    }),
    s('égaliser', 'verb', {
      definition: 'rendre pareil ; aussi, revenir au même score',
      definitionPt: 'tornar igual; também, voltar ao mesmo placar',
      translationPt: 'igualar, empatar', english: 'to equalize', topics: ['actions', 'sports'],
      examples: [
        x('Strasbourg ____ à la dernière minute !', 'égalise', 'O Estrasburgo empata no último minuto!'),
        x('Le coiffeur a ____ les pointes.', 'égalisé', 'O cabeleireiro acertou as pontas.', 'pc'),
        x('Il faut ____ les parts, monsieur le juge.', 'égaliser', 'É preciso igualar os pedaços, senhor juiz.', 'inf'),
      ],
      explanation: {
        lead: "No cabeleireiro, para cortar só um pouquinho: **juste égaliser, s'il vous plaît**.",
        blocks: [
          block('No salão', 'A frase que salva o cabelo.', [
            ['juste **égaliser** les pointes', 'só acertar as pontinhas'],
          ]),
        ],
      },
    }),
    s('discriminer', 'verb', {
      definition: "traiter quelqu'un moins bien que les autres",
      definitionPt: 'tratar alguém pior que os outros',
      translationPt: 'discriminar', english: 'to discriminate', topics: ['actions', 'people'],
      examples: [
        x('Personne ne ____ les petits lutins ici.', 'discrimine', 'Ninguém discrimina os duendes pequenos aqui.'),
        x("On l'a ____ à cause de son accent.", 'discriminé', 'Ele foi discriminado por causa do sotaque.', 'pc'),
        x('Il est interdit de ____.', 'discriminer', 'É proibido discriminar.', 'inf'),
      ],
      explanation: {
        lead: 'E sotaque também conta: a lei francesa proíbe a **glottophobie**.',
        blocks: [
          block('Diferenças', 'Sem julgar.', [
            ['**distinguer** deux couleurs', 'distinguir duas cores'],
          ]),
        ],
      },
    }),
    s('greffier', 'noun', {
      definition: 'personne qui écrit tout au tribunal',
      definitionPt: 'pessoa que escreve tudo no tribunal',
      translationPt: 'escrivão', english: 'court clerk', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ tape plus vite que le juge ne parle.', 'greffier', 'O escrivão digita mais rápido do que o juiz fala.'),
        x('La ____ note même les soupirs.', 'greffière', 'A escrivã anota até os suspiros.'),
        x('Deux ____ se partagent la bûche.', 'greffiers', 'Dois escrivães dividem o rocambole de Natal.'),
      ],
      explanation: {
        lead: 'Gíria antiga: **un greffier** é também um gato, por causa das **griffes**.',
        blocks: [
          block('De Natal', 'O doce do fim.', [
            ['la **bûche** de Noël', 'o tronco (rocambole) de Natal'],
          ]),
        ],
      },
    }),
    s('audience', 'noun', {
      definition: "séance au tribunal ; aussi, public d'une émission",
      definitionPt: 'sessão no tribunal; também, público de um programa',
      translationPt: 'audiência', english: 'hearing', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x("L'____ reprend après le vin chaud.", 'audience', 'A audiência recomeça depois do vinho quente.'),
        x('Le film a fait une belle ____.', 'audience', 'O filme teve uma boa audiência.', 'pc'),
        x('Il y a trois ____ avant la nôtre.', 'audiences', 'Há três audiências antes da nossa.'),
      ],
      explanation: {
        lead: 'Rei e papa também dão: **une audience privée**.',
        blocks: [
          block('Levante-se', 'A frase do tribunal.', [
            ['**accusé**, levez-vous !', 'réu, levante-se!'],
          ]),
        ],
      },
    }),
    s('appel', 'noun', {
      definition: "coup de téléphone ; aussi, demande d'un nouveau jugement",
      definitionPt: 'telefonema; também, pedido de um novo julgamento',
      translationPt: 'chamada, apelação', english: 'call, appeal', gender: 'm', topics: ['communication'],
      examples: [
        x("J'ai manqué ton ____, je dansais.", 'appel', 'Perdi a sua chamada, eu estava dançando.', 'pc'),
        x('Il a fait ____ de la décision.', 'appel', 'Ele recorreu da decisão.', 'pc'),
        x('Trois ____ du pôle Nord ce matin.', 'appels', 'Três chamadas do Polo Norte esta manhã.'),
      ],
      explanation: {
        lead: "**Faire l'appel**: fazer a chamada, na escola. **Faire appel**: recorrer.",
        blocks: [
          block('Na escola', 'Presente!', [
            ["le prof fait l'**appel**", 'o professor faz a chamada'],
          ]),
        ],
      },
    }),
    s('symbolique', 'adjective', {
      definition: 'qui représente une idée',
      definitionPt: 'que representa uma ideia',
      translationPt: 'simbólico', english: 'symbolic', topics: ['descriptions', 'communication'],
      examples: [
        x("Un euro ____, et on n'en parle plus.", 'symbolique', 'Um euro simbólico, e não se fala mais nisso.'),
        x("La clé est ____, elle n'ouvre rien.", 'symbolique', 'A chave é simbólica, não abre nada.'),
        x('Des gestes ____ mais importants.', 'symboliques', 'Gestos simbólicos, mas importantes.'),
      ],
      explanation: {
        lead: 'Pagar **un euro symbolique**: comum em sentença francesa.',
        blocks: [
          block('O nome', 'Três consoantes, uma ideia.', [
            ['le **symbole** de la paix', 'o símbolo da paz'],
          ]),
        ],
      },
    }),
    s('papillote', 'noun', {
      definition: 'bonbon de Noël avec un message ; aussi, cuisson dans du papier',
      definitionPt: 'bombom de Natal com um recado; também, jeito de assar em papel',
      translationPt: 'bombom de Natal, papelote', english: 'Christmas chocolate', gender: 'f', topics: ['food'],
      examples: [
        x('Dans chaque ____, une blague nulle.', 'papillote', 'Em cada bombom de Natal, uma piada ruim.'),
        x("Un poisson en ____, c'est léger.", 'papillote', 'Um peixe no papelote é leve.'),
        x('Elle offre des ____ aux avocats.', 'papillotes', 'Ela oferece bombons de Natal aos advogados.'),
      ],
      explanation: {
        lead: 'De **papillon**: o papel torcido nas pontas parece asas.',
        blocks: [
          block('A borboleta', 'A raiz bonita.', [
            ['un **papillon** bleu', 'uma borboleta azul'],
          ]),
        ],
      },
    }),
    s('traîneau', 'noun', {
      definition: 'véhicule qui glisse sur la neige',
      definitionPt: 'veículo que desliza na neve',
      translationPt: 'trenó', english: 'sleigh', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ est mal garé, monsieur.', 'traîneau', 'O trenó está mal estacionado, senhor.'),
        x('Neuf rennes tirent le ____.', 'traîneau', 'Nove renas puxam o trenó.'),
        x('Des ____ descendent la colline en criant.', 'traîneaux', 'Trenós descem a colina aos gritos.'),
      ],
      explanation: {
        lead: 'De **traîner**, arrastar. O de criança é **une luge**.',
        blocks: [
          block('Arrastar', 'Ou enrolar por aí.', [
            ['ne **traîne** pas !', 'não enrole!'],
          ]),
        ],
      },
    }),
    s('gui', 'noun', {
      definition: "plante sous laquelle on s'embrasse",
      definitionPt: 'planta debaixo da qual as pessoas se beijam',
      translationPt: 'visco', english: 'mistletoe', gender: 'm', topics: ['nature'],
      examples: [
        x('Personne sous le ____, sauf le facteur.', 'gui', 'Ninguém debaixo do visco, só o carteiro.'),
        x('On accroche du ____ à la porte.', 'gui', 'A gente pendura visco na porta.'),
        x('Des ____ énormes dans les vieux arbres.', 'guis', 'Viscos enormes nas árvores velhas.'),
      ],
      explanation: {
        lead: '"Ghi", com "u" mudo. Beijo na França é na passagem do ano.',
        blocks: [
          block('O companheiro', 'De bolinhas vermelhas.', [
            ['du **houx** et du gui', 'azevinho e visco'],
          ]),
        ],
      },
    }),
    s('neutraliser', 'verb', {
      definition: 'rendre sans effet ou sans danger',
      definitionPt: 'tornar sem efeito ou sem perigo',
      translationPt: 'neutralizar', english: 'to neutralize', topics: ['actions'],
      examples: [
        x('On a ____ le jouet qui chantait.', 'neutralisé', 'Neutralizaram o brinquedo que cantava.', 'pc'),
        x("Le citron ____ l'odeur.", 'neutralise', 'O limão neutraliza o cheiro.'),
        x('Comment ____ une belle-mère en colère ?', 'neutraliser', 'Como neutralizar uma sogra furiosa?', 'inf'),
      ],
      explanation: {
        lead: 'De **neutre**. Também para ruas: **voie neutralisée**, interditada.',
        blocks: [
          block('Na estrada', 'Placa de obra.', [
            ['voie de droite **neutralisée**', 'faixa da direita interditada'],
          ]),
        ],
      },
    }),
    s('saisir', 'verb', {
      definition: 'prendre vite et fort ; aussi, comprendre',
      definitionPt: 'pegar rápido e com força; também, entender',
      translationPt: 'agarrar, captar', english: 'to seize, to grasp', topics: ['actions', 'communication'],
      examples: [
        x('____ votre chance !', 'Saisissez', 'Agarre a sua chance!', 'i'),
        x("Je n'ai pas ____ votre nom.", 'saisi', 'Não peguei o seu nome.', 'pc'),
        x('Le froid ____ les doigts.', 'saisit', 'O frio agarra os dedos.'),
      ],
      explanation: {
        lead: 'No teclado, **saisir** é digitar: **saisissez votre code**.',
        blocks: [
          block('No computador', 'Digite.', [
            ['**saisissez** votre mot de passe', 'digite a sua senha'],
          ]),
        ],
      },
    }),
    s('moindre', 'adjective', {
      definition: 'le plus petit',
      definitionPt: 'o menor',
      translationPt: 'menor, mínimo', english: 'slightest', topics: ['descriptions'],
      examples: [
        x("Au ____ bruit, le lutin s'enfuit.", 'moindre', 'Ao menor barulho, o duende foge.'),
        x("Je n'en ai pas la ____ idée.", 'moindre', 'Não faço a menor ideia.'),
        x('Les ____ détails comptent, au procès.', 'moindres', 'Os menores detalhes contam, no julgamento.'),
      ],
      explanation: {
        lead: "Frase para decorar inteira: **je n'en ai pas la moindre idée**.",
        blocks: [
          block('De nada', 'Muito educado.', [
            ["c'est la **moindre** des choses", 'é o mínimo que eu podia fazer'],
          ]),
        ],
      },
    }),
    s('interdiction', 'noun', {
      definition: 'règle qui dit de ne pas faire quelque chose',
      definitionPt: 'regra que diz para não fazer algo',
      translationPt: 'proibição', english: 'ban', gender: 'f', topics: ['communication'],
      antonym: ['autorisation', 'autorização'],
      examples: [
        x('____ de nourrir les cigognes.', 'Interdiction', 'Proibido alimentar as cegonhas.'),
        x('Une ____ de rire, et tout le monde rit.', 'interdiction', 'Uma proibição de rir, e todo mundo ri.'),
        x('Ces ____ datent du Moyen Âge.', 'interdictions', 'Essas proibições são da Idade Média.'),
      ],
      explanation: {
        lead: 'Na placa, **interdiction de** + infinitivo, ou **défense de**.',
        blocks: [
          block('Na parede', 'Em letras pretas.', [
            ["**défense** d'afficher", 'proibido colar cartazes'],
          ]),
        ],
      },
    }),
    s('jury', 'noun', {
      definition: 'groupe de personnes qui jugent',
      definitionPt: 'grupo de pessoas que julgam',
      translationPt: 'júri', english: 'jury', gender: 'm', topics: ['communication', 'people'],
      examples: [
        x('Le ____ a goûté les preuves.', 'jury', 'O júri provou as provas.', 'pc'),
        x('Un ____ de neuf enfants, incorruptible.', 'jury', 'Um júri de nove crianças, incorruptível.'),
        x('Les ____ adorent les larmes.', 'jurys', 'Os júris adoram lágrimas.'),
      ],
      explanation: {
        lead: 'Som: "jü-ri". Do tribunal ou do concurso de bolo.',
        blocks: [
          block('No concurso', 'Notas de zero a dez.', [
            ['la note du **jury**', 'a nota do júri'],
          ]),
        ],
      },
    }),
    s('serment', 'noun', {
      definition: 'promesse solennelle',
      definitionPt: 'promessa solene',
      translationPt: 'juramento', english: 'oath', gender: 'm', topics: ['communication'],
      examples: [
        x('Il prête ____ sur un livre de recettes.', 'serment', 'Ele presta juramento sobre um livro de receitas.'),
        x("Leur ____ d'amour est gravé sur le pont.", 'serment', 'O juramento de amor deles está gravado na ponte.'),
        x("Des ____ d'ivrogne, disait mamie.", 'serments', 'Juramentos de bêbado, dizia a vovó.', 'im'),
      ],
      explanation: {
        lead: '**Prêter serment**: prestar juramento. O mais antigo texto em francês é um **serment**, feito aqui em 842!',
        blocks: [
          block('Aqui, em 842', 'O nascimento da língua.', [
            ['les **Serments** de Strasbourg', 'os Juramentos de Estrasburgo'],
          ]),
        ],
      },
    }),
    s('accusé', 'noun', {
      definition: "personne qu'on juge au tribunal",
      definitionPt: 'pessoa que é julgada no tribunal',
      translationPt: 'réu, acusado', english: 'defendant', gender: 'm', topics: ['communication', 'people'],
      antonym: ['plaignant', 'queixoso'],
      examples: [
        x("L'____ a une barbe blanche et un gros sac.", 'accusé', 'O réu tem barba branca e um saco enorme.'),
        x('Une ____ demande si le miel est bio.', 'accusée', 'Uma ré pergunta se o mel é orgânico.'),
        x('Les ____ partagent un chocolat.', 'accusés', 'Os réus dividem um chocolate.'),
      ],
      explanation: {
        lead: 'No correio, **un accusé de réception** é o aviso de recebimento: ninguém vai preso.',
        blocks: [
          block('No correio', 'O papelzinho assinado.', [
            ['un **accusé** de réception', 'um aviso de recebimento'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Croire au père Noël', {
      definition: 'croire à des choses impossibles',
      definitionPt: '"Vão me devolver o dinheiro amanhã", disse ele.',
      translationPt: 'acreditar em Papai Noel', english: 'To believe in fairy tales', topics: ['people'],
      example: { text: 'Te rembourser demain ? Il faut croire au père ____ !', answer: 'Noël', wrong: ['noix', 'nouvel', 'noyau'], pt: 'Devolver o seu dinheiro amanhã? Só acreditando em Papai Noel!' },
      explanation: {
        lead: 'Serve o ano inteiro, sobretudo na época de eleição.',
        blocks: [
          block('Natal', 'Com trema no "ë".', [
            ['joyeux **Noël** !', 'feliz Natal!'],
          ]),
        ],
      },
    }),
    p('Un cadeau empoisonné', {
      definition: 'une chose offerte qui apporte des ennuis',
      definitionPt: 'Ganharam um cavalo. Moram no quinto andar.',
      translationPt: 'um presente de grego', english: 'A poisoned chalice', topics: ['money'],
      example: { text: "Ce piano gratuit, c'est un ____ empoisonné.", answer: 'cadeau', wrong: ['cadeaux', 'gâteau', 'cadre'], pt: 'Esse piano de graça é um presente de grego.' },
      explanation: {
        lead: 'Nós culpamos os gregos; eles, o veneno.',
        blocks: [
          block('De Troia', 'Também se diz.', [
            ['un **cheval** de Troie', 'um cavalo de Troia'],
          ]),
        ],
      },
    }),
    p("Se faire l'avocat du diable", {
      definition: 'défendre le point de vue contraire pour discuter',
      definitionPt: 'Todos concordam rápido demais. Alguém pigarreia.',
      translationPt: 'bancar o advogado do diabo', english: "To play devil's advocate", topics: ['communication'],
      example: { text: "Je vais me faire l'____ du diable : et s'il disait vrai ?", answer: 'avocat', wrong: ['avocats', 'avocate', 'abricot'], pt: 'Vou bancar o advogado do diabo: e se ele estivesse dizendo a verdade?' },
      explanation: {
        lead: '**Avocat** é advogado... e abacate! O diabo prefere o primeiro.',
        blocks: [
          block('Na salada', 'O outro.', [
            ['un **avocat** bien mûr', 'um abacate bem maduro'],
          ]),
        ],
      },
    }),
    p('Sauter au plafond', {
      definition: 'montrer une très grande joie ou colère',
      definitionPt: 'Abriu o pacote e gritou tão alto que o gato fugiu.',
      translationPt: 'pular de alegria (ou de raiva)', english: 'To hit the roof', topics: ['feelings'],
      example: { text: 'Avec ce cadeau, elle va sauter au ____ !', answer: 'plafond', wrong: ['plafonds', 'plancher', 'platane'], pt: 'Com este presente, ela vai pular de alegria!' },
      explanation: {
        lead: 'Serve para os dois extremos: olhe a cara da pessoa antes de decidir.',
        blocks: [
          block('Contrário', 'Ficar por baixo.', [
            ['avoir une araignée au **plafond**', 'ter um parafuso a menos'],
          ]),
        ],
      },
    }),
    p('Avoir deux poids, deux mesures', {
      definition: 'juger différemment des choses semblables',
      definitionPt: 'O filho dela pode. O do vizinho, não.',
      translationPt: 'ter dois pesos e duas medidas', english: 'To have a double standard', topics: ['communication'],
      example: { text: "Madame la juge, c'est avoir deux ____, deux mesures !", answer: 'poids', wrong: ['pois', 'point', 'peau'], pt: 'Senhora juíza, isso é ter dois pesos e duas medidas!' },
      explanation: {
        lead: '**Poids** com "ds" mudo, igual a **pois**, ervilha!',
        blocks: [
          block('Ervilha', 'O mesmo som.', [
            ['des petits **pois**', 'ervilhas'],
          ]),
        ],
      },
    }),
    p("Il n'y a que la vérité qui blesse", {
      definition: 'on se fâche quand la critique est juste',
      definitionPt: 'Ele ficou vermelho e bateu a porta. Então era verdade.',
      translationPt: 'a verdade dói', english: 'The truth hurts', topics: ['communication'],
      example: { text: "Tu boudes ? Il n'y a que la ____ qui blesse.", answer: 'vérité', wrong: ['vérités', 'variété', 'vertu'], pt: 'Está emburrado? A verdade dói.' },
      explanation: {
        lead: '"Só a verdade fere": mentira não machuca ninguém, só diverte.',
        blocks: [
          block('Só...', '**Ne... que** é "só".', [
            ["je n'ai **que** dix euros", 'só tenho dez euros'],
          ]),
        ],
      },
    }),
    p('Faire les gros yeux', {
      definition: "regarder quelqu'un avec sévérité",
      definitionPt: 'O menino estende a mão para o doce. A avó olha.',
      translationPt: 'olhar feio', english: 'To give someone a stern look', topics: ['feelings'],
      example: { text: 'La juge sait faire les gros ____ sans dire un mot.', answer: 'yeux', wrong: ['œil', 'jeux', 'cieux'], pt: 'A juíza sabe olhar feio sem dizer uma palavra.' },
      explanation: {
        lead: 'Olhos grandes, silêncio total, resultado imediato.',
        blocks: [
          block('De ternura', 'O oposto.', [
            ['faire les **yeux** doux', 'fazer olhinhos doces'],
          ]),
        ],
      },
    }),
    p('Ne pas faire de cadeau', {
      definition: 'être dur, ne rien pardonner',
      definitionPt: 'O fiscal achou uma vírgula errada e anotou.',
      translationPt: 'não dar moleza', english: 'To cut no slack', topics: ['people'],
      example: { text: 'Attention, ce tribunal ne va pas te faire de ____.', answer: 'cadeau', wrong: ['cadeaux', 'cadre', 'château'], pt: 'Cuidado, este tribunal não vai lhe dar moleza.' },
      explanation: {
        lead: 'No tribunal do Natal, ironia pura.',
        blocks: [
          block('Embrulho', 'O de verdade.', [
            ['ouvrir ses **cadeaux**', 'abrir os presentes'],
          ]),
        ],
      },
    }),
    p('Se mettre sur son trente et un', {
      definition: 'porter ses plus beaux vêtements',
      definitionPt: 'Gravata, sapato engraxado, perfume. É só o mercado.',
      translationPt: 'vestir-se com a melhor roupa', english: 'To dress to the nines', topics: ['clothes'],
      example: { text: 'Pour le réveillon, il faut se mettre sur son trente et ____.', answer: 'un', wrong: ['une', 'on', 'onze'], pt: 'Para a ceia, é preciso vestir a melhor roupa.' },
      explanation: {
        lead: 'Trinta e um: ninguém sabe por quê. Cai bem no dia 31 de dezembro.',
        blocks: [
          block('Dia 31', 'Coincidência feliz.', [
            ['le **trente** et un décembre', 'trinta e um de dezembro'],
          ]),
        ],
      },
    }),
    p('Être sage comme une image', {
      definition: 'être très calme et obéissant',
      definitionPt: 'Sentado, mãos no colo, nem um pio. Suspeito.',
      translationPt: 'ser um anjinho', english: 'To be as good as gold', topics: ['people', 'family'],
      example: { text: 'Avant Noël, tous veulent être sages comme une ____.', answer: 'image', wrong: ['images', 'imagine', 'visage'], pt: 'Antes do Natal, todos querem ser uns anjinhos.' },
      explanation: {
        lead: '**Sage** tem dois sentidos: comportado (criança) e sábio (velho).',
        blocks: [
          block('Dois sábios', 'Sem barba e com barba.', [
            ['un vieux **sage**', 'um velho sábio'],
          ]),
        ],
      },
    }),
    p('Mettre les petits plats dans les grands', {
      definition: 'recevoir ses invités avec beaucoup de soin',
      definitionPt: 'Toalha branca, três taças por pessoa, a louça da bisavó.',
      translationPt: 'caprichar na recepção', english: 'To pull out all the stops', topics: ['food', 'home'],
      example: { text: 'Pour la famille, on va mettre les petits ____ dans les grands.', answer: 'plats', wrong: ['plat', 'places', 'pots'], pt: 'Para a família, vamos caprichar.' },
      explanation: {
        lead: 'Travessas pequenas dentro das grandes: mesa cheia até a borda.',
        blocks: [
          block('Prato do dia', 'No almoço.', [
            ['le **plat** du jour', 'o prato do dia'],
          ]),
        ],
      },
    }),
    p('Rendre justice à', {
      definition: "reconnaître la vraie valeur de quelqu'un ou quelque chose",
      definitionPt: 'A foto é bonita. Ao vivo, é outra coisa.',
      translationPt: 'fazer justiça a', english: 'To do justice to', topics: ['communication'],
      example: { text: 'Aucune photo ne peut rendre ____ à ce marché.', answer: 'justice', wrong: ['justices', 'justesse', 'juste'], pt: 'Nenhuma foto pode fazer justiça a este mercado.' },
      explanation: {
        lead: 'Nós fazemos justiça; eles a devolvem.',
        blocks: [
          block('Devolver', 'O verbo de sempre.', [
            ['**rends**-moi mon livre !', 'devolva o meu livro!'],
          ]),
        ],
      },
    }),
    p("Prendre quelqu'un la main dans le pot de confiture", {
      definition: 'attraper une personne qui fait une petite bêtise',
      definitionPt: 'São três da manhã, e a luz da cozinha está acesa.',
      translationPt: 'pegar alguém no flagra', english: 'To catch someone with their hand in the cookie jar', topics: ['actions', 'food'],
      example: { text: 'Une nuit, elle va le prendre la main dans le pot de ____.', answer: 'confiture', wrong: ['confitures', 'confidence', 'coiffure'], pt: 'Uma noite, ela vai pegá-lo no flagra.' },
      explanation: {
        lead: 'A versão doce de **la main dans le sac**, de Liège.',
        blocks: [
          block('Geleia', 'Na torrada.', [
            ['de la **confiture** de fraises', 'geleia de morango'],
          ]),
        ],
      },
    }),
    p('En faire voir de toutes les couleurs', {
      definition: "causer beaucoup d'ennuis à quelqu'un",
      definitionPt: 'Os gêmeos têm quatro anos. A babá, noventa, desde ontem.',
      translationPt: 'fazer alguém passar por poucas e boas', english: 'To put someone through the mill', topics: ['feelings'],
      example: { text: 'Ces lutins vont nous en faire voir de toutes les ____ !', answer: 'couleurs', wrong: ['couleur', 'coulisses', 'douleurs'], pt: 'Esses duendes vão nos fazer passar por poucas e boas!' },
      explanation: {
        lead: 'Cores demais: azul de susto, vermelho de raiva, verde de cansaço.',
        blocks: [
          block('Cor', 'A pergunta simples.', [
            ['de quelle **couleur** ?', 'de que cor?'],
          ]),
        ],
      },
    }),
    p("Il y a de la magie dans l'air", {
      definition: 'on sent que quelque chose de merveilleux arrive',
      definitionPt: 'A neve começou no primeiro toque do sino.',
      translationPt: 'há magia no ar', english: "There's magic in the air", topics: ['feelings'],
      example: { text: "Ferme les yeux : il y a de la ____ dans l'air.", answer: 'magie', wrong: ['magique', 'mairie', 'mages'], pt: 'Feche os olhos: há magia no ar.' },
      explanation: {
        lead: "O que mais fica **dans l'air**? Amor, chuva e fofoca.",
        blocks: [
          block('Mais no ar', 'Em qualquer estação.', [
            ["il y a de l'**orage** dans l'air", 'vem tempestade por aí'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('strasbourg-etoile', "L'étoile a disparu", {
      cefr: 'B2',
      summaryPt: 'No mercado de Natal: a estrela de canela sumiu, e a testemunha é um duende',
      topics: ['food', 'communication'],
      dialogue: {
        scene: "Il manque l'étoile en haut de la maison en pain d'épices. On cherche un témoin.",
        scenePt: 'Falta a estrela no alto da casa de pão de mel. Procura-se uma testemunha.',
        partner: { name: 'Noé, lutin stagiaire', icon: '🎄' },
        turns: [
          { speaker: 'them', text: "Tu n'as pas vu une étoile à la cannelle ? Grande comme ça ?", pt: 'Você não viu uma estrela de canela? Deste tamanho?' },
          { speaker: 'you', text: 'Il jure son ____, la barbe pleine de miettes. Regarde de ce côté !', answer: 'innocence', wrong: ['innocences', 'incendie', 'indépendance'], pt: 'Ele jura inocência, com a barba cheia de migalhas. Olhe para aquele lado!' },
          { speaker: 'them', text: 'Le père Noël ? Il est au régime !', pt: 'O Papai Noel? Ele está de dieta!' },
          { speaker: 'you', text: 'Te rembourser demain ? Il faut croire au père ____ !', answer: 'Noël', wrong: ['noix', 'nouvel', 'noyau'], pt: 'Devolver o seu dinheiro amanhã? Só acreditando em Papai Noel!' },
          { speaker: 'them', text: "Très drôle. On n'a pas beaucoup de temps. La juge arrive à seize heures.", pt: 'Muito engraçado. Não temos muito tempo. A juíza chega às quatro.' },
          { speaker: 'you', text: 'Une juge ? Pour un biscuit ?', pt: 'Uma juíza? Por um biscoito?', wrong: ['Un juge femme ? Pour un biscuits ?', 'Une juge ? Par un biscuit ?', 'Une juge ? Pour une biscuit ?'] },
          { speaker: 'them', text: "C'est la preuve numéro un du procès de demain !", pt: 'É a prova número um do julgamento de amanhã!' },
          { speaker: 'you', text: 'On peut en faire une autre. Un soupçon de ____ sur la pomme.', answer: 'cannelle', wrong: ['cannelles', 'canne', 'casserole'], pt: 'A gente pode fazer outra. Uma pitada de canela na maçã.' },
          { speaker: 'them', text: 'Sur la pomme ? Non, dans la pâte ! Tu sais cuisiner ?', pt: 'Na maçã? Não, na massa! Você sabe cozinhar?' },
          { speaker: 'you', text: "Je sais surtout manger. Je n'en ai pas la ____ idée.", answer: 'moindre', wrong: ['moindres', 'monde', 'montre'], pt: 'Sei principalmente comer. Não faço a menor ideia.' },
          { speaker: 'them', text: 'Alors, farine, miel, beurre. Et on mélange avec amour.', pt: 'Então, farinha, mel, manteiga. E a gente mistura com amor.' },
          { speaker: 'you', text: 'Pourquoi tu portes des chaussures qui sonnent ?', pt: 'Por que você usa sapatos que tocam sininho?', wrong: ['Parce que tu portes des chaussures qui sonnent ?', 'Pourquoi tu portes des chaussures que sonnent ?', 'Pourquoi tu porte des chaussures qui sonnent ?'] },
          { speaker: 'them', text: 'Règlement des lutins, article trois. Le four, vite !', pt: 'Regulamento dos duendes, artigo três. O forno, rápido!' },
          { speaker: 'you', text: "La ____ sent la cannelle. Ou c'est l'étoile qui brûle ?", answer: 'bougie', wrong: ['bougies', 'bouche', 'boue'], pt: 'A vela tem cheiro de canela. Ou é a estrela que está queimando?' },
          { speaker: 'them', text: 'Aïe ! Elle est noire ! On dirait une chauve-souris.', pt: 'Ai! Está preta! Parece um morcego.' },
          { speaker: 'you', text: 'On met du sucre dessus, et personne ne voit rien.', pt: 'A gente põe açúcar em cima, e ninguém vê nada.', wrong: ['On met du sucre dessus, et personne voit ne rien.', 'On mets du sucre dessus, et personne ne voit rien.', 'On met du sucre dessous-sur, et personne ne voit rien.'] },
          { speaker: 'them', text: 'Tu es un génie. Ou un criminel.', pt: 'Você é um gênio. Ou um criminoso.' },
          { speaker: 'you', text: 'Des yeux ____ devant les jouets. Ça marche toujours.', answer: 'scintillants', wrong: ['scintillant', 'scintillante', 'scientifique'], pt: 'Olhos cintilantes diante dos brinquedos. Sempre funciona.' },
          { speaker: 'them', text: 'La voilà ! Madame la juge... Oh. Elle la mange !', pt: 'Lá vem ela! Senhora juíza... Oh. Ela está comendo a estrela!' },
          { speaker: 'you', text: 'Le ____ a goûté les preuves.', answer: 'jury', wrong: ['jurys', 'jus', 'juge'], pt: 'O júri provou as provas.' },
          { speaker: 'them', text: "Elle dit que c'est délicieux. Et que l'affaire est classée !", pt: 'Ela diz que está uma delícia. E que o caso está encerrado!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "La juge Noëlle demande si la justice doit être la même pour tous, ou s'adapter à chacun. Tu réponds.",
      scenePt: 'A juíza Noëlle pergunta se a justiça deve ser igual para todos ou se adaptar a cada um. Você responde.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Audience ouverte ! Une loi, un enfant sage, un enfant terrible. Même cadeau ?', pt: 'Audiência aberta! Uma lei, uma criança comportada, uma criança terrível. O mesmo presente?' },
        { speaker: 'you', text: 'Cela dépend. Pourquoi est-il terrible ?', pt: 'Isso depende. Por que ela é terrível?', wrong: ['Cela dépends. Pourquoi est-il terrible ?', 'Cela dépend. Pourquoi il est-il terrible ?', "Cela dépend. Parce qu'il est terrible ?"] },
        { speaker: 'them', text: 'Il a dit « tu » à une dame de quatre-vingts ans.', pt: 'Ela disse "tu" a uma senhora de oitenta anos.' },
        { speaker: 'you', text: 'Moi aussi ! Une ____ pour avoir dit « tu » au juge !', answer: 'amende', wrong: ['amendes', 'amande', 'âme'], pt: 'Eu também! Uma multa por ter dito "tu" ao juiz!' },
        { speaker: 'them', text: 'Vous ?! Votre cas est grave. Que dites-vous pour votre défense ?', pt: 'Você?! O seu caso é grave. O que diz em sua defesa?' },
        { speaker: 'you', text: "Je viens d'un pays où tout le monde se tutoie !", pt: 'Venho de um país onde todo mundo se trata por "você"!', wrong: ["Je viens d'un pays que tout le monde se tutoie !", "Je vient d'un pays où tout le monde se tutoie !", "Je viens d'un pays où tout le monde se tutoient !"] },
        { speaker: 'them', text: "Hmm. L'accusé a un contexte. Donc la règle change ?", pt: 'Hum. O réu tem um contexto. Então a regra muda?' },
        { speaker: 'you', text: "La règle, non. La ____ : trois jours sans chocolat. Mais on peut l'expliquer avant.", answer: 'condamnation', wrong: ['condamnations', 'condition', 'conversation'], pt: 'A regra, não. A condenação: três dias sem chocolate. Mas dá para explicar antes.' },
        { speaker: 'them', text: "Trois jours sans chocolat, à Noël ! Et si c'était cinq minutes ?", pt: 'Três dias sem chocolate, no Natal! E se fossem cinco minutos?' },
        { speaker: 'you', text: "Des règles ____, voilà ce qu'ils veulent. Cinq minutes, c'est équilibré.", answer: 'équitables', wrong: ['équitable', 'équipage', 'équilibre'], pt: 'Regras justas, é isso que eles querem. Cinco minutos está equilibrado.' },
        { speaker: 'them', text: "Et celui qui n'a pas de chocolat du tout ?", pt: 'E quem não tem chocolate nenhum?' },
        { speaker: 'you', text: "L'____ entre les enfants commence au dessert. Alors, on lui en donne d'abord.", answer: 'égalité', wrong: ['égalités', 'église', 'échalote'], pt: 'A igualdade entre as crianças começa na sobremesa. Então a gente dá a ela primeiro.' },
        { speaker: 'them', text: "Donner plus à l'un, est-ce juste ?", pt: 'Dar mais a um, isso é justo?' },
        { speaker: 'you', text: 'Une échelle plus haute pour le plus petit, oui.', pt: 'Uma escada mais alta para o mais baixo, sim.', wrong: ['Une échelle plus haut pour le plus petit, oui.', 'Une échelle plus haute pour la plus petit, oui.', 'Un échelle plus haute pour le plus petit, oui.'] },
        { speaker: 'them', text: 'Belle image. Et si le grand proteste ?', pt: 'Bela imagem. E se o alto protestar?' },
        { speaker: 'you', text: "Tu boudes ? Il n'y a que la ____ qui blesse.", answer: 'vérité', wrong: ['vérités', 'variété', 'vertu'], pt: 'Está emburrado? A verdade dói.' },
        { speaker: 'them', text: 'Oh ! Vous plaidez bien, pour un accusé.', pt: 'Oh! Você defende bem, para um réu.' },
        { speaker: 'you', text: 'Le jury ____ le père Noël ! Et moi, madame ?', answer: 'acquitte', wrong: ['acquittez', 'acquittions', 'acquittent'], pt: 'O júri absolve o Papai Noel! E eu, senhora?' },
        { speaker: 'them', text: "Vous... euro symbolique, et un pain d'épices. Que je mange.", pt: 'Você... um euro simbólico, e um pão de mel. Que eu vou comer.' },
        { speaker: 'you', text: 'Je ne ferai pas appel, promis !', pt: 'Não vou recorrer, prometo!', wrong: ["Je ne ferai pas l'appelle, promis !", "Je ne ferais pas d'appeler, promis !", 'Je ne fera pas appel, promis !'] },
        { speaker: 'them', text: 'Sage décision. Affaire suivante : le renne au feu rouge !', pt: 'Sábia decisão. Próximo caso: a rena no sinal vermelho!' },
      ],
    },
    {
      scene: 'Le père Noël est accusé : son traîneau bloque la place et il a mangé une preuve. Tu es son avocat.',
      scenePt: 'O Papai Noel é acusado: o trenó dele bloqueia a praça e ele comeu uma prova. Você é o advogado dele.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Accusé, levez-vous ! Ah, il est debout ? Pardon, c'est le ventre.", pt: 'Réu, levante-se! Ah, ele está de pé? Desculpe, é a barriga.' },
        { speaker: 'you', text: 'Je vais ____ coupable, pour le gâteau. Pardon ! Mon client, lui, est innocent.', answer: 'plaider', wrong: ['plaidions', 'plaident', 'plaide'], pt: 'Vou me declarar culpado, no caso do bolo. Desculpe! Já o meu cliente é inocente.' },
        { speaker: 'them', text: 'Innocent ? Le traîneau est devant ma cathédrale !', pt: 'Inocente? O trenó está na frente da minha catedral!' },
        { speaker: 'you', text: "Il n'y a pas de panneau pour les traîneaux, madame.", pt: 'Não há placa para trenós, senhora.', wrong: ["Il n'y a pas de panneau pour les traîneau, madame.", "Il n'y a pas un panneau par les traîneaux, madame.", "Il a n'y pas de panneau pour les traîneaux, madame."] },
        { speaker: 'them', text: "Greffier, notez. Exact, hélas. Et l'étoile mangée ?", pt: 'Escrivão, anote. É verdade, infelizmente. E a estrela comida?' },
        { speaker: 'you', text: "Je vais me faire l'____ du diable : et s'il disait vrai ?", answer: 'avocat', wrong: ['avocats', 'avocate', 'abricot'], pt: 'Vou bancar o advogado do diabo: e se ele estivesse dizendo a verdade?' },
        { speaker: 'them', text: 'Vrai ? Il a des miettes partout !', pt: 'Verdade? Ele está cheio de migalhas!' },
        { speaker: 'you', text: 'Deux ____ en une semaine, mon pauvre foie ! Il travaille beaucoup, vous savez.', answer: 'réveillons', wrong: ['réveillon', 'réveils', 'régions'], pt: 'Duas ceias numa semana, coitado do meu fígado! Ele trabalha muito, a senhora sabe.' },
        { speaker: 'them', text: "Un seul jour par an ! J'aimerais son contrat.", pt: 'Um único dia por ano! Eu queria o contrato dele.' },
        { speaker: 'you', text: 'Une nuit, la planète entière, et zéro prime !', pt: 'Uma noite, o planeta inteiro, e nenhum bônus!', wrong: ['Une nuit, la planète entier, et zéro prime !', 'Un nuit, la planète entière, et zéro prime !', 'Une nuit, le planète entière, et zéro prime !'] },
        { speaker: 'them', text: 'Zéro prime ? Et les lutins ?', pt: 'Nenhum bônus? E os duendes?' },
        { speaker: 'you', text: 'Les ____ demandent trente-cinq heures par semaine. Il vient de dire oui.', answer: 'lutins', wrong: ['lutin', 'luttes', 'lustres'], pt: 'Os duendes pedem trinta e cinco horas por semana. Ele acaba de aceitar.' },
        { speaker: 'them', text: 'Ils applaudissent ! Silence, ou je mange tout le monde !', pt: 'Eles estão aplaudindo! Silêncio, ou eu como todo mundo!' },
        { speaker: 'you', text: "Un euro ____, et on n'en parle plus. Qu'en dites-vous ?", answer: 'symbolique', wrong: ['symboliques', 'symbole', 'symphonie'], pt: 'Um euro simbólico, e não se fala mais nisso. O que a senhora acha?' },
        { speaker: 'them', text: 'Accordé. Mais il a aussi insulté une cigogne.', pt: 'Concedido. Mas ele também insultou uma cegonha.' },
        { speaker: 'you', text: "La ____ s'est trompée de maison ! Il a eu peur, c'est tout.", answer: 'cigogne', wrong: ['cigognes', 'cierge', 'citron'], pt: 'A cegonha errou de casa! Ele se assustou, só isso.' },
        { speaker: 'them', text: 'Et le traîneau ?', pt: 'E o trenó?' },
        { speaker: 'you', text: 'Il prête ____ sur un livre de recettes. Il ne le garera plus jamais ici.', answer: 'serment', wrong: ['serments', 'serpent', 'sergent'], pt: 'Ele presta juramento sobre um livro de receitas. Ele nunca mais vai estacionar aqui.' },
        { speaker: 'them', text: "Un livre de recettes, parfait, j'en ai un.", pt: 'Um livro de receitas, perfeito, eu tenho um.' },
        { speaker: 'you', text: 'Pour la famille, on va mettre les petits ____ dans les grands.', answer: 'plats', wrong: ['plat', 'places', 'pots'], pt: 'Para a família, vamos caprichar.' },
        { speaker: 'them', text: 'Un repas pour tout le tribunal ? Libéré ! Et joyeux Noël !', pt: 'Um jantar para o tribunal inteiro? Solto! E feliz Natal!' },
      ],
    },
  ],
}
