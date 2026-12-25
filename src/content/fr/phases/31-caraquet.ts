import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 31: Caraquet. The historic Acadian village: farm, crafts, exile, pride and music.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:07'].boss

export const phase31: Phase = {
  id: 'fr:b1:07',
  number: 31,
  cefr: 'B1',
  city: 'Caraquet',
  region: 'Canadá',
  arrival: 'Uma vila que parou em 1770: o ferreiro bate, a lã gira, o pão assa. E ninguém aqui está fingindo que esqueceu o exílio.',
  senses: [
    s('rejoindre', 'verb', {
      definition: "aller retrouver quelqu'un",
      definitionPt: 'ir encontrar alguém',
      translationPt: 'encontrar, juntar-se a', english: 'to join', topics: ['actions'],
      examples: [
        x('Je vous ____ à midi.', 'rejoins', 'Encontro vocês ao meio-dia.'),
        x('Il a ____ sa famille au Canada.', 'rejoint', 'Ele foi se juntar à família no Canadá.', 'pc'),
        x('Tu veux nous ____ ?', 'rejoindre', 'Quer se juntar à gente?', 'inf'),
      ],
      explanation: {
        lead: '**Rejoindre** é ir até quem já está lá. Segue **craindre**: nous rejoignons.',
        blocks: [
          block('Encontrar: dois verbos', 'Marcado ou por acaso.', [
            ['je te **rejoins** au café', 'encontro você no café'],
            ["j'ai **croisé** Paul", 'cruzei com o Paul'],
          ]),
        ],
      },
    }),
    s('réunir', 'verb', {
      definition: 'mettre des gens ou des choses ensemble',
      definitionPt: 'pôr pessoas ou coisas juntas',
      translationPt: 'reunir', english: 'to bring together', topics: ['actions'],
      antonym: ['séparer', 'separar'],
      examples: [
        x('La fête ____ tout le village.', 'réunit', 'A festa reúne a vila inteira.'),
        x('Elle a ____ les vieilles lettres.', 'réuni', 'Ela reuniu as cartas antigas.', 'pc'),
        x("On va ____ l'équipe ce soir.", 'réunir', 'Vamos reunir a equipe hoje à noite.', 'inf'),
      ],
      explanation: {
        lead: '**Réunir** é "reunir". A reunião do trabalho é **une réunion**.',
        blocks: [
          block('Reunião', 'O substantivo.', [
            ['je suis en **réunion**', 'estou em reunião'],
          ]),
        ],
      },
    }),
    s('célébrer', 'verb', {
      definition: 'faire une fête pour un événement important',
      definitionPt: 'fazer uma festa por um acontecimento importante',
      translationPt: 'celebrar', english: 'to celebrate', topics: ['actions'],
      synonyms: { fêter: 'festejar' },
      examples: [
        x('Les Acadiens ____ leur fête le 15 août.', 'célèbrent', 'Os acadianos celebram a sua festa em 15 de agosto.'),
        x('On a ____ ses cent ans.', 'célébré', 'A gente celebrou os cem anos dela.', 'pc'),
        x('Il faut ____ ça !', 'célébrer', 'É preciso comemorar isso!', 'inf'),
      ],
      explanation: {
        lead: '**Célébrer** é mais solene. No aniversário de um amigo, use **fêter**.',
        blocks: [
          block('Célebre', 'A palavra vizinha.', [
            ['un peintre **célèbre**', 'um pintor famoso'],
          ]),
        ],
      },
    }),
    s('accueillir', 'verb', {
      definition: "recevoir quelqu'un chez soi avec gentillesse",
      definitionPt: 'receber alguém em casa com gentileza',
      translationPt: 'acolher, receber', english: 'to welcome', topics: ['greetings', 'actions'],
      synonyms: { recevoir: 'receber' },
      examples: [
        x('Le village ____ mille visiteurs par jour.', 'accueille', 'A vila recebe mil visitantes por dia.'),
        x('Ils nous ont ____ avec une soupe.', 'accueillis', 'Eles nos receberam com uma sopa.', 'pc'),
        x("Je viendrai t'____ à la gare.", 'accueillir', 'Vou receber você na estação.', 'inf'),
      ],
      explanation: {
        lead: '**Accueillir**: "a-kô-yir". Muda como um verbo em -er: j\'accueille.',
        blocks: [
          block('Recepção', 'O substantivo está em todo prédio.', [
            ["demandez à l'**accueil**", 'pergunte na recepção'],
          ]),
        ],
      },
    }),
    s('régner', 'verb', {
      definition: 'être roi ; aussi, dominer partout',
      definitionPt: 'ser rei; também, dominar em todo lugar',
      translationPt: 'reinar', english: 'to reign', topics: ['actions'],
      examples: [
        x("Le roi Louis XV ____ à l'époque.", 'régnait', 'O rei Luís XV reinava na época.', 'im'),
        x('Le calme ____ dans la grange.', 'règne', 'A calma reina no celeiro.'),
        x('Il a ____ cinquante-neuf ans.', 'régné', 'Ele reinou cinquenta e nove anos.', 'pc'),
      ],
      explanation: {
        lead: '**Régner** tem "gn", o nosso "nh". O "é" vira "è": il règne.',
        blocks: [
          block('O reinado', 'O substantivo.', [
            ['le **règne** de Louis XIV', 'o reinado de Luís XIV', 'lə ʁɛɲ də lwi katɔʁz'],
          ]),
        ],
      },
    }),
    s('conserver', 'verb', {
      definition: 'garder une chose en bon état',
      definitionPt: 'guardar uma coisa em bom estado',
      translationPt: 'conservar', english: 'to preserve', topics: ['actions'],
      synonyms: { garder: 'guardar' },
      examples: [
        x('On ____ les maisons comme avant.', 'conserve', 'A gente conserva as casas como antes.'),
        x("Elle a ____ l'accent de sa mère.", 'conservé', 'Ela conservou o sotaque da mãe.', 'pc'),
        x('____ ce ticket.', 'Conservez', 'Guarde este tíquete.', 'i'),
      ],
      explanation: {
        lead: '**Conserver** é "conservar". **Une conserve** é a comida em lata.',
        blocks: [
          block('Enlatado', 'O substantivo.', [
            ['une boîte de **conserve**', 'uma lata de conserva'],
          ]),
        ],
      },
    }),
    s('transmettre', 'verb', {
      definition: "donner à une autre personne ce qu'on sait ou ce qu'on a",
      definitionPt: 'dar a outra pessoa o que se sabe ou o que se tem',
      translationPt: 'transmitir, passar', english: 'to pass on', topics: ['actions', 'communication'],
      examples: [
        x("Ma tante m'a ____ la recette.", 'transmis', 'A minha tia me passou a receita.', 'pc'),
        x('On ____ ces chansons aux enfants.', 'transmet', 'A gente transmite estas músicas às crianças.'),
        x('Pouvez-vous lui ____ un message ?', 'transmettre', 'O senhor pode passar um recado para ele?', 'inf'),
      ],
      explanation: {
        lead: '**Transmettre** é **mettre** com **trans-**: passar adiante.',
        blocks: [
          block('Recado', 'Frase de telefone.', [
            ['je **transmets**', 'eu passo o recado'],
          ]),
        ],
      },
    }),
    s('établir', 'verb', {
      definition: 'créer une chose qui va durer',
      definitionPt: 'criar uma coisa que vai durar',
      translationPt: 'estabelecer', english: 'to establish', topics: ['actions'],
      examples: [
        x('Ils ont ____ un village en 1758.', 'établi', 'Eles fundaram uma vila em 1758.', 'pc'),
        x('On ____ les règles ensemble.', 'établit', 'A gente estabelece as regras juntos.'),
        x("La famille s'est ____ près de la mer.", 'établie', 'A família se estabeleceu perto do mar.', 'pc'),
      ],
      explanation: {
        lead: '**Établir** é "estabelecer": o "é" esconde o "est".',
        blocks: [
          block('É- = est-, es-', 'O velho truque.', [
            ['**é**tat, **é**tudier', '**est**ado, **est**udar'],
          ]),
        ],
      },
    }),
    s('réclamer', 'verb', {
      definition: 'demander avec force une chose qui nous est due',
      definitionPt: 'pedir com força uma coisa que nos é devida',
      translationPt: 'exigir, reivindicar', english: 'to demand', topics: ['communication'],
      examples: [
        x('Le bébé ____ son lait.', 'réclame', 'O bebê exige o seu leite.'),
        x('Ils ____ leurs terres.', 'réclamaient', 'Eles reivindicavam as suas terras.', 'im'),
        x('Elle a ____ le silence.', 'réclamé', 'Ela exigiu silêncio.', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: **réclamer** é "exigir". Reclamar é **se plaindre**.',
        blocks: [
          block('Reclamar ou exigir?', 'Não confunda.', [
            ['il se **plaint** du froid', 'ele reclama do frio'],
            ['il **réclame** son argent', 'ele exige o dinheiro dele'],
          ]),
        ],
      },
    }),
    s('coudre', 'verb', {
      definition: 'réunir deux tissus avec du fil',
      definitionPt: 'juntar dois tecidos com linha',
      translationPt: 'costurar', english: 'to sew', topics: ['actions', 'clothes'],
      examples: [
        x('Ma grand-mère ____ sans lunettes.', 'coud', 'A minha avó costura sem óculos.'),
        x('Elle a ____ sa robe de mariée.', 'cousu', 'Ela costurou o seu vestido de noiva.', 'pc'),
        x('Tu sais ____ un bouton ?', 'coudre', 'Você sabe pregar um botão?', 'inf'),
      ],
      explanation: {
        lead: '**Coudre** surpreende: je couds, nous cou**s**ons, cousu.',
        blocks: [
          block('Costura', 'O substantivo.', [
            ['la haute **couture**', 'a alta-costura'],
          ]),
        ],
      },
    }),
    s('tisser', 'verb', {
      definition: 'faire du tissu avec des fils',
      definitionPt: 'fazer tecido com fios',
      translationPt: 'tecer', english: 'to weave', topics: ['actions', 'clothes'],
      examples: [
        x('On ____ encore à la main ici.', 'tisse', 'Ainda se tece à mão aqui.'),
        x('Elle ____ des couvertures de laine.', 'tissait', 'Ela tecia cobertores de lã.', 'im'),
        x("L'araignée a ____ sa toile.", 'tissé', 'A aranha teceu a sua teia.', 'pc'),
      ],
      explanation: {
        lead: '**Tisser** é tecer o **tissu**. Também se tecem amizades.',
        blocks: [
          block('Criar laços', 'No sentido figurado.', [
            ['**tisser** des liens', 'criar laços'],
          ]),
        ],
      },
    }),
    s('récolter', 'verb', {
      definition: 'ramasser les fruits ou les légumes du champ',
      definitionPt: 'recolher as frutas ou os legumes do campo',
      translationPt: 'colher', english: 'to harvest', topics: ['actions', 'food'],
      antonym: ['planter', 'plantar'],
      examples: [
        x('On ____ les pommes en septembre.', 'récolte', 'A gente colhe as maçãs em setembro.'),
        x('Ils ont ____ cent kilos de pommes de terre.', 'récolté', 'Eles colheram cem quilos de batatas.', 'pc'),
        x('Demain, nous ____ le maïs.', 'récolterons', 'Amanhã, vamos colher o milho.', 'f'),
      ],
      explanation: {
        lead: '**Récolter** é colher na roça. Flores se colhem com **cueillir**.',
        blocks: [
          block('Quem planta, colhe', 'O provérbio.', [
            ["on **récolte** ce qu'on sème", 'a gente colhe o que planta'],
          ]),
        ],
      },
    }),
    s('jadis', 'adverb', {
      definition: 'il y a très longtemps',
      definitionPt: 'há muito tempo',
      translationPt: 'outrora, antigamente', english: 'long ago', topics: ['time'],
      synonyms: { autrefois: 'antigamente' }, antonym: ["aujourd'hui", 'hoje'],
      examples: [
        x('____, il y avait un moulin ici.', 'Jadis', 'Outrora, havia um moinho aqui.', 'im', { wrong: ['Bientôt', 'Demain', 'Ensuite'] }),
        x('On mettait ____ trois jours pour venir.', 'jadis', 'Antigamente, levavam-se três dias para vir.', 'im', { wrong: ['bientôt', 'demain', 'désormais'] }),
        x('____, tout le monde savait coudre.', 'Jadis', 'Antigamente, todo mundo sabia costurar.', 'im', { wrong: ['Bientôt', 'Demain', 'Désormais'] }),
      ],
      explanation: {
        lead: '**Jadis** é palavra de conto, e o "s" final se ouve: "ja-dis".',
        blocks: [
          block('Antigamente em três tons', 'Do conto à conversa.', [
            ['**jadis**', 'outrora'],
            ['**autrefois**', 'antigamente'],
            ['**avant**', 'antes'],
          ]),
        ],
      },
    }),
    s('quelquefois', 'adverb', {
      definition: 'pas toujours, mais de temps en temps',
      definitionPt: 'não sempre, mas de vez em quando',
      translationPt: 'às vezes', english: 'sometimes', topics: ['time'],
      synonyms: { parfois: 'às vezes' }, antonym: ['toujours', 'sempre'],
      examples: [
        x('____, je rêve en français.', 'Quelquefois', 'Às vezes, eu sonho em francês.', 'p', { wrong: ['Demain', 'Jadis', 'Aussitôt'] }),
        x('Il vient ____ nous aider.', 'quelquefois', 'Ele vem às vezes nos ajudar.', 'p', { wrong: ['jadis', 'demain', 'hier'] }),
        x("C'est ____ difficile à dire.", 'quelquefois', 'Às vezes é difícil de dizer.', 'p', { wrong: ['demain', 'hier', 'jadis'] }),
      ],
      explanation: {
        lead: '**Quelque** + **fois**: "algumas vezes". O mesmo que **parfois**.',
        blocks: [
          block('Uma vez, algumas vezes', 'Contando.', [
            ['une **fois**', 'uma vez'],
            ['**quelquefois**', 'às vezes'],
          ]),
        ],
      },
    }),
    s('fièrement', 'adverb', {
      definition: 'avec la tête haute',
      definitionPt: 'de cabeça erguida',
      translationPt: 'orgulhosamente', english: 'proudly', topics: ['feelings'],
      examples: [
        x('Elle porte ____ le drapeau.', 'fièrement', 'Ela carrega a bandeira com orgulho.', 'p', { wrong: ['à peine', 'récemment', 'ailleurs'] }),
        x('« Je suis acadien », dit-il ____.', 'fièrement', '"Eu sou acadiano", diz ele com orgulho.', 'p', { wrong: ['récemment', 'ailleurs', 'bientôt'] }),
        x('Il montre ____ sa récolte.', 'fièrement', 'Ele mostra com orgulho a sua colheita.', 'p', { wrong: ['récemment', 'à peine', 'jadis'] }),
      ],
      explanation: {
        lead: 'Vem de **fier**, "orgulhoso", pelo feminino **fière**.',
        blocks: [
          block('Orgulhoso de', 'Com "de".', [
            ['je suis **fier** de toi', 'tenho orgulho de você'],
          ]),
        ],
      },
    }),
    s('notamment', 'adverb', {
      definition: 'surtout, par exemple',
      definitionPt: 'sobretudo, por exemplo',
      translationPt: 'especialmente, entre outros', english: 'notably', topics: ['communication'],
      examples: [
        x('On mange des fruits de mer, ____ du homard.', 'notamment', 'A gente come frutos do mar, especialmente lagosta.', 'p', { wrong: ['jadis', 'rarement', 'brusquement'] }),
        x('Il joue de plusieurs instruments, ____ du violon.', 'notamment', 'Ele toca vários instrumentos, entre eles o violino.', 'p', { wrong: ['rarement', 'brusquement', 'ensuite'] }),
        x('Le musée est gratuit, ____ pour les enfants.', 'notamment', 'O museu é grátis, especialmente para as crianças.', 'p', { wrong: ['jadis', 'brusquement', 'ailleurs'] }),
      ],
      explanation: {
        lead: '**Notamment** apresenta um exemplo que se destaca. O final soa "amã".',
        blocks: [
          block('Por exemplo', 'O irmão mais comum.', [
            ['par **exemple**', 'por exemplo'],
          ]),
        ],
      },
    }),
    s('ancêtre', 'noun', {
      definition: 'personne de notre famille qui a vécu il y a longtemps',
      definitionPt: 'pessoa da nossa família que viveu há muito tempo',
      translationPt: 'antepassado, ancestral', english: 'ancestor', gender: 'm', topics: ['family', 'time'],
      examples: [
        x('Mes ____ viennent de Bretagne.', 'ancêtres', 'Os meus antepassados vêm da Bretanha.'),
        x('Cet ____ était forgeron.', 'ancêtre', 'Este antepassado era ferreiro.', 'im'),
        x('On honore les ____ le 15 août.', 'ancêtres', 'Homenageiam-se os ancestrais em 15 de agosto.'),
      ],
      explanation: {
        lead: 'O **"ê"** de **ancêtre** esconde o "s" de "ancestral".',
        blocks: [
          block('O chapéu esconde um "s"', 'Mais um.', [
            ['la f**ê**te, la for**ê**t', 'a fe**s**ta, a flore**s**ta'],
          ]),
        ],
      },
    }),
    s('racine', 'noun', {
      definition: 'partie de la plante qui est sous la terre ; aussi, origine',
      definitionPt: 'parte da planta que fica embaixo da terra; também, origem',
      translationPt: 'raiz', english: 'root', gender: 'f', topics: ['nature', 'family'],
      examples: [
        x('Ces ____ sont très profondes.', 'racines', 'Estas raízes são muito profundas.'),
        x('Elle retrouve ses ____ acadiennes.', 'racines', 'Ela reencontra as suas raízes acadianas.'),
        x('La carotte est une ____.', 'racine', 'A cenoura é uma raiz.'),
      ],
      explanation: {
        lead: '**Racine** vale para a planta e para a família, como em português.',
        blocks: [
          block('Criar raízes', 'A mesma imagem.', [
            ['prendre **racine**', 'criar raízes'],
          ]),
        ],
      },
    }),
    s('coutume', 'noun', {
      definition: "chose qu'un peuple fait toujours de la même façon",
      definitionPt: 'coisa que um povo faz sempre do mesmo jeito',
      translationPt: 'costume', english: 'custom', gender: 'f', topics: ['people', 'time'],
      synonyms: { tradition: 'tradição' },
      examples: [
        x("C'est la ____ ici.", 'coutume', 'É o costume aqui.'),
        x("Une vieille ____ veut qu'on fasse du bruit.", 'coutume', 'Um velho costume manda fazer barulho.'),
        x('Chaque village a ses ____.', 'coutumes', 'Cada vila tem os seus costumes.'),
      ],
      explanation: {
        lead: '**Coutume** é do povo; o costume de cada um é **une habitude**.',
        blocks: [
          block('Costume: duas palavras', 'Do povo ou seu.', [
            ['une **coutume** locale', 'um costume local'],
            ['une mauvaise **habitude**', 'um mau costume'],
          ]),
        ],
      },
    }),
    s('ferme', 'noun', {
      definition: 'endroit avec des champs et des animaux',
      definitionPt: 'lugar com campos e animais',
      translationPt: 'fazenda, sítio', english: 'farm', gender: 'f', topics: ['places', 'work'],
      examples: [
        x('Il est né dans cette ____.', 'ferme', 'Ele nasceu nesta fazenda.', 'pc'),
        x('On achète les œufs à la ____.', 'ferme', 'A gente compra os ovos na fazenda.'),
        x('Les petites ____ disparaissent.', 'fermes', 'Os pequenos sítios estão desaparecendo.'),
      ],
      explanation: {
        lead: '**Ferme** é "fazenda". Como adjetivo, é "firme".',
        blocks: [
          block('Fazenda ou firme?', 'O artigo resolve.', [
            ['une **ferme**', 'uma fazenda'],
            ['un lit **ferme**', 'uma cama firme'],
          ]),
        ],
      },
    }),
    s('fermier', 'noun', {
      definition: 'homme qui travaille la terre et élève des animaux',
      definitionPt: 'homem que trabalha a terra e cria animais',
      translationPt: 'fazendeiro, agricultor', english: 'farmer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ se lève avant le coq.', 'fermier', 'O fazendeiro levanta antes do galo.'),
        x('Les ____ vendent leurs légumes ici.', 'fermiers', 'Os agricultores vendem os seus legumes aqui.'),
        x('Ce ____ fait un excellent fromage.', 'fermier', 'Este fazendeiro faz um queijo excelente.'),
      ],
      explanation: {
        lead: '**Fermier** também elogia comida: **poulet fermier** é o frango caipira.',
        blocks: [
          block('Frango caipira', 'Na feira.', [
            ['un poulet **fermier**', 'um frango caipira'],
          ]),
        ],
      },
    }),
    s('grange', 'noun', {
      definition: "grand bâtiment où l'on garde le blé et l'herbe sèche",
      definitionPt: 'prédio grande onde se guarda o trigo e o capim seco',
      translationPt: 'celeiro', english: 'barn', gender: 'f', topics: ['places', 'work'],
      examples: [
        x('On danse dans la ____ ce soir.', 'grange', 'A gente dança no celeiro hoje à noite.'),
        x('La ____ est pleine de foin.', 'grange', 'O celeiro está cheio de feno.'),
        x('Des ____ rouges bordent la route.', 'granges', 'Celeiros vermelhos margeiam a estrada.'),
      ],
      explanation: {
        lead: '**Grange** é da família de **grain**, "grão": a casa dos grãos.',
        blocks: [
          block('Grão', 'A palavra de origem.', [
            ['un **grain** de blé', 'um grão de trigo'],
          ]),
        ],
      },
    }),
    s('forgeron', 'noun', {
      definition: 'homme qui travaille le fer chaud',
      definitionPt: 'homem que trabalha o ferro quente',
      translationPt: 'ferreiro', english: 'blacksmith', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ frappe le fer chaud.', 'forgeron', 'O ferreiro bate no ferro quente.'),
        x('Mon nom de famille veut dire ____.', 'forgeron', 'O meu sobrenome quer dizer ferreiro.'),
        x("Il n'y a plus beaucoup de ____.", 'forgerons', 'Não há mais muitos ferreiros.'),
      ],
      explanation: {
        lead: '**Forgeron** trabalha na **forge**. É o "Smith" e o "Ferreira" dos franceses.',
        blocks: [
          block('O provérbio', 'É fazendo que se aprende.', [
            ["c'est en forgeant qu'on devient **forgeron**", 'é forjando que se vira ferreiro'],
          ]),
        ],
      },
    }),
    s('laine', 'noun', {
      definition: 'poil du mouton, pour faire des pulls',
      definitionPt: 'pelo da ovelha, para fazer suéteres',
      translationPt: 'lã', english: 'wool', gender: 'f', topics: ['clothes', 'animals'],
      examples: [
        x('Ce pull est en pure ____.', 'laine', 'Este suéter é de pura lã.'),
        x('La ____ gratte un peu.', 'laine', 'A lã pinica um pouco.'),
        x("On lave les ____ à l'eau froide.", 'laines', 'As lãs se lavam com água fria.'),
      ],
      explanation: {
        lead: '**Laine** rima com **reine**: "lén". O adjetivo é "de laine", sem mudar.',
        blocks: [
          block('De que é feito?', 'Com "en".', [
            ['**en** laine, **en** coton', 'de lã, de algodão'],
          ]),
        ],
      },
    }),
    s('tissu', 'noun', {
      definition: 'matière pour faire des vêtements',
      definitionPt: 'material para fazer roupas',
      translationPt: 'tecido, pano', english: 'fabric', gender: 'm', topics: ['clothes'],
      examples: [
        x('Ce ____ vient de France.', 'tissu', 'Este tecido vem da França.'),
        x('Il me faut deux mètres de ____.', 'tissu', 'Preciso de dois metros de tecido.'),
        x('Elle choisit des ____ colorés.', 'tissus', 'Ela escolhe tecidos coloridos.'),
      ],
      explanation: {
        lead: '**Tissu** é "tecido". Cuidado com **tissu de mensonges**, "um monte de mentiras".',
        blocks: [
          block('Papel ou pano?', 'O lenço de papel é outro.', [
            ['un **mouchoir** en papier', 'um lenço de papel'],
          ]),
        ],
      },
    }),
    s('aiguille', 'noun', {
      definition: 'petit objet pointu pour coudre',
      definitionPt: 'objeto pequeno e pontudo para costurar',
      translationPt: 'agulha, ponteiro', english: 'needle', gender: 'f', topics: ['hobbies', 'clothes'],
      examples: [
        x("J'ai perdu mon ____ dans l'herbe.", 'aiguille', 'Perdi a minha agulha na grama.', 'pc'),
        x("Les ____ de l'horloge sont arrêtées.", 'aiguilles', 'Os ponteiros do relógio estão parados.'),
        x("Passe le fil dans l'____.", 'aiguille', 'Passe a linha na agulha.', 'i'),
      ],
      explanation: {
        lead: '**Aiguille** se diz "é-güiy": aqui o "u" se ouve.',
        blocks: [
          block('No palheiro', 'O provérbio, com feno.', [
            ['une **aiguille** dans une botte de foin', 'uma agulha no palheiro'],
          ]),
        ],
      },
    }),
    s('fil', 'noun', {
      definition: 'matière longue et très fine pour coudre',
      definitionPt: 'material comprido e muito fino para costurar',
      translationPt: 'linha, fio', english: 'thread', gender: 'm', topics: ['hobbies', 'clothes'],
      examples: [
        x('Tu as du ____ rouge ?', 'fil', 'Você tem linha vermelha?'),
        x("Le ____ s'est cassé.", 'fil', 'A linha arrebentou.', 'pc'),
        x('Des ____ électriques traversent la rue.', 'fils', 'Fios elétricos atravessam a rua.'),
      ],
      explanation: {
        lead: '**Fil** (fio) se diz "fil"; **fils** (filho) se diz "fis". No plural, escrevem-se igual!',
        blocks: [
          block('Fio ou filho?', 'O som separa.', [
            ['des **fils** de laine', 'fios de lã', 'de fil də lɛn'],
            ['mon **fils**', 'meu filho', 'mɔ̃ fis'],
          ]),
        ],
      },
    }),
    s('homard', 'noun', {
      definition: 'animal de mer bleu qui devient rouge quand on le cuit',
      definitionPt: 'animal azul do mar que fica vermelho quando se cozinha',
      translationPt: 'lagosta', english: 'lobster', gender: 'm', topics: ['food', 'animals'],
      examples: [
        x('On mange le ____ avec les mains.', 'homard', 'Come-se a lagosta com as mãos.'),
        x('Les ____ sont bleus avant la cuisson.', 'homards', 'As lagostas são azuis antes do cozimento.'),
        x('Un ____ coûte moins cher ici.', 'homard', 'Uma lagosta custa menos aqui.'),
      ],
      explanation: {
        lead: '**Homard** tem "h" que não junta: **le homard**, nunca "l\'homard".',
        blocks: [
          block('"H" que separa', 'Decore com o artigo.', [
            ['**le** homard, **le** héros', 'a lagosta, o herói'],
          ]),
        ],
      },
    }),
    s('huître', 'noun', {
      definition: "fruit de mer qu'on mange cru, avec du citron",
      definitionPt: 'fruto do mar que se come cru, com limão',
      translationPt: 'ostra', english: 'oyster', gender: 'f', topics: ['food'],
      examples: [
        x("Une douzaine d'____, s'il vous plaît.", 'huîtres', 'Uma dúzia de ostras, por favor.'),
        x("J'ai trouvé une perle dans l'____ !", 'huître', 'Encontrei uma pérola na ostra!', 'pc'),
        x('Il ouvre les ____ en trois secondes.', 'huîtres', 'Ele abre as ostras em três segundos.'),
      ],
      explanation: {
        lead: '**Huître**: "üítr". O "h" é mudo e junta: **l\'huître**.',
        blocks: [
          block('"H" que junta', 'Compare com a lagosta.', [
            ["**l'**huître, **l'**hiver", 'a ostra, o inverno'],
          ]),
        ],
      },
    }),
    s('récolte', 'noun', {
      definition: 'ensemble des fruits ou des légumes ramassés',
      definitionPt: 'conjunto das frutas ou legumes colhidos',
      translationPt: 'colheita', english: 'harvest', gender: 'f', topics: ['food', 'nature'],
      examples: [
        x('La ____ est bonne cette année.', 'récolte', 'A colheita está boa este ano.'),
        x('Le gel a détruit les ____.', 'récoltes', 'A geada destruiu as colheitas.', 'pc'),
        x('On fête la fin de la ____.', 'récolte', 'A gente comemora o fim da colheita.'),
      ],
      explanation: {
        lead: '**Récolte** é a colheita. A de uva tem nome próprio: **les vendanges**.',
        blocks: [
          block('A safra do vinho', 'Só para uvas.', [
            ['les **vendanges**', 'a colheita da uva'],
          ]),
        ],
      },
    }),
    s('foin', 'noun', {
      definition: 'herbe sèche que mangent les vaches',
      definitionPt: 'capim seco que as vacas comem',
      translationPt: 'feno', english: 'hay', gender: 'm', topics: ['nature', 'animals'],
      examples: [
        x('Les vaches mangent du ____ en hiver.', 'foin', 'As vacas comem feno no inverno.'),
        x('Ça sent bon le ____ !', 'foin', 'Que cheiro bom de feno!'),
        x('Dormir dans le ____, quelle idée !', 'foin', 'Dormir no feno, que ideia!', 'inf'),
      ],
      explanation: {
        lead: '**Foin** rima com **loin** e **moins**: nasal "uẽ".',
        blocks: [
          block('Febre do feno', 'A alergia da primavera.', [
            ['le rhume des **foins**', 'a rinite alérgica'],
          ]),
        ],
      },
    }),
    s('blé', 'noun', {
      definition: 'plante jaune qui donne la farine',
      definitionPt: 'planta amarela que dá a farinha',
      translationPt: 'trigo', english: 'wheat', gender: 'm', topics: ['food', 'nature'],
      examples: [
        x('Le ____ est mûr en août.', 'blé', 'O trigo está maduro em agosto.'),
        x('On fait la farine avec du ____.', 'blé', 'Faz-se a farinha com trigo.'),
        x('Les ____ dansent dans le vent.', 'blés', 'Os trigais dançam no vento.'),
      ],
      explanation: {
        lead: '**Blé** é "trigo". Na gíria, é "grana".',
        blocks: [
          block('Gíria do dinheiro', 'Só entre amigos.', [
            ["j'ai plus de **blé** !", 'estou sem grana!'],
          ]),
        ],
      },
    }),
    s('puits', 'noun', {
      definition: "trou profond d'où l'on tire de l'eau",
      definitionPt: 'buraco fundo de onde se tira água',
      translationPt: 'poço', english: 'well', gender: 'm', topics: ['home', 'places'],
      examples: [
        x("On tire l'eau du ____.", 'puits', 'A gente tira água do poço.'),
        x('Le ____ est à sec cet été.', 'puits', 'O poço está seco neste verão.'),
        x('Les anciens ____ portent chance.', 'puits', 'Os poços antigos dão sorte.'),
      ],
      explanation: {
        lead: '**Puits** soa igual a **puis**, "depois": "püí".',
        blocks: [
          block('Mesmo som', 'Um molha, o outro continua.', [
            ['au fond du **puits**', 'no fundo do poço'],
            ['et **puis** ?', 'e depois?'],
          ]),
        ],
      },
    }),
    s('seau', 'noun', {
      definition: "objet pour porter de l'eau",
      definitionPt: 'objeto para carregar água',
      translationPt: 'balde', english: 'bucket', gender: 'm', topics: ['home'],
      examples: [
        x('Le ____ est lourd !', 'seau', 'O balde está pesado!'),
        x('Il pleut à ____.', 'seaux', 'Está chovendo canivetes.'),
        x("Remplis ce ____, s'il te plaît.", 'seau', 'Encha este balde, por favor.', 'i'),
      ],
      explanation: {
        lead: '**Seau** é só "sô", com quatro letras. Igual a **saut**, "salto".',
        blocks: [
          block('Balde de gelo', 'No restaurante.', [
            ['un **seau** à glace', 'um balde de gelo'],
          ]),
        ],
      },
    }),
    s('charrette', 'noun', {
      definition: 'petit véhicule en bois tiré par un cheval',
      definitionPt: 'veículo pequeno de madeira puxado por um cavalo',
      translationPt: 'carroça', english: 'cart', gender: 'f', topics: ['transport'],
      examples: [
        x('Le cheval tire la ____.', 'charrette', 'O cavalo puxa a carroça.'),
        x('On fait un tour en ____ ?', 'charrette', 'Vamos dar uma volta de carroça?'),
        x('Les ____ portaient le foin.', 'charrettes', 'As carroças levavam o feno.', 'im'),
      ],
      explanation: {
        lead: '**Charrette** é da família de **char** e de **carro**, com o final -ette.',
        blocks: [
          block('Estar no sufoco', 'Gíria de arquitetos.', [
            ['être **charrette**', 'estar no sufoco com um prazo'],
          ]),
        ],
      },
    }),
    s('couvent', 'noun', {
      definition: 'maison où vivent des religieuses',
      definitionPt: 'casa onde vivem freiras',
      translationPt: 'convento', english: 'convent', gender: 'm', topics: ['places'],
      examples: [
        x('Le ____ accueillait les orphelins.', 'couvent', 'O convento acolhia os órfãos.', 'im'),
        x('Elle a étudié au ____.', 'couvent', 'Ela estudou no convento.', 'pc'),
        x('Ces anciens ____ sont des hôtels.', 'couvents', 'Estes conventos antigos são hotéis.'),
      ],
      explanation: {
        lead: '**Couvent**, o substantivo, acaba em "ã". O verbo "elles couvent" (chocam) acaba mudo.',
        blocks: [
          block('Quem mora lá', 'As pessoas.', [
            ['une **religieuse**', 'uma freira'],
          ]),
        ],
      },
    }),
    s('foi', 'noun', {
      definition: "le fait de croire en Dieu ou en quelqu'un",
      definitionPt: 'o fato de acreditar em Deus ou em alguém',
      translationPt: 'fé', english: 'faith', gender: 'f', topics: ['feelings'],
      examples: [
        x('Leur ____ les a aidés.', 'foi', 'A fé deles os ajudou.', 'pc'),
        x("J'ai ____ en toi.", 'foi', 'Tenho fé em você.'),
        x('Elle a perdu la ____.', 'foi', 'Ela perdeu a fé.', 'pc'),
      ],
      explanation: {
        lead: '**Foi** (fé), **foie** (fígado) e **fois** (vez): os três soam "fuá".',
        blocks: [
          block('Três "fuá"', 'Escritos diferentes.', [
            ['la **foi**', 'a fé'],
            ['le **foie**', 'o fígado'],
            ['une **fois**', 'uma vez'],
          ]),
        ],
      },
    }),
    s('exil', 'noun', {
      definition: 'le fait de vivre loin de son pays, par force',
      definitionPt: 'o fato de viver longe do seu país, à força',
      translationPt: 'exílio', english: 'exile', gender: 'm', topics: ['people', 'places'],
      examples: [
        x('Ils ont vécu vingt ans en ____.', 'exil', 'Eles viveram vinte anos no exílio.', 'pc'),
        x("L'____ a séparé les familles.", 'exil', 'O exílio separou as famílias.', 'pc'),
        x("Après l'____, beaucoup sont revenus.", 'exil', 'Depois do exílio, muitos voltaram.', 'pc'),
      ],
      explanation: {
        lead: '**Exil** é "exílio": o "x" soa "gz".',
        blocks: [
          block('Exilado', 'A pessoa.', [
            ['un **exilé**', 'um exilado'],
          ]),
        ],
      },
    }),
    s('fierté', 'noun', {
      definition: "sentiment de celui qui est content de ce qu'il a fait",
      definitionPt: 'sentimento de quem está contente com o que fez',
      translationPt: 'orgulho', english: 'pride', gender: 'f', topics: ['feelings'],
      antonym: ['honte', 'vergonha'],
      examples: [
        x('Quelle ____ dans ses yeux !', 'fierté', 'Que orgulho nos olhos dela!'),
        x('Je le dis avec ____.', 'fierté', 'Digo isso com orgulho.'),
        x('Mes enfants sont ma ____.', 'fierté', 'Os meus filhos são o meu orgulho.'),
      ],
      explanation: {
        lead: "**Fierté** é o orgulho bom; **l'orgueil** é o que incomoda.",
        blocks: [
          block('Orgulho: dois lados', 'O francês separa.', [
            ["la **fierté** d'un père", 'o orgulho de um pai'],
            ["un homme plein d'**orgueil**", 'um homem cheio de soberba'],
          ]),
        ],
      },
    }),
    s('communauté', 'noun', {
      definition: 'groupe de personnes qui partagent quelque chose',
      definitionPt: 'grupo de pessoas que compartilham alguma coisa',
      translationPt: 'comunidade', english: 'community', gender: 'f', topics: ['people'],
      examples: [
        x("La ____ a construit l'école.", 'communauté', 'A comunidade construiu a escola.', 'pc'),
        x('Il aide sa ____.', 'communauté', 'Ele ajuda a sua comunidade.'),
        x('Plusieurs ____ vivent ici.', 'communautés', 'Várias comunidades vivem aqui.'),
      ],
      explanation: {
        lead: '**Communauté** é "comunidade": -té é o nosso "-dade".',
        blocks: [
          block('Comum', 'A palavra dentro.', [
            ['un ami **commun**', 'um amigo em comum'],
          ]),
        ],
      },
    }),
    s('identité', 'noun', {
      definition: "ce qui fait qu'on est soi et pas un autre",
      definitionPt: 'o que faz a gente ser a gente e não outro',
      translationPt: 'identidade', english: 'identity', gender: 'f', topics: ['people'],
      examples: [
        x("Votre pièce d'____, s'il vous plaît.", 'identité', 'O seu documento de identidade, por favor.'),
        x('La langue fait partie de notre ____.', 'identité', 'A língua faz parte da nossa identidade.'),
        x('Il a caché son ____.', 'identité', 'Ele escondeu a sua identidade.', 'pc'),
      ],
      explanation: {
        lead: '**Identité** é "identidade". O RG francês é **la carte d\'identité**.',
        blocks: [
          block('O documento', 'Peça certa na hora certa.', [
            ["une carte d'**identité**", 'uma carteira de identidade'],
          ]),
        ],
      },
    }),
    s('accordéon', 'noun', {
      definition: "instrument de musique qu'on ouvre et qu'on ferme",
      definitionPt: 'instrumento musical que se abre e se fecha',
      translationPt: 'acordeão, sanfona', english: 'accordion', gender: 'm', topics: ['music'],
      examples: [
        x("Il joue de l'____ à la fête.", 'accordéon', 'Ele toca sanfona na festa.'),
        x("L'____ fait danser tout le monde.", 'accordéon', 'A sanfona faz todo mundo dançar.'),
        x('Deux ____ se répondent.', 'accordéons', 'Duas sanfonas dialogam.'),
      ],
      explanation: {
        lead: "Tocar instrumento é **jouer de**: jouer de l'accordéon.",
        blocks: [
          block('Jouer de ou à?', 'Música ou esporte.', [
            ['**jouer du** piano', 'tocar piano'],
            ['**jouer au** foot', 'jogar futebol'],
          ]),
        ],
      },
    }),
    s('violon', 'noun', {
      definition: "instrument à quatre cordes qu'on tient sous le menton",
      definitionPt: 'instrumento de quatro cordas que se segura embaixo do queixo',
      translationPt: 'violino', english: 'violin', gender: 'm', topics: ['music'],
      examples: [
        x('Son ____ a cent ans.', 'violon', 'O violino dela tem cem anos.'),
        x("Elle joue du ____ depuis l'enfance.", 'violon', 'Ela toca violino desde a infância.'),
        x('On entend des ____ dans la rue.', 'violons', 'Ouvem-se violinos na rua.'),
      ],
      explanation: {
        lead: 'Falso amigo: **violon** é "violino". Violão é **une guitare**.',
        blocks: [
          block('Violino ou violão?', 'Cuidado na loja.', [
            ['un **violon**', 'um violino'],
            ['une **guitare**', 'um violão'],
          ]),
        ],
      },
    }),
    s('rural', 'adjective', {
      definition: 'de la campagne',
      definitionPt: 'do campo',
      translationPt: 'rural', english: 'rural', topics: ['descriptions', 'places'],
      antonym: ['urbain', 'urbano'],
      examples: [
        x("La vie ____ n'est pas facile.", 'rurale', 'A vida rural não é fácil.'),
        x('Ils aiment ce coin ____.', 'rural', 'Eles gostam deste canto rural.'),
        x('Les écoles ____ ferment.', 'rurales', 'As escolas rurais estão fechando.'),
      ],
      explanation: {
        lead: '**Rural** faz o plural masculino em **-aux**: ruraux.',
        blocks: [
          block('Do campo', 'Jeito mais falado.', [
            ['la vie à la **campagne**', 'a vida no campo'],
          ]),
        ],
      },
    }),
    s('traditionnel', 'adjective', {
      definition: 'qui se fait depuis des générations',
      definitionPt: 'que se faz há gerações',
      translationPt: 'tradicional', english: 'traditional', topics: ['descriptions', 'time'],
      antonym: ['moderne', 'moderno'],
      examples: [
        x('Elle porte le costume ____.', 'traditionnel', 'Ela usa o traje tradicional.'),
        x("C'est une danse ____.", 'traditionnelle', 'É uma dança tradicional.'),
        x('On apprend des chants ____.', 'traditionnels', 'A gente aprende cantos tradicionais.'),
      ],
      explanation: {
        lead: '**Tradition** tem um "n" só no fim; **traditionnel** dobra.',
        blocks: [
          block('-nel dobra', 'O mesmo em outros.', [
            ['professio**nn**el, perso**nn**el', 'profissional, pessoal'],
          ]),
        ],
      },
    }),
    s('généreux', 'adjective', {
      definition: 'qui donne beaucoup',
      definitionPt: 'que dá muito',
      translationPt: 'generoso', english: 'generous', topics: ['descriptions', 'people'],
      antonym: ['égoïste', 'egoísta'],
      examples: [
        x('Merci, vous êtes très ____.', 'généreux', 'Obrigado, o senhor é muito generoso.'),
        x("C'est une femme ____.", 'généreuse', 'É uma mulher generosa.'),
        x('Les portions sont ____ ici.', 'généreuses', 'As porções são generosas aqui.'),
      ],
      explanation: {
        lead: '**Généreux**: mais um **-eux**, "-oso". No feminino, **généreuse**.',
        blocks: [
          block('Pão-duro', 'O contrário, bem falado.', [
            ['il est **radin**', 'ele é pão-duro'],
          ]),
        ],
      },
    }),
    s('modeste', 'adjective', {
      definition: 'simple, qui ne montre pas ses qualités',
      definitionPt: 'simples, que não mostra as suas qualidades',
      translationPt: 'modesto', english: 'modest', topics: ['descriptions', 'people'],
      synonyms: { humble: 'humilde' },
      examples: [
        x('Elle reste ____ malgré son succès.', 'modeste', 'Ela continua modesta apesar do sucesso.'),
        x('Ils vivent dans une maison ____.', 'modeste', 'Eles moram numa casa modesta.'),
        x('Ces héros sont ____.', 'modestes', 'Estes heróis são modestos.'),
      ],
      explanation: {
        lead: '**Modeste** vale para a pessoa e para a casa, como em português.',
        blocks: [
          block('Sem falsa modéstia', 'A expressão.', [
            ['sans fausse **modestie**', 'sem falsa modéstia'],
          ]),
        ],
      },
    }),
    s('robuste', 'adjective', {
      definition: 'fort, qui dure longtemps',
      definitionPt: 'forte, que dura muito tempo',
      translationPt: 'robusto', english: 'robust', topics: ['descriptions'],
      synonyms: { solide: 'resistente' },
      examples: [
        x('Une table ____ pour toute la famille.', 'robuste', 'Uma mesa robusta para a família toda.'),
        x('Ces chevaux sont ____.', 'robustes', 'Estes cavalos são robustos.'),
        x('Il est petit mais ____.', 'robuste', 'Ele é pequeno, mas robusto.'),
      ],
      explanation: {
        lead: '**Robuste** é "robusto": bom para gente, móvel e cavalo.',
        blocks: [
          block('-e = -o', 'Muitos adjetivos só trocam o final.', [
            ['modest**e**, robust**e**, just**e**', 'modesto, robusto, justo'],
          ]),
        ],
      },
    }),
    s('religieux', 'adjective', {
      definition: "qui parle de Dieu ou de l'église",
      definitionPt: 'que fala de Deus ou da igreja',
      translationPt: 'religioso', english: 'religious', topics: ['descriptions'],
      examples: [
        x("C'est une fête ____.", 'religieuse', 'É uma festa religiosa.'),
        x('Il chante des chants ____.', 'religieux', 'Ele canta cantos religiosos.'),
        x('Ma tante est très ____.', 'religieuse', 'A minha tia é muito religiosa.'),
      ],
      explanation: {
        lead: '**Religieux** é "religioso". **Une religieuse** é uma freira e também um doce!',
        blocks: [
          block('O doce', 'Dois bolinhos com creme.', [
            ['une **religieuse** au café', 'uma bomba de creme de café'],
          ]),
        ],
      },
    }),
    s('catholique', 'adjective', {
      definition: "de l'Église de Rome",
      definitionPt: 'da Igreja de Roma',
      translationPt: 'católico', english: 'Catholic', topics: ['descriptions', 'people'],
      examples: [
        x('Le village est très ____.', 'catholique', 'A vila é muito católica.'),
        x('Une école ____ ouvre ici.', 'catholique', 'Uma escola católica abre aqui.'),
        x('Mes parents sont ____.', 'catholiques', 'Os meus pais são católicos.'),
      ],
      explanation: {
        lead: '**Catholique**: o "th" soa só "t". Não leva maiúscula em francês.',
        blocks: [
          block('Isso cheira mal', 'Expressão para coisa suspeita.', [
            ["ça n'a pas l'air très **catholique**", 'isso está meio suspeito'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Soyez les bienvenus', {
      definition: 'pour recevoir un groupe avec joie',
      definitionPt: 'A porta se abre, e a família inteira espera vocês.',
      translationPt: 'sejam bem-vindos', english: 'Welcome, all of you', topics: ['greetings'],
      example: { text: 'Entrez, entrez ! Soyez les ____ !', answer: 'bienvenus', wrong: ['bienvenue', 'bénévoles', 'revenus'], pt: 'Entrem, entrem! Sejam bem-vindos!' },
      explanation: {
        lead: '**Soyez** é o imperativo de **être**: "sejam". Uma pessoa só: **bienvenue !**',
        blocks: [
          block('Um ou vários', 'O final muda.', [
            ['**bienvenue** à Caraquet !', 'bem-vindo a Caraquet!'],
          ]),
        ],
      },
    }),
    p('De père en fils', {
      definition: 'des parents aux enfants, depuis toujours',
      definitionPt: 'A receita tem trezentos anos e nunca saiu da família.',
      translationPt: 'de pai para filho', english: 'From father to son', topics: ['time', 'family'],
      example: { text: 'Ici, la recette passe de ____ en fils.', answer: 'père', wrong: ['paire', 'pierre', 'parrain'], pt: 'Aqui, a receita passa de pai para filho.' },
      explanation: {
        lead: '**De… en…** marca a passagem: de porta em porta, de cidade em cidade.',
        blocks: [
          block('De… em…', 'O mesmo molde.', [
            ['de porte **en** porte', 'de porta em porta'],
            ['de mère **en** fille', 'de mãe para filha'],
          ]),
        ],
      },
    }),
    p('À la main', {
      definition: 'sans machine',
      definitionPt: 'A tecelã nunca comprou uma máquina.',
      translationPt: 'à mão', english: 'By hand', topics: ['actions', 'work'],
      example: { text: 'Ici, tout se fait à la ____.', answer: 'main', wrong: ['mains', 'pied', 'matin'], pt: 'Aqui, tudo se faz à mão.' },
      explanation: {
        lead: '**À la main** é como se faz; **fait main** é a etiqueta do que foi feito.',
        blocks: [
          block('De outras formas', 'O mesmo "à".', [
            ['à **pied**', 'a pé'],
            ['à la **machine**', 'à máquina'],
          ]),
        ],
      },
    }),
    p('Ça fait chaud au cœur', {
      definition: 'quand un geste gentil nous touche',
      definitionPt: 'A aldeia inteira canta para você.',
      translationPt: 'isso aquece o coração', english: 'It warms my heart', topics: ['feelings'],
      example: { text: "Merci pour l'accueil, ça fait chaud au ____.", answer: 'cœur', wrong: ['chœur', 'corps', 'cou'], pt: 'Obrigado pela acolhida, isso aquece o coração.' },
      explanation: {
        lead: '"Isso faz calor no coração". **Cœur** e **chœur** (coro) têm o mesmo som.',
        blocks: [
          block('Partir o coração', 'O lado triste.', [
            ['ça me brise le **cœur**', 'isso parte o meu coração'],
          ]),
        ],
      },
    }),
    p("D'où venez-vous ?", {
      definition: "pour connaître l'origine de quelqu'un",
      definitionPt: 'O senhor da porteira quer saber a sua terra.',
      translationPt: 'de onde o senhor é?', english: 'Where are you from?', topics: ['greetings', 'communication'],
      example: { text: "Vous avez un accent. D'où ____-vous ?", answer: 'venez', wrong: ['venir', 'vient', 'voulez'], pt: 'O senhor tem sotaque. De onde é?' },
      explanation: {
        lead: '**D\'où** = de + où, "de onde". Com amigos: **tu viens d\'où ?**',
        blocks: [
          block('Do formal ao falado', 'A mesma pergunta.', [
            ["d'où **viens**-tu ?", 'de onde você é?'],
            ["tu **viens** d'où ?", 'você é de onde?'],
          ]),
        ],
      },
    }),
    p('Ça ne nous rajeunit pas', {
      definition: 'quand on voit que le temps passe',
      definitionPt: 'O filho do vizinho já tem trinta anos.',
      translationPt: 'estamos ficando velhos', english: "We're getting old", topics: ['time', 'communication'],
      example: { text: 'Ton fils a trente ans ? Ça ne nous ____ pas !', answer: 'rajeunit', wrong: ['vieillit', 'rejoint', 'ralentit'], pt: 'O seu filho tem trinta anos? Estamos ficando velhos!' },
      explanation: {
        lead: '**Rajeunir** é "rejuvenescer": isso não nos deixa mais jovens!',
        blocks: [
          block('Como o tempo voa', 'Outra frase da idade.', [
            ['comme le temps **passe** !', 'como o tempo passa!'],
          ]),
        ],
      },
    }),
    p('Mettre la main à la pâte', {
      definition: 'aider les autres dans un travail',
      definitionPt: 'Todo mundo amassa o pão, inclusive você.',
      translationPt: 'pôr a mão na massa', english: 'To pitch in', topics: ['communication', 'actions'],
      example: { text: 'Venez, il faut mettre la main à la ____ !', answer: 'pâte', wrong: ['pâtes', 'patte', 'poche'], pt: 'Venha, é preciso pôr a mão na massa!' },
      explanation: {
        lead: 'Igualzinho ao português: a massa é a do pão.',
        blocks: [
          block('Massa ou macarrão?', 'O plural muda tudo.', [
            ['la **pâte**', 'a massa'],
            ['les **pâtes**', 'o macarrão'],
          ]),
        ],
      },
    }),
    p('Au fil du temps', {
      definition: "un peu chaque année, sans qu'on le remarque",
      definitionPt: 'A vila mudou devagar, casa por casa.',
      translationPt: 'com o passar do tempo', english: 'Over time', topics: ['time'],
      example: { text: 'Les traditions changent au ____ du temps.', answer: 'fil', wrong: ['fils', 'film', 'file'], pt: 'As tradições mudam com o passar do tempo.' },
      explanation: {
        lead: 'O tempo é uma linha que se desenrola: **le fil du temps**.',
        blocks: [
          block('Fil ou file?', 'A linha e a fila.', [
            ["le **fil** de l'histoire", 'o fio da história'],
            ["une **file** d'attente", 'uma fila de espera'],
          ]),
        ],
      },
    }),
    p('Je vous en prie', {
      definition: 'réponse polie à un merci, ou pour laisser passer',
      definitionPt: 'A senhora agradece, e você responde com elegância.',
      translationPt: 'de nada, por favor', english: "You're most welcome", topics: ['greetings'],
      example: { text: "Vous me remerciez ? Je vous en ____, c'est normal.", answer: 'prie', wrong: ['prix', 'prends', 'crie'], pt: 'O senhor me agradece? Não há de quê, é normal.' },
      explanation: {
        lead: 'Mais elegante que **de rien**. Também serve para "tenha a bondade".',
        blocks: [
          block('De nada', 'Do simples ao elegante.', [
            ['de **rien**', 'de nada'],
            ['je vous en **prie**', 'não há de quê'],
          ]),
        ],
      },
    }),
    p("C'était le bon vieux temps", {
      definition: 'pour parler du passé avec nostalgie',
      definitionPt: 'O avô fala dos bailes no celeiro.',
      translationPt: 'bons tempos aqueles', english: 'Those were the good old days', topics: ['time', 'feelings'],
      example: { text: "On dansait jusqu'à l'aube. C'était le bon vieux ____ !", answer: 'temps', wrong: ['tant', 'ans', 'printemps'], pt: 'A gente dançava até amanhecer. Bons tempos aqueles!' },
      explanation: {
        lead: '"Era o bom velho tempo": a nostalgia em cinco palavras.',
        blocks: [
          block('Saudade', 'O francês não tem uma palavra única.', [
            ['tu me **manques**', 'tenho saudade de você'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('caraquet-forge', 'Le fer chaud', {
      cefr: 'B1',
      summaryPt: 'Na ferraria: o antepassado, o ferro quente e a carroça',
      topics: ['work', 'time'],
      dialogue: {
        scene: 'Le forgeron du village te laisse essayer.',
        scenePt: 'O ferreiro da vila deixa você experimentar.',
        partner: { name: 'Onésime, forgeron', icon: '👨🏻‍🏭' },
        turns: [
          { speaker: 'them', text: 'Approchez ! Vous connaissez ce métier ?', pt: 'Chegue perto! Conhece este ofício?' },
          { speaker: 'you', text: 'Un peu. Mon nom de famille veut dire ____.', answer: 'forgeron', wrong: ['forgerons', 'forêt', 'force'], pt: 'Um pouco. O meu sobrenome quer dizer ferreiro.' },
          { speaker: 'them', text: 'Alors vous avez ça dans le sang ! Et dans votre famille ?', pt: 'Então está no seu sangue! E na sua família?' },
          { speaker: 'you', text: 'Cet ____ était forgeron.', answer: 'ancêtre', wrong: ['ancêtres', 'ancre', 'année'], pt: 'Este antepassado era ferreiro.' },
          { speaker: 'them', text: 'Je le savais ! Prenez le marteau. Fort !', pt: 'Eu sabia! Pegue o martelo. Com força!' },
          { speaker: 'you', text: 'Comme ça ?', pt: 'Assim?', wrong: ['Comme cela ça ?', 'Comme ci ?', 'Comment ça assim ?'] },
          { speaker: 'them', text: 'Pas sur mon pied ! Bon, on dirait un clou.', pt: 'No meu pé, não! Bom, parece um prego.' },
          { speaker: 'you', text: 'Je le dis avec ____.', answer: 'fierté', wrong: ['fiertés', 'fièvre', 'fille'], pt: 'Digo isso com orgulho.' },
          { speaker: 'them', text: "Ha ha ! Et vous rentrez comment à l'entrée du village ?", pt: 'Ha, ha! E como volta para a entrada da vila?' },
          { speaker: 'you', text: 'On fait un tour en ____ ?', answer: 'charrette', wrong: ['charrettes', 'chaussette', 'charité'], pt: 'Vamos dar uma volta de carroça?' },
          { speaker: 'them', text: 'Avec Fernande ? Accrochez-vous, elle conduit comme le vent !', pt: 'Com a Fernande? Segure firme, ela dirige como o vento!' },
        ],
      },
    }),
    frenchDialogue('caraquet-laine', "L'atelier de laine", {
      cefr: 'B1',
      summaryPt: 'Na oficina de lã: a agulha perdida, a linha vermelha e a avó que costura',
      topics: ['clothes', 'work'],
      dialogue: {
        scene: 'Une femme en costume te montre comment on fait les couvertures.',
        scenePt: 'Uma mulher de traje antigo mostra como se fazem os cobertores.',
        partner: { name: 'Léocadie, tisseuse', icon: '🧶' },
        turns: [
          { speaker: 'them', text: "Bonjour ! Touchez, c'est du mouton d'ici.", pt: 'Bom dia! Toque, é de ovelha daqui.' },
          { speaker: 'you', text: "C'est doux, mais la ____ gratte un peu.", answer: 'laine', wrong: ['laines', 'lagune', 'lait'], pt: 'É macio, mas a lã pinica um pouco.' },
          { speaker: 'them', text: "C'est ce qui tient chaud ! Vous m'aidez ?", pt: 'É isso que esquenta! Me ajuda?' },
          { speaker: 'you', text: 'Volontiers. Ma grand-mère ____ sans lunettes.', answer: 'coud', wrong: ['coudre', 'couds', 'cousons'], pt: 'Com prazer. A minha avó costura sem óculos.' },
          { speaker: 'them', text: 'À quel âge ? Quatre-vingts ans ? Quelle femme !', pt: 'Com que idade? Oitenta anos? Que mulher!' },
          { speaker: 'you', text: "Oh non ! J'ai perdu mon ____ dans l'herbe.", answer: 'aiguille', wrong: ['aiguilles', 'aile', 'feuille'], pt: 'Ah, não! Perdi a minha agulha na grama.' },
          { speaker: 'them', text: 'Ne marchez plus ! Je cherche avec un aimant.', pt: 'Não ande mais! Vou procurar com um ímã.' },
          { speaker: 'you', text: 'Et moi, je prépare le reste. Tu as du ____ rouge ?', answer: 'fil', wrong: ['fils', 'film', 'fin'], pt: 'E eu preparo o resto. Você tem linha vermelha?' },
          { speaker: 'them', text: 'Dans la boîte bleue. Et pas de machine ici !', pt: 'Na caixa azul. E nada de máquina aqui!' },
          { speaker: 'you', text: 'Je sais. Ici, tout se fait à la ____.', answer: 'main', wrong: ['mains', 'pied', 'matin'], pt: 'Eu sei. Aqui, tudo se faz à mão.' },
          { speaker: 'them', text: "Vous avez tout compris. Voilà l'aiguille !", pt: 'Você entendeu tudo. Aqui está a agulha!' },
        ],
      },
    }),
    frenchDialogue('caraquet-table', 'À la table des fermiers', {
      cefr: 'B1',
      summaryPt: 'Na fazenda: a sopa, a lagosta e a receita da tia',
      topics: ['food', 'family'],
      dialogue: {
        scene: "Une famille de fermiers t'invite à manger.",
        scenePt: 'Uma família de fazendeiros convida você para comer.',
        partner: { name: 'Alphonsine, fermière', icon: '🧑🏼‍🌾' },
        turns: [
          { speaker: 'them', text: 'Asseyez-vous ! Vous aimez les fruits de mer ?', pt: 'Sente-se! Gosta de frutos do mar?' },
          { speaker: 'you', text: "Oui ! Mais je n'ai pas de couteau.", pt: 'Gosto! Mas estou sem faca.', wrong: ["Oui ! Mais je n'ai pas du couteau.", 'Oui ! Mais je suis sans faca.', 'Oui ! Mais je ne pas ai de couteau.'] },
          { speaker: 'them', text: 'Un couteau ? Mais non !', pt: 'Uma faca? Que nada!' },
          { speaker: 'you', text: "Ah, c'est vrai : on mange le ____ avec les mains.", answer: 'homard', wrong: ['homards', 'honte', 'roman'], pt: 'Ah, é verdade: come-se a lagosta com as mãos.' },
          { speaker: 'them', text: 'Voilà ! Et cette soupe, elle vous plaît ?', pt: 'Isso! E esta sopa, gosta?' },
          { speaker: 'you', text: 'Délicieuse ! Les portions sont ____ ici.', answer: 'généreuses', wrong: ['généreux', 'généreuse', 'genre'], pt: 'Deliciosa! As porções são generosas aqui.' },
          { speaker: 'them', text: 'Il faut manger, on travaille dur ici. Reprenez-en !', pt: 'É preciso comer, aqui se trabalha duro. Repita!' },
          { speaker: 'you', text: "Merci. Merci pour l'accueil, ça fait chaud au ____.", answer: 'cœur', wrong: ['chœur', 'corps', 'cou'], pt: 'Obrigado. Obrigado pela acolhida, isso aquece o coração.' },
          { speaker: 'them', text: "Ma tante serait contente. C'est sa recette.", pt: 'A minha tia ficaria contente. É a receita dela.' },
          { speaker: 'you', text: 'Ici, la recette passe de ____ en fils.', answer: 'père', wrong: ['paire', 'pierre', 'parrain'], pt: 'Aqui, a receita passa de pai para filho.' },
          { speaker: 'them', text: 'Et maintenant, elle passe chez vous. Notez !', pt: 'E agora, ela passa para vocês. Anote!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Tante Évangéline t'ouvre la porte de sa maison de 1770.",
      scenePt: 'A Tia Évangéline abre para você a porta da casa dela de 1770.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Entrez, il y a du pain chaud ! Je parie que vous venez de loin.', pt: 'Entre, tem pão quente! Aposto que você vem de longe.' },
        { speaker: 'you', text: 'Du Brésil. ____, je rêve en français.', answer: 'Quelquefois', wrong: ['Demain', 'Jadis', 'Aussitôt'], pt: 'Do Brasil. Às vezes, eu sonho em francês.' },
        { speaker: 'them', text: "Alors vous êtes déjà un peu d'ici. Moi, j'y suis née.", pt: 'Então você já é um pouco daqui. Eu nasci aqui.' },
        { speaker: 'you', text: 'La maison est belle. On ____ les maisons comme avant.', answer: 'conserve', wrong: ['conservez', 'conservions', 'conservent'], pt: 'A casa é bonita. A gente conserva as casas como antes.' },
        { speaker: 'them', text: "Presque. Le chat est moderne. Vous voulez de l'eau ?", pt: 'Quase. O gato é moderno. Quer água?' },
        { speaker: 'you', text: "Oui. On tire l'eau du ____.", answer: 'puits', wrong: ['puissance', 'puanteur', 'nuit'], pt: 'Quero. A gente tira água do poço.' },
        { speaker: 'them', text: "Prenez ce qu'il faut derrière la porte.", pt: 'Pegue o que precisa atrás da porta.' },
        { speaker: 'you', text: 'Oh là ! Le ____ est lourd !', answer: 'seau', wrong: ['seaux', 'sel', 'peau'], pt: 'Eita! O balde está pesado!' },
        { speaker: 'them', text: "Ha ha ! À huit ans, j'en portais deux.", pt: 'Ha, ha! Com oito anos, eu carregava dois.' },
        { speaker: 'you', text: 'Et avant vous, qui vivait ici ? ____, il y avait un moulin ici.', answer: 'Jadis', wrong: ['Bientôt', 'Demain', 'Ensuite'], pt: 'E antes da senhora, quem morava aqui? Outrora, havia um moinho aqui.' },
        { speaker: 'them', text: 'Oui ! Et mon grand-père faisait la farine.', pt: 'Havia! E o meu avô fazia a farinha.' },
        { speaker: 'you', text: 'On fait la farine avec du ____. Et le pain ?', answer: 'blé', wrong: ['blés', 'blague', 'bloc'], pt: 'Faz-se a farinha com trigo. E o pão?' },
        { speaker: 'them', text: 'Il attend votre aide, là-bas.', pt: 'Está esperando a sua ajuda, ali.' },
        { speaker: 'you', text: 'Venez, il faut mettre la main à la ____ !', answer: 'pâte', wrong: ['pâtes', 'patte', 'poche'], pt: 'Venha, é preciso pôr a mão na massa!' },
        { speaker: 'them', text: "Lavez-les d'abord ! Et vous rentrez quand ?", pt: 'Lave-as primeiro! E quando você volta?' },
        { speaker: 'you', text: 'Pas tout de suite. On achète les œufs à la ____.', answer: 'ferme', wrong: ['fermes', 'femme', 'fermier'], pt: 'Agora não. A gente compra os ovos na fazenda.' },
        { speaker: 'them', text: 'Demandez les plus gros ! Et ce soir, je vous raconte tout.', pt: 'Peça os maiores! E hoje à noite, eu conto tudo.' },
      ],
    },
    {
      scene: "Tante Évangéline coud sa grande couverture et raconte l'exil.",
      scenePt: 'A Tia Évangéline costura a sua grande colcha e conta o exílio.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Chaque morceau est une famille. Le bleu, c'est la mienne.", pt: 'Cada pedaço é uma família. O azul é a minha.' },
        { speaker: 'you', text: "C'est magnifique. Elle ____ des couvertures de laine.", answer: 'tissait', wrong: ['tissé', 'tisser', 'tissons'], pt: 'É magnífico. Ela tecia cobertores de lã.' },
        { speaker: 'them', text: "Comme ma mère avant moi. Vous savez ce qui s'est passé en 1755 ?", pt: 'Como a minha mãe antes de mim. Sabe o que aconteceu em 1755?' },
        { speaker: 'you', text: "Oui. L'____ a séparé les familles.", answer: 'exil', wrong: ['exils', 'exemple', 'excès'], pt: 'Sei. O exílio separou as famílias.' },
        { speaker: 'them', text: "Des bateaux, l'hiver, et plus de maison.", pt: 'Navios, inverno, e nenhuma casa.' },
        { speaker: 'you', text: 'Et ils sont restés loin ? Ils ont vécu vingt ans en ____.', answer: 'exil', wrong: ['exils', 'exemple', 'excès'], pt: 'E ficaram longe? Eles viveram vinte anos no exílio.' },
        { speaker: 'them', text: 'Certains, plus encore. Mais ils chantaient.', pt: 'Alguns, mais ainda. Mas eles cantavam.' },
        { speaker: 'you', text: 'Leur ____ les a aidés.', answer: 'foi', wrong: ['fois', 'foin', 'folie'], pt: 'A fé deles os ajudou.' },
        { speaker: 'them', text: 'La foi, et les chansons. Et à la fin, le retour.', pt: 'A fé e as músicas. E no fim, a volta.' },
        { speaker: 'you', text: "Je l'ai lu. Ils ont ____ un village en 1758.", answer: 'établi', wrong: ['établissent', 'établit', 'établir'], pt: 'Eu li. Eles fundaram uma vila em 1758.' },
        { speaker: 'them', text: "Ici même, au bord de l'eau. Pauvres, mais ensemble.", pt: 'Aqui mesmo, na beira da água. Pobres, mas juntos.' },
        { speaker: 'you', text: 'Ces ____ sont très profondes.', answer: 'racines', wrong: ['racine', 'rames', 'rangs'], pt: 'Estas raízes são muito profundas.' },
        { speaker: 'them', text: "Comme celles d'un vieil arbre. Et vous, votre famille ?", pt: 'Como as de uma árvore velha. E a sua família?' },
        { speaker: 'you', text: 'Mes enfants sont ma ____.', answer: 'fierté', wrong: ['fiertés', 'fièvre', 'fille'], pt: 'Os meus filhos são o meu orgulho.' },
        { speaker: 'them', text: "Alors racontez-leur cette histoire. C'est ça, vivre.", pt: 'Então conte esta história a eles. Viver é isso.' },
        { speaker: 'you', text: 'Bien sûr. On ____ ces chansons aux enfants.', answer: 'transmet', wrong: ['transmettons', 'transmettez', 'transmettions'], pt: 'Claro. A gente transmite estas músicas às crianças.' },
        { speaker: 'them', text: 'Tenez, un morceau de tissu. Cousez votre nom !', pt: 'Tome, um pedaço de tecido. Costure o seu nome!' },
      ],
    },
    {
      scene: "C'est le 15 août : tout le village sort avec des casseroles, et Tante Évangéline te donne un drapeau.",
      scenePt: 'É 15 de agosto: a vila inteira sai com panelas, e a Tia Évangéline dá uma bandeira a você.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Vite, une casserole ! Vous savez pourquoi on fait tout ce bruit ?', pt: 'Rápido, uma panela! Sabe por que a gente faz todo este barulho?' },
        { speaker: 'you', text: "Une vieille ____ veut qu'on fasse du bruit.", answer: 'coutume', wrong: ['coutumes', 'costume', 'couverture'], pt: 'Um velho costume manda fazer barulho.' },
        { speaker: 'them', text: "Pour dire au monde qu'on est encore là !", pt: 'Para dizer ao mundo que a gente ainda está aqui!' },
        { speaker: 'you', text: 'Il faut ____ ça !', answer: 'célébrer', wrong: ['célébrons', 'célébrez', 'célébrions'], pt: 'É preciso comemorar isso!' },
        { speaker: 'them', text: 'Écoutez, voilà les musiciens !', pt: 'Escute, aí vêm os músicos!' },
        { speaker: 'you', text: "J'adore ! L'____ fait danser tout le monde.", answer: 'accordéon', wrong: ['accordéons', 'action', 'accent'], pt: 'Adoro! A sanfona faz todo mundo dançar.' },
        { speaker: 'them', text: 'Même moi ! Et ma petite-fille, vous la voyez ?', pt: 'Até eu! E a minha neta, está vendo?' },
        { speaker: 'you', text: 'Oui ! Elle porte ____ le drapeau.', answer: 'fièrement', wrong: ['à peine', 'récemment', 'ailleurs'], pt: 'Estou! Ela carrega a bandeira com orgulho.' },
        { speaker: 'them', text: 'Elle a six ans et une voix de capitaine.', pt: 'Ela tem seis anos e uma voz de capitão.' },
        { speaker: 'you', text: 'Ton fils a trente ans ? Ça ne nous ____ pas !', answer: 'rajeunit', wrong: ['vieillit', 'rejoint', 'ralentit'], pt: 'O seu filho tem trinta anos? Estamos ficando velhos!' },
        { speaker: 'them', text: 'Parlez pour vous ! Et après la rue, vous venez ?', pt: 'Fale por você! E depois da rua, você vem?' },
        { speaker: 'you', text: 'Bien sûr. On danse dans la ____ ce soir.', answer: 'grange', wrong: ['granges', 'graine', 'granit'], pt: 'Claro. A gente dança no celeiro hoje à noite.' },
        { speaker: 'them', text: 'Avec ce genou ? On verra. Tenez, une huître !', pt: 'Com este joelho? Veremos. Tome, uma ostra!' },
        { speaker: 'you', text: "Oh ! J'ai trouvé une perle dans l'____ !", answer: 'huître', wrong: ['huîtres', 'huile', 'humidité'], pt: 'Ah! Encontrei uma pérola na ostra!' },
        { speaker: 'them', text: "Gardez-la. C'est l'Acadie qui vous remercie.", pt: 'Fique com ela. É a Acádia que agradece.' },
        { speaker: 'you', text: 'Merci à tous. La fête ____ tout le village.', answer: 'réunit', wrong: ['réunissions', 'réunissent', 'réuni'], pt: 'Obrigado a todos. A festa reúne a vila inteira.' },
        { speaker: 'them', text: 'Et un Brésilien ! Allez, faites du bruit !', pt: 'E um brasileiro! Vamos, faça barulho!' },
      ],
    },
  ],
}
