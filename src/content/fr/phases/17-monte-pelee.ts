import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 17: Mount Pelée. The volcano that destroyed Saint-Pierre: danger, warnings and rescue, what
// one fears and what one avoids.

const s = frenchSense('A2')

export const phase17: Phase = {
  id: 'fr:a2:05',
  number: 17,
  cefr: 'A2',
  city: 'Monte Pelée',
  region: 'Martinica',
  arrival: 'O vulcão parece dormir, mas a cidade ao pé dele ainda guarda as ruínas de uma manhã de 1902. Na Monte Pelée você aprende a avisar do perigo, pedir socorro e contar por que tudo aconteceu.',
  senses: [
    s('exploser', 'verb', {
      definition: "se casser d'un coup avec un grand bruit",
      definitionPt: 'quebrar-se de repente com um grande barulho',
      translationPt: 'explodir', english: 'to explode', topics: ['actions'],
      examples: [
        x('Le volcan a ____ un matin de mai.', 'explosé', 'O vulcão explodiu numa manhã de maio.', 'pc'),
        x('Elle va ____ de colère !', 'exploser', 'Ela vai explodir de raiva!', 'inf'),
        x('Les bouteilles ____ une à une.', 'explosaient', 'As garrafas explodiam uma a uma.', 'im'),
      ],
      explanation: {
        lead: '**Exploser** é "explodir". O **"s"** entre vogais soa "z".',
        blocks: [
          block('Explodir de', 'De raiva ou de rir, com **"de"**.', [
            ['**exploser de** rire', 'cair na gargalhada'],
          ]),
        ],
      },
    }),
    s('détruire', 'verb', {
      definition: 'casser complètement',
      definitionPt: 'quebrar completamente',
      translationPt: 'destruir', english: 'to destroy', topics: ['actions'],
      antonym: ['construire', 'construir'],
      examples: [
        x('Le feu a ____ la ville.', 'détruit', 'O fogo destruiu a cidade.', 'pc'),
        x('Les vagues ____ la route.', 'détruisent', 'As ondas destroem a estrada.'),
        x("La jalousie ____ l'amitié.", 'détruit', 'O ciúme destrói a amizade.'),
      ],
      explanation: {
        lead: '**Détruire** é "destruir". O "des-" virou **"dé-"**, e muda igual a construire.',
        blocks: [
          block('Fazer e desfazer', 'Os dois verbos andam juntos.', [
            ['**construire**', 'construir'],
            ['**détruire**', 'destruir'],
          ]),
        ],
      },
    }),
    s('brûler', 'verb', {
      definition: 'abîmer par le feu ; aussi, être très chaud',
      definitionPt: 'estragar pelo fogo; também, estar muito quente',
      translationPt: 'queimar', english: 'to burn', topics: ['actions'],
      examples: [
        x("Attention, l'eau ____ !", 'brûle', 'Cuidado, a água está queimando!'),
        x('Je me suis ____ la main.', 'brûlé', 'Eu queimei a mão.', 'pc'),
        x('Les maisons ____ dans la nuit.', 'brûlaient', 'As casas ardiam na noite.', 'im'),
      ],
      explanation: {
        lead: '**Brûler** é "queimar". Lembre da crème brûlée, o "creme queimado".',
        blocks: [
          block('Eu me queimei', 'O corpo leva artigo, e não "minha".', [
            ['je me suis **brûlé** la langue', 'queimei a língua'],
          ]),
          block('Furar o sinal', 'O francês "queima" o sinal vermelho.', [
            ['**brûler** un feu rouge', 'furar um sinal vermelho'],
          ]),
        ],
      },
    }),
    s('prévenir', 'verb', {
      definition: 'informer avant ; aussi, éviter un problème',
      definitionPt: 'informar antes; também, evitar um problema',
      translationPt: 'avisar; prevenir', english: 'to warn; to prevent', topics: ['communication'],
      examples: [
        x('____-moi si tu es en retard.', 'Préviens', 'Me avise se você for se atrasar.', 'i'),
        x('On les avait ____ du danger.', 'prévenus', 'Tinham avisado a eles do perigo.', 'pc'),
        x('Je ____ toujours mes parents.', 'préviens', 'Eu sempre aviso os meus pais.'),
      ],
      explanation: {
        lead: '**Prévenir** é, quase sempre, "avisar". Muda igual a venir.',
        blocks: [
          block('Avisar', '"Aviser" existe, mas é raro na conversa.', [
            ['tu as **prévenu** Paul ?', 'você avisou o Paul?'],
          ]),
          block('Melhor prevenir', 'O ditado é parecido.', [
            ['mieux vaut **prévenir** que guérir', 'é melhor prevenir que remediar'],
          ]),
        ],
      },
    }),
    s('sauver', 'verb', {
      definition: "sortir quelqu'un d'un grand danger",
      definitionPt: 'tirar alguém de um grande perigo',
      translationPt: 'salvar', english: 'to save, to rescue', topics: ['actions'],
      examples: [
        x("Une cellule de prison l'a ____.", 'sauvé', 'Uma cela de prisão o salvou.', 'pc'),
        x("Vous m'avez ____ la vie !", 'sauvé', 'O senhor salvou a minha vida!', 'pc'),
        x('Les médecins ____ des gens chaque jour.', 'sauvent', 'Os médicos salvam pessoas todo dia.'),
      ],
      explanation: {
        lead: '**Sauver** é "salvar" uma pessoa. O "al" virou **"au"**.',
        blocks: [
          block('Salvar um arquivo', 'No computador, o verbo é outro.', [
            ['**sauver** un ami', 'salvar um amigo'],
            ['**enregistrer** un fichier', 'salvar um arquivo'],
          ]),
          block('Tenho que ir!', 'Com "me", quer dizer sair correndo.', [
            ['je me **sauve** !', 'fui!'],
          ]),
        ],
      },
    }),
    s('protéger', 'verb', {
      definition: "garder à l'abri du danger",
      definitionPt: 'manter longe do perigo',
      translationPt: 'proteger', english: 'to protect', topics: ['actions'],
      examples: [
        x('Ce toit nous ____ de la pluie.', 'protège', 'Este telhado nos protege da chuva.'),
        x('____ vos yeux !', 'Protégez', 'Protejam os olhos!', 'i'),
        x("Les murs l'ont ____.", 'protégé', 'As paredes o protegeram.', 'pc'),
      ],
      explanation: {
        lead: '**Protéger** é "proteger". O segundo acento muda: je protège, vous protégez.',
        blocks: [
          block('Proteger de: de ou contre', 'Os dois funcionam.', [
            ['**protéger du** soleil', 'proteger do sol'],
            ['**protéger contre** le froid', 'proteger contra o frio'],
          ]),
        ],
      },
    }),
    s('trembler', 'verb', {
      definition: "bouger très vite, de peur, de froid ou à cause d'un volcan",
      definitionPt: 'mexer-se muito rápido, de medo, de frio ou por causa de um vulcão',
      translationPt: 'tremer', english: 'to shake, to tremble', topics: ['actions'],
      examples: [
        x('La terre ____ ici.', 'tremble', 'A terra treme aqui.'),
        x('Il ____ de froid.', 'tremblait', 'Ele tremia de frio.', 'im'),
        x("Mes mains ____ avant l'examen.", 'tremblent', 'Minhas mãos tremem antes da prova.'),
      ],
      explanation: {
        lead: '**Trembler** é "tremer". O **"em"** é nasal: "trã-blê".',
        blocks: [
          block('Terremoto', 'Ao pé da letra, "tremor de terra".', [
            ['un **tremblement** de terre', 'um terremoto'],
          ]),
        ],
      },
    }),
    s('menacer', 'verb', {
      definition: "dire à quelqu'un qu'on va lui faire du mal ; aussi, être un danger",
      definitionPt: 'dizer a alguém que vai lhe fazer mal; também, ser um perigo',
      translationPt: 'ameaçar', english: 'to threaten', topics: ['communication'],
      examples: [
        x("Le volcan ____ toute l'île.", 'menace', 'O vulcão ameaça a ilha toda.'),
        x("Il m'a ____ avec un bâton.", 'menacé', 'Ele me ameaçou com um pau.', 'pc'),
        x('Ne me ____ pas !', 'menacez', 'Não me ameace!', 'i'),
      ],
      explanation: {
        lead: '**Menacer** é "ameaçar", sem o "a" do começo.',
        blocks: [
          block('A ameaça', 'Ameaçada também pode ser uma espécie.', [
            ['une **menace**', 'uma ameaça'],
            ['une espèce **menacée**', 'uma espécie ameaçada'],
          ]),
        ],
      },
    }),
    s('craindre', 'verb', {
      definition: 'avoir peur de',
      definitionPt: 'ter medo de',
      translationPt: 'temer', english: 'to fear', topics: ['feelings'],
      examples: [
        x('Je ____ le pire.', 'crains', 'Eu temo o pior.'),
        x('Les habitants ____ la montagne.', 'craignaient', 'Os moradores temiam a montanha.', 'im'),
        x("Ne ____ rien, c'est solide.", 'craignez', 'Não tema nada, é firme.', 'i'),
      ],
      explanation: {
        lead: '**Craindre** é "temer", mais escrito. Na conversa, diga **avoir peur de**.',
        blocks: [
          block('O "d" some', 'Como em éteindre.', [
            ['je crai**ns**', 'eu temo'],
            ['nous crai**gn**ons', 'nós tememos'],
          ]),
          block('Que ruim!', 'Na gíria, "ça craint" reclama de uma situação.', [
            ['ça **craint** !', 'que droga!'],
          ]),
        ],
      },
    }),
    s('éviter', 'verb', {
      definition: "faire en sorte qu'une chose n'arrive pas ; aussi, passer loin de",
      definitionPt: 'fazer com que uma coisa não aconteça; também, passar longe de',
      translationPt: 'evitar', english: 'to avoid', topics: ['actions'],
      examples: [
        x("____ la plage aujourd'hui.", 'Évitez', 'Evitem a praia hoje.', 'i'),
        x("On a ____ l'accident.", 'évité', 'A gente evitou o acidente.', 'pc'),
        x('Il ____ son ancien patron.', 'évite', 'Ele evita o antigo chefe.'),
      ],
      explanation: {
        lead: '**Éviter** é "evitar". Troque o "e" por **"é"** e pronto.',
        blocks: [
          block('Evitar fazer: de', 'Antes do verbo, entra **"de"**.', [
            ['**évite de** courir', 'evite correr'],
          ]),
        ],
      },
    }),
    s('risquer', 'verb', {
      definition: 'se mettre en danger ; aussi, pouvoir arriver',
      definitionPt: 'pôr-se em perigo; também, poder acontecer',
      translationPt: 'arriscar; correr o risco', english: 'to risk', topics: ['actions'],
      examples: [
        x('Il a ____ sa vie pour un chien.', 'risqué', 'Ele arriscou a vida por um cachorro.', 'pc'),
        x('Tu ____ de tomber !', 'risques', 'Você pode cair!'),
        x('Nous ne ____ rien ici.', 'risquons', 'Nós não corremos perigo aqui.'),
      ],
      explanation: {
        lead: '**Risquer** é "arriscar". Com **"de"**, avisa: "pode acontecer".',
        blocks: [
          block('Pode acontecer', 'Não é coragem, é probabilidade.', [
            ['il **risque de** pleuvoir', 'pode ser que chova'],
          ]),
          block('Riscar é outro verbo', 'Falso amigo: riscar uma palavra é barrer.', [
            ['**barrer** un mot', 'riscar uma palavra'],
          ]),
        ],
      },
    }),
    s('crier', 'verb', {
      definition: 'parler très fort, avec toute sa voix',
      definitionPt: 'falar muito alto, com toda a voz',
      translationPt: 'gritar', english: 'to shout', topics: ['communication'],
      examples: [
        x("Ne ____ pas, j'entends bien !", 'crie', 'Não grite, eu ouço bem!', 'i'),
        x('Les gens ____ dans les rues.', 'criaient', 'As pessoas gritavam nas ruas.', 'im'),
        x("Quelqu'un a ____ ton nom.", 'crié', 'Alguém gritou o seu nome.', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo: **crier** é "gritar". Criar é **créer**, e criar bichos é **élever**.',
        blocks: [
          block('Três verbos parecidos', 'Repare na vogal.', [
            ['je **crie**', 'eu grito'],
            ['je **crée**', 'eu crio'],
          ]),
        ],
      },
    }),
    s('attraper', 'verb', {
      definition: 'prendre une chose qui bouge ; aussi, avoir une maladie',
      definitionPt: 'pegar uma coisa que se move; também, ter uma doença',
      translationPt: 'pegar', english: 'to catch', topics: ['actions', 'health'],
      antonym: ['lâcher', 'soltar'],
      examples: [
        x('____ le ballon !', 'Attrape', 'Pegue a bola!', 'i'),
        x("J'ai ____ un rhume.", 'attrapé', 'Eu peguei um resfriado.', 'pc'),
        x('Le chat ____ des lézards.', 'attrape', 'O gato pega lagartixas.'),
      ],
      explanation: {
        lead: '**Attraper** é "pegar" no ar, na corrida ou… no hospital.',
        blocks: [
          block('Pegar: qual verbo?', 'O ônibus e o copo usam prendre.', [
            ['**attraper** un ballon', 'pegar uma bola no ar'],
            ['**prendre** le bus', 'pegar o ônibus'],
          ]),
        ],
      },
    }),
    s('casser', 'verb', {
      definition: 'mettre en morceaux',
      definitionPt: 'fazer em pedaços',
      translationPt: 'quebrar', english: 'to break', topics: ['actions'],
      antonym: ['réparer', 'consertar'],
      examples: [
        x('Qui a ____ ce verre ?', 'cassé', 'Quem quebrou este copo?', 'pc'),
        x('La branche ____ sous son poids.', 'casse', 'O galho quebra com o peso dele.'),
        x('Tu ____ toujours tout !', 'casses', 'Você sempre quebra tudo!'),
      ],
      explanation: {
        lead: 'Falso amigo: **casser** é "quebrar". Casar é **se marier**.',
        blocks: [
          block('Quebrar ou casar?', 'Imagine a confusão no altar.', [
            ['il a **cassé** la porte', 'ele quebrou a porta'],
            ["il s'est **marié**", 'ele se casou'],
          ]),
          block('Quebrar a perna', 'Com "me", e o artigo.', [
            ['je me suis **cassé** la jambe', 'quebrei a perna'],
          ]),
        ],
      },
    }),
    s('soudain', 'adverb', {
      definition: "d'un coup, sans prévenir",
      definitionPt: 'de uma vez, sem avisar',
      translationPt: 'de repente', english: 'suddenly', topics: ['time'],
      synonyms: { 'tout à coup': 'de repente' },
      examples: [
        x('____, le ciel est devenu noir.', 'Soudain', 'De repente, o céu ficou preto.', 'pc', { wrong: ['Personne', 'Très', 'Où'] }),
        x("Il s'est arrêté, ____ inquiet.", 'soudain', 'Ele parou, de repente preocupado.', 'pc', { wrong: ['personne', 'où', 'jamais'] }),
        x('Et ____, plus un bruit.', 'soudain', 'E de repente, nem um barulho.', 'p', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Soudain** é "de repente". Na conversa, prefira **tout à coup**.',
        blocks: [
          block('Dois jeitos', 'O primeiro é de livro; o segundo, de todo dia.', [
            ['**soudain**', 'de repente (escrito)'],
            ['**tout à coup**', 'de repente (falado)', 'tut‿a ku'],
          ]),
        ],
      },
    }),
    s('heureusement', 'adverb', {
      definition: "mot pour dire qu'on a de la chance",
      definitionPt: 'palavra para dizer que se tem sorte',
      translationPt: 'felizmente, ainda bem', english: 'fortunately', topics: ['feelings'],
      antonym: ['malheureusement', 'infelizmente'],
      examples: [
        x("____, personne n'était là.", 'Heureusement', 'Ainda bem que ninguém estava lá.', 'im', { wrong: ['Jamais', 'Très', 'Où'] }),
        x('Il avait ____ une radio.', 'heureusement', 'Felizmente, ele tinha um rádio.', 'im', { wrong: ['personne', 'très', 'où'] }),
        x('Tu es là, ____ !', 'heureusement', 'Você está aqui, ainda bem!', 'p', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Heureusement** é "felizmente" e o nosso "ainda bem".',
        blocks: [
          block('Ainda bem que', 'Junte com que.', [
            ['**heureusement que** tu es là', 'ainda bem que você está aqui'],
          ]),
        ],
      },
    }),
    s('immédiatement', 'adverb', {
      definition: 'tout de suite',
      definitionPt: 'agora mesmo',
      translationPt: 'imediatamente', english: 'immediately', topics: ['time'],
      examples: [
        x('Sortez ____ !', 'immédiatement', 'Saiam imediatamente!', 'i', { wrong: ['personne', 'très', 'où'] }),
        x('Il a ____ compris.', 'immédiatement', 'Ele entendeu na hora.', 'pc', { wrong: ['personne', 'très', 'où'] }),
        x('Appelez ____ les secours.', 'immédiatement', 'Chamem o socorro imediatamente.', 'i', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Immédiatement** é "imediatamente". Na conversa, **tout de suite**.',
        blocks: [
          block('Já!', 'Do formal ao familiar.', [
            ['**immédiatement**', 'imediatamente'],
            ['**tout de suite**', 'agora mesmo'],
          ]),
        ],
      },
    }),
    s('complètement', 'adverb', {
      definition: 'en entier, tout à fait',
      definitionPt: 'por inteiro, totalmente',
      translationPt: 'completamente', english: 'completely', topics: ['descriptions'],
      examples: [
        x('La ville était ____ vide.', 'complètement', 'A cidade estava completamente vazia.', 'im', { wrong: ['personne', 'où', 'jamais'] }),
        x("J'ai ____ oublié !", 'complètement', 'Esqueci completamente!', 'pc', { wrong: ['personne', 'où', 'très'] }),
        x('Tu es ____ trempé.', 'complètement', 'Você está completamente encharcado.', 'p', { wrong: ['personne', 'où', 'jamais'] }),
      ],
      explanation: {
        lead: '**Complètement** é "completamente". Vem do feminino complète mais "-ment".',
        blocks: [
          block('A receita do "-ment"', 'Adjetivo no feminino mais **"-ment"**.', [
            ['complète, complète**ment**', 'completa, completamente'],
            ['douce, douce**ment**', 'suave, suavemente'],
          ]),
        ],
      },
    }),
    s('sauf', 'preposition', {
      definition: 'avec une exception',
      definitionPt: 'com uma exceção',
      translationPt: 'exceto, menos', english: 'except', topics: ['descriptions'],
      examples: [
        x('Tout a brûlé, ____ la prison.', 'sauf', 'Tudo queimou, menos a prisão.', 'pc', { wrong: ['chez', 'depuis', 'sous'] }),
        x('Il est ouvert tous les jours, ____ le lundi.', 'sauf', 'Abre todos os dias, menos às segundas.', 'p', { wrong: ['chez', 'depuis', 'sous'] }),
        x('Tout le monde rit, ____ toi.', 'sauf', 'Todo mundo ri, menos você.', 'p', { wrong: ['depuis', 'malgré', 'sous'] }),
      ],
      explanation: {
        lead: '**Sauf** é "menos", "exceto". O "f" se ouve: "sôf".',
        blocks: [
          block('Nas placas', 'Um aviso muito comum nas ruas.', [
            ['**sauf** riverains', 'exceto moradores'],
            ['**sauf** le dimanche', 'exceto aos domingos'],
          ]),
        ],
      },
    }),
    s('volcan', 'noun', {
      definition: 'montagne qui peut lancer du feu',
      definitionPt: 'montanha que pode lançar fogo',
      translationPt: 'vulcão', english: 'volcano', gender: 'm', topics: ['nature'],
      examples: [
        x('Le ____ dort depuis 1932.', 'volcan', 'O vulcão dorme desde 1932.'),
        x('Il y a plusieurs ____ dans les Petites Antilles.', 'volcans', 'Há vários vulcões nas Pequenas Antilhas.'),
        x('On a vu le ____ fumer.', 'volcan', 'A gente viu o vulcão soltar fumaça.', 'pc'),
      ],
      explanation: {
        lead: '**Volcan** é "vulcão", com "o" na primeira sílaba.',
        blocks: [
          block('Quem estuda', 'A profissão do chefão desta cidade.', [
            ['un **volcanologue**', 'um vulcanólogo'],
          ]),
          block('Erupção', 'Ativo ou adormecido.', [
            ['une **éruption**', 'uma erupção'],
          ]),
        ],
      },
    }),
    s('catastrophe', 'noun', {
      definition: 'accident terrible avec beaucoup de victimes',
      definitionPt: 'acidente terrível com muitas vítimas',
      translationPt: 'catástrofe', english: 'disaster', gender: 'f', topics: ['nature'],
      examples: [
        x('La ____ a duré deux minutes.', 'catastrophe', 'A catástrofe durou dois minutos.', 'pc'),
        x("Quelle ____, j'ai brûlé le riz !", 'catastrophe', 'Que desastre, queimei o arroz!', 'pc'),
        x('Les ____ arrivent sans prévenir.', 'catastrophes', 'As catástrofes chegam sem avisar.'),
      ],
      explanation: {
        lead: '**Catastrophe** é "catástrofe". O **"ph"** soa "f". Usa-se até para um bolo queimado.',
        blocks: [
          block('Na última hora', 'A expressão fala de pressa.', [
            ['en **catastrophe**', 'às pressas, de última hora'],
          ]),
        ],
      },
    }),
    s('danger', 'noun', {
      definition: 'situation où on peut avoir un accident',
      definitionPt: 'situação em que se pode ter um acidente',
      translationPt: 'perigo', english: 'danger', gender: 'm', topics: ['descriptions'],
      examples: [
        x('____ de mort !', 'Danger', 'Perigo de morte!'),
        x('Ils ne voyaient pas le ____.', 'danger', 'Eles não viam o perigo.', 'im'),
        x('Les ____ de la route sont réels.', 'dangers', 'Os perigos da estrada são reais.'),
      ],
      explanation: {
        lead: '**Danger** é "perigo". Soa "dã-jê": o "r" é mudo.',
        blocks: [
          block('Em perigo', 'Sem artigo.', [
            ['**en danger**', 'em perigo'],
            ['**dangereux**', 'perigoso'],
          ]),
        ],
      },
    }),
    s('secours', 'noun', {
      definition: 'aide quand il y a un accident',
      definitionPt: 'ajuda quando há um acidente',
      translationPt: 'socorro', english: 'help, rescue', gender: 'm', topics: ['health'],
      examples: [
        x('Au ____ !', 'secours', 'Socorro!'),
        x('Les ____ arrivent dans dix minutes.', 'secours', 'O socorro chega em dez minutos.'),
        x('La sortie de ____ est à droite.', 'secours', 'A saída de emergência fica à direita.'),
      ],
      explanation: {
        lead: '**Secours** é "socorro". O "s" final é mudo e já vem no singular.',
        blocks: [
          block('Gritar por socorro', 'Decore: pode salvar a sua vida.', [
            ['au **secours** !', 'socorro!'],
          ]),
          block('Primeiros socorros', 'Igual ao português.', [
            ['les premiers **secours**', 'os primeiros socorros'],
          ]),
        ],
      },
    }),
    s('urgence', 'noun', {
      definition: 'situation où il faut agir tout de suite',
      definitionPt: 'situação em que é preciso agir na hora',
      translationPt: 'emergência, urgência', english: 'emergency', gender: 'f', topics: ['health'],
      examples: [
        x("C'est une ____, docteur !", 'urgence', 'É uma emergência, doutor!'),
        x("En cas d'____, faites le 112.", 'urgence', 'Em caso de emergência, ligue 112.', 'i'),
        x('Il est aux ____ depuis hier.', 'urgences', 'Ele está no pronto-socorro desde ontem.'),
      ],
      explanation: {
        lead: '**Urgence** é "emergência". No plural, é o pronto-socorro.',
        blocks: [
          block('O pronto-socorro', 'A placa no hospital.', [
            ['les **urgences**', 'o pronto-socorro'],
            ["en cas d'**urgence**", 'em caso de emergência'],
          ]),
        ],
      },
    }),
    s('fumée', 'noun', {
      definition: 'nuage gris qui sort du feu',
      definitionPt: 'nuvem cinza que sai do fogo',
      translationPt: 'fumaça', english: 'smoke', gender: 'f', topics: ['nature'],
      examples: [
        x('Une ____ noire couvrait la mer.', 'fumée', 'Uma fumaça preta cobria o mar.', 'im'),
        x('Je déteste la ____ de cigarette.', 'fumée', 'Eu detesto fumaça de cigarro.'),
        x('On voit des ____ sur la montagne.', 'fumées', 'Veem-se fumaças na montanha.'),
      ],
      explanation: {
        lead: '**Fumée** é "fumaça". O verbo **fumer** é "fumar".',
        blocks: [
          block('Onde há fumaça…', 'O ditado existe igual.', [
            ["il n'y a pas de **fumée** sans feu", 'onde há fumaça, há fogo'],
          ]),
        ],
      },
    }),
    s('flamme', 'noun', {
      definition: 'lumière chaude du feu',
      definitionPt: 'luz quente do fogo',
      translationPt: 'chama', english: 'flame', gender: 'f', topics: ['nature'],
      examples: [
        x("Les ____ montent jusqu'au toit.", 'flammes', 'As chamas sobem até o telhado.'),
        x('La ____ de la bougie danse.', 'flamme', 'A chama da vela dança.'),
        x('La forêt était en ____.', 'flammes', 'A floresta estava em chamas.', 'im'),
      ],
      explanation: {
        lead: '**Flamme** é "chama". Onde o português tem "ch", o latim e o francês têm **"fl"**.',
        blocks: [
          block('"Ch" e "fl"', 'O mesmo já vimos com "pl".', [
            ['une **fl**amme', 'uma chama'],
            ['la **pl**uie', 'a chuva'],
          ]),
        ],
      },
    }),
    s('ruine', 'noun', {
      definition: "ce qui reste d'un bâtiment détruit",
      definitionPt: 'o que resta de um prédio destruído',
      translationPt: 'ruína', english: 'ruin', gender: 'f', topics: ['places'],
      examples: [
        x('On visite les ____ du théâtre.', 'ruines', 'A gente visita as ruínas do teatro.'),
        x('La maison tombe en ____.', 'ruine', 'A casa está caindo aos pedaços.'),
        x("Ces dettes l'ont mené à la ____.", 'ruine', 'Estas dívidas o levaram à ruína.', 'pc'),
      ],
      explanation: {
        lead: '**Ruine** é "ruína". Soa "rüin": o **"ui"** é um som só.',
        blocks: [
          block('Em ruínas', 'No singular, em francês.', [
            ['un château en **ruine**', 'um castelo em ruínas'],
          ]),
        ],
      },
    }),
    s('nuage', 'noun', {
      definition: 'forme blanche ou grise dans le ciel',
      definitionPt: 'forma branca ou cinza no céu',
      translationPt: 'nuvem', english: 'cloud', gender: 'm', topics: ['nature'],
      examples: [
        x('Un ____ cache le sommet.', 'nuage', 'Uma nuvem esconde o topo.'),
        x("Il n'y a pas un seul ____.", 'nuage', 'Não tem uma única nuvem.'),
        x('Des ____ noirs arrivaient.', 'nuages', 'Nuvens pretas chegavam.', 'im'),
      ],
      explanation: {
        lead: '**Nuage** é "nuvem", mas é **masculino**, como quase tudo em "-age".',
        blocks: [
          block('Nas nuvens', 'Feliz demais.', [
            ['être sur un petit **nuage**', 'estar nas nuvens'],
          ]),
        ],
      },
    }),
    s('chaleur', 'noun', {
      definition: 'température élevée',
      definitionPt: 'temperatura alta',
      translationPt: 'calor', english: 'heat', gender: 'f', topics: ['nature'],
      antonym: ['froid', 'frio'],
      examples: [
        x("Quelle ____ aujourd'hui !", 'chaleur', 'Que calor hoje!'),
        x('La ____ a tout fondu.', 'chaleur', 'O calor derreteu tudo.', 'pc'),
        x('Il ne supporte pas la ____.', 'chaleur', 'Ele não aguenta o calor.'),
      ],
      explanation: {
        lead: '**Chaleur** é "calor", mas é **feminina**: la chaleur.',
        blocks: [
          block('Chaud ou chaleur?', '"Estou com calor" usa chaud.', [
            ["j'ai **chaud**", 'estou com calor'],
            ['quelle **chaleur** !', 'que calor!'],
          ]),
        ],
      },
    }),
    s('poussière', 'noun', {
      definition: 'petits grains gris sur les meubles',
      definitionPt: 'grãozinhos cinzentos sobre os móveis',
      translationPt: 'poeira', english: 'dust', gender: 'f', topics: ['home'],
      examples: [
        x('Il y a de la ____ partout.', 'poussière', 'Tem poeira em todo lugar.'),
        x('La voiture soulève un nuage de ____.', 'poussière', 'O carro levanta uma nuvem de poeira.'),
        x('La ____ me fait pleurer.', 'poussière', 'A poeira me faz chorar.'),
      ],
      explanation: {
        lead: '**Poussière** é "poeira". O final **"-ière"** é o nosso "-eira".',
        blocks: [
          block('Tirar o pó', 'O francês "faz" a poeira.', [
            ['faire la **poussière**', 'tirar o pó'],
          ]),
        ],
      },
    }),
    s('incendie', 'noun', {
      definition: 'grand feu qui détruit',
      definitionPt: 'grande fogo que destrói',
      translationPt: 'incêndio', english: 'fire', gender: 'm', topics: ['nature'],
      examples: [
        x("L'____ a duré trois jours.", 'incendie', 'O incêndio durou três dias.', 'pc'),
        x("Les pompiers éteignent l'____.", 'incendie', 'Os bombeiros apagam o incêndio.'),
        x('En été, il y a des ____.', 'incendies', 'No verão, há incêndios.'),
      ],
      explanation: {
        lead: '**Incendie** é o fogo fora de controle. **Feu** é o fogo em geral.',
        blocks: [
          block('Fogo!', 'Ninguém grita "incendie".', [
            ['au **feu** !', 'fogo!'],
            ['un **incendie**', 'um incêndio'],
          ]),
        ],
      },
    }),
    s('pompier', 'noun', {
      definition: 'homme qui éteint le feu',
      definitionPt: 'homem que apaga o fogo',
      translationPt: 'bombeiro', english: 'firefighter', gender: 'm', topics: ['work'],
      examples: [
        x('Mon oncle est ____.', 'pompier', 'Meu tio é bombeiro.'),
        x('Appelez les ____ !', 'pompiers', 'Chamem os bombeiros!', 'i'),
        x('Un ____ a sauvé le bébé.', 'pompier', 'Um bombeiro salvou o bebê.', 'pc'),
      ],
      explanation: {
        lead: '**Pompier** é "bombeiro". Vem de **pompe** (bomba de água), como o nosso.',
        blocks: [
          block('O número', 'Na França, disque 18.', [
            ["j'appelle les **pompiers**", 'eu chamo os bombeiros'],
          ]),
          block('Encanador é outro', 'Os dois mexem com água, mas não se confundem.', [
            ['un **plombier**', 'um encanador'],
          ]),
        ],
      },
    }),
    s('blessure', 'noun', {
      definition: 'mal fait au corps par un coup ou un couteau',
      definitionPt: 'mal feito ao corpo por uma pancada ou uma faca',
      translationPt: 'ferimento, ferida', english: 'wound, injury', gender: 'f', topics: ['health'],
      examples: [
        x("La ____ n'est pas grave.", 'blessure', 'O ferimento não é grave.'),
        x("Il lave sa ____ à l'eau.", 'blessure', 'Ele lava a ferida com água.'),
        x('Ses ____ ont mis un mois à guérir.', 'blessures', 'Os ferimentos dele levaram um mês para sarar.', 'pc'),
      ],
      explanation: {
        lead: '**Blessure** é "ferida". Cuidado: em inglês, "bless" é abençoar; nada a ver.',
        blocks: [
          block('Ferida e ferido', 'A mesma raiz.', [
            ['une **blessure**', 'uma ferida'],
            ['un **blessé**', 'um ferido'],
          ]),
        ],
      },
    }),
    s('mort', 'noun', {
      definition: 'fin de la vie',
      definitionPt: 'fim da vida',
      translationPt: 'morte', english: 'death', gender: 'f', topics: ['health'],
      antonym: ['vie', 'vida'],
      examples: [
        x('Il a eu peur de la ____.', 'mort', 'Ele teve medo da morte.', 'pc'),
        x("La ____ de mon chat m'a fait pleurer.", 'mort', 'A morte do meu gato me fez chorar.', 'pc'),
        x('Elle parle de la ____ sans tristesse.', 'mort', 'Ela fala da morte sem tristeza.'),
      ],
      explanation: {
        lead: '**La mort** é "a morte". **Le mort**, com "le", é "o morto".',
        blocks: [
          block('O artigo decide', 'O som é o mesmo: "mór".', [
            ['**la** mort', 'a morte'],
            ['**le** mort', 'o morto'],
          ]),
          block('Morrendo de rir', 'Os jovens escrevem MDR, o "kkk" francês.', [
            ['**mort** de rire', 'morrendo de rir'],
          ]),
        ],
      },
    }),
    s('malheur', 'noun', {
      definition: 'événement très triste',
      definitionPt: 'acontecimento muito triste',
      translationPt: 'desgraça, infelicidade', english: 'misfortune', gender: 'm', topics: ['feelings'],
      antonym: ['bonheur', 'felicidade'],
      examples: [
        x('Un ____ est vite arrivé.', 'malheur', 'Uma desgraça acontece rápido.', 'pc'),
        x('Il raconte tous ses ____.', 'malheurs', 'Ele conta todas as suas desgraças.'),
        x('Ce chat noir porte ____, dit-elle.', 'malheur', 'Este gato preto dá azar, diz ela.'),
      ],
      explanation: {
        lead: '**Malheur** é "desgraça". Por dentro: mal + heur (sorte antiga).',
        blocks: [
          block('O par', 'Mal e bom, com a mesma sorte.', [
            ['le **malheur**', 'a infelicidade'],
            ['le **bonheur**', 'a felicidade'],
          ]),
          block('Dar azar', 'O francês "leva" azar.', [
            ['ça porte **malheur**', 'isso dá azar'],
          ]),
        ],
      },
    }),
    s('miracle', 'noun', {
      definition: "chose merveilleuse qu'on ne peut pas expliquer",
      definitionPt: 'coisa maravilhosa que não se pode explicar',
      translationPt: 'milagre', english: 'miracle', gender: 'm', topics: ['descriptions'],
      examples: [
        x("C'est un ____, il est vivant !", 'miracle', 'É um milagre, ele está vivo!'),
        x('Je ne fais pas de ____.', 'miracles', 'Eu não faço milagres.'),
        x('Par ____, la maison a tenu.', 'miracle', 'Por milagre, a casa resistiu.', 'pc'),
      ],
      explanation: {
        lead: '**Miracle** é "milagre". O português trocou as letras de lugar.',
        blocks: [
          block('Milagrosamente', 'Duas palavras resolvem.', [
            ['par **miracle**', 'por milagre'],
          ]),
        ],
      },
    }),
    s('risque', 'noun', {
      definition: "possibilité d'un danger",
      definitionPt: 'possibilidade de um perigo',
      translationPt: 'risco', english: 'risk', gender: 'm', topics: ['descriptions'],
      examples: [
        x("Il n'y a aucun ____.", 'risque', 'Não há nenhum risco.'),
        x("Le ____ d'incendie est élevé.", 'risque', 'O risco de incêndio é alto.'),
        x('Elle prend trop de ____.', 'risques', 'Ela corre riscos demais.'),
      ],
      explanation: {
        lead: '**Risque** é "risco". O francês **prend** riscos; o português corre.',
        blocks: [
          block('Correr riscos', 'Os dois verbos existem em francês.', [
            ['prendre un **risque**', 'correr um risco'],
          ]),
          block('Por sua conta', 'Aviso de placa.', [
            ['à vos **risques** et périls', 'por sua conta e risco', 'a vo ʁisk‿e peʁil'],
          ]),
        ],
      },
    }),
    s('signe', 'noun', {
      definition: 'chose qui montre ou annonce une autre ; aussi, geste',
      definitionPt: 'coisa que mostra ou anuncia outra; também, gesto',
      translationPt: 'sinal; signo', english: 'sign', gender: 'm', topics: ['communication'],
      examples: [
        x('La fumée était un ____.', 'signe', 'A fumaça era um sinal.', 'im'),
        x('Fais-moi ____ quand tu arrives.', 'signe', 'Me dê um sinal quando chegar.', 'i'),
        x('De quel ____ es-tu ? Balance ?', 'signe', 'De que signo você é? Libra?'),
      ],
      explanation: {
        lead: '**Signe** é "sinal", "gesto" e "signo". O **"gn"** soa "nh".',
        blocks: [
          block('Língua de sinais', 'Também usa esta palavra.', [
            ['la langue des **signes**', 'a língua de sinais'],
          ]),
          block('Do horóscopo', 'A pergunta de festa.', [
            ['quel est ton **signe** ?', 'qual é o seu signo?'],
          ]),
        ],
      },
    }),
    s('cause', 'noun', {
      definition: 'ce qui fait arriver une chose',
      definitionPt: 'o que faz uma coisa acontecer',
      translationPt: 'causa', english: 'cause', gender: 'f', topics: ['descriptions'],
      antonym: ['effet', 'efeito'],
      examples: [
        x('On ne connaît pas la ____ du feu.', 'cause', 'Não se conhece a causa do fogo.'),
        x('Le vol est annulé à ____ du vent.', 'cause', 'O voo está cancelado por causa do vento.'),
        x('Les ____ sont nombreuses.', 'causes', 'As causas são muitas.'),
      ],
      explanation: {
        lead: '**Cause** é "causa". Aparece sobretudo em **à cause de** (por causa de).',
        blocks: [
          block('Por causa de ou graças a?', 'Uma culpa; a outra agradece.', [
            ['**à cause de** toi', 'por causa de você (ruim)'],
            ['**grâce à** toi', 'graças a você (bom)'],
          ]),
        ],
      },
    }),
    s('coup', 'noun', {
      definition: 'choc rapide et fort',
      definitionPt: 'choque rápido e forte',
      translationPt: 'golpe, pancada', english: 'blow, hit', gender: 'm', topics: ['actions'],
      examples: [
        x('Il a reçu un ____ sur la tête.', 'coup', 'Ele levou uma pancada na cabeça.', 'pc'),
        x('On entend trois ____ à la porte.', 'coups', 'Ouvem-se três batidas na porta.'),
        x('Je te donne un ____ de main.', 'coup', 'Eu te dou uma mãozinha.'),
      ],
      explanation: {
        lead: '**Coup** é "golpe", mas vive em dezenas de expressões. Só se ouve "cu".',
        blocks: [
          block('Coup de…', 'Um gesto rápido com alguma coisa.', [
            ['un **coup** de main', 'uma ajuda, uma mãozinha'],
            ['un **coup** de fil', 'um telefonema'],
            ['un **coup** de soleil', 'uma queimadura de sol'],
          ]),
          block('De repente, de uma vez', 'A família inteira.', [
            ['tout à **coup**', 'de repente', 'tut‿a ku'],
            ['du **coup**', 'então, daí (muito falado)'],
          ]),
        ],
      },
    }),
    s('force', 'noun', {
      definition: 'ce qui permet de porter ou de pousser',
      definitionPt: 'o que permite carregar ou empurrar',
      translationPt: 'força', english: 'strength, force', gender: 'f', topics: ['actions'],
      examples: [
        x("Je n'ai plus de ____.", 'force', 'Não tenho mais forças.'),
        x('La ____ du vent a surpris tout le monde.', 'force', 'A força do vento surpreendeu todo mundo.', 'pc'),
        x('Ils ont uni leurs ____.', 'forces', 'Eles uniram as forças.', 'pc'),
      ],
      explanation: {
        lead: '**Force** é "força". Sem cedilha: antes de "e", o "c" já soa "s".',
        blocks: [
          block('À força', 'Com **"de"**: obrigado.', [
            ['de **force**', 'à força'],
            ['à **force** de crier', 'de tanto gritar'],
          ]),
        ],
      },
    }),
    s('instant', 'noun', {
      definition: 'moment très court',
      definitionPt: 'momento muito curto',
      translationPt: 'instante', english: 'instant, moment', gender: 'm', topics: ['time'],
      examples: [
        x("Un ____, s'il vous plaît.", 'instant', 'Um instante, por favor.'),
        x('En un ____, tout a disparu.', 'instant', 'Num instante, tudo sumiu.', 'pc'),
        x('Il pense à elle à chaque ____.', 'instant', 'Ele pensa nela a cada instante.'),
      ],
      explanation: {
        lead: '**Instant** é "instante". O "t" final é mudo.',
        blocks: [
          block('Por enquanto', 'A resposta de quem ainda não decidiu.', [
            ["pour l'**instant**", 'por enquanto'],
          ]),
        ],
      },
    }),
    s('reste', 'noun', {
      definition: "ce qui n'est pas encore utilisé ou parti",
      definitionPt: 'o que ainda não foi usado ou embora',
      translationPt: 'resto', english: 'rest, remainder', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Le ____ du groupe attend en bas.', 'reste', 'O resto do grupo espera embaixo.'),
        x("On mange les ____ d'hier.", 'restes', 'A gente come as sobras de ontem.'),
        x('Je te raconte le ____ demain.', 'reste', 'Eu te conto o resto amanhã.'),
      ],
      explanation: {
        lead: '**Reste** é "resto". No plural, são as sobras de comida.',
        blocks: [
          block('O verbo', 'Vem de rester (ficar): o que fica.', [
            ['les **restes**', 'as sobras'],
            ['je **reste**', 'eu fico'],
          ]),
        ],
      },
    }),
    s('violent', 'adjective', {
      definition: 'très fort et dangereux',
      definitionPt: 'muito forte e perigoso',
      translationPt: 'violento', english: 'violent', topics: ['descriptions'],
      antonym: ['doux', 'suave'],
      examples: [
        x("L'explosion a été très ____.", 'violente', 'A explosão foi muito violenta.', 'pc'),
        x('Un vent ____ a cassé les arbres.', 'violent', 'Um vento violento quebrou as árvores.', 'pc'),
        x("Je n'aime pas les films ____.", 'violents', 'Eu não gosto de filmes violentos.'),
      ],
      explanation: {
        lead: '**Violent** é "violento". O **"ent"** soa "ã", porque é adjetivo.',
        blocks: [
          block('"-ent" falado ou mudo?', 'Em verbo com ils, é mudo.', [
            ['il est viol**ent**', 'ele é violento'],
            ['ils parl**ent**', 'eles falam'],
          ]),
        ],
      },
    }),
    s('actif', 'adjective', {
      definition: 'qui bouge et fait beaucoup de choses',
      definitionPt: 'que se mexe e faz muitas coisas',
      translationPt: 'ativo', english: 'active', topics: ['descriptions'],
      examples: [
        x('Le volcan est encore ____.', 'actif', 'O vulcão ainda está ativo.'),
        x('Ma grand-mère est très ____.', 'active', 'Minha avó é muito ativa.'),
        x('Ils mènent une vie ____.', 'active', 'Eles levam uma vida ativa.'),
      ],
      explanation: {
        lead: '**Actif** é "ativo". No feminino, o "f" vira **"v"**: active.',
        blocks: [
          block('F e V', 'O mesmo em toda palavra em "-if".', [
            ['act**if**, act**ive**', 'ativo, ativa'],
            ['sport**if**, sport**ive**', 'esportivo, esportiva'],
          ]),
        ],
      },
    }),
    s('sourd', 'adjective', {
      definition: "qui n'entend pas",
      definitionPt: 'que não ouve',
      translationPt: 'surdo', english: 'deaf', topics: ['health'],
      examples: [
        x('Mon grand-père est un peu ____.', 'sourd', 'Meu avô é um pouco surdo.'),
        x("Elle est ____ d'une oreille.", 'sourde', 'Ela é surda de um ouvido.'),
        x('On a entendu un bruit ____.', 'sourd', 'Ouviu-se um barulho abafado.', 'pc'),
      ],
      explanation: {
        lead: '**Sourd** é "surdo". O "d" só se ouve no feminino.',
        blocks: [
          block('Barulho surdo', 'É um som abafado, que vem de longe.', [
            ['un bruit **sourd**', 'um barulho abafado'],
          ]),
        ],
      },
    }),
    s('blessé', 'adjective', {
      definition: 'qui a reçu un coup ou une coupure',
      definitionPt: 'que levou uma pancada ou um corte',
      translationPt: 'ferido, machucado', english: 'injured, hurt', topics: ['health'],
      examples: [
        x('Tu es ____ ? Montre-moi.', 'blessé', 'Você está machucado? Me mostre.'),
        x("Une femme ____ attend l'ambulance.", 'blessée', 'Uma mulher ferida espera a ambulância.'),
        x('Trois soldats sont ____.', 'blessés', 'Três soldados estão feridos.'),
      ],
      explanation: {
        lead: '**Blessé** é "ferido", no corpo ou no orgulho.',
        blocks: [
          block('Eu me machuquei', 'O verbo com "me".', [
            ['je me suis **blessé**', 'eu me machuquei'],
          ]),
        ],
      },
    }),
    s('brûlant', 'adjective', {
      definition: 'très, très chaud',
      definitionPt: 'muito, muito quente',
      translationPt: 'fervendo, escaldante', english: 'burning hot', topics: ['descriptions'],
      antonym: ['glacé', 'gelado'],
      examples: [
        x('Le café est ____ !', 'brûlant', 'O café está fervendo!'),
        x('La pierre était ____.', 'brûlante', 'A pedra estava escaldante.', 'im'),
        x('Il marche sur le sable ____.', 'brûlant', 'Ele anda na areia escaldante.'),
      ],
      explanation: {
        lead: '**Brûlant** é "pelando". Vem de brûler: "que queima".',
        blocks: [
          block('Do morno ao pelando', 'Uma escada de temperaturas.', [
            ['**tiède**', 'morno'],
            ['**chaud**', 'quente'],
            ['**brûlant**', 'pelando'],
          ]),
        ],
      },
    }),
    s('inutile', 'adjective', {
      definition: 'qui ne sert à rien',
      definitionPt: 'que não serve para nada',
      translationPt: 'inútil', english: 'useless', topics: ['descriptions'],
      antonym: ['utile', 'útil'],
      examples: [
        x("C'est ____ de crier.", 'inutile', 'Não adianta gritar.'),
        x('Il achète des choses ____.', 'inutiles', 'Ele compra coisas inúteis.'),
        x("L'alarme était ____.", 'inutile', 'O alarme era inútil.', 'im'),
      ],
      explanation: {
        lead: '**Inutile** é "inútil". O "in" não é nasal, porque vem uma vogal.',
        blocks: [
          block('Não adianta', 'O começo de um conselho.', [
            ['**inutile de** courir', 'não adianta correr'],
          ]),
        ],
      },
    }),
    s('fragile', 'adjective', {
      definition: 'qui se casse facilement',
      definitionPt: 'que se quebra facilmente',
      translationPt: 'frágil', english: 'fragile', topics: ['descriptions'],
      antonym: ['solide', 'resistente'],
      examples: [
        x("Attention, c'est ____ !", 'fragile', 'Cuidado, é frágil!'),
        x('Les vieux murs sont ____.', 'fragiles', 'As paredes velhas são frágeis.'),
        x('Elle a une santé ____.', 'fragile', 'Ela tem uma saúde frágil.'),
      ],
      explanation: {
        lead: '**Fragile** é "frágil". É a palavra das caixas de papelão.',
        blocks: [
          block('Na etiqueta', 'Junto com uma taça desenhada.', [
            ['**fragile**', 'frágil'],
            ['**haut**, **bas**', 'para cima, para baixo'],
          ]),
        ],
      },
    }),
  ],
}
