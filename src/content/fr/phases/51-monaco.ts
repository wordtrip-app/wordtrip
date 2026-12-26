import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 51: Monaco. Casino, racing cars and money: bets, debts and appearances.

const s = frenchSense('B2')
const p = frenchPhrase('B2')
const boss = STORIES['fr:b2:01'].boss

export const phase51: Phase = {
  id: 'fr:b2:01',
  number: 51,
  cefr: 'B2',
  city: 'Mônaco',
  region: 'Mônaco',
  arrival: 'O micro-ônibus desembarca entre iates e carros que custam mais que a sua cidade. O manobrista do cassino olha para ele, olha para você e pergunta se é uma obra de arte.',
  senses: [
    s('foncer', 'verb', {
      definition: 'aller très vite, sans hésiter',
      definitionPt: 'ir muito rápido, sem hesitar',
      translationPt: 'acelerar, ir com tudo', english: 'to speed ahead', topics: ['actions', 'transport'],
      antonym: ['freiner', 'frear'],
      examples: [
        x("Il ____ vers la ligne d'arrivée.", 'fonce', 'Ele dispara para a linha de chegada.'),
        x("J'ai ____ sans réfléchir.", 'foncé', 'Fui com tudo, sem pensar.', 'pc'),
        x('Si tu veux ce travail, ____ !', 'fonce', 'Se você quer esse emprego, vá com tudo!', 'i'),
      ],
      explanation: {
        lead: 'Serve para carro e para a vida. **Fonce !** é "vai com tudo!".',
        blocks: [
          block('Outro sentido', 'Também é escurecer uma cor.', [
            ['un bleu **foncé**', 'um azul escuro'],
          ]),
        ],
      },
    }),
    s('démarrer', 'verb', {
      definition: 'mettre un moteur en marche ; commencer',
      definitionPt: 'pôr um motor em marcha; começar',
      translationPt: 'dar a partida, arrancar', english: 'to start up', topics: ['actions', 'transport'],
      synonyms: { commencer: 'começar' },
      examples: [
        x('Le bus ne ____ pas !', 'démarre', 'O micro-ônibus não pega!'),
        x('La course a ____ à trois heures.', 'démarré', 'A corrida começou às três.', 'pc'),
        x('Il faut ____ doucement.', 'démarrer', 'É preciso arrancar devagar.', 'inf'),
      ],
      explanation: {
        lead: 'Carro, computador ou projeto: tudo **démarre**.',
        blocks: [
          block('Na inclinação', 'O terror da autoescola.', [
            ['un **démarrage** en côte', 'uma arrancada na ladeira'],
          ]),
        ],
      },
    }),
    s('engager', 'verb', {
      definition: "donner un travail à quelqu'un ; aussi, commencer",
      definitionPt: 'dar um trabalho a alguém; também, começar',
      translationPt: 'contratar, iniciar', english: 'to hire', topics: ['actions', 'work'],
      synonyms: { embaucher: 'contratar' }, antonym: ['licencier', 'demitir'],
      examples: [
        x('Le casino ____ deux serveurs.', 'engage', 'O cassino está contratando dois garçons.'),
        x('Ils ont ____ la discussion.', 'engagé', 'Eles iniciaram a conversa.', 'pc'),
        x('On va ____ un pilote.', 'engager', 'Vamos contratar um piloto.', 'inf'),
      ],
      explanation: {
        lead: 'Com **se**, é comprometer-se ou alistar-se.',
        blocks: [
          block('Promessa', 'Quem se compromete.', [
            ["je m'**engage** à payer", 'eu me comprometo a pagar'],
          ]),
        ],
      },
    }),
    s('parier', 'verb', {
      definition: "mettre de l'argent sur un résultat",
      definitionPt: 'pôr dinheiro num resultado',
      translationPt: 'apostar', english: 'to bet', topics: ['actions', 'money'],
      examples: [
        x('Je ____ sur la voiture rouge.', 'parie', 'Aposto no carro vermelho.'),
        x('Tu ____ combien ?', 'paries', 'Quanto você aposta?'),
        x('Elle a ____ un café.', 'parié', 'Ela apostou um café.', 'pc'),
      ],
      explanation: {
        lead: 'Aposta-se **sur** alguma coisa.',
        blocks: [
          block('Certeza', 'Sem dinheiro.', [
            ["je **parie** qu'il pleut demain", 'aposto que chove amanhã'],
          ]),
        ],
      },
    }),
    s('miser', 'verb', {
      definition: 'poser son argent sur une table de jeu',
      definitionPt: 'pôr o dinheiro numa mesa de jogo',
      translationPt: 'apostar (no jogo)', english: 'to stake', topics: ['actions', 'money'],
      synonyms: { parier: 'apostar' },
      examples: [
        x('Il a ____ sa montre !', 'misé', 'Ele apostou o relógio!', 'pc'),
        x('____ sur le noir, monsieur.', 'Misez', 'Aposte no preto, senhor.', 'i'),
        x('Je ____ tout sur le français.', 'mise', 'Aposto tudo no francês.'),
      ],
      explanation: {
        lead: 'Irmão de **parier**, mais de mesa e de estratégia.',
        blocks: [
          block('No sentido figurado', 'Confiar em algo.', [
            ["**miser** sur l'avenir", 'apostar no futuro'],
          ]),
        ],
      },
    }),
    s('accorder', 'verb', {
      definition: 'donner une chose demandée',
      definitionPt: 'dar uma coisa pedida',
      translationPt: 'conceder', english: 'to grant', topics: ['actions'],
      antonym: ['refuser', 'recusar'],
      examples: [
        x('La banque lui ____ un mois.', 'accorde', 'O banco concede um mês a ele.'),
        x("Vous m'____ cette danse ?", 'accordez', 'A senhora me concede esta dança?'),
        x('On lui a ____ une chance.', 'accordé', 'Deram uma chance a ele.', 'pc'),
      ],
      explanation: {
        lead: 'Também é afinar um violão e fazer a concordância na gramática.',
        blocks: [
          block('Gramática', 'O verbo com o sujeito.', [
            ["le verbe s'**accorde** avec le sujet", 'o verbo concorda com o sujeito'],
          ]),
        ],
      },
    }),
    s('posséder', 'verb', {
      definition: 'avoir quelque chose à soi',
      definitionPt: 'ter algo de seu',
      translationPt: 'possuir', english: 'to own', topics: ['actions', 'money'],
      synonyms: { avoir: 'ter' },
      examples: [
        x('Elle ____ trois hôtels.', 'possède', 'Ela possui três hotéis.'),
        x("Je ne ____ qu'un bus jaune.", 'possède', 'Só possuo um micro-ônibus amarelo.'),
        x('Il ____ tout, sauf des amis.', 'possédait', 'Ele possuía tudo, menos amigos.', 'im'),
      ],
      explanation: {
        lead: 'O **é** vira **è** quando o fim é mudo: je poss**è**de, nous poss**é**dons.',
        blocks: [
          block('Como possuído', 'Sentido do outro mundo.', [
            ['elle crie comme une **possédée**', 'ela grita como uma possuída'],
          ]),
        ],
      },
    }),
    s('ruiner', 'verb', {
      definition: "faire perdre tout son argent à quelqu'un",
      definitionPt: 'fazer alguém perder todo o dinheiro',
      translationPt: 'arruinar', english: 'to ruin', topics: ['actions', 'money'],
      examples: [
        x("Le jeu l'a ____.", 'ruiné', 'O jogo o arruinou.', 'pc'),
        x('Ce café va me ____ !', 'ruiner', 'Este café vai me arruinar!', 'inf'),
        x('La pluie ____ sa coiffure.', 'ruine', 'A chuva estraga o penteado dela.'),
      ],
      explanation: {
        lead: 'Quem perdeu tudo está **ruiné**.',
        blocks: [
          block('Preço razoável', 'Consolo de vendedor.', [
            ['ça ne va pas te **ruiner**', 'isso não vai te levar à falência'],
          ]),
        ],
      },
    }),
    s('rembourser', 'verb', {
      definition: "rendre l'argent à quelqu'un",
      definitionPt: 'devolver o dinheiro a alguém',
      translationPt: 'reembolsar', english: 'to pay back', topics: ['actions', 'money'],
      examples: [
        x('Je te ____ demain.', 'rembourse', 'Eu te pago de volta amanhã.'),
        x('On nous a ____.', 'remboursés', 'Eles nos reembolsaram.', 'pc'),
        x('Tu dois me ____ !', 'rembourser', 'Você tem que me pagar de volta!', 'inf'),
      ],
      explanation: {
        lead: 'Dentro está **bourse**, a bolsinha de dinheiro: o dinheiro volta à bolsa.',
        blocks: [
          block('O nome', 'No balcão da loja.', [
            ['demander un **remboursement**', 'pedir um reembolso'],
          ]),
        ],
      },
    }),
    s('frimer', 'verb', {
      definition: 'se montrer pour être admiré',
      definitionPt: 'exibir-se para ser admirado',
      translationPt: 'se exibir, tirar onda', english: 'to show off', topics: ['actions', 'people'],
      examples: [
        x('Il ____ avec sa voiture louée.', 'frime', 'Ele se exibe com o carro alugado.'),
        x('Arrête de ____ !', 'frimer', 'Pare de se exibir!', 'inf'),
        x('On a un peu ____ devant le casino.', 'frimé', 'A gente tirou uma onda na frente do cassino.', 'pc'),
      ],
      explanation: {
        lead: 'Palavra do dia a dia. Quem faz isso é **un frimeur**.',
        blocks: [
          block('O exibido', 'Óculos escuros à noite.', [
            ['quel **frimeur** !', 'que exibido!'],
          ]),
        ],
      },
    }),
    s('casino', 'noun', {
      definition: "lieu où l'on joue pour de l'argent",
      definitionPt: 'lugar onde se joga por dinheiro',
      translationPt: 'cassino', english: 'casino', gender: 'm', topics: ['places', 'money'],
      examples: [
        x('Le ____ ouvre à quatorze heures.', 'casino', 'O cassino abre às catorze horas.'),
        x('Il a tout perdu au ____.', 'casino', 'Ele perdeu tudo no cassino.', 'pc'),
        x("Les ____ n'ont pas d'horloge.", 'casinos', 'Os cassinos não têm relógio.'),
      ],
      explanation: {
        lead: 'Um "s" só, com som de "z": "ka-zi-nô".',
        blocks: [
          block('No mercado', 'Também é uma rede de supermercados francesa.', [
            ['je fais mes courses à **Casino**', 'faço compras no Casino'],
          ]),
        ],
      },
    }),
    s('jeton', 'noun', {
      definition: 'petite pièce ronde pour jouer',
      definitionPt: 'pecinha redonda para jogar',
      translationPt: 'ficha', english: 'chip', gender: 'm', topics: ['money', 'hobbies'],
      examples: [
        x('Il me reste un seul ____.', 'jeton', 'Só me resta uma ficha.'),
        x('Changez vos ____ à la caisse.', 'jetons', 'Troque as suas fichas no caixa.', 'i'),
        x('Un ____ roule sous la table.', 'jeton', 'Uma ficha rola para debaixo da mesa.'),
      ],
      explanation: {
        lead: 'A do carrinho de supermercado também é **un jeton**.',
        blocks: [
          block('Medo', 'Gíria no plural.', [
            ['avoir les **jetons**', 'estar com medo'],
          ]),
        ],
      },
    }),
    s('mise', 'noun', {
      definition: 'argent posé pour jouer',
      definitionPt: 'dinheiro posto para jogar',
      translationPt: 'aposta (valor)', english: 'stake', gender: 'f', topics: ['money'],
      examples: [
        x('La ____ minimum est de dix euros.', 'mise', 'A aposta mínima é de dez euros.'),
        x('Il double sa ____.', 'mise', 'Ele dobra a aposta.'),
        x('Récupérez vos ____, messieurs.', 'mises', 'Recolham as suas apostas, senhores.', 'i'),
      ],
      explanation: {
        lead: 'Vem de **mettre**: o que se põe. Está em muitas expressões.',
        blocks: [
          block('O que se põe', 'Outros usos.', [
            ['la **mise** à jour', 'a atualização'],
          ]),
        ],
      },
    }),
    s('roulette', 'noun', {
      definition: 'jeu avec une petite boule et des numéros',
      definitionPt: 'jogo com uma bolinha e números',
      translationPt: 'roleta', english: 'roulette', gender: 'f', topics: ['money', 'hobbies'],
      examples: [
        x('La ____ tourne, tourne...', 'roulette', 'A roleta gira, gira...'),
        x('Il joue à la ____ chaque soir.', 'roulette', 'Ele joga na roleta toda noite.'),
        x('Ma valise a une ____ cassée.', 'roulette', 'A minha mala tem uma rodinha quebrada.'),
      ],
      explanation: {
        lead: 'É "rodinha": de **roue**. A da mala também.',
        blocks: [
          block('De rodinhas', 'Na infância.', [
            ['un patin à **roulettes**', 'um patim de rodinhas'],
          ]),
        ],
      },
    }),
    s('yacht', 'noun', {
      definition: 'grand bateau de luxe',
      definitionPt: 'barco grande de luxo',
      translationPt: 'iate', english: 'yacht', gender: 'm', topics: ['transport'],
      examples: [
        x('Son ____ a une piscine.', 'yacht', 'O iate dele tem piscina.'),
        x('Des ____ remplissent le port.', 'yachts', 'Iates enchem o porto.'),
        x('On lave le ____ tous les matins.', 'yacht', 'Lavam o iate todas as manhãs.'),
      ],
      explanation: {
        lead: 'Do holandês. Lê-se "iót": o "ch" some.',
        blocks: [
          block('Mais modesto', 'O barco de todo mundo.', [
            ['un petit **voilier**', 'um veleirinho'],
          ]),
        ],
      },
    }),
    s('héritier', 'noun', {
      definition: "personne qui reçoit les biens d'un mort",
      definitionPt: 'pessoa que recebe os bens de um morto',
      translationPt: 'herdeiro', english: 'heir', gender: 'm', topics: ['people', 'family'],
      examples: [
        x("L'____ ne sait pas faire un café.", 'héritier', 'O herdeiro não sabe fazer um café.'),
        x('Les ____ se disputent le tapis.', 'héritiers', 'Os herdeiros brigam pelo tapete.'),
        x('Elle cherche un riche ____.', 'héritier', 'Ela procura um herdeiro rico.'),
      ],
      explanation: {
        lead: 'Feminino **héritière**. O "h" é mudo: **l\'héritier**.',
        blocks: [
          block('A herança', 'Você viu no Le Morne.', [
            ['un gros **héritage**', 'uma grande herança'],
          ]),
        ],
      },
    }),
    s('millionnaire', 'noun', {
      definition: 'personne très riche',
      definitionPt: 'pessoa muito rica',
      translationPt: 'milionário', english: 'millionaire', gender: 'm', topics: ['people', 'money'],
      examples: [
        x('Ici, un habitant sur trois est ____.', 'millionnaire', 'Aqui, um em cada três habitantes é milionário.'),
        x('Les ____ adorent les soldes.', 'millionnaires', 'Os milionários adoram liquidações.'),
        x('Ce ____ porte des tongs.', 'millionnaire', 'Este milionário usa chinelo de dedo.'),
      ],
      explanation: {
        lead: 'Dois "l" e dois "n". Acima dele: **milliardaire**.',
        blocks: [
          block('Mais zeros', 'O próximo degrau.', [
            ['un **milliardaire**', 'um bilionário'],
          ]),
        ],
      },
    }),
    s('dette', 'noun', {
      definition: "argent qu'on doit",
      definitionPt: 'dinheiro que se deve',
      translationPt: 'dívida', english: 'debt', gender: 'f', topics: ['money'],
      examples: [
        x('Il a payé toutes ses ____.', 'dettes', 'Ele pagou todas as dívidas.', 'pc'),
        x("Une ____ d'honneur se paie vite.", 'dette', 'Uma dívida de honra se paga rápido.'),
        x("J'ai une ____ envers toi.", 'dette', 'Tenho uma dívida com você.'),
      ],
      explanation: {
        lead: 'Você deve dinheiro a alguém e favor também: **une dette envers toi**.',
        blocks: [
          block('O verbo', 'Da mesma família.', [
            ['je te **dois** un café', 'te devo um café'],
          ]),
        ],
      },
    }),
    s('crédit', 'noun', {
      definition: 'argent prêté par une banque',
      definitionPt: 'dinheiro emprestado por um banco',
      translationPt: 'crédito', english: 'credit', gender: 'm', topics: ['money'],
      examples: [
        x('Il a acheté son costume à ____.', 'crédit', 'Ele comprou o terno a prazo.', 'pc'),
        x('Mon ____ finit dans dix ans.', 'crédit', 'O meu financiamento termina em dez anos.'),
        x('Les ____ coûtent cher en ce moment.', 'crédits', 'Os créditos estão caros no momento.'),
      ],
      explanation: {
        lead: '**Acheter à crédit**: comprar parcelado.',
        blocks: [
          block('No cinema', 'O contrário do começo.', [
            ['la carte de **crédit**', 'o cartão de crédito'],
          ]),
        ],
      },
    }),
    s('pari', 'noun', {
      definition: "jeu où l'on devine un résultat",
      definitionPt: 'jogo em que se adivinha um resultado',
      translationPt: 'aposta', english: 'bet', gender: 'm', topics: ['money', 'hobbies'],
      examples: [
        x('Tu as perdu ton ____ !', 'pari', 'Você perdeu a aposta!', 'pc'),
        x("C'est un ____ risqué.", 'pari', 'É uma aposta arriscada.'),
        x('Les ____ sont ouverts.', 'paris', 'As apostas estão abertas.'),
      ],
      explanation: {
        lead: 'Soa como **Paris**. Do verbo **parier**.',
        blocks: [
          block('Topa?', 'Desafio de amigos.', [
            ['**pari** tenu !', 'aposta aceita!'],
          ]),
        ],
      },
    }),
    s('circuit', 'noun', {
      definition: 'piste où tournent des voitures ; aussi, voyage organisé',
      definitionPt: 'pista onde correm carros; também, viagem organizada',
      translationPt: 'circuito', english: 'circuit, track', gender: 'm', topics: ['sports', 'places'],
      examples: [
        x('Le ____ traverse toute la ville.', 'circuit', 'O circuito atravessa a cidade toda.'),
        x('On a fait le ____ à pied.', 'circuit', 'Fizemos o circuito a pé.', 'pc'),
        x('Des ____ de trois jours, tout compris.', 'circuits', 'Circuitos de três dias, tudo incluído.'),
      ],
      explanation: {
        lead: 'Aqui as ruas comuns viram pista uma vez por ano.',
        blocks: [
          block('Elétrico', 'Faísca!', [
            ['un court-**circuit**', 'um curto-circuito'],
          ]),
        ],
      },
    }),
    s('formule', 'noun', {
      definition: 'mots ou chiffres à suivre ; aussi, menu à prix fixe',
      definitionPt: 'palavras ou números a seguir; também, menu de preço fixo',
      translationPt: 'fórmula', english: 'formula', gender: 'f', topics: ['work', 'food'],
      examples: [
        x('La ____ du midi coûte vingt euros.', 'formule', 'O menu do almoço custa vinte euros.'),
        x("Il connaît la ____ magique : « s'il vous plaît ».", 'formule', 'Ele sabe a fórmula mágica: "por favor".'),
        x('Ces ____ sont trop compliquées.', 'formules', 'Estas fórmulas são complicadas demais.'),
      ],
      explanation: {
        lead: 'No restaurante, **la formule** é prato mais sobremesa por um preço só.',
        blocks: [
          block('Na pista', 'Os carros mais rápidos.', [
            ['la **Formule** 1', 'a Fórmula 1', 'la fɔʁmyl œ̃'],
          ]),
        ],
      },
    }),
    s('pilote', 'noun', {
      definition: 'personne qui conduit une voiture de course ou un avion',
      definitionPt: 'pessoa que dirige um carro de corrida ou um avião',
      translationPt: 'piloto', english: 'driver, pilot', gender: 'm', topics: ['work', 'transport'],
      examples: [
        x('Le ____ salue la foule.', 'pilote', 'O piloto acena para a multidão.'),
        x('Deux ____ sortent de la route.', 'pilotes', 'Dois pilotos saem da pista.'),
        x("Une ____ a gagné l'année dernière.", 'pilote', 'Uma piloto ganhou no ano passado.', 'pc'),
      ],
      explanation: {
        lead: '**Un** ou **une pilote**. O verbo é **piloter**.',
        blocks: [
          block('Na TV', 'O primeiro episódio.', [
            ["l'épisode **pilote**", 'o episódio piloto'],
          ]),
        ],
      },
    }),
    s('vitre', 'noun', {
      definition: "panneau de verre d'une fenêtre ou d'une voiture",
      definitionPt: 'placa de vidro de uma janela ou de um carro',
      translationPt: 'vidro', english: 'window pane', gender: 'f', topics: ['home', 'transport'],
      examples: [
        x('Baisse la ____, il fait chaud.', 'vitre', 'Abaixe o vidro, está quente.', 'i'),
        x('Les ____ sont noires.', 'vitres', 'Os vidros são escuros.'),
        x("Quelqu'un frappe à la ____.", 'vitre', 'Alguém bate no vidro.'),
      ],
      explanation: {
        lead: 'O material é **le verre**; a placa, **la vitre**.',
        blocks: [
          block('De loja', 'Olhar é grátis.', [
            ['une **vitrine**', 'uma vitrine'],
          ]),
        ],
      },
    }),
    s('bolide', 'noun', {
      definition: 'voiture très rapide',
      definitionPt: 'carro muito rápido',
      translationPt: 'carrão, bólido', english: 'sports car', gender: 'm', topics: ['transport'],
      examples: [
        x("Un ____ passe à trois cents à l'heure.", 'bolide', 'Um carrão passa a trezentos por hora.'),
        x("Son ____ fait un bruit d'avion.", 'bolide', 'O carrão dele faz barulho de avião.'),
        x('Les ____ sont dans le garage du casino.', 'bolides', 'Os carrões estão na garagem do cassino.'),
      ],
      explanation: {
        lead: 'Antes era só um meteoro muito brilhante. Hoje, o carro que passa igual.',
        blocks: [
          block('Entrada de foguete', 'Sem tocar a campainha.', [
            ['entrer comme un **bolide**', 'entrar como um foguete'],
          ]),
        ],
      },
    }),
    s('limousine', 'noun', {
      definition: 'très longue voiture de luxe',
      definitionPt: 'carro de luxo muito comprido',
      translationPt: 'limusine', english: 'limousine', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ ne passe pas dans la ruelle.', 'limousine', 'A limusine não passa na ruela.'),
        x('Il est arrivé en ____.', 'limousine', 'Ele chegou de limusine.', 'pc'),
        x('Trois ____ attendent dehors.', 'limousines', 'Três limusines esperam lá fora.'),
      ],
      explanation: {
        lead: 'Vem do Limousin, região da França que também dá nome a uma vaca!',
        blocks: [
          block('A outra Limousine', 'No pasto.', [
            ['une vache **limousine**', 'uma vaca da raça limousine'],
          ]),
        ],
      },
    }),
    s('champagne', 'noun', {
      definition: 'vin blanc plein de bulles',
      definitionPt: 'vinho branco cheio de bolhas',
      translationPt: 'champanhe', english: 'champagne', gender: 'm', topics: ['food'],
      examples: [
        x('Le ____ est servi à minuit.', 'champagne', 'O champanhe é servido à meia-noite.'),
        x("Deux coupes de ____, et l'addition !", 'champagne', 'Duas taças de champanhe, e a conta!'),
        x('Ce ____ coûte plus que mon loyer.', 'champagne', 'Este champanhe custa mais que o meu aluguel.'),
      ],
      explanation: {
        lead: 'Masculino é o vinho; feminino, a região: **la Champagne**.',
        blocks: [
          block('Vinho e região', 'Só muda o artigo.', [
            ['le **champagne** de **Champagne**', 'o champanhe da Champagne'],
          ]),
        ],
      },
    }),
    s('cravate', 'noun', {
      definition: 'bande de tissu portée autour du cou',
      definitionPt: 'faixa de tecido usada no pescoço',
      translationPt: 'gravata', english: 'tie', gender: 'f', topics: ['clothes'],
      examples: [
        x('La ____ est obligatoire ce soir.', 'cravate', 'A gravata é obrigatória esta noite.'),
        x('Il a noué sa ____ trois fois.', 'cravate', 'Ele deu o nó na gravata três vezes.', 'pc'),
        x('Je déteste les ____.', 'cravates', 'Detesto gravatas.'),
      ],
      explanation: {
        lead: 'Vem dos soldados croatas, que usavam um lenço no pescoço.',
        blocks: [
          block('Croata', 'A origem.', [
            ['un soldat **croate**', 'um soldado croata'],
          ]),
        ],
      },
    }),
    s('smoking', 'noun', {
      definition: 'costume noir très élégant',
      definitionPt: 'terno preto muito elegante',
      translationPt: 'smoking', english: 'tuxedo', gender: 'm', topics: ['clothes'],
      examples: [
        x('Son ____ sent la naphtaline.', 'smoking', 'O smoking dele cheira a naftalina.'),
        x('On loue des ____ au coin de la rue.', 'smokings', 'Alugam-se smokings na esquina.'),
        x('Un ____ avec des baskets, tu es sûr ?', 'smoking', 'Um smoking com tênis, tem certeza?'),
      ],
      explanation: {
        lead: 'Parece inglês, mas no inglês se diz *tuxedo*.',
        blocks: [
          block('Inglês de mentira', 'Outros que só o francês usa.', [
            ['un **parking**', 'um estacionamento'],
          ]),
        ],
      },
    }),
    s('star', 'noun', {
      definition: 'personne très connue du cinéma, du sport ou de la chanson',
      definitionPt: 'pessoa muito famosa do cinema, do esporte ou da música',
      translationPt: 'estrela, celebridade', english: 'star', gender: 'f', topics: ['people', 'hobbies'],
      examples: [
        x('La ____ signe des photos.', 'star', 'A estrela autografa fotos.'),
        x('Deux ____ se cachent derrière leurs lunettes.', 'stars', 'Duas celebridades se escondem atrás dos óculos.'),
        x('Il se prend pour une ____.', 'star', 'Ele se acha uma estrela.'),
      ],
      explanation: {
        lead: 'Sempre feminino, até para homem: **cet acteur est une star**.',
        blocks: [
          block('Sempre feminino', 'Igual a esta.', [
            ['cet homme est une **vedette**', 'este homem é uma celebridade'],
          ]),
        ],
      },
    }),
    s('privilège', 'noun', {
      definition: 'avantage réservé à quelques personnes',
      definitionPt: 'vantagem reservada a algumas pessoas',
      translationPt: 'privilégio', english: 'privilege', gender: 'm', topics: ['people'],
      examples: [
        x('Voir le port la nuit, quel ____ !', 'privilège', 'Ver o porto à noite, que privilégio!'),
        x('Les riches ont des ____.', 'privilèges', 'Os ricos têm privilégios.'),
        x("C'est un ____ de vous recevoir.", 'privilège', 'É um privilégio receber vocês.'),
      ],
      explanation: {
        lead: 'Um "l" só e acento grave: **privilège**.',
        blocks: [
          block('Na história', 'Uma noite de 1789.', [
            ['la fin des **privilèges**', 'o fim dos privilégios'],
          ]),
        ],
      },
    }),
    s('mondain', 'adjective', {
      definition: 'de la haute société et de ses fêtes',
      definitionPt: 'da alta sociedade e das suas festas',
      translationPt: 'mundano, da alta sociedade', english: 'socialite', topics: ['people', 'descriptions'],
      examples: [
        x('Elle déteste les soirées ____.', 'mondaines', 'Ela detesta festas da alta sociedade.'),
        x("C'est l'événement ____ de l'année.", 'mondain', 'É o evento social do ano.'),
        x('Il a des amis très ____.', 'mondains', 'Ele tem amigos muito da alta-roda.'),
      ],
      explanation: {
        lead: 'Do mundo dos convites, não do planeta: esse é **mondial**.',
        blocks: [
          block('Mondain ou mondial', 'Festa ou planeta.', [
            ['la Coupe du monde, un succès **mondial**', 'a Copa do Mundo, um sucesso mundial'],
          ]),
        ],
      },
    }),
    s('chic', 'adjective', {
      definition: 'élégant et de bon goût',
      definitionPt: 'elegante e de bom gosto',
      translationPt: 'chique', english: 'classy', topics: ['clothes', 'descriptions'],
      synonyms: { élégant: 'elegante' },
      examples: [
        x('Tu es très ____ ce soir !', 'chic', 'Você está muito chique esta noite!'),
        x("C'est un quartier ____.", 'chic', 'É um bairro chique.'),
        x('Un manteau simple, mais ____.', 'chic', 'Um casaco simples, mas chique.'),
      ],
      explanation: {
        lead: 'Não muda no feminino: **une robe chic**. Também é "gente boa".',
        blocks: [
          block('Oba!', 'Exclamação antiga.', [
            ['**chic**, on part !', 'oba, vamos partir!'],
          ]),
        ],
      },
    }),
    s('somptueux', 'adjective', {
      definition: 'très beau et très cher',
      definitionPt: 'muito bonito e muito caro',
      translationPt: 'suntuoso', english: 'sumptuous', topics: ['descriptions'],
      antonym: ['modeste', 'modesto'],
      examples: [
        x('La salle est ____.', 'somptueuse', 'A sala é suntuosa.'),
        x('On a servi un dîner ____.', 'somptueux', 'Serviram um jantar suntuoso.', 'pc'),
        x('Des rideaux ____ cachent un mur sale.', 'somptueux', 'Cortinas suntuosas escondem uma parede suja.'),
      ],
      explanation: {
        lead: 'O "p" se ouve: "sõp-tu-ê".',
        blocks: [
          block('Mais simples', 'O que se diz na rua.', [
            ["c'est **super** beau", 'é superbonito'],
          ]),
        ],
      },
    }),
    s('richissime', 'adjective', {
      definition: 'extrêmement riche',
      definitionPt: 'extremamente rico',
      translationPt: 'riquíssimo', english: 'extremely rich', topics: ['money', 'descriptions'],
      examples: [
        x('Son oncle est ____.', 'richissime', 'O tio dele é riquíssimo.'),
        x('Des clients ____ mangent des frites.', 'richissimes', 'Clientes riquíssimos comem batata frita.'),
        x('Une veuve ____ joue au loto.', 'richissime', 'Uma viúva riquíssima joga na loteria.'),
      ],
      explanation: {
        lead: 'O nosso "-íssimo" quase não existe em francês: só em poucas palavras assim.',
        blocks: [
          block('Os raros "-issime"', 'Quase todos de brincadeira.', [
            ['un acteur célébr**issime**', 'um ator famosíssimo'],
          ]),
        ],
      },
    }),
    s('apparemment', 'adverb', {
      definition: "d'après ce qu'on voit ou entend",
      definitionPt: 'pelo que se vê ou se ouve',
      translationPt: 'aparentemente', english: 'apparently', topics: ['communication'],
      examples: [
        x('____, le prince mange ici.', 'Apparemment', 'Aparentemente, o príncipe come aqui.', 'p', { wrong: ['Rarement', 'Lentement', 'Récemment'] }),
        x('Il est riche, ____.', 'apparemment', 'Ele é rico, pelo visto.', 'p', { wrong: ['lentement', 'vivement', 'gravement'] }),
        x('Le bus est ____ mal garé.', 'apparemment', 'O micro-ônibus está, pelo visto, mal estacionado.', 'p', { wrong: ['vivement', 'poliment', 'récemment'] }),
      ],
      explanation: {
        lead: '**-emment** soa "amã": "a-pa-ra-mã".',
        blocks: [
          block('O som de "-emment"', 'Você viu em **évidemment**.', [
            ['évid**emment**', 'evidentemente'],
          ]),
        ],
      },
    }),
    s('volant', 'noun', {
      definition: 'objet rond pour diriger une voiture',
      definitionPt: 'objeto redondo para dirigir um carro',
      translationPt: 'volante', english: 'steering wheel', gender: 'm', topics: ['transport'],
      examples: [
        x('Il lâche le ____ pour saluer !', 'volant', 'Ele larga o volante para acenar!'),
        x('Mets les deux mains sur le ____.', 'volant', 'Ponha as duas mãos no volante.', 'i'),
        x("Je m'endors au ____.", 'volant', 'Estou dormindo ao volante.'),
      ],
      explanation: {
        lead: '**Au volant** é "dirigindo". Também é a peteca do badminton.',
        blocks: [
          block('Outro voo', 'De **voler**.', [
            ['un poisson **volant**', 'um peixe-voador'],
          ]),
        ],
      },
    }),
    s('prestige', 'noun', {
      definition: "admiration qu'on a pour quelque chose",
      definitionPt: 'admiração que se tem por algo',
      translationPt: 'prestígio', english: 'prestige', gender: 'm', topics: ['descriptions'],
      examples: [
        x("Il travaille pour le ____, pas pour l'argent.", 'prestige', 'Ele trabalha pelo prestígio, não pelo dinheiro.'),
        x('Cette course a un grand ____.', 'prestige', 'Esta corrida tem grande prestígio.'),
        x('Une montre de ____, à ce prix ?', 'prestige', 'Um relógio de prestígio, a esse preço?'),
      ],
      explanation: {
        lead: 'O adjetivo é **prestigieux**. Quem faz mágica com as mãos: **prestidigitateur**.',
        blocks: [
          block('O adjetivo', 'No currículo.', [
            ['une école **prestigieuse**', 'uma escola de prestígio'],
          ]),
        ],
      },
    }),
    s('croupier', 'noun', {
      definition: "employé d'un casino, à la table de jeu",
      definitionPt: 'empregado de um cassino, na mesa de jogo',
      translationPt: 'crupiê', english: 'dealer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ ne sourit jamais.', 'croupier', 'O crupiê nunca sorri.'),
        x('Un ____ doit compter très vite.', 'croupier', 'Um crupiê tem que contar muito rápido.'),
        x('Les ____ portent des gants.', 'croupiers', 'Os crupiês usam luvas.'),
      ],
      explanation: {
        lead: 'Feminino **croupière**. A frase dele: **Faites vos jeux !**',
        blocks: [
          block('O bordão', 'Na mesa.', [
            ['rien ne va plus !', 'apostas encerradas!'],
          ]),
        ],
      },
    }),
    s('hasard', 'noun', {
      definition: 'ce qui arrive sans raison',
      definitionPt: 'o que acontece sem motivo',
      translationPt: 'acaso', english: 'chance', gender: 'm', topics: ['time', 'hobbies'],
      examples: [
        x('Je suis entré par ____.', 'hasard', 'Entrei por acaso.', 'pc'),
        x('Le ____ fait bien les choses.', 'hasard', 'O acaso faz bem as coisas.'),
        x('Les jeux de ____ sont dangereux.', 'hasard', 'Os jogos de azar são perigosos.'),
      ],
      explanation: {
        lead: '"H" aspirado: **le hasard**. Falso amigo: "azar" é **la malchance**.',
        blocks: [
          block('Azar ou acaso', 'Não confunda.', [
            ['quelle **malchance** !', 'que azar!'],
          ]),
        ],
      },
    }),
    s('palace', 'noun', {
      definition: 'très grand hôtel de luxe',
      definitionPt: 'hotel muito grande e de luxo',
      translationPt: 'hotel de luxo', english: 'luxury hotel', gender: 'm', topics: ['places'],
      examples: [
        x('Une nuit au ____ coûte une voiture.', 'palace', 'Uma noite no hotel de luxo custa um carro.'),
        x('Les ____ ont des chiens propres.', 'palaces', 'Os hotéis de luxo têm cachorros limpos.'),
        x('On dort dans le bus, devant le ____.', 'palace', 'A gente dorme no micro-ônibus, na frente do hotel de luxo.'),
      ],
      explanation: {
        lead: 'Falso amigo: o palácio do rei é **un palais**.',
        blocks: [
          block('Hotel ou palácio', 'Só um tem recepção.', [
            ['le **palais** du prince', 'o palácio do príncipe'],
          ]),
        ],
      },
    }),
    s('rayer', 'verb', {
      definition: 'faire une marque sur une surface ; aussi, barrer un mot',
      definitionPt: 'fazer uma marca numa superfície; também, cortar uma palavra',
      translationPt: 'arranhar, riscar', english: 'to scratch', topics: ['actions'],
      examples: [
        x('Qui a ____ ma voiture ?', 'rayé', 'Quem arranhou o meu carro?', 'pc'),
        x('____ mon nom de la liste.', 'Rayez', 'Risque o meu nome da lista.', 'i'),
        x('Attention, tu vas ____ la table !', 'rayer', 'Cuidado, você vai arranhar a mesa!', 'inf'),
      ],
      explanation: {
        lead: 'De **raie**, risco. **Rayé** também é "listrado".',
        blocks: [
          block('Listras', 'Na praia de Nice.', [
            ['un pull **rayé**', 'um suéter listrado'],
          ]),
        ],
      },
    }),
    s('jackpot', 'noun', {
      definition: "plus gros prix d'un jeu",
      definitionPt: 'maior prêmio de um jogo',
      translationPt: 'jackpot, bolada', english: 'jackpot', gender: 'm', topics: ['money'],
      examples: [
        x('Elle a touché le ____ !', 'jackpot', 'Ela ganhou a bolada!', 'pc'),
        x('Le ____ augmente chaque jour.', 'jackpot', 'O jackpot aumenta a cada dia.'),
        x("Trois cerises, et c'est le ____.", 'jackpot', 'Três cerejas, e é o jackpot.'),
      ],
      explanation: {
        lead: '**Toucher le jackpot**: ganhar a bolada. Em francês de casa: **le gros lot**.',
        blocks: [
          block('Em francês', 'A sorte grande.', [
            ['gagner le gros **lot**', 'ganhar a sorte grande'],
          ]),
        ],
      },
    }),
    s('dérapage', 'noun', {
      definition: 'moment où une voiture glisse sur la route',
      definitionPt: 'momento em que um carro desliza na pista',
      translationPt: 'derrapagem', english: 'skid', gender: 'm', topics: ['transport'],
      examples: [
        x('Quel ____ dans le virage !', 'dérapage', 'Que derrapagem na curva!'),
        x('Le ____ a fait rire le pilote.', 'dérapage', 'A derrapagem fez o piloto rir.', 'pc'),
        x('Encore un ____ du ministre à la télé.', 'dérapage', 'Mais um deslize do ministro na TV.'),
      ],
      explanation: {
        lead: 'De **déraper**, da neve de Mont-Tremblant. Palavra infeliz em público também é um.',
        blocks: [
          block('De propósito', 'Nos filmes.', [
            ['un **dérapage** contrôlé', 'uma derrapagem controlada'],
          ]),
        ],
      },
    }),
    s('course', 'noun', {
      definition: 'épreuve de vitesse ; aussi, achat',
      definitionPt: 'prova de velocidade; também, compra',
      translationPt: 'corrida, compra', english: 'race', gender: 'f', topics: ['sports', 'money'],
      examples: [
        x('La ____ dure deux heures.', 'course', 'A corrida dura duas horas.'),
        x("J'ai fait les ____ pour le dîner.", 'courses', 'Fiz as compras para o jantar.', 'pc'),
        x('Il a abandonné la ____.', 'course', 'Ele abandonou a corrida.', 'pc'),
      ],
      explanation: {
        lead: 'No plural, com **faire**, é supermercado: **faire les courses**.',
        blocks: [
          block('Corrida ou compras', 'O número muda tudo.', [
            ['une **course** de vélo', 'uma corrida de bicicleta'],
          ]),
        ],
      },
    }),
    s('partie', 'noun', {
      definition: "morceau d'un tout ; aussi, un jeu du début à la fin",
      definitionPt: 'pedaço de um todo; também, um jogo do começo ao fim',
      translationPt: 'parte, partida', english: 'part, game', gender: 'f', topics: ['hobbies', 'descriptions'],
      examples: [
        x('On fait une ____ de cartes ?', 'partie', 'Vamos jogar uma partida de cartas?'),
        x('La première ____ est facile.', 'partie', 'A primeira parte é fácil.'),
        x('Il a gagné trois ____ de suite.', 'parties', 'Ele ganhou três partidas seguidas.', 'pc'),
      ],
      explanation: {
        lead: 'A partida de jogo é **une partie**; a de trem é **un départ**.',
        blocks: [
          block('Fazer parte', 'Com **faire**.', [
            ['je fais **partie** du groupe', 'faço parte do grupo'],
          ]),
        ],
      },
    }),
    s('gagnant', 'noun', {
      definition: 'personne qui a la victoire',
      definitionPt: 'pessoa que tem a vitória',
      translationPt: 'vencedor, ganhador', english: 'winner', gender: 'm', topics: ['people', 'sports'],
      synonyms: { vainqueur: 'vencedor' }, antonym: ['perdant', 'perdedor'],
      examples: [
        x('Et le ____ est... le numéro sept !', 'gagnant', 'E o vencedor é... o número sete!'),
        x("Les ____ paient l'apéritif.", 'gagnants', 'Os ganhadores pagam o aperitivo.'),
        x('Le ____ ne dort plus depuis lundi.', 'gagnant', 'O ganhador não dorme desde segunda.'),
      ],
      explanation: {
        lead: 'Feminino **gagnante**. De **gagner**.',
        blocks: [
          block('O número da sorte', 'Também adjetivo.', [
            ['le numéro **gagnant**', 'o número premiado'],
          ]),
        ],
      },
    }),
    s('perdant', 'noun', {
      definition: "personne qui n'a pas la victoire",
      definitionPt: 'pessoa que não tem a vitória',
      translationPt: 'perdedor', english: 'loser', gender: 'm', topics: ['people', 'sports'],
      antonym: ['gagnant', 'ganhador'],
      examples: [
        x('Le ____ serre la main du champion.', 'perdant', 'O perdedor aperta a mão do campeão.'),
        x('Les ____ rentrent à pied.', 'perdants', 'Os perdedores voltam a pé.'),
        x('Quel mauvais ____ !', 'perdant', 'Que mau perdedor!'),
      ],
      explanation: {
        lead: 'Você viu **un mauvais perdant** em Dakar. Aqui há muitos.',
        blocks: [
          block('Bom espírito', 'O contrário.', [
            ['un bon **perdant**', 'um bom perdedor'],
          ]),
        ],
      },
    }),
    s('remettre', 'verb', {
      definition: "mettre à nouveau ; aussi, donner à quelqu'un",
      definitionPt: 'pôr de novo; também, entregar a alguém',
      translationPt: 'recolocar, entregar', english: 'to put back, to hand', topics: ['actions'],
      examples: [
        x('Le prince ____ la coupe au pilote.', 'remet', 'O príncipe entrega a taça ao piloto.'),
        x('____ ça à sa place !', 'Remets', 'Ponha isso de volta no lugar!', 'i'),
        x('On a ____ la réunion à lundi.', 'remis', 'Adiaram a reunião para segunda.', 'pc'),
      ],
      explanation: {
        lead: '**re** + **mettre**: pôr de novo, entregar e adiar.',
        blocks: [
          block('Recuperar-se', 'Com **se**.', [
            ["elle s'est **remise** de sa grippe", 'ela se recuperou da gripe'],
          ]),
        ],
      },
    }),
    s('régler', 'verb', {
      definition: 'payer ; aussi, trouver la solution',
      definitionPt: 'pagar; também, achar a solução',
      translationPt: 'pagar, resolver', english: 'to settle', topics: ['money', 'actions'],
      synonyms: { payer: 'pagar' },
      examples: [
        x('Vous ____ par carte ?', 'réglez', 'O senhor paga com cartão?'),
        x("C'est ____, n'en parlons plus.", 'réglé', 'Está resolvido, não falemos mais nisso.', 'pc'),
        x('Je ____ le siège avant de conduire.', 'règle', 'Regulo o banco antes de dirigir.'),
      ],
      explanation: {
        lead: 'É a palavra do garçom e do lojista: **Vous réglez comment ?**',
        blocks: [
          block('Ajuste de contas', 'Coisa de filme.', [
            ['**régler** ses comptes', 'acertar as contas'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Faites vos jeux !', {
      definition: 'phrase du croupier avant de lancer la boule',
      definitionPt: 'A bolinha vai girar, e ele olha para você.',
      translationPt: 'façam suas apostas!', english: 'Place your bets!', topics: ['money'],
      example: { text: 'Mesdames et messieurs, faites vos ____ !', answer: 'jeux', wrong: ['jeu', 'joues', 'yeux'], pt: 'Senhoras e senhores, façam suas apostas!' },
      explanation: {
        lead: 'Depois vem a segunda frase: **rien ne va plus**, "ninguém aposta mais".',
        blocks: [
          block('Depois', 'A bolinha já gira.', [
            ['**rien** ne va plus !', 'apostas encerradas!'],
          ]),
        ],
      },
    }),
    p('Ça passe ou ça casse', {
      definition: 'quand on prend un risque sans plan B',
      definitionPt: 'Ela tenta estacionar a limusine na vaga do micro-ônibus.',
      translationPt: 'ou vai ou racha', english: "It's make or break", topics: ['actions'],
      example: { text: 'Je mise tout : ça passe ou ça ____ !', answer: 'casse', wrong: ['cassé', 'chasse', 'classe'], pt: 'Aposto tudo: ou vai ou racha!' },
      explanation: {
        lead: '**Casser** é quebrar. Rima e risco.',
        blocks: [
          block('Quebrar', 'O verbo.', [
            ["j'ai **cassé** un verre", 'quebrei um copo'],
          ]),
        ],
      },
    }),
    p("Rouler sur l'or", {
      definition: 'être très riche',
      definitionPt: 'O vizinho comprou o terceiro iate.',
      translationPt: 'nadar em dinheiro', english: 'To be rolling in money', topics: ['money'],
      example: { text: "Avec ce salaire, on ne roule pas sur l'____ !", answer: 'or', wrong: ['ours', 'os', 'hors'], pt: 'Com esse salário, a gente não nada em dinheiro!' },
      explanation: {
        lead: 'O português nada, o francês roda: **rouler** é andar sobre rodas.',
        blocks: [
          block('Rodar', 'No carro.', [
            ['tu **roules** trop vite', 'você está indo rápido demais'],
          ]),
        ],
      },
    }),
    p("Jeter l'argent par les fenêtres", {
      definition: 'dépenser beaucoup pour rien',
      definitionPt: 'Ele comprou champanhe para lavar o carro.',
      translationPt: 'jogar dinheiro pela janela', english: 'To throw money down the drain', topics: ['money'],
      example: { text: "Laver un bus au champagne, c'est jeter l'argent par les ____ !", answer: 'fenêtres', wrong: ['fenêtre', 'ancêtres', 'enquêtes'], pt: 'Lavar um micro-ônibus com champanhe é jogar dinheiro pela janela!' },
      explanation: {
        lead: 'Quase igual ao português, só que com muitas janelas.',
        blocks: [
          block('Jogar', 'O verbo.', [
            ['ne **jette** pas ça !', 'não jogue isso fora!'],
          ]),
        ],
      },
    }),
    p('Coûter les yeux de la tête', {
      definition: 'être très cher',
      definitionPt: 'Um café, uma água e duas azeitonas.',
      translationPt: 'custar os olhos da cara', english: 'To cost an arm and a leg', topics: ['money'],
      example: { text: "Ce café m'a coûté les ____ de la tête.", answer: 'yeux', wrong: ['œil', 'jeux', 'cheveux'], pt: 'Este café me custou os olhos da cara.' },
      explanation: {
        lead: 'Olhos da cabeça, não da cara. Também se diz **coûter un bras**, um braço.',
        blocks: [
          block('Um braço', 'A outra parte do corpo.', [
            ['ça coûte un **bras** !', 'custa um braço!'],
          ]),
        ],
      },
    }),
    p('Avoir le vent en poupe', {
      definition: 'réussir de mieux en mieux',
      definitionPt: 'O piloto ganhou a quarta corrida seguida.',
      translationPt: 'estar com tudo, de vento em popa', english: 'To be on a roll', topics: ['sports'],
      example: { text: 'Ce pilote a le vent en ____ cette année.', answer: 'poupe', wrong: ['pouce', 'poupée', 'soupe'], pt: 'Este piloto está com tudo este ano.' },
      explanation: {
        lead: 'Marinheiros, claro: com vento atrás, o barco voa.',
        blocks: [
          block('O contrário', 'Vento na cara.', [
            ['avoir le **vent** contre soi', 'ter o vento contra'],
          ]),
        ],
      },
    }),
    p('Quitte ou double', {
      definition: 'quand on risque tout pour gagner plus',
      definitionPt: 'Ele ganhou cem e olha a roleta de novo.',
      translationPt: 'tudo ou nada', english: 'Double or nothing', topics: ['money'],
      example: { text: 'Je joue encore une fois : quitte ou ____ !', answer: 'double', wrong: ['doubler', 'trouble', 'diable'], pt: 'Jogo mais uma vez: tudo ou nada!' },
      explanation: {
        lead: 'Ou ficamos quites (**quitte**), ou eu ganho o dobro.',
        blocks: [
          block('Quites', 'Sem dever nada.', [
            ['on est **quittes**', 'estamos quites'],
          ]),
        ],
      },
    }),
    p('Sur les chapeaux de roues', {
      definition: 'très vite, dès le début',
      definitionPt: 'A corrida mal começou, e já são três na frente.',
      translationPt: 'cantando pneu, a todo vapor', english: 'At breakneck speed', topics: ['transport'],
      example: { text: 'Il a démarré sur les ____ de roues.', answer: 'chapeaux', wrong: ['chapeau', 'châteaux', 'chameaux'], pt: 'Ele arrancou cantando pneu.' },
      explanation: {
        lead: 'O "chapéu" da roda é a calota, que toca o chão na curva.',
        blocks: [
          block('Chapéus', 'O sentido comum.', [
            ['un **chapeau** de paille', 'um chapéu de palha'],
          ]),
        ],
      },
    }),
    p("L'habit ne fait pas le moine", {
      definition: 'il ne faut pas juger une personne à ses vêtements',
      definitionPt: 'O homem de chinelo é o dono do hotel.',
      translationPt: 'o hábito não faz o monge', english: "Don't judge a book by its cover", topics: ['clothes'],
      example: { text: "En tongs ? L'____ ne fait pas le moine.", answer: 'habit', wrong: ['habits', 'habitat', 'esprit'], pt: 'De chinelo? O hábito não faz o monge.' },
      explanation: {
        lead: 'Igualzinho ao português, até o monge.',
        blocks: [
          block('Roupa', 'Hoje se usa mais...', [
            ['mes **vêtements**', 'as minhas roupas'],
          ]),
        ],
      },
    }),
    p('Avoir la folie des grandeurs', {
      definition: 'vouloir toujours plus grand et plus cher',
      definitionPt: 'Ele quer uma piscina dentro da piscina.',
      translationPt: 'ter mania de grandeza', english: 'To have delusions of grandeur', topics: ['people'],
      example: { text: 'Un yacht pour deux ? Tu as la ____ des grandeurs !', answer: 'folie', wrong: ['folies', 'fou', 'foule'], pt: 'Um iate para dois? Você tem mania de grandeza!' },
      explanation: {
        lead: 'É também o nome de uma comédia francesa famosíssima, de 1971.',
        blocks: [
          block('Louco', 'A família.', [
            ['**fou**, **folle**, la **folie**', 'louco, louca, a loucura'],
          ]),
        ],
      },
    }),
    p('Mettre le paquet', {
      definition: 'faire un très grand effort',
      definitionPt: 'Último dia de treino antes da corrida.',
      translationPt: 'dar tudo de si, caprichar', english: 'To go all out', topics: ['actions'],
      example: { text: 'Dernier tour : on met le ____ !', answer: 'paquet', wrong: ['paquets', 'piquet', 'parquet'], pt: 'Última volta: a gente dá tudo!' },
      explanation: {
        lead: '**Le paquet** é o pacote inteiro: nada fica guardado.',
        blocks: [
          block('O pacote', 'Nos correios.', [
            ['un **paquet** cadeau', 'um pacote de presente'],
          ]),
        ],
      },
    }),
    p('Être fauché comme les blés', {
      definition: 'ne plus avoir un sou',
      definitionPt: 'Ele saiu do cassino sem a carteira e sem o casaco.',
      translationPt: 'estar liso, sem um tostão', english: 'To be flat broke', topics: ['money'],
      example: { text: 'Paie pour moi, je suis fauché comme les ____.', answer: 'blés', wrong: ['blé', 'clés', 'plis'], pt: 'Pague para mim, estou sem um tostão.' },
      explanation: {
        lead: '**Faucher** é ceifar. E **le blé** é gíria para dinheiro: lembra de Caraquet?',
        blocks: [
          block('Só a primeira parte', 'No dia a dia.', [
            ['je suis **fauché**', 'estou duro'],
          ]),
        ],
      },
    }),
    p('Griller un feu rouge', {
      definition: "ne pas s'arrêter quand il faut",
      definitionPt: 'Um carrão atravessa o cruzamento sem olhar.',
      translationPt: 'furar o sinal vermelho', english: 'To run a red light', topics: ['transport'],
      example: { text: 'Il est interdit de ____ un feu rouge, même en limousine.', answer: 'griller', wrong: ['grillé', 'grille', 'briller'], pt: 'É proibido furar o sinal vermelho, mesmo de limusine.' },
      explanation: {
        lead: '**Griller** é grelhar: o sinal "queimado".',
        blocks: [
          block('Na grelha', 'O sentido de churrasco.', [
            ['du poisson **grillé**', 'peixe grelhado'],
          ]),
        ],
      },
    }),
    p('La chance du débutant', {
      definition: 'quand on gagne la première fois sans rien savoir',
      definitionPt: 'Você põe uma ficha qualquer e a bolinha para nela.',
      translationPt: 'sorte de principiante', english: "Beginner's luck", topics: ['hobbies'],
      example: { text: "Trois fois de suite ? C'est la chance du ____ !", answer: 'débutant', wrong: ['début', 'débutants', 'détective'], pt: 'Três vezes seguidas? É sorte de principiante!' },
      explanation: {
        lead: '**Débutant**: de **début**, começo.',
        blocks: [
          block('Começo', 'A raiz.', [
            ['au **début**', 'no começo'],
          ]),
        ],
      },
    }),
    p('Bon débarras !', {
      definition: "quand une chose ou une personne agaçante s'en va",
      definitionPt: 'O exibido vai embora no carro barulhento.',
      translationPt: 'já vai tarde!', english: 'Good riddance!', topics: ['feelings'],
      example: { text: 'Il est parti sans payer ? Bon ____ !', answer: 'débarras', wrong: ['débarque', 'embarras', 'débat'], pt: 'Ele foi embora sem pagar? Já vai tarde!' },
      explanation: {
        lead: 'Do verbo **se débarrasser de**, "livrar-se de".',
        blocks: [
          block('O quartinho', 'O que se guarda sem usar.', [
            ['un **débarras**', 'um quarto de despejo'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('monaco-parking', 'Garer le bus devant le casino', {
      cefr: 'B2',
      summaryPt: 'Na porta do cassino: a vaga, o preço e um milionário que quer comprar o micro-ônibus',
      topics: ['transport', 'money'],
      dialogue: {
        scene: 'Un voiturier en gants blancs regarde ton bus jaune, puis te regarde.',
        scenePt: 'Um manobrista de luvas brancas olha para o seu micro-ônibus amarelo e depois para você.',
        partner: { name: 'Enzo, voiturier du casino', icon: '🧤' },
        turns: [
          { speaker: 'them', text: "Bonsoir, monsieur. C'est... une œuvre d'art ?", pt: 'Boa noite, senhor. É... uma obra de arte?' },
          { speaker: 'you', text: "C'est mon bus. Le bus est ____ mal garé.", answer: 'apparemment', wrong: ['vivement', 'poliment', 'récemment'], pt: 'É o meu micro-ônibus. O micro-ônibus está, pelo visto, mal estacionado.' },
          { speaker: 'them', text: 'Mal garé ? Vous bloquez trois limousines et un prince !', pt: 'Mal estacionado? O senhor está bloqueando três limusines e um príncipe!' },
          { speaker: 'you', text: 'Désolé ! Le bus ne ____ pas !', answer: 'démarre', wrong: ['démarrer', 'démarrons', 'démarrez'], pt: 'Desculpe! O micro-ônibus não pega!' },
          { speaker: 'them', text: 'Ne touchez à rien. Je vais pousser. Vous, tenez le volant.', pt: 'Não toque em nada. Eu empurro. O senhor segure o volante.' },
          { speaker: 'you', text: "D'accord. Et si je descends la rue en marche arrière ?", pt: 'Certo. E se eu descer a rua de ré?', wrong: ["D'accord. Et si je descendre la rue en marche arrière ?", "D'accord. Et si je descends la roue en marche arrière ?", "D'accord. Et si je descendrai la rue en arrière marche ?"] },
          { speaker: 'them', text: "Surtout pas ! C'est le virage du Grand Prix !", pt: 'De jeito nenhum! É a curva do Grande Prêmio!' },
          { speaker: 'you', text: "Il ____ vers la ligne d'arrivée. Et moi, je recule !", answer: 'fonce', wrong: ['foncer', 'fonçons', 'foncez'], pt: 'Ele dispara para a linha de chegada. E eu, ando para trás!' },
          { speaker: 'them', text: "Vous êtes drôle. Une place ici coûte cent euros l'heure.", pt: 'O senhor é engraçado. Uma vaga aqui custa cem euros a hora.' },
          { speaker: 'you', text: 'Cent euros ? Ce café va me ____ !', answer: 'ruiner', wrong: ['ruine', 'ruinons', 'ruinez'], pt: 'Cem euros? Este café vai me arruinar!' },
          { speaker: 'them', text: "Pour le café, c'est le même prix, mais avec une olive.", pt: 'Pelo café, é o mesmo preço, mas com uma azeitona.' },
          { speaker: 'you', text: "Laver un bus au champagne, c'est jeter l'argent par les ____ !", answer: 'fenêtres', wrong: ['fenêtre', 'ancêtres', 'enquêtes'], pt: 'Lavar um micro-ônibus com champanhe é jogar dinheiro pela janela!' },
          { speaker: 'them', text: "Attendez... L'homme en tongs, là-bas, regarde votre bus.", pt: 'Espere... Aquele homem de chinelo está olhando para o seu micro-ônibus.' },
          { speaker: 'you', text: 'Lui ? Ce ____ porte des tongs.', answer: 'millionnaire', wrong: ['millionnaires', 'million', 'milliard'], pt: 'Ele? Este milionário usa chinelo de dedo.' },
          { speaker: 'them', text: "Il en a trois. Il veut l'acheter. Il propose un yacht !", pt: 'Ele tem três. Ele quer comprá-lo. Está oferecendo um iate!' },
          { speaker: 'you', text: "Mon bus n'est pas à vendre. Il a traversé l'Afrique !", pt: 'O meu micro-ônibus não está à venda. Ele atravessou a África!', wrong: ["Mon bus n'est pas à vendu. Il a traversé l'Afrique !", "Mon bus n'est pas de vente. Il est traversé l'Afrique !", "Mon bus n'est pas à vendre. Il a traverser l'Afrique !"] },
          { speaker: 'them', text: 'Vous refusez un yacht ?', pt: 'O senhor recusa um iate?' },
          { speaker: 'you', text: 'Un yacht ne monte pas les montagnes. Mais merci !', pt: 'Um iate não sobe montanha. Mas obrigado!', wrong: ['Un yacht ne monter pas les montagnes. Mais merci !', 'Un yacht ne monte pas les montagne. Mais merci !', 'Une yacht ne monte pas les montagnes. Mes merci !'] },
          { speaker: 'them', text: "Vous me plaisez. Garez-vous là, c'est gratuit pour les fous.", pt: 'Gostei do senhor. Estacione ali, é de graça para os loucos.' },
          { speaker: 'you', text: "En tongs ? L'____ ne fait pas le moine.", answer: 'habit', wrong: ['habits', 'habitat', 'esprit'], pt: 'De chinelo? O hábito não faz o monge.' },
          { speaker: 'them', text: 'Exactement. Bonne chance au casino, et gardez vos chaussures !', pt: 'Exatamente. Boa sorte no cassino, e guarde os sapatos!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Maxence, le croupier, t'invite à sa table. Tu penses que le casino gagne toujours, et tu le lui dis.",
      scenePt: 'O Maxence, o crupiê, convida você para a mesa dele. Você acha que o cassino sempre ganha, e diz isso a ele.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Bonsoir. Rouge ou noir ?', pt: 'Boa noite. Vermelho ou preto?' },
        { speaker: 'you', text: 'Bonsoir ! Le ____ ne sourit jamais. Vous non plus ?', answer: 'croupier', wrong: ['croupiers', 'croisière', 'croûte'], pt: 'Boa noite! O crupiê nunca sorri. O senhor também não?' },
        { speaker: 'them', text: 'Je souris le dimanche, à huit heures, seul. Votre mise ?', pt: 'Sorrio aos domingos, às oito horas, sozinho. A sua aposta?' },
        { speaker: 'you', text: "Avant, j'ai une question. Combien de clients gagnent ?", pt: 'Antes, tenho uma pergunta. Quantos clientes ganham?', wrong: ["Avant, j'ai un question. Combien de clients gagnent ?", "Avant, j'ai une question. Combien des clients gagne ?", 'Avant, je suis une question. Combien de clients gagnent ?'] },
        { speaker: 'them', text: 'Beaucoup. Parfois. Un peu. Avant minuit.', pt: 'Muitos. Às vezes. Um pouco. Antes da meia-noite.' },
        { speaker: 'you', text: "Avec ce salaire, on ne roule pas sur l'____ !", answer: 'or', wrong: ['ours', 'os', 'hors'], pt: 'Com esse salário, a gente não nada em dinheiro!' },
        { speaker: 'them', text: 'Le casino offre du rêve. Le rêve a un prix.', pt: 'O cassino oferece sonho. O sonho tem um preço.' },
        { speaker: 'you', text: "Les ____ n'ont pas d'horloge. C'est pour qu'on oublie l'heure !", answer: 'casinos', wrong: ['casino', 'cabines', 'câlins'], pt: 'Os cassinos não têm relógio. É para a gente esquecer a hora!' },
        { speaker: 'them', text: "Vous observez bien. Nous n'avons pas de fenêtres non plus.", pt: 'O senhor observa bem. Também não temos janelas.' },
        { speaker: 'you', text: "À mon avis, c'est un piège très élégant.", pt: 'Na minha opinião, é uma armadilha muito elegante.', wrong: ["À mon avis, c'est une piège très élégant.", "À mon avis, c'est un piège très élégante.", "Dans mon avis, c'est un piège trop élégance."] },
        { speaker: 'them', text: "Personne n'est obligé d'entrer, monsieur.", pt: 'Ninguém é obrigado a entrar, senhor.' },
        { speaker: 'you', text: "C'est vrai. Mais les jeux de ____ sont dangereux.", answer: 'hasard', wrong: ['hasards', 'hamac', 'hangar'], pt: 'É verdade. Mas os jogos de azar são perigosos.' },
        { speaker: 'them', text: 'Je le dis à ma mère, qui joue au loto tous les jours.', pt: 'Digo isso à minha mãe, que joga na loteria todos os dias.' },
        { speaker: 'you', text: "Le jeu l'a ____. Votre mère va bien ?", answer: 'ruiné', wrong: ['ruinent', 'ruiner', 'ruinons'], pt: 'O jogo o arruinou. A sua mãe está bem?' },
        { speaker: 'them', text: 'Elle perd deux euros et gagne un café avec ses amies.', pt: 'Ela perde dois euros e ganha um café com as amigas.' },
        { speaker: 'you', text: "Voilà ! Le problème, ce n'est pas le jeu, c'est de ne pas savoir s'arrêter.", pt: 'Pronto! O problema não é o jogo, é não saber parar.', wrong: ["Voilà ! Le problème, ce n'est pas le jeu, c'est de ne pas savoir s'arrête.", "Voilà ! Le problème, ce n'est pas la jeu, c'est de ne savoir pas s'arrêter.", "Voilà ! La problème, ce n'est pas le jeu, c'est de ne pas connaître s'arrêter."] },
        { speaker: 'them', text: 'Vous parlez comme un sage. Et vous jouez comment ?', pt: 'O senhor fala como um sábio. E joga como?' },
        { speaker: 'you', text: 'Il me reste un seul ____. Je le garde en souvenir.', answer: 'jeton', wrong: ['jetons', 'jet', 'piéton'], pt: 'Só me resta uma ficha. Vou guardar de lembrança.' },
        { speaker: 'them', text: 'Un seul ? Et si le sept sort ?', pt: 'Uma só? E se sair o sete?' },
        { speaker: 'you', text: "Alors je dirai que c'est la vie, et je mangerai une glace.", pt: 'Então vou dizer que é a vida e tomar um sorvete.', wrong: ["Alors je dirai que c'est la vie, et je mangerais une glace hier.", "Alors je dirais que c'est la vie, et je mange une glace hier.", "Alors je dirai que c'est le vie, et je mangerai un glace."] },
        { speaker: 'them', text: 'Le sept, rouge... Il est sorti. Vous auriez gagné trois mille euros.', pt: 'Sete, vermelho... Saiu. O senhor teria ganhado três mil euros.' },
        { speaker: 'you', text: 'Quel mauvais ____ !', answer: 'perdant', wrong: ['perdants', 'pédale', 'versant'], pt: 'Que mau perdedor!' },
        { speaker: 'them', text: 'Au contraire. Vous êtes le premier client qui me fait sourire.', pt: 'Pelo contrário. O senhor é o primeiro cliente que me faz sorrir.' },
      ],
    },
    {
      scene: "Un jeune héritier veut jouer sa voiture à la roulette. Maxence et toi, vous essayez de l'en empêcher.",
      scenePt: 'Um jovem herdeiro quer apostar o carro na roleta. Você e o Maxence tentam impedi-lo.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Regardez ce jeune homme. Il pose des clés sur la table.', pt: 'Olhe aquele rapaz. Está pondo chaves na mesa.' },
        { speaker: 'you', text: 'Il a ____ sa montre ! Et maintenant, sa voiture ?', answer: 'misé', wrong: ['misez', 'misions', 'misent'], pt: 'Ele apostou o relógio! E agora, o carro?' },
        { speaker: 'them', text: 'Le bolide rouge, dehors. Un cadeau de son père.', pt: 'O carrão vermelho, lá fora. Presente do pai.' },
        { speaker: 'you', text: "Vous pouvez refuser, non ? C'est vous, le croupier.", pt: 'O senhor pode recusar, não? O crupiê é o senhor.', wrong: ["Vous pouvez refuser, non ? C'est tu, le croupier.", "Vous pouvez refusez, non ? C'est vous, le croupier.", "Vous peuvent refuser, non ? C'est vous, le croupier."] },
        { speaker: 'them', text: 'Les clés ne sont pas des jetons. Mais il insiste.', pt: 'Chaves não são fichas. Mas ele insiste.' },
        { speaker: 'you', text: "Monsieur, attendez ! C'est un ____ risqué.", answer: 'pari', wrong: ['paris', 'paroi', 'parti'], pt: 'Senhor, espere! É uma aposta arriscada.' },
        { speaker: 'them', text: "Il répond qu'il a de la chance depuis sa naissance.", pt: 'Ele responde que tem sorte desde que nasceu.' },
        { speaker: 'you', text: "Trois fois de suite ? C'est la chance du ____ !", answer: 'débutant', wrong: ['début', 'débutants', 'détective'], pt: 'Três vezes seguidas? É sorte de principiante!' },
        { speaker: 'them', text: "Il dit que s'il gagne, il offre du champagne à toute la salle.", pt: 'Ele diz que, se ganhar, oferece champanhe para a sala toda.' },
        { speaker: 'you', text: "Ce ____ coûte plus que mon loyer. Et s'il perd ?", answer: 'champagne', wrong: ['champagnes', 'champion', 'campagne'], pt: 'Este champanhe custa mais que o meu aluguel. E se ele perder?' },
        { speaker: 'them', text: "S'il perd, il rentre à pied. Quinze kilomètres.", pt: 'Se perder, volta a pé. Quinze quilômetros.' },
        { speaker: 'you', text: "Écoutez, je l'ai fait en Afrique. Quinze kilomètres, c'est long.", pt: 'Escute, eu já fiz isso na África. Quinze quilômetros é longe.', wrong: ["Écoutez, je l'ai faire en Afrique. Quinze kilomètres, c'est long.", "Écoutez, je l'ai fait en Afrique. Quinze kilomètres, c'est longue.", "Écoutez, je l'ai fait à l'Afrique. Quinze kilomètre, c'est long."] },
        { speaker: 'them', text: 'Il hésite. Il regarde ses chaussures. Continuez !', pt: 'Ele está hesitando. Olha para os sapatos. Continue!' },
        { speaker: 'you', text: 'Votre père va être furieux. Les ____ se disputent le tapis.', answer: 'héritiers', wrong: ['héritier', 'héritages', 'hérétiques'], pt: 'O seu pai vai ficar furioso. Os herdeiros brigam pelo tapete.' },
        { speaker: 'them', text: 'Il rit. Il dit que sa sœur prendra le tapis, elle est terrible.', pt: 'Ele ri. Diz que a irmã vai ficar com o tapete, ela é terrível.' },
        { speaker: 'you', text: 'Gardez vos clés et votre dignité. Arrête de ____ !', answer: 'frimer', wrong: ['frime', 'frimons', 'frimez'], pt: 'Guarde as chaves e a sua dignidade. Pare de se exibir!' },
        { speaker: 'them', text: 'Il reprend les clés ! Mais il veut miser sa cravate.', pt: 'Ele pegou as chaves de volta! Mas quer apostar a gravata.' },
        { speaker: 'you', text: "Je déteste les ____. Ça, je peux l'accepter.", answer: 'cravates', wrong: ['cravate', 'crevettes', 'crevasses'], pt: 'Detesto gravatas. Isso eu posso aceitar.' },
        { speaker: 'them', text: 'Rouge... Il a perdu. Il me donne sa cravate. Elle est affreuse.', pt: 'Vermelho... Perdeu. Está me dando a gravata. É horrorosa.' },
        { speaker: 'you', text: "Les ____ paient l'apéritif. C'est la règle !", answer: 'gagnants', wrong: ['gagnant', 'gants', 'garçons'], pt: 'Os ganhadores pagam o aperitivo. É a regra!' },
        { speaker: 'them', text: "Alors c'est moi qui paie. Pour une fois, le casino a perdu !", pt: 'Então quem paga sou eu. Pela primeira vez, o cassino perdeu!' },
        { speaker: 'you', text: 'On peut dire que tout le monde a gagné, ce soir.', pt: 'Podemos dizer que todo mundo ganhou esta noite.', wrong: ['On peut dire que tout le monde ont gagné, ce soir.', 'On peut dire que toute le monde a gagné, ce soir.', 'On peut dire que tous le monde a gagner, ce soir.'] },
      ],
    },
  ],
}
