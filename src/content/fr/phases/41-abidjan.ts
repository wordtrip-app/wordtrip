import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 41: Abidjan. Skyscrapers, traffic, shared flats, jobs and phones: the big modern city.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:17'].boss

export const phase41: Phase = {
  id: 'fr:b1:17',
  number: 41,
  cefr: 'B1',
  city: 'Abidjan',
  region: 'Costa do Marfim',
  arrival: 'Depois de tantas dunas e aldeias, arranha-céus. Abidjan buzina em três ritmos, e o micro-ônibus leva uma hora para andar um quarteirão.',
  senses: [
    s('loger', 'verb', {
      definition: 'habiter quelque part pour un temps',
      definitionPt: 'morar em algum lugar por um tempo',
      translationPt: 'hospedar-se, alojar', english: 'to stay', topics: ['actions', 'home'],
      examples: [
        x('On ____ chez une amie de Prisca.', 'loge', 'A gente está hospedado na casa de uma amiga da Prisca.'),
        x('Elle a ____ dix cousins cet été.', 'logé', 'Ela alojou dez primos neste verão.', 'pc'),
        x('Où vas-tu ____ ?', 'loger', 'Onde você vai se hospedar?', 'inf'),
      ],
      explanation: {
        lead: 'Mais provisório que **habiter**. O nome é **le logement**, a moradia.',
        blocks: [
          block('Procura-se', 'Palavra de anúncio.', [
            ['un **logement** étudiant', 'uma moradia estudantil'],
          ]),
        ],
      },
    }),
    s('emménager', 'verb', {
      definition: "s'installer dans une nouvelle maison",
      definitionPt: 'instalar-se numa casa nova',
      translationPt: 'mudar-se (para)', english: 'to move in', topics: ['actions', 'home'],
      antonym: ['déménager', 'mudar-se (de)'],
      examples: [
        x("J'____ samedi, apporte des pizzas !", 'emménage', 'Eu me mudo no sábado, traga pizzas!'),
        x('Ils ont ____ au dixième étage.', 'emménagé', 'Eles se mudaram para o décimo andar.', 'pc'),
        x('Quand peut-on ____ ?', 'emménager', 'Quando a gente pode se mudar?', 'inf'),
      ],
      explanation: {
        lead: '**Emménager** é entrar na casa nova; **déménager**, sair da velha.',
        blocks: [
          block('Entrar e sair', 'O mesmo caminhão.', [
            ['**em**ménager', 'mudar-se para'],
            ['**dé**ménager', 'mudar-se de'],
          ]),
        ],
      },
    }),
    s('déménager', 'verb', {
      definition: 'quitter sa maison pour une autre',
      definitionPt: 'deixar a sua casa por outra',
      translationPt: 'mudar-se (de)', english: 'to move out', topics: ['actions', 'home'],
      antonym: ['emménager', 'mudar-se (para)'],
      examples: [
        x('On ____ à cause du bruit.', 'déménage', 'A gente está se mudando por causa do barulho.'),
        x('Il a ____ trois fois en un an.', 'déménagé', 'Ele se mudou três vezes em um ano.', 'pc'),
        x("Tu m'aides à ____ ?", 'déménager', 'Você me ajuda a fazer a mudança?', 'inf'),
      ],
      explanation: {
        lead: 'Na gíria, música que **déménage** é a que arrebenta.',
        blocks: [
          block('Que som!', 'Os móveis dançam.', [
            ['ça **déménage** !', 'isso arrebenta!'],
          ]),
        ],
      },
    }),
    s('klaxonner', 'verb', {
      definition: 'faire du bruit avec sa voiture pour prévenir',
      definitionPt: 'fazer barulho com o carro para avisar',
      translationPt: 'buzinar', english: 'to honk', topics: ['actions', 'transport'],
      examples: [
        x('Ici, on ____ pour dire bonjour.', 'klaxonne', 'Aqui, a gente buzina para dizer oi.'),
        x('Il a ____ sous ma fenêtre.', 'klaxonné', 'Ele buzinou debaixo da minha janela.', 'pc'),
        x("Inutile de ____, c'est rouge !", 'klaxonner', 'Não adianta buzinar, está vermelho!', 'inf'),
      ],
      explanation: {
        lead: 'De **Klaxon**, uma marca que virou palavra.',
        blocks: [
          block('Marcas que viraram palavras', 'Como gilete.', [
            ['un **frigo**, un **klaxon**', 'uma geladeira, uma buzina'],
          ]),
        ],
      },
    }),
    s('stationner', 'verb', {
      definition: 'laisser sa voiture au bord de la rue',
      definitionPt: 'deixar o carro na beira da rua',
      translationPt: 'estacionar', english: 'to park', topics: ['actions', 'transport'],
      examples: [
        x('Il est interdit de ____ ici.', 'stationner', 'É proibido estacionar aqui.', 'inf'),
        x('Un camion ____ devant la porte.', 'stationne', 'Um caminhão está estacionado na frente da porta.'),
        x('Ils ont ____ sur le trottoir.', 'stationné', 'Eles estacionaram na calçada.', 'pc'),
      ],
      explanation: {
        lead: 'É a palavra das placas. No dia a dia: **se garer**.',
        blocks: [
          block('Na placa', 'Olho no guincho!', [
            ['**stationnement** interdit', 'proibido estacionar'],
          ]),
        ],
      },
    }),
    s('garer', 'verb', {
      definition: "mettre sa voiture à un endroit et l'arrêter",
      definitionPt: 'pôr o carro num lugar e pará-lo',
      translationPt: 'estacionar', english: 'to park', topics: ['actions', 'transport'],
      synonyms: { stationner: 'estacionar' },
      examples: [
        x("J'ai ____ le bus près du marché.", 'garé', 'Estacionei o micro-ônibus perto da feira.', 'pc'),
        x('Tu ____ ta moto où ?', 'gares', 'Onde você estaciona a sua moto?'),
        x('Impossible de ____ ce monstre !', 'garer', 'Impossível estacionar este monstro!', 'inf'),
      ],
      explanation: {
        lead: 'Sem dizer o quê, vira **se garer**: **je me gare ici**.',
        blocks: [
          block('Com ou sem "se"', 'O carro ou eu.', [
            ['je **gare** la voiture', 'estaciono o carro'],
            ['je me **gare**', 'estaciono'],
          ]),
        ],
      },
    }),
    s('employer', 'verb', {
      definition: "donner du travail à quelqu'un ; aussi, utiliser",
      definitionPt: 'dar trabalho a alguém; também, utilizar',
      translationPt: 'empregar', english: 'to employ', topics: ['actions', 'work'],
      examples: [
        x('Ce garage ____ douze personnes.', 'emploie', 'Esta oficina emprega doze pessoas.'),
        x('Elle a ____ un mot bizarre.', 'employé', 'Ela usou uma palavra esquisita.', 'pc'),
        x('On veut ____ des jeunes.', 'employer', 'A gente quer empregar jovens.', 'inf'),
      ],
      explanation: {
        lead: 'O "y" vira "i": **j\'emploie**, **nous employons**.',
        blocks: [
          block('Emprego', 'O nome.', [
            ['chercher un **emploi**', 'procurar emprego'],
          ]),
        ],
      },
    }),
    s('recruter', 'verb', {
      definition: 'chercher et engager de nouvelles personnes',
      definitionPt: 'procurar e contratar novas pessoas',
      translationPt: 'recrutar, contratar', english: 'to recruit', topics: ['actions', 'work'],
      examples: [
        x("L'agence ____ trois livreurs.", 'recrute', 'A agência está contratando três entregadores.'),
        x("On m'a ____ en deux minutes.", 'recruté', 'Me contrataram em dois minutos.', 'pc'),
        x("Ils veulent ____ quelqu'un de calme.", 'recruter', 'Eles querem contratar alguém calmo.', 'inf'),
      ],
      explanation: {
        lead: 'Nos anúncios: **on recrute !**, "estamos contratando!".',
        blocks: [
          block('No anúncio', 'E a vaga.', [
            ['un **poste** à pourvoir', 'uma vaga a preencher'],
          ]),
        ],
      },
    }),
    s('naturellement', 'adverb', {
      definition: 'de façon simple ; aussi, bien sûr',
      definitionPt: 'de forma simples; também, claro',
      translationPt: 'naturalmente', english: 'naturally', topics: ['communication', 'descriptions'],
      examples: [
        x('Elle parle ____ aux inconnus.', 'naturellement', 'Ela fala com naturalidade com os desconhecidos.', 'p', { wrong: ['étroitement', 'récemment', 'jadis'] }),
        x("____, il n'y a plus de place.", 'Naturellement', 'Naturalmente, não tem mais lugar.', 'p', { wrong: ['Jadis', 'Étroitement', 'Récemment'] }),
        x("Ça m'est venu ____.", 'naturellement', 'Isso me veio naturalmente.', 'pc', { wrong: ['étroitement', 'récemment', 'à peine'] }),
      ],
      explanation: {
        lead: 'De **naturel**, feminino **naturelle**, + **-ment**.',
        blocks: [
          block('Seja você mesmo', 'O adjetivo.', [
            ['reste **naturel** !', 'seja natural!'],
          ]),
        ],
      },
    }),
    s('gratte-ciel', 'noun', {
      definition: 'bâtiment très, très haut',
      definitionPt: 'prédio muito, muito alto',
      translationPt: 'arranha-céu', english: 'skyscraper', gender: 'm', topics: ['places'],
      examples: [
        x('Les ____ se reflètent dans la lagune.', 'gratte-ciel', 'Os arranha-céus se refletem na lagoa.'),
        x("Mon hôtel est au pied d'un ____.", 'gratte-ciel', 'O meu hotel fica ao pé de um arranha-céu.'),
        x('Le ____ a cinquante étages.', 'gratte-ciel', 'O arranha-céu tem cinquenta andares.'),
      ],
      explanation: {
        lead: '**Gratter** é coçar, arranhar. No plural, não muda: **des gratte-ciel**.',
        blocks: [
          block('Coçar', 'O verbo de dentro.', [
            ['ça me **gratte** !', 'está me coçando!'],
          ]),
        ],
      },
    }),
    s('ascenseur', 'noun', {
      definition: 'machine qui monte et descend les gens dans un bâtiment',
      definitionPt: 'máquina que sobe e desce as pessoas num prédio',
      translationPt: 'elevador', english: 'elevator', gender: 'm', topics: ['home'],
      examples: [
        x("L'____ est encore en panne.", 'ascenseur', 'O elevador está quebrado de novo.'),
        x("Prends l'____, c'est au vingtième.", 'ascenseur', 'Pegue o elevador, é no vigésimo.', 'i'),
        x('Personne ne se parle dans les ____.', 'ascenseurs', 'Ninguém se fala nos elevadores.'),
      ],
      explanation: {
        lead: 'Devolver um favor é "devolver o elevador".',
        blocks: [
          block('Favor com favor', 'Expressão útil.', [
            ["renvoyer l'**ascenseur**", 'retribuir o favor'],
          ]),
        ],
      },
    }),
    s('sous-sol', 'noun', {
      definition: 'étage sous la terre',
      definitionPt: 'andar debaixo da terra',
      translationPt: 'subsolo', english: 'basement', gender: 'm', topics: ['places'],
      examples: [
        x('Le parking est au ____.', 'sous-sol', 'O estacionamento fica no subsolo.'),
        x("Il n'y a pas de réseau au ____.", 'sous-sol', 'Não tem sinal no subsolo.'),
        x('Ce ____ sent le garage.', 'sous-sol', 'Este subsolo tem cheiro de oficina.'),
      ],
      explanation: {
        lead: '**Sous** + **sol**: debaixo do chão. O "s" de **sous** é mudo.',
        blocks: [
          block('Andares', 'De baixo para cima.', [
            ['le **rez-de-chaussée**', 'o térreo'],
          ]),
        ],
      },
    }),
    s('parking', 'noun', {
      definition: 'endroit pour laisser les voitures',
      definitionPt: 'lugar para deixar os carros',
      translationPt: 'estacionamento', english: 'parking lot', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('Le ____ est plein depuis huit heures.', 'parking', 'O estacionamento está cheio desde as oito.'),
        x('On a perdu le bus dans le ____ !', 'parking', 'A gente perdeu o micro-ônibus no estacionamento!', 'pc'),
        x('Les ____ coûtent cher ici.', 'parkings', 'Os estacionamentos custam caro aqui.'),
      ],
      explanation: {
        lead: 'Inglês à francesa: **un parking**, **un camping**, **un pressing**.',
        blocks: [
          block('Falsos ingleses', 'Só os franceses usam assim.', [
            ['un **pressing**', 'uma lavanderia'],
          ]),
        ],
      },
    }),
    s('carrefour', 'noun', {
      definition: 'endroit où deux rues se croisent',
      definitionPt: 'lugar onde duas ruas se cruzam',
      translationPt: 'cruzamento', english: 'crossroads', gender: 'm', topics: ['places', 'transport'],
      examples: [
        x('Au ____, tout le monde passe en même temps.', 'carrefour', 'No cruzamento, todo mundo passa ao mesmo tempo.'),
        x('Tourne à droite au prochain ____.', 'carrefour', 'Vire à direita no próximo cruzamento.', 'i'),
        x('Un policier danse au milieu du ____.', 'carrefour', 'Um policial dança no meio do cruzamento.'),
      ],
      explanation: {
        lead: 'O supermercado que você conhece nasceu num cruzamento. Daí o nome.',
        blocks: [
          block('Vire aqui', 'Com o semáforo.', [
            ['au **feu**, à gauche', 'no semáforo, à esquerda'],
          ]),
        ],
      },
    }),
    s('klaxon', 'noun', {
      definition: 'bouton de la voiture qui fait du bruit',
      definitionPt: 'botão do carro que faz barulho',
      translationPt: 'buzina', english: 'horn', gender: 'm', topics: ['transport'],
      examples: [
        x('Son ____ joue une samba.', 'klaxon', 'A buzina dela toca um samba.'),
        x('Le ____ marche mieux que les freins.', 'klaxon', 'A buzina funciona melhor que os freios.'),
        x('On vit au rythme des ____.', 'klaxons', 'A gente vive ao ritmo das buzinas.'),
      ],
      explanation: {
        lead: 'O "x" soa "cs" e o "on" é nasal.',
        blocks: [
          block('Uma buzinada', 'Com "coup".', [
            ['un coup de **klaxon**', 'uma buzinada'],
          ]),
        ],
      },
    }),
    s('moto', 'noun', {
      definition: 'véhicule à deux roues avec un moteur',
      definitionPt: 'veículo de duas rodas com motor',
      translationPt: 'moto', english: 'motorcycle', gender: 'f', topics: ['transport'],
      examples: [
        x('La ____ de Prisca est rose.', 'moto', 'A moto da Prisca é rosa.'),
        x("Trois sur une ____, c'est trop !", 'moto', 'Três numa moto é demais!'),
        x('Les ____ passent là où rien ne passe.', 'motos', 'As motos passam onde nada passa.'),
      ],
      explanation: {
        lead: 'Feminino, como em português: **une moto**. Andar: **faire de la moto**.',
        blocks: [
          block('De quê?', 'Meio de transporte.', [
            ['je viens à **moto**', 'venho de moto'],
          ]),
        ],
      },
    }),
    s('permis', 'noun', {
      definition: 'document qui donne le droit de conduire',
      definitionPt: 'documento que dá o direito de dirigir',
      translationPt: 'carteira de motorista, licença', english: 'license', gender: 'm', topics: ['transport'],
      examples: [
        x("Montrez-moi votre ____, s'il vous plaît.", 'permis', 'Me mostre a sua carteira, por favor.', 'i'),
        x('Elle a eu son ____ à dix-huit ans.', 'permis', 'Ela tirou a carteira aos dezoito anos.', 'pc'),
        x("Mon ____ est dans l'autre sac !", 'permis', 'A minha carteira está na outra bolsa!'),
      ],
      explanation: {
        lead: 'Inteiro: **permis de conduire**. Prova prática: **passer le permis**.',
        blocks: [
          block('Passar não é passar', 'Fazer a prova.', [
            ['**passer** le permis', 'fazer o exame de motorista'],
            ['**avoir** le permis', 'ter a carteira'],
          ]),
        ],
      },
    }),
    s('bail', 'noun', {
      definition: 'papier signé pour louer un logement',
      definitionPt: 'papel assinado para alugar uma moradia',
      translationPt: 'contrato de aluguel', english: 'lease', gender: 'm', topics: ['home'],
      examples: [
        x('On signe le ____ demain.', 'bail', 'A gente assina o contrato de aluguel amanhã.'),
        x('Le ____ dure trois ans.', 'bail', 'O contrato dura três anos.'),
        x('Lis bien le ____ avant de signer.', 'bail', 'Leia bem o contrato antes de assinar.', 'i'),
      ],
      explanation: {
        lead: 'Plural **baux**. "Faz um contrato" que não se via alguém? Faz tempo!',
        blocks: [
          block('Faz tempo!', 'Expressão falada.', [
            ['ça fait un **bail** !', 'há quanto tempo!'],
          ]),
        ],
      },
    }),
    s('loyer', 'noun', {
      definition: 'argent payé chaque mois pour louer',
      definitionPt: 'dinheiro pago todo mês para alugar',
      translationPt: 'aluguel', english: 'rent', gender: 'm', topics: ['home', 'money'],
      examples: [
        x('Le ____ a encore augmenté.', 'loyer', 'O aluguel aumentou de novo.', 'pc'),
        x('On partage le ____ à quatre.', 'loyer', 'A gente divide o aluguel em quatro.'),
        x('Les ____ sont fous dans ce quartier.', 'loyers', 'Os aluguéis estão uma loucura neste bairro.'),
      ],
      explanation: {
        lead: '**Le loyer** é a conta do mês; o ato de alugar é **la location**.',
        blocks: [
          block('Aluga-se', 'Na placa.', [
            ['à **louer**', 'aluga-se'],
          ]),
        ],
      },
    }),
    s('locataire', 'noun', {
      definition: 'personne qui loue son logement',
      definitionPt: 'pessoa que aluga a sua moradia',
      translationPt: 'inquilino', english: 'tenant', gender: 'm', topics: ['people', 'home'],
      antonym: ['propriétaire', 'proprietário'],
      examples: [
        x('Le nouveau ____ joue du tambour.', 'locataire', 'O novo inquilino toca tambor.'),
        x("Les ____ se plaignent de l'ascenseur.", 'locataires', 'Os inquilinos reclamam do elevador.'),
        x('Elle est ____ depuis cinq ans.', 'locataire', 'Ela é inquilina há cinco anos.'),
      ],
      explanation: {
        lead: '**Un** ou **une locataire**. O dono é **le propriétaire**, ou **le proprio**.',
        blocks: [
          block('O dono', 'Falado.', [
            ['le **proprio**', 'o dono do apartamento'],
          ]),
        ],
      },
    }),
    s('colocataire', 'noun', {
      definition: 'personne avec qui on partage un logement',
      definitionPt: 'pessoa com quem se divide uma moradia',
      translationPt: 'colega de apartamento', english: 'roommate', gender: 'm', topics: ['people', 'home'],
      examples: [
        x('Mon ____ ronfle en rythme.', 'colocataire', 'O meu colega de apartamento ronca no ritmo.'),
        x('On cherche une ____ qui cuisine.', 'colocataire', 'A gente procura uma colega de apartamento que cozinhe.'),
        x('Mes ____ ont mangé mon yaourt.', 'colocataires', 'Os meus colegas de apartamento comeram o meu iogurte.', 'pc'),
      ],
      explanation: {
        lead: '**Co-** é "junto". Todo mundo encurta: **mon coloc**.',
        blocks: [
          block('República', 'A casa dividida.', [
            ['vivre en **coloc**', 'dividir apartamento'],
          ]),
        ],
      },
    }),
    s('ménage', 'noun', {
      definition: 'action de nettoyer la maison',
      definitionPt: 'ação de limpar a casa',
      translationPt: 'faxina, limpeza', english: 'housework', gender: 'm', topics: ['home'],
      examples: [
        x('Qui fait le ____ cette semaine ?', 'ménage', 'Quem faz a faxina esta semana?'),
        x("Le samedi, c'est ____ et musique.", 'ménage', 'Sábado é dia de faxina e música.'),
        x('On a fait le ____ avant ta visite.', 'ménage', 'A gente fez faxina antes da sua visita.', 'pc'),
      ],
      explanation: {
        lead: 'Fazer faxina: **faire le ménage**. A louça é **la vaisselle**.',
        blocks: [
          block('Tarefas da casa', 'Tudo com "faire".', [
            ['**faire** la vaisselle', 'lavar a louça'],
          ]),
        ],
      },
    }),
    s('meuble', 'noun', {
      definition: 'objet de la maison, comme une table ou un lit',
      definitionPt: 'objeto da casa, como uma mesa ou cama',
      translationPt: 'móvel', english: 'piece of furniture', gender: 'm', topics: ['home'],
      examples: [
        x("Il n'a qu'un ____ : un matelas.", 'meuble', 'Ele só tem um móvel: um colchão.'),
        x('Ces ____ viennent de la rue.', 'meubles', 'Estes móveis vêm da rua.'),
        x("Ce ____ ne passe pas dans l'escalier.", 'meuble', 'Este móvel não passa na escada.'),
      ],
      explanation: {
        lead: 'Apartamento mobiliado é **un meublé**. Imóvel (prédio): **immeuble**.',
        blocks: [
          block('Móvel e imóvel', 'Só um prefixo.', [
            ['un **immeuble**', 'um prédio'],
          ]),
        ],
      },
    }),
    s('canapé', 'noun', {
      definition: 'long siège confortable du salon',
      definitionPt: 'assento comprido e confortável da sala',
      translationPt: 'sofá', english: 'couch', gender: 'm', topics: ['home'],
      examples: [
        x('Tu peux dormir sur le ____.', 'canapé', 'Você pode dormir no sofá.'),
        x('Le ____ mange toutes mes pièces.', 'canapé', 'O sofá come todas as minhas moedas.'),
        x('Deux ____ pour dix invités !', 'canapés', 'Dois sofás para dez convidados!'),
      ],
      explanation: {
        lead: 'O canapé da festa também: o recheio senta no pão.',
        blocks: [
          block('Na festa', 'Mesmo nome.', [
            ['des **canapés** au saumon', 'canapés de salmão'],
          ]),
        ],
      },
    }),
    s('réseau', 'noun', {
      definition: 'ensemble de lignes ou de personnes reliées ; aussi, signal du téléphone',
      definitionPt: 'conjunto de linhas ou pessoas ligadas; também, sinal do telefone',
      translationPt: 'rede, sinal', english: 'network', gender: 'm', topics: ['communication'],
      examples: [
        x("Je n'ai pas de ____ !", 'réseau', 'Estou sem sinal!'),
        x("Elle a un grand ____ d'amis.", 'réseau', 'Ela tem uma grande rede de amigos.'),
        x('Les ____ sociaux parlent de toi.', 'réseaux', 'As redes sociais estão falando de você.'),
      ],
      explanation: {
        lead: 'Plural **réseaux**. Redes sociais: **les réseaux sociaux**, ou só **les réseaux**.',
        blocks: [
          block('Alô? Alô?', 'Falta de sinal.', [
            ['ça ne **capte** pas', 'não tem sinal'],
          ]),
        ],
      },
    }),
    s('chargeur', 'noun', {
      definition: "petit appareil pour redonner de l'énergie au téléphone",
      definitionPt: 'aparelhinho para devolver energia ao telefone',
      translationPt: 'carregador', english: 'charger', gender: 'm', topics: ['home'],
      examples: [
        x("Quelqu'un a un ____ ?", 'chargeur', 'Alguém tem um carregador?'),
        x('Mon ____ est resté à Dakar.', 'chargeur', 'O meu carregador ficou em Dacar.', 'pc'),
        x('Les ____ disparaissent toujours.', 'chargeurs', 'Os carregadores sempre somem.'),
      ],
      explanation: {
        lead: 'De **charger**, "carregar". A bateria é **la batterie**.',
        blocks: [
          block('Está no fim', 'O pânico moderno.', [
            ["je n'ai plus de **batterie**", 'estou sem bateria'],
          ]),
        ],
      },
    }),
    s('panne', 'noun', {
      definition: 'moment où une machine ne marche plus',
      definitionPt: 'momento em que uma máquina para de funcionar',
      translationPt: 'pane, defeito', english: 'breakdown', gender: 'f', topics: ['transport', 'home'],
      examples: [
        x('La ____ a duré toute la nuit.', 'panne', 'A pane durou a noite toda.', 'pc'),
        x('On est tombés en ____ au carrefour.', 'panne', 'O carro da gente quebrou no cruzamento.', 'pc'),
        x('Deux ____ en une semaine !', 'pannes', 'Duas panes em uma semana!'),
      ],
      explanation: {
        lead: 'Enguiçar é "cair em pane": **tomber en panne**.',
        blocks: [
          block('Sem gasolina', 'Pane seca.', [
            ["une **panne** d'essence", 'uma pane seca'],
          ]),
        ],
      },
    }),
    s('électricité', 'noun', {
      definition: 'énergie qui fait marcher les lampes',
      definitionPt: 'energia que faz funcionar as lâmpadas',
      translationPt: 'eletricidade, luz', english: 'electricity', gender: 'f', topics: ['home'],
      examples: [
        x("L'____ est revenue !", 'électricité', 'A luz voltou!', 'pc'),
        x("La facture d'____ me fait peur.", 'électricité', 'A conta de luz me dá medo.'),
        x('Sans ____, on raconte des histoires.', 'électricité', 'Sem luz, a gente conta histórias.'),
      ],
      explanation: {
        lead: 'Falta de luz: **une coupure de courant**, ou **une panne**.',
        blocks: [
          block('Falta de luz', 'Traga a vela.', [
            ['une **coupure** de courant', 'uma queda de energia'],
          ]),
        ],
      },
    }),
    s('urbain', 'adjective', {
      definition: 'de la ville',
      definitionPt: 'da cidade',
      translationPt: 'urbano', english: 'urban', topics: ['places', 'descriptions'],
      antonym: ['rural', 'rural'],
      examples: [
        x('La vie ____ ne dort jamais.', 'urbaine', 'A vida urbana nunca dorme.'),
        x("J'aime ce bruit ____.", 'urbain', 'Gosto deste barulho urbano.'),
        x('Les transports ____ sont bondés.', 'urbains', 'Os transportes urbanos estão lotados.'),
      ],
      explanation: {
        lead: 'Masculino nasal, **urbain**; no feminino o "n" soa: **urbaine**.',
        blocks: [
          block('Lenda urbana', 'Todo prédio tem uma.', [
            ['une légende **urbaine**', 'uma lenda urbana'],
          ]),
        ],
      },
    }),
    s('branché', 'adjective', {
      definition: "relié à l'électricité ; aussi, à la mode",
      definitionPt: 'ligado à eletricidade; também, na moda',
      translationPt: 'ligado na tomada, descolado', english: 'plugged in', topics: ['descriptions'],
      examples: [
        x("C'est ____ ? Alors appuie !", 'branché', 'Está ligado na tomada? Então aperte!'),
        x('Prisca connaît tous les bars ____.', 'branchés', 'A Prisca conhece todos os bares descolados.'),
        x('Une coiffure très ____.', 'branchée', 'Um penteado muito descolado.'),
      ],
      explanation: {
        lead: 'Quem está "na tomada" está por dentro da moda.',
        blocks: [
          block('Tomada', 'O verbo.', [
            ['**brancher** le chargeur', 'ligar o carregador na tomada'],
          ]),
        ],
      },
    }),
    s('ambitieux', 'adjective', {
      definition: 'qui veut réussir de grandes choses',
      definitionPt: 'que quer conseguir grandes coisas',
      translationPt: 'ambicioso', english: 'ambitious', topics: ['descriptions', 'work'],
      antonym: ['modeste', 'modesto'],
      examples: [
        x("C'est un projet ____.", 'ambitieux', 'É um projeto ambicioso.'),
        x('Elle est ____ et généreuse.', 'ambitieuse', 'Ela é ambiciosa e generosa.'),
        x('Des jeunes ____ ouvrent des entreprises.', 'ambitieux', 'Jovens ambiciosos abrem empresas.'),
      ],
      explanation: {
        lead: '**-tieux** soa "siö"; feminino **-tieuse**, "siöz".',
        blocks: [
          block('O nome', 'Com "-ition".', [
            ["avoir de l'**ambition**", 'ter ambição'],
          ]),
        ],
      },
    }),
    s('pressé', 'adjective', {
      definition: "qui n'a pas le temps",
      definitionPt: 'que não tem tempo',
      translationPt: 'com pressa', english: 'in a hurry', topics: ['time', 'descriptions'],
      examples: [
        x('Désolé, je suis ____ !', 'pressé', 'Desculpe, estou com pressa!'),
        x("Les gens ____ n'arrivent pas plus tôt.", 'pressés', 'Gente com pressa não chega mais cedo.'),
        x("Elle a l'air ____.", 'pressée', 'Ela parece com pressa.'),
      ],
      explanation: {
        lead: 'Francês não "tem" pressa: "é" apressado, **je suis pressé**.',
        blocks: [
          block('Com pressa', 'Sempre com "être".', [
            ['je suis **pressé**', 'estou com pressa'],
          ]),
        ],
      },
    }),
    s('situation', 'noun', {
      definition: 'ce qui se passe à un moment',
      definitionPt: 'o que acontece num momento',
      translationPt: 'situação', english: 'situation', gender: 'f', topics: ['descriptions'],
      examples: [
        x('La ____ est sous contrôle... presque.', 'situation', 'A situação está sob controle... quase.'),
        x('Quelle ____ ridicule !', 'situation', 'Que situação ridícula!'),
        x('Il se sort de toutes les ____.', 'situations', 'Ele se sai de todas as situações.'),
      ],
      explanation: {
        lead: 'Também o emprego fixo, para as tias: **une bonne situation**.',
        blocks: [
          block('Pergunta de tia', 'No almoço de família.', [
            ['il a une bonne **situation** ?', 'ele tem um bom emprego?'],
          ]),
        ],
      },
    }),
    s('contact', 'noun', {
      definition: "lien avec quelqu'un ; aussi, numéro dans le téléphone",
      definitionPt: 'ligação com alguém; também, número no telefone',
      translationPt: 'contato', english: 'contact', gender: 'm', topics: ['communication', 'people'],
      examples: [
        x('Restons en ____ !', 'contact', 'Vamos manter contato!', 'i'),
        x("J'ai un ____ à la mairie.", 'contact', 'Tenho um contato na prefeitura.'),
        x('Tous mes ____ ont disparu.', 'contacts', 'Todos os meus contatos sumiram.', 'pc'),
      ],
      explanation: {
        lead: 'O "ct" final soa: "cõ-tact".',
        blocks: [
          block('Manter contato', '"Ficar em contato".', [
            ['on reste en **contact** ?', 'vamos manter contato?'],
          ]),
        ],
      },
    }),
    s('pote', 'noun', {
      definition: 'ami, en français parlé',
      definitionPt: 'amigo, no francês falado',
      translationPt: 'amigo, parceiro', english: 'buddy', gender: 'm', topics: ['people'],
      synonyms: { copain: 'amigo' },
      examples: [
        x("C'est un vieux ____.", 'pote', 'É um velho parceiro.'),
        x('Je sors avec mes ____ ce soir.', 'potes', 'Vou sair com os meus amigos esta noite.'),
        x('Salut, mon ____ !', 'pote', 'E aí, parceiro!'),
      ],
      explanation: {
        lead: 'Só falado. **Copain** e **ami** servem em mais lugares.',
        blocks: [
          block('Do íntimo ao formal', 'Três degraus.', [
            ['un **pote**, un **copain**, un **ami**', 'parceiro, colega, amigo'],
          ]),
        ],
      },
    }),
    s('collègue', 'noun', {
      definition: 'personne qui travaille avec nous',
      definitionPt: 'pessoa que trabalha com a gente',
      translationPt: 'colega de trabalho', english: 'coworker', gender: 'm', topics: ['people', 'work'],
      examples: [
        x("Ma ____ chante dans l'ascenseur.", 'collègue', 'A minha colega canta no elevador.'),
        x("Mes ____ m'attendent pour déjeuner.", 'collègues', 'Os meus colegas estão me esperando para almoçar.'),
        x('Un ____ a pris ma chaise.', 'collègue', 'Um colega pegou a minha cadeira.', 'pc'),
      ],
      explanation: {
        lead: 'Só do trabalho. Colega de turma é **camarade de classe**.',
        blocks: [
          block('Dois colegas', 'Escritório ou escola.', [
            ['un **camarade** de classe', 'um colega de turma'],
          ]),
        ],
      },
    }),
    s('boulot', 'noun', {
      definition: 'travail, en français parlé',
      definitionPt: 'trabalho, no francês falado',
      translationPt: 'trampo, trabalho', english: 'job', gender: 'm', topics: ['work'],
      synonyms: { travail: 'trabalho' },
      examples: [
        x("J'ai trop de ____ !", 'boulot', 'Tenho trampo demais!'),
        x('Elle a trouvé un super ____.', 'boulot', 'Ela achou um trampo ótimo.', 'pc'),
        x('Au ____, tout le monde !', 'boulot', 'Ao trabalho, todo mundo!'),
      ],
      explanation: {
        lead: 'A rotina parisiense: **métro, boulot, dodo** (metrô, trampo, naninha).',
        blocks: [
          block('A rotina', 'Três palavras, uma vida.', [
            ['métro, **boulot**, dodo', 'metrô, trampo, cama'],
          ]),
        ],
      },
    }),
    s('carrière', 'noun', {
      definition: 'vie professionnelle, du début à la fin',
      definitionPt: 'vida profissional, do começo ao fim',
      translationPt: 'carreira', english: 'career', gender: 'f', topics: ['work'],
      examples: [
        x('Elle commence une ____ de chanteuse.', 'carrière', 'Ela está começando uma carreira de cantora.'),
        x('Il a tout quitté pour sa ____.', 'carrière', 'Ele largou tudo pela carreira.', 'pc'),
        x('Deux ____, une seule vie.', 'carrières', 'Duas carreiras, uma só vida.'),
      ],
      explanation: {
        lead: 'Também é a pedreira, de onde se tira pedra.',
        blocks: [
          block('Pedreira', 'O outro sentido.', [
            ['une **carrière** de marbre', 'uma pedreira de mármore'],
          ]),
        ],
      },
    }),
    s('agent', 'noun', {
      definition: "personne qui travaille pour une agence ou l'État",
      definitionPt: 'pessoa que trabalha para uma agência ou o Estado',
      translationPt: 'agente', english: 'agent', gender: 'm', topics: ['work', 'people'],
      examples: [
        x("L'____ siffle et tout s'arrête.", 'agent', 'O agente apita e tudo para.'),
        x("Un ____ nous fait visiter l'appartement.", 'agent', 'Um corretor nos mostra o apartamento.'),
        x('Les ____ règlent la circulation.', 'agents', 'Os agentes organizam o trânsito.'),
      ],
      explanation: {
        lead: "Policial na rua: **monsieur l'agent**, com todo o respeito.",
        blocks: [
          block('Ao ser parado', 'Voz de anjo.', [
            ["bonjour, monsieur l'**agent** !", 'bom dia, seu guarda!'],
          ]),
        ],
      },
    }),
    s('rapport', 'noun', {
      definition: 'texte officiel sur un travail ; aussi, lien entre deux choses',
      definitionPt: 'texto oficial sobre um trabalho; também, ligação entre duas coisas',
      translationPt: 'relatório, relação', english: 'report', gender: 'm', topics: ['work'],
      examples: [
        x('Le ____ fait deux cents pages.', 'rapport', 'O relatório tem duzentas páginas.'),
        x('Quel est le ____ ?', 'rapport', 'O que uma coisa tem a ver com a outra?'),
        x('Mes ____ dorment dans un tiroir.', 'rapports', 'Os meus relatórios dormem numa gaveta.'),
      ],
      explanation: {
        lead: '**Aucun rapport !** encerra qualquer conversa sem pé nem cabeça.',
        blocks: [
          block('Nada a ver', 'Muito falado.', [
            ["ça n'a aucun **rapport**", 'não tem nada a ver'],
          ]),
        ],
      },
    }),
    s('télé', 'noun', {
      definition: "écran où l'on regarde films et informations",
      definitionPt: 'tela em que se veem filmes e notícias',
      translationPt: 'TV, tevê', english: 'TV', gender: 'f', topics: ['home', 'hobbies'],
      examples: [
        x('Éteins la ____, on mange !', 'télé', 'Desligue a TV, vamos comer!', 'i'),
        x('Il y a un match à la ____.', 'télé', 'Tem um jogo na TV.'),
        x('La ____ du voisin est en baulé.', 'télé', 'A TV do vizinho está em baulê.'),
      ],
      explanation: {
        lead: 'Encurtado de **télévision**. "Na TV" é **à la télé**.',
        blocks: [
          block('Passa na TV', 'A preposição.', [
            ['ça **passe** à la télé', 'está passando na TV'],
          ]),
        ],
      },
    }),
    s('week-end', 'noun', {
      definition: 'samedi et dimanche',
      definitionPt: 'sábado e domingo',
      translationPt: 'fim de semana', english: 'weekend', gender: 'm', topics: ['time'],
      examples: [
        x('Bon ____ !', 'week-end', 'Bom fim de semana!'),
        x('On part à la plage ce ____.', 'week-end', 'A gente vai à praia neste fim de semana.'),
        x('Ses ____ commencent le jeudi.', 'week-ends', 'Os fins de semana dela começam na quinta.'),
      ],
      explanation: {
        lead: 'Na França, diz-se em inglês. No Quebec, **la fin de semaine**.',
        blocks: [
          block('No Quebec', 'Mais francês que os franceses.', [
            ['la **fin de semaine**', 'o fim de semana'],
          ]),
        ],
      },
    }),
    s('code', 'noun', {
      definition: 'chiffres secrets, ou ensemble de règles',
      definitionPt: 'números secretos, ou conjunto de regras',
      translationPt: 'código, senha', english: 'code', gender: 'm', topics: ['communication'],
      examples: [
        x("C'est quoi, le ____ de la porte ?", 'code', 'Qual é a senha da porta?'),
        x('Le ____ a encore changé.', 'code', 'A senha mudou de novo.', 'pc'),
        x('Les ____ sont écrits sur le mur !', 'codes', 'As senhas estão escritas na parede!'),
      ],
      explanation: {
        lead: 'Em Paris, todo prédio tem **un code** na porta: peça antes.',
        blocks: [
          block('Senha', 'Do Wi-Fi e do e-mail.', [
            ['le **mot de passe**', 'a senha (da internet)'],
          ]),
        ],
      },
    }),
    s('sécurité', 'noun', {
      definition: 'situation sans danger',
      definitionPt: 'situação sem perigo',
      translationPt: 'segurança', english: 'security', gender: 'f', topics: ['descriptions'],
      antonym: ['danger', 'perigo'],
      examples: [
        x('La ____ avant tout !', 'sécurité', 'Segurança em primeiro lugar!'),
        x('Mets ta ceinture de ____.', 'sécurité', 'Ponha o cinto de segurança.', 'i'),
        x('On se sent en ____ ici.', 'sécurité', 'A gente se sente em segurança aqui.'),
      ],
      explanation: {
        lead: 'Previdência francesa: **la Sécurité sociale**, a famosa **Sécu**.',
        blocks: [
          block('O apelido', 'O plano de saúde de todos.', [
            ['la **Sécu**', 'a previdência social'],
          ]),
        ],
      },
    }),
    s('solution', 'noun', {
      definition: 'réponse à un problème',
      definitionPt: 'resposta a um problema',
      translationPt: 'solução', english: 'solution', gender: 'f', topics: ['descriptions'],
      antonym: ['problème', 'problema'],
      examples: [
        x('Prisca a toujours une ____.', 'solution', 'A Prisca sempre tem uma solução.'),
        x("La ____ est au garage d'à côté.", 'solution', 'A solução está na oficina ao lado.'),
        x('Il y a deux ____ : attendre ou pousser.', 'solutions', 'Há duas soluções: esperar ou empurrar.'),
      ],
      explanation: {
        lead: "Sem saída? **Il n'y a pas de solution miracle.**",
        blocks: [
          block('Milagre', 'Não existe.', [
            ['une **solution** miracle', 'uma solução milagrosa'],
          ]),
        ],
      },
    }),
    s('lien', 'noun', {
      definition: "ce qui unit ; aussi, adresse d'une page web",
      definitionPt: 'o que une; também, endereço de uma página',
      translationPt: 'laço, link', english: 'link', gender: 'm', topics: ['communication', 'people'],
      examples: [
        x('Envoie-moi le ____.', 'lien', 'Me mande o link.', 'i'),
        x('Un ____ fort unit ces deux sœurs.', 'lien', 'Um laço forte une estas duas irmãs.'),
        x('Ne clique pas sur ces ____ !', 'liens', 'Não clique nesses links!', 'i'),
      ],
      explanation: {
        lead: 'Do coração à internet, a mesma palavra.',
        blocks: [
          block('Parentesco', 'No formulário.', [
            ['un **lien** de famille', 'um laço de família'],
          ]),
        ],
      },
    }),
    s('avance', 'noun', {
      definition: "fait d'être devant ou plus tôt",
      definitionPt: 'fato de estar à frente ou mais cedo',
      translationPt: 'adiantamento, antecedência', english: 'advance', gender: 'f', topics: ['time'],
      antonym: ['retard', 'atraso'],
      examples: [
        x("J'ai une heure d'____ !", 'avance', 'Estou uma hora adiantado!'),
        x('Il demande une ____ sur son salaire.', 'avance', 'Ele pede um adiantamento do salário.'),
        x("Merci d'____ !", 'avance', 'Obrigado desde já!'),
      ],
      explanation: {
        lead: "**En avance** (adiantado), **à l'heure** (na hora), **en retard** (atrasado).",
        blocks: [
          block('Os três relógios', 'Cedo, certo, tarde.', [
            ['**en avance**', 'adiantado'],
            ["**à l'heure**", 'na hora'],
            ['**en retard**', 'atrasado'],
          ]),
        ],
      },
    }),
    s('demande', 'noun', {
      definition: 'action de demander ; aussi, papier officiel',
      definitionPt: 'ação de pedir; também, papel oficial',
      translationPt: 'pedido, solicitação', english: 'request', gender: 'f', topics: ['communication', 'work'],
      examples: [
        x('Votre ____ est acceptée.', 'demande', 'A sua solicitação foi aceita.'),
        x("J'ai une petite ____.", 'demande', 'Tenho um pedidinho.'),
        x('Elle a envoyé vingt ____.', 'demandes', 'Ela mandou vinte solicitações.', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: **demander** é pedir, não exigir. Exigir é **exiger**.',
        blocks: [
          block('Pedido de casamento', 'De joelhos.', [
            ['une **demande** en mariage', 'um pedido de casamento'],
          ]),
        ],
      },
    }),
    s('bosser', 'verb', {
      definition: 'travailler, en français parlé',
      definitionPt: 'trabalhar, no francês falado',
      translationPt: 'trampar, ralar', english: 'to work', topics: ['actions', 'work'],
      synonyms: { travailler: 'trabalhar' },
      examples: [
        x('Je ____ même le dimanche.', 'bosse', 'Eu ralo até no domingo.'),
        x('On a ____ toute la nuit.', 'bossé', 'A gente ralou a noite toda.', 'pc'),
        x('Il va falloir ____ dur.', 'bosser', 'Vai ser preciso ralar muito.', 'inf'),
      ],
      explanation: {
        lead: 'Só falado. Com o chefe do chefe, diga **travailler**.',
        blocks: [
          block('Gíria do trabalho', 'O par.', [
            ["**bosser**, c'est aller au **boulot**", 'ralar é ir para o trampo'],
          ]),
        ],
      },
    }),
    s('garage', 'noun', {
      definition: "endroit où l'on répare ou range les voitures",
      definitionPt: 'lugar onde se consertam ou guardam os carros',
      translationPt: 'oficina, garagem', english: 'garage', gender: 'm', topics: ['transport', 'places'],
      examples: [
        x('Ce ____ répare tout, même les cœurs.', 'garage', 'Esta oficina conserta tudo, até corações.'),
        x('Le bus passe la nuit au ____.', 'garage', 'O micro-ônibus passa a noite na oficina.'),
        x('Les ____ de Treichville sont célèbres.', 'garages', 'As oficinas de Treichville são famosas.'),
      ],
      explanation: {
        lead: '**Un garage** é a oficina e a garagem. O mecânico é **le garagiste**.',
        blocks: [
          block('Quem conserta', 'Mãos de graxa.', [
            ['le **garagiste**', 'o mecânico'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Ça roule !', {
      definition: "pour dire que tout va bien, ou d'accord",
      definitionPt: 'Prisca pergunta se você vai com ela na moto.',
      translationPt: 'beleza! fechado!', english: 'Sounds good!', topics: ['communication'],
      example: { text: 'À huit heures devant le marché ? Ça ____ !', answer: 'roule', wrong: ['rouille', 'rôle', 'roulent'], pt: 'Às oito na frente da feira? Fechado!' },
      explanation: {
        lead: 'Está rodando, está indo bem. **Ça roule ?** é também "tudo beleza?".',
        blocks: [
          block('Primas', 'Todas significam "ok".', [
            ['ça **marche** !', 'combinado!'],
          ]),
        ],
      },
    }),
    p("C'est la galère", {
      definition: 'quand une situation est difficile et fatigante',
      definitionPt: 'Trânsito parado, chuva e celular sem bateria.',
      translationPt: 'é um perrengue', english: "It's a nightmare", topics: ['feelings'],
      example: { text: "Pas de bus, pas de taxi, c'est la ____ !", answer: 'galère', wrong: ['galerie', 'galères', 'colère'], pt: 'Sem ônibus, sem táxi, é um perrengue!' },
      explanation: {
        lead: 'A galera dos remadores presos: ninguém ia por prazer.',
        blocks: [
          block('O verbo', 'Passar perrengue.', [
            ["j'ai **galéré** !", 'passei um perrengue!'],
          ]),
        ],
      },
    }),
    p('Je te tiens au courant', {
      definition: 'pour promettre de donner des nouvelles',
      definitionPt: 'O apartamento ainda não tem resposta.',
      translationPt: 'eu mantenho você informado', english: "I'll keep you posted", topics: ['communication'],
      example: { text: "Dès que j'ai une réponse, je te tiens au ____.", answer: 'courant', wrong: ['courrier', 'couvent', 'courante'], pt: 'Assim que tiver uma resposta, eu mantenho você informado.' },
      explanation: {
        lead: '**Être au courant** é estar sabendo.',
        blocks: [
          block('Está sabendo?', 'A fofoca começa aqui.', [
            ['tu es au **courant** ?', 'está sabendo?'],
          ]),
        ],
      },
    }),
    p('Pas de souci', {
      definition: 'pour dire que tout va bien, sans problème',
      definitionPt: 'Você chega dez minutos depois da hora.',
      translationPt: 'sem problema', english: 'No worries', topics: ['communication'],
      example: { text: "Tu es en retard ? Pas de ____, j'ai le temps.", answer: 'souci', wrong: ['soucis', 'sourcil', 'sursis'], pt: 'Está atrasado? Sem problema, tenho tempo.' },
      explanation: {
        lead: 'O sucessor falado de **de rien** e **pas de problème**.',
        blocks: [
          block('Outras calmantes', 'Todas leves.', [
            ["t'**inquiète** !", 'fica tranquilo!'],
          ]),
        ],
      },
    }),
    p('Ça bouchonne', {
      definition: "quand les voitures n'avancent plus",
      definitionPt: 'O aplicativo está todo vermelho.',
      translationPt: 'está engarrafado', english: 'Traffic is jammed', topics: ['transport'],
      example: { text: 'Prends la moto, ça ____ sur le pont.', answer: 'bouchonne', wrong: ['bouchon', 'boutonne', 'mentionne'], pt: 'Pegue a moto, está engarrafado na ponte.' },
      explanation: {
        lead: '**Un bouchon** é a rolha: a estrada também "entope".',
        blocks: [
          block('Engarrafamento', 'A palavra curta.', [
            ['un **bouchon** de dix kilomètres', 'um engarrafamento de dez quilômetros'],
          ]),
        ],
      },
    }),
    p("Faire d'une pierre deux coups", {
      definition: 'régler deux choses en une seule fois',
      definitionPt: 'Você leva a carta e já compra o pão ao lado.',
      translationPt: 'matar dois coelhos com uma cajadada só', english: 'to kill two birds with one stone', topics: ['actions'],
      example: { text: "Le garage est près du marché : on fait d'une ____ deux coups.", answer: 'pierre', wrong: ['prière', 'pierres', 'poutre'], pt: 'A oficina fica perto da feira: a gente mata dois coelhos com uma cajadada só.' },
      explanation: {
        lead: '"De uma pedra, dois golpes". Os coelhos franceses agradecem.',
        blocks: [
          block('A pedra', 'Outra expressão.', [
            ['un cœur de **pierre**', 'um coração de pedra'],
          ]),
        ],
      },
    }),
    p("C'est du sérieux", {
      definition: 'quand une chose est vraiment importante',
      definitionPt: 'Assinaram o contrato, compraram o sofá.',
      translationPt: 'agora é sério', english: 'This is serious', topics: ['feelings'],
      example: { text: "Un bail de trois ans ? C'est du ____ !", answer: 'sérieux', wrong: ['sérieuse', 'série', 'cirage'], pt: 'Um contrato de três anos? Agora é sério!' },
      explanation: {
        lead: 'Vale para contrato, namoro e prova de motorista.',
        blocks: [
          block('Falando sério', 'Outra forma.', [
            ['je suis **sérieux** !', 'estou falando sério!'],
          ]),
        ],
      },
    }),
    p('Tu me rends service', {
      definition: "pour remercier de l'aide de quelqu'un",
      definitionPt: 'O amigo empresta o carregador dele.',
      translationPt: 'você está me quebrando um galho', english: "You're doing me a favor", topics: ['communication'],
      example: { text: 'Avec ce chargeur, tu me rends vraiment ____.', answer: 'service', wrong: ['services', 'serviette', 'cerveau'], pt: 'Com este carregador, você está mesmo me quebrando um galho.' },
      explanation: {
        lead: '**Rendre service** é fazer um favor.',
        blocks: [
          block('Pedir um favor', 'A pergunta.', [
            ['tu peux me rendre un **service** ?', 'pode me fazer um favor?'],
          ]),
        ],
      },
    }),
    p('À tout de suite', {
      definition: 'quand on se revoit dans quelques minutes',
      definitionPt: 'Você só vai estacionar e já volta.',
      translationPt: 'até já', english: 'See you in a minute', topics: ['greetings', 'time'],
      example: { text: 'Je gare la moto, à tout de ____ !', answer: 'suite', wrong: ['site', 'suivre', 'fuite'], pt: 'Vou estacionar a moto, até já!' },
      explanation: {
        lead: "Quanto falta para se ver? **À tout de suite** < **à tout à l'heure** < **à ce soir**.",
        blocks: [
          block('Até quando?', 'Do mais perto ao mais longe.', [
            ["à tout à l'**heure**", 'até daqui a pouco'],
          ]),
        ],
      },
    }),
    p('Ras-le-bol !', {
      definition: 'quand on en a vraiment assez',
      definitionPt: 'Terceira pane do elevador na semana.',
      translationPt: 'estou de saco cheio!', english: "I'm fed up!", topics: ['feelings'],
      example: { text: 'Vingt étages à pied, ____-le-bol !', answer: 'ras', wrong: ['rase', 'rat', 'bras'], pt: 'Vinte andares a pé, estou de saco cheio!' },
      explanation: {
        lead: 'A tigela (**bol**) está cheia até a borda (**ras**).',
        blocks: [
          block('Mais educado', 'Mesma ideia.', [
            ["j'en ai **marre**", 'estou farto'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('abidjan-appartement', 'La coloc du vingtième', {
      cefr: 'B1',
      summaryPt: 'Na visita ao apartamento: o aluguel, o elevador e a regra do iogurte',
      topics: ['home', 'money'],
      dialogue: {
        scene: 'Une étudiante te fait visiter une chambre à louer.',
        scenePt: 'Uma estudante mostra a você um quarto para alugar.',
        partner: { name: 'Mariam, étudiante', icon: '🏢' },
        turns: [
          { speaker: 'them', text: "Désolée pour l'escalier ! On respire, on est arrivés.", pt: 'Desculpe a escada! Respire, chegamos.' },
          { speaker: 'you', text: "Vingt étages... L'____ est encore en panne.", answer: 'ascenseur', wrong: ['ascenseurs', 'assiette', 'astuce'], pt: 'Vinte andares... O elevador está quebrado de novo.' },
          { speaker: 'them', text: 'Il marche un jour sur deux. Voilà ta chambre !', pt: 'Funciona dia sim, dia não. Aqui está o seu quarto!' },
          { speaker: 'you', text: 'Elle est claire. Il y a des meubles ?', pt: 'É claro. Tem móveis?', wrong: ['Elle est claire. Il y a de meubles ?', 'Il est claire. Il y a des meubles ?', 'Elle est claire. Il y a des meublés ?'] },
          { speaker: 'them', text: 'Un matelas et une vue sur la lagune.', pt: 'Um colchão e uma vista para a lagoa.' },
          { speaker: 'you', text: "C'est l'essentiel ! On partage le ____ à quatre.", answer: 'loyer', wrong: ['loyers', 'loi', 'loup'], pt: 'É o essencial! A gente divide o aluguel em quatro.' },
          { speaker: 'them', text: "Oui, et l'électricité aussi. Et une règle : on ne touche pas aux yaourts !", pt: 'É, e a luz também. E uma regra: não se mexe nos iogurtes!' },
          { speaker: 'you', text: 'Promis ! Qui fait le ____ cette semaine ?', answer: 'ménage', wrong: ['ménages', 'message', 'menthe'], pt: 'Prometo! Quem faz a faxina esta semana?' },
          { speaker: 'them', text: 'Celui qui a mangé les yaourts.', pt: 'Quem comeu os iogurtes.' },
          { speaker: 'you', text: 'Quand peut-on ____ ?', answer: 'emménager', wrong: ['emménageons', 'emménagez', 'emménagions'], pt: 'Quando a gente pode se mudar?' },
          { speaker: 'them', text: 'Demain ! Apporte un chargeur, le nôtre a disparu.', pt: 'Amanhã! Traga um carregador, o nosso sumiu.' },
          { speaker: 'you', text: "D'accord, j'apporte aussi des yaourts !", pt: 'Combinado, trago iogurtes também!', wrong: ["D'accord, j'apporter aussi des yaourts !", "D'accord, je apporte aussi des yaourts !", "D'accord, j'apporte aussi de yaourts !"] },
          { speaker: 'them', text: 'Bienvenue chez toi !', pt: 'Bem-vindo à sua casa!' },
        ],
      },
    }),
    frenchDialogue('abidjan-garage', 'Le garage de Treichville', {
      cefr: 'B1',
      summaryPt: 'Na oficina: a pane, o relatório curto e o conserto com arame',
      topics: ['transport', 'descriptions'],
      dialogue: {
        scene: 'Un mécanicien regarde sous le bus jaune.',
        scenePt: 'Um mecânico olha debaixo do micro-ônibus amarelo.',
        partner: { name: 'Moussa, garagiste', icon: '🔧' },
        turns: [
          { speaker: 'them', text: "Aïe, aïe, aïe... Vous venez d'où avec ça ?", pt: 'Ai, ai, ai... De onde você vem com isto?' },
          { speaker: 'you', text: 'Du Brésil. On est tombés en ____ au carrefour.', answer: 'panne', wrong: ['pannes', 'panier', 'pain'], pt: 'Do Brasil. O carro da gente quebrou no cruzamento.' },
          { speaker: 'them', text: 'Du Brésil ! Et il roule encore ! Respect.', pt: 'Do Brasil! E ainda anda! Tiro o chapéu.' },
          { speaker: 'you', text: "C'est grave ?", pt: 'É grave?', wrong: ["C'est gravier ?", "C'est la grave ?", 'Ce grave ?'] },
          { speaker: 'them', text: "Non. Une pièce cassée. J'ai une solution.", pt: 'Não. Uma peça quebrada. Tenho uma solução.' },
          { speaker: 'you', text: 'Désolé, je suis ____ ! Ça prend combien de temps ?', answer: 'pressé', wrong: ['pressée', 'pressés', 'preuve'], pt: 'Desculpe, estou com pressa! Quanto tempo leva?' },
          { speaker: 'them', text: 'Un café. Du fil de fer, un vieux pneu, et voilà !', pt: 'Um café. Arame, um pneu velho, e pronto!' },
          { speaker: 'you', text: 'Ce ____ répare tout, même les cœurs. Vous êtes un artiste !', answer: 'garage', wrong: ['garages', 'gare', 'gardien'], pt: 'Esta oficina conserta tudo, até corações. Você é um artista!' },
          { speaker: 'them', text: "C'est ma femme qui dit ça. Essayez le klaxon !", pt: 'É a minha mulher que diz isso. Experimente a buzina!' },
          { speaker: 'you', text: 'Le ____ marche mieux que les freins.', answer: 'klaxon', wrong: ['klaxons', 'plafond', 'plan'], pt: 'A buzina funciona melhor que os freios.' },
          { speaker: 'them', text: "Alors, je m'occupe des freins. Deuxième café !", pt: 'Então, vou cuidar dos freios. Segundo café!' },
        ],
      },
    }),
    frenchDialogue('abidjan-telephone', 'Mon téléphone est mort', {
      cefr: 'B1',
      summaryPt: 'No café: o sinal, o carregador e a mensagem que não chega',
      topics: ['communication', 'home'],
      dialogue: {
        scene: "Tu dois envoyer un message, mais ton téléphone s'éteint.",
        scenePt: 'Você precisa mandar uma mensagem, mas o seu celular desliga.',
        partner: { name: 'Serge, serveur', icon: '☕' },
        turns: [
          { speaker: 'them', text: 'Tu fais une drôle de tête, ça va ?', pt: 'Você está com uma cara estranha, tudo bem?' },
          { speaker: 'you', text: "Non ! Quelqu'un a un ____ ?", answer: 'chargeur', wrong: ['chargeurs', 'charmeur', 'chaleur'], pt: 'Não! Alguém tem um carregador?' },
          { speaker: 'them', text: 'Prends le mien. La prise est derrière le canapé.', pt: 'Pegue o meu. A tomada fica atrás do sofá.' },
          { speaker: 'you', text: 'Avec ce chargeur, tu me rends vraiment ____.', answer: 'service', wrong: ['services', 'serviette', 'cerveau'], pt: 'Com este carregador, você está mesmo me quebrando um galho.' },
          { speaker: 'them', text: "C'est rien, mon pote ! Tu attends un message ?", pt: 'Não é nada, parceiro! Está esperando uma mensagem?' },
          { speaker: 'you', text: 'Oui, de Prisca. Elle vient me chercher.', pt: 'Estou, da Prisca. Ela vem me buscar.', wrong: ['Oui, de Prisca. Elle vient me cherche.', 'Oui, de Prisca. Il vient me chercher.', 'Oui, de Prisca. Elle vient chercher-moi.'] },
          { speaker: 'them', text: "La reine de la moto ? Alors, écoute, c'est plus simple.", pt: 'A rainha da moto? Então, escute, é mais simples.' },
          { speaker: 'you', text: "Je n'entends que des klaxons.", pt: 'Só ouço buzinas.', wrong: ["Je n'attends que des klaxons.", "Je n'entends pas que klaxons.", "J'entends que des klaxon."] },
          { speaker: 'them', text: "Attends... Voilà ! La samba. C'est elle !", pt: 'Espere... Pronto! O samba. É ela!' },
          { speaker: 'you', text: 'Ha ha ! Son ____ joue une samba.', answer: 'klaxon', wrong: ['klaxons', 'plafond', 'plan'], pt: 'Ha, ha! A buzina dela toca um samba.' },
          { speaker: 'them', text: 'Plus rapide que le réseau !', pt: 'Mais rápida que a rede!' },
          { speaker: 'you', text: 'Merci, Serge ! Restons en ____ !', answer: 'contact', wrong: ['contacts', 'contrat', 'courant'], pt: 'Obrigado, Serge! Vamos manter contato!' },
          { speaker: 'them', text: "Garde le chargeur, j'en trouve dix par semaine !", pt: 'Fique com o carregador, eu acho dez por semana!' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: "Prisca, la reine de la circulation, t'emmène sur sa moto à travers la ville.",
      scenePt: 'A Prisca, a rainha do trânsito, leva você na moto dela pela cidade.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Monte ! Casque, mains ici, et ne ferme pas les yeux.', pt: 'Suba! Capacete, mãos aqui, e não feche os olhos.' },
        { speaker: 'you', text: 'Elle est rose ! Elle est rapide ?', pt: 'É rosa! Ela é rápida?', wrong: ['Il est rose ! Il est rapide ?', 'Elle est rose ! Elle est rapidement ?', 'Elle est rouge ! Elle est rapidité ?'] },
        { speaker: 'them', text: 'Rapide ? Elle est timide, elle freine toute seule. On y va !', pt: 'Rápida? Ela é tímida, freia sozinha. Vamos!' },
        { speaker: 'you', text: 'Aaah ! Au ____, tout le monde passe en même temps.', answer: 'carrefour', wrong: ['carrefours', 'cadeau', 'carte'], pt: 'Aaah! No cruzamento, todo mundo passa ao mesmo tempo.' },
        { speaker: 'them', text: 'Mais non, chacun son tour... en même temps !', pt: 'Que nada, cada um na sua vez... ao mesmo tempo!' },
        { speaker: 'you', text: "Il y a un policier ! L'____ siffle et tout s'arrête.", answer: 'agent', wrong: ['agents', 'âge', 'argent'], pt: 'Tem um policial! O agente apita e tudo para.' },
        { speaker: 'them', text: "C'est Fofana. Bonjour, chef ! Il danse le samedi.", pt: 'É o Fofana. Bom dia, chefe! Ele dança aos sábados.' },
        { speaker: 'you', text: "Ici, on ____ pour dire bonjour. J'ai compris !", answer: 'klaxonne', wrong: ['klaxonnent', 'klaxonner', 'klaxonnons'], pt: 'Aqui, a gente buzina para dizer oi. Entendi!' },
        { speaker: 'them', text: "Un coup : bonjour. Deux : j'arrive. Trois : tu es beau !", pt: 'Uma vez: bom dia. Duas: estou chegando. Três: você é bonito!' },
        { speaker: 'you', text: 'Et dix ?', pt: 'E dez?', wrong: ['Est dix ?', 'Et dixième fois de ?', 'Et des ?'] },
        { speaker: 'them', text: "Dix, c'est un mariage, ou les freins. Tiens-toi !", pt: 'Dez é um casamento, ou os freios. Segure-se!' },
        { speaker: 'you', text: "La ____ avant tout ! S'il te plaît !", answer: 'sécurité', wrong: ['sécurités', 'secret', 'semaine'], pt: 'Segurança em primeiro lugar! Por favor!' },
        { speaker: 'them', text: 'Regarde plutôt la vue : le Plateau, la lagune !', pt: 'Olhe é a vista: o Plateau, a lagoa!' },
        { speaker: 'you', text: "C'est magnifique ! Les ____ se reflètent dans la lagune.", answer: 'gratte-ciel', wrong: ['gratte-ciels', 'grotte', 'grand-mère'], pt: 'É magnífico! Os arranha-céus se refletem na lagoa.' },
        { speaker: 'them', text: 'Il y a dix ans, je vendais des cartes de téléphone ici.', pt: 'Há dez anos, eu vendia cartões telefônicos aqui.' },
        { speaker: 'you', text: 'Elle est ____ et généreuse. Et maintenant ?', answer: 'ambitieuse', wrong: ['ambitieux', 'ambitieuses', 'amoureux'], pt: 'Ela é ambiciosa e generosa. E agora?' },
        { speaker: 'them', text: "Maintenant, j'ai douze motos, et je t'offre un café !", pt: 'Agora, tenho doze motos, e ofereço um café a você!' },
      ],
    },
    {
      scene: "Prisca te propose un boulot d'un jour : livreur de poisson braisé.",
      scenePt: 'A Prisca oferece a você um trabalho de um dia: entregador de peixe na brasa.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "J'ai un livreur malade et trente repas. Tu bosses avec moi ?", pt: 'Estou com um entregador doente e trinta refeições. Trabalha comigo?' },
        { speaker: 'you', text: "Moi ? Mon ____ est dans l'autre sac !", answer: 'permis', wrong: ['père', 'pèlerin', 'percussion'], pt: 'Eu? A minha carteira está na outra bolsa!' },
        { speaker: 'them', text: 'À pied, alors ! Première adresse : le Plateau, vingtième étage.', pt: 'A pé, então! Primeiro endereço: Plateau, vigésimo andar.' },
        { speaker: 'you', text: "Le code de la porte, c'est quoi ?", pt: 'Qual é a senha da porta?', wrong: ["Le code de la porte, c'est qui ?", "La code de la porte, c'est quoi ?", "Le code du porte, c'est quoi ?"] },
        { speaker: 'them', text: 'Personne ne le sait. Souris au gardien.', pt: 'Ninguém sabe. Sorria para o porteiro.' },
        { speaker: 'you', text: "Je n'ai pas de ____ ! Comment je t'appelle ?", answer: 'réseau', wrong: ['réseaux', 'réserve', 'respect'], pt: 'Estou sem sinal! Como eu ligo para você?' },
        { speaker: 'them', text: 'Crie par la fenêtre, je suis en bas. Vas-y !', pt: 'Grite pela janela, estou lá embaixo. Vá!' },
        { speaker: 'you', text: 'Voilà, livré ! Ils ont donné un pourboire.', pt: 'Pronto, entregue! Deram uma gorjeta.', wrong: ['Voilà, livrée ! Ils ont donner un pourboire.', 'Voilà, livré ! Ils ont donné un pour boire de.', 'Voilà, livre ! Ils ont donné un pourboire.'] },
        { speaker: 'them', text: "Bravo ! Plus que vingt-neuf. Pourquoi tu t'assois ?", pt: 'Parabéns! Só faltam vinte e nove. Por que você está se sentando?' },
        { speaker: 'you', text: 'Mes jambes ! Il va falloir ____ dur.', answer: 'bosser', wrong: ['bosse', 'bossons', 'bossez'], pt: 'As minhas pernas! Vai ser preciso ralar muito.' },
        { speaker: 'them', text: "C'est le métier ! Mes gars le font chaque jour.", pt: 'É a profissão! Os meus rapazes fazem isso todo dia.' },
        { speaker: 'you', text: 'Au ____, tout le monde ! Donne-moi le suivant.', answer: 'boulot', wrong: ['boulots', 'bouton', 'bout'], pt: 'Ao trabalho, todo mundo! Me dê o próximo.' },
        { speaker: 'them', text: "J'aime cet esprit ! Tu veux une carrière chez moi ?", pt: 'Gosto desse espírito! Quer uma carreira comigo?' },
        { speaker: 'you', text: 'Peut-être ! Mais je veux une avance.', pt: 'Talvez! Mas quero um adiantamento.', wrong: ['Peut-être ! Mais je veux un avance.', 'Peut-être ! Mais je veux une avant.', 'Peux-être ! Mais je veux une avance.'] },
        { speaker: 'them', text: 'Ha ha ! Je te paie en poisson.', pt: 'Ha, ha! Eu pago você em peixe.' },
        { speaker: 'you', text: "Parfait, j'ai faim ! C'est le dernier ?", pt: 'Perfeito, estou com fome! É o último?', wrong: ["Parfait, je suis faim ! C'est le dernier ?", "Parfait, j'ai faim ! C'est la dernier ?", "Parfait, j'ai femme ! C'est le dernier ?"] },
        { speaker: 'them', text: 'Le dernier, et il est à ton nom. Bon appétit, collègue !', pt: 'O último, e está no seu nome. Bom apetite, colega!' },
      ],
    },
    {
      scene: "L'électricité est coupée dans tout le quartier, et Prisca organise la soirée.",
      scenePt: 'Faltou luz no bairro inteiro, e a Prisca organiza a noite.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Pas de panique ! Qui a des bougies ?', pt: 'Sem pânico! Quem tem velas?' },
        { speaker: 'you', text: "J'en ai dans le bus. La ____ est sous contrôle... presque.", answer: 'situation', wrong: ['situations', 'station', 'sensation'], pt: 'Tenho no micro-ônibus. A situação está sob controle... quase.' },
        { speaker: 'them', text: 'Presque ? Toute la rue est là, avec ses chaises !', pt: 'Quase? A rua inteira está aqui, com as cadeiras!' },
        { speaker: 'you', text: "Sans ____, on raconte des histoires. C'est une bonne idée !", answer: 'électricité', wrong: ['électricités', 'élégance', 'élève'], pt: 'Sem luz, a gente conta histórias. É uma boa ideia!' },
        { speaker: 'them', text: 'Le frigo va chauffer. Apportez les poissons, on grille tout !', pt: 'A geladeira vai esquentar. Tragam os peixes, vamos assar tudo!' },
        { speaker: 'you', text: 'Et la musique ? Le poste est branché...', pt: 'E a música? O som está na tomada...', wrong: ['Et la musique ? Le poste est blanche...', 'Et le musique ? Le poste est branché...', 'Et la musique ? La poste est branché...'] },
        { speaker: 'them', text: "Et la batterie de ma moto, c'est pour quoi ?", pt: 'E a bateria da minha moto, serve para quê?' },
        { speaker: 'you', text: 'Prisca a toujours une ____.', answer: 'solution', wrong: ['solutions', 'soleil', 'solitude'], pt: 'A Prisca sempre tem uma solução.' },
        { speaker: 'them', text: 'Voilà ! Regarde, le proprio danse avec les locataires.', pt: 'Pronto! Olhe, o dono está dançando com os inquilinos.' },
        { speaker: 'you', text: 'Incroyable ! Le nouveau ____ joue du tambour.', answer: 'locataire', wrong: ['locataires', 'colocataire', 'secrétaire'], pt: 'Incrível! O novo inquilino toca tambor.' },
        { speaker: 'them', text: 'Ha ha ! Tu vois, la ville se parle enfin.', pt: 'Ha, ha! Está vendo, a cidade enfim conversa.' },
        { speaker: 'you', text: 'La vie ____ ne dort jamais. Mais ce soir, pas une lumière !', answer: 'urbaine', wrong: ['urbain', 'urbains', 'urbaines'], pt: 'A vida urbana nunca dorme. Mas esta noite, nem uma luz!' },
        { speaker: 'them', text: 'Alors, on voit les étoiles. Même à Abidjan !', pt: 'Então, a gente vê as estrelas. Até em Abidjan!' },
        { speaker: 'you', text: "C'est vrai. J'aimerais que la panne dure.", pt: 'É verdade. Queria que a pane durasse.', wrong: ["C'est vrai. J'aimerai que la panne durer.", "C'est vrai. J'aimerais que le panne dure.", "C'est vrai. J'aimerais la panne que dure."] },
        { speaker: 'them', text: "Zut ! Ça y est, tout s'allume !", pt: 'Droga! Pronto, tudo acendeu!' },
        { speaker: 'you', text: "L'____ est revenue ! Qui a crié « oh non » ?", answer: 'électricité', wrong: ['électricités', 'élégance', 'élève'], pt: 'A luz voltou! Quem gritou "ah, não"?' },
        { speaker: 'them', text: 'Tout le quartier ! Allez, on éteint, et on continue.', pt: 'O bairro inteiro! Vamos apagar e continuar.' },
      ],
    },
  ],
}
