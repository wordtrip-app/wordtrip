import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 56: Luxembourg. Banks, taxes, contracts and money talk.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:06'].boss

export const phase56: Phase = {
  id: 'fr:b2:06',
  number: 56,
  cefr: 'B2',
  city: 'Luxemburgo',
  region: 'Luxemburgo',
  arrival: 'O ônibus daqui é de graça, e o micro-ônibus fica com um pouco de ciúme. Homens de terno atravessam a ponte falando três línguas na mesma frase. No banco da praça, uma senhora conta moedas e sorri.',
  senses: [
    s('placer', 'verb', {
      definition: "mettre à un endroit ; aussi, confier son argent pour qu'il grandisse",
      definitionPt: 'pôr num lugar; também, confiar o dinheiro para que cresça',
      translationPt: 'colocar, investir', english: 'to place, to invest', topics: ['actions', 'money'],
      examples: [
        x('Elle ____ ses économies à deux pour cent.', 'place', 'Ela investe as economias a dois por cento.'),
        x('On nous a ____ près des toilettes.', 'placés', 'Colocaram a gente perto do banheiro.', 'pc'),
        x('Où ____ cet argent ?', 'placer', 'Onde investir este dinheiro?', 'inf'),
      ],
      explanation: {
        lead: '**Je place**, **nous plaçons**: o cedilha protege o som "s".',
        blocks: [
          block('Protege o "s"', 'Como em **commencer**.', [
            ['nous pla**ç**ons, nous commen**ç**ons', 'colocamos, começamos'],
          ]),
        ],
      },
    }),
    s('virer', 'verb', {
      definition: "envoyer de l'argent d'un compte à un autre ; aussi, renvoyer quelqu'un (familier)",
      definitionPt: 'mandar dinheiro de uma conta para outra; também, demitir alguém (informal)',
      translationPt: 'transferir, demitir', english: 'to transfer, to fire', topics: ['money', 'work'],
      examples: [
        x('Je te ____ cent euros ce soir.', 'vire', 'Transfiro cem euros para você hoje à noite.'),
        x("Il s'est fait ____ un lundi.", 'virer', 'Ele foi demitido numa segunda.', 'pc'),
        x('Le client a ____ la somme.', 'viré', 'O cliente transferiu a quantia.', 'pc'),
      ],
      explanation: {
        lead: 'Dinheiro ou empregado: os dois saem voando.',
        blocks: [
          block('O Pix deles', 'Demora mais.', [
            ['un **virement**', 'uma transferência'],
          ]),
        ],
      },
    }),
    s('épargne', 'noun', {
      definition: 'argent mis de côté',
      definitionPt: 'dinheiro guardado',
      translationPt: 'poupança', english: 'savings', gender: 'f', topics: ['money'],
      examples: [
        x('Mon ____ tient dans une boîte à biscuits.', 'épargne', 'A minha poupança cabe numa lata de biscoitos.'),
        x("Un compte d'____ pour les enfants.", 'épargne', 'Uma conta poupança para as crianças.'),
        x("L'____ des Français dort à la banque.", 'épargne', 'A poupança dos franceses dorme no banco.'),
      ],
      explanation: {
        lead: 'O verbo **épargner** também é poupar alguém de algo.',
        blocks: [
          block('Me poupe', 'Com ou sem dinheiro.', [
            ['**épargne**-moi les détails', 'poupe-me dos detalhes'],
          ]),
        ],
      },
    }),
    s('banquier', 'noun', {
      definition: "personne qui travaille avec l'argent des autres",
      definitionPt: 'pessoa que trabalha com o dinheiro dos outros',
      translationPt: 'banqueiro', english: 'banker', gender: 'm', topics: ['work', 'money'],
      examples: [
        x('Mon ____ ne rit jamais.', 'banquier', 'O meu banqueiro nunca ri.'),
        x('La ____ demande trois documents.', 'banquière', 'A banqueira pede três documentos.'),
        x('Les ____ déjeunent en vingt minutes.', 'banquiers', 'Os banqueiros almoçam em vinte minutos.'),
      ],
      explanation: {
        lead: 'Na França, o gerente da sua conta também é **mon banquier**.',
        blocks: [
          block('Onde', 'A loja do dinheiro.', [
            ['aller à la **banque**', 'ir ao banco'],
          ]),
        ],
      },
    }),
    s('bourse', 'noun', {
      definition: "marché où l'on achète des parts d'entreprises ; aussi, aide pour étudier",
      definitionPt: 'mercado onde se compram partes de empresas; também, ajuda para estudar',
      translationPt: 'bolsa', english: 'stock exchange, grant', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ a chuté ce matin.', 'bourse', 'A bolsa caiu esta manhã.', 'pc'),
        x('Elle a obtenu une ____ pour étudier ici.', 'bourse', 'Ela conseguiu uma bolsa para estudar aqui.', 'pc'),
        x("Il joue en ____ avec l'argent de sa femme.", 'bourse', 'Ele joga na bolsa com o dinheiro da mulher.'),
      ],
      explanation: {
        lead: 'Bolsa de valores ou de estudos. A de levar no ombro é **un sac**.',
        blocks: [
          block('No ombro', 'Não confunda.', [
            ['un **sac** à main', 'uma bolsa'],
          ]),
        ],
      },
    }),
    s('finance', 'noun', {
      definition: "monde de l'argent et des banques",
      definitionPt: 'mundo do dinheiro e dos bancos',
      translationPt: 'finança, finanças', english: 'finance', gender: 'f', topics: ['money', 'work'],
      examples: [
        x('Il travaille dans la ____.', 'finance', 'Ele trabalha em finanças.'),
        x('Mes ____ sont dans le rouge.', 'finances', 'As minhas finanças estão no vermelho.'),
        x('Le ministre des ____ a perdu son portefeuille.', 'Finances', 'O ministro das Finanças perdeu a carteira.', 'pc'),
      ],
      explanation: {
        lead: 'No plural, são as suas contas: **mes finances**.',
        blocks: [
          block('O verbo', 'Pagar o projeto.', [
            ['**financer** un projet', 'financiar um projeto'],
          ]),
        ],
      },
    }),
    s('fiscal', 'adjective', {
      definition: 'qui concerne les impôts',
      definitionPt: 'que diz respeito aos impostos',
      translationPt: 'fiscal', english: 'tax', topics: ['money', 'descriptions'],
      examples: [
        x("L'année ____ se termine, au secours !", 'fiscale', 'O ano fiscal está terminando, socorro!'),
        x('Un avantage ____ pour les vélos.', 'fiscal', 'Uma vantagem fiscal para bicicletas.'),
        x('Les contrôles ____ commencent en mai.', 'fiscaux', 'As fiscalizações da receita começam em maio.'),
      ],
      explanation: {
        lead: 'Plural **fiscaux**. A receita federal deles é **le fisc**.',
        blocks: [
          block('A receita', 'Quatro letras que assustam.', [
            ['le **fisc**', 'o fisco, a Receita'],
          ]),
        ],
      },
    }),
    s('taxe', 'noun', {
      definition: "argent payé à l'État sur un achat",
      definitionPt: 'dinheiro pago ao Estado sobre uma compra',
      translationPt: 'taxa, imposto', english: 'tax', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ est comprise dans le prix.', 'taxe', 'A taxa está incluída no preço.'),
        x('Une ____ sur le chocolat ? Révolution !', 'taxe', 'Um imposto sobre o chocolate? Revolução!'),
        x("Acheter hors ____ à l'aéroport.", 'taxes', 'Comprar sem impostos no aeroporto.'),
      ],
      explanation: {
        lead: 'No recibo: **HT** (hors taxes) e **TTC** (toutes taxes comprises).',
        blocks: [
          block('No recibo', 'O preço final.', [
            ['toutes **taxes** comprises', 'todos os impostos incluídos'],
          ]),
        ],
      },
    }),
    s('fraude', 'noun', {
      definition: "tromperie pour gagner de l'argent ou éviter de payer",
      definitionPt: 'engano para ganhar dinheiro ou evitar pagar',
      translationPt: 'fraude', english: 'fraud', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ a duré dix ans.', 'fraude', 'A fraude durou dez anos.', 'pc'),
        x('Impossible, la ____ : le bus est gratuit !', 'fraude', 'Fraude é impossível: o ônibus é de graça!'),
        x('La police cherche des ____ à la carte.', 'fraudes', 'A polícia procura fraudes de cartão.'),
      ],
      explanation: {
        lead: 'Quem viaja sem bilhete é **un fraudeur**. Aqui a profissão acabou.',
        blocks: [
          block('Escondido', 'O advérbio.', [
            ['entrer en **fraude**', 'entrar clandestinamente'],
          ]),
        ],
      },
    }),
    s('comptable', 'noun', {
      definition: "personne qui note l'argent qui entre et qui sort",
      definitionPt: 'pessoa que anota o dinheiro que entra e que sai',
      translationPt: 'contador', english: 'accountant', gender: 'm', topics: ['work', 'money'],
      examples: [
        x('Le ____ a trouvé une erreur de deux centimes.', 'comptable', 'O contador achou um erro de dois centavos.', 'pc'),
        x("Ma ____ m'appelle quand j'achète trop.", 'comptable', 'A minha contadora me liga quando compro demais.'),
        x('Les ____ adorent le mois de mars.', 'comptables', 'Os contadores adoram o mês de março.'),
      ],
      explanation: {
        lead: 'De **compter**: o "p" não se ouve, "kõ-tábl".',
        blocks: [
          block('Sem "p" no som', 'A família toda.', [
            ["**compter** jusqu'à dix", 'contar até dez'],
          ]),
        ],
      },
    }),
    s('bénéfice', 'noun', {
      definition: 'argent gagné après avoir tout payé ; aussi, avantage',
      definitionPt: 'dinheiro ganho depois de pagar tudo; também, vantagem',
      translationPt: 'lucro, benefício', english: 'profit', gender: 'm', topics: ['money', 'work'],
      antonym: ['perte', 'prejuízo'],
      examples: [
        x('Le ____ a doublé cette année.', 'bénéfice', 'O lucro dobrou este ano.', 'pc'),
        x('Ils partagent les ____ entre eux.', 'bénéfices', 'Eles dividem os lucros entre si.'),
        x('Un concert au ____ des orphelins.', 'bénéfice', 'Um concerto em benefício dos órfãos.'),
      ],
      explanation: {
        lead: 'Falso amigo pela metade: numa empresa, é o lucro.',
        blocks: [
          block('Lucro', 'A conta simples.', [
            ['faire du **bénéfice**', 'ter lucro'],
          ]),
        ],
      },
    }),
    s('perte', 'noun', {
      definition: 'fait de perdre',
      definitionPt: 'fato de perder',
      translationPt: 'perda, prejuízo', english: 'loss', gender: 'f', topics: ['money', 'feelings'],
      antonym: ['bénéfice', 'lucro'],
      examples: [
        x('Quelle ____ de temps, cette file !', 'perte', 'Que perda de tempo, esta fila!'),
        x("L'entreprise annonce des ____.", 'pertes', 'A empresa anuncia prejuízos.'),
        x("La ____ de sa bague l'a rendu triste.", 'perte', 'A perda do anel o deixou triste.', 'pc'),
      ],
      explanation: {
        lead: '**À perte de vue**: até onde a vista alcança.',
        blocks: [
          block('Horizonte', 'Sem prejuízo nenhum.', [
            ['des champs à **perte** de vue', 'campos a perder de vista'],
          ]),
        ],
      },
    }),
    s('pourcentage', 'noun', {
      definition: 'part calculée sur cent',
      definitionPt: 'parte calculada sobre cem',
      translationPt: 'porcentagem', english: 'percentage', gender: 'm', topics: ['money'],
      examples: [
        x('Quel ____ prend la banque ?', 'pourcentage', 'Que porcentagem o banco fica?'),
        x('Un petit ____ des clients sourit.', 'pourcentage', 'Uma pequena porcentagem dos clientes sorri.'),
        x('Les ____ me donnent mal à la tête.', 'pourcentages', 'As porcentagens me dão dor de cabeça.'),
      ],
      explanation: {
        lead: '**Pour cent** + **-age**: masculino em francês. O sinal lê-se **pour cent**.',
        blocks: [
          block('O sinal %', 'Leia em voz alta.', [
            ['dix **pour cent**', 'dez por cento'],
          ]),
        ],
      },
    }),
    s('taux', 'noun', {
      definition: 'chiffre qui mesure une part, par exemple ce que coûte un prêt',
      definitionPt: 'número que mede uma parte, por exemplo o custo de um empréstimo',
      translationPt: 'taxa (índice)', english: 'rate', gender: 'm', topics: ['money'],
      examples: [
        x('Le ____ monte, mon courage descend.', 'taux', 'A taxa sobe, a minha coragem desce.'),
        x("Ils ont baissé leurs ____ d'un quart de point.", 'taux', 'Eles baixaram as taxas em um quarto de ponto.', 'pc'),
        x('Mon ____ de sucre est parfait, dit le médecin.', 'taux', 'A minha taxa de açúcar está perfeita, diz o médico.'),
      ],
      explanation: {
        lead: 'Soa "tô", igual a **tôt**, cedo. **La taxe** é imposto; **le taux**, índice.',
        blocks: [
          block('Câmbio', 'Na viagem.', [
            ['le **taux** de change', 'a taxa de câmbio'],
          ]),
        ],
      },
    }),
    s('capital', 'noun', {
      definition: "argent d'une entreprise ou d'une personne",
      definitionPt: 'dinheiro de uma empresa ou de uma pessoa',
      translationPt: 'capital (dinheiro)', english: 'capital', gender: 'm', topics: ['money', 'work'],
      examples: [
        x('Mon ____ : douze euros et un bus jaune.', 'capital', 'O meu capital: doze euros e um ônibus amarelo.'),
        x('Il investit tout son ____ dans la bière.', 'capital', 'Ele investe todo o capital em cerveja.'),
        x('Des ____ étrangers arrivent chaque jour.', 'capitaux', 'Capitais estrangeiros chegam todos os dias.'),
      ],
      explanation: {
        lead: 'A cidade é **la capitale**, com "-e". O dinheiro, **le capital**.',
        blocks: [
          block('Cidade ou dinheiro', 'Uma letra.', [
            ['la **capitale** du pays', 'a capital do país'],
          ]),
        ],
      },
    }),
    s('lingot', 'noun', {
      definition: 'bloc de métal précieux',
      definitionPt: 'bloco de metal precioso',
      translationPt: 'lingote, barra de ouro', english: 'ingot', gender: 'm', topics: ['money'],
      examples: [
        x('Un ____ pèse un kilo et brille beaucoup.', 'lingot', 'Um lingote pesa um quilo e brilha muito.'),
        x('Elle cache un ____ sous son lit.', 'lingot', 'Ela esconde uma barra de ouro debaixo da cama.'),
        x('Les ____ sont au troisième sous-sol.', 'lingots', 'Os lingotes estão no terceiro subsolo.'),
      ],
      explanation: {
        lead: 'No supermercado, **un lingot** também é um tipo de feijão branco!',
        blocks: [
          block('Na forma', 'Ouro ou bolo.', [
            ["un **lingot** d'or", 'uma barra de ouro'],
          ]),
        ],
      },
    }),
    s('confidentiel', 'adjective', {
      definition: 'qui doit rester secret',
      definitionPt: 'que deve ficar em segredo',
      translationPt: 'confidencial', english: 'confidential', topics: ['communication', 'descriptions'],
      examples: [
        x('Ce dossier est ____.', 'confidentiel', 'Este dossiê é confidencial.'),
        x("Une réunion ____ dans l'ascenseur.", 'confidentielle', 'Uma reunião confidencial no elevador.'),
        x('Des chiffres ____ sur une serviette en papier.', 'confidentiels', 'Números confidenciais num guardanapo de papel.'),
      ],
      explanation: {
        lead: '"-tiel" soa "ssiel": como em **essentiel**.',
        blocks: [
          block('Segredinho', 'O substantivo.', [
            ['faire une **confidence**', 'contar um segredo'],
          ]),
        ],
      },
    }),
    s('complexe', 'adjective', {
      definition: "difficile à comprendre parce qu'il y a beaucoup de parties",
      definitionPt: 'difícil de entender porque há muitas partes',
      translationPt: 'complexo', english: 'complex', topics: ['descriptions'],
      antonym: ['simple', 'simples'],
      examples: [
        x('La loi est ____, le café aussi.', 'complexe', 'A lei é complexa, o café também.'),
        x('Des calculs ____ pour rien.', 'complexes', 'Cálculos complexos para nada.'),
        x('Le sujet est plus ____ que prévu.', 'complexe', 'O assunto é mais complexo do que o previsto.'),
      ],
      explanation: {
        lead: 'Como nome: **avoir un complexe**, ter um complexo.',
        blocks: [
          block('Sem vergonha', 'Quem não liga.', [
            ['être sans **complexe**', 'ser desinibido'],
          ]),
        ],
      },
    }),
    s('européen', 'adjective', {
      definition: "de l'Europe",
      definitionPt: 'da Europa',
      translationPt: 'europeu', english: 'European', topics: ['places', 'people'],
      examples: [
        x('La cour ____ est à deux rues.', 'européenne', 'A corte europeia fica a duas ruas.'),
        x('Un passeport ____, quel rêve !', 'européen', 'Um passaporte europeu, que sonho!'),
        x('Les pays ____ votent demain.', 'européens', 'Os países europeus votam amanhã.'),
      ],
      explanation: {
        lead: '"-éen", "-éenne": "ö-rô-pê-ẽ", "ö-rô-pê-en".',
        blocks: [
          block('Outro igual', 'Do Mediterrâneo.', [
            ['méditerran**éen**, corn**éen**', 'mediterrâneo, coreano'],
          ]),
        ],
      },
    }),
    s('fonctionnaire', 'noun', {
      definition: "personne qui travaille pour l'État",
      definitionPt: 'pessoa que trabalha para o Estado',
      translationPt: 'funcionário público', english: 'civil servant', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ tamponne sans lire.', 'fonctionnaire', 'O funcionário carimba sem ler.'),
        x('Des ____ parlent quatre langues à midi.', 'fonctionnaires', 'Funcionários falam quatro línguas no almoço.'),
        x('Elle est ____ depuis vingt ans.', 'fonctionnaire', 'Ela é funcionária pública há vinte anos.'),
      ],
      explanation: {
        lead: 'Só do Estado! O da empresa é **un employé**.',
        blocks: [
          block('Na empresa', 'O outro.', [
            ['un **employé** de banque', 'um funcionário de banco'],
          ]),
        ],
      },
    }),
    s('règlement', 'noun', {
      definition: 'ensemble de règles ; aussi, paiement',
      definitionPt: 'conjunto de regras; também, pagamento',
      translationPt: 'regulamento, pagamento', english: 'regulations, payment', gender: 'm', topics: ['communication', 'money'],
      examples: [
        x('Le ____ interdit les chiens et les chapeaux.', 'règlement', 'O regulamento proíbe cães e chapéus.'),
        x("Votre ____ n'est pas arrivé.", 'règlement', 'O seu pagamento não chegou.', 'pc'),
        x('Il connaît tous les ____ par cœur.', 'règlements', 'Ele sabe todos os regulamentos de cor.'),
      ],
      explanation: {
        lead: 'De **régler**, pagar e resolver. Com grave: **règle**, **règlement**.',
        blocks: [
          block('De faroeste', 'Fora do banco.', [
            ['un **règlement** de comptes', 'um acerto de contas'],
          ]),
        ],
      },
    }),
    s('clause', 'noun', {
      definition: "partie d'un contrat",
      definitionPt: 'parte de um contrato',
      translationPt: 'cláusula', english: 'clause', gender: 'f', topics: ['work', 'communication'],
      examples: [
        x('La ____ quatorze est écrite en tout petit.', 'clause', 'A cláusula catorze está escrita bem miudinha.'),
        x('On a ajouté une ____ sur les chats.', 'clause', 'Acrescentamos uma cláusula sobre os gatos.', 'pc'),
        x('Trois ____ bizarres, à la page neuf.', 'clauses', 'Três cláusulas estranhas, na página nove.'),
      ],
      explanation: {
        lead: 'Letrinhas miúdas: **les petites lignes**.',
        blocks: [
          block('Leia sempre', 'Embaixo da página.', [
            ['les petites **lignes** du contrat', 'as letrinhas do contrato'],
          ]),
        ],
      },
    }),
    s('signature', 'noun', {
      definition: "nom écrit à la main au bas d'un document",
      definitionPt: 'nome escrito à mão no fim de um documento',
      translationPt: 'assinatura', english: 'signature', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('Votre ____ ressemble à une mouche écrasée.', 'signature', 'A sua assinatura parece uma mosca esmagada.'),
        x('Il manque une ____, page six.', 'signature', 'Falta uma assinatura, página seis.'),
        x("Deux ____ et c'est à vous.", 'signatures', 'Duas assinaturas e é seu.'),
      ],
      explanation: {
        lead: 'O "gn" soa "nh": "si-nha-tür". Assinatura de revista é **un abonnement**.',
        blocks: [
          block('De revista', 'A outra assinatura.', [
            ['un **abonnement** au journal', 'uma assinatura do jornal'],
          ]),
        ],
      },
    }),
    s('notaire', 'noun', {
      definition: 'juriste qui rend les ventes de maisons officielles',
      definitionPt: 'jurista que torna oficiais as vendas de casas',
      translationPt: 'tabelião', english: 'notary', gender: 'm', topics: ['work', 'home'],
      examples: [
        x('Le ____ lit tout à voix haute.', 'notaire', 'O tabelião lê tudo em voz alta.'),
        x('On signe chez le ____ mardi.', 'notaire', 'Assinamos no cartório na terça.'),
        x('Des ____ de père en fils.', 'notaires', 'Tabeliães de pai para filho.'),
      ],
      explanation: {
        lead: 'É chamado de **Maître**, como o advogado. Comprar casa sem ele? Impossível.',
        blocks: [
          block('O título', 'Igual para advogado.', [
            ['bonjour, **Maître**', 'bom dia, doutor'],
          ]),
        ],
      },
    }),
    s('légal', 'adjective', {
      definition: 'permis par la loi',
      definitionPt: 'permitido pela lei',
      translationPt: 'legal (pela lei)', english: 'legal', topics: ['communication', 'descriptions'],
      antonym: ['illégal', 'ilegal'],
      examples: [
        x("C'est ____, mais ce n'est pas joli.", 'légal', 'É legal, mas não é bonito.'),
        x("L'heure ____ est affichée à la gare.", 'légale', 'A hora oficial está exposta na estação.'),
        x('Tous les moyens ____ sont bons.', 'légaux', 'Todos os meios legais são válidos.'),
      ],
      explanation: {
        lead: 'Só da lei! "Que legal!" é **c\'est cool !** ou **c\'est chouette !**',
        blocks: [
          block('Que legal!', 'O nosso legal.', [
            ["c'est **chouette** !", 'que legal!'],
          ]),
        ],
      },
    }),
    s('illégal', 'adjective', {
      definition: 'interdit par la loi',
      definitionPt: 'proibido pela lei',
      translationPt: 'ilegal', english: 'illegal', topics: ['communication', 'descriptions'],
      antonym: ['légal', 'legal'],
      examples: [
        x("C'est ____, même un dimanche.", 'illégal', 'É ilegal, até no domingo.'),
        x("Une taxe ____, dit l'avocat.", 'illégale', 'Uma taxa ilegal, diz o advogado.'),
        x('Des paris ____ derrière le garage.', 'illégaux', 'Apostas ilegais atrás da garagem.'),
      ],
      explanation: {
        lead: '**il-** diante de "l" quer dizer "não": **illisible**, ilegível.',
        blocks: [
          block('Il- + l', 'Letra de médico.', [
            ['une écriture **illisible**', 'uma letra ilegível'],
          ]),
        ],
      },
    }),
    s('grand-duc', 'noun', {
      definition: 'prince qui dirige le Luxembourg',
      definitionPt: 'príncipe que governa Luxemburgo',
      translationPt: 'grão-duque', english: 'grand duke', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ salue du balcon.', 'grand-duc', 'O grão-duque acena da sacada.'),
        x('On a croisé le ____ au marché !', 'grand-duc', 'Cruzamos com o grão-duque na feira!', 'pc'),
        x('Six ____ depuis 1890.', 'grands-ducs', 'Seis grão-duques desde 1890.'),
      ],
      explanation: {
        lead: 'O "c" se ouve: "grã-dük". É o último grão-ducado do mundo.',
        blocks: [
          block('O país', 'O último de todos.', [
            ['un grand-**duché**', 'um grão-ducado'],
          ]),
        ],
      },
    }),
    s('polyglotte', 'adjective', {
      definition: 'qui parle plusieurs langues',
      definitionPt: 'que fala várias línguas',
      translationPt: 'poliglota', english: 'multilingual', topics: ['communication', 'people'],
      examples: [
        x('Tout le pays est ____.', 'polyglotte', 'O país inteiro é poliglota.'),
        x('Une caissière ____ me rend la monnaie.', 'polyglotte', 'Uma caixa poliglota me dá o troco.'),
        x('Des enfants ____ dès cinq ans.', 'polyglottes', 'Crianças poliglotas desde os cinco anos.'),
      ],
      explanation: {
        lead: 'Aqui se fala luxemburguês, francês e alemão, no mesmo almoço.',
        blocks: [
          block('Uma língua só', 'Os de sempre.', [
            ['bil**ingue**, tril**ingue**', 'bilíngue, trilíngue'],
          ]),
        ],
      },
    }),
    s('discret', 'adjective', {
      definition: "qui n'attire pas l'attention et garde les secrets",
      definitionPt: 'que não chama atenção e guarda segredos',
      translationPt: 'discreto', english: 'discreet', topics: ['people', 'descriptions'],
      examples: [
        x('Soyez ____, le comptable écoute.', 'discret', 'Seja discreto, o contador está ouvindo.', 'i'),
        x('Une porte ____, sans nom ni numéro.', 'discrète', 'Uma porta discreta, sem nome nem número.'),
        x('Des clients riches et ____.', 'discrets', 'Clientes ricos e discretos.'),
      ],
      explanation: {
        lead: 'Feminino **discrète**, com acento grave.',
        blocks: [
          block('O nome', 'Virtude local.', [
            ['la **discrétion**', 'a discrição'],
          ]),
        ],
      },
    }),
    s('rentable', 'adjective', {
      definition: "qui rapporte plus qu'il ne coûte",
      definitionPt: 'que rende mais do que custa',
      translationPt: 'rentável, lucrativo', english: 'profitable', topics: ['money', 'descriptions'],
      examples: [
        x("Vendre des glaces ici, c'est ____ ?", 'rentable', 'Vender sorvete aqui é rentável?'),
        x('Une affaire enfin ____.', 'rentable', 'Um negócio finalmente rentável.'),
        x('Les lignes de bus ne sont pas ____.', 'rentables', 'As linhas de ônibus não são rentáveis.'),
      ],
      explanation: {
        lead: 'De **rente**, renda. Rápido? **Rentabiliser** é fazer valer o que custou.',
        blocks: [
          block('Vale a pena', 'Sem planilha.', [
            ['ça **rapporte** ?', 'isso dá dinheiro?'],
          ]),
        ],
      },
    }),
    s('solvable', 'adjective', {
      definition: 'qui a de quoi payer ses dettes',
      definitionPt: 'que tem com que pagar as dívidas',
      translationPt: 'solvente, com crédito', english: 'creditworthy', topics: ['money', 'descriptions'],
      examples: [
        x('Êtes-vous ____, monsieur ?', 'solvable', 'O senhor tem como pagar?'),
        x('Une cliente ____ et souriante.', 'solvable', 'Uma cliente solvente e sorridente.'),
        x('Peu de poètes sont ____.', 'solvables', 'Poucos poetas são solventes.'),
      ],
      explanation: {
        lead: 'Nada a ver com solvente de tinta, que é **un solvant**.',
        blocks: [
          block('De tinta', 'Uma letra.', [
            ['un **solvant**', 'um solvente (de tinta)'],
          ]),
        ],
      },
    }),
    s('montant', 'noun', {
      definition: 'total à payer ou à recevoir',
      definitionPt: 'total a pagar ou a receber',
      translationPt: 'valor, quantia', english: 'amount', gender: 'm', topics: ['money'],
      examples: [
        x('Le ____ est affiché en bas.', 'montant', 'O valor está mostrado embaixo.'),
        x('Quel ____ voulez-vous retirer ?', 'montant', 'Que valor o senhor quer sacar?'),
        x('Les ____ ne correspondent pas.', 'montants', 'Os valores não batem.'),
      ],
      explanation: {
        lead: "De **monter**: aonde a conta sobe. Em cheque: **un chèque d'un montant de…**",
        blocks: [
          block('Subir', 'O verbo dentro.', [
            ['la note **monte** vite', 'a conta sobe rápido'],
          ]),
        ],
      },
    }),
    s('somme', 'noun', {
      definition: "quantité d'argent ; aussi, résultat d'une addition",
      definitionPt: 'quantidade de dinheiro; também, resultado de uma adição',
      translationPt: 'quantia, soma', english: 'sum', gender: 'f', topics: ['money'],
      examples: [
        x('Une ____ énorme pour un petit studio.', 'somme', 'Uma quantia enorme para uma quitinete.'),
        x('La ____ de deux et deux fait quatre.', 'somme', 'A soma de dois e dois dá quatro.'),
        x('Il dépense des ____ folles en chapeaux.', 'sommes', 'Ele gasta quantias loucas em chapéus.'),
      ],
      explanation: {
        lead: 'Masculino, **un somme** é uma soneca!',
        blocks: [
          block('Soneca', 'O artigo muda tudo.', [
            ['faire un petit **somme**', 'tirar uma soneca'],
          ]),
        ],
      },
    }),
    s('versement', 'noun', {
      definition: "fait de donner ou de mettre de l'argent sur un compte",
      definitionPt: 'ato de dar ou pôr dinheiro numa conta',
      translationPt: 'depósito, parcela', english: 'payment, deposit', gender: 'm', topics: ['money'],
      examples: [
        x('Payez en trois ____.', 'versements', 'Pague em três parcelas.', 'i'),
        x('Le premier ____ est toujours joyeux.', 'versement', 'A primeira parcela é sempre alegre.'),
        x('Un ____ de cent euros par mois.', 'versement', 'Um depósito de cem euros por mês.'),
      ],
      explanation: {
        lead: 'De **verser**: dinheiro ou chá, tudo se **verse**.',
        blocks: [
          block('Verter', 'Lembra do chá de hortelã?', [
            ['**verser** le thé', 'servir o chá'],
          ]),
        ],
      },
    }),
    s('hausse', 'noun', {
      definition: 'fait de monter (prix, température)',
      definitionPt: 'fato de subir (preço, temperatura)',
      translationPt: 'alta, aumento', english: 'rise', gender: 'f', topics: ['money'],
      antonym: ['baisse', 'queda'],
      examples: [
        x('Une ____ des loyers, encore !', 'hausse', 'Mais uma alta dos aluguéis!'),
        x('La bourse est en ____.', 'hausse', 'A bolsa está em alta.'),
        x('Après trois ____, il a déménagé.', 'hausses', 'Depois de três aumentos, ele se mudou.', 'pc'),
      ],
      explanation: {
        lead: 'De **haut**, com "h" aspirado: **la hausse**.',
        blocks: [
          block('Dar de ombros', 'O verbo **hausser**.', [
            ['**hausser** les épaules', 'dar de ombros'],
          ]),
        ],
      },
    }),
    s('baisse', 'noun', {
      definition: 'fait de descendre (prix, température)',
      definitionPt: 'fato de descer (preço, temperatura)',
      translationPt: 'queda, baixa', english: 'drop', gender: 'f', topics: ['money'],
      antonym: ['hausse', 'alta'],
      examples: [
        x('La ____ des prix attire la foule.', 'baisse', 'A queda dos preços atrai a multidão.'),
        x('Mon moral est en ____.', 'baisse', 'O meu ânimo está em baixa.'),
        x('Quelques ____ en janvier, pendant les soldes.', 'baisses', 'Algumas quedas em janeiro, durante as liquidações.'),
      ],
      explanation: {
        lead: '**En hausse**, **en baisse**: o par do jornal econômico.',
        blocks: [
          block('O verbo', 'Você já usou em **baisser les bras**.', [
            ['**baisser** le son', 'baixar o som'],
          ]),
        ],
      },
    }),
    s('croissance', 'noun', {
      definition: 'fait de grandir',
      definitionPt: 'fato de crescer',
      translationPt: 'crescimento', english: 'growth', gender: 'f', topics: ['money', 'nature'],
      examples: [
        x('La ____ ralentit, disent les journaux.', 'croissance', 'O crescimento está desacelerando, dizem os jornais.'),
        x('Un ado en pleine ____ vide le frigo.', 'croissance', 'Um adolescente em pleno crescimento esvazia a geladeira.'),
        x('Une ____ de deux pour cent.', 'croissance', 'Um crescimento de dois por cento.'),
      ],
      explanation: {
        lead: 'Da mesma raiz de **croissant**: a lua crescente!',
        blocks: [
          block('A lua no café', 'Crescente.', [
            ['un **croissant** de lune', 'uma lua crescente'],
          ]),
        ],
      },
    }),
    s('facture', 'noun', {
      definition: "papier qui dit ce qu'on doit payer",
      definitionPt: 'papel que diz o que se deve pagar',
      translationPt: 'conta, fatura', english: 'bill', gender: 'f', topics: ['money'],
      examples: [
        x("La ____ d'électricité m'a réveillé.", 'facture', 'A conta de luz me acordou.', 'pc'),
        x("Encore une ____ ! Et pas une lettre d'amour.", 'facture', 'Mais uma conta! E nem uma carta de amor.'),
        x('Il range ses ____ dans le four.', 'factures', 'Ele guarda as contas no forno.'),
      ],
      explanation: {
        lead: "No restaurante é **l'addition**; no hotel, **la note**; o resto, **la facture**.",
        blocks: [
          block('Três contas', 'Cada lugar, um nome.', [
            ["l'**addition**, s'il vous plaît", 'a conta, por favor'],
          ]),
        ],
      },
    }),
    s('guichet', 'noun', {
      definition: "petite fenêtre où l'on parle à un employé",
      definitionPt: 'janelinha onde se fala com um funcionário',
      translationPt: 'guichê', english: 'counter', gender: 'm', topics: ['places', 'money'],
      examples: [
        x('Le ____ ferme à midi pile.', 'guichet', 'O guichê fecha ao meio-dia em ponto.'),
        x('Allez au ____ trois.', 'guichet', 'Vá ao guichê três.', 'i'),
        x('Dix ____, un seul ouvert.', 'guichets', 'Dez guichês, um só aberto.'),
      ],
      explanation: {
        lead: 'A nossa palavra veio daqui, com som e tudo.',
        blocks: [
          block('Lotado', 'No teatro.', [
            ['jouer à **guichets** fermés', 'ter lotação esgotada'],
          ]),
        ],
      },
    }),
    s('blanchiment', 'noun', {
      definition: "fait de cacher l'origine de l'argent sale",
      definitionPt: 'ato de esconder a origem do dinheiro sujo',
      translationPt: 'lavagem (de dinheiro)', english: 'laundering', gender: 'm', topics: ['money'],
      examples: [
        x("Le ____ d'argent est un crime.", 'blanchiment', 'A lavagem de dinheiro é crime.'),
        x('Une laverie accusée de ____, quel humour !', 'blanchiment', 'Uma lavanderia acusada de lavagem de dinheiro, que humor!'),
        x('Elle lutte contre le ____.', 'blanchiment', 'Ela luta contra a lavagem de dinheiro.'),
      ],
      explanation: {
        lead: 'Nós lavamos; eles branqueiam: de **blanc**. No dentista, também.',
        blocks: [
          block('No dentista', 'Este é permitido.', [
            ['le **blanchiment** des dents', 'o clareamento dos dentes'],
          ]),
        ],
      },
    }),
    s('procuration', 'noun', {
      definition: "papier qui permet à quelqu'un d'agir à notre place",
      definitionPt: 'papel que permite a alguém agir em nosso lugar',
      translationPt: 'procuração', english: 'power of attorney', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('Il a une ____ sur mon compte.', 'procuration', 'Ele tem uma procuração para a minha conta.'),
        x('Votez par ____ !', 'procuration', 'Vote por procuração!', 'i'),
        x('Les ____ se font au commissariat.', 'procurations', 'As procurações se fazem na delegacia.'),
      ],
      explanation: {
        lead: 'Na França, vota-se por procuração: um amigo vota por você.',
        blocks: [
          block('Viver pelos outros', 'Sentido figurado.', [
            ['voyager par **procuration**', 'viajar pela viagem dos outros'],
          ]),
        ],
      },
    }),
    s('compter sur', 'expression', {
      definition: "avoir confiance en l'aide de quelqu'un",
      definitionPt: 'ter confiança na ajuda de alguém',
      translationPt: 'contar com', english: 'to count on', topics: ['people', 'communication'],
      examples: [
        x('Tu peux ____ moi.', 'compter sur', 'Você pode contar comigo.', 'inf', { wrong: ['compter avec', 'rêver de', 'penser à'] }),
        x('Puis-je ____ votre discrétion ?', 'compter sur', 'Posso contar com a sua discrição?', 'inf', { wrong: ['compter de', 'parler de', 'payer pour'] }),
        x('On ne peut pas ____ la météo.', 'compter sur', 'Não dá para contar com a previsão do tempo.', 'inf', { wrong: ['compter dans', 'tenir de', 'jouer de'] }),
      ],
      explanation: {
        lead: 'Nós contamos **com**; eles contam **sobre**.',
        blocks: [
          block('Sem "sur"', 'O dos números.', [
            ['**compter** les moutons', 'contar carneirinhos'],
          ]),
        ],
      },
    }),
    s('placement', 'noun', {
      definition: 'façon de faire grandir son argent',
      definitionPt: 'jeito de fazer o dinheiro crescer',
      translationPt: 'investimento, aplicação', english: 'investment', gender: 'm', topics: ['money'],
      examples: [
        x('Le chocolat, voilà un bon ____.', 'placement', 'Chocolate, isso sim é um bom investimento.'),
        x('Ce ____ rapporte trois pour cent.', 'placement', 'Esta aplicação rende três por cento.'),
        x('Méfiez-vous des ____ miracles.', 'placements', 'Desconfie das aplicações milagrosas.', 'i'),
      ],
      explanation: {
        lead: 'De **placer**. Investir numa empresa é também **investir**.',
        blocks: [
          block('Sinônimo', 'Mais sério.', [
            ['un **investissement**', 'um investimento'],
          ]),
        ],
      },
    }),
    s('épargnant', 'noun', {
      definition: "personne qui met de l'argent de côté",
      definitionPt: 'pessoa que guarda dinheiro',
      translationPt: 'poupador', english: 'saver', gender: 'm', topics: ['money', 'people'],
      examples: [
        x('Les petits ____ ont tout perdu.', 'épargnants', 'Os pequenos poupadores perderam tudo.', 'pc'),
        x('Un bon ____ ne prend jamais de taxi.', 'épargnant', 'Um bom poupador nunca pega táxi.'),
        x('La banque aime ses ____.', 'épargnants', 'O banco adora os seus poupadores.'),
      ],
      explanation: {
        lead: '**-ant** faz a pessoa que faz: **habitant**, **étudiant**, **épargnant**.',
        blocks: [
          block('-ant', 'O molde.', [
            ['un **habitant** du pays', 'um habitante do país'],
          ]),
        ],
      },
    }),
    s('multiplier', 'verb', {
      definition: 'faire un calcul comme trois fois quatre ; aussi, augmenter le nombre',
      definitionPt: 'fazer uma conta como três vezes quatro; também, aumentar o número',
      translationPt: 'multiplicar', english: 'to multiply', topics: ['actions', 'money'],
      antonym: ['diviser', 'dividir'],
      examples: [
        x('____ par douze, et pleurez.', 'Multipliez', 'Multiplique por doze, e chore.', 'i'),
        x('Il a ____ ses erreurs.', 'multiplié', 'Ele multiplicou os erros.', 'pc'),
        x('Ça ____ les risques.', 'multiplie', 'Isso multiplica os riscos.'),
      ],
      explanation: {
        lead: 'Em conta: **trois fois quatre**, "três vezes quatro".',
        blocks: [
          block('Tabuada', 'Em voz alta.', [
            ['trois **fois** quatre, douze', 'três vezes quatro, doze'],
          ]),
        ],
      },
    }),
    s('diviser', 'verb', {
      definition: "couper en parts ; aussi, faire que les gens ne soient plus d'accord",
      definitionPt: 'cortar em partes; também, fazer com que as pessoas discordem',
      translationPt: 'dividir', english: 'to divide', topics: ['actions', 'money'],
      antonym: ['multiplier', 'multiplicar'],
      examples: [
        x("On ____ l'addition par quatre ?", 'divise', 'Dividimos a conta por quatro?'),
        x('Ce sujet a ____ la famille.', 'divisé', 'Esse assunto dividiu a família.', 'pc'),
        x('____ pour mieux régner.', 'Diviser', 'Dividir para reinar.', 'inf'),
      ],
      explanation: {
        lead: 'Dividir com alguém, de coração, é **partager**.',
        blocks: [
          block('De coração', 'A pizza ou o quarto.', [
            ['**partager** une pizza', 'dividir uma pizza'],
          ]),
        ],
      },
    }),
    s('responsabilité', 'noun', {
      definition: 'fait de devoir répondre de ses actes',
      definitionPt: 'fato de ter de responder pelos seus atos',
      translationPt: 'responsabilidade', english: 'responsibility', gender: 'f', topics: ['work', 'people'],
      examples: [
        x('Quelle ____, garder ces clés !', 'responsabilité', 'Que responsabilidade, guardar estas chaves!'),
        x('Il fuit ses ____ en vacances.', 'responsabilités', 'Ele foge das responsabilidades nas férias.'),
        x("C'est de la ____ du directeur.", 'responsabilité', 'É responsabilidade do diretor.'),
      ],
      explanation: {
        lead: 'Com "a" no meio: respons**a**bilité. O adjetivo é **responsable**.',
        blocks: [
          block('Quem manda', 'Também é um cargo.', [
            ['je voudrais parler au **responsable**', 'gostaria de falar com o responsável'],
          ]),
        ],
      },
    }),
    s('prévoir', 'verb', {
      definition: "penser à l'avance ; aussi, organiser",
      definitionPt: 'pensar com antecedência; também, organizar',
      translationPt: 'prever, planejar', english: 'to plan, to foresee', topics: ['time', 'actions'],
      examples: [
        x('On ____ une hausse en juin.', 'prévoit', 'Prevê-se uma alta em junho.'),
        x("J'ai tout ____, sauf la pluie.", 'prévu', 'Planejei tudo, menos a chuva.', 'pc'),
        x('Il faut ____ un pull.', 'prévoir', 'É bom levar um suéter.', 'inf'),
      ],
      explanation: {
        lead: '**Pré-** + **voir**. **Comme prévu**: como planejado.',
        blocks: [
          block('Tudo certo', 'Ou quase.', [
            ['comme **prévu**', 'como previsto'],
          ]),
        ],
      },
    }),
    s('retirer', 'verb', {
      definition: "enlever ; aussi, prendre de l'argent au distributeur",
      definitionPt: 'tirar; também, pegar dinheiro no caixa eletrônico',
      translationPt: 'sacar, retirar', english: 'to withdraw', topics: ['money', 'actions'],
      antonym: ['déposer', 'depositar'],
      examples: [
        x('Je ____ vingt euros par semaine.', 'retire', 'Saco vinte euros por semana.'),
        x('____ votre carte, merci.', 'Retirez', 'Retire o seu cartão, obrigado.', 'i'),
        x('Il a ____ sa plainte.', 'retiré', 'Ele retirou a queixa.', 'pc'),
      ],
      explanation: {
        lead: 'No caixa, a tela pede: **retirez votre carte**.',
        blocks: [
          block('O saque', 'O nome.', [
            ['un **retrait** de cent euros', 'um saque de cem euros', 'œ̃ ʁətʁɛ də sɑ̃t‿øʁo'],
          ]),
        ],
      },
    }),
    s('connaissance', 'noun', {
      definition: "ce qu'on sait ; aussi, personne qu'on connaît un peu",
      definitionPt: 'o que se sabe; também, pessoa que se conhece um pouco',
      translationPt: 'conhecimento, conhecido', english: 'knowledge, acquaintance', gender: 'f', topics: ['people', 'communication'],
      examples: [
        x('Ravi de faire votre ____.', 'connaissance', 'Prazer em conhecer o senhor.'),
        x('Une ____ travaille à la banque.', 'connaissance', 'Um conhecido meu trabalha no banco.'),
        x('Ses ____ en vin sont immenses.', 'connaissances', 'Os conhecimentos dele sobre vinho são imensos.'),
      ],
      explanation: {
        lead: 'Sempre feminino, mesmo para um homem.',
        blocks: [
          block('Desmaiar', 'Outro sentido.', [
            ['perdre **connaissance**', 'perder os sentidos'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Mettre de côté', {
      definition: "garder de l'argent pour plus tard",
      definitionPt: 'Toda sexta, cinquenta euros vão para a lata de biscoitos.',
      translationPt: 'guardar, juntar dinheiro', english: 'To set aside', topics: ['money'],
      example: { text: 'Impossible de mettre de ____ avec ce loyer !', answer: 'côté', wrong: ['côte', 'côtés', 'coté'], pt: 'Impossível juntar dinheiro com esse aluguel!' },
      explanation: {
        lead: 'O chapéu e o acento: **côté** é lado, **côte** é costa.',
        blocks: [
          block('Lado', 'Sem dinheiro.', [
            ['à **côté** de moi', 'ao meu lado'],
          ]),
        ],
      },
    }),
    p('Être près de ses sous', {
      definition: 'ne pas aimer dépenser',
      definitionPt: 'Ele divide a conta e cobra até o palito de dente.',
      translationPt: 'ser mão de vaca', english: 'To be tight-fisted', topics: ['money', 'people'],
      example: { text: 'Mon oncle est riche, mais il sait être près de ses ____.', answer: 'sous', wrong: ['sou', 'soucis', 'seaux'], pt: 'O meu tio é rico, mas sabe ser mão de vaca.' },
      explanation: {
        lead: 'Tão perto das moedas que nenhuma escapa.',
        blocks: [
          block('Tostão', 'Só na língua.', [
            ['compter ses **sous**', 'contar os trocados'],
          ]),
        ],
      },
    }),
    p('Joindre les deux bouts', {
      definition: "avoir assez d'argent jusqu'à la fin du mois",
      definitionPt: 'Dia vinte e cinco, geladeira vazia.',
      translationPt: 'fechar as contas do mês', english: 'To make ends meet', topics: ['money'],
      example: { text: 'Avec deux métiers, on arrive à joindre les deux ____.', answer: 'bouts', wrong: ['bout', 'coups', 'goûts'], pt: 'Com dois empregos, a gente consegue fechar as contas do mês.' },
      explanation: {
        lead: 'As duas pontas: o começo e o fim do mês.',
        blocks: [
          block('Ponta', 'Pedaço também.', [
            ['un **bout** de pain', 'um pedaço de pão'],
          ]),
        ],
      },
    }),
    p("Un prix d'ami", {
      definition: "une réduction parce qu'on se connaît",
      definitionPt: 'Ele olha para os lados e abaixa a voz.',
      translationPt: 'preço de amigo', english: "Mates' rates", topics: ['money', 'people'],
      example: { text: "Pour toi, c'est un prix d'____.", answer: 'ami', wrong: ['amis', 'avis', 'amies'], pt: 'Para você, é preço de amigo.' },
      explanation: {
        lead: 'Desconfie quando o amigo tem dois minutos de vida.',
        blocks: [
          block('Desconto', 'O oficial.', [
            ['une **réduction** de dix pour cent', 'um desconto de dez por cento'],
          ]),
        ],
      },
    }),
    p('Aux frais de la princesse', {
      definition: "sans payer, parce que l'État ou l'entreprise paie",
      definitionPt: 'Hotel de luxo, jantar com três garfos, e a empresa assina.',
      translationPt: 'por conta da casa, na faixa', english: "On the company's dime", topics: ['money'],
      example: { text: 'Trois jours à Luxembourg aux frais de la ____ !', answer: 'princesse', wrong: ['princesses', 'princes', 'promesse'], pt: 'Três dias em Luxemburgo na faixa!' },
      explanation: {
        lead: 'A princesa é o Estado: tão rica que nem percebe a conta.',
        blocks: [
          block('As despesas', 'No plural.', [
            ['partager les **frais**', 'dividir as despesas'],
          ]),
        ],
      },
    }),
    p('Les bons comptes font les bons amis', {
      definition: "il faut se rendre ce qu'on se doit",
      definitionPt: 'Ele devolve os três euros do café, até o último centavo.',
      translationPt: 'amigos, amigos, negócios à parte', english: 'Good accounts make good friends', topics: ['money', 'people'],
      example: { text: 'Tiens, tes trois euros : les bons ____ font les bons amis.', answer: 'comptes', wrong: ['compte', 'contes', 'comtes'], pt: 'Tome, os seus três euros: amigos, amigos, negócios à parte.' },
      explanation: {
        lead: '**Comptes**, **contes**, **comtes**: contas, contos, condes. O mesmo som!',
        blocks: [
          block('Três no mesmo som', 'Só a escrita separa.', [
            ['un **conte** de fées', 'um conto de fadas'],
          ]),
        ],
      },
    }),
    p("L'argent n'a pas d'odeur", {
      definition: "on ne demande pas d'où il vient",
      definitionPt: 'Ninguém perguntou de onde saíram as malas.',
      translationPt: 'dinheiro não tem cheiro', english: 'Money has no smell', topics: ['money'],
      example: { text: "Le banquier sourit : l'argent n'a pas d'____.", answer: 'odeur', wrong: ['odeurs', 'ardeur', 'auteur'], pt: 'O banqueiro sorri: dinheiro não tem cheiro.' },
      explanation: {
        lead: 'Do imperador Vespasiano, que cobrou imposto dos banheiros públicos.',
        blocks: [
          block('O imperador', 'Na França, a cabine de rua.', [
            ['une **vespasienne**', 'um mictório público antigo'],
          ]),
        ],
      },
    }),
    p("Vivre aux crochets de quelqu'un", {
      definition: 'se laisser nourrir et loger par un autre',
      definitionPt: 'Trinta e cinco anos, no sofá do primo, controle remoto na mão.',
      translationPt: 'viver às custas de alguém', english: 'To sponge off someone', topics: ['money', 'people'],
      example: { text: 'À trente ans, il aime vivre aux ____ de sa mère.', answer: 'crochets', wrong: ['crochet', 'croches', 'cachets'], pt: 'Aos trinta anos, ele gosta de viver às custas da mãe.' },
      explanation: {
        lead: 'Pendurado nos ganchos de outra pessoa, como um casaco.',
        blocks: [
          block('Gancho e crochê', 'A mesma palavra.', [
            ['faire du **crochet**', 'fazer crochê'],
          ]),
        ],
      },
    }),
    p("Payer rubis sur l'ongle", {
      definition: 'payer tout de suite et en entier',
      definitionPt: 'Ele põe o dinheiro na mesa antes de sentar.',
      translationPt: 'pagar na hora, até o último centavo', english: 'To pay cash on the nail', topics: ['money'],
      example: { text: "Madame Weber exige de payer rubis sur l'____.", answer: 'ongle', wrong: ['ongles', 'angle', 'oncle'], pt: 'Madame Weber exige pagamento na hora, até o último centavo.' },
      explanation: {
        lead: 'Bebia-se tanto que a última gota do copo, na unha, parecia um rubi.',
        blocks: [
          block('Unha', 'Do corpo.', [
            ['se ronger les **ongles**', 'roer as unhas'],
          ]),
        ],
      },
    }),
    p('Mettre la main au portefeuille', {
      definition: 'payer, souvent sans plaisir',
      definitionPt: 'Todos olham para o teto. Alguém precisa pagar.',
      translationPt: 'pôr a mão no bolso', english: "To put one's hand in one's pocket", topics: ['money'],
      example: { text: 'Allez, radin, il faut mettre la main au ____ !', answer: 'portefeuille', wrong: ['portefeuilles', 'porte', 'feuille'], pt: 'Vamos, pão-duro, é preciso pôr a mão no bolso!' },
      explanation: {
        lead: '**Porte** + **feuille**: leva folhas. Hoje, leva cartões.',
        blocks: [
          block('O molde', 'Leva-chaves.', [
            ['un **porte**-clés', 'um chaveiro'],
          ]),
        ],
      },
    }),
    p('Faire des économies', {
      definition: 'dépenser moins et garder le reste',
      definitionPt: 'Marmita, ônibus de graça e nenhum café na rua.',
      translationPt: 'economizar', english: 'To save money', topics: ['money'],
      example: { text: 'Ici, facile de faire des ____ : le bus est gratuit.', answer: 'économies', wrong: ['économie', 'économe', 'académies'], pt: 'Aqui é fácil economizar: o ônibus é de graça.' },
      explanation: {
        lead: "No plural são suas; no singular, **l'économie** é a do país.",
        blocks: [
          block('A pessoa', 'Qualidade ou defeito.', [
            ['elle est **économe**', 'ela é econômica'],
          ]),
        ],
      },
    }),
    p('Sans un sou', {
      definition: 'sans argent du tout',
      definitionPt: 'Ele vira os bolsos: um botão e uma bala.',
      translationPt: 'sem um tostão', english: 'Flat broke', topics: ['money'],
      example: { text: 'Il est rentré de Monaco sans un ____.', answer: 'sou', wrong: ['sous', 'seau', 'sort'], pt: 'Ele voltou de Mônaco sem um tostão.' },
      explanation: {
        lead: '**Le sou** era uma moeda pequena. Sumiu dos bolsos e ficou nas frases.',
        blocks: [
          block('Outro sou', 'Para objeto feio e barato.', [
            ['un bijou de quatre **sous**', 'uma joia barata'],
          ]),
        ],
      },
    }),
    p('Rester bouche cousue', {
      definition: 'ne rien dire, garder un secret',
      definitionPt: 'Ela sabe o nome de todos os clientes. E não diz nada.',
      translationPt: 'ficar de bico calado', english: "To keep one's lips sealed", topics: ['communication'],
      example: { text: 'Sur les noms, elle sait rester bouche ____.', answer: 'cousue', wrong: ['cousu', 'couture', 'courue'], pt: 'Sobre os nomes, ela sabe ficar de bico calado.' },
      explanation: {
        lead: '**Cousue**: costurada, de **coudre**. Boca costurada!',
        blocks: [
          block('Costurar', 'O verbo difícil.', [
            ['**coudre** un bouton', 'pregar um botão'],
          ]),
        ],
      },
    }),
    p('Signer un chèque en blanc', {
      definition: 'donner sa confiance totale, sans limites',
      definitionPt: '"Faça o que quiser com o meu dinheiro", disse ele.',
      translationPt: 'dar carta branca', english: 'To write a blank check', topics: ['money', 'communication'],
      example: { text: 'Je ne vais pas signer un chèque en ____ !', answer: 'blanc', wrong: ['blanche', 'bleu', 'banc'], pt: 'Não vou dar carta branca!' },
      explanation: {
        lead: 'Também se diz **donner carte blanche**.',
        blocks: [
          block('Carta branca', 'A outra forma.', [
            ['avoir carte **blanche**', 'ter carta branca'],
          ]),
        ],
      },
    }),
    p("C'est donné", {
      definition: "c'est vraiment pas cher",
      definitionPt: 'Casaco de lã, três euros, quase novo.',
      translationPt: 'está de graça', english: "It's a steal", topics: ['money'],
      example: { text: "Trois euros le manteau ? À ce prix-là, c'est ____ !", answer: 'donné', wrong: ['donner', 'donnée', 'dormi'], pt: 'Três euros o casaco? Por esse preço, está de graça!' },
      explanation: {
        lead: 'Ironia possível: **c\'est pas donné** é "está caro, hein".',
        blocks: [
          block('Caro', 'O jeito delicado de reclamar.', [
            ["c'est pas **donné** !", 'não é barato, não!'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('luxembourg-guichet', 'Le guichet numéro trois', {
      cefr: 'B2',
      summaryPt: 'No banco: abrir uma conta com doze euros',
      topics: ['money', 'work'],
      dialogue: {
        scene: "Tu veux ouvrir un compte. Tu as douze euros et beaucoup d'espoir.",
        scenePt: 'Você quer abrir uma conta. Tem doze euros e muita esperança.',
        partner: { name: 'Jean-Claude, guichetier', icon: '🧑🏼‍💼' },
        turns: [
          { speaker: 'them', text: 'Suivant ! Bonjour. Moien. Guten Tag. Quelle langue ?', pt: 'O próximo! Bom dia. Moien. Guten Tag. Que língua?' },
          { speaker: 'you', text: "Français, s'il vous plaît, et doucement !", pt: 'Francês, por favor, e devagar!', wrong: ["Française, s'il vous plaît, et doucement !", "Français, s'il te plaît vous, et doucement !", "Français, s'il vous plaît, et douce !"] },
          { speaker: 'them', text: 'Très bien. Vous désirez ?', pt: 'Muito bem. O que deseja?' },
          { speaker: 'you', text: "Ouvrir un compte. Un compte d'____ pour les enfants.", answer: 'épargne', wrong: ['épargnes', 'épargnant', 'épaule'], pt: 'Abrir uma conta. Uma conta poupança para as crianças.' },
          { speaker: 'them', text: 'Vous avez des enfants ?', pt: 'O senhor tem filhos?' },
          { speaker: 'you', text: 'Pas encore. Ici, facile de faire des ____ : le bus est gratuit.', answer: 'économies', wrong: ['économie', 'économe', 'académies'], pt: 'Ainda não. Aqui é fácil economizar: o ônibus é de graça.' },
          { speaker: 'them', text: "Et le tram aussi. Une pièce d'identité, une facture, une photo.", pt: 'E o bonde também. Um documento de identidade, uma conta e uma foto.' },
          { speaker: 'you', text: "La ____ d'électricité m'a réveillé. Voici la preuve !", answer: 'facture', wrong: ['factures', 'faute', 'fantôme'], pt: 'A conta de luz me acordou. Aqui está a prova!' },
          { speaker: 'them', text: 'Parfait. Quel est le montant du premier versement ?', pt: 'Perfeito. Qual é o valor do primeiro depósito?' },
          { speaker: 'you', text: 'Mon ____ : douze euros et un bus jaune.', answer: 'capital', wrong: ['capitaux', 'capitale', 'capitaine'], pt: 'O meu capital: doze euros e um ônibus amarelo.' },
          { speaker: 'them', text: 'Douze euros. Et le bus, il est en or ?', pt: 'Doze euros. E o ônibus é de ouro?' },
          { speaker: 'you', text: "Non, mais il roule, et c'est déjà beaucoup.", pt: 'Não, mas ele anda, e isso já é muito.', wrong: ["Non, mais il roule, et c'est déjà beaucoup de.", "Non, mais il roules, et c'est déjà beaucoup.", "Non, mais elle roule, et c'est déjà très."] },
          { speaker: 'them', text: 'Laissez-le au parking, tout est gratuit ici.', pt: 'Deixe-o no estacionamento, aqui tudo é de graça.' },
          { speaker: 'you', text: 'Impossible, la ____ : le bus est gratuit !', answer: 'fraude', wrong: ['fraudes', 'frère', 'fruit'], pt: 'Fraude é impossível: o ônibus é de graça!' },
          { speaker: 'them', text: 'Exact ! Signez là, là, là et encore là.', pt: 'Exato! Assine aqui, aqui, aqui e aqui também.' },
          { speaker: 'you', text: 'Quatre fois pour douze euros ? Trois ____ bizarres, à la page neuf.', answer: 'clauses', wrong: ['clause', 'classes', 'causes'], pt: 'Quatro vezes por doze euros? Três cláusulas estranhas, na página nove.' },
          { speaker: 'them', text: 'Ah, celle des chats. Vous avez un chat ?', pt: 'Ah, a dos gatos. O senhor tem gato?' },
          { speaker: 'you', text: 'Non. Votre ____ ressemble à une mouche écrasée. Désolé, je suis nerveux.', answer: 'signature', wrong: ['signatures', 'signal', 'signe'], pt: 'Não. A sua assinatura parece uma mosca esmagada. Desculpe, estou nervoso.' },
          { speaker: 'them', text: 'La vôtre, au moins, on la reconnaît. Voilà votre carte !', pt: 'A sua, pelo menos, a gente reconhece. Aqui está o seu cartão!' },
          { speaker: 'you', text: 'Merci ! Combien je gagne par an ?', pt: 'Obrigado! Quanto eu ganho por ano?', wrong: ['Merci ! Combien je gagnes par an ?', 'Merci ! Comment je gagne par an ?', 'Merci ! Combien de je gagne par an ?'] },
          { speaker: 'them', text: 'À deux pour cent... vingt-quatre centimes. Guichet fermé !', pt: 'A dois por cento... vinte e quatro centavos. Guichê fechado!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Madame Weber dit que tout a un prix. Toi, tu penses que certaines choses ne s'achètent pas.",
      scenePt: 'Madame Weber diz que tudo tem um preço. Você acha que certas coisas não se compram.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Trois documents, puis bonjour. Merci. Bonjour.', pt: 'Três documentos, depois bom-dia. Obrigada. Bom dia.' },
        { speaker: 'you', text: "Bonjour, madame. Ce dossier est ____. C'est quoi ?", answer: 'confidentiel', wrong: ['confidentielle', 'confidentiels', 'confiance'], pt: 'Este dossiê é confidencial. O que é?' },
        { speaker: 'them', text: "La liste des choses que mes clients n'arrivent pas à acheter.", pt: 'A lista das coisas que os meus clientes não conseguem comprar.' },
        { speaker: 'you', text: 'Il y en a donc ! Je le savais.', pt: 'Então elas existem! Eu sabia.', wrong: ['Il en y a donc ! Je le savais.', 'Il y en a donc ! Je le savait.', 'Il y en a donc ! Je lui savais.'] },
        { speaker: 'them', text: 'Trois lignes. Le sommeil, le temps et une belle-mère gentille.', pt: 'Três linhas. O sono, o tempo e uma sogra gentil.' },
        { speaker: 'you', text: "Le temps ? On dit que c'est de l'argent.", pt: 'O tempo? Dizem que é dinheiro.', wrong: ["Le temps ? On dire que c'est de l'argent.", "Le temps ? On dit qui c'est de l'argent.", "Le temps ? On dit que c'est du l'argent."] },
        { speaker: 'them', text: "C'est une phrase de quelqu'un qui n'a pas de temps.", pt: 'Essa é uma frase de quem não tem tempo.' },
        { speaker: 'you', text: 'Vous êtes riche, vous ? Vraiment riche ?', pt: 'E a senhora, é rica? Rica mesmo?', wrong: ['Vous êtes riche, vous ? Vrai riche ?', 'Vous est riche, vous ? Vraiment riche ?', 'Vous avez riche, vous ? Vraiment riche ?'] },
        { speaker: 'them', text: "J'ai de quoi vivre, et cinq langues pour me taire.", pt: 'Tenho com que viver, e cinco línguas para ficar calada.' },
        { speaker: 'you', text: 'Sur les noms, elle sait rester bouche ____.', answer: 'cousue', wrong: ['cousu', 'couture', 'courue'], pt: 'Sobre os nomes, ela sabe ficar de bico calado.' },
        { speaker: 'them', text: "Et l'amitié ? Un ami riche paie le restaurant.", pt: 'E a amizade? Um amigo rico paga o restaurante.' },
        { speaker: 'you', text: 'Tiens, tes trois euros : les bons ____ font les bons amis.', answer: 'comptes', wrong: ['compte', 'contes', 'comtes'], pt: 'Tome, os seus três euros: amigos, amigos, negócios à parte.' },
        { speaker: 'them', text: 'Bien répondu. Il vous a remercié ?', pt: 'Boa resposta. Ele agradeceu?' },
        { speaker: 'you', text: "Il m'a offert le café suivant.", pt: 'Ele me pagou o café seguinte.', wrong: ["Il m'a offrir le café suivant.", "Il m'a offert la café suivante.", 'Il me a offert le suivant café.'] },
        { speaker: 'them', text: "Un placement parfait ! Vous voyez, c'est de la finance.", pt: 'Um investimento perfeito! Viu só, isso é finança.' },
        { speaker: 'you', text: "Non, c'est de la confiance. Tu peux ____ moi.", answer: 'compter sur', wrong: ['compter avec', 'rêver de', 'penser à'], pt: 'Não, é confiança. Você pode contar comigo.' },
        { speaker: 'them', text: 'Hum. Je ne trouve pas de chiffre pour ça.', pt: 'Hum. Não acho um número para isso.' },
        { speaker: 'you', text: "Les ____ ne correspondent pas. C'est peut-être bon signe !", answer: 'montants', wrong: ['montant', 'montagnes', 'monuments'], pt: 'Os valores não batem. Talvez seja um bom sinal!' },
        { speaker: 'them', text: "J'ajoute une quatrième ligne : la confiance.", pt: 'Vou acrescentar uma quarta linha: a confiança.' },
        { speaker: 'you', text: 'Et votre signature, en bas !', pt: 'E a sua assinatura, embaixo!', wrong: ['Et votre signature, en bas de !', 'Et vos signature, en bas !', 'Et votre signer, en bas !'] },
        { speaker: 'them', text: 'Voilà. Maintenant, ce papier vaut très cher. Rendez-le-moi.', pt: 'Pronto. Agora este papel vale muito. Devolva para mim.' },
      ],
    },
    {
      scene: "Un client veut mettre toutes ses économies dans une affaire miracle. Madame Weber te demande de l'aider à dire non.",
      scenePt: 'Um cliente quer pôr todas as economias num negócio milagroso. Madame Weber pede a sua ajuda para dizer não.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Monsieur Muller veut investir dans des parapluies pour chiens.', pt: 'O senhor Muller quer investir em guarda-chuvas para cachorros.' },
        { speaker: 'you', text: 'Tout son argent ? Méfiez-vous des ____ miracles.', answer: 'placements', wrong: ['placement', 'places', 'planètes'], pt: 'Todo o dinheiro dele? Desconfie das aplicações milagrosas.' },
        { speaker: 'them', text: 'Il répond que le vendeur a une très belle cravate.', pt: 'Ele responde que o vendedor tem uma gravata muito bonita.' },
        { speaker: 'you', text: 'Et combien il promet, ce vendeur ?', pt: 'E quanto esse vendedor promete?', wrong: ['Et combien il promets, ce vendeur ?', 'Et combien il promet, cette vendeur ?', 'Et comment il promet, ce vendeur ?'] },
        { speaker: 'them', text: 'Trente pour cent. Par mois !', pt: 'Trinta por cento. Por mês!' },
        { speaker: 'you', text: "Le ____ monte, mon courage descend. C'est trop beau, monsieur !", answer: 'taux', wrong: ['taxi', 'taxe', 'toux'], pt: 'A taxa sobe, a minha coragem desce. É bom demais, meu senhor!' },
        { speaker: 'them', text: 'Il dit que tout le monde le fait. Son coiffeur aussi.', pt: 'Ele diz que todo mundo está fazendo. O cabeleireiro dele também.' },
        { speaker: 'you', text: "Son coiffeur a déjà reçu de l'argent ?", pt: 'O cabeleireiro já recebeu algum dinheiro?', wrong: ["Son coiffeur a déjà reçoit de l'argent ?", "Son coiffeur a déjà reçu du l'argent ?", "Son coiffeur est déjà reçu de l'argent ?"] },
        { speaker: 'them', text: "Oui, une fois. L'argent du client suivant...", pt: 'Sim, uma vez. O dinheiro do cliente seguinte...' },
        { speaker: 'you', text: 'La ____ a duré dix ans. Lisez le journal !', answer: 'fraude', wrong: ['fraudes', 'frère', 'fruit'], pt: 'A fraude durou dez anos. Leia o jornal!' },
        { speaker: 'them', text: 'Il devient tout blanc. Il cherche une chaise.', pt: 'Ele ficou branco. Está procurando uma cadeira.' },
        { speaker: 'you', text: "Rien n'est perdu ! Vous avez signé ?", pt: 'Nada está perdido! O senhor assinou?', wrong: ["Rien n'est perdu ! Vous avez signer ?", 'Rien est ne perdu ! Vous avez signé ?', "Rien n'est perdu ! Vous êtes signé ?"] },
        { speaker: 'them', text: 'Pas encore. Il a le stylo dans la main.', pt: 'Ainda não. Está com a caneta na mão.' },
        { speaker: 'you', text: 'Je ne vais pas signer un chèque en ____ !', answer: 'blanc', wrong: ['blanche', 'bleu', 'banc'], pt: 'Não vou dar carta branca!' },
        { speaker: 'them', text: 'Il pose le stylo. Mais il veut quand même gagner quelque chose.', pt: 'Ele largou a caneta. Mas quer ganhar alguma coisa assim mesmo.' },
        { speaker: 'you', text: "Elle ____ ses économies à deux pour cent. C'est lent, mais elle dort bien.", answer: 'place', wrong: ['placions', 'placent', 'placer'], pt: 'Ela investe as economias a dois por cento. É lento, mas ela dorme bem.' },
        { speaker: 'them', text: 'Qui ça, elle ?', pt: 'Ela quem?' },
        { speaker: 'you', text: "Madame Weber ! C'est son conseil, pas le mien.", pt: 'Madame Weber! É o conselho dela, não o meu.', wrong: ["Madame Weber ! C'est son conseil, pas le moi.", "Madame Weber ! C'est sa conseil, pas la mienne.", "Madame Weber ! C'est son conseil, pas mon."] },
        { speaker: 'them', text: "C'est vrai. Et les parapluies pour chiens ?", pt: 'É verdade. E os guarda-chuvas para cachorros?' },
        { speaker: 'you', text: 'Achetez-en un, juste un. Quelle ____ de temps, cette file !', answer: 'perte', wrong: ['pertes', 'père', 'pente'], pt: 'Compre um, só um. Que perda de tempo, esta fila!' },
        { speaker: 'them', text: "Il rit ! Son chien s'appelle Lingot.", pt: 'Ele riu! O cachorro dele se chama Lingote.' },
        { speaker: 'you', text: 'Allez, radin, il faut mettre la main au ____ !', answer: 'portefeuille', wrong: ['portefeuilles', 'porte', 'feuille'], pt: 'Vamos, pão-duro, é preciso pôr a mão no bolso!' },
        { speaker: 'them', text: "Pour le café ? D'accord, j'invite. Trois documents, et au revoir.", pt: 'Para o café? Está bem, eu convido. Três documentos, e até logo.' },
      ],
    },
  ],
}
