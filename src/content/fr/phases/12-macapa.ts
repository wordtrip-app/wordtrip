import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 12: Macapá. The end of the A1 leg, on the equator line: goodbyes and decisions, the border
// and its papers, and the little words that link two ideas.

const s = frenchSense('A1')

export const phase12: Phase = {
  id: 'fr:a1:12',
  number: 12,
  cefr: 'A1',
  city: 'Macapá',
  region: 'AP',
  arrival: 'Um pé no norte, outro no sul, e a Guiana Francesa logo ali. Em Macapá você junta os papéis, treina a despedida e se prepara para falar francês do outro lado da ponte.',
  senses: [
    s('quitter', 'verb', {
      definition: "partir d'un endroit ou se séparer d'une personne",
      definitionPt: 'ir embora de um lugar ou se separar de uma pessoa',
      translationPt: 'deixar, sair de', english: 'to leave', topics: ['actions'],
      antonym: ['rester', 'ficar'],
      examples: [
        x('Nous ____ le Brésil demain.', 'quittons', 'Nós saímos do Brasil amanhã.'),
        x('Elle a ____ son mari.', 'quitté', 'Ela deixou o marido.', 'pc'),
        x('Ne ____ pas, je vous le passe.', 'quittez', 'Não desligue, vou passar para ele.', 'i'),
      ],
      explanation: {
        lead: '**Quitter** é "deixar" um lugar ou alguém. Falso amigo: não é "quitar".',
        blocks: [
          block('Sempre diz o quê', 'Quitter precisa de um lugar ou de uma pessoa; partir, não.', [
            ['je **quitte** la ville', 'eu saio da cidade'],
            ['je **pars**', 'eu vou embora'],
          ]),
          block('No telefone', 'A frase de quem vai passar a ligação.', [
            ['ne **quittez** pas', 'não desligue'],
          ]),
        ],
      },
    }),
    s('continuer', 'verb', {
      definition: "ne pas s'arrêter",
      definitionPt: 'não parar',
      translationPt: 'continuar', english: 'to continue', topics: ['actions'],
      antonym: ['arrêter', 'parar'],
      examples: [
        x('La route ____ après le pont.', 'continue', 'A estrada continua depois da ponte.'),
        x('____ tout droit, puis à gauche.', 'Continuez', 'Continue em frente, depois à esquerda.', 'i'),
        x('Ils ____ à marcher sous la pluie.', 'continuent', 'Eles continuam andando na chuva.'),
      ],
      explanation: {
        lead: '**Continuer** é "continuar". Ligado a outro verbo, usa **"à"**.',
        blocks: [
          block('Continuar fazendo', 'O segundo verbo fica no infinitivo.', [
            ['je **continue à** apprendre', 'eu continuo aprendendo'],
          ]),
          block('Continue assim!', 'Um bom incentivo.', [
            ['**continue** comme ça !', 'continue assim!'],
          ]),
        ],
      },
    }),
    s('devenir', 'verb', {
      definition: 'commencer à être',
      definitionPt: 'começar a ser',
      translationPt: 'tornar-se, ficar', english: 'to become', topics: ['actions'],
      examples: [
        x('Le ciel ____ rouge.', 'devient', 'O céu fica vermelho.'),
        x('Ils sont ____ amis sur la route.', 'devenus', 'Eles se tornaram amigos na estrada.', 'pc'),
        x('Elle veut ____ pilote.', 'devenir', 'Ela quer ser piloto.', 'inf'),
      ],
      explanation: {
        lead: '**Devenir** é "tornar-se". Por dentro tem **venir**, e muda igual a ele.',
        blocks: [
          block('Ficar + qualidade', 'O "ficar" de mudança é devenir.', [
            ['il **devient** riche', 'ele fica rico'],
          ]),
          block('No passado, com être', 'Como venir.', [
            ['elle est **devenue** célèbre', 'ela ficou famosa'],
          ]),
        ],
      },
    }),
    s('promettre', 'verb', {
      definition: "dire qu'on va faire quelque chose, sûr et certain",
      definitionPt: 'dizer que se vai fazer algo, com certeza',
      translationPt: 'prometer', english: 'to promise', topics: ['communication'],
      examples: [
        x('Je te ____ de revenir.', 'promets', 'Eu te prometo voltar.'),
        x('Tu as ____ une glace aux enfants !', 'promis', 'Você prometeu um sorvete às crianças!', 'pc'),
        x('Ils ____ du soleil pour demain.', 'promettent', 'Eles prometem sol para amanhã.'),
      ],
      explanation: {
        lead: '**Promettre** é "prometer". Por dentro tem **mettre**, e muda igual.',
        blocks: [
          block('Prometo!', 'Três palavras que encerram o assunto.', [
            ["c'est **promis** !", 'está prometido!'],
          ]),
          block('Prometer fazer: de', 'Antes do verbo entra **"de"**.', [
            ['je **promets de** venir', 'eu prometo vir'],
          ]),
        ],
      },
    }),
    s('remercier', 'verb', {
      definition: 'dire merci',
      definitionPt: 'dizer obrigado',
      translationPt: 'agradecer', english: 'to thank', topics: ['communication', 'greetings'],
      examples: [
        x('Je vous ____ pour votre aide.', 'remercie', 'Eu agradeço a sua ajuda.'),
        x('Il ____ tout le monde.', 'remercie', 'Ele agradece a todo mundo.'),
        x('Nous avons ____ le capitaine.', 'remercié', 'Nós agradecemos ao capitão.', 'pc'),
      ],
      explanation: {
        lead: '**Remercier** é "agradecer". Por dentro tem **merci**.',
        blocks: [
          block('Agradecer alguém, sem "a"', 'Em francês, a pessoa vem direto.', [
            ['je **remercie** Paul', 'eu agradeço ao Paul'],
            ['je vous **remercie**', 'eu lhe agradeço'],
          ]),
        ],
      },
    }),
    s('répéter', 'verb', {
      definition: 'dire ou faire encore une fois',
      definitionPt: 'dizer ou fazer mais uma vez',
      translationPt: 'repetir', english: 'to repeat', topics: ['communication'],
      examples: [
        x("Vous pouvez ____, s'il vous plaît ?", 'répéter', 'O senhor pode repetir, por favor?', 'inf'),
        x('Il ____ toujours la même question.', 'répète', 'Ele sempre repete a mesma pergunta.'),
        x('____ après moi : bonjour !', 'Répétez', 'Repitam depois de mim: bom dia!', 'i'),
      ],
      explanation: {
        lead: '**Répéter** é "repetir". Músicos e atores usam o mesmo verbo para "ensaiar".',
        blocks: [
          block('A frase salva-vidas', 'Decore inteira para a fronteira.', [
            ['vous pouvez **répéter** ?', 'pode repetir?'],
          ]),
          block('É ou è?', 'Antes de final mudo, o acento abre.', [
            ['je rép**è**te', 'eu repito'],
            ['nous rép**é**tons', 'nós repetimos'],
          ]),
        ],
      },
    }),
    s('manquer', 'verb', {
      definition: 'ne pas être là ; aussi, arriver trop tard pour quelque chose',
      definitionPt: 'não estar presente; também, chegar tarde demais para algo',
      translationPt: 'faltar; sentir falta; perder', english: 'to be missing; to miss', topics: ['actions', 'feelings'],
      examples: [
        x('Tu me ____ beaucoup.', 'manques', 'Eu sinto muita falta de você.'),
        x('Il ____ un papier dans le dossier.', 'manque', 'Falta um papel na pasta.'),
        x('On a ____ le dernier bateau.', 'manqué', 'A gente perdeu o último barco.', 'pc'),
      ],
      explanation: {
        lead: 'Com pessoas, **manquer** funciona ao contrário do português: quem faz falta vem primeiro.',
        blocks: [
          block('"Você me faz falta"', 'É assim que o francês diz saudade.', [
            ['tu me **manques**', 'sinto sua falta'],
            ['le Brésil me **manque**', 'sinto falta do Brasil'],
          ]),
          block('Faltar', 'Com "il", algo não está lá.', [
            ['il **manque** du sel', 'falta sal'],
          ]),
        ],
      },
    }),
    s('décider', 'verb', {
      definition: 'choisir après avoir réfléchi',
      definitionPt: 'escolher depois de pensar',
      translationPt: 'decidir', english: 'to decide', topics: ['actions'],
      examples: [
        x('Tu ____, on te suit.', 'décides', 'Você decide, a gente te segue.'),
        x('Ils ont ____ de rester une nuit de plus.', 'décidé', 'Eles decidiram ficar mais uma noite.', 'pc'),
        x("C'est la météo qui ____.", 'décide', 'Quem decide é a previsão do tempo.'),
      ],
      explanation: {
        lead: '**Décider** é "decidir". Antes de outro verbo, pede **"de"**.',
        blocks: [
          block('Decidir fazer', 'O português não usa nada; o francês usa **"de"**.', [
            ["j'ai **décidé de** partir", 'eu decidi ir embora'],
          ]),
          block('A decisão', 'Em francês, a decisão se "pega".', [
            ['prendre une **décision**', 'tomar uma decisão'],
          ]),
        ],
      },
    }),
    s('retourner', 'verb', {
      definition: 'aller encore une fois dans un endroit',
      definitionPt: 'ir mais uma vez a um lugar',
      translationPt: 'voltar (lá)', english: 'to go back', topics: ['actions', 'transport'],
      examples: [
        x('Je veux ____ à Belém un jour.', 'retourner', 'Eu quero voltar a Belém um dia.', 'inf'),
        x('Il ____ au bureau après le déjeuner.', 'retourne', 'Ele volta ao escritório depois do almoço.'),
        x('Nous sommes ____ à la plage.', 'retournés', 'Nós voltamos à praia.', 'pc'),
      ],
      explanation: {
        lead: 'O francês tem três "voltar". **Retourner** é voltar **lá**, onde você já esteve.',
        blocks: [
          block('Voltar para onde?', 'Depende de onde você está falando.', [
            ['je **retourne** là-bas', 'eu volto lá'],
            ['je **reviens** ici', 'eu volto aqui'],
            ['je **rentre** chez moi', 'eu volto para casa'],
          ]),
        ],
      },
    }),
    s('embrasser', 'verb', {
      definition: 'donner un baiser',
      definitionPt: 'dar um beijo',
      translationPt: 'beijar', english: 'to kiss', topics: ['actions', 'people'],
      examples: [
        x('Elle ____ son père avant de partir.', 'embrasse', 'Ela beija o pai antes de partir.'),
        x('Ils se sont ____ sous la pluie.', 'embrassés', 'Eles se beijaram na chuva.', 'pc'),
        x("Je t'____, à bientôt !", 'embrasse', 'Um beijo, até logo!'),
      ],
      explanation: {
        lead: 'Falso amigo: **embrasser** é "beijar", e não "abraçar".',
        blocks: [
          block('Beijar ou abraçar?', 'Abraçar é "apertar nos braços".', [
            ['**embrasser**', 'beijar'],
            ['**serrer** dans ses bras', 'abraçar'],
          ]),
          block('No fim da carta', 'Para família e amigos.', [
            ["je t'**embrasse**", 'um beijo'],
          ]),
        ],
      },
    }),
    s('falloir', 'verb', {
      definition: 'être nécessaire',
      definitionPt: 'ser necessário',
      translationPt: 'ser preciso, precisar', english: 'to be necessary', topics: ['actions'],
      examples: [
        x('Il ____ un passeport pour entrer.', 'faut', 'É preciso um passaporte para entrar.'),
        x('Il ____ partir avant midi.', 'faut', 'É preciso sair antes do meio-dia.'),
        x('Il a ____ attendre deux heures.', 'fallu', 'Foi preciso esperar duas horas.', 'pc'),
      ],
      explanation: {
        lead: '**Falloir** só existe com "il". **Il faut** é uma das frases mais usadas do francês.',
        blocks: [
          block('É preciso fazer', 'Il faut mais o verbo.', [
            ['**il faut** manger', 'é preciso comer'],
            ['**il ne faut pas** courir', 'não se deve correr'],
          ]),
          block('É preciso ter', 'Il faut mais uma coisa.', [
            ['**il faut** du temps', 'é preciso tempo'],
          ]),
        ],
      },
    }),
    s('permettre', 'verb', {
      definition: 'dire oui, laisser faire',
      definitionPt: 'dizer sim, deixar fazer',
      translationPt: 'permitir', english: 'to allow', topics: ['communication', 'actions'],
      antonym: ['interdire', 'proibir'],
      examples: [
        x('Ce papier ____ de passer la frontière.', 'permet', 'Este papel permite passar a fronteira.'),
        x('Vous ____, madame ?', 'permettez', 'A senhora me permite?'),
        x("Mes parents ne m'ont pas ____ de sortir.", 'permis', 'Meus pais não me deixaram sair.', 'pc'),
      ],
      explanation: {
        lead: '**Permettre** é "permitir". Muda igual a mettre e promettre.',
        blocks: [
          block('A carteira de motorista', 'É a "permissão de dirigir".', [
            ['le **permis** de conduire', 'a carteira de motorista'],
          ]),
          block('Com licença, posso?', 'Antes de pegar uma cadeira.', [
            ['vous **permettez** ?', 'com licença?'],
          ]),
        ],
      },
    }),
    s('longtemps', 'adverb', {
      definition: "pendant beaucoup d'heures ou d'années",
      definitionPt: 'durante muitas horas ou anos',
      translationPt: 'muito tempo', english: 'a long time', topics: ['time'],
      examples: [
        x('Tu attends depuis ____ ?', 'longtemps', 'Faz muito tempo que você está esperando?', 'p', { wrong: ['personne', 'très', 'où'] }),
        x('On a parlé ____ du voyage.', 'longtemps', 'A gente falou da viagem por muito tempo.', 'pc', { wrong: ['personne', 'très', 'où'] }),
        x('Il ne reste jamais ____.', 'longtemps', 'Ele nunca fica muito tempo.', 'p', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Longtemps** é "muito tempo", numa palavra só: long + temps. O "g", o "p" e o "s" são mudos.',
        blocks: [
          block('Há muito tempo', 'Duas frases que valem ouro.', [
            ['il y a **longtemps**', 'há muito tempo'],
            ['depuis **longtemps**', 'faz muito tempo (e continua)'],
          ]),
        ],
      },
    }),
    s('ailleurs', 'adverb', {
      definition: 'dans un autre endroit',
      definitionPt: 'em outro lugar',
      translationPt: 'em outro lugar', english: 'elsewhere', topics: ['places'],
      antonym: ['ici', 'aqui'],
      examples: [
        x("L'hôtel est complet, cherchons ____.", 'ailleurs', 'O hotel está lotado, vamos procurar em outro lugar.', 'i', { wrong: ['personne', 'très', 'rien'] }),
        x('Il rêve de vivre ____.', 'ailleurs', 'Ele sonha em viver em outro lugar.', 'p', { wrong: ['personne', 'très', 'jamais'] }),
        x('Tu as la tête ____ !', 'ailleurs', 'Você está com a cabeça em outro lugar!', 'p', { wrong: ['personne', 'très', 'rien'] }),
      ],
      explanation: {
        lead: '**Ailleurs** é "em outro lugar". Soa "a-iêr", com o "s" mudo.',
        blocks: [
          block('Aliás', 'Com **"d\'"** na frente, muda o assunto da conversa.', [
            ["**d'ailleurs**", 'aliás'],
          ]),
          block('Aqui, lá e em outro lugar', 'Os três lugares.', [
            ['**ici**', 'aqui'],
            ['**là-bas**', 'lá'],
            ['**ailleurs**', 'em outro lugar'],
          ]),
        ],
      },
    }),
    s('pourtant', 'adverb', {
      definition: 'mot pour marquer une surprise ou un contraste',
      definitionPt: 'palavra para marcar uma surpresa ou um contraste',
      translationPt: 'no entanto, e olha que', english: 'yet, however', topics: ['descriptions'],
      examples: [
        x('Il pleut, et ____ il fait chaud.', 'pourtant', 'Está chovendo, e no entanto faz calor.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x("C'est ____ facile !", 'pourtant', 'Mas é fácil!', 'p', { wrong: ['personne', 'où', 'jamais'] }),
        x('Elle est fatiguée, ____ elle sourit.', 'pourtant', 'Ela está cansada, mas mesmo assim sorri.', 'p', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: 'Falso amigo: **pourtant** é "no entanto", e não "portanto".',
        blocks: [
          block('Portanto ou no entanto?', '"Portanto" é donc.', [
            ['**pourtant**', 'no entanto'],
            ['**donc**', 'portanto'],
          ]),
          block('E olha que…', 'Mostra que o resultado surpreende.', [
            ["**pourtant**, j'ai étudié !", 'e olha que eu estudei!'],
          ]),
        ],
      },
    }),
    s('comme', 'conjunction', {
      definition: 'de la même façon que ; aussi, parce que',
      definitionPt: 'da mesma forma que; também, porque',
      translationPt: 'como', english: 'like; as', topics: ['descriptions'],
      examples: [
        x('Il parle ____ un vrai Français.', 'comme', 'Ele fala como um francês de verdade.', 'p', { wrong: ['quand', 'jamais', 'mais'] }),
        x('____ il est tard, on dort ici.', 'Comme', 'Como está tarde, a gente dorme aqui.', 'p', { wrong: ['Ni', 'Jamais', 'Mais'] }),
        x('Elle travaille ____ guide.', 'comme', 'Ela trabalha como guia.', 'p', { wrong: ['quand', 'jamais', 'mais'] }),
      ],
      explanation: {
        lead: '**Comme** é o "como" de comparação e de motivo. O "como?" de pergunta é **comment**.',
        blocks: [
          block('Comme ou comment?', 'O português usa a mesma palavra.', [
            ['**comme** toi', 'como você'],
            ['**comment** ça va ?', 'como vai?'],
          ]),
          block('Assim', 'Junto de "ça".', [
            ['**comme** ça', 'assim'],
            ['**comme** ci, **comme** ça', 'mais ou menos'],
          ]),
        ],
      },
    }),
    s('malgré', 'preposition', {
      definition: 'même avec un problème',
      definitionPt: 'mesmo com um problema',
      translationPt: 'apesar de', english: 'despite', topics: ['descriptions'],
      examples: [
        x('Ils sortent ____ la pluie.', 'malgré', 'Eles saem apesar da chuva.', 'p', { wrong: ['sans', 'sous', 'chez'] }),
        x('Elle sourit ____ sa douleur.', 'malgré', 'Ela sorri apesar da dor.', 'p', { wrong: ['sous', 'chez', 'dans'] }),
        x('On avance ____ tout.', 'malgré', 'A gente avança apesar de tudo.', 'p', { wrong: ['sans', 'chez', 'dans'] }),
      ],
      explanation: {
        lead: '**Malgré** já vem completo: não precisa do "de" do português.',
        blocks: [
          block('Apesar de + coisa', 'Direto, sem "de".', [
            ['**malgré** le froid', 'apesar do frio'],
            ['**malgré** tout', 'apesar de tudo'],
          ]),
        ],
      },
    }),
    s('attention', 'noun', {
      definition: 'action de bien regarder et de bien écouter',
      definitionPt: 'ação de olhar e escutar bem',
      translationPt: 'atenção, cuidado', english: 'attention; care', gender: 'f', topics: ['communication'],
      examples: [
        x('____, la marche est haute !', 'Attention', 'Cuidado, o degrau é alto!'),
        x('Fais ____ à ton sac.', 'attention', 'Tome cuidado com a sua bolsa.', 'i'),
        x("Il écoute avec beaucoup d'____.", 'attention', 'Ele escuta com muita atenção.'),
      ],
      explanation: {
        lead: '**Attention** é "atenção" e, gritada, "cuidado!". O **"-tion"** soa "siõ".',
        blocks: [
          block('Tomar cuidado: faire attention', 'O francês "faz" atenção.', [
            ['fais **attention** !', 'tome cuidado!'],
          ]),
          block('Palavras em "-tion"', 'São as nossas em "-ção", e são femininas.', [
            ['une sta**tion**', 'uma estação'],
            ['une solu**tion**', 'uma solução'],
          ]),
        ],
      },
    }),
    s('frontière', 'noun', {
      definition: 'ligne entre deux pays',
      definitionPt: 'linha entre dois países',
      translationPt: 'fronteira', english: 'border', gender: 'f', topics: ['places', 'transport'],
      examples: [
        x('La ____ est au milieu du pont.', 'frontière', 'A fronteira fica no meio da ponte.'),
        x('On passe la ____ à pied.', 'frontière', 'A gente passa a fronteira a pé.'),
        x('Ce pays a dix ____.', 'frontières', 'Este país tem dez fronteiras.'),
      ],
      explanation: {
        lead: '**Frontière** é "fronteira". O final **"-ière"** é o nosso "-eira".',
        blocks: [
          block('O "-eira" francês', 'Olhe o padrão.', [
            ['front**ière**', 'fronteira'],
            ['prem**ière**', 'primeira'],
            ['dern**ière**', 'última'],
          ]),
          block('Brasil e França são vizinhos', 'A maior fronteira terrestre da França é com o Brasil.', [
            ['la **frontière** entre la France et le Brésil', 'a fronteira entre a França e o Brasil'],
          ]),
        ],
      },
    }),
    s('monde', 'noun', {
      definition: 'la Terre et tous ses pays ; aussi, beaucoup de gens',
      definitionPt: 'a Terra e todos os seus países; também, muita gente',
      translationPt: 'mundo; gente', english: 'world; people', gender: 'm', topics: ['places', 'people'],
      examples: [
        x('Il a fait le tour du ____.', 'monde', 'Ele deu a volta ao mundo.', 'pc'),
        x('Il y a du ____ au bureau de police.', 'monde', 'Tem bastante gente na delegacia.'),
        x('Tout le ____ a son passeport ?', 'monde', 'Todo mundo está com o passaporte?'),
      ],
      explanation: {
        lead: '**Monde** é "mundo" e também "gente".',
        blocks: [
          block('Mundo ou gente?', 'Com **"du"**, é gente.', [
            ['le **monde** entier', 'o mundo inteiro', 'lə mɔ̃d ɑ̃tje'],
            ['il y a du **monde**', 'tem bastante gente'],
          ]),
          block('Todo mundo', 'Igual ao português, e com verbo no singular.', [
            ['tout le **monde** est là', 'todo mundo está aqui'],
          ]),
        ],
      },
    }),
    s('langue', 'noun', {
      definition: "ce qu'on parle, comme le français ; aussi, partie de la bouche",
      definitionPt: 'o que se fala, como o francês; também, parte da boca',
      translationPt: 'língua', english: 'language; tongue', gender: 'f', topics: ['communication', 'health'],
      examples: [
        x('Elle parle quatre ____.', 'langues', 'Ela fala quatro línguas.'),
        x('Le français est une belle ____.', 'langue', 'O francês é uma bela língua.'),
        x('Je me suis brûlé la ____.', 'langue', 'Eu queimei a língua.', 'pc'),
      ],
      explanation: {
        lead: '**Langue** é "língua", a que se fala e a da boca. O "u" só segura o som do "g".',
        blocks: [
          block('Língua materna', 'Ao pé da letra, igual.', [
            ['ma **langue** maternelle', 'minha língua materna'],
          ]),
          block('Desisto!', 'Para pedir a resposta de uma adivinha.', [
            ['je donne ma **langue** au chat', 'desisto, me conte'],
          ]),
        ],
      },
    }),
    s('passeport', 'noun', {
      definition: "petit livre officiel pour voyager à l'étranger",
      definitionPt: 'livrinho oficial para viajar ao exterior',
      translationPt: 'passaporte', english: 'passport', gender: 'm', topics: ['transport'],
      examples: [
        x("Votre ____, s'il vous plaît.", 'passeport', 'Seu passaporte, por favor.'),
        x('Mon ____ est dans la boîte à gants.', 'passeport', 'Meu passaporte está no porta-luvas.'),
        x('Elle regarde les deux ____.', 'passeports', 'Ela olha os dois passaportes.'),
      ],
      explanation: {
        lead: '**Passeport** é "passaporte". Por dentro: passe (passe) + port (porto).',
        blocks: [
          block('Na alfândega', 'As palavras da placa e do guichê.', [
            ['la **douane**', 'a alfândega'],
            ['rien à **déclarer**', 'nada a declarar'],
          ]),
          block('O "t" mudo', 'Soa "pas-pór".', [
            ['mon **passeport**', 'meu passaporte'],
          ]),
        ],
      },
    }),
    s('adresse', 'noun', {
      definition: 'nom de la rue et numéro de la maison',
      definitionPt: 'nome da rua e número da casa',
      translationPt: 'endereço', english: 'address', gender: 'f', topics: ['places', 'home'],
      examples: [
        x('Quelle est votre ____ ?', 'adresse', 'Qual é o seu endereço?'),
        x("Écrivez l'____ ici.", 'adresse', 'Escreva o endereço aqui.', 'i'),
        x("J'ai deux ____ à Cayenne.", 'adresses', 'Eu tenho dois endereços em Caiena.'),
      ],
      explanation: {
        lead: '**Adresse** é "endereço". Um "d" só, ao contrário do inglês.',
        blocks: [
          block('E-mail', 'O arroba se chama "arobase".', [
            ['une **adresse** mail', 'um endereço de e-mail', 'yn adʁɛs mɛl'],
          ]),
          block('O número vem antes da rua', 'No envelope francês, é assim.', [
            ['dix, **rue** du Port', 'rua do Porto, 10', 'dis ʁy dy pɔʁ'],
          ]),
        ],
      },
    }),
    s('minute', 'noun', {
      definition: 'soixante secondes',
      definitionPt: 'sessenta segundos',
      translationPt: 'minuto', english: 'minute', gender: 'f', topics: ['time'],
      examples: [
        x('Une ____, je cherche le papier.', 'minute', 'Um minuto, estou procurando o papel.'),
        x('Le pont ouvre dans cinq ____.', 'minutes', 'A ponte abre em cinco minutos.'),
        x('Chaque ____ compte.', 'minute', 'Cada minuto conta.'),
      ],
      explanation: {
        lead: '**Minute** é "minuto", mas é **feminina**: une minute. O "t" se ouve.',
        blocks: [
          block('Um minutinho', 'Para pedir paciência.', [
            ['une petite **minute**', 'um minutinho'],
          ]),
          block('As horas', 'Os três são femininos.', [
            ['une **heure**', 'uma hora'],
            ['une **minute**', 'um minuto'],
            ['une **seconde**', 'um segundo'],
          ]),
        ],
      },
    }),
    s('milieu', 'noun', {
      definition: 'endroit à égale distance des côtés',
      definitionPt: 'lugar à mesma distância dos lados',
      translationPt: 'meio', english: 'middle', gender: 'm', topics: ['places'],
      antonym: ['bord', 'beirada'],
      examples: [
        x("Il s'arrête au ____ du pont.", 'milieu', 'Ele para no meio da ponte.'),
        x('Le chat dort au ____ du lit.', 'milieu', 'O gato dorme no meio da cama.'),
        x('Macapá est au ____ du monde.', 'milieu', 'Macapá fica no meio do mundo.'),
      ],
      explanation: {
        lead: '**Milieu** é "meio". Por dentro: mi (meio) + lieu (lugar).',
        blocks: [
          block('No meio de', 'Com **"au"** antes e **"de"** depois.', [
            ['**au milieu de** la nuit', 'no meio da noite'],
          ]),
          block('Meio e metade', 'Meio é o ponto; metade é a parte.', [
            ['le **milieu**', 'o meio'],
            ['la **moitié**', 'a metade'],
          ]),
        ],
      },
    }),
    s('moitié', 'noun', {
      definition: 'une des deux parties égales',
      definitionPt: 'uma das duas partes iguais',
      translationPt: 'metade', english: 'half', gender: 'f', topics: ['descriptions'],
      examples: [
        x('Donne-moi la ____ de ton gâteau.', 'moitié', 'Me dê metade do seu bolo.', 'i'),
        x('La ____ du groupe parle anglais.', 'moitié', 'Metade do grupo fala inglês.'),
        x('On a coupé le pain en deux ____.', 'moitiés', 'A gente cortou o pão em duas metades.', 'pc'),
      ],
      explanation: {
        lead: '**Moitié** é "metade". O **"oi"** soa "uá": "muá-tiê".',
        blocks: [
          block('A metade de', 'O francês não dispensa o artigo.', [
            ['**la moitié du** temps', 'metade do tempo'],
          ]),
          block('Meia hora é demi', 'Antes de medidas, usa-se "demi".', [
            ['une **demi**-heure', 'meia hora'],
            ['un **demi**-kilo', 'meio quilo'],
          ]),
        ],
      },
    }),
    s('fin', 'noun', {
      definition: "moment où une chose s'arrête",
      definitionPt: 'momento em que uma coisa para',
      translationPt: 'fim', english: 'end', gender: 'f', topics: ['time'],
      antonym: ['début', 'começo'],
      examples: [
        x("C'est la ____ de la route au Brésil.", 'fin', 'É o fim da estrada no Brasil.'),
        x('Le film a une belle ____.', 'fin', 'O filme tem um belo final.'),
        x("Il lit le livre jusqu'à la ____.", 'fin', 'Ele lê o livro até o fim.'),
      ],
      explanation: {
        lead: '**Fin** é "fim", mas é **feminina**: la fin. Soa igual a **faim** (fome).',
        blocks: [
          block('Fim de semana', 'Na França, usa-se a palavra inglesa.', [
            ['le **week-end**', 'o fim de semana'],
            ['la **fin** du mois', 'o fim do mês'],
          ]),
          block('Enfim', 'Junto, vira advérbio.', [
            ['en**fin** !', 'até que enfim!'],
          ]),
        ],
      },
    }),
    s('début', 'noun', {
      definition: 'moment où une chose commence',
      definitionPt: 'momento em que uma coisa começa',
      translationPt: 'começo', english: 'beginning', gender: 'm', topics: ['time'],
      antonym: ['fin', 'fim'],
      examples: [
        x('Au ____, je ne comprenais rien.', 'début', 'No começo, eu não entendia nada.', 'im'),
        x("C'est seulement le ____ du voyage.", 'début', 'É só o começo da viagem.'),
        x('On arrive au ____ de mai.', 'début', 'A gente chega no começo de maio.'),
      ],
      explanation: {
        lead: '**Début** é "começo". Lembre de "debutante", a que começa. O "t" é mudo.',
        blocks: [
          block('No começo', 'Com **"au"**.', [
            ['**au début**', 'no começo'],
          ]),
          block('Iniciante', 'É o que você era na cidade 1.', [
            ['un **débutant**', 'um iniciante'],
          ]),
        ],
      },
    }),
    s('départ', 'noun', {
      definition: "moment où on s'en va",
      definitionPt: 'momento em que se vai embora',
      translationPt: 'partida, saída', english: 'departure', gender: 'm', topics: ['transport', 'time'],
      antonym: ['arrivée', 'chegada'],
      examples: [
        x('Le ____ est à six heures.', 'départ', 'A partida é às seis.'),
        x('Ils pleurent avant le ____.', 'départ', 'Eles choram antes da partida.'),
        x('Le panneau des ____ est en panne.', 'départs', 'O painel de partidas está quebrado.'),
      ],
      explanation: {
        lead: '**Départ** é a "partida" de uma viagem. O "t" é mudo.',
        blocks: [
          block('No aeroporto', 'Os dois painéis.', [
            ['les **départs**', 'as partidas'],
            ['les **arrivées**', 'as chegadas'],
          ]),
          block('Partida de futebol é match', 'O português mistura; o francês, não.', [
            ['un **match**', 'uma partida (jogo)'],
          ]),
        ],
      },
    }),
    s('retour', 'noun', {
      definition: 'moment où on revient',
      definitionPt: 'momento em que se volta',
      translationPt: 'volta, regresso', english: 'return', gender: 'm', topics: ['transport'],
      antonym: ['aller', 'ida'],
      examples: [
        x('Bon ____ à la maison !', 'retour', 'Boa volta para casa!'),
        x("Je t'appelle à mon ____.", 'retour', 'Eu te ligo na volta.'),
        x('Le ____ est toujours plus rapide.', 'retour', 'A volta é sempre mais rápida.'),
      ],
      explanation: {
        lead: '**Retour** é "volta". Lembre de "retorno", o que se faz na estrada.',
        blocks: [
          block('Ida e volta', 'A ordem é a mesma do português.', [
            ['un aller-**retour**', 'uma ida e volta'],
          ]),
          block('Estar de volta', 'Com **"de"**.', [
            ['je suis **de retour**', 'estou de volta'],
          ]),
        ],
      },
    }),
    s('chance', 'noun', {
      definition: 'bonne fortune',
      definitionPt: 'boa fortuna',
      translationPt: 'sorte', english: 'luck', gender: 'f', topics: ['feelings'],
      antonym: ['malchance', 'azar'],
      examples: [
        x("Bonne ____ pour l'examen !", 'chance', 'Boa sorte na prova!'),
        x('Tu as de la ____, il fait beau.', 'chance', 'Você tem sorte, o tempo está bom.'),
        x("C'est ma dernière ____.", 'chance', 'É a minha última chance.'),
      ],
      explanation: {
        lead: '**Chance** é "sorte". Só às vezes é "chance", no sentido de oportunidade.',
        blocks: [
          block('Ter sorte', 'Com "de la".', [
            ['tu as **de la chance**', 'você tem sorte'],
          ]),
          block('Boa sorte!', 'Feminina: bonne.', [
            ['bonne **chance** !', 'boa sorte!'],
          ]),
        ],
      },
    }),
    s('avenir', 'noun', {
      definition: "temps après aujourd'hui",
      definitionPt: 'tempo depois de hoje',
      translationPt: 'futuro', english: 'future', gender: 'm', topics: ['time'],
      antonym: ['passé', 'passado'],
      examples: [
        x('Elle pense à son ____.', 'avenir', 'Ela pensa no futuro dela.'),
        x("L'____ commence maintenant.", 'avenir', 'O futuro começa agora.'),
        x("Cette ville a de l'____.", 'avenir', 'Esta cidade tem futuro.'),
      ],
      explanation: {
        lead: '**Avenir** é "futuro". Por dentro: à venir, "o que está por vir". O português tem "porvir".',
        blocks: [
          block('Avenir ou futur?', 'Na vida, avenir. Futur é mais o tempo do verbo.', [
            ["l'**avenir** du monde", 'o futuro do mundo'],
            ['le **futur**', 'o futuro (tempo verbal)'],
          ]),
          block('Da próxima vez', 'A expressão quer dizer "daqui para a frente".', [
            ["à l'**avenir**", 'daqui para a frente'],
          ]),
        ],
      },
    }),
    s('souvenir', 'noun', {
      definition: "image du passé dans la tête ; aussi, objet qu'on rapporte d'un voyage",
      definitionPt: 'imagem do passado na cabeça; também, objeto que se traz de uma viagem',
      translationPt: 'lembrança', english: 'memory; souvenir', gender: 'm', topics: ['feelings', 'transport'],
      examples: [
        x("J'ai un bon ____ de Natal.", 'souvenir', 'Tenho uma boa lembrança de Natal.'),
        x('Elle achète un ____ pour sa sœur.', 'souvenir', 'Ela compra uma lembrança para a irmã.'),
        x('Ces photos sont pleines de ____.', 'souvenirs', 'Estas fotos são cheias de lembranças.'),
      ],
      explanation: {
        lead: '**Souvenir** é "lembrança": a da cabeça e a da lojinha.',
        blocks: [
          block('Lembrar-se', 'O verbo é igual, com "se".', [
            ['je me **souviens**', 'eu me lembro'],
          ]),
          block('Guardar uma lembrança', 'O francês também "guarda".', [
            ['garder un bon **souvenir**', 'guardar uma boa lembrança'],
          ]),
        ],
      },
    }),
    s('secret', 'noun', {
      definition: "chose qu'on ne dit à personne",
      definitionPt: 'coisa que não se conta a ninguém',
      translationPt: 'segredo', english: 'secret', gender: 'm', topics: ['communication'],
      examples: [
        x("C'est un ____, ne dis rien !", 'secret', 'É um segredo, não diga nada!'),
        x('Elle garde bien les ____.', 'secrets', 'Ela guarda bem os segredos.'),
        x('Quel est le ____ de ta recette ?', 'secret', 'Qual é o segredo da sua receita?'),
      ],
      explanation: {
        lead: '**Secret** é "segredo". Pode ser também "secreto". O "t" é mudo.',
        blocks: [
          block('Segredo e secreto', 'O adjetivo muda no feminino.', [
            ['un **secret**', 'um segredo'],
            ['une porte **secrète**', 'uma porta secreta'],
          ]),
          block('Guardar segredo', 'Igual ao português.', [
            ['garder un **secret**', 'guardar um segredo'],
          ]),
        ],
      },
    }),
    s('guerre', 'noun', {
      definition: 'combat entre des pays',
      definitionPt: 'combate entre países',
      translationPt: 'guerra', english: 'war', gender: 'f', topics: ['places'],
      antonym: ['paix', 'paz'],
      examples: [
        x('Son grand-père a vécu la ____.', 'guerre', 'O avô dele viveu a guerra.', 'pc'),
        x("Ce fort n'a jamais connu la ____.", 'guerre', 'Este forte nunca conheceu a guerra.', 'pc'),
        x('Les ____ ne servent à rien.', 'guerres', 'As guerras não servem para nada.'),
      ],
      explanation: {
        lead: '**Guerre** é "guerra". O **"u"** não se ouve, só segura o som do "g".',
        blocks: [
          block('O "gu" mudo', 'O mesmo de langue e baguette.', [
            ['la **gu**erre', 'a guerra'],
            ['un **gu**ide', 'um guia'],
          ]),
          block('Guerra mundial', 'A sigla francesa é "14-18" para a primeira.', [
            ['la Première **Guerre** mondiale', 'a Primeira Guerra Mundial'],
          ]),
        ],
      },
    }),
    s('paix', 'noun', {
      definition: 'temps sans combats ; aussi, calme',
      definitionPt: 'tempo sem combates; também, calma',
      translationPt: 'paz', english: 'peace', gender: 'f', topics: ['places', 'feelings'],
      antonym: ['guerre', 'guerra'],
      examples: [
        x('Laisse-moi en ____ !', 'paix', 'Me deixe em paz!', 'i'),
        x('Les deux pays signent la ____.', 'paix', 'Os dois países assinam a paz.'),
        x('Ici, on dort en ____.', 'paix', 'Aqui a gente dorme em paz.'),
      ],
      explanation: {
        lead: '**Paix** é "paz". O "x" é mudo: soa "pé".',
        blocks: [
          block('Três palavras parecidas', 'O som separa pays (pê-í) das outras.', [
            ['la **paix**', 'a paz'],
            ['un **pays**', 'um país'],
            ['je **paie**', 'eu pago'],
          ]),
          block('Me deixe em paz', 'Direto, use com cuidado.', [
            ['fiche-moi la **paix** !', 'me deixe em paz!'],
          ]),
        ],
      },
    }),
    s('réponse', 'noun', {
      definition: "ce qu'on dit après une question",
      definitionPt: 'o que se diz depois de uma pergunta',
      translationPt: 'resposta', english: 'answer', gender: 'f', topics: ['communication'],
      antonym: ['question', 'pergunta'],
      examples: [
        x("J'attends votre ____.", 'réponse', 'Aguardo a sua resposta.'),
        x("C'est la bonne ____ !", 'réponse', 'É a resposta certa!'),
        x('Il a des ____ à tout.', 'réponses', 'Ele tem resposta para tudo.'),
      ],
      explanation: {
        lead: '**Réponse** é "resposta". O verbo é **répondre**.',
        blocks: [
          block('Resposta certa e errada', 'O francês diz "boa" e "má".', [
            ['la bonne **réponse**', 'a resposta certa'],
            ['la mauvaise **réponse**', 'a resposta errada'],
          ]),
        ],
      },
    }),
    s('erreur', 'noun', {
      definition: "chose qui n'est pas juste",
      definitionPt: 'coisa que não está certa',
      translationPt: 'erro', english: 'mistake, error', gender: 'f', topics: ['descriptions', 'communication'],
      examples: [
        x("Il y a une ____ dans l'adresse.", 'erreur', 'Tem um erro no endereço.'),
        x('On apprend avec ses ____.', 'erreurs', 'A gente aprende com os próprios erros.'),
        x("C'est une ____ de ma part.", 'erreur', 'É um erro da minha parte.'),
      ],
      explanation: {
        lead: '**Erreur** é "erro", mas é **feminina**: une erreur.',
        blocks: [
          block('Erro de escrita', 'Na escola, diz-se "faute".', [
            ["une **faute** d'orthographe", 'um erro de ortografia'],
          ]),
          block('Errar é humano', 'O ditado é igual.', [
            ["l'**erreur** est humaine", 'errar é humano', 'lɛʁœʁ ɛt‿ymɛn'],
          ]),
        ],
      },
    }),
    s('exemple', 'noun', {
      definition: 'chose qui montre une idée',
      definitionPt: 'coisa que mostra uma ideia',
      translationPt: 'exemplo', english: 'example', gender: 'm', topics: ['communication'],
      examples: [
        x('Donnez-moi un ____.', 'exemple', 'Dê-me um exemplo.', 'i'),
        x('Par ____, ici on dit « septante » ?', 'exemple', 'Por exemplo, aqui se diz "septante"?'),
        x("Le livre a beaucoup d'____.", 'exemples', 'O livro tem muitos exemplos.'),
      ],
      explanation: {
        lead: '**Exemple** é "exemplo". O **"x"** soa "gz": "egzãpl".',
        blocks: [
          block('Por exemplo', 'A sigla escrita é "p. ex.".', [
            ['par **exemple**', 'por exemplo'],
          ]),
          block('O "x" que soa "gz"', 'Entre vogais, no começo da palavra.', [
            ['un e**x**amen', 'uma prova', 'œ̃n‿ɛɡzamɛ̃'],
            ['un e**x**ercice', 'um exercício', 'œ̃n‿ɛɡzɛʁsis'],
          ]),
        ],
      },
    }),
    s('liberté', 'noun', {
      definition: "droit de faire ce qu'on veut",
      definitionPt: 'direito de fazer o que se quer',
      translationPt: 'liberdade', english: 'freedom', gender: 'f', topics: ['feelings'],
      examples: [
        x('Sur la route, on sent la ____.', 'liberté', 'Na estrada, a gente sente a liberdade.'),
        x("Ce peuple s'est battu pour sa ____.", 'liberté', 'Este povo lutou pela sua liberdade.', 'pc'),
        x("Le vélo, pour lui, c'est la ____.", 'liberté', 'A bicicleta, para ele, é a liberdade.'),
      ],
      explanation: {
        lead: '**Liberté** é "liberdade", a primeira palavra do lema da França.',
        blocks: [
          block('O lema francês', 'Está nas moedas e nas prefeituras.', [
            ['**liberté**, égalité, fraternité', 'liberdade, igualdade, fraternidade'],
          ]),
          block('Palavras em "-té"', 'São as nossas em "-dade", e são femininas.', [
            ['la liber**té**', 'a liberdade'],
            ['la quali**té**', 'a qualidade'],
          ]),
        ],
      },
    }),
    s('étranger', 'adjective', {
      definition: "qui vient d'un autre pays",
      definitionPt: 'que vem de outro país',
      translationPt: 'estrangeiro', english: 'foreign', topics: ['people', 'places'],
      examples: [
        x('Elle parle trois langues ____.', 'étrangères', 'Ela fala três línguas estrangeiras.'),
        x('Il y a un camion ____ au contrôle.', 'étranger', 'Tem um caminhão estrangeiro na fiscalização.'),
        x('Les touristes ____ adorent le fort.', 'étrangers', 'Os turistas estrangeiros adoram o forte.'),
      ],
      explanation: {
        lead: '**Étranger** é "estrangeiro". O "r" é mudo no masculino e se ouve no feminino.',
        blocks: [
          block('No exterior', 'A mesma palavra, com **"à l\'"**.', [
            ["vivre **à l'étranger**", 'morar no exterior'],
          ]),
          block('Masculino e feminino', '"Ê-trã-jê" e "ê-trã-jér".', [
            ['un ami **étranger**', 'um amigo estrangeiro', 'œ̃n‿ami etʁɑ̃ʒe'],
            ['une langue **étrangère**', 'uma língua estrangeira'],
          ]),
        ],
      },
    }),
    s('nécessaire', 'adjective', {
      definition: 'dont on a besoin',
      definitionPt: 'de que se precisa',
      translationPt: 'necessário', english: 'necessary', topics: ['descriptions'],
      antonym: ['inutile', 'inútil'],
      examples: [
        x('Le visa est ____ ?', 'nécessaire', 'O visto é necessário?'),
        x('Vous avez les papiers ____ ?', 'nécessaires', 'O senhor tem os papéis necessários?'),
        x('Le repos est ____ après la route.', 'nécessaire', 'O descanso é necessário depois da estrada.'),
      ],
      explanation: {
        lead: '**Nécessaire** é "necessário". O final **"-aire"** é o nosso "-ário".',
        blocks: [
          block('O "-ário" francês', 'Olhe quantas palavras de graça.', [
            ['nécess**aire**', 'necessário'],
            ['annivers**aire**', 'aniversário'],
          ]),
          block('A nécessaire de viagem', 'A bolsinha é "trousse", na França.', [
            ['une **trousse** de toilette', 'uma nécessaire'],
          ]),
        ],
      },
    }),
    s('intelligent', 'adjective', {
      definition: 'qui comprend vite et bien',
      definitionPt: 'que entende rápido e bem',
      translationPt: 'inteligente', english: 'smart, intelligent', topics: ['descriptions'],
      antonym: ['bête', 'burro'],
      examples: [
        x('Ta fille est très ____.', 'intelligente', 'Sua filha é muito inteligente.'),
        x("C'est une question ____.", 'intelligente', 'É uma pergunta inteligente.'),
        x('Les dauphins sont ____.', 'intelligents', 'Os golfinhos são inteligentes.'),
      ],
      explanation: {
        lead: '**Intelligent** é "inteligente", com dois "l". O **"in"** soa pelo nariz.',
        blocks: [
          block('Masculino e feminino', 'O "t" só aparece no feminino.', [
            ['il est **intelligent**', 'ele é inteligente'],
            ['elle est **intelligente**', 'ela é inteligente'],
          ]),
          block('Esperto', 'Para quem tem malícia, use malin.', [
            ['il est **malin**', 'ele é esperto'],
          ]),
        ],
      },
    }),
    s('inquiet', 'adjective', {
      definition: "qui a peur d'un problème possible",
      definitionPt: 'que tem medo de um possível problema',
      translationPt: 'preocupado', english: 'worried', topics: ['feelings'],
      antonym: ['calme', 'calmo'],
      examples: [
        x('Ma mère est ____ quand je voyage.', 'inquiète', 'Minha mãe fica preocupada quando eu viajo.'),
        x("Tu as l'air ____, ça va ?", 'inquiet', 'Você parece preocupado, tudo bem?'),
        x('Ils sont ____ pour leurs papiers.', 'inquiets', 'Eles estão preocupados com os papéis deles.'),
      ],
      explanation: {
        lead: '**Inquiet** é "preocupado". Não é "inquieto" de criança que não para.',
        blocks: [
          block('Não se preocupe!', 'O verbo da família.', [
            ["ne t'**inquiète** pas !", 'não se preocupe!'],
          ]),
          block('Inquiet e inquiète', 'O acento aparece no feminino.', [
            ['il est inqui**et**', 'ele está preocupado'],
            ['elle est inqui**ète**', 'ela está preocupada'],
          ]),
        ],
      },
    }),
    s('fier', 'adjective', {
      definition: "content de ce qu'on a fait",
      definitionPt: 'contente com o que se fez',
      translationPt: 'orgulhoso', english: 'proud', topics: ['feelings'],
      antonym: ['honteux', 'envergonhado'],
      examples: [
        x('Je suis ____ de toi, ma fille.', 'fière', 'Tenho orgulho de você, minha filha.'),
        x('Ils sont ____ de leur ville.', 'fiers', 'Eles têm orgulho da cidade deles.'),
        x('Il est ____ de parler français.', 'fier', 'Ele tem orgulho de falar francês.'),
      ],
      explanation: {
        lead: '**Fier** é "orgulhoso". Aqui o "r" se ouve, também no masculino.',
        blocks: [
          block('Orgulhoso de: de', '"Ter orgulho" vira "estar orgulhoso".', [
            ['je suis **fier de** moi', 'tenho orgulho de mim'],
          ]),
          block('Fier e fière soam igual', 'Só a escrita muda.', [
            ['un père **fier**', 'um pai orgulhoso'],
            ['une mère **fière**', 'uma mãe orgulhosa'],
          ]),
        ],
      },
    }),
    s('courageux', 'adjective', {
      definition: "qui n'a pas peur du danger",
      definitionPt: 'que não tem medo do perigo',
      translationPt: 'corajoso', english: 'brave', topics: ['feelings', 'descriptions'],
      antonym: ['lâche', 'covarde'],
      examples: [
        x('Le capitaine est très ____.', 'courageux', 'O capitão é muito corajoso.'),
        x('Cette femme ____ voyage seule.', 'courageuse', 'Esta mulher corajosa viaja sozinha.'),
        x("Soyez ____, c'est presque fini.", 'courageux', 'Sejam corajosos, está quase acabando.', 'i'),
      ],
      explanation: {
        lead: '**Courageux** é "corajoso". Vem de **courage** (coragem).',
        blocks: [
          block('Coragem!', 'Sozinha, a palavra é "força!".', [
            ['bon **courage** !', 'força!'],
          ]),
          block('O "-oso" mais uma vez', 'Masculino e feminino.', [
            ['courag**eux**', 'corajoso'],
            ['courag**euse**', 'corajosa'],
          ]),
        ],
      },
    }),
    s('occupé', 'adjective', {
      definition: 'qui a beaucoup de choses à faire ; aussi, déjà pris',
      definitionPt: 'que tem muitas coisas para fazer; também, já tomado',
      translationPt: 'ocupado', english: 'busy; taken', topics: ['work', 'descriptions'],
      antonym: ['libre', 'livre'],
      examples: [
        x('Je suis ____, rappelle plus tard.', 'occupée', 'Estou ocupada, ligue mais tarde.'),
        x('Cette place est ____ ?', 'occupée', 'Este lugar está ocupado?'),
        x('Les agents sont tous ____.', 'occupés', 'Os agentes estão todos ocupados.'),
      ],
      explanation: {
        lead: '**Occupé** é "ocupado": a pessoa, o lugar, o banheiro e o telefone.',
        blocks: [
          block('Ocupado ou livre', 'As duas palavras da porta do banheiro.', [
            ['**occupé**', 'ocupado'],
            ['**libre**', 'livre'],
          ]),
          block('Eu cuido disso', 'O verbo com "se" muda o sentido.', [
            ["je m'en **occupe**", 'eu cuido disso', 'ʒə mɑ̃n‿ɔkyp'],
          ]),
        ],
      },
    }),
    s('curieux', 'adjective', {
      definition: 'qui veut tout savoir ; aussi, bizarre',
      definitionPt: 'que quer saber tudo; também, esquisito',
      translationPt: 'curioso', english: 'curious', topics: ['feelings', 'descriptions'],
      examples: [
        x('Les enfants sont ____ de tout.', 'curieux', 'As crianças têm curiosidade por tudo.'),
        x("C'est une histoire ____.", 'curieuse', 'É uma história curiosa.'),
        x('Mon voisin est trop ____ !', 'curieux', 'Meu vizinho é curioso demais!'),
      ],
      explanation: {
        lead: '**Curieux** é "curioso": quem quer saber e também o que é estranho.',
        blocks: [
          block('Curieux e curieuse', 'O mesmo padrão de heureux.', [
            ['un enfant **curieux**', 'uma criança curiosa'],
            ['une question **curieuse**', 'uma pergunta curiosa'],
          ]),
          block('A curiosidade', 'A palavra termina em "-té".', [
            ['la **curiosité**', 'a curiosidade'],
          ]),
        ],
      },
    }),
    s('pareil', 'adjective', {
      definition: 'qui est la même chose, sans différence',
      definitionPt: 'que é a mesma coisa, sem diferença',
      translationPt: 'igual', english: 'the same', topics: ['descriptions'],
      antonym: ['différent', 'diferente'],
      examples: [
        x('Les deux côtés du pont sont ____.', 'pareils', 'Os dois lados da ponte são iguais.'),
        x('Tes deux chemises sont ____.', 'pareilles', 'Suas duas camisas são iguais.'),
        x("Pour moi, c'est ____.", 'pareil', 'Para mim, dá no mesmo.'),
      ],
      explanation: {
        lead: '**Pareil** é "igual". Lembre de "parelho". O **"eil"** soa como o "ei" de "peixe".',
        blocks: [
          block('Dá no mesmo', 'Resposta para quem não tem preferência.', [
            ["c'est **pareil**", 'dá no mesmo'],
          ]),
          block('Eu também', 'Na mesa, para pedir a mesma coisa.', [
            ['**pareil** pour moi', 'o mesmo para mim'],
          ]),
        ],
      },
    }),
    s('juste', 'adjective', {
      definition: 'qui est correct ou honnête',
      definitionPt: 'que é correto ou honesto',
      translationPt: 'justo, certo', english: 'fair; correct', topics: ['descriptions'],
      antonym: ['faux', 'errado'],
      examples: [
        x('Votre réponse est ____.', 'juste', 'Sua resposta está certa.'),
        x("Ce n'est pas ____ !", 'juste', 'Não é justo!'),
        x('Les règles sont ____ pour tous.', 'justes', 'As regras são justas para todos.'),
      ],
      explanation: {
        lead: '**Juste** é "justo" ou "certo". Na conversa, também quer dizer "só".',
        blocks: [
          block('Só, apenas', 'Antes de verbo ou de número, vira "só".', [
            ['**juste** une minute', 'só um minuto'],
          ]),
          block('Certo e errado', 'O par das correções.', [
            ["c'est **juste**", 'está certo'],
            ["c'est **faux**", 'está errado'],
          ]),
        ],
      },
    }),
  ],
}
