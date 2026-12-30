import type { Phase } from '../../types.ts'
import { block, frenchDialogue, frenchPhrase, frenchSense, x } from '../helpers.ts'
import { STORIES } from '../stories.ts'

// City 33: Saint-Pierre and Miquelon. Fog, smuggling, colored houses, customs and secrets.

const s = frenchSense('B1')
const p = frenchPhrase('B1')
const boss = STORIES['fr:b1:09'].boss

export const phase33: Phase = {
  id: 'fr:b1:09',
  number: 33,
  cefr: 'B1',
  city: 'Saint-Pierre e Miquelon',
  region: 'Saint-Pierre e Miquelon',
  arrival: 'França no meio da neblina canadense: euro, baguete, casas coloridas e uma velha história de garrafas escondidas. Fale baixo.',
  senses: [
    s('dissimuler', 'verb', {
      definition: 'cacher une chose ou un sentiment',
      definitionPt: 'esconder uma coisa ou um sentimento',
      translationPt: 'dissimular, esconder', english: 'to conceal', topics: ['actions'],
      synonyms: { cacher: 'esconder' }, antonym: ['montrer', 'mostrar'],
      examples: [
        x('Ils ____ les bouteilles sous le poisson.', 'dissimulaient', 'Eles escondiam as garrafas embaixo do peixe.', 'im'),
        x('Elle ____ sa surprise.', 'dissimule', 'Ela dissimula a surpresa.'),
        x('La brume peut ____ un navire entier.', 'dissimuler', 'A neblina pode esconder um navio inteiro.', 'inf'),
      ],
      explanation: {
        lead: '**Dissimuler** é esconder com arte. No dia a dia, **cacher**.',
        blocks: [
          block('Esconde-esconde', 'A brincadeira usa o outro verbo.', [
            ['jouer à **cache**-**cache**', 'brincar de esconde-esconde'],
          ]),
        ],
      },
    }),
    s('percevoir', 'verb', {
      definition: "sentir avec les yeux, les oreilles ou l'esprit",
      definitionPt: 'sentir com os olhos, os ouvidos ou a mente',
      translationPt: 'perceber, captar', english: 'to perceive', topics: ['actions'],
      examples: [
        x('On ____ une lumière au loin.', 'perçoit', 'Percebe-se uma luz ao longe.'),
        x("J'ai ____ un changement dans sa voix.", 'perçu', 'Percebi uma mudança na voz dela.', 'pc'),
        x("L'oreille ____ les sons les plus fins.", 'perçoit', 'O ouvido capta os sons mais finos.'),
      ],
      explanation: {
        lead: '**Percevoir** é captar com os sentidos. "Dar-se conta" é **s\'apercevoir**.',
        blocks: [
          block('Três primos', 'Repare nos prefixos.', [
            ['**percevoir** un son', 'captar um som'],
            ['**apercevoir** un bateau', 'avistar um barco'],
            ['**recevoir** un colis', 'receber um pacote'],
          ]),
        ],
      },
    }),
    s('tousser', 'verb', {
      definition: "faire sortir l'air avec bruit quand on est malade",
      definitionPt: 'fazer sair o ar com barulho quando se está doente',
      translationPt: 'tossir', english: 'to cough', topics: ['health'],
      examples: [
        x('Il ____ depuis trois jours.', 'tousse', 'Ele está tossindo há três dias.'),
        x("J'ai ____ toute la nuit.", 'toussé', 'Tossi a noite toda.', 'pc'),
        x('La fumée me fait ____.', 'tousser', 'A fumaça me faz tossir.', 'inf'),
      ],
      explanation: {
        lead: '**Tousser** é "tossir". O substantivo é **la toux**, com o "x" mudo.',
        blocks: [
          block('Tosse', 'Na farmácia.', [
            ['un sirop contre la **toux**', 'um xarope para tosse'],
          ]),
        ],
      },
    }),
    s('frissonner', 'verb', {
      definition: 'trembler un peu de froid ou de peur',
      definitionPt: 'tremer um pouco de frio ou de medo',
      translationPt: 'arrepiar-se, tremer', english: 'to shiver', topics: ['health', 'feelings'],
      synonyms: { trembler: 'tremer' },
      examples: [
        x('Je ____ dans cette brume.', 'frissonne', 'Fico arrepiado nesta neblina.'),
        x('Elle a ____ en entendant ce bruit.', 'frissonné', 'Ela se arrepiou ao ouvir este barulho.', 'pc'),
        x('Cette histoire fait ____.', 'frissonner', 'Esta história dá arrepios.', 'inf'),
      ],
      explanation: {
        lead: '**Frissonner** é tremer de leve. O arrepio é **un frisson**.',
        blocks: [
          block('Arrepio bom', 'De emoção.', [
            ['ça me donne des **frissons**', 'isso me dá arrepios'],
          ]),
        ],
      },
    }),
    s('envelopper', 'verb', {
      definition: "mettre du papier ou du tissu autour d'une chose",
      definitionPt: 'pôr papel ou tecido em volta de uma coisa',
      translationPt: 'embrulhar, envolver', english: 'to wrap', topics: ['actions'],
      examples: [
        x('La brume ____ le port.', 'enveloppe', 'A neblina envolve o porto.'),
        x("Vous pouvez l'____ ? C'est un cadeau.", 'envelopper', 'Pode embrulhar? É um presente.', 'inf'),
        x('Il a ____ la bouteille dans un pull.', 'enveloppé', 'Ele embrulhou a garrafa num suéter.', 'pc'),
      ],
      explanation: {
        lead: 'Dentro está **une enveloppe**, o envelope da carta.',
        blocks: [
          block('Carta e presente', 'Dois embrulhos.', [
            ['une **enveloppe**', 'um envelope'],
            ['un papier **cadeau**', 'um papel de presente'],
          ]),
        ],
      },
    }),
    s('douter', 'verb', {
      definition: "ne pas être sûr d'une chose",
      definitionPt: 'não ter certeza de uma coisa',
      translationPt: 'duvidar', english: 'to doubt', topics: ['feelings', 'communication'],
      antonym: ['croire', 'acreditar'],
      examples: [
        x('Je ____ de son histoire.', 'doute', 'Duvido da história dele.'),
        x("Elle n'a jamais ____ de toi.", 'douté', 'Ela nunca duvidou de você.', 'pc'),
        x('Tu as raison de ____.', 'douter', 'Você tem razão em duvidar.', 'inf'),
      ],
      explanation: {
        lead: '**Douter de** é duvidar. Mas **se douter de** é o contrário: desconfiar que sim!',
        blocks: [
          block('Cuidado com o "se"', 'O sentido vira.', [
            ["j'en **doute**", 'duvido'],
            ["je m'en **doutais** !", 'eu já desconfiava!'],
          ]),
        ],
      },
    }),
    s('hésiter', 'verb', {
      definition: 'ne pas réussir à choisir',
      definitionPt: 'não conseguir escolher',
      translationPt: 'hesitar', english: 'to hesitate', topics: ['feelings', 'actions'],
      examples: [
        x("J'____ entre le thé et le café.", 'hésite', 'Estou hesitando entre o chá e o café.'),
        x('Il a ____ avant de répondre.', 'hésité', 'Ele hesitou antes de responder.', 'pc'),
        x("N'____ pas à demander.", 'hésitez', 'Não hesite em perguntar.', 'i'),
      ],
      explanation: {
        lead: "**N'hésitez pas** fecha metade dos e-mails franceses.",
        blocks: [
          block('Hesitar em: à', 'Com verbo depois.', [
            ["j'**hésite à** partir", 'estou em dúvida se vou embora'],
          ]),
        ],
      },
    }),
    s('confondre', 'verb', {
      definition: 'prendre une chose pour une autre',
      definitionPt: 'tomar uma coisa por outra',
      translationPt: 'confundir', english: 'to confuse', topics: ['actions'],
      examples: [
        x('Je ____ toujours ces deux mots.', 'confonds', 'Sempre confundo estas duas palavras.'),
        x('Le douanier nous a ____.', 'confondus', 'O fiscal da alfândega nos confundiu.', 'pc'),
        x('Il ne faut pas ____ thé et whisky !', 'confondre', 'Não se deve confundir chá com uísque!', 'inf'),
      ],
      explanation: {
        lead: '**Confondre** é "confundir": muda como **répondre**.',
        blocks: [
          block('Confusão', 'O substantivo.', [
            ['il y a **confusion**', 'há um engano'],
          ]),
        ],
      },
    }),
    s('soupçonner', 'verb', {
      definition: "penser que quelqu'un a fait une mauvaise chose",
      definitionPt: 'pensar que alguém fez uma coisa errada',
      translationPt: 'suspeitar de', english: 'to suspect', topics: ['actions'],
      examples: [
        x('On ____ le boulanger.', 'soupçonne', 'Suspeitam do padeiro.'),
        x("Personne ne m'a ____.", 'soupçonnée', 'Ninguém suspeitou de mim.', 'pc'),
        x('La police ____ tout le monde.', 'soupçonnait', 'A polícia suspeitava de todo mundo.', 'im'),
      ],
      explanation: {
        lead: '**Soupçonner** quelqu\'un, sem "de". Tem a palavra **soupçon** dentro.',
        blocks: [
          block('Uma pitada', 'Soupçon também é um tiquinho.', [
            ['un **soupçon** de lait', 'um pinguinho de leite'],
          ]),
        ],
      },
    }),
    s('paraître', 'verb', {
      definition: "donner l'impression",
      definitionPt: 'dar a impressão',
      translationPt: 'parecer', english: 'to seem', topics: ['actions', 'descriptions'],
      synonyms: { sembler: 'parecer' },
      examples: [
        x('Tu ____ fatigué.', 'parais', 'Você parece cansado.'),
        x('Il ____ que la maison est hantée.', 'paraît', 'Dizem que a casa é assombrada.'),
        x('Son livre a ____ en mai.', 'paru', 'O livro dela saiu em maio.', 'pc'),
      ],
      explanation: {
        lead: '**Il paraît que** é "dizem que", ótimo para fofoca.',
        blocks: [
          block('Fofoca com elegância', 'Sem revelar a fonte.', [
            ['il **paraît** que oui', 'dizem que sim'],
          ]),
        ],
      },
    }),
    s('contourner', 'verb', {
      definition: "passer autour d'une chose",
      definitionPt: 'passar em volta de uma coisa',
      translationPt: 'contornar', english: 'to go around', topics: ['actions'],
      examples: [
        x("Le bateau ____ l'île.", 'contourne', 'O barco contorna a ilha.'),
        x('Ils ____ la loi.', 'contournaient', 'Eles contornavam a lei.', 'im'),
        x('Il faut ____ ce rocher.', 'contourner', 'É preciso contornar este rochedo.', 'inf'),
      ],
      explanation: {
        lead: '**Contourner** é "dar a volta": em ilha, obra e até em lei.',
        blocks: [
          block('Dar a volta', 'Mais simples.', [
            ["faire le **tour** de l'île", 'dar a volta na ilha'],
          ]),
        ],
      },
    }),
    s('certes', 'adverb', {
      definition: "oui, c'est vrai, mais…",
      definitionPt: 'sim, é verdade, mas…',
      translationPt: 'é verdade que, decerto', english: 'admittedly', topics: ['communication'],
      examples: [
        x("C'est loin, ____, mais c'est beau.", 'certes', 'É longe, é verdade, mas é bonito.', 'p', { wrong: ['jadis', 'rarement', 'hier'] }),
        x('____, tu es rapide, mais je suis malin.', 'Certes', 'É verdade que você é rápido, mas eu sou esperto.', 'p', { wrong: ['Jadis', 'Rarement', 'Lentement'] }),
        x('Il a menti, ____.', 'certes', 'Ele mentiu, é verdade.', 'pc', { wrong: ['demain', 'bientôt', 'rarement'] }),
      ],
      explanation: {
        lead: '**Certes** concede um ponto antes do "mas". Os dois "s" são mudos no fim: "sért".',
        blocks: [
          block('Concordo, mas…', 'O truque do debate.', [
            ["**d'accord**, mais…", 'está bem, mas…'],
          ]),
        ],
      },
    }),
    s('auprès', 'adverb', {
      definition: 'à côté (toujours avec « de »)',
      definitionPt: 'ao lado (sempre com "de")',
      translationPt: 'junto, perto', english: 'close to', topics: ['places'],
      examples: [
        x('Il est resté ____ de sa mère.', 'auprès', 'Ele ficou junto da mãe.', 'pc', { wrong: ['loin', 'hors', 'lors'] }),
        x('Renseignez-vous ____ de la douane.', 'auprès', 'Informe-se junto à alfândega.', 'i', { wrong: ['hors', 'lors', 'loin'] }),
        x('Je me sens bien ____ de toi.', 'auprès', 'Eu me sinto bem perto de você.', 'p', { wrong: ['hors', 'lors', 'loin'] }),
      ],
      explanation: {
        lead: '**Auprès de** é "perto de" com carinho, ou "junto a" um órgão.',
        blocks: [
          block('Perto: dois tons', 'Mapa ou coração.', [
            ['**près de** la gare', 'perto da estação'],
            ['**auprès de** toi', 'junto de você'],
          ]),
        ],
      },
    }),
    s('jusque', 'preposition', {
      definition: 'mot qui marque la limite, ici ou là',
      definitionPt: 'palavra que marca o limite, aqui ou ali',
      translationPt: 'até', english: 'as far as', topics: ['places', 'time'],
      examples: [
        x('Je te suivrai ____ là-bas.', 'jusque', 'Vou seguir você até lá.', 'f', { wrong: ['dans', 'selon', 'sur'] }),
        x('La brume est entrée ____ dans la cuisine.', 'jusque', 'A neblina entrou até na cozinha.', 'pc', { wrong: ['selon', 'entre', 'pendant'] }),
        x('Il a neigé ____ tard dans la nuit.', 'jusque', 'Nevou até tarde da noite.', 'pc', { wrong: ['dans', 'sous', 'avec'] }),
      ],
      explanation: {
        lead: "Antes de vogal vira **jusqu'**: jusqu'à, jusqu'ici.",
        blocks: [
          block('Até', 'A forma mais comum.', [
            ["**jusqu'à** demain", 'até amanhã'],
            ["**jusqu'ici**", 'até aqui'],
          ]),
        ],
      },
    }),
    s('brume', 'noun', {
      definition: 'nuage léger près de la mer ou du sol',
      definitionPt: 'nuvem leve perto do mar ou do chão',
      translationPt: 'neblina, bruma', english: 'mist', gender: 'f', topics: ['nature'],
      synonyms: { brouillard: 'neblina' },
      examples: [
        x("La ____ est tombée d'un coup.", 'brume', 'A neblina baixou de repente.', 'pc'),
        x('On se perd dans la ____.', 'brume', 'A gente se perde na neblina.'),
        x('Les ____ du matin sont magiques.', 'brumes', 'As brumas da manhã são mágicas.'),
      ],
      explanation: {
        lead: '**Brume** é leve; **brouillard** é o nevoeiro que fecha a estrada.',
        blocks: [
          block('Neblina em dois graus', 'O carro sabe a diferença.', [
            ['la **brume**', 'a bruma'],
            ['le **brouillard**', 'o nevoeiro'],
          ]),
        ],
      },
    }),
    s('bonnet', 'noun', {
      definition: 'petit chapeau chaud en laine',
      definitionPt: 'chapeuzinho quente de lã',
      translationPt: 'gorro, touca', english: 'beanie', gender: 'm', topics: ['clothes'],
      examples: [
        x('Mets ton ____, il fait froid.', 'bonnet', 'Ponha o gorro, está frio.', 'i'),
        x('Il cachait des lettres dans son ____.', 'bonnet', 'Ele escondia cartas no gorro.', 'im'),
        x('Ces ____ sont faits main.', 'bonnets', 'Estes gorros são feitos à mão.'),
      ],
      explanation: {
        lead: '**Bonnet** é o gorro. O boné de aba é **une casquette**. Falso amigo!',
        blocks: [
          block('Gorro ou boné?', 'Frio ou sol.', [
            ['un **bonnet** de laine', 'um gorro de lã'],
            ['une **casquette**', 'um boné'],
          ]),
        ],
      },
    }),
    s('contrebande', 'noun', {
      definition: 'commerce caché de choses interdites',
      definitionPt: 'comércio escondido de coisas proibidas',
      translationPt: 'contrabando', english: 'smuggling', gender: 'f', topics: ['money', 'work'],
      examples: [
        x("La ____ a enrichi l'île.", 'contrebande', 'O contrabando enriqueceu a ilha.', 'pc'),
        x("C'était du whisky de ____.", 'contrebande', 'Era uísque de contrabando.', 'im'),
        x('Mon oncle faisait de la ____.', 'contrebande', 'O meu tio fazia contrabando.', 'im'),
      ],
      explanation: {
        lead: '**Contrebande** é feminino em francês.',
        blocks: [
          block('Quem faz', 'A pessoa.', [
            ['un **contrebandier**', 'um contrabandista'],
          ]),
        ],
      },
    }),
    s('alcool', 'noun', {
      definition: "ce qu'il y a dans le vin et la bière",
      definitionPt: 'o que há no vinho e na cerveja',
      translationPt: 'álcool, bebida', english: 'alcohol', gender: 'm', topics: ['food'],
      examples: [
        x("L'____ était interdit aux États-Unis.", 'alcool', 'O álcool era proibido nos Estados Unidos.', 'im'),
        x("Je ne bois pas d'____.", 'alcool', 'Eu não bebo álcool.'),
        x("Ces ____ viennent d'Écosse.", 'alcools', 'Estas bebidas vêm da Escócia.'),
      ],
      explanation: {
        lead: '**Alcool** se diz "al-kól": os dois "o" viram um.',
        blocks: [
          block('Sem álcool', 'No cardápio.', [
            ['une bière sans **alcool**', 'uma cerveja sem álcool'],
          ]),
        ],
      },
    }),
    s('trafic', 'noun', {
      definition: 'commerce interdit ; aussi, circulation des véhicules',
      definitionPt: 'comércio proibido; também, circulação de veículos',
      translationPt: 'tráfico, tráfego', english: 'trafficking, traffic', gender: 'm', topics: ['transport', 'work'],
      examples: [
        x('Le ____ se faisait la nuit.', 'trafic', 'O tráfico se fazia à noite.', 'im'),
        x("Il y a peu de ____ dans l'île.", 'trafic', 'Tem pouco trânsito na ilha.'),
        x('La police surveille tous les ____.', 'trafics', 'A polícia vigia todos os tráficos.'),
      ],
      explanation: {
        lead: '**Trafic** junta "tráfico" e "tráfego" numa palavra.',
        blocks: [
          block('Trânsito', 'Para carros, prefira esta.', [
            ['la **circulation**', 'o trânsito'],
          ]),
        ],
      },
    }),
    s('douane', 'noun', {
      definition: 'bureau qui contrôle ce qui entre dans un pays',
      definitionPt: 'repartição que controla o que entra num país',
      translationPt: 'alfândega', english: 'customs', gender: 'f', topics: ['places', 'transport'],
      examples: [
        x('On passe la ____ en cinq minutes.', 'douane', 'A gente passa a alfândega em cinco minutos.'),
        x('La ____ a ouvert ma valise.', 'douane', 'A alfândega abriu a minha mala.', 'pc'),
        x("Les ____ cherchent de l'alcool.", 'douanes', 'A alfândega procura bebida alcoólica.'),
      ],
      explanation: {
        lead: '**Douane** é a **Aduana**: a mesma palavra, com o "a" perdido.',
        blocks: [
          block('Loja livre de impostos', 'No aeroporto.', [
            ['la boutique hors **taxes**', 'a loja duty-free'],
          ]),
        ],
      },
    }),
    s('douanier', 'noun', {
      definition: 'personne qui contrôle les valises à la frontière',
      definitionPt: 'pessoa que controla as malas na fronteira',
      translationPt: 'fiscal da alfândega', english: 'customs officer', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Le ____ a goûté mon fromage !', 'douanier', 'O fiscal provou o meu queijo!', 'pc'),
        x('Un ____ nous pose des questions.', 'douanier', 'Um fiscal nos faz perguntas.'),
        x('Les ____ connaissent toutes les cachettes.', 'douaniers', 'Os fiscais conhecem todos os esconderijos.'),
      ],
      explanation: {
        lead: '**-ier** é o nosso "-eiro": **douanier** é o "aduaneiro".',
        blocks: [
          block('-ier = -eiro', 'Profissões.', [
            ['un pomp**ier**, un inf**irmier**', 'um bombeiro, um enfermeiro'],
          ]),
        ],
      },
    }),
    s('crépuscule', 'noun', {
      definition: 'lumière du soir, quand le jour finit',
      definitionPt: 'luz da tarde, quando o dia acaba',
      translationPt: 'crepúsculo, anoitecer', english: 'dusk', gender: 'm', topics: ['time', 'nature'],
      antonym: ['aube', 'amanhecer'],
      examples: [
        x('Les bateaux partaient au ____.', 'crépuscule', 'Os barcos partiam ao anoitecer.', 'im'),
        x('Le ____ est violet ce soir.', 'crépuscule', 'O crepúsculo está roxo hoje.'),
        x("J'aime les longs ____ d'été.", 'crépuscules', 'Gosto dos longos crepúsculos de verão.'),
      ],
      explanation: {
        lead: '**Crépuscule** é "crepúsculo", masculino nos dois idiomas.',
        blocks: [
          block('O dia inteiro', 'Do começo ao fim.', [
            ["de l'**aube** au **crépuscule**", 'do amanhecer ao anoitecer'],
          ]),
        ],
      },
    }),
    s('façade', 'noun', {
      definition: "mur de devant d'une maison",
      definitionPt: 'parede da frente de uma casa',
      translationPt: 'fachada', english: 'facade', gender: 'f', topics: ['home', 'places'],
      examples: [
        x('Toutes les ____ sont colorées.', 'façades', 'Todas as fachadas são coloridas.'),
        x('La ____ cache une vieille cave.', 'façade', 'A fachada esconde um porão antigo.'),
        x('Elle repeint sa ____ en jaune.', 'façade', 'Ela pinta a fachada de amarelo.'),
      ],
      explanation: {
        lead: 'O **"ç"** mantém o som "ss" antes de "a".',
        blocks: [
          block('"Ç" só antes de a, o, u', 'Como em português.', [
            ['une le**ç**on, un gar**ç**on', 'uma lição, um menino'],
          ]),
        ],
      },
    }),
    s('volet', 'noun', {
      definition: "panneau qui ferme la fenêtre de l'extérieur",
      definitionPt: 'painel que fecha a janela por fora',
      translationPt: 'veneziana', english: 'shutter', gender: 'm', topics: ['home'],
      examples: [
        x('Ferme les ____, le vent arrive.', 'volets', 'Feche as venezianas, o vento está chegando.', 'i'),
        x('Un ____ claque toute la nuit.', 'volet', 'Uma veneziana bate a noite toda.'),
        x('Les ____ bleus portent bonheur.', 'volets', 'As venezianas azuis dão sorte.'),
      ],
      explanation: {
        lead: '**Volet** é a folha de madeira da janela. As cortinas são outra coisa.',
        blocks: [
          block('A janela completa', 'De fora para dentro.', [
            ['le **volet**, la **vitre**, le **rideau**', 'a veneziana, o vidro, a cortina'],
          ]),
        ],
      },
    }),
    s('porche', 'noun', {
      definition: "petit toit devant la porte d'une maison",
      definitionPt: 'telhadinho em frente à porta de uma casa',
      translationPt: 'varanda de entrada, pórtico', english: 'porch', gender: 'm', topics: ['home'],
      examples: [
        x('On laisse ses bottes sous le ____.', 'porche', 'A gente deixa as botas na entrada coberta.'),
        x('Le ____ protège de la neige.', 'porche', 'O pórtico protege da neve.'),
        x('Les anciens ____ ont des bancs.', 'porches', 'Os pórticos antigos têm bancos.'),
      ],
      explanation: {
        lead: 'Em Saint-Pierre, o **porche** é uma caixinha de madeira que segura o vento.',
        blocks: [
          block('Entrada', 'A palavra comum.', [
            ["l'**entrée** de la maison", 'a entrada da casa'],
          ]),
        ],
      },
    }),
    s('lanterne', 'noun', {
      definition: "petite lumière qu'on porte à la main",
      definitionPt: 'luz pequena que se leva na mão',
      translationPt: 'lanterna, lampião', english: 'lantern', gender: 'f', topics: ['home', 'hobbies'],
      examples: [
        x('Une ____ donnait le signal.', 'lanterne', 'Um lampião dava o sinal.', 'im'),
        x('Prends la ____, il fait nuit.', 'lanterne', 'Pegue o lampião, é noite.', 'i'),
        x('Des ____ éclairent le quai.', 'lanternes', 'Lampiões iluminam o cais.'),
      ],
      explanation: {
        lead: '**Lanterne** é o lampião antigo. A de pilha é **une lampe de poche**.',
        blocks: [
          block('Lanterninha', 'O último da classificação.', [
            ['la **lanterne** rouge', 'o lanterna, o último colocado'],
          ]),
        ],
      },
    }),
    s('pêche', 'noun', {
      definition: "activité d'attraper des poissons ; aussi, un fruit",
      definitionPt: 'atividade de pegar peixes; também, uma fruta',
      translationPt: 'pesca, pêssego', english: 'fishing, peach', gender: 'f', topics: ['hobbies', 'food'],
      examples: [
        x("L'île vivait de la ____.", 'pêche', 'A ilha vivia da pesca.', 'im'),
        x('On va à la ____ demain ?', 'pêche', 'Vamos pescar amanhã?'),
        x('Je voudrais un kilo de ____.', 'pêches', 'Eu queria um quilo de pêssegos.', 'c'),
      ],
      explanation: {
        lead: '**La pêche** é a pesca e o pêssego. E dá energia: **avoir la pêche**!',
        blocks: [
          block('Estar cheio de energia', 'Com o pêssego.', [
            ["j'ai la **pêche** !", 'estou cheio de energia!'],
          ]),
        ],
      },
    }),
    s('morue', 'noun', {
      definition: "gros poisson qu'on sale et qu'on sèche",
      definitionPt: 'peixe grande que se salga e se seca',
      translationPt: 'bacalhau', english: 'cod', gender: 'f', topics: ['food', 'animals'],
      examples: [
        x('La ____ a disparu de ces eaux.', 'morue', 'O bacalhau sumiu destas águas.', 'pc'),
        x('On faisait sécher la ____ au soleil.', 'morue', 'Secava-se o bacalhau no sol.', 'im'),
        x('Des ____ énormes nageaient ici.', 'morues', 'Bacalhaus enormes nadavam aqui.', 'im'),
      ],
      explanation: {
        lead: '**Morue** é o bacalhau salgado; fresco, é **le cabillaud**.',
        blocks: [
          block('Bacalhau: dois nomes', 'Seco ou fresco.', [
            ['de la **morue** salée', 'bacalhau salgado'],
            ['un filet de **cabillaud**', 'um filé de bacalhau fresco'],
          ]),
        ],
      },
    }),
    s('territoire', 'noun', {
      definition: 'terre qui appartient à un pays',
      definitionPt: 'terra que pertence a um país',
      translationPt: 'território', english: 'territory', gender: 'm', topics: ['places'],
      examples: [
        x('Ce petit ____ est français.', 'territoire', 'Este pequeno território é francês.'),
        x('Le loup défend son ____.', 'territoire', 'O lobo defende o seu território.'),
        x('La France a des ____ partout.', 'territoires', 'A França tem territórios em todo lugar.'),
      ],
      explanation: {
        lead: '**-oire** é o nosso "-ório" ou "-ória": territoire, histoire.',
        blocks: [
          block('-oire = -ório, -ória', 'Diga "uár".', [
            ['la vict**oire**, un laborat**oire**', 'a vit**ória**, um laborat**ório**'],
          ]),
        ],
      },
    }),
    s('administration', 'noun', {
      definition: "bureaux de l'État et leurs papiers",
      definitionPt: 'repartições do Estado e os seus papéis',
      translationPt: 'administração, repartição pública', english: 'administration', gender: 'f', topics: ['work'],
      examples: [
        x("L'____ demande trois copies.", 'administration', 'A repartição pede três cópias.'),
        x("Elle travaille dans l'____.", 'administration', 'Ela trabalha no serviço público.'),
        x('Les ____ ferment à midi.', 'administrations', 'As repartições fecham ao meio-dia.'),
      ],
      explanation: {
        lead: 'Em francês, **l\'administration** é também "a burocracia" em pessoa.',
        blocks: [
          block('A papelada', 'O pesadelo tem nome.', [
            ['la **paperasse**', 'a papelada'],
          ]),
        ],
      },
    }),
    s('archipel', 'noun', {
      definition: "groupe d'îles",
      definitionPt: 'grupo de ilhas',
      translationPt: 'arquipélago', english: 'archipelago', gender: 'm', topics: ['nature', 'places'],
      examples: [
        x("L'____ compte huit îles.", 'archipel', 'O arquipélago tem oito ilhas.'),
        x('Un petit ____ se cache dans la brume.', 'archipel', 'Um pequeno arquipélago se esconde na neblina.'),
        x('Les ____ attirent les pirates.', 'archipels', 'Os arquipélagos atraem piratas.'),
      ],
      explanation: {
        lead: '**Archipel**: "ar-chi-pél", com som de "ch" mesmo.',
        blocks: [
          block('"Arch-" com som de "ch"', 'A maioria é assim.', [
            ['un **arch**itecte', 'um arquiteto'],
          ]),
        ],
      },
    }),
    s('colline', 'noun', {
      definition: 'petite montagne ronde',
      definitionPt: 'montanha pequena e redonda',
      translationPt: 'colina', english: 'hill', gender: 'f', topics: ['nature'],
      examples: [
        x('On voit le port depuis la ____.', 'colline', 'Vê-se o porto da colina.'),
        x('Il a caché le trésor dans la ____.', 'colline', 'Ele escondeu o tesouro na colina.', 'pc'),
        x('Les ____ sont vertes en juin.', 'collines', 'As colinas são verdes em junho.'),
      ],
      explanation: {
        lead: '**Colline** é "colina", sem mistério.',
        blocks: [
          block('Subir e descer', 'O verbo e o caminho.', [
            ['**monter** la colline', 'subir a colina'],
          ]),
        ],
      },
    }),
    s('rideau', 'noun', {
      definition: 'tissu devant une fenêtre',
      definitionPt: 'tecido em frente a uma janela',
      translationPt: 'cortina', english: 'curtain', gender: 'm', topics: ['home'],
      examples: [
        x("Quelqu'un a bougé derrière le ____.", 'rideau', 'Alguém se mexeu atrás da cortina.', 'pc'),
        x('Ouvre les ____ !', 'rideaux', 'Abra as cortinas!', 'i'),
        x('Le ____ tombe, la pièce est finie.', 'rideau', 'A cortina cai, a peça acabou.'),
      ],
      explanation: {
        lead: '**Rideau**: mais um **-eau** com plural em **-eaux**.',
        blocks: [
          block('Correr a cortina', 'O verbo muda.', [
            ['**tirer** les rideaux', 'fechar as cortinas'],
          ]),
        ],
      },
    }),
    s('doute', 'noun', {
      definition: "ce qu'on ressent quand on n'est pas sûr",
      definitionPt: 'o que se sente quando não se tem certeza',
      translationPt: 'dúvida', english: 'doubt', gender: 'm', topics: ['feelings'],
      antonym: ['certitude', 'certeza'],
      examples: [
        x("Il n'y a pas de ____, c'est elle.", 'doute', 'Não há dúvida, é ela.'),
        x("J'ai un ____ sur cette bouteille.", 'doute', 'Tenho uma dúvida sobre esta garrafa.'),
        x('Ses ____ ont disparu.', 'doutes', 'As dúvidas dele desapareceram.', 'pc'),
      ],
      explanation: {
        lead: '**Doute** é masculino. E **sans doute** quer dizer "provavelmente", não "sem dúvida"!',
        blocks: [
          block('Sem dúvida ou talvez?', 'Repare no "aucun".', [
            ['**sans doute**', 'provavelmente'],
            ['**sans aucun doute**', 'sem dúvida nenhuma'],
          ]),
        ],
      },
    }),
    s('hésitation', 'noun', {
      definition: "moment où l'on n'arrive pas à choisir",
      definitionPt: 'momento em que não se consegue escolher',
      translationPt: 'hesitação', english: 'hesitation', gender: 'f', topics: ['feelings'],
      examples: [
        x('Il a répondu sans ____.', 'hésitation', 'Ele respondeu sem hesitação.', 'pc'),
        x("Son ____ l'a trahi.", 'hésitation', 'A hesitação dele o traiu.', 'pc'),
        x('Après quelques ____, elle parle.', 'hésitations', 'Depois de algumas hesitações, ela fala.'),
      ],
      explanation: {
        lead: '**Hésitation**: o "h" não aparece, e o "s" soa "z".',
        blocks: [
          block('Sem pensar duas vezes', 'O mais falado.', [
            ['sans **réfléchir**', 'sem pensar'],
          ]),
        ],
      },
    }),
    s('mystère', 'noun', {
      definition: 'chose que personne ne peut expliquer',
      definitionPt: 'coisa que ninguém consegue explicar',
      translationPt: 'mistério', english: 'mystery', gender: 'm', topics: ['descriptions'],
      examples: [
        x('La maison verte reste un ____.', 'mystère', 'A casa verde continua um mistério.'),
        x('Cette île adore les ____.', 'mystères', 'Esta ilha adora mistérios.'),
        x("Il n'y a aucun ____ là-dedans.", 'mystère', 'Não tem mistério nenhum nisso.'),
      ],
      explanation: {
        lead: '**Mystère** é "mistério", com "y" e sem o "i" do fim.',
        blocks: [
          block('Mistério!', 'Resposta de quem não quer contar.', [
            ['**mystère** et boule de gomme !', 'segredo absoluto!'],
          ]),
        ],
      },
    }),
    s('énigme', 'noun', {
      definition: 'question difficile, comme un jeu',
      definitionPt: 'pergunta difícil, como um jogo',
      translationPt: 'enigma, charada', english: 'riddle', gender: 'f', topics: ['hobbies', 'communication'],
      examples: [
        x("Personne n'a trouvé la clé de l'____.", 'énigme', 'Ninguém achou a chave do enigma.', 'pc'),
        x('Elle parle toujours par ____.', 'énigmes', 'Ela sempre fala por enigmas.'),
        x('Voici une ____ pour toi.', 'énigme', 'Aqui está uma charada para você.'),
      ],
      explanation: {
        lead: '**Énigme** é feminino: **une** énigme, "um" enigma.',
        blocks: [
          block('Adivinhação', 'A de criança.', [
            ['une **devinette**', 'uma adivinha'],
          ]),
        ],
      },
    }),
    s('indice', 'noun', {
      definition: 'chose qui aide à trouver la réponse',
      definitionPt: 'coisa que ajuda a encontrar a resposta',
      translationPt: 'pista, dica', english: 'clue', gender: 'm', topics: ['communication'],
      examples: [
        x('Donne-moi un ____ !', 'indice', 'Me dê uma pista!', 'i'),
        x('Le seul ____ est une clé.', 'indice', 'A única pista é uma chave.'),
        x('La police cherche des ____.', 'indices', 'A polícia procura pistas.'),
      ],
      explanation: {
        lead: '**Indice** é a pista do detetive. No protetor solar, é o fator.',
        blocks: [
          block('Fator de proteção', 'No frasco.', [
            ['**indice** cinquante', 'fator cinquenta'],
          ]),
        ],
      },
    }),
    s('frontalier', 'adjective', {
      definition: 'près de la limite entre deux pays',
      definitionPt: 'perto do limite entre dois países',
      translationPt: 'fronteiriço', english: 'border', topics: ['places', 'descriptions'],
      examples: [
        x("C'est une zone ____.", 'frontalière', 'É uma zona de fronteira.'),
        x('Le village ____ a deux langues.', 'frontalier', 'A vila fronteiriça tem duas línguas.'),
        x('Les contrôles ____ sont rapides.', 'frontaliers', 'Os controles de fronteira são rápidos.'),
      ],
      explanation: {
        lead: 'Vem de **frontière**. Quem mora num país e trabalha no outro é **un frontalier**.',
        blocks: [
          block('A fronteira', 'O substantivo.', [
            ['passer la **frontière**', 'passar a fronteira'],
          ]),
        ],
      },
    }),
    s('français', 'adjective', {
      definition: 'de France',
      definitionPt: 'da França',
      translationPt: 'francês', english: 'French', topics: ['people', 'descriptions'],
      examples: [
        x('Tout est ____ ici, même le pain.', 'français', 'Tudo é francês aqui, até o pão.'),
        x('Elle a un passeport ____.', 'français', 'Ela tem um passaporte francês.'),
        x("J'adore la cuisine ____.", 'française', 'Adoro a cozinha francesa.'),
      ],
      explanation: {
        lead: 'Adjetivo com minúscula; a pessoa leva maiúscula: **un Français**.',
        blocks: [
          block('Minúscula ou maiúscula?', 'Só a pessoa cresce.', [
            ['un film **français**', 'um filme francês'],
            ['un **Français**', 'um francês'],
          ]),
        ],
      },
    }),
    s('flou', 'adjective', {
      definition: "qu'on ne voit pas bien, sans lignes nettes",
      definitionPt: 'que não se vê bem, sem linhas nítidas',
      translationPt: 'embaçado, vago', english: 'blurry', topics: ['descriptions'],
      antonym: ['net', 'nítido'],
      examples: [
        x('La photo est ____.', 'floue', 'A foto está embaçada.'),
        x('Ses réponses sont un peu ____.', 'floues', 'As respostas dele são um pouco vagas.'),
        x('Tout devient ____ dans la brume.', 'flou', 'Tudo fica embaçado na neblina.'),
      ],
      explanation: {
        lead: '**Flou** serve para foto e para conversa mal explicada.',
        blocks: [
          block('Sem óculos', 'A frase do míope.', [
            ['sans lunettes, tout est **flou**', 'sem óculos, tudo fica embaçado'],
          ]),
        ],
      },
    }),
    s('opaque', 'adjective', {
      definition: 'qui ne laisse pas passer la lumière',
      definitionPt: 'que não deixa passar a luz',
      translationPt: 'opaco', english: 'opaque', topics: ['descriptions'],
      antonym: ['transparent', 'transparente'],
      examples: [
        x('Le verre de la bouteille est ____.', 'opaque', 'O vidro da garrafa é opaco.'),
        x('Une brume ____ couvre la mer.', 'opaque', 'Uma neblina opaca cobre o mar.'),
        x('Des rideaux ____ cachent la pièce.', 'opaques', 'Cortinas opacas escondem o cômodo.'),
      ],
      explanation: {
        lead: '**Opaque** é "opaco": o "que" soa "k".',
        blocks: [
          block('-que = -co, -ca', 'Uma forma só.', [
            ['publi**que**, uni**que**', 'pública, única'],
          ]),
        ],
      },
    }),
    s('trouble', 'adjective', {
      definition: "qui n'est pas clair, comme une eau sale",
      definitionPt: 'que não é claro, como água suja',
      translationPt: 'turvo, suspeito', english: 'cloudy, murky', topics: ['descriptions'],
      antonym: ['clair', 'claro'],
      examples: [
        x("L'eau du port est ____.", 'trouble', 'A água do porto está turva.'),
        x('Il a un passé ____.', 'trouble', 'Ele tem um passado suspeito.'),
        x('Ce sont des affaires ____.', 'troubles', 'São negócios suspeitos.'),
      ],
      explanation: {
        lead: '**Trouble**: água turva ou passado turvo. Não é "trouble" do inglês.',
        blocks: [
          block('Problema', 'Falso amigo do inglês.', [
            ["j'ai un **problème**", 'tenho um problema'],
          ]),
        ],
      },
    }),
    s('étouffé', 'adjective', {
      definition: "qu'on entend mal, comme derrière un mur",
      definitionPt: 'que se ouve mal, como atrás de uma parede',
      translationPt: 'abafado', english: 'muffled', topics: ['descriptions'],
      examples: [
        x('Un cri ____ vient de la cave.', 'étouffé', 'Um grito abafado vem do porão.'),
        x('On entend des voix ____.', 'étouffées', 'Ouvem-se vozes abafadas.'),
        x('Les bruits sont ____ par la neige.', 'étouffés', 'Os barulhos são abafados pela neve.'),
      ],
      explanation: {
        lead: 'Vem de **étouffer**, "sufocar". Também é um jeito de cozinhar.',
        blocks: [
          block('Calor abafado', 'O tempo usa outra forma.', [
            ['il fait une chaleur **étouffante**', 'está um calor sufocante'],
          ]),
        ],
      },
    }),
    s('minuscule', 'adjective', {
      definition: 'vraiment très petit',
      definitionPt: 'realmente muito pequeno',
      translationPt: 'minúsculo', english: 'tiny', topics: ['descriptions'],
      antonym: ['énorme', 'enorme'],
      examples: [
        x('Un port ____ se cache là.', 'minuscule', 'Um porto minúsculo se esconde ali.'),
        x('Sa chambre est ____.', 'minuscule', 'O quarto dele é minúsculo.'),
        x('Elle écrit en lettres ____.', 'minuscules', 'Ela escreve em letras minúsculas.'),
      ],
      explanation: {
        lead: '**Minuscule** é o tamanho e também a letra. O contrário da letra: **majuscule**.',
        blocks: [
          block('Letras', 'Na hora da senha.', [
            ['une **majuscule**', 'uma letra maiúscula'],
            ['une **minuscule**', 'uma letra minúscula'],
          ]),
        ],
      },
    }),
    s('douteux', 'adjective', {
      definition: 'qui donne de mauvaises idées sur sa qualité',
      definitionPt: 'que levanta más ideias sobre a sua qualidade',
      translationPt: 'duvidoso', english: 'dubious', topics: ['descriptions'],
      antonym: ['certain', 'certo'],
      examples: [
        x('Ce poisson a une odeur ____.', 'douteuse', 'Este peixe está com um cheiro duvidoso.'),
        x('Il a fait une blague ____.', 'douteuse', 'Ele fez uma piada de gosto duvidoso.', 'pc'),
        x('Son alibi est ____.', 'douteux', 'O álibi dele é duvidoso.'),
      ],
      explanation: {
        lead: '**Douteux** é "duvidoso": **doute** com o final **-eux**.',
        blocks: [
          block('Gosto duvidoso', 'Para a decoração do vizinho.', [
            ["c'est d'un goût **douteux**", 'é de gosto duvidoso'],
          ]),
        ],
      },
    }),
    s('inhabituel', 'adjective', {
      definition: "qui n'arrive pas tous les jours",
      definitionPt: 'que não acontece todo dia',
      translationPt: 'incomum', english: 'unusual', topics: ['descriptions'],
      antonym: ['habituel', 'habitual'],
      examples: [
        x('Il y a un silence ____.', 'inhabituel', 'Há um silêncio incomum.'),
        x('Tu as une couleur ____.', 'inhabituelle', 'Você está com uma cor diferente.'),
        x('Des mouvements ____ inquiètent la police.', 'inhabituels', 'Movimentos incomuns preocupam a polícia.'),
      ],
      explanation: {
        lead: '**In-** nega: habituel, "habitual"; **inhabituel**, "incomum".',
        blocks: [
          block('O hábito', 'A palavra de base.', [
            ["d'**habitude**", 'normalmente'],
          ]),
        ],
      },
    }),
    s('étonnant', 'adjective', {
      definition: 'qui cause une surprise',
      definitionPt: 'que causa uma surpresa',
      translationPt: 'surpreendente', english: 'astonishing', topics: ['descriptions'],
      synonyms: { surprenant: 'surpreendente' },
      examples: [
        x("C'est ____, mais c'est vrai.", 'étonnant', 'É surpreendente, mas é verdade.'),
        x('Elle a une histoire ____.', 'étonnante', 'Ela tem uma história surpreendente.'),
        x('Ces maisons ont des caves ____.', 'étonnantes', 'Estas casas têm porões surpreendentes.'),
      ],
      explanation: {
        lead: 'Vem de **étonner**. **Pas étonnant !** é "não é de se estranhar!".',
        blocks: [
          block('Não é de se estranhar', 'Resposta curta.', [
            ['pas **étonnant** !', 'não é de se admirar!'],
          ]),
        ],
      },
    }),
    s('probable', 'adjective', {
      definition: "qui a beaucoup de chances d'arriver",
      definitionPt: 'que tem muitas chances de acontecer',
      translationPt: 'provável', english: 'likely', topics: ['communication', 'descriptions'],
      examples: [
        x("C'est ____, mais pas certain.", 'probable', 'É provável, mas não é certo.'),
        x('La pluie est ____ demain.', 'probable', 'A chuva é provável amanhã.'),
        x('Les causes ____ sont connues.', 'probables', 'As causas prováveis são conhecidas.'),
      ],
      explanation: {
        lead: '**Probable** é "provável": -able é o nosso "-ável".',
        blocks: [
          block('-able = -ável', 'Uma das melhores trocas.', [
            ['aim**able**, agré**able**', 'am**ável**, agrad**ável**'],
          ]),
        ],
      },
    }),
    s('secrètement', 'adverb', {
      definition: 'sans que personne le sache',
      definitionPt: 'sem que ninguém saiba',
      translationPt: 'secretamente', english: 'secretly', topics: ['descriptions'],
      examples: [
        x('Ils se voyaient ____.', 'secrètement', 'Eles se encontravam secretamente.', 'im', { wrong: ['également', 'bientôt', 'forcément'] }),
        x('Elle garde ____ une bouteille.', 'secrètement', 'Ela guarda secretamente uma garrafa.', 'p', { wrong: ['forcément', 'demain', 'à peine'] }),
        x("Il a ____ quitté l'île.", 'secrètement', 'Ele deixou a ilha secretamente.', 'pc', { wrong: ['demain', 'forcément', 'bientôt'] }),
      ],
      explanation: {
        lead: 'Vem de **secret**, pelo feminino **secrète**.',
        blocks: [
          block('Em segredo', 'O jeito mais simples.', [
            ['en **secret**', 'em segredo'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('Ça reste entre nous', {
      definition: 'avant de raconter un secret',
      definitionPt: 'A senhora olha para os lados antes de falar.',
      translationPt: 'que fique entre nós', english: 'This stays between us', topics: ['communication'],
      example: { text: 'Mon oncle vendait du whisky. Ça reste ____ nous !', answer: 'entre', wrong: ['contre', 'autre', 'entré'], pt: 'O meu tio vendia uísque. Que fique entre nós!' },
      explanation: {
        lead: '"Isso fica entre nós": igual ao português.',
        blocks: [
          block('Guardar segredo', 'A promessa.', [
            ['je serai **muet** comme une tombe', 'serei um túmulo'],
          ]),
        ],
      },
    }),
    p('Ni vu ni connu', {
      definition: 'quand on fait une chose sans être remarqué',
      definitionPt: 'As garrafas saíram pela janela dos fundos.',
      translationPt: 'sem ninguém ver', english: 'Nobody saw a thing', topics: ['communication'],
      example: { text: 'Il est parti par la cave, ni ____ ni connu.', answer: 'vu', wrong: ['vue', 'vit', 'lu'], pt: 'Ele saiu pelo porão, sem ninguém ver.' },
      explanation: {
        lead: '"Nem visto nem conhecido": a frase do crime perfeito, em tom de piada.',
        blocks: [
          block('Nem… nem…', 'A estrutura.', [
            ['**ni** chaud **ni** froid', 'nem quente nem frio'],
          ]),
        ],
      },
    }),
    p("Il n'y a pas de fumée sans feu", {
      definition: 'quand un bruit qui court est sûrement vrai',
      definitionPt: 'Todos dizem que o porão tinha um túnel.',
      translationPt: 'onde há fumaça, há fogo', english: "Where there's smoke, there's fire", topics: ['communication'],
      example: { text: "Tout le monde en parle : il n'y a pas de fumée sans ____.", answer: 'feu', wrong: ['fou', 'peu', 'flamme'], pt: 'Todo mundo fala nisso: onde há fumaça, há fogo.' },
      explanation: {
        lead: 'O mesmo provérbio nos dois idiomas, palavra por palavra.',
        blocks: [
          block('Fogo', 'Outra expressão com ele.', [
            ['**feu** vert', 'sinal verde'],
          ]),
        ],
      },
    }),
    p('Je donne ma langue au chat', {
      definition: 'quand on ne trouve pas la réponse',
      definitionPt: 'A charada é difícil demais, e você desiste.',
      translationPt: 'desisto, não sei', english: 'I give up', topics: ['communication'],
      example: { text: 'Je ne trouve pas. Je donne ma ____ au chat !', answer: 'langue', wrong: ['lampe', 'langage', 'longue'], pt: 'Não consigo descobrir. Desisto!' },
      explanation: {
        lead: '"Dou a minha língua ao gato": quem desiste da adivinha não precisa mais dela.',
        blocks: [
          block('Língua', 'Em outra expressão.', [
            ['un mot sur le bout de la **langue**', 'uma palavra na ponta da língua'],
          ]),
        ],
      },
    }),
    p('Motus et bouche cousue', {
      definition: 'pour demander de garder un secret',
      definitionPt: 'A vizinha conta tudo e faz um zíper na boca.',
      translationPt: 'boca de siri', english: "Mum's the word", topics: ['communication'],
      example: { text: 'Le trésor est ici, mais motus et bouche ____ !', answer: 'cousue', wrong: ['cousine', 'coudre', 'couverte'], pt: 'O tesouro está aqui, mas boca de siri!' },
      explanation: {
        lead: '"Boca costurada": **cousue** vem de **coudre**, costurar.',
        blocks: [
          block('Boca', 'Mais segredos.', [
            ['ferme la **bouche** !', 'feche a boca!'],
          ]),
        ],
      },
    }),
    p("J'en mettrais ma main au feu", {
      definition: 'quand on est tout à fait sûr',
      definitionPt: 'Você tem certeza de que foi o padeiro.',
      translationPt: 'ponho a mão no fogo', english: "I'd bet my life on it", topics: ['communication'],
      example: { text: "C'est lui, j'en mettrais ma ____ au feu !", answer: 'main', wrong: ['mains', 'demain', 'matin'], pt: 'É ele, ponho a mão no fogo!' },
      explanation: {
        lead: 'Em francês, com condicional: "eu poria a minha mão no fogo por isso".',
        blocks: [
          block('Tenho certeza', 'Sem queimar a mão.', [
            ["j'en suis **sûr**", 'tenho certeza disso'],
          ]),
        ],
      },
    }),
    p('Rien à déclarer', {
      definition: "la phrase qu'on dit à la frontière",
      definitionPt: 'O fiscal pergunta o que há na mala.',
      translationPt: 'nada a declarar', english: 'Nothing to declare', topics: ['transport', 'communication'],
      example: { text: "Bonjour, monsieur. Je n'ai rien à ____.", answer: 'déclarer', wrong: ['déclaré', 'décharger', 'éclairer'], pt: 'Bom dia, senhor. Não tenho nada a declarar.' },
      explanation: {
        lead: 'Em alguns aeroportos, há um corredor só para quem diz isto.',
        blocks: [
          block('Declarar', 'Também o amor.', [
            ['**déclarer** son amour', 'declarar o seu amor'],
          ]),
        ],
      },
    }),
    p("On n'y peut rien", {
      definition: 'quand il est impossible de changer une situation',
      definitionPt: 'O avião não sai por causa da neblina.',
      translationPt: 'não há o que fazer', english: "It can't be helped", topics: ['communication'],
      example: { text: "La brume ferme l'aéroport, on n'y peut ____.", answer: 'rien', wrong: ['bien', 'plus', 'tout'], pt: 'A neblina fecha o aeroporto, não há o que fazer.' },
      explanation: {
        lead: 'O **y** é "quanto a isso": "não podemos nada quanto a isso".',
        blocks: [
          block('Não é culpa minha', 'Primeira pessoa.', [
            ["je n'y peux **rien** !", 'eu não tenho culpa!'],
          ]),
        ],
      },
    }),
    p("C'est louche", {
      definition: "pour une chose qui n'a pas l'air honnête",
      definitionPt: 'Um homem descarrega caixas às três da manhã.',
      translationPt: 'isso é estranho, suspeito', english: "That's fishy", topics: ['communication'],
      example: { text: "Des caisses, la nuit ? C'est ____…", answer: 'louche', wrong: ['douche', 'bouche', 'touche'], pt: 'Caixas à noite? Isso é suspeito…' },
      explanation: {
        lead: 'Falado e divertido. **Une louche**, substantivo, é a concha de sopa!',
        blocks: [
          block('Suspeito em dois tons', 'Falado e formal.', [
            ['un type **louche**', 'um sujeito suspeito'],
            ['un individu **suspect**', 'um indivíduo suspeito'],
          ]),
        ],
      },
    }),
    p('À la tienne !', {
      definition: 'quand on boit avec un ami',
      definitionPt: 'Ela levanta a xícara de "chá".',
      translationPt: 'à sua!', english: 'Cheers!', topics: ['greetings', 'food'],
      example: { text: 'Un petit thé ? À la ____ !', answer: 'tienne', wrong: ['tien', 'tiennes', 'mienne'], pt: 'Um chazinho? À sua!' },
      explanation: {
        lead: 'É "à tua (saúde)". Com vous, **à la vôtre !**',
        blocks: [
          block('Brinde', 'Três versões.', [
            ['**santé** !', 'saúde!'],
            ['à la **vôtre** !', 'à sua! (formal)'],
          ]),
        ],
      },
    }),
  ],
  dialogues: [
    frenchDialogue('saint-pierre-et-miquelon-douane', 'À la douane', {
      cefr: 'B1',
      summaryPt: 'Na alfândega: a mala, o queijo e o gorro',
      topics: ['transport', 'places'],
      dialogue: {
        scene: 'Un douanier très sérieux ouvre ta valise.',
        scenePt: 'Um fiscal muito sério abre a sua mala.',
        partner: { name: 'Gaston, douanier', icon: '👮🏻‍♂️' },
        turns: [
          { speaker: 'them', text: "Bonjour. Vous transportez de l'alcool ?", pt: 'Bom dia. Está levando bebida alcoólica?' },
          { speaker: 'you', text: "Bonjour, monsieur. Je n'ai rien à ____.", answer: 'déclarer', wrong: ['déclaré', 'décharger', 'éclairer'], pt: 'Bom dia, senhor. Não tenho nada a declarar.' },
          { speaker: 'them', text: 'On dit toujours ça. Et cette bouteille ?', pt: 'Sempre dizem isso. E esta garrafa?' },
          { speaker: 'you', text: "C'est de l'eau. Je ne bois pas d'____.", answer: 'alcool', wrong: ['alcools', 'algue', 'allumette'], pt: 'É água. Eu não bebo álcool.' },
          { speaker: 'them', text: 'Hum. Et cette chose jaune, qui sent très fort ?', pt: 'Hum. E esta coisa amarela, com cheiro tão forte?' },
          { speaker: 'you', text: "C'est un cadeau. Vous pouvez l'____ ? C'est un cadeau.", answer: 'envelopper', wrong: ['enveloppe', 'enveloppons', 'enveloppez'], pt: 'É um presente. Pode embrulhar? É um presente.' },
          { speaker: 'them', text: 'Après contrôle. Mmm... il est excellent.', pt: 'Depois da inspeção. Hum... está excelente.' },
          { speaker: 'you', text: 'Incroyable ! Le ____ a goûté mon fromage !', answer: 'douanier', wrong: ['douaniers', 'douane', 'dossier'], pt: 'Inacreditável! O fiscal provou o meu queijo!' },
          { speaker: 'them', text: "C'est la procédure. Allez, passez, et couvrez-vous.", pt: 'É o procedimento. Vamos, passe, e agasalhe-se.' },
          { speaker: 'you', text: 'Merci. Bonne journée !', pt: 'Obrigado. Bom dia para o senhor!', wrong: ['Merci. Bon journée !', 'Merci. Bonne jour !', 'Merci. Bien journée !'] },
          { speaker: 'them', text: 'Vous aussi. Et revenez avec du fromage !', pt: 'Para você também. E volte com queijo!' },
        ],
      },
    }),
    frenchDialogue('saint-pierre-et-miquelon-brume', 'Perdus dans la brume', {
      cefr: 'B1',
      summaryPt: 'No barco: a luz ao longe, o rochedo e o arrepio',
      topics: ['nature', 'transport'],
      dialogue: {
        scene: 'Un pêcheur te ramène au port, mais on ne voit plus rien.',
        scenePt: 'Um pescador leva você de volta ao porto, mas não se vê mais nada.',
        partner: { name: 'Yannick, pêcheur', icon: '🧔🏼' },
        turns: [
          { speaker: 'them', text: 'Je ne vois même plus mes mains.', pt: 'Não vejo mais nem as minhas mãos.' },
          { speaker: 'you', text: "Moi non plus. La ____ est tombée d'un coup.", answer: 'brume', wrong: ['brumes', 'bruit', 'branche'], pt: 'Nem eu. A neblina baixou de repente.' },
          { speaker: 'them', text: "C'est comme ça, ici. Vous avez froid ?", pt: 'Aqui é assim. Está com frio?' },
          { speaker: 'you', text: 'Un peu. Je ____ dans cette brume.', answer: 'frissonne', wrong: ['frissonnez', 'frissonnions', 'frissonnent'], pt: 'Um pouco. Fico arrepiado nesta neblina.' },
          { speaker: 'them', text: 'Prenez mon manteau. Écoutez bien, maintenant.', pt: 'Pegue o meu casaco. Agora escute bem.' },
          { speaker: 'you', text: "Je n'entends rien, mais on ____ une lumière au loin.", answer: 'perçoit', wrong: ['percevions', 'perçoivent', 'perçu'], pt: 'Não ouço nada, mas percebe-se uma luz ao longe.' },
          { speaker: 'them', text: "C'est le port ! On va tout droit ?", pt: 'É o porto! Vamos em frente?' },
          { speaker: 'you', text: 'Non ! Il faut ____ ce rocher.', answer: 'contourner', wrong: ['contourne', 'contournons', 'contournez'], pt: 'Não! É preciso contornar este rochedo.' },
          { speaker: 'them', text: 'Bons yeux ! On aurait eu un accident.', pt: 'Que olhos! A gente teria tido um acidente.' },
          { speaker: 'you', text: 'On arrive bientôt ?', pt: 'A gente chega logo?', wrong: ['On chegue bientôt ?', 'On arrive rapide ?', 'On arriver bientôt ?'] },
          { speaker: 'them', text: "Oui. Et ce soir, c'est moi qui paie la soupe.", pt: 'Chega. E hoje à noite, a sopa é por minha conta.' },
        ],
      },
    }),
    frenchDialogue('saint-pierre-et-miquelon-enigme', 'Le jeu des énigmes', {
      cefr: 'B1',
      summaryPt: 'No bar da ilha: a charada, a pista e a língua do gato',
      topics: ['hobbies', 'communication'],
      dialogue: {
        scene: 'Au café, un vieux joueur adore poser des questions.',
        scenePt: 'No café, um velho jogador adora fazer perguntas.',
        partner: { name: 'Anatole, joueur de dominos', icon: '👴🏻' },
        turns: [
          { speaker: 'them', text: 'Assieds-toi. Voici la première : je monte sans jambes. Qui suis-je ?', pt: 'Sente-se. Esta é a primeira: eu subo sem pernas. Quem sou eu?' },
          { speaker: 'you', text: 'Euh... Donne-moi un ____ !', answer: 'indice', wrong: ['indices', 'invité', 'insecte'], pt: 'Ãh... Me dê uma pista!' },
          { speaker: 'them', text: "J'enveloppe le port, et je suis blanche.", pt: 'Eu envolvo o porto, e sou branca.' },
          { speaker: 'you', text: 'Facile ! La brume !', pt: 'Fácil! A neblina!', wrong: ['Facile ! Le brume !', 'Facile ! La brune !', 'Facile ! La plume !'] },
          { speaker: 'them', text: 'Bravo. Deuxième : plus je sèche, plus je suis mouillée.', pt: 'Parabéns. Segunda: quanto mais eu seco, mais molhada eu fico.' },
          { speaker: 'you', text: 'Je ne trouve pas. Je donne ma ____ au chat !', answer: 'langue', wrong: ['lampe', 'langage', 'longue'], pt: 'Não consigo descobrir. Desisto!' },
          { speaker: 'them', text: 'Une serviette ! Ha ha ! Tu prends quoi ?', pt: 'Uma toalha! Ha, ha! O que vai tomar?' },
          { speaker: 'you', text: "J'____ entre le thé et le café.", answer: 'hésite', wrong: ['hésiter', 'hésitons', 'hésitez'], pt: 'Estou hesitando entre o chá e o café.' },
          { speaker: 'them', text: 'Prends du thé, le café est mauvais. Et la maison verte, tu la connais ?', pt: 'Tome chá, o café é ruim. E a casa verde, conhece?' },
          { speaker: 'you', text: 'Oui ! Il ____ que la maison est hantée.', answer: 'paraît', wrong: ['paru', 'paraître', 'parais'], pt: 'Conheço! Dizem que a casa é assombrada.' },
          { speaker: 'them', text: "Chut ! C'est la mienne.", pt: 'Psiu! É a minha.' },
          { speaker: 'you', text: "Oh, pardon ! Des caisses, la nuit ? C'est ____…", answer: 'louche', wrong: ['douche', 'bouche', 'touche'], pt: 'Ah, desculpe! Caixas à noite? Isso é suspeito…' },
          { speaker: 'them', text: 'Des livres, mon ami. Seulement des livres...', pt: 'Livros, meu amigo. Só livros...' },
        ],
      },
    }),
  ],
  bossTalks: [
    {
      scene: 'Madame Rosalba te sert un « thé » dans sa cuisine et raconte sa jeunesse.',
      scenePt: 'A Madame Rosalba serve um "chá" na cozinha dela e conta a sua juventude.',
      partner: boss,
      turns: [
        { speaker: 'them', text: "Assieds-toi, mon petit. Un thé de l'île ?", pt: 'Sente-se, meu filho. Um chá da ilha?' },
        { speaker: 'you', text: 'Volontiers. Un petit thé ? À la ____ !', answer: 'tienne', wrong: ['tien', 'tiennes', 'mienne'], pt: 'Com prazer. Um chazinho? À sua!' },
        { speaker: 'them', text: "Ha ! Il est fort, n'est-ce pas ?", pt: 'Ha! É forte, não é?' },
        { speaker: 'you', text: 'Très ! La fumée me fait ____.', answer: 'tousser', wrong: ['tousse', 'toussons', 'toussez'], pt: 'Muito! A fumaça me faz tossir.' },
        { speaker: 'them', text: "Il n'y a pas de fumée. C'est l'eau d'ici, elle est... spéciale.", pt: 'Não tem fumaça. É a água daqui, ela é... especial.' },
        { speaker: 'you', text: 'Je vois. Il ne faut pas ____ thé et whisky !', answer: 'confondre', wrong: ['confondions', 'confondent', 'confond'], pt: 'Entendi. Não se deve confundir chá com uísque!' },
        { speaker: 'them', text: 'Chut ! Ferme la fenêtre, on nous écoute.', pt: 'Psiu! Feche a janela, estão nos escutando.' },
        { speaker: 'you', text: "C'est vrai ! Quelqu'un a bougé derrière le ____.", answer: 'rideau', wrong: ['rideaux', 'rive', 'rivière'], pt: 'É verdade! Alguém se mexeu atrás da cortina.' },
        { speaker: 'them', text: "C'est mon chat. Il travaille pour la police.", pt: 'É o meu gato. Ele trabalha para a polícia.' },
        { speaker: 'you', text: 'Et vous, vous faisiez quoi à vingt ans ?', pt: 'E a senhora, o que fazia aos vinte anos?', wrong: ['Et vous, vous faites quoi à vingt ans avant ?', 'Et vous, vous faisait quoi à vingt ans ?', 'Et vous, vous faisiez que à vingt ans ?'] },
        { speaker: 'them', text: 'Je portais du poisson. Avec un petit supplément.', pt: 'Eu carregava peixe. Com um pequeno extra.' },
        { speaker: 'you', text: 'Ah ! Ils ____ les bouteilles sous le poisson.', answer: 'dissimulaient', wrong: ['dissimulions', 'dissimule', 'dissimuler'], pt: 'Ah! Eles escondiam as garrafas embaixo do peixe.' },
        { speaker: 'them', text: 'Pas « ils », mon petit. « Nous » !', pt: '"Eles" não, meu filho. "Nós"!' },
        { speaker: 'you', text: 'Et la police ? La police ____ tout le monde.', answer: 'soupçonnait', wrong: ['soupçonnez', 'soupçonnions', 'soupçonnent'], pt: 'E a polícia? A polícia suspeitava de todo mundo.' },
        { speaker: 'them', text: "Sauf moi. J'avais l'air d'un ange.", pt: 'Menos de mim. Eu tinha cara de anjo.' },
        { speaker: 'you', text: 'Mon oncle vendait du whisky. Ça reste ____ nous !', answer: 'entre', wrong: ['contre', 'autre', 'entré'], pt: 'O meu tio vendia uísque. Que fique entre nós!' },
        { speaker: 'them', text: 'Le mien aussi ! On est peut-être cousins. Encore un thé ?', pt: 'O meu também! Talvez a gente seja primo. Mais um chá?' },
      ],
    },
    {
      scene: "Madame Rosalba te montre la cave où l'on cachait les bouteilles.",
      scenePt: 'A Madame Rosalba mostra o porão onde se escondiam as garrafas.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Suis-moi, et baisse la tête.', pt: 'Siga-me, e abaixe a cabeça.' },
        { speaker: 'you', text: 'On ne voit rien. Prends la ____, il fait nuit.', answer: 'lanterne', wrong: ['lanternes', 'langue', 'laine'], pt: 'Não se vê nada. Pegue o lampião, é noite.' },
        { speaker: 'them', text: "Je l'ai. Regarde ce mur. Tu remarques quelque chose ?", pt: 'Está comigo. Olhe esta parede. Repara em alguma coisa?' },
        { speaker: 'you', text: 'Oui. La ____ cache une vieille cave.', answer: 'façade', wrong: ['façades', 'falaise', 'faute'], pt: 'Reparo. A fachada esconde um porão antigo.' },
        { speaker: 'them', text: "Et la cave cache un tunnel. Il va jusqu'au port !", pt: 'E o porão esconde um túnel. Vai até o porto!' },
        { speaker: 'you', text: "C'est ____, mais c'est vrai.", answer: 'étonnant', wrong: ['étonnante', 'étonnants', 'étudiant'], pt: 'É surpreendente, mas é verdade.' },
        { speaker: 'them', text: 'Écoute. Tu entends ?', pt: 'Escute. Está ouvindo?' },
        { speaker: 'you', text: 'Oui... On entend des voix ____.', answer: 'étouffées', wrong: ['étouffé', 'étouffée', 'étoile'], pt: 'Estou... Ouvem-se vozes abafadas.' },
        { speaker: 'them', text: 'Ce sont les voisins, ils regardent la télé. Et là, une bouteille !', pt: 'São os vizinhos, estão vendo TV. E ali, uma garrafa!' },
        { speaker: 'you', text: "Attention, j'ai un ____ sur cette bouteille.", answer: 'doute', wrong: ['douter', 'doutons', 'doutez'], pt: 'Cuidado, tenho uma dúvida sobre esta garrafa.' },
        { speaker: 'them', text: 'Elle a cent ans, elle est parfaite. Et ici, ces initiales...', pt: 'Tem cem anos, está perfeita. E aqui, estas iniciais...' },
        { speaker: 'you', text: "C'est votre mari ? C'est lui, j'en mettrais ma ____ au feu !", answer: 'main', wrong: ['mains', 'demain', 'matin'], pt: 'É o seu marido? É ele, ponho a mão no fogo!' },
        { speaker: 'them', text: "Le boulanger ! Quelle bonne idée, on n'y avait jamais pensé.", pt: 'O padeiro! Que boa ideia, a gente nunca tinha pensado nisso.' },
        { speaker: 'you', text: "Alors, personne n'a trouvé la clé de l'____.", answer: 'énigme', wrong: ['énigmes', 'énigmatique', 'énergie'], pt: 'Então ninguém achou a chave do enigma.' },
        { speaker: 'them', text: 'Depuis 1932 ! Bon, remontons.', pt: 'Desde 1932! Bom, vamos subir.' },
        { speaker: 'you', text: 'Personne ne nous a vus ? Il est parti par la cave, ni ____ ni connu.', answer: 'vu', wrong: ['vue', 'vit', 'lu'], pt: 'Ninguém nos viu? Ele saiu pelo porão, sem ninguém ver.' },
        { speaker: 'them', text: 'Comme au bon vieux temps. Tu apprends vite !', pt: 'Como nos bons tempos. Você aprende rápido!' },
      ],
    },
    {
      scene: 'Le bateau est retardé par la brume, et Madame Rosalba te confie un dernier secret.',
      scenePt: 'O barco atrasa por causa da neblina, e a Madame Rosalba confia a você um último segredo.',
      partner: boss,
      turns: [
        { speaker: 'them', text: 'Pas de bateau ce matin, mon petit.', pt: 'Nada de barco hoje de manhã, meu filho.' },
        { speaker: 'you', text: "La brume ferme l'aéroport, on n'y peut ____.", answer: 'rien', wrong: ['bien', 'plus', 'tout'], pt: 'A neblina fecha o aeroporto, não há o que fazer.' },
        { speaker: 'them', text: "Alors j'ai le temps de te dire où est le trésor.", pt: 'Então tenho tempo de lhe dizer onde está o tesouro.' },
        { speaker: 'you', text: 'Un trésor ? Je ____ de son histoire.', answer: 'doute', wrong: ['doutez', 'doutions', 'doutent'], pt: 'Um tesouro? Duvido da história dele.' },
        { speaker: 'them', text: 'De quelle histoire ? Celle de mon mari ? Tu as raison !', pt: 'Da história de quem? Do meu marido? Tem razão!' },
        { speaker: 'you', text: 'Il est où, alors ? Il a caché le trésor dans la ____.', answer: 'colline', wrong: ['collines', 'collier', 'coin'], pt: 'Então onde ele está? Ele escondeu o tesouro na colina.' },
        { speaker: 'them', text: 'Bravo, tu sais lire une carte. Tu iras seul ?', pt: 'Parabéns, você sabe ler um mapa. Vai sozinho?' },
        { speaker: 'you', text: "Oui, ce soir. On se perd dans la ____. Mais j'ai une boussole !", answer: 'brume', wrong: ['brumes', 'bruit', 'branche'], pt: 'Vou, à noite. A gente se perde na neblina. Mas tenho uma bússola!' },
        { speaker: 'them', text: 'Moi, je trouve toujours mon chemin. Et je cours encore vite !', pt: 'Eu sempre acho o meu caminho. E ainda corro rápido!' },
        { speaker: 'you', text: '____, tu es rapide, mais je suis malin.', answer: 'Certes', wrong: ['Jadis', 'Rarement', 'Lentement'], pt: 'É verdade que você é rápido, mas eu sou esperto.' },
        { speaker: 'them', text: 'Voilà le bon esprit ! Et si le douanier demande ?', pt: 'Esse é o espírito! E se o fiscal perguntar?' },
        { speaker: 'you', text: 'Je ne dirai rien. Il a répondu sans ____.', answer: 'hésitation', wrong: ['hésitations', 'station', 'inspiration'], pt: 'Não direi nada. Ele respondeu sem hesitação.' },
        { speaker: 'them', text: "Lui, oui. C'était mon fiancé. Et qu'est-ce que tu diras ?", pt: 'Ele, sim. Era o meu noivo. E o que você vai dizer?' },
        { speaker: 'you', text: 'Que le trésor est ici, mais motus et bouche ____ !', answer: 'cousue', wrong: ['cousine', 'coudre', 'couverte'], pt: 'Que o tesouro está aqui, mas boca de siri!' },
        { speaker: 'them', text: 'Surtout pas la première partie ! La brume se lève, regarde.', pt: 'A primeira parte, não! A neblina está subindo, olhe.' },
        { speaker: 'you', text: "Au revoir, madame. Les ____ bleus portent bonheur. Je m'en souviendrai !", answer: 'volets', wrong: ['volet', 'voleur', 'volées'], pt: 'Até logo, senhora. As venezianas azuis dão sorte. Vou me lembrar!' },
        { speaker: 'them', text: 'Alors reviens les compter. Et boire le thé !', pt: 'Então volte para contá-las. E para tomar chá!' },
      ],
    },
  ],
}
