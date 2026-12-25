import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 13: Cayenne. The first town in French: papers, the town hall, the post office, addresses,
// and the small words that make a sentence sound official.

const s = frenchSense('A2')

export const phase13: Phase = {
  id: 'fr:a2:01',
  number: 13,
  cefr: 'A2',
  city: 'Caiena',
  region: 'Guiana Francesa',
  arrival: 'A placa da estrada mudou de língua: aqui o Brasil acabou e a França começou, no meio da floresta. Em Caiena você preenche papéis, acha o endereço e descobre que já se vira em francês.',
  senses: [
    s('rentrer', 'verb', {
      definition: "aller chez soi ; aussi, passer de l'extérieur à l'intérieur",
      definitionPt: 'ir para a sua casa; também, passar de fora para dentro',
      translationPt: 'voltar para casa; entrar', english: 'to go home', topics: ['actions', 'home'],
      examples: [
        x('Je ____ à six heures.', 'rentre', 'Eu volto para casa às seis.'),
        x('Ils sont ____ tard hier soir.', 'rentrés', 'Eles voltaram tarde ontem à noite.', 'pc'),
        x('____, il pleut !', 'Rentrez', 'Entrem, está chovendo!', 'i'),
      ],
      explanation: {
        lead: '**Rentrer** é "voltar para casa". Não precisa dizer a palavra "casa": já está dentro do verbo.',
        blocks: [
          block('Três "voltar"', 'O francês escolhe pelo lugar.', [
            ['je **rentre**', 'eu volto para casa'],
            ['je **reviens**', 'eu volto aqui'],
            ['je **retourne** là-bas', 'eu volto lá'],
          ]),
          block('A volta às aulas', 'Em setembro, a França inteira fala dela.', [
            ['la **rentrée**', 'a volta às aulas'],
          ]),
        ],
      },
    }),
    s('présenter', 'verb', {
      definition: "dire à quelqu'un le nom d'une autre personne ; aussi, montrer un document",
      definitionPt: 'dizer a alguém o nome de outra pessoa; também, mostrar um documento',
      translationPt: 'apresentar', english: 'to introduce; to present', topics: ['communication', 'people'],
      examples: [
        x('Je vous ____ ma femme.', 'présente', 'Eu lhe apresento a minha esposa.'),
        x("Il a ____ son passeport à l'agent.", 'présenté', 'Ele apresentou o passaporte ao agente.', 'pc'),
        x('Vous devez ____ ce papier au guichet.', 'présenter', 'O senhor deve apresentar este papel no guichê.', 'inf'),
      ],
      explanation: {
        lead: '**Présenter** é "apresentar", sem o "a" do começo.',
        blocks: [
          block('Apresentar alguém', 'A frase pronta é curta.', [
            ['je te **présente** Paul', 'este é o Paul'],
          ]),
          block('Apresentar-se', 'Com "me", você fala de si.', [
            ['je me **présente**', 'eu me apresento'],
          ]),
        ],
      },
    }),
    s('remplir', 'verb', {
      definition: "mettre quelque chose jusqu'en haut ; aussi, écrire dans un formulaire",
      definitionPt: 'pôr algo até em cima; também, escrever num formulário',
      translationPt: 'encher; preencher', english: 'to fill; to fill in', topics: ['actions', 'work'],
      antonym: ['vider', 'esvaziar'],
      examples: [
        x("____ ce formulaire, s'il vous plaît.", 'Remplissez', 'Preencha este formulário, por favor.', 'i'),
        x("Elle ____ les verres d'eau.", 'remplit', 'Ela enche os copos de água.'),
        x("J'ai ____ trois pages !", 'rempli', 'Eu preenchi três páginas!', 'pc'),
      ],
      explanation: {
        lead: '**Remplir** é "encher" e "preencher". Por dentro tem **plein** (cheio) em outra forma: "pli".',
        blocks: [
          block('Papel ou copo', 'O português usa dois verbos; o francês, um.', [
            ['**remplir** un formulaire', 'preencher um formulário'],
            ['**remplir** un verre', 'encher um copo'],
          ]),
        ],
      },
    }),
    s('signer', 'verb', {
      definition: "écrire son nom au bas d'un papier",
      definitionPt: 'escrever o nome embaixo de um papel',
      translationPt: 'assinar', english: 'to sign', topics: ['work', 'actions'],
      examples: [
        x('____ ici, madame.', 'Signez', 'Assine aqui, senhora.', 'i'),
        x('Je ____ le contrat demain matin.', 'signe', 'Eu assino o contrato amanhã de manhã.'),
        x('Tu as ____ sans lire ?', 'signé', 'Você assinou sem ler?', 'pc'),
      ],
      explanation: {
        lead: '**Signer** é "assinar". O **"gn"** soa "nh": "si-nhê".',
        blocks: [
          block('A assinatura', 'O substantivo termina em "-ature".', [
            ['une **signature**', 'uma assinatura'],
            ['**signez** ici', 'assine aqui'],
          ]),
        ],
      },
    }),
    s('rappeler', 'verb', {
      definition: 'téléphoner encore une fois ; aussi, faire penser à',
      definitionPt: 'telefonar mais uma vez; também, fazer lembrar',
      translationPt: 'ligar de volta; lembrar', english: 'to call back; to remind', topics: ['communication'],
      examples: [
        x('Je te ____ dans cinq minutes.', 'rappelle', 'Eu te ligo de volta em cinco minutos.'),
        x('Cette rue me ____ Belém.', 'rappelle', 'Esta rua me lembra Belém.'),
        x("Elle n'a pas ____.", 'rappelé', 'Ela não ligou de volta.', 'pc'),
      ],
      explanation: {
        lead: '**Rappeler** é appeler mais "re-": chamar de novo. Também é "fazer lembrar".',
        blocks: [
          block('Ligar de volta', 'Muito usado ao telefone.', [
            ['je vous **rappelle**', 'eu ligo de volta para o senhor'],
          ]),
          block('Fazer lembrar', 'A coisa vem primeiro.', [
            ['ça me **rappelle** mon enfance', 'isso me lembra a minha infância'],
            ['je me **souviens**', 'eu me lembro'],
          ]),
        ],
      },
    }),
    s('sembler', 'verb', {
      definition: "avoir l'air",
      definitionPt: 'ter a aparência de',
      translationPt: 'parecer', english: 'to seem', topics: ['descriptions'],
      synonyms: { paraître: 'parecer' },
      examples: [
        x('Le bureau ____ fermé.', 'semble', 'O escritório parece fechado.'),
        x('Ils ____ perdus, ces touristes.', 'semblent', 'Eles parecem perdidos, estes turistas.'),
        x('Tout ____ facile au début.', 'semblait', 'Tudo parecia fácil no começo.', 'im'),
      ],
      explanation: {
        lead: '**Sembler** é "parecer". Lembre de "semelhante" e "semblante".',
        blocks: [
          block('Me parece que', 'Com "il me", dá uma opinião educada.', [
            ['il me **semble** que oui', 'acho que sim'],
          ]),
          block('Parecer com alguém é outro verbo', 'Aí se usa ressembler.', [
            ['elle **ressemble** à sa mère', 'ela se parece com a mãe'],
          ]),
        ],
      },
    }),
    s('exister', 'verb', {
      definition: 'être réel',
      definitionPt: 'ser real',
      translationPt: 'existir', english: 'to exist', topics: ['descriptions'],
      examples: [
        x("Ce village n'____ plus.", 'existe', 'Este povoado não existe mais.'),
        x('Des solutions ____, cherchons.', 'existent', 'Existem soluções, vamos procurar.'),
        x('Ces papiers ____ déjà en 1950.', 'existaient', 'Estes papéis já existiam em 1950.', 'im'),
      ],
      explanation: {
        lead: '**Exister** é "existir". O **"x"** entre vogais, no começo da palavra, soa "gz".',
        blocks: [
          block('Na loja', 'Pergunte se há outra cor ou outro tamanho.', [
            ['ça **existe** en bleu ?', 'tem em azul?'],
          ]),
        ],
      },
    }),
    s('accepter', 'verb', {
      definition: 'dire oui à une offre',
      definitionPt: 'dizer sim a uma oferta',
      translationPt: 'aceitar', english: 'to accept', topics: ['communication'],
      antonym: ['refuser', 'recusar'],
      examples: [
        x('Vous ____ les cartes ?', 'acceptez', 'Vocês aceitam cartão?'),
        x('Il ____ toujours nos invitations.', 'accepte', 'Ele sempre aceita os nossos convites.'),
        x("J'ai ____ ce travail.", 'accepté', 'Eu aceitei este trabalho.', 'pc'),
      ],
      explanation: {
        lead: '**Accepter** é "aceitar". Os dois **"c"** soam "ks": "ak-sep-tê".',
        blocks: [
          block('Aceitar fazer', 'Antes de outro verbo, entra **"de"**.', [
            ["j'**accepte de** partir", 'eu aceito ir embora'],
          ]),
          block('Pagar com cartão', 'A pergunta mais útil do caixa.', [
            ['vous **acceptez** la carte ?', 'vocês aceitam cartão?'],
          ]),
        ],
      },
    }),
    s('refuser', 'verb', {
      definition: 'dire non à une offre',
      definitionPt: 'dizer não a uma oferta',
      translationPt: 'recusar', english: 'to refuse', topics: ['communication'],
      antonym: ['accepter', 'aceitar'],
      examples: [
        x('Elle ____ de payer deux fois.', 'refuse', 'Ela se recusa a pagar duas vezes.'),
        x('Ils ont ____ mon dossier.', 'refusé', 'Eles recusaram a minha papelada.', 'pc'),
        x('Ne ____ pas ce cadeau !', 'refusez', 'Não recusem este presente!', 'i'),
      ],
      explanation: {
        lead: '**Refuser** é "recusar". O **"s"** entre vogais soa "z".',
        blocks: [
          block('Recusar-se a fazer', 'O francês não usa "se", só **"de"**.', [
            ['il **refuse de** signer', 'ele se recusa a assinar'],
          ]),
        ],
      },
    }),
    s('accompagner', 'verb', {
      definition: "aller avec quelqu'un",
      definitionPt: 'ir com alguém',
      translationPt: 'acompanhar', english: 'to go with, to accompany', topics: ['actions', 'people'],
      examples: [
        x('Je vous ____ à la porte.', 'accompagne', 'Eu acompanho o senhor até a porta.'),
        x("Sa sœur l'____ partout.", 'accompagne', 'A irmã o acompanha por toda parte.'),
        x('Le guide nous a ____.', 'accompagnés', 'O guia nos acompanhou.', 'pc'),
      ],
      explanation: {
        lead: '**Accompagner** é "acompanhar". O **"gn"** é o nosso "nh" nas duas línguas.',
        blocks: [
          block('Acompanhamento do prato', 'O garçom pergunta o que vai junto.', [
            ['et comme **accompagnement** ?', 'e de acompanhamento?'],
          ]),
        ],
      },
    }),
    s('vérifier', 'verb', {
      definition: 'regarder si tout est juste',
      definitionPt: 'olhar se está tudo certo',
      translationPt: 'verificar, conferir', english: 'to check', topics: ['actions'],
      synonyms: { contrôler: 'controlar' },
      examples: [
        x("____ la date, s'il vous plaît.", 'Vérifiez', 'Verifique a data, por favor.', 'i'),
        x("Je ____ l'adresse sur la carte.", 'vérifie', 'Eu confiro o endereço no mapa.'),
        x('Il a ____ deux fois.', 'vérifié', 'Ele conferiu duas vezes.', 'pc'),
      ],
      explanation: {
        lead: '**Vérifier** é "verificar". O nosso "-ficar" vira **"-fier"**.',
        blocks: [
          block('O "-ficar" francês', 'O truque dá vários verbos de graça.', [
            ['véri**fier**', 'verificar'],
            ['identi**fier**', 'identificar'],
            ['simpli**fier**', 'simplificar'],
          ]),
        ],
      },
    }),
    s('ajouter', 'verb', {
      definition: 'mettre en plus',
      definitionPt: 'pôr a mais',
      translationPt: 'acrescentar', english: 'to add', topics: ['actions'],
      antonym: ['enlever', 'tirar'],
      examples: [
        x('____ votre numéro ici.', 'Ajoutez', 'Acrescente o seu número aqui.', 'i'),
        x('Il ____ toujours un mot gentil.', 'ajoute', 'Ele sempre acrescenta uma palavra gentil.'),
        x("J'ai ____ du sucre.", 'ajouté', 'Eu acrescentei açúcar.', 'pc'),
      ],
      explanation: {
        lead: '**Ajouter** é "acrescentar". Não confunda com "ajudar", que é aider.',
        blocks: [
          block('Ajouter ou aider?', 'São parecidos só na escrita.', [
            ["j'**ajoute** du sel", 'eu acrescento sal'],
            ["j'**aide** mon père", 'eu ajudo o meu pai'],
          ]),
        ],
      },
    }),
    s('déranger', 'verb', {
      definition: "empêcher quelqu'un d'être tranquille",
      definitionPt: 'impedir alguém de ficar tranquilo',
      translationPt: 'incomodar', english: 'to disturb', topics: ['actions', 'people'],
      examples: [
        x('Je ne vous ____ pas ?', 'dérange', 'Não estou incomodando o senhor?'),
        x('Le bruit ____ les voisins.', 'dérange', 'O barulho incomoda os vizinhos.'),
        x('Pardon de vous ____.', 'déranger', 'Desculpe incomodar.', 'inf'),
      ],
      explanation: {
        lead: '**Déranger** é "incomodar". Por dentro: dé + ranger, "tirar da ordem".',
        blocks: [
          block('Ao bater numa porta', 'Fica muito educado.', [
            ['je vous **dérange** ?', 'incomodo?'],
          ]),
          block('Não perturbe', 'A plaquinha do hotel.', [
            ['ne pas **déranger**', 'não perturbe'],
          ]),
        ],
      },
    }),
    s('emmener', 'verb', {
      definition: "prendre quelqu'un avec soi vers un endroit",
      definitionPt: 'levar alguém consigo para um lugar',
      translationPt: 'levar (alguém)', english: 'to take (someone)', topics: ['actions', 'transport'],
      examples: [
        x("Je t'____ à la mairie.", 'emmène', 'Eu te levo à prefeitura.'),
        x("Il ____ les enfants à l'école.", 'emmène', 'Ele leva as crianças para a escola.'),
        x('Elle nous a ____ au marché.', 'emmenés', 'Ela nos levou à feira.', 'pc'),
      ],
      explanation: {
        lead: '**Emmener** é levar uma **pessoa**. O começo soa "ã", pelo nariz.',
        blocks: [
          block('Pessoa ou coisa?', 'O português usa "levar" para tudo.', [
            ["j'**emmène** mon fils", 'eu levo o meu filho'],
            ["j'**emporte** mon sac", 'eu levo a minha bolsa'],
          ]),
        ],
      },
    }),
    s('ainsi', 'adverb', {
      definition: 'de cette façon',
      definitionPt: 'desta forma',
      translationPt: 'assim', english: 'thus, this way', topics: ['descriptions'],
      synonyms: { 'comme ça': 'assim' },
      examples: [
        x("C'est ____ que tout a commencé.", 'ainsi', 'Foi assim que tudo começou.', 'pc', { wrong: ['personne', 'rien', 'très'] }),
        x('Pourquoi me regardes-tu ____ ?', 'ainsi', 'Por que você me olha assim?', 'p', { wrong: ['rien', 'très', 'jamais'] }),
        x('Signez ici ; ____, tout sera prêt.', 'ainsi', 'Assine aqui; assim, tudo vai ficar pronto.', 'f', { wrong: ['très', 'rien', 'où'] }),
      ],
      explanation: {
        lead: '**Ainsi** é "assim", mais comum na escrita. Na conversa, prefira **comme ça**.',
        blocks: [
          block('Escrita e conversa', 'O sentido é o mesmo.', [
            ['**ainsi**', 'assim (escrito)'],
            ['comme **ça**', 'assim (falado)'],
          ]),
          block('Assim como', 'Junto com que.', [
            ['**ainsi que** moi', 'assim como eu'],
          ]),
        ],
      },
    }),
    s('sûrement', 'adverb', {
      definition: 'avec peu de doute',
      definitionPt: 'com pouca dúvida',
      translationPt: 'com certeza, provavelmente', english: 'probably, surely', topics: ['descriptions'],
      examples: [
        x('Il est ____ à la poste.', 'sûrement', 'Ele deve estar no correio.', 'p', { wrong: ['personne', 'où', 'rien'] }),
        x('Tu as ____ raison.', 'sûrement', 'Você deve ter razão.', 'p', { wrong: ['personne', 'où', 'rien'] }),
        x('On va ____ attendre longtemps.', 'sûrement', 'A gente com certeza vai esperar muito.', 'p', { wrong: ['personne', 'où', 'rien'] }),
      ],
      explanation: {
        lead: 'Cuidado: **sûrement** é um "deve ser", e não uma certeza total.',
        blocks: [
          block('Provável ou certo?', 'Quem tem certeza mesmo diz outra coisa.', [
            ['il est **sûrement** là', 'ele deve estar lá'],
            ["je suis **sûr** qu'il est là", 'tenho certeza de que ele está lá'],
          ]),
        ],
      },
    }),
    s('voici', 'adverb', {
      definition: 'mot pour montrer une chose ou une personne près de soi',
      definitionPt: 'palavra para mostrar uma coisa ou pessoa perto de si',
      translationPt: 'aqui está, este é', english: 'here is', topics: ['communication'],
      synonyms: { voilà: 'aqui está' },
      examples: [
        x('____ mon passeport.', 'Voici', 'Aqui está o meu passaporte.', 'p', { wrong: ['Très', 'Rien', 'Jamais'] }),
        x('____ Karim, mon voisin.', 'Voici', 'Este é o Karim, meu vizinho.', 'p', { wrong: ['Très', 'Rien', 'Jamais'] }),
        x('La ____, votre lettre !', 'voici', 'Aqui está ela, a sua carta!', 'p', { wrong: ['très', 'rien', 'jamais'] }),
      ],
      explanation: {
        lead: '**Voici** é "aqui está". Vem de "vois ici": veja aqui.',
        blocks: [
          block('Voici e voilà', 'Hoje os dois se misturam, e voilà é bem mais comum.', [
            ['**voici** la clé', 'aqui está a chave'],
            ['**voilà** la clé', 'aqui está a chave'],
          ]),
        ],
      },
    }),
    s('celui', 'pronoun', {
      definition: 'mot pour ne pas répéter un nom masculin',
      definitionPt: 'palavra para não repetir um substantivo masculino',
      translationPt: 'aquele, o', english: 'the one', topics: ['descriptions'],
      examples: [
        x('Mon sac est noir, ____ de Manon est bleu.', 'celui', 'Minha bolsa é preta, a da Manon é azul.', 'p', { wrong: ['rien', 'quoi', 'personne'] }),
        x("____ qui parle, c'est la directrice.", 'Celle', 'Aquela que está falando é a diretora.', 'p', { wrong: ['Rien', 'Quoi', 'Personne'] }),
        x('Quels papiers ? ____ de la table.', 'Ceux', 'Que papéis? Os da mesa.', 'p', { wrong: ['Rien', 'Quoi', 'Personne'] }),
      ],
      explanation: {
        lead: '**Celui** evita repetir a palavra: "o de Paulo", "a que fala". Tem quatro formas.',
        blocks: [
          block('As quatro formas', 'Combinam com a coisa de que se fala.', [
            ['**celui** de Paul', 'o do Paul'],
            ['**celle** de Paul', 'a do Paul'],
            ['**ceux** de Paul', 'os do Paul'],
            ['**celles** de Paul', 'as do Paul'],
          ]),
          block('Este aqui, aquele ali', 'Na loja, aponte e diga.', [
            ['**celui-ci**', 'este aqui'],
            ['**celui-là**', 'aquele ali'],
          ]),
        ],
      },
    }),
    s('dès', 'preposition', {
      definition: "tout de suite à partir d'un moment",
      definitionPt: 'logo a partir de um momento',
      translationPt: 'já a partir de, desde', english: 'as soon as, from', topics: ['time'],
      examples: [
        x('Le guichet ouvre ____ sept heures.', 'dès', 'O guichê já abre às sete horas.', 'p', { wrong: ['sans', 'chez', 'sous'] }),
        x('Appelez-moi ____ votre retour.', 'dès', 'Ligue para mim assim que voltar.', 'i', { wrong: ['chez', 'sans', 'sous'] }),
        x("Elle travaille ____ l'aube.", 'dès', 'Ela trabalha desde o amanhecer.', 'p', { wrong: ['chez', 'sans', 'sous'] }),
      ],
      explanation: {
        lead: '**Dès** marca o começo, com pressa: "já a partir de". O acento o separa de **des** (uns).',
        blocks: [
          block('Dès ou depuis?', 'Depuis conta o tempo que passou; dès marca a largada.', [
            ['**dès** demain', 'já a partir de amanhã'],
            ['**depuis** hier', 'desde ontem'],
          ]),
          block('Assim que', 'Junto com que.', [
            ['**dès que** possible', 'assim que possível'],
          ]),
        ],
      },
    }),
    s('là-bas', 'adverb', {
      definition: "dans un endroit loin d'ici",
      definitionPt: 'num lugar longe daqui',
      translationPt: 'lá, ali adiante', english: 'over there', topics: ['places'],
      antonym: ['ici', 'aqui'],
      examples: [
        x('La mairie est ____, à gauche.', 'là-bas', 'A prefeitura fica ali adiante, à esquerda.', 'p', { wrong: ['très', 'personne', 'rien'] }),
        x('On parle français ____ ?', 'là-bas', 'Fala-se francês lá?', 'p', { wrong: ['très', 'personne', 'rien'] }),
        x('Regarde ____, un toucan !', 'là-bas', 'Olhe lá, um tucano!', 'i', { wrong: ['très', 'personne', 'rien'] }),
      ],
      explanation: {
        lead: '**Là-bas** é "lá longe". Apesar do **bas** (baixo), não quer dizer "lá embaixo".',
        blocks: [
          block('Perto e longe', 'O francês divide o espaço em três.', [
            ['**ici**', 'aqui'],
            ['**là**', 'aí, aqui'],
            ['**là-bas**', 'lá longe'],
          ]),
        ],
      },
    }),
    s('affaire', 'noun', {
      definition: 'question à régler ; au pluriel, objets personnels ou commerce',
      definitionPt: 'questão a resolver; no plural, objetos pessoais ou comércio',
      translationPt: 'assunto, caso; coisas; negócios', english: 'matter; belongings; business', gender: 'f', topics: ['work'],
      examples: [
        x("C'est une ____ de cinq minutes.", 'affaire', 'É coisa de cinco minutos.'),
        x('Prends tes ____, on part.', 'affaires', 'Pegue as suas coisas, vamos embora.', 'i'),
        x('Il voyage pour ses ____.', 'affaires', 'Ele viaja a negócios.'),
      ],
      explanation: {
        lead: '**Affaire** muda muito no plural: **mes affaires** são "as minhas coisas".',
        blocks: [
          block('Minhas coisas, meus negócios', 'O contexto separa os dois.', [
            ['mes **affaires**', 'as minhas coisas'],
            ["un homme d'**affaires**", 'um homem de negócios'],
          ]),
          block('Bom negócio', 'Na feira ou na liquidação.', [
            ['une bonne **affaire**', 'um bom negócio'],
          ]),
        ],
      },
    }),
    s('ordre', 'noun', {
      definition: "bonne organisation ; aussi, ce qu'un chef demande",
      definitionPt: 'boa organização; também, o que um chefe manda',
      translationPt: 'ordem', english: 'order', gender: 'm', topics: ['descriptions', 'work'],
      examples: [
        x('Tout est en ____, monsieur.', 'ordre', 'Está tudo em ordem, senhor.'),
        x("Classez les pages dans l'____.", 'ordre', 'Organize as páginas na ordem.', 'i'),
        x('Il donne des ____ à tout le monde.', 'ordres', 'Ele dá ordens a todo mundo.'),
      ],
      explanation: {
        lead: '**Ordre** é "ordem", mas é **masculino**: un ordre.',
        blocks: [
          block('Em ordem', 'Vale para papéis e para a casa.', [
            ['en **ordre**', 'em ordem'],
            ['par **ordre** alphabétique', 'em ordem alfabética'],
          ]),
        ],
      },
    }),
    s('droit', 'noun', {
      definition: "ce que la loi permet de faire ; aussi, l'étude des lois",
      definitionPt: 'o que a lei permite fazer; também, o estudo das leis',
      translationPt: 'direito', english: 'right; law', gender: 'm', topics: ['work'],
      examples: [
        x('Vous avez le ____ de répondre.', 'droit', 'O senhor tem o direito de responder.'),
        x('Elle étudie le ____ à Cayenne.', 'droit', 'Ela estuda direito em Caiena.'),
        x('Je connais mes ____.', 'droits', 'Eu conheço os meus direitos.'),
      ],
      explanation: {
        lead: '**Droit** é "direito" de lei. O "t" é mudo: "druá".',
        blocks: [
          block('Poder ou não poder', 'Muito comum para falar de regras.', [
            ['tu as **le droit de** partir', 'você pode ir embora'],
            ["c'est interdit, tu n'as **pas le droit**", 'é proibido, você não pode'],
          ]),
          block('Direito e direita', 'O lado direito é droite, com o "t" falado.', [
            ['le **droit**', 'o direito'],
            ['la **droite**', 'a direita'],
          ]),
        ],
      },
    }),
    s('papier', 'noun', {
      definition: 'matière pour écrire ; aussi, document',
      definitionPt: 'material para escrever; também, documento',
      translationPt: 'papel; documento', english: 'paper; document', gender: 'm', topics: ['work'],
      examples: [
        x("Vos ____, s'il vous plaît.", 'papiers', 'Seus documentos, por favor.'),
        x('Note ça sur un ____.', 'papier', 'Anote isso num papel.', 'i'),
        x('Cette boîte est en ____.', 'papier', 'Esta caixa é de papel.'),
      ],
      explanation: {
        lead: '**Papier** é "papel". No plural, quase sempre são os documentos.',
        blocks: [
          block('Papéis = documentos', 'O que a polícia pede.', [
            ['vos **papiers** !', 'seus documentos!'],
          ]),
          block('Papel higiênico', 'O francês diz "papel de toalete".', [
            ['du **papier** toilette', 'papel higiênico'],
          ]),
        ],
      },
    }),
    s('numéro', 'noun', {
      definition: 'chiffre qui sert à trouver une maison, un bus ou un téléphone',
      definitionPt: 'algarismo que serve para achar uma casa, um ônibus ou um telefone',
      translationPt: 'número', english: 'number', gender: 'm', topics: ['communication'],
      examples: [
        x("J'attends mon ____ depuis une heure.", 'numéro', 'Espero o meu número há uma hora.'),
        x('Quel est ton ____ de téléphone ?', 'numéro', 'Qual é o seu número de telefone?'),
        x('Les ____ des maisons sont effacés.', 'numéros', 'Os números das casas estão apagados.'),
      ],
      explanation: {
        lead: '**Numéro** é o número que identifica. A quantidade é **nombre**.',
        blocks: [
          block('Numéro ou nombre?', 'O português usa "número" para os dois.', [
            ['le **numéro** dix', 'o número dez', 'lə nymeʁo dis'],
            ['un grand **nombre** de gens', 'um grande número de pessoas'],
          ]),
        ],
      },
    }),
    s('prénom', 'noun', {
      definition: 'le nom qui vient avant celui de la famille',
      definitionPt: 'o nome que vem antes do da família',
      translationPt: 'nome (primeiro nome)', english: 'first name', gender: 'm', topics: ['communication', 'people'],
      examples: [
        x('Mon ____ est Rosa.', 'prénom', 'Meu primeiro nome é Rosa.'),
        x('Écrivez votre ____ ici.', 'prénom', 'Escreva o seu primeiro nome aqui.', 'i'),
        x('Ils cherchent des ____ pour le bébé.', 'prénoms', 'Eles procuram nomes para o bebê.'),
      ],
      explanation: {
        lead: '**Prénom** é "Rosa"; **nom** é "Silva". No formulário, não troque.',
        blocks: [
          block('Nome e sobrenome', 'O português confunde os brasileiros aqui.', [
            ['**prénom** : Rosa', 'nome: Rosa'],
            ['**nom** : Silva', 'sobrenome: Silva'],
          ]),
        ],
      },
    }),
    s('bagage', 'noun', {
      definition: 'valise ou sac de voyage',
      definitionPt: 'mala ou bolsa de viagem',
      translationPt: 'bagagem', english: 'luggage', gender: 'm', topics: ['transport'],
      examples: [
        x('Où sont vos ____ ?', 'bagages', 'Onde está a sua bagagem?'),
        x('Ce ____ est trop lourd.', 'bagage', 'Esta bagagem é pesada demais.'),
        x('Mes ____ sont restés à Macapá.', 'bagages', 'Minha bagagem ficou em Macapá.', 'pc'),
      ],
      explanation: {
        lead: '**Bagage** é "bagagem", mas é masculino e aparece quase sempre no plural.',
        blocks: [
          block('De mão', 'O que vai com você no avião.', [
            ['un **bagage** à main', 'uma bagagem de mão'],
          ]),
        ],
      },
    }),
    s('quartier', 'noun', {
      definition: "partie d'une ville",
      definitionPt: 'parte de uma cidade',
      translationPt: 'bairro', english: 'neighborhood', gender: 'm', topics: ['places'],
      examples: [
        x("J'aime ce ____, il est vivant.", 'quartier', 'Eu gosto deste bairro, ele é animado.'),
        x('Il habite dans mon ____.', 'quartier', 'Ele mora no meu bairro.'),
        x('Les vieux ____ ont des maisons en bois.', 'quartiers', 'Os bairros antigos têm casas de madeira.'),
      ],
      explanation: {
        lead: 'Falso amigo: **quartier** é "bairro". Quarto de dormir é **chambre**.',
        blocks: [
          block('Três parecidos', 'Todos vêm de "quatro partes".', [
            ['un **quartier**', 'um bairro'],
            ["un **quart** d'heure", 'quinze minutos'],
          ]),
        ],
      },
    }),
    s('région', 'noun', {
      definition: "grande partie d'un pays",
      definitionPt: 'grande parte de um país',
      translationPt: 'região', english: 'region', gender: 'f', topics: ['places'],
      examples: [
        x('La Guyane est une ____ de France.', 'région', 'A Guiana é uma região da França.'),
        x('Quels sont les plats de la ____ ?', 'région', 'Quais são os pratos da região?'),
        x('Il connaît toutes les ____.', 'régions', 'Ele conhece todas as regiões.'),
      ],
      explanation: {
        lead: '**Région** é "região". A Guiana é mesmo parte da França, com euro e tudo.',
        blocks: [
          block('Palavras em "-ion"', 'São femininas, como as nossas em "-ão".', [
            ['une rég**ion**', 'uma região'],
            ['une opin**ion**', 'uma opinião'],
          ]),
        ],
      },
    }),
    s('habitant', 'noun', {
      definition: 'personne qui vit dans une ville',
      definitionPt: 'pessoa que vive numa cidade',
      translationPt: 'habitante, morador', english: 'inhabitant', gender: 'm', topics: ['people', 'places'],
      examples: [
        x('Les ____ parlent aussi créole.', 'habitants', 'Os moradores também falam crioulo.'),
        x('Demande à un ____ du quartier.', 'habitant', 'Pergunte a um morador do bairro.', 'i'),
        x('La ville a soixante mille ____.', 'habitants', 'A cidade tem sessenta mil habitantes.'),
      ],
      explanation: {
        lead: '**Habitant** é "morador". Vem de habiter; o "h" e o "t" são mudos.',
        blocks: [
          block('De cidade em cidade', 'Quem mora ganha nome próprio, com maiúscula.', [
            ['un **Parisien**', 'um parisiense'],
            ['un **Guyanais**', 'um guianense'],
          ]),
        ],
      },
    }),
    s('mairie', 'noun', {
      definition: "bâtiment où travaille le maire d'une ville",
      definitionPt: 'prédio onde trabalha o prefeito de uma cidade',
      translationPt: 'prefeitura', english: 'town hall', gender: 'f', topics: ['places', 'work'],
      examples: [
        x('La ____ ferme à midi.', 'mairie', 'A prefeitura fecha ao meio-dia.'),
        x('Ils se marient à la ____.', 'mairie', 'Eles se casam na prefeitura.'),
        x('Toutes les ____ ont un drapeau.', 'mairies', 'Todas as prefeituras têm uma bandeira.'),
      ],
      explanation: {
        lead: '**Mairie** é a prefeitura; quem manda nela é **le maire**.',
        blocks: [
          block('O prefeito e a prefeitura', 'O segundo tem o "i" no fim, bem falado.', [
            ['le **maire**', 'o prefeito'],
            ['la **mairie**', 'a prefeitura'],
          ]),
          block('Casar na prefeitura', 'Na França, é lá que o casamento vale.', [
            ['un mariage à la **mairie**', 'um casamento no civil'],
          ]),
        ],
      },
    }),
    s('timbre', 'noun', {
      definition: "petit papier qu'on colle sur une lettre",
      definitionPt: 'papelzinho que se cola numa carta',
      translationPt: 'selo', english: 'stamp', gender: 'm', topics: ['communication'],
      examples: [
        x("Il manque un ____ sur l'enveloppe.", 'timbre', 'Falta um selo no envelope.'),
        x('Mon oncle collectionne les ____.', 'timbres', 'Meu tio coleciona selos.'),
        x("Un ____ pour le Brésil, s'il vous plaît.", 'timbre', 'Um selo para o Brasil, por favor.'),
      ],
      explanation: {
        lead: '**Timbre** é "selo". Também existe o timbre da voz, como em português.',
        blocks: [
          block('No correio', 'O pedido completo.', [
            ["un **timbre** pour l'étranger", 'um selo para o exterior'],
          ]),
        ],
      },
    }),
    s('courrier', 'noun', {
      definition: "lettres et paquets qu'on reçoit",
      definitionPt: 'cartas e pacotes que se recebem',
      translationPt: 'correspondência', english: 'mail', gender: 'm', topics: ['communication'],
      examples: [
        x('Il y a du ____ pour vous.', 'courrier', 'Tem correspondência para o senhor.'),
        x('Je lis mon ____ le matin.', 'courrier', 'Eu leio a minha correspondência de manhã.'),
        x('Le ____ arrive par avion.', 'courrier', 'A correspondência chega de avião.'),
      ],
      explanation: {
        lead: '**Courrier** são as cartas; **la poste** é o lugar.',
        blocks: [
          block('O carteiro', 'A profissão vem de facture, e não de poste.', [
            ['le **facteur**', 'o carteiro'],
            ['le **courrier**', 'a correspondência'],
          ]),
          block('E-mail', 'O nome oficial, pouco usado na conversa.', [
            ['un **courrier** électronique', 'um e-mail', 'œ̃ kuʁje elɛktʁɔnik'],
          ]),
        ],
      },
    }),
    s('poste', 'noun', {
      definition: 'endroit où on envoie des lettres et des paquets',
      definitionPt: 'lugar onde se enviam cartas e pacotes',
      translationPt: 'correio', english: 'post office', gender: 'f', topics: ['places', 'communication'],
      examples: [
        x('La ____ est derrière le marché.', 'poste', 'O correio fica atrás do mercado.'),
        x('Je vais à la ____ pour un colis.', 'poste', 'Eu vou ao correio por causa de um pacote.'),
        x('Il travaille à la ____ depuis dix ans.', 'poste', 'Ele trabalha no correio há dez anos.'),
      ],
      explanation: {
        lead: 'No feminino, **la poste** é o correio. No masculino, **le poste** é o cargo ou o posto.',
        blocks: [
          block('O gênero muda tudo', 'Repare no artigo.', [
            ['**la** poste', 'o correio'],
            ['**le** poste', 'o cargo'],
          ]),
          block('Pôr no correio', 'O verbo é poster.', [
            ['**poster** une lettre', 'pôr uma carta no correio'],
          ]),
        ],
      },
    }),
    s('coin', 'noun', {
      definition: 'endroit où deux rues ou deux murs se rencontrent',
      definitionPt: 'lugar onde duas ruas ou duas paredes se encontram',
      translationPt: 'esquina, canto', english: 'corner', gender: 'm', topics: ['places'],
      examples: [
        x('La boulangerie est au ____ de la rue.', 'coin', 'A padaria fica na esquina.'),
        x('Le chien dort dans un ____.', 'coin', 'O cachorro dorme num canto.'),
        x('On connaît les bons ____ ici.', 'coins', 'A gente conhece os bons lugares por aqui.'),
      ],
      explanation: {
        lead: '**Coin** é "canto" ou "esquina". Falso amigo do inglês: não é moeda, que é **pièce**.',
        blocks: [
          block('Na esquina', 'O lugar de toda padaria.', [
            ['au **coin** de la rue', 'na esquina'],
          ]),
          block('Cantinho', 'Um lugar gostoso e pouco conhecido.', [
            ['un petit **coin** tranquille', 'um cantinho tranquilo'],
          ]),
        ],
      },
    }),
    s('palmier', 'noun', {
      definition: 'arbre des pays chauds, sans branches',
      definitionPt: 'árvore dos países quentes, sem galhos',
      translationPt: 'palmeira', english: 'palm tree', gender: 'm', topics: ['nature'],
      examples: [
        x('Un ____ est tombé sur la route.', 'palmier', 'Uma palmeira caiu na estrada.', 'pc'),
        x('La place est pleine de ____.', 'palmiers', 'A praça é cheia de palmeiras.'),
        x('On déjeune sous les ____.', 'palmiers', 'A gente almoça embaixo das palmeiras.'),
      ],
      explanation: {
        lead: '**Palmier** é "palmeira", masculina em francês, como quase toda árvore em **"-ier"**.',
        blocks: [
          block('A fruta e a árvore', 'Troque o fim da fruta por "-ier".', [
            ['une **banane**, un **bananier**', 'uma banana, uma bananeira'],
            ['une **pomme**, un **pommier**', 'uma maçã, uma macieira'],
          ]),
          block('O doce palmier', 'Na padaria, é um folhado em forma de coração.', [
            ['un **palmier**', 'um palmier (doce)'],
          ]),
        ],
      },
    }),
    s('étage', 'noun', {
      definition: "niveau d'un bâtiment",
      definitionPt: 'nível de um prédio',
      translationPt: 'andar', english: 'floor', gender: 'm', topics: ['home', 'places'],
      examples: [
        x('Son bureau est au deuxième ____.', 'étage', 'O escritório dela fica no segundo andar.'),
        x("L'____ est réservé aux employés.", 'étage', 'O andar é reservado aos funcionários.'),
        x("L'hôtel a quatre ____.", 'étages', 'O hotel tem quatro andares.'),
      ],
      explanation: {
        lead: '**Étage** é "andar". O térreo não conta e tem nome próprio.',
        blocks: [
          block('O térreo', 'Nos elevadores franceses, aparece "RDC".', [
            ['le rez-de-**chaussée**', 'o térreo'],
            ['le premier **étage**', 'o primeiro andar', 'lə pʁəmjɛʁ‿etaʒ'],
          ]),
        ],
      },
    }),
    s('immeuble', 'noun', {
      definition: 'grand bâtiment avec plusieurs logements',
      definitionPt: 'grande construção com várias moradias',
      translationPt: 'prédio', english: 'building', gender: 'm', topics: ['places', 'home'],
      examples: [
        x('Cet ____ a cent ans.', 'immeuble', 'Este prédio tem cem anos.'),
        x("Il y a un café en bas de l'____.", 'immeuble', 'Tem um café embaixo do prédio.'),
        x('On construit des ____ près du port.', 'immeubles', 'Constroem prédios perto do porto.'),
      ],
      explanation: {
        lead: 'Falso amigo: **immeuble** é "prédio". Imóvel em geral é **un bien**.',
        blocks: [
          block('Imóvel e móvel', 'Um não se mexe; o outro, sim.', [
            ['un **immeuble**', 'um prédio'],
            ['un **meuble**', 'um móvel'],
          ]),
        ],
      },
    }),
    s('appartement', 'noun', {
      definition: 'logement dans un immeuble',
      definitionPt: 'moradia num prédio',
      translationPt: 'apartamento', english: 'apartment', gender: 'm', topics: ['home'],
      examples: [
        x('Notre ____ a deux chambres.', 'appartement', 'Nosso apartamento tem dois quartos.'),
        x('Elle cherche un ____ à louer.', 'appartement', 'Ela procura um apartamento para alugar.'),
        x('Ces ____ sont trop chers.', 'appartements', 'Estes apartamentos são caros demais.'),
      ],
      explanation: {
        lead: '**Appartement** é "apartamento". Os franceses contam os cômodos, não os quartos.',
        blocks: [
          block('T2, T3', 'O número soma a sala e os quartos, sem a cozinha.', [
            ['un deux-**pièces**', 'um apartamento de sala e um quarto'],
          ]),
          block("Apart'", 'A versão curta da conversa.', [
            ['mon **appart**', 'o meu apê'],
          ]),
        ],
      },
    }),
    s('voisin', 'noun', {
      definition: 'homme qui habite à côté',
      definitionPt: 'homem que mora ao lado',
      translationPt: 'vizinho', english: 'neighbor', gender: 'm', topics: ['people', 'home'],
      examples: [
        x('Mon ____ parle portugais.', 'voisin', 'Meu vizinho fala português.'),
        x('Les ____ font la fête ce soir.', 'voisins', 'Os vizinhos dão uma festa hoje.'),
        x('Demande du sel au ____.', 'voisin', 'Peça sal ao vizinho.', 'i'),
      ],
      explanation: {
        lead: '**Voisin** é "vizinho". O **"oi"** soa "uá": "vuazã".',
        blocks: [
          block('Vizinha', 'O fim deixa de ser nasal.', [
            ['un **voisin**', 'um vizinho'],
            ['une **voisine**', 'uma vizinha'],
          ]),
        ],
      },
    }),
    s('journée', 'noun', {
      definition: 'temps entre le matin et le soir',
      definitionPt: 'tempo entre a manhã e a noite',
      translationPt: 'dia (o dia todo)', english: 'day', gender: 'f', topics: ['time'],
      examples: [
        x('Bonne ____, madame !', 'journée', 'Tenha um bom dia, senhora!'),
        x("J'ai passé la ____ à la mairie.", 'journée', 'Eu passei o dia na prefeitura.', 'pc'),
        x('Les ____ sont longues ici.', 'journées', 'Os dias são longos aqui.'),
      ],
      explanation: {
        lead: '**Journée** é o dia visto por dentro, com tudo o que se faz nele. **Jour** só conta no calendário.',
        blocks: [
          block('Jour ou journée?', 'O mesmo acontece com an e année.', [
            ['trois **jours**', 'três dias'],
            ['toute la **journée**', 'o dia inteiro'],
          ]),
          block('Bom dia ao sair', 'Bonjour é na chegada; na saída, é este.', [
            ['bonne **journée** !', 'tenha um bom dia!'],
          ]),
        ],
      },
    }),
    s('bonsoir', 'interjection', {
      definition: "mot pour saluer quelqu'un après le coucher du soleil",
      definitionPt: 'palavra para cumprimentar alguém depois do pôr do sol',
      translationPt: 'boa noite', english: 'good evening', topics: ['greetings'],
      antonym: ['bonjour', 'bom dia'],
      examples: [
        x('____, une table pour deux ?', 'Bonsoir', 'Boa noite, uma mesa para dois?', 'p', { wrong: ['Merci', 'Pardon', 'Très'] }),
        x('____ à tous et bienvenue !', 'Bonsoir', 'Boa noite a todos e bem-vindos!', 'p', { wrong: ['Pardon', 'Très', 'Où'] }),
        x('Il entre et dit ____.', 'bonsoir', 'Ele entra e diz boa noite.', 'p', { wrong: ['pardon', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Bonsoir** é o "boa noite" de quem **chega**. Para ir dormir, é bonne nuit.',
        blocks: [
          block('Chegar ou ir dormir?', 'O português usa "boa noite" para os dois.', [
            ['**bonsoir** !', 'boa noite! (ao chegar)'],
            ['**bonne nuit** !', 'boa noite! (ao dormir)'],
          ]),
        ],
      },
    }),
    s('officiel', 'adjective', {
      definition: "qui vient de l'État ou d'une autorité",
      definitionPt: 'que vem do Estado ou de uma autoridade',
      translationPt: 'oficial', english: 'official', topics: ['work', 'descriptions'],
      examples: [
        x('Le français est la langue ____.', 'officielle', 'O francês é a língua oficial.'),
        x('Il faut un papier ____.', 'officiel', 'É preciso um papel oficial.'),
        x('Les résultats sont ____ ce soir.', 'officiels', 'Os resultados são oficiais hoje à noite.'),
      ],
      explanation: {
        lead: '**Officiel** é "oficial". No feminino, dobra o "l": officielle, com o mesmo som.',
        blocks: [
          block('É oficial!', 'Usa-se também para uma novidade confirmada.', [
            ["c'est **officiel** !", 'é oficial!'],
          ]),
          block('Oficial do exército é outra palavra', 'Termina em "-ier".', [
            ['un **officier**', 'um oficial'],
          ]),
        ],
      },
    }),
    s('public', 'adjective', {
      definition: 'pour tout le monde',
      definitionPt: 'para todo mundo',
      translationPt: 'público', english: 'public', topics: ['descriptions', 'places'],
      antonym: ['privé', 'privado'],
      examples: [
        x('Le jardin ____ est ouvert.', 'public', 'O jardim público está aberto.'),
        x('Elle travaille dans une école ____.', 'publique', 'Ela trabalha numa escola pública.'),
        x('Les transports ____ sont rares.', 'publics', 'Os transportes públicos são raros.'),
      ],
      explanation: {
        lead: '**Public** é "público". No feminino, o "c" vira **"que"**, e o som é o mesmo.',
        blocks: [
          block('Público e pública', 'Só a escrita muda.', [
            ['un jardin **public**', 'um jardim público'],
            ['une école **publique**', 'uma escola pública'],
          ]),
        ],
      },
    }),
    s('normal', 'adjective', {
      definition: "comme d'habitude, pas étrange",
      definitionPt: 'como de costume, não estranho',
      translationPt: 'normal', english: 'normal', topics: ['descriptions'],
      antonym: ['bizarre', 'esquisito'],
      examples: [
        x("C'est ____, il y a toujours du monde.", 'normal', 'É normal, sempre tem muita gente.'),
        x("Ce prix n'est pas ____.", 'normal', 'Este preço não é normal.'),
        x('Une journée ____ à Cayenne.', 'normale', 'Um dia normal em Caiena.'),
      ],
      explanation: {
        lead: '**Normal** é "normal". No plural masculino, vira **normaux**.',
        blocks: [
          block('Não foi nada', 'Também é resposta simpática a um obrigado.', [
            ["c'est **normal**", 'imagina, não foi nada'],
            ["c'est pas **normal** !", 'isso não está certo!'],
          ]),
        ],
      },
    }),
    s('étroit', 'adjective', {
      definition: 'avec peu de place entre les deux côtés',
      definitionPt: 'com pouco espaço entre os dois lados',
      translationPt: 'estreito', english: 'narrow', topics: ['descriptions'],
      antonym: ['large', 'largo'],
      examples: [
        x('La rue est trop ____ pour le minibus.', 'étroite', 'A rua é estreita demais para o micro-ônibus.'),
        x("L'escalier est ____ et sombre.", 'étroit', 'A escada é estreita e escura.'),
        x('Ces chaussures sont ____.', 'étroites', 'Estes sapatos são apertados.'),
      ],
      explanation: {
        lead: '**Étroit** é "estreito". O **"é"** ficou no lugar do "es".',
        blocks: [
          block('"É" no lugar de "es"', 'O truque de sempre.', [
            ['**é**troit', 'estreito'],
            ['**é**tat', 'estado'],
            ['**é**cole', 'escola'],
          ]),
        ],
      },
    }),
    s('tranquille', 'adjective', {
      definition: 'sans bruit et sans souci',
      definitionPt: 'sem barulho e sem preocupação',
      translationPt: 'tranquilo', english: 'quiet, calm', topics: ['descriptions', 'feelings'],
      synonyms: { calme: 'calmo' },
      examples: [
        x('Le port est ____ le matin.', 'tranquille', 'O porto é tranquilo de manhã.'),
        x('Laisse ta sœur ____ !', 'tranquille', 'Deixe a sua irmã em paz!', 'i'),
        x('On cherche des rues plus ____.', 'tranquilles', 'A gente procura ruas mais tranquilas.'),
      ],
      explanation: {
        lead: '**Tranquille** é "tranquilo". Aqui o **"ille"** soa "il", e não "ie".',
        blocks: [
          block('A exceção do "ille"', 'Em ville, mille e tranquille, o "l" se ouve.', [
            ['v**ille**, m**ille**, tranqu**ille**', 'cidade, mil, tranquilo'],
            ['f**ille**, fam**ille**', 'filha, família'],
          ]),
          block('Deixar em paz', 'Com laisser.', [
            ['laisse-moi **tranquille** !', 'me deixe em paz!'],
          ]),
        ],
      },
    }),
    s('exact', 'adjective', {
      definition: 'juste, sans erreur',
      definitionPt: 'certo, sem erro',
      translationPt: 'exato', english: 'exact, correct', topics: ['descriptions'],
      examples: [
        x("Donnez-moi l'heure ____.", 'exacte', 'Diga-me a hora exata.', 'i'),
        x("C'est ____, monsieur.", 'exact', 'Está correto, senhor.'),
        x('Vos chiffres ne sont pas ____.', 'exacts', 'Seus números não estão exatos.'),
      ],
      explanation: {
        lead: '**Exact** é "exato". O **"x"** soa "gz", e o "ct" do fim se ouve pouco.',
        blocks: [
          block('É isso mesmo', 'Uma palavra só confirma.', [
            ['**exact** !', 'exato!'],
            ["c'est **exact**", 'está certo'],
          ]),
        ],
      },
    }),
    s('moderne', 'adjective', {
      definition: 'de notre époque',
      definitionPt: 'da nossa época',
      translationPt: 'moderno', english: 'modern', topics: ['descriptions'],
      antonym: ['ancien', 'antigo'],
      examples: [
        x('Le nouvel hôpital est très ____.', 'moderne', 'O novo hospital é muito moderno.'),
        x("Je n'aime pas les meubles ____.", 'modernes', 'Eu não gosto de móveis modernos.'),
        x("C'est une ville ____ avec un vieux centre.", 'moderne', 'É uma cidade moderna com um centro antigo.'),
      ],
      explanation: {
        lead: '**Moderne** é "moderno" e "moderna", sem mudar.',
        blocks: [
          block('Moderno e antigo', 'O par das cidades.', [
            ['un musée **moderne**', 'um museu moderno'],
            ['un quartier **ancien**', 'um bairro antigo'],
          ]),
        ],
      },
    }),
    s('suivant', 'adjective', {
      definition: 'qui vient juste après',
      definitionPt: 'que vem logo depois',
      translationPt: 'seguinte', english: 'next, following', topics: ['time', 'descriptions'],
      antonym: ['précédent', 'anterior'],
      examples: [
        x('La page ____ est vide.', 'suivante', 'A página seguinte está vazia.'),
        x('Au ____ !', 'suivant', 'O próximo!'),
        x('Lisez les questions ____.', 'suivantes', 'Leia as perguntas seguintes.', 'i'),
      ],
      explanation: {
        lead: '**Suivant** é "seguinte". Vem do verbo suivre (seguir).',
        blocks: [
          block('No balcão', 'O que grita quem atende a fila.', [
            ['au **suivant** !', 'próximo!'],
          ]),
          block('Suivant ou prochain?', 'Prochain conta a partir de hoje; suivant, a partir de outra data.', [
            ['la semaine **prochaine**', 'a semana que vem'],
            ['la semaine **suivante**', 'a semana seguinte'],
          ]),
        ],
      },
    }),
  ],
}
