import type { Phase } from '../../types.ts'
import { block, frenchSense, x } from '../helpers.ts'

// City 8: Chapada Diamantina. The body, health and the daily routine with its reflexive verbs (se
// lever, se laver), and the dark and the light of the caves.

const s = frenchSense('A1')

export const phase08: Phase = {
  id: 'fr:a1:08',
  number: 8,
  cefr: 'A1',
  city: 'Chapada Diamantina',
  region: 'BA',
  arrival: 'Trilha longa, gruta escura e água azul no fundo. Na Chapada Diamantina você aprende o corpo, a rotina do dia e o que dizer ao médico quando o joelho reclama.',
  senses: [
    s('se lever', 'verb', {
      definition: 'sortir du lit ; aussi, se mettre debout',
      definitionPt: 'sair da cama; também, ficar de pé',
      translationPt: 'levantar-se', english: 'to get up', topics: ['actions', 'time'],
      antonym: ['se coucher', 'deitar-se'],
      examples: [
        x('Je me ____ à cinq heures pour la randonnée.', 'lève', 'Eu me levanto às cinco para a trilha.'),
        x('Vous vous ____ tôt le dimanche ?', 'levez', 'Vocês se levantam cedo aos domingos?'),
        x('Le soleil se ____ derrière la montagne.', 'lève', 'O sol nasce atrás da montanha.'),
      ],
      explanation: {
        lead: '**Se lever** é "levantar-se". A palavrinha da frente muda com a pessoa: me, te, se, nous, vous.',
        blocks: [
          block('Verbos com "me, te, se"', 'O português diz "eu levanto"; o francês não pode tirar o "me".', [
            ['je **me** lève', 'eu me levanto'],
            ['tu **te** lèves', 'você se levanta'],
            ['nous **nous** levons', 'nós nos levantamos'],
          ]),
          block('O sol também se levanta', 'Nascer do sol, em francês.', [
            ['le **lever** du soleil', 'o nascer do sol'],
          ]),
        ],
      },
    }),
    s('se laver', 'verb', {
      definition: "nettoyer son corps avec de l'eau",
      definitionPt: 'limpar o corpo com água',
      translationPt: 'lavar-se, tomar banho', english: 'to wash (oneself)', topics: ['actions', 'health'],
      examples: [
        x('Il se ____ dans la rivière.', 'lave', 'Ele se lava no rio.'),
        x('Je me ____ les mains avant de manger.', 'lave', 'Eu lavo as mãos antes de comer.'),
        x('Les enfants se ____ le soir.', 'lavent', 'As crianças tomam banho à noite.'),
      ],
      explanation: {
        lead: '**Se laver** é "lavar-se". Sem o "se", é lavar outra coisa: roupa, carro, louça.',
        blocks: [
          block('Lavar o próprio corpo', 'O francês diz "eu me lavo as mãos".', [
            ['je **me lave** les mains', 'eu lavo as mãos'],
            ['je **lave** la voiture', 'eu lavo o carro'],
          ]),
          block('Tomar banho de chuveiro', 'Há uma expressão com prendre.', [
            ['**prendre** une douche', 'tomar banho'],
          ]),
        ],
      },
    }),
    s('se réveiller', 'verb', {
      definition: 'ouvrir les yeux après la nuit',
      definitionPt: 'abrir os olhos depois da noite',
      translationPt: 'acordar', english: 'to wake up', topics: ['actions', 'time'],
      antonym: ["s'endormir", 'adormecer'],
      examples: [
        x('Je me ____ avec les oiseaux.', 'réveille', 'Eu acordo com os pássaros.'),
        x('Tu te ____ à quelle heure ?', 'réveilles', 'A que horas você acorda?'),
        x("Elle s'est ____ à cause du bruit.", 'réveillée', 'Ela acordou por causa do barulho.', 'pc'),
      ],
      explanation: {
        lead: '**Se réveiller** é "acordar". Sair da cama já é outro verbo: se lever.',
        blocks: [
          block('Primeiro um, depois o outro', 'Muita gente acorda às seis e levanta às sete.', [
            ['je me **réveille**', 'eu acordo'],
            ['je me **lève**', 'eu me levanto'],
          ]),
          block('Despertador', 'A palavra é filha deste verbo.', [
            ['le **réveil**', 'o despertador'],
          ]),
        ],
      },
    }),
    s('se coucher', 'verb', {
      definition: 'aller au lit',
      definitionPt: 'ir para a cama',
      translationPt: 'deitar-se, ir dormir', english: 'to go to bed', topics: ['actions', 'time'],
      antonym: ['se lever', 'levantar-se'],
      examples: [
        x('Nous nous ____ à dix heures.', 'couchons', 'Nós nos deitamos às dez.'),
        x('Il se ____ tard le samedi.', 'couche', 'Ele vai dormir tarde aos sábados.'),
        x('Le soleil se ____ à six heures.', 'couche', 'O sol se põe às seis.'),
      ],
      explanation: {
        lead: '**Se coucher** é "ir dormir". Dormir mesmo é **dormir**.',
        blocks: [
          block('Deitar e dormir', 'Um é o gesto; o outro, o sono.', [
            ['je me **couche** à dix heures', 'eu me deito às dez', 'ʒə mə kuʃ a diz‿œʁ'],
            ['je **dors** huit heures', 'eu durmo oito horas', 'ʒə dɔʁ ɥit‿œʁ'],
          ]),
          block('Pôr do sol', 'O sol também "se deita".', [
            ['le **coucher** du soleil', 'o pôr do sol'],
          ]),
        ],
      },
    }),
    s('mourir', 'verb', {
      definition: 'arrêter de vivre',
      definitionPt: 'parar de viver',
      translationPt: 'morrer', english: 'to die', topics: ['health', 'people'],
      antonym: ['naître', 'nascer'],
      examples: [
        x('Les plantes ____ sans eau.', 'meurent', 'As plantas morrem sem água.'),
        x('Je ____ de faim !', 'meurs', 'Estou morrendo de fome!'),
        x('Son grand-père est ____ en mars.', 'mort', 'O avô dele morreu em março.', 'pc'),
      ],
      explanation: {
        lead: '**Mourir** é "morrer". No passado, usa être e fica bem curto: mort.',
        blocks: [
          block('Morrer de fome, de rir', 'O exagero é igual ao português.', [
            ['je **meurs** de soif', 'estou morrendo de sede'],
          ]),
          block('Morreu', 'A forma combina com a pessoa. Em "morte", o "t" se ouve.', [
            ['il est **mort**', 'ele morreu'],
            ['elle est **morte**', 'ela morreu'],
          ]),
        ],
      },
    }),
    s('tenir', 'verb', {
      definition: 'avoir dans la main sans lâcher',
      definitionPt: 'ter na mão sem soltar',
      translationPt: 'segurar', english: 'to hold', topics: ['actions'],
      antonym: ['lâcher', 'soltar'],
      examples: [
        x('Elle ____ la main de son fils.', 'tient', 'Ela segura a mão do filho.'),
        x('____ bien la corde !', 'Tiens', 'Segure bem a corda!', 'i'),
        x('Les enfants ____ une lampe.', 'tiennent', 'As crianças seguram uma lanterna.'),
      ],
      explanation: {
        lead: '**Tenir** é "segurar". Cuidado: não é "ter", que é avoir. Muda igual a venir.',
        blocks: [
          block('Tiens!', 'Sozinha, a palavra entrega algo ou mostra surpresa.', [
            ['**tiens**, ton café', 'toma, o seu café'],
            ['**tiens**, il pleut !', 'olha, está chovendo!'],
          ]),
          block('Gostar muito: tenir à', 'É ter apego.', [
            ['je **tiens à** toi', 'você é importante para mim'],
          ]),
        ],
      },
    }),
    s('toucher', 'verb', {
      definition: 'mettre la main sur quelque chose',
      definitionPt: 'pôr a mão em alguma coisa',
      translationPt: 'tocar', english: 'to touch', topics: ['actions'],
      examples: [
        x('Ne ____ pas les murs de la grotte.', 'touchez', 'Não toquem nas paredes da gruta.', 'i'),
        x('Le médecin ____ mon genou.', 'touche', 'O médico toca no meu joelho.'),
        x("Tu as ____ l'eau ? Elle est glacée !", 'touché', 'Você tocou na água? Está gelada!', 'pc'),
      ],
      explanation: {
        lead: '**Toucher** é "tocar" com a mão. Tocar instrumento é jouer; tocar o telefone é sonner.',
        blocks: [
          block('Três "tocar"', 'Cada um tem o seu verbo.', [
            ['je **touche** le mur', 'eu toco na parede'],
            ['je **joue** du piano', 'eu toco piano'],
            ['le téléphone **sonne**', 'o telefone toca'],
          ]),
          block('Não toque!', 'A plaquinha dos museus.', [
            ['ne pas **toucher**', 'não toque'],
          ]),
        ],
      },
    }),
    s('tirer', 'verb', {
      definition: 'amener vers soi avec force',
      definitionPt: 'trazer para si com força',
      translationPt: 'puxar', english: 'to pull', topics: ['actions'],
      antonym: ['pousser', 'empurrar'],
      examples: [
        x('____ la corde quand je dis oui.', 'Tire', 'Puxe a corda quando eu disser sim.', 'i'),
        x('Le cheval ____ une charrette.', 'tire', 'O cavalo puxa uma carroça.'),
        x('Ils ____ le bateau sur le sable.', 'tirent', 'Eles puxam o barco para a areia.'),
      ],
      explanation: {
        lead: 'Falso amigo: **tirer** é "puxar", e não "tirar".',
        blocks: [
          block('Puxe ou empurre?', 'As duas palavras das portas.', [
            ['**tirez**', 'puxe'],
            ['**poussez**', 'empurre'],
          ]),
          block('Tirar é outra coisa', 'Para tirar uma roupa ou um objeto, use enlever.', [
            ["j'**enlève** mon manteau", 'eu tiro o casaco'],
          ]),
        ],
      },
    }),
    s('pousser', 'verb', {
      definition: 'faire avancer avec les mains ; aussi, grandir (une plante)',
      definitionPt: 'fazer avançar com as mãos; também, crescer (uma planta)',
      translationPt: 'empurrar; crescer', english: 'to push; to grow', topics: ['actions', 'nature'],
      antonym: ['tirer', 'puxar'],
      examples: [
        x('On ____ la voiture, elle est en panne.', 'pousse', 'A gente empurra o carro, ele quebrou.'),
        x('Des orchidées ____ sur la roche.', 'poussent', 'Orquídeas crescem na rocha.'),
        x('____ la porte, elle est lourde.', 'Poussez', 'Empurre a porta, ela é pesada.', 'i'),
      ],
      explanation: {
        lead: '**Pousser** é "empurrar" e, para plantas, "crescer".',
        blocks: [
          block('Empurrar', 'Está na porta de toda loja.', [
            ['**poussez**', 'empurre'],
          ]),
          block('Crescer', 'Vale também para cabelo e unha. Para crianças, use grandir.', [
            ['les fleurs **poussent**', 'as flores crescem'],
            ["l'enfant **grandit**", 'a criança cresce'],
          ]),
        ],
      },
    }),
    s('respirer', 'verb', {
      definition: "faire entrer et sortir l'air par le nez",
      definitionPt: 'fazer o ar entrar e sair pelo nariz',
      translationPt: 'respirar', english: 'to breathe', topics: ['health', 'actions'],
      examples: [
        x("____ lentement, s'il vous plaît.", 'Respirez', 'Respire devagar, por favor.', 'i'),
        x('Je ____ mieux à la montagne.', 'respire', 'Eu respiro melhor na montanha.'),
        x("Les poissons ____ sous l'eau.", 'respirent', 'Os peixes respiram embaixo da água.'),
      ],
      explanation: {
        lead: '**Respirer** é "respirar", sem surpresa no sentido. O "s" soa "s", nunca "z".',
        blocks: [
          block('No médico', 'A ordem que você vai ouvir com o estetoscópio.', [
            ['**respirez** fort', 'respire fundo'],
          ]),
          block('Respire, calma!', 'Também se diz a quem está nervoso.', [
            ['**respire** !', 'respire!'],
          ]),
        ],
      },
    }),
    s('mieux', 'adverb', {
      definition: 'de façon plus positive, plus que bien',
      definitionPt: 'de forma mais positiva, mais que bem',
      translationPt: 'melhor', english: 'better', topics: ['descriptions', 'health'],
      antonym: ['pire', 'pior'],
      examples: [
        x("Je vais ____ aujourd'hui, merci.", 'mieux', 'Estou melhor hoje, obrigado.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x('On voit ____ avec une lampe.', 'mieux', 'A gente vê melhor com uma lanterna.', 'p', { wrong: ['personne', 'très', 'rien'] }),
        x('Elle nage ____ que son frère.', 'mieux', 'Ela nada melhor que o irmão.', 'p', { wrong: ['très', 'personne', 'où'] }),
      ],
      explanation: {
        lead: '**Mieux** é o "melhor" que acompanha verbo. Com substantivo, use **meilleur**.',
        blocks: [
          block('Mieux ou meilleur?', 'Mieux vem de bien; meilleur vem de bon.', [
            ['il chante **mieux**', 'ele canta melhor'],
            ['un **meilleur** café', 'um café melhor'],
          ]),
          block('Melhoras', 'A resposta depois de uma gripe.', [
            ['je vais **mieux**', 'eu estou melhor'],
            ['tant **mieux** !', 'que bom!'],
          ]),
        ],
      },
    }),
    s('mal', 'adverb', {
      definition: 'pas bien ; aussi, avec une douleur',
      definitionPt: 'não bem; também, com uma dor',
      translationPt: 'mal', english: 'badly; hurt', topics: ['descriptions', 'health'],
      antonym: ['bien', 'bem'],
      examples: [
        x("J'ai ____ au genou.", 'mal', 'Estou com dor no joelho.', 'p', { wrong: ['très', 'personne', 'où'] }),
        x("Il entend ____ de l'oreille gauche.", 'mal', 'Ele ouve mal do ouvido esquerdo.', 'p', { wrong: ['personne', 'très', 'où'] }),
        x('Cette porte ferme ____.', 'mal', 'Esta porta fecha mal.', 'p', { wrong: ['personne', 'très', 'rien'] }),
      ],
      explanation: {
        lead: '**Mal** é "mal" e aparece na frase mais importante no médico: avoir mal à.',
        blocks: [
          block('Dor em algum lugar', '"Eu tenho mal a…" e a parte do corpo, com o artigo.', [
            ["j'ai **mal à la** tête", 'estou com dor de cabeça'],
            ["j'ai **mal au** dos", 'estou com dor nas costas'],
            ["j'ai **mal aux** dents", 'estou com dor de dente'],
          ]),
          block('Nada mal', 'Um elogio à francesa.', [
            ['pas **mal** !', 'nada mal!'],
          ]),
        ],
      },
    }),
    s('debout', 'adverb', {
      definition: 'sur ses pieds, pas assis',
      definitionPt: 'sobre os pés, não sentado',
      translationPt: 'de pé', english: 'standing', topics: ['actions'],
      antonym: ['assis', 'sentado'],
      examples: [
        x('Je suis ____ depuis cinq heures.', 'debout', 'Estou de pé desde as cinco.', 'p', { wrong: ['personne', 'rien', 'très'] }),
        x('Reste ____, la pierre est mouillée.', 'debout', 'Fique de pé, a pedra está molhada.', 'i', { wrong: ['personne', 'très', 'rien'] }),
        x('Il mange ____ dans la cuisine.', 'debout', 'Ele come de pé na cozinha.', 'p', { wrong: ['personne', 'très', 'où'] }),
      ],
      explanation: {
        lead: '**Debout** é "de pé". Nunca muda, nem no feminino nem no plural.',
        blocks: [
          block('De pé, sentado, deitado', 'As três posições. As duas últimas mudam.', [
            ['**debout**', 'de pé'],
            ['**assis**', 'sentado'],
            ['**couché**', 'deitado'],
          ]),
          block('Acorda!', 'Gritado na porta do quarto.', [
            ['**debout** !', 'levanta!'],
          ]),
        ],
      },
    }),
    s('doucement', 'adverb', {
      definition: 'sans force et sans bruit',
      definitionPt: 'sem força e sem barulho',
      translationPt: 'devagar, com cuidado', english: 'gently, slowly', topics: ['descriptions'],
      antonym: ['fort', 'com força'],
      examples: [
        x('Descends ____, ça glisse.', 'doucement', 'Desça com cuidado, está escorregando.', 'i', { wrong: ['personne', 'où', 'rien'] }),
        x('Il ferme ____ la porte.', 'doucement', 'Ele fecha a porta devagarinho.', 'p', { wrong: ['personne', 'rien', 'très'] }),
        x('Parlez plus ____, le bébé dort.', 'doucement', 'Falem mais baixo, o bebê está dormindo.', 'i', { wrong: ['personne', 'où', 'rien'] }),
      ],
      explanation: {
        lead: '**Doucement** é o "devagar" com carinho: sem força, sem pressa, sem barulho.',
        blocks: [
          block('Vem de douce', 'O feminino de doux (suave) mais "-ment".', [
            ['**douce**ment', 'suavemente'],
          ]),
          block('Calma!', 'Sozinha, freia alguém apressado.', [
            ['**doucement** !', 'calma!; devagar!'],
          ]),
        ],
      },
    }),
    s('santé', 'noun', {
      definition: 'état du corps, bon ou mauvais',
      definitionPt: 'estado do corpo, bom ou ruim',
      translationPt: 'saúde', english: 'health', gender: 'f', topics: ['health'],
      antonym: ['maladie', 'doença'],
      examples: [
        x("La ____ est plus importante que l'argent.", 'santé', 'A saúde é mais importante que o dinheiro.'),
        x('Mon grand-père est en bonne ____.', 'santé', 'Meu avô está com boa saúde.'),
        x('À votre ____ !', 'santé', 'À sua saúde!'),
      ],
      explanation: {
        lead: '**Santé** é "saúde". É também o que se diz ao brindar.',
        blocks: [
          block('Brindar', 'Olhe nos olhos: os franceses levam isso a sério.', [
            ['**santé** !', 'saúde! (brinde)'],
          ]),
          block('Depois do espirro, é outra palavra', '"Aos seus desejos".', [
            ['à tes **souhaits** !', 'saúde! (espirro)'],
          ]),
        ],
      },
    }),
    s('médecin', 'noun', {
      definition: 'personne qui soigne les malades',
      definitionPt: 'pessoa que trata os doentes',
      translationPt: 'médico', english: 'doctor', gender: 'm', topics: ['health', 'work'],
      examples: [
        x('Le ____ arrive dans dix minutes.', 'médecin', 'O médico chega em dez minutos.'),
        x('Elle est ____ à Salvador.', 'médecin', 'Ela é médica em Salvador.'),
        x("Les ____ de l'hôpital sont gentils.", 'médecins', 'Os médicos do hospital são gentis.'),
      ],
      explanation: {
        lead: 'Esta palavra engana: **médecin** é a pessoa. Remédio é **médicament**.',
        blocks: [
          block('Homem ou mulher, a mesma palavra', 'Para uma mulher, também se diz "un médecin".', [
            ['elle est **médecin**', 'ela é médica'],
          ]),
          block('Chamar o médico', 'Falando com ele, diga docteur.', [
            ['bonjour, **docteur**', 'bom dia, doutor'],
          ]),
          block('Ir ao médico: chez', 'Porque é uma pessoa, e não um lugar.', [
            ['**chez** le médecin', 'no médico'],
          ]),
        ],
      },
    }),
    s('hôpital', 'noun', {
      definition: 'bâtiment où on soigne les gens très malades',
      definitionPt: 'prédio onde se tratam as pessoas muito doentes',
      translationPt: 'hospital', english: 'hospital', gender: 'm', topics: ['health', 'places'],
      examples: [
        x("L'____ est à deux heures d'ici.", 'hôpital', 'O hospital fica a duas horas daqui.'),
        x("Mon frère travaille à l'____.", 'hôpital', 'Meu irmão trabalha no hospital.'),
        x('Il y a trois ____ dans la région.', 'hôpitaux', 'Tem três hospitais na região.'),
      ],
      explanation: {
        lead: '**Hôpital** é "hospital". O chapéu do **"ô"** esconde o "s".',
        blocks: [
          block('O chapéu e o "s"', 'O truque funciona de novo.', [
            ['h**ô**pital', 'hospital'],
            ['for**ê**t', 'floresta'],
          ]),
          block('Plural em "-aux"', 'Palavras em **"-al"** fazem assim.', [
            ['un hôpit**al**', 'um hospital'],
            ['des hôpit**aux**', 'hospitais'],
          ]),
        ],
      },
    }),
    s('maladie', 'noun', {
      definition: 'problème de santé, comme la grippe',
      definitionPt: 'problema de saúde, como a gripe',
      translationPt: 'doença', english: 'illness', gender: 'f', topics: ['health'],
      antonym: ['santé', 'saúde'],
      examples: [
        x('La grippe est une ____ courante.', 'maladie', 'A gripe é uma doença comum.'),
        x('Elle est absente pour ____.', 'maladie', 'Ela está ausente por doença.'),
        x('Les moustiques apportent des ____.', 'maladies', 'Os mosquitos trazem doenças.'),
      ],
      explanation: {
        lead: '**Maladie** é "doença". Vem de **malade** (doente).',
        blocks: [
          block('A doença e o doente', 'Uma letra a mais, um sentido diferente.', [
            ['une **maladie**', 'uma doença'],
            ['un **malade**', 'um doente'],
          ]),
        ],
      },
    }),
    s('douleur', 'noun', {
      definition: "ce qu'on sent quand on se blesse",
      definitionPt: 'o que se sente quando a gente se machuca',
      translationPt: 'dor', english: 'pain', gender: 'f', topics: ['health'],
      examples: [
        x('La ____ est forte ce matin.', 'douleur', 'A dor está forte hoje de manhã.'),
        x('Ce médicament calme la ____.', 'douleur', 'Este remédio acalma a dor.'),
        x('Il a des ____ dans le dos.', 'douleurs', 'Ele tem dores nas costas.'),
      ],
      explanation: {
        lead: '**Douleur** é "dor". No dia a dia, porém, o francês prefere "avoir mal".',
        blocks: [
          block('Dizer que dói', "O médico escreve douleur; você diz j'ai mal.", [
            ["j'ai **mal** ici", 'está doendo aqui'],
            ['une **douleur** forte', 'uma dor forte'],
          ]),
          block('Palavras em "-eur"', 'São como as nossas em "-or".', [
            ['la coul**eur**', 'a cor'],
            ['la doul**eur**', 'a dor'],
          ]),
        ],
      },
    }),
    s('sang', 'noun', {
      definition: 'liquide rouge dans le corps',
      definitionPt: 'líquido vermelho no corpo',
      translationPt: 'sangue', english: 'blood', gender: 'm', topics: ['health'],
      examples: [
        x('Il y a du ____ sur ta main.', 'sang', 'Tem sangue na sua mão.'),
        x("On m'a fait une prise de ____.", 'sang', 'Fizeram um exame de sangue em mim.', 'pc'),
        x('Le ____ coule de son nez.', 'sang', 'O sangue escorre do nariz dele.'),
      ],
      explanation: {
        lead: '**Sang** é "sangue". O "g" é mudo: soa igual a **sans** (sem) e **cent** (cem).',
        blocks: [
          block('Três palavras, um som', 'O contexto resolve.', [
            ['du **sang**', 'sangue'],
            ['**sans** toi', 'sem você'],
            ['**cent** euros', 'cem euros', 'sɑ̃t‿øʁo'],
          ]),
        ],
      },
    }),
    s('bras', 'noun', {
      definition: "partie du corps entre l'épaule et la main",
      definitionPt: 'parte do corpo entre o ombro e a mão',
      translationPt: 'braço', english: 'arm', gender: 'm', topics: ['health'],
      examples: [
        x("Il s'est cassé le ____.", 'bras', 'Ele quebrou o braço.', 'pc'),
        x('Elle porte son bébé dans les ____.', 'bras', 'Ela carrega o bebê nos braços.'),
        x("Lève le ____ droit, s'il te plaît.", 'bras', 'Levante o braço direito, por favor.', 'i'),
      ],
      explanation: {
        lead: '**Bras** é "braço". O "s" é mudo, e o plural é igual.',
        blocks: [
          block('O braço, e não "meu braço"', 'Com o corpo, o francês usa o artigo, como em português.', [
            ["j'ai mal **au bras**", 'estou com dor no braço'],
          ]),
          block('De braços abertos', 'A expressão existe nas duas línguas.', [
            ['à **bras** ouverts', 'de braços abertos', 'a bʁaz‿uvɛʁ'],
          ]),
        ],
      },
    }),
    s('jambe', 'noun', {
      definition: "partie du corps qui va jusqu'au pied",
      definitionPt: 'parte do corpo que vai até o pé',
      translationPt: 'perna', english: 'leg', gender: 'f', topics: ['health'],
      examples: [
        x("J'ai les ____ fatiguées.", 'jambes', 'Minhas pernas estão cansadas.'),
        x('Sa ____ gauche est plus forte.', 'jambe', 'A perna esquerda dele é mais forte.'),
        x("Le moustique m'a piqué la ____.", 'jambe', 'O mosquito picou a minha perna.', 'pc'),
      ],
      explanation: {
        lead: '**Jambe** é "perna". Lembre do "jambon" (presunto), que vem da perna do porco.',
        blocks: [
          block('Perna e presunto', 'Uma palavra explica a outra.', [
            ['la **jambe**', 'a perna'],
            ['le **jambon**', 'o presunto'],
          ]),
        ],
      },
    }),
    s('dos', 'noun', {
      definition: 'partie du corps opposée au ventre',
      definitionPt: 'parte do corpo oposta à barriga',
      translationPt: 'costas', english: 'back', gender: 'm', topics: ['health'],
      examples: [
        x('Je porte un sac sur le ____.', 'dos', 'Eu carrego uma mochila nas costas.'),
        x('Mon ____ me fait mal.', 'dos', 'Minhas costas estão doendo.'),
        x("Tourne le ____, c'est une surprise !", 'dos', 'Vire de costas, é uma surpresa!', 'i'),
      ],
      explanation: {
        lead: 'Em português, "as costas" é plural. Em francês, é uma coisa só: **le dos**. O "s" é mudo.',
        blocks: [
          block('Dor nas costas', 'A queixa número um de quem dirige muito.', [
            ["j'ai mal au **dos**", 'estou com dor nas costas'],
          ]),
          block('Mochila: saco das costas', 'A palavra diz onde ela vai.', [
            ['un sac à **dos**', 'uma mochila'],
          ]),
        ],
      },
    }),
    s('doigt', 'noun', {
      definition: 'une des cinq parties de la main',
      definitionPt: 'uma das cinco partes da mão',
      translationPt: 'dedo (da mão)', english: 'finger', gender: 'm', topics: ['health'],
      examples: [
        x('Elle montre la grotte du ____.', 'doigt', 'Ela aponta a gruta com o dedo.'),
        x('Compte sur tes ____ !', 'doigts', 'Conte nos dedos!', 'i'),
        x('Il a une bague à chaque ____.', 'doigt', 'Ele tem um anel em cada dedo.'),
      ],
      explanation: {
        lead: '**Doigt** é "dedo" da mão. O "g" e o "t" são mudos: só se ouve "duá".',
        blocks: [
          block('Dedo da mão e dedo do pé', 'O do pé tem outra palavra.', [
            ['un **doigt**', 'um dedo da mão'],
            ['un **orteil**', 'um dedo do pé'],
          ]),
        ],
      },
    }),
    s('bouche', 'noun', {
      definition: 'partie du visage pour parler et manger',
      definitionPt: 'parte do rosto para falar e comer',
      translationPt: 'boca', english: 'mouth', gender: 'f', topics: ['health'],
      examples: [
        x('Ouvrez la ____, dit le dentiste.', 'bouche', 'Abra a boca, diz o dentista.', 'i'),
        x('Ne parle pas la ____ pleine !', 'bouche', 'Não fale de boca cheia!', 'i'),
        x('Il a du chocolat autour de la ____.', 'bouche', 'Ele está com chocolate em volta da boca.'),
      ],
      explanation: {
        lead: '**Bouche** é "boca". O "ch" soa como em "chá".',
        blocks: [
          block('Estação de metrô', 'A entrada do metrô é a "boca", como no Brasil.', [
            ['une **bouche** de métro', 'uma entrada de metrô'],
          ]),
          block('Boca fechada', 'O dedo nos lábios diz tudo.', [
            ['**bouche** cousue !', 'bico calado!'],
          ]),
        ],
      },
    }),
    s('nez', 'noun', {
      definition: 'partie du visage pour respirer et sentir',
      definitionPt: 'parte do rosto para respirar e cheirar',
      translationPt: 'nariz', english: 'nose', gender: 'm', topics: ['health'],
      examples: [
        x('Mon ____ est tout rouge.', 'nez', 'Meu nariz está todo vermelho.'),
        x('Le clown a un gros ____.', 'nez', 'O palhaço tem um nariz grande.'),
        x('Respire par le ____.', 'nez', 'Respire pelo nariz.', 'i'),
      ],
      explanation: {
        lead: '**Nez** é "nariz". O "z" é mudo: soa "nê". O plural é igual.',
        blocks: [
          block('Nariz escorrendo', 'O francês diz que o nariz "corre".', [
            ["j'ai le **nez** qui coule", 'estou com o nariz escorrendo'],
          ]),
          block('Cara a cara', '"Nariz com nariz" é encontrar alguém de repente.', [
            ['**nez** à **nez**', 'cara a cara'],
          ]),
        ],
      },
    }),
    s('oreille', 'noun', {
      definition: 'partie de la tête pour entendre',
      definitionPt: 'parte da cabeça para ouvir',
      translationPt: 'orelha, ouvido', english: 'ear', gender: 'f', topics: ['health'],
      examples: [
        x("J'ai de l'eau dans l'____.", 'oreille', 'Estou com água no ouvido.'),
        x('Ce chien a de grandes ____.', 'oreilles', 'Este cachorro tem orelhas grandes.'),
        x("Il écoute la grotte, l'____ contre la roche.", 'oreille', 'Ele escuta a gruta, com o ouvido na rocha.'),
      ],
      explanation: {
        lead: '**Oreille** é "orelha" e também "ouvido". O francês não separa os dois.',
        blocks: [
          block('Dentro ou fora', 'A mesma palavra para as duas partes.', [
            ["j'ai mal à l'**oreille**", 'estou com dor de ouvido'],
          ]),
          block('Travesseiro', 'É o lugar da orelha: "oreiller".', [
            ['un **oreiller**', 'um travesseiro'],
          ]),
        ],
      },
    }),
    s('dent', 'noun', {
      definition: 'partie blanche et dure dans la bouche',
      definitionPt: 'parte branca e dura dentro da boca',
      translationPt: 'dente', english: 'tooth', gender: 'f', topics: ['health'],
      examples: [
        x('Le bébé a une ____ !', 'dent', 'O bebê tem um dente!'),
        x('Je me brosse les ____ trois fois par jour.', 'dents', 'Eu escovo os dentes três vezes por dia.'),
        x('Cette ____ me fait mal.', 'dent', 'Este dente está doendo.'),
      ],
      explanation: {
        lead: 'Em francês, dente é **feminino**: une dent. O "t" é mudo.',
        blocks: [
          block('Uma, e não um', 'Diga sempre com "une".', [
            ['**une** dent', 'um dente'],
          ]),
          block('Pasta e escova', 'As duas palavras da farmácia.', [
            ['du **dentifrice**', 'pasta de dente'],
            ['une brosse à **dents**', 'uma escova de dentes'],
          ]),
        ],
      },
    }),
    s('visage', 'noun', {
      definition: 'partie de la tête avec les yeux, le nez et la bouche',
      definitionPt: 'parte da cabeça com os olhos, o nariz e a boca',
      translationPt: 'rosto', english: 'face', gender: 'm', topics: ['health', 'people'],
      examples: [
        x("Lave ton ____ à l'eau froide.", 'visage', 'Lave o rosto com água fria.', 'i'),
        x("Je n'oublie jamais un ____.", 'visage', 'Eu nunca esqueço um rosto.'),
        x('Il y a des ____ dans la roche.', 'visages', 'Tem rostos na rocha.'),
      ],
      explanation: {
        lead: '**Visage** é "rosto". A palavra "face" existe, mas quase só em expressões.',
        blocks: [
          block('Rosto e lado de frente', 'En face é "em frente".', [
            ['un beau **visage**', 'um rosto bonito'],
            ['en **face**', 'em frente'],
          ]),
        ],
      },
    }),
    s('cheveu', 'noun', {
      definition: 'ce qui pousse sur la tête',
      definitionPt: 'o que cresce na cabeça',
      translationPt: 'cabelo (um fio)', english: 'hair', gender: 'm', topics: ['health'],
      examples: [
        x('Elle a les ____ longs et noirs.', 'cheveux', 'Ela tem cabelo comprido e preto.'),
        x('Il y a un ____ dans ma soupe !', 'cheveu', 'Tem um cabelo na minha sopa!'),
        x('Je me lave les ____ ce soir.', 'cheveux', 'Eu lavo o cabelo hoje à noite.'),
      ],
      explanation: {
        lead: '**Cheveu** é um fio só. Para "cabelo", o francês usa o plural: **les cheveux**.',
        blocks: [
          block('O cabelo é plural', 'Por isso a cor também vai para o plural.', [
            ['un **cheveu**', 'um fio de cabelo'],
            ['les **cheveux** blonds', 'o cabelo loiro'],
          ]),
          block('Só na cabeça', 'Os outros pelos são "poils".', [
            ['les **poils**', 'os pelos'],
          ]),
          block('Cabelo ou cavalo?', 'Cheveux e chevaux são parecidos. Olhe a vogal.', [
            ['les chev**eu**x', 'o cabelo'],
            ['les chev**au**x', 'os cavalos'],
          ]),
        ],
      },
    }),
    s('peau', 'noun', {
      definition: 'ce qui couvre tout le corps',
      definitionPt: 'o que cobre o corpo todo',
      translationPt: 'pele', english: 'skin', gender: 'f', topics: ['health'],
      examples: [
        x('Le soleil brûle la ____.', 'peau', 'O sol queima a pele.'),
        x('Elle a la ____ douce.', 'peau', 'Ela tem a pele macia.'),
        x('Ces ____ de fruit sont dures.', 'peaux', 'Estas cascas de fruta são duras.'),
      ],
      explanation: {
        lead: '**Peau** é "pele". As letras **"eau"** soam "ô", como em eau e bateau.',
        blocks: [
          block('Pele e pote soam igual', 'Peau e pot são "pô".', [
            ['la **peau**', 'a pele'],
            ['un **pot**', 'um pote'],
          ]),
          block('Casca de fruta', 'A mesma palavra serve para a fruta.', [
            ['une **peau** de banane', 'uma casca de banana'],
          ]),
        ],
      },
    }),
    s('voix', 'noun', {
      definition: 'son qui sort de la bouche quand on parle',
      definitionPt: 'som que sai da boca quando a gente fala',
      translationPt: 'voz', english: 'voice', gender: 'f', topics: ['health', 'music'],
      examples: [
        x('Ta ____ résonne dans la grotte.', 'voix', 'Sua voz ecoa na gruta.'),
        x("Il chante d'une ____ grave.", 'voix', 'Ele canta com uma voz grave.'),
        x('On entend des ____ au loin.', 'voix', 'Ouvem-se vozes ao longe.'),
      ],
      explanation: {
        lead: '**Voix** é "voz". O **"oi"** soa "uá" e o "x" é mudo: "vuá".',
        blocks: [
          block('Voz, vejo e caminho soam igual', 'Voix, vois e voie têm o mesmo som.', [
            ['la **voix**', 'a voz'],
            ['je **vois**', 'eu vejo'],
          ]),
          block('Voto também é "voz"', 'Nas eleições, conta-se assim.', [
            ['dix **voix**', 'dez votos', 'di vwa'],
          ]),
        ],
      },
    }),
    s('grotte', 'noun', {
      definition: 'grand trou naturel dans la roche',
      definitionPt: 'grande buraco natural na rocha',
      translationPt: 'gruta, caverna', english: 'cave', gender: 'f', topics: ['nature', 'places'],
      examples: [
        x('La ____ a un lac bleu.', 'grotte', 'A gruta tem um lago azul.'),
        x('On entre dans la ____ avec un casque.', 'grotte', 'A gente entra na gruta de capacete.'),
        x('Des artistes ont peint ces ____ il y a longtemps.', 'grottes', 'Artistas pintaram estas grutas há muito tempo.', 'pc'),
      ],
      explanation: {
        lead: 'Falso amigo ao contrário: gruta é **grotte**. A palavra "cave", em francês, é porão ou adega.',
        blocks: [
          block('Gruta ou adega?', 'Quem procura uma gruta não quer vinho.', [
            ['une **grotte**', 'uma gruta'],
            ['une **cave** à vin', 'uma adega'],
          ]),
        ],
      },
    }),
    s('bruit', 'noun', {
      definition: 'son souvent désagréable',
      definitionPt: 'som muitas vezes desagradável',
      translationPt: 'barulho', english: 'noise', gender: 'm', topics: ['descriptions'],
      antonym: ['silence', 'silêncio'],
      examples: [
        x('Il y a un ____ dans le moteur.', 'bruit', 'Tem um barulho no motor.'),
        x('Les chauves-souris font peu de ____.', 'bruit', 'Os morcegos fazem pouco barulho.'),
        x("J'entends des ____ la nuit.", 'bruits', 'Eu ouço barulhos à noite.'),
      ],
      explanation: {
        lead: '**Bruit** é "barulho". Tem o som "ui" de nuit e pluie, e o "t" é mudo.',
        blocks: [
          block('Fazer barulho', 'Igual ao português, com faire.', [
            ['ne fais pas de **bruit** !', 'não faça barulho!'],
          ]),
          block('O "ui" de novo', 'Três palavras para treinar.', [
            ['la n**ui**t, la pl**ui**e, le br**ui**t', 'a noite, a chuva, o barulho'],
          ]),
        ],
      },
    }),
    s('trou', 'noun', {
      definition: 'espace vide dans un mur, dans le sol ou dans un vêtement',
      definitionPt: 'espaço vazio numa parede, no chão ou numa roupa',
      translationPt: 'buraco', english: 'hole', gender: 'm', topics: ['descriptions'],
      examples: [
        x('Il y a un ____ dans ma chaussette.', 'trou', 'Tem um buraco na minha meia.'),
        x('La lumière entre par un ____.', 'trou', 'A luz entra por um buraco.'),
        x('La route est pleine de ____.', 'trous', 'A estrada está cheia de buracos.'),
      ],
      explanation: {
        lead: '**Trou** é "buraco". O **"ou"** soa "u": "tru".',
        blocks: [
          block('Buraco da fechadura', 'O lugar onde entra a chave.', [
            ['le **trou** de la serrure', 'o buraco da fechadura'],
          ]),
          block('Branco na memória', 'O francês tem um "buraco de memória".', [
            ['un **trou** de mémoire', 'um branco (na memória)'],
          ]),
        ],
      },
    }),
    s('peur', 'noun', {
      definition: "ce qu'on ressent devant un danger",
      definitionPt: 'o que se sente diante de um perigo',
      translationPt: 'medo', english: 'fear', gender: 'f', topics: ['feelings'],
      examples: [
        x("J'ai ____ du noir.", 'peur', 'Eu tenho medo do escuro.'),
        x("N'aie pas ____, je suis là.", 'peur', 'Não tenha medo, eu estou aqui.', 'i'),
        x('Il rit pour cacher sa ____.', 'peur', 'Ele ri para esconder o medo.'),
      ],
      explanation: {
        lead: '**Peur** é "medo". Lembre de "pavor". O francês também "tem" medo.',
        blocks: [
          block('Ter medo de', 'Com **"de"**, que vira **"du"** ou **"des"**.', [
            ["j'ai **peur** des serpents", 'eu tenho medo de cobra'],
          ]),
          block('Assustar: faire peur', 'Ao pé da letra, "fazer medo".', [
            ["tu m'as fait **peur** !", 'você me assustou!'],
          ]),
        ],
      },
    }),
    s('faim', 'noun', {
      definition: 'envie de manger',
      definitionPt: 'vontade de comer',
      translationPt: 'fome', english: 'hunger', gender: 'f', topics: ['food', 'health'],
      examples: [
        x("J'ai ____, on s'arrête ?", 'faim', 'Estou com fome, vamos parar?'),
        x('Après la marche, tout le monde a ____.', 'faim', 'Depois da caminhada, todo mundo está com fome.'),
        x('La ____ le réveille à minuit.', 'faim', 'A fome o acorda à meia-noite.'),
      ],
      explanation: {
        lead: '**Faim** é "fome". Soa igual a **fin** (fim). O francês "tem" fome.',
        blocks: [
          block('Fome ou fim?', 'O verbo avoir mostra que é fome.', [
            ["j'ai **faim**", 'estou com fome'],
            ['la **fin** du film', 'o fim do filme'],
          ]),
          block('Fome de lobo', 'A imagem existe nas duas línguas.', [
            ['une **faim** de loup', 'uma fome de lobo'],
          ]),
        ],
      },
    }),
    s('soif', 'noun', {
      definition: 'envie de boire',
      definitionPt: 'vontade de beber',
      translationPt: 'sede', english: 'thirst', gender: 'f', topics: ['food', 'health'],
      examples: [
        x("Tu as ____ ? J'ai de l'eau.", 'soif', 'Você está com sede? Eu tenho água.'),
        x("Il fait chaud et j'ai très ____.", 'soif', 'Está calor e estou com muita sede.'),
        x('Rien ne calme ma ____.', 'soif', 'Nada mata a minha sede.'),
      ],
      explanation: {
        lead: '**Soif** é "sede". O "f" se ouve: "suáf". O francês "tem" sede.',
        blocks: [
          block('Com muita sede: très', 'Dizemos "muita sede"; o francês diz "très soif".', [
            ["j'ai **très soif**", 'estou com muita sede'],
          ]),
          block('Fome e sede', 'O par da estrada.', [
            ["j'ai **faim** et **soif**", 'estou com fome e sede'],
          ]),
        ],
      },
    }),
    s('médicament', 'noun', {
      definition: "produit qu'on prend quand on est malade",
      definitionPt: 'produto que se toma quando se está doente',
      translationPt: 'remédio', english: 'medicine', gender: 'm', topics: ['health'],
      examples: [
        x('Prenez ce ____ après le repas.', 'médicament', 'Tome este remédio depois da refeição.', 'i'),
        x('Ce ____ a mauvais goût.', 'médicament', 'Este remédio tem gosto ruim.'),
        x('Mes ____ sont dans le sac rouge.', 'médicaments', 'Meus remédios estão na bolsa vermelha.'),
      ],
      explanation: {
        lead: '**Médicament** é "remédio". Não peça "médecine": é a ciência, a medicina.',
        blocks: [
          block('Remédio, medicina e médico', 'Três palavras que se confundem.', [
            ['un **médicament**', 'um remédio'],
            ['la **médecine**', 'a medicina'],
            ['un **médecin**', 'um médico'],
          ]),
          block('Tomar remédio: prendre', 'O francês "pega" o remédio.', [
            ['**prendre** un médicament', 'tomar um remédio'],
          ]),
        ],
      },
    }),
    s('ventre', 'noun', {
      definition: "partie du corps où est l'estomac",
      definitionPt: 'parte do corpo onde fica o estômago',
      translationPt: 'barriga', english: 'belly', gender: 'm', topics: ['health'],
      examples: [
        x("J'ai mal au ____ depuis hier.", 'ventre', 'Estou com dor de barriga desde ontem.'),
        x('Le chat dort sur le ____.', 'ventre', 'O gato dorme de barriga para baixo.'),
        x('Son ____ fait du bruit, il a faim.', 'ventre', 'A barriga dele está roncando, ele está com fome.'),
      ],
      explanation: {
        lead: '**Ventre** é "barriga", palavra comum no dia a dia. Não soa formal como "ventre" em português.',
        blocks: [
          block('Dor de barriga', 'Com avoir mal.', [
            ["j'ai mal au **ventre**", 'estou com dor de barriga'],
          ]),
          block('De bruços', 'O francês diz "sobre a barriga".', [
            ['sur le **ventre**', 'de bruços'],
          ]),
        ],
      },
    }),
    s('malade', 'adjective', {
      definition: "qui n'est pas en bonne santé",
      definitionPt: 'que não está com boa saúde',
      translationPt: 'doente', english: 'sick', topics: ['health'],
      examples: [
        x('Mon fils est ____ depuis lundi.', 'malade', 'Meu filho está doente desde segunda.'),
        x('Les enfants ____ restent à la maison.', 'malades', 'As crianças doentes ficam em casa.'),
        x('Elle tombe ____ chaque hiver.', 'malade', 'Ela fica doente todo inverno.'),
      ],
      explanation: {
        lead: '**Malade** é "doente". Não muda no feminino.',
        blocks: [
          block('Ficar doente', 'O francês "cai" doente.', [
            ['tomber **malade**', 'ficar doente'],
          ]),
          block('Enjoo de carro ou de barco', 'Junte com "en".', [
            ['je suis **malade** en voiture', 'eu fico enjoado no carro'],
          ]),
        ],
      },
    }),
    s('fatigué', 'adjective', {
      definition: 'qui a besoin de repos',
      definitionPt: 'que precisa de descanso',
      translationPt: 'cansado', english: 'tired', topics: ['health', 'feelings'],
      antonym: ['reposé', 'descansado'],
      examples: [
        x('Nous sommes ____ après la montée.', 'fatigués', 'Nós estamos cansados depois da subida.'),
        x("Tu as l'air ____, Manon.", 'fatiguée', 'Você parece cansada, Manon.'),
        x('Mes yeux sont ____.', 'fatigués', 'Meus olhos estão cansados.'),
      ],
      explanation: {
        lead: '**Fatigué** é "cansado". Lembre de "fadiga". Masculino e feminino soam igual.',
        blocks: [
          block('Cansado e cansada', 'Só a escrita muda.', [
            ['je suis **fatigué**', 'estou cansado'],
            ['je suis **fatiguée**', 'estou cansada'],
          ]),
          block('Morto de cansaço', 'Na conversa, há uma palavra mais forte.', [
            ['je suis **crevé**', 'estou acabado (informal)'],
          ]),
        ],
      },
    }),
    s('fort', 'adjective', {
      definition: 'qui a beaucoup de force ; aussi, intense',
      definitionPt: 'que tem muita força; também, intenso',
      translationPt: 'forte', english: 'strong', topics: ['descriptions'],
      antonym: ['faible', 'fraco'],
      examples: [
        x('Ce café est trop ____.', 'fort', 'Este café está forte demais.'),
        x('Ma grand-mère est très ____.', 'forte', 'Minha avó é muito forte.'),
        x('Il y a des courants ____ ici.', 'forts', 'Tem correntes fortes aqui.'),
      ],
      explanation: {
        lead: '**Fort** é "forte". No masculino, o "t" é mudo; no feminino, ele se ouve.',
        blocks: [
          block('Forte em uma matéria', 'Ser bom em algo é "ser forte em".', [
            ['il est **fort** en maths', 'ele é bom em matemática'],
          ]),
          block('Falar alto', 'Aqui a palavra não muda.', [
            ['parler **fort**', 'falar alto'],
          ]),
        ],
      },
    }),
    s('faible', 'adjective', {
      definition: "qui n'a pas beaucoup d'énergie ou de puissance",
      definitionPt: 'que não tem muita energia ou potência',
      translationPt: 'fraco', english: 'weak', topics: ['descriptions'],
      antonym: ['fort', 'forte'],
      examples: [
        x('La lampe est trop ____.', 'faible', 'A lanterna está fraca demais.'),
        x('Je me sens ____ ce matin.', 'faible', 'Eu me sinto fraco hoje de manhã.'),
        x('Ces vents sont ____ en mai.', 'faibles', 'Estes ventos são fracos em maio.'),
      ],
      explanation: {
        lead: '**Faible** é "fraco". O **"ai"** soa "é": "fébl".',
        blocks: [
          block('Café fraco', 'Para bebida, o francês diz "léger" (leve).', [
            ['un café **léger**', 'um café fraco'],
          ]),
          block('Ter um fraco por', 'A expressão é igual ao português.', [
            ["j'ai un **faible** pour le chocolat", 'eu tenho um fraco por chocolate'],
          ]),
        ],
      },
    }),
    s('propre', 'adjective', {
      definition: 'sans taches ni poussière',
      definitionPt: 'sem manchas nem poeira',
      translationPt: 'limpo', english: 'clean', topics: ['descriptions'],
      antonym: ['sale', 'sujo'],
      examples: [
        x('La chambre est très ____.', 'propre', 'O quarto está muito limpo.'),
        x("Je n'ai plus de chemises ____.", 'propres', 'Não tenho mais camisas limpas.'),
        x('Ses mains sont ____.', 'propres', 'As mãos dele estão limpas.'),
      ],
      explanation: {
        lead: 'Falso amigo: **propre**, depois do substantivo, é "limpo". Antes dele, é "próprio".',
        blocks: [
          block('O lugar muda o sentido', 'Compare as duas frases.', [
            ['une chambre **propre**', 'um quarto limpo'],
            ['ma **propre** chambre', 'o meu próprio quarto'],
          ]),
        ],
      },
    }),
    s('sale', 'adjective', {
      definition: "qui a besoin d'être lavé",
      definitionPt: 'que precisa ser lavado',
      translationPt: 'sujo', english: 'dirty', topics: ['descriptions'],
      antonym: ['propre', 'limpo'],
      examples: [
        x('Tes chaussures sont ____ !', 'sales', 'Seus sapatos estão sujos!'),
        x('La voiture est ____ après la piste.', 'sale', 'O carro está sujo depois da trilha.'),
        x('Il met le linge ____ dans un sac.', 'sale', 'Ele põe a roupa suja numa sacola.'),
      ],
      explanation: {
        lead: '**Sale** é "sujo". Falso amigo do inglês: não é liquidação, que é **soldes**.',
        blocks: [
          block('Sale ou salé?', 'O acento troca "sujo" por "salgado".', [
            ['une assiette **sale**', 'um prato sujo'],
            ['un plat **salé**', 'um prato salgado'],
          ]),
        ],
      },
    }),
    s('calme', 'adjective', {
      definition: 'sans bruit ni agitation',
      definitionPt: 'sem barulho nem agitação',
      translationPt: 'calmo, tranquilo', english: 'calm, quiet', topics: ['descriptions', 'feelings'],
      synonyms: { tranquille: 'tranquilo' },
      examples: [
        x("L'eau du lac est ____.", 'calme', 'A água do lago está calma.'),
        x('Restez ____, le guide arrive.', 'calmes', 'Fiquem calmos, o guia está chegando.', 'i'),
        x('On cherche un hôtel ____.', 'calme', 'A gente procura um hotel tranquilo.'),
      ],
      explanation: {
        lead: '**Calme** é "calmo". O "l" se ouve bem: "kalm".',
        blocks: [
          block('Lugar calmo', 'Para pedir um quarto sem barulho da rua.', [
            ['une chambre **calme**', 'um quarto silencioso'],
          ]),
          block('Calma!', 'A ordem usa o verbo.', [
            ['**calme**-toi !', 'acalme-se!'],
          ]),
        ],
      },
    }),
    s('sombre', 'adjective', {
      definition: 'avec peu de lumière',
      definitionPt: 'com pouca luz',
      translationPt: 'escuro', english: 'dark', topics: ['descriptions'],
      antonym: ['clair', 'claro'],
      examples: [
        x('La grotte est ____ et froide.', 'sombre', 'A gruta é escura e fria.'),
        x('Il porte des couleurs ____.', 'sombres', 'Ele usa cores escuras.'),
        x('Ce couloir ____ me fait peur.', 'sombre', 'Este corredor escuro me dá medo.'),
      ],
      explanation: {
        lead: '**Sombre** é "escuro". Lembre de "sombra". Já a sombra é **ombre**.',
        blocks: [
          block('Lugar escuro e cor escura', 'Para cor, o mais comum é "foncé".', [
            ['une rue **sombre**', 'uma rua escura'],
            ['bleu **foncé**', 'azul-escuro'],
          ]),
        ],
      },
    }),
    s('clair', 'adjective', {
      definition: 'avec beaucoup de lumière ; aussi, facile à comprendre',
      definitionPt: 'com muita luz; também, fácil de entender',
      translationPt: 'claro', english: 'clear, light', topics: ['descriptions'],
      antonym: ['sombre', 'escuro'],
      examples: [
        x("L'eau est si ____ qu'on voit le fond.", 'claire', 'A água é tão clara que se vê o fundo.'),
        x('Il a les yeux ____.', 'clairs', 'Ele tem olhos claros.'),
        x('Votre explication est très ____.', 'claire', 'Sua explicação é muito clara.'),
      ],
      explanation: {
        lead: '**Clair** é "claro" na luz, na cor e na explicação. Só não serve para dizer "claro!".',
        blocks: [
          block('"Claro que sim" é outra expressão', 'O francês diz "bien sûr".', [
            ["c'est **clair**", 'está claro (eu entendi)'],
            ['**bien sûr** !', 'claro!'],
          ]),
          block('Cor clara', 'A palavra vem depois da cor.', [
            ['bleu **clair**', 'azul-claro'],
          ]),
        ],
      },
    }),
    s('grave', 'adjective', {
      definition: 'très sérieux ; aussi, un son bas',
      definitionPt: 'muito sério; também, um som baixo',
      translationPt: 'grave', english: 'serious', topics: ['descriptions', 'health'],
      antonym: ['léger', 'leve'],
      examples: [
        x("Ce n'est pas ____, juste une égratignure.", 'grave', 'Não é grave, só um arranhão.'),
        x('Il a eu un accident ____.', 'grave', 'Ele teve um acidente grave.', 'pc'),
        x('Elle a deux problèmes ____.', 'graves', 'Ela tem dois problemas graves.'),
      ],
      explanation: {
        lead: '**Grave** é "grave". A frase com pas é uma das mais usadas do dia.',
        blocks: [
          block('Não faz mal!', 'Resposta para quem pede desculpas.', [
            ["ce n'est **pas grave**", 'não faz mal'],
            ["c'est **pas grave**", 'não tem problema (informal)'],
          ]),
        ],
      },
    }),
  ],
}
