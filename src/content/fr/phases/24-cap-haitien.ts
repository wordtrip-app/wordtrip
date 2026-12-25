import type { Phase } from '../../types.ts'
import { block, frenchPhrase, frenchSense, x } from '../helpers.ts'

// City 24: Cap-Haïtien. The Citadelle Laferrière: battles and freedom, kings and heroes, and the
// words to tell the history of a people.

const s = frenchSense('A2')
const p = frenchPhrase('A2')

export const phase24: Phase = {
  id: 'fr:a2:12',
  number: 24,
  cefr: 'A2',
  city: 'Cap-Haïtien',
  region: 'Haiti',
  arrival: 'No alto da montanha, uma fortaleza com canhões que nunca precisaram atirar. Em Cap-Haïtien termina o trecho das ilhas: aqui você conta, em francês, a história de quem lutou para ser livre.',
  senses: [
    s('se battre', 'verb', {
      definition: 'donner des coups pour gagner',
      definitionPt: 'dar golpes para ganhar',
      translationPt: 'lutar, brigar', english: 'to fight', topics: ['actions'],
      examples: [
        x('Ils se sont ____ pour la liberté.', 'battus', 'Eles lutaram pela liberdade.', 'pc'),
        x('Arrêtez de vous ____ !', 'battre', 'Parem de brigar!', 'inf'),
        x('Elle se ____ contre la maladie.', 'bat', 'Ela luta contra a doença.'),
      ],
      explanation: {
        lead: '**Se battre** é "lutar". Sem o "se", battre é "bater" ou "vencer".',
        blocks: [
          block('Lutar por, contra', 'Como em português.', [
            ['se **battre pour** ses droits', 'lutar pelos seus direitos'],
          ]),
        ],
      },
    }),
    s('vaincre', 'verb', {
      definition: 'gagner contre un ennemi',
      definitionPt: 'ganhar de um inimigo',
      translationPt: 'vencer', english: 'to defeat', topics: ['actions'],
      antonym: ['perdre', 'perder'],
      examples: [
        x('Ils ont ____ la plus grande armée du monde.', 'vaincu', 'Eles venceram o maior exército do mundo.', 'pc'),
        x('Il faut ____ sa peur.', 'vaincre', 'É preciso vencer o medo.', 'inf'),
        x('Nous ____ !', 'vaincrons', 'Nós venceremos!', 'f'),
      ],
      explanation: {
        lead: '**Vaincre** é "vencer", solene. No dia a dia, use **gagner** ou **battre**.',
        blocks: [
          block('Vencido', 'O particípio aparece muito.', [
            ['les **vaincus**', 'os vencidos'],
            ['je suis con**vaincu**', 'estou convencido'],
          ]),
        ],
      },
    }),
    s('résister', 'verb', {
      definition: 'ne pas céder à une force',
      definitionPt: 'não ceder a uma força',
      translationPt: 'resistir', english: 'to resist', topics: ['actions'],
      antonym: ['céder', 'ceder'],
      examples: [
        x('Ces murs ont ____ deux siècles.', 'résisté', 'Estes muros resistiram dois séculos.', 'pc'),
        x('Je ne peux pas ____ au chocolat.', 'résister', 'Eu não consigo resistir ao chocolate.', 'inf'),
        x('Le peuple ____ en silence.', 'résistait', 'O povo resistia em silêncio.', 'im'),
      ],
      explanation: {
        lead: '**Résister** é "resistir". O primeiro "s" soa "z"; o segundo, "s".',
        blocks: [
          block('Resistir a: à', 'Igual ao português.', [
            ['**résister à** la tentation', 'resistir à tentação'],
          ]),
        ],
      },
    }),
    s('diriger', 'verb', {
      definition: 'être le chef ; aussi, montrer la direction',
      definitionPt: 'ser o chefe; também, mostrar a direção',
      translationPt: 'dirigir (empresa), comandar', english: 'to lead, to run', topics: ['actions', 'work'],
      examples: [
        x('Elle ____ une école.', 'dirige', 'Ela dirige uma escola.'),
        x('Il ____ une armée de vingt mille hommes.', 'dirigeait', 'Ele comandava um exército de vinte mil homens.', 'im'),
        x('Qui a ____ les travaux ?', 'dirigé', 'Quem comandou as obras?', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: **diriger** é "comandar". Dirigir um carro é **conduire**.',
        blocks: [
          block('Dirigir o quê?', 'Empresa ou carro.', [
            ['**diriger** une entreprise', 'dirigir uma empresa'],
            ['**conduire** une voiture', 'dirigir um carro'],
          ]),
        ],
      },
    }),
    s('obéir', 'verb', {
      definition: "faire ce qu'on nous demande",
      definitionPt: 'fazer o que nos pedem',
      translationPt: 'obedecer', english: 'to obey', topics: ['actions'],
      antonym: ['désobéir', 'desobedecer'],
      examples: [
        x('Les soldats ____ au général.', 'obéissent', 'Os soldados obedecem ao general.'),
        x("Mon chien n'____ jamais.", 'obéit', 'Meu cachorro nunca obedece.'),
        x("Ils ont refusé d'____.", 'obéir', 'Eles se recusaram a obedecer.', 'inf'),
      ],
      explanation: {
        lead: '**Obéir** é "obedecer". Segue finir: nous obéissons.',
        blocks: [
          block('Obedecer a: à', 'Sempre com **"à"**.', [
            ['**obéir à** la loi', 'obedecer à lei'],
          ]),
        ],
      },
    }),
    s('souhaiter', 'verb', {
      definition: "vouloir une bonne chose pour quelqu'un",
      definitionPt: 'querer uma coisa boa para alguém',
      translationPt: 'desejar', english: 'to wish', topics: ['communication', 'feelings'],
      examples: [
        x('Je te ____ bonne chance !', 'souhaite', 'Eu te desejo boa sorte!'),
        x('Nous vous ____ la bienvenue.', 'souhaitons', 'Nós lhes damos as boas-vindas.'),
        x("Il m'a ____ un bon voyage.", 'souhaité', 'Ele me desejou boa viagem.', 'pc'),
      ],
      explanation: {
        lead: '**Souhaiter** é "desejar" algo bom. O "h" separa: "su-é-tê".',
        blocks: [
          block('Votos prontos', 'É só trocar o final.', [
            ['je vous **souhaite** une bonne année', 'desejo um feliz ano novo', 'ʒə vu swɛt yn bɔn‿ane'],
          ]),
        ],
      },
    }),
    s('transformer', 'verb', {
      definition: 'changer la forme de quelque chose',
      definitionPt: 'mudar a forma de alguma coisa',
      translationPt: 'transformar', english: 'to transform', topics: ['actions'],
      examples: [
        x('La révolution a ____ le pays.', 'transformé', 'A revolução transformou o país.', 'pc'),
        x('On ____ la canne en rhum.', 'transforme', 'A cana é transformada em rum.'),
        x('Ce voyage me ____.', 'transforme', 'Esta viagem está me transformando.'),
      ],
      explanation: {
        lead: '**Transformer** é "transformar". O **"an"** é nasal e o "s" se ouve.',
        blocks: [
          block('Transformar em: en', 'Sem artigo depois.', [
            ['**transformer en** musée', 'transformar em museu'],
          ]),
        ],
      },
    }),
    s('appartenir', 'verb', {
      definition: "être à quelqu'un",
      definitionPt: 'ser de alguém',
      translationPt: 'pertencer', english: 'to belong', topics: ['actions'],
      examples: [
        x('Cette île ____ à tous.', 'appartient', 'Esta ilha pertence a todos.'),
        x('Le palais ____ au roi.', 'appartenait', 'O palácio pertencia ao rei.', 'im'),
        x("Ces clés ne m'____ pas.", 'appartiennent', 'Estas chaves não me pertencem.'),
      ],
      explanation: {
        lead: '**Appartenir** é "pertencer". Muda igual a tenir.',
        blocks: [
          block('Mais simples', 'Na conversa, use être à.', [
            ["c'est **à moi**", 'é meu', 'sɛt‿a mwa'],
            ["ça m'**appartient**", 'isso me pertence'],
          ]),
        ],
      },
    }),
    s('représenter', 'verb', {
      definition: "être l'image de quelque chose",
      definitionPt: 'ser a imagem de alguma coisa',
      translationPt: 'representar', english: 'to represent', topics: ['actions'],
      examples: [
        x('Le drapeau ____ le peuple.', 'représente', 'A bandeira representa o povo.'),
        x('Ces statues ____ des héros.', 'représentent', 'Estas estátuas representam heróis.'),
        x('Elle a ____ son pays aux Jeux.', 'représenté', 'Ela representou o país nos Jogos.', 'pc'),
      ],
      explanation: {
        lead: '**Représenter** é "representar". O "s" do meio soa "z".',
        blocks: [
          block('O representante', 'A pessoa.', [
            ['un **représentant**', 'um representante'],
          ]),
        ],
      },
    }),
    s('oser', 'verb', {
      definition: 'avoir le courage de',
      definitionPt: 'ter a coragem de',
      translationPt: 'ousar, ter coragem de', english: 'to dare', topics: ['actions'],
      examples: [
        x("Personne n'____ parler.", 'osait', 'Ninguém ousava falar.', 'im'),
        x('____ dire ce que tu penses !', 'Ose', 'Ouse dizer o que você pensa!', 'i'),
        x("Je n'ai pas ____ entrer.", 'osé', 'Eu não tive coragem de entrar.', 'pc'),
      ],
      explanation: {
        lead: '**Oser** é "ousar", mas é bem mais usado: vale para qualquer timidez.',
        blocks: [
          block('Ousar fazer', 'O verbo seguinte vem direto.', [
            ["je n'**ose** pas demander", 'tenho vergonha de perguntar'],
          ]),
        ],
      },
    }),
    s('mériter', 'verb', {
      definition: 'recevoir une chose juste, après un effort par exemple',
      definitionPt: 'receber uma coisa justa, depois de um esforço, por exemplo',
      translationPt: 'merecer', english: 'to deserve', topics: ['actions'],
      examples: [
        x('Tu ____ une pause.', 'mérites', 'Você merece uma pausa.'),
        x('Ils ont ____ leur victoire.', 'mérité', 'Eles mereceram a vitória.', 'pc'),
        x('Ce site ____ une visite.', 'mérite', 'Este lugar merece uma visita.'),
      ],
      explanation: {
        lead: '**Mériter** é "merecer". Lembre do "mérito".',
        blocks: [
          block('Bem merecido', 'O elogio a quem se esforçou.', [
            ['bien **mérité** !', 'bem merecido!'],
          ]),
        ],
      },
    }),
    s('prouver', 'verb', {
      definition: "montrer qu'une chose est vraie",
      definitionPt: 'mostrar que uma coisa é verdadeira',
      translationPt: 'provar', english: 'to prove', topics: ['communication'],
      examples: [
        x('Les lettres le ____.', 'prouvent', 'As cartas provam isso.'),
        x('Tu peux le ____ ?', 'prouver', 'Você pode provar?', 'inf'),
        x('Elle a ____ son courage.', 'prouvé', 'Ela provou a sua coragem.', 'pc'),
      ],
      explanation: {
        lead: '**Prouver** é "provar" um fato. Provar comida é **goûter**; roupa, **essayer**.',
        blocks: [
          block('Provar: três verbos', 'O português usa um.', [
            ['**prouver** un fait', 'provar um fato'],
            ['**goûter** un plat', 'provar um prato'],
            ['**essayer** une robe', 'provar um vestido'],
          ]),
        ],
      },
    }),
    s('terminer', 'verb', {
      definition: "arriver à la fin d'une chose",
      definitionPt: 'chegar ao fim de uma coisa',
      translationPt: 'terminar', english: 'to finish', topics: ['actions'],
      synonyms: { finir: 'terminar' }, antonym: ['commencer', 'começar'],
      examples: [
        x('Ils ont ____ la citadelle en 1820.', 'terminé', 'Eles terminaram a fortaleza em 1820.', 'pc'),
        x('Je ____ mon livre ce soir.', 'termine', 'Eu termino o meu livro hoje à noite.'),
        x('La visite se ____ à midi.', 'termine', 'A visita termina ao meio-dia.'),
      ],
      explanation: {
        lead: '**Terminer** é "terminar", igual a **finir**, um pouco mais formal.',
        blocks: [
          block('Terminar sozinho: se', 'Para coisas que acabam.', [
            ['le film se **termine** bien', 'o filme termina bem'],
          ]),
        ],
      },
    }),
    s('reconnaître', 'verb', {
      definition: "savoir qui c'est, parce qu'on l'a déjà vu",
      definitionPt: 'saber quem é, porque já se viu antes',
      translationPt: 'reconhecer', english: 'to recognize', topics: ['actions'],
      examples: [
        x('Tu me ____ ?', 'reconnais', 'Você está me reconhecendo?'),
        x("Je ne l'ai pas ____ sans barbe.", 'reconnu', 'Eu não o reconheci sem barba.', 'pc'),
        x('La France a ____ le pays en 1825.', 'reconnu', 'A França reconheceu o país em 1825.', 'pc'),
      ],
      explanation: {
        lead: '**Reconnaître** é "reconhecer": connaître de novo.',
        blocks: [
          block('Obrigado mesmo', 'O adjetivo é "grato".', [
            ['je suis **reconnaissant**', 'eu sou grato'],
          ]),
        ],
      },
    }),
    s('désormais', 'adverb', {
      definition: 'à partir de maintenant',
      definitionPt: 'a partir de agora',
      translationPt: 'de agora em diante', english: 'from now on', topics: ['time'],
      antonym: ['autrefois', 'antigamente'],
      examples: [
        x('____, ils étaient libres.', 'Désormais', 'A partir de então, eles eram livres.', 'im', { wrong: ['Personne', 'Très', 'Où'] }),
        x('Je parle ____ français.', 'désormais', 'Agora eu já falo francês.', 'p', { wrong: ['personne', 'où', 'très'] }),
        x('Le fort est ____ un musée.', 'désormais', 'O forte agora é um museu.', 'p', { wrong: ['personne', 'où', 'jamais'] }),
      ],
      explanation: {
        lead: '**Désormais** é "de agora em diante". Na conversa, use **maintenant**.',
        blocks: [
          block('Antes e depois', 'O par que conta uma mudança.', [
            ['**autrefois**, une prison', 'antigamente, uma prisão'],
            ['**désormais**, un musée', 'agora, um museu'],
          ]),
        ],
      },
    }),
    s('puisque', 'conjunction', {
      definition: "mot pour donner une raison que l'autre connaît déjà",
      definitionPt: 'palavra para dar uma razão que o outro já conhece',
      translationPt: 'já que', english: 'since', topics: ['communication'],
      examples: [
        x('____ tu es là, aide-moi.', 'Puisque', 'Já que você está aqui, me ajude.', 'i', { wrong: ['Avant', 'Pourquoi', 'Comment'] }),
        x('Je reste, ____ vous insistez.', 'puisque', 'Eu fico, já que o senhor insiste.', 'p', { wrong: ['avant', 'pourquoi', 'comment'] }),
        x('On part, ____ tout est fermé.', 'puisque', 'A gente vai embora, já que está tudo fechado.', 'p', { wrong: ['avant', 'pourquoi', 'comment'] }),
      ],
      explanation: {
        lead: '**Puisque** é "já que". A razão é conhecida dos dois.',
        blocks: [
          block('Parce que ou puisque?', 'Um informa; o outro lembra.', [
            ['je pars **parce que** je suis fatigué', 'vou embora porque estou cansado'],
            ['**puisque** tu es fatigué, pars', 'já que você está cansado, vá embora'],
          ]),
        ],
      },
    }),
    s('château', 'noun', {
      definition: "grande maison ancienne d'un roi ou d'un noble",
      definitionPt: 'grande casa antiga de um rei ou de um nobre',
      translationPt: 'castelo', english: 'castle', gender: 'm', topics: ['places'],
      examples: [
        x('Ce ____ a deux cents ans.', 'château', 'Este castelo tem duzentos anos.'),
        x('Les enfants font un ____ de sable.', 'château', 'As crianças fazem um castelo de areia.'),
        x('On visite les ____ de la Loire.', 'châteaux', 'A gente visita os castelos do Loire.'),
      ],
      explanation: {
        lead: '**Château** é "castelo". O **"â"** esconde o "s" de "castelo".',
        blocks: [
          block('"Cas-" vira "châ-"', 'Troque e compare.', [
            ['un **châ**teau', 'um **cas**telo'],
            ['une **châ**taigne', 'uma **cas**tanha'],
          ]),
        ],
      },
    }),
    s('palais', 'noun', {
      definition: "très grande et belle maison d'un roi ou d'un président",
      definitionPt: 'casa muito grande e bonita de um rei ou de um presidente',
      translationPt: 'palácio', english: 'palace', gender: 'm', topics: ['places'],
      examples: [
        x('Le ____ de Sans-Souci est en ruine.', 'palais', 'O palácio de Sans-Souci está em ruínas.'),
        x('Le président vit au ____.', 'palais', 'O presidente mora no palácio.'),
        x('Les ____ du roi étaient immenses.', 'palais', 'Os palácios do rei eram imensos.', 'im'),
      ],
      explanation: {
        lead: '**Palais** é "palácio". É também o "céu da boca", o paladar!',
        blocks: [
          block('Palácio famoso', 'Onde mora o presidente da França.', [
            ["le **palais** de l'Élysée", 'o palácio do Eliseu'],
          ]),
        ],
      },
    }),
    s('empereur', 'noun', {
      definition: 'homme qui dirige un empire',
      definitionPt: 'homem que governa um império',
      translationPt: 'imperador', english: 'emperor', gender: 'm', topics: ['people'],
      examples: [
        x('Dessalines est devenu ____.', 'empereur', 'Dessalines se tornou imperador.', 'pc'),
        x("L'____ portait une cape rouge.", 'empereur', 'O imperador usava uma capa vermelha.', 'im'),
        x('Les ____ aiment les statues.', 'empereurs', 'Os imperadores gostam de estátuas.'),
      ],
      explanation: {
        lead: '**Empereur** é "imperador". Imperatriz é **impératrice**.',
        blocks: [
          block('Império', 'O território.', [
            ['un **empire**', 'um império', 'œ̃n‿ɑ̃piʁ'],
          ]),
        ],
      },
    }),
    s('prince', 'noun', {
      definition: 'fils du roi',
      definitionPt: 'filho do rei',
      translationPt: 'príncipe', english: 'prince', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ vivait dans ce palais.', 'prince', 'O príncipe vivia neste palácio.', 'im'),
        x('Elle attend le ____ charmant.', 'prince', 'Ela espera o príncipe encantado.'),
        x("Les ____ apprenaient l'anglais.", 'princes', 'Os príncipes aprendiam inglês.', 'im'),
      ],
      explanation: {
        lead: '**Prince** é "príncipe". O **"in"** é nasal: "prãs".',
        blocks: [
          block('O Pequeno Príncipe', 'O livro francês mais traduzido.', [
            ['Le Petit **Prince**', 'O Pequeno Príncipe'],
          ]),
        ],
      },
    }),
    s('princesse', 'noun', {
      definition: 'fille du roi',
      definitionPt: 'filha do rei',
      translationPt: 'princesa', english: 'princess', gender: 'f', topics: ['people'],
      examples: [
        x("La ____ s'est échappée.", 'princesse', 'A princesa escapou.', 'pc'),
        x('Ma fille se déguise en ____.', 'princesse', 'Minha filha se fantasia de princesa.'),
        x('Les ____ savaient se battre.', 'princesses', 'As princesas sabiam lutar.', 'im'),
      ],
      explanation: {
        lead: '**Princesse** é "princesa". Com dois "s", o som é "ss", e não "z".',
        blocks: [
          block('"-esse" é o "-esa"', 'Outros títulos do castelo.', [
            ['une princ**esse**', 'uma princesa'],
            ['une duch**esse**', 'uma duquesa'],
          ]),
        ],
      },
    }),
    s('ennemi', 'noun', {
      definition: 'personne contre qui on se bat',
      definitionPt: 'pessoa contra quem se luta',
      translationPt: 'inimigo', english: 'enemy', gender: 'm', topics: ['people'],
      antonym: ['ami', 'amigo'],
      examples: [
        x("L'____ n'est jamais venu.", 'ennemi', 'O inimigo nunca veio.', 'pc'),
        x('Ils ont chassé leurs ____.', 'ennemis', 'Eles expulsaram os inimigos.', 'pc'),
        x('Le sucre est mon ____.', 'ennemi', 'O açúcar é meu inimigo.'),
      ],
      explanation: {
        lead: '**Ennemi** é "inimigo". Aqui o "en" soa "é": "é-ne-mi".',
        blocks: [
          block('Amigo e inimigo', 'Dentro dele mora ami, meio escondido.', [
            ['un **ami**', 'um amigo', 'œ̃n‿ami'],
            ['un **ennemi**', 'um inimigo', 'œ̃n‿ɛnmi'],
          ]),
        ],
      },
    }),
    s('armée', 'noun', {
      definition: "ensemble des soldats d'un pays",
      definitionPt: 'conjunto dos soldados de um país',
      translationPt: 'exército', english: 'army', gender: 'f', topics: ['work'],
      examples: [
        x("L'____ de Napoléon a perdu.", 'armée', 'O exército de Napoleão perdeu.', 'pc'),
        x("Son frère est dans l'____.", 'armée', 'O irmão dele está no exército.'),
        x('Deux ____ se battaient ici.', 'armées', 'Dois exércitos lutavam aqui.', 'im'),
      ],
      explanation: {
        lead: '**Armée** é "exército", feminina: a "armada", cheia de armas.',
        blocks: [
          block('Terra, mar e ar', 'As três forças.', [
            ["l'**armée** de terre", 'o exército'],
            ['la **marine**', 'a marinha'],
            ["l'**armée** de l'air", 'a força aérea'],
          ]),
        ],
      },
    }),
    s('bataille', 'noun', {
      definition: 'combat entre deux groupes de soldats',
      definitionPt: 'combate entre dois grupos de soldados',
      translationPt: 'batalha', english: 'battle', gender: 'f', topics: ['work'],
      examples: [
        x('La dernière ____ a eu lieu en 1803.', 'bataille', 'A última batalha aconteceu em 1803.', 'pc'),
        x("On fait une ____ d'eau !", 'bataille', 'Vamos fazer uma guerra de água!'),
        x('Il a gagné trois ____.', 'batailles', 'Ele ganhou três batalhas.', 'pc'),
      ],
      explanation: {
        lead: '**Bataille** é "batalha". O nosso "-alha" vira **"-aille"**.',
        blocks: [
          block('"-alha" e "-aille"', 'O par funciona sempre.', [
            ['une bat**aille**', 'uma batalha'],
            ['la p**aille**', 'a palha'],
          ]),
        ],
      },
    }),
    s('victoire', 'noun', {
      definition: 'quand on gagne',
      definitionPt: 'quando se ganha',
      translationPt: 'vitória', english: 'victory', gender: 'f', topics: ['sports'],
      antonym: ['défaite', 'derrota'],
      examples: [
        x("C'est une grande ____ !", 'victoire', 'É uma grande vitória!'),
        x('La ____ a coûté cher.', 'victoire', 'A vitória custou caro.', 'pc'),
        x('Ses ____ sont connues.', 'victoires', 'As vitórias dele são conhecidas.'),
      ],
      explanation: {
        lead: '**Victoire** é "vitória". O nosso "-ória" vira **"-oire"**.',
        blocks: [
          block('"-ória" e "-oire"', 'Três para levar.', [
            ['vict**oire**', 'vitória'],
            ['hist**oire**', 'história'],
            ['mém**oire**', 'memória'],
          ]),
        ],
      },
    }),
    s('révolution', 'noun', {
      definition: 'grand changement fait par le peuple, souvent avec violence',
      definitionPt: 'grande mudança feita pelo povo, muitas vezes com violência',
      translationPt: 'revolução', english: 'revolution', gender: 'f', topics: ['people'],
      examples: [
        x('La ____ a commencé en 1791.', 'révolution', 'A revolução começou em 1791.', 'pc'),
        x('Ce téléphone est une ____.', 'révolution', 'Este telefone é uma revolução.'),
        x("Les ____ changent l'histoire.", 'révolutions', 'As revoluções mudam a história.'),
      ],
      explanation: {
        lead: '**Révolution** é "revolução". A de Paris foi em 1789; a do Haiti, em 1791.',
        blocks: [
          block('Datas na conversa', 'O 14 de julho lembra a Bastilha.', [
            ['le quatorze **juillet**', 'o 14 de julho'],
          ]),
        ],
      },
    }),
    s('indépendance', 'noun', {
      definition: "liberté d'un pays ou d'une personne",
      definitionPt: 'liberdade de um país ou de uma pessoa',
      translationPt: 'independência', english: 'independence', gender: 'f', topics: ['people'],
      examples: [
        x('Le pays fête son ____.', 'indépendance', 'O país comemora a independência.'),
        x("L'____ date de 1804.", 'indépendance', 'A independência é de 1804.'),
        x('Elle tient à son ____.', 'indépendance', 'Ela faz questão da sua independência.'),
      ],
      explanation: {
        lead: '**Indépendance** é "independência". Escreve-se com **"-ance"**, com "a".',
        blocks: [
          block('Três sons nasais', '"ã-dê-pã-dãs": fale devagar.', [
            ["l'**indépendance** d'Haïti", 'a independência do Haiti'],
          ]),
        ],
      },
    }),
    s('esclave', 'noun', {
      definition: 'personne sans liberté, forcée de travailler',
      definitionPt: 'pessoa sem liberdade, forçada a trabalhar',
      translationPt: 'escravo, pessoa escravizada', english: 'slave', gender: 'm', topics: ['people'],
      examples: [
        x('Les ____ ont pris les armes.', 'esclaves', 'Os escravizados pegaram em armas.', 'pc'),
        x('Son ancêtre était ____.', 'esclave', 'O antepassado dele era escravizado.', 'im'),
        x("Tu n'es pas son ____ !", 'esclave', 'Você não é escravo dele!'),
      ],
      explanation: {
        lead: '**Esclave** é "escravo". O francês trocou o "r" por "l".',
        blocks: [
          block('Escravidão', 'A Guadalupe, a Martinica e a Guiana só a aboliram de vez em 1848.', [
            ["l'**esclavage**", 'a escravidão'],
          ]),
        ],
      },
    }),
    s('chef', 'noun', {
      definition: 'personne qui commande',
      definitionPt: 'pessoa que manda',
      translationPt: 'chefe, líder', english: 'chief, leader', gender: 'm', topics: ['work', 'people'],
      examples: [
        x('Toussaint était un grand ____.', 'chef', 'Toussaint era um grande líder.', 'im'),
        x('Le ____ veut vous voir.', 'chef', 'O chefe quer ver o senhor.'),
        x("Les ____ ne sont pas d'accord.", 'chefs', 'Os chefes não estão de acordo.'),
      ],
      explanation: {
        lead: '**Chef** é "chefe", de qualquer coisa. Na cozinha, é o chef que você conhece.',
        blocks: [
          block('Obra-prima', 'O "f" some nesta palavra.', [
            ["un **chef**-d'œuvre", 'uma obra-prima', 'œ̃ ʃɛdœvʁ'],
          ]),
        ],
      },
    }),
    s('peuple', 'noun', {
      definition: "ensemble des gens d'un pays",
      definitionPt: 'conjunto das pessoas de um país',
      translationPt: 'povo', english: 'people', gender: 'm', topics: ['people'],
      examples: [
        x('Le ____ a choisi la liberté.', 'peuple', 'O povo escolheu a liberdade.', 'pc'),
        x("C'est la voix du ____.", 'peuple', 'É a voz do povo.'),
        x("Plusieurs ____ vivaient sur l'île.", 'peuples', 'Vários povos viviam na ilha.', 'im'),
      ],
      explanation: {
        lead: '**Peuple** é "povo" de um país. "Muita gente" é **beaucoup de gens**.',
        blocks: [
          block('Povo, gente, pessoas', 'Cada um no seu lugar.', [
            ['le **peuple** haïtien', 'o povo haitiano', 'lə pœpl aisjɛ̃'],
            ['les **gens**', 'as pessoas'],
          ]),
        ],
      },
    }),
    s('autorité', 'noun', {
      definition: 'pouvoir de commander',
      definitionPt: 'poder de mandar',
      translationPt: 'autoridade', english: 'authority', gender: 'f', topics: ['work'],
      examples: [
        x("Il a de l'____ sur ses hommes.", 'autorité', 'Ele tem autoridade sobre os seus homens.'),
        x('Les ____ ferment la route.', 'autorités', 'As autoridades fecham a estrada.'),
        x('Elle parle avec ____.', 'autorité', 'Ela fala com autoridade.'),
      ],
      explanation: {
        lead: '**Autorité** é "autoridade". O **"au"** soa "ô".',
        blocks: [
          block('"-dade" vira "-té"', 'A regra de sempre.', [
            ['autori**té**', 'autoridade'],
            ['socié**té**', 'sociedade'],
          ]),
        ],
      },
    }),
    s('gloire', 'noun', {
      definition: 'honneur connu de tous',
      definitionPt: 'honra conhecida por todos',
      translationPt: 'glória', english: 'glory', gender: 'f', topics: ['people'],
      examples: [
        x('Il ne cherchait pas la ____.', 'gloire', 'Ele não buscava a glória.', 'im'),
        x('Ce fort rappelle la ____ du roi.', 'gloire', 'Este forte lembra a glória do rei.'),
        x('La ____ ne dure pas.', 'gloire', 'A glória não dura.'),
      ],
      explanation: {
        lead: '**Gloire** é "glória". Mais um "-ória" que vira **"-oire"**.',
        blocks: [
          block('No hino', 'A Marselhesa canta o "dia de glória".', [
            ['le jour de **gloire** est arrivé', 'o dia de glória chegou', 'lə ʒuʁ də ɡlwaʁ ɛt‿aʁive'],
          ]),
        ],
      },
    }),
    s('courage', 'noun', {
      definition: 'force pour affronter la peur',
      definitionPt: 'força para enfrentar o medo',
      translationPt: 'coragem', english: 'courage', gender: 'm', topics: ['feelings'],
      antonym: ['peur', 'medo'],
      examples: [
        x('Il faut du ____ pour monter là-haut.', 'courage', 'É preciso coragem para subir lá.'),
        x("Bon ____ pour l'examen !", 'courage', 'Boa sorte na prova!'),
        x("Je n'ai pas eu le ____ de lui dire.", 'courage', 'Eu não tive coragem de contar para ele.', 'pc'),
      ],
      explanation: {
        lead: '**Courage** é "coragem", masculino. Bon courage deseja força a quem vai suar.',
        blocks: [
          block('Boa sorte: qual?', 'Depende do que decide: sorte ou esforço.', [
            ['**bonne chance** !', 'boa sorte! (depende da sorte)'],
            ['**bon courage** !', 'força! (depende de você)'],
          ]),
        ],
      },
    }),
    s('espoir', 'noun', {
      definition: 'sentiment que tout ira bien',
      definitionPt: 'sentimento de que tudo vai dar certo',
      translationPt: 'esperança', english: 'hope', gender: 'm', topics: ['feelings'],
      antonym: ['désespoir', 'desespero'],
      examples: [
        x('Il ne perd jamais ____.', 'espoir', 'Ele nunca perde a esperança.'),
        x('Il reste un ____.', 'espoir', 'Resta uma esperança.'),
        x('Tous nos ____ sont là.', 'espoirs', 'Todas as nossas esperanças estão aí.'),
      ],
      explanation: {
        lead: '**Espoir** é "esperança", masculino. Vem de espérer, e não de "esperar o ônibus".',
        blocks: [
          block('Esperar ou esperar?', 'O francês separa os dois.', [
            ["j'**espère**", 'eu espero (tenho esperança)'],
            ["j'**attends**", 'eu espero (fico parado)'],
          ]),
        ],
      },
    }),
    s('héros', 'noun', {
      definition: "personne très courageuse, qu'on admire",
      definitionPt: 'pessoa muito corajosa, que se admira',
      translationPt: 'herói', english: 'hero', gender: 'm', topics: ['people'],
      antonym: ['lâche', 'covarde'],
      examples: [
        x('Les ____ ont leur statue.', 'héros', 'Os heróis têm a sua estátua.'),
        x('Tu es mon ____ !', 'héros', 'Você é o meu herói!'),
        x('Le ____ du livre meurt à la fin.', 'héros', 'O herói do livro morre no final.'),
      ],
      explanation: {
        lead: '**Héros** é "herói". Não faça a ligação: les héros, "lê ê-rô", com pausa.',
        blocks: [
          block('Por que a pausa?', 'Com ligação, soaria como "les zéros" (os zeros).', [
            ['les **héros**', 'os heróis', 'le eʁo'],
            ['les **zéros**', 'os zeros', 'le zeʁo'],
          ]),
          block('Heroína', 'No feminino, o "h" volta a ser mudo de vez.', [
            ['une **héroïne**', 'uma heroína', 'yn eʁɔin'],
          ]),
        ],
      },
    }),
    s('symbole', 'noun', {
      definition: 'image qui représente une idée',
      definitionPt: 'imagem que representa uma ideia',
      translationPt: 'símbolo', english: 'symbol', gender: 'm', topics: ['communication'],
      examples: [
        x('La citadelle est un ____ de liberté.', 'symbole', 'A fortaleza é um símbolo de liberdade.'),
        x('Que veut dire ce ____ ?', 'symbole', 'O que quer dizer este símbolo?'),
        x('Ces ____ sont africains.', 'symboles', 'Estes símbolos são africanos.'),
      ],
      explanation: {
        lead: '**Symbole** é "símbolo". O **"ym"** é nasal: "sã-ból".',
        blocks: [
          block('Nasal com "y"', 'Raro, mas existe.', [
            ['s**ym**bole', 'símbolo'],
            ['s**ym**pa', 'simpático'],
          ]),
        ],
      },
    }),
    s('tour', 'noun', {
      definition: 'haut bâtiment étroit',
      definitionPt: 'prédio alto e estreito',
      translationPt: 'torre', english: 'tower', gender: 'f', topics: ['places'],
      examples: [
        x('La ____ domine la vallée.', 'tour', 'A torre domina o vale.'),
        x('De la ____, on voit la mer.', 'tour', 'Da torre, vê-se o mar.'),
        x('Le fort a quatre ____.', 'tours', 'O forte tem quatro torres.'),
      ],
      explanation: {
        lead: '**La tour** é "a torre". **Le tour**, masculino, é "a volta".',
        blocks: [
          block('Uma palavra, dois artigos', 'Os dois são famosos na França.', [
            ['**la** tour Eiffel', 'a Torre Eiffel', 'la tuʁ ɛfɛl'],
            ['**le** Tour de France', 'a Volta da França'],
          ]),
          block('A sua vez', 'Também é masculino.', [
            ["c'est mon **tour**", 'é a minha vez'],
          ]),
        ],
      },
    }),
    s('étape', 'noun', {
      definition: "partie d'un voyage ou d'un projet",
      definitionPt: 'parte de uma viagem ou de um projeto',
      translationPt: 'etapa', english: 'step, stage', gender: 'f', topics: ['transport', 'work'],
      examples: [
        x("C'est la dernière ____ des îles.", 'étape', 'É a última etapa das ilhas.'),
        x('Chaque ____ du voyage est différente.', 'étape', 'Cada etapa da viagem é diferente.'),
        x('Le projet a trois ____.', 'étapes', 'O projeto tem três etapas.'),
      ],
      explanation: {
        lead: '**Étape** é "etapa". No Tour de France, é o trecho de um dia.',
        blocks: [
          block('Sem pular', 'Conselho de professor.', [
            ['sauter une **étape**', 'pular uma etapa', 'sote yn etap'],
          ]),
        ],
      },
    }),
    s('navire', 'noun', {
      definition: 'très grand bateau',
      definitionPt: 'barco muito grande',
      translationPt: 'navio', english: 'ship', gender: 'm', topics: ['transport'],
      examples: [
        x('Le ____ part pour Saint-Pierre.', 'navire', 'O navio parte para Saint-Pierre.'),
        x('Des ____ attendaient dans la baie.', 'navires', 'Navios esperavam na baía.', 'im'),
        x('Le capitaine quitte le ____ en dernier.', 'navire', 'O capitão deixa o navio por último.'),
      ],
      explanation: {
        lead: '**Navire** é "navio". Barco de qualquer tamanho é **bateau**.',
        blocks: [
          block('Do menor ao maior', 'Escolha pelo tamanho.', [
            ['une **barque**', 'um barquinho'],
            ['un **bateau**', 'um barco'],
            ['un **navire**', 'um navio'],
          ]),
        ],
      },
    }),
    s('projet', 'noun', {
      definition: "ce qu'on veut faire plus tard",
      definitionPt: 'o que se quer fazer mais tarde',
      translationPt: 'projeto, plano', english: 'project, plan', gender: 'm', topics: ['work'],
      examples: [
        x("Tu as des ____ pour l'été ?", 'projets', 'Você tem planos para o verão?'),
        x('Ce ____ a pris quinze ans.', 'projet', 'Este projeto levou quinze anos.', 'pc'),
        x('Notre ____ avance bien.', 'projet', 'Nosso projeto avança bem.'),
      ],
      explanation: {
        lead: '**Projet** é "projeto" e também "plano" para o fim de semana.',
        blocks: [
          block('Planos', 'O francês prefere projets a plans.', [
            ['des **projets** de vacances', 'planos de férias'],
          ]),
        ],
      },
    }),
    s('dieu', 'noun', {
      definition: 'être supérieur, dans une religion',
      definitionPt: 'ser superior, numa religião',
      translationPt: 'deus', english: 'god', gender: 'm', topics: ['people'],
      examples: [
        x('Mon ____, quelle vue !', 'Dieu', 'Meu Deus, que vista!'),
        x('Elle croit en ____.', 'Dieu', 'Ela acredita em Deus.'),
        x('Les ____ du vaudou ont chacun un symbole.', 'dieux', 'Os deuses do vodu têm cada um o seu símbolo.'),
      ],
      explanation: {
        lead: '**Dieu** é "deus". Soa "diö", com os lábios em "o".',
        blocks: [
          block('Exclamações', 'Os franceses usam muito, crentes ou não.', [
            ['mon **Dieu** !', 'meu Deus!'],
            ['**Dieu** merci !', 'graças a Deus!'],
          ]),
        ],
      },
    }),
    s('président', 'noun', {
      definition: "chef élu d'un pays",
      definitionPt: 'chefe eleito de um país',
      translationPt: 'presidente', english: 'president', gender: 'm', topics: ['people', 'work'],
      examples: [
        x('Le ____ parle à vingt heures.', 'président', 'O presidente fala às oito da noite.'),
        x('Elle a rencontré deux ____.', 'présidents', 'Ela conheceu dois presidentes.', 'pc'),
        x('Le ____ du club est mon voisin.', 'président', 'O presidente do clube é meu vizinho.'),
      ],
      explanation: {
        lead: '**Président** é "presidente". O fim soa "ã" e o "s" soa "z".',
        blocks: [
          block('O mandato', 'Na França, dura cinco anos e tem nome próprio.', [
            ['un **quinquennat**', 'um mandato de cinco anos', 'œ̃ kɛ̃kena'],
          ]),
        ],
      },
    }),
    s('royaume', 'noun', {
      definition: 'pays qui a un roi',
      definitionPt: 'país que tem um rei',
      translationPt: 'reino', english: 'kingdom', gender: 'm', topics: ['places'],
      examples: [
        x('Le nord était un ____.', 'royaume', 'O norte era um reino.', 'im'),
        x('Il voulait un ____ fort.', 'royaume', 'Ele queria um reino forte.', 'im'),
        x('Ces deux ____ étaient ennemis.', 'royaumes', 'Estes dois reinos eram inimigos.', 'im'),
      ],
      explanation: {
        lead: '**Royaume** é "reino". Vem de **roi**, com "y".',
        blocks: [
          block('O Reino Unido', 'O nome do país.', [
            ['le **Royaume**-Uni', 'o Reino Unido', 'lə ʁwajomyni'],
          ]),
        ],
      },
    }),
    s('royal', 'adjective', {
      definition: 'du roi ou de la reine',
      definitionPt: 'do rei ou da rainha',
      translationPt: 'real (da realeza)', english: 'royal', topics: ['descriptions', 'people'],
      examples: [
        x('La famille ____ vivait ici.', 'royale', 'A família real vivia aqui.', 'im'),
        x('Le palais ____ a brûlé.', 'royal', 'O palácio real pegou fogo.', 'pc'),
        x('On nous a servi un repas ____ !', 'royal', 'Serviram uma refeição de rei para nós!', 'pc'),
      ],
      explanation: {
        lead: '**Royal** é "real" de rei. "Real" de verdade é **réel**.',
        blocks: [
          block('Duas realidades', 'O português usa uma palavra só.', [
            ['la famille **royale**', 'a família real'],
            ['un fait **réel**', 'um fato real'],
          ]),
        ],
      },
    }),
    s('historique', 'adjective', {
      definition: "important pour l'histoire",
      definitionPt: 'importante para a história',
      translationPt: 'histórico', english: 'historic, historical', topics: ['descriptions'],
      examples: [
        x("C'est un lieu ____.", 'historique', 'É um lugar histórico.'),
        x('Nous vivons un moment ____.', 'historique', 'Vivemos um momento histórico.'),
        x('Les quartiers ____ sont protégés.', 'historiques', 'Os bairros históricos são protegidos.'),
      ],
      explanation: {
        lead: '**Historique** é "histórico". O "h" é mudo e se liga ao que vem antes.',
        blocks: [
          block('O histórico', 'Também é a lista do navegador.', [
            ["l'**historique**", 'o histórico (de navegação)'],
          ]),
        ],
      },
    }),
    s('égal', 'adjective', {
      definition: 'qui a la même valeur ou la même quantité',
      definitionPt: 'que tem o mesmo valor ou a mesma quantidade',
      translationPt: 'igual', english: 'equal', topics: ['descriptions'],
      antonym: ['différent', 'diferente'],
      examples: [
        x('Tous les hommes naissent ____.', 'égaux', 'Todos os homens nascem iguais.'),
        x('Un plus un est ____ à deux.', 'égal', 'Um mais um é igual a dois.'),
        x('Coupez deux parts ____.', 'égales', 'Cortem duas partes iguais.', 'i'),
      ],
      explanation: {
        lead: '**Égal** é "igual". O plural masculino é **égaux**.',
        blocks: [
          block('Para mim, tanto faz', 'Uma expressão muito comum.', [
            ["ça m'est **égal**", 'para mim, tanto faz', 'sa mɛt‿eɡal'],
          ]),
          block('O lema da França', 'Igualdade está no meio.', [
            ['liberté, **égalité**, fraternité', 'liberdade, igualdade, fraternidade'],
          ]),
        ],
      },
    }),
    s('national', 'adjective', {
      definition: 'de tout le pays',
      definitionPt: 'do país inteiro',
      translationPt: 'nacional', english: 'national', topics: ['people', 'descriptions'],
      examples: [
        x("C'est la fête ____.", 'nationale', 'É a festa nacional.'),
        x("L'équipe ____ joue ce soir.", 'nationale', 'A seleção nacional joga hoje à noite.'),
        x('Le musée ____ est gratuit.', 'national', 'O museu nacional é gratuito.'),
      ],
      explanation: {
        lead: '**National** é "nacional". O **"-tio-"** soa "ssio": "na-ssio-nal".',
        blocks: [
          block('Plural', 'Masculino em "-aux", feminino em "-ales".', [
            ['des parcs nation**aux**', 'parques nacionais'],
            ['des routes nation**ales**', 'estradas nacionais'],
          ]),
        ],
      },
    }),
    s('brave', 'adjective', {
      definition: 'courageux ; avant le nom, simple et bon',
      definitionPt: 'corajoso; antes do nome, simples e bom',
      translationPt: 'corajoso, valente', english: 'brave', topics: ['descriptions'],
      antonym: ['lâche', 'covarde'],
      examples: [
        x('Les soldats étaient ____.', 'braves', 'Os soldados eram corajosos.', 'im'),
        x("C'est un ____ homme.", 'brave', 'É um bom homem.'),
        x('Elle a été très ____ chez le dentiste.', 'brave', 'Ela foi muito corajosa no dentista.', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: **brave** é "corajoso", e não "bravo" de irritado.',
        blocks: [
          block('Bravo de raiva', 'Aí é outra palavra.', [
            ['il est **brave**', 'ele é corajoso'],
            ['il est **fâché**', 'ele está bravo'],
          ]),
          block('Antes ou depois do nome', 'O lugar muda o sentido.', [
            ['un **brave** homme', 'um bom homem'],
            ['un homme **brave**', 'um homem corajoso', 'œ̃n‿ɔm bʁav'],
          ]),
        ],
      },
    }),
    s('indépendant', 'adjective', {
      definition: "libre, qui n'a pas besoin des autres",
      definitionPt: 'livre, que não precisa dos outros',
      translationPt: 'independente', english: 'independent', topics: ['descriptions'],
      antonym: ['dépendant', 'dependente'],
      examples: [
        x('Haïti est ____ depuis 1804.', 'indépendant', 'O Haiti é independente desde 1804.'),
        x('Ma fille est très ____.', 'indépendante', 'Minha filha é muito independente.'),
        x('Il travaille comme ____.', 'indépendant', 'Ele trabalha como autônomo.'),
      ],
      explanation: {
        lead: '**Indépendant** é "independente". No trabalho, é "autônomo".',
        blocks: [
          block('Autônomo', 'O jeito falado vem do inglês.', [
            ['travailler en **freelance**', 'trabalhar como freelancer', 'tʁavaje ɑ̃ fʁilɑ̃s'],
          ]),
        ],
      },
    }),
    s('inconnu', 'adjective', {
      definition: 'que personne ne connaît',
      definitionPt: 'que ninguém conhece',
      translationPt: 'desconhecido', english: 'unknown', topics: ['descriptions'],
      antonym: ['célèbre', 'famoso'],
      examples: [
        x('Un soldat ____ repose ici.', 'inconnu', 'Um soldado desconhecido descansa aqui.'),
        x("J'ai un appel d'un numéro ____.", 'inconnu', 'Tenho uma chamada de um número desconhecido.'),
        x("C'est une histoire ____ en France.", 'inconnue', 'É uma história desconhecida na França.'),
      ],
      explanation: {
        lead: '**Inconnu** é "desconhecido": o "in-" nasal mais connu.',
        blocks: [
          block('Um desconhecido', 'Também é substantivo.', [
            ['ne parle pas aux **inconnus**', 'não fale com desconhecidos', 'nə paʁl pa oz‿ɛ̃kɔny'],
          ]),
        ],
      },
    }),
  ],
  phrases: [
    p('On y va !', {
      definition: 'pour dire à tout le monde de partir',
      definitionPt: 'para chamar todo mundo para sair',
      translationPt: 'vamos!', english: "Let's go!", topics: ['greetings', 'actions'],
      example: { text: 'Tout le monde est prêt ? On y ____ !', answer: 'va', wrong: ['vient', 'sort', 'fait'], pt: 'Todo mundo pronto? Vamos!' },
      explanation: {
        lead: 'O **y** é "lá": "a gente vai lá". Em pergunta, vira "vamos?".',
        blocks: [
          block('Vamos!', 'Duas formas, o mesmo empurrão.', [
            ['on y **va** ?', 'vamos?', 'ɔ̃n‿i va'],
            ['**allons**-y !', 'vamos!', 'alɔ̃z‿i'],
          ]),
        ],
      },
    }),
    p('Ça vaut le coup !', {
      definition: "pour recommander une chose qui mérite l'effort",
      definitionPt: 'para recomendar algo que compensa o esforço',
      translationPt: 'vale a pena!', english: "It's worth it!", topics: ['communication'],
      example: { text: 'La montée est dure, mais ça ____ le coup !', answer: 'vaut', wrong: ['veut', 'fait', 'donne'], pt: 'A subida é dura, mas vale a pena!' },
      explanation: {
        lead: 'Ao pé da letra, "vale o golpe". Mais falado que **ça vaut la peine**.',
        blocks: [
          block('Vale a pena fazer: de', 'Com o verbo depois.', [
            ["ça **vaut** le coup d'y aller", 'vale a pena ir', 'sa vo lə ku di ale'],
          ]),
        ],
      },
    }),
    p('Tu as raison.', {
      definition: "pour dire qu'une personne ne se trompe pas",
      definitionPt: 'para dizer que a pessoa não está enganada',
      translationPt: 'você tem razão.', english: "You're right.", topics: ['communication'],
      example: { text: 'Il faut partir tôt, tu as ____.', answer: 'raison', wrong: ['envie', 'besoin', 'chaud'], pt: 'É preciso sair cedo, você tem razão.' },
      explanation: {
        lead: 'Igual ao português: **ter** razão. O contrário é **avoir tort**.',
        blocks: [
          block('Certo e errado', 'Os dois com avoir.', [
            ['tu as **raison**', 'você tem razão'],
            ['tu as **tort**', 'você está errado'],
          ]),
        ],
      },
    }),
    p('Bon voyage !', {
      definition: "pour quelqu'un qui part loin",
      definitionPt: 'para alguém que vai para longe',
      translationPt: 'boa viagem!', english: 'Have a good trip!', topics: ['greetings', 'transport'],
      example: { text: 'Le navire part à midi. Bon ____ !', answer: 'voyage', wrong: ['mariage', 'visage', 'passage'], pt: 'O navio parte ao meio-dia. Boa viagem!' },
      explanation: {
        lead: '**Voyage** é masculino, por isso **bon**, e não bonne.',
        blocks: [
          block('Bon ou bonne?', 'Olhe o gênero do que vem depois.', [
            ['**bon** voyage !', 'boa viagem!'],
            ['**bonne** route !', 'boa estrada!'],
          ]),
        ],
      },
    }),
    p('À la prochaine !', {
      definition: 'pour dire au revoir sans fixer de date',
      definitionPt: 'para se despedir sem marcar data',
      translationPt: 'até a próxima!', english: 'See you next time!', topics: ['greetings'],
      example: { text: 'Merci pour tout. À la ____ !', answer: 'prochaine', wrong: ['dernière', 'suivante', 'nouvelle'], pt: 'Obrigado por tudo. Até a próxima!' },
      explanation: {
        lead: 'Falta uma palavra no fim, **fois** (vez): "até a próxima vez".',
        blocks: [
          block('Despedidas', 'Da mais próxima à mais distante.', [
            ["à tout à l'**heure** !", 'até já!', 'a tut‿a lœʁ'],
            ['à **demain** !', 'até amanhã!'],
            ['à la **prochaine** !', 'até a próxima!'],
          ]),
        ],
      },
    }),
  ],
}
